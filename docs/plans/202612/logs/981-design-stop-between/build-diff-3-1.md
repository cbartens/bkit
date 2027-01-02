diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 2232ce972..d5fa60977 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -292,7 +292,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
 | **Artifact tree** | A subagent's artifact is asserted under the working directory its dispatch supplied: `{WORKTREE_PATH}` for every worktree-phase agent, ship's included. The subagent's reported path is not evidence: the working-directory line in the dispatch Context is prose, and agents have written to the main checkout despite it. design / plan additionally assert no `{FID}` artifact is left untracked in the main checkout before the close squash — an untracked file at the same path makes `git merge --squash` fail with `untracked working tree files would be overwritten`. |
 | **Main-checkout staging** | Every `git add` and every `git commit` that targets the main checkout carries an explicit pathspec. `add` alone is not enough: a pathspec-less `git commit` commits the whole index, sweeping in work a user staged themselves. Worktree-phase `git add -A` is unrestricted, because that tree holds only this feature's work. |
-| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git log --oneline origin/dev..dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: the workflow-created worktree and `feat/{FID}` go; then `syncLocalDev` fast-forwards a local `dev` that is only behind to the fetched `origin/dev` (`merge --ff-only` and a frozen install when the main checkout is on `dev`, else the pointer alone) and reports `localDev` and its line, never failing the close. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktrees.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
+| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git log --oneline origin/dev..dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push (a commit only the remote PR branch holds → exit 17, nothing pushed), then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: the workflow-created worktree and `feat/{FID}` go; then `syncLocalDev` fast-forwards a local `dev` that is only behind to the fetched `origin/dev` (`merge --ff-only` and a frozen install when the main checkout is on `dev`, else the pointer alone) and reports `localDev` and its line, never failing the close. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktrees.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
 
 ### `status.jsonl` — workflow state SoT
 
diff --git a/.bkit/core/engine/commands/workflow/branches-sync.test.ts b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
index 2d3bebb46..8d521bd2f 100644
--- a/.bkit/core/engine/commands/workflow/branches-sync.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
@@ -2664,4 +2664,87 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     expect(remoteHoldsDev(), again.err).toBe(true);
     expect(again.code, again.err).toBe(0);
   });
