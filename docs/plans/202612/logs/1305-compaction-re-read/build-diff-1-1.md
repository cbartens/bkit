diff --git a/.agents/plugins/bkit/hooks/bkit-rules.cjs b/.agents/plugins/bkit/hooks/bkit-rules.cjs
index 36bbedaad..f45341e75 100644
--- a/.agents/plugins/bkit/hooks/bkit-rules.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-rules.cjs
@@ -54,7 +54,7 @@ const RULES_READ_ADVISORY =
   "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";
 
 const RULES_COMPACT_ADVISORY =
-  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.";
+  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.";
 
 /**
  * The OS-temp dir holding one state file per session the advisory already reached. Per
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index e68d21b93..69982b5dc 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -425,16 +425,33 @@ The session-start nudge, on all five hosts (Claude, Codex, Antigravity, Cursor,
 | Cursor | `.cursor/hooks/bkit-preflight.sh` | `.cursor/hooks.json` → `hooks.sessionStart` | same part, same one-document merge, in Cursor's `{ additional_context }` shape |
 | OpenCode | `.opencode/plugin/bkit-rules.js` | `.opencode/opencode.json` → `plugin` array (spec `./plugin/bkit-rules.js`) | no session-start event: appended to the first deliverable tool result in `execute.after` (`tool.execute.after` on 1.x), and re-armed on each session compaction |
 
-**After a compaction:** A compaction replaces the agent's read of `.agents/rules.md` with a summary, so the read must be repeated.
+**After a compaction:** A compaction replaces the agent's reads of `.agents/rules.md` and of the `/bkit-*` workflow file it runs with a summary, and the agent can lose its place in the run. On Claude, Codex and OpenCode, one fixed message asks for three steps:
 
-- Claude: `SessionStart` fires again with `source: "compact"`. The hook sends `BKIT_RULES_COMPACT_ADVISORY` in place of the startup sentence: the earlier read is gone, read the file again before the next action. Every other `source` gets the startup sentence.
+1. Read `.agents/rules.md` again.
+2. When running a `/bkit-*` workflow, read its workflow file again to its last line, continuing from where a read stops early.
+3. Find the place in the run's record (the `status resume` command the workflow's **Resume** rule names, or the manager notes for `/bkit-manage`) and carry on without first running Steps 1-2 again.
+
+A subagent whose context compacts gets the same message. A resumed session does not get it.
+
+- Claude: `SessionStart` fires again with `source: "compact"`. The hook sends `BKIT_RULES_COMPACT_ADVISORY` in place of the startup sentence. Every other `source` gets the startup sentence.
 - Codex: `SessionStart` fires with `source: "compact"`. `bkit-rules.cjs` emits `RULES_COMPACT_ADVISORY` under `hookEventName: "SessionStart"` and marks the session advised so `PreToolUse` stays silent.
 - OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x, including 2.6.5, delivers `session.compaction.ended` (`ev.data.sessionID`) on the stream that `ctx.event.subscribe({ types: ["session.compaction.ended"] })` returns in `setup(ctx)`; `bkit-rules.js` reads that stream in the background. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call.
-- Cursor, Antigravity: neither host exposes a verified native post-compaction context-injection route. Cursor `preCompact` fires before the summary and `sessionStart` is not verified to re-fire after compaction, and Antigravity exposes no compaction hook (§ ReadGuard). No advisory follows `/compact` or a resumed session on Grok Build 2.0.25 (`agent -c`), Antigravity CLI 1.6.1 (`--continue`) or Antigravity App 2.41.3.
+- Cursor, Antigravity: bkit sends no message after a compaction on either host. Cursor `preCompact` fires before the summary and `sessionStart` does not fire again after `/compact` (Grok Build 2.0.25), and Antigravity has no compaction hook (§ ReadGuard). No advisory follows `/compact` or a resumed session on Grok Build 2.0.25 (`agent -c`), Antigravity CLI 1.6.1 (`--continue`) or Antigravity App 2.41.3.
+
+**Live check:** Each row sends the message above after a real compaction. The result comes from the agent's tool calls in the host's transcript.
+
+<!-- prettier-ignore -->
+| Host | Version | Check | Result | Date |
+| --- | --- | --- | --- | --- |
+| Claude Code | 2.1.358 | Main chat running `/bkit-build`, `claude-sonnet-5-6`, after `/compact` | Pass: reads the rules and the whole workflow file, runs `status resume` and carries on at Step 8 | 2027-01-02 |
+| codex-cli | 0.179.0 | Main chat running `/bkit-build`, `gpt-6.3-astra`, after automatic compaction | Pass: reads the rules and the whole workflow file (a truncated `cat`, then `sed` ranges), runs `status resume` and carries on at Step 8 | 2027-01-02 |
+| OpenCode | 2.7.0 | Main chat running `/bkit-build`, `openrouter/~anthropic/claude-sonnet-latest`, after a session compaction | Pass: reads the rules and the whole workflow file, runs `status resume` and carries on at Step 8. The message arrives with the first tool result after the compaction | 2027-01-02 |
+| Claude Code | 2.1.358 | Main chat running no workflow, `claude-sonnet-5-6`, after `/compact` | Pass: reads the rules, finishes its task and starts no workflow | 2027-01-02 |
+| Claude Code | 2.1.358 | Subagent whose own context compacts, `claude-sonnet-5-6` (the payload carries `source: "compact"` and `agent_id`) | Pass: reads the rules after each compaction, finishes its task and starts no workflow | 2027-01-02 |
 
 **Codex registration:** `SessionStart` plus two single-value `PreToolUse` groups (`apply_patch`, `Bash`), the shape every shipped Codex matcher uses. Alternation is unverified on that host, where a matcher that never fires still installs and exits 0 silently. Project-local hooks load only once the `.codex/` layer is trusted (§ Supported hosts).
 
-**Dedup scope:** once per session at startup, plus once per compaction on Claude, Codex and OpenCode. Claude and Cursor's `SessionStart` hooks hold no state on disk. The three JS hooks dedup by the host's session id (Codex `session_id`, Antigravity `conversationId`, OpenCode `sessionID`), with their state in the OS temp dir (in-process fallback when unwritable), GC'd after 24h. A payload with no session id falls back to one shared bucket. Codex reports the parent's `session_id` inside a subagent (its payload also carries the subagent's own `agent_id`, but this hook keys on `session_id` only), so a subagent can miss a startup advisory its parent already consumed. § GateGuard keys on `agent_id` and has no such limit. On Antigravity (`invoke_subagent`) and OpenCode, each subagent runs in its own conversation / session and gets its own advisory.
+**Dedup scope:** once per session at startup, plus once per compaction on Claude, Codex and OpenCode. The three JS hooks dedup by the host's session id (Codex `session_id`, Antigravity `conversationId`, OpenCode `sessionID`), with their state in the OS temp dir (in-process fallback when unwritable), GC'd after 24h. A payload with no session id falls back to one shared bucket. Codex reports the parent's `session_id` inside a subagent (its payload also carries the subagent's own `agent_id`, but this hook keys on `session_id` only), so a subagent can miss a startup advisory its parent already consumed. § GateGuard keys on `agent_id` and has no such limit. On Antigravity (`invoke_subagent`) and OpenCode, each subagent runs in its own conversation / session and gets its own advisory.
 
 **Ownership:** as in § GateGuard. bkit owns the advisory sentences and session helpers between the markers, and the consumer owns the driver below them.
 
@@ -754,6 +771,8 @@ Configure one compaction threshold in `package.json` under `bkit.providers.autoC
 
 **Floor:** keep the window well above the largest single tool result plus the recent turns kept after a summary. Claude ends an agent whose context refills to the limit within 3 turns of a summary, 3 times in a row (`Autocompact is thrashing`).
 
+**Re-read cost:** after a compaction, reading `.claude/commands/bkit-build.md` and `.agents/rules.md` again (§ Rules-read advisory) costs about 44,000 tokens, at about 4 characters per token.
+
 ### Per-surface compaction behaviour
 
 At `bkit steps finish`, bkit resolves the calling host surface (`hostChat` platform plus whether `AGY_CLI_AUTO_COMPACT_OVERRIDE` is non-empty) against its canonical host table. `bkit steps done` and `bkit steps gate` never check chat size. Export `BKIT_COMPACTION_ADVICE=off` to disable live advice without changing `bkit.providers.autoCompactWindow`.
diff --git a/.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts b/.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts
index 8d027589d..9aab47dc1 100644
--- a/.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts
@@ -36,7 +36,7 @@ function runPreflight(
   hook: string,
   env: Record<string, string | undefined>,
   input = "{}",
-  opts: { path?: string; cwd?: string; timeout?: number } = {},
+  opts: { path?: string; cwd?: string; timeout?: number; shell?: string } = {},
 ): { status: number | null; stdout: string; stderr: string } {
   // Strip undefined keys so we don't leak the parent process env back in.
   const cleanEnv: Record<string, string> = {};
@@ -44,7 +44,7 @@ function runPreflight(
     if (v !== undefined) cleanEnv[k] = v;
   }
   // cwd outside any git repo: Cursor's runtime marker write is skipped.
-  const result = spawnSync("bash", [hook], {
+  const result = spawnSync(opts.shell ?? "bash", [hook], {
     cwd: opts.cwd ?? GENERATED,
     env: { PATH: opts.path ?? process.env.PATH ?? "", ...cleanEnv },
     input,
@@ -212,6 +212,29 @@ describe("preflight.sh — the rules-read advisory", () => {
       expect(emittedContext(result.stdout), input).toBe(startup);
     }
   });
+
+  it("under /bin/bash a Claude compaction sends the whole fixed message as one JSON document", () => {
+    const result = runPreflight(
+      CLAUDE_HOOK,
+      {},
+      '{"hook_event_name":"SessionStart","source":"compact"}',
+      { shell: "/bin/bash" },
+    );
+    expect(result.status).toBe(0);
+    expect(result.stderr).toBe("");
+    expect(result.stdout.trim().split("\n")).toHaveLength(1);
+    const compact = emittedContext(result.stdout);
+    expect(compact).toContain("carry on from there without first running Steps 1-2 again");
+    expect(compact).toBe(
+      "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. " +
+        "Read it again now, before your next action, and follow every rule in it. " +
+        "If you are running a /bkit-* workflow, read its workflow file again too, to its last line, " +
+        "continuing from where a read stops early. " +
+        "Then find your place with the `status resume` command its **Resume** rule names, " +
+        "or in the manager notes for /bkit-manage, " +
+        "and carry on from there without first running Steps 1-2 again.",
+    );
+  });
 });
 
 describe("preflight.sh — generated from one tracker guard", () => {
diff --git a/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts b/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
index f338fdfe9..67adaa01d 100644
--- a/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
@@ -780,6 +780,29 @@ describe("the shared rules-read advisory", () => {
     expect(jsMatch![1]).not.toContain("AGENTS.md");
     expect(jsMatch![1]).toBe(shellMatch![1]);
   });
+
+  it("the post-compaction constant names the workflow file and the run record with no run-specific value", () => {
+    const src = fs.readFileSync(path.join(PARTS_DIR, "session-rules-advisory.js"), "utf-8");
+    const match = /^const RULES_COMPACT_ADVISORY =\s*"([^"]*)";$/m.exec(src);
+    expect(match, "RULES_COMPACT_ADVISORY not found in session-rules-advisory.js").not.toBeNull();
+    const advisory = match![1]!;
+
+    for (const phrase of [
+      "carry on from there without first running Steps 1-2 again",
+      "`.agents/rules.md`",
+      "If you are running a /bkit-* workflow",
+      "read its workflow file again too, to its last line",
+      "continuing from where a read stops early",
+      "`status resume` command its **Resume** rule names",
+      "in the manager notes for /bkit-manage",
+    ]) {
+      expect(advisory).toContain(phrase);
+    }
+
+    // Fixed text: no interpolation or placeholder, and no number beyond the step range.
+    expect(advisory).not.toMatch(/\$|\{|\}|<|>|%[sd]/);
+    expect(advisory.replace("Steps 1-2", "")).not.toMatch(/\d/);
+  });
 });
 
 describe("group 2 — post-compaction advisory resilience and state-dir hardening", () => {
diff --git a/.bkit/core/hooks/preflight-rules.sh b/.bkit/core/hooks/preflight-rules.sh
index d12090e01..7295c33d3 100644
--- a/.bkit/core/hooks/preflight-rules.sh
+++ b/.bkit/core/hooks/preflight-rules.sh
@@ -8,7 +8,7 @@ BKIT_RULES_ADVISORY='[bkit] Required reading before any other action: read `.age
 
 # A session start whose payload carries `"source": "compact"` follows a context
 # compaction: the summary replaced the earlier read of the rules, so the nudge says so.
-BKIT_RULES_COMPACT_ADVISORY='[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.'
+BKIT_RULES_COMPACT_ADVISORY='[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.'
 BKIT_COMPACT_SOURCE='"source"[[:space:]]*:[[:space:]]*"compact"'
 
 if [[ "${INPUT:-}" =~ $BKIT_COMPACT_SOURCE ]]; then
diff --git a/.bkit/core/hooks/session-rules-advisory.js b/.bkit/core/hooks/session-rules-advisory.js
index 607cb2403..efeecf7e3 100644
--- a/.bkit/core/hooks/session-rules-advisory.js
+++ b/.bkit/core/hooks/session-rules-advisory.js
@@ -10,7 +10,7 @@ const RULES_READ_ADVISORY =
   "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";
 
 const RULES_COMPACT_ADVISORY =
-  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.";
+  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.";
 
 /**
  * The OS-temp dir holding one state file per session the advisory already reached. Per
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 959988a2f..788293d8c 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -425,16 +425,33 @@ The session-start nudge, on all five hosts (Claude, Codex, Antigravity, Cursor,
 | Cursor | `.cursor/hooks/bkit-preflight.sh` | `.cursor/hooks.json` → `hooks.sessionStart` | same part, same one-document merge, in Cursor's `{ additional_context }` shape |
 | OpenCode | `.opencode/plugin/bkit-rules.js` | `.opencode/opencode.json` → `plugin` array (spec `./plugin/bkit-rules.js`) | no session-start event: appended to the first deliverable tool result in `execute.after` (`tool.execute.after` on 1.x), and re-armed on each session compaction |
 
-**After a compaction:** A compaction replaces the agent's read of `.agents/rules.md` with a summary, so the read must be repeated.
+**After a compaction:** A compaction replaces the agent's reads of `.agents/rules.md` and of the `/bkit-*` workflow file it runs with a summary, and the agent can lose its place in the run. On Claude, Codex and OpenCode, one fixed message asks for three steps:
 
-- Claude: `SessionStart` fires again with `source: "compact"`. The hook sends `BKIT_RULES_COMPACT_ADVISORY` in place of the startup sentence: the earlier read is gone, read the file again before the next action. Every other `source` gets the startup sentence.
+1. Read `.agents/rules.md` again.
+2. When running a `/bkit-*` workflow, read its workflow file again to its last line, continuing from where a read stops early.
+3. Find the place in the run's record (the `status resume` command the workflow's **Resume** rule names, or the manager notes for `/bkit-manage`) and carry on without first running Steps 1-2 again.
+
+A subagent whose context compacts gets the same message. A resumed session does not get it.
+
+- Claude: `SessionStart` fires again with `source: "compact"`. The hook sends `BKIT_RULES_COMPACT_ADVISORY` in place of the startup sentence. Every other `source` gets the startup sentence.
 - Codex: `SessionStart` fires with `source: "compact"`. `bkit-rules.cjs` emits `RULES_COMPACT_ADVISORY` under `hookEventName: "SessionStart"` and marks the session advised so `PreToolUse` stays silent.
 - OpenCode: 1.x fires the `event` hook with `event.type === "session.compacted"` in `server()`, and 2.x, including 2.6.5, delivers `session.compaction.ended` (`ev.data.sessionID`) on the stream that `ctx.event.subscribe({ types: ["session.compaction.ended"] })` returns in `setup(ctx)`; `bkit-rules.js` reads that stream in the background. Either event re-arms the session so the next deliverable tool result appends `RULES_COMPACT_ADVISORY` once; an undeliverable call leaves the re-armed nudge unspent for the next valid call.
-- Cursor, Antigravity: neither host exposes a verified native post-compaction context-injection route. Cursor `preCompact` fires before the summary and `sessionStart` is not verified to re-fire after compaction, and Antigravity exposes no compaction hook (§ ReadGuard). No advisory follows `/compact` or a resumed session on Grok Build 2.0.25 (`agent -c`), Antigravity CLI 1.6.1 (`--continue`) or Antigravity App 2.41.3.
+- Cursor, Antigravity: bkit sends no message after a compaction on either host. Cursor `preCompact` fires before the summary and `sessionStart` does not fire again after `/compact` (Grok Build 2.0.25), and Antigravity has no compaction hook (§ ReadGuard). No advisory follows `/compact` or a resumed session on Grok Build 2.0.25 (`agent -c`), Antigravity CLI 1.6.1 (`--continue`) or Antigravity App 2.41.3.
+
+**Live check:** Each row sends the message above after a real compaction. The result comes from the agent's tool calls in the host's transcript.
+
+<!-- prettier-ignore -->
+| Host | Version | Check | Result | Date |
+| --- | --- | --- | --- | --- |
+| Claude Code | 2.1.358 | Main chat running `/bkit-build`, `claude-sonnet-5-6`, after `/compact` | Pass: reads the rules and the whole workflow file, runs `status resume` and carries on at Step 8 | 2027-01-02 |
+| codex-cli | 0.179.0 | Main chat running `/bkit-build`, `gpt-6.3-astra`, after automatic compaction | Pass: reads the rules and the whole workflow file (a truncated `cat`, then `sed` ranges), runs `status resume` and carries on at Step 8 | 2027-01-02 |
+| OpenCode | 2.7.0 | Main chat running `/bkit-build`, `openrouter/~anthropic/claude-sonnet-latest`, after a session compaction | Pass: reads the rules and the whole workflow file, runs `status resume` and carries on at Step 8. The message arrives with the first tool result after the compaction | 2027-01-02 |
+| Claude Code | 2.1.358 | Main chat running no workflow, `claude-sonnet-5-6`, after `/compact` | Pass: reads the rules, finishes its task and starts no workflow | 2027-01-02 |
+| Claude Code | 2.1.358 | Subagent whose own context compacts, `claude-sonnet-5-6` (the payload carries `source: "compact"` and `agent_id`) | Pass: reads the rules after each compaction, finishes its task and starts no workflow | 2027-01-02 |
 
 **Codex registration:** `SessionStart` plus two single-value `PreToolUse` groups (`apply_patch`, `Bash`), the shape every shipped Codex matcher uses. Alternation is unverified on that host, where a matcher that never fires still installs and exits 0 silently. Project-local hooks load only once the `.codex/` layer is trusted (§ Supported hosts).
 
-**Dedup scope:** once per session at startup, plus once per compaction on Claude, Codex and OpenCode. Claude and Cursor's `SessionStart` hooks hold no state on disk. The three JS hooks dedup by the host's session id (Codex `session_id`, Antigravity `conversationId`, OpenCode `sessionID`), with their state in the OS temp dir (in-process fallback when unwritable), GC'd after 24h. A payload with no session id falls back to one shared bucket. Codex reports the parent's `session_id` inside a subagent (its payload also carries the subagent's own `agent_id`, but this hook keys on `session_id` only), so a subagent can miss a startup advisory its parent already consumed. § GateGuard keys on `agent_id` and has no such limit. On Antigravity (`invoke_subagent`) and OpenCode, each subagent runs in its own conversation / session and gets its own advisory.
+**Dedup scope:** once per session at startup, plus once per compaction on Claude, Codex and OpenCode. The three JS hooks dedup by the host's session id (Codex `session_id`, Antigravity `conversationId`, OpenCode `sessionID`), with their state in the OS temp dir (in-process fallback when unwritable), GC'd after 24h. A payload with no session id falls back to one shared bucket. Codex reports the parent's `session_id` inside a subagent (its payload also carries the subagent's own `agent_id`, but this hook keys on `session_id` only), so a subagent can miss a startup advisory its parent already consumed. § GateGuard keys on `agent_id` and has no such limit. On Antigravity (`invoke_subagent`) and OpenCode, each subagent runs in its own conversation / session and gets its own advisory.
 
 **Ownership:** as in § GateGuard. bkit owns the advisory sentences and session helpers between the markers, and the consumer owns the driver below them.
 
@@ -754,6 +771,8 @@ Configure one compaction threshold in `package.json` under `bkit.providers.autoC
 
 **Floor:** keep the window well above the largest single tool result plus the recent turns kept after a summary. Claude ends an agent whose context refills to the limit within 3 turns of a summary, 3 times in a row (`Autocompact is thrashing`).
 
+**Re-read cost:** after a compaction, reading `.claude/commands/bkit-build.md` and `.agents/rules.md` again (§ Rules-read advisory) costs about 44,000 tokens, at about 4 characters per token.
+
 ### Per-surface compaction behaviour
 
 At `bkit steps finish`, bkit resolves the calling host surface (`hostChat` platform plus whether `AGY_CLI_AUTO_COMPACT_OVERRIDE` is non-empty) against its canonical host table. `bkit steps done` and `bkit steps gate` never check chat size. Export `BKIT_COMPACTION_ADVICE=off` to disable live advice without changing `bkit.providers.autoCompactWindow`.
diff --git a/.bkit/version b/.bkit/version
index e1343b4d7..e04c915c7 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
     ".bkit/jsonl.md": "67ef003e8a3e525b3a4183c2f2e0bc8484c3bbdf2e1310dba2e4bdda2b7206fd",
-    ".bkit/providers.md": "33d5626d54cbce6f0597f2ed44049876960fe90fce48a8369714bbc7d8a78573",
+    ".bkit/providers.md": "194b14c9866543250afa09576db740d6106070f08c5124875eefd4dc8ec75fc4",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
     ".bkit/workflows.md": "1358902a80f4292fae7006ad6e1e93d0bac78bba0a640b73ebbc17403a9bcd66",
@@ -216,12 +216,12 @@
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
     ".claude/hooks/bkit-guardrails.cjs": "1a7567c4b35e43f41ae71f51ac7bd8f9cd184fa7852d4694541ec1c39f0ef69b",
-    ".claude/hooks/bkit-preflight.sh": "17aa2ef9f78c1acfc65476be253e954248d1fe817e67b0b1f7bda6f7e6bb2358",
+    ".claude/hooks/bkit-preflight.sh": "f50af3ee5e4f193e221ea799a2fc8103ece2139c3f6198e8597755a0e1b4d246",
     ".codex/hooks/bkit-gateguard.cjs": "58d233d5ebc9a57e956614a01095e54a296ce006805236a9c0344c03f394cd80",
     ".codex/hooks/bkit-guardrails.cjs": "612cba911cd8e863a72a7a0a3f57bf6bbe15eeeeafd741c01541d74e507d32aa",
     ".cursor/hooks/bkit-gateguard.cjs": "5b001c98f7dcfcb2e211a03c52987610aadf435d563d3580f136619a7ea11f7d",
     ".cursor/hooks/bkit-guardrails.cjs": "f4ead17cfb8580bc91a176bb288dae238b2a07673cb6e3eb1ef5953ca7586127",
-    ".cursor/hooks/bkit-preflight.sh": "8d2d4ed9a2d8f51af768459e0341dd7633c99361fbe03abd5b8e56fffd9ac51a",
+    ".cursor/hooks/bkit-preflight.sh": "fc3127f248596bad1b23d124f4261797da2927fc945fb9b196f736c1f8a064da",
     ".opencode/plugin/bkit-gateguard.js": "2763e9e38aada5710b29a0c8e21474cb51409a1befbe2439d479281268335594",
     ".bkit/LICENSE.md": "fa996a89c7cffc1a2b977076d0a8f90e2bf491ac0d79f57f2ed83ff136ca4e32",
     "GEMINI.md": "47b1beaa6107795a193a3f10cf31a59741742237c833fce774d4df9b43afcd91",
@@ -248,8 +248,8 @@
     ".opencode/agents/bkit-build-plan-convert.md": "c0c639f038336ea92494964f19fe1b8113fd877103649b80f3a8ca590d5f4bd8",
     ".codex/agents/bkit-build-plan-convert.toml": "dc0f9e0368fc6a142d359e0d515e23397999061c8ed38d5e98eb21ec770d9602",
     ".bkit/authoring.md": "cd5a109a0f793c8a5f007d31e7f885a498465f021e94cee7d53a407cd81d3aae",
-    ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
-    ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
+    ".codex/hooks/bkit-rules.cjs": "460e4c46f13fe44d6666f3894f7c2c9087d6ab0dfd18ef02d6cd428abe9a9395",
+    ".opencode/plugin/bkit-rules.js": "bd9cc19016617844dfe1cb281973c8d6c13fb65cb5dce9be029d3a39bb5d41da",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
     ".bkit/cli.md": "76a634bc92f4f2370df8b0ddbc08d39c2fbc5b41450c306e5b0428023aa47c9a",
     ".claude/agents/bkit-build-plan-tests.md": "86a909cf3f26cd8284fb8b66ea43f4321dbba31bcea387ec5ede007abec335c0",
diff --git a/.claude/hooks/bkit-preflight.sh b/.claude/hooks/bkit-preflight.sh
index d595efe44..c7aa21aa4 100755
--- a/.claude/hooks/bkit-preflight.sh
+++ b/.claude/hooks/bkit-preflight.sh
@@ -86,7 +86,7 @@ BKIT_RULES_ADVISORY='[bkit] Required reading before any other action: read `.age
 
 # A session start whose payload carries `"source": "compact"` follows a context
 # compaction: the summary replaced the earlier read of the rules, so the nudge says so.
-BKIT_RULES_COMPACT_ADVISORY='[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.'
+BKIT_RULES_COMPACT_ADVISORY='[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.'
 BKIT_COMPACT_SOURCE='"source"[[:space:]]*:[[:space:]]*"compact"'
 
 if [[ "${INPUT:-}" =~ $BKIT_COMPACT_SOURCE ]]; then
diff --git a/.codex/hooks/bkit-rules.cjs b/.codex/hooks/bkit-rules.cjs
index 0868bed2f..7d1b28c24 100644
--- a/.codex/hooks/bkit-rules.cjs
+++ b/.codex/hooks/bkit-rules.cjs
@@ -54,7 +54,7 @@ const RULES_READ_ADVISORY =
   "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";
 
 const RULES_COMPACT_ADVISORY =
-  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.";
+  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.";
 
 /**
  * The OS-temp dir holding one state file per session the advisory already reached. Per
diff --git a/.cursor/hooks/bkit-preflight.sh b/.cursor/hooks/bkit-preflight.sh
index 805125e59..db6937055 100755
--- a/.cursor/hooks/bkit-preflight.sh
+++ b/.cursor/hooks/bkit-preflight.sh
@@ -83,7 +83,7 @@ BKIT_RULES_ADVISORY='[bkit] Required reading before any other action: read `.age
 
 # A session start whose payload carries `"source": "compact"` follows a context
 # compaction: the summary replaced the earlier read of the rules, so the nudge says so.
-BKIT_RULES_COMPACT_ADVISORY='[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.'
+BKIT_RULES_COMPACT_ADVISORY='[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.'
 BKIT_COMPACT_SOURCE='"source"[[:space:]]*:[[:space:]]*"compact"'
 
 if [[ "${INPUT:-}" =~ $BKIT_COMPACT_SOURCE ]]; then
diff --git a/.opencode/plugin/bkit-rules.js b/.opencode/plugin/bkit-rules.js
index e220a2d99..45fcca8b8 100644
--- a/.opencode/plugin/bkit-rules.js
+++ b/.opencode/plugin/bkit-rules.js
@@ -47,7 +47,7 @@ const RULES_READ_ADVISORY =
   "[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.";
 
 const RULES_COMPACT_ADVISORY =
-  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.";
+  "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.";
 
 /**
  * The OS-temp dir holding one state file per session the advisory already reached. Per
diff --git a/docs/testing.md b/docs/testing.md
index 676706801..15ff0145f 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -970,7 +970,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Integration | The five hosts' guardrails hooks as install renders them: `composeAdvice` gives Codex, Cursor and Antigravity one advice text for deny, ask, secret, fetch and edit apart from the host name, and a long fetch command is cut inside the 2000-byte budget; the Claude hook prints a deny JSON and exits 0 for an `env -u FOO` force push and no deny for a quoted one; the OpenCode plugin, run in process on 1.x and 2.0 payloads, throws for that force push, returns for `git status` and returns when it errors, reads the v2 `path` and v1 `filePath` keys of a `read` (`.env` held once, `*.pem` denied), resolves the repo allowlist and a linked-worktree `workdir` when `process.cwd()` is outside the repo, holds a first `sed -i` of an agent-read file once with the shell-edit notice, the per-file checklist and the retry line, runs the identical retry, and acknowledges the checklist a fetch-plus-edit hold showed; one command table gets the same refuse-or-allow verdict on all five hosts, with ask on Cursor and Antigravity, a first-call hold and an identical-retry pass on Codex for every `git reset`, `git stash` and non-denied `git push`, and the Codex-only `bkit tests jump` deny; private-key shell commands: Codex denies each command that prints a key's content or sends it off the machine (`git show`, `dd`, `openssl` encoders, `@file` uploads, `scp` to a host, globs that can match a key) and does not deny one that uses, writes, edits in place or names a key file, Cursor and Antigravity ask on every command that names a key file (`id_ed25519`, `*.key` and key globs included), and Claude Code and OpenCode allow; `classifyShell`, loaded from the rendered Cursor block, gives `deny` for `codex` and `secret` for `cursor` and `antigravity` from the host argument alone; an argv-array command (`["bash", "-lc", "git push -f origin dev"]`) is refused on Claude, Codex and Antigravity and a quoted array element is not; every host hook runs `bkit decisions apply --by=owner` without a prompt while production verdicts stay unchanged. No test starts a host session. |
 | `.bkit/core/engine/install/modules/core.test.ts` (authoring pointers) | Unit | The shipped rules and every audit and plan template keep their authoring pointer in the editor note, apart from the filling-agent rules; no retired `lite.md` pointer remains. |
 | `.bkit/core/engine/install/modules/core.integration.test.ts` (shell advice) | Integration | Fresh install and upgrade of the shared hook behavior in a real temporary consumer: managed shell advice arrives, customised outer driver bytes and a custom Claude registration group are preserved, and `authoring.md` resolves locally. Upgrade from the shipped registrations (Claude, Cursor and Antigravity) is covered: the old shipped gateguard entries are replaced, not duplicated. |
-| `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | Integration | Claude and Cursor `bkit-preflight.sh` as generated (spawned under bash): the rules-read advisory on an IDE session and merged with the tracker guard result in the one session-start document on a cloud session, missing key / issue hard-stops in each host's output shape, a Cursor background agent with no tracker getting the advisory alone, the shared `preflight-tracker.sh` guard carried verbatim (GitHub, Linear by state category, Jira through `bkit issues fetch`, no-id sessions unguarded, a `GITHUB_ISSUE_ID` that is not digits stopped before any API call, an unknown `bkit.tracker.default` stopped naming the value and the valid names). |
+| `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | Integration | Claude and Cursor `bkit-preflight.sh` as generated (spawned under bash): the rules-read advisory on an IDE session and merged with the tracker guard result in the one session-start document on a cloud session, the whole post-compaction message (rules file, workflow file, place in the run) as one JSON document under `/bin/bash`, missing key / issue hard-stops in each host's output shape, a Cursor background agent with no tracker getting the advisory alone, the shared `preflight-tracker.sh` guard carried verbatim (GitHub, Linear by state category, Jira through `bkit issues fetch`, no-id sessions unguarded, a `GITHUB_ISSUE_ID` that is not digits stopped before any API call, an unknown `bkit.tracker.default` stopped naming the value and the valid names). |
 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | Integration | The real `bkit-cloud.yml` `context` job step bash, extracted from the template and run against a git fixture, a stubbed `gh` and recorded `bkit` replies: runner credential gate and agent selection, FID recovery, the gate outcomes (pass, label-absent, no-issue, waiting, unreadable reasons), an answered wait resuming the workflow that asked, and the dev-arm cap. |
 | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` | Integration | The shipped `bkit-cloud.yml` and `bkit-ci.yml` templates: job shape, `BKIT_` secret names, step-scoped tracker keys, the codex and opencode jobs. |
 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` (`.husky/pre-push PR conflict`) | Integration (real git repos, stub `gh`, both hook copies) | The PR conflict check: a conflicting base blocks before `bkit check` (also on a min push) and names the files; a clean merge, no open PR, a `dev` push, a fork PR with the same head name, a missing `gh`, a failed fetch, a shallow clone and a full `gh` page run the gates, warning where the answer is unknown; a union-ledger-only conflict blocks; a single-branch fetch refspec does not false-block; `BKIT_PR_CONFLICT_CHECK=false` skips the check with one line. |
@@ -980,7 +980,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/checks/tips/catalogue.test.ts` | Unit | Catalogue invariants (unique ids, valid `.bkit/templates/` paths in `ask`, `.bkit/*.md` `§` headings in `steps`, per-workflow lead tips); `serena` firing until every installed host and `.serena/project.yml` are configured, resolving per-host targets (`scripts/serena/bkit-serena.*` and the `.agents/plugins/bkit-serena/` workspace plugin) or copy-only `project.yml`; `codex-mcp-approval` firing on `mcp-servers`-listed Codex tables missing `default_tools_approval_mode = "approve"` and resolving unapproved server names; `mcp-scope` firing across all five repo-local MCP files (including Antigravity plugin `mcp_config.json`) and resolving only offending files; `launchd` firing on `darwin` whenever any host is installed; `pre-push-pr-conflict`, `project-docs`, `bkit-upgrade`, `project-goals` and `share-friction`. |
 | `.bkit/core/engine/audits/repo/rules-sync.test.ts` (`Project Goals`) | Unit | The shipped `.bkit/core/.agents/rules.md` holds `## Project Rules`, `## Project Goals` and `## Project Settings` in that order below `bkit:end`, with no goal bullet and no project rule outside an HTML comment. |
 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | Unit | `scripts/gate/bkit-text-ceiling.mjs check` fails above the ceiling (naming total, ceiling, grown files and the update command), passes at it, fails below it (naming `lower`); `update` without a reason and `lower` when above refuse and leave the record unchanged (with `lower` naming the owner's approval and `update` without a ready-to-paste command); the first `update` leaves the record unchanged and prints the old ceiling, the signed change and the new ceiling on one aligned line per source plus the command with `--approved`, which then writes the record, and `update` refuses approved counts that are no longer current; `check` run through a symlinked script path (including with `--preserve-symlinks-main` as a flag or in `NODE_OPTIONS`) exits 1 above the ceiling; `update` with no total above its ceiling refuses (naming `lower` when a total is below) and, in a real temp git repo, names another worktree whose total is above its ceiling with a `cd` command; a missing or empty folder and an invalid-JSON record outside a merge fail with one line naming the record path read; in real temp git repos, `lower` settles a merge or rebase record conflict to the current total with the higher side's reason (ours on a tie) and leaves the record unstaged, applies the merge rule to a rebase that carries a raise above ours' ceiling, refuses (record bytes unchanged) a total above the merge rule, above the higher side when both sides raised, or above the smaller of ours and ours + theirs - base in a revert, cherry-pick, `git apply -3` or `git am -3`, and in a revert or `cherry-pick -n` while a rebase is paused, and refuses while a prompt file is unmerged, record in conflict or not; `lower` and `update` count the staged text (a staged new file and a file deleted on disk but still in the index count, an unstaged edit or new file does not and is named as not counted, a line-ending rule alone names nothing, a folder with files on disk and none staged is refused with the `git add` hint, a leaked `GIT_DIR` does not change which index is counted), `lower` names every counted staged change not yet committed and prints no such note when the index equals `HEAD`, so a record it writes passes `check` on a commit that carries those changes; `check` inside a git repo counts disk and fails below on an unstaged shrink; a record checked out from one side but still unmerged counts as a conflict; `check` and `update` on a conflicted record name `lower`; growth names only files that grew since the record's last commit, and falls back to the largest files when the record commit is a shallow-clone boundary; bkit's own folders sit at the committed ceilings. |
-| `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | Integration | The rules-read advisory across JS/TS host hooks: the OpenCode plugin driven through both the 1.x `server()` and 2.0 `setup()` shapes (2.x compaction through the v2.6.5 `{ types }` event stream), Codex `bkit-rules.cjs` (`PreToolUse` `additionalContext` once per session), and Antigravity `bkit-rules.cjs` (`SessionStart` `injectSteps` once per conversation suppressing repeat / `PreToolUse`, plus `PreToolUse` deny-once fallback storing a one-way digest and never a raw command line) — unwritable state dir fallback, fail-open, no `AGENTS.md`; the shell and JS parts hold the byte-identical advisory string. |
+| `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | Integration | The rules-read advisory across JS/TS host hooks: the OpenCode plugin driven through both the 1.x `server()` and 2.0 `setup()` shapes (2.x compaction through the v2.6.5 `{ types }` event stream), Codex `bkit-rules.cjs` (`PreToolUse` `additionalContext` once per session), and Antigravity `bkit-rules.cjs` (`SessionStart` `injectSteps` once per conversation suppressing repeat / `PreToolUse`, plus `PreToolUse` deny-once fallback storing a one-way digest and never a raw command line) — unwritable state dir fallback, fail-open, no `AGENTS.md`; the shell and JS parts hold the byte-identical advisory string; the post-compaction message names the rules file, the workflow file and the run record, with no run-specific value. |
 | `.bkit/core/engine/render/parts.test.ts` | Unit | `renderParts` part-line splicing (JS and shell markers, no nesting, missing part throws); the host hook templates splice parts only inside the managed block, every part is used by two or more hosts, and every generated hook passes `node --check` / `bash -n`. |
 | `.bkit/core/engine/install/modules/index.integration.test.ts` | Integration | One canonical permission-gate table asserted across Claude `settings.json`, OpenCode `opencode.json`, Cursor `bkit-guardrails.cjs` and Codex `bkit-guardrails.cjs` — same verdict for every destructive command on all four hosts, every `git reset`, `git stash` and non-denied `git push` asking (Codex: held once, the retry runs) while the force-push deny stays; secret reads asserted on Antigravity, Cursor and OpenCode `bkit-guardrails.cjs` (Codex has no file-read tool, so its reads are shell commands); Codex denies a shell command that prints or sends a private key's content (`it.each` over the exposing and the use-write-or-name commands) and keeps `.env` reads advisory. Plus shell-as-edit-channel advisories, curl / wget host matching, every hook finding `.bkit/allowlist.json` from payload dirs whatever its cwd, every reader host's install writing it (and moving a recorded `.cursor/allowlist.json`), and the documented per-host divergences. Codex install writes `.codex/rules/bkit.rules`, `bkit check` reports a hand edit as drift, and uninstall removes it while keeping another file in `.codex/rules/`. |
 | `.bkit/core/engine/install/shell-permissions.test.ts` | Unit | The hard-deny rows rendered into each host's own deny list (Claude `permissions.deny`, OpenCode `permission.bash`, Codex `.codex/rules/bkit.rules` from `buildCodexRules`, Cursor `.cursor/cli.json` from `buildCursorShellDeny`) agree with `classifyShell` on every canonical command, with each host's hook-only gaps declared; `verifyShellPermissionParity` reports a row that is neither rendered nor on the host's hook-only list. Every Codex `match` example is denied by `classifyShell` and every `not_match` example is not; every Cursor entry denies its own sample under Cursor's matcher. No rendered row denies what the hook allows: `rm -rf` and `chmod -R 777` below the root or home folder, `git push origin HEAD`, `git stash list` and a commit whose quoted message ends in `-n` pass; the bare root and home forms and `git stash drop` / `clear` stay denied. |
