Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Sensitive files rule in plan, build and debug | 5 | 6 | 9.1 |
| 2 | Count only the Breaking Changes box in the template-shape test | 1 | 1 | 1.0 |
| 3 | Tighten the new wording before the word-ceiling raise | 1 | 1 | 2.8 |
| 4 | Challenge round 1 findings | 5 | 5 | 6.2 |
| 5 | Challenge round 1 findings | 5 | 6 | 6.9 |
| 6 | Challenge round 1 findings | 1 | 2 | 1.7 |
| 7 | Planned tests the build took over | 1 | 1 | 0.9 |
| 8 | Planned tests the build took over | 1 | 1 | 0.8 |
| 9 | Challenge round 2 findings | 5 | 6 | 8.0 |
| 10 | Challenge round 2 findings | 4 | 4 | 6.5 |
| 11 | Planned tests the build took over | 1 | 1 | 0.9 |
| 12 | Holistic verification integration fixes | 2 | 2 | 1.9 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 1 |
| 2 | 1 | 1 | 1 |
| 3 | 1 | 2 | 1 |
| 4 | 1 | 2 | 2 |
| 5 | 1 | 0 | 0 |
| 6 | 2 | 1 | 1 |
| 7 | 3 | 1 | 1 |
| 8 | 4 | 1 | 1 |
| 9 | 4 | 1 | 1 |
| 10 | 4 | 1 | 1 |
| 11 | 4 | 1 | 1 |
| 12 | 4 | 1 | 1 |
| 13 | 5 | 1 | 1 |
| 14 | 5 | 1 | 1 |
| 15 | 5 | 1 | 1 |
| 16 | 5 | 2 | 1 |
| 17 | 5 | 1 | 1 |
| 18 | 6 | 2 | 1 |
| 19 | 7 | 1 | 1 |
| 20 | 8 | 1 | 1 |
| 21 | 9 | 1 | 1 |
| 22 | 9 | 2 | 2 |
| 23 | 9 | 1 | 1 |
| 24 | 9 | 1 | 1 |
| 25 | 9 | 1 | 1 |
| 26 | 10 | 1 | 1 |
| 27 | 10 | 1 | 1 |
| 28 | 10 | 1 | 1 |
| 29 | 10 | 1 | 1 |
| 30 | 11 | 1 | 1 |
| 31 | 12 | 1 | 1 |
| 32 | 12 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1155-ask-owner-change-plan.md:404` TASK 6 takes over "plan template names sensitive-file changes inside Breaking Changes" in `.bkit/core/engine/audits/templates/template-shape.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:559` TASK 19 takes over "debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered" in `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` from TASK 9 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:575` TASK 20 takes over "the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording" in `.bkit/core/engine/tools/instructions.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:685` TASK 30 takes over "debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered" in `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` from TASK 19 — the build records it failing again
