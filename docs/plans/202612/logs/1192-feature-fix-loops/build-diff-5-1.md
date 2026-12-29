diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 98128affe..b9deb9bb4 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -5818,4 +5818,33 @@ describe("fix-loop tier raising and trend recording (#1192)", () => {
     const step2 = loop.slice(step2Idx);
     expect(step2).toContain("`LOOP_CHOSE` = `A) Stop`");
   });
+
+  it("debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds", () => {
+    const loop = section(workflow("debug"), /Loop Question/);
+    const step2Idx = loop.indexOf("\n2. Route");
+    const step3Idx = loop.indexOf("\n3. Ask");
+    expect(step2Idx).toBeGreaterThan(0);
+    expect(step3Idx).toBeGreaterThan(step2Idx);
+
+    const step1 = loop.slice(0, step2Idx);
+    const nonZeroIdx = step1.indexOf("exit non-zero");
+    expect(nonZeroIdx).toBeGreaterThan(0);
+    const beforeError = step1.slice(0, nonZeroIdx);
+    expect(beforeError).toMatch(
+      /Clear[^\n]*`LOOP_ROUTINE`[^\n]*`LOOP_RECOMMENDED`|Clear[^\n]*`LOOP_RECOMMENDED`[^\n]*`LOOP_ROUTINE`/i,
+    );
+    expect(step1).toMatch(/exit non-zero[^\n]*`LOOP_ASK`\s*=\s*false[^\n]*step 2/i);
+
+    const step2 = loop.slice(step2Idx, step3Idx);
+    const autoContinueLine = step2
+      .split("\n")
+      .find((line) =>
+        /`LOOP_RECOMMENDED`\s*=\s*`Try again`[^\n]*return to the calling step/i.test(line),
+      );
+    expect(autoContinueLine).toBeDefined();
+    expect(autoContinueLine).toMatch(/`LOOP_ASK`\s*=\s*false/);
+    expect(autoContinueLine).toMatch(/`LOOP_POINT`\s*=\s*`fix`/);
+    expect(autoContinueLine).toMatch(/`LOOP_LIMIT`\s*(?:≠|!=)\s*true/);
+    expect(step2).toContain("`LOOP_CHOSE` = `A) Stop`");
+  });
 });
diff --git a/.bkit/core/engine/render/hosts.test.ts b/.bkit/core/engine/render/hosts.test.ts
index 1c651b705..4965d1cf2 100644
--- a/.bkit/core/engine/render/hosts.test.ts
+++ b/.bkit/core/engine/render/hosts.test.ts
@@ -21,6 +21,7 @@ import {
   antigravityToolsBlock,
   OPENCODE_SESSION_PROMPT_ANCHOR,
   parseFrontmatter,
+  rewritePromptFrontmatter,
 } from "./hosts";
 import { formatModelPin, parseEffortMap } from "./models";
 import { applyCodexSkill } from "../install/modules/codex";
@@ -175,6 +176,82 @@ it("rewrites every normal and raised agent token on exit-11 re-ask invoke lines
   }
 });
 
