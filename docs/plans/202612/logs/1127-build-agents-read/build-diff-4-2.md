diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index 929350323..709e62f07 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -83,9 +83,9 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index a52113de5..519c6a147 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -90,8 +90,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - `DONE` log lines hand work to verify.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
index 92b777c78..1889e5bb2 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
@@ -71,8 +71,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 618b95ab0..558d2a7fc 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -37,7 +37,9 @@ it("bkit-build-install-skills maps Skills by Group and build code-writing prompt
     const text = prompt(name);
     expect(text).toContain("Skills to read");
     expect(text).toContain("SKILL — read:");
-    expect(text).toMatch(/not yet logged|already logged/);
+    expect(text).not.toMatch(/not yet logged|already logged/);
+    expect(text).toMatch(/each invocation|every invocation/i);
+    expect(text).toMatch(/even when[^\n]*logged/i);
     expect(text).toMatch(/linked[\s\S]*\.md|\.md[\s\S]*linked/);
     expect(text).toContain("**External skills:");
     expect(text).not.toMatch(/^\s*- \*\*Skills:\*\*/m);
@@ -47,6 +49,39 @@ it("bkit-build-install-skills maps Skills by Group and build code-writing prompt
   expect(remediation).toContain("Skills by Group");
 });
 
+it("build writers re-read briefed skills in each fresh invocation", () => {
+  const writers = [
+    "bkit-build-plan-tests",
+    "bkit-build-plan-tasks",
+    "bkit-build-plan-gaps-remediate",
+  ];
+  const files = [
+    ...writers.map((name) => `.bkit/core/prompts/${name}.md`),
+    ...writers.flatMap((name) => [
+      `.claude/agents/${name}.md`,
+      `.cursor/agents/${name}.md`,
+      `.opencode/agents/${name}.md`,
+      `.codex/agents/${name}.toml`,
+      `.agents/plugins/bkit/agents/${name}.md`,
+    ]),
+  ];
+  const clause = fs
+    .readFileSync(path.join(REPO_ROOT, ".bkit/instructions.md"), "utf-8")
+    .split("### build-skill-reads")[1]!
+    .split("\n### ")[0]!;
+  const texts = [
+    ...files.map((file) => [file, fs.readFileSync(path.join(REPO_ROOT, file), "utf-8")] as const),
+    [".bkit/instructions.md build-skill-reads", clause] as const,
+  ];
+  for (const [file, scope] of texts) {
+    // A skill path an earlier invocation logged is read again; no skip-if-logged wording.
+    expect(scope, `${file} skips logged paths`).not.toMatch(/not yet logged|already logged/);
+    expect(scope, `${file} each invocation`).toMatch(/each invocation|every invocation/i);
+    expect(scope, `${file} even when logged`).toMatch(/even when[^\n]*logged/i);
+    expect(scope, `${file} read before edit`).toContain("Skills to read");
+  }
+});
+
 it("bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md", () => {
   const source = fs.readFileSync(
     path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
diff --git a/.bkit/core/engine/commands/workflow/context.test.ts b/.bkit/core/engine/commands/workflow/context.test.ts
index cd1644f38..a71b8aaad 100644
--- a/.bkit/core/engine/commands/workflow/context.test.ts
+++ b/.bkit/core/engine/commands/workflow/context.test.ts
@@ -1917,6 +1917,32 @@ describe("bkit context brief", () => {
     }
   });
 
+  it("keeps skill paths from a titled group line and warns when Skills by Group has no parseable line", async () => {
+    const { dir, plan, logs } = setupWithTests("titled-skill-group");
+    const skill = ".agents/skills/vitest/SKILL.md";
+    fs.mkdirSync(path.join(dir, path.dirname(skill)), { recursive: true });
+    fs.writeFileSync(path.join(dir, skill), "# Vitest\n");
+    fs.writeFileSync(
+      path.join(logs, "build-install-skills.md"),
+      `## Skills by Group\n\n- Group 2 (Engine): \`${skill}\`\n`,
+    );
+    const titled = await run(["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`], dir);
+    expect(titled.code).toBe(0);
+    expect(titled.json.skills).toEqual([skill]);
+    expect(titled.err).not.toContain("build-install-skills.md");
+    fs.writeFileSync(
+      path.join(logs, "build-install-skills.md"),
+      "## Skills by Group\n\n- Engine stuff without a group number\n",
+    );
+    const unparsed = await run(["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`], dir);
+    expect(unparsed.code).toBe(0);
+    expect(unparsed.json.skills).toEqual([]);
+    expect(unparsed.err).toContain("build-install-skills.md");
+    fs.writeFileSync(path.join(logs, "build-install-skills.md"), "## Newly Installed\n\nNone.\n");
+    const missing = await run(["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`], dir);
+    expect(missing.err).toContain("build-install-skills.md");
+  });
+
   it("writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md", async () => {
     for (const mapping of ["- Group 2: None.", "- Group 1: None."]) {
       const { dir, plan, logs } = setupWithTests(`empty-skills-${mapping.includes("2")}`);
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index ebf0c3225..2a25afa2b 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -1197,12 +1197,15 @@ function nextBriefPath(dir: string, group: number, prefix = "build-brief"): stri
 export const plannedTests = (tasks: PlanTaskBlock[]) =>
   tasks.flatMap((t) => (t.testFirst?.tests ?? []).map((x) => ({ task: t.task, ...x })));
 
+/** A `## Skills by Group` mapping line: `- Group 2: ...`, `- Group 2 (Engine): ...` or `- TASK GROUP 2: ...`. */
+export const SKILL_GROUP_LINE = /^- (?:TASK )?GROUP (\d+)\b[^:]*:\s*(.*)$/i;
+
 /** Existing non-workflow skill files explicitly mapped to each task group. */
 export function parseGroupSkills(installLogText: string, top: string): Map<number, string[]> {
   const groups = new Map<number, string[]>();
   const section = installLogText.split(/^## Skills by Group\s*$/m)[1]?.split(/^## /m)[0] ?? "";
   for (const line of section.split("\n")) {
-    const group = /^- Group (\d+):\s*(.*)$/.exec(line);
+    const group = SKILL_GROUP_LINE.exec(line);
     if (!group) continue;
     const skills = groups.get(Number(group[1])) ?? [];
     for (const rel of group[2]!.split(/[\s,`]+/)) {
@@ -1756,6 +1759,10 @@ export const contextCommand: CommandSpec = {
           skillsRecorded ? fs.readFileSync(installFile, "utf-8") : "",
           top,
         );
+        if (skillsRecorded && groupSkills.size === 0)
+          ctx.log(
+            `WARNING ${installFile}: no parseable "- Group N: ..." line under ## Skills by Group — briefs give no skills to read`,
+          );
         const done = loggedDone(dir);
         const isDone = (t: PlanTaskBlock) => t.done || done.has(t.task);
         const group =
diff --git a/.bkit/core/engine/commands/workflow/skills.test.ts b/.bkit/core/engine/commands/workflow/skills.test.ts
index adea2dd2c..79b69b728 100644
--- a/.bkit/core/engine/commands/workflow/skills.test.ts
+++ b/.bkit/core/engine/commands/workflow/skills.test.ts
@@ -604,3 +604,63 @@ describe("helpers", () => {
     expect(installedSkills(cwd, () => undefined)).toEqual(["one"]);
   });
 });
+
+it("counts a pinned install bullet whose skill id contains spaces as an earlier install", () => {
+  expect(
+    [
+      ...priorBuildInstalls(
+        [
+          "## Newly Installed",
+          "- `.agents/skills/hook-development/` — `anthropics/claude-code@Hook Development`",
+          "  - `.agents/skills/indented-one/` — `anthropics/claude-code@Indented One`",
+          "- `.agents/skills/no-slash` — `anthropics/claude-code@No Slash`",
+          "- `.agents/skills/plain/` — `anthropics/claude-code@plain`",
+          "Installed `.agents/skills/prose/` for `anthropics/claude-code@Prose Skill`.",
+          "- `hook-slug` — `anthropics/claude-code@Hook Slug`",
+        ].join("\n"),
+      ),
+    ].sort(),
+  ).toEqual(["hook-development", "plain"]);
+});
+
+it("marks a pruned skill without a recommendation row as not evaluated", async () => {
+  const cwd = checkout({ folders: ["read-me"] });
+  skillLog(
+    cwd,
+    "1127-example",
+    "build-plan-tasks-1-log.md",
+    "SKILL — read: `.agents/skills/read-me/SKILL.md`\n",
+  );
+  const r = await skillReport(cwd, "prune");
+  expect(r.code).toBe(0);
+  expect(r.json.removed).toEqual(["read-me"]);
+  const row = r.text.split("\n").find((line) => line.startsWith("| read-me |"));
+  expect(row).toBeDefined();
+  expect(row).toMatch(/\| pruned \| not evaluated \|/);
+  expect(row).toMatch(/recommend/);
+  expect(row).not.toContain("don't promote");
+  expect(row).not.toContain("recommend permanent");
+});
+
+it("keeps pruned rows from a padded report on resume", async () => {
+  const cwd = checkout({ folders: [] });
+  skillLog(
+    cwd,
+    "1127-example",
+    "ship-prune-skills.md",
+    [
+      "## Pruned Skills",
+      "",
+      "<!-- prettier-ignore -->",
+      "| Skill  | Status                   | Recommendation       | Reason            |",
+      "| ------ | ------------------------ | -------------------- | ----------------- |",
+      "| a-good | pruned                   | recommend permanent  | read by earlier   |",
+      "",
+    ].join("\n"),
+  );
+  const r = await skillReport(cwd, "recommend");
+  expect(r.code).toBe(0);
+  expect(r.text).toContain("| a-good | pruned | recommend permanent | read by earlier |");
+  expect(r.text).not.toContain("None.");
+  expect(r.text).toMatch(/<!-- prettier-ignore -->\n\| Skill \|/);
+});
diff --git a/.bkit/core/engine/commands/workflow/skills.ts b/.bkit/core/engine/commands/workflow/skills.ts
index 51af7211d..820c5d06c 100644
--- a/.bkit/core/engine/commands/workflow/skills.ts
+++ b/.bkit/core/engine/commands/workflow/skills.ts
@@ -55,7 +55,7 @@ export function priorBuildInstalls(text: string): Set<string> {
   const section = text.split(/^## Newly Installed\s*$/m)[1]?.split(/^## /m)[0] ?? "";
   const names = new Set<string>();
   for (const line of section.split("\n")) {
-    const m = /^- `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/` — `[^`\s]+@[^`\s]+`/.exec(
+    const m = /^- `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/` — `[^`\s]+@[^`]+`/.exec(
       line,
     );
     if (m) names.add(m[1]!);
@@ -111,7 +111,7 @@ function reportRows(file: string): Recommendation[] {
     .split("\n")
     .flatMap((line) => {
       const m =
-        /^\| `?([A-Za-z0-9._-]+)`? \| (installed|pruned|failed \(still installed\)) \| ([^|]+) \| ([^|]+) \|$/.exec(
+        /^\| *`?([A-Za-z0-9._-]+)`? *\| *(installed|pruned|failed \(still installed\)) *\| *([^|]+?) *\| *([^|]+?) *\|$/.exec(
           line,
         );
       return m
@@ -139,6 +139,7 @@ function writeReport(file: string, rows: Recommendation[]) {
     [
       "## Pruned Skills",
       "",
+      "<!-- prettier-ignore -->",
       "| Skill | Status | Recommendation | Reason |",
       "| --- | --- | --- | --- |",
       ...rows.map((r) => `| ${r.skill} | ${r.status} | ${r.recommendation} | ${r.reason} |`),
@@ -302,8 +303,14 @@ export const skillsCommand: CommandSpec = {
           const artifact = path.resolve(ctx.cwd, ctx.flags.artifact);
           const rows = new Map(reportRows(artifact).map((r) => [r.skill, r]));
           for (const skill of [...removed, ...failed]) {
-            const row =
-              rows.get(skill) ?? evaluateUnlistedSkills([skill], new Map(), new Map())[0]!;
+            const row = rows.get(skill) ?? {
+              skill,
+              status: "installed",
+              recommendation: "not evaluated",
+              reason: "no recommendation was recorded; run skills recommend before prune",
+              priorBuilds: [],
+              readLogs: [],
+            };
             rows.set(skill, {
               ...row,
               status: removed.includes(skill) ? "pruned" : "failed (still installed)",
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 04044b0b1..536c99891 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -20,6 +20,7 @@ import {
   type RerunFrom,
 } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
+import { SKILL_GROUP_LINE } from "./context.js";
 import type { UnfilledProjectDoc } from "../../checks/after/tools.js";
 import { SETTLE_POINTS } from "../../shared/settings.js";
 import { managerUnstickEpisodes, type StatusRow } from "../../ledgers/status.js";
@@ -1269,7 +1270,7 @@ export function buildSummary(input: SummaryInput): Summary {
         if (install) {
           const section = text.split(/^## Skills by Group\s*$/m)[1]?.split(/^## /m)[0] ?? "";
           for (const line of section.split("\n")) {
-            const mapping = /^- Group (\d+):\s*(.*)$/.exec(line);
+            const mapping = SKILL_GROUP_LINE.exec(line);
             if (!mapping) continue;
             const entry = evidence(mapping[1]!);
             for (const skill of mapping[2]!.split(/[\s,`]+/))
diff --git a/.bkit/core/engine/render/hosts.test.ts b/.bkit/core/engine/render/hosts.test.ts
index 411ef1562..1e281e08d 100644
--- a/.bkit/core/engine/render/hosts.test.ts
+++ b/.bkit/core/engine/render/hosts.test.ts
@@ -60,6 +60,16 @@ it("renders column-zero skill read examples and scoped read instructions for eve
         /(?:never|not) (?:execute|run)[^\n]*script|scripts?[^\n]*(?:never|not) (?:executed|run)/i,
       );
       expect(unescaped, `${name} one linked file`).toMatch(/at most one[^\n]*linked/i);
+      // A fresh invocation re-reads every briefed skill, even one an earlier invocation logged.
+      expect(unescaped, `${name} re-read in each invocation`).toMatch(
+        /before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged/i,
+      );
+      expect(unescaped, `${name} one log line per path per invocation`).toMatch(
+        /one line per path per invocation/i,
+      );
+      expect(unescaped, `${name} no skip-if-logged`).not.toMatch(
+        /skip[^\n]*(?:already|earlier)[^\n]*(?:logged|read)/i,
+      );
     }
   }
   const remediation = fs.readFileSync(
@@ -76,6 +86,7 @@ it("renders column-zero skill read examples and scoped read instructions for eve
   for (const text of rendered) {
     expect(text).toMatch(/gap's group|group of the gap|the gap's `?group/i);
     expect(text).toMatch(/earlier remediation rounds?/i);
+    expect(text).toMatch(/read those paths even when earlier remediation rounds logged them/i);
   }
 });
 
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index 39db5254a..bab9480c9 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -84,9 +84,9 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index 9e59e729d..e153ff805 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -91,8 +91,8 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - `DONE` log lines hand work to verify.
diff --git a/.bkit/core/prompts/bkit-build-plan-tests.md b/.bkit/core/prompts/bkit-build-plan-tests.md
index f25523b9a..d5973d714 100644
--- a/.bkit/core/prompts/bkit-build-plan-tests.md
+++ b/.bkit/core/prompts/bkit-build-plan-tests.md
@@ -72,8 +72,8 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 98dc4a7df..19de0843c 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -429,3 +429,5 @@
 {"schema":3,"ts":1798126198183,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":33,"lastConfirmed":1798126198183}
 {"schema":3,"ts":1798175267293,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":7,"lastConfirmed":1798175267293}
 {"schema":3,"ts":1798177557183,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":34,"lastConfirmed":1798177557183}
+{"schema":3,"ts":1798193580186,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":29,"lastConfirmed":1798193580186}
+{"schema":3,"ts":1798199132374,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":14,"lastConfirmed":1798199132374}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index cd81d74f2..30a15acc1 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -2328,7 +2328,7 @@ Clause section lines:
 - carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`
 
 ```text
-Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
 ```
 
 ### build-skill-read-log
@@ -2338,15 +2338,15 @@ Before any edit, read each open task's `Skills to read` file not yet logged `SKI
 - carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`
 
 ```text
-Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
+Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
 ```
 
 ```text
-Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
 ```
 
 ```text
-Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
 ```
 
 One `### {name}` per clause, in the lines of § Format, Clause section lines. Header clauses come in block order: Protocol, Contract, Rules.
@@ -12241,7 +12241,7 @@ Honour the brief's `Reuse Inventory rows` and `Architecture entries`:
 With no source change, return to the workflow for repeat gates.
 **Role:** Senior engineer closing specific verification gaps with surgical, scope-disciplined fixes.
 Read the inputs, and find where to resume:
-In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
+In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
 **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
 **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
 Resume at the first gap that is not `DONE`.
diff --git a/.bkit/version b/.bkit/version
index 1c4cf44c8..45126dab0 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -20,7 +20,7 @@
     ".claude/agents/bkit-build-challenge-1.md": "ca4409d6efd7822b35f1e71bdb80265b5e67962a8ae346cdfb8f8f0c6768d6fd",
     ".claude/agents/bkit-build-challenge-2.md": "a8d222569261804b4bb4046f1d39100057bfdb07bf63f9f7648fd81de7079429",
     ".claude/agents/bkit-build-install-skills.md": "d6ae6aae3e3bd0aca97cde738f024504f721576faed6ad07a58ca9a06d41ff6f",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "bcb91ab6a52dfc2421f070310509b22d93dd92f87c72840e5c998b4d9e95cad3",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "58bfe58bf89c9dabf071c3e4ff0a0ce1a6b444f9727f8184b699976aeef2e6d9",
     ".claude/agents/bkit-build-plan-verify.md": "0e3d0906711a6eb3cfa2475fc7cbe739449611408d60500601abe2827e93393a",
     ".claude/agents/bkit-debug-abort-handover.md": "acd6dfbeb0b15f4bf5ebf8d78a0436d49776e2436df332d95dfe774815c69ca2",
     ".claude/agents/bkit-debug-failure-diagnose.md": "8c94b8cbf82187a76e130af6774437e4406a479a266f818205282eef0572af71",
@@ -52,7 +52,7 @@
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "0cf4eaeedab082e92def429485a651709f52dec71c7fcb114ab670cb42f1f497",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "3d2548ba175b59dec9d2891f1f1548638bbd10ec7a7a998376cdfc54b9017d60",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "231a45d105b4372ad94b18587198caab6a4a5f62c613ba7f6c24d3f9692d2bf8",
     ".cursor/agents/bkit-build-plan-verify.md": "86c262a5b1b01b5864d2fe8c1bdc2eafe5923cc877a785de3a98fcb92dc48b74",
     ".cursor/agents/bkit-debug-abort-handover.md": "8a5e599de09bbe005870303a7eff2f47500305510d7510ba1899ce45af97f01f",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "2afee6e1a908db216bc7fae0120598d085f3465c2f6ff4a6ef015d4a9f91b31c",
@@ -78,7 +78,7 @@
     ".opencode/agents/bkit-build-challenge-1.md": "de3c84c5149ed3c65d4c181d8fe72766faaec827dd8e88baae73dd7c7a47ae57",
     ".opencode/agents/bkit-build-challenge-2.md": "66036fe71c703ceec2844ab07de7a131157c4b55a68f5a9bf50a891153a0a5c2",
     ".opencode/agents/bkit-build-install-skills.md": "235121c1c8471be52b3bc8b227edc7f86d466e90b264b9a1ec56230734233485",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "171212ff091f7a6533723deef51de272db12a2e1f02a21c82836fbcbf800f50b",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "222961fee6a67c8b9529daab28ef266ec66a3feb21a211c98697e50de5357e75",
     ".opencode/agents/bkit-build-plan-verify.md": "cdd829c8acedfe4026ff5a6002b81e46e2875cd583520a66e2631cc990df54b3",
     ".opencode/agents/bkit-debug-abort-handover.md": "6a6bfbb08d734d396b75722ae2abed086d76428cff28f0577ab7cdc4cde30458",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "94d2939a6938b7fc629dff23c193ee75e89e7d8dc60e9f19aae1fb266dc61c79",
@@ -118,7 +118,7 @@
     ".codex/agents/bkit-build-challenge-2.toml": "da3823d2550517839782daaf0ccecc589cef5950eda3de539d0814cc660b4eab",
     ".codex/agents/bkit-build-install-skills.toml": "ecabc97cc9f33358716feefe6aa7829c1cbeb4369eb32fe987d9727089861fcb",
     ".codex/agents/bkit-build-plan-current.toml": "596dc56476d451b16555c6c5d67818f9dd3c0829f9bc0dbdd98b7304bc5c195b",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "240670142f7136c46bd38b54425c23ef0bc0e36bef9da4695000a7f1178043db",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "77530cc53dc7f0c612983218be0762e0ff4bbba3c38ad1747baa77e0bc0afd3e",
     ".codex/agents/bkit-build-plan-verify.toml": "4874f8895edc602b64520d90fd33daa98be86d3cee6c8e398f37ae0ec9dccaaa",
     ".codex/agents/bkit-debug-abort-handover.toml": "1c4bbc6f00cd01ec0153a90f5dad34b812b092029672ecff006e60ad83672d7f",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "1e1566647ccde9ff3db8092a660359daea8320a77181b8049701409abdc8c893",
@@ -252,14 +252,14 @@
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
     ".bkit/cli.md": "22971c8f43828067db7b450366839ad0085c1432507256ddc34817468a6892b6",
-    ".claude/agents/bkit-build-plan-tests.md": "be1328ddd6ae0aa29aebed85d54386c55f4d7fdc41e252aa99cafd381371a113",
-    ".cursor/agents/bkit-build-plan-tests.md": "3bc9d4a80dc1946420985d464f60bd4b69ba64415d660a081a918820da851eed",
-    ".opencode/agents/bkit-build-plan-tests.md": "45eac8f0faa855d0e22e4090c118dd699d4716ef95434f746c5dbb9e63c75179",
-    ".codex/agents/bkit-build-plan-tests.toml": "ca16bcab9d39ce4dc5b5ec1d06b6936e78fa3b2c3d1b4006e01311949217f126",
-    ".claude/agents/bkit-build-plan-tasks.md": "b8fe6563408a6b9d0bc17318f7969b2f3fa0da7d73ece5a7be0e9d0f34817446",
-    ".cursor/agents/bkit-build-plan-tasks.md": "792d07e5e06393c5ed92eb30a21beb73cff03c94d384ea6999f72953b2aaa3e3",
-    ".opencode/agents/bkit-build-plan-tasks.md": "de1e11bdcdf95e8487750e3aff2393e59f43cf47d000893ecbc262aed7d6c24e",
-    ".codex/agents/bkit-build-plan-tasks.toml": "68d1d7d9afec0acd10fcb680fb875183ffbd0e3cd62d1411663561d447177e56",
+    ".claude/agents/bkit-build-plan-tests.md": "bf3a1f2afab02a21aebf46034a59c4570047a87360ea5140332b2f0367eb4cf2",
+    ".cursor/agents/bkit-build-plan-tests.md": "aec274025377497ba3a27e2e95dde2ab294f81736054e2ec6b4cf8095e76e8b5",
+    ".opencode/agents/bkit-build-plan-tests.md": "e6ffbab493961d5d0382231e2262c675e1ad6fa48af2b31a250af66da32ccea1",
+    ".codex/agents/bkit-build-plan-tests.toml": "6cbe35229654dd1b16a0d66b60c377628e6b83c09a585795499168fa076ecec1",
+    ".claude/agents/bkit-build-plan-tasks.md": "ff9794541382b9d45e973466124d4218f55ac8124fbc8a34ccc26038482526c6",
+    ".cursor/agents/bkit-build-plan-tasks.md": "2a02ca87633e9b040d3217204160a069d8462b4c34c8e7c23ae247c548b6de8e",
+    ".opencode/agents/bkit-build-plan-tasks.md": "6407d9a191dea5b0a6d26ce579004e4e3da45f270742472ece2542b3229faba7",
+    ".codex/agents/bkit-build-plan-tasks.toml": "aedf88defcc0694aec7d1cadef24366d48b77f01e0ae463900740304e6ec4757",
     ".opencode/plugin/bkit-guardrails.js": "50725f4d635d08cb747bada551137b55c8a71067774a2859344fc1878f83557c",
     ".codex/rules/bkit.rules": "9e5bbc98c3fdd7694a61194be08335e1e885882585cb7789f6e901ce8c9b5134"
   },
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index a7d3e7e71..d6f854218 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -86,9 +86,9 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index 0e75277fb..787cdce97 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -93,8 +93,8 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - `DONE` log lines hand work to verify.
diff --git a/.claude/agents/bkit-build-plan-tests.md b/.claude/agents/bkit-build-plan-tests.md
index 90d565c74..c1d32a317 100644
--- a/.claude/agents/bkit-build-plan-tests.md
+++ b/.claude/agents/bkit-build-plan-tests.md
@@ -74,8 +74,8 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index 8067973fe..390241364 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -73,9 +73,9 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index 52864d2d4..1a48eb7e6 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -80,8 +80,8 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - `DONE` log lines hand work to verify.
diff --git a/.codex/agents/bkit-build-plan-tests.toml b/.codex/agents/bkit-build-plan-tests.toml
index f0d9013e9..efdb06dc8 100644
--- a/.codex/agents/bkit-build-plan-tests.toml
+++ b/.codex/agents/bkit-build-plan-tests.toml
@@ -61,8 +61,8 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 41928787b..34a89d98e 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -83,9 +83,9 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index 5d74e6175..9df206cfa 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -90,8 +90,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - `DONE` log lines hand work to verify.
diff --git a/.cursor/agents/bkit-build-plan-tests.md b/.cursor/agents/bkit-build-plan-tests.md
index b3658a1cb..b75e7e078 100644
--- a/.cursor/agents/bkit-build-plan-tests.md
+++ b/.cursor/agents/bkit-build-plan-tests.md
@@ -71,8 +71,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 6cf2c7f3a..8ff8ba61f 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -84,9 +84,9 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index 0372ac5dc..e8bcd027f 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -91,8 +91,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - `DONE` log lines hand work to verify.
diff --git a/.opencode/agents/bkit-build-plan-tests.md b/.opencode/agents/bkit-build-plan-tests.md
index 3da24b85c..023b8518c 100644
--- a/.opencode/agents/bkit-build-plan-tests.md
+++ b/.opencode/agents/bkit-build-plan-tests.md
@@ -72,8 +72,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/DETAILS.md b/DETAILS.md
index ff779016d..4add17656 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2775 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2776 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>579 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -361,7 +361,7 @@ flowchart LR
   n_bkit_core_engine_commands -->|535| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|165| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|168| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|105| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|100| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index faacf5386..7a6b7d5a1 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -988,12 +988,14 @@ function nextBriefPath(dir, group, prefix = "build-brief") {
 }
 /** The TEST FIRST tests of `tasks`, in plan order. */
 export const plannedTests = (tasks) => tasks.flatMap((t) => (t.testFirst?.tests ?? []).map((x) => ({ task: t.task, ...x })));
+/** A `## Skills by Group` mapping line: `- Group 2: ...`, `- Group 2 (Engine): ...` or `- TASK GROUP 2: ...`. */
+export const SKILL_GROUP_LINE = /^- (?:TASK )?GROUP (\d+)\b[^:]*:\s*(.*)$/i;
 /** Existing non-workflow skill files explicitly mapped to each task group. */
 export function parseGroupSkills(installLogText, top) {
     const groups = new Map();
     const section = installLogText.split(/^## Skills by Group\s*$/m)[1]?.split(/^## /m)[0] ?? "";
     for (const line of section.split("\n")) {
-        const group = /^- Group (\d+):\s*(.*)$/.exec(line);
+        const group = SKILL_GROUP_LINE.exec(line);
         if (!group)
             continue;
         const skills = groups.get(Number(group[1])) ?? [];
@@ -1461,6 +1463,8 @@ export const contextCommand = {
                 const installFile = path.join(dir, "build-install-skills.md");
                 const skillsRecorded = fs.existsSync(installFile);
                 const groupSkills = parseGroupSkills(skillsRecorded ? fs.readFileSync(installFile, "utf-8") : "", top);
+                if (skillsRecorded && groupSkills.size === 0)
+                    ctx.log(`WARNING ${installFile}: no parseable "- Group N: ..." line under ## Skills by Group — briefs give no skills to read`);
                 const done = loggedDone(dir);
                 const isDone = (t) => t.done || done.has(t.task);
                 const group = groupFlag === undefined
diff --git a/dist/commands/workflow/skills.js b/dist/commands/workflow/skills.js
index 916bccbb5..146a13919 100644
--- a/dist/commands/workflow/skills.js
+++ b/dist/commands/workflow/skills.js
@@ -49,7 +49,7 @@ export function priorBuildInstalls(text) {
     const section = text.split(/^## Newly Installed\s*$/m)[1]?.split(/^## /m)[0] ?? "";
     const names = new Set();
     for (const line of section.split("\n")) {
-        const m = /^- `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/` — `[^`\s]+@[^`\s]+`/.exec(line);
+        const m = /^- `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/` — `[^`\s]+@[^`]+`/.exec(line);
         if (m)
             names.add(m[1]);
     }
@@ -86,7 +86,7 @@ function reportRows(file) {
         .readFileSync(file, "utf-8")
         .split("\n")
         .flatMap((line) => {
-        const m = /^\| `?([A-Za-z0-9._-]+)`? \| (installed|pruned|failed \(still installed\)) \| ([^|]+) \| ([^|]+) \|$/.exec(line);
+        const m = /^\| *`?([A-Za-z0-9._-]+)`? *\| *(installed|pruned|failed \(still installed\)) *\| *([^|]+?) *\| *([^|]+?) *\|$/.exec(line);
         return m
             ? [
                 {
@@ -108,6 +108,7 @@ function writeReport(file, rows) {
     fs.writeFileSync(file, [
         "## Pruned Skills",
         "",
+        "<!-- prettier-ignore -->",
         "| Skill | Status | Recommendation | Reason |",
         "| --- | --- | --- | --- |",
         ...rows.map((r) => `| ${r.skill} | ${r.status} | ${r.recommendation} | ${r.reason} |`),
@@ -258,7 +259,14 @@ export const skillsCommand = {
                     const artifact = path.resolve(ctx.cwd, ctx.flags.artifact);
                     const rows = new Map(reportRows(artifact).map((r) => [r.skill, r]));
                     for (const skill of [...removed, ...failed]) {
-                        const row = rows.get(skill) ?? evaluateUnlistedSkills([skill], new Map(), new Map())[0];
+                        const row = rows.get(skill) ?? {
+                            skill,
+                            status: "installed",
+                            recommendation: "not evaluated",
+                            reason: "no recommendation was recorded; run skills recommend before prune",
+                            priorBuilds: [],
+                            readLogs: [],
+                        };
                         rows.set(skill, {
                             ...row,
                             status: removed.includes(skill) ? "pruned" : "failed (still installed)",
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 2ad788139..dfa26f840 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -6,6 +6,7 @@ import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
 import { decisionFileHeader, decisionHeader, decisionItems, decisionRows, gateRerunAtCounts, hasOwnerPlanReview, isPlanReviewHeader, settledPause, suppressedPlanReviewFiles, unwrittenPause, } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
+import { SKILL_GROUP_LINE } from "./context.js";
 import { SETTLE_POINTS } from "../../shared/settings.js";
 import { managerUnstickEpisodes } from "../../ledgers/status.js";
 import { oneLine } from "../../shared/text.js";
@@ -975,7 +976,7 @@ export function buildSummary(input) {
                 if (install) {
                     const section = text.split(/^## Skills by Group\s*$/m)[1]?.split(/^## /m)[0] ?? "";
                     for (const line of section.split("\n")) {
-                        const mapping = /^- Group (\d+):\s*(.*)$/.exec(line);
+                        const mapping = SKILL_GROUP_LINE.exec(line);
                         if (!mapping)
                             continue;
                         const entry = evidence(mapping[1]);
diff --git a/docs/capabilities.md b/docs/capabilities.md
index dcc5ef2dc..c9b44b8af 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2775 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2776 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>579 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -139,7 +139,7 @@ flowchart LR
   n_bkit_core_engine_commands -->|535| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|165| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|168| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|105| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|100| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
@@ -284,7 +284,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>31 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_context["context<br/>103 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_context["context<br/>104 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>53 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>47 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 049369677..ddbcd9bb3 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,8 +4,8 @@
     "reason": "add Manager Rules and move the worker rules (1304)"
   },
   "prompts": {
-    "ceiling": 86107,
-    "reason": "1127: build writers read matched skills by path; Gate 6 checks install and group mapping separately"
+    "ceiling": 86150,
+    "reason": "1127 Q140 B: build writers re-read briefed skills in each fresh invocation"
   },
   "workflows": {
     "ceiling": 58577,
