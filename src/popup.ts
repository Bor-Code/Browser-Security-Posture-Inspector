import "./style.css";
import {
  addRecentScanEntry,
  createRecentScanEntry,
  clearRecentScanEntries,
  type RecentScanEntry
} from "./recent-scans";
import { summarizeSeverities } from "./severity-summary";

import { mergeAuditFindings } from "./audit-merge";
import { toJsonReport, toMarkdownReport } from "./report";
import { getPostureBand } from "./posture-rating";
import { createReportSummary } from "./report-summary";
import { createReportFilename } from "./report-filename";
import { createClipboardSummary } from "./clipboard-summary";
import { auditResponseHeaders } from "./header-auditor";
import {
  isHeaderCaptureUsable,
  type StoredHeaderResponse
} from "./header-capture";

type Severity = "high" | "medium" | "low" | "info";

interface Finding {
  severity: Severity;
  title: string;
  detail: string;
  penalty: number;
}

interface AuditReport {
  url: string;
  title: string;
  score: number;
  findings: Finding[];
  scannedAt: string;
}
import { buildReviewActions } from "./review-actions";
import { filterPriorityFindings } from "./priority-findings";
import { createDemoReport } from "./demo-report";

function inspectPage(): AuditReport {
  const findings: Finding[] = [];
  const currentUrl = new URL(window.location.href);
  const isLocalhost = ["localhost", "127.0.0.1"].includes(currentUrl.hostname);

  if (currentUrl.protocol !== "https:" && !isLocalhost) {
    findings.push({
      severity: "high",
      title: "Insecure page transport",
      detail: "The page is not using HTTPS.",
      penalty: 35
    });
  }

  const resourceElements = Array.from(
    document.querySelectorAll(
      "script[src], img[src], iframe[src], link[href], audio[src], video[src], source[src]"
    )
  );

  const insecureResources = resourceElements.filter((element) => {
    const value = element.getAttribute("src") ?? element.getAttribute("href");

    if (!value) {
      return false;
    }

    try {
      return currentUrl.protocol === "https:" &&
        new URL(value, window.location.href).protocol === "http:";
    } catch {
      return false;
    }
  });

  if (insecureResources.length > 0) {
    findings.push({
      severity: "high",
      title: "Mixed content detected",
      detail: `${insecureResources.length} resource(s) use HTTP on an HTTPS page.`,
      penalty: 25
    });
  }

  const insecureForms = Array.from(document.forms).filter((form) => {
    const action = form.getAttribute("action");

    if (!action) {
      return currentUrl.protocol === "http:" && !isLocalhost;
    }

    try {
      return new URL(action, window.location.href).protocol === "http:";
    } catch {
      return false;
    }
  });

  if (insecureForms.length > 0) {
    findings.push({
      severity: "high",
      title: "Insecure form submission",
      detail: `${insecureForms.length} form(s) may submit data over HTTP.`,
      penalty: 25
    });
  }

  const passwordFields = document.querySelectorAll('input[type="password"]').length;

  if (passwordFields > 0 && currentUrl.protocol !== "https:" && !isLocalhost) {
    findings.push({
      severity: "high",
      title: "Password field on insecure page",
      detail: `${passwordFields} password field(s) were found without HTTPS.`,
      penalty: 20
    });
  }

  const unsafeFrames = Array.from(
    document.querySelectorAll<HTMLIFrameElement>("iframe[src]")
  ).filter((frame) => {
    try {
      const frameUrl = new URL(frame.src, window.location.href);
      return frameUrl.origin !== currentUrl.origin &&
        !frame.hasAttribute("sandbox");
    } catch {
      return false;
    }
  });

  if (unsafeFrames.length > 0) {
    findings.push({
      severity: "medium",
      title: "Unsandboxed cross-origin iframe",
      detail: `${unsafeFrames.length} cross-origin iframe(s) do not declare a sandbox attribute.`,
      penalty: 15
    });
  }

  const thirdPartyScripts = Array.from(document.scripts).filter((script) => {
    if (!script.src) {
      return false;
    }

    try {
      return new URL(script.src).origin !== currentUrl.origin;
    } catch {
      return false;
    }
  });

  if (thirdPartyScripts.length > 0) {
    findings.push({
      severity: "info",
      title: "Third-party scripts observed",
      detail: `${thirdPartyScripts.length} script(s) are loaded from other origins.`,
      penalty: 0
    });
  }

  if (findings.length === 0) {
    findings.push({
      severity: "info",
      title: "No observable DOM findings",
      detail: "The current DOM checks did not identify an issue.",
      penalty: 0
    });
  }


  return {
    url: window.location.href,
    title: document.title,
    score: Math.max(0, Math.min(100, 100 - findings.reduce((total, finding) => total + Math.max(0, finding.penalty), 0))),
    findings,
    scannedAt: new Date().toISOString()
  };
}

