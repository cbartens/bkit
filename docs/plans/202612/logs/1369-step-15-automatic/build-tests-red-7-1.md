Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL" | red | failure: expected { applied: [ …(2) ], …(2) } to match object { applied: [], repairable: false } (1 matching property omitted from actual) |
| 20 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows" | red | failure: expected 'Token ghp_1234567890abcdef1234567890a…' not to contain 'ghp_1234567890abcdef1234567890abcdef1…' |
| 21 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing" | red | failure: expected { status: 'skipped', …(1) } to match object { status: 'red', redState: 'red' } (1 matching property omitted from actual) |
| 22 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "preserves sibling file replay results when another file in the same preFixSha batch times out" | red | failure: expected false to be true // Object.is equality |
| 23 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "counts ownerWaivers from real decision-answer rows referencing Question UNPROVEN decision files" | red | failure: expected { unprovenInput: 1, …(11) } to match object { ownerWaivers: 1 } (12 matching properties omitted from actual) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/test-proof.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/test-proof.test.ts

Found 0 warnings and 0 errors.
Finished in 134ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/test-proof.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/test-proof.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts (18 tests | 3 failed) 4605ms
   ❯ test-proof (WS-2) (18)
     ✓ resolves takeover chain back to originating task pre-renumbering groupStartSha 300ms
     ✓ classifies shared-stack and all closed ReplaySkipReason skips with [bkit-tests] diagnostics 1ms
     ✓ enforces mechanical floor rejecting red-not-loaded, missing, no-report, lint, and vacuous 1ms
     ✓ seals scrubbed bounded evidence packet with single untrusted fence and short-circuits on live proof 170ms
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1676ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 82ms
     ✓ fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift 71ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 69ms
     ✓ emits [bkit-tests] diagnostics and tool-failure friction on malformed reviewer output without aborting Step 15 102ms
     ✓ skips taken-over, honoured TEST EXCEPTION, and block-null newestBlob tests in unproven folding 157ms
     ✓ writes schema-valid friction rows and records test-proof-apply counters for OWNER_REQUIRED, reviewer errors, and hash drift 111ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 215ms
     ✓ seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING 73ms
     ✓ safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start 138ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 187ms
     × refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL 129ms
     × scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows 119ms
     × does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 999ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.test.ts > test-proof (WS-2) > refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL
