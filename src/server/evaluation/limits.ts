import { createHmac, randomUUID } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;
const PENDING_SECONDS = 120;
const SENT_SECONDS = 86_400;
const DEFAULT_HOURLY = 3;
const DEFAULT_DAILY = 50;

const UNLOCK_SCRIPT = `if redis.call("get", KEYS[1]) == ARGV[1] then return redis.call("del", KEYS[1]) else return 0 end`;

export type EvaluationClaim =
  | { ok: true; alreadySent: true }
  | { ok: true; alreadySent: false; finish: (sent: boolean) => Promise<void> }
  | { ok: false; error: "rate_limit" | "unavailable" | "in_progress"; status: 429 | 503 };

type MemoryState = {
  hour: number[];
  day: number[];
  pending: Set<string>;
  sent: Map<string, number>;
  busy: boolean;
};

const memory: MemoryState = { hour: [], day: [], pending: new Set(), sent: new Map(), busy: false };

type Bundle = {
  redis: Redis;
  hourly: Ratelimit;
  daily: Ratelimit;
  signature: string;
};

let bundle: Bundle | null = null;

function productionRuntime() {
  return process.env.NODE_ENV === "production";
}

function credential(name: string) {
  return process.env[name]?.trim() ?? "";
}

function configuredLimit(name: string, fallback: number) {
  const raw = process.env[name]?.trim();
  if (!raw) return fallback;
  if (!/^[0-9]+$/.test(raw)) return null;
  const value = Number(raw);
  if (value < 1 || value > 100_000) return null;
  return value;
}

function prune(times: number[], window: number, now: number) {
  return times.filter((time) => now - time < window);
}

function platformAddress(request: Request) {
  const value = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ?? "";
  if (!value || value.length > 64 || !/^[0-9a-fA-F:.]+$/.test(value)) return "";
  return value;
}

function tokenOf(secret: string, idempotencyKey: string) {
  return createHmac("sha256", secret).update(`evaluation:${idempotencyKey}`).digest("hex");
}

export function resetEvaluationMemory() {
  memory.hour = [];
  memory.day = [];
  memory.pending.clear();
  memory.sent.clear();
  memory.busy = false;
}

function claimMemory(idempotencyKey: string, hourlyLimit: number, dailyLimit: number): EvaluationClaim {
  const now = Date.now();
  for (const [key, expires] of memory.sent) {
    if (expires <= now) memory.sent.delete(key);
  }
  if (memory.sent.has(idempotencyKey)) return { ok: true, alreadySent: true };
  if (memory.pending.has(idempotencyKey) || memory.busy) return { ok: false, error: "in_progress", status: 429 };

  memory.hour = prune(memory.hour, HOUR_MS, now);
  memory.day = prune(memory.day, DAY_MS, now);
  if (memory.hour.length >= hourlyLimit || memory.day.length >= dailyLimit) {
    return { ok: false, error: "rate_limit", status: 429 };
  }

  memory.pending.add(idempotencyKey);
  memory.busy = true;
  memory.hour.push(now);
  memory.day.push(now);
  return {
    ok: true,
    alreadySent: false,
    finish: async (sent) => {
      memory.pending.delete(idempotencyKey);
      memory.busy = false;
      if (sent) memory.sent.set(idempotencyKey, Date.now() + SENT_SECONDS * 1000);
    },
  };
}

function limiters(url: string, token: string, hourlyLimit: number, dailyLimit: number, prefix: string) {
  const signature = `${url}\n${createHmac("sha256", "evaluation").update(token).digest("hex")}\n${hourlyLimit}\n${dailyLimit}\n${prefix}`;
  if (bundle?.signature === signature) return bundle;
  const redis = new Redis({ url, token, enableTelemetry: false, latencyLogging: false });
  const shared = { redis, analytics: false as const, enableTelemetry: false, ephemeralCache: false as const };
  bundle = {
    redis,
    hourly: new Ratelimit({ ...shared, limiter: Ratelimit.slidingWindow(hourlyLimit, "1 h"), prefix: `${prefix}:visitor:hour` }),
    daily: new Ratelimit({ ...shared, limiter: Ratelimit.slidingWindow(dailyLimit, "1 d"), prefix: `${prefix}:global:day` }),
    signature,
  };
  return bundle;
}

