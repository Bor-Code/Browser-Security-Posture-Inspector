import type { AuditFinding, AuditReport } from "./report";
import { calculatePostureScore } from "./scoring";

const placeholderTitles = new Set([
  "No observable DOM findings",
  "No observable findings"
]);

function isPlaceholderFinding(finding: AuditFinding): boolean {
  return (
    finding.severity === "info" &&
    finding.penalty === 0 &&
    placeholderTitles.has(finding.title)
  );
}

export function mergeAuditFindings(
  domReport: AuditReport,
  headerFindings: readonly AuditFinding[]
): AuditReport {
  const findings: AuditFinding[] = [
    ...domReport.findings.filter(
      (finding) => !isPlaceholderFinding(finding)
    ),
    ...headerFindings
  ];

  if (findings.length === 0) {
    findings.push({
      severity: "info",
      title: "No observable findings",
      detail: "The current checks did not identify an issue.",
      penalty: 0
    });
  }

  return {
    ...domReport,
    findings,
    score: calculatePostureScore(findings)
  };
}
