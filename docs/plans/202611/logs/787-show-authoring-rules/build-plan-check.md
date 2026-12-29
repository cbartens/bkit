Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202611/787-show-authoring-rules-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Bounded evidence and shared advice | 5 | 16 | 9.8 |
| 2 | Managed host integration | 4 | 6 | 6.7 |
| 3 | Consumer pointers and integrated evidence | 4 | 6 | 11.8 |
| 4 | Challenge round 1 findings | 5 | 5 | 7.2 |
| 5 | Challenge round 1 findings | 2 | 2 | 3.2 |
| 6 | Challenge round 2 findings | 5 | 6 | 9.2 |
| 7 | Group 6 verify findings | 2 | 5 | 3.7 |
| 8 | Challenge round 2 findings | 2 | 2 | 3.3 |
| 9 | OpenCode shell-edit parity (run 2) | 2 | 6 | 7.1 |
| 10 | Challenge round 1 findings | 2 | 3 | 3.2 |
| 11 | Challenge round 2 findings | 2 | 2 | 3.5 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 4 | 2 |
| 2 | 1 | 4 | 1 |
| 3 | 1 | 3 | 2 |
| 4 | 1 | 2 | 1 |
| 5 | 1 | 3 | 2 |
| 6 | 2 | 1 | 1 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 1 | 1 |
| 9 | 2 | 3 | 2 |
| 10 | 3 | 1 | 1 |
| 11 | 3 | 1 | 1 |
| 12 | 3 | 2 | 1 |
| 13 | 3 | 2 | 2 |
| 14 | 4 | 1 | 1 |
| 15 | 4 | 1 | 1 |
| 16 | 4 | 1 | 1 |
| 17 | 4 | 1 | 1 |
| 18 | 4 | 1 | 1 |
| 19 | 5 | 1 | 1 |
| 20 | 5 | 1 | 1 |
| 21 | 6 | 2 | 2 |
| 22 | 6 | 1 | 1 |
| 23 | 6 | 1 | 1 |
| 24 | 6 | 1 | 1 |
| 25 | 6 | 1 | 1 |
| 28 | 7 | 1 | 1 |
| 29 | 7 | 4 | 1 |
| 26 | 8 | 1 | 1 |
| 27 | 8 | 1 | 1 |
| 30 | 9 | 6 | 2 |
| 31 | 9 | 0 | 0 |
| 32 | 10 | 1 | 1 |
| 33 | 10 | 2 | 2 |
| 34 | 11 | 1 | 1 |
| 35 | 11 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202611/787-show-authoring-rules-plan.md:814` TASK 30 takes over "keeps rendered classification advice and acknowledgement equivalent" in `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` from TASK 12 — the build records it failing again
- `docs/plans/202611/787-show-authoring-rules-plan.md:817` TASK 30 takes over "bounds rendered cold-start time and complete response size" in `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` from TASK 12 — the build records it failing again
