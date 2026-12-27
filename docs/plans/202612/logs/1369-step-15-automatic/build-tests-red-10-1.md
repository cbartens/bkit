Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 10, attempt 1

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 29 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof" | red | failure: expected { Object (applied, rejected, ...) } to match object { applied: [], repairable: true } (1 matching property omitted from actual) |
| 30 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks" | red | failure: expected { applied: [], …(2) } to match object { rejected: [], repairable: false } (1 matching property omitted from actual) |
| 31 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests" | red | failure: expected { Object (applied, rejected, ...) } to match object { rejected: [], repairable: false } (1 matching property omitted from actual) |
| 32 | `.bkit/core/engine/commands/workflow/test-identity.test.ts` "rejects existing directory paths in resolveContainedPath with and without allowMissing" | red | failure: expected '/private/var/folders/td/lj74ml2d0jz3t…' to be null |
| 32 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "safe-skips directory test paths as file-missing instead of crashing with EISDIR" | red | failure: EISDIR: illegal operation on a directory, read |
| 33 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "resets stale ownerRequired after clean retry, preserves it across malformed retries, and folds superseded test-proof rows by test key" | red | failure: expected { unprovenInput: 1, …(11) } to match object { verdictOwnerRequired: 1, …(1) } (10 matching properties omitted from actual) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/test-proof.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/test-proof.test.ts

Found 0 warnings and 0 errors.
Finished in 74ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/test-proof.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/test-proof.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts (24 tests | 4 failed) 3163ms
   ❯ test-proof (WS-2) (24)
     ✓ resolves takeover chain back to originating task pre-renumbering groupStartSha 126ms
     ✓ classifies shared-stack and all closed ReplaySkipReason skips with [bkit-tests] diagnostics 0ms
     ✓ enforces mechanical floor rejecting red-not-loaded, missing, no-report, lint, and vacuous 0ms
     ✓ seals scrubbed bounded evidence packet with single untrusted fence and short-circuits on live proof 80ms
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 923ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 56ms
     ✓ fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift 33ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 47ms
     ✓ emits [bkit-tests] diagnostics and tool-failure friction on malformed reviewer output without aborting Step 15 58ms
     ✓ skips taken-over, honoured TEST EXCEPTION, and block-null newestBlob tests in unproven folding 76ms
     ✓ writes schema-valid friction rows and records test-proof-apply counters for OWNER_REQUIRED, reviewer errors, and hash drift 55ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 125ms
     ✓ seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING 54ms
     ✓ safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start 66ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 123ms
     ✓ refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL 70ms
     ✓ scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows 60ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 725ms
     ✓ sanitizes fence markers in test names and prevents code-fence or newline breakout in sealEvidencePacket 56ms
     ✓ rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply 70ms
     × does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 83ms
     × round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 139ms
     × does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 84ms
     × safe-skips directory test paths as file-missing instead of crashing with EISDIR 54ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.test.ts > test-proof (WS-2) > does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof
