Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1173-skip-gateguard-checklists-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" | taken-over | taken over from TASK 3 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists

 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (48 tests) 212ms

 Test Files  1 passed (1)
      Tests  48 passed (48)
   Start at  15:18:03
   Duration  307ms (tests 89%, setup 8%, transform 2%, import 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-a6c2Pm/junit.xml
```
