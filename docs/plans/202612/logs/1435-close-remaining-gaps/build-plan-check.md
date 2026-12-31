Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1435-close-remaining-gaps-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Load only the user's own `.bkit/.env` | 3 | 9 | 7.5 |
| 2 | Challenge round 1 findings | 5 | 11 | 7.1 |
| 3 | Challenge round 2 findings | 5 | 14 | 9.6 |
| 4 | Load only two shapes of `.bkit/.env` | 3 | 25 | 7.7 |
| 5 | Planned tests the build took over | 2 | 2 | 1.7 |
| 6 | Challenge round 3 findings | 2 | 3 | 3.4 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 4 | 1 |
| 2 | 1 | 5 | 2 |
| 3 | 1 | 0 | 0 |
| 4 | 2 | 4 | 1 |
| 5 | 2 | 4 | 1 |
| 6 | 2 | 0 | 0 |
| 7 | 2 | 2 | 1 |
| 8 | 2 | 1 | 1 |
| 9 | 3 | 3 | 1 |
| 10 | 3 | 1 | 1 |
| 11 | 3 | 3 | 1 |
| 12 | 3 | 3 | 1 |
| 13 | 3 | 4 | 1 |
| 14 | 4 | 8 | 1 |
| 15 | 4 | 9 | 1 |
| 16 | 4 | 8 | 1 |
| 17 | 5 | 1 | 1 |
| 18 | 5 | 1 | 1 |
| 19 | 6 | 2 | 1 |
| 20 | 6 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1435-close-remaining-gaps-plan.md:271` TASK 4 takes over "the tracked .bkit link warning names .bkit in the untrack command" in `.bkit/core/engine/commands/launch.integration.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1435-close-remaining-gaps-plan.md:406` TASK 15 takes over "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down" in `.bkit/core/engine/commands/launch.integration.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1435-close-remaining-gaps-plan.md:407` TASK 15 takes over "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo" in `.bkit/core/engine/commands/launch.integration.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1435-close-remaining-gaps-plan.md:410` TASK 15 takes over "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks" in `.bkit/core/engine/commands/launch.integration.test.ts` from TASK 5 — the build records it failing again
- `docs/plans/202612/1435-close-remaining-gaps-plan.md:411` TASK 15 takes over "loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks" in `.bkit/core/engine/commands/launch.integration.test.ts` from TASK 5 — the build records it failing again
- `docs/plans/202612/1435-close-remaining-gaps-plan.md:412` TASK 15 takes over "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo" in `.bkit/core/engine/commands/launch.integration.test.ts` from TASK 9 — the build records it failing again
- `docs/plans/202612/1435-close-remaining-gaps-plan.md:413` TASK 15 takes over "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link" in `.bkit/core/engine/commands/launch.integration.test.ts` from TASK 11 — the build records it failing again
- `docs/plans/202612/1435-close-remaining-gaps-plan.md:414` TASK 15 takes over "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file" in `.bkit/core/engine/commands/launch.integration.test.ts` from TASK 12 — the build records it failing again
- `docs/plans/202612/1435-close-remaining-gaps-plan.md:423` TASK 16 takes over "loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone" in `.bkit/core/engine/commands/launch.integration.test.ts` from TASK 13 — the build records it failing again
- `docs/plans/202612/1435-close-remaining-gaps-plan.md:445` TASK 17 takes over "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder" in `.bkit/core/engine/commands/launch.integration.test.ts` from TASK 15 — the build records it failing again
- `docs/plans/202612/1435-close-remaining-gaps-plan.md:455` TASK 18 takes over "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder" in `.bkit/core/engine/commands/launch.integration.test.ts` from TASK 15 — the build records it failing again
