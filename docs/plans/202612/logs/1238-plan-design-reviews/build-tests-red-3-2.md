Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 2

Plan: `docs/plans/202612/1238-plan-design-reviews-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup" | red | failure: expected [ { id: 'P1-1', …(4) } ] to deeply equal [] |
| 11 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages" | red | failure: expected '[bkit-review] key mismatch for P1-1: …' not to contain 'super-secret-env-val-987654' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/review.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.test.ts

Found 0 warnings and 0 errors.
Finished in 188ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews

 ❯ .bkit/core/engine/commands/workflow/review.test.ts (27 tests | 2 failed) 3818ms
   ❯ bkit review unit (27)
     ✓ review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks 184ms
     ✓ review open emits open findings with status basis and unsettledHigh entries with plan task numbers and check history 65ms
     ✓ review open integrates round-2 clamp log, enforces maxChecksPerRound, validates positive ints, and avoids double [bkit-review] prefix 111ms
     ✓ review open excludes owner-accepted findings and ignores superseded stale round-1 checks when round 2 has a fresh check 100ms
     ✓ review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings 78ms
     ✓ review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files 103ms
     ✓ review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve 104ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 326ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 113ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to an earlier round 68ms
     ✓ review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines 79ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to round 1 102ms
     ✓ review open rejects traversal fid and step and invalid or regex-meta workflow values 71ms
     ✓ review open does not mark a round-1 rejected finding stale after round 2 finishes PASS without re-raising it 116ms
     ✓ review open uses only the latest step-done attempt per round so dropped findings from a reformat retry do not stay in unsettledHigh 81ms
     ✓ review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha 452ms
     ✓ review check enforces active worktree containment and rejects drive-letter evidence-file paths 143ms
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 178ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 289ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 111ms
     ✓ review check flattens multiline why and run with oneLine and validates step and workflow identifiers 139ms
     ✓ review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons 136ms
     ✓ review open for plan-review round 2 uses latestStepSnapshot and does not resurrect fixed round-1 findings 101ms
     ✓ review open for design-review handles findings with omitted location and exposes needsValidation items 136ms
     ✓ review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots 165ms
     × review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup 162ms
     × review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages 103ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/review.test.ts > bkit review unit > review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup
AssertionError: expected [ { id: 'P1-1', …(4) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "id": "P1-1",
+     "key": "src/a.ts:1|CRITICAL|Stale rejected critical finding",
+     "location": "src/a.ts:1",
+     "severity": "CRITICAL",
+     "title": "Stale rejected critical finding",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/review.test.ts:2584:43
    2582|     );
    2583|     expect(openRes.code, openRes.err).toBe(0);
    2584|     expect(openRes.json?.needsValidation).toEqual([]);
       |                                           ^
    2585|     const findings = openRes.json?.findings as Array<{
    2586|       id: string;

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.test.ts > bkit review unit > review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages
AssertionError: expected '[bkit-review] key mismatch for P1-1: …' not to contain 'super-secret-env-val-987654'

- Expected
+ Received

- super-secret-env-val-987654
+ [bkit-review] key mismatch for P1-1: expected "src/a.ts:1|CRITICAL|Stored finding leaking super-secret-env-val-987654", got "src/a.ts:1|CRITICAL|wrong-super-secret-env-val-987654-https://user:pwsecret123@example.com"
+

 ❯ .bkit/core/engine/commands/workflow/review.test.ts:2667:27
    2665|       );
    2666|       expect(res.code, res.err).toBe(EXIT_KEY_MISMATCH);
    2667|       expect(res.err).not.toContain(envSecret);
       |                           ^
    2668|       expect(res.err).not.toContain(urlPass);
    2669|       expect(res.err).toContain("<BKIT_TEST_REVIEW_TOKEN>");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 25 passed (27)
   Start at  23:59:10
   Duration  4.20s (tests 93%, import 4%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hPEsKK/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
