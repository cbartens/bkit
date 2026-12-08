Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in" | taken-over | taken over from TASK 7 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (54 tests) 24210ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8269ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8254ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 898ms
   ✓ lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 351ms
   ✓ lost work › checkout or restore --theirs/--ours of a conflicted path is not denied 319ms
   ✓ lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them 388ms

 Test Files  1 passed (1)
      Tests  54 passed (54)
   Start at  00:25:21
   Duration  24.31s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-cghedL/junit.xml
```
