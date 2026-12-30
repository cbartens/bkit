Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1316-build-takeover-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `scripts/gate/bkit-gate-changed.test.mjs` "every failing stage writes a JUnit case" | red | passed |
| 6 | `scripts/gate/bkit-gate-changed.test.mjs` "the template gate writes a JUnit case for a failing stage without a report" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a bare planned name that fits two failing tests starts a fix round" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a condition wrapped over two plan lines" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a criteria table with other separator padding" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a condition the plan formatter rewrote" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check ignores a multi-line HTML comment in the criteria" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts rare Markdown forms that change nothing" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check refuses a change inside rare Markdown forms" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check says it could not read an input whose criteria heading the parser misses" | passed-accepted | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check refuses a change in a wide table row, a link title or a decision below a table" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a link text with emphasis and an escaped bracket" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check says it could not read an input whose open code block is closed by a later one" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check refuses a condition with words added before or after it" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a condition with emphasis marks on part of a word" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check reports a missed heading between comment marks that are no comment" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a criteria heading quoted in an indented or a four-mark code block" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a bold Success criteria line that is no heading" | red | passed |

## Gaps

None.

## Already landed

- Task 8 `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check says it could not read an input whose criteria heading the parser misses" — passed at the group's red, and the tests step accepted it: the safety rule (`unreadLine` in `.bkit/core/engine/commands/workflow/tests.ts`, commit 1d5ed231a) already satisfies it; recorded red before that code in build-tests-red-2-4.md with the same block hash f0bc96eb as today; no red is due
