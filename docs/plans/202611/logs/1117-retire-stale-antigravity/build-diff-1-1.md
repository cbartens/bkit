diff --git a/.agents/plugins/bkit/hooks/bkit-readguard.cjs b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
index 54c242094..1199e904a 100644
--- a/.agents/plugins/bkit/hooks/bkit-readguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
@@ -1,24 +1,29 @@
 #!/usr/bin/env node
 // bkit-readguard.cjs — bkit ReadGuard advisory hook (Google Antigravity).
 //
-// Twin of `.claude/hooks/bkit-readguard.cjs`, same stdout shape as bkit's other
-// Antigravity hooks. Reads arrive as `view_file` (`AbsolutePath`, optional `StartLine` /
-// `EndLine`) and shell as `run_command` (`CommandLine`); the adapter accepts both the
-// `tool_name` / `tool_input` envelope and the documented `toolCall: { name, args }` one.
-// When an agent re-reads a line range of a file it already read in this conversation,
-// and the file has not changed since, it injects a note so the agent uses the earlier
-// output. Plain shell forms only: `cat FILE`, `sed -n 'A,Bp' FILE`, `head` / `tail`
-// with a line count.
+// Twin of `.claude/hooks/bkit-readguard.cjs`: same engine and payload adapter (bkit's
+// `core/hooks/readguard-engine.js` / `readguard-payload.js`). Reads arrive as `view_file`
+// (`AbsolutePath`, IDE/CLI) or `read_file` (`Path`, App 2.0), with optional `StartLine` /
+// `EndLine`, and shell arrives as `run_command` (`CommandLine`, `Cwd`). When an agent
+// re-reads a line range of a file it already read in this conversation, and the file has
+// not changed since, it delivers a note so the agent uses the earlier output. Plain shell
+// forms only: `cat FILE`, `sed -n 'A,Bp' FILE`, `head` / `tail` with a line count.
+//
+// Antigravity's hook contract, live-verified on the agy CLI (bkit's
+// `core/hooks/antigravity-hook.js`): stdin `{ conversationId, toolCall: { name, args } }`,
+// stdout `{ decision, reason }`, and only a `deny`'s reason reaches the model. So the note
+// is delivered by denying the repeat read once; the agent's retry goes through.
 //
 // REGISTRATION: `.agents/plugins/bkit/hooks.json`, PreToolUse matcher
-// `view_file|run_command`. Antigravity has no compaction hook, so the log is never
-// cleared on a summary; the note tells the agent to re-read when the earlier output is
-// no longer in its context. See .bkit/providers.md § ReadGuard.
+// `view_file|read_file|run_command`. Antigravity has no compaction hook, so the log is
+// never cleared on a summary; the note tells the agent to re-read when the earlier output
+// is no longer in its context. See .bkit/providers.md § ReadGuard.
 //
 // CONTRACT — do not regress:
-//   - ADVISORY ONLY: emits `additionalContext`, never blocks.
-//   - FAIL OPEN: one top-level catch swallows every error and exits 0.
-//   - PER SESSION: Antigravity's payload carries no agent id.
+//   - ADVISORY, DELIVERED BY ONE BLOCK: a repeat read is denied once with the note; the
+//     identical retry is allowed.
+//   - FAIL OPEN: one top-level catch emits a bare allow on any error.
+//   - PER CONVERSATION: each `invoke_subagent` run gets its own `conversationId`.
 //   - STATE: OS temp dir, GC'd after 24h. Never writes into the consumer repo.
 //
 // MODES (BKIT_READGUARD): unset → advisory [DEFAULT] | "off" → no-op.
@@ -502,16 +507,14 @@ function bkitAntigravityReadguard(payload) {
 
 // bkit:end
 
-function emit(payload) {
-  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));
+function emit(decision) {
+  process.stdout.write(JSON.stringify(decision));
 }
 
 try {
   const raw = fs.readFileSync(0, "utf-8");
-  if (raw.trim()) {
-    const context = bkitReadguard(JSON.parse(raw));
-    if (context) emit({ hookEventName: "PreToolUse", additionalContext: context });
-  }
+  const result = raw.trim() ? bkitAntigravityReadguard(JSON.parse(raw)) : null;
+  emit(result ?? { decision: "allow" });
 } catch {
-  process.exitCode = 0; // fail open — never block, never error out
+  emit({ decision: "allow" }); // fail open — never block, never error out
 }
diff --git a/.bkit/core/engine/commands/install/upgrade.integration.test.ts b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
index 3d06d1460..56748c20e 100644
--- a/.bkit/core/engine/commands/install/upgrade.integration.test.ts
+++ b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
@@ -2990,3 +2990,240 @@ describe("#985 — upgrade takes back a retired settings grant", () => {
     expect(before).toContain(RETIRED);
   });
 });
