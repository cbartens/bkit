Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 1

<!-- verdict:end -->

# Tests Red — group 1, attempt 2

Plan: `docs/plans/202611/1129-tighten-design-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 2 | `.bkit/core/engine/tools/instructions.test.ts` "plan-runbook-tasks requires packing groups within caps" | vacuous | "plan-runbook-tasks requires packing groups within caps" passes at its red, so it proves nothing |
| 5 | `.bkit/core/engine/tools/instructions.test.ts` "plan-runbook-tasks requires packing groups within caps" | taken-over | taken over from TASK 2 and passing after its rewrite: changed hands, not proven failing |

## Gaps

- TASK 2 `.bkit/core/engine/tools/instructions.test.ts` "plan-runbook-tasks requires packing groups within caps" `vacuous` — "plan-runbook-tasks requires packing groups within caps" passes at its red, so it proves nothing

## Lint output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions.test.ts

Found 0 warnings and 0 errors.
Finished in 79ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1129-tighten-design-plan

 ✓ .bkit/core/engine/tools/instructions.test.ts (112 tests) 16182ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 5757ms
     ✓ sync has nothing left to rewrite 3777ms
     ✓ every clause reaches the cut-off of one surface it applies to 606ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 5687ms

 Test Files  1 passed (1)
      Tests  112 passed (112)
   Start at  06:54:48
   Duration  16.28s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zTsBWb/junit.xml
```
