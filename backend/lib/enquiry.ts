import { z } from "zod";

/**
 * Single source of truth for what a valid enquiry looks like.
 * The browser does light validation for UX; this schema is the real gate.
 */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80, "Name is too long"),
  email: z.string().trim().email("Enter a valid email").max(160),
  company: z.string().trim().max(120).default(""),
  location: z.string().trim().max(120).default(""),
  service: z.string().trim().max(80).default("General enquiry"),
  timeline: z.string().trim().max(40).default("Flexible"),
  message: z.string().trim().min(20, "Tell me a little more").max(4000, "Message is too long"),
  source: z.string().trim().max(40).default("portfolio"),
  /** Honeypot. Real people never fill this; a filled value is handled quietly. */
  honey: z.string().max(200).optional().default(""),
});

export type Enquiry = z.infer<typeof enquirySchema>;

export function parseEnquiry(input: unknown) {
  return enquirySchema.safeParse(input);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function enquiryToText(enquiry: Enquiry): string {
  return [
    "Name: " + enquiry.name,
    "Email: " + enquiry.email,
    enquiry.company ? "Company: " + enquiry.company : "",
    enquiry.location ? "Location: " + enquiry.location : "",
    "Service: " + enquiry.service,
    "Timeline: " + enquiry.timeline,
    "Source: " + enquiry.source,
    "",
    enquiry.message,
  ]
    .filter(Boolean)
    .join("\n");
}

export function enquiryToHtml(enquiry: Enquiry): string {
  const rows: [string, string][] = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Company", enquiry.company || "—"],
    ["Location", enquiry.location || "—"],
    ["Service", enquiry.service],
    ["Timeline", enquiry.timeline],
    ["Source", enquiry.source],
  ];

  const table = rows
    .map(
      ([label, value]) =>
        '<tr><td style="padding:6px 16px 6px 0;color:#6b6b66;font:12px/1.5 system-ui,sans-serif">' +
        escapeHtml(label) +
        '</td><td style="padding:6px 0;color:#171512;font:13px/1.5 system-ui,sans-serif">' +
        escapeHtml(value) +
        "</td></tr>",
    )
    .join("");

  return [
    '<div style="background:#f4f2ec;padding:24px">',
    '<div style="max-width:560px;margin:0 auto;background:#fbfaf7;border:1px solid #dcd9d0;padding:24px">',
    '<p style="margin:0 0 4px;font:11px/1.4 ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#9a978e">Portfolio enquiry</p>',
    '<h1 style="margin:0 0 16px;font:600 22px/1.2 system-ui,sans-serif;color:#171512">' +
    escapeHtml(enquiry.service) +
    "</h1>",
    '<table role="presentation" style="width:100%;border-collapse:collapse">' + table + "</table>",
    '<div style="margin-top:20px;border-top:1px solid #dcd9d0;padding-top:16px;white-space:pre-wrap;color:#3c3a34;font:13px/1.7 system-ui,sans-serif">' +
    escapeHtml(enquiry.message) +
    "</div>",
    "</div></div>",
  ].join("");
}
