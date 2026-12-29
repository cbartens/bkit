Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/logs/1156-update-step-engine/plan-v1-draft.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Engine — finding results, verdict and summary | 5 | 22 | 12.9 |
| 2 | Prompts, workflows, docs and rebuild | 3 | 5 | 7.5 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 1 |
| 2 | 1 | 10 | 1 |
| 3 | 1 | 1 | 1 |
| 4 | 1 | 7 | 2 |
| 5 | 1 | 2 | 1 |
| 6 | 2 | 2 | 1 |
| 7 | 2 | 3 | 1 |
| 8 | 2 | 0 | 0 |

## Problems

None.

## Existence (refuses the plan)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/logs/1156-update-step-engine/plan-v1-draft.md:473` TASK 1: `.bkit/core/engine/commands/workflow/test-blocks.test.ts` already holds a test named "diffLines > reads removed and added lines from -U0 hunk headers" — name the update to it in TEST FIRST, or give the new test a new name
