Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "empty pending items skip writes and deferral errors retain the failure route" | taken-over | taken over from TASK 3 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 589ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (16 tests) 98360ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 1144ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 1690ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 6489ms
     ✓ ship gates on CI and merges the pinned head 8815ms
   ✓ choices taken without the owner reach the summary (headless, built CLI) (11)
     ✓ the build, debug and design lines end in summaries listing every choice 9888ms
     ✓ the comment body and the final message carry the same section 6245ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 5586ms
     ✓ session ship lists and defers an unreviewed plan without owner pause 6929ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 8407ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 9264ms
     ✓ a failed deferral keeps every item listed for the retry 12539ms
     ✓ the local landing deferral command runs as documented 8297ms
     ✓ CLI decision provenance survives persistence and resume 9733ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 2564ms
     ✓ a status file written before the change still produces a summary 613ms

 Test Files  1 passed (1)
      Tests  16 passed (16)
   Start at  13:47:41
   Duration  100.62s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-RQMgSE/junit.xml
```
