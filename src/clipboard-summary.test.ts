import { describe, expect, it } from "vitest";
import type { AuditReport } from "./report";
import { createClipboardSummary } from "./clipboard-summary";

const report: AuditReport = {
  url: "https://example.test/",
  title: "Example",
  score: 60,
  findings: [
    {
      severity: "high",
      title: "Page does not use HTTPS",
      detail: "The active page is not using HTTPS transport.",
      penalty: 35
    }
  ],
  scannedAt: "2026-07-29T10:00:00.000Z"
};

describe("createClipboardSummary", () => {
  it("creates a concise text summary", () => {
    const result = createClipboardSummary(report);

    expect(result).toContain("Browser Security Posture Summary");
    expect(result).toContain("URL: https://example.test/");
    expect(result).toContain("Posture score: 60/100");
    expect(result).toContain("Posture band: Attention");
    expect(result).toContain("Findings: 1");
    expect(result).toContain("not a vulnerability verdict");
  });
});
