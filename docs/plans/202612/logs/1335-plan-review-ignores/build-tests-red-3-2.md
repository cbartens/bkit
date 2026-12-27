Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 1

<!-- verdict:end -->

# Tests Red — group 3, attempt 2

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" | vacuous | "a failed deferral keeps every item listed for the retry" passes at its red, so it proves nothing |
| 14 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" | taken-over | taken over from TASK 9 and passing after its rewrite: changed hands, not proven failing |

## Gaps

- TASK 9 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" `vacuous` — "a failed deferral keeps every item listed for the retry" passes at its red, so it proves nothing

## Lint output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (15 tests) 19983ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 917ms
     ✓ ship gates on CI and merges the pinned head 1825ms
   ✓ choices taken without the owner reach the summary (headless, built CLI) (10)
     ✓ the build, debug and design lines end in summaries listing every choice 1981ms
     ✓ the comment body and the final message carry the same section 1675ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 2679ms
     ✓ session ship lists and defers an unreviewed plan without owner pause 2188ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 2756ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 798ms
     ✓ a failed deferral keeps every item listed for the retry 2040ms
     ✓ CLI decision provenance survives persistence and resume 1830ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 680ms

 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  19:48:48
   Duration  20.19s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-iaY9Gt/junit.xml
```
