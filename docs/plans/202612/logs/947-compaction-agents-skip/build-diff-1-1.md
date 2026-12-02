diff --git a/.agents/plugins/bkit/hooks/bkit-rules.cjs b/.agents/plugins/bkit/hooks/bkit-rules.cjs
index 5dc17b346..b0ef98b8f 100644
--- a/.agents/plugins/bkit/hooks/bkit-rules.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-rules.cjs
@@ -40,16 +40,19 @@ const os = require("node:os");
 const path = require("node:path");
 const crypto = require("node:crypto");
 
-// --- Rules-read advisory: the one first-tool-call nudge (bkit renders it from this one
-// source into every host hook whose host has no session-start event: opencode, Codex,
-// Antigravity). Advisory only: it names `.agents/rules.md` and no other file, never blocks
-// and never throws. Needs `fs`, `os` and `path` in scope; the host's own code above
-// declares them. Plain declarations only — no `export` and no `import`: renderParts copies
-// these bytes into each host template, so either would make the rendered CJS hook invalid.
+// --- Rules-read advisory: the startup and post-compaction `.agents/rules.md` nudges (bkit
+// renders them from this one source into Codex, Antigravity and OpenCode `bkit-rules.*`).
+// Advisory only: names `.agents/rules.md` and no other file, never blocks and never throws.
+// Needs `fs`, `os` and `path` in scope; the host's own code above declares them. Plain
+// declarations only — no `export` and no `import`: renderParts copies these bytes into each
+// host template, so either would make the rendered CJS hook invalid.
 
 const RULES_READ_ADVISORY =
   "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";
 
+const RULES_COMPACT_ADVISORY =
+  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.";
+
 /**
  * The OS-temp dir holding one state file per session the advisory already reached. Per
  * user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
@@ -62,6 +65,9 @@ function rulesAdvisoryStateDir() {
 /** State files this process could not write, standing in for them for the process's life. */
 const rulesAdvisedInProcess = new Set();
 
