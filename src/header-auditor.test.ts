import { describe, expect, it } from "vitest";
import { auditResponseHeaders } from "./header-auditor";

describe("auditResponseHeaders", () => {
  it("returns no findings for a complete defensive header set", () => {
    const findings = auditResponseHeaders(
      "https://example.test/",
      [
        {
          name: "Content-Security-Policy",
          value: "default-src 'self'; frame-ancestors 'none'"
        },
        {
          name: "Strict-Transport-Security",
          value: "max-age=31536000"
        },
        {
          name: "X-Content-Type-Options",
          value: "nosniff"
        },
        {
          name: "Referrer-Policy",
          value: "strict-origin-when-cross-origin"
        },
        {
          name: "Permissions-Policy",
          value: "geolocation=()"
        }
      ]
    );

    expect(findings).toEqual([]);
  });

  it("reports missing defensive headers on HTTPS", () => {
    const findings = auditResponseHeaders(
      "https://example.test/",
      []
    );

    expect(findings.map((finding) => finding.title)).toContain(
      "Content Security Policy missing"
    );

    expect(findings.map((finding) => finding.title)).toContain(
      "HSTS missing"
    );

    expect(findings.map((finding) => finding.title)).toContain(
      "Frame embedding protection missing"
    );
  });

  it("does not require HSTS for an HTTP page", () => {
    const findings = auditResponseHeaders(
      "http://example.test/",
      []
    );

    expect(findings.map((finding) => finding.title)).not.toContain(
      "HSTS missing"
    );
  });

  it("matches header names case-insensitively", () => {
    const findings = auditResponseHeaders(
      "http://example.test/",
      [
        {
          name: "x-CoNtEnT-tYpE-oPtIoNs",
          value: "nosniff"
        }
      ]
    );

    expect(findings.map((finding) => finding.title)).not.toContain(
      "MIME sniffing protection missing"
    );
  });
});