AssertionError: expected { applied: [ …(2) ], …(2) } to match object { applied: [], repairable: false }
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
+       "test": "tests/apply.test.ts",
+       "testName": "replay case",
+     },
+     {
+       "outcome": "history-equivalent",
+       "proofId": "c4497e8b4c236b07",
+       "task": 1,
+       "test": "tests/apply.test.ts",
+       "testName": "history case",
+     },
+   ],
    "repairable": false,
  }

 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts:1791:22
    1789|     );
    1790|     expect(res.code).toBe(0);
    1791|     expect(res.json).toMatchObject({ applied: [], repairable: false });
       |                      ^
    1792|     const rejected = res.json?.rejected as Array<Record<string, unknow…
    1793|     expect(rejected.some((r) => String(r.reason).includes("Verdict: FA…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.test.ts > test-proof (WS-2) > scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows
AssertionError: expected 'Token ghp_1234567890abcdef1234567890a…' not to contain 'ghp_1234567890abcdef1234567890abcdef1…'

Expected: "ghp_1234567890abcdef1234567890abcdef1234"
Received: "Token ghp_1234567890abcdef1234567890abcdef1234 at /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-proof-GrZ06N/tests/scrub.test.ts aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"

 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts:1879:36
    1877|
    1878|     const reviewer = proofs[0]?.reviewer as { assertion: string; ratio…
    1879|     expect(reviewer.assertion).not.toContain(rawToken);
       |                                    ^
    1880|     expect(reviewer.assertion).not.toContain(root);
    1881|     expect(reviewer.assertion).toContain("<redacted>");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/test-proof.test.ts > test-proof (WS-2) > does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing
AssertionError: expected { status: 'skipped', …(1) } to match object { status: 'red', redState: 'red' }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "redState": "red",
-   "status": "red",
+   "status": "skipped",
  }

 ❯ .bkit/core/engine/commands/workflow/test-proof.test.ts:2065:33
    2063|
    2064|     const unitReceipt = receipts.find((r) => r.task === 5);
    2065|     expect(unitReceipt?.replay).toMatchObject({
       |                                 ^
    2066|       status: "red",
    2067|       redState: "red",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 15 passed (18)
   Start at  02:52:27
   Duration  5.13s (tests 96%, import 2%, transform 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-0xA1dN/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.test.ts

Found 0 warnings and 0 errors.
Finished in 156ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts (26 tests | 1 failed) 21629ms
   ✓ baseVerdict (6)
     ✓ all when every failing case also fails at base 2ms
     ✓ some with the base-red and branch counts 0ms
     ✓ none when each case passes, is absent, or its file is absent at base 0ms
     ✓ unknown with a reason when no case is base-red and one is undetermined 0ms
     ✓ some with an undetermined case names it in the reason 0ms
     ✓ unknown when a red gate has no failing case 0ms
   ✓ caseFile (3)
     ✓ resolves from file, then a classname path, then one matching tracked basename 0ms
     ✓ a classname matching two tracked basenames leaves the case undetermined 0ms
     ✓ an untracked or outside-repo file attribute leaves the case undetermined 0ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 4653ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3296ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1816ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 775ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 786ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 596ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1783ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 706ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 716ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1814ms
   ❯ proveAtParent shared detached-worktree runner (7)
     ✓ runs isolated pre-fix replay with safeRelative candidate overlay and dropLandTree cleanup 571ms
     ✓ filters build-output directories from worktreeCopy and logs replay copy filtered 741ms
     ✓ sweeps dead-PID bkit-replay temp directories scoped to this repo before checkout 71ms
     ✓ records tests-replay test-span including load-high contention waitMs 1447ms
     ✓ refuses symlinked candidate overlay source escaping the checkout in proveAtParent 624ms
     ✓ refuses dangling symlink overlay destination escaping the worktree in proveAtParent 444ms
     × preserves sibling file replay results when another file in the same preFixSha batch times out 784ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > proveAtParent shared detached-worktree runner > preserves sibling file replay results when another file in the same preFixSha batch times out
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:1511:23
    1509|     });
    1510|
    1511|     expect(result.ok).toBe(true);
       |                       ^
    1512|     expect(result.files.get("tests/slow.test.ts")?.timedOut).toBe(true…
    1513|     const fast = result.files.get("tests/fast.test.ts");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
   Start at  02:52:33
   Duration  22.11s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-bxgwpc/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

Found 0 warnings and 0 errors.
Finished in 212ms on 1 file with 5 rules using 10 threads.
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

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (146 tests | 1 failed) 4711ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 2ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 1ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 159ms
     ✓ counts deleted lines into changed 178ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 294ms
     ✓ is null when first is not an ancestor of last, or either is missing 179ms
     ✓ is all zero for an empty range 88ms
   ✓ runStatusRows / stepsBlock / ciList (14)
     ✓ takes the workflow's rows from its start on, in time order 0ms
     ✓ leaves out engine-action rows (they carry no workflow) 1ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 1ms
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
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 4ms
     ✓ planBlock reports converted when a convert row exists 2ms
     ✓ planBlock reads groups from the plan 2ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 2ms
     ✓ planTasks counts tasks per group 0ms
     ✓ is undefined when the feature has no plan file 1ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 2ms
     ✓ buildBlock keys verify attempts by group 1ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 1ms
     ✓ carries the latest challenge size gate on the challenge block 1ms
     ✓ counts challenge findings from appended tasks 1ms
     ✓ counts findings once the merge ran; empty without the build's steps 1ms
   ✓ restateOutcome (5)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 54ms
     ✓ ending is close-failed when the dispatch is unresolved 39ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 22ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 62ms
     ✓ restateOutcome ignores failed outcome rows sharing parentSha with a closed run 42ms
   ✓ agentContextBlock (47)
     ✓ per agent type: the largest context of any of its subagents and how many ran 6ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 3ms
     ✓ context block counts calls by their own time across the run's chats 5ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 1ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 1ms
     ✓ stepsBlock times a gate step across its test-run rows 1ms
     ✓ a subagent without a meta file counts as `unknown` 3ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 6ms
     ✓ undefined, never a throw, when a folder cannot be read 4ms
     ✓ the block passes outcome-row validation 2ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 1ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 9ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 4ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 11ms
     ✓ agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type 4ms
     ✓ agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host 12ms
     ✓ agentContextBlock for a Claude Code-only run opens no Antigravity conversation database 5ms
     ✓ agentContextBlock reads opencode session peaks using input plus cacheRead only and counts advised, unadvised, and unreadable per chat fingerprint 7ms
     ✓ agentContextBlock evaluates per-fingerprint peaks across multiple antigravity chats and dual-counts a recovered unreadable chat 4ms
     ✓ agentContextBlock emits context with sizeUnreadable on unreadable or tokenless recommend-once chats while preserving cross-host fallback 7ms
     ✓ agentContextBlock emits recommend-once counts when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset and omits them when set 3ms
     ✓ agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent 6ms
     ✓ agentContextBlock classifies an Antigravity db chat with tokenless gen_metadata as sizeUnreadable instead of peak 0 8ms
     ✓ agentContextBlock preserves unreadable recommend-once fallback block when closing Claude Code chat has no subagents 3ms
     ✓ agentContextBlock lists compaction-advice sessions omitted from chats and counts recovered mid-step crossings 6ms
     ✓ agentContextBlock records OpenCode subagent peaks by agent type beside the orchestrator across the run's named chats 15ms
     ✓ agentContextBlock records Antigravity subagent peaks by agent type beside the orchestrator across the run's named chats 41ms
     ✓ agentContextBlock counts only the in-run calls of an OpenCode subagent that began before the run 7ms
     ✓ agentContextBlock counts only the in-run calls of an Antigravity subagent that began before the run 13ms
     ✓ agentContextBlock prefers a later host's unreadable-only block over an orchestrator-only Claude Code fallback 5ms
     ✓ agentContextBlock files a subagent with no agent name or an unsafe one under unknown on Claude Code and OpenCode 14ms
     ✓ agentContextBlock logs once per host for subagent chats whose model calls carry no time 21ms
     ✓ agentContextBlock files a named OpenCode fork's other children as subagents and leaves its unnamed root out 8ms
     ✓ agentContextBlock keeps a primary OpenCode block whose only in-run calls are a subagent's 8ms
     ✓ agentContextBlock records the Claude Code orchestrator peak from the main chat's calls inside the run beside its subagents 4ms
     ✓ agentContextBlock falls back from a Claude Code block holding only orchestrator and keeps it when no other host gives a block 8ms
     ✓ context block counts calls by their own time across the run's Codex chats 5ms
     ✓ agentContextBlock falls back to a Codex chat the run's session rows name when the closing Claude Code chat has no subagent calls 5ms
     ✓ agentContextBlock reads the Codex store only for a run whose session rows name Codex 5ms
     ✓ agentContextBlock tests point CODEX_HOME at a temporary folder 1ms
     ✓ agentContextBlock leaves out the subagents of an unnamed sibling of the run's named child chat 16ms
     ✓ modelsBlock records a run worked in a named child chat with that chat as main and leaves out its unnamed root and siblings 14ms
     ✓ agentContextBlock files a subagent named orchestrator under unknown, apart from the orchestrator chats 14ms
     ✓ agentContextBlock counts a subagent named after an Object.prototype property without polluting built-ins 17ms
     ✓ agentContextBlock files a Codex subagent named orchestrator under unknown 3ms
     ✓ agentContextBlock files Antigravity subagents named orchestrator or after an Object.prototype property under unknown without polluting built-ins 25ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID 0ms
   ✓ contextSource (3)
     ✓ names the closing chat only for the host hostChat names 0ms
     ✓ drops a Claude Code chat id inherited by a Codex chat 0ms
     ✓ contextSource populates opencodeSessionId only for opencode hostChat and sets overrideSet only when override env is non-empty 0ms
   ✓ antigravityTranscripts (2)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and names a folder only when ANTIGRAVITY_APP_DATA_DIR is set 0ms
     ✓ agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset 3ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 1878ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 714ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 2ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 3ms
   ✓ hostChat — host detection (11)
     ✓ a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored 0ms
     ✓ a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id 0ms
     ✓ each host's chat id comes from its own variable 0ms
     ✓ one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk 0ms
     ✓ a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record 0ms
     ✓ a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists 0ms
     ✓ no hook record, no host program and no variable gives platform unknown 0ms
     ✓ a hook record confirms only the chat-id variable of the host and id it names 4ms
     ✓ readHostHooks reads no record from a state dir other users can write, or one reached through a symbolic link 3ms
     ✓ readHostHooks skips a record file that is a symbolic link and still reads the others 2ms
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 298ms
   ✓ modelsBlock (16)
     ✓ modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read 6ms
     ✓ a chat found only by repo, issue and time is marked matched 51ms
     ✓ a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build 41ms
     ✓ a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not 6ms
     ✓ modelsBlock records no agent name from a Task call that is not a plain agent identifier or names no installed agent file, and logs each one dropped without its value 5ms
     ✓ Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty 33ms
     ✓ modelsBlock leaves out a packed Antigravity call timed outside the run 11ms
     ✓ an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort 4ms
     ✓ a Cursor subagent transcript last written before the run gets no subagent entry 6ms
     ✓ a Claude Code run's models block copies no other host's chat database 5ms
     ✓ a run naming no host copies no host's chat database at close 3ms
     ✓ a run naming no host still reports its Codex chat as matched at close 44ms
     ✓ build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS 1ms
     ✓ build challenge verdict in run-facts folds unsettled round-1 HIGH finding when round 2 finishes PASS with empty findings 0ms
     ✓ buildBlock uses only the latest step-done attempt per round so a superseded null snapshot does not floor build challenge verdict 0ms
     ✓ buildBlock respects owner-accepted challenge findings when computing floored build.challenge.verdict 4ms
   ✓ buildBlock without strategy on gapsRemediate (1)
     ✓ buildBlock omits strategy from gapsRemediate entries 0ms
   ❯ five-way time split helpers in run-facts (23)
     ✓ reads Claude main and subagent chat timestamps for idle and records null on other hosts 4ms
     ✓ Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator 4ms
     ✓ ignores unreadable Codex rollouts outside the run window unless the run names them 12ms
     ✓ keeps an unreadable archived copy of a known Codex descendant in scope after close 3ms
     ✓ A Codex rollout that cannot be read while listing makes the host's idle null 3ms
     ✓ Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator 1ms
     ✓ No records, < 2 timestamps and unreadable chats return null (never 0) 4ms
     ✓ Antigravity conversation record times feed the idle calculator through AntigravityTranscripts 2ms
     ✓ chatTimestamps leaves out the times of an unnamed root and sibling worker chats 11ms
     ✓ chatTimestamps returns null for a run that also ran on Cursor 2ms
     ✓ chatTimestamps returns null when the closing chat is on Cursor 2ms
     ✓ populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied 1ms
     ✓ testsLockBlock prefers test-span rows over test-run rows to avoid double-counting and falls back to test-run when absent 0ms
     ✓ stepsBlock produces validate-clean total.split across many short steps without rounding drift 1ms
     ✓ chatTimestamps returns null when a subagent chat of a single-host run cannot be read 2ms
     ✓ chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps 4ms
     ✓ testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes 0ms
     ✓ stepsBlock isolates Object.prototype from __proto__ and constructor step names 0ms
     ✓ timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps 0ms
     ✓ computes outcome.build.testProof counters from test-replay-receipt and test-proof rows 0ms
     ✓ counts verdictOwnerRequired, reviewerErrors, and hashDriftRefusals from test-proof-apply rows 0ms
     ✓ counts load-high tests-replay test-span waitMinutes and giveUps in outcome.testsLock 0ms
     × counts ownerWaivers from real decision-answer rows referencing Question UNPROVEN decision files 10ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > counts ownerWaivers from real decision-answer rows referencing Question UNPROVEN decision files
AssertionError: expected { unprovenInput: 1, …(11) } to match object { ownerWaivers: 1 }
(12 matching properties omitted from actual)

- Expected
+ Received

  {
-   "ownerWaivers": 1,
+   "ownerWaivers": 0,
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:5848:29
    5846|
    5847|     const block = buildBlock(rows, [], [], decisionDir);
    5848|     expect(block.testProof).toMatchObject({
       |                             ^
    5849|       ownerWaivers: 1,
    5850|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 145 passed (146)
   Start at  02:52:57
   Duration  5.22s (tests 95%, import 3%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-WWbCvo/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