+
+describe("#1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group", () => {
+  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
+  function runCli(args: string[]) {
+    return spawnSync(requireTsx(), [cliPath, ...args], {
+      cwd: tmpDir,
+      encoding: "utf-8",
+      env: { ...process.env, NODE_NO_WARNINGS: "1" },
+      timeout: 90_000,
+    });
+  }
+
+  function outerDriver(content: string): string {
+    const [startMarker, endMarker] = selectMarkers("slash-comment");
+    const starts = findLineAnchoredMarkers(content, startMarker);
+    const ends = findLineAnchoredMarkers(content, endMarker);
+    return content.slice(0, starts[0]!) + content.slice(ends[0]!);
+  }
+
+  const STALE_READGUARD_DRIVER =
+    "#!/usr/bin/env node\n" +
+    "// bkit-readguard.cjs — bkit ReadGuard advisory hook (Google Antigravity).\n" +
+    "//\n" +
+    "// Twin of `.claude/hooks/bkit-readguard.cjs`, same stdout shape as bkit's other\n" +
+    "// Antigravity hooks. Reads arrive as `view_file` (`AbsolutePath`, optional `StartLine` /\n" +
+    "// `EndLine`) and shell as `run_command` (`CommandLine`); the adapter accepts both the\n" +
+    "// `tool_name` / `tool_input` envelope and the documented `toolCall: { name, args }` one.\n" +
+    "// When an agent re-reads a line range of a file it already read in this conversation,\n" +
+    "// and the file has not changed since, it injects a note so the agent uses the earlier\n" +
+    "// output. Plain shell forms only: `cat FILE`, `sed -n 'A,Bp' FILE`, `head` / `tail`\n" +
+    "// with a line count.\n" +
+    "//\n" +
+    "// REGISTRATION: `.agents/plugins/bkit/hooks.json`, PreToolUse matcher\n" +
+    "// `view_file|run_command`. Antigravity has no compaction hook, so the log is never\n" +
+    "// cleared on a summary; the note tells the agent to re-read when the earlier output is\n" +
+    "// no longer in its context. See .bkit/providers.md § ReadGuard.\n" +
+    "//\n" +
+    "// CONTRACT — do not regress:\n" +
+    "//   - ADVISORY ONLY: emits `additionalContext`, never blocks.\n" +
+    "//   - FAIL OPEN: one top-level catch swallows every error and exits 0.\n" +
+    "//   - PER SESSION: Antigravity's payload carries no agent id.\n" +
+    "//   - STATE: OS temp dir, GC'd after 24h. Never writes into the consumer repo.\n" +
+    "//\n" +
+    '// MODES (BKIT_READGUARD): unset → advisory [DEFAULT] | "off" → no-op.\n' +
+    "//\n" +
+    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
+    "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
+    "\n" +
+    '"use strict";\n' +
+    "\n" +
+    "// bkit:end\n" +
+    "\n" +
+    "function emit(payload) {\n" +
+    "  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));\n" +
+    "}\n" +
+    "\n" +
+    "try {\n" +
+    '  const raw = fs.readFileSync(0, "utf-8");\n' +
+    "  if (raw.trim()) {\n" +
+    "    const context = bkitReadguard(JSON.parse(raw));\n" +
+    '    if (context) emit({ hookEventName: "PreToolUse", additionalContext: context });\n' +
+    "  }\n" +
+    "} catch {\n" +
+    "  process.exitCode = 0; // fail open — never block, never error out\n" +
+    "}\n";
+
+  const PRE_1114_RULES_DRIVER =
+    "#!/usr/bin/env node\n" +
+    "// bkit-rules.cjs — bkit rules-read advisory PreToolUse hook (Google Antigravity).\n" +
+    "//\n" +
+    "// Antigravity has no session-start event, and its only channel to the model is a `deny`'s\n" +
+    "// reason (bkit's `core/hooks/antigravity-hook.js`). So the advisory is delivered by\n" +
+    "// denying the FIRST tool call once with the advisory as the reason; the agent's retry of\n" +
+    "// the identical call is allowed. The session is never blocked.\n" +
+    "//\n" +
+    "// bkit generates the advisory text and its once-per-session helper into this hook at\n" +
+    "// install (bkit's `core/hooks/session-rules-advisory.js`), the same source as the opencode\n" +
+    "// and Codex hooks, plus the shared envelope adapter and `adviseOnce` deny-once delivery.\n" +
+    "//\n" +
+    "// REGISTRATION: `.agents/plugins/bkit/hooks.json`, matcher\n" +
+    "// `write_to_file|replace_file_content|view_file|run_command` — the broadest PreToolUse\n" +
+    "// matcher, so the session's first call of any kind carries the advisory. See\n" +
+    "// .bkit/providers.md § GateGuard.\n" +
+    "//\n" +
+    "// CONTRACT — do not regress:\n" +
+    "//   - ADVISORY, DELIVERED BY ONE BLOCK: the first call of a session is denied with the\n" +
+    "//     advisory; the retry is allowed.\n" +
+    "//   - FAIL OPEN: one top-level catch emits a bare allow on any error.\n" +
+    "//   - ONCE PER SESSION: the rulesReadAdviceOnce() gate is keyed by `conversationId`, state\n" +
+    "//     in the OS temp dir, GC'd after 24h. A payload carrying no conversation id falls back\n" +
+    "//     to one shared bucket.\n" +
+    "//\n" +
+    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
+    "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
+    "\n" +
+    '"use strict";\n' +
+    "\n" +
+    "// bkit:end\n" +
+    "\n" +
+    "function emit(decision) {\n" +
+    "  process.stdout.write(JSON.stringify(decision));\n" +
+    "}\n" +
+    "\n" +
+    "try {\n" +
+    '  const raw = fs.readFileSync(0, "utf-8");\n' +
+    "  if (!raw.trim()) {\n" +
+    '    emit({ decision: "allow" });\n' +
+    "  } else {\n" +
+    "    const p = fromAntigravityPayload(JSON.parse(raw));\n" +
+    "    const advisory = rulesReadAdviceOnce(p.session_id);\n" +
+    "    emit(\n" +
+    "      advisory\n" +
+    '        ? adviseOnce("rules", p.session_id, agCallSignature(p.tool_name, p.tool_input), advisory)\n' +
+    '        : { decision: "allow" },\n' +
+    "    );\n" +
+    "  }\n" +
+    "} catch {\n" +
+    '  emit({ decision: "allow" }); // fail open — never block, never error out\n' +
+    "}\n";
+
+  it("migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers", () => {
+    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
+      "utf-8",
+    );
+    const install = runCli(["install", "--antigravity", "--tracker=github"]);
+    expect(install.status, combinedOutput(install)).toBe(0);
+
+    const readguardPath = path.join(tmpDir, ".agents/plugins/bkit/hooks/bkit-readguard.cjs");
+    const rulesPath = path.join(tmpDir, ".agents/plugins/bkit/hooks/bkit-rules.cjs");
+    const hooksJsonPath = path.join(tmpDir, ".agents/plugins/bkit/hooks.json");
+
+    fs.writeFileSync(
+      readguardPath,
+      STALE_READGUARD_DRIVER.replace(
+        "\n// bkit:end\n",
+        "\n// bkit:start\n// old block\n// bkit:end\n",
+      ),
+      "utf-8",
+    );
+    fs.writeFileSync(
+      rulesPath,
+      PRE_1114_RULES_DRIVER.replace(
+        "\n// bkit:end\n",
+        "\n// bkit:start\n// old block\n// bkit:end\n",
+      ),
+      "utf-8",
+    );
+    expect(sha256(outerDriver(fs.readFileSync(readguardPath, "utf-8")))).toBe(
+      "d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9",
+    );
+    expect(sha256(outerDriver(fs.readFileSync(rulesPath, "utf-8")))).toBe(
+      "6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f",
+    );
+
+    const bkitCmd = (name: string) =>
+      `f=hooks/${name}; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true`;
+    const pre1114Hooks = {
+      hooks: {
+        PreToolUse: [
+          {
+            matcher: "write_to_file|replace_file_content|multi_replace_file_content",
+            hooks: [
+              {
+                type: "command",
+                command: bkitCmd("bkit-gateguard.cjs"),
+                statusMessage: "bkit GateGuard",
+              },
+            ],
+          },
+          {
+            matcher: "view_file|run_command",
+            hooks: [
+              {
+                type: "command",
+                command: bkitCmd("bkit-guardrails.cjs"),
+                statusMessage: "bkit guardrails",
+              },
+            ],
+          },
+          {
+            matcher: "view_file|run_command",
+            hooks: [
+              {
+                type: "command",
+                command: bkitCmd("bkit-readguard.cjs"),
+                statusMessage: "bkit ReadGuard",
+              },
+            ],
+          },
+          {
+            matcher: "write_to_file|replace_file_content|view_file|run_command",
+            hooks: [
+              { type: "command", command: bkitCmd("bkit-rules.cjs"), statusMessage: "bkit rules" },
+            ],
+          },
+          {
+            matcher: "run_command",
+            hooks: [{ type: "command", command: "node scripts/consumer-audit.cjs" }],
+          },
+        ],
+      },
+    };
+    fs.writeFileSync(hooksJsonPath, JSON.stringify(pre1114Hooks, null, 2) + "\n", "utf-8");
+
+    const upgrade = runCli(["upgrade", "--auto-apply"]);
+    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
+
+    const readguardAfter = fs.readFileSync(readguardPath, "utf-8");
+    expect(readguardAfter).not.toContain("hookSpecificOutput");
+    expect(readguardAfter).toContain("bkitAntigravityReadguard(JSON.parse(raw))");
+    expect(readguardAfter).toContain('emit(result ?? { decision: "allow" })');
+
+    const rulesOuterAfter = outerDriver(fs.readFileSync(rulesPath, "utf-8"));
+    expect(rulesOuterAfter).toContain("bkitAntigravityRules(parsed)");
+    expect(rulesOuterAfter).not.toContain('adviseOnce("rules"');
+
+    const hooksAfter = JSON.parse(fs.readFileSync(hooksJsonPath, "utf-8")) as {
+      hooks: { SessionStart: unknown[]; PreToolUse: unknown[] };
+    };
+    expect(hooksAfter.hooks.SessionStart).toHaveLength(1);
+    expect(JSON.stringify(hooksAfter.hooks.SessionStart)).toContain("bkit-rules.cjs");
+    expect(JSON.stringify(hooksAfter.hooks.PreToolUse)).not.toContain("bkit-rules.cjs");
+    expect(JSON.stringify(hooksAfter.hooks.PreToolUse)).toContain("bkit-gateguard.cjs");
+    expect(JSON.stringify(hooksAfter.hooks.PreToolUse)).toContain("bkit-guardrails.cjs");
+    expect(JSON.stringify(hooksAfter.hooks.PreToolUse)).toContain("bkit-readguard.cjs");
+    expect(JSON.stringify(hooksAfter.hooks.PreToolUse)).toContain(
+      "node scripts/consumer-audit.cjs",
+    );
+
+    const check = runCli(["check"]);
+    expect(check.status, combinedOutput(check)).toBe(0);
+    expect(check.stdout).toContain("0 write(s) would occur");
+  });
+});
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index 22e1696f7..524d6dca3 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -258,6 +258,279 @@ describe("writeTier2 — retired Antigravity drivers (docs/migrations.md)", () =
       warn.mockRestore();
     });
   }
