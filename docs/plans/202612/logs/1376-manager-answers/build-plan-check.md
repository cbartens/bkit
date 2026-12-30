Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1376-manager-answers-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Let the engine check who may decide | 5 | 18 | 10.7 |
| 2 | Say the same thing everywhere | 5 | 7 | 10.2 |
| 3 | Challenge round 1 findings: files that stay with the owner | 4 | 7 | 7.5 |
| 4 | Challenge round 1 findings: guard fixes | 5 | 7 | 5.6 |
| 5 | Landing review of group 3 | 1 | 3 | 2.5 |
| 6 | Landing review of group 4 | 1 | 1 | 1.5 |
| 7 | Landing review of groups 5 and 6 | 1 | 3 | 3.5 |
| 8 | Planned tests the build took over | 2 | 2 | 1.5 |
| 9 | Challenge round 2 findings | 2 | 5 | 3.7 |
| 10 | Challenge round 3 findings | 2 | 15 | 8.5 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 5 | 1 |
| 2 | 1 | 5 | 2 |
| 3 | 1 | 3 | 1 |
| 4 | 1 | 2 | 1 |
| 5 | 1 | 3 | 1 |
| 6 | 2 | 1 | 1 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 0 | 0 |
| 9 | 2 | 1 | 1 |
| 10 | 2 | 4 | 3 |
| 14 | 3 | 1 | 1 |
| 16 | 3 | 2 | 2 |
| 17 | 3 | 1 | 1 |
| 19 | 3 | 3 | 3 |
| 11 | 4 | 1 | 1 |
| 12 | 4 | 1 | 1 |
| 13 | 4 | 1 | 1 |
| 15 | 4 | 2 | 2 |
| 18 | 4 | 2 | 2 |
| 20 | 5 | 3 | 3 |
| 21 | 6 | 1 | 1 |
| 22 | 7 | 3 | 2 |
| 23 | 8 | 1 | 1 |
| 24 | 8 | 1 | 1 |
| 25 | 9 | 3 | 2 |
| 27 | 9 | 2 | 2 |
| 28 | 10 | 10 | 2 |
| 31 | 10 | 5 | 2 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1376-manager-answers-plan.md:643` TASK 23 takes over "workflows summary keeps the guard FAIL after the build is started again" in `.bkit/core/engine/commands/workflow/summary.test.ts` from TASK 11 — the build records it failing again
- `docs/plans/202612/1376-manager-answers-plan.md:653` TASK 24 takes over "an earlier manager answer whose reason alone names a guard file does not fail the next summary" in `.bkit/core/engine/commands/workflow/summary.test.ts` from TASK 21 — the build records it failing again
- `docs/plans/202612/1376-manager-answers-plan.md:733` TASK 31 takes over "an edit of the network allowlist stays with the owner" in `.bkit/core/engine/commands/workflow/open-decision.test.ts` from TASK 27 — the build records it failing again
- `docs/plans/202612/1376-manager-answers-plan.md:734` TASK 31 takes over "record --by=manager refuses an edit of the network allowlist" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 27 — the build records it failing again
