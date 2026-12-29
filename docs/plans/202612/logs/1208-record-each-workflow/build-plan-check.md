Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1208-record-each-workflow-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | One shared chat reader | 5 | 25 | 16.1 |
| 2 | Prove the harvest output is unchanged by the move | 1 | 2 | 2.2 |
| 3 | Host, model and effort per run | 5 | 22 | 11.6 |
| 4 | Prove the `bkit stats` hosts table with a test that reads it | 1 | 1 | 1.0 |
| 5 | Challenge round 1 findings | 5 | 7 | 9.0 |
| 6 | Challenge round 1 findings | 2 | 3 | 3.6 |
| 7 | Challenge round 2 findings | 2 | 3 | 3.7 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 8 | 1 |
| 2 | 1 | 8 | 1 |
| 3 | 1 | 6 | 1 |
| 4 | 1 | 2 | 1 |
| 5 | 1 | 1 | 1 |
| 11 | 2 | 2 | 1 |
| 6 | 3 | 8 | 3 |
| 7 | 3 | 3 | 2 |
| 8 | 3 | 3 | 2 |
| 9 | 3 | 6 | 2 |
| 10 | 3 | 2 | 2 |
| 12 | 4 | 1 | 1 |
| 13 | 5 | 2 | 2 |
| 14 | 5 | 2 | 1 |
| 15 | 5 | 1 | 1 |
| 16 | 5 | 1 | 1 |
| 17 | 5 | 1 | 1 |
| 18 | 6 | 1 | 1 |
| 19 | 6 | 2 | 2 |
| 20 | 7 | 1 | 1 |
| 21 | 7 | 2 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1208-record-each-workflow-plan.md:610` TASK 12 takes over "renderStatsMarkdown shows host, model and effort per run" in `.bkit/core/engine/commands/stats.test.ts` from TASK 10 — the build records it failing again
