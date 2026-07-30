import type { AuditFinding } from "./report";

export interface ReviewAction {
  title: string;
  detail: string;
  priority: "high" | "medium" | "low";
}

function createAction(title: string, detail: string, priority: ReviewAction["priority"]): ReviewAction {
  return { title, detail, priority };
}

export function buildReviewActions(findings: readonly AuditFinding[]): ReviewAction[] {
  const actions: ReviewAction[] = [];
  const titles = new Set(findings.map((finding) => finding.title.toLowerCase()));

  if (titles.has("insecure page transport")) {
    actions.push(createAction(
      "Confirm HTTPS coverage",
      "Review whether the page should enforce HTTPS before collecting user input.",
      "high"
    ));
  }

  if (titles.has("insecure form submission")) {
    actions.push(createAction(
      "Review form submission targets",
      "Confirm forms submit to HTTPS endpoints and do not downgrade user input transport.",
      "high"
    ));
  }

  if (titles.has("content security policy missing")) {
    actions.push(createAction(
      "Plan a Content Security Policy",
      "Review whether a baseline CSP can reduce script and framing risk.",
      "medium"
    ));
  }

  if (titles.has("strict transport security missing")) {
    actions.push(createAction(
      "Review HSTS readiness",
      "Confirm HTTPS stability before enabling Strict-Transport-Security.",
      "medium"
    ));
  }

  if (titles.has("unsandboxed cross-origin iframe")) {
    actions.push(createAction(
      "Review iframe sandboxing",
      "Check whether cross-origin frames can use sandbox restrictions.",
      "medium"
    ));
  }

  if (actions.length === 0) {
    actions.push(createAction(
      "Record manual review result",
      "No priority action was generated from current findings. Save the report if this scan is part of validation.",
      "low"
    ));
  }

  return actions.slice(0, 4);
}
