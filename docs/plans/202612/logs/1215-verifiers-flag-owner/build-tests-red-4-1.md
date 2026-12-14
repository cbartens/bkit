Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1215-verifiers-flag-owner-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json" | taken-over | taken over from TASK 6 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

Found 0 warnings and 0 errors.
Finished in 97ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1215-verifiers-flag-owner

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (378 tests) 266ms

 Test Files  1 passed (1)
      Tests  378 passed (378)
   Start at  20:01:11
   Duration  509ms (tests 61%, import 23%, transform 12%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hvJ444/junit.xml
```