+
+  const STALE_READGUARD_HASH = "d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9";
+  const V520_READGUARD_HASH = "a8923b16f703bbdf103024a572a64b2ed086e1aa3421d4af46c4e1a6eab8bcad";
+  const PRE_1114_RULES_HASH = "6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f";
+
+  const STALE_READGUARD_DRIVER =
+    "#!/usr/bin/env node\n" +
+    "// bkit-readguard.cjs — bkit ReadGuard advisory hook (Google Antigravity).\n" +
+    "//\n" +
+    "// Twin of `.claude/hooks/bkit-readguard.cjs`, same stdout shape as bkit's other\n" +
+    "// Antigravity hooks. Reads arrive as `view_file` (`AbsolutePath`, optional `StartLine` /\n" +
+    "// `EndLine`) and shell as `run_command` (`CommandLine`); the adapter accepts both the\n" +
+    "// `tool_name` / `tool_input` envelope and the documented `toolCall: { name, args }` one.\n" +
+    "// When an agent re-reads a line range of a file it already read in this conversation,\n" +
+    "// and the file has not changed since, it injects a note so the agent uses the earlier\n" +
+    "// output. Plain shell forms only: `cat FILE`, `sed -n 'A,Bp' FILE`, `head` / `tail`\n" +
+    "// with a line count.\n" +
+    "//\n" +
+    "// REGISTRATION: `.agents/plugins/bkit/hooks.json`, PreToolUse matcher\n" +
+    "// `view_file|run_command`. Antigravity has no compaction hook, so the log is never\n" +
+    "// cleared on a summary; the note tells the agent to re-read when the earlier output is\n" +
+    "// no longer in its context. See .bkit/providers.md § ReadGuard.\n" +
+    "//\n" +
+    "// CONTRACT — do not regress:\n" +
+    "//   - ADVISORY ONLY: emits `additionalContext`, never blocks.\n" +
+    "//   - FAIL OPEN: one top-level catch swallows every error and exits 0.\n" +
+    "//   - PER SESSION: Antigravity's payload carries no agent id.\n" +
+    "//   - STATE: OS temp dir, GC'd after 24h. Never writes into the consumer repo.\n" +
+    "//\n" +
+    '// MODES (BKIT_READGUARD): unset → advisory [DEFAULT] | "off" → no-op.\n' +
+    "//\n" +
+    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
+    "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
+    "\n" +
+    '"use strict";\n' +
+    "\n" +
+    "// bkit:end\n" +
+    "\n" +
+    "function emit(payload) {\n" +
+    "  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));\n" +
+    "}\n" +
+    "\n" +
+    "try {\n" +
+    '  const raw = fs.readFileSync(0, "utf-8");\n' +
+    "  if (raw.trim()) {\n" +
+    "    const context = bkitReadguard(JSON.parse(raw));\n" +
+    '    if (context) emit({ hookEventName: "PreToolUse", additionalContext: context });\n' +
+    "  }\n" +
+    "} catch {\n" +
+    "  process.exitCode = 0; // fail open — never block, never error out\n" +
+    "}\n";
+
+  const V520_READGUARD_DRIVER =
+    "#!/usr/bin/env node\n" +
+    "// bkit-readguard.cjs — bkit ReadGuard advisory hook (Google Antigravity).\n" +
+    "//\n" +
+    "// Twin of `.claude/hooks/bkit-readguard.cjs`: same engine and payload adapter (bkit's\n" +
+    "// `core/hooks/readguard-engine.js` / `readguard-payload.js`). Reads arrive as `view_file`\n" +
+    "// (`AbsolutePath`, optional `StartLine` / `EndLine`) and shell as `run_command`\n" +
+    "// (`CommandLine`, `Cwd`). When an agent re-reads a line range of a file it already read in\n" +
+    "// this conversation, and the file has not changed since, it delivers a note so the agent\n" +
+    "// uses the earlier output. Plain shell forms only: `cat FILE`, `sed -n 'A,Bp' FILE`,\n" +
+    "// `head` / `tail` with a line count.\n" +
+    "//\n" +
+    "// Antigravity's hook contract, live-verified on the agy CLI (bkit's\n" +
+    "// `core/hooks/antigravity-hook.js`): stdin `{ conversationId, toolCall: { name, args } }`,\n" +
+    "// stdout `{ decision, reason }`, and only a `deny`'s reason reaches the model. So the note\n" +
+    "// is delivered by denying the repeat read once; the agent's retry goes through.\n" +
+    "//\n" +
+    "// REGISTRATION: `.agents/plugins/bkit/hooks.json`, PreToolUse matcher\n" +
+    "// `view_file|run_command`. Antigravity has no compaction hook, so the log is never\n" +
+    "// cleared on a summary; the note tells the agent to re-read when the earlier output is\n" +
+    "// no longer in its context. See .bkit/providers.md § ReadGuard.\n" +
+    "//\n" +
+    "// CONTRACT — do not regress:\n" +
+    "//   - ADVISORY, DELIVERED BY ONE BLOCK: a repeat read is denied once with the note; the\n" +
+    "//     identical retry is allowed.\n" +
+    "//   - FAIL OPEN: one top-level catch emits a bare allow on any error.\n" +
+    "//   - PER CONVERSATION: Antigravity has no native subagents.\n" +
+    "//   - STATE: OS temp dir, GC'd after 24h. Never writes into the consumer repo.\n" +
+    "//\n" +
+    '// MODES (BKIT_READGUARD): unset → advisory [DEFAULT] | "off" → no-op.\n' +
+    "//\n" +
+    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
+    "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
+    "\n" +
+    '"use strict";\n' +
+    "\n" +
+    "// bkit:end\n" +
+    "\n" +
+    "function emit(decision) {\n" +
+    "  process.stdout.write(JSON.stringify(decision));\n" +
+    "}\n" +
+    "\n" +
+    "try {\n" +
+    '  const raw = fs.readFileSync(0, "utf-8");\n' +
+    "  const result = raw.trim() ? bkitAntigravityReadguard(JSON.parse(raw)) : null;\n" +
+    '  emit(result ?? { decision: "allow" });\n' +
+    "} catch {\n" +
+    '  emit({ decision: "allow" }); // fail open — never block, never error out\n' +
+    "}\n";
+
+  const PRE_1114_RULES_DRIVER =
+    "#!/usr/bin/env node\n" +
+    "// bkit-rules.cjs — bkit rules-read advisory PreToolUse hook (Google Antigravity).\n" +
+    "//\n" +
+    "// Antigravity has no session-start event, and its only channel to the model is a `deny`'s\n" +
+    "// reason (bkit's `core/hooks/antigravity-hook.js`). So the advisory is delivered by\n" +
+    "// denying the FIRST tool call once with the advisory as the reason; the agent's retry of\n" +
+    "// the identical call is allowed. The session is never blocked.\n" +
+    "//\n" +
+    "// bkit generates the advisory text and its once-per-session helper into this hook at\n" +
+    "// install (bkit's `core/hooks/session-rules-advisory.js`), the same source as the opencode\n" +
+    "// and Codex hooks, plus the shared envelope adapter and `adviseOnce` deny-once delivery.\n" +
+    "//\n" +
+    "// REGISTRATION: `.agents/plugins/bkit/hooks.json`, matcher\n" +
+    "// `write_to_file|replace_file_content|view_file|run_command` — the broadest PreToolUse\n" +
+    "// matcher, so the session's first call of any kind carries the advisory. See\n" +
+    "// .bkit/providers.md § GateGuard.\n" +
+    "//\n" +
+    "// CONTRACT — do not regress:\n" +
+    "//   - ADVISORY, DELIVERED BY ONE BLOCK: the first call of a session is denied with the\n" +
+    "//     advisory; the retry is allowed.\n" +
+    "//   - FAIL OPEN: one top-level catch emits a bare allow on any error.\n" +
+    "//   - ONCE PER SESSION: the rulesReadAdviceOnce() gate is keyed by `conversationId`, state\n" +
+    "//     in the OS temp dir, GC'd after 24h. A payload carrying no conversation id falls back\n" +
+    "//     to one shared bucket.\n" +
+    "//\n" +
+    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
+    "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
+    "\n" +
+    '"use strict";\n' +
+    "\n" +
+    "// bkit:end\n" +
+    "\n" +
+    "function emit(decision) {\n" +
+    "  process.stdout.write(JSON.stringify(decision));\n" +
+    "}\n" +
+    "\n" +
+    "try {\n" +
+    '  const raw = fs.readFileSync(0, "utf-8");\n' +
+    "  if (!raw.trim()) {\n" +
+    '    emit({ decision: "allow" });\n' +
+    "  } else {\n" +
+    "    const p = fromAntigravityPayload(JSON.parse(raw));\n" +
+    "    const advisory = rulesReadAdviceOnce(p.session_id);\n" +
+    "    emit(\n" +
+    "      advisory\n" +
+    '        ? adviseOnce("rules", p.session_id, agCallSignature(p.tool_name, p.tool_input), advisory)\n' +
+    '        : { decision: "allow" },\n' +
+    "    );\n" +
+    "  }\n" +
+    "} catch {\n" +
+    '  emit({ decision: "allow" }); // fail open — never block, never error out\n' +
+    "}\n";
+
+  function seedDriver(hook: string, driver: string, root = tmpDir): string {
+    const dst = path.join(root, ".agents", "plugins", "bkit", "hooks", hook);
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+    const file = driver.replace("\n// bkit:end\n", "\n// bkit:start\n// old block\n// bkit:end\n");
+    fs.writeFileSync(dst, file, "utf-8");
+    return dst;
+  }
+
+  function readDriver(filePath: string): string {
+    return driverText(fs.readFileSync(filePath, "utf-8"), "slash-comment") ?? "";
+  }
+
+  function driverSha(filePath: string): string {
+    return createHash("sha256").update(readDriver(filePath)).digest("hex");
+  }
+
+  function runTier2WithWarnings(
+    hook: string,
+    dst: string,
+    dryRun = false,
+  ): { warned: string; ws: WriteSet } {
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+    const ws = makeWriteSet();
+    writeTier2(path.join(HOOKS_SRC, hook), dst, TOKENS, "slash-comment", dryRun, ws);
+    const warned = warn.mock.calls.flat().join("\n");
+    warn.mockRestore();
+    return { warned, ws };
+  }
+
+  it("replaces unedited retired antigravity readguard and rules drivers", () => {
+    const readguardDst = seedDriver("bkit-readguard.cjs", STALE_READGUARD_DRIVER);
+    expect(driverSha(readguardDst)).toBe(STALE_READGUARD_HASH);
+    const readguardBefore = fs.readFileSync(readguardDst, "utf-8");
+
+    const dryReadguard = runTier2WithWarnings("bkit-readguard.cjs", readguardDst, true);
+    expect(fs.readFileSync(readguardDst, "utf-8")).toBe(readguardBefore);
+    expect(dryReadguard.ws.writes).toEqual([{ path: readguardDst, action: "write" }]);
+
+    const realReadguard = runTier2WithWarnings("bkit-readguard.cjs", readguardDst, false);
+    const afterReadguard = fs.readFileSync(readguardDst, "utf-8");
+    expect(realReadguard.ws.writes).toEqual([{ path: readguardDst, action: "write" }]);
+    expect(realReadguard.warned).toBe("");
+    expect(afterReadguard).not.toContain("hookSpecificOutput");
+    expect(afterReadguard).toContain("bkitAntigravityReadguard(JSON.parse(raw))");
+    expect(afterReadguard).toContain('emit(result ?? { decision: "allow" })');
+    expect(runTier2WithWarnings("bkit-readguard.cjs", readguardDst, false).ws.writes).toEqual([]);
+
+    const rulesDst = seedDriver("bkit-rules.cjs", PRE_1114_RULES_DRIVER);
+    expect(driverSha(rulesDst)).toBe(PRE_1114_RULES_HASH);
+    const rulesBefore = fs.readFileSync(rulesDst, "utf-8");
+
+    const dryRules = runTier2WithWarnings("bkit-rules.cjs", rulesDst, true);
+    expect(fs.readFileSync(rulesDst, "utf-8")).toBe(rulesBefore);
+    expect(dryRules.ws.writes).toEqual([{ path: rulesDst, action: "write" }]);
+
+    const realRules = runTier2WithWarnings("bkit-rules.cjs", rulesDst, false);
+    const afterRulesDriver = readDriver(rulesDst);
+    expect(realRules.ws.writes).toEqual([{ path: rulesDst, action: "write" }]);
+    expect(realRules.warned).toBe("");
+    expect(afterRulesDriver).toContain("bkitAntigravityRules(parsed)");
+    expect(afterRulesDriver).not.toContain('adviseOnce("rules"');
+    expect(runTier2WithWarnings("bkit-rules.cjs", rulesDst, false).ws.writes).toEqual([]);
+
+    // 5.2.0-6.2.0 bkit-readguard.cjs (a8923b16...) already emits { decision, reason } — keep unretired.
+    const v520Root = path.join(tmpDir, "v520-consumer");
+    const v520Dst = seedDriver("bkit-readguard.cjs", V520_READGUARD_DRIVER, v520Root);
+    expect(driverSha(v520Dst)).toBe(V520_READGUARD_HASH);
+    expect(RETIRED_DRIVER_HASHES[".agents/plugins/bkit/hooks/bkit-readguard.cjs"]).not.toContain(
+      V520_READGUARD_HASH,
+    );
+    const v520Run = runTier2WithWarnings("bkit-readguard.cjs", v520Dst, false);
+    expect(v520Run.ws.writes).toEqual([{ path: v520Dst, action: "update" }]);
+    expect(v520Run.warned).toBe("");
+    expect(readDriver(v520Dst)).toBe(V520_READGUARD_DRIVER);
+  });
+
+  it("warns on edited stale antigravity readguard and rules drivers", () => {
+    const editedReadguardDriver = `${STALE_READGUARD_DRIVER}// consumer's own readguard line\n`;
+    const staleReadguardDst = seedDriver("bkit-readguard.cjs", editedReadguardDriver);
+    const staleReadguardRun = runTier2WithWarnings("bkit-readguard.cjs", staleReadguardDst);
+    expect(readDriver(staleReadguardDst)).toBe(editedReadguardDriver);
+    expect(fs.readFileSync(staleReadguardDst, "utf-8")).toContain(
+      "function bkitAntigravityReadguard(payload)",
+    );
+    expect(staleReadguardRun.ws.writes).toEqual([{ path: staleReadguardDst, action: "update" }]);
+    expect(staleReadguardRun.warned).toContain("bkit-readguard.cjs");
+    expect(staleReadguardRun.warned).toContain("Antigravity ignores");
+
+    const editedRulesDriver = `${PRE_1114_RULES_DRIVER}// consumer's own rules line\n`;
+    const staleRulesDst = seedDriver("bkit-rules.cjs", editedRulesDriver);
+    const staleRulesRun = runTier2WithWarnings("bkit-rules.cjs", staleRulesDst);
+    expect(readDriver(staleRulesDst)).toBe(editedRulesDriver);
+    expect(fs.readFileSync(staleRulesDst, "utf-8")).toContain(
+      "function bkitAntigravityRules(payload)",
+    );
+    expect(staleRulesRun.ws.writes).toEqual([{ path: staleRulesDst, action: "update" }]);
+    expect(staleRulesRun.warned).toContain("bkit-rules.cjs");
+    expect(staleRulesRun.warned).toContain("SessionStart");
+    expect(staleRulesRun.warned).toContain("injectSteps");
+
+    // Customised drivers that already call bkitAntigravityReadguard / bkitAntigravityRules stay warning-free.
+    const updatedRoot = path.join(tmpDir, "updated-custom");
+    const customReadguardDriver = `${V520_READGUARD_DRIVER}// consumer custom readguard\n`;
+    const customReadguardDst = seedDriver("bkit-readguard.cjs", customReadguardDriver, updatedRoot);
+    const customReadguardRun = runTier2WithWarnings("bkit-readguard.cjs", customReadguardDst);
+    expect(readDriver(customReadguardDst)).toBe(customReadguardDriver);
+    expect(customReadguardRun.ws.writes).toEqual([{ path: customReadguardDst, action: "update" }]);
+    expect(customReadguardRun.warned).toBe("");
+
+    const currentRulesDriver = readDriver(path.join(HOOKS_SRC, "bkit-rules.cjs"));
+    const customRulesDriver = `${currentRulesDriver}// consumer custom rules\n`;
+    const customRulesDst = seedDriver("bkit-rules.cjs", customRulesDriver, updatedRoot);
+    const customRulesRun = runTier2WithWarnings("bkit-rules.cjs", customRulesDst);
+    expect(readDriver(customRulesDst)).toBe(customRulesDriver);
+    expect(customRulesRun.ws.writes).toEqual([{ path: customRulesDst, action: "update" }]);
+    expect(customRulesRun.warned).toBe("");
+  });
 });
 
 describe("writeTier2 — retired Claude Code guardrails driver (docs/migrations.md)", () => {
@@ -903,6 +1176,61 @@ describe("writeTier2JsonContained", () => {
     expect(fs.existsSync(dst)).toBe(false);
     expect(ws.writes).toHaveLength(1);
   });
+
+  it("prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained", () => {
+    const src = path.resolve(__dirname, "../../../shared/.agents/plugins/bkit/hooks.json");
+    const template = JSON.parse(fs.readFileSync(src, "utf-8")) as {
+      hooks: { SessionStart: JsonValue[]; PreToolUse: JsonValue[] };
+    };
+    const dst = path.join(tmpDir, ".agents", "plugins", "bkit", "hooks.json");
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+
+    const leftoverRulesGroup: JsonValue = {
+      matcher: "write_to_file|replace_file_content|view_file|run_command",
+      hooks: [
+        {
+          type: "command",
+          command:
+            'f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true',
+          statusMessage: "bkit rules",
+        },
+      ],
+    };
+    const consumerGroup: JsonValue = {
+      matcher: "run_command",
+      hooks: [{ type: "command", command: "node scripts/consumer-hook.cjs" }],
+    };
+    const halfUpgraded = {
+      hooks: {
+        SessionStart: template.hooks.SessionStart,
+        PreToolUse: [...template.hooks.PreToolUse, leftoverRulesGroup, consumerGroup],
+      },
+    };
+    expect(deepContains(template as JsonValue, halfUpgraded as JsonValue).ok).toBe(true);
+
+    const before = JSON.stringify(halfUpgraded, null, 2) + "\n";
+    fs.writeFileSync(dst, before, "utf-8");
+
+    const dryWs = makeWriteSet();
+    writeTier2JsonContained(src, dst, true, dryWs);
+    expect(fs.readFileSync(dst, "utf-8")).toBe(before);
+    expect(dryWs.writes).toEqual([{ path: dst, action: "update" }]);
+
+    const ws = makeWriteSet();
+    writeTier2JsonContained(src, dst, false, ws);
+    expect(ws.writes).toEqual([{ path: dst, action: "update" }]);
+
+    const after = JSON.parse(fs.readFileSync(dst, "utf-8")) as {
+      hooks: { SessionStart: JsonValue[]; PreToolUse: JsonValue[] };
+    };
+    expect(after.hooks.SessionStart).toEqual(template.hooks.SessionStart);
+    expect(JSON.stringify(after.hooks.PreToolUse)).not.toContain("bkit-rules.cjs");
+    expect(after.hooks.PreToolUse).toEqual([...template.hooks.PreToolUse, consumerGroup]);
+
+    const secondWs = makeWriteSet();
+    writeTier2JsonContained(src, dst, false, secondWs);
+    expect(secondWs.writes).toEqual([]);
+  });
 });
 
 // ---------------------------------------------------------------------------
