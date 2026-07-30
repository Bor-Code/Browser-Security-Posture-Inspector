import type { AuditFinding, AuditReport } from "./report";
import { calculatePostureScore } from "./scoring";

export function createDemoReport(scannedAt: string = new Date().toISOString()): AuditReport {
  const findings: AuditFinding[] = [
    {
      severity: "high",
      title: "Insecure form submission",
      detail: "A demo form may submit data over HTTP.",
      penalty: 25
    },
    {
      severity: "medium",
      title: "Content Security Policy missing",
      detail: "The demo response does not include a CSP header.",
      penalty: 15
    },
    {
      severity: "low",
      title: "Referrer Policy missing",
      detail: "The demo response does not declare a Referrer-Policy.",
      penalty: 5
    },
    {
      severity: "info",
      title: "Third-party scripts observed",
      detail: "Two demo scripts are loaded from other origins.",
      penalty: 0
    }
  ];

  return {
    url: "https://demo.browser-security.local/",
    title: "Demo Security Review",
    score: calculatePostureScore(findings),
    scannedAt,
    findings
  };
}
