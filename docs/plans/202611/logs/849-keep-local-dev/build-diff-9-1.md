diff --git a/.bkit/cli.md b/.bkit/cli.md
index 6b6989e93..d2843f5d5 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -94,7 +94,7 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 | `force-build` | workflow | **`--fid`** **`--file`** **`--workflow`** `--label` `--open-pr` `--title-set` | Force a full CI build: put [force build] on the open PR's title, then push an empty marker commit (once per run). |
 | `rebase` | workflow | `--log-file` `--sentinel` `--file` | Drive a rebase to completion, auto-resolving ledger (union), lockfile (regenerate), generated-register (take the target's copy, rebuild after), embedded generated-block (take the target's block, merge the rest, rebuild after) and install-record (merge entry by entry, the target's value where both changed) and the feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/`, `{FID}-plan.md`; take the target's copy) conflicts; refuse and abort on anything else. |
 | `sync-dev` | by hand | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
-| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. |
+| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose branch is gone and whose landing is on origin/dev pushes nothing: it audits and reports that landing. |
 | `anchor-stamp` | workflow | **`--file`** **`--base-sha`** `--base-ref` `--design` | Put a <!-- bkit:anchor --> block recording the base commit and bkit release on top of a design/plan doc or audit report (idempotent). |
 | `anchor-read` | by hand | **`--file`** `--field` `--against` `--against-dev-base` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 1099d559e..69f22a209 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -94,7 +94,7 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 | `force-build` | workflow | **`--fid`** **`--file`** **`--workflow`** `--label` `--open-pr` `--title-set` | Force a full CI build: put [force build] on the open PR's title, then push an empty marker commit (once per run). |
 | `rebase` | workflow | `--log-file` `--sentinel` `--file` | Drive a rebase to completion, auto-resolving ledger (union), lockfile (regenerate), generated-register (take the target's copy, rebuild after), embedded generated-block (take the target's block, merge the rest, rebuild after) and install-record (merge entry by entry, the target's value where both changed) and the feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/`, `{FID}-plan.md`; take the target's copy) conflicts; refuse and abort on anything else. |
 | `sync-dev` | by hand | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
-| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. |
+| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose branch is gone and whose landing is on origin/dev pushes nothing: it audits and reports that landing. |
 | `anchor-stamp` | workflow | **`--file`** **`--base-sha`** `--base-ref` `--design` | Put a <!-- bkit:anchor --> block recording the base commit and bkit release on top of a design/plan doc or audit report (idempotent). |
 | `anchor-read` | by hand | **`--file`** `--field` `--against` `--against-dev-base` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 202ebcdb6..a087bc2c4 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -144,6 +144,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
   - `bkit workflows handover --flush` (ship Failure Path) / `--push` from `dev` / `main` / detached (design / plan / build / debug Failure Path): `chore({FID}): {phase} FAILED bkit [skip ci]`; `--push` refused → tree keeps it; `--flush` → `ship-failed/{FID}` PR (a branch left on origin by an earlier attempt is merged into the record, gated by the landing gate before the branch push, and its open PR reused). From a `dev` / `main` / detached checkout only the run's own record is carried (§ Failure Path), then handed back.
   - `bkit roadmap mirror`: build / debug; an attempt that committed nothing never counts as mirrored.
   - `bkit branches land` reads `RUNTIME_DEVPUSHES` from the run's `runtime-resolved` row (no row → fresh detect). It picks the default `{BRANCH}` (`true` → `feat/{FID}`, `false` → the current branch) and gates only what surrounds the landing: stray-artifact check, local `dev` fast-forward, worktree + `feat/{FID}` teardown.
