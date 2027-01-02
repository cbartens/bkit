diff --git a/.bkit/core/engine/commands/workflow/fids.ts b/.bkit/core/engine/commands/workflow/fids.ts
index f921c2258..cbe6f6874 100644
--- a/.bkit/core/engine/commands/workflow/fids.ts
+++ b/.bkit/core/engine/commands/workflow/fids.ts
@@ -735,6 +735,7 @@ export type ResolvedFid =
  * The run's FID, first hit wins: a FID the prompt names, the `feat/{FID}` branch, a FID
  * logged for the issue, a mint from the title (or prompt), a free suffix of the mint.
  * `branch` is the branch the run works on; without it the checkout's branch counts.
+ * `named` is what the caller's own search of the prompt found, null for no FID.
  */
 export function resolveWorkflowFid(o: {
   cwd: string;
@@ -744,6 +745,7 @@ export function resolveWorkflowFid(o: {
   title: string;
   workflow: string;
   branch?: string | null;
+  named?: string | null;
 }): ResolvedFid {
   const { cwd, tracker, issue, prompt, title, workflow } = o;
   const roots = fidRoots(cwd);
@@ -752,7 +754,7 @@ export function resolveWorkflowFid(o: {
 
   let fids: string[] = [];
   let pick: { fid: string; source: string } | null = null;
-  const named = namedFid(prompt, roots);
+  const named = o.named === undefined ? namedFid(prompt, roots) : o.named;
   if (named !== null) pick = { fid: named, source: "prompt" };
   const onBranch = branch?.startsWith("feat/") ? branch.slice("feat/".length) : null;
   if (pick === null && onBranch !== null && SLUG.test(onBranch)) {
@@ -786,12 +788,8 @@ export function resolveWorkflowFid(o: {
   const fid = normaliseFid(pick.fid, tracker);
   const problem = fidProblem(fid, tracker, issue);
   if (problem !== undefined) return { kind: "invalid", problem: `${pick.source} FID: ${problem}` };
-  const month =
-    roots
-      .flatMap((r) => monthBuckets(r, fid))
-      .sort()
-      .at(-1) ?? null;
-  return { kind: "ok", fid, source: pick.source, month, fids };
+  const months = roots.flatMap((r) => monthBuckets(r, fid)).sort();
+  return { kind: "ok", fid, source: pick.source, month: months.at(-1) ?? null, fids };
 }
 
 /**
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 5bafabe9b..4fc2d9c93 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -12099,3 +12099,152 @@ describe("bkit workflows start — a bare number beside another word of a ship p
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
+
+  const csv = { ...go, fid: CSV_FID, issueId: "101", shipBranch: "claude/x" };
+
+  it.each([
+    ["101,102", unnamed],
+    ["#101,102", csv],
+    ["101;102", unnamed],
+    ["please ship 101,thanks", { ...unnamed, fid: "x-claude-x-ship" }],
+  ])(
+    "workflows start reads no bare number beside punctuation as a feature id: `%s`",
+    async (words, expected) => {
+      const results: object[] = [];
+      for (const t of [startRepo(), withLogFolder([])]) {
+        t.branch("claude/x");
+        results.push(await started(t, "ship", words, "claude/x"));
+      }
+
+      expect(results).toEqual([expected, expected]);
+    },
+  );
+
+  it.each([
+    ["without a log folder", () => startRepo()],
+    ["with the log folder `101`", () => withLogFolder([])],
+  ])(
+    "workflows start asks for the issue when the answered branch is `101`, %s",
+    async (_, repository) => {
+      const t = repository();
+      t.branch("101");
+      const s = t.session("ship", "/bkit-ship 101 please");
+      await s.start();
+      const asked = await s.answer("101");
+      const done = await s.answer("#101");
+
+      expect(asked.json).toMatchObject({ route: "ask", askKind: "issue-reference" });
+      expect(done.json).toMatchObject({
+        route: "go",
+        fid: CSV_FID,
+        issueId: "101",
+        shipBranch: "101",
+      });
+    },
+  );
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 8eaca65dc..f4b3fab72 100644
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
@@ -989,6 +989,14 @@ async function startFromPrompt(run: StartRun): Promise<number> {
   for (const name of bare) if (name.includes("/") || isSharedBranch(name)) bare.delete(name);
   const promptText = bare.size === 0 ? typed : withoutBareBranches(ctx.cwd, typed, bare, tracker);
   const namingText = featureText(ctx.cwd, promptText, state.branch);
+  // With a tracker, ship's feature search skips each bare number, except a name after `branch=`.
+  // Its words end where the bare words of `namedFid` end.
+  const fidText =
+    workflow === "ship" && tracker !== "none"
+      ? namingText.replace(/(?<![\w/-]|\bbranch=["'`]*)[\w/-]+/gi, (w) =>
+          isBareNumber(w) ? "" : w,
+        )
+      : namingText;
   const roots = [...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root])];
   /** A bare word that starts with an issue id also names a feature by its branch alone. */
   const hasFeat = (word: string): boolean => {
@@ -1005,7 +1013,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
           (name) => namedFid(name, roots, hasFeat) === name || lookup.here(`feat/${name}`),
         )
       : undefined;
-  const fidWord = reading?.fid ?? namedFid(namingText, roots, hasFeat);
+  const fidWord = reading?.fid ?? namedFid(fidText, roots, hasFeat);
   /** Drops the branch answer, so that the corrected name replies to the same question. */
   const dropBranch = () => {
     delete state.branch;
@@ -1039,15 +1047,12 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       issue = candidates[0] ?? "";
     }
     if (issue === "" && (fidWord !== null || branch.startsWith("feat/"))) {
-      const recovered = recoverBranchFid(
-        ctx.cwd,
-        fidWord === null ? branch : `feat/${fidWord}`,
-        tracker,
-      );
+      const ref = fidWord === null ? branch : `feat/${fidWord}`;
+      const recovered = recoverBranchFid(ctx.cwd, ref, tracker);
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
@@ -1146,7 +1147,8 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       cwd: ctx.cwd,
       tracker,
       issue,
-      prompt: fidWord === null ? namingText : `feat/${fidWord}`,
+      prompt: namingText,
+      named: fidWord,
       title: facts?.title ?? "",
       workflow,
       branch: namedBranch,
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7ee729885..c678c951d 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -146,3 +146,6 @@
 {"schema":3,"ts":1798905002710,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":155,"lastConfirmed":1798905002710}
 {"schema":3,"ts":1798906375432,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":156,"lastConfirmed":1798906375432}
 {"schema":3,"ts":1798907455850,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":157,"lastConfirmed":1798907455850}
+{"schema":3,"ts":1798909273207,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":158,"lastConfirmed":1798909273207}
+{"schema":3,"ts":1798909930492,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":159,"lastConfirmed":1798909930492}
+{"schema":3,"ts":1798912015540,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":160,"lastConfirmed":1798912015540}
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
diff --git a/dist/commands/workflow/fids.js b/dist/commands/workflow/fids.js
index bf65ee1d6..34b28ad10 100644
--- a/dist/commands/workflow/fids.js
+++ b/dist/commands/workflow/fids.js
@@ -618,6 +618,7 @@ export function recoverBranchFid(cwd, branch, tracker) {
  * The run's FID, first hit wins: a FID the prompt names, the `feat/{FID}` branch, a FID
  * logged for the issue, a mint from the title (or prompt), a free suffix of the mint.
  * `branch` is the branch the run works on; without it the checkout's branch counts.
+ * `named` is what the caller's own search of the prompt found, null for no FID.
  */
 export function resolveWorkflowFid(o) {
     const { cwd, tracker, issue, prompt, title, workflow } = o;
@@ -626,7 +627,7 @@ export function resolveWorkflowFid(o) {
     const prefix = KEYED.has(tracker) ? `${issue.toLowerCase()}-` : `${issue}-`;
     let fids = [];
     let pick = null;
-    const named = namedFid(prompt, roots);
+    const named = o.named === undefined ? namedFid(prompt, roots) : o.named;
     if (named !== null)
         pick = { fid: named, source: "prompt" };
     const onBranch = branch?.startsWith("feat/") ? branch.slice("feat/".length) : null;
@@ -664,11 +665,8 @@ export function resolveWorkflowFid(o) {
     const problem = fidProblem(fid, tracker, issue);
     if (problem !== undefined)
         return { kind: "invalid", problem: `${pick.source} FID: ${problem}` };
-    const month = roots
-        .flatMap((r) => monthBuckets(r, fid))
-        .sort()
-        .at(-1) ?? null;
-    return { kind: "ok", fid, source: pick.source, month, fids };
+    const months = roots.flatMap((r) => monthBuckets(r, fid)).sort();
+    return { kind: "ok", fid, source: pick.source, month: months.at(-1) ?? null, fids };
 }
 /**
  * The plan's parent design (the one `texts` link, else the feature's own), and the audit
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 18ea0a869..a1409bd6f 100644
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
@@ -641,6 +640,11 @@ async function startFromPrompt(run) {
             bare.delete(name);
     const promptText = bare.size === 0 ? typed : withoutBareBranches(ctx.cwd, typed, bare, tracker);
     const namingText = featureText(ctx.cwd, promptText, state.branch);
+    // With a tracker, ship's feature search skips each bare number, except a name after `branch=`.
+    // Its words end where the bare words of `namedFid` end.
+    const fidText = workflow === "ship" && tracker !== "none"
+        ? namingText.replace(/(?<![\w/-]|\bbranch=["'`]*)[\w/-]+/gi, (w) => isBareNumber(w) ? "" : w)
+        : namingText;
     const roots = [...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root])];
     /** A bare word that starts with an issue id also names a feature by its branch alone. */
     const hasFeat = (word) => {
@@ -650,7 +654,7 @@ async function startFromPrompt(run) {
     const reading = workflow === "ship" && state.branch === undefined
         ? readShipPrompt(ctx.cwd, typed, tracker, lookup, (name) => namedFid(name, roots, hasFeat) === name || lookup.here(`feat/${name}`))
         : undefined;
-    const fidWord = reading?.fid ?? namedFid(namingText, roots, hasFeat);
+    const fidWord = reading?.fid ?? namedFid(fidText, roots, hasFeat);
     /** Drops the branch answer, so that the corrected name replies to the same question. */
     const dropBranch = () => {
         delete state.branch;
@@ -676,13 +680,14 @@ async function startFromPrompt(run) {
             issue = candidates[0] ?? "";
         }
         if (issue === "" && (fidWord !== null || branch.startsWith("feat/"))) {
-            const recovered = recoverBranchFid(ctx.cwd, fidWord === null ? branch : `feat/${fidWord}`, tracker);
+            const ref = fidWord === null ? branch : `feat/${fidWord}`;
+            const recovered = recoverBranchFid(ctx.cwd, ref, tracker);
             if (recovered.ok)
                 issue = recovered.parsed.issueId ?? "";
             if (fidWord === null)
                 checkout = recovered.ok ? "read" : "unnamed";
             // A word that only its branch makes a feature id has no feature row: it names its issue.
-            else if (issue === "" && namedFid(namingText, roots) !== fidWord)
+            else if (issue === "" && namedFid(fidText, roots) !== fidWord)
                 issue = issueIdOf(fidWord, tracker) ?? "";
         }
     }
@@ -739,12 +744,8 @@ async function startFromPrompt(run) {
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
@@ -773,7 +774,8 @@ async function startFromPrompt(run) {
             cwd: ctx.cwd,
             tracker,
             issue,
-            prompt: fidWord === null ? namingText : `feat/${fidWord}`,
+            prompt: namingText,
+            named: fidWord,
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
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 956fdee80..5cabfcf5b 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -235,3 +235,5 @@
 {"schema":3,"ts":1798773453205,"firstTs":1798773453205,"updates":1,"kind":"knowledge","key":"dogfood-slop-config-template-keeps-bkit-templates-entry-last","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["slop-scan.config.json",".bkit/core/engine/audits/repo/dogfood-templates.test.ts"],"summary":"A new `ignores` entry in the slop-scan template goes above `**/.bkit/templates/**`, or the dogfood-parity test fails","description":"`dogfood-templates.test.ts` rebuilds the repo's `slop-scan.config.json` from `.bkit/templates/slop-scan.config.json` with a text edit that removes the last `ignores` entry, `**/.bkit/templates/**`, together with the comma before it. An entry added after it makes the edit find nothing.","rootCause":"The bkit-only edit matches the exact text `,\\n    \"**/.bkit/templates/**\"\\n`.","remediation":"Add a new `ignores` entry above `**/.bkit/templates/**` in the template, and at the end of `ignores` in the repo's own config.","status":"ACTIVE"}
 {"schema":3,"ts":1798779305550,"firstTs":1798779305550,"updates":1,"kind":"knowledge","key":"vitest-reporter-flag-replaces-config-and-list-json-takes-an-output-path","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["scripts/gate/bkit-gate-changed.mjs",".bkit/templates/scripts/ci/bkit-gate-changed.mjs"],"summary":"A Vitest `--reporter` argument replaces the configured reporters, and `vitest list --json` reads a path after it as the output file","description":"A script that adds its own `--reporter` drops every reporter the project configures, including one that fails the run. `vitest list --filesOnly {file} --json` prints the list, but a path placed after `--json` is overwritten with it.","rootCause":"CLI reporters replace `test.reporters`, and `--json` takes an optional output path.","remediation":"Name the configured reporters beside the added one, and keep `--json` the last argument.","status":"ACTIVE"}
 {"schema":3,"ts":1798782134680,"firstTs":1798779305550,"updates":2,"kind":"knowledge","key":"vitest-reporter-flag-replaces-config-and-list-json-takes-an-output-path","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["scripts/gate/bkit-gate-changed.mjs",".bkit/templates/scripts/ci/bkit-gate-changed.mjs"],"summary":"A Vitest `--reporter` argument replaces the configured reporters, and `vitest list --json` reads a path after it as the output file","description":"A script that adds its own `--reporter` drops every reporter the project configures, including one that fails the run. `vitest list --filesOnly {file} --json` prints the list, but a path placed after `--json` is overwritten with it.","rootCause":"CLI reporters replace `test.reporters`, and `--json` takes an optional output path.","remediation":"Where the configured reporters must still decide, add no `--reporter`, as the shipped changed-files gate does without a report folder. Keep `--json` the last argument.","status":"ACTIVE"}
+{"schema":3,"ts":1798911857812,"firstTs":1798911857812,"updates":1,"kind":"knowledge","key":"text-filtered-before-a-resolver-loses-what-the-resolver-reads","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/engine/commands/workflow/fids.ts"],"summary":"A prompt filtered for a feature search must not also be the prompt handed to resolveWorkflowFid, and the filter's words must end where namedFid's do","description":"Ship dropped bare numbers from the text it searched for a feature id. A filter that split words only at white space left `101,102` readable by namedFid, and passing the filtered text to resolveWorkflowFid hid the number from its bare-number check, so ship started without asking for the issue.","rootCause":"The filter used other word boundaries than namedFid's bare-word pattern, and one string served both the feature search and the resolver, which also reads the prompt for bare numbers and for the minted name.","fix":"Split the filtered words at namedFid's boundaries, and hand resolveWorkflowFid the unchanged prompt with the search result as `named`.","status":"ACTIVE"}
+{"schema":3,"ts":1798911864006,"firstTs":1798911857812,"updates":2,"kind":"knowledge","key":"text-filtered-before-a-resolver-loses-what-the-resolver-reads","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/engine/commands/workflow/fids.ts"],"summary":"A prompt filtered for a feature search must not also be the prompt handed to resolveWorkflowFid, and the filter's words must end where namedFid's do","description":"Ship dropped bare numbers from the text it searched for a feature id. A filter that split words only at white space left `101,102` readable by namedFid, and passing the filtered text to resolveWorkflowFid hid the number from its bare-number check, so ship started without asking for the issue.","rootCause":"The filter used other word boundaries than namedFid's bare-word pattern, and one string served both the feature search and the resolver, which also reads the prompt for bare numbers and for the minted name.","remediation":"Split the filtered words at namedFid's boundaries, and hand resolveWorkflowFid the unchanged prompt with the search result as `named`.","status":"ACTIVE"}
