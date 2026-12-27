diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index d357312e9..c73f7aa8c 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -441,7 +441,7 @@ function processPersists() {
 // GateGuard is off, the path is unusable, or the session was already warned about it.
 // Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
 // `isNewFile` picks the reuse checklist over the read-this-file checklist.
-function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
+function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
@@ -449,7 +449,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
     const found = editRepoRelative(filePath, cwd);
-    if (found && isHostPlanFile(found.abs, host)) return null;
+    const planSession = arguments.length >= 6 ? planSessionId : sessionId;
+    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -659,23 +660,33 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
-// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
-// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
-// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
-function isAntigravityPlanFile(abs) {
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file for this
+// conversation: `<app data dir>/brain/<sessionId>/.system_generated/swarm/plan.json`, where
+// the app data dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`. `sessionId` must
+// be a non-empty single path segment (no path separators, drive separator, `.` or `..`).
+function isAntigravityPlanFile(abs, sessionId) {
+  if (
+    typeof sessionId !== "string" ||
+    sessionId.length === 0 ||
+    sessionId === "." ||
+    sessionId === ".." ||
+    /[\\/:]/.test(sessionId)
+  ) {
+    return false;
+  }
   const dir =
     process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
-  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
-  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+  const rel = path.relative(editRealPath(path.join(dir, "brain")), abs).replace(/\\/g, "/");
+  return !editRelOutside(rel) && rel === `${sessionId}/.system_generated/swarm/plan.json`;
 }
 
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
-// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
-// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
-// as Claude.
-function isHostPlanFile(abs, host) {
-  if (host === "antigravity") return isAntigravityPlanFile(abs);
+// Claude, or the swarm `plan.json` for `sessionId` on Antigravity. No other host has a verified
+// plan path. The Claude and Cursor hooks share one edit driver that labels both "claude" unless
+// the hook's folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is
+// never treated as Claude.
+function isHostPlanFile(abs, host, sessionId) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs, sessionId);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -690,13 +701,13 @@ function isHostPlanFile(abs, host) {
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
 // outside the repository. No repository above `cwd` means no tier, and neither does the
 // host's own plan file (`isHostPlanFile`).
-function editTier(filePath, cwd, host) {
+function editTier(filePath, cwd, host, sessionId) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
-    if (isHostPlanFile(abs, host)) return null;
+    if (isHostPlanFile(abs, host, sessionId)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -723,7 +734,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd, host);
+  const found = editTier(filePath, cwd, host, sessionId);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
@@ -1480,7 +1491,7 @@ function bkitGateguard(payload) {
     // reuse checklist; the replace / edit tools always edit an existing file in place.
     const isNew =
       (p.tool_name === "write_to_file" || p.tool_name === "write_file") && !fs.existsSync(t.file);
-    const prepared = prepareAdvice(t.file, sessionId, isNew, cwd, "antigravity");
+    const prepared = prepareAdvice(t.file, sessionId, isNew, cwd, "antigravity", p.session_id);
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     blocks.push(prepared);
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index c20871942..8fc345b38 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -421,7 +421,7 @@ function processPersists() {
 // GateGuard is off, the path is unusable, or the session was already warned about it.
 // Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
 // `isNewFile` picks the reuse checklist over the read-this-file checklist.
-function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
+function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
@@ -429,7 +429,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
     const found = editRepoRelative(filePath, cwd);
-    if (found && isHostPlanFile(found.abs, host)) return null;
+    const planSession = arguments.length >= 6 ? planSessionId : sessionId;
+    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -639,23 +640,33 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
-// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
-// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
-// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
-function isAntigravityPlanFile(abs) {
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file for this
+// conversation: `<app data dir>/brain/<sessionId>/.system_generated/swarm/plan.json`, where
+// the app data dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`. `sessionId` must
+// be a non-empty single path segment (no path separators, drive separator, `.` or `..`).
+function isAntigravityPlanFile(abs, sessionId) {
+  if (
+    typeof sessionId !== "string" ||
+    sessionId.length === 0 ||
+    sessionId === "." ||
+    sessionId === ".." ||
+    /[\\/:]/.test(sessionId)
+  ) {
+    return false;
+  }
   const dir =
     process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
-  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
-  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+  const rel = path.relative(editRealPath(path.join(dir, "brain")), abs).replace(/\\/g, "/");
+  return !editRelOutside(rel) && rel === `${sessionId}/.system_generated/swarm/plan.json`;
 }
 
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
-// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
-// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
-// as Claude.
-function isHostPlanFile(abs, host) {
-  if (host === "antigravity") return isAntigravityPlanFile(abs);
+// Claude, or the swarm `plan.json` for `sessionId` on Antigravity. No other host has a verified
+// plan path. The Claude and Cursor hooks share one edit driver that labels both "claude" unless
+// the hook's folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is
+// never treated as Claude.
+function isHostPlanFile(abs, host, sessionId) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs, sessionId);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -670,13 +681,13 @@ function isHostPlanFile(abs, host) {
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
 // outside the repository. No repository above `cwd` means no tier, and neither does the
 // host's own plan file (`isHostPlanFile`).
-function editTier(filePath, cwd, host) {
+function editTier(filePath, cwd, host, sessionId) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
-    if (isHostPlanFile(abs, host)) return null;
+    if (isHostPlanFile(abs, host, sessionId)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -703,7 +714,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd, host);
+  const found = editTier(filePath, cwd, host, sessionId);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 1b8a8b0b5..69e9d7459 100644
--- a/.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -99,7 +99,7 @@ function bkitGateguard(payload) {
     // reuse checklist; the replace / edit tools always edit an existing file in place.
     const isNew =
       (p.tool_name === "write_to_file" || p.tool_name === "write_file") && !fs.existsSync(t.file);
-    const prepared = prepareAdvice(t.file, sessionId, isNew, cwd, "antigravity");
+    const prepared = prepareAdvice(t.file, sessionId, isNew, cwd, "antigravity", p.session_id);
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     blocks.push(prepared);
diff --git a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
index 289af651b..c989a35cd 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
@@ -1906,11 +1906,11 @@ it("Antigravity's swarm plan.json write is not held", async () => {
   await inEditTierRepo(async () => {
     const appData = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "gg-parity-appdata-")));
     const env = { ANTIGRAVITY_APP_DATA_DIR: appData };
-    const swarm = path.join(appData, "brain", "conv-1", ".system_generated", "swarm");
+    const session = newSession();
+    const swarm = path.join(appData, "brain", session, ".system_generated", "swarm");
     fs.mkdirSync(swarm, { recursive: true });
     const plan = path.join(swarm, "plan.json");
     fs.writeFileSync(plan, "{}\n");
-    const session = newSession();
     const own = await run("antigravity", { file: plan, session, env });
     expect(own.advisory, "antigravity swarm plan.json").not.toContain(
       "lies outside the repository",
@@ -1918,10 +1918,10 @@ it("Antigravity's swarm plan.json write is not held", async () => {
 
     // Another file under the same folder, and one under brain/ elsewhere, is still held.
     const sibling = path.join(swarm, "notes.json");
-    const elsewhere = path.join(appData, "brain", "conv-1", "other.json");
+    const elsewhere = path.join(appData, "brain", session, "other.json");
     for (const file of [sibling, elsewhere]) {
       fs.writeFileSync(file, "{}\n");
-      const held = await run("antigravity", { file, session: newSession(), env });
+      const held = await run("antigravity", { file, session, env });
       expect(held.blocked, file).toBe(true);
       expect(held.advisory, file).toContain("lies outside the repository");
     }
@@ -1944,11 +1944,12 @@ it("Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist h
   try {
     await inEditTierRepo(async () => {
       const env = { ANTIGRAVITY_APP_DATA_DIR: appData };
-      const swarm = path.join(appData, "brain", "conv-1", ".system_generated", "swarm");
+      const session = newSession();
+      const swarm = path.join(appData, "brain", session, ".system_generated", "swarm");
       fs.mkdirSync(swarm, { recursive: true });
       const plan = path.join(swarm, "plan.json");
       fs.writeFileSync(plan, "{}\n");
-      const own = await run("antigravity", { file: plan, session: newSession(), env });
+      const own = await run("antigravity", { file: plan, session, env });
       expect(own.blocked).toBe(false);
       expect(own.advisory).toBe("");
     });
@@ -1957,6 +1958,120 @@ it("Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist h
   }
 });
 
+it("Antigravity swarm plan.json is exempt when brain is a symlink", async () => {
+  const scratchRoot = path.resolve("tmp");
+  fs.mkdirSync(scratchRoot, { recursive: true });
+  const appData = fs.realpathSync(fs.mkdtempSync(path.join(scratchRoot, "gg-parity-appdata-")));
+  const realBrain = fs.realpathSync(fs.mkdtempSync(path.join(scratchRoot, "gg-parity-brain-")));
+  try {
+    fs.symlinkSync(realBrain, path.join(appData, "brain"));
+    const session = newSession();
+    const swarm = path.join(realBrain, session, ".system_generated", "swarm");
+    fs.mkdirSync(swarm, { recursive: true });
+    fs.writeFileSync(path.join(swarm, "plan.json"), "{}\n");
+    const planViaSymlink = path.join(
+      appData,
+      "brain",
+      session,
+      ".system_generated",
+      "swarm",
+      "plan.json",
+    );
+    await inEditTierRepo(async () => {
+      const env = { ANTIGRAVITY_APP_DATA_DIR: appData };
+      const own = await run("antigravity", { file: planViaSymlink, session, env });
+      expect(own.advisory).not.toContain("lies outside the repository");
+      expect(own.blocked).toBe(false);
+      expect(own.advisory).toBe("");
+    });
+  } finally {
+    fs.rmSync(appData, { recursive: true, force: true });
+    fs.rmSync(realBrain, { recursive: true, force: true });
+  }
+});
+
+it("Antigravity holds another conversation's swarm plan.json and Windows cross-drive plan.json paths", async () => {
+  const scratchRoot = path.resolve("tmp");
+  const engineSource = fs.readFileSync(
+    path.resolve(".bkit/core/hooks/gateguard-engine.js"),
+    "utf-8",
+  );
+  fs.mkdirSync(scratchRoot, { recursive: true });
+  const appData = fs.realpathSync(fs.mkdtempSync(path.join(scratchRoot, "gg-parity-appdata-")));
+  try {
+    const callerSession = newSession();
+    const otherSession = newSession();
+    const ownSwarm = path.join(appData, "brain", callerSession, ".system_generated", "swarm");
+    const otherSwarm = path.join(appData, "brain", otherSession, ".system_generated", "swarm");
+    fs.mkdirSync(ownSwarm, { recursive: true });
+    fs.mkdirSync(otherSwarm, { recursive: true });
+    const ownPlan = path.join(ownSwarm, "plan.json");
+    const otherPlan = path.join(otherSwarm, "plan.json");
+    fs.writeFileSync(ownPlan, "{}\n");
+    fs.writeFileSync(otherPlan, "{}\n");
+
+    await inEditTierRepo(async () => {
+      const env = { ANTIGRAVITY_APP_DATA_DIR: appData };
+      const other = await run("antigravity", { file: otherPlan, session: callerSession, env });
+      expect(other.blocked, "other conversation's plan.json").toBe(true);
+      expect(other.advisory, "other conversation's plan.json").toContain(
+        "lies outside the repository",
+      );
+
+      const own = await run("antigravity", { file: ownPlan, session: callerSession, env });
+      expect(own.blocked, "own conversation's plan.json").toBe(false);
+      expect(own.advisory, "own conversation's plan.json").toBe("");
+    });
+  } finally {
+    fs.rmSync(appData, { recursive: true, force: true });
+  }
+
+  const winAppData = "C:\\Users\\alice\\.gemini\\antigravity";
+  const context = vm.createContext({
+    fs: { ...fs, realpathSync: (p: string) => p },
+    os,
+    path: path.win32,
+    process: { ...process, env: { ...process.env, ANTIGRAVITY_APP_DATA_DIR: winAppData } },
+    Buffer,
+  });
+  const { isAntigravityPlanFile } = vm.runInContext(
+    `(function () {\n${engineSource}\nreturn { isAntigravityPlanFile };\n})()`,
+    context,
+  ) as { isAntigravityPlanFile: (abs: string, sessionId?: string) => boolean };
+
+  expect(
+    isAntigravityPlanFile("D:\\.system_generated\\swarm\\plan.json", "conv-1"),
+    "cross-drive plan.json with ordinary session",
+  ).toBe(false);
+  expect(
+    isAntigravityPlanFile("D:\\.system_generated\\swarm\\plan.json", "D:"),
+    "cross-drive plan.json with drive-letter session",
+  ).toBe(false);
+  expect(
+    isAntigravityPlanFile(
+      `${winAppData}\\brain\\conv-1\\.system_generated\\swarm\\plan.json`,
+      "conv-1",
+    ),
+    "own conversation Windows plan.json",
+  ).toBe(true);
+  expect(
+    isAntigravityPlanFile(
+      `${winAppData}\\brain\\conv-2\\.system_generated\\swarm\\plan.json`,
+      "conv-1",
+    ),
+    "other conversation Windows plan.json",
+  ).toBe(false);
+  for (const bad of ["", ".", "..", "a/b", "a\\b", "C:"]) {
+    expect(
+      isAntigravityPlanFile(
+        `${winAppData}\\brain\\${bad}\\.system_generated\\swarm\\plan.json`,
+        bad,
+      ),
+      `invalid session id ${JSON.stringify(bad)}`,
+    ).toBe(false);
+  }
+});
+
 it("a Codex subagent gets its own first-edit checklist", async () => {
   // Codex reports the parent's session_id inside a subagent, plus its own `agent_id`
   // (openai/codex codex-rs/hooks/schema/generated/pre-tool-use.command.input.schema.json).
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index 8867fa273..1754e813f 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -279,7 +279,7 @@ function processPersists() {
 // GateGuard is off, the path is unusable, or the session was already warned about it.
 // Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
 // `isNewFile` picks the reuse checklist over the read-this-file checklist.
-function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
+function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
@@ -287,7 +287,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
     const found = editRepoRelative(filePath, cwd);
-    if (found && isHostPlanFile(found.abs, host)) return null;
+    const planSession = arguments.length >= 6 ? planSessionId : sessionId;
+    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -497,23 +498,33 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
-// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
-// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
-// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
-function isAntigravityPlanFile(abs) {
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file for this
+// conversation: `<app data dir>/brain/<sessionId>/.system_generated/swarm/plan.json`, where
+// the app data dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`. `sessionId` must
+// be a non-empty single path segment (no path separators, drive separator, `.` or `..`).
+function isAntigravityPlanFile(abs, sessionId) {
+  if (
+    typeof sessionId !== "string" ||
+    sessionId.length === 0 ||
+    sessionId === "." ||
+    sessionId === ".." ||
+    /[\\/:]/.test(sessionId)
+  ) {
+    return false;
+  }
   const dir =
     process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
-  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
-  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+  const rel = path.relative(editRealPath(path.join(dir, "brain")), abs).replace(/\\/g, "/");
+  return !editRelOutside(rel) && rel === `${sessionId}/.system_generated/swarm/plan.json`;
 }
 
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
-// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
-// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
-// as Claude.
-function isHostPlanFile(abs, host) {
-  if (host === "antigravity") return isAntigravityPlanFile(abs);
+// Claude, or the swarm `plan.json` for `sessionId` on Antigravity. No other host has a verified
+// plan path. The Claude and Cursor hooks share one edit driver that labels both "claude" unless
+// the hook's folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is
+// never treated as Claude.
+function isHostPlanFile(abs, host, sessionId) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs, sessionId);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -528,13 +539,13 @@ function isHostPlanFile(abs, host) {
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
 // outside the repository. No repository above `cwd` means no tier, and neither does the
 // host's own plan file (`isHostPlanFile`).
-function editTier(filePath, cwd, host) {
+function editTier(filePath, cwd, host, sessionId) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
-    if (isHostPlanFile(abs, host)) return null;
+    if (isHostPlanFile(abs, host, sessionId)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -561,7 +572,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd, host);
+  const found = editTier(filePath, cwd, host, sessionId);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 790ac4682..5212c4c9f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -415,3 +415,6 @@
 {"schema":3,"ts":1798340859272,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":30,"lastConfirmed":1798340859272}
 {"schema":3,"ts":1798342167726,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":36,"lastConfirmed":1798342167726}
 {"schema":3,"ts":1798345238190,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":31,"lastConfirmed":1798345238190}
+{"schema":3,"ts":1798355068260,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":32,"lastConfirmed":1798355068260}
+{"schema":3,"ts":1798355068664,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/install/project-docs.test.ts` \"keeps conflicting boundaries and anchor collisions for owner resolution\", `.bkit/core/engine/install/project-docs.test.ts` \"area migration dry run and completed rerun write nothing\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"77dc390db816f8539a6fbfd028801057b45d2491"},"recurrenceCount":14,"lastConfirmed":1798355068664}
+{"schema":3,"ts":1798355306279,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":33,"lastConfirmed":1798355306279}
diff --git a/.bkit/version b/.bkit/version
index 2379e3df4..ef6cd9e53 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -214,15 +214,15 @@
     ".bkit/workflows.md": "570eadb9c1298117f3bcb6c69a119333dce05c82f759491185afd87aed7bbcc8",
     ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
-    ".claude/hooks/bkit-gateguard.cjs": "07defeaa21aa77f21e11f4901f96ca4c11ca7772475db7b4d1c4f29ec5819c7f",
-    ".claude/hooks/bkit-guardrails.cjs": "0a245b1ebfaca3ae253b346e98b8e1e334796bf56853a6de1b2d55311e4fcd89",
+    ".claude/hooks/bkit-gateguard.cjs": "654efe60fbdc79dd2be9c6a40c71d04d315d1ba03613cd68ebf07e9b0ca5c6d2",
+    ".claude/hooks/bkit-guardrails.cjs": "76a34d4b596b95f9e49f3e60199760479345d02c8e6b08cbba5f543dd3f35db5",
     ".claude/hooks/bkit-preflight.sh": "94c34636ab580f0c06f771e4f1cf74b2b11c34ba45bd4cbb84a6176cdb542ff2",
-    ".codex/hooks/bkit-gateguard.cjs": "4be12538b44dfef8031c2b172b99f9dfb93cc9aa36c72d6882ffae41cb60731f",
-    ".codex/hooks/bkit-guardrails.cjs": "a380c75af4310102cb94ce87c6c58b2c28a8cd67b2772a00d586647aa4ef6c4b",
-    ".cursor/hooks/bkit-gateguard.cjs": "5a5423ea79000616081709b6cdffafde6e1952489ae085341ace34e930d78c61",
-    ".cursor/hooks/bkit-guardrails.cjs": "1714d30cbab5fadd57e615891fa2fb9366129ed62fd67e9a0c5311907d124c65",
+    ".codex/hooks/bkit-gateguard.cjs": "6c8558f9678568d5da91744a8cbc141780e7adee7e9b53f07486f863a8e6839d",
+    ".codex/hooks/bkit-guardrails.cjs": "d1ac8f9ad92426fbfe615c2380b5c8209f8632306554b95b88c06ff7e62bec1c",
+    ".cursor/hooks/bkit-gateguard.cjs": "54b130473ccefbac13359b96e99c55a9b73d5492c25ebc74c3ab1fdb2e70060f",
+    ".cursor/hooks/bkit-guardrails.cjs": "03394a00d457f27d7da90e5f3d530e27b7830d10dd282374160e00b9a000baf2",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
-    ".opencode/plugin/bkit-gateguard.js": "73f323b2c97081be38474a185806d0c8f823611c14e7ee17c0be3c05f8cf68a5",
+    ".opencode/plugin/bkit-gateguard.js": "0c9666925d3840d5a0791686f4cb59dd09dc173549a25f8362fce8d315f22698",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
     "GEMINI.md": "8c0678246ecf16fb247790fd00bac67d3ff2084666c9b9637b7898d334f73cd4",
     ".claude/hooks/bkit-readguard.cjs": "cf987eaafdef2351ad64f9eefba37b7e69dc0e727a28ed35f186fbb877689991",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "b3d19199380537bae5440de2bdce06b81d71c58a9e8b9d9c979d386377c07d8b",
     ".opencode/agents/bkit-build-plan-tasks.md": "d011f3d383687bc08d875b4c45cceb096af3301748342960bc7d40ea83cecb28",
     ".codex/agents/bkit-build-plan-tasks.toml": "314a1dcfc520cb00f2b751f46afc58054f95f40baad6b379f339986d08bc5572",
-    ".opencode/plugin/bkit-guardrails.js": "4248f3bd0095784b342732889a06cd82c6034bec6793c6cd67302910e104236b",
+    ".opencode/plugin/bkit-guardrails.js": "1e164a135c7c048534a5c858d657eb64dcd631efe9c4ce33fcac0be19768e780",
     ".codex/rules/bkit.rules": "9e5bbc98c3fdd7694a61194be08335e1e885882585cb7789f6e901ce8c9b5134"
   },
   "claudeAllowDerived": [
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 7ec221d48..146ad07e2 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -429,7 +429,7 @@ function processPersists() {
 // GateGuard is off, the path is unusable, or the session was already warned about it.
 // Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
 // `isNewFile` picks the reuse checklist over the read-this-file checklist.
-function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
+function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
@@ -437,7 +437,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
     const found = editRepoRelative(filePath, cwd);
-    if (found && isHostPlanFile(found.abs, host)) return null;
+    const planSession = arguments.length >= 6 ? planSessionId : sessionId;
+    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -647,23 +648,33 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
-// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
-// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
-// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
-function isAntigravityPlanFile(abs) {
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file for this
+// conversation: `<app data dir>/brain/<sessionId>/.system_generated/swarm/plan.json`, where
+// the app data dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`. `sessionId` must
+// be a non-empty single path segment (no path separators, drive separator, `.` or `..`).
+function isAntigravityPlanFile(abs, sessionId) {
+  if (
+    typeof sessionId !== "string" ||
+    sessionId.length === 0 ||
+    sessionId === "." ||
+    sessionId === ".." ||
+    /[\\/:]/.test(sessionId)
+  ) {
+    return false;
+  }
   const dir =
     process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
-  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
-  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+  const rel = path.relative(editRealPath(path.join(dir, "brain")), abs).replace(/\\/g, "/");
+  return !editRelOutside(rel) && rel === `${sessionId}/.system_generated/swarm/plan.json`;
 }
 
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
-// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
-// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
-// as Claude.
-function isHostPlanFile(abs, host) {
-  if (host === "antigravity") return isAntigravityPlanFile(abs);
+// Claude, or the swarm `plan.json` for `sessionId` on Antigravity. No other host has a verified
+// plan path. The Claude and Cursor hooks share one edit driver that labels both "claude" unless
+// the hook's folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is
+// never treated as Claude.
+function isHostPlanFile(abs, host, sessionId) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs, sessionId);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -678,13 +689,13 @@ function isHostPlanFile(abs, host) {
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
 // outside the repository. No repository above `cwd` means no tier, and neither does the
 // host's own plan file (`isHostPlanFile`).
-function editTier(filePath, cwd, host) {
+function editTier(filePath, cwd, host, sessionId) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
-    if (isHostPlanFile(abs, host)) return null;
+    if (isHostPlanFile(abs, host, sessionId)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -711,7 +722,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd, host);
+  const found = editTier(filePath, cwd, host, sessionId);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 97e99770d..ad3812227 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -422,7 +422,7 @@ function processPersists() {
 // GateGuard is off, the path is unusable, or the session was already warned about it.
 // Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
 // `isNewFile` picks the reuse checklist over the read-this-file checklist.
-function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
+function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
@@ -430,7 +430,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
     const found = editRepoRelative(filePath, cwd);
-    if (found && isHostPlanFile(found.abs, host)) return null;
+    const planSession = arguments.length >= 6 ? planSessionId : sessionId;
+    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -640,23 +641,33 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
-// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
-// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
-// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
-function isAntigravityPlanFile(abs) {
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file for this
+// conversation: `<app data dir>/brain/<sessionId>/.system_generated/swarm/plan.json`, where
+// the app data dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`. `sessionId` must
+// be a non-empty single path segment (no path separators, drive separator, `.` or `..`).
+function isAntigravityPlanFile(abs, sessionId) {
+  if (
+    typeof sessionId !== "string" ||
+    sessionId.length === 0 ||
+    sessionId === "." ||
+    sessionId === ".." ||
+    /[\\/:]/.test(sessionId)
+  ) {
+    return false;
+  }
   const dir =
     process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
-  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
-  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+  const rel = path.relative(editRealPath(path.join(dir, "brain")), abs).replace(/\\/g, "/");
+  return !editRelOutside(rel) && rel === `${sessionId}/.system_generated/swarm/plan.json`;
 }
 
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
-// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
-// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
-// as Claude.
-function isHostPlanFile(abs, host) {
-  if (host === "antigravity") return isAntigravityPlanFile(abs);
+// Claude, or the swarm `plan.json` for `sessionId` on Antigravity. No other host has a verified
+// plan path. The Claude and Cursor hooks share one edit driver that labels both "claude" unless
+// the hook's folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is
+// never treated as Claude.
+function isHostPlanFile(abs, host, sessionId) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs, sessionId);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -671,13 +682,13 @@ function isHostPlanFile(abs, host) {
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
 // outside the repository. No repository above `cwd` means no tier, and neither does the
 // host's own plan file (`isHostPlanFile`).
-function editTier(filePath, cwd, host) {
+function editTier(filePath, cwd, host, sessionId) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
-    if (isHostPlanFile(abs, host)) return null;
+    if (isHostPlanFile(abs, host, sessionId)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -704,7 +715,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd, host);
+  const found = editTier(filePath, cwd, host, sessionId);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 1a266c35c..a70435377 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -443,7 +443,7 @@ function processPersists() {
 // GateGuard is off, the path is unusable, or the session was already warned about it.
 // Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
 // `isNewFile` picks the reuse checklist over the read-this-file checklist.
-function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
+function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
@@ -451,7 +451,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
     const found = editRepoRelative(filePath, cwd);
-    if (found && isHostPlanFile(found.abs, host)) return null;
+    const planSession = arguments.length >= 6 ? planSessionId : sessionId;
+    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -661,23 +662,33 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
-// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
-// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
-// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
-function isAntigravityPlanFile(abs) {
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file for this
+// conversation: `<app data dir>/brain/<sessionId>/.system_generated/swarm/plan.json`, where
+// the app data dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`. `sessionId` must
+// be a non-empty single path segment (no path separators, drive separator, `.` or `..`).
+function isAntigravityPlanFile(abs, sessionId) {
+  if (
+    typeof sessionId !== "string" ||
+    sessionId.length === 0 ||
+    sessionId === "." ||
+    sessionId === ".." ||
+    /[\\/:]/.test(sessionId)
+  ) {
+    return false;
+  }
   const dir =
     process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
-  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
-  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+  const rel = path.relative(editRealPath(path.join(dir, "brain")), abs).replace(/\\/g, "/");
+  return !editRelOutside(rel) && rel === `${sessionId}/.system_generated/swarm/plan.json`;
 }
 
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
-// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
-// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
-// as Claude.
-function isHostPlanFile(abs, host) {
-  if (host === "antigravity") return isAntigravityPlanFile(abs);
+// Claude, or the swarm `plan.json` for `sessionId` on Antigravity. No other host has a verified
+// plan path. The Claude and Cursor hooks share one edit driver that labels both "claude" unless
+// the hook's folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is
+// never treated as Claude.
+function isHostPlanFile(abs, host, sessionId) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs, sessionId);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -692,13 +703,13 @@ function isHostPlanFile(abs, host) {
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
 // outside the repository. No repository above `cwd` means no tier, and neither does the
 // host's own plan file (`isHostPlanFile`).
-function editTier(filePath, cwd, host) {
+function editTier(filePath, cwd, host, sessionId) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
-    if (isHostPlanFile(abs, host)) return null;
+    if (isHostPlanFile(abs, host, sessionId)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -725,7 +736,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd, host);
+  const found = editTier(filePath, cwd, host, sessionId);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 4062ff7d4..94251eb95 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -420,7 +420,7 @@ function processPersists() {
 // GateGuard is off, the path is unusable, or the session was already warned about it.
 // Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
 // `isNewFile` picks the reuse checklist over the read-this-file checklist.
-function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
+function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
@@ -428,7 +428,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
     const found = editRepoRelative(filePath, cwd);
-    if (found && isHostPlanFile(found.abs, host)) return null;
+    const planSession = arguments.length >= 6 ? planSessionId : sessionId;
+    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -638,23 +639,33 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
-// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
-// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
-// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
-function isAntigravityPlanFile(abs) {
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file for this
+// conversation: `<app data dir>/brain/<sessionId>/.system_generated/swarm/plan.json`, where
+// the app data dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`. `sessionId` must
+// be a non-empty single path segment (no path separators, drive separator, `.` or `..`).
+function isAntigravityPlanFile(abs, sessionId) {
+  if (
+    typeof sessionId !== "string" ||
+    sessionId.length === 0 ||
+    sessionId === "." ||
+    sessionId === ".." ||
+    /[\\/:]/.test(sessionId)
+  ) {
+    return false;
+  }
   const dir =
     process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
-  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
-  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+  const rel = path.relative(editRealPath(path.join(dir, "brain")), abs).replace(/\\/g, "/");
+  return !editRelOutside(rel) && rel === `${sessionId}/.system_generated/swarm/plan.json`;
 }
 
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
-// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
-// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
-// as Claude.
-function isHostPlanFile(abs, host) {
-  if (host === "antigravity") return isAntigravityPlanFile(abs);
+// Claude, or the swarm `plan.json` for `sessionId` on Antigravity. No other host has a verified
+// plan path. The Claude and Cursor hooks share one edit driver that labels both "claude" unless
+// the hook's folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is
+// never treated as Claude.
+function isHostPlanFile(abs, host, sessionId) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs, sessionId);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -669,13 +680,13 @@ function isHostPlanFile(abs, host) {
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
 // outside the repository. No repository above `cwd` means no tier, and neither does the
 // host's own plan file (`isHostPlanFile`).
-function editTier(filePath, cwd, host) {
+function editTier(filePath, cwd, host, sessionId) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
-    if (isHostPlanFile(abs, host)) return null;
+    if (isHostPlanFile(abs, host, sessionId)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -702,7 +713,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd, host);
+  const found = editTier(filePath, cwd, host, sessionId);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index d25d1b389..5c441ee64 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -431,7 +431,7 @@ function processPersists() {
 // GateGuard is off, the path is unusable, or the session was already warned about it.
 // Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
 // `isNewFile` picks the reuse checklist over the read-this-file checklist.
-function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
+function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
@@ -439,7 +439,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
     const found = editRepoRelative(filePath, cwd);
-    if (found && isHostPlanFile(found.abs, host)) return null;
+    const planSession = arguments.length >= 6 ? planSessionId : sessionId;
+    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -649,23 +650,33 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
-// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
-// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
-// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
-function isAntigravityPlanFile(abs) {
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file for this
+// conversation: `<app data dir>/brain/<sessionId>/.system_generated/swarm/plan.json`, where
+// the app data dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`. `sessionId` must
+// be a non-empty single path segment (no path separators, drive separator, `.` or `..`).
+function isAntigravityPlanFile(abs, sessionId) {
+  if (
+    typeof sessionId !== "string" ||
+    sessionId.length === 0 ||
+    sessionId === "." ||
+    sessionId === ".." ||
+    /[\\/:]/.test(sessionId)
+  ) {
+    return false;
+  }
   const dir =
     process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
-  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
-  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+  const rel = path.relative(editRealPath(path.join(dir, "brain")), abs).replace(/\\/g, "/");
+  return !editRelOutside(rel) && rel === `${sessionId}/.system_generated/swarm/plan.json`;
 }
 
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
-// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
-// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
-// as Claude.
-function isHostPlanFile(abs, host) {
-  if (host === "antigravity") return isAntigravityPlanFile(abs);
+// Claude, or the swarm `plan.json` for `sessionId` on Antigravity. No other host has a verified
+// plan path. The Claude and Cursor hooks share one edit driver that labels both "claude" unless
+// the hook's folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is
+// never treated as Claude.
+function isHostPlanFile(abs, host, sessionId) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs, sessionId);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -680,13 +691,13 @@ function isHostPlanFile(abs, host) {
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
 // outside the repository. No repository above `cwd` means no tier, and neither does the
 // host's own plan file (`isHostPlanFile`).
-function editTier(filePath, cwd, host) {
+function editTier(filePath, cwd, host, sessionId) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
-    if (isHostPlanFile(abs, host)) return null;
+    if (isHostPlanFile(abs, host, sessionId)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -713,7 +724,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd, host);
+  const found = editTier(filePath, cwd, host, sessionId);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 7b39a0009..60f9f07f9 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -410,7 +410,7 @@ function processPersists() {
 // GateGuard is off, the path is unusable, or the session was already warned about it.
 // Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
 // `isNewFile` picks the reuse checklist over the read-this-file checklist.
-function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
+function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
@@ -418,7 +418,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
     const found = editRepoRelative(filePath, cwd);
-    if (found && isHostPlanFile(found.abs, host)) return null;
+    const planSession = arguments.length >= 6 ? planSessionId : sessionId;
+    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -628,23 +629,33 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
-// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
-// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
-// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
-function isAntigravityPlanFile(abs) {
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file for this
+// conversation: `<app data dir>/brain/<sessionId>/.system_generated/swarm/plan.json`, where
+// the app data dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`. `sessionId` must
+// be a non-empty single path segment (no path separators, drive separator, `.` or `..`).
+function isAntigravityPlanFile(abs, sessionId) {
+  if (
+    typeof sessionId !== "string" ||
+    sessionId.length === 0 ||
+    sessionId === "." ||
+    sessionId === ".." ||
+    /[\\/:]/.test(sessionId)
+  ) {
+    return false;
+  }
   const dir =
     process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
-  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
-  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+  const rel = path.relative(editRealPath(path.join(dir, "brain")), abs).replace(/\\/g, "/");
+  return !editRelOutside(rel) && rel === `${sessionId}/.system_generated/swarm/plan.json`;
 }
 
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
-// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
-// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
-// as Claude.
-function isHostPlanFile(abs, host) {
-  if (host === "antigravity") return isAntigravityPlanFile(abs);
+// Claude, or the swarm `plan.json` for `sessionId` on Antigravity. No other host has a verified
+// plan path. The Claude and Cursor hooks share one edit driver that labels both "claude" unless
+// the hook's folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is
+// never treated as Claude.
+function isHostPlanFile(abs, host, sessionId) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs, sessionId);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -659,13 +670,13 @@ function isHostPlanFile(abs, host) {
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
 // outside the repository. No repository above `cwd` means no tier, and neither does the
 // host's own plan file (`isHostPlanFile`).
-function editTier(filePath, cwd, host) {
+function editTier(filePath, cwd, host, sessionId) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
-    if (isHostPlanFile(abs, host)) return null;
+    if (isHostPlanFile(abs, host, sessionId)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -692,7 +703,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd, host);
+  const found = editTier(filePath, cwd, host, sessionId);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 5ec5132bb..2c6d96ed9 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -453,7 +453,7 @@ function processPersists() {
 // GateGuard is off, the path is unusable, or the session was already warned about it.
 // Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
 // `isNewFile` picks the reuse checklist over the read-this-file checklist.
-function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
+function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
@@ -461,7 +461,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
     const found = editRepoRelative(filePath, cwd);
-    if (found && isHostPlanFile(found.abs, host)) return null;
+    const planSession = arguments.length >= 6 ? planSessionId : sessionId;
+    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -671,23 +672,33 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
-// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
-// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
-// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
-function isAntigravityPlanFile(abs) {
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file for this
+// conversation: `<app data dir>/brain/<sessionId>/.system_generated/swarm/plan.json`, where
+// the app data dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`. `sessionId` must
+// be a non-empty single path segment (no path separators, drive separator, `.` or `..`).
+function isAntigravityPlanFile(abs, sessionId) {
+  if (
+    typeof sessionId !== "string" ||
+    sessionId.length === 0 ||
+    sessionId === "." ||
+    sessionId === ".." ||
+    /[\\/:]/.test(sessionId)
+  ) {
+    return false;
+  }
   const dir =
     process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
-  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
-  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+  const rel = path.relative(editRealPath(path.join(dir, "brain")), abs).replace(/\\/g, "/");
+  return !editRelOutside(rel) && rel === `${sessionId}/.system_generated/swarm/plan.json`;
 }
 
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
-// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
-// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
-// as Claude.
-function isHostPlanFile(abs, host) {
-  if (host === "antigravity") return isAntigravityPlanFile(abs);
+// Claude, or the swarm `plan.json` for `sessionId` on Antigravity. No other host has a verified
+// plan path. The Claude and Cursor hooks share one edit driver that labels both "claude" unless
+// the hook's folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is
+// never treated as Claude.
+function isHostPlanFile(abs, host, sessionId) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs, sessionId);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -702,13 +713,13 @@ function isHostPlanFile(abs, host) {
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
 // outside the repository. No repository above `cwd` means no tier, and neither does the
 // host's own plan file (`isHostPlanFile`).
-function editTier(filePath, cwd, host) {
+function editTier(filePath, cwd, host, sessionId) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
-    if (isHostPlanFile(abs, host)) return null;
+    if (isHostPlanFile(abs, host, sessionId)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -735,7 +746,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd, host);
+  const found = editTier(filePath, cwd, host, sessionId);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 6b9f2d66f..38646d72b 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -428,7 +428,7 @@ function processPersists() {
 // GateGuard is off, the path is unusable, or the session was already warned about it.
 // Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
 // `isNewFile` picks the reuse checklist over the read-this-file checklist.
-function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
+function prepareAdvice(filePath, sessionId, isNewFile, cwd, host, planSessionId) {
   const mode = process.env.BKIT_GATEGUARD;
   if (mode === "off") return null;
   if (!filePath || typeof filePath !== "string") return null;
@@ -436,7 +436,8 @@ function prepareAdvice(filePath, sessionId, isNewFile, cwd, host) {
   if (isScratchPath(filePath, cwd)) return null;
   if (host) {
     const found = editRepoRelative(filePath, cwd);
-    if (found && isHostPlanFile(found.abs, host)) return null;
+    const planSession = arguments.length >= 6 ? planSessionId : sessionId;
+    if (found && isHostPlanFile(found.abs, host, planSession)) return null;
   }
 
   const sid = typeof sessionId === "string" ? sessionId : "no-session";
@@ -646,23 +647,33 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
-// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
-// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
-// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
-function isAntigravityPlanFile(abs) {
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file for this
+// conversation: `<app data dir>/brain/<sessionId>/.system_generated/swarm/plan.json`, where
+// the app data dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`. `sessionId` must
+// be a non-empty single path segment (no path separators, drive separator, `.` or `..`).
+function isAntigravityPlanFile(abs, sessionId) {
+  if (
+    typeof sessionId !== "string" ||
+    sessionId.length === 0 ||
+    sessionId === "." ||
+    sessionId === ".." ||
+    /[\\/:]/.test(sessionId)
+  ) {
+    return false;
+  }
   const dir =
     process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
-  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
-  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+  const rel = path.relative(editRealPath(path.join(dir, "brain")), abs).replace(/\\/g, "/");
+  return !editRelOutside(rel) && rel === `${sessionId}/.system_generated/swarm/plan.json`;
 }
 
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
-// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
-// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
-// as Claude.
-function isHostPlanFile(abs, host) {
-  if (host === "antigravity") return isAntigravityPlanFile(abs);
+// Claude, or the swarm `plan.json` for `sessionId` on Antigravity. No other host has a verified
+// plan path. The Claude and Cursor hooks share one edit driver that labels both "claude" unless
+// the hook's folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is
+// never treated as Claude.
+function isHostPlanFile(abs, host, sessionId) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs, sessionId);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -677,13 +688,13 @@ function isHostPlanFile(abs, host) {
 // outside the repository, else null. `rel` is the repo-relative path, or the absolute path
 // outside the repository. No repository above `cwd` means no tier, and neither does the
 // host's own plan file (`isHostPlanFile`).
-function editTier(filePath, cwd, host) {
+function editTier(filePath, cwd, host, sessionId) {
   const found = editRepoRelative(filePath, cwd);
   if (!found) return null;
   const { abs, rel } = found;
   if (rel === "") return null;
   if (editRelOutside(rel)) {
-    if (isHostPlanFile(abs, host)) return null;
+    if (isHostPlanFile(abs, host, sessionId)) return null;
     return { tier: "refuse-once", rel: abs };
   }
   if (EDIT_LIVE_PATTERNS.some((re) => re.test(rel)) || EDIT_LEDGER_PATTERN.test(rel)) {
@@ -710,7 +721,7 @@ function editTierAdvice(tier, rel) {
 // the file is not refused again. `host` names the host in the retry log. Needs `holdOrRetry`
 // and `guardContext` from the guard parts in scope.
 function editTierGate(filePath, sessionId, agentId, cwd, host) {
-  const found = editTier(filePath, cwd, host);
+  const found = editTier(filePath, cwd, host, sessionId);
   if (!found) return null;
   const text = editTierAdvice(found.tier, found.rel);
   if (found.tier === "hard") return { reason: text };