+  - A `bkit branches land` re-run without `--pr` whose `{BRANCH}` is gone looks on the fetched `origin/dev` for the newest `docs({FID}): {phase} DONE bkit [skip ci]` commit that holds the canonical doc. Found → nothing is pushed, and that landing is audited, cleaned up after and reported (`shape: local`, `transport: git`; there is no branch content to compare, and a worktree still present is kept). None → exit 17. A failed fetch → exit 10, and an unreadable history → exit 17; neither claims a landing.
 - **PR-mode design / plan closes must push before `bkit prs open`:** PR creation and `gh pr merge` act on the remote, so a close commit that is only committed locally never enters the PR and never reaches `dev`. The direct push lands one commit built off `origin/dev` and is unaffected; the PR branch produces two local commits (`chore({FID}): close-workflow` carrying the `status.jsonl` rows and close telemetry, then `docs({FID}): {phase} roadmap update` carrying `.bkit/issues.jsonl` + `docs/roadmap.md`) and needs an explicit `bkit branches push --mode=feature` to publish them. The push sits after the stray guard, so nothing unvetted is published, and before `bkit prs open --existing=reuse`. The build / debug close already pushes the feature branch. Leaving the push out silently loses every design / plan close on the PR path.
 - **`bkit workflows close` runs in the worktree, before the squash, in both close modes:** the `workflow-done` row and the telemetry rows ride the `chore({FID}): close-workflow` commit on `feat/{FID}`, so the squash (direct push) or the PR carries them to `dev`. `status.jsonl` and `.bkit/stats.jsonl` are `merge=union`, so the squash concatenates them with `dev`'s copies.
 - **`[skip ci]` scope:** deliberate `bkit [skip ci]` on docs-only commit subjects is the CI-minutes convention and stays. The defect it is confused with is a squash merge whose default body concatenates the head branch's commit subjects and so inherits a token. That is why `bkit prs scan-body` scans the body only, and why every close passes an explicit `--body ""`.
