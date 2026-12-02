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
| 8 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root" | red | passed |
| 10 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository" | red | passed |

## Gaps

None.
