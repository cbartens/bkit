Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202611/1002-build-one-planned-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Enforce the lock and allocate takeovers | 4 | 13 | 7.0 |
| 2 | Align workflow contracts and published instructions | 1 | 2 | 2.6 |
| 3 | Challenge round 1 findings | 5 | 10 | 8.3 |
| 4 | Challenge round 1 findings | 5 | 6 | 7.1 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 5 | 1 |
| 2 | 1 | 4 | 1 |
| 3 | 1 | 2 | 1 |
| 4 | 1 | 2 | 2 |
| 5 | 2 | 2 | 1 |
| 6 | 3 | 3 | 2 |
| 7 | 3 | 1 | 1 |
| 8 | 3 | 2 | 2 |
| 9 | 3 | 2 | 2 |
| 10 | 3 | 2 | 2 |
| 11 | 4 | 2 | 1 |
| 12 | 4 | 1 | 1 |
| 13 | 4 | 1 | 1 |
| 14 | 4 | 1 | 1 |
| 15 | 4 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202611/1002-build-one-planned-plan.md:208` TASK 6 takes over "a takeover reuses an open later task whose TEST FIRST already names the test" in `.bkit/core/engine/commands/workflow/tasks.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202611/1002-build-one-planned-plan.md:209` TASK 6 takes over "a conflicting takeover allocation preserves the plan and status" in `.bkit/core/engine/commands/workflow/tasks.test.ts` from TASK 1 — the build records it failing again