+/** Sessions with a re-armed post-compaction nudge when the temp dir cannot be written. */
+const rulesCompactPendingInProcess = new Set();
+
 /** One state file per session id; a payload with no id falls back to one shared bucket. */
 function rulesAdvisoryFile(sessionId) {
   const safe =
@@ -82,20 +88,68 @@ function rulesAdvisoryGc() {
 }
 
 /**
- * The advisory the first time `sessionId` is seen, null after. State lives in the OS temp
- * dir — never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error
- * returns the advisory instead of throwing, so the nudge is never lost to a bad state, and
- * the process remembers it, so a long-lived host (opencode) does not repeat it every call.
+ * Emit the post-compaction advisory immediately (Codex `SessionStart` `source === "compact"`)
+ * while marking `sessionId` startup-advised so a later `PreToolUse` does not emit startup text.
+ */
+function rulesCompactAdvice(sessionId) {
+  const file = rulesAdvisoryFile(sessionId);
+  rulesCompactPendingInProcess.delete(file);
+  rulesAdvisedInProcess.add(file);
+  try {
+    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
+    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    rulesAdvisoryGc();
+  } catch {
+    rulesAdvisedInProcess.add(file);
+  }
+  return RULES_COMPACT_ADVISORY;
+}
+
+/**
+ * Re-arm `sessionId` after a host compaction event (OpenCode 1.x `session.compacted` or 2.x
+ * `session.compaction.ended`) so the next deliverable `rulesReadAdviceOnce()` call returns
+ * `RULES_COMPACT_ADVISORY` once.
+ */
+function rearmRulesCompactAdvice(sessionId) {
+  const file = rulesAdvisoryFile(sessionId);
+  rulesAdvisedInProcess.add(file);
+  try {
+    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
+    fs.writeFileSync(file, JSON.stringify({ at: Date.now(), compactPending: true }), "utf-8");
+    rulesCompactPendingInProcess.delete(file);
+    rulesAdvisoryGc();
+  } catch {
+    rulesCompactPendingInProcess.add(file);
+  }
+}
+
+/**
+ * The startup advisory the first time `sessionId` is seen, `RULES_COMPACT_ADVISORY` once after
+ * `rearmRulesCompactAdvice(sessionId)`, and null otherwise. State lives in the OS temp dir —
+ * never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error falls back
+ * to in-process sets instead of throwing.
  */
 function rulesReadAdviceOnce(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
   try {
-    if (fs.existsSync(file)) return null;
+    if (fs.existsSync(file)) {
+      const pending =
+        rulesCompactPendingInProcess.delete(file) ||
+        fs.readFileSync(file, "utf-8").includes('"compactPending":true');
+      if (!pending) return null;
+      fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+      rulesAdvisoryGc();
+      return RULES_COMPACT_ADVISORY;
+    }
     fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
     fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
     rulesAdvisoryGc();
-    return RULES_READ_ADVISORY;
+    return rulesCompactPendingInProcess.delete(file) ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
   } catch {
+    if (rulesCompactPendingInProcess.delete(file)) {
+      rulesAdvisedInProcess.add(file);
+      return RULES_COMPACT_ADVISORY;
+    }
     if (rulesAdvisedInProcess.has(file)) return null;
     rulesAdvisedInProcess.add(file);
     return RULES_READ_ADVISORY;
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 3c3d8e27b..04bd4d572 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -149,14 +149,14 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
 | `failure` | `key`, `category?` (§ Categories; `"testing"` = flaky / intermittent test), `summary`, `severity`, `description`, `rootCause?`, `remediation?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append). |
 | `knowledge` | `key`, `summary`, `description?`, `rootCause?`, `remediation?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
 | `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
-| `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions}, main:{turns, tokens, context:{peak}, compactions, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Antigravity, Cursor); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
+| `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions, compactionRulesRereads?}, main:{turns, tokens, context:{peak}, compactions, compactionRulesRereads?, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `compactionRulesRereads` = compactions followed by a `.agents/rules.md` read before the next compaction, `<= compactions` and summed across `main` and `agents.byAgent[*].usage`; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Antigravity, Cursor); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
 | `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
 | `feature` | `key` (the FID), `category` (§ Categories), `summary`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 8ea654581..c57ec219a 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -327,7 +327,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 | `guardrails-read.js` | Antigravity, Cursor `guardrails` | `classifyRead` over `secretFileKind`: deny a private-key file (`mayNameKeyFile`), ask `.env` / `.env.*` (not `.env.example`) |
 | `preflight-tracker.sh` | Claude, Cursor `preflight` | Tracker guard: GitHub (REST), Linear (GraphQL) and Jira (`bkit issues fetch`) key / issue checks, `bkit:auto` + terminal-by-category guards; a session with no issue id is unguarded; a non-digit `GITHUB_ISSUE_ID` or an unknown `bkit.tracker.default` fails |
 | `preflight-rules.sh` | Claude, Cursor `preflight` | the two rules-read advisory sentences (startup, and after a compaction when the payload's `source` is `compact`) and their `emit_context` call, merged into the one SessionStart JSON document |
-| `session-rules-advisory.js` | Codex, Antigravity, OpenCode `rules` | the rules-read advisory sentence plus the once-per-session helper (`rulesReadAdviceOnce`, per-user OS-temp state, 24h GC) |
+| `session-rules-advisory.js` | Codex, Antigravity, OpenCode `rules` | the startup and post-compaction rules-read advisory sentences (`RULES_READ_ADVISORY`, `RULES_COMPACT_ADVISORY`) plus the session helpers (`rulesReadAdviceOnce`, `rulesCompactAdvice`, `rearmRulesCompactAdvice`, per-user OS-temp state with in-process fallback, 24h GC) |
 
 Per host, outside the parts:
 
@@ -353,28 +353,29 @@ Per host, outside the parts:
 
 ### Rules-read advisory
 
-The session-start nudge, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCode). One constant sentence names `.agents/rules.md` as required reading and never names `AGENTS.md`. It never blocks a session and never changes an exit code. Delivery rides each host's earliest event: `SessionStart` where the host has one (Claude, Cursor, Antigravity), the first tool call where it does not (Codex, OpenCode).
+The session-start nudge, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCode). One constant sentence names `.agents/rules.md` as required reading and never names `AGENTS.md`. It never blocks a session and never changes an exit code. Delivery rides each host's earliest event: `SessionStart` where the host has one (Claude, Codex, Antigravity, Cursor), and the first tool call where it does not (OpenCode, plus `PreToolUse` fallbacks on Codex and Antigravity).
 
 <!-- prettier-ignore -->
 | Host | File | Registration | Delivery |
 | --- | --- | --- | --- |
 | Claude | `.claude/hooks/bkit-preflight.sh` | `.claude/settings.json` → `hooks.SessionStart` | spliced from the part `preflight-rules.sh`, merged into the one session-start JSON document: the advisory alone on an IDE session, the advisory plus the Linear guard result on a cloud session, from a `printf` path that needs no `python3` |
-| Codex | `.codex/hooks/bkit-rules.cjs` | `.codex/hooks.json` → `hooks.PreToolUse`, two single-value groups (`apply_patch`, `Bash`) | no session-start event: `additionalContext` once per session |
+| Codex | `.codex/hooks/bkit-rules.cjs` | `.codex/hooks.json` → `hooks.SessionStart` + `hooks.PreToolUse`, two single-value groups (`apply_patch`, `Bash`) | `SessionStart` emits `additionalContext` at startup and after each compaction (`source: "compact"`), with `PreToolUse` as a once-per-session fallback |
 | Antigravity | `.agents/plugins/bkit/hooks/bkit-rules.cjs` | `.agents/plugins/bkit/hooks.json` → `hooks.SessionStart` (flat handler list) | `SessionStart` injects `{ injectSteps: [{ systemMessage: { systemMessage } }] }` once per conversation (parent and each `invoke_subagent` child); falls back to deny-once on `PreToolUse` payloads |
 | Cursor | `.cursor/hooks/bkit-preflight.sh` | `.cursor/hooks.json` → `hooks.sessionStart` | same part, same one-document merge, in Cursor's `{ additional_context }` shape |
-| OpenCode | `.opencode/plugin/bkit-rules.js` | `.opencode/opencode.json` → `plugin` array (spec `./plugin/bkit-rules.js`) | no session-start event: appended to the first tool result in `execute.after` |
+| OpenCode | `.opencode/plugin/bkit-rules.js` | `.opencode/opencode.json` → `plugin` array (spec `./plugin/bkit-rules.js`) | no session-start event: appended to the first deliverable tool result in `execute.after` (`tool.execute.after` on 1.x), and re-armed on each session compaction |
 
 **After a compaction:** A compaction replaces the agent's read of `.agents/rules.md` with a summary, so the read must be repeated.
 
-- Claude: `SessionStart` fires again with `source: "compact"`. The hook then sends a second sentence in place of the startup one: the earlier read is gone, read the file again before the next action. Every other `source` gets the startup sentence.
-- Codex, Cursor, OpenCode: no note after a compaction. The advisory reaches a session once, at its start or first tool call.
-- Antigravity: no note after a compaction, because the host has no compaction event (§ ReadGuard).
+- Claude: `SessionStart` fires again with `source: "compact"`. The hook sends `BKIT_RULES_COMPACT_ADVISORY` in place of the startup sentence: the earlier read is gone, read the file again before the next action. Every other `source` gets the startup sentence.
+- Codex: `SessionStart` fires with `source: "compact"`. `bkit-rules.cjs` emits `RULES_COMPACT_ADVISORY` under `hookEventName: "SessionStart"` and marks the session advised so `PreToolUse` stays silent.
+- OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x fires `ctx.event.subscribe("session.compaction.ended", …)` in `setup(ctx)`. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call.
+- Cursor, Antigravity: neither host exposes a verified native post-compaction context-injection route. Cursor `preCompact` fires before the summary and `sessionStart` is not verified to re-fire after compaction, and Antigravity exposes no compaction hook (§ ReadGuard).
 
-**Codex registration:** two single-value `PreToolUse` groups (`apply_patch`, `Bash`), the shape every shipped Codex matcher uses. Alternation is unverified on that host, where a matcher that never fires still installs and exits 0 silently. Project-local hooks load only once the `.codex/` layer is trusted (§ host table above).
+**Codex registration:** `SessionStart` plus two single-value `PreToolUse` groups (`apply_patch`, `Bash`), the shape every shipped Codex matcher uses. Alternation is unverified on that host, where a matcher that never fires still installs and exits 0 silently. Project-local hooks load only once the `.codex/` layer is trusted (§ Supported hosts).
 
-**Dedup scope:** once per session. Claude and Cursor's SessionStart hooks fire once per session and hold no state. The three JS hooks dedup by the host's session id (Codex `session_id`, Antigravity `conversationId`, OpenCode `sessionID`), with their state in the OS temp dir, GC'd after 24h. A payload with no session id falls back to one shared bucket. Codex reports the parent's `session_id` inside a subagent, and no agent id, so a subagent can miss an advisory its parent already consumed. § GateGuard records the same limit. On Antigravity (`invoke_subagent`) and OpenCode, each subagent runs in its own conversation / session and gets its own advisory.
+**Dedup scope:** once per session at startup, plus once per compaction on Claude, Codex and OpenCode. Claude and Cursor's `SessionStart` hooks hold no state on disk. The three JS hooks dedup by the host's session id (Codex `session_id`, Antigravity `conversationId`, OpenCode `sessionID`), with their state in the OS temp dir (in-process fallback when unwritable), GC'd after 24h. A payload with no session id falls back to one shared bucket. Codex reports the parent's `session_id` inside a subagent, and no agent id, so a subagent can miss a startup advisory its parent already consumed. § GateGuard records the same limit. On Antigravity (`invoke_subagent`) and OpenCode, each subagent runs in its own conversation / session and gets its own advisory.
 
-**Ownership:** as in § GateGuard. bkit owns the advisory sentence and the once-per-session helper between the markers, and the consumer owns the driver below them.
+**Ownership:** as in § GateGuard. bkit owns the advisory sentences and session helpers between the markers, and the consumer owns the driver below them.
 
 ### GateGuard
 
diff --git a/.bkit/core/.codex/hooks/bkit-rules.cjs b/.bkit/core/.codex/hooks/bkit-rules.cjs
index 4ac46bd05..762ea815a 100644
--- a/.bkit/core/.codex/hooks/bkit-rules.cjs
+++ b/.bkit/core/.codex/hooks/bkit-rules.cjs
@@ -1,29 +1,31 @@
 #!/usr/bin/env node
-// bkit-rules.cjs — bkit rules-read advisory PreToolUse hook (Codex CLI).
+// bkit-rules.cjs — bkit rules-read advisory SessionStart + PreToolUse hook (Codex CLI).
 //
 // Codex's hook contract is the same family as Claude Code's — same stdin envelope
-// (`tool_name`, `tool_input`, `session_id`, `cwd`), same stdout shape
-// (`hookSpecificOutput` with `additionalContext`). bkit generates the advisory text and
-// its once-per-session helper into it at install (bkit's
-// `core/hooks/session-rules-advisory.js`), the same source as the opencode and
-// Antigravity hooks.
+// (`hook_event_name`, `source`, `tool_name`, `tool_input`, `session_id`, `cwd`), same stdout
+// shape (`hookSpecificOutput` with `additionalContext`). bkit generates the startup and
+// post-compaction advisory sentences and session helpers into it at install (bkit's
+// `core/hooks/session-rules-advisory.js`), the same source as the OpenCode and Antigravity
+// hooks.
 //
-// Codex has no session-start event, so the advisory rides the FIRST tool call instead:
-// the hook writes it as `additionalContext` once per session, and every later call writes
-// nothing. `additionalContext` is advisory only — no call is ever blocked.
+// `SessionStart` emits the startup advisory once per session and emits the post-compaction
+// re-read advisory whenever `source === "compact"`. `PreToolUse` stays wired as a fallback
+// so a session whose first event is a tool call still receives the startup advisory once.
+// `additionalContext` is advisory only — no call is ever blocked.
 //
-// REGISTRATION: `.codex/hooks.json`, two single-value `PreToolUse` groups — `apply_patch`
-// and `Bash`, the shape every shipped Codex matcher uses (alternation is not verified on
-// that host). Codex loads project-local hooks only once the project `.codex/` layer is
-// TRUSTED — until then this does not run. See .bkit/providers.md § GateGuard.
+// REGISTRATION: `.codex/hooks.json`, `SessionStart` plus two single-value `PreToolUse` groups
+// (`apply_patch` and `Bash`), the shape every shipped Codex matcher uses (alternation is not
+// verified on that host). Codex loads project-local hooks only once the project `.codex/`
+// layer is TRUSTED — until then this does not run. See .bkit/providers.md § Rules-read advisory.
 //
 // CONTRACT — do not regress:
 //   - ADVISORY ONLY: emits `additionalContext`, never a permission decision.
 //   - FAIL OPEN: one top-level catch swallows every error and exits 0.
-//   - ONCE PER SESSION: dedup is by `session_id`, state in the OS temp dir, GC'd after
-//     24h. Codex reports the parent's session_id inside a subagent and no agent id, so a
-//     subagent can miss an advisory its parent already consumed — the same limit
-//     GateGuard records. A payload carrying no session id falls back to one shared bucket.
+//   - ONCE PER SESSION + COMPACTION: startup dedup is by `session_id`, state in the OS temp
+//     dir, GC'd after 24h; `SessionStart` with `source === "compact"` emits the compact
+//     advisory on each compaction. Codex reports the parent's session_id inside a subagent
+//     and no agent id, so a subagent can miss a startup advisory its parent already consumed.
+//     A payload carrying no session id falls back to one shared bucket.
 //
 // OWNERSHIP: everything between the markers is bkit-managed and overwritten on every
 // `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.
@@ -49,8 +51,18 @@ function emit(payload) {
 try {
   const raw = fs.readFileSync(0, "utf-8");
   if (raw.trim()) {
-    const advisory = rulesReadAdviceOnce(JSON.parse(raw).session_id);
-    if (advisory) emit({ hookEventName: "PreToolUse", additionalContext: advisory });
+    const payload = JSON.parse(raw);
+    const eventName = payload?.hook_event_name || payload?.hookEventName;
+    if (eventName === "SessionStart") {
+      const advisory =
+        payload?.source === "compact"
+          ? rulesCompactAdvice(payload?.session_id)
+          : rulesReadAdviceOnce(payload?.session_id);
+      if (advisory) emit({ hookEventName: "SessionStart", additionalContext: advisory });
+    } else {
+      const advisory = rulesReadAdviceOnce(payload?.session_id);
+      if (advisory) emit({ hookEventName: "PreToolUse", additionalContext: advisory });
+    }
   }
 } catch {
   process.exitCode = 0; // fail open — never block, never error out
diff --git a/.bkit/core/.opencode/plugin/bkit-rules.js b/.bkit/core/.opencode/plugin/bkit-rules.js
index c9a44cef1..64d1a8e0d 100644
--- a/.bkit/core/.opencode/plugin/bkit-rules.js
+++ b/.bkit/core/.opencode/plugin/bkit-rules.js
@@ -1,24 +1,24 @@
 // bkit-rules.js — bkit rules-read advisory plugin for opencode.
 //
-// Fires on opencode's tool hooks. On the FIRST tool call of a session it appends the
-// rules-read advisory to the tool result, so the model is told to read `.agents/rules.md`
-// before any other action; every later call appends nothing.
+// Fires on opencode's tool and session-compaction hooks. On the FIRST deliverable tool call
+// of a session it appends the startup rules-read advisory to the tool result, and after each
+// session compaction (1.x `session.compacted`, 2.0 `session.compaction.ended`) it appends the
+// post-compaction re-read advisory to the next deliverable tool result once.
 //
 // CONTRACT — do not regress:
 //   - ADVISORY ONLY: appends the advisory to the tool RESULT in the after-execute hook —
 //     never blocks. stderr is NOT a model channel on 2.0's detached server.
 //   - FAIL OPEN: a top-level try/catch swallows every error; the plugin never throws.
-//   - ONCE PER SESSION: dedup is by sessionID, state in the OS temp dir, GC'd after 24h.
-//     A subagent runs in its own session, so it gets its own advisory; a payload carrying
-//     no session id falls back to one shared bucket. The token is spent only once the call
-//     is known to carry the advisory, so a call whose result never arrived leaves it for
-//     the next call instead of losing the nudge for the whole session.
-//   - NO SESSION-START EVENT: opencode has none, so the advisory rides the first tool
-//     call's result instead.
+//   - ONCE PER SESSION + COMPACTION: dedup is by sessionID, state in the OS temp dir, GC'd
+//     after 24h. A subagent runs in its own session, so it gets its own advisory; a payload
+//     carrying no session id falls back to one shared bucket. The token (startup or re-armed
+//     post-compaction) is spent only once the call is known to carry the advisory, so a call
+//     whose result never arrived leaves it for the next call instead of losing the nudge.
+//   - NO SESSION-START EVENT: opencode has none, so the advisory rides the first deliverable
+//     tool call's result instead.
 //
-// The advisory text and its once-per-session helper are generated at install from bkit's
-// `core/hooks/session-rules-advisory.js`, the same source as the Codex and Antigravity
-// hooks.
+// The advisory sentences and session helpers are generated at install from bkit's
+// `core/hooks/session-rules-advisory.js`, the same source as the Codex and Antigravity hooks.
 //
 // OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on
 // every `bkit install` / `bkit upgrade`. It is a pure advisory only — no client calls, no
@@ -39,9 +39,9 @@ import * as path from "node:path";
 
 // ---------------------------------------------------------------------------
 // Driver — the one export shape OpenCode 1.x and 2.0 both load (same as
-// `bkit-gateguard.js`): 2.0 calls `setup(ctx)` and registers `execute.after`; 1.18.29+
-// calls `server()` and uses `"tool.execute.after"`. Both call the shared
-// rulesReadAdviceOnce() above, so once-per-session behaviour is identical across the two.
+// `bkit-gateguard.js` and `bkit-readguard.js`): 2.0 calls `setup(ctx)` and registers
+// `execute.after` plus `ctx.event.subscribe("session.compaction.ended", ...)`; 1.18.29+
+// calls `server()` and uses `"tool.execute.after"` plus `event` (`session.compacted`).
 // The file deliberately imports NOTHING from `@opencode/plugin`: that package only exists
 // on 2.0, and importing it would break the module load on 1.x.
 // ---------------------------------------------------------------------------
@@ -49,7 +49,7 @@ import * as path from "node:path";
 /** OpenCode 1.x after hook: append the advisory to `output.output`, the result text. */
 async function bkitRulesAfterV1(hookInput, output) {
   try {
-    // Check the delivery shape BEFORE spending the session's one advisory: a call that
+    // Check the delivery shape BEFORE spending the session's advisory: a call that
     // cannot carry it must leave the token for the next call.
     if (!output || typeof output !== "object") return;
     const advisory = rulesReadAdviceOnce(hookInput?.sessionID);
@@ -61,10 +61,21 @@ async function bkitRulesAfterV1(hookInput, output) {
   }
 }
 
+/** OpenCode 1.x event hook: re-arm the post-compaction advisory when a session compacts. */
+async function bkitRulesEventV1({ event } = {}) {
+  try {
+    if (event?.type === "session.compacted") {
+      rearmRulesCompactAdvice(event.properties?.sessionID ?? event.sessionID);
+    }
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
 /** OpenCode 2.0 after hook: append the advisory to `event.result.content`. */
 async function bkitRulesAfterV2(event) {
   try {
-    // Check the delivery shape BEFORE spending the session's one advisory: a call that
+    // Check the delivery shape BEFORE spending the session's advisory: a call that
     // cannot carry it must leave the token for the next call.
     if (!event || event.status !== "completed" || !event.result) return;
     const advisory = rulesReadAdviceOnce(event?.sessionID);
@@ -80,9 +91,21 @@ const bkitRulesPlugin = {
   id: "bkit-rules",
   async setup(ctx) {
     await ctx.tool.hook("execute.after", bkitRulesAfterV2);
+    if (typeof ctx?.event?.subscribe === "function") {
+      await ctx.event.subscribe("session.compaction.ended", (ev) => {
+        try {
+          rearmRulesCompactAdvice(ev?.sessionID ?? ev?.properties?.sessionID);
+        } catch {
+          // fail-open: never let an advisory error reach the host
+        }
+      });
+    }
   },
   async server() {
-    return { "tool.execute.after": bkitRulesAfterV1 };
+    return {
+      "tool.execute.after": bkitRulesAfterV1,
+      event: bkitRulesEventV1,
+    };
   },
 };
 
diff --git a/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts b/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
index f480bde6d..d56af1822 100644
--- a/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
@@ -162,6 +162,42 @@ async function runV1(
   return { threw: false, advice: outputText(output) };
 }
 
+function requireHookFn(
+  fn: unknown,
+  label: string,
+): (input: unknown, output?: unknown) => Promise<void> {
+  if (typeof fn !== "function") throw new Error(`expected ${label} hook function`);
+  return async (input: unknown, output?: unknown) => {
+    await Reflect.apply(fn, undefined, [input, output]);
+  };
+}
+
+async function setupV2WithEvents(plugin: RulesPlugin): Promise<{
+  after: (input: unknown, output?: unknown) => Promise<void>;
+  compactListeners: Array<(payload: unknown) => unknown>;
+}> {
+  const hooks: Record<string, HookFn> = {};
+  const events: Record<string, Array<(payload: unknown) => unknown>> = {};
+  await plugin.setup({
+    tool: {
+      hook: async (name: string, cb: HookFn) => {
+        hooks[name] = cb;
+      },
+    },
+    event: {
+      subscribe: async (name: string, cb: (payload: unknown) => unknown) => {
+        const list = events[name] ?? [];
+        list.push(cb);
+        events[name] = list;
+      },
+    },
+  });
+  return {
+    after: requireHookFn(hooks["execute.after"], "execute.after"),
+    compactListeners: events["session.compaction.ended"] ?? [],
+  };
+}
+
 describe("opencode plugin — the rules-read advisory", () => {
   let plugin: RulesPlugin;
   beforeEach(async () => {
@@ -253,6 +289,78 @@ describe("opencode plugin — the rules-read advisory", () => {
       vi.unstubAllEnvs();
     }
   });
+
+  it("opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended", async () => {
+    const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
+    const compactMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
+    expect(compactMatch).not.toBeNull();
+    const compactAdvisory = compactMatch![1]!;
+
+    const freshPath = path.join(GENERATED, `bkit-rules-compact-${Date.now()}.mjs`);
+    fs.writeFileSync(
+      freshPath,
+      readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
+    );
+    const loaded: { default: RulesPlugin } = await import(pathToFileURL(freshPath).href);
+    const freshPlugin = loaded.default;
+
+    const v1Hooks = await freshPlugin.server();
+    expect(typeof v1Hooks["tool.execute.after"]).toBe("function");
+    expect(typeof v1Hooks["event"]).toBe("function");
+    const v1After = requireHookFn(v1Hooks["tool.execute.after"], "tool.execute.after");
+    const v1Event = requireHookFn(v1Hooks["event"], "event");
+
+    const s1 = newSession();
+    const out1 = { title: "", output: "", metadata: {} };
+    await v1After({ tool: "read", sessionID: s1, callID: "1", args: {} }, out1);
+    expect(out1.output).toBe(shellAdvisory());
+
+    const out2 = { title: "", output: "", metadata: {} };
+    await v1After({ tool: "read", sessionID: s1, callID: "2", args: {} }, out2);
+    expect(out2.output).toBe("");
+
+    await v1Event({ event: { type: "session.compacted", properties: { sessionID: s1 } } });
+
+    await v1After({ tool: "read", sessionID: s1, callID: "3", args: {} }, null);
+
+    const out3 = { title: "", output: "", metadata: {} };
+    await v1After({ tool: "read", sessionID: s1, callID: "4", args: {} }, out3);
+    expect(out3.output).toContain("Your context was just summarised");
+    expect(out3.output).toBe(compactAdvisory);
+
+    const out4 = { title: "", output: "", metadata: {} };
+    await v1After({ tool: "read", sessionID: s1, callID: "5", args: {} }, out4);
+    expect(out4.output).toBe("");
+
+    const { after: v2After, compactListeners: v2CompactListeners } =
+      await setupV2WithEvents(freshPlugin);
+    expect(v2CompactListeners.length).toBeGreaterThan(0);
+
+    const s2 = newSession();
+    const res1: { content: { type: string; text: string }[] } = { content: [] };
+    await v2After({ tool: "read", sessionID: s2, status: "completed", result: res1 }, {});
+    expect(res1.content.map((p) => p.text).join("")).toBe(shellAdvisory());
+
+    const res2: { content: { type: string; text: string }[] } = { content: [] };
+    await v2After({ tool: "read", sessionID: s2, status: "completed", result: res2 }, {});
+    expect(res2.content.map((p) => p.text).join("")).toBe("");
+
+    for (const listener of v2CompactListeners) {
+      await listener({ sessionID: s2 });
+    }
+
+    await v2After({ tool: "read", sessionID: s2, status: "completed" }, {});
+
+    const res3: { content: { type: string; text: string }[] } = { content: [] };
+    await v2After({ tool: "read", sessionID: s2, status: "completed", result: res3 }, {});
+    const v2CompactText = res3.content.map((p) => p.text).join("");
+    expect(v2CompactText).toContain("Your context was just summarised");
+    expect(v2CompactText).toBe(compactAdvisory);
+
+    const res4: { content: { type: string; text: string }[] } = { content: [] };
+    await v2After({ tool: "read", sessionID: s2, status: "completed", result: res4 }, {});
+    expect(res4.content.map((p) => p.text).join("")).toBe("");
+  });
 });
 
 // ---------------------------------------------------------------------------
@@ -350,6 +458,69 @@ describe("codex hook — the rules-read advisory", () => {
     expect(runs.map((r) => r.status)).toEqual([0, 0, 0, 0, 0]);
     expect(runs.filter((r) => r.stdout.includes(".agents/rules.md"))).toHaveLength(1);
   });
+
+  it("codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise", () => {
+    const hooksJsonPath = path.join(HOOK_SOURCES, "..", "shared", ".codex", "hooks.json");
+    const hooksDoc = JSON.parse(fs.readFileSync(hooksJsonPath, "utf-8")) as {
+      hooks: Record<string, unknown>;
+    };
+    expect(Array.isArray(hooksDoc.hooks.SessionStart)).toBe(true);
+    expect(JSON.stringify(hooksDoc.hooks.SessionStart)).toContain(".codex/hooks/bkit-rules.cjs");
+
+    const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
+    const compactMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
+    expect(compactMatch).not.toBeNull();
+    const compactAdvisory = compactMatch![1]!;
+
+    const freshCodexHook = renderHook(path.join(".codex", "hooks", "bkit-rules.cjs"));
+    const session = newSession();
+
+    const startup = runHook(
+      freshCodexHook,
+      JSON.stringify({
+        hook_event_name: "SessionStart",
+        source: "startup",
+        session_id: session,
+        cwd: "/w",
+      }),
+    );
+    expect(startup.status).toBe(0);
+    expect(JSON.parse(startup.stdout)).toEqual({
+      hookSpecificOutput: {
+        hookEventName: "SessionStart",
+        additionalContext: shellAdvisory(),
+      },
+    });
+
+    const preTool = runHook(
+      freshCodexHook,
+      JSON.stringify({
+        hook_event_name: "PreToolUse",
+        tool_name: "Bash",
+        session_id: session,
+        cwd: "/w",
+      }),
+    );
+    expect(preTool.status).toBe(0);
+    expect(preTool.stdout.trim()).toBe("");
+
+    const compact = runHook(
+      freshCodexHook,
+      JSON.stringify({
+        hook_event_name: "SessionStart",
+        source: "compact",
+        session_id: session,
+        cwd: "/w",
+      }),
+    );
+    expect(compact.status).toBe(0);
+    expect(JSON.parse(compact.stdout)).toEqual({
+      hookSpecificOutput: {
+        hookEventName: "SessionStart",
+        additionalContext: compactAdvisory,
+      },
+    });
+  });
 });
 
 describe("antigravity hook — the rules-read advisory", () => {
@@ -492,4 +663,22 @@ describe("the shared rules-read advisory", () => {
   it("the shell part and the JS part hold the byte-identical advisory string", () => {
     expect(jsAdvisory()).toBe(shellAdvisory());
   });
+
+  it("RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte", () => {
+    const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
+    const shellMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
+    expect(
+      shellMatch,
+      "BKIT_RULES_COMPACT_ADVISORY not found in preflight-rules.sh",
+    ).not.toBeNull();
+
+    const jsSrc = fs.readFileSync(path.join(PARTS_DIR, "session-rules-advisory.js"), "utf-8");
+    const jsMatch = /^const RULES_COMPACT_ADVISORY =\s*"([^"]*)";$/m.exec(jsSrc);
+    expect(jsMatch, "RULES_COMPACT_ADVISORY not found in session-rules-advisory.js").not.toBeNull();
+
+    expect(shellMatch![1]).toContain(".agents/rules.md");
+    expect(jsMatch![1]).toContain(".agents/rules.md");
+    expect(jsMatch![1]).not.toContain("AGENTS.md");
+    expect(jsMatch![1]).toBe(shellMatch![1]);
+  });
 });
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index f672bde90..a2e956b3e 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -12,7 +12,9 @@ import { COMMANDS } from "../../commands/registry";
 import { WORKFLOW_STEPS } from "../../commands/workflow/step-table";
 import { applyCodexSkill } from "../../install/modules/codex";
 import { applyAntigravitySkill, applyOpencodeCommand, applyT1, applyT2 } from "../../render/hosts";
-import { substituteWorkflow } from "../../render/trackers";
+import * as trackersMod from "../../render/trackers";
+
+const { substituteWorkflow } = trackersMod;
 
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 const PHASES = ["design", "plan", "build", "debug", "ship"] as const;
@@ -3311,3 +3313,25 @@ describe("Owner Answers comment posts", () => {
     expect(route).not.toContain("the commit below");
   });
 });
+
+function callRenderedWorkflowHeader(rendered: string): string {
+  const fn: unknown = Reflect.get(trackersMod, "renderedWorkflowHeader");
+  if (typeof fn !== "function") throw new Error("renderedWorkflowHeader is not exported");
+  return String(Reflect.apply(fn, undefined, [rendered]));
+}
+
+describe("rendered workflow header ceiling", () => {
+  it("keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header", () => {
+    expect(typeof Reflect.get(trackersMod, "renderedWorkflowHeader")).toBe("function");
+    for (const name of ALL) {
+      for (const tracker of ["github", "linear", "jira", "none"] as const) {
+        const rendered = substituteWorkflow(workflow(name), tracker).output;
+        const header = callRenderedWorkflowHeader(rendered);
+        expect(header.length, `${name} (${tracker})`).toBeGreaterThan(0);
+        expect(header.length, `${name} (${tracker})`).toBeLessThan(20_000);
+      }
+    }
+    const oversized = `---\nname: synthetic\n---\n${"x".repeat(20_001)}\n## Step 1\nbody\n`;
+    expect(callRenderedWorkflowHeader(oversized).length).toBeGreaterThanOrEqual(20_001);
+  });
+});
diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index c4f113699..4a8fa4f07 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -787,4 +787,50 @@ describe("runAnalysis — full report (WS4-T3)", () => {
     expect(entry.unjustifiedRate).toBe(0.5);
     expect(report.reportLines.join("\n")).toMatch(/Deferral discipline: 1\/2/);
   });
+
+  it("aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs", () => {
+    const withCompactionsPath = path.join(tmpDir, "with-compactions.jsonl");
+    const row1 = {
+      ...outcomeRow(1_700_000_010_000, 100, 3),
+      compactions: 2,
+      compactionRulesRereads: 1,
+    };
+    const row2 = {
+      ...outcomeRow(1_700_000_020_000, 80, 2),
+      context: {
+        host: "claude-code",
+        byAgent: {},
+        compactions: 1,
+        compactionRulesRereads: 1,
+      },
+    };
+    fs.writeFileSync(
+      withCompactionsPath,
+      [row1, row2].map((r) => JSON.stringify(r)).join("\n") + "\n",
+      "utf-8",
+    );
+
+    const report = runAnalysis([withCompactionsPath]);
+    expect(report.reportLines.join("\n")).toContain(
+      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 2/3 (66.7%)",
+    );
+
+    const zeroCompactionsPath = path.join(tmpDir, "zero-compactions.jsonl");
+    const rowZero = {
+      ...outcomeRow(1_700_000_030_000, 50, 1),
+      compactions: 0,
+      compactionRulesRereads: 0,
+    };
+    const rowLegacy = outcomeRow(1_700_000_040_000, 40, 1);
+    fs.writeFileSync(
+      zeroCompactionsPath,
+      [rowZero, rowLegacy].map((r) => JSON.stringify(r)).join("\n") + "\n",
+      "utf-8",
+    );
+
+    const zeroReport = runAnalysis([zeroCompactionsPath]);
+    expect(zeroReport.reportLines.join("\n")).toContain(
+      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 0/0 (n/a)",
+    );
+  });
 });
diff --git a/.bkit/core/engine/commands/analysis.ts b/.bkit/core/engine/commands/analysis.ts
index 3cd449db8..b105ac8c4 100644
--- a/.bkit/core/engine/commands/analysis.ts
+++ b/.bkit/core/engine/commands/analysis.ts
@@ -24,6 +24,7 @@ import {
   AGENT_CONTEXT_CAP,
   UNJUSTIFIED_REASON,
   foldFrom,
+  type ChatPayload,
   type CompliancePayload,
   type CounterPayload,
   type DeferralPayload,
@@ -45,6 +46,9 @@ export type CounterRow = TelemetryEnvelope & CounterPayload;
 /** A `kind:"compliance"` ledger row. */
 export type ComplianceRow = TelemetryEnvelope & CompliancePayload;
 
+/** A `kind:"chat"` ledger row. */
+export type ChatRow = TelemetryEnvelope & ChatPayload;
+
 // ---------------------------------------------------------------------------
 // Counts / rates summary
 // ---------------------------------------------------------------------------
@@ -474,6 +478,41 @@ export function computeDeferralDiscipline(rows: DeferralRow[]): DeferralDiscipli
 // Run figures — one set per row source
 // ---------------------------------------------------------------------------
 
+export interface CompactionRereadStats {
+  compactions: number;
+  rereads: number;
+  rate: number | null;
+}
+
+/** Sum post-compaction `.agents/rules.md` re-reads across outcome and optional chat rows. */
+export function computeCompactionRereads(
+  outcomeRows: OutcomeRow[],
+  chatRows: ChatRow[] = [],
+): CompactionRereadStats {
+  let compactions = 0;
+  let rereads = 0;
+  for (const r of outcomeRows) {
+    compactions += r.compactions ?? r.context?.compactions ?? 0;
+    rereads += r.compactionRulesRereads ?? r.context?.compactionRulesRereads ?? 0;
+  }
+  for (const c of chatRows) {
+    const usage = c.usage;
+    if (usage !== null && typeof usage === "object") {
+      const total = (usage as Record<string, unknown>)["total"];
+      if (total !== null && typeof total === "object") {
+        const t = total as Record<string, unknown>;
+        if (typeof t["compactions"] === "number") compactions += t["compactions"];
+        if (typeof t["compactionRulesRereads"] === "number") rereads += t["compactionRulesRereads"];
+      }
+    }
+  }
+  return {
+    compactions,
+    rereads,
+    rate: compactions > 0 ? rereads / compactions : null,
+  };
+}
+
 /** Every figure built from one source's `outcome`, `counter` and `compliance` rows. */
 export interface RunFigures {
   outcomes: number;
@@ -484,12 +523,14 @@ export interface RunFigures {
   versionCompliance: VersionComplianceEntry[];
   challengeGate: ChallengeGateCounts;
   agentContext: AgentContextReport;
+  compactionRereads: CompactionRereadStats;
 }
 
 export function computeRunFigures(
   outcomeRows: OutcomeRow[],
   counterRows: CounterRow[],
   complianceRows: ComplianceRow[],
+  chatRows: ChatRow[] = [],
 ): RunFigures {
   return {
     outcomes: outcomeRows.length,
@@ -500,6 +541,7 @@ export function computeRunFigures(
     versionCompliance: computeVersionCompliance(complianceRows),
     challengeGate: computeChallengeGate(outcomeRows),
     agentContext: computeAgentContext(outcomeRows),
+    compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
   };
 }
 
@@ -549,6 +591,11 @@ function runFigureLines(label: string, f: RunFigures): string[] {
       lines.push(`  v${v.version}: ${(v.passRate * 100).toFixed(1)}% pass (${v.totalRuns} runs)`);
     }
   }
+
+  const { compactions, rereads, rate } = f.compactionRereads;
+  lines.push(
+    `[bkit-analysis] (${label}) Post-compaction rules re-reads: ${rereads}/${compactions} (${rate !== null ? `${(rate * 100).toFixed(1)}%` : "n/a"})`,
+  );
   return lines;
 }
 
@@ -581,6 +628,7 @@ export function runAnalysis(
     outcome: [] as OutcomeRow[],
     counter: [] as CounterRow[],
     compliance: [] as ComplianceRow[],
+    chat: [] as ChatRow[],
   });
   const bySource: Record<RowSource, ReturnType<typeof grouped>> = {
     workflow: grouped(),
@@ -596,6 +644,8 @@ export function runAnalysis(
       g.counter.push(ev);
     } else if (ev.kind === "compliance") {
       g.compliance.push(ev);
+    } else if (ev.kind === "chat") {
+      g.chat.push(ev);
     } else if (ev.kind === "deferral") {
       deferralRows.push(ev);
     }
@@ -607,11 +657,13 @@ export function runAnalysis(
       bySource.workflow.outcome,
       bySource.workflow.counter,
       bySource.workflow.compliance,
+      bySource.workflow.chat,
     ),
     utility: computeRunFigures(
       bySource.utility.outcome,
       bySource.utility.counter,
       bySource.utility.compliance,
+      bySource.utility.chat,
     ),
   };
   const deferralDiscipline = computeDeferralDiscipline(deferralRows);
diff --git a/.bkit/core/engine/commands/install/upgrade.integration.test.ts b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
index 56748c20e..98fd1fe2c 100644
--- a/.bkit/core/engine/commands/install/upgrade.integration.test.ts
+++ b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
@@ -3226,4 +3226,272 @@ describe("#1117 — upgrade retires stale Antigravity hook drivers and PreToolUs
     expect(check.status, combinedOutput(check)).toBe(0);
     expect(check.stdout).toContain("0 write(s) would occur");
   });
+
+  it("upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers", () => {
+    const LEGACY_CODEX_RULES =
+      "#!/usr/bin/env node\n" +
+      "// bkit-rules.cjs — bkit rules-read advisory PreToolUse hook (Codex CLI).\n" +
+      "//\n" +
+      "// Codex's hook contract is the same family as Claude Code's — same stdin envelope\n" +
+      "// (`tool_name`, `tool_input`, `session_id`, `cwd`), same stdout shape\n" +
+      "// (`hookSpecificOutput` with `additionalContext`). bkit generates the advisory text and\n" +
+      "// its once-per-session helper into it at install (bkit's\n" +
+      "// `core/hooks/session-rules-advisory.js`), the same source as the opencode and\n" +
+      "// Antigravity hooks.\n" +
+      "//\n" +
+      "// Codex has no session-start event, so the advisory rides the FIRST tool call instead:\n" +
+      "// the hook writes it as `additionalContext` once per session, and every later call writes\n" +
+      "// nothing. `additionalContext` is advisory only — no call is ever blocked.\n" +
+      "//\n" +
+      "// REGISTRATION: `.codex/hooks.json`, two single-value `PreToolUse` groups — `apply_patch`\n" +
+      "// and `Bash`, the shape every shipped Codex matcher uses (alternation is not verified on\n" +
+      "// that host). Codex loads project-local hooks only once the project `.codex/` layer is\n" +
+      "// TRUSTED — until then this does not run. See .bkit/providers.md § GateGuard.\n" +
+      "//\n" +
+      "// CONTRACT — do not regress:\n" +
+      "//   - ADVISORY ONLY: emits `additionalContext`, never a permission decision.\n" +
+      "//   - FAIL OPEN: one top-level catch swallows every error and exits 0.\n" +
+      "//   - ONCE PER SESSION: dedup is by `session_id`, state in the OS temp dir, GC'd after\n" +
+      "//     24h. Codex reports the parent's session_id inside a subagent and no agent id, so a\n" +
+      "//     subagent can miss an advisory its parent already consumed — the same limit\n" +
+      "//     GateGuard records. A payload carrying no session id falls back to one shared bucket.\n" +
+      "//\n" +
+      "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
+      "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
+      "\n" +
+      '"use strict";\n' +
+      "\n" +
+      "// bkit:start\n" +
+      "// old block\n" +
+      "// bkit:end\n" +
+      "\n" +
+      "function emit(payload) {\n" +
+      "  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));\n" +
+      "}\n" +
+      "\n" +
+      "try {\n" +
+      '  const raw = fs.readFileSync(0, "utf-8");\n' +
+      "  if (raw.trim()) {\n" +
+      "    const advisory = rulesReadAdviceOnce(JSON.parse(raw).session_id);\n" +
+      '    if (advisory) emit({ hookEventName: "PreToolUse", additionalContext: advisory });\n' +
+      "  }\n" +
+      "} catch {\n" +
+      "  process.exitCode = 0; // fail open — never block, never error out\n" +
+      "}\n";
+
+    const LEGACY_OPENCODE_RULES =
+      "// bkit-rules.js — bkit rules-read advisory plugin for opencode.\n" +
+      "//\n" +
+      "// Fires on opencode's tool hooks. On the FIRST tool call of a session it appends the\n" +
+      "// rules-read advisory to the tool result, so the model is told to read `.agents/rules.md`\n" +
+      "// before any other action; every later call appends nothing.\n" +
+      "//\n" +
+      "// CONTRACT — do not regress:\n" +
+      "//   - ADVISORY ONLY: appends the advisory to the tool RESULT in the after-execute hook —\n" +
+      "//     never blocks. stderr is NOT a model channel on 2.0's detached server.\n" +
+      "//   - FAIL OPEN: a top-level try/catch swallows every error; the plugin never throws.\n" +
+      "//   - ONCE PER SESSION: dedup is by sessionID, state in the OS temp dir, GC'd after 24h.\n" +
+      "//     A subagent runs in its own session, so it gets its own advisory; a payload carrying\n" +
+      "//     no session id falls back to one shared bucket. The token is spent only once the call\n" +
+      "//     is known to carry the advisory, so a call whose result never arrived leaves it for\n" +
+      "//     the next call instead of losing the nudge for the whole session.\n" +
+      "//   - NO SESSION-START EVENT: opencode has none, so the advisory rides the first tool\n" +
+      "//     call's result instead.\n" +
+      "//\n" +
+      "// The advisory text and its once-per-session helper are generated at install from bkit's\n" +
+      "// `core/hooks/session-rules-advisory.js`, the same source as the Codex and Antigravity\n" +
+      "// hooks.\n" +
+      "//\n" +
+      "// OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on\n" +
+      "// every `bkit install` / `bkit upgrade`. It is a pure advisory only — no client calls, no\n" +
+      "// stderr write, no throw — so it composes with your own checks in the exported plugin\n" +
+      "// that follows the managed block.\n" +
+      "\n" +
+      "// bkit:start\n" +
+      "// old block\n" +
+      "// bkit:end\n" +
+      "\n" +
+      "// ---------------------------------------------------------------------------\n" +
+      "// Driver — the one export shape OpenCode 1.x and 2.0 both load (same as\n" +
+      "// `bkit-gateguard.js`): 2.0 calls `setup(ctx)` and registers `execute.after`; 1.18.29+\n" +
+      '// calls `server()` and uses `"tool.execute.after"`. Both call the shared\n' +
+      "// rulesReadAdviceOnce() above, so once-per-session behaviour is identical across the two.\n" +
+      "// The file deliberately imports NOTHING from `@opencode/plugin`: that package only exists\n" +
+      "// on 2.0, and importing it would break the module load on 1.x.\n" +
+      "// ---------------------------------------------------------------------------\n" +
+      "\n" +
+      "/** OpenCode 1.x after hook: append the advisory to `output.output`, the result text. */\n" +
+      "async function bkitRulesAfterV1(hookInput, output) {\n" +
+      "  try {\n" +
+      "    // Check the delivery shape BEFORE spending the session's one advisory: a call that\n" +
+      "    // cannot carry it must leave the token for the next call.\n" +
+      '    if (!output || typeof output !== "object") return;\n' +
+      "    const advisory = rulesReadAdviceOnce(hookInput?.sessionID);\n" +
+      "    if (!advisory) return;\n" +
+      '    const existing = typeof output.output === "string" ? output.output : "";\n' +
+      "    output.output = existing.length > 0 ? `${existing}\\n\\n${advisory}` : advisory;\n" +
+      "  } catch {\n" +
+      "    // fail-open: never let an advisory error reach the host\n" +
+      "  }\n" +
+      "}\n" +
+      "\n" +
+      "/** OpenCode 2.0 after hook: append the advisory to `event.result.content`. */\n" +
+      "async function bkitRulesAfterV2(event) {\n" +
+      "  try {\n" +
+      "    // Check the delivery shape BEFORE spending the session's one advisory: a call that\n" +
+      "    // cannot carry it must leave the token for the next call.\n" +
+      '    if (!event || event.status !== "completed" || !event.result) return;\n' +
+      "    const advisory = rulesReadAdviceOnce(event?.sessionID);\n" +
+      "    if (!advisory) return;\n" +
+      "    const content = Array.isArray(event.result.content) ? event.result.content : [];\n" +
+      '    event.result.content = [...content, { type: "text", text: advisory }];\n' +
+      "  } catch {\n" +
+      "    // fail-open: never let an advisory error reach the host\n" +
+      "  }\n" +
+      "}\n" +
+      "\n" +
+      "const bkitRulesPlugin = {\n" +
+      '  id: "bkit-rules",\n' +
+      "  async setup(ctx) {\n" +
+      '    await ctx.tool.hook("execute.after", bkitRulesAfterV2);\n' +
+      "  },\n" +
+      "  async server() {\n" +
+      '    return { "tool.execute.after": bkitRulesAfterV1 };\n' +
+      "  },\n" +
+      "};\n" +
+      "\n" +
+      "export default bkitRulesPlugin;\n";
+
+    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
+      "utf-8",
+    );
+    const install = runCli(["install", "--codex", "--opencode=openrouter", "--tracker=github"]);
+    expect(install.status, combinedOutput(install)).toBe(0);
+
+    const codexRulesPath = path.join(tmpDir, ".codex/hooks/bkit-rules.cjs");
+    const codexHooksJsonPath = path.join(tmpDir, ".codex/hooks.json");
+    const opencodeRulesPath = path.join(tmpDir, ".opencode/plugin/bkit-rules.js");
+
+    fs.writeFileSync(codexRulesPath, LEGACY_CODEX_RULES, "utf-8");
+    fs.writeFileSync(opencodeRulesPath, LEGACY_OPENCODE_RULES, "utf-8");
+
+    const legacyCodexHooks = {
+      hooks: {
+        PreToolUse: [
+          {
+            matcher: "apply_patch",
+            hooks: [
+              {
+                type: "command",
+                command:
+                  "test -f .codex/hooks/bkit-gateguard.cjs && node .codex/hooks/bkit-gateguard.cjs || true",
+                statusMessage: "bkit GateGuard",
+              },
+            ],
+          },
+          {
+            matcher: "Bash",
+            hooks: [
+              {
+                type: "command",
+                command:
+                  "test -f .codex/hooks/bkit-guardrails.cjs && node .codex/hooks/bkit-guardrails.cjs || true",
+                statusMessage: "bkit guardrails",
+              },
+            ],
+          },
+          {
+            matcher: "Bash",
+            hooks: [
+              {
+                type: "command",
+                command:
+                  "test -f .codex/hooks/bkit-readguard.cjs && node .codex/hooks/bkit-readguard.cjs || true",
+                statusMessage: "bkit ReadGuard",
+              },
+            ],
+          },
+          {
+            matcher: "apply_patch",
+            hooks: [
+              {
+                type: "command",
+                command:
+                  "test -f .codex/hooks/bkit-rules.cjs && node .codex/hooks/bkit-rules.cjs || true",
+                statusMessage: "bkit rules",
+              },
+            ],
+          },
+          {
+            matcher: "Bash",
+            hooks: [
+              {
+                type: "command",
+                command:
+                  "test -f .codex/hooks/bkit-rules.cjs && node .codex/hooks/bkit-rules.cjs || true",
+                statusMessage: "bkit rules",
+              },
+            ],
+          },
+        ],
+        PreCompact: [
+          {
+            hooks: [
+              {
+                type: "command",
+                command:
+                  "test -f .codex/hooks/bkit-readguard.cjs && node .codex/hooks/bkit-readguard.cjs || true",
+                statusMessage: "bkit ReadGuard",
+              },
+            ],
+          },
+        ],
+      },
+    };
+    fs.writeFileSync(codexHooksJsonPath, JSON.stringify(legacyCodexHooks, null, 2) + "\n", "utf-8");
+
+    const upgrade = runCli(["upgrade", "--auto-apply"]);
+    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
+
+    const hooksAfter = JSON.parse(fs.readFileSync(codexHooksJsonPath, "utf-8")) as {
+      hooks: Record<string, unknown>;
+    };
+    expect(Array.isArray(hooksAfter.hooks.SessionStart)).toBe(true);
+    expect(JSON.stringify(hooksAfter.hooks.SessionStart)).toContain(".codex/hooks/bkit-rules.cjs");
+
+    const codexOuterAfter = outerDriver(fs.readFileSync(codexRulesPath, "utf-8"));
+    expect(codexOuterAfter).toContain('"compact"');
+    expect(codexOuterAfter).toContain('"SessionStart"');
+
+    const opencodeOuterAfter = outerDriver(fs.readFileSync(opencodeRulesPath, "utf-8"));
+    expect(opencodeOuterAfter).toContain('"session.compacted"');
+    expect(opencodeOuterAfter).toContain('"session.compaction.ended"');
+
+    const repeatUpgrade = runCli(["upgrade", "--auto-apply"]);
+    expect(repeatUpgrade.status, combinedOutput(repeatUpgrade)).toBe(0);
+
+    const check = runCli(["check"]);
+    expect(check.status, combinedOutput(check)).toBe(0);
+    expect(check.stdout).toContain("0 write(s) would occur");
+
+    // Customised legacy drivers below `// bkit:end` are preserved with a manual wiring warning.
+    fs.writeFileSync(codexRulesPath, `${LEGACY_CODEX_RULES}// consumer custom line\n`, "utf-8");
+    fs.writeFileSync(
+      opencodeRulesPath,
+      `${LEGACY_OPENCODE_RULES}// consumer custom line\n`,
+      "utf-8",
+    );
+
+    const customUpgrade = runCli(["upgrade", "--auto-apply"]);
+    expect(customUpgrade.status, combinedOutput(customUpgrade)).toBe(0);
+    expect(fs.readFileSync(codexRulesPath, "utf-8")).toContain("// consumer custom line");
+    expect(fs.readFileSync(opencodeRulesPath, "utf-8")).toContain("// consumer custom line");
+    const out = combinedOutput(customUpgrade);
+    expect(out).toContain("your driver below `// bkit:end`");
+    expect(out).toContain(".codex/hooks/bkit-rules.cjs");
+    expect(out).toContain(".opencode/plugin/bkit-rules.js");
+  });
 });
