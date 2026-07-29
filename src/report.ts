export const AUDIT_REPORT_SCHEMA_VERSION = 1;

import {
  getPostureBand,
  type PostureBand
} from "./posture-rating";
import { createReportSummary } from "./report-summary";

export type AuditSeverity = "high" | "medium" | "low" | "info";

export interface AuditFinding {
  severity: AuditSeverity;
  title: string;
  detail: string;
  penalty: number;
}

export interface AuditReport {
  url: string;
  title: string;
  score: number;
  findings: AuditFinding[];
  scannedAt: string;
}

export type SeveritySummary = Record<AuditSeverity, number>;

interface ExportedAuditReport extends AuditReport {
  schemaVersion: typeof AUDIT_REPORT_SCHEMA_VERSION;
  findingSummary: SeveritySummary;
  postureBand: PostureBand;
  reviewSummary: string;
}

const severityOrder: readonly AuditSeverity[] = [
  "high",
  "medium",
  "low",
  "info"
];

function escapeMarkdown(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\r?\n/g, " ")
    .replace(/([\\`*_{}[\]()#+\-.!|])/g, "\\$1");
}

export function summarizeFindingsBySeverity(
  findings: readonly AuditFinding[]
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

export function toJsonReport(report: AuditReport): string {
  const exportedReport: ExportedAuditReport = {
    schemaVersion: AUDIT_REPORT_SCHEMA_VERSION,
    ...report,
    findingSummary: summarizeFindingsBySeverity(report.findings),
    postureBand: getPostureBand(report.score),
    reviewSummary: createReportSummary(report)
  };

  return JSON.stringify(exportedReport, null, 2);
}

export function toMarkdownReport(report: AuditReport): string {
  const summary = summarizeFindingsBySeverity(report.findings);
  const postureBand = getPostureBand(report.score);
  const reviewSummary = createReportSummary(report);

  const lines = [
    "# Browser Security Posture Report",
    "",
    `- URL: ${escapeMarkdown(report.url)}`,
    `- Page title: ${escapeMarkdown(report.title)}`,
    `- Posture score: ${report.score}/100`,
    `- Posture band: ${escapeMarkdown(postureBand.label)}`,
    `- Review summary: ${escapeMarkdown(reviewSummary)}`,
    `- Scanned at: ${escapeMarkdown(report.scannedAt)}`,
    "",
    "## Finding Summary",
    "",
    "| Severity | Count |",
    "| --- | ---: |"
  ];

  for (const severity of severityOrder) {
    lines.push(
      `| ${severity.toUpperCase()} | ${summary[severity]} |`
    );
  }

  lines.push(
    "",
    "## Findings",
    ""
  );

  for (const finding of report.findings) {
    lines.push(
      `### [${finding.severity.toUpperCase()}] ${escapeMarkdown(finding.title)}`,
      "",
      escapeMarkdown(finding.detail),
      "",
      `Penalty: ${Math.max(0, finding.penalty)}`,
      ""
    );
  }

  lines.push(
    "This report is not a vulnerability verdict. Findings require manual review.",
    ""
  );

  return lines.join("\n");
}
