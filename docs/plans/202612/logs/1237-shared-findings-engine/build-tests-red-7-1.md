Enforced: true
Red: 1
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202612/1237-shared-findings-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 26 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check refuses a round that has no step-done snapshot instead of falling back to round 1" | passed-accepted | passes; accepted by the tests step: latestStepSnapshot in .bkit/core/engine/commands/workflow/review.ts:92-107 already resolves strictly by requested round without falling back to stepRows.at(-1) (landed in Task 23) |
| 27 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open rejects traversal fid and step and invalid or regex-meta workflow values" | red | failure: expected +0 to be 2 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/review.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.test.ts

Found 0 warnings and 0 errors.
Finished in 78ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

 ❯ .bkit/core/engine/commands/workflow/review.test.ts (13 tests | 1 failed) 933ms
   ❯ bkit review unit (13)
     ✓ review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks 115ms
     ✓ review open emits open findings with status basis and unsettledHigh entries with plan task numbers and check history 47ms
     ✓ review open integrates round-2 clamp log, enforces maxChecksPerRound, validates positive ints, and avoids double [bkit-review] prefix 82ms
     ✓ review open excludes owner-accepted findings and ignores superseded stale round-1 checks when round 2 has a fresh check 68ms
     ✓ review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings 46ms
     ✓ review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files 72ms
     ✓ review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve 57ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 179ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 74ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to an earlier round 42ms
     ✓ review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines 46ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to round 1 57ms
     × review open rejects traversal fid and step and invalid or regex-meta workflow values 47ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/review.test.ts > bkit review unit > review open rejects traversal fid and step and invalid or regex-meta workflow values
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/review.test.ts:1306:37
    1304|       dir,
    1305|     );
    1306|     expect(badFid.code, badFid.err).toBe(EXIT.USAGE);
       |                                     ^
    1307|     expect(fs.readFileSync(victimOutsideTmp, "utf-8")).toBe("sentinel-…
    1308|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 12 passed (13)
   Start at  23:58:58
   Duration  1.14s (tests 87%, import 8%, transform 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-nxNUBH/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
