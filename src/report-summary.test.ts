import { describe, expect, it } from "vitest";
import type { AuditReport } from "./report";
import { createReportSummary } from "./report-summary";

const baseReport: AuditReport = {
  url: "https://example.test/",
  title: "Example",
  score: 100,
  findings: [],
  scannedAt: "2026-07-29T10:00:00.000Z"
};

describe("createReportSummary", () => {
  it("prioritizes high severity findings", () => {
    const report: AuditReport = {
      ...baseReport,
      findings: [
        {
          severity: "medium",
          title: "Content Security Policy missing",
          detail: "The response does not include a CSP header.",
          penalty: 15
        },
        {
          severity: "high",
          title: "Page does not use HTTPS",
          detail: "The active page is not using HTTPS transport.",
          penalty: 35
        }
      ]
    };

    expect(createReportSummary(report)).toBe(
      "High-priority manual review is recommended based on observable findings."
    );
  });

  it("summarizes medium findings when no high finding exists", () => {
    const report: AuditReport = {
      ...baseReport,
      findings: [
        {
          severity: "medium",
          title: "Content Security Policy missing",
          detail: "The response does not include a CSP header.",
          penalty: 15
        }
      ]
    };

    expect(createReportSummary(report)).toBe(
      "Manual review is recommended for medium-priority observable findings."
    );
  });

  it("summarizes low findings when no high or medium finding exists", () => {
    const report: AuditReport = {
      ...baseReport,
      findings: [
        {
          severity: "low",
          title: "Referrer Policy missing",
          detail: "The response does not include a Referrer-Policy header.",
          penalty: 5
        }
      ]
    };

    expect(createReportSummary(report)).toBe(
      "Low-priority findings were observed and should be reviewed when relevant."
    );
  });

  it("summarizes clean or informational reports", () => {
    const report: AuditReport = {
      ...baseReport,
      findings: [
        {
          severity: "info",
          title: "No observable findings",
          detail: "The current checks did not identify an issue.",
          penalty: 0
        }
      ]
    };

    expect(createReportSummary(report)).toBe(
      "No high, medium, or low priority findings were observed by the current checks."
    );
  });
});
