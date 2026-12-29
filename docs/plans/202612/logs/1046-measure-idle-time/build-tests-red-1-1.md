Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1046-measure-idle-time-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator" | red | failure: chatTimestamps is not a function |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator" | red | failure: chatTimestamps is not a function |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "No records, < 2 timestamps and unreadable chats return null (never 0)" | red | failure: chatTimestamps is not a function |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "Antigravity conversation record times feed the idle calculator through AntigravityTranscripts" | red | failure: chatTimestamps is not a function |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise" | red | failure: expected { start: 1577836800000, …(4) } to match object { split: { idle: Any<Number> } } (8 matching properties omitted from actual) |
| 3 | `.bkit/core/engine/commands/analysis.test.ts` "computeBuildTimeSplit counts measured idle runs per host and overall" | red | failure: expected undefined to deeply equal { codex: { runs: 3, …(1) }, …(3) } |
| 3 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown shows measured idle counts per host and overall" | red | failure: expected 'Idle measured on 2 of 3 split build r…' to match /codex[^0-9]*2 of 2/ |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (135 tests | 6 failed) 5022ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 2ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 1ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 219ms
     ✓ counts deleted lines into changed 265ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 449ms
     ✓ is null when first is not an ancestor of last, or either is missing 273ms
     ✓ is all zero for an empty range 120ms
   ✓ runStatusRows / stepsBlock / ciList (14)
     ✓ takes the workflow's rows from its start on, in time order 1ms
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
     ✓ planBlock reports converted when a convert row exists 3ms
     ✓ planBlock reads groups from the plan 6ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 3ms
     ✓ planTasks counts tasks per group 0ms
     ✓ is undefined when the feature has no plan file 3ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 1ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 1ms
     ✓ carries the latest challenge size gate on the challenge block 1ms
     ✓ counts challenge findings from appended tasks 1ms
     ✓ counts findings once the merge ran; empty without the build's steps 2ms
   ✓ restateOutcome (5)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 63ms
     ✓ ending is close-failed when the dispatch is unresolved 63ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 36ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 101ms
     ✓ restateOutcome ignores failed outcome rows sharing parentSha with a closed run 56ms
   ✓ agentContextBlock (47)
     ✓ per agent type: the largest context of any of its subagents and how many ran 7ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 5ms
     ✓ context block counts calls by their own time across the run's chats 5ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 1ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 3ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 5ms
     ✓ undefined, never a throw, when a folder cannot be read 5ms
     ✓ the block passes outcome-row validation 4ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 1ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 9ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 5ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 15ms
     ✓ agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type 5ms
     ✓ agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host 11ms
     ✓ agentContextBlock for a Claude Code-only run opens no Antigravity conversation database 6ms
     ✓ agentContextBlock reads opencode session peaks using input plus cacheRead only and counts advised, unadvised, and unreadable per chat fingerprint 10ms
     ✓ agentContextBlock evaluates per-fingerprint peaks across multiple antigravity chats and dual-counts a recovered unreadable chat 4ms
     ✓ agentContextBlock emits context with sizeUnreadable on unreadable or tokenless recommend-once chats while preserving cross-host fallback 6ms
     ✓ agentContextBlock emits recommend-once counts when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset and omits them when set 3ms
     ✓ agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent 6ms
     ✓ agentContextBlock classifies an Antigravity db chat with tokenless gen_metadata as sizeUnreadable instead of peak 0 8ms
     ✓ agentContextBlock preserves unreadable recommend-once fallback block when closing Claude Code chat has no subagents 4ms
     ✓ agentContextBlock lists compaction-advice sessions omitted from chats and counts recovered mid-step crossings 7ms
     ✓ agentContextBlock records OpenCode subagent peaks by agent type beside the orchestrator across the run's named chats 17ms
     ✓ agentContextBlock records Antigravity subagent peaks by agent type beside the orchestrator across the run's named chats 42ms
     ✓ agentContextBlock counts only the in-run calls of an OpenCode subagent that began before the run 7ms
     ✓ agentContextBlock counts only the in-run calls of an Antigravity subagent that began before the run 15ms
     ✓ agentContextBlock prefers a later host's unreadable-only block over an orchestrator-only Claude Code fallback 6ms
     ✓ agentContextBlock files a subagent with no agent name or an unsafe one under unknown on Claude Code and OpenCode 24ms
     ✓ agentContextBlock logs once per host for subagent chats whose model calls carry no time 21ms
     ✓ agentContextBlock files a named OpenCode fork's other children as subagents and leaves its unnamed root out 8ms
     ✓ agentContextBlock keeps a primary OpenCode block whose only in-run calls are a subagent's 9ms
     ✓ agentContextBlock records the Claude Code orchestrator peak from the main chat's calls inside the run beside its subagents 4ms
     ✓ agentContextBlock falls back from a Claude Code block holding only orchestrator and keeps it when no other host gives a block 9ms
     ✓ context block counts calls by their own time across the run's Codex chats 8ms
     ✓ agentContextBlock falls back to a Codex chat the run's session rows name when the closing Claude Code chat has no subagent calls 5ms
     ✓ agentContextBlock reads the Codex store only for a run whose session rows name Codex 5ms
     ✓ agentContextBlock tests point CODEX_HOME at a temporary folder 1ms
     ✓ agentContextBlock leaves out the subagents of an unnamed sibling of the run's named child chat 17ms
     ✓ modelsBlock records a run worked in a named child chat with that chat as main and leaves out its unnamed root and siblings 14ms
     ✓ agentContextBlock files a subagent named orchestrator under unknown, apart from the orchestrator chats 10ms
     ✓ agentContextBlock counts a subagent named after an Object.prototype property without polluting built-ins 11ms
     ✓ agentContextBlock files a Codex subagent named orchestrator under unknown 3ms
     ✓ agentContextBlock files Antigravity subagents named orchestrator or after an Object.prototype property under unknown without polluting built-ins 35ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID 0ms
   ✓ contextSource (3)
     ✓ names the closing chat only for the host hostChat names 0ms
     ✓ drops a Claude Code chat id inherited by a Codex chat 0ms
     ✓ contextSource populates opencodeSessionId only for opencode hostChat and sets overrideSet only when override env is non-empty 0ms
   ✓ antigravityTranscripts (2)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and names a folder only when ANTIGRAVITY_APP_DATA_DIR is set 0ms
     ✓ agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset 4ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 1763ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 565ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 1ms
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
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 306ms
   ✓ modelsBlock (16)
     ✓ modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read 7ms
     ✓ a chat found only by repo, issue and time is marked matched 59ms
     ✓ a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build 47ms
     ✓ a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not 7ms
     ✓ modelsBlock records no agent name from a Task call that is not a plain agent identifier or names no installed agent file, and logs each one dropped without its value 5ms
     ✓ Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty 39ms
     ✓ modelsBlock leaves out a packed Antigravity call timed outside the run 12ms
     ✓ an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort 5ms
     ✓ a Cursor subagent transcript last written before the run gets no subagent entry 6ms
     ✓ a Claude Code run's models block copies no other host's chat database 5ms
     ✓ a run naming no host copies no host's chat database at close 4ms
     ✓ a run naming no host still reports its Codex chat as matched at close 57ms
     ✓ build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS 1ms
     ✓ build challenge verdict in run-facts folds unsettled round-1 HIGH finding when round 2 finishes PASS with empty findings 0ms
     ✓ buildBlock uses only the latest step-done attempt per round so a superseded null snapshot does not floor build challenge verdict 0ms
     ✓ buildBlock respects owner-accepted challenge findings when computing floored build.challenge.verdict 3ms
   ✓ buildBlock without strategy on gapsRemediate (1)
     ✓ buildBlock omits strategy from gapsRemediate entries 0ms
   ❯ five-way time split helpers in run-facts (12)
     × reads Claude main and subagent chat timestamps for idle and records null on other hosts 10ms
     × Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator 3ms
     × Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator 2ms
     × No records, < 2 timestamps and unreadable chats return null (never 0) 2ms
     × Antigravity conversation record times feed the idle calculator through AntigravityTranscripts 2ms
     ✓ populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied 2ms
     ✓ testsLockBlock prefers test-span rows over test-run rows to avoid double-counting and falls back to test-run when absent 0ms
     ✓ stepsBlock produces validate-clean total.split across many short steps without rounding drift 1ms
     × chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps 1ms
     ✓ testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes 0ms
     ✓ stepsBlock isolates Object.prototype from __proto__ and constructor step names 0ms
     ✓ timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > reads Claude main and subagent chat timestamps for idle and records null on other hosts
