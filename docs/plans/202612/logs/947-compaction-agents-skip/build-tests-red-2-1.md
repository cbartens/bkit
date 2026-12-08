Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/947-compaction-agents-skip-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "delivers compact advisory once when an existing session state file cannot be overwritten" | red | failure: expected '' to be '[bkit] Your context was just summaris…' // Object.is equality |
| 7 | `scripts/harvest/bkit-harvest.test.mjs` "ignores non-read shell commands mentioning .agents/rules.md after compaction" | red | failure: Expected values to be strictly equal: 1 !== 0 |
| 8 | `.bkit/core/engine/commands/analysis.test.ts` "ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent" | red | failure: expected '[bkit-analysis] Telemetry rows: 3 \| m…' to contain '[bkit-analysis] (workflow) Post-compa…' |
| 9 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks" | red | failure: expected 493 to be 448 // Object.is equality |
| 10 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe" | red | failure: promise rejected "TypeError: Cannot destructure property 'e…" instead of resolving |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 422ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts (23 tests | 3 failed) 1791ms
   ✓ opencode plugin — the rules-read advisory (8)
     ✓ opencode plugin appends the rules advisory to the first tool result 18ms
     ✓ opencode plugin appends nothing on the second call in the same session 3ms
     ✓ opencode plugin fails open on a malformed hook input 3ms
     ✓ opencode plugin keeps the advisory for the next call when the first result is missing 3ms
     ✓ the 1.x driver delivers the same advisory once per session 3ms
     ✓ the 1.x driver keeps the advisory when the first output is not an object 4ms
     ✓ opencode plugin advises once per session when no state dir can be written 5ms
     ✓ opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended 17ms
   ✓ codex hook — the rules-read advisory (5)
     ✓ codex hook writes the rules advisory as additionalContext once per session 219ms
     ✓ codex hook fails open on an empty payload 93ms
     ✓ an unknown session id still yields the advisory once and never throws 137ms
     ✓ an unwritable state dir returns the advisory once per session, not on every call 308ms
     ✓ codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise 204ms
   ✓ antigravity hook — the rules-read advisory (3)
     ✓ antigravity hook injects systemMessage once on SessionStart and suppresses repeat / PreToolUse 206ms
     ✓ antigravity hook falls back to deny-once on PreToolUse when SessionStart has not run 149ms
     ✓ the antigravity retry store never persists a raw command line 138ms
   ✓ every rendered advisory hook (1)
     ✓ every rendered advisory hook names .agents/rules.md and not AGENTS.md 146ms
   ✓ the shared rules-read advisory (3)
     ✓ the shared advisory names .agents/rules.md and not AGENTS.md 1ms
     ✓ the shell part and the JS part hold the byte-identical advisory string 2ms
     ✓ RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte 0ms
   ❯ group 2 — post-compaction advisory resilience and state-dir hardening (3)
     × delivers compact advisory once when an existing session state file cannot be overwritten 24ms
     × refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks 78ms
     × opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe 20ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > group 2 — post-compaction advisory resilience and state-dir hardening > delivers compact advisory once when an existing session state file cannot be overwritten
AssertionError: expected '' to be '[bkit] Your context was just summaris…' // Object.is equality

- Expected
+ Received

