import type { IncomingMessage, ServerResponse } from "node:http";
import { enquiryToHtml, enquiryToText, parseEnquiry, type Enquiry } from "./lib/enquiry";

type ApiRequest = IncomingMessage & { body?: unknown };

const MAX_BODY_BYTES = 64 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

function clientIp(req: ApiRequest): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) return forwarded.split(",")[0].trim();
  return req.socket?.remoteAddress ?? "unknown";
}

/** Best-effort in-memory limiter. Serverless instances are short-lived, so this is a speed bump, not a wall. */
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = buckets.get(ip);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > MAX_PER_WINDOW;
}

async function readJsonBody(req: ApiRequest): Promise<unknown> {
  // Vercel parses JSON bodies for us; the Vite dev middleware does not.
  if (req.body !== undefined && req.body !== null) {
    return typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  }

  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buffer = typeof chunk === "string" ? Buffer.from(chunk) : (chunk as Buffer);
    size += buffer.length;
    if (size > MAX_BODY_BYTES) throw new Error("payload_too_large");
    chunks.push(buffer);
  }

  const raw = Buffer.concat(chunks).toString("utf8").trim();
  return raw ? JSON.parse(raw) : {};
}

function send(res: ServerResponse, status: number, payload: Record<string, unknown>) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RETRYABLE_STATUS = new Set([429, 500, 502, 503, 504]);
const DELIVERY_TIMEOUT_MS = 8_000;
const MAX_ATTEMPTS = 2;

type MailConfig = { apiKey: string; to: string[]; from: string };

function recipients(value: string | undefined): string[] {
  return (value ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => entry.includes("@"));
}

/**
 * Everything the provider needs, validated once. A half-written env var should
 * fail loudly as "not configured" instead of sending with a broken From line.
 */
function mailConfig(): MailConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = recipients(process.env.CONTACT_TO);
  const configuredFrom = process.env.CONTACT_FROM?.trim();
  const from = configuredFrom && configuredFrom.includes("@")
    ? configuredFrom
    : "Kuldeep Yadav <onboarding@resend.dev>";

  if (!apiKey || to.length === 0) return null;
  return { apiKey, to, from };
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Delivery is provider-agnostic on purpose: Resend over plain fetch, so the
 * function has no mail dependency to keep patched. One retry covers the usual
 * provider blip; a hard rejection (bad key, unverified domain) is not retried.
 */
async function deliver(enquiry: Enquiry): Promise<"sent" | "not_configured" | "failed"> {
  const config = mailConfig();
  if (!config) return "not_configured";

  const payload = {
    from: config.from,
    to: config.to,
    reply_to: enquiry.email,
    subject: "Project enquiry — " + enquiry.service + " (" + enquiry.name + ")",
    text: enquiryToText(enquiry),
    html: enquiryToHtml(enquiry),
  };

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(RESEND_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + config.apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
      });

      if (response.ok) {
        const data = (await response.json().catch(() => null)) as { id?: string } | null;
        console.info("contact_delivered", data?.id ?? "accepted");
        return "sent";
      }

      const detail = (await response.text().catch(() => "")).slice(0, 300);
      console.error("contact_delivery_rejected", response.status, detail);

      if (!RETRYABLE_STATUS.has(response.status) || attempt === MAX_ATTEMPTS) return "failed";
    } catch (error) {
      const reason = error instanceof Error ? error.name + ": " + error.message : String(error);
      console.error("contact_delivery_error", reason);
      if (attempt === MAX_ATTEMPTS) return "failed";
    }

    await sleep(attempt * 400);
  }

  return "failed";
}

export default async function handler(req: ApiRequest, res: ServerResponse): Promise<void> {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    send(res, 405, { error: "method_not_allowed" });
    return;
  }

  if (isRateLimited(clientIp(req))) {
    send(res, 429, {
      error: "rate_limited",
      message: "That is a lot of messages. Try again in a few minutes.",
    });
    return;
  }

  let body: unknown;
  try {
    body = await readJsonBody(req);
  } catch {
    send(res, 400, { error: "invalid_body" });
    return;
  }

  const parsed = parseEnquiry(body);
  if (!parsed.success) {
    send(res, 422, { error: "invalid_input", fields: parsed.error.flatten().fieldErrors });
    return;
  }

  const enquiry = parsed.data;

  // Honeypot hit: accept quietly so the bot does not retry.
  if (enquiry.honey.trim()) {
    send(res, 202, { ok: true });
    return;
  }

  const result = await deliver(enquiry);
  if (result === "sent") {
    send(res, 202, { ok: true });
    return;
  }
  if (result === "not_configured") {
    send(res, 503, {
      error: "email_not_configured",
      message: "The contact API is running but no mail provider is configured yet.",
    });
    return;
  }

  send(res, 502, { error: "delivery_failed", message: "The mail provider rejected the message." });
}
