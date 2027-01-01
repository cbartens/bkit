diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 5a37e7803..73668ff11 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -251,7 +251,8 @@ Step 1 of design, plan, build, debug and ship makes one call, `bkit workflows st
 - A non-zero exit takes the **Failure Path**, apart from exit 80, where the MCP reads what the call could not and the call is re-run:
   - `issue-fetch` or `blocked-by` → read them through the tracker MCP and write them into `{SESSION_DIR}`: `issue-description.md`, `issue-comments.json` and `issue-facts.json`, or `issue-blockers.json`.
   - `prs-probe` (debug) → look up the branch's open PR through MCP, and add `--open-pr={number}` or `--open-pr=none` to the re-run.
-- `{SESSION_DIR}/start-state.json` keeps what one session's calls share: the fetch, the pending question, the answered issue or branch, the lock token and the posted comment. A re-run therefore asks, locks and posts once.
+- `{SESSION_DIR}/start-state.json` keeps what one session's calls share: the fetch, the pending question, the answered issue or branch, the lock token and the posted comment. A re-run therefore locks and posts once, and does not repeat a question that has an answer.
+- A reply that picks nothing, such as two issues, gets the question again. A new reply also replaces an answer that named a branch that does not exist or that the start refused, or an issue that could not be read.
 - `resume` is the `status resume` fold of the opened run; where that names Step 1 or 2 (a new run, or one that stopped there), it names Step 3.
 - `languageServer` is `{canSwitch, reason, searchRoot}` for the worktree; the workflow switches or searches on it after its `cd`.
 - The held outputs (`fid`, `lockToken`, `file`, `worktreePath` and the rest) are listed in `bkit workflows start --help` and held by name in Step 1.
@@ -1465,7 +1466,7 @@ Then, for `created` / `resumed` worktrees only:
 - **direnv:** a worktree `.envrc` byte-identical to the main checkout's gets `direnv allow` (`direnvAllowed`), so the worktree carries the trust given there and nothing more. A differing `.envrc` or a failed `direnv allow` → narrated, never fatal, with a warning that the pre-push hook blocks the first push until a human reads the file and runs `direnv allow .`. direnv missing → narrated; the hook then loads no `.envrc`. No git hook can do it: `core.hooksPath` (`.husky/_`) exists only after the install.
 - `logDir` created; `baseRef` = the base above; `baseSha` = `git merge-base {baseRef} HEAD` (design / plan anchor).
 
-Refused (exit 7): `dev` / `main` as the working branch (debug: `main` only), a detached HEAD, ship unable to switch to its branch, or design / plan / build in the main checkout already on `feat/{FID}` under `--worktrees` (or `--detect` resolving to worktrees; open it in a linked worktree instead).
+Refused (exit 7): `dev` / `main` as the working branch (debug: `main` only), a detached HEAD, ship unable to switch to its branch, ship or debug naming a branch while `.worktrees/{FID}` is on another, or design / plan / build in the main checkout already on `feat/{FID}` under `--worktrees` (or `--detect` resolving to worktrees; open it in a linked worktree instead).
 
 **`/bkit-debug` adopts, never mints.** Debug resumes an existing worktree, adds one for an existing `feat/{FID}`, or remediates on the session's branch in place. It creates no new branch, because a fresh branch per debug run strands the fix off the surface whose CI actually failed. `main` is the one ineligible branch.
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 215d9f9cb..6c2c3d821 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -859,7 +859,11 @@ describe("Step 1 FID check", () => {
       expect(step1).toContain("Write the session prompt verbatim to `{SESSION_DIR}/prompt.md`");
       expect(step1).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
       expect(step1).not.toContain("tr '[:upper:]' '[:lower:]'");
-      expect(engine()).toContain("parsePromptIssues(ctx.cwd, promptText, tracker)");
+      // The parser reads the prompt's text with an answered branch in place of its branch names.
+      expect(engine()).toContain(
+        "const namingText = featureText(ctx.cwd, promptText, state.branch);",
+      );
+      expect(engine()).toContain("parsePromptIssues(ctx.cwd, namingText, tracker)");
     },
   );
 });
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index b4760add0..04396ae48 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -8324,3 +8324,531 @@ describe("bkit workflows start — a refused worktree setup exits with the setup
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
+
+  it("workflows start reads no issue from a branch the answer did not pick, whatever its prefix", async () => {
+    const t = withBranches(["fix/ENG-101", "fix/other"], { tracker: "linear" });
+    const s = t.session("ship", "/bkit-ship fix/ENG-101 fix/other");
+    s.write(
+      "issue-facts.json",
+      JSON.stringify({
+        title: "Title",
+        url: "https://linear.app/o/issue/ENG-101/title",
+        state: "Todo",
+        labels: [],
+        terminal: false,
+      }),
+    );
+    expect((await s.start()).json.question).toContain("B) Use branch fix/other");
+
+    const go = await s.answer("B");
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({ route: "go", shipBranch: "fix/other", issueId: "" });
+    expect(go.json.fid).not.toContain("eng-101");
+  });
+
+  it("workflows start takes the name given with the letter of Name another branch", async () => {
+    const cases = [
+      ["ship", "C) feat/101-three"],
+      ["ship", "C: feat/101-three"],
+      ["debug", "A) feat/101-three"],
+    ] as const;
+    const prompts = {
+      ship: "/bkit-ship #101 feat/101-one feat/101-two",
+      debug: "/bkit-debug #101 branch=gone",
+    };
+    const results: object[] = [];
+    for (const [workflow, reply] of cases) {
+      const t = withBranches(["feat/101-one", "feat/101-two", "feat/101-three"]);
+      const s = t.session(workflow, prompts[workflow]);
+      expect((await s.start()).json).toMatchObject({ askKind: "branch-select" });
+      const r = await s.answer(reply);
+      const { route, fid } = r.json;
+      results.push({ workflow, reply, code: r.code, route, fid });
+    }
+    expect(results).toEqual(
+      cases.map(([workflow, reply]) => ({
+        workflow,
+        reply,
+        code: 0,
+        route: "go",
+        fid: "101-three",
+      })),
+    );
+  });
+
+  it("workflows start reads an option letter in bold", async () => {
+    const replies = ["**B**", "Q1: **B**", "**B)** Use branch feat/101-two"];
+    const results: object[] = [];
+    for (const reply of replies) {
+      const t = withBranches(["feat/101-one", "feat/101-two"]);
+      const s = t.session("ship", "/bkit-ship #101 feat/101-one feat/101-two");
+      await s.start();
+      const r = await s.answer(reply);
+      const { route, shipBranch } = r.json;
+      results.push({ reply, code: r.code, route, shipBranch });
+    }
+    expect(results).toEqual(
+      replies.map((reply) => ({ reply, code: 0, route: "go", shipBranch: "feat/101-two" })),
+    );
+  });
+
+  it("workflows start reads a new answer after the picked branch belonged to another issue", async () => {
+    const t = withBranches(["feat/101-export", "feat/102-import"]);
+    const s = t.session("ship", "/bkit-ship #101 feat/101-export feat/102-import");
+    await s.start();
+    const refused = await s.answer("B");
+    expect(refused.code, refused.err).toBe(3);
+    expect(stateOf(s.dir).branch).toBeUndefined();
+
+    const go = await s.answer("A");
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({ route: "go", shipBranch: "feat/101-export" });
+  });
+
+  it("workflows start reads a new answer after the worktree setup refused the picked branch", async () => {
+    const { t } = withExportWorktree(["claude/fix-export"]);
+    const s = t.session("ship", "/bkit-ship #101 claude/fix-export feat/101-export");
+    await s.start();
+    const refused = await s.answer("A");
+    expect(refused.code, refused.err).toBe(3);
+    expect(refused.json.reason).toContain("claude/fix-export");
+    expect(stateOf(s.dir).branch).toBeUndefined();
+
+    const go = await s.answer("B");
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({ route: "go", shipBranch: "feat/101-export" });
+  });
+
+  it("workflows start drops an unread Linear issue on a new reply that picks none", async () => {
+    const t = startRepo({ tracker: "linear" });
+    const s = t.session("plan", "/bkit-plan 1004");
+    await s.start();
+    expect((await s.answer("ENG-999")).code).toBe(80);
+    expect((await s.answer("ENG-999")).code).toBe(80);
+    expect(stateOf(s.dir).issue).toBe("ENG-999");
+
+    const again = await s.answer("#1004");
+
+    expect(again.code, again.err).toBe(0);
+    expect(again.json).toMatchObject({ route: "ask", askKind: "issue-reference" });
+    expect(stateOf(s.dir).issue).toBeUndefined();
+  });
+
+  it("workflows start drops an unread GitHub issue on a new reply that names two", async () => {
+    const t = startRepo();
+    const s = t.session("plan", "/bkit-plan #101 #102");
+    await s.start();
+    expect((await s.answer("#999")).code).not.toBe(0);
+
+    const again = await s.answer("not #101 but #102");
+
+    expect(again.code, again.err).toBe(0);
+    expect(again.json).toMatchObject({ route: "ask", askKind: "issue-ambiguous" });
+    expect(stateOf(s.dir).issue).toBeUndefined();
+    expect(t.locks()).toEqual([]);
+  });
+
+  /** Leaves the files of an MCP read of Linear or Jira issue `ENG-101` in the session folder. */
+  const mcpRead = (s: ReturnType<Repo["session"]>) => {
+    s.write("issue-description.md", "");
+    s.write("issue-comments.json", "[]");
+    s.write(
+      "issue-facts.json",
+      JSON.stringify({
+        title: "Title",
+        url: "https://linear.app/o/issue/ENG-101/title",
+        state: "Todo",
+        labels: [],
+        terminal: false,
+      }),
+    );
+  };
+
+  it.each([
+    { tracker: "linear", named: "fix/ENG-101", ref: "ENG-101", id: "ENG-101", own: "eng-101" },
+    { tracker: "jira", named: "fix/ENG-101", ref: "ENG-101", id: "ENG-101", own: "eng-101" },
+    { tracker: "github", named: "fix/ISSUE-101", ref: "#101", id: "101", own: "101" },
+  ] as const)(
+    "workflows start reads the $tracker issue from the picked branch, whatever its prefix",
+    async ({ tracker, named, ref, id, own }) => {
+      const fid = `${own}-export`;
+      const results: object[] = [];
+      // Jira reads a bare key only when its project is configured.
+      const config = {
+        tracker: {
+          default: tracker,
+          github: { project: false },
+          linear: { team: "ENG" },
+          jira: { project: "ENG" },
+        },
+        workflows: { worktrees: { install: false, minFreeGb: 0, copy: [] } },
+      };
+      for (const workflow of ["ship", "debug"]) {
+        const cases = [
+          [`${named} fix/other`, "A"],
+          [`${named} fix/other`, "B"],
+          [`${ref} fix/one fix/other`, "B"],
+        ] as const;
+        for (const [words, reply] of cases) {
+          const t = withBranches([named, "fix/one", "fix/other"], {
+            tracker,
+            files: {
+              "package.json": JSON.stringify({ ...gatePackage, bkit: config }),
+              [`docs/plans/202607/logs/${fid}/note.md`]: "one\n",
+            },
+          });
+          const s = t.session(workflow, `/bkit-${workflow} ${words}`);
+          mcpRead(s);
+          expect((await s.start()).json).toMatchObject({ askKind: "branch-select" });
+          const r = await s.answer(reply);
+          const { namedBranch, issueId } = r.json;
+          const ownFeature = r.json.fid === fid;
+          results.push({ workflow, words, reply, code: r.code, namedBranch, issueId, ownFeature });
+        }
+      }
+      expect(results).toEqual(
+        ["ship", "debug"].flatMap((workflow) => [
+          {
+            workflow,
+            words: `${named} fix/other`,
+            reply: "A",
+            code: 0,
+            namedBranch: named,
+            issueId: id,
+            ownFeature: true,
+          },
+          {
+            workflow,
+            words: `${named} fix/other`,
+            reply: "B",
+            code: 0,
+            namedBranch: "fix/other",
+            issueId: "",
+            ownFeature: false,
+          },
+          {
+            workflow,
+            words: `${ref} fix/one fix/other`,
+            reply: "B",
+            code: 0,
+            namedBranch: "fix/other",
+            issueId: id,
+            ownFeature: true,
+          },
+        ]),
+      );
+    },
+  );
+
+  it("workflows start keeps a valid branch answer across an exit 80 and its re-run", async () => {
+    const t = withBranches(["feat/eng-101-a", "feat/eng-101-b"], { tracker: "linear" });
+    const s = t.session("ship", "/bkit-ship ENG-101 feat/eng-101-a feat/eng-101-b");
+    await s.start();
+    expect((await s.answer("B")).code).toBe(80);
+    mcpRead(s);
+
+    const go = await s.answer("B");
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({ route: "go", shipBranch: "feat/eng-101-b" });
+  });
+
+  it("workflows start reads a new answer when an exit 80 came before the other issue's branch was refused", async () => {
+    const t = withBranches(["feat/eng-101-a", "feat/eng-102-b"], { tracker: "linear" });
+    const s = t.session("ship", "/bkit-ship ENG-101 feat/eng-101-a feat/eng-102-b");
+    await s.start();
+    expect((await s.answer("B")).code).toBe(80);
+    mcpRead(s);
+    const refused = await s.answer("B");
+    expect(refused.code, refused.err).toBe(3);
+    expect(stateOf(s.dir).branch).toBeUndefined();
+
+    const go = await s.answer("A");
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({ route: "go", shipBranch: "feat/eng-101-a" });
+  });
+
+  it("workflows start reads a new answer when an exit 80 came before the worktree setup refused", async () => {
+    const t = withBranches(["feat/eng-101-export", "claude/fix-export"], {
+      tracker: "linear",
+      files: { "docs/plans/202607/logs/eng-101-export/note.md": "one\n" },
+    });
+    const wt = path.join(t.cwd, ".worktrees", "eng-101-export");
+    git(t.cwd, "worktree", "add", "-q", wt, "feat/eng-101-export");
+    const s = t.session("ship", "/bkit-ship ENG-101 claude/fix-export feat/eng-101-export");
+    await s.start();
+    expect((await s.answer("A")).code).toBe(80);
+    mcpRead(s);
+    const refused = await s.answer("A");
+    expect(refused.code, refused.err).toBe(3);
+    expect(refused.json.reason).toContain("claude/fix-export");
+    expect(stateOf(s.dir).branch).toBeUndefined();
+
+    const go = await s.answer("B");
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({ route: "go", shipBranch: "feat/eng-101-export" });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 3950deaf6..85afa7f59 100644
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
@@ -465,12 +466,24 @@ export function openRun(o: {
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
+  /** The question `branch` answered, until the run opens: a refused branch asks it again. */
+  branchAsk?: StartQuestion;
   lockToken?: string;
   lockFid?: string;
   /** {@link startHash} of the call that holds the saved lock. */
@@ -606,6 +619,74 @@ function startQuestion(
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
+  // No branch name or issue reference holds `**`, so it is only Markdown bold.
+  const plain = reply.replaceAll("**", "");
+  const match = ANSWER_LETTER.exec(plain);
+  const letter = match?.[1]?.toUpperCase();
+  const picked = letter === undefined ? undefined : asked.options[letter.charCodeAt(0) - 65];
+  if (picked === "stop" || ANSWER_STOP.test(plain)) return { stop: true };
+  if (asked.kind !== "branch-select") {
+    const issue = picked ?? answeredIssue(cwd, plain, tracker);
+    return issue === null ? {} : { issue };
+  }
+  // The new name can follow the letter of the option that asks for one.
+  const branch =
+    picked === ANOTHER_BRANCH
+      ? answeredBranch(cwd, plain.slice(match?.[0].length))
+      : (picked ?? answeredBranch(cwd, plain));
+  return branch === null ? {} : { branch };
+}
+
+/** The text that names the run's feature: an answered branch replaces the prompt's branch names. */
+function featureText(cwd: string, promptText: string, branch: string | undefined): string {
+  if (branch === undefined) return promptText;
+  // A `feat/` word names a feature even when no such branch exists.
+  const rest = promptText
+    .split(/\s+/)
+    .filter((w) => !/\bfeat\//.test(w) && parsePromptBranches(cwd, w).status === "none")
+    .join(" ");
+  return `${branch} ${rest}`;
+}
+
 interface StartRun {
   ctx: RunContext;
   workflow: string;
@@ -728,27 +809,38 @@ async function startFromPrompt(run: StartRun): Promise<number> {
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
+    const answered = state.pendingAsk ?? (reply === state.reply ? undefined : state.unreadIssueAsk);
+    if (answered !== undefined) {
+      const answer = readAnswer(ctx.cwd, reply, answered, tracker);
+      if (answer.stop) return stop("");
+      if (answer.branch !== undefined) {
+        state.branch = answer.branch;
+        state.branchAsk = answered;
       }
+      // A new reply gives up the issue that could not be read.
+      if (answered === state.unreadIssueAsk) {
+        delete state.issue;
+        delete state.unreadIssueAsk;
+      }
+      if (answer.issue !== undefined) {
+        state.issue = answer.issue;
+        state.unreadIssueAsk = answered;
+      }
+      state.reply = reply;
       delete state.pendingAsk;
       save();
     }
   }
+  const namingText = featureText(ctx.cwd, promptText, state.branch);
+  /** Drops the branch answer, so that the corrected name replies to the same question. */
+  const dropBranch = () => {
+    delete state.branch;
+    if (state.branchAsk !== undefined) state.pendingAsk = state.branchAsk;
+    delete state.branchAsk;
+    save();
+  };
 
   let issue = "";
   if (tracker === "none") {
@@ -756,7 +848,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
   } else {
     issue = state.issue ?? "";
     if (issue === "") {
-      const { candidates } = parsePromptIssues(ctx.cwd, promptText, tracker);
+      const { candidates } = parsePromptIssues(ctx.cwd, namingText, tracker);
       if (candidates.length > 1) {
         const refs = candidates.map((id) => issueRef(id, tracker));
         return ask(
@@ -773,7 +865,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       issue = candidates[0] ?? "";
     }
     if (issue === "") {
-      const named = namedFid(promptText, [
+      const named = namedFid(namingText, [
         ...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root]),
       ]);
       if (named !== null || branch.startsWith("feat/")) {
@@ -804,6 +896,8 @@ async function startFromPrompt(run: StartRun): Promise<number> {
         parsed.candidates,
       );
     if (parsed.status === "missing") {
+      // A branch that does not exist is not kept as the owner's answer.
+      dropBranch();
       if (workflow === "ship")
         throw new CommandError(EXIT_START_SETUP, `branch ${parsed.branch} does not exist`);
       return askBranch(`branch ${parsed.branch} does not exist`, []);
@@ -825,6 +919,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       return unread("issue-fetch", unreadable(err));
     }
     state.issueFiles = issue;
+    delete state.unreadIssueAsk;
     save();
     Object.assign(out, {
       title: facts.title,
@@ -861,7 +956,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       cwd: ctx.cwd,
       tracker,
       issue,
-      prompt: promptText,
+      prompt: namingText,
       title: facts?.title ?? "",
       workflow,
     });
@@ -882,7 +977,11 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     log(String(out.reason));
     return EXIT_NO_FREE;
   }
-  if (found.kind === "invalid") throw new CommandError(EXIT_START_SETUP, found.problem);
+  if (found.kind === "invalid") {
+    // The answered branch can name the feature of another issue.
+    dropBranch();
+    throw new CommandError(EXIT_START_SETUP, found.problem);
+  }
   const { fid } = found;
   const month = resolveMonth(root, fid, undefined);
   const noIssueWarning =
@@ -1002,7 +1101,10 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     )
       return stop(err.message);
     // The setup and the rebase number their refusals for their own verbs.
-    if (err instanceof CommandError) throw new CommandError(EXIT_START_SETUP, err.message);
+    if (err instanceof CommandError) {
+      if (err.code === EXIT_SETUP_REFUSED) dropBranch();
+      throw new CommandError(EXIT_START_SETUP, err.message);
+    }
     throw err;
   }
   if (setup.code !== EXIT.OK || setup.out === null)
@@ -1037,6 +1139,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
   });
   run.opened = true;
   state.opened = true;
+  delete state.branchAsk;
   save();
   const { file } = opened;
   Object.assign(out, {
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
index 80acf263c..b1367c7ae 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -382,3 +382,10 @@
 {"schema":3,"ts":1798809087902,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":98,"lastConfirmed":1798809087902}
 {"schema":3,"ts":1798810948683,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":99,"lastConfirmed":1798810948683}
 {"schema":3,"ts":1798811543045,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":100,"lastConfirmed":1798811543045}
+{"schema":3,"ts":1798811781168,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":101,"lastConfirmed":1798811781168}
+{"schema":3,"ts":1798813011029,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":102,"lastConfirmed":1798813011029}
+{"schema":3,"ts":1798813636547,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":103,"lastConfirmed":1798813636547}
+{"schema":3,"ts":1798814300826,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":104,"lastConfirmed":1798814300826}
+{"schema":3,"ts":1798815046889,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":105,"lastConfirmed":1798815046889}
+{"schema":3,"ts":1798815676421,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":106,"lastConfirmed":1798815676421}
+{"schema":3,"ts":1798816883057,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":107,"lastConfirmed":1798816883057}
diff --git a/.bkit/version b/.bkit/version
index 1e909126e..5868ed2db 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "914c04b4b995591fad604564ef16cf8b19dc4c838b125dd69cbfc162c7088e3a",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "30f2b6fdbe6ae07136c82905015a4b90f0beb97b21a40edd319ba44acec02e7b",
-    ".bkit/workflows.md": "46393ef9a70ca99662b0544bd578382aacb5846f70eb4d11bcf72102922a1577",
+    ".bkit/workflows.md": "688abc0f3d19d4392f9c89c3e7b60eb24a115eb609277ebb009986f3ecb70005",
     ".bkit/README.md": "0a0a6295d9c2b224736f5f5a623865b98317fc99294c72dc5beb4614243b5d45",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index a162bb9ee..e2037bbb6 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -251,7 +251,8 @@ Step 1 of design, plan, build, debug and ship makes one call, `bkit workflows st
 - A non-zero exit takes the **Failure Path**, apart from exit 80, where the MCP reads what the call could not and the call is re-run:
   - `issue-fetch` or `blocked-by` → read them through the tracker MCP and write them into `{SESSION_DIR}`: `issue-description.md`, `issue-comments.json` and `issue-facts.json`, or `issue-blockers.json`.
   - `prs-probe` (debug) → look up the branch's open PR through MCP, and add `--open-pr={number}` or `--open-pr=none` to the re-run.
