Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › reset --hard over uncommitted work is a hard deny" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › reset --hard on a clean feature worktree is allowed" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › reset --hard on a clean main checkout is refused once" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › a failed or timed-out git status check counts as at risk" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › branch -D is hard unless merged or pushed, then refused once" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › single-file restore of a modified path is a hard deny" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › a forced git clean -x or -X counts as at risk on a clean tree" | red | passed |
| 8 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "feature worktree › plain git reset with nothing to lose runs" | red | passed |
| 8 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "feature worktree › git restore with nothing to lose runs" | red | passed |
| 8 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "feature worktree › git clean with nothing to lose runs" | red | passed |
| 8 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "feature worktree › git stash push with nothing to lose runs" | red | passed |
| 8 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "main checkout › a branch switch, stash push and plain reset, restore and clean are refused once" | red | passed |
| 8 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › decisions apply --by=owner is a hard deny in a managed run only" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "read tier — Claude Code refuses a .env Read once, then allows the retry" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "read tier — Cursor and Antigravity refuse a .env read once" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "read tier — OpenCode refuses a .env read and an off-allowlist webfetch once" | red | passed |
| 9 | `.bkit/core/engine/install/modules/claude.integration.test.ts` "guardrails matcher › install ships one Bash | Read guardrails group and upgrade keeps a consumer hook on Bash" | red | passed |
| 10 | `.bkit/core/engine/ledgers/journal.test.ts` "appendFrictionRow › raises recurrenceCount by amount" | red | passed |
| 10 | `.bkit/core/engine/ledgers/journal.test.ts` "appendFrictionRow › amount defaults to 1" | passed-accepted | passed |
| 10 | `.bkit/core/engine/ledgers/journal.test.ts` "appendFrictionRow › amount reopens a CLOSED row" | red | passed |

## Gaps

None.

## Already landed

- Task 10 `.bkit/core/engine/ledgers/journal.test.ts` "appendFrictionRow › amount defaults to 1" — passed at the group's red, and the tests step accepted it: the existing appendFrictionRow already raises the count by 1 and ignores the unknown option, so the default case holds before Task 10 (the amount-3 and reopen tests are red); no red is due
