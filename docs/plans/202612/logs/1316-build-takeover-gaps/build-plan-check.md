Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1316-build-takeover-gaps-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Build workflow hand-off gaps | 5 | 10 | 11.0 |
| 2 | Challenge round 1 findings | 5 | 18 | 10.5 |
| 3 | Challenge round 1 findings | 3 | 5 | 4.9 |
| 4 | Challenge round 1 findings | 1 | 1 | 0.8 |
| 5 | Challenge round 2 findings | 2 | 4 | 4.3 |
| 6 | Challenge round 3 findings | 3 | 6 | 6.2 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 1 |
| 2 | 1 | 2 | 1 |
| 3 | 1 | 4 | 2 |
| 4 | 1 | 0 | 0 |
| 5 | 1 | 2 | 1 |
| 6 | 2 | 2 | 1 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 10 | 1 |
| 9 | 2 | 1 | 1 |
| 13 | 2 | 4 | 1 |
| 10 | 3 | 1 | 1 |
| 12 | 3 | 2 | 1 |
| 14 | 3 | 2 | 1 |
| 11 | 4 | 1 | 1 |
| 15 | 5 | 2 | 2 |
| 16 | 5 | 2 | 1 |
| 17 | 6 | 3 | 2 |
| 18 | 6 | 2 | 1 |
| 19 | 6 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1316-build-takeover-gaps-plan.md:455` TASK 18: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "a deleted comment that quotes the plan heading does not come back as the plan section" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1316-build-takeover-gaps-plan.md:455` TASK 18: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "a plan that quotes its own input heading keeps its whole section" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1316-build-takeover-gaps-plan.md:467` TASK 19 takes over "a plan that quotes its own input heading keeps its whole section" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 18 (same group: one test, one baseline)
