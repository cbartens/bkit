Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202701/1009-plan-runs-without-design-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Find the design in Git, and say when there is none | 2 | 5 | 4.0 |
| 2 | Landing review findings | 1 | 2 | 2.6 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 4 | 2 |
| 2 | 1 | 1 | 1 |
| 3 | 2 | 2 | 2 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202701/1009-plan-runs-without-design-plan.md:170` TASK 3 takes over "workflows start for plan takes the design from origin/dev when local dev is behind" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 1 — the build records it failing again
