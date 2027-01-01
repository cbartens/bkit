Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1003-ship-merge-gate-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Engine-computed ship merge-gate next routes, Step 9–10 simplification, tests, and mirrors | 5 | 16 | 14.1 |
| 2 | Correct two planned tests and put `next` first in one Step 10 line | 1 | 2 | 3.2 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 1 |
| 2 | 1 | 7 | 2 |
| 3 | 1 | 0 | 0 |
| 4 | 1 | 8 | 3 |
| 5 | 1 | 0 | 0 |
| 6 | 2 | 2 | 2 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1003-ship-merge-gate-plan.md:257` TASK 6 takes over "exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row" in `.bkit/core/engine/commands/workflow/runs.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1003-ship-merge-gate-plan.md:258` TASK 6 takes over "one count covers refusals and failed merges: the workflow holds no routing block of its own" in `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` from TASK 4 — the build records it failing again
