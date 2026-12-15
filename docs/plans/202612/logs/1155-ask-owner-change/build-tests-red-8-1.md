Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 20 | `.bkit/core/engine/tools/instructions.test.ts` "the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording" | taken-over | taken over from TASK 1 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions.test.ts

```

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change

 ✓ .bkit/core/engine/tools/instructions.test.ts (146 tests) 127734ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 424ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 16538ms
     ✓ every prompt, workflow and utility agent has the three header blocks 495ms
     ✓ sync has nothing left to rewrite 11328ms
     ✓ every clause reaches the cut-off of one surface it applies to 1752ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 17802ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 17278ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 18963ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 18853ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 23572ms

 Test Files  1 passed (1)
      Tests  146 passed (146)
   Start at  13:20:53
   Duration  128.03s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-e9HkEk/junit.xml
```
