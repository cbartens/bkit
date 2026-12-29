Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/907-fix-loops-drop-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/tools/instructions.test.ts` "retired strategy clauses stay recorded and synced carriers match instructions.md" | taken-over | taken over from TASK 2 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions.test.ts

Found 0 warnings and 0 errors.
Finished in 411ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop

 ✓ .bkit/core/engine/tools/instructions.test.ts (149 tests) 337945ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 579ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 29492ms
     ✓ every prompt and workflow has the three header blocks 1256ms
     ✓ sync has nothing left to rewrite 22570ms
     ✓ every clause reaches the cut-off of one surface it applies to 2522ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 35482ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 35556ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 45032ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 37784ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 32393ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 42262ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 52051ms

 Test Files  1 passed (1)
      Tests  149 passed (149)
   Start at  14:23:32
   Duration  339.19s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-q7dx5k/junit.xml
```
