import type { AuditFinding } from "./report";

export function isPriorityFinding(finding: AuditFinding): boolean {
  return finding.severity === "high" || finding.severity === "medium";
}

export function filterPriorityFindings(
  findings: readonly AuditFinding[]
): AuditFinding[] {
  return findings.filter(isPriorityFinding);
}
