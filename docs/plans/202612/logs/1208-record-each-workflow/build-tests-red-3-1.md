Enforced: true
Red: 22
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1208-record-each-workflow-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored" | red | failure: expected { platform: 'claude-code', …(1) } to deeply equal { platform: 'codex', …(1) } |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id" | red | failure: expected { platform: 'claude-code', …(1) } to deeply equal { platform: 'cursor', …(1) } |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "each host's chat id comes from its own variable" | red | failure: /opt/homebrew/bin/codex: expected { platform: 'claude-code', …(1) } to deeply equal { platform: 'codex', …(1) } |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk" | red | failure: expected { platform: 'claude-code', …(1) } to deeply equal { platform: 'codex', …(1) } |
| 6 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "no hook record, no host program and no variable gives platform unknown" | red | failure: expected undefined to deeply equal { platform: 'unknown' } |
| 6 | `.bkit/core/engine/commands/lib.test.ts` "readAncestry lists ancestor names nearest first and is empty when ps fails" | red | failure: readAncestry is not a function |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start writes a session row with platform unknown when no host is found" | red | failure: expected [] to deeply equal [ ObjectContaining{…} ] |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a run resumed in another host gets a second session row naming that host" | red | failure: expected [ { type: 'session', …(4) } ] to deeply equal [ ObjectContaining{…}, …(1) ] |
| 7 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "each host's session-start hook records its host for its session id in the state dir" | red | failure: claude-code: expected null to be 'claude-code' // Object.is equality |
| 7 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "a hook that cannot write its host record still emits the advisory and exits 0" | red | failure: claude-code: expected null to be 'claude-code' // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a hook record confirms only the chat-id variable of the host and id it names" | red | failure: readHostHooks is not a function |
| 8 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validate accepts outcome.models entries and refuses an unknown role or source" | red | failure: "not an array": expected true to be false // Object.is equality |
| 8 | `.bkit/core/engine/render/models.test.ts` "configuredModel reads each host's installed agent model and effort, and returns null for a missing or unreadable file without exiting" | red | failure: configuredModel is not a function |
| 8 | `.bkit/core/engine/render/models.test.ts` "configuredModel reads OpenCode variant and Codex model_reasoning_effort as the effort" | red | failure: configuredModel is not a function |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read" | red | failure: modelsBlock is not a function |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a chat found only by repo, issue and time is marked matched" | red | failure: modelsBlock is not a function |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not" | red | failure: modelsBlock is not a function |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty" | red | failure: modelsBlock is not a function |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "two runs in one status file each record their own host in outcome.models" | red | failure: expected undefined to deeply equal ArrayContaining{…} |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "an unreadable chat file never fails the close and the outcome row is still written" | red | failure: expected undefined to deeply equal ArrayContaining{…} |
| 10 | `.bkit/core/engine/commands/analysis.test.ts` "computeRunFigures lists one host row per run from outcome.models and none when no row has models" | red | failure: expected undefined to deeply equal [ { workflow: 'build', …(5) }, …(1) ] |
| 10 | `.bkit/core/engine/commands/stats.test.ts` "renderStatsMarkdown shows host, model and effort per run" | red | failure: # bkit stats header ## Rows <!-- prettier-ignore --> \| Kind \| Workflow rows \| Direct-chat rows \| \| --- \| --- \| --- \| \| outcome \| 2 \| 0 \| <!-- prettier-ignore --> \| Workflow \| Rows \| \| --- \| --- \| \| build \| 1 \| \| plan \| 1 \| ## Workflow runs Rows a workflow close wrote at the end of a design, plan, build, debug or ship run. ### Run durations No outcome row records a duration. ### Change size vs failures A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added. <!-- prettier-ignore --> \| Lines added \| Runs \| Errors \| Error rate \| \| --- \| --- \| --- \| --- \| \| XS (0–49) \| 2 \| 0 \| 0.0% \| Attempt counters: 0 counted by the shell (trusted), 2 reported by the model (untrusted). ### Agent context peaks No context data. A close records it from the Claude Code session that ran the workflow. ### Post-compaction rules re-reads No compactions recorded (0/0, n/a). ## Direct chats (`utility`) Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures. No outcome or compliance rows from direct chats. : expected false to be true // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (66 tests | 10 failed) 4190ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 3ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 1ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 234ms
     ✓ counts deleted lines into changed 253ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 539ms
     ✓ is null when first is not an ancestor of last, or either is missing 311ms
     ✓ is all zero for an empty range 109ms
   ✓ runStatusRows / stepsBlock / ciList (13)
     ✓ takes the workflow's rows from its start on, in time order 0ms
     ✓ leaves out engine-action rows (they carry no workflow) 2ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 1ms
     ✓ leaves a run's step minutes unchanged when journal rows land between step rows 2ms
     ✓ leaves a run's step minutes unchanged when a run-commits row lands between step rows 0ms
     ✓ starts a step clock at the previous step row, not at an invocation row 0ms
     ✓ starts a step clock at the previous step row, not at a ci-handoff row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-rejected row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-candidate row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-succeeded row 0ms
     ✓ is empty when the run has only its start row 0ms
     ✓ lists every close step's CI dispatch, in order, with outcome as status 0ms
     ✓ stepsBlock skips auto-decision rows in step minutes 0ms
   ✓ planBlock (6)
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 4ms
     ✓ planBlock reports converted when a convert row exists 2ms
     ✓ planBlock reads groups from the plan 2ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 2ms
     ✓ planTasks counts tasks per group 0ms
     ✓ is undefined when the feature has no plan file 1ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 1ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 1ms
     ✓ carries the latest challenge size gate on the challenge block 1ms
     ✓ counts challenge findings from appended tasks 1ms
     ✓ counts findings once the merge ran; empty without the build's steps 1ms
   ✓ restateOutcome (4)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 76ms
     ✓ ending is close-failed when the dispatch is unresolved 61ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 33ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 93ms
   ✓ agentContextBlock (15)
     ✓ per agent type: the largest context of any of its subagents and how many ran 5ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 3ms
     ✓ context block counts calls by their own time across the run's chats 4ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 0ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 1ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 3ms
     ✓ undefined, never a throw, when a folder cannot be read 3ms
     ✓ the block passes outcome-row validation 2ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 0ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 5ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 2ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 9ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID 0ms
   ✓ antigravityTranscripts (1)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and falls back to ~/.gemini/antigravity 0ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2236ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 2ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 6ms
   ❯ hostChat — host detection (6)
     × a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored 17ms
     × a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id 1ms
     × each host's chat id comes from its own variable 6ms
     × one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk 1ms
     × no hook record, no host program and no variable gives platform unknown 0ms
     × a hook record confirms only the chat-id variable of the host and id it names 2ms
   ❯ modelsBlock (4)
     × modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read 8ms
     × a chat found only by repo, issue and time is marked matched 97ms
     × a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not 5ms
     × Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty 27ms

⎯⎯⎯⎯⎯⎯ Failed Tests 10 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > hostChat — host detection > a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored
AssertionError: expected { platform: 'claude-code', …(1) } to deeply equal { platform: 'codex', …(1) }

