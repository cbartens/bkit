diff --git a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
index 08a4abe62..1fd81bffe 100644
--- a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
@@ -455,9 +455,10 @@ describe("bkit-plan.md close run again after its landing", () => {
       prNumber: 7,
     });
     // A commit that is not on origin/dev, or does not hold the doc, proves no landing.
-    // 18: the branch comparison fails. 3: the commit holds no status file to audit.
+    // 17: the commit is not on origin/dev. 3: the commit is on origin/dev, and holds no
+    // status file to audit.
     for (const [sha, status] of [
-      [branchTip, 18],
+      [branchTip, 17],
       [fx.devBefore, 3],
     ] as const) {
       const wrong = rerun(fx, { args: `--pr=7 --merged-sha=${sha}`, env });
diff --git a/.bkit/core/engine/commands/workflow/branches-sync.test.ts b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
index fad8fb7f0..2d3bebb46 100644
--- a/.bkit/core/engine/commands/workflow/branches-sync.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
@@ -2562,4 +2562,106 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     expect(unverified.code, unverified.err).toBe(18);
     expect(unverified.err).not.toMatch(/\bbranches\s+land\b/);
   });
+
+  /** stderr without the printed command, which carries every flag of the call again. */
+  const causeOf = (err: string) => err.replace(repeatOf(err) ?? "", "");
+  /** `--pr=5` with a merge commit passed back, and a `gh` that cannot be asked about the PR. */
+  const landGiven = (repo: string, merged: string) =>
+    land(
+      repo,
+      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(stubBin({ gh: "exit 4" })) },
+      "--pr=5",
+      `--merged-sha=${merged}`,
+      `--branch=feat/${FID}`,
+    );
+  const designDoc = `docs/plans/${M}/${FID}-design.md`;
+  const statusFile = `docs/plans/${M}/logs/${FID}/status.jsonl`;
+
+  it("does not report a landing when the merged commit's document is missing on origin/dev", async () => {
+    // A branch commit never merged, then the tip of dev, which does not hold the document.
+    // The first message may name the commit or the document; the second only lacks the document.
+    const cases: [string, (given: string) => RegExp][] = [
+      [`feat/${FID}`, (given) => new RegExp(`${designDoc}|${given.slice(0, 7)}`)],
+      ["origin/dev", () => new RegExp(designDoc)],
+    ];
+    for (const [ref, named] of cases) {
+      const { repo } = fixture();
+      const given = sha(repo, ref);
+      const r = await landGiven(repo, given);
+      expect(r.code, `${ref}: ${r.err}`).toBe(17);
+      const cause = causeOf(r.err);
+      expect(cause, ref).toMatch(named(given));
+      expect(cause, ref).toContain("--merged-sha");
+      expect(cause, ref).toMatch(/merge commit/i);
+      expect(read(repo, statusFile), ref).not.toContain('"type":"close-transport"');
+    }
+  });
+
+  it("does not report a landing when the merge commit is not on origin/dev", async () => {
+    const { repo } = fixture();
+    git(repo, "checkout", "-q", "dev");
+    commit(repo, { [designDoc]: "# older design\n" }, "an earlier design");
+    git(repo, "push", "-q", "origin", "dev");
+    git(repo, "checkout", "-q", `feat/${FID}`);
+    // This commit also fails the body scan and the transport cross-check; neither may answer first.
+    commit(
+      repo,
+      {
+        [statusFile]:
+          '{"type":"runtime-resolved","runtimeGithubCli":false,"runtimeDevPushes":false}\n',
+      },
+      "late\n\nci [skip ci]",
+    );
+    // The branch tip, then a commit that cannot be read.
+    for (const given of [sha(repo, "HEAD"), "0".repeat(40)]) {
+      const r = await landGiven(repo, given);
+      expect(r.code, `${given}: ${r.err}`).toBe(17);
+      const cause = causeOf(r.err);
+      expect(cause).toContain(given.slice(0, 7));
+      expect(cause).toContain("--merged-sha");
+      expect(cause).toMatch(/merge commit/i);
+      expect(read(repo, statusFile)).not.toContain('"type":"close-transport"');
+    }
+  });
+
+  it("a --pr re-run after exit 81 pushes the merge of dev that the first run committed", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "push", "-q", "origin", `feat/${FID}`);
+    landOnDev(remote, { "docs/notes.md": "a later note\n" });
+    const devMoved = sha(remote, "dev");
+    const base = tmp("gh-behind");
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
+    const remoteHoldsDev = () =>
+      git(remote, "merge-base", "--is-ancestor", devMoved, `feat/${FID}`).ok;
+
+    pushWaitsOnLock(repo);
+    const waited = await rerun();
+    expect(waited.code, waited.err).toBe(81);
+    expect(git(repo, "merge-base", "--is-ancestor", devMoved, `feat/${FID}`).ok).toBe(true);
+    expect(remoteHoldsDev()).toBe(false);
+
+    fs.rmSync(path.join(repo, ".git", "hooks", "pre-push"));
+    const again = await rerun();
+
+    expect(remoteHoldsDev(), again.err).toBe(true);
+    expect(again.code, again.err).toBe(0);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 35eb63f4a..eac364c67 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -3391,9 +3391,28 @@ function landedCommit(
   return landing?.sha ?? null;
 }
 
