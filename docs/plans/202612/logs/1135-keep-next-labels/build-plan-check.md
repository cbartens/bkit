Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1135-keep-next-labels-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Orthogonal next:* transitions, workflow handoffs and synchronized documentation | 5 | 13 | 11.3 |
| 2 | Verify the Jira label read with the corrected fixture | 1 | 1 | 0.9 |
| 3 | Challenge round 1 findings | 4 | 9 | 8.9 |
| 4 | Challenge round 2 findings | 4 | 5 | 7.0 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 4 | 3 |
| 2 | 1 | 5 | 3 |
| 3 | 1 | 2 | 1 |
| 4 | 1 | 2 | 1 |
| 5 | 1 | 0 | 0 |
| 6 | 2 | 1 | 1 |
| 7 | 3 | 1 | 1 |
| 8 | 3 | 1 | 1 |
| 9 | 3 | 4 | 3 |
| 10 | 3 | 3 | 3 |
| 11 | 4 | 1 | 1 |
| 12 | 4 | 1 | 1 |
| 13 | 4 | 2 | 1 |
| 14 | 4 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1135-keep-next-labels-plan.md:241` TASK 6 takes over "bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira" in `.bkit/core/engine/commands/workflow/issues.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1135-keep-next-labels-plan.md:279` TASK 9 takes over "workflows fail adds next:debug only when --next-step targets /bkit-debug" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1135-keep-next-labels-plan.md:280` TASK 9 takes over "auto failure uses issues labels and preserves unrelated labels without next:debug" in `.bkit/core/engine/commands/workflow/issues.test.ts` from TASK 2 — the build records it failing again