diff --git a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
index 3d72f2782..c2f47d79a 100644
--- a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
@@ -110,7 +110,13 @@ function initFixture(
 function runClose(
   workflow: "design" | "plan",
   repo: string,
-  opts: { fid?: string; issue?: string; env?: Record<string, string>; json?: boolean } = {},
+  opts: {
+    fid?: string;
+    issue?: string;
+    env?: Record<string, string>;
+    json?: boolean;
+    cwd?: string;
+  } = {},
 ): { status: number | null; stdout: string; stderr: string } {
   const FID = opts.fid ?? DEFAULT_FID;
   const script = landLine(workflow)
@@ -124,7 +130,7 @@ function runClose(
   expect(script).not.toMatch(/\{[A-Z_]+\}/);
   // The worktree is the cwd the orchestrator runs the close from; the line cds to the main checkout.
   const res = spawnSync("bash", ["-c", opts.json ? `${script} --json` : script], {
-    cwd: path.join(repo, ".worktrees", FID),
+    cwd: opts.cwd ?? path.join(repo, ".worktrees", FID),
     encoding: "utf-8",
     env: { ...process.env, BKIT_RUNTIME: "LOCAL", ...opts.env },
   });
@@ -278,6 +284,45 @@ describe.each(["design", "plan"] as const)("bkit-%s.md local close squash", (wor
     expect(fs.existsSync(path.join(fx.repo, ".worktrees", FID))).toBe(false);
     expect(git(fx.repo, "status", "--porcelain", "--", "src/app.ts")).toBe("M src/app.ts");
   });
+
+  it("a second run of the land line after its landing reports the landing and exits 0", () => {
+    const fx = initFixture(workflow);
+    const first = runClose(workflow, fx.repo, { json: true });
+    expect(first.status, first.stderr).toBe(0);
+    const { landedSha } = JSON.parse(first.stdout) as { landedSha: string };
+    // A command stopped during the local dev sync leaves this: landed, branch and worktree gone.
+    expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toBe("");
+    expect(fs.existsSync(path.join(fx.repo, ".worktrees", FID))).toBe(false);
+    // Another landing follows, so the dev tip is no longer the commit this run has to report.
+    const other = path.join(path.dirname(fx.repo), "other");
+    const remote = path.join(path.dirname(fx.repo), "remote.git");
+    execFileSync("git", ["clone", "-q", "-b", "dev", remote, other]);
+    git(other, "config", "user.email", "t@t.t");
+    git(other, "config", "user.name", "t");
+    write(path.join(other, "src/later.ts"), "export {};\n");
+    git(other, "add", "-A");
+    git(other, "commit", "-q", "-m", "a later landing");
+    git(other, "push", "-q", "origin", "dev");
+    const devAfter = remoteDev(fx.repo);
+    expect(devAfter).not.toBe(landedSha);
+
+    const res = runClose(workflow, fx.repo, { json: true, cwd: fx.repo });
+
+    expect(`${res.stdout}\n${res.stderr}`).not.toContain("nothing landed");
+    expect(res.status, res.stderr).toBe(0);
+    expect(JSON.parse(res.stdout)).toMatchObject({ canonicalRef: "origin/dev", landedSha });
+    expect(remoteDev(fx.repo)).toBe(devAfter);
+
+    // A feature with no branch and no landing on origin/dev is still stopped.
+    const never = runClose(workflow, fx.repo, {
+      fid: "998-never-landed",
+      issue: "998",
+      cwd: fx.repo,
+    });
+
+    expect(never.status, never.stderr).toBe(17);
+    expect(remoteDev(fx.repo)).toBe(devAfter);
+  });
 });
 
 describe("bkit-design.md close with no issue", () => {
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 881cc6cc2..7015868b0 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -3196,6 +3196,10 @@ export function restoreBranchRows(dir: string, branch: string): void {
   }
 }
 
+/** The subject of a design / plan landing on dev: the direct close's commit and the PR merge. */
+const landSubject = (o: { workflow: string; fid: string }) =>
+  `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
+
 /**
  * Build the close in `dir`, a detached origin/dev checkout: squash `branch` with
  * -X ours, put back ledger rows the squash dropped, check only docs came and the
@@ -3251,7 +3255,7 @@ function buildClose(
       scope: "core",
       mode: "commit-allow-empty",
       squashOf: o.branch,
-      message: `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`,
+      message: landSubject(o),
     },
     ctx.log,
   );
@@ -3302,6 +3306,58 @@ async function landDirect(
   }
 }
 
+/**
+ * True when `branch` names no commit here. A git failure reads false: it is no
+ * proof that the branch is gone.
+ */
+function branchGone(root: string, branch: string): boolean {
+  if (branch === "") return false;
+  const res = runGit(root, ["rev-parse", "-q", "--verify", `${branch}^{commit}`]);
+  return !res.ok && res.stderr === "";
+}
+
+/**
+ * The newest landing of this `workflow` and `fid` on a freshly fetched origin/dev
+ * whose tree holds the canonical doc; null when there is none. An unfetched or
+ * unreadable origin/dev stops the run, as neither answers whether it landed.
+ */
+function earlierLanding(
+  root: string,
+  o: { workflow: string; fid: string; month: string; branch: string },
+): Landed | null {
+  if (!fetchDev(root).ok)
+    throw new Stop(
+      EXIT_FETCH_FAILED,
+      `git fetch ${REMOTE} ${DEV} failed — ${o.branch} is gone and whether it landed cannot be told; nothing pushed; re-run the land`,
+    );
+  const subject = landSubject(o);
+  const found = runGit(root, [
+    "log",
+    UPSTREAM,
+    "--topo-order",
+    "--fixed-strings",
+    `--grep=${subject}`,
+    "--format=%H %s",
+  ]);
+  if (!found.ok)
+    throw new Stop(
+      EXIT_LAND_STOPPED,
+      `cannot read the history of ${UPSTREAM} — ${o.branch} is gone and whether it landed cannot be told; nothing pushed: ${found.stderr}`,
+    );
+  const doc = `docs/plans/${o.month}/${o.fid}-${o.workflow}.md`;
+  const sha = found.stdout
+    .split("\n")
+    .map((line) => ({
+      sha: line.slice(0, line.indexOf(" ")),
+      subject: line.slice(line.indexOf(" ") + 1),
+    }))
+    .find(
+      (c) => c.subject === subject && runGit(root, ["cat-file", "-e", `${c.sha}:${doc}`]).ok,
+    )?.sha;
+  if (sha === undefined) return null;
+  return { shape: "local", transport: "git", sha, prNumber: null, pushAttempts: 0 };
+}
+
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
  * the checkout holding it and push, so the PR carries dev's ledger rows. GitHub's
@@ -3413,7 +3469,7 @@ async function landPr(
       throw new Stop(EXIT_LAND_STOPPED, `could not open or reuse a PR for ${o.branch} to dev`);
     prNumber = String(opened.out.number);
   }
-  const subject = `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
+  const subject = landSubject(o);
   let sha = o.mergedSha ?? "";
   let transport: Landed["transport"] = o.mergedSha === undefined ? "gh" : "mcp";
   if (o.mergedSha === undefined) {
@@ -3536,8 +3592,18 @@ async function landVerb(ctx: RunContext): Promise<number> {
     const resolvedWt = resolveFeatureWorktree(root, fid, branch);
     const wtLabel = worktreeLabel(root, fid, resolvedWt);
     const pr = str(ctx.flags.pr);
-    if (devPushes && pr === undefined) strayCheck(root, month, fid, branch, resolvedWt);
+    // A run stopped after its landing has no branch left to squash.
+    const earlier =
+      pr === undefined && branchGone(root, branch)
+        ? earlierLanding(root, { workflow, fid, month, branch })
+        : null;
+    if (earlier)
+      ctx.log(
+        `${fid} ${workflow} already landed on ${UPSTREAM} as ${earlier.sha} and ${branch} is gone — nothing to push`,
+      );
+    else if (devPushes && pr === undefined) strayCheck(root, month, fid, branch, resolvedWt);
     const landed =
+      earlier ??
       (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
       (await landPr(ctx, root, {
         workflow,
@@ -3586,7 +3652,8 @@ async function landVerb(ctx: RunContext): Promise<number> {
         EXIT_LANDED_UNVERIFIED,
         `canonical ${workflow} missing on ${UPSTREAM}: ${missing.join(", ")}`,
       );
-    const notLanded = notOnDev(root, branch);
+    // A branch that is gone has no content to compare.
+    const notLanded = earlier ? [] : notOnDev(root, branch);
     if (notLanded.length) {
       const inherited = localDevCopies(root, notLanded, (p) => `${branch}:${p}`);
       throw new Stop(
@@ -3604,7 +3671,9 @@ async function landVerb(ctx: RunContext): Promise<number> {
       worktree = { removed: false, reason: "uncommitted", files: left };
     } else if (devPushes) {
       try {
-        worktree = { ...removeWorktree(root, fid, branch, ctx.log) };
+        // With the branch and the worktree both gone, only git's worktree entry is left to prune.
+        const doomed = earlier && !fs.existsSync(resolvedWt) ? undefined : branch;
+        worktree = { ...removeWorktree(root, fid, doomed, ctx.log) };
       } catch (err) {
         // The close landed; a leftover worktree is a human's to remove.
         ctx.log(`worktree removal failed — remove ${wtLabel} by hand: ${(err as Error).message}`);
@@ -4214,7 +4283,7 @@ export const branchesCommand: CommandSpec = {
     },
     land: {
       summary:
-        "Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock.",
+        "Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose branch is gone and whose landing is on origin/dev pushes nothing: it audits and reports that landing.",
       use: "workflow",
       flags: [
         { name: "workflow", type: "string", required: true, help: "design | plan" },
@@ -4249,7 +4318,8 @@ export const branchesCommand: CommandSpec = {
         prNumber: "the PR (pr shape), else null",
         canonicalRef: "origin/dev — where the canonical docs were verified",
         scanResult: "the landed commit body's scan: clean",
-        pushAttempts: "dev pushes the direct close took (0 for a PR close)",
+        pushAttempts:
+          "dev pushes the direct close took (0 for a PR close and for an earlier landing, which also reports shape local, transport git, prNumber null)",
         localDev:
           "what happened to local dev: {state: equal | fast-forwarded | ahead | divergent | blocked | unavailable | not-applicable, reason, ahead, behind, from, to, target, installed, line}; line is the one-sentence report",
         worktree: "the worktree removal result (runtime pushes dev), else null",
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 1d81e4651..eb3dc5552 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -63,3 +63,5 @@
 {"schema":3,"ts":1798654078741,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":59,"lastConfirmed":1798654078741}
 {"schema":3,"ts":1798654088489,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":60,"lastConfirmed":1798654088489}
 {"schema":3,"ts":1798654949902,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":61,"lastConfirmed":1798654949902}
+{"schema":3,"ts":1798655078565,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":62,"lastConfirmed":1798655078565}
+{"schema":3,"ts":1798660120370,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":63,"lastConfirmed":1798660120370}
diff --git a/.bkit/version b/.bkit/version
index 187cead23..5e771af11 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "f2c5e5fb6392e9edc1f871cc971c5571ebd38ffecd7ab34beb2c01c261dcb645",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "4f75a5afae2d15c816d0c5348855f8bee669a8fba0fa2ca29d19b1f317d7b11b",
+    ".bkit/workflows.md": "a3a8de3c730c4656e297776134fce95414eaecc8d28909ff275b420fab35952f",
     ".bkit/README.md": "d836e242993cff5d5dbb26066a0d6be5f14bcfa9df704520e98ec4d4c786c8b2",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "0b23893bd1317086b2e4c6b02063906b1dcebec7893a9e41a1f01778ac9e646c",
+    ".bkit/cli.md": "4442173350d6142fbf18773f71001d9d027c317e644fed9e658de58aab5a3157",
     ".claude/agents/bkit-build-plan-tests.md": "e3381dce9b724790b62883edb7dc7fe4a8da494cf14659ce2c32e3a4e1bbc45f",
     ".cursor/agents/bkit-build-plan-tests.md": "b4f53d112a23a1f439233290a9316903423c5acdca5feafb04bca7a311e50fda",
     ".opencode/agents/bkit-build-plan-tests.md": "dc295695468fb0c3f5fd757a70615feac8650bfce462369bf9e4e19f31cd975b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index ab97dbbe2..a439cb9bb 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -144,6 +144,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
   - `bkit workflows handover --flush` (ship Failure Path) / `--push` from `dev` / `main` / detached (design / plan / build / debug Failure Path): `chore({FID}): {phase} FAILED bkit [skip ci]`; `--push` refused → tree keeps it; `--flush` → `ship-failed/{FID}` PR (a branch left on origin by an earlier attempt is merged into the record, gated by the landing gate before the branch push, and its open PR reused). From a `dev` / `main` / detached checkout only the run's own record is carried (§ Failure Path), then handed back.
   - `bkit roadmap mirror`: build / debug; an attempt that committed nothing never counts as mirrored.
   - `bkit branches land` reads `RUNTIME_DEVPUSHES` from the run's `runtime-resolved` row (no row → fresh detect). It picks the default `{BRANCH}` (`true` → `feat/{FID}`, `false` → the current branch) and gates only what surrounds the landing: stray-artifact check, local `dev` fast-forward, worktree + `feat/{FID}` teardown.
+  - A `bkit branches land` re-run without `--pr` whose `{BRANCH}` is gone looks on the fetched `origin/dev` for the newest `docs({FID}): {phase} DONE bkit [skip ci]` commit that holds the canonical doc. Found → nothing is pushed, and that landing is audited, cleaned up after and reported (`shape: local`, `transport: git`; there is no branch content to compare, and a worktree still present is kept). None → exit 17. A failed fetch → exit 10, and an unreadable history → exit 17; neither claims a landing.
 - **PR-mode design / plan closes must push before `bkit prs open`:** PR creation and `gh pr merge` act on the remote, so a close commit that is only committed locally never enters the PR and never reaches `dev`. The direct push lands one commit built off `origin/dev` and is unaffected; the PR branch produces two local commits (`chore({FID}): close-workflow` carrying the `status.jsonl` rows and close telemetry, then `docs({FID}): {phase} roadmap update` carrying `.bkit/issues.jsonl` + `docs/roadmap.md`) and needs an explicit `bkit branches push --mode=feature` to publish them. The push sits after the stray guard, so nothing unvetted is published, and before `bkit prs open --existing=reuse`. The build / debug close already pushes the feature branch. Leaving the push out silently loses every design / plan close on the PR path.
 - **`bkit workflows close` runs in the worktree, before the squash, in both close modes:** the `workflow-done` row and the telemetry rows ride the `chore({FID}): close-workflow` commit on `feat/{FID}`, so the squash (direct push) or the PR carries them to `dev`. `status.jsonl` and `.bkit/stats.jsonl` are `merge=union`, so the squash concatenates them with `dev`'s copies.
 - **`[skip ci]` scope:** deliberate `bkit [skip ci]` on docs-only commit subjects is the CI-minutes convention and stays. The defect it is confused with is a squash merge whose default body concatenates the head branch's commit subjects and so inherits a token. That is why `bkit prs scan-body` scans the body only, and why every close passes an explicit `--body ""`.
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 9db3f3449..e265fd97a 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -2666,6 +2666,8 @@ export function restoreBranchRows(dir, branch) {
         runGit(dir, ["add", "--", p]);
     }
 }
+/** The subject of a design / plan landing on dev: the direct close's commit and the PR merge. */
+const landSubject = (o) => `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
 /**
  * Build the close in `dir`, a detached origin/dev checkout: squash `branch` with
  * -X ours, put back ledger rows the squash dropped, check only docs came and the
@@ -2701,7 +2703,7 @@ function buildClose(ctx, dir, o) {
         scope: "core",
         mode: "commit-allow-empty",
         squashOf: o.branch,
-        message: `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`,
+        message: landSubject(o),
     }, ctx.log);
 }
 /**
@@ -2735,6 +2737,47 @@ async function landDirect(ctx, root, o) {
             throw new Stop(EXIT_PUSH_FAILED, `dev moved before each of ${res.attempts} pushes — nothing landed; ${o.branch} and its worktree kept; re-run the land`);
     }
 }
+/**
+ * True when `branch` names no commit here. A git failure reads false: it is no
+ * proof that the branch is gone.
+ */
+function branchGone(root, branch) {
+    if (branch === "")
+        return false;
+    const res = runGit(root, ["rev-parse", "-q", "--verify", `${branch}^{commit}`]);
+    return !res.ok && res.stderr === "";
+}
+/**
+ * The newest landing of this `workflow` and `fid` on a freshly fetched origin/dev
+ * whose tree holds the canonical doc; null when there is none. An unfetched or
+ * unreadable origin/dev stops the run, as neither answers whether it landed.
+ */
+function earlierLanding(root, o) {
+    if (!fetchDev(root).ok)
+        throw new Stop(EXIT_FETCH_FAILED, `git fetch ${REMOTE} ${DEV} failed — ${o.branch} is gone and whether it landed cannot be told; nothing pushed; re-run the land`);
+    const subject = landSubject(o);
+    const found = runGit(root, [
+        "log",
+        UPSTREAM,
+        "--topo-order",
+        "--fixed-strings",
+        `--grep=${subject}`,
+        "--format=%H %s",
+    ]);
+    if (!found.ok)
+        throw new Stop(EXIT_LAND_STOPPED, `cannot read the history of ${UPSTREAM} — ${o.branch} is gone and whether it landed cannot be told; nothing pushed: ${found.stderr}`);
+    const doc = `docs/plans/${o.month}/${o.fid}-${o.workflow}.md`;
+    const sha = found.stdout
+        .split("\n")
+        .map((line) => ({
+        sha: line.slice(0, line.indexOf(" ")),
+        subject: line.slice(line.indexOf(" ") + 1),
+    }))
+        .find((c) => c.subject === subject && runGit(root, ["cat-file", "-e", `${c.sha}:${doc}`]).ok)?.sha;
+    if (sha === undefined)
+        return null;
+    return { shape: "local", transport: "git", sha, prNumber: null, pushAttempts: 0 };
+}
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
  * the checkout holding it and push, so the PR carries dev's ledger rows. GitHub's
@@ -2808,7 +2851,7 @@ async function landPr(ctx, root, o) {
             throw new Stop(EXIT_LAND_STOPPED, `could not open or reuse a PR for ${o.branch} to dev`);
         prNumber = String(opened.out.number);
     }
-    const subject = `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
+    const subject = landSubject(o);
     let sha = o.mergedSha ?? "";
     let transport = o.mergedSha === undefined ? "gh" : "mcp";
     if (o.mergedSha === undefined) {
@@ -2901,9 +2944,16 @@ async function landVerb(ctx) {
         const resolvedWt = resolveFeatureWorktree(root, fid, branch);
         const wtLabel = worktreeLabel(root, fid, resolvedWt);
         const pr = str(ctx.flags.pr);
-        if (devPushes && pr === undefined)
+        // A run stopped after its landing has no branch left to squash.
+        const earlier = pr === undefined && branchGone(root, branch)
+            ? earlierLanding(root, { workflow, fid, month, branch })
+            : null;
+        if (earlier)
+            ctx.log(`${fid} ${workflow} already landed on ${UPSTREAM} as ${earlier.sha} and ${branch} is gone — nothing to push`);
+        else if (devPushes && pr === undefined)
             strayCheck(root, month, fid, branch, resolvedWt);
-        const landed = (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
+        const landed = earlier ??
+            (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
             (await landPr(ctx, root, {
                 workflow,
                 fid,
@@ -2941,7 +2991,8 @@ async function landVerb(ctx) {
             throw new Stop(EXIT_LANDED_UNVERIFIED, `landed commit ${landed.sha} inherited a CI-suppression token in its body`);
         if (missing.length)
             throw new Stop(EXIT_LANDED_UNVERIFIED, `canonical ${workflow} missing on ${UPSTREAM}: ${missing.join(", ")}`);
-        const notLanded = notOnDev(root, branch);
+        // A branch that is gone has no content to compare.
+        const notLanded = earlier ? [] : notOnDev(root, branch);
         if (notLanded.length) {
             const inherited = localDevCopies(root, notLanded, (p) => `${branch}:${p}`);
             throw new Stop(EXIT_LANDED_UNVERIFIED, `${branch} carries work ${UPSTREAM} does not — ${branch} and its worktree kept:\n${notLanded.join("\n")}${unpushedDevCause(root, inherited.length, notLanded.length, "; the close landed without it.")}`);
@@ -2954,7 +3005,9 @@ async function landVerb(ctx) {
         }
         else if (devPushes) {
             try {
-                worktree = { ...removeWorktree(root, fid, branch, ctx.log) };
+                // With the branch and the worktree both gone, only git's worktree entry is left to prune.
+                const doomed = earlier && !fs.existsSync(resolvedWt) ? undefined : branch;
+                worktree = { ...removeWorktree(root, fid, doomed, ctx.log) };
             }
             catch (err) {
                 // The close landed; a leftover worktree is a human's to remove.
@@ -3520,7 +3573,7 @@ export const branchesCommand = {
             run: syncDevVerb,
         },
         land: {
-            summary: "Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock.",
+            summary: "Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose branch is gone and whose landing is on origin/dev pushes nothing: it audits and reports that landing.",
             use: "workflow",
             flags: [
                 { name: "workflow", type: "string", required: true, help: "design | plan" },
@@ -3555,7 +3608,7 @@ export const branchesCommand = {
                 prNumber: "the PR (pr shape), else null",
                 canonicalRef: "origin/dev — where the canonical docs were verified",
                 scanResult: "the landed commit body's scan: clean",
-                pushAttempts: "dev pushes the direct close took (0 for a PR close)",
+                pushAttempts: "dev pushes the direct close took (0 for a PR close and for an earlier landing, which also reports shape local, transport git, prNumber null)",
                 localDev: "what happened to local dev: {state: equal | fast-forwarded | ahead | divergent | blocked | unavailable | not-applicable, reason, ahead, behind, from, to, target, installed, line}; line is the one-sentence report",
                 worktree: "the worktree removal result (runtime pushes dev), else null",
                 stage: "exit 80 only: open (create the PR via MCP with title / body / base / head) | merge (merge via MCP with subject, empty body)",
diff --git a/docs/testing.md b/docs/testing.md
index 6455bf4d0..6aaf8a1e4 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -933,7 +933,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/vitest-test-lock.test.ts` | Unit | Raw Vitest heavy/light decisions, live nested owners, CI and watch; `testWorkers` reads the script's `slots` output (4 workers on 10 local cores, cores - 1 with `BKIT_TEST_SLOTS=1` or a cloud runtime, no limit under CI), an inherited `BKIT_TEST_WORKERS` wins, and a script that prints no worker count throws. |
 | `.bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts` | Integration | Real holder contention, readiness diagnostics, lock lifetime, teardown and nested setup; with slots unset on 10 cores, the global setup takes `tests.2.lock` beside a `tests.lock` holder, waits only while both slots are held, and a gate and a raw run started together both hold a slot with four workers each; `testWorkers` finds the lock script when the process starts in a subfolder; a raw run whose lock holder exits before teardown (here at the hold limit) fails at once naming the tests lock. |
 | `.bkit/core/engine/commands/install/doctor.integration.test.ts` | Integration | `bkit doctor` exit 0 and Phase 1 and Phase 3 advisory replay. |
-| `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | Integration | design / plan close `branches land` line run verbatim (local runtime) against a real remote + worktree: a conflict-dropped doc keeps `feat/{FID}` and leaves `dev` unmoved; another session's uncommitted edit, staged doc, local-only `dev` commit or other checked-out branch never blocks the close and is left as it was (local `dev` fast-forwards only when it can); clean close lands the branch copy, then deletes the branch. The `bkit-build.md` held close, run verbatim: origin refs unchanged, branch and worktree kept, lock released; the rows, summary and worktree-only roadmap row recorded. |
+| `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | Integration | design / plan close `branches land` line run verbatim (local runtime) against a real remote + worktree: a conflict-dropped doc keeps `feat/{FID}` and leaves `dev` unmoved; another session's uncommitted edit, staged doc, local-only `dev` commit or other checked-out branch never blocks the close and is left as it was (local `dev` fast-forwards only when it can); clean close lands the branch copy, then deletes the branch; a second run of the line reports that landing and pushes nothing, while a feature with no branch and no landing stays at exit 17. The `bkit-build.md` held close, run verbatim: origin refs unchanged, branch and worktree kept, lock released; the rows, summary and worktree-only roadmap row recorded. |
 | `.bkit/core/engine/commands/install/uninstall.test.ts` | Unit | `runUninstall` orchestrator — format-aware decision matrix (fully-managed / markered-text / byte-equal-text), dry-run, idempotency, `--nuke`; `docs/*.md` block strip (managed marker included, consumer content kept) and `docs/templates/bkit-*.md` deletion on a full uninstall only; a managed `.bkit/lite.md` block stripped with the consumer section kept; a `core` uninstall keeps `.bkit/templates/` and the payload links in a linked worktree of a scratch package root and deletes them in an ordinary consumer folder, and `syncTemplateCopies` and uninstall both leave `.bkit/templates/` unchanged in that worktree. |
 | `.bkit/core/engine/commands/install/uninstall.integration.test.ts` | Integration | Round-trip byte-identity vs `tests/fixtures/heavy-customised-consumer/`; OpenCode uninstall zero-footprint (P4.T7); a real install, reinstall and uninstall keep a hand-added grant equal to a derived one and remove the grants bkit added; `--nuke` with no answer on stdin exits 1 and deletes nothing. |
 | `.bkit/core/engine/install/manifest.test.ts` | Unit | Per-module install-write manifest assertions. |
