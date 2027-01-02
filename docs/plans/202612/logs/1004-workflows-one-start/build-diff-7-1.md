diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 5bafabe9b..b31f2f811 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -12099,3 +12099,109 @@ describe("bkit workflows start — a bare number beside another word of a ship p
     expect([named.json.shipBranch, untracked.json.shipBranch]).toEqual(["101", "101"]);
   });
 });
+
+describe("bkit workflows start — a bare number after the ship branch is answered", () => {
+  /** A repository with the branches of `names` and the log folder that `feat/101` leaves behind. */
+  const withLogFolder = (names: string[], o?: Parameters<typeof startRepo>[0]) => {
+    const t = startRepo(o);
+    for (const name of names) t.branch(name);
+    write(t.cwd, "docs/plans/202612/logs/101/status.jsonl", "");
+    return t;
+  };
+
+  /** What `words` starts in the end, answered with `reply` when a reply is given. */
+  const started = async (
+    t: ReturnType<typeof startRepo>,
+    workflow: string,
+    words: string,
+    reply?: string,
+  ) => {
+    const s = t.session(workflow, `/bkit-${workflow} ${words}`);
+    const first = await s.start();
+    const r = reply === undefined ? first : await s.answer(reply);
+    const { route, fid, issueId, shipBranch } = r.json;
+    return { code: r.code, route, fid, issueId, shipBranch };
+  };
+
+  const go = { code: 0, route: "go" };
+  const unnamed = { ...go, fid: "x-claude-x", issueId: "", shipBranch: "claude/x" };
+  const feature101 = { ...go, fid: "101", issueId: "" };
+
+  it("workflows start reads no bare number as a feature id after the ship branch is answered", async () => {
+    const t = withLogFolder(["claude/x"]);
+
+    expect(await started(t, "ship", "101 please", "claude/x")).toEqual(unnamed);
+  });
+
+  it("workflows start ships the issue named beside a bare number after the ship branch is answered", async () => {
+    const results: object[] = [];
+    for (const words of ["#101 101", "#102 101"])
+      results.push(await started(withLogFolder(["claude/x"]), "ship", words, "claude/x"));
+
+    expect(results).toEqual([
+      { ...go, fid: CSV_FID, issueId: "101", shipBranch: "claude/x" },
+      { ...go, fid: "102-import-csv-report", issueId: "102", shipBranch: "claude/x" },
+    ]);
+  });
+
+  it("workflows start reads no bare number as a feature id on a keyed tracker", async () => {
+    const t = withLogFolder(["claude/x"], { tracker: "linear" });
+
+    expect(await started(t, "ship", "101 please", "claude/x")).toEqual(unnamed);
+  });
+
+  it("workflows start keeps `GitHub issue: 101` as the issue beside a log folder `101`", async () => {
+    const t = withLogFolder([]);
+    const r = await t.session("ship", "/bkit-ship GitHub issue: 101").start();
+
+    expect(r.json.issueId).toBe("101");
+  });
+
+  it("workflows start keeps the feature `101` for the answer `feat/101`", async () => {
+    const t = withLogFolder(["feat/101"]);
+
+    expect(await started(t, "ship", "101 please", "feat/101")).toEqual({
+      ...feature101,
+      shipBranch: "feat/101",
+    });
+  });
+
+  it.each(["feat/101", "docs/plans/202612/logs/101/status.jsonl"])(
+    "workflows start keeps the feature `101` that `%s` names in a ship prompt",
+    async (words) => {
+      const t = withLogFolder(["feat/101"]);
+
+      expect(await started(t, "ship", words)).toEqual({ ...feature101, shipBranch: "feat/101" });
+    },
+  );
+
+  it("workflows start keeps the branch that `branch=101` names beside a log folder `101`", async () => {
+    const t = withLogFolder(["101"]);
+
+    expect(await started(t, "ship", "branch=101")).toEqual({ ...feature101, shipBranch: "101" });
+  });
+
+  it("workflows start keeps `101` as a feature id without a tracker", async () => {
+    const alone = withLogFolder([], { tracker: "none" });
+    const first = await started(alone, "ship", "101");
+    const beside = withLogFolder(["claude/x"], { tracker: "none" });
+    const second = await started(beside, "ship", "101 please", "claude/x");
+
+    expect([first, second]).toEqual([
+      { ...feature101, shipBranch: "feat/101" },
+      { ...feature101, shipBranch: "claude/x" },
+    ]);
+  });
+
+  it.each(["design", "plan", "build", "debug"])(
+    "workflows start keeps the feature `101` for `%s 101 please`",
+    async (workflow) => {
+      const t = withLogFolder([]);
+
+      expect(await started(t, workflow, "101 please")).toEqual({
+        ...feature101,
+        shipBranch: null,
+      });
+    },
+  );
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 8eaca65dc..f75a66fa3 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -634,6 +634,9 @@ const ANSWER_STOP = /^["'`]*stop["'`]*(?:\.?$|\s+[—–-]\s)/i;
 const unwrapped = (text: string) =>
   text.replace(/^[\p{Ps}\p{Pi}"'`<*]+|[\p{Pe}\p{Pf}"'`>*.,;:!?…]+$/gu, "");
 
+/** Whether a word is a number written without `#` or a key. */
+const isBareNumber = (word: string) => /^[0-9]+$/.test(unwrapped(word));
+
 /** A reply without the `continue` that may follow its answer. */
 const withoutContinue = (reply: string) => reply.replace(/\s+["'`]*continue["'`.!]*$/i, "");
 
@@ -707,11 +710,8 @@ const namesBranch = (cwd: string, word: string) =>
 /** The text that names the run's feature: an answered branch replaces the prompt's branch names. */
 function featureText(cwd: string, promptText: string, branch: string | undefined): string {
   if (branch === undefined) return promptText;
-  const rest = promptText
-    .split(/\s+/)
-    .filter((w) => !namesBranch(cwd, w))
-    .join(" ");
-  return `${branch} ${rest}`;
+  const rest = promptText.split(/\s+/).filter((w) => !namesBranch(cwd, w));
+  return `${branch} ${rest.join(" ")}`;
 }
 
 /** The prompt without its `bare` branch words, except one whose removal loses an issue the prompt names. */
@@ -781,7 +781,7 @@ function readShipPrompt(
       continue;
     }
     // A branch counts, here or on `origin`. With a tracker, a bare number names none, nor a feature.
-    const number = !inRef && tracker !== "none" && /^[0-9]+$/.test(unwrapped(raw));
+    const number = !inRef && tracker !== "none" && isBareNumber(raw);
     const branch = number ? undefined : (names.find(lookup.here) ?? names.find(lookup.has));
     if (inRef) {
       if (branch !== undefined) named.push({ branch, ofRef: true });
@@ -979,7 +979,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
   }
   // A number that is all a ship prompt names picks no branch and no feature id.
   const said = unwrapped(shipWords(run.promptText).join(" "));
-  const lone = workflow === "ship" && tracker !== "none" && /^[0-9]+$/.test(said);
+  const lone = workflow === "ship" && tracker !== "none" && isBareNumber(said);
   if (lone && state.issue === undefined) return askIssue();
   const typed = lone ? "" : run.promptText;
   // An answered branch that only `origin` has is fetched for the checks below.
@@ -989,6 +989,11 @@ async function startFromPrompt(run: StartRun): Promise<number> {
   for (const name of bare) if (name.includes("/") || isSharedBranch(name)) bare.delete(name);
   const promptText = bare.size === 0 ? typed : withoutBareBranches(ctx.cwd, typed, bare, tracker);
   const namingText = featureText(ctx.cwd, promptText, state.branch);
+  // With a tracker, ship's feature search skips every number, also the one in `#N` or `issue: N`.
+  const fidText =
+    workflow === "ship" && tracker !== "none"
+      ? namingText.replace(/[^\s#:]+/g, (w) => (isBareNumber(w) ? "" : w))
+      : namingText;
   const roots = [...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root])];
   /** A bare word that starts with an issue id also names a feature by its branch alone. */
   const hasFeat = (word: string): boolean => {
@@ -1005,7 +1010,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
           (name) => namedFid(name, roots, hasFeat) === name || lookup.here(`feat/${name}`),
         )
       : undefined;
-  const fidWord = reading?.fid ?? namedFid(namingText, roots, hasFeat);
+  const fidWord = reading?.fid ?? namedFid(fidText, roots, hasFeat);
   /** Drops the branch answer, so that the corrected name replies to the same question. */
   const dropBranch = () => {
     delete state.branch;
@@ -1047,7 +1052,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       if (recovered.ok) issue = recovered.parsed.issueId ?? "";
       if (fidWord === null) checkout = recovered.ok ? "read" : "unnamed";
       // A word that only its branch makes a feature id has no feature row: it names its issue.
-      else if (issue === "" && namedFid(namingText, roots) !== fidWord)
+      else if (issue === "" && namedFid(fidText, roots) !== fidWord)
         issue = issueIdOf(fidWord, tracker) ?? "";
     }
   }
@@ -1111,12 +1116,8 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     }
     delete state.unreadIssueAsk;
     save();
-    Object.assign(out, {
-      title: facts.title,
-      url: facts.url,
-      state: facts.state,
-      labels: facts.labels,
-    });
+    const { title, url, state: issueState, labels } = facts;
+    Object.assign(out, { title, url, state: issueState, labels });
   }
   Object.assign(out, { issueId: issue, ref: issueRef(issue, tracker) });
   if (issue !== "" && workflow === "build") {
@@ -1146,7 +1147,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       cwd: ctx.cwd,
       tracker,
       issue,
-      prompt: fidWord === null ? namingText : `feat/${fidWord}`,
+      prompt: fidWord === null ? fidText : `feat/${fidWord}`,
       title: facts?.title ?? "",
       workflow,
       branch: namedBranch,
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7ee729885..656474cf1 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -146,3 +146,4 @@
 {"schema":3,"ts":1798905002710,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":155,"lastConfirmed":1798905002710}
 {"schema":3,"ts":1798906375432,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":156,"lastConfirmed":1798906375432}
 {"schema":3,"ts":1798907455850,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":157,"lastConfirmed":1798907455850}
+{"schema":3,"ts":1798909273207,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":158,"lastConfirmed":1798909273207}
diff --git a/DETAILS.md b/DETAILS.md
index 3e6419db3..557339bc3 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3268 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3269 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 18ea0a869..5cffe4868 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -332,6 +332,8 @@ const ANSWER_LETTER = /^(?:q1\s*[:.)]?\s*)?([a-z])(?:[).:]|$)/i;
 const ANSWER_STOP = /^["'`]*stop["'`]*(?:\.?$|\s+[—–-]\s)/i;
 /** `text` without the quotes, brackets and emphasis around it and its end punctuation. */
 const unwrapped = (text) => text.replace(/^[\p{Ps}\p{Pi}"'`<*]+|[\p{Pe}\p{Pf}"'`>*.,;:!?…]+$/gu, "");
+/** Whether a word is a number written without `#` or a key. */
+const isBareNumber = (word) => /^[0-9]+$/.test(unwrapped(word));
 /** A reply without the `continue` that may follow its answer. */
 const withoutContinue = (reply) => reply.replace(/\s+["'`]*continue["'`.!]*$/i, "");
 /** A branch option's line without its letter: `Use branch X — ship ships X`. */
@@ -396,11 +398,8 @@ const namesBranch = (cwd, word) => /\bfeat\//.test(word) || parsePromptBranches(
 function featureText(cwd, promptText, branch) {
     if (branch === undefined)
         return promptText;
-    const rest = promptText
-        .split(/\s+/)
-        .filter((w) => !namesBranch(cwd, w))
-        .join(" ");
-    return `${branch} ${rest}`;
+    const rest = promptText.split(/\s+/).filter((w) => !namesBranch(cwd, w));
+    return `${branch} ${rest.join(" ")}`;
 }
 /** The prompt without its `bare` branch words, except one whose removal loses an issue the prompt names. */
 function withoutBareBranches(cwd, promptText, bare, tracker) {
@@ -450,7 +449,7 @@ function readShipPrompt(cwd, text, tracker, lookup, fidNamed) {
             continue;
         }
         // A branch counts, here or on `origin`. With a tracker, a bare number names none, nor a feature.
-        const number = !inRef && tracker !== "none" && /^[0-9]+$/.test(unwrapped(raw));
+        const number = !inRef && tracker !== "none" && isBareNumber(raw);
         const branch = number ? undefined : (names.find(lookup.here) ?? names.find(lookup.has));
         if (inRef) {
             if (branch !== undefined)
@@ -627,7 +626,7 @@ async function startFromPrompt(run) {
     }
     // A number that is all a ship prompt names picks no branch and no feature id.
     const said = unwrapped(shipWords(run.promptText).join(" "));
-    const lone = workflow === "ship" && tracker !== "none" && /^[0-9]+$/.test(said);
+    const lone = workflow === "ship" && tracker !== "none" && isBareNumber(said);
     if (lone && state.issue === undefined)
         return askIssue();
     const typed = lone ? "" : run.promptText;
@@ -641,6 +640,10 @@ async function startFromPrompt(run) {
             bare.delete(name);
     const promptText = bare.size === 0 ? typed : withoutBareBranches(ctx.cwd, typed, bare, tracker);
     const namingText = featureText(ctx.cwd, promptText, state.branch);
+    // With a tracker, ship's feature search skips every number, also the one in `#N` or `issue: N`.
+    const fidText = workflow === "ship" && tracker !== "none"
+        ? namingText.replace(/[^\s#:]+/g, (w) => (isBareNumber(w) ? "" : w))
+        : namingText;
     const roots = [...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root])];
     /** A bare word that starts with an issue id also names a feature by its branch alone. */
     const hasFeat = (word) => {
@@ -650,7 +653,7 @@ async function startFromPrompt(run) {
     const reading = workflow === "ship" && state.branch === undefined
         ? readShipPrompt(ctx.cwd, typed, tracker, lookup, (name) => namedFid(name, roots, hasFeat) === name || lookup.here(`feat/${name}`))
         : undefined;
-    const fidWord = reading?.fid ?? namedFid(namingText, roots, hasFeat);
+    const fidWord = reading?.fid ?? namedFid(fidText, roots, hasFeat);
     /** Drops the branch answer, so that the corrected name replies to the same question. */
     const dropBranch = () => {
         delete state.branch;
@@ -682,7 +685,7 @@ async function startFromPrompt(run) {
             if (fidWord === null)
                 checkout = recovered.ok ? "read" : "unnamed";
             // A word that only its branch makes a feature id has no feature row: it names its issue.
-            else if (issue === "" && namedFid(namingText, roots) !== fidWord)
+            else if (issue === "" && namedFid(fidText, roots) !== fidWord)
                 issue = issueIdOf(fidWord, tracker) ?? "";
         }
     }
@@ -739,12 +742,8 @@ async function startFromPrompt(run) {
         }
         delete state.unreadIssueAsk;
         save();
-        Object.assign(out, {
-            title: facts.title,
-            url: facts.url,
-            state: facts.state,
-            labels: facts.labels,
-        });
+        const { title, url, state: issueState, labels } = facts;
+        Object.assign(out, { title, url, state: issueState, labels });
     }
     Object.assign(out, { issueId: issue, ref: issueRef(issue, tracker) });
     if (issue !== "" && workflow === "build") {
@@ -773,7 +772,7 @@ async function startFromPrompt(run) {
             cwd: ctx.cwd,
             tracker,
             issue,
-            prompt: fidWord === null ? namingText : `feat/${fidWord}`,
+            prompt: fidWord === null ? fidText : `feat/${fidWord}`,
             title: facts?.title ?? "",
             workflow,
             branch: namedBranch,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 5b8c60505..c9e2188fc 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -129,7 +129,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3268 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3269 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -335,7 +335,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>93 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>203 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>204 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>103 symbols · 1 files"]
       end
     end