const scanButton = document.querySelector<HTMLButtonElement>("#scan-button");
const demoScanButton = document.querySelector<HTMLButtonElement>("#demo-scan-button");
const statusElement = document.querySelector<HTMLParagraphElement>("#status");
const summaryElement = document.querySelector<HTMLElement>("#summary");
const scoreElement = document.querySelector<HTMLElement>("#score");
const pageUrlElement = document.querySelector<HTMLParagraphElement>("#page-url");
const findingsElement = document.querySelector<HTMLDivElement>("#findings");
const reportActionsElement =
  document.querySelector<HTMLDivElement>("#report-actions");
const exportJsonButton =
  document.querySelector<HTMLButtonElement>("#export-json");
const exportMarkdownButton =
  document.querySelector<HTMLButtonElement>("#export-markdown");

let latestReport: AuditReport | null = null;

const RECENT_SCAN_STORAGE_KEY = "browser-security-posture:recent-scans";
let activeSeverityFilter: Finding["severity"] | "all" = "all";
let showPriorityOnly = false;

function readRecentScans(): RecentScanEntry[] {
  try {
    const value = localStorage.getItem(RECENT_SCAN_STORAGE_KEY);

    if (!value) {
      return [];
    }

    const parsed = JSON.parse(value);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((entry): entry is RecentScanEntry =>
      typeof entry?.url === "string" &&
      typeof entry?.hostname === "string" &&
      typeof entry?.title === "string" &&
      typeof entry?.score === "number" &&
      typeof entry?.findingCount === "number" &&
      typeof entry?.scannedAt === "string"
    );
  } catch {
    return [];
  }
}

function writeRecentScan(report: AuditReport): void {
  const entries = addRecentScanEntry(
    readRecentScans(),
    createRecentScanEntry(report)
  );

  localStorage.setItem(
    RECENT_SCAN_STORAGE_KEY,
    JSON.stringify(entries)
  );
}

function clearRecentScanHistory(): void {
  localStorage.setItem(
    RECENT_SCAN_STORAGE_KEY,
    JSON.stringify(clearRecentScanEntries())
  );

  renderRecentScanHistory();
}

function renderRecentScanHistory(): void {
  let panel = document.querySelector<HTMLElement>(".scan-history-panel");

  if (!panel) {
    panel = document.createElement("section");
    panel.className = "scan-history-panel";
    document.body.append(panel);
  }

  const entries = readRecentScans();
  panel.replaceChildren();

  const header = document.createElement("div");
  header.className = "scan-history-header";

  const heading = document.createElement("h2");
  heading.textContent = "Recent scans";

  const clearButton = document.createElement("button");
  clearButton.type = "button";
  clearButton.className = "scan-history-clear";
  clearButton.textContent = "Clear";
  clearButton.addEventListener("click", clearRecentScanHistory);

  header.append(heading, clearButton);
  panel.append(header);

  if (entries.length === 0) {
    const empty = document.createElement("p");
    empty.className = "scan-history-empty";
    empty.textContent = "Run a scan to build local history.";
    panel.append(empty);
    return;
  }

  for (const entry of entries) {
    const item = document.createElement("article");
    item.className = "scan-history-item";

    const title = document.createElement("strong");
    title.textContent = entry.hostname;

    const meta = document.createElement("span");
    meta.textContent = `${entry.score}/100, ${entry.findingCount} finding(s)`;

    const time = document.createElement("small");
    time.textContent = new Date(entry.scannedAt).toLocaleTimeString();

    item.append(title, meta, time);
    panel.append(item);
  }
}

function setStatus(message: string): void {
  if (statusElement) {
    statusElement.textContent = message;
  }
}

function getScorePriorityLabel(score: number): string {
  if (score >= 90) {
    return "Low review priority";
  }

  if (score >= 70) {
    return "Moderate review priority";
  }

  if (score >= 40) {
    return "High review priority";
  }

  return "Critical review priority";
}

function getScoreTone(score: number): string {
  if (score >= 90) {
    return "good";
  }

  if (score >= 70) {
    return "watch";
  }

  if (score >= 40) {
    return "attention";
  }

  return "critical";
}

function buildReviewActionsPanel(findings: Finding[]): HTMLElement {
  const panel = document.createElement("section");
  panel.className = "review-actions-panel";

  const heading = document.createElement("h2");
  heading.textContent = "Recommended Review Actions";

  const list = document.createElement("div");
  list.className = "review-actions-list";

  for (const action of buildReviewActions(findings)) {
    const item = document.createElement("article");
    item.className = `review-action review-action-${action.priority}`;

    const priority = document.createElement("span");
    priority.textContent = action.priority.toUpperCase();

    const title = document.createElement("strong");
    title.textContent = action.title;

    const detail = document.createElement("p");
    detail.textContent = action.detail;

    item.append(priority, title, detail);
    list.append(item);
  }

  panel.append(heading, list);

  return panel;
}

