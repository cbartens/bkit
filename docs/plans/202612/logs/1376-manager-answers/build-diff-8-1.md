diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index c89ec2646..f541a6f01 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3365,7 +3365,7 @@ describe("buildSummary", () => {
       repo.commit({ [guard]: "// guard, fixed\n", [HARD_CASES]: denied(["sudo ls"]) });
       repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
       repo.write(plan, donePlan);
-      const row = managerRow(guard, { at: "2026-12-29T00:02:00Z" });
+      const row = managerRow(guard, { at: "2026-12-29T00:02:00Z", guardFiles: [guard] });
       const { decText, statusText } = managerFix(guard, row);
       repo.write(DEC, decText);
       repo.write(status, `${statusText}\n`);
@@ -3621,7 +3621,10 @@ describe("buildSummary", () => {
       expect(recorded.verdict).toBe("FAIL");
 
       const title = `Task 4 [${guard}:3]`;
-      const asked = await nextSummary(title, applied(title, "fixes the retry"));
+      const asked = await nextSummary(title, {
+        ...applied(title, "fixes the retry"),
+        guardFiles: [guard],
+      });
       expect(asked.markdown).toContain("no must-block cases");
       expect(asked.verdict).toBe("FAIL");
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 71e83ff87..b03ed5c6f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -43,3 +43,7 @@
 {"schema":3,"ts":1798611853385,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":43,"lastConfirmed":1798611853385}
 {"schema":3,"ts":1798613580795,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/summary.test.ts` \"workflows summary keeps the guard FAIL after the build is started again\", `.bkit/core/engine/commands/workflow/summary.test.ts` \"an earlier manager answer whose reason alone names a guard file does not fail the next summary\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"a1f46ce64406ad9c1bcfcf958e21efd1f721dac5"},"recurrenceCount":1}
 {"schema":3,"ts":1798613714093,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":44,"lastConfirmed":1798613714093}
+{"schema":3,"ts":1798613786693,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":45,"lastConfirmed":1798613786693}
+{"schema":3,"ts":1798614007019,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":46,"lastConfirmed":1798614007019}
+{"schema":3,"ts":1798614900218,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":47,"lastConfirmed":1798614900218}
+{"schema":3,"ts":1798615120484,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":48,"lastConfirmed":1798615120484}
