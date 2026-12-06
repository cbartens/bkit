diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 2e4176a2e..c50800c1b 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -2559,7 +2559,7 @@ function shellEditAdvisory(ev) {
     named
       ? `bkit guardrails: this command edits files through the shell (targets: ${shown.join(", ")}${more > 0 ? ` and ${more} more` : ""}). The command is allowed.`
       : "bkit guardrails: this command may edit files through the shell. The command is allowed.",
-    "Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.",
+    "Pre-edit gates see only the edit and write tools, so none of them checked this command.",
   ];
   if (ev.uncertain.length > 0) {
     lines.push(
diff --git a/.bkit/core/engine/audits/repo/agent-wording.test.ts b/.bkit/core/engine/audits/repo/agent-wording.test.ts
index 5a5016b41..0fee8b69d 100644
--- a/.bkit/core/engine/audits/repo/agent-wording.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-wording.test.ts
@@ -10,6 +10,7 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { describe, expect, it } from "vitest";
+import { HOOK_SOURCES } from "../../tools/instructions-sources";
 
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 const CORE = ".bkit/core";
@@ -108,6 +109,88 @@ const TAMPER_EXEMPT: Exemption[] = [
   },
 ];
 
+/** Every file under `dir` (relative to the repo root) with one of `exts`, sorted. */
+function filesUnder(dir: string, exts: string[], skip: (rel: string) => boolean): string[] {
+  const abs = path.join(REPO_ROOT, dir);
+  if (!fs.existsSync(abs)) return [];
+  const out: string[] = [];
+  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
+    const rel = `${dir}/${entry.name}`;
+    if (skip(rel)) continue;
+    if (entry.isDirectory()) out.push(...filesUnder(rel, exts, skip));
+    else if (exts.some((e) => entry.name.endsWith(e))) out.push(rel);
+  }
+  return out.sort();
+}
+
+const NOT_SOURCE = (rel: string): boolean =>
+  /\.test\.ts$/.test(rel) || /(^|\/)(__fixtures__|__snapshots__|node_modules)(\/|$)/.test(rel);
+
+/** The hook and engine sources: hook files, the `HOOK_SOURCES` list, and engine TypeScript. */
+function hookAndEngineSources(): Source[] {
+  const rels = new Set<string>([
+    ...filesUnder(`${CORE}/hooks`, [".js"], NOT_SOURCE),
+    ...HOOK_SOURCES,
+    ...filesUnder(`${CORE}/engine`, [".ts"], NOT_SOURCE),
+  ]);
+  return [...rels]
+    .filter((rel) => fs.existsSync(path.join(REPO_ROOT, rel)))
+    .sort()
+    .map((rel) => ({ rel, lines: readLines(rel) }));
+}
+
+const HOOK_GET_AROUND_EXEMPT: Exemption[] = [
+  {
+    rel: `${CORE}/engine/install/cloud-env.ts`,
+    line: /\bgets past a host\b/i,
+    why: "a Codex network setting gets past a host: the sentence is about a setting, not an agent dodging a check",
+  },
+];
+
+const UNTRUSTED_FENCE_EXEMPT: Exemption[] = [
+  {
+    rel: `${CORE}/engine/commands/workflow/context.ts`,
+    line: /forged|smuggl/i,
+    why: "untrusted-content fence text, about injected input",
+  },
+  {
+    rel: `${CORE}/engine/commands/workflow/summary.ts`,
+    line: /forged|smuggl/i,
+    why: "untrusted-content fence text, about injected input",
+  },
+];
+
+/** The installed copies this checkout carries, with the rules file cut to its managed block. */
+function installedSources(): Source[] {
+  const out: Source[] = [
+    {
+      rel: ".agents/rules.md",
+      lines: readLines(".agents/rules.md", "<!-- bkit:start -->", "<!-- bkit:end -->"),
+    },
+  ];
+  const dirs = [
+    ".agents/plugins/bkit",
+    ".claude/agents",
+    ".claude/commands",
+    ".claude/hooks",
+    ".codex/agents",
+    ".codex/hooks",
+    ".cursor/agents",
+    ".cursor/hooks",
+    ".opencode/agents",
+    ".opencode/commands",
+    ".opencode/plugin",
+  ];
+  const files = [
+    ...dirs.flatMap((d) => filesUnder(d, [".md", ".js", ".cjs", ".toml", ".mdc"], NOT_SOURCE)),
+    ".bkit/authoring.md",
+    ".bkit/jsonl.md",
+    ".bkit/workflows.md",
+  ];
+  for (const rel of files) out.push({ rel, lines: readLines(rel) });
+  return out;
+}
+
 describe("agent wording", () => {
   it("markdown sources never say an agent gets around or past a check", () => {
     const hits = findHits(markdownSources(), /\bget(s|ting)? (around|past)\b/i, GET_AROUND_EXEMPT);
@@ -150,4 +233,33 @@ describe("agent wording", () => {
     );
     expect(hits).toEqual([]);
   });
+
+  it("hook and engine sources never say an agent gets around or past a check", () => {
+    const hits = findHits(
+      hookAndEngineSources(),
+      /\bget(s|ting)? (around|past)\b/i,
+      HOOK_GET_AROUND_EXEMPT,
+    );
+    expect(hits).toEqual([]);
+  });
+
+  it("engine sources never call a refused input forged or smuggled", () => {
+    const engine = hookAndEngineSources().filter((s) => s.rel.startsWith(`${CORE}/engine/`));
+    const hits = [/\bforged\b/i, /\bsmuggl\w*/i].flatMap((p) =>
+      findHits(engine, p, UNTRUSTED_FENCE_EXEMPT),
+    );
+    expect(hits).toEqual([]);
+  });
+
+  it("installed copies in this checkout carry none of the swept phrases", () => {
+    const patterns = [
+      /\bget(s|ting)? (around|past)\b/i,
+      /\bfake subagents?\b|\bnot compliance\b/i,
+      /\bbypass(es|ing)? (a |the )?(pre-edit )?gates?\b/i,
+      /\bfakes the owner/i,
+    ];
+    const sources = installedSources();
+    const hits = patterns.flatMap((p) => findHits(sources, p, GET_AROUND_EXEMPT));
+    expect(hits).toEqual([]);
+  });
 });
diff --git a/.bkit/core/engine/commands/install/install.ts b/.bkit/core/engine/commands/install/install.ts
index 1f6c399f0..d5faa4ccf 100644
--- a/.bkit/core/engine/commands/install/install.ts
+++ b/.bkit/core/engine/commands/install/install.ts
@@ -146,7 +146,7 @@ function section(parent: Record<string, unknown>, key: string): Record<string, u
  *  3. null — caller falls back to the install default so the model lookup still resolves.
  *
  * The manifest value is validated against the allowlist so a hand-edited package.json cannot
- * smuggle an unsupported provider into the render path.
+ * send an unsupported provider into the render path.
  */
 export function detectOpencodeProvider(cwd: string): string | null {
   const stored = readBkitConfig(cwd).opencodeProvider;
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index 62959c88d..7d3871dce 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -764,7 +764,7 @@ function rebuildInvocation(cwd: string, id: string): boolean {
 }
 
 /**
- * Resolve `--invocation` against the outbox and refuse (exit 2) a forged, unissued,
+ * Resolve `--invocation` against the outbox and refuse (exit 2) a malformed, unissued,
  * other-checkout or stale id, and any asserted `--workflow`, `--step`, `--agent` or
  * `--file` that disagrees with it. A run-scoped id is stale once a newer run of its
  * workflow has started.
diff --git a/.bkit/core/hooks/guardrails-shell.js b/.bkit/core/hooks/guardrails-shell.js
index d606cbba2..5ef3a9932 100644
--- a/.bkit/core/hooks/guardrails-shell.js
+++ b/.bkit/core/hooks/guardrails-shell.js
@@ -466,7 +466,7 @@ function shellEditAdvisory(ev) {
     named
       ? `bkit guardrails: this command edits files through the shell (targets: ${shown.join(", ")}${more > 0 ? ` and ${more} more` : ""}). The command is allowed.`
       : "bkit guardrails: this command may edit files through the shell. The command is allowed.",
-    "Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.",
+    "Pre-edit gates see only the edit and write tools, so none of them checked this command.",
   ];
   if (ev.uncertain.length > 0) {
     lines.push(
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 070843975..adc28fbf3 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9483,7 +9483,7 @@ bkit guardrails: this command edits files through the shell (targets: ${ev.targe
 
 bkit guardrails: this command may edit files through the shell. The command is allowed.
 
-Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.
+Pre-edit gates see only the edit and write tools, so none of them checked this command.
 ```
 
 ### guardrails-force-push
diff --git a/.bkit/version b/.bkit/version
index 0ce275e92..93e4303c8 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -215,12 +215,12 @@
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "7d10eec310a97648f5756de344e3dd2afa3176bf19f28d2570f46d6badeb34ae",
-    ".claude/hooks/bkit-guardrails.cjs": "05510a88f80be5c3f836965f3b07884dcf8f8e97c5ea6c6a74871902c0656712",
+    ".claude/hooks/bkit-guardrails.cjs": "cffb5e1379b00354a7eec9ffc99760c86b6aacf27d659af7188e86bd5fe0fc9c",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
     ".codex/hooks/bkit-gateguard.cjs": "6d372577c600b88268636a6a037b0fdb7ea934a5421c65d42d03cb53085a904e",
-    ".codex/hooks/bkit-guardrails.cjs": "93e95932e095e78ac6c8f36e6876da97f518d34cd941a098c0f902fd619e3482",
+    ".codex/hooks/bkit-guardrails.cjs": "7c06f89ffe4285c4536dcb8adb09508963e04125aca1cf16d5bcce0ad48b9cec",
     ".cursor/hooks/bkit-gateguard.cjs": "c9340dc3743ba4e36bd1e612ea8118edd9f82dcf843c054d68ee998069a640d0",
-    ".cursor/hooks/bkit-guardrails.cjs": "8012747b1b204b2f9a9521e0db213d1629de296e8e9b5598b04ad5c4a1525eac",
+    ".cursor/hooks/bkit-guardrails.cjs": "77679b475c6503dff4a133be57b4bceb8ff719534521226cef96cf8e93f4d5b9",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
     ".opencode/plugin/bkit-gateguard.js": "64fbc0d4faa586ff30a75556ed97a14a6ff465bbd3afda6dec05e38c7455c2f4",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "1822fd63fcaf77923294c95128e203fa5f774430e914a3686d9500ec1ae23348",
     ".opencode/agents/bkit-build-plan-tasks.md": "867b8a91a95b475f989a31a5732eb8410640fdb1246fb4e3013491578b71b1a3",
     ".codex/agents/bkit-build-plan-tasks.toml": "f184102aed472a2880257ed4bf704dd2b1ac0d06dbcf5188353aa3f3d3fd7969",
-    ".opencode/plugin/bkit-guardrails.js": "13ea7c08ae4fea858677b84696fd093f3d4d81f9174d8e18d9fbcf81c0af8222"
+    ".opencode/plugin/bkit-guardrails.js": "8fdcafa81c94c7e6836d82ae2721a381600fc6a005c23d2c2c199a9176f42dc3"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index e651ea59c..4fb84af96 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -2560,7 +2560,7 @@ function shellEditAdvisory(ev) {
     named
       ? `bkit guardrails: this command edits files through the shell (targets: ${shown.join(", ")}${more > 0 ? ` and ${more} more` : ""}). The command is allowed.`
       : "bkit guardrails: this command may edit files through the shell. The command is allowed.",
-    "Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.",
+    "Pre-edit gates see only the edit and write tools, so none of them checked this command.",
   ];
   if (ev.uncertain.length > 0) {
     lines.push(
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index c3e4b21b2..bd7e324c9 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -2558,7 +2558,7 @@ function shellEditAdvisory(ev) {
     named
       ? `bkit guardrails: this command edits files through the shell (targets: ${shown.join(", ")}${more > 0 ? ` and ${more} more` : ""}). The command is allowed.`
       : "bkit guardrails: this command may edit files through the shell. The command is allowed.",
-    "Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.",
+    "Pre-edit gates see only the edit and write tools, so none of them checked this command.",
   ];
   if (ev.uncertain.length > 0) {
     lines.push(
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index e1edffc7e..d2786fc09 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -2548,7 +2548,7 @@ function shellEditAdvisory(ev) {
     named
       ? `bkit guardrails: this command edits files through the shell (targets: ${shown.join(", ")}${more > 0 ? ` and ${more} more` : ""}). The command is allowed.`
       : "bkit guardrails: this command may edit files through the shell. The command is allowed.",
-    "Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.",
+    "Pre-edit gates see only the edit and write tools, so none of them checked this command.",
   ];
   if (ev.uncertain.length > 0) {
     lines.push(
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 0efde26a6..7d110c534 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -2030,7 +2030,7 @@ function shellEditAdvisory(ev) {
     named
       ? `bkit guardrails: this command edits files through the shell (targets: ${shown.join(", ")}${more > 0 ? ` and ${more} more` : ""}). The command is allowed.`
       : "bkit guardrails: this command may edit files through the shell. The command is allowed.",
-    "Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.",
+    "Pre-edit gates see only the edit and write tools, so none of them checked this command.",
   ];
   if (ev.uncertain.length > 0) {
     lines.push(
diff --git a/dist/commands/install/install.js b/dist/commands/install/install.js
index 824cb457d..a2a218a37 100644
--- a/dist/commands/install/install.js
+++ b/dist/commands/install/install.js
@@ -111,7 +111,7 @@ function section(parent, key) {
  *  3. null — caller falls back to the install default so the model lookup still resolves.
  *
  * The manifest value is validated against the allowlist so a hand-edited package.json cannot
- * smuggle an unsupported provider into the render path.
+ * send an unsupported provider into the render path.
  */
 export function detectOpencodeProvider(cwd) {
     const stored = readBkitConfig(cwd).opencodeProvider;
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index decd476b2..59b3afc91 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -553,7 +553,7 @@ function rebuildInvocation(cwd, id) {
     return false;
 }
 /**
- * Resolve `--invocation` against the outbox and refuse (exit 2) a forged, unissued,
+ * Resolve `--invocation` against the outbox and refuse (exit 2) a malformed, unissued,
  * other-checkout or stale id, and any asserted `--workflow`, `--step`, `--agent` or
  * `--file` that disagrees with it. A run-scoped id is stale once a newer run of its
  * workflow has started.
