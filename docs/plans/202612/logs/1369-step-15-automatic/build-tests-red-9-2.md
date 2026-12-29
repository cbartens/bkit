Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 9, attempt 2

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 24 | `scripts/harvest/bkit-harvest.test.mjs` "folds duplicate CI-dispatched outcome rows without double-counting testProof totals in harvest stats report" | red | failure: Expected values to be strictly deep-equal: + actual - expected [ + '\| 4 \| 16 \| 8 \| 4 \| 4 \| 4 \| 0 \| 4 \| 0 \| 0 \| 0 \| 4 \| file-missing=5, lock-refused=7, shared-stack=2 \|' - '\| 1 \| 2 \| 2 \| 1 \| 1 \| 1 \| 0 \| 1 \| 0 \| 0 \| 0 \| 1 \| shared-stack=1 \|' ] |

## Gaps

None.

## Lint output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/harvest/bkit-harvest.test.mjs

Found 0 warnings and 0 errors.
Finished in 72ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/harvest/bkit-harvest.test.mjs

bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.329583ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (0.502833ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.277875ms)
  ✔ modelFamily gives one name per model across hosts (0.131167ms)
  ✔ versionAt is null before the first recorded version (0.067959ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (6.417667ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (26.986958ms)
  ✔ a second scan appends nothing when the chats are unchanged (0.316125ms)
  ✔ a stored chat row without the split across runs is read again (1.108042ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (0.8265ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (1.349125ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (1.53825ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (1.338ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (1.399375ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (0.941458ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.084834ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (5.932958ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (7.924916ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (4.164125ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (2.46525ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.071666ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.126042ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.238583ms)
  ✔ splitRuns keeps a close step written after the end row in its run (1.378916ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.101083ms)
  ✔ derives held from a workflow-done row ending held (0.030375ms)
  ✔ keeps a normal done run as done (0.030291ms)
  ✔ counts held runs in the workflow report (0.919292ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (7.997958ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (23.441584ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (1.068209ms)
  ✔ the plan shape report reads a group plan (0.656833ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.154333ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (22.34725ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (0.345166ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (191.219666ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.065167ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (0.683ms)
  ✔ plan marker and fence regexes are the TS parser's (0.1365ms)
  ✔ buildFacts keys verify rounds by group (0.191333ms)
  ✔ buildFacts still reads an old subPlan run (0.16475ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (0.755458ms)
  ✔ planShape reads groups (0.43675ms)
  ✔ planShape still reads an old sub-plan run (0.367875ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (0.524042ms)
  ✔ validateTotals accepts every row the scans wrote (0.2155ms)
  ✔ validateTotals refuses each kind of mismatched total (2.597ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.266167ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.238917ms)
  ✔ a schema-2 chat row reads with context names (0.068041ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.216542ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.055416ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.052834ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.051ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.141125ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (0.765666ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.182292ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.260709ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.075334ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.15225ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.05775ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.059625ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.226583ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.024584ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.091667ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.103375ms)
  ✔ run usage splits one chat by turn time (0.305666ms)
  ✔ agent instance records context at turn 10 (0.074208ms)
  ✔ plan reads count full and partial (0.253834ms)
  ✔ run row records owner waits and stops (0.562833ms)
  ✔ MARK_ROWS is the engine's (0.161541ms)
  ✔ report shows per-run tokens and owner waits (0.521583ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (5.820375ms)
  ✔ writableRows skips a chat or run row missing a summary (0.400708ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (0.291167ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.212666ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (10.018334ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (16.973333ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (36.827667ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (47.7625ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (8.966917ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (0.614792ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.178542ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (0.637125ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (0.387834ms)
  ✔ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (0.638084ms)
  ✔ validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest (0.105542ms)
  ✔ surfaces outcome.build.testProof counters in harvest stats report (0.23125ms)
  ✖ folds duplicate CI-dispatched outcome rows without double-counting testProof totals in harvest stats report (12.209417ms)
✖ bkit-harvest (626.874917ms)
ℹ tests 90
ℹ suites 0
ℹ pass 88
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 718.237375

✖ failing tests:

test at scripts/harvest/bkit-harvest.test.mjs:103:8
✖ folds duplicate CI-dispatched outcome rows without double-counting testProof totals in harvest stats report (12.209417ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
  + actual - expected
  
    [
  +   '| 4 | 16 | 8 | 4 | 4 | 4 | 0 | 4 | 0 | 0 | 0 | 4 | file-missing=5, lock-refused=7, shared-stack=2 |'
  -   '| 1 | 2 | 2 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 1 | shared-stack=1 |'
    ]
  
      at TestContext.<anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/scripts/harvest/bkit-harvest.test.mjs:4440:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at TestContext.test (node:internal/test_runner/test:400:20)
      at test (/Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/scripts/harvest/bkit-harvest.test.mjs:103:8)
      at <anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic/scripts/harvest/bkit-harvest.test.mjs:4322:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: [ '| 4 | 16 | 8 | 4 | 4 | 4 | 0 | 4 | 0 | 0 | 0 | 4 | file-missing=5, lock-refused=7, shared-stack=2 |' ],
    expected: [ '| 1 | 2 | 2 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 1 | shared-stack=1 |' ],
    operator: 'deepStrictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
