Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1370-managed-run-history-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Conditional Group 2 Test-Proof Authority, Attended Worker Guard, and Workflow/Doc Parity | 4 | 20 | 23.1 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 7 | 1 |
| 2 | 1 | 9 | 2 |
| 3 | 1 | 3 | 1 |
| 4 | 1 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1370-managed-run-history-plan.md:475` TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1370-managed-run-history-plan.md:475` TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified)" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1370-managed-run-history-plan.md:475` TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1370-managed-run-history-plan.md:475` TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1370-managed-run-history-plan.md:475` TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1370-managed-run-history-plan.md:475` TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1370-managed-run-history-plan.md:475` TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1370-managed-run-history-plan.md:475` TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1370-managed-run-history-plan.md:475` TASK 2: `.bkit/core/engine/commands/workflow/summary.test.ts` already holds a test named "buildSummary treats a verified manager UNPROVEN closure superseding a prior headless Accept (assumed) row as confirmed" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1370-managed-run-history-plan.md:526` TASK 4 takes over "apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 2 (same group: one test, one baseline)
