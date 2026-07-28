import type { AuditFinding } from "./report";

export interface ResponseHeader {
  name?: string;
  value?: string;
}

function normalizeHeaders(
  headers: readonly ResponseHeader[]
): Map<string, string[]> {
  const normalized = new Map<string, string[]>();

  for (const header of headers) {
    const name = header.name?.trim().toLowerCase();

    if (!name) {
      continue;
    }

    const values = normalized.get(name) ?? [];
    values.push(header.value?.trim() ?? "");
    normalized.set(name, values);
  }

  return normalized;
}

export function auditResponseHeaders(
  pageUrl: string,
  headers: readonly ResponseHeader[]
): AuditFinding[] {
  const findings: AuditFinding[] = [];
  const normalized = normalizeHeaders(headers);

  const getValues = (name: string): string[] =>
    normalized.get(name.toLowerCase()) ?? [];

  const hasHeader = (name: string): boolean =>
    getValues(name).length > 0;

  const contentSecurityPolicy = getValues("content-security-policy");

  if (contentSecurityPolicy.length === 0) {
    findings.push({
      severity: "medium",
      title: "Content Security Policy missing",
      detail: "The response does not include a Content-Security-Policy header.",
      penalty: 15
    });
  }

  let usesHttps = false;

  try {
    usesHttps = new URL(pageUrl).protocol === "https:";
  } catch {
    usesHttps = false;
  }

  if (
    usesHttps &&
    !hasHeader("strict-transport-security")
  ) {
    findings.push({
      severity: "medium",
      title: "HSTS missing",
      detail: "The HTTPS response does not include Strict-Transport-Security.",
      penalty: 10
    });
  }

  const contentTypeOptions = getValues("x-content-type-options");
  const hasNoSniff = contentTypeOptions.some(
    (value) => value.toLowerCase() === "nosniff"
  );

  if (!hasNoSniff) {
    findings.push({
      severity: "low",
      title: "MIME sniffing protection missing",
      detail: "X-Content-Type-Options is missing or does not use nosniff.",
      penalty: 5
    });
  }

  if (!hasHeader("referrer-policy")) {
    findings.push({
      severity: "low",
      title: "Referrer Policy missing",
      detail: "The response does not declare a Referrer-Policy.",
      penalty: 5
    });
  }

  if (!hasHeader("permissions-policy")) {
    findings.push({
      severity: "info",
      title: "Permissions Policy missing",
      detail: "The response does not declare a Permissions-Policy.",
      penalty: 0
    });
  }

  const hasFrameAncestors = contentSecurityPolicy.some((value) =>
    /(?:^|;)\s*frame-ancestors\s+/i.test(value)
  );

  const hasFrameProtection =
    hasHeader("x-frame-options") || hasFrameAncestors;

  if (!hasFrameProtection) {
    findings.push({
      severity: "medium",
      title: "Frame embedding protection missing",
      detail: "Neither X-Frame-Options nor CSP frame-ancestors was observed.",
      penalty: 10
    });
  }

  return findings;
}