+it("rewritePromptFrontmatter rejects line breaks and treats dollar replacement tokens literally", () => {
+  const basePrompt = "---\nname: bkit-base\nmodel: sonnet\neffort: medium\n---\nBody.\n";
+  const barePrompt = "---\ndescription: bare\n---\nBody.\n";
+
+  const badInputs: Array<{
+    prompt: string;
+    updates: { name: string; model?: string; effort?: string | null };
+    label: string;
+  }> = [
+    { prompt: basePrompt, updates: { name: "bkit-a\ninjected: true" }, label: "LF in name" },
+    { prompt: basePrompt, updates: { name: "bkit-a\rinjected: true" }, label: "CR in name" },
+    { prompt: basePrompt, updates: { name: "bkit-a\u0000bad" }, label: "NUL in name" },
+    {
+      prompt: barePrompt,
+      updates: { name: "bkit-a\ninjected: true" },
+      label: "LF in inserted name",
+    },
+    {
+      prompt: basePrompt,
+      updates: { name: "bkit-a", model: "opus\neffort: low" },
+      label: "LF in model",
+    },
+    {
+      prompt: basePrompt,
+      updates: { name: "bkit-a", model: "opus\rinjected: true" },
+      label: "CR in model",
+    },
+    {
+      prompt: basePrompt,
+      updates: { name: "bkit-a", model: "opus\u001b[31m" },
+      label: "ESC in model",
+    },
+    {
+      prompt: barePrompt,
+      updates: { name: "bkit-a", model: "opus\neffort: low" },
+      label: "LF in inserted model",
+    },
+    {
+      prompt: basePrompt,
+      updates: { name: "bkit-a", effort: "high\npermissionMode: bypass" },
+      label: "LF in effort",
+    },
+    {
+      prompt: basePrompt,
+      updates: { name: "bkit-a", effort: "high\rinjected: true" },
+      label: "CR in effort",
+    },
+    {
+      prompt: basePrompt,
+      updates: { name: "bkit-a", effort: "high\u0000" },
+      label: "NUL in effort",
+    },
+    {
+      prompt: barePrompt,
+      updates: { name: "bkit-a", effort: "high\ninjected: true" },
+      label: "LF in inserted effort",
+    },
+  ];
+
+  for (const { prompt, updates, label } of badInputs) {
+    expect(() => rewritePromptFrontmatter(prompt, updates), label).toThrow();
+  }
+
+  const literal = rewritePromptFrontmatter(basePrompt, {
+    name: "bkit-$&-$$-name",
+    model: "vendor/$&-$$-$'-model",
+    effort: "$&-$`-high",
+  });
+  expect(literal).toContain("name: bkit-$&-$$-name\n");
+  expect(literal).toContain("model: vendor/$&-$$-$'-model\n");
+  expect(literal).toContain("effort: $&-$`-high\n");
+  expect(literal).not.toContain("bkit-base");
+  expect(literal).not.toContain("sonnet");
+  expect(literal).not.toContain("medium");
+});
+
 describe("applyCodexAgent", () => {
   it("emits every field Codex requires", () => {
     const t = readToml(
diff --git a/.bkit/core/engine/render/hosts.ts b/.bkit/core/engine/render/hosts.ts
index 88b49fa0a..e80bfd7fc 100644
--- a/.bkit/core/engine/render/hosts.ts
+++ b/.bkit/core/engine/render/hosts.ts
@@ -250,6 +250,15 @@ export function applyOpencodeAgent(
   return newFm + afterFm;
 }
 
+function assertSafeFrontmatterValue(field: string, value: string): void {
+  for (let i = 0; i < value.length; i++) {
+    const code = value.charCodeAt(i);
+    if (code <= 0x1f || (code >= 0x7f && code <= 0x9f) || code === 0x2028 || code === 0x2029) {
+      throw new Error(`Invalid frontmatter ${field}: control characters are not allowed`);
+    }
+  }
+}
+
 /**
  * Rewrite `name`, and optionally `model` and `effort`, in a markdown prompt's YAML frontmatter
  * while preserving body, `tools`, `permissionMode`, `maxTurns`, `autoCompactWindow`, and other
@@ -259,6 +268,12 @@ export function rewritePromptFrontmatter(
   content: string,
   updates: { name: string; model?: string; effort?: string | null },
 ): string {
+  assertSafeFrontmatterValue("name", updates.name);
+  if (updates.model !== undefined) assertSafeFrontmatterValue("model", updates.model);
+  if (updates.effort !== undefined && updates.effort !== null) {
+    assertSafeFrontmatterValue("effort", updates.effort);
+  }
+
   const fmMatch = content.match(/^(---\r?\n)([\s\S]*?)(\r?\n---\r?\n?)/);
   if (!fmMatch) return content;
   const open = fmMatch[1]!;
@@ -268,22 +283,24 @@ export function rewritePromptFrontmatter(
   const eol = open.includes("\r\n") ? "\r\n" : "\n";
 
   fmBlock = /^name:\s*.*$/m.test(fmBlock)
-    ? fmBlock.replace(/^name:\s*.*$/m, `name: ${updates.name}`)
+    ? fmBlock.replace(/^name:\s*.*$/m, () => `name: ${updates.name}`)
     : `name: ${updates.name}${eol}${fmBlock}`;
 
   if (updates.model !== undefined) {
+    const model = updates.model;
     fmBlock = /^model:\s*.*$/m.test(fmBlock)
-      ? fmBlock.replace(/^model:\s*.*$/m, `model: ${updates.model}`)
-      : `${fmBlock}${eol}model: ${updates.model}`;
+      ? fmBlock.replace(/^model:\s*.*$/m, () => `model: ${model}`)
+      : `${fmBlock}${eol}model: ${model}`;
   }
 
   if (updates.effort !== undefined) {
     if (updates.effort === null) {
       fmBlock = fmBlock.replace(/^effort:\s*.*\r?\n?/m, "").replace(/\r?\n$/, "");
-    } else if (/^effort:\s*.*$/m.test(fmBlock)) {
-      fmBlock = fmBlock.replace(/^effort:\s*.*$/m, `effort: ${updates.effort}`);
     } else {
-      fmBlock = `${fmBlock}${eol}effort: ${updates.effort}`;
+      const effort = updates.effort;
+      fmBlock = /^effort:\s*.*$/m.test(fmBlock)
+        ? fmBlock.replace(/^effort:\s*.*$/m, () => `effort: ${effort}`)
+        : `${fmBlock}${eol}effort: ${effort}`;
     }
   }
 
diff --git a/.bkit/core/engine/render/models.test.ts b/.bkit/core/engine/render/models.test.ts
index f33d2801e..9d1ee30db 100644
--- a/.bkit/core/engine/render/models.test.ts
+++ b/.bkit/core/engine/render/models.test.ts
@@ -221,6 +221,50 @@ it("parseRaisedSubagents fails loudly when raised section or source agent pin is
   }
 });
 
+it("parseRaisedSubagents rejects path-traversing, non-bkit, or base-colliding raised agent names", () => {
+  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "raised-pins-names-"));
+  try {
+    const source = fs.readFileSync(path.join(getBkitDocsRoot(), "prompts.md"), "utf-8");
+    const withoutRaised = source.replace(
+      /^### Raised subagent pins\b[\s\S]*?(?=^#{1,3} |$(?![\s\S]))/m,
+      "",
+    );
+    const header =
+      "### Raised subagent pins\n\n| Base agent | Raised agent | Model pins from | Effort from |\n| --- | --- | --- | --- |\n";
+    const writeWithRaised = (tag: string, raisedName: string) => {
+      const row = `| \`bkit-build-plan-gaps-remediate\` | \`${raisedName}\` | \`bkit-build-plan-verify\` | \`bkit-plan-scope-check\` |\n`;
+      const file = path.join(dir, `${tag}.md`);
+      fs.writeFileSync(file, `${withoutRaised}\n${header}${row}`, "utf-8");
+      return file;
+    };
+
+    expect(
+      parseRaisedSubagents(writeWithRaised("valid", "bkit-build-plan-gaps-remediate-raised")),
+    ).toHaveLength(1);
+
+    const invalidRaisedNames = [
+      "../escape",
+      "bkit-../escape",
+      "bkit-dir/nested",
+      "bkit-dir\\nested",
+      "gaps-remediate-raised",
+      "Bkit-Upper-Raised",
+      "bkit-bad_underscore",
+      "bkit-has space",
+      "bkit-build-plan-verify",
+      "bkit-build-plan-gaps-remediate",
+    ];
+    for (const [index, raisedName] of invalidRaisedNames.entries()) {
+      expect(
+        () => parseRaisedSubagents(writeWithRaised(`bad-${index}`, raisedName)),
+        `expected rejection for raised agent name "${raisedName}"`,
+      ).toThrow();
+    }
+  } finally {
+    fs.rmSync(dir, { recursive: true, force: true });
+  }
+});
+
 it("extendLookupsWithRaised writes no variant for ollama raised twins", () => {
   const prompts = path.join(getBkitDocsRoot(), "prompts.md");
   const models = buildOpencodeModelLookup(prompts, "ollama");
diff --git a/.bkit/core/engine/render/models.ts b/.bkit/core/engine/render/models.ts
index aee394ba3..fe8b57e22 100644
--- a/.bkit/core/engine/render/models.ts
+++ b/.bkit/core/engine/render/models.ts
@@ -193,6 +193,7 @@ export type RaisedSubagentSpec = {
 };
 
 const EFFORT_LADDER = ["low", "medium", "high", "xhigh"] as const;
+const RAISED_AGENT_NAME_RE = /^bkit-[a-z0-9-]+$/;
 
 /**
  * Parse `### Raised subagent pins` in `prompts.md` strictly.
@@ -265,6 +266,11 @@ export function parseRaisedSubagents(promptsMdPath: string): RaisedSubagentSpec[
         `${LOG_PREFIX} Empty cell in ### Raised subagent pins in ${promptsMdPath}: ${trimmed}`,
       );
     }
+    if (!RAISED_AGENT_NAME_RE.test(raised)) {
+      throw new Error(
+        `${LOG_PREFIX} Invalid raised agent name "${raised}" in ### Raised subagent pins in ${promptsMdPath}`,
+      );
+    }
     if (seenBase.has(base) || seenRaised.has(raised)) {
       throw new Error(
         `${LOG_PREFIX} Duplicate raised subagent entry "${base}" / "${raised}" in ${promptsMdPath}`,
@@ -282,6 +288,11 @@ export function parseRaisedSubagents(promptsMdPath: string): RaisedSubagentSpec[
   const models = parseAnthropicModelLookup(promptsMdPath);
   const efforts = parseAgentEffortLookup(promptsMdPath);
   for (const spec of specs) {
+    if (models.has(spec.raised) || efforts.has(spec.raised)) {
+      throw new Error(
+        `${LOG_PREFIX} ### Raised subagent pins raised agent "${spec.raised}" collides with existing § Models entry in ${promptsMdPath}`,
+      );
+    }
     for (const ref of [spec.base, spec.modelFrom, spec.effortFrom]) {
       if (!models.has(ref) || !efforts.has(ref)) {
         throw new Error(
diff --git a/dist/render/hosts.js b/dist/render/hosts.js
index 381c36c54..083e74db6 100644
--- a/dist/render/hosts.js
+++ b/dist/render/hosts.js
@@ -232,12 +232,26 @@ export function applyOpencodeAgent(content, opencodeModelLookup, effortMap, prov
     newFm += "---\n";
     return newFm + afterFm;
 }
+function assertSafeFrontmatterValue(field, value) {
+    for (let i = 0; i < value.length; i++) {
+        const code = value.charCodeAt(i);
+        if (code <= 0x1f || (code >= 0x7f && code <= 0x9f) || code === 0x2028 || code === 0x2029) {
+            throw new Error(`Invalid frontmatter ${field}: control characters are not allowed`);
+        }
+    }
+}
 /**
  * Rewrite `name`, and optionally `model` and `effort`, in a markdown prompt's YAML frontmatter
  * while preserving body, `tools`, `permissionMode`, `maxTurns`, `autoCompactWindow`, and other
  * keys verbatim. Passing `effort: null` removes any `effort:` line.
  */
 export function rewritePromptFrontmatter(content, updates) {
+    assertSafeFrontmatterValue("name", updates.name);
+    if (updates.model !== undefined)
+        assertSafeFrontmatterValue("model", updates.model);
+    if (updates.effort !== undefined && updates.effort !== null) {
+        assertSafeFrontmatterValue("effort", updates.effort);
+    }
     const fmMatch = content.match(/^(---\r?\n)([\s\S]*?)(\r?\n---\r?\n?)/);
     if (!fmMatch)
         return content;
@@ -247,22 +261,23 @@ export function rewritePromptFrontmatter(content, updates) {
     const afterFm = content.slice(fmMatch[0].length);
     const eol = open.includes("\r\n") ? "\r\n" : "\n";
     fmBlock = /^name:\s*.*$/m.test(fmBlock)
-        ? fmBlock.replace(/^name:\s*.*$/m, `name: ${updates.name}`)
+        ? fmBlock.replace(/^name:\s*.*$/m, () => `name: ${updates.name}`)
         : `name: ${updates.name}${eol}${fmBlock}`;
     if (updates.model !== undefined) {
+        const model = updates.model;
         fmBlock = /^model:\s*.*$/m.test(fmBlock)
-            ? fmBlock.replace(/^model:\s*.*$/m, `model: ${updates.model}`)
-            : `${fmBlock}${eol}model: ${updates.model}`;
+            ? fmBlock.replace(/^model:\s*.*$/m, () => `model: ${model}`)
+            : `${fmBlock}${eol}model: ${model}`;
     }
     if (updates.effort !== undefined) {
         if (updates.effort === null) {
             fmBlock = fmBlock.replace(/^effort:\s*.*\r?\n?/m, "").replace(/\r?\n$/, "");
         }
-        else if (/^effort:\s*.*$/m.test(fmBlock)) {
-            fmBlock = fmBlock.replace(/^effort:\s*.*$/m, `effort: ${updates.effort}`);
-        }
         else {
-            fmBlock = `${fmBlock}${eol}effort: ${updates.effort}`;
+            const effort = updates.effort;
+            fmBlock = /^effort:\s*.*$/m.test(fmBlock)
+                ? fmBlock.replace(/^effort:\s*.*$/m, () => `effort: ${effort}`)
+                : `${fmBlock}${eol}effort: ${effort}`;
         }
     }
     return `${open}${fmBlock}${close}${afterFm}`;
diff --git a/dist/render/models.js b/dist/render/models.js
index 31ebd952a..f75f5c932 100644
--- a/dist/render/models.js
+++ b/dist/render/models.js
@@ -149,6 +149,7 @@ export function parseAgentEffortLookup(subagentsMdPath) {
     return parseModelLookupForColumn(subagentsMdPath, "Effort");
 }
 const EFFORT_LADDER = ["low", "medium", "high", "xhigh"];
+const RAISED_AGENT_NAME_RE = /^bkit-[a-z0-9-]+$/;
 /**
  * Parse `### Raised subagent pins` in `prompts.md` strictly.
  * Throws when the section, table, required columns, or referenced `§ Models` / `Effort` rows are missing,
@@ -212,6 +213,9 @@ export function parseRaisedSubagents(promptsMdPath) {
         if (!base || !raised || !modelFrom || !effortFrom) {
             throw new Error(`${LOG_PREFIX} Empty cell in ### Raised subagent pins in ${promptsMdPath}: ${trimmed}`);
         }
+        if (!RAISED_AGENT_NAME_RE.test(raised)) {
+            throw new Error(`${LOG_PREFIX} Invalid raised agent name "${raised}" in ### Raised subagent pins in ${promptsMdPath}`);
+        }
         if (seenBase.has(base) || seenRaised.has(raised)) {
             throw new Error(`${LOG_PREFIX} Duplicate raised subagent entry "${base}" / "${raised}" in ${promptsMdPath}`);
         }
@@ -225,6 +229,9 @@ export function parseRaisedSubagents(promptsMdPath) {
     const models = parseAnthropicModelLookup(promptsMdPath);
     const efforts = parseAgentEffortLookup(promptsMdPath);
     for (const spec of specs) {
+        if (models.has(spec.raised) || efforts.has(spec.raised)) {
+            throw new Error(`${LOG_PREFIX} ### Raised subagent pins raised agent "${spec.raised}" collides with existing § Models entry in ${promptsMdPath}`);
+        }
         for (const ref of [spec.base, spec.modelFrom, spec.effortFrom]) {
             if (!models.has(ref) || !efforts.has(ref)) {
                 throw new Error(`${LOG_PREFIX} ### Raised subagent pins references unknown agent "${ref}" in ${promptsMdPath}`);
