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

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 3 | 1 |
| 2 | 1 | 3 | 1 |
| 3 | 1 | 1 | 1 |
| 4 | 1 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:222` TASK 1: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` already holds a test named "every template script with a start check runs through a symlinked folder" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:222` TASK 1: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` already holds a test named "every bkit-own script with a start check runs through a symlinked folder" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:222` TASK 1: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` already holds a test named "a start check that cannot resolve its path does not pass" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:239` TASK 2: `scripts/gate/bkit-gate-changed.test.mjs` already holds a test named "a test reported by related is left out of named" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:239` TASK 2: `scripts/gate/bkit-gate-changed.test.mjs` already holds a test named "the gate leaves out only what a passing related run reported" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:239` TASK 2: `scripts/gate/bkit-gate-changed.test.mjs` already holds a test named "the template gate leaves out only what a passing related run reported" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:255` TASK 3: `.bkit/core/engine/audits/templates/templates-content.test.ts` already holds a test named "slop settings ignore the spike folder" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202701/1400-gate-scripts-symlink-plan.md:270` TASK 4: `.bkit/core/engine/install/modules/core.integration.test.ts` already holds a test named "replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once" — name the update to it in TEST FIRST, or give the new test a new name
