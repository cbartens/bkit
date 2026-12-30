Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1383-plans-prune-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | The prune command | 3 | 10 | 6.5 |
| 2 | Challenge round 1 findings | 5 | 14 | 8.6 |
| 3 | Challenge round 1 findings | 2 | 0 | 1.4 |
| 4 | Directed fix after the second landing review | 1 | 7 | 4.4 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 7 | 2 |
| 2 | 1 | 3 | 2 |
| 3 | 1 | 0 | 0 |
| 4 | 2 | 5 | 1 |
| 5 | 2 | 3 | 1 |
| 6 | 2 | 3 | 1 |
| 7 | 2 | 2 | 1 |
| 8 | 2 | 1 | 1 |
| 9 | 3 | 0 | 0 |
| 10 | 3 | 0 | 0 |
| 11 | 4 | 7 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1383-plans-prune-plan.md:355` TASK 11 takes over "prune prints the command that brings the files back when it cannot restore them" in `.bkit/core/engine/commands/workflow/plans.integration.test.ts` from TASK 4 — the build records it failing again
