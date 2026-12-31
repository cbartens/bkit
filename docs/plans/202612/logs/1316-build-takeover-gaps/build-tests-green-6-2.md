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
| 17 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "two failing node tests with one name in two suites start a fix round" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a failing node test of another suite than the planned one starts a fix round" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/junit.test.ts` "caseLabel names the suite of a node test and leaves a test outside a suite alone" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a deleted comment that quotes the plan heading does not come back as the plan section" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a plan that quotes its own input heading keeps its whole section" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a plan that quotes its own input heading keeps its whole section" | red | passed |

## Gaps

None.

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

