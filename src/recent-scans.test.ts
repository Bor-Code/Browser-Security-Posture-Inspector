import { describe, expect, it } from "vitest";
import {
  addRecentScanEntry,
  createRecentScanEntry,
  clearRecentScanEntries
} from "./recent-scans";
import type { AuditReport } from "./report";

describe("recent scan history", () => {
  const report: AuditReport = {
    url: "https://example.test/path",
    title: "Example",
    score: 88,
    findings: [
      {
        severity: "medium",
        title: "CSP missing",
        detail: "No CSP header was observed.",
        penalty: 15
      }
    ],
    scannedAt: "2026-07-29T17:00:00.000Z"
  };

  it("creates a compact history entry from a report", () => {
    const entry = createRecentScanEntry(report);

    expect(entry.hostname).toBe("example.test");
    expect(entry.score).toBe(88);
    expect(entry.findingCount).toBe(1);
  });

  it("keeps newest scans first and limits history size", () => {
    const entries = Array.from({ length: 5 }, (_, index) => ({
      url: `https://old-${index}.test/`,
      hostname: `old-${index}.test`,
      title: `Old ${index}`,
      score: 100 - index,
      findingCount: index,
      scannedAt: `2026-07-29T17:0${index}:00.000Z`
    }));

    const next = createRecentScanEntry(report);
    const result = addRecentScanEntry(entries, next);

    expect(result).toHaveLength(5);
    expect(result[0]).toEqual(next);
    expect(result.at(-1)?.hostname).toBe("old-3.test");
  });

  it("clears recent scan entries", () => {
    expect(clearRecentScanEntries()).toEqual([]);
  });
});