diff --git a/.bkit/core/engine/commands/stats.test.ts b/.bkit/core/engine/commands/stats.test.ts
index 948488d21..1ff912c5e 100644
--- a/.bkit/core/engine/commands/stats.test.ts
+++ b/.bkit/core/engine/commands/stats.test.ts
@@ -153,6 +153,29 @@ describe("bkit stats", () => {
     const md = buildRepoStats(root);
     expect(md).toContain("### Agent context peaks");
     expect(md).toContain("No context data.");
+    expect(md).toContain("### Post-compaction rules re-reads");
+    expect(md).toContain("No compactions recorded (0/0, n/a).");
+  });
+
+  it("renders post-compaction rules re-reads counts and rate when compactions are recorded", () => {
+    fs.writeFileSync(
+      path.join(root, ".bkit", "stats.jsonl"),
+      [
+        row(1_700_000_000_001, "outcome", {
+          run: { parentSha: "a".repeat(40) },
+          compactions: 2,
+          compactionRulesRereads: 1,
+        }),
+        row(1_700_000_000_002, "outcome", {
+          run: { parentSha: "b".repeat(40) },
+          context: { host: "claude-code", byAgent: {}, compactions: 1, compactionRulesRereads: 1 },
+        }),
+      ].join("\n") + "\n",
+    );
+    const md = buildRepoStats(root);
+    expect(md).toContain("### Post-compaction rules re-reads");
+    expect(md).toContain("| Compactions | Rules re-reads | Re-read rate |");
+    expect(md).toContain("| 3 | 2 | 66.7% |");
   });
 
   it("reports a direct chat's outcome rows in their own section, never in the workflow figures", () => {
diff --git a/.bkit/core/engine/commands/stats.ts b/.bkit/core/engine/commands/stats.ts
index a305a5c35..049587a6e 100644
--- a/.bkit/core/engine/commands/stats.ts
+++ b/.bkit/core/engine/commands/stats.ts
@@ -157,6 +157,19 @@ function runFigureSections(f: RunFigures, source: RowSource): string[] {
     );
   }
 
+  const { compactionRereads } = f;
+  out.push("### Post-compaction rules re-reads", "");
+  if (compactionRereads.rate === null) {
+    out.push("No compactions recorded (0/0, n/a).", "");
+  } else {
+    out.push(
+      ...table(
+        ["Compactions", "Rules re-reads", "Re-read rate"],
+        [[compactionRereads.compactions, compactionRereads.rereads, pct(compactionRereads.rate)]],
+      ),
+    );
+  }
+
   if (complianceRates.length > 0) {
     out.push("### Compliance by rule", "");
     out.push(
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index ea0da9e26..1c3504e95 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -2281,3 +2281,210 @@ describe("mergeManagedJson", () => {
     expect(after.hooks.Stop).toEqual(stopAuditGuardrails);
   });
 });
+
+describe("writeTier2 — retired Codex and OpenCode bkit-rules drivers (docs/migrations.md)", () => {
+  const LEGACY_CODEX_RULES =
+    "#!/usr/bin/env node\n" +
+    "// bkit-rules.cjs — bkit rules-read advisory PreToolUse hook (Codex CLI).\n" +
+    "//\n" +
+    "// Codex's hook contract is the same family as Claude Code's — same stdin envelope\n" +
+    "// (`tool_name`, `tool_input`, `session_id`, `cwd`), same stdout shape\n" +
+    "// (`hookSpecificOutput` with `additionalContext`). bkit generates the advisory text and\n" +
+    "// its once-per-session helper into it at install (bkit's\n" +
+    "// `core/hooks/session-rules-advisory.js`), the same source as the opencode and\n" +
+    "// Antigravity hooks.\n" +
+    "//\n" +
+    "// Codex has no session-start event, so the advisory rides the FIRST tool call instead:\n" +
+    "// the hook writes it as `additionalContext` once per session, and every later call writes\n" +
+    "// nothing. `additionalContext` is advisory only — no call is ever blocked.\n" +
+    "//\n" +
+    "// REGISTRATION: `.codex/hooks.json`, two single-value `PreToolUse` groups — `apply_patch`\n" +
+    "// and `Bash`, the shape every shipped Codex matcher uses (alternation is not verified on\n" +
+    "// that host). Codex loads project-local hooks only once the project `.codex/` layer is\n" +
+    "// TRUSTED — until then this does not run. See .bkit/providers.md § GateGuard.\n" +
+    "//\n" +
+    "// CONTRACT — do not regress:\n" +
+    "//   - ADVISORY ONLY: emits `additionalContext`, never a permission decision.\n" +
+    "//   - FAIL OPEN: one top-level catch swallows every error and exits 0.\n" +
+    "//   - ONCE PER SESSION: dedup is by `session_id`, state in the OS temp dir, GC'd after\n" +
+    "//     24h. Codex reports the parent's session_id inside a subagent and no agent id, so a\n" +
+    "//     subagent can miss an advisory its parent already consumed — the same limit\n" +
+    "//     GateGuard records. A payload carrying no session id falls back to one shared bucket.\n" +
+    "//\n" +
+    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
+    "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
+    "\n" +
+    '"use strict";\n' +
+    "\n" +
+    "// bkit:start\n" +
+    "// old block\n" +
+    "// bkit:end\n" +
+    "\n" +
+    "function emit(payload) {\n" +
+    "  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));\n" +
+    "}\n" +
+    "\n" +
+    "try {\n" +
+    '  const raw = fs.readFileSync(0, "utf-8");\n' +
+    "  if (raw.trim()) {\n" +
+    "    const advisory = rulesReadAdviceOnce(JSON.parse(raw).session_id);\n" +
+    '    if (advisory) emit({ hookEventName: "PreToolUse", additionalContext: advisory });\n' +
+    "  }\n" +
+    "} catch {\n" +
+    "  process.exitCode = 0; // fail open — never block, never error out\n" +
+    "}\n";
+
+  const LEGACY_OPENCODE_RULES =
+    "// bkit-rules.js — bkit rules-read advisory plugin for opencode.\n" +
+    "//\n" +
+    "// Fires on opencode's tool hooks. On the FIRST tool call of a session it appends the\n" +
+    "// rules-read advisory to the tool result, so the model is told to read `.agents/rules.md`\n" +
+    "// before any other action; every later call appends nothing.\n" +
+    "//\n" +
+    "// CONTRACT — do not regress:\n" +
+    "//   - ADVISORY ONLY: appends the advisory to the tool RESULT in the after-execute hook —\n" +
+    "//     never blocks. stderr is NOT a model channel on 2.0's detached server.\n" +
+    "//   - FAIL OPEN: a top-level try/catch swallows every error; the plugin never throws.\n" +
+    "//   - ONCE PER SESSION: dedup is by sessionID, state in the OS temp dir, GC'd after 24h.\n" +
+    "//     A subagent runs in its own session, so it gets its own advisory; a payload carrying\n" +
+    "//     no session id falls back to one shared bucket. The token is spent only once the call\n" +
+    "//     is known to carry the advisory, so a call whose result never arrived leaves it for\n" +
+    "//     the next call instead of losing the nudge for the whole session.\n" +
+    "//   - NO SESSION-START EVENT: opencode has none, so the advisory rides the first tool\n" +
+    "//     call's result instead.\n" +
+    "//\n" +
+    "// The advisory text and its once-per-session helper are generated at install from bkit's\n" +
+    "// `core/hooks/session-rules-advisory.js`, the same source as the Codex and Antigravity\n" +
+    "// hooks.\n" +
+    "//\n" +
+    "// OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on\n" +
+    "// every `bkit install` / `bkit upgrade`. It is a pure advisory only — no client calls, no\n" +
+    "// stderr write, no throw — so it composes with your own checks in the exported plugin\n" +
+    "// that follows the managed block.\n" +
+    "\n" +
+    "// bkit:start\n" +
+    "// old block\n" +
+    "// bkit:end\n" +
+    "\n" +
+    "// ---------------------------------------------------------------------------\n" +
+    "// Driver — the one export shape OpenCode 1.x and 2.0 both load (same as\n" +
+    "// `bkit-gateguard.js`): 2.0 calls `setup(ctx)` and registers `execute.after`; 1.18.29+\n" +
+    '// calls `server()` and uses `"tool.execute.after"`. Both call the shared\n' +
+    "// rulesReadAdviceOnce() above, so once-per-session behaviour is identical across the two.\n" +
+    "// The file deliberately imports NOTHING from `@opencode/plugin`: that package only exists\n" +
+    "// on 2.0, and importing it would break the module load on 1.x.\n" +
+    "// ---------------------------------------------------------------------------\n" +
+    "\n" +
+    "/** OpenCode 1.x after hook: append the advisory to `output.output`, the result text. */\n" +
+    "async function bkitRulesAfterV1(hookInput, output) {\n" +
+    "  try {\n" +
+    "    // Check the delivery shape BEFORE spending the session's one advisory: a call that\n" +
+    "    // cannot carry it must leave the token for the next call.\n" +
+    '    if (!output || typeof output !== "object") return;\n' +
+    "    const advisory = rulesReadAdviceOnce(hookInput?.sessionID);\n" +
+    "    if (!advisory) return;\n" +
+    '    const existing = typeof output.output === "string" ? output.output : "";\n' +
+    "    output.output = existing.length > 0 ? `${existing}\\n\\n${advisory}` : advisory;\n" +
+    "  } catch {\n" +
+    "    // fail-open: never let an advisory error reach the host\n" +
+    "  }\n" +
+    "}\n" +
+    "\n" +
+    "/** OpenCode 2.0 after hook: append the advisory to `event.result.content`. */\n" +
+    "async function bkitRulesAfterV2(event) {\n" +
+    "  try {\n" +
+    "    // Check the delivery shape BEFORE spending the session's one advisory: a call that\n" +
+    "    // cannot carry it must leave the token for the next call.\n" +
+    '    if (!event || event.status !== "completed" || !event.result) return;\n' +
+    "    const advisory = rulesReadAdviceOnce(event?.sessionID);\n" +
+    "    if (!advisory) return;\n" +
+    "    const content = Array.isArray(event.result.content) ? event.result.content : [];\n" +
+    '    event.result.content = [...content, { type: "text", text: advisory }];\n' +
+    "  } catch {\n" +
+    "    // fail-open: never let an advisory error reach the host\n" +
+    "  }\n" +
+    "}\n" +
+    "\n" +
+    "const bkitRulesPlugin = {\n" +
+    '  id: "bkit-rules",\n' +
+    "  async setup(ctx) {\n" +
+    '    await ctx.tool.hook("execute.after", bkitRulesAfterV2);\n' +
+    "  },\n" +
+    "  async server() {\n" +
+    '    return { "tool.execute.after": bkitRulesAfterV1 };\n' +
+    "  },\n" +
+    "};\n" +
+    "\n" +
+    "export default bkitRulesPlugin;\n";
+
+  it("replaces unedited retired codex and opencode bkit-rules drivers and warns on edited stale drivers", () => {
+    const cases = [
+      {
+        rel: ".codex/hooks/bkit-rules.cjs",
+        legacy: LEGACY_CODEX_RULES,
+        expectedMarkers: ['"compact"', '"SessionStart"'],
+      },
+      {
+        rel: ".opencode/plugin/bkit-rules.js",
+        legacy: LEGACY_OPENCODE_RULES,
+        expectedMarkers: ['"session.compacted"', '"session.compaction.ended"'],
+      },
+    ] as const;
+
+    for (const { rel, legacy, expectedMarkers } of cases) {
+      const src = path.resolve(__dirname, "../..", rel);
+      const dst = path.join(tmpDir, rel);
+      fs.mkdirSync(path.dirname(dst), { recursive: true });
+      fs.writeFileSync(dst, legacy, "utf-8");
+
+      const dryWs = makeWriteSet();
+      writeTier2(src, dst, TOKENS, "slash-comment", true, dryWs);
+      expect(dryWs.writes, `${rel} dryRun`).toEqual([{ path: dst, action: "write" }]);
+      expect(fs.readFileSync(dst, "utf-8")).toBe(legacy);
+
+      const warnClean = vi.spyOn(console, "warn").mockImplementation(() => {});
+      const ws = makeWriteSet();
+      writeTier2(src, dst, TOKENS, "slash-comment", false, ws);
+      const cleanWarnings = warnClean.mock.calls.flat().join("\n");
+      warnClean.mockRestore();
+
+      expect(ws.writes, `${rel} replace`).toEqual([{ path: dst, action: "write" }]);
+      expect(cleanWarnings).toBe("");
+      const replaced = fs.readFileSync(dst, "utf-8");
+      for (const marker of expectedMarkers) {
+        expect(replaced, `${rel} missing ${marker}`).toContain(marker);
+      }
+
+      const again = makeWriteSet();
+      writeTier2(src, dst, TOKENS, "slash-comment", false, again);
+      expect(again.writes, `${rel} idempotent`).toEqual([]);
+
+      // Edited stale driver: preserved with a manual wiring warning.
+      const editedLegacy = `${legacy}// consumer custom line\n`;
+      fs.writeFileSync(dst, editedLegacy, "utf-8");
+      const beforeDriver = driverText(editedLegacy, "slash-comment");
+      const warnStale = vi.spyOn(console, "warn").mockImplementation(() => {});
+      const staleWs = makeWriteSet();
+      writeTier2(src, dst, TOKENS, "slash-comment", false, staleWs);
+      const staleWarnings = warnStale.mock.calls.flat().join("\n");
+      warnStale.mockRestore();
+
+      const afterStale = fs.readFileSync(dst, "utf-8");
+      expect(afterStale).toContain("// consumer custom line");
+      expect(driverText(afterStale, "slash-comment")).toBe(beforeDriver);
+      expect(staleWarnings).toContain(`[bkit] ${dst}: your driver below \`// bkit:end\``);
+
+      // Updated custom driver: preserved with zero warnings.
+      const updatedCustom = `${replaced}// consumer custom line\n`;
+      fs.writeFileSync(dst, updatedCustom, "utf-8");
+      const warnUpdated = vi.spyOn(console, "warn").mockImplementation(() => {});
+      const updatedWs = makeWriteSet();
+      writeTier2(src, dst, TOKENS, "slash-comment", false, updatedWs);
+      const updatedWarnings = warnUpdated.mock.calls.flat().join("\n");
+      warnUpdated.mockRestore();
+
+      expect(fs.readFileSync(dst, "utf-8")).toContain("// consumer custom line");
+      expect(updatedWarnings).toBe("");
+    }
+  });
+});
diff --git a/.bkit/core/engine/install/write.ts b/.bkit/core/engine/install/write.ts
index c2048fe26..5aac1c181 100644
--- a/.bkit/core/engine/install/write.ts
+++ b/.bkit/core/engine/install/write.ts
@@ -868,6 +868,14 @@ export const RETIRED_DRIVER_HASHES: Readonly<Record<string, readonly string[]>>
   ".codex/hooks/bkit-guardrails.cjs": [
     "ec25ae7605b88dcf63910914b42c1149cb36c9ba7deaaf0e0bec272fb331af19",
   ],
+  // 6.1.0-6.2.0: `PreToolUse`-only driver; misses `SessionStart` (`source: "compact"`) advice.
+  ".codex/hooks/bkit-rules.cjs": [
+    "bb7910c523cdcf2c0684a96c1ed2faf5b0bc840c8e0b0016e999a4a1f0784c18",
+  ],
+  // 6.1.0-6.2.0: startup-only driver; subscribes to neither 1.x `session.compacted` nor 2.x `session.compaction.ended`.
+  ".opencode/plugin/bkit-rules.js": [
+    "8eaea2dc56ebe2f651f793e9e7e56e57f51bacf70e9ba8930b604f6a97567466",
+  ],
 };
 
 const ANTIGRAVITY_DRIVER_FIX = {
@@ -895,6 +903,15 @@ const EDITED_DRIVER_FIXES: Readonly<
     isStale: (driver) => !driver.includes('"hold"'),
     fix: 'does not handle the `hold` verdict, so Codex runs the first call of every ask-tier command (`git reset`, `git stash`, `git push`) instead of blocking it once. When `bkitGuardrails()` returns `{ verdict: "hold", reason }`, emit `{ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: result.reason } }` as for `deny`, or delete the file and re-run `bkit install` to get bkit\'s driver.',
   },
