Problems: 1
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/logs/1180-rules-one-decision/plan-v1-draft.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | One decision order in rules, records and the engine | 5 | 18 | 12.0 |
| 2 | Workflow routes and design/plan recommendations | 5 | 13 | 10.6 |
| 3 | Remaining readers, mirrors and built-CLI verification | 2 | 2 | 3.8 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 1 |
| 2 | 1 | 2 | 1 |
| 3 | 1 | 0 | 0 |
| 4 | 1 | 8 | 3 |
| 5 | 1 | 7 | 3 |
| 6 | 2 | 3 | 2 |
| 7 | 2 | 4 | 2 |
| 8 | 2 | 2 | 1 |
| 9 | 2 | 2 | 1 |
| 10 | 2 | 2 | 1 |
| 11 | 3 | 2 | 1 |
| 12 | 3 | 0 | 0 |

## Problems

- `docs/plans/202612/logs/1180-rules-one-decision/plan-v1-draft.md:649` `stray` — task-like text outside every task block: - [ ] **Full Local Gate Suite:** Task 12 runs the deepest declared `bkit:gate:static-unit-integration` through the build's existing locked runner, and `bkit check`. Each earlier group runs its normal workflow gate. This planning run has not run either suite.

## Existence (refuses the plan)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/logs/1180-rules-one-decision/plan-v1-draft.md:576` TASK 10 takes over "no source keeps a competing tie-break" in `.bkit/core/engine/audits/repo/agent-wording.test.ts` from TASK 9 (same group: one test, one baseline)
