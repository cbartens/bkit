Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/1122-support-antigravity-jsonl-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls" | red | failure: expected undefined to deeply equal { host: 'antigravity', …(1) } |
| 5 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars" | red | failure: expected { moduleEnv: { …(5) }, …(1) } to deeply equal { moduleEnv: { …(5) }, …(1) } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1122-support-antigravity-jsonl
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

Found 0 warnings and 0 errors.
Finished in 267ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1122-support-antigravity-jsonl
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1122-support-antigravity-jsonl

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (54 tests | 2 failed) 3387ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 3ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 1ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 217ms
     ✓ counts deleted lines into changed 330ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 378ms
     ✓ is null when first is not an ancestor of last, or either is missing 276ms
     ✓ is all zero for an empty range 104ms
   ✓ runStatusRows / stepsBlock / ciList (12)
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
   ✓ planBlock (6)
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 4ms
     ✓ planBlock reports converted when a convert row exists 2ms
     ✓ planBlock reads groups from the plan 2ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 3ms
     ✓ planTasks counts tasks per group 0ms
     ✓ is undefined when the feature has no plan file 2ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 2ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 1ms
     ✓ carries the latest challenge size gate on the challenge block 1ms
     ✓ counts challenge findings from appended tasks 1ms
     ✓ counts findings once the merge ran; empty without the build's steps 1ms
   ✓ restateOutcome (3)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 65ms
     ✓ ending is close-failed when the dispatch is unresolved 55ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 38ms
   ❯ agentContextBlock (15)
     ✓ per agent type: the largest context of any of its subagents and how many ran 7ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 7ms
     ✓ context block counts calls by their own time across the run's chats 6ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 0ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 3ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 6ms
     ✓ undefined, never a throw, when a folder cannot be read 5ms
     ✓ the block passes outcome-row validation 3ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 0ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 6ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 3ms
     × agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 13ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID and the dir from CLAUDE_CONFIG_DIR 0ms
   ✓ antigravityTranscripts (1)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and falls back to ~/.gemini/antigravity 0ms
   ❯ vitest.setup.ts host session isolation (1)
     × vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 1829ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 1ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls
AssertionError: expected undefined to deeply equal { host: 'antigravity', …(1) }

- Expected:
{
  "byAgent": {
    "orchestrator": {
      "peak": 15000,
      "runs": 1,
    },
  },
  "host": "antigravity",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1078:7
    1076|         [chatFingerprint("antigravity", AGY_CHAT)],
    1077|       ),
    1078|     ).toEqual({
       |       ^
    1079|       host: "antigravity",
    1080|       byAgent: { orchestrator: { peak: 15_000, runs: 1 } },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > vitest.setup.ts host session isolation > vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars
AssertionError: expected { moduleEnv: { …(5) }, …(1) } to deeply equal { moduleEnv: { …(5) }, …(1) }

- Expected
+ Received

  {
    "moduleEnv": {
-     "ANTIGRAVITY_APP_DATA_DIR": null,
-     "ANTIGRAVITY_CONVERSATION_ID": null,
+     "ANTIGRAVITY_APP_DATA_DIR": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-run-facts-i7HwF5/live-antigravity",
+     "ANTIGRAVITY_CONVERSATION_ID": "agy-live-conversation-456",
      "CLAUDE_CODE_SESSION_ID": null,
      "CLAUDE_CONFIG_DIR": null,
-     "hostChat": null,
+     "hostChat": {
+       "id": "agy-live-conversation-456",
+       "platform": "antigravity",
+     },
    },
    "testEnv": {
-     "ANTIGRAVITY_APP_DATA_DIR": null,
-     "ANTIGRAVITY_CONVERSATION_ID": null,
+     "ANTIGRAVITY_APP_DATA_DIR": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-run-facts-i7HwF5/live-antigravity",
+     "ANTIGRAVITY_CONVERSATION_ID": "agy-live-conversation-456",
      "CLAUDE_CODE_SESSION_ID": null,
      "CLAUDE_CONFIG_DIR": null,
-     "hostChat": null,
+     "hostChat": {
+       "id": "agy-live-conversation-456",
+       "platform": "antigravity",
+     },
    },
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1264:64
    1262|       hostChat: null,
    1263|     };
    1264|     expect(JSON.parse(fs.readFileSync(observedFile, "utf-8"))).toEqual…
       |                                                                ^
    1265|       moduleEnv: stripped,
    1266|       testEnv: stripped,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 52 passed (54)
   Start at  03:17:58
   Duration  3.93s (tests 90%, import 5%, transform 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-eB39L6/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
