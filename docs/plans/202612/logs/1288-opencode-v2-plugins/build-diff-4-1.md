diff --git a/.bkit/core/.opencode/plugin/bkit-gateguard.js b/.bkit/core/.opencode/plugin/bkit-gateguard.js
index dbb88499d..9a319f706 100644
--- a/.bkit/core/.opencode/plugin/bkit-gateguard.js
+++ b/.bkit/core/.opencode/plugin/bkit-gateguard.js
@@ -237,11 +237,8 @@ function advisoryFor(tool, targets, sessionID, isNewFile, root) {
   return delivered ? delivered.context : null;
 }
 
-// The directory OpenCode gave the plugin at load: `ctx.directory` (v2) or `input.directory` (v1).
-let rememberedDirectory;
-
 /** The project root for one call: the event's directory, the remembered one, else the plugin's own repository. */
-function projectRoot(eventDirectory) {
+function projectRoot(eventDirectory, rememberedDirectory) {
   for (const d of [eventDirectory, rememberedDirectory]) {
     if (typeof d === "string" && d) return path.resolve(d);
   }
@@ -249,12 +246,12 @@ function projectRoot(eventDirectory) {
 }
 
 /** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
-async function bkitGateGuardBeforeV1(hookInput, output) {
+async function bkitGateGuardBeforeV1(rememberedDirectory, hookInput, output) {
   try {
     const { tool, sessionID, callID } = hookInput ?? {};
     if (!EDIT_TOOLS.has(tool)) return;
     const targets = gateGuardTargets(tool, output?.args);
-    const root = projectRoot(hookInput?.directory);
+    const root = projectRoot(hookInput?.directory, rememberedDirectory);
     snapshotNewFile(callID, tool, targets[0]?.file, root);
     refuseEditTier(targets, sessionID, root);
     denyFirstTouch(tool, targets, sessionID, root);
@@ -264,7 +261,7 @@ async function bkitGateGuardBeforeV1(hookInput, output) {
 }
 
 /** OpenCode 1.x after hook: append the checklist to `output.output`, the result text. */
-async function bkitGateGuardAfterV1(hookInput, output) {
+async function bkitGateGuardAfterV1(rememberedDirectory, hookInput, output) {
   try {
     const { tool, sessionID, callID, args } = hookInput ?? {};
     const isNewFile = takeNewFile(callID);
@@ -275,7 +272,7 @@ async function bkitGateGuardAfterV1(hookInput, output) {
       gateGuardTargets(tool, args ?? output.args),
       sessionID,
       isNewFile,
-      projectRoot(hookInput?.directory),
+      projectRoot(hookInput?.directory, rememberedDirectory),
     );
     if (!context) return;
     const existing = typeof output.output === "string" ? output.output : "";
@@ -286,12 +283,12 @@ async function bkitGateGuardAfterV1(hookInput, output) {
 }
 
 /** OpenCode 2.0 before hook: one event, tool args on `event.input`. Snapshot + deny. */
-async function bkitGateGuardBeforeV2(event) {
+async function bkitGateGuardBeforeV2(rememberedDirectory, event) {
   try {
     const tool = event?.tool;
     if (!EDIT_TOOLS.has(tool)) return;
     const targets = gateGuardTargets(tool, event?.input);
-    const root = projectRoot(event?.directory);
+    const root = projectRoot(event?.directory, rememberedDirectory);
     snapshotNewFile(event?.id, tool, targets[0]?.file, root);
     refuseEditTier(targets, event?.sessionID, root);
     denyFirstTouch(tool, targets, event?.sessionID, root);
@@ -301,7 +298,7 @@ async function bkitGateGuardBeforeV2(event) {
 }
 
 /** OpenCode 2.0 after hook: append the checklist to `event.result.content`. */
-async function bkitGateGuardAfterV2(event) {
+async function bkitGateGuardAfterV2(rememberedDirectory, event) {
   try {
     const tool = event?.tool;
     const isNewFile = takeNewFile(event?.id);
@@ -312,7 +309,7 @@ async function bkitGateGuardAfterV2(event) {
       gateGuardTargets(tool, event?.input),
       event?.sessionID,
       isNewFile,
-      projectRoot(event?.directory),
+      projectRoot(event?.directory, rememberedDirectory),
     );
     if (!context) return;
     const content = Array.isArray(event.result.content) ? event.result.content : [];
@@ -325,15 +322,15 @@ async function bkitGateGuardAfterV2(event) {
 const bkitGateGuardPlugin = {
   id: "bkit-gateguard",
   async setup(ctx) {
-    rememberedDirectory = ctx?.directory ?? ctx?.location?.directory;
-    await ctx.tool.hook("execute.before", bkitGateGuardBeforeV2);
-    await ctx.tool.hook("execute.after", bkitGateGuardAfterV2);
+    const directory = ctx?.directory ?? ctx?.location?.directory;
+    await ctx.tool.hook("execute.before", bkitGateGuardBeforeV2.bind(null, directory));
+    await ctx.tool.hook("execute.after", bkitGateGuardAfterV2.bind(null, directory));
   },
   async server(input) {
-    rememberedDirectory = input?.directory;
+    const directory = input?.directory;
     return {
-      "tool.execute.before": bkitGateGuardBeforeV1,
-      "tool.execute.after": bkitGateGuardAfterV1,
+      "tool.execute.before": bkitGateGuardBeforeV1.bind(null, directory),
+      "tool.execute.after": bkitGateGuardAfterV1.bind(null, directory),
     };
   },
 };
diff --git a/.bkit/core/.opencode/plugin/bkit-guardrails.js b/.bkit/core/.opencode/plugin/bkit-guardrails.js
index 3220233ac..8544d5b36 100644
--- a/.bkit/core/.opencode/plugin/bkit-guardrails.js
+++ b/.bkit/core/.opencode/plugin/bkit-guardrails.js
@@ -201,11 +201,8 @@ function refuseDenied(tool, args, sessionID, projectRoot) {
   if (reason) throw new BkitGuardrailsDeny(reason);
 }
 
-// The directory OpenCode gave the plugin at load: `ctx.directory` (v2) or `input.directory` (v1).
-let rememberedDirectory;
-
 /** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
-async function bkitGuardrailsBeforeV1(hookInput, output) {
+async function bkitGuardrailsBeforeV1(rememberedDirectory, hookInput, output) {
   try {
     refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID, rememberedDirectory);
   } catch (err) {
@@ -214,7 +211,7 @@ async function bkitGuardrailsBeforeV1(hookInput, output) {
 }
 
 /** OpenCode 2.0 before hook: one event, tool args on `event.input`. */
-async function bkitGuardrailsBeforeV2(event) {
+async function bkitGuardrailsBeforeV2(rememberedDirectory, event) {
   try {
     refuseDenied(
       event?.tool,
@@ -230,12 +227,12 @@ async function bkitGuardrailsBeforeV2(event) {
 const bkitGuardrailsPlugin = {
   id: "bkit-guardrails",
   async setup(ctx) {
-    rememberedDirectory = ctx?.directory ?? ctx?.location?.directory;
-    await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2);
+    const directory = ctx?.directory ?? ctx?.location?.directory;
+    await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2.bind(null, directory));
   },
   async server(input) {
-    rememberedDirectory = input?.directory;
-    return { "tool.execute.before": bkitGuardrailsBeforeV1 };
+    const directory = input?.directory;
+    return { "tool.execute.before": bkitGuardrailsBeforeV1.bind(null, directory) };
   },
 };
 
diff --git a/.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts b/.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts
index 0e8535969..c8b83712b 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts
@@ -22,6 +22,75 @@ import { afterAll, afterEach, beforeEach, describe, expect, it } from "vitest";
 
 import { readTemplate } from "../../render/parts";
 
+/** Drive two instances of one imported module in a detached process. */
+function projectIsolationProbe(protectedFile: boolean): { version: string; reasons: string[] }[] {
+  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-instance-")));
+  try {
+    const repos = ["a", "b"].map((name) => {
+      const repo = path.join(base, name);
+      fs.mkdirSync(repo);
+      fs.mkdirSync(path.join(repo, ".git"));
+      return repo;
+    });
+    const script = `
+      import { pathToFileURL } from "node:url";
+      const plugin = (await import(pathToFileURL(process.argv[1]).href)).default;
+      const [a, b, protectedFile] = JSON.parse(process.argv[2]);
+      const out = [];
+      for (const version of ["server", "setup"]) {
+        async function initialize(directory) {
+          if (version === "server") return (await plugin.server({directory}))["tool.execute.before"];
+          const hooks = {};
+          await plugin.setup({directory, tool: {hook: async (name, cb) => { hooks[name] = cb; }}});
+          return hooks["execute.before"];
+        }
+        const first = await initialize(a);
+        await initialize(b);
+        const reasons = [];
+        const args = {path: a + (protectedFile ? "/.claude/settings.json" : "/ordinary.txt"), content: "x"};
+        for (let i = 0; i < 2; i++) {
+          try {
+            if (version === "server") await first({tool: "write", sessionID: version, callID: "c" + i}, {args});
+            else await first({tool: "write", sessionID: version, id: "c" + i, input: args});
+            reasons.push("");
+          } catch (err) { reasons.push(String(err.message)); }
+        }
+        out.push({version, reasons});
+      }
+      process.stdout.write(JSON.stringify(out));
+    `;
+    const env: NodeJS.ProcessEnv = { ...process.env, TMPDIR: base, TMP: base, TEMP: base };
+    delete env.BKIT_GATEGUARD;
+    const res = spawnSync(
+      "node",
+      ["--input-type=module", "-e", script, PLUGIN_PATH, JSON.stringify([...repos, protectedFile])],
+      { cwd: base, env, encoding: "utf-8", timeout: 30_000 },
+    );
+    expect(res.status, res.stderr).toBe(0);
+    const results = JSON.parse(res.stdout) as { version: string; reasons: string[] }[];
+    expect(results.map((result) => result.version)).toEqual(["server", "setup"]);
+    return results;
+  } finally {
+    fs.rmSync(base, { recursive: true, force: true });
+  }
+}
+
+it("retains each project directory across repeated server and setup initialization", () => {
+  for (const result of projectIsolationProbe(false)) {
+    expect(result).toEqual({ version: result.version, reasons: ["", ""] });
+  }
+});
+
+it("keeps protected-file hard denials bound to the original OpenCode plugin instance", () => {
+  for (const result of projectIsolationProbe(true)) {
+    expect(result.reasons).toHaveLength(2);
+    for (const reason of result.reasons) {
+      expect(reason, result.version).toContain("Repeating the call does not run it.");
+      expect(reason).toContain(".claude/settings.json");
+    }
+  }
+});
+
 // ---------------------------------------------------------------------------
 // Load plugin (ES module import)
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index a733fc9c2..de27add4f 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -14,6 +14,93 @@ import { writeNetworkAllowlist } from "../../install/network-allowlist";
 import { readTemplate } from "../../render/parts";
 import { localLimit } from "../../../../../vitest.timeout-budget";
 
+/** Keep A's callback after B initializes the same imported plugin module. */
+function allowlistIsolationProbe(
+  locationDirectory = false,
+): { version: string; first: string; second: string; override: string }[] {
+  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-allowlist-instance-")));
+  try {
+    const detached = path.join(base, "detached");
+    fs.mkdirSync(detached);
+    const repos = ["a", "b"].map((name) => {
+      const repo = path.join(base, name);
+      fs.mkdirSync(repo);
+      fs.mkdirSync(path.join(repo, ".git"));
+      fs.mkdirSync(path.join(repo, ".bkit"));
+      fs.writeFileSync(
+        path.join(repo, ".bkit", "allowlist.json"),
+        JSON.stringify({ domains: name === "a" ? ["github.com"] : [] }),
+      );
+      return repo;
+    });
+    const script = `
+      import { pathToFileURL } from "node:url";
+      const plugin = (await import(pathToFileURL(process.argv[1]).href)).default;
+      const [a, b, locationDirectory] = JSON.parse(process.argv[2]);
+      const out = [];
+      for (const version of ["server", "setup"]) {
+        async function initialize(directory) {
+          if (version === "server") return (await plugin.server({directory}))["tool.execute.before"];
+          const hooks = {};
+          await plugin.setup({... (locationDirectory ? {location: {directory}} : {directory}), tool: {hook: async (name, cb) => { hooks[name] = cb; }}});
+          return hooks["execute.before"];
+        }
+        const first = await initialize(a);
+        const second = await initialize(b);
+        async function invoke(cb, suffix, directory) {
+          const args = {url: "https://github.com"};
+          try {
+            if (version === "server") await cb({tool: "webfetch", sessionID: version + suffix}, {args});
+            else await cb({tool: "webfetch", sessionID: version + suffix, input: args, ...(directory ? {directory} : {})});
+            return "";
+          } catch (err) { return String(err.message); }
+        }
+        out.push({version, first: await invoke(first, "a"), second: await invoke(second, "b"), override: version === "setup" && locationDirectory ? await invoke(first, "override", b) : ""});
+      }
+      process.stdout.write(JSON.stringify(out));
+    `;
+    const env: NodeJS.ProcessEnv = { ...process.env, TMPDIR: base, TMP: base, TEMP: base };
+    const res = spawnSync(
+      "node",
+      [
+        "--input-type=module",
+        "-e",
+        script,
+        OPENCODE,
+        JSON.stringify([...repos, locationDirectory]),
+      ],
+      { cwd: detached, env, encoding: "utf-8", timeout: 30_000 },
+    );
+    expect(res.status, res.stderr).toBe(0);
+    const results = JSON.parse(res.stdout) as {
+      version: string;
+      first: string;
+      second: string;
+      override: string;
+    }[];
+    expect(results.map((result) => result.version)).toEqual(["server", "setup"]);
+    return results;
+  } finally {
+    fs.rmSync(base, { recursive: true, force: true });
+  }
+}
+
+it("retains each project allowlist across repeated server and setup initialization", () => {
+  for (const result of allowlistIsolationProbe()) {
+    expect(result.first, result.version).toBe("");
+    expect(result.second, result.version).toContain(RETRY_MARKER);
+  }
+});
+
+it("keeps each OpenCode plugin instance's allowlist after another project loads", () => {
+  const results = allowlistIsolationProbe(true);
+  for (const result of results) {
+    expect(result.first, result.version).toBe("");
+    expect(result.second, result.version).toContain(RETRY_MARKER);
+  }
+  expect(results[1].override).toContain(RETRY_MARKER);
+});
+
 // GENERATED is the consumer repo the hooks run in: a `.git` root holding the
 // `.bkit/allowlist.json` install writes (shipped hosts only) and one source file.
 const GENERATED = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-"));
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f753b5daf..72db8072f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -299,3 +299,4 @@
 {"schema":3,"ts":1797844787216,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":5,"lastConfirmed":1797844787216}
 {"schema":3,"ts":1797846079662,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":6,"lastConfirmed":1797846079662}
 {"schema":3,"ts":1797846473941,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":7,"lastConfirmed":1797846473941}
+{"schema":3,"ts":1797846787792,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":8,"lastConfirmed":1797846787792}
diff --git a/.bkit/version b/.bkit/version
index 6c9c82bea..53e260149 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -222,7 +222,7 @@
     ".cursor/hooks/bkit-gateguard.cjs": "896a7ba693f0c5fa105aa3915418ede5dc7893871537fb559e72500fc1833a60",
     ".cursor/hooks/bkit-guardrails.cjs": "3ece09eba76b8738df015de14ed5ce636c3110807df482cb6a36b660f2e0bc09",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
-    ".opencode/plugin/bkit-gateguard.js": "46dd5c04a667a69bd59c8741cb002751211bdb575df0ddbf965a40c4b4b897f4",
+    ".opencode/plugin/bkit-gateguard.js": "5e23b8c053954cb4eda9877904cb3856c9b8f1681186a8f7d9dc2fd94a36f0e3",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
     "GEMINI.md": "8c0678246ecf16fb247790fd00bac67d3ff2084666c9b9637b7898d334f73cd4",
     ".claude/hooks/bkit-readguard.cjs": "937c7a16a032af8868a95832a1450e3ef9b311d2b022be591c4bab424a5c742d",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "91458a327dcfee4bc6ef5c1b5aedec7af0471c8708bc3ec0c35497c59eba9e30",
     ".opencode/agents/bkit-build-plan-tasks.md": "66f3a05c91f2798e2885105a8238c5aa33a28e6114fa4d41c0c959d0d1110ae1",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff9df54095b115360f6c8c14da5a1f033955d9cabbae063ee80ec5f298c9520d",
-    ".opencode/plugin/bkit-guardrails.js": "9be878816872e0d9ed4b981eb415ca5932932df0923e064bdc645e9115c51f18",
+    ".opencode/plugin/bkit-guardrails.js": "7b334a24756718779636b00f73a040e51ec052c05fcacffb8d1d8f1c7ad79324",
     ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
   },
   "claudeAllowDerived": [
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index fafbc9b51..a9cc6f8b1 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -1748,11 +1748,8 @@ function advisoryFor(tool, targets, sessionID, isNewFile, root) {
   return delivered ? delivered.context : null;
 }
 
-// The directory OpenCode gave the plugin at load: `ctx.directory` (v2) or `input.directory` (v1).
-let rememberedDirectory;
-
 /** The project root for one call: the event's directory, the remembered one, else the plugin's own repository. */
-function projectRoot(eventDirectory) {
+function projectRoot(eventDirectory, rememberedDirectory) {
   for (const d of [eventDirectory, rememberedDirectory]) {
     if (typeof d === "string" && d) return path.resolve(d);
   }
@@ -1760,12 +1757,12 @@ function projectRoot(eventDirectory) {
 }
 
 /** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
-async function bkitGateGuardBeforeV1(hookInput, output) {
+async function bkitGateGuardBeforeV1(rememberedDirectory, hookInput, output) {
   try {
     const { tool, sessionID, callID } = hookInput ?? {};
     if (!EDIT_TOOLS.has(tool)) return;
     const targets = gateGuardTargets(tool, output?.args);
-    const root = projectRoot(hookInput?.directory);
+    const root = projectRoot(hookInput?.directory, rememberedDirectory);
     snapshotNewFile(callID, tool, targets[0]?.file, root);
     refuseEditTier(targets, sessionID, root);
     denyFirstTouch(tool, targets, sessionID, root);
@@ -1775,7 +1772,7 @@ async function bkitGateGuardBeforeV1(hookInput, output) {
 }
 
 /** OpenCode 1.x after hook: append the checklist to `output.output`, the result text. */
-async function bkitGateGuardAfterV1(hookInput, output) {
+async function bkitGateGuardAfterV1(rememberedDirectory, hookInput, output) {
   try {
     const { tool, sessionID, callID, args } = hookInput ?? {};
     const isNewFile = takeNewFile(callID);
@@ -1786,7 +1783,7 @@ async function bkitGateGuardAfterV1(hookInput, output) {
       gateGuardTargets(tool, args ?? output.args),
       sessionID,
       isNewFile,
-      projectRoot(hookInput?.directory),
+      projectRoot(hookInput?.directory, rememberedDirectory),
     );
     if (!context) return;
     const existing = typeof output.output === "string" ? output.output : "";
@@ -1797,12 +1794,12 @@ async function bkitGateGuardAfterV1(hookInput, output) {
 }
 
 /** OpenCode 2.0 before hook: one event, tool args on `event.input`. Snapshot + deny. */
-async function bkitGateGuardBeforeV2(event) {
+async function bkitGateGuardBeforeV2(rememberedDirectory, event) {
   try {
     const tool = event?.tool;
     if (!EDIT_TOOLS.has(tool)) return;
     const targets = gateGuardTargets(tool, event?.input);
-    const root = projectRoot(event?.directory);
+    const root = projectRoot(event?.directory, rememberedDirectory);
     snapshotNewFile(event?.id, tool, targets[0]?.file, root);
     refuseEditTier(targets, event?.sessionID, root);
     denyFirstTouch(tool, targets, event?.sessionID, root);
@@ -1812,7 +1809,7 @@ async function bkitGateGuardBeforeV2(event) {
 }
 
 /** OpenCode 2.0 after hook: append the checklist to `event.result.content`. */
-async function bkitGateGuardAfterV2(event) {
+async function bkitGateGuardAfterV2(rememberedDirectory, event) {
   try {
     const tool = event?.tool;
     const isNewFile = takeNewFile(event?.id);
@@ -1823,7 +1820,7 @@ async function bkitGateGuardAfterV2(event) {
       gateGuardTargets(tool, event?.input),
       event?.sessionID,
       isNewFile,
-      projectRoot(event?.directory),
+      projectRoot(event?.directory, rememberedDirectory),
     );
     if (!context) return;
     const content = Array.isArray(event.result.content) ? event.result.content : [];
@@ -1836,15 +1833,15 @@ async function bkitGateGuardAfterV2(event) {
 const bkitGateGuardPlugin = {
   id: "bkit-gateguard",
   async setup(ctx) {
-    rememberedDirectory = ctx?.directory ?? ctx?.location?.directory;
-    await ctx.tool.hook("execute.before", bkitGateGuardBeforeV2);
-    await ctx.tool.hook("execute.after", bkitGateGuardAfterV2);
+    const directory = ctx?.directory ?? ctx?.location?.directory;
+    await ctx.tool.hook("execute.before", bkitGateGuardBeforeV2.bind(null, directory));
+    await ctx.tool.hook("execute.after", bkitGateGuardAfterV2.bind(null, directory));
   },
   async server(input) {
-    rememberedDirectory = input?.directory;
+    const directory = input?.directory;
     return {
-      "tool.execute.before": bkitGateGuardBeforeV1,
-      "tool.execute.after": bkitGateGuardAfterV1,
+      "tool.execute.before": bkitGateGuardBeforeV1.bind(null, directory),
+      "tool.execute.after": bkitGateGuardAfterV1.bind(null, directory),
     };
   },
 };
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 824d103a9..61fdc95ac 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -5142,11 +5142,8 @@ function refuseDenied(tool, args, sessionID, projectRoot) {
   if (reason) throw new BkitGuardrailsDeny(reason);
 }
 
-// The directory OpenCode gave the plugin at load: `ctx.directory` (v2) or `input.directory` (v1).
-let rememberedDirectory;
-
 /** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
-async function bkitGuardrailsBeforeV1(hookInput, output) {
+async function bkitGuardrailsBeforeV1(rememberedDirectory, hookInput, output) {
   try {
     refuseDenied(hookInput?.tool, output?.args, hookInput?.sessionID, rememberedDirectory);
   } catch (err) {
@@ -5155,7 +5152,7 @@ async function bkitGuardrailsBeforeV1(hookInput, output) {
 }
 
 /** OpenCode 2.0 before hook: one event, tool args on `event.input`. */
-async function bkitGuardrailsBeforeV2(event) {
+async function bkitGuardrailsBeforeV2(rememberedDirectory, event) {
   try {
     refuseDenied(
       event?.tool,
@@ -5171,12 +5168,12 @@ async function bkitGuardrailsBeforeV2(event) {
 const bkitGuardrailsPlugin = {
   id: "bkit-guardrails",
   async setup(ctx) {
-    rememberedDirectory = ctx?.directory ?? ctx?.location?.directory;
-    await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2);
+    const directory = ctx?.directory ?? ctx?.location?.directory;
+    await ctx.tool.hook("execute.before", bkitGuardrailsBeforeV2.bind(null, directory));
   },
   async server(input) {
-    rememberedDirectory = input?.directory;
-    return { "tool.execute.before": bkitGuardrailsBeforeV1 };
+    const directory = input?.directory;
+    return { "tool.execute.before": bkitGuardrailsBeforeV1.bind(null, directory) };
   },
 };
 
