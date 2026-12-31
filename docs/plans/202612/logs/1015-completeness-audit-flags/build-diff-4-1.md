diff --git a/.bkit/core/engine/commands/lib.test.ts b/.bkit/core/engine/commands/lib.test.ts
index c640853b6..337eb51d9 100644
--- a/.bkit/core/engine/commands/lib.test.ts
+++ b/.bkit/core/engine/commands/lib.test.ts
@@ -1017,6 +1017,31 @@ describe("resolveActiveRun", () => {
     });
   });
 
+  it("selects the checkout-changed run when dev and origin/dev have diverged and both are in the branch", () => {
+    const root = repoWithRuns("902-y");
+    // `origin/dev` gains another feature's unfinished log that local `dev` does not have.
+    sh(root, "checkout", "-q", "-b", "upstream");
+    seedRun(root, "903-z");
+    sh(root, "add", "-A");
+    sh(root, "commit", "-q", "-m", "log landed on origin/dev");
+    sh(root, "update-ref", "refs/remotes/origin/dev", "HEAD");
+    // Local `dev` holds an unpushed commit with one more unfinished log.
+    sh(root, "checkout", "-q", "dev");
+    seedRun(root, "904-w");
+    sh(root, "add", "-A");
+    sh(root, "commit", "-q", "-m", "unpushed log on local dev");
+    sh(root, "checkout", "-q", "-b", "claude/topic");
+    sh(root, "merge", "-q", "--no-edit", "refs/remotes/origin/dev");
+    const own = seedRun(root, "901-x");
+    sh(root, "add", "-A");
+    sh(root, "commit", "-q", "-m", "own run");
+    expect(resolveActiveRun({ cwd: root })).toEqual({
+      workflow: "build",
+      file: own,
+      bookRoot: root,
+    });
+  });
+
   it("journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist", async () => {
     const root = repoWithRuns("901-x", "902-y", "903-z", "904-w");
     sh(root, "checkout", "-q", "-b", "feat/901-x");
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index f1e6d044b..8ae1c86a0 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -634,23 +634,21 @@ function lockedRuns(top: string, root: string): ActiveRun[] {
 }
 
 /**
- * The `status.jsonl` files the checkout `top` changed: commits since the merge base nearest
- * `HEAD` among the trunk branches that exist, the working tree and untracked files.
+ * The `status.jsonl` files the checkout `top` changed: those whose working tree differs from
+ * the merge base with every trunk branch that exists (from `HEAD` when none does), plus
+ * untracked files.
  */
 function changedLogs(top: string): string[] {
   const spec = ":(glob)docs/plans/*/logs/*/status.jsonl";
-  let base = "HEAD";
-  let ahead = Infinity;
-  for (const trunk of [DEV, `origin/${DEV}`, MAIN, `origin/${MAIN}`]) {
-    const found = git(top, ["merge-base", "HEAD", trunk]);
-    if (!found) continue;
-    const count = Number(git(top, ["rev-list", "--count", `${found}..HEAD`]));
-    if (count < ahead) [base, ahead] = [found, count];
-  }
-  const listed = [
-    git(top, ["diff", "--name-only", base, "--", spec]),
-    git(top, ["ls-files", "--others", "--exclude-standard", "--", spec]),
-  ].flatMap((out) => (out ?? "").split("\n").filter((line) => line !== ""));
+  const bases = [DEV, `origin/${DEV}`, MAIN, `origin/${MAIN}`].flatMap(
+    (trunk) => git(top, ["merge-base", "HEAD", trunk]) || [],
+  );
+  const [first = new Set<string>(), ...others] = (bases.length > 0 ? bases : ["HEAD"]).map(
+    (base) => new Set((git(top, ["diff", "--name-only", base, "--", spec]) ?? "").split("\n")),
+  );
+  const changed = [...first].filter((rel) => others.every((differs) => differs.has(rel)));
+  const untracked = git(top, ["ls-files", "--others", "--exclude-standard", "--", spec]) ?? "";
+  const listed = [...changed, ...untracked.split("\n")].filter((rel) => rel !== "");
   return [...new Set(listed)].map((rel) => path.join(top, rel));
 }
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index e9507b9c8..2ec62b072 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -22,3 +22,5 @@
 {"schema":3,"ts":1798596051101,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":21,"lastConfirmed":1798596051101}
 {"schema":3,"ts":1798596749369,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":22,"lastConfirmed":1798596749369}
 {"schema":3,"ts":1798597111649,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":23,"lastConfirmed":1798597111649}
+{"schema":3,"ts":1798597204332,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":24,"lastConfirmed":1798597204332}
+{"schema":3,"ts":1798597538594,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":25,"lastConfirmed":1798597538594}
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index b76db17dd..34d1b46bc 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -458,25 +458,17 @@ function lockedRuns(top, root) {
     return found;
 }
 /**
- * The `status.jsonl` files the checkout `top` changed: commits since the merge base nearest
- * `HEAD` among the trunk branches that exist, the working tree and untracked files.
+ * The `status.jsonl` files the checkout `top` changed: those whose working tree differs from
+ * the merge base with every trunk branch that exists (from `HEAD` when none does), plus
+ * untracked files.
  */
 function changedLogs(top) {
     const spec = ":(glob)docs/plans/*/logs/*/status.jsonl";
-    let base = "HEAD";
-    let ahead = Infinity;
-    for (const trunk of [DEV, `origin/${DEV}`, MAIN, `origin/${MAIN}`]) {
-        const found = git(top, ["merge-base", "HEAD", trunk]);
-        if (!found)
-            continue;
-        const count = Number(git(top, ["rev-list", "--count", `${found}..HEAD`]));
-        if (count < ahead)
-            [base, ahead] = [found, count];
-    }
-    const listed = [
-        git(top, ["diff", "--name-only", base, "--", spec]),
-        git(top, ["ls-files", "--others", "--exclude-standard", "--", spec]),
-    ].flatMap((out) => (out ?? "").split("\n").filter((line) => line !== ""));
+    const bases = [DEV, `origin/${DEV}`, MAIN, `origin/${MAIN}`].flatMap((trunk) => git(top, ["merge-base", "HEAD", trunk]) || []);
+    const [first = new Set(), ...others] = (bases.length > 0 ? bases : ["HEAD"]).map((base) => new Set((git(top, ["diff", "--name-only", base, "--", spec]) ?? "").split("\n")));
+    const changed = [...first].filter((rel) => others.every((differs) => differs.has(rel)));
+    const untracked = git(top, ["ls-files", "--others", "--exclude-standard", "--", spec]) ?? "";
+    const listed = [...changed, ...untracked.split("\n")].filter((rel) => rel !== "");
     return [...new Set(listed)].map((rel) => path.join(top, rel));
 }
 /**
