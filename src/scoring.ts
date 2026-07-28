export interface ScoredFinding {
  penalty: number;
}

export function calculatePostureScore(
  findings: readonly ScoredFinding[]
): number {
  const totalPenalty = findings.reduce(
    (total, finding) => total + Math.max(0, finding.penalty),
    0
  );

  return Math.max(0, Math.min(100, 100 - totalPenalty));
}
