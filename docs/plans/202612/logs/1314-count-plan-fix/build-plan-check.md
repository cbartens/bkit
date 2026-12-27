Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1314-count-plan-fix-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Fix-loop progress and plan path containment | 5 | 7 | 7.6 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 1 |
| 2 | 1 | 2 | 2 |
| 3 | 1 | 1 | 1 |
| 4 | 1 | 1 | 1 |
| 5 | 1 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1314-count-plan-fix-plan.md:144` TASK 1: `.bkit/core/engine/commands/workflow/counters.test.ts` already holds a test named "loopProgress reports trend closing when a plan-only fix reduces verify failures" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1314-count-plan-fix-plan.md:144` TASK 1: `.bkit/core/engine/commands/workflow/counters.test.ts` already holds a test named "loopProgress counts only substantive current-plan fixes for holistic progress" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1314-count-plan-fix-plan.md:164` TASK 2: `.bkit/core/engine/commands/workflow/steps.test.ts` already holds a test named "steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1314-count-plan-fix-plan.md:164` TASK 2: `.bkit/core/engine/commands/workflow/tasks.test.ts` already holds a test named "tasks rejects escaped plan green and decision inputs before reading or ticking" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1314-count-plan-fix-plan.md:175` TASK 3 takes over "loopProgress reports trend closing when a plan-only fix reduces verify failures" in `.bkit/core/engine/commands/workflow/counters.test.ts` from TASK 1 (same group: one test, one baseline)
- `docs/plans/202612/1314-count-plan-fix-plan.md:185` TASK 4 takes over "loopProgress counts only substantive current-plan fixes for holistic progress" in `.bkit/core/engine/commands/workflow/counters.test.ts` from TASK 1 (same group: one test, one baseline)
- `docs/plans/202612/1314-count-plan-fix-plan.md:195` TASK 5 takes over "steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd" in `.bkit/core/engine/commands/workflow/steps.test.ts` from TASK 2 (same group: one test, one baseline)
