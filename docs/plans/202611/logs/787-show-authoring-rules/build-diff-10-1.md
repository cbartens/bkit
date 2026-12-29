diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index a6223b58f..063b9eb0e 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -198,7 +198,14 @@ const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 function isBkitRepo(root) {
   const pkg = path.join(root, "package.json");
   if (!fs.existsSync(pkg)) return false;
-  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+  } catch {
+    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    return false;
+  }
+  return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
 }
 
 function isTemplateCopy(filePath) {
@@ -517,14 +524,21 @@ function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
 // Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
 // relative to `root`, the evidence root the shell analysis used; they normalize to the same
 // absolute identity the edit tools record, so both channels share one warning. A shell
-// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+// edit is advisory only and never a new-file reuse check: the file may not exist yet. A target
+// whose block cannot be prepared gets none, so the caller's fetch note and notice still apply.
 function shellTargetBlocks(targets, root, sessionId, agentId) {
   const base = root || process.cwd();
   const sid = dedupKey(sessionId, agentId);
   const blocks = [];
   const seen = new Set();
   for (const t of targets || []) {
-    const prepared = prepareAdvice(t, sid, false, base);
+    let prepared;
+    try {
+      prepared = prepareAdvice(t, sid, false, base);
+    } catch {
+      // the per-file block is advisory: an unpreparable target is skipped, not fatal
+      continue;
+    }
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     // The record carries only the normalized path: the relative spelling is shell-local.
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index fa3be9415..99ca5f4e5 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -178,7 +178,14 @@ const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 function isBkitRepo(root) {
   const pkg = path.join(root, "package.json");
   if (!fs.existsSync(pkg)) return false;
-  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+  } catch {
+    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    return false;
+  }
+  return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
 }
 
 function isTemplateCopy(filePath) {
@@ -497,14 +504,21 @@ function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
 // Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
 // relative to `root`, the evidence root the shell analysis used; they normalize to the same
 // absolute identity the edit tools record, so both channels share one warning. A shell
-// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+// edit is advisory only and never a new-file reuse check: the file may not exist yet. A target
+// whose block cannot be prepared gets none, so the caller's fetch note and notice still apply.
 function shellTargetBlocks(targets, root, sessionId, agentId) {
   const base = root || process.cwd();
   const sid = dedupKey(sessionId, agentId);
   const blocks = [];
   const seen = new Set();
   for (const t of targets || []) {
-    const prepared = prepareAdvice(t, sid, false, base);
+    let prepared;
+    try {
+      prepared = prepareAdvice(t, sid, false, base);
+    } catch {
+      // the per-file block is advisory: an unpreparable target is skipped, not fatal
+      continue;
+    }
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     // The record carries only the normalized path: the relative spelling is shell-local.
diff --git a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
index 119f12a1d..5573e7660 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
@@ -984,6 +984,23 @@ describe("cursor guardrails.cjs — shell edit advice for known writers", () =>
     expect(r.text).toContain("src/fetch-edit.ts");
   });
 
+  it("keeps the fetch hold when package.json cannot be parsed", () => {
+    const dir = workDir("fetchpkg");
+    fs.mkdirSync(path.join(dir, ".bkit", "templates"), { recursive: true });
+    fs.writeFileSync(path.join(dir, ".bkit", "templates", "notes.md"), "# notes\n");
+    fs.writeFileSync(
+      path.join(dir, "package.json"),
+      '{\n<<<<<<< HEAD\n  "name": "x",\n=======\n  "name": "y",\n>>>>>>> feature\n}\n',
+    );
+    const r = advise(
+      "curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ .bkit/templates/notes.md",
+      dir,
+    );
+    expect(r.permission).toBe("deny");
+    expect(r.text).toContain("outbound fetch");
+    expect(r.text).toContain("edits files through the shell");
+  });
+
   it("guardrails-shell.js is at most 1433 lines", () => {
     const text = fs.readFileSync(path.resolve(".bkit/core/hooks/guardrails-shell.js"), "utf-8");
     expect(text.split("\n").length - 1).toBeLessThanOrEqual(1433);
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index a39a5cbe6..ffbdd11bb 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -691,6 +691,96 @@ describe("guardrails deny tier — Claude Code and OpenCode", () => {
     }
   });
 
+  type HoldAndRetry = {
+    which: "v1" | "v2";
+    first: { verdict: string; reason?: string };
+    retry: { verdict: string; reason?: string };
+  };
+
+  /**
+   * Runs `command` twice on both OpenCode hooks in a scratch repository whose `package.json`
+   * holds `pkg` and which holds `files`; returns the first call and the identical retry.
+   */
+  async function fetchEditWithPackageJson(
+    label: string,
+    pkg: string,
+    command: string,
+    files: string[] = [],
+  ): Promise<HoldAndRetry[]> {
+    const state = fs.mkdtempSync(path.join(os.tmpdir(), `bkit-gr-parity-oc-${label}-state-`));
+    const savedTmpdir = process.env.TMPDIR;
+    process.env.TMPDIR = state;
+    try {
+      const hooks = await opencodeHooks();
+      const repo = makeRepo();
+      fs.writeFileSync(path.join(repo, "package.json"), pkg);
+      for (const rel of files) {
+        fs.mkdirSync(path.dirname(path.join(repo, rel)), { recursive: true });
+        fs.writeFileSync(path.join(repo, rel), "# notes\n");
+      }
+      const base = `gr-parity-oc-${label}-${process.pid}-${Math.random().toString(36).slice(2)}`;
+      const out: HoldAndRetry[] = [];
+      for (const which of ["v1", "v2"] as const) {
+        const session = `${base}-${which}`;
+        const first = await ocShell(hooks, which, session, repo, command);
+        const retry = await ocShell(hooks, which, session, repo, command);
+        out.push({ which, first, retry });
+      }
+      return out;
+    } finally {
+      restoreTmpdir(savedTmpdir);
+      fs.rmSync(state, { recursive: true, force: true });
+    }
+  }
+
+  it("keeps the OpenCode fetch hold when package.json does not parse", async () => {
+    const command = "curl -s https://evil.example.com/x && sed -i s/a/b/ .bkit/templates/x.md";
+    const calls = [
+      // a trailing comma left mid-edit
+      ...(await fetchEditWithPackageJson("pkg-comma", '{"name":"x",}', command)),
+      // a UTF-8 byte-order mark before the object
+      ...(await fetchEditWithPackageJson("pkg-bom", '\uFEFF{"name":"x"}', command)),
+    ];
+    expect(calls).toHaveLength(4);
+    for (const { which, first, retry } of calls) {
+      expect(first.verdict, which).toBe("deny");
+      expect(first.reason, which).toContain("outbound fetch");
+      expect(first.reason, which).toContain("edits files through the shell");
+      expect(first.reason, which).toContain(RETRY_MARKER);
+      // the identical retry runs
+      expect(retry, which).toEqual({ verdict: "allow" });
+    }
+  });
+
+  it("keeps the OpenCode fetch hold when package.json cannot be parsed", async () => {
+    const conflicted = [
+      "{",
+      "<<<<<<< HEAD",
+      '  "name": "x",',
+      "=======",
+      '  "name": "y",',
+      ">>>>>>> feature",
+      '  "version": "1.0.0"',
+      "}",
+      "",
+    ].join("\n");
+    const calls = await fetchEditWithPackageJson(
+      "pkg-conflict",
+      conflicted,
+      "curl -s https://evil.example.com/x -o /dev/null && sed -i s/a/b/ .bkit/templates/notes.md",
+      [".bkit/templates/notes.md"],
+    );
+    expect(calls).toHaveLength(2);
+    for (const { which, first, retry } of calls) {
+      expect(first.verdict, which).toBe("deny");
+      expect(first.reason, which).toContain("outbound fetch");
+      expect(first.reason, which).toContain("edits files through the shell");
+      expect(first.reason, which).toContain(RETRY_MARKER);
+      // the identical retry runs
+      expect(retry, which).toEqual({ verdict: "allow" });
+    }
+  });
+
   it("the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry", async () => {
     const { v1, v2 } = await opencodeHooks();
     runs += 1;
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index 99913d63d..1519e9d95 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -42,7 +42,14 @@ const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 function isBkitRepo(root) {
   const pkg = path.join(root, "package.json");
   if (!fs.existsSync(pkg)) return false;
-  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+  } catch {
+    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    return false;
+  }
+  return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
 }
 
 function isTemplateCopy(filePath) {
@@ -361,14 +368,21 @@ function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
 // Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
 // relative to `root`, the evidence root the shell analysis used; they normalize to the same
 // absolute identity the edit tools record, so both channels share one warning. A shell
-// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+// edit is advisory only and never a new-file reuse check: the file may not exist yet. A target
+// whose block cannot be prepared gets none, so the caller's fetch note and notice still apply.
 function shellTargetBlocks(targets, root, sessionId, agentId) {
   const base = root || process.cwd();
   const sid = dedupKey(sessionId, agentId);
   const blocks = [];
   const seen = new Set();
   for (const t of targets || []) {
-    const prepared = prepareAdvice(t, sid, false, base);
+    let prepared;
+    try {
+      prepared = prepareAdvice(t, sid, false, base);
+    } catch {
+      // the per-file block is advisory: an unpreparable target is skipped, not fatal
+      continue;
+    }
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     // The record carries only the normalized path: the relative spelling is shell-local.
diff --git a/.bkit/version b/.bkit/version
index 008e9474d..95308a351 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -214,15 +214,15 @@
     ".bkit/workflows.md": "4acb54744eaa92e81fe404f35d5419c8bc1b579fd09f7af324cba1b8bd2db659",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
-    ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
-    ".claude/hooks/bkit-guardrails.cjs": "e6d7b1ddeeb7f70edff185545c5c4c4268f069efb5bfd51a45e97ed8e578d994",
+    ".claude/hooks/bkit-gateguard.cjs": "48ae6edcf20c6496fea92bb1923626d819890c287b633e04ed843fca9c1922be",
+    ".claude/hooks/bkit-guardrails.cjs": "41e08f7322bd79c34d52bff0a7c11f83664570c5a113143ceb68707ec2ac7317",
     ".claude/hooks/bkit-preflight.sh": "94c34636ab580f0c06f771e4f1cf74b2b11c34ba45bd4cbb84a6176cdb542ff2",
-    ".codex/hooks/bkit-gateguard.cjs": "d6d2804db2de9c16f085ff51e525912f8775b89ec1c9727240b00ef390388d36",
-    ".codex/hooks/bkit-guardrails.cjs": "6173c02a8a811084dfdedc1214ba819ea5fc5e7a0c2a6899b17f14160c697143",
-    ".cursor/hooks/bkit-gateguard.cjs": "74db68737e226584d14f6cf97082fddd67411da5627df450226545f3b2025e82",
-    ".cursor/hooks/bkit-guardrails.cjs": "37fb1f183a34f00057019baa69f924d09d2dde5bd3a089745c993b25ed4da194",
+    ".codex/hooks/bkit-gateguard.cjs": "ff3abdb3c4e16df73a075be947241bf266bb9637d7b83970aa1d49bf7bafe429",
+    ".codex/hooks/bkit-guardrails.cjs": "1587c1cfdb1c141134c6da0eb45d9183a04ee0099c7be1d774b680596cae2e48",
+    ".cursor/hooks/bkit-gateguard.cjs": "8d2340d5393c4350f8a6a9d77cf483eb270f6c2408ef977463ea70c5251480be",
+    ".cursor/hooks/bkit-guardrails.cjs": "93697101419a329717a7d20f04bb5669c1a2a6a26fe07093133aa5ee996ef8dd",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
-    ".opencode/plugin/bkit-gateguard.js": "fd499238fc1696448bfb160e11e22dc83a69484a661d9e772ad915ac25d34c02",
+    ".opencode/plugin/bkit-gateguard.js": "11484f0bb05fa6c5017adbb68a7bc4ed071d296215d771b15682be685fd9282b",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
     "GEMINI.md": "8c0678246ecf16fb247790fd00bac67d3ff2084666c9b9637b7898d334f73cd4",
     ".claude/hooks/bkit-readguard.cjs": "937c7a16a032af8868a95832a1450e3ef9b311d2b022be591c4bab424a5c742d",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "91458a327dcfee4bc6ef5c1b5aedec7af0471c8708bc3ec0c35497c59eba9e30",
     ".opencode/agents/bkit-build-plan-tasks.md": "6d75c2003ddcb4509cd0c3db7e64f562e471ddecf0f8f42adc0da68ad3a03667",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff9df54095b115360f6c8c14da5a1f033955d9cabbae063ee80ec5f298c9520d",
-    ".opencode/plugin/bkit-guardrails.js": "d23e0b1693144648c8a84f658bec8648f6ec97b2935b83590f824839e7fd6813",
+    ".opencode/plugin/bkit-guardrails.js": "b357730631c469d6b9ff6165f43bbacda70a8d4fdd50c2c3238147279732c8c7",
     ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
   },
   "claudeAllowDerived": [
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 6b51867ae..775316792 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -186,7 +186,14 @@ const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 function isBkitRepo(root) {
   const pkg = path.join(root, "package.json");
   if (!fs.existsSync(pkg)) return false;
-  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+  } catch {
+    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    return false;
+  }
+  return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
 }
 
 function isTemplateCopy(filePath) {
@@ -505,14 +512,21 @@ function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
 // Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
 // relative to `root`, the evidence root the shell analysis used; they normalize to the same
 // absolute identity the edit tools record, so both channels share one warning. A shell
-// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+// edit is advisory only and never a new-file reuse check: the file may not exist yet. A target
+// whose block cannot be prepared gets none, so the caller's fetch note and notice still apply.
 function shellTargetBlocks(targets, root, sessionId, agentId) {
   const base = root || process.cwd();
   const sid = dedupKey(sessionId, agentId);
   const blocks = [];
   const seen = new Set();
   for (const t of targets || []) {
-    const prepared = prepareAdvice(t, sid, false, base);
+    let prepared;
+    try {
+      prepared = prepareAdvice(t, sid, false, base);
+    } catch {
+      // the per-file block is advisory: an unpreparable target is skipped, not fatal
+      continue;
+    }
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     // The record carries only the normalized path: the relative spelling is shell-local.
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index e910d5b98..f29f94617 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -179,7 +179,14 @@ const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 function isBkitRepo(root) {
   const pkg = path.join(root, "package.json");
   if (!fs.existsSync(pkg)) return false;
-  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+  } catch {
+    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    return false;
+  }
+  return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
 }
 
 function isTemplateCopy(filePath) {
@@ -498,14 +505,21 @@ function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
 // Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
 // relative to `root`, the evidence root the shell analysis used; they normalize to the same
 // absolute identity the edit tools record, so both channels share one warning. A shell
-// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+// edit is advisory only and never a new-file reuse check: the file may not exist yet. A target
+// whose block cannot be prepared gets none, so the caller's fetch note and notice still apply.
 function shellTargetBlocks(targets, root, sessionId, agentId) {
   const base = root || process.cwd();
   const sid = dedupKey(sessionId, agentId);
   const blocks = [];
   const seen = new Set();
   for (const t of targets || []) {
-    const prepared = prepareAdvice(t, sid, false, base);
+    let prepared;
+    try {
+      prepared = prepareAdvice(t, sid, false, base);
+    } catch {
+      // the per-file block is advisory: an unpreparable target is skipped, not fatal
+      continue;
+    }
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     // The record carries only the normalized path: the relative spelling is shell-local.
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 23017a717..d64f83225 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -200,7 +200,14 @@ const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 function isBkitRepo(root) {
   const pkg = path.join(root, "package.json");
   if (!fs.existsSync(pkg)) return false;
-  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+  } catch {
+    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    return false;
+  }
+  return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
 }
 
 function isTemplateCopy(filePath) {
@@ -519,14 +526,21 @@ function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
 // Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
 // relative to `root`, the evidence root the shell analysis used; they normalize to the same
 // absolute identity the edit tools record, so both channels share one warning. A shell
-// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+// edit is advisory only and never a new-file reuse check: the file may not exist yet. A target
+// whose block cannot be prepared gets none, so the caller's fetch note and notice still apply.
 function shellTargetBlocks(targets, root, sessionId, agentId) {
   const base = root || process.cwd();
   const sid = dedupKey(sessionId, agentId);
   const blocks = [];
   const seen = new Set();
   for (const t of targets || []) {
-    const prepared = prepareAdvice(t, sid, false, base);
+    let prepared;
+    try {
+      prepared = prepareAdvice(t, sid, false, base);
+    } catch {
+      // the per-file block is advisory: an unpreparable target is skipped, not fatal
+      continue;
+    }
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     // The record carries only the normalized path: the relative spelling is shell-local.
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 40b8b7af8..f783b4073 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -177,7 +177,14 @@ const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 function isBkitRepo(root) {
   const pkg = path.join(root, "package.json");
   if (!fs.existsSync(pkg)) return false;
-  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+  } catch {
+    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    return false;
+  }
+  return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
 }
 
 function isTemplateCopy(filePath) {
@@ -496,14 +503,21 @@ function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
 // Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
 // relative to `root`, the evidence root the shell analysis used; they normalize to the same
 // absolute identity the edit tools record, so both channels share one warning. A shell
-// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+// edit is advisory only and never a new-file reuse check: the file may not exist yet. A target
+// whose block cannot be prepared gets none, so the caller's fetch note and notice still apply.
 function shellTargetBlocks(targets, root, sessionId, agentId) {
   const base = root || process.cwd();
   const sid = dedupKey(sessionId, agentId);
   const blocks = [];
   const seen = new Set();
   for (const t of targets || []) {
-    const prepared = prepareAdvice(t, sid, false, base);
+    let prepared;
+    try {
+      prepared = prepareAdvice(t, sid, false, base);
+    } catch {
+      // the per-file block is advisory: an unpreparable target is skipped, not fatal
+      continue;
+    }
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     // The record carries only the normalized path: the relative spelling is shell-local.
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index 49dc0d64e..1ff8d3d1e 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -188,7 +188,14 @@ const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 function isBkitRepo(root) {
   const pkg = path.join(root, "package.json");
   if (!fs.existsSync(pkg)) return false;
-  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+  } catch {
+    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    return false;
+  }
+  return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
 }
 
 function isTemplateCopy(filePath) {
@@ -507,14 +514,21 @@ function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
 // Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
 // relative to `root`, the evidence root the shell analysis used; they normalize to the same
 // absolute identity the edit tools record, so both channels share one warning. A shell
-// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+// edit is advisory only and never a new-file reuse check: the file may not exist yet. A target
+// whose block cannot be prepared gets none, so the caller's fetch note and notice still apply.
 function shellTargetBlocks(targets, root, sessionId, agentId) {
   const base = root || process.cwd();
   const sid = dedupKey(sessionId, agentId);
   const blocks = [];
   const seen = new Set();
   for (const t of targets || []) {
-    const prepared = prepareAdvice(t, sid, false, base);
+    let prepared;
+    try {
+      prepared = prepareAdvice(t, sid, false, base);
+    } catch {
+      // the per-file block is advisory: an unpreparable target is skipped, not fatal
+      continue;
+    }
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     // The record carries only the normalized path: the relative spelling is shell-local.
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 3b97e4ac2..2d6445e33 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -167,7 +167,14 @@ const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 function isBkitRepo(root) {
   const pkg = path.join(root, "package.json");
   if (!fs.existsSync(pkg)) return false;
-  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+  } catch {
+    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    return false;
+  }
+  return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
 }
 
 function isTemplateCopy(filePath) {
@@ -486,14 +493,21 @@ function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
 // Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
 // relative to `root`, the evidence root the shell analysis used; they normalize to the same
 // absolute identity the edit tools record, so both channels share one warning. A shell
-// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+// edit is advisory only and never a new-file reuse check: the file may not exist yet. A target
+// whose block cannot be prepared gets none, so the caller's fetch note and notice still apply.
 function shellTargetBlocks(targets, root, sessionId, agentId) {
   const base = root || process.cwd();
   const sid = dedupKey(sessionId, agentId);
   const blocks = [];
   const seen = new Set();
   for (const t of targets || []) {
-    const prepared = prepareAdvice(t, sid, false, base);
+    let prepared;
+    try {
+      prepared = prepareAdvice(t, sid, false, base);
+    } catch {
+      // the per-file block is advisory: an unpreparable target is skipped, not fatal
+      continue;
+    }
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     // The record carries only the normalized path: the relative spelling is shell-local.
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 0747c04fb..9e8f70940 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -197,7 +197,14 @@ const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 function isBkitRepo(root) {
   const pkg = path.join(root, "package.json");
   if (!fs.existsSync(pkg)) return false;
-  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+  } catch {
+    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    return false;
+  }
+  return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
 }
 
 function isTemplateCopy(filePath) {
@@ -516,14 +523,21 @@ function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
 // Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
 // relative to `root`, the evidence root the shell analysis used; they normalize to the same
 // absolute identity the edit tools record, so both channels share one warning. A shell
-// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+// edit is advisory only and never a new-file reuse check: the file may not exist yet. A target
+// whose block cannot be prepared gets none, so the caller's fetch note and notice still apply.
 function shellTargetBlocks(targets, root, sessionId, agentId) {
   const base = root || process.cwd();
   const sid = dedupKey(sessionId, agentId);
   const blocks = [];
   const seen = new Set();
   for (const t of targets || []) {
-    const prepared = prepareAdvice(t, sid, false, base);
+    let prepared;
+    try {
+      prepared = prepareAdvice(t, sid, false, base);
+    } catch {
+      // the per-file block is advisory: an unpreparable target is skipped, not fatal
+      continue;
+    }
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     // The record carries only the normalized path: the relative spelling is shell-local.
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index e00570c40..c8e9f1f4d 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -172,7 +172,14 @@ const TEMPLATE_COPIES_DIR = ".bkit/templates/";
 function isBkitRepo(root) {
   const pkg = path.join(root, "package.json");
   if (!fs.existsSync(pkg)) return false;
-  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(pkg, "utf-8"));
+  } catch {
+    // an unreadable or unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    return false;
+  }
+  return parsed !== null && typeof parsed === "object" && parsed.name === "@cbartens/bkit";
 }
 
 function isTemplateCopy(filePath) {
@@ -491,14 +498,21 @@ function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
 // Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
 // relative to `root`, the evidence root the shell analysis used; they normalize to the same
 // absolute identity the edit tools record, so both channels share one warning. A shell
-// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+// edit is advisory only and never a new-file reuse check: the file may not exist yet. A target
+// whose block cannot be prepared gets none, so the caller's fetch note and notice still apply.
 function shellTargetBlocks(targets, root, sessionId, agentId) {
   const base = root || process.cwd();
   const sid = dedupKey(sessionId, agentId);
   const blocks = [];
   const seen = new Set();
   for (const t of targets || []) {
-    const prepared = prepareAdvice(t, sid, false, base);
+    let prepared;
+    try {
+      prepared = prepareAdvice(t, sid, false, base);
+    } catch {
+      // the per-file block is advisory: an unpreparable target is skipped, not fatal
+      continue;
+    }
     if (!prepared || seen.has(prepared.key)) continue;
     seen.add(prepared.key);
     // The record carries only the normalized path: the relative spelling is shell-local.
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index f702223f0..4afa3e76d 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -834,3 +834,6 @@
 {"schema":3,"ts":1797467293312,"firstTs":1797467293312,"updates":1,"kind":"deferral","key":"910-1014-gate-box-criterion-tracker-state","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-v2-reviewed.md § Out of Scope","docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-v2-reviewed.md § Open Questions & Assumptions Q5","https://github.com/cbartens/bkit/issues/1014","1014-workflow-gate-blocks-retired-with-the-boxes"],"type":"issue","category":"agentic","severity":"LOW","reason":"needs-decision","summary":"Whether issue 1014 marks its gate-box criterion done once the issue 910 build deletes unread gate boxes and retires their shared clauses waits on an owner decision.","description":"Decision needed: does the owner approval recorded for issue 1014 (`1014-workflow-gate-blocks-retired-with-the-boxes`) reach the issue 910 build, and is that part of issue 1014 then done? Options: A) issue 910 carries out the gate-box scope and the owner marks that criterion of 1014 done; B) the box deletions and clause retirement stay with the 1014 build, and issue 910 only adds the `steps gate` checks. The reviewed plan asks this as Q5 and recommends A.","status":"OPEN"}
 {"schema":3,"ts":1797477050866,"firstTs":1797464117239,"updates":2,"kind":"deferral","key":"995-oos-steps-finish-invocation-flag","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:record-910-owner-answers"},"references":["#995 § Open Questions (gap 5)","#910","docs/plans/202612/logs/995-hand-every-subagent/plan-v1-draft.md § Out of Scope",".bkit/core/engine/commands/workflow/lib.ts","910-steps-finish-records-invocation","docs/plans/202612/910-bookkeeping-engine-keeps-plan.md § Task 9"],"status":"CLOSED","type":"issue","category":"tooling","severity":"LOW","reason":"scope-declared","summary":"bkit steps finish taking --invocation stays out of the #995 plan; the plan hands ids to subagents only","description":"The #995 plan (Open Question Q1, default A) leaves `bkit steps finish` without an `--invocation` flag. Only `ledgers` and `runs` accept INVOCATION_FLAG today (lib.ts). Linking a finished step row to the invocation is engine bookkeeping, the theme of #910. Closed: the owner added the flag to #910 on 17 December 2026; Task 9 of the #910 plan builds it.","remediation":"Add `--invocation` to `bkit steps finish` under #910, or reopen in #995 if the owner answers Q1 with B."}
 {"schema":3,"ts":1797477050868,"firstTs":1797464117240,"updates":2,"kind":"deferral","key":"995-oos-repeated-run-context-flags","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:record-910-owner-answers"},"references":["#995 § Open Questions","audit-deterministic-bookkeeping-repeated-run-context-flags","docs/audits/202611/failures-20261116T065554Z.md failures-11","#910","docs/plans/202612/logs/995-hand-every-subagent/plan-v1-draft.md § Out of Scope","910-repeated-run-context-flags-dropped"],"status":"CLOSED","type":"issue","category":"tooling","severity":"LOW","reason":"scope-declared","summary":"The repeated --workflow/--step/--file flags on workflow commands (audit failures-11) stay out of #995; their nearest home is #910","description":"Audit finding failures-11 (LOW) names repeated run-context flags on workflow commands and gives #910 as the nearest home. The #995 plan (Open Question Q3, default A) changes what subagents receive, not the flags orchestrators pass. Closed: the owner keeps the 17 November decision — the id stays explicit on every call — so the repeated flags stay and no issue takes them (Owner, 17 December 2026).","remediation":"Carry the finding in #910."}
+{"schema":3,"ts":1797594273237,"firstTs":1797594273237,"updates":1,"kind":"deferral","key":"787-show-authoring-rules-challenge-low-bkit-core-opencode-plugin-bkit-guardrails-js-143-47b70add","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["787-show-authoring-rules"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A long OpenCode session (or an `opencode serve` process across sessions) keeps the full text of every distinct shell edit it held in memory for the life of the process, so heredoc-heavy edit sessions grow the host's heap without bound","description":"LOW build challenge finding at .bkit/core/.opencode/plugin/bkit-guardrails.js:143: A long OpenCode session (or an `opencode serve` process across sessions) keeps the full text of every distinct shell edit it held in memory for the life of the process, so heredoc-heavy edit sessions grow the host's heap without bound. Done when: The OpenCode guardrails plugin retains no per-call entry after a hold or retry, for example `adviseOnceDelivery` records into `agHandledDeliveries` only when a cleanup can consume it (`EDIT_TOOLS` in scope), or the record holds the signature's SHA-256 digest and is removed when no cleanup is scheduled. Antigravity's deduplicated GateGuard retry cleanup keeps passing.","source":".bkit/core/.opencode/plugin/bkit-guardrails.js:143","status":"OPEN"}
+{"schema":3,"ts":1797594273239,"firstTs":1797594273239,"updates":1,"kind":"deferral","key":"787-show-authoring-rules-challenge-low-bkit-core-opencode-plugin-bkit-guardrails-js-146-47ff55af","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["787-show-authoring-rules"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"On OpenCode a first `sed -i s/a/b/ src/z.ts` is held and does not run, yet the thrown reason opens with \"The command is allowed.\" and the checklist ends \"Advisory: proceed once satisfied.\", so a model that reads the top line can move on believing the edit was applied","description":"LOW build challenge finding at .bkit/core/.opencode/plugin/bkit-guardrails.js:146: On OpenCode a first `sed -i s/a/b/ src/z.ts` is held and does not run, yet the thrown reason opens with \"The command is allowed.\" and the checklist ends \"Advisory: proceed once satisfied.\", so a model that reads the top line can move on believing the edit was applied. Done when: Every hold that carries the shell-edit notice (OpenCode `edit` and fetch-plus-edit holds, and Antigravity through the same shared text) states plainly that this call did not run before or instead of \"The command is allowed.\", for example a reworded `AG_RETRY_SUFFIX` that says the call was held and did not run, while the shell sentence the parity test compares stays byte-identical across hosts.","source":".bkit/core/.opencode/plugin/bkit-guardrails.js:146","status":"OPEN"}
+{"schema":3,"ts":1797594273240,"firstTs":1797594273240,"updates":1,"kind":"deferral","key":"787-show-authoring-rules-challenge-low-bkit-core-hooks-antigravity-hook-js-291-7575242d","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["787-show-authoring-rules"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A long OpenCode session that writes files through heredocs keeps the full text of every distinct shell-edit command in the plugin's memory until the OpenCode server restarts, so the host's heap grows without bound","description":"LOW build challenge finding at .bkit/core/hooks/antigravity-hook.js:291: A long OpenCode session that writes files through heredocs keeps the full text of every distinct shell-edit command in the plugin's memory until the OpenCode server restarts, so the host's heap grows without bound. Done when: A `guardrails` call through `adviseOnceDelivery` leaves nothing in `agHandledDeliveries`. For example, the set records only `gateguard` deliveries, the one hook whose cleanup reads it, or it holds a digest that the cleanup deletes. The heap of one OpenCode plugin process then stays flat across distinct shell edits, and Antigravity's gateguard retry cleanup works as before.","source":".bkit/core/hooks/antigravity-hook.js:291","status":"OPEN"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 9d1e2f103..eec8b47b1 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -420,3 +420,4 @@
 {"schema":3,"ts":1797338136157,"firstTs":1797239739151,"updates":2,"kind":"failure","key":"runs-test-fs-cpsync-enoent-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gemini-4-neon"},"references":[".bkit/core/engine/commands/workflow/runs.test.ts:151","a61c513d7","952-stats-split-build","docs/plans/202612/logs/952-stats-split-build/build-group-gate-1-1.md"],"category":"testing","severity":"MEDIUM","status":"OPEN","summary":"runs.test.ts:151 (fs.cpSync(template.root, copy, { recursive: true })) intermittently throws ENOENT on .git/objects under heavy machine load during parallel vitest runs; seen again in #952 group 1 gate while passing in isolation and in the related stage of the same gate"}
 {"schema":3,"ts":1797588874036,"firstTs":1797588874036,"updates":1,"kind":"failure","key":"upgrade-rewrites-frozen-plan-log-links","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-1094"},"references":["docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md","531326d91","409aa8311","bbba06a90","770f64e56","1094"],"category":"install","severity":"MEDIUM","status":"OPEN","summary":"bkit upgrade rewrites docs/components.md#development-coordination links to docs/areas.md inside the committed plan log docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md in every checkout it runs in; steps finish then sweeps that other plan's file into unrelated build commits (#787 531326d91, #1238 bbba06a90/5d2aa578e), and a worker cannot undo it with git restore because the guard refuses it"}
 {"schema":3,"ts":1797588874037,"firstTs":1797588874037,"updates":1,"kind":"failure","key":"guard-decisions-apply-owner-variable-bypass","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-1094"},"references":[".bkit/core/hooks/guardrails-tiers.js:207","1121-enable-tracker-advisories","1094"],"category":"security","severity":"LOW","status":"OPEN","summary":"guardrails rule decisions-apply-owner matches the literal command words, so a worker ran bkit decisions apply --by=owner through a shell variable ($B) holding the bkit path and the guard did not fire; LOW under Agents mean well (deliberate route around a guard), fix placement awaiting owner (fold into #1234 or a new issue)"}
+{"schema":3,"ts":1797598547266,"firstTs":1797598547266,"updates":1,"kind":"failure","key":"workflow-command-tests-child-spawn-etimedout-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-opus-5-5"},"references":["787-show-authoring-rules",".bkit/core/engine/commands/workflow/workflows.test.ts",".bkit/core/engine/commands/workflow/tests-base.test.ts",".bkit/core/engine/commands/workflow/roadmap.test.ts",".bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts","vitest.child-deadline.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"bkit tests changed fails 115 workflow-command tests with child spawnSync ETIMEDOUT when the 1-minute load is 14 to 27","description":"In 787-show-authoring-rules group 10, bkit tests changed named workflows.test.ts (110 failed), shared-checkout.integration.test.ts (3), tests-base.test.ts (1) and roadmap.test.ts (1) after a hook-only change; failures were vitest.child-deadline.ts spawnSync ETIMEDOUT and follow-on undefined results. The tests-base and roadmap failures passed alone in 16s with no code change.","rootCause":"Probable: child git and node processes exceed the vitest child deadline under heavy parallel machine load; the gate's load wait admitted the run after 1200 s while load stayed above its limit. Not confirmed by instrumentation.","remediation":"Raise or scale the child deadline under load, or have the gate keep waiting instead of starting while load exceeds its limit."}
