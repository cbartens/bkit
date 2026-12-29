Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/logs/980-debug-reproduced-bug/plan-v1-draft.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Correct no-fix verdicts and debug routing | 4 | 10 | 8.9 |
| 2 | Verify ordinary reproduction before accepting its claim | 4 | 19 | 14.6 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 7 | 1 |
| 2 | 1 | 2 | 2 |
| 3 | 1 | 1 | 1 |
| 4 | 1 | 0 | 0 |
| 5 | 2 | 8 | 2 |
| 6 | 2 | 7 | 2 |
| 7 | 2 | 4 | 2 |
| 8 | 2 | 0 | 0 |

## Problems

None.

## Existence (refuses the plan)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/logs/980-debug-reproduced-bug/plan-v1-draft.md:563` TASK 7 takes over "debug Step 3 routes reproduced green tests with no fix to Failure Path instead of Step 10" in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/logs/980-debug-reproduced-bug/plan-v1-draft.md:564` TASK 7 takes over "bkit-debug Step 3 routing stays synced in .bkit/instructions.md" in `.bkit/core/engine/tools/instructions.test.ts` from TASK 3 — the build records it failing again
