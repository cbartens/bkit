Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1151-rules-say-workflow-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/tools/instructions.test.ts` "no Universal rule says what to do inside a workflow" | red | passed |
| 1 | `.bkit/core/engine/tools/instructions.test.ts` "Auto-apply names the route for a rule that asks a person" | red | passed |
| 1 | `.bkit/core/engine/tools/instructions.test.ts` "flags a Universal bullet that says inside a workflow, passes outside, skips Orchestrator bullets" | red | passed |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "forbidden-step route comes before the apply or write bullet in its step" | red | passed |
| 5 | `.bkit/core/engine/tools/instructions.test.ts` "every Fix code not gates carrier refuses a gate opt-out it cannot get confirmed" | red | passed |
| 6 | `.bkit/core/engine/tools/instructions.test.ts` "a gap the fix step refused as forbidden names one file and one rule, and Fix now adds that opt-out line" | red | passed |
| 7 | `.bkit/core/engine/tools/instructions.test.ts` "every Fix code not gates carrier adds an opt-out only on a recorded Fix now answer naming the exact file and rule" | red | passed |
| 8 | `.bkit/core/engine/tools/instructions.test.ts` "Fix code not gates names the manager as a confirmer and carries no workflow sentence" | red | passed |
| 9 | `.bkit/core/engine/tools/instructions.test.ts` "the Step 7 test and code writers read the decision file that records a Fix now" | red | passed |
| 10 | `.bkit/core/engine/tools/instructions.test.ts` "a debug fix prompt carries no opt-out permission it cannot check against a decision record" | red | passed |
| 11 | `.bkit/core/engine/tools/instructions.test.ts` "every Fix code not gates carrier takes a Fix now only from bkit decisions answers on a decision file in its Read" | red | passed |
| 11 | `.bkit/core/engine/tools/instructions.test.ts` "build Step 7 test and code spawns read the decision file" | red | passed |
| 12 | `.bkit/core/engine/tools/instructions.test.ts` "build Step 7 and gaps-remediate spawns read a Fix now recorded in an earlier run or pause" | no row | not passed |

## Gaps

- Task 12 `not-green` — the named test "build Step 7 and gaps-remediate spawns read a Fix now recorded in an earlier run or pause" did not run; the report holds "the corpus matches the instructions store > finds prompts, workflows, both rules files, and every audit template with its adopted copy", "the corpus matches the instructions store > utility agents, the plan template and AGENTS.md load as their own surfaces", "the corpus matches the instructions store > loads every shipped doc master with a bkit block as a doc, never an installed copy", "the corpus matches the instructions store > checks a doc inside its bkit block only and pools it with the plan template and AGENTS.md", "the corpus matches the instructions store > has no findings", … — Fixable: true — log: TASK 12: `.bkit/core/engine/tools/instructions.test.ts` `build Step 7 and gaps-remediate spawns read a Fix now recorded in an earlier run or pause` — not-green — Fixable: true

## Unproven

- Task 12 `.bkit/core/engine/tools/instructions.test.ts` "build Step 7 and gaps-remediate spawns read a Fix now recorded in an earlier run or pause" — no tests step recorded a red for it (`bkit tests red --group=5`); the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1151-rules-say-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1151-rules-say-workflow

 ✓ .bkit/core/engine/tools/instructions.test.ts (131 tests) 35255ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 5689ms
     ✓ sync has nothing left to rewrite 3708ms
     ✓ every clause reaches the cut-off of one surface it applies to 578ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 5573ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 5652ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 5952ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 7742ms

 Test Files  1 passed (1)
      Tests  131 passed (131)
   Start at  22:17:57
   Duration  35.39s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-glFBcB/junit.xml
```
