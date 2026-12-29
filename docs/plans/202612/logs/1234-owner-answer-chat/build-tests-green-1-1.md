Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1234-owner-answer-chat-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` ""$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "decisions apply --by=owner asks in a managed run on Claude" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes the decisions apply --by=owner ask row for every CLI form" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "generated host patterns match classifyShell on every host and fail on table drift" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" | red | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict" | red | passed |
| 2 | `.bkit/core/engine/checks/before/files.integration.test.ts` "detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" | red | passed |

## Gaps

None.
