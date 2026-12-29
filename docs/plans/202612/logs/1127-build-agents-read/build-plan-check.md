Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1127-build-agents-read-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Build skill brief handoff, ship promotion recommendations, workflows and mirror sync | 5 | 14 | 19.3 |
| 2 | Skill paths, recommendation evidence and ship reporting | 5 | 8 | 7.3 |
| 3 | Build writer contracts and verified closure | 1 | 2 | 3.2 |
| 4 | Challenge round 1 findings | 5 | 6 | 5.6 |
| 5 | Challenge round 1 findings | 3 | 3 | 4.2 |
| 6 | Planned tests the build took over | 1 | 1 | 0.8 |
| 7 | Challenge round 2 findings | 5 | 7 | 7.7 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 4 | 2 |
| 2 | 1 | 6 | 2 |
| 3 | 1 | 2 | 2 |
| 4 | 1 | 2 | 2 |
| 5 | 1 | 0 | 0 |
| 6 | 2 | 1 | 1 |
| 7 | 2 | 3 | 1 |
| 8 | 2 | 1 | 1 |
| 9 | 2 | 1 | 1 |
| 10 | 2 | 2 | 1 |
| 11 | 3 | 2 | 2 |
| 12 | 4 | 1 | 1 |
| 13 | 4 | 2 | 1 |
| 14 | 4 | 1 | 1 |
| 15 | 4 | 1 | 1 |
| 16 | 4 | 1 | 1 |
| 17 | 5 | 1 | 1 |
| 18 | 5 | 1 | 1 |
| 20 | 5 | 1 | 1 |
| 19 | 6 | 1 | 1 |
| 21 | 7 | 1 | 1 |
| 22 | 7 | 2 | 1 |
| 23 | 7 | 1 | 1 |
| 24 | 7 | 2 | 2 |
| 25 | 7 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1127-build-agents-read-plan.md:585` TASK 7 takes over "recommends permanent when an earlier feature build-install-skills.md installed the skill" in `.bkit/core/engine/commands/workflow/skills.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1127-build-agents-read-plan.md:628` TASK 10 takes over "Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md" in `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1127-build-agents-read-plan.md:686` TASK 13 takes over "bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:" in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` from TASK 3 — the build records it failing again
- `docs/plans/202612/1127-build-agents-read-plan.md:748` TASK 20 takes over "bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md" in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1127-build-agents-read-plan.md:762` TASK 19 takes over "renders column-zero skill read examples and scoped read instructions for every build writer" in `.bkit/core/engine/render/hosts.test.ts` from TASK 11 — the build records it failing again
- `docs/plans/202612/1127-build-agents-read-plan.md:788` TASK 22 takes over "bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md" in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` from TASK 20 — the build records it failing again