TypeError: chatTimestamps is not a function
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:4639:20
    4637|     );
    4638|
    4639|     const stamps = chatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID,…
       |                    ^
    4640|     expect(stamps).not.toBeNull();
    4641|     expect(stamps).toEqual(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator
TypeError: chatTimestamps is not a function
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:4721:22
    4719|     vi.stubEnv("CODEX_HOME", codexHome);
    4720|     try {
    4721|       const stamps = chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId…
       |                      ^
    4722|         "codex",
    4723|       ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator
TypeError: chatTimestamps is not a function
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:4759:7
    4757|     const cursorFp = chatFingerprint("cursor", "cursor-chat-1");
    4758|     expect(
    4759|       chatTimestamps(
       |       ^
    4760|         T0,
    4761|         T0 + 20 * MIN,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > No records, < 2 timestamps and unreadable chats return null (never 0)
TypeError: chatTimestamps is not a function
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:4782:9
    4780|     try {
    4781|       expect(
    4782|         chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(3) }, …
       |         ^
    4783|       ).toBeNull();
    4784|       // No records: a Codex chat id that no rollout holds.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > Antigravity conversation record times feed the idle calculator through AntigravityTranscripts
TypeError: chatTimestamps is not a function
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:4849:20
    4847|         .join("\n") + "\n",
    4848|     );
    4849|     const stamps = chatTimestamps(
       |                    ^
    4850|       T0,
    4851|       T0 + 20 * MIN,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
TypeError: chatTimestamps is not a function
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:5104:26
    5102|     let unreadableStamps: number[] | null;
    5103|     try {
    5104|       unreadableStamps = chatTimestamps(T0, T0 + 20 * MIN, {
       |                          ^
    5105|         sessionId: SID,
    5106|         claudeDir: dirUnreadable,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 129 passed (135)
   Start at  08:45:25
   Duration  5.73s (tests 91%, transform 5%, import 3%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-bdJbfT/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (296 tests | 1 failed) 275918ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 297ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1084ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 252ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 459ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 227ms
     ✓ writes no limits for a workflow with no ask point 247ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 217ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 242ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 487ms
       ✓ a new run in the same chat gets its own session row 257ms
       ✓ names the host with no session field when the host sets no chat-id variable 210ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 458ms
       ✓ workflows start writes a session row with platform unknown when no host is found 474ms
       ✓ a run resumed in another host gets a second session row naming that host 719ms
     ✓ opens the next run after a finished one, and after another workflow's run 260ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 286ms
     ✓ design / plan / build / debug book in the current worktree 288ms
     ✓ refuses when the lock is live, writing no row 190ms
     ✓ --lock-held checks the lock is ours 295ms
     ✓ rejects an unknown workflow 115ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 252ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 416ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 240ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 216ms
     ✓ an OPEN decision of an earlier run never resurfaces 249ms
     ✓ an OPEN decision mid-build prints its header fields 223ms
     ✓ openDecision carries the Gate header 215ms
     ✓ openDecision carries the Source changed header 213ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 229ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 435ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 213ms
     ✓ openDecision gate is null without the header 218ms
     ✓ openDecision gate ignores a Gate line below the header 209ms
     ✓ reads Test attempt from a tests pause 240ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1932ms
     ✓ workflows fail before the lock keeps the waiting next label 165ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 197ms
     ✓ merged ship failure preserves label order while replacing stale next labels 189ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 557ms
     ✓ writes no row when status.jsonl does not exist 313ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 309ms
     ✓ aborts a rebase only when one is in progress 757ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 616ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 527ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 587ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 707ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 548ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 730ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 501ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1362ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 516ms
     ✓ --max-exceeded says a handover is due without any sentinel 474ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 371ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 366ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 396ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 179ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 175ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 178ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 187ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 171ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 280ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 279ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 282ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 287ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 308ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 261ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 335ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 292ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1507ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1518ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1001ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 995ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 743ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 752ms
     ✓ skips an error file in the log folder that is a directory 687ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 772ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 769ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 879ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 316ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 397ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 375ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 421ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 304ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 344ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 298ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 345ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 834ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 303ms
     ✓ bkit workflows fail treats an empty --next-step as absent 264ms
     ✓ a debug run in SOAK mode always needs a handover 510ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 957ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1078ms
     ✓ workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo 169ms
     ✓ workflows fail derives every closed-list cause and validates --cause 4774ms
   ❯ bkit workflows close (38)
     ❯ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 541ms
       ✓ counts subagents of an earlier chat the run's session rows name 524ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1129ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 568ms
       × closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 781ms
       ✓ records no context block, and still closes, outside a Claude Code session 595ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 569ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 597ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 572ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 565ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 987ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 642ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 614ms
     ✓ records ending held and publish false on the workflow-done row 564ms
     ✓ defaults the close row to ending done 581ms
     ✓ refuses an unknown ending 192ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 569ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 595ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 597ms
     ✓ always writes the telemetry, whatever the runtime 543ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 451ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 528ms
     ✓ an unwritable stats path is logged and never fails the close 525ms
     ✓ appends the completeness row before the workflow-done row 613ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 496ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 474ms
     ✓ writes one completeness row per close 816ms
     ✓ leaves out the previous run's rows that share a second with this run's start 484ms
     ✓ still closes when the completeness check throws 531ms
     ✓ still closes when the completeness row write throws 521ms
     ✓ refuses without status.jsonl and writes nothing 140ms
     ✓ ship: run.pr, size of the squash commit, and coverage 693ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 876ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 500ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 560ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1152ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 568ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1149ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 618ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 619ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 665ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 578ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 586ms
     ✓ --record-step writes the close step's row before workflow-done 436ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 465ms
     ✓ --number without --outbox is a usage error 463ms
     ✓ --flush is ship only 168ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 632ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 583ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 618ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 602ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 454ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 227ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 203ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1369ms
     ✓ --flush with nothing to record commits and pushes nothing 695ms
     ✓ --flush carries the named worktree's logs into the dev commit 1265ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1571ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1751ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1743ms
     ✓ closePr titles the PR by the record it carries 1701ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13703ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2811ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3008ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1834ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1641ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1796ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2748ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2083ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3083ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13055ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2051ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1962ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2629ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1949ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1901ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2302ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2188ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2143ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1917ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2290ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2122ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2942ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3047ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3198ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2017ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1977ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3013ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2123ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2030ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 588ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 452ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 577ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 560ms
       ✓ --ref, no push → route stop, no message 353ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 496ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1814ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2199ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1828ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2023ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1585ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1645ms
     ✓ --push on dev never carries a row whose references name another feature 1542ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1512ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2666ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1361ms
     ✓ --push commits in the named worktree, not the checkout it runs from 695ms
     ✓ rejects --push with --flush, and --flush outside ship 136ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3703ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1844ms
     ✓ preserves unlanded file deletions and ledger additions on close 3711ms
     ✓ preserves dirty work and uncertain branch evidence during close 3528ms
     ✓ preserves a local feature ref changed after its cleanup proof 3620ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1851ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1257ms
     ✓ a close that landed releases the lock 1688ms
     ✓ removes the worktree before it releases the lock 1742ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2204ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13190ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3652ms
       ✓ closePr refuses when the PR base is unknown 1926ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1708ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 172ms
     ✓ exits 12 when there is no versioned draft 134ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 129ms
     ✓ stamps the anchor from the runtime-resolved base commit 172ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 220ms
     ✓ promote copies the plan only 138ms
     ✓ rejects a workflow other than design or plan 130ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 249ms
     ✓ names the branch, not the remote-tracking ref, in each URL 233ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 590ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 286ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 250ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 224ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 988ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 316ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 916ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 396ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 378ms
     ✓ a second run's record does not let this FID's close commit 440ms
     ✓ record is present after workflows close and before the push 807ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1541ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1490ms
       ✓ a run closed by workflow-failed keeps no parked copy 1526ms
       ✓ a run closed by workflow-done keeps no parked copy 1492ms
       ✓ a FAILED run gets no row 1461ms
       ✓ a DONE run gets no row 1436ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1349ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 164ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 167ms
     ✓ a run with no issue holds the prompt alone 165ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 393ms
     ✓ --plan is appended when the file exists and skipped when it does not 224ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 344ms
     ✓ a missing prompt file exits 13 170ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 232ms
     ✓ a grill file that was never appended is appended once, after a blank line 184ms
     ✓ a workflow with no grill file writes exactly the sections 219ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 680ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 518ms
     ✓ puts each --line after the summary, in flag order 524ms
     ✓ refuses --final-return without --summary-file 113ms
     ✓ --summary prints the file and keeps a copy in --outbox 497ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 516ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 125ms
     ✓ a missing summary file exits 13 before anything is written 111ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 158ms
     ✓ a folder outside the outbox sessions folder is kept 131ms
     ✓ without --session-dir prints no sessionRemoved 119ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 36ms
     ✓ lists ship-failure rows from a run started before their removal 12ms
     ✓ counts an assumed item in an engine file once 29ms
     ✓ summary is FAIL when a plan task is not done 13ms
     ✓ summary is CONCERNS when a deferral was written 14ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 16ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 14ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 16ms
     ✓ summary recommends /bkit-debug on FAIL 25ms
     ✓ summary reports the last attempt 13ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 13ms
     ✓ a design summary carries the organised design's open questions 14ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 13ms
     ✓ ship rolls up choice rows written after a resumed ship run started 12ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 12ms
     ✓ refuses a status file with no run of the workflow, and a missing one 2ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 12ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 201ms
     ✓ a resumed start with another session keeps the run's first link 367ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 248ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 866ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 393ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 811ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 353ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1024ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 325ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 217ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 360ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 296ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 357ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 513ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 184ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > context peaks > closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise
AssertionError: expected { start: 1577836800000, …(4) } to match object { split: { idle: Any<Number> } }
(8 matching properties omitted from actual)

- Expected
+ Received

  {
    "split": {
-     "idle": Any<Number>,
+     "idle": null,
    },
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2818:37
    2817|         split: { idle: expect.any(Number) },
    2818|       });
    2819|       expect((measuredOutcome?.time as { split: { idle: number } }).sp…
       |                           ^
    2820|       expect(validate(measuredOutcome)).toEqual({ ok: true });
    2821|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 295 passed (296)
   Start at  08:45:33
   Duration  276.79s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-DJVEWa/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/analysis.test.ts

```

## Runner output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/analysis.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time

 ❯ .bkit/core/engine/commands/analysis.test.ts (54 tests | 1 failed) 59ms
   ✓ newFailuresThisRun — per-run delta over cumulative totals (5)
     ✓ a flat cumulative total is NOT a new failure each run 2ms
     ✓ a rising total marks exactly the run that raised it 1ms
     ✓ deltas are per-repo — another repo's ledger must not leak in 0ms
     ✓ a falling total is not an error run — triage folding duplicates away 0ms
     ✓ uses the newest prior row, not file order 0ms
   ✓ computeRegression — #183 size↔outcome (WS4-T3) (9)
     ✓ computes error rate per size bucket 0ms
     ✓ dispatch-size threshold is the first bucket with errorRate > 50% 0ms
     ✓ defaults dispatch-size threshold to 1000 when no bucket exceeds 50% 0ms
     ✓ counts an outcome row as trusted when a shell-bus counter row shares its repo, workflow and parentSha 0ms
     ✓ counts an outcome row with no counter row as untrusted 0ms
     ✓ counts an outcome row as untrusted when its matching counter row is model-self-report 0ms
     ✓ does not trust an outcome row because of a shell-bus counter from another parentSha, workflow or repo 0ms
     ✓ counts an outcome row without a parentSha as untrusted 0ms
     ✓ handles empty input 0ms
   ✓ computeComplianceRates — per-rule compliance (WS4-T3, WS-2→WS-4 edge) (3)
     ✓ computes pass rate per rule from kind:compliance rows 0ms
     ✓ returns empty array for no compliance rows 1ms
     ✓ handles all-fail rule 0ms
   ✓ computeVersionCompliance (1)
     ✓ computes per-bkit.version compliance trend 8ms
   ✓ computeDeferralDiscipline (6)
     ✓ rates unjustified deferrals per (subagent, model) 1ms
     ✓ splits one subagent across the models that ran it 0ms
     ✓ attributes orchestrator-written rows to the workflow 0ms
     ✓ buckets a missing reason as unspecified, not as a justification 0ms
     ✓ ranks the worst offender first 0ms
     ✓ returns nothing when no deferrals exist 0ms
   ✓ computeElapsedStats (3)
     ✓ computes mean/p50/min/max over time.totalMinutes 1ms
     ✓ leaves out rows whose time is null (start unknown) 0ms
     ✓ handles empty input 0ms
   ✓ computeChallengeGate (1)
     ✓ counts build runs by challenge size, leaving out runs with no gate 0ms
   ✓ computeRunFigures — hosts (1)
     ✓ computeRunFigures lists one host row per run from outcome.models and none when no row has models 1ms
   ✓ computeCounts (2)
     ✓ counts by kind, by.workflow, repo 0ms
     ✓ counts a direct chat's rows of a kind apart from workflow rows 0ms
   ✓ runAnalysis — full report (WS4-T3) (9)
     ✓ produces a report from JSONL files on disk 2ms
     ✓ matches counter rows to outcome rows by parentSha on rows written without schema 1ms
     ✓ reports a direct chat's outcome, counter and compliance rows apart from workflow rows 2ms
     ✓ handles missing files gracefully 1ms
     ✓ folds deferral rows from a ledger path into the discipline rate 1ms
     ✓ aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs 1ms
     ✓ ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent 2ms
     ✓ resolves outcome compaction pairs from one scope and ignores non-integer compaction values 1ms
     ✓ counts harvested chat rows with empty, object-map, and null usage.byRun 1ms
   ✓ computePlanReviewStats (1)
     ✓ computePlanReviewStats counts unreviewed builds out of total builds recording planReviewed and excludes legacy rows 0ms
   ❯ computeRunFigures — failed-run aggregation (5)
     ✓ computes failed-run rate and cause breakdown separately from completed-run elapsed stats 2ms
     × computeBuildTimeSplit counts measured idle runs per host and overall 9ms
     ✓ computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice 1ms
     ✓ guards testsLockBusy against null slots and zero testShare and scopes buildTimeSplit to non-failed runs 2ms
     ✓ computeTestsLockBusy ignores non-positive slots and keeps queueingStartsAtBuilds consistent with adviceLine when activeWindowMinutes is zero 1ms
   ✓ computeCompactionAdvice and computeAgentContext empty-byAgent guard (4)
     ✓ computeCompactionAdvice sums advised, unadvised, and unreadable counts across outcome rows and surfaces runFigureLines 1ms
     ✓ computeCompactionAdvice flags midStepDecisionNeeded only when more than 1 in 5 crossing chats went unadvised over the last 20 runs 0ms
     ✓ computeCompactionAdvice ignores runs older than the last 20 recommend-once runs for the mid-step flag 0ms
     ✓ computeAgentContext skips unreadable-only empty byAgent runs when counting recorded agent context runs 0ms
   ✓ computeUnstickStats (4)
     ✓ computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions 1ms
     ✓ computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart 1ms
     ✓ computeUnstickStats skips null, non-array list, missing string fields, and non-finite unsticks payloads without throwing or poisoning totals 2ms
     ✓ computeUnstickStats skips malformed unsticks blocks without crashing runAnalysis 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeRunFigures — failed-run aggregation > computeBuildTimeSplit counts measured idle runs per host and overall
AssertionError: expected undefined to deeply equal { codex: { runs: 3, …(1) }, …(3) }

- Expected:
{
  "claude-code": {
    "idleMeasuredRuns": 1,
    "runs": 1,
  },
  "codex": {
    "idleMeasuredRuns": 2,
    "runs": 3,
  },
  "cursor": {
    "idleMeasuredRuns": 0,
    "runs": 1,
  },
  "unknown": {
    "idleMeasuredRuns": 1,
    "runs": 1,
  },
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/analysis.test.ts:1444:33
    1442|     expect(stats).toMatchObject({ runs: 6, idleMeasuredRuns: 4 });
    1443|     // Per host: split build runs and the ones with measured idle; the…
    1444|     expect(stats["idleByHost"]).toEqual({
       |                                 ^
    1445|       codex: { runs: 3, idleMeasuredRuns: 2 },
    1446|       "claude-code": { runs: 1, idleMeasuredRuns: 1 },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 53 passed (54)
   Start at  08:50:11
   Duration  274ms (tests 49%, setup 25%, import 12%, transform 12%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-SFDMFW/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/stats.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/stats.test.ts

```

## Runner output — `.bkit/core/engine/commands/stats.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/stats.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1046-measure-idle-time

stdout | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.

# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ❯ .bkit/core/engine/commands/stats.test.ts (21 tests | 1 failed) 42ms
   ❯ bkit stats (21)
     ✓ reports close-time rows and leaves chat / run rows out 4ms
     ✓ counts a held outcome row in its kind total 1ms
     ✓ prints each table unpadded under a prettier-ignore marker 1ms
     ✓ counts build challenges by size, small ones having skipped challenge-1 2ms
     ✓ shows each agent type's context peak against the 160000-token cap 1ms
     ✓ renderStatsMarkdown shows host, model and effort per run 9ms
     ✓ says there is no context data when no outcome row records any 1ms
     ✓ renders post-compaction rules re-reads counts and rate when compactions are recorded 1ms
     ✓ reports a direct chat's outcome rows in their own section, never in the workflow figures 1ms
     ✓ says a direct chat wrote no run rows when none exist 1ms
     ✓ says there are no rows yet when the ledger is missing 1ms
     ✓ never reads harvest/ 1ms
     ✓ writes .bkit/stats.md, and the same ledgers give the same file 2ms
     ✓ opens with a rules box that marks the file generated 1ms
     ✓ renderStatsMarkdown renders built without your review N of M trend and omits section when M is zero 1ms
     ✓ renders Failed runs rate and cause table in .bkit/stats.md 1ms
     ✓ renders Build time split medians/p90s and Tests lock concurrency advice in .bkit/stats.md 1ms
     × renderStatsMarkdown shows measured idle counts per host and overall 5ms
     ✓ renderStatsMarkdown prints advised, unadvised, and unreadable compaction counts together and omits section when runs is zero 1ms
     ✓ renderStatsMarkdown prints the mid-step decision flag when more than 1 in 5 crossing chats went unadvised 1ms
     ✓ renderStatsMarkdown renders Manager unsticks table with effort and model before and after and omits it when zero episodes recorded 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/stats.test.ts > bkit stats > renderStatsMarkdown shows measured idle counts per host and overall
AssertionError: expected 'Idle measured on 2 of 3 split build r…' to match /codex[^0-9]*2 of 2/

- Expected:
/codex[^0-9]*2 of 2/

+ Received:
"Idle measured on 2 of 3 split build runs."

 ❯ .bkit/core/engine/commands/stats.test.ts:522:22
    520|     const idleLine = md.split("\n").find((l) => l.startsWith("Idle mea…
    521|     expect(idleLine).toBeDefined();
    522|     expect(idleLine).toMatch(/codex[^0-9]*2 of 2/);
       |                      ^
    523|     expect(idleLine).toMatch(/claude-code[^0-9]*0 of 1/);
    524|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 20 passed (21)
   Start at  08:50:13
   Duration  529ms (import 46%, transform 35%, tests 11%, setup 8%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-PFHGDn/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
