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
export const DEFAULT_HEADER_CAPTURE_MAX_HEADERS = 20;

export interface StoredHeaderResponse {
  url: string;
  headers: ResponseHeader[];
  capturedAt: string;
}

function normalizeHeaderName(value: string | undefined): string | undefined {
  const normalized = value?.trim();

  if (!normalized) {
    return undefined;
  }

  return normalized;
}

export function selectSecurityHeaders(
  headers: readonly ResponseHeader[],
  maxHeaders: number = DEFAULT_HEADER_CAPTURE_MAX_HEADERS
): ResponseHeader[] {
  const selectedHeaders: ResponseHeader[] = [];

  for (const header of headers) {
    const name = normalizeHeaderName(header.name);

    if (!name || !securityHeaderNames.has(name.toLowerCase())) {
      continue;
    }

    selectedHeaders.push({
      name,
      value: header.value
    });

    if (selectedHeaders.length >= maxHeaders) {
      break;
    }
  }

  return selectedHeaders;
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