-- `{SESSION_DIR}/start-state.json` keeps what one session's calls share: the fetch, the pending question, the answered issue or branch, the lock token and the posted comment. A re-run therefore asks, locks and posts once.
+- `{SESSION_DIR}/start-state.json` keeps what one session's calls share: the fetch, the pending question, the answered issue or branch, the lock token and the posted comment. A re-run therefore locks and posts once, and does not repeat a question that has an answer.
+- A reply that picks nothing, such as two issues, gets the question again. A new reply also replaces an answer that named a branch that does not exist or that the start refused, or an issue that could not be read.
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
index 1f8c39f94..d4f0cc47c 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3201 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3207 symbols · 69 files"]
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
index 3d6bbfcd2..835a9a65e 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -326,6 +326,66 @@ function startQuestion(title, question, options, meant) {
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
+    // No branch name or issue reference holds `**`, so it is only Markdown bold.
+    const plain = reply.replaceAll("**", "");
+    const match = ANSWER_LETTER.exec(plain);
+    const letter = match?.[1]?.toUpperCase();
+    const picked = letter === undefined ? undefined : asked.options[letter.charCodeAt(0) - 65];
+    if (picked === "stop" || ANSWER_STOP.test(plain))
+        return { stop: true };
+    if (asked.kind !== "branch-select") {
+        const issue = picked ?? answeredIssue(cwd, plain, tracker);
+        return issue === null ? {} : { issue };
+    }
+    // The new name can follow the letter of the option that asks for one.
+    const branch = picked === ANOTHER_BRANCH
+        ? answeredBranch(cwd, plain.slice(match?.[0].length))
+        : (picked ?? answeredBranch(cwd, plain));
+    return branch === null ? {} : { branch };
+}
+/** The text that names the run's feature: an answered branch replaces the prompt's branch names. */
+function featureText(cwd, promptText, branch) {
+    if (branch === undefined)
+        return promptText;
+    // A `feat/` word names a feature even when no such branch exists.
+    const rest = promptText
+        .split(/\s+/)
+        .filter((w) => !/\bfeat\//.test(w) && parsePromptBranches(cwd, w).status === "none")
+        .join(" ");
+    return `${branch} ${rest}`;
+}
 function releaseStartLock(run) {
     if (run.lock === undefined || run.opened)
         return;
@@ -421,30 +481,40 @@ async function startFromPrompt(run) {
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
+        const answered = state.pendingAsk ?? (reply === state.reply ? undefined : state.unreadIssueAsk);
+        if (answered !== undefined) {
+            const answer = readAnswer(ctx.cwd, reply, answered, tracker);
+            if (answer.stop)
                 return stop("");
-            if (pending.kind === "branch-select") {
-                const name = (picked ?? reply).replace(/^branch=/, "").trim();
-                if (name !== ANOTHER_BRANCH && name !== "")
-                    state.branch = name;
+            if (answer.branch !== undefined) {
+                state.branch = answer.branch;
+                state.branchAsk = answered;
             }
-            else {
-                const id = picked ??
-                    parsePromptIssues(ctx.cwd, reply, tracker === "none" ? "github" : tracker)
-                        .candidates[0] ??
-                    /^#?([0-9]+)$/.exec(reply)?.[1];
-                if (id !== undefined)
-                    state.issue = id;
+            // A new reply gives up the issue that could not be read.
+            if (answered === state.unreadIssueAsk) {
+                delete state.issue;
+                delete state.unreadIssueAsk;
             }
+            if (answer.issue !== undefined) {
+                state.issue = answer.issue;
+                state.unreadIssueAsk = answered;
+            }
+            state.reply = reply;
             delete state.pendingAsk;
             save();
         }
     }
+    const namingText = featureText(ctx.cwd, promptText, state.branch);
+    /** Drops the branch answer, so that the corrected name replies to the same question. */
+    const dropBranch = () => {
+        delete state.branch;
+        if (state.branchAsk !== undefined)
+            state.pendingAsk = state.branchAsk;
+        delete state.branchAsk;
+        save();
+    };
     let issue = "";
     if (tracker === "none") {
         log("Tracker not wired — proceeding without issue ID.");
@@ -452,7 +522,7 @@ async function startFromPrompt(run) {
     else {
         issue = state.issue ?? "";
         if (issue === "") {
-            const { candidates } = parsePromptIssues(ctx.cwd, promptText, tracker);
+            const { candidates } = parsePromptIssues(ctx.cwd, namingText, tracker);
             if (candidates.length > 1) {
                 const refs = candidates.map((id) => issueRef(id, tracker));
                 return ask("issue-ambiguous", startQuestion("Issue", "the prompt names more than one issue. Which one did you mean?", refs.map((ref) => [`Use ${ref}`, `the run works on ${ref}`]), "issue"), [...candidates, "stop"]);
@@ -460,7 +530,7 @@ async function startFromPrompt(run) {
             issue = candidates[0] ?? "";
         }
         if (issue === "") {
-            const named = namedFid(promptText, [
+            const named = namedFid(namingText, [
                 ...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root]),
             ]);
             if (named !== null || branch.startsWith("feat/")) {
@@ -478,6 +548,8 @@ async function startFromPrompt(run) {
         if (parsed.status === "ambiguous")
             return askBranch(`the prompt names more than one branch (${parsed.candidates.join(", ")})`, parsed.candidates);
         if (parsed.status === "missing") {
+            // A branch that does not exist is not kept as the owner's answer.
+            dropBranch();
             if (workflow === "ship")
                 throw new CommandError(EXIT_START_SETUP, `branch ${parsed.branch} does not exist`);
             return askBranch(`branch ${parsed.branch} does not exist`, []);
@@ -501,6 +573,7 @@ async function startFromPrompt(run) {
             return unread("issue-fetch", unreadable(err));
         }
         state.issueFiles = issue;
+        delete state.unreadIssueAsk;
         save();
         Object.assign(out, {
             title: facts.title,
@@ -536,7 +609,7 @@ async function startFromPrompt(run) {
             cwd: ctx.cwd,
             tracker,
             issue,
-            prompt: promptText,
+            prompt: namingText,
             title: facts?.title ?? "",
             workflow,
         });
@@ -554,8 +627,11 @@ async function startFromPrompt(run) {
         log(String(out.reason));
         return EXIT_NO_FREE;
     }
-    if (found.kind === "invalid")
+    if (found.kind === "invalid") {
+        // The answered branch can name the feature of another issue.
+        dropBranch();
         throw new CommandError(EXIT_START_SETUP, found.problem);
+    }
     const { fid } = found;
     const month = resolveMonth(root, fid, undefined);
     const noIssueWarning = tracker !== "none" && issue === ""
@@ -665,8 +741,11 @@ async function startFromPrompt(run) {
             /^refusing to ship (dev|main)\b/.test(err.message))
             return stop(err.message);
         // The setup and the rebase number their refusals for their own verbs.
-        if (err instanceof CommandError)
+        if (err instanceof CommandError) {
+            if (err.code === EXIT_SETUP_REFUSED)
+                dropBranch();
             throw new CommandError(EXIT_START_SETUP, err.message);
+        }
         throw err;
     }
     if (setup.code !== EXIT.OK || setup.out === null)
@@ -701,6 +780,7 @@ async function startFromPrompt(run) {
     });
     run.opened = true;
     state.opened = true;
+    delete state.branchAsk;
     save();
     const { file } = opened;
     Object.assign(out, {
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
index 1d12a1016..1cba95dbc 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3201 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3207 symbols · 69 files"]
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
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>169 symbols · 1 files"]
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
@@ -452,6 +452,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_fids -->|18| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_runtime -->|18| n_bkit_core_engine_commands_lib
@@ -460,7 +461,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_open_decision -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|17| n_bkit_core_engine_commands_workflow_context
   n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_workflows -->|17| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_install_upgrade -->|16| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
