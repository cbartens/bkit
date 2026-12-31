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
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a Fix now takeover group with no build-takeover row is pending until its red is recorded" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "only the Fix now takeover is pending when a later group plans its own takeover" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "verify sends a wrong planned test back to the tests step" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the fixer skips a wrong planned test" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check refuses a converted plan that lost a success criterion" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check refuses a converted plan that lost an owner decision" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a condition with other markers or quoted under Dropped" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 4 compares a converted plan with its input" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a gate red only on a later group's tests goes on to that group" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a gate also red on another test starts a fix round" | red | passed |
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
| 10 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check still finds a lost criterion after an unclosed fence in an earlier part" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check reads the criteria after a session prompt that leaves a code fence open" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check reads the existing plan's criteria after a comment that leaves a code fence open" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check says it could not read an input whose code block holds a line that leaves its list item" | passed-accepted | passed |
| 14 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check says it could not read an input whose code block closes outside its list item" | passed-accepted | passed |
| 11 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer keeps a test-wrong hard blocker owner-only when its text mentions a protected file" | red | passed |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 4 compares an earlier conversion with its input on a resume" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows input keeps the text a conversion read" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a gate red only on a later group's test goes on for each runner's file form" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a report path that fits two tracked files starts a fix round" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "two failing node tests with one name in two suites start a fix round" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a failing node test of another suite than the planned one starts a fix round" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/junit.test.ts` "caseLabel names the suite of a node test and leaves a test outside a suite alone" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a deleted comment that quotes the plan heading does not come back as the plan section" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a plan that quotes its own input heading keeps its whole section" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a plan that quotes its own input heading keeps its whole section" | red | passed |

## Gaps

None.

## Already landed

- Task 8 `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check says it could not read an input whose criteria heading the parser misses" — passed at the group's red, and the tests step accepted it: the safety rule (`unreadLine` in `.bkit/core/engine/commands/workflow/tests.ts`, commit 1d5ed231a) already satisfies it; recorded red before that code in build-tests-red-2-4.md with the same block hash f0bc96eb as today; no red is due
- Task 14 `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check says it could not read an input whose code block holds a line that leaves its list item" — passed at the group's red, and the tests step accepted it: the safety rule of group 2 already satisfies it (`unreadLine` and `CLOSED_CODE` in `.bkit/core/engine/commands/workflow/tests.ts`); no red is due
- Task 14 `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check says it could not read an input whose code block closes outside its list item" — passed at the group's red, and the tests step accepted it: the safety rule of group 2 already satisfies it (`unreadLine` and `CLOSED_CODE` in `.bkit/core/engine/commands/workflow/tests.ts`); no red is due

## Taken over

- Task 19 `.bkit/core/engine/commands/workflow/workflows.test.ts` "a plan that quotes its own input heading keeps its whole section" — taken over from Task 18; recorded `red` after the rewrite

  ```diff
     it("a plan that quotes its own input heading keeps its whole section", async () => {
       const quoted = `## Plan — docs/plans/${M}/${FID}-plan.md — last committed 2026-09-30T00:00:00.000Z`;
       const above = "# Plan\n\n## Success Criteria\n\n- Exports keep their header row.";
       const r = await rebuiltAfterConvert(
         `${above}\n\n${quoted}\n\n- Below the quote.\n`,
         "2026-10-03T00:00:00Z",
       );
       expect(r.json).toMatchObject({ converted: true });
       // The quoted line is marked once, however often the input is rebuilt.
       const marked = quoted.replace(" ", "  ");
       expect(r.text).toContain(`${above}\n\n${marked}\n\n- Below the quote.`);
       expect(occurrences(r.text, marked)).toBe(1);
     });
  ```