export async function claimEvaluation(request: Request, idempotencyKey: string): Promise<EvaluationClaim> {
  const hourlyLimit = configuredLimit("EVALUATION_VISITOR_HOURLY_LIMIT", DEFAULT_HOURLY);
  const dailyLimit = configuredLimit("EVALUATION_GLOBAL_DAILY_LIMIT", DEFAULT_DAILY);
  if (hourlyLimit === null || dailyLimit === null) {
    console.error("[evaluation] limiter unavailable", { reason: "invalid_limit" });
    return { ok: false, error: "unavailable", status: 503 };
  }

  const url = credential("UPSTASH_REDIS_REST_URL");
  const token = credential("UPSTASH_REDIS_REST_TOKEN");
  const secret = credential("ASSISTANT_RATE_LIMIT_SECRET");
  if (!url || !token || !secret) {
    if (productionRuntime()) {
      console.error("[evaluation] limiter unavailable", { reason: "missing_config" });
      return { ok: false, error: "unavailable", status: 503 };
    }
    return claimMemory(idempotencyKey, hourlyLimit, dailyLimit);
  }

  const address = platformAddress(request);
  if (productionRuntime() && !address) {
    console.error("[evaluation] limiter unavailable", { reason: "missing_platform_address" });
    return { ok: false, error: "unavailable", status: 503 };
  }

  const visitor = createHmac("sha256", secret).update(address || "development").digest("hex");
  const submission = tokenOf(secret, idempotencyKey);
  const prefix = productionRuntime() ? "bioenergy:evaluation" : "bioenergy:evaluation:development";
  const active = limiters(url, token, hourlyLimit, dailyLimit, prefix);
  const idemKey = `${prefix}:idem:${submission}`;
  const lockKey = `${prefix}:inflight:${visitor}`;
  const lockToken = randomUUID();
  let locked = false;
  let reserved = false;

  const unlock = async () => {
    if (!locked) return;
    locked = false;
    try {
      await active.redis.eval(UNLOCK_SCRIPT, [lockKey], [lockToken]);
    } catch {
      console.error("[evaluation] limiter unavailable", { reason: "lock_release_failed" });
    }
  };

  try {
    const existing = await active.redis.get<string>(idemKey);
    if (existing === "sent") return { ok: true, alreadySent: true };
    if (existing === "pending") return { ok: false, error: "in_progress", status: 429 };

    const acquired = await active.redis.set(lockKey, lockToken, { nx: true, ex: PENDING_SECONDS });
    if (acquired !== "OK") return { ok: false, error: "in_progress", status: 429 };
    locked = true;

    const reservedResult = await active.redis.set(idemKey, "pending", { nx: true, ex: PENDING_SECONDS });
    if (reservedResult !== "OK") {
      await unlock();
      return { ok: false, error: "in_progress", status: 429 };
    }
    reserved = true;

    const checks = await Promise.all([
      active.hourly.limit(visitor),
      active.daily.limit(productionRuntime() ? "site" : "development"),
    ]);
    if (checks.some((check) => !check.success)) {
      await active.redis.del(idemKey);
      reserved = false;
      await unlock();
      return { ok: false, error: "rate_limit", status: 429 };
    }

    return {
      ok: true,
      alreadySent: false,
      finish: async (sent) => {
        try {
          if (sent) await active.redis.set(idemKey, "sent", { ex: SENT_SECONDS });
          else if (reserved) await active.redis.del(idemKey);
        } catch {
          console.error("[evaluation] limiter unavailable", { reason: "idempotency_update_failed" });
        } finally {
          reserved = false;
          await unlock();
        }
      },
    };
  } catch {
    if (reserved) {
      try {
        await active.redis.del(idemKey);
      } catch {
        console.error("[evaluation] limiter unavailable", { reason: "idempotency_cleanup_failed" });
      }
    }
    await unlock();
    console.error("[evaluation] limiter unavailable", { reason: "redis_error" });
    return { ok: false, error: "unavailable", status: 503 };
  }
}
