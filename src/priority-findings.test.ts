import { describe, expect, it } from "vitest";
import { filterPriorityFindings, isPriorityFinding } from "./priority-findings";
import type { AuditFinding } from "./report";

const findings: AuditFinding[] = [
  { severity: "high", title: "High", detail: "High finding.", penalty: 25 },
  { severity: "medium", title: "Medium", detail: "Medium finding.", penalty: 15 },
  { severity: "low", title: "Low", detail: "Low finding.", penalty: 5 },
  { severity: "info", title: "Info", detail: "Info finding.", penalty: 0 }
];

describe("priority findings", () => {
  it("treats high and medium findings as priority findings", () => {
    expect(isPriorityFinding(findings[0])).toBe(true);
    expect(isPriorityFinding(findings[1])).toBe(true);
    expect(isPriorityFinding(findings[2])).toBe(false);
    expect(isPriorityFinding(findings[3])).toBe(false);
  });

  it("filters only priority findings", () => {
    expect(filterPriorityFindings(findings)).toEqual([
      findings[0],
      findings[1]
    ]);
  });
});
