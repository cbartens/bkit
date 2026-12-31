Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Sync core | 2 | 19 | 8.1 |
| 2 | The two existing sync verbs and stale advice rewording | 2 | 13 | 9.5 |
| 3 | Review fixes to the sync core | 1 | 6 | 3.2 |
| 4 | Git's own reason for a refused fast-forward | 1 | 2 | 2.1 |
| 5 | Every other `dev`-pushing verb reports `localDev` | 4 | 25 | 19.2 |
| 6 | Workflow display, ship Step 11 retirement and generated files | 3 | 7 | 12.3 |
| 7 | Review fixes to the own commit and the debug run in place | 2 | 3 | 3.8 |
| 8 | Challenge round 1 findings | 3 | 6 | 4.4 |
| 9 | Challenge round 2 findings | 1 | 1 | 1.1 |
| 10 | Challenge round 3 findings | 1 | 4 | 3.0 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 9 | 1 |
| 2 | 1 | 10 | 1 |
| 3 | 2 | 8 | 2 |
| 4 | 2 | 5 | 3 |
| 12 | 3 | 6 | 1 |
| 13 | 4 | 2 | 1 |
| 5 | 5 | 5 | 1 |
| 6 | 5 | 8 | 2 |
| 7 | 5 | 10 | 3 |
| 8 | 5 | 2 | 1 |
| 9 | 6 | 3 | 1 |
| 10 | 6 | 4 | 3 |
| 11 | 6 | 0 | 0 |
| 14 | 7 | 2 | 1 |
| 15 | 7 | 1 | 1 |
| 16 | 8 | 2 | 1 |
| 17 | 8 | 2 | 2 |
| 18 | 8 | 2 | 1 |
| 19 | 9 | 1 | 1 |
| 20 | 10 | 4 | 2 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202611/849-keep-local-dev-plan.md:1120` TASK 20: `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` already holds a test named "a ship close stopped during the local dev install is run again and finishes" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202611/849-keep-local-dev-plan.md:1120` TASK 20: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` already holds a test named "the ship close removes the worktree and releases the lock after the local dev install" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202611/849-keep-local-dev-plan.md:1120` TASK 20: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` already holds a test named "a ship close whose comment step fails still removes the worktree and the lock after the sync" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202611/849-keep-local-dev-plan.md:1120` TASK 20: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` already holds a test named "a ship close whose PR stays open holds the lock until its comment is posted and keeps the worktree and branch" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202611/849-keep-local-dev-plan.md:813` TASK 12 takes over "syncLocalDev > an edit to a file the update changes reports blocked: edited-files and keeps the edit and index" in `.bkit/core/engine/commands/workflow/local-dev.test.ts` from TASK 2 — the build records it failing again
