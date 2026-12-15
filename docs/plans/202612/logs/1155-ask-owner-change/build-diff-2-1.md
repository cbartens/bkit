diff --git a/.bkit/core/engine/audits/templates/template-shape.test.ts b/.bkit/core/engine/audits/templates/template-shape.test.ts
index 4f77877e6..07f4dd7d0 100644
--- a/.bkit/core/engine/audits/templates/template-shape.test.ts
+++ b/.bkit/core/engine/audits/templates/template-shape.test.ts
@@ -254,7 +254,7 @@ describe("template shape", () => {
     expect(listAt).toBeLessThan(boxAt);
     const box = section.slice(boxAt).split("\n")[0]!;
     expect(box).toMatch(/sensitive/i);
-    expect(text.match(/\*\*Breaking Changes confirmed:\*\*/g)).toHaveLength(1);
+    expect(section.match(/^- \[[ x]\] \*\*Breaking Changes confirmed:\*\*/gm)).toHaveLength(1);
   });
 
   it("no plan prompt defers a rule to the template", () => {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 8dae48a60..25f53c6ec 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -120,3 +120,4 @@
 {"schema":3,"ts":1797047457990,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":22,"lastConfirmed":1797047457990}
 {"schema":3,"ts":1797154607434,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":13,"lastConfirmed":1797154607434}
 {"schema":3,"ts":1797155080182,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":6,"lastConfirmed":1797155080182}
+{"schema":3,"ts":1797155312366,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":14,"lastConfirmed":1797155312366}
