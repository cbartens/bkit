diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index cb2e90812..341fffd7a 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -143,7 +143,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
    "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
    Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
+2. Write `/bkit-ship` with all its arguments verbatim, no surrounding brief or `/bkit-auto` command, to `{SESSION_DIR}/prompt.md` → open the run:
    ```bash
    "{BKIT}" workflows start --workflow=ship --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index 93b4532d3..efb9c66c7 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -142,7 +142,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
    "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
    Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
+2. Write `/bkit-ship` with all its arguments verbatim, no surrounding brief or `/bkit-auto` command, to `{SESSION_DIR}/prompt.md` → open the run:
    ```bash
    "{BKIT}" workflows start --workflow=ship --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index d0df3afbc..17c72f8dd 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1583,7 +1583,7 @@ Each workflow step posts a new comment through the step's `bkit` verb (`--post`;
 - **Base branch:** `dev`. PRs always target `dev`, never `main`.
 - **Feature branch:** `feat/{FID}` for design / plan / build / ship.
 - **Debug creates no branch:** it adopts `feat/{FID}` when that branch still exists, else the session's current branch in place. A per-run remediation branch strands the fix off the surface whose CI failed and multiplies branches across debug attempts.
-- **Branch eligibility** (`/bkit-ship` Step 1): ships `SHIP_BRANCH` (see Workflow Primitives § Branch eligibility); `dev` / `main` refused (the engine's exit 7 prints "refusing to ship ... releases stay manual"; `workflows start` releases the lock and returns `route` = `stop`); a branch not named for `{FID}` — or for `{ISSUE_ID}` when one exists — gets a warning, not a stop (`worktrees setup --issue=` prints it as `branchWarning` and on stderr). Exception: `workflows start` asks the branch question when the checkout's branch belongs to another issue (§ Branch eligibility). `/bkit-debug` deliberately does not gate this way. It accepts any branch but `main`, because the branch carrying the failure is the branch the fix belongs on.
+- **Branch eligibility** (`/bkit-ship` Step 1): ships `SHIP_BRANCH` (see Workflow Primitives § Branch eligibility); `dev` / `main` refused (the engine's exit 7 prints "refusing to ship ... releases stay manual"; `workflows start` releases the lock and returns `route` = `stop`); a branch not named for `{FID}` — or for `{ISSUE_ID}` when one exists — gets a warning, not a stop (`worktrees setup --issue=` prints it as `branchWarning` and on stderr). Exception: `workflows start` asks the branch question when the checkout's branch belongs to another issue with the same project key, and when the prompt does not name one branch to ship (§ Branch eligibility). `/bkit-debug` deliberately does not gate this way. It accepts any branch but `main`, because the branch carrying the failure is the branch the fix belongs on.
 - NEVER push to `main` (the release branch).
 
 ### GitHub calls used by the pipeline
@@ -1787,7 +1787,7 @@ Mechanical step work runs as `bkit <noun> <verb>` commands. Contract, `{BKIT}` i
 
 Step 1 of every phase resolves `FID` before taking the lock (the lock path is `logs/{FID}/.lock`, so it cannot come first), inside `bkit workflows start` (the resolution `bkit fids resolve --prompt-file --issue --title-file --workflow` also exposes). First hit wins:
 
-1. Session prompt names it — a `docs/plans/` path carrying it, a `feat/{FID}` branch, or a bare word with a `logs/{word}/` folder.
+1. Session prompt names it — a `docs/plans/` path carrying it, a `feat/{FID}` branch, a bare word with a `logs/{word}/` folder, or (in `workflows start` only) a bare word that starts with an issue id and whose `feat/{word}` branch exists here or on `origin`.
 2. Current branch is `feat/{FID}` → that `FID`. With `ISSUE_ID` known, only when the `FID` starts with it (lowercased).
 3. `ISSUE_ID` known → the feature already logged for that issue (`logs/{issue}-*/`, issue lowercased) in the working tree or on `dev`. Two features for one issue → exit 4 listing both; the prompt must name one.
 4. Mint: `{ISSUE_ID}-{slug}` (Linear / Jira key lowercased), slug = the first 3 words of the title (else the prompt, else the workflow name) after URLs, tags, `/commands`, stopwords and all-digit words are dropped, ASCII lower. `ISSUE_ID` empty (any tracker, or none wired) → `{branch-suffix}-{slug}`. It has no all-digit word, so no tracker parses it as an issue id.
@@ -1809,7 +1809,19 @@ One FID for all artifacts once set. A workflow never takes `FID` from the newest
 
 `/bkit-debug` Step 1: any branch but `main`. On `dev` the run works in place: own paths, own commits, no PR; Steps 9 and 10 push nothing; Step 11 pushes the run's commits and gates the dev CI run at the pushed sha before releasing the lock. Exit 10 (a file modified before the run changed during it) writes no row, commits nothing, stops and asks the human, never the Failure Path; the re-run writes each row once. The shared-checkout record is a start snapshot: a path clean at start and edited mid-run by a person is committed as the run's own, because the lock and the setup's refusal of a busy shared checkout stop parallel bkit runs, not people. A Stop removes the record while the run stays `IN_PROGRESS`; the run's commit ids survive in a parked copy in this clone's git dir and in its `run-commits` status row (§ `status.jsonl` — workflow state SoT). The resume's setup rebuilds the record from the parked copy first, then from the row in the checkout's log, then from the row on `origin/dev` as the fallback, so the closing push still pushes them.
 
-`/bkit-ship` Step 1 ships `SHIP_BRANCH` = the branch the prompt names, else `feat/{FID}` when it exists locally or on `origin`, else the session branch when it is not `dev` / `main`, else `feat/{FID}`. `dev` / `main` are refused: the setup refuses ("refusing to ship ... releases stay manual") → `workflows start` releases the lock and returns `route` = `stop`, with no Failure Path. A branch not named for `{FID}` (or `{ISSUE_ID}` when one exists) gets a warning, not a stop, because the prompt is the authority on what to ship. Exception: when the run has an issue, the prompt names no branch, `feat/{FID}` does not exist and the checkout is on a `feat/` branch whose name starts with the id of another issue, ship asks which branch to take and offers only the run's own `feat/{ISSUE_ID}-` branches. A name after `to`, `into` or `onto` in the prompt is the merge target and is not shipped; when `switch`, `change` or `set` stands before it, ship asks which branch to take, except for `dev` / `main`; and `branch={name}` names the branch to ship without a question. Later ship steps (CI dispatch and poll, merge gate, branch cleanup) use `SHIP_BRANCH`, never a hardcoded `feat/{FID}`; cleanup refuses to delete `dev` / `main`.
+`/bkit-ship` Step 1 ships `SHIP_BRANCH` = the branch the prompt names, else `feat/{FID}` when it exists locally or on `origin`, else the session branch when it is not `dev` / `main`, else `feat/{FID}`. `dev` / `main` are refused: the setup refuses ("refusing to ship ... releases stay manual") → `workflows start` releases the lock and returns `route` = `stop`, with no Failure Path. A branch not named for `{FID}` (or `{ISSUE_ID}` when one exists) gets a warning, not a stop, because the prompt is the authority on what to ship. Exception: when the run has an issue, the prompt names no branch, `feat/{FID}` does not exist and the checkout is on a `feat/` branch whose name starts with the id of another issue with the same project key, ship asks which branch to take and offers only the run's own `feat/{ISSUE_ID}-` branches.
+
+`workflows start` reads every word of a ship prompt, apart from `/bkit-ship` and `$bkit-ship`, as one of:
+
+- Part of an issue reference (§ FID generation). It names no branch unless another word names one.
+- `branch={name}` or `--branch={name}`: the branch to ship.
+- The name of a branch here or on `origin`. A branch that only `origin` has is fetched, and a failed fetch exits 3.
+- A feature id: a `docs/plans/` path, or `feat/{FID}` or `{FID}` with a `logs/{FID}/` folder or a `feat/{FID}` branch.
+- The bare number of the issue of a feature id that the prompt names, or its Linear or Jira key when no team or project is configured.
+
+Ship asks which branch to take when a word is none of these (a link into another repo included), when the prompt names more than one branch, or when it names more than one feature and fewer than two branches. The question names the unknown words and offers the branches that the prompt and the issue name. Exception: on a wired tracker, a bare number that is the prompt's only word gets the issue question instead, even when a branch or log folder has that name (**Bare number**). A `branch=` name that does not exist exits 3, or asks when `origin` cannot be read.
+
+Later ship steps (CI dispatch and poll, merge gate, branch cleanup) use `SHIP_BRANCH`, never a hardcoded `feat/{FID}`; cleanup refuses to delete `dev` / `main`.
 
 ### Best-effort runs (no issue, no plan)
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 73c52c7d4..569824eae 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -964,12 +964,23 @@ describe("Step 1 FID check", () => {
     },
   );
 
-  it.each(PHASES)(
+  const wholePrompt = "Write the session prompt verbatim to `{SESSION_DIR}/prompt.md`";
+  // Ship asks about any word it does not know, so it gets only its own command.
+  const shipCommand =
+    "Write `/bkit-ship` with all its arguments verbatim, no surrounding brief or `/bkit-auto` command, to `{SESSION_DIR}/prompt.md`";
+
+  it.each([
+    ["design", wholePrompt],
+    ["plan", wholePrompt],
+    ["build", wholePrompt],
+    ["debug", wholePrompt],
+    ["ship", shipCommand],
+  ] as const)(
     "%s writes the session prompt to a file and passes it to `workflows start`",
-    (name) => {
+    (name, sentence) => {
       const step1 = section(workflow(name), /Step 1 — Start Workflow/);
       expect(step1).toContain("`sessionDir` as `SESSION_DIR`");
-      expect(step1).toContain("Write the session prompt verbatim to `{SESSION_DIR}/prompt.md`");
+      expect(step1).toContain(sentence);
       expect(step1).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
       expect(step1).not.toContain("tr '[:upper:]' '[:lower:]'");
       // The parser reads the prompt's text with an answered branch in place of its branch names.
diff --git a/.bkit/core/engine/commands/workflow/fids.ts b/.bkit/core/engine/commands/workflow/fids.ts
index 32ea2ea6d..f921c2258 100644
--- a/.bkit/core/engine/commands/workflow/fids.ts
+++ b/.bkit/core/engine/commands/workflow/fids.ts
@@ -317,22 +317,12 @@ const ANY_URL = /\b[a-z][a-z0-9+.-]*:\/\/\S+/gi;
  * or a bare Linear / Jira key carrying the `scope.key` prefix; with no prefix configured a
  * bare key never counts and lands in `skipped` instead. A tracker URL or `owner/repo#N`
  * pointing elsewhere counts as neither, and a key or `#N` inside any URL is never bare.
+ * Each hit ends where its reference does; a link ends after its title or comment part.
  */
 export function issueRefs(
   text: string,
   tracker: IssueTracker,
   scope: IssueScope = {},
-): { explicit: Hit[]; bare: Hit[]; skipped: Hit[] } {
-  const { explicit, bare, skipped } = refMatches(text, tracker, scope);
-  const plain = (list: Match[]): Hit[] => list.map(({ value, at }) => ({ value, at }));
-  return { explicit: plain(explicit), bare: plain(bare), skipped: plain(skipped) };
-}
-
-/** What `issueRefs` reads, each hit with the end of its match. */
-function refMatches(
-  text: string,
-  tracker: IssueTracker,
-  scope: IssueScope,
 ): { explicit: Match[]; bare: Match[]; skipped: Match[] } {
   const id = (m: RegExpExecArray) => m[1]!;
   const upper = (m: RegExpExecArray) => {
@@ -348,7 +338,8 @@ function refMatches(
     // With no origin to compare against, a URL to any repo counts and `owner/repo#N` stays bare.
     const ours = scope.ownerRepo?.toLowerCase() ?? null;
     const isOurs = (m: RegExpExecArray) => m[1]!.toLowerCase() === ours;
-    urlForm = /https?:\/\/[^\s/]+\/([^\s/]+\/[^\s/]+)\/issues\/([0-9]+)(?![\w])/g;
+    urlForm =
+      /https?:\/\/[^\s/]+\/([^\s/]+\/[^\s/]+)\/issues\/([0-9]+)(?![\w])(?:[/#?][^\s,;|]*)?/g;
     const shortRef = /(?<![\w&#/])([\w.-]+\/[\w.-]+)#([0-9]+)(?![\w-])/g;
     const inShortRef = spans(text, shortRef);
     explicit = [
@@ -372,13 +363,12 @@ function refMatches(
     // bkit has no Linear workspace setting, so a Linear URL is matched on the team key alone.
     // With no team / project / site configured, that part of the URL is not compared.
     const site = tracker === "jira" && scope.site ? hostOf(scope.site) : null;
-    urlForm =
+    const scheme = "(?:[a-z][a-z0-9+.-]*:\\/\\/";
+    const link =
       tracker === "linear"
-        ? new RegExp(`()linear\\.app\\/[^\\s/]+\\/issue\\/(${k})`, "gi")
-        : new RegExp(
-            `(?:[a-z][a-z0-9+.-]*:\\/\\/)?([^\\s/]+)(?:\\/\\S*?)?\\/browse\\/(${k})`,
-            "gi",
-          );
+        ? `${scheme}[^\\s/]*)?()linear\\.app\\/[^\\s/]+\\/issue\\/(${k})`
+        : `${scheme})?([^\\s/]+)(?:\\/\\S*?)?\\/browse\\/(${k})`;
+    urlForm = new RegExp(`${link}(?:[/#?][^\\s,;|]*)?`, "gi");
     const ourUrl = (m: RegExpExecArray) => {
       const key = m[2]!.toUpperCase();
       if (prefix !== null && !key.startsWith(prefix)) return null;
@@ -439,8 +429,15 @@ function bareNumberHint(n: string, tracker: IssueTracker, key: string | null): s
   return `${n} reads as a bare number; write ${write}`;
 }
 
-/** The FID a prompt names explicitly: `feat/` and `docs/plans/` paths always, a bare word only when `logs/{word}/` exists. */
-export function namedFid(text: string, roots: string[]): string | null {
+/**
+ * The FID a prompt names explicitly: `feat/` and `docs/plans/` paths always, a bare word only
+ * when `logs/{word}/` exists or `hasFeat` finds its branch.
+ */
+export function namedFid(
+  text: string,
+  roots: string[],
+  hasFeat?: (word: string) => boolean,
+): string | null {
   const fid = (m: RegExpExecArray) => {
     const f = m[1]!.replace(/-+$/, "");
     return SLUG.test(f) ? f : null;
@@ -455,7 +452,7 @@ export function namedFid(text: string, roots: string[]): string | null {
       fid,
     ),
     ...hits(text, /(?<![\w/-])([a-z0-9][a-z0-9-]*[a-z0-9])(?![\w/-])/g, (m) =>
-      logged.has(m[1]!) ? m[1]! : null,
+      logged.has(m[1]!) || hasFeat?.(m[1]!) === true ? m[1]! : null,
     ),
   ].sort((a, b) => a.at - b.at);
   return found[0]?.value ?? null;
@@ -715,11 +712,6 @@ export function parsePromptIssues(cwd: string, text: string, tracker: IssueTrack
   return { refs, candidates: issueCandidates(refs), key: scope.key ?? null };
 }
 
-/** The tag, label and link references a session prompt makes, each with the text it spans. */
-export function explicitRefSpans(cwd: string, text: string, tracker: IssueTracker) {
-  return refMatches(text, tracker, issueScope(cwd, tracker)).explicit;
-}
-
 /** The FID and issue a `feat/{fid}` branch name carries, checked against the repo's feature rows. */
 export function recoverBranchFid(cwd: string, branch: string, tracker: IssueTracker) {
   const top = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 8df0c71ef..4ef07df1f 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -8552,6 +8552,44 @@ const commentsOn = (t: ReturnType<typeof startRepo>, n: string): string[] =>
 const CSV_FID = "101-export-csv-report";
 const outboxOf = (cwd: string, fid: string) => path.join(cwd, ".git", "bkit-outbox", fid);
 
+/** The branches a branch question offers, in its order. */
+const offeredBranches = (question: unknown) =>
+  [...String(question).matchAll(/Use branch (\S+)/g)].map((m) => m[1]);
+
+/** One `ship --post` call for `words` in a session of its own: what it asked and touched. */
+const askShip = async (t: ReturnType<typeof startRepo>, words: string) => {
+  const r = await t.session("ship", `/bkit-ship ${words}`).start("--post");
+  const { route, askKind, question } = r.json;
+  const writes = [...posts(t.ghCalls(), "labels"), ...posts(t.ghCalls(), "comments")];
+  const offered = offeredBranches(question);
+  return { code: r.code, route, askKind, offered, locks: t.locks(), writes };
+};
+
+/** What `askShip` returns when ship asks for the branch and offers `offered`. */
+const branchAsk = (offered: string[]) => ({
+  code: 0,
+  route: "ask",
+  askKind: "branch-select",
+  offered,
+  locks: [],
+  writes: [],
+});
+
+/** Pushes `branch` to `origin` from a second clone, so the checkout never learns of it. */
+const pushElsewhere = (t: ReturnType<typeof startRepo>, branch: string, file = "elsewhere.md") => {
+  const clone = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-start-clone-")));
+  dirs.push(clone);
+  git(clone, "clone", "-q", "-b", "dev", t.remote, ".");
+  git(clone, "checkout", "-q", "-b", branch);
+  write(clone, file, `${branch}\n`);
+  git(clone, "add", "-A");
+  git(clone, "commit", "-qm", "pushed from elsewhere");
+  git(clone, "push", "-q", "origin", branch);
+  expect(git(t.remote, "for-each-ref", `refs/heads/${branch}`), branch).not.toBe("");
+  const here = [`refs/heads/${branch}`, `refs/remotes/origin/${branch}`];
+  expect(git(t.cwd, "for-each-ref", ...here), branch).toBe("");
+};
+
 describe("bkit workflows start from the session prompt: design, plan and build", () => {
   it("workflows start routes design across go ask and stop with held values and start comment", async () => {
     const t = startRepo();
@@ -10336,9 +10374,7 @@ describe("bkit workflows start — branch words and ruled-out issue replies", ()
 
     const into = startRepo();
     into.branch(BRANCH);
-    const merged = await into.session("ship", "/bkit-ship #101 to dev").start();
-    expect(merged.code, merged.err).toBe(0);
-    expect(merged.json).toMatchObject({ route: "go", shipBranch: BRANCH });
+    expect(await askShip(into, "#101 to dev")).toEqual(branchAsk([BRANCH]));
 
     const debugging = startRepo();
     debugging.branch("main");
@@ -10486,22 +10522,6 @@ describe("bkit workflows start — branch words and ruled-out issue replies", ()
   });
 });
 
-describe("bkit workflows start — words that only name the merge target", () => {
-  const BRANCH = `feat/${CSV_FID}`;
-
-  it.each(["into main", "onto dev", "into the dev branch", "and merge to main."])(
-    "workflows start ships the feature branch for `%s`",
-    async (words) => {
-      const t = startRepo();
-      t.branch("main");
-      t.branch(BRANCH);
-      const r = await t.session("ship", `/bkit-ship #101 ${words}`).start();
-      expect(r.code, r.err).toBe(0);
-      expect(r.json).toMatchObject({ route: "go", shipBranch: BRANCH });
-    },
-  );
-});
-
 describe("bkit workflows start — key-named branches and the edges of an issue reply", () => {
   const savedIssue = (dir: string) =>
     (
@@ -10806,18 +10826,6 @@ describe("bkit workflows start — which branch an answer or a ship prompt picks
     },
   );
 
-  it.each([
-    "to staging",
-    "into staging",
-    "to the `staging` branch",
-    "and merge to production",
-    `${BRANCH} to staging`,
-  ])("workflows start ignores a merge target that is not dev or main: `%s`", async (words) => {
-    const t = withBranches([BRANCH, "staging", "production"]);
-    const r = await t.session("ship", `/bkit-ship #101 ${words}`).start();
-    expect(r.json, r.err).toMatchObject({ route: "go", shipBranch: BRANCH });
-  });
-
   it.each(["linear", "jira"] as const)(
     "workflows start ships the feature branch when the prompt names only the issue key on %s",
     async (tracker) => {
@@ -11098,8 +11106,11 @@ describe("bkit workflows start — one rule for the branch words of a prompt", (
       "into (release/2.0).",
       "to origin/release/2.0",
     ];
-    const cases: Cases = targets.map((words) => [`#101 ${words}`, BRANCH]);
-    expect(await shipped(cases, [BRANCH, "release/2.0"])).toEqual(without(cases));
+    const t = withBranches([BRANCH, "release/2.0"]);
+    for (const words of targets) {
+      const prompt = `#101 ${words}`;
+      expect(await askShip(t, prompt), prompt).toEqual(branchAsk(["release/2.0", BRANCH]));
+    }
   });
 
   it("workflows start asks about a branch word after switch, change or set", async () => {
@@ -11126,27 +11137,30 @@ describe("bkit workflows start — one rule for the branch words of a prompt", (
   });
 
   it("workflows start ships a branch word next to a merge target", async () => {
-    const words = [
-      "hotfix-login to dev",
-      "#101 hotfix-login to main",
-      "#101 hotfix-login into the dev branch",
-      "#101 hotfix-login onto `staging`.",
-      "#101 hotfix-login to release/2.0",
+    const prompts: Array<[prompt: string, offered: string[]]> = [
+      ["hotfix-login to dev", ["hotfix-login"]],
+      ["#101 hotfix-login to main", ["hotfix-login", BRANCH]],
+      ["#101 hotfix-login into the dev branch", ["hotfix-login", BRANCH]],
+      ["#101 hotfix-login onto `staging`.", ["hotfix-login", "staging", BRANCH]],
+      ["#101 hotfix-login to release/2.0", ["hotfix-login", "release/2.0", BRANCH]],
     ];
-    const cases: Cases = words.map((w) => [w, "hotfix-login"]);
-    const names = ["main", BRANCH, "hotfix-login", "staging", "release/2.0"];
-    expect(await shipped(cases, names)).toEqual(without(cases));
+    const t = withBranches(["main", BRANCH, "hotfix-login", "staging", "release/2.0"]);
+    for (const [prompt, offered] of prompts)
+      expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offered));
   });
 
   it("workflows start ignores a merge target with a slash in its name", async () => {
-    const targets = [
-      "to release/1.0",
-      "into release/1.0",
-      "onto the release/1.0",
-      `${BRANCH} to release/1.0`,
+    const targets: Array<[words: string, offered: string[]]> = [
+      ["to release/1.0", ["release/1.0", BRANCH]],
+      ["into release/1.0", ["release/1.0", BRANCH]],
+      ["onto the release/1.0", ["release/1.0", BRANCH]],
+      [`${BRANCH} to release/1.0`, [BRANCH, "release/1.0"]],
     ];
-    const cases: Cases = targets.map((words) => [`#101 ${words}`, BRANCH]);
-    expect(await shipped(cases, [BRANCH, "release/1.0"])).toEqual(without(cases));
+    const t = withBranches([BRANCH, "release/1.0"]);
+    for (const [words, offered] of targets) {
+      const prompt = `#101 ${words}`;
+      expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offered));
+    }
   });
 
   it("workflows start asks when the prompt rules out a branch with a slash in its name", async () => {
@@ -11209,20 +11223,6 @@ describe("bkit workflows start — one rule for the branch words of a prompt", (
   });
 });
 
-describe("bkit workflows start — switch, change and set as nouns", () => {
-  it.each(["ship the change to dev", "merge this change to main", "ship the change set to dev"])(
-    "workflows start keeps the merge target in `#101 %s`",
-    async (words) => {
-      const branch = `feat/${CSV_FID}`;
-      const t = startRepo();
-      t.branch("main");
-      t.branch(branch);
-      const r = await t.session("ship", `/bkit-ship #101 ${words}`).start();
-      expect(r.json, r.err).toMatchObject({ route: "go", shipBranch: branch });
-    },
-  );
-});
-
 describe("bkit workflows start — the words around a merge target", () => {
   const own = `feat/${CSV_FID}`;
   /** `ship` for `words` in a fresh repository holding #101's branch, `main` and `names`. */
@@ -11233,13 +11233,6 @@ describe("bkit workflows start — the words around a merge target", () => {
   };
 
   it.each([
-    ["claude/change-login to dev", "claude/change-login"],
-    ["#101 claude/change-login to dev", "claude/change-login"],
-    ["#101 claude/switch-db to main", "claude/switch-db"],
-    ["feat/102-set-password to dev", "feat/102-set-password"],
-    ["#101 branch=claude/change-login to dev", "claude/change-login"],
-    ["#101 claude/change-login to staging", "claude/change-login"],
-    ["#101 change-password to dev", "change-password"],
     ["#101 fix/login-(v2)", "fix/login-(v2)"],
     ["#101 branch=fix/login-(v2)", "fix/login-(v2)"],
     ["#101 claude/done!", "claude/done!"],
@@ -11248,22 +11241,6 @@ describe("bkit workflows start — the words around a merge target", () => {
     expect(r.json, r.err).toMatchObject({ route: "go", shipBranch });
   });
 
-  it.each([
-    "#101 https://x.io/change-log to dev",
-    "#101 ship the CSV change to dev",
-    "#101 merge the login change to main",
-    "#101 ship the full set to main",
-    "#101 ship the config switch to dev",
-    "#101 ship all change to dev",
-    "#101 set auto-merge and ship to dev",
-    "#101 set auto-merge\nand ship to dev",
-    "#101 the login change is approved and goes to dev",
-    "#101 ship the change-set to release/2.0",
-  ])("workflows start reads a merge target after `to` in `%s`", async (words) => {
-    const r = await ship(words, ["staging", "release/2.0"]);
-    expect(r.json, r.err).toMatchObject({ route: "go", shipBranch: own });
-  });
-
   it.each([
     ["#101 merge the last change to staging", "staging"],
     ["#101 ship the CSV change to release/2.0", "release/2.0"],
@@ -11444,7 +11421,7 @@ describe("bkit workflows start — a second issue read through MCP", () => {
 describe("bkit workflows start — the word branch before a merge target", () => {
   it("workflows start reads `branch` between `to` and a merge target", async () => {
     const own = `feat/${CSV_FID}`;
-    const ship = async (words: string): Promise<unknown> => {
+    const ship = async (words: string) => {
       const t = startRepo();
       for (const name of ["main", own, "claude/fix-login", "release/2.0"]) t.branch(name);
       return (await t.session("ship", `/bkit-ship ${words}`).start()).json;
@@ -11456,10 +11433,16 @@ describe("bkit workflows start — the word branch before a merge target", () =>
       await ship("#101 change the base to branch release/2.0"),
     ];
     expect(got).toMatchObject([
-      { route: "go", shipBranch: own },
-      { route: "go", shipBranch: own },
       { route: "ask", askKind: "branch-select" },
       { route: "ask", askKind: "branch-select" },
+      { route: "ask", askKind: "branch-select" },
+      { route: "ask", askKind: "branch-select" },
+    ]);
+    expect(got.map((json) => offeredBranches(json.question))).toEqual([
+      ["release/2.0", own],
+      ["release/2.0", own],
+      ["claude/fix-login", own],
+      ["release/2.0", own],
     ]);
   });
 });
@@ -11563,3 +11546,503 @@ describe("bkit workflows start — ship from the checkout of another issue", ()
     });
   });
 });
+
+describe("bkit workflows start — ship knows every word or asks", () => {
+  const own = `feat/${CSV_FID}`;
+  type Repo = ReturnType<typeof startRepo>;
+  const withBranches = (names: string[], o: Parameters<typeof startRepo>[0] = {}) => {
+    const t = startRepo(o);
+    for (const name of names) t.branch(name);
+    return t;
+  };
+  /** Prompts that ask, each with the branches its question offers. */
+  type Prompts = Array<[prompt: string, offered: string[]]>;
+
+  it("workflows start asks when a ship prompt names a merge target", async () => {
+    const t = withBranches(["main", own, "staging", "production"]);
+    const prompts: Prompts = [
+      ["#101 into main", [own]],
+      ["#101 onto dev", [own]],
+      ["#101 into the dev branch", [own]],
+      ["#101 and merge to main.", [own]],
+      ["#101 to staging", ["staging", own]],
+      ["#101 into staging", ["staging", own]],
+      ["#101 to the `staging` branch", ["staging", own]],
+      ["#101 and merge to production", ["production", own]],
+      [`#101 ${own} to staging`, [own, "staging"]],
+      ["#101 ship the change to dev", [own]],
+      ["#101 merge this change to main", [own]],
+      ["#101 ship the change set to dev", [own]],
+    ];
+    for (const [prompt, offered] of prompts)
+      expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offered));
+  });
+
+  it("workflows start asks when a merge target follows the branch to ship", async () => {
+    const t = withBranches([
+      "main",
+      own,
+      "claude/change-login",
+      "claude/switch-db",
+      "feat/102-set-password",
+      "change-password",
+      "staging",
+    ]);
+    const prompts: Prompts = [
+      ["claude/change-login to dev", ["claude/change-login"]],
+      ["#101 claude/change-login to dev", ["claude/change-login", own]],
+      ["#101 claude/switch-db to main", ["claude/switch-db", own]],
+      ["feat/102-set-password to dev", ["feat/102-set-password"]],
+      ["#101 branch=claude/change-login to dev", ["claude/change-login", own]],
+      ["#101 claude/change-login to staging", ["claude/change-login", "staging", own]],
+      ["#101 change-password to dev", ["change-password", own]],
+    ];
+    for (const [prompt, offered] of prompts)
+      expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offered));
+  });
+
+  it("workflows start asks about a merge target at the end of a sentence", async () => {
+    const t = withBranches(["main", own, "staging", "release/2.0"]);
+    const prompts: Prompts = [
+      ["#101 https://x.io/change-log to dev", [own]],
+      ["#101 ship the CSV change to dev", [own]],
+      ["#101 merge the login change to main", [own]],
+      ["#101 ship the full set to main", [own]],
+      ["#101 ship the config switch to dev", [own]],
+      ["#101 ship all change to dev", [own]],
+      ["#101 set auto-merge and ship to dev", [own]],
+      ["#101 set auto-merge\nand ship to dev", [own]],
+      ["#101 the login change is approved and goes to dev", [own]],
+      ["#101 ship the change-set to release/2.0", ["release/2.0", own]],
+    ];
+    for (const [prompt, offered] of prompts)
+      expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offered));
+  });
+
+  it("workflows start asks about a word that ship does not know", async () => {
+    const t = withBranches([own, "claude/fix-export", "claude/fix-login"]);
+    const prompts: Prompts = [
+      ["#101 claude/fix-logn", [own]],
+      ["#101 branch:claude/fix-export", [own]],
+      ["#101 https://github.com/o/r/tree/claude/fix-export", [own]],
+      ["#101 please", [own]],
+      ["#101 publish=true", [own]],
+      ["#101 102", [own]],
+      [
+        "#101 claude/fix-export and claude/fix-login",
+        ["claude/fix-export", "claude/fix-login", own],
+      ],
+    ];
+    for (const [prompt, offered] of prompts)
+      expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offered));
+  });
+
+  /** Starts each prompt in a session of its own in `t` and says where it went. */
+  const startEach = async (t: Repo, prompts: string[]) => {
+    const got: object[] = [];
+    for (const prompt of prompts) {
+      const r = await t.session("ship", prompt).start();
+      const { route, shipBranch } = r.json;
+      got.push({ prompt, route, shipBranch });
+      // The next prompt starts its own run of the same feature.
+      for (const lock of t.locks()) fs.rmSync(lock);
+    }
+    return got;
+  };
+  /** What `startEach` returns when every prompt ships `shipBranch` without a question. */
+  const allShip = (shipBranch: string, prompts: string[]) =>
+    prompts.map((prompt) => ({ prompt, route: "go", shipBranch }));
+
+  it("workflows start ships without a question when it knows every word of the prompt", async () => {
+    const named = [
+      "/bkit-ship #101 --branch=claude/fix-export",
+      "/bkit-ship #101 Branch=claude/fix-export",
+      "/bkit-ship #101 BRANCH=claude/fix-export",
+      "$bkit-ship #101 claude/fix-export",
+    ];
+    const t = withBranches([own, "claude/fix-export"]);
+    expect(await startEach(t, named)).toEqual(allShip("claude/fix-export", named));
+
+    const plan = `docs/plans/202607/${CSV_FID}-plan.md`;
+    const feature = withBranches([own], { files: { [plan]: "# Plan\n" } });
+    const slug = feature.remote.split(path.sep).slice(-2).join("/");
+    const referred = [`/bkit-ship ${plan}`, `/bkit-ship https://github.com/${slug}/issues/101`];
+    expect(await startEach(feature, referred)).toEqual(allShip(own, referred));
+  });
+
+  it("workflows start ships without a question for the forms that bkit itself sends", async () => {
+    const sent = [
+      "/bkit-ship #101",
+      `/bkit-ship 101 ${own}`,
+      `/bkit-ship ${CSV_FID} #101`,
+      `/bkit-ship ${own}`,
+      "/bkit-ship issue #101",
+    ];
+    const t = withBranches([own]);
+    expect(await startEach(t, sent)).toEqual(allShip(own, sent));
+  });
+});
+
+describe("bkit workflows start — a branch this checkout never fetched", () => {
+  const own = `feat/${CSV_FID}`;
+  const withBranches = (names: string[]) => {
+    const t = startRepo();
+    for (const name of names) t.branch(name);
+    return t;
+  };
+
+  it("workflows start ships a branch of origin that this checkout never fetched", async () => {
+    const cases: Array<[words: string, branch: string]> = [
+      ["#101 claude/fix-login", "claude/fix-login"],
+      ["#101 hotfix-login", "hotfix-login"],
+      ["#101 branch=claude/fix-login", "claude/fix-login"],
+    ];
+    for (const [words, branch] of cases) {
+      const t = withBranches([own]);
+      pushElsewhere(t, branch);
+      const trace = path.join(t.cwd, ".git", "bkit-trace.log");
+      vi.stubEnv("GIT_TRACE", trace);
+      const r = await t.session("ship", `/bkit-ship ${words}`).start();
+      // The worktree setup asks for one branch with `--exit-code`; the lookup does not.
+      const lookups = fs
+        .readFileSync(trace, "utf-8")
+        .split("\n")
+        .filter((line) => /built-in: git ls-remote (?!.*--exit-code).*--heads/.test(line));
+      const { route, shipBranch } = r.json;
+      expect({ route, shipBranch, lookups: lookups.length }, `${words}: ${r.err}`).toEqual({
+        route: "go",
+        shipBranch: branch,
+        lookups: 1,
+      });
+    }
+  });
+
+  it("workflows start refuses dev, main and a missing branch after --branch=", async () => {
+    const t = withBranches(["main", own]);
+    for (const shared of ["main", "dev"]) {
+      const r = await t.session("ship", `/bkit-ship #101 --branch=${shared}`).start();
+      expect(r.json, `${shared}: ${r.err}`).toMatchObject({
+        route: "stop",
+        message: expect.stringContaining(`refusing to ship ${shared}`),
+      });
+      expect(t.locks(), shared).toEqual([]);
+    }
+
+    const missing = await t.session("ship", "/bkit-ship #101 --branch=nope/none").start();
+
+    expect(missing.code, missing.err).toBe(3);
+    expect(missing.json.reason).toContain("nope/none");
+    expect(t.locks()).toEqual([]);
+  });
+
+  it("workflows start takes an answer that names a branch only origin has", async () => {
+    const t = withBranches(["feat/101-one", "feat/101-two"]);
+    const s = t.session("ship", "/bkit-ship #101 feat/101-one feat/101-two");
+    expect((await s.start()).json).toMatchObject({ askKind: "branch-select" });
+    pushElsewhere(t, "claude/fix-login");
+
+    const go = await s.answer("claude/fix-login");
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({ route: "go", shipBranch: "claude/fix-login" });
+  });
+
+  it("workflows start offers the branches of the issue that only origin has", async () => {
+    const t = withBranches([own]);
+    git(t.cwd, "checkout", "-q", own);
+    pushElsewhere(t, "feat/102-import");
+    const s = t.session("ship", "/bkit-ship #102");
+
+    const ask = await s.start();
+
+    expect(ask.json, ask.err).toMatchObject({ route: "ask", askKind: "branch-select" });
+    expect(offeredBranches(ask.json.question)).toEqual(["feat/102-import"]);
+    const go = await s.answer("A");
+    expect(go.json, go.err).toMatchObject({ route: "go", shipBranch: "feat/102-import" });
+  });
+
+  it("workflows start asks when origin cannot be read", async () => {
+    const t = withBranches([own]);
+    pushElsewhere(t, "claude/fix-login");
+    git(t.cwd, "remote", "set-url", "origin", path.join(t.remote, "missing"));
+
+    for (const words of ["#101 claude/fix-login", "#101 branch=claude/fix-login"])
+      expect(await askShip(t, words), words).toEqual(branchAsk([own]));
+  });
+});
+
+describe("bkit workflows start — a bare feature id and the checkout of another issue", () => {
+  const own = `feat/${CSV_FID}`;
+
+  it("workflows start works on the feature a bare feature id names when only its branch exists", async () => {
+    type Repo = ReturnType<typeof startRepo>;
+    const other = "feat/102-import";
+    const held: Array<[where: string, hold: (t: Repo) => void]> = [
+      ["local branch", (t) => git(t.cwd, "fetch", "-q", "origin", `${other}:${other}`)],
+      ["only on origin", () => undefined],
+    ];
+    const results: object[] = [];
+    for (const workflow of ["ship", "debug"]) {
+      for (const [where, hold] of held) {
+        const t = startRepo();
+        t.branch(own);
+        pushElsewhere(t, other, "docs/plans/202607/logs/102-import/note.md");
+        hold(t);
+        git(t.cwd, "checkout", "-q", own);
+        const r = await t.session(workflow, `/bkit-${workflow} 102-import`).start();
+        const { route, fid, issueId } = r.json;
+        results.push({ workflow, where, route, fid, issueId });
+      }
+    }
+    expect(results).toEqual(
+      ["ship", "debug"].flatMap((workflow) =>
+        held.map(([where]) => ({
+          workflow,
+          where,
+          route: "go",
+          fid: "102-import",
+          issueId: "102",
+        })),
+      ),
+    );
+  });
+
+  it("workflows start says that the branch of the checkout cannot be chosen for another issue", async () => {
+    const t = startRepo();
+    t.branch(own);
+    t.branch("feat/102-import");
+    git(t.cwd, "checkout", "-q", own);
+
+    const r = await t.session("ship", "/bkit-ship #102").start();
+
+    expect(r.json, r.err).toMatchObject({ route: "ask", askKind: "branch-select" });
+    expect(offeredBranches(r.json.question)).toEqual(["feat/102-import"]);
+    expect(r.json.question).toContain(own);
+    expect(r.json.question).toContain("cannot be chosen");
+  });
+});
+
+describe("bkit workflows start — the order of the words and where a branch is", () => {
+  it("workflows start counts a feat/ branch that only origin has as a branch, in any order", async () => {
+    const t = startRepo();
+    const names = ["feat/102-import", "claude/x"];
+    for (const name of names) pushElsewhere(t, name);
+    const prompts: Array<[prompt: string, offered: string[]]> = [
+      ["feat/102-import claude/x", names],
+      ["claude/x feat/102-import", ["claude/x", "feat/102-import"]],
+      ["#102 feat/102-import claude/x", names],
+      ["feat/102-import please", ["feat/102-import"]],
+      ["#101 feat/102-import please", ["feat/102-import"]],
+    ];
+    for (const [prompt, offered] of prompts) {
+      // Each prompt meets a checkout that has fetched neither branch.
+      for (const name of names) git(t.cwd, "update-ref", "-d", `refs/remotes/origin/${name}`);
+      expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offered));
+    }
+  });
+
+  it.each([
+    ["only origin has", [] as string[]],
+    ["is fetched", ["+refs/heads/feat/102-import:refs/remotes/origin/feat/102-import"]],
+  ])(
+    "workflows start ships a feat/ branch named alone that %s, without a question",
+    async (_, fetched) => {
+      const t = startRepo();
+      pushElsewhere(t, "feat/102-import");
+      git(t.cwd, "fetch", "-q", "origin", "dev", ...fetched);
+
+      const go = await t.session("ship", "/bkit-ship feat/102-import").start();
+
+      expect(go.json, go.err).toMatchObject({
+        route: "go",
+        fid: "102-import",
+        issueId: "",
+        shipBranch: "feat/102-import",
+      });
+    },
+  );
+
+  it("workflows start counts a branch that an issue reference spells when only origin has it", async () => {
+    const t = startRepo({ tracker: "linear" });
+    for (const name of ["ENG-101", "claude/x"]) pushElsewhere(t, name);
+
+    expect(await askShip(t, "ENG-101 claude/x")).toEqual(branchAsk(["ENG-101", "claude/x"]));
+  });
+
+  it("workflows start offers the branch of a feature id that the prompt names", async () => {
+    const t = startRepo();
+    t.branch("feat/csv-import");
+
+    expect(await askShip(t, "csv-import please")).toEqual(branchAsk(["feat/csv-import"]));
+  });
+});
+
+describe("bkit workflows start — an issue key with no configured team or project", () => {
+  /** A repo on `tracker` without a team or a project, with the feature `{key}-export` logged. */
+  const keyed = (tracker: "linear" | "jira") => {
+    const bkit = {
+      tracker: { default: tracker },
+      workflows: { worktrees: { install: false, minFreeGb: 0, copy: [] } },
+    };
+    const t = startRepo({
+      tracker,
+      files: {
+        "package.json": JSON.stringify({ bkit }),
+        "docs/plans/202607/logs/eng-101-export/note.md": "one\n",
+      },
+    });
+    t.branch("feat/eng-101-export");
+    return t;
+  };
+
+  it.each([
+    ["linear", "eng-101-export ENG-101"],
+    ["linear", "feat/eng-101-export ENG-101"],
+    ["jira", "eng-101-export ENG-101"],
+    ["jira", "feat/eng-101-export ENG-101"],
+  ] as const)(
+    "workflows start on %s knows the key of the feature in `%s`",
+    async (tracker, words) => {
+      const go = await keyed(tracker).session("ship", `/bkit-ship ${words}`).start();
+
+      expect(go.json, go.err).toMatchObject({
+        route: "go",
+        fid: "eng-101-export",
+        shipBranch: "feat/eng-101-export",
+      });
+    },
+  );
+
+  it.each(["linear", "jira"] as const)(
+    "workflows start on %s asks about a key that belongs to no named feature",
+    async (tracker) => {
+      const t = keyed(tracker);
+      const prompts: Array<[prompt: string, offered: string[]]> = [
+        ["eng-101-export ENG-999", ["feat/eng-101-export"]],
+        ["feat/eng-101-export ENG-999", ["feat/eng-101-export"]],
+        ["ENG-101", []],
+      ];
+      for (const [prompt, offered] of prompts)
+        expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offered));
+    },
+  );
+});
+
+describe("bkit workflows start — a lone bare number in a ship prompt", () => {
+  const own = `feat/${CSV_FID}`;
+  const withBranches = (names: string[]) => {
+    const t = startRepo();
+    for (const name of names) t.branch(name);
+    return t;
+  };
+
+  it("workflows start asks ship for the issue when a bare number is all that the prompt names", async () => {
+    const other = "feat/102-import";
+    const t = withBranches([own, other]);
+    const results: object[] = [];
+    for (const checkout of ["dev", other]) {
+      git(t.cwd, "checkout", "-q", checkout);
+      const r = await t.session("ship", "/bkit-ship 101").start("--post");
+      const { route, askKind, question } = r.json;
+      const writes = t.ghCalls().filter((c) => /--method (POST|PATCH|PUT|DELETE)/.test(c));
+      results.push({ checkout, code: r.code, route, askKind, question, locks: t.locks(), writes });
+    }
+
+    const asked = {
+      code: 0,
+      route: "ask",
+      askKind: "issue-reference",
+      question:
+        '**Action needed — Issue reference:** name the issue as #N, its key or its URL. Then say "continue".',
+      locks: [],
+      writes: [],
+    };
+    expect(results).toEqual([
+      { checkout: "dev", ...asked },
+      { checkout: other, ...asked },
+    ]);
+  });
+
+  it("workflows start ships the issue that answers a lone bare number", async () => {
+    // A bare reply names an issue on GitHub for `plan`, so it does for ship too.
+    const cases: Array<[workflow: string, reply: string]> = [
+      ["ship", "#101"],
+      ["ship", "101"],
+      ["plan", "101"],
+    ];
+    const results: object[] = [];
+    for (const [workflow, reply] of cases) {
+      const t = withBranches([own]);
+      const s = t.session(workflow, `/bkit-${workflow} 101`);
+      const { askKind } = (await s.start()).json;
+      const r = await s.answer(reply);
+      const { route, issueId, fid, shipBranch } = r.json;
+      results.push({ workflow, reply, askKind, code: r.code, route, issueId, fid, shipBranch });
+    }
+
+    const go = {
+      askKind: "issue-reference",
+      code: 0,
+      route: "go",
+      issueId: "101",
+      fid: CSV_FID,
+    };
+    expect(results).toEqual([
+      { workflow: "ship", reply: "#101", ...go, shipBranch: own },
+      { workflow: "ship", reply: "101", ...go, shipBranch: own },
+      { workflow: "plan", reply: "101", ...go, shipBranch: null },
+    ]);
+  });
+
+  it.each<[words: string, offered: string[]]>([
+    ["101 and 102", []],
+    ["101 into dev", []],
+    ["feat/x 101", ["feat/x"]],
+  ])(
+    "workflows start keeps the branch question for a bare number beside another word: `%s`",
+    async (words, offered) => {
+      const t = withBranches([own, "feat/x"]);
+
+      expect(await askShip(t, words)).toEqual(branchAsk(offered));
+    },
+  );
+
+  type Repo = ReturnType<typeof startRepo>;
+  it.each<[name: string, setup: (t: Repo) => unknown]>([
+    ["a branch `101`", (t) => t.branch("101")],
+    ["a branch `101` that only origin has", (t) => pushElsewhere(t, "101")],
+    ["a branch `feat/101`", (t) => t.branch("feat/101")],
+    ["a branch `feat/101` that only origin has", (t) => pushElsewhere(t, "feat/101")],
+    [
+      "the checkout of `feat/101`",
+      (t) => {
+        t.branch("feat/101");
+        git(t.cwd, "checkout", "-q", "feat/101");
+      },
+    ],
+    ["a log folder `101`", (t) => write(t.cwd, "docs/plans/202612/logs/101/status.jsonl", "")],
+  ])(
+    "workflows start asks ship for the issue and ships it from the answer `#101`: %s",
+    async (_name, setup) => {
+      const t = withBranches([own]);
+      setup(t);
+      const s = t.session("ship", "/bkit-ship 101");
+      const asked = await s.start();
+      const go = await s.answer("#101");
+
+      expect([
+        { code: asked.code, askKind: asked.json.askKind },
+        {
+          code: go.code,
+          route: go.json.route,
+          issueId: go.json.issueId,
+          fid: go.json.fid,
+          shipBranch: go.json.shipBranch,
+        },
+      ]).toEqual([
+        { code: 0, askKind: "issue-reference" },
+        { code: 0, route: "go", issueId: "101", fid: CSV_FID, shipBranch: own },
+      ]);
+    },
+  );
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 2918ce4e6..65812cbe3 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -117,7 +117,6 @@ import {
   inRepoFile,
   maybePruneDisk,
   parsePromptBranches,
-  type PromptBranches,
   pushBranch,
   readAnchor,
   restoreBranchRows,
@@ -160,7 +159,6 @@ import {
   writeParkedCommits,
 } from "./ledgers.js";
 import {
-  explicitRefSpans,
   fidProblem,
   issueIdOf,
   logged,
@@ -261,7 +259,7 @@ import {
 } from "./counters.js";
 import {
   addAllButCopied,
-  branchExists,
+  branchLookup,
   EXIT_REBASE_CONFLICT,
   EXIT_REFUSED as EXIT_SETUP_REFUSED,
   removeWorktree,
@@ -647,15 +645,11 @@ const BRANCH_OPTION_TEXT =
  * The branch a reply is: one name alone, as `branch=X` or after `use` or `use branch`. A name
  * that does not exist counts when it is the whole reply or has a `/`. Null for any other reply.
  */
-function answeredBranch(cwd: string, reply: string): string | null {
+function answeredBranch(reply: string, exists: (name: string) => boolean): string | null {
   const said = unwrapped(withoutContinue(reply).replace(BRANCH_OPTION_TEXT, "$1"));
   const named = unwrapped(said.replace(/^(?:use\s+(?:branch\s+)?)?(?:branch=)?/i, ""));
   if (named === "" || named === ANOTHER_BRANCH || /\s/.test(named)) return null;
-  const counts =
-    named.includes("/") ||
-    !/\s/.test(reply.trim()) ||
-    parsePromptBranches(cwd, `branch=${named}`).status === "ok";
-  return counts ? named : null;
+  return named.includes("/") || !/\s/.test(reply.trim()) || exists(named) ? named : null;
 }
 
 /** An issue option's line without its letter: `Use #N — the run works on #N`. */
@@ -683,6 +677,7 @@ function readAnswer(
   reply: string,
   asked: StartQuestion,
   tracker: IssueTracker,
+  exists: (name: string) => boolean,
 ): { stop?: true; branch?: string; issue?: string } {
   // No branch name or issue reference holds `**`, so it is only Markdown bold.
   const plain = reply.replaceAll("**", "");
@@ -693,7 +688,7 @@ function readAnswer(
   if (picked === "stop" || ANSWER_STOP.test(plain)) return { stop: true };
   const ofBranch = asked.kind === "branch-select";
   const read = (text: string) =>
-    ofBranch ? answeredBranch(cwd, text) : answeredIssue(cwd, text, tracker);
+    ofBranch ? answeredBranch(text, exists) : answeredIssue(cwd, text, tracker);
   const said = lettered.slice(match?.[0].length).trim();
   let answer: string | null;
   if (picked === undefined) answer = read(plain);
@@ -740,117 +735,82 @@ function withoutBareBranches(
 /** A prompt word without the wrapping, end punctuation and `origin/` around a branch name. */
 const cleaned = (word: string) => unwrapped(word).replace(/^origin\//, "");
 
-/** What precedes a name that is the merge target. */
-const MERGE_TARGET = /\b(?:to|into|onto)(?:\s+the)?(?:\s+branch)?$/i;
+/** `branch={name}` or `--branch={name}`, in any letter case. */
+const BRANCH_WORD = /^(?:--)?branch=/i;
 
-/** Before a `to`, these words can name the branch to ship as well as the merge target. */
-const SWITCH_WORD = /^(?:switch|change|set)$/i;
-
-/** A prompt word that adds no meaning to a branch name: the command, `branch` or `key=value`. */
-const PLAIN_PROMPT_WORD = /^(?:[/$]?bkit-[a-z]+|branch|[\w-]+=.*)?$/i;
-
-/**
- * The words of a ship prompt, read against the existing `branches`. `dev`, `main` and an
- * existing name are a `target` after `to`, `into` or `onto`, else a `branch` to ship.
- * `aside` marks a target and the words that lead to it. `doubtful` marks a name after `not`,
- * one joined to a target by `and`, `or`, `plus`, `&`, `/`, `+` or a comma, and one after `to`,
- * `into` or `onto` in a prompt that has `switch`, `change` or `set` before it, except `dev` and
- * `main`. A name that exists as written keeps its end characters.
- */
-function promptWords(promptText: string, branches: string[]) {
-  const words = [...promptText.matchAll(/\S+/g)].map((m) => ({
-    raw: m[0],
-    at: m.index,
-    text: branches.includes(m[0].replace(/^branch=/, "")) ? m[0] : cleaned(m[0]),
-    branch: false,
-    target: false,
-    aside: false,
-    doubtful: false,
-  }));
-  words.forEach((word, i) => {
-    if (!branches.includes(word.text) && !isSharedBranch(word.text)) return;
-    const before = words.slice(0, i);
-    const lead =
-      MERGE_TARGET.exec(before.map((w) => w.text).join(" "))?.[0].split(/\s+/).length ?? 0;
-    const led = lead > 0;
-    const switched =
-      led && !isSharedBranch(word.text) && before.some((w) => SWITCH_WORD.test(w.text));
-    word.target = led && !switched;
-    word.branch = !word.target && !words.some((w) => w.text === `branch=${word.text}`);
-    const last = before.at(-1);
-    const joined = /^(?:and|or|plus|[&/+])$/i.test(last?.text ?? "")
-      ? before.at(-2)?.target
-      : last?.target && last.raw.endsWith(",");
-    word.doubtful = switched || joined === true || last?.text.toLowerCase() === "not";
-    if (!word.target) return;
-    for (const w of words.slice(i - lead, i + 1)) w.aside = true;
-  });
-  return words;
-}
+/** The words of a ship prompt without its command. */
+const shipWords = (text: string) =>
+  [...text.matchAll(/\S+/g)].filter((m) => !/^[/$]bkit-ship$/.test(cleaned(m[0])));
 
 /**
- * The branches a ship prompt names, `dev` and `main` first because the setup refuses them.
- * A `branch` word that refers to an issue of the run (`issues`) counts only next to another.
- * `sure` is false when a name is `doubtful`, or a name without a `/` stands in a sentence,
- * where it can mean something else.
+ * A ship prompt read word by word: the command, a word of an issue reference, `branch={name}`,
+ * an existing branch or a feature id. `problem` names what ship asks about: any other word, or a
+ * second feature. A branch that a reference spells counts only next to another.
  */
-function shipPromptBranches(
+function readShipPrompt(
   cwd: string,
-  promptText: string,
-  prompt: ReturnType<typeof promptWords>,
-  issues: string[],
+  text: string,
   tracker: IssueTracker,
-): { named: PromptBranches | { status: "ok"; branch: string }; sure: boolean } {
-  const spans = explicitRefSpans(cwd, promptText, tracker === "none" ? "github" : tracker);
-  /** The issue of the reference that holds the whole word, its surrounding punctuation aside. */
-  const spanned = (word: string, at: number) => {
-    const span = spans.find((s) => s.at < at + word.length && s.end > at);
-    if (span === undefined) return null;
-    const outside =
-      word.slice(0, Math.max(0, span.at - at)) + word.slice(Math.max(0, span.end - at));
-    return unwrapped(outside) === "" ? span.value : null;
-  };
-  const words = prompt.map((w) => {
-    const ref = answeredIssue(cwd, w.text, tracker) ?? spanned(w.raw, w.at);
-    return { ...w, ref, ofRun: ref !== null && issues.includes(ref) };
-  });
-  const shared = words.find((w) => w.branch && isSharedBranch(w.text));
-  if (shared !== undefined) return { named: { status: "ok", branch: shared.text }, sure: true };
-  const read = (counts: (w: (typeof words)[number]) => boolean) =>
-    parsePromptBranches(
-      cwd,
-      words
-        .flatMap((w) => {
-          if (w.text.startsWith("branch=")) return [w.text];
-          return w.branch && counts(w) ? [`branch=${w.text}`] : [];
-        })
-        .join(" "),
+  lookup: ReturnType<typeof branchLookup>,
+  fidNamed: (name: string) => boolean,
+) {
+  const kind = tracker === "none" ? "github" : tracker;
+  const { explicit, bare, skipped } = parsePromptIssues(cwd, text, kind).refs;
+  const spans = [...explicit, ...bare];
+  const named: Array<{ branch: string; ofRef: boolean }> = [];
+  const fids = new Set<string | null>();
+  const unknown: string[] = [];
+  /** Bare numbers, and keys of a Linear or Jira team or project that is not configured. */
+  const ids: string[] = [];
+  let shared: string | undefined;
+  let missing: string | undefined;
+  for (const { 0: raw, index: at } of shipWords(text)) {
+    const word = cleaned(raw);
+    const inRef = spans.some(
+      (s) =>
+        s.at < at + raw.length &&
+        s.end > at &&
+        unwrapped(raw.slice(0, Math.max(0, s.at - at)) + raw.slice(Math.max(0, s.end - at))) === "",
     );
-  const others = read((w) => !w.ofRun);
-  const unclear = words.some((w) => w.branch && !w.ofRun && !w.text.includes("/"));
-  return {
-    named: others.status === "none" ? others : read(() => true),
-    sure:
-      !words.some((w) => w.branch && w.doubtful) &&
-      (!unclear ||
-        words.every(
-          (w) => w.branch || w.aside || w.ref !== null || PLAIN_PROMPT_WORD.test(w.text),
-        )),
-  };
-}
-
-/** The names of the local and `origin` branches. */
-function branchNames(cwd: string): string[] {
-  const refs = git(cwd, [
-    "for-each-ref",
-    "--format=%(refname)",
-    "refs/heads",
-    "refs/remotes/origin",
-  ]);
-  const names = (refs ?? "")
-    .split("\n")
-    .map((ref) => ref.replace(/^refs\/(?:heads|remotes\/origin)\//, ""));
-  return [...new Set(names)].filter((name) => name !== "" && name !== "HEAD");
+    const written = BRANCH_WORD.test(raw) ? raw : word;
+    const value = written.replace(BRANCH_WORD, "");
+    const option = value !== written;
+    const names = option ? [value, cleaned(value)] : [raw, word];
+    if (!inRef && isSharedBranch(names[1]!)) {
+      shared ??= names[1];
+      continue;
+    }
+    // An existing branch counts as one whether it is here or only on `origin`.
+    const branch = names.find(lookup.here) ?? names.find(lookup.has);
+    if (inRef) {
+      if (branch !== undefined) named.push({ branch, ofRef: true });
+      continue;
+    }
+    const unmatched = !option && branch === undefined;
+    const fid = unmatched ? /^(?:feat\/)?([a-z0-9][a-z0-9-]*)$/.exec(word)?.[1] : undefined;
+    const planFid = !option && /^(?:\.\/)?docs\/plans\//.test(word) ? namedFid(word, []) : null;
+    if (branch !== undefined) named.push({ branch, ofRef: false });
+    else if (planFid !== null) fids.add(planFid);
+    else if (fid !== undefined && (fidNamed(fid) || lookup.has(`feat/${fid}`))) fids.add(fid);
+    else if (unmatched && (/^[0-9]+$/.test(word) || skipped.some((s) => s.value === word)))
+      ids.push(word);
+    else if (option && value !== "" && lookup.onOrigin() !== null) missing = names[1];
+    else unknown.push(raw);
+  }
+  for (const b of named) fids.add(namedFid(b.branch, []));
+  fids.delete(null);
+  // Such a word is known as the issue of a feature id that the prompt names.
+  unknown.push(...ids.filter((id) => ![...fids].some((f) => issueIdOf(f!, tracker) === id)));
+  const branches = named.some((b) => !b.ofRef) ? [...new Set(named.map((b) => b.branch))] : [];
+  if (unknown.length > 0 && missing !== undefined) unknown.push(`branch=${missing}`);
+  const words = [...new Set(unknown)].slice(0, 5).join(", ");
+  let problem: string | undefined;
+  if (words !== "") problem = `the prompt has words that ship does not know (${words})`;
+  else if (fids.size > 1 && branches.length < 2)
+    problem = `the prompt names more than one feature (${[...fids].join(", ")})`;
+  const picks = missing === undefined ? branches : [missing];
+  const featured = [...fids].map((f) => `feat/${f}`);
+  return { problem, fid: [...fids][0], featured, branches, shared, picks };
 }
 
 /**
@@ -963,6 +923,11 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     log(`${step}: the tracker read is unavailable (${String(out.reason)})`);
     return EXIT.USE_MCP;
   };
+  const askIssue = (): number =>
+    ask(
+      "issue-reference",
+      '**Action needed — Issue reference:** name the issue as #N, its key or its URL. Then say "continue".',
+    );
   const askBranch = (problem: string, candidates: string[]): number =>
     ask(
       "branch-select",
@@ -981,6 +946,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       [...candidates, ANOTHER_BRANCH, "stop"],
     );
 
+  const lookup = branchLookup(ctx.cwd, EXIT_START_SETUP);
   const answerFile = str(ctx.flags.answerFile);
   if (answerFile !== undefined) {
     const abs = path.resolve(ctx.cwd, answerFile);
@@ -990,7 +956,8 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     // With no question pending, a reply already read is not a correction.
     const answered = state.pendingAsk ?? (reply === state.reply ? undefined : state.unreadIssueAsk);
     if (answered !== undefined) {
-      const answer = readAnswer(ctx.cwd, reply, answered, tracker);
+      const exists = workflow === "ship" ? lookup.has : lookup.here;
+      const answer = readAnswer(ctx.cwd, reply, answered, tracker, exists);
       if (answer.stop) return stop("");
       if (answer.branch !== undefined) {
         state.branch = answer.branch;
@@ -1010,24 +977,35 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       save();
     }
   }
-  // Only ship reads a prompt's words against the existing branches.
-  const branches = workflow === "ship" ? branchNames(ctx.cwd) : [];
-  const words = workflow === "ship" ? promptWords(run.promptText, branches) : [];
-  const bare = new Set(branches.filter((name) => !name.includes("/") && !isSharedBranch(name)));
-  // A merge target names neither the feature nor the issue.
-  const told = words.reduceRight(
-    (text, w) =>
-      w.target && answeredIssue(ctx.cwd, w.text, tracker) === null
-        ? text.slice(0, w.at) + text.slice(w.at + w.raw.length)
-        : text,
-    run.promptText,
-  );
-  // An answered branch also replaces the bare branch words in the text that names the feature.
-  const promptText =
-    state.branch === undefined || bare.size === 0
-      ? told
-      : withoutBareBranches(ctx.cwd, told, bare, tracker);
+  // A number that is all a ship prompt names picks no branch and no feature id.
+  const said = unwrapped(shipWords(run.promptText).join(" "));
+  const lone = workflow === "ship" && tracker !== "none" && /^[0-9]+$/.test(said);
+  if (lone && state.issue === undefined) return askIssue();
+  const typed = lone ? "" : run.promptText;
+  // An answered branch that only `origin` has is fetched for the checks below.
+  if (workflow === "ship" && state.branch !== undefined) lookup.has(state.branch);
+  // Only in ship does an answered branch replace the bare branch words that name the feature.
+  const bare = new Set(workflow === "ship" && state.branch !== undefined ? lookup.names : []);
+  for (const name of bare) if (name.includes("/") || isSharedBranch(name)) bare.delete(name);
+  const promptText = bare.size === 0 ? typed : withoutBareBranches(ctx.cwd, typed, bare, tracker);
   const namingText = featureText(ctx.cwd, promptText, state.branch);
+  const roots = [...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root])];
+  /** A bare word that starts with an issue id also names a feature by its branch alone. */
+  const hasFeat = (word: string): boolean => {
+    const id = issueIdOf(word, tracker);
+    return id !== null && id.toUpperCase() !== word.toUpperCase() && lookup.has(`feat/${word}`);
+  };
+  const reading =
+    workflow === "ship" && state.branch === undefined
+      ? readShipPrompt(
+          ctx.cwd,
+          typed,
+          tracker,
+          lookup,
+          (name) => namedFid(name, roots, hasFeat) === name || lookup.here(`feat/${name}`),
+        )
+      : undefined;
+  const fidWord = reading?.fid ?? namedFid(namingText, roots, hasFeat);
   /** Drops the branch answer, so that the corrected name replies to the same question. */
   const dropBranch = () => {
     delete state.branch;
@@ -1060,55 +1038,45 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       }
       issue = candidates[0] ?? "";
     }
-    if (issue === "") {
-      const named = namedFid(namingText, [
-        ...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root]),
-      ]);
-      if (named !== null || branch.startsWith("feat/")) {
-        const recovered = recoverBranchFid(
-          ctx.cwd,
-          named === null ? branch : `feat/${named}`,
-          tracker,
-        );
-        if (recovered.ok) issue = recovered.parsed.issueId ?? "";
-        if (named === null) checkout = recovered.ok ? "read" : "unnamed";
-      }
+    if (issue === "" && (fidWord !== null || branch.startsWith("feat/"))) {
+      const recovered = recoverBranchFid(
+        ctx.cwd,
+        fidWord === null ? branch : `feat/${fidWord}`,
+        tracker,
+      );
+      if (recovered.ok) issue = recovered.parsed.issueId ?? "";
+      if (fidWord === null) checkout = recovered.ok ? "read" : "unnamed";
+      // A word that only its branch makes a feature id has no feature row: it names its issue.
+      else if (issue === "" && namedFid(namingText, roots) !== fidWord)
+        issue = issueIdOf(fidWord, tracker) ?? "";
     }
   }
 
   let namedBranch: string | null = null;
   if (workflow === "debug" || workflow === "ship") {
-    const { candidates } = parsePromptIssues(ctx.cwd, promptText, tracker);
-    const issues = [issue, ...candidates].filter((id) => id !== "");
-    const { named: parsed, sure } =
-      workflow === "ship" && state.branch === undefined
-        ? shipPromptBranches(ctx.cwd, run.promptText, words, issues, tracker)
-        : {
-            named: parsePromptBranches(
-              ctx.cwd,
-              state.branch === undefined ? promptText : `branch=${state.branch}`,
-            ),
-            sure: true,
-          };
     const own = `feat/${issue.toLowerCase()}-`;
-    // Without an issue, the checkout's feature branch is the only one that is the run's own.
-    const offered = sure
-      ? []
-      : branches.filter((name) =>
-          issue === "" ? name === branch && name.startsWith("feat/") : name.startsWith(own),
-        );
+    if (reading?.problem !== undefined) {
+      // Without an issue, the checkout's feature branch is the only one that is the run's own.
+      const offered = [...lookup.names].filter((name) =>
+        issue === "" ? name === branch && name.startsWith("feat/") : name.startsWith(own),
+      );
+      const prompted = [...reading.branches, ...reading.featured.filter(lookup.has)];
+      return askBranch(reading.problem, [...new Set([...prompted, ...offered])]);
+    }
+    const picks = reading?.picks ?? (state.branch === undefined ? undefined : [state.branch]);
+    const parsed =
+      reading?.shared !== undefined
+        ? { status: "ok" as const, branch: reading.shared }
+        : parsePromptBranches(ctx.cwd, picks?.map((b) => `branch=${b}`).join(" ") ?? promptText);
     if (parsed.status === "ambiguous")
-      return askBranch(`the prompt names more than one branch (${parsed.candidates.join(", ")})`, [
-        ...new Set([...parsed.candidates, ...offered]),
-      ]);
-    if (parsed.status === "ok" && !sure)
-      return askBranch(`the prompt has a word that is also a branch (${parsed.branch})`, [
-        ...new Set([parsed.branch, ...offered]),
-      ]);
+      return askBranch(
+        `the prompt names more than one branch (${parsed.candidates.join(", ")})`,
+        parsed.candidates,
+      );
     if (parsed.status === "missing") {
       // A branch that does not exist is not kept as the owner's answer.
       dropBranch();
-      if (workflow === "ship")
+      if (workflow === "ship" && lookup.onOrigin() !== null)
         throw new CommandError(EXIT_START_SETUP, `branch ${parsed.branch} does not exist`);
       return askBranch(`branch ${parsed.branch} does not exist`, []);
     }
@@ -1178,7 +1146,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       cwd: ctx.cwd,
       tracker,
       issue,
-      prompt: namingText,
+      prompt: fidWord === null ? namingText : `feat/${fidWord}`,
       title: facts?.title ?? "",
       workflow,
       branch: namedBranch,
@@ -1192,10 +1160,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     log(found.hint);
     // A question holds no issue.
     Object.assign(out, { issueId: null, ref: null });
-    return ask(
-      "issue-reference",
-      '**Action needed — Issue reference:** name the issue as #N, its key or its URL. Then say "continue".',
-    );
+    return askIssue();
   }
   if (found.kind === "no-free") {
     out.reason = `no free FID for ${found.minted}`;
@@ -1212,9 +1177,11 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     workflow === "ship" &&
     namedBranch === null &&
     belongsToAnotherIssue(branch, issue, tracker) &&
-    !branchExists(root, `feat/${fid}`)
+    !lookup.has(`feat/${fid}`)
   ) {
-    const own = branches.filter((name) => name.startsWith(`feat/${issue.toLowerCase()}-`));
+    const own = [...new Set([...lookup.names, ...(lookup.onOrigin() ?? [])])].filter((name) =>
+      name.startsWith(`feat/${issue.toLowerCase()}-`),
+    );
     const none = own.length === 0 ? `, and ${issueRef(issue, tracker)} has no feature branch` : "";
     // A question holds no issue.
     Object.assign(out, {
@@ -1225,7 +1192,10 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       state: null,
       labels: [],
     });
-    return askBranch(`the checkout is on ${branch}, the branch of another issue${none}`, own);
+    return askBranch(
+      `the checkout is on ${branch}, the branch of another issue, so ${branch} cannot be chosen here${none}`,
+      own,
+    );
   }
   const month = resolveMonth(root, fid, undefined);
   const noIssueWarning =
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index 4911d0ef4..6223beae4 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -346,7 +346,7 @@ function remoteHas(cwd: string, branch: string): "yes" | "no" | "error" {
  * refspec does not cover `dev`, leaving `origin/dev` stale, and a branch cut
  * from it silently builds against superseded work.
  */
-function fetchBranch(cwd: string, branch: string): void {
+function fetchBranch(cwd: string, branch: string, failed = EXIT_FETCH): void {
   const res = runGit(cwd, [
     "fetch",
     "origin",
@@ -354,10 +354,50 @@ function fetchBranch(cwd: string, branch: string): void {
   ]);
   if (!res.ok) {
     const hint = isReadOnlyGitError(res.stderr) ? `\n${CODEX_WORKTREE_GUIDANCE}` : "";
-    throw new CommandError(EXIT_FETCH, `could not fetch origin ${branch}: ${res.stderr}${hint}`);
+    throw new CommandError(failed, `could not fetch origin ${branch}: ${res.stderr}${hint}`);
   }
 }
 
+/**
+ * The branches here and on `origin`, for one command. `names` holds the local and
+ * remote-tracking ones. `origin` is read at most once, with a time limit, and is null when
+ * it cannot be read. `has` fetches a branch that only `origin` has, and a failed fetch exits
+ * `failed`.
+ */
+export function branchLookup(cwd: string, failed: number) {
+  const refs = ["for-each-ref", "--format=%(refname)", "refs/heads", "refs/remotes/origin"];
+  const names = new Set(
+    runGit(cwd, refs)
+      .stdout.split("\n")
+      .map((ref) => ref.replace(/^refs\/(?:heads|remotes\/origin)\//, ""))
+      .filter((name) => name !== "" && name !== "HEAD"),
+  );
+  let heads: string[] | null | undefined;
+  const onOrigin = (): string[] | null => {
+    if (heads !== undefined) return heads;
+    const res = spawnSync("git", ["ls-remote", "--heads", "origin"], {
+      cwd,
+      encoding: "utf-8",
+      env: gitEnv(),
+      timeout: 15_000,
+    });
+    heads =
+      res.status === 0
+        ? res.stdout.split("\n").flatMap((line) => line.split("\trefs/heads/").slice(1))
+        : null;
+    return heads;
+  };
+  const here = (name: string): boolean => names.has(name);
+  const has = (name: string): boolean => {
+    if (here(name)) return true;
+    if (onOrigin()?.includes(name) !== true) return false;
+    fetchBranch(cwd, name, failed);
+    names.add(name);
+    return true;
+  };
+  return { names, onOrigin, here, has };
+}
+
 /**
  * `fresh` with the start, commits and pushed list of a `run-commits` row laid over it:
  * the record a Stop removed. A commit that is not an ancestor of HEAD is dropped, and a
@@ -471,15 +511,11 @@ function openSharedRecord(
   return guarded.value;
 }
 
-/** Whether `branch` exists here or on `origin`; an unreadable `origin` counts as without it. */
-export const branchExists = (cwd: string, branch: string) =>
-  hasLocal(cwd, branch) || remoteHas(cwd, branch) === "yes";
-
 /** Ship's branch: the one the prompt names, else `feat/{fid}` when it exists, else the session's. */
 function shipBranch(root: string, fid: string, named: string | undefined, session: string) {
   if (named) return named;
   const feat = `feat/${fid}`;
-  if (branchExists(root, feat)) return feat;
+  if (hasLocal(root, feat) || remoteHas(root, feat) === "yes") return feat;
   return isSharedBranch(session) || session === "" ? feat : session;
 }
 
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 178d5f617..b710515d7 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -129,7 +129,7 @@ _No tracker connected, skip step._
    "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
    Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
+2. Write `/bkit-ship` with all its arguments verbatim, no surrounding brief or `/bkit-auto` command, to `{SESSION_DIR}/prompt.md` → open the run:
    ```bash
    "{BKIT}" workflows start --workflow=ship --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 109210f3a..afec0df56 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -157,7 +157,7 @@ description: "Ship Feature — Autonomous merge and archive"
    "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
    Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
+2. Write `/bkit-ship` with all its arguments verbatim, no surrounding brief or `/bkit-auto` command, to `{SESSION_DIR}/prompt.md` → open the run:
    ```bash
    "{BKIT}" workflows start --workflow=ship<!-- bkit:tracker true start --> --post<!-- bkit:tracker true end --> --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 5b8629872..72e544bdc 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -132,3 +132,9 @@
 {"schema":3,"ts":1798877043058,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":141,"lastConfirmed":1798877043058}
 {"schema":3,"ts":1798877784516,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":142,"lastConfirmed":1798877784516}
 {"schema":3,"ts":1798878855307,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":143,"lastConfirmed":1798878855307}
+{"schema":3,"ts":1798880043671,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":144,"lastConfirmed":1798880043671}
+{"schema":3,"ts":1798882697415,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":145,"lastConfirmed":1798882697415}
+{"schema":3,"ts":1798883579055,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":146,"lastConfirmed":1798883579055}
+{"schema":3,"ts":1798896883449,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":147,"lastConfirmed":1798896883449}
+{"schema":3,"ts":1798897657427,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":148,"lastConfirmed":1798897657427}
+{"schema":3,"ts":1798899578939,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":149,"lastConfirmed":1798899578939}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index fed783e17..3e1bbb7b1 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -6627,7 +6627,7 @@ Input file written (`workflows input`)
 ### workflow-session-prompt
 
 - workflow: where-used
-- carriers: workflow all except `bkit-auto`
+- carriers: workflow all except `bkit-auto`, `bkit-ship`
 
 ```text
 Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
@@ -12042,6 +12042,7 @@ Latest review checked (`status route`)
 **Else** → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 **If** `SUMMARY_VERDICT` = FAIL → read `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md` now, because the flush removes the worktree.
 **If** the push failed → do not claim success on the tracker.
+Write `/bkit-ship` with all its arguments verbatim, no surrounding brief or `/bkit-auto` command, to `{SESSION_DIR}/prompt.md` → open the run:
 **If** `branchWarning` non-null → emit it → continue.
 Outbox created
 Find the branch's PR — open first, then merged:
diff --git a/.bkit/version b/.bkit/version
index c4b86ca82..bdb8e8aac 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -16,7 +16,7 @@
     ".claude/commands/bkit-debug.md": "bf7845f4dff67e0ccb2375042ac267c6b2b6d02410ae7ae7d9d4f4a48c7b54ef",
     ".claude/commands/bkit-design.md": "0e977b7ae2d35141575efe7d55d560b9838da8bac6d9fdc0f4438022f4e60edf",
     ".claude/commands/bkit-plan.md": "8db2b1370967fa135e01ccfae58e53e4ea3150dcfeed3bae70bbcd91c31047c0",
-    ".claude/commands/bkit-ship.md": "79c56c74d757ebee88e149811d4372bc49532f090f2761f5b0db20a8c8d7f483",
+    ".claude/commands/bkit-ship.md": "0f46e697f1ff079718066d588b8a0288fb178a46e922d81acffe2c47ab20c5ed",
     ".claude/agents/bkit-build-challenge-1.md": "70aee4eb21dab9b5686cb8e98d088f35194eb191d67255f0de884a65ea6a252e",
     ".claude/agents/bkit-build-challenge-2.md": "45ef1f4d43a3f1f05bf48fad6583d14245650619c15d913326f566bec7d6aae3",
     ".claude/agents/bkit-build-install-skills.md": "c1b42440efb961be87b118c4ecc8a15e86140bac52e343bd3cbdc49d2c32ef74",
@@ -48,7 +48,7 @@
     ".cursor/commands/bkit-debug.md": "30b4aa2437030e862a780f45300c9e106fb0f8e59b265fda074aef8078aa33c7",
     ".cursor/commands/bkit-design.md": "da0882176f6a4000001bc2cee5d049e70fcd26cbff6aa81f905ec18b9b997f03",
     ".cursor/commands/bkit-plan.md": "e2913b9dd2485bc11d25f28a2171f85d9107ee4bb89e6f4bdada0c9229d719b2",
-    ".cursor/commands/bkit-ship.md": "8cedd162803d0e772a30f8aa17a7be0d9941381d1f4cbcbdf60c188d657fa7fb",
+    ".cursor/commands/bkit-ship.md": "7dad66652f2474d0a0ff777235b79c90f0a07d96ec763259ca1cc50664d626bc",
     ".cursor/agents/bkit-build-challenge-1.md": "46124a05a4f4ef06f818f4c6ef65f9e5176bb22df13c090cb229fd09e9287da4",
     ".cursor/agents/bkit-build-challenge-2.md": "54614baa412afad7a920e088852232208931820bdd7d337f2eb2cad25bcadf85",
     ".cursor/agents/bkit-build-install-skills.md": "593b29a9b385763ccc35869ae75b881777455218bd131e74009d6a87649b6c00",
@@ -106,7 +106,7 @@
     ".opencode/commands/bkit-debug.md": "b16fcada3515c1c7a30436529111b757e7fe39affffb7c6f70b8ec75906dafa5",
     ".opencode/commands/bkit-design.md": "c161f35a5dec6dd6cfba6757dfbc12a9e92b1c258d3f8d20026cc6c0ed968baf",
     ".opencode/commands/bkit-plan.md": "3ae58d0f6ae8221014ee3316f3a7a0b2971d9d1390abfa3c0ab62638004e7254",
-    ".opencode/commands/bkit-ship.md": "aa5b601e901950a7d576e234d71af55da2bf9ebd836ac6adad7cfe0b1639a547",
+    ".opencode/commands/bkit-ship.md": "cd37357f13f9a10b76e91c9c0c37d41c9cf499c45179f7d5b6e8a82e9e82ca9d",
     ".claude/agents/bkit-design-spike.md": "3eaf7eafc2c8637f957ef55a9a796606c24c730358a2a1c25a46cbb223f064e7",
     ".cursor/agents/bkit-design-spike.md": "a7375f1f687c593f5f2777ebaddadfb8e6e8ef9682751895e2130bb0c506e556",
     ".opencode/agents/bkit-design-spike.md": "3512f25c2b75d904e3eb9ea7ec12862ad9e85f2d2ee1d5bd10572b152408cbf6",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "09533a8fbc0a3032be81158c0653ff6e16d998d32f72dfbbc9d92904cd2f39d6",
     ".bkit/prompts.md": "c75159cb854f96c293088e013747713c71ee2da76952b903950167e2243e8db0",
     ".bkit/trackers.md": "30f2b6fdbe6ae07136c82905015a4b90f0beb97b21a40edd319ba44acec02e7b",
-    ".bkit/workflows.md": "5c6b605bb7442bbbdc977bc3943acca6e35e5e4fadeaf57f47a3bed205b0197e",
+    ".bkit/workflows.md": "d7a60415e547ee60f575940689e6e1ef1930bb6e1beb1e6e5daeba9e50914e08",
     ".bkit/README.md": "0a0a6295d9c2b224736f5f5a623865b98317fc99294c72dc5beb4614243b5d45",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 6ae82d41c..a98fa13b1 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1583,7 +1583,7 @@ Each workflow step posts a new comment through the step's `bkit` verb (`--post`;
 - **Base branch:** `dev`. PRs always target `dev`, never `main`.
 - **Feature branch:** `feat/{FID}` for design / plan / build / ship.
 - **Debug creates no branch:** it adopts `feat/{FID}` when that branch still exists, else the session's current branch in place. A per-run remediation branch strands the fix off the surface whose CI failed and multiplies branches across debug attempts.
-- **Branch eligibility** (`/bkit-ship` Step 1): ships `SHIP_BRANCH` (see Workflow Primitives § Branch eligibility); `dev` / `main` refused (the engine's exit 7 prints "refusing to ship ... releases stay manual"; `workflows start` releases the lock and returns `route` = `stop`); a branch not named for `{FID}` — or for `{ISSUE_ID}` when one exists — gets a warning, not a stop (`worktrees setup --issue=` prints it as `branchWarning` and on stderr). Exception: `workflows start` asks the branch question when the checkout's branch belongs to another issue (§ Branch eligibility). `/bkit-debug` deliberately does not gate this way. It accepts any branch but `main`, because the branch carrying the failure is the branch the fix belongs on.
+- **Branch eligibility** (`/bkit-ship` Step 1): ships `SHIP_BRANCH` (see Workflow Primitives § Branch eligibility); `dev` / `main` refused (the engine's exit 7 prints "refusing to ship ... releases stay manual"; `workflows start` releases the lock and returns `route` = `stop`); a branch not named for `{FID}` — or for `{ISSUE_ID}` when one exists — gets a warning, not a stop (`worktrees setup --issue=` prints it as `branchWarning` and on stderr). Exception: `workflows start` asks the branch question when the checkout's branch belongs to another issue with the same project key, and when the prompt does not name one branch to ship (§ Branch eligibility). `/bkit-debug` deliberately does not gate this way. It accepts any branch but `main`, because the branch carrying the failure is the branch the fix belongs on.
 - NEVER push to `main` (the release branch).
 
 ### GitHub calls used by the pipeline
@@ -1787,7 +1787,7 @@ Mechanical step work runs as `bkit <noun> <verb>` commands. Contract, `{BKIT}` i
 
 Step 1 of every phase resolves `FID` before taking the lock (the lock path is `logs/{FID}/.lock`, so it cannot come first), inside `bkit workflows start` (the resolution `bkit fids resolve --prompt-file --issue --title-file --workflow` also exposes). First hit wins:
 
-1. Session prompt names it — a `docs/plans/` path carrying it, a `feat/{FID}` branch, or a bare word with a `logs/{word}/` folder.
+1. Session prompt names it — a `docs/plans/` path carrying it, a `feat/{FID}` branch, a bare word with a `logs/{word}/` folder, or (in `workflows start` only) a bare word that starts with an issue id and whose `feat/{word}` branch exists here or on `origin`.
 2. Current branch is `feat/{FID}` → that `FID`. With `ISSUE_ID` known, only when the `FID` starts with it (lowercased).
 3. `ISSUE_ID` known → the feature already logged for that issue (`logs/{issue}-*/`, issue lowercased) in the working tree or on `dev`. Two features for one issue → exit 4 listing both; the prompt must name one.
 4. Mint: `{ISSUE_ID}-{slug}` (Linear / Jira key lowercased), slug = the first 3 words of the title (else the prompt, else the workflow name) after URLs, tags, `/commands`, stopwords and all-digit words are dropped, ASCII lower. `ISSUE_ID` empty (any tracker, or none wired) → `{branch-suffix}-{slug}`. It has no all-digit word, so no tracker parses it as an issue id.
@@ -1809,7 +1809,19 @@ One FID for all artifacts once set. A workflow never takes `FID` from the newest
 
 `/bkit-debug` Step 1: any branch but `main`. On `dev` the run works in place: own paths, own commits, no PR; Steps 9 and 10 push nothing; Step 11 pushes the run's commits and gates the dev CI run at the pushed sha before releasing the lock. Exit 10 (a file modified before the run changed during it) writes no row, commits nothing, stops and asks the human, never the Failure Path; the re-run writes each row once. The shared-checkout record is a start snapshot: a path clean at start and edited mid-run by a person is committed as the run's own, because the lock and the setup's refusal of a busy shared checkout stop parallel bkit runs, not people. A Stop removes the record while the run stays `IN_PROGRESS`; the run's commit ids survive in a parked copy in this clone's git dir and in its `run-commits` status row (§ `status.jsonl` — workflow state SoT). The resume's setup rebuilds the record from the parked copy first, then from the row in the checkout's log, then from the row on `origin/dev` as the fallback, so the closing push still pushes them.
 
-`/bkit-ship` Step 1 ships `SHIP_BRANCH` = the branch the prompt names, else `feat/{FID}` when it exists locally or on `origin`, else the session branch when it is not `dev` / `main`, else `feat/{FID}`. `dev` / `main` are refused: the setup refuses ("refusing to ship ... releases stay manual") → `workflows start` releases the lock and returns `route` = `stop`, with no Failure Path. A branch not named for `{FID}` (or `{ISSUE_ID}` when one exists) gets a warning, not a stop, because the prompt is the authority on what to ship. Exception: when the run has an issue, the prompt names no branch, `feat/{FID}` does not exist and the checkout is on a `feat/` branch whose name starts with the id of another issue, ship asks which branch to take and offers only the run's own `feat/{ISSUE_ID}-` branches. A name after `to`, `into` or `onto` in the prompt is the merge target and is not shipped; when `switch`, `change` or `set` stands before it, ship asks which branch to take, except for `dev` / `main`; and `branch={name}` names the branch to ship without a question. Later ship steps (CI dispatch and poll, merge gate, branch cleanup) use `SHIP_BRANCH`, never a hardcoded `feat/{FID}`; cleanup refuses to delete `dev` / `main`.
+`/bkit-ship` Step 1 ships `SHIP_BRANCH` = the branch the prompt names, else `feat/{FID}` when it exists locally or on `origin`, else the session branch when it is not `dev` / `main`, else `feat/{FID}`. `dev` / `main` are refused: the setup refuses ("refusing to ship ... releases stay manual") → `workflows start` releases the lock and returns `route` = `stop`, with no Failure Path. A branch not named for `{FID}` (or `{ISSUE_ID}` when one exists) gets a warning, not a stop, because the prompt is the authority on what to ship. Exception: when the run has an issue, the prompt names no branch, `feat/{FID}` does not exist and the checkout is on a `feat/` branch whose name starts with the id of another issue with the same project key, ship asks which branch to take and offers only the run's own `feat/{ISSUE_ID}-` branches.
+
+`workflows start` reads every word of a ship prompt, apart from `/bkit-ship` and `$bkit-ship`, as one of:
+
+- Part of an issue reference (§ FID generation). It names no branch unless another word names one.
+- `branch={name}` or `--branch={name}`: the branch to ship.
+- The name of a branch here or on `origin`. A branch that only `origin` has is fetched, and a failed fetch exits 3.
+- A feature id: a `docs/plans/` path, or `feat/{FID}` or `{FID}` with a `logs/{FID}/` folder or a `feat/{FID}` branch.
+- The bare number of the issue of a feature id that the prompt names, or its Linear or Jira key when no team or project is configured.
+
+Ship asks which branch to take when a word is none of these (a link into another repo included), when the prompt names more than one branch, or when it names more than one feature and fewer than two branches. The question names the unknown words and offers the branches that the prompt and the issue name. Exception: on a wired tracker, a bare number that is the prompt's only word gets the issue question instead, even when a branch or log folder has that name (**Bare number**). A `branch=` name that does not exist exits 3, or asks when `origin` cannot be read.
+
+Later ship steps (CI dispatch and poll, merge gate, branch cleanup) use `SHIP_BRANCH`, never a hardcoded `feat/{FID}`; cleanup refuses to delete `dev` / `main`.
 
 ### Best-effort runs (no issue, no plan)
 
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 3a29d97ce..dc0aad572 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -138,7 +138,7 @@ description: "Ship Feature — Autonomous merge and archive"
    "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
    Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
+2. Write `/bkit-ship` with all its arguments verbatim, no surrounding brief or `/bkit-auto` command, to `{SESSION_DIR}/prompt.md` → open the run:
    ```bash
    "{BKIT}" workflows start --workflow=ship --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index a712002c2..991179295 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -137,7 +137,7 @@ Ship Feature — Autonomous merge and archive
    "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
    Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
+2. Write `/bkit-ship` with all its arguments verbatim, no surrounding brief or `/bkit-auto` command, to `{SESSION_DIR}/prompt.md` → open the run:
    ```bash
    "{BKIT}" workflows start --workflow=ship --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index d45f29b57..5692e0a8a 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -141,7 +141,7 @@ $ARGUMENTS
    "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
    Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
+2. Write `/bkit-ship` with all its arguments verbatim, no surrounding brief or `/bkit-auto` command, to `{SESSION_DIR}/prompt.md` → open the run:
    ```bash
    "{BKIT}" workflows start --workflow=ship --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
diff --git a/DETAILS.md b/DETAILS.md
index 2799b0423..3e6419db3 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3269 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3268 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -363,8 +363,8 @@ flowchart LR
     nscripts_gate["gate<br/>103 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
-  n_bkit_core_engine_commands -->|728| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|635| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|729| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|634| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|275| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|213| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|175| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/fids.js b/dist/commands/workflow/fids.js
index f57b99ef2..bf65ee1d6 100644
--- a/dist/commands/workflow/fids.js
+++ b/dist/commands/workflow/fids.js
@@ -266,14 +266,9 @@ const ANY_URL = /\b[a-z][a-z0-9+.-]*:\/\/\S+/gi;
  * or a bare Linear / Jira key carrying the `scope.key` prefix; with no prefix configured a
  * bare key never counts and lands in `skipped` instead. A tracker URL or `owner/repo#N`
  * pointing elsewhere counts as neither, and a key or `#N` inside any URL is never bare.
+ * Each hit ends where its reference does; a link ends after its title or comment part.
  */
 export function issueRefs(text, tracker, scope = {}) {
-    const { explicit, bare, skipped } = refMatches(text, tracker, scope);
-    const plain = (list) => list.map(({ value, at }) => ({ value, at }));
-    return { explicit: plain(explicit), bare: plain(bare), skipped: plain(skipped) };
-}
-/** What `issueRefs` reads, each hit with the end of its match. */
-function refMatches(text, tracker, scope) {
     const id = (m) => m[1];
     const upper = (m) => {
         const k = m[1].toUpperCase();
@@ -288,7 +283,8 @@ function refMatches(text, tracker, scope) {
         // With no origin to compare against, a URL to any repo counts and `owner/repo#N` stays bare.
         const ours = scope.ownerRepo?.toLowerCase() ?? null;
         const isOurs = (m) => m[1].toLowerCase() === ours;
-        urlForm = /https?:\/\/[^\s/]+\/([^\s/]+\/[^\s/]+)\/issues\/([0-9]+)(?![\w])/g;
+        urlForm =
+            /https?:\/\/[^\s/]+\/([^\s/]+\/[^\s/]+)\/issues\/([0-9]+)(?![\w])(?:[/#?][^\s,;|]*)?/g;
         const shortRef = /(?<![\w&#/])([\w.-]+\/[\w.-]+)#([0-9]+)(?![\w-])/g;
         const inShortRef = spans(text, shortRef);
         explicit = [
@@ -311,10 +307,11 @@ function refMatches(text, tracker, scope) {
         // bkit has no Linear workspace setting, so a Linear URL is matched on the team key alone.
         // With no team / project / site configured, that part of the URL is not compared.
         const site = tracker === "jira" && scope.site ? hostOf(scope.site) : null;
-        urlForm =
-            tracker === "linear"
-                ? new RegExp(`()linear\\.app\\/[^\\s/]+\\/issue\\/(${k})`, "gi")
-                : new RegExp(`(?:[a-z][a-z0-9+.-]*:\\/\\/)?([^\\s/]+)(?:\\/\\S*?)?\\/browse\\/(${k})`, "gi");
+        const scheme = "(?:[a-z][a-z0-9+.-]*:\\/\\/";
+        const link = tracker === "linear"
+            ? `${scheme}[^\\s/]*)?()linear\\.app\\/[^\\s/]+\\/issue\\/(${k})`
+            : `${scheme})?([^\\s/]+)(?:\\/\\S*?)?\\/browse\\/(${k})`;
+        urlForm = new RegExp(`${link}(?:[/#?][^\\s,;|]*)?`, "gi");
         const ourUrl = (m) => {
             const key = m[2].toUpperCase();
             if (prefix !== null && !key.startsWith(prefix))
@@ -371,8 +368,11 @@ function bareNumberHint(n, tracker, key) {
     const write = tracker === "github" ? `#${n}` : `its issue key (${key ?? "KEY"}-${n})`;
     return `${n} reads as a bare number; write ${write}`;
 }
-/** The FID a prompt names explicitly: `feat/` and `docs/plans/` paths always, a bare word only when `logs/{word}/` exists. */
-export function namedFid(text, roots) {
+/**
+ * The FID a prompt names explicitly: `feat/` and `docs/plans/` paths always, a bare word only
+ * when `logs/{word}/` exists or `hasFeat` finds its branch.
+ */
+export function namedFid(text, roots, hasFeat) {
     const fid = (m) => {
         const f = m[1].replace(/-+$/, "");
         return SLUG.test(f) ? f : null;
@@ -382,7 +382,7 @@ export function namedFid(text, roots) {
         ...hits(text, /\bfeat\/([a-z0-9][a-z0-9-]*)/g, fid),
         ...hits(text, /docs\/plans\/[0-9]{6}\/logs\/([a-z0-9][a-z0-9-]*)/g, fid),
         ...hits(text, /docs\/plans\/[0-9]{6}\/([a-z0-9][a-z0-9-]*?)-(?:design|plan)(?:-[0-9]+)?\.md/g, fid),
-        ...hits(text, /(?<![\w/-])([a-z0-9][a-z0-9-]*[a-z0-9])(?![\w/-])/g, (m) => logged.has(m[1]) ? m[1] : null),
+        ...hits(text, /(?<![\w/-])([a-z0-9][a-z0-9-]*[a-z0-9])(?![\w/-])/g, (m) => logged.has(m[1]) || hasFeat?.(m[1]) === true ? m[1] : null),
     ].sort((a, b) => a.at - b.at);
     return found[0]?.value ?? null;
 }
@@ -609,10 +609,6 @@ export function parsePromptIssues(cwd, text, tracker) {
     const refs = issueRefs(text, tracker, scope);
     return { refs, candidates: issueCandidates(refs), key: scope.key ?? null };
 }
-/** The tag, label and link references a session prompt makes, each with the text it spans. */
-export function explicitRefSpans(cwd, text, tracker) {
-    return refMatches(text, tracker, issueScope(cwd, tracker)).explicit;
-}
 /** The FID and issue a `feat/{fid}` branch name carries, checked against the repo's feature rows. */
 export function recoverBranchFid(cwd, branch, tracker) {
     const top = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 6ac79db97..73ec3e69a 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -46,7 +46,7 @@ import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, fetchIssueForSession, issu
 import { scrubSecrets } from "./scrub-secrets.js";
 export { scrubSecrets };
 import { EXIT_EMPTY, activeRecord, changedOutside, appendRunCommits, commitBookkeeping, commitDirtyCoreLedgers, gitRaw, nulList, ownPathCommit, ownSet, removeRecord, appendLedgerRows, runRows, unionLedgers, writeParkedCommits, } from "./ledgers.js";
-import { explicitRefSpans, fidProblem, issueIdOf, logged, namedFid, parsePromptIssues, readIssueTracker, recoverBranchFid, resolvePlanInputs, resolveWorkflowFid, } from "./fids.js";
+import { fidProblem, issueIdOf, logged, namedFid, parsePromptIssues, readIssueTracker, recoverBranchFid, resolvePlanInputs, resolveWorkflowFid, } from "./fids.js";
 import { agentContextBlock, buildBlock, chatFingerprint, ciList, chatTimestamps, contextSource, hostChat, modelsBlock, planBlock, planFiles, runChats, runHosts, runLines, runStatusRows, stepsBlock, testsLockBlock, timeBlock, undeliveredCompactionAdvice, } from "./run-facts.js";
 import { buildSummary, refOf, SUMMARY_WORKFLOWS } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
@@ -61,7 +61,7 @@ import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, attempt, classifyFailur
 import { tipsText } from "../tips.js";
 import { EXIT_NO_RECORD, requireRecordOnShared, writeStepRow } from "./steps.js";
 import { checkEscalateCap, EXIT_MISSING_ESCALATE_SETTING as EXIT_COUNTERS_MISSING_ESCALATE, } from "./counters.js";
-import { addAllButCopied, branchExists, EXIT_REBASE_CONFLICT, EXIT_REFUSED as EXIT_SETUP_REFUSED, removeWorktree, resolveFeatureWorktree, serenaWorktreeCheck, setupWorktreeForWorkflow, } from "./worktrees.js";
+import { addAllButCopied, branchLookup, EXIT_REBASE_CONFLICT, EXIT_REFUSED as EXIT_SETUP_REFUSED, removeWorktree, resolveFeatureWorktree, serenaWorktreeCheck, setupWorktreeForWorkflow, } from "./worktrees.js";
 /** Sentinels a workflow leaves in its logs folder; either one existing means a handover is due. */
 export const SENTINELS = [".rebase-failed", ".deferred-blocked"];
 /** Exit code (start): anything else failed: the repo, branch, FID, issue files, PR probe, worktree, run or runtime. */
@@ -340,15 +340,12 @@ const BRANCH_OPTION_TEXT = /^(use\s+branch\s+(\S+))\s+[—–-]\s+(?:ship ships
  * The branch a reply is: one name alone, as `branch=X` or after `use` or `use branch`. A name
  * that does not exist counts when it is the whole reply or has a `/`. Null for any other reply.
  */
-function answeredBranch(cwd, reply) {
+function answeredBranch(reply, exists) {
     const said = unwrapped(withoutContinue(reply).replace(BRANCH_OPTION_TEXT, "$1"));
     const named = unwrapped(said.replace(/^(?:use\s+(?:branch\s+)?)?(?:branch=)?/i, ""));
     if (named === "" || named === ANOTHER_BRANCH || /\s/.test(named))
         return null;
-    const counts = named.includes("/") ||
-        !/\s/.test(reply.trim()) ||
-        parsePromptBranches(cwd, `branch=${named}`).status === "ok";
-    return counts ? named : null;
+    return named.includes("/") || !/\s/.test(reply.trim()) || exists(named) ? named : null;
 }
 /** An issue option's line without its letter: `Use #N — the run works on #N`. */
 const ISSUE_OPTION_TEXT = /^(use\s+(\S+))\s+[—–-]\s+the run works on \2\.?$/i;
@@ -368,7 +365,7 @@ function answeredIssue(cwd, reply, tracker) {
     return kind === "github" ? (/^#?([0-9]+)$/.exec(ref)?.[1] ?? null) : null;
 }
 /** What a reply to `asked` picks. An empty result picks nothing, so the question is asked again. */
-function readAnswer(cwd, reply, asked, tracker) {
+function readAnswer(cwd, reply, asked, tracker, exists) {
     // No branch name or issue reference holds `**`, so it is only Markdown bold.
     const plain = reply.replaceAll("**", "");
     const lettered = withoutContinue(plain);
@@ -378,7 +375,7 @@ function readAnswer(cwd, reply, asked, tracker) {
     if (picked === "stop" || ANSWER_STOP.test(plain))
         return { stop: true };
     const ofBranch = asked.kind === "branch-select";
-    const read = (text) => ofBranch ? answeredBranch(cwd, text) : answeredIssue(cwd, text, tracker);
+    const read = (text) => ofBranch ? answeredBranch(text, exists) : answeredIssue(cwd, text, tracker);
     const said = lettered.slice(match?.[0].length).trim();
     let answer;
     if (picked === undefined)
@@ -419,102 +416,79 @@ function withoutBareBranches(cwd, promptText, bare, tracker) {
 }
 /** A prompt word without the wrapping, end punctuation and `origin/` around a branch name. */
 const cleaned = (word) => unwrapped(word).replace(/^origin\//, "");
-/** What precedes a name that is the merge target. */
-const MERGE_TARGET = /\b(?:to|into|onto)(?:\s+the)?(?:\s+branch)?$/i;
-/** Before a `to`, these words can name the branch to ship as well as the merge target. */
-const SWITCH_WORD = /^(?:switch|change|set)$/i;
-/** A prompt word that adds no meaning to a branch name: the command, `branch` or `key=value`. */
-const PLAIN_PROMPT_WORD = /^(?:[/$]?bkit-[a-z]+|branch|[\w-]+=.*)?$/i;
+/** `branch={name}` or `--branch={name}`, in any letter case. */
+const BRANCH_WORD = /^(?:--)?branch=/i;
+/** The words of a ship prompt without its command. */
+const shipWords = (text) => [...text.matchAll(/\S+/g)].filter((m) => !/^[/$]bkit-ship$/.test(cleaned(m[0])));
 /**
- * The words of a ship prompt, read against the existing `branches`. `dev`, `main` and an
- * existing name are a `target` after `to`, `into` or `onto`, else a `branch` to ship.
- * `aside` marks a target and the words that lead to it. `doubtful` marks a name after `not`,
- * one joined to a target by `and`, `or`, `plus`, `&`, `/`, `+` or a comma, and one after `to`,
- * `into` or `onto` in a prompt that has `switch`, `change` or `set` before it, except `dev` and
- * `main`. A name that exists as written keeps its end characters.
+ * A ship prompt read word by word: the command, a word of an issue reference, `branch={name}`,
+ * an existing branch or a feature id. `problem` names what ship asks about: any other word, or a
+ * second feature. A branch that a reference spells counts only next to another.
  */
-function promptWords(promptText, branches) {
-    const words = [...promptText.matchAll(/\S+/g)].map((m) => ({
-        raw: m[0],
-        at: m.index,
-        text: branches.includes(m[0].replace(/^branch=/, "")) ? m[0] : cleaned(m[0]),
-        branch: false,
-        target: false,
-        aside: false,
-        doubtful: false,
-    }));
-    words.forEach((word, i) => {
-        if (!branches.includes(word.text) && !isSharedBranch(word.text))
-            return;
-        const before = words.slice(0, i);
-        const lead = MERGE_TARGET.exec(before.map((w) => w.text).join(" "))?.[0].split(/\s+/).length ?? 0;
-        const led = lead > 0;
-        const switched = led && !isSharedBranch(word.text) && before.some((w) => SWITCH_WORD.test(w.text));
-        word.target = led && !switched;
-        word.branch = !word.target && !words.some((w) => w.text === `branch=${word.text}`);
-        const last = before.at(-1);
-        const joined = /^(?:and|or|plus|[&/+])$/i.test(last?.text ?? "")
-            ? before.at(-2)?.target
-            : last?.target && last.raw.endsWith(",");
-        word.doubtful = switched || joined === true || last?.text.toLowerCase() === "not";
-        if (!word.target)
-            return;
-        for (const w of words.slice(i - lead, i + 1))
-            w.aside = true;
-    });
-    return words;
-}
-/**
- * The branches a ship prompt names, `dev` and `main` first because the setup refuses them.
- * A `branch` word that refers to an issue of the run (`issues`) counts only next to another.
- * `sure` is false when a name is `doubtful`, or a name without a `/` stands in a sentence,
- * where it can mean something else.
- */
-function shipPromptBranches(cwd, promptText, prompt, issues, tracker) {
-    const spans = explicitRefSpans(cwd, promptText, tracker === "none" ? "github" : tracker);
-    /** The issue of the reference that holds the whole word, its surrounding punctuation aside. */
-    const spanned = (word, at) => {
-        const span = spans.find((s) => s.at < at + word.length && s.end > at);
-        if (span === undefined)
-            return null;
-        const outside = word.slice(0, Math.max(0, span.at - at)) + word.slice(Math.max(0, span.end - at));
-        return unwrapped(outside) === "" ? span.value : null;
-    };
-    const words = prompt.map((w) => {
-        const ref = answeredIssue(cwd, w.text, tracker) ?? spanned(w.raw, w.at);
-        return { ...w, ref, ofRun: ref !== null && issues.includes(ref) };
-    });
-    const shared = words.find((w) => w.branch && isSharedBranch(w.text));
-    if (shared !== undefined)
-        return { named: { status: "ok", branch: shared.text }, sure: true };
-    const read = (counts) => parsePromptBranches(cwd, words
-        .flatMap((w) => {
-        if (w.text.startsWith("branch="))
-            return [w.text];
-        return w.branch && counts(w) ? [`branch=${w.text}`] : [];
-    })
-        .join(" "));
-    const others = read((w) => !w.ofRun);
-    const unclear = words.some((w) => w.branch && !w.ofRun && !w.text.includes("/"));
-    return {
-        named: others.status === "none" ? others : read(() => true),
-        sure: !words.some((w) => w.branch && w.doubtful) &&
-            (!unclear ||
-                words.every((w) => w.branch || w.aside || w.ref !== null || PLAIN_PROMPT_WORD.test(w.text))),
-    };
-}
-/** The names of the local and `origin` branches. */
-function branchNames(cwd) {
-    const refs = git(cwd, [
-        "for-each-ref",
-        "--format=%(refname)",
-        "refs/heads",
-        "refs/remotes/origin",
-    ]);
-    const names = (refs ?? "")
-        .split("\n")
-        .map((ref) => ref.replace(/^refs\/(?:heads|remotes\/origin)\//, ""));
-    return [...new Set(names)].filter((name) => name !== "" && name !== "HEAD");
+function readShipPrompt(cwd, text, tracker, lookup, fidNamed) {
+    const kind = tracker === "none" ? "github" : tracker;
+    const { explicit, bare, skipped } = parsePromptIssues(cwd, text, kind).refs;
+    const spans = [...explicit, ...bare];
+    const named = [];
+    const fids = new Set();
+    const unknown = [];
+    /** Bare numbers, and keys of a Linear or Jira team or project that is not configured. */
+    const ids = [];
+    let shared;
+    let missing;
+    for (const { 0: raw, index: at } of shipWords(text)) {
+        const word = cleaned(raw);
+        const inRef = spans.some((s) => s.at < at + raw.length &&
+            s.end > at &&
+            unwrapped(raw.slice(0, Math.max(0, s.at - at)) + raw.slice(Math.max(0, s.end - at))) === "");
+        const written = BRANCH_WORD.test(raw) ? raw : word;
+        const value = written.replace(BRANCH_WORD, "");
+        const option = value !== written;
+        const names = option ? [value, cleaned(value)] : [raw, word];
+        if (!inRef && isSharedBranch(names[1])) {
+            shared ??= names[1];
+            continue;
+        }
+        // An existing branch counts as one whether it is here or only on `origin`.
+        const branch = names.find(lookup.here) ?? names.find(lookup.has);
+        if (inRef) {
+            if (branch !== undefined)
+                named.push({ branch, ofRef: true });
+            continue;
+        }
+        const unmatched = !option && branch === undefined;
+        const fid = unmatched ? /^(?:feat\/)?([a-z0-9][a-z0-9-]*)$/.exec(word)?.[1] : undefined;
+        const planFid = !option && /^(?:\.\/)?docs\/plans\//.test(word) ? namedFid(word, []) : null;
+        if (branch !== undefined)
+            named.push({ branch, ofRef: false });
+        else if (planFid !== null)
+            fids.add(planFid);
+        else if (fid !== undefined && (fidNamed(fid) || lookup.has(`feat/${fid}`)))
+            fids.add(fid);
+        else if (unmatched && (/^[0-9]+$/.test(word) || skipped.some((s) => s.value === word)))
+            ids.push(word);
+        else if (option && value !== "" && lookup.onOrigin() !== null)
+            missing = names[1];
+        else
+            unknown.push(raw);
+    }
+    for (const b of named)
+        fids.add(namedFid(b.branch, []));
+    fids.delete(null);
+    // Such a word is known as the issue of a feature id that the prompt names.
+    unknown.push(...ids.filter((id) => ![...fids].some((f) => issueIdOf(f, tracker) === id)));
+    const branches = named.some((b) => !b.ofRef) ? [...new Set(named.map((b) => b.branch))] : [];
+    if (unknown.length > 0 && missing !== undefined)
+        unknown.push(`branch=${missing}`);
+    const words = [...new Set(unknown)].slice(0, 5).join(", ");
+    let problem;
+    if (words !== "")
+        problem = `the prompt has words that ship does not know (${words})`;
+    else if (fids.size > 1 && branches.length < 2)
+        problem = `the prompt names more than one feature (${[...fids].join(", ")})`;
+    const picks = missing === undefined ? branches : [missing];
+    const featured = [...fids].map((f) => `feat/${f}`);
+    return { problem, fid: [...fids][0], featured, branches, shared, picks };
 }
 /**
  * Whether the name of a `feat/` branch starts with the id of an issue other than `issue`.
@@ -610,6 +584,7 @@ async function startFromPrompt(run) {
         log(`${step}: the tracker read is unavailable (${String(out.reason)})`);
         return EXIT.USE_MCP;
     };
+    const askIssue = () => ask("issue-reference", '**Action needed — Issue reference:** name the issue as #N, its key or its URL. Then say "continue".');
     const askBranch = (problem, candidates) => ask("branch-select", startQuestion("Branch", `${problem}. Which existing branch did you mean?`, [
         ...candidates.map((b) => [
             `Use branch ${b}`,
@@ -617,6 +592,7 @@ async function startFromPrompt(run) {
         ]),
         ["Name another branch", "reply with its name"],
     ], "branch"), [...candidates, ANOTHER_BRANCH, "stop"]);
+    const lookup = branchLookup(ctx.cwd, EXIT_START_SETUP);
     const answerFile = str(ctx.flags.answerFile);
     if (answerFile !== undefined) {
         const abs = path.resolve(ctx.cwd, answerFile);
@@ -626,7 +602,8 @@ async function startFromPrompt(run) {
         // With no question pending, a reply already read is not a correction.
         const answered = state.pendingAsk ?? (reply === state.reply ? undefined : state.unreadIssueAsk);
         if (answered !== undefined) {
-            const answer = readAnswer(ctx.cwd, reply, answered, tracker);
+            const exists = workflow === "ship" ? lookup.has : lookup.here;
+            const answer = readAnswer(ctx.cwd, reply, answered, tracker, exists);
             if (answer.stop)
                 return stop("");
             if (answer.branch !== undefined) {
@@ -647,19 +624,32 @@ async function startFromPrompt(run) {
             save();
         }
     }
-    // Only ship reads a prompt's words against the existing branches.
-    const branches = workflow === "ship" ? branchNames(ctx.cwd) : [];
-    const words = workflow === "ship" ? promptWords(run.promptText, branches) : [];
-    const bare = new Set(branches.filter((name) => !name.includes("/") && !isSharedBranch(name)));
-    // A merge target names neither the feature nor the issue.
-    const told = words.reduceRight((text, w) => w.target && answeredIssue(ctx.cwd, w.text, tracker) === null
-        ? text.slice(0, w.at) + text.slice(w.at + w.raw.length)
-        : text, run.promptText);
-    // An answered branch also replaces the bare branch words in the text that names the feature.
-    const promptText = state.branch === undefined || bare.size === 0
-        ? told
-        : withoutBareBranches(ctx.cwd, told, bare, tracker);
+    // A number that is all a ship prompt names picks no branch and no feature id.
+    const said = unwrapped(shipWords(run.promptText).join(" "));
+    const lone = workflow === "ship" && tracker !== "none" && /^[0-9]+$/.test(said);
+    if (lone && state.issue === undefined)
+        return askIssue();
+    const typed = lone ? "" : run.promptText;
+    // An answered branch that only `origin` has is fetched for the checks below.
+    if (workflow === "ship" && state.branch !== undefined)
+        lookup.has(state.branch);
+    // Only in ship does an answered branch replace the bare branch words that name the feature.
+    const bare = new Set(workflow === "ship" && state.branch !== undefined ? lookup.names : []);
+    for (const name of bare)
+        if (name.includes("/") || isSharedBranch(name))
+            bare.delete(name);
+    const promptText = bare.size === 0 ? typed : withoutBareBranches(ctx.cwd, typed, bare, tracker);
     const namingText = featureText(ctx.cwd, promptText, state.branch);
+    const roots = [...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root])];
+    /** A bare word that starts with an issue id also names a feature by its branch alone. */
+    const hasFeat = (word) => {
+        const id = issueIdOf(word, tracker);
+        return id !== null && id.toUpperCase() !== word.toUpperCase() && lookup.has(`feat/${word}`);
+    };
+    const reading = workflow === "ship" && state.branch === undefined
+        ? readShipPrompt(ctx.cwd, typed, tracker, lookup, (name) => namedFid(name, roots, hasFeat) === name || lookup.here(`feat/${name}`))
+        : undefined;
+    const fidWord = reading?.fid ?? namedFid(namingText, roots, hasFeat);
     /** Drops the branch answer, so that the corrected name replies to the same question. */
     const dropBranch = () => {
         delete state.branch;
@@ -684,46 +674,36 @@ async function startFromPrompt(run) {
             }
             issue = candidates[0] ?? "";
         }
-        if (issue === "") {
-            const named = namedFid(namingText, [
-                ...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root]),
-            ]);
-            if (named !== null || branch.startsWith("feat/")) {
-                const recovered = recoverBranchFid(ctx.cwd, named === null ? branch : `feat/${named}`, tracker);
-                if (recovered.ok)
-                    issue = recovered.parsed.issueId ?? "";
-                if (named === null)
-                    checkout = recovered.ok ? "read" : "unnamed";
-            }
+        if (issue === "" && (fidWord !== null || branch.startsWith("feat/"))) {
+            const recovered = recoverBranchFid(ctx.cwd, fidWord === null ? branch : `feat/${fidWord}`, tracker);
+            if (recovered.ok)
+                issue = recovered.parsed.issueId ?? "";
+            if (fidWord === null)
+                checkout = recovered.ok ? "read" : "unnamed";
+            // A word that only its branch makes a feature id has no feature row: it names its issue.
+            else if (issue === "" && namedFid(namingText, roots) !== fidWord)
+                issue = issueIdOf(fidWord, tracker) ?? "";
         }
     }
     let namedBranch = null;
     if (workflow === "debug" || workflow === "ship") {
-        const { candidates } = parsePromptIssues(ctx.cwd, promptText, tracker);
-        const issues = [issue, ...candidates].filter((id) => id !== "");
-        const { named: parsed, sure } = workflow === "ship" && state.branch === undefined
-            ? shipPromptBranches(ctx.cwd, run.promptText, words, issues, tracker)
-            : {
-                named: parsePromptBranches(ctx.cwd, state.branch === undefined ? promptText : `branch=${state.branch}`),
-                sure: true,
-            };
         const own = `feat/${issue.toLowerCase()}-`;
-        // Without an issue, the checkout's feature branch is the only one that is the run's own.
-        const offered = sure
-            ? []
-            : branches.filter((name) => issue === "" ? name === branch && name.startsWith("feat/") : name.startsWith(own));
+        if (reading?.problem !== undefined) {
+            // Without an issue, the checkout's feature branch is the only one that is the run's own.
+            const offered = [...lookup.names].filter((name) => issue === "" ? name === branch && name.startsWith("feat/") : name.startsWith(own));
+            const prompted = [...reading.branches, ...reading.featured.filter(lookup.has)];
+            return askBranch(reading.problem, [...new Set([...prompted, ...offered])]);
+        }
+        const picks = reading?.picks ?? (state.branch === undefined ? undefined : [state.branch]);
+        const parsed = reading?.shared !== undefined
+            ? { status: "ok", branch: reading.shared }
+            : parsePromptBranches(ctx.cwd, picks?.map((b) => `branch=${b}`).join(" ") ?? promptText);
         if (parsed.status === "ambiguous")
-            return askBranch(`the prompt names more than one branch (${parsed.candidates.join(", ")})`, [
-                ...new Set([...parsed.candidates, ...offered]),
-            ]);
-        if (parsed.status === "ok" && !sure)
-            return askBranch(`the prompt has a word that is also a branch (${parsed.branch})`, [
-                ...new Set([parsed.branch, ...offered]),
-            ]);
+            return askBranch(`the prompt names more than one branch (${parsed.candidates.join(", ")})`, parsed.candidates);
         if (parsed.status === "missing") {
             // A branch that does not exist is not kept as the owner's answer.
             dropBranch();
-            if (workflow === "ship")
+            if (workflow === "ship" && lookup.onOrigin() !== null)
                 throw new CommandError(EXIT_START_SETUP, `branch ${parsed.branch} does not exist`);
             return askBranch(`branch ${parsed.branch} does not exist`, []);
         }
@@ -792,7 +772,7 @@ async function startFromPrompt(run) {
             cwd: ctx.cwd,
             tracker,
             issue,
-            prompt: namingText,
+            prompt: fidWord === null ? namingText : `feat/${fidWord}`,
             title: facts?.title ?? "",
             workflow,
             branch: namedBranch,
@@ -806,7 +786,7 @@ async function startFromPrompt(run) {
         log(found.hint);
         // A question holds no issue.
         Object.assign(out, { issueId: null, ref: null });
-        return ask("issue-reference", '**Action needed — Issue reference:** name the issue as #N, its key or its URL. Then say "continue".');
+        return askIssue();
     }
     if (found.kind === "no-free") {
         out.reason = `no free FID for ${found.minted}`;
@@ -822,8 +802,8 @@ async function startFromPrompt(run) {
     if (workflow === "ship" &&
         namedBranch === null &&
         belongsToAnotherIssue(branch, issue, tracker) &&
-        !branchExists(root, `feat/${fid}`)) {
-        const own = branches.filter((name) => name.startsWith(`feat/${issue.toLowerCase()}-`));
+        !lookup.has(`feat/${fid}`)) {
+        const own = [...new Set([...lookup.names, ...(lookup.onOrigin() ?? [])])].filter((name) => name.startsWith(`feat/${issue.toLowerCase()}-`));
         const none = own.length === 0 ? `, and ${issueRef(issue, tracker)} has no feature branch` : "";
         // A question holds no issue.
         Object.assign(out, {
@@ -834,7 +814,7 @@ async function startFromPrompt(run) {
             state: null,
             labels: [],
         });
-        return askBranch(`the checkout is on ${branch}, the branch of another issue${none}`, own);
+        return askBranch(`the checkout is on ${branch}, the branch of another issue, so ${branch} cannot be chosen here${none}`, own);
     }
     const month = resolveMonth(root, fid, undefined);
     const noIssueWarning = tracker !== "none" && issue === ""
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index 184dd14c5..0cd2eda29 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -287,7 +287,7 @@ function remoteHas(cwd, branch) {
  * refspec does not cover `dev`, leaving `origin/dev` stale, and a branch cut
  * from it silently builds against superseded work.
  */
-function fetchBranch(cwd, branch) {
+function fetchBranch(cwd, branch, failed = EXIT_FETCH) {
     const res = runGit(cwd, [
         "fetch",
         "origin",
@@ -295,9 +295,49 @@ function fetchBranch(cwd, branch) {
     ]);
     if (!res.ok) {
         const hint = isReadOnlyGitError(res.stderr) ? `\n${CODEX_WORKTREE_GUIDANCE}` : "";
-        throw new CommandError(EXIT_FETCH, `could not fetch origin ${branch}: ${res.stderr}${hint}`);
+        throw new CommandError(failed, `could not fetch origin ${branch}: ${res.stderr}${hint}`);
     }
 }
+/**
+ * The branches here and on `origin`, for one command. `names` holds the local and
+ * remote-tracking ones. `origin` is read at most once, with a time limit, and is null when
+ * it cannot be read. `has` fetches a branch that only `origin` has, and a failed fetch exits
+ * `failed`.
+ */
+export function branchLookup(cwd, failed) {
+    const refs = ["for-each-ref", "--format=%(refname)", "refs/heads", "refs/remotes/origin"];
+    const names = new Set(runGit(cwd, refs)
+        .stdout.split("\n")
+        .map((ref) => ref.replace(/^refs\/(?:heads|remotes\/origin)\//, ""))
+        .filter((name) => name !== "" && name !== "HEAD"));
+    let heads;
+    const onOrigin = () => {
+        if (heads !== undefined)
+            return heads;
+        const res = spawnSync("git", ["ls-remote", "--heads", "origin"], {
+            cwd,
+            encoding: "utf-8",
+            env: gitEnv(),
+            timeout: 15_000,
+        });
+        heads =
+            res.status === 0
+                ? res.stdout.split("\n").flatMap((line) => line.split("\trefs/heads/").slice(1))
+                : null;
+        return heads;
+    };
+    const here = (name) => names.has(name);
+    const has = (name) => {
+        if (here(name))
+            return true;
+        if (onOrigin()?.includes(name) !== true)
+            return false;
+        fetchBranch(cwd, name, failed);
+        names.add(name);
+        return true;
+    };
+    return { names, onOrigin, here, has };
+}
 /**
  * `fresh` with the start, commits and pushed list of a `run-commits` row laid over it:
  * the record a Stop removed. A commit that is not an ancestor of HEAD is dropped, and a
@@ -396,14 +436,12 @@ function openSharedRecord(root, checkout, fid, workflow, logDir) {
         throw busy("another run");
     return guarded.value;
 }
-/** Whether `branch` exists here or on `origin`; an unreadable `origin` counts as without it. */
-export const branchExists = (cwd, branch) => hasLocal(cwd, branch) || remoteHas(cwd, branch) === "yes";
 /** Ship's branch: the one the prompt names, else `feat/{fid}` when it exists, else the session's. */
 function shipBranch(root, fid, named, session) {
     if (named)
         return named;
     const feat = `feat/${fid}`;
-    if (branchExists(root, feat))
+    if (hasLocal(root, feat) || remoteHas(root, feat) === "yes")
         return feat;
     return isSharedBranch(session) || session === "" ? feat : session;
 }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 7b1c60a7a..5b8c60505 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -129,7 +129,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3269 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3268 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -141,8 +141,8 @@ flowchart LR
     nscripts_gate["gate<br/>103 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
-  n_bkit_core_engine_commands -->|728| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|635| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|729| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|634| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|275| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|213| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|175| n_bkit_core_engine_shared
@@ -299,7 +299,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_counters["counters<br/>69 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>78 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_fids["fids<br/>72 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_fids["fids<br/>69 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_issues["issues<br/>60 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_junit["junit<br/>49 symbols · 1 files"]
@@ -335,8 +335,8 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>93 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>204 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>100 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>203 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>103 symbols · 1 files"]
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
@@ -382,10 +382,10 @@ flowchart LR
   nvitest_workflows_fixture_ts["vitest.workflows-fixture.ts<br/>31 symbols · 1 files"]
   nvitest_workflows_start_fixture_ts["vitest.workflows-start-fixture.ts<br/>18 symbols · 1 files"]
   n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|131| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|130| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|84| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|75| n_bkit_core_engine_commands_workflow_open_decision
-  n_bkit_core_engine_commands_workflow_worktrees -->|64| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_worktrees -->|65| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|58| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_summary_findings -->|57| n_bkit_core_engine_commands_workflow_review_findings
@@ -411,12 +411,12 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_status -->|34| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|33| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_decisions -->|33| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_checks_tips_catalogue -->|32| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_issues
   n_bkit_core_engine_commands_workflow_context -->|31| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_plans -->|31| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_steps -->|29| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|29| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
@@ -428,7 +428,6 @@ flowchart LR
   n_bkit_core_engine_checks_before_repo -->|24| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_run_facts -->|24| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_workflow_plan_blocks
-  n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_checks_before_index -->|23| n_bkit_core_engine_checks_before_repo
@@ -442,6 +441,7 @@ flowchart LR
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_commands_workflow_review -->|21| n_bkit_core_engine_commands_workflow_review_findings
+  n_bkit_core_engine_commands_workflow_workflows -->|21| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_counters -->|20| n_bkit_core_engine_shared_settings
@@ -557,6 +557,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tasks -->|10| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_workflows -->|10| n_bkit_core_engine_commands_workflow_runtime
   n_bkit_core_engine_commands_workflow_workflows -->|10| n_bkit_core_engine_checks_status_holes
+  n_bkit_core_engine_commands_workflow_worktrees -->|10| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_antigravity -->|10| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_install_modules_claude -->|10| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_install_modules_codex -->|10| n_bkit_core_engine_install_modules_core
@@ -588,7 +589,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_test_proof -->|9| n_bkit_core_engine_commands_workflow_scrub_secrets
   n_bkit_core_engine_commands_workflow_test_proof -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
-  n_bkit_core_engine_commands_workflow_worktrees -->|9| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_antigravity -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_shared_package_roots
@@ -608,7 +608,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tasks -->|8| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_test_proof -->|8| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|8| n_bkit_core_engine_shared_branches
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_render_hosts
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_codex -->|8| n_bkit_core_engine_install_write
@@ -661,6 +660,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_shared_json
+  n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_shared_branches
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_opencode -->|7| n_bkit_core_engine_render_hosts
@@ -1078,7 +1078,7 @@ flowchart LR
   linkStyle 231 stroke:#59636eb3,stroke-width:3px
   linkStyle 232 stroke:#59636eb3,stroke-width:3px
   linkStyle 233 stroke:#59636eb3,stroke-width:3px
-  linkStyle 234 stroke:#59636eb3,stroke-width:3px
+  linkStyle 234 stroke:#59636e80,stroke-width:2px
   linkStyle 235 stroke:#59636e80,stroke-width:2px
   linkStyle 236 stroke:#59636e80,stroke-width:2px
   linkStyle 237 stroke:#59636e80,stroke-width:2px
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index ccde9c62e..7661700b6 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1385,3 +1385,5 @@
 {"schema":3,"ts":1798845069953,"firstTs":1798740041920,"updates":2,"kind":"deferral","key":"1282-smooth-run-settings-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-281-205007db","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-summary"},"references":["1282-smooth-run-settings","1282-smooth-run-settings-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-281-e3e09259"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a project without bkit's Codex module, `bkit check` says to remove `sandbox_mode = \"read-only\"` and run `bkit upgrade` for the `bkit` profile; the profile never arrives, and Codex is no longer read-only","description":"Closed as a duplicate: `1282-smooth-run-settings-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-281-e3e09259` holds the same finding and stays open. Its fix also needs the owner's recorded approval as a sensitive-file change. LOW build challenge finding at .bkit/core/engine/checks/after/host-permissions.ts:281: In a project without bkit's Codex module, `bkit check` says to remove `sandbox_mode = \"read-only\"` and run `bkit upgrade` for the `bkit` profile; the profile never arrives, and Codex is no longer read-only. Done when: without bkit's Codex module, a project file with only the older sandbox settings gets no advice to remove them and no promise of the `bkit` profile; with the module, today's advisory stays word for word. The failure row is closed, the changed check has the owner's recorded approval as a sensitive-file change, and `dist/` is rebuilt. The planned test `says that bkit left a project's older Codex sandbox settings alone` and the older-setting case of `flags a legacy sandbox_mode in the project Codex config` use projects without the module, so they need a takeover that adds a `bkit-*.toml` agent","source":".bkit/core/engine/checks/after/host-permissions.ts:281","status":"CLOSED"}
 {"schema":3,"ts":1798874479552,"firstTs":1798841147808,"updates":3,"kind":"deferral","key":"ship-start-drops-or-repeats-on-rare-branch-word-forms","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1004-workflows-one-start"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`workflows start` repeats the branch question for two clear answers, and a ship prompt misreads twelve rare forms of a branch word without a message","description":"The answers `B) feat/101-two` and `branch feat/101-two` name one branch, but the start asks the same question again. In a ship prompt, `hotfix-login,docs` without a space, `_hotfix-login_` and `~~hotfix-login~~` are not read as branch names, and ship goes on with the feature branch. `#101 not the claude/fix-export branch` does not count as ruling that branch out, because `the` stands between, and a name that itself ends in a punctuation mark is not found inside backticks. Seven more word forms around a branch name are not read as what they mean: `do not ship X`, `without X`, `against X`, `-> X`, `into our X`, `to X, then Y` and `switching to X`. Done when: both answers pick `feat/101-two`, and each of the twelve prompt forms ships the branch it means or asks the branch question.","source":".bkit/core/engine/commands/workflow/workflows.ts (`readAnswer`, `unwrapped`, `promptWords`)","status":"OPEN"}
 {"schema":3,"ts":1798874479557,"firstTs":1798874479557,"updates":1,"kind":"deferral","key":"ship-start-repeats-branch-name-in-feature-id","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1004-workflows-one-start"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`/bkit-ship hotfix-login` without an issue gets the feature id `hotfix-login-hotfix-login`","description":"When a ship prompt names a branch without a `/` and no issue, `workflows start` builds the feature id from the branch name and the prompt's words, so the name stands in it twice. Its plan folder, log folder and comments carry the doubled name. Done when: the prompt gets the feature id `hotfix-login`.","source":".bkit/core/engine/commands/workflow/workflows.ts (`featureText`, `startFromPrompt`)","status":"OPEN"}
+{"schema":3,"ts":1798881556277,"firstTs":1798831332808,"updates":2,"kind":"deferral","key":"1004-workflows-one-start-stale-issue-facts-after-other-answer","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1004-workflows-one-start"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`workflows start` takes the facts of the earlier issue when the owner picks another issue after exit 80","description":"Fixed in 1004-workflows-one-start: issue files written for another issue are removed before the new issue is read.","source":".bkit/core/engine/commands/workflow/workflows.ts (the `reuse` check before `fetchIssueForSession`)","status":"CLOSED"}
+{"schema":3,"ts":1798881556279,"firstTs":1798841147808,"updates":4,"kind":"deferral","key":"ship-start-drops-or-repeats-on-rare-branch-word-forms","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1004-workflows-one-start"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`workflows start` repeats the branch question for two clear answers to it","description":"The answers `B) feat/101-two` and `branch feat/101-two` name one branch, but the start asks the same question again. Done when: both answers pick `feat/101-two`.","source":".bkit/core/engine/commands/workflow/workflows.ts (`readAnswer`, `answeredBranch`)","status":"OPEN"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 95623ee6c..aad2affd6 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -732,3 +732,5 @@
 {"schema":3,"ts":1798876079281,"firstTs":1798876079281,"updates":1,"kind":"failure","key":"ship-adopts-checkout-branch-for-a-named-feature-without-a-row","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["1004-workflows-one-start",".bkit/core/engine/commands/workflow/workflows.ts"],"type":"issue","category":"correctness","severity":"LOW","summary":"`/bkit-ship 102-import-csv-report` from a checkout on another issue's feature branch ships that branch with only a warning","description":"The prompt names the feature id of issue 102, which has a log folder but no branch and no row in `.bkit/issues.jsonl`. The start then finds no issue for the run, so the question about the checkout's branch (key `ship-adopts-checkout-branch-of-another-issue`) does not apply, and ship continues with the branch of issue 101. With the row, ship asks. The verifier of attempt 7 saw it in a scratch repository.","remediation":"Compare the checkout's branch with the id that the named feature id starts with when the run has no issue.","status":"OPEN"}
 {"schema":3,"ts":1798877802102,"firstTs":1798877802102,"updates":1,"kind":"failure","key":"worktree-add-config-lock-in-parallel-starts","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1004-workflows-one-start",".bkit/core/engine/commands/workflow/worktrees.ts"],"type":"issue","category":"infra","severity":"MEDIUM","summary":"Two workflow starts for different issues at the same moment can fail because `git worktree add` cannot lock `.git/config`","description":"`git worktree add` sometimes stops with `could not lock config file .git/config` when several starts run at once. The reviewer of Build Challenge round 3 saw it in 3 of 6 paired starts on the #1004 branch and in 2 of 75 setups on the code before it, run three at a time. The setup code is unchanged by #1004; the samples are too small to say whether #1004 makes it more frequent. On the code before #1004 a second call recovered both times.","remediation":"Retry `git worktree add` a few times on this exact error, or hold one lock per repository around it.","status":"OPEN"}
 {"schema":3,"ts":1798877802105,"firstTs":1798877802105,"updates":1,"kind":"failure","key":"ship-asks-branch-again-for-an-open-run-from-another-issues-checkout","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1004-workflows-one-start",".bkit/core/engine/commands/workflow/workflows.ts"],"type":"issue","category":"correctness","severity":"LOW","summary":"An open ship run asks the branch question again when it is started again from the checkout of another issue","description":"A ship run of issue 102 is open on `claude/fix-export`. A new session starts `/bkit-ship #102` from a checkout on the `feat/` branch of issue 101, and the start asks which branch to ship, although the open run already has its branch. From `dev` the same call resumes without a question. Nothing wrong is shipped. The question came with the owner's answer Q140 A on #1004. The reviewer of Build Challenge round 3 saw it in a scratch repository.","remediation":"Skip the question when an open ship run of the feature already has a worktree and a branch.","status":"OPEN"}
+{"schema":3,"ts":1798885729066,"firstTs":1798885729066,"updates":1,"kind":"failure","key":"ship-lone-bare-number-asks-branch-not-issue-reference","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1004-workflows-one-start",".bkit/core/engine/audits/workflows/question-option-format.test.ts",".bkit/core/engine/commands/workflow/workflows.ts"],"type":"issue","category":"correctness","severity":"HIGH","summary":"`/bkit-ship 101` asks the branch question, so the test of the bare-number `Action needed` line fails","description":"The test `every workflow's Step 1 slug and bare-number stops show the Action needed line` expects `askKind` `issue-reference` for `/bkit-ship 101` and gets `branch-select`. It passes at a5c0516d2 and fails at 76e1e98e6. The ship rule that every other word gives the branch question conflicts with the bare-number rule in `.bkit/core/.bkit/workflows.md`.","remediation":"Decide which question a lone bare number gets in ship, then change either `readShipPrompt` or the test and the bare-number sentence of the doc.","status":"OPEN"}
+{"schema":3,"ts":1798896208208,"firstTs":1798885729066,"updates":2,"kind":"failure","key":"ship-lone-bare-number-asks-branch-not-issue-reference","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1004-workflows-one-start",".bkit/core/engine/audits/workflows/question-option-format.test.ts",".bkit/core/engine/commands/workflow/workflows.ts"],"type":"issue","category":"correctness","severity":"HIGH","summary":"`/bkit-ship 101` asks the branch question, so the test of the bare-number `Action needed` line fails","description":"The test `every workflow's Step 1 slug and bare-number stops show the Action needed line` expects `askKind` `issue-reference` for `/bkit-ship 101` and gets `branch-select`. It passes at a5c0516d2 and fails at 76e1e98e6. The ship rule that every other word gives the branch question conflicts with the bare-number rule in `.bkit/core/.bkit/workflows.md`.","remediation":"Done (Q154 B): on a wired tracker, ship asks the issue question when a bare number is the only word of the prompt and ship does not know it. The test passes unchanged.","status":"CLOSED"}