- [bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:719:56
    717|       const res2: { content: { type: string; text: string }[] } = { co…
    718|       await afterA({ tool: "read", sessionID: s1, status: "completed",…
    719|       expect(res2.content.map((p) => p.text).join("")).toBe(compactAdv…
       |                                                        ^
    720|
    721|       const res3: { content: { type: string; text: string }[] } = { co…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > group 2 — post-compaction advisory resilience and state-dir hardening > refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks
AssertionError: expected 493 to be 448 // Object.is equality

- Expected
+ Received

- 448
+ 493

 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:803:55
    801|       const stateDirMode = path.join(tmpMode, STATE_DIR_NAME);
    802|       const stateFileMode = path.join(stateDirMode, `${safeKey(sMode)}…
    803|       expect(fs.lstatSync(stateDirMode).mode & 0o777).toBe(0o700);
       |                                                       ^
    804|       expect(fs.lstatSync(stateFileMode).mode & 0o777).toBe(0o600);
    805|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts > group 2 — post-compaction advisory resilience and state-dir hardening > opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe
AssertionError: promise rejected "TypeError: Cannot destructure property 'e…" instead of resolving
 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:925:31
    923|     const v1Hooks = await freshPlugin.server();
    924|     const v1Event = requireHookFn(v1Hooks["event"], "event");
    925|     await expect(v1Event(null)).resolves.toBeUndefined();
       |                               ^
    926|
    927|     const hooks: Record<string, HookFn> = {};

Caused by: TypeError: Cannot destructure property 'event' of '(intermediate value)(intermediate value)(intermediate value)' as it is null.
 ❯ bkitRulesEventV1 ../../../../../../../private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-hooks-tmp-ofyuqW/bkit-rules-gDd048/bkit-rules-failopen-1796191207172.mjs:179:35
 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:171:19
 ❯ .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:925:18

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 20 passed (23)
   Start at  16:00:05
   Duration  2.19s (tests 91%, transform 5%, setup 3%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-TbrTFq/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/harvest/bkit-harvest.test.mjs

Found 0 warnings and 0 errors.
Finished in 239ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/harvest/bkit-harvest.test.mjs

bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (1.063ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.358583ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.841958ms)
  ✔ modelFamily gives one name per model across hosts (0.409583ms)
  ✔ versionAt is null before the first recorded version (0.170625ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (24.592417ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (105.9425ms)
  ✔ a second scan appends nothing when the chats are unchanged (2.683333ms)
  ✔ a stored chat row without the split across runs is read again (13.53475ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (26.55125ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (24.258125ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (16.919125ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (18.553375ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (27.491334ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (22.62825ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.794208ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (19.966958ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (31.625917ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (14.817375ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (13.832416ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.3665ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.490958ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.752042ms)
  ✔ splitRuns keeps a close step written after the end row in its run (7.1865ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (1.025334ms)
  ✔ derives held from a workflow-done row ending held (0.150167ms)
  ✔ keeps a normal done run as done (0.11875ms)
  ✔ counts held runs in the workflow report (5.298583ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (36.663708ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (108.095291ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (4.705875ms)
  ✔ the plan shape report reads a group plan (2.794125ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.8995ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (83.261167ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (0.998917ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (694.04825ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.248625ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (2.465625ms)
  ✔ plan marker and fence regexes are the TS parser's (0.593125ms)
  ✔ buildFacts keys verify rounds by group (0.826834ms)
  ✔ buildFacts still reads an old subPlan run (0.866833ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (3.603791ms)
  ✔ planShape reads groups (2.527375ms)
  ✔ planShape still reads an old sub-plan run (2.0895ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (2.462ms)
  ✔ validateTotals accepts every row the scans wrote (0.900834ms)
  ✔ validateTotals refuses each kind of mismatched total (12.181417ms)
  ✔ the writer skips a row that fails validateTotals and says why (1.319459ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.953ms)
  ✔ a schema-2 chat row reads with context names (0.345375ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.938ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.204667ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.223209ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.176209ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.616708ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (3.44375ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (1.107916ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (1.053625ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.72425ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (1.804042ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.43075ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.298041ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (1.063ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.113375ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.405916ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.462125ms)
  ✔ run usage splits one chat by turn time (1.43175ms)
  ✔ agent instance records context at turn 10 (0.3855ms)
  ✔ plan reads count full and partial (0.748542ms)
  ✔ run row records owner waits and stops (2.342125ms)
  ✔ MARK_ROWS is the engine's (0.717084ms)
  ✔ report shows per-run tokens and owner waits (2.235ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (17.108458ms)
  ✔ writableRows skips a chat or run row missing a summary (3.128708ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (1.361334ms)
  ✖ ignores non-read shell commands mentioning .agents/rules.md after compaction (1.643958ms)
✖ bkit-harvest (1550.088167ms)
ℹ tests 77
ℹ suites 0
ℹ pass 75
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1682.526375

✖ failing tests:

test at scripts/harvest/bkit-harvest.test.mjs:95:8
✖ ignores non-read shell commands mentioning .agents/rules.md after compaction (1.643958ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  
  1 !== 0
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip/scripts/harvest/bkit-harvest.test.mjs:3481:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at TestContext.test (node:internal/test_runner/test:380:20)
      at test (file:///Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip/scripts/harvest/bkit-harvest.test.mjs:95:8)
      at file:///Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip/scripts/harvest/bkit-harvest.test.mjs:3462:7
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: 1,
    expected: 0,
    operator: 'strictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/analysis.test.ts

Found 0 warnings and 0 errors.
Finished in 238ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/analysis.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/947-compaction-agents-skip

 ❯ .bkit/core/engine/commands/analysis.test.ts (37 tests | 1 failed) 133ms
   ✓ newFailuresThisRun — per-run delta over cumulative totals (5)
     ✓ a flat cumulative total is NOT a new failure each run 7ms
     ✓ a rising total marks exactly the run that raised it 2ms
     ✓ deltas are per-repo — another repo's ledger must not leak in 1ms
     ✓ a falling total is not an error run — triage folding duplicates away 1ms
     ✓ uses the newest prior row, not file order 1ms
   ✓ computeRegression — #183 size↔outcome (WS4-T3) (9)
     ✓ computes error rate per size bucket 1ms
     ✓ dispatch-size threshold is the first bucket with errorRate > 50% 1ms
     ✓ defaults dispatch-size threshold to 1000 when no bucket exceeds 50% 1ms
     ✓ counts an outcome row as trusted when a shell-bus counter row shares its repo, workflow and parentSha 2ms
     ✓ counts an outcome row with no counter row as untrusted 1ms
     ✓ counts an outcome row as untrusted when its matching counter row is model-self-report 1ms
     ✓ does not trust an outcome row because of a shell-bus counter from another parentSha, workflow or repo 1ms
     ✓ counts an outcome row without a parentSha as untrusted 1ms
     ✓ handles empty input 1ms
   ✓ computeComplianceRates — per-rule compliance (WS4-T3, WS-2→WS-4 edge) (3)
     ✓ computes pass rate per rule from kind:compliance rows 2ms
     ✓ returns empty array for no compliance rows 2ms
     ✓ handles all-fail rule 1ms
   ✓ computeVersionCompliance (1)
     ✓ computes per-bkit.version compliance trend 15ms
   ✓ computeDeferralDiscipline (6)
     ✓ rates unjustified deferrals per (subagent, model) 5ms
     ✓ splits one subagent across the models that ran it 2ms
     ✓ attributes orchestrator-written rows to the workflow 1ms
     ✓ buckets a missing reason as unspecified, not as a justification 1ms
     ✓ ranks the worst offender first 1ms
     ✓ returns nothing when no deferrals exist 1ms
   ✓ computeElapsedStats (3)
     ✓ computes mean/p50/min/max over time.totalMinutes 9ms
     ✓ leaves out rows whose time is null (start unknown) 4ms
     ✓ handles empty input 1ms
   ✓ computeChallengeGate (1)
     ✓ counts build runs by challenge size, leaving out runs with no gate 1ms
   ✓ computeCounts (2)
     ✓ counts by kind, by.workflow, repo 5ms
     ✓ counts a direct chat's rows of a kind apart from workflow rows 2ms
   ❯ runAnalysis — full report (WS4-T3) (7)
     ✓ produces a report from JSONL files on disk 9ms
     ✓ matches counter rows to outcome rows by parentSha on rows written without schema 3ms
     ✓ reports a direct chat's outcome, counter and compliance rows apart from workflow rows 5ms
     ✓ handles missing files gracefully 2ms
     ✓ folds deferral rows from a ledger path into the discipline rate 6ms
     ✓ aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs 5ms
     × ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent 22ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > runAnalysis — full report (WS4-T3) > ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent
AssertionError: expected '[bkit-analysis] Telemetry rows: 3 | m…' to contain '[bkit-analysis] (workflow) Post-compa…'

- Expected
+ Received

- [bkit-analysis] (workflow) Post-compaction rules re-reads: 2/2 (100.0%)
+ [bkit-analysis] Telemetry rows: 3 | malformed: 0
+ [bkit-analysis] Kinds: {"outcome":{"workflow":2,"utility":0},"chat":{"workflow":1,"utility":0}}
+ [bkit-analysis] Workflows: {"ship":2,"build":1}
+ [bkit-analysis] [workflow] Run outcomes: 2 | Compliance rows: 0
+ [bkit-analysis] [workflow] Duration (min): mean=60.0 | p50=60.0 | min=60 | max=60
+ [bkit-analysis] [workflow] #183 Size↔outcome regression (dispatch-size threshold: 1000 lines added):
+   S (50–199): 2 runs, 0 errors (0.0%)
+ [bkit-analysis] [workflow] counter.source trust: shell-bus=0 (trusted) | model-self-report=2 (untrusted)
+ [bkit-analysis] (workflow) Post-compaction rules re-reads: 2/9 (22.2%)
+ [bkit-analysis] [utility] Run outcomes: 0 | Compliance rows: 0
+ [bkit-analysis] [utility] #183 Size↔outcome regression (dispatch-size threshold: 1000 lines added):
+ [bkit-analysis] [utility] counter.source trust: shell-bus=0 (trusted) | model-self-report=0 (untrusted)
+ [bkit-analysis] (utility) Post-compaction rules re-reads: 0/0 (n/a)

 ❯ .bkit/core/engine/commands/analysis.test.ts:871:49
    869|
    870|     const legacyReport = runAnalysis([legacyMixPath]);
    871|     expect(legacyReport.reportLines.join("\n")).toContain(
       |                                                 ^
    872|       "[bkit-analysis] (workflow) Post-compaction rules re-reads: 2/2 …
    873|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 36 passed (37)
   Start at  16:00:13
   Duration  529ms (tests 42%, transform 35%, setup 14%, import 7%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-oilicY/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
