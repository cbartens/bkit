diff --git a/.bkit/core/engine/commands/workflow/tests-base.test.ts b/.bkit/core/engine/commands/workflow/tests-base.test.ts
index 8c3e03473..a754ce753 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.test.ts
@@ -1515,7 +1515,7 @@ describe("proveAtParent shared detached-worktree runner", () => {
     expect(fast?.timedOut).toBe(false);
     expect(fast?.exitCode).toBe(1);
     expect(fast?.cases).toEqual([
-      expect.objectContaining({ name: "fast case", passed: false, message: "pre-fix boom" }),
+      expect.objectContaining({ name: "fast case", state: "failure", message: "pre-fix boom" }),
     ]);
   });
 });
