Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202611/1079-feature-ship-opt-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Guide, forms and install offer | 4 | 17 | 13.6 |
| 2 | Area migration and adopted audit behavior | 5 | 24 | 13.9 |
| 3 | Provider checks and released acceptance | 5 | 13 | 14.0 |
| 4 | Planned tests the build took over | 2 | 2 | 1.4 |
| 5 | Challenge round 1 findings | 5 | 11 | 8.6 |
| 6 | Planned tests the build took over | 2 | 2 | 1.3 |
| 7 | Planned tests the build took over | 2 | 2 | 1.4 |
| 8 | Challenge round 2 findings | 5 | 6 | 8.9 |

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
| 16 | 3 | 2 | 1 |
| 14 | 4 | 1 | 1 |
| 15 | 4 | 1 | 1 |
| 17 | 5 | 2 | 1 |
| 18 | 5 | 1 | 1 |
| 19 | 5 | 1 | 1 |
| 20 | 5 | 6 | 1 |
| 21 | 5 | 1 | 1 |
| 22 | 6 | 1 | 1 |
| 23 | 6 | 1 | 1 |
| 24 | 7 | 1 | 1 |
| 25 | 7 | 1 | 1 |
| 26 | 8 | 1 | 1 |
| 27 | 8 | 1 | 1 |
| 28 | 8 | 2 | 1 |
| 29 | 8 | 1 | 1 |
| 30 | 8 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202611/1079-feature-ship-opt-plan.md:610` TASK 5 takes over "every template has an entry, and every entry is a template" in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202611/1079-feature-ship-opt-plan.md:811` TASK 14 takes over "updates in-tree map links and registers one canonical index row" in `.bkit/core/engine/install/project-docs.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202611/1079-feature-ship-opt-plan.md:820` TASK 15 takes over "rejects symlink escape unreadable and concurrently changed migration inputs" in `.bkit/core/engine/install/project-docs.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202611/1079-feature-ship-opt-plan.md:867` TASK 20 takes over "migrates an old-only map preserving authored text and meaningful anchors" in `.bkit/core/engine/install/project-docs.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202611/1079-feature-ship-opt-plan.md:868` TASK 20 takes over "updates in-tree map links and registers one canonical index row" in `.bkit/core/engine/install/project-docs.test.ts` from TASK 14 — the build records it failing again
- `docs/plans/202611/1079-feature-ship-opt-plan.md:869` TASK 20 takes over "retains recoverable originals after a partial write failure" in `.bkit/core/engine/install/project-docs.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202611/1079-feature-ship-opt-plan.md:893` TASK 22 takes over "keeps conflicting boundaries and anchor collisions for owner resolution" in `.bkit/core/engine/install/project-docs.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202611/1079-feature-ship-opt-plan.md:903` TASK 23 takes over "area migration dry run and completed rerun write nothing" in `.bkit/core/engine/install/project-docs.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202611/1079-feature-ship-opt-plan.md:918` TASK 24 takes over "resolved migration repeats with identical repository bytes" in `.bkit/core/engine/commands/install/upgrade.integration.test.ts` from TASK 8 — the build records it failing again
- `docs/plans/202611/1079-feature-ship-opt-plan.md:927` TASK 25 takes over "built package upgrade preserves customised maps and form copies" in `.bkit/core/engine/commands/install/install.integration.test.ts` from TASK 12 — the build records it failing again