- Expected
+ Received

  {
-   "id": "019a0b0c-1111-7222-8333-444455556666",
-   "platform": "codex",
+   "id": "c1c1c1c1-1111-2222-3333-444455556666",
+   "platform": "claude-code",
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1414:7
    1412|     expect(
    1413|       hostChat({ CLAUDE_CODE_SESSION_ID: CL, CODEX_THREAD_ID: CX }, { …
    1414|     ).toEqual({ platform: "codex", id: CX });
       |       ^
    1415|     // Codex without its own variable: still codex, and the Claude id …
    1416|     const bare = hostChat({ CLAUDE_CODE_SESSION_ID: CL }, { ancestry, …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > hostChat — host detection > a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id
AssertionError: expected { platform: 'claude-code', …(1) } to deeply equal { platform: 'cursor', …(1) }

- Expected
+ Received

  {
-   "id": "d4d4d4d4-1111-2222-3333-444455556666",
-   "platform": "cursor",
+   "id": "c1c1c1c1-1111-2222-3333-444455556666",
+   "platform": "claude-code",
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1429:7
    1427|         { ancestry: viaBkit("/Applications/Cursor.app/Contents/MacOS/C…
    1428|       ),
    1429|     ).toEqual({ platform: "cursor", id: CU });
       |       ^
    1430|     expect(
    1431|       hostChat(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > hostChat — host detection > each host's chat id comes from its own variable
AssertionError: /opt/homebrew/bin/codex: expected { platform: 'claude-code', …(1) } to deeply equal { platform: 'codex', …(1) }

- Expected
+ Received

  {
-   "id": "019a0b0c-1111-7222-8333-444455556666",
-   "platform": "codex",
+   "id": "c1c1c1c1-1111-2222-3333-444455556666",
+   "platform": "claude-code",
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1457:86
    1455|     ];
    1456|     for (const [program, want] of cases)
    1457|       expect(hostChat(ALL, { ancestry: ["/bin/zsh", program], hooks: […
       |                                                                                      ^
    1458|     // A malformed id is no chat; the host still stands.
    1459|     expect(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > hostChat — host detection > one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk
AssertionError: expected { platform: 'claude-code', …(1) } to deeply equal { platform: 'codex', …(1) }

- Expected
+ Received

  {
-   "id": "019a0b0c-1111-7222-8333-444455556666",
-   "platform": "codex",
+   "id": "c1c1c1c1-1111-2222-3333-444455556666",
+   "platform": "claude-code",
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1475:7
    1473|         hooks: [{ host: "codex", session: CX }],
    1474|       }),
    1475|     ).toEqual({ platform: "codex", id: CX });
       |       ^
    1476|     // Both variables confirmed: the hooks cannot decide, so the neare…
    1477|     expect(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > hostChat — host detection > no hook record, no host program and no variable gives platform unknown
AssertionError: expected undefined to deeply equal { platform: 'unknown' }

- Expected:
{
  "platform": "unknown",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1499:18
    1497|   it("no hook record, no host program and no variable gives platform u…
    1498|     const none = hostChat({}, { ancestry: ["/bin/sh", "/bin/zsh", "/sb…
    1499|     expect(none).toEqual({ platform: "unknown" });
       |                  ^
    1500|     expect(none).not.toHaveProperty("id");
    1501|     expect(hostChat({}, { ancestry: [], hooks: [] })).toEqual({ platfo…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > hostChat — host detection > a hook record confirms only the chat-id variable of the host and id it names
TypeError: readHostHooks is not a function
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1519:19
    1517|     fs.writeFileSync(path.join(dir, `${AG}.json`), "{not json");
    1518|
    1519|     const hooks = readHostHooks(dir);
       |                   ^
    1520|     expect(hooks).toContainEqual({ host: "cursor", session: CX });
    1521|     expect(hooks).toContainEqual({ host: "opencode", session: OC });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > modelsBlock > modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read
TypeError: modelsBlock is not a function
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1658:20
    1656|       ],
    1657|     );
    1658|     const models = modelsBlock({
       |                    ^
    1659|       rows: runRows(["claude-code", SID]),
    1660|       startMs: mMs(0),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > modelsBlock > a chat found only by repo, issue and time is marked matched
TypeError: modelsBlock is not a function
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1722:20
    1720|       ],
    1721|     );
    1722|     const models = modelsBlock({
       |                    ^
    1723|       rows: runRows(["claude-code", SID]),
    1724|       startMs: mMs(0),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > modelsBlock > a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not
TypeError: modelsBlock is not a function
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1789:20
    1787|       ],
    1788|     );
    1789|     const models = modelsBlock({
       |                    ^
    1790|       rows: runRows(["claude-code", SID]),
    1791|       startMs: mMs(0),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > modelsBlock > Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty
TypeError: modelsBlock is not a function
 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:1900:20
    1898|       brief: `Read ${agentPath("bkit-build-plan-tests")} and ${agentPa…
    1899|     });
    1900|     const models = modelsBlock({
       |                    ^
    1901|       rows: runRows(["antigravity", MAIN]),
    1902|       startMs: mMs(0),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯


 Test Files  1 failed (1)
      Tests  10 failed | 56 passed (66)
   Start at  16:58:14
   Duration  4.82s (tests 91%, import 5%, transform 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-lrKdg8/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/lib.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/lib.test.ts

```

## Runner output — `.bkit/core/engine/commands/lib.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/lib.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ❯ .bkit/core/engine/commands/lib.test.ts (81 tests | 1 failed) 6528ms
   ✓ parseFlags (20)
     ✓ accepts --flag=value and --flag value, camelCases kebab names 2ms
     ✓ collects repeatable flags and sets booleans 0ms
     ✓ ["--fid=1","--nope=x"] is a usage error 0ms
     ✓ ["--verify-attempt=1"] is a usage error 0ms
     ✓ ["--fid=1","--fid=2"] is a usage error 0ms
     ✓ ["--fid"] is a usage error 0ms
     ✓ ["--fid","--dry-run"] is a usage error 0ms
     ✓ ["--fid=1","--dry-run=yes"] is a usage error 0ms
     ✓ ["467"] is a usage error 0ms
     ✓ ["--fid="] is a usage error 0ms
     ✓ ["--fid",""] is a usage error 0ms
     ✓ rejects an empty entry of a required repeatable flag 0ms
     ✓ keeps an empty value for an optional string flag 0ms
     ✓ fills a positional flag from one bare argument, and only once 0ms
     ✓ fills keys in argv order 0ms
     ✓ refuses a literal workflow placeholder in ["--fid={FID}"] (exit 2) 0ms
     ✓ refuses a literal workflow placeholder in ["--fid=1","--artifact=docs/plans/{YYYYMM}/x.md"] (exit 2) 0ms
     ✓ refuses a literal workflow placeholder in ["--fid","{LOCK_TOKEN}"] (exit 2) 0ms
     ✓ refuses a placeholder in a positional argument 0ms
     ✓ lets through braces that are not an upper-case placeholder 0ms
   ✓ runCommand (18)
     ✓ returns null for anything that is not a registered noun 0ms
     ✓ runs a verb: text on stdout, tagged log on stderr 1ms
     ✓ prints one JSON object with --json 0ms
     ✓ leaves a verb's textOmit keys out of text and keeps them in --json 0ms
     ✓ passes the verb's own exit code through 0ms
     ✓ maps a usage error to exit 2 with a tagged message 0ms
     ✓ maps a CommandError to its code 0ms
     ✓ passes the command's exit code through when the journal write throws 0ms
     ✓ logs one [bkit-telemetry] line when the journal throws, however many writes fail 0ms
     ✓ hands the journal the failure only for an undeclared exit 1ms
     ✓ refuses a second JSON object 0ms
     ✓ prints noun help: exit 0 for --help, exit 2 for no verb 0ms
     ✓ rejects an unknown verb 0ms
     ✓ prints verb help without running the verb 0ms
     ✓ leaves a classic verb alone unless the second word is one of the command's verbs 0ms
     ✓ still answers `--help` for a noun that is also a classic verb 0ms
     ✓ takes the global --json flag on any verb, sets ctx.json and prints JSON 0ms
     ✓ refuses --json with a value 0ms
   ✓ --json on every registered command (3)
     ✓ no verb declares its own --json flag 0ms
     ✓ every verb's flag parsing accepts --json 3ms
     ✓ every verb's text output reads back as its --json output, less its textOmit keys 11ms
   ✓ help (3)
     ✓ noun help lists every verb and the shared exit codes 0ms
     ✓ verb help lists flags with required / repeatable, output keys, and own exit codes 0ms
     ✓ verb help marks the keys text output leaves out 0ms
   ✓ ghUnavailable (2)
     ✓ hands off when gh is missing, not logged in, or answered HTTP 403 0ms
     ✓ keeps every other failure, and any success, with gh 0ms
   ✓ utcMonth (1)
     ✓ uses UTC, not local time, at a month boundary 0ms
   ✓ SKIP_CI_TOKEN (9)
     ✓ matches [skip ci] 0ms
     ✓ matches [ci skip] 0ms
     ✓ matches [no ci] 0ms
     ✓ matches [skip actions] 0ms
     ✓ matches [actions skip] 0ms
     ✓ matches [SKIP CI] 0ms
     ✓ does not match skip ci 0ms
     ✓ does not match [skip-ci] 0ms
     ✓ does not match [force full] 0ms
   ✓ repo facts on a real repository (5)
     ✓ repoRoot resolves the main checkout from inside a linked worktree 132ms
     ✓ repoRoot outside a repository is a usage error 12ms
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 149ms
     ✓ a host-made linked worktree holds the run 376ms
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 180ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1311ms
     ✓ runGit keeps output past Node's 1MB default 55ms
     ✓ runGit names ENOBUFS when output passes the limit 1373ms
     ✓ runGit names a spawn error instead of failing silently 31ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1418ms
     ✓ runTool still reports a missing binary as not found 33ms
   ✓ resolveActiveRun (4)
     ✓ resolveActiveRun falls back to the cwd scan when --file names a non-status file 70ms
     ✓ still takes a status.jsonl --file as the run itself 42ms
     ✓ never files a --fid call under another feature's in-progress run 155ms
     ✓ finds a --fid run that started in an earlier month through the scan 166ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 584ms
     ✓ writes the engine-call row for an invocation-bound command 208ms
   ✓ bounded correction eligibility (2)
     ✓ prints declared correction metadata in ordinary output without changing refusal controls 2ms
     ✓ exposes no-write correction eligibility only for declared pre-effect validation 1ms
   ✓ tests-lock status file (3)
     ✓ a lock wait is read from the status file and a reworded script sentence changes nothing 2ms
     ✓ a run stopped at the hold limit reads as could-not-run, never as a gate failure 1ms
     ✓ a status file for another lock or an empty one reads as a gate result 2ms
   ✓ writeInvocation folder mode (2)
     ✓ writeInvocation creates invocation-context owner-only 100ms
     ✓ writeInvocation narrows an existing invocation-context to 0700 89ms
   ❯ readAncestry (1)
     × readAncestry lists ancestor names nearest first and is empty when ps fails 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/lib.test.ts > readAncestry > readAncestry lists ancestor names nearest first and is empty when ps fails
TypeError: readAncestry is not a function
 ❯ .bkit/core/engine/commands/lib.test.ts:1333:41
    1331|       psLine(900_009, 1, "/usr/local/bin/opencode"),
    1332|     ];
    1333|     const ancestry = withPs(tree, () => readAncestry());
       |                                         ^
    1334|     expect(ancestry.map((a) => a.name)).toEqual([
    1335|       "/bin/sh",
 ❯ withPs .bkit/core/engine/commands/lib.test.ts:1312:14
 ❯ .bkit/core/engine/commands/lib.test.ts:1333:22

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 80 passed (81)
   Start at  16:58:20
   Duration  7.23s (tests 93%, import 3%, transform 3%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-K9HZUs/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (263 tests | 4 failed) 279065ms
   ❯ bkit workflows start (21)
     ✓ warns when the previous run for this fid was holey 443ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1759ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 497ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 368ms
     ✓ writes no limits for a workflow with no ask point 364ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 338ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 457ms
     ❯ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 470ms
       ✓ a new run in the same chat gets its own session row 391ms
       ✓ writes none outside Claude Code 335ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 460ms
       × workflows start writes a session row with platform unknown when no host is found 383ms
       × a run resumed in another host gets a second session row naming that host 426ms
     ✓ opens the next run after a finished one, and after another workflow's run 392ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 625ms
     ✓ design / plan / build / debug book in the current worktree 551ms
     ✓ refuses when the lock is live, writing no row 296ms
     ✓ --lock-held checks the lock is ours 479ms
     ✓ rejects an unknown workflow 343ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 429ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 652ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 307ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 268ms
     ✓ an OPEN decision of an earlier run never resurfaces 421ms
     ✓ an OPEN decision mid-build prints its header fields 349ms
     ✓ openDecision carries the Gate header 285ms
     ✓ openDecision carries the Source changed header 285ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 269ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 483ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 268ms
     ✓ openDecision gate is null without the header 188ms
     ✓ openDecision gate ignores a Gate line below the header 195ms
     ✓ reads Test attempt from a tests pause 191ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1491ms
     ✓ workflows fail before the lock keeps the waiting next label 226ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 579ms
     ✓ merged ship failure preserves label order while replacing stale next labels 425ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 352ms
     ✓ writes no row when status.jsonl does not exist 234ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 220ms
     ✓ aborts a rebase only when one is in progress 663ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 399ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 573ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 269ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1054ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 408ms
     ✓ --max-exceeded says a handover is due without any sentinel 294ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 220ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 286ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 527ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 185ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 166ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 165ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 138ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 169ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 339ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 228ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 223ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 322ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 298ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 185ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 263ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 264ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 809ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 821ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 418ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 409ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 298ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 488ms
     ✓ skips an error file in the log folder that is a directory 340ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 347ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 464ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 365ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 189ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 366ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 270ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 225ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 186ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 322ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 308ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 189ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 318ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 170ms
     ✓ bkit workflows fail treats an empty --next-step as absent 325ms
     ✓ a debug run in SOAK mode always needs a handover 237ms
   ❯ bkit workflows close (29)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 465ms
       ✓ counts subagents of an earlier chat the run's session rows name 647ms
       ✓ records no context block, and still closes, outside a Claude Code session 540ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 484ms
     ❯ outcome.models (2)
       × two runs in one status file each record their own host in outcome.models 537ms
       × an unreadable chat file never fails the close and the outcome row is still written 555ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 555ms
     ✓ records ending held and publish false on the workflow-done row 557ms
     ✓ defaults the close row to ending done 501ms
     ✓ refuses an unknown ending 285ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 469ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 550ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 455ms
     ✓ always writes the telemetry, whatever the runtime 556ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 345ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 558ms
     ✓ an unwritable stats path is logged and never fails the close 393ms
     ✓ appends the completeness row before the workflow-done row 548ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 453ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 614ms
     ✓ writes one completeness row per close 735ms
     ✓ leaves out the previous run's rows that share a second with this run's start 528ms
     ✓ still closes when the completeness check throws 450ms
     ✓ still closes when the completeness row write throws 598ms
     ✓ refuses without status.jsonl and writes nothing 137ms
     ✓ ship: run.pr, size of the squash commit, and coverage 620ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 842ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 551ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 482ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 646ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 641ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 715ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 577ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 671ms
     ✓ --record-step writes the close step's row before workflow-done 381ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 553ms
     ✓ --number without --outbox is a usage error 410ms
     ✓ --flush is ship only 165ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 757ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 724ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 707ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 721ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 616ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 231ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 210ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1749ms
     ✓ --flush with nothing to record commits and pushes nothing 856ms
     ✓ --flush carries the named worktree's logs into the dev commit 1573ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2269ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2715ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2533ms
     ✓ closePr titles the PR by the record it carries 1949ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14317ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2863ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3211ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1921ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2234ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2046ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2166ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1998ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2927ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13738ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2018ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2087ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3087ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1994ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1928ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2674ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3026ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2888ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2164ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2466ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2670ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 4231ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3768ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3764ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2827ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2463ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4107ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2601ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2257ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 547ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 489ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 696ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 510ms
       ✓ --ref, no push → route stop, no message 301ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 860ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1565ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2171ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1877ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1999ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1735ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1605ms
     ✓ --push on dev never carries a row whose references name another feature 1679ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1746ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2838ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1825ms
     ✓ --push commits in the named worktree, not the checkout it runs from 819ms
     ✓ rejects --push with --flush, and --flush outside ship 137ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1797ms
     ✓ preserves unlanded file deletions and ledger additions on close 3701ms
     ✓ preserves dirty work and uncertain branch evidence during close 3344ms
     ✓ preserves a local feature ref changed after its cleanup proof 3486ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1859ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1529ms
     ✓ a close that landed releases the lock 1909ms
     ✓ removes the worktree before it releases the lock 1777ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3113ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13405ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4661ms
       ✓ closePr refuses when the PR base is unknown 2610ms
     ✓ leaves a worktree no workflow created, and its branch, in place 3254ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 278ms
     ✓ exits 12 when there is no versioned draft 304ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 270ms
     ✓ stamps the anchor from the runtime-resolved base commit 367ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 586ms
     ✓ promote copies the plan only 374ms
     ✓ rejects a workflow other than design or plan 243ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 479ms
     ✓ names the branch, not the remote-tracking ref, in each URL 509ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1352ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 757ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 520ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 469ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1495ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 781ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1858ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 736ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 828ms
     ✓ a second run's record does not let this FID's close commit 735ms
     ✓ record is present after workflows close and before the push 1516ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3606ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2502ms
       ✓ a run closed by workflow-failed keeps no parked copy 2190ms
       ✓ a run closed by workflow-done keeps no parked copy 2151ms
       ✓ a FAILED run gets no row 2158ms
       ✓ a DONE run gets no row 1990ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1812ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 214ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 175ms
     ✓ a run with no issue holds the prompt alone 175ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 472ms
     ✓ --plan is appended when the file exists and skipped when it does not 248ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 358ms
     ✓ a missing prompt file exits 13 176ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 320ms
     ✓ a grill file that was never appended is appended once, after a blank line 177ms
     ✓ a workflow with no grill file writes exactly the sections 169ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 763ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 459ms
     ✓ puts each --line after the summary, in flag order 563ms
     ✓ refuses --final-return without --summary-file 124ms
     ✓ --summary prints the file and keeps a copy in --outbox 597ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 559ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 132ms
     ✓ a missing summary file exits 13 before anything is written 131ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 268ms
     ✓ a folder outside the outbox sessions folder is kept 198ms
     ✓ without --session-dir prints no sessionRemoved 136ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 41ms
     ✓ lists ship-failure rows from a run started before their removal 16ms
     ✓ counts an assumed item in an engine file once 34ms
     ✓ summary is FAIL when a plan task is not done 16ms
     ✓ summary is CONCERNS when a deferral was written 15ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 15ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 16ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 19ms
     ✓ summary recommends /bkit-debug on FAIL 30ms
     ✓ summary reports the last attempt 16ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 15ms
     ✓ a design summary carries the organised design's open questions 16ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 16ms
     ✓ ship rolls up choice rows written after a resumed ship run started 16ms
     ✓ refuses a status file with no run of the workflow, and a missing one 2ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 192ms
     ✓ a resumed start with another session keeps the run's first link 421ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 219ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start > start records the chat that runs the workflow > workflows start writes a session row with platform unknown when no host is found
AssertionError: expected [] to deeply equal [ ObjectContaining{…} ]

- Expected
+ Received

- [
-   ObjectContaining {
-     "platform": "unknown",
-     "type": "session",
-     "workflow": "build",
-   },
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:444:23
    442|       expect(start.code).toBe(0);
    443|       const written = sessions(cwd);
    444|       expect(written).toEqual([
       |                       ^
    445|         expect.objectContaining({ type: "session", workflow: "build", …
    446|       ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start > start records the chat that runs the workflow > a run resumed in another host gets a second session row naming that host
AssertionError: expected [ { type: 'session', …(4) } ] to deeply equal [ ObjectContaining{…}, …(1) ]

- Expected
+ Received

@@ -4,11 +4,6 @@
      "platform": "claude-code",
      "session": "fp:f2566f6188d0",
      "type": "session",
      "workflow": "build",
    },
-   ObjectContaining {
-     "platform": "codex",
-     "session": "fp:ec0cfce64837",
-     "workflow": "build",
-   },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:472:29
    470|       const token = `--token=${start.json.lock.token}`;
    471|       expect((await run(cwd, wf("start", "build", "--lock-held", token…
    472|       expect(sessions(cwd)).toEqual([
       |                             ^
    473|         expect.objectContaining({ workflow: "build", platform: "claude…
    474|         expect.objectContaining({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > two runs in one status file each record their own host in outcome.models
AssertionError: expected undefined to deeply equal ArrayContaining{…}

- Expected:
ArrayContaining [
  {
    "agent": null,
    "effort": "high",
    "host": "claude-code",
    "model": "claude-opus-5-5",
    "role": "main",
    "source": "read",
  },
]

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2243:29
    2242|         expect.arrayContaining([
    2243|           {
    2244|             role: "main",
       |                 ^
    2245|             host: "claude-code",
    2246|             model: "claude-opus-5-5",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
AssertionError: expected undefined to deeply equal ArrayContaining{…}

- Expected:
ArrayContaining [
  {
    "agent": null,
    "effort": null,
    "host": "claude-code",
    "model": null,
    "role": "main",
    "source": "read",
  },
  {
    "agent": null,
    "effort": null,
    "host": "antigravity",
    "model": null,
    "role": "main",
    "source": "read",
  },
]

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2308:33
    2307|           expect.arrayContaining([
    2308|             {
    2309|               role: "main",
       |                   ^
    2310|               host: "claude-code",
    2311|               model: null,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 259 passed (263)
   Start at  16:58:30
   Duration  279.93s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-BHQXCl/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts (27 tests | 2 failed) 1990ms
   ✓ opencode plugin — the rules-read advisory (8)
     ✓ opencode plugin appends the rules advisory to the first tool result 21ms
     ✓ opencode plugin appends nothing on the second call in the same session 2ms
     ✓ opencode plugin fails open on a malformed hook input 1ms
     ✓ opencode plugin keeps the advisory for the next call when the first result is missing 1ms
     ✓ the 1.x driver delivers the same advisory once per session 2ms
     ✓ the 1.x driver keeps the advisory when the first output is not an object 1ms
     ✓ opencode plugin advises once per session when no state dir can be written 2ms
     ✓ opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended 13ms
   ✓ codex hook — the rules-read advisory (5)
     ✓ codex hook writes the rules advisory as additionalContext once per session 82ms
     ✓ codex hook fails open on an empty payload 40ms
     ✓ an unknown session id still yields the advisory once and never throws 115ms
     ✓ an unwritable state dir returns the advisory once per session, not on every call 257ms
     ✓ codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise 137ms
   ✓ antigravity hook — the rules-read advisory (3)
     ✓ antigravity hook injects systemMessage once on SessionStart and suppresses repeat / PreToolUse 144ms
     ✓ antigravity hook falls back to deny-once on PreToolUse when SessionStart has not run 97ms
     ✓ the antigravity retry store never persists a raw command line 96ms
   ✓ every rendered advisory hook (1)
     ✓ every rendered advisory hook names .agents/rules.md and not AGENTS.md 94ms
   ✓ the shared rules-read advisory (3)
     ✓ the shared advisory names .agents/rules.md and not AGENTS.md 1ms
     ✓ the shell part and the JS part hold the byte-identical advisory string 0ms
     ✓ RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte 0ms
   ✓ group 2 — post-compaction advisory resilience and state-dir hardening (3)
     ✓ delivers compact advisory once when an existing session state file cannot be overwritten 18ms
     ✓ refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks 275ms
     ✓ opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe 12ms
   ✓ group 4 — non-POSIX rules advisory state persistence (2)
     ✓ persists rules advisory state across invocations on non-POSIX platforms without process.getuid and synthetic 0o777 dir mode 4ms
     ✓ tightens a pre-existing 0o775 uid-owned state dir to 0o700 and persists state across calls while rejecting 0o777 150ms
   ❯ session-start host records (2)
     × each host's session-start hook records its host for its session id in the state dir 148ms
     × a hook that cannot write its host record still emits the advisory and exits 0 268ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > session-start host records > each host's session-start hook records its host for its session id in the state dir
AssertionError: claude-code: expected null to be 'claude-code' // Object.is equality

- Expected:
"claude-code"

+ Received:
null

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:1165:47
    1163|       expect(runs[host]?.status, host).toBe(0);
    1164|       expect(runs[host]?.advice, host).toContain(".agents/rules.md");
    1165|       expect(recordedHost(tmpRoot, id), host).toBe(host);
       |                                               ^
    1166|     }
    1167|     // Cursor keys its record by `conversation_id`, never by `session_…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > session-start host records > a hook that cannot write its host record still emits the advisory and exits 0
AssertionError: claude-code: expected null to be 'claude-code' // Object.is equality

- Expected:
"claude-code"

+ Received:
null

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:1184:44
    1182|     for (const [host, id] of Object.entries(again.ids)) {
    1183|       expect(again.runs[host]?.status, host).toBe(0);
    1184|       expect(recordedHost(open, id), host).toBe(host);
       |                                            ^
    1185|     }
    1186|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 25 passed (27)
   Start at  17:03:12
   Duration  2.24s (tests 97%, setup 2%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-LmBmp2/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/telemetry.test.ts

```

## Runner output — `.bkit/core/engine/ledgers/telemetry.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/telemetry.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts (314 tests | 1 failed) 562ms
   ✓ test-run status row validation (2)
     ✓ accepts bounded CI evidence rows while preserving local exit validation 2ms
     ✓ accepts a counted CI evidence round and refuses 0 0ms
   ✓ identity — per-kind composite tuples (7)
     ✓ compliance: keyed by (repo, by.workflow, run.parentSha, rule.id) 0ms
     ✓ outcome: keyed by (repo, by.workflow, run.parentSha) — run.pr fallback when no parentSha 0ms
     ✓ counter: keyed by (repo, by.workflow, run.parentSha, counter.name) 0ms
     ✓ friction: keyed by (kind, repo, key) 0ms
     ✓ deferral: keyed by (kind, repo, key) 0ms
     ✓ failure: keyed by (kind, repo, key) 0ms
     ✓ composite tuple is DISTINCT from bare ts — same ts, different key → different identity 1ms
   ✓ severity — per-kind requirement + closed enum (62)
     ✓ friction carries severity 0ms
     ✓ deferral carries severity 0ms
     ✓ failure carries severity 0ms
     ✓ compliance does NOT carry severity 0ms
     ✓ outcome does NOT carry severity 0ms
     ✓ counter does NOT carry severity 0ms
     ✓ knowledge does NOT carry severity 0ms
     ✓ decision does NOT carry severity 0ms
     ✓ VALID_SEVERITIES is exactly CRITICAL|HIGH|MEDIUM|LOW 0ms
     ✓ accepts severity CRITICAL 1ms
     ✓ accepts severity HIGH 0ms
     ✓ accepts severity MEDIUM 0ms
     ✓ accepts severity LOW 0ms
     ✓ rejects a friction row with severity missing 0ms
     ✓ rejects a deferral row with severity missing 0ms
     ✓ rejects a failure row with severity missing 0ms
     ✓ rejects off-enum severity "low" 0ms
     ✓ rejects off-enum severity "normal" 0ms
     ✓ rejects off-enum severity "critical" 0ms
     ✓ rejects off-enum severity "blocker" 0ms
     ✓ rejects off-enum severity "advisory" 0ms
     ✓ rejects off-enum severity "Critical" 0ms
     ✓ rejects off-enum severity "" 0ms
     ✓ rejects severity on a kind that must not carry it 0ms
     ✓ accepts triage status "OPEN" on the severity kinds 0ms
     ✓ accepts triage status "TRIAGED" on the severity kinds 0ms
     ✓ accepts triage status "CLOSED" on the severity kinds 0ms
     ✓ rejects off-ladder status "WORKED_AROUND" on a severity kind 0ms
     ✓ rejects off-ladder status "Resolving" on a severity kind 0ms
     ✓ rejects off-ladder status "resolved" on a severity kind 0ms
     ✓ rejects off-ladder status "open" on a severity kind 0ms
     ✓ rejects off-ladder status "ACTIVE" on a severity kind 0ms
     ✓ rejects off-ladder status "" on a severity kind 0ms
     ✓ accepts decision status "ACTIVE" 0ms
     ✓ accepts decision status "SUPERSEDED" 0ms
     ✓ rejects triage status "OPEN" on a decision 0ms
     ✓ rejects triage status "CLOSED" on a decision 0ms
     ✓ rejects triage status "TRIAGED" on a decision 0ms
     ✓ accepts knowledge status "ACTIVE" 0ms
     ✓ accepts knowledge status "SUPERSEDED" 0ms
     ✓ accepts a knowledge row with status absent 0ms
     ✓ rejects triage status "OPEN" on knowledge 0ms
     ✓ rejects triage status "CLOSED" on knowledge 0ms
     ✓ rejects triage status "TRIAGED" on knowledge 0ms
     ✓ rejects status on a kind that must not carry it 0ms
     ✓ DEFERRAL_REASONS is exactly the four justifications, the two challenge reasons and the adjudicator verdict 0ms
     ✓ accepts deferral reason "scope-declared" 0ms
     ✓ accepts deferral reason "hard-blocked" 0ms
     ✓ accepts deferral reason "needs-decision" 0ms
     ✓ accepts deferral reason "own-cycle" 0ms
     ✓ accepts deferral reason "low-severity" 0ms
     ✓ accepts deferral reason "out-of-goal" 0ms
     ✓ accepts deferral reason "unjustified" 0ms
     ✓ rejects a deferral row with reason missing 0ms
     ✓ rejects off-enum deferral reason "blocked" 0ms
     ✓ rejects off-enum deferral reason "out of scope" 0ms
     ✓ rejects off-enum deferral reason "no time" 0ms
     ✓ rejects off-enum deferral reason "SCOPE-DECLARED" 0ms
     ✓ rejects off-enum deferral reason "" 0ms
     ✓ rejects reason on a kind that must not carry it 0ms
     ✓ parse still reads legacy free-text status rows 1ms
     ✓ parse still reads pre-severity rows 0ms
   ✓ updating a row — supersede by same-key append (4)
     ✓ a later same-key row wins the fold; the earlier one stays as history 0ms
     ✓ fold is last-wins by ts, not by file order 0ms
     ✓ fold orders ISO-string and missing ts deterministically, whatever the file order 0ms
     ✓ a reworded key forks the entry instead of updating it 0ms
   ✓ triage ladder — OPEN -> TRIAGED -> CLOSED (3)
     ✓ TRIAGE_STATUSES is exactly OPEN|TRIAGED|CLOSED 0ms
     ✓ the triaged kinds are exactly the severity-carrying kinds 0ms
     ✓ a triage sweep appends TRIAGED, and the entry stays open 0ms
   ✓ feature kind — .bkit/issues.jsonl (#380) (13)
     ✓ is a valid kind, keyed by (kind, repo, key) 0ms
     ✓ FEATURE_STATUSES is exactly the six-value phase ladder 0ms
     ✓ accepts status DESIGNED 0ms
     ✓ accepts status PLANNED 0ms
     ✓ accepts status BUILT 0ms
     ✓ accepts status DEBUGGED 0ms
     ✓ accepts status SHIPPED 0ms
     ✓ accepts status ABANDONED 0ms
     ✓ rejects a missing status — the roadmap has no phase to project without it 0ms
     ✓ rejects an off-ladder status 0ms
     ✓ does not carry severity — feature is not in SEVERITY_KINDS 0ms
     ✓ requires key, category, and description 0ms
     ✓ a same-key append folds last-wins to the latest phase 0ms
   ✓ chat kind — .bkit/stats.jsonl chat rows (5)
     ✓ is a valid kind keyed by kind + repo + key 0ms
     ✓ rejects a row without the join keys readers depend on 0ms
     ✓ carries no severity or status 0ms
     ✓ a resumed chat's new row folds over the first one 0ms
     ✓ leaves a workflow's telemetry report unchanged 1ms
   ✓ run kind — .bkit/stats.jsonl run rows (6)
     ✓ is a valid kind keyed by kind + repo + key 0ms
     ✓ rejects a row without the join keys readers depend on 0ms
     ✓ takes only the five endings 1ms
     ✓ carries no severity or status 0ms
     ✓ a grown run log's new row folds over the first one 0ms
     ✓ leaves the telemetry report of the same workflow unchanged 0ms
   ✓ jsonl.md examples — validated against the codec (6)
     ✓ every full example row is a valid event 3ms
     ✓ every example field is a Generic Field or listed in its kind's Per-Kind Fields row 3ms
     ✓ every kind has a worked example 1ms
     ✓ no example puts an agent name in by.step 1ms
     ✓ by.model appears exactly where by.subagent does — never on an orchestrator row 1ms
     ✓ the triaged kinds' examples carry severity and references 1ms
   ✓ repo slug — one resolver, from the git remote (13)
     ✓ parses "https://github.com/owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "https://github.com/owner/repo" -> "owner/repo" 0ms
     ✓ parses "git@github.com:owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "ssh://git@github.com/owner/repo.git" -> "owner/repo" 0ms
     ✓ parses "  https://github.com/owner/repo.git\n" -> "owner/repo" 0ms
     ✓ returns empty rather than guessing for "" 0ms
     ✓ returns empty rather than guessing for "not-a-url" 0ms
     ✓ returns empty rather than guessing for "https://github.com/" 0ms
     ✓ returns empty rather than guessing for "reponame" 0ms
     ✓ a scoped npm package name must NEVER become the slug 0ms
     ✓ resolves the slug from a repo's origin remote 47ms
     ✓ returns empty for a git repo with no origin remote 100ms
     ✓ returns empty for a directory that is not a git repo 41ms
   ✓ resolveGitSha — parentSha must be a real SHA before it reaches a row (7)
     ✓ resolves a rev to a hex SHA the grader's guard accepts 16ms
     ✓ never returns the rev it was given 16ms
     ✓ gives DIFFERENT SHAs for different revs — so identity cannot collapse runs 32ms
     ✓ returns empty for unresolvable "no-such-rev" 14ms
     ✓ returns empty for unresolvable "HEAD~99999" 12ms
     ✓ returns empty for unresolvable "" 12ms
     ✓ returns empty outside a git repo rather than throwing 12ms
   ✓ workflowTelemetry — ledger-health readout (no workflow) (5)
     ✓ names the unknown-version bucket instead of leaving it empty 1ms
     ✓ reports 0 malformed as a single 0 when nothing is malformed 1ms
     ✓ counts malformed lines by parsing, not by regex 1ms
     ✓ counts per-workflow ENTITIES, so an updated row is not counted twice 1ms
     ✓ omits the chain line when no workflow is given 1ms
   ✓ validate — A2-mandatory envelope fields (19)
     ✓ accepts a valid compliance event 0ms
     ✓ accepts a valid outcome event 0ms
     ✓ accepts an outcome event with valid per-tier ship.coverage 0ms
     ✓ rejects an outcome event with non-object ship.coverage 0ms
     ✓ rejects an outcome event with a non-numeric coverage metric 0ms
     ✓ accepts a valid counter event 0ms
     ✓ accepts a valid friction event 0ms
     ✓ accepts a valid deferral event 0ms
     ✓ accepts a valid failure event 0ms
     ✓ rejects event missing mandatory field: ts 0ms
     ✓ rejects event missing mandatory field: kind 0ms
     ✓ rejects event missing mandatory field: repo 0ms
     ✓ rejects event missing mandatory field: bkit 0ms
     ✓ rejects event missing mandatory field: by 0ms
     ✓ rejects event missing by.step 0ms
     ✓ rejects event missing bkit.version 0ms
     ✓ rejects unknown kind 0ms
     ✓ rejects non-object input 0ms
     ✓ rejects counter with invalid counter.source 0ms
   ✓ fold — composite-identity dedup (6)
     ✓ folds same-key compliance rows to latest (higher ts) 0ms
     ✓ two same-ts same-key rows (merge=union duplicate) fold to ONE via composite identity 0ms
     ✓ two same-ts DIFFERENT-key rows (same ts, different rule) → TWO entries 0ms
     ✓ folds outcome rows by (repo, run.pr) 0ms
     ✓ folds friction rows by (kind, repo, key) 0ms
     ✓ empty events → empty state 0ms
   ✓ lineage — firstTs / updates on keyed rows (14)
     ✓ AGED_KINDS names the five keyed ledger kinds 0ms
     ✓ validate accepts firstTs <= ts and a positive-integer updates on every aged kind 0ms
     ✓ validate rejects a firstTs later than ts, or not a number 0ms
     ✓ validate rejects updates that is zero, negative or fractional 0ms
     ✓ validate rejects firstTs / updates on kinds outside AGED_KINDS 0ms
     ✓ lineage counts rows and takes the earliest ts 0ms
     ✓ lineage continues a stamped row's count and keeps its firstTs 0ms
     ✓ lineage counts same-ts rows once, keeping the larger stamped count 0ms
     ✓ lineage leaves firstTs out when no row carries a numeric ts 0ms
     ✓ placeLineage puts firstTs + updates right after ts, replacing stale values 0ms
     ✓ withLineage stamps a first row firstTs = ts, updates = 1 1ms
     ✓ withLineage carries forward from same-identity prior rows only 0ms
     ✓ withLineage replaces caller-supplied firstTs / updates 0ms
     ✓ withLineage passes keyless and non-aged rows through untouched 0ms
   ✓ parse — tolerant reader (8)
     ✓ parses valid NDJSON lines 0ms
     ✓ skips blank lines, does NOT count them as malformed 0ms
     ✓ counts a malformed (truncated trailing) line via malformedLineCount, does NOT throw 0ms
     ✓ counts a malformed line in the MIDDLE of the file, does NOT throw 0ms
     ✓ parses empty string → zero events, zero malformed 0ms
     ✓ NEVER throws on any input (fuzz) 1ms
     ✓ keeps ALL well-formed rows regardless of bkitVersion (no version gating) 0ms
     ✓ parse keeps an old row with subPlans 1ms
   ❯ outcome — shape and inline-jq parity (8)
     ✓ close-gate-shaped outcome validates successfully 0ms
     ✓ validate refuses plan.source brief on write 0ms
     ✓ accepts held in outcome and run endings 0ms
     × validate accepts outcome.models entries and refuses an unknown role or source 9ms
     ✓ keeps publish false on the outcome row 0ms
     ✓ rejects a non-boolean publish 0ms
     ✓ folds outcome by (repo, run.pr) 0ms
     ✓ inline-jq parity: jq-shaped row parses identically under parse() 0ms
   ✓ appendLine (1)
     ✓ serializes event to JSON string parseable back to same shape 0ms
   ✓ constants (1)
     ✓ MAX_ROWS_BEFORE_ROLLUP is a concrete number (not TODO) 0ms
   ✓ foldFrom — several ledger files (5)
     ✓ reads hot file and returns rowCount 1ms
     ✓ folds two files together 1ms
     ✓ missing paths are silently skipped 0ms
     ✓ emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP 33ms
     ✓ surfaces malformedLineCount from hot file 1ms
   ✓ workflowTelemetry — per-workflow summary signals (2)
     ✓ produces lines with rowCount, malformed, and per-version counts 1ms
     ✓ emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded 26ms
   ✓ workflowTelemetry — this-run vs med·5 baseline (7)
     ✓ shows THIS run's values against med·5 of the previous same-workflow runs 1ms
     ✓ workflowTelemetry splits the baseline on converted 1ms
     ✓ shows an ending row for a held close 1ms
     ✓ prints — for the baseline until at least 3 prior runs exist 1ms
     ✓ omits absent conditional metrics but shows ledgers.friction.added even at 0 1ms
     ✓ adds a this-run compliance line matched by run.parentSha 1ms
     ✓ adds the run's *_ATTEMPT counter matched by run.parentSha 1ms
   ✓ humanizeDuration (5)
     ✓ formats 45 seconds as 45s 0ms
     ✓ formats 480 seconds as 8m 0ms
     ✓ formats 1980 seconds as 33m 0ms
     ✓ formats 3600 seconds as 1h 0ms
     ✓ formats 7860 seconds as 2h11m 0ms
   ✓ telemetry-invariant (7)
     ✓ WS3-T4: bkit-telemetry-invariant — counters.verifyAttempt == count of plan-verify rows (7)
       ✓ invariant passes when verifyAttempt count matches plan-verify step count (1 attempt) 0ms
       ✓ invariant passes when verifyAttempt count matches plan-verify step count (3 attempts) 0ms
       ✓ fold deduplicates verifyAttempt counter by (repo, by.workflow, run.parentSha, counter.name) identity 0ms
       ✓ non-verifyAttempt counter rows do not count toward the invariant 0ms
       ✓ malformed JSONL lines are tolerated; invariant still passes over valid rows 0ms
       ✓ verifyAttempt counter.source must be shell-bus post-WS3 (structural trust tier) 0ms
       ✓ invariant holds with empty log (zero attempts == zero verify steps) 0ms
   ✓ mintTs (2)
     ✓ moves a whole-second clock reading 1 ms on 1ms
     ✓ follows `after` when the clock has not passed it, never landing on a whole second 0ms
   ✓ writerProblem (16)
     ✓ admits a listed subagent and the listed orchestrator 0ms
     ✓ admits a direct chat (utility) on decision rows 0ms
     ✓ admits a direct chat (utility) on deferral rows 0ms
     ✓ accepts a deferral row written by bkit-design-update 0ms
     ✓ admits a direct chat (utility) on knowledge rows 0ms
     ✓ accepts a knowledge row written by bkit-build-plan-tests 0ms
     ✓ admits any agent on knowledge rows, as a discovered gotcha 0ms
     ✓ admits a direct chat (utility) on friction rows 0ms
     ✓ admits a direct chat (utility) on compliance rows 0ms
     ✓ admits a direct chat (utility) on counter rows 0ms
     ✓ admits a direct chat (utility) on outcome rows 0ms
     ✓ refuses an unlisted subagent or orchestrator 0ms
     ✓ admits the auto orchestrator on friction rows 0ms
     ✓ holds model to subagent rows 0ms
     ✓ admits any author on an any-agent kind 0ms
     ✓ admits each closing workflow on the stats kinds, and refuses audit and any subagent 0ms
   ✓ writer sets in telemetry.ts match the jsonl.md table (9)
     ✓ every kind appears in exactly one ledger 0ms
     ✓ decisions / decision: the doc row names docs/decisions.jsonl and the same writers 1ms
     ✓ deferrals / deferral: the doc row names docs/deferrals.jsonl and the same writers 0ms
     ✓ failures / failure: the doc row names docs/failures.jsonl and the same writers 0ms
     ✓ knowledge / knowledge: the doc row names docs/knowledge.jsonl and the same writers 0ms
     ✓ friction / friction: the doc row names .bkit/friction.jsonl and the same writers 0ms
     ✓ stats / compliance: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
     ✓ stats / counter: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
     ✓ stats / outcome: the doc row names .bkit/stats.jsonl, a close-step writer and no subagent 0ms
   ✓ normalize — schema-1 rows to schema 2 (13)
     ✓ compliance: rule / result / evidence / parentSha move into run and rule; phase is dropped 0ms
     ✓ counter: counterName / Value / Source and parentSha move into counter and run 0ms
     ✓ outcome: run fields move into their blocks; the fields with no place are dropped 1ms
     ✓ chat: every schema-1 field lands in its block, and the totals hold 2ms
     ✓ run: every schema-1 field lands in its block, and the totals hold 1ms
     ✓ a keyed kind (deferral) moves its top fields into bkit / by and keeps its payload 0ms
     ✓ a row carrying schema passes through unchanged 0ms
     ✓ bkitVersion "none" becomes bkit.version null 0ms
     ✓ a non-object reads as an empty row 0ms
     ✓ phase is dropped, outcome redTests moves into build, any kind's parentSha into run 0ms
     ✓ chat: an opencode row's bash categories land on its lowercase bash tool 0ms
     ✓ chat: usage.total.tokens is the sum of its models, as a fresh scan writes it 0ms
     ✓ null or empty workflow / subagent / model are left out of by 0ms
   ✓ fold — schema-1 and schema-2 rows of one identity (1)
     ✓ fold the two into one entry; the newer ts wins whichever shape it has 0ms
   ✓ totals — validate refuses a total that does not match its parts (23)
     ✓ lines.total.added = code + tests + docs 0ms
     ✓ lines.total.deleted = code + tests + docs 0ms
     ✓ lines.total.files = code + tests + docs 0ms
     ✓ lines.total.changed = added + deleted 0ms
     ✓ time.totalMinutes = end - start, within 0.1 0ms
     ✓ chat time.activeMinutes = the sum of time.spans 0ms
     ✓ usage.*.tokens.read = input + cacheWrite + cacheRead 0ms
     ✓ usage.total.turns / tokens = the sum of usage.byModel 0ms
     ✓ usage.total.compactions = usage.main + every agent's usage 0ms
     ✓ accepts additive compactionRulesRereads and rejects mismatched totals while keeping older rows valid 0ms
     ✓ usage.total.context.peak = the max of usage.main and every agent instance 0ms
     ✓ agents.total.n = the sum of byAgent 0ms
     ✓ agents.total.errors = the sum of byAgent 0ms
     ✓ agents.byAgent.*.n = the length of its instances 0ms
     ✓ tools.total.calls = the sum of byTool 0ms
     ✓ tools.total.errors = the sum of byTool 0ms
     ✓ bkit.cli.total = the sum of byVerb 2ms
     ✓ steps.total.n = the sum of byStep 0ms
     ✓ steps.total.totalMinutes = the sum of byStep, within 0.1 per part 0ms
     ✓ steps.total.activeMinutes = the sum of byStep, within 0.1 per part 0ms
     ✓ totalsProblem sums groups 0ms
     ✓ build.redTests = steps.byStep["build-tests-red"].n 0ms
     ✓ build.challenge.findings.total = the sum of the four severities 0ms
   ✓ validate — schema-2 top section (18)
     ✓ refuses a row without schema: 3 0ms
     ✓ refuses a top-level bkitVersion 0ms
     ✓ refuses a top-level workflow 0ms
     ✓ refuses a top-level step 0ms
     ✓ refuses a top-level subagent 0ms
     ✓ refuses a top-level model 0ms
     ✓ refuses by.model without by.subagent 0ms
     ✓ accepts an outcome with time: null 0ms
     ✓ accepts bkit.version null on chat and run rows 0ms
     ✓ refuses bkit.version null on a compliance row 0ms
     ✓ refuses bkit.version null on a counter row 0ms
     ✓ refuses bkit.version null on a outcome row 0ms
     ✓ refuses bkit.version null on a friction row 0ms
     ✓ refuses bkit.version null on a deferral row 0ms
     ✓ refuses bkit.version null on a failure row 0ms
     ✓ refuses bkit.version null on a knowledge row 0ms
     ✓ refuses bkit.version null on a decision row 0ms
     ✓ refuses bkit.version null on a feature row 0ms
   ✓ verified model attribution (1)
     ✓ accepts verified unavailable model without confusing configured and observed models 0ms
   ✓ queryLedger — canonical winners before filtering (1)
     ✓ folds numeric timestamps and equal timestamp ties before filtering 1ms
   ✓ queryLedger — status default for rows with no status (3)
     ✓ a friction, deferral or failure winner with no status matches the OPEN filter 0ms
     ✓ a status-less winner whose newer row is CLOSED does not match OPEN 0ms
     ✓ defaultStatus gives OPEN for severity kinds, ACTIVE for decision and knowledge, none otherwise 0ms
   ✓ provenance compatibility through the ledger read paths (5)
     ✓ keeps a old row with no provenance row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a observed model row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a unavailable model row intact through validate, normalize, fold and compact 0ms
     ✓ keeps a unknown optional field row intact through validate, normalize, fold and compact 0ms
     ✓ diagnoses a row with no timestamp or no key instead of reading it as clean 0ms
   ✓ summary validation across all 11 kinds and legacy read tolerance (2)
     ✓ validate requires a single-line non-empty summary across all 11 kinds with no length cap 1ms
     ✓ older rows without summary remain readable through parse fold and queryLedger 2ms
   ✓ queryLedger — composite stats identity on empty or blank key fields (1)
     ✓ queryLedger matches composite identity when a stats row carries an empty string key 0ms
   ✓ validate — compactionRulesRereads requires compactions (2)
     ✓ rejects compactionRulesRereads when compactions is omitted 0ms
     ✓ rejects compactionRulesRereads when compactions is omitted on outcome and chat rows 0ms
   ✓ validate — chat usage.byRun object maps and sub-blocks (1)
     ✓ rejects malformed compaction fields inside chat usage.byRun object maps and sub-blocks 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/telemetry.test.ts > outcome — shape and inline-jq parity > validate accepts outcome.models entries and refuses an unknown role or source
AssertionError: "not an array": expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/ledgers/telemetry.test.ts:1594:49
    1592|     for (const models of refused) {
    1593|       const result = validate(outcomeEvent({ models }));
    1594|       expect(result.ok, JSON.stringify(models)).toBe(false);
       |                                                 ^
    1595|       expect(result.reason, JSON.stringify(models)).toContain("models"…
    1596|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 313 passed (314)
   Start at  17:03:16
   Duration  838ms (tests 87%, setup 5%, import 5%, transform 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-b4zpSa/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/render/models.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/render/models.test.ts

```

## Runner output — `.bkit/core/engine/render/models.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/render/models.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ❯ .bkit/core/engine/render/models.test.ts (39 tests | 2 failed) 52ms
   ✓ parseModelLookup (5)
     ✓ parses one row per agent file in .bkit/prompts/ 3ms
     ✓ all .bkit/prompts/ files have a lookup row 10ms
     ✓ parses model lookup from inline table string 1ms
     ✓ strips backticks from model values (table cells use backtick-wrapped values) 1ms
     ✓ all parsed model values have no backticks 1ms
   ✓ parseEffortMap (5)
     ✓ parses Default | Claude | Cursor | OpenCode 0ms
     ✓ effort columns are keyed on program, not gateway 0ms
     ✓ a gateway key is rejected — the axes must not be mixed 1ms
     ✓ opencode columns ceiling out above low (never below the Default rung) 0ms
     ✓ Claude / Cursor columns are identity with Default 0ms
   ✓ buildOpencodeModelLookup — default column reader (5)
     ✓ parses one row per agent file in .bkit/prompts/ 1ms
     ✓ all .bkit/prompts/ files have an opencode model entry 3ms
     ✓ count matches parseModelLookup count (same catalog) 1ms
     ✓ parses the provider model column from inline table string 0ms
     ✓ all parsed opencode model values have no backticks 1ms
   ✓ buildOpencodeModelLookup — per-provider model resolution (9)
     ✓ openrouter: v4.1-flash-1017 opus+sonnet, glm-5.3-flash haiku, gpt-6.1-sol key gates 1ms
     ✓ openrouter: key gates are gpt-6.1-sol; kimi-k3 and frozen v4-pro slugs stay off the column 1ms
     ✓ openrouter: no Claude model is pinned in the column 1ms
     ✓ ollama (cloud): deepseek-v4.1-flash:1017 on every tier and the key gates 1ms
     ✓ every allowlisted provider ships a curated column 2ms
     ✓ openai (the Codex gateway) ships a column even though it is not an opencode provider 1ms
     ✓ unknown provider throws — no column, no substitute 0ms
     ✓ opencode-zen: curated OpenCode Zen column (opencode/<id> — models.dev built-in id) 2ms
     ✓ opencode-go: curated OpenCode Go column (deepseek-v4.1-flash / gemini-4-argon) 1ms
   ✓ model overrides (consumer-owned, below bkit:end) (7)
     ✓ parses override rows; ignores header + separator 1ms
     ✓ ignores override rows inside the managed block (only below bkit:end counts) 0ms
     ✓ a bkit:end quoted in prose inside the managed block does not open the override region 0ms
     ✓ returns [] when file/section absent 0ms
     ✓ applies only matching-provider rows to known agents (in place) 0ms
     ✓ unknown agent override reported 0ms
     ✓ provider key is matched case-insensitively and does not cross providers 0ms
   ✓ parseModelLookupForColumn regression — header-addressed (2)
     ✓ cursor column resolves to the same values as parseModelLookup (no positional shift) 1ms
     ✓ returns a different set of values for 'opencode model' vs 'Cursor model' 1ms
   ✓ opencodeProviderId — bkit key → opencode-side provider id (4)
     ✓ passes through custom providers (key === opencode id) 0ms
     ✓ opencode-zen CLI key maps to built-in gateway id 'opencode' (models.dev) 0ms
     ✓ opencode-go CLI key maps to built-in gateway id 'opencode-go' 0ms
     ✓ passes through an unknown key unchanged (defensive) 0ms
   ❯ configuredModel — the installed agent file's model and effort (2)
     × configuredModel reads each host's installed agent model and effort, and returns null for a missing or unreadable file without exiting 7ms
     × configuredModel reads OpenCode variant and Codex model_reasoning_effort as the effort 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/render/models.test.ts > configuredModel — the installed agent file's model and effort > configuredModel reads each host's installed agent model and effort, and returns null for a missing or unreadable file without exiting
TypeError: configuredModel is not a function
 ❯ .bkit/core/engine/render/models.test.ts:524:16
    522|     try {
    523|       noExit(() => {
    524|         expect(configuredModel(root, "claude-code", AGENT)).toEqual({
       |                ^
    525|           model: "claude-sonnet-5-5",
    526|           effort: "medium",
 ❯ noExit .bkit/core/engine/render/models.test.ts:507:14
 ❯ .bkit/core/engine/render/models.test.ts:523:7

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/render/models.test.ts > configuredModel — the installed agent file's model and effort > configuredModel reads OpenCode variant and Codex model_reasoning_effort as the effort
TypeError: configuredModel is not a function
 ❯ .bkit/core/engine/render/models.test.ts:579:16
    577|     try {
    578|       noExit(() => {
    579|         expect(configuredModel(root, "opencode", AGENT)).toEqual({
       |                ^
    580|           model: "openrouter/deepseek/deepseek-v4.1-flash-1017",
    581|           effort: "max",
 ❯ noExit .bkit/core/engine/render/models.test.ts:507:14
 ❯ .bkit/core/engine/render/models.test.ts:578:7

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 37 passed (39)
   Start at  17:03:19
   Duration  441ms (tests 34%, transform 31%, setup 24%, import 9%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-DUPIx6/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/analysis.test.ts

```

## Runner output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/analysis.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ❯ .bkit/core/engine/commands/analysis.test.ts (40 tests | 1 failed) 45ms
   ✓ newFailuresThisRun — per-run delta over cumulative totals (5)
     ✓ a flat cumulative total is NOT a new failure each run 2ms
     ✓ a rising total marks exactly the run that raised it 1ms
     ✓ deltas are per-repo — another repo's ledger must not leak in 0ms
     ✓ a falling total is not an error run — triage folding duplicates away 0ms
     ✓ uses the newest prior row, not file order 0ms
   ✓ computeRegression — #183 size↔outcome (WS4-T3) (9)
     ✓ computes error rate per size bucket 1ms
     ✓ dispatch-size threshold is the first bucket with errorRate > 50% 0ms
     ✓ defaults dispatch-size threshold to 1000 when no bucket exceeds 50% 0ms
     ✓ counts an outcome row as trusted when a shell-bus counter row shares its repo, workflow and parentSha 1ms
     ✓ counts an outcome row with no counter row as untrusted 0ms
     ✓ counts an outcome row as untrusted when its matching counter row is model-self-report 0ms
     ✓ does not trust an outcome row because of a shell-bus counter from another parentSha, workflow or repo 0ms
     ✓ counts an outcome row without a parentSha as untrusted 0ms
     ✓ handles empty input 0ms
   ✓ computeComplianceRates — per-rule compliance (WS4-T3, WS-2→WS-4 edge) (3)
     ✓ computes pass rate per rule from kind:compliance rows 1ms
     ✓ returns empty array for no compliance rows 1ms
     ✓ handles all-fail rule 0ms
   ✓ computeVersionCompliance (1)
     ✓ computes per-bkit.version compliance trend 10ms
   ✓ computeDeferralDiscipline (6)
     ✓ rates unjustified deferrals per (subagent, model) 1ms
     ✓ splits one subagent across the models that ran it 0ms
     ✓ attributes orchestrator-written rows to the workflow 0ms
     ✓ buckets a missing reason as unspecified, not as a justification 0ms
     ✓ ranks the worst offender first 0ms
     ✓ returns nothing when no deferrals exist 0ms
   ✓ computeElapsedStats (3)
     ✓ computes mean/p50/min/max over time.totalMinutes 0ms
     ✓ leaves out rows whose time is null (start unknown) 0ms
     ✓ handles empty input 0ms
   ✓ computeChallengeGate (1)
     ✓ counts build runs by challenge size, leaving out runs with no gate 0ms
   ❯ computeRunFigures — hosts (1)
     × computeRunFigures lists one host row per run from outcome.models and none when no row has models 6ms
   ✓ computeCounts (2)
     ✓ counts by kind, by.workflow, repo 1ms
     ✓ counts a direct chat's rows of a kind apart from workflow rows 0ms
   ✓ runAnalysis — full report (WS4-T3) (9)
     ✓ produces a report from JSONL files on disk 2ms
     ✓ matches counter rows to outcome rows by parentSha on rows written without schema 1ms
     ✓ reports a direct chat's outcome, counter and compliance rows apart from workflow rows 2ms
     ✓ handles missing files gracefully 0ms
     ✓ folds deferral rows from a ledger path into the discipline rate 1ms
     ✓ aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs 1ms
     ✓ ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent 2ms
     ✓ resolves outcome compaction pairs from one scope and ignores non-integer compaction values 1ms
     ✓ counts harvested chat rows with empty, object-map, and null usage.byRun 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeRunFigures — hosts > computeRunFigures lists one host row per run from outcome.models and none when no row has models
AssertionError: expected undefined to deeply equal [ { workflow: 'build', …(5) }, …(1) ]

- Expected:
[
  {
    "effort": "high",
    "host": "codex",
    "model": "gpt-6.1",
    "run": "sha-1700000000000",
    "source": "read",
    "workflow": "build",
  },
  {
    "effort": null,
    "host": "antigravity",
    "model": null,
    "run": "sha-1700000100000",
    "source": "matched",
    "workflow": "plan",
  },
]

+ Received:
undefined

 ❯ .bkit/core/engine/commands/analysis.test.ts:600:27
    598|
    599|     const figures = computeRunFigures([build, plan, older], [], []);
    600|     expect(figures.hosts).toEqual([
       |                           ^
    601|       {
    602|         workflow: "build",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 39 passed (40)
   Start at  17:03:21
   Duration  358ms (tests 41%, setup 33%, import 11%, transform 11%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-YcgDyH/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/stats.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/stats.test.ts

```

## Runner output — `.bkit/core/engine/commands/stats.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/stats.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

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

 ❯ .bkit/core/engine/commands/stats.test.ts (14 tests | 1 failed) 37ms
   ❯ bkit stats (14)
     ✓ reports close-time rows and leaves chat / run rows out 4ms
     ✓ counts a held outcome row in its kind total 1ms
     ✓ prints each table unpadded under a prettier-ignore marker 1ms
     ✓ counts build challenges by size, small ones having skipped challenge-1 1ms
     ✓ shows each agent type's context peak against the 160000-token cap 1ms
     × renderStatsMarkdown shows host, model and effort per run 16ms
     ✓ says there is no context data when no outcome row records any 1ms
     ✓ renders post-compaction rules re-reads counts and rate when compactions are recorded 1ms
     ✓ reports a direct chat's outcome rows in their own section, never in the workflow figures 1ms
     ✓ says a direct chat wrote no run rows when none exist 1ms
     ✓ says there are no rows yet when the ledger is missing 1ms
     ✓ never reads harvest/ 1ms
     ✓ writes .bkit/stats.md, and the same ledgers give the same file 2ms
     ✓ opens with a rules box that marks the file generated 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/stats.test.ts > bkit stats > renderStatsMarkdown shows host, model and effort per run
AssertionError: # bkit stats

header

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 2 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |
| plan | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 2 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 2 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.
: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/stats.test.ts:197:7
    195|       lines.some((l) => /^### .*host/i.test(l)),
    196|       md,
    197|     ).toBe(true);
       |       ^
    198|     const buildRow = lines.find((l) => l.startsWith("| build |"));
    199|     expect(buildRow, md).toBeDefined();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 13 passed (14)
   Start at  17:03:23
   Duration  623ms (import 44%, transform 37%, setup 9%, tests 9%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-YyzsK0/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
