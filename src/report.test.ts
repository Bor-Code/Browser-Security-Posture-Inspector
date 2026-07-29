import { describe, expect, it } from "vitest";
import {
  AUDIT_REPORT_SCHEMA_VERSION,
  type AuditReport,
  summarizeFindingsBySeverity,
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
    },
    {
      severity: "medium",
      title: "Content Security Policy missing",
      detail: "The response does not include a CSP header.",
      penalty: 15
    }
  ],
  scannedAt: "2026-07-28T17:00:00.000Z"
};

describe("audit report exporters", () => {
  it("summarizes findings by severity", () => {
    expect(summarizeFindingsBySeverity(report.findings)).toEqual({
      high: 1,
      medium: 1,
      low: 0,
      info: 0
    });
  });

  it("creates a versioned JSON report with summary and posture band", () => {
    const result = JSON.parse(toJsonReport(report));

    expect(result.schemaVersion).toBe(AUDIT_REPORT_SCHEMA_VERSION);
    expect(result.score).toBe(60);
    expect(result.findings).toHaveLength(2);
    expect(result.findingSummary).toEqual({
      high: 1,
      medium: 1,
      low: 0,
      info: 0
    });
    expect(result.postureBand.rating).toBe("attention");
    expect(result.reviewSummary).toContain("High-priority manual review");
  });

  it("creates a readable Markdown report", () => {
    const result = toMarkdownReport(report);

    expect(result).toContain("# Browser Security Posture Report");
    expect(result).toContain("Posture score: 60/100");
    expect(result).toContain("Posture band: Attention");
    expect(result).toMatch(/Review summary: High\\-priority manual review/);
    expect(result).toContain("## Finding Summary");
    expect(result).toContain("| HIGH | 1 |");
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





