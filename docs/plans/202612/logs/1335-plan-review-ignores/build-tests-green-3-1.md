Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" | red | not passed |
| 10 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "local landing claims a deferral only where a command writes it" | red | passed |

## Gaps

- Task 9 `not-green` — "a failed deferral keeps every item listed for the retry" failure: Unexpected token 'i', "items: | f"... is not valid JSON — Fixable: true — log: TASK 9: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `a failed deferral keeps every item listed for the retry` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```
     ✓ stops the step when the command crashed or was misused 586ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 2955ms
     ✓ ship gates on CI and merges the pinned head 4979ms
   ❯ choices taken without the owner reach the summary (headless, built CLI) (10)
     ✓ the build, debug and design lines end in summaries listing every choice 3431ms
     ✓ the comment body and the final message carry the same section 3166ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 4152ms
     ✓ session ship lists and defers an unreviewed plan without owner pause 3212ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 3746ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 1847ms
     × a failed deferral keeps every item listed for the retry 3183ms
     ✓ CLI decision provenance survives persistence and resume 3855ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 1616ms
     ✓ a status file written before the change still produces a summary 429ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts > choices taken without the owner reach the summary (headless, built CLI) > a failed deferral keeps every item listed for the retry
SyntaxError: Unexpected token 'i', "items:
| f"... is not valid JSON
 ❯ countOf .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts:773:44
    771|     expect(defer, "no --defer line in the assumed-items step").toBeDef…
    772|     const listing = defer!.replace(/\s+--defer$/, "");
    773|     const countOf = (out: string) => (JSON.parse(out) as { count: numb…
       |                                            ^
    774|
    775|     // The ledger cannot take the deferral, so the first --defer fails.
 ❯ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts:784:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
   Start at  18:50:30
   Duration  38.95s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-aenjF9/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
