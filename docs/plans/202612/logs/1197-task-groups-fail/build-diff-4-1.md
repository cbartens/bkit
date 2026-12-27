diff --git a/.bkit/core/engine/audits/repo/package-json.test.ts b/.bkit/core/engine/audits/repo/package-json.test.ts
index e2c367acc..2575b85ae 100644
--- a/.bkit/core/engine/audits/repo/package-json.test.ts
+++ b/.bkit/core/engine/audits/repo/package-json.test.ts
@@ -91,8 +91,13 @@ describe("package.json manifest invariants (BAR-138)", () => {
   it("bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist", () => {
     const { result, calls } = generationFixture(false, false);
     expect(result.status, result.stdout + result.stderr).toBe(0);
-    const prettierCore = calls.findLastIndex((line) =>
-      /(?:prettier.*--write|^--write).*\.bkit\/core(?:\s|$)|^format$/.test(line),
+    const prettierCorePattern = /(?:prettier.*--write|^--write).*\.bkit\/core(?:\s|$)|^format$/;
+    const prettierCore = Math.max(
+      -1,
+      ...calls
+        .map((line, index) => ({ line, index }))
+        .filter(({ line }) => prettierCorePattern.test(line))
+        .map(({ index }) => index),
     );
     const lastBuild = calls.lastIndexOf("build");
     const upgrade = calls.findIndex((line) => line.startsWith("bkit upgrade"));
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index e79df38b2..0de2974cc 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -436,3 +436,4 @@
 {"schema":3,"ts":1798340035551,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":8,"lastConfirmed":1798340035551}
 {"schema":3,"ts":1798352291086,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":31,"lastConfirmed":1798352291086}
 {"schema":3,"ts":1798354102988,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":19,"lastConfirmed":1798354102988}
+{"schema":3,"ts":1798354895555,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":32,"lastConfirmed":1798354895555}
