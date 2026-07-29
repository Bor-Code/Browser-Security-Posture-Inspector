import type { AuditFinding, AuditReport } from "./report";

function hasSeverity(
  findings: readonly AuditFinding[],
  severity: AuditFinding["severity"]
): boolean {
  return findings.some((finding) => finding.severity === severity);
}

export function createReportSummary(report: AuditReport): string {
  if (hasSeverity(report.findings, "high")) {
    return "High-priority manual review is recommended based on observable findings.";
  }

  if (hasSeverity(report.findings, "medium")) {
    return "Manual review is recommended for medium-priority observable findings.";
  }

  if (hasSeverity(report.findings, "low")) {
    return "Low-priority findings were observed and should be reviewed when relevant.";
  }

  return "No high, medium, or low priority findings were observed by the current checks.";
}
