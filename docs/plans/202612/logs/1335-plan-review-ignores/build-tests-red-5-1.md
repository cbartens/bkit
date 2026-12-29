Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "the local landing deferral command runs as documented" | red | failure: "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-ship-verdict-test-qDf8in/bkit" decisions pending --defer --root=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-ship-verdict-test-qDf8in/consumer [bkit-decisions] missing required flag --fid : expected 2 to be +0 // Object.is equality |

## Gaps

None.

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

 ❯ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (16 tests | 1 failed) 41711ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 212ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 212ms
     ✓ stops the step when the command crashed or was misused 112ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 1276ms
     ✓ ship gates on CI and merges the pinned head 2370ms
   ❯ choices taken without the owner reach the summary (headless, built CLI) (11)
     ✓ the build, debug and design lines end in summaries listing every choice 2585ms
     ✓ the comment body and the final message carry the same section 2435ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 3939ms
     ✓ session ship lists and defers an unreviewed plan without owner pause 3012ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 3443ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 2759ms
     ✓ a failed deferral keeps every item listed for the retry 5536ms
     × the local landing deferral command runs as documented 4642ms
     ✓ CLI decision provenance survives persistence and resume 7046ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 1668ms
     ✓ a status file written before the change still produces a summary 461ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts > choices taken without the owner reach the summary (headless, built CLI) > the local landing deferral command runs as documented
AssertionError: "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-ship-verdict-test-qDf8in/bkit" decisions pending --defer --root=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-ship-verdict-test-qDf8in/consumer

[bkit-decisions] missing required flag --fid
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts:810:68
    808|     expect(command).not.toMatch(/<[A-Za-z]+>/);
    809|     const res = sh(command);
    810|     expect(res.status, `${command}\n${res.stdout}\n${res.stderr}`).toB…
       |                                                                    ^
    811|     const deferred = needsDecision();
    812|     expect(deferred).toHaveLength(1);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 15 passed (16)
   Start at  08:36:49
   Duration  41.98s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-vq6fVW/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
