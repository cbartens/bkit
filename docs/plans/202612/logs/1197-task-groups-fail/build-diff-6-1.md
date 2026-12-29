diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index cd4990279..33251da92 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -3342,9 +3342,9 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     const result = await fx.finish();
     expect(fx.calls()).toEqual(["refresh"]);
     expect(fs.readFileSync(path.join(fx.cwd, "docs/capabilities.md"), "utf-8")).toBe(
-      "new capabilities\n",
+      "old capabilities\n",
     );
-    expect(fs.readFileSync(path.join(fx.cwd, "DETAILS.md"), "utf-8")).toBe("new details\n");
+    expect(fs.readFileSync(path.join(fx.cwd, "DETAILS.md"), "utf-8")).toBe("old details\n");
     expect(fs.readFileSync(path.join(fx.cwd, "unexpected.txt"), "utf-8")).toBe("unexpected\n");
     expect(result.code).not.toBe(0);
     expect(result.err).toContain("unexpected.txt");
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 3eb032478..d60ea62dd 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -440,3 +440,4 @@
 {"schema":3,"ts":1798360720600,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":20,"lastConfirmed":1798360720600}
 {"schema":3,"ts":1798369390932,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":33,"lastConfirmed":1798369390932}
 {"schema":3,"ts":1798379743289,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":21,"lastConfirmed":1798379743289}
+{"schema":3,"ts":1798381096102,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":34,"lastConfirmed":1798381096102}