function buildScanMetadataPanel(report: AuditReport): HTMLElement {
  const panel = document.createElement("section");
  panel.className = "scan-metadata-panel";

  let hostname = "page";
  let protocol = "unknown";

  try {
    const url = new URL(report.url);
    hostname = url.hostname || hostname;
    protocol = url.protocol.replace(":", "").toUpperCase();
  } catch {
    hostname = "page";
    protocol = "unknown";
  }

  const items = [
    ["Domain", hostname],
    ["Protocol", protocol],
    ["Findings", String(report.findings.length)],
    ["Scanned", new Date(report.scannedAt).toLocaleTimeString()]
  ];

  for (const [label, value] of items) {
    const item = document.createElement("div");
    item.className = "scan-metadata-item";

    const labelElement = document.createElement("span");
    labelElement.textContent = label;

    const valueElement = document.createElement("strong");
    valueElement.textContent = value;

    item.append(labelElement, valueElement);
    panel.append(item);
  }

  return panel;
}

function isPriorityFinding(finding: Finding): boolean {
  return finding.severity === "high" || finding.severity === "medium";
}

function buildPriorityToggle(findings: Finding[]): HTMLElement {
  const section = document.createElement("section");
  section.className = "priority-toggle-panel";

  const priorityCount = findings.filter(isPriorityFinding).length;

  const button = document.createElement("button");
  button.type = "button";
  button.className = showPriorityOnly
    ? "priority-toggle priority-toggle-active"
    : "priority-toggle";
  button.textContent = showPriorityOnly
    ? `Showing priority findings ${priorityCount}`
    : `Show priority only ${priorityCount}`;

  button.addEventListener("click", () => {
    showPriorityOnly = !showPriorityOnly;

    if (showPriorityOnly) {
      activeSeverityFilter = "all";
    }

    if (latestReport) {
      renderReport(latestReport);
    }
  });

  section.append(button);

  return section;
}

function buildFindingFilters(findings: Finding[]): HTMLElement {
  const section = document.createElement("section");
  section.className = "finding-filters";

  const filters: Array<[Finding["severity"] | "all", string]> = [
    ["all", "All"],
    ["high", "High"],
    ["medium", "Medium"],
    ["low", "Low"],
    ["info", "Info"]
  ];

  for (const [filter, label] of filters) {
    const count = filter === "all"
      ? findings.length
      : findings.filter((finding) => finding.severity === filter).length;

    const button = document.createElement("button");
    button.type = "button";
    button.className = filter === activeSeverityFilter
      ? "finding-filter finding-filter-active"
      : "finding-filter";
    button.textContent = `${label} ${count}`;
    button.addEventListener("click", () => {
      activeSeverityFilter = filter;

      if (latestReport) {
        renderReport(latestReport);
      }
    });

    section.append(button);
  }

  return section;
}

function buildSeverityOverview(findings: Finding[]): HTMLElement {
  const summary = summarizeSeverities(findings);
  const section = document.createElement("section");
  section.className = "severity-overview";

  const items: Array<[Finding["severity"], string, number]> = [
    ["high", "High", summary.high],
    ["medium", "Medium", summary.medium],
    ["low", "Low", summary.low],
    ["info", "Info", summary.info]
  ];

  for (const [severity, label, count] of items) {
    const item = document.createElement("div");
    item.className = `severity-overview-item severity-overview-${severity}`;

    const value = document.createElement("strong");
    value.textContent = String(count);

    const text = document.createElement("span");
    text.textContent = label;

    item.append(value, text);
    section.append(item);
  }

  return section;
}

function buildEmptyFindingState(): HTMLElement {
  const card = document.createElement("article");
  card.className = "empty-finding-state";

  const heading = document.createElement("h2");
  heading.textContent = "No findings match this filter";

  const detail = document.createElement("p");
  detail.textContent = "Change the filter or run a new scan to review other findings."; 

  card.append(heading, detail);

  return card;
}

