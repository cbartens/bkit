diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index 515248662..0859950e4 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -978,6 +978,8 @@ describe("disabled candidate challenge round 1 findings (group 3)", () => {
     expect(fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8")).not.toContain(
       "## Pending Full Review",
     );
+    git("add", STATUS);
+    git("commit", "-q", "-m", "record verify attempt 2");
 
     // Intervening committed build-decision advances HEAD past input.currentRevision.
     const dest3 = `${LOG_DIR}/build-plan-verify-1-3.md`;
@@ -993,14 +995,17 @@ describe("disabled candidate challenge round 1 findings (group 3)", () => {
     write(
       decisionFile,
       [
+        "Status: DECIDED",
         "Question: VERIFY_GAPS",
         "From: verify",
         "Group: 1",
+        "Source changed: false",
         "",
-        "**Q1 — Verify recovery:** continue full verify?",
-        "A) Fix now — continue",
+        "**Q1 — Verify recovery:** accept gap and continue?",
+        "A) Accept — accept and continue",
         "B) Stop — stop",
-        "Recommended: A) Fix now — continue",
+        "Recommended: A) Accept — accept and continue",
+        "Decision: Accept — accept and continue",
         "Default if unanswered: wait",
         "",
       ].join("\n"),
@@ -1336,8 +1341,8 @@ describe("disabled candidate challenge round 1 findings (group 3)", () => {
     expect(sameRev.retained).toEqual([]);
 
     write(CANDIDATE_PLAN, candidatePlan());
-    write("src/b.ts", "export const b = 3;\n");
-    git("add", ".");
+    write("src/b.ts", "export const b = 4;\n");
+    git("add", CANDIDATE_PLAN, "src/b.ts");
     git("commit", "-q", "-m", "revert plan at current and fix task 2");
     const currentRev = git("rev-parse", "HEAD");
     expect(bkit("context", "diff", `--base=${reviewedRev}`, `--artifact=${diff}`).status).toBe(0);
@@ -1362,6 +1367,7 @@ describe("disabled candidate challenge round 1 findings (group 3)", () => {
     expect(revertedPlan.scope).toBe("full");
     expect(revertedPlan.retained).toEqual([]);
 
+    fs.rmSync(path.join(cwd, diff), { force: true });
     // 3. planRevision on a non-ancestor branch forces full review.
     const clean = candidateFixture();
     git("checkout", "-q", "-b", "other-plan-branch", "dev");
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 188ed948a..e5c4954e4 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -436,3 +436,4 @@
 {"schema":3,"ts":1798344400192,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":32,"lastConfirmed":1798344400192}
 {"schema":3,"ts":1798351785337,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":33,"lastConfirmed":1798351785337}
 {"schema":3,"ts":1798352404255,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":20,"lastConfirmed":1798352404255}
+{"schema":3,"ts":1798353730227,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":34,"lastConfirmed":1798353730227}
