diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 8fcda08b3..fd47e2b79 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -1053,6 +1053,121 @@ describe("agentContextBlock", () => {
       agentContextBlock(T0, T0 + 60_000, { conversationId: SID, appDataDir: "" }),
     ).toBeUndefined();
   });
+
+  it("agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls", () => {
+    const AGY_CHAT = "0a0b0c0d-1111-2222-3333-444455556666";
+    const CLAUDE_CHAT = "1a1b1c1d-1111-2222-3333-444455556666";
+    const UNLISTED = "2a2b2c2d-1111-2222-3333-444455556666";
+    const emptyClaude = claudeDir([]);
+    const populatedAgy = antigravityDir([
+      { id: AGY_CHAT, lines: [plannerTurn(T0 + 1000, 12_000, 3000)] },
+      { id: UNLISTED, lines: [plannerTurn(T0 + 2000, 900_000, 0)] },
+    ]);
+    expect(
+      agentContextBlock(
+        T0,
+        T0 + 60_000,
+        {
+          sessionId: SID,
+          claudeDir: emptyClaude,
+          conversationId: UNLISTED,
+          appDataDir: populatedAgy,
+        },
+        [chatFingerprint("antigravity", AGY_CHAT)],
+      ),
+    ).toEqual({
+      host: "antigravity",
+      byAgent: { orchestrator: { peak: 15_000, runs: 1 } },
+    });
+
+    const populatedClaude = claudeDir([]);
+    const claudeSub = path.join(populatedClaude, "projects", "-tmp-repo", CLAUDE_CHAT, "subagents");
+    fs.mkdirSync(claudeSub, { recursive: true });
+    fs.writeFileSync(
+      path.join(claudeSub, "agent-cross.jsonl"),
+      turn(T0 + 1500, "m1", 100, 200, 4000) + "\n",
+    );
+    fs.writeFileSync(
+      path.join(claudeSub, "agent-cross.meta.json"),
+      JSON.stringify({ agentType: "bkit-build-plan-tasks" }),
+    );
+    const unlistedSub = path.join(populatedClaude, "projects", "-tmp-repo", UNLISTED, "subagents");
+    fs.mkdirSync(unlistedSub, { recursive: true });
+    fs.writeFileSync(
+      path.join(unlistedSub, "agent-unlisted.jsonl"),
+      turn(T0 + 2500, "m2", 0, 0, 800_000) + "\n",
+    );
+    const emptyAgy = antigravityDir([]);
+    expect(
+      agentContextBlock(
+        T0,
+        T0 + 60_000,
+        {
+          sessionId: undefined,
+          claudeDir: populatedClaude,
+          conversationId: SID,
+          appDataDir: emptyAgy,
+        },
+        [chatFingerprint("claude-code", CLAUDE_CHAT)],
+      ),
+    ).toEqual({
+      host: "claude-code",
+      byAgent: { "bkit-build-plan-tasks": { peak: 4300, runs: 1 } },
+    });
+
+    expect(
+      agentContextBlock(T0, T0 + 60_000, {
+        sessionId: SID,
+        claudeDir: emptyClaude,
+        conversationId: AGY_CHAT,
+        appDataDir: populatedAgy,
+      }),
+    ).toBeUndefined();
+    const activeClaude = claudeDir([
+      {
+        name: "agent-active",
+        type: "bkit-build-plan-verify",
+        lines: [turn(T0 + 500, "m3", 5, 10, 20)],
+      },
+    ]);
+    expect(
+      agentContextBlock(T0, T0 + 60_000, {
+        sessionId: SID,
+        claudeDir: activeClaude,
+        conversationId: AGY_CHAT,
+        appDataDir: populatedAgy,
+      }),
+    ).toEqual({
+      host: "claude-code",
+      byAgent: { "bkit-build-plan-verify": { peak: 35, runs: 1 } },
+    });
+    expect(
+      agentContextBlock(
+        T0,
+        T0 + 60_000,
+        {
+          sessionId: "../bad",
+          claudeDir: emptyClaude,
+          conversationId: undefined,
+          appDataDir: populatedAgy,
+        },
+        [chatFingerprint("antigravity", AGY_CHAT)],
+      ),
+    ).toBeUndefined();
+    expect(
+      agentContextBlock(
+        T0,
+        T0 + 60_000,
+        {
+          sessionId: undefined,
+          claudeDir: populatedClaude,
+          conversationId: "../bad",
+          appDataDir: emptyAgy,
+        },
+        [chatFingerprint("claude-code", CLAUDE_CHAT)],
+      ),
+    ).toBeUndefined();
+  });
 });
 
 describe("claudeTranscripts", () => {
@@ -1082,6 +1197,77 @@ describe("antigravityTranscripts", () => {
   });
 });
 
