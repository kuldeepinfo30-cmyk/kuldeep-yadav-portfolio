import { useState } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { profile } from "../data/content";
import { Reveal } from "../lib/hooks";

type Status = "idle" | "sending" | "sent" | "draft" | "limited" | "error";

const servicesList = [
  "Full-stack product",
  "Marketing site",
  "Commerce",
  "Dashboard / internal tool",
  "API integration",
  "Repair / improvement",
  "Something else",
];

const timelines = ["1–5 days", "6–10 days", "11–20 days", "Flexible"];

export default function Contact({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    location: "",
    service: servicesList[0],
    timeline: timelines[1],
    message: "",
    honey: "",
  });

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((f) => ({ ...f, [k]: e.target.value }));
      setErrors((err) => ({ ...err, [k]: "" }));
    };

  function validate() {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = "That email does not look right.";
    if (form.message.trim().length < 20)
      e.message = "A little more detail helps me reply properly (20+ characters).";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  /** Last-resort path: keep the enquiry locally and open a pre-filled email. */
  function mailFallback() {
    try {
      const stored = JSON.parse(localStorage.getItem("ky_inquiries") ?? "[]");
      localStorage.setItem(
        "ky_inquiries",
        JSON.stringify([{ ...form, at: new Date().toISOString() }, ...stored].slice(0, 20)),
      );
    } catch {
      // Private mode or storage disabled. The email draft is the real fallback.
    }

    const body = [
      "Name: " + form.name,
      "Email: " + form.email,
      form.company ? "Company: " + form.company : "",
      form.location ? "Location: " + form.location : "",
      "Service: " + form.service,
      "Timeline: " + form.timeline,
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href =
      "mailto:" +
      profile.email +
      "?subject=" +
      encodeURIComponent("Project enquiry — " + form.service) +
      "&body=" +
      encodeURIComponent(body);
  }

  function post(url: string, body: Record<string, string>) {
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    if (form.honey) return;
    setStatus("sending");

    const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
    const relay = env?.VITE_FORM_ENDPOINT?.trim() ?? "";

    const payload: Record<string, string> = {
      name: form.name,
      email: form.email,
      company: form.company,
      location: form.location,
      service: form.service,
      timeline: form.timeline,
      message: form.message,
      source: "portfolio",
      honey: form.honey,
    };

    // 1. Own endpoint first: it validates again, rate limits per IP and reports
    //    a real delivery result. It is absent on plain static hosting (404) and
    //    returns 503 when no mail provider is configured — both fall through.
    try {
      const res = await post("/api/contact", payload);
      if (res.ok) {
        setStatus("sent");
        return;
      }
      // 429 is a genuine answer, not a failure: this visitor is sending too
      // fast. Say so instead of quietly opening a mail client.
      if (res.status === 429) {
        setStatus("limited");
        return;
      }
    } catch {
      // Offline, blocked or static host. Try the relay below.
    }

    // 2. Optional hosted relay (FormSubmit / Formspree style), which keeps its
    //    own field conventions.
    if (relay) {
      try {
        const res = await post(relay, {
          ...payload,
          _subject: "Project enquiry — " + form.service,
          _template: "table",
          _captcha: "false",
          _honey: form.honey,
        });
        if (res.ok) {
          // A relay answers with JSON once the address is confirmed, but with an
          // HTML "activate your form" page until then. Only JSON counts as sent,
          // so an unconfirmed relay never shows a false success.
          const raw = await res.text();
          let delivered = false;
          try {
            const data = JSON.parse(raw) as { success?: boolean | string };
            delivered = data.success === true || data.success === "true";
          } catch {
            delivered = false;
          }
          if (delivered) {
            setStatus("sent");
            return;
          }
        }
      } catch {
        // Fall through to the mail client so nothing is lost.
      }
    }

    // 3. Last resort: keep the enquiry locally and open a prefilled draft.
    mailFallback();
    setStatus("draft");
  }

  return (
    <section id="contact" className={compact ? "" : "section border-t border-ink/20"}>
      <div className="shell">
        {!compact && (
          <Reveal>
            <div className="section-head">
              <h2 className="boxed-title">Contact</h2>
              <p className="mx-auto max-w-[780px] text-[13.5px] leading-[1.85] text-muted sm:text-[15px]">
                Tell me what you are building, who it is for and when it needs to be live. I reply
                within one business day with a straight answer — including whether I am the right fit.
              </p>
              <a href={"mailto:" + profile.email} className="explore">
                {profile.email}
              </a>
            </div>
          </Reveal>
        )}

        <Reveal delay={60}>
          <div
            className={
              compact
                ? "max-w-none border border-ink/25 bg-chalk/55 p-5 sm:p-8"
                : "mx-auto mt-8 max-w-[900px] border border-ink/25 bg-chalk/55 p-5 sm:mt-10 sm:p-8"
            }
          >
            {status === "sent" || status === "draft" ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <span className="grid h-11 w-11 place-items-center border border-ink text-accent">
                  <Check className="h-5 w-5" strokeWidth={2} />
                </span>
                <h3 className="mt-6 font-display text-4xl leading-none tracking-[-0.04em] text-ink">
                  {status === "draft" ? "Draft ready." : "Sent. Thank you."}
                </h3>
                <p className="mt-4 max-w-[38ch] text-[13px] leading-[1.8] text-muted">
                  {status === "draft" ? (
                    <>
                      Your email app should have opened with the brief filled in — press send
                      there and it reaches me at{" "}
                      <a
                        href={"mailto:" + profile.email}
                        className="text-ink underline underline-offset-4"
                      >
                        {profile.email}
                      </a>
                      . Nothing opened? Write to the same address directly.
                    </>
                  ) : (
                    <>
                      Your message is with me. I reply within one business day. If it is urgent,
                      write to{" "}
                      <a
                        href={"mailto:" + profile.email}
                        className="text-ink underline underline-offset-4"
                      >
                        {profile.email}
                      </a>
                      .
                    </>
                  )}
                </p>
                <button onClick={() => setStatus("idle")} className="btn-outline mt-7">
                  Write another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/25 pb-3">
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink">
                    Project enquiry
                  </h3>
                  <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-ink/35">
                    Response / 1 business day
                  </span>
                </div>

                <div className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                  <Field label="Your name" error={errors.name}>
                    <input
                      className="field"
                      value={form.name}
                      onChange={set("name")}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </Field>
                  <Field label="Email" error={errors.email}>
                    <input
                      className="field"
                      type="email"
                      value={form.email}
                      onChange={set("email")}
                      placeholder="you@company.com"
                      autoComplete="email"
                    />
                  </Field>
                  <Field label="Company" optional>
                    <input
                      className="field"
                      value={form.company}
                      onChange={set("company")}
                      placeholder="Optional"
                      autoComplete="organization"
                    />
                  </Field>
                  <Field label="Timeline">
                    <select className="field" value={form.timeline} onChange={set("timeline")}>
                      {timelines.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="What do you need?">
                    <select className="field" value={form.service} onChange={set("service")}>
                      {servicesList.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Location" optional>
                    <input
                      className="field"
                      value={form.location}
                      onChange={set("location")}
                      placeholder="City / country"
                    />
                  </Field>
                </div>

                <div className="mt-4">
                  <Field label="Project details" error={errors.message}>
                    <textarea
                      className="field min-h-[112px] resize-y"
                      value={form.message}
                      onChange={set("message")}
                      placeholder="What are you building, who is it for, and what does done look like?"
                    />
                  </Field>
                </div>

                <input
                  type="text"
                  name="_honey"
                  value={form.honey}
                  onChange={set("honey")}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="pointer-events-none absolute h-0 w-0 opacity-0"
                />

                <div className="mt-7 flex justify-center">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 border border-ink px-7 py-3.5 font-mono text-[12px] uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-chalk disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-h-[54px] sm:text-[12.5px]"
                  >
                    {status === "sending" ? (
                      <>
                        Sending <Loader2 className="h-4 w-4 animate-spin" />
                      </>
                    ) : (
                      <>
                        Send the brief
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </div>

                {status === "limited" && (
                  <p
                    className="mt-4 text-center text-[12px] leading-relaxed text-accent"
                    aria-live="polite"
                  >
                    Several messages came from this connection already. Give it a few minutes, or
                    email{" "}
                    <a href={"mailto:" + profile.email} className="underline underline-offset-2">
                      {profile.email}
                    </a>
                    .
                  </p>
                )}

                {status === "error" && (
                  <p
                    className="mt-4 text-center text-[12px] leading-relaxed text-accent"
                    aria-live="polite"
                  >
                    Something blocked the submit. Email me directly at{" "}
                    <a href={"mailto:" + profile.email} className="underline underline-offset-2">
                      {profile.email}
                    </a>
                    .
                  </p>
                )}

                <p className="mt-4 text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.07em] text-ink/45">
                  No lists, no automated follow-ups. Your details are only used to reply.
                </p>
              </form>
            )}
          </div>
        </Reveal>

        <Reveal>
          <div className="mx-auto mt-6 grid max-w-[900px] gap-4 border-t border-ink/25 pt-4 text-[11.5px] text-ink/55 sm:grid-cols-3">
            <p>
              <span className="block font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink/40">Email</span>
              <a href={"mailto:" + profile.email} className="mt-1 block break-all font-medium text-ink/75 hover:text-accent">
                {profile.email}
              </a>
            </p>
            <p>
              <span className="block font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink/40">Based in</span>
              <span className="mt-1 block text-ink/70">{profile.location}</span>
            </p>
            <p>
              <span className="block font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink/40">Availability</span>
              <span className="mt-1 flex items-center gap-1.5 text-ink/70">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {profile.availability}
              </span>
            </p>
          </div>
        </Reveal>

        {!compact && (
          <Reveal>
            <div className="mx-auto mt-4 flex max-w-[900px] justify-center">
              <a
                href="/contact"
                className="inline-flex min-h-[40px] items-center gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/45 transition-colors hover:text-accent"
              >
                Open the dedicated contact page <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  children,
  error,
  optional,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
  optional?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1 flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.12em] text-ink/40">
        {label}
        {optional && <span className="text-ink/20">· optional</span>}
      </span>
      {children}
      {error && (
        <span className="mt-1 block text-[10px] text-accent" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}
