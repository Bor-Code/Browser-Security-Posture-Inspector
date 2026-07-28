import { describe, expect, it } from "vitest";
import { mergeAuditFindings } from "./audit-merge";
import type { AuditFinding, AuditReport } from "./report";

const domReport: AuditReport = {
  url: "https://example.test/",
  title: "Example",
  score: 75,
  findings: [
    {
      severity: "high",
      title: "Insecure form submission",
      detail: "A form submits over HTTP.",
      penalty: 25
    }
  ],
  scannedAt: "2026-07-28T17:00:00.000Z"
};

const headerFinding: AuditFinding = {
  severity: "medium",
  title: "Content Security Policy missing",
  detail: "The response does not include a CSP header.",
  penalty: 15
};

describe("mergeAuditFindings", () => {
  it("combines DOM and header findings", () => {
    const result = mergeAuditFindings(domReport, [headerFinding]);

    expect(result.findings).toHaveLength(2);
    expect(result.score).toBe(60);
  });

  it("removes the empty DOM placeholder", () => {
    const emptyDomReport: AuditReport = {
      ...domReport,
      score: 100,
      findings: [
        {
          severity: "info",
          title: "No observable DOM findings",
          detail: "No DOM findings were detected.",
          penalty: 0
        }
      ]
    };

    const result = mergeAuditFindings(
      emptyDomReport,
      [headerFinding]
    );

    expect(result.findings).toEqual([headerFinding]);
    expect(result.score).toBe(85);
  });

  it("returns a single informational finding when empty", () => {
    const emptyReport: AuditReport = {
      ...domReport,
      score: 100,
      findings: []
    };

    const result = mergeAuditFindings(emptyReport, []);

    expect(result.findings).toHaveLength(1);
    expect(result.findings[0].severity).toBe("info");
    expect(result.score).toBe(100);
  });
});
