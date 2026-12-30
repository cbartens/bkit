diff --git a/.bkit/cli.md b/.bkit/cli.md
index 106282be6..6b6989e93 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -93,7 +93,7 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 | `scan-diff` | by hand | `--base` `--since-step` `--file` `--paths` `--marker` `--code` `--disabled-tests` `--expect-none` | Exit 0 when the branch's diff from --base matches (paths, an added marker line, a source change, or a disabled test); 1 when not — --disabled-tests turns that round: 1 when a test was disabled or lost an assertion, 0 when none was. |
 | `force-build` | workflow | **`--fid`** **`--file`** **`--workflow`** `--label` `--open-pr` `--title-set` | Force a full CI build: put [force build] on the open PR's title, then push an empty marker commit (once per run). |
 | `rebase` | workflow | `--log-file` `--sentinel` `--file` | Drive a rebase to completion, auto-resolving ledger (union), lockfile (regenerate), generated-register (take the target's copy, rebuild after), embedded generated-block (take the target's block, merge the rest, rebuild after) and install-record (merge entry by entry, the target's value where both changed) and the feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/`, `{FID}-plan.md`; take the target's copy) conflicts; refuse and abort on anything else. |
-| `sync-dev` | workflow | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
+| `sync-dev` | by hand | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
 | `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. |
 | `anchor-stamp` | workflow | **`--file`** **`--base-sha`** `--base-ref` `--design` | Put a <!-- bkit:anchor --> block recording the base commit and bkit release on top of a design/plan doc or audit report (idempotent). |
 | `anchor-read` | by hand | **`--file`** `--field` `--against` `--against-dev-base` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 53f6f7aaa..1099d559e 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -93,7 +93,7 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 | `scan-diff` | by hand | `--base` `--since-step` `--file` `--paths` `--marker` `--code` `--disabled-tests` `--expect-none` | Exit 0 when the branch's diff from --base matches (paths, an added marker line, a source change, or a disabled test); 1 when not — --disabled-tests turns that round: 1 when a test was disabled or lost an assertion, 0 when none was. |
 | `force-build` | workflow | **`--fid`** **`--file`** **`--workflow`** `--label` `--open-pr` `--title-set` | Force a full CI build: put [force build] on the open PR's title, then push an empty marker commit (once per run). |
 | `rebase` | workflow | `--log-file` `--sentinel` `--file` | Drive a rebase to completion, auto-resolving ledger (union), lockfile (regenerate), generated-register (take the target's copy, rebuild after), embedded generated-block (take the target's block, merge the rest, rebuild after) and install-record (merge entry by entry, the target's value where both changed) and the feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/`, `{FID}-plan.md`; take the target's copy) conflicts; refuse and abort on anything else. |
