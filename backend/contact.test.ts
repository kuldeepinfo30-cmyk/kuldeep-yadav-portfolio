import { Readable } from "node:stream";
import type { IncomingMessage, ServerResponse } from "node:http";
import { beforeEach, describe, expect, it } from "vitest";
import handler from "./contact";

type MockResponse = ServerResponse & { body: string };

function request(body: unknown, options: { method?: string; ip?: string } = {}) {
  const raw = typeof body === "string" ? body : JSON.stringify(body);
  const req = Readable.from([Buffer.from(raw)]) as unknown as IncomingMessage & { body?: unknown };
  req.method = options.method ?? "POST";
  req.headers = { "x-forwarded-for": options.ip ?? "10.0.0.1" };
  Object.defineProperty(req, "socket", { value: { remoteAddress: options.ip ?? "10.0.0.1" } });
  return req;
}

function response(): MockResponse {
  const res = {
    statusCode: 0,
    body: "",
    setHeader() {
      return res;
    },
    end(payload?: string) {
      res.body = payload ?? "";
    },
  };
  return res as unknown as MockResponse;
}

const valid = {
  name: "Asha Verma",
  email: "asha@example.com",
  message: "I need a storefront with checkout and a small admin view for orders.",
};

beforeEach(() => {
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_TO;
});

describe("contact handler", () => {
  it("rejects non-POST methods", async () => {
    const res = response();
    await handler(request("", { method: "GET", ip: "10.1.0.1" }), res);
    expect(res.statusCode).toBe(405);
  });

  it("rejects invalid input with field errors", async () => {
    const res = response();
    await handler(request({ ...valid, message: "too short" }, { ip: "10.1.0.2" }), res);
    expect(res.statusCode).toBe(422);
    expect(res.body).toContain("message");
  });

  it("accepts a honeypot hit without sending mail", async () => {
    const res = response();
    await handler(request({ ...valid, honey: "bot" }, { ip: "10.1.0.3" }), res);
    expect(res.statusCode).toBe(202);
  });

  it("reports 503 when no mail provider is configured", async () => {
    const res = response();
    await handler(request(valid, { ip: "10.1.0.4" }), res);
    expect(res.statusCode).toBe(503);
    expect(res.body).toContain("email_not_configured");
  });

  it("retries a provider blip and delivers to every configured recipient", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_TO = "owner@example.com, backup@example.com";

    const sent: Array<Record<string, unknown>> = [];
    const originalFetch = globalThis.fetch;
    let attempt = 0;

    globalThis.fetch = (async (_input: unknown, init?: RequestInit) => {
      sent.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
      attempt += 1;
      if (attempt === 1) return new Response("provider busy", { status: 503 });
      return new Response(JSON.stringify({ id: "mail_test_1" }), { status: 200 });
    }) as typeof fetch;

    try {
      const res = response();
      await handler(request(valid, { ip: "10.2.0.1" }), res);

      expect(res.statusCode).toBe(202);
      expect(sent).toHaveLength(2);
      expect(sent[0].to).toEqual(["owner@example.com", "backup@example.com"]);
      expect(sent[1].reply_to).toBe(valid.email);
      expect(String(sent[1].subject)).toContain("Asha Verma");
    } finally {
      globalThis.fetch = originalFetch;
      delete process.env.RESEND_API_KEY;
      delete process.env.CONTACT_TO;
    }
  });

  it("does not retry a rejected key or unverified sender", async () => {
    process.env.RESEND_API_KEY = "re_bad_key";
    process.env.CONTACT_TO = "owner@example.com";

    const originalFetch = globalThis.fetch;
    let calls = 0;
    globalThis.fetch = (async () => {
      calls += 1;
      return new Response(JSON.stringify({ message: "API key is invalid" }), { status: 401 });
    }) as typeof fetch;

    try {
      const res = response();
      await handler(request(valid, { ip: "10.2.0.2" }), res);
      expect(res.statusCode).toBe(502);
      expect(calls).toBe(1);
    } finally {
      globalThis.fetch = originalFetch;
      delete process.env.RESEND_API_KEY;
      delete process.env.CONTACT_TO;
    }
  });
});
