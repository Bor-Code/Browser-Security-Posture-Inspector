import { describe, expect, it } from "vitest";
import { summarizeSeverities } from "./severity-summary";

describe("summarizeSeverities", () => {
  it("counts findings by severity", () => {
    const result = summarizeSeverities([
      { severity: "high" },
      { severity: "medium" },
      { severity: "medium" },
      { severity: "info" }
    ]);

    expect(result).toEqual({
      high: 1,
      medium: 2,
      low: 0,
      info: 1
    });
  });

  it("returns zero counts for empty findings", () => {
    expect(summarizeSeverities([])).toEqual({
      high: 0,
      medium: 0,
      low: 0,
      info: 0
    });
  });
});
