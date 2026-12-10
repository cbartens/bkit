Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1135-keep-next-labels-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/tools/instructions.test.ts` "auto Linear failure fallback writes labels and state in separate calls" | taken-over | taken over from TASK 14 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1135-keep-next-labels
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions.test.ts

```

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1135-keep-next-labels
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1135-keep-next-labels

 ✓ .bkit/core/engine/tools/instructions.test.ts (142 tests) 42582ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 5864ms
     ✓ sync has nothing left to rewrite 3859ms
     ✓ every clause reaches the cut-off of one surface it applies to 610ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 5921ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 5968ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 5874ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 6052ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 7863ms

 Test Files  1 passed (1)
      Tests  142 passed (142)
   Start at  21:28:59
   Duration  42.76s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-DtelLO/junit.xml
```
