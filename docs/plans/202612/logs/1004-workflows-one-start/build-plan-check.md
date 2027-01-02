Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | One `bkit workflows start`, Shared Step 1 Clauses, and Synced Catalogs | 5 | 25 | 34.2 |
| 2 | Challenge round 1 findings | 5 | 11 | 6.3 |
| 3 | Challenge round 1 findings | 2 | 4 | 3.2 |
| 4 | Challenge round 2 findings | 5 | 10 | 8.2 |
| 5 | Challenge round 2 findings | 1 | 1 | 1.0 |
| 6 | Challenge round 3 findings | 4 | 18 | 10.6 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 7 | 1 |
| 2 | 1 | 5 | 1 |
| 3 | 1 | 5 | 1 |
| 4 | 1 | 5 | 3 |
| 5 | 1 | 3 | 2 |
| 6 | 2 | 4 | 1 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 3 | 1 |
| 9 | 2 | 2 | 1 |
| 10 | 2 | 1 | 1 |
| 11 | 3 | 2 | 1 |
| 12 | 3 | 2 | 1 |
| 13 | 4 | 2 | 1 |
| 14 | 4 | 1 | 1 |
| 16 | 4 | 3 | 1 |
| 17 | 4 | 2 | 1 |
| 18 | 4 | 2 | 1 |
| 15 | 5 | 1 | 1 |
| 19 | 6 | 10 | 1 |
| 20 | 6 | 5 | 1 |
| 21 | 6 | 2 | 1 |
| 22 | 6 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1004-workflows-one-start-plan.md:894` TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start reads `branch` between `to` and a merge target" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:894` TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start asks when a ship prompt names a merge target" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:894` TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start asks when a merge target follows the branch to ship" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:894` TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start asks about a merge target at the end of a sentence" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:894` TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start asks about a word that ship does not know" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:894` TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start ships without a question when it knows every word of the prompt" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:915` TASK 20: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start ships a branch of origin that this checkout never fetched" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:915` TASK 20: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start refuses dev, main and a missing branch after --branch=" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:915` TASK 20: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start takes an answer that names a branch only origin has" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:915` TASK 20: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start offers the branches of the issue that only origin has" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:915` TASK 20: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start asks when origin cannot be read" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:932` TASK 21: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start works on the feature a bare feature id names when only its branch exists" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:932` TASK 21: `.bkit/core/engine/commands/workflow/workflows.test.ts` already holds a test named "workflows start says that the branch of the checkout cannot be chosen for another issue" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1004-workflows-one-start-plan.md:945` TASK 22: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` already holds a test named "ship writes the session prompt to a file and passes it to `workflows start`" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1004-workflows-one-start-plan.md:895` TASK 19 takes over "workflows start stops ship when the prompt names dev or main without branch=" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 11 — the build records it failing again
- `docs/plans/202612/1004-workflows-one-start-plan.md:896` TASK 19 takes over "workflows start ignores a merge target with a slash" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 16 — the build records it failing again
- `docs/plans/202612/1004-workflows-one-start-plan.md:897` TASK 19 takes over "workflows start ships a branch word next to a merge target" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 16 — the build records it failing again
- `docs/plans/202612/1004-workflows-one-start-plan.md:898` TASK 19 takes over "workflows start ignores a merge target with a slash in its name" in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 17 — the build records it failing again
