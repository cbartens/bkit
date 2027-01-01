Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202701/1400-gate-scripts-symlink-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Shipped gate scripts and settings | 4 | 8 | 7.5 |
| 2 | Challenge round 1 findings | 3 | 5 | 6.2 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 3 | 1 |
| 2 | 1 | 3 | 1 |
| 3 | 1 | 1 | 1 |
| 4 | 1 | 1 | 1 |
| 5 | 2 | 1 | 1 |
| 6 | 2 | 2 | 1 |
| 7 | 2 | 2 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:294` TASK 5: `scripts/gate/bkit-gate-changed.test.mjs` already holds a test named "the template gate keeps the reporters the project configures" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:308` TASK 6: `scripts/gate/bkit-gate-changed.test.mjs` already holds a test named "both gates run a file again that one of its projects has not run" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:308` TASK 6: `scripts/gate/bkit-gate-changed.test.mjs` already holds a test named "both gates leave a file out only when every project passed it" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:325` TASK 7 takes over "the template gate leaves out only what a passing related run reported" in `scripts/gate/bkit-gate-changed.test.mjs` from TASK 2 — the build records it failing again
- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:326` TASK 7 takes over "both gates leave a file out only when every project passed it" in `scripts/gate/bkit-gate-changed.test.mjs` from TASK 6 (same group: one test, one baseline)