-| `sync-dev` | workflow | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
+| `sync-dev` | by hand | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
 | `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. |
 | `anchor-stamp` | workflow | **`--file`** **`--base-sha`** `--base-ref` `--design` | Put a <!-- bkit:anchor --> block recording the base commit and bkit release on top of a design/plan doc or audit report (idempotent). |
 | `anchor-read` | by hand | **`--file`** `--field` `--against` `--against-dev-base` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 0e74d345c..5c529f349 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -276,7 +276,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
 | **Artifact tree** | A subagent's artifact is asserted under the working directory its dispatch supplied: `{WORKTREE_PATH}` for every worktree-phase agent, ship's included. The subagent's reported path is not evidence: the working-directory line in the dispatch Context is prose, and agents have written to the main checkout despite it. design / plan additionally assert no `{FID}` artifact is left untracked in the main checkout before the close squash — an untracked file at the same path makes `git merge --squash` fail with `untracked working tree files would be overwritten`. |
 | **Main-checkout staging** | Every `git add` and every `git commit` that targets the main checkout carries an explicit pathspec. `add` alone is not enough: a pathspec-less `git commit` commits the whole index, sweeping in work a user staged themselves. Worktree-phase `git add -A` is unrestricted, because that tree holds only this feature's work. |
-| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git push origin dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: local `dev` fast-forwards to the landed commit when that is a pure fast-forward (`merge --ff-only` when the main checkout is on `dev`, else the pointer alone); local `dev` already past the landed commit and on `origin/dev` (a later close fast-forwarded it) → `current`; local-only commits on `dev` (listed as `origin/dev..dev`) or git refusing (an uncommitted edit the move would overwrite) skip it with a log line, never failing the close; then the workflow-created worktree and `feat/{FID}` go. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktrees.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
+| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git log --oneline origin/dev..dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: the workflow-created worktree and `feat/{FID}` go; then `syncLocalDev` fast-forwards a local `dev` that is only behind to the fetched `origin/dev` (`merge --ff-only` and a frozen install when the main checkout is on `dev`, else the pointer alone) and reports `localDev` and its line, never failing the close. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktrees.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
 
 ### `status.jsonl` — workflow state SoT
 
diff --git a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
index 8fb564566..3d72f2782 100644
--- a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
@@ -110,7 +110,7 @@ function initFixture(
 function runClose(
   workflow: "design" | "plan",
   repo: string,
-  opts: { fid?: string; issue?: string; env?: Record<string, string> } = {},
+  opts: { fid?: string; issue?: string; env?: Record<string, string>; json?: boolean } = {},
 ): { status: number | null; stdout: string; stderr: string } {
   const FID = opts.fid ?? DEFAULT_FID;
   const script = landLine(workflow)
@@ -123,7 +123,7 @@ function runClose(
     .replaceAll("{BRANCH}", `feat/${FID}`);
   expect(script).not.toMatch(/\{[A-Z_]+\}/);
   // The worktree is the cwd the orchestrator runs the close from; the line cds to the main checkout.
-  const res = spawnSync("bash", ["-c", script], {
+  const res = spawnSync("bash", ["-c", opts.json ? `${script} --json` : script], {
     cwd: path.join(repo, ".worktrees", FID),
     encoding: "utf-8",
     env: { ...process.env, BKIT_RUNTIME: "LOCAL", ...opts.env },
@@ -136,6 +136,12 @@ function remoteDev(repo: string): string {
   return git(repo, "rev-parse", "origin/dev");
 }
 
+/** The lines the gate fixture's package runner appended to `.git/{name}`; none when absent. */
+function gateLog(repo: string, name: string): string[] {
+  const file = path.join(repo, ".git", name);
+  return fs.existsSync(file) ? fs.readFileSync(file, "utf-8").trim().split("\n") : [];
+}
+
 function expectBranchKept(fx: Fixture): void {
   expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
   expect(git(fx.repo, "ls-remote", "origin", `refs/heads/feat/${FID}`)).not.toBe("");
@@ -153,13 +159,44 @@ describe.each(["design", "plan"] as const)("bkit-%s.md local close squash", (wor
     expect(res.status, res.stderr).toBe(0);
     expect(git(fx.repo, "rev-parse", `origin/dev:${fx.docPath}`)).not.toBe("");
     // The fast-forward would overwrite the edit, so git refuses it and local dev stays put.
-    expect(res.stderr).toContain("local dev not fast-forwarded");
     expect(git(fx.repo, "rev-parse", "dev")).toBe(fx.devBefore);
     expect(fs.readFileSync(path.join(fx.repo, "docs/roadmap.md"), "utf-8")).toContain(
       "another session",
     );
   });
 
+  it("the close JSON reports localDev blocked: edited-files and exits 0", () => {
+    const fx = initFixture(workflow);
+    write(path.join(fx.repo, "docs/roadmap.md"), "# Roadmap\n- edited by another session\n");
+
+    const res = runClose(workflow, fx.repo, { json: true });
+
+    expect(res.status, res.stderr).toBe(0);
+    expect(JSON.parse(res.stdout)).toMatchObject({
+      localDev: { state: "blocked", reason: "edited-files" },
+    });
+    expect(git(fx.repo, "rev-parse", "dev")).toBe(fx.devBefore);
+    expect(fs.readFileSync(path.join(fx.repo, "docs/roadmap.md"), "utf-8")).toContain(
+      "another session",
+    );
+  });
+
+  it("a close that moves local dev under the main checkout runs one frozen install", () => {
+    const fx = initFixture(workflow);
+
+    const res = runClose(workflow, fx.repo);
+
+    expect(res.status, res.stderr).toBe(0);
+    expect(git(fx.repo, "rev-parse", "dev")).toBe(remoteDev(fx.repo));
+    // The throwaway landing checkout logs its own install there too: count the main checkout's.
+    const main = fs.realpathSync(fx.repo);
+    const runs = gateLog(fx.repo, "fixture-install-runs");
+    expect(runs.filter((cwd) => cwd === main)).toEqual([main]);
+    // The main checkout's install follows the landing, so its args are the last line.
+    expect(runs.at(-1)).toBe(main);
+    expect(gateLog(fx.repo, "fixture-install-args").at(-1)).toContain("--frozen-lockfile");
+  });
+
   it("lands without pushing local dev's own commits, and leaves local dev where it was", () => {
     const fx = initFixture(workflow);
     write(path.join(fx.repo, "src/app.ts"), "export const local = 1;\n");
diff --git a/.bkit/core/engine/commands/workflow/branches-sync.test.ts b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
index 3aa8770f1..1bb00eeff 100644
--- a/.bkit/core/engine/commands/workflow/branches-sync.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
@@ -32,6 +32,7 @@ import {
   EMBED_REBUILD,
   record,
   BASE_HASHES,
+  REPO_ROOT,
 } from "../../../../../vitest.branches-fixture";
 
 useGateRunner();
@@ -1383,7 +1384,11 @@ describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
     const { origin, clone } = shipped("sync-ff");
     const r = await run(clone, ["sync-dev"]);
     expect(r.code).toBe(0);
-    expect(r.json).toEqual({ devLocal: "fast-forwarded", branch: "feat/1-x", installed: null });
+    expect(r.json).toEqual({
+      localDev: expect.objectContaining({ state: "fast-forwarded" }),
+      branch: "feat/1-x",
+      installed: null,
+    });
     expect(sha(clone, "dev")).toBe(git(origin, "rev-parse", "dev").out);
     expect(currentBranchOf(clone)).toBe("feat/1-x");
   });
@@ -1415,10 +1420,18 @@ describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
     const env = { PATH: withBin(stubBin({ [PACKAGE_RUNNER]: "exit 0" })) };
     const r = await run(clone, ["sync-dev"], env);
     expect(r.code).toBe(0);
-    expect(r.json).toEqual({ devLocal: "fast-forwarded", branch: "dev", installed: true });
+    expect(r.json).toEqual({
+      localDev: expect.objectContaining({ state: "fast-forwarded" }),
+      branch: "dev",
+      installed: true,
+    });
     expect(sha(clone)).toBe(git(origin, "rev-parse", "dev").out);
     const again = await run(clone, ["sync-dev"], env);
-    expect(again.json).toEqual({ devLocal: "current", branch: "dev", installed: null });
+    expect(again.json).toEqual({
+      localDev: expect.objectContaining({ state: "equal" }),
+      branch: "dev",
+      installed: null,
+    });
   });
 
   it("a failed install stops ship (16)", async () => {
@@ -1429,11 +1442,11 @@ describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
       PATH: withBin(stubBin({ [PACKAGE_RUNNER]: "exit 1" })),
     });
     expect(r.code).toBe(16);
-    expect(r.json).toMatchObject({ devLocal: "fast-forwarded", installed: false });
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" }, installed: false });
     expect(r.err).toContain("dependency install failed");
   });
 
-  it("lists local-only dev commits with the command to publish them, and pushes nothing", async () => {
+  it("names the command that shows local-only dev commits, and pushes nothing", async () => {
     const { origin, clone } = shipped("sync-ahead");
     git(clone, "checkout", "-q", "dev");
     commit(clone, { "src.txt": "local code\n" }, "feat: local code");
@@ -1442,9 +1455,9 @@ describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
     const remoteBefore = git(origin, "rev-parse", "dev").out;
     const r = await run(clone, ["sync-dev"]);
     expect(r.code).toBe(0);
-    expect(r.json).toMatchObject({ devLocal: "skipped" });
-    expect(r.err).toContain("feat: local code");
-    expect(r.err).toContain("git pull --rebase origin dev && git push origin dev");
+    expect(r.json).toMatchObject({ localDev: { state: "divergent", ahead: 1, behind: 1 } });
+    expect(r.err).toContain("git log --oneline origin/dev..dev");
+    expect(r.err).not.toContain("git pull --rebase");
     expect(git(origin, "rev-parse", "dev").out).toBe(remoteBefore);
     expect(sha(clone, "dev")).toBe(local);
   });
@@ -1453,7 +1466,7 @@ describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
     const { origin, clone } = shipped("sync-narrow");
     git(clone, "config", "remote.origin.fetch", "+refs/heads/main:refs/remotes/origin/main");
     const r = await run(clone, ["sync-dev"]);
-    expect(r.json).toMatchObject({ devLocal: "fast-forwarded" });
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" } });
     expect(sha(clone, "dev")).toBe(git(origin, "rev-parse", "dev").out);
   });
 
@@ -1462,6 +1475,40 @@ describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
     git(clone, "remote", "set-url", "origin", path.join(tmp("gone"), "missing"));
     expect((await run(clone, ["sync-dev"])).code).toBe(10);
   });
+
+  it("emits localDev and keeps exit 16 when the install fails", async () => {
+    const { origin, clone } = shipped("sync-localdev-install-fail");
+    git(clone, "checkout", "-q", "dev");
+    write(clone, "package.json", "{}\n");
+    const r = await run(clone, ["sync-dev"], {
+      PATH: withBin(stubBin({ [PACKAGE_RUNNER]: "exit 1" })),
+    });
+    expect(r.code).toBe(16);
+    expect(r.json).toMatchObject({
+      localDev: { state: "fast-forwarded", installed: false, target: sha(origin, "dev") },
+      branch: "dev",
+      installed: false,
+    });
+    expect(r.json).not.toHaveProperty("devLocal");
+    expect(r.json).toHaveProperty(
+      "localDev.line",
+      expect.stringContaining("the dependency install failed"),
+    );
+  });
+
+  it("ahead: reports the counts and no git pull --rebase advice", async () => {
+    const { origin, clone } = withOrigin("sync-localdev-ahead");
+    commit(clone, { "src.txt": "local code\n" }, "feat: local code");
+    const local = sha(clone, "dev");
+    const r = await run(clone, ["sync-dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.err).not.toContain("git pull --rebase");
+    expect(JSON.stringify(r.json)).not.toContain("git pull --rebase");
+    expect(r.json).toMatchObject({ localDev: { state: "ahead", ahead: 1, behind: 0 } });
+    expect(r.json).toHaveProperty("localDev.line", expect.stringContaining("1 ahead"));
+    expect(sha(clone, "dev")).toBe(local);
+    expect(git(origin, "rev-parse", "dev").out).not.toBe(local);
+  });
 });
 
 const currentBranchOf = (cwd: string) => git(cwd, "branch", "--show-current").out;
@@ -1641,7 +1688,7 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
       canonicalRef: "origin/dev",
       scanResult: "clean",
       pushAttempts: 1,
-      localDev: "fast-forwarded",
+      localDev: { state: "fast-forwarded" },
     });
     expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
     expect(git(remote, "show", `dev:docs/plans/${M}/${FID}-design.md`).out).toBe("# design");
@@ -1655,6 +1702,99 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(false);
   });
 
+  it("fast-forwards local dev to the fetched origin/dev tip and emits localDev", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "checkout", "-q", "dev");
+    // A second close lands on origin/dev right after this close's push.
+    const base = tmp("tip-after");
+    const bin = stubBin({
+      git: [
+        `case "$*" in *"push origin HEAD:dev"*)`,
+        `  "${REAL_GIT}" "$@"; rc=$?`,
+        `  if [ $rc -eq 0 ] && [ ! -f "${base}/raced" ]; then`,
+        `    : > "${base}/raced"; d="${base}/c$$"`,
+        `    "${REAL_GIT}" clone -q "${remote}" "$d" && (cd "$d" && "${REAL_GIT}" -c user.email=t@t -c user.name=t commit -q --allow-empty -m "second close" && "${REAL_GIT}" push -q origin HEAD:dev)`,
+        `  fi`,
+        `  exit $rc ;;`,
+        `esac`,
+        `exec "${REAL_GIT}" "$@"`,
+      ].join("\n"),
+    });
+    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
+    expect(r.code, r.err).toBe(0);
+    const tip = sha(remote, "dev");
+    expect(r.json?.landedSha).not.toBe(tip);
+    expect(sha(repo, "dev")).toBe(tip);
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded", target: tip, to: tip } });
+    expect(r.json).toHaveProperty(
+      "localDev.line",
+      expect.stringContaining(`landed on origin/dev (${String(r.json?.landedSha).slice(0, 7)})`),
+    );
+  });
+
+  it("a runtime that cannot push dev emits localDev not-applicable", async () => {
+    const { repo, remote } = fixture();
+    const merged = squashOnRemote(repo);
+    // origin/dev moves on, so a sync that ran anyway would move local dev.
+    landOnDev(remote, { "later.txt": "later\n" });
+    const gh = ghMergingOnRetry(merged);
+    write(gh.base, "merged", "");
+    const r = await land(
+      repo,
+      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
+      "--pr=5",
+      `--branch=feat/${FID}`,
+    );
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      localDev: { state: "not-applicable", reason: "no-dev-push-runtime" },
+    });
+    expect(sha(repo, "dev")).toBe(merged);
+  });
+
+  it("a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "checkout", "-q", "dev");
+    // Only the main checkout's install fails; the throwaway checkout and the gate scripts still run.
+    const runner = path.join(REPO_ROOT, "tests/fixtures/gates/pnpm.cjs");
+    const bin = stubBin({
+      [PACKAGE_RUNNER]: `[ "$1" = install ] && [ "$(pwd -P)" = "${repo}" ] && exit 1\nexec node "${runner}" "$@"`,
+    });
+    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded", installed: false } });
+    expect(r.json).toHaveProperty(
+      "localDev.line",
+      expect.stringContaining("the dependency install failed"),
+    );
+    expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
+  });
+
+  it("the landPr fallback on a runtime that pushes dev emits localDev", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "checkout", "-q", "dev");
+    git(repo, "worktree", "add", "-q", `.worktrees/${FID}`, `feat/${FID}`);
+    protectDev(remote);
+    // `pr merge` squashes the pushed branch onto the remote's dev, past the pre-receive hook.
+    const base = tmp("gh-pr-route");
+    const inRemote = `"${REAL_GIT}" -c user.email=t@t -c user.name=t -C "${remote}"`;
+    const bin = stubBin({
+      gh: [
+        `case "$1 $2" in`,
+        `  "pr list") echo '[{"number":5,"url":"https://github.com/o/r/pull/5","title":"docs(${FID}): design DONE"}]' ;;`,
+        `  "pr merge") oid=$(${inRemote} commit-tree "refs/heads/feat/${FID}^{tree}" -p refs/heads/dev -m "docs(${FID}): design DONE bkit [skip ci]") &&`,
+        `    ${inRemote} update-ref refs/heads/dev "$oid" && echo "$oid" > "${base}/merged" ;;`,
+        `  "pr view") if [ -f "${base}/merged" ]; then echo "{\\"number\\":5,\\"state\\":\\"MERGED\\",\\"baseRefName\\":\\"dev\\",\\"mergeCommit\\":{\\"oid\\":\\"$(cat "${base}/merged")\\"}}"; else echo '{"number":5,"state":"OPEN","baseRefName":"dev"}'; fi ;;`,
+        `esac`,
+      ].join("\n"),
+    });
+    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) }, "--issue=12");
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ shape: "pr", transport: "gh", prNumber: 5 });
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" } });
+    expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
+  });
+
   it("local: lands with files staged in the main checkout and leaves them staged", async () => {
     const { repo, remote } = fixture();
     git(repo, "checkout", "-q", "dev");
@@ -1674,7 +1814,7 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     const wip = sha(repo, "dev");
     const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
     expect(r.code).toBe(0);
-    expect(r.json).toMatchObject({ localDev: "skipped" });
+    expect(r.json).toMatchObject({ localDev: { state: "divergent", ahead: 1, behind: 1 } });
     expect(sha(repo, "dev")).toBe(wip);
     expect(git(remote, "log", "--format=%s", "dev").out).not.toContain("wip");
     expect(r.err).toContain("close-transport row not written");
@@ -1685,7 +1825,7 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     git(repo, "checkout", "-q", "-b", "other", "dev");
     const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
     expect(r.code).toBe(0);
-    expect(r.json).toMatchObject({ localDev: "fast-forwarded" });
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" } });
     expect(git(repo, "branch", "--show-current").out).toBe("other");
     expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
   });
@@ -1738,10 +1878,26 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     expect(r.err).toContain("src/app.ts");
     expect(r.err).toContain("all of them are local dev's content");
     expect(r.err).toContain("1 commit(s) ahead of origin/dev");
-    expect(r.err).toContain("publish dev (git push origin dev)");
+    expect(r.err).toContain("inspect it with git log --oneline origin/dev..dev");
     expect(git(repo, "log", "--format=%s", "origin/dev")).not.toContain(DONE);
   });
 
+  it("unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev", async () => {
+    const { repo } = fixture();
+    git(repo, "checkout", "-q", "dev");
+    write(repo, "src/app.ts", "export {};\n");
+    git(repo, "add", "-A");
+    git(repo, "commit", "-qm", "unpushed dev work");
+    git(repo, "checkout", "-q", `feat/${FID}`);
+    git(repo, "rebase", "-q", "dev");
+
+    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
+    expect(r.code).toBe(17);
+    expect(r.err).not.toContain("git push origin dev");
+    expect(r.err).toContain("git log --oneline origin/dev..dev");
+    expect(r.err).toMatch(/by hand/);
+  });
+
   it("local: separates this run's own non-doc file from the unpushed dev work it inherited", async () => {
     const { repo } = fixture();
     git(repo, "checkout", "-q", "dev");
@@ -2065,10 +2221,10 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     expect(r.code).toBe(0);
     expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
     expect(sha(repo, "origin/dev")).toBe(sha(remote, "dev"));
-    expect(r.json).toMatchObject({ localDev: "fast-forwarded" });
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" } });
   });
 
-  it("a concurrent landing already moved local dev past this close: localDev is current, no publish advice", async () => {
+  it("a concurrent landing already moved local dev past this close: localDev is equal, no publish advice", async () => {
     const { repo, remote } = fixture();
     git(repo, "checkout", "-q", "dev");
     // Right after this close's push lands, a second close lands on top of it and
@@ -2092,7 +2248,7 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
     expect(r.code).toBe(0);
     expect(git(remote, "log", "-2", "--format=%s", "dev").out).toBe(`second close\n${DONE}`);
-    expect(r.json).toMatchObject({ localDev: "current" });
+    expect(r.json).toMatchObject({ localDev: { state: "equal" } });
     expect(r.err).not.toContain("git pull --rebase origin dev && git push origin dev");
     expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
   });
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index 173ccc698..d59f32065 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -1963,6 +1963,22 @@ describe("branches push", { timeout: GIT_TIMEOUT }, () => {
     const { clone } = feature("push-mode");
     expect((await run(clone, ["push", "--mode=sideways"])).code).toBe(2);
   });
+
+  it("the own-commit replay log names a manual step, not git pull --rebase", async () => {
+    const fid = "650-own-push";
+    const { origin, clone } = withOrigin("replay-advice", true);
+    // A foreign commit ahead of the run makes the push replay the run's commit as a copy.
+    commit(clone, { "foreign-before.txt": "f\n" }, "foreign: made before the run");
+    writeRecord(clone, newRecord(clone, fid, "dev"));
+    commit(clone, { "run.txt": "r\n" }, "fix: the run's commit");
+    appendRecordCommit(clone, fid, sha(clone));
+    const r = await run(clone, ["push", "--mode=dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ pushed: true, replayed: true, sha: sha(origin, "dev") });
+    expect(r.err).not.toContain("git pull --rebase");
+    expect(r.err).toContain("still holds the originals");
+    expect(r.err).toContain("localDev");
+  });
 });
 
 describe(
@@ -1996,7 +2012,8 @@ describe(
       expect(r.json?.sha).not.toBe(sha(clone));
       expect(remoteLog(origin)).toContain("fix: the run's commit");
       expect(remoteLog(origin)).not.toContain("foreign: made before the run");
-      expect(r.err).toContain("git pull --rebase origin dev");
+      expect(r.err).toContain("still holds the originals beside other commits");
+      expect(r.err).not.toContain("git pull --rebase");
     });
 
     it("replay build callback cherry-picks exactly the recorded SHAs", () => {
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 409d9d8c0..ab8b350e5 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -66,7 +66,7 @@ import {
   recordOnBranch,
   type SharedCheckoutRecord,
 } from "./ledgers.js";
-import { install } from "./local-dev.js";
+import { syncLocalDev } from "./local-dev.js";
 import { releaseLock, resolveMonth, workflowLockPath } from "./locks.js";
 import { appendTestSpan, testsLockStatus, underTestsLock } from "./junit.js";
 import {
@@ -1395,7 +1395,7 @@ async function pushOwnCommits(
     case "landed":
       markRecordPushed(cwd, rec.fid, pending);
       log(
-        `pushed ${pending.length} commit(s) of the run to ${DEV} as copies on a fresh ${UPSTREAM} (${res.sha.slice(0, 12)}); local ${DEV} still holds the originals beside other commits — resync with: git pull --rebase ${REMOTE} ${DEV}`,
+        `pushed ${pending.length} commit(s) of the run to ${DEV} as copies on a fresh ${UPSTREAM} (${res.sha.slice(0, 12)}); local ${DEV} still holds the originals beside other commits — the localDev line reports what to do`,
       );
       return {
         code: EXIT.OK,
@@ -3029,22 +3029,17 @@ function maybePruneDisk(root: string, log: (m: string) => void): void {
 }
 
 /**
- * Ship Step 11: after the merge, bring local dev up to origin/dev by a pure
- * fast-forward without checking anything out, then a frozen install when the
- * main checkout is on dev and moved. Never pushes.
+ * Bring local dev level with origin/dev by hand (`syncLocalDev`) and report it.
+ * A failed fetch or a failed frozen install has its own exit code. Never pushes.
  */
-function syncDevVerb(ctx: RunContext): number {
+async function syncDevVerb(ctx: RunContext): Promise<number> {
   const root = repoRoot(ctx.cwd);
-  const fetch = fetchDev(root);
-  if (!fetch.ok) {
-    ctx.log(`git fetch ${REMOTE} ${DEV} failed: ${fetch.stderr}`);
-    return EXIT_FETCH_FAILED;
-  }
-  const devLocal = fastForwardDev(root, git(root, ["rev-parse", UPSTREAM]) ?? "", ctx.log);
-  const branch = currentBranch(root);
-  const installed = branch === DEV && devLocal === "fast-forwarded" ? install(root, ctx.log) : null;
+  const localDev = await syncLocalDev(root, { runtimeDevPushes: true }, ctx.log);
+  ctx.log(localDev.line);
+  if (localDev.reason === "fetch-failed") return EXIT_FETCH_FAILED;
+  const { installed } = localDev;
   maybePruneDisk(root, ctx.log);
-  ctx.emit({ devLocal, branch, installed });
+  ctx.emit({ localDev, branch: currentBranch(root), installed });
   return installed === false ? EXIT_INSTALL_FAILED : EXIT.OK;
 }
 
@@ -3433,48 +3428,6 @@ async function landPr(
   return { shape: "pr", transport, sha, prNumber: Number(prNumber), pushAttempts: 0 };
 }
 
-/**
- * Bring local dev up to `sha` when that is a pure fast-forward — `merge
- * --ff-only` when the main checkout is on dev, else move the branch pointer
- * alone; nothing is checked out or pushed. Local dev already past `sha` and on
- * origin/dev (a later landing fast-forwarded it) is current. Local commits
- * origin/dev lacks (listed with the command that publishes them), or git refusing
- * (an uncommitted edit the move would overwrite, dev checked out in another
- * worktree), skip it with a log line: what landed is on origin/dev either way.
- */
-function fastForwardDev(
-  root: string,
-  sha: string,
-  log: (m: string) => void,
-): "fast-forwarded" | "current" | "skipped" | "none" {
-  const local = git(root, ["rev-parse", "-q", "--verify", `refs/heads/${DEV}`]);
-  if (local === null) return "none";
-  if (local === sha) return "current";
-  const isAncestor = (a: string, b: string) =>
-    runGit(root, ["merge-base", "--is-ancestor", a, b]).ok;
-  if (!isAncestor(local, sha)) {
-    if (isAncestor(sha, local) && isAncestor(local, UPSTREAM)) return "current";
-    const ahead = (git(root, ["log", "--format=%h %s", `${UPSTREAM}..${local}`]) ?? "")
-      .split("\n")
-      .filter((l) => l !== "");
-    log(`local ${DEV} has ${ahead.length} commit(s) ${UPSTREAM} does not — not fast-forwarded:`);
-    for (const l of ahead) log(`  ${l}`);
-    log(
-      `to publish them, on ${DEV} in ${root}: git pull --rebase ${REMOTE} ${DEV} && git push ${REMOTE} ${DEV}`,
-    );
-    return "skipped";
-  }
-  const moved =
-    currentBranch(root) === DEV
-      ? runGit(root, ["merge", "--ff-only", "-q", sha])
-      : runGit(root, ["fetch", "-q", ".", `${sha}:refs/heads/${DEV}`]);
-  if (!moved.ok) {
-    log(`local ${DEV} not fast-forwarded — git refused: ${moved.stderr}`);
-    return "skipped";
-  }
-  return "fast-forwarded";
-}
-
 /**
  * Those of `paths` whose content at `spec(p)` is already local `dev`'s: work the
  * branch carries because `dev` is unpushed, not work a run in this branch made.
@@ -3490,15 +3443,15 @@ function localDevCopies(root: string, paths: string[], spec: (p: string) => stri
 
 /**
  * What a close refusal adds when some of the paths it names are unpushed `dev`'s
- * own content: the branch inherited them, and publishing `dev` is what unblocks
- * the close. Empty when none are, so the refusal reads as it did before.
+ * own content: the branch inherited them, and bringing local `dev` level with
+ * `origin/dev` is what unblocks the close. Empty when none are.
  */
 function unpushedDevCause(root: string, inherited: number, total: number, then: string): string {
   if (inherited === 0) return "";
   const ahead = git(root, ["rev-list", "--count", `${UPSTREAM}..${DEV}`]) ?? "?";
   const tip = git(root, ["rev-parse", "--short", DEV]) ?? DEV;
   const which = inherited === total ? "all of them" : `${inherited} of them`;
-  return `\n${which} are local ${DEV}'s content (tip ${tip}, ${ahead} commit(s) ahead of ${UPSTREAM}): this branch carries unpushed ${DEV} work — publish ${DEV} (git push ${REMOTE} ${DEV})${then}`;
+  return `\n${which} are local ${DEV}'s content (tip ${tip}, ${ahead} commit(s) ahead of ${UPSTREAM}): this branch carries unpushed ${DEV} work — inspect it with git log --oneline ${UPSTREAM}..${DEV} and bring local ${DEV} level with ${UPSTREAM} by hand (publish or drop the commits)${then}`;
 }
 
 /**
@@ -3534,6 +3487,14 @@ async function landVerb(ctx: RunContext): Promise<number> {
     fid,
     "status.jsonl",
   );
+  let close: {
+    devPushes: boolean;
+    landed: Landed;
+    fetched: boolean;
+    scanResult: string;
+    worktree: Record<string, unknown> | null;
+    lockLeft: boolean;
+  };
   try {
     const devPushes = devPushesOf(root, worktreeStatus, ctx.log);
     const branch = str(ctx.flags.branch) || (devPushes ? `feat/${fid}` : currentBranch(ctx.cwd));
@@ -3554,8 +3515,7 @@ async function landVerb(ctx: RunContext): Promise<number> {
       }));
     if (typeof landed === "number") return landed;
 
-    fetchDev(root);
-    const localDev = devPushes ? fastForwardDev(root, landed.sha, ctx.log) : null;
+    const fetched = fetchDev(root).ok;
 
     // The audit: canonical docs on origin/dev, the landed body clean, the transport recorded.
     const docs = canonicalDocs(root, landed.sha, workflow, month, fid);
@@ -3620,25 +3580,45 @@ async function landVerb(ctx: RunContext): Promise<number> {
       fid,
       token: str(ctx.flags.token),
     });
-    if (released.removeFailed) throw new Stop(EXIT_LOCK_LEFT, "Lock removal failed");
-    maybePruneDisk(root, ctx.log);
-    ctx.emit({
-      shape: landed.shape,
-      transport: landed.transport,
-      landedSha: landed.sha,
-      prNumber: landed.prNumber,
-      canonicalRef: UPSTREAM,
+    close = {
+      devPushes,
+      landed,
+      fetched,
       scanResult,
-      pushAttempts: landed.pushAttempts,
-      localDev,
       worktree,
-    });
-    return EXIT.OK;
+      lockLeft: released.removeFailed === true,
+    };
   } catch (err) {
     if (!(err instanceof Stop)) throw err;
     ctx.log(err.message);
     return err.code;
   }
+
+  // The landing is verified and the exit code is fixed: the sync only reports.
+  const { devPushes, landed, fetched, scanResult, worktree, lockLeft } = close;
+  const localDev = await syncLocalDev(
+    root,
+    { runtimeDevPushes: devPushes, landed: landed.sha, fetched },
+    ctx.log,
+  );
+  ctx.log(localDev.line);
+  if (lockLeft) {
+    ctx.log("Lock removal failed");
+    return EXIT_LOCK_LEFT;
+  }
+  maybePruneDisk(root, ctx.log);
+  ctx.emit({
+    shape: landed.shape,
+    transport: landed.transport,
+    landedSha: landed.sha,
+    prNumber: landed.prNumber,
+    canonicalRef: UPSTREAM,
+    scanResult,
+    pushAttempts: landed.pushAttempts,
+    localDev,
+    worktree,
+  });
+  return EXIT.OK;
 }
 
 function anchorStampVerb(ctx: RunContext): number {
@@ -4179,11 +4159,11 @@ export const branchesCommand: CommandSpec = {
     "sync-dev": {
       summary:
         "After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved.",
-      use: "workflow",
+      use: "by-hand",
       flags: [],
       output: {
-        devLocal:
-          "fast-forwarded | current | skipped (local dev has commits origin/dev lacks, listed with the publish command, or git refused) | none (no local dev)",
+        localDev:
+          "what happened to local dev: {state: equal | fast-forwarded | ahead | divergent | blocked | unavailable | not-applicable, reason, ahead, behind, from, to, target, installed, line}; line is the one-sentence report",
         branch: "the branch the main checkout is on (unchanged)",
         installed:
           "dependency install result: true, false (failed, exit 16), null (not run: not on dev, dev did not move, or no package.json)",
@@ -4233,7 +4213,7 @@ export const branchesCommand: CommandSpec = {
         scanResult: "the landed commit body's scan: clean",
         pushAttempts: "dev pushes the direct close took (0 for a PR close)",
         localDev:
-          "fast-forwarded | current | skipped (local commits, or git refused) | none (no local dev) | null (runtime does not push dev)",
+          "what happened to local dev: {state: equal | fast-forwarded | ahead | divergent | blocked | unavailable | not-applicable, reason, ahead, behind, from, to, target, installed, line}; line is the one-sentence report",
         worktree: "the worktree removal result (runtime pushes dev), else null",
         stage:
           "exit 80 only: open (create the PR via MCP with title / body / base / head) | merge (merge via MCP with subject, empty body)",
diff --git a/.bkit/core/engine/commands/workflow/local-dev.ts b/.bkit/core/engine/commands/workflow/local-dev.ts
index a6b077b5b..95b9b72c6 100644
--- a/.bkit/core/engine/commands/workflow/local-dev.ts
+++ b/.bkit/core/engine/commands/workflow/local-dev.ts
@@ -69,11 +69,14 @@ export interface LocalDevOptions {
 }
 
 /** Fetch `origin/dev`, retrying while another git process holds the ref. */
