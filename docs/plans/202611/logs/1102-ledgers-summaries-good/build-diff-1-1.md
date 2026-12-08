diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 0c5d623f5..1cd163ec0 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -148,17 +148,17 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 <!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
-| `counter` | `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
-| `compliance` | `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
-| `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary?`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
-| `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary?`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
-| `failure` | `key`, `category?` (§ Categories; `"testing"` = flaky / intermittent test), `summary?`, `severity`, `description`, `rootCause?`, `remediation?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append). |
+| `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
+| `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
+| `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
+| `failure` | `key`, `category?` (§ Categories; `"testing"` = flaky / intermittent test), `summary`, `severity`, `description`, `rootCause?`, `remediation?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append). |
 | `knowledge` | `key`, `summary`, `description?`, `rootCause?`, `remediation?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
 | `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
-| `chat` | `key` (`<platform>:<session id>`); `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions}, main:{turns, tokens, context:{peak}, compactions, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Antigravity, Cursor); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
-| `run` | `key` (`<fid>:<workflow>:<start>`); `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
-| `feature` | `key` (the FID), `category` (§ Categories), `summary?`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
+| `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions}, main:{turns, tokens, context:{peak}, compactions, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Antigravity, Cursor); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
+| `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
+| `feature` | `key` (the FID), `category` (§ Categories), `summary`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
 
 ## Who Wrote It — `by.step` vs `by.subagent` vs `by.model`
 
@@ -223,13 +223,13 @@ The prune gates, in order:
 
 ## Summary vs Description
 
-The kinds with both fields are `friction`, `deferral`, `failure`, `knowledge`, `decision` and `feature`.
+Every new entry across all 11 ledger kinds requires a single-line, one-sentence `summary` with no hard character cap, while older rows without `summary` remain readable through `parse()`, `fold()` and `bkit ledgers query`. The kinds that also carry `description` are `friction`, `deferral`, `failure`, `knowledge`, `decision` and `feature`.
 
-- **`summary`:** Write one sentence that says what the row is about and when it applies.
+- **`summary`:** Write one sentence on one line, with no character cap, that says what the row is about and when it applies.
   - A reader of the brief listing (§ Read Idiom) sees only this sentence, and opens the row only when the sentence shows that the row bears on the task.
-  - Name the thing affected (the command, file, tool or step) and the condition or symptom under which the row applies. A topic label alone, such as `Token rotation`, does not say when the row applies.
+  - Name the thing affected (the command, file, tool or step) and the condition, outcome or symptom under which the row applies. A topic label alone, such as `Token rotation`, does not say when the row applies.
+  - Machine-generated stats and harvest rows (`compliance`, `outcome`, `counter`, `chat`, `run`) stamp deterministic one-sentence summaries; scanned `chat` and `run` summaries use fingerprints and counts only, with no repository names, issue numbers, paths, branch names or prompt text.
   - Example: `GitHub MCP / gh 401 immediately after a token rotation`.
-  - Write it on every row of these kinds. § Per-Kind Fields marks it `summary?` on four of them, which shows what `bkit ledgers append` accepts, not what to write.
 - **`description`:** Write the detail a reader needs once the row is open: the evidence, the cause and the context.
   - On `knowledge` and `decision`, leave `description` out when the `summary` says everything.
 
@@ -329,7 +329,7 @@ Fields that change after the first write:

<!-- prettier-ignore -->
 | Field | Changes when |
 | --- | --- |
 | `status` | work closes (`OPEN` → `CLOSED`), or a decision or knowledge row is `SUPERSEDED`. |
-| `summary` | the row's meaning changes (its cause, scope or fix): rewrite it so that it still says what the row is about and when it applies (§ Summary vs Description). A reader of the brief listing passes over a row whose summary describes what the row used to say. |
+| `summary` | the row's meaning changes (its cause, scope or fix), or an older row being updated has none: write one sentence that says what the row is about and when it applies (§ Summary vs Description). A reader of the brief listing passes over a row whose summary describes what the row used to say. |
 | `reason` | `deferral` only: a reviewer adjudicates → `unjustified`, naming the failed test in `description` and setting `status` → `TRIAGED`. One-way: never rewritten, and carried verbatim by every later row. Fold is last-wins, so omitting it erases the verdict and its rate. Gated on the live ledger. |
 | `remediation` | the fix is known — usually after the row was logged mid-workflow. |
 | `severity` | re-triage says it was worse or milder than first thought. |
@@ -458,6 +458,7 @@ The rows are indented here for readability. On disk, each row is a single physic
   "repo": "cbartens/bkit",
   "bkit": { "version": "5.6.0" },
   "by": { "workflow": "ship", "step": "ship-close-workflow" },
+  "summary": "Compliance rule skip-ci-not-head recorded verdict fail for ship (HEAD a1b2c3d carries [skip ci]).",
   "run": { "parentSha": "a1b2c3d" },
   "rule": { "id": "skip-ci-not-head", "verdict": "fail", "evidence": "HEAD a1b2c3d carries [skip ci]" }
 }
@@ -468,6 +469,7 @@ The rows are indented here for readability. On disk, each row is a single physic
   "repo": "cbartens/bkit",
   "bkit": { "version": "5.6.0" },
   "by": { "workflow": "ship", "step": "ship-close-workflow" },
+  "summary": "Workflow ship close ended done at a1b2c3d (PR 412).",
   "run": { "parentSha": "a1b2c3d", "pr": 412 },
   "time": { "start": 1718897600000, "end": 1718900000000, "totalMinutes": 40 },
   "ending": "done",
@@ -485,6 +487,7 @@ The rows are indented here for readability. On disk, each row is a single physic
   "repo": "cbartens/bkit",
   "bkit": { "version": "5.6.0" },
   "by": { "workflow": "build", "step": "build-close-workflow" },
+  "summary": "Workflow build close recorded counter BUILD_ATTEMPT=2.",
   "run": { "parentSha": "a1b2c3d" },
   "counter": { "name": "BUILD_ATTEMPT", "value": 2, "source": "shell-bus" }
 }
@@ -496,6 +499,7 @@ The rows are indented here for readability. On disk, each row is a single physic
   "repo": "fp:9f86d081884c",
   "bkit": { "version": "5.6.0", "versionSource": "repo-history", "via": ["command", "subagent"], "workflows": ["build"], "prompts": ["build"], "cli": { "total": 10, "byVerb": { "steps finish": 6, "counters derive": 3, "workflows close": 1 } } },
   "by": { "workflow": "chat-stats", "step": "scan" },
+  "summary": "Claude-code chat with 120 turns on build (settled).",
   "session": { "platform": "claude-code", "id": "8f9f0a84-6f5a-503d-8484-d56d75424d11", "hostVersion": "2.1.299", "entrypoint": "sdk-cli", "prompts": 14 },
   "time": { "start": 1718900000000, "end": 1718903600000, "totalMinutes": 60, "activeMinutes": 47.5, "spans": [[1718900000000, 1718902400000], [1718903150000, 1718903600000]], "lastActivity": 1718903600000 },
   "issue": { "id": "fp:2c26b46b68ff", "all": ["fp:2c26b46b68ff"], "mentioned": [], "source": "command" },
@@ -519,6 +523,7 @@ The rows are indented here for readability. On disk, each row is a single physic
   "repo": "fp:9f86d081884c",
   "bkit": { "version": "5.6.0" },
   "by": { "workflow": "build", "step": "scan" },
+  "summary": "Workflow build run 1 for fp:4e07408562be ended done.",
   "run": { "fid": "fp:4e07408562be", "issue": "fp:2c26b46b68ff", "n": 1, "parentSha": "a1b2c3d4e5f60718293a4b5c6d7e8f9012345678", "parentShas": ["a1b2c3d4e5f60718293a4b5c6d7e8f9012345678"] },
   "time": { "start": 1718900000000, "end": 1718910000000, "totalMinutes": 166.7, "activeMinutes": 98.4, "activeFrom": { "chats": 1, "bytes": 4812345 }, "lastActivity": 1718910000000 },
   "ending": "done",
diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index 243574d2a..c4f113699 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -68,6 +68,7 @@ function outcomeRow(
     repo: "cbartens/bkit",
     bkit: { version: "4.1.4" },
     by: { workflow: "ship", step: "ship-close-workflow" },
+    summary: `Workflow ship close ended done at sha-${ts}.`,
     run: { parentSha: `sha-${ts}`, pr: ts % 10000 },
     time: { start: ts - minutes * 60_000, end: ts, totalMinutes: minutes },
     ending: "done",
@@ -93,6 +94,7 @@ function counterRowFor(
     repo: over.repo ?? outcome.repo,
     bkit: outcome.bkit,
     by: { ...outcome.by, workflow: over.workflow ?? outcome.by.workflow },
+    summary: "Workflow ship close recorded counter SHIP_ATTEMPT=1.",
     run: { parentSha: over.parentSha ?? outcome.run.parentSha ?? "" },
     counter: { name: "SHIP_ATTEMPT", value: 1, source },
   };
@@ -111,6 +113,7 @@ function complianceRow(
     repo: "cbartens/bkit",
     bkit: { version },
     by: { workflow: "ship", step: "ship-close-workflow" },
+    summary: `Compliance rule ${rule} recorded verdict ${verdict} for ship.`,
     run: { parentSha: "abc123" },
     rule: { id: rule, verdict },
   };
diff --git a/.bkit/core/engine/commands/comply.test.ts b/.bkit/core/engine/commands/comply.test.ts
index 2bb139ce6..846c4186a 100644
--- a/.bkit/core/engine/commands/comply.test.ts
+++ b/.bkit/core/engine/commands/comply.test.ts
@@ -295,6 +295,44 @@ describe("buildComplianceRows", () => {
       expect(line.includes("\n")).toBe(false);
     }
   });
+
+  it("buildComplianceRows writes a one-sentence summary per rule row", () => {
+    const rows = buildComplianceRows({
+      violations: [
+        {
+          ruleId: "no-mirror-edit",
+          description: "mirror edit found",
+          evidence: ".claude/agents/bkit-design.md",
+          result: "fail",
+        },
+      ],
+      workflow: "build",
+      parentSha: "abc1234",
+      step: "build-close-workflow",
+    });
+    const mirrorRow = rows.find((r) => r.rule.id === "no-mirror-edit")!;
+    const skipCiRow = rows.find((r) => r.rule.id === "skip-ci-not-head")!;
+
+    expect(mirrorRow).toMatchObject({
+      summary: expect.stringMatching(/^\S[^\r\n]*$/),
+    });
+    expect(mirrorRow).toMatchObject({ summary: expect.stringContaining("build") });
+    expect(mirrorRow).toMatchObject({ summary: expect.stringContaining("no-mirror-edit") });
+    expect(mirrorRow).toMatchObject({ summary: expect.stringContaining("fail") });
+    expect(mirrorRow).toMatchObject({
+      summary: expect.stringContaining(".claude/agents/bkit-design.md"),
+    });
+
+    expect(skipCiRow).toMatchObject({
+      summary: expect.stringMatching(/^\S[^\r\n]*$/),
+    });
+    expect(skipCiRow).toMatchObject({ summary: expect.stringContaining("build") });
+    expect(skipCiRow).toMatchObject({ summary: expect.stringContaining("skip-ci-not-head") });
+    expect(skipCiRow).toMatchObject({ summary: expect.stringContaining("pass") });
+    expect(skipCiRow).not.toMatchObject({
+      summary: expect.stringMatching(/[.!?]\s+[A-Z]/),
+    });
+  });
 });
 
 // ---------------------------------------------------------------------------
@@ -376,6 +414,7 @@ describe("appendComplianceRows", () => {
     return {
       kind: "compliance",
       by: { workflow: "ship", step: "close-gate" },
+      summary: `Compliance rule ${rule} recorded verdict pass for ship.`,
       run: { parentSha: "abc1234" },
       rule: { id: rule, verdict: "pass" },
     };
diff --git a/.bkit/core/engine/commands/comply.ts b/.bkit/core/engine/commands/comply.ts
index f8abf9cf1..82867062a 100644
--- a/.bkit/core/engine/commands/comply.ts
+++ b/.bkit/core/engine/commands/comply.ts
@@ -230,9 +230,15 @@ export function buildComplianceRows(input: ComplianceRowInput): ComplianceRowDra
     const violation = violationByRule.get(ruleId);
     const verdict: "pass" | "fail" | "n/a" = violation != null ? violation.result : "pass";
     const evidence = violation?.evidence;
+    const cleanEvidence = evidence != null ? evidence.replace(/\s*[\r\n]+\s*/g, " ").trim() : "";
+    const summary =
+      cleanEvidence !== ""
+        ? `Compliance rule ${ruleId} recorded verdict ${verdict} for ${workflow} (${cleanEvidence}).`
+        : `Compliance rule ${ruleId} recorded verdict ${verdict} for ${workflow}.`;
     return {
       kind: "compliance",
       by: { workflow, step },
+      summary,
       run: { parentSha },
       rule: { id: ruleId, verdict, ...(evidence != null ? { evidence } : {}) },
     };
diff --git a/.bkit/core/engine/commands/workflow/audit-report.test.ts b/.bkit/core/engine/commands/workflow/audit-report.test.ts
index 69772d892..95959a92f 100644
--- a/.bkit/core/engine/commands/workflow/audit-report.test.ts
+++ b/.bkit/core/engine/commands/workflow/audit-report.test.ts
@@ -1,6 +1,6 @@
 import { describe, expect, it } from "vitest";
 
-import { parseAuditReport } from "./audit-report";
+import { type HeldRow, auditLedgerRows, parseAuditReport } from "./audit-report";
 
 const LEGEND = [
   "<!-- prettier-ignore -->",
@@ -112,3 +112,104 @@ describe("parseAuditReport", () => {
     expect(parseAuditReport(ok, "security").findings).toHaveLength(1);
   });
 });
+
+describe("auditLedgerRows", () => {
+  it("auditLedgerRows backfills summary when carrying an older summaryless failure row", () => {
+    const parsed = parseAuditReport(
+      report(
+        row("security-1", "HIGH", "Token logged in debug output", "src/a.ts:10", "1338-token"),
+        row("security-2", "MEDIUM", "Missing auth check", "src/b.ts:5", "1339-blank"),
+        row("security-3", "LOW", "Header missing", "src/c.ts:1", "1340-kept"),
+      ),
+      "security",
+    );
+    const held = new Map<string, HeldRow>([
+      [
+        "1338-token",
+        {
+          summary: "",
+          locations: ["src/a.ts:10"],
+          row: {
+            schema: 3,
+            ts: 1001,
+            kind: "failure",
+            key: "1338-token",
+            repo: "o/r",
+            bkit: { version: "6.0.0" },
+            by: { workflow: "debug", step: "manual" },
+            severity: "MEDIUM",
+            description: "Prior description",
+            status: "OPEN",
+          },
+        },
+      ],
+      [
+        "1339-blank",
+        {
+          summary: "",
+          locations: ["src/b.ts:5"],
+          row: {
+            schema: 3,
+            ts: 1002,
+            kind: "failure",
+            key: "1339-blank",
+            repo: "o/r",
+            bkit: { version: "6.0.0" },
+            by: { workflow: "debug", step: "manual" },
+            summary: "   ",
+            severity: "LOW",
+            description: "Prior blank summary row",
+            status: "OPEN",
+          },
+        },
+      ],
+      [
+        "1340-kept",
+        {
+          summary: "Existing failure summary.",
+          locations: ["src/c.ts:1"],
+          row: {
+            schema: 3,
+            ts: 1003,
+            kind: "failure",
+            key: "1340-kept",
+            repo: "o/r",
+            bkit: { version: "6.0.0" },
+            by: { workflow: "debug", step: "manual" },
+            summary: "Existing failure summary.",
+            severity: "HIGH",
+            description: "Prior kept summary row",
+            status: "TRIAGED",
+          },
+        },
+      ],
+    ]);
+
+    const rows = auditLedgerRows(parsed, held);
+    const carriedMissing = rows.find((r) => r["key"] === "1338-token")!;
+    const carriedBlank = rows.find((r) => r["key"] === "1339-blank")!;
+    const carriedKept = rows.find((r) => r["key"] === "1340-kept")!;
+
+    expect(carriedMissing).toMatchObject({
+      kind: "failure",
+      key: "1338-token",
+      summary: "Token logged in debug output",
+      severity: "HIGH",
+      status: "OPEN",
+    });
+    expect(carriedBlank).toMatchObject({
+      kind: "failure",
+      key: "1339-blank",
+      summary: "Missing auth check",
+      severity: "MEDIUM",
+      status: "OPEN",
+    });
+    expect(carriedKept).toMatchObject({
+      kind: "failure",
+      key: "1340-kept",
+      summary: "Existing failure summary.",
+      severity: "HIGH",
+      status: "TRIAGED",
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/audit-report.ts b/.bkit/core/engine/commands/workflow/audit-report.ts
index 9dd24ef5d..91ec77a45 100644
--- a/.bkit/core/engine/commands/workflow/audit-report.ts
+++ b/.bkit/core/engine/commands/workflow/audit-report.ts
@@ -124,8 +124,13 @@ function carriedRow(
     const next = text.indexOf("; audit ", from + mark.length);
     text = text.slice(0, from) + (next < 0 ? "" : text.slice(next));
   }
+  const priorSummary =
+    typeof prior["summary"] === "string" && prior["summary"].trim() !== ""
+      ? prior["summary"]
+      : e.title;
   return {
     ...Object.fromEntries(Object.entries(prior).filter(([k]) => !WRITER_FIELDS.includes(k))),
+    summary: priorSummary,
     severity: rank(prior["severity"]) <= rank(e.severity) ? prior["severity"] : e.severity,
     description: `${text || e.title}${mark}${e.id}: ${e.title} (${e.location})`,
   };
@@ -283,7 +288,9 @@ export function parseAuditReport(text: string, slug: string): AuditReport {
 /**
  * Every key the failures ledger (the working directory's `docs/failures.jsonl`, the file
  * `ledgers append` and `ledgers query` use) already holds, with the finding each row records,
- * so a derived audit key never lands on a different finding's row.
+ * so a derived audit key never lands on a different finding's row. Reads whole rows rather than
+ * `--brief` because deduplication inspects `references` and `description` locations and
+ * `carriedRow` preserves all prior fields on updates.
  */
 export function ledgerKeys(cwd: string): Map<string, HeldRow> {
   const file = path.resolve(cwd, "docs", "failures.jsonl");
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index a92ef87b8..b1eeb5a0b 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -1252,6 +1252,7 @@ describe("bkit ledgers append", () => {
   const outcome = (o: Record<string, unknown> = {}) => ({
     kind: "outcome",
     by: { workflow: "build", step: "build-close-workflow" },
+    summary: "Workflow build close ended done.",
     run: { parentSha: "a".repeat(40) },
     time: null,
     ending: "done",
@@ -1372,12 +1373,14 @@ describe("bkit ledgers append", () => {
       {
         kind: "compliance",
         by,
+        summary: "Compliance rule no-mirror-edit recorded verdict pass for build.",
         run: { parentSha: sha },
         rule: { id: "no-mirror-edit", verdict: "pass" },
       },
       {
         kind: "counter",
         by,
+        summary: "Workflow build close recorded counter BUILD_ATTEMPT=1.",
         run: { parentSha: sha },
         counter: { name: "BUILD_ATTEMPT", value: 1, source: "shell-bus" },
       },
@@ -1593,6 +1596,128 @@ describe("bkit ledgers append", () => {
     expect(given).toMatchObject({ key: "given", status: "TRIAGED" });
     expect(defaulted).toMatchObject({ key: "no-status", status: "OPEN" });
   });
+
+  it("append refuses missing or blank summary across all append ledgers and accepts long summaries", async () => {
+    const sha = "a".repeat(40);
+    const longSummary = `One-sentence summary without any character cap ${"x".repeat(280)}.`;
+    const cases: Array<{ ledger: string; file: string; row: Record<string, unknown> }> = [
+      {
+        ledger: "decisions",
+        file: "docs/decisions.jsonl",
+        row: {
+          kind: "decision",
+          key: "1102-dec",
+          by: { workflow: "build", step: "build-decision" },
+        },
+      },
+      {
+        ledger: "deferrals",
+        file: "docs/deferrals.jsonl",
+        row: {
+          kind: "deferral",
+          key: "1102-def",
+          by: { workflow: "build", step: "build-challenge" },
+          type: "issue",
+          category: "correctness",
+          severity: "LOW",
+          reason: "low-severity",
+          description: "deferred detail",
+        },
+      },
+      {
+        ledger: "failures",
+        file: "docs/failures.jsonl",
+        row: {
+          kind: "failure",
+          key: "1102-fail",
+          by: { workflow: "build", step: "build-challenge" },
+          severity: "HIGH",
+          description: "failure detail",
+        },
+      },
+      {
+        ledger: "knowledge",
+        file: "docs/knowledge.jsonl",
+        row: {
+          kind: "knowledge",
+          key: "1102-kn",
+          by: { workflow: "build", step: "build-plan-tests" },
+        },
+      },
+      {
+        ledger: "friction",
+        file: ".bkit/friction.jsonl",
+        row: {
+          kind: "friction",
+          key: "1102-fric",
+          by: { workflow: "build", step: "build-close-workflow" },
+          category: "tool-failure",
+          scope: "bkit-repo",
+          severity: "LOW",
+          description: "friction detail",
+        },
+      },
+      {
+        ledger: "stats",
+        file: ".bkit/stats.jsonl",
+        row: {
+          kind: "compliance",
+          by: { workflow: "build", step: "build-close-workflow" },
+          run: { parentSha: sha },
+          rule: { id: "no-mirror-edit", verdict: "pass" },
+        },
+      },
+      {
+        ledger: "stats",
+        file: ".bkit/stats.jsonl",
+        row: {
+          kind: "counter",
+          by: { workflow: "build", step: "build-close-workflow" },
+          run: { parentSha: sha },
+          counter: { name: "verifyAttempt", value: 1, source: "shell-bus" },
+        },
+      },
+      {
+        ledger: "stats",
+        file: ".bkit/stats.jsonl",
+        row: {
+          kind: "outcome",
+          by: { workflow: "build", step: "build-close-workflow" },
+          run: { parentSha: sha },
+          time: null,
+          ending: "done",
+          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+        },
+      },
+    ];
+
+    for (const c of cases) {
+      const okRepo = repo();
+      const accepted = await append(okRepo, c.ledger, [{ ...c.row, summary: longSummary }]);
+      expect(accepted.code).toBe(0);
+      expect(lines(okRepo, c.file)[0]).toMatchObject({ summary: longSummary });
+
+      const missingRepo = repo();
+      const missing = await append(missingRepo, c.ledger, [c.row]);
+      expect(missing.code).toBe(EXIT_ROW_REFUSED);
+      expect(missing.err).toContain("summary");
+      expect(fs.existsSync(path.join(missingRepo, c.file))).toBe(false);
+
+      const blankRepo = repo();
+      const blank = await append(blankRepo, c.ledger, [{ ...c.row, summary: "   " }]);
+      expect(blank.code).toBe(EXIT_ROW_REFUSED);
+      expect(blank.err).toContain("summary");
+      expect(fs.existsSync(path.join(blankRepo, c.file))).toBe(false);
+
+      const multilineRepo = repo();
+      const multiline = await append(multilineRepo, c.ledger, [
+        { ...c.row, summary: "First sentence.\nSecond line." },
+      ]);
+      expect(multiline.code).toBe(EXIT_ROW_REFUSED);
+      expect(multiline.err).toContain("summary");
+      expect(fs.existsSync(path.join(multilineRepo, c.file))).toBe(false);
+    }
+  });
 });
 
 describe("bkit ledgers compact", () => {
@@ -2292,6 +2417,46 @@ describe("bkit ledgers triage", () => {
       "701-own-declaration",
     ]);
   });
+
+  it("triage backfills summary when adjudicating an older summaryless deferral row", async () => {
+    const legacy = deferral({ key: "701-legacy-guard" }) as Record<string, unknown>;
+    delete legacy["summary"];
+    const blank = deferral({ key: "701-blank-guard", summary: "   " });
+    const kept = deferral({ key: "701-kept-guard", summary: "Existing deferral summary." });
+
+    const r = triageRepo([legacy, blank, kept]);
+    const res = await triage(r);
+    expect(res.code).toBe(0);
+    expect(res.json).toMatchObject({ total: 3, written: 3 });
+
+    const wrote = lines(r).slice(3);
+    expect(wrote).toHaveLength(3);
+
+    expect(wrote[0]).toMatchObject({
+      key: "701-legacy-guard",
+      reason: "unjustified",
+      status: "TRIAGED",
+      summary: expect.stringMatching(/^\S[^\r\n]*$/),
+    });
+    expect(String(wrote[0]!["summary"])).toContain("701-engine-work-build");
+    expect(String(wrote[0]!["summary"])).toContain("701-legacy-guard");
+
+    expect(wrote[1]).toMatchObject({
+      key: "701-blank-guard",
+      reason: "unjustified",
+      status: "TRIAGED",
+      summary: expect.stringMatching(/^\S[^\r\n]*$/),
+    });
+    expect(String(wrote[1]!["summary"])).toContain("701-engine-work-build");
+    expect(String(wrote[1]!["summary"])).toContain("701-blank-guard");
+
+    expect(wrote[2]).toMatchObject({
+      key: "701-kept-guard",
+      reason: "unjustified",
+      status: "TRIAGED",
+      summary: "Existing deferral summary.",
+    });
+  });
 });
 
 describe("bkit ledgers append --invocation", () => {
@@ -2904,6 +3069,183 @@ describe("bkit ledgers query", () => {
     expect(whole.json.nextCursor).toBeNull();
     expect(whole.json.coverage).toMatchObject({ clean: true, status: "clean" });
   });
+
+  it("query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key", async () => {
+    const r = repo();
+    put(
+      r,
+      ".bkit/issues.jsonl",
+      [
+        JSON.stringify({
+          schema: 3,
+          ts: 1001,
+          kind: "feature",
+          key: "900-legacy",
+          repo: "o/r",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "ship", step: "ship-close-workflow" },
+          category: "correctness",
+          description: "Legacy feature description without summary.",
+          status: "SHIPPED",
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 1002,
+          kind: "feature",
+          key: "1102-ledgers",
+          repo: "o/r",
+          bkit: { version: "6.2.0" },
+          by: { workflow: "build", step: "build-close-workflow" },
+          category: "correctness",
+          summary: "Require one-sentence summaries across all 11 ledger kinds.",
+          description: "Build closed for 1102-ledgers",
+          status: "BUILT",
+        }),
+      ].join("\n") + "\n",
+    );
+
+    const issuesBrief = await run(r, ["query", `--root=${r}`, "--ledger=issues", "--brief"]);
+    expect(issuesBrief.code).toBe(0);
+    expect(issuesBrief.json.file).toBe(".bkit/issues.jsonl");
+    expect(issuesBrief.json.rows).toEqual([
+      {
+        key: "900-legacy",
+        status: "SHIPPED",
+        summary: "Legacy feature description without summary.",
+      },
+      {
+        key: "1102-ledgers",
+        status: "BUILT",
+        summary: "Require one-sentence summaries across all 11 ledger kinds.",
+      },
+    ]);
+
+    const issuesOne = await run(r, [
+      "query",
+      `--root=${r}`,
+      "--ledger=issues",
+      "--key=1102-ledgers",
+    ]);
+    expect(issuesOne.code).toBe(0);
+    expect(issuesOne.json.rows).toHaveLength(1);
+    expect(issuesOne.json.rows[0]).toMatchObject({
+      kind: "feature",
+      key: "1102-ledgers",
+      category: "correctness",
+    });
+
+    put(
+      r,
+      ".bkit/stats.jsonl",
+      [
+        JSON.stringify({
+          schema: 3,
+          ts: 2001,
+          kind: "compliance",
+          repo: "o/r",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "build", step: "build-close-workflow" },
+          run: { parentSha: "sha1" },
+          rule: { id: "no-mirror-edit", verdict: "pass" },
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 2002,
+          kind: "counter",
+          repo: "o/r",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "build", step: "build-close-workflow" },
+          run: { parentSha: "sha1" },
+          counter: { name: "verifyAttempt", value: 2, source: "shell-bus" },
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 2003,
+          kind: "outcome",
+          repo: "o/r",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "build", step: "build-close-workflow" },
+          run: { parentSha: "sha1" },
+          time: null,
+          ending: "done",
+          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 2004,
+          kind: "chat",
+          key: "claude-code:s1",
+          repo: "fp:000000000000",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "chat-stats", step: "scan" },
+          session: { platform: "claude-code", id: "s1" },
+          time: { start: 0, end: 60_000, totalMinutes: 1 },
+          issue: { id: null, all: [], mentioned: [] },
+          run: { parentShas: [] },
+          scan: { files: 1, bytes: 100, settled: true },
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 2005,
+          kind: "run",
+          key: "fp:000000000000:build:1000",
+          repo: "fp:000000000000",
+          bkit: { version: "6.0.0" },
+          by: { workflow: "build", step: "scan" },
+          run: {
+            fid: "fp:000000000000",
+            issue: null,
+            n: 1,
+            parentSha: "sha1",
+            parentShas: ["sha1"],
+          },
+          time: { start: 0, end: 60_000, totalMinutes: 1 },
+          ending: "done",
+          scan: { rows: 5, afterEnd: 0, settled: true },
+        }),
+      ].join("\n") + "\n",
+    );
+
+    const statsBrief = await run(r, ["query", `--root=${r}`, "--ledger=stats", "--brief"]);
+    expect(statsBrief.code).toBe(0);
+    expect(statsBrief.json.rows).toHaveLength(5);
+    expect(statsBrief.json.rows.map((x: { key: string }) => x.key)).toEqual([
+      "compliance o/r build sha1 no-mirror-edit",
+      "counter o/r build sha1 verifyAttempt",
+      "outcome o/r build sha1",
+      "claude-code:s1",
+      "fp:000000000000:build:1000",
+    ]);
+    for (const brief of statsBrief.json.rows as Array<Record<string, unknown>>) {
+      expect(brief).toMatchObject({
+        key: expect.stringMatching(/^\S[^\r\n]*$/),
+        summary: expect.stringMatching(/^\S[^\r\n]*$/),
+      });
+    }
+
+    const compKey = "compliance o/r build sha1 no-mirror-edit";
+    const openedComp = await run(r, ["query", `--root=${r}`, "--ledger=stats", `--key=${compKey}`]);
+    expect(openedComp.code).toBe(0);
+    expect(openedComp.json.rows).toHaveLength(1);
+    expect(openedComp.json.rows[0]).toMatchObject({
+      kind: "compliance",
+      rule: { id: "no-mirror-edit", verdict: "pass" },
+    });
+
+    const outcomeKey = "outcome o/r build sha1";
+    const openedOutcome = await run(r, [
+      "query",
+      `--root=${r}`,
+      "--ledger=stats",
+      `--key=${outcomeKey}`,
+    ]);
+    expect(openedOutcome.code).toBe(0);
+    expect(openedOutcome.json.rows).toHaveLength(1);
+    expect(openedOutcome.json.rows[0]).toMatchObject({
+      kind: "outcome",
+      ending: "done",
+    });
+  });
 });
 
 describe("bkit ledgers append --operation", () => {
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index 985da6171..2e0dfc010 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -22,6 +22,8 @@ import {
   SCHEMA,
   UNJUSTIFIED_REASON,
   gitEnv,
+  identity,
+  normalize,
   parse,
   queryLedger,
   mintTs,
@@ -31,6 +33,7 @@ import {
   withLineage,
   writerProblem,
   type AppendLedger,
+  type TelemetryEvent,
 } from "../../ledgers/telemetry.js";
 import { COMPACT_LEDGERS, compactLedgers, type CompactLedger } from "../../ledgers/compact.js";
 import {
@@ -1047,14 +1050,18 @@ export const ledgersCommand: CommandSpec = {
           name: "ledger",
           type: "string",
           required: true,
-          help: Object.keys(APPEND_LEDGERS).join(" | "),
+          help: [...Object.keys(APPEND_LEDGERS), "issues"].join(" | "),
+        },
+        {
+          name: "key",
+          type: "string",
+          help: "only the winner with this key (or composite identity on stats rows)",
         },
-        { name: "key", type: "string", help: "only the winner with this key" },
         { name: "status", type: "string", help: "only winners whose status is this (e.g. ACTIVE)" },
         {
           name: "brief",
           type: "boolean",
-          help: "print each row as its key, status and summary only, on any ledger; a row with no summary lists the start of its description; read one whole row with --key",
+          help: "print each row as its key, status and summary only, on any ledger; a row with no summary lists the start of its description or a synthesized stats summary; read one whole row with --key",
         },
         {
           name: "limit",
@@ -2211,14 +2218,67 @@ const BRIEF_DESCRIPTION_CHARS = 200;
 const filled = (value: unknown): boolean =>
   value !== undefined && value !== null && !(typeof value === "string" && value.trim() === "");
 
+/** Ledgers readable through `bkit ledgers query`: all append ledgers plus `.bkit/issues.jsonl`. */
+const QUERY_LEDGERS: Record<string, { file: string }> = {
+  ...APPEND_LEDGERS,
+  issues: { file: COMPACT_LEDGERS.issues },
+};
+
+const COMPOSITE_KEY_KINDS = new Set(["compliance", "counter", "outcome"]);
+
+/** Synthesize a single-line fallback summary for an older stats row without `summary` or `description`. */
+function statsFallbackSummary(norm: Record<string, unknown>): string | undefined {
+  const kind = String(norm["kind"] ?? "");
+  const wf = String(
+    (norm["by"] as Record<string, unknown> | undefined)?.["workflow"] ?? "workflow",
+  );
+  if (kind === "compliance") {
+    const rule = (norm["rule"] as Record<string, unknown> | undefined) ?? {};
+    return `Compliance rule ${String(rule["id"] ?? "rule")} recorded verdict ${String(rule["verdict"] ?? "unknown")} for ${wf}.`;
+  }
+  if (kind === "counter") {
+    const c = (norm["counter"] as Record<string, unknown> | undefined) ?? {};
+    const val = c["value"] !== undefined ? String(c["value"]) : "?";
+    return `Workflow ${wf} close recorded counter ${String(c["name"] ?? "counter")}=${val}.`;
+  }
+  if (kind === "outcome") {
+    const ending = String(norm["ending"] ?? "done");
+    const run = (norm["run"] as Record<string, unknown> | undefined) ?? {};
+    const sha =
+      typeof run["parentSha"] === "string" && run["parentSha"] !== ""
+        ? ` at ${run["parentSha"]}`
+        : "";
+    return `Workflow ${wf} close ended ${ending}${sha}.`;
+  }
+  if (kind === "chat") {
+    const session = (norm["session"] as Record<string, unknown> | undefined) ?? {};
+    const platform = String(session["platform"] ?? "agent");
+    const scan = (norm["scan"] as Record<string, unknown> | undefined) ?? {};
+    const state = scan["settled"] === false ? "open" : "settled";
+    const keyPart = typeof norm["key"] === "string" && norm["key"] !== "" ? ` ${norm["key"]}` : "";
+    return `${platform.charAt(0).toUpperCase() + platform.slice(1)} chat${keyPart} (${state}).`;
+  }
+  if (kind === "run") {
+    const r = (norm["run"] as Record<string, unknown> | undefined) ?? {};
+    const ordinal = r["n"] !== undefined ? ` #${String(r["n"])}` : "";
+    const fid = typeof r["fid"] === "string" && r["fid"] !== "" ? ` for ${r["fid"]}` : "";
+    return `Workflow ${wf} run${ordinal}${fid} ended ${String(norm["ending"] ?? "done")}.`;
+  }
+  return undefined;
+}
+
 /** The `--brief` listing of one row: the three fields a reader needs to pick the rows to read whole.
- * A row with no summary lists the start of its description, so every ledger lists every row by its text. */
+ * A row with no summary lists the start of its description (or a fallback summary on older stats rows). */
 function briefRow(row: unknown): Record<string, unknown> {
   const stored = (row ?? {}) as Record<string, unknown>;
+  const norm = normalize(stored);
   const brief: Record<string, unknown> = {};
-  for (const field of ["key", "status"]) {
-    if (stored[field] !== undefined) brief[field] = stored[field];
+  if (stored["key"] !== undefined) {
+    brief.key = stored["key"];
+  } else if (COMPOSITE_KEY_KINDS.has(String(norm["kind"] ?? ""))) {
+    brief.key = identity(norm as TelemetryEvent);
   }
+  if (stored["status"] !== undefined) brief.status = stored["status"];
   if (filled(stored.summary)) {
     brief.summary = stored.summary;
   } else if (typeof stored.description === "string" && filled(stored.description)) {
@@ -2227,6 +2287,9 @@ function briefRow(row: unknown): Record<string, unknown> {
       text.length > BRIEF_DESCRIPTION_CHARS
         ? `${text.slice(0, BRIEF_DESCRIPTION_CHARS).join("")}…`
         : text.join("");
+  } else {
+    const fallback = statsFallbackSummary(norm);
+    if (fallback !== undefined) brief.summary = fallback;
   }
   return brief;
 }
@@ -2234,13 +2297,13 @@ function briefRow(row: unknown): Record<string, unknown> {
 function query(ctx: RunContext): number {
   const root = rootOf(ctx);
   const ledger = String(ctx.flags.ledger);
-  if (!Object.hasOwn(APPEND_LEDGERS, ledger)) {
+  if (!Object.hasOwn(QUERY_LEDGERS, ledger)) {
     throw new CommandError(
       EXIT.USAGE,
-      `--ledger must be one of ${Object.keys(APPEND_LEDGERS).join(", ")} (got '${ledger}')`,
+      `--ledger must be one of ${Object.keys(QUERY_LEDGERS).join(", ")} (got '${ledger}')`,
     );
   }
-  const { file } = APPEND_LEDGERS[ledger as AppendLedger];
+  const { file } = QUERY_LEDGERS[ledger]!;
   const filter = { key: str(ctx.flags.key), status: str(ctx.flags.status) };
   const limit = wholeNumber(ctx.flags.limit, "limit", QUERY_PAGE, 1);
   const filterId = JSON.stringify([filter.key ?? null, filter.status ?? null]);
@@ -2757,9 +2820,18 @@ export function unjustifiedRow(
     if (k === "schema" || k === "ts" || k === "bkit" || k === "by" || k === "description") continue;
     out[k] = v;
   }
+  const priorSummary =
+    typeof row["summary"] === "string" &&
+    row["summary"].trim() !== "" &&
+    !/[\r\n]/.test(row["summary"])
+      ? row["summary"]
+      : undefined;
+  const keyLabel = typeof row["key"] === "string" && row["key"] !== "" ? row["key"] : "deferral";
   out["kind"] = "deferral";
   out["reason"] = UNJUSTIFIED_REASON;
   out["status"] = "TRIAGED";
+  out["summary"] =
+    priorSummary ?? `Deferral ${keyLabel} adjudicated unjustified during triage for ${fid}.`;
   out["description"] =
     `Adjudicated unjustified by bkit ledgers triage for ${fid}: every deferral test holds (${held.join(", ")}).`;
   // The ship orchestrator's sweep step is the writer, so the row clears the kind's writer check.
diff --git a/.bkit/core/engine/commands/workflow/roadmap.test.ts b/.bkit/core/engine/commands/workflow/roadmap.test.ts
index dd5e9f456..297e08687 100644
--- a/.bkit/core/engine/commands/workflow/roadmap.test.ts
+++ b/.bkit/core/engine/commands/workflow/roadmap.test.ts
@@ -652,6 +652,47 @@ describe("bkit roadmap feature", () => {
     expect(res.code).toBe(1);
     expect(res.json.appended).toBe(false);
   });
+
+  it("roadmap feature stamps summary on new feature rows and refuses summaryless row input", async () => {
+    const r = root();
+    const created = await feat(r, "--workflow=build", "--fid=1102-summaries");
+    expect(created.code).toBe(0);
+    expect(created.json.row).toMatchObject({
+      kind: "feature",
+      key: "1102-summaries",
+      status: "BUILT",
+      summary: expect.stringMatching(/^\S[^\r\n]*$/),
+    });
+    expect(String(created.json.row.summary)).toContain("1102-summaries");
+    expect(rows(r)).toEqual([created.json.row]);
+
+    const withoutSummary = { ...(created.json.row as Record<string, unknown>) };
+    delete withoutSummary["summary"];
+    const missing = await feat(root(), `--row=${JSON.stringify(withoutSummary)}`);
+    expect(missing.code).toBe(2);
+    expect(missing.err).toContain("summary");
+
+    const blank = await feat(
+      root(),
+      `--row=${JSON.stringify({ ...withoutSummary, summary: "   " })}`,
+    );
+    expect(blank.code).toBe(2);
+    expect(blank.err).toContain("summary");
+
+    const legacyRoot = root();
+    ledger(
+      legacyRoot,
+      feature(1001, "101-no-summary", "PLANNED", { summary: undefined }),
+      feature(1002, "102-null-summary", "BUILT", { summary: null }),
+      feature(1003, "103-empty-summary", "SHIPPED", { summary: "" }),
+    );
+    const folded = await fold(legacyRoot);
+    expect(folded.code).toBe(0);
+    const rendered = board(legacyRoot);
+    expect(rendered).toContain("101-no-summary");
+    expect(rendered).toContain("102-null-summary");
+    expect(rendered).toContain("103-empty-summary");
+  });
 });
 
 describe("bkit roadmap mirror", () => {
diff --git a/.bkit/core/engine/commands/workflow/roadmap.ts b/.bkit/core/engine/commands/workflow/roadmap.ts
index 35b6e2c4a..de8909cc7 100644
--- a/.bkit/core/engine/commands/workflow/roadmap.ts
+++ b/.bkit/core/engine/commands/workflow/roadmap.ts
@@ -373,6 +373,7 @@ export function featureRow(
     },
     by: { workflow: o.workflow, step: o.step },
     category: "agentic",
+    summary: `Feature ${o.fid} reached ${o.status} after ${o.workflow} close.`,
     description: `${phase} closed for ${o.fid}`,
     status: o.status,
   };
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index fd47e2b79..3457a35ea 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -609,6 +609,7 @@ describe("restateOutcome", () => {
         {
           kind: "outcome",
           by: { workflow: "build", step: "build-close-workflow" },
+          summary: `Workflow build close ended done at ${SHA}.`,
           run: { parentSha: SHA },
           time: timeBlock(T0, T0 + 60_000),
           ending: "done",
@@ -675,6 +676,89 @@ describe("restateOutcome", () => {
     expect(log.join("\n")).toContain(`no build outcome row for ${SHA.slice(0, 12)}`);
     expect(fs.existsSync(noOutcome.stats)).toBe(false);
   });
+
+  it("restateOutcome writes an updated summary and handles older summaryless outcome rows", () => {
+    const initialSummary = "Initial build close outcome before CI dispatch.";
+    const treeA = tmp();
+    const statusA = path.join(treeA, "status.jsonl");
+    const statsA = path.join(treeA, ".bkit", "stats.jsonl");
+    fs.writeFileSync(
+      statusA,
+      `${JSON.stringify({ type: "workflow-done", workflow: "build", at: at(5), parentSha: SHA })}\n`,
+    );
+    appendLedgerRows(treeA, "stats", [
+      {
+        kind: "outcome",
+        by: { workflow: "build", step: "build-close-workflow" },
+        summary: initialSummary,
+        run: { parentSha: SHA },
+        time: timeBlock(T0, T0 + 60_000),
+        ending: "done",
+        ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+      },
+    ]);
+
+    const logA: string[] = [];
+    expect(
+      restateOutcome(
+        treeA,
+        statusA,
+        "build",
+        { outcome: "unresolved", reason: "gh-error", attempts: 2 },
+        (m) => logA.push(m),
+      ),
+    ).toBe(true);
+    expect(logA).toEqual([]);
+    const restatedA = readRows(statsA).at(-1)!;
+    expect(restatedA["summary"]).not.toBe(initialSummary);
+    expect(restatedA).toMatchObject({
+      ending: "close-failed",
+      summary: expect.stringMatching(/^\S[^\r\n]*$/),
+    });
+    expect(String(restatedA["summary"])).toContain("close-failed");
+    expect(String(restatedA["summary"])).toContain("unresolved");
+    expect(validate(restatedA)).toEqual({ ok: true });
+
+    const treeB = tmp();
+    const statusB = path.join(treeB, "status.jsonl");
+    const statsB = path.join(treeB, ".bkit", "stats.jsonl");
+    fs.writeFileSync(
+      statusB,
+      `${JSON.stringify({ type: "workflow-done", workflow: "build", at: at(5), parentSha: SHA })}\n`,
+    );
+    fs.mkdirSync(path.dirname(statsB), { recursive: true });
+    fs.writeFileSync(
+      statsB,
+      `${JSON.stringify({
+        schema: SCHEMA,
+        ts: T0 + 60_001,
+        kind: "outcome",
+        repo: "cbartens/bkit",
+        bkit: { version: "6.2.0" },
+        by: { workflow: "build", step: "build-close-workflow" },
+        run: { parentSha: SHA },
+        time: timeBlock(T0, T0 + 60_000),
+        ending: "done",
+        ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+      })}\n`,
+    );
+
+    const logB: string[] = [];
+    expect(
+      restateOutcome(treeB, statusB, "build", { outcome: "dispatched", attempts: 1 }, (m) =>
+        logB.push(m),
+      ),
+    ).toBe(true);
+    expect(logB).toEqual([]);
+    const restatedB = readRows(statsB).at(-1)!;
+    expect(restatedB).toMatchObject({
+      ending: "done",
+      summary: expect.stringMatching(/^\S[^\r\n]*$/),
+    });
+    expect(String(restatedB["summary"])).toContain("done");
+    expect(String(restatedB["summary"])).toContain("dispatched");
+    expect(validate(restatedB)).toEqual({ ok: true });
+  });
 });
 
 describe("agentContextBlock", () => {
@@ -892,6 +976,7 @@ describe("agentContextBlock", () => {
       repo: "o/r",
       bkit: { version: "1.0.0" },
       by: { workflow: "build", step: "build-close-workflow" },
+      summary: "Workflow build close ended done.",
       run: { parentSha: "a".repeat(40) },
       time: null,
       ending: "done",
@@ -1001,6 +1086,7 @@ describe("agentContextBlock", () => {
       repo: "o/r",
       bkit: { version: "1.0.0" },
       by: { workflow: "build", step: "build-close-workflow" },
+      summary: "Workflow build close ended done.",
       run: { parentSha: "a".repeat(40) },
       time: null,
       ending: "done",
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 04ebe1566..82ed26baa 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -592,10 +592,14 @@ export function restateOutcome(
   const { schema: _s, ts: _t, bkit: _b, ...draft } = outcome;
   const entry = ciEntry(dispatch);
   const ci = [...(draft.ci ?? []), entry];
+  const ending = entry.status === "unresolved" ? "close-failed" : "done";
+  const ciStatus = (entry.status ?? "unknown").replace(/\s*[\r\n]+\s*/g, " ").trim() || "unknown";
+  const reasonSuffix = entry.reason
+    ? ` (${entry.reason.replace(/\s*[\r\n]+\s*/g, " ").trim()})`
+    : "";
+  const summary = `Workflow ${workflow} close restated as ${ending} after CI dispatch ${ciStatus}${reasonSuffix} at ${sha}.`;
   try {
-    appendLedgerRows(tree, "stats", [
-      { ...draft, ending: entry.status === "unresolved" ? "close-failed" : "done", ci },
-    ]);
+    appendLedgerRows(tree, "stats", [{ ...draft, summary, ending, ci }]);
     return true;
   } catch (err) {
     // Telemetry never gates a dispatch: report the refused append and carry on.
diff --git a/.bkit/core/engine/commands/workflow/runs.test.ts b/.bkit/core/engine/commands/workflow/runs.test.ts
index 28fe1bfd6..870775983 100644
--- a/.bkit/core/engine/commands/workflow/runs.test.ts
+++ b/.bkit/core/engine/commands/workflow/runs.test.ts
@@ -3884,6 +3884,7 @@ describe(
         {
           kind: "outcome",
           by: { workflow: "build", step: "build-close-workflow" },
+          summary: `Workflow build close ended done at ${sha}.`,
           run: { parentSha: sha },
           time: null,
           ending: "done",
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 1253f38e1..70aaf3c6c 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1549,13 +1549,16 @@ export function closeWorkflow(
   ).size;
   const by = { workflow, step };
 
+  const counterName = `${workflow.toUpperCase()}_ATTEMPT`;
+  const counterValue = Math.max(1, startedRows);
   const counterRow = {
     kind: "counter",
     by,
+    summary: `Workflow ${workflow} close recorded counter ${counterName}=${counterValue}.`,
     run: { parentSha },
     counter: {
-      name: `${workflow.toUpperCase()}_ATTEMPT`,
-      value: Math.max(1, startedRows),
+      name: counterName,
+      value: counterValue,
       source: "shell-bus",
     },
   };
@@ -1588,6 +1591,7 @@ export function closeWorkflow(
   const outcomeRow = {
     kind: "outcome",
     by,
+    summary: `Workflow ${workflow} close ended ${ending} at ${parentSha}${o.prNumber === undefined ? "" : ` (PR ${o.prNumber})`}.`,
     run: { parentSha, ...(o.prNumber === undefined ? {} : { pr: o.prNumber }) },
     time: startKnown === undefined ? null : timeBlock(startKnown, Math.max(startKnown, endMs)),
     ending,
diff --git a/.bkit/core/engine/ledgers/journal.test.ts b/.bkit/core/engine/ledgers/journal.test.ts
index 0e3365acf..11512cfd5 100644
--- a/.bkit/core/engine/ledgers/journal.test.ts
+++ b/.bkit/core/engine/ledgers/journal.test.ts
@@ -232,6 +232,81 @@ describe("appendFrictionRow", () => {
     expect(result.ok).toBe(false);
     expect(fs.existsSync(path.join(root, ".bkit", "friction.jsonl"))).toBe(false);
   });
+
+  it("appendFrictionRow backfills summary while preserving triaged fields on an older summaryless winner", () => {
+    const root = tmp();
+    const incoming = own(root);
+    const legacyTriaged: Record<string, unknown> = {
+      ...incoming,
+      ts: (incoming["ts"] as number) - 5_000,
+      status: "TRIAGED",
+      severity: "HIGH",
+      remediation: "Keep lock order in journal.ts.",
+      references: ["1102"],
+    };
+    delete legacyTriaged["summary"];
+    fs.mkdirSync(path.dirname(ledger(root)), { recursive: true });
+    fs.writeFileSync(ledger(root), `${JSON.stringify(legacyTriaged)}\n`);
+
+    expect(appendFrictionRow(root, incoming)).toMatchObject({ ok: true });
+    const last = JSON.parse(lines(root).at(-1)!) as Record<string, unknown>;
+    expect(last).toMatchObject({
+      key: incoming["key"],
+      status: "TRIAGED",
+      severity: "HIGH",
+      remediation: "Keep lock order in journal.ts.",
+      references: ["1102"],
+      recurrenceCount: 2,
+      summary: incoming["summary"],
+    });
+    expect(validate(last)).toEqual({ ok: true });
+
+    const rootBlank = tmp();
+    const incomingBlank = own(rootBlank);
+    const blankTriaged: Record<string, unknown> = {
+      ...incomingBlank,
+      ts: (incomingBlank["ts"] as number) - 5_000,
+      summary: "   ",
+      status: "TRIAGED",
+      severity: "HIGH",
+      remediation: "Keep lock order.",
+    };
+    fs.mkdirSync(path.dirname(ledger(rootBlank)), { recursive: true });
+    fs.writeFileSync(ledger(rootBlank), `${JSON.stringify(blankTriaged)}\n`);
+
+    expect(appendFrictionRow(rootBlank, incomingBlank)).toMatchObject({ ok: true });
+    const lastBlank = JSON.parse(lines(rootBlank).at(-1)!) as Record<string, unknown>;
+    expect(lastBlank).toMatchObject({
+      status: "TRIAGED",
+      severity: "HIGH",
+      remediation: "Keep lock order.",
+      recurrenceCount: 2,
+      summary: incomingBlank["summary"],
+    });
+    expect(validate(lastBlank)).toEqual({ ok: true });
+
+    const rootKept = tmp();
+    const incomingKept = own(rootKept);
+    const keptTriaged: Record<string, unknown> = {
+      ...incomingKept,
+      ts: (incomingKept["ts"] as number) - 5_000,
+      summary: "Curated triaged friction summary.",
+      status: "TRIAGED",
+      remediation: "Curated remediation.",
+    };
+    fs.mkdirSync(path.dirname(ledger(rootKept)), { recursive: true });
+    fs.writeFileSync(ledger(rootKept), `${JSON.stringify(keptTriaged)}\n`);
+
+    expect(appendFrictionRow(rootKept, incomingKept)).toMatchObject({ ok: true });
+    const lastKept = JSON.parse(lines(rootKept).at(-1)!) as Record<string, unknown>;
+    expect(lastKept).toMatchObject({
+      status: "TRIAGED",
+      remediation: "Curated remediation.",
+      recurrenceCount: 2,
+      summary: "Curated triaged friction summary.",
+    });
+    expect(validate(lastKept)).toEqual({ ok: true });
+  });
 });
 
 describe("engineCallRow", () => {
diff --git a/.bkit/core/engine/ledgers/journal.ts b/.bkit/core/engine/ledgers/journal.ts
index ef7e5cb7d..362aa1fb1 100644
--- a/.bkit/core/engine/ledgers/journal.ts
+++ b/.bkit/core/engine/ledgers/journal.ts
@@ -271,7 +271,13 @@ function recurrence(
       : row["ts"];
   const raised = { recurrenceCount: count + 1, lastConfirmed: ts };
   const reopened = prior["status"] === "CLOSED" ? { status: row["status"] } : {};
-  const carried = { ...prior, ts, ...raised, ...reopened };
+  const backfilledSummary =
+    typeof prior["summary"] === "string" &&
+    prior["summary"].trim() !== "" &&
+    !/[\r\n]/.test(prior["summary"])
+      ? {}
+      : { summary: row["summary"] };
+  const carried = { ...prior, ts, ...raised, ...reopened, ...backfilledSummary };
   return validate(carried).ok ? carried : { ...row, ts, ...raised };
 }
 
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index 382ecbe67..ea50d1be9 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -190,6 +190,7 @@ function baseEnvelope(kind: TelemetryEvent["kind"], overrides: Row = {}): Teleme
 function complianceEvent(overrides: Row = {}): EventOf<"compliance"> {
   return {
     ...baseEnvelope("compliance"),
+    summary: "Compliance rule no-mirror-edit recorded verdict pass for build.",
     run: { parentSha: "abc123" },
     rule: { id: "no-mirror-edit", verdict: "pass" },
     ...overrides,
@@ -204,6 +205,7 @@ function ruleRow(id: string, overrides: Row = {}, verdict = "pass"): EventOf<"co
 function outcomeEvent(overrides: Row = {}): EventOf<"outcome"> {
   return {
     ...baseEnvelope("outcome"),
+    summary: "Workflow build close ended done (PR 42).",
     run: { pr: 42 },
     time: timeOf(60),
     ending: "done",
@@ -222,6 +224,7 @@ function outcomeEvent(overrides: Row = {}): EventOf<"outcome"> {
 function counterEvent(overrides: Row = {}): TelemetryEvent {
   return {
     ...baseEnvelope("counter"),
+    summary: "Workflow build close recorded counter verifyAttempt=1.",
     run: { parentSha: "abc123" },
     counter: { name: "verifyAttempt", value: 1, source: "model-self-report" },
     ...overrides,
@@ -235,6 +238,7 @@ function frictionEvent(key: string, overrides: Row = {}): EventOf<"friction"> {
     category: "agent-rework" as const,
     scope: "bkit-repo" as const,
     severity: "MEDIUM" as const,
+    summary: "Agent reworked step 3 during build.",
     description: "agent reworked step 3",
     ...overrides,
   } as EventOf<"friction">;
@@ -247,6 +251,7 @@ function deferralEvent(key: string, overrides: Row = {}): EventOf<"deferral"> {
     type: "issue" as const,
     category: "agentic",
     severity: "LOW" as const,
+    summary: "Deferred out-of-scope follow-up item.",
     description: "deferred for later",
     reason: "scope-declared" as const,
     ...overrides,
@@ -258,6 +263,7 @@ function failureEvent(key: string, overrides: Row = {}): TelemetryEvent {
     ...baseEnvelope("failure"),
     key,
     severity: "HIGH" as const,
+    summary: "Discovered bug during build verification.",
     description: "found a bug",
     ...overrides,
   } as TelemetryEvent;
@@ -298,6 +304,7 @@ function chatEvent(key: string, overrides: Row = {}): TelemetryEvent {
     ...baseEnvelope("chat"),
     by: { workflow: "chat-stats", step: "scan" },
     key,
+    summary: "Claude-code chat scan summary.",
     session: { platform: "claude-code", id: key.split(":")[1] },
     time: timeOf(10),
     issue: { id: null, all: [], mentioned: [] },
@@ -312,6 +319,7 @@ function runEvent(key: string, overrides: Row = {}): TelemetryEvent {
     ...baseEnvelope("run"),
     by: { workflow: "plan", step: "scan" },
     key,
+    summary: "Workflow plan run 1 for fp:000000000000 ended done.",
     run: {
       fid: "fp:000000000000",
       issue: null,
@@ -1571,6 +1579,7 @@ describe("outcome — shape and inline-jq parity", () => {
       repo: "cbartens/bkit",
       bkit: { version: "4.1.4" },
       by: { workflow: "ship", step: "ship-close-gate" },
+      summary: "Workflow ship close ended done at abc123 (PR 100).",
       run: { parentSha: "abc123", pr: 100 },
       time: timeOf(30),
       ending: "done",
@@ -2308,8 +2317,12 @@ describe("normalize — schema-1 rows to schema 2", () => {
     bkit: { version: "4.1.4" },
     by: { workflow: "build", step: "build-close-workflow" },
   };
-  /** A normalized row restamped with {@link SCHEMA}: schema 2 and 3 differ only in the outcome plan block. */
-  const restamped = (row: Row): Row => ({ ...row, schema: SCHEMA });
+  /** A normalized row restamped with {@link SCHEMA} (and a summary when absent): schema 2 and 3 differ only in the outcome plan block. */
+  const restamped = (row: Row): Row => ({
+    summary: "Normalized row summary.",
+    ...row,
+    schema: SCHEMA,
+  });
 
   it("compliance: rule / result / evidence / parentSha move into run and rule; phase is dropped", () => {
     const old = v1("compliance", {
@@ -3196,3 +3209,113 @@ describe("provenance compatibility through the ledger read paths", () => {
     ]);
   });
 });
+
+describe("summary validation across all 11 kinds and legacy read tolerance", () => {
+  const withoutSummary = (row: object): Record<string, unknown> => {
+    const copy = { ...(row as Record<string, unknown>) };
+    delete copy["summary"];
+    return copy;
+  };
+
+  it("validate requires a single-line non-empty summary across all 11 kinds with no length cap", () => {
+    const validSummary = "One-sentence summary stating what this row records and when it applies.";
+    const longSummary = `One-sentence summary with no character cap ${"x".repeat(420)}.`;
+    const rowsByKind: TelemetryEvent[] = [
+      complianceEvent({ summary: validSummary }),
+      outcomeEvent({ summary: validSummary }),
+      counterEvent({ summary: validSummary }),
+      frictionEvent("f-sum", { summary: validSummary }),
+      deferralEvent("d-sum", { summary: validSummary }),
+      failureEvent("x-sum", { summary: validSummary }),
+      knowledgeEvent("k-sum", { summary: validSummary }),
+      decisionEvent("dec-sum", { summary: validSummary }),
+      featureEvent("1102-sum", { summary: validSummary }),
+      chatEvent("claude-code:s-sum", { summary: validSummary }),
+      runEvent("fp:000000000000:plan:1700000000000", { summary: validSummary }),
+    ];
+    expect(rowsByKind.map((r) => r.kind).sort()).toEqual([...VALID_KINDS].sort());
+
+    for (const row of rowsByKind) {
+      expect(validate(row)).toEqual({ ok: true });
+      expect(validate({ ...(row as Record<string, unknown>), summary: longSummary })).toEqual({
+        ok: true,
+      });
+
+      expect(validate(withoutSummary(row))).toEqual({
+        ok: false,
+        reason: expect.stringContaining("summary"),
+      });
+
+      for (const bad of [
+        null,
+        42,
+        "",
+        "   \t  ",
+        "First sentence.\nSecond line.",
+        "First sentence.\rSecond line.",
+      ]) {
+        expect(validate({ ...(row as Record<string, unknown>), summary: bad })).toEqual({
+          ok: false,
+          reason: expect.stringContaining("summary"),
+        });
+      }
+    }
+  });
+
+  it("older rows without summary remain readable through parse fold and queryLedger", () => {
+    const compSample = complianceEvent({ summary: "Sample compliance summary." });
+    const compId = identity(compSample);
+    const legacyRows: Array<Record<string, unknown>> = [
+      withoutSummary(compSample),
+      withoutSummary(outcomeEvent({ summary: "Sample outcome summary." })),
+      withoutSummary(counterEvent({ summary: "Sample counter summary." })),
+      withoutSummary(frictionEvent("f-legacy", { summary: "Sample friction summary." })),
+      withoutSummary(deferralEvent("d-legacy", { summary: "Sample deferral summary." })),
+      withoutSummary(failureEvent("x-legacy", { summary: "Sample failure summary." })),
+      withoutSummary(featureEvent("1102-legacy", { summary: "Sample feature summary." })),
+      withoutSummary(chatEvent("claude-code:s-legacy", { summary: "Sample chat summary." })),
+      withoutSummary(
+        runEvent("fp:000000000000:plan:1700000000000", { summary: "Sample run summary." }),
+      ),
+    ];
+
+    const raw = `${legacyRows.map((r) => JSON.stringify(r)).join("\n")}\n`;
+    const parsed = parse(raw);
+    expect(parsed.malformedLineCount).toBe(0);
+    expect(parsed.events).toHaveLength(legacyRows.length);
+    for (const ev of parsed.events) {
+      expect(Object.hasOwn(ev, "summary")).toBe(false);
+    }
+
+    const folded = fold(parsed.events);
+    expect(folded.size).toBe(legacyRows.length);
+
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-telemetry-legacy-"));
+    try {
+      const ledgerFile = path.join(dir, "legacy.jsonl");
+      fs.writeFileSync(ledgerFile, raw);
+      const fromDisk = foldFrom([ledgerFile]);
+      expect(fromDisk.malformedLineCount).toBe(0);
+      expect(fromDisk.state.size).toBe(legacyRows.length);
+    } finally {
+      fs.rmSync(dir, { recursive: true, force: true });
+    }
+
+    const allQueried = queryLedger(raw);
+    expect(allQueried.diagnostics).toEqual([]);
+    expect(allQueried.rows).toHaveLength(legacyRows.length);
+    expect(queryLedger(raw, { key: "d-legacy" }).rows).toHaveLength(1);
+
+    for (const legacy of legacyRows) {
+      expect(validate(legacy)).toEqual({
+        ok: false,
+        reason: expect.stringContaining("summary"),
+      });
+      expect(
+        validate({ ...legacy, summary: "Backfilled single-sentence summary on new write." }),
+      ).toEqual({ ok: true });
+    }
+
+    expect(queryLedger(raw, { key: compId }).rows).toHaveLength(1);
+  });
+});
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 03f07a75c..261895965 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -516,6 +516,7 @@ export function mintTs(after?: number): number {
 
 // compliance — one row per run x rule (kind:"compliance")
 export interface CompliancePayload {
+  summary: string;
   run: { parentSha: string };
   rule: { id: string; verdict: "pass" | "fail" | "n/a"; evidence?: string };
 }
@@ -639,6 +640,7 @@ export const OUTCOME_ENDINGS: Set<string> = new Set(["done", "close-failed", "he
 // outcome — one row per WORKFLOW RUN, keyed by (repo, by.workflow, run.parentSha), written
 // by `bkit workflows close`. Blocks that do not apply to the workflow are absent.
 export interface OutcomePayload {
+  summary: string;
   run: RunRef;
   /** null when the run's start row is missing. */
   time: TimeBlock | null;
@@ -671,6 +673,7 @@ export interface OutcomePayload {
 
 // counter — attempt/failure counts, keyed by (repo, by.workflow, run.parentSha, counter.name)
 export interface CounterPayload {
+  summary: string;
   run: { parentSha: string };
   counter: {
     name: string;
@@ -693,7 +696,7 @@ export interface FrictionPayload {
   /** How much this friction hurts — see TelemetrySeverity. */
   severity: TelemetrySeverity;
   /** One sentence: what the row is about and when it applies. The brief listing shows it; `description` carries the detail. */
-  summary?: string;
+  summary: string;
   description: string;
   remediation?: string;
   /** Who observed it: agent | human | phase | orchestrator. Mirrors DeferralPayload.source. */
@@ -720,7 +723,7 @@ export interface DeferralPayload {
   /** Triage severity of the deferred work — see TelemetrySeverity. */
   severity: TelemetrySeverity;
   /** One sentence: what the row is about and when it applies. The brief listing shows it; `description` carries the detail. */
-  summary?: string;
+  summary: string;
   description: string;
   remediation?: string;
   source?: string;
@@ -741,7 +744,7 @@ export interface FailurePayload {
    * via same-`key` append is the flake signal, counted by `updates`. See § Categories.
    */
   category?: string;
-  summary?: string;
+  summary: string;
   /** Triage severity of the discovered bug — see TelemetrySeverity. */
   severity: TelemetrySeverity;
   description: string;
@@ -765,7 +768,7 @@ export interface KnowledgePayload {
 }
 
 // decision — keyed by explicit `key` field (P5)
-interface DecisionPayload {
+export interface DecisionPayload {
   summary: string;
   description?: string;
   rationale?: string;
@@ -782,7 +785,7 @@ export interface FeaturePayload {
   /** DOMAIN category (shared vocabulary with deferral/failure). */
   category: string;
   /** One sentence: what the row is about and when it applies. The brief listing shows it; `description` carries the detail. */
-  summary?: string;
+  summary: string;
   description: string;
   /** The phase ladder — REQUIRED, closed six-value enum. See FeatureStatus. */
   status: FeatureStatus;
@@ -806,6 +809,7 @@ export interface FeaturePayload {
 // field reference (its header); the codec checks the join fields and every total.
 export interface ChatPayload {
   key: string;
+  summary: string;
   session: { platform: string; id: string; [field: string]: unknown };
   time: TimeBlock & { spans?: number[][] };
   issue: { id: string | null; all: string[]; mentioned: string[]; source?: string | null };
@@ -820,6 +824,7 @@ export interface ChatPayload {
 // A run whose log grew is a same-`key` append; last row wins.
 export interface RunPayload {
   key: string;
+  summary: string;
   run: {
     fid: string;
     issue: string | null;
@@ -1886,6 +1891,19 @@ export function validate(event: unknown): ValidationResult {
     }
   }
 
+  // summary — required on write across all 11 kinds: single-line non-empty string with no
+  // character cap; `parse`, `normalize`, `fold` and `queryLedger` stay tolerant of older rows.
+  const summary = e["summary"];
+  if (summary === undefined || summary === null || typeof summary !== "string") {
+    return { ok: false, reason: `${kind} row missing required string field: summary` };
+  }
+  if (summary.trim() === "") {
+    return { ok: false, reason: `${kind} summary must be a non-empty string` };
+  }
+  if (/[\r\n]/.test(summary)) {
+    return { ok: false, reason: `${kind} summary must be a single line` };
+  }
+
   const totals = totalsProblem(e);
   if (totals !== undefined) return { ok: false, reason: `totals: ${totals}` };
 
@@ -2031,7 +2049,7 @@ export function queryLedger(raw: string, filter: LedgerQuery = {}): LedgerQueryR
   const rows = winners
     .map(([, e]) => e)
     .filter((e) => {
-      if (filter.key !== undefined && e.key !== filter.key) return false;
+      if (filter.key !== undefined && (e.key ?? identity(e)) !== filter.key) return false;
       if (filter.status === undefined) return true;
       const status = e.status ?? defaultStatus(String(e.kind));
       return status === filter.status;
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index dd15ec257..8d5e9670e 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -148,17 +148,17 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 <!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
-| `counter` | `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
-| `compliance` | `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
-| `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary?`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
-| `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary?`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
-| `failure` | `key`, `category?` (§ Categories; `"testing"` = flaky / intermittent test), `summary?`, `severity`, `description`, `rootCause?`, `remediation?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append). |
+| `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
+| `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
+| `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
+| `failure` | `key`, `category?` (§ Categories; `"testing"` = flaky / intermittent test), `summary`, `severity`, `description`, `rootCause?`, `remediation?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append). |
 | `knowledge` | `key`, `summary`, `description?`, `rootCause?`, `remediation?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
 | `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
-| `chat` | `key` (`<platform>:<session id>`); `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions}, main:{turns, tokens, context:{peak}, compactions, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Antigravity, Cursor); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
-| `run` | `key` (`<fid>:<workflow>:<start>`); `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
-| `feature` | `key` (the FID), `category` (§ Categories), `summary?`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
+| `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions}, main:{turns, tokens, context:{peak}, compactions, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Antigravity, Cursor); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
+| `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
+| `feature` | `key` (the FID), `category` (§ Categories), `summary`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
 
 ## Who Wrote It — `by.step` vs `by.subagent` vs `by.model`
 
@@ -223,13 +223,13 @@ The prune gates, in order:
 
 ## Summary vs Description
 
-The kinds with both fields are `friction`, `deferral`, `failure`, `knowledge`, `decision` and `feature`.
+Every new entry across all 11 ledger kinds requires a single-line, one-sentence `summary` with no hard character cap, while older rows without `summary` remain readable through `parse()`, `fold()` and `bkit ledgers query`. The kinds that also carry `description` are `friction`, `deferral`, `failure`, `knowledge`, `decision` and `feature`.
 
-- **`summary`:** Write one sentence that says what the row is about and when it applies.
+- **`summary`:** Write one sentence on one line, with no character cap, that says what the row is about and when it applies.
   - A reader of the brief listing (§ Read Idiom) sees only this sentence, and opens the row only when the sentence shows that the row bears on the task.
-  - Name the thing affected (the command, file, tool or step) and the condition or symptom under which the row applies. A topic label alone, such as `Token rotation`, does not say when the row applies.
+  - Name the thing affected (the command, file, tool or step) and the condition, outcome or symptom under which the row applies. A topic label alone, such as `Token rotation`, does not say when the row applies.
+  - Machine-generated stats and harvest rows (`compliance`, `outcome`, `counter`, `chat`, `run`) stamp deterministic one-sentence summaries; scanned `chat` and `run` summaries use fingerprints and counts only, with no repository names, issue numbers, paths, branch names or prompt text.
   - Example: `GitHub MCP / gh 401 immediately after a token rotation`.
-  - Write it on every row of these kinds. § Per-Kind Fields marks it `summary?` on four of them, which shows what `bkit ledgers append` accepts, not what to write.
 - **`description`:** Write the detail a reader needs once the row is open: the evidence, the cause and the context.
   - On `knowledge` and `decision`, leave `description` out when the `summary` says everything.
 
@@ -329,7 +329,7 @@ Fields that change after the first write:

<!-- prettier-ignore -->
 | Field | Changes when |
 | --- | --- |
 | `status` | work closes (`OPEN` → `CLOSED`), or a decision or knowledge row is `SUPERSEDED`. |
-| `summary` | the row's meaning changes (its cause, scope or fix): rewrite it so that it still says what the row is about and when it applies (§ Summary vs Description). A reader of the brief listing passes over a row whose summary describes what the row used to say. |
+| `summary` | the row's meaning changes (its cause, scope or fix), or an older row being updated has none: write one sentence that says what the row is about and when it applies (§ Summary vs Description). A reader of the brief listing passes over a row whose summary describes what the row used to say. |
 | `reason` | `deferral` only: a reviewer adjudicates → `unjustified`, naming the failed test in `description` and setting `status` → `TRIAGED`. One-way: never rewritten, and carried verbatim by every later row. Fold is last-wins, so omitting it erases the verdict and its rate. Gated on the live ledger. |
 | `remediation` | the fix is known — usually after the row was logged mid-workflow. |
 | `severity` | re-triage says it was worse or milder than first thought. |
@@ -458,6 +458,7 @@ The rows are indented here for readability. On disk, each row is a single physic
   "repo": "cbartens/bkit",
   "bkit": { "version": "5.6.0" },
   "by": { "workflow": "ship", "step": "ship-close-workflow" },
+  "summary": "Compliance rule skip-ci-not-head recorded verdict fail for ship (HEAD a1b2c3d carries [skip ci]).",
   "run": { "parentSha": "a1b2c3d" },
   "rule": { "id": "skip-ci-not-head", "verdict": "fail", "evidence": "HEAD a1b2c3d carries [skip ci]" }
 }
@@ -468,6 +469,7 @@ The rows are indented here for readability. On disk, each row is a single physic
   "repo": "cbartens/bkit",
   "bkit": { "version": "5.6.0" },
   "by": { "workflow": "ship", "step": "ship-close-workflow" },
+  "summary": "Workflow ship close ended done at a1b2c3d (PR 412).",
   "run": { "parentSha": "a1b2c3d", "pr": 412 },
   "time": { "start": 1718897600000, "end": 1718900000000, "totalMinutes": 40 },
   "ending": "done",
@@ -485,6 +487,7 @@ The rows are indented here for readability. On disk, each row is a single physic
   "repo": "cbartens/bkit",
   "bkit": { "version": "5.6.0" },
   "by": { "workflow": "build", "step": "build-close-workflow" },
+  "summary": "Workflow build close recorded counter BUILD_ATTEMPT=2.",
   "run": { "parentSha": "a1b2c3d" },
   "counter": { "name": "BUILD_ATTEMPT", "value": 2, "source": "shell-bus" }
 }
@@ -496,6 +499,7 @@ The rows are indented here for readability. On disk, each row is a single physic
   "repo": "fp:9f86d081884c",
   "bkit": { "version": "5.6.0", "versionSource": "repo-history", "via": ["command", "subagent"], "workflows": ["build"], "prompts": ["build"], "cli": { "total": 10, "byVerb": { "steps finish": 6, "counters derive": 3, "workflows close": 1 } } },
   "by": { "workflow": "chat-stats", "step": "scan" },
+  "summary": "Claude-code chat with 120 turns on build (settled).",
   "session": { "platform": "claude-code", "id": "8f9f0a84-6f5a-503d-8484-d56d75424d11", "hostVersion": "2.1.299", "entrypoint": "sdk-cli", "prompts": 14 },
   "time": { "start": 1718900000000, "end": 1718903600000, "totalMinutes": 60, "activeMinutes": 47.5, "spans": [[1718900000000, 1718902400000], [1718903150000, 1718903600000]], "lastActivity": 1718903600000 },
   "issue": { "id": "fp:2c26b46b68ff", "all": ["fp:2c26b46b68ff"], "mentioned": [], "source": "command" },
@@ -519,6 +523,7 @@ The rows are indented here for readability. On disk, each row is a single physic
   "repo": "fp:9f86d081884c",
   "bkit": { "version": "5.6.0" },
   "by": { "workflow": "build", "step": "scan" },
+  "summary": "Workflow build run 1 for fp:4e07408562be ended done.",
   "run": { "fid": "fp:4e07408562be", "issue": "fp:2c26b46b68ff", "n": 1, "parentSha": "a1b2c3d4e5f60718293a4b5c6d7e8f9012345678", "parentShas": ["a1b2c3d4e5f60718293a4b5c6d7e8f9012345678"] },
   "time": { "start": 1718900000000, "end": 1718910000000, "totalMinutes": 166.7, "activeMinutes": 98.4, "activeFrom": { "chats": 1, "bytes": 4812345 }, "lastActivity": 1718910000000 },
   "ending": "done",
diff --git a/.bkit/version b/.bkit/version
index e518d8901..fa56d07ab 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,7 +207,7 @@
     ".bkit/cloud.md": "945c4abe584a15aeca979d5e13b2ea5f8915c5198dc8dd9226b1d020118c4c7d",
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "9bb898a7c5a37b7c9856588a9b7e56521e4590fad83fdb3b95daa394be0addaf",
-    ".bkit/jsonl.md": "77325221a83e5ce9602c0458aceb23e231497e985ee72cfd4133d1b54fd2e56d",
+    ".bkit/jsonl.md": "b12a55e36a71f92d0b3cdec63d1bf6d8c006c3ac56bee437cda0b36fc9522d1e",
     ".bkit/providers.md": "2434def313378c0bd9e7a59a44f93e48f4db031547357c7a3fb44bbe14dd71d5",
     ".bkit/prompts.md": "50f193998512b8b71d053694228b33b0223d152aff87d3ad7fd586dd0a94d649",
     ".bkit/trackers.md": "4d7d9d1488f937225c03bd266c1fe5fad7bf79c199e5dda797e3d277b82e40e5",
diff --git a/dist/commands/comply.js b/dist/commands/comply.js
index 36952c1f7..bf56fcb07 100644
--- a/dist/commands/comply.js
+++ b/dist/commands/comply.js
@@ -144,9 +144,14 @@ export function buildComplianceRows(input) {
         const violation = violationByRule.get(ruleId);
         const verdict = violation != null ? violation.result : "pass";
         const evidence = violation?.evidence;
+        const cleanEvidence = evidence != null ? evidence.replace(/\s*[\r\n]+\s*/g, " ").trim() : "";
+        const summary = cleanEvidence !== ""
+            ? `Compliance rule ${ruleId} recorded verdict ${verdict} for ${workflow} (${cleanEvidence}).`
+            : `Compliance rule ${ruleId} recorded verdict ${verdict} for ${workflow}.`;
         return {
             kind: "compliance",
             by: { workflow, step },
+            summary,
             run: { parentSha },
             rule: { id: ruleId, verdict, ...(evidence != null ? { evidence } : {}) },
         };
diff --git a/dist/commands/workflow/audit-report.js b/dist/commands/workflow/audit-report.js
index bd7a96cd4..04f3a00f0 100644
--- a/dist/commands/workflow/audit-report.js
+++ b/dist/commands/workflow/audit-report.js
@@ -68,8 +68,12 @@ function carriedRow(prior, e, slug) {
         const next = text.indexOf("; audit ", from + mark.length);
         text = text.slice(0, from) + (next < 0 ? "" : text.slice(next));
     }
+    const priorSummary = typeof prior["summary"] === "string" && prior["summary"].trim() !== ""
+        ? prior["summary"]
+        : e.title;
     return {
         ...Object.fromEntries(Object.entries(prior).filter(([k]) => !WRITER_FIELDS.includes(k))),
+        summary: priorSummary,
         severity: rank(prior["severity"]) <= rank(e.severity) ? prior["severity"] : e.severity,
         description: `${text || e.title}${mark}${e.id}: ${e.title} (${e.location})`,
     };
@@ -224,7 +228,9 @@ export function parseAuditReport(text, slug) {
 /**
  * Every key the failures ledger (the working directory's `docs/failures.jsonl`, the file
  * `ledgers append` and `ledgers query` use) already holds, with the finding each row records,
- * so a derived audit key never lands on a different finding's row.
+ * so a derived audit key never lands on a different finding's row. Reads whole rows rather than
+ * `--brief` because deduplication inspects `references` and `description` locations and
+ * `carriedRow` preserves all prior fields on updates.
  */
 export function ledgerKeys(cwd) {
     const file = path.resolve(cwd, "docs", "failures.jsonl");
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index 6c278e383..7b54aa3e3 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -15,7 +15,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { readBkitVersion } from "../../install/version-file.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { APPEND_LEDGERS, SCHEMA, UNJUSTIFIED_REASON, gitEnv, parse, queryLedger, mintTs, resolveRepoSlug, defaultStatus, validate, withLineage, writerProblem, } from "../../ledgers/telemetry.js";
+import { APPEND_LEDGERS, SCHEMA, UNJUSTIFIED_REASON, gitEnv, identity, normalize, parse, queryLedger, mintTs, resolveRepoSlug, defaultStatus, validate, withLineage, writerProblem, } from "../../ledgers/telemetry.js";
 import { COMPACT_LEDGERS, compactLedgers } from "../../ledgers/compact.js";
 import { CORRECTION_REJECTED_ROW, CORRECTION_SUCCEEDED_ROW, actionHash, appendHeld, appendLine, correctionScope, ledgerEffect, ledgerIntent, ledgerOperation, ledgerOperationsFile, pendingLedgerIntentsFor, recordLedgerIntent, recordLedgerOperation, statusTimestamp, withTargetLock, writePrepared, } from "../../ledgers/status.js";
 import { CommandError, CorrectionExhausted, EXIT, INVOCATION_FLAG, invocationDir, isIgnoredPath, isSharedBranch, NoWriteRejection, parseJson, UncertainEffect, wholeNumber, } from "../lib.js";
@@ -831,14 +831,18 @@ export const ledgersCommand = {
                     name: "ledger",
                     type: "string",
                     required: true,
-                    help: Object.keys(APPEND_LEDGERS).join(" | "),
+                    help: [...Object.keys(APPEND_LEDGERS), "issues"].join(" | "),
+                },
+                {
+                    name: "key",
+                    type: "string",
+                    help: "only the winner with this key (or composite identity on stats rows)",
                 },
-                { name: "key", type: "string", help: "only the winner with this key" },
                 { name: "status", type: "string", help: "only winners whose status is this (e.g. ACTIVE)" },
                 {
                     name: "brief",
                     type: "boolean",
-                    help: "print each row as its key, status and summary only, on any ledger; a row with no summary lists the start of its description; read one whole row with --key",
+                    help: "print each row as its key, status and summary only, on any ledger; a row with no summary lists the start of its description or a synthesized stats summary; read one whole row with --key",
                 },
                 {
                     name: "limit",
@@ -1783,15 +1787,63 @@ function decodeCursor(text) {
 /** How much of a description stands in for a missing summary in the `--brief` listing. */
 const BRIEF_DESCRIPTION_CHARS = 200;
 const filled = (value) => value !== undefined && value !== null && !(typeof value === "string" && value.trim() === "");
+/** Ledgers readable through `bkit ledgers query`: all append ledgers plus `.bkit/issues.jsonl`. */
+const QUERY_LEDGERS = {
+    ...APPEND_LEDGERS,
+    issues: { file: COMPACT_LEDGERS.issues },
+};
+const COMPOSITE_KEY_KINDS = new Set(["compliance", "counter", "outcome"]);
+/** Synthesize a single-line fallback summary for an older stats row without `summary` or `description`. */
+function statsFallbackSummary(norm) {
+    const kind = String(norm["kind"] ?? "");
+    const wf = String(norm["by"]?.["workflow"] ?? "workflow");
+    if (kind === "compliance") {
+        const rule = norm["rule"] ?? {};
+        return `Compliance rule ${String(rule["id"] ?? "rule")} recorded verdict ${String(rule["verdict"] ?? "unknown")} for ${wf}.`;
+    }
+    if (kind === "counter") {
+        const c = norm["counter"] ?? {};
+        const val = c["value"] !== undefined ? String(c["value"]) : "?";
+        return `Workflow ${wf} close recorded counter ${String(c["name"] ?? "counter")}=${val}.`;
+    }
+    if (kind === "outcome") {
+        const ending = String(norm["ending"] ?? "done");
+        const run = norm["run"] ?? {};
+        const sha = typeof run["parentSha"] === "string" && run["parentSha"] !== ""
+            ? ` at ${run["parentSha"]}`
+            : "";
+        return `Workflow ${wf} close ended ${ending}${sha}.`;
+    }
+    if (kind === "chat") {
+        const session = norm["session"] ?? {};
+        const platform = String(session["platform"] ?? "agent");
+        const scan = norm["scan"] ?? {};
+        const state = scan["settled"] === false ? "open" : "settled";
+        const keyPart = typeof norm["key"] === "string" && norm["key"] !== "" ? ` ${norm["key"]}` : "";
+        return `${platform.charAt(0).toUpperCase() + platform.slice(1)} chat${keyPart} (${state}).`;
+    }
+    if (kind === "run") {
+        const r = norm["run"] ?? {};
+        const ordinal = r["n"] !== undefined ? ` #${String(r["n"])}` : "";
+        const fid = typeof r["fid"] === "string" && r["fid"] !== "" ? ` for ${r["fid"]}` : "";
+        return `Workflow ${wf} run${ordinal}${fid} ended ${String(norm["ending"] ?? "done")}.`;
+    }
+    return undefined;
+}
 /** The `--brief` listing of one row: the three fields a reader needs to pick the rows to read whole.
- * A row with no summary lists the start of its description, so every ledger lists every row by its text. */
+ * A row with no summary lists the start of its description (or a fallback summary on older stats rows). */
 function briefRow(row) {
     const stored = (row ?? {});
+    const norm = normalize(stored);
     const brief = {};
-    for (const field of ["key", "status"]) {
-        if (stored[field] !== undefined)
-            brief[field] = stored[field];
+    if (stored["key"] !== undefined) {
+        brief.key = stored["key"];
+    }
+    else if (COMPOSITE_KEY_KINDS.has(String(norm["kind"] ?? ""))) {
+        brief.key = identity(norm);
     }
+    if (stored["status"] !== undefined)
+        brief.status = stored["status"];
     if (filled(stored.summary)) {
         brief.summary = stored.summary;
     }
@@ -1802,15 +1854,20 @@ function briefRow(row) {
                 ? `${text.slice(0, BRIEF_DESCRIPTION_CHARS).join("")}…`
                 : text.join("");
     }
+    else {
+        const fallback = statsFallbackSummary(norm);
+        if (fallback !== undefined)
+            brief.summary = fallback;
+    }
     return brief;
 }
 function query(ctx) {
     const root = rootOf(ctx);
     const ledger = String(ctx.flags.ledger);
-    if (!Object.hasOwn(APPEND_LEDGERS, ledger)) {
-        throw new CommandError(EXIT.USAGE, `--ledger must be one of ${Object.keys(APPEND_LEDGERS).join(", ")} (got '${ledger}')`);
+    if (!Object.hasOwn(QUERY_LEDGERS, ledger)) {
+        throw new CommandError(EXIT.USAGE, `--ledger must be one of ${Object.keys(QUERY_LEDGERS).join(", ")} (got '${ledger}')`);
     }
-    const { file } = APPEND_LEDGERS[ledger];
+    const { file } = QUERY_LEDGERS[ledger];
     const filter = { key: str(ctx.flags.key), status: str(ctx.flags.status) };
     const limit = wholeNumber(ctx.flags.limit, "limit", QUERY_PAGE, 1);
     const filterId = JSON.stringify([filter.key ?? null, filter.status ?? null]);
@@ -2240,9 +2297,17 @@ export function unjustifiedRow(row, fid, held) {
             continue;
         out[k] = v;
     }
+    const priorSummary = typeof row["summary"] === "string" &&
+        row["summary"].trim() !== "" &&
+        !/[\r\n]/.test(row["summary"])
+        ? row["summary"]
+        : undefined;
+    const keyLabel = typeof row["key"] === "string" && row["key"] !== "" ? row["key"] : "deferral";
     out["kind"] = "deferral";
     out["reason"] = UNJUSTIFIED_REASON;
     out["status"] = "TRIAGED";
+    out["summary"] =
+        priorSummary ?? `Deferral ${keyLabel} adjudicated unjustified during triage for ${fid}.`;
     out["description"] =
         `Adjudicated unjustified by bkit ledgers triage for ${fid}: every deferral test holds (${held.join(", ")}).`;
     // The ship orchestrator's sweep step is the writer, so the row clears the kind's writer check.
diff --git a/dist/commands/workflow/roadmap.js b/dist/commands/workflow/roadmap.js
index 66229f242..430de92f9 100644
--- a/dist/commands/workflow/roadmap.js
+++ b/dist/commands/workflow/roadmap.js
@@ -292,6 +292,7 @@ export function featureRow(root, o) {
         },
         by: { workflow: o.workflow, step: o.step },
         category: "agentic",
+        summary: `Feature ${o.fid} reached ${o.status} after ${o.workflow} close.`,
         description: `${phase} closed for ${o.fid}`,
         status: o.status,
     };
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 053983d58..9c4f64202 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -502,10 +502,14 @@ export function restateOutcome(tree, status, workflow, dispatch, log) {
     const { schema: _s, ts: _t, bkit: _b, ...draft } = outcome;
     const entry = ciEntry(dispatch);
     const ci = [...(draft.ci ?? []), entry];
+    const ending = entry.status === "unresolved" ? "close-failed" : "done";
+    const ciStatus = (entry.status ?? "unknown").replace(/\s*[\r\n]+\s*/g, " ").trim() || "unknown";
+    const reasonSuffix = entry.reason
+        ? ` (${entry.reason.replace(/\s*[\r\n]+\s*/g, " ").trim()})`
+        : "";
+    const summary = `Workflow ${workflow} close restated as ${ending} after CI dispatch ${ciStatus}${reasonSuffix} at ${sha}.`;
     try {
-        appendLedgerRows(tree, "stats", [
-            { ...draft, ending: entry.status === "unresolved" ? "close-failed" : "done", ci },
-        ]);
+        appendLedgerRows(tree, "stats", [{ ...draft, summary, ending, ci }]);
         return true;
     }
     catch (err) {
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 7bb890f78..9ff551a63 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1215,13 +1215,16 @@ export function closeWorkflow(cwd, o, log) {
         : runLines(where.tree, base, parentSha);
     const startedRows = new Set(events.filter((e) => e.type === "workflow-started" && e.workflow === workflow).map((e) => e.at)).size;
     const by = { workflow, step };
+    const counterName = `${workflow.toUpperCase()}_ATTEMPT`;
+    const counterValue = Math.max(1, startedRows);
     const counterRow = {
         kind: "counter",
         by,
+        summary: `Workflow ${workflow} close recorded counter ${counterName}=${counterValue}.`,
         run: { parentSha },
         counter: {
-            name: `${workflow.toUpperCase()}_ATTEMPT`,
-            value: Math.max(1, startedRows),
+            name: counterName,
+            value: counterValue,
             source: "shell-bus",
         },
     };
@@ -1247,6 +1250,7 @@ export function closeWorkflow(cwd, o, log) {
     const outcomeRow = {
         kind: "outcome",
         by,
+        summary: `Workflow ${workflow} close ended ${ending} at ${parentSha}${o.prNumber === undefined ? "" : ` (PR ${o.prNumber})`}.`,
         run: { parentSha, ...(o.prNumber === undefined ? {} : { pr: o.prNumber }) },
         time: startKnown === undefined ? null : timeBlock(startKnown, Math.max(startKnown, endMs)),
         ending,
diff --git a/dist/ledgers/journal.js b/dist/ledgers/journal.js
index 4aec47ce5..f87023029 100644
--- a/dist/ledgers/journal.js
+++ b/dist/ledgers/journal.js
@@ -206,7 +206,12 @@ function recurrence(prior, row) {
         : row["ts"];
     const raised = { recurrenceCount: count + 1, lastConfirmed: ts };
     const reopened = prior["status"] === "CLOSED" ? { status: row["status"] } : {};
-    const carried = { ...prior, ts, ...raised, ...reopened };
+    const backfilledSummary = typeof prior["summary"] === "string" &&
+        prior["summary"].trim() !== "" &&
+        !/[\r\n]/.test(prior["summary"])
+        ? {}
+        : { summary: row["summary"] };
+    const carried = { ...prior, ts, ...raised, ...reopened, ...backfilledSummary };
     return validate(carried).ok ? carried : { ...row, ts, ...raised };
 }
 /** The same-`key` friction row in `text` that `fold` keeps: highest `ts`, the later line on a tie. */
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index 8baa41182..c6266115e 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -1219,6 +1219,18 @@ export function validate(event) {
             return { ok: false, reason: "feature row missing required payload field: description" };
         }
     }
+    // summary — required on write across all 11 kinds: single-line non-empty string with no
+    // character cap; `parse`, `normalize`, `fold` and `queryLedger` stay tolerant of older rows.
+    const summary = e["summary"];
+    if (summary === undefined || summary === null || typeof summary !== "string") {
+        return { ok: false, reason: `${kind} row missing required string field: summary` };
+    }
+    if (summary.trim() === "") {
+        return { ok: false, reason: `${kind} summary must be a non-empty string` };
+    }
+    if (/[\r\n]/.test(summary)) {
+        return { ok: false, reason: `${kind} summary must be a single line` };
+    }
     const totals = totalsProblem(e);
     if (totals !== undefined)
         return { ok: false, reason: `totals: ${totals}` };
@@ -1320,7 +1332,7 @@ export function queryLedger(raw, filter = {}) {
     const rows = winners
         .map(([, e]) => e)
         .filter((e) => {
-        if (filter.key !== undefined && e.key !== filter.key)
+        if (filter.key !== undefined && (e.key ?? identity(e)) !== filter.key)
             return false;
         if (filter.status === undefined)
             return true;
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index 9cf484b03..88ffe0760 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -36,13 +36,14 @@
  * applies them: per-task test counts are stored per task, each agent's largest turn per agent.
  *
  * Row format (`schema: 3`). Every row starts with the same top section:
- *   schema, ts, kind, key, repo, bkit: {version, ...}, by: {workflow, step}
+ *   schema, ts, kind, key, repo, bkit: {version, ...}, by: {workflow, step}, summary
  * `by` = `chat-stats` / `scan` on a `chat` row, the run's workflow / `scan` on a `run` row.
+ * Every row carries a single-line, privacy-preserving `summary` (fingerprints and counts only).
  * Durations are minutes, named `totalMinutes` / `activeMinutes`; timestamps are unix ms. A field
  * that is absent does not apply; `null` = it applies but could not be measured. A total sits
  * beside its parts (`code` / `tests` / `docs`) or beside a `by<What>` map, and is computed from
- * them just before the write; validateTotals() checks every total, and a row that fails is not
- * written (`[bkit-telemetry] ... not written: <reason>` on stderr).
+ * them just before the write; writableRows() checks `summary` and validateTotals(), and a row that
+ * fails is not written (`[bkit-telemetry] ... not written: <reason>` on stderr).
  *
  * `chat` row = one chat with its subagents folded in. key = `<platform>:<session id>`.
  *   bkit     version (null = none found), versionSource (`repo-history` | `prompt` | `none`),
@@ -899,6 +900,14 @@ export function usageByRun(main, subs, runs) {
   return out;
 }
 
+function chatSummary(platform, turns, wfNames, settled) {
+  const host = String(platform || "agent").replace(/\s*[\r\n]+\s*/g, " ").trim();
+  const turnWord = turns === 1 ? "1 turn" : `${turns} turns`;
+  const wfClause = wfNames.length > 0 ? ` on ${wfNames.join(", ")}` : "";
+  const state = settled === false ? "open" : "settled";
+  return `${host.charAt(0).toUpperCase() + host.slice(1)} chat with ${turnWord}${wfClause} (${state}).`;
+}
+
 /**
  * @param {string} platform  key of HOSTS
  * @param {string} sessionId
@@ -1017,6 +1026,7 @@ export function chatRow(platform, sessionId, main, subs, repo, history, source,
   const key = `${platform}:${sessionId}`;
   const issueAll = issueNums.map((n) => issueFp(repo.slug, n));
   const worked = chatRuns({ key, repo: repoFp(repo.slug), issues: issueAll, start, end }, runs);
+  const totalTurns = sumOf(Object.values(byModel).map((m) => m.turns));
 
   return {
     schema: SCHEMA,
@@ -1033,6 +1043,7 @@ export function chatRow(platform, sessionId, main, subs, repo, history, source,
       cli: { total: sumOf(Object.values(byVerb)), byVerb },
     },
     by: { workflow: "chat-stats", step: "scan" },
+    summary: chatSummary(platform, totalTurns, wfNames, source.settled),
     session: {
       platform,
       id: sessionId,
@@ -1729,6 +1740,7 @@ export function runRows(dir, repo, history, activity = () => null, usage = () =>
       build.redTests =
         (steps.byStep["build-task-red"]?.n ?? 0) + (steps.byStep["build-tests-red"]?.n ?? 0);
     }
+    const ending = endingOf(run, dir, ordinal);
     return {
       schema: SCHEMA,
       ts: end,
@@ -1737,6 +1749,7 @@ export function runRows(dir, repo, history, activity = () => null, usage = () =>
       repo: repoFp(repo.slug),
       bkit: { version: versionAt(history, start) ?? null },
       by: { workflow: run.workflow, step: "scan" },
+      summary: `Workflow ${run.workflow} run #${ordinal} for ${fidFp} ended ${ending}.`,
       run: {
         fid: fidFp,
         issue,
@@ -1753,7 +1766,7 @@ export function runRows(dir, repo, history, activity = () => null, usage = () =>
         // The log's last row of any kind, rows after the end row included: what `settled` is judged on.
         lastActivity: msOf(run.last.at) || end,
       },
-      ending: endingOf(run, dir, ordinal),
+      ending,
       ci: run.rows
         .filter((r) => r.type === "step-done" && /-close-workflow$/.test(r.step ?? ""))
         .filter((r) => r.ciDispatch)
@@ -2437,9 +2450,21 @@ export function validateTotals(row) {
   return problems.length ? { ok: false, reason: problems[0] } : { ok: true };
 }
 
-/** The rows that pass validateTotals(); each other one is logged and left out. */
+function summaryProblem(r) {
+  if (typeof r?.summary !== "string") return "missing required string field: summary";
+  if (r.summary.trim() === "") return "summary must be a non-empty string";
+  if (/[\r\n]/.test(r.summary)) return "summary must be a single line";
+  return null;
+}
+
+/** The rows that carry a single-line non-empty summary and pass validateTotals(); each other one is logged and left out. */
 export function writableRows(rows, log = console.error) {
   return rows.filter((r) => {
+    const s = summaryProblem(r);
+    if (s !== null) {
+      log(`[bkit-telemetry] ${r.kind} row ${r.key} not written: ${s}`);
+      return false;
+    }
     const v = validateTotals(r);
     if (!v.ok) log(`[bkit-telemetry] ${r.kind} row ${r.key} not written: ${v.reason}`);
     return v.ok;
@@ -3437,7 +3462,7 @@ export async function scan({
         subs,
         repo,
         versionHistory(repo.root),
-        chat,
+        { ...chat, settled },
         windows,
       );
       row.time.lastActivity = Number.isFinite(chat.mtime) ? Math.round(chat.mtime) : now;
diff --git a/scripts/harvest/bkit-harvest.test.mjs b/scripts/harvest/bkit-harvest.test.mjs
index 2a10a0dcf..f557fd5ea 100644
--- a/scripts/harvest/bkit-harvest.test.mjs
+++ b/scripts/harvest/bkit-harvest.test.mjs
@@ -3266,6 +3266,127 @@ await test("report shows per-run tokens and owner waits", () => {
   assert.match(md, /\| design \| done \| 21 \| 3\.0 \(1\.0 \/ 2\.0\) \| 1 \+ open \| 13 \| 60 \|/);
 });
 
+await test("chatRow and runRows stamp privacy-safe one-sentence summaries", () => {
+  const mainCounts = counts({
+    cwd: "/secret/path/acme/widget",
+    turns: 3,
+    workflows: [{ workflow: "build", issue: 650 }],
+    mentions: [650],
+    models: {
+      "claude-opus-4-6": {
+        turns: 3,
+        input: 100,
+        cacheWrite: 0,
+        cacheRead: 0,
+        output: 50,
+        outputEst: 0,
+        read: 100,
+      },
+    },
+  });
+  const chatSettled = chatRow(
+    "claude-code",
+    "s-priv",
+    mainCounts,
+    [],
+    { slug: "acme/widget", root: repoDir },
+    [],
+    { files: 1, bytes: 20, settled: true },
+  );
+  const chatOpen = chatRow(
+    "claude-code",
+    "s-priv-open",
+    mainCounts,
+    [],
+    { slug: "acme/widget", root: repoDir },
+    [],
+    { files: 1, bytes: 20, settled: false },
+  );
+  for (const c of [chatSettled, chatOpen]) {
+    assert.equal(typeof c.summary, "string");
+    assert.match(c.summary, /^\S[^\r\n]*$/);
+    assert.match(c.summary, /claude-code/i);
+    assert.match(c.summary, /3/);
+    assert.match(c.summary, /build/i);
+    for (const leak of [
+      "acme",
+      "widget",
+      "secret",
+      "650",
+      "feat/",
+      "/secret",
+      "prompt text",
+      repoDir,
+    ]) {
+      assert.ok(!c.summary.includes(leak), `chat summary leaked ${leak}: ${c.summary}`);
+    }
+  }
+  assert.notEqual(chatSettled.summary, chatOpen.summary);
+
+  const runs = runRows(logDir, { slug: "acme/widget", root: repoDir }, []);
+  assert.ok(runs.length >= 3);
+  for (const r of runs) {
+    assert.equal(typeof r.summary, "string");
+    assert.match(r.summary, /^\S[^\r\n]*$/);
+    assert.match(r.summary, new RegExp(r.by.workflow, "i"));
+    assert.ok(r.summary.includes(String(r.run.n)));
+    assert.ok(r.summary.includes(r.ending));
+    assert.ok(r.summary.includes(r.run.fid));
+    const withoutFp = r.summary.replaceAll(r.run.fid, "");
+    for (const leak of ["acme", "widget", "secret", "650", logDir, repoDir]) {
+      assert.ok(!withoutFp.includes(leak), `run summary leaked ${leak}: ${r.summary}`);
+    }
+  }
+
+  const scanned = readLedger(statsFile).filter((r) => r.kind === "chat" || r.kind === "run");
+  assert.ok(scanned.length >= 6);
+  for (const r of scanned) {
+    assert.equal(typeof r.summary, "string");
+    assert.match(r.summary, /^\S[^\r\n]*$/);
+  }
+});
+
+await test("writableRows skips a chat or run row missing a summary", () => {
+  const goodChat = {
+    ...writtenChat(),
+    summary: "Claude-code chat with 2 turns on build (settled).",
+  };
+  const goodRun = {
+    ...writtenRun(),
+    summary: "Build run #2 for fp:000000000000 ended done.",
+  };
+
+  const missingChat = structuredClone(goodChat);
+  delete missingChat.summary;
+  const blankChat = { ...structuredClone(goodChat), summary: "   " };
+  const multilineChat = { ...structuredClone(goodChat), summary: "First sentence.\nSecond line." };
+
+  const missingRun = structuredClone(goodRun);
+  delete missingRun.summary;
+  const blankRun = { ...structuredClone(goodRun), summary: "" };
+  const multilineRun = { ...structuredClone(goodRun), summary: "First sentence.\rSecond line." };
+
+  const said = [];
+  const kept = writableRows(
+    [
+      goodChat,
+      missingChat,
+      blankChat,
+      multilineChat,
+      goodRun,
+      missingRun,
+      blankRun,
+      multilineRun,
+    ],
+    (m) => said.push(m),
+  );
+  assert.deepEqual(kept, [goodChat, goodRun]);
+  assert.equal(said.length, 6);
+  for (const line of said) {
+    assert.match(line, /^\[bkit-telemetry\] (chat|run) row \S+ not written: .*summary/i);
+  }
+});
+
 /** The Cursor transcript has no folder, so its issue is fingerprinted under the "none" repo. */
 function fingerprintNone(n) {
   return issueFp("none", n);
