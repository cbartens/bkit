diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 73668ff11..56636fae3 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -159,7 +159,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved; the install is stopped after 5 minutes). The close posts its comment before this sync starts. It removes the worktree and `feat/{FID}`, releases the lock and starts the disk clean-up only after the sync, so a close stopped during the install can be run again. Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
 - **Close-transport audit rows:** `runtime-resolved` (capability table), `transport-fallback` (one gh → MCP transition), `close-transport` (which shape landed which SHA, plus the body-scan result). All three are additive and none is folded. `bkit workflows start` (`bkit runtime row` alone) and `bkit prs transport-row` write them, and `bkit runtime assert` and `bkit prs cross-check` read them back.
 - **`FID` slug assertions (`bkit-auto` Step 1, `bkit runs context`):** `bkit fids` holds the regexes (`runs context` checks a CI_DEV slug against the `any` allowlist and recovers a PR's FID with the same marker parsing as `bkit fids parse`, and a strict branch parsing); they are allowlists (canonical `^[0-9]+-[a-z0-9-]+$` for GitHub issue-prefixed slugs, `^[a-z]+-[0-9]+-[a-z0-9-]+$` for Linear-prefixed slugs, `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` for Jira-prefixed slugs, safe `^[a-z0-9][a-z0-9-]*$` for the no-tracker + branch-derive fallback, tracker-agnostic `^([0-9]+|[a-z][a-z0-9]*-[0-9]+)-[a-z0-9-]+$` for the CI_DEV slug arg, `--tracker=any`). They reject path traversal and shell metacharacters in the untrusted PR-body marker before `{FID}` reaches any filesystem path or downstream dispatch. `bkit fids parse` tries the marker first and falls back to the `feat/{FID}` branch only when the marker is missing or malformed, and the fallback resolves `{ISSUE_ID}` too — from the `{FID}` slug (github: leading numeric segment; linear / jira: first two dash-segments, uppercased), each behind its own allowlist — but keeps it only when `.bkit/issues.jsonl` holds a feature row keyed by that FID shape; otherwise it returns `issueId: null` and the run is issue-less with the suffix verbatim as `{FID}`. A branch suffix that is not a lowercase slug exits 3. `bkit runs context` (the `bkit-auto` dispatch) keeps the strict branch parsing, with no feature-row lookup: an FID that embeds an issue id gives that id, an issue-less slug gives none, and any other shape is rejected. Under the no-tracker variant `{ISSUE_ID}` stays empty by design and the comment is skipped. The branch-derive accepts `feat/**` only — the cloud router's `workflow_run` surface is `feat/**` plus `dev`, and no bkit phase mints any other branch prefix.
-- **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit workflows start`, which resolves the `FID` from it under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
+- **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit workflows start`, which resolves the `FID` from it under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. When a ship or debug prompt or answer names a branch and the checkout is on another one, the named branch counts instead of the checkout's, for the issue too. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
 - **`bkit-auto` CI_DEV mode (`bkit runs context`):** a post-merge `dev` CI failure has no open PR to read, so `bkit-cloud.yml` passes the `{FID}` slug instead of a PR number and `runs context` discriminates on `{ARG}` shape (numeric → PR, else slug). The slug is untrusted at the same level as the PR-body marker — it arrives from a commit-message scope on `dev` and the cloud-side `ARG` guard permits `.` and `/` — so the `any` allowlist is asserted (exit 9) before `{FID}` reaches `docs/plans/{YYYYMM}/logs/{FID}/`, `.worktrees/{FID}`, or the `/bkit-debug {FID} {REF}` dispatch. `prNumber`, `prUrl` and `runId` are printed null rather than filled with a `(merged)` sentinel: the Step 1 comment drops its PR and run links in CI_DEV, and a sentinel would render a broken link. The open check (exit 7) and the CI-run lookup (exit 8) are on the CI path only. The CI-run lookup asks `gh run list` for the runs of the test workflow (`bkit.testing.ciWorkflow`) on the PR branch at the PR head commit, and takes the newest one for ship and the newest one that finished with `failure`, `timed_out` or `startup_failure` for debug, so debug is never handed a green run or a run of another workflow. A repo with no declared test workflow lists the runs of every workflow at that commit and applies the same failed-only rule for debug. Exit 8 means no such run exists, and its message names the workflow and the commit. A debug run whose waiting question has been answered resumes without one: `runId` is null and the command does not exit 8.
 - **Auto-route marker derivation is fence-local (build Step 16, debug Step 11, ship Step 10):** every site re-reads the issue's labels (`bkit issues fetch --outbox`, the tracker MCP on exit 80) and hands them as `{LABEL_FLAGS}` to the command that writes the commit — `bkit workflows close --label=` (build / debug close commit), `bkit runs dispatch --label=` (the gate's re-trigger commit), `bkit prs merge --label=` (ship's squash subject) — which appends ` bkit [auto route]` on an exact `bkit:auto` match. No site makes a `gh` call. Two other shapes do not work, so do not use them: `${LABELS:-}` (an MCP-derived template value that is never assigned as a shell variable, so it always expands empty), and a `mktemp` path published via `$GITHUB_ENV` (the runner applies `$GITHUB_ENV` only between Action steps, while every agent Bash tool call in a cloud dispatch runs inside the one `claude-code-action` step). The exact label match mirrors the kill switch in `bkit-cloud.yml`, the marker's only consumer, so `bkit:auto-paused` / `no-bkit:auto` cannot arm the route. No tracker (`none`) passes no labels and leaves the subject unchanged. The marker becomes permanent `dev` history; that is inherent to reading `head_commit.message` and is not cleaned up later. Any resulting cross-session `/bkit-debug` dispatch loop is capped by `MAX_DEV_DISPATCH_ATTEMPTS` (a workflow-level env in `bkit-cloud.yml`, held equal to `bkit counters max` by `counters.test.ts`).
 - **Host skill mirrors are in the `--scope=full` bookkeeping pathspec:** `npx skills remove` deletes `.claude/skills` / `.cursor/skills` / `.opencode/skills` alongside `.agents/skills/<name>`, so the close staging must be able to carry those deletions. `bkit ledgers commit` builds its pathspec via `git ls-files -z --cached --others --exclude-standard`, so an unmatched glob is empty output (never fatal) and `--cached` still emits a tracked-but-deleted mirror, so the deletion stages cleanly. A claude-only consumer with no `.cursor` / `.opencode` mirror sweeps zero for those globs rather than aborting. Without them the prune commit holds only `.agents/skills` + `skills-lock.json` and the mirror deletions leak into the working tree, where the next unrelated staging sweeps them into a foreign commit. A tracked `*.bkit-lock` that was deleted is staged as a deletion too, unless the run's shared-checkout record lists it, and an untracked or changed one never is. A tracked `*.bkit-lock` re-created between the deleted-file listing and the commit is committed with its live body, and the next ledger commit after the lock is released commits the deletion.
diff --git a/.bkit/core/engine/commands/workflow/fids.ts b/.bkit/core/engine/commands/workflow/fids.ts
index 27e0326e5..32ea2ea6d 100644
--- a/.bkit/core/engine/commands/workflow/fids.ts
+++ b/.bkit/core/engine/commands/workflow/fids.ts
@@ -742,6 +742,7 @@ export type ResolvedFid =
 /**
  * The run's FID, first hit wins: a FID the prompt names, the `feat/{FID}` branch, a FID
  * logged for the issue, a mint from the title (or prompt), a free suffix of the mint.
+ * `branch` is the branch the run works on; without it the checkout's branch counts.
  */
 export function resolveWorkflowFid(o: {
   cwd: string;
@@ -750,10 +751,11 @@ export function resolveWorkflowFid(o: {
   prompt: string;
   title: string;
   workflow: string;
+  branch?: string | null;
 }): ResolvedFid {
   const { cwd, tracker, issue, prompt, title, workflow } = o;
   const roots = fidRoots(cwd);
-  const branch = git(cwd, ["branch", "--show-current"]) || null;
+  const branch = o.branch ?? (git(cwd, ["branch", "--show-current"]) || null);
   const prefix = KEYED.has(tracker) ? `${issue.toLowerCase()}-` : `${issue}-`;
 
   let fids: string[] = [];
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 524888904..243885704 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -9524,3 +9524,248 @@ describe("bkit workflows start — which branch an answer or a ship prompt picks
     },
   );
 });
+
+describe("bkit workflows start — one rule for the branch words of a prompt", () => {
+  const BRANCH = `feat/${CSV_FID}`;
+  type Repo = ReturnType<typeof startRepo>;
+  const withBranches = (names: string[], o: Parameters<typeof startRepo>[0] = {}) => {
+    const t = startRepo(o);
+    for (const name of names) t.branch(name);
+    return t;
+  };
+  const writes = (t: Repo) =>
+    t.ghCalls().filter((c) => c.includes("--method POST") || c.includes("issue comment"));
+  const asksBranch = {
+    code: 0,
+    route: "ask",
+    askKind: "branch-select",
+    locks: [],
+    writes: [],
+    saved: undefined,
+  };
+  /** What a `ship` call did, down to the branch it kept for the session. */
+  const outcome = (t: Repo, dir: string, r: Awaited<ReturnType<typeof run>>) => {
+    const file = path.join(dir, "start-state.json");
+    const state = JSON.parse(fs.readFileSync(file, "utf-8")) as { branch?: string };
+    const { route, askKind } = r.json;
+    return {
+      code: r.code,
+      route,
+      askKind,
+      locks: t.locks(),
+      writes: writes(t),
+      saved: state.branch,
+    };
+  };
+  /** One `ship` start for `words` in a fresh repository holding `names`. */
+  const ship = async (words: string, names: string[]) => {
+    const t = withBranches(names);
+    const s = t.session("ship", `/bkit-ship ${words}`);
+    const r = await s.start("--post");
+    return { t, s, r };
+  };
+  type Cases = Array<[words: string, branch: string]>;
+  /** Where each case's `ship` went and which branch it shipped. */
+  const shipped = async (cases: Cases, names: string[]) => {
+    const got: object[] = [];
+    for (const [words] of cases) {
+      const { r } = await ship(words, names);
+      const { route, shipBranch } = r.json;
+      got.push({ words, route, shipBranch });
+    }
+    return got;
+  };
+  /** Each case ships its branch without a question. */
+  const without = (cases: Cases) =>
+    cases.map(([words, shipBranch]) => ({ words, route: "go", shipBranch }));
+  /** `101-export` is logged for #101, and the session's checkout is on its branch. */
+  const onExportBranch = () => {
+    const t = withBranches(["feat/101-export", "claude/a", "claude/b", "hotfix-login"], {
+      files: { ".bkit/issues.jsonl": jsonl([{ kind: "feature", key: "101-export" }]) },
+    });
+    git(t.cwd, "checkout", "-q", "feat/101-export");
+    return t;
+  };
+  /** An issue-less run under a feature id of its own, with nothing written to #101. */
+  const expectOwnFeature = (t: Repo, r: Awaited<ReturnType<typeof run>>, label: string) => {
+    expect(r.json, `${label}: ${r.err}`).toMatchObject({ route: "go", issueId: "" });
+    expect(r.json.fid, label).not.toBe("101-export");
+    expect(commentsOn(t, "101"), label).toEqual([]);
+    expect(writes(t), label).toEqual([]);
+  };
+
+  it("workflows start ships the picked branch outside the feature of the session's checkout", async () => {
+    const t = onExportBranch();
+    const s = t.session("ship", "/bkit-ship claude/a claude/b");
+    const ask = await s.start("--post");
+    expect(ask.json, ask.err).toMatchObject({ route: "ask", askKind: "branch-select" });
+    expect(ask.json.question).toContain("B) Use branch claude/b");
+
+    const go = await s.answer("B", "--post");
+
+    expectOwnFeature(t, go, "answer B");
+    expect(go.json).toMatchObject({ shipBranch: "claude/b" });
+  });
+
+  it("workflows start ships a branch the prompt names outside the feature of the session's checkout", async () => {
+    const named = onExportBranch();
+    const r = await named.session("ship", "/bkit-ship hotfix-login").start("--post");
+    expectOwnFeature(named, r, "ship hotfix-login");
+    expect(r.json).toMatchObject({ shipBranch: "hotfix-login" });
+
+    const debugging = onExportBranch();
+    const debug = await debugging.session("debug", "/bkit-debug branch=claude/b").start("--post");
+    expectOwnFeature(debugging, debug, "debug branch=claude/b");
+    expect(debug.json).toMatchObject({ namedBranch: "claude/b" });
+
+    const plain = onExportBranch();
+    const own = await plain.session("ship", "/bkit-ship").start();
+    expect(own.json, `no branch named: ${own.err}`).toMatchObject({
+      route: "go",
+      fid: "101-export",
+      issueId: "101",
+      shipBranch: "feat/101-export",
+    });
+  });
+
+  it("workflows start ships a wrapped or punctuated branch name with a slash", async () => {
+    const named = [
+      "`claude/fix-login`",
+      "claude/fix-login.",
+      "origin/claude/fix-login",
+      "(claude/fix-login),",
+      '**"claude/fix-login"**',
+    ];
+    const cases: Cases = named.map((word) => [`#101 ${word}`, "claude/fix-login"]);
+    expect(await shipped(cases, [BRANCH, "claude/fix-login"])).toEqual(without(cases));
+  });
+
+  it("workflows start ignores a merge target with a slash", async () => {
+    const targets = [
+      "to release/2.0",
+      "onto the `release/2.0` branch",
+      "into (release/2.0).",
+      "to origin/release/2.0",
+    ];
+    const cases: Cases = targets.map((words) => [`#101 ${words}`, BRANCH]);
+    expect(await shipped(cases, [BRANCH, "release/2.0"])).toEqual(without(cases));
+  });
+
+  it("workflows start asks about a branch word after switch, change or set", async () => {
+    const cases: Array<[words: string, offered: string[]]> = [
+      ["#101 switch to hotfix-login", ["hotfix-login", BRANCH]],
+      ["#101 set the branch to hotfix-login", ["hotfix-login", BRANCH]],
+      ["#101 change to hotfix-login", ["hotfix-login", BRANCH]],
+      ["switch to hotfix-login", ["hotfix-login"]],
+    ];
+    for (const [words, offered] of cases) {
+      const { t, s, r } = await ship(words, [BRANCH, "hotfix-login"]);
+      expect(outcome(t, s.dir, r), words).toEqual(asksBranch);
+      const options = offered.map((b, i) => `${"AB".charAt(i)}) Use branch ${b}`);
+      for (const option of options) expect(r.json.question, words).toContain(option);
+    }
+    const asked = await ship("#101 switch to hotfix-login", [BRANCH, "hotfix-login"]);
+    const go = await asked.s.answer("A");
+    expect(go.json, go.err).toMatchObject({ route: "go", shipBranch: "hotfix-login" });
+    // A name with a slash is clear in a sentence.
+    const clear: Cases = [["#101 switch to claude/fix-login", "claude/fix-login"]];
+    expect(await shipped(clear, [BRANCH, "claude/fix-login"])).toEqual(without(clear));
+  });
+
+  it("workflows start ships a branch word next to a merge target", async () => {
+    const words = [
+      "hotfix-login to dev",
+      "#101 hotfix-login to main",
+      "#101 hotfix-login into the dev branch",
+      "#101 hotfix-login onto `staging`.",
+      "#101 hotfix-login to release/2.0",
+    ];
+    const cases: Cases = words.map((w) => [w, "hotfix-login"]);
+    const names = ["main", BRANCH, "hotfix-login", "staging", "release/2.0"];
+    expect(await shipped(cases, names)).toEqual(without(cases));
+  });
+
+  it("workflows start ignores a merge target with a slash in its name", async () => {
+    const targets = [
+      "to release/1.0",
+      "into release/1.0",
+      "onto the release/1.0",
+      `${BRANCH} to release/1.0`,
+    ];
+    const cases: Cases = targets.map((words) => [`#101 ${words}`, BRANCH]);
+    expect(await shipped(cases, [BRANCH, "release/1.0"])).toEqual(without(cases));
+  });
+
+  it("workflows start asks when the prompt rules out a branch with a slash in its name", async () => {
+    const ruledOut = [
+      "not claude/fix-export",
+      "not `claude/fix-export`",
+      "not origin/claude/fix-export.",
+    ];
+    for (const words of ruledOut) {
+      const { t, s, r } = await ship(`#101 ${words}`, [BRANCH, "claude/fix-export"]);
+      expect(outcome(t, s.dir, r), words).toEqual(asksBranch);
+      expect(r.json.question, words).toContain("A) Use branch claude/fix-export");
+      expect(r.json.question, words).toContain(`B) Use branch ${BRANCH}`);
+
+      const go = await s.answer("B");
+      expect(go.json, `${words}: ${go.err}`).toMatchObject({ route: "go", shipBranch: BRANCH });
+    }
+    const alone = ["#101 claude/fix-export", "#101 branch=claude/fix-export"];
+    const cases: Cases = alone.map((words) => [words, "claude/fix-export"]);
+    expect(await shipped(cases, [BRANCH, "claude/fix-export"])).toEqual(without(cases));
+  });
+
+  it("workflows start ships a branch with a slash named in quotes or with end punctuation", async () => {
+    const named = [
+      "claude/fix-export.",
+      "`claude/fix-export`",
+      '"claude/fix-export"',
+      "[claude/fix-export]!",
+      "`branch=claude/fix-export`",
+    ];
+    const cases: Cases = named.map((word) => [`#101 ${word}`, "claude/fix-export"]);
+    expect(await shipped(cases, [BRANCH, "claude/fix-export"])).toEqual(without(cases));
+
+    const debugging = withBranches([BRANCH, "claude/fix-export"]);
+    const debug = await debugging.session("debug", "/bkit-debug #101 `claude/fix-export`").start();
+    expect(debug.json, debug.err).toMatchObject({ route: "go", namedBranch: null });
+  });
+
+  it("workflows start reads origin/ before a branch name as that branch", async () => {
+    const names = [BRANCH, "main", "claude/fix-export", "hotfix-login"];
+    const cases: Cases = [
+      ["#101 origin/hotfix-login", "hotfix-login"],
+      ["#101 `origin/claude/fix-export`.", "claude/fix-export"],
+    ];
+    expect(await shipped(cases, names)).toEqual(without(cases));
+
+    const remoteOnly = withBranches([BRANCH, "hotfix-login"]);
+    git(remoteOnly.cwd, "branch", "-q", "-D", "hotfix-login");
+    const r = await remoteOnly.session("ship", "/bkit-ship #101 origin/hotfix-login").start();
+    expect(r.json, r.err).toMatchObject({ route: "go", shipBranch: "hotfix-login" });
+
+    for (const shared of ["dev", "main"]) {
+      const { t, r: stopped } = await ship(`#101 origin/${shared}`, names);
+      expect(stopped.json, `origin/${shared}: ${stopped.err}`).toMatchObject({
+        route: "stop",
+        message: expect.stringContaining(`refusing to ship ${shared}`),
+      });
+      expect(t.locks(), `origin/${shared}`).toEqual([]);
+    }
+  });
+});
+
+describe("bkit workflows start — switch, change and set as nouns", () => {
+  it.each(["ship the change to dev", "merge this change to main", "ship the change set to dev"])(
+    "workflows start keeps the merge target in `#101 %s`",
+    async (words) => {
+      const branch = `feat/${CSV_FID}`;
+      const t = startRepo();
+      t.branch("main");
+      t.branch(branch);
+      const r = await t.session("ship", `/bkit-ship #101 ${words}`).start();
+      expect(r.json, r.err).toMatchObject({ route: "go", shipBranch: branch });
+    },
+  );
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 9e2867898..d7631ddf6 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -729,30 +729,68 @@ function withoutBareBranches(
     const left = issues(rest.filter((w) => w !== word));
     return named.some((id) => !left.includes(id));
   };
-  return words.filter((w) => !bare.has(unwrapped(w)) || loses(w)).join(" ");
+  return words.filter((w) => !bare.has(cleaned(w)) || loses(w)).join(" ");
 }
 
-/** What precedes a word that names the merge target. */
+/** A prompt word without the wrapping, end punctuation and `origin/` around a branch name. */
+const cleaned = (word: string) => unwrapped(word).replace(/^origin\//, "");
+
+/** What precedes a name that is the merge target. */
 const MERGE_TARGET = /\b(?:to|into|onto)(?:\s+the)?$/i;
 
+/**
+ * A `to` that follows the verb `switch`, `change` or `set` in one clause, so it names no merge
+ * target. After a determiner (`the change`, `this change set`) the word is a noun.
+ */
+const SWITCH_TO =
+  /(?<!\b(?:a|the|this|that|these|my|our|your)\s+(?:change\s+)?)\b(?:switch|change|set)\b(?:(?![.,;!?]\s|\b(?:to|into|onto)\b).)*\bto\b\S*(?:\s+\W*the\b\S*)?$/i;
+
 /** A prompt word that adds no meaning to a branch name: the command, `branch` or `key=value`. */
 const PLAIN_PROMPT_WORD = /^(?:[/$]?bkit-[a-z]+|branch|[\w-]+=.*)?$/i;
 
+/**
+ * The words of a ship prompt, read against the existing `branches`. `dev`, `main` and an
+ * existing name are a `target` after `to`, `into` or `onto`, else a `branch` to ship.
+ * `aside` marks a target and the words that lead to it.
+ */
+function promptWords(promptText: string, branches: string[]) {
+  const words = [...promptText.matchAll(/\S+/g)].map((m) => ({
+    raw: m[0],
+    at: m.index,
+    text: cleaned(m[0]),
+    branch: false,
+    target: false,
+    aside: false,
+    ruledOut: false,
+  }));
+  words.forEach((word, i) => {
+    if (!branches.includes(word.text) && !isSharedBranch(word.text)) return;
+    const before = words.slice(0, i);
+    word.target =
+      MERGE_TARGET.test(before.map((w) => w.text).join(" ")) &&
+      !SWITCH_TO.test(before.map((w) => w.raw).join(" "));
+    word.branch = !word.target && !words.some((w) => w.text === `branch=${word.text}`);
+    word.ruledOut = before.at(-1)?.text.toLowerCase() === "not";
+    if (!word.target) return;
+    const lead = before.at(-1)?.text.toLowerCase() === "the" ? 2 : 1;
+    for (const w of words.slice(i - lead, i + 1)) w.aside = true;
+  });
+  return words;
+}
+
 /**
  * The branches a ship prompt names, `dev` and `main` first because the setup refuses them.
- * A word without a `/` counts when it is an existing branch (`bare`) and not the merge target.
- * One that refers to an issue of the run (`issues`) counts only next to another branch.
- * `sure` is false when such a word stands in a sentence, where it can mean something else.
+ * A `branch` word that refers to an issue of the run (`issues`) counts only next to another.
+ * `sure` is false when a name is ruled out by `not`, or a name without a `/` stands in a
+ * sentence, where it can mean something else.
  */
 function shipPromptBranches(
   cwd: string,
   promptText: string,
-  bare: Set<string>,
+  prompt: ReturnType<typeof promptWords>,
   issues: string[],
   tracker: IssueTracker,
 ): { named: PromptBranches | { status: "ok"; branch: string }; sure: boolean } {
-  const matches = [...promptText.matchAll(/\S+/g)];
-  const raw = matches.map((m) => m[0]);
   const spans = explicitRefSpans(cwd, promptText, tracker === "none" ? "github" : tracker);
   /** The issue of the reference that holds the whole word, its surrounding punctuation aside. */
   const spanned = (word: string, at: number) => {
@@ -762,29 +800,32 @@ function shipPromptBranches(
       word.slice(0, Math.max(0, span.at - at)) + word.slice(Math.max(0, span.end - at));
     return unwrapped(outside) === "" ? span.value : null;
   };
-  const words = matches.map((m, i) => {
-    const w = m[0];
-    const text = unwrapped(w);
-    const branch =
-      (bare.has(text) || isSharedBranch(text)) &&
-      !raw.includes(`branch=${text}`) &&
-      !MERGE_TARGET.test(raw.slice(0, i).join(" "));
-    const ref = answeredIssue(cwd, text, tracker) ?? spanned(w, m.index);
-    return { raw: w, text, branch, ref, ofRun: ref !== null && issues.includes(ref) };
+  const words = prompt.map((w) => {
+    const ref = answeredIssue(cwd, w.text, tracker) ?? spanned(w.raw, w.at);
+    return { ...w, ref, ofRun: ref !== null && issues.includes(ref) };
   });
   const shared = words.find((w) => w.branch && isSharedBranch(w.text));
   if (shared !== undefined) return { named: { status: "ok", branch: shared.text }, sure: true };
   const read = (counts: (w: (typeof words)[number]) => boolean) =>
     parsePromptBranches(
       cwd,
-      words.map((w) => (w.branch && counts(w) ? `branch=${w.text}` : w.raw)).join(" "),
+      words
+        .flatMap((w) => {
+          if (w.text.startsWith("branch=")) return [w.text];
+          return w.branch && counts(w) ? [`branch=${w.text}`] : [];
+        })
+        .join(" "),
     );
   const others = read((w) => !w.ofRun);
+  const unclear = words.some((w) => w.branch && !w.ofRun && !w.text.includes("/"));
   return {
     named: others.status === "none" ? others : read(() => true),
     sure:
-      !words.some((w) => w.branch && !w.ofRun) ||
-      words.every((w) => w.branch || w.ref !== null || PLAIN_PROMPT_WORD.test(w.text)),
+      !words.some((w) => w.branch && w.ruledOut) &&
+      (!unclear ||
+        words.every(
+          (w) => w.branch || w.aside || w.ref !== null || PLAIN_PROMPT_WORD.test(w.text),
+        )),
   };
 }
 
@@ -948,14 +989,23 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       save();
     }
   }
-  // Only ship reads a word without a `/` as a branch.
+  // Only ship reads a prompt's words against the existing branches.
   const branches = workflow === "ship" ? branchNames(ctx.cwd) : [];
+  const words = workflow === "ship" ? promptWords(run.promptText, branches) : [];
   const bare = new Set(branches.filter((name) => !name.includes("/") && !isSharedBranch(name)));
-  // An answered branch also replaces those words in the text that names the feature.
+  // A merge target names neither the feature nor the issue.
+  const told = words.reduceRight(
+    (text, w) =>
+      w.target && answeredIssue(ctx.cwd, w.text, tracker) === null
+        ? text.slice(0, w.at) + text.slice(w.at + w.raw.length)
+        : text,
+    run.promptText,
+  );
+  // An answered branch also replaces the bare branch words in the text that names the feature.
   const promptText =
     state.branch === undefined || bare.size === 0
-      ? run.promptText
-      : withoutBareBranches(ctx.cwd, run.promptText, bare, tracker);
+      ? told
+      : withoutBareBranches(ctx.cwd, told, bare, tracker);
   const namingText = featureText(ctx.cwd, promptText, state.branch);
   /** Drops the branch answer, so that the corrected name replies to the same question. */
   const dropBranch = () => {
@@ -966,6 +1016,8 @@ async function startFromPrompt(run: StartRun): Promise<number> {
   };
 
   let issue = "";
+  /** What the checkout's branch gave, when nothing else names a feature. */
+  let checkout: "read" | "unnamed" | undefined;
   if (tracker === "none") {
     log("Tracker not wired — proceeding without issue ID.");
   } else {
@@ -998,11 +1050,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
           tracker,
         );
         if (recovered.ok) issue = recovered.parsed.issueId ?? "";
-        else if (named === null)
-          return ask(
-            "branch-rename",
-            `**Action needed — Branch name:** rename ${branch} to feat/{lowercase-slug}, or name an issue. Then say "continue".`,
-          );
+        if (named === null) checkout = recovered.ok ? "read" : "unnamed";
       }
     }
   }
@@ -1013,7 +1061,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     const issues = [issue, ...candidates].filter((id) => id !== "");
     const { named: parsed, sure } =
       workflow === "ship" && state.branch === undefined
-        ? shipPromptBranches(ctx.cwd, promptText, bare, issues, tracker)
+        ? shipPromptBranches(ctx.cwd, run.promptText, words, issues, tracker)
         : {
             named: parsePromptBranches(
               ctx.cwd,
@@ -1041,6 +1089,13 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     if (parsed.status === "ok") namedBranch = parsed.branch;
     out.namedBranch = namedBranch;
   }
+  // A named branch the checkout is not on takes the checkout's place for the issue and the FID.
+  if (checkout !== undefined && namedBranch !== null && namedBranch !== branch) issue = "";
+  else if (checkout === "unnamed")
+    return ask(
+      "branch-rename",
+      `**Action needed — Branch name:** rename ${branch} to feat/{lowercase-slug}, or name an issue. Then say "continue".`,
+    );
 
   let facts: SessionIssue | null = null;
   const reuse = state.issueFiles === undefined || state.issueFiles === issue;
@@ -1095,6 +1150,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       prompt: namingText,
       title: facts?.title ?? "",
       workflow,
+      branch: namedBranch,
     });
   if (found.kind === "several") {
     out.fids = found.fids;
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 8d4199d7c..1cca0085f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -406,3 +406,4 @@
 {"schema":3,"ts":1798835348684,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":122,"lastConfirmed":1798835348684}
 {"schema":3,"ts":1798836449412,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":123,"lastConfirmed":1798836449412}
 {"schema":3,"ts":1798837394513,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":124,"lastConfirmed":1798837394513}
+{"schema":3,"ts":1798844287948,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":125,"lastConfirmed":1798844287948}
diff --git a/.bkit/version b/.bkit/version
index 5868ed2db..4644f102f 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "914c04b4b995591fad604564ef16cf8b19dc4c838b125dd69cbfc162c7088e3a",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "30f2b6fdbe6ae07136c82905015a4b90f0beb97b21a40edd319ba44acec02e7b",
-    ".bkit/workflows.md": "688abc0f3d19d4392f9c89c3e7b60eb24a115eb609277ebb009986f3ecb70005",
+    ".bkit/workflows.md": "70459657383c33f650eb1953faf0f6a9af5865acd4558e5e4352825d6cecd2b1",
     ".bkit/README.md": "0a0a6295d9c2b224736f5f5a623865b98317fc99294c72dc5beb4614243b5d45",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index e2037bbb6..20f3c3eb7 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -159,7 +159,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved; the install is stopped after 5 minutes). The close posts its comment before this sync starts. It removes the worktree and `feat/{FID}`, releases the lock and starts the disk clean-up only after the sync, so a close stopped during the install can be run again. Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
 - **Close-transport audit rows:** `runtime-resolved` (capability table), `transport-fallback` (one gh → MCP transition), `close-transport` (which shape landed which SHA, plus the body-scan result). All three are additive and none is folded. `bkit workflows start` (`bkit runtime row` alone) and `bkit prs transport-row` write them, and `bkit runtime assert` and `bkit prs cross-check` read them back.
 - **`FID` slug assertions (`bkit-auto` Step 1, `bkit runs context`):** `bkit fids` holds the regexes (`runs context` checks a CI_DEV slug against the `any` allowlist and recovers a PR's FID with the same marker parsing as `bkit fids parse`, and a strict branch parsing); they are allowlists (canonical `^[0-9]+-[a-z0-9-]+$` for GitHub issue-prefixed slugs, `^[a-z]+-[0-9]+-[a-z0-9-]+$` for Linear-prefixed slugs, `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` for Jira-prefixed slugs, safe `^[a-z0-9][a-z0-9-]*$` for the no-tracker + branch-derive fallback, tracker-agnostic `^([0-9]+|[a-z][a-z0-9]*-[0-9]+)-[a-z0-9-]+$` for the CI_DEV slug arg, `--tracker=any`). They reject path traversal and shell metacharacters in the untrusted PR-body marker before `{FID}` reaches any filesystem path or downstream dispatch. `bkit fids parse` tries the marker first and falls back to the `feat/{FID}` branch only when the marker is missing or malformed, and the fallback resolves `{ISSUE_ID}` too — from the `{FID}` slug (github: leading numeric segment; linear / jira: first two dash-segments, uppercased), each behind its own allowlist — but keeps it only when `.bkit/issues.jsonl` holds a feature row keyed by that FID shape; otherwise it returns `issueId: null` and the run is issue-less with the suffix verbatim as `{FID}`. A branch suffix that is not a lowercase slug exits 3. `bkit runs context` (the `bkit-auto` dispatch) keeps the strict branch parsing, with no feature-row lookup: an FID that embeds an issue id gives that id, an issue-less slug gives none, and any other shape is rejected. Under the no-tracker variant `{ISSUE_ID}` stays empty by design and the comment is skipped. The branch-derive accepts `feat/**` only — the cloud router's `workflow_run` surface is `feat/**` plus `dev`, and no bkit phase mints any other branch prefix.
-- **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit workflows start`, which resolves the `FID` from it under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
+- **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit workflows start`, which resolves the `FID` from it under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. When a ship or debug prompt or answer names a branch and the checkout is on another one, the named branch counts instead of the checkout's, for the issue too. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
 - **`bkit-auto` CI_DEV mode (`bkit runs context`):** a post-merge `dev` CI failure has no open PR to read, so `bkit-cloud.yml` passes the `{FID}` slug instead of a PR number and `runs context` discriminates on `{ARG}` shape (numeric → PR, else slug). The slug is untrusted at the same level as the PR-body marker — it arrives from a commit-message scope on `dev` and the cloud-side `ARG` guard permits `.` and `/` — so the `any` allowlist is asserted (exit 9) before `{FID}` reaches `docs/plans/{YYYYMM}/logs/{FID}/`, `.worktrees/{FID}`, or the `/bkit-debug {FID} {REF}` dispatch. `prNumber`, `prUrl` and `runId` are printed null rather than filled with a `(merged)` sentinel: the Step 1 comment drops its PR and run links in CI_DEV, and a sentinel would render a broken link. The open check (exit 7) and the CI-run lookup (exit 8) are on the CI path only. The CI-run lookup asks `gh run list` for the runs of the test workflow (`bkit.testing.ciWorkflow`) on the PR branch at the PR head commit, and takes the newest one for ship and the newest one that finished with `failure`, `timed_out` or `startup_failure` for debug, so debug is never handed a green run or a run of another workflow. A repo with no declared test workflow lists the runs of every workflow at that commit and applies the same failed-only rule for debug. Exit 8 means no such run exists, and its message names the workflow and the commit. A debug run whose waiting question has been answered resumes without one: `runId` is null and the command does not exit 8.
 - **Auto-route marker derivation is fence-local (build Step 16, debug Step 11, ship Step 10):** every site re-reads the issue's labels (`bkit issues fetch --outbox`, the tracker MCP on exit 80) and hands them as `{LABEL_FLAGS}` to the command that writes the commit — `bkit workflows close --label=` (build / debug close commit), `bkit runs dispatch --label=` (the gate's re-trigger commit), `bkit prs merge --label=` (ship's squash subject) — which appends ` bkit [auto route]` on an exact `bkit:auto` match. No site makes a `gh` call. Two other shapes do not work, so do not use them: `${LABELS:-}` (an MCP-derived template value that is never assigned as a shell variable, so it always expands empty), and a `mktemp` path published via `$GITHUB_ENV` (the runner applies `$GITHUB_ENV` only between Action steps, while every agent Bash tool call in a cloud dispatch runs inside the one `claude-code-action` step). The exact label match mirrors the kill switch in `bkit-cloud.yml`, the marker's only consumer, so `bkit:auto-paused` / `no-bkit:auto` cannot arm the route. No tracker (`none`) passes no labels and leaves the subject unchanged. The marker becomes permanent `dev` history; that is inherent to reading `head_commit.message` and is not cleaned up later. Any resulting cross-session `/bkit-debug` dispatch loop is capped by `MAX_DEV_DISPATCH_ATTEMPTS` (a workflow-level env in `bkit-cloud.yml`, held equal to `bkit counters max` by `counters.test.ts`).
 - **Host skill mirrors are in the `--scope=full` bookkeeping pathspec:** `npx skills remove` deletes `.claude/skills` / `.cursor/skills` / `.opencode/skills` alongside `.agents/skills/<name>`, so the close staging must be able to carry those deletions. `bkit ledgers commit` builds its pathspec via `git ls-files -z --cached --others --exclude-standard`, so an unmatched glob is empty output (never fatal) and `--cached` still emits a tracked-but-deleted mirror, so the deletion stages cleanly. A claude-only consumer with no `.cursor` / `.opencode` mirror sweeps zero for those globs rather than aborting. Without them the prune commit holds only `.agents/skills` + `skills-lock.json` and the mirror deletions leak into the working tree, where the next unrelated staging sweeps them into a foreign commit. A tracked `*.bkit-lock` that was deleted is staged as a deletion too, unless the run's shared-checkout record lists it, and an untracked or changed one never is. A tracked `*.bkit-lock` re-created between the deleted-file listing and the commit is committed with its live body, and the next ledger commit after the lock is released commits the deletion.
diff --git a/DETAILS.md b/DETAILS.md
index 82c77045f..2c3ccd12d 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3222 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3224 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -364,7 +364,7 @@ flowchart LR
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
   n_bkit_core_engine_commands -->|705| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|634| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|635| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|262| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/fids.js b/dist/commands/workflow/fids.js
index 8aae65995..f57b99ef2 100644
--- a/dist/commands/workflow/fids.js
+++ b/dist/commands/workflow/fids.js
@@ -621,11 +621,12 @@ export function recoverBranchFid(cwd, branch, tracker) {
 /**
  * The run's FID, first hit wins: a FID the prompt names, the `feat/{FID}` branch, a FID
  * logged for the issue, a mint from the title (or prompt), a free suffix of the mint.
+ * `branch` is the branch the run works on; without it the checkout's branch counts.
  */
 export function resolveWorkflowFid(o) {
     const { cwd, tracker, issue, prompt, title, workflow } = o;
     const roots = fidRoots(cwd);
-    const branch = git(cwd, ["branch", "--show-current"]) || null;
+    const branch = o.branch ?? (git(cwd, ["branch", "--show-current"]) || null);
     const prefix = KEYED.has(tracker) ? `${issue.toLowerCase()}-` : `${issue}-`;
     let fids = [];
     let pick = null;
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index e15c1c893..586f9b3f8 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -415,21 +415,58 @@ function withoutBareBranches(cwd, promptText, bare, tracker) {
         const left = issues(rest.filter((w) => w !== word));
         return named.some((id) => !left.includes(id));
     };
-    return words.filter((w) => !bare.has(unwrapped(w)) || loses(w)).join(" ");
+    return words.filter((w) => !bare.has(cleaned(w)) || loses(w)).join(" ");
 }
-/** What precedes a word that names the merge target. */
+/** A prompt word without the wrapping, end punctuation and `origin/` around a branch name. */
+const cleaned = (word) => unwrapped(word).replace(/^origin\//, "");
+/** What precedes a name that is the merge target. */
 const MERGE_TARGET = /\b(?:to|into|onto)(?:\s+the)?$/i;
+/**
+ * A `to` that follows the verb `switch`, `change` or `set` in one clause, so it names no merge
+ * target. After a determiner (`the change`, `this change set`) the word is a noun.
+ */
+const SWITCH_TO = /(?<!\b(?:a|the|this|that|these|my|our|your)\s+(?:change\s+)?)\b(?:switch|change|set)\b(?:(?![.,;!?]\s|\b(?:to|into|onto)\b).)*\bto\b\S*(?:\s+\W*the\b\S*)?$/i;
 /** A prompt word that adds no meaning to a branch name: the command, `branch` or `key=value`. */
 const PLAIN_PROMPT_WORD = /^(?:[/$]?bkit-[a-z]+|branch|[\w-]+=.*)?$/i;
+/**
+ * The words of a ship prompt, read against the existing `branches`. `dev`, `main` and an
+ * existing name are a `target` after `to`, `into` or `onto`, else a `branch` to ship.
+ * `aside` marks a target and the words that lead to it.
+ */
+function promptWords(promptText, branches) {
+    const words = [...promptText.matchAll(/\S+/g)].map((m) => ({
+        raw: m[0],
+        at: m.index,
+        text: cleaned(m[0]),
+        branch: false,
+        target: false,
+        aside: false,
+        ruledOut: false,
+    }));
+    words.forEach((word, i) => {
+        if (!branches.includes(word.text) && !isSharedBranch(word.text))
+            return;
+        const before = words.slice(0, i);
+        word.target =
+            MERGE_TARGET.test(before.map((w) => w.text).join(" ")) &&
+                !SWITCH_TO.test(before.map((w) => w.raw).join(" "));
+        word.branch = !word.target && !words.some((w) => w.text === `branch=${word.text}`);
+        word.ruledOut = before.at(-1)?.text.toLowerCase() === "not";
+        if (!word.target)
+            return;
+        const lead = before.at(-1)?.text.toLowerCase() === "the" ? 2 : 1;
+        for (const w of words.slice(i - lead, i + 1))
+            w.aside = true;
+    });
+    return words;
+}
 /**
  * The branches a ship prompt names, `dev` and `main` first because the setup refuses them.
- * A word without a `/` counts when it is an existing branch (`bare`) and not the merge target.
- * One that refers to an issue of the run (`issues`) counts only next to another branch.
- * `sure` is false when such a word stands in a sentence, where it can mean something else.
+ * A `branch` word that refers to an issue of the run (`issues`) counts only next to another.
+ * `sure` is false when a name is ruled out by `not`, or a name without a `/` stands in a
+ * sentence, where it can mean something else.
  */
-function shipPromptBranches(cwd, promptText, bare, issues, tracker) {
-    const matches = [...promptText.matchAll(/\S+/g)];
-    const raw = matches.map((m) => m[0]);
+function shipPromptBranches(cwd, promptText, prompt, issues, tracker) {
     const spans = explicitRefSpans(cwd, promptText, tracker === "none" ? "github" : tracker);
     /** The issue of the reference that holds the whole word, its surrounding punctuation aside. */
     const spanned = (word, at) => {
@@ -439,24 +476,27 @@ function shipPromptBranches(cwd, promptText, bare, issues, tracker) {
         const outside = word.slice(0, Math.max(0, span.at - at)) + word.slice(Math.max(0, span.end - at));
         return unwrapped(outside) === "" ? span.value : null;
     };
-    const words = matches.map((m, i) => {
-        const w = m[0];
-        const text = unwrapped(w);
-        const branch = (bare.has(text) || isSharedBranch(text)) &&
-            !raw.includes(`branch=${text}`) &&
-            !MERGE_TARGET.test(raw.slice(0, i).join(" "));
-        const ref = answeredIssue(cwd, text, tracker) ?? spanned(w, m.index);
-        return { raw: w, text, branch, ref, ofRun: ref !== null && issues.includes(ref) };
+    const words = prompt.map((w) => {
+        const ref = answeredIssue(cwd, w.text, tracker) ?? spanned(w.raw, w.at);
+        return { ...w, ref, ofRun: ref !== null && issues.includes(ref) };
     });
     const shared = words.find((w) => w.branch && isSharedBranch(w.text));
     if (shared !== undefined)
         return { named: { status: "ok", branch: shared.text }, sure: true };
-    const read = (counts) => parsePromptBranches(cwd, words.map((w) => (w.branch && counts(w) ? `branch=${w.text}` : w.raw)).join(" "));
+    const read = (counts) => parsePromptBranches(cwd, words
+        .flatMap((w) => {
+        if (w.text.startsWith("branch="))
+            return [w.text];
+        return w.branch && counts(w) ? [`branch=${w.text}`] : [];
+    })
+        .join(" "));
     const others = read((w) => !w.ofRun);
+    const unclear = words.some((w) => w.branch && !w.ofRun && !w.text.includes("/"));
     return {
         named: others.status === "none" ? others : read(() => true),
-        sure: !words.some((w) => w.branch && !w.ofRun) ||
-            words.every((w) => w.branch || w.ref !== null || PLAIN_PROMPT_WORD.test(w.text)),
+        sure: !words.some((w) => w.branch && w.ruledOut) &&
+            (!unclear ||
+                words.every((w) => w.branch || w.aside || w.ref !== null || PLAIN_PROMPT_WORD.test(w.text))),
     };
 }
 /** The names of the local and `origin` branches. */
@@ -592,13 +632,18 @@ async function startFromPrompt(run) {
             save();
         }
     }
-    // Only ship reads a word without a `/` as a branch.
+    // Only ship reads a prompt's words against the existing branches.
     const branches = workflow === "ship" ? branchNames(ctx.cwd) : [];
+    const words = workflow === "ship" ? promptWords(run.promptText, branches) : [];
     const bare = new Set(branches.filter((name) => !name.includes("/") && !isSharedBranch(name)));
-    // An answered branch also replaces those words in the text that names the feature.
+    // A merge target names neither the feature nor the issue.
+    const told = words.reduceRight((text, w) => w.target && answeredIssue(ctx.cwd, w.text, tracker) === null
+        ? text.slice(0, w.at) + text.slice(w.at + w.raw.length)
+        : text, run.promptText);
+    // An answered branch also replaces the bare branch words in the text that names the feature.
     const promptText = state.branch === undefined || bare.size === 0
-        ? run.promptText
-        : withoutBareBranches(ctx.cwd, run.promptText, bare, tracker);
+        ? told
+        : withoutBareBranches(ctx.cwd, told, bare, tracker);
     const namingText = featureText(ctx.cwd, promptText, state.branch);
     /** Drops the branch answer, so that the corrected name replies to the same question. */
     const dropBranch = () => {
@@ -609,6 +654,8 @@ async function startFromPrompt(run) {
         save();
     };
     let issue = "";
+    /** What the checkout's branch gave, when nothing else names a feature. */
+    let checkout;
     if (tracker === "none") {
         log("Tracker not wired — proceeding without issue ID.");
     }
@@ -630,8 +677,8 @@ async function startFromPrompt(run) {
                 const recovered = recoverBranchFid(ctx.cwd, named === null ? branch : `feat/${named}`, tracker);
                 if (recovered.ok)
                     issue = recovered.parsed.issueId ?? "";
-                else if (named === null)
-                    return ask("branch-rename", `**Action needed — Branch name:** rename ${branch} to feat/{lowercase-slug}, or name an issue. Then say "continue".`);
+                if (named === null)
+                    checkout = recovered.ok ? "read" : "unnamed";
             }
         }
     }
@@ -640,7 +687,7 @@ async function startFromPrompt(run) {
         const { candidates } = parsePromptIssues(ctx.cwd, promptText, tracker);
         const issues = [issue, ...candidates].filter((id) => id !== "");
         const { named: parsed, sure } = workflow === "ship" && state.branch === undefined
-            ? shipPromptBranches(ctx.cwd, promptText, bare, issues, tracker)
+            ? shipPromptBranches(ctx.cwd, run.promptText, words, issues, tracker)
             : {
                 named: parsePromptBranches(ctx.cwd, state.branch === undefined ? promptText : `branch=${state.branch}`),
                 sure: true,
@@ -666,6 +713,11 @@ async function startFromPrompt(run) {
             namedBranch = parsed.branch;
         out.namedBranch = namedBranch;
     }
+    // A named branch the checkout is not on takes the checkout's place for the issue and the FID.
+    if (checkout !== undefined && namedBranch !== null && namedBranch !== branch)
+        issue = "";
+    else if (checkout === "unnamed")
+        return ask("branch-rename", `**Action needed — Branch name:** rename ${branch} to feat/{lowercase-slug}, or name an issue. Then say "continue".`);
     let facts = null;
     const reuse = state.issueFiles === undefined || state.issueFiles === issue;
     const unreadable = (err) => {
@@ -720,6 +772,7 @@ async function startFromPrompt(run) {
             prompt: namingText,
             title: facts?.title ?? "",
             workflow,
+            branch: namedBranch,
         });
     if (found.kind === "several") {
         out.fids = found.fids;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 4823162e7..6bae7aa9c 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3222 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3224 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -141,7 +141,7 @@ flowchart LR
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
   n_bkit_core_engine_commands -->|705| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|634| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|635| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|262| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
@@ -334,7 +334,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>93 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>180 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>182 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>99 symbols · 1 files"]
       end
     end
@@ -602,6 +602,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tasks -->|8| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_test_proof -->|8| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|8| n_bkit_core_engine_shared_branches
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_render_hosts
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_codex -->|8| n_bkit_core_engine_install_write
@@ -653,7 +654,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_shared_json
-  n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_shared_branches
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
   n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_install_write
@@ -1069,7 +1069,7 @@ flowchart LR
   linkStyle 227 stroke:#59636eb3,stroke-width:3px
   linkStyle 228 stroke:#59636eb3,stroke-width:3px
   linkStyle 229 stroke:#59636eb3,stroke-width:3px
-  linkStyle 230 stroke:#59636e80,stroke-width:2px
+  linkStyle 230 stroke:#59636eb3,stroke-width:3px
   linkStyle 231 stroke:#59636e80,stroke-width:2px
   linkStyle 232 stroke:#59636e80,stroke-width:2px
   linkStyle 233 stroke:#59636e80,stroke-width:2px
