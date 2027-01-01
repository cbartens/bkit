diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 5a37e7803..872fe64a1 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -251,7 +251,8 @@ Step 1 of design, plan, build, debug and ship makes one call, `bkit workflows st
 - A non-zero exit takes the **Failure Path**, apart from exit 80, where the MCP reads what the call could not and the call is re-run:
   - `issue-fetch` or `blocked-by` → read them through the tracker MCP and write them into `{SESSION_DIR}`: `issue-description.md`, `issue-comments.json` and `issue-facts.json`, or `issue-blockers.json`.
   - `prs-probe` (debug) → look up the branch's open PR through MCP, and add `--open-pr={number}` or `--open-pr=none` to the re-run.
-- `{SESSION_DIR}/start-state.json` keeps what one session's calls share: the fetch, the pending question, the answered issue or branch, the lock token and the posted comment. A re-run therefore asks, locks and posts once.
+- `{SESSION_DIR}/start-state.json` keeps what one session's calls share: the fetch, the pending question, the answered issue or branch, the lock token and the posted comment. A re-run therefore locks and posts once, and does not repeat a question that has an answer.
+- A reply that picks nothing, such as two issues, gets the question again. A new reply also replaces an answer that named a branch that does not exist or an issue that could not be read.
 - `resume` is the `status resume` fold of the opened run; where that names Step 1 or 2 (a new run, or one that stopped there), it names Step 3.
 - `languageServer` is `{canSwitch, reason, searchRoot}` for the worktree; the workflow switches or searches on it after its `cd`.
 - The held outputs (`fid`, `lockToken`, `file`, `worktreePath` and the rest) are listed in `bkit workflows start --help` and held by name in Step 1.
@@ -1465,7 +1466,7 @@ Then, for `created` / `resumed` worktrees only:
 - **direnv:** a worktree `.envrc` byte-identical to the main checkout's gets `direnv allow` (`direnvAllowed`), so the worktree carries the trust given there and nothing more. A differing `.envrc` or a failed `direnv allow` → narrated, never fatal, with a warning that the pre-push hook blocks the first push until a human reads the file and runs `direnv allow .`. direnv missing → narrated; the hook then loads no `.envrc`. No git hook can do it: `core.hooksPath` (`.husky/_`) exists only after the install.
 - `logDir` created; `baseRef` = the base above; `baseSha` = `git merge-base {baseRef} HEAD` (design / plan anchor).
 
-Refused (exit 7): `dev` / `main` as the working branch (debug: `main` only), a detached HEAD, ship unable to switch to its branch, or design / plan / build in the main checkout already on `feat/{FID}` under `--worktrees` (or `--detect` resolving to worktrees; open it in a linked worktree instead).
+Refused (exit 7): `dev` / `main` as the working branch (debug: `main` only), a detached HEAD, ship unable to switch to its branch, ship or debug naming a branch while `.worktrees/{FID}` is on another, or design / plan / build in the main checkout already on `feat/{FID}` under `--worktrees` (or `--detect` resolving to worktrees; open it in a linked worktree instead).
 
 **`/bkit-debug` adopts, never mints.** Debug resumes an existing worktree, adds one for an existing `feat/{FID}`, or remediates on the session's branch in place. It creates no new branch, because a fresh branch per debug run strands the fix off the surface whose CI actually failed. `main` is the one ineligible branch.
 
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index b4760add0..45c894505 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -8324,3 +8324,262 @@ describe("bkit workflows start — a refused worktree setup exits with the setup
     expect(t.locks()).toEqual([]);
   });
 });
+
+describe("bkit workflows start — answered branches and issue replies", () => {
+  type Repo = ReturnType<typeof startRepo>;
+  const stateOf = (dir: string) =>
+    JSON.parse(fs.readFileSync(path.join(dir, "start-state.json"), "utf-8")) as {
+      issue?: string;
+      branch?: string;
+    };
+  /** A repo whose `names` are pushed feature branches. */
+  const withBranches = (names: string[], o: Parameters<typeof startRepo>[0] = {}) => {
+    const t = startRepo(o);
+    for (const name of names) t.branch(name);
+    return t;
+  };
+  /** `101-export` is the feature logged for #101, and its worktree is on `feat/101-export`. */
+  const withExportWorktree = (others: string[]) => {
+    const t = withBranches(["feat/101-export", ...others], {
+      files: { "docs/plans/202607/logs/101-export/note.md": "one\n" },
+    });
+    const wt = path.join(t.cwd, ".worktrees", "101-export");
+    git(t.cwd, "worktree", "add", "-q", wt, "feat/101-export");
+    return { t, wt };
+  };
+  const writesTo = (t: Repo, n: string) =>
+    t.ghCalls().filter((c) => c.includes(`issues/${n}/`) && c.includes("--method POST"));
+
+  it("workflows start ships the picked branch under its own feature and issue", async () => {
+    const features = [
+      { kind: "feature", key: "101-export" },
+      { kind: "feature", key: "102-import" },
+    ];
+    const t = withBranches(["feat/101-export", "feat/102-import"], {
+      files: { ".bkit/issues.jsonl": jsonl(features) },
+    });
+    const s = t.session("ship", "/bkit-ship feat/101-export feat/102-import");
+    const ask = await s.start("--post");
+    expect(ask.code, ask.err).toBe(0);
+    expect(ask.json).toMatchObject({ route: "ask", askKind: "branch-select" });
+    expect(ask.json.question).toContain("B) Use branch feat/102-import");
+
+    const go = await s.answer("B", "--post");
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({
+      route: "go",
+      fid: "102-import",
+      issueId: "102",
+      shipBranch: "feat/102-import",
+      worktreePath: path.join(t.cwd, ".worktrees", "102-import"),
+    });
+    expect(commentsOn(t, "101")).toEqual([]);
+    expect(writesTo(t, "101")).toEqual([]);
+    expect(commentsOn(t, "102")).toHaveLength(1);
+    expect(go.json.add).toContain("bkit:ship");
+    expect(writesTo(t, "102")).not.toEqual([]);
+  });
+
+  it("workflows start ships the picked branch when the other branch of the issue has a worktree", async () => {
+    const { t, wt } = withExportWorktree(["feat/101-other"]);
+    const s = t.session("ship", "/bkit-ship #101 feat/101-export feat/101-other");
+    const ask = await s.start();
+    expect(ask.code, ask.err).toBe(0);
+    expect(ask.json.question).toContain("B) Use branch feat/101-other");
+
+    const go = await s.answer("B");
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({
+      route: "go",
+      shipBranch: "feat/101-other",
+      fid: "101-other",
+      worktreePath: path.join(t.cwd, ".worktrees", "101-other"),
+    });
+    expect(git(wt, "branch", "--show-current")).toBe("feat/101-export");
+  });
+
+  it("workflows start takes the feature id from the answered branch when the prompt names a missing feature", async () => {
+    const cases: Array<[prompt: string, replies: string[]]> = [
+      ["/bkit-debug #101 branch=feat/nope", ["feat/101-real"]],
+      ["/bkit-debug #101 #102 branch=feat/nope", ["B", "feat/102-real"]],
+    ];
+    const results: object[] = [];
+    for (const [prompt, replies] of cases) {
+      const t = withBranches(["feat/101-real", "feat/102-real"]);
+      const s = t.session("debug", prompt);
+      let last = await s.start();
+      for (const reply of replies) last = await s.answer(reply);
+      const { route, fid, issueId, namedBranch } = last.json;
+      results.push({ code: last.code, route, fid, issueId, namedBranch });
+    }
+    expect(results).toEqual([
+      {
+        code: 0,
+        route: "go",
+        fid: "101-real",
+        issueId: "101",
+        namedBranch: "feat/101-real",
+      },
+      {
+        code: 0,
+        route: "go",
+        fid: "102-real",
+        issueId: "102",
+        namedBranch: "feat/102-real",
+      },
+    ]);
+  });
+
+  it("workflows start opens the run of the answered branch, not of the missing one the prompt names", async () => {
+    const t = withBranches(["feat/101-real"]);
+    const s = t.session("debug", "/bkit-debug #101 branch=feat/101-nope");
+    const ask = await s.start();
+    expect(ask.json).toMatchObject({ route: "ask", askKind: "branch-select" });
+
+    const go = await s.answer("feat/101-real");
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({
+      route: "go",
+      fid: "101-real",
+      namedBranch: "feat/101-real",
+      branch: "feat/101-real",
+    });
+    expect(go.json.file).toContain(path.join("logs", "101-real", "status.jsonl"));
+    expect(t.locks().map((f) => path.basename(path.dirname(f)))).toEqual(["101-real"]);
+  });
+
+  it("workflows start refuses to ship a named branch when the feature's worktree is on another branch", async () => {
+    const { t, wt } = withExportWorktree(["claude/fix-export"]);
+    const head = git(wt, "rev-parse", "HEAD");
+
+    const refused = await t.session("ship", "/bkit-ship #101 branch=claude/fix-export").start();
+
+    expect({
+      code: refused.code,
+      route: refused.json.route,
+      shipBranch: refused.json.shipBranch,
+    }).toEqual({ code: 3, route: null, shipBranch: null });
+    expect(refused.json.reason).toContain("claude/fix-export");
+    expect(refused.json.reason).toContain("feat/101-export");
+    expect(refused.json.file).toBeNull();
+    expect(t.locks()).toEqual([]);
+    expect(git(wt, "branch", "--show-current")).toBe("feat/101-export");
+    expect(git(wt, "rev-parse", "HEAD")).toBe(head);
+  });
+
+  it("workflows start reads an option's own text and letter forms as that branch option", async () => {
+    const replies = [
+      "Use branch feat/101-two",
+      "Q1: B",
+      "B.",
+      "use feat/101-two",
+      "`feat/101-two`",
+      "feat/101-two.",
+    ];
+    const results: object[] = [];
+    for (const reply of replies) {
+      const t = withBranches(["feat/101-one", "feat/101-two"]);
+      const s = t.session("ship", "/bkit-ship #101 feat/101-one feat/101-two");
+      expect((await s.start()).json.question).toContain("B) Use branch feat/101-two");
+      const r = await s.answer(reply);
+      const { route, shipBranch } = r.json;
+      results.push({ reply, code: r.code, route, shipBranch });
+    }
+    expect(results).toEqual(
+      replies.map((reply) => ({ reply, code: 0, route: "go", shipBranch: "feat/101-two" })),
+    );
+  });
+
+  it("workflows start stops on the full Stop option of the branch question", async () => {
+    const t = withBranches(["feat/101-one", "feat/101-two"]);
+    const s = t.session("ship", "/bkit-ship #101 feat/101-one feat/101-two");
+    const option = "Stop — nothing changes; the run can be started again";
+    expect((await s.start()).json.question).toContain(`D) ${option}`);
+
+    const stopped = await s.answer(option);
+
+    expect(stopped.code, stopped.err).toBe(0);
+    expect(stopped.json).toMatchObject({ route: "stop", message: "" });
+    expect(t.locks()).toEqual([]);
+  });
+
+  it("workflows start ships after a mistyped branch answer is corrected in the same session", async () => {
+    const t = withBranches(["feat/101-export", "feat/101-other"]);
+    const s = t.session("ship", "/bkit-ship #101 feat/101-export feat/101-other");
+    expect((await s.start()).json).toMatchObject({ route: "ask", askKind: "branch-select" });
+    const mistyped = await s.answer("feat/101-exprt");
+    expect(mistyped.code, mistyped.err).toBe(3);
+    expect(mistyped.json.reason).toContain("feat/101-exprt");
+    expect(stateOf(s.dir).branch).toBeUndefined();
+
+    const go = await s.answer("feat/101-export");
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({ route: "go", shipBranch: "feat/101-export" });
+  });
+
+  it("workflows start asks again when a Linear or Jira reply is a bare number", async () => {
+    const results: object[] = [];
+    for (const tracker of ["linear", "jira"] as const) {
+      for (const reply of ["#1004", "1004"]) {
+        const t = startRepo({ tracker });
+        const s = t.session("plan", "/bkit-plan 1004");
+        expect((await s.start()).json).toMatchObject({ route: "ask", askKind: "issue-reference" });
+        const r = await s.answer(reply);
+        const { route, askKind } = r.json;
+        const saved = stateOf(s.dir).issue;
+        results.push({ tracker, reply, code: r.code, route, askKind, saved, locks: t.locks() });
+      }
+    }
+    const again = { code: 0, route: "ask", askKind: "issue-reference", locks: [] };
+    expect(results).toEqual([
+      { tracker: "linear", reply: "#1004", ...again },
+      { tracker: "linear", reply: "1004", ...again },
+      { tracker: "jira", reply: "#1004", ...again },
+      { tracker: "jira", reply: "1004", ...again },
+    ]);
+  });
+
+  it("workflows start takes a corrected issue answer after the first could not be read", async () => {
+    const t = startRepo();
+    const s = t.session("plan", "/bkit-plan 101");
+    expect((await s.start()).json).toMatchObject({ route: "ask", askKind: "issue-reference" });
+    const unread = await s.answer("#999");
+    expect(unread.code, unread.err).not.toBe(0);
+    expect(t.locks()).toEqual([]);
+
+    const go = await s.answer("#101");
+
+    expect(stateOf(s.dir).issue).toBe("101");
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({ route: "go", issueId: "101", fid: CSV_FID });
+  });
+
+  it("workflows start asks again when the issue reply names two issues", async () => {
+    const results: object[] = [];
+    const replies = ["not #101 but #102", "#101 is done, use #102"];
+    for (const reply of replies) {
+      const t = startRepo();
+      const s = t.session("plan", "/bkit-plan #101 #102");
+      expect((await s.start("--post")).json).toMatchObject({ askKind: "issue-ambiguous" });
+      const r = await s.answer(reply, "--post");
+      const { route, askKind, issueId } = r.json;
+      const writes = [...writesTo(t, "101"), ...writesTo(t, "102")];
+      results.push({ reply, code: r.code, route, askKind, issueId, locks: t.locks(), writes });
+    }
+    expect(results).toEqual(
+      replies.map((reply) => ({
+        reply,
+        code: 0,
+        route: "ask",
+        askKind: "issue-ambiguous",
+        issueId: null,
+        locks: [],
+        writes: [],
+      })),
+    );
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 3950deaf6..177cbdcbf 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -166,6 +166,7 @@ import {
   resolvePlanInputs,
   resolveWorkflowFid,
 } from "./fids.js";
+import type { IssueTracker } from "../../install/manifest.js";
 import {
   agentContextBlock,
   buildBlock,
@@ -465,10 +466,20 @@ export function openRun(o: {
   };
 }
 
+/** A question `start` asked: its kind and, in letter order, what each option picks. */
+interface StartQuestion {
+  kind: string;
+  options: string[];
+}
+
 /** What `start` keeps in `{session-dir}/start-state.json` between its calls in one session. */
 interface StartState {
   fetched?: boolean;
-  pendingAsk?: { kind: string; options: string[] };
+  pendingAsk?: StartQuestion;
+  /** The question `issue` answered, until that issue is read: a corrected reply answers it again. */
+  unreadIssueAsk?: StartQuestion;
+  /** The last reply read from `--answer-file`. */
+  reply?: string;
   issue?: string;
   branch?: string;
   lockToken?: string;
@@ -606,6 +617,64 @@ function startQuestion(
 /** The `ask` option that stands for "name another branch". */
 const ANOTHER_BRANCH = "another";
 
+/** An option letter alone or before its option's text: `B`, `B.`, `B) …`, `Q1: B`. */
+const ANSWER_LETTER = /^(?:q1\s*[:.)]?\s*)?([a-z])(?:[).:]|$)/i;
+
+/** `stop` alone, or the Stop option's line with its effect. */
+const ANSWER_STOP = /^["'`]*stop["'`]*(?:\.?$|\s+[—–-]\s)/i;
+
+/**
+ * The branch a reply names: its one existing branch, else its only word or only word with
+ * a `/`, which does not exist. Null when it names none or several.
+ */
+function answeredBranch(cwd: string, reply: string): string | null {
+  const words = reply
+    .split(/\s+/)
+    .map((w) => w.replace(/^[`"'(<[]+|[`"')>\].,;:!?]+$/g, "").replace(/^branch=/, ""))
+    .filter((w) => w !== "");
+  const existing = [
+    ...new Set(words.filter((w) => parsePromptBranches(cwd, `branch=${w}`).status === "ok")),
+  ];
+  if (existing.length > 0) return existing.length === 1 ? existing[0]! : null;
+  const named = words.length === 1 ? words : words.filter((w) => w.includes("/"));
+  return named.length === 1 && named[0] !== ANOTHER_BRANCH ? named[0]! : null;
+}
+
+/** The one issue a reply names, or null when it names none or several. */
+function answeredIssue(cwd: string, reply: string, tracker: IssueTracker): string | null {
+  const kind = tracker === "none" ? "github" : tracker;
+  const { explicit, bare, skipped } = parsePromptIssues(cwd, reply, kind).refs;
+  const ids = [...new Set([...explicit, ...bare, ...skipped].map((h) => h.value))];
+  if (ids.length > 0) return ids.length === 1 ? ids[0]! : null;
+  return kind === "github" ? (/^#?([0-9]+)\.?$/.exec(reply)?.[1] ?? null) : null;
+}
+
+/** What a reply to `asked` picks. An empty result picks nothing, so the question is asked again. */
+function readAnswer(
+  cwd: string,
+  reply: string,
+  asked: StartQuestion,
+  tracker: IssueTracker,
+): { stop?: true; branch?: string; issue?: string } {
+  const letter = ANSWER_LETTER.exec(reply)?.[1]?.toUpperCase();
+  const picked = letter === undefined ? undefined : asked.options[letter.charCodeAt(0) - 65];
+  if (picked === "stop" || ANSWER_STOP.test(reply)) return { stop: true };
+  if (asked.kind !== "branch-select") {
+    const issue = picked ?? answeredIssue(cwd, reply, tracker);
+    return issue === null ? {} : { issue };
+  }
+  if (picked === ANOTHER_BRANCH) return {};
+  const branch = picked ?? answeredBranch(cwd, reply);
+  return branch === null ? {} : { branch };
+}
+
+/** The text that names the run's feature: an answered branch replaces the prompt's branch names. */
+function featureText(promptText: string, branch: string | undefined): string {
+  if (branch === undefined) return promptText;
+  const rest = promptText.replace(/\S*(?:\bbranch=|\bfeat\/)\S*/g, "");
+  return branch.startsWith("feat/") ? `${branch} ${rest}` : rest;
+}
+
 interface StartRun {
   ctx: RunContext;
   workflow: string;
@@ -724,31 +793,28 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     );
 
   const answerFile = str(ctx.flags.answerFile);
+  let answered: StartQuestion | undefined;
   if (answerFile !== undefined) {
     const abs = path.resolve(ctx.cwd, answerFile);
     if (!fs.existsSync(abs))
       throw new CommandError(EXIT_NO_INPUT, `--answer-file ${abs} does not exist`);
-    const pending = state.pendingAsk;
-    if (pending !== undefined) {
-      const reply = fs.readFileSync(abs, "utf-8").trim();
-      const letter = /^([A-Za-z])(?:\)|$)/.exec(reply)?.[1]?.toUpperCase();
-      const picked = letter === undefined ? undefined : pending.options[letter.charCodeAt(0) - 65];
-      if (picked === "stop" || /^"?stop"?\.?$/i.test(reply)) return stop("");
-      if (pending.kind === "branch-select") {
-        const name = (picked ?? reply).replace(/^branch=/, "").trim();
-        if (name !== ANOTHER_BRANCH && name !== "") state.branch = name;
-      } else {
-        const id =
-          picked ??
-          parsePromptIssues(ctx.cwd, reply, tracker === "none" ? "github" : tracker)
-            .candidates[0] ??
-          /^#?([0-9]+)$/.exec(reply)?.[1];
-        if (id !== undefined) state.issue = id;
+    const reply = fs.readFileSync(abs, "utf-8").trim();
+    // With no question pending, a reply already read is not a correction.
+    answered = state.pendingAsk ?? (reply === state.reply ? undefined : state.unreadIssueAsk);
+    if (answered !== undefined) {
+      const answer = readAnswer(ctx.cwd, reply, answered, tracker);
+      if (answer.stop) return stop("");
+      if (answer.branch !== undefined) state.branch = answer.branch;
+      if (answer.issue !== undefined) {
+        state.issue = answer.issue;
+        state.unreadIssueAsk = answered;
       }
+      state.reply = reply;
       delete state.pendingAsk;
       save();
     }
   }
+  const namingText = featureText(promptText, state.branch);
 
   let issue = "";
   if (tracker === "none") {
@@ -756,7 +822,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
   } else {
     issue = state.issue ?? "";
     if (issue === "") {
-      const { candidates } = parsePromptIssues(ctx.cwd, promptText, tracker);
+      const { candidates } = parsePromptIssues(ctx.cwd, namingText, tracker);
       if (candidates.length > 1) {
         const refs = candidates.map((id) => issueRef(id, tracker));
         return ask(
@@ -773,7 +839,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       issue = candidates[0] ?? "";
     }
     if (issue === "") {
-      const named = namedFid(promptText, [
+      const named = namedFid(namingText, [
         ...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root]),
       ]);
       if (named !== null || branch.startsWith("feat/")) {
@@ -804,8 +870,14 @@ async function startFromPrompt(run: StartRun): Promise<number> {
         parsed.candidates,
       );
     if (parsed.status === "missing") {
-      if (workflow === "ship")
+      // A branch that does not exist is not kept as the owner's answer.
+      delete state.branch;
+      if (workflow === "ship") {
+        // The corrected name replies to the same question.
+        if (answered?.kind === "branch-select") state.pendingAsk = answered;
+        save();
         throw new CommandError(EXIT_START_SETUP, `branch ${parsed.branch} does not exist`);
+      }
       return askBranch(`branch ${parsed.branch} does not exist`, []);
     }
     if (parsed.status === "ok") namedBranch = parsed.branch;
@@ -825,6 +897,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       return unread("issue-fetch", unreadable(err));
     }
     state.issueFiles = issue;
+    delete state.unreadIssueAsk;
     save();
     Object.assign(out, {
       title: facts.title,
@@ -861,7 +934,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       cwd: ctx.cwd,
       tracker,
       issue,
-      prompt: promptText,
+      prompt: namingText,
       title: facts?.title ?? "",
       workflow,
     });
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index 9e3393749..7848fabe9 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -2306,7 +2306,7 @@ export const worktreesCommand: CommandSpec = {
         [EXIT_INSTALL]: "dependency install failed",
         [EXIT_INSTALL_COULD_NOT_RUN]: "the package manager could not run (exit 126 / 127)",
         [EXIT_REFUSED]:
-          "refused: main as the working branch (dev too, except debug in place), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (bring local dev level with origin/dev by hand, then re-run)",
+          "refused: main as the working branch (dev too, except debug in place), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), ship / debug --branch while .worktrees/{fid} is on another branch, design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (bring local dev level with origin/dev by hand, then re-run)",
         [EXIT_WORKTREE_ADD]: "git worktree add failed",
         [EXIT_REBASE_NOT_STARTED]:
           "resume rebase could not start, even after committing what an earlier run left (e.g. a commit hook refused that commit)",
@@ -2469,14 +2469,11 @@ export const worktreesCommand: CommandSpec = {
                 `${wtDir} is not a registered git worktree`,
               );
             }
-            if (
-              workflow === "debug" &&
-              named &&
-              git(wtDir, ["branch", "--show-current"]) !== target
-            ) {
+            const held = git(wtDir, ["branch", "--show-current"]);
+            if (named && held !== target) {
               throw new CommandError(
                 EXIT_REFUSED,
-                `${wtDir} is on another branch; requested ${target} — leave its work intact and use the matching checkout`,
+                `${wtDir} is on ${held || "a detached HEAD"}; requested ${target} — leave its work intact and use the matching checkout`,
               );
             }
             mode = "resumed";
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 80acf263c..e602d9793 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -382,3 +382,5 @@
 {"schema":3,"ts":1798809087902,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":98,"lastConfirmed":1798809087902}
 {"schema":3,"ts":1798810948683,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":99,"lastConfirmed":1798810948683}
 {"schema":3,"ts":1798811543045,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":100,"lastConfirmed":1798811543045}
+{"schema":3,"ts":1798811781168,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":101,"lastConfirmed":1798811781168}
+{"schema":3,"ts":1798813011029,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":102,"lastConfirmed":1798813011029}
diff --git a/.bkit/version b/.bkit/version
index 1e909126e..cc17475db 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "914c04b4b995591fad604564ef16cf8b19dc4c838b125dd69cbfc162c7088e3a",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "30f2b6fdbe6ae07136c82905015a4b90f0beb97b21a40edd319ba44acec02e7b",
-    ".bkit/workflows.md": "46393ef9a70ca99662b0544bd578382aacb5846f70eb4d11bcf72102922a1577",
+    ".bkit/workflows.md": "c7a54488ee1cd54680f484de73f89fa3ef214f30b584831c612ac6e83b2cdad1",
     ".bkit/README.md": "0a0a6295d9c2b224736f5f5a623865b98317fc99294c72dc5beb4614243b5d45",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index a162bb9ee..e2df769e6 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -251,7 +251,8 @@ Step 1 of design, plan, build, debug and ship makes one call, `bkit workflows st
 - A non-zero exit takes the **Failure Path**, apart from exit 80, where the MCP reads what the call could not and the call is re-run:
   - `issue-fetch` or `blocked-by` → read them through the tracker MCP and write them into `{SESSION_DIR}`: `issue-description.md`, `issue-comments.json` and `issue-facts.json`, or `issue-blockers.json`.
   - `prs-probe` (debug) → look up the branch's open PR through MCP, and add `--open-pr={number}` or `--open-pr=none` to the re-run.
-- `{SESSION_DIR}/start-state.json` keeps what one session's calls share: the fetch, the pending question, the answered issue or branch, the lock token and the posted comment. A re-run therefore asks, locks and posts once.
+- `{SESSION_DIR}/start-state.json` keeps what one session's calls share: the fetch, the pending question, the answered issue or branch, the lock token and the posted comment. A re-run therefore locks and posts once, and does not repeat a question that has an answer.
+- A reply that picks nothing, such as two issues, gets the question again. A new reply also replaces an answer that named a branch that does not exist or an issue that could not be read.
 - `resume` is the `status resume` fold of the opened run; where that names Step 1 or 2 (a new run, or one that stopped there), it names Step 3.
 - `languageServer` is `{canSwitch, reason, searchRoot}` for the worktree; the workflow switches or searches on it after its `cd`.
 - The held outputs (`fid`, `lockToken`, `file`, `worktreePath` and the rest) are listed in `bkit workflows start --help` and held by name in Step 1.
@@ -1465,7 +1466,7 @@ Then, for `created` / `resumed` worktrees only:
 - **direnv:** a worktree `.envrc` byte-identical to the main checkout's gets `direnv allow` (`direnvAllowed`), so the worktree carries the trust given there and nothing more. A differing `.envrc` or a failed `direnv allow` → narrated, never fatal, with a warning that the pre-push hook blocks the first push until a human reads the file and runs `direnv allow .`. direnv missing → narrated; the hook then loads no `.envrc`. No git hook can do it: `core.hooksPath` (`.husky/_`) exists only after the install.
 - `logDir` created; `baseRef` = the base above; `baseSha` = `git merge-base {baseRef} HEAD` (design / plan anchor).
 
-Refused (exit 7): `dev` / `main` as the working branch (debug: `main` only), a detached HEAD, ship unable to switch to its branch, or design / plan / build in the main checkout already on `feat/{FID}` under `--worktrees` (or `--detect` resolving to worktrees; open it in a linked worktree instead).
+Refused (exit 7): `dev` / `main` as the working branch (debug: `main` only), a detached HEAD, ship unable to switch to its branch, ship or debug naming a branch while `.worktrees/{FID}` is on another, or design / plan / build in the main checkout already on `feat/{FID}` under `--worktrees` (or `--detect` resolving to worktrees; open it in a linked worktree instead).
 
 **`/bkit-debug` adopts, never mints.** Debug resumes an existing worktree, adds one for an existing `feat/{FID}`, or remediates on the session's branch in place. It creates no new branch, because a fresh branch per debug run strands the fix off the surface whose CI actually failed. `main` is the one ineligible branch.
 
diff --git a/DETAILS.md b/DETAILS.md
index 1f8c39f94..8a4556ffa 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3201 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3206 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -365,7 +365,7 @@ flowchart LR
   end
   n_bkit_core_engine_commands -->|705| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|632| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|260| n_bkit_core_engine_install
+  n_bkit_core_engine_commands -->|262| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|109| n_bkit_core_engine_checks
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 3d6bbfcd2..90838be1e 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -326,6 +326,58 @@ function startQuestion(title, question, options, meant) {
 }
 /** The `ask` option that stands for "name another branch". */
 const ANOTHER_BRANCH = "another";
+/** An option letter alone or before its option's text: `B`, `B.`, `B) …`, `Q1: B`. */
+const ANSWER_LETTER = /^(?:q1\s*[:.)]?\s*)?([a-z])(?:[).:]|$)/i;
+/** `stop` alone, or the Stop option's line with its effect. */
+const ANSWER_STOP = /^["'`]*stop["'`]*(?:\.?$|\s+[—–-]\s)/i;
+/**
+ * The branch a reply names: its one existing branch, else its only word or only word with
+ * a `/`, which does not exist. Null when it names none or several.
+ */
+function answeredBranch(cwd, reply) {
+    const words = reply
+        .split(/\s+/)
+        .map((w) => w.replace(/^[`"'(<[]+|[`"')>\].,;:!?]+$/g, "").replace(/^branch=/, ""))
+        .filter((w) => w !== "");
+    const existing = [
+        ...new Set(words.filter((w) => parsePromptBranches(cwd, `branch=${w}`).status === "ok")),
+    ];
+    if (existing.length > 0)
+        return existing.length === 1 ? existing[0] : null;
+    const named = words.length === 1 ? words : words.filter((w) => w.includes("/"));
+    return named.length === 1 && named[0] !== ANOTHER_BRANCH ? named[0] : null;
+}
+/** The one issue a reply names, or null when it names none or several. */
+function answeredIssue(cwd, reply, tracker) {
+    const kind = tracker === "none" ? "github" : tracker;
+    const { explicit, bare, skipped } = parsePromptIssues(cwd, reply, kind).refs;
+    const ids = [...new Set([...explicit, ...bare, ...skipped].map((h) => h.value))];
+    if (ids.length > 0)
+        return ids.length === 1 ? ids[0] : null;
+    return kind === "github" ? (/^#?([0-9]+)\.?$/.exec(reply)?.[1] ?? null) : null;
+}
+/** What a reply to `asked` picks. An empty result picks nothing, so the question is asked again. */
+function readAnswer(cwd, reply, asked, tracker) {
+    const letter = ANSWER_LETTER.exec(reply)?.[1]?.toUpperCase();
+    const picked = letter === undefined ? undefined : asked.options[letter.charCodeAt(0) - 65];
+    if (picked === "stop" || ANSWER_STOP.test(reply))
+        return { stop: true };
+    if (asked.kind !== "branch-select") {
+        const issue = picked ?? answeredIssue(cwd, reply, tracker);
+        return issue === null ? {} : { issue };
+    }
+    if (picked === ANOTHER_BRANCH)
+        return {};
+    const branch = picked ?? answeredBranch(cwd, reply);
+    return branch === null ? {} : { branch };
+}
+/** The text that names the run's feature: an answered branch replaces the prompt's branch names. */
+function featureText(promptText, branch) {
+    if (branch === undefined)
+        return promptText;
+    const rest = promptText.replace(/\S*(?:\bbranch=|\bfeat\/)\S*/g, "");
+    return branch.startsWith("feat/") ? `${branch} ${rest}` : rest;
+}
 function releaseStartLock(run) {
     if (run.lock === undefined || run.opened)
         return;
@@ -417,34 +469,30 @@ async function startFromPrompt(run) {
         ["Name another branch", "reply with its name"],
     ], "branch"), [...candidates, ANOTHER_BRANCH, "stop"]);
     const answerFile = str(ctx.flags.answerFile);
+    let answered;
     if (answerFile !== undefined) {
         const abs = path.resolve(ctx.cwd, answerFile);
         if (!fs.existsSync(abs))
             throw new CommandError(EXIT_NO_INPUT, `--answer-file ${abs} does not exist`);
-        const pending = state.pendingAsk;
-        if (pending !== undefined) {
-            const reply = fs.readFileSync(abs, "utf-8").trim();
-            const letter = /^([A-Za-z])(?:\)|$)/.exec(reply)?.[1]?.toUpperCase();
-            const picked = letter === undefined ? undefined : pending.options[letter.charCodeAt(0) - 65];
-            if (picked === "stop" || /^"?stop"?\.?$/i.test(reply))
+        const reply = fs.readFileSync(abs, "utf-8").trim();
+        // With no question pending, a reply already read is not a correction.
+        answered = state.pendingAsk ?? (reply === state.reply ? undefined : state.unreadIssueAsk);
+        if (answered !== undefined) {
+            const answer = readAnswer(ctx.cwd, reply, answered, tracker);
+            if (answer.stop)
                 return stop("");
-            if (pending.kind === "branch-select") {
-                const name = (picked ?? reply).replace(/^branch=/, "").trim();
-                if (name !== ANOTHER_BRANCH && name !== "")
-                    state.branch = name;
-            }
-            else {
-                const id = picked ??
-                    parsePromptIssues(ctx.cwd, reply, tracker === "none" ? "github" : tracker)
-                        .candidates[0] ??
-                    /^#?([0-9]+)$/.exec(reply)?.[1];
-                if (id !== undefined)
-                    state.issue = id;
+            if (answer.branch !== undefined)
+                state.branch = answer.branch;
+            if (answer.issue !== undefined) {
+                state.issue = answer.issue;
+                state.unreadIssueAsk = answered;
             }
+            state.reply = reply;
             delete state.pendingAsk;
             save();
         }
     }
+    const namingText = featureText(promptText, state.branch);
     let issue = "";
     if (tracker === "none") {
         log("Tracker not wired — proceeding without issue ID.");
@@ -452,7 +500,7 @@ async function startFromPrompt(run) {
     else {
         issue = state.issue ?? "";
         if (issue === "") {
-            const { candidates } = parsePromptIssues(ctx.cwd, promptText, tracker);
+            const { candidates } = parsePromptIssues(ctx.cwd, namingText, tracker);
             if (candidates.length > 1) {
                 const refs = candidates.map((id) => issueRef(id, tracker));
                 return ask("issue-ambiguous", startQuestion("Issue", "the prompt names more than one issue. Which one did you mean?", refs.map((ref) => [`Use ${ref}`, `the run works on ${ref}`]), "issue"), [...candidates, "stop"]);
@@ -460,7 +508,7 @@ async function startFromPrompt(run) {
             issue = candidates[0] ?? "";
         }
         if (issue === "") {
-            const named = namedFid(promptText, [
+            const named = namedFid(namingText, [
                 ...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root]),
             ]);
             if (named !== null || branch.startsWith("feat/")) {
@@ -478,8 +526,15 @@ async function startFromPrompt(run) {
         if (parsed.status === "ambiguous")
             return askBranch(`the prompt names more than one branch (${parsed.candidates.join(", ")})`, parsed.candidates);
         if (parsed.status === "missing") {
-            if (workflow === "ship")
+            // A branch that does not exist is not kept as the owner's answer.
+            delete state.branch;
+            if (workflow === "ship") {
+                // The corrected name replies to the same question.
+                if (answered?.kind === "branch-select")
+                    state.pendingAsk = answered;
+                save();
                 throw new CommandError(EXIT_START_SETUP, `branch ${parsed.branch} does not exist`);
+            }
             return askBranch(`branch ${parsed.branch} does not exist`, []);
         }
         if (parsed.status === "ok")
@@ -501,6 +556,7 @@ async function startFromPrompt(run) {
             return unread("issue-fetch", unreadable(err));
         }
         state.issueFiles = issue;
+        delete state.unreadIssueAsk;
         save();
         Object.assign(out, {
             title: facts.title,
@@ -536,7 +592,7 @@ async function startFromPrompt(run) {
             cwd: ctx.cwd,
             tracker,
             issue,
-            prompt: promptText,
+            prompt: namingText,
             title: facts?.title ?? "",
             workflow,
         });
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index ce9a79f9e..c85e1a05b 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -2007,7 +2007,7 @@ export const worktreesCommand = {
                 [EXIT_FETCH]: "could not fetch from origin",
                 [EXIT_INSTALL]: "dependency install failed",
                 [EXIT_INSTALL_COULD_NOT_RUN]: "the package manager could not run (exit 126 / 127)",
-                [EXIT_REFUSED]: "refused: main as the working branch (dev too, except debug in place), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (bring local dev level with origin/dev by hand, then re-run)",
+                [EXIT_REFUSED]: "refused: main as the working branch (dev too, except debug in place), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), ship / debug --branch while .worktrees/{fid} is on another branch, design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (bring local dev level with origin/dev by hand, then re-run)",
                 [EXIT_WORKTREE_ADD]: "git worktree add failed",
                 [EXIT_REBASE_NOT_STARTED]: "resume rebase could not start, even after committing what an earlier run left (e.g. a commit hook refused that commit)",
                 [EXIT_NOT_A_WORKTREE]: ".worktrees/{fid} exists but is not a registered git worktree",
@@ -2137,10 +2137,9 @@ export const worktreesCommand = {
                             real(common) !== real(rootCommon)) {
                             throw new CommandError(EXIT_NOT_A_WORKTREE, `${wtDir} is not a registered git worktree`);
                         }
-                        if (workflow === "debug" &&
-                            named &&
-                            git(wtDir, ["branch", "--show-current"]) !== target) {
-                            throw new CommandError(EXIT_REFUSED, `${wtDir} is on another branch; requested ${target} — leave its work intact and use the matching checkout`);
+                        const held = git(wtDir, ["branch", "--show-current"]);
+                        if (named && held !== target) {
+                            throw new CommandError(EXIT_REFUSED, `${wtDir} is on ${held || "a detached HEAD"}; requested ${target} — leave its work intact and use the matching checkout`);
                         }
                         mode = "resumed";
                     }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 1d12a1016..55ad554a2 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3201 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3206 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -142,7 +142,7 @@ flowchart LR
   end
   n_bkit_core_engine_commands -->|705| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|632| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|260| n_bkit_core_engine_install
+  n_bkit_core_engine_commands -->|262| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|109| n_bkit_core_engine_checks
@@ -334,7 +334,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>93 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>163 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>168 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>99 symbols · 1 files"]
       end
     end
@@ -419,9 +419,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_open_decision -->|27| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_summary -->|27| n_bkit_core_engine_commands_workflow_open_decision
+  n_bkit_core_engine_commands_workflow_workflows -->|26| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_counters -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_test_proof -->|25| n_bkit_core_engine_commands_workflow_test_identity
-  n_bkit_core_engine_commands_workflow_workflows -->|25| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_checks_before_repo -->|24| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_run_facts -->|24| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_lib
@@ -456,11 +456,11 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_runtime -->|18| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_workflows -->|18| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_open_decision -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|17| n_bkit_core_engine_commands_workflow_context
   n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_workflows -->|17| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_install_upgrade -->|16| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
