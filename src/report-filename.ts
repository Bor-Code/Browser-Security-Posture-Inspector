export function createReportFilename(
  pageUrl: string,
  scannedAt: string,
  extension: "json" | "md"
): string {
  const timestamp = scannedAt
    .replace(/[:.]/g, "-")
    .replace(/[^0-9TZ-]/g, "");

  let hostname = "unknown-page";

  try {
    hostname = new URL(pageUrl).hostname;
  } catch {
    hostname = pageUrl || hostname;
  }

  const safeHostname = hostname
    .toLowerCase()
    .replace(/^www\./, "")
    .replace(/[^a-z0-9.-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80) || "unknown-page";

  return `browser-security-posture-${safeHostname}-${timestamp}.${extension}`;
}
