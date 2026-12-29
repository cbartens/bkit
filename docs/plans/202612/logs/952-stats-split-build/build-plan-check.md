Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/952-stats-split-build-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Failed-run outcome rows, closed-list causes, and failed-runs stats | 3 | 9 | 9.4 |
| 2 | Five-way time split, Claude transcript idle reader, harvest parity, and concurrency advice | 3 | 11 | 13.2 |
| 3 | Lock-wait status-file timings, workflow test-span emitters, machine-lock migration, and docs/dist sync | 5 | 8 | 16.9 |
| 4 | Challenge round 1 findings | 5 | 5 | 6.1 |
| 5 | Challenge round 1 findings | 5 | 5 | 5.6 |
| 6 | Challenge round 1 findings | 1 | 1 | 1.5 |
| 7 | Challenge round 2 findings | 5 | 6 | 8.0 |
| 8 | Group 7 takeover fix | 1 | 1 | 1.5 |
| 9 | Challenge round 2 findings | 1 | 2 | 1.9 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 4 | 2 |
| 2 | 1 | 3 | 1 |
| 3 | 1 | 2 | 2 |
| 4 | 2 | 3 | 2 |
| 5 | 2 | 5 | 3 |
| 6 | 2 | 3 | 2 |
| 7 | 3 | 2 | 2 |
| 8 | 3 | 3 | 2 |
| 9 | 3 | 2 | 1 |
| 10 | 3 | 0 | 0 |
| 11 | 3 | 1 | 1 |
| 12 | 4 | 1 | 1 |
| 13 | 4 | 1 | 1 |
| 14 | 4 | 1 | 1 |
| 15 | 4 | 1 | 1 |
| 16 | 4 | 1 | 1 |
| 17 | 5 | 1 | 1 |
| 18 | 5 | 1 | 1 |
| 19 | 5 | 1 | 1 |
| 20 | 5 | 1 | 1 |
| 21 | 5 | 1 | 1 |
| 22 | 6 | 1 | 1 |
| 23 | 7 | 1 | 1 |
| 24 | 7 | 2 | 2 |
| 25 | 7 | 1 | 1 |
| 26 | 7 | 1 | 1 |
| 27 | 7 | 1 | 1 |
| 29 | 8 | 1 | 1 |
| 28 | 9 | 2 | 2 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/952-stats-split-build-plan.md:725` TASK 11 takes over "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" in `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` from TASK 8 (same group: one test, one baseline)
- `docs/plans/202612/952-stats-split-build-plan.md:911` TASK 29 takes over "underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files" in `.bkit/core/engine/commands/workflow/junit.test.ts` from TASK 25 — the build records it failing again
