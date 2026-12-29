Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | One decision order in rules, records and the engine | 5 | 18 | 16.1 |
| 2 | Workflow routes and design/plan recommendations | 5 | 13 | 13.5 |
| 3 | Remaining readers, mirrors and built-CLI verification | 2 | 2 | 4.1 |
| 4 | Challenge round 1 findings | 5 | 9 | 8.9 |
| 5 | Planned tests the build took over | 3 | 3 | 2.0 |
| 6 | Planned tests the build took over | 1 | 1 | 0.7 |
| 7 | Challenge round 2 findings | 4 | 6 | 9.5 |
| 8 | Challenge round 1 findings | 2 | 1 | 3.4 |
| 9 | Challenge round 2 findings | 1 | 1 | 2.7 |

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
| 13 | 4 | 5 | 3 |
| 14 | 4 | 1 | 1 |
| 15 | 4 | 1 | 1 |
| 16 | 4 | 1 | 1 |
| 17 | 4 | 1 | 1 |
| 18 | 5 | 1 | 1 |
| 19 | 5 | 1 | 1 |
| 20 | 5 | 1 | 1 |
| 21 | 6 | 1 | 1 |
| 22 | 7 | 1 | 1 |
| 23 | 7 | 1 | 1 |
| 24 | 7 | 2 | 2 |
| 25 | 7 | 2 | 2 |
| 26 | 8 | 1 | 1 |
| 27 | 8 | 0 | 0 |
| 28 | 9 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1180-rules-one-decision-plan.md:697` TASK 10 takes over "no source keeps a competing tie-break" in `.bkit/core/engine/audits/repo/agent-wording.test.ts` from TASK 9 (same group: one test, one baseline)
- `docs/plans/202612/1180-rules-one-decision-plan.md:817` TASK 18 takes over "append records step and goal in decided" in `.bkit/core/engine/commands/workflow/ledgers.test.ts` from TASK 5 — the build records it failing again
- `docs/plans/202612/1180-rules-one-decision-plan.md:827` TASK 19 takes over "real ledger append refuses supplied attribution without changing bytes" in `.bkit/core/engine/commands/workflow/ledgers.test.ts` from TASK 5 — the build records it failing again
- `docs/plans/202612/1180-rules-one-decision-plan.md:837` TASK 20 takes over "real appended decision revisions reach only their run summary after resume" in `.bkit/core/engine/commands/workflow/ledgers.test.ts` from TASK 5 — the build records it failing again
- `docs/plans/202612/1180-rules-one-decision-plan.md:852` TASK 21 takes over "the decisions corrector leaves owner rows to the owner" in `.bkit/core/engine/audits/repo/agent-wording.test.ts` from TASK 11 — the build records it failing again