-async function fetched(root: string): Promise<boolean> {
+async function fetched(root: string, log: (message: string) => void): Promise<boolean> {
   for (let attempt = 1; ; attempt++) {
     const res = fetchDev(root);
     if (res.ok) return true;
-    if (attempt >= TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS || !devRefRace(res.stderr)) return false;
+    if (attempt >= TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS || !devRefRace(res.stderr)) {
+      log(`git fetch origin ${DEV} failed: ${res.stderr}`);
+      return false;
+    }
     await sleep(landBackoffMs(attempt));
   }
 }
@@ -178,7 +181,7 @@ async function bringLevel(
   log: (message: string) => void,
 ): Promise<LocalDevSync> {
   const unfetched = () => report(o, "unavailable", { reason: "fetch-failed", from, to: from });
-  if (o.fetched !== true && !(await fetched(root))) return unfetched();
+  if (o.fetched !== true && !(await fetched(root, log))) return unfetched();
   const target = git(root, ["rev-parse", "-q", "--verify", UPSTREAM_REF]);
   if (target === null) return unfetched();
   const counts = git(root, ["rev-list", "--left-right", "--count", `${from}...${target}`]);
diff --git a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
index e754a9747..a5deaf376 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
@@ -930,7 +930,7 @@ describe("bkit worktrees setup — mint (resume)", () => {
     expect(r.err).toContain("1 commit(s) of unpushed dev");
     expect(r.err).toContain(`tip ${tip}`);
     expect(r.err).toContain("this branch cannot land");
-    expect(r.err).toContain("git push origin dev");
+    expect(r.err).toContain("git log --oneline origin/dev..dev");
 
     // The same worktree resumes for build, whose PR carries dev's work by design.
     const build = await setup(f.repo, "build", "--worktrees");
diff --git a/.bkit/core/engine/commands/workflow/worktrees.test.ts b/.bkit/core/engine/commands/workflow/worktrees.test.ts
index b2d978cf3..802d49c06 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.test.ts
@@ -14,6 +14,7 @@ import { COMMANDS } from "../registry";
 import { newRecord, writeParkedCommits, writeRecord } from "./ledgers";
 import {
   addAllButCopied,
+  assertShipEligible,
   EXIT_FETCH,
   EXIT_REBASE_CONFLICT,
   EXIT_REFUSED,
@@ -2151,3 +2152,61 @@ describe("bkit worktrees setup — detached-HEAD linked worktree and read-only .
     }
   });
 });
+
+/** A repo on `dev` with a bare origin and one local `dev` commit origin lacks. */
+function unpushedDev() {
+  const cwd = repo("dev");
+  const origin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-origin-")));
+  dirs.push(origin);
+  git(origin, "init", "-q", "--bare");
+  git(cwd, "remote", "add", "origin", origin);
+  git(cwd, "push", "-q", "-u", "origin", "dev");
+  fs.writeFileSync(path.join(cwd, "unpushed.txt"), "local dev work\n");
+  git(cwd, "add", "unpushed.txt");
+  git(cwd, "commit", "-qm", "unpushed dev commit");
+  return cwd;
+}
+
+describe("assertShipEligible", () => {
+  it("advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev", () => {
+    const cwd = unpushedDev();
+    let refusal = "";
+    try {
+      assertShipEligible(cwd, "HEAD");
+    } catch (err) {
+      refusal = (err as Error).message;
+    }
+    expect(refusal).toContain("unpushed dev commit");
+    expect(refusal).not.toContain("git push origin dev");
+    expect(refusal).toContain("git log --oneline origin/dev..dev");
+    expect(refusal).toMatch(/by hand/);
+  });
+});
+
+describe("bkit worktrees setup --help", () => {
+  it("EXIT_REFUSED help drops publish dev, then re-run for manual level-up", async () => {
+    const out: string[] = [];
+    const code = await runCommand(["worktrees", "setup", "--help"], [worktreesCommand], {
+      classicVerbs: new Set(),
+      cwd: repo(),
+      io: { stdout: (t) => out.push(t), stderr: (t) => out.push(t) },
+    });
+    const help = out.join("").replace(/\s+/g, " ");
+    expect(code).toBe(0);
+    expect(help).not.toContain("publish dev, then re-run");
+    expect(help).toContain("bring local dev level with origin/dev by hand, then re-run");
+  });
+});
+
+describe("worktrees setup", () => {
+  it("inheritedDevRefusal advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev", async () => {
+    const cwd = unpushedDev();
+    const wt = hostDetachedWorktree(cwd, FID);
+    const r = await setup(wt, "design", "--worktrees");
+    expect(r.code, r.err).toBe(EXIT_REFUSED);
+    expect(r.err).toContain("unpushed dev");
+    expect(r.err).not.toContain("git push origin dev");
+    expect(r.err).toContain("git log --oneline origin/dev..dev");
+    expect(r.err).toMatch(/by hand/);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index c168b6819..3e7d56dba 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -600,7 +600,7 @@ export function assertShipEligible(root: string, candidate: string): void {
     .join("; ");
   throw new CommandError(
     EXIT_REFUSED,
-    `${candidate} carries unpublished ${DEV} work: ${commits}. Publish ${DEV} separately (git push origin ${DEV}), then re-run ship; these commits must not be squashed into the feature.`,
+    `${candidate} carries unpublished ${DEV} work: ${commits}. Inspect them with git log --oneline ${ORIGIN_DEV}..${DEV} and bring local ${DEV} level with ${ORIGIN_DEV} by hand (publish or drop them) before re-running ship; these commits must not be squashed into the feature.`,
   );
 }
 
@@ -613,7 +613,7 @@ function inheritedDevRefusal(
 ): string {
   const ahead = git(root, ["rev-list", "--count", `${ORIGIN_DEV}..${DEV}`]) ?? "?";
   const tip = git(root, ["rev-parse", "--short", DEV]) ?? DEV;
-  return `${target} carries ${count} commit(s) of unpushed ${DEV} (tip ${tip}, ${ahead} commit(s) ahead of ${ORIGIN_DEV}), and a ${workflow} close lands docs and ledgers only — this branch cannot land. Publish ${DEV} (git push origin ${DEV}), then re-run.`;
+  return `${target} carries ${count} commit(s) of unpushed ${DEV} (tip ${tip}, ${ahead} commit(s) ahead of ${ORIGIN_DEV}), and a ${workflow} close lands docs and ledgers only — this branch cannot land. Inspect them with git log --oneline ${ORIGIN_DEV}..${DEV} and bring local ${DEV} level with ${ORIGIN_DEV} by hand (publish or drop them), then re-run.`;
 }
 
 const CODEX_WORKTREE_GUIDANCE = [
@@ -2320,7 +2320,7 @@ export const worktreesCommand: CommandSpec = {
         [EXIT_INSTALL]: "dependency install failed",
         [EXIT_INSTALL_COULD_NOT_RUN]: "the package manager could not run (exit 126 / 127)",
         [EXIT_REFUSED]:
-          "refused: main as the working branch (dev too, except debug in place), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (publish dev, then re-run)",
+          "refused: main as the working branch (dev too, except debug in place), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (bring local dev level with origin/dev by hand, then re-run)",
         [EXIT_WORKTREE_ADD]: "git worktree add failed",
         [EXIT_REBASE_NOT_STARTED]:
           "resume rebase could not start, even after committing what an earlier run left (e.g. a commit hook refused that commit)",
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 5f269fe3f..f6b1a79fd 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -10,3 +10,5 @@
 {"schema":3,"ts":1798601933300,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":6,"lastConfirmed":1798601933300}
 {"schema":3,"ts":1798602149190,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":7,"lastConfirmed":1798602149190}
 {"schema":3,"ts":1798602630940,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":8,"lastConfirmed":1798602630940}
+{"schema":3,"ts":1798602994456,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":9,"lastConfirmed":1798602994456}
+{"schema":3,"ts":1798606024570,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":10,"lastConfirmed":1798606024570}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index d849641d3..26846fbef 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10991,7 +10991,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
 | **Artifact tree** | A subagent's artifact is asserted under the working directory its dispatch supplied: `{WORKTREE_PATH}` for every worktree-phase agent, ship's included. The subagent's reported path is not evidence: the working-directory line in the dispatch Context is prose, and agents have written to the main checkout despite it. design / plan additionally assert no `{FID}` artifact is left untracked in the main checkout before the close squash — an untracked file at the same path makes `git merge --squash` fail with `untracked working tree files would be overwritten`. |
 | **Main-checkout staging** | Every `git add` and every `git commit` that targets the main checkout carries an explicit pathspec. `add` alone is not enough: a pathspec-less `git commit` commits the whole index, sweeping in work a user staged themselves. Worktree-phase `git add -A` is unrestricted, because that tree holds only this feature's work. |
-| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git push origin dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: local `dev` fast-forwards to the landed commit when that is a pure fast-forward (`merge --ff-only` when the main checkout is on `dev`, else the pointer alone); local `dev` already past the landed commit and on `origin/dev` (a later close fast-forwarded it) → `current`; local-only commits on `dev` (listed as `origin/dev..dev`) or git refusing (an uncommitted edit the move would overwrite) skip it with a log line, never failing the close; then the workflow-created worktree and `feat/{FID}` go. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktrees.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
+| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git log --oneline origin/dev..dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: the workflow-created worktree and `feat/{FID}` go; then `syncLocalDev` fast-forwards a local `dev` that is only behind to the fetched `origin/dev` (`merge --ff-only` and a frozen install when the main checkout is on `dev`, else the pointer alone) and reports `localDev` and its line, never failing the close. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktrees.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
 ```
 
 ### tracker-writes-are-best-effort
diff --git a/.bkit/version b/.bkit/version
index 8dcc5bdb3..946108c23 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "f2c5e5fb6392e9edc1f871cc971c5571ebd38ffecd7ab34beb2c01c261dcb645",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
+    ".bkit/workflows.md": "e5faed1b86d12e88c38c4f8a37ef0848bb14ec265ddd11a972799ff6cfdc8c83",
     ".bkit/README.md": "bc452634ab6693d1a8b7165c0671f482c3c2fd76f6894ba3cee5cf6ec96e3084",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "a7682cb81cde4399dfd3a8cff49261846f8fb41e0975910be5498e8c1ae44e38",
+    ".bkit/cli.md": "0b23893bd1317086b2e4c6b02063906b1dcebec7893a9e41a1f01778ac9e646c",
     ".claude/agents/bkit-build-plan-tests.md": "e3381dce9b724790b62883edb7dc7fe4a8da494cf14659ce2c32e3a4e1bbc45f",
     ".cursor/agents/bkit-build-plan-tests.md": "b4f53d112a23a1f439233290a9316903423c5acdca5feafb04bca7a311e50fda",
     ".opencode/agents/bkit-build-plan-tests.md": "dc295695468fb0c3f5fd757a70615feac8650bfce462369bf9e4e19f31cd975b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 6b97f9c9c..0ee68e110 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -276,7 +276,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
 | **Artifact tree** | A subagent's artifact is asserted under the working directory its dispatch supplied: `{WORKTREE_PATH}` for every worktree-phase agent, ship's included. The subagent's reported path is not evidence: the working-directory line in the dispatch Context is prose, and agents have written to the main checkout despite it. design / plan additionally assert no `{FID}` artifact is left untracked in the main checkout before the close squash — an untracked file at the same path makes `git merge --squash` fail with `untracked working tree files would be overwritten`. |
 | **Main-checkout staging** | Every `git add` and every `git commit` that targets the main checkout carries an explicit pathspec. `add` alone is not enough: a pathspec-less `git commit` commits the whole index, sweeping in work a user staged themselves. Worktree-phase `git add -A` is unrestricted, because that tree holds only this feature's work. |
-| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git push origin dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: local `dev` fast-forwards to the landed commit when that is a pure fast-forward (`merge --ff-only` when the main checkout is on `dev`, else the pointer alone); local `dev` already past the landed commit and on `origin/dev` (a later close fast-forwarded it) → `current`; local-only commits on `dev` (listed as `origin/dev..dev`) or git refusing (an uncommitted edit the move would overwrite) skip it with a log line, never failing the close; then the workflow-created worktree and `feat/{FID}` go. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktrees.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
+| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git log --oneline origin/dev..dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: the workflow-created worktree and `feat/{FID}` go; then `syncLocalDev` fast-forwards a local `dev` that is only behind to the fetched `origin/dev` (`merge --ff-only` and a frozen install when the main checkout is on `dev`, else the pointer alone) and reports `localDev` and its line, never failing the close. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktrees.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
 
 ### `status.jsonl` — workflow state SoT
 
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 30f563f33..6617fdfad 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -26,7 +26,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { TIMEOUTS } from "../../shared/timeouts.js";
 import { schedule as scheduleDiskPrune } from "./disk.js";
 import { activeRecord, bookPathspecs, checkOnlyBookkeeping, commitBookkeeping, gitRaw, markRecordPushed, nulList, recordOnBranch, } from "./ledgers.js";
-import { install } from "./local-dev.js";
+import { syncLocalDev } from "./local-dev.js";
 import { releaseLock, resolveMonth, workflowLockPath } from "./locks.js";
 import { appendTestSpan, testsLockStatus, underTestsLock } from "./junit.js";
 import { EXIT_BASE_NOT_DEV, FORCE_BUILD, closeTransportRow, crossCheckRows, mergePr, openPrFor, probePr, } from "./prs.js";
@@ -1130,7 +1130,7 @@ async function pushOwnCommits(cwd, rec, o, log, notPushed) {
     switch (res.kind) {
         case "landed":
             markRecordPushed(cwd, rec.fid, pending);
-            log(`pushed ${pending.length} commit(s) of the run to ${DEV} as copies on a fresh ${UPSTREAM} (${res.sha.slice(0, 12)}); local ${DEV} still holds the originals beside other commits — resync with: git pull --rebase ${REMOTE} ${DEV}`);
+            log(`pushed ${pending.length} commit(s) of the run to ${DEV} as copies on a fresh ${UPSTREAM} (${res.sha.slice(0, 12)}); local ${DEV} still holds the originals beside other commits — the localDev line reports what to do`);
             return {
                 code: EXIT.OK,
                 out: {
@@ -2539,22 +2539,18 @@ function maybePruneDisk(root, log) {
     }
 }
 /**
- * Ship Step 11: after the merge, bring local dev up to origin/dev by a pure
- * fast-forward without checking anything out, then a frozen install when the
- * main checkout is on dev and moved. Never pushes.
+ * Bring local dev level with origin/dev by hand (`syncLocalDev`) and report it.
+ * A failed fetch or a failed frozen install has its own exit code. Never pushes.
  */
-function syncDevVerb(ctx) {
+async function syncDevVerb(ctx) {
     const root = repoRoot(ctx.cwd);
-    const fetch = fetchDev(root);
-    if (!fetch.ok) {
-        ctx.log(`git fetch ${REMOTE} ${DEV} failed: ${fetch.stderr}`);
+    const localDev = await syncLocalDev(root, { runtimeDevPushes: true }, ctx.log);
+    ctx.log(localDev.line);
+    if (localDev.reason === "fetch-failed")
         return EXIT_FETCH_FAILED;
-    }
-    const devLocal = fastForwardDev(root, git(root, ["rev-parse", UPSTREAM]) ?? "", ctx.log);
-    const branch = currentBranch(root);
-    const installed = branch === DEV && devLocal === "fast-forwarded" ? install(root, ctx.log) : null;
+    const { installed } = localDev;
     maybePruneDisk(root, ctx.log);
-    ctx.emit({ devLocal, branch, installed });
+    ctx.emit({ localDev, branch: currentBranch(root), installed });
     return installed === false ? EXIT_INSTALL_FAILED : EXIT.OK;
 }
 // ---------------------------------------------------------------------------
@@ -2827,43 +2823,6 @@ async function landPr(ctx, root, o) {
         throw new Stop(EXIT_LAND_STOPPED, "fetch of origin/dev after the merge failed");
     return { shape: "pr", transport, sha, prNumber: Number(prNumber), pushAttempts: 0 };
 }
-/**
- * Bring local dev up to `sha` when that is a pure fast-forward — `merge
- * --ff-only` when the main checkout is on dev, else move the branch pointer
- * alone; nothing is checked out or pushed. Local dev already past `sha` and on
- * origin/dev (a later landing fast-forwarded it) is current. Local commits
- * origin/dev lacks (listed with the command that publishes them), or git refusing
- * (an uncommitted edit the move would overwrite, dev checked out in another
- * worktree), skip it with a log line: what landed is on origin/dev either way.
- */
-function fastForwardDev(root, sha, log) {
-    const local = git(root, ["rev-parse", "-q", "--verify", `refs/heads/${DEV}`]);
-    if (local === null)
-        return "none";
-    if (local === sha)
-        return "current";
-    const isAncestor = (a, b) => runGit(root, ["merge-base", "--is-ancestor", a, b]).ok;
-    if (!isAncestor(local, sha)) {
-        if (isAncestor(sha, local) && isAncestor(local, UPSTREAM))
-            return "current";
-        const ahead = (git(root, ["log", "--format=%h %s", `${UPSTREAM}..${local}`]) ?? "")
-            .split("\n")
-            .filter((l) => l !== "");
-        log(`local ${DEV} has ${ahead.length} commit(s) ${UPSTREAM} does not — not fast-forwarded:`);
-        for (const l of ahead)
-            log(`  ${l}`);
-        log(`to publish them, on ${DEV} in ${root}: git pull --rebase ${REMOTE} ${DEV} && git push ${REMOTE} ${DEV}`);
-        return "skipped";
-    }
-    const moved = currentBranch(root) === DEV
-        ? runGit(root, ["merge", "--ff-only", "-q", sha])
-        : runGit(root, ["fetch", "-q", ".", `${sha}:refs/heads/${DEV}`]);
-    if (!moved.ok) {
-        log(`local ${DEV} not fast-forwarded — git refused: ${moved.stderr}`);
-        return "skipped";
-    }
-    return "fast-forwarded";
-}
 /**
  * Those of `paths` whose content at `spec(p)` is already local `dev`'s: work the
  * branch carries because `dev` is unpushed, not work a run in this branch made.
@@ -2879,8 +2838,8 @@ function localDevCopies(root, paths, spec) {
 }
 /**
  * What a close refusal adds when some of the paths it names are unpushed `dev`'s
- * own content: the branch inherited them, and publishing `dev` is what unblocks
- * the close. Empty when none are, so the refusal reads as it did before.
+ * own content: the branch inherited them, and bringing local `dev` level with
+ * `origin/dev` is what unblocks the close. Empty when none are.
  */
 function unpushedDevCause(root, inherited, total, then) {
     if (inherited === 0)
@@ -2888,7 +2847,7 @@ function unpushedDevCause(root, inherited, total, then) {
     const ahead = git(root, ["rev-list", "--count", `${UPSTREAM}..${DEV}`]) ?? "?";
     const tip = git(root, ["rev-parse", "--short", DEV]) ?? DEV;
     const which = inherited === total ? "all of them" : `${inherited} of them`;
-    return `\n${which} are local ${DEV}'s content (tip ${tip}, ${ahead} commit(s) ahead of ${UPSTREAM}): this branch carries unpushed ${DEV} work — publish ${DEV} (git push ${REMOTE} ${DEV})${then}`;
+    return `\n${which} are local ${DEV}'s content (tip ${tip}, ${ahead} commit(s) ahead of ${UPSTREAM}): this branch carries unpushed ${DEV} work — inspect it with git log --oneline ${UPSTREAM}..${DEV} and bring local ${DEV} level with ${UPSTREAM} by hand (publish or drop the commits)${then}`;
 }
 /**
  * Uncommitted or untracked files in the feature worktree; [] when there is no
@@ -2911,6 +2870,7 @@ async function landVerb(ctx) {
     const root = repoRoot(ctx.cwd);
     const month = resolveMonth(root, fid, str(ctx.flags.month));
     const worktreeStatus = path.join(git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, "docs", "plans", month, "logs", fid, "status.jsonl");
+    let close;
     try {
         const devPushes = devPushesOf(root, worktreeStatus, ctx.log);
         const branch = str(ctx.flags.branch) || (devPushes ? `feat/${fid}` : currentBranch(ctx.cwd));
@@ -2931,8 +2891,7 @@ async function landVerb(ctx) {
             }));
         if (typeof landed === "number")
             return landed;
-        fetchDev(root);
-        const localDev = devPushes ? fastForwardDev(root, landed.sha, ctx.log) : null;
+        const fetched = fetchDev(root).ok;
         // The audit: canonical docs on origin/dev, the landed body clean, the transport recorded.
         const docs = canonicalDocs(root, landed.sha, workflow, month, fid);
         const main = `docs/plans/${month}/${fid}-${workflow}.md`;
@@ -2983,21 +2942,14 @@ async function landVerb(ctx) {
             fid,
             token: str(ctx.flags.token),
         });
-        if (released.removeFailed)
-            throw new Stop(EXIT_LOCK_LEFT, "Lock removal failed");
-        maybePruneDisk(root, ctx.log);
-        ctx.emit({
-            shape: landed.shape,
-            transport: landed.transport,
-            landedSha: landed.sha,
-            prNumber: landed.prNumber,
-            canonicalRef: UPSTREAM,
+        close = {
+            devPushes,
+            landed,
+            fetched,
             scanResult,
-            pushAttempts: landed.pushAttempts,
-            localDev,
             worktree,
-        });
-        return EXIT.OK;
+            lockLeft: released.removeFailed === true,
+        };
     }
     catch (err) {
         if (!(err instanceof Stop))
@@ -3005,6 +2957,27 @@ async function landVerb(ctx) {
         ctx.log(err.message);
         return err.code;
     }
+    // The landing is verified and the exit code is fixed: the sync only reports.
+    const { devPushes, landed, fetched, scanResult, worktree, lockLeft } = close;
+    const localDev = await syncLocalDev(root, { runtimeDevPushes: devPushes, landed: landed.sha, fetched }, ctx.log);
+    ctx.log(localDev.line);
+    if (lockLeft) {
+        ctx.log("Lock removal failed");
+        return EXIT_LOCK_LEFT;
+    }
+    maybePruneDisk(root, ctx.log);
+    ctx.emit({
+        shape: landed.shape,
+        transport: landed.transport,
+        landedSha: landed.sha,
+        prNumber: landed.prNumber,
+        canonicalRef: UPSTREAM,
+        scanResult,
+        pushAttempts: landed.pushAttempts,
+        localDev,
+        worktree,
+    });
+    return EXIT.OK;
 }
 function anchorStampVerb(ctx) {
     const rel = String(ctx.flags.file);
@@ -3507,10 +3480,10 @@ export const branchesCommand = {
         },
         "sync-dev": {
             summary: "After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved.",
-            use: "workflow",
+            use: "by-hand",
             flags: [],
             output: {
-                devLocal: "fast-forwarded | current | skipped (local dev has commits origin/dev lacks, listed with the publish command, or git refused) | none (no local dev)",
+                localDev: "what happened to local dev: {state: equal | fast-forwarded | ahead | divergent | blocked | unavailable | not-applicable, reason, ahead, behind, from, to, target, installed, line}; line is the one-sentence report",
                 branch: "the branch the main checkout is on (unchanged)",
                 installed: "dependency install result: true, false (failed, exit 16), null (not run: not on dev, dev did not move, or no package.json)",
             },
@@ -3557,7 +3530,7 @@ export const branchesCommand = {
                 canonicalRef: "origin/dev — where the canonical docs were verified",
                 scanResult: "the landed commit body's scan: clean",
                 pushAttempts: "dev pushes the direct close took (0 for a PR close)",
-                localDev: "fast-forwarded | current | skipped (local commits, or git refused) | none (no local dev) | null (runtime does not push dev)",
+                localDev: "what happened to local dev: {state: equal | fast-forwarded | ahead | divergent | blocked | unavailable | not-applicable, reason, ahead, behind, from, to, target, installed, line}; line is the one-sentence report",
                 worktree: "the worktree removal result (runtime pushes dev), else null",
                 stage: "exit 80 only: open (create the PR via MCP with title / body / base / head) | merge (merge via MCP with subject, empty body)",
             },
diff --git a/dist/commands/workflow/local-dev.js b/dist/commands/workflow/local-dev.js
index 2f47d5567..c5bc8d3e1 100644
--- a/dist/commands/workflow/local-dev.js
+++ b/dist/commands/workflow/local-dev.js
@@ -14,13 +14,15 @@ const UPSTREAM = `origin/${DEV}`;
 const LOCAL_REF = `refs/heads/${DEV}`;
 const UPSTREAM_REF = `refs/remotes/${UPSTREAM}`;
 /** Fetch `origin/dev`, retrying while another git process holds the ref. */
-async function fetched(root) {
+async function fetched(root, log) {
     for (let attempt = 1;; attempt++) {
         const res = fetchDev(root);
         if (res.ok)
             return true;
-        if (attempt >= TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS || !devRefRace(res.stderr))
+        if (attempt >= TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS || !devRefRace(res.stderr)) {
+            log(`git fetch origin ${DEV} failed: ${res.stderr}`);
             return false;
+        }
         await sleep(landBackoffMs(attempt));
     }
 }
@@ -108,7 +110,7 @@ function editsInTheWay(root, from, target) {
 /** Fetch, count and move local `dev` from `from`. */
 async function bringLevel(root, from, o, log) {
     const unfetched = () => report(o, "unavailable", { reason: "fetch-failed", from, to: from });
-    if (o.fetched !== true && !(await fetched(root)))
+    if (o.fetched !== true && !(await fetched(root, log)))
         return unfetched();
     const target = git(root, ["rev-parse", "-q", "--verify", UPSTREAM_REF]);
     if (target === null)
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index e2102e280..72d4e0df4 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -508,13 +508,13 @@ export function assertShipEligible(root, candidate) {
     const commits = inherited
         .map((sha) => git(root, ["show", "-s", "--format=%h %s", sha]) ?? sha)
         .join("; ");
-    throw new CommandError(EXIT_REFUSED, `${candidate} carries unpublished ${DEV} work: ${commits}. Publish ${DEV} separately (git push origin ${DEV}), then re-run ship; these commits must not be squashed into the feature.`);
+    throw new CommandError(EXIT_REFUSED, `${candidate} carries unpublished ${DEV} work: ${commits}. Inspect them with git log --oneline ${ORIGIN_DEV}..${DEV} and bring local ${DEV} level with ${ORIGIN_DEV} by hand (publish or drop them) before re-running ship; these commits must not be squashed into the feature.`);
 }
 /** Why a docs-only branch carrying unpushed `dev` cannot land, and what unblocks it. */
 function inheritedDevRefusal(root, target, workflow, count) {
     const ahead = git(root, ["rev-list", "--count", `${ORIGIN_DEV}..${DEV}`]) ?? "?";
     const tip = git(root, ["rev-parse", "--short", DEV]) ?? DEV;
-    return `${target} carries ${count} commit(s) of unpushed ${DEV} (tip ${tip}, ${ahead} commit(s) ahead of ${ORIGIN_DEV}), and a ${workflow} close lands docs and ledgers only — this branch cannot land. Publish ${DEV} (git push origin ${DEV}), then re-run.`;
+    return `${target} carries ${count} commit(s) of unpushed ${DEV} (tip ${tip}, ${ahead} commit(s) ahead of ${ORIGIN_DEV}), and a ${workflow} close lands docs and ledgers only — this branch cannot land. Inspect them with git log --oneline ${ORIGIN_DEV}..${DEV} and bring local ${DEV} level with ${ORIGIN_DEV} by hand (publish or drop them), then re-run.`;
 }
 const CODEX_WORKTREE_GUIDANCE = [
     'If you are running in Codex, `.git` is read-only under `sandbox_mode = "workspace-write"`.',
@@ -2023,7 +2023,7 @@ export const worktreesCommand = {
                 [EXIT_FETCH]: "could not fetch from origin",
                 [EXIT_INSTALL]: "dependency install failed",
                 [EXIT_INSTALL_COULD_NOT_RUN]: "the package manager could not run (exit 126 / 127)",
-                [EXIT_REFUSED]: "refused: main as the working branch (dev too, except debug in place), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (publish dev, then re-run)",
+                [EXIT_REFUSED]: "refused: main as the working branch (dev too, except debug in place), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (bring local dev level with origin/dev by hand, then re-run)",
                 [EXIT_WORKTREE_ADD]: "git worktree add failed",
                 [EXIT_REBASE_NOT_STARTED]: "resume rebase could not start, even after committing what an earlier run left (e.g. a commit hook refused that commit)",
                 [EXIT_NOT_A_WORKTREE]: ".worktrees/{fid} exists but is not a registered git worktree",
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 794585cb2..71229352f 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1076,3 +1076,4 @@
 {"schema":3,"ts":1798588125901,"firstTs":1794699116282,"updates":2,"kind":"deferral","key":"803-close-codex-opencode-challenge-low-bkit-core-engine-checks-before-files-ts-158","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803-close-codex-opencode","1365-cloud-network-open-on-every-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A consumer deletes the fingerprint compare from their adopted bootstrap but keeps the template's header comment that names `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, and `bkit check` stays silent","description":"LOW build challenge finding at .bkit/core/engine/checks/before/files.ts:158: A consumer deletes the fingerprint compare from their adopted bootstrap but keeps the template's header comment that names `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, and `bkit check` stays silent. Done when: `detectCloudBootstrapFingerprintMissing` matches the variable only on non-comment lines (drop lines matching `^\\s*#` first, as `detectPlaywrightReporterHostile` in the same file does), so a copy that mentions the variable only in a comment (the template's own lines 21-22 `# Customise: the BKIT_CLOUD_ALLOWLIST_FINGERPRINT block ...`) is still reported, while a customised copy that reads it in code raises nothing.","source":".bkit/core/engine/checks/before/files.ts:158","status":"CLOSED"}
 {"schema":3,"ts":1798588125906,"firstTs":1794710170700,"updates":2,"kind":"deferral","key":"803-close-codex-opencode-challenge-low-bkit-core-engine-install-cloud-env-ts-711","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803-close-codex-opencode","1365-cloud-network-open-on-every-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An operator follows the Claude paste note and sets `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` \"in the setup script\", and every session then warns that the variable is not set","description":"LOW build challenge finding at .bkit/core/engine/install/cloud-env.ts:711: An operator follows the Claude paste note and sets `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` \"in the setup script\", and every session then warns that the variable is not set. Done when: The `renderCloudNetworkAllowlist` note names only the environment's **Environment variables** field as the place to set `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, matching `.bkit/core/.bkit/cloud.md` § Network access step 4. Today it offers \"(or the setup script)\", but the setup script runs once as root and is snapshotted (`cloud.md:98`), so an `export` there never reaches the SessionStart hook's environment, and `bkit upgrade` re-stamps the generated script for a fresh paste (`cloud.md:137`), which drops a hand-added line.","source":".bkit/core/engine/install/cloud-env.ts:711","status":"CLOSED"}
 {"schema":3,"ts":1798588125908,"firstTs":1794710170710,"updates":2,"kind":"deferral","key":"803-close-codex-opencode-challenge-low-bkit-core-engine-install-cloud-env-ts-877","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803-close-codex-opencode","1365-cloud-network-open-on-every-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An operator rotates `BKIT_GH_TOKEN` by re-pasting § 4 of `.claude/bkit-cloud.md` into the Environment variables field, the hand-added `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` line is wiped, and the fingerprint compare silently stops matching","description":"LOW build challenge finding at .bkit/core/engine/install/cloud-env.ts:877: An operator rotates `BKIT_GH_TOKEN` by re-pasting § 4 of `.claude/bkit-cloud.md` into the Environment variables field, the hand-added `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` line is wiped, and the fingerprint compare silently stops matching. Done when: The owner decides whether the Claude § 4 environment-variables block (`writeClaudeCloudDoc`, `@@CLOUD_ENV_VARS@@`) carries `BKIT_CLOUD_ALLOWLIST_FINGERPRINT=<fingerprint>` so a re-paste keeps it, or whether the § 2 note and `cloud.md` § Network access tell the operator to re-add the line after every § 4 paste. No agent can settle it, because the plan decided `renderCloudEnvBlock` stays unchanged (it is shared with the Cursor and Codex docs), and changing that is a plan change. Today the variable lives only in the § 2 prose, while § 4 is the block bkit tells operators to paste whole.","source":".bkit/core/engine/install/cloud-env.ts:877","status":"CLOSED"}
+{"schema":3,"ts":1798603325075,"firstTs":1794292127344,"updates":4,"kind":"deferral","key":"849-publish-dev-advice-stays-with-842","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-implement"},"references":["849","842","849 issue comment 2026-11-10","docs/plans/202611/849-keep-local-dev-plan.md § Out of Scope",".bkit/core/engine/commands/workflow/branches.ts",".bkit/core/engine/commands/workflow/worktrees.ts","#1315 — Reword the publish-dev advice in the ship refusals","https://github.com/cbartens/bkit/issues/1315",".bkit/core/engine/commands/workflow/worktrees.test.ts"],"type":"issue","category":"agentic","severity":"LOW","reason":"scope-declared","summary":"The publish dev (git push origin dev) advice in unpushedDevCause, inheritedDevRefusal, assertShipEligible and the setup help text is reworded","description":"The issue comment of 2026-11-10 leaves this advice unchanged in the local dev sync plan. #842 has shipped (842-ship-fails-local) without rewording it, so no open issue owns it; this row is its record until the owner files one. Tracked by #1315 (Reword the publish-dev advice in the ship refusals), filed 2026-12-21 from the 202612 triage audit.","remediation":"Done: the four sites point at git log --oneline origin/dev..dev and bringing local dev level with origin/dev by hand.","source":"phase","status":"CLOSED"}
diff --git a/docs/observability.md b/docs/observability.md
index d348f1b29..9c868b05d 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -120,6 +120,7 @@ The local `dev` sync (`commands/workflow/local-dev.ts`) logs under the calling c
 
 - `Local dev:` — the result sentence, in the output's `localDev.line` and wherever a command logs it.
 - `local dev sync` — `warning: local dev sync hit an internal error: {stack}`, or `warning: local dev sync could not count {from}...{target}`; the command's exit code is unchanged.
+- `git fetch origin dev failed` — `git fetch origin dev failed: {stderr}`, when the sync's own fetch fails.
 
 ### `[bkit-decisions]` prefix
 
