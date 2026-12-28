Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1211-unattended-runs-wait-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Engine — `bkit:question` transitions, question handover, waiting check and shared rules | 4 | 20 | 13.7 |
| 2 | Workflows, cloud gate, docs and generated artifacts | 4 | 14 | 15.1 |
| 3 | Challenge round 1 findings | 5 | 7 | 6.1 |
| 4 | Decision Pause 2 takeover — Task 11 test fixture | 1 | 1 | 1.2 |
| 5 | Challenge round 1 findings | 5 | 6 | 5.6 |
| 6 | Challenge round 1 findings | 4 | 4 | 3.9 |
| 7 | Challenge round 2 findings | 5 | 5 | 6.9 |
| 8 | Decision Pause 4 takeovers — Tasks 27 and 28 locked test fixtures | 2 | 3 | 2.3 |
| 9 | Challenge round 2 findings | 3 | 3 | 3.8 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 5 | 1 |
| 2 | 1 | 5 | 1 |
| 3 | 1 | 7 | 1 |
| 4 | 1 | 3 | 2 |
| 5 | 2 | 5 | 2 |
| 6 | 2 | 7 | 2 |
| 7 | 2 | 2 | 2 |
| 8 | 2 | 0 | 0 |
| 9 | 3 | 1 | 1 |
| 10 | 3 | 2 | 1 |
| 11 | 3 | 2 | 1 |
| 12 | 3 | 1 | 1 |
| 13 | 3 | 1 | 1 |
| 23 | 4 | 1 | 1 |
| 14 | 5 | 1 | 1 |
| 15 | 5 | 2 | 1 |
| 16 | 5 | 1 | 1 |
| 17 | 5 | 1 | 1 |
| 18 | 5 | 1 | 1 |
| 19 | 6 | 1 | 1 |
| 20 | 6 | 1 | 1 |
| 21 | 6 | 1 | 1 |
| 22 | 6 | 1 | 1 |
| 24 | 7 | 1 | 1 |
| 25 | 7 | 1 | 1 |
| 26 | 7 | 1 | 1 |
| 27 | 7 | 1 | 1 |
| 28 | 7 | 1 | 1 |
| 32 | 8 | 2 | 1 |
| 33 | 8 | 1 | 1 |
| 29 | 9 | 1 | 1 |
| 30 | 9 | 1 | 1 |
| 31 | 9 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1211-unattended-runs-wait-plan.md:544` TASK 23 takes over "waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 11 — the build records it failing again
- `docs/plans/202612/1211-unattended-runs-wait-plan.md:708` TASK 32 takes over "waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 23 — the build records it failing again
- `docs/plans/202612/1211-unattended-runs-wait-plan.md:709` TASK 32 takes over "waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 11 — the build records it failing again
- `docs/plans/202612/1211-unattended-runs-wait-plan.md:720` TASK 33 takes over "answered debug wait dispatched on green CI succeeds through runs context without exit 8" in `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` from TASK 28 — the build records it failing again
