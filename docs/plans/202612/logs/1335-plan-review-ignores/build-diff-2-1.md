diff --git a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
index 78780467e..2e04792b2 100644
--- a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
@@ -1484,18 +1484,22 @@ describe("plan ask settings real-CLI integration", () => {
 
     // Resume after the package flips: no new row, the saved ask stays.
     setPackage(cwd, { plan: { ask: true } });
-    const bytes = read(cwd, statusPath);
+    const savedStart = rows().filter((r) => r.type === "workflow-started");
+    expect(savedStart).toHaveLength(1);
     const second = start();
     expect(second.json).toMatchObject({ resumed: true });
-    expect(read(cwd, statusPath)).toBe(bytes);
+    // A resume may append a session row; the saved workflow-started row stays as it was.
+    expect(rows().filter((r) => r.type === "workflow-started")).toEqual(savedStart);
+    expect(savedStart[0]?.limits?.["build.plan"]).toEqual({ ask: false });
     expect(maxOf(cwd, home).json).toMatchObject({ ask: false, limitsFrom: "run" });
 
     // A resumed legacy row keeps its saved ask against the package too.
     write(cwd, statusPath, jsonl([startedRow("build", { "build.plan": { ask: true, max: 1 } })]));
     setPackage(cwd, { plan: { ask: false } });
-    const legacyBytes = read(cwd, statusPath);
+    const legacyStart = rows().filter((r) => r.type === "workflow-started");
+    expect(legacyStart).toHaveLength(1);
     expect(start().json).toMatchObject({ resumed: true });
-    expect(read(cwd, statusPath)).toBe(legacyBytes);
+    expect(rows().filter((r) => r.type === "workflow-started")).toEqual(legacyStart);
     expect(maxOf(cwd, home).json).toMatchObject({ ask: true });
 
     // Headless never asks, whatever the run saved.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 026d0c1bc..1378acebb 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -404,3 +404,4 @@
 {"schema":3,"ts":1797935731608,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":29,"lastConfirmed":1797935731608}
 {"schema":3,"ts":1797935757986,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":32,"lastConfirmed":1797935757986}
 {"schema":3,"ts":1798162891067,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":33,"lastConfirmed":1798162891067}
+{"schema":3,"ts":1798189297411,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":28,"lastConfirmed":1798189297411}
