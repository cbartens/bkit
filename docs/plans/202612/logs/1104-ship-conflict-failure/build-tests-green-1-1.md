Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1104-ship-conflict-failure-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge leaves a code conflict for a hand resolution (24) and completes once it is staged" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24)" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature clears a stale --sentinel and emits sentinel null when clean" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship-conflict-resolve passes --sentinel on branches sync --merge" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship passes --sentinel on every branches sync --reconcile-feature call" | red | passed |

## Gaps

None.
