import { describe, expect, it } from "vitest";
import {
  isHeaderCaptureUsable,
  selectSecurityHeaders,
  type StoredHeaderResponse
} from "./header-capture";

describe("selectSecurityHeaders", () => {
  it("keeps only security-relevant response headers", () => {
    const result = selectSecurityHeaders([
      { name: "Content-Security-Policy", value: "default-src 'self'" },
      { name: "Strict-Transport-Security", value: "max-age=31536000" },
      { name: "Server", value: "example-server" },
      { name: "Set-Cookie", value: "session=secret" }
    ]);

    expect(result).toEqual([
      { name: "Content-Security-Policy", value: "default-src 'self'" },
      { name: "Strict-Transport-Security", value: "max-age=31536000" }
    ]);
  });

  it("matches header names case-insensitively", () => {
    const result = selectSecurityHeaders([
      { name: "X-CONTENT-TYPE-OPTIONS", value: "nosniff" }
    ]);

    expect(result).toHaveLength(1);
  });
});

describe("isHeaderCaptureUsable", () => {
  const now = Date.parse("2026-07-28T17:00:00.000Z");

  const response: StoredHeaderResponse = {
    url: "https://example.test/page#old",
    headers: [],
    capturedAt: "2026-07-28T16:58:00.000Z"
  };

  it("accepts a fresh capture for the same page", () => {
    expect(
      isHeaderCaptureUsable(
        response,
        "https://example.test/page#current",
        now
      )
    ).toBe(true);
  });

  it("rejects an expired capture", () => {
    const expired = {
      ...response,
      capturedAt: "2026-07-28T16:50:00.000Z"
    };

    expect(
      isHeaderCaptureUsable(
        expired,
        "https://example.test/page",
        now
      )
    ).toBe(false);
  });

  it("rejects a capture from another page", () => {
    expect(
      isHeaderCaptureUsable(
        response,
        "https://other.test/",
        now
      )
    ).toBe(false);
  });

  it("rejects future capture timestamps", () => {
    const future = {
      ...response,
      capturedAt: "2026-07-28T17:01:00.000Z"
    };

    expect(
      isHeaderCaptureUsable(
        future,
        response.url,
        now
      )
    ).toBe(false);
  });
  it("rejects invalid capture timestamps", () => {
    const invalid = {
      ...response,
      capturedAt: "invalid-date"
    };

    expect(
      isHeaderCaptureUsable(
        invalid,
        response.url,
        now
      )
    ).toBe(false);
  });
});

