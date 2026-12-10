import { createHmac, randomUUID } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const VISITOR_MINUTE = 5;
const VISITOR_DAY = 30;
const DEFAULT_GLOBAL_MINUTE = 60;
const DEFAULT_GLOBAL_DAY = 1000;
const MINUTE_MS = 60_000;
const DAY_MS = 86_400_000;
const LOCK_SECONDS = 20;

const UNLOCK_SCRIPT = `if redis.call("get", KEYS[1]) == ARGV[1] then return redis.call("del", KEYS[1]) else return 0 end`;

export type GuardResult =
  | { ok: true; release: () => Promise<void> }
  | { ok: false; error: "rate_limit" | "unavailable"; status: 429 | 503 };

type MemoryBucket = { minute: number[]; day: number[]; busy: boolean };

const localVisitors = new Map<string, MemoryBucket>();
const localGlobal: MemoryBucket = { minute: [], day: [], busy: false };

type LimiterBundle = {
  redis: Redis;
  visitorMinute: Ratelimit;
  visitorDay: Ratelimit;
  globalMinute: Ratelimit;
  globalDay: Ratelimit;
  signature: string;
};

let bundle: LimiterBundle | null = null;

function productionRuntime() {
  return process.env.NODE_ENV === "production";
}

function credential(name: string) {
  return process.env[name]?.trim() ?? "";
}

function configuredLimit(name: string, fallback: number): number | null {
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

function localGuard(minuteLimit: number, dayLimit: number): GuardResult {
  const now = Date.now();
  const visitor = localVisitors.get("local") ?? { minute: [], day: [], busy: false };
  visitor.minute = prune(visitor.minute, MINUTE_MS, now);
  visitor.day = prune(visitor.day, DAY_MS, now);
  localGlobal.minute = prune(localGlobal.minute, MINUTE_MS, now);
  localGlobal.day = prune(localGlobal.day, DAY_MS, now);
  localVisitors.set("local", visitor);

  if (visitor.busy) return { ok: false, error: "rate_limit", status: 429 };
  const blocked =
    visitor.minute.length >= VISITOR_MINUTE ||
    visitor.day.length >= VISITOR_DAY ||
    localGlobal.minute.length >= minuteLimit ||
    localGlobal.day.length >= dayLimit;
  if (blocked) return { ok: false, error: "rate_limit", status: 429 };

  visitor.busy = true;
  visitor.minute.push(now);
  visitor.day.push(now);
  localGlobal.minute.push(now);
  localGlobal.day.push(now);
  return {
    ok: true,
    release: async () => {
      visitor.busy = false;
    },
  };
}

function platformAddress(request: Request) {
  const value = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ?? "";
  if (!value || value.length > 64 || !/^[0-9a-fA-F:.]+$/.test(value)) return "";
  return value;
}

function limiters(url: string, token: string, minuteLimit: number, dayLimit: number, prefix: string) {
  const signature = `${url}\n${createHmac("sha256", "limiter").update(token).digest("hex")}\n${minuteLimit}\n${dayLimit}\n${prefix}`;
  if (bundle?.signature === signature) return bundle;
  const redis = new Redis({ url, token, enableTelemetry: false, latencyLogging: false });
  const shared = { redis, analytics: false as const, enableTelemetry: false, ephemeralCache: false as const };
  bundle = {
    redis,
    visitorMinute: new Ratelimit({ ...shared, limiter: Ratelimit.slidingWindow(VISITOR_MINUTE, "60 s"), prefix: `${prefix}:visitor:minute` }),
    visitorDay: new Ratelimit({ ...shared, limiter: Ratelimit.slidingWindow(VISITOR_DAY, "1 d"), prefix: `${prefix}:visitor:day` }),
    globalMinute: new Ratelimit({ ...shared, limiter: Ratelimit.slidingWindow(minuteLimit, "60 s"), prefix: `${prefix}:global:minute` }),
    globalDay: new Ratelimit({ ...shared, limiter: Ratelimit.slidingWindow(dayLimit, "1 d"), prefix: `${prefix}:global:day` }),
    signature,
  };
  return bundle;
}

export async function runDistributedGuard(input: {
  url: string;
  token: string;
  visitor: string;
  minuteLimit: number;
  dayLimit: number;
  prefix: string;
  globalId: string;
}): Promise<GuardResult> {
  const active = limiters(input.url, input.token, input.minuteLimit, input.dayLimit, input.prefix);
  const lockKey = `${input.prefix}:inflight:${input.visitor}`;
  const lockToken = randomUUID();
  let locked = false;

  const release = async () => {
    if (!locked) return;
    locked = false;
    try {
      await active.redis.eval(UNLOCK_SCRIPT, [lockKey], [lockToken]);
    } catch {
      console.error("[assistant] limiter unavailable", { reason: "lock_release_failed" });
    }
  };

  try {
    const acquired = await active.redis.set(lockKey, lockToken, { nx: true, ex: LOCK_SECONDS });
    if (acquired !== "OK") return { ok: false, error: "rate_limit", status: 429 };
    locked = true;
    const checks = await Promise.all([
      active.visitorMinute.limit(input.visitor),
      active.visitorDay.limit(input.visitor),
      active.globalMinute.limit(input.globalId),
      active.globalDay.limit(input.globalId),
    ]);
    if (checks.some((check) => !check.success)) {
      await release();
      return { ok: false, error: "rate_limit", status: 429 };
    }
    return { ok: true, release };
  } catch {
    await release();
    console.error("[assistant] limiter unavailable", { reason: "redis_error" });
    return { ok: false, error: "unavailable", status: 503 };
  }
}

export async function guardAssistantRequest(request: Request): Promise<GuardResult> {
  const minuteLimit = configuredLimit("ASSISTANT_GLOBAL_MINUTE_LIMIT", DEFAULT_GLOBAL_MINUTE);
  const dayLimit = configuredLimit("ASSISTANT_GLOBAL_DAILY_LIMIT", DEFAULT_GLOBAL_DAY);
  if (minuteLimit === null || dayLimit === null) {
    console.error("[assistant] limiter unavailable", { reason: "invalid_limit" });
    return { ok: false, error: "unavailable", status: 503 };
  }

  const url = credential("UPSTASH_REDIS_REST_URL");
  const token = credential("UPSTASH_REDIS_REST_TOKEN");
  const secret = credential("ASSISTANT_RATE_LIMIT_SECRET");
  if (!url || !token || !secret) {
    if (productionRuntime()) {
      console.error("[assistant] limiter unavailable", { reason: "missing_config" });
      return { ok: false, error: "unavailable", status: 503 };
    }
    return localGuard(minuteLimit, dayLimit);
  }

  const address = platformAddress(request);
  if (productionRuntime() && !address) {
    console.error("[assistant] limiter unavailable", { reason: "missing_platform_address" });
    return { ok: false, error: "unavailable", status: 503 };
  }
  const visitor = createHmac("sha256", secret).update(address || "development").digest("hex");
  const prefix = productionRuntime() ? "bioenergy:assistant" : "bioenergy:assistant:development";
  const globalId = productionRuntime() ? "site" : "development";
  return runDistributedGuard({ url, token, visitor, minuteLimit, dayLimit, prefix, globalId });
}
