Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Engine cuts that restore honest setups and drop forged-record checks | 5 | 13 | 23.5 |
| 2 | Shell guard, older builds, sealed gate evidence and re-render | 5 | 8 | 21.0 |
| 3 | Planned tests the build took over | 1 | 1 | 0.9 |
| 4 | Planned tests the build took over | 1 | 1 | 0.9 |
| 5 | Planned tests the build took over | 1 | 1 | 1.0 |
| 6 | Challenge round 1 findings | 4 | 8 | 8.3 |
| 7 | Challenge round 2 findings | 2 | 4 | 5.0 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 3 | 1 |
| 2 | 1 | 2 | 1 |
| 3 | 1 | 2 | 2 |
| 4 | 1 | 3 | 2 |
| 5 | 1 | 3 | 3 |
| 6 | 2 | 1 | 1 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 2 | 2 |
| 9 | 2 | 3 | 1 |
| 10 | 2 | 1 | 1 |
| 11 | 3 | 1 | 1 |
| 12 | 4 | 1 | 1 |
| 13 | 5 | 1 | 1 |
| 14 | 6 | 2 | 1 |
| 15 | 6 | 2 | 1 |
| 16 | 6 | 2 | 1 |
| 17 | 6 | 2 | 2 |
| 18 | 7 | 2 | 1 |
| 19 | 7 | 2 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1169-cut-hardening-stops-plan.md:911` TASK 10 takes over "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" in `.bkit/core/engine/commands/workflow/tests.test.ts` from TASK 5 — the build records it failing again
- `docs/plans/202612/1169-cut-hardening-stops-plan.md:927` TASK 11 takes over "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" in `.bkit/core/engine/commands/workflow/tests.test.ts` from TASK 10 — the build records it failing again
- `docs/plans/202612/1169-cut-hardening-stops-plan.md:943` TASK 12 takes over "lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in" in `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202612/1169-cut-hardening-stops-plan.md:959` TASK 13 takes over "reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown" in `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` from TASK 9 — the build records it failing again
