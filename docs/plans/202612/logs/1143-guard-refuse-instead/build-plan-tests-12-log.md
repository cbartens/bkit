Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 33: git worktree remove / -C targets and rowAtRisk from .bkit/core/hooks/guardrails-tiers.js:470
SOURCE — TASK 34: pushIsProduction from .bkit/core/hooks/guardrails-tiers.js:362
SOURCE — TASK 36: ledger-write id from .bkit/core/hooks/guardrails-tiers.js:1065
SOURCE — TASK 37: skipsGitHooks from .bkit/core/hooks/guardrails-deny.js:219
WROTE — TASK 33: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout`
WROTE — TASK 33: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › git -C into a dirty worktree keeps reset --hard a hard deny`
WROTE — TASK 34: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `production › a push of HEAD or a remote-only push from the default branch is production`
WROTE — TASK 34: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `production › matching, wildcard and tag-glob refspecs and --follow-tags are production`
WROTE — TASK 35: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier`
WROTE — TASK 36: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `chained forms › a ledger shell write chained after a refused-once command stays a hard deny`
WROTE — TASK 37: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `chained forms › an exported HUSKY=0 or a GIT_CONFIG_* hooksPath before git commit is a hard deny`
WROTE — TASK 33-37: fixture edits to tests/fixtures/guard-tiers/{hard,lost-work,production}.json undone (identical to HEAD); the probe data now sits as constants inside the two test files, and the same 7 tests were re-run and are still red for the same reasons
