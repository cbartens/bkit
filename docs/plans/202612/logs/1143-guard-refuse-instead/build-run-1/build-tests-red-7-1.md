Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › single-file restore of a modified path is a hard deny" | taken-over | taken over from TASK 7 and passing after its rewrite: changed hands, not proven failing |
| 24 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › a forced git clean -x or -X counts as at risk on a clean tree" | taken-over | taken over from TASK 7 and passing after its rewrite: changed hands, not proven failing |
| 25 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "main checkout › a branch switch, stash push and plain reset, restore and clean are refused once" | taken-over | taken over from TASK 8 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (28 tests) 19507ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8356ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8284ms

 Test Files  1 passed (1)
      Tests  28 passed (28)
   Start at  08:54:38
   Duration  19.60s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-gw7h70/junit.xml
```