+describe("vitest.setup.ts host session isolation", TIMEOUT, () => {
+  it("vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars", () => {
+    const root = process.cwd();
+    const dir = tmp();
+    const observedFile = path.join(dir, "observed.json");
+    fs.writeFileSync(
+      path.join(dir, "vitest.config.mjs"),
+      `export default { test: { globals: true, maxWorkers: 1, include: ["probe.test.mjs"], setupFiles: [${JSON.stringify(path.join(root, "vitest.setup.ts"))}] } };\n`,
+    );
+    fs.writeFileSync(
+      path.join(dir, "probe.test.mjs"),
+      [
+        'import * as fs from "node:fs";',
+        "import { hostChat } from " +
+          JSON.stringify(path.join(root, ".bkit/core/engine/commands/workflow/run-facts.ts")) +
+          ";",
+        "const moduleEnv = {",
+        "  CLAUDE_CODE_SESSION_ID: process.env.CLAUDE_CODE_SESSION_ID ?? null,",
+        "  CLAUDE_CONFIG_DIR: process.env.CLAUDE_CONFIG_DIR ?? null,",
+        "  ANTIGRAVITY_CONVERSATION_ID: process.env.ANTIGRAVITY_CONVERSATION_ID ?? null,",
+        "  ANTIGRAVITY_APP_DATA_DIR: process.env.ANTIGRAVITY_APP_DATA_DIR ?? null,",
+        "  hostChat: hostChat(process.env) ?? null,",
+        "};",
+        'it("runs isolated from host session env vars", () => {',
+        `  fs.writeFileSync(${JSON.stringify(observedFile)}, JSON.stringify({`,
+        "    moduleEnv,",
+        "    testEnv: {",
+        "      CLAUDE_CODE_SESSION_ID: process.env.CLAUDE_CODE_SESSION_ID ?? null,",
+        "      CLAUDE_CONFIG_DIR: process.env.CLAUDE_CONFIG_DIR ?? null,",
+        "      ANTIGRAVITY_CONVERSATION_ID: process.env.ANTIGRAVITY_CONVERSATION_ID ?? null,",
+        "      ANTIGRAVITY_APP_DATA_DIR: process.env.ANTIGRAVITY_APP_DATA_DIR ?? null,",
+        "      hostChat: hostChat(process.env) ?? null,",
+        "    },",
+        "  }));",
+        "});",
+        "",
+      ].join("\n"),
+    );
+    const childEnv: NodeJS.ProcessEnv = {
+      ...process.env,
+      CI: "1",
+      CLAUDE_CODE_SESSION_ID: "claude-live-session-123",
+      CLAUDE_CONFIG_DIR: path.join(dir, "live-claude"),
+      ANTIGRAVITY_CONVERSATION_ID: "agy-live-conversation-456",
+      ANTIGRAVITY_APP_DATA_DIR: path.join(dir, "live-antigravity"),
+    };
+    delete childEnv.NODE_V8_COVERAGE;
+    delete childEnv.BKIT_TEST_REPORT;
+    delete childEnv.BKIT_TEST_REPORT_DIR;
+    const run = spawnSync(
+      path.join(root, "node_modules", ".bin", "vitest"),
+      ["run", "--root", dir, "--config", path.join(dir, "vitest.config.mjs")],
+      { cwd: root, encoding: "utf-8", timeout: localLimit(25_000), env: childEnv },
+    );
+    const output = `${run.stdout}${run.stderr}`;
+    expect(run.error, output).toBeUndefined();
+    expect(run.status, output).toBe(0);
+    const stripped = {
+      CLAUDE_CODE_SESSION_ID: null,
+      CLAUDE_CONFIG_DIR: null,
+      ANTIGRAVITY_CONVERSATION_ID: null,
+      ANTIGRAVITY_APP_DATA_DIR: null,
+      hostChat: null,
+    };
+    expect(JSON.parse(fs.readFileSync(observedFile, "utf-8"))).toEqual({
+      moduleEnv: stripped,
+      testEnv: stripped,
+    });
+  });
+});
+
 describe("planFiles", () => {
   const plans = (...names: string[]) => {
     const tree = tmp();
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 886ac054b..04ebe1566 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -528,11 +528,21 @@ export function agentContextBlock(
   const wanted = new Set(chats);
   if (src.sessionId !== undefined && src.sessionId !== "") {
     if (!SESSION_ID.test(src.sessionId)) return undefined;
-    return claudeContextBlock(startMs, endMs, src.claudeDir, src.sessionId, wanted);
+    return (
+      claudeContextBlock(startMs, endMs, src.claudeDir, src.sessionId, wanted) ??
+      (wanted.size > 0
+        ? antigravityContextBlock(startMs, endMs, src.appDataDir, null, wanted)
+        : undefined)
+    );
   }
   if (src.conversationId !== undefined && src.conversationId !== "") {
     if (!SESSION_ID.test(src.conversationId)) return undefined;
-    return antigravityContextBlock(startMs, endMs, src.appDataDir, src.conversationId, wanted);
+    return (
+      antigravityContextBlock(startMs, endMs, src.appDataDir, src.conversationId, wanted) ??
+      (wanted.size > 0
+        ? claudeContextBlock(startMs, endMs, src.claudeDir, null, wanted)
+        : undefined)
+    );
   }
   if (wanted.size === 0) return undefined;
   return (
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 011bb890d..6a5c66ab4 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -18,8 +18,6 @@ import { sessionPublication } from "./tracker";
 import { workflowsCommand } from "./workflows";
 
 useGateRunner();
-delete process.env.ANTIGRAVITY_CONVERSATION_ID;
-delete process.env.ANTIGRAVITY_APP_DATA_DIR;
 
 // Real git repos and worktrees per test; a busy machine needs more than the default 5s.
 vi.setConfig({ testTimeout: 30_000 });
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index be2d6af8e..053983d58 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -454,12 +454,18 @@ export function agentContextBlock(startMs, endMs, src, chats = []) {
     if (src.sessionId !== undefined && src.sessionId !== "") {
         if (!SESSION_ID.test(src.sessionId))
             return undefined;
-        return claudeContextBlock(startMs, endMs, src.claudeDir, src.sessionId, wanted);
+        return (claudeContextBlock(startMs, endMs, src.claudeDir, src.sessionId, wanted) ??
+            (wanted.size > 0
+                ? antigravityContextBlock(startMs, endMs, src.appDataDir, null, wanted)
+                : undefined));
     }
     if (src.conversationId !== undefined && src.conversationId !== "") {
         if (!SESSION_ID.test(src.conversationId))
             return undefined;
-        return antigravityContextBlock(startMs, endMs, src.appDataDir, src.conversationId, wanted);
+        return (antigravityContextBlock(startMs, endMs, src.appDataDir, src.conversationId, wanted) ??
+            (wanted.size > 0
+                ? claudeContextBlock(startMs, endMs, src.claudeDir, null, wanted)
+                : undefined));
     }
     if (wanted.size === 0)
         return undefined;
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 3bdb050ec..531b1596a 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -638,3 +638,4 @@
 {"schema":3,"ts":1795934813465,"firstTs":1795934813465,"updates":1,"kind":"deferral","key":"1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1118-fix-antigravity-readguard"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Shared-`/tmp` retry store follows symlinks to create or overwrite target files, hangs on FIFOs, reads unbounded bytes, and leaves digests world-readable","description":"LOW build challenge finding at .bkit/core/hooks/antigravity-hook.js:77: Shared-`/tmp` retry store follows symlinks to create or overwrite target files, hangs on FIFOs, reads unbounded bytes, and leaves digests world-readable. Done when: `readPendingDigests` and `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js` create `bkit-antigravity-retry-<uid>` with `mode: 0o700` and retry files with `mode: 0o600`, verify via `fs.lstatSync` that the retry directory is an owned non-symlink directory without group/world write bits (keeping existing owner `0o755` tests passing) and that any existing retry file is an owned regular non-symlink file at most 4,096 bytes with at most `AG_RETRY_MAX` digests, and fail open without reading, writing, or creating targets on a symlinked directory, symlinked file (dangling, empty, or `[]`), FIFO/special file, or oversized file (matching `docs/security.md` § Shell-Edit Inspection's non-blocking regular-file contract), with rendered Antigravity hook mirrors refreshed via `bkit upgrade`","source":".bkit/core/hooks/antigravity-hook.js:77","status":"OPEN"}
 {"schema":3,"ts":1795954406171,"firstTs":1795954406171,"updates":1,"kind":"deferral","key":"1120-add-bkit-antigravity-challenge-low-bkit-core-engine-commands-launch-ts-67","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1120-add-bkit-antigravity"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Setting `BKIT_ANTIGRAVITY_BIN` to a `.app` directory or non-executable file logs false launch success and crashes with an unhandled `ChildProcess` error event","description":"LOW build challenge finding at .bkit/core/engine/commands/launch.ts:67: Setting `BKIT_ANTIGRAVITY_BIN` to a `.app` directory or non-executable file logs false launch success and crashes with an unhandled `ChildProcess` error event. Done when: `resolveBinaryPath` rejects directory paths (such as `BKIT_ANTIGRAVITY_BIN=/Applications/Antigravity.app`, a common macOS `.app` bundle mistake) with an `{ error }` naming the override env var and expected executable path, and `launchApp` (`.bkit/core/engine/commands/launch.ts:154`) handles `spawn` `'error'` events (e.g., `EACCES` / `ENOEXEC` / `ENOENT`) before logging `[bkit] Launched ...` so failed spawns print a `[bkit]` error and exit 1 instead of logging success and crashing with an unhandled EventEmitter exception (per `docs/security.md` § Input validation)","source":".bkit/core/engine/commands/launch.ts:67","status":"OPEN"}
 {"schema":3,"ts":1795954406174,"firstTs":1795954406174,"updates":1,"kind":"deferral","key":"1120-add-bkit-antigravity-challenge-low-bkit-core-engine-commands-launch-ts-45","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1120-add-bkit-antigravity"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`.bkit/.env` keys matching `Object.prototype` properties (`__proto__`, `toString`, `constructor`) crash `bkit antigravity` (`loadBkitEnv`) and `bkit doctor` (`runDoctor`) with an unhandled `TypeError`","description":"LOW build challenge finding at .bkit/core/engine/commands/launch.ts:45: `.bkit/.env` keys matching `Object.prototype` properties (`__proto__`, `toString`, `constructor`) crash `bkit antigravity` (`loadBkitEnv`) and `bkit doctor` (`runDoctor`) with an unhandled `TypeError`. Done when: `loadBkitEnv` in `.bkit/core/engine/commands/launch.ts` ignores prototype-polluting keys (`__proto__`, `constructor`, `prototype`) and checks `Object.hasOwn(baseEnv, key)` plus `typeof existing === \"string\"` before calling `.trim()`; `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts:272` applies the same own-string guard when inspecting `process.env` in its GUI-isolation check (upholding `docs/security.md` § Input validation); `dist/commands/launch.js` and `dist/commands/install/doctor.js` are rebuilt; and both tests pass","source":".bkit/core/engine/commands/launch.ts:45","status":"OPEN"}
+{"schema":3,"ts":1795971927950,"firstTs":1795971927950,"updates":1,"kind":"deferral","key":"1122-support-antigravity-jsonl-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-430","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1122-support-antigravity-jsonl"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`plannerCalls` accepts negative token counts and overflowing token sums (`Infinity`), skewing peaks or serializing `peak: null` into `.bkit/stats.jsonl`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/run-facts.ts:430: `plannerCalls` accepts negative token counts and overflowing token sums (`Infinity`), skewing peaks or serializing `peak: null` into `.bkit/stats.jsonl`. Done when: In `.bkit/core/engine/commands/workflow/run-facts.ts`, `plannerCalls` clamps/ignores non-finite or negative `input_tokens` and `cache_read_tokens` values and skips entries whose `input_tokens + cache_read_tokens` sum is not finite so `outcome.context.byAgent.orchestrator.peak` stays a finite non-negative number across JSON serialization and passes `validate()` in `.bkit/core/engine/ledgers/telemetry.ts`, with `dist/commands/workflow/run-facts.js` rebuilt.","source":".bkit/core/engine/commands/workflow/run-facts.ts:430","status":"OPEN"}
diff --git a/vitest.setup.ts b/vitest.setup.ts
index edc9f526d..89f50c9cc 100644
--- a/vitest.setup.ts
+++ b/vitest.setup.ts
@@ -66,11 +66,14 @@ afterAll(() => {
 // Tests of that lookup clear it with `vi.stubEnv("BKIT_NO_UPDATE_CHECK", "")`.
 process.env.BKIT_NO_UPDATE_CHECK = "1";
 
-// No test reads the developer's real Claude Code transcripts: `workflows close` finds the
-// running session's subagent transcripts from `CLAUDE_CODE_SESSION_ID` under
-// `CLAUDE_CONFIG_DIR` (`commands/workflow/run-facts.ts`). A test of that read sets both.
+// No test reads the developer's real Claude Code or Antigravity 2.0 transcripts: `workflows close`
+// finds the running session's transcripts from `CLAUDE_CODE_SESSION_ID` under `CLAUDE_CONFIG_DIR`
+// or `ANTIGRAVITY_CONVERSATION_ID` under `ANTIGRAVITY_APP_DATA_DIR` (`commands/workflow/run-facts.ts`).
+// A test of that read sets its own variables.
 delete process.env.CLAUDE_CODE_SESSION_ID;
 delete process.env.CLAUDE_CONFIG_DIR;
+delete process.env.ANTIGRAVITY_CONVERSATION_ID;
+delete process.env.ANTIGRAVITY_APP_DATA_DIR;
 
 // No test journals into a real run: `runCommand` appends `engine-call` rows to the active
 // run's `status.jsonl` found from the cwd, and a test run from this repo's own worktree would
