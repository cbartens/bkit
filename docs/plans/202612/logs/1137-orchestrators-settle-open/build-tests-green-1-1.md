Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1137-orchestrators-settle-open-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "writes a settled row with its evidence for plan.questions and design.questions" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "accepts goal: evidence only for a goal under Project Goals" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders a settled-question row with its evidence and keeps a PASS run at PASS" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "ship rolls up the settled-question rows of an earlier plan run" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the shared shape runs open questions through Decision order, and the four writer prompts carry the rule" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it" | red | not passed |

## Gaps

- Task 4 `not-green` — "the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it" failure: expected '| `bkit-design-update` | deepseek-v4.…' to contain '## Settled questions' — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/audits/workflows/question-option-format.test.ts`

```
     ✓ the prompts index describes one option per line 1ms
     ✓ no workflow, prompt, template or authoring doc carries an inline Options: list 17ms
     ✓ every open-question writer asks for plain English 1ms
   ✓ question option format: recommendations name their deciding step (3)
     ✓ build pause Recommended lines name a step 1ms
     ✓ build design and debug Recommended lines name a step 2ms
     ✓ decision context reaches design and plan readers on every dispatch 2ms
   ✓ question option format: host question-tool matrix in providers.md (2)
     ✓ the provider guide describes question-tool availability and limits on all five hosts 1ms
     ✓ RED-PROOF: a host row missing its limits or unattended behavior fails the provider check 0ms
   ❯ question option format: Decision order and settled questions in writer prompts (2)
     ✓ the shared shape runs open questions through Decision order, and the four writer prompts carry the rule 4ms
     × the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it 9ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/question-option-format.test.ts > question option format: Decision order and settled questions in writer prompts > the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it
AssertionError: expected '| `bkit-design-update` | deepseek-v4.…' to contain '## Settled questions'

Expected: "## Settled questions"
Received: "| `bkit-design-update` | deepseek-v4.1-flash-1017 | deepseek-v4.1-flash-1017 | deepseek-v4.1-flash-1017 |"

 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts:1467:24
    1465|         .at(-1);
    1466|       expect(scopeRow, `${PROMPTS_INDEX} missing Scope row for ${name}…
    1467|       expect(scopeRow).toContain("## Settled questions");
       |                        ^
    1468|       expect(scopeRow).toMatch(/override/i);
    1469|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 76 passed (77)
   Start at  21:27:58
   Duration  1.00s (tests 46%, import 31%, transform 19%, setup 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-0qi5dD/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
