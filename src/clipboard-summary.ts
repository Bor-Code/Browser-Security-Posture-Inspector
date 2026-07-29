import type { AuditReport } from "./report";
import { getPostureBand } from "./posture-rating";
import { createReportSummary } from "./report-summary";

export function createClipboardSummary(report: AuditReport): string {
  const postureBand = getPostureBand(report.score);
  const reviewSummary = createReportSummary(report);

  return [
    "Browser Security Posture Summary",
    `URL: ${report.url}`,
    `Page title: ${report.title}`,
    `Posture score: ${report.score}/100`,
    `Posture band: ${postureBand.label}`,
    `Review summary: ${reviewSummary}`,
    `Findings: ${report.findings.length}`,
    `Scanned at: ${report.scannedAt}`,
    "Note: This summary is not a vulnerability verdict."
  ].join("\n");
}
