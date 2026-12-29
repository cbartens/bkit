Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: rule id `decisions-apply-owner` and flag `--by` / value `owner` from .bkit/core/hooks/guardrails-tiers.js:207
SOURCE — TASK 1: prompting hosts `claude`, `cursor` from .bkit/core/hooks/guardrails-tiers.js:1286
SOURCE — TASK 1: managed-run hard verdict `{ tier: "deny", table: "hard" }` for the owner apply from .bkit/core/hooks/guardrails-tiers.js:1347
SOURCE — TASK 1: no verdict (`null`) for an allow-tier command from .bkit/core/hooks/guardrails-tiers.js:1458
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity`
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner`
SOURCE — TASK 1: managed mode read from the `bkit-outbox/manage/{parent}/active` marker via `writeActiveMarker` from .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:101
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `decisions apply --by=owner asks in a managed run on Claude`
SOURCE — TASK 1: installed-hook decisions `ask` (Claude, Cursor) and `deny` per context from .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:1657
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the variable form of decisions apply --by=owner gets the same verdict on all five hosts`
SOURCE — TASK 3: section heading `## Guardrails` from .bkit/core/.bkit/providers.md:310
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md`
SOURCE — TASK 2: the eight Claude ask rows `Bash(*decisions apply --by=owner)` ... `Bash(*decisions apply * --by owner *)` from docs/plans/202612/1234-owner-answer-chat-plan.md:266
SOURCE — TASK 2: Codex prefix-rule shape (`pattern`, `decision`, `justification`, `match`, `not_match`) from .bkit/core/engine/install/shell-permissions.ts:827
SOURCE — TASK 2: OpenCode last-match-wins glob evaluation from .bkit/core/engine/install/shell-permissions.ts:457
SOURCE — TASK 2: Claude ask evaluation after deny from .bkit/core/engine/install/shell-permissions.test.ts:632
WROTE — TASK 2: `.bkit/core/engine/install/shell-permissions.test.ts` `writes the decisions apply --by=owner ask row for every CLI form`
WROTE — TASK 2: `.bkit/core/engine/install/shell-permissions.test.ts` `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner`
WROTE — TASK 2: `.bkit/core/engine/install/shell-permissions.test.ts` `generated host patterns match classifyShell on every host and fail on table drift`
WROTE — TASK 2: `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs`
SOURCE — TASK 2: Claude glob matching deny > ask > allow from .bkit/core/engine/install/modules/index.integration.test.ts:942
SOURCE — TASK 2: hook-only coverage finding text `{host}: row "{id}" is neither rendered nor on the hook-only list` from .bkit/core/engine/install/shell-permissions.ts:1196
WROTE — TASK 2: `.bkit/core/engine/install/modules/index.integration.test.ts` `decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict`
SOURCE — TASK 2: hook-only coverage finding text (corrected line) from .bkit/core/engine/install/shell-permissions.ts:1232
SOURCE — TASK 2: drift compares the consumer file with `renderClaudeSettingsJson(template)` from .bkit/core/engine/checks/before/files.ts:183
SOURCE — TASK 2: missing path text `permissions.ask` built as dotted key path from .bkit/core/engine/install/write.ts:88
WROTE — TASK 2: `.bkit/core/engine/checks/before/files.integration.test.ts` `detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json`