@@ -1503,4 +1831,108 @@ describe("mergeManagedJson", () => {
     // A second run is a no-op.
     expect(mergeManagedJson(merged, template)).toEqual(merged);
   });
+
+  it("prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart", () => {
+    const templatePath = path.resolve(__dirname, "../../../shared/.agents/plugins/bkit/hooks.json");
+    const template = JSON.parse(fs.readFileSync(templatePath, "utf-8")) as {
+      hooks: { SessionStart: JsonValue[]; PreToolUse: JsonValue[] };
+    };
+    const bkitCmd = (name: string) =>
+      `f=hooks/${name}; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true`;
+    const oldRulesHook: JsonValue = {
+      type: "command",
+      command: bkitCmd("bkit-rules.cjs"),
+      statusMessage: "bkit rules",
+    };
+    const consumerSiblingGroup: JsonValue = {
+      matcher: "run_command",
+      hooks: [{ type: "command", command: "node scripts/consumer-audit.cjs" }],
+    };
+    const consumerStop: JsonValue[] = [
+      { type: "command", command: "node scripts/consumer-stop.cjs" },
+    ];
+    const existing: JsonValue = {
+      hooks: {
+        PreToolUse: [
+          {
+            matcher: "write_to_file|replace_file_content|multi_replace_file_content",
+            hooks: [
+              {
+                type: "command",
+                command: bkitCmd("bkit-gateguard.cjs"),
+                statusMessage: "bkit GateGuard",
+              },
+            ],
+          },
+          {
+            matcher: "view_file|run_command",
+            hooks: [
+              {
+                type: "command",
+                command: bkitCmd("bkit-guardrails.cjs"),
+                statusMessage: "bkit guardrails",
+              },
+            ],
+          },
+          {
+            matcher: "view_file|run_command",
+            hooks: [
+              {
+                type: "command",
+                command: bkitCmd("bkit-readguard.cjs"),
+                statusMessage: "bkit ReadGuard",
+              },
+            ],
+          },
+          {
+            matcher: "write_to_file|replace_file_content|view_file|run_command",
+            hooks: [oldRulesHook],
+          },
+          consumerSiblingGroup,
+        ],
+        Stop: consumerStop,
+      },
+    };
+
+    const merged = mergeManagedJson(existing, template as JsonValue) as {
+      hooks: Record<string, JsonValue[]>;
+    };
+    expect(merged.hooks.SessionStart).toEqual(template.hooks.SessionStart);
+    expect(JSON.stringify(merged.hooks.PreToolUse)).not.toContain("bkit-rules.cjs");
+    expect(merged.hooks.PreToolUse).toEqual([...template.hooks.PreToolUse, consumerSiblingGroup]);
+    expect(merged.hooks.Stop).toEqual(consumerStop);
+    expect(mergeManagedJson(merged as JsonValue, template as JsonValue)).toEqual(merged);
+
+    // Consumer hook placed inside the old PreToolUse bkit-rules.cjs group survives when bkit-rules.cjs is stripped.
+    const inlineConsumerHook: JsonValue = {
+      type: "command",
+      command: "node scripts/my-inline-check.cjs",
+    };
+    const existingSharedGroup: JsonValue = {
+      hooks: {
+        PreToolUse: [
+          ...template.hooks.PreToolUse,
+          {
+            matcher: "write_to_file|replace_file_content|view_file|run_command",
+            hooks: [oldRulesHook, inlineConsumerHook],
+          },
+        ],
+      },
+    };
+    const mergedShared = mergeManagedJson(existingSharedGroup, template as JsonValue) as {
+      hooks: Record<string, JsonValue[]>;
+    };
+    expect(mergedShared.hooks.SessionStart).toEqual(template.hooks.SessionStart);
+    expect(JSON.stringify(mergedShared.hooks.PreToolUse)).not.toContain("bkit-rules.cjs");
+    expect(mergedShared.hooks.PreToolUse).toEqual([
+      ...template.hooks.PreToolUse,
+      {
+        matcher: "write_to_file|replace_file_content|view_file|run_command",
+        hooks: [inlineConsumerHook],
+      },
+    ]);
+    expect(mergeManagedJson(mergedShared as JsonValue, template as JsonValue)).toEqual(
+      mergedShared,
+    );
+  });
 });
