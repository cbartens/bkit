Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1399-cloud-code-push-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Remove the causes | 5 | 4 | 10.7 |
| 2 | Fix what the landing review found | 1 | 4 | 4.0 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 0 | 0 |
| 2 | 1 | 2 | 2 |
| 3 | 1 | 0 | 0 |
| 4 | 1 | 0 | 0 |
| 5 | 1 | 2 | 1 |
| 6 | 2 | 4 | 3 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1399-cloud-code-push-plan.md:320` TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` already holds a test named "a PATH folder that may not be entered changes nothing about a --shell run" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1399-cloud-code-push-plan.md:320` TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` already holds a test named "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1399-cloud-code-push-plan.md:320` TASK 6: `scripts/ci/bkit-test-powers.test.mjs` already holds a test named "starts the command when a PATH folder may not be entered" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1399-cloud-code-push-plan.md:324` TASK 6 takes over "replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once" in `.bkit/core/engine/install/modules/core.integration.test.ts` from TASK 2 — the build records it failing again
