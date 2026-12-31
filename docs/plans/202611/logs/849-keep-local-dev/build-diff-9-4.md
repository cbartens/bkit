diff --git a/.bkit/cli.md b/.bkit/cli.md
index 6b6989e93..893fd9331 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -94,7 +94,7 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 | `force-build` | workflow | **`--fid`** **`--file`** **`--workflow`** `--label` `--open-pr` `--title-set` | Force a full CI build: put [force build] on the open PR's title, then push an empty marker commit (once per run). |
 | `rebase` | workflow | `--log-file` `--sentinel` `--file` | Drive a rebase to completion, auto-resolving ledger (union), lockfile (regenerate), generated-register (take the target's copy, rebuild after), embedded generated-block (take the target's block, merge the rest, rebuild after) and install-record (merge entry by entry, the target's value where both changed) and the feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/`, `{FID}-plan.md`; take the target's copy) conflicts; refuse and abort on anything else. |
 | `sync-dev` | by hand | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
-| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. |
+| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose landing is on origin/dev and whose branch is gone pushes nothing: it audits and reports that landing. |
 | `anchor-stamp` | workflow | **`--file`** **`--base-sha`** `--base-ref` `--design` | Put a <!-- bkit:anchor --> block recording the base commit and bkit release on top of a design/plan doc or audit report (idempotent). |
 | `anchor-read` | by hand | **`--file`** `--field` `--against` `--against-dev-base` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 1099d559e..2d824d982 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -94,7 +94,7 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 | `force-build` | workflow | **`--fid`** **`--file`** **`--workflow`** `--label` `--open-pr` `--title-set` | Force a full CI build: put [force build] on the open PR's title, then push an empty marker commit (once per run). |
 | `rebase` | workflow | `--log-file` `--sentinel` `--file` | Drive a rebase to completion, auto-resolving ledger (union), lockfile (regenerate), generated-register (take the target's copy, rebuild after), embedded generated-block (take the target's block, merge the rest, rebuild after) and install-record (merge entry by entry, the target's value where both changed) and the feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/`, `{FID}-plan.md`; take the target's copy) conflicts; refuse and abort on anything else. |
 | `sync-dev` | by hand | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
-| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. |
+| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose landing is on origin/dev and whose branch is gone pushes nothing: it audits and reports that landing. |
 | `anchor-stamp` | workflow | **`--file`** **`--base-sha`** `--base-ref` `--design` | Put a <!-- bkit:anchor --> block recording the base commit and bkit release on top of a design/plan doc or audit report (idempotent). |
 | `anchor-read` | by hand | **`--file`** `--field` `--against` `--against-dev-base` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 202ebcdb6..2f595d680 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -144,6 +144,12 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
   - `bkit workflows handover --flush` (ship Failure Path) / `--push` from `dev` / `main` / detached (design / plan / build / debug Failure Path): `chore({FID}): {phase} FAILED bkit [skip ci]`; `--push` refused → tree keeps it; `--flush` → `ship-failed/{FID}` PR (a branch left on origin by an earlier attempt is merged into the record, gated by the landing gate before the branch push, and its open PR reused). From a `dev` / `main` / detached checkout only the run's own record is carried (§ Failure Path), then handed back.
   - `bkit roadmap mirror`: build / debug; an attempt that committed nothing never counts as mirrored.
   - `bkit branches land` reads `RUNTIME_DEVPUSHES` from the run's `runtime-resolved` row (no row → fresh detect). It picks the default `{BRANCH}` (`true` → `feat/{FID}`, `false` → the current branch) and gates only what surrounds the landing: stray-artifact check, local `dev` fast-forward, worktree + `feat/{FID}` teardown.
+  - A `bkit branches land` re-run lands a `{BRANCH}` that still exists again, as on a first run. With nothing new on it, `dev` gains one bookkeeping commit (`.bkit/issues.jsonl`, `docs/roadmap.md`).
+  - A re-run without `--pr` whose `{BRANCH}` is gone looks on the fetched `origin/dev` for the newest commit that holds the canonical doc and is titled `docs({FID}): {phase} DONE` or `docs({FID}): {phase} DONE bkit [skip ci]`, each with or without GitHub's ` (#{number})`.
+    - Found → nothing is pushed, and that landing is audited, cleaned up after and reported (`shape: local`, `transport: git`).
+    - None → there is nothing to land → exit 17.
+    - A failed fetch → exit 10, and an unreadable history → exit 17; neither claims a landing.
+  - A re-run with `--pr` and `--merged-sha` whose `{BRANCH}` is gone, for a commit that is on the fetched `origin/dev` and holds the canonical doc, reports that commit without comparing the branch.
 - **PR-mode design / plan closes must push before `bkit prs open`:** PR creation and `gh pr merge` act on the remote, so a close commit that is only committed locally never enters the PR and never reaches `dev`. The direct push lands one commit built off `origin/dev` and is unaffected; the PR branch produces two local commits (`chore({FID}): close-workflow` carrying the `status.jsonl` rows and close telemetry, then `docs({FID}): {phase} roadmap update` carrying `.bkit/issues.jsonl` + `docs/roadmap.md`) and needs an explicit `bkit branches push --mode=feature` to publish them. The push sits after the stray guard, so nothing unvetted is published, and before `bkit prs open --existing=reuse`. The build / debug close already pushes the feature branch. Leaving the push out silently loses every design / plan close on the PR path.
 - **`bkit workflows close` runs in the worktree, before the squash, in both close modes:** the `workflow-done` row and the telemetry rows ride the `chore({FID}): close-workflow` commit on `feat/{FID}`, so the squash (direct push) or the PR carries them to `dev`. `status.jsonl` and `.bkit/stats.jsonl` are `merge=union`, so the squash concatenates them with `dev`'s copies.
 - **`[skip ci]` scope:** deliberate `bkit [skip ci]` on docs-only commit subjects is the CI-minutes convention and stays. The defect it is confused with is a squash merge whose default body concatenates the head branch's commit subjects and so inherits a token. That is why `bkit prs scan-body` scans the body only, and why every close passes an explicit `--body ""`.
