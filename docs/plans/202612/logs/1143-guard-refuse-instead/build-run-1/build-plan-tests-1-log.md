Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 2: adviseOnceDelivery return shape and store path from .bkit/core/hooks/antigravity-hook.js:285-322 and :58-67
SOURCE — TASK 1: workflow lock line and IN_PROGRESS run shape from .bkit/core/engine/commands/workflow/locks.ts:219-280 and .bkit/core/engine/ledgers/status.ts:483
SOURCE — TASK 3: verdict shape (tier deny, what, fix) from .bkit/core/hooks/guardrails-tiers.js:476-517
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a linked worktree whose FID holds a workflow lock is workflow context`
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a live lock whose FID has no worktree makes the main checkout workflow context`
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › any manage active marker makes every checkout a managed run`
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › an unreadable manage active marker counts as a managed run`
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a path segment that is not a canonical FID slug yields no FID`
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs`
WROTE — TASK 1: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › a failed context lookup falls back to chat in a feature worktree`
WROTE — TASK 2: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hold-once › an identical retry in the same session is allowed and marked retried`
WROTE — TASK 2: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hold-once › a different command or another session is refused again`
WROTE — TASK 2: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `redactCommand › replaces tokens, KEY=value values and URL credentials`
WROTE — TASK 2: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › a retry from a linked worktree appends one 0600 line under the git common dir`
WROTE — TASK 2: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › an active manage run gets the line in its inbox.jsonl`
WROTE — TASK 2: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › a failed write leaves the retry running`
WROTE — TASK 2: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › an unusable hold-once store lets the call run and records store-error`
WROTE — TASK 2: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › two processes appending at once never interleave lines`
WROTE — TASK 2: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `retry log › a refusal and its retry change no tracked file`
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › a --force-with-lease push is refused on every call`
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › a --force-if-includes push is refused on every call`
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused`
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › sudo and doas are refused`
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › publish, gh repo delete, text ceiling raise and manage end are refused`
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › root deletes and root chmod are refused`
WROTE — TASK 3: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts`
WROTE — TASK 1-3: renamed the 21 describe-wrapped tests in guardrails-tiers.test.ts and guardrails-tiers.integration.test.ts to top-level it() with the plan's exact full name strings
