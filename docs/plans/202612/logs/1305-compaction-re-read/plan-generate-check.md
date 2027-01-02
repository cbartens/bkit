Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Live checks of the fixed message and the host routes | 4 | 0 | 5.8 |
| 2 | The shared hook parts, Codex, OpenCode and Claude delivery | 4 | 15 | 9.5 |
| 3 | The Cursor route and the Antigravity stand-in | 4 | 20 | 10.4 |
| 4 | Engine estimate, Antigravity fallback line, docs and landing | 5 | 9 | 7.7 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 0 | 0 |
| 2 | 1 | 0 | 0 |
| 3 | 1 | 0 | 0 |
| 4 | 1 | 0 | 0 |
| 5 | 2 | 6 | 2 |
| 6 | 2 | 6 | 1 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 2 | 1 |
| 9 | 3 | 7 | 2 |
| 10 | 3 | 3 | 3 |
| 11 | 3 | 10 | 2 |
| 12 | 3 | 0 | 0 |
| 13 | 4 | 6 | 3 |
| 14 | 4 | 3 | 3 |
| 15 | 4 | 0 | 0 |
| 16 | 4 | 0 | 0 |
| 17 | 4 | 0 | 0 |

## Problems

None.

## Existence (refuses the plan)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:778` TASK 10: `.bkit/core/engine/commands/install/check.integration.test.ts` already holds a test named "requires the hook files of each installed host, and only those" — name the update to it in TEST FIRST, or give the new test a new name
