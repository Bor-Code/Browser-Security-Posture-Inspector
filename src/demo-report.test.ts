import { describe, expect, it } from "vitest";
import { createDemoReport } from "./demo-report";
import { calculatePostureScore } from "./scoring";

describe("createDemoReport", () => {
  it("creates a stable demo report for popup validation", () => {
    const report = createDemoReport("2026-07-30T15:00:00.000Z");

    expect(report.url).toBe("https://demo.browser-security.local/");
    expect(report.score).toBe(55);
    expect(report.score).toBe(calculatePostureScore(report.findings));
    expect(report.findings).toHaveLength(4);
    expect(report.scannedAt).toBe("2026-07-30T15:00:00.000Z");
  });
});