+/** Whether the checkout `tree` holds a merge of origin/dev that `origin/{branch}` lacks. */
+function holdsUnpushedDevMerge(tree: string, branch: string, log: (m: string) => void): boolean {
+  const remote = `refs/remotes/${REMOTE}/${branch}`;
+  const fetched = runGit(tree, ["fetch", REMOTE, `+refs/heads/${branch}:${remote}`]);
+  const merges = fetched.ok
+    ? runGit(tree, ["rev-list", "--merges", "--parents", `${remote}..${branch}`])
+    : fetched;
+  if (!merges.ok) {
+    log(`cannot tell whether ${branch} holds an unpushed merge of ${DEV}: ${merges.stderr}`);
+    return false;
+  }
+  // A line is the merge, its first parent, then the merged parents.
+  return merges.stdout
+    .split("\n")
+    .flatMap((line) => line.split(" ").slice(2))
+    .some((p) => runGit(tree, ["merge-base", "--is-ancestor", p, UPSTREAM]).ok);
+}
+
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
- * the checkout holding it and push, so the PR carries dev's ledger rows. GitHub's
+ * the checkout holding it and push, so the PR carries dev's ledger rows. A merge
+ * of dev the branch already holds, and the remote lacks, is pushed too. GitHub's
  * own branch update ignores `merge=union` and fails on the same conflict each time.
  */
 async function mergeDevIntoPrBranch(
@@ -3415,11 +3434,11 @@ async function mergeDevIntoPrBranch(
       EXIT_LAND_STOPPED,
       `merging ${UPSTREAM} into ${branch} stopped on a conflict outside docs/ and the ledgers — the PR stays open`,
     );
-  if (!m.merged) return;
+  if (!m.merged && !holdsUnpushedDevMerge(tree, branch, log)) return;
   const pushed = await pushBranch(tree, { mode: "feature" }, log);
   if (pushed.code !== EXIT.OK)
     throw pushStop(pushed, `push of ${branch} after merging ${DEV} failed`);
-  log(`merged ${UPSTREAM} into ${branch} and pushed it`);
+  log(`pushed ${branch} with its merge of ${UPSTREAM}`);
 }
 
 /**
@@ -3671,12 +3690,25 @@ async function landVerb(ctx: RunContext): Promise<number> {
 
     const fetched = fetchDev(root).ok;
 
-    // The audit: canonical docs on origin/dev, the landed body clean, the transport recorded.
-    const docs = canonicalDocs(root, landed.sha, workflow, month, fid);
-    const main = `docs/plans/${month}/${fid}-${workflow}.md`;
-    const missing = [main, ...docs].filter(
-      (d) => !runGit(root, ["cat-file", "-e", `${UPSTREAM}:${d}`]).ok,
-    );
+    // Nothing landed unless dev holds the commit and the doc. origin/dev answers, except
+    // when the fetch after this call's own push failed: a fetch refspec that omits dev
+    // leaves origin/dev behind that push, so the commit the server accepted answers.
+    const devRef = !fetched && landed.pushAttempts > 0 ? landed.sha : UPSTREAM;
+    const doc = `docs/plans/${month}/${fid}-${workflow}.md`;
+    const cause = !runGit(root, ["merge-base", "--is-ancestor", landed.sha, devRef]).ok
+      ? `commit ${landed.sha} is not on ${UPSTREAM}, or cannot be read`
+      : !runGit(root, ["cat-file", "-e", `${devRef}:${doc}`]).ok
+        ? `${doc} is missing ${devRef === UPSTREAM ? `on ${UPSTREAM}` : `in the pushed commit ${landed.sha}`}`
+        : null;
+    if (cause !== null) {
+      const hint =
+        mergedSha === undefined
+          ? ""
+          : `; the value of --merged-sha has to be the real merge commit of PR ${pr}`;
+      throw new Stop(EXIT_LAND_STOPPED, `${cause}${hint}`);
+    }
+
+    // The audit: the landed body clean, the transport recorded.
     const token = bodySkipToken(root, landed.sha);
     if (token === undefined)
       throw new Stop(EXIT_LANDED_UNVERIFIED, `post-close body scan errored on ${landed.sha}`);
@@ -3700,11 +3732,6 @@ async function landVerb(ctx: RunContext): Promise<number> {
         EXIT_LANDED_UNVERIFIED,
         `landed commit ${landed.sha} inherited a CI-suppression token in its body`,
       );
-    if (missing.length)
-      throw new Stop(
-        EXIT_LANDED_UNVERIFIED,
-        `canonical ${workflow} missing on ${UPSTREAM}: ${missing.join(", ")}`,
-      );
     // With an earlier landing the branch is gone, so there is nothing to compare.
     const notLanded = already !== null ? [] : notOnDev(root, branch);
     if (notLanded.length) {
@@ -4393,9 +4420,9 @@ export const branchesCommand: CommandSpec = {
           "dev moved before every one of LAND_ATTEMPTS pushes, or the PR branch push failed (nothing landed)",
         [EXIT_FETCH_FAILED]: `git fetch ${REMOTE} ${DEV} failed (nothing landed)`,
         [EXIT_LAND_STOPPED]:
-          "a guard stopped the land: stray files, failed squash, staged non-doc files, canonical blob mismatch, no checkout holds the branch, PR not opened / not merged after LAND_ATTEMPTS tries, PR base not dev or unreadable (nothing landed; the PR stays open)",
+          "a guard stopped the land: stray files, failed squash, staged non-doc files, canonical blob mismatch, no checkout holds the branch, PR not opened / not merged after LAND_ATTEMPTS tries, PR base not dev or unreadable (nothing landed; the PR stays open); or the merge commit cannot be read or is not on origin/dev, or the document is missing there",
         [EXIT_LANDED_UNVERIFIED]:
-          "landed, but the body scan, transport cross-check or canonical-on-dev check failed",
+          "landed, with the commit and the document on origin/dev, but the body scan or transport cross-check failed, or the branch holds work origin/dev lacks",
         [EXIT_LOCK_LEFT]: "landed and audited, but the workflow lock file survived removal",
       },
       run: landVerb,
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 74cc6636b..959581444 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -77,3 +77,4 @@
 {"schema":3,"ts":1798878099353,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":19,"lastConfirmed":1798878099353}
 {"schema":3,"ts":1798879045160,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":20,"lastConfirmed":1798879045160}
 {"schema":3,"ts":1798879414107,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":21,"lastConfirmed":1798879414107}
+{"schema":3,"ts":1798881708662,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":22,"lastConfirmed":1798881708662}
diff --git a/DETAILS.md b/DETAILS.md
index 1039c355c..00fc57514 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3204 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3205 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 1ecf27615..6834d3995 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -2802,9 +2802,27 @@ function landedCommit(root, o, merged) {
         .find((c) => titles.includes(c.subject) && holdsDoc(c.sha));
     return landing?.sha ?? null;
 }
+/** Whether the checkout `tree` holds a merge of origin/dev that `origin/{branch}` lacks. */
+function holdsUnpushedDevMerge(tree, branch, log) {
+    const remote = `refs/remotes/${REMOTE}/${branch}`;
+    const fetched = runGit(tree, ["fetch", REMOTE, `+refs/heads/${branch}:${remote}`]);
+    const merges = fetched.ok
+        ? runGit(tree, ["rev-list", "--merges", "--parents", `${remote}..${branch}`])
+        : fetched;
+    if (!merges.ok) {
+        log(`cannot tell whether ${branch} holds an unpushed merge of ${DEV}: ${merges.stderr}`);
+        return false;
+    }
+    // A line is the merge, its first parent, then the merged parents.
+    return merges.stdout
+        .split("\n")
+        .flatMap((line) => line.split(" ").slice(2))
+        .some((p) => runGit(tree, ["merge-base", "--is-ancestor", p, UPSTREAM]).ok);
+}
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
- * the checkout holding it and push, so the PR carries dev's ledger rows. GitHub's
+ * the checkout holding it and push, so the PR carries dev's ledger rows. A merge
+ * of dev the branch already holds, and the remote lacks, is pushed too. GitHub's
  * own branch update ignores `merge=union` and fails on the same conflict each time.
  */
 async function mergeDevIntoPrBranch(root, branch, log) {
@@ -2816,12 +2834,12 @@ async function mergeDevIntoPrBranch(root, branch, log) {
     const m = mergeDevDocs(tree, { branch, generate: false }, log);
     if (m.code !== EXIT.OK)
         throw new Stop(EXIT_LAND_STOPPED, `merging ${UPSTREAM} into ${branch} stopped on a conflict outside docs/ and the ledgers — the PR stays open`);
-    if (!m.merged)
+    if (!m.merged && !holdsUnpushedDevMerge(tree, branch, log))
         return;
     const pushed = await pushBranch(tree, { mode: "feature" }, log);
     if (pushed.code !== EXIT.OK)
         throw pushStop(pushed, `push of ${branch} after merging ${DEV} failed`);
-    log(`merged ${UPSTREAM} into ${branch} and pushed it`);
+    log(`pushed ${branch} with its merge of ${UPSTREAM}`);
 }
 /**
  * The PR close (the dev push was refused): commit the roadmap row on the branch
@@ -3003,10 +3021,23 @@ async function landVerb(ctx) {
         if (typeof landed === "number")
             return landed;
         const fetched = fetchDev(root).ok;
-        // The audit: canonical docs on origin/dev, the landed body clean, the transport recorded.
-        const docs = canonicalDocs(root, landed.sha, workflow, month, fid);
-        const main = `docs/plans/${month}/${fid}-${workflow}.md`;
-        const missing = [main, ...docs].filter((d) => !runGit(root, ["cat-file", "-e", `${UPSTREAM}:${d}`]).ok);
+        // Nothing landed unless dev holds the commit and the doc. origin/dev answers, except
+        // when the fetch after this call's own push failed: a fetch refspec that omits dev
+        // leaves origin/dev behind that push, so the commit the server accepted answers.
+        const devRef = !fetched && landed.pushAttempts > 0 ? landed.sha : UPSTREAM;
+        const doc = `docs/plans/${month}/${fid}-${workflow}.md`;
+        const cause = !runGit(root, ["merge-base", "--is-ancestor", landed.sha, devRef]).ok
+            ? `commit ${landed.sha} is not on ${UPSTREAM}, or cannot be read`
+            : !runGit(root, ["cat-file", "-e", `${devRef}:${doc}`]).ok
+                ? `${doc} is missing ${devRef === UPSTREAM ? `on ${UPSTREAM}` : `in the pushed commit ${landed.sha}`}`
+                : null;
+        if (cause !== null) {
+            const hint = mergedSha === undefined
+                ? ""
+                : `; the value of --merged-sha has to be the real merge commit of PR ${pr}`;
+            throw new Stop(EXIT_LAND_STOPPED, `${cause}${hint}`);
+        }
+        // The audit: the landed body clean, the transport recorded.
         const token = bodySkipToken(root, landed.sha);
         if (token === undefined)
             throw new Stop(EXIT_LANDED_UNVERIFIED, `post-close body scan errored on ${landed.sha}`);
@@ -3026,8 +3057,6 @@ async function landVerb(ctx) {
             ctx.log(`close-transport row not written — the main checkout is never written to; shape=${landed.shape} sha=${landed.sha} scan=${scanResult}`);
         if (token)
             throw new Stop(EXIT_LANDED_UNVERIFIED, `landed commit ${landed.sha} inherited a CI-suppression token in its body`);
-        if (missing.length)
-            throw new Stop(EXIT_LANDED_UNVERIFIED, `canonical ${workflow} missing on ${UPSTREAM}: ${missing.join(", ")}`);
         // With an earlier landing the branch is gone, so there is nothing to compare.
         const notLanded = already !== null ? [] : notOnDev(root, branch);
         if (notLanded.length) {
@@ -3662,8 +3691,8 @@ export const branchesCommand = {
             exitCodes: {
                 [EXIT_PUSH_FAILED]: "dev moved before every one of LAND_ATTEMPTS pushes, or the PR branch push failed (nothing landed)",
                 [EXIT_FETCH_FAILED]: `git fetch ${REMOTE} ${DEV} failed (nothing landed)`,
-                [EXIT_LAND_STOPPED]: "a guard stopped the land: stray files, failed squash, staged non-doc files, canonical blob mismatch, no checkout holds the branch, PR not opened / not merged after LAND_ATTEMPTS tries, PR base not dev or unreadable (nothing landed; the PR stays open)",
-                [EXIT_LANDED_UNVERIFIED]: "landed, but the body scan, transport cross-check or canonical-on-dev check failed",
+                [EXIT_LAND_STOPPED]: "a guard stopped the land: stray files, failed squash, staged non-doc files, canonical blob mismatch, no checkout holds the branch, PR not opened / not merged after LAND_ATTEMPTS tries, PR base not dev or unreadable (nothing landed; the PR stays open); or the merge commit cannot be read or is not on origin/dev, or the document is missing there",
+                [EXIT_LANDED_UNVERIFIED]: "landed, with the commit and the document on origin/dev, but the body scan or transport cross-check failed, or the branch holds work origin/dev lacks",
                 [EXIT_LOCK_LEFT]: "landed and audited, but the workflow lock file survived removal",
             },
             run: landVerb,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index cc75b66b4..0446dccba 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -129,7 +129,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3204 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3205 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -291,7 +291,7 @@ flowchart LR
       n_bkit_core_engine_commands_tips["tips<br/>4 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>27 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_branches["branches<br/>168 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_branches["branches<br/>169 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>31 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
@@ -379,7 +379,7 @@ flowchart LR
   nscripts_ci["scripts/ci<br/>41 symbols · 6 files"]
   nscripts_gate["scripts/gate<br/>103 symbols · 4 files"]
   nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
-  n_bkit_core_engine_commands_workflow_branches -->|133| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|124| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|84| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|75| n_bkit_core_engine_commands_workflow_open_decision
