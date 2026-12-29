diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 32f433195..65b8a39e3 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -8494,6 +8494,19 @@ describe("PLAN_REVIEW sensitive-file authorization", () => {
         bkit: { workflows: { build: { plan: { ask: false } } } },
       }),
     );
+    fs.writeFileSync(
+      path.join(root, "docs/plans/202610/7-x-plan.md"),
+      [
+        "# Feature Plan",
+        "",
+        "## Breaking Changes & Naming Review",
+        "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+        "",
+        "### Human Confirmation",
+        "- [ ] **Breaking Changes confirmed**",
+        "",
+      ].join("\n"),
+    );
     bindManagedRun(root);
 
     const sensitivePause = path.join(logs, "build-decision-1-1.md");
@@ -8507,7 +8520,7 @@ describe("PLAN_REVIEW sensitive-file authorization", () => {
         "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache step. Choosing Accept approves those listed edits. Accept the plan?",
         "A) Accept — the plan is built and the listed sensitive-file changes are approved",
         "B) Stop — the run ends here with a handover; the next run resumes here",
-        "Recommended: A) Accept — step 5: the plan is ready to build",
+        "Recommended: none — only you can approve a sensitive-file change",
         "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
         "",
       ].join("\n"),
@@ -8564,7 +8577,19 @@ describe("PLAN_REVIEW sensitive-file authorization", () => {
     expect(resumed.json.approvedSensitive).toBe(answers.json.approvedSensitive);
 
     // Generic PLAN_REVIEW omitting Sensitive-file changes never authorizes sensitive edits.
-    const genericPause = path.join(logs, "build-decision-1-2.md");
+    const generic = checkout();
+    fs.writeFileSync(
+      path.join(generic.root, "docs/plans/202610/7-x-plan.md"),
+      [
+        "# Feature Plan",
+        "",
+        "## Breaking Changes & Naming Review",
+        "**Sensitive-file changes:** None.",
+        "",
+      ].join("\n"),
+    );
+    seedStatus(generic.logs);
+    const genericPause = path.join(generic.logs, "build-decision-1-2.md");
     fs.writeFileSync(
       genericPause,
       [
@@ -8580,16 +8605,21 @@ describe("PLAN_REVIEW sensitive-file authorization", () => {
         "",
       ].join("\n"),
     );
-    expect((await run(["decisions", "counts", `--decision=${genericPause}`], root)).code).toBe(0);
+    expect(
+      (await run(["decisions", "counts", `--decision=${genericPause}`], generic.root)).code,
+    ).toBe(0);
     expect(
       (
         await run(
           ["decisions", "apply", "--by=owner", `--file=${genericPause}`, "--answer=Q1=A"],
-          root,
+          generic.root,
         )
       ).code,
     ).toBe(0);
-    const genericAnswers = await run(["decisions", "answers", `--file=${genericPause}`], root);
+    const genericAnswers = await run(
+      ["decisions", "answers", `--file=${genericPause}`],
+      generic.root,
+    );
     expect(genericAnswers.code, genericAnswers.err).toBe(0);
     expect(genericAnswers.json.approvedSensitive).toBeFalsy();
 
