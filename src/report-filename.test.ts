import { describe, expect, it } from "vitest";
import { createReportFilename } from "./report-filename";

describe("createReportFilename", () => {
  it("creates a safe JSON report filename from a URL", () => {
    expect(
      createReportFilename(
        "https://www.example.test/path?q=value",
        "2026-07-29T10:00:00.000Z",
        "json"
      )
    ).toBe(
      "browser-security-posture-example.test-2026-07-29T10-00-00-000Z.json"
    );
  });

  it("creates a safe Markdown report filename", () => {
    expect(
      createReportFilename(
        "https://security.example.test/",
        "2026-07-29T10:00:00.000Z",
        "md"
      )
    ).toBe(
      "browser-security-posture-security.example.test-2026-07-29T10-00-00-000Z.md"
    );
  });

  it("handles invalid URLs", () => {
    expect(
      createReportFilename(
        "not a url",
        "2026-07-29T10:00:00.000Z",
        "json"
      )
    ).toBe(
      "browser-security-posture-not-a-url-2026-07-29T10-00-00-000Z.json"
    );
  });
});
