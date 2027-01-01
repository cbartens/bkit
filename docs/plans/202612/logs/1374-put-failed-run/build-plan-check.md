Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1374-put-failed-run-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Put the handover into the next run's input | 2 | 4 | 6.3 |
| 2 | Leave out a handover whose date a shallow clone cannot know | 1 | 0 | 2.6 |
| 3 | Challenge round 1 findings | 3 | 3 | 3.5 |
| 4 | Tie a failure handover to its run and fix the security findings | 5 | 16 | 14.6 |
| 5 | Challenge round 2 findings | 3 | 4 | 4.5 |
| 6 | Challenge round 3 findings | 2 | 4 | 5.2 |
| 7 | Git calls | 1 | 5 | 4.9 |
| 8 | Planned tests the build took over | 1 | 1 | 0.7 |
| 9 | Three Git calls that need an answer | 1 | 4 | 3.2 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 4 | 1 |
| 2 | 1 | 0 | 0 |
| 3 | 2 | 0 | 0 |
| 4 | 3 | 1 | 1 |
| 5 | 3 | 1 | 1 |
| 6 | 3 | 1 | 1 |
| 7 | 4 | 4 | 1 |
| 8 | 4 | 10 | 1 |
| 9 | 4 | 1 | 1 |
| 10 | 4 | 1 | 1 |
| 11 | 4 | 0 | 0 |
| 12 | 5 | 2 | 1 |
| 13 | 5 | 1 | 1 |
| 14 | 5 | 1 | 1 |
| 15 | 6 | 3 | 1 |
| 16 | 6 | 1 | 1 |
| 17 | 7 | 5 | 3 |
| 18 | 8 | 1 | 1 |
| 19 | 9 | 4 | 3 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1374-put-failed-run-plan.md:313` TASK 8 takes over "the next input holds the failed run's handover word for word under a dated heading" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1374-put-failed-run-plan.md:314` TASK 8 takes over "the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1374-put-failed-run-plan.md:315` TASK 8 takes over "the next input takes a ship handover that is only on origin/dev" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1374-put-failed-run-plan.md:316` TASK 8 takes over "the next input leaves out the handover of a stop that the failed run resumed from" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1374-put-failed-run-plan.md:317` TASK 8 takes over "the next input leaves out an earlier run's handover that was committed during the failed run" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 5 — the build records it failing again
- `docs/plans/202612/1374-put-failed-run-plan.md:318` TASK 8 takes over "the next input leaves out a handover when the failed run has no start row of its own" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 6 — the build records it failing again
- `docs/plans/202612/1374-put-failed-run-plan.md:380` TASK 12 takes over "the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 8 — the build records it failing again
- `docs/plans/202612/1374-put-failed-run-plan.md:425` TASK 15 takes over "the next input holds the handover of a run that failed before its start row" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 12 — the build records it failing again
- `docs/plans/202612/1374-put-failed-run-plan.md:426` TASK 15 takes over "the next input leaves out a handover when the failed run has no start row of its own" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 8 — the build records it failing again
- `docs/plans/202612/1374-put-failed-run-plan.md:493` TASK 18 takes over "the push and the flush save the failure-handover row" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 7 — the build records it failing again
