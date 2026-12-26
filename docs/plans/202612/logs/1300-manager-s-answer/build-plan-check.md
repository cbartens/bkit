Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1300-manager-s-answer-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Rows name who decided | 4 | 24 | 19.3 |
| 2 | The upgrade migration stays in its own checkout | 1 | 2 | 2.9 |
| 3 | Who may answer, and the manager's answer command | 4 | 21 | 11.8 |
| 4 | What the build reads and shows, and the docs | 3 | 7 | 10.5 |
| 5 | Challenge round 1 findings | 3 | 7 | 5.0 |
| 6 | This repository's run logs carry the migrated answer labels | 1 | 0 | 1.8 |
| 7 | Challenge round 2 findings | 4 | 5 | 5.0 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 5 | 3 |
| 2 | 1 | 6 | 3 |
| 3 | 1 | 10 | 3 |
| 4 | 1 | 3 | 2 |
| 11 | 2 | 2 | 2 |
| 5 | 3 | 10 | 2 |
| 6 | 3 | 5 | 1 |
| 7 | 3 | 4 | 1 |
| 12 | 3 | 2 | 2 |
| 8 | 4 | 2 | 2 |
| 9 | 4 | 5 | 1 |
| 10 | 4 | 0 | 0 |
| 13 | 5 | 1 | 1 |
| 14 | 5 | 1 | 1 |
| 15 | 5 | 5 | 2 |
| 16 | 6 | 0 | 0 |
| 17 | 7 | 1 | 1 |
| 18 | 7 | 1 | 1 |
| 19 | 7 | 1 | 1 |
| 20 | 7 | 2 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1300-manager-s-answer-plan.md:724` TASK 11 takes over "migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged" in `.bkit/core/engine/install/modules/core.integration.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1300-manager-s-answer-plan.md:725` TASK 11 takes over "route --rerun records Try again by owner with why rerun" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 3 — the build records it failing again
- `docs/plans/202612/1300-manager-s-answer-plan.md:918` TASK 15 takes over "counts shows the manager command and both owner command forms with the absolute decision file path" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 9 — the build records it failing again
