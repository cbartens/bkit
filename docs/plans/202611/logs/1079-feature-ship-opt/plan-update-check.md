Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202611/logs/1079-feature-ship-opt/plan-v2-reviewed.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Guide, forms and install offer | 4 | 17 | 9.6 |
| 2 | Area migration and adopted audit behavior | 5 | 24 | 13.3 |
| 3 | Provider checks and released acceptance | 4 | 11 | 10.1 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 6 | 1 |
| 2 | 1 | 4 | 2 |
| 3 | 1 | 3 | 2 |
| 4 | 1 | 4 | 2 |
| 5 | 2 | 3 | 3 |
| 6 | 2 | 3 | 2 |
| 7 | 2 | 8 | 1 |
| 8 | 2 | 5 | 2 |
| 9 | 2 | 5 | 2 |
| 10 | 3 | 4 | 1 |
| 11 | 3 | 4 | 1 |
| 12 | 3 | 3 | 1 |
| 13 | 3 | 0 | 0 |

## Problems

None.

## Existence (refuses the plan)

None.

## Planned test names already in use (reported only)

- `docs/plans/202611/logs/1079-feature-ship-opt/plan-v2-reviewed.md:485` TASK 2: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` already holds a test named "every template has an entry, and every entry is a template" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202611/logs/1079-feature-ship-opt/plan-v2-reviewed.md:567` TASK 5: `.bkit/core/engine/install/project-docs.test.ts` already holds a test named "capabilities starter has the Generated document opener, Fill these first, register row and completion checks" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202611/logs/1079-feature-ship-opt/plan-v2-reviewed.md:569` TASK 5 takes over "every template has an entry, and every entry is a template" in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` from TASK 2 — the build records it failing again
