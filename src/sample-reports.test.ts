import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { AUDIT_REPORT_SCHEMA_VERSION } from "./report";

type Severity = "high" | "medium" | "low" | "info";

interface SampleFinding {
  severity: Severity;
  title: string;
  detail: string;
  penalty: number;
}

interface SampleReport {
  schemaVersion: number;
  url: string;
  title: string;
  score: number;
  findings: SampleFinding[];
  scannedAt: string;
  findingSummary: Record<Severity, number>;
  postureBand: {
    rating: string;
    label: string;
    minScore: number;
    maxScore: number;
    description: string;
  };
}

function readJsonFile<T>(path: string): T {
  const raw = readFileSync(path, "utf8").replace(/^\uFEFF/, "");
  return JSON.parse(raw) as T;
}

function summarizeFindings(
  findings: readonly SampleFinding[]
): Record<Severity, number> {
  return findings.reduce<Record<Severity, number>>(
    (summary, finding) => {
      summary[finding.severity] += 1;
      return summary;
    },
    {
      high: 0,
      medium: 0,
      low: 0,
      info: 0
    }
  );
}

function expectValidSampleReport(report: SampleReport): void {
  expect(report.schemaVersion).toBe(AUDIT_REPORT_SCHEMA_VERSION);
  expect(report.url.length).toBeGreaterThan(0);
  expect(report.title.length).toBeGreaterThan(0);
  expect(report.score).toBeGreaterThanOrEqual(0);
  expect(report.score).toBeLessThanOrEqual(100);
  expect(Date.parse(report.scannedAt)).not.toBeNaN();

  expect(report.findingSummary).toEqual(
    summarizeFindings(report.findings)
  );

  expect(report.score).toBeGreaterThanOrEqual(
    report.postureBand.minScore
  );

  expect(report.score).toBeLessThanOrEqual(
    report.postureBand.maxScore
  );
}

describe("sample audit reports", () => {
  it("keeps the secure sample report internally consistent", () => {
    expectValidSampleReport(
      readJsonFile<SampleReport>(
        "samples/reports/secure-report.json"
      )
    );
  });

  it("keeps the review-required sample report internally consistent", () => {
    expectValidSampleReport(
      readJsonFile<SampleReport>(
        "samples/reports/review-required-report.json"
      )
    );
  });

  it("documents the JSON schema version used by samples", () => {
    const schema = readJsonFile<{
      properties: {
        schemaVersion: { const: number };
        score: {
          minimum: number;
          maximum: number;
        };
      };
    }>("schemas/audit-report.schema.json");

    expect(schema.properties.schemaVersion.const).toBe(AUDIT_REPORT_SCHEMA_VERSION);
    expect(schema.properties.score.minimum).toBe(0);
    expect(schema.properties.score.maximum).toBe(100);
  });
});

