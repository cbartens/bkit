Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1137-orchestrators-settle-open-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Engine records and shows settled questions; writer prompts share one rule | 5 | 8 | 8.8 |
| 2 | Workflows settle before the summary and take overrides; docs and mirrors | 4 | 3 | 6.2 |
| 3 | Challenge round 1 findings | 3 | 5 | 5.3 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 3 | 1 |
| 2 | 1 | 2 | 2 |
| 3 | 1 | 1 | 1 |
| 4 | 1 | 1 | 1 |
| 9 | 1 | 1 | 1 |
| 5 | 2 | 1 | 1 |
| 6 | 2 | 1 | 1 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 0 | 0 |
| 10 | 3 | 2 | 2 |
| 11 | 3 | 1 | 1 |
| 12 | 3 | 2 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1137-orchestrators-settle-open-plan.md:323` TASK 10: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` already holds a test named "design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1137-orchestrators-settle-open-plan.md:323` TASK 10: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1137-orchestrators-settle-open-plan.md:247` TASK 9 takes over "the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it" in `.bkit/core/engine/audits/workflows/question-option-format.test.ts` from TASK 4 (same group: one test, one baseline)
- `docs/plans/202612/1137-orchestrators-settle-open-plan.md:345` TASK 12 takes over "design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary" in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` from TASK 5 — the build records it failing again
- `docs/plans/202612/1137-orchestrators-settle-open-plan.md:346` TASK 12 takes over "plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary" in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` from TASK 6 — the build records it failing again