+  ".codex/hooks/bkit-rules.cjs": {
+    isStale: (driver) => !driver.includes('"compact"') || !driver.includes('"SessionStart"'),
+    fix: 'does not handle `SessionStart` (`source === "compact"`), so Codex sessions miss the post-compaction `.agents/rules.md` re-read advisory. On `SessionStart`, emit `{ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: payload.source === "compact" ? rulesCompactAdvice(payload.session_id) : rulesReadAdviceOnce(payload.session_id) } }`, or delete the file and re-run `bkit install --codex` to get bkit\'s driver.',
+  },
+  ".opencode/plugin/bkit-rules.js": {
+    isStale: (driver) =>
+      !driver.includes('"session.compacted"') || !driver.includes('"session.compaction.ended"'),
+    fix: 'does not subscribe to OpenCode 1.x `session.compacted` and 2.x `session.compaction.ended`, so compacted OpenCode sessions miss the post-compaction `.agents/rules.md` re-read advisory. Call `rearmRulesCompactAdvice(sessionID)` from `server().event` (`event.type === "session.compacted"`) and `ctx.event?.subscribe("session.compaction.ended", …)` in `setup(ctx)`, or delete the file and re-run `bkit install --opencode=<provider>` to get bkit\'s driver.',
+  },
 };
 
 /** The text outside a file's single managed block, or null without exactly one block. */
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index 29a657682..f49d991a7 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -2856,6 +2856,63 @@ describe("totals — validate refuses a total that does not match its parts", ()
     ).toEqual(refused("usage.total.compactions"));
   });
 
+  it("accepts additive compactionRulesRereads and rejects mismatched totals while keeping older rows valid", () => {
+    expect(
+      validate(
+        chatEvent("claude-code:legacy", {
+          usage: { total: { compactions: 2 }, main: { compactions: 1 } },
+          agents: { byAgent: { x: { usage: { compactions: 1 } } } },
+        }),
+      ),
+    ).toEqual({ ok: true });
+    expect(validate(outcomeEvent({ ts: 6_001, run: { parentSha: "sha-legacy-out" } }))).toEqual({
+      ok: true,
+    });
+
+    const agents = {
+      byAgent: { x: { usage: { compactions: 2, compactionRulesRereads: 1 } } },
+    };
+    expect(
+      totalsOf(
+        {
+          usage: {
+            total: { compactions: 3, compactionRulesRereads: 2 },
+            main: { compactions: 1, compactionRulesRereads: 1 },
+          },
+          agents,
+        },
+        {
+          usage: {
+            total: { compactions: 3, compactionRulesRereads: 1 },
+            main: { compactions: 1, compactionRulesRereads: 1 },
+          },
+          agents,
+        },
+      ),
+    ).toEqual(refused("usage.total.compactionRulesRereads"));
+
+    expect(
+      validate(
+        chatEvent("claude-code:over", {
+          usage: {
+            total: { compactions: 1, compactionRulesRereads: 2 },
+            main: { compactions: 1, compactionRulesRereads: 2 },
+          },
+        }),
+      ).ok,
+    ).toBe(false);
+    expect(
+      validate(
+        chatEvent("claude-code:neg", {
+          usage: {
+            total: { compactions: 1, compactionRulesRereads: -1 },
+            main: { compactions: 1, compactionRulesRereads: -1 },
+          },
+        }),
+      ).ok,
+    ).toBe(false);
+  });
+
   it("usage.total.context.peak = the max of usage.main and every agent instance", () => {
     const usage = { total: { context: { peak: 900 } }, main: { context: { peak: 900 } } };
     expect(
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 4ce3bfa28..9a911371e 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -633,6 +633,8 @@ export const AGENT_CONTEXT_CAP = 160_000;
 export interface ContextBlock {
   host: "claude-code" | "antigravity";
   byAgent: Record<string, { peak: number; runs: number }>;
+  compactions?: number;
+  compactionRulesRereads?: number;
 }
 
 export const OUTCOME_ENDINGS: Set<string> = new Set(["done", "close-failed", "held"]);
@@ -666,6 +668,9 @@ export interface OutcomePayload {
   };
   plan?: PlanBlock | StoredPlanBlock;
   build?: BuildBlock;
+  /** Optional run-level compaction and post-compaction `.agents/rules.md` re-read counts. */
+  compactions?: number;
+  compactionRulesRereads?: number;
   /** Absent when the host keeps no transcript bkit can tie to the run. */
   context?: ContextBlock;
   ship?: { coverage?: { unit?: CoverageStats; integration?: CoverageStats; e2e?: CoverageStats } };
@@ -1097,12 +1102,13 @@ function oldChat(r: Obj): Obj {
         turns: n === 1 ? numOr(a["turns"], null) : null,
         contextPeak: p,
       })),
-      usage: {
+      usage: defined({
         turns: numOr(a["turns"]),
         tokens: oldTokens(a),
         context: { peak: numOr(a["ctxPeakMax"], Math.max(0, ...peaks)) },
         compactions: numOr(a["compactions"]),
-      },
+        compactionRulesRereads: a["compactionRulesRereads"],
+      }),
       mix: oldMix(a["mix"]),
     });
   }
@@ -1180,12 +1186,14 @@ function oldChat(r: Obj): Obj {
             : oldTokens(tokens),
         context: { start: numOr(tokens["ctxStart"]), peak: numOr(tokens["ctxPeak"]) },
         compactions: numOr(r["compactions"]),
+        ...defined({ compactionRulesRereads: r["compactionRulesRereads"] }),
       },
       main: defined({
         turns: numOr(m["turns"]),
         tokens: oldTokens(m),
         context: { peak: numOr(m["ctxPeak"]) },
         compactions: numOr(m["compactions"]),
+        compactionRulesRereads: m["compactionRulesRereads"],
         mix: oldMix(m["mix"]),
       }),
       byModel,
@@ -1497,6 +1505,23 @@ export function totalsProblem(row: Obj): string | undefined {
         ),
       );
     }
+    if (
+      isObj(total) &&
+      (total["compactionRulesRereads"] !== undefined ||
+        field(usage, "main", "compactionRulesRereads") !== undefined ||
+        byAgent.some((a) => field(a, "usage", "compactionRulesRereads") !== undefined))
+    ) {
+      checks.push(() =>
+        eq(
+          "usage.total.compactionRulesRereads",
+          total["compactionRulesRereads"],
+          sumOf([
+            field(usage, "main", "compactionRulesRereads"),
+            ...byAgent.map((a) => field(a, "usage", "compactionRulesRereads")),
+          ]),
+        ),
+      );
+    }
     const peak = field(total, "context", "peak");
     if (typeof peak === "number") {
       const peaks = [
@@ -1561,6 +1586,26 @@ export interface ValidationResult {
 // Validate — reject malformed + unknown kind before write
 // ---------------------------------------------------------------------------
 
+function isNonNegInt(v: unknown): v is number {
+  return typeof v === "number" && Number.isInteger(v) && v >= 0;
+}
+
+function compactionBoundsProblem(label: string, obj: Obj): string | undefined {
+  const comp = obj["compactions"];
+  const rereads = obj["compactionRulesRereads"];
+  if (comp !== undefined && !isNonNegInt(comp)) {
+    return `${label}.compactions must be a non-negative integer`;
+  }
+  if (rereads === undefined) return undefined;
+  if (!isNonNegInt(rereads)) {
+    return `${label}.compactionRulesRereads must be a non-negative integer`;
+  }
+  if (comp !== undefined && rereads > comp) {
+    return `${label}.compactionRulesRereads (${rereads}) cannot exceed ${label}.compactions (${comp})`;
+  }
+  return undefined;
+}
+
 export function validate(event: unknown): ValidationResult {
   if (!event || typeof event !== "object") {
     return { ok: false, reason: "event must be an object" };
@@ -1829,7 +1874,11 @@ export function validate(event: unknown): ValidationResult {
           };
         }
       }
+      const ctxCompProblem = compactionBoundsProblem("outcome.context", context);
+      if (ctxCompProblem !== undefined) return { ok: false, reason: ctxCompProblem };
     }
+    const outcomeCompProblem = compactionBoundsProblem("outcome", e);
+    if (outcomeCompProblem !== undefined) return { ok: false, reason: outcomeCompProblem };
     const cov = field(e["ship"], "coverage");
     if (cov !== undefined) {
       if (!isObj(cov)) return { ok: false, reason: "outcome ship.coverage must be an object" };
@@ -1865,6 +1914,26 @@ export function validate(event: unknown): ValidationResult {
         reason: "chat row needs run.parentShas and issue.all arrays (the join keys)",
       };
     }
+    const chatUsage = e["usage"];
+    if (isObj(chatUsage)) {
+      for (const part of ["total", "main"] as const) {
+        const block = chatUsage[part];
+        if (isObj(block)) {
+          const prob = compactionBoundsProblem(`usage.${part}`, block);
+          if (prob !== undefined) return { ok: false, reason: prob };
+        }
+      }
+    }
+    const chatByAgent = field(e, "agents", "byAgent");
+    if (isObj(chatByAgent)) {
+      for (const [name, a] of Object.entries(chatByAgent)) {
+        const agentUsage = field(a, "usage");
+        if (isObj(agentUsage)) {
+          const prob = compactionBoundsProblem(`agents.byAgent.${name}.usage`, agentUsage);
+          if (prob !== undefined) return { ok: false, reason: prob };
+        }
+      }
+    }
   }
   if (kind === "run") {
     if (!e["key"] || typeof e["key"] !== "string") {
diff --git a/.bkit/core/engine/render/trackers.test.ts b/.bkit/core/engine/render/trackers.test.ts
index d33c4df48..ba725b7b1 100644
--- a/.bkit/core/engine/render/trackers.test.ts
+++ b/.bkit/core/engine/render/trackers.test.ts
@@ -1,6 +1,10 @@
 // render/trackers.test.ts — inline tracker-block resolution unit tests (true/false model).
 import { describe, expect, it } from "vitest";
-import { substituteWorkflow } from "./trackers";
+import {
+  WORKFLOW_HEADER_CHAR_CEILING,
+  renderedWorkflowHeader,
+  substituteWorkflow,
+} from "./trackers";
 import * as fs from "node:fs";
 import * as path from "node:path";
 
@@ -646,3 +650,24 @@ describe("issue-scan call sites (#135)", () => {
     });
   }
 });
+
+describe("renderedWorkflowHeader", () => {
+  it("strips optional YAML frontmatter and slices before the first ## heading", () => {
+    expect(WORKFLOW_HEADER_CHAR_CEILING).toBe(20_000);
+    expect(
+      renderedWorkflowHeader(
+        "---\ndescription: test\n---\n# Title\n\n**Role:** Orchestrator.\n\n## Step 1\nBody.\n",
+      ),
+    ).toBe("# Title\n\n**Role:** Orchestrator.\n");
+    expect(renderedWorkflowHeader("# No frontmatter\n\n## Step 1\nBody.\n")).toBe(
+      "# No frontmatter\n",
+    );
+  });
+
+  it("returns the full body when no ## heading is present", () => {
+    expect(renderedWorkflowHeader("---\r\ndescription: crlf\r\n---\r\n# Header only\n")).toBe(
+      "# Header only\n",
+    );
+    expect(renderedWorkflowHeader("# Plain body only\n")).toBe("# Plain body only\n");
+  });
+});
diff --git a/.bkit/core/engine/render/trackers.ts b/.bkit/core/engine/render/trackers.ts
index 3c8c2dce8..88d46abb6 100644
--- a/.bkit/core/engine/render/trackers.ts
+++ b/.bkit/core/engine/render/trackers.ts
@@ -203,6 +203,19 @@ export function substituteWorkflow(
   return { output, pairs, conditionals, orphans: findOrphanMarkers(output) };
 }
 
