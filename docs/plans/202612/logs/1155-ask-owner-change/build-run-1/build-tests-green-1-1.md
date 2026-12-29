Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/tools/instructions.test.ts` "the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording" | red | passed |
| 2 | `.bkit/core/engine/audits/templates/template-shape.test.ts` "plan template names sensitive-file changes inside Breaking Changes" | red | not passed |
| 3 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build prompts block an unnamed sensitive file" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build Decision Pause asks a Sensitive files gap with no recommendation" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug asks before a sensitive-file remediation and stops with a handover" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "bkit-debug.md: the sensitive-file wait records owner-pause and owner-answer" | red | passed |

## Gaps

- Task 2 `not-green` — "plan template names sensitive-file changes inside Breaking Changes" failure: expected [ …(2) ] to have a length of 1 but got 2 — Fixable: true — log: TASK 2: `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan template names sensitive-file changes inside Breaking Changes` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/audits/templates/template-shape.test.ts`

```
   ❯ template shape (9)
     ✓ every template opens its block with bkit:start, the managed marker, then the note 6ms
     ✓ plan template is shape only 1ms
     ✓ plan template keeps machine-read lines and headings in order 3ms
     ✓ audit templates are shape only 11ms
     ✓ audit templates carry Title and Key columns in their Findings table 3ms
     ✓ audit gate boxes say what they check 4ms
     ✓ no prompt or workflow carries a gate no-permission line 4ms
     × plan template names sensitive-file changes inside Breaking Changes 5ms
     ✓ no plan prompt defers a rule to the template 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/template-shape.test.ts > template shape > plan template names sensitive-file changes inside Breaking Changes
AssertionError: expected [ …(2) ] to have a length of 1 but got 2

- Expected
+ Received

- 1
+ 2

 ❯ .bkit/core/engine/audits/templates/template-shape.test.ts:257:64
    255|     const box = section.slice(boxAt).split("\n")[0]!;
    256|     expect(box).toMatch(/sensitive/i);
    257|     expect(text.match(/\*\*Breaking Changes confirmed:\*\*/g)).toHaveL…
       |                                                                ^
    258|   });
    259|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  19:38:35
   Duration  178ms (tests 49%, setup 35%, transform 7%, import 6%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-e8636Y/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