+
+  it("a --pr re-run after exit 81 keeps a commit that only the remote PR branch holds", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "push", "-q", "origin", `feat/${FID}`);
+    landOnDev(remote, { "docs/notes.md": "a later note\n" });
+    const base = tmp("gh-behind-theirs");
+    const git_ = `"${REAL_GIT}"`;
+    // GitHub refuses the merge until the remote branch contains dev, then squash-merges it.
+    const bin = stubBin({
+      gh: [
+        `case "$1 $2" in`,
+        `  "pr merge")`,
+        `    ${git_} -C "${remote}" merge-base --is-ancestor dev feat/${FID} || { echo "not mergeable" >&2; exit 1; }`,
+        `    ${git_} clone -q -b dev "${remote}" "${base}/c" && cd "${base}/c" && ${git_} merge -q --squash origin/feat/${FID} && ${git_} -c user.email=t@t -c user.name=t commit -qm "docs(${FID}): design DONE" && ${git_} push -q origin HEAD:dev && ${git_} rev-parse HEAD > "${base}/merged" ;;`,
+        `  "pr view") if [ -f "${base}/merged" ]; then printf '{"number":5,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"%s"}}\\n' "$(cat "${base}/merged")"; else echo '{"number":5,"state":"OPEN","baseRefName":"dev"}'; fi ;;`,
+        `esac`,
+      ].join("\n"),
+    });
+    const rerun = () =>
+      land(
+        repo,
+        { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(bin) },
+        "--pr=5",
+        `--branch=feat/${FID}`,
+      );
+
+    pushWaitsOnLock(repo);
+    const waited = await rerun();
+    expect(waited.code, waited.err).toBe(81);
+    fs.rmSync(path.join(repo, ".git", "hooks", "pre-push"));
+
+    // Someone else adds a commit to the PR branch while the run waits.
+    const other = tmp("theirs");
+    git(other, "clone", "-q", "-b", `feat/${FID}`, remote, ".");
+    git(other, "config", "user.email", "t@t");
+    git(other, "config", "user.name", "t");
+    commit(other, { "docs/theirs.md": "their note\n" }, "their commit");
+    git(other, "push", "-q", "origin", `feat/${FID}`);
+    const theirs = sha(other, "HEAD");
+
+    const again = await rerun();
+
+    expect(
+      git(remote, "merge-base", "--is-ancestor", theirs, `feat/${FID}`).ok,
+      `the remote branch lost ${theirs}: ${again.err}`,
+    ).toBe(true);
+    expect(again.code, again.err).toBe(17);
+    expect(causeOf(again.err)).toContain(`feat/${FID}`);
+  });
+
+  it("a --pr run with nothing to push does not push the PR branch", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "push", "-q", "origin", `feat/${FID}`);
+    const pushes = path.join(tmp("pushes"), "calls");
+    // git runs this hook on every push, also on one that updates nothing.
+    fs.writeFileSync(
+      path.join(repo, ".git", "hooks", "pre-push"),
+      `#!/bin/sh\necho push >> "${pushes}"\n`,
+      { mode: 0o755 },
+    );
+    const bin = stubBin({
+      gh: [
+        `case "$1 $2" in`,
+        `  "pr merge") echo "not mergeable" >&2; exit 1 ;;`,
+        `  "pr view") echo '{"number":5,"state":"OPEN","baseRefName":"dev"}' ;;`,
+        `esac`,
+      ].join("\n"),
+    });
+    const before = sha(remote, `feat/${FID}`);
+
+    const r = await land(
+      repo,
+      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(bin) },
+      "--pr=5",
+      `--branch=feat/${FID}`,
+    );
+
+    // Every merge is refused, and dev holds nothing the PR branch lacks.
+    expect(r.code, r.err).toBe(17);
+    expect(r.err).toContain("still not merged after 3 tries");
+    expect(fs.existsSync(pushes), r.err).toBe(false);
+    expect(sha(remote, `feat/${FID}`)).toBe(before);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index eac364c67..7c788b187 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -3391,10 +3391,17 @@ function landedCommit(
   return landing?.sha ?? null;
 }
 