diff --git a/.bkit/core/engine/install/write.ts b/.bkit/core/engine/install/write.ts
index 6a23f5070..a7980d851 100644
--- a/.bkit/core/engine/install/write.ts
+++ b/.bkit/core/engine/install/write.ts
@@ -283,16 +283,105 @@ function mergeManagedList(base: JsonValue[], override: JsonValue[]): JsonValue[]
   return [...override, ...extras];
 }
 
+/**
+ * Strip `bkit-*` hook commands from `doc.hooks.<event>` when `template.hooks` places that
+ * exact `bkit-*` hook file under another event and no longer under `<event>`. Emptied groups
+ * are dropped; consumer-added hooks in the same or sibling groups stay intact.
+ */
+function pruneMovedBkitHooks(doc: JsonValue, template: JsonValue): JsonValue {
+  if (!isPlainObject(doc) || !isPlainObject(template)) return doc;
+  if (!isPlainObject(doc.hooks) || !isPlainObject(template.hooks)) return doc;
+
+  const templateFilesByEvent = new Map<string, Set<string>>();
+  const allTemplateHookFiles = new Set<string>();
+  for (const [event, entries] of Object.entries(template.hooks)) {
+    if (!Array.isArray(entries)) continue;
+    const files = new Set<string>();
+    for (const entry of entries) {
+      if (!isPlainObject(entry)) continue;
+      for (const cmd of groupCommands(entry)) {
+        const file = bkitHookFile(cmd);
+        if (file !== undefined) {
+          files.add(file);
+          allTemplateHookFiles.add(file);
+        }
+      }
+    }
+    templateFilesByEvent.set(event, files);
+  }
+  if (allTemplateHookFiles.size === 0) return doc;
+
+  let docChanged = false;
+  const nextHooksMap: { [k: string]: JsonValue } = {};
+  for (const [event, existingEntries] of Object.entries(doc.hooks)) {
+    if (!Array.isArray(existingEntries)) {
+      nextHooksMap[event] = existingEntries;
+      continue;
+    }
+    const keepInEvent = templateFilesByEvent.get(event);
+    const isMovedCommand = (cmd: string): boolean => {
+      const file = bkitHookFile(cmd);
+      return (
+        file !== undefined && allTemplateHookFiles.has(file) && !(keepInEvent?.has(file) ?? false)
+      );
+    };
+    let eventChanged = false;
+    const nextEntries: JsonValue[] = [];
+    for (const entry of existingEntries) {
+      if (!isPlainObject(entry)) {
+        nextEntries.push(entry);
+        continue;
+      }
+      if (Array.isArray(entry.hooks)) {
+        const filteredHooks = entry.hooks.filter(
+          (h) => !(isPlainObject(h) && typeof h.command === "string" && isMovedCommand(h.command)),
+        );
+        const topMoved = typeof entry.command === "string" && isMovedCommand(entry.command);
+        if (filteredHooks.length !== entry.hooks.length || topMoved) {
+          eventChanged = true;
+          if (filteredHooks.length > 0) {
+            const updated: { [k: string]: JsonValue } = { ...entry, hooks: filteredHooks };
+            if (topMoved) delete updated.command;
+            nextEntries.push(updated);
+          } else if (!topMoved && typeof entry.command === "string") {
+            const updated: { [k: string]: JsonValue } = { ...entry };
+            delete updated.hooks;
+            nextEntries.push(updated);
+          }
+          continue;
+        }
+        nextEntries.push(entry);
+        continue;
+      }
+      if (typeof entry.command === "string" && isMovedCommand(entry.command)) {
+        eventChanged = true;
+        continue;
+      }
+      nextEntries.push(entry);
+    }
+    if (!eventChanged) {
+      nextHooksMap[event] = existingEntries;
+      continue;
+    }
+    docChanged = true;
+    if (nextEntries.length > 0 || event in template.hooks) {
+      nextHooksMap[event] = nextEntries;
+    }
+  }
+  return docChanged ? { ...doc, hooks: nextHooksMap } : doc;
+}
+
 export function mergeManagedJson(base: JsonValue, override: JsonValue): JsonValue {
   if (Array.isArray(override)) {
     return Array.isArray(base) ? mergeManagedList(base, override) : override;
   }
   if (!isPlainObject(override) || !isPlainObject(base)) return override;
+  const baseObj = pruneMovedBkitHooks(base, override) as { [k: string]: JsonValue };
   const result: { [k: string]: JsonValue } = {};
   for (const [key, val] of Object.entries(override)) {
-    result[key] = key in base ? mergeManagedJson(base[key] as JsonValue, val) : val;
+    result[key] = key in baseObj ? mergeManagedJson(baseObj[key] as JsonValue, val) : val;
   }
-  for (const [key, val] of Object.entries(base)) {
+  for (const [key, val] of Object.entries(baseObj)) {
     if (!(key in result)) result[key] = val;
   }
   return result;
@@ -623,9 +712,10 @@ export function writeTier2JsonContained(
   }
   const existing = existingRead.value as Record<string, JsonValue>;
 
-  // Take back entries a release retired; entries that only start like one stay.
+  // Take back entries a release retired and strip bkit hooks moved to another event.
   const liveList = RETIRED_SETTINGS_ENTRIES.filter((e) => !derivedKeep.includes(e.value));
-  const pruned = pruneRetiredSettingsEntries(dstPath, existing as JsonValue, liveList);
+  const settingsPruned = pruneRetiredSettingsEntries(dstPath, existing as JsonValue, liveList);
+  const pruned = pruneMovedBkitHooks(settingsPruned, template as JsonValue);
   const prunedChanged = JSON.stringify(pruned) !== JSON.stringify(existing);
   const found = findRetiredSettingsEntries(
     dstPath,
@@ -740,6 +830,14 @@ export const RETIRED_DRIVER_HASHES: Readonly<Record<string, readonly string[]>>
   ".agents/plugins/bkit/hooks/bkit-guardrails.cjs": [
     "8e5d75f7e1a4527889dafa6a250ae370e2acf1b5fc7d58929dfc759489746e14",
   ],
+  // 5.1.0: Claude-shaped `hookSpecificOutput` (5.2.0-6.2.0 `a8923b16…` already emits `{ decision, reason }`).
+  ".agents/plugins/bkit/hooks/bkit-readguard.cjs": [
+    "d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9",
+  ],
+  // 6.1.0-6.2.0: `PreToolUse` deny-once driver; `SessionStart` expects `bkitAntigravityRules` `{ injectSteps }`.
+  ".agents/plugins/bkit/hooks/bkit-rules.cjs": [
+    "6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f",
+  ],
   // 5.0.0-6.1.1: emits `additionalContext` only, so the block's `{ verdict: "deny" }` is dropped.
   ".claude/hooks/bkit-guardrails.cjs": [
     "dae41b58e61b055c816ef50f35a763949ec99d1c532dccab980c88d21f4c84f3",
@@ -757,6 +855,11 @@ const EDITED_DRIVER_FIXES: Readonly<
 > = {
   ".agents/plugins/bkit/hooks/bkit-gateguard.cjs": ANTIGRAVITY_DRIVER_FIX,
   ".agents/plugins/bkit/hooks/bkit-guardrails.cjs": ANTIGRAVITY_DRIVER_FIX,
+  ".agents/plugins/bkit/hooks/bkit-readguard.cjs": ANTIGRAVITY_DRIVER_FIX,
+  ".agents/plugins/bkit/hooks/bkit-rules.cjs": {
+    isStale: (driver) => !driver.includes("bkitAntigravityRules"),
+    fix: "does not call `bkitAntigravityRules()`, so Antigravity `SessionStart` never receives `{ injectSteps }`. Emit `bkitAntigravityRules(JSON.parse(raw)) ?? {}`, or delete the file and re-run `bkit install --antigravity` to get bkit's driver.",
+  },
   ".claude/hooks/bkit-guardrails.cjs": {
     // An object key, not the 5.0.0-6.1.1 header's "no `permissionDecision` is ever emitted".
     isStale: (driver) => !/permissionDecision["']?\s*:/.test(driver),
diff --git a/DETAILS.md b/DETAILS.md
index 14a4dfc4c..c251f45ef 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -350,7 +350,7 @@ flowchart LR
     n_bkit_core_engine_commands["commands<br/>2058 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>382 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
-    n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
+    n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>159 symbols · 13 files<br/>1 open finding"]
   end
   nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
@@ -361,7 +361,7 @@ flowchart LR
   n_bkit_core_engine_checks -->|147| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
   n_bkit_core_engine_checks -->|83| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|64| n_bkit_core_engine_render
+  n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
   n_bkit_core_engine_commands -->|42| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
   n_bkit_core_engine_ledgers -->|20| n_bkit_core_engine_shared
diff --git a/dist/install/write.js b/dist/install/write.js
index f8f103b25..1872e87fc 100644
--- a/dist/install/write.js
+++ b/dist/install/write.js
@@ -212,17 +212,106 @@ function mergeManagedList(base, override) {
     const extras = base.filter((e) => !seen.has(JSON.stringify(e)));
     return [...override, ...extras];
 }
+/**
+ * Strip `bkit-*` hook commands from `doc.hooks.<event>` when `template.hooks` places that
+ * exact `bkit-*` hook file under another event and no longer under `<event>`. Emptied groups
+ * are dropped; consumer-added hooks in the same or sibling groups stay intact.
+ */
+function pruneMovedBkitHooks(doc, template) {
+    if (!isPlainObject(doc) || !isPlainObject(template))
+        return doc;
+    if (!isPlainObject(doc.hooks) || !isPlainObject(template.hooks))
+        return doc;
+    const templateFilesByEvent = new Map();
+    const allTemplateHookFiles = new Set();
+    for (const [event, entries] of Object.entries(template.hooks)) {
+        if (!Array.isArray(entries))
+            continue;
+        const files = new Set();
+        for (const entry of entries) {
+            if (!isPlainObject(entry))
+                continue;
+            for (const cmd of groupCommands(entry)) {
+                const file = bkitHookFile(cmd);
+                if (file !== undefined) {
+                    files.add(file);
+                    allTemplateHookFiles.add(file);
+                }
+            }
+        }
+        templateFilesByEvent.set(event, files);
+    }
+    if (allTemplateHookFiles.size === 0)
+        return doc;
+    let docChanged = false;
+    const nextHooksMap = {};
+    for (const [event, existingEntries] of Object.entries(doc.hooks)) {
+        if (!Array.isArray(existingEntries)) {
+            nextHooksMap[event] = existingEntries;
+            continue;
+        }
+        const keepInEvent = templateFilesByEvent.get(event);
+        const isMovedCommand = (cmd) => {
+            const file = bkitHookFile(cmd);
+            return (file !== undefined && allTemplateHookFiles.has(file) && !(keepInEvent?.has(file) ?? false));
+        };
+        let eventChanged = false;
+        const nextEntries = [];
+        for (const entry of existingEntries) {
+            if (!isPlainObject(entry)) {
+                nextEntries.push(entry);
+                continue;
+            }
+            if (Array.isArray(entry.hooks)) {
+                const filteredHooks = entry.hooks.filter((h) => !(isPlainObject(h) && typeof h.command === "string" && isMovedCommand(h.command)));
+                const topMoved = typeof entry.command === "string" && isMovedCommand(entry.command);
+                if (filteredHooks.length !== entry.hooks.length || topMoved) {
+                    eventChanged = true;
+                    if (filteredHooks.length > 0) {
+                        const updated = { ...entry, hooks: filteredHooks };
+                        if (topMoved)
+                            delete updated.command;
+                        nextEntries.push(updated);
+                    }
+                    else if (!topMoved && typeof entry.command === "string") {
+                        const updated = { ...entry };
+                        delete updated.hooks;
+                        nextEntries.push(updated);
+                    }
+                    continue;
+                }
+                nextEntries.push(entry);
+                continue;
+            }
+            if (typeof entry.command === "string" && isMovedCommand(entry.command)) {
+                eventChanged = true;
+                continue;
+            }
+            nextEntries.push(entry);
+        }
+        if (!eventChanged) {
+            nextHooksMap[event] = existingEntries;
+            continue;
+        }
+        docChanged = true;
+        if (nextEntries.length > 0 || event in template.hooks) {
+            nextHooksMap[event] = nextEntries;
+        }
+    }
+    return docChanged ? { ...doc, hooks: nextHooksMap } : doc;
+}
 export function mergeManagedJson(base, override) {
     if (Array.isArray(override)) {
         return Array.isArray(base) ? mergeManagedList(base, override) : override;
     }
     if (!isPlainObject(override) || !isPlainObject(base))
         return override;
+    const baseObj = pruneMovedBkitHooks(base, override);
     const result = {};
     for (const [key, val] of Object.entries(override)) {
-        result[key] = key in base ? mergeManagedJson(base[key], val) : val;
+        result[key] = key in baseObj ? mergeManagedJson(baseObj[key], val) : val;
     }
-    for (const [key, val] of Object.entries(base)) {
+    for (const [key, val] of Object.entries(baseObj)) {
         if (!(key in result))
             result[key] = val;
     }
@@ -490,9 +579,10 @@ derivedKeep = []) {
         throw new Error(`[bkit] ${dstPath} is malformed JSON — fix manually before running bkit install`);
     }
     const existing = existingRead.value;
-    // Take back entries a release retired; entries that only start like one stay.
+    // Take back entries a release retired and strip bkit hooks moved to another event.
     const liveList = RETIRED_SETTINGS_ENTRIES.filter((e) => !derivedKeep.includes(e.value));
-    const pruned = pruneRetiredSettingsEntries(dstPath, existing, liveList);
+    const settingsPruned = pruneRetiredSettingsEntries(dstPath, existing, liveList);
+    const pruned = pruneMovedBkitHooks(settingsPruned, template);
     const prunedChanged = JSON.stringify(pruned) !== JSON.stringify(existing);
     const found = findRetiredSettingsEntries(dstPath, existing, template, liveList);
     // A contained template needs no merge: the pruned document keeps the file's own order.
@@ -584,6 +674,14 @@ export const RETIRED_DRIVER_HASHES = {
     ".agents/plugins/bkit/hooks/bkit-guardrails.cjs": [
         "8e5d75f7e1a4527889dafa6a250ae370e2acf1b5fc7d58929dfc759489746e14",
     ],
+    // 5.1.0: Claude-shaped `hookSpecificOutput` (5.2.0-6.2.0 `a8923b16…` already emits `{ decision, reason }`).
+    ".agents/plugins/bkit/hooks/bkit-readguard.cjs": [
+        "d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9",
+    ],
+    // 6.1.0-6.2.0: `PreToolUse` deny-once driver; `SessionStart` expects `bkitAntigravityRules` `{ injectSteps }`.
+    ".agents/plugins/bkit/hooks/bkit-rules.cjs": [
+        "6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f",
+    ],
     // 5.0.0-6.1.1: emits `additionalContext` only, so the block's `{ verdict: "deny" }` is dropped.
     ".claude/hooks/bkit-guardrails.cjs": [
         "dae41b58e61b055c816ef50f35a763949ec99d1c532dccab980c88d21f4c84f3",
@@ -597,6 +695,11 @@ const ANTIGRAVITY_DRIVER_FIX = {
 const EDITED_DRIVER_FIXES = {
     ".agents/plugins/bkit/hooks/bkit-gateguard.cjs": ANTIGRAVITY_DRIVER_FIX,
     ".agents/plugins/bkit/hooks/bkit-guardrails.cjs": ANTIGRAVITY_DRIVER_FIX,
+    ".agents/plugins/bkit/hooks/bkit-readguard.cjs": ANTIGRAVITY_DRIVER_FIX,
+    ".agents/plugins/bkit/hooks/bkit-rules.cjs": {
+        isStale: (driver) => !driver.includes("bkitAntigravityRules"),
+        fix: "does not call `bkitAntigravityRules()`, so Antigravity `SessionStart` never receives `{ injectSteps }`. Emit `bkitAntigravityRules(JSON.parse(raw)) ?? {}`, or delete the file and re-run `bkit install --antigravity` to get bkit's driver.",
+    },
     ".claude/hooks/bkit-guardrails.cjs": {
         // An object key, not the 5.0.0-6.1.1 header's "no `permissionDecision` is ever emitted".
         isStale: (driver) => !/permissionDecision["']?\s*:/.test(driver),
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 33a42ab6c..7de118892 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -129,7 +129,7 @@ flowchart LR
     n_bkit_core_engine_commands["commands<br/>2058 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>382 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
-    n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
+    n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>159 symbols · 13 files<br/>1 open finding"]
   end
   nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
@@ -140,7 +140,7 @@ flowchart LR
   n_bkit_core_engine_checks -->|147| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
   n_bkit_core_engine_checks -->|83| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|64| n_bkit_core_engine_render
+  n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
   n_bkit_core_engine_commands -->|42| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
   n_bkit_core_engine_ledgers -->|20| n_bkit_core_engine_shared
@@ -326,7 +326,7 @@ flowchart LR
       n_bkit_core_engine_ledgers_status["status<br/>88 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_render[".bkit/core/engine/render"]
-      n_bkit_core_engine_render_hosts["hosts<br/>29 symbols · 1 files"]
+      n_bkit_core_engine_render_hosts["hosts<br/>32 symbols · 1 files"]
       n_bkit_core_engine_render_models["models<br/>19 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_shared[".bkit/core/engine/shared"]
@@ -538,6 +538,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
   n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_install_modules_codex -->|7| n_bkit_core_engine_render_hosts
   n_bkit_core_engine_install_modules_core -->|7| n_bkit_core_engine_install_template_copies
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_render_hosts
@@ -927,6 +928,7 @@ flowchart LR
   linkStyle 233 stroke:#59636e80,stroke-width:2px
   linkStyle 234 stroke:#59636e80,stroke-width:2px
   linkStyle 235 stroke:#59636e80,stroke-width:2px
+  linkStyle 236 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/migrations.md b/docs/migrations.md
index 560bbf87f..6d62c90b0 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -18,7 +18,8 @@
 <!-- prettier-ignore -->
 | Migration | Where | What it rewrites | Releases | Test |
 | --- | --- | --- | --- | --- |
-| Retired Antigravity hook drivers | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `writeTier2`) | `.agents/plugins/bkit/hooks/bkit-gateguard.cjs` / `bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to 5.1.0's Claude-shaped `hookSpecificOutput` driver → whole file replaced with the current template (`{ decision, reason }` driver). An edited driver is kept; install / upgrade prints the fix. | 5.1.0 | `.bkit/core/engine/install/write.test.ts` (fixtures `tests/fixtures/antigravity-5.1.0/`) |
+| Retired Antigravity hook drivers | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.agents/plugins/bkit/hooks/bkit-gateguard.cjs`, `bkit-guardrails.cjs`, and `bkit-readguard.cjs` (`d85c627a…`) whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to 5.1.0's Claude-shaped `hookSpecificOutput` driver (`5.2.0-6.2.0` `bkit-readguard.cjs` `a8923b16…` already emits `{ decision, reason }` and stays unretired), and `bkit-rules.cjs` (`6956bda1…`) whose driver is byte-identical to the `6.1.0-6.2.0` `PreToolUse` deny-once driver → whole file replaced with the current template (`{ decision, reason }` or `SessionStart` `{ injectSteps }` driver). An edited stale driver is kept; install / upgrade prints the fix. | 5.1.0 (`bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs`); 6.1.0-6.2.0 (`bkit-rules.cjs`) | `.bkit/core/engine/install/write.test.ts` (fixtures `tests/fixtures/antigravity-5.1.0/`); `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
+| Moved `bkit-*` hook entries pruned across events | `.bkit/core/engine/install/write.ts` (`pruneMovedBkitHooks`, called by `mergeManagedJson` and `writeTier2JsonContained`) | A `bkit-*` hook command in `hooks.<event>` of a managed hooks file (such as `bkit-rules.cjs` under `PreToolUse` in `.agents/plugins/bkit/hooks.json`) when `template.hooks` places that `bkit-*` file under another event (`SessionStart`) and no longer under `<event>` → stripped before `deepContains` and during `mergeManagedJson`, dropping emptied groups while keeping consumer hooks in the same or sibling groups. Dry run records the same update. | 6.1.0-6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired Claude Code guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.claude/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 5.0.0-6.1.x driver, which emits only `additionalContext` and so drops the managed block's `{ verdict: "deny", reason }` → whole file replaced with the current template (`permissionDecision: "deny"` driver). An edited driver is kept; when it has no `permissionDecision:` key, install / upgrade prints the deny emit to add. | 5.0.0-6.1.x | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/claude-6.1.1/`) |
 | Lite workflows retired | `.bkit/core/engine/install/modules/core.ts` (`migrateRetiredLite`, called by `runBkitDocs`); `.bkit/core/engine/commands/install/uninstall.ts` (`CORE_TEMPLATE_DOCTRINE`) | Managed block stripped from `.bkit/lite.md` and `.agents/shortcuts.md`; consumer lines below `<!-- bkit:end -->` (minus the seeded `## Project Lite Workflows` / `## Project Shortcuts` headings) merge into `.bkit/lite.md` under the first line `<!-- bkit:retired-lite-stub -->`; the file is deleted when no lines remain; `.agents/shortcuts.md` deleted. A file with the sentinel and no managed block is the retired stub: silent, no write. No single managed block and no sentinel → left in place; install / upgrade prints the fix. Uninstall strips `.agents/shortcuts.md` like any managed doc and never touches the stub. | 5.1.0-6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Network allowlist moved to `.bkit/allowlist.json` | `.bkit/core/engine/install/network-allowlist.ts` (`writeNetworkAllowlist`, called by `runCoreModule` and `renderManagedOutputs`) | `.cursor/allowlist.json` whose path `.bkit/version` `canonicalHashes` records → deleted, because bkit owned the whole file and `.bkit/allowlist.json` replaces it. The hash prunes on the same run. An unrecorded file is left alone. | up to 5.2.4 | `.bkit/core/engine/install/network-allowlist.test.ts`; `.bkit/core/engine/install/modules/index.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
