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
| 3 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25)" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25)" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync rejects --sentinel resolving outside the repository root before deleting or writing" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root" | red | passed |
| 10 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository" | red | passed |

## Gaps

None.
