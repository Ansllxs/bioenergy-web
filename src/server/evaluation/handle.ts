import { Resend } from "resend";
import { renderEvaluationMail } from "./email";
import { claimEvaluation } from "./limits";
import { parseEvaluation } from "./schema";

const MAX_BODY = 8_000;
const TIMEOUT_MS = 12_000;
const APPROVED_ORIGINS = new Set(["https://www.bioenergysol.com", "https://bioenergysol.com"]);

export type EvaluationResponse = { status: number; body: { ok: true } | { error: string } };

function mailbox(value: string) {
  const email = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : "";
}

function originAllowed(request: Request) {
  const origin = request.headers.get("origin");
  const production = process.env.NODE_ENV === "production";
  if (!origin) return !production;
  if (APPROVED_ORIGINS.has(origin)) return true;
  const hosts = [process.env.VERCEL_PROJECT_PRODUCTION_URL, process.env.VERCEL_URL];
  if (hosts.some((host) => host && origin === `https://${host}`)) return true;
  if (production) return false;
  try {
    const hostname = new URL(origin).hostname;
    return hostname === "localhost" || hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

export async function handleEvaluation(request: Request): Promise<EvaluationResponse> {
  if (!originAllowed(request)) {
    console.error("[evaluation] request rejected", { reason: "origin" });
    return { status: 403, body: { error: "invalid" } };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const recipient = mailbox(process.env.EVALUATION_RECIPIENT_EMAIL ?? "");
  const fromEmail = mailbox(process.env.EVALUATION_FROM_EMAIL ?? "");
  if (!apiKey || !recipient || !fromEmail) {
    console.error("[evaluation] delivery unavailable", { reason: "missing_config" });
    return { status: 503, body: { error: "unavailable" } };
  }

  let raw = "";
  try {
    raw = await request.text();
  } catch {
    return { status: 400, body: { error: "invalid" } };
  }
  if (raw.length > MAX_BODY) return { status: 413, body: { error: "invalid" } };

  let submission: ReturnType<typeof parseEvaluation>;
  try {
    submission = parseEvaluation(JSON.parse(raw));
  } catch {
    return { status: 400, body: { error: "invalid" } };
  }
  if (submission === "honeypot") return { status: 200, body: { ok: true } };
  if (!submission) return { status: 400, body: { error: "invalid" } };

  const claim = await claimEvaluation(request, submission.idempotencyKey);
  if (!claim.ok) {
    return { status: claim.status, body: { error: claim.error === "in_progress" ? "in_progress" : claim.error } };
  }
  if (claim.alreadySent) return { status: 200, body: { ok: true } };

  const mail = renderEvaluationMail(submission, recipient, fromEmail);
  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from: mail.from,
      to: mail.to,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
      ...(mail.replyTo ? { replyTo: mail.replyTo } : {}),
    }, {
      idempotencyKey: submission.idempotencyKey,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (result.error || !result.data?.id) {
      await claim.finish(false);
      console.error("[evaluation] delivery failed", { reason: result.error?.name || "rejected" });
      return { status: 503, body: { error: "unavailable" } };
    }
    await claim.finish(true);
    return { status: 200, body: { ok: true } };
  } catch {
    await claim.finish(false);
    console.error("[evaluation] delivery failed", { reason: "timeout_or_network" });
    return { status: 503, body: { error: "unavailable" } };
  }
}
