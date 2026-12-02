import { describe, expect, it } from "vitest";
import { enquiryToHtml, enquiryToText, parseEnquiry } from "./enquiry";

const valid = {
  name: "Asha Verma",
  email: "asha@example.com",
  message: "I need a storefront with checkout and a small admin view for orders.",
};

describe("parseEnquiry", () => {
  it("fills the optional defaults", () => {
    const result = parseEnquiry(valid);
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.timeline).toBe("Flexible");
    expect(result.data.company).toBe("");
    expect(result.data.honey).toBe("");
  });

  it("rejects a message that is too short", () => {
    expect(parseEnquiry({ ...valid, message: "hi" }).success).toBe(false);
  });

  it("rejects a malformed email", () => {
    expect(parseEnquiry({ ...valid, email: "asha@" }).success).toBe(false);
  });

  it("lets the handler decide about a filled honeypot", () => {
    expect(parseEnquiry({ ...valid, honey: "https://spam.example" }).success).toBe(true);
  });
});

describe("email rendering", () => {
  it("escapes visitor input in the HTML body", () => {
    const result = parseEnquiry({ ...valid, name: "<script>alert(1)</script>" });
    expect(result.success).toBe(true);
    if (!result.success) return;
    const html = enquiryToHtml(result.data);
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });

  it("writes a readable plain-text version", () => {
    const result = parseEnquiry(valid);
    expect(result.success).toBe(true);
    if (!result.success) return;
    const text = enquiryToText(result.data);
    expect(text).toContain("Email: asha@example.com");
    expect(text).toContain("Timeline: Flexible");
  });
});
