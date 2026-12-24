Verdict: CONCERNS
Strategy: STANDARD
Fixed: 4

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: Task 4 `git stash list` row — added to CANONICAL_REPRESENTATIVES (expect allow); also `git clean` (ask, surface allow) and `git restore src/app.ts` (ask, surface allow) (.bkit/core/engine/install/shell-permissions.ts)
DONE — Gap 2: Task 4 plain restore / clean — SHELL_TIER_TABLE gets `git-restore` and `git-clean-plain` refuse-once rows; `git-clean` row is lost-work only when forced (-f / --force), dry run stays allowed, `git restore --staged` without --worktree stays allowed; shell-permissions.ts row type gained forceLong, forced, unstageOnly; index.integration.test.ts SHELL_GATES row for `git restore src/app.ts` now expects ask (surface allow) (.bkit/core/hooks/guardrails-tiers.js)
DONE — Gap 3: Task 5 AG_RETRY_SUFFIX text — new `guardrails-retry-suffix` entry in `## Hook Text` (source antigravity-hook.js `adviseOnce`); MESSAGE_START in instructions-sources.ts also accepts a literal starting with "\nThis call was held once" (.bkit/instructions.md, .bkit/core/engine/tools/instructions-sources.ts)
DONE — Gap 4: Task 6 .env values sent off the machine — envSentOffMachine now also denies when one command reads a .env file and a curl / wget call on the same line sends a request body (new sendsRequestBody); three probe rows added to tests/fixtures/guard-tiers/secret.json `envUploads`; two new non-planned tests appended to guardrails-tiers.test.ts (.bkit/core/hooks/guardrails-tiers.js)
DONE — Mirrors: sync-mirrors.ts run after each hook edit (five root bkit-guardrails mirrors)
DONE — tests: guardrails-tiers.test.ts 22 passed; shell-permissions.test.ts 4 passed; instructions-sources.test.ts 23 passed; guardrails-tiers.integration.test.ts 14 passed; guardrails-parity.integration.test.ts 72 passed; guardrails-antigravity.integration.test.ts 28 passed; guardrails-cursor.integration.test.ts 127 passed (after fixing one `git restore --staged .` regression); modules/index.integration.test.ts 238 passed (after updating one row)
DONE — instructions check: pnpm exec tsx .bkit/core/engine/tools/instructions.ts printed no findings; instructions:sync not run
BLOCKED — slop delta (base 0b3ed05): added 9, resolved 0, worsened 0, exit 1; all nine are structure.duplicate-function-signatures in guardrails-context.js (5) and guardrails-retry.js (4), files this round did not edit; they appear now that the five synced driver mirrors carry the same spliced functions. slop-scan.config.json already opts the other spliced parts out of this rule, and a config change needs owner confirmation, so none was made