-/** Whether the checkout `tree` holds a merge of origin/dev that `origin/{branch}` lacks. */
-function holdsUnpushedDevMerge(tree: string, branch: string, log: (m: string) => void): boolean {
-  const remote = `refs/remotes/${REMOTE}/${branch}`;
-  const fetched = runGit(tree, ["fetch", REMOTE, `+refs/heads/${branch}:${remote}`]);
+/**
+ * Whether the checkout `tree` holds a merge of origin/dev that `remote`, the
+ * tracking ref of `branch`, lacks. `fetched` is the fetch that updates `remote`.
+ */
+function holdsUnpushedDevMerge(
+  tree: string,
+  branch: string,
+  remote: string,
+  fetched: ReturnType<typeof runGit>,
+  log: (m: string) => void,
+): boolean {
   const merges = fetched.ok
     ? runGit(tree, ["rev-list", "--merges", "--parents", `${remote}..${branch}`])
     : fetched;
@@ -3412,8 +3419,9 @@ function holdsUnpushedDevMerge(tree: string, branch: string, log: (m: string) =>
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
  * the checkout holding it and push, so the PR carries dev's ledger rows. A merge
- * of dev the branch already holds, and the remote lacks, is pushed too. GitHub's
- * own branch update ignores `merge=union` and fails on the same conflict each time.
+ * of dev the branch already holds, and the remote lacks, is pushed too. Nothing
+ * is pushed over a commit that only the remote PR branch holds. GitHub's own
+ * branch update ignores `merge=union` and fails on the same conflict each time.
  */
 async function mergeDevIntoPrBranch(
   root: string,
@@ -3434,7 +3442,17 @@ async function mergeDevIntoPrBranch(
       EXIT_LAND_STOPPED,
       `merging ${UPSTREAM} into ${branch} stopped on a conflict outside docs/ and the ledgers — the PR stays open`,
     );
-  if (!m.merged && !holdsUnpushedDevMerge(tree, branch, log)) return;
+  const remote = `refs/remotes/${REMOTE}/${branch}`;
+  const fetched = runGit(tree, ["fetch", REMOTE, `+refs/heads/${branch}:${remote}`]);
+  if (!m.merged && !holdsUnpushedDevMerge(tree, branch, remote, fetched, log)) return;
+  // The fetch moves the ref `--force-with-lease` compares with, so the push alone would overwrite these commits.
+  if (!fetched.ok)
+    log(`git fetch of ${branch} failed — its remote commits are not checked: ${fetched.stderr}`);
+  else if (!runGit(tree, ["merge-base", "--is-ancestor", remote, branch]).ok)
+    throw new Stop(
+      EXIT_LAND_STOPPED,
+      `${REMOTE}/${branch} holds commits that ${branch} lacks — nothing pushed, the PR stays open; bring the remote commits into the checkout ${tree} (git merge ${REMOTE}/${branch}), then repeat the command`,
+    );
   const pushed = await pushBranch(tree, { mode: "feature" }, log);
   if (pushed.code !== EXIT.OK)
     throw pushStop(pushed, `push of ${branch} after merging ${DEV} failed`);
@@ -4420,7 +4438,7 @@ export const branchesCommand: CommandSpec = {
           "dev moved before every one of LAND_ATTEMPTS pushes, or the PR branch push failed (nothing landed)",
         [EXIT_FETCH_FAILED]: `git fetch ${REMOTE} ${DEV} failed (nothing landed)`,
         [EXIT_LAND_STOPPED]:
-          "a guard stopped the land: stray files, failed squash, staged non-doc files, canonical blob mismatch, no checkout holds the branch, PR not opened / not merged after LAND_ATTEMPTS tries, PR base not dev or unreadable (nothing landed; the PR stays open); or the merge commit cannot be read or is not on origin/dev, or the document is missing there",
+          "a guard stopped the land: stray files, failed squash, staged non-doc files, canonical blob mismatch, no checkout holds the branch, PR not opened / not merged after LAND_ATTEMPTS tries, PR base not dev or unreadable, the remote PR branch holds commits the local branch lacks (nothing landed; the PR stays open); or the merge commit cannot be read or is not on origin/dev, or the document is missing there",
         [EXIT_LANDED_UNVERIFIED]:
           "landed, with the commit and the document on origin/dev, but the body scan or transport cross-check failed, or the branch holds work origin/dev lacks",
         [EXIT_LOCK_LEFT]: "landed and audited, but the workflow lock file survived removal",
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 00faf91a5..bbdd4d9b3 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -82,3 +82,4 @@
 {"schema":3,"ts":1798882411606,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":24,"lastConfirmed":1798882411606}
 {"schema":3,"ts":1798882989366,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":25,"lastConfirmed":1798882989366}
 {"schema":3,"ts":1798883316288,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":26,"lastConfirmed":1798883316288}
+{"schema":3,"ts":1798884971656,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":27,"lastConfirmed":1798884971656}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index c77170f76..6faf596b4 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11059,7 +11059,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
 | **Artifact tree** | A subagent's artifact is asserted under the working directory its dispatch supplied: `{WORKTREE_PATH}` for every worktree-phase agent, ship's included. The subagent's reported path is not evidence: the working-directory line in the dispatch Context is prose, and agents have written to the main checkout despite it. design / plan additionally assert no `{FID}` artifact is left untracked in the main checkout before the close squash — an untracked file at the same path makes `git merge --squash` fail with `untracked working tree files would be overwritten`. |
 | **Main-checkout staging** | Every `git add` and every `git commit` that targets the main checkout carries an explicit pathspec. `add` alone is not enough: a pathspec-less `git commit` commits the whole index, sweeping in work a user staged themselves. Worktree-phase `git add -A` is unrestricted, because that tree holds only this feature's work. |
-| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git log --oneline origin/dev..dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: the workflow-created worktree and `feat/{FID}` go; then `syncLocalDev` fast-forwards a local `dev` that is only behind to the fetched `origin/dev` (`merge --ff-only` and a frozen install when the main checkout is on `dev`, else the pointer alone) and reports `localDev` and its line, never failing the close. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktrees.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
+| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git log --oneline origin/dev..dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push (a commit only the remote PR branch holds → exit 17, nothing pushed), then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: the workflow-created worktree and `feat/{FID}` go; then `syncLocalDev` fast-forwards a local `dev` that is only behind to the fetched `origin/dev` (`merge --ff-only` and a frozen install when the main checkout is on `dev`, else the pointer alone) and reports `localDev` and its line, never failing the close. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktrees.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
 ```
 
 ### tracker-writes-are-best-effort
diff --git a/.bkit/version b/.bkit/version
index 5bfaf855a..dcf192cd0 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "630d9ad446f974c6a59aeda71208438bbcd9b48c368bcb8599a7580d64f1dde7",
     ".bkit/prompts.md": "c75159cb854f96c293088e013747713c71ee2da76952b903950167e2243e8db0",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "d1707c399f2b084c56bfcd2ca37c495c8bc1901414084a84199cd62227dd544f",
+    ".bkit/workflows.md": "053b347509bcb1ee98c96fab3b0aa88dfe7c2780f10c79e7215003d634bebbd5",
     ".bkit/README.md": "dd9ae748c358bb9385196cbae48f4d50c4d51db6906a6a655085510246dea167",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index fa15edfa1..c34354657 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -292,7 +292,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
 | **Artifact tree** | A subagent's artifact is asserted under the working directory its dispatch supplied: `{WORKTREE_PATH}` for every worktree-phase agent, ship's included. The subagent's reported path is not evidence: the working-directory line in the dispatch Context is prose, and agents have written to the main checkout despite it. design / plan additionally assert no `{FID}` artifact is left untracked in the main checkout before the close squash — an untracked file at the same path makes `git merge --squash` fail with `untracked working tree files would be overwritten`. |
 | **Main-checkout staging** | Every `git add` and every `git commit` that targets the main checkout carries an explicit pathspec. `add` alone is not enough: a pathspec-less `git commit` commits the whole index, sweeping in work a user staged themselves. Worktree-phase `git add -A` is unrestricted, because that tree holds only this feature's work. |
-| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git log --oneline origin/dev..dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: the workflow-created worktree and `feat/{FID}` go; then `syncLocalDev` fast-forwards a local `dev` that is only behind to the fetched `origin/dev` (`merge --ff-only` and a frozen install when the main checkout is on `dev`, else the pointer alone) and reports `localDev` and its line, never failing the close. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktrees.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
+| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git log --oneline origin/dev..dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push (a commit only the remote PR branch holds → exit 17, nothing pushed), then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: the workflow-created worktree and `feat/{FID}` go; then `syncLocalDev` fast-forwards a local `dev` that is only behind to the fetched `origin/dev` (`merge --ff-only` and a frozen install when the main checkout is on `dev`, else the pointer alone) and reports `localDev` and its line, never failing the close. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktrees.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
 
 ### `status.jsonl` — workflow state SoT
 
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 6834d3995..1550efaee 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -2802,10 +2802,11 @@ function landedCommit(root, o, merged) {
         .find((c) => titles.includes(c.subject) && holdsDoc(c.sha));
     return landing?.sha ?? null;
 }
-/** Whether the checkout `tree` holds a merge of origin/dev that `origin/{branch}` lacks. */
-function holdsUnpushedDevMerge(tree, branch, log) {
-    const remote = `refs/remotes/${REMOTE}/${branch}`;
-    const fetched = runGit(tree, ["fetch", REMOTE, `+refs/heads/${branch}:${remote}`]);
+/**
+ * Whether the checkout `tree` holds a merge of origin/dev that `remote`, the
+ * tracking ref of `branch`, lacks. `fetched` is the fetch that updates `remote`.
+ */
+function holdsUnpushedDevMerge(tree, branch, remote, fetched, log) {
     const merges = fetched.ok
         ? runGit(tree, ["rev-list", "--merges", "--parents", `${remote}..${branch}`])
         : fetched;
@@ -2822,8 +2823,9 @@ function holdsUnpushedDevMerge(tree, branch, log) {
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
  * the checkout holding it and push, so the PR carries dev's ledger rows. A merge
- * of dev the branch already holds, and the remote lacks, is pushed too. GitHub's
- * own branch update ignores `merge=union` and fails on the same conflict each time.
+ * of dev the branch already holds, and the remote lacks, is pushed too. Nothing
+ * is pushed over a commit that only the remote PR branch holds. GitHub's own
+ * branch update ignores `merge=union` and fails on the same conflict each time.
  */
 async function mergeDevIntoPrBranch(root, branch, log) {
     const tree = branchTree(root, branch);
@@ -2834,8 +2836,15 @@ async function mergeDevIntoPrBranch(root, branch, log) {
     const m = mergeDevDocs(tree, { branch, generate: false }, log);
     if (m.code !== EXIT.OK)
         throw new Stop(EXIT_LAND_STOPPED, `merging ${UPSTREAM} into ${branch} stopped on a conflict outside docs/ and the ledgers — the PR stays open`);
-    if (!m.merged && !holdsUnpushedDevMerge(tree, branch, log))
+    const remote = `refs/remotes/${REMOTE}/${branch}`;
+    const fetched = runGit(tree, ["fetch", REMOTE, `+refs/heads/${branch}:${remote}`]);
+    if (!m.merged && !holdsUnpushedDevMerge(tree, branch, remote, fetched, log))
         return;
+    // The fetch moves the ref `--force-with-lease` compares with, so the push alone would overwrite these commits.
+    if (!fetched.ok)
+        log(`git fetch of ${branch} failed — its remote commits are not checked: ${fetched.stderr}`);
+    else if (!runGit(tree, ["merge-base", "--is-ancestor", remote, branch]).ok)
+        throw new Stop(EXIT_LAND_STOPPED, `${REMOTE}/${branch} holds commits that ${branch} lacks — nothing pushed, the PR stays open; bring the remote commits into the checkout ${tree} (git merge ${REMOTE}/${branch}), then repeat the command`);
     const pushed = await pushBranch(tree, { mode: "feature" }, log);
     if (pushed.code !== EXIT.OK)
         throw pushStop(pushed, `push of ${branch} after merging ${DEV} failed`);
@@ -3691,7 +3700,7 @@ export const branchesCommand = {
             exitCodes: {
                 [EXIT_PUSH_FAILED]: "dev moved before every one of LAND_ATTEMPTS pushes, or the PR branch push failed (nothing landed)",
                 [EXIT_FETCH_FAILED]: `git fetch ${REMOTE} ${DEV} failed (nothing landed)`,
-                [EXIT_LAND_STOPPED]: "a guard stopped the land: stray files, failed squash, staged non-doc files, canonical blob mismatch, no checkout holds the branch, PR not opened / not merged after LAND_ATTEMPTS tries, PR base not dev or unreadable (nothing landed; the PR stays open); or the merge commit cannot be read or is not on origin/dev, or the document is missing there",
+                [EXIT_LAND_STOPPED]: "a guard stopped the land: stray files, failed squash, staged non-doc files, canonical blob mismatch, no checkout holds the branch, PR not opened / not merged after LAND_ATTEMPTS tries, PR base not dev or unreadable, the remote PR branch holds commits the local branch lacks (nothing landed; the PR stays open); or the merge commit cannot be read or is not on origin/dev, or the document is missing there",
                 [EXIT_LANDED_UNVERIFIED]: "landed, with the commit and the document on origin/dev, but the body scan or transport cross-check failed, or the branch holds work origin/dev lacks",
                 [EXIT_LOCK_LEFT]: "landed and audited, but the workflow lock file survived removal",
             },
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 0446dccba..10a861c2f 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -379,7 +379,7 @@ flowchart LR
   nscripts_ci["scripts/ci<br/>41 symbols · 6 files"]
   nscripts_gate["scripts/gate<br/>103 symbols · 4 files"]
   nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
-  n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_branches -->|135| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|124| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|84| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|75| n_bkit_core_engine_commands_workflow_open_decision
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 4fa51facc..26295fdff 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1383,3 +1383,7 @@
 {"schema":3,"ts":1798881950783,"firstTs":1798881950783,"updates":1,"kind":"deferral","key":"981-repeated-landing-keeps-workflow-failed","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["981-design-stop-between"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Repeating `bkit branches land` after the Failure Path lands the document, but the run's last row on `dev` stays `workflow-failed` and the failure label stays","description":"Found by the manager's landing review of the 981-design-stop-between build, and older than that build. The Failure Path writes the `workflow-failed` row and the `bkit:failed` label before a person repeats the landing, and the repeat changes neither. Done when: a repeated landing leaves the run recorded as done and its failure label removed.","source":".bkit/core/engine/commands/workflow/branches.ts","status":"OPEN"}
 {"schema":3,"ts":1798883321990,"firstTs":1798883321990,"updates":1,"kind":"deferral","key":"981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3785-e6bb8150","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["981-design-stop-between"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"When the PR merged but the fetch after it failed, the printed repeat command starts a new landing instead of finishing the merged one","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:3785: When the PR merged but the fetch after it failed, the printed repeat command starts a new landing instead of finishing the merged one. Done when: After a merge that this call saw succeed, the printed command carries `--pr={number}` and `--merged-sha={commit}` of that merge, or no repeat command is printed. Stops without a landing print the same command as now.","source":".bkit/core/engine/commands/workflow/branches.ts:3785","status":"OPEN"}
 {"schema":3,"ts":1798883321993,"firstTs":1798883321993,"updates":1,"kind":"deferral","key":"981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3620-ff2acfb0","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["981-design-stop-between"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The shell quotes in the printed repeat command stop the failure scrub from redacting it, so a landing that stops in **Failure Path** puts the lock token in the committed stderr file and the tracker comment","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:3620: The shell quotes in the printed repeat command stop the failure scrub from redacting it, so a landing that stops in **Failure Path** puts the lock token in the committed stderr file and the tracker comment. Done when: `scrubSecrets` redacts a `token=` value that is wrapped in single or double quotes, and removes the checkout path in its shell-quoted form too. The command that `branches land` prints on stderr is unchanged, so it still runs as printed.","source":".bkit/core/engine/commands/workflow/branches.ts:3620","status":"OPEN"}
+{"schema":3,"ts":1798890433646,"firstTs":1798890433646,"updates":1,"kind":"deferral","key":"981-repeat-command-keeps-wrong-merged-sha","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["981-design-stop-between"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"After an exit 17 for a wrong merge commit, the command to repeat that `bkit branches land` prints carries the same wrong `--merged-sha`","description":"Found by the manager's landing review of the 981-design-stop-between build. The message says that `--merged-sha` has to be the real merge commit, but the printed command copies the flags of the call, so running it as printed stops with exit 17 again. Done when: after this stop, the printed command does not carry the wrong value.","source":".bkit/core/engine/commands/workflow/branches.ts","status":"OPEN"}
+{"schema":3,"ts":1798890433650,"firstTs":1798890433650,"updates":1,"kind":"deferral","key":"981-wrong-merged-sha-with-old-document-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["981-design-stop-between"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A second run of `bkit branches land` with a wrong merge commit that is on `dev` still exits 18 while `dev` holds the old document","description":"Found by the manager's landing review of the 981-design-stop-between build, and older than that build. The commit is on `origin/dev` and a document of that name is there, so the exit 17 check passes, and exit 18 counts as landed although `dev` holds the older version. Changing what this case exits with needs the owner's word. Done when: the owner has decided, and a wrong merge commit with an old document on `dev` ends as decided.","source":".bkit/core/engine/commands/workflow/branches.ts","status":"OPEN"}
+{"schema":3,"ts":1798890433654,"firstTs":1798879416885,"updates":2,"kind":"deferral","key":"981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3604-ff2acfb0","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["981-design-stop-between","981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3620-ff2acfb0"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The shell quotes in the printed repeat command stop the failure scrub from redacting it, so a landing that stops in **Failure Path** puts the lock token in the committed stderr file and the tracker comment","description":"Closed as a duplicate: `981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3620-ff2acfb0` holds the same finding and stays open. LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:3604: The shell quotes in the printed repeat command stop the failure scrub from redacting it, so a landing that stops in **Failure Path** puts the lock token in the committed stderr file and the tracker comment. Done when: `scrubSecrets` redacts a `token=` value that is wrapped in single or double quotes, and removes the checkout path in its shell-quoted form too. The command that `branches land` prints on stderr is unchanged, so it still runs as printed.","source":".bkit/core/engine/commands/workflow/branches.ts:3604","status":"CLOSED"}
+{"schema":3,"ts":1798890433655,"firstTs":1798879416881,"updates":2,"kind":"deferral","key":"981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3757-e6bb8150","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["981-design-stop-between","981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3785-e6bb8150"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"When the PR merged but the fetch after it failed, the printed repeat command starts a new landing instead of finishing the merged one","description":"Closed as a duplicate: `981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3785-e6bb8150` holds the same finding and stays open. LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:3757: When the PR merged but the fetch after it failed, the printed repeat command starts a new landing instead of finishing the merged one. Done when: After a merge that this call saw succeed, the printed command carries `--pr={number}` and `--merged-sha={commit}` of that merge, or no repeat command is printed. Stops without a landing print the same command as now.","source":".bkit/core/engine/commands/workflow/branches.ts:3757","status":"CLOSED"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index d73d1dd3b..e3e97184b 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -717,3 +717,6 @@
 {"schema":3,"ts":1798843719394,"firstTs":1798843719394,"updates":1,"kind":"failure","key":"gate-changed-does-not-run-the-rules-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["scripts/gate/bkit-gate-changed.mjs","#1400"],"status":"OPEN","severity":"LOW","category":"testing","summary":"`bkit:gate:changed` does not run `bkit:test:rules`, so a landing on local `dev` can turn a rule test red without any gate of the build noticing","description":"Seen on 1 January 2027: the landing of #1400 left a rule test red on `dev`, found by hand and repaired in e7b4a864d. The full suite before a push and CI run the rule tests, so the fault shows only then. Until the gate covers it, run `pnpm run bkit:test:rules` at each local landing."}
 {"schema":3,"ts":1798877694137,"firstTs":1798877694137,"updates":1,"kind":"failure","key":"lock-wait-tests-write-into-outer-lock-status-file","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-6"},"references":[".bkit/core/engine/commands/land.test.ts",".bkit/core/engine/commands/workflow/branches-sync.test.ts",".bkit/core/engine/commands/land.ts","981-design-stop-between"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The tests that fake a tests-lock wait in a landing also write that wait into the status file of the `bkit tests red` or `bkit tests green` run around them, so the run is recorded as `gave-up` with 0 test time","description":"`bkit tests green` sets `LOCAL_STACK_LOCK_STATUS_FILE` for `bkit:test:file`, and Vitest passes it to the code under test. `checkLanding` forwards its gate's status to that file, so a fixture gate that writes `outcome=gave-up` reaches the outer run. Seen on 2 January 2027 in docs/plans/202612/logs/981-design-stop-between/status.jsonl: the `test-span` rows of `land.test.ts` and `branches-sync.test.ts` say `gave-up`, `testMs` 0 and `lockWaitMs` 0 although both files ran and passed, while the row of `workflow-shape.test.ts` says `acquired`. Pass or fail is not affected, because a wait also needs exit 75, and the lock script unsets the variable for the gates it wraps. Cause read from the code and the rows, not reproduced in isolation.","remediation":"Unset `LOCAL_STACK_LOCK_STATUS_FILE` for every test worker in `vitest.setup.ts`, as it already does for the `GIT_*` variables."}
 {"schema":3,"ts":1798882022477,"firstTs":1798882022477,"updates":1,"kind":"failure","key":"land-pr-fetch-before-push-defeats-force-with-lease","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-6"},"references":[".bkit/core/engine/commands/workflow/branches.ts","981-design-stop-between"],"category":"correctness","severity":"MEDIUM","status":"OPEN","summary":"`bkit branches land` can overwrite commits that only the remote PR branch holds, because it refreshes the remote-tracking ref just before a `--force-with-lease` push","description":"`landPr` (a call without `--pr`) and `holdsUnpushedDevMerge` (a `--pr` re-run whose branch holds an unpushed merge of `dev`) fetch `origin/{branch}` into its tracking ref, and `pushBranch` then pushes with a bare `--force-with-lease`. Git compares the remote with that fresh ref, so a commit someone else added to the PR branch no longer refuses the push and is replaced. Neither place checks that `origin/{branch}` is an ancestor of the local branch. Read in the code on 2 January 2027, not reproduced.","remediation":"After the fetch, stop with the existing exit 17 when `origin/{branch}` is not an ancestor of the local branch, in both places."}
+{"schema":3,"ts":1798884981782,"firstTs":1798882022477,"updates":2,"kind":"failure","key":"land-pr-fetch-before-push-defeats-force-with-lease","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/commands/workflow/branches.ts","981-design-stop-between"],"category":"correctness","severity":"MEDIUM","status":"OPEN","summary":"`bkit branches land` without `--pr` can overwrite commits that only the remote PR branch holds, because `landPr` refreshes the remote-tracking ref just before a `--force-with-lease` push","description":"`landPr` (a call without `--pr`) fetches `origin/{branch}` into its tracking ref, and `pushBranch` then pushes with a bare `--force-with-lease`. Git compares the remote with that fresh ref, so a commit someone else added to the PR branch no longer refuses the push and is replaced. Nothing there checks that `origin/{branch}` is an ancestor of the local branch. A repeated call without `--pr` takes this path too, also after an exit 17 that names such commits. Read in the code on 2 January 2027, not reproduced. The place older than the 981-design-stop-between build is the only one left: Task 9 of that build added the check to the retry that merges `dev` into the PR branch.","remediation":"Decide how `landPr` tells a commit of another person from a branch that bkit rebased, because a rebased branch is not a descendant of its remote copy either. Then stop with the existing exit 17 in the first case."}
+{"schema":3,"ts":1798890433871,"firstTs":1798890433871,"updates":1,"kind":"failure","key":"land-pr-failed-fetch-then-push-overwrites-remote-commit","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/commands/workflow/branches.ts","981-design-stop-between"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"A `bkit branches land --pr` re-run can overwrite a commit that only the remote PR branch holds when its fetch of the branch fails and the push right after it succeeds","description":"An earlier run stopped with exit 17 and left `refs/remotes/origin/{branch}` at the other person's commit. In a later run the merge of `dev` is new, the fetch of the branch fails, so `mergeDevIntoPrBranch` logs that the remote commits are not checked and goes on. If the push then succeeds, its `--force-with-lease` compares the remote with the ref that already holds the other commit, and replaces it. Read in the code on 2 January 2027, not reproduced.","remediation":"When the fetch fails, compare the local branch with the tracking ref that is already there, and stop with the existing exit 17 when that ref is not an ancestor."}
+{"schema":3,"ts":1798890433875,"firstTs":1798882022477,"updates":3,"kind":"failure","key":"land-pr-fetch-before-push-defeats-force-with-lease","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/commands/workflow/branches.ts","981-design-stop-between"],"category":"correctness","severity":"MEDIUM","status":"OPEN","summary":"`bkit branches land` without `--pr` overwrites commits that only the remote PR branch holds, because `landPr` refreshes the remote-tracking ref just before a `--force-with-lease` push","description":"`landPr` (a call without `--pr`) fetches `origin/{branch}` into its tracking ref, and `pushBranch` then pushes with a bare `--force-with-lease`. Git compares the remote with that fresh ref, so a commit someone else added to the PR branch no longer refuses the push and is replaced. Nothing there checks that `origin/{branch}` is an ancestor of the local branch. An independent reviewer reproduced it on 2 January 2027, with the code of `dev` and with that of the 981-design-stop-between build: a landing without `--pr` exits 0 and the commit that only the remote branch held is lost (trial `h1`). A repeated call without `--pr` takes this path too, also after an exit 17 that names such commits. This place is older than that build. Task 9 of the build added the check only to the retry that merges `dev` into the PR branch.","remediation":"This fix needs its own decision. The same simple stop (exit 17 when `origin/{branch}` is not an ancestor of the local branch) would also refuse a branch that was rewritten after its push (trial `h6`), which has to keep landing or get another way through. It would also refuse a branch updated with GitHub's `Update branch` button (trial `h5`), where stopping is right."}
