Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 11, attempt 1

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 34 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply" | red | failure: expected { Object (applied, rejected, ...) } to match object { applied: [], repairable: true } (1 matching property omitted from actual) |
| 35 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "sanitizes newline-split fence markers in single-line fields and table cells in sealEvidencePacket" | red | failure: expected [ …(6) ] to have a length of 2 but got 6 |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/test-proof.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/test-proof.test.ts

Found 0 warnings and 0 errors.
Finished in 77ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/test-proof.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/test-proof.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts (26 tests | 2 failed) 3694ms
   ❯ test-proof (WS-2) (26)
     ✓ resolves takeover chain back to originating task pre-renumbering groupStartSha 126ms
     ✓ classifies shared-stack and all closed ReplaySkipReason skips with [bkit-tests] diagnostics 0ms
     ✓ enforces mechanical floor rejecting red-not-loaded, missing, no-report, lint, and vacuous 0ms
     ✓ seals scrubbed bounded evidence packet with single untrusted fence and short-circuits on live proof 81ms
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 929ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 130ms
     ✓ fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift 86ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 94ms
     ✓ emits [bkit-tests] diagnostics and tool-failure friction on malformed reviewer output without aborting Step 15 50ms
     ✓ skips taken-over, honoured TEST EXCEPTION, and block-null newestBlob tests in unproven folding 73ms
     ✓ writes schema-valid friction rows and records test-proof-apply counters for OWNER_REQUIRED, reviewer errors, and hash drift 69ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 187ms
     ✓ seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING 53ms
     ✓ safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start 66ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 124ms
     ✓ refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL 71ms
     ✓ scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows 78ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 722ms
     ✓ sanitizes fence markers in test names and prevents code-fence or newline breakout in sealEvidencePacket 58ms
     ✓ rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply 89ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 123ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 156ms
     ✓ does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 102ms
     ✓ safe-skips directory test paths as file-missing instead of crashing with EISDIR 92ms
     × rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 80ms
     × sanitizes newline-split fence markers in single-line fields and table cells in sealEvidencePacket 53ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.test.ts > test-proof (WS-2) > rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply
AssertionError: expected { Object (applied, rejected, ...) } to match object { applied: [], repairable: true }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "applied": [],
-   "repairable": true,
+   "applied": [
+     {
+       "outcome": "red-replayed",
+       "proofId": "69a2151065c350ee",
+       "task": 1,
+       "test": "tests/dup-guard.test.ts",
+       "testName": "dup guard case",
+     },
+   ],
+   "repairable": false,
  }

 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts:2745:33
    2743|     );
    2744|     expect(dupVerdict.res.code).toBe(0);
    2745|     expect(dupVerdict.res.json).toMatchObject({ applied: [], repairabl…
       |                                 ^
    2746|     expect(
    2747|       (dupVerdict.res.json?.rejected as Array<Record<string, unknown>>…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.test.ts > test-proof (WS-2) > sanitizes newline-split fence markers in single-line fields and table cells in sealEvidencePacket
AssertionError: expected [ …(6) ] to have a length of 2 but got 6

- Expected
+ Received

- 2
+ 6

 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts:2834:38
    2832|     });
    2833|
    2834|     expect(packet.split(FENCE_OPEN)).toHaveLength(2);
       |                                      ^
    2835|     expect(packet.split(FENCE_CLOSE)).toHaveLength(2);
    2836|     expect(packet.trimEnd().endsWith(FENCE_CLOSE)).toBe(true);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 24 passed (26)
   Start at  04:24:37
   Duration  3.88s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-mVFWgo/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
