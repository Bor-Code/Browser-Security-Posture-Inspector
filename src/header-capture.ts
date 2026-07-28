import type { ResponseHeader } from "./header-auditor";

const securityHeaderNames = new Set([
  "content-security-policy",
  "content-security-policy-report-only",
  "strict-transport-security",
  "x-content-type-options",
  "referrer-policy",
  "permissions-policy",
  "x-frame-options",
  "cross-origin-opener-policy",
  "cross-origin-embedder-policy",
  "cross-origin-resource-policy"
]);

export const DEFAULT_HEADER_CAPTURE_MAX_AGE_MS = 5 * 60 * 1000;

export interface StoredHeaderResponse {
  url: string;
  headers: ResponseHeader[];
  capturedAt: string;
}

export function selectSecurityHeaders(
  headers: readonly ResponseHeader[]
): ResponseHeader[] {
  return headers
    .filter((header) => {
      const name = header.name?.trim().toLowerCase();
      return name !== undefined && securityHeaderNames.has(name);
    })
    .map((header) => ({
      name: header.name?.trim(),
      value: header.value
    }));
}

function normalizePageUrl(value: string): string {
  try {
    const url = new URL(value);
    url.hash = "";
    return url.toString();
  } catch {
    return value;
  }
}

export function isHeaderCaptureUsable(
  response: StoredHeaderResponse | undefined,
  pageUrl: string,
  nowMs: number = Date.now(),
  maxAgeMs: number = DEFAULT_HEADER_CAPTURE_MAX_AGE_MS
): response is StoredHeaderResponse {
  if (!response || !Array.isArray(response.headers)) {
    return false;
  }

  const capturedAtMs = Date.parse(response.capturedAt);

  if (!Number.isFinite(capturedAtMs)) {
    return false;
  }

  const ageMs = nowMs - capturedAtMs;

  if (ageMs < 0 || ageMs > maxAgeMs) {
    return false;
  }

  return normalizePageUrl(response.url) === normalizePageUrl(pageUrl);
}

