Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1321-commit-lint-staged-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Check staged sources at commit time | 2 | 4 | 3.3 |
| 2 | Scale the new test's time limits | 1 | 3 | 1.9 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 4 | 2 |
| 2 | 1 | 0 | 0 |
| 3 | 2 | 3 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1321-commit-lint-staged-plan.md:169` TASK 3 takes over "refuses a staged engine file with a lint error" in `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1321-commit-lint-staged-plan.md:170` TASK 3 takes over "refuses a badly formatted hook source and leaves it unchanged" in `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1321-commit-lint-staged-plan.md:171` TASK 3 takes over "ignores a lint error in an unstaged file" in `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` from TASK 1 — the build records it failing again
