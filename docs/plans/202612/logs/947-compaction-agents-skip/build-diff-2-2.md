diff --git a/.agents/plugins/bkit/hooks/bkit-rules.cjs b/.agents/plugins/bkit/hooks/bkit-rules.cjs
index b0ef98b8f..813588d46 100644
--- a/.agents/plugins/bkit/hooks/bkit-rules.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-rules.cjs
@@ -68,6 +68,9 @@ const rulesAdvisedInProcess = new Set();
 /** Sessions with a re-armed post-compaction nudge when the temp dir cannot be written. */
 const rulesCompactPendingInProcess = new Set();
 
+/** Unwritable on-disk `"compactPending":true` files already spent in this process. */
+const rulesCompactConsumedInProcess = new Set();
+
 /** One state file per session id; a payload with no id falls back to one shared bucket. */
 function rulesAdvisoryFile(sessionId) {
   const safe =
@@ -75,15 +78,75 @@ function rulesAdvisoryFile(sessionId) {
   return path.join(rulesAdvisoryStateDir(), `${safe || "no-session"}.json`);
 }
 
-/** Opportunistic TTL: drops state files older than 24h. */
-function rulesAdvisoryGc() {
+function isTrustedRulesStateDir(st) {
+  if (!st || !st.isDirectory() || st.isSymbolicLink()) return false;
+  if (typeof process.getuid === "function" && st.uid !== process.getuid()) return false;
+  return (st.mode & 0o022) === 0;
+}
+
+function ensureTrustedRulesStateDir() {
   const dir = rulesAdvisoryStateDir();
-  if (!fs.existsSync(dir)) return;
-  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
-  for (const name of fs.readdirSync(dir)) {
-    const file = path.join(dir, name);
-    const stat = fs.statSync(file, { throwIfNoEntry: false });
-    if (stat && stat.mtimeMs < cutoff) fs.rmSync(file, { force: true });
+  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
+  if (!isTrustedRulesStateDir(fs.lstatSync(dir, { throwIfNoEntry: false }))) {
+    throw new Error("Untrusted rules advisory state dir");
+  }
+  return dir;
+}
+
+function readRulesStateFile(file) {
+  const dirStat = fs.lstatSync(rulesAdvisoryStateDir(), { throwIfNoEntry: false });
+  if (!dirStat) return null;
+  if (!isTrustedRulesStateDir(dirStat)) throw new Error("Untrusted rules advisory state dir");
+  const flags =
+    fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0) | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return null;
+    throw err;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) throw new Error("Non-regular rules advisory state file");
+    const buf = Buffer.allocUnsafe(4096);
+    const bytes = fs.readSync(fd, buf, 0, 4096, 0);
+    return buf.toString("utf-8", 0, bytes);
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
+function writeRulesStateFile(file, payload) {
+  ensureTrustedRulesStateDir();
+  const flags =
+    fs.constants.O_WRONLY |
+    fs.constants.O_CREAT |
+    fs.constants.O_TRUNC |
+    (fs.constants.O_NOFOLLOW || 0);
+  const fd = fs.openSync(file, flags, 0o600);
+  try {
+    if (!fs.fstatSync(fd).isFile()) throw new Error("Non-regular rules advisory state file");
+    fs.writeSync(fd, Buffer.from(JSON.stringify(payload), "utf-8"));
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
+/** Opportunistic TTL: drops regular state files older than 24h inside a trusted state dir. */
+function rulesAdvisoryGc() {
+  try {
+    const dir = rulesAdvisoryStateDir();
+    if (!isTrustedRulesStateDir(fs.lstatSync(dir, { throwIfNoEntry: false }))) return;
+    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
+    for (const name of fs.readdirSync(dir)) {
+      const file = path.join(dir, name);
+      const stat = fs.lstatSync(file, { throwIfNoEntry: false });
+      if (stat && stat.isFile() && !stat.isSymbolicLink() && stat.mtimeMs < cutoff) {
+        fs.unlinkSync(file);
+      }
+    }
+  } catch {
+    // Opportunistic GC never blocks or throws.
   }
 }
 
@@ -94,10 +157,11 @@ function rulesAdvisoryGc() {
 function rulesCompactAdvice(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
   rulesCompactPendingInProcess.delete(file);
+  rulesCompactConsumedInProcess.add(file);
   rulesAdvisedInProcess.add(file);
   try {
-    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    writeRulesStateFile(file, { at: Date.now() });
+    rulesCompactConsumedInProcess.delete(file);
     rulesAdvisoryGc();
   } catch {
     rulesAdvisedInProcess.add(file);
@@ -113,9 +177,9 @@ function rulesCompactAdvice(sessionId) {
 function rearmRulesCompactAdvice(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
   rulesAdvisedInProcess.add(file);
+  rulesCompactConsumedInProcess.delete(file);
   try {
-    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify({ at: Date.now(), compactPending: true }), "utf-8");
+    writeRulesStateFile(file, { at: Date.now(), compactPending: true });
     rulesCompactPendingInProcess.delete(file);
     rulesAdvisoryGc();
   } catch {
@@ -131,22 +195,31 @@ function rearmRulesCompactAdvice(sessionId) {
  */
 function rulesReadAdviceOnce(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
+  let pendingCompact = rulesCompactPendingInProcess.has(file);
   try {
-    if (fs.existsSync(file)) {
-      const pending =
-        rulesCompactPendingInProcess.delete(file) ||
-        fs.readFileSync(file, "utf-8").includes('"compactPending":true');
-      if (!pending) return null;
-      fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    const raw = readRulesStateFile(file);
+    if (raw !== null) {
+      rulesAdvisedInProcess.add(file);
+      const onDiskPending =
+        !rulesCompactConsumedInProcess.has(file) && raw.includes('"compactPending":true');
+      pendingCompact = pendingCompact || onDiskPending;
+      if (!pendingCompact) return null;
+      writeRulesStateFile(file, { at: Date.now() });
+      rulesCompactPendingInProcess.delete(file);
+      rulesCompactConsumedInProcess.delete(file);
       rulesAdvisoryGc();
       return RULES_COMPACT_ADVISORY;
     }
-    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    writeRulesStateFile(file, { at: Date.now() });
+    rulesAdvisedInProcess.add(file);
+    rulesCompactConsumedInProcess.delete(file);
+    const rearmed = rulesCompactPendingInProcess.delete(file);
     rulesAdvisoryGc();
-    return rulesCompactPendingInProcess.delete(file) ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
+    return rearmed ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
   } catch {
-    if (rulesCompactPendingInProcess.delete(file)) {
+    if (pendingCompact) {
+      rulesCompactPendingInProcess.delete(file);
+      rulesCompactConsumedInProcess.add(file);
       rulesAdvisedInProcess.add(file);
       return RULES_COMPACT_ADVISORY;
     }
diff --git a/.bkit/core/.opencode/plugin/bkit-rules.js b/.bkit/core/.opencode/plugin/bkit-rules.js
index 64d1a8e0d..fd2a8f47f 100644
--- a/.bkit/core/.opencode/plugin/bkit-rules.js
+++ b/.bkit/core/.opencode/plugin/bkit-rules.js
@@ -62,8 +62,9 @@ async function bkitRulesAfterV1(hookInput, output) {
 }
 
 /** OpenCode 1.x event hook: re-arm the post-compaction advisory when a session compacts. */
-async function bkitRulesEventV1({ event } = {}) {
+async function bkitRulesEventV1(input) {
   try {
+    const event = input?.event;
     if (event?.type === "session.compacted") {
       rearmRulesCompactAdvice(event.properties?.sessionID ?? event.sessionID);
     }
@@ -91,14 +92,18 @@ const bkitRulesPlugin = {
   id: "bkit-rules",
   async setup(ctx) {
     await ctx.tool.hook("execute.after", bkitRulesAfterV2);
-    if (typeof ctx?.event?.subscribe === "function") {
-      await ctx.event.subscribe("session.compaction.ended", (ev) => {
-        try {
-          rearmRulesCompactAdvice(ev?.sessionID ?? ev?.properties?.sessionID);
-        } catch {
-          // fail-open: never let an advisory error reach the host
-        }
-      });
+    try {
+      if (typeof ctx?.event?.subscribe === "function") {
+        await ctx.event.subscribe("session.compaction.ended", (ev) => {
+          try {
+            rearmRulesCompactAdvice(ev?.sessionID ?? ev?.properties?.sessionID);
+          } catch {
+            // fail-open: never let an advisory error reach the host
+          }
+        });
+      }
+    } catch {
+      // fail-open: keep execute.after registered if event subscription fails
     }
   },
   async server() {
diff --git a/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts b/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
index d56af1822..fe756979b 100644
--- a/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts
@@ -682,3 +682,265 @@ describe("the shared rules-read advisory", () => {
     expect(jsMatch![1]).toBe(shellMatch![1]);
   });
 });
+
+describe("group 2 — post-compaction advisory resilience and state-dir hardening", () => {
+  it("delivers compact advisory once when an existing session state file cannot be overwritten", async () => {
+    const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
+    const compactMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
+    expect(compactMatch).not.toBeNull();
+    const compactAdvisory = compactMatch![1]!;
+
+    const freshPathA = path.join(GENERATED, `bkit-rules-ro-a-${Date.now()}.mjs`);
+    fs.writeFileSync(
+      freshPathA,
+      readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
+    );
+    const loadedA: { default: RulesPlugin } = await import(pathToFileURL(freshPathA).href);
+    const { after: afterA, compactListeners: listenersA } = await setupV2WithEvents(
+      loadedA.default,
+    );
+
+    const s1 = newSession();
+    const stateFile1 = path.join(STATE_DIR, `${safeKey(s1)}.json`);
+
+    const res1: { content: { type: string; text: string }[] } = { content: [] };
+    await afterA({ tool: "read", sessionID: s1, status: "completed", result: res1 }, {});
+    expect(res1.content.map((p) => p.text).join("")).toBe(shellAdvisory());
+    expect(fs.existsSync(stateFile1)).toBe(true);
+
+    try {
+      fs.chmodSync(stateFile1, 0o400);
+      for (const listener of listenersA) {
+        await listener({ sessionID: s1 });
+      }
+
+      const res2: { content: { type: string; text: string }[] } = { content: [] };
+      await afterA({ tool: "read", sessionID: s1, status: "completed", result: res2 }, {});
+      expect(res2.content.map((p) => p.text).join("")).toBe(compactAdvisory);
+
+      const res3: { content: { type: string; text: string }[] } = { content: [] };
+      await afterA({ tool: "read", sessionID: s1, status: "completed", result: res3 }, {});
+      expect(res3.content.map((p) => p.text).join("")).toBe("");
+    } finally {
+      fs.chmodSync(stateFile1, 0o600);
+    }
+
+    const s2 = newSession();
+    const stateFile2 = path.join(STATE_DIR, `${safeKey(s2)}.json`);
+    const resB1: { content: { type: string; text: string }[] } = { content: [] };
+    await afterA({ tool: "read", sessionID: s2, status: "completed", result: resB1 }, {});
+    expect(resB1.content.map((p) => p.text).join("")).toBe(shellAdvisory());
+
+    for (const listener of listenersA) {
+      await listener({ sessionID: s2 });
+    }
+    expect(fs.readFileSync(stateFile2, "utf-8")).toContain('"compactPending":true');
+
+    const freshPathB = path.join(GENERATED, `bkit-rules-ro-b-${Date.now()}.mjs`);
+    fs.writeFileSync(
+      freshPathB,
+      readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
+    );
+    const loadedB: { default: RulesPlugin } = await import(pathToFileURL(freshPathB).href);
+    const { after: afterB } = await setupV2WithEvents(loadedB.default);
+
+    try {
+      fs.chmodSync(stateFile2, 0o400);
+
+      const resB2: { content: { type: string; text: string }[] } = { content: [] };
+      await afterB({ tool: "read", sessionID: s2, status: "completed", result: resB2 }, {});
+      expect(resB2.content.map((p) => p.text).join("")).toBe(compactAdvisory);
+
+      const resB3: { content: { type: string; text: string }[] } = { content: [] };
+      await afterB({ tool: "read", sessionID: s2, status: "completed", result: resB3 }, {});
+      expect(resB3.content.map((p) => p.text).join("")).toBe("");
+    } finally {
+      fs.chmodSync(stateFile2, 0o600);
+    }
+  });
+
+  it("refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks", async () => {
+    const shellSrc = fs.readFileSync(path.join(PARTS_DIR, "preflight-rules.sh"), "utf-8");
+    const compactMatch = /^BKIT_RULES_COMPACT_ADVISORY='([^']*)'$/m.exec(shellSrc);
+    expect(compactMatch).not.toBeNull();
+    const compactAdvisory = compactMatch![1]!;
+
+    const freshCodex = path.join(GENERATED, `codex-bkit-rules-sec-${Date.now()}.cjs`);
+    fs.writeFileSync(
+      freshCodex,
+      readTemplate(path.join(HOOK_SOURCES, ".codex", "hooks", "bkit-rules.cjs")),
+    );
+
+    const freshOpencodePath = path.join(GENERATED, `bkit-rules-sec-${Date.now()}.mjs`);
+    fs.writeFileSync(
+      freshOpencodePath,
+      readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
+    );
+    const loaded: { default: RulesPlugin } = await import(pathToFileURL(freshOpencodePath).href);
+    const { after: v2After, compactListeners } = await setupV2WithEvents(loaded.default);
+
+    const tmpMode = fs.mkdtempSync(path.join(GENERATED, "tmp-mode-"));
+    const tmpSym = fs.mkdtempSync(path.join(GENERATED, "tmp-sym-"));
+    const tmpWorld = fs.mkdtempSync(path.join(GENERATED, "tmp-world-"));
+    const stateDirWorld = path.join(tmpWorld, STATE_DIR_NAME);
+    fs.mkdirSync(stateDirWorld, { mode: 0o700 });
+
+    try {
+      const sMode = newSession();
+      const modeRun = runHook(
+        freshCodex,
+        JSON.stringify({
+          hook_event_name: "SessionStart",
+          source: "startup",
+          session_id: sMode,
+          cwd: "/w",
+        }),
+        { ...process.env, TMPDIR: tmpMode },
+      );
+      expect(modeRun.status).toBe(0);
+      const stateDirMode = path.join(tmpMode, STATE_DIR_NAME);
+      const stateFileMode = path.join(stateDirMode, `${safeKey(sMode)}.json`);
+      expect(fs.lstatSync(stateDirMode).mode & 0o777).toBe(0o700);
+      expect(fs.lstatSync(stateFileMode).mode & 0o777).toBe(0o600);
+
+      const stateDirSym = path.join(tmpSym, STATE_DIR_NAME);
+      fs.mkdirSync(stateDirSym, { mode: 0o700 });
+      fs.chmodSync(stateDirSym, 0o700);
+      const victimFile = path.join(tmpSym, "victim.txt");
+      fs.writeFileSync(victimFile, "DO_NOT_CLOBBER", "utf-8");
+
+      const sCodexCompact = newSession();
+      fs.symlinkSync(victimFile, path.join(stateDirSym, `${safeKey(sCodexCompact)}.json`));
+      const codexCompact = runHook(
+        freshCodex,
+        JSON.stringify({
+          hook_event_name: "SessionStart",
+          source: "compact",
+          session_id: sCodexCompact,
+          cwd: "/w",
+        }),
+        { ...process.env, TMPDIR: tmpSym },
+      );
+      expect(codexCompact.status).toBe(0);
+      expect(emittedAdvisory(codexCompact.stdout)).toBe(compactAdvisory);
+      expect(fs.readFileSync(victimFile, "utf-8")).toBe("DO_NOT_CLOBBER");
+
+      const sCodexPre = newSession();
+      fs.symlinkSync(victimFile, path.join(stateDirSym, `${safeKey(sCodexPre)}.json`));
+      const codexPre = runHook(
+        freshCodex,
+        JSON.stringify({
+          hook_event_name: "PreToolUse",
+          tool_name: "Bash",
+          session_id: sCodexPre,
+          cwd: "/w",
+        }),
+        { ...process.env, TMPDIR: tmpSym },
+      );
+      expect(codexPre.status).toBe(0);
+      expect(emittedAdvisory(codexPre.stdout)).toBe(shellAdvisory());
+      expect(fs.readFileSync(victimFile, "utf-8")).toBe("DO_NOT_CLOBBER");
+
+      vi.stubEnv("TMPDIR", tmpSym);
+      const sOpen = newSession();
+      fs.symlinkSync(victimFile, path.join(stateDirSym, `${safeKey(sOpen)}.json`));
+
+      const symRes1: { content: { type: string; text: string }[] } = { content: [] };
+      await v2After({ tool: "read", sessionID: sOpen, status: "completed", result: symRes1 }, {});
+      expect(symRes1.content.map((p) => p.text).join("")).toBe(shellAdvisory());
+      expect(fs.readFileSync(victimFile, "utf-8")).toBe("DO_NOT_CLOBBER");
+
+      const symRes2: { content: { type: string; text: string }[] } = { content: [] };
+      await v2After({ tool: "read", sessionID: sOpen, status: "completed", result: symRes2 }, {});
+      expect(symRes2.content.map((p) => p.text).join("")).toBe("");
+
+      for (const listener of compactListeners) {
+        await listener({ sessionID: sOpen });
+      }
+      expect(fs.readFileSync(victimFile, "utf-8")).toBe("DO_NOT_CLOBBER");
+
+      const symRes3: { content: { type: string; text: string }[] } = { content: [] };
+      await v2After({ tool: "read", sessionID: sOpen, status: "completed", result: symRes3 }, {});
+      expect(symRes3.content.map((p) => p.text).join("")).toBe(compactAdvisory);
+      expect(fs.readFileSync(victimFile, "utf-8")).toBe("DO_NOT_CLOBBER");
+
+      const symRes4: { content: { type: string; text: string }[] } = { content: [] };
+      await v2After({ tool: "read", sessionID: sOpen, status: "completed", result: symRes4 }, {});
+      expect(symRes4.content.map((p) => p.text).join("")).toBe("");
+
+      fs.chmodSync(stateDirWorld, 0o777);
+      expect(fs.lstatSync(stateDirWorld).mode & 0o777).toBe(0o777);
+
+      vi.stubEnv("TMPDIR", tmpWorld);
+      const sW = newSession();
+      const wRes1: { content: { type: string; text: string }[] } = { content: [] };
+      await v2After({ tool: "read", sessionID: sW, status: "completed", result: wRes1 }, {});
+      expect(wRes1.content.map((p) => p.text).join("")).toBe(shellAdvisory());
+      expect(fs.readdirSync(stateDirWorld)).toEqual([]);
+
+      const wRes2: { content: { type: string; text: string }[] } = { content: [] };
+      await v2After({ tool: "read", sessionID: sW, status: "completed", result: wRes2 }, {});
+      expect(wRes2.content.map((p) => p.text).join("")).toBe("");
+
+      for (const listener of compactListeners) {
+        await listener({ sessionID: sW });
+      }
+      expect(fs.readdirSync(stateDirWorld)).toEqual([]);
+
+      const wRes3: { content: { type: string; text: string }[] } = { content: [] };
+      await v2After({ tool: "read", sessionID: sW, status: "completed", result: wRes3 }, {});
+      expect(wRes3.content.map((p) => p.text).join("")).toBe(compactAdvisory);
+      expect(fs.readdirSync(stateDirWorld)).toEqual([]);
+
+      const codexWorld = runHook(
+        freshCodex,
+        JSON.stringify({
+          hook_event_name: "SessionStart",
+          source: "compact",
+          session_id: newSession(),
+          cwd: "/w",
+        }),
+        { ...process.env, TMPDIR: tmpWorld },
+      );
+      expect(codexWorld.status).toBe(0);
+      expect(emittedAdvisory(codexWorld.stdout)).toBe(compactAdvisory);
+      expect(fs.readdirSync(stateDirWorld)).toEqual([]);
+    } finally {
+      vi.unstubAllEnvs();
+      fs.chmodSync(stateDirWorld, 0o700);
+    }
+  });
+
+  it("opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe", async () => {
+    const freshPath = path.join(GENERATED, `bkit-rules-failopen-${Date.now()}.mjs`);
+    fs.writeFileSync(
+      freshPath,
+      readTemplate(path.join(HOOK_SOURCES, ".opencode", "plugin", "bkit-rules.js")),
+    );
+    const loaded: { default: RulesPlugin } = await import(pathToFileURL(freshPath).href);
+    const freshPlugin = loaded.default;
+
+    const v1Hooks = await freshPlugin.server();
+    const v1Event = requireHookFn(v1Hooks["event"], "event");
+    await expect(v1Event(null)).resolves.toBeUndefined();
+
+    const hooks: Record<string, HookFn> = {};
+    await expect(
+      freshPlugin.setup({
+        tool: {
+          hook: async (name: string, cb: HookFn) => {
+            hooks[name] = cb;
+          },
+        },
+        event: {
+          subscribe: () => Promise.reject(new Error("boom")),
+        },
+      }),
+    ).resolves.toBeUndefined();
+
+    const after = requireHookFn(hooks["execute.after"], "execute.after");
+    const res: { content: { type: string; text: string }[] } = { content: [] };
+    await after({ tool: "read", sessionID: newSession(), status: "completed", result: res }, {});
+    expect(res.content.map((p) => p.text).join("")).toBe(shellAdvisory());
+  });
+});
diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index 4a8fa4f07..ef2d773c6 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -833,4 +833,86 @@ describe("runAnalysis — full report (WS4-T3)", () => {
       "[bkit-analysis] (workflow) Post-compaction rules re-reads: 0/0 (n/a)",
     );
   });
+
+  it("ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent", () => {
+    const legacyMixPath = path.join(tmpDir, "legacy-compactions.jsonl");
+    const measuredOutcome = {
+      ...outcomeRow(1_700_000_050_000, 90, 2),
+      compactions: 2,
+      compactionRulesRereads: 2,
+    };
+    const legacyOutcome = {
+      ...outcomeRow(1_700_000_051_000, 60, 1),
+      compactions: 3,
+    };
+    const legacyChat = {
+      schema: 2,
+      ts: 1_700_000_052_000,
+      kind: "chat",
+      key: "claude-code:legacy-chat-1",
+      repo: "cbartens/bkit",
+      bkit: { version: "4.1.4" },
+      by: { workflow: "build", step: "harvest" },
+      summary: "Legacy workflow chat row without compactionRulesRereads.",
+      session: { platform: "claude-code", id: "legacy-chat-1" },
+      time: { start: 1_700_000_051_500, end: 1_700_000_052_000, totalMinutes: 1 },
+      issue: { id: null, all: [], mentioned: [] },
+      run: { parentShas: [] },
+      scan: { files: 1, bytes: 100, settled: true },
+      usage: { total: { compactions: 4 } },
+    };
+    fs.writeFileSync(
+      legacyMixPath,
+      [measuredOutcome, legacyOutcome, legacyChat].map((r) => JSON.stringify(r)).join("\n") + "\n",
+      "utf-8",
+    );
+
+    const legacyReport = runAnalysis([legacyMixPath]);
+    expect(legacyReport.reportLines.join("\n")).toContain(
+      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 2/2 (100.0%)",
+    );
+
+    const mixedScopePath = path.join(tmpDir, "mixed-scope-compactions.jsonl");
+    const mixedOutcome = {
+      ...outcomeRow(1_700_000_060_000, 75, 2),
+      compactions: 1,
+      context: {
+        host: "claude-code" as const,
+        byAgent: {},
+        compactions: 4,
+        compactionRulesRereads: 3,
+      },
+    };
+    fs.writeFileSync(mixedScopePath, JSON.stringify(mixedOutcome) + "\n", "utf-8");
+
+    const mixedReport = runAnalysis([mixedScopePath]);
+    const mixedJoined = mixedReport.reportLines.join("\n");
+    expect(mixedJoined).not.toContain("3/1 (300.0%)");
+    expect(mixedReport.runs.workflow.compactionRereads.rereads).toBeLessThanOrEqual(
+      mixedReport.runs.workflow.compactionRereads.compactions,
+    );
+    expect([
+      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 0/0 (n/a)",
+      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 3/4 (75.0%)",
+    ]).toContain(
+      mixedReport.reportLines.find((l) => l.includes("(workflow) Post-compaction rules re-reads:")),
+    );
+
+    const contextOnlyPath = path.join(tmpDir, "context-only-compactions.jsonl");
+    const contextOutcome = {
+      ...outcomeRow(1_700_000_070_000, 70, 2),
+      context: {
+        host: "claude-code" as const,
+        byAgent: {},
+        compactions: 4,
+        compactionRulesRereads: 3,
+      },
+    };
+    fs.writeFileSync(contextOnlyPath, JSON.stringify(contextOutcome) + "\n", "utf-8");
+
+    const contextReport = runAnalysis([contextOnlyPath]);
+    expect(contextReport.reportLines.join("\n")).toContain(
+      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 3/4 (75.0%)",
+    );
+  });
 });
diff --git a/.bkit/core/engine/commands/analysis.ts b/.bkit/core/engine/commands/analysis.ts
index b105ac8c4..e70d4adcb 100644
--- a/.bkit/core/engine/commands/analysis.ts
+++ b/.bkit/core/engine/commands/analysis.ts
@@ -484,6 +484,32 @@ export interface CompactionRereadStats {
   rate: number | null;
 }
 
+interface CompactionPairScope {
+  compactions?: unknown;
+  compactionRulesRereads?: unknown;
+}
+
+function isObjectRecord(value: unknown): value is Record<string, unknown> {
+  return value !== null && typeof value === "object";
+}
+
+function measuredCompactionPair(scope: CompactionPairScope | undefined): [number, number] | null {
+  if (!scope) return null;
+  const { compactions: c, compactionRulesRereads: r } = scope;
+  if (
+    typeof c === "number" &&
+    Number.isInteger(c) &&
+    c >= 0 &&
+    typeof r === "number" &&
+    Number.isInteger(r) &&
+    r >= 0 &&
+    r <= c
+  ) {
+    return [c, r];
+  }
+  return null;
+}
+
 /** Sum post-compaction `.agents/rules.md` re-reads across outcome and optional chat rows. */
 export function computeCompactionRereads(
   outcomeRows: OutcomeRow[],
@@ -492,18 +518,25 @@ export function computeCompactionRereads(
   let compactions = 0;
   let rereads = 0;
   for (const r of outcomeRows) {
-    compactions += r.compactions ?? r.context?.compactions ?? 0;
-    rereads += r.compactionRulesRereads ?? r.context?.compactionRulesRereads ?? 0;
+    const scope =
+      r.compactions !== undefined || r.compactionRulesRereads !== undefined ? r : r.context;
+    const pair = measuredCompactionPair(scope);
+    if (pair) {
+      compactions += pair[0];
+      rereads += pair[1];
+    }
   }
   for (const c of chatRows) {
-    const usage = c.usage;
-    if (usage !== null && typeof usage === "object") {
-      const total = (usage as Record<string, unknown>)["total"];
-      if (total !== null && typeof total === "object") {
-        const t = total as Record<string, unknown>;
-        if (typeof t["compactions"] === "number") compactions += t["compactions"];
-        if (typeof t["compactionRulesRereads"] === "number") rereads += t["compactionRulesRereads"];
-      }
+    if (!isObjectRecord(c.usage)) continue;
+    const total = c.usage["total"];
+    if (!isObjectRecord(total)) continue;
+    const pair = measuredCompactionPair({
+      compactions: total["compactions"],
+      compactionRulesRereads: total["compactionRulesRereads"],
+    });
+    if (pair) {
+      compactions += pair[0];
+      rereads += pair[1];
     }
   }
   return {
diff --git a/.bkit/core/hooks/session-rules-advisory.js b/.bkit/core/hooks/session-rules-advisory.js
index 9d9a2414a..f30339dd5 100644
--- a/.bkit/core/hooks/session-rules-advisory.js
+++ b/.bkit/core/hooks/session-rules-advisory.js
@@ -26,6 +26,9 @@ const rulesAdvisedInProcess = new Set();
 /** Sessions with a re-armed post-compaction nudge when the temp dir cannot be written. */
 const rulesCompactPendingInProcess = new Set();
 
+/** Unwritable on-disk `"compactPending":true` files already spent in this process. */
+const rulesCompactConsumedInProcess = new Set();
+
 /** One state file per session id; a payload with no id falls back to one shared bucket. */
 function rulesAdvisoryFile(sessionId) {
   const safe =
@@ -33,15 +36,75 @@ function rulesAdvisoryFile(sessionId) {
   return path.join(rulesAdvisoryStateDir(), `${safe || "no-session"}.json`);
 }
 
-/** Opportunistic TTL: drops state files older than 24h. */
-function rulesAdvisoryGc() {
+function isTrustedRulesStateDir(st) {
+  if (!st || !st.isDirectory() || st.isSymbolicLink()) return false;
+  if (typeof process.getuid === "function" && st.uid !== process.getuid()) return false;
+  return (st.mode & 0o022) === 0;
+}
+
+function ensureTrustedRulesStateDir() {
   const dir = rulesAdvisoryStateDir();
-  if (!fs.existsSync(dir)) return;
-  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
-  for (const name of fs.readdirSync(dir)) {
-    const file = path.join(dir, name);
-    const stat = fs.statSync(file, { throwIfNoEntry: false });
-    if (stat && stat.mtimeMs < cutoff) fs.rmSync(file, { force: true });
+  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
+  if (!isTrustedRulesStateDir(fs.lstatSync(dir, { throwIfNoEntry: false }))) {
+    throw new Error("Untrusted rules advisory state dir");
+  }
+  return dir;
+}
+
+function readRulesStateFile(file) {
+  const dirStat = fs.lstatSync(rulesAdvisoryStateDir(), { throwIfNoEntry: false });
+  if (!dirStat) return null;
+  if (!isTrustedRulesStateDir(dirStat)) throw new Error("Untrusted rules advisory state dir");
+  const flags =
+    fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0) | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return null;
+    throw err;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) throw new Error("Non-regular rules advisory state file");
+    const buf = Buffer.allocUnsafe(4096);
+    const bytes = fs.readSync(fd, buf, 0, 4096, 0);
+    return buf.toString("utf-8", 0, bytes);
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
+function writeRulesStateFile(file, payload) {
+  ensureTrustedRulesStateDir();
+  const flags =
+    fs.constants.O_WRONLY |
+    fs.constants.O_CREAT |
+    fs.constants.O_TRUNC |
+    (fs.constants.O_NOFOLLOW || 0);
+  const fd = fs.openSync(file, flags, 0o600);
+  try {
+    if (!fs.fstatSync(fd).isFile()) throw new Error("Non-regular rules advisory state file");
+    fs.writeSync(fd, Buffer.from(JSON.stringify(payload), "utf-8"));
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
+/** Opportunistic TTL: drops regular state files older than 24h inside a trusted state dir. */
+function rulesAdvisoryGc() {
+  try {
+    const dir = rulesAdvisoryStateDir();
+    if (!isTrustedRulesStateDir(fs.lstatSync(dir, { throwIfNoEntry: false }))) return;
+    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
+    for (const name of fs.readdirSync(dir)) {
+      const file = path.join(dir, name);
+      const stat = fs.lstatSync(file, { throwIfNoEntry: false });
+      if (stat && stat.isFile() && !stat.isSymbolicLink() && stat.mtimeMs < cutoff) {
+        fs.unlinkSync(file);
+      }
+    }
+  } catch {
+    // Opportunistic GC never blocks or throws.
   }
 }
 
@@ -52,10 +115,11 @@ function rulesAdvisoryGc() {
 function rulesCompactAdvice(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
   rulesCompactPendingInProcess.delete(file);
+  rulesCompactConsumedInProcess.add(file);
   rulesAdvisedInProcess.add(file);
   try {
-    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    writeRulesStateFile(file, { at: Date.now() });
+    rulesCompactConsumedInProcess.delete(file);
     rulesAdvisoryGc();
   } catch {
     rulesAdvisedInProcess.add(file);
@@ -71,9 +135,9 @@ function rulesCompactAdvice(sessionId) {
 function rearmRulesCompactAdvice(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
   rulesAdvisedInProcess.add(file);
+  rulesCompactConsumedInProcess.delete(file);
   try {
-    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify({ at: Date.now(), compactPending: true }), "utf-8");
+    writeRulesStateFile(file, { at: Date.now(), compactPending: true });
     rulesCompactPendingInProcess.delete(file);
     rulesAdvisoryGc();
   } catch {
@@ -89,22 +153,31 @@ function rearmRulesCompactAdvice(sessionId) {
  */
 function rulesReadAdviceOnce(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
+  let pendingCompact = rulesCompactPendingInProcess.has(file);
   try {
-    if (fs.existsSync(file)) {
-      const pending =
-        rulesCompactPendingInProcess.delete(file) ||
-        fs.readFileSync(file, "utf-8").includes('"compactPending":true');
-      if (!pending) return null;
-      fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    const raw = readRulesStateFile(file);
+    if (raw !== null) {
+      rulesAdvisedInProcess.add(file);
+      const onDiskPending =
+        !rulesCompactConsumedInProcess.has(file) && raw.includes('"compactPending":true');
+      pendingCompact = pendingCompact || onDiskPending;
+      if (!pendingCompact) return null;
+      writeRulesStateFile(file, { at: Date.now() });
+      rulesCompactPendingInProcess.delete(file);
+      rulesCompactConsumedInProcess.delete(file);
       rulesAdvisoryGc();
       return RULES_COMPACT_ADVISORY;
     }
-    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    writeRulesStateFile(file, { at: Date.now() });
+    rulesAdvisedInProcess.add(file);
+    rulesCompactConsumedInProcess.delete(file);
+    const rearmed = rulesCompactPendingInProcess.delete(file);
     rulesAdvisoryGc();
-    return rulesCompactPendingInProcess.delete(file) ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
+    return rearmed ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
   } catch {
-    if (rulesCompactPendingInProcess.delete(file)) {
+    if (pendingCompact) {
+      rulesCompactPendingInProcess.delete(file);
+      rulesCompactConsumedInProcess.add(file);
       rulesAdvisedInProcess.add(file);
       return RULES_COMPACT_ADVISORY;
     }
diff --git a/.bkit/stats.md b/.bkit/stats.md
index 648a080db..4d439f157 100644
--- a/.bkit/stats.md
+++ b/.bkit/stats.md
@@ -13,7 +13,7 @@

<!-- prettier-ignore -->
 | Kind | Workflow rows | Direct-chat rows |
 | --- | --- | --- |
 | compliance | 353 | 0 |
-| deferral | 262 | 267 |
+| deferral | 263 | 267 |
 | counter | 181 | 0 |
 | outcome | 176 | 0 |
 | friction | 13 | 0 |
@@ -21,7 +21,7 @@
 <!-- prettier-ignore -->
 | Workflow | Rows |
 | --- | --- |
-| build | 525 |
+| build | 526 |
 | plan | 287 |
 | utility | 267 |
 | design | 88 |
@@ -151,7 +151,7 @@ Deferrals adjudicated unjustified, by the writer that deferred.
 | utility (orchestrator) | unknown | 180 | 3 | 1.7% | hard-blocked=6 low-severity=112 needs-decision=14 own-cycle=13 scope-declared=32 unjustified=3 |
 | unattributed | claude-opus-5 | 2 | 1 | 50.0% | own-cycle=1 unjustified=1 |
 | bkit-utility-update-deferrals | claude-opus-5-5 | 42 | 1 | 2.4% | hard-blocked=3 low-severity=16 needs-decision=7 own-cycle=8 scope-declared=7 unjustified=1 |
-| build (orchestrator) | unknown | 163 | 0 | 0.0% | low-severity=162 needs-decision=1 |
+| build (orchestrator) | unknown | 164 | 0 | 0.0% | low-severity=163 needs-decision=1 |
 | bkit-plan-generate | claude-opus-5-5 | 26 | 0 | 0.0% | needs-decision=1 own-cycle=2 scope-declared=23 |
 | bkit-plan-update | claude-opus-5-5 | 14 | 0 | 0.0% | needs-decision=2 scope-declared=12 |
 | bkit-plan-update | gemini-4-carbon | 13 | 0 | 0.0% | own-cycle=7 scope-declared=6 |
diff --git a/.bkit/version b/.bkit/version
index d692adac3..1ed06b418 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -248,8 +248,8 @@
     ".opencode/agents/bkit-build-plan-convert.md": "267bfcdff7ab537aab2416b3e91561b7ddbc0da693d5c55c4f4674edb36c731c",
     ".codex/agents/bkit-build-plan-convert.toml": "0ad0149072142072119b1f52945d38171e55915e4b546aa58e742e0197404764",
     ".bkit/authoring.md": "d20bac27ca1b9e14d1f08f29f376f1c8f08a0b8c8e9670c06d5ea86ebfd77829",
-    ".codex/hooks/bkit-rules.cjs": "30c08fc70a62a8ed897c3d61b891aad0116a7318cc6f1d045ea79d0e90811acc",
-    ".opencode/plugin/bkit-rules.js": "82927b93ccb93a697b135cd5bc181f33dec84a8745c08b8999a580eded51dee1",
+    ".codex/hooks/bkit-rules.cjs": "ae9391b1a3564bcd5354cd18def04fa314c2f5166559276177d70ddda48264b1",
+    ".opencode/plugin/bkit-rules.js": "7210dcc4ffb2cd0b3f219ecb7a82bf166970de364025ee3d39739a5b54db0bd3",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
     ".bkit/cli.md": "ba09404cbfe0af467c1965fd6b52dcf058357e1bcfb5f6839852fe3f08aec85a",
     ".claude/agents/bkit-build-plan-tests.md": "5b38b3b61416499594b27d163c2b2b3e67304642907c1608bcc63b7191b4ea00",
diff --git a/.codex/hooks/bkit-rules.cjs b/.codex/hooks/bkit-rules.cjs
index ab8b16945..e00da97d6 100644
--- a/.codex/hooks/bkit-rules.cjs
+++ b/.codex/hooks/bkit-rules.cjs
@@ -68,6 +68,9 @@ const rulesAdvisedInProcess = new Set();
 /** Sessions with a re-armed post-compaction nudge when the temp dir cannot be written. */
 const rulesCompactPendingInProcess = new Set();
 
+/** Unwritable on-disk `"compactPending":true` files already spent in this process. */
+const rulesCompactConsumedInProcess = new Set();
+
 /** One state file per session id; a payload with no id falls back to one shared bucket. */
 function rulesAdvisoryFile(sessionId) {
   const safe =
@@ -75,15 +78,75 @@ function rulesAdvisoryFile(sessionId) {
   return path.join(rulesAdvisoryStateDir(), `${safe || "no-session"}.json`);
 }
 
-/** Opportunistic TTL: drops state files older than 24h. */
-function rulesAdvisoryGc() {
+function isTrustedRulesStateDir(st) {
+  if (!st || !st.isDirectory() || st.isSymbolicLink()) return false;
+  if (typeof process.getuid === "function" && st.uid !== process.getuid()) return false;
+  return (st.mode & 0o022) === 0;
+}
+
+function ensureTrustedRulesStateDir() {
   const dir = rulesAdvisoryStateDir();
-  if (!fs.existsSync(dir)) return;
-  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
-  for (const name of fs.readdirSync(dir)) {
-    const file = path.join(dir, name);
-    const stat = fs.statSync(file, { throwIfNoEntry: false });
-    if (stat && stat.mtimeMs < cutoff) fs.rmSync(file, { force: true });
+  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
+  if (!isTrustedRulesStateDir(fs.lstatSync(dir, { throwIfNoEntry: false }))) {
+    throw new Error("Untrusted rules advisory state dir");
+  }
+  return dir;
+}
+
+function readRulesStateFile(file) {
+  const dirStat = fs.lstatSync(rulesAdvisoryStateDir(), { throwIfNoEntry: false });
+  if (!dirStat) return null;
+  if (!isTrustedRulesStateDir(dirStat)) throw new Error("Untrusted rules advisory state dir");
+  const flags =
+    fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0) | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return null;
+    throw err;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) throw new Error("Non-regular rules advisory state file");
+    const buf = Buffer.allocUnsafe(4096);
+    const bytes = fs.readSync(fd, buf, 0, 4096, 0);
+    return buf.toString("utf-8", 0, bytes);
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
+function writeRulesStateFile(file, payload) {
+  ensureTrustedRulesStateDir();
+  const flags =
+    fs.constants.O_WRONLY |
+    fs.constants.O_CREAT |
+    fs.constants.O_TRUNC |
+    (fs.constants.O_NOFOLLOW || 0);
+  const fd = fs.openSync(file, flags, 0o600);
+  try {
+    if (!fs.fstatSync(fd).isFile()) throw new Error("Non-regular rules advisory state file");
+    fs.writeSync(fd, Buffer.from(JSON.stringify(payload), "utf-8"));
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
+/** Opportunistic TTL: drops regular state files older than 24h inside a trusted state dir. */
+function rulesAdvisoryGc() {
+  try {
+    const dir = rulesAdvisoryStateDir();
+    if (!isTrustedRulesStateDir(fs.lstatSync(dir, { throwIfNoEntry: false }))) return;
+    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
+    for (const name of fs.readdirSync(dir)) {
+      const file = path.join(dir, name);
+      const stat = fs.lstatSync(file, { throwIfNoEntry: false });
+      if (stat && stat.isFile() && !stat.isSymbolicLink() && stat.mtimeMs < cutoff) {
+        fs.unlinkSync(file);
+      }
+    }
+  } catch {
+    // Opportunistic GC never blocks or throws.
   }
 }
 
@@ -94,10 +157,11 @@ function rulesAdvisoryGc() {
 function rulesCompactAdvice(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
   rulesCompactPendingInProcess.delete(file);
+  rulesCompactConsumedInProcess.add(file);
   rulesAdvisedInProcess.add(file);
   try {
-    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    writeRulesStateFile(file, { at: Date.now() });
+    rulesCompactConsumedInProcess.delete(file);
     rulesAdvisoryGc();
   } catch {
     rulesAdvisedInProcess.add(file);
@@ -113,9 +177,9 @@ function rulesCompactAdvice(sessionId) {
 function rearmRulesCompactAdvice(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
   rulesAdvisedInProcess.add(file);
+  rulesCompactConsumedInProcess.delete(file);
   try {
-    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify({ at: Date.now(), compactPending: true }), "utf-8");
+    writeRulesStateFile(file, { at: Date.now(), compactPending: true });
     rulesCompactPendingInProcess.delete(file);
     rulesAdvisoryGc();
   } catch {
@@ -131,22 +195,31 @@ function rearmRulesCompactAdvice(sessionId) {
  */
 function rulesReadAdviceOnce(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
+  let pendingCompact = rulesCompactPendingInProcess.has(file);
   try {
-    if (fs.existsSync(file)) {
-      const pending =
-        rulesCompactPendingInProcess.delete(file) ||
-        fs.readFileSync(file, "utf-8").includes('"compactPending":true');
-      if (!pending) return null;
-      fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    const raw = readRulesStateFile(file);
+    if (raw !== null) {
+      rulesAdvisedInProcess.add(file);
+      const onDiskPending =
+        !rulesCompactConsumedInProcess.has(file) && raw.includes('"compactPending":true');
+      pendingCompact = pendingCompact || onDiskPending;
+      if (!pendingCompact) return null;
+      writeRulesStateFile(file, { at: Date.now() });
+      rulesCompactPendingInProcess.delete(file);
+      rulesCompactConsumedInProcess.delete(file);
       rulesAdvisoryGc();
       return RULES_COMPACT_ADVISORY;
     }
-    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    writeRulesStateFile(file, { at: Date.now() });
+    rulesAdvisedInProcess.add(file);
+    rulesCompactConsumedInProcess.delete(file);
+    const rearmed = rulesCompactPendingInProcess.delete(file);
     rulesAdvisoryGc();
-    return rulesCompactPendingInProcess.delete(file) ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
+    return rearmed ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
   } catch {
-    if (rulesCompactPendingInProcess.delete(file)) {
+    if (pendingCompact) {
+      rulesCompactPendingInProcess.delete(file);
+      rulesCompactConsumedInProcess.add(file);
       rulesAdvisedInProcess.add(file);
       return RULES_COMPACT_ADVISORY;
     }
diff --git a/.opencode/plugin/bkit-rules.js b/.opencode/plugin/bkit-rules.js
index 7f70899a8..a68c20ea0 100644
--- a/.opencode/plugin/bkit-rules.js
+++ b/.opencode/plugin/bkit-rules.js
@@ -61,6 +61,9 @@ const rulesAdvisedInProcess = new Set();
 /** Sessions with a re-armed post-compaction nudge when the temp dir cannot be written. */
 const rulesCompactPendingInProcess = new Set();
 
+/** Unwritable on-disk `"compactPending":true` files already spent in this process. */
+const rulesCompactConsumedInProcess = new Set();
+
 /** One state file per session id; a payload with no id falls back to one shared bucket. */
 function rulesAdvisoryFile(sessionId) {
   const safe =
@@ -68,15 +71,75 @@ function rulesAdvisoryFile(sessionId) {
   return path.join(rulesAdvisoryStateDir(), `${safe || "no-session"}.json`);
 }
 
-/** Opportunistic TTL: drops state files older than 24h. */
-function rulesAdvisoryGc() {
+function isTrustedRulesStateDir(st) {
+  if (!st || !st.isDirectory() || st.isSymbolicLink()) return false;
+  if (typeof process.getuid === "function" && st.uid !== process.getuid()) return false;
+  return (st.mode & 0o022) === 0;
+}
+
+function ensureTrustedRulesStateDir() {
   const dir = rulesAdvisoryStateDir();
-  if (!fs.existsSync(dir)) return;
-  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
-  for (const name of fs.readdirSync(dir)) {
-    const file = path.join(dir, name);
-    const stat = fs.statSync(file, { throwIfNoEntry: false });
-    if (stat && stat.mtimeMs < cutoff) fs.rmSync(file, { force: true });
+  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
+  if (!isTrustedRulesStateDir(fs.lstatSync(dir, { throwIfNoEntry: false }))) {
+    throw new Error("Untrusted rules advisory state dir");
+  }
+  return dir;
+}
+
+function readRulesStateFile(file) {
+  const dirStat = fs.lstatSync(rulesAdvisoryStateDir(), { throwIfNoEntry: false });
+  if (!dirStat) return null;
+  if (!isTrustedRulesStateDir(dirStat)) throw new Error("Untrusted rules advisory state dir");
+  const flags =
+    fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0) | (fs.constants.O_NONBLOCK || 0);
+  let fd;
+  try {
+    fd = fs.openSync(file, flags);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return null;
+    throw err;
+  }
+  try {
+    if (!fs.fstatSync(fd).isFile()) throw new Error("Non-regular rules advisory state file");
+    const buf = Buffer.allocUnsafe(4096);
+    const bytes = fs.readSync(fd, buf, 0, 4096, 0);
+    return buf.toString("utf-8", 0, bytes);
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
+function writeRulesStateFile(file, payload) {
+  ensureTrustedRulesStateDir();
+  const flags =
+    fs.constants.O_WRONLY |
+    fs.constants.O_CREAT |
+    fs.constants.O_TRUNC |
+    (fs.constants.O_NOFOLLOW || 0);
+  const fd = fs.openSync(file, flags, 0o600);
+  try {
+    if (!fs.fstatSync(fd).isFile()) throw new Error("Non-regular rules advisory state file");
+    fs.writeSync(fd, Buffer.from(JSON.stringify(payload), "utf-8"));
+  } finally {
+    fs.closeSync(fd);
+  }
+}
+
+/** Opportunistic TTL: drops regular state files older than 24h inside a trusted state dir. */
+function rulesAdvisoryGc() {
+  try {
+    const dir = rulesAdvisoryStateDir();
+    if (!isTrustedRulesStateDir(fs.lstatSync(dir, { throwIfNoEntry: false }))) return;
+    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
+    for (const name of fs.readdirSync(dir)) {
+      const file = path.join(dir, name);
+      const stat = fs.lstatSync(file, { throwIfNoEntry: false });
+      if (stat && stat.isFile() && !stat.isSymbolicLink() && stat.mtimeMs < cutoff) {
+        fs.unlinkSync(file);
+      }
+    }
+  } catch {
+    // Opportunistic GC never blocks or throws.
   }
 }
 
@@ -87,10 +150,11 @@ function rulesAdvisoryGc() {
 function rulesCompactAdvice(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
   rulesCompactPendingInProcess.delete(file);
+  rulesCompactConsumedInProcess.add(file);
   rulesAdvisedInProcess.add(file);
   try {
-    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    writeRulesStateFile(file, { at: Date.now() });
+    rulesCompactConsumedInProcess.delete(file);
     rulesAdvisoryGc();
   } catch {
     rulesAdvisedInProcess.add(file);
@@ -106,9 +170,9 @@ function rulesCompactAdvice(sessionId) {
 function rearmRulesCompactAdvice(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
   rulesAdvisedInProcess.add(file);
+  rulesCompactConsumedInProcess.delete(file);
   try {
-    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify({ at: Date.now(), compactPending: true }), "utf-8");
+    writeRulesStateFile(file, { at: Date.now(), compactPending: true });
     rulesCompactPendingInProcess.delete(file);
     rulesAdvisoryGc();
   } catch {
@@ -124,22 +188,31 @@ function rearmRulesCompactAdvice(sessionId) {
  */
 function rulesReadAdviceOnce(sessionId) {
   const file = rulesAdvisoryFile(sessionId);
+  let pendingCompact = rulesCompactPendingInProcess.has(file);
   try {
-    if (fs.existsSync(file)) {
-      const pending =
-        rulesCompactPendingInProcess.delete(file) ||
-        fs.readFileSync(file, "utf-8").includes('"compactPending":true');
-      if (!pending) return null;
-      fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    const raw = readRulesStateFile(file);
+    if (raw !== null) {
+      rulesAdvisedInProcess.add(file);
+      const onDiskPending =
+        !rulesCompactConsumedInProcess.has(file) && raw.includes('"compactPending":true');
+      pendingCompact = pendingCompact || onDiskPending;
+      if (!pendingCompact) return null;
+      writeRulesStateFile(file, { at: Date.now() });
+      rulesCompactPendingInProcess.delete(file);
+      rulesCompactConsumedInProcess.delete(file);
       rulesAdvisoryGc();
       return RULES_COMPACT_ADVISORY;
     }
-    fs.mkdirSync(rulesAdvisoryStateDir(), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify({ at: Date.now() }), "utf-8");
+    writeRulesStateFile(file, { at: Date.now() });
+    rulesAdvisedInProcess.add(file);
+    rulesCompactConsumedInProcess.delete(file);
+    const rearmed = rulesCompactPendingInProcess.delete(file);
     rulesAdvisoryGc();
-    return rulesCompactPendingInProcess.delete(file) ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
+    return rearmed ? RULES_COMPACT_ADVISORY : RULES_READ_ADVISORY;
   } catch {
-    if (rulesCompactPendingInProcess.delete(file)) {
+    if (pendingCompact) {
+      rulesCompactPendingInProcess.delete(file);
+      rulesCompactConsumedInProcess.add(file);
       rulesAdvisedInProcess.add(file);
       return RULES_COMPACT_ADVISORY;
     }
@@ -176,8 +249,9 @@ async function bkitRulesAfterV1(hookInput, output) {
 }
 
 /** OpenCode 1.x event hook: re-arm the post-compaction advisory when a session compacts. */
-async function bkitRulesEventV1({ event } = {}) {
+async function bkitRulesEventV1(input) {
   try {
+    const event = input?.event;
     if (event?.type === "session.compacted") {
       rearmRulesCompactAdvice(event.properties?.sessionID ?? event.sessionID);
     }
@@ -205,14 +279,18 @@ const bkitRulesPlugin = {
   id: "bkit-rules",
   async setup(ctx) {
     await ctx.tool.hook("execute.after", bkitRulesAfterV2);
-    if (typeof ctx?.event?.subscribe === "function") {
-      await ctx.event.subscribe("session.compaction.ended", (ev) => {
-        try {
-          rearmRulesCompactAdvice(ev?.sessionID ?? ev?.properties?.sessionID);
-        } catch {
-          // fail-open: never let an advisory error reach the host
-        }
-      });
+    try {
+      if (typeof ctx?.event?.subscribe === "function") {
+        await ctx.event.subscribe("session.compaction.ended", (ev) => {
+          try {
+            rearmRulesCompactAdvice(ev?.sessionID ?? ev?.properties?.sessionID);
+          } catch {
+            // fail-open: never let an advisory error reach the host
+          }
+        });
+      }
+    } catch {
+      // fail-open: keep execute.after registered if event subscription fails
     }
   },
   async server() {
diff --git a/DETAILS.md b/DETAILS.md
index bb676bc96..97e5b8910 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,14 +347,14 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2161 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2167 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>250 symbols · 6 files"]
-    n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>252 symbols · 6 files"]
+    n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
   end
-  nscripts_harvest["scripts/harvest<br/>212 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|519| n_bkit_core_engine_ledgers
+  nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
+  n_bkit_core_engine_commands -->|520| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|226| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
diff --git a/dist/commands/analysis.js b/dist/commands/analysis.js
index dbf820059..e8b5b2e3f 100644
--- a/dist/commands/analysis.js
+++ b/dist/commands/analysis.js
@@ -273,25 +273,49 @@ export function computeDeferralDiscipline(rows) {
         b.total - a.total ||
         a.writer.localeCompare(b.writer));
 }
+function isObjectRecord(value) {
+    return value !== null && typeof value === "object";
+}
+function measuredCompactionPair(scope) {
+    if (!scope)
+        return null;
+    const { compactions: c, compactionRulesRereads: r } = scope;
+    if (typeof c === "number" &&
+        Number.isInteger(c) &&
+        c >= 0 &&
+        typeof r === "number" &&
+        Number.isInteger(r) &&
+        r >= 0 &&
+        r <= c) {
+        return [c, r];
+    }
+    return null;
+}
 /** Sum post-compaction `.agents/rules.md` re-reads across outcome and optional chat rows. */
 export function computeCompactionRereads(outcomeRows, chatRows = []) {
     let compactions = 0;
     let rereads = 0;
     for (const r of outcomeRows) {
-        compactions += r.compactions ?? r.context?.compactions ?? 0;
-        rereads += r.compactionRulesRereads ?? r.context?.compactionRulesRereads ?? 0;
+        const scope = r.compactions !== undefined || r.compactionRulesRereads !== undefined ? r : r.context;
+        const pair = measuredCompactionPair(scope);
+        if (pair) {
+            compactions += pair[0];
+            rereads += pair[1];
+        }
     }
     for (const c of chatRows) {
-        const usage = c.usage;
-        if (usage !== null && typeof usage === "object") {
-            const total = usage["total"];
-            if (total !== null && typeof total === "object") {
-                const t = total;
-                if (typeof t["compactions"] === "number")
-                    compactions += t["compactions"];
-                if (typeof t["compactionRulesRereads"] === "number")
-                    rereads += t["compactionRulesRereads"];
-            }
+        if (!isObjectRecord(c.usage))
+            continue;
+        const total = c.usage["total"];
+        if (!isObjectRecord(total))
+            continue;
+        const pair = measuredCompactionPair({
+            compactions: total["compactions"],
+            compactionRulesRereads: total["compactionRulesRereads"],
+        });
+        if (pair) {
+            compactions += pair[0];
+            rereads += pair[1];
         }
     }
     return {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index f4f849243..4edd0b9b5 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,14 +126,14 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2161 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2167 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>250 symbols · 6 files"]
-    n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>252 symbols · 6 files"]
+    n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
   end
-  nscripts_harvest["scripts/harvest<br/>212 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|519| n_bkit_core_engine_ledgers
+  nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
+  n_bkit_core_engine_commands -->|520| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|226| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
@@ -229,11 +229,11 @@ flowchart LR
     n_bkit_core_engine_shared_package_roots[".bkit/core/engine/shared/package-roots<br/>16 symbols · 1 files"]
   end
   subgraph gncustom_telemetry["Telemetry"]
-    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>36 symbols · 1 files"]
+    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>42 symbols · 1 files"]
     n_bkit_core_engine_commands_comply[".bkit/core/engine/commands/comply<br/>20 symbols · 1 files"]
     n_bkit_core_engine_commands_stats[".bkit/core/engine/commands/stats<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_placeholders[".bkit/core/engine/install/placeholders<br/>6 symbols · 1 files"]
-    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>125 symbols · 1 files"]
+    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>127 symbols · 1 files"]
   end
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     subgraph gn_bkit_core_engine_checks[".bkit/core/engine/checks"]
@@ -342,7 +342,7 @@ flowchart LR
       n_bkit_core_engine_tools_instructions_sources["instructions-sources<br/>50 symbols · 1 files"]
     end
   end
-  nscripts_harvest["scripts/harvest<br/>212 symbols · 2 files"]
+  nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
   n_bkit_core_engine_commands_workflow_branches -->|128| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|81| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|76| n_bkit_core_engine_commands_lib
@@ -442,6 +442,7 @@ flowchart LR
   n_bkit_core_engine_install_modules_index -->|13| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_render_hosts -->|13| n_bkit_core_engine_render_models
   n_bkit_core_engine_checks_tips_detect -->|12| n_bkit_core_engine_shared_json
+  n_bkit_core_engine_commands_analysis -->|12| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_install_upgrade -->|12| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
@@ -449,7 +450,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_land
-  n_bkit_core_engine_commands_analysis -->|11| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_install_uninstall -->|11| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_decisions -->|11| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|11| n_bkit_core_engine_ledgers_status
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 2a57f879a..6ad147702 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -538,3 +538,4 @@
 {"schema":3,"ts":1796137911197,"firstTs":1796137911197,"updates":1,"kind":"deferral","key":"1104-ship-conflict-failure-challenge-low-bkit-core-engine-commands-workflow-branches-ts-2711","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1104-ship-conflict-failure"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Empty `--sentinel=\"\"` on `bkit branches sync` (`--merge` or `--reconcile-feature`) resolves to `ctx.cwd` and crashes with an unhandled `EISDIR` error from `fs.rmSync`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:2711: Empty `--sentinel=\"\"` on `bkit branches sync` (`--merge` or `--reconcile-feature`) resolves to `ctx.cwd` and crashes with an unhandled `EISDIR` error from `fs.rmSync`. Done when: `syncVerb` rejects `--sentinel=\"\"` (empty string) with `CommandError(EXIT.USAGE, ...)` before touching the filesystem, `dist/commands/workflow/branches.js` is rebuilt, and `branches.test.ts` passes","source":".bkit/core/engine/commands/workflow/branches.ts:2711","status":"OPEN"}
 {"schema":3,"ts":1796168400504,"firstTs":1796168400504,"updates":1,"kind":"deferral","key":"1104-ship-conflict-failure-challenge-low-bkit-core-engine-commands-workflow-branches-ts-2507","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1104-ship-conflict-failure"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`resolveSentinelPath` accepts `--sentinel` paths targeting `.git` or files under `.git/`, letting `bkit branches sync` (`--merge` or `--reconcile-feature`) delete or truncate `.git/config`, `.git/hooks/*`, `.git/HEAD`, or a linked worktree's `.git` file","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:2507: `resolveSentinelPath` accepts `--sentinel` paths targeting `.git` or files under `.git/`, letting `bkit branches sync` (`--merge` or `--reconcile-feature`) delete or truncate `.git/config`, `.git/hooks/*`, `.git/HEAD`, or a linked worktree's `.git` file. Done when: Both `resolveSentinelPath` (`branches.ts:2484-2521`) and `sentinelSafeParent` (`branches.ts:2471-2482`) reject any `--sentinel` path containing a `.git` path segment (case-insensitively, blocking both `.git/**` in a standard checkout and `.git` as a regular file in a linked worktree, aligning with `docs/security.md` § Trust boundaries / § Input validation and § Secrets / § Supply-Chain pre-push hook integrity) with `CommandError(EXIT.USAGE, ...)` before `clearSentinel` or `writeSentinel` touches disk, `dist/commands/workflow/branches.js` is rebuilt, and `branches.test.ts` passes","source":".bkit/core/engine/commands/workflow/branches.ts:2507","status":"OPEN"}
 {"schema":3,"ts":1796176169401,"firstTs":1796137911197,"updates":2,"kind":"deferral","key":"1104-ship-conflict-failure-challenge-low-bkit-core-engine-commands-workflow-branches-ts-2711","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1104-ship-conflict-failure","1104"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Empty `--sentinel=\"\"` on `bkit branches sync` is now rejected with exit 2 and tested (Task 7)","description":"Fixed in Task 7 (.bkit/core/engine/commands/workflow/branches.ts:2487-2489) and covered for both --merge and --reconcile-feature in branches.test.ts:4174.","source":".bkit/core/engine/commands/workflow/branches.ts:2711","status":"CLOSED"}
+{"schema":3,"ts":1796190537138,"firstTs":1796190537138,"updates":1,"kind":"deferral","key":"947-compaction-agents-skip-challenge-low-bkit-core-engine-render-trackers-ts-213","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["947-compaction-agents-skip"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`renderedWorkflowHeader` mis-slices workflows starting with `## ` at line 1, empty YAML frontmatter before a `---` rule, or CRLF `## ` boundaries","description":"LOW build challenge finding at .bkit/core/engine/render/trackers.ts:213: `renderedWorkflowHeader` mis-slices workflows starting with `## ` at line 1, empty YAML frontmatter before a `---` rule, or CRLF `## ` boundaries. Done when: `renderedWorkflowHeader` returns `\"\"` when the post-frontmatter body starts with `## `, handles empty `---\\n---\\n` frontmatter without consuming content up to a later horizontal rule `---`, strips `\\r` before `\\r\\n## ` boundaries cleanly, and `dist/` is rebuilt.","source":".bkit/core/engine/render/trackers.ts:213","status":"OPEN"}
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index 8383e6c78..1ecd49ae5 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -429,7 +429,45 @@ export function bashClass(cmd) {
 /** A plan file: `docs/plans/<YYYYMM>/<fid>-plan.md` or an old split plan's `-plan-<n>.md`; never a run log. */
 export const PLAN_FILE = /(?:^|\/)docs\/plans\/\d{6}\/[^/\s"']+-plan(?:-\d+)?\.md$/;
 const PLAN_IN_SHELL = /(?:^|[\s"'=/])docs\/plans\/\d{6}\/[^/\s"']+-plan(?:-\d+)?\.md(?=$|[\s"';|&)])/;
-const RULES_MD_REF = /(?:^|[\\/\s"'=])\.agents[\\/]rules\.md(?=$|[\s"';|&)])/;
+const RULES_MD_REF = /(?:^|[\\/\s"'=<])\.agents[\\/]rules\.md(?=$|[\s"';|&>)])/;
+const RULES_INPUT_REDIR =
+  /(?<!<)<(?!<)\s*["']?(?:[^\s"';|&]*[\\/])?\.agents[\\/]rules\.md(?=$|[\s"';|&)])/;
+const SHELL_READ_VERBS = new Set(["cat", "head", "tail", "nl", "awk", "less", "more"]);
+
+function isSedRead(tokens, argStart) {
+  for (let i = argStart; i < tokens.length; i++) {
+    const tok = tokens[i];
+    if (tok === "--") return true;
+    if (!tok.startsWith("-") || tok === "-") continue;
+    if (tok.startsWith("--in-place") || /^-[Enru]*i/.test(tok)) return false;
+    if (tok === "-e" || tok === "-f") i++;
+  }
+  return true;
+}
+
+function shellSegmentReadsRulesMd(part) {
+  if (!RULES_MD_REF.test(part)) return false;
+  if (RULES_INPUT_REDIR.test(part)) return true;
+  const withoutOutRedir = part.replace(
+    />>?\s*["']?(?:[^\s"';|&]*[\\/])?\.agents[\\/]rules\.md(?=$|[\s"';|&)])/g,
+    "",
+  );
+  if (!RULES_MD_REF.test(withoutOutRedir)) return false;
+  const tokens = withoutOutRedir.trim().split(/\s+/);
+  let idx = 0;
+  while (idx < tokens.length && /^[A-Za-z_]\w*=/.test(tokens[idx])) idx++;
+  if (tokens[idx] === "command") idx++;
+  const verb = (tokens[idx] ?? "").replace(/^.*\//, "");
+  if (SHELL_READ_VERBS.has(verb)) return true;
+  return verb === "sed" && isSedRead(tokens, idx + 1);
+}
+
+function shellReadsRulesMd(cmd) {
+  for (const part of cmd.split(/&&|\|\||[;|\n]/)) {
+    if (shellSegmentReadsRulesMd(part)) return true;
+  }
+  return false;
+}
 
 /**
  * Plan-file reads in one shell command, one entry per command part that reads a plan: `full`
@@ -606,7 +644,7 @@ export class Tally {
     if (
       this.pendingCompactionRulesReread &&
       ((typeof readPath === "string" && RULES_MD_REF.test(readPath)) ||
-        (typeof shell === "string" && RULES_MD_REF.test(shell)))
+        (typeof shell === "string" && shellReadsRulesMd(shell)))
     ) {
       this.compactionRulesRereads++;
       this.pendingCompactionRulesReread = false;
diff --git a/scripts/harvest/bkit-harvest.test.mjs b/scripts/harvest/bkit-harvest.test.mjs
index 06ae4ddaf..2ea41585b 100644
--- a/scripts/harvest/bkit-harvest.test.mjs
+++ b/scripts/harvest/bkit-harvest.test.mjs
@@ -3459,5 +3459,35 @@ await test("counts post-compaction .agents/rules.md re-reads beside compactions"
   assert.match(badCheck.reason, /usage\.total\.compactionRulesRereads/);
 });
 
+await test("ignores non-read shell commands mentioning .agents/rules.md after compaction", () => {
+  const tally = new Tally();
+  tally.at(T0);
+  tally.turn("m1", {
+    model: "claude-opus-5-5",
+    effort: "high",
+    usage: { input: 100, cacheWrite: 0, cacheRead: 0, output: 20 },
+    at: T0,
+  });
+
+  tally.compaction();
+  tally.toolUse("u1", "Bash", { shell: "git status .agents/rules.md" });
+  tally.toolUse("u2", "Bash", { shell: "git diff .agents/rules.md" });
+  tally.toolUse("u3", "Bash", { shell: "ls -la .agents/rules.md" });
+  tally.toolUse("u4", "Bash", { shell: "sed -i 's/a/b/' .agents/rules.md" });
+  tally.toolUse("u5", "Bash", { shell: 'echo ".agents/rules.md"' });
+  tally.at(T0 + 30_000);
+
+  assert.equal(tally.done().compactions, 1);
+  assert.equal(tally.done().compactionRulesRereads, 0);
+
+  tally.compaction();
+  tally.toolUse("u6", "Bash", { shell: "cat .agents/rules.md" });
+  tally.at(T0 + 60_000);
+
+  const finalCounts = tally.done();
+  assert.equal(finalCounts.compactions, 2);
+  assert.equal(finalCounts.compactionRulesRereads, 1);
+});
+
 fs.rmSync(tmp, { recursive: true, force: true });
 endRoot();
