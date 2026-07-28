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

interface ExportedAuditReport extends AuditReport {
  schemaVersion: 1;
}

function escapeMarkdown(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\r?\n/g, " ")
    .replace(/([\\`*_{}[\]()#+\-.!|])/g, "\\$1");
}

export function toJsonReport(report: AuditReport): string {
  const exportedReport: ExportedAuditReport = {
    schemaVersion: 1,
    ...report
  };

  return JSON.stringify(exportedReport, null, 2);
}

export function toMarkdownReport(report: AuditReport): string {
  const lines = [
    "# Browser Security Posture Report",
    "",
    `- URL: ${escapeMarkdown(report.url)}`,
    `- Page title: ${escapeMarkdown(report.title)}`,
    `- Posture score: ${report.score}/100`,
    `- Scanned at: ${escapeMarkdown(report.scannedAt)}`,
    "",
    "## Findings",
    ""
  ];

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
