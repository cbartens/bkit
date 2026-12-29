diff --git a/.agents/plugins/bkit/hooks/bkit-rules.cjs b/.agents/plugins/bkit/hooks/bkit-rules.cjs
index 20170b7bf..0e56beca6 100644
--- a/.agents/plugins/bkit/hooks/bkit-rules.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-rules.cjs
@@ -40,12 +40,15 @@ const os = require("node:os");
 const path = require("node:path");
 const crypto = require("node:crypto");
 
+const RULES_HOST = "antigravity";
+
 // --- Rules-read advisory: the startup and post-compaction `.agents/rules.md` nudges (bkit
 // renders them from this one source into Codex, Antigravity and OpenCode `bkit-rules.*`).
 // Advisory only: names `.agents/rules.md` and no other file, never blocks and never throws.
-// Needs `fs`, `os` and `path` in scope; the host's own code above declares them. Plain
-// declarations only — no `export` and no `import`: renderParts copies these bytes into each
-// host template, so either would make the rendered CJS hook invalid.
+// Needs `fs`, `os`, `path` and `RULES_HOST` (the host name the state file records) in scope;
+// the host's own managed block above declares them. Plain declarations only — no `export` and
+// no `import`: renderParts copies these bytes into each host template, so either would make the
+// rendered CJS hook invalid.
 
 const RULES_READ_ADVISORY =
   "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";
@@ -152,6 +155,21 @@ function writeRulesStateFile(file, payload) {
   }
 }
 
