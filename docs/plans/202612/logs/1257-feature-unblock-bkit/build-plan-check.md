Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1257-feature-unblock-bkit-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Registered worktree resolution, detached-HEAD adoption, and Codex sandbox advisories | 5 | 13 | 10.2 |
| 2 | Challenge round 1 findings | 5 | 8 | 8.1 |
| 3 | Challenge round 1 findings | 4 | 6 | 6.4 |
| 4 | Challenge round 2 findings | 5 | 9 | 9.1 |
| 5 | Takeover fix for Task 18 recorded test | 1 | 1 | 1.6 |
| 6 | Challenge round 2 findings | 1 | 2 | 2.0 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 5 | 1 |
| 2 | 1 | 2 | 2 |
| 3 | 1 | 2 | 2 |
| 4 | 1 | 4 | 1 |
| 5 | 1 | 0 | 0 |
| 6 | 2 | 2 | 1 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 1 | 1 |
| 9 | 2 | 2 | 2 |
| 10 | 2 | 2 | 2 |
| 11 | 3 | 1 | 1 |
| 12 | 3 | 1 | 1 |
| 13 | 3 | 2 | 1 |
| 14 | 3 | 2 | 2 |
| 15 | 4 | 2 | 1 |
| 16 | 4 | 2 | 2 |
| 17 | 4 | 1 | 1 |
| 18 | 4 | 2 | 2 |
| 19 | 4 | 2 | 2 |
| 21 | 5 | 1 | 1 |
| 20 | 6 | 2 | 2 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1257-feature-unblock-bkit-plan.md:407` TASK 21 takes over "status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout" in `.bkit/core/engine/commands/workflow/status.test.ts` from TASK 18 — the build records it failing again