diff --git a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
index 3d72f2782..da745b2d4 100644
--- a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
@@ -110,7 +110,15 @@ function initFixture(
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
+    /** Flags appended to the line, as a PR close re-entry does. */
+    args?: string;
+  } = {},
 ): { status: number | null; stdout: string; stderr: string } {
   const FID = opts.fid ?? DEFAULT_FID;
   const script = landLine(workflow)
@@ -123,8 +131,9 @@ function runClose(
     .replaceAll("{BRANCH}", `feat/${FID}`);
   expect(script).not.toMatch(/\{[A-Z_]+\}/);
   // The worktree is the cwd the orchestrator runs the close from; the line cds to the main checkout.
-  const res = spawnSync("bash", ["-c", opts.json ? `${script} --json` : script], {
-    cwd: path.join(repo, ".worktrees", FID),
+  const line = [script, opts.args, opts.json ? "--json" : ""].filter(Boolean).join(" ");
+  const res = spawnSync("bash", ["-c", line], {
+    cwd: opts.cwd ?? path.join(repo, ".worktrees", FID),
     encoding: "utf-8",
     env: { ...process.env, BKIT_RUNTIME: "LOCAL", ...opts.env },
   });
@@ -278,6 +287,240 @@ describe.each(["design", "plan"] as const)("bkit-%s.md local close squash", (wor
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
+});
+
+describe("bkit-plan.md close run again after its landing", () => {
+  const wtOf = (fx: Fixture) => path.join(fx.repo, ".worktrees", FID);
+  const statusRows = `docs/plans/${MONTH}/logs/${FID}/status.jsonl`;
+
+  function rerun(
+    fx: Fixture,
+    opts: { args?: string; env?: Record<string, string> } = {},
+  ): { status: number | null; stdout: string; stderr: string } {
+    return runClose("plan", fx.repo, { json: true, cwd: fx.repo, ...opts });
+  }
+
+  const landedShaOf = (stdout: string) => (JSON.parse(stdout) as { landedSha: string }).landedSha;
+
+  /** A first close that keeps the branch and worktree, as the worktree holds an uncommitted file. */
+  function landKept(fx: Fixture): string {
+    write(path.join(wtOf(fx), "wip.txt"), "wip\n");
+    const first = rerun(fx);
+    expect(first.status, first.stderr).toBe(0);
+    expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
+    return landedShaOf(first.stdout);
+  }
+
+  function commitInWorktree(fx: Fixture, file: string, content: string): void {
+    write(path.join(wtOf(fx), file), content);
+    git(wtOf(fx), "add", "--", file);
+    git(wtOf(fx), "commit", "-q", "-m", "new work");
+  }
+
+  it("lands a kept branch with nothing new again, and keeps it and its uncommitted file", () => {
+    const fx = initFixture("plan");
+    const firstSha = landKept(fx);
+    const tip = git(fx.repo, "rev-parse", `feat/${FID}`);
+
+    const res = rerun(fx);
+
+    expect(res.status, res.stderr).toBe(0);
+    expect(JSON.parse(res.stdout)).toMatchObject({
+      canonicalRef: "origin/dev",
+      worktree: { removed: false, reason: "uncommitted" },
+    });
+    // One bookkeeping commit follows the first landing.
+    expect(remoteDev(fx.repo)).toBe(landedShaOf(res.stdout));
+    expect(git(fx.repo, "rev-parse", "origin/dev~1")).toBe(firstSha);
+    expect(git(fx.repo, "diff", "--name-only", firstSha, "origin/dev").split("\n").sort()).toEqual([
+      ".bkit/issues.jsonl",
+      "docs/roadmap.md",
+    ]);
+    expect(git(fx.repo, "rev-parse", `feat/${FID}`)).toBe(tip);
+    expect(fs.readFileSync(path.join(wtOf(fx), "wip.txt"), "utf8")).toBe("wip\n");
+  });
+
+  it("still lands a kept branch that gained a row, a doc or a hand-written line since its landing", () => {
+    const ledger = ".bkit/notes.jsonl";
+    const changes: Array<[string, (fx: Fixture) => void, (fx: Fixture) => void]> = [
+      [
+        "a new status row",
+        (fx) => commitInWorktree(fx, statusRows, '{"type":"workflow-started"}\n{"type":"again"}\n'),
+        (fx) => expect(git(fx.repo, "show", `origin/dev:${statusRows}`)).toContain('"again"'),
+      ],
+      [
+        "a new doc",
+        (fx) => commitInWorktree(fx, `docs/plans/${MONTH}/logs/${FID}/more.md`, "more\n"),
+        (fx) =>
+          expect(git(fx.repo, "show", `origin/dev:docs/plans/${MONTH}/logs/${FID}/more.md`)).toBe(
+            "more",
+          ),
+      ],
+      [
+        "a new roadmap line",
+        (fx) => commitInWorktree(fx, "docs/roadmap.md", `# Roadmap\n- ${FID}\n- by hand\n`),
+        (fx) =>
+          expect(git(fx.repo, "log", "--format=%s", "origin/dev", "-n", "1")).toBe(
+            `docs(${FID}): plan DONE bkit [skip ci]`,
+          ),
+      ],
+      [
+        "a removed ledger row",
+        (fx) => commitInWorktree(fx, ledger, ""),
+        (fx) =>
+          expect(git(fx.repo, "log", "--format=%s", "origin/dev", "-n", "1")).toBe(
+            `docs(${FID}): plan DONE bkit [skip ci]`,
+          ),
+      ],
+    ];
+    for (const [name, change, landed] of changes) {
+      const fx = initFixture("plan");
+      // A ledger row dev and the branch both held before the landing.
+      write(path.join(fx.repo, ledger), '{"row":1}\n');
+      git(fx.repo, "add", "--", ledger);
+      git(fx.repo, "commit", "-q", "-m", "ledger");
+      git(fx.repo, "push", "-q", "origin", "dev");
+      git(wtOf(fx), "merge", "-q", "--no-edit", "dev");
+      landKept(fx);
+      const devAfter = remoteDev(fx.repo);
+      change(fx);
+
+      const res = rerun(fx);
+
+      expect(res.status, `${name}: ${res.stderr}`).toBe(0);
+      expect(remoteDev(fx.repo), name).not.toBe(devAfter);
+      landed(fx);
+    }
+  });
+
+  it("reports the given merge commit on a --pr re-run only when the branch is gone", () => {
+    const fx = initFixture("plan");
+    const bin = path.join(path.dirname(fx.repo), "stub-bin");
+    write(path.join(bin, "gh"), "#!/bin/sh\nexit 4\n");
+    fs.chmodSync(path.join(bin, "gh"), 0o755);
+    const env = { PATH: `${bin}${path.delimiter}${process.env.PATH}` };
+    const branchTip = git(fx.repo, "rev-parse", `feat/${FID}`);
+    const first = rerun(fx);
+    expect(first.status, first.stderr).toBe(0);
+    const landedSha = landedShaOf(first.stdout);
+    const devAfter = remoteDev(fx.repo);
+
+    const res = rerun(fx, { args: `--pr=7 --merged-sha=${landedSha}`, env });
+
+    expect(res.status, res.stderr).toBe(0);
+    expect(JSON.parse(res.stdout)).toMatchObject({
+      landedSha,
+      canonicalRef: "origin/dev",
+      prNumber: 7,
+    });
+    // A commit that is not on origin/dev, or does not hold the doc, proves no landing.
+    // 18: the branch comparison fails. 3: the commit holds no status file to audit.
+    for (const [sha, status] of [
+      [branchTip, 18],
+      [fx.devBefore, 3],
+    ] as const) {
+      const wrong = rerun(fx, { args: `--pr=7 --merged-sha=${sha}`, env });
+      expect(wrong.status, wrong.stderr).toBe(status);
+    }
+    expect(remoteDev(fx.repo)).toBe(devAfter);
+
+    // With the branch present, its new work is compared and kept.
+    git(fx.repo, "branch", `feat/${FID}`, branchTip);
+    git(fx.repo, "worktree", "add", "-q", wtOf(fx), `feat/${FID}`);
+    commitInWorktree(fx, `docs/plans/${MONTH}/logs/${FID}/more.md`, "more\n");
+    const kept = rerun(fx, { args: `--pr=7 --merged-sha=${landedSha}`, env });
+
+    expect(kept.status, kept.stderr).toBe(18);
+    expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
+  });
+
+  /** Squash feat/{FID} onto origin/dev under `subject`, as a PR merge does, and drop the branch. */
+  function mergeAs(fx: Fixture, subject: string): string {
+    const other = path.join(path.dirname(fx.repo), "other");
+    const remote = path.join(path.dirname(fx.repo), "remote.git");
+    execFileSync("git", ["clone", "-q", "-b", "dev", remote, other]);
+    git(other, "config", "user.email", "t@t.t");
+    git(other, "config", "user.name", "t");
+    git(other, "merge", "--squash", "-q", `origin/feat/${FID}`);
+    git(other, "commit", "-q", "-m", subject);
+    git(other, "push", "-q", "origin", "dev");
+    git(fx.repo, "worktree", "remove", "--force", wtOf(fx));
+    git(fx.repo, "branch", "-q", "-D", `feat/${FID}`);
+    return git(other, "rev-parse", "HEAD");
+  }
+
+  it("recognises a landing under the PR title, with or without GitHub's number suffix", () => {
+    for (const subject of [
+      `docs(${FID}): plan DONE`,
+      `docs(${FID}): plan DONE (#7)`,
+      `docs(${FID}): plan DONE bkit [skip ci] (#7)`,
+    ]) {
+      const fx = initFixture("plan");
+      const merged = mergeAs(fx, subject);
+
+      const res = rerun(fx);
+
+      expect(res.status, `${subject}: ${res.stderr}`).toBe(0);
+      expect(landedShaOf(res.stdout), subject).toBe(merged);
+      expect(remoteDev(fx.repo), subject).toBe(merged);
+    }
+  });
+
+  it("takes no other title for this workflow's landing", () => {
+    for (const subject of [
+      "docs(998-other): plan DONE (#7)",
+      `docs(${FID}): design DONE (#7)`,
+      `docs(${FID}): plan DONE (#7) again`,
+      `revert docs(${FID}): plan DONE`,
+    ]) {
+      const fx = initFixture("plan");
+      const merged = mergeAs(fx, subject);
+
+      const res = rerun(fx);
+
+      expect(res.status, `${subject}: ${res.stderr}`).toBe(17);
+      expect(remoteDev(fx.repo), subject).toBe(merged);
+    }
+  });
 });
 
 describe("bkit-design.md close with no issue", () => {
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 881cc6cc2..bdf5b90d5 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -3196,6 +3196,13 @@ export function restoreBranchRows(dir: string, branch: string): void {
   }
 }
 
+/** The title of a design / plan close's PR. */
+const landTitle = (o: { workflow: string; fid: string }) => `docs(${o.fid}): ${o.workflow} DONE`;
+
+/** The subject of a design / plan landing on dev: the direct close's commit and the PR merge. */
+const landSubject = (o: { workflow: string; fid: string }) =>
+  `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
+
 /**
  * Build the close in `dir`, a detached origin/dev checkout: squash `branch` with
  * -X ours, put back ledger rows the squash dropped, check only docs came and the
@@ -3251,7 +3258,7 @@ function buildClose(
       scope: "core",
       mode: "commit-allow-empty",
       squashOf: o.branch,
-      message: `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`,
+      message: landSubject(o),
     },
     ctx.log,
   );
@@ -3302,6 +3309,67 @@ async function landDirect(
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
+ * The commit on a freshly fetched origin/dev that already landed this close, or
+ * null. Always null while the branch is still here: that branch is landed again.
+ * With `merged`, the commit a PR merge returned, it answers for that commit. Else
+ * it takes the newest commit under this close's PR title or merge subject, with or
+ * without GitHub's ` (#n)`. Either way the commit holds the canonical doc. An
+ * unfetched or unreadable origin/dev stops the run, as neither answers whether it
+ * landed.
+ */
+function landedCommit(
+  root: string,
+  o: { workflow: string; fid: string; month: string; branch: string },
+  merged?: string,
+): string | null {
+  if (!branchGone(root, o.branch)) return null;
+  const untold = `whether ${o.branch} already landed cannot be told; nothing pushed`;
+  if (!fetchDev(root).ok)
+    throw new Stop(
+      EXIT_FETCH_FAILED,
+      `git fetch ${REMOTE} ${DEV} failed — ${untold}; re-run the land`,
+    );
+  const doc = `docs/plans/${o.month}/${o.fid}-${o.workflow}.md`;
+  const holdsDoc = (sha: string) => runGit(root, ["cat-file", "-e", `${sha}:${doc}`]).ok;
+  if (merged !== undefined) {
+    const onDev = runGit(root, ["merge-base", "--is-ancestor", merged, UPSTREAM]).ok;
+    return onDev && holdsDoc(merged) ? merged : null;
+  }
+  const found = runGit(root, [
+    "log",
+    UPSTREAM,
+    "--topo-order",
+    "--fixed-strings",
+    `--grep=${landTitle(o)}`,
+    "--format=%H %s",
+  ]);
+  if (!found.ok)
+    throw new Stop(
+      EXIT_LAND_STOPPED,
+      `cannot read the history of ${UPSTREAM} — ${untold}: ${found.stderr}`,
+    );
+  const titles = [landTitle(o), landSubject(o)];
+  const landing = found.stdout
+    .split("\n")
+    .map((line) => ({
+      sha: line.slice(0, line.indexOf(" ")),
+      subject: line.slice(line.indexOf(" ") + 1).replace(/ \(#\d+\)$/, ""),
+    }))
+    .find((c) => titles.includes(c.subject) && holdsDoc(c.sha));
+  return landing?.sha ?? null;
+}
+
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
  * the checkout holding it and push, so the PR carries dev's ledger rows. GitHub's
@@ -3398,7 +3466,7 @@ async function landPr(
       tree,
       {
         fid: o.fid,
-        title: `docs(${o.fid}): ${o.workflow} DONE`,
+        title: landTitle(o),
         issue: o.issue,
         head: o.branch,
         existing: "reuse",
@@ -3413,7 +3481,7 @@ async function landPr(
       throw new Stop(EXIT_LAND_STOPPED, `could not open or reuse a PR for ${o.branch} to dev`);
     prNumber = String(opened.out.number);
   }
-  const subject = `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
+  const subject = landSubject(o);
   let sha = o.mergedSha ?? "";
   let transport: Landed["transport"] = o.mergedSha === undefined ? "gh" : "mcp";
   if (o.mergedSha === undefined) {
@@ -3536,8 +3604,27 @@ async function landVerb(ctx: RunContext): Promise<number> {
     const resolvedWt = resolveFeatureWorktree(root, fid, branch);
     const wtLabel = worktreeLabel(root, fid, resolvedWt);
     const pr = str(ctx.flags.pr);
-    if (devPushes && pr === undefined) strayCheck(root, month, fid, branch, resolvedWt);
+    const mergedSha = str(ctx.flags.mergedSha);
+    // A run stopped after its landing removed the branch has nothing left to land.
+    const already =
+      pr === undefined || mergedSha !== undefined
+        ? landedCommit(
+            root,
+            { workflow, fid, month, branch },
+            pr === undefined ? undefined : mergedSha,
+          )
+        : null;
+    const earlier: Landed | null =
+      pr === undefined && already !== null
+        ? { shape: "local", transport: "git", sha: already, prNumber: null, pushAttempts: 0 }
+        : null;
+    if (earlier)
+      ctx.log(
+        `${fid} ${workflow} already landed on ${UPSTREAM} as ${earlier.sha}, and ${branch} is gone — nothing to push`,
+      );
+    else if (devPushes && pr === undefined) strayCheck(root, month, fid, branch, resolvedWt);
     const landed =
+      earlier ??
       (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
       (await landPr(ctx, root, {
         workflow,
@@ -3546,7 +3633,7 @@ async function landVerb(ctx: RunContext): Promise<number> {
         issue: str(ctx.flags.issue) || undefined,
         branch,
         pr,
-        mergedSha: str(ctx.flags.mergedSha),
+        mergedSha,
       }));
     if (typeof landed === "number") return landed;
 
@@ -3586,7 +3673,8 @@ async function landVerb(ctx: RunContext): Promise<number> {
         EXIT_LANDED_UNVERIFIED,
         `canonical ${workflow} missing on ${UPSTREAM}: ${missing.join(", ")}`,
       );
-    const notLanded = notOnDev(root, branch);
+    // With an earlier landing the branch is gone, so there is nothing to compare.
+    const notLanded = already !== null ? [] : notOnDev(root, branch);
     if (notLanded.length) {
       const inherited = localDevCopies(root, notLanded, (p) => `${branch}:${p}`);
       throw new Stop(
@@ -3604,7 +3692,9 @@ async function landVerb(ctx: RunContext): Promise<number> {
       worktree = { removed: false, reason: "uncommitted", files: left };
     } else if (devPushes) {
       try {
-        worktree = { ...removeWorktree(root, fid, branch, ctx.log) };
+        // With the branch and the worktree both gone, only git's worktree entry is left to prune.
+        const doomed = already !== null && !fs.existsSync(resolvedWt) ? undefined : branch;
+        worktree = { ...removeWorktree(root, fid, doomed, ctx.log) };
       } catch (err) {
         // The close landed; a leftover worktree is a human's to remove.
         ctx.log(`worktree removal failed — remove ${wtLabel} by hand: ${(err as Error).message}`);
@@ -4214,7 +4304,7 @@ export const branchesCommand: CommandSpec = {
     },
     land: {
       summary:
-        "Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock.",
+        "Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose landing is on origin/dev and whose branch is gone pushes nothing: it audits and reports that landing.",
       use: "workflow",
       flags: [
         { name: "workflow", type: "string", required: true, help: "design | plan" },
@@ -4249,7 +4339,8 @@ export const branchesCommand: CommandSpec = {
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
index 1d81e4651..6aae05fa7 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -63,3 +63,11 @@
 {"schema":3,"ts":1798654078741,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":59,"lastConfirmed":1798654078741}
 {"schema":3,"ts":1798654088489,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":60,"lastConfirmed":1798654088489}
 {"schema":3,"ts":1798654949902,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":61,"lastConfirmed":1798654949902}
+{"schema":3,"ts":1798655078565,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":62,"lastConfirmed":1798655078565}
+{"schema":3,"ts":1798660120370,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":63,"lastConfirmed":1798660120370}
+{"schema":3,"ts":1798660393386,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":64,"lastConfirmed":1798660393386}
+{"schema":3,"ts":1798661371600,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":65,"lastConfirmed":1798661371600}
+{"schema":3,"ts":1798661993140,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":66,"lastConfirmed":1798661993140}
+{"schema":3,"ts":1798664352922,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":67,"lastConfirmed":1798664352922}
+{"schema":3,"ts":1798665768019,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":68,"lastConfirmed":1798665768019}
+{"schema":3,"ts":1798665945312,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":69,"lastConfirmed":1798665945312}
diff --git a/.bkit/version b/.bkit/version
index 187cead23..a27842ba7 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "f2c5e5fb6392e9edc1f871cc971c5571ebd38ffecd7ab34beb2c01c261dcb645",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "4f75a5afae2d15c816d0c5348855f8bee669a8fba0fa2ca29d19b1f317d7b11b",
+    ".bkit/workflows.md": "be248bcb3e81a2783bd56dbdb3c49d3562e16ffa28f40312689b3b3b1d6c7b45",
     ".bkit/README.md": "d836e242993cff5d5dbb26066a0d6be5f14bcfa9df704520e98ec4d4c786c8b2",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "0b23893bd1317086b2e4c6b02063906b1dcebec7893a9e41a1f01778ac9e646c",
+    ".bkit/cli.md": "567481baad25899359b294a25f7f8c979f78caf372281e3ef583ea5577e40a9f",
     ".claude/agents/bkit-build-plan-tests.md": "e3381dce9b724790b62883edb7dc7fe4a8da494cf14659ce2c32e3a4e1bbc45f",
     ".cursor/agents/bkit-build-plan-tests.md": "b4f53d112a23a1f439233290a9316903423c5acdca5feafb04bca7a311e50fda",
     ".opencode/agents/bkit-build-plan-tests.md": "dc295695468fb0c3f5fd757a70615feac8650bfce462369bf9e4e19f31cd975b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index ab97dbbe2..b11ccb10c 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -144,6 +144,12 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
   - `bkit workflows handover --flush` (ship Failure Path) / `--push` from `dev` / `main` / detached (design / plan / build / debug Failure Path): `chore({FID}): {phase} FAILED bkit [skip ci]`; `--push` refused → tree keeps it; `--flush` → `ship-failed/{FID}` PR (a branch left on origin by an earlier attempt is merged into the record, gated by the landing gate before the branch push, and its open PR reused). From a `dev` / `main` / detached checkout only the run's own record is carried (§ Failure Path), then handed back.
   - `bkit roadmap mirror`: build / debug; an attempt that committed nothing never counts as mirrored.
   - `bkit branches land` reads `RUNTIME_DEVPUSHES` from the run's `runtime-resolved` row (no row → fresh detect). It picks the default `{BRANCH}` (`true` → `feat/{FID}`, `false` → the current branch) and gates only what surrounds the landing: stray-artifact check, local `dev` fast-forward, worktree + `feat/{FID}` teardown.
+  - A `bkit branches land` re-run lands a `{BRANCH}` that still exists again, as on a first run. With nothing new on it, `dev` gains one bookkeeping commit (`.bkit/issues.jsonl`, `docs/roadmap.md`).
+  - A re-run without `--pr` whose `{BRANCH}` is gone looks on the fetched `origin/dev` for the newest commit that holds the canonical doc and is titled `docs({FID}): {phase} DONE` or `docs({FID}): {phase} DONE bkit [skip ci]`, each with or without GitHub's ` (#{number})`.
+    - Found → nothing is pushed, and that landing is audited, cleaned up after and reported (`shape: local`, `transport: git`).
+    - None → there is nothing to land → exit 17.
+    - A failed fetch → exit 10, and an unreadable history → exit 17; neither claims a landing.
+  - A re-run with `--pr` and `--merged-sha` whose `{BRANCH}` is gone, for a commit that is on the fetched `origin/dev` and holds the canonical doc, reports that commit without comparing the branch.
 - **PR-mode design / plan closes must push before `bkit prs open`:** PR creation and `gh pr merge` act on the remote, so a close commit that is only committed locally never enters the PR and never reaches `dev`. The direct push lands one commit built off `origin/dev` and is unaffected; the PR branch produces two local commits (`chore({FID}): close-workflow` carrying the `status.jsonl` rows and close telemetry, then `docs({FID}): {phase} roadmap update` carrying `.bkit/issues.jsonl` + `docs/roadmap.md`) and needs an explicit `bkit branches push --mode=feature` to publish them. The push sits after the stray guard, so nothing unvetted is published, and before `bkit prs open --existing=reuse`. The build / debug close already pushes the feature branch. Leaving the push out silently loses every design / plan close on the PR path.
 - **`bkit workflows close` runs in the worktree, before the squash, in both close modes:** the `workflow-done` row and the telemetry rows ride the `chore({FID}): close-workflow` commit on `feat/{FID}`, so the squash (direct push) or the PR carries them to `dev`. `status.jsonl` and `.bkit/stats.jsonl` are `merge=union`, so the squash concatenates them with `dev`'s copies.
 - **`[skip ci]` scope:** deliberate `bkit [skip ci]` on docs-only commit subjects is the CI-minutes convention and stays. The defect it is confused with is a squash merge whose default body concatenates the head branch's commit subjects and so inherits a token. That is why `bkit prs scan-body` scans the body only, and why every close passes an explicit `--body ""`.
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 9db3f3449..7201be352 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -2666,6 +2666,10 @@ export function restoreBranchRows(dir, branch) {
         runGit(dir, ["add", "--", p]);
     }
 }
+/** The title of a design / plan close's PR. */
+const landTitle = (o) => `docs(${o.fid}): ${o.workflow} DONE`;
+/** The subject of a design / plan landing on dev: the direct close's commit and the PR merge. */
+const landSubject = (o) => `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
 /**
  * Build the close in `dir`, a detached origin/dev checkout: squash `branch` with
  * -X ours, put back ledger rows the squash dropped, check only docs came and the
@@ -2701,7 +2705,7 @@ function buildClose(ctx, dir, o) {
         scope: "core",
         mode: "commit-allow-empty",
         squashOf: o.branch,
-        message: `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`,
+        message: landSubject(o),
     }, ctx.log);
 }
 /**
@@ -2735,6 +2739,57 @@ async function landDirect(ctx, root, o) {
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
+ * The commit on a freshly fetched origin/dev that already landed this close, or
+ * null. Always null while the branch is still here: that branch is landed again.
+ * With `merged`, the commit a PR merge returned, it answers for that commit. Else
+ * it takes the newest commit under this close's PR title or merge subject, with or
+ * without GitHub's ` (#n)`. Either way the commit holds the canonical doc. An
+ * unfetched or unreadable origin/dev stops the run, as neither answers whether it
+ * landed.
+ */
+function landedCommit(root, o, merged) {
+    if (!branchGone(root, o.branch))
+        return null;
+    const untold = `whether ${o.branch} already landed cannot be told; nothing pushed`;
+    if (!fetchDev(root).ok)
+        throw new Stop(EXIT_FETCH_FAILED, `git fetch ${REMOTE} ${DEV} failed — ${untold}; re-run the land`);
+    const doc = `docs/plans/${o.month}/${o.fid}-${o.workflow}.md`;
+    const holdsDoc = (sha) => runGit(root, ["cat-file", "-e", `${sha}:${doc}`]).ok;
+    if (merged !== undefined) {
+        const onDev = runGit(root, ["merge-base", "--is-ancestor", merged, UPSTREAM]).ok;
+        return onDev && holdsDoc(merged) ? merged : null;
+    }
+    const found = runGit(root, [
+        "log",
+        UPSTREAM,
+        "--topo-order",
+        "--fixed-strings",
+        `--grep=${landTitle(o)}`,
+        "--format=%H %s",
+    ]);
+    if (!found.ok)
+        throw new Stop(EXIT_LAND_STOPPED, `cannot read the history of ${UPSTREAM} — ${untold}: ${found.stderr}`);
+    const titles = [landTitle(o), landSubject(o)];
+    const landing = found.stdout
+        .split("\n")
+        .map((line) => ({
+        sha: line.slice(0, line.indexOf(" ")),
+        subject: line.slice(line.indexOf(" ") + 1).replace(/ \(#\d+\)$/, ""),
+    }))
+        .find((c) => titles.includes(c.subject) && holdsDoc(c.sha));
+    return landing?.sha ?? null;
+}
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
  * the checkout holding it and push, so the PR carries dev's ledger rows. GitHub's
@@ -2795,7 +2850,7 @@ async function landPr(ctx, root, o) {
             throw new Stop(EXIT_PUSH_FAILED, "close-commit push failed — the PR would not carry the roadmap row or the close status rows");
         const opened = openPrFor(tree, {
             fid: o.fid,
-            title: `docs(${o.fid}): ${o.workflow} DONE`,
+            title: landTitle(o),
             issue: o.issue,
             head: o.branch,
             existing: "reuse",
@@ -2808,7 +2863,7 @@ async function landPr(ctx, root, o) {
             throw new Stop(EXIT_LAND_STOPPED, `could not open or reuse a PR for ${o.branch} to dev`);
         prNumber = String(opened.out.number);
     }
-    const subject = `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
+    const subject = landSubject(o);
     let sha = o.mergedSha ?? "";
     let transport = o.mergedSha === undefined ? "gh" : "mcp";
     if (o.mergedSha === undefined) {
@@ -2901,9 +2956,20 @@ async function landVerb(ctx) {
         const resolvedWt = resolveFeatureWorktree(root, fid, branch);
         const wtLabel = worktreeLabel(root, fid, resolvedWt);
         const pr = str(ctx.flags.pr);
-        if (devPushes && pr === undefined)
+        const mergedSha = str(ctx.flags.mergedSha);
+        // A run stopped after its landing removed the branch has nothing left to land.
+        const already = pr === undefined || mergedSha !== undefined
+            ? landedCommit(root, { workflow, fid, month, branch }, pr === undefined ? undefined : mergedSha)
+            : null;
+        const earlier = pr === undefined && already !== null
+            ? { shape: "local", transport: "git", sha: already, prNumber: null, pushAttempts: 0 }
+            : null;
+        if (earlier)
+            ctx.log(`${fid} ${workflow} already landed on ${UPSTREAM} as ${earlier.sha}, and ${branch} is gone — nothing to push`);
+        else if (devPushes && pr === undefined)
             strayCheck(root, month, fid, branch, resolvedWt);
-        const landed = (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
+        const landed = earlier ??
+            (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
             (await landPr(ctx, root, {
                 workflow,
                 fid,
@@ -2911,7 +2977,7 @@ async function landVerb(ctx) {
                 issue: str(ctx.flags.issue) || undefined,
                 branch,
                 pr,
-                mergedSha: str(ctx.flags.mergedSha),
+                mergedSha,
             }));
         if (typeof landed === "number")
             return landed;
@@ -2941,7 +3007,8 @@ async function landVerb(ctx) {
             throw new Stop(EXIT_LANDED_UNVERIFIED, `landed commit ${landed.sha} inherited a CI-suppression token in its body`);
         if (missing.length)
             throw new Stop(EXIT_LANDED_UNVERIFIED, `canonical ${workflow} missing on ${UPSTREAM}: ${missing.join(", ")}`);
-        const notLanded = notOnDev(root, branch);
+        // With an earlier landing the branch is gone, so there is nothing to compare.
+        const notLanded = already !== null ? [] : notOnDev(root, branch);
         if (notLanded.length) {
             const inherited = localDevCopies(root, notLanded, (p) => `${branch}:${p}`);
             throw new Stop(EXIT_LANDED_UNVERIFIED, `${branch} carries work ${UPSTREAM} does not — ${branch} and its worktree kept:\n${notLanded.join("\n")}${unpushedDevCause(root, inherited.length, notLanded.length, "; the close landed without it.")}`);
@@ -2954,7 +3021,9 @@ async function landVerb(ctx) {
         }
         else if (devPushes) {
             try {
-                worktree = { ...removeWorktree(root, fid, branch, ctx.log) };
+                // With the branch and the worktree both gone, only git's worktree entry is left to prune.
+                const doomed = already !== null && !fs.existsSync(resolvedWt) ? undefined : branch;
+                worktree = { ...removeWorktree(root, fid, doomed, ctx.log) };
             }
             catch (err) {
                 // The close landed; a leftover worktree is a human's to remove.
@@ -3520,7 +3589,7 @@ export const branchesCommand = {
             run: syncDevVerb,
         },
         land: {
-            summary: "Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock.",
+            summary: "Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose landing is on origin/dev and whose branch is gone pushes nothing: it audits and reports that landing.",
             use: "workflow",
             flags: [
                 { name: "workflow", type: "string", required: true, help: "design | plan" },
@@ -3555,7 +3624,7 @@ export const branchesCommand = {
                 prNumber: "the PR (pr shape), else null",
                 canonicalRef: "origin/dev — where the canonical docs were verified",
                 scanResult: "the landed commit body's scan: clean",
-                pushAttempts: "dev pushes the direct close took (0 for a PR close)",
+                pushAttempts: "dev pushes the direct close took (0 for a PR close and for an earlier landing, which also reports shape local, transport git, prNumber null)",
                 localDev: "what happened to local dev: {state: equal | fast-forwarded | ahead | divergent | blocked | unavailable | not-applicable, reason, ahead, behind, from, to, target, installed, line}; line is the one-sentence report",
                 worktree: "the worktree removal result (runtime pushes dev), else null",
                 stage: "exit 80 only: open (create the PR via MCP with title / body / base / head) | merge (merge via MCP with subject, empty body)",
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index e4b5e6e64..13215bd2e 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1091,3 +1091,6 @@
 {"schema":3,"ts":1798653758549,"firstTs":1798653758549,"updates":1,"kind":"deferral","key":"849-handover-labels-after-the-sync","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify-holistic"},"references":["849-keep-local-dev","docs/plans/202611/logs/849-keep-local-dev/build-plan-verify-holistic-1-2.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A question handover on dev writes its tracker labels after the local dev sync, so a long install delays them and a stopped command loses them","description":"LOW point of the holistic verification, read from code and not reproduced. `workflows handover --question --post` on `dev` posts its comment, then syncs local `dev`, then writes the tracker labels. The sync's dependency install may take up to 5 minutes. A host that stops the command in that time leaves the issue without the label `bkit:question`.","remediation":"Write the labels before the sync, as the ship close now does with its comment.","source":".bkit/core/engine/commands/workflow/workflows.ts","status":"OPEN"}
 {"schema":3,"ts":1798654955199,"firstTs":1798654955199,"updates":1,"kind":"deferral","key":"849-keep-local-dev-challenge-low-bkit-core-engine-commands-workflow-local-dev-ts-208-76a2deae","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["849-keep-local-dev"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The owner deletes a tracked file without staging it, the sync is blocked, and the line says to move a file aside that no longer exists, so following it never unblocks the sync","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/local-dev.ts:208: The owner deletes a tracked file without staging it, the sync is blocked, and the line says to move a file aside that no longer exists, so following it never unblocks the sync. Done when: For an unstaged deletion in the way, the line says that a deleted file is in the way and names a step that unblocks the sync, such as restoring the file. The line for an edited or ignored file keeps its wording.","source":".bkit/core/engine/commands/workflow/local-dev.ts:208","status":"OPEN"}
 {"schema":3,"ts":1798654955204,"firstTs":1798654955204,"updates":1,"kind":"deferral","key":"849-keep-local-dev-challenge-low-bkit-core-engine-commands-workflow-local-dev-ts-318-07212d27","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["849-keep-local-dev"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Somebody lands a file whose name holds a line break, the owner deletes it without staging, and the sync's warning prints the rest of the name as a separate line that an agent can take for bkit's own output","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/local-dev.ts:318: Somebody lands a file whose name holds a line break, the owner deletes it without staging, and the sync's warning prints the rest of the name as a separate line that an agent can take for bkit's own output. Done when: Both warnings of `bringLevel` print each path JSON-quoted, as `quotedNames` in `workflows.ts` does, so that one warning is always one line. An ordinary file name still appears in full, and `state`, `reason` and `line` stay as they are.","source":".bkit/core/engine/commands/workflow/local-dev.ts:318","status":"OPEN"}
+{"schema":3,"ts":1798661988738,"firstTs":1798661988738,"updates":1,"kind":"deferral","key":"849-land-rerun-recognition-limits","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["849-keep-local-dev","docs/plans/202611/logs/849-keep-local-dev/build-plan-verify-9-2.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Rare cases in which a re-run of `branches land` judges wrongly whether a close already landed","description":"LOW points of the group 9 verification; the design and plan workflows do not reach them. 1) `devHoldsBranch` compares sets of lines. With an earlier landing of the same FID, a branch whose only new commit reorders or repeats hand-written lines of docs/roadmap.md counts as landed: the command pushes nothing, exits 0 and, with a clean worktree, deletes the branch, so that commit is lost. `workflows close` adds a new row before every land, and with it the branch lands. 2) With an earlier landing, no local branch and new work only on `origin/feat/{FID}`, the command exits 0 instead of 17; the remote branch stays. 3) A kept branch whose roadmap line or removed ledger row lost a conflict on `dev` lands a second time, as before. 4) A re-run with `--pr` alone after the merge still compares a branch that is gone and would exit 18 (read from code). 5) A re-run recognised as landed skips the check for stray files in the main checkout. 6) With a leftover detached worktree the log says that the removed branch is checked out there.","remediation":"Compare the hand-written roadmap lines in order in `devHoldsBranch`, and look at `origin/feat/{FID}` before a missing local branch counts as gone.","source":".bkit/core/engine/commands/workflow/branches.ts","status":"OPEN"}
+{"schema":3,"ts":1798664205427,"firstTs":1798661988738,"updates":2,"kind":"deferral","key":"849-land-rerun-recognition-limits","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["849-keep-local-dev","docs/plans/202611/logs/849-keep-local-dev/build-plan-verify-9-2.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Rare cases in which a re-run of `branches land` judges wrongly whether a close already landed","source":".bkit/core/engine/commands/workflow/branches.ts","status":"OPEN","description":"LOW points of the group 9 verification; the design and plan workflows do not reach them. 2) With an earlier landing, no local branch and new work only on `origin/feat/{FID}`, the command exits 0 instead of 17; the remote branch stays. 3) A kept branch whose roadmap line or removed ledger row lost a conflict on `dev` lands a second time, as before. 4) A re-run with `--pr` alone after the merge still compares a branch that is gone and would exit 18 (read from code). 5) A re-run recognised as landed skips the check for stray files in the main checkout. 6) With a leftover detached worktree the log says that the removed branch is checked out there.","remediation":"Look at `origin/feat/{FID}` before a missing local branch counts as gone."}
+{"schema":3,"ts":1798665086037,"firstTs":1798661988738,"updates":3,"kind":"deferral","key":"849-land-rerun-recognition-limits","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["849-keep-local-dev","docs/plans/202611/logs/849-keep-local-dev/build-plan-verify-9-2.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Rare cases in which a re-run of `branches land` reports or lands less precisely than it could","source":".bkit/core/engine/commands/workflow/branches.ts","status":"OPEN","description":"LOW points left after an earlier landing counts only when the branch is gone. 1) With an earlier landing, no local branch and new work only on `origin/feat/{FID}`, the command exits 0 instead of 17; the remote branch stays. 2) A re-run with `--pr` alone after the merge still compares a branch that is gone and would exit 18 (read from code). 3) A re-run recognised as landed skips the check for stray files in the main checkout. 4) With a leftover detached worktree the log says that the removed branch is checked out there. 5) A kept branch adds one bookkeeping commit to `dev` when it is run again. 6) A kept branch whose plan was edited on `dev` later stops at exit 17 with \"nothing landed\", as before; the branch stays.","remediation":"Look at `origin/feat/{FID}` before a missing local branch counts as gone."}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 1080de80e..c41268dc8 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -571,3 +571,5 @@
 {"schema":3,"ts":1798641224873,"firstTs":1798640386157,"updates":2,"kind":"failure","key":"time-limited-run-to-log-command-outlives-an-interrupt","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/junit.ts","849-keep-local-dev"],"category":"reliability","severity":"LOW","status":"OPEN","summary":"A command that runToLog starts with a time limit keeps running after its caller is interrupted","description":"The watchdog starts the command in its own process group and forwards no signal. An interrupt of the caller's group ends bkit and the watchdog, and the command, such as the one-file test run, runs on without a time limit. Read from code, not reproduced. The install of the local dev sync no longer uses runToLog.","remediation":"Make the process group watchdog forward SIGHUP, SIGINT and SIGTERM to the child's group. A SIGKILL of the caller's group cannot be forwarded."}
 {"schema":3,"ts":1798641224878,"firstTs":1798641224878,"updates":1,"kind":"failure","key":"local-dev-install-time-limit-leaves-child-processes-running","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts","849-keep-local-dev"],"category":"reliability","severity":"LOW","status":"OPEN","summary":"The time limit of the local dev install kills pnpm but not the processes it started","description":"install() runs pnpm in the caller's process group with a SIGKILL time limit, so only pnpm ends at the limit. A process it started, such as a lifecycle script, runs on. Reproduced with a stub command whose background child kept writing after the limit; not tried with a real pnpm install.","remediation":"Run the install under a watchdog that kills the whole process tree at the limit and also ends it when the caller's process group is stopped."}
 {"schema":3,"ts":1798644436453,"firstTs":1798641224878,"updates":2,"kind":"failure","key":"local-dev-install-time-limit-leaves-child-processes-running","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts","849-keep-local-dev"],"category":"reliability","severity":"LOW","status":"CLOSED","summary":"The time limit of the local dev install kills pnpm but not the processes it started","description":"Fixed: at the limit, install() pauses pnpm and every process below it, found by parent number with ps, and then kills them all. Measured with a real pnpm install, with and without a version pinned in packageManager: the preinstall script stopped at the limit and postinstall never started. When ps cannot be read, only pnpm is killed and a warning is logged.","rootCause":"The spawnSync time limit signals one process id, and the pnpm that is started hands over to a second pnpm process when packageManager pins another version."}
+{"schema":3,"ts":1798664205895,"firstTs":1798664205895,"updates":1,"kind":"failure","key":"land-rerun-misses-removal-of-own-line","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["849-keep-local-dev",".bkit/core/engine/commands/workflow/branches.ts"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"A re-run of `branches land` counts a kept branch as landed when its only new commit removes a roadmap line or ledger row the branch itself added","description":"Read from code, not reproduced. `devHoldsBranch` compares the branch with its merge base, so a line the branch added before its landing and removed afterwards is in neither the base nor the branch, and the comparison passes. The command then pushes nothing and, with a clean worktree, deletes the branch with that commit. The design and plan workflows do not make such a commit. A fix would also require the branch to hold every line the landing commit added."}
+{"schema":3,"ts":1798665085483,"firstTs":1798664205895,"updates":2,"kind":"failure","key":"land-rerun-misses-removal-of-own-line","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["849-keep-local-dev",".bkit/core/engine/commands/workflow/branches.ts"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"A re-run of `branches land` counts a kept branch as landed when its only new commit removes a roadmap line or ledger row the branch itself added","description":"Closed: the code is gone. `branches land` no longer compares a branch that still exists with an earlier landing. It lands that branch again, so no commit on it can be taken for landed."}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 16bcc9ee0..2221a7b43 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -194,3 +194,9 @@
 {"schema":3,"ts":1798641225873,"firstTs":1798641225873,"updates":1,"kind":"knowledge","key":"own-process-group-child-outlives-a-stop-of-the-callers-group","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts",".bkit/core/engine/commands/workflow/junit.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"A child in its own process group gets no signal sent to the caller's group, and a spawnSync time limit kills only the direct child","description":"runToLog with a time limit starts its command in a separate process group, so a stop of the caller's group leaves the command running. spawnSync with timeout keeps the child in the caller's group, but at the limit it signals that one process and its own children run on.","rootCause":"Signals sent to a process group reach only its members, and spawnSync's timeout signals one process id.","remediation":"Pick by which bound matters: a stop of the caller (stay in its group) or the whole process tree at the limit (own group, with signals forwarded)."}
 {"schema":3,"ts":1798644437591,"firstTs":1798641225873,"updates":2,"kind":"knowledge","key":"own-process-group-child-outlives-a-stop-of-the-callers-group","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts",".bkit/core/engine/commands/workflow/junit.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"A child in its own process group gets no signal sent to the caller's group, and a spawnSync time limit kills only the direct child","description":"runToLog with a time limit starts its command in a separate process group, so a stop of the caller's group leaves the command running. spawnSync with timeout keeps the child in the caller's group, but at the limit it signals that one process and its own children run on. A pnpm that hands over to the version pinned in packageManager is such a parent: the real install is its child.","rootCause":"Signals sent to a process group reach only its members, and spawnSync's timeout signals one process id.","remediation":"To get both bounds, use the async spawn in the caller's group, and at the limit call a tree kill such as killTree in local-dev.ts: send SIGSTOP to the child, list pid and ppid with ps, pause each new descendant and list again until none is new, then send SIGKILL to all. Do not kill the parent first, because its children then lose their link to it. A process that detached itself from its parent before the limit is not found."}
 {"schema":3,"ts":1798647738322,"firstTs":1798641225873,"updates":3,"kind":"knowledge","key":"own-process-group-child-outlives-a-stop-of-the-callers-group","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts",".bkit/core/engine/commands/workflow/ledgers.ts",".bkit/core/engine/commands/workflow/junit.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"A child in its own process group gets no signal sent to the caller's group, and a spawnSync time limit kills only the direct child","description":"runToLog with a time limit starts its command in a separate process group, so a stop of the caller's group leaves the command running. spawnSync with timeout keeps the child in the caller's group, but at the limit it signals that one process and its own children run on. A pnpm that hands over to the version pinned in packageManager is such a parent: the real install is its child. A tree kill that pauses first has two traps of its own: a stop signal to the caller in the middle leaves the paused processes behind, and it also makes the running ps fail (the Linux ps can exit 1 on SIGHUP instead of ending by the signal).","rootCause":"Signals sent to a process group reach only its members, and spawnSync's timeout signals one process id. A process number stays reserved only while the parent of the process has not reaped it.","remediation":"To get both bounds, use the async spawn in the caller's group, and at the limit call a tree kill such as killTree in local-dev.ts: hold back the stop signals (holdStopSignals in ledgers.ts), send SIGSTOP to the child, list pid and ppid with ps, and in each round pause only children of processes that were paused before that ps started. Drop a number whose pause fails, start a failed ps again, and list until none is new. Then send SIGKILL to children before their parents. A process that detached itself from its parent before the limit is not found."}
+{"schema":3,"ts":1798661188522,"firstTs":1798661188522,"updates":1,"kind":"knowledge","key":"noton-dev-empty-is-not-proof-a-branch-has-nothing-to-land","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/branches.ts",".bkit/core/engine/commands/workflow/worktrees.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"An empty `notOnDev` result does not prove that a branch has nothing left to land","symptom":"A branch with a new hand-written `docs/roadmap.md` line, or with a removed ledger row, compares as landed","rootCause":"`unlandedFiles` skips docs/roadmap.md, and it passes a `.jsonl` file that only lost rows because it looks for added lines only","fix":"Before treating a kept branch as landed, also compare the roadmap's lines outside its status block and each removed ledger line (`devHoldsBranch` in branches.ts)"}
+{"schema":3,"ts":1798661195192,"firstTs":1798661188522,"updates":2,"kind":"knowledge","key":"noton-dev-empty-is-not-proof-a-branch-has-nothing-to-land","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/branches.ts",".bkit/core/engine/commands/workflow/worktrees.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"An empty `notOnDev` result does not prove that a branch has nothing left to land","description":"A branch with a new hand-written `docs/roadmap.md` line, or with a removed ledger row, compares as landed","rootCause":"`unlandedFiles` skips docs/roadmap.md, and it passes a `.jsonl` file that only lost rows because it looks for added lines only","remediation":"Before treating a kept branch as landed, also compare the roadmap's lines outside its status block and each removed ledger line (`devHoldsBranch` in branches.ts)"}
+{"schema":3,"ts":1798664206390,"firstTs":1798664206390,"updates":1,"kind":"knowledge","key":"line-set-comparison-misses-reorder-and-repeat","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["849-keep-local-dev",".bkit/core/engine/commands/workflow/branches.ts"],"category":"correctness","status":"ACTIVE","summary":"Comparing a file's lines as sets to prove a branch landed misses a commit that only reorders or repeats lines","description":"`devHoldsBranch` compared docs/roadmap.md as sets, so such a branch counted as landed and was deleted. Compare order and count against the landing commit, not against origin/dev, which later landings may reorder."}
+{"schema":3,"ts":1798665085757,"firstTs":1798664206390,"updates":2,"kind":"knowledge","key":"line-set-comparison-misses-reorder-and-repeat","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["849-keep-local-dev",".bkit/core/engine/commands/workflow/branches.ts"],"category":"correctness","status":"SUPERSEDED","summary":"Comparing a file's lines as sets to prove a branch landed misses a commit that only reorders or repeats lines","description":"Superseded: `devHoldsBranch`, the comparison this row describes, was removed. A `branches land` re-run counts an earlier landing only when the branch is gone."}
+{"schema":3,"ts":1798665804292,"firstTs":1798661188522,"updates":3,"kind":"knowledge","key":"noton-dev-empty-is-not-proof-a-branch-has-nothing-to-land","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":[".bkit/core/engine/commands/workflow/branches.ts",".bkit/core/engine/commands/workflow/worktrees.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"An empty `notOnDev` result does not prove that a branch has nothing left to land","symptom":"A branch with a new hand-written `docs/roadmap.md` line, or with a removed ledger row, compares as landed","rootCause":"`unlandedFiles` skips docs/roadmap.md, and it passes a `.jsonl` file that only lost rows because it looks for added lines only","fix":"Do not treat a kept branch as landed because `notOnDev` is empty. Count an earlier landing only when the branch is gone (`branchGone` and `landedCommit` in branches.ts), and land a kept branch again"}
+{"schema":3,"ts":1798665831775,"firstTs":1798661188522,"updates":4,"kind":"knowledge","key":"noton-dev-empty-is-not-proof-a-branch-has-nothing-to-land","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":[".bkit/core/engine/commands/workflow/branches.ts",".bkit/core/engine/commands/workflow/worktrees.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"An empty `notOnDev` result does not prove that a branch has nothing left to land","description":"A branch with a new hand-written `docs/roadmap.md` line, or with a removed ledger row, compares as landed","rootCause":"`unlandedFiles` skips docs/roadmap.md, and it passes a `.jsonl` file that only lost rows because it looks for added lines only","remediation":"Do not treat a kept branch as landed because `notOnDev` is empty. Count an earlier landing only when the branch is gone (`branchGone` and `landedCommit` in branches.ts), and land a kept branch again"}
diff --git a/docs/testing.md b/docs/testing.md
index 6455bf4d0..422426c41 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -933,7 +933,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/vitest-test-lock.test.ts` | Unit | Raw Vitest heavy/light decisions, live nested owners, CI and watch; `testWorkers` reads the script's `slots` output (4 workers on 10 local cores, cores - 1 with `BKIT_TEST_SLOTS=1` or a cloud runtime, no limit under CI), an inherited `BKIT_TEST_WORKERS` wins, and a script that prints no worker count throws. |
 | `.bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts` | Integration | Real holder contention, readiness diagnostics, lock lifetime, teardown and nested setup; with slots unset on 10 cores, the global setup takes `tests.2.lock` beside a `tests.lock` holder, waits only while both slots are held, and a gate and a raw run started together both hold a slot with four workers each; `testWorkers` finds the lock script when the process starts in a subfolder; a raw run whose lock holder exits before teardown (here at the hold limit) fails at once naming the tests lock. |
 | `.bkit/core/engine/commands/install/doctor.integration.test.ts` | Integration | `bkit doctor` exit 0 and Phase 1 and Phase 3 advisory replay. |
-| `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | Integration | design / plan close `branches land` line run verbatim (local runtime) against a real remote + worktree: a conflict-dropped doc keeps `feat/{FID}` and leaves `dev` unmoved; another session's uncommitted edit, staged doc, local-only `dev` commit or other checked-out branch never blocks the close and is left as it was (local `dev` fast-forwards only when it can); clean close lands the branch copy, then deletes the branch. The `bkit-build.md` held close, run verbatim: origin refs unchanged, branch and worktree kept, lock released; the rows, summary and worktree-only roadmap row recorded. |
+| `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | Integration | design / plan close `branches land` line run verbatim (local runtime) against a real remote + worktree: a conflict-dropped doc keeps `feat/{FID}` and leaves `dev` unmoved; another session's uncommitted edit, staged doc, local-only `dev` commit or other checked-out branch never blocks the close and is left as it was (local `dev` fast-forwards only when it can); clean close lands the branch copy, then deletes the branch; a second run of the line with the branch gone reports that landing and pushes nothing; a kept branch with nothing new lands again and stays, with its uncommitted file; a new status row or doc on it reaches `dev`, and a new roadmap line or a removed ledger row makes it land again; a feature with no branch and no landing stays at exit 17; a landing under the PR title, with or without GitHub's number suffix, is recognised and no other title is; a `--pr --merged-sha` re-run reports that commit once the branch is gone. The `bkit-build.md` held close, run verbatim: origin refs unchanged, branch and worktree kept, lock released; the rows, summary and worktree-only roadmap row recorded. |
 | `.bkit/core/engine/commands/install/uninstall.test.ts` | Unit | `runUninstall` orchestrator — format-aware decision matrix (fully-managed / markered-text / byte-equal-text), dry-run, idempotency, `--nuke`; `docs/*.md` block strip (managed marker included, consumer content kept) and `docs/templates/bkit-*.md` deletion on a full uninstall only; a managed `.bkit/lite.md` block stripped with the consumer section kept; a `core` uninstall keeps `.bkit/templates/` and the payload links in a linked worktree of a scratch package root and deletes them in an ordinary consumer folder, and `syncTemplateCopies` and uninstall both leave `.bkit/templates/` unchanged in that worktree. |
 | `.bkit/core/engine/commands/install/uninstall.integration.test.ts` | Integration | Round-trip byte-identity vs `tests/fixtures/heavy-customised-consumer/`; OpenCode uninstall zero-footprint (P4.T7); a real install, reinstall and uninstall keep a hand-added grant equal to a derived one and remove the grants bkit added; `--nuke` with no answer on stdin exits 1 and deletes nothing. |
 | `.bkit/core/engine/install/manifest.test.ts` | Unit | Per-module install-write manifest assertions. |
