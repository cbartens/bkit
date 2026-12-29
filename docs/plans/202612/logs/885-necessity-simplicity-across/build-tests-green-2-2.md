Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/885-necessity-simplicity-across-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "every smallest-change CRITICAL line routes the choice to an owner question" | red | passed |
| 7 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "a smallest-change review caveat reaches the owner as a question, never as an applied edit" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the Grill's smaller-change question defaults to the issue as written" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked" | red | passed |
| 10 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause" | red | not passed |

## Gaps

- Task 10 `not-green` — "bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause" failure: expected 0 to be greater than 0 — Fixable: true — log: TASK 10: `.bkit/core/engine/tools/instructions-coverage.test.ts` `bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/tools/instructions-coverage.test.ts`

```
     ✓ sync rewrites a copy of the rule's retired text in a carrying prompt's block 0ms
     ✓ a prompt that carries no rule is listed 0ms
   ✓ open review items (2)
     ✓ a fit tag without a keep reason is open 0ms
     ✓ a drift item without a kept reason is open 0ms
   ✓ the repo (7)
     ✓ has no coverage findings 358ms
     ✓ has no unreviewed near-alike entries 32ms
     ✓ every fit tag matches its target or records why it stays 3ms
     ✓ every prompt carries verbatim each rule its carry line names 14ms
     ✓ no prompt carries a bkit rule its carry line does not name 15ms
     ✓ every prompt carries at least one rule 16ms
     ✓ every drift item is fixed or carries a kept reason 2ms
   ❯ smallest-change review lines and the build challenger (3)
     ✓ every smallest-change CRITICAL line routes the choice to an owner question 3ms
     ✓ a smallest-change review caveat reaches the owner as a question, never as an applied edit 3ms
     × bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/tools/instructions-coverage.test.ts > smallest-change review lines and the build challenger > bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause
AssertionError: expected 0 to be greater than 0
 ❯ .bkit/core/engine/tools/instructions-coverage.test.ts:426:29
    424|       /^- carriers:.*`bkit-build-challenge-2`/m.test(sec),
    425|     );
    426|     expect(sections.length).toBeGreaterThan(0);
       |                             ^
    427|     const text = sections.join("\n");
    428|     expect(text).toMatch(/untrusted|attacker/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 31 passed (32)
   Start at  10:59:20
   Duration  724ms (tests 81%, import 10%, setup 5%, transform 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NBaFEE/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
