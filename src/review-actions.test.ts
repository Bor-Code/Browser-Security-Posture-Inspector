import { describe, expect, it } from "vitest";
import { buildReviewActions } from "./review-actions";
import type { AuditFinding } from "./report";

describe("buildReviewActions", () => {
  it("creates high priority actions for insecure transport findings", () => {
    const findings: AuditFinding[] = [
      {
        severity: "high",
        title: "Insecure form submission",
        detail: "A form submits over HTTP.",
        penalty: 25
      }
    ];

    const actions = buildReviewActions(findings);

    expect(actions[0].title).toBe("Review form submission targets");
    expect(actions[0].priority).toBe("high");
  });

  it("creates medium priority actions for missing security headers", () => {
    const findings: AuditFinding[] = [
      {
        severity: "medium",
        title: "Content Security Policy missing",
        detail: "The response does not include a CSP header.",
        penalty: 15
      }
    ];

    expect(buildReviewActions(findings)[0].priority).toBe("medium");
  });

  it("returns a fallback manual review action when no rule matches", () => {
    const actions = buildReviewActions([]);

    expect(actions).toHaveLength(1);
    expect(actions[0].priority).toBe("low");
  });
});
