# Manual Review Notes

Browser Security Posture Inspector can produce JSON and Markdown reports, but manual review notes should be tracked separately when a finding needs follow-up.

Use the template at:

`templates/manual-review-notes.md`

## When to Use

Use manual review notes when:

- high severity findings are present
- multiple medium findings are present
- response headers are missing or weak
- the reviewed page handles authentication, forms, or sensitive user flows
- exported reports need human context before sharing

## Review Guidance

The extension reports observable indicators only. Reviewers should confirm business context, application behavior, and deployment expectations before making security claims.

## Scope Reminder

Manual notes should document defensive observations. They should not include exploit steps, bypass instructions, or instructions for abusing a website.
