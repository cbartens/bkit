diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index d67c0278f..4379ad22a 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5764,4 +5764,71 @@ describe("From: plan Decision Pause routing and deferral", () => {
       status: "OPEN",
     });
   });
+
+  it("refuses to route a From: plan pause answered Reject or marked rejected", async () => {
+    // 1. Q1 answered B) Reject (non-Accept, non-Stop)
+    {
+      const { root, logs } = checkout();
+      const out = path.join(logs, "build-decision-1-1.md");
+      fs.writeFileSync(
+        out,
+        [
+          "Question: PLAN_REVIEW",
+          "From: plan",
+          "",
+          "**Q1 — Plan review:** Review the implementation plan before building?",
+          "A) Accept — build from this plan",
+          "B) Reject — do not build from this plan",
+          "Recommended: A) Accept — step 5: build never blocks on a plan review",
+          "Default if unanswered: Accept (assumed) and continue",
+          "",
+        ].join("\n"),
+        "utf-8",
+      );
+      seedStatus(logs);
+      expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
+      expect(
+        (await run(["decisions", "apply", "--by=owner", `--file=${out}`, "--answer=Q1=B"], root))
+          .code,
+      ).toBe(0);
+
+      const routed = await run(["decisions", "route", `--file=${out}`], root);
+      expect(routed.code).toBe(EXIT_BAD_DECISION);
+    }
+
+    // 2. Q1 marked rejected: true via --reject over an assumed Accept
+    {
+      const { root, out } = planReviewPause();
+      expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
+      expect(
+        (
+          await run(
+            ["decisions", "apply", "--by=headless", "--point=build.plan", `--file=${out}`],
+            root,
+          )
+        ).code,
+      ).toBe(0);
+      const reasonFile = path.join(path.dirname(out), "reject-reason.md");
+      fs.writeFileSync(reasonFile, "plan needs rework\n");
+      expect(
+        (
+          await run(
+            [
+              "decisions",
+              "apply",
+              "--by=owner",
+              `--file=${out}`,
+              "--q=1",
+              "--reject",
+              `--reason-file=${reasonFile}`,
+            ],
+            root,
+          )
+        ).code,
+      ).toBe(0);
+
+      const routed = await run(["decisions", "route", `--file=${out}`], root);
+      expect(routed.code).toBe(EXIT_BAD_DECISION);
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index ac0b332f2..2e2712aef 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -724,7 +724,15 @@ export function routeProblem(read: ReadText, rel: string): string | null {
   const status = foldedStatus(read, rel);
   if (status === "OPEN") return "the pause still has unanswered questions";
   const stopped = items.find((i) => /^Stop\b/i.test((i.decision ?? "").trim()));
-  return stopped === undefined ? null : `Q${stopped.n} was answered Stop`;
+  if (stopped !== undefined) return `Q${stopped.n} was answered Stop`;
+  if (decisionFileHeader(read, rel).From === "plan") {
+    const q1 = items.find((i) => i.n === 1);
+    if (q1 === undefined) return "plan review pause has no Q1";
+    if (q1.rejected) return "Q1 is rejected, not Accept";
+    if (q1.decision === null || !ACCEPTED.test(q1.decision))
+      return `Q1 is ${q1.decision === null ? "undecided" : `"${q1.decision}"`}, not Accept`;
+  }
+  return null;
 }
 
 /** Paths a code change is judged on: everything but plan logs and ledgers. */
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 5f03e6b95..53e86e1f0 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -5,7 +5,7 @@ import * as path from "node:path";
 
 import { afterEach, describe, expect, it } from "vitest";
 
-import { runCommand } from "../lib";
+import { EXIT, runCommand } from "../lib";
 import {
   extractPlanSummary,
   parsePlans,
@@ -878,4 +878,81 @@ describe("plan review summary and unreviewed listing", () => {
     });
     expect(pending[0]!.command).toContain(path.join(wt, newerRel));
   });
+
+  it("bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths", async () => {
+    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-oob-")));
+    dirs.push(base);
+    const repo = path.join(base, "repo");
+    const outside = path.join(base, "outside");
+    const symRepo = path.join(base, "sym-repo");
+    fs.mkdirSync(repo, { recursive: true });
+    fs.mkdirSync(outside, { recursive: true });
+
+    const git = (args: string[], cwd = repo) => {
+      const r = spawnSync("git", args, { cwd, encoding: "utf-8" });
+      expect(r.status).toBe(0);
+    };
+    git(["init", "-q", "-b", "main"]);
+    git(["config", "user.email", "test@example.com"]);
+    git(["config", "user.name", "Test"]);
+    fs.writeFileSync(path.join(repo, "README.md"), "# repo\n");
+    git(["add", "README.md"]);
+    git(["commit", "-q", "-m", "init"]);
+    fs.symlinkSync(repo, symRepo);
+
+    const planRel = "docs/plans/202612/909-oob-plan.md";
+    const planAbs = path.join(repo, planRel);
+    fs.mkdirSync(path.dirname(planAbs), { recursive: true });
+    fs.writeFileSync(planAbs, "## Narrative\n\nReject out-of-repo decision file paths.\n");
+    const statusRel = "docs/plans/202612/logs/909-oob/status.jsonl";
+
+    const runSummary = async (cwd: string, args: string[]) => {
+      const out: string[] = [];
+      const err: string[] = [];
+      const code = await runCommand(["plans", "summary", ...args, "--json"], [plansCommand], {
+        classicVerbs: new Set(),
+        cwd,
+        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+      });
+      return {
+        code,
+        stdout: out.join(""),
+        stderr: err.join(""),
+      };
+    };
+
+    // 1. Absolute out-of-repo --decision-file must be rejected with EXIT.USAGE.
+    const outsideAbs = path.join(outside, "build-decision-1-1.md");
+    const absRes = await runSummary(repo, [
+      `--plan=${planRel}`,
+      `--status=${statusRel}`,
+      `--decision-file=${outsideAbs}`,
+    ]);
+    expect(absRes.code).toBe(EXIT.USAGE);
+    expect(absRes.stdout).not.toContain(outsideAbs);
+
+    // 2. Relative ../ traversal escaping repoRoot must be rejected with EXIT.USAGE.
+    const traversalRel = "../outside/build-decision-1-1.md";
+    const travRes = await runSummary(repo, [
+      `--plan=${planRel}`,
+      `--status=${statusRel}`,
+      `--decision-file=${traversalRel}`,
+    ]);
+    expect(travRes.code).toBe(EXIT.USAGE);
+    expect(travRes.stdout).not.toContain(traversalRel);
+
+    // 3. Uncreated-parent symlinked path inside repoRoot normalizes to repo-relative POSIX path.
+    const uncreatedRel = "docs/plans/202612/logs/909-uncreated-parent/nested/build-decision-1-1.md";
+    const uncreatedSymAbs = path.join(symRepo, uncreatedRel);
+    const symRes = await runSummary(repo, [
+      `--plan=${planRel}`,
+      `--status=${statusRel}`,
+      `--decision-file=${uncreatedSymAbs}`,
+    ]);
+    expect(symRes.code, symRes.stderr).toBe(EXIT.OK);
+    const parsed = JSON.parse(symRes.stdout) as { comment: string };
+    expect(parsed.comment).toContain(`--file="${uncreatedRel}"`);
+    expect(parsed.comment).not.toContain(symRepo);
+    expect(parsed.comment).not.toContain(base);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index bd4ee7808..df91854ad 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -756,18 +756,27 @@ export const plansCommand: CommandSpec = {
           const decisionAbs = path.resolve(ctx.cwd, decisionFlag);
           decisionSet.add(path.relative(ctx.cwd, decisionAbs));
           const { real: targetReal, ancestor } = canonicalPathWithAncestor(decisionAbs);
+          const cwdTopRes = runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
+          const cwdRoot = safeRealpath(
+            cwdTopRes.ok && cwdTopRes.stdout.trim() !== "" ? cwdTopRes.stdout.trim() : ctx.cwd,
+          );
           const targetTopRes = runGit(ancestor, ["rev-parse", "--show-toplevel"]);
-          const topRes =
+          const targetRoot =
             targetTopRes.ok && targetTopRes.stdout.trim() !== ""
-              ? targetTopRes
-              : runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
-          const repoRoot = safeRealpath(
-            topRes.ok && topRes.stdout.trim() !== "" ? topRes.stdout.trim() : ctx.cwd,
-          );
+              ? safeRealpath(targetTopRes.stdout.trim())
+              : undefined;
+          const allowedRoots =
+            cwdTopRes.ok && cwdTopRes.stdout.trim() !== "" ? activeRoots(cwdRoot) : [cwdRoot];
+          const repoRoot =
+            targetRoot !== undefined && allowedRoots.includes(targetRoot) ? targetRoot : cwdRoot;
           const rel = path.relative(repoRoot, targetReal).replace(/\\/g, "/");
-          if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
-            decisionForSummary = rel;
+          if (rel === "" || rel.startsWith("..") || path.isAbsolute(rel)) {
+            throw new CommandError(
+              EXIT.USAGE,
+              "--decision-file must resolve inside the repository root",
+            );
           }
+          decisionForSummary = rel;
         }
         if (fs.existsSync(logDir)) {
           for (const f of fs.readdirSync(logDir)) {
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index e3935c3ad..ffb77123f 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3483,5 +3483,66 @@ describe("buildSummary", () => {
       const section = decisionsSection(s.markdown);
       expect(section).not.toContain("Needs your confirmation: ship asks.");
     });
+
+    it("stateAtBuild does not report Confirmed by you when owner answers Stop on an assumed build.plan pause", () => {
+      const headlessChoice = {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-16T00:02:00Z",
+        file: PLAN_DEC,
+        q: 1,
+        answer: "Accept (assumed)",
+        by: "headless",
+        assumed: true,
+        runtime: "GITHUB_ACTION",
+        point: "build.plan",
+        why: "headless",
+        question: "Plan review",
+        chose: "A) Accept",
+        reason: "build never blocks on a plan review",
+      };
+      const ownerStop = {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-16T00:05:00Z",
+        file: PLAN_DEC,
+        q: 1,
+        answer: "B",
+        by: "owner",
+        assumed: false,
+      };
+      const statusRows = [
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-16T00:00:00Z",
+          decisionLayout: "rows",
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-16T00:01:00Z",
+          file: PLAN_DEC,
+          provenance: 1,
+        },
+        headlessChoice,
+        ownerStop,
+      ];
+      const s = buildSummary(
+        input({
+          planReviewed: false,
+          rows: [decisionStepRow, headlessChoice, ownerStop],
+          decisionFiles: [PLAN_DEC],
+          read: reader({
+            [PLAN_DEC]: PLAN_DEC_TEXT,
+            [`${PLAN_LOG}/status.jsonl`]:
+              statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
+          }),
+        }),
+      );
+      expect(s.verdict).toBe("CONCERNS");
+      const section = decisionsSection(s.markdown);
+      expect(section).not.toContain("Confirmed by you.");
+    });
   });
 });
diff --git a/DETAILS.md b/DETAILS.md
index f2299ff7a..d91fd5be8 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2534 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2537 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>277 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 056af26dc..706c4ff56 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -608,7 +608,18 @@ export function routeProblem(read, rel) {
     if (status === "OPEN")
         return "the pause still has unanswered questions";
     const stopped = items.find((i) => /^Stop\b/i.test((i.decision ?? "").trim()));
-    return stopped === undefined ? null : `Q${stopped.n} was answered Stop`;
+    if (stopped !== undefined)
+        return `Q${stopped.n} was answered Stop`;
+    if (decisionFileHeader(read, rel).From === "plan") {
+        const q1 = items.find((i) => i.n === 1);
+        if (q1 === undefined)
+            return "plan review pause has no Q1";
+        if (q1.rejected)
+            return "Q1 is rejected, not Accept";
+        if (q1.decision === null || !ACCEPTED.test(q1.decision))
+            return `Q1 is ${q1.decision === null ? "undecided" : `"${q1.decision}"`}, not Accept`;
+    }
+    return null;
 }
 /** Paths a code change is judged on: everything but plan logs and ledgers. */
 export const SOURCE_PATHS = [
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 3879c3110..4bf282336 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -659,15 +659,19 @@ export const plansCommand = {
                     const decisionAbs = path.resolve(ctx.cwd, decisionFlag);
                     decisionSet.add(path.relative(ctx.cwd, decisionAbs));
                     const { real: targetReal, ancestor } = canonicalPathWithAncestor(decisionAbs);
+                    const cwdTopRes = runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
+                    const cwdRoot = safeRealpath(cwdTopRes.ok && cwdTopRes.stdout.trim() !== "" ? cwdTopRes.stdout.trim() : ctx.cwd);
                     const targetTopRes = runGit(ancestor, ["rev-parse", "--show-toplevel"]);
-                    const topRes = targetTopRes.ok && targetTopRes.stdout.trim() !== ""
-                        ? targetTopRes
-                        : runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
-                    const repoRoot = safeRealpath(topRes.ok && topRes.stdout.trim() !== "" ? topRes.stdout.trim() : ctx.cwd);
+                    const targetRoot = targetTopRes.ok && targetTopRes.stdout.trim() !== ""
+                        ? safeRealpath(targetTopRes.stdout.trim())
+                        : undefined;
+                    const allowedRoots = cwdTopRes.ok && cwdTopRes.stdout.trim() !== "" ? activeRoots(cwdRoot) : [cwdRoot];
+                    const repoRoot = targetRoot !== undefined && allowedRoots.includes(targetRoot) ? targetRoot : cwdRoot;
                     const rel = path.relative(repoRoot, targetReal).replace(/\\/g, "/");
-                    if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
-                        decisionForSummary = rel;
+                    if (rel === "" || rel.startsWith("..") || path.isAbsolute(rel)) {
+                        throw new CommandError(EXIT.USAGE, "--decision-file must resolve inside the repository root");
                     }
+                    decisionForSummary = rel;
                 }
                 if (fs.existsSync(logDir)) {
                     for (const f of fs.readdirSync(logDir)) {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 1b343c3fb..2cb356591 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2534 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2537 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>277 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -293,7 +293,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_loops["loops<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>81 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>53 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_plans["plans<br/>29 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_plans["plans<br/>30 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
@@ -304,7 +304,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>20 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_steps["steps<br/>107 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_summary["summary<br/>37 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_summary["summary<br/>39 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>36 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests["tests<br/>162 symbols · 1 files"]
@@ -378,6 +378,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_summary -->|26| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tests -->|26| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
@@ -392,7 +393,6 @@ flowchart LR
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_checks_before_index -->|21| n_bkit_core_engine_checks_before_repo
-  n_bkit_core_engine_commands_workflow_summary -->|21| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_locks -->|20| n_bkit_core_engine_commands_lib
