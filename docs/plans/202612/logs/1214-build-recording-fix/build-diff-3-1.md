diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 8fa354efb..59ec9c3cc 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -2680,6 +2680,29 @@ describe("bkit decisions apply --by=owner and pending", () => {
     expect(answerRows(out)[0]).toMatchObject({ q: 2, by: "owner", fixTask: 31 });
   });
 
+  it("--answer with no --by on a question already recorded Fix now names the lone --fix-task form", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, ITEMS);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+          root,
+        )
+      ).code,
+    ).toBe(0);
+    expect(answerRows(out).find((x) => x.q === 2)).toMatchObject({ by: "headless" });
+    const before = answerRows(out).length;
+    const r = await lone(root, out, "--answer=Q2=B", "--fix-task=Q2=31");
+    const text = `${r.err}${JSON.stringify(r.json)}`;
+    expect(r.code).toBe(2);
+    expect(text).toContain("--answer needs --by=owner");
+    expect(text).toContain("--fix-task=Q");
+    expect(text).toContain("no --by");
+    expect(answerRows(out)).toHaveLength(before);
+  });
+
   it("refuses an --answer that is not Q{n} and an option letter", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 1);
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 1d7a12682..327cbc89b 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -1114,7 +1114,22 @@ export const decisionsCommand: CommandSpec = {
         const loneFixTask =
           fixTasks.length > 0 && answers.length === 0 && !confirmation && reasonFile === undefined;
         if (by === undefined) {
-          if (answers.length > 0) throw new CommandError(EXIT.USAGE, "--answer needs --by=owner");
+          if (answers.length > 0) {
+            const recorded = decisionItems(readIf, file);
+            const settled =
+              recorded.length > 0 &&
+              answers.every((a) => {
+                const n = Number(/^Q(\d+)=/.exec(a)?.[1]);
+                const it = recorded.find((i) => i.n === n);
+                return it?.by !== undefined && it.decision?.startsWith("Fix now") === true;
+              });
+            throw new CommandError(
+              EXIT.USAGE,
+              settled
+                ? "--answer needs --by=owner. A Fix now is already recorded: pass --fix-task=Q{n}={N} alone, with no --by and no --answer, so the recorded answer keeps who gave it"
+                : "--answer needs --by=owner",
+            );
+          }
           if (!loneFixTask)
             throw new CommandError(
               EXIT.USAGE,
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index fb6f681ac..cd97045d1 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -895,8 +895,18 @@ export const decisionsCommand = {
                 const confirmation = ctx.flags.confirm === true || ctx.flags.reject === true || ctx.flags.q !== undefined;
                 const loneFixTask = fixTasks.length > 0 && answers.length === 0 && !confirmation && reasonFile === undefined;
                 if (by === undefined) {
-                    if (answers.length > 0)
-                        throw new CommandError(EXIT.USAGE, "--answer needs --by=owner");
+                    if (answers.length > 0) {
+                        const recorded = decisionItems(readIf, file);
+                        const settled = recorded.length > 0 &&
+                            answers.every((a) => {
+                                const n = Number(/^Q(\d+)=/.exec(a)?.[1]);
+                                const it = recorded.find((i) => i.n === n);
+                                return it?.by !== undefined && it.decision?.startsWith("Fix now") === true;
+                            });
+                        throw new CommandError(EXIT.USAGE, settled
+                            ? "--answer needs --by=owner. A Fix now is already recorded: pass --fix-task=Q{n}={N} alone, with no --by and no --answer, so the recorded answer keeps who gave it"
+                            : "--answer needs --by=owner");
+                    }
                     if (!loneFixTask)
                         throw new CommandError(EXIT.USAGE, "--by must be headless, owner or rerun; leave it off only for a lone --fix-task");
                 }
