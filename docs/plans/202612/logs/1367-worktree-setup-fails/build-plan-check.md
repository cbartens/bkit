Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1367-worktree-setup-fails-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Let setup rebuild node_modules | 2 | 3 | 4.0 |
| 2 | Challenge round 1 findings | 2 | 0 | 1.6 |
| 3 | Challenge round 2 findings | 2 | 7 | 6.5 |
| 4 | Challenge round 3 findings | 1 | 1 | 1.5 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 3 | 1 |
| 2 | 1 | 0 | 0 |
| 3 | 2 | 0 | 0 |
| 4 | 2 | 0 | 0 |
| 5 | 3 | 4 | 1 |
| 6 | 3 | 3 | 1 |
| 7 | 4 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1367-worktree-setup-fails-plan.md:185` TASK 5 takes over "setup exits 5 when the repeated install fails too" in `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1367-worktree-setup-fails-plan.md:186` TASK 5 takes over "an install with a time limit repeats once inside the same limit" in `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` from TASK 1 — the build records it failing again
