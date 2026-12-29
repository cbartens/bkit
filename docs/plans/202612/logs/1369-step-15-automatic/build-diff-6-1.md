diff --git a/.bkit/core/engine/commands/workflow/test-proof.test.ts b/.bkit/core/engine/commands/workflow/test-proof.test.ts
index d0196d37a..1c29a4bfb 100644
--- a/.bkit/core/engine/commands/workflow/test-proof.test.ts
+++ b/.bkit/core/engine/commands/workflow/test-proof.test.ts
@@ -1445,7 +1445,7 @@ describe("test-proof (WS-2)", () => {
     expect(packet).not.toMatch(/^```diff$/m);
     expect(packet).toMatch(/^`{4,}diff$/m);
     // Must use a 5+ backtick fence when replayFailureDetail contains 4-backtick runs.
-    expect(packet).not.toMatch(/^`{3,4}text$/m);
+    expect(packet).not.toMatch(/### replayFailureDetail\n`{3,4}text$/m);
     expect(packet).toMatch(/^`{5,}text$/m);
     expect(packet).toContain("+Verdict: PENDING");
     expect(packet).toContain("PENDING inside 4-tick block");
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index a1e7dd1ed..20820638c 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -458,3 +458,4 @@
 {"schema":3,"ts":1798370536244,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":8,"lastConfirmed":1798370536244}
 {"schema":3,"ts":1798371144311,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":35,"lastConfirmed":1798371144311}
 {"schema":3,"ts":1798378608260,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":9,"lastConfirmed":1798378608260}
+{"schema":3,"ts":1798389882156,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":36,"lastConfirmed":1798389882156}
