diff --git a/.bkit/core/engine/commands/workflow/branches-sync.test.ts b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
index 8d521bd2f..b4c099aeb 100644
--- a/.bkit/core/engine/commands/workflow/branches-sync.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
@@ -2714,6 +2714,74 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     expect(causeOf(again.err)).toContain(`feat/${FID}`);
   });
 
+  it("a re-run without --pr after exit 81 pushes the merge of dev past the skip-token hook", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "push", "-q", "origin", `feat/${FID}`);
+    // dev gains a doc, so the retry merges it, and a code file, which CI has to check.
+    landOnDev(remote, { "docs/notes.md": "a later note\n", "src.txt": "code from dev\n" });
+    const devMoved = sha(remote, "dev");
+    protectDev(remote);
+    const base = tmp("gh-reuse");
+    const git_ = `"${REAL_GIT}"`;
+    // PR 5 is already open. GitHub refuses the merge until the remote branch contains dev, then
+    // squash-merges it onto the protected dev.
+    const bin = stubBin({
+      gh: [
+        `case "$1 $2" in`,
+        `  "pr list") echo '[{"number":5,"url":"u","title":"t","state":"OPEN","baseRefName":"dev"}]' ;;`,
+        `  "pr merge")`,
+        `    ${git_} -C "${remote}" merge-base --is-ancestor dev feat/${FID} || { echo "not mergeable" >&2; exit 1; }`,
+        `    ${git_} clone -q -b dev "${remote}" "${base}/c" && cd "${base}/c" && ${git_} merge -q --squash origin/feat/${FID} && ${git_} -c user.email=t@t -c user.name=t commit -qm "docs(${FID}): design DONE" && ${git_} push -q origin HEAD:refs/heads/gh-merge && ${git_} -C "${remote}" update-ref refs/heads/dev "$(${git_} rev-parse HEAD)" && ${git_} rev-parse HEAD > "${base}/merged" ;;`,
+        `  "pr view") if [ -f "${base}/merged" ]; then printf '{"number":5,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"%s"}}\\n' "$(cat "${base}/merged")"; else echo '{"number":5,"state":"OPEN","baseRefName":"dev"}'; fi ;;`,
+        `esac`,
+      ].join("\n"),
+    });
+    const rerun = () =>
+      land(
+        repo,
+        { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(bin) },
+        "--issue=12",
+        `--branch=feat/${FID}`,
+      );
+    const remoteHoldsDev = () =>
+      git(remote, "merge-base", "--is-ancestor", devMoved, `feat/${FID}`).ok;
+    // As the shipped pre-push hook does with a PR open: a [skip ci] HEAD is refused when the push
+    // changes code. While `busy` exists, the push of a merge commit waits on the tests lock.
+    const busy = path.join(base, "busy");
+    write(base, "busy", "");
+    fs.writeFileSync(
+      path.join(repo, ".git", "hooks", "pre-push"),
+      [
+        "#!/bin/sh",
+        "while read -r _ new ref old; do",
+        '  [ "$ref" = refs/heads/dev ] && continue',
+        `  if [ -f "${busy}" ] && git rev-parse -q --verify "$new^2" >/dev/null; then ${LOCK_WAIT}; exit 1; fi`,
+        '  case "$(git log -1 --format=%B "$new")" in *"[skip ci]"*) ;; *) continue ;; esac',
+        '  case "$old" in *[!0]*) since=$old ;; *) since=origin/dev ;; esac',
+        '  if git diff --name-only "$since" "$new" | grep -qvE \'^(docs/|\\.bkit/issues\\.jsonl$)\'; then',
+        '    echo "[pre-push] BLOCKED: HEAD carries a CI-suppressing token and the push changes code" >&2; exit 1',
+        "  fi",
+        "done",
+        "exit 0",
+        "",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+
+    const waited = await rerun();
+    expect(waited.code, waited.err).toBe(81);
+    expect(git(repo, "merge-base", "--is-ancestor", devMoved, `feat/${FID}`).ok).toBe(true);
+    expect(remoteHoldsDev()).toBe(false);
+
+    fs.rmSync(busy);
+    const again = await rerun();
+
+    expect({ code: again.code, remoteHoldsDev: remoteHoldsDev() }, again.err).toEqual({
+      code: 0,
+      remoteHoldsDev: true,
+    });
+  });
+
   it("a --pr run with nothing to push does not push the PR branch", async () => {
     const { repo, remote } = fixture();
     git(repo, "push", "-q", "origin", `feat/${FID}`);
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 7c788b187..5461f2e48 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -3465,7 +3465,9 @@ async function mergeDevIntoPrBranch(
  * an empty body. A merge that does not land on an open PR → merge dev into its
  * branch locally, push, and try again, with backoff, LAND_ATTEMPTS tries in all; then stop with
  * the PR left open. gh missing → EXIT.USE_MCP with what to create / merge; re-run
- * with `--pr` (and `--merged-sha` once merged).
+ * with `--pr` (and `--merged-sha` once merged). The roadmap commit carries
+ * `[skip ci]` unless the branch holds a merge of dev that the remote lacks: the
+ * push then takes dev's code with it, so CI has to run on its head.
  */
 async function landPr(
   ctx: RunContext,
@@ -3488,12 +3490,16 @@ async function landPr(
         EXIT_LAND_STOPPED,
         `no checkout has ${o.branch} checked out — the PR close commits the roadmap row on it; nothing landed`,
       );
-    runGit(tree, [
+    const remote = `refs/remotes/${REMOTE}/${o.branch}`;
+    const fetched = runGit(tree, [
       "fetch",
       REMOTE,
       DEV_REFSPEC,
-      `+refs/heads/${o.branch}:refs/remotes/${REMOTE}/${o.branch}`,
+      `+refs/heads/${o.branch}:${remote}`,
     ]);
+    // The fetch fails while the remote has no such branch, and then there is no merge to compare.
+    const carriesDevMerge =
+      fetched.ok && holdsUnpushedDevMerge(tree, o.branch, remote, fetched, ctx.log);
     appendFeature(tree, { workflow: o.workflow, fid: o.fid }, ctx.log);
     commitBookkeeping(
       {
@@ -3502,7 +3508,7 @@ async function landPr(
         fid: o.fid,
         scope: "core",
         mode: "commit-allow-empty",
-        message: `docs(${o.fid}): ${o.workflow} roadmap update bkit [skip ci]`,
+        message: `docs(${o.fid}): ${o.workflow} roadmap update bkit${carriesDevMerge ? "" : " [skip ci]"}`,
       },
       ctx.log,
     );
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f5b6b0dbe..d863ef471 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -87,3 +87,4 @@
 {"schema":3,"ts":1798891215064,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":29,"lastConfirmed":1798891215064}
 {"schema":3,"ts":1798892131439,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":30,"lastConfirmed":1798892131439}
 {"schema":3,"ts":1798892708075,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":31,"lastConfirmed":1798892708075}
+{"schema":3,"ts":1798893666039,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":32,"lastConfirmed":1798893666039}
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 1550efaee..1467e35aa 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -2856,7 +2856,9 @@ async function mergeDevIntoPrBranch(root, branch, log) {
  * an empty body. A merge that does not land on an open PR → merge dev into its
  * branch locally, push, and try again, with backoff, LAND_ATTEMPTS tries in all; then stop with
  * the PR left open. gh missing → EXIT.USE_MCP with what to create / merge; re-run
- * with `--pr` (and `--merged-sha` once merged).
+ * with `--pr` (and `--merged-sha` once merged). The roadmap commit carries
+ * `[skip ci]` unless the branch holds a merge of dev that the remote lacks: the
+ * push then takes dev's code with it, so CI has to run on its head.
  */
 async function landPr(ctx, root, o) {
     let prNumber = o.pr;
@@ -2864,12 +2866,15 @@ async function landPr(ctx, root, o) {
         const tree = branchTree(root, o.branch);
         if (tree === null)
             throw new Stop(EXIT_LAND_STOPPED, `no checkout has ${o.branch} checked out — the PR close commits the roadmap row on it; nothing landed`);
-        runGit(tree, [
+        const remote = `refs/remotes/${REMOTE}/${o.branch}`;
+        const fetched = runGit(tree, [
             "fetch",
             REMOTE,
             DEV_REFSPEC,
-            `+refs/heads/${o.branch}:refs/remotes/${REMOTE}/${o.branch}`,
+            `+refs/heads/${o.branch}:${remote}`,
         ]);
+        // The fetch fails while the remote has no such branch, and then there is no merge to compare.
+        const carriesDevMerge = fetched.ok && holdsUnpushedDevMerge(tree, o.branch, remote, fetched, ctx.log);
         appendFeature(tree, { workflow: o.workflow, fid: o.fid }, ctx.log);
         commitBookkeeping({
             root: tree,
@@ -2877,7 +2882,7 @@ async function landPr(ctx, root, o) {
             fid: o.fid,
             scope: "core",
             mode: "commit-allow-empty",
-            message: `docs(${o.fid}): ${o.workflow} roadmap update bkit [skip ci]`,
+            message: `docs(${o.fid}): ${o.workflow} roadmap update bkit${carriesDevMerge ? "" : " [skip ci]"}`,
         }, ctx.log);
         const stray = (git(tree, ["diff", "--name-only", `${UPSTREAM}...${o.branch}`]) ?? "")
             .split("\n")
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 306685fa8..2187e0538 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1398,3 +1398,4 @@
 {"schema":3,"ts":1798892711623,"firstTs":1798892711623,"updates":1,"kind":"deferral","key":"981-design-stop-between-challenge-out-of-goal-bkit-core-engine-commands-workflow-branches-ts-3454-41a10980","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["981-design-stop-between"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"After the new exit 17 for remote-only commits, following its advice with `--pr` puts a code file from the PR branch on `dev`, because only a call without `--pr` checks that the close carries documents alone","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:3454: After the new exit 17 for remote-only commits, following its advice with `--pr` puts a code file from the PR branch on `dev`, because only a call without `--pr` checks that the close carries documents alone. Done when: A `branches land --pr={n}` call whose PR is still open stops with the existing exit 17 and names the files when the PR branch, local or as fetched from `origin`, carries a file that `CLOSE_DOCS` does not allow. It does so before it pushes the branch, merges the PR or prints the merge step for the GitHub MCP. A PR that holds only documents and ledgers lands as it does now, and a PR that is already merged is still finished.. Tests: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `a --pr re-run stops when a merged remote commit brings a non-doc file to dev` fails on exit 0 with `src/app.ts` on the remote `dev`","remediation":"A `branches land --pr={n}` call whose PR is still open stops with the existing exit 17 and names the files when the PR branch, local or as fetched from `origin`, carries a file that `CLOSE_DOCS` does not allow. It does so before it pushes the branch, merges the PR or prints the merge step for the GitHub MCP. A PR that holds only documents and ledgers lands as it does now, and a PR that is already merged is still finished.","source":".bkit/core/engine/commands/workflow/branches.ts:3454","status":"OPEN"}
 {"schema":3,"ts":1798892758503,"firstTs":1798883321993,"updates":2,"kind":"deferral","key":"981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3620-ff2acfb0","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["981-design-stop-between","981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3638-ff2acfb0"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The shell quotes in the printed repeat command stop the failure scrub from redacting it, so a landing that stops in **Failure Path** puts the lock token in the committed stderr file and the tracker comment","description":"Closed as a duplicate: `981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3638-ff2acfb0` holds the same finding and stays open. LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:3620: The shell quotes in the printed repeat command stop the failure scrub from redacting it, so a landing that stops in **Failure Path** puts the lock token in the committed stderr file and the tracker comment. Done when: `scrubSecrets` redacts a `token=` value that is wrapped in single or double quotes, and removes the checkout path in its shell-quoted form too. The command that `branches land` prints on stderr is unchanged, so it still runs as printed.","source":".bkit/core/engine/commands/workflow/branches.ts:3620","status":"CLOSED"}
 {"schema":3,"ts":1798892758509,"firstTs":1798883321990,"updates":2,"kind":"deferral","key":"981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3785-e6bb8150","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["981-design-stop-between","981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3803-e6bb8150"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"When the PR merged but the fetch after it failed, the printed repeat command starts a new landing instead of finishing the merged one","description":"Closed as a duplicate: `981-design-stop-between-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3803-e6bb8150` holds the same finding and stays open. LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:3785: When the PR merged but the fetch after it failed, the printed repeat command starts a new landing instead of finishing the merged one. Done when: After a merge that this call saw succeed, the printed command carries `--pr={number}` and `--merged-sha={commit}` of that merge, or no repeat command is printed. Stops without a landing print the same command as now.","source":".bkit/core/engine/commands/workflow/branches.ts:3785","status":"CLOSED"}
+{"schema":3,"ts":1798893576486,"firstTs":1798893576486,"updates":1,"kind":"deferral","key":"981-roadmap-commit-keeps-skip-token-after-failed-fetch","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["981-design-stop-between"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A `bkit branches land` re-run without `--pr` still puts a `[skip ci]` commit on an unpushed merge of `dev` when its fetch of the branch fails","description":"`landPr` asks `holdsUnpushedDevMerge` only when its fetch worked. After exit 81, a re-run whose fetch fails keeps `[skip ci]` in the roadmap commit. If the network is back before the push, the pre-push hook refuses that push while the PR is open and `dev` brought code. It needs a second, rare failure after the first stop. Read in the code, not reproduced. Done when: a re-run after such a stop gets the merge of `dev` onto the remote branch.","source":".bkit/core/engine/commands/workflow/branches.ts","status":"OPEN"}
