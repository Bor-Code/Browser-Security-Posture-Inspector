export type FindingSeverity = "high" | "medium" | "low" | "info";

export interface SeverityFinding {
  severity: FindingSeverity;
}

export interface SeveritySummary {
  high: number;
  medium: number;
  low: number;
  info: number;
}

export function summarizeSeverities(
  findings: readonly SeverityFinding[]
): SeveritySummary {
  return findings.reduce<SeveritySummary>(
    (summary, finding) => {
      summary[finding.severity] += 1;
      return summary;
    },
    {
      high: 0,
      medium: 0,
      low: 0,
      info: 0
    }
  );
}
