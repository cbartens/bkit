Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/logs/1169-cut-hardening-stops/plan-v2-reviewed.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Engine cuts that restore honest setups and drop forged-record checks | 5 | 13 | 23.5 |
| 2 | Shell guard, older builds, sealed gate evidence and re-render | 5 | 7 | 20.7 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 3 | 1 |
| 2 | 1 | 2 | 1 |
| 3 | 1 | 2 | 2 |
| 4 | 1 | 3 | 2 |
| 5 | 1 | 3 | 3 |
| 6 | 2 | 1 | 1 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 2 | 2 |
| 9 | 2 | 3 | 1 |
| 10 | 2 | 0 | 0 |

## Problems

None.

## Existence (refuses the plan)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/logs/1169-cut-hardening-stops/plan-v2-reviewed.md:857` TASK 9: `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` already holds a test named "rejects source edits and unsafe generated output claims" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/logs/1169-cut-hardening-stops/plan-v2-reviewed.md:857` TASK 9: `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` already holds a test named "keeps source verified after a prior checkout-relative diagnostic output is removed" — name the update to it in TEST FIRST, or give the new test a new name