AssertionError: expected { Object (applied, rejected, ...) } to match object { applied: [], repairable: true }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "applied": [],
+   "applied": [
+     {
+       "outcome": "red-replayed",
+       "proofId": "8520a2a8a1ecf9ba",
+       "task": 1,
+       "test": "tests/a.test.ts",
+       "testName": "case a",
+     },
+   ],
    "repairable": true,
  }

 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts:2285:22
    2283|     );
    2284|     expect(res.code).toBe(0);
    2285|     expect(res.json).toMatchObject({ applied: [], repairable: true });
       |                      ^
    2286|     expect(readJsonl(statusPath).filter(isProofRow)).toHaveLength(0);
    2287|     expect(res.json?.rejected).toEqual(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.test.ts > test-proof (WS-2) > round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks
AssertionError: expected { applied: [], …(2) } to match object { rejected: [], repairable: false }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "rejected": [],
-   "repairable": false,
+   "rejected": [
+     {
+       "actual": "none",
+       "expected": "active-run test-replay-receipt",
+       "reason": "missing-receipt",
+       "task": 1,
+       "test": "tests/special.test.ts",
+       "testName": "accepts PASS \\| FAIL verdicts",
+     },
+     {
+       "actual": "none",
+       "expected": "active-run test-replay-receipt",
+       "reason": "missing-receipt",
+       "task": 2,
+       "test": "tests/special.test.ts",
+       "testName": "handles 'code' spans",
+     },
+     {
+       "actual": "omitted",
+       "expected": "verdict block for active receipt",
+       "reason": "omitted active receipt for Task 1 (tests/special.test.ts :: accepts PASS | FAIL verdicts)",
+       "task": 1,
+       "test": "tests/special.test.ts",
+       "testName": "accepts PASS | FAIL verdicts",
+     },
+     {
+       "actual": "omitted",
+       "expected": "verdict block for active receipt",
+       "reason": "omitted active receipt for Task 2 (tests/special.test.ts :: handles `code` spans)",
+       "task": 2,
+       "test": "tests/special.test.ts",
+       "testName": "handles `code` spans",
+     },
+   ],
+   "repairable": true,
  }

 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts:2445:22
    2443|     );
    2444|     expect(res.code).toBe(0);
    2445|     expect(res.json).toMatchObject({ rejected: [], repairable: false }…
       |                      ^
    2446|     expect(res.json?.applied).toEqual(
    2447|       expect.arrayContaining([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.test.ts > test-proof (WS-2) > does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests
AssertionError: expected { Object (applied, rejected, ...) } to match object { rejected: [], repairable: false }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "rejected": [],
-   "repairable": false,
+   "rejected": [
+     {
+       "actual": "omitted",
+       "expected": "verdict block for active receipt",
+       "reason": "omitted active receipt for Task 1 (tests/a.test.ts :: case a)",
+       "task": 1,
+       "test": "tests/a.test.ts",
+       "testName": "case a",
+     },
+   ],
+   "repairable": true,
  }

 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts:2582:22
    2580|     );
    2581|     expect(res.code).toBe(0);
    2582|     expect(res.json).toMatchObject({ rejected: [], repairable: false }…
       |                      ^
    2583|     expect(res.json?.applied).toEqual([
    2584|       expect.objectContaining({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.test.ts > test-proof (WS-2) > safe-skips directory test paths as file-missing instead of crashing with EISDIR
Error: EISDIR: illegal operation on a directory, read
 ❯ Object.run .bkit/core/engine/commands/workflow/test-proof.ts:1387:39
    1385|         const abs = resolveContainedPath(top, u.test);
    1386|         const fileExists = abs !== null;
    1387|         const buf = abs !== null ? fs.readFileSync(abs) : Buffer.alloc…
       |                                       ^
    1388|         const text = fileExists ? buf.toString("utf-8") : "";
    1389|         const candidateBlob = fileExists ? gitBlobSha(buf) : "";
 ❯ runCommand .bkit/core/engine/commands/lib.ts:1017:29
 ❯ runReplay .bkit/core/engine/commands/workflow/test-proof.test.ts:42:22
 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts:2661:23

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 20 passed (24)
   Start at  04:08:39
   Duration  3.34s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ZHrWbf/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/test-identity.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/test-identity.test.ts

Found 0 warnings and 0 errors.
Finished in 73ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/test-identity.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/test-identity.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests | 1 failed) 34ms
   ❯ test-identity (4)
     ✓ extracts testBlock, computes blockHash, and classifies judgeRed/judgeGreen without importing tests.ts 2ms
     ✓ computes lineDiff and baselineDiff across edits and missing baselines 27ms
     ✓ rejects dangling leaf and parent symlinks in resolveContainedPath with allowMissing 1ms
     × rejects existing directory paths in resolveContainedPath with and without allowMissing 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/test-identity.test.ts > test-identity > rejects existing directory paths in resolveContainedPath with and without allowMissing
AssertionError: expected '/private/var/folders/td/lj74ml2d0jz3t…' to be null

- Expected:
null

+ Received:
"/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-contain-dir-3C8IyR/tests/subdir"

 ❯ .bkit/core/engine/commands/workflow/test-identity.test.ts:202:58
    200|         path.join(root, "tests", "subdir", "ok.test.ts"),
    201|       );
    202|       expect(resolveContainedPath(root, "tests/subdir")).toBeNull();
       |                                                          ^
    203|       expect(resolveContainedPath(root, "tests/subdir", { allowMissing…
    204|       expect(resolveContainedPath(root, "tests/dir-link")).toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  04:08:44
   Duration  186ms (tests 48%, setup 20%, import 16%, transform 14%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-4vfclo/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

Found 0 warnings and 0 errors.
Finished in 86ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > keeps an unreadable archived copy of a known Codex descendant in scope after close
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > A Codex rollout that cannot be read while listing makes the host's idle null
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when a subagent chat of a single-host run cannot be read
[bkit-telemetry] chat file agent-1.jsonl not read: EACCES: permission denied, open 'agent-1.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (147 tests | 1 failed) 2299ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 1ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 0ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 79ms
     ✓ counts deleted lines into changed 91ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 158ms
     ✓ is null when first is not an ancestor of last, or either is missing 94ms
     ✓ is all zero for an empty range 42ms
   ✓ runStatusRows / stepsBlock / ciList (14)
     ✓ takes the workflow's rows from its start on, in time order 0ms
     ✓ leaves out engine-action rows (they carry no workflow) 1ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 0ms
     ✓ leaves a run's step minutes unchanged when journal rows land between step rows 0ms
     ✓ leaves a run's step minutes unchanged when a run-commits row lands between step rows 0ms
     ✓ starts a step clock at the previous step row, not at an invocation row 0ms
     ✓ starts a step clock at the previous step row, not at a ci-handoff row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-rejected row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-candidate row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-succeeded row 0ms
     ✓ is empty when the run has only its start row 0ms
     ✓ lists every close step's CI dispatch, in order, with outcome as status 0ms
     ✓ stepsBlock skips auto-decision rows in step minutes 0ms
     ✓ stepsBlock skips compaction-advice moment rows 0ms
   ✓ planBlock (6)
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 2ms
     ✓ planBlock reports converted when a convert row exists 1ms
     ✓ planBlock reads groups from the plan 1ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 1ms
     ✓ planTasks counts tasks per group 0ms
     ✓ is undefined when the feature has no plan file 1ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 1ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 0ms
     ✓ carries the latest challenge size gate on the challenge block 0ms
     ✓ counts challenge findings from appended tasks 0ms
     ✓ counts findings once the merge ran; empty without the build's steps 1ms
   ✓ restateOutcome (5)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 32ms
     ✓ ending is close-failed when the dispatch is unresolved 26ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 14ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 42ms
     ✓ restateOutcome ignores failed outcome rows sharing parentSha with a closed run 25ms
   ✓ agentContextBlock (47)
     ✓ per agent type: the largest context of any of its subagents and how many ran 3ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 2ms
     ✓ context block counts calls by their own time across the run's chats 3ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 0ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 1ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 3ms
     ✓ undefined, never a throw, when a folder cannot be read 2ms
     ✓ the block passes outcome-row validation 1ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 0ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 4ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 2ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 5ms
     ✓ agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type 2ms
     ✓ agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host 5ms
     ✓ agentContextBlock for a Claude Code-only run opens no Antigravity conversation database 3ms
     ✓ agentContextBlock reads opencode session peaks using input plus cacheRead only and counts advised, unadvised, and unreadable per chat fingerprint 4ms
     ✓ agentContextBlock evaluates per-fingerprint peaks across multiple antigravity chats and dual-counts a recovered unreadable chat 2ms
     ✓ agentContextBlock emits context with sizeUnreadable on unreadable or tokenless recommend-once chats while preserving cross-host fallback 3ms
     ✓ agentContextBlock emits recommend-once counts when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset and omits them when set 1ms
     ✓ agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent 3ms
     ✓ agentContextBlock classifies an Antigravity db chat with tokenless gen_metadata as sizeUnreadable instead of peak 0 3ms
     ✓ agentContextBlock preserves unreadable recommend-once fallback block when closing Claude Code chat has no subagents 1ms
     ✓ agentContextBlock lists compaction-advice sessions omitted from chats and counts recovered mid-step crossings 3ms
     ✓ agentContextBlock records OpenCode subagent peaks by agent type beside the orchestrator across the run's named chats 8ms
     ✓ agentContextBlock records Antigravity subagent peaks by agent type beside the orchestrator across the run's named chats 18ms
     ✓ agentContextBlock counts only the in-run calls of an OpenCode subagent that began before the run 4ms
     ✓ agentContextBlock counts only the in-run calls of an Antigravity subagent that began before the run 7ms
     ✓ agentContextBlock prefers a later host's unreadable-only block over an orchestrator-only Claude Code fallback 3ms
     ✓ agentContextBlock files a subagent with no agent name or an unsafe one under unknown on Claude Code and OpenCode 6ms
     ✓ agentContextBlock logs once per host for subagent chats whose model calls carry no time 9ms
     ✓ agentContextBlock files a named OpenCode fork's other children as subagents and leaves its unnamed root out 4ms
     ✓ agentContextBlock keeps a primary OpenCode block whose only in-run calls are a subagent's 4ms
     ✓ agentContextBlock records the Claude Code orchestrator peak from the main chat's calls inside the run beside its subagents 2ms
     ✓ agentContextBlock falls back from a Claude Code block holding only orchestrator and keeps it when no other host gives a block 3ms
     ✓ context block counts calls by their own time across the run's Codex chats 2ms
     ✓ agentContextBlock falls back to a Codex chat the run's session rows name when the closing Claude Code chat has no subagent calls 2ms
     ✓ agentContextBlock reads the Codex store only for a run whose session rows name Codex 2ms
     ✓ agentContextBlock tests point CODEX_HOME at a temporary folder 0ms
     ✓ agentContextBlock leaves out the subagents of an unnamed sibling of the run's named child chat 7ms
     ✓ modelsBlock records a run worked in a named child chat with that chat as main and leaves out its unnamed root and siblings 6ms
     ✓ agentContextBlock files a subagent named orchestrator under unknown, apart from the orchestrator chats 5ms
     ✓ agentContextBlock counts a subagent named after an Object.prototype property without polluting built-ins 7ms
     ✓ agentContextBlock files a Codex subagent named orchestrator under unknown 2ms
     ✓ agentContextBlock files Antigravity subagents named orchestrator or after an Object.prototype property under unknown without polluting built-ins 11ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID 0ms
   ✓ contextSource (3)
     ✓ names the closing chat only for the host hostChat names 0ms
     ✓ drops a Claude Code chat id inherited by a Codex chat 0ms
     ✓ contextSource populates opencodeSessionId only for opencode hostChat and sets overrideSet only when override env is non-empty 0ms
   ✓ antigravityTranscripts (2)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and names a folder only when ANTIGRAVITY_APP_DATA_DIR is set 0ms
     ✓ agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset 1ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 836ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 326ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 1ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 2ms
   ✓ hostChat — host detection (11)
     ✓ a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored 0ms
     ✓ a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id 0ms
     ✓ each host's chat id comes from its own variable 0ms
     ✓ one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk 0ms
     ✓ a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record 0ms
     ✓ a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists 0ms
     ✓ no hook record, no host program and no variable gives platform unknown 0ms
     ✓ a hook record confirms only the chat-id variable of the host and id it names 2ms
     ✓ readHostHooks reads no record from a state dir other users can write, or one reached through a symbolic link 1ms
     ✓ readHostHooks skips a record file that is a symbolic link and still reads the others 1ms
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 128ms
   ✓ modelsBlock (16)
     ✓ modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read 3ms
     ✓ a chat found only by repo, issue and time is marked matched 23ms
     ✓ a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build 17ms
     ✓ a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not 3ms
     ✓ modelsBlock records no agent name from a Task call that is not a plain agent identifier or names no installed agent file, and logs each one dropped without its value 2ms
     ✓ Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty 15ms
     ✓ modelsBlock leaves out a packed Antigravity call timed outside the run 5ms
     ✓ an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort 2ms
     ✓ a Cursor subagent transcript last written before the run gets no subagent entry 3ms
     ✓ a Claude Code run's models block copies no other host's chat database 2ms
     ✓ a run naming no host copies no host's chat database at close 2ms
     ✓ a run naming no host still reports its Codex chat as matched at close 21ms
     ✓ build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS 1ms
     ✓ build challenge verdict in run-facts folds unsettled round-1 HIGH finding when round 2 finishes PASS with empty findings 0ms
     ✓ buildBlock uses only the latest step-done attempt per round so a superseded null snapshot does not floor build challenge verdict 0ms
     ✓ buildBlock respects owner-accepted challenge findings when computing floored build.challenge.verdict 2ms
   ✓ buildBlock without strategy on gapsRemediate (1)
     ✓ buildBlock omits strategy from gapsRemediate entries 0ms
   ❯ five-way time split helpers in run-facts (24)
     ✓ reads Claude main and subagent chat timestamps for idle and records null on other hosts 2ms
     ✓ Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator 2ms
     ✓ ignores unreadable Codex rollouts outside the run window unless the run names them 4ms
     ✓ keeps an unreadable archived copy of a known Codex descendant in scope after close 2ms
     ✓ A Codex rollout that cannot be read while listing makes the host's idle null 1ms
     ✓ Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator 1ms
     ✓ No records, < 2 timestamps and unreadable chats return null (never 0) 2ms
     ✓ Antigravity conversation record times feed the idle calculator through AntigravityTranscripts 1ms
     ✓ chatTimestamps leaves out the times of an unnamed root and sibling worker chats 5ms
     ✓ chatTimestamps returns null for a run that also ran on Cursor 1ms
     ✓ chatTimestamps returns null when the closing chat is on Cursor 1ms
     ✓ populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied 1ms
     ✓ testsLockBlock prefers test-span rows over test-run rows to avoid double-counting and falls back to test-run when absent 0ms
     ✓ stepsBlock produces validate-clean total.split across many short steps without rounding drift 0ms
     ✓ chatTimestamps returns null when a subagent chat of a single-host run cannot be read 1ms
     ✓ chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps 1ms
     ✓ testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes 0ms
     ✓ stepsBlock isolates Object.prototype from __proto__ and constructor step names 0ms
     ✓ timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps 0ms
     ✓ computes outcome.build.testProof counters from test-replay-receipt and test-proof rows 0ms
     ✓ counts verdictOwnerRequired, reviewerErrors, and hashDriftRefusals from test-proof-apply rows 0ms
     ✓ counts load-high tests-replay test-span waitMinutes and giveUps in outcome.testsLock 0ms
     ✓ counts ownerWaivers from real decision-answer rows referencing Question UNPROVEN decision files 1ms
     × resets stale ownerRequired after clean retry, preserves it across malformed retries, and folds superseded test-proof rows by test key 91ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > resets stale ownerRequired after clean retry, preserves it across malformed retries, and folds superseded test-proof rows by test key
AssertionError: expected { unprovenInput: 1, …(11) } to match object { verdictOwnerRequired: 1, …(1) }
(10 matching properties omitted from actual)

- Expected
+ Received

  {
    "reviewerErrors": 1,
-   "verdictOwnerRequired": 1,
+   "verdictOwnerRequired": 0,
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:5958:72
    5956|       fs.writeFileSync(verdictPath, "Verdict: PASS\nmissing verdict en…
    5957|       expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
    5958|       expect(buildBlock(readStatusRows(statusPath), [], []).testProof)…
       |                                                                        ^
    5959|         verdictOwnerRequired: 1,
    5960|         reviewerErrors: 1,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 146 passed (147)
   Start at  04:08:44
   Duration  2.53s (tests 95%, import 2%, transform 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-jY4DSV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