+/**
+ * The host to record: `host` when named, else the `RULES_HOST` constant the host file's managed
+ * block declares, else null.
+ */
+function rulesHostName(host) {
+  if (typeof host === "string" && host !== "") return host;
+  return typeof RULES_HOST === "string" && RULES_HOST !== "" ? RULES_HOST : null;
+}
+
+/** A state file's body: `extra`, plus the host that wrote it when `rulesHostName` finds one. */
+function rulesStateBody(extra, host) {
+  const named = rulesHostName(host);
+  return named === null ? extra : { ...extra, host: named };
+}
+
 /** Opportunistic TTL: drops regular state files older than 24h inside a trusted state dir. */
 function rulesAdvisoryGc() {
   try {
@@ -173,14 +191,15 @@ function rulesAdvisoryGc() {
 /**
  * Emit the post-compaction advisory immediately (Codex `SessionStart` `source === "compact"`)
  * while marking `sessionId` startup-advised so a later `PreToolUse` does not emit startup text.
+ * `host` names the host in the state file, as `rulesReadAdviceOnce` does.
  */
-function rulesCompactAdvice(sessionId) {
+function rulesCompactAdvice(sessionId, host) {
   const file = rulesAdvisoryFile(sessionId);
   rulesCompactPendingInProcess.delete(file);
   rulesCompactConsumedInProcess.add(file);
   rulesAdvisedInProcess.add(file);
   try {
-    writeRulesStateFile(file, { at: Date.now() });
+    writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
     rulesCompactConsumedInProcess.delete(file);
     rulesAdvisoryGc();
   } catch {
@@ -211,9 +230,11 @@ function rearmRulesCompactAdvice(sessionId) {
  * The startup advisory the first time `sessionId` is seen, `RULES_COMPACT_ADVISORY` once after
  * `rearmRulesCompactAdvice(sessionId)`, and null otherwise. State lives in the OS temp dir —
  * never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error falls back
- * to in-process sets instead of throwing.
+ * to in-process sets instead of throwing. `host` (`claude-code`, `codex`, `cursor`, `opencode`
+ * or `antigravity`, default `RULES_HOST`) is written into the session's state file, so
+ * `bkit workflows start` in that chat can confirm which host it runs in.
  */
-function rulesReadAdviceOnce(sessionId) {
+function rulesReadAdviceOnce(sessionId, host) {
   const file = rulesAdvisoryFile(sessionId);
   let pendingCompact = rulesCompactPendingInProcess.has(file);
   try {
@@ -223,14 +244,19 @@ function rulesReadAdviceOnce(sessionId) {
       const onDiskPending =
         !rulesCompactConsumedInProcess.has(file) && raw.includes('"compactPending":true');
       pendingCompact = pendingCompact || onDiskPending;
-      if (!pendingCompact) return null;
-      writeRulesStateFile(file, { at: Date.now() });
+      if (!pendingCompact) {
+        const named = rulesHostName(host);
+        if (named !== null && !raw.includes(`"host":${JSON.stringify(named)}`))
+          writeRulesStateFile(file, rulesStateBody(JSON.parse(raw), host));
+        return null;
+      }
+      writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
       rulesCompactPendingInProcess.delete(file);
       rulesCompactConsumedInProcess.delete(file);
       rulesAdvisoryGc();
       return RULES_COMPACT_ADVISORY;
     }
-    writeRulesStateFile(file, { at: Date.now() });
+    writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
     rulesAdvisedInProcess.add(file);
     rulesCompactConsumedInProcess.delete(file);
     const rearmed = rulesCompactPendingInProcess.delete(file);
@@ -589,7 +615,7 @@ function bkitAntigravityRules(payload) {
   if (!payload || typeof payload !== "object") return null;
   if (payload.hookEventName === "SessionStart" || !payload.toolCall) {
     const sessionId = payload.conversationId ?? payload.session_id;
-    const advisory = rulesReadAdviceOnce(sessionId);
+    const advisory = rulesReadAdviceOnce(sessionId, "antigravity");
     if (!advisory) return {};
     return {
       injectSteps: [
@@ -602,7 +628,7 @@ function bkitAntigravityRules(payload) {
     };
   }
   const p = fromAntigravityPayload(payload);
-  const advisory = rulesReadAdviceOnce(p.session_id);
+  const advisory = rulesReadAdviceOnce(p.session_id, "antigravity");
   return advisory
     ? adviseOnce("rules", p.session_id, agCallSignature(p.tool_name, p.tool_input), advisory)
     : { decision: "allow" };
diff --git a/.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs b/.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs
index 9ac3ac367..0fffe7c46 100644
--- a/.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs
+++ b/.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs
@@ -40,6 +40,8 @@ const os = require("node:os");
 const path = require("node:path");
 const crypto = require("node:crypto");
 
+const RULES_HOST = "antigravity";
+
 // {{BKIT_PART session-rules-advisory.js}}
 
 // {{BKIT_PART antigravity-hook.js}}
@@ -50,7 +52,7 @@ function bkitAntigravityRules(payload) {
   if (!payload || typeof payload !== "object") return null;
   if (payload.hookEventName === "SessionStart" || !payload.toolCall) {
     const sessionId = payload.conversationId ?? payload.session_id;
-    const advisory = rulesReadAdviceOnce(sessionId);
+    const advisory = rulesReadAdviceOnce(sessionId, "antigravity");
     if (!advisory) return {};
     return {
       injectSteps: [
@@ -63,7 +65,7 @@ function bkitAntigravityRules(payload) {
     };
   }
   const p = fromAntigravityPayload(payload);
-  const advisory = rulesReadAdviceOnce(p.session_id);
+  const advisory = rulesReadAdviceOnce(p.session_id, "antigravity");
   return advisory
     ? adviseOnce("rules", p.session_id, agCallSignature(p.tool_name, p.tool_input), advisory)
     : { decision: "allow" };
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index af60bdf4c..0d95a598c 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -149,7 +149,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat linked by repo, issue and time, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `bkit stats` shows each run's first `main` entry), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 4f3e50f01..043be1980 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -351,7 +351,7 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | `guardrails-read.js` | Claude Code (`Read`), Cursor, Antigravity, OpenCode (`read`) `guardrails` | `classifyRead` over `secretFileKind`: hard deny a private-key file (`mayNameKeyFile`), refuse `.env` / `.env.*` (not `.env.example`) once; `readVerdict` holds the first call and runs the identical retry |
 | `preflight-tracker.sh` | Claude, Cursor `preflight` | Tracker guard: GitHub (REST), Linear (GraphQL) and Jira (`bkit issues fetch`) key / issue checks, `bkit:auto` + terminal-by-category guards; a session with no issue id is unguarded; a non-digit `GITHUB_ISSUE_ID` or an unknown `bkit.tracker.default` fails |
 | `preflight-rules.sh` | Claude, Cursor `preflight` | the two rules-read advisory sentences (startup, and after a compaction when the payload's `source` is `compact`) and their `emit_context` call, merged into the one SessionStart JSON document |
-| `session-rules-advisory.js` | Codex, Antigravity, OpenCode `rules` | the startup and post-compaction rules-read advisory sentences (`RULES_READ_ADVISORY`, `RULES_COMPACT_ADVISORY`) plus the session helpers (`rulesReadAdviceOnce`, `rulesCompactAdvice`, `rearmRulesCompactAdvice`, per-user OS-temp state with in-process fallback, 24h GC) |
+| `session-rules-advisory.js` | Codex, Antigravity, OpenCode `rules` | the startup and post-compaction rules-read advisory sentences (`RULES_READ_ADVISORY`, `RULES_COMPACT_ADVISORY`) plus the session helpers (`rulesReadAdviceOnce`, `rulesCompactAdvice`, `rearmRulesCompactAdvice`, per-user OS-temp state with in-process fallback, 24h GC), and the host name each session's state file records (the `host` argument, else the `RULES_HOST` constant each host file declares inside its managed block) |
 
 Per host, outside the parts:
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index ab7fc09b4..7e3087f3e 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -308,7 +308,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `transport-fallback` | `{type, from, to, reason, assertedBy, at}` | One gh → MCP transition (bounded max 1/run). `from` = the gh command that was unavailable / unauthed; `to` = the mapped MCP tool used instead; `assertedBy` = how the fallback's success was independently re-read. Not folded. Emitted by `bkit prs transport-row --kind=fallback`; read back by `bkit prs cross-check` at Close Workflow — an `mcp` close with `runtime-resolved.runtimeGithubCli=false` and no row here is a Failure Path. |
 | `close-transport` | `{type, shape, sha, scanResult, at}` | Close Workflow's own audit-trail entry. `shape` = which close shape ran — `local` (design / plan squash built off `origin/dev` + direct `dev` push), `pr` (design / plan PR squash-merge after the `dev` push was refused), `push` (build / debug direct push to the feature branch); `sha` = the commit landed on `dev`; `scanResult` = `bkit prs scan-body`'s post-close outcome on the landed commit body (subject excluded), transport-agnostic. Not folded. Emitted by `bkit prs transport-row --kind=close`. |
 | `challenge-gate` | `{type, workflow, at, range, linesChanged, filesChanged, size, limit, agents, skipped}` | One build Step 11 size measurement (`bkit challenge gate`), written on every pass: `size` `small` (under `limit` = 300 lines and 10 files, `docs/plans/**` excluded) runs `@bkit-build-challenge-2` alone and sets `skipped`; `large` runs both. Not folded; the summary and the `outcome` row's `build.challenge.gate` read the latest. |
-| `session` | `{type, workflow, at, platform, session}` | The chat running the run: `bkit workflows start` (resume too) writes it when the chat differs from the run's last `session` row; `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`). The close reads subagent context from every chat named; the harvest matches chats to runs by it. Claude only. Step minutes skip it. |
+| `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
diff --git a/.bkit/core/.claude/hooks/bkit-preflight.sh b/.bkit/core/.claude/hooks/bkit-preflight.sh
index c14384306..e3ecd1c9a 100755
--- a/.bkit/core/.claude/hooks/bkit-preflight.sh
+++ b/.bkit/core/.claude/hooks/bkit-preflight.sh
@@ -72,6 +72,10 @@ bkit_write_document() {
 
 trap bkit_write_document EXIT
 
+# The host record keys the session by `session_id`.
+BKIT_HOST=claude-code
+BKIT_SESSION_FIELD=session_id
+
 # {{BKIT_PART preflight-rules.sh}}
 
 # IDE session detection — the advisory above already fired; nothing else runs here.
diff --git a/.bkit/core/.codex/hooks/bkit-rules.cjs b/.bkit/core/.codex/hooks/bkit-rules.cjs
index 762ea815a..205ffb564 100644
--- a/.bkit/core/.codex/hooks/bkit-rules.cjs
+++ b/.bkit/core/.codex/hooks/bkit-rules.cjs
@@ -40,6 +40,8 @@ const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
 
+const RULES_HOST = "codex";
+
 // {{BKIT_PART session-rules-advisory.js}}
 
 // bkit:end
@@ -56,11 +58,11 @@ try {
     if (eventName === "SessionStart") {
       const advisory =
         payload?.source === "compact"
-          ? rulesCompactAdvice(payload?.session_id)
-          : rulesReadAdviceOnce(payload?.session_id);
+          ? rulesCompactAdvice(payload?.session_id, "codex")
+          : rulesReadAdviceOnce(payload?.session_id, "codex");
       if (advisory) emit({ hookEventName: "SessionStart", additionalContext: advisory });
     } else {
-      const advisory = rulesReadAdviceOnce(payload?.session_id);
+      const advisory = rulesReadAdviceOnce(payload?.session_id, "codex");
       if (advisory) emit({ hookEventName: "PreToolUse", additionalContext: advisory });
     }
   }
diff --git a/.bkit/core/.cursor/hooks/bkit-preflight.sh b/.bkit/core/.cursor/hooks/bkit-preflight.sh
index ce9b0a6c0..2d11b85ab 100755
--- a/.bkit/core/.cursor/hooks/bkit-preflight.sh
+++ b/.bkit/core/.cursor/hooks/bkit-preflight.sh
@@ -24,7 +24,8 @@
 set -euo pipefail
 
 # Consume stdin so the writing process doesn't block.
-# Cursor sessionStart payload: { session_id, is_background_agent, composer_mode } — used for IDE detection below.
+# Cursor sessionStart payload: { session_id, conversation_id, is_background_agent, composer_mode,
+# model_id, model_params } — `is_background_agent` drives IDE detection below.
 INPUT=$(cat)
 
 # emit_context — Cursor sessionStart expects ONE JSON document { additional_context: ... }
@@ -68,6 +69,10 @@ bkit_write_document() {
 
 trap bkit_write_document EXIT
 
+# The host record keys the session by `conversation_id` (the composer id), not `session_id`.
+BKIT_HOST=cursor
+BKIT_SESSION_FIELD=conversation_id
+
 # {{BKIT_PART preflight-rules.sh}}
 
 # IDE session bailout — grep only, no python3 on the skip path (failClosed:true in
diff --git a/.bkit/core/.opencode/plugin/bkit-rules.js b/.bkit/core/.opencode/plugin/bkit-rules.js
index fd2a8f47f..46f7d1c65 100644
--- a/.bkit/core/.opencode/plugin/bkit-rules.js
+++ b/.bkit/core/.opencode/plugin/bkit-rules.js
@@ -33,6 +33,8 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
+const RULES_HOST = "opencode";
+
 // {{BKIT_PART session-rules-advisory.js}}
 
 // bkit:end
@@ -52,7 +54,7 @@ async function bkitRulesAfterV1(hookInput, output) {
     // Check the delivery shape BEFORE spending the session's advisory: a call that
     // cannot carry it must leave the token for the next call.
     if (!output || typeof output !== "object") return;
-    const advisory = rulesReadAdviceOnce(hookInput?.sessionID);
+    const advisory = rulesReadAdviceOnce(hookInput?.sessionID, "opencode");
     if (!advisory) return;
     const existing = typeof output.output === "string" ? output.output : "";
     output.output = existing.length > 0 ? `${existing}\n\n${advisory}` : advisory;
@@ -79,7 +81,7 @@ async function bkitRulesAfterV2(event) {
     // Check the delivery shape BEFORE spending the session's advisory: a call that
     // cannot carry it must leave the token for the next call.
     if (!event || event.status !== "completed" || !event.result) return;
-    const advisory = rulesReadAdviceOnce(event?.sessionID);
+    const advisory = rulesReadAdviceOnce(event?.sessionID, "opencode");
     if (!advisory) return;
     const content = Array.isArray(event.result.content) ? event.result.content : [];
     event.result.content = [...content, { type: "text", text: advisory }];
diff --git a/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts b/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
index 3a8ca7662..8a78d8095 100644
--- a/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
@@ -1035,3 +1035,189 @@ describe("group 4 — non-POSIX rules advisory state persistence", () => {
     }
   });
 });
+
+// ---------------------------------------------------------------------------
+// The host record: at session start each host's hook writes its host name into the
+// session's state file, so `bkit workflows start` in that chat can confirm its host.
+// ---------------------------------------------------------------------------
+
+describe("session-start host records", () => {
+  const [CLAUDE_SHELL_HOOK, CURSOR_SHELL_HOOK] = ["claude", "cursor"].map((host) => {
+    const out = path.join(GENERATED, `${host}-bkit-preflight.sh`);
+    fs.writeFileSync(
+      out,
+      readTemplate(path.join(HOOK_SOURCES, `.${host}`, "hooks", "bkit-preflight.sh")),
+    );
+    return out;
+  });
+
+  /** Run a rendered shell hook with only PATH and TMPDIR set: no tracker issue, outside git. */
+  function runShellHook(hook: string, input: string, tmpRoot: string) {
+    const result = spawnSync("bash", [hook], {
+      cwd: GENERATED,
+      env: { PATH: process.env.PATH ?? "", TMPDIR: tmpRoot },
+      input,
+      encoding: "utf-8",
+      timeout: 10_000,
+    });
+    return { status: result.status, stdout: result.stdout ?? "", stderr: result.stderr ?? "" };
+  }
+
+  /** The advisory text in any host's stdout envelope, or "" for none. */
+  function adviceOf(stdout: string): string {
+    const doc = JSON.parse(stdout);
+    return String(
+      doc.hookSpecificOutput?.additionalContext ??
+        doc.additional_context ??
+        doc.injectSteps?.[0]?.systemMessage?.systemMessage ??
+        "",
+    );
+  }
+
+  /** Start one session on each host's session-start hook under `tmpRoot`; returns each host's session id and advice. */
+  async function startEveryHost(tmpRoot: string) {
+    const ids = {
+      "claude-code": newSession(),
+      codex: newSession(),
+      opencode: newSession(),
+      cursor: newSession(),
+      antigravity: newSession(),
+    };
+    const env = { ...process.env, TMPDIR: tmpRoot };
+    const runs: Record<string, { status: number | null; advice: string }> = {};
+    const claude = runShellHook(
+      CLAUDE_SHELL_HOOK,
+      JSON.stringify({
+        session_id: ids["claude-code"],
+        transcript_path: "/x.jsonl",
+        cwd: "/w",
+        permission_mode: "default",
+        source: "startup",
+      }),
+      tmpRoot,
+    );
+    runs["claude-code"] = { status: claude.status, advice: adviceOf(claude.stdout) };
+    const codex = runHook(
+      CODEX_HOOK,
+      JSON.stringify({
+        hook_event_name: "SessionStart",
+        source: "startup",
+        session_id: ids.codex,
+        cwd: "/w",
+      }),
+      env,
+    );
+    runs.codex = { status: codex.status, advice: adviceOf(codex.stdout) };
+    // Cursor's session id is the composer's `conversation_id`, not `session_id`.
+    const cursor = runShellHook(
+      CURSOR_SHELL_HOOK,
+      JSON.stringify({
+        session_id: "cursor-other-id",
+        conversation_id: ids.cursor,
+        is_background_agent: false,
+        composer_mode: "agent",
+        model_id: "composer-2.5",
+        model_params: [],
+      }),
+      tmpRoot,
+    );
+    runs.cursor = { status: cursor.status, advice: adviceOf(cursor.stdout) };
+    const agy = runHook(
+      ANTIGRAVITY_HOOK,
+      JSON.stringify({
+        conversationId: ids.antigravity,
+        hookEventName: "SessionStart",
+        workspacePaths: ["/w"],
+      }),
+      env,
+    );
+    runs.antigravity = { status: agy.status, advice: adviceOf(agy.stdout) };
+    vi.stubEnv("TMPDIR", tmpRoot);
+    try {
+      const plugin = await loadPlugin();
+      const opencode = await runV2(plugin, {
+        tool: "read",
+        sessionID: ids.opencode,
+        id: "call-1",
+        input: {},
+      });
+      runs.opencode = { status: opencode.threw ? 1 : 0, advice: opencode.advice };
+    } finally {
+      vi.unstubAllEnvs();
+    }
+    return { ids, runs };
+  }
+
+  /** The host a session's state file names under `tmpRoot`, or null when it names none. */
+  function recordedHost(tmpRoot: string, id: string): unknown {
+    const file = path.join(tmpRoot, STATE_DIR_NAME, `${safeKey(id)}.json`);
+    if (!fs.existsSync(file)) return null;
+    const body = JSON.parse(fs.readFileSync(file, "utf-8")) as Record<string, unknown>;
+    return body.host ?? null;
+  }
+
+  it("each host's session-start hook records its host for its session id in the state dir", async () => {
+    const tmpRoot = fs.mkdtempSync(path.join(GENERATED, "hosts-"));
+    const { ids, runs } = await startEveryHost(tmpRoot);
+    for (const [host, id] of Object.entries(ids)) {
+      expect(runs[host]?.status, host).toBe(0);
+      expect(runs[host]?.advice, host).toContain(".agents/rules.md");
+      expect(recordedHost(tmpRoot, id), host).toBe(host);
+    }
+    // Cursor keys its record by `conversation_id`, never by `session_id`.
+    expect(recordedHost(tmpRoot, "cursor-other-id")).toBeNull();
+  });
+
+  it("a hook that cannot write its host record still emits the advisory and exits 0", async () => {
+    const locked = unwritableStateRoot("bkit-rules-advisory", STATE_DIR_NAME);
+    const { ids, runs } = await startEveryHost(locked);
+    for (const [host, id] of Object.entries(ids)) {
+      expect(runs[host]?.status, host).toBe(0);
+      expect(runs[host]?.advice, host).toContain(".agents/rules.md");
+      expect(recordedHost(locked, id), host).toBeNull();
+    }
+    // The same hooks do write the record once the state dir can be written.
+    const open = fs.mkdtempSync(path.join(GENERATED, "hosts-"));
+    const again = await startEveryHost(open);
+    for (const [host, id] of Object.entries(again.ids)) {
+      expect(again.runs[host]?.status, host).toBe(0);
+      expect(recordedHost(open, id), host).toBe(host);
+    }
+  });
+
+  it("a consumer driver that names no host still records its host from the managed block", async () => {
+    // The driver below `bkit:end` is consumer-owned and keeps its old calls on upgrade.
+    const withoutHost = (rel: string, host: string) =>
+      readTemplate(path.join(HOOK_SOURCES, rel)).replaceAll(`, ${JSON.stringify(host)})`, ")");
+    const codexSrc = withoutHost(path.join(".codex", "hooks", "bkit-rules.cjs"), "codex");
+    const opencodeSrc = withoutHost(path.join(".opencode", "plugin", "bkit-rules.js"), "opencode");
+    expect(codexSrc).not.toContain('"codex")');
+    expect(opencodeSrc).not.toContain('"opencode")');
+    const codexHook = path.join(GENERATED, "codex-no-host-bkit-rules.cjs");
+    fs.writeFileSync(codexHook, codexSrc);
+    const opencodePlugin = path.join(GENERATED, `opencode-no-host-${Date.now()}.mjs`);
+    fs.writeFileSync(opencodePlugin, opencodeSrc);
+
+    const tmpRoot = fs.mkdtempSync(path.join(GENERATED, "hosts-"));
+    const codexId = newSession();
+    const opencodeId = newSession();
+    const codex = runHook(
+      codexHook,
+      JSON.stringify({ hook_event_name: "SessionStart", source: "startup", session_id: codexId }),
+      { ...process.env, TMPDIR: tmpRoot },
+    );
+    expect(codex.status).toBe(0);
+    vi.stubEnv("TMPDIR", tmpRoot);
+    try {
+      const { default: plugin } = (await import(pathToFileURL(opencodePlugin).href)) as {
+        default: RulesPlugin;
+      };
+      const opencode = await runV2(plugin, { tool: "read", sessionID: opencodeId, id: "c1" });
+      expect(opencode.threw).toBe(false);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+    expect(recordedHost(tmpRoot, codexId)).toBe("codex");
+    expect(recordedHost(tmpRoot, opencodeId)).toBe("opencode");
+  });
+});
diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index fa84bfa26..b971e2060 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -15,6 +15,7 @@ import {
   computeDeferralDiscipline,
   computeElapsedStats,
   computeRegression,
+  computeRunFigures,
   computeVersionCompliance,
   newFailuresThisRun,
   runAnalysis,
@@ -544,6 +545,84 @@ describe("computeChallengeGate", () => {
   });
 });
 
+// ---------------------------------------------------------------------------
+// computeRunFigures — host, model and effort per run
+// ---------------------------------------------------------------------------
+
+describe("computeRunFigures — hosts", () => {
+  type Models = NonNullable<OutcomeRow["models"]>;
+  const withModels = (ts: number, workflow: string, models: Models): OutcomeRow => ({
+    ...outcomeRow(ts, 10, 1),
+    by: { workflow, step: `${workflow}-close-workflow` },
+    models,
+  });
+
+  it("computeRunFigures lists one host row per run from outcome.models and none when no row has models", () => {
+    const build = withModels(1_700_000_000_000, "build", [
+      {
+        role: "subagent",
+        host: "codex",
+        model: "gpt-6.1-sol",
+        effort: "medium",
+        agent: "bkit-build-plan-tests",
+        source: "read",
+      },
+      {
+        role: "main",
+        host: "codex",
+        model: "gpt-6.1",
+        effort: "high",
+        agent: null,
+        source: "read",
+      },
+      {
+        role: "subagent",
+        host: "codex",
+        model: "gpt-6.1-sol",
+        effort: "low",
+        agent: "bkit-build-plan-verify",
+        source: "configured",
+      },
+    ]);
+    const plan = withModels(1_700_000_100_000, "plan", [
+      {
+        role: "main",
+        host: "antigravity",
+        model: null,
+        effort: null,
+        agent: null,
+        source: "matched",
+      },
+    ]);
+    const older = outcomeRow(1_700_000_200_000, 10, 1);
+
+    const figures = computeRunFigures([build, plan, older], [], []);
+    expect(figures.hosts).toEqual([
+      {
+        workflow: "build",
+        run: "sha-1700000000000",
+        host: "codex",
+        model: "gpt-6.1",
+        effort: "high",
+        source: "read",
+      },
+      {
+        workflow: "plan",
+        run: "sha-1700000100000",
+        host: "antigravity",
+        model: null,
+        effort: null,
+        source: "matched",
+      },
+    ]);
+
+    expect(computeRunFigures([older, outcomeRow(1_700_000_300_000, 5, 1)], [], []).hosts).toEqual(
+      [],
+    );
+    expect(computeRunFigures([], [], []).hosts).toEqual([]);
+  });
+});
+
 // ---------------------------------------------------------------------------
 // computeCounts
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/commands/analysis.ts b/.bkit/core/engine/commands/analysis.ts
index 79e1999e8..932afa9f1 100644
--- a/.bkit/core/engine/commands/analysis.ts
+++ b/.bkit/core/engine/commands/analysis.ts
@@ -29,6 +29,7 @@ import {
   type CompliancePayload,
   type CounterPayload,
   type DeferralPayload,
+  type ModelEntry,
   type OutcomePayload,
   type TelemetryEnvelope,
   type TelemetryEvent,
@@ -647,6 +648,35 @@ export function computeCompactionRereads(
   };
 }
 
+/** One run's host and its main chat's model and effort, from the run's `outcome.models`. */
+export interface RunHost {
+  workflow: string;
+  /** The run's `run.parentSha`. */
+  run: string;
+  host: string;
+  model: string | null;
+  effort: string | null;
+  source: ModelEntry["source"];
+}
+
+/** One row per outcome row whose `models` holds a `main` entry, from its first one. */
+export function computeRunHosts(rows: OutcomeRow[]): RunHost[] {
+  const out: RunHost[] = [];
+  for (const r of rows) {
+    const main = (r.models ?? []).find((m) => m.role === "main");
+    if (main === undefined) continue;
+    out.push({
+      workflow: r.by?.workflow ?? "",
+      run: r.run?.parentSha ?? "",
+      host: main.host,
+      model: main.model,
+      effort: main.effort,
+      source: main.source,
+    });
+  }
+  return out;
+}
+
 /** Every figure built from one source's `outcome`, `counter` and `compliance` rows. */
 export interface RunFigures {
   outcomes: number;
@@ -658,6 +688,8 @@ export interface RunFigures {
   challengeGate: ChallengeGateCounts;
   agentContext: AgentContextReport;
   compactionRereads: CompactionRereadStats;
+  /** Host, model and effort per run; empty when no outcome row carries `models`. */
+  hosts: RunHost[];
 }
 
 export function computeRunFigures(
@@ -676,6 +708,7 @@ export function computeRunFigures(
     challengeGate: computeChallengeGate(outcomeRows),
     agentContext: computeAgentContext(outcomeRows),
     compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
+    hosts: computeRunHosts(outcomeRows),
   };
 }
 
diff --git a/.bkit/core/engine/commands/lib.test.ts b/.bkit/core/engine/commands/lib.test.ts
index bfbfbafec..cc9fc5cc3 100644
--- a/.bkit/core/engine/commands/lib.test.ts
+++ b/.bkit/core/engine/commands/lib.test.ts
@@ -18,6 +18,7 @@ import {
   ghUnavailable,
   lockStatusFile,
   parseFlags,
+  readAncestry,
   readLockStatus,
   repoRoot,
   resolveActiveRun,
@@ -1292,3 +1293,63 @@ describe("writeInvocation folder mode", () => {
     expect(fs.statSync(dir).mode & 0o777).toBe(0o700);
   });
 });
+
+describe("readAncestry", () => {
+  /**
+   * Put a `ps` script first on PATH that prints `lines` (or exits 1 with none), run `fn`, then
+   * restore PATH. `readAncestry` runs `ps` by name, so it reads this script's output. The script
+   * runs once first, untimed: macOS can take over 250 ms to start a program it has not run before,
+   * which would hit `readAncestry`'s limit.
+   */
+  function withPs<T>(lines: string[] | null, fn: () => T): T {
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-ps-"));
+    const body =
+      lines === null
+        ? "#!/bin/sh\necho 'ps: failed' >&2\nexit 1\n"
+        : `#!/bin/sh\ncat <<'PS'\n${lines.join("\n")}\nPS\n`;
+    fs.writeFileSync(path.join(dir, "ps"), body, { mode: 0o755 });
+    spawnSync(path.join(dir, "ps"), { encoding: "utf-8" });
+    const saved = process.env.PATH;
+    process.env.PATH = `${dir}${path.delimiter}${saved ?? ""}`;
+    try {
+      return fn();
+    } finally {
+      process.env.PATH = saved;
+      fs.rmSync(dir, { recursive: true, force: true });
+    }
+  }
+  const START = "Sat Dec 12 10:00:00 2026";
+  const psLine = (pid: number, ppid: number, name: string) =>
+    `${String(pid).padStart(6)} ${String(ppid).padStart(6)} ${START}     ${name}`;
+
+  it("readAncestry lists ancestor names nearest first and is empty when ps fails", () => {
+    const parent = process.ppid;
+    const tree = [
+      psLine(1, 0, "/sbin/launchd"),
+      psLine(900_003, 1, "/Applications/Claude.app/Contents/MacOS/claude"),
+      psLine(900_002, 900_003, "/bin/zsh"),
+      psLine(900_001, 900_002, "/opt/homebrew/bin/codex"),
+      psLine(parent, 900_001, "/bin/sh"),
+      // A process outside the chain is never listed.
+      psLine(900_009, 1, "/usr/local/bin/opencode"),
+    ];
+    const ancestry = withPs(tree, () => readAncestry());
+    expect(ancestry.map((a) => a.name)).toEqual([
+      "/bin/sh",
+      "/opt/homebrew/bin/codex",
+      "/bin/zsh",
+      "/Applications/Claude.app/Contents/MacOS/claude",
+    ]);
+    expect(ancestry[0]?.start).toBe(START);
+
+    // At most 16 ancestors, however long the chain.
+    const long = [psLine(1, 0, "/sbin/launchd"), psLine(800_000, 1, "p0")];
+    for (let i = 1; i < 30; i++) long.push(psLine(800_000 + i, 800_000 + i - 1, `p${i}`));
+    long.push(psLine(parent, 800_029, "/bin/sh"));
+    expect(withPs(long, () => readAncestry())).toHaveLength(16);
+
+    // ps fails, or prints nothing it can read: empty, never a throw.
+    expect(withPs(null, () => readAncestry())).toEqual([]);
+    expect(withPs(["garbage"], () => readAncestry())).toEqual([]);
+  });
+});
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index b7729e22c..e9aed20b4 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -1267,3 +1267,32 @@ export function bodySkipToken(cwd: string, sha: string): string | null | undefin
   if (msg === null) return undefined;
   return SKIP_CI_TOKEN.exec(msg.split("\n").slice(1).join("\n"))?.[0] ?? null;
 }
+
+/**
+ * The names of this process's ancestors, nearest first, and their start times, from one `ps` call
+ * (no arguments, so no command line is read). Stops at 16 ancestors or 250 ms; empty on failure.
+ */
+export function readAncestry(): Array<{ name: string; start: string }> {
+  const res = spawnSync("ps", ["-A", "-o", "pid=,ppid=,lstart=,comm="], {
+    encoding: "utf-8",
+    timeout: 250,
+    maxBuffer: 4 * 1024 * 1024,
+  });
+  if (res.error || res.status !== 0 || typeof res.stdout !== "string") return [];
+  const byPid = new Map<number, { ppid: number; start: string; name: string }>();
+  for (const line of res.stdout.split("\n")) {
+    const m = /^\s*(\d+)\s+(\d+)\s+(\w{3}\s+\w{3}\s+\d+\s+[\d:]{8}\s+\d{4})\s+(.+)$/.exec(line);
+    if (m !== null)
+      byPid.set(Number(m[1]), { ppid: Number(m[2]), start: m[3]!, name: m[4]!.trim() });
+  }
+  const out: Array<{ name: string; start: string }> = [];
+  let pid = process.ppid;
+  for (let i = 0; i < 16; i++) {
+    const p = byPid.get(pid);
+    if (p === undefined) break;
+    out.push({ name: p.name, start: p.start });
+    if (p.ppid <= 1 || p.ppid === pid) break;
+    pid = p.ppid;
+  }
+  return out;
+}
diff --git a/.bkit/core/engine/commands/stats.test.ts b/.bkit/core/engine/commands/stats.test.ts
index 1ff912c5e..cfd996ab1 100644
--- a/.bkit/core/engine/commands/stats.test.ts
+++ b/.bkit/core/engine/commands/stats.test.ts
@@ -5,7 +5,8 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
 
-import { STATS_REPORT, buildRepoStats, runStatsCommand } from "./stats";
+import { runAnalysis } from "./analysis";
+import { STATS_REPORT, buildRepoStats, renderStatsMarkdown, runStatsCommand } from "./stats";
 
 let root: string;
 let cwd: string;
@@ -145,6 +146,76 @@ describe("bkit stats", () => {
     expect(md).toContain("| bkit-build-plan-verify | 1 | 1 | 40000 | 0 |");
   });
 
+  it("renderStatsMarkdown shows host, model and effort per run", () => {
+    const shaA = "a".repeat(40);
+    const shaB = "b".repeat(40);
+    const withModels = (ts: number, sha: string, workflow: string, models: unknown[]) =>
+      row(ts, "outcome", {
+        by: { workflow, step: `${workflow}-close-workflow` },
+        run: { parentSha: sha },
+        models,
+      });
+    const stats = path.join(root, ".bkit", "stats.jsonl");
+    fs.writeFileSync(
+      stats,
+      [
+        withModels(1_700_000_000_001, shaA, "build", [
+          {
+            role: "main",
+            host: "codex",
+            model: "gpt-6.1",
+            effort: "high",
+            agent: null,
+            source: "read",
+          },
+          {
+            role: "subagent",
+            host: "codex",
+            model: "gpt-6.1-sol",
+            effort: "medium",
+            agent: "bkit-build-plan-tests",
+            source: "read",
+          },
+        ]),
+        withModels(1_700_000_000_002, shaB, "plan", [
+          {
+            role: "main",
+            host: "antigravity",
+            model: null,
+            effort: null,
+            agent: null,
+            source: "matched",
+          },
+        ]),
+      ].join("\n") + "\n",
+    );
+    const md = renderStatsMarkdown(runAnalysis([stats]), "bkit stats", "header");
+    const lines = md.split("\n");
+    expect(
+      lines.some((l) => /^### .*host/i.test(l)),
+      md,
+    ).toBe(true);
+    const buildRow = lines.find((l) => l.startsWith("| build |"));
+    expect(buildRow, md).toBeDefined();
+    expect(buildRow).toMatch(
+      /^\| build \| [^|]*aaaaaaa[^|]* \| codex \| gpt-6\.1 \| high \| read \|$/,
+    );
+    const planRow = lines.find((l) => l.startsWith("| plan |"));
+    expect(planRow, md).toBeDefined();
+    expect(planRow).toMatch(
+      /^\| plan \| [^|]*bbbbbbb[^|]* \| antigravity \| [^|]* \| [^|]* \| matched \|$/,
+    );
+    expect(planRow).not.toContain("null");
+
+    // Older rows with no models: no hosts table, so the report over them is unchanged.
+    fs.writeFileSync(stats, row(1_700_000_000_003, "outcome", { run: { parentSha: shaA } }) + "\n");
+    const older = renderStatsMarkdown(runAnalysis([stats]), "bkit stats", "header");
+    expect(
+      older.split("\n").some((l) => /^### .*host/i.test(l)),
+      older,
+    ).toBe(false);
+  });
+
   it("says there is no context data when no outcome row records any", () => {
     fs.writeFileSync(
       path.join(root, ".bkit", "stats.jsonl"),
diff --git a/.bkit/core/engine/commands/stats.ts b/.bkit/core/engine/commands/stats.ts
index 049587a6e..610add734 100644
--- a/.bkit/core/engine/commands/stats.ts
+++ b/.bkit/core/engine/commands/stats.ts
@@ -157,6 +157,27 @@ function runFigureSections(f: RunFigures, source: RowSource): string[] {
     );
   }
 
+  if (f.hosts.length > 0) {
+    out.push("### Hosts and models per run", "");
+    out.push(
+      "The host of each run and its main chat's model and effort. Source: `read` from the run's own chat, `matched` from a chat linked by repo, issue and time, `configured` from the installed agent file.",
+      "",
+    );
+    out.push(
+      ...table(
+        ["Workflow", "Run", "Host", "Model", "Effort", "Source"],
+        f.hosts.map((h) => [
+          h.workflow,
+          `\`${h.run.slice(0, 12)}\``,
+          h.host,
+          h.model ?? "—",
+          h.effort ?? "—",
+          h.source,
+        ]),
+      ),
+    );
+  }
+
   const { compactionRereads } = f;
   out.push("### Post-compaction rules re-reads", "");
   if (compactionRereads.rate === null) {
diff --git a/.bkit/core/engine/commands/workflow/progress.integration.test.ts b/.bkit/core/engine/commands/workflow/progress.integration.test.ts
index 95ea36423..67d812b11 100644
--- a/.bkit/core/engine/commands/workflow/progress.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/progress.integration.test.ts
@@ -3,7 +3,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, describe, expect, it, vi } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 
 import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
 import { runCommand } from "../lib";
@@ -177,6 +177,13 @@ function invalidInput(kind: string) {
   };
 }
 
+// The close reads every host's chats under HOME to fill `outcome.models`: each test gets an
+// empty HOME, so no test reads the developer's real chats.
+beforeEach(() => {
+  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-empty-home-")));
+  dirs.push(home);
+  vi.stubEnv("HOME", home);
+});
 afterEach(() => {
   vi.unstubAllEnvs();
   for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 3a413be1b..555c6ed18 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -3,6 +3,7 @@ import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
+import { DatabaseSync } from "node:sqlite";
 
 import { afterEach, describe, expect, it } from "vitest";
 
@@ -21,9 +22,11 @@ import {
   hostChat,
   lineClass,
   minutesOf,
+  modelsBlock,
   planBlock,
   planFiles,
   planTasks,
+  readHostHooks,
   restateOutcome,
   runChats,
   runLines,
@@ -887,9 +890,13 @@ describe("agentContextBlock", () => {
     expect(chatFingerprint("claude-code", SID)).toBe(
       `fp:${createHash("sha256").update(`claude-code:${SID}`).digest("hex").slice(0, 12)}`,
     );
-    expect(hostChat({ CLAUDE_CODE_SESSION_ID: SID })).toEqual({ platform: "claude-code", id: SID });
-    expect(hostChat({ CLAUDE_CODE_SESSION_ID: "../x" })).toBeUndefined();
-    expect(hostChat({})).toBeUndefined();
+    const none = { ancestry: [], hooks: [] };
+    expect(hostChat({ CLAUDE_CODE_SESSION_ID: SID }, none)).toEqual({
+      platform: "claude-code",
+      id: SID,
+    });
+    expect(hostChat({ CLAUDE_CODE_SESSION_ID: "../x" }, none)).toEqual({ platform: "unknown" });
+    expect(hostChat({}, none)).toEqual({ platform: "unknown" });
   });
 
   it("runChats: the run's session fingerprints, each once, in row order", () => {
@@ -1002,23 +1009,29 @@ describe("agentContextBlock", () => {
 
   it("hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID", () => {
     const OTHER = "0a0b0c0d-1111-2222-3333-444455556666";
-    expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: SID })).toEqual({
+    const none = { ancestry: [], hooks: [] };
+    const inClaude = { ancestry: ["/bin/zsh", "/usr/local/bin/claude"], hooks: [] };
+    expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: SID }, none)).toEqual({
       platform: "antigravity",
       id: SID,
     });
-    expect(hostChat({ CLAUDE_CODE_SESSION_ID: "", ANTIGRAVITY_CONVERSATION_ID: SID })).toEqual({
-      platform: "antigravity",
-      id: SID,
-    });
-    expect(hostChat({ CLAUDE_CODE_SESSION_ID: OTHER, ANTIGRAVITY_CONVERSATION_ID: SID })).toEqual({
-      platform: "claude-code",
-      id: OTHER,
-    });
     expect(
-      hostChat({ CLAUDE_CODE_SESSION_ID: "../x", ANTIGRAVITY_CONVERSATION_ID: SID }),
-    ).toBeUndefined();
-    expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: "../etc" })).toBeUndefined();
-    expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: "" })).toBeUndefined();
+      hostChat({ CLAUDE_CODE_SESSION_ID: "", ANTIGRAVITY_CONVERSATION_ID: SID }, none),
+    ).toEqual({ platform: "antigravity", id: SID });
+    expect(
+      hostChat({ CLAUDE_CODE_SESSION_ID: OTHER, ANTIGRAVITY_CONVERSATION_ID: SID }, inClaude),
+    ).toEqual({ platform: "claude-code", id: OTHER });
+    // Two variables and no host program: nothing decides between them.
+    expect(
+      hostChat({ CLAUDE_CODE_SESSION_ID: OTHER, ANTIGRAVITY_CONVERSATION_ID: SID }, none),
+    ).toEqual({ platform: "unknown" });
+    expect(
+      hostChat({ CLAUDE_CODE_SESSION_ID: "../x", ANTIGRAVITY_CONVERSATION_ID: SID }, inClaude),
+    ).toEqual({ platform: "claude-code" });
+    expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: "../etc" }, none)).toEqual({
+      platform: "unknown",
+    });
+    expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: "" }, none)).toEqual({ platform: "unknown" });
   });
 
   const plannerTurn = (ms: number, input: number, cacheRead: number, output = 7) =>
@@ -1310,7 +1323,7 @@ describe("vitest.setup.ts host session isolation", TIMEOUT, () => {
         "  CLAUDE_CONFIG_DIR: process.env.CLAUDE_CONFIG_DIR ?? null,",
         "  ANTIGRAVITY_CONVERSATION_ID: process.env.ANTIGRAVITY_CONVERSATION_ID ?? null,",
         "  ANTIGRAVITY_APP_DATA_DIR: process.env.ANTIGRAVITY_APP_DATA_DIR ?? null,",
-        "  hostChat: hostChat(process.env) ?? null,",
+        "  hostChat: hostChat(process.env, { ancestry: [], hooks: [] }),",
         "};",
         'it("runs isolated from host session env vars", () => {',
         `  fs.writeFileSync(${JSON.stringify(observedFile)}, JSON.stringify({`,
@@ -1320,7 +1333,7 @@ describe("vitest.setup.ts host session isolation", TIMEOUT, () => {
         "      CLAUDE_CONFIG_DIR: process.env.CLAUDE_CONFIG_DIR ?? null,",
         "      ANTIGRAVITY_CONVERSATION_ID: process.env.ANTIGRAVITY_CONVERSATION_ID ?? null,",
         "      ANTIGRAVITY_APP_DATA_DIR: process.env.ANTIGRAVITY_APP_DATA_DIR ?? null,",
-        "      hostChat: hostChat(process.env) ?? null,",
+        "      hostChat: hostChat(process.env, { ancestry: [], hooks: [] }),",
         "    },",
         "  }));",
         "});",
@@ -1351,7 +1364,7 @@ describe("vitest.setup.ts host session isolation", TIMEOUT, () => {
       CLAUDE_CONFIG_DIR: null,
       ANTIGRAVITY_CONVERSATION_ID: null,
       ANTIGRAVITY_APP_DATA_DIR: null,
-      hostChat: null,
+      hostChat: { platform: "unknown" },
     };
     expect(JSON.parse(fs.readFileSync(observedFile, "utf-8"))).toEqual({
       moduleEnv: stripped,
@@ -1378,3 +1391,558 @@ describe("planFiles", () => {
     expect(plans("7-x-plan-1.md", "7-y-plan.md")("7-x")).toEqual([]);
   });
 });
+
+// ---------------------------------------------------------------------------
+// hostChat — which host runs this command, and its chat
+// ---------------------------------------------------------------------------
+
+/**
+ * `hostChat(env, evidence)`: `evidence.ancestry` = this process's ancestor names, nearest first
+ * (what `readAncestry` lists); `evidence.hooks` = the host records the session-start hooks wrote
+ * (what `readHostHooks` reads), each `{ host, session }`.
+ */
+describe("hostChat — host detection", () => {
+  const CL = "c1c1c1c1-1111-2222-3333-444455556666";
+  const CX = "019a0b0c-1111-7222-8333-444455556666";
+  const OC = "ses_4f3a2b1c0d9e8f7a6b5c4d3e2f";
+  const CU = "d4d4d4d4-1111-2222-3333-444455556666";
+  const AG = "a9a9a9a9-1111-2222-3333-444455556666";
+  /** Every host's chat-id variable set at once, as a nested launch can leave them. */
+  const ALL = {
+    CLAUDE_CODE_SESSION_ID: CL,
+    CODEX_THREAD_ID: CX,
+    OPENCODE_SESSION_ID: OC,
+    CURSOR_CONVERSATION_ID: CU,
+    ANTIGRAVITY_CONVERSATION_ID: AG,
+  };
+  const CLAUDE_APP = "/Applications/Claude.app/Contents/MacOS/claude";
+
+  it("a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored", () => {
+    const ancestry = ["/bin/zsh", "/opt/homebrew/bin/codex", "/bin/zsh", CLAUDE_APP];
+    expect(
+      hostChat({ CLAUDE_CODE_SESSION_ID: CL, CODEX_THREAD_ID: CX }, { ancestry, hooks: [] }),
+    ).toEqual({ platform: "codex", id: CX });
+    // Codex without its own variable: still codex, and the Claude id never becomes its chat.
+    const bare = hostChat({ CLAUDE_CODE_SESSION_ID: CL }, { ancestry, hooks: [] });
+    expect(bare).toEqual({ platform: "codex" });
+    expect(JSON.stringify(bare)).not.toContain(CL);
+  });
+
+  it("a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id", () => {
+    // `bkit cursor` / `bkit opencode` run from a Claude Code shell pass its environment on.
+    const viaBkit = (host: string) => ["/bin/zsh", host, "node", "/bin/zsh", CLAUDE_APP];
+    expect(
+      hostChat(
+        { CLAUDE_CODE_SESSION_ID: CL, CURSOR_CONVERSATION_ID: CU },
+        { ancestry: viaBkit("/Applications/Cursor.app/Contents/MacOS/Cursor"), hooks: [] },
+      ),
+    ).toEqual({ platform: "cursor", id: CU });
+    expect(
+      hostChat(
+        { CLAUDE_CODE_SESSION_ID: CL, CURSOR_CONVERSATION_ID: CU },
+        { ancestry: viaBkit("/usr/local/bin/cursor-agent"), hooks: [] },
+      ),
+    ).toEqual({ platform: "cursor", id: CU });
+    expect(
+      hostChat(
+        { CLAUDE_CODE_SESSION_ID: CL, OPENCODE_SESSION_ID: OC },
+        { ancestry: viaBkit("/opt/homebrew/bin/opencode"), hooks: [] },
+      ),
+    ).toEqual({ platform: "opencode", id: OC });
+  });
+
+  it("each host's chat id comes from its own variable", () => {
+    const cases: Array<[string, { platform: string; id: string }]> = [
+      [CLAUDE_APP, { platform: "claude-code", id: CL }],
+      ["/opt/homebrew/bin/codex", { platform: "codex", id: CX }],
+      ["/opt/homebrew/bin/opencode", { platform: "opencode", id: OC }],
+      ["/Applications/Cursor.app/Contents/MacOS/Cursor", { platform: "cursor", id: CU }],
+      [
+        "/Applications/Antigravity.app/Contents/MacOS/Antigravity",
+        { platform: "antigravity", id: AG },
+      ],
+      ["/usr/local/bin/agy", { platform: "antigravity", id: AG }],
+    ];
+    for (const [program, want] of cases)
+      expect(hostChat(ALL, { ancestry: ["/bin/zsh", program], hooks: [] }), program).toEqual(want);
+    // A malformed id is no chat; the host still stands.
+    expect(
+      hostChat(
+        { ...ALL, CODEX_THREAD_ID: "../etc/passwd" },
+        { ancestry: ["/opt/homebrew/bin/codex"], hooks: [] },
+      ),
+    ).toEqual({ platform: "codex" });
+  });
+
+  it("one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk", () => {
+    const env = { CLAUDE_CODE_SESSION_ID: CL, CODEX_THREAD_ID: CX };
+    // The walk alone would say claude-code; the Codex hook confirmed this Codex chat.
+    expect(
+      hostChat(env, {
+        ancestry: ["/bin/zsh", CLAUDE_APP],
+        hooks: [{ host: "codex", session: CX }],
+      }),
+    ).toEqual({ platform: "codex", id: CX });
+    // Both variables confirmed: the hooks cannot decide, so the nearest host process does.
+    expect(
+      hostChat(env, {
+        ancestry: ["/bin/zsh", CLAUDE_APP],
+        hooks: [
+          { host: "codex", session: CX },
+          { host: "claude-code", session: CL },
+        ],
+      }),
+    ).toEqual({ platform: "claude-code", id: CL });
+    expect(
+      hostChat(env, {
+        ancestry: ["/bin/zsh", "/opt/homebrew/bin/codex", CLAUDE_APP],
+        hooks: [
+          { host: "codex", session: CX },
+          { host: "claude-code", session: CL },
+        ],
+      }),
+    ).toEqual({ platform: "codex", id: CX });
+  });
+
+  it("no hook record, no host program and no variable gives platform unknown", () => {
+    const none = hostChat({}, { ancestry: ["/bin/sh", "/bin/zsh", "/sbin/launchd"], hooks: [] });
+    expect(none).toEqual({ platform: "unknown" });
+    expect(none).not.toHaveProperty("id");
+    expect(hostChat({}, { ancestry: [], hooks: [] })).toEqual({ platform: "unknown" });
+    // A hook record with no matching variable confirms nothing.
+    expect(
+      hostChat({}, { ancestry: ["/bin/zsh"], hooks: [{ host: "codex", session: CX }] }),
+    ).toEqual({ platform: "unknown" });
+  });
+
+  it("a hook record confirms only the chat-id variable of the host and id it names", () => {
+    // The state dir the session-start hooks write: one `<session id>.json` per session.
+    const dir = tmp();
+    const record = (id: string, body: Record<string, unknown>) =>
+      fs.writeFileSync(path.join(dir, `${id}.json`), JSON.stringify(body));
+    record(CX, { at: T0, host: "cursor" }); // names Codex's id under another host
+    record(CL, { at: T0 }); // an advisory-only file: no host
+    record(OC, { at: T0, host: "opencode" });
+    fs.writeFileSync(path.join(dir, "no-session.json"), JSON.stringify({ at: T0, host: "codex" }));
+    fs.writeFileSync(path.join(dir, `${AG}.json`), "{not json");
+
+    const hooks = readHostHooks(dir);
+    expect(hooks).toContainEqual({ host: "cursor", session: CX });
+    expect(hooks).toContainEqual({ host: "opencode", session: OC });
+    expect(hooks.some((h) => h.session === CL)).toBe(false);
+    expect(hooks.some((h) => h.session === AG)).toBe(false);
+
+    const walk = ["/bin/zsh", CLAUDE_APP];
+    // The cursor record names CX, but CX is the Codex variable's id: it confirms nothing.
+    expect(
+      hostChat({ CLAUDE_CODE_SESSION_ID: CL, CODEX_THREAD_ID: CX }, { ancestry: walk, hooks }),
+    ).toEqual({ platform: "claude-code", id: CL });
+    // The opencode record names OPENCODE_SESSION_ID's id: it confirms that variable.
+    expect(
+      hostChat({ CLAUDE_CODE_SESSION_ID: CL, OPENCODE_SESSION_ID: OC }, { ancestry: walk, hooks }),
+    ).toEqual({ platform: "opencode", id: OC });
+    // A missing state dir reads as no records.
+    expect(readHostHooks(path.join(dir, "missing"))).toEqual([]);
+  });
+});
+
+// ---------------------------------------------------------------------------
+// modelsBlock — host, model and effort of the run's main chat and each subagent prompt
+// ---------------------------------------------------------------------------
+
+/**
+ * `modelsBlock({ rows, startMs, endMs, chat?, root, home, repo?, issue? })`: `rows` = the run's
+ * status rows (`runStatusRows`), `chat` = the closing chat (`hostChat`), `root` = the checkout
+ * whose installed agent files `configuredModel` reads, `home` = where `shared/chats.ts` lists
+ * chats, `repo` / `issue` = what a chat must name to be linked by time (`matched`).
+ */
+describe("modelsBlock", TIMEOUT, () => {
+  const MT0 = Date.parse("2026-10-24T10:00:00.000Z");
+  const mAt = (min: number) => new Date(MT0 + min * 60_000).toISOString();
+  const mMs = (min: number) => MT0 + min * 60_000;
+  const SID = "5e5e5e5e-1111-2222-3333-444455556666";
+  /** The build run's status rows as the close reads them: its start, then one session row per chat. */
+  const runRows = (...sessions: Array<[string, string]>) => {
+    const file = path.join(tmp(), "status.jsonl");
+    const written = [
+      { type: "workflow-started", workflow: "build", at: mAt(0) },
+      ...sessions.map(([platform, id], i) => ({
+        type: "session",
+        workflow: "build",
+        at: mAt(0.1 + i * 0.01),
+        platform,
+        session: chatFingerprint(platform, id),
+      })),
+    ];
+    fs.writeFileSync(file, written.map((r) => JSON.stringify(r) + "\n").join(""));
+    return runStatusRows(readStatusEvents(file), "build", mAt(0));
+  };
+  const line = (o: unknown) => JSON.stringify(o) + "\n";
+  const assistant = (
+    min: number,
+    id: string,
+    model: string,
+    effort: string | undefined,
+    content: unknown[] = [{ type: "text", text: "ok" }],
+  ) =>
+    line({
+      type: "assistant",
+      timestamp: mAt(min),
+      ...(effort === undefined ? {} : { effort }),
+      message: {
+        id,
+        model,
+        usage: { input_tokens: 1, cache_read_input_tokens: 1, output_tokens: 1 },
+        content,
+      },
+    });
+  const user = (min: number, text: string, cwd: string) =>
+    line({ type: "user", timestamp: mAt(min), cwd, message: { role: "user", content: text } });
+  const agentCall = (id: string, subagentType: string | undefined) => ({
+    type: "tool_use",
+    id,
+    name: "Agent",
+    input: {
+      description: "run a step",
+      prompt: "Follow your agent file.",
+      ...(subagentType === undefined ? {} : { subagent_type: subagentType }),
+    },
+  });
+  /** A Claude Code chat `sid` under `home`, with its subagents (name, agent type, body). */
+  function claudeChat(
+    home: string,
+    sid: string,
+    main: string,
+    subs: Array<{ name: string; type?: string; body: string }> = [],
+  ) {
+    const proj = path.join(home, ".claude", "projects", "-repo");
+    fs.mkdirSync(path.join(proj, sid, "subagents"), { recursive: true });
+    fs.writeFileSync(path.join(proj, `${sid}.jsonl`), main);
+    for (const s of subs) {
+      fs.writeFileSync(path.join(proj, sid, "subagents", `${s.name}.jsonl`), s.body);
+      if (s.type !== undefined)
+        fs.writeFileSync(
+          path.join(proj, sid, "subagents", `${s.name}.meta.json`),
+          JSON.stringify({ agentType: s.type }),
+        );
+    }
+  }
+  const entry = (
+    role: "main" | "subagent",
+    host: string,
+    model: string | null,
+    effort: string | null,
+    agent: string | null,
+    source: "read" | "matched" | "configured",
+  ) => ({ role, host, model, effort, agent, source });
+
+  it("modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read", () => {
+    const home = tmp();
+    const root = tmp();
+    claudeChat(
+      home,
+      SID,
+      user(0.5, "/bkit-build 12", "/repo") +
+        // Before the run: never counted.
+        assistant(-30, "m0", "claude-haiku-5-5", "low") +
+        assistant(1, "m1", "claude-opus-5-5", "high") +
+        assistant(2, "m2", "claude-sonnet-5-5", "low") +
+        assistant(3, "m3", "claude-opus-5-5", "high"),
+      [
+        {
+          name: "agent-a",
+          type: "bkit-build-plan-tests",
+          body: assistant(4, "a1", "claude-sonnet-5-5", "medium"),
+        },
+        {
+          name: "agent-b",
+          type: "bkit-build-plan-verify",
+          body: assistant(5, "b1", "claude-opus-5-5", "high"),
+        },
+        // No meta file: the host names no agent.
+        { name: "agent-c", body: assistant(6, "c1", "claude-haiku-5-5", undefined) },
+        // Ran before the run: no entry.
+        { name: "agent-d", type: "bkit-plan-tasks", body: assistant(-20, "d1", "x", "low") },
+      ],
+    );
+    const models = modelsBlock({
+      rows: runRows(["claude-code", SID]),
+      startMs: mMs(0),
+      endMs: mMs(60),
+      root,
+      home,
+    });
+    expect(models).toHaveLength(4);
+    expect(models).toEqual(
+      expect.arrayContaining([
+        entry("main", "claude-code", "claude-opus-5-5", "high", null, "read"),
+        entry(
+          "subagent",
+          "claude-code",
+          "claude-sonnet-5-5",
+          "medium",
+          "bkit-build-plan-tests",
+          "read",
+        ),
+        entry(
+          "subagent",
+          "claude-code",
+          "claude-opus-5-5",
+          "high",
+          "bkit-build-plan-verify",
+          "read",
+        ),
+        entry("subagent", "claude-code", "claude-haiku-5-5", null, null, "read"),
+      ]),
+    );
+    expect(models.filter((m) => m.role === "main")).toHaveLength(1);
+    // No raw chat id lands in the block.
+    expect(JSON.stringify(models)).not.toContain(SID);
+  });
+
+  it("a chat found only by repo, issue and time is marked matched", () => {
+    const home = tmp();
+    const repoDir = tmp();
+    git(repoDir, "init", "-q");
+    git(repoDir, "remote", "add", "origin", "git@github.com:acme/widget.git");
+    const OTHER = "6f6f6f6f-1111-2222-3333-444455556666";
+    // Named by the run's session row: read.
+    claudeChat(
+      home,
+      SID,
+      user(0.5, "hello", repoDir) + assistant(1, "m1", "claude-opus-5-5", "high"),
+    );
+    // Named by nothing, but started /bkit-build 12 in acme/widget inside the run: matched.
+    claudeChat(
+      home,
+      OTHER,
+      user(
+        2,
+        "<command-name>/bkit-build</command-name>\n<command-args>12</command-args>",
+        repoDir,
+      ) + assistant(3, "o1", "claude-sonnet-5-5", "medium"),
+      [
+        {
+          name: "agent-a",
+          type: "bkit-build-plan-tests",
+          body: assistant(4, "oa1", "claude-sonnet-5-5", "low"),
+        },
+      ],
+    );
+    const models = modelsBlock({
+      rows: runRows(["claude-code", SID]),
+      startMs: mMs(0),
+      endMs: mMs(60),
+      root: tmp(),
+      home,
+      repo: "acme/widget",
+      issue: 12,
+    });
+    expect(models).toEqual(
+      expect.arrayContaining([
+        entry("main", "claude-code", "claude-opus-5-5", "high", null, "read"),
+        entry("main", "claude-code", "claude-sonnet-5-5", "medium", null, "matched"),
+        entry(
+          "subagent",
+          "claude-code",
+          "claude-sonnet-5-5",
+          "low",
+          "bkit-build-plan-tests",
+          "matched",
+        ),
+      ]),
+    );
+    expect(models).toHaveLength(3);
+    // Without the repo and issue, the unnamed chat is not the run's.
+    const named = modelsBlock({
+      rows: runRows(["claude-code", SID]),
+      startMs: mMs(0),
+      endMs: mMs(60),
+      root: tmp(),
+      home,
+    });
+    expect(named).toEqual([entry("main", "claude-code", "claude-opus-5-5", "high", null, "read")]);
+  });
+
+  it("a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not", () => {
+    const home = tmp();
+    const root = tmp();
+    write(
+      root,
+      ".claude/agents/bkit-build-plan-tests.md",
+      "---\nname: bkit-build-plan-tests\ndescription: Writes planned tests.\neffort: medium\nmodel: claude-sonnet-5-5\n---\n\nBody.\n",
+    );
+    write(
+      root,
+      ".claude/agents/bkit-build-plan-verify.md",
+      "---\nname: bkit-build-plan-verify\ndescription: Verifies.\neffort: high\nmodel: claude-opus-5-5\n---\n\nBody.\n",
+    );
+    claudeChat(
+      home,
+      SID,
+      user(0.5, "/bkit-build 12", "/repo") +
+        assistant(1, "m1", "claude-opus-5-5", "high", [
+          agentCall("t1", "bkit-build-plan-tests"),
+          agentCall("t2", "bkit-build-plan-verify"),
+          // No agent named: nothing can say what it ran.
+          agentCall("t3", undefined),
+        ]),
+      // Only the verify subagent's chat is on disk.
+      [
+        {
+          name: "agent-v",
+          type: "bkit-build-plan-verify",
+          body: assistant(2, "v1", "claude-opus-5-5", "xhigh"),
+        },
+      ],
+    );
+    const models = modelsBlock({
+      rows: runRows(["claude-code", SID]),
+      startMs: mMs(0),
+      endMs: mMs(60),
+      root,
+      home,
+    });
+    expect(models).toEqual(
+      expect.arrayContaining([
+        entry("main", "claude-code", "claude-opus-5-5", "high", null, "read"),
+        entry(
+          "subagent",
+          "claude-code",
+          "claude-opus-5-5",
+          "xhigh",
+          "bkit-build-plan-verify",
+          "read",
+        ),
+        entry(
+          "subagent",
+          "claude-code",
+          "claude-sonnet-5-5",
+          "medium",
+          "bkit-build-plan-tests",
+          "configured",
+        ),
+      ]),
+    );
+    expect(models).toHaveLength(3);
+    // The verify call's chat was read, so it gets no configured entry of its own.
+    expect(models.filter((m) => m.source === "configured")).toHaveLength(1);
+  });
+
+  // Antigravity conversations: SQLite databases holding protobuf, as `shared/chats.ts` reads them.
+  const varint = (n: number) => {
+    const out: number[] = [];
+    do {
+      let b = n % 128;
+      n = Math.floor(n / 128);
+      if (n) b |= 128;
+      out.push(b);
+    } while (n);
+    return Buffer.from(out);
+  };
+  type Field = [number, number | string | Buffer];
+  const pb = (...fields: Field[]): Buffer =>
+    Buffer.concat(
+      fields.map(([f, v]) => {
+        if (typeof v === "number") return Buffer.concat([varint(f * 8), varint(v)]);
+        const b = Buffer.isBuffer(v) ? v : Buffer.from(String(v));
+        return Buffer.concat([varint(f * 8 + 2), varint(b.length), b]);
+      }),
+    );
+  const pbTime = (t: number): Buffer => pb([1, Math.floor(t / 1000)], [2, (t % 1000) * 1e6]);
+  /** One conversation `<home>/.gemini/antigravity/conversations/<id>.db`, one model call at minute 2. */
+  function agyConversation(
+    home: string,
+    id: string,
+    o: { model: string; label?: string; spawner?: string; brief?: string },
+  ) {
+    const file = path.join(home, ".gemini", "antigravity", "conversations", `${id}.db`);
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    const db = new DatabaseSync(file);
+    db.exec(`create table steps (idx integer primary key, step_type integer, status integer, has_subtrajectory numeric, metadata blob,
+        error_details blob, permissions blob, task_details blob, render_info blob, step_payload blob, step_format integer);
+      create table gen_metadata (idx integer primary key, data blob, size integer);
+      create table trajectory_metadata_blob (id text primary key, data blob)`);
+    db.prepare("insert into trajectory_metadata_blob values ('main', ?)").run(
+      pb([2, pbTime(mMs(0.5))], [6, id]),
+    );
+    const step = db.prepare(
+      "insert into steps (idx, step_type, status, metadata, step_payload) values (?, ?, 3, ?, ?)",
+    );
+    step.run(0, 14, pb([1, pbTime(mMs(1))]), pb([19, pb([2, "go"])]));
+    const briefPay =
+      o.spawner === undefined
+        ? pb([19, pb([2, "hi"])])
+        : pb([114, pb([4, pb([3, o.spawner], [4, o.brief ?? ""])])]);
+    step.run(1, o.spawner === undefined ? 14 : 101, pb([1, pbTime(mMs(1.5))]), briefPay);
+    step.run(2, 15, pb([1, pbTime(mMs(2))]), pb([20, pb([3, "done"])]));
+    const inner: Field[] = [
+      [19, o.model],
+      ...(o.label === undefined ? [] : ([[21, o.label]] as Field[])),
+      [4, pb([2, 100], [3, 10], [5, 50])],
+      [2, 2],
+    ];
+    db.prepare("insert into gen_metadata values (0, ?, 0)").run(pb([1, pb(...inner)], [2, 2]));
+    db.close();
+  }
+  const agentPath = (name: string) => `.agents/plugins/bkit/agents/${name}.md`;
+
+  it("Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty", () => {
+    const home = tmp();
+    const MAIN = "a0a0a0a0-1111-2222-3333-444455556666";
+    agyConversation(home, MAIN, { model: "gemini-3.5-pro", label: "Gemini 3.5 Pro (High)" });
+    agyConversation(home, "a1a1a1a1-1111-2222-3333-444455556666", {
+      model: "gemini-3.5-flash-medium",
+      spawner: MAIN,
+      brief: `Read and follow ${agentPath("bkit-build-plan-tests")}.`,
+    });
+    agyConversation(home, "a2a2a2a2-1111-2222-3333-444455556666", {
+      model: "gemini-3.5-flash-low",
+      spawner: MAIN,
+      brief: "Summarise the diff.",
+    });
+    agyConversation(home, "a3a3a3a3-1111-2222-3333-444455556666", {
+      model: "gemini-3.5-pro",
+      label: "Gemini 3.5 Pro (Medium)",
+      spawner: MAIN,
+      brief: `Read ${agentPath("bkit-build-plan-tests")} and ${agentPath("bkit-build-plan-verify")}.`,
+    });
+    const models = modelsBlock({
+      rows: runRows(["antigravity", MAIN]),
+      startMs: mMs(0),
+      endMs: mMs(60),
+      root: tmp(),
+      home,
+    });
+    expect(models).toEqual(
+      expect.arrayContaining([
+        entry("main", "antigravity", "gemini-3.5-pro", "high", null, "read"),
+        entry(
+          "subagent",
+          "antigravity",
+          "gemini-3.5-flash",
+          "medium",
+          "bkit-build-plan-tests",
+          "read",
+        ),
+        entry("subagent", "antigravity", "gemini-3.5-flash", "low", null, "read"),
+        entry("subagent", "antigravity", "gemini-3.5-pro", "medium", null, "read"),
+      ]),
+    );
+    expect(models).toHaveLength(4);
+
+    // A main conversation whose database and transcript cannot be read: the host is still
+    // known from the run's session row; model and effort stay empty.
+    const badHome = tmp();
+    const BAD = "b0b0b0b0-1111-2222-3333-444455556666";
+    write(badHome, `.gemini/antigravity/conversations/${BAD}.db`, "this is not a database");
+    const unread = modelsBlock({
+      rows: runRows(["antigravity", BAD]),
+      startMs: mMs(0),
+      endMs: mMs(60),
+      root: tmp(),
+      home: badHome,
+    });
+    expect(unread).toEqual([entry("main", "antigravity", null, null, null, "read")]);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 189818a8d..ef8614ade 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -16,14 +16,26 @@ import {
   type ContextBlock,
   LineCounts,
   LinesBlock,
+  type ModelEntry,
   PlanBlock,
   PlanTask,
   StepsBlock,
   type TelemetryEvent,
   type TimeBlock,
 } from "../../ledgers/telemetry.js";
-import { listChatsSync, readChatSync, type ChatRecord } from "../../shared/chats.js";
-import { git } from "../lib.js";
+import { configuredModel } from "../../render/models.js";
+import { readDirNames, readJsonFile } from "../../shared/json.js";
+import {
+  listChatsSync,
+  PLATFORMS,
+  readChatSync,
+  type ChatContents,
+  type ChatEntry,
+  type ChatRecord,
+  type ModelCall,
+  type Platform,
+} from "../../shared/chats.js";
+import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
@@ -333,22 +345,111 @@ export function antigravityTranscripts(
 
 const SESSION_ID = /^[0-9A-Za-z][0-9A-Za-z_-]*$/;
 
+/** The variable each host sets to its chat id in the shells its chat runs. */
+const HOST_CHAT_VARS: ReadonlyArray<readonly [Platform, string]> = [
+  ["claude-code", "CLAUDE_CODE_SESSION_ID"],
+  ["codex", "CODEX_THREAD_ID"],
+  ["opencode", "OPENCODE_SESSION_ID"],
+  ["cursor", "CURSOR_CONVERSATION_ID"],
+  ["antigravity", "ANTIGRAVITY_CONVERSATION_ID"],
+];
+
+/** The host a process name belongs to, or undefined. */
+function platformOfProcess(name: string): Platform | undefined {
+  const n = path.basename(name).toLowerCase();
+  if (n.includes("claude")) return "claude-code";
+  if (n.includes("codex")) return "codex";
+  if (n.includes("opencode")) return "opencode";
+  if (n.includes("cursor")) return "cursor";
+  if (n.includes("antigravity") || n === "agy") return "antigravity";
+  return undefined;
+}
+
+/** A host's session-start record: the host it names and the session id it is keyed by. */
+export interface HostHook {
+  host: Platform;
+  session: string;
+}
+
+/** What `hostChat` decides by besides the environment. */
+export interface HostEvidence {
+  /** This process's ancestor names, nearest first (`readAncestry`). */
+  ancestry: readonly string[];
+  /** The session-start hooks' host records (`readHostHooks`). */
+  hooks: readonly HostHook[];
+}
+
+/** The dir the session-start hooks write one `<session id>.json` state file per session into. */
+export const hostHooksDir = () =>
+  path.join(
+    os.tmpdir(),
+    `bkit-rules-advisory${typeof process.getuid === "function" ? `-${process.getuid()}` : ""}`,
+  );
+
 /**
- * The chat a host runs this command in, or undefined when the host names none. Claude Code
- * sets `CLAUDE_CODE_SESSION_ID` and Antigravity 2.0 sets `ANTIGRAVITY_CONVERSATION_ID`; nothing
- * in this repo confirms a variable naming the chat on Codex, opencode or Cursor.
+ * The host records in the session-start hooks' state dir: each `<session id>.json` whose
+ * `host` names one of the five hosts. A missing dir or an unreadable file reads as none.
+ */
+export function readHostHooks(dir: string = hostHooksDir()): HostHook[] {
+  const names = readDirNames(dir);
+  if (!names.ok) return [];
+  const out: HostHook[] = [];
+  for (const name of names.names) {
+    if (!name.endsWith(".json")) continue;
+    const session = name.slice(0, -".json".length);
+    if (session === "no-session" || !SESSION_ID.test(session)) continue;
+    const body = readJsonFile(path.join(dir, name));
+    if (!body.ok) continue;
+    const host = (body.value as { host?: unknown } | null)?.host;
+    if (typeof host === "string" && (PLATFORMS as readonly string[]).includes(host))
+      out.push({ host: host as Platform, session });
+  }
+  return out;
+}
+
+/** The host's own chat-id variable, when set to a well-formed id. */
+function ownChatId(env: NodeJS.ProcessEnv, platform: Platform): string | undefined {
+  const name = HOST_CHAT_VARS.find(([p]) => p === platform)![1];
+  const id = env[name];
+  return id !== undefined && SESSION_ID.test(id) ? id : undefined;
+}
+
+/**
+ * The host this command runs in, and its chat when the host names one:
+ * 1. One chat-id variable a session-start hook record confirms (same host, same id).
+ * 2. Else the nearest host program among the parent processes, with only that host's own
+ *    variable read: a host started from another host's shell inherits the other's variable.
+ * 3. Else, with no host program found, the one host whose variable is set.
+ * 4. Else `unknown`.
+ * `evidence` defaults to this process's ancestry and the hooks' state dir.
  */
 export function hostChat(
   env: NodeJS.ProcessEnv,
-): { platform: "claude-code" | "antigravity"; id: string } | undefined {
-  const claudeId = env.CLAUDE_CODE_SESSION_ID;
-  if (claudeId !== undefined && claudeId !== "") {
-    return SESSION_ID.test(claudeId) ? { platform: "claude-code", id: claudeId } : undefined;
+  evidence?: HostEvidence,
+): { platform: Platform | "unknown"; id?: string } {
+  const { ancestry, hooks } = evidence ?? {
+    ancestry: readAncestry().map((a) => a.name),
+    hooks: readHostHooks(),
+  };
+  const confirmed = HOST_CHAT_VARS.flatMap(([platform]) => {
+    const id = ownChatId(env, platform);
+    return id !== undefined && hooks.some((h) => h.host === platform && h.session === id)
+      ? [{ platform, id }]
+      : [];
+  });
+  if (confirmed.length === 1) return confirmed[0]!;
+  for (const name of ancestry) {
+    const platform = platformOfProcess(name);
+    if (platform === undefined) continue;
+    const id = ownChatId(env, platform);
+    return id === undefined ? { platform } : { platform, id };
   }
-  const agyId = env.ANTIGRAVITY_CONVERSATION_ID;
-  return agyId !== undefined && SESSION_ID.test(agyId)
-    ? { platform: "antigravity", id: agyId }
-    : undefined;
+  const set = HOST_CHAT_VARS.filter(([p]) => ownChatId(env, p) !== undefined);
+  if (set.length === 1) {
+    const platform = set[0]![0];
+    return { platform, id: ownChatId(env, platform)! };
+  }
+  return { platform: "unknown" };
 }
 
 /**
@@ -490,6 +591,182 @@ export function agentContextBlock(
   );
 }
 
+/** What `modelsBlock` reads the run's hosts, models and efforts from. */
+export interface ModelsInput {
+  /** The run's status rows (`runStatusRows`): its `session` rows name its hosts and chats. */
+  rows: Row[];
+  startMs: number;
+  endMs: number;
+  /** The chat running the close (`hostChat`). */
+  chat?: { platform: string; id?: string };
+  /** The checkout whose installed agent files `configuredModel` reads. */
+  root: string;
+  /** Where `shared/chats.ts` lists chats. */
+  home: string;
+  /** What a chat must name to be linked by time (`matched`): the run's repo and issue. */
+  repo?: string;
+  issue?: number | null;
+  /** Reports a chat that could not be read; the run's entries for it stay empty. */
+  log?: (m: string) => void;
+}
+
+/** Whether a model call's time falls inside the run. */
+const inRun = (r: ModelCall, startMs: number, endMs: number) =>
+  r.time !== null && r.time >= startMs && r.time <= endMs;
+
+/**
+ * The model calls of one chat inside the run. A chat whose calls carry no time at all (the host
+ * keeps none) counts every call.
+ */
+function runCalls(records: readonly ChatRecord[], startMs: number, endMs: number): ModelCall[] {
+  const calls = records.filter((r): r is ModelCall => r.kind === "model-call");
+  if (calls.every((c) => c.time === null)) return calls;
+  return calls.filter((c) => inRun(c, startMs, endMs));
+}
+
+/** The model and effort of most calls; a tie goes to the pair called later. */
+function mostUsed(calls: readonly ModelCall[]): { model: string | null; effort: string | null } {
+  const tally = new Map<string, { n: number; last: number; i: number }>();
+  calls.forEach((c, i) => {
+    const key = JSON.stringify([c.model, c.effort]);
+    const t = tally.get(key) ?? { n: 0, last: -Infinity, i };
+    t.n++;
+    t.last = Math.max(t.last, c.time ?? -Infinity);
+    t.i = i;
+    tally.set(key, t);
+  });
+  let best: [string, { n: number; last: number; i: number }] | undefined;
+  for (const entry of tally) {
+    const [, t] = entry;
+    if (
+      best === undefined ||
+      t.n > best[1].n ||
+      (t.n === best[1].n && (t.last > best[1].last || (t.last === best[1].last && t.i > best[1].i)))
+    )
+      best = entry;
+  }
+  if (best === undefined) return { model: null, effort: null };
+  const [model, effort] = JSON.parse(best[0]) as [string | null, string | null];
+  return { model, effort };
+}
+
+/** The agents the main chat's subagent-starting calls name, one per call made inside the run. */
+function agentCallsInRun(records: readonly ChatRecord[], startMs: number, endMs: number) {
+  const out: string[] = [];
+  let at: number | null = null;
+  for (const r of records) {
+    if (r.kind === "time") at = r.time;
+    else if (r.kind === "model-call" && r.time !== null) at = r.time;
+    else if (r.kind === "tool-call" && r.agent !== null && at !== null)
+      if (at >= startMs && at <= endMs) out.push(r.agent);
+  }
+  return out;
+}
+
+/**
+ * The run's host, model and effort, for the main chat and each subagent prompt:
+ * - The run's chats are those `listChatsSync` links to it: by the run's `session` fingerprints
+ *   or the closing chat's id (`read`), else by repo, issue and time (`matched`).
+ * - Each linked chat gives one `main` entry, with the model and effort of most of its model
+ *   calls inside the run, and one `subagent` entry per subagent chat with a model call inside the
+ *   run, with that chat's model, effort and agent.
+ * - A subagent call in a main chat whose subagent chat was not read gets a `configured` entry
+ *   from the agent file installed for that host (`configuredModel`); a call naming no agent
+ *   gets none.
+ * - A host the run's `session` rows or the closing chat name, with no chat read, gets a `main`
+ *   entry with model and effort empty.
+ * Never throws: a chat that cannot be read leaves its fields empty.
+ */
+export function modelsBlock(o: ModelsInput): ModelEntry[] {
+  const { startMs, endMs } = o;
+  const sessions = runChats(o.rows);
+  const chatId =
+    o.chat?.id !== undefined && o.chat.platform !== "unknown"
+      ? { platform: o.chat.platform, id: o.chat.id }
+      : undefined;
+  const matchable = o.repo !== undefined && o.repo !== "" && typeof o.issue === "number";
+  let entries: ChatEntry[] = [];
+  if (sessions.length > 0 || chatId !== undefined || matchable) {
+    try {
+      entries = listChatsSync(o.home, {
+        run: {
+          sessions,
+          ...(chatId === undefined ? {} : { chat: chatId }),
+          ...(matchable ? { repo: o.repo, issue: o.issue, start: startMs, end: endMs } : {}),
+        },
+      });
+    } catch (err) {
+      o.log?.(`[bkit-telemetry] chats not listed: ${(err as Error).message}`);
+    }
+  }
+  const out: ModelEntry[] = [];
+  const found = new Set<string>();
+  for (const entry of entries) {
+    const host = entry.platform;
+    const source = entry.link ?? "read";
+    found.add(chatFingerprint(host, entry.id));
+    found.add(host);
+    let chat: ChatContents = { main: [], subs: [] };
+    try {
+      chat = readChatSync(entry);
+    } catch (err) {
+      o.log?.(`[bkit-telemetry] ${host} chat not read: ${(err as Error).message}`);
+    }
+    out.push({
+      role: "main",
+      host,
+      ...mostUsed(runCalls(chat.main, startMs, endMs)),
+      agent: null,
+      source,
+    });
+    const readAgents = new Map<string, number>();
+    for (const sub of chat.subs) {
+      const calls = runCalls(sub.records, startMs, endMs);
+      if (calls.length === 0) continue;
+      out.push({ role: "subagent", host, ...mostUsed(calls), agent: sub.agent, source });
+      if (sub.agent !== null) readAgents.set(sub.agent, (readAgents.get(sub.agent) ?? 0) + 1);
+    }
+    for (const agent of agentCallsInRun(chat.main, startMs, endMs)) {
+      const left = readAgents.get(agent) ?? 0;
+      if (left > 0) {
+        readAgents.set(agent, left - 1);
+        continue;
+      }
+      const configured = configuredModel(o.root, host, agent);
+      out.push({
+        role: "subagent",
+        host,
+        model: configured?.model ?? null,
+        effort: configured?.effort ?? null,
+        agent,
+        source: "configured",
+      });
+    }
+  }
+  const named = [
+    ...(o.rows as Array<Record<string, unknown>>)
+      .filter((r) => r.type === "session")
+      .map((r) => ({ host: str(r.platform), session: str(r.session) })),
+    ...(o.chat === undefined
+      ? []
+      : [
+          {
+            host: o.chat.platform,
+            session: chatId === undefined ? null : chatFingerprint(chatId.platform, chatId.id),
+          },
+        ]),
+  ];
+  for (const { host, session } of named) {
+    if (host === null || host === "unknown") continue;
+    const key = session ?? host;
+    if (found.has(key)) continue;
+    found.add(key);
+    found.add(host);
+    out.push({ role: "main", host, model: null, effort: null, agent: null, source: "read" });
+  }
+  return out;
+}
+
 /**
  * After the close's CI dispatch: append the run's `outcome` row again with the
  * dispatch added to `ci`, and `ending` `close-failed` when CI never started
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index e40c35c59..3e9815706 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -2,6 +2,7 @@ import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
+import { DatabaseSync } from "node:sqlite";
 
 import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
@@ -63,7 +64,15 @@ afterEach(() => {
 const WORKFLOWS_DIR = path.resolve(__dirname, "../../../workflows");
 
 const dirs: string[] = [];
+// The close reads every host's chats under HOME to fill `outcome.models`: each test gets an
+// empty HOME, so no test reads (or matches its run to) the developer's real chats.
+beforeEach(() => {
+  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-empty-home-")));
+  dirs.push(home);
+  vi.stubEnv("HOME", home);
+});
 afterEach(() => {
+  vi.unstubAllEnvs();
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
 
@@ -144,6 +153,39 @@ const wf = (verb: string, workflow: string, ...extra: string[]) => [
   ...extra,
 ];
 
+/** Every host's chat-id variable; a test sets the ones its host would. */
+const HOST_ID_VARS = [
+  "CLAUDE_CODE_SESSION_ID",
+  "CODEX_THREAD_ID",
+  "OPENCODE_SESSION_ID",
+  "CURSOR_CONVERSATION_ID",
+  "ANTIGRAVITY_CONVERSATION_ID",
+];
+
+/**
+ * Make this process look launched by `ancestry` (names, nearest first): a `ps` first on PATH
+ * prints that parent chain from `process.ppid`, and TMPDIR points at an empty folder, so no
+ * session-start hook record is found. Every host chat-id variable is cleared; set the ones
+ * the host under test would set after calling this. Undone by `vi.unstubAllEnvs()`. The `ps`
+ * runs once first, untimed: macOS can take over 250 ms to start a program it has not run
+ * before, which would hit `readAncestry`'s limit.
+ */
+function launchedBy(ancestry: string[]): void {
+  const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ps-")));
+  const tmpRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-hooks-")));
+  dirs.push(bin, tmpRoot);
+  const start = "Sat Dec 12 10:00:00 2026";
+  const pids = [process.ppid, ...ancestry.slice(1).map((_, i) => 700_001 + i)];
+  const lines = ancestry.map((name, i) => `${pids[i]} ${pids[i + 1] ?? 1} ${start} ${name}`);
+  fs.writeFileSync(path.join(bin, "ps"), `#!/bin/sh\ncat <<'PS'\n${lines.join("\n")}\nPS\n`, {
+    mode: 0o755,
+  });
+  spawnSync(path.join(bin, "ps"), { encoding: "utf-8" });
+  vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
+  vi.stubEnv("TMPDIR", tmpRoot);
+  for (const name of HOST_ID_VARS) vi.stubEnv(name, "");
+}
+
 /**
  * A Linear GraphQL stub: `commentCreate` appends to the issue's comments and to the
  * returned `sent`; any other query answers the issue with those comments.
@@ -262,7 +304,7 @@ describe("bkit workflows start", () => {
     expect(r.json).toMatchObject({ resumed: false, run: 1 });
     expect(r.json.lock.month).toBe(M);
     expect(fs.existsSync(r.json.lock.path)).toBe(true);
-    expect(rows(statusOf(cwd))).toEqual([
+    expect(rows(statusOf(cwd)).filter((x) => x.type !== "session")).toEqual([
       {
         type: "workflow-started",
         workflow: "build",
@@ -314,7 +356,7 @@ describe("bkit workflows start", () => {
     const r = await run(cwd, wf("start", "build", "--lock-held", `--token=${lock.json.token}`));
     expect(r.code).toBe(0);
     expect(r.json).toMatchObject({ resumed: true, row: null, run: 1 });
-    expect(rows(statusOf(cwd))).toHaveLength(1);
+    expect(rows(statusOf(cwd)).filter((x) => x.type !== "session")).toHaveLength(1);
   });
 
   it("resumes the workflow's own IN_PROGRESS run when another workflow's run came after it", async () => {
@@ -338,7 +380,7 @@ describe("bkit workflows start", () => {
     const r = await run(cwd, wf("start", "build", "--lock-held", `--token=${lock.json.token}`));
     expect(r.code).toBe(0);
     expect(r.json).toMatchObject({ resumed: true, row: null, run: 1 });
-    expect(rows(statusOf(cwd))).toHaveLength(3);
+    expect(rows(statusOf(cwd)).filter((x) => x.type !== "session")).toHaveLength(3);
   });
 
   describe("start records the chat that runs the workflow", () => {
@@ -352,6 +394,7 @@ describe("bkit workflows start", () => {
 
     it("writes one session row per chat; a resume in the same chat adds none", async () => {
       const cwd = repo();
+      launchedBy(["/bin/zsh", "/usr/local/bin/claude"]);
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", A);
       const token = `--token=${(await run(cwd, wf("start", "build"))).json.lock.token}`;
       expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
@@ -375,22 +418,26 @@ describe("bkit workflows start", () => {
           { type: "workflow-done", workflow: "build", at: "2026-07-01T01:00:00Z" },
         ]),
       );
+      launchedBy(["/bin/zsh", "/usr/local/bin/claude"]);
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", A);
       await run(cwd, wf("start", "build"));
       expect(sessions(cwd)).toHaveLength(2);
     });
 
-    it("writes none outside Claude Code", async () => {
+    it("names the host with no session field when the host sets no chat-id variable", async () => {
       const cwd = repo();
-      vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
-      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
+      launchedBy(["/bin/zsh", "/usr/local/bin/claude"]);
       await run(cwd, wf("start", "build"));
-      expect(sessions(cwd)).toEqual([]);
+      const written = sessions(cwd);
+      expect(written).toEqual([
+        expect.objectContaining({ workflow: "build", platform: "claude-code" }),
+      ]);
+      expect(written[0]).not.toHaveProperty("session");
     });
 
     it("writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set", async () => {
       const cwd = repo();
-      vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
+      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
       vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", A);
       const token = `--token=${(await run(cwd, wf("start", "build"))).json.lock.token}`;
       expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
@@ -403,6 +450,51 @@ describe("bkit workflows start", () => {
       ]);
       expect(JSON.stringify(rows(statusOf(cwd)))).not.toContain(A);
     });
+
+    it("workflows start writes a session row with platform unknown when no host is found", async () => {
+      const cwd = repo();
+      launchedBy(["/bin/sh", "/bin/zsh", "/usr/sbin/sshd"]);
+      const start = await run(cwd, wf("start", "build"));
+      expect(start.code).toBe(0);
+      const written = sessions(cwd);
+      expect(written).toEqual([
+        expect.objectContaining({ type: "session", workflow: "build", platform: "unknown" }),
+      ]);
+      expect(written[0]).not.toHaveProperty("session");
+      // A resume that still finds no host adds no second row.
+      const token = `--token=${start.json.lock.token}`;
+      expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
+      expect(sessions(cwd)).toHaveLength(1);
+    });
+
+    it("a run resumed in another host gets a second session row naming that host", async () => {
+      const cwd = repo();
+      const CX = "019a0b0c-1111-7222-8333-444455556666";
+      launchedBy(["/bin/zsh", "/Applications/Claude.app/Contents/MacOS/claude"]);
+      vi.stubEnv("CLAUDE_CODE_SESSION_ID", A);
+      const start = await run(cwd, wf("start", "build"));
+      expect(start.code).toBe(0);
+      // Codex opened from a shell of that Claude Code chat: it inherits CLAUDE_CODE_SESSION_ID.
+      launchedBy([
+        "/bin/zsh",
+        "/opt/homebrew/bin/codex",
+        "/bin/zsh",
+        "/Applications/Claude.app/Contents/MacOS/claude",
+      ]);
+      vi.stubEnv("CLAUDE_CODE_SESSION_ID", A);
+      vi.stubEnv("CODEX_THREAD_ID", CX);
+      const token = `--token=${start.json.lock.token}`;
+      expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
+      expect(sessions(cwd)).toEqual([
+        expect.objectContaining({ workflow: "build", platform: "claude-code", session: fp(A) }),
+        expect.objectContaining({
+          workflow: "build",
+          platform: "codex",
+          session: chatFingerprint("codex", CX),
+        }),
+      ]);
+      expect(JSON.stringify(rows(statusOf(cwd)))).not.toContain(CX);
+    });
   });
 
   it("opens the next run after a finished one, and after another workflow's run", async () => {
@@ -428,7 +520,11 @@ describe("bkit workflows start", () => {
     expect(r.code).toBe(0);
     expect(r.json.file).toBe(statusOf(wt));
     expect(r.json.lock.path).toBe(path.join(cwd, REL, ".lock"));
-    expect(rows(statusOf(wt)).at(-1)).toMatchObject({
+    expect(
+      rows(statusOf(wt))
+        .filter((x) => x.type !== "session")
+        .at(-1),
+    ).toMatchObject({
       type: "workflow-started",
       workflow: "ship",
     });
@@ -1053,7 +1149,13 @@ describe("bkit workflows fail", () => {
     const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--max-exceeded"));
     expect(r.code).toBe(0);
     expect(r.json).toMatchObject({ row: null, lock: null, sentinels: [], handoverNeeded: false });
-    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({ type: "workflow-started" });
+    expect(
+      rows(statusOf(cwd))
+        .filter((x) => x.type !== "session")
+        .at(-1),
+    ).toMatchObject({
+      type: "workflow-started",
+    });
     expect(fs.existsSync(started.json.lock.path)).toBe(true);
     expect(fs.existsSync(path.join(cwd, REL, ".rebase-failed"))).toBe(true);
   });
@@ -2039,6 +2141,7 @@ describe("bkit workflows close", () => {
         fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
       );
       dirs.push(appDataDir);
+      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
       vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
       vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
       const cwd = repo();
@@ -2082,6 +2185,179 @@ describe("bkit workflows close", () => {
     });
   });
 
+  describe("outcome.models", () => {
+    const CL = "0c0c0c0c-1111-2222-3333-444455556666";
+    const AG = "0a9a9a9a-1111-2222-3333-444455556666";
+    /** A home folder `shared/chats.ts` reads instead of the real one; the close runs in no host. */
+    function isolatedHome(): string {
+      const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-home-")));
+      dirs.push(home);
+      launchedBy(["/bin/sh", "/bin/zsh", "/usr/sbin/sshd"]);
+      vi.stubEnv("HOME", home);
+      vi.stubEnv("CLAUDE_CONFIG_DIR", "");
+      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", "");
+      return home;
+    }
+    const sessionRow = (workflow: string, at: string, platform: string, id: string) => ({
+      type: "session",
+      workflow,
+      at,
+      platform,
+      session: chatFingerprint(platform, id),
+    });
+    const outcomeOf = (cwd: string, workflow: string) =>
+      statsOf(cwd).find(
+        (x) =>
+          x.kind === "outcome" &&
+          (x.by as { workflow?: string } | undefined)?.workflow === workflow,
+      );
+    /** The hosts an outcome row's `models` entries name. */
+    const hostsOf = (outcome: Record<string, unknown> | undefined) =>
+      ((outcome?.models ?? []) as Array<{ host: string }>).map((m) => m.host);
+
+    it("two runs in one status file each record their own host in outcome.models", async () => {
+      const home = isolatedHome();
+      const claudeProject = path.join(home, ".claude", "projects", "-repo");
+      fs.mkdirSync(claudeProject, { recursive: true });
+      fs.writeFileSync(
+        path.join(claudeProject, `${CL}.jsonl`),
+        jsonl([
+          {
+            type: "assistant",
+            timestamp: "2021-01-01T00:00:00.000Z",
+            effort: "high",
+            message: { id: "m1", model: "claude-opus-5-5", usage: { input_tokens: 1 } },
+          },
+        ]),
+      );
+      const agyLogs = path.join(home, ".gemini", "antigravity", "brain", AG, ".system_generated");
+      fs.mkdirSync(path.join(agyLogs, "logs"), { recursive: true });
+      fs.writeFileSync(
+        path.join(agyLogs, "logs", "transcript.jsonl"),
+        jsonl([
+          {
+            type: "PLANNER_RESPONSE",
+            created_at: "2021-01-01T00:00:00.000Z",
+            model: "gemini-3.5-pro-high",
+            input_tokens: 10,
+            cache_read_tokens: 1,
+            output_tokens: 1,
+          },
+        ]),
+      );
+      // A build run in Claude Code and a design run in Antigravity, open at the same time.
+      const cwd = closable("build");
+      const base = git(cwd, "rev-list", "--max-parents=0", "HEAD");
+      fs.appendFileSync(
+        statusOf(cwd),
+        jsonl([
+          sessionRow("build", "2020-01-01T00:00:01Z", "claude-code", CL),
+          {
+            type: "workflow-started",
+            workflow: "design",
+            at: "2020-01-01T00:00:02Z",
+            parentSha: base,
+          },
+          sessionRow("design", "2020-01-01T00:00:03Z", "antigravity", AG),
+        ]),
+      );
+
+      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
+      const build = outcomeOf(cwd, "build");
+      expect(validate(build)).toEqual({ ok: true });
+      expect(build?.models).toEqual(
+        expect.arrayContaining([
+          {
+            role: "main",
+            host: "claude-code",
+            model: "claude-opus-5-5",
+            effort: "high",
+            agent: null,
+            source: "read",
+          },
+        ]),
+      );
+      expect(hostsOf(build)).not.toContain("antigravity");
+
+      expect((await run(cwd, wf("close", "design"))).code).toBe(0);
+      const design = outcomeOf(cwd, "design");
+      expect(validate(design)).toEqual({ ok: true });
+      expect(design?.models).toEqual(
+        expect.arrayContaining([
+          {
+            role: "main",
+            host: "antigravity",
+            model: "gemini-3.5-pro",
+            effort: "high",
+            agent: null,
+            source: "read",
+          },
+        ]),
+      );
+      expect(hostsOf(design)).not.toContain("claude-code");
+    });
+
+    it("an unreadable chat file never fails the close and the outcome row is still written", async () => {
+      const home = isolatedHome();
+      // A Claude Code chat file nobody can read.
+      const claudeProject = path.join(home, ".claude", "projects", "-repo");
+      fs.mkdirSync(claudeProject, { recursive: true });
+      const claudeFile = path.join(claudeProject, `${CL}.jsonl`);
+      fs.writeFileSync(claudeFile, "{not json\n");
+      fs.chmodSync(claudeFile, 0o000);
+      // An Antigravity conversation database another process holds an exclusive lock on.
+      const dbFile = path.join(home, ".gemini", "antigravity", "conversations", `${AG}.db`);
+      fs.mkdirSync(path.dirname(dbFile), { recursive: true });
+      const lock = new DatabaseSync(dbFile);
+      lock.exec(
+        "create table steps (idx integer primary key, step_type integer, status integer, metadata blob, step_payload blob); create table gen_metadata (idx integer primary key, data blob, size integer)",
+      );
+      lock.exec(
+        "PRAGMA locking_mode=EXCLUSIVE; BEGIN EXCLUSIVE; insert into gen_metadata values (0, x'00', 0)",
+      );
+      try {
+        const cwd = closable("build");
+        fs.appendFileSync(
+          statusOf(cwd),
+          jsonl([
+            sessionRow("build", "2020-01-01T00:00:01Z", "claude-code", CL),
+            sessionRow("build", "2020-01-01T00:00:02Z", "antigravity", AG),
+          ]),
+        );
+        const r = await run(cwd, wf("close", "build"));
+        expect(r.code, r.err).toBe(0);
+        const outcome = outcomeOf(cwd, "build");
+        expect(outcome).toBeDefined();
+        expect(validate(outcome)).toEqual({ ok: true });
+        // The hosts are known from the run's session rows; nothing read leaves the rest empty.
+        expect(outcome?.models).toEqual(
+          expect.arrayContaining([
+            {
+              role: "main",
+              host: "claude-code",
+              model: null,
+              effort: null,
+              agent: null,
+              source: "read",
+            },
+            {
+              role: "main",
+              host: "antigravity",
+              model: null,
+              effort: null,
+              agent: null,
+              source: "read",
+            },
+          ]),
+        );
+      } finally {
+        lock.exec("ROLLBACK");
+        lock.close();
+        fs.chmodSync(claudeFile, 0o600);
+      }
+    });
+  });
+
   it("writes workflow-done and schema-valid counter + outcome rows", async () => {
     const cwd = closable();
     const head = git(cwd, "rev-parse", "HEAD");
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index c5eb7487e..e6e644e44 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -110,7 +110,7 @@ import {
   unionLedgers,
   writeParkedCommits,
 } from "./ledgers.js";
-import { readIssueTracker } from "./fids.js";
+import { issueIdOf, readIssueTracker } from "./fids.js";
 import {
   agentContextBlock,
   antigravityTranscripts,
@@ -119,6 +119,7 @@ import {
   ciList,
   claudeTranscripts,
   hostChat,
+  modelsBlock,
   planBlock,
   planFiles,
   runChats,
@@ -233,14 +234,14 @@ function whereInTree(
 const headSha = (cwd: string) => git(cwd, ["rev-parse", "HEAD"]) ?? "";
 
 /**
- * Append a `session` row naming the chat that runs this start (`hostChat`), as its
- * fingerprint, unless the current run's latest `session` row already names it. Nothing when
- * the host names no chat. The close and the harvest read the run's chats from these rows.
+ * Append a `session` row naming the host that runs this start (`hostChat`), `unknown` when
+ * none is found, and its chat as a fingerprint when the host names one, unless the current
+ * run's latest `session` row already names the same host and chat. The close and the harvest
+ * read the run's hosts and chats from these rows.
  */
 export function recordChat(file: string, workflow: string, env: NodeJS.ProcessEnv): void {
   const chat = hostChat(env);
-  if (chat === undefined) return;
-  const session = chatFingerprint(chat.platform, chat.id);
+  const session = chat.id === undefined ? undefined : chatFingerprint(chat.platform, chat.id);
   const events = readStatusEvents(file);
   const startAt = lastOfType(events, "workflow-started", workflow)?.at;
   const last = (events as Array<Record<string, unknown>>)
@@ -251,13 +252,13 @@ export function recordChat(file: string, workflow: string, env: NodeJS.ProcessEn
         (startAt === undefined || String(e.at) >= startAt),
     )
     .at(-1);
-  if (last?.session === session) return;
+  if (last !== undefined && last.platform === chat.platform && last.session === session) return;
   const row = {
     type: "session",
     workflow,
     at: statusTimestamp(),
     platform: chat.platform,
-    session,
+    ...(session === undefined ? {} : { session }),
   };
   fs.appendFileSync(file, appendLine(row));
 }
@@ -1611,6 +1612,21 @@ export function closeWorkflow(
           },
           runChats(runRowsOf),
         );
+  const issue = issueIdOf(o.fid, "github");
+  const models =
+    startKnown === undefined
+      ? undefined
+      : modelsBlock({
+          rows: runRowsOf,
+          startMs: startKnown,
+          endMs,
+          chat: hostChat(process.env),
+          root: where.tree,
+          home,
+          repo: resolveRepoSlug(where.root),
+          issue: issue === null ? null : Number(issue),
+          log,
+        });
   const outcomeRow = {
     kind: "outcome",
     by,
@@ -1630,6 +1646,7 @@ export function closeWorkflow(
         }
       : {}),
     ...(context === undefined ? {} : { context }),
+    ...(models === undefined ? {} : { models }),
     ...(cov ? { ship: { coverage: cov } } : {}),
   };
   const stats = path.join(where.tree, ".bkit", "stats.jsonl");
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index fd81d8c1c..45d45cd99 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -1551,6 +1551,51 @@ describe("outcome — shape and inline-jq parity", () => {
     );
   });
 
+  it("validate accepts outcome.models entries and refuses an unknown role or source", () => {
+    const main = {
+      role: "main",
+      host: "claude-code",
+      model: "claude-opus-5-5",
+      effort: "medium",
+      agent: null,
+      source: "read",
+    };
+    const sub = {
+      role: "subagent",
+      host: "claude-code",
+      model: "claude-sonnet-5-5",
+      effort: null,
+      agent: "bkit-build-plan-tests",
+      source: "matched",
+    };
+    const configured = { ...sub, model: "claude-opus-5-5", effort: "high", source: "configured" };
+    const unread = { ...main, host: "antigravity", model: null, effort: null };
+    expect(validate(outcomeEvent({ models: [main, sub, configured, unread] }))).toEqual({
+      ok: true,
+    });
+    expect(validate(outcomeEvent({ models: [] }))).toEqual({ ok: true });
+    // A row without models still validates, as every older row does.
+    expect(validate(outcomeEvent())).toEqual({ ok: true });
+
+    const refused: unknown[] = [
+      "not an array",
+      [{ ...main, role: "orchestrator" }],
+      [{ ...main, source: "guessed" }],
+      [{ ...main, host: 7 }],
+      [{ ...main, host: undefined }],
+      [{ ...main, model: 5 }],
+      [{ ...main, effort: false }],
+      [{ ...sub, agent: ["bkit-build-plan-tests"] }],
+      ["main"],
+      [main, null],
+    ];
+    for (const models of refused) {
+      const result = validate(outcomeEvent({ models }));
+      expect(result.ok, JSON.stringify(models)).toBe(false);
+      expect(result.reason, JSON.stringify(models)).toContain("models");
+    }
+  });
+
   it("keeps publish false on the outcome row", () => {
     const e = outcomeEvent({ ending: "held", publish: false });
     expect(validate(e)).toEqual({ ok: true });
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 094f41ab5..72c474f5a 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -642,6 +642,25 @@ export interface ContextBlock {
   compactionRulesRereads?: number;
 }
 
+/**
+ * The host, model and effort of the run's main chat (`main`) or of one subagent prompt
+ * (`subagent`). `source`: `read` = from a chat the run's `session` rows or the closing chat
+ * name; `matched` = from a chat linked by repo, issue and time; `configured` = from the agent
+ * file bkit installed, for an agent call whose chat could not be read. A value the host's files
+ * do not hold is null.
+ */
+export interface ModelEntry {
+  role: "main" | "subagent";
+  host: string;
+  model: string | null;
+  effort: string | null;
+  agent: string | null;
+  source: "read" | "matched" | "configured";
+}
+
+export const MODEL_ENTRY_ROLES: ReadonlySet<string> = new Set(["main", "subagent"]);
+export const MODEL_ENTRY_SOURCES: ReadonlySet<string> = new Set(["read", "matched", "configured"]);
+
 export const OUTCOME_ENDINGS: Set<string> = new Set(["done", "close-failed", "held"]);
 
 // outcome — one row per WORKFLOW RUN, keyed by (repo, by.workflow, run.parentSha), written
@@ -678,6 +697,8 @@ export interface OutcomePayload {
   compactionRulesRereads?: number;
   /** Absent when the host keeps no transcript bkit can tie to the run. */
   context?: ContextBlock;
+  /** One entry for the main chat and one per subagent prompt; absent on older rows. */
+  models?: ModelEntry[];
   ship?: { coverage?: { unit?: CoverageStats; integration?: CoverageStats; e2e?: CoverageStats } };
 }
 
@@ -1888,6 +1909,27 @@ export function validate(event: unknown): ValidationResult {
       const ctxCompProblem = compactionBoundsProblem("outcome.context", context);
       if (ctxCompProblem !== undefined) return { ok: false, reason: ctxCompProblem };
     }
+    const models = e["models"];
+    if (models !== undefined) {
+      if (!Array.isArray(models)) return { ok: false, reason: "outcome models must be an array" };
+      const nullableStr = (v: unknown) => v === null || typeof v === "string";
+      for (const [i, m] of models.entries()) {
+        if (
+          !isObj(m) ||
+          !MODEL_ENTRY_ROLES.has(String(m["role"])) ||
+          !MODEL_ENTRY_SOURCES.has(String(m["source"])) ||
+          typeof m["host"] !== "string" ||
+          !nullableStr(m["model"]) ||
+          !nullableStr(m["effort"]) ||
+          !nullableStr(m["agent"])
+        ) {
+          return {
+            ok: false,
+            reason: `outcome models[${i}] needs role main|subagent, source read|matched|configured, a host string and model, effort and agent as string or null`,
+          };
+        }
+      }
+    }
     const outcomeCompProblem = compactionBoundsProblem("outcome", e);
     if (outcomeCompProblem !== undefined) return { ok: false, reason: outcomeCompProblem };
     const cov = field(e["ship"], "coverage");
diff --git a/.bkit/core/engine/render/models.test.ts b/.bkit/core/engine/render/models.test.ts
index a4c553ad4..40f41380f 100644
--- a/.bkit/core/engine/render/models.test.ts
+++ b/.bkit/core/engine/render/models.test.ts
@@ -3,9 +3,10 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { describe, expect, it } from "vitest";
-import { parseFrontmatter } from "./hosts";
+import { describe, expect, it, vi } from "vitest";
+import { ANTIGRAVITY_AGENTS_DIR, parseFrontmatter } from "./hosts";
 import {
+  configuredModel,
   parseEffortMap,
   lookupEffort,
   effortColumnForProgram,
@@ -480,3 +481,120 @@ describe("opencodeProviderId — bkit key → opencode-side provider id", () =>
     expect(opencodeProviderId("acme")).toBe("acme");
   });
 });
+
+// ---------------------------------------------------------------------------
+// configuredModel — the model and effort in the agent file bkit installed for a host
+// ---------------------------------------------------------------------------
+describe("configuredModel — the installed agent file's model and effort", () => {
+  /** A checkout holding `files` (path relative to the root → content); returns the root. */
+  function checkout(files: Record<string, string>): string {
+    const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-configured-model-"));
+    for (const [rel, body] of Object.entries(files)) {
+      fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
+      fs.writeFileSync(path.join(root, rel), body);
+    }
+    return root;
+  }
+  const AGENT = "bkit-build-plan-tests";
+  const md = (fields: string) =>
+    `---\nname: ${AGENT}\ndescription: Writes planned tests.\n${fields}tools:\n  - Read\n---\n\nBody.\n`;
+  /** Fails the test instead of ending the worker when the code under test calls process.exit. */
+  function noExit<T>(fn: () => T): T {
+    const exit = vi.spyOn(process, "exit").mockImplementation((code) => {
+      throw new Error(`process.exit(${String(code)}) called`);
+    });
+    try {
+      return fn();
+    } finally {
+      expect(exit).not.toHaveBeenCalled();
+      exit.mockRestore();
+    }
+  }
+
+  it("configuredModel reads each host's installed agent model and effort, and returns null for a missing or unreadable file without exiting", () => {
+    const root = checkout({
+      [`.claude/agents/${AGENT}.md`]: md("effort: medium\nmodel: claude-sonnet-5-5\n"),
+      [`.cursor/agents/${AGENT}.md`]: md("model: composer-2.5\neffort: high\n"),
+      [`${ANTIGRAVITY_AGENTS_DIR}/${AGENT}.md`]: md("model: gemini-4-carbon\neffort: low\n"),
+      // No effort line: the model is read and the effort stays empty.
+      [".claude/agents/bkit-build-plan-verify.md"]: md("model: claude-opus-5-5\n"),
+    });
+    try {
+      noExit(() => {
+        expect(configuredModel(root, "claude-code", AGENT)).toEqual({
+          model: "claude-sonnet-5-5",
+          effort: "medium",
+        });
+        expect(configuredModel(root, "cursor", AGENT)).toEqual({
+          model: "composer-2.5",
+          effort: "high",
+        });
+        expect(configuredModel(root, "antigravity", AGENT)).toEqual({
+          model: "gemini-4-carbon",
+          effort: "low",
+        });
+        expect(configuredModel(root, "claude-code", "bkit-build-plan-verify")).toEqual({
+          model: "claude-opus-5-5",
+          effort: null,
+        });
+        // A host with no file for the agent, an agent with no file, and an unknown host.
+        expect(configuredModel(root, "codex", AGENT)).toBeNull();
+        expect(configuredModel(root, "opencode", AGENT)).toBeNull();
+        expect(configuredModel(root, "claude-code", "bkit-not-installed")).toBeNull();
+        expect(configuredModel(root, "unknown", AGENT)).toBeNull();
+        // A checkout that does not exist at all.
+        expect(configuredModel(path.join(root, "missing"), "claude-code", AGENT)).toBeNull();
+      });
+      // Unreadable: the agent path is a folder, not a file.
+      fs.rmSync(path.join(root, ".cursor", "agents", `${AGENT}.md`));
+      fs.mkdirSync(path.join(root, ".cursor", "agents", `${AGENT}.md`));
+      noExit(() => expect(configuredModel(root, "cursor", AGENT)).toBeNull());
+    } finally {
+      fs.rmSync(root, { recursive: true, force: true });
+    }
+  });
+
+  it("configuredModel reads OpenCode variant and Codex model_reasoning_effort as the effort", () => {
+    const root = checkout({
+      [`.opencode/agents/${AGENT}.md`]: `---\nmode: subagent\nname: ${AGENT}\ndescription: Writes planned tests.\nmodel: openrouter/deepseek/deepseek-v4.1-flash-1017\nvariant: max\ntools:\n  read: true\n---\n\nBody.\n`,
+      [`.codex/agents/${AGENT}.toml`]: [
+        "# <!-- bkit:managed v6.3.0 — do not edit; run `bkit upgrade` to refresh -->",
+        `name = "${AGENT}"`,
+        'description = "Writes planned tests."',
+        'model = "gpt-6.1-sol"',
+        'model_reasoning_effort = "medium"',
+        'developer_instructions = """',
+        'model = "not-this-one"',
+        "effort: not-this-either",
+        '"""',
+        "",
+      ].join("\n"),
+      // An `effort` key is not OpenCode's effort field, and `effort` is not Codex's.
+      [".opencode/agents/bkit-build-plan-verify.md"]: `---\nmode: subagent\nname: bkit-build-plan-verify\nmodel: opencode/kimi-k3\neffort: high\n---\n`,
+      [".codex/agents/bkit-build-plan-verify.toml"]:
+        'name = "bkit-build-plan-verify"\nmodel = "gpt-6.1-sol"\neffort = "high"\n',
+    });
+    try {
+      noExit(() => {
+        expect(configuredModel(root, "opencode", AGENT)).toEqual({
+          model: "openrouter/deepseek/deepseek-v4.1-flash-1017",
+          effort: "max",
+        });
+        expect(configuredModel(root, "codex", AGENT)).toEqual({
+          model: "gpt-6.1-sol",
+          effort: "medium",
+        });
+        expect(configuredModel(root, "opencode", "bkit-build-plan-verify")).toEqual({
+          model: "opencode/kimi-k3",
+          effort: null,
+        });
+        expect(configuredModel(root, "codex", "bkit-build-plan-verify")).toEqual({
+          model: "gpt-6.1-sol",
+          effort: null,
+        });
+      });
+    } finally {
+      fs.rmSync(root, { recursive: true, force: true });
+    }
+  });
+});
diff --git a/.bkit/core/engine/render/models.ts b/.bkit/core/engine/render/models.ts
index 30ffb56cd..c6893c90e 100644
--- a/.bkit/core/engine/render/models.ts
+++ b/.bkit/core/engine/render/models.ts
@@ -2,6 +2,7 @@
 // overrides, and the effort map.
 
 import * as fs from "node:fs";
+import * as path from "node:path";
 import { findLineAnchoredMarkers, selectMarkers } from "../install/managed-block.js";
 import { LOG_PREFIX } from "../shared/log-prefix.js";
 import {
@@ -9,6 +10,7 @@ import {
   OPENCODE_PROVIDER_DEFAULTS,
   type OpencodeProvider,
 } from "../shared/egress.js";
+import { ANTIGRAVITY_AGENTS_DIR, parseFrontmatter } from "./hosts.js";
 
 /**
  * Parse .bkit/prompts.md § Models table → Map<name, columnValue>.
@@ -361,3 +363,85 @@ export function opencodeProviderId(providerKey: string): string {
 export function isOpencodeProvider(value: string): value is OpencodeProvider {
   return OPENCODE_PROVIDERS.some((provider) => provider === value);
 }
+
+/**
+ * Per host: the agent file install renders from the § Models pins and the effort map, relative
+ * to the checkout, and the keys holding the model and the effort.
+ */
+const CONFIGURED_AGENT_FILES: Record<
+  string,
+  { file: (agent: string) => string; model: string; effort: string; toml?: true }
+> = {
+  "claude-code": { file: (a) => `.claude/agents/${a}.md`, model: "model", effort: "effort" },
+  cursor: { file: (a) => `.cursor/agents/${a}.md`, model: "model", effort: "effort" },
+  opencode: { file: (a) => `.opencode/agents/${a}.md`, model: "model", effort: "variant" },
+  codex: {
+    file: (a) => `.codex/agents/${a}.toml`,
+    model: "model",
+    effort: "model_reasoning_effort",
+    toml: true,
+  },
+  antigravity: {
+    file: (a) => `${ANTIGRAVITY_AGENTS_DIR}/${a}.md`,
+    model: "model",
+    effort: "effort",
+  },
+};
+
+/** The top-level `key = "value"` strings of a TOML file, skipping `"""` multi-line strings. */
+function tomlTopStrings(text: string): Map<string, string> {
+  const out = new Map<string, string>();
+  let inBlock = false;
+  for (const line of text.split("\n")) {
+    if (inBlock) {
+      if (line.includes('"""')) inBlock = false;
+      continue;
+    }
+    if (/=\s*"""/.test(line)) {
+      inBlock = !/=\s*""".*"""/.test(line);
+      continue;
+    }
+    const m = /^([A-Za-z_][\w-]*)\s*=\s*"((?:[^"\\]|\\.)*)"\s*$/.exec(line);
+    if (m !== null) out.set(m[1]!, m[2]!.replace(/\\(["\\])/g, "$1"));
+  }
+  return out;
+}
+
+/**
+ * The model and effort in the agent file bkit installed for `agent` on `platform` under `root`
+ * (`.claude/agents/<agent>.md` model / effort, `.cursor/agents/<agent>.md` model / effort,
+ * `.opencode/agents/<agent>.md` model / variant, `.codex/agents/<agent>.toml` model /
+ * model_reasoning_effort, `<ANTIGRAVITY_AGENTS_DIR>/<agent>.md` model / effort). An absent effort
+ * is null. Null when the host is unknown or the file is missing, unreadable or names no model.
+ * Never exits, unlike `parseModelLookupForColumn`.
+ */
+export function configuredModel(
+  root: string,
+  platform: string,
+  agent: string,
+): { model: string; effort: string | null } | null {
+  const spec = CONFIGURED_AGENT_FILES[platform];
+  if (spec === undefined || !/^[\w.-]+$/.test(agent)) return null;
+  let text: string;
+  try {
+    text = fs.readFileSync(path.join(root, spec.file(agent)), "utf-8");
+  } catch {
+    return null;
+  }
+  let fields: Map<string, string>;
+  if (spec.toml === true) fields = tomlTopStrings(text);
+  else {
+    const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
+    if (fm === null) return null;
+    fields = parseFrontmatter(fm[1]!);
+  }
+  const value = (key: string) => {
+    const v = fields
+      .get(key)
+      ?.trim()
+      .replace(/^(["'])(.*)\1$/, "$2");
+    return v === undefined || v === "" ? null : v;
+  };
+  const model = value(spec.model);
+  return model === null ? null : { model, effort: value(spec.effort) };
+}
diff --git a/.bkit/core/engine/shared/chats.ts b/.bkit/core/engine/shared/chats.ts
index 697a6ac37..d3b22be98 100644
--- a/.bkit/core/engine/shared/chats.ts
+++ b/.bkit/core/engine/shared/chats.ts
@@ -68,6 +68,8 @@ export type ChatRecord =
       shell: string | null;
       readPath: string | null;
       partial: boolean;
+      /** The agent a subagent-starting call names; null for any other call. */
+      agent: string | null;
     }
   | { kind: "tool-result"; id: string | null; isError: boolean; output: unknown }
   | { kind: "close-output"; text: string }
@@ -547,7 +549,12 @@ class Out {
   tool(
     id: string | null,
     name: string,
-    o: { shell?: string | null; readPath?: string | null; partial?: boolean } = {},
+    o: {
+      shell?: string | null;
+      readPath?: string | null;
+      partial?: boolean;
+      agent?: string | null;
+    } = {},
   ): void {
     this.records.push({
       kind: "tool-call",
@@ -556,6 +563,7 @@ class Out {
       shell: o.shell ?? null,
       readPath: o.readPath ?? null,
       partial: o.partial ?? false,
+      agent: o.agent ?? null,
     });
   }
 
@@ -684,6 +692,7 @@ function claudeRecords(file: string): ChatRecord[] {
             shell: name === "Bash" ? (str(input.command) ?? "") : null,
             readPath: name === "Read" ? (str(input.file_path) ?? "") : null,
             partial: input.offset !== undefined || input.limit !== undefined,
+            agent: name === "Agent" || name === "Task" ? str(input.subagent_type) : null,
           });
           if (name === "Skill") o.skill(str(input.skill), str(input.args), finite(ts));
         }
@@ -1594,6 +1603,8 @@ function linkOf(e: ChatEntry, run: RunQuery): ChatLink | null {
     run.end === undefined
   )
     return null;
+  // A chat last written before the run started cannot overlap it: skip reading it.
+  if (e.mtime < run.start) return null;
   const records = e.members[0].read();
   const times = records.flatMap((r) => (r.kind === "time" ? [r.time] : []));
   if (times.length === 0) return null;
diff --git a/.bkit/core/hooks/preflight-rules.sh b/.bkit/core/hooks/preflight-rules.sh
index a64d629f3..d12090e01 100644
--- a/.bkit/core/hooks/preflight-rules.sh
+++ b/.bkit/core/hooks/preflight-rules.sh
@@ -1,7 +1,8 @@
 # --- Rules-read advisory: the one session-start nudge (bkit renders it from this one
 # source into each SessionStart host's hook). Advisory only: it names `.agents/rules.md`
 # and no other file, never blocks a session and never changes the exit code. Needs
-# `emit_context` and the hook payload in `INPUT`, which the host's own code above defines.
+# `emit_context`, the hook payload in `INPUT`, the host's name in `BKIT_HOST` and the payload
+# field holding its session id in `BKIT_SESSION_FIELD`, which the host's own code above defines.
 
 BKIT_RULES_ADVISORY='[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.'
 
@@ -15,3 +16,30 @@ if [[ "${INPUT:-}" =~ $BKIT_COMPACT_SOURCE ]]; then
 else
   emit_context "$BKIT_RULES_ADVISORY"
 fi
+
+# The host record: the host's name in the session's state file, in the same per-user temp dir
+# the JS hooks keep theirs in, so `bkit workflows start` in this chat can confirm its host.
+# Fail-open: any error skips the record and leaves the advisory and the exit code alone.
+bkit_record_host() {
+  local re="\"${BKIT_SESSION_FIELD}\"[[:space:]]*:[[:space:]]*\"([^\"]*)\""
+  [[ "${INPUT:-}" =~ $re ]] || return 0
+  local id=${BASH_REMATCH[1]//[^a-zA-Z0-9_-]/_}
+  id=${id:0:128}
+  [[ -n "$id" ]] || return 0
+  local dir="${TMPDIR:-/tmp}"
+  dir="${dir%/}/bkit-rules-advisory-$(id -u)"
+  mkdir -p -m 700 "$dir" || return 0
+  # Only a dir this user owns that no one else can write, as the JS hooks require.
+  [[ -d "$dir" && ! -L "$dir" && -O "$dir" ]] || return 0
+  local perms
+  perms=$(ls -ld "$dir") || return 0
+  [[ "${perms:5:1}" != "w" && "${perms:8:1}" != "w" ]] || return 0
+  local tmp
+  tmp=$(mktemp "$dir/.host.XXXXXX") || return 0
+  if printf '{"at":%s000,"host":"%s"}' "$(date +%s)" "$BKIT_HOST" >"$tmp"; then
+    mv -f "$tmp" "$dir/$id.json" || rm -f "$tmp"
+  else
+    rm -f "$tmp"
+  fi
+}
+bkit_record_host 2>/dev/null || true
diff --git a/.bkit/core/hooks/session-rules-advisory.js b/.bkit/core/hooks/session-rules-advisory.js
index a7dcb9358..607cb2403 100644
--- a/.bkit/core/hooks/session-rules-advisory.js
+++ b/.bkit/core/hooks/session-rules-advisory.js
@@ -1,9 +1,10 @@
 // --- Rules-read advisory: the startup and post-compaction `.agents/rules.md` nudges (bkit
 // renders them from this one source into Codex, Antigravity and OpenCode `bkit-rules.*`).
 // Advisory only: names `.agents/rules.md` and no other file, never blocks and never throws.
-// Needs `fs`, `os` and `path` in scope; the host's own code above declares them. Plain
-// declarations only — no `export` and no `import`: renderParts copies these bytes into each
-// host template, so either would make the rendered CJS hook invalid.
+// Needs `fs`, `os`, `path` and `RULES_HOST` (the host name the state file records) in scope;
+// the host's own managed block above declares them. Plain declarations only — no `export` and
+// no `import`: renderParts copies these bytes into each host template, so either would make the
+// rendered CJS hook invalid.
 
 const RULES_READ_ADVISORY =
   "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";
@@ -110,6 +111,21 @@ function writeRulesStateFile(file, payload) {
   }
 }
 
+/**
+ * The host to record: `host` when named, else the `RULES_HOST` constant the host file's managed
+ * block declares, else null.
+ */
+function rulesHostName(host) {
+  if (typeof host === "string" && host !== "") return host;
+  return typeof RULES_HOST === "string" && RULES_HOST !== "" ? RULES_HOST : null;
+}
+
+/** A state file's body: `extra`, plus the host that wrote it when `rulesHostName` finds one. */
+function rulesStateBody(extra, host) {
+  const named = rulesHostName(host);
+  return named === null ? extra : { ...extra, host: named };
+}
+
 /** Opportunistic TTL: drops regular state files older than 24h inside a trusted state dir. */
 function rulesAdvisoryGc() {
   try {
@@ -131,14 +147,15 @@ function rulesAdvisoryGc() {
 /**
  * Emit the post-compaction advisory immediately (Codex `SessionStart` `source === "compact"`)
  * while marking `sessionId` startup-advised so a later `PreToolUse` does not emit startup text.
+ * `host` names the host in the state file, as `rulesReadAdviceOnce` does.
  */
-function rulesCompactAdvice(sessionId) {
+function rulesCompactAdvice(sessionId, host) {
   const file = rulesAdvisoryFile(sessionId);
   rulesCompactPendingInProcess.delete(file);
   rulesCompactConsumedInProcess.add(file);
   rulesAdvisedInProcess.add(file);
   try {
-    writeRulesStateFile(file, { at: Date.now() });
+    writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
     rulesCompactConsumedInProcess.delete(file);
     rulesAdvisoryGc();
   } catch {
@@ -169,9 +186,11 @@ function rearmRulesCompactAdvice(sessionId) {
  * The startup advisory the first time `sessionId` is seen, `RULES_COMPACT_ADVISORY` once after
  * `rearmRulesCompactAdvice(sessionId)`, and null otherwise. State lives in the OS temp dir —
  * never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error falls back
- * to in-process sets instead of throwing.
+ * to in-process sets instead of throwing. `host` (`claude-code`, `codex`, `cursor`, `opencode`
+ * or `antigravity`, default `RULES_HOST`) is written into the session's state file, so
+ * `bkit workflows start` in that chat can confirm which host it runs in.
  */
-function rulesReadAdviceOnce(sessionId) {
+function rulesReadAdviceOnce(sessionId, host) {
   const file = rulesAdvisoryFile(sessionId);
   let pendingCompact = rulesCompactPendingInProcess.has(file);
   try {
@@ -181,14 +200,19 @@ function rulesReadAdviceOnce(sessionId) {
       const onDiskPending =
         !rulesCompactConsumedInProcess.has(file) && raw.includes('"compactPending":true');
       pendingCompact = pendingCompact || onDiskPending;
-      if (!pendingCompact) return null;
-      writeRulesStateFile(file, { at: Date.now() });
+      if (!pendingCompact) {
+        const named = rulesHostName(host);
+        if (named !== null && !raw.includes(`"host":${JSON.stringify(named)}`))
+          writeRulesStateFile(file, rulesStateBody(JSON.parse(raw), host));
+        return null;
+      }
+      writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
       rulesCompactPendingInProcess.delete(file);
       rulesCompactConsumedInProcess.delete(file);
       rulesAdvisoryGc();
       return RULES_COMPACT_ADVISORY;
     }
-    writeRulesStateFile(file, { at: Date.now() });
+    writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
     rulesAdvisedInProcess.add(file);
     rulesCompactConsumedInProcess.delete(file);
     const rearmed = rulesCompactPendingInProcess.delete(file);
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 5e91f5282..1d4b53bee 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -93,3 +93,4 @@
 {"schema":3,"ts":1796870416027,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":18,"lastConfirmed":1796870416027}
 {"schema":3,"ts":1796884414130,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":19,"lastConfirmed":1796884414130}
 {"schema":3,"ts":1796901872879,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":7,"lastConfirmed":1796901872879}
+{"schema":3,"ts":1797063415184,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":12,"lastConfirmed":1797063415184}
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index 23a05907a..4c19df4de 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -149,7 +149,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a `PLANNER_RESPONSE` call in the run and `peak` = largest `input_tokens + cache_read_tokens` from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat linked by repo, issue and time, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `bkit stats` shows each run's first `main` entry), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 492f686f4..047d413d5 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -351,7 +351,7 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 | `guardrails-read.js` | Claude Code (`Read`), Cursor, Antigravity, OpenCode (`read`) `guardrails` | `classifyRead` over `secretFileKind`: hard deny a private-key file (`mayNameKeyFile`), refuse `.env` / `.env.*` (not `.env.example`) once; `readVerdict` holds the first call and runs the identical retry |
 | `preflight-tracker.sh` | Claude, Cursor `preflight` | Tracker guard: GitHub (REST), Linear (GraphQL) and Jira (`bkit issues fetch`) key / issue checks, `bkit:auto` + terminal-by-category guards; a session with no issue id is unguarded; a non-digit `GITHUB_ISSUE_ID` or an unknown `bkit.tracker.default` fails |
 | `preflight-rules.sh` | Claude, Cursor `preflight` | the two rules-read advisory sentences (startup, and after a compaction when the payload's `source` is `compact`) and their `emit_context` call, merged into the one SessionStart JSON document |
-| `session-rules-advisory.js` | Codex, Antigravity, OpenCode `rules` | the startup and post-compaction rules-read advisory sentences (`RULES_READ_ADVISORY`, `RULES_COMPACT_ADVISORY`) plus the session helpers (`rulesReadAdviceOnce`, `rulesCompactAdvice`, `rearmRulesCompactAdvice`, per-user OS-temp state with in-process fallback, 24h GC) |
+| `session-rules-advisory.js` | Codex, Antigravity, OpenCode `rules` | the startup and post-compaction rules-read advisory sentences (`RULES_READ_ADVISORY`, `RULES_COMPACT_ADVISORY`) plus the session helpers (`rulesReadAdviceOnce`, `rulesCompactAdvice`, `rearmRulesCompactAdvice`, per-user OS-temp state with in-process fallback, 24h GC), and the host name each session's state file records (the `host` argument, else the `RULES_HOST` constant each host file declares inside its managed block) |
 
 Per host, outside the parts:
 
diff --git a/.bkit/version b/.bkit/version
index a6481532a..46652f304 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,21 +207,21 @@
     ".bkit/cloud.md": "a30f3cba0fb2a73a4122063aef515b5e6a3fecb550abcb047ed8f8fecc6b162a",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
-    ".bkit/jsonl.md": "ddd54fb5039ead3690f3c55b5d3967804ca22c5fe96a4f44ed720c27dc36002c",
-    ".bkit/providers.md": "9b5586aff12b8eb193e4198aadc1dda23f662ec8d4a0ee17acf7e83cf982a6ad",
+    ".bkit/jsonl.md": "5ab849fa61cc3de4efae2b54e1bffd86c5851eea0ec7c4631bd5f95f9b8bdc78",
+    ".bkit/providers.md": "c2dd248c899bfec12f7ed92e521afa642d52cc46ce8b0fe2e427cb690d993db7",
     ".bkit/prompts.md": "e2e4b3d3ac9253d461d484a9edaef72a13de1424a0d4434834683ce0dab37d2e",
     ".bkit/trackers.md": "f33aa4d855d3da042c401ed0c4dc014c249e53b93de46a09e80a33280332f89a",
-    ".bkit/workflows.md": "c64d2d01e96b2f9c3260db05e214ef34bcec834433a41cc01a4167f653faebd1",
+    ".bkit/workflows.md": "392f4966cada018b182da0e18e0ef1f5442d6152972a4508ed5d37164012e7b5",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
     ".claude/hooks/bkit-guardrails.cjs": "e6d7b1ddeeb7f70edff185545c5c4c4268f069efb5bfd51a45e97ed8e578d994",
-    ".claude/hooks/bkit-preflight.sh": "471bc9f5692924017551145deaeb4e268358702c1fe6c34db17d30c3fd7a3522",
+    ".claude/hooks/bkit-preflight.sh": "94c34636ab580f0c06f771e4f1cf74b2b11c34ba45bd4cbb84a6176cdb542ff2",
     ".codex/hooks/bkit-gateguard.cjs": "ddf618b47f4b90a10066d64d481c80699592d9ba74a3d8f9acc8b18e2d956076",
     ".codex/hooks/bkit-guardrails.cjs": "6173c02a8a811084dfdedc1214ba819ea5fc5e7a0c2a6899b17f14160c697143",
     ".cursor/hooks/bkit-gateguard.cjs": "bab431726ba3a2a92e2c0ab4af19036436d70bc11011be7e4152066c4b9706dd",
     ".cursor/hooks/bkit-guardrails.cjs": "37fb1f183a34f00057019baa69f924d09d2dde5bd3a089745c993b25ed4da194",
-    ".cursor/hooks/bkit-preflight.sh": "0ced28de821bcb8b007bb471eeaae17bb3c0242e50ccaa533c1ea168ade4380c",
+    ".cursor/hooks/bkit-preflight.sh": "e186911b36dcc935517d7d17e32236bbdad515ab1b1e71b6f56e608aca19daca",
     ".opencode/plugin/bkit-gateguard.js": "791e1120e7391c641ef6220d22acd401772118bf6f386a216c5ea735bb1d9ee7",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
     "GEMINI.md": "8c0678246ecf16fb247790fd00bac67d3ff2084666c9b9637b7898d334f73cd4",
@@ -248,8 +248,8 @@
     ".opencode/agents/bkit-build-plan-convert.md": "142ace0d8863be606f6fcb2443c61d7fa3e9463f7fa97536127b41c8ca3a0bce",
     ".codex/agents/bkit-build-plan-convert.toml": "9facb3e033af28763ce890349428903889d6a857a9440f5112bf9919bad044de",
     ".bkit/authoring.md": "50afa60874081f5f3aa208c01b34620cf21e88352acc24f3a66ec0f35b305c09",
-    ".codex/hooks/bkit-rules.cjs": "a4dc7defdd6fe2666715fae5e806b709c2e650e700d3b7c42c4a55e9107ad540",
-    ".opencode/plugin/bkit-rules.js": "b76a64a03ab6cfccfdde988bf8460d60e68dc83e77faf036506b5dc2c8f47b67",
+    ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
+    ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
     ".bkit/cli.md": "5d9c04bc13b679409fe40fce61041df63fae77198946076c159ac20c455be623",
     ".claude/agents/bkit-build-plan-tests.md": "e228721bb7ec8e82250d4f069a2b615e928b20be2e5a507ce07eb29a7d43b709",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index d1f70b5de..84db4c29a 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -308,7 +308,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `transport-fallback` | `{type, from, to, reason, assertedBy, at}` | One gh → MCP transition (bounded max 1/run). `from` = the gh command that was unavailable / unauthed; `to` = the mapped MCP tool used instead; `assertedBy` = how the fallback's success was independently re-read. Not folded. Emitted by `bkit prs transport-row --kind=fallback`; read back by `bkit prs cross-check` at Close Workflow — an `mcp` close with `runtime-resolved.runtimeGithubCli=false` and no row here is a Failure Path. |
 | `close-transport` | `{type, shape, sha, scanResult, at}` | Close Workflow's own audit-trail entry. `shape` = which close shape ran — `local` (design / plan squash built off `origin/dev` + direct `dev` push), `pr` (design / plan PR squash-merge after the `dev` push was refused), `push` (build / debug direct push to the feature branch); `sha` = the commit landed on `dev`; `scanResult` = `bkit prs scan-body`'s post-close outcome on the landed commit body (subject excluded), transport-agnostic. Not folded. Emitted by `bkit prs transport-row --kind=close`. |
 | `challenge-gate` | `{type, workflow, at, range, linesChanged, filesChanged, size, limit, agents, skipped}` | One build Step 11 size measurement (`bkit challenge gate`), written on every pass: `size` `small` (under `limit` = 300 lines and 10 files, `docs/plans/**` excluded) runs `@bkit-build-challenge-2` alone and sets `skipped`; `large` runs both. Not folded; the summary and the `outcome` row's `build.challenge.gate` read the latest. |
-| `session` | `{type, workflow, at, platform, session}` | The chat running the run: `bkit workflows start` (resume too) writes it when the chat differs from the run's last `session` row; `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`). The close reads subagent context from every chat named; the harvest matches chats to runs by it. Claude only. Step minutes skip it. |
+| `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
diff --git a/.claude/hooks/bkit-preflight.sh b/.claude/hooks/bkit-preflight.sh
index 7209d2c4c..450cf144a 100755
--- a/.claude/hooks/bkit-preflight.sh
+++ b/.claude/hooks/bkit-preflight.sh
@@ -72,10 +72,15 @@ bkit_write_document() {
 
 trap bkit_write_document EXIT
 
+# The host record keys the session by `session_id`.
+BKIT_HOST=claude-code
+BKIT_SESSION_FIELD=session_id
+
 # --- Rules-read advisory: the one session-start nudge (bkit renders it from this one
 # source into each SessionStart host's hook). Advisory only: it names `.agents/rules.md`
 # and no other file, never blocks a session and never changes the exit code. Needs
-# `emit_context` and the hook payload in `INPUT`, which the host's own code above defines.
+# `emit_context`, the hook payload in `INPUT`, the host's name in `BKIT_HOST` and the payload
+# field holding its session id in `BKIT_SESSION_FIELD`, which the host's own code above defines.
 
 BKIT_RULES_ADVISORY='[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.'
 
@@ -90,6 +95,33 @@ else
   emit_context "$BKIT_RULES_ADVISORY"
 fi
 
+# The host record: the host's name in the session's state file, in the same per-user temp dir
+# the JS hooks keep theirs in, so `bkit workflows start` in this chat can confirm its host.
+# Fail-open: any error skips the record and leaves the advisory and the exit code alone.
+bkit_record_host() {
+  local re="\"${BKIT_SESSION_FIELD}\"[[:space:]]*:[[:space:]]*\"([^\"]*)\""
+  [[ "${INPUT:-}" =~ $re ]] || return 0
+  local id=${BASH_REMATCH[1]//[^a-zA-Z0-9_-]/_}
+  id=${id:0:128}
+  [[ -n "$id" ]] || return 0
+  local dir="${TMPDIR:-/tmp}"
+  dir="${dir%/}/bkit-rules-advisory-$(id -u)"
+  mkdir -p -m 700 "$dir" || return 0
+  # Only a dir this user owns that no one else can write, as the JS hooks require.
+  [[ -d "$dir" && ! -L "$dir" && -O "$dir" ]] || return 0
+  local perms
+  perms=$(ls -ld "$dir") || return 0
+  [[ "${perms:5:1}" != "w" && "${perms:8:1}" != "w" ]] || return 0
+  local tmp
+  tmp=$(mktemp "$dir/.host.XXXXXX") || return 0
+  if printf '{"at":%s000,"host":"%s"}' "$(date +%s)" "$BKIT_HOST" >"$tmp"; then
+    mv -f "$tmp" "$dir/$id.json" || rm -f "$tmp"
+  else
+    rm -f "$tmp"
+  fi
+}
+bkit_record_host 2>/dev/null || true
+
 # IDE session detection — the advisory above already fired; nothing else runs here.
 # Claude has no native is-background flag, so we use the issue env vars as the proxy.
 # (Cursor variant: parses `is_background_agent` from stdin JSON.)
diff --git a/.codex/hooks/bkit-rules.cjs b/.codex/hooks/bkit-rules.cjs
index 43315f220..0d9ff85e4 100644
--- a/.codex/hooks/bkit-rules.cjs
+++ b/.codex/hooks/bkit-rules.cjs
@@ -40,12 +40,15 @@ const fs = require("node:fs");
 const os = require("node:os");
 const path = require("node:path");
 
+const RULES_HOST = "codex";
+
 // --- Rules-read advisory: the startup and post-compaction `.agents/rules.md` nudges (bkit
 // renders them from this one source into Codex, Antigravity and OpenCode `bkit-rules.*`).
 // Advisory only: names `.agents/rules.md` and no other file, never blocks and never throws.
-// Needs `fs`, `os` and `path` in scope; the host's own code above declares them. Plain
-// declarations only — no `export` and no `import`: renderParts copies these bytes into each
-// host template, so either would make the rendered CJS hook invalid.
+// Needs `fs`, `os`, `path` and `RULES_HOST` (the host name the state file records) in scope;
+// the host's own managed block above declares them. Plain declarations only — no `export` and
+// no `import`: renderParts copies these bytes into each host template, so either would make the
+// rendered CJS hook invalid.
 
 const RULES_READ_ADVISORY =
   "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";
@@ -152,6 +155,21 @@ function writeRulesStateFile(file, payload) {
   }
 }
 
+/**
+ * The host to record: `host` when named, else the `RULES_HOST` constant the host file's managed
+ * block declares, else null.
+ */
+function rulesHostName(host) {
+  if (typeof host === "string" && host !== "") return host;
+  return typeof RULES_HOST === "string" && RULES_HOST !== "" ? RULES_HOST : null;
+}
+
+/** A state file's body: `extra`, plus the host that wrote it when `rulesHostName` finds one. */
+function rulesStateBody(extra, host) {
+  const named = rulesHostName(host);
+  return named === null ? extra : { ...extra, host: named };
+}
+
 /** Opportunistic TTL: drops regular state files older than 24h inside a trusted state dir. */
 function rulesAdvisoryGc() {
   try {
@@ -173,14 +191,15 @@ function rulesAdvisoryGc() {
 /**
  * Emit the post-compaction advisory immediately (Codex `SessionStart` `source === "compact"`)
  * while marking `sessionId` startup-advised so a later `PreToolUse` does not emit startup text.
+ * `host` names the host in the state file, as `rulesReadAdviceOnce` does.
  */
-function rulesCompactAdvice(sessionId) {
+function rulesCompactAdvice(sessionId, host) {
   const file = rulesAdvisoryFile(sessionId);
   rulesCompactPendingInProcess.delete(file);
   rulesCompactConsumedInProcess.add(file);
   rulesAdvisedInProcess.add(file);
   try {
-    writeRulesStateFile(file, { at: Date.now() });
+    writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
     rulesCompactConsumedInProcess.delete(file);
     rulesAdvisoryGc();
   } catch {
@@ -211,9 +230,11 @@ function rearmRulesCompactAdvice(sessionId) {
  * The startup advisory the first time `sessionId` is seen, `RULES_COMPACT_ADVISORY` once after
  * `rearmRulesCompactAdvice(sessionId)`, and null otherwise. State lives in the OS temp dir —
  * never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error falls back
- * to in-process sets instead of throwing.
+ * to in-process sets instead of throwing. `host` (`claude-code`, `codex`, `cursor`, `opencode`
+ * or `antigravity`, default `RULES_HOST`) is written into the session's state file, so
+ * `bkit workflows start` in that chat can confirm which host it runs in.
  */
-function rulesReadAdviceOnce(sessionId) {
+function rulesReadAdviceOnce(sessionId, host) {
   const file = rulesAdvisoryFile(sessionId);
   let pendingCompact = rulesCompactPendingInProcess.has(file);
   try {
@@ -223,14 +244,19 @@ function rulesReadAdviceOnce(sessionId) {
       const onDiskPending =
         !rulesCompactConsumedInProcess.has(file) && raw.includes('"compactPending":true');
       pendingCompact = pendingCompact || onDiskPending;
-      if (!pendingCompact) return null;
-      writeRulesStateFile(file, { at: Date.now() });
+      if (!pendingCompact) {
+        const named = rulesHostName(host);
+        if (named !== null && !raw.includes(`"host":${JSON.stringify(named)}`))
+          writeRulesStateFile(file, rulesStateBody(JSON.parse(raw), host));
+        return null;
+      }
+      writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
       rulesCompactPendingInProcess.delete(file);
       rulesCompactConsumedInProcess.delete(file);
       rulesAdvisoryGc();
       return RULES_COMPACT_ADVISORY;
     }
-    writeRulesStateFile(file, { at: Date.now() });
+    writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
     rulesAdvisedInProcess.add(file);
     rulesCompactConsumedInProcess.delete(file);
     const rearmed = rulesCompactPendingInProcess.delete(file);
diff --git a/.cursor/hooks/bkit-preflight.sh b/.cursor/hooks/bkit-preflight.sh
index 2b55dfa61..68007b957 100755
--- a/.cursor/hooks/bkit-preflight.sh
+++ b/.cursor/hooks/bkit-preflight.sh
@@ -24,7 +24,8 @@
 set -euo pipefail
 
 # Consume stdin so the writing process doesn't block.
-# Cursor sessionStart payload: { session_id, is_background_agent, composer_mode } — used for IDE detection below.
+# Cursor sessionStart payload: { session_id, conversation_id, is_background_agent, composer_mode,
+# model_id, model_params } — `is_background_agent` drives IDE detection below.
 INPUT=$(cat)
 
 # emit_context — Cursor sessionStart expects ONE JSON document { additional_context: ... }
@@ -68,10 +69,15 @@ bkit_write_document() {
 
 trap bkit_write_document EXIT
 
+# The host record keys the session by `conversation_id` (the composer id), not `session_id`.
+BKIT_HOST=cursor
+BKIT_SESSION_FIELD=conversation_id
+
 # --- Rules-read advisory: the one session-start nudge (bkit renders it from this one
 # source into each SessionStart host's hook). Advisory only: it names `.agents/rules.md`
 # and no other file, never blocks a session and never changes the exit code. Needs
-# `emit_context` and the hook payload in `INPUT`, which the host's own code above defines.
+# `emit_context`, the hook payload in `INPUT`, the host's name in `BKIT_HOST` and the payload
+# field holding its session id in `BKIT_SESSION_FIELD`, which the host's own code above defines.
 
 BKIT_RULES_ADVISORY='[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.'
 
@@ -86,6 +92,33 @@ else
   emit_context "$BKIT_RULES_ADVISORY"
 fi
 
+# The host record: the host's name in the session's state file, in the same per-user temp dir
+# the JS hooks keep theirs in, so `bkit workflows start` in this chat can confirm its host.
+# Fail-open: any error skips the record and leaves the advisory and the exit code alone.
+bkit_record_host() {
+  local re="\"${BKIT_SESSION_FIELD}\"[[:space:]]*:[[:space:]]*\"([^\"]*)\""
+  [[ "${INPUT:-}" =~ $re ]] || return 0
+  local id=${BASH_REMATCH[1]//[^a-zA-Z0-9_-]/_}
+  id=${id:0:128}
+  [[ -n "$id" ]] || return 0
+  local dir="${TMPDIR:-/tmp}"
+  dir="${dir%/}/bkit-rules-advisory-$(id -u)"
+  mkdir -p -m 700 "$dir" || return 0
+  # Only a dir this user owns that no one else can write, as the JS hooks require.
+  [[ -d "$dir" && ! -L "$dir" && -O "$dir" ]] || return 0
+  local perms
+  perms=$(ls -ld "$dir") || return 0
+  [[ "${perms:5:1}" != "w" && "${perms:8:1}" != "w" ]] || return 0
+  local tmp
+  tmp=$(mktemp "$dir/.host.XXXXXX") || return 0
+  if printf '{"at":%s000,"host":"%s"}' "$(date +%s)" "$BKIT_HOST" >"$tmp"; then
+    mv -f "$tmp" "$dir/$id.json" || rm -f "$tmp"
+  else
+    rm -f "$tmp"
+  fi
+}
+bkit_record_host 2>/dev/null || true
+
 # IDE session bailout — grep only, no python3 on the skip path (failClosed:true in
 # .cursor/hooks.json blocks the session if this exits non-zero). Background-agent
 # sessions run inside the bkit Dockerfile, where python3 is present for the code below.
diff --git a/.opencode/plugin/bkit-rules.js b/.opencode/plugin/bkit-rules.js
index 2f38907e7..163790d3d 100644
--- a/.opencode/plugin/bkit-rules.js
+++ b/.opencode/plugin/bkit-rules.js
@@ -33,12 +33,15 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
+const RULES_HOST = "opencode";
+
 // --- Rules-read advisory: the startup and post-compaction `.agents/rules.md` nudges (bkit
 // renders them from this one source into Codex, Antigravity and OpenCode `bkit-rules.*`).
 // Advisory only: names `.agents/rules.md` and no other file, never blocks and never throws.
-// Needs `fs`, `os` and `path` in scope; the host's own code above declares them. Plain
-// declarations only — no `export` and no `import`: renderParts copies these bytes into each
-// host template, so either would make the rendered CJS hook invalid.
+// Needs `fs`, `os`, `path` and `RULES_HOST` (the host name the state file records) in scope;
+// the host's own managed block above declares them. Plain declarations only — no `export` and
+// no `import`: renderParts copies these bytes into each host template, so either would make the
+// rendered CJS hook invalid.
 
 const RULES_READ_ADVISORY =
   "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";
@@ -145,6 +148,21 @@ function writeRulesStateFile(file, payload) {
   }
 }
 
+/**
+ * The host to record: `host` when named, else the `RULES_HOST` constant the host file's managed
+ * block declares, else null.
+ */
+function rulesHostName(host) {
+  if (typeof host === "string" && host !== "") return host;
+  return typeof RULES_HOST === "string" && RULES_HOST !== "" ? RULES_HOST : null;
+}
+
+/** A state file's body: `extra`, plus the host that wrote it when `rulesHostName` finds one. */
+function rulesStateBody(extra, host) {
+  const named = rulesHostName(host);
+  return named === null ? extra : { ...extra, host: named };
+}
+
 /** Opportunistic TTL: drops regular state files older than 24h inside a trusted state dir. */
 function rulesAdvisoryGc() {
   try {
@@ -166,14 +184,15 @@ function rulesAdvisoryGc() {
 /**
  * Emit the post-compaction advisory immediately (Codex `SessionStart` `source === "compact"`)
  * while marking `sessionId` startup-advised so a later `PreToolUse` does not emit startup text.
+ * `host` names the host in the state file, as `rulesReadAdviceOnce` does.
  */
-function rulesCompactAdvice(sessionId) {
+function rulesCompactAdvice(sessionId, host) {
   const file = rulesAdvisoryFile(sessionId);
   rulesCompactPendingInProcess.delete(file);
   rulesCompactConsumedInProcess.add(file);
   rulesAdvisedInProcess.add(file);
   try {
-    writeRulesStateFile(file, { at: Date.now() });
+    writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
     rulesCompactConsumedInProcess.delete(file);
     rulesAdvisoryGc();
   } catch {
@@ -204,9 +223,11 @@ function rearmRulesCompactAdvice(sessionId) {
  * The startup advisory the first time `sessionId` is seen, `RULES_COMPACT_ADVISORY` once after
  * `rearmRulesCompactAdvice(sessionId)`, and null otherwise. State lives in the OS temp dir —
  * never in the consumer repo — and is GC'd after 24h. Fail-open: a state-file error falls back
- * to in-process sets instead of throwing.
+ * to in-process sets instead of throwing. `host` (`claude-code`, `codex`, `cursor`, `opencode`
+ * or `antigravity`, default `RULES_HOST`) is written into the session's state file, so
+ * `bkit workflows start` in that chat can confirm which host it runs in.
  */
-function rulesReadAdviceOnce(sessionId) {
+function rulesReadAdviceOnce(sessionId, host) {
   const file = rulesAdvisoryFile(sessionId);
   let pendingCompact = rulesCompactPendingInProcess.has(file);
   try {
@@ -216,14 +237,19 @@ function rulesReadAdviceOnce(sessionId) {
       const onDiskPending =
         !rulesCompactConsumedInProcess.has(file) && raw.includes('"compactPending":true');
       pendingCompact = pendingCompact || onDiskPending;
-      if (!pendingCompact) return null;
-      writeRulesStateFile(file, { at: Date.now() });
+      if (!pendingCompact) {
+        const named = rulesHostName(host);
+        if (named !== null && !raw.includes(`"host":${JSON.stringify(named)}`))
+          writeRulesStateFile(file, rulesStateBody(JSON.parse(raw), host));
+        return null;
+      }
+      writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
       rulesCompactPendingInProcess.delete(file);
       rulesCompactConsumedInProcess.delete(file);
       rulesAdvisoryGc();
       return RULES_COMPACT_ADVISORY;
     }
-    writeRulesStateFile(file, { at: Date.now() });
+    writeRulesStateFile(file, rulesStateBody({ at: Date.now() }, host));
     rulesAdvisedInProcess.add(file);
     rulesCompactConsumedInProcess.delete(file);
     const rearmed = rulesCompactPendingInProcess.delete(file);
diff --git a/DETAILS.md b/DETAILS.md
index 7269e988f..ede032aa1 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,23 +347,23 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2221 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
-    n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>257 symbols · 6 files"]
+    n_bkit_core_engine_render["render<br/>71 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>267 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>181 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|450| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|542| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|463| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|96| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
-  n_bkit_core_engine_commands -->|43| n_bkit_core_engine_render
+  n_bkit_core_engine_commands -->|46| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
   n_bkit_core_engine_ledgers -->|20| n_bkit_core_engine_shared
   n_bkit_core_engine_install -->|19| n_bkit_core_engine_checks
diff --git a/dist/commands/analysis.js b/dist/commands/analysis.js
index 685ec5b93..44ceffafe 100644
--- a/dist/commands/analysis.js
+++ b/dist/commands/analysis.js
@@ -419,6 +419,24 @@ export function computeCompactionRereads(outcomeRows, chatRows = []) {
         rate: compactions > 0 ? rereads / compactions : null,
     };
 }
+/** One row per outcome row whose `models` holds a `main` entry, from its first one. */
+export function computeRunHosts(rows) {
+    const out = [];
+    for (const r of rows) {
+        const main = (r.models ?? []).find((m) => m.role === "main");
+        if (main === undefined)
+            continue;
+        out.push({
+            workflow: r.by?.workflow ?? "",
+            run: r.run?.parentSha ?? "",
+            host: main.host,
+            model: main.model,
+            effort: main.effort,
+            source: main.source,
+        });
+    }
+    return out;
+}
 export function computeRunFigures(outcomeRows, counterRows, complianceRows, chatRows = []) {
     return {
         outcomes: outcomeRows.length,
@@ -430,6 +448,7 @@ export function computeRunFigures(outcomeRows, counterRows, complianceRows, chat
         challengeGate: computeChallengeGate(outcomeRows),
         agentContext: computeAgentContext(outcomeRows),
         compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
+        hosts: computeRunHosts(outcomeRows),
     };
 }
 function runFigureLines(label, f) {
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index 2a29a96ae..df5bc3c52 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -987,3 +987,34 @@ export function bodySkipToken(cwd, sha) {
         return undefined;
     return SKIP_CI_TOKEN.exec(msg.split("\n").slice(1).join("\n"))?.[0] ?? null;
 }
+/**
+ * The names of this process's ancestors, nearest first, and their start times, from one `ps` call
+ * (no arguments, so no command line is read). Stops at 16 ancestors or 250 ms; empty on failure.
+ */
+export function readAncestry() {
+    const res = spawnSync("ps", ["-A", "-o", "pid=,ppid=,lstart=,comm="], {
+        encoding: "utf-8",
+        timeout: 250,
+        maxBuffer: 4 * 1024 * 1024,
+    });
+    if (res.error || res.status !== 0 || typeof res.stdout !== "string")
+        return [];
+    const byPid = new Map();
+    for (const line of res.stdout.split("\n")) {
+        const m = /^\s*(\d+)\s+(\d+)\s+(\w{3}\s+\w{3}\s+\d+\s+[\d:]{8}\s+\d{4})\s+(.+)$/.exec(line);
+        if (m !== null)
+            byPid.set(Number(m[1]), { ppid: Number(m[2]), start: m[3], name: m[4].trim() });
+    }
+    const out = [];
+    let pid = process.ppid;
+    for (let i = 0; i < 16; i++) {
+        const p = byPid.get(pid);
+        if (p === undefined)
+            break;
+        out.push({ name: p.name, start: p.start });
+        if (p.ppid <= 1 || p.ppid === pid)
+            break;
+        pid = p.ppid;
+    }
+    return out;
+}
diff --git a/dist/commands/stats.js b/dist/commands/stats.js
index 6f858aa4b..0fac27364 100644
--- a/dist/commands/stats.js
+++ b/dist/commands/stats.js
@@ -102,6 +102,18 @@ function runFigureSections(f, source) {
         out.push(`Cap: ${context.cap} tokens per agent. ${context.recorded} of ${context.outcomes} runs recorded context.`, "");
         out.push(...table(["Agent type", "Subagents", "Runs", "Peak (tokens)", "Runs over cap"], context.byAgent.map((a) => [a.agent, a.subagents, a.runs, a.peak, a.overCap])));
     }
+    if (f.hosts.length > 0) {
+        out.push("### Hosts and models per run", "");
+        out.push("The host of each run and its main chat's model and effort. Source: `read` from the run's own chat, `matched` from a chat linked by repo, issue and time, `configured` from the installed agent file.", "");
+        out.push(...table(["Workflow", "Run", "Host", "Model", "Effort", "Source"], f.hosts.map((h) => [
+            h.workflow,
+            `\`${h.run.slice(0, 12)}\``,
+            h.host,
+            h.model ?? "—",
+            h.effort ?? "—",
+            h.source,
+        ])));
+    }
     const { compactionRereads } = f;
     out.push("### Post-compaction rules re-reads", "");
     if (compactionRereads.rate === null) {
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 7984e7d15..5768fbd85 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -7,8 +7,10 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { foldFrom, } from "../../ledgers/telemetry.js";
-import { listChatsSync, readChatSync } from "../../shared/chats.js";
-import { git } from "../lib.js";
+import { configuredModel } from "../../render/models.js";
+import { readDirNames, readJsonFile } from "../../shared/json.js";
+import { listChatsSync, PLATFORMS, readChatSync, } from "../../shared/chats.js";
+import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
@@ -262,20 +264,96 @@ export function antigravityTranscripts(env, home) {
     };
 }
 const SESSION_ID = /^[0-9A-Za-z][0-9A-Za-z_-]*$/;
+/** The variable each host sets to its chat id in the shells its chat runs. */
+const HOST_CHAT_VARS = [
+    ["claude-code", "CLAUDE_CODE_SESSION_ID"],
+    ["codex", "CODEX_THREAD_ID"],
+    ["opencode", "OPENCODE_SESSION_ID"],
+    ["cursor", "CURSOR_CONVERSATION_ID"],
+    ["antigravity", "ANTIGRAVITY_CONVERSATION_ID"],
+];
+/** The host a process name belongs to, or undefined. */
+function platformOfProcess(name) {
+    const n = path.basename(name).toLowerCase();
+    if (n.includes("claude"))
+        return "claude-code";
+    if (n.includes("codex"))
+        return "codex";
+    if (n.includes("opencode"))
+        return "opencode";
+    if (n.includes("cursor"))
+        return "cursor";
+    if (n.includes("antigravity") || n === "agy")
+        return "antigravity";
+    return undefined;
+}
+/** The dir the session-start hooks write one `<session id>.json` state file per session into. */
+export const hostHooksDir = () => path.join(os.tmpdir(), `bkit-rules-advisory${typeof process.getuid === "function" ? `-${process.getuid()}` : ""}`);
 /**
- * The chat a host runs this command in, or undefined when the host names none. Claude Code
- * sets `CLAUDE_CODE_SESSION_ID` and Antigravity 2.0 sets `ANTIGRAVITY_CONVERSATION_ID`; nothing
- * in this repo confirms a variable naming the chat on Codex, opencode or Cursor.
+ * The host records in the session-start hooks' state dir: each `<session id>.json` whose
+ * `host` names one of the five hosts. A missing dir or an unreadable file reads as none.
  */
-export function hostChat(env) {
-    const claudeId = env.CLAUDE_CODE_SESSION_ID;
-    if (claudeId !== undefined && claudeId !== "") {
-        return SESSION_ID.test(claudeId) ? { platform: "claude-code", id: claudeId } : undefined;
+export function readHostHooks(dir = hostHooksDir()) {
+    const names = readDirNames(dir);
+    if (!names.ok)
+        return [];
+    const out = [];
+    for (const name of names.names) {
+        if (!name.endsWith(".json"))
+            continue;
+        const session = name.slice(0, -".json".length);
+        if (session === "no-session" || !SESSION_ID.test(session))
+            continue;
+        const body = readJsonFile(path.join(dir, name));
+        if (!body.ok)
+            continue;
+        const host = body.value?.host;
+        if (typeof host === "string" && PLATFORMS.includes(host))
+            out.push({ host: host, session });
     }
-    const agyId = env.ANTIGRAVITY_CONVERSATION_ID;
-    return agyId !== undefined && SESSION_ID.test(agyId)
-        ? { platform: "antigravity", id: agyId }
-        : undefined;
+    return out;
+}
+/** The host's own chat-id variable, when set to a well-formed id. */
+function ownChatId(env, platform) {
+    const name = HOST_CHAT_VARS.find(([p]) => p === platform)[1];
+    const id = env[name];
+    return id !== undefined && SESSION_ID.test(id) ? id : undefined;
+}
+/**
+ * The host this command runs in, and its chat when the host names one:
+ * 1. One chat-id variable a session-start hook record confirms (same host, same id).
+ * 2. Else the nearest host program among the parent processes, with only that host's own
+ *    variable read: a host started from another host's shell inherits the other's variable.
+ * 3. Else, with no host program found, the one host whose variable is set.
+ * 4. Else `unknown`.
+ * `evidence` defaults to this process's ancestry and the hooks' state dir.
+ */
+export function hostChat(env, evidence) {
+    const { ancestry, hooks } = evidence ?? {
+        ancestry: readAncestry().map((a) => a.name),
+        hooks: readHostHooks(),
+    };
+    const confirmed = HOST_CHAT_VARS.flatMap(([platform]) => {
+        const id = ownChatId(env, platform);
+        return id !== undefined && hooks.some((h) => h.host === platform && h.session === id)
+            ? [{ platform, id }]
+            : [];
+    });
+    if (confirmed.length === 1)
+        return confirmed[0];
+    for (const name of ancestry) {
+        const platform = platformOfProcess(name);
+        if (platform === undefined)
+            continue;
+        const id = ownChatId(env, platform);
+        return id === undefined ? { platform } : { platform, id };
+    }
+    const set = HOST_CHAT_VARS.filter(([p]) => ownChatId(env, p) !== undefined);
+    if (set.length === 1) {
+        const platform = set[0][0];
+        return { platform, id: ownChatId(env, platform) };
+    }
+    return { platform: "unknown" };
 }
 /**
  * A chat's fingerprint on `session` status rows: `fp:` + the first 12 hex of
@@ -389,6 +467,165 @@ export function agentContextBlock(startMs, endMs, src, chats = []) {
     return (hostContextBlock("claude-code", startMs, endMs, src.claudeDir, null, wanted) ??
         hostContextBlock("antigravity", startMs, endMs, src.appDataDir, null, wanted));
 }
+/** Whether a model call's time falls inside the run. */
+const inRun = (r, startMs, endMs) => r.time !== null && r.time >= startMs && r.time <= endMs;
+/**
+ * The model calls of one chat inside the run. A chat whose calls carry no time at all (the host
+ * keeps none) counts every call.
+ */
+function runCalls(records, startMs, endMs) {
+    const calls = records.filter((r) => r.kind === "model-call");
+    if (calls.every((c) => c.time === null))
+        return calls;
+    return calls.filter((c) => inRun(c, startMs, endMs));
+}
+/** The model and effort of most calls; a tie goes to the pair called later. */
+function mostUsed(calls) {
+    const tally = new Map();
+    calls.forEach((c, i) => {
+        const key = JSON.stringify([c.model, c.effort]);
+        const t = tally.get(key) ?? { n: 0, last: -Infinity, i };
+        t.n++;
+        t.last = Math.max(t.last, c.time ?? -Infinity);
+        t.i = i;
+        tally.set(key, t);
+    });
+    let best;
+    for (const entry of tally) {
+        const [, t] = entry;
+        if (best === undefined ||
+            t.n > best[1].n ||
+            (t.n === best[1].n && (t.last > best[1].last || (t.last === best[1].last && t.i > best[1].i))))
+            best = entry;
+    }
+    if (best === undefined)
+        return { model: null, effort: null };
+    const [model, effort] = JSON.parse(best[0]);
+    return { model, effort };
+}
+/** The agents the main chat's subagent-starting calls name, one per call made inside the run. */
+function agentCallsInRun(records, startMs, endMs) {
+    const out = [];
+    let at = null;
+    for (const r of records) {
+        if (r.kind === "time")
+            at = r.time;
+        else if (r.kind === "model-call" && r.time !== null)
+            at = r.time;
+        else if (r.kind === "tool-call" && r.agent !== null && at !== null)
+            if (at >= startMs && at <= endMs)
+                out.push(r.agent);
+    }
+    return out;
+}
+/**
+ * The run's host, model and effort, for the main chat and each subagent prompt:
+ * - The run's chats are those `listChatsSync` links to it: by the run's `session` fingerprints
+ *   or the closing chat's id (`read`), else by repo, issue and time (`matched`).
+ * - Each linked chat gives one `main` entry, with the model and effort of most of its model
+ *   calls inside the run, and one `subagent` entry per subagent chat with a model call inside the
+ *   run, with that chat's model, effort and agent.
+ * - A subagent call in a main chat whose subagent chat was not read gets a `configured` entry
+ *   from the agent file installed for that host (`configuredModel`); a call naming no agent
+ *   gets none.
+ * - A host the run's `session` rows or the closing chat name, with no chat read, gets a `main`
+ *   entry with model and effort empty.
+ * Never throws: a chat that cannot be read leaves its fields empty.
+ */
+export function modelsBlock(o) {
+    const { startMs, endMs } = o;
+    const sessions = runChats(o.rows);
+    const chatId = o.chat?.id !== undefined && o.chat.platform !== "unknown"
+        ? { platform: o.chat.platform, id: o.chat.id }
+        : undefined;
+    const matchable = o.repo !== undefined && o.repo !== "" && typeof o.issue === "number";
+    let entries = [];
+    if (sessions.length > 0 || chatId !== undefined || matchable) {
+        try {
+            entries = listChatsSync(o.home, {
+                run: {
+                    sessions,
+                    ...(chatId === undefined ? {} : { chat: chatId }),
+                    ...(matchable ? { repo: o.repo, issue: o.issue, start: startMs, end: endMs } : {}),
+                },
+            });
+        }
+        catch (err) {
+            o.log?.(`[bkit-telemetry] chats not listed: ${err.message}`);
+        }
+    }
+    const out = [];
+    const found = new Set();
+    for (const entry of entries) {
+        const host = entry.platform;
+        const source = entry.link ?? "read";
+        found.add(chatFingerprint(host, entry.id));
+        found.add(host);
+        let chat = { main: [], subs: [] };
+        try {
+            chat = readChatSync(entry);
+        }
+        catch (err) {
+            o.log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
+        }
+        out.push({
+            role: "main",
+            host,
+            ...mostUsed(runCalls(chat.main, startMs, endMs)),
+            agent: null,
+            source,
+        });
+        const readAgents = new Map();
+        for (const sub of chat.subs) {
+            const calls = runCalls(sub.records, startMs, endMs);
+            if (calls.length === 0)
+                continue;
+            out.push({ role: "subagent", host, ...mostUsed(calls), agent: sub.agent, source });
+            if (sub.agent !== null)
+                readAgents.set(sub.agent, (readAgents.get(sub.agent) ?? 0) + 1);
+        }
+        for (const agent of agentCallsInRun(chat.main, startMs, endMs)) {
+            const left = readAgents.get(agent) ?? 0;
+            if (left > 0) {
+                readAgents.set(agent, left - 1);
+                continue;
+            }
+            const configured = configuredModel(o.root, host, agent);
+            out.push({
+                role: "subagent",
+                host,
+                model: configured?.model ?? null,
+                effort: configured?.effort ?? null,
+                agent,
+                source: "configured",
+            });
+        }
+    }
+    const named = [
+        ...o.rows
+            .filter((r) => r.type === "session")
+            .map((r) => ({ host: str(r.platform), session: str(r.session) })),
+        ...(o.chat === undefined
+            ? []
+            : [
+                {
+                    host: o.chat.platform,
+                    session: chatId === undefined ? null : chatFingerprint(chatId.platform, chatId.id),
+                },
+            ]),
+    ];
+    for (const { host, session } of named) {
+        if (host === null || host === "unknown")
+            continue;
+        const key = session ?? host;
+        if (found.has(key))
+            continue;
+        found.add(key);
+        found.add(host);
+        out.push({ role: "main", host, model: null, effort: null, agent: null, source: "read" });
+    }
+    return out;
+}
 /**
  * After the close's CI dispatch: append the run's `outcome` row again with the
  * dispatch added to `ci`, and `ending` `close-failed` when CI never started
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 87e2c6a9c..44b4e79ae 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -36,8 +36,8 @@ import { CommandError, DEV, EXIT, git, isSharedBranch, parseJson, repoRoot, runG
 import { anchorBkitStatus, pushBranch, readAnchor, restoreBranchRows, stampAnchor, } from "./branches.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, issueParts, parseComments, sortOldestFirst, trackerState, transitionLabels, } from "./issues.js";
 import { EXIT_EMPTY, activeRecord, changedOutside, appendRunCommits, commitBookkeeping, gitRaw, nulList, ownPathCommit, ownSet, removeRecord, appendLedgerRows, runRows, unionLedgers, writeParkedCommits, } from "./ledgers.js";
-import { readIssueTracker } from "./fids.js";
-import { agentContextBlock, antigravityTranscripts, buildBlock, chatFingerprint, ciList, claudeTranscripts, hostChat, planBlock, planFiles, runChats, runLines, runStatusRows, stepsBlock, timeBlock, } from "./run-facts.js";
+import { issueIdOf, readIssueTracker } from "./fids.js";
+import { agentContextBlock, antigravityTranscripts, buildBlock, chatFingerprint, ciList, claudeTranscripts, hostChat, modelsBlock, planBlock, planFiles, runChats, runLines, runStatusRows, stepsBlock, timeBlock, } from "./run-facts.js";
 import { buildSummary, refOf, SUMMARY_WORKFLOWS } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
 import { EXIT_LOCK_BUSY, EXIT_REMOVE_FAILED, EXIT_SPLIT_BUCKET, acquireWorkflowLock, owns, readHolder, readRunsLenient, releaseLock, resolveMonth, workflowLockPath, } from "./locks.js";
@@ -83,15 +83,14 @@ function whereInTree(cwd, o) {
 }
 const headSha = (cwd) => git(cwd, ["rev-parse", "HEAD"]) ?? "";
 /**
- * Append a `session` row naming the chat that runs this start (`hostChat`), as its
- * fingerprint, unless the current run's latest `session` row already names it. Nothing when
- * the host names no chat. The close and the harvest read the run's chats from these rows.
+ * Append a `session` row naming the host that runs this start (`hostChat`), `unknown` when
+ * none is found, and its chat as a fingerprint when the host names one, unless the current
+ * run's latest `session` row already names the same host and chat. The close and the harvest
+ * read the run's hosts and chats from these rows.
  */
 export function recordChat(file, workflow, env) {
     const chat = hostChat(env);
-    if (chat === undefined)
-        return;
-    const session = chatFingerprint(chat.platform, chat.id);
+    const session = chat.id === undefined ? undefined : chatFingerprint(chat.platform, chat.id);
     const events = readStatusEvents(file);
     const startAt = lastOfType(events, "workflow-started", workflow)?.at;
     const last = events
@@ -99,14 +98,14 @@ export function recordChat(file, workflow, env) {
         e.workflow === workflow &&
         (startAt === undefined || String(e.at) >= startAt))
         .at(-1);
-    if (last?.session === session)
+    if (last !== undefined && last.platform === chat.platform && last.session === session)
         return;
     const row = {
         type: "session",
         workflow,
         at: statusTimestamp(),
         platform: chat.platform,
-        session,
+        ...(session === undefined ? {} : { session }),
     };
     fs.appendFileSync(file, appendLine(row));
 }
@@ -1268,6 +1267,20 @@ export function closeWorkflow(cwd, o, log) {
             ...claudeTranscripts(process.env),
             ...antigravityTranscripts(process.env, home),
         }, runChats(runRowsOf));
+    const issue = issueIdOf(o.fid, "github");
+    const models = startKnown === undefined
+        ? undefined
+        : modelsBlock({
+            rows: runRowsOf,
+            startMs: startKnown,
+            endMs,
+            chat: hostChat(process.env),
+            root: where.tree,
+            home,
+            repo: resolveRepoSlug(where.root),
+            issue: issue === null ? null : Number(issue),
+            log,
+        });
     const outcomeRow = {
         kind: "outcome",
         by,
@@ -1287,6 +1300,7 @@ export function closeWorkflow(cwd, o, log) {
             }
             : {}),
         ...(context === undefined ? {} : { context }),
+        ...(models === undefined ? {} : { models }),
         ...(cov ? { ship: { coverage: cov } } : {}),
     };
     const stats = path.join(where.tree, ".bkit", "stats.jsonl");
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index 512c0b835..b804e52f1 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -311,6 +311,8 @@ export function mintTs(after) {
  * tokens" per build group). Rows store peaks only; readers judge them against this.
  */
 export const AGENT_CONTEXT_CAP = 160_000;
+export const MODEL_ENTRY_ROLES = new Set(["main", "subagent"]);
+export const MODEL_ENTRY_SOURCES = new Set(["read", "matched", "configured"]);
 export const OUTCOME_ENDINGS = new Set(["done", "close-failed", "held"]);
 export const RUN_ENDINGS = new Set([
     "done",
@@ -1198,6 +1200,26 @@ export function validate(event) {
             if (ctxCompProblem !== undefined)
                 return { ok: false, reason: ctxCompProblem };
         }
+        const models = e["models"];
+        if (models !== undefined) {
+            if (!Array.isArray(models))
+                return { ok: false, reason: "outcome models must be an array" };
+            const nullableStr = (v) => v === null || typeof v === "string";
+            for (const [i, m] of models.entries()) {
+                if (!isObj(m) ||
+                    !MODEL_ENTRY_ROLES.has(String(m["role"])) ||
+                    !MODEL_ENTRY_SOURCES.has(String(m["source"])) ||
+                    typeof m["host"] !== "string" ||
+                    !nullableStr(m["model"]) ||
+                    !nullableStr(m["effort"]) ||
+                    !nullableStr(m["agent"])) {
+                    return {
+                        ok: false,
+                        reason: `outcome models[${i}] needs role main|subagent, source read|matched|configured, a host string and model, effort and agent as string or null`,
+                    };
+                }
+            }
+        }
         const outcomeCompProblem = compactionBoundsProblem("outcome", e);
         if (outcomeCompProblem !== undefined)
             return { ok: false, reason: outcomeCompProblem };
diff --git a/dist/render/models.js b/dist/render/models.js
index 2bc6566e8..46c498d5c 100644
--- a/dist/render/models.js
+++ b/dist/render/models.js
@@ -1,9 +1,11 @@
 // render/models.ts — the `.bkit/prompts.md` § Models lookup: per-host model pins, consumer
 // overrides, and the effort map.
 import * as fs from "node:fs";
+import * as path from "node:path";
 import { findLineAnchoredMarkers, selectMarkers } from "../install/managed-block.js";
 import { LOG_PREFIX } from "../shared/log-prefix.js";
 import { OPENCODE_PROVIDERS, OPENCODE_PROVIDER_DEFAULTS, } from "../shared/egress.js";
+import { ANTIGRAVITY_AGENTS_DIR, parseFrontmatter } from "./hosts.js";
 /**
  * Parse .bkit/prompts.md § Models table → Map<name, columnValue>.
  * columnHeader is the column header label to extract (e.g. "Cursor model", "opencode model").
@@ -318,3 +320,81 @@ export function opencodeProviderId(providerKey) {
 export function isOpencodeProvider(value) {
     return OPENCODE_PROVIDERS.some((provider) => provider === value);
 }
+/**
+ * Per host: the agent file install renders from the § Models pins and the effort map, relative
+ * to the checkout, and the keys holding the model and the effort.
+ */
+const CONFIGURED_AGENT_FILES = {
+    "claude-code": { file: (a) => `.claude/agents/${a}.md`, model: "model", effort: "effort" },
+    cursor: { file: (a) => `.cursor/agents/${a}.md`, model: "model", effort: "effort" },
+    opencode: { file: (a) => `.opencode/agents/${a}.md`, model: "model", effort: "variant" },
+    codex: {
+        file: (a) => `.codex/agents/${a}.toml`,
+        model: "model",
+        effort: "model_reasoning_effort",
+        toml: true,
+    },
+    antigravity: {
+        file: (a) => `${ANTIGRAVITY_AGENTS_DIR}/${a}.md`,
+        model: "model",
+        effort: "effort",
+    },
+};
+/** The top-level `key = "value"` strings of a TOML file, skipping `"""` multi-line strings. */
+function tomlTopStrings(text) {
+    const out = new Map();
+    let inBlock = false;
+    for (const line of text.split("\n")) {
+        if (inBlock) {
+            if (line.includes('"""'))
+                inBlock = false;
+            continue;
+        }
+        if (/=\s*"""/.test(line)) {
+            inBlock = !/=\s*""".*"""/.test(line);
+            continue;
+        }
+        const m = /^([A-Za-z_][\w-]*)\s*=\s*"((?:[^"\\]|\\.)*)"\s*$/.exec(line);
+        if (m !== null)
+            out.set(m[1], m[2].replace(/\\(["\\])/g, "$1"));
+    }
+    return out;
+}
+/**
+ * The model and effort in the agent file bkit installed for `agent` on `platform` under `root`
+ * (`.claude/agents/<agent>.md` model / effort, `.cursor/agents/<agent>.md` model / effort,
+ * `.opencode/agents/<agent>.md` model / variant, `.codex/agents/<agent>.toml` model /
+ * model_reasoning_effort, `<ANTIGRAVITY_AGENTS_DIR>/<agent>.md` model / effort). An absent effort
+ * is null. Null when the host is unknown or the file is missing, unreadable or names no model.
+ * Never exits, unlike `parseModelLookupForColumn`.
+ */
+export function configuredModel(root, platform, agent) {
+    const spec = CONFIGURED_AGENT_FILES[platform];
+    if (spec === undefined || !/^[\w.-]+$/.test(agent))
+        return null;
+    let text;
+    try {
+        text = fs.readFileSync(path.join(root, spec.file(agent)), "utf-8");
+    }
+    catch {
+        return null;
+    }
+    let fields;
+    if (spec.toml === true)
+        fields = tomlTopStrings(text);
+    else {
+        const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
+        if (fm === null)
+            return null;
+        fields = parseFrontmatter(fm[1]);
+    }
+    const value = (key) => {
+        const v = fields
+            .get(key)
+            ?.trim()
+            .replace(/^(["'])(.*)\1$/, "$2");
+        return v === undefined || v === "" ? null : v;
+    };
+    const model = value(spec.model);
+    return model === null ? null : { model, effort: value(spec.effort) };
+}
diff --git a/dist/shared/chats.js b/dist/shared/chats.js
index d60939f6a..2990e2cbf 100644
--- a/dist/shared/chats.js
+++ b/dist/shared/chats.js
@@ -415,6 +415,7 @@ class Out {
             shell: o.shell ?? null,
             readPath: o.readPath ?? null,
             partial: o.partial ?? false,
+            agent: o.agent ?? null,
         });
     }
     result(id, isError, output) {
@@ -528,6 +529,7 @@ function claudeRecords(file) {
                         shell: name === "Bash" ? (str(input.command) ?? "") : null,
                         readPath: name === "Read" ? (str(input.file_path) ?? "") : null,
                         partial: input.offset !== undefined || input.limit !== undefined,
+                        agent: name === "Agent" || name === "Task" ? str(input.subagent_type) : null,
                     });
                     if (name === "Skill")
                         o.skill(str(input.skill), str(input.args), finite(ts));
@@ -1379,6 +1381,9 @@ function linkOf(e, run) {
         run.start === undefined ||
         run.end === undefined)
         return null;
+    // A chat last written before the run started cannot overlap it: skip reading it.
+    if (e.mtime < run.start)
+        return null;
     const records = e.members[0].read();
     const times = records.flatMap((r) => (r.kind === "time" ? [r.time] : []));
     if (times.length === 0)
diff --git a/docs/capabilities.md b/docs/capabilities.md
index ac345020c..557afd44c 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,23 +126,23 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2221 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
-    n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>257 symbols · 6 files"]
+    n_bkit_core_engine_render["render<br/>71 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>267 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>181 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|450| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|542| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|463| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|96| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
-  n_bkit_core_engine_commands -->|43| n_bkit_core_engine_render
+  n_bkit_core_engine_commands -->|46| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
   n_bkit_core_engine_ledgers -->|20| n_bkit_core_engine_shared
   n_bkit_core_engine_install -->|19| n_bkit_core_engine_checks
@@ -235,11 +235,11 @@ flowchart LR
     n_bkit_core_engine_shared_package_roots[".bkit/core/engine/shared/package-roots<br/>16 symbols · 1 files"]
   end
   subgraph gncustom_telemetry["Telemetry"]
-    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>48 symbols · 1 files"]
+    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>50 symbols · 1 files"]
     n_bkit_core_engine_commands_comply[".bkit/core/engine/commands/comply<br/>20 symbols · 1 files"]
     n_bkit_core_engine_commands_stats[".bkit/core/engine/commands/stats<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_placeholders[".bkit/core/engine/install/placeholders<br/>6 symbols · 1 files"]
-    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>127 symbols · 1 files"]
+    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>130 symbols · 1 files"]
   end
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     subgraph gn_bkit_core_engine_checks[".bkit/core/engine/checks"]
@@ -272,7 +272,7 @@ flowchart LR
       end
       n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>8 symbols · 1 files"]
       n_bkit_core_engine_commands_land["land<br/>16 symbols · 1 files"]
-      n_bkit_core_engine_commands_lib["lib<br/>88 symbols · 1 files"]
+      n_bkit_core_engine_commands_lib["lib<br/>89 symbols · 1 files"]
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>24 symbols · 1 files"]
@@ -296,7 +296,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_prs["prs<br/>57 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>39 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>33 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>46 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>88 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>20 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>40 symbols · 1 files"]
@@ -336,7 +336,7 @@ flowchart LR
     end
     subgraph gn_bkit_core_engine_render[".bkit/core/engine/render"]
       n_bkit_core_engine_render_hosts["hosts<br/>32 symbols · 1 files"]
-      n_bkit_core_engine_render_models["models<br/>19 symbols · 1 files"]
+      n_bkit_core_engine_render_models["models<br/>22 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_shared[".bkit/core/engine/shared"]
       n_bkit_core_engine_shared_branches["branches<br/>4 symbols · 1 files"]
@@ -362,8 +362,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_ci_ci -->|39| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|36| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|36| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_workflows -->|34| n_bkit_core_engine_commands_workflow_ledgers
-  n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|32| n_bkit_core_engine_ledgers_telemetry
@@ -396,6 +396,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_branches -->|19| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_checks_before_index -->|19| n_bkit_core_engine_checks_before_repo
+  n_bkit_core_engine_commands_analysis -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_steps -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
@@ -405,7 +406,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|18| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_opencode -->|18| n_bkit_core_engine_install_write
-  n_bkit_core_engine_commands_analysis -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_context -->|17| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
@@ -437,6 +437,8 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_tests
+  n_bkit_core_engine_commands_workflow_run_facts -->|14| n_bkit_core_engine_shared_chats
+  n_bkit_core_engine_commands_workflow_run_facts -->|14| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_summary -->|14| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers_telemetry
@@ -447,7 +449,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_junit -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
-  n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_package_roots
@@ -587,7 +588,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_tracker
-  n_bkit_core_engine_commands_workflow_run_facts -->|6| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_summary -->|6| n_bkit_core_engine_commands_workflow_summary_findings
   n_bkit_core_engine_commands_workflow_tests_base -->|6| n_bkit_core_engine_ledgers_status
@@ -596,6 +596,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tracker -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_steps
+  n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_ci_ci
   n_bkit_core_engine_install_cloud_env -->|6| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_cloud_env -->|6| n_bkit_core_engine_install_placeholders
@@ -809,8 +810,8 @@ flowchart LR
   linkStyle 85 stroke:#59636e,stroke-width:6px
   linkStyle 86 stroke:#59636e,stroke-width:6px
   linkStyle 87 stroke:#59636e,stroke-width:6px
-  linkStyle 88 stroke:#59636eb3,stroke-width:3px
-  linkStyle 89 stroke:#59636eb3,stroke-width:3px
+  linkStyle 88 stroke:#59636e,stroke-width:6px
+  linkStyle 89 stroke:#59636e,stroke-width:6px
   linkStyle 90 stroke:#59636eb3,stroke-width:3px
   linkStyle 91 stroke:#59636eb3,stroke-width:3px
   linkStyle 92 stroke:#59636eb3,stroke-width:3px
@@ -892,7 +893,7 @@ flowchart LR
   linkStyle 168 stroke:#59636eb3,stroke-width:3px
   linkStyle 169 stroke:#59636eb3,stroke-width:3px
   linkStyle 170 stroke:#59636eb3,stroke-width:3px
-  linkStyle 171 stroke:#59636e80,stroke-width:2px
+  linkStyle 171 stroke:#59636eb3,stroke-width:3px
   linkStyle 172 stroke:#59636e80,stroke-width:2px
   linkStyle 173 stroke:#59636e80,stroke-width:2px
   linkStyle 174 stroke:#59636e80,stroke-width:2px
@@ -973,6 +974,7 @@ flowchart LR
   linkStyle 249 stroke:#59636e80,stroke-width:2px
   linkStyle 250 stroke:#59636e80,stroke-width:2px
   linkStyle 251 stroke:#59636e80,stroke-width:2px
+  linkStyle 252 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 8efe38986..4423bf671 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -200,3 +200,5 @@
 {"schema":3,"ts":1796887684470,"firstTs":1796862711986,"updates":2,"kind":"knowledge","key":"tracker-fallback-replacement-needs-authoritative-labels","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-5"},"references":["#1135",".bkit/core/engine/commands/workflow/issues.ts",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/.bkit/workflows.md"],"summary":"A replace-all tracker fallback needs authoritative current labels, including when its native write failed.","description":"A failed provider read must not turn an empty default into a full replacement. A successful read followed by a failed write must expose that fresh set to fallback, rather than an earlier supplied/default set. Preserve state and board fallback independently.","rootCause":"The native writer and printed fallback payload used different sources of label truth.","remediation":"Print labels: null whenever the engine read fails, with add/remove. The fallback makes one MCP read and writes labels read plus add minus remove, else the Step 1 --label snapshot plus add minus remove, else add alone (owner decision 1135-unknown-labels-write-rule-adds-only). Do not omit label writes. Keep an empty array distinct from unknown labels."}
 {"schema":3,"ts":1797056240409,"firstTs":1797056240409,"updates":1,"kind":"knowledge","key":"gitignore-harvest-line-also-ignores-scripts-harvest","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-opus-5-5"},"references":[".gitignore","scripts/harvest/fixtures/","scripts/harvest/fixture-report.mjs"],"summary":"The .gitignore line harvest/ also ignores scripts/harvest/, so new files there are silently left out of git status and commits.","description":"A new file under scripts/harvest/ (the five-host fixture home and its five-hosts-stats.md snapshot) does not show in git status, because the unanchored harvest/ pattern matches any folder named harvest. Separately, running an old bkit-harvest.mjs copy with its path as a node -e argument makes its main guard fire, because process.argv[1] then equals the script path.","rootCause":"The ignore pattern harvest/ is unanchored; the harvest's main guard compares process.argv[1] with its own path.","remediation":"Force-add new files under scripts/harvest/ with git add -f and list them in the step log. Pass an old harvest copy's path to node -e through an environment variable, not argv."}
 {"schema":3,"ts":1797056929538,"firstTs":1797056929538,"updates":1,"kind":"knowledge","key":"harvest-repo-cache-makes-fixture-report-depend-on-test-order","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-5"},"references":["scripts/harvest/bkit-harvest.mjs","scripts/harvest/bkit-harvest.test.mjs","scripts/harvest/fixture-report.mjs"],"summary":"A fixture report built with the shared bkit-harvest.mjs import in bkit-harvest.test.mjs names repos that earlier tests resolved, so it differs from a report built in a fresh process.","description":"bkit-harvest.mjs keeps a module-level repoCache, and buildLookup names every repo in it. Earlier tests in bkit-harvest.test.mjs resolve acme/widget, so the five-host fixture's Antigravity report shows widget#657 where the committed snapshot shows the fingerprint fp:76ac15c8df95.","rootCause":"repoCache in scripts/harvest/bkit-harvest.mjs is module state shared by every test in the file.","remediation":"Build a fixture report that is compared byte for byte from a fresh module instance: await import(`./bkit-harvest.mjs?<unique-tag>`)."}
+{"schema":3,"ts":1797062076241,"firstTs":1797062076241,"updates":1,"kind":"knowledge","key":"close-reads-every-host-chat-under-home-isolate-home-in-tests","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1208",".bkit/core/engine/commands/workflow/run-facts.ts (modelsBlock)",".bkit/core/engine/commands/workflow/workflows.test.ts",".bkit/core/engine/commands/workflow/progress.integration.test.ts"],"summary":"`bkit workflows close` reads every host's chats under HOME to fill `outcome.models`; a test that closes a run must give it an empty HOME","description":"The close lists Claude, Codex, OpenCode, Cursor and Antigravity chats under HOME to find the run's chats and to match chats by repo, issue and time. A test fixture repo with a real-looking origin and a numeric issue makes every developer chat newer than the run start a match candidate, so a close test opened every file under ~/.codex/archived_sessions and ran for minutes.","rootCause":"Test fixtures dated in the past and the developer's real HOME: the matching pass reads every chat changed after the run start.","remediation":"In a test file that runs `bkit workflows close`, stub HOME to a fresh empty temp dir in `beforeEach` (`vi.stubEnv(\"HOME\", dir)`) and restore it with `vi.unstubAllEnvs()`.","status":"ACTIVE"}
+{"schema":3,"ts":1797062076242,"firstTs":1797062076242,"updates":1,"kind":"knowledge","key":"macos-first-exec-of-a-fresh-script-takes-about-300-ms","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1208",".bkit/core/engine/commands/lib.ts (readAncestry)",".bkit/core/engine/commands/lib.test.ts"],"summary":"On macOS a freshly written executable script takes about 300 ms to start the first time, so a spawn timeout under that fails against a test stub","description":"`readAncestry` spawns `ps`, and its tests replace `ps` with a shell script written to a temp dir just before the call. With a 250 ms spawn timeout the stub timed out on every run (ETIMEDOUT), while the real `ps` answers well within it.","rootCause":"macOS checks a newly written executable on its first run, which adds roughly 280 to 320 ms.","remediation":"Give spawned helpers that tests stub with fresh scripts a timeout of at least 1 s; `readAncestry` uses 1000 ms.","status":"ACTIVE"}
diff --git a/vitest.setup.ts b/vitest.setup.ts
index 61ef02de3..5ba5acd65 100644
--- a/vitest.setup.ts
+++ b/vitest.setup.ts
@@ -66,12 +66,16 @@ afterAll(() => {
 // Tests of that lookup clear it with `vi.stubEnv("BKIT_NO_UPDATE_CHECK", "")`.
 process.env.BKIT_NO_UPDATE_CHECK = "1";
 
-// No test reads the developer's real Claude Code or Antigravity 2.0 transcripts: `workflows close`
-// finds the running session's transcripts from `CLAUDE_CODE_SESSION_ID` under `CLAUDE_CONFIG_DIR`
-// or `ANTIGRAVITY_CONVERSATION_ID` under `ANTIGRAVITY_APP_DATA_DIR` (`commands/workflow/run-facts.ts`).
+// No test reads the developer's real chats: `workflows start` and `close` name the running chat
+// from each host's chat-id variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`,
+// `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`) and read it under
+// `CLAUDE_CONFIG_DIR` or `ANTIGRAVITY_APP_DATA_DIR` (`commands/workflow/run-facts.ts`).
 // A test of that read sets its own variables.
 delete process.env.CLAUDE_CODE_SESSION_ID;
 delete process.env.CLAUDE_CONFIG_DIR;
+delete process.env.CODEX_THREAD_ID;
+delete process.env.OPENCODE_SESSION_ID;
+delete process.env.CURSOR_CONVERSATION_ID;
 delete process.env.ANTIGRAVITY_CONVERSATION_ID;
 delete process.env.ANTIGRAVITY_APP_DATA_DIR;
 
