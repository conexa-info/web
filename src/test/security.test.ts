import { beforeEach, describe, expect, it } from "vitest";
import { securityHeaders, withSecurityHeaders } from "@/lib/security-headers";
import { allowSubmission, resetSubmissionLimits } from "@/lib/submit-lead";

describe("submission rate limit", () => {
  beforeEach(() => resetSubmissionLimits());

  it("allows five submissions per IP in ten minutes, then blocks", () => {
    const t = 1_000_000;
    for (let i = 0; i < 5; i++) expect(allowSubmission("1.1.1.1", t + i)).toBe(true);
    expect(allowSubmission("1.1.1.1", t + 10)).toBe(false);
    expect(allowSubmission("2.2.2.2", t + 10)).toBe(true);
    expect(allowSubmission("1.1.1.1", t + 10 * 60 * 1000 + 1)).toBe(true);
  });

  it("caps the whole instance", () => {
    const t = 1_000_000;
    for (let i = 0; i < 60; i++) expect(allowSubmission(`10.0.0.${i}`, t)).toBe(true);
    expect(allowSubmission("10.0.1.1", t)).toBe(false);
  });
});

describe("security headers", () => {
  it("refuses framing only on the public domain", () => {
    const prod = securityHeaders("www.conexa-agency.com.ar");
    expect(prod["X-Frame-Options"]).toBe("DENY");
    expect(prod["Content-Security-Policy-Report-Only"]).toContain("frame-ancestors 'none'");

    const preview = securityHeaders("abc.lovable.app");
    expect(preview["X-Frame-Options"]).toBeUndefined();
    expect(preview["Content-Security-Policy-Report-Only"]).not.toContain("frame-ancestors");
  });

  it("allows the booking calendar and video players to load", () => {
    const csp = securityHeaders("conexa-agency.com.ar")["Content-Security-Policy-Report-Only"];
    for (const src of [
      "calendar.google.com",
      "www.tiktok.com",
      "www.instagram.com",
      "www.youtube-nocookie.com",
    ])
      expect(csp).toContain(src);
  });

  it("keeps the status, body and existing headers of a response", async () => {
    const res = withSecurityHeaders(
      new Response("hi", { status: 404, headers: { "content-type": "text/plain" } }),
      new Request("https://conexa-agency.com.ar/x"),
    );
    expect(res.status).toBe(404);
    expect(res.headers.get("content-type")).toBe("text/plain");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(await res.text()).toBe("hi");
  });
});
