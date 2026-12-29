Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1197-task-groups-fail-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Fix working-tree generation, finish failures and changed-file checks | 4 | 17 | 13.9 |
| 2 | Carry documentation rows, allow planned fixtures and clarify verify wording | 4 | 6 | 9.2 |
| 3 | Challenge round 1 findings | 5 | 5 | 6.9 |
| 4 | Takeover rewrite of Task 9's test for ES2022 typecheck | 1 | 1 | 1.5 |
| 5 | Challenge round 1 findings | 5 | 5 | 6.1 |
| 6 | Takeover update of Task 2's stray-output test for Task 10's rollback contract | 1 | 1 | 1.6 |
| 7 | Challenge round 1 findings | 1 | 1 | 1.7 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 4 | 2 |
| 2 | 1 | 9 | 2 |
| 3 | 1 | 3 | 1 |
| 7 | 1 | 1 | 1 |
| 4 | 2 | 3 | 1 |
| 5 | 2 | 1 | 1 |
| 6 | 2 | 1 | 1 |
| 8 | 2 | 1 | 1 |
| 9 | 3 | 1 | 1 |
| 10 | 3 | 1 | 1 |
| 11 | 3 | 1 | 1 |
| 12 | 3 | 1 | 1 |
| 13 | 3 | 1 | 1 |
| 20 | 4 | 1 | 1 |
| 14 | 5 | 1 | 1 |
| 15 | 5 | 1 | 1 |
| 16 | 5 | 1 | 1 |
| 17 | 5 | 1 | 1 |
| 18 | 5 | 1 | 1 |
| 21 | 6 | 1 | 1 |
| 19 | 7 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1197-task-groups-fail-plan.md:289` TASK 7 takes over "lower --worktree updates ceilings from unstaged prompt edits without git add" in `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` from TASK 1 (same group: one test, one baseline)
- `docs/plans/202612/1197-task-groups-fail-plan.md:440` TASK 20 takes over "bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist" in `.bkit/core/engine/audits/repo/package-json.test.ts` from TASK 9 — the build records it failing again
- `docs/plans/202612/1197-task-groups-fail-plan.md:492` TASK 18 takes over "lower --worktree refuses before counting while a prompt file is unmerged" in `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` from TASK 12 — the build records it failing again
- `docs/plans/202612/1197-task-groups-fail-plan.md:509` TASK 21 takes over "steps finish refuses a third output from a successful graph refresh" in `.bkit/core/engine/commands/workflow/steps.test.ts` from TASK 2 — the build records it failing again
