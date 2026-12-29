diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 179b1a4cf..ee6493d41 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -6,6 +6,7 @@ import * as path from "node:path";
 import { afterEach, describe, expect, it } from "vitest";
 
 import { EXIT, runCommand } from "../lib";
+import { sensitiveFileChanges } from "./context";
 import {
   extractPlanSummary,
   parsePlans,
@@ -1280,4 +1281,184 @@ describe("plan review summary and unreviewed listing", () => {
     expect(matching.sensitiveConfirmed).toBe(false);
     expect(matching.reviewed).toBe(true);
   });
+
+  it("plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW", async () => {
+    const planText = [
+      "# Feature Plan",
+      "",
+      "### Narrative",
+      "Update CI workflow and pre-push hook.",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:**",
+      "- `.github/workflows/ci.yml` — add unit shard",
+      "- `.husky/pre-push` — enforce gate order",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+
+    const runCase = async (name: string, decisionBody: string) => {
+      const dir = fs.realpathSync(
+        fs.mkdtempSync(path.join(os.tmpdir(), `bkit-plans-t15-${name}-`)),
+      );
+      dirs.push(dir);
+      const planRel = "docs/plans/202612/1155-t15-plan.md";
+      const logDirRel = "docs/plans/202612/logs/1155-t15";
+      const statusRel = `${logDirRel}/status.jsonl`;
+      const decRel = `${logDirRel}/build-decision-1-1.md`;
+      fs.mkdirSync(path.join(dir, logDirRel), { recursive: true });
+      fs.writeFileSync(path.join(dir, planRel), planText);
+      fs.writeFileSync(
+        path.join(dir, decRel),
+        [
+          "Question: PLAN_REVIEW",
+          "From: plan",
+          `Plan: ${planRel}`,
+          "Pause step: 4",
+          "",
+          decisionBody,
+          "A) Accept — approve and build",
+          "B) Stop — hand over",
+          "Recommended: none — only you can approve a sensitive-file change",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      );
+      fs.writeFileSync(
+        path.join(dir, statusRel),
+        [
+          JSON.stringify({
+            type: "workflow-started",
+            workflow: "build",
+            at: "2026-12-27T00:00:00Z",
+            plan: planRel,
+          }),
+          JSON.stringify({
+            type: "decision-counts",
+            workflow: "build",
+            file: decRel,
+            at: "2026-12-27T00:01:00Z",
+          }),
+          JSON.stringify({
+            type: "decision-answer",
+            workflow: "build",
+            file: decRel,
+            q: 1,
+            answer: "Accept — owner approved",
+            by: "owner",
+            assumed: false,
+            at: "2026-12-27T00:02:00Z",
+          }),
+        ].join("\n") + "\n",
+      );
+      const out: string[] = [];
+      const err: string[] = [];
+      const code = await runCommand(
+        ["plans", "summary", `--plan=${planRel}`, `--status=${statusRel}`, "--json"],
+        [plansCommand],
+        {
+          classicVerbs: new Set(),
+          cwd: dir,
+          io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+        },
+      );
+      expect(code, err.join("")).toBe(EXIT.OK);
+      return JSON.parse(out.join("")) as {
+        reviewed: boolean;
+        sensitiveChanges: string;
+        sensitiveConfirmed: boolean;
+      };
+    };
+
+    const generic = await runCase(
+      "generic",
+      "**Q1 — Plan review:** The plan is ready to build. Accept it?",
+    );
+    expect(generic.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(generic.sensitiveConfirmed).toBe(false);
+    expect(generic.reviewed).toBe(false);
+
+    const narrower = await runCase(
+      "narrower",
+      [
+        "**Q1 — Plan review:** **Sensitive-file changes:**",
+        "- `.github/workflows/ci.yml` — add unit shard",
+        "Choosing Accept approves those listed edits.",
+      ].join("\n"),
+    );
+    expect(narrower.sensitiveConfirmed).toBe(false);
+    expect(narrower.reviewed).toBe(false);
+
+    const covered = await runCase(
+      "covered",
+      [
+        "**Q1 — Plan review:** **Sensitive-file changes:**",
+        "- `.github/workflows/ci.yml` — add unit shard",
+        "- `.husky/pre-push` — enforce gate order",
+        "Choosing Accept approves those listed edits.",
+      ].join("\n"),
+    );
+    expect(covered.sensitiveConfirmed).toBe(false);
+    expect(covered.reviewed).toBe(true);
+  });
+
+  it("plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants", () => {
+    const headingAndCasingPlan = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes",
+      "<!-- **Sensitive-file changes:** `.github/workflows/commented.yml` — ignored -->",
+      "**Sensitive-File Changes:** `.github/workflows/ci.yml` — add cache step",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const headingSummary = extractPlanSummary(headingAndCasingPlan);
+    expect(headingSummary.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(headingSummary.sensitiveChanges).not.toContain("commented.yml");
+    expect(headingSummary.sensitiveConfirmed).toBe(false);
+    expect(sensitiveFileChanges(headingAndCasingPlan.split(/\r?\n/))).toContain(
+      ".github/workflows/ci.yml",
+    );
+
+    const inlineDashBulletPlan = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes",
+      "- **Sensitive-File Changes:** `.github/workflows/ci.yml` — add cache step",
+      "  - `.husky/pre-push` — enforce gate order",
+      "- Unrelated section bullet that must not be captured",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const dashSummary = extractPlanSummary(inlineDashBulletPlan);
+    expect(dashSummary.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(dashSummary.sensitiveChanges).toContain(".husky/pre-push");
+    expect(dashSummary.sensitiveChanges).not.toContain("Unrelated section bullet");
+    expect(dashSummary.sensitiveChanges).not.toContain("Breaking Changes confirmed");
+    expect(dashSummary.sensitiveConfirmed).toBe(false);
+    const dashRaw = sensitiveFileChanges(inlineDashBulletPlan.split(/\r?\n/));
+    expect(dashRaw).toContain(".github/workflows/ci.yml");
+    expect(dashRaw).toContain(".husky/pre-push");
+    expect(dashRaw).not.toContain("Unrelated section bullet");
+
+    const inlineStarBulletPlan = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes",
+      "* **Sensitive-File Changes:** `.github/workflows/ci.yml` — add unit shard",
+      "  * `.husky/pre-push` — enforce gate order",
+      "* Unrelated star bullet that must not be captured",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const starSummary = extractPlanSummary(inlineStarBulletPlan);
+    expect(starSummary.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(starSummary.sensitiveChanges).toContain(".husky/pre-push");
+    expect(starSummary.sensitiveChanges).not.toContain("Unrelated star bullet");
+    expect(starSummary.sensitiveChanges).not.toContain("Breaking Changes confirmed");
+  });
 });
