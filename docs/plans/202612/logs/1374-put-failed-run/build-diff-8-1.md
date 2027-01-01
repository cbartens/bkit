diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 033eeaf5c..1e9390ae7 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -4689,16 +4689,16 @@ describe("bkit workflows handover", () => {
     const sharedRow = rowFor("build", blobOf(cwd));
     await handOver(cwd, "build", "--push", "--open-pr=none");
     expect(handoverRowsOn(remote, "dev")).toEqual([sharedRow]);
-    // The landing took the run's rows out of the local log.
-    expect(handoverRows(cwd)).toEqual([]);
+    // The landing brings local dev level, so the log holds the landed row once.
+    expect(handoverRows(cwd)).toEqual([sharedRow]);
 
     await handOver(cwd, "build", "--push", "--open-pr=none");
-    expect(handoverRows(cwd)).toEqual([]);
+    expect(handoverRows(cwd)).toEqual([sharedRow]);
     expect(handoverRowsOn(remote, "dev")).toEqual([sharedRow]);
     // The same text on disk again: origin/dev's row already names it.
     write(cwd, HANDOVER_REL, BROKE);
     await handOver(cwd, "build");
-    expect(handoverRows(cwd)).toEqual([]);
+    expect(handoverRows(cwd)).toEqual([sharedRow]);
 
     const landedAt = String(handoverRowsOn(remote, "dev")[0]!.at);
     write(cwd, "s/prompt.md", "/bkit-debug #12\n");
