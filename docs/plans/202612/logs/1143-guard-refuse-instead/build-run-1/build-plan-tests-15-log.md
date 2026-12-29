Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 48: `covered()` drops every git, curl or wget ask from .bkit/core/engine/install/local-asks.ts:38
SOURCE — TASK 49: hard verdict shape `{ tier: "deny", table: "hard", id }` from .bkit/core/hooks/guardrails-tiers.js:1101
SOURCE — TASK 49: `EDIT_LIVE_PATTERNS` and `editTier` (hard tier) from .bkit/core/hooks/gateguard-engine.js:382
WROTE — TASK 48: `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › moves a git or curl ask the tiers do not decide`
WROTE — TASK 49: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a shell delete of a manage active marker is a hard deny`
WROTE — TASK 49: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › a shell truncate of retries.jsonl is a hard deny`
WROTE — TASK 49: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › an edit-tool write to the manage marker or retries.jsonl is a hard deny, and a read is not`