function renderReport(report: AuditReport): void {
  if (!summaryElement || !scoreElement || !pageUrlElement || !findingsElement) {
    return;
  }

  scoreElement.textContent = String(report.score);
  scoreElement.className = `score-donut score-donut-${getScoreTone(report.score)}`;
  scoreElement.style.setProperty("--score-value", `${report.score}%`);
  scoreElement.setAttribute(
    "aria-label",
    `Posture score ${report.score} out of 100. ${getScorePriorityLabel(report.score)}.`
  );
  pageUrlElement.textContent = report.url;

  const existingPriority = summaryElement.querySelector(".score-priority");
  existingPriority?.remove();

  const scorePriority = document.createElement("p");
  scorePriority.className = `score-priority score-priority-${getScoreTone(report.score)}`;
  scorePriority.textContent = getScorePriorityLabel(report.score);
  scoreElement.insertAdjacentElement("afterend", scorePriority);
  findingsElement.replaceChildren();
  findingsElement.append(buildScanMetadataPanel(report));

  findingsElement.append(buildReviewActionsPanel(report.findings));
  findingsElement.append(buildPriorityToggle(report.findings));
  findingsElement.append(buildFindingFilters(report.findings));

  const filteredByPriority = showPriorityOnly
    ? filterPriorityFindings(report.findings)
    : report.findings;

  const visibleFindings = activeSeverityFilter === "all"
    ? filteredByPriority
    : filteredByPriority.filter(
      (finding) => finding.severity === activeSeverityFilter
    );


  for (const finding of visibleFindings) {
    const card = document.createElement("article");
    card.className = `finding finding-${finding.severity}`;

    const heading = document.createElement("h2");
    heading.textContent = finding.title;

    const severity = document.createElement("span");
    severity.className = "severity";
    severity.textContent = finding.severity.toUpperCase();

    const detail = document.createElement("p");
    detail.textContent = finding.detail;

    card.append(severity, heading, detail);
    findingsElement.append(card);
  }

  latestReport = report;
  summaryElement.hidden = false;

  if (reportActionsElement) {
    reportActionsElement.hidden = false;
  }
}

function createUnavailableHeaderFinding(): Finding {
  return {
    severity: "info",
    title: "Response headers unavailable",
    detail: "Reload the page after loading the extension, then scan again.",
    penalty: 0
  };
}

async function loadHeaderFindings(
  tabId: number,
  pageUrl: string
): Promise<Finding[]> {
  const storageKey = `response-headers:${tabId}`;
  const storedValues = await chrome.storage.session.get(storageKey);
  const storedResponse =
    storedValues[storageKey] as StoredHeaderResponse | undefined;

  if (!isHeaderCaptureUsable(storedResponse, pageUrl)) {
    return [createUnavailableHeaderFinding()];
  }
  return auditResponseHeaders(
    storedResponse.url,
    storedResponse.headers
  );
}

function buildReportFileName(
  report: AuditReport,
  extension: "json" | "md"
): string {
  let hostname = "page";

  try {
    hostname = new URL(report.url).hostname || hostname;
  } catch {
    hostname = "page";
  }

  const timestamp = report.scannedAt.replace(/[:.]/g, "-");

  return `security-posture-${hostname}-${timestamp}.${extension}`;
}

function downloadTextFile(
  content: string,
  fileName: string,
  contentType: string
): void {
  const blob = new Blob([content], { type: contentType });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = objectUrl;
  anchor.download = fileName;
  anchor.click();

  setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
}

exportJsonButton?.addEventListener("click", () => {
  if (!latestReport) {
    setStatus("Run a scan before exporting.");
    return;
  }

  downloadTextFile(
    toJsonReport(latestReport),
    buildReportFileName(latestReport, "json"),
    "application/json"
  );
});

demoScanButton?.addEventListener("click", () => {
  activeSeverityFilter = "all";
  showPriorityOnly = false;

  const report = createDemoReport();

  renderReport(report);
  writeRecentScan(report);
  renderRecentScanHistory();
  setStatus("Demo scan loaded for local review.");
});

exportMarkdownButton?.addEventListener("click", () => {
  if (!latestReport) {
    setStatus("Run a scan before exporting.");
    return;
  }

  downloadTextFile(
    toMarkdownReport(latestReport),
    buildReportFileName(latestReport, "md"),
    "text/markdown"
  );
});

scanButton?.addEventListener("click", async () => {
  scanButton.disabled = true;
  setStatus("Scanning active page...");

  try {
    const tabs = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    const tabId = tabs[0]?.id;

    if (tabId === undefined) {
      throw new Error("Active tab could not be resolved.");
    }

    const results = await chrome.scripting.executeScript({
      target: { tabId },
      func: inspectPage
    });

    const domReport =
      results[0]?.result as AuditReport | undefined;

    if (!domReport) {
      throw new Error("The page did not return an audit report.");
    }

    const headerFindings = await loadHeaderFindings(
      tabId,
      domReport.url
    );

    const report = mergeAuditFindings(
      domReport,
      headerFindings
    );

    renderReport(report);
    setStatus(`Scan completed at ${new Date(report.scannedAt).toLocaleTimeString()}.`);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    setStatus(`Scan failed: ${message}`);
  } finally {
    scanButton.disabled = false;
  }
});

renderRecentScanHistory();













