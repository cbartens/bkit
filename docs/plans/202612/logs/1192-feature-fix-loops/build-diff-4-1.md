diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index 6a27c41a4..96e3e02ae 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -3416,4 +3416,36 @@ describe("bkit challenge merge — shared findings integration", () => {
     expect(res.err).toContain("all 1 finding(s) omit **Confidence:**; treating as likely");
     expect(res.err).not.toContain("[bkit-challenge] [bkit-review]");
   });
+
+  it("challenge merge skips challenge-merge append instead of crashing or creating a headless status.jsonl when status.jsonl is absent", async () => {
+    const sampleReport = report({
+      sev: "HIGH",
+      loc: "src/absent.ts:10",
+      title: "Missing status guard",
+      goal: "in",
+    });
+
+    // Case 1: --log directory exists, but status.jsonl is absent — must not create a headless status.jsonl.
+    write(PLAN, plan(2));
+    write(R1, sampleReport);
+    expect(fs.existsSync(path.join(cwd, `${LOG}/status.jsonl`))).toBe(false);
+    const existingDirRes = await merge(...args([R1], 1));
+    expect(existingDirRes.code, existingDirRes.err).toBe(0);
+    expect(fs.existsSync(path.join(cwd, `${LOG}/status.jsonl`))).toBe(false);
+
+    // Case 2: --log directory itself does not exist — must not crash with ENOENT after writing the plan.
+    write(PLAN, plan(2));
+    const externalReport = `docs/plans/${MONTH}/external-challenge-1.md`;
+    const missingLog = `docs/plans/${MONTH}/logs/absent-log-dir`;
+    write(externalReport, sampleReport);
+    expect(fs.existsSync(path.join(cwd, missingLog))).toBe(false);
+    const missingDirRes = await merge(
+      `--plan=${PLAN}`,
+      `--log=${missingLog}`,
+      "--round=1",
+      `--report=${externalReport}`,
+    );
+    expect(missingDirRes.code, missingDirRes.err).toBe(0);
+    expect(fs.existsSync(path.join(cwd, `${missingLog}/status.jsonl`))).toBe(false);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index befba8a20..928099a2c 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -923,7 +923,7 @@ export const challengeCommand: CommandSpec = {
         );
         const trendOut = { trend, ...(inGoalCounts ? { inGoalCounts } : {}) };
         const recordChallengeMerge = (): void => {
-          if (statusFile === undefined) return;
+          if (!fs.existsSync(statusFile)) return;
           fs.appendFileSync(
             statusFile,
             appendLine({
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index e4d4e59f6..6e449d41d 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5894,6 +5894,51 @@ describe("bkit decisions route", () => {
     }
   });
 
+  it("decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt", async () => {
+    for (const failures of [
+      [4, 4],
+      [4, 5],
+    ]) {
+      const f = debugTierStatus("fix", failures);
+      const result = await run(
+        ["decisions", "counts", "--loop=fix", `--file=${f.status}`, "--attempt=2", "--max=2"],
+        f.root,
+      );
+      expect(result.code, result.err).toBe(0);
+      expect(result.json.recommended).toBe("Try again");
+      expect(result.json.raised).toBe(true);
+      const q1 = (result.json.show as string[]).find((line) => line.startsWith("**Q1 — Fix:**"));
+      expect(q1).toBeDefined();
+      expect(q1).not.toMatch(/Stop here instead of/i);
+      expect(q1).toMatch(/try(?:ing)? again|another (?:fix )?(?:attempt|round)/i);
+      expect(q1).toMatch(/\?$/);
+    }
+
+    for (const item of [
+      { loop: "fix", attempt: 3, heading: "**Q1 — Soak:**" },
+      { loop: "soak", attempt: 2, heading: "**Q1 — Soak:**" },
+    ]) {
+      const f = debugTierStatus(item.loop, [4, 4]);
+      const result = await run(
+        [
+          "decisions",
+          "counts",
+          `--loop=${item.loop}`,
+          `--file=${f.status}`,
+          `--attempt=${item.attempt}`,
+          "--max=2",
+        ],
+        f.root,
+      );
+      expect(result.code, result.err).toBe(0);
+      expect(result.json.recommended).toBe("Stop");
+      expect(result.json.raised).toBe(false);
+      const q1 = (result.json.show as string[]).find((line) => line.startsWith(item.heading));
+      expect(q1).toBeDefined();
+      expect(q1).toContain("Stop here instead of");
+    }
+  });
+
   it("decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds", async () => {
     for (const failures of [
       [4, 4],
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index ec4aeac7d..49236486f 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -277,7 +277,9 @@ function debugLoopQuestion(ctx: RunContext, loop: FixLoop): number {
   const question = limit
     ? `**Q1 — Soak:** The soak attempts are used up. ${p.trendLine} Stop here instead of trying one more set of attempts?`
     : loop.point === "fix"
-      ? `**Q1 — Fix:** ${p.trendLine} Stop here instead of trying again?`
+      ? raised
+        ? `**Q1 — Fix:** ${p.trendLine} Try again at the raised tier?`
+        : `**Q1 — Fix:** ${p.trendLine} Stop here instead of trying again?`
       : attempt === 1
         ? `**Q1 — Soak:** The fix attempts are used up. ${p.trendLine} Stop here instead of starting soak (a slower, step-by-step investigation)?`
         : `**Q1 — Soak:** ${p.trendLine} Stop here instead of trying again?`;
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index fbdcd2507..e3566bdc4 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -171,6 +171,107 @@ it("steps finish build-plan-verify refuses --plan and --green paths traversing o
   await expect(finishContainmentMatrix()).resolves.toBeUndefined();
 });
 
+it("steps finish build-plan-tasks and build-plan-tests refuse --plan paths traversing or symlinked outside cwd", async () => {
+  const cwd = repo();
+  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-plan-"));
+  try {
+    const outsidePlan = path.join(outside, "external-plan.md");
+    fs.writeFileSync(
+      outsidePlan,
+      "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Challenge round 2 findings\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n",
+    );
+    const traversal = path.relative(cwd, outsidePlan);
+    fs.symlinkSync(outsidePlan, path.join(cwd, "link-plan.md"));
+    write(
+      cwd,
+      "logs/tests.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan Tests\n\n## Test Log\n\nNo behavior tests are required for the documentation task.\n",
+    );
+    write(
+      cwd,
+      "logs/tasks.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: documented the result in README.md\n",
+    );
+    write(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        scripts: {
+          "bkit:generate": "node -e \"require('fs').writeFileSync('generated-marker','ran')\"",
+        },
+      }),
+    );
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "fixture");
+
+    const outsideReal = fs.realpathSync(outsidePlan);
+    const gitHeadReal = fs.realpathSync(path.join(cwd, ".git/HEAD"));
+
+    for (const item of [
+      { step: "build-plan-tests", agent: "bkit-build-plan-tests", artifact: "logs/tests.md" },
+      { step: "build-plan-tasks", agent: "bkit-build-plan-tasks", artifact: "logs/tasks.md" },
+    ]) {
+      for (const [planArg, target] of [
+        [traversal, outsideReal],
+        ["link-plan.md", outsideReal],
+        [".git/HEAD", gitHeadReal],
+      ] as const) {
+        const statusFile = `logs/status-${item.step}.jsonl`;
+        fs.rmSync(path.join(cwd, statusFile), { force: true });
+        vi.mocked(fs.readFileSync).mockClear();
+        const result = await run(cwd, [
+          "steps",
+          "finish",
+          `--file=${statusFile}`,
+          "--workflow=build",
+          `--step=${item.step}`,
+          `--agent=${item.agent}`,
+          `--artifact=${item.artifact}`,
+          `--plan=${planArg}`,
+          "--group=1",
+          "--attempt=1",
+          "--commit=none",
+        ]);
+        const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+        expect(result.code, `${item.step} --plan=${planArg}: ${result.err}`).toBe(2);
+        expect(readsMatchingTarget(reads, target)).toEqual([]);
+        expect(fs.existsSync(path.join(cwd, "generated-marker"))).toBe(false);
+        expect(fs.existsSync(path.join(cwd, statusFile))).toBe(false);
+      }
+
+      // Also guard the runPlanPath(file) fallback when --plan is omitted and workflow-started points outside cwd.
+      const fallbackStatus = `logs/status-fallback-${item.step}.jsonl`;
+      write(
+        cwd,
+        fallbackStatus,
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-01T00:00:00Z",
+          plan: traversal,
+        }) + "\n",
+      );
+      vi.mocked(fs.readFileSync).mockClear();
+      await run(cwd, [
+        "steps",
+        "finish",
+        `--file=${fallbackStatus}`,
+        "--workflow=build",
+        `--step=${item.step}`,
+        `--agent=${item.agent}`,
+        `--artifact=${item.artifact}`,
+        "--group=1",
+        "--attempt=1",
+        "--commit=none",
+      ]);
+      const fallbackReads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+      expect(readsMatchingTarget(fallbackReads, outsideReal)).toEqual([]);
+    }
+  } finally {
+    fs.rmSync(outside, { recursive: true, force: true });
+  }
+});
+
 const readsMatchingTarget = (reads: string[], target: string) =>
   reads.filter((file) => fs.existsSync(file) && fs.realpathSync(file) === target);
 
@@ -3932,6 +4033,31 @@ describe("bkit steps finish — the tests step touches only tests, the code step
       }
     });
 
+    it("steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1", async () => {
+      for (const agent of ["bkit-build-plan-tests", "bkit-build-plan-tasks"]) {
+        for (const title of ["Initial implementation", "Takeover from task 1"]) {
+          const f = challengeTierFixture(agent, title);
+          const result = await run(f.cwd, [...f.args, "--tier=normal", "--trend=stuck"]);
+          expect(result.code, result.err).toBe(0);
+          for (const field of ["tier", "trend", "model", "effort"]) {
+            expect(result.json.row).not.toHaveProperty(field);
+            expect(tierRows(f.cwd)[0]).not.toHaveProperty(field);
+          }
+        }
+
+        const round1 = challengeTierFixture(agent, "Challenge round 1 findings");
+        const r1 = await run(round1.cwd, [...round1.args, "--tier=normal", "--trend=stuck"]);
+        expect(r1.code, r1.err).toBe(0);
+        expect(r1.json.row).toMatchObject({
+          tier: "normal",
+          model: "gpt-6.1-sol",
+          effort: "medium",
+        });
+        expect(r1.json.row).not.toHaveProperty("trend");
+        expect(tierRows(round1.cwd)[0]).not.toHaveProperty("trend");
+      }
+    });
+
     it("steps finish records trend, tier, model, and effort on raised and normal fix-step rows", async () => {
       const cases = [
         {
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index f43c42b52..32c5cf7d1 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -1555,9 +1555,21 @@ async function finish(ctx: RunContext): Promise<number> {
   const group = positiveInt(f.group, "group");
   const agents = list(f.agent);
 
-  if (workflow === "build" && ["build-plan-verify", "build-plan-verify-holistic"].includes(step)) {
-    for (const arg of [str(f.plan), str(f.green)])
-      if (arg !== undefined) containedPlanInput(ctx.cwd, arg);
+  if (
+    workflow === "build" &&
+    [
+      "build-plan-verify",
+      "build-plan-verify-holistic",
+      "build-plan-tests",
+      "build-plan-tasks",
+    ].includes(step)
+  ) {
+    const planArg = str(f.plan);
+    if (planArg !== undefined) containedPlanInput(ctx.cwd, planArg);
+    if (["build-plan-verify", "build-plan-verify-holistic"].includes(step)) {
+      const greenArg = str(f.green);
+      if (greenArg !== undefined) containedPlanInput(ctx.cwd, greenArg);
+    }
   }
 
   // Attempt: given, next from the log, or another step's counter.
@@ -2099,15 +2111,27 @@ async function finish(ctx: RunContext): Promise<number> {
     (step === "build-plan-tests" || step === "build-plan-tasks") &&
     group !== undefined
   ) {
-    const planCandidate = str(f.plan) ?? (fs.existsSync(file) ? runPlanPath(file) : undefined);
-    const planAbs = planCandidate !== undefined ? path.resolve(ctx.cwd, planCandidate) : undefined;
+    const explicitPlan = str(f.plan);
+    let planAbs: string | undefined;
+    if (explicitPlan !== undefined) {
+      planAbs = containedPlanInput(ctx.cwd, explicitPlan);
+    } else if (fs.existsSync(file)) {
+      try {
+        planAbs = containedPlanInput(ctx.cwd, runPlanPath(file));
+      } catch (error) {
+        if (!(error instanceof CommandError)) throw error;
+        planAbs = undefined;
+      }
+    }
     if (planAbs !== undefined && fs.existsSync(planAbs)) {
       const blocks = parsePlanBlocks(fs.readFileSync(planAbs, "utf-8"));
       const grp = blocks.groups.find((g) => g.group === group);
       const challengeRound = grp ? challengeGroupRound(grp.title) : null;
       if (challengeRound !== null) {
         rowTier = "normal";
-        if (rowTrend === undefined && challengeRound >= 2 && fs.existsSync(file)) {
+        if (challengeRound === 1) {
+          rowTrend = undefined;
+        } else if (rowTrend === undefined && challengeRound >= 2 && fs.existsSync(file)) {
           const startAt = activeRunStart(file, "build")?.at;
           const active =
             typeof startAt === "string"
@@ -2129,7 +2153,7 @@ async function finish(ctx: RunContext): Promise<number> {
             rowTrend = mergeTrend as "closing" | "stuck" | "worse" | "unknown";
           }
         }
-      } else if (tierFlag === undefined && trendFlag === undefined) {
+      } else {
         rowTier = undefined;
         rowTrend = undefined;
       }
diff --git a/.bkit/core/engine/render/hosts.ts b/.bkit/core/engine/render/hosts.ts
index 7332e6219..88b49fa0a 100644
--- a/.bkit/core/engine/render/hosts.ts
+++ b/.bkit/core/engine/render/hosts.ts
@@ -324,7 +324,11 @@ export function escapeTomlMultiline(body: string): string {
 
 /** Emit a TOML `key = "value"` line, escaping the basic-string metacharacters. */
 function tomlString(key: string, value: string): string {
-  const escaped = value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");
+  const escaped = value
+    .replace(/\\/g, "\\\\")
+    .replace(/"/g, '\\"')
+    .replace(/\r/g, "\\r")
+    .replace(/\n/g, "\\n");
   return `${key} = "${escaped}"\n`;
 }
 
@@ -486,12 +490,12 @@ export function applyT1(content: string): string {
 // Parse simple YAML frontmatter block (key: value, or key: | multiline)
 export function parseFrontmatter(fmBlock: string): Map<string, string> {
   const map = new Map<string, string>();
-  const lines = fmBlock.split("\n");
+  const lines = fmBlock.split(/\r?\n/);
   let i = 0;
 
   while (i < lines.length) {
     const line = lines[i];
-    const keyMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_-]*):\s*(.*)/);
+    const keyMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_-]*):[ \t]*([^\n]*)/);
     if (!keyMatch) {
       i++;
       continue;
diff --git a/.bkit/core/engine/render/models.test.ts b/.bkit/core/engine/render/models.test.ts
index 5d1986844..f33d2801e 100644
--- a/.bkit/core/engine/render/models.test.ts
+++ b/.bkit/core/engine/render/models.test.ts
@@ -4,7 +4,12 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { describe, expect, it, vi } from "vitest";
-import { ANTIGRAVITY_AGENTS_DIR, applyOpencodeAgent, parseFrontmatter } from "./hosts";
+import {
+  ANTIGRAVITY_AGENTS_DIR,
+  applyCodexAgent,
+  applyOpencodeAgent,
+  parseFrontmatter,
+} from "./hosts";
 import {
   configuredModel,
   parseEffortMap,
@@ -641,6 +646,90 @@ describe("model overrides (consumer-owned, below bkit:end)", () => {
     fs.rmSync(tmp);
   });
 
+  it("parseModelOverrides rejects control characters in model overrides and stops at the next heading", () => {
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ov-sec-"));
+    try {
+      // 1. Bare CR, whitespace, or control chars in Model cell must be rejected, while valid rows parse.
+      const crPath = path.join(dir, "cr.md");
+      fs.writeFileSync(
+        crPath,
+        [
+          "<!-- bkit:start -->",
+          "<!-- bkit:end -->",
+          "",
+          "## Model Overrides",
+          "",
+          "| Prompt | Provider | Model |",
+          "| --- | --- | --- |",
+          "| `bkit-debug-failure-diagnose-raised` | Google | `gemini-4-neon\reval: evil` |",
+          "| `bkit-build-plan-verify` | Google | `gemini-4-neon bad-space` |",
+          "| `bkit-build-plan-tasks` | Google | `gemini-4-carbon` |",
+          "",
+        ].join("\n"),
+        "utf-8",
+      );
+      expect(parseModelOverrides(crPath)).toEqual([
+        { prompt: "bkit-build-plan-tasks", provider: "Google", model: "gemini-4-carbon" },
+      ]);
+
+      const prompts = path.join(getBkitDocsRoot(), "prompts.md");
+      const googleModels = parseModelLookupForColumn(prompts, "Google");
+      const sourceEfforts = parseModelLookupForColumn(prompts, "Effort");
+      const resolved = extendLookupsWithRaised(prompts, {
+        program: "antigravity",
+        provider: "google",
+        modelLookup: googleModels,
+        effortLookup: new Map(sourceEfforts),
+        overridesPath: crPath,
+      });
+      const raisedModel = resolved.modelLookup.get("bkit-debug-failure-diagnose-raised");
+      expect(raisedModel).toBeDefined();
+      expect(raisedModel).not.toContain("\r");
+      expect(raisedModel).not.toContain("eval:");
+
+      // 2. Empty ## Model Overrides section followed by another heading with a table must not bleed.
+      const bleedPath = path.join(dir, "bleed.md");
+      fs.writeFileSync(
+        bleedPath,
+        [
+          "<!-- bkit:start -->",
+          "<!-- bkit:end -->",
+          "",
+          "## Model Overrides",
+          "",
+          "No overrides configured yet.",
+          "",
+          "## Local Notes",
+          "",
+          "| Prompt | Provider | Model |",
+          "| --- | --- | --- |",
+          "| `bkit-debug-failure-diagnose-raised` | Google | `gemini-4-carbon` |",
+          "",
+        ].join("\n"),
+        "utf-8",
+      );
+      expect(parseModelOverrides(bleedPath)).toEqual([]);
+
+      // 3. tomlString escapes bare CR alongside LF in Codex TOML agent output.
+      const promptMd = [
+        "---",
+        "name: bkit-test-cr",
+        "description: desc\rwith-cr",
+        "effort: medium",
+        "---",
+        "",
+        "Body.",
+      ].join("\n");
+      const codexOut = applyCodexAgent(promptMd, new Map([["bkit-test-cr", "gpt-6.2-sol"]]));
+      const descLine = codexOut.split("\n").find((l) => l.startsWith("description = "));
+      expect(descLine).toBeDefined();
+      expect(descLine).not.toContain("\r");
+      expect(descLine).toContain("\\r");
+    } finally {
+      fs.rmSync(dir, { recursive: true, force: true });
+    }
+  });
+
   it("returns [] when file/section absent", () => {
     expect(parseModelOverrides("/no/such/file.md")).toEqual([]);
   });
diff --git a/.bkit/core/engine/render/models.ts b/.bkit/core/engine/render/models.ts
index 888647f55..aee394ba3 100644
--- a/.bkit/core/engine/render/models.ts
+++ b/.bkit/core/engine/render/models.ts
@@ -424,6 +424,9 @@ export function extendLookupsWithRaised(
   return { specs, modelLookup, effortLookup };
 }
 
+/** Strict single-line model-identifier charset for consumer `## Model Overrides` cells. */
+const MODEL_OVERRIDE_ID_RE = /^[A-Za-z0-9][A-Za-z0-9._:/@-]*$/;
+
 /**
  * Parse the consumer-owned `## Model Overrides` table (below the `bkit:end` marker)
  * from an installed prompts.md. Rows are `| Prompt | Provider | Model |`. Best-effort:
@@ -443,10 +446,12 @@ export function parseModelOverrides(
   let match: RegExpExecArray | null;
   while ((match = headingRe.exec(region)) !== null) {
     let inTable = false;
-    for (const line of region.slice(match.index).split("\n")) {
-      const t = line.trim();
+    const lines = region.slice(match.index).split(/\r?\n/);
+    for (let i = 1; i < lines.length; i++) {
+      const t = lines[i]!.trim();
       if (!t.startsWith("|")) {
         if (inTable) break;
+        if (/^#{1,6}(?:\s|$)/.test(t)) break;
         continue;
       }
       inTable = true;
@@ -459,6 +464,7 @@ export function parseModelOverrides(
       if (!prompt || !provider || !model) continue;
       if (prompt.toLowerCase() === "prompt") continue; // header row
       if (/^-+$/.test(prompt)) continue; // separator row
+      if (!MODEL_OVERRIDE_ID_RE.test(model)) continue;
       out.push({ prompt, provider, model });
     }
   }
diff --git a/DETAILS.md b/DETAILS.md
index 7b41ce3f4..d975c65b0 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -357,7 +357,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|653| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|656| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|542| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|253| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|209| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index bd3128e88..a783303d5 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -686,7 +686,7 @@ export const challengeCommand = {
                 const { trend, inGoalCounts } = roundTrend(statusFile, roundN, tasks.length, accepted, ctx.flags.report, ctx.log);
                 const trendOut = { trend, ...(inGoalCounts ? { inGoalCounts } : {}) };
                 const recordChallengeMerge = () => {
-                    if (statusFile === undefined)
+                    if (!fs.existsSync(statusFile))
                         return;
                     fs.appendFileSync(statusFile, appendLine({
                         type: "challenge-merge",
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 65e6bbef9..19428f922 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -161,7 +161,9 @@ function debugLoopQuestion(ctx, loop) {
     const question = limit
         ? `**Q1 — Soak:** The soak attempts are used up. ${p.trendLine} Stop here instead of trying one more set of attempts?`
         : loop.point === "fix"
-            ? `**Q1 — Fix:** ${p.trendLine} Stop here instead of trying again?`
+            ? raised
+                ? `**Q1 — Fix:** ${p.trendLine} Try again at the raised tier?`
+                : `**Q1 — Fix:** ${p.trendLine} Stop here instead of trying again?`
             : attempt === 1
                 ? `**Q1 — Soak:** The fix attempts are used up. ${p.trendLine} Stop here instead of starting soak (a slower, step-by-step investigation)?`
                 : `**Q1 — Soak:** ${p.trendLine} Stop here instead of trying again?`;
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 9821ee1b4..4543e3817 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -1242,10 +1242,21 @@ async function finish(ctx) {
     const step = String(f.step);
     const group = positiveInt(f.group, "group");
     const agents = list(f.agent);
-    if (workflow === "build" && ["build-plan-verify", "build-plan-verify-holistic"].includes(step)) {
-        for (const arg of [str(f.plan), str(f.green)])
-            if (arg !== undefined)
-                containedPlanInput(ctx.cwd, arg);
+    if (workflow === "build" &&
+        [
+            "build-plan-verify",
+            "build-plan-verify-holistic",
+            "build-plan-tests",
+            "build-plan-tasks",
+        ].includes(step)) {
+        const planArg = str(f.plan);
+        if (planArg !== undefined)
+            containedPlanInput(ctx.cwd, planArg);
+        if (["build-plan-verify", "build-plan-verify-holistic"].includes(step)) {
+            const greenArg = str(f.green);
+            if (greenArg !== undefined)
+                containedPlanInput(ctx.cwd, greenArg);
+        }
     }
     // Attempt: given, next from the log, or another step's counter.
     if ([f.attempt, f.attemptOf].filter((v) => v !== undefined).length > 1)
@@ -1708,15 +1719,31 @@ async function finish(ctx) {
     if (workflow === "build" &&
         (step === "build-plan-tests" || step === "build-plan-tasks") &&
         group !== undefined) {
-        const planCandidate = str(f.plan) ?? (fs.existsSync(file) ? runPlanPath(file) : undefined);
-        const planAbs = planCandidate !== undefined ? path.resolve(ctx.cwd, planCandidate) : undefined;
+        const explicitPlan = str(f.plan);
+        let planAbs;
+        if (explicitPlan !== undefined) {
+            planAbs = containedPlanInput(ctx.cwd, explicitPlan);
+        }
+        else if (fs.existsSync(file)) {
+            try {
+                planAbs = containedPlanInput(ctx.cwd, runPlanPath(file));
+            }
+            catch (error) {
+                if (!(error instanceof CommandError))
+                    throw error;
+                planAbs = undefined;
+            }
+        }
         if (planAbs !== undefined && fs.existsSync(planAbs)) {
             const blocks = parsePlanBlocks(fs.readFileSync(planAbs, "utf-8"));
             const grp = blocks.groups.find((g) => g.group === group);
             const challengeRound = grp ? challengeGroupRound(grp.title) : null;
             if (challengeRound !== null) {
                 rowTier = "normal";
-                if (rowTrend === undefined && challengeRound >= 2 && fs.existsSync(file)) {
+                if (challengeRound === 1) {
+                    rowTrend = undefined;
+                }
+                else if (rowTrend === undefined && challengeRound >= 2 && fs.existsSync(file)) {
                     const startAt = activeRunStart(file, "build")?.at;
                     const active = typeof startAt === "string"
                         ? runStatusRows(readStatusEvents(file), "build", startAt)
@@ -1733,7 +1760,7 @@ async function finish(ctx) {
                     }
                 }
             }
-            else if (tierFlag === undefined && trendFlag === undefined) {
+            else {
                 rowTier = undefined;
                 rowTrend = undefined;
             }
diff --git a/dist/render/hosts.js b/dist/render/hosts.js
index 2d57816ca..381c36c54 100644
--- a/dist/render/hosts.js
+++ b/dist/render/hosts.js
@@ -302,7 +302,11 @@ export function escapeTomlMultiline(body) {
 }
 /** Emit a TOML `key = "value"` line, escaping the basic-string metacharacters. */
 function tomlString(key, value) {
-    const escaped = value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");
+    const escaped = value
+        .replace(/\\/g, "\\\\")
+        .replace(/"/g, '\\"')
+        .replace(/\r/g, "\\r")
+        .replace(/\n/g, "\\n");
     return `${key} = "${escaped}"\n`;
 }
 /**
@@ -444,11 +448,11 @@ export function applyT1(content) {
 // Parse simple YAML frontmatter block (key: value, or key: | multiline)
 export function parseFrontmatter(fmBlock) {
     const map = new Map();
-    const lines = fmBlock.split("\n");
+    const lines = fmBlock.split(/\r?\n/);
     let i = 0;
     while (i < lines.length) {
         const line = lines[i];
-        const keyMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_-]*):\s*(.*)/);
+        const keyMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_-]*):[ \t]*([^\n]*)/);
         if (!keyMatch) {
             i++;
             continue;
diff --git a/dist/render/models.js b/dist/render/models.js
index afb470380..31ebd952a 100644
--- a/dist/render/models.js
+++ b/dist/render/models.js
@@ -309,6 +309,8 @@ export function extendLookupsWithRaised(promptsMdPath, options) {
     }
     return { specs, modelLookup, effortLookup };
 }
+/** Strict single-line model-identifier charset for consumer `## Model Overrides` cells. */
+const MODEL_OVERRIDE_ID_RE = /^[A-Za-z0-9][A-Za-z0-9._:/@-]*$/;
 /**
  * Parse the consumer-owned `## Model Overrides` table (below the `bkit:end` marker)
  * from an installed prompts.md. Rows are `| Prompt | Provider | Model |`. Best-effort:
@@ -327,11 +329,14 @@ export function parseModelOverrides(promptsMdPath) {
     let match;
     while ((match = headingRe.exec(region)) !== null) {
         let inTable = false;
-        for (const line of region.slice(match.index).split("\n")) {
-            const t = line.trim();
+        const lines = region.slice(match.index).split(/\r?\n/);
+        for (let i = 1; i < lines.length; i++) {
+            const t = lines[i].trim();
             if (!t.startsWith("|")) {
                 if (inTable)
                     break;
+                if (/^#{1,6}(?:\s|$)/.test(t))
+                    break;
                 continue;
             }
             inTable = true;
@@ -348,6 +353,8 @@ export function parseModelOverrides(promptsMdPath) {
                 continue; // header row
             if (/^-+$/.test(prompt))
                 continue; // separator row
+            if (!MODEL_OVERRIDE_ID_RE.test(model))
+                continue;
             out.push({ prompt, provider, model });
         }
     }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 69f53faf0..9c77e00ef 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -135,7 +135,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|653| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|656| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|542| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|253| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|209| n_bkit_core_engine_shared
@@ -375,10 +375,10 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_counters -->|40| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_counters -->|40| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|39| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_base -->|39| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_counters -->|37| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_challenge -->|35| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_steps -->|35| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_ledgers
@@ -588,7 +588,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_shared_package_manager
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_junit
-  n_bkit_core_engine_commands_workflow_counters -->|7| n_bkit_core_engine_commands_workflow_loop_defs
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_open_decision -->|7| n_bkit_core_engine_commands_lib
@@ -597,9 +596,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_shared_json
+  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_step_table
-  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
@@ -1077,7 +1076,6 @@ flowchart LR
   linkStyle 291 stroke:#59636e80,stroke-width:2px
   linkStyle 292 stroke:#59636e80,stroke-width:2px
   linkStyle 293 stroke:#59636e80,stroke-width:2px
-  linkStyle 294 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
