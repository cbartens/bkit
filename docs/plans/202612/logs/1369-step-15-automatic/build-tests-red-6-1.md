Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 27 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING" | taken-over | taken over from TASK 16 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/test-proof.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/test-proof.test.ts

Found 0 warnings and 0 errors.
Finished in 162ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/test-proof.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/test-proof.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (15 tests) 3635ms
   ✓ test-proof (WS-2) (15)
     ✓ resolves takeover chain back to originating task pre-renumbering groupStartSha 438ms
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1688ms

 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  02:40:33
   Duration  4.13s (tests 95%, import 2%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-HPS2F2/junit.xml
```
