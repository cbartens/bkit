diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 5087e635f..36ceebd3c 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -11382,3 +11382,61 @@ describe("bkit workflows start — the checkout's feature branch without an issu
     expect(r.json.question).toContain(`B) Use branch ${own}`);
   });
 });
+
+describe("bkit workflows start — a second issue read through MCP", () => {
+  /** Leaves the files of an MCP read of Linear issue `id` in the session folder. */
+  const mcpRead = (
+    s: ReturnType<ReturnType<typeof startRepo>["session"]>,
+    id: string,
+    title: string,
+  ) => {
+    s.write("issue-description.md", `${title}.\n`);
+    s.write("issue-comments.json", "[]");
+    s.write(
+      "issue-facts.json",
+      JSON.stringify({
+        title,
+        url: `https://linear.app/o/issue/${id}/title`,
+        state: "Todo",
+        labels: [],
+        terminal: false,
+      }),
+    );
+  };
+
+  it("workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read", async () => {
+    const t = startRepo({
+      tracker: "linear",
+      files: {
+        "docs/plans/202607/logs/eng-101-export/note.md": "one\n",
+        // The feature row lets `feat/eng-102-b` carry the issue ENG-102.
+        ".bkit/issues.jsonl": jsonl([{ kind: "feature", key: "eng-102-b" }]),
+      },
+    });
+    for (const name of ["feat/eng-101-export", "fix/ENG-101", "feat/eng-102-b"]) t.branch(name);
+    // The feature's worktree is on another branch, so the setup refuses `fix/ENG-101`.
+    const wt = path.join(t.cwd, ".worktrees", "eng-101-export");
+    git(t.cwd, "worktree", "add", "-q", wt, "feat/eng-101-export");
+    const s = t.session("ship", "/bkit-ship fix/ENG-101 feat/eng-102-b");
+    expect((await s.start()).json).toMatchObject({ route: "ask", askKind: "branch-select" });
+    expect((await s.answer("A")).code).toBe(80);
+    mcpRead(s, "ENG-101", "Export report");
+    const refused = await s.answer("A");
+    expect(refused.code, refused.err).toBe(3);
+    expect(refused.json.reason).toContain("fix/ENG-101");
+
+    const unread = await s.answer("B");
+    expect(unread.code, unread.err).toBe(80);
+    expect(unread.json.mcpStep).toBe("issue-fetch");
+    mcpRead(s, "ENG-102", "Import report");
+    const go = await s.answer("B");
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({
+      route: "go",
+      shipBranch: "feat/eng-102-b",
+      issueId: "ENG-102",
+      title: "Import report",
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 70f1b2467..58e4db67f 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -493,6 +493,7 @@ interface StartState {
   lockFid?: string;
   /** {@link startHash} of the call that holds the saved lock. */
   lockStart?: string;
+  /** The issue that the session folder's `issue-*` files belong to, read or still to be read. */
   issueFiles?: string;
   opened?: boolean;
   /** The Step 1 comment this session delivered: its body hash and outcome. */
@@ -1116,12 +1117,17 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     return err;
   };
   if (issue !== "") {
+    // Another issue's files go before this one's read, so that a later call can reuse what is there.
+    if (!reuse)
+      for (const name of ["description.md", "comments.json", "facts.json", "blockers.json"])
+        fs.rmSync(path.join(sessionDir, `issue-${name}`), { force: true });
+    state.issueFiles = issue;
+    save();
     try {
       facts = await fetchIssueForSession(ctx.cwd, sessionDir, issue, reuse);
     } catch (err: unknown) {
       return unread("issue-fetch", unreadable(err));
     }
-    state.issueFiles = issue;
     delete state.unreadIssueAsk;
     save();
     Object.assign(out, {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 62a4ff58d..aa9ba5490 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -123,3 +123,5 @@
 {"schema":3,"ts":1798868041007,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":132,"lastConfirmed":1798868041007}
 {"schema":3,"ts":1798868697965,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":133,"lastConfirmed":1798868697965}
 {"schema":3,"ts":1798870012261,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":134,"lastConfirmed":1798870012261}
+{"schema":3,"ts":1798872281935,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":135,"lastConfirmed":1798872281935}
+{"schema":3,"ts":1798873076489,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":136,"lastConfirmed":1798873076489}
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index e37990da3..b224fcc03 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -733,13 +733,18 @@ async function startFromPrompt(run) {
         return err;
     };
     if (issue !== "") {
+        // Another issue's files go before this one's read, so that a later call can reuse what is there.
+        if (!reuse)
+            for (const name of ["description.md", "comments.json", "facts.json", "blockers.json"])
+                fs.rmSync(path.join(sessionDir, `issue-${name}`), { force: true });
+        state.issueFiles = issue;
+        save();
         try {
             facts = await fetchIssueForSession(ctx.cwd, sessionDir, issue, reuse);
         }
         catch (err) {
             return unread("issue-fetch", unreadable(err));
         }
-        state.issueFiles = issue;
         delete state.unreadIssueAsk;
         save();
         Object.assign(out, {
