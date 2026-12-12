Enforced: true
Verdict: CONCERNS
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "build pause Recommended lines name a step" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "a headless tests-loop Stop reaches the handover" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "build exhausted limits take their recommendation without asking" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "build and debug unattended loops and used-up limits take their recommendation" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "the soak switch is recorded as a decision" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "a used-up merge limit with ask false stops with a handover" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "recommended merge Stop records its deciding step without confirming assumed items" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "build design and debug Recommended lines name a step" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "decision context reaches design and plan readers on every dispatch" | red | passed |
| 9 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "design prompts name the Decision order step and goal" | red | passed |
| 9 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "no source keeps a competing tie-break" | red | not passed |
| 10 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "plan prompts and template name the Decision order step and goal" | red | passed |
| 10 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "no source keeps a competing tie-break" | red | not passed |

## Gaps

- Task 9 `not-green` — "no source keeps a competing tie-break" failure: expected [ Array(1) ] to deeply equal [] — Fixable: true — log: TASK 9: `.bkit/core/engine/audits/repo/agent-wording.test.ts` `no source keeps a competing tie-break` — not-green — Fixable: true
- Task 10 `not-green` — "no source keeps a competing tie-break" failure: expected [ Array(1) ] to deeply equal [] — Fixable: true — log: TASK 10: `.bkit/core/engine/audits/repo/agent-wording.test.ts` `no source keeps a competing tie-break` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/audits/repo/agent-wording.test.ts`

```
     ✓ bkit docs never call an agent's action faked, fabricated or tampered 22ms
     ✓ hook and engine sources never say an agent gets around or past a check 69ms
     ✓ engine sources never call a refused input forged or smuggled 40ms
     ✓ installed copies in this checkout carry none of the swept phrases 110ms
   ❯ design and plan sources follow the Decision order (3)
     ✓ design prompts name the Decision order step and goal 2ms
     ✓ plan prompts and template name the Decision order step and goal 2ms
     × no source keeps a competing tie-break 40ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > design and plan sources follow the Decision order > no source keeps a competing tie-break
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/instructions.md:12087: Resolve each conflict by picking the stronger side, and justify the pick.",
+ ]

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:378:18
    376|     sources.push({ rel: ".bkit/instructions.md", lines: register.split…
    377|     const hits = findHits(sources, /\bpicking the stronger side\b|\bon…
    378|     expect(hits).toEqual([]);
       |                  ^
    379|     // Design and plan sources are in the scan.
    380|     for (const name of ["bkit-design-generate", "bkit-design-update", …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  18:58:24
   Duration  685ms (tests 79%, setup 9%, transform 6%, import 5%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-h009pk/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
