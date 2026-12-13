Enforced: true
Red: 1
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1208-record-each-workflow-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `scripts/harvest/bkit-harvest.test.mjs` "harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes" | red | failure: the fixture home scripts/harvest/fixtures/five-hosts exists |
| 11 | `scripts/harvest/bkit-harvest.test.mjs` "the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent" | passed-accepted | passes; accepted by the tests step: listCodex in .bkit/core/engine/shared/chats.ts:889 already keys each rollout by session_meta.payload.id and keeps only the biggest copy across sessions/, the .jsonl.zst copy and archived_sessions/, and groupByRoot (chats.ts:596) folds the subagent under its parent, so on this synthetic home no chat or call is counted twice; the real-home Codex jump the task investigates is not reproduced by copies alone |

## Gaps

None.

## Lint output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/harvest/bkit-harvest.test.mjs

```

## Runner output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/harvest/bkit-harvest.test.mjs

bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.976792ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.637292ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.929083ms)
  ✔ modelFamily gives one name per model across hosts (0.395666ms)
  ✔ versionAt is null before the first recorded version (0.186667ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (25.07775ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (100.142708ms)
  ✔ a second scan appends nothing when the chats are unchanged (0.90025ms)
  ✔ a stored chat row without the split across runs is read again (4.572333ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (2.957917ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (4.859959ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (4.97075ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (4.102375ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (5.392042ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (3.235417ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.424542ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (14.505375ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (17.690709ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (10.484208ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (8.144292ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.405416ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.523416ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.911ms)
  ✔ splitRuns keeps a close step written after the end row in its run (4.53ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.356833ms)
  ✔ derives held from a workflow-done row ending held (0.104625ms)
  ✔ keeps a normal done run as done (0.102958ms)
  ✔ counts held runs in the workflow report (3.271958ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (29.714042ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (88.375625ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (3.375208ms)
  ✔ the plan shape report reads a group plan (2.510417ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.522208ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (75.092625ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (1.051458ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (571.2485ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.153125ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (2.132041ms)
  ✔ plan marker and fence regexes are the TS parser's (0.557041ms)
  ✔ buildFacts keys verify rounds by group (0.714ms)
  ✔ buildFacts still reads an old subPlan run (0.593584ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (2.206917ms)
  ✔ planShape reads groups (1.665ms)
  ✔ planShape still reads an old sub-plan run (1.447583ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (1.818667ms)
  ✔ validateTotals accepts every row the scans wrote (0.705375ms)
  ✔ validateTotals refuses each kind of mismatched total (9.012542ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.753ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.656834ms)
  ✔ a schema-2 chat row reads with context names (0.165542ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.582416ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.151084ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.141ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.122375ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.321333ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (1.980958ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.500583ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.662291ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.174416ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.399083ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.151208ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.163709ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.894458ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.127292ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.323833ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.339167ms)
  ✔ run usage splits one chat by turn time (0.858958ms)
  ✔ agent instance records context at turn 10 (0.20875ms)
  ✔ plan reads count full and partial (0.742666ms)
  ✔ run row records owner waits and stops (1.595875ms)
  ✔ MARK_ROWS is the engine's (0.417583ms)
  ✔ report shows per-run tokens and owner waits (1.571708ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (18.398667ms)
  ✔ writableRows skips a chat or run row missing a summary (1.223292ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (0.907958ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.614417ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (21.082875ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (37.795792ms)
  ✖ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (16.491334ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (22.898625ms)
✖ bkit-harvest (1300.477542ms)
ℹ tests 81
ℹ suites 0
ℹ pass 79
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1546.256791

✖ failing tests:

test at scripts/harvest/bkit-harvest.test.mjs:98:8
✖ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (16.491334ms)
  AssertionError [ERR_ASSERTION]: the fixture home scripts/harvest/fixtures/five-hosts exists
      at TestContext.test.needsSqlite (/Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow/scripts/harvest/bkit-harvest.test.mjs:3626:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at TestContext.test (node:internal/test_runner/test:400:20)
      at test (/Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow/scripts/harvest/bkit-harvest.test.mjs:98:8)
      at <anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow/scripts/harvest/bkit-harvest.test.mjs:3625:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
