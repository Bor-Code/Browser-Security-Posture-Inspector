import { describe, expect, it } from "vitest";
import { calculatePostureScore } from "./scoring";

describe("calculatePostureScore", () => {
  it("returns 100 when there are no findings", () => {
    expect(calculatePostureScore([])).toBe(100);
  });

  it("subtracts finding penalties from the score", () => {
    const findings = [
      { penalty: 25 },
      { penalty: 15 },
      { penalty: 0 }
    ];

    expect(calculatePostureScore(findings)).toBe(60);
  });

  it("does not return a score below zero", () => {
    expect(calculatePostureScore([{ penalty: 120 }])).toBe(0);
  });

  it("ignores negative penalties", () => {
    expect(calculatePostureScore([{ penalty: -20 }])).toBe(100);
  });
});
