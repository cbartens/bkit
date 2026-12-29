Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/logs/1156-update-step-engine/plan-v2-reviewed.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Engine — changed lines, finding results and refusals | 4 | 22 | 12.5 |
| 2 | Engine verdict and summary, prompts, workflows, docs and rebuild | 5 | 13 | 18.8 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 1 |
| 2 | 1 | 10 | 1 |
| 3 | 1 | 2 | 1 |
| 4 | 1 | 8 | 1 |
| 5 | 2 | 5 | 2 |
| 6 | 2 | 2 | 1 |
| 7 | 2 | 3 | 1 |
| 8 | 2 | 3 | 1 |
| 9 | 2 | 0 | 0 |

## Problems

None.

## Existence (refuses the plan)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/logs/1156-update-step-engine/plan-v2-reviewed.md:517` TASK 1: `.bkit/core/engine/commands/workflow/test-blocks.test.ts` already holds a test named "diffLines > reads removed and added lines from -U0 hunk headers" — name the update to it in TEST FIRST, or give the new test a new name