+/** Maximum character length of a rendered workflow header before its first `## ` section. */
+export const WORKFLOW_HEADER_CHAR_CEILING = 20_000;
+
+/**
+ * Extract the rendered workflow header (Role, Scope, Protocol, Contract/Resume and Rules):
+ * strip optional leading YAML frontmatter, then slice up to the first `\n## ` heading.
+ */
+export function renderedWorkflowHeader(rendered: string): string {
+  const body = rendered.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
+  const idx = body.indexOf("\n## ");
+  return idx === -1 ? body : body.slice(0, idx);
+}
+
 /**
  * Find tracker markers that didn't participate in a successful resolution — a
  * block outside a complete group, a group lacking the chosen tracker, or an unbalanced
diff --git a/.bkit/core/hooks/session-rules-advisory.js b/.bkit/core/hooks/session-rules-advisory.js
index 4bef85a37..9d9a2414a 100644
--- a/.bkit/core/hooks/session-rules-advisory.js
+++ b/.bkit/core/hooks/session-rules-advisory.js
@@ -1,13 +1,16 @@
-// --- Rules-read advisory: the one first-tool-call nudge (bkit renders it from this one
-// source into every host hook whose host has no session-start event: opencode, Codex,
-// Antigravity). Advisory only: it names `.agents/rules.md` and no other file, never blocks
-// and never throws. Needs `fs`, `os` and `path` in scope; the host's own code above
-// declares them. Plain declarations only — no `export` and no `import`: renderParts copies
-// these bytes into each host template, so either would make the rendered CJS hook invalid.
+// --- Rules-read advisory: the startup and post-compaction `.agents/rules.md` nudges (bkit
+// renders them from this one source into Codex, Antigravity and OpenCode `bkit-rules.*`).
+// Advisory only: names `.agents/rules.md` and no other file, never blocks and never throws.
+// Needs `fs`, `os` and `path` in scope; the host's own code above declares them. Plain
+// declarations only — no `export` and no `import`: renderParts copies these bytes into each
+// host template, so either would make the rendered CJS hook invalid.
 
 const RULES_READ_ADVISORY =
   "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";
 
+const RULES_COMPACT_ADVISORY =
+  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.";
+
 /**
  * The OS-temp dir holding one state file per session the advisory already reached. Per
  * user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
@@ -20,6 +23,9 @@ function rulesAdvisoryStateDir() {
 /** State files this process could not write, standing in for them for the process's life. */
 const rulesAdvisedInProcess = new Set();
 
