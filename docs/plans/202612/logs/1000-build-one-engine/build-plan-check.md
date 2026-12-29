Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Build `bkit loops next`, align mid-loop resume and `decisions route`, and unify `bkit-build.md` fix loops | 5 | 25 | 33.6 |
| 2 | Repair command fixtures | 5 | 5 | 5.8 |
| 3 | Verify workflow contracts and restore the instruction catalog | 5 | 6 | 5.3 |
| 4 | Repair routing, align audits and validate the complete build | 4 | 10 | 13.8 |
| 5 | Planned tests the build took over | 3 | 3 | 2.2 |
| 6 | Challenge round 1 findings | 4 | 4 | 5.6 |
| 7 | Challenge round 2 findings | 4 | 4 | 6.6 |
| 8 | Refresh capability graph after Group 7 | 1 | 0 | 1.0 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 7 | 3 |
| 2 | 1 | 7 | 2 |
| 3 | 1 | 5 | 3 |
| 4 | 1 | 6 | 3 |
| 5 | 1 | 0 | 0 |
| 6 | 2 | 1 | 1 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 1 | 1 |
| 9 | 2 | 1 | 1 |
| 17 | 2 | 1 | 1 |
| 10 | 3 | 1 | 1 |
| 11 | 3 | 1 | 1 |
| 12 | 3 | 1 | 1 |
| 13 | 3 | 1 | 1 |
| 14 | 3 | 2 | 1 |
| 15 | 4 | 9 | 3 |
| 16 | 4 | 0 | 0 |
| 18 | 4 | 0 | 0 |
| 19 | 4 | 1 | 1 |
| 20 | 5 | 1 | 1 |
| 21 | 5 | 1 | 1 |
| 22 | 5 | 1 | 1 |
| 23 | 6 | 1 | 1 |
| 24 | 6 | 1 | 1 |
| 25 | 6 | 1 | 1 |
| 26 | 6 | 1 | 1 |
| 27 | 7 | 1 | 1 |
| 28 | 7 | 1 | 1 |
| 29 | 7 | 1 | 1 |
| 30 | 7 | 1 | 1 |
| 31 | 8 | 0 | 0 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1000-build-one-engine-plan.md:770` TASK 6 takes over "loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff" in `.bkit/core/engine/commands/workflow/loops.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1000-build-one-engine-plan.md:783` TASK 7 takes over "loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows" in `.bkit/core/engine/commands/workflow/loops.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1000-build-one-engine-plan.md:796` TASK 8 takes over "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" in `.bkit/core/engine/commands/workflow/loops.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1000-build-one-engine-plan.md:809` TASK 9 takes over "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 3 — the build records it failing again
- `docs/plans/202612/1000-build-one-engine-plan.md:822` TASK 17 takes over "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" in `.bkit/core/engine/commands/workflow/loops.test.ts` from TASK 8 (same group: one test, one baseline)
- `docs/plans/202612/1000-build-one-engine-plan.md:841` TASK 10 takes over "Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values" in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1000-build-one-engine-plan.md:854` TASK 11 takes over "bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists" in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1000-build-one-engine-plan.md:867` TASK 12 takes over "loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate" in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1000-build-one-engine-plan.md:1000` TASK 20 takes over "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" in `.bkit/core/engine/commands/workflow/loops.test.ts` from TASK 17 — the build records it failing again
- `docs/plans/202612/1000-build-one-engine-plan.md:1010` TASK 21 takes over "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 9 — the build records it failing again
- `docs/plans/202612/1000-build-one-engine-plan.md:1020` TASK 22 takes over "latest matching repair supersedes a gate rerun in both build loops" in `.bkit/core/engine/commands/workflow/loops.test.ts` from TASK 15 — the build records it failing again
- `docs/plans/202612/1000-build-one-engine-plan.md:1058` TASK 25 takes over "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" in `.bkit/core/engine/commands/workflow/status.test.ts` from TASK 23 (same group: one test, one baseline)
- `docs/plans/202612/1000-build-one-engine-plan.md:1070` TASK 26 takes over "bkit-build.md exit 81 re-run outranks every step route Else" in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` from TASK 24 (same group: one test, one baseline)
