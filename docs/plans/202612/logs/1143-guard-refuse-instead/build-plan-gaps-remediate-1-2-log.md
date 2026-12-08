Verdict: CONCERNS
Strategy: STANDARD
Fixed: 4

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: guardrails-context.js four catches return false — now empty commented catches; fail-open value set before try (parents=[], raw="", months=[]); JSON.parse row left undefined, `if (row === undefined) return false` after try (.bkit/core/hooks/guardrails-context.js)
DONE — Gap 2: guardrails-retry.js retryManagedDirs catch returned [] — empty commented catch, parents=[] carries result (.bkit/core/hooks/guardrails-retry.js)
DONE — Gap 3: Task 2 fixtures — guardrails-tiers.test.ts and .integration.test.ts load RETRY/REDACTION from tests/fixtures/guard-tiers/refuse-once.json; fixture shape already matched, unchanged; integration `rule: "plain-push"` stays inline (not in fixture)
DONE — Gap 4: Task 3 fixture — HARD loads from tests/fixtures/guard-tiers/hard.json
DONE — tests: tiers.test.ts 9 passed; tiers.integration.test.ts 14 passed
DONE — slop delta (base 0b3ed05): added 0, resolved 0, worsened 0, exit 0
BLOCKED — Group gate: exit 1, 1 failure, the known .bkit/core/engine/render/parts.test.ts 'every part is used by at least two hosts' (fixed by Task 5, group 2); 7435 passed, 3 skipped; typecheck and format passed (/Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/tmp/build-plan-gaps-remediate-1-2-gate.log)
