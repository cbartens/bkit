Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 7: tier/table of a hard verdict from .bkit/core/hooks/guardrails-tiers.js:635
SOURCE — TASK 7: ctx shape (guard.location, guard.mode) from .bkit/core/hooks/guardrails-context.js:150
SOURCE — TASK 9: Cursor read payload and retry marker from .bkit/core/.cursor/hooks/bkit-guardrails.cjs:160
SOURCE — TASK 9: OpenCode before-hook shapes from .bkit/core/.opencode/plugin/bkit-guardrails.js:118
SOURCE — TASK 10: recurrence count from .bkit/core/engine/ledgers/journal.ts:263
WROTE — TASK 7: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard over uncommitted work is a hard deny`
WROTE — TASK 7: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard on a clean feature worktree is allowed`
WROTE — TASK 7: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard on a clean main checkout is refused once`
WROTE — TASK 7: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a failed or timed-out git status check counts as at risk`
WROTE — TASK 7: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › branch -D is hard unless merged or pushed, then refused once`
WROTE — TASK 7: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › single-file restore of a modified path is a hard deny`
WROTE — TASK 7: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a forced git clean -x or -X counts as at risk on a clean tree`
WROTE — TASK 8: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `feature worktree › plain git reset with nothing to lose runs`
WROTE — TASK 8: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `feature worktree › git restore with nothing to lose runs`
WROTE — TASK 8: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `feature worktree › git clean with nothing to lose runs`
WROTE — TASK 8: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `feature worktree › git stash push with nothing to lose runs`
WROTE — TASK 8: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once`
WROTE — TASK 8: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `context › decisions apply --by=owner is a hard deny in a managed run only`
WROTE — TASK 9: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — Claude Code refuses a .env Read once, then allows the retry`
WROTE — TASK 9: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — Cursor and Antigravity refuse a .env read once`
WROTE — TASK 9: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `read tier — OpenCode refuses a .env read and an off-allowlist webfetch once`
WROTE — TASK 9: `.bkit/core/engine/install/modules/claude.integration.test.ts` `guardrails matcher › install ships one Bash|Read guardrails group and upgrade keeps a consumer hook on Bash`
WROTE — TASK 10: `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › raises recurrenceCount by amount`
WROTE — TASK 10: `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › amount reopens a CLOSED row`
PASSES — TASK 10: `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › amount defaults to 1`: the existing appendFrictionRow already raises the count by 1 and ignores the unknown option, so the default case holds before Task 10 (the amount-3 and reopen tests are red)
SOURCE — TASK 7: ctx.workAtRisk signature (paths, flags) from docs/plans/202612/1143-guard-refuse-instead-plan.md:579
WROTE — TASK 7: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › reset --hard over uncommitted work is a hard deny` (rewritten: now asserts ctx.workAtRisk is false clean / true modified, untracked, main checkout; red today on "no workAtRisk on ctx")
WROTE — TASK 7: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a failed or timed-out git status check counts as at risk` (rewritten: asserts ctx.workAtRisk false on a clean tree with real git, true with a broken or hanging git; red today)
WROTE — TASK 9: `.bkit/core/engine/install/modules/claude.integration.test.ts` `guardrails matcher › install ships one Bash|Read guardrails group and upgrade keeps a consumer hook on Bash` (moved out of the describe to a flat top-level it with the literal full title; red on matcher Bash)
WROTE — TASK 10: `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › raises recurrenceCount by amount` (flat top-level title; red)
WROTE — TASK 10: `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › amount reopens a CLOSED row` (flat top-level title; red)
PASSES — TASK 10: `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › amount defaults to 1`: honest pass; no amount option exists yet and the default of 1 is today existing behaviour, so it cannot fail without faking; moved to flat top-level title
