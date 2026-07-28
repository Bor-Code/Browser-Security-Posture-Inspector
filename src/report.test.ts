import { describe, expect, it } from "vitest";
import {
  type AuditReport,
  toJsonReport,
  toMarkdownReport
} from "./report";

const report: AuditReport = {
  url: "https://example.test/",
  title: "Example Page",
  score: 60,
  findings: [
    {
      severity: "high",
      title: "Insecure form submission",
      detail: "A form may submit data over HTTP.",
      penalty: 25
    }
  ],
  scannedAt: "2026-07-28T17:00:00.000Z"
};

describe("audit report exporters", () => {
  it("creates a versioned JSON report", () => {
    const result = JSON.parse(toJsonReport(report));

    expect(result.schemaVersion).toBe(1);
    expect(result.score).toBe(60);
    expect(result.findings).toHaveLength(1);
  });

  it("creates a readable Markdown report", () => {
    const result = toMarkdownReport(report);

    expect(result).toContain("# Browser Security Posture Report");
    expect(result).toContain("Posture score: 60/100");
    expect(result).toContain("[HIGH] Insecure form submission");
  });

  it("escapes page-controlled HTML in Markdown output", () => {
    const unsafeReport: AuditReport = {
      ...report,
      title: "<script>alert(1)</script>"
    };

    const result = toMarkdownReport(unsafeReport);

    expect(result).not.toContain("<script>");
    expect(result).toContain("&lt;script&gt;");
  });
});