+/** Sessions with a re-armed post-compaction nudge when the temp dir cannot be written. */
+const rulesCompactPendingInProcess = new Set();
+
 /** One state file per session id; a payload with no id falls back to one shared bucket. */
 function rulesAdvisoryFile(sessionId) {
   const safe =
@@ -40,20 +46,68 @@ function rulesAdvisoryGc() {
 }
 
 /**
- * The advisory the first time `sessionId` is seen, null after. State lives in the OS temp
- * dir — never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error
- * returns the advisory instead of throwing, so the nudge is never lost to a bad state, and
- * the process remembers it, so a long-lived host (opencode) does not repeat it every call.
+ * Emit the post-compaction advisory immediately (Codex `SessionStart` `source === "compact"`)
+ * while marking `sessionId` startup-advised so a later `PreToolUse` does not emit startup text.
+ */
+function rulesCompactAdvice(sessionId) {
+  const file = rulesAdvisoryFile(sessionId);
+  rulesCompactPendingInProcess.delete(file);
+  rulesAdvisedInProcess.add(file);
+  try {
+    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
+    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    rulesAdvisoryGc();
+  } catch {
+    rulesAdvisedInProcess.add(file);
+  }
+  return RULES_COMPACT_ADVISORY;
+}
+
+/**
+ * Re-arm `sessionId` after a host compaction event (OpenCode 1.x `session.compacted` or 2.x
+ * `session.compaction.ended`) so the next deliverable `rulesReadAdviceOnce()` call returns
+ * `RULES_COMPACT_ADVISORY` once.
+ */
+function rearmRulesCompactAdvice(sessionId) {
+  const file = rulesAdvisoryFile(sessionId);
+  rulesAdvisedInProcess.add(file);
+  try {
+    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
+    fs.writeFileSync(file, JSON.stringify({ at: Date.now(), compactPending: true }), "utf-8");
+    rulesCompactPendingInProcess.delete(file);
+    rulesAdvisoryGc();
+  } catch {
+    rulesCompactPendingInProcess.add(file);
+  }
+}
+
+/**
+ * The startup advisory the first time `sessionId` is seen, `RULES_COMPACT_ADVISORY` once after
+ * `rearmRulesCompactAdvice(sessionId)`, and null otherwise. State lives in the OS temp dir —
+ * never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error falls back
+ * to in-process sets instead of throwing.
  */
 function rulesReadAdviceOnce(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
   try {
-    if (fs.existsSync(file)) return null;
+    if (fs.existsSync(file)) {
+      const pending =
+        rulesCompactPendingInProcess.delete(file) ||
+        fs.readFileSync(file, "utf-8").includes('"compactPending":true');
+      if (!pending) return null;
+      fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+      rulesAdvisoryGc();
+      return RULES_COMPACT_ADVISORY;
+    }
     fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
     fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
     rulesAdvisoryGc();
-    return RULES_READ_ADVISORY;
+    return rulesCompactPendingInProcess.delete(file) ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
   } catch {
+    if (rulesCompactPendingInProcess.delete(file)) {
+      rulesAdvisedInProcess.add(file);
+      return RULES_COMPACT_ADVISORY;
+    }
     if (rulesAdvisedInProcess.has(file)) return null;
     rulesAdvisedInProcess.add(file);
     return RULES_READ_ADVISORY;
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index ef77cf5f0..411e5bacc 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -149,14 +149,14 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
 | `failure` | `key`, `category?` (§ Categories; `"testing"` = flaky / intermittent test), `summary`, `severity`, `description`, `rootCause?`, `remediation?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append). |
 | `knowledge` | `key`, `summary`, `description?`, `rootCause?`, `remediation?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
 | `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
-| `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions}, main:{turns, tokens, context:{peak}, compactions, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Antigravity, Cursor); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
+| `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions, compactionRulesRereads?}, main:{turns, tokens, context:{peak}, compactions, compactionRulesRereads?, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `compactionRulesRereads` = compactions followed by a `.agents/rules.md` read before the next compaction, `<= compactions` and summed across `main` and `agents.byAgent[*].usage`; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Antigravity, Cursor); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
 | `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
 | `feature` | `key` (the FID), `category` (§ Categories), `summary`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 238fa3c87..427831249 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -327,7 +327,7 @@ Per-action gates on all five hosts, subagents included. This section is an overv
 | `guardrails-read.js` | Antigravity, Cursor `guardrails` | `classifyRead` over `secretFileKind`: deny a private-key file (`mayNameKeyFile`), ask `.env` / `.env.*` (not `.env.example`) |
 | `preflight-tracker.sh` | Claude, Cursor `preflight` | Tracker guard: GitHub (REST), Linear (GraphQL) and Jira (`bkit issues fetch`) key / issue checks, `bkit:auto` + terminal-by-category guards; a session with no issue id is unguarded; a non-digit `GITHUB_ISSUE_ID` or an unknown `bkit.tracker.default` fails |
 | `preflight-rules.sh` | Claude, Cursor `preflight` | the two rules-read advisory sentences (startup, and after a compaction when the payload's `source` is `compact`) and their `emit_context` call, merged into the one SessionStart JSON document |
-| `session-rules-advisory.js` | Codex, Antigravity, OpenCode `rules` | the rules-read advisory sentence plus the once-per-session helper (`rulesReadAdviceOnce`, per-user OS-temp state, 24h GC) |
+| `session-rules-advisory.js` | Codex, Antigravity, OpenCode `rules` | the startup and post-compaction rules-read advisory sentences (`RULES_READ_ADVISORY`, `RULES_COMPACT_ADVISORY`) plus the session helpers (`rulesReadAdviceOnce`, `rulesCompactAdvice`, `rearmRulesCompactAdvice`, per-user OS-temp state with in-process fallback, 24h GC) |
 
 Per host, outside the parts:
 
@@ -353,28 +353,29 @@ Per host, outside the parts:
 
 ### Rules-read advisory
 
-The session-start nudge, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCode). One constant sentence names `.agents/rules.md` as required reading and never names `AGENTS.md`. It never blocks a session and never changes an exit code. Delivery rides each host's earliest event: `SessionStart` where the host has one (Claude, Cursor, Antigravity), the first tool call where it does not (Codex, OpenCode).
+The session-start nudge, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCode). One constant sentence names `.agents/rules.md` as required reading and never names `AGENTS.md`. It never blocks a session and never changes an exit code. Delivery rides each host's earliest event: `SessionStart` where the host has one (Claude, Codex, Antigravity, Cursor), and the first tool call where it does not (OpenCode, plus `PreToolUse` fallbacks on Codex and Antigravity).
 
 <!-- prettier-ignore -->
 | Host | File | Registration | Delivery |
 | --- | --- | --- | --- |
 | Claude | `.claude/hooks/bkit-preflight.sh` | `.claude/settings.json` → `hooks.SessionStart` | spliced from the part `preflight-rules.sh`, merged into the one session-start JSON document: the advisory alone on an IDE session, the advisory plus the Linear guard result on a cloud session, from a `printf` path that needs no `python3` |
-| Codex | `.codex/hooks/bkit-rules.cjs` | `.codex/hooks.json` → `hooks.PreToolUse`, two single-value groups (`apply_patch`, `Bash`) | no session-start event: `additionalContext` once per session |
+| Codex | `.codex/hooks/bkit-rules.cjs` | `.codex/hooks.json` → `hooks.SessionStart` + `hooks.PreToolUse`, two single-value groups (`apply_patch`, `Bash`) | `SessionStart` emits `additionalContext` at startup and after each compaction (`source: "compact"`), with `PreToolUse` as a once-per-session fallback |
 | Antigravity | `.agents/plugins/bkit/hooks/bkit-rules.cjs` | `.agents/plugins/bkit/hooks.json` → `hooks.SessionStart` (flat handler list) | `SessionStart` injects `{ injectSteps: [{ systemMessage: { systemMessage } }] }` once per conversation (parent and each `invoke_subagent` child); falls back to deny-once on `PreToolUse` payloads |
 | Cursor | `.cursor/hooks/bkit-preflight.sh` | `.cursor/hooks.json` → `hooks.sessionStart` | same part, same one-document merge, in Cursor's `{ additional_context }` shape |
-| OpenCode | `.opencode/plugin/bkit-rules.js` | `.opencode/opencode.json` → `plugin` array (spec `./plugin/bkit-rules.js`) | no session-start event: appended to the first tool result in `execute.after` |
+| OpenCode | `.opencode/plugin/bkit-rules.js` | `.opencode/opencode.json` → `plugin` array (spec `./plugin/bkit-rules.js`) | no session-start event: appended to the first deliverable tool result in `execute.after` (`tool.execute.after` on 1.x), and re-armed on each session compaction |
 
 **After a compaction:** A compaction replaces the agent's read of `.agents/rules.md` with a summary, so the read must be repeated.
 
-- Claude: `SessionStart` fires again with `source: "compact"`. The hook then sends a second sentence in place of the startup one: the earlier read is gone, read the file again before the next action. Every other `source` gets the startup sentence.
-- Codex, Cursor, OpenCode: no note after a compaction. The advisory reaches a session once, at its start or first tool call.
-- Antigravity: no note after a compaction, because the host has no compaction event (§ ReadGuard).
+- Claude: `SessionStart` fires again with `source: "compact"`. The hook sends `BKIT_RULES_COMPACT_ADVISORY` in place of the startup sentence: the earlier read is gone, read the file again before the next action. Every other `source` gets the startup sentence.
+- Codex: `SessionStart` fires with `source: "compact"`. `bkit-rules.cjs` emits `RULES_COMPACT_ADVISORY` under `hookEventName: "SessionStart"` and marks the session advised so `PreToolUse` stays silent.
+- OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x fires `ctx.event.subscribe("session.compaction.ended", …)` in `setup(ctx)`. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call.
+- Cursor, Antigravity: neither host exposes a verified native post-compaction context-injection route. Cursor `preCompact` fires before the summary and `sessionStart` is not verified to re-fire after compaction, and Antigravity exposes no compaction hook (§ ReadGuard).
 
-**Codex registration:** two single-value `PreToolUse` groups (`apply_patch`, `Bash`), the shape every shipped Codex matcher uses. Alternation is unverified on that host, where a matcher that never fires still installs and exits 0 silently. Project-local hooks load only once the `.codex/` layer is trusted (§ host table above).
+**Codex registration:** `SessionStart` plus two single-value `PreToolUse` groups (`apply_patch`, `Bash`), the shape every shipped Codex matcher uses. Alternation is unverified on that host, where a matcher that never fires still installs and exits 0 silently. Project-local hooks load only once the `.codex/` layer is trusted (§ Supported hosts).
 
-**Dedup scope:** once per session. Claude and Cursor's SessionStart hooks fire once per session and hold no state. The three JS hooks dedup by the host's session id (Codex `session_id`, Antigravity `conversationId`, OpenCode `sessionID`), with their state in the OS temp dir, GC'd after 24h. A payload with no session id falls back to one shared bucket. Codex reports the parent's `session_id` inside a subagent, and no agent id, so a subagent can miss an advisory its parent already consumed. § GateGuard records the same limit. On Antigravity (`invoke_subagent`) and OpenCode, each subagent runs in its own conversation / session and gets its own advisory.
+**Dedup scope:** once per session at startup, plus once per compaction on Claude, Codex and OpenCode. Claude and Cursor's `SessionStart` hooks hold no state on disk. The three JS hooks dedup by the host's session id (Codex `session_id`, Antigravity `conversationId`, OpenCode `sessionID`), with their state in the OS temp dir (in-process fallback when unwritable), GC'd after 24h. A payload with no session id falls back to one shared bucket. Codex reports the parent's `session_id` inside a subagent, and no agent id, so a subagent can miss a startup advisory its parent already consumed. § GateGuard records the same limit. On Antigravity (`invoke_subagent`) and OpenCode, each subagent runs in its own conversation / session and gets its own advisory.
 
-**Ownership:** as in § GateGuard. bkit owns the advisory sentence and the once-per-session helper between the markers, and the consumer owns the driver below them.
+**Ownership:** as in § GateGuard. bkit owns the advisory sentences and session helpers between the markers, and the consumer owns the driver below them.
 
 ### GateGuard
 
diff --git a/.bkit/shared/.codex/hooks.json b/.bkit/shared/.codex/hooks.json
index a9052a775..9b5114bd5 100644
--- a/.bkit/shared/.codex/hooks.json
+++ b/.bkit/shared/.codex/hooks.json
@@ -1,5 +1,16 @@
 {
   "hooks": {
+    "SessionStart": [
+      {
+        "hooks": [
+          {
+            "type": "command",
+            "command": "test -f .codex/hooks/bkit-rules.cjs && node .codex/hooks/bkit-rules.cjs || true",
+            "statusMessage": "bkit rules"
+          }
+        ]
+      }
+    ],
     "PreToolUse": [
       {
         "matcher": "apply_patch",
diff --git a/.bkit/stats.md b/.bkit/stats.md
index 5394a3518..648a080db 100644
--- a/.bkit/stats.md
+++ b/.bkit/stats.md
@@ -12,22 +12,23 @@
 <!-- prettier-ignore -->
 | Kind | Workflow rows | Direct-chat rows |
 | --- | --- | --- |
-| deferral | 77 | 81 |
-| compliance | 71 | 0 |
-| counter | 40 | 0 |
-| outcome | 35 | 0 |
-| friction | 16 | 0 |
+| compliance | 353 | 0 |
+| deferral | 262 | 267 |
+| counter | 181 | 0 |
+| outcome | 176 | 0 |
+| friction | 13 | 0 |
 
 <!-- prettier-ignore -->
 | Workflow | Rows |
 | --- | --- |
-| plan | 88 |
-| utility | 81 |
-| design | 49 |
-| build | 46 |
-| ship | 41 |
-| migrate | 13 |
+| build | 525 |
+| plan | 287 |
+| utility | 267 |
+| design | 88 |
+| ship | 74 |
+| debug | 8 |
 | unknown | 2 |
+| migrate | 1 |
 
 ## Workflow runs
 
@@ -38,22 +39,22 @@ Rows a workflow close wrote at the end of a design, plan, build, debug or ship r
 <!-- prettier-ignore -->
 | Runs | Mean (min) | Median (min) | Min (min) | Max (min) |
 | --- | --- | --- | --- | --- |
-| 35 | 427.5 | 226.7 | 17.4 | 1305 |
+| 176 | 748.1 | 208.7 | 13 | 17630.6 |
 
 ### Change size vs failures
 
-A run counts as an error when it added failures. Dispatch-size threshold: 0 lines added.
+A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.
 
 <!-- prettier-ignore -->
 | Lines added | Runs | Errors | Error rate |
 | --- | --- | --- | --- |
-| XS (0–49) | 10 | 6 | 60.0% |
-| S (50–199) | 1 | 0 | 0.0% |
-| M (200–499) | 2 | 1 | 50.0% |
-| L (500–999) | 2 | 1 | 50.0% |
-| XL (1000+) | 20 | 12 | 60.0% |
+| XS (0–49) | 65 | 25 | 38.5% |
+| S (50–199) | 11 | 5 | 45.5% |
+| M (200–499) | 20 | 7 | 35.0% |
+| L (500–999) | 19 | 9 | 47.4% |
+| XL (1000+) | 61 | 31 | 50.8% |
 
-Attempt counters: 32 counted by the shell (trusted), 3 reported by the model (untrusted).
+Attempt counters: 173 counted by the shell (trusted), 3 reported by the model (untrusted).
 
 ### Build challenge size
 
@@ -62,39 +63,59 @@ Small changes (under 300 lines and 10 files) run the security reviewer alone.
 <!-- prettier-ignore -->
 | Runs | Small (challenge-1 skipped) | Large |
 | --- | --- | --- |
-| 3 | 0 | 3 |
+| 84 | 9 | 75 |
 
 ### Agent context peaks
 
-Cap: 160000 tokens per agent. 5 of 35 runs recorded context.
+Cap: 160000 tokens per agent. 112 of 176 runs recorded context.
 
 <!-- prettier-ignore -->
 | Agent type | Subagents | Runs | Peak (tokens) | Runs over cap |
 | --- | --- | --- | --- | --- |
-| bkit-plan-generate | 3 | 3 | 267072 | 3 |
-| bkit-plan-review-2 | 3 | 3 | 264790 | 3 |
-| bkit-plan-update | 3 | 3 | 261700 | 3 |
-| bkit-plan-review-1 | 3 | 3 | 255726 | 2 |
-| bkit-design-generate | 1 | 1 | 215073 | 1 |
-| bkit-plan-scope-check | 3 | 3 | 191657 | 2 |
-| bkit-ship-deferred-sweep | 1 | 1 | 186233 | 1 |
-| bkit-design-review-1 | 1 | 1 | 176188 | 1 |
-| bkit-design-spike | 1 | 1 | 141836 | 0 |
-| bkit-design-brainstorm-ideate-3 | 1 | 1 | 136612 | 0 |
-| bkit-design-brainstorm-ideate-1 | 1 | 1 | 114516 | 0 |
-| bkit-design-update | 1 | 1 | 102920 | 0 |
-| bkit-design-organise | 1 | 1 | 79463 | 0 |
-| bkit-ship-update-docs | 1 | 1 | 64303 | 0 |
-| bkit-design-review-2 | 1 | 1 | 60344 | 0 |
-| bkit-design-brainstorm-ideate-2 | 1 | 1 | 36541 | 0 |
+| orchestrator | 19 | 19 | 605993 | 9 |
+| bkit-build-challenge-2 | 99 | 56 | 271539 | 24 |
+| bkit-plan-generate | 21 | 21 | 267715 | 21 |
+| bkit-plan-review-2 | 21 | 21 | 267082 | 21 |
+| bkit-build-challenge-1 | 87 | 47 | 266956 | 33 |
+| bkit-build-plan-tasks | 212 | 54 | 266231 | 5 |
+| bkit-plan-review-1 | 21 | 21 | 265114 | 20 |
+| bkit-plan-update | 21 | 21 | 264188 | 18 |
+| bkit-build-plan-tests | 212 | 53 | 262237 | 1 |
+| bkit-ship-deferred-sweep | 10 | 10 | 257219 | 4 |
+| bkit-build-plan-gaps-remediate | 206 | 48 | 244501 | 1 |
+| bkit-design-review-1 | 5 | 5 | 238494 | 3 |
+| bkit-build-plan-verify | 551 | 56 | 234249 | 13 |
+| bkit-build-plan-execute | 25 | 2 | 225664 | 2 |
+| bkit-design-generate | 5 | 5 | 215073 | 4 |
+| bkit-plan-scope-check | 21 | 21 | 214691 | 8 |
+| bkit-debug-failure-diagnose | 22 | 18 | 208531 | 1 |
+| bkit-build-plan-current | 20 | 19 | 198068 | 6 |
+| bkit-design-spike | 5 | 5 | 185878 | 2 |
+| bkit-design-update | 5 | 5 | 183872 | 1 |
+| bkit-build-plan-convert | 45 | 45 | 165455 | 1 |
+| bkit-design-review-2 | 5 | 5 | 154172 | 0 |
+| bkit-design-brainstorm-ideate-1 | 5 | 5 | 149471 | 0 |
+| bkit-design-brainstorm-ideate-3 | 5 | 5 | 149027 | 0 |
+| general-purpose | 5 | 2 | 145774 | 0 |
+| claude-code-guide | 1 | 1 | 109513 | 0 |
+| bkit-design-organise | 5 | 5 | 105656 | 0 |
+| bkit-ship-update-docs | 10 | 10 | 83107 | 0 |
+| bkit-design-brainstorm-ideate-2 | 5 | 5 | 69412 | 0 |
+| bkit-debug-failure-remediate | 22 | 18 | 62611 | 0 |
+| bkit-build-install-skills | 57 | 55 | 52878 | 0 |
+| bkit-ship-conflict-resolve | 2 | 2 | 44234 | 0 |
+
+### Post-compaction rules re-reads
+
+No compactions recorded (0/0, n/a).
 
 ### Compliance by rule
 
 <!-- prettier-ignore -->
 | Rule | Pass | Fail | n/a | Pass rate |
 | --- | --- | --- | --- | --- |
-| skip-ci-not-head | 36 | 0 | 0 | 100.0% |
-| no-mirror-edit | 28 | 7 | 0 | 80.0% |
+| skip-ci-not-head | 177 | 0 | 0 | 100.0% |
+| no-mirror-edit | 162 | 14 | 0 | 92.0% |
 
 ### Compliance by bkit version
 
@@ -109,7 +130,9 @@ Cap: 160000 tokens per agent. 5 of 35 runs recorded context.
 | 5.0.3 | 2 | 100.0% |
 | 5.5.0 | 4 | 100.0% |
 | 5.5.1 | 2 | 100.0% |
-| 6.0.0 | 30 | 86.7% |
+| 6.0.0 | 80 | 88.8% |
+| 6.1.1 | 106 | 98.1% |
+| 6.2.0 | 126 | 100.0% |
 
 ## Direct chats (`utility`)
 
@@ -124,23 +147,24 @@ Deferrals adjudicated unjustified, by the writer that deferred.
 <!-- prettier-ignore -->
 | Writer | Model | Deferrals | Unjustified | Rate | Reasons |
 | --- | --- | --- | --- | --- | --- |
-| utility (orchestrator) | claude-opus-5-5 | 49 | 3 | 6.1% | hard-blocked=4 needs-decision=6 own-cycle=9 scope-declared=27 unjustified=3 |
-| bkit-ship-deferred-sweep | deepseek/deepseek-v4.1-flash | 1 | 1 | 100.0% | unjustified=1 |
+| utility (orchestrator) | claude-opus-5-5 | 37 | 3 | 8.1% | hard-blocked=2 needs-decision=5 own-cycle=4 scope-declared=23 unjustified=3 |
+| utility (orchestrator) | unknown | 180 | 3 | 1.7% | hard-blocked=6 low-severity=112 needs-decision=14 own-cycle=13 scope-declared=32 unjustified=3 |
 | unattributed | claude-opus-5 | 2 | 1 | 50.0% | own-cycle=1 unjustified=1 |
-| bkit-utility-update-deferrals | claude-opus-5-5 | 23 | 0 | 0.0% | hard-blocked=3 low-severity=5 needs-decision=6 own-cycle=3 scope-declared=6 |
-| bkit-plan-generate | claude-opus-5-5 | 20 | 0 | 0.0% | own-cycle=1 scope-declared=19 |
-| migrate (orchestrator) | unknown | 13 | 0 | 0.0% | unspecified=13 |
-| build (orchestrator) | unknown | 12 | 0 | 0.0% | low-severity=12 |
+| bkit-utility-update-deferrals | claude-opus-5-5 | 42 | 1 | 2.4% | hard-blocked=3 low-severity=16 needs-decision=7 own-cycle=8 scope-declared=7 unjustified=1 |
+| build (orchestrator) | unknown | 163 | 0 | 0.0% | low-severity=162 needs-decision=1 |
+| bkit-plan-generate | claude-opus-5-5 | 26 | 0 | 0.0% | needs-decision=1 own-cycle=2 scope-declared=23 |
+| bkit-plan-update | claude-opus-5-5 | 14 | 0 | 0.0% | needs-decision=2 scope-declared=12 |
+| bkit-plan-update | gemini-4-carbon | 13 | 0 | 0.0% | own-cycle=7 scope-declared=6 |
+| bkit-plan-generate | unknown | 12 | 0 | 0.0% | own-cycle=2 scope-declared=10 |
+| bkit-plan-generate | gpt-6.1-sol | 11 | 0 | 0.0% | scope-declared=11 |
 | bkit-design-generate | deepseek/deepseek-v4.1-flash | 9 | 0 | 0.0% | scope-declared=9 |
-| utility (orchestrator) | unknown | 9 | 0 | 0.0% | hard-blocked=1 needs-decision=2 own-cycle=3 scope-declared=3 |
-| design (orchestrator) | claude-opus-4-8 | 4 | 0 | 0.0% | unspecified=4 |
-| bkit-plan-generate | deepseek-v4.1-flash | 3 | 0 | 0.0% | scope-declared=3 |
-| bkit-plan-update | claude-opus-5-5 | 3 | 0 | 0.0% | hard-blocked=1 needs-decision=1 scope-declared=1 |
+| bkit-utility-update-deferrals | gpt-6.1-sol | 8 | 0 | 0.0% | low-severity=8 |
 | bkit-plan-update | deepseek/deepseek-v4.1-flash | 3 | 0 | 0.0% | scope-declared=3 |
+| bkit-design-generate | claude-opus-5-5 | 2 | 0 | 0.0% | scope-declared=2 |
 | bkit-design-generate | moonshotai/kimi-k3 | 1 | 0 | 0.0% | scope-declared=1 |
-| bkit-design-generate | claude-opus-5-5 | 1 | 0 | 0.0% | hard-blocked=1 |
-| bkit-plan-generate | claude-opus-4-8 | 1 | 0 | 0.0% | unspecified=1 |
+| bkit-design-generate | gpt-6.1-sol | 1 | 0 | 0.0% | scope-declared=1 |
 | bkit-plan-generate | deepseek/deepseek-v4.1-flash | 1 | 0 | 0.0% | scope-declared=1 |
-| bkit-plan-review-apply | claude-opus-4-8 | 1 | 0 | 0.0% | unspecified=1 |
 | bkit-plan-update | deepseek-v4.1-flash | 1 | 0 | 0.0% | own-cycle=1 |
+| design (orchestrator) | claude-opus-4-8 | 1 | 0 | 0.0% | unspecified=1 |
+| migrate (orchestrator) | unknown | 1 | 0 | 0.0% | unspecified=1 |
 | ship (orchestrator) | unknown | 1 | 0 | 0.0% | needs-decision=1 |
diff --git a/.bkit/version b/.bkit/version
index 7b649605e..d692adac3 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -142,7 +142,7 @@
     ".codex/agents/bkit-ship-update-docs.toml": "0ea4eb99deb41c220845e1d35576c5a38a50b5a747b8b0685098be388e830d6d",
     ".codex/agents/bkit-utility-compress-markdown.toml": "f143e2e2f737d278b62efe295da946ee83c585808e8c92c8b4971d33d1580f42",
     ".codex/agents/bkit-utility-update-documentation.toml": "4ece627520b6ed25a8938ea46f6b55a1fc6207030c147650111908055e14a60f",
-    ".codex/hooks.json": "30b45abaee09ac88a77f2296fb31166e96f675a77edc605186f5b2b3fd9063b0",
+    ".codex/hooks.json": "32e80e8a255c20c1507d55f2731b900c5eff17e805a6eb70ebc7aedd965ec190",
     ".opencode/agents/bkit-utility-update-decisions.md": "44ef045c1744a042029ed1c79fe79205213628839feb89c1c1028fc8a8f074a7",
     ".opencode/agents/bkit-utility-update-deferrals.md": "ae30ed18fecd94d5ac2bed150e7e85cf709c419322035b4a0115dbdc1cec9d2e",
     ".opencode/agents/bkit-utility-update-failures.md": "c072bc8fa5e5685c0243baf74ac416624302b6a15d6660e96d568ed4f7402634",
@@ -207,8 +207,8 @@
     ".bkit/cloud.md": "945c4abe584a15aeca979d5e13b2ea5f8915c5198dc8dd9226b1d020118c4c7d",
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "9bb898a7c5a37b7c9856588a9b7e56521e4590fad83fdb3b95daa394be0addaf",
-    ".bkit/jsonl.md": "c4133f4ddce403c9b47daad216720882a674f63b36da514a4e6885af11b27009",
-    ".bkit/providers.md": "62f0a93b0b9ff7289acb653583529559855e666f02683ea19cc710a862babcc6",
+    ".bkit/jsonl.md": "d86b52251e04cd483bf3fd2bfef9c6e3b08978b28a8b2ee5c5e4b424046ae77b",
+    ".bkit/providers.md": "9c2f2a6dd4feebbf1befea847554d94bc7cf0762540bb37318f966a91ee11bc2",
     ".bkit/prompts.md": "50f193998512b8b71d053694228b33b0223d152aff87d3ad7fd586dd0a94d649",
     ".bkit/trackers.md": "e8101d0a97298b4af159736ae6e78ca33846c0f6951bd712e163302446b2bddf",
     ".bkit/workflows.md": "c4128b0d10fe36fedcda30421fbad7681ea0675f6c2e964f85ec64c20154e7a9",
@@ -248,8 +248,8 @@
     ".opencode/agents/bkit-build-plan-convert.md": "267bfcdff7ab537aab2416b3e91561b7ddbc0da693d5c55c4f4674edb36c731c",
     ".codex/agents/bkit-build-plan-convert.toml": "0ad0149072142072119b1f52945d38171e55915e4b546aa58e742e0197404764",
     ".bkit/authoring.md": "d20bac27ca1b9e14d1f08f29f376f1c8f08a0b8c8e9670c06d5ea86ebfd77829",
-    ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
-    ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
+    ".codex/hooks/bkit-rules.cjs": "30c08fc70a62a8ed897c3d61b891aad0116a7318cc6f1d045ea79d0e90811acc",
+    ".opencode/plugin/bkit-rules.js": "82927b93ccb93a697b135cd5bc181f33dec84a8745c08b8999a580eded51dee1",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
     ".bkit/cli.md": "ba09404cbfe0af467c1965fd6b52dcf058357e1bcfb5f6839852fe3f08aec85a",
     ".claude/agents/bkit-build-plan-tests.md": "5b38b3b61416499594b27d163c2b2b3e67304642907c1608bcc63b7191b4ea00",
diff --git a/.codex/hooks.json b/.codex/hooks.json
index a9052a775..9b5114bd5 100644
--- a/.codex/hooks.json
+++ b/.codex/hooks.json
@@ -1,5 +1,16 @@
 {
   "hooks": {
+    "SessionStart": [
+      {
+        "hooks": [
+          {
+            "type": "command",
+            "command": "test -f .codex/hooks/bkit-rules.cjs && node .codex/hooks/bkit-rules.cjs || true",
+            "statusMessage": "bkit rules"
+          }
+        ]
+      }
+    ],
     "PreToolUse": [
       {
         "matcher": "apply_patch",
diff --git a/.codex/hooks/bkit-rules.cjs b/.codex/hooks/bkit-rules.cjs
index 12685f4a6..ab8b16945 100644
--- a/.codex/hooks/bkit-rules.cjs
+++ b/.codex/hooks/bkit-rules.cjs
@@ -1,29 +1,31 @@
 #!/usr/bin/env node
-// bkit-rules.cjs — bkit rules-read advisory PreToolUse hook (Codex CLI).
+// bkit-rules.cjs — bkit rules-read advisory SessionStart + PreToolUse hook (Codex CLI).
 //
 // Codex's hook contract is the same family as Claude Code's — same stdin envelope
-// (`tool_name`, `tool_input`, `session_id`, `cwd`), same stdout shape
-// (`hookSpecificOutput` with `additionalContext`). bkit generates the advisory text and
-// its once-per-session helper into it at install (bkit's
-// `core/hooks/session-rules-advisory.js`), the same source as the opencode and
-// Antigravity hooks.
+// (`hook_event_name`, `source`, `tool_name`, `tool_input`, `session_id`, `cwd`), same stdout
+// shape (`hookSpecificOutput` with `additionalContext`). bkit generates the startup and
+// post-compaction advisory sentences and session helpers into it at install (bkit's
+// `core/hooks/session-rules-advisory.js`), the same source as the OpenCode and Antigravity
+// hooks.
 //
-// Codex has no session-start event, so the advisory rides the FIRST tool call instead:
-// the hook writes it as `additionalContext` once per session, and every later call writes
-// nothing. `additionalContext` is advisory only — no call is ever blocked.
+// `SessionStart` emits the startup advisory once per session and emits the post-compaction
+// re-read advisory whenever `source === "compact"`. `PreToolUse` stays wired as a fallback
+// so a session whose first event is a tool call still receives the startup advisory once.
+// `additionalContext` is advisory only — no call is ever blocked.
 //
-// REGISTRATION: `.codex/hooks.json`, two single-value `PreToolUse` groups — `apply_patch`
-// and `Bash`, the shape every shipped Codex matcher uses (alternation is not verified on
-// that host). Codex loads project-local hooks only once the project `.codex/` layer is
-// TRUSTED — until then this does not run. See .bkit/providers.md § GateGuard.
+// REGISTRATION: `.codex/hooks.json`, `SessionStart` plus two single-value `PreToolUse` groups
+// (`apply_patch` and `Bash`), the shape every shipped Codex matcher uses (alternation is not
+// verified on that host). Codex loads project-local hooks only once the project `.codex/`
+// layer is TRUSTED — until then this does not run. See .bkit/providers.md § Rules-read advisory.
 //
 // CONTRACT — do not regress:
 //   - ADVISORY ONLY: emits `additionalContext`, never a permission decision.
 //   - FAIL OPEN: one top-level catch swallows every error and exits 0.
-//   - ONCE PER SESSION: dedup is by `session_id`, state in the OS temp dir, GC'd after
-//     24h. Codex reports the parent's session_id inside a subagent and no agent id, so a
-//     subagent can miss an advisory its parent already consumed — the same limit
-//     GateGuard records. A payload carrying no session id falls back to one shared bucket.
+//   - ONCE PER SESSION + COMPACTION: startup dedup is by `session_id`, state in the OS temp
+//     dir, GC'd after 24h; `SessionStart` with `source === "compact"` emits the compact
+//     advisory on each compaction. Codex reports the parent's session_id inside a subagent
+//     and no agent id, so a subagent can miss a startup advisory its parent already consumed.
+//     A payload carrying no session id falls back to one shared bucket.
 //
 // OWNERSHIP: everything between the markers is bkit-managed and overwritten on every
 // `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.
@@ -38,16 +40,19 @@ const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
 
-// --- Rules-read advisory: the one first-tool-call nudge (bkit renders it from this one
-// source into every host hook whose host has no session-start event: opencode, Codex,
-// Antigravity). Advisory only: it names `.agents/rules.md` and no other file, never blocks
-// and never throws. Needs `fs`, `os` and `path` in scope; the host's own code above
-// declares them. Plain declarations only — no `export` and no `import`: renderParts copies
-// these bytes into each host template, so either would make the rendered CJS hook invalid.
+// --- Rules-read advisory: the startup and post-compaction `.agents/rules.md` nudges (bkit
+// renders them from this one source into Codex, Antigravity and OpenCode `bkit-rules.*`).
+// Advisory only: names `.agents/rules.md` and no other file, never blocks and never throws.
+// Needs `fs`, `os` and `path` in scope; the host's own code above declares them. Plain
+// declarations only — no `export` and no `import`: renderParts copies these bytes into each
+// host template, so either would make the rendered CJS hook invalid.
 
 const RULES_READ_ADVISORY =
   "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";
 
+const RULES_COMPACT_ADVISORY =
+  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.";
+
 /**
  * The OS-temp dir holding one state file per session the advisory already reached. Per
  * user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
@@ -60,6 +65,9 @@ function rulesAdvisoryStateDir() {
 /** State files this process could not write, standing in for them for the process's life. */
 const rulesAdvisedInProcess = new Set();
 
+/** Sessions with a re-armed post-compaction nudge when the temp dir cannot be written. */
+const rulesCompactPendingInProcess = new Set();
+
 /** One state file per session id; a payload with no id falls back to one shared bucket. */
 function rulesAdvisoryFile(sessionId) {
   const safe =
@@ -80,20 +88,68 @@ function rulesAdvisoryGc() {
 }
 
 /**
- * The advisory the first time `sessionId` is seen, null after. State lives in the OS temp
- * dir — never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error
- * returns the advisory instead of throwing, so the nudge is never lost to a bad state, and
- * the process remembers it, so a long-lived host (opencode) does not repeat it every call.
+ * Emit the post-compaction advisory immediately (Codex `SessionStart` `source === "compact"`)
+ * while marking `sessionId` startup-advised so a later `PreToolUse` does not emit startup text.
+ */
+function rulesCompactAdvice(sessionId) {
+  const file = rulesAdvisoryFile(sessionId);
+  rulesCompactPendingInProcess.delete(file);
+  rulesAdvisedInProcess.add(file);
+  try {
+    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
+    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    rulesAdvisoryGc();
+  } catch {
+    rulesAdvisedInProcess.add(file);
+  }
+  return RULES_COMPACT_ADVISORY;
+}
+
+/**
+ * Re-arm `sessionId` after a host compaction event (OpenCode 1.x `session.compacted` or 2.x
+ * `session.compaction.ended`) so the next deliverable `rulesReadAdviceOnce()` call returns
+ * `RULES_COMPACT_ADVISORY` once.
+ */
+function rearmRulesCompactAdvice(sessionId) {
+  const file = rulesAdvisoryFile(sessionId);
+  rulesAdvisedInProcess.add(file);
+  try {
+    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
+    fs.writeFileSync(file, JSON.stringify({ at: Date.now(), compactPending: true }), "utf-8");
+    rulesCompactPendingInProcess.delete(file);
+    rulesAdvisoryGc();
+  } catch {
+    rulesCompactPendingInProcess.add(file);
+  }
+}
+
+/**
+ * The startup advisory the first time `sessionId` is seen, `RULES_COMPACT_ADVISORY` once after
+ * `rearmRulesCompactAdvice(sessionId)`, and null otherwise. State lives in the OS temp dir —
+ * never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error falls back
+ * to in-process sets instead of throwing.
  */
 function rulesReadAdviceOnce(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
   try {
-    if (fs.existsSync(file)) return null;
+    if (fs.existsSync(file)) {
+      const pending =
+        rulesCompactPendingInProcess.delete(file) ||
+        fs.readFileSync(file, "utf-8").includes('"compactPending":true');
+      if (!pending) return null;
+      fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+      rulesAdvisoryGc();
+      return RULES_COMPACT_ADVISORY;
+    }
     fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
     fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
     rulesAdvisoryGc();
-    return RULES_READ_ADVISORY;
+    return rulesCompactPendingInProcess.delete(file) ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
   } catch {
+    if (rulesCompactPendingInProcess.delete(file)) {
+      rulesAdvisedInProcess.add(file);
+      return RULES_COMPACT_ADVISORY;
+    }
     if (rulesAdvisedInProcess.has(file)) return null;
     rulesAdvisedInProcess.add(file);
     return RULES_READ_ADVISORY;
@@ -109,8 +165,18 @@ function emit(payload) {
 try {
   const raw = fs.readFileSync(0, "utf-8");
   if (raw.trim()) {
-    const advisory = rulesReadAdviceOnce(JSON.parse(raw).session_id);
-    if (advisory) emit({ hookEventName: "PreToolUse", additionalContext: advisory });
+    const payload = JSON.parse(raw);
+    const eventName = payload?.hook_event_name || payload?.hookEventName;
+    if (eventName === "SessionStart") {
+      const advisory =
+        payload?.source === "compact"
+          ? rulesCompactAdvice(payload?.session_id)
+          : rulesReadAdviceOnce(payload?.session_id);
+      if (advisory) emit({ hookEventName: "SessionStart", additionalContext: advisory });
+    } else {
+      const advisory = rulesReadAdviceOnce(payload?.session_id);
+      if (advisory) emit({ hookEventName: "PreToolUse", additionalContext: advisory });
+    }
   }
 } catch {
   process.exitCode = 0; // fail open — never block, never error out
diff --git a/.opencode/plugin/bkit-rules.js b/.opencode/plugin/bkit-rules.js
index b4001d625..7f70899a8 100644
--- a/.opencode/plugin/bkit-rules.js
+++ b/.opencode/plugin/bkit-rules.js
@@ -1,24 +1,24 @@
 // bkit-rules.js — bkit rules-read advisory plugin for opencode.
 //
-// Fires on opencode's tool hooks. On the FIRST tool call of a session it appends the
-// rules-read advisory to the tool result, so the model is told to read `.agents/rules.md`
-// before any other action; every later call appends nothing.
+// Fires on opencode's tool and session-compaction hooks. On the FIRST deliverable tool call
+// of a session it appends the startup rules-read advisory to the tool result, and after each
+// session compaction (1.x `session.compacted`, 2.0 `session.compaction.ended`) it appends the
+// post-compaction re-read advisory to the next deliverable tool result once.
 //
 // CONTRACT — do not regress:
 //   - ADVISORY ONLY: appends the advisory to the tool RESULT in the after-execute hook —
 //     never blocks. stderr is NOT a model channel on 2.0's detached server.
 //   - FAIL OPEN: a top-level try/catch swallows every error; the plugin never throws.
-//   - ONCE PER SESSION: dedup is by sessionID, state in the OS temp dir, GC'd after 24h.
-//     A subagent runs in its own session, so it gets its own advisory; a payload carrying
-//     no session id falls back to one shared bucket. The token is spent only once the call
-//     is known to carry the advisory, so a call whose result never arrived leaves it for
-//     the next call instead of losing the nudge for the whole session.
-//   - NO SESSION-START EVENT: opencode has none, so the advisory rides the first tool
-//     call's result instead.
+//   - ONCE PER SESSION + COMPACTION: dedup is by sessionID, state in the OS temp dir, GC'd
+//     after 24h. A subagent runs in its own session, so it gets its own advisory; a payload
+//     carrying no session id falls back to one shared bucket. The token (startup or re-armed
+//     post-compaction) is spent only once the call is known to carry the advisory, so a call
+//     whose result never arrived leaves it for the next call instead of losing the nudge.
+//   - NO SESSION-START EVENT: opencode has none, so the advisory rides the first deliverable
+//     tool call's result instead.
 //
-// The advisory text and its once-per-session helper are generated at install from bkit's
-// `core/hooks/session-rules-advisory.js`, the same source as the Codex and Antigravity
-// hooks.
+// The advisory sentences and session helpers are generated at install from bkit's
+// `core/hooks/session-rules-advisory.js`, the same source as the Codex and Antigravity hooks.
 //
 // OWNERSHIP: everything between the markers below is bkit-managed and is overwritten on
 // every `bkit install` / `bkit upgrade`. It is a pure advisory only — no client calls, no
@@ -33,16 +33,19 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-// --- Rules-read advisory: the one first-tool-call nudge (bkit renders it from this one
-// source into every host hook whose host has no session-start event: opencode, Codex,
-// Antigravity). Advisory only: it names `.agents/rules.md` and no other file, never blocks
-// and never throws. Needs `fs`, `os` and `path` in scope; the host's own code above
-// declares them. Plain declarations only — no `export` and no `import`: renderParts copies
-// these bytes into each host template, so either would make the rendered CJS hook invalid.
+// --- Rules-read advisory: the startup and post-compaction `.agents/rules.md` nudges (bkit
+// renders them from this one source into Codex, Antigravity and OpenCode `bkit-rules.*`).
+// Advisory only: names `.agents/rules.md` and no other file, never blocks and never throws.
+// Needs `fs`, `os` and `path` in scope; the host's own code above declares them. Plain
+// declarations only — no `export` and no `import`: renderParts copies these bytes into each
+// host template, so either would make the rendered CJS hook invalid.
 
 const RULES_READ_ADVISORY =
   "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";
 
+const RULES_COMPACT_ADVISORY =
+  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.";
+
 /**
  * The OS-temp dir holding one state file per session the advisory already reached. Per
  * user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
@@ -55,6 +58,9 @@ function rulesAdvisoryStateDir() {
 /** State files this process could not write, standing in for them for the process's life. */
 const rulesAdvisedInProcess = new Set();
 
+/** Sessions with a re-armed post-compaction nudge when the temp dir cannot be written. */
+const rulesCompactPendingInProcess = new Set();
+
 /** One state file per session id; a payload with no id falls back to one shared bucket. */
 function rulesAdvisoryFile(sessionId) {
   const safe =
@@ -75,20 +81,68 @@ function rulesAdvisoryGc() {
 }
 
 /**
- * The advisory the first time `sessionId` is seen, null after. State lives in the OS temp
- * dir — never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error
- * returns the advisory instead of throwing, so the nudge is never lost to a bad state, and
- * the process remembers it, so a long-lived host (opencode) does not repeat it every call.
+ * Emit the post-compaction advisory immediately (Codex `SessionStart` `source === "compact"`)
+ * while marking `sessionId` startup-advised so a later `PreToolUse` does not emit startup text.
+ */
+function rulesCompactAdvice(sessionId) {
+  const file = rulesAdvisoryFile(sessionId);
+  rulesCompactPendingInProcess.delete(file);
+  rulesAdvisedInProcess.add(file);
+  try {
+    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
+    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    rulesAdvisoryGc();
+  } catch {
+    rulesAdvisedInProcess.add(file);
+  }
+  return RULES_COMPACT_ADVISORY;
+}
+
+/**
+ * Re-arm `sessionId` after a host compaction event (OpenCode 1.x `session.compacted` or 2.x
+ * `session.compaction.ended`) so the next deliverable `rulesReadAdviceOnce()` call returns
+ * `RULES_COMPACT_ADVISORY` once.
+ */
+function rearmRulesCompactAdvice(sessionId) {
+  const file = rulesAdvisoryFile(sessionId);
+  rulesAdvisedInProcess.add(file);
+  try {
+    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
+    fs.writeFileSync(file, JSON.stringify({ at: Date.now(), compactPending: true }), "utf-8");
+    rulesCompactPendingInProcess.delete(file);
+    rulesAdvisoryGc();
+  } catch {
+    rulesCompactPendingInProcess.add(file);
+  }
+}
+
+/**
+ * The startup advisory the first time `sessionId` is seen, `RULES_COMPACT_ADVISORY` once after
+ * `rearmRulesCompactAdvice(sessionId)`, and null otherwise. State lives in the OS temp dir —
+ * never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error falls back
+ * to in-process sets instead of throwing.
  */
 function rulesReadAdviceOnce(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
   try {
-    if (fs.existsSync(file)) return null;
+    if (fs.existsSync(file)) {
+      const pending =
+        rulesCompactPendingInProcess.delete(file) ||
+        fs.readFileSync(file, "utf-8").includes('"compactPending":true');
+      if (!pending) return null;
+      fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+      rulesAdvisoryGc();
+      return RULES_COMPACT_ADVISORY;
+    }
     fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
     fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
     rulesAdvisoryGc();
-    return RULES_READ_ADVISORY;
+    return rulesCompactPendingInProcess.delete(file) ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
   } catch {
+    if (rulesCompactPendingInProcess.delete(file)) {
+      rulesAdvisedInProcess.add(file);
+      return RULES_COMPACT_ADVISORY;
+    }
     if (rulesAdvisedInProcess.has(file)) return null;
     rulesAdvisedInProcess.add(file);
     return RULES_READ_ADVISORY;
@@ -99,9 +153,9 @@ function rulesReadAdviceOnce(sessionId) {
 
 // ---------------------------------------------------------------------------
 // Driver — the one export shape OpenCode 1.x and 2.0 both load (same as
-// `bkit-gateguard.js`): 2.0 calls `setup(ctx)` and registers `execute.after`; 1.18.29+
-// calls `server()` and uses `"tool.execute.after"`. Both call the shared
-// rulesReadAdviceOnce() above, so once-per-session behaviour is identical across the two.
+// `bkit-gateguard.js` and `bkit-readguard.js`): 2.0 calls `setup(ctx)` and registers
+// `execute.after` plus `ctx.event.subscribe("session.compaction.ended", ...)`; 1.18.29+
+// calls `server()` and uses `"tool.execute.after"` plus `event` (`session.compacted`).
 // The file deliberately imports NOTHING from `@opencode/plugin`: that package only exists
 // on 2.0, and importing it would break the module load on 1.x.
 // ---------------------------------------------------------------------------
@@ -109,7 +163,7 @@ function rulesReadAdviceOnce(sessionId) {
 /** OpenCode 1.x after hook: append the advisory to `output.output`, the result text. */
 async function bkitRulesAfterV1(hookInput, output) {
   try {
-    // Check the delivery shape BEFORE spending the session's one advisory: a call that
+    // Check the delivery shape BEFORE spending the session's advisory: a call that
     // cannot carry it must leave the token for the next call.
     if (!output || typeof output !== "object") return;
     const advisory = rulesReadAdviceOnce(hookInput?.sessionID);
@@ -121,10 +175,21 @@ async function bkitRulesAfterV1(hookInput, output) {
   }
 }
 
+/** OpenCode 1.x event hook: re-arm the post-compaction advisory when a session compacts. */
+async function bkitRulesEventV1({ event } = {}) {
+  try {
+    if (event?.type === "session.compacted") {
+      rearmRulesCompactAdvice(event.properties?.sessionID ?? event.sessionID);
+    }
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
 /** OpenCode 2.0 after hook: append the advisory to `event.result.content`. */
 async function bkitRulesAfterV2(event) {
   try {
-    // Check the delivery shape BEFORE spending the session's one advisory: a call that
+    // Check the delivery shape BEFORE spending the session's advisory: a call that
     // cannot carry it must leave the token for the next call.
     if (!event || event.status !== "completed" || !event.result) return;
     const advisory = rulesReadAdviceOnce(event?.sessionID);
@@ -140,9 +205,21 @@ const bkitRulesPlugin = {
   id: "bkit-rules",
   async setup(ctx) {
     await ctx.tool.hook("execute.after", bkitRulesAfterV2);
+    if (typeof ctx?.event?.subscribe === "function") {
+      await ctx.event.subscribe("session.compaction.ended", (ev) => {
+        try {
+          rearmRulesCompactAdvice(ev?.sessionID ?? ev?.properties?.sessionID);
+        } catch {
+          // fail-open: never let an advisory error reach the host
+        }
+      });
+    }
   },
   async server() {
-    return { "tool.execute.after": bkitRulesAfterV1 };
+    return {
+      "tool.execute.after": bkitRulesAfterV1,
+      event: bkitRulesEventV1,
+    };
   },
 };
 
diff --git a/dist/commands/analysis.js b/dist/commands/analysis.js
index f35d8f39c..dbf820059 100644
--- a/dist/commands/analysis.js
+++ b/dist/commands/analysis.js
@@ -273,7 +273,34 @@ export function computeDeferralDiscipline(rows) {
         b.total - a.total ||
         a.writer.localeCompare(b.writer));
 }
-export function computeRunFigures(outcomeRows, counterRows, complianceRows) {
+/** Sum post-compaction `.agents/rules.md` re-reads across outcome and optional chat rows. */
+export function computeCompactionRereads(outcomeRows, chatRows = []) {
+    let compactions = 0;
+    let rereads = 0;
+    for (const r of outcomeRows) {
+        compactions += r.compactions ?? r.context?.compactions ?? 0;
+        rereads += r.compactionRulesRereads ?? r.context?.compactionRulesRereads ?? 0;
+    }
+    for (const c of chatRows) {
+        const usage = c.usage;
+        if (usage !== null && typeof usage === "object") {
+            const total = usage["total"];
+            if (total !== null && typeof total === "object") {
+                const t = total;
+                if (typeof t["compactions"] === "number")
+                    compactions += t["compactions"];
+                if (typeof t["compactionRulesRereads"] === "number")
+                    rereads += t["compactionRulesRereads"];
+            }
+        }
+    }
+    return {
+        compactions,
+        rereads,
+        rate: compactions > 0 ? rereads / compactions : null,
+    };
+}
+export function computeRunFigures(outcomeRows, counterRows, complianceRows, chatRows = []) {
     return {
         outcomes: outcomeRows.length,
         compliance: complianceRows.length,
@@ -283,6 +310,7 @@ export function computeRunFigures(outcomeRows, counterRows, complianceRows) {
         versionCompliance: computeVersionCompliance(complianceRows),
         challengeGate: computeChallengeGate(outcomeRows),
         agentContext: computeAgentContext(outcomeRows),
+        compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
     };
 }
 function runFigureLines(label, f) {
@@ -314,6 +342,8 @@ function runFigureLines(label, f) {
             lines.push(`  v${v.version}: ${(v.passRate * 100).toFixed(1)}% pass (${v.totalRuns} runs)`);
         }
     }
+    const { compactions, rereads, rate } = f.compactionRereads;
+    lines.push(`[bkit-analysis] (${label}) Post-compaction rules re-reads: ${rereads}/${compactions} (${rate !== null ? `${(rate * 100).toFixed(1)}%` : "n/a"})`);
     return lines;
 }
 /**
@@ -329,6 +359,7 @@ export function runAnalysis(paths, skipKinds = new Set()) {
         outcome: [],
         counter: [],
         compliance: [],
+        chat: [],
     });
     const bySource = {
         workflow: grouped(),
@@ -346,14 +377,17 @@ export function runAnalysis(paths, skipKinds = new Set()) {
         else if (ev.kind === "compliance") {
             g.compliance.push(ev);
         }
+        else if (ev.kind === "chat") {
+            g.chat.push(ev);
+        }
         else if (ev.kind === "deferral") {
             deferralRows.push(ev);
         }
     }
     const counts = computeCounts(events);
     const runs = {
-        workflow: computeRunFigures(bySource.workflow.outcome, bySource.workflow.counter, bySource.workflow.compliance),
-        utility: computeRunFigures(bySource.utility.outcome, bySource.utility.counter, bySource.utility.compliance),
+        workflow: computeRunFigures(bySource.workflow.outcome, bySource.workflow.counter, bySource.workflow.compliance, bySource.workflow.chat),
+        utility: computeRunFigures(bySource.utility.outcome, bySource.utility.counter, bySource.utility.compliance, bySource.utility.chat),
     };
     const deferralDiscipline = computeDeferralDiscipline(deferralRows);
     const reportLines = [
diff --git a/dist/commands/stats.js b/dist/commands/stats.js
index 041687fa4..6f858aa4b 100644
--- a/dist/commands/stats.js
+++ b/dist/commands/stats.js
@@ -102,6 +102,14 @@ function runFigureSections(f, source) {
         out.push(`Cap: ${context.cap} tokens per agent. ${context.recorded} of ${context.outcomes} runs recorded context.`, "");
         out.push(...table(["Agent type", "Subagents", "Runs", "Peak (tokens)", "Runs over cap"], context.byAgent.map((a) => [a.agent, a.subagents, a.runs, a.peak, a.overCap])));
     }
+    const { compactionRereads } = f;
+    out.push("### Post-compaction rules re-reads", "");
+    if (compactionRereads.rate === null) {
+        out.push("No compactions recorded (0/0, n/a).", "");
+    }
+    else {
+        out.push(...table(["Compactions", "Rules re-reads", "Re-read rate"], [[compactionRereads.compactions, compactionRereads.rereads, pct(compactionRereads.rate)]]));
+    }
     if (complianceRates.length > 0) {
         out.push("### Compliance by rule", "");
         out.push(...table(["Rule", "Pass", "Fail", "n/a", "Pass rate"], complianceRates.map((r) => [r.rule, r.passCount, r.failCount, r.naCount, pct(r.passRate)])));
diff --git a/dist/install/write.js b/dist/install/write.js
index bfebda1e7..3dc10cf6a 100644
--- a/dist/install/write.js
+++ b/dist/install/write.js
@@ -705,6 +705,14 @@ export const RETIRED_DRIVER_HASHES = {
     ".codex/hooks/bkit-guardrails.cjs": [
         "ec25ae7605b88dcf63910914b42c1149cb36c9ba7deaaf0e0bec272fb331af19",
     ],
+    // 6.1.0-6.2.0: `PreToolUse`-only driver; misses `SessionStart` (`source: "compact"`) advice.
+    ".codex/hooks/bkit-rules.cjs": [
+        "bb7910c523cdcf2c0684a96c1ed2faf5b0bc840c8e0b0016e999a4a1f0784c18",
+    ],
+    // 6.1.0-6.2.0: startup-only driver; subscribes to neither 1.x `session.compacted` nor 2.x `session.compaction.ended`.
+    ".opencode/plugin/bkit-rules.js": [
+        "8eaea2dc56ebe2f651f793e9e7e56e57f51bacf70e9ba8930b604f6a97567466",
+    ],
 };
 const ANTIGRAVITY_DRIVER_FIX = {
     isStale: (driver) => driver.includes("hookSpecificOutput"),
@@ -728,6 +736,14 @@ const EDITED_DRIVER_FIXES = {
         isStale: (driver) => !driver.includes('"hold"'),
         fix: 'does not handle the `hold` verdict, so Codex runs the first call of every ask-tier command (`git reset`, `git stash`, `git push`) instead of blocking it once. When `bkitGuardrails()` returns `{ verdict: "hold", reason }`, emit `{ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: result.reason } }` as for `deny`, or delete the file and re-run `bkit install` to get bkit\'s driver.',
     },
+    ".codex/hooks/bkit-rules.cjs": {
+        isStale: (driver) => !driver.includes('"compact"') || !driver.includes('"SessionStart"'),
+        fix: 'does not handle `SessionStart` (`source === "compact"`), so Codex sessions miss the post-compaction `.agents/rules.md` re-read advisory. On `SessionStart`, emit `{ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: payload.source === "compact" ? rulesCompactAdvice(payload.session_id) : rulesReadAdviceOnce(payload.session_id) } }`, or delete the file and re-run `bkit install --codex` to get bkit\'s driver.',
+    },
+    ".opencode/plugin/bkit-rules.js": {
+        isStale: (driver) => !driver.includes('"session.compacted"') || !driver.includes('"session.compaction.ended"'),
+        fix: 'does not subscribe to OpenCode 1.x `session.compacted` and 2.x `session.compaction.ended`, so compacted OpenCode sessions miss the post-compaction `.agents/rules.md` re-read advisory. Call `rearmRulesCompactAdvice(sessionID)` from `server().event` (`event.type === "session.compacted"`) and `ctx.event?.subscribe("session.compaction.ended", …)` in `setup(ctx)`, or delete the file and re-run `bkit install --opencode=<provider>` to get bkit\'s driver.',
+    },
 };
 /** The text outside a file's single managed block, or null without exactly one block. */
 export function driverText(content, markerStyle) {
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index 2fccd86f0..dcd2e9bbc 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -532,12 +532,13 @@ function oldChat(r) {
                 turns: n === 1 ? numOr(a["turns"], null) : null,
                 contextPeak: p,
             })),
-            usage: {
+            usage: defined({
                 turns: numOr(a["turns"]),
                 tokens: oldTokens(a),
                 context: { peak: numOr(a["ctxPeakMax"], Math.max(0, ...peaks)) },
                 compactions: numOr(a["compactions"]),
-            },
+                compactionRulesRereads: a["compactionRulesRereads"],
+            }),
             mix: oldMix(a["mix"]),
         });
     }
@@ -608,12 +609,14 @@ function oldChat(r) {
                     : oldTokens(tokens),
                 context: { start: numOr(tokens["ctxStart"]), peak: numOr(tokens["ctxPeak"]) },
                 compactions: numOr(r["compactions"]),
+                ...defined({ compactionRulesRereads: r["compactionRulesRereads"] }),
             },
             main: defined({
                 turns: numOr(m["turns"]),
                 tokens: oldTokens(m),
                 context: { peak: numOr(m["ctxPeak"]) },
                 compactions: numOr(m["compactions"]),
+                compactionRulesRereads: m["compactionRulesRereads"],
                 mix: oldMix(m["mix"]),
             }),
             byModel,
@@ -853,6 +856,15 @@ export function totalsProblem(row) {
                 ...byAgent.map((a) => field(a, "usage", "compactions")),
             ])));
         }
+        if (isObj(total) &&
+            (total["compactionRulesRereads"] !== undefined ||
+                field(usage, "main", "compactionRulesRereads") !== undefined ||
+                byAgent.some((a) => field(a, "usage", "compactionRulesRereads") !== undefined))) {
+            checks.push(() => eq("usage.total.compactionRulesRereads", total["compactionRulesRereads"], sumOf([
+                field(usage, "main", "compactionRulesRereads"),
+                ...byAgent.map((a) => field(a, "usage", "compactionRulesRereads")),
+            ])));
+        }
         const peak = field(total, "context", "peak");
         if (typeof peak === "number") {
             const peaks = [
@@ -898,6 +910,25 @@ export function totalsProblem(row) {
 // ---------------------------------------------------------------------------
 // Validate — reject malformed + unknown kind before write
 // ---------------------------------------------------------------------------
+function isNonNegInt(v) {
+    return typeof v === "number" && Number.isInteger(v) && v >= 0;
+}
+function compactionBoundsProblem(label, obj) {
+    const comp = obj["compactions"];
+    const rereads = obj["compactionRulesRereads"];
+    if (comp !== undefined && !isNonNegInt(comp)) {
+        return `${label}.compactions must be a non-negative integer`;
+    }
+    if (rereads === undefined)
+        return undefined;
+    if (!isNonNegInt(rereads)) {
+        return `${label}.compactionRulesRereads must be a non-negative integer`;
+    }
+    if (comp !== undefined && rereads > comp) {
+        return `${label}.compactionRulesRereads (${rereads}) cannot exceed ${label}.compactions (${comp})`;
+    }
+    return undefined;
+}
 export function validate(event) {
     if (!event || typeof event !== "object") {
         return { ok: false, reason: "event must be an object" };
@@ -1158,7 +1189,13 @@ export function validate(event) {
                     };
                 }
             }
+            const ctxCompProblem = compactionBoundsProblem("outcome.context", context);
+            if (ctxCompProblem !== undefined)
+                return { ok: false, reason: ctxCompProblem };
         }
+        const outcomeCompProblem = compactionBoundsProblem("outcome", e);
+        if (outcomeCompProblem !== undefined)
+            return { ok: false, reason: outcomeCompProblem };
         const cov = field(e["ship"], "coverage");
         if (cov !== undefined) {
             if (!isObj(cov))
@@ -1194,6 +1231,28 @@ export function validate(event) {
                 reason: "chat row needs run.parentShas and issue.all arrays (the join keys)",
             };
         }
+        const chatUsage = e["usage"];
+        if (isObj(chatUsage)) {
+            for (const part of ["total", "main"]) {
+                const block = chatUsage[part];
+                if (isObj(block)) {
+                    const prob = compactionBoundsProblem(`usage.${part}`, block);
+                    if (prob !== undefined)
+                        return { ok: false, reason: prob };
+                }
+            }
+        }
+        const chatByAgent = field(e, "agents", "byAgent");
+        if (isObj(chatByAgent)) {
+            for (const [name, a] of Object.entries(chatByAgent)) {
+                const agentUsage = field(a, "usage");
+                if (isObj(agentUsage)) {
+                    const prob = compactionBoundsProblem(`agents.byAgent.${name}.usage`, agentUsage);
+                    if (prob !== undefined)
+                        return { ok: false, reason: prob };
+                }
+            }
+        }
     }
     if (kind === "run") {
         if (!e["key"] || typeof e["key"] !== "string") {
diff --git a/dist/render/trackers.js b/dist/render/trackers.js
index f35672256..74d532590 100644
--- a/dist/render/trackers.js
+++ b/dist/render/trackers.js
@@ -143,6 +143,17 @@ export function substituteWorkflow(workflowContent, tracker) {
     }
     return { output, pairs, conditionals, orphans: findOrphanMarkers(output) };
 }
+/** Maximum character length of a rendered workflow header before its first `## ` section. */
+export const WORKFLOW_HEADER_CHAR_CEILING = 20_000;
+/**
+ * Extract the rendered workflow header (Role, Scope, Protocol, Contract/Resume and Rules):
+ * strip optional leading YAML frontmatter, then slice up to the first `\n## ` heading.
+ */
+export function renderedWorkflowHeader(rendered) {
+    const body = rendered.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
+    const idx = body.indexOf("\n## ");
+    return idx === -1 ? body : body.slice(0, idx);
+}
 /**
  * Find tracker markers that didn't participate in a successful resolution — a
  * block outside a complete group, a group lacking the chosen tracker, or an unbalanced
diff --git a/docs/migrations.md b/docs/migrations.md
index 601f019cd..db17503df 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -22,6 +22,7 @@
 | Moved `bkit-*` hook entries pruned across events | `.bkit/core/engine/install/write.ts` (`pruneMovedBkitHooks`, called by `mergeManagedJson` and `writeTier2JsonContained`) | A `bkit-*` hook command in `hooks.<event>` of a managed hooks file (such as `bkit-rules.cjs` under `PreToolUse` in `.agents/plugins/bkit/hooks.json`) when `template.hooks` places that `bkit-*` file under another event (`SessionStart`) and no longer under `<event>` → stripped before `deepContains` and during `mergeManagedJson`, dropping emptied groups while keeping consumer hooks in the same or sibling groups. Dry run records the same update. | 6.1.0-6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired Claude Code guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.claude/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 5.0.0-6.1.x driver, which emits only `additionalContext` and so drops the managed block's `{ verdict: "deny", reason }` → whole file replaced with the current template (`permissionDecision: "deny"` driver). An edited driver is kept; when it has no `permissionDecision:` key, install / upgrade prints the deny emit to add. | 5.0.0-6.1.x | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/claude-6.1.1/`) |
 | Retired Codex guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.codex/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 6.2.0 driver, which turns every non-deny verdict into advisory context and so would run a `hold` verdict (the first call of an ask-tier command) → whole file replaced with the current template (`deny` and `hold` both emit `permissionDecision: "deny"`). An edited driver is kept; when it has no `"hold"` handling, install / upgrade prints the emit to add. | 6.2.0 | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/codex-6.2.0/`) |
+| Retired Codex and OpenCode rules drivers | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.codex/hooks/bkit-rules.cjs` (`bb7910c5…`) and `.opencode/plugin/bkit-rules.js` (`8eaea2dc…`) whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the `6.1.0-6.2.0` startup-only driver → whole file replaced with the current template (Codex `SessionStart` `source: "compact"` driver; OpenCode 1.x `session.compacted` and 2.x `session.compaction.ended` re-arming driver). Dry run records the same write. An edited stale driver is kept; install / upgrade prints the manual wiring fix, and an updated custom driver stays silent. | 6.1.0-6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Lite workflows retired | `.bkit/core/engine/install/modules/core.ts` (`migrateRetiredLite`, called by `runBkitDocs`); `.bkit/core/engine/commands/install/uninstall.ts` (`CORE_TEMPLATE_DOCTRINE`) | Managed block stripped from `.bkit/lite.md` and `.agents/shortcuts.md`; consumer lines below `<!-- bkit:end -->` (minus the seeded `## Project Lite Workflows` / `## Project Shortcuts` headings) merge into `.bkit/lite.md` under the first line `<!-- bkit:retired-lite-stub -->`; the file is deleted when no lines remain; `.agents/shortcuts.md` deleted. A file with the sentinel and no managed block is the retired stub: silent, no write. No single managed block and no sentinel → left in place; install / upgrade prints the fix. Uninstall strips `.agents/shortcuts.md` like any managed doc and never touches the stub. | 5.1.0-6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Network allowlist moved to `.bkit/allowlist.json` | `.bkit/core/engine/install/network-allowlist.ts` (`writeNetworkAllowlist`, called by `runCoreModule` and `renderManagedOutputs`) | `.cursor/allowlist.json` whose path `.bkit/version` `canonicalHashes` records → deleted, because bkit owned the whole file and `.bkit/allowlist.json` replaces it. The hash prunes on the same run. An unrecorded file is left alone. | up to 5.2.4 | `.bkit/core/engine/install/network-allowlist.test.ts`; `.bkit/core/engine/install/modules/index.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired dev lock deleted | `.bkit/core/engine/install/modules/core.ts` (`migrateRetiredDevLock`, called by `runBkitDocs`) | `.bkit/.dev.lock` (a file; the repo-wide dev lock nothing reads any more) → deleted. A directory at that path is left alone. | up to 5.3.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
diff --git a/docs/observability.md b/docs/observability.md
index 9fe2672d5..89e3d9722 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -359,7 +359,7 @@ pnpm harvest --rescan    # after a change to how the scan counts: re-read every
 - `--rescan` reads every chat again and appends a row only when it comes out different. A chat the host has already deleted keeps its last row.
 - Workflow named only in the host's summary → `issue.source: "summary"`: issue kept, not a workflow run.
 - Codex's guardian (the reviewer that checks the agent's actions) runs as subagents named `codex-guardian`: their tokens count, but the workflow-or-workbench split leaves them out.
-- Tokens by type, never dollars: `input` (fresh), `cacheWrite`, `cacheRead`; `read` = sum. `usage` per model, main chat and total; per agent type under `agents.byAgent`. Claude logs subagent `output` ~12x low → `outputEst` (chars / 4). Per agent: peak context and context at the 10th call per instance, compactions, tool mix (`read`, `edit`, `grep`, `shellRead`, `shellList`, `tests`, `serena`), plan-file reads (whole file vs a line range). Fields say `context`; `schema: 2` rows' `ctx` / `ctxPeak` are renamed on read.
+- Tokens by type, never dollars: `input` (fresh), `cacheWrite`, `cacheRead`; `read` = sum. `usage` per model, main chat and total; per agent type under `agents.byAgent`. Claude logs subagent `output` ~12x low → `outputEst` (chars / 4). Per agent: peak context and context at the 10th call per instance, compactions and post-compaction `.agents/rules.md` re-reads (`compactionRulesRereads`, at most one read per compaction before the next compaction, summed into `usage.total.compactionRulesRereads`), tool mix (`read`, `edit`, `grep`, `shellRead`, `shellList`, `tests`, `serena`), plan-file reads (whole file vs a line range). `bkit stats` also aggregates `compactions` and `compactionRulesRereads` when recorded on `outcome` rows. Fields say `context`; `schema: 2` rows' `ctx` / `ctxPeak` are renamed on read.
 - Per run: a chat's tokens split by run (`usage.byRun`, main chat vs subagents). A chat belongs to a run when the run's `session` status rows name it, or same repo, issue and overlapping time; each model call goes to the run whose first-to-last status row window holds it. The run row sums them (`usage`); `null` when a chat lacks call times (Antigravity, Cursor).
 - Row shape: `.bkit/jsonl.md` § Generic Fields, § Shared Blocks, § Per-Kind Fields — every total computed from its parts at write and checked; a row that fails is not written (`[bkit-telemetry] … not written: <reason>` on stderr).
 - `run` rows: one per run in `docs/plans/<YYYYMM>/logs/<FID>/status.jsonl`, main checkout and `.worktrees/*` (largest copy wins); new row when the log grows, its counted chats change or it settles. Fields → `.bkit/jsonl.md` § Per-Kind Fields.
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index a4f74d9ae..8383e6c78 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -56,23 +56,25 @@
  *   issue    id, all, mentioned, source (`command` | `summary` | `mention` | `none`)
  *   run      parentShas (printed by `bkit workflows close` in the chat)
  *   effort   turns per effort level
- *   usage    total {turns, tokens, context {start, peak}, compactions}, main {turns, tokens,
- *            context {peak}, compactions, mix}, byModel {<model>: {turns, tokens}}, byRun
- *            {<run key>: {main {turns, tokens}, agents {turns, tokens}}}. context = what one model
- *            call sent: input + cacheWrite + cacheRead. byRun = the chat's calls split by run, each
- *            call counted for the run whose window (its first to its last status row) holds the
- *            call's time, the later-started run when two do; the chat worked on a run its
- *            `session` rows name, or one of its repo and issue it overlaps. `{}` = no run; null =
- *            the host records no call times. tokens =
- *            {input (sent without the cache), cacheWrite (sent and stored in the cache),
- *            cacheRead (from the cache), output, outputEst (characters written / 4), read (all
- *            three sent types)}. mix = calls by what they did: read, edit, grep, shellRead,
+ *   usage    total {turns, tokens, context {start, peak}, compactions, compactionRulesRereads},
+ *            main {turns, tokens, context {peak}, compactions, compactionRulesRereads, mix},
+ *            byModel {<model>: {turns, tokens}}, byRun {<run key>: {main {turns, tokens}, agents
+ *            {turns, tokens}}}. context = what one model call sent: input + cacheWrite + cacheRead.
+ *            compactionRulesRereads = compactions followed by a `.agents/rules.md` read before the
+ *            next compaction. byRun = the chat's calls split by run, each call counted for the run
+ *            whose window (its first to its last status row) holds the call's time, the
+ *            later-started run when two do; the chat worked on a run its `session` rows name, or
+ *            one of its repo and issue it overlaps. `{}` = no run; null = the host records no call
+ *            times. tokens = {input (sent without the cache), cacheWrite (sent and stored in the
+ *            cache), cacheRead (from the cache), output, outputEst (characters written / 4), read
+ *            (all three sent types)}. mix = calls by what they did: read, edit, grep, shellRead,
  *            shellList, tests, serena.
  *   agents   total {n, errors}, byAgent {<agent type>: {n, errors, instances [{turns,
- *            contextPeak, contextAt10}], usage {turns, tokens, context {peak}, compactions}, mix,
- *            planReads {full, partial}}}. contextAt10 = the 10th call's context, null under 10
- *            calls. planReads = reads of `docs/plans/<YYYYMM>/<fid>-plan.md`: full = a read of the
- *            whole file or `cat`, partial = a read with a line range or `sed` / `head` / `tail`.
+ *            contextPeak, contextAt10}], usage {turns, tokens, context {peak}, compactions,
+ *            compactionRulesRereads}, mix, planReads {full, partial}}}. contextAt10 = the 10th
+ *            call's context, null under 10 calls. planReads = reads of
+ *            `docs/plans/<YYYYMM>/<fid>-plan.md`: full = a read of the whole file or `cat`,
+ *            partial = a read with a line range or `sed` / `head` / `tail`.
  *   tools    total {calls, errors}, byTool {<tool>: {calls, errors, byCategory?}}, filesRead.
  *            byCategory = the tool's shell commands by kind (git, grep / rg, test runner, ...).
  *   scan     files, bytes, settled, tokensRecorded (false: the host records no token counts)
@@ -427,6 +429,7 @@ export function bashClass(cmd) {
 /** A plan file: `docs/plans/<YYYYMM>/<fid>-plan.md` or an old split plan's `-plan-<n>.md`; never a run log. */
 export const PLAN_FILE = /(?:^|\/)docs\/plans\/\d{6}\/[^/\s"']+-plan(?:-\d+)?\.md$/;
 const PLAN_IN_SHELL = /(?:^|[\s"'=/])docs\/plans\/\d{6}\/[^/\s"']+-plan(?:-\d+)?\.md(?=$|[\s"';|&)])/;
+const RULES_MD_REF = /(?:^|[\\/\s"'=])\.agents[\\/]rules\.md(?=$|[\s"';|&)])/;
 
 /**
  * Plan-file reads in one shell command, one entry per command part that reads a plan: `full`
@@ -521,6 +524,8 @@ export class Tally {
     this.parentShas = new Set();
     this.userPrompts = 0;
     this.compactions = 0;
+    this.compactionRulesRereads = 0;
+    this.pendingCompactionRulesReread = false;
     this.chars = 0;
     this.start = null;
     this.end = null;
@@ -598,6 +603,14 @@ export class Tally {
       this.filesRead.add(readPath);
       if (PLAN_FILE.test(readPath)) this.planReads[partial ? "partial" : "full"]++;
     }
+    if (
+      this.pendingCompactionRulesReread &&
+      ((typeof readPath === "string" && RULES_MD_REF.test(readPath)) ||
+        (typeof shell === "string" && RULES_MD_REF.test(shell)))
+    ) {
+      this.compactionRulesRereads++;
+      this.pendingCompactionRulesReread = false;
+    }
   }
 
   /** The result of tool call `useId`. `output` is only searched for a close step's `parentSha`. */
@@ -654,6 +667,7 @@ export class Tally {
 
   compaction() {
     this.compactions++;
+    this.pendingCompactionRulesReread = true;
   }
 
   /**
@@ -699,6 +713,7 @@ export class Tally {
       turns: this.msgs.size,
       userPrompts: this.userPrompts,
       compactions: this.compactions,
+      compactionRulesRereads: this.compactionRulesRereads,
       tokens: {
         input: sum("input"),
         cacheWrite: sum("cacheWrite"),
@@ -962,7 +977,13 @@ export function chatRow(platform, sessionId, main, subs, repo, history, source,
       n: 0,
       errors: 0,
       instances: [],
-      usage: { turns: 0, tokens: blankTokens(), context: { peak: 0 }, compactions: 0 },
+      usage: {
+        turns: 0,
+        tokens: blankTokens(),
+        context: { peak: 0 },
+        compactions: 0,
+        compactionRulesRereads: 0,
+      },
       mix: {},
       planReads: { full: 0, partial: 0 },
     });
@@ -977,6 +998,7 @@ export function chatRow(platform, sessionId, main, subs, repo, history, source,
     a.usage.turns += c.turns;
     addTokens(a.usage.tokens, c.tokens);
     a.usage.compactions += c.compactions;
+    a.usage.compactionRulesRereads += c.compactionRulesRereads ?? 0;
     for (const [k, v] of Object.entries(toolMix(c))) bump(a.mix, k, v);
   }
   for (const a of Object.values(byAgent)) {
@@ -1024,6 +1046,7 @@ export function chatRow(platform, sessionId, main, subs, repo, history, source,
     tokens: addTokens(blankTokens(), main.tokens),
     context: { peak: main.tokens.contextPeak },
     compactions: main.compactions,
+    compactionRulesRereads: main.compactionRulesRereads ?? 0,
     mix: toolMix(main),
   };
   const timed = Number.isFinite(start) && Number.isFinite(end) && end >= start;
@@ -1083,6 +1106,9 @@ export function chatRow(platform, sessionId, main, subs, repo, history, source,
           ),
         },
         compactions: main_.compactions + sumOf(agentList.map((a) => a.usage.compactions)),
+        compactionRulesRereads:
+          main_.compactionRulesRereads +
+          sumOf(agentList.map((a) => a.usage.compactionRulesRereads)),
       },
       main: main_,
       byModel,
@@ -1982,12 +2008,13 @@ function normalizeChat(r) {
         turns: (a.n ?? 1) === 1 ? (a.turns ?? null) : null,
         contextPeak: p,
       })),
-      usage: {
+      usage: defined({
         turns: a.turns ?? 0,
         tokens: oldTokens(a),
         context: { peak: a.ctxPeakMax ?? Math.max(0, ...peaks) },
         compactions: a.compactions ?? 0,
-      },
+        compactionRulesRereads: a.compactionRulesRereads,
+      }),
       mix: oldMix(a.mix),
     });
   }
@@ -2052,12 +2079,16 @@ function normalizeChat(r) {
           : oldTokens(r.tokens),
         context: { start: r.tokens?.ctxStart ?? 0, peak: r.tokens?.ctxPeak ?? 0 },
         compactions: r.compactions ?? 0,
+        ...(r.compactionRulesRereads !== undefined
+          ? { compactionRulesRereads: r.compactionRulesRereads }
+          : {}),
       },
       main: defined({
         turns: m.turns ?? 0,
         tokens: oldTokens(m),
         context: { peak: m.ctxPeak ?? 0 },
         compactions: m.compactions ?? 0,
+        compactionRulesRereads: m.compactionRulesRereads,
         mix: oldMix(m.mix),
       }),
       byModel,
@@ -2358,6 +2389,18 @@ export function validateTotals(row) {
         u.total.compactions,
         u.main.compactions + sumOf(agents.map(([, a]) => a.usage?.compactions)),
       );
+      if (
+        u.total.compactionRulesRereads !== undefined ||
+        u.main.compactionRulesRereads !== undefined ||
+        agents.some(([, a]) => a.usage?.compactionRulesRereads !== undefined)
+      ) {
+        same(
+          "usage.total.compactionRulesRereads",
+          u.total.compactionRulesRereads,
+          (u.main.compactionRulesRereads ?? 0) +
+            sumOf(agents.map(([, a]) => a.usage?.compactionRulesRereads)),
+        );
+      }
       if (u.main.context)
         same(
           "usage.total.context.peak",
diff --git a/scripts/harvest/bkit-harvest.test.mjs b/scripts/harvest/bkit-harvest.test.mjs
index f557fd5ea..06ae4ddaf 100644
--- a/scripts/harvest/bkit-harvest.test.mjs
+++ b/scripts/harvest/bkit-harvest.test.mjs
@@ -3392,5 +3392,72 @@ function fingerprintNone(n) {
   return issueFp("none", n);
 }
 
+await test("counts post-compaction .agents/rules.md re-reads beside compactions", () => {
+  const mainTally = new Tally();
+  mainTally.at(T0);
+  mainTally.turn("m1", {
+    model: "claude-opus-5-5",
+    effort: "high",
+    usage: { input: 100, cacheWrite: 0, cacheRead: 0, output: 20 },
+    at: T0,
+  });
+  // Initial pre-compaction read does not count as a post-compaction re-read.
+  mainTally.toolUse("u1", "Read", { readPath: "/repo/.agents/rules.md" });
+
+  // First compaction followed by two reads before the next compaction counts once.
+  mainTally.compaction();
+  mainTally.toolUse("u2", "Read", { readPath: "/repo/.agents/rules.md" });
+  mainTally.toolUse("u3", "Bash", { shell: "cat .agents/rules.md" });
+
+  // Second compaction with no `.agents/rules.md` read leaves re-reads at 1.
+  mainTally.compaction();
+  mainTally.toolUse("u4", "Read", { readPath: "/repo/src/index.ts" });
+  mainTally.at(T0 + 60_000);
+
+  const mainCounts = mainTally.done();
+  assert.equal(mainCounts.compactions, 2);
+  assert.equal(mainCounts.compactionRulesRereads, 1);
+
+  const subTally = new Tally();
+  subTally.at(T0 + 10_000);
+  subTally.turn("s1", {
+    model: "claude-sonnet-5",
+    effort: "medium",
+    usage: { input: 50, cacheWrite: 0, cacheRead: 0, output: 10 },
+    at: T0 + 10_000,
+  });
+  subTally.compaction();
+  subTally.toolUse("su1", "Bash", { shell: "sed -n '1,120p' .agents/rules.md" });
+  subTally.at(T0 + 20_000);
+
+  const subCounts = subTally.done();
+  assert.equal(subCounts.compactions, 1);
+  assert.equal(subCounts.compactionRulesRereads, 1);
+
+  const row = chatRow(
+    "claude-code",
+    "s-compact-reread",
+    mainCounts,
+    [{ agentType: "bkit-build-code", counts: subCounts }],
+    { slug: "acme/widget", root: null },
+    [],
+    { files: 1, bytes: 100, settled: true },
+  );
+
+  assert.equal(row.usage.main.compactions, 2);
+  assert.equal(row.usage.main.compactionRulesRereads, 1);
+  assert.equal(row.agents.byAgent["bkit-build-code"].usage.compactions, 1);
+  assert.equal(row.agents.byAgent["bkit-build-code"].usage.compactionRulesRereads, 1);
+  assert.equal(row.usage.total.compactions, 3);
+  assert.equal(row.usage.total.compactionRulesRereads, 2);
+  assert.deepEqual(validateTotals(row), { ok: true });
+
+  const bad = structuredClone(row);
+  bad.usage.total.compactionRulesRereads = 3;
+  const badCheck = validateTotals(bad);
+  assert.equal(badCheck.ok, false);
+  assert.match(badCheck.reason, /usage\.total\.compactionRulesRereads/);
+});
+
 fs.rmSync(tmp, { recursive: true, force: true });
 endRoot();
