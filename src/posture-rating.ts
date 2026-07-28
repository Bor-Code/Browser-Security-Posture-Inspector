export type PostureRating =
  | "good"
  | "review"
  | "attention"
  | "critical";

export interface PostureBand {
  rating: PostureRating;
  label: string;
  minScore: number;
  maxScore: number;
  description: string;
}

const postureBands: readonly PostureBand[] = [
  {
    rating: "good",
    label: "Good",
    minScore: 85,
    maxScore: 100,
    description: "Few observable findings were detected."
  },
  {
    rating: "review",
    label: "Review",
    minScore: 70,
    maxScore: 84,
    description: "Some observable findings should be reviewed."
  },
  {
    rating: "attention",
    label: "Attention",
    minScore: 50,
    maxScore: 69,
    description: "Multiple observable findings should be prioritized."
  },
  {
    rating: "critical",
    label: "Critical Review",
    minScore: 0,
    maxScore: 49,
    description: "High-priority manual review is recommended."
  }
];

function clampScore(score: number): number {
  if (!Number.isFinite(score)) {
    return 0;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

export function getPostureBand(score: number): PostureBand {
  const normalizedScore = clampScore(score);

  return (
    postureBands.find(
      (band) =>
        normalizedScore >= band.minScore &&
        normalizedScore <= band.maxScore
    ) ?? postureBands[postureBands.length - 1]
  );
}
