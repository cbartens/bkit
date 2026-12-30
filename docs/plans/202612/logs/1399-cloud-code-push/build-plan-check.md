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
| 2 | Fix what the landing review found | 2 | 12 | 9.8 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 0 | 0 |
| 2 | 1 | 2 | 2 |
| 3 | 1 | 0 | 0 |
| 4 | 1 | 0 | 0 |
| 5 | 1 | 2 | 1 |
| 6 | 2 | 6 | 3 |
| 7 | 2 | 6 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1399-cloud-code-push-plan.md:342` TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` already holds a test named "a PATH folder that may not be entered changes nothing about a --shell run" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1399-cloud-code-push-plan.md:342` TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` already holds a test named "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1399-cloud-code-push-plan.md:342` TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` already holds a test named "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1399-cloud-code-push-plan.md:342` TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` already holds a test named "a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1399-cloud-code-push-plan.md:342` TASK 6: `scripts/ci/bkit-test-powers.test.mjs` already holds a test named "starts the command when a PATH folder may not be entered" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1399-cloud-code-push-plan.md:375` TASK 7: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` already holds a test named "a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1399-cloud-code-push-plan.md:375` TASK 7: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` already holds a test named "a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1399-cloud-code-push-plan.md:348` TASK 6 takes over "replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once" in `.bkit/core/engine/install/modules/core.integration.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1399-cloud-code-push-plan.md:376` TASK 7 takes over "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group" in `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` from TASK 6 (same group: one test, one baseline)
- `docs/plans/202612/1399-cloud-code-push-plan.md:377` TASK 7 takes over "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM" in `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` from TASK 6 (same group: one test, one baseline)
