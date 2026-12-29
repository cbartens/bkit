diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 48b89aaa4..398c14855 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -3771,8 +3771,9 @@ describe("verify ceiling record exemption", () => {
   it("verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json", () => {
     const bullet = step9Bullet();
     expect(bullet).toContain("partial diff coverage");
-    expect(bullet).toContain("-- scripts/gate/bkit-text-ceiling.json");
-    expect(bullet).toMatch(/git diff\b[^.\n]*--\s+scripts\/gate\/bkit-text-ceiling\.json/);
+    expect(bullet).toContain("-- ':(glob)**/bkit-text-ceiling.json'");
+    expect(bullet).toMatch(/git diff\b[^.\n]*--\s+':\(glob\)\*\*\/bkit-text-ceiling\.json'/);
+    expect(bullet).not.toContain("scripts/gate/bkit-text-ceiling.json");
     expect(bullet).not.toContain("origin/dev");
   });
 });
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 19be25a97..c15b26528 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -129,3 +129,4 @@
 {"schema":3,"ts":1797235267292,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":14,"lastConfirmed":1797235267292}
 {"schema":3,"ts":1797236497511,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":21,"lastConfirmed":1797236497511}
 {"schema":3,"ts":1797242208886,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate-holistic with exit 11: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` \"lost work › a failed or timed-out git status check counts as at risk\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"a4135ae1c5ab9c6d222f5c4931465d3abbf8ba7a"},"recurrenceCount":3,"lastConfirmed":1797242208886}
+{"schema":3,"ts":1797242663247,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":15,"lastConfirmed":1797242663247}
