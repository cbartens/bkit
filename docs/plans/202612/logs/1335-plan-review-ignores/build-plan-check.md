Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Honour plan ask and report assumptions without a second question | 5 | 18 | 18.2 |
| 2 | Close the group 1 verify gaps | 3 | 1 | 3.6 |
| 3 | Challenge round 1 findings | 3 | 3 | 4.6 |
| 4 | The manager answers ask=true points and escalates only when unsure | 3 | 2 | 6.0 |
| 5 | Challenge round 2 findings | 3 | 2 | 5.4 |
| 6 | The engine lets the manager answer the plan review (#1300 clash) | 1 | 3 | 3.9 |
| 7 | Update locked integration test for the `--by=worker` rename (#1300 merge) | 1 | 1 | 1.7 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 7 | 2 |
| 2 | 1 | 3 | 2 |
| 3 | 1 | 5 | 3 |
| 4 | 1 | 3 | 2 |
| 5 | 1 | 0 | 0 |
| 6 | 2 | 1 | 1 |
| 7 | 2 | 0 | 0 |
| 8 | 2 | 0 | 0 |
| 9 | 3 | 1 | 1 |
| 10 | 3 | 1 | 1 |
| 14 | 3 | 1 | 1 |
| 11 | 4 | 1 | 1 |
| 12 | 4 | 1 | 1 |
| 13 | 4 | 0 | 0 |
| 15 | 5 | 1 | 1 |
| 16 | 5 | 1 | 1 |
| 17 | 5 | 0 | 0 |
| 18 | 6 | 3 | 3 |
| 19 | 7 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1335-plan-review-ignores-plan.md:699` TASK 6 takes over "new and resumed plan runs freeze ask independently of package edits and headless override" in `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1335-plan-review-ignores-plan.md:766` TASK 14 takes over "a failed deferral keeps every item listed for the retry" in `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` from TASK 9 (same group: one test, one baseline)
- `docs/plans/202612/1335-plan-review-ignores-plan.md:788` TASK 11 takes over "plan review is owner-only only when saved ask is enabled" in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1335-plan-review-ignores-plan.md:892` TASK 19 takes over "empty pending items skip writes and deferral errors retain the failure route" in `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` from TASK 3 — the build records it failing again
