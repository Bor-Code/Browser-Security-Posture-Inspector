import { describe, expect, it } from "vitest";
import { getPostureBand } from "./posture-rating";

describe("getPostureBand", () => {
  it("returns good for high scores", () => {
    expect(getPostureBand(100).rating).toBe("good");
    expect(getPostureBand(85).rating).toBe("good");
  });

  it("returns review for moderate scores", () => {
    expect(getPostureBand(84).rating).toBe("review");
    expect(getPostureBand(70).rating).toBe("review");
  });

  it("returns attention for lower scores", () => {
    expect(getPostureBand(69).rating).toBe("attention");
    expect(getPostureBand(50).rating).toBe("attention");
  });

  it("returns critical for very low scores", () => {
    expect(getPostureBand(49).rating).toBe("critical");
    expect(getPostureBand(0).rating).toBe("critical");
  });

  it("clamps invalid or out-of-range scores", () => {
    expect(getPostureBand(120).rating).toBe("good");
    expect(getPostureBand(-20).rating).toBe("critical");
    expect(getPostureBand(Number.NaN).rating).toBe("critical");
  });
});
