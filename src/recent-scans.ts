import type { AuditReport } from "./report";

export const RECENT_SCAN_LIMIT = 5;

export interface RecentScanEntry {
  url: string;
  hostname: string;
  title: string;
  score: number;
  findingCount: number;
  scannedAt: string;
}

function getHostname(value: string): string {
  try {
    return new URL(value).hostname || "page";
  } catch {
    return "page";
  }
}

export function createRecentScanEntry(
  report: AuditReport
): RecentScanEntry {
  return {
    url: report.url,
    hostname: getHostname(report.url),
    title: report.title || "Untitled page",
    score: report.score,
    findingCount: report.findings.length,
    scannedAt: report.scannedAt
  };
}

export function addRecentScanEntry(
  entries: readonly RecentScanEntry[],
  entry: RecentScanEntry,
  limit: number = RECENT_SCAN_LIMIT
): RecentScanEntry[] {
  return [entry, ...entries].slice(0, limit);
}
export function clearRecentScanEntries(): RecentScanEntry[] {
  return [];
}
