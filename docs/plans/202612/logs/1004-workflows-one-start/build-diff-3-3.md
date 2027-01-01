diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 04396ae48..88988d0fa 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -8852,3 +8852,416 @@ describe("bkit workflows start — answered branches and issue replies", () => {
     expect(go.json).toMatchObject({ route: "go", shipBranch: "feat/eng-101-export" });
   });
 });
+
+describe("bkit workflows start — branch words and ruled-out issue replies", () => {
+  const BRANCH = `feat/${CSV_FID}`;
+  const savedIssue = (dir: string) =>
+    (
+      JSON.parse(fs.readFileSync(path.join(dir, "start-state.json"), "utf-8")) as {
+        issue?: string;
+      }
+    ).issue;
+
+  it("workflows start stops ship when the prompt names dev or main without branch=", async () => {
+    const results: object[] = [];
+    for (const shared of ["main", "dev"]) {
+      const t = startRepo();
+      t.branch("main");
+      t.branch(BRANCH);
+      const r = await t.session("ship", `/bkit-ship #101 ${shared}`).start();
+      const { route, message, shipBranch } = r.json;
+      results.push({ shared, code: r.code, route, message, shipBranch, locks: t.locks() });
+    }
+    expect(results).toEqual(
+      ["main", "dev"].map((shared) => ({
+        shared,
+        code: 0,
+        route: "stop",
+        message: expect.stringContaining(`refusing to ship ${shared}`),
+        shipBranch: null,
+        locks: [],
+      })),
+    );
+
+    const into = startRepo();
+    into.branch(BRANCH);
+    const merged = await into.session("ship", "/bkit-ship #101 to dev").start();
+    expect(merged.code, merged.err).toBe(0);
+    expect(merged.json).toMatchObject({ route: "go", shipBranch: BRANCH });
+
+    const debugging = startRepo();
+    debugging.branch("main");
+    const debug = await debugging.session("debug", "/bkit-debug #101 main").start();
+    expect(debug.code, debug.err).toBe(0);
+    expect(debug.json).toMatchObject({ route: "go", namedBranch: null, branch: "dev" });
+  });
+
+  it("workflows start ships an existing branch the prompt names without a slash", async () => {
+    type Repo = ReturnType<typeof startRepo>;
+    const held: Array<[where: string, make: (t: Repo) => void]> = [
+      ["local and origin", (t) => t.branch("hotfix-login")],
+      [
+        "origin only",
+        (t) => {
+          t.branch("hotfix-login");
+          git(t.cwd, "branch", "-q", "-D", "hotfix-login");
+        },
+      ],
+      ["local only", (t) => git(t.cwd, "branch", "hotfix-login", "dev")],
+    ];
+    const results: object[] = [];
+    for (const [where, make] of held) {
+      const t = startRepo();
+      t.branch(BRANCH);
+      make(t);
+      const r = await t.session("ship", "/bkit-ship #101 hotfix-login").start();
+      const { route, issueId, shipBranch } = r.json;
+      results.push({ where, code: r.code, route, issueId, shipBranch });
+    }
+    expect(results).toEqual(
+      held.map(([where]) => ({
+        where,
+        code: 0,
+        route: "go",
+        issueId: "101",
+        shipBranch: "hotfix-login",
+      })),
+    );
+
+    const two = startRepo();
+    two.branch("hotfix-login");
+    two.branch("release-2");
+    const ask = await two.session("ship", "/bkit-ship #101 hotfix-login release-2").start();
+    expect(ask.code, ask.err).toBe(0);
+    expect(ask.json).toMatchObject({ route: "ask", askKind: "branch-select" });
+    expect(ask.json.question).toContain("A) Use branch hotfix-login");
+    expect(ask.json.question).toContain("B) Use branch release-2");
+    expect(two.locks()).toEqual([]);
+
+    const debugging = startRepo();
+    debugging.branch("hotfix-login");
+    const debug = await debugging.session("debug", "/bkit-debug #101 hotfix-login").start();
+    expect(debug.code, debug.err).toBe(0);
+    expect(debug.json).toMatchObject({ route: "go", namedBranch: null, branch: "dev" });
+  });
+
+  it("workflows start asks again when the answer names more than one issue", async () => {
+    const t = startRepo();
+    const s = t.session("plan", "/bkit-plan #101 #102");
+    const ask = await s.start();
+    expect(ask.json).toMatchObject({ route: "ask", askKind: "issue-ambiguous" });
+    for (const reply of ["not #101, use #102", "continue"]) {
+      const again = await s.answer(reply);
+      expect(again.code, again.err).toBe(0);
+      expect(again.json, reply).toMatchObject({
+        route: "ask",
+        askKind: "issue-ambiguous",
+        question: ask.json.question,
+        issueId: null,
+      });
+      expect(savedIssue(s.dir), reply).toBeUndefined();
+      expect(t.locks(), reply).toEqual([]);
+    }
+    const stopped = await s.answer("stop");
+    expect(stopped.code, stopped.err).toBe(0);
+    expect(stopped.json).toMatchObject({ route: "stop", message: "" });
+
+    const picks = [
+      "B",
+      "B) Use #102 — the run works on #102",
+      "#102",
+      "use #102",
+      "https://github.com/{slug}/issues/102",
+    ];
+    const results: object[] = [];
+    for (const reply of picks) {
+      const repo = startRepo();
+      const session = repo.session("plan", "/bkit-plan #101 #102");
+      await session.start();
+      // A URL names this repo's issue only under the slug of its `origin` remote.
+      const slug = repo.remote.split(path.sep).slice(-2).join("/");
+      const r = await session.answer(reply.replace("{slug}", slug));
+      const { route, issueId } = r.json;
+      results.push({ reply, code: r.code, route, issueId });
+    }
+    expect(results).toEqual(
+      picks.map((reply) => ({ reply, code: 0, route: "go", issueId: "102" })),
+    );
+  });
+
+  it("workflows start does not take the issue an answer rules out", async () => {
+    const cases = [
+      { prompt: "/bkit-plan #101 #102", askKind: "issue-ambiguous", reply: "B, not #101" },
+      { prompt: "/bkit-plan #101 #102", askKind: "issue-ambiguous", reply: "not #101" },
+      { prompt: "/bkit-plan 101", askKind: "issue-reference", reply: "not #101" },
+    ];
+    const results: object[] = [];
+    const expected: object[] = [];
+    for (const { prompt, askKind, reply } of cases) {
+      const t = startRepo();
+      const s = t.session("plan", prompt);
+      const ask = await s.start("--post");
+      expect(ask.json).toMatchObject({ route: "ask", askKind });
+      const r = await s.answer(reply, "--post");
+      const { route, question, issueId } = r.json;
+      const saved = savedIssue(s.dir);
+      const writes = posts(t.ghCalls(), "labels");
+      results.push({
+        prompt,
+        reply,
+        code: r.code,
+        route,
+        askKind: r.json.askKind,
+        question,
+        issueId,
+        saved,
+        locks: t.locks(),
+        writes,
+      });
+      expected.push({
+        prompt,
+        reply,
+        code: 0,
+        route: "ask",
+        askKind,
+        question: ask.json.question,
+        issueId: null,
+        saved: undefined,
+        locks: [],
+        writes: [],
+      });
+    }
+    expect(results).toEqual(expected);
+  });
+});
+
+describe("bkit workflows start — words that only name the merge target", () => {
+  const BRANCH = `feat/${CSV_FID}`;
+
+  it.each(["into main", "onto dev", "into the dev branch", "and merge to main."])(
+    "workflows start ships the feature branch for `%s`",
+    async (words) => {
+      const t = startRepo();
+      t.branch("main");
+      t.branch(BRANCH);
+      const r = await t.session("ship", `/bkit-ship #101 ${words}`).start();
+      expect(r.code, r.err).toBe(0);
+      expect(r.json).toMatchObject({ route: "go", shipBranch: BRANCH });
+    },
+  );
+});
+
+describe("bkit workflows start — key-named branches and the edges of an issue reply", () => {
+  const savedIssue = (dir: string) =>
+    (
+      JSON.parse(fs.readFileSync(path.join(dir, "start-state.json"), "utf-8")) as {
+        issue?: string;
+      }
+    ).issue;
+
+  it.each(["linear", "jira"] as const)(
+    "workflows start keeps the %s issue of the prompt when a branch has its key as its name",
+    async (tracker) => {
+      const config = {
+        tracker: { default: tracker, linear: { team: "ENG" }, jira: { project: "ENG" } },
+        workflows: { worktrees: { install: false, minFreeGb: 0, copy: [] } },
+      };
+      const results: object[] = [];
+      const others = ["feat/eng-101-export", "release-2"];
+      for (const other of others) {
+        const t = startRepo({
+          tracker,
+          files: { "package.json": JSON.stringify({ ...gatePackage, bkit: config }) },
+        });
+        t.branch("ENG-101");
+        t.branch(other);
+        const s = t.session("ship", `/bkit-ship ENG-101 ${other}`);
+        s.write("issue-description.md", "");
+        s.write("issue-comments.json", "[]");
+        s.write(
+          "issue-facts.json",
+          JSON.stringify({
+            title: "Title",
+            url: "https://linear.app/o/issue/ENG-101/title",
+            state: "Todo",
+            labels: [],
+            terminal: false,
+          }),
+        );
+        expect((await s.start()).json).toMatchObject({ askKind: "branch-select" });
+        const r = await s.answer("B");
+        const { route, shipBranch, issueId } = r.json;
+        results.push({ other, code: r.code, route, shipBranch, issueId });
+      }
+      expect(results).toEqual(
+        others.map((other) => ({
+          other,
+          code: 0,
+          route: "go",
+          shipBranch: other,
+          issueId: "ENG-101",
+        })),
+      );
+    },
+  );
+
+  it("workflows start reads a reference followed only by `continue`", async () => {
+    const replies = ["#101 continue", "#101. Continue", 'use #101, "continue".'];
+    const results: object[] = [];
+    for (const reply of replies) {
+      const t = startRepo();
+      const s = t.session("plan", "/bkit-plan 101");
+      expect((await s.start()).json).toMatchObject({ askKind: "issue-reference" });
+      const r = await s.answer(reply);
+      const { route, issueId } = r.json;
+      results.push({ reply, code: r.code, route, issueId });
+    }
+    expect(results).toEqual(
+      replies.map((reply) => ({ reply, code: 0, route: "go", issueId: "101" })),
+    );
+
+    const renaming = startRepo();
+    git(renaming.cwd, "checkout", "-q", "-b", "feat/Bad_Slug");
+    const s = renaming.session("build", "/bkit-build");
+    expect((await s.start()).json).toMatchObject({ askKind: "branch-rename" });
+    const renamed = await s.answer("#101 continue");
+    expect(savedIssue(s.dir), renamed.err).toBe("101");
+
+    const ruled = startRepo().session("plan", "/bkit-plan 101");
+    await ruled.start();
+    const again = await ruled.answer("not #101 continue");
+    expect(again.json).toMatchObject({ route: "ask", askKind: "issue-reference" });
+    expect(savedIssue(ruled.dir)).toBeUndefined();
+  });
+
+  it.each([
+    { tracker: "github", reply: "#101/#102" },
+    { tracker: "github", reply: "not:#101" },
+    { tracker: "github", reply: "!#101" },
+    { tracker: "linear", reply: "!ENG-101" },
+  ] as const)(
+    "workflows start does not take a reference from inside the word `$reply`",
+    async ({ tracker, reply }) => {
+      const t = startRepo({ tracker });
+      const s = t.session("plan", "/bkit-plan 1004");
+      expect((await s.start("--post")).json).toMatchObject({ askKind: "issue-reference" });
+      const r = await s.answer(reply, "--post");
+      const { route, askKind, issueId } = r.json;
+      expect({
+        code: r.code,
+        route,
+        askKind,
+        issueId,
+        saved: savedIssue(s.dir),
+        locks: t.locks(),
+        writes: posts(t.ghCalls(), "labels"),
+      }).toEqual({
+        code: 0,
+        route: "ask",
+        askKind: "issue-reference",
+        issueId: null,
+        saved: undefined,
+        locks: [],
+        writes: [],
+      });
+    },
+  );
+
+  it("workflows start takes one whole reference in its wrapping and end punctuation", async () => {
+    const replies = [
+      "#101!",
+      "*#101*",
+      "{#101},",
+      "“#101”?",
+      "101.",
+      "ISSUE-101",
+      "issue#101",
+      "{slug}#101",
+      "use <https://github.com/{slug}/issues/101>.",
+      "https://github.com/{slug}/issues/101#issuecomment-5",
+    ];
+    const results: object[] = [];
+    for (const reply of replies) {
+      const t = startRepo();
+      const s = t.session("plan", "/bkit-plan 101");
+      await s.start();
+      // A URL names this repo's issue only under the slug of its `origin` remote.
+      const slug = t.remote.split(path.sep).slice(-2).join("/");
+      const r = await s.answer(reply.replace("{slug}", slug));
+      const { route, issueId } = r.json;
+      results.push({ reply, code: r.code, route, issueId });
+    }
+    expect(results).toEqual(
+      replies.map((reply) => ({ reply, code: 0, route: "go", issueId: "101" })),
+    );
+  });
+
+  it.each([
+    {
+      tracker: "linear",
+      keys: {},
+      branches: ["ENG-101", "release-2"],
+      prompt: "/bkit-ship issue ENG-101 release-2",
+      issueId: "ENG-101",
+      fid: "eng-101-title",
+    },
+    {
+      tracker: "jira",
+      keys: {},
+      branches: ["ENG-101", "release-2"],
+      prompt: "/bkit-ship issue ENG-101 release-2",
+      issueId: "ENG-101",
+      fid: "eng-101-title",
+    },
+    {
+      tracker: "github",
+      keys: {},
+      branches: ["101", "release-2"],
+      prompt: "/bkit-ship GitHub issue: 101 release-2",
+      issueId: "101",
+      fid: "101-title",
+    },
+    {
+      tracker: "linear",
+      keys: { linear: { team: "ENG" } },
+      branches: ["ENG-101", "release-2", "fix/ENG-101"],
+      prompt: "/bkit-ship ENG-101 release-2 fix/ENG-101",
+      issueId: "ENG-101",
+      fid: "eng-101-title",
+    },
+  ] as const)(
+    "workflows start keeps the issue `$prompt` names on $tracker after a branch answer",
+    async ({ tracker, keys, branches, prompt, issueId, fid }) => {
+      const config = {
+        tracker: { default: tracker, ...keys },
+        workflows: { worktrees: { install: false, minFreeGb: 0, copy: [] } },
+      };
+      const t = startRepo({
+        tracker,
+        files: { "package.json": JSON.stringify({ ...gatePackage, bkit: config }) },
+      });
+      branches.forEach((branch) => t.branch(branch));
+      const s = t.session("ship", prompt);
+      s.write("issue-description.md", "");
+      s.write("issue-comments.json", "[]");
+      s.write(
+        "issue-facts.json",
+        JSON.stringify({
+          title: "Title",
+          url: "https://linear.app/o/issue/ENG-101/title",
+          state: "Todo",
+          labels: [],
+          terminal: false,
+        }),
+      );
+      expect((await s.start()).json).toMatchObject({ askKind: "branch-select" });
+      const r = await s.answer("B");
+      expect(r.json, r.err).toMatchObject({
+        route: "go",
+        shipBranch: "release-2",
+        issueId,
+        fid,
+      });
+    },
+  );
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 85afa7f59..153c7b7f2 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -642,13 +642,25 @@ function answeredBranch(cwd: string, reply: string): string | null {
   return named.length === 1 && named[0] !== ANOTHER_BRANCH ? named[0]! : null;
 }
 
-/** The one issue a reply names, or null when it names none or several. */
+/** An issue option's line without its letter: `Use #N — the run works on #N`. */
+const ISSUE_OPTION_TEXT = /^(use\s+(\S+))\s+[—–-]\s+the run works on \2\.?$/i;
+
+/** A word that is one issue reference from end to end: `#N`, `owner/repo#N`, a key or a URL. */
+const WHOLE_REF =
+  /^(?:(?:issue:?)?#[0-9]+|[\w.-]+\/[\w.-]+#[0-9]+|(?:issue[:-])?[a-z][a-z0-9]*-[0-9]+|(?:https?:\/\/|[\w.-]+\.[a-z]+(?::[0-9]+)?\/)(?!.*[,;|](?:#|https?:))\S+|[0-9]+)$/i;
+
+/** The issue a reply is: one reference alone or after `use`, which `continue` may follow. Null for any other reply. */
 function answeredIssue(cwd: string, reply: string, tracker: IssueTracker): string | null {
+  const unwrapped = (text: string) =>
+    text.replace(/^[\p{Ps}\p{Pi}"'`<*]+|[\p{Pe}\p{Pf}"'`>*.,;:!?…]+$/gu, "");
+  const said = reply.replace(/\s+["'`]*continue["'`.!]*$/i, "");
+  const ref = unwrapped(unwrapped(said.replace(ISSUE_OPTION_TEXT, "$1")).replace(/^use\s+/i, ""));
+  if (!WHOLE_REF.test(ref)) return null;
   const kind = tracker === "none" ? "github" : tracker;
-  const { explicit, bare, skipped } = parsePromptIssues(cwd, reply, kind).refs;
+  const { explicit, bare, skipped } = parsePromptIssues(cwd, ref, kind).refs;
   const ids = [...new Set([...explicit, ...bare, ...skipped].map((h) => h.value))];
   if (ids.length > 0) return ids.length === 1 ? ids[0]! : null;
-  return kind === "github" ? (/^#?([0-9]+)\.?$/.exec(reply)?.[1] ?? null) : null;
+  return kind === "github" ? (/^#?([0-9]+)$/.exec(ref)?.[1] ?? null) : null;
 }
 
 /** What a reply to `asked` picks. An empty result picks nothing, so the question is asked again. */
@@ -665,8 +677,15 @@ function readAnswer(
   const picked = letter === undefined ? undefined : asked.options[letter.charCodeAt(0) - 65];
   if (picked === "stop" || ANSWER_STOP.test(plain)) return { stop: true };
   if (asked.kind !== "branch-select") {
-    const issue = picked ?? answeredIssue(cwd, plain, tracker);
-    return issue === null ? {} : { issue };
+    if (picked === undefined) {
+      const issue = answeredIssue(cwd, plain, tracker);
+      return issue === null ? {} : { issue };
+    }
+    // A letter picks its option alone or before that option's text.
+    const said = plain.slice(match?.[0].length).trim();
+    const own =
+      said === "" || (/^use\s/i.test(said) && answeredIssue(cwd, said, tracker) === picked);
+    return own ? { issue: picked } : {};
   }
   // The new name can follow the letter of the option that asks for one.
   const branch =
@@ -676,17 +695,63 @@ function readAnswer(
   return branch === null ? {} : { branch };
 }
 
+/** A `feat/` word names a feature even when no such branch exists. */
+const namesBranch = (cwd: string, word: string) =>
+  /\bfeat\//.test(word) || parsePromptBranches(cwd, word).status !== "none";
+
 /** The text that names the run's feature: an answered branch replaces the prompt's branch names. */
 function featureText(cwd: string, promptText: string, branch: string | undefined): string {
   if (branch === undefined) return promptText;
-  // A `feat/` word names a feature even when no such branch exists.
   const rest = promptText
     .split(/\s+/)
-    .filter((w) => !/\bfeat\//.test(w) && parsePromptBranches(cwd, w).status === "none")
+    .filter((w) => !namesBranch(cwd, w))
     .join(" ");
   return `${branch} ${rest}`;
 }
 
+/** The prompt without its `bare` branch words, except one whose removal loses an issue the prompt names. */
+function withoutBareBranches(
+  cwd: string,
+  promptText: string,
+  bare: Set<string>,
+  tracker: IssueTracker,
+): string {
+  const words = promptText.split(/\s+/);
+  const rest = words.filter((w) => !namesBranch(cwd, w));
+  const issues = (kept: string[]) => parsePromptIssues(cwd, kept.join(" "), tracker).candidates;
+  const named = issues(rest);
+  const loses = (word: string) => {
+    const left = issues(rest.filter((w) => w !== word));
+    return named.some((id) => !left.includes(id));
+  };
+  return words.filter((w) => !bare.has(w) || loses(w)).join(" ");
+}
+
+/** What precedes a word that names the merge target. */
+const MERGE_TARGET = /\b(?:to|into|onto)(?:\s+the)?$/i;
+
+/** The `dev` or `main` a ship prompt names as the branch to ship. */
+function namedSharedBranch(promptText: string): string | undefined {
+  const words = promptText.split(/\s+/);
+  return words.find((w, i) => isSharedBranch(w) && !MERGE_TARGET.test(words.slice(0, i).join(" ")));
+}
+
+/** The existing local and `origin` branches without a `/`, `dev` and `main` excepted. */
+function bareBranches(cwd: string): Set<string> {
+  const refs = git(cwd, [
+    "for-each-ref",
+    "--format=%(refname)",
+    "refs/heads",
+    "refs/remotes/origin",
+  ]);
+  return new Set(
+    (refs ?? "")
+      .split("\n")
+      .map((ref) => ref.replace(/^refs\/(?:heads|remotes\/origin)\//, ""))
+      .filter((name) => !name.includes("/") && name !== "HEAD" && !isSharedBranch(name)),
+  );
+}
+
 interface StartRun {
   ctx: RunContext;
   workflow: string;
@@ -706,7 +771,7 @@ function releaseStartLock(run: StartRun): void {
 
 /** `start` end to end: fills `run.out` and returns the exit code. */
 async function startFromPrompt(run: StartRun): Promise<number> {
-  const { ctx, workflow, promptText, out, log } = run;
+  const { ctx, workflow, out, log } = run;
   if (git(ctx.cwd, ["rev-parse", "--git-dir"]) === null)
     throw new CommandError(EXIT_START_SETUP, `${ctx.cwd} is not a git repository`);
   const root = repoRoot(ctx.cwd);
@@ -833,6 +898,13 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       save();
     }
   }
+  // Only ship reads a word without a `/` as a branch.
+  const bare = workflow === "ship" ? bareBranches(ctx.cwd) : new Set<string>();
+  // An answered branch also replaces those words in the text that names the feature.
+  const promptText =
+    state.branch === undefined || bare.size === 0
+      ? run.promptText
+      : withoutBareBranches(ctx.cwd, run.promptText, bare, tracker);
   const namingText = featureText(ctx.cwd, promptText, state.branch);
   /** Drops the branch answer, so that the corrected name replies to the same question. */
   const dropBranch = () => {
@@ -884,11 +956,19 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     }
   }
 
-  let namedBranch: string | null = null;
-  if (workflow === "debug" || workflow === "ship") {
+  // The setup refuses a shared branch, so ship takes it before it reads any other branch name.
+  const shared =
+    workflow === "ship" && state.branch === undefined ? namedSharedBranch(promptText) : undefined;
+  let namedBranch: string | null = shared ?? null;
+  if (shared === undefined && (workflow === "debug" || workflow === "ship")) {
     const parsed = parsePromptBranches(
       ctx.cwd,
-      state.branch === undefined ? promptText : `branch=${state.branch}`,
+      state.branch === undefined
+        ? promptText
+            .split(/\s+/)
+            .map((w) => (bare.has(w) ? `branch=${w}` : w))
+            .join(" ")
+        : `branch=${state.branch}`,
     );
     if (parsed.status === "ambiguous")
       return askBranch(
@@ -947,7 +1027,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     }
   }
 
-  const started = startHash(workflow, promptText);
+  const started = startHash(workflow, run.promptText);
   // A repeated issue-less call keeps the name it holds the lock of: a new mint would suffix it.
   const kept = issue === "" && state.lockStart === started ? heldFid(root, state) : undefined;
   const found =
@@ -967,6 +1047,8 @@ async function startFromPrompt(run: StartRun): Promise<number> {
   }
   if (found.kind === "bare-number") {
     log(found.hint);
+    // A question holds no issue.
+    Object.assign(out, { issueId: null, ref: null });
     return ask(
       "issue-reference",
       '**Action needed — Issue reference:** name the issue as #N, its key or its URL. Then say "continue".',
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 9657f28ac..c01939b54 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -391,3 +391,9 @@
 {"schema":3,"ts":1798816883057,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":107,"lastConfirmed":1798816883057}
 {"schema":3,"ts":1798821060369,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":108,"lastConfirmed":1798821060369}
 {"schema":3,"ts":1798821618954,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":109,"lastConfirmed":1798821618954}
+{"schema":3,"ts":1798822241368,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":110,"lastConfirmed":1798822241368}
+{"schema":3,"ts":1798823878560,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":111,"lastConfirmed":1798823878560}
+{"schema":3,"ts":1798824775521,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":112,"lastConfirmed":1798824775521}
+{"schema":3,"ts":1798825632934,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":113,"lastConfirmed":1798825632934}
+{"schema":3,"ts":1798826425026,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":114,"lastConfirmed":1798826425026}
+{"schema":3,"ts":1798827444702,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":115,"lastConfirmed":1798827444702}
diff --git a/DETAILS.md b/DETAILS.md
index d4f0cc47c..d21c2cba6 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3207 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3214 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -364,7 +364,7 @@ flowchart LR
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
   n_bkit_core_engine_commands -->|705| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|632| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|634| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|262| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 835a9a65e..38d3b9776 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -347,14 +347,23 @@ function answeredBranch(cwd, reply) {
     const named = words.length === 1 ? words : words.filter((w) => w.includes("/"));
     return named.length === 1 && named[0] !== ANOTHER_BRANCH ? named[0] : null;
 }
-/** The one issue a reply names, or null when it names none or several. */
+/** An issue option's line without its letter: `Use #N — the run works on #N`. */
+const ISSUE_OPTION_TEXT = /^(use\s+(\S+))\s+[—–-]\s+the run works on \2\.?$/i;
+/** A word that is one issue reference from end to end: `#N`, `owner/repo#N`, a key or a URL. */
+const WHOLE_REF = /^(?:(?:issue:?)?#[0-9]+|[\w.-]+\/[\w.-]+#[0-9]+|(?:issue[:-])?[a-z][a-z0-9]*-[0-9]+|(?:https?:\/\/|[\w.-]+\.[a-z]+(?::[0-9]+)?\/)(?!.*[,;|](?:#|https?:))\S+|[0-9]+)$/i;
+/** The issue a reply is: one reference alone or after `use`, which `continue` may follow. Null for any other reply. */
 function answeredIssue(cwd, reply, tracker) {
+    const unwrapped = (text) => text.replace(/^[\p{Ps}\p{Pi}"'`<*]+|[\p{Pe}\p{Pf}"'`>*.,;:!?…]+$/gu, "");
+    const said = reply.replace(/\s+["'`]*continue["'`.!]*$/i, "");
+    const ref = unwrapped(unwrapped(said.replace(ISSUE_OPTION_TEXT, "$1")).replace(/^use\s+/i, ""));
+    if (!WHOLE_REF.test(ref))
+        return null;
     const kind = tracker === "none" ? "github" : tracker;
-    const { explicit, bare, skipped } = parsePromptIssues(cwd, reply, kind).refs;
+    const { explicit, bare, skipped } = parsePromptIssues(cwd, ref, kind).refs;
     const ids = [...new Set([...explicit, ...bare, ...skipped].map((h) => h.value))];
     if (ids.length > 0)
         return ids.length === 1 ? ids[0] : null;
-    return kind === "github" ? (/^#?([0-9]+)\.?$/.exec(reply)?.[1] ?? null) : null;
+    return kind === "github" ? (/^#?([0-9]+)$/.exec(ref)?.[1] ?? null) : null;
 }
 /** What a reply to `asked` picks. An empty result picks nothing, so the question is asked again. */
 function readAnswer(cwd, reply, asked, tracker) {
@@ -366,8 +375,14 @@ function readAnswer(cwd, reply, asked, tracker) {
     if (picked === "stop" || ANSWER_STOP.test(plain))
         return { stop: true };
     if (asked.kind !== "branch-select") {
-        const issue = picked ?? answeredIssue(cwd, plain, tracker);
-        return issue === null ? {} : { issue };
+        if (picked === undefined) {
+            const issue = answeredIssue(cwd, plain, tracker);
+            return issue === null ? {} : { issue };
+        }
+        // A letter picks its option alone or before that option's text.
+        const said = plain.slice(match?.[0].length).trim();
+        const own = said === "" || (/^use\s/i.test(said) && answeredIssue(cwd, said, tracker) === picked);
+        return own ? { issue: picked } : {};
     }
     // The new name can follow the letter of the option that asks for one.
     const branch = picked === ANOTHER_BRANCH
@@ -375,17 +390,50 @@ function readAnswer(cwd, reply, asked, tracker) {
         : (picked ?? answeredBranch(cwd, plain));
     return branch === null ? {} : { branch };
 }
+/** A `feat/` word names a feature even when no such branch exists. */
+const namesBranch = (cwd, word) => /\bfeat\//.test(word) || parsePromptBranches(cwd, word).status !== "none";
 /** The text that names the run's feature: an answered branch replaces the prompt's branch names. */
 function featureText(cwd, promptText, branch) {
     if (branch === undefined)
         return promptText;
-    // A `feat/` word names a feature even when no such branch exists.
     const rest = promptText
         .split(/\s+/)
-        .filter((w) => !/\bfeat\//.test(w) && parsePromptBranches(cwd, w).status === "none")
+        .filter((w) => !namesBranch(cwd, w))
         .join(" ");
     return `${branch} ${rest}`;
 }
+/** The prompt without its `bare` branch words, except one whose removal loses an issue the prompt names. */
+function withoutBareBranches(cwd, promptText, bare, tracker) {
+    const words = promptText.split(/\s+/);
+    const rest = words.filter((w) => !namesBranch(cwd, w));
+    const issues = (kept) => parsePromptIssues(cwd, kept.join(" "), tracker).candidates;
+    const named = issues(rest);
+    const loses = (word) => {
+        const left = issues(rest.filter((w) => w !== word));
+        return named.some((id) => !left.includes(id));
+    };
+    return words.filter((w) => !bare.has(w) || loses(w)).join(" ");
+}
+/** What precedes a word that names the merge target. */
+const MERGE_TARGET = /\b(?:to|into|onto)(?:\s+the)?$/i;
+/** The `dev` or `main` a ship prompt names as the branch to ship. */
+function namedSharedBranch(promptText) {
+    const words = promptText.split(/\s+/);
+    return words.find((w, i) => isSharedBranch(w) && !MERGE_TARGET.test(words.slice(0, i).join(" ")));
+}
+/** The existing local and `origin` branches without a `/`, `dev` and `main` excepted. */
+function bareBranches(cwd) {
+    const refs = git(cwd, [
+        "for-each-ref",
+        "--format=%(refname)",
+        "refs/heads",
+        "refs/remotes/origin",
+    ]);
+    return new Set((refs ?? "")
+        .split("\n")
+        .map((ref) => ref.replace(/^refs\/(?:heads|remotes\/origin)\//, ""))
+        .filter((name) => !name.includes("/") && name !== "HEAD" && !isSharedBranch(name)));
+}
 function releaseStartLock(run) {
     if (run.lock === undefined || run.opened)
         return;
@@ -394,7 +442,7 @@ function releaseStartLock(run) {
 }
 /** `start` end to end: fills `run.out` and returns the exit code. */
 async function startFromPrompt(run) {
-    const { ctx, workflow, promptText, out, log } = run;
+    const { ctx, workflow, out, log } = run;
     if (git(ctx.cwd, ["rev-parse", "--git-dir"]) === null)
         throw new CommandError(EXIT_START_SETUP, `${ctx.cwd} is not a git repository`);
     const root = repoRoot(ctx.cwd);
@@ -506,6 +554,12 @@ async function startFromPrompt(run) {
             save();
         }
     }
+    // Only ship reads a word without a `/` as a branch.
+    const bare = workflow === "ship" ? bareBranches(ctx.cwd) : new Set();
+    // An answered branch also replaces those words in the text that names the feature.
+    const promptText = state.branch === undefined || bare.size === 0
+        ? run.promptText
+        : withoutBareBranches(ctx.cwd, run.promptText, bare, tracker);
     const namingText = featureText(ctx.cwd, promptText, state.branch);
     /** Drops the branch answer, so that the corrected name replies to the same question. */
     const dropBranch = () => {
@@ -542,9 +596,16 @@ async function startFromPrompt(run) {
             }
         }
     }
-    let namedBranch = null;
-    if (workflow === "debug" || workflow === "ship") {
-        const parsed = parsePromptBranches(ctx.cwd, state.branch === undefined ? promptText : `branch=${state.branch}`);
+    // The setup refuses a shared branch, so ship takes it before it reads any other branch name.
+    const shared = workflow === "ship" && state.branch === undefined ? namedSharedBranch(promptText) : undefined;
+    let namedBranch = shared ?? null;
+    if (shared === undefined && (workflow === "debug" || workflow === "ship")) {
+        const parsed = parsePromptBranches(ctx.cwd, state.branch === undefined
+            ? promptText
+                .split(/\s+/)
+                .map((w) => (bare.has(w) ? `branch=${w}` : w))
+                .join(" ")
+            : `branch=${state.branch}`);
         if (parsed.status === "ambiguous")
             return askBranch(`the prompt names more than one branch (${parsed.candidates.join(", ")})`, parsed.candidates);
         if (parsed.status === "missing") {
@@ -601,7 +662,7 @@ async function startFromPrompt(run) {
             return EXIT_BLOCKED_BY;
         }
     }
-    const started = startHash(workflow, promptText);
+    const started = startHash(workflow, run.promptText);
     // A repeated issue-less call keeps the name it holds the lock of: a new mint would suffix it.
     const kept = issue === "" && state.lockStart === started ? heldFid(root, state) : undefined;
     const found = kept ??
@@ -620,6 +681,8 @@ async function startFromPrompt(run) {
     }
     if (found.kind === "bare-number") {
         log(found.hint);
+        // A question holds no issue.
+        Object.assign(out, { issueId: null, ref: null });
         return ask("issue-reference", '**Action needed — Issue reference:** name the issue as #N, its key or its URL. Then say "continue".');
     }
     if (found.kind === "no-free") {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 1cba95dbc..f579f1802 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3207 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3214 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -141,7 +141,7 @@ flowchart LR
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
   n_bkit_core_engine_commands -->|705| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|632| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|634| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|262| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
@@ -334,7 +334,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>93 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>169 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>176 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>99 symbols · 1 files"]
       end
     end
@@ -380,7 +380,7 @@ flowchart LR
   nvitest_workflows_fixture_ts["vitest.workflows-fixture.ts<br/>31 symbols · 1 files"]
   nvitest_workflows_start_fixture_ts["vitest.workflows-start-fixture.ts<br/>18 symbols · 1 files"]
   n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|119| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|120| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|84| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|75| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_worktrees -->|64| n_bkit_core_engine_commands_lib
@@ -419,7 +419,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_open_decision -->|27| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_summary -->|27| n_bkit_core_engine_commands_workflow_open_decision
-  n_bkit_core_engine_commands_workflow_workflows -->|26| n_bkit_core_engine_commands_workflow_fids
+  n_bkit_core_engine_commands_workflow_workflows -->|27| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_counters -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_test_proof -->|25| n_bkit_core_engine_commands_workflow_test_identity
   n_bkit_core_engine_checks_before_repo -->|24| n_bkit_core_engine_shared_settings
@@ -651,6 +651,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
+  n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_shared_branches
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
@@ -1166,6 +1167,7 @@ flowchart LR
   linkStyle 325 stroke:#59636e80,stroke-width:2px
   linkStyle 326 stroke:#59636e80,stroke-width:2px
   linkStyle 327 stroke:#59636e80,stroke-width:2px
+  linkStyle 328 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
