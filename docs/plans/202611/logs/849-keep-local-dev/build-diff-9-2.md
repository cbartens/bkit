diff --git a/.bkit/cli.md b/.bkit/cli.md
index 6b6989e93..3d5e66d74 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -94,7 +94,7 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 | `force-build` | workflow | **`--fid`** **`--file`** **`--workflow`** `--label` `--open-pr` `--title-set` | Force a full CI build: put [force build] on the open PR's title, then push an empty marker commit (once per run). |
 | `rebase` | workflow | `--log-file` `--sentinel` `--file` | Drive a rebase to completion, auto-resolving ledger (union), lockfile (regenerate), generated-register (take the target's copy, rebuild after), embedded generated-block (take the target's block, merge the rest, rebuild after) and install-record (merge entry by entry, the target's value where both changed) and the feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/`, `{FID}-plan.md`; take the target's copy) conflicts; refuse and abort on anything else. |
 | `sync-dev` | by hand | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
-| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. |
+| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose landing is on origin/dev, with its branch gone or holding nothing more to land, pushes nothing: it audits and reports that landing. |
 | `anchor-stamp` | workflow | **`--file`** **`--base-sha`** `--base-ref` `--design` | Put a <!-- bkit:anchor --> block recording the base commit and bkit release on top of a design/plan doc or audit report (idempotent). |
 | `anchor-read` | by hand | **`--file`** `--field` `--against` `--against-dev-base` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 1099d559e..210295031 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -94,7 +94,7 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 | `force-build` | workflow | **`--fid`** **`--file`** **`--workflow`** `--label` `--open-pr` `--title-set` | Force a full CI build: put [force build] on the open PR's title, then push an empty marker commit (once per run). |
 | `rebase` | workflow | `--log-file` `--sentinel` `--file` | Drive a rebase to completion, auto-resolving ledger (union), lockfile (regenerate), generated-register (take the target's copy, rebuild after), embedded generated-block (take the target's block, merge the rest, rebuild after) and install-record (merge entry by entry, the target's value where both changed) and the feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/`, `{FID}-plan.md`; take the target's copy) conflicts; refuse and abort on anything else. |
 | `sync-dev` | by hand | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
-| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. |
+| `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose landing is on origin/dev, with its branch gone or holding nothing more to land, pushes nothing: it audits and reports that landing. |
 | `anchor-stamp` | workflow | **`--file`** **`--base-sha`** `--base-ref` `--design` | Put a <!-- bkit:anchor --> block recording the base commit and bkit release on top of a design/plan doc or audit report (idempotent). |
 | `anchor-read` | by hand | **`--file`** `--field` `--against` `--against-dev-base` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 202ebcdb6..57445cdf1 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -144,6 +144,11 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
   - `bkit workflows handover --flush` (ship Failure Path) / `--push` from `dev` / `main` / detached (design / plan / build / debug Failure Path): `chore({FID}): {phase} FAILED bkit [skip ci]`; `--push` refused → tree keeps it; `--flush` → `ship-failed/{FID}` PR (a branch left on origin by an earlier attempt is merged into the record, gated by the landing gate before the branch push, and its open PR reused). From a `dev` / `main` / detached checkout only the run's own record is carried (§ Failure Path), then handed back.
   - `bkit roadmap mirror`: build / debug; an attempt that committed nothing never counts as mirrored.
   - `bkit branches land` reads `RUNTIME_DEVPUSHES` from the run's `runtime-resolved` row (no row → fresh detect). It picks the default `{BRANCH}` (`true` → `feat/{FID}`, `false` → the current branch) and gates only what surrounds the landing: stray-artifact check, local `dev` fast-forward, worktree + `feat/{FID}` teardown.
+  - A `bkit branches land` re-run without `--pr` looks on the fetched `origin/dev` for the newest commit that holds the canonical doc and is titled `docs({FID}): {phase} DONE` or `docs({FID}): {phase} DONE bkit [skip ci]`, each with or without GitHub's ` (#{number})`.
+    - Found and `{BRANCH}` is gone, or `origin/dev` holds all it changed (`docs/roadmap.md` hand-written lines and removed ledger rows included) → nothing is pushed, and that landing is audited, cleaned up after and reported (`shape: local`, `transport: git`). A worktree with uncommitted work, and its branch, are kept.
+    - None, or `{BRANCH}` holds more → the branch lands as on a first run; with `{BRANCH}` gone there is nothing to land → exit 17.
+    - A failed fetch → exit 10, and an unreadable history → exit 17; neither claims a landing.
+  - A re-run with `--pr` and `--merged-sha` whose `{BRANCH}` is gone, for a commit that is on the fetched `origin/dev` and holds the canonical doc, reports that commit without comparing the branch.
 - **PR-mode design / plan closes must push before `bkit prs open`:** PR creation and `gh pr merge` act on the remote, so a close commit that is only committed locally never enters the PR and never reaches `dev`. The direct push lands one commit built off `origin/dev` and is unaffected; the PR branch produces two local commits (`chore({FID}): close-workflow` carrying the `status.jsonl` rows and close telemetry, then `docs({FID}): {phase} roadmap update` carrying `.bkit/issues.jsonl` + `docs/roadmap.md`) and needs an explicit `bkit branches push --mode=feature` to publish them. The push sits after the stray guard, so nothing unvetted is published, and before `bkit prs open --existing=reuse`. The build / debug close already pushes the feature branch. Leaving the push out silently loses every design / plan close on the PR path.
 - **`bkit workflows close` runs in the worktree, before the squash, in both close modes:** the `workflow-done` row and the telemetry rows ride the `chore({FID}): close-workflow` commit on `feat/{FID}`, so the squash (direct push) or the PR carries them to `dev`. `status.jsonl` and `.bkit/stats.jsonl` are `merge=union`, so the squash concatenates them with `dev`'s copies.
 - **`[skip ci]` scope:** deliberate `bkit [skip ci]` on docs-only commit subjects is the CI-minutes convention and stays. The defect it is confused with is a squash merge whose default body concatenates the head branch's commit subjects and so inherits a token. That is why `bkit prs scan-body` scans the body only, and why every close passes an explicit `--body ""`.
diff --git a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
index 3d72f2782..a56cb787c 100644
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
@@ -278,6 +287,235 @@ describe.each(["design", "plan"] as const)("bkit-%s.md local close squash", (wor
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
+  it("reports the landing and pushes nothing when the branch and worktree were kept", () => {
+    const fx = initFixture("plan");
+    const landedSha = landKept(fx);
+    const devAfter = remoteDev(fx.repo);
+
+    const res = rerun(fx);
+
+    expect(res.status, res.stderr).toBe(0);
+    expect(JSON.parse(res.stdout)).toMatchObject({
+      landedSha,
+      canonicalRef: "origin/dev",
+      worktree: { removed: false, reason: "uncommitted" },
+    });
+    expect(remoteDev(fx.repo)).toBe(devAfter);
+    expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
+    expect(fs.existsSync(path.join(wtOf(fx), "wip.txt"))).toBe(true);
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
index 881cc6cc2..2a8b1a033 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -79,7 +79,7 @@ import {
   probePr,
 } from "./prs.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
-import { appendFeature } from "./roadmap.js";
+import { MARKERS as ROADMAP, appendFeature } from "./roadmap.js";
 import { detect } from "./runtime.js";
 import { FID_PATTERNS } from "./fids.js";
 import { defaultRange } from "./feature-base.js";
@@ -91,6 +91,7 @@ import {
   addAllButCopied,
   assertShipEligible,
   branchTree,
+  committedLines,
   copyExcludes,
   devBase,
   droppedLogsDir,
@@ -3196,6 +3197,13 @@ export function restoreBranchRows(dir: string, branch: string): void {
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
@@ -3251,7 +3259,7 @@ function buildClose(
       scope: "core",
       mode: "commit-allow-empty",
       squashOf: o.branch,
-      message: `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`,
+      message: landSubject(o),
     },
     ctx.log,
   );
@@ -3302,6 +3310,107 @@ async function landDirect(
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
+/** The lines of a roadmap outside its generated status block, which every fold rewrites. */
+function handLines(lines: string[]): string[] {
+  const start = lines.findIndex((l) => l.includes(ROADMAP.statusStart));
+  const end = lines.findIndex((l) => l.includes(ROADMAP.statusEnd));
+  return start === -1 || end < start ? lines : [...lines.slice(0, start), ...lines.slice(end + 1)];
+}
+
+/**
+ * Whether origin/dev holds everything `branch` changed. `notOnDev` skips
+ * docs/roadmap.md and passes a ledger that only lost rows, so each line the branch
+ * added to or removed from the roadmap or a ledger is compared here too. False
+ * when a comparison cannot be made.
+ */
+function devHoldsBranch(root: string, branch: string): boolean {
+  if (notOnDev(root, branch).length) return false;
+  const base = git(root, ["merge-base", UPSTREAM, branch]);
+  if (base === null) return false;
+  const changed = gitRaw(root, ["diff", "--name-only", "-z", "--no-renames", base, branch]);
+  if (changed.status !== 0) return false;
+  try {
+    return nulList(changed.stdout)
+      .filter((p) => p === "docs/roadmap.md" || p.endsWith(".jsonl"))
+      .every((p) => {
+        const read = (rev: string) => {
+          const lines = committedLines(root, rev, p);
+          return new Set(p.endsWith(".jsonl") ? lines : handLines(lines));
+        };
+        const [before, mine, dev] = [read(base), read(branch), read(UPSTREAM)];
+        return (
+          [...mine].every((l) => before.has(l) || dev.has(l)) &&
+          [...before].every((l) => mine.has(l) || !dev.has(l))
+        );
+      });
+  } catch {
+    return false;
+  }
+}
+
+/**
+ * The commit on a freshly fetched origin/dev that already landed this close, or
+ * null. With `merged`, the commit a PR merge returned, it answers for that commit
+ * once the branch is gone. Else it takes the newest commit under this close's PR
+ * title or merge subject, with or without GitHub's ` (#n)`, and a branch still
+ * here counts only when origin/dev holds all it changed. Either way the commit
+ * holds the canonical doc. An unfetched or unreadable origin/dev stops the run,
+ * as neither answers whether it landed.
+ */
+function landedCommit(
+  root: string,
+  o: { workflow: string; fid: string; month: string; branch: string },
+  merged?: string,
+): string | null {
+  const gone = branchGone(root, o.branch);
+  if (merged !== undefined && !gone) return null;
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
+  const sha = found.stdout
+    .split("\n")
+    .map((line) => ({
+      sha: line.slice(0, line.indexOf(" ")),
+      subject: line.slice(line.indexOf(" ") + 1).replace(/ \(#\d+\)$/, ""),
+    }))
+    .find((c) => titles.includes(c.subject) && holdsDoc(c.sha))?.sha;
+  if (sha === undefined || (!gone && !devHoldsBranch(root, o.branch))) return null;
+  return sha;
+}
+
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
  * the checkout holding it and push, so the PR carries dev's ledger rows. GitHub's
@@ -3398,7 +3507,7 @@ async function landPr(
       tree,
       {
         fid: o.fid,
-        title: `docs(${o.fid}): ${o.workflow} DONE`,
+        title: landTitle(o),
         issue: o.issue,
         head: o.branch,
         existing: "reuse",
@@ -3413,7 +3522,7 @@ async function landPr(
       throw new Stop(EXIT_LAND_STOPPED, `could not open or reuse a PR for ${o.branch} to dev`);
     prNumber = String(opened.out.number);
   }
-  const subject = `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
+  const subject = landSubject(o);
   let sha = o.mergedSha ?? "";
   let transport: Landed["transport"] = o.mergedSha === undefined ? "gh" : "mcp";
   if (o.mergedSha === undefined) {
@@ -3536,8 +3645,27 @@ async function landVerb(ctx: RunContext): Promise<number> {
     const resolvedWt = resolveFeatureWorktree(root, fid, branch);
     const wtLabel = worktreeLabel(root, fid, resolvedWt);
     const pr = str(ctx.flags.pr);
-    if (devPushes && pr === undefined) strayCheck(root, month, fid, branch, resolvedWt);
+    const mergedSha = str(ctx.flags.mergedSha);
+    // A run stopped after its landing has nothing left to land, with or without its branch.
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
+        `${fid} ${workflow} already landed on ${UPSTREAM} as ${earlier.sha}, and ${branch} has nothing more to land — nothing to push`,
+      );
+    else if (devPushes && pr === undefined) strayCheck(root, month, fid, branch, resolvedWt);
     const landed =
+      earlier ??
       (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
       (await landPr(ctx, root, {
         workflow,
@@ -3546,7 +3674,7 @@ async function landVerb(ctx: RunContext): Promise<number> {
         issue: str(ctx.flags.issue) || undefined,
         branch,
         pr,
-        mergedSha: str(ctx.flags.mergedSha),
+        mergedSha,
       }));
     if (typeof landed === "number") return landed;
 
@@ -3586,7 +3714,8 @@ async function landVerb(ctx: RunContext): Promise<number> {
         EXIT_LANDED_UNVERIFIED,
         `canonical ${workflow} missing on ${UPSTREAM}: ${missing.join(", ")}`,
       );
-    const notLanded = notOnDev(root, branch);
+    // A landing recognised above leaves no content to compare.
+    const notLanded = already !== null ? [] : notOnDev(root, branch);
     if (notLanded.length) {
       const inherited = localDevCopies(root, notLanded, (p) => `${branch}:${p}`);
       throw new Stop(
@@ -3604,7 +3733,11 @@ async function landVerb(ctx: RunContext): Promise<number> {
       worktree = { removed: false, reason: "uncommitted", files: left };
     } else if (devPushes) {
       try {
-        worktree = { ...removeWorktree(root, fid, branch, ctx.log) };
+        // With the branch and the worktree both gone, only git's worktree entry is left to prune.
+        const pruneOnly =
+          already !== null && branchGone(root, branch) && !fs.existsSync(resolvedWt);
+        const doomed = pruneOnly ? undefined : branch;
+        worktree = { ...removeWorktree(root, fid, doomed, ctx.log) };
       } catch (err) {
         // The close landed; a leftover worktree is a human's to remove.
         ctx.log(`worktree removal failed — remove ${wtLabel} by hand: ${(err as Error).message}`);
@@ -4214,7 +4347,7 @@ export const branchesCommand: CommandSpec = {
     },
     land: {
       summary:
-        "Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock.",
+        "Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose landing is on origin/dev, with its branch gone or holding nothing more to land, pushes nothing: it audits and reports that landing.",
       use: "workflow",
       flags: [
         { name: "workflow", type: "string", required: true, help: "design | plan" },
@@ -4249,7 +4382,8 @@ export const branchesCommand: CommandSpec = {
         prNumber: "the PR (pr shape), else null",
         canonicalRef: "origin/dev — where the canonical docs were verified",
         scanResult: "the landed commit body's scan: clean",
-        pushAttempts: "dev pushes the direct close took (0 for a PR close)",
+        pushAttempts:
+          "dev pushes the direct close took (0 for a PR close and for an earlier landing, which also reports shape local, transport git, prNumber null)",
         localDev:
           "what happened to local dev: {state: equal | fast-forwarded | ahead | divergent | blocked | unavailable | not-applicable, reason, ahead, behind, from, to, target, installed, line}; line is the one-sentence report",
         worktree: "the worktree removal result (runtime pushes dev), else null",
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index 3e7d56dba..435230ed2 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -1848,7 +1848,8 @@ function treeEntry(root: string, rev: string, file: string): string | null {
   return result.stdout === "" ? null : result.stdout.slice(0, result.stdout.indexOf("\t"));
 }
 
-function committedLines(root: string, rev: string, file: string): string[] {
+/** The non-empty lines of `rev:file`; [] when absent there. Throws when it cannot be read. */
+export function committedLines(root: string, rev: string, file: string): string[] {
   if (treeEntry(root, rev, file) === null) return [];
   const result = cleanupRead(root, ["show", `${rev}:${file}`]);
   if (!result.ok) throw new Error(`cannot read ${rev}:${file}: ${result.stderr}`);
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 1d81e4651..17d97752a 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -63,3 +63,7 @@
 {"schema":3,"ts":1798654078741,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":59,"lastConfirmed":1798654078741}
 {"schema":3,"ts":1798654088489,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":60,"lastConfirmed":1798654088489}
 {"schema":3,"ts":1798654949902,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":61,"lastConfirmed":1798654949902}
+{"schema":3,"ts":1798655078565,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":62,"lastConfirmed":1798655078565}
+{"schema":3,"ts":1798660120370,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":63,"lastConfirmed":1798660120370}
+{"schema":3,"ts":1798660393386,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":64,"lastConfirmed":1798660393386}
+{"schema":3,"ts":1798661371600,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":65,"lastConfirmed":1798661371600}
diff --git a/.bkit/version b/.bkit/version
index 187cead23..b74789ee9 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "f2c5e5fb6392e9edc1f871cc971c5571ebd38ffecd7ab34beb2c01c261dcb645",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "4f75a5afae2d15c816d0c5348855f8bee669a8fba0fa2ca29d19b1f317d7b11b",
+    ".bkit/workflows.md": "221abcc8c3cb4e4f7ef648e5c3c34e4060f12a43c6ebfe3abdc0c5228fc9879d",
     ".bkit/README.md": "d836e242993cff5d5dbb26066a0d6be5f14bcfa9df704520e98ec4d4c786c8b2",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "0b23893bd1317086b2e4c6b02063906b1dcebec7893a9e41a1f01778ac9e646c",
+    ".bkit/cli.md": "28ad53e46b40498d50714a836c0d713693828e60ef4b1ee3fa1d485937b419c5",
     ".claude/agents/bkit-build-plan-tests.md": "e3381dce9b724790b62883edb7dc7fe4a8da494cf14659ce2c32e3a4e1bbc45f",
     ".cursor/agents/bkit-build-plan-tests.md": "b4f53d112a23a1f439233290a9316903423c5acdca5feafb04bca7a311e50fda",
     ".opencode/agents/bkit-build-plan-tests.md": "dc295695468fb0c3f5fd757a70615feac8650bfce462369bf9e4e19f31cd975b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index ab97dbbe2..8666c3d83 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -144,6 +144,11 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
   - `bkit workflows handover --flush` (ship Failure Path) / `--push` from `dev` / `main` / detached (design / plan / build / debug Failure Path): `chore({FID}): {phase} FAILED bkit [skip ci]`; `--push` refused → tree keeps it; `--flush` → `ship-failed/{FID}` PR (a branch left on origin by an earlier attempt is merged into the record, gated by the landing gate before the branch push, and its open PR reused). From a `dev` / `main` / detached checkout only the run's own record is carried (§ Failure Path), then handed back.
   - `bkit roadmap mirror`: build / debug; an attempt that committed nothing never counts as mirrored.
   - `bkit branches land` reads `RUNTIME_DEVPUSHES` from the run's `runtime-resolved` row (no row → fresh detect). It picks the default `{BRANCH}` (`true` → `feat/{FID}`, `false` → the current branch) and gates only what surrounds the landing: stray-artifact check, local `dev` fast-forward, worktree + `feat/{FID}` teardown.
+  - A `bkit branches land` re-run without `--pr` looks on the fetched `origin/dev` for the newest commit that holds the canonical doc and is titled `docs({FID}): {phase} DONE` or `docs({FID}): {phase} DONE bkit [skip ci]`, each with or without GitHub's ` (#{number})`.
+    - Found and `{BRANCH}` is gone, or `origin/dev` holds all it changed (`docs/roadmap.md` hand-written lines and removed ledger rows included) → nothing is pushed, and that landing is audited, cleaned up after and reported (`shape: local`, `transport: git`). A worktree with uncommitted work, and its branch, are kept.
+    - None, or `{BRANCH}` holds more → the branch lands as on a first run; with `{BRANCH}` gone there is nothing to land → exit 17.
+    - A failed fetch → exit 10, and an unreadable history → exit 17; neither claims a landing.
+  - A re-run with `--pr` and `--merged-sha` whose `{BRANCH}` is gone, for a commit that is on the fetched `origin/dev` and holds the canonical doc, reports that commit without comparing the branch.
 - **PR-mode design / plan closes must push before `bkit prs open`:** PR creation and `gh pr merge` act on the remote, so a close commit that is only committed locally never enters the PR and never reaches `dev`. The direct push lands one commit built off `origin/dev` and is unaffected; the PR branch produces two local commits (`chore({FID}): close-workflow` carrying the `status.jsonl` rows and close telemetry, then `docs({FID}): {phase} roadmap update` carrying `.bkit/issues.jsonl` + `docs/roadmap.md`) and needs an explicit `bkit branches push --mode=feature` to publish them. The push sits after the stray guard, so nothing unvetted is published, and before `bkit prs open --existing=reuse`. The build / debug close already pushes the feature branch. Leaving the push out silently loses every design / plan close on the PR path.
 - **`bkit workflows close` runs in the worktree, before the squash, in both close modes:** the `workflow-done` row and the telemetry rows ride the `chore({FID}): close-workflow` commit on `feat/{FID}`, so the squash (direct push) or the PR carries them to `dev`. `status.jsonl` and `.bkit/stats.jsonl` are `merge=union`, so the squash concatenates them with `dev`'s copies.
 - **`[skip ci]` scope:** deliberate `bkit [skip ci]` on docs-only commit subjects is the CI-minutes convention and stays. The defect it is confused with is a squash merge whose default body concatenates the head branch's commit subjects and so inherits a token. That is why `bkit prs scan-body` scans the body only, and why every close passes an explicit `--body ""`.
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 9db3f3449..0bfa3a32e 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -31,14 +31,14 @@ import { releaseLock, resolveMonth, workflowLockPath } from "./locks.js";
 import { appendTestSpan, testsLockStatus, underTestsLock } from "./junit.js";
 import { EXIT_BASE_NOT_DEV, FORCE_BUILD, closeTransportRow, crossCheckRows, mergePr, openPrFor, probePr, } from "./prs.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
-import { appendFeature } from "./roadmap.js";
+import { MARKERS as ROADMAP, appendFeature } from "./roadmap.js";
 import { detect } from "./runtime.js";
 import { FID_PATTERNS } from "./fids.js";
 import { defaultRange } from "./feature-base.js";
 import { branchFid, stepBase } from "./step-base.js";
 import { readRuns, readStatusRows, readStatusRowsAt } from "./status.js";
 import { declaredName, testSource } from "./test-blocks.js";
-import { EXIT_REFUSED as EXIT_SHIP_INELIGIBLE, addAllButCopied, assertShipEligible, branchTree, copyExcludes, devBase, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, resolveFeatureWorktree, worktreeDir, } from "./worktrees.js";
+import { EXIT_REFUSED as EXIT_SHIP_INELIGIBLE, addAllButCopied, assertShipEligible, branchTree, committedLines, copyExcludes, devBase, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, resolveFeatureWorktree, worktreeDir, } from "./worktrees.js";
 import { LOCKFILE_REGENERATE, scriptCommand } from "../../shared/package-manager.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { str } from "./status.js";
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
@@ -2735,6 +2739,98 @@ async function landDirect(ctx, root, o) {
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
+/** The lines of a roadmap outside its generated status block, which every fold rewrites. */
+function handLines(lines) {
+    const start = lines.findIndex((l) => l.includes(ROADMAP.statusStart));
+    const end = lines.findIndex((l) => l.includes(ROADMAP.statusEnd));
+    return start === -1 || end < start ? lines : [...lines.slice(0, start), ...lines.slice(end + 1)];
+}
+/**
+ * Whether origin/dev holds everything `branch` changed. `notOnDev` skips
+ * docs/roadmap.md and passes a ledger that only lost rows, so each line the branch
+ * added to or removed from the roadmap or a ledger is compared here too. False
+ * when a comparison cannot be made.
+ */
+function devHoldsBranch(root, branch) {
+    if (notOnDev(root, branch).length)
+        return false;
+    const base = git(root, ["merge-base", UPSTREAM, branch]);
+    if (base === null)
+        return false;
+    const changed = gitRaw(root, ["diff", "--name-only", "-z", "--no-renames", base, branch]);
+    if (changed.status !== 0)
+        return false;
+    try {
+        return nulList(changed.stdout)
+            .filter((p) => p === "docs/roadmap.md" || p.endsWith(".jsonl"))
+            .every((p) => {
+            const read = (rev) => {
+                const lines = committedLines(root, rev, p);
+                return new Set(p.endsWith(".jsonl") ? lines : handLines(lines));
+            };
+            const [before, mine, dev] = [read(base), read(branch), read(UPSTREAM)];
+            return ([...mine].every((l) => before.has(l) || dev.has(l)) &&
+                [...before].every((l) => mine.has(l) || !dev.has(l)));
+        });
+    }
+    catch {
+        return false;
+    }
+}
+/**
+ * The commit on a freshly fetched origin/dev that already landed this close, or
+ * null. With `merged`, the commit a PR merge returned, it answers for that commit
+ * once the branch is gone. Else it takes the newest commit under this close's PR
+ * title or merge subject, with or without GitHub's ` (#n)`, and a branch still
+ * here counts only when origin/dev holds all it changed. Either way the commit
+ * holds the canonical doc. An unfetched or unreadable origin/dev stops the run,
+ * as neither answers whether it landed.
+ */
+function landedCommit(root, o, merged) {
+    const gone = branchGone(root, o.branch);
+    if (merged !== undefined && !gone)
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
+    const sha = found.stdout
+        .split("\n")
+        .map((line) => ({
+        sha: line.slice(0, line.indexOf(" ")),
+        subject: line.slice(line.indexOf(" ") + 1).replace(/ \(#\d+\)$/, ""),
+    }))
+        .find((c) => titles.includes(c.subject) && holdsDoc(c.sha))?.sha;
+    if (sha === undefined || (!gone && !devHoldsBranch(root, o.branch)))
+        return null;
+    return sha;
+}
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
  * the checkout holding it and push, so the PR carries dev's ledger rows. GitHub's
@@ -2795,7 +2891,7 @@ async function landPr(ctx, root, o) {
             throw new Stop(EXIT_PUSH_FAILED, "close-commit push failed — the PR would not carry the roadmap row or the close status rows");
         const opened = openPrFor(tree, {
             fid: o.fid,
-            title: `docs(${o.fid}): ${o.workflow} DONE`,
+            title: landTitle(o),
             issue: o.issue,
             head: o.branch,
             existing: "reuse",
@@ -2808,7 +2904,7 @@ async function landPr(ctx, root, o) {
             throw new Stop(EXIT_LAND_STOPPED, `could not open or reuse a PR for ${o.branch} to dev`);
         prNumber = String(opened.out.number);
     }
-    const subject = `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
+    const subject = landSubject(o);
     let sha = o.mergedSha ?? "";
     let transport = o.mergedSha === undefined ? "gh" : "mcp";
     if (o.mergedSha === undefined) {
@@ -2901,9 +2997,20 @@ async function landVerb(ctx) {
         const resolvedWt = resolveFeatureWorktree(root, fid, branch);
         const wtLabel = worktreeLabel(root, fid, resolvedWt);
         const pr = str(ctx.flags.pr);
-        if (devPushes && pr === undefined)
+        const mergedSha = str(ctx.flags.mergedSha);
+        // A run stopped after its landing has nothing left to land, with or without its branch.
+        const already = pr === undefined || mergedSha !== undefined
+            ? landedCommit(root, { workflow, fid, month, branch }, pr === undefined ? undefined : mergedSha)
+            : null;
+        const earlier = pr === undefined && already !== null
+            ? { shape: "local", transport: "git", sha: already, prNumber: null, pushAttempts: 0 }
+            : null;
+        if (earlier)
+            ctx.log(`${fid} ${workflow} already landed on ${UPSTREAM} as ${earlier.sha}, and ${branch} has nothing more to land — nothing to push`);
+        else if (devPushes && pr === undefined)
             strayCheck(root, month, fid, branch, resolvedWt);
-        const landed = (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
+        const landed = earlier ??
+            (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
             (await landPr(ctx, root, {
                 workflow,
                 fid,
@@ -2911,7 +3018,7 @@ async function landVerb(ctx) {
                 issue: str(ctx.flags.issue) || undefined,
                 branch,
                 pr,
-                mergedSha: str(ctx.flags.mergedSha),
+                mergedSha,
             }));
         if (typeof landed === "number")
             return landed;
@@ -2941,7 +3048,8 @@ async function landVerb(ctx) {
             throw new Stop(EXIT_LANDED_UNVERIFIED, `landed commit ${landed.sha} inherited a CI-suppression token in its body`);
         if (missing.length)
             throw new Stop(EXIT_LANDED_UNVERIFIED, `canonical ${workflow} missing on ${UPSTREAM}: ${missing.join(", ")}`);
-        const notLanded = notOnDev(root, branch);
+        // A landing recognised above leaves no content to compare.
+        const notLanded = already !== null ? [] : notOnDev(root, branch);
         if (notLanded.length) {
             const inherited = localDevCopies(root, notLanded, (p) => `${branch}:${p}`);
             throw new Stop(EXIT_LANDED_UNVERIFIED, `${branch} carries work ${UPSTREAM} does not — ${branch} and its worktree kept:\n${notLanded.join("\n")}${unpushedDevCause(root, inherited.length, notLanded.length, "; the close landed without it.")}`);
@@ -2954,7 +3062,10 @@ async function landVerb(ctx) {
         }
         else if (devPushes) {
             try {
-                worktree = { ...removeWorktree(root, fid, branch, ctx.log) };
+                // With the branch and the worktree both gone, only git's worktree entry is left to prune.
+                const pruneOnly = already !== null && branchGone(root, branch) && !fs.existsSync(resolvedWt);
+                const doomed = pruneOnly ? undefined : branch;
+                worktree = { ...removeWorktree(root, fid, doomed, ctx.log) };
             }
             catch (err) {
                 // The close landed; a leftover worktree is a human's to remove.
@@ -3520,7 +3631,7 @@ export const branchesCommand = {
             run: syncDevVerb,
         },
         land: {
-            summary: "Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock.",
+            summary: "Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. A re-run whose landing is on origin/dev, with its branch gone or holding nothing more to land, pushes nothing: it audits and reports that landing.",
             use: "workflow",
             flags: [
                 { name: "workflow", type: "string", required: true, help: "design | plan" },
@@ -3555,7 +3666,7 @@ export const branchesCommand = {
                 prNumber: "the PR (pr shape), else null",
                 canonicalRef: "origin/dev — where the canonical docs were verified",
                 scanResult: "the landed commit body's scan: clean",
-                pushAttempts: "dev pushes the direct close took (0 for a PR close)",
+                pushAttempts: "dev pushes the direct close took (0 for a PR close and for an earlier landing, which also reports shape local, transport git, prNumber null)",
                 localDev: "what happened to local dev: {state: equal | fast-forwarded | ahead | divergent | blocked | unavailable | not-applicable, reason, ahead, behind, from, to, target, installed, line}; line is the one-sentence report",
                 worktree: "the worktree removal result (runtime pushes dev), else null",
                 stage: "exit 80 only: open (create the PR via MCP with title / body / base / head) | merge (merge via MCP with subject, empty body)",
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index 72d4e0df4..46da013cb 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -1603,7 +1603,8 @@ function treeEntry(root, rev, file) {
         throw new Error(`cannot inspect ${rev}:${file}: ${result.stderr}`);
     return result.stdout === "" ? null : result.stdout.slice(0, result.stdout.indexOf("\t"));
 }
-function committedLines(root, rev, file) {
+/** The non-empty lines of `rev:file`; [] when absent there. Throws when it cannot be read. */
+export function committedLines(root, rev, file) {
     if (treeEntry(root, rev, file) === null)
         return [];
     const result = cleanupRead(root, ["show", `${rev}:${file}`]);
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 16bcc9ee0..ed7be65b2 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -194,3 +194,5 @@
 {"schema":3,"ts":1798641225873,"firstTs":1798641225873,"updates":1,"kind":"knowledge","key":"own-process-group-child-outlives-a-stop-of-the-callers-group","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts",".bkit/core/engine/commands/workflow/junit.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"A child in its own process group gets no signal sent to the caller's group, and a spawnSync time limit kills only the direct child","description":"runToLog with a time limit starts its command in a separate process group, so a stop of the caller's group leaves the command running. spawnSync with timeout keeps the child in the caller's group, but at the limit it signals that one process and its own children run on.","rootCause":"Signals sent to a process group reach only its members, and spawnSync's timeout signals one process id.","remediation":"Pick by which bound matters: a stop of the caller (stay in its group) or the whole process tree at the limit (own group, with signals forwarded)."}
 {"schema":3,"ts":1798644437591,"firstTs":1798641225873,"updates":2,"kind":"knowledge","key":"own-process-group-child-outlives-a-stop-of-the-callers-group","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts",".bkit/core/engine/commands/workflow/junit.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"A child in its own process group gets no signal sent to the caller's group, and a spawnSync time limit kills only the direct child","description":"runToLog with a time limit starts its command in a separate process group, so a stop of the caller's group leaves the command running. spawnSync with timeout keeps the child in the caller's group, but at the limit it signals that one process and its own children run on. A pnpm that hands over to the version pinned in packageManager is such a parent: the real install is its child.","rootCause":"Signals sent to a process group reach only its members, and spawnSync's timeout signals one process id.","remediation":"To get both bounds, use the async spawn in the caller's group, and at the limit call a tree kill such as killTree in local-dev.ts: send SIGSTOP to the child, list pid and ppid with ps, pause each new descendant and list again until none is new, then send SIGKILL to all. Do not kill the parent first, because its children then lose their link to it. A process that detached itself from its parent before the limit is not found."}
 {"schema":3,"ts":1798647738322,"firstTs":1798641225873,"updates":3,"kind":"knowledge","key":"own-process-group-child-outlives-a-stop-of-the-callers-group","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts",".bkit/core/engine/commands/workflow/ledgers.ts",".bkit/core/engine/commands/workflow/junit.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"A child in its own process group gets no signal sent to the caller's group, and a spawnSync time limit kills only the direct child","description":"runToLog with a time limit starts its command in a separate process group, so a stop of the caller's group leaves the command running. spawnSync with timeout keeps the child in the caller's group, but at the limit it signals that one process and its own children run on. A pnpm that hands over to the version pinned in packageManager is such a parent: the real install is its child. A tree kill that pauses first has two traps of its own: a stop signal to the caller in the middle leaves the paused processes behind, and it also makes the running ps fail (the Linux ps can exit 1 on SIGHUP instead of ending by the signal).","rootCause":"Signals sent to a process group reach only its members, and spawnSync's timeout signals one process id. A process number stays reserved only while the parent of the process has not reaped it.","remediation":"To get both bounds, use the async spawn in the caller's group, and at the limit call a tree kill such as killTree in local-dev.ts: hold back the stop signals (holdStopSignals in ledgers.ts), send SIGSTOP to the child, list pid and ppid with ps, and in each round pause only children of processes that were paused before that ps started. Drop a number whose pause fails, start a failed ps again, and list until none is new. Then send SIGKILL to children before their parents. A process that detached itself from its parent before the limit is not found."}
+{"schema":3,"ts":1798661188522,"firstTs":1798661188522,"updates":1,"kind":"knowledge","key":"noton-dev-empty-is-not-proof-a-branch-has-nothing-to-land","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/branches.ts",".bkit/core/engine/commands/workflow/worktrees.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"An empty `notOnDev` result does not prove that a branch has nothing left to land","symptom":"A branch with a new hand-written `docs/roadmap.md` line, or with a removed ledger row, compares as landed","rootCause":"`unlandedFiles` skips docs/roadmap.md, and it passes a `.jsonl` file that only lost rows because it looks for added lines only","fix":"Before treating a kept branch as landed, also compare the roadmap's lines outside its status block and each removed ledger line (`devHoldsBranch` in branches.ts)"}
+{"schema":3,"ts":1798661195192,"firstTs":1798661188522,"updates":2,"kind":"knowledge","key":"noton-dev-empty-is-not-proof-a-branch-has-nothing-to-land","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/branches.ts",".bkit/core/engine/commands/workflow/worktrees.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"An empty `notOnDev` result does not prove that a branch has nothing left to land","description":"A branch with a new hand-written `docs/roadmap.md` line, or with a removed ledger row, compares as landed","rootCause":"`unlandedFiles` skips docs/roadmap.md, and it passes a `.jsonl` file that only lost rows because it looks for added lines only","remediation":"Before treating a kept branch as landed, also compare the roadmap's lines outside its status block and each removed ledger line (`devHoldsBranch` in branches.ts)"}
diff --git a/docs/testing.md b/docs/testing.md
index 6455bf4d0..0fed78dbf 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -933,7 +933,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/vitest-test-lock.test.ts` | Unit | Raw Vitest heavy/light decisions, live nested owners, CI and watch; `testWorkers` reads the script's `slots` output (4 workers on 10 local cores, cores - 1 with `BKIT_TEST_SLOTS=1` or a cloud runtime, no limit under CI), an inherited `BKIT_TEST_WORKERS` wins, and a script that prints no worker count throws. |
 | `.bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts` | Integration | Real holder contention, readiness diagnostics, lock lifetime, teardown and nested setup; with slots unset on 10 cores, the global setup takes `tests.2.lock` beside a `tests.lock` holder, waits only while both slots are held, and a gate and a raw run started together both hold a slot with four workers each; `testWorkers` finds the lock script when the process starts in a subfolder; a raw run whose lock holder exits before teardown (here at the hold limit) fails at once naming the tests lock. |
 | `.bkit/core/engine/commands/install/doctor.integration.test.ts` | Integration | `bkit doctor` exit 0 and Phase 1 and Phase 3 advisory replay. |
-| `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | Integration | design / plan close `branches land` line run verbatim (local runtime) against a real remote + worktree: a conflict-dropped doc keeps `feat/{FID}` and leaves `dev` unmoved; another session's uncommitted edit, staged doc, local-only `dev` commit or other checked-out branch never blocks the close and is left as it was (local `dev` fast-forwards only when it can); clean close lands the branch copy, then deletes the branch. The `bkit-build.md` held close, run verbatim: origin refs unchanged, branch and worktree kept, lock released; the rows, summary and worktree-only roadmap row recorded. |
+| `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | Integration | design / plan close `branches land` line run verbatim (local runtime) against a real remote + worktree: a conflict-dropped doc keeps `feat/{FID}` and leaves `dev` unmoved; another session's uncommitted edit, staged doc, local-only `dev` commit or other checked-out branch never blocks the close and is left as it was (local `dev` fast-forwards only when it can); clean close lands the branch copy, then deletes the branch; a second run of the line reports that landing and pushes nothing, with the branch gone or kept with nothing new, while a kept branch with a new status row, doc, roadmap line or removed ledger row lands again and a feature with no branch and no landing stays at exit 17; a landing under the PR title, with or without GitHub's number suffix, is recognised and no other title is; a `--pr --merged-sha` re-run reports that commit once the branch is gone. The `bkit-build.md` held close, run verbatim: origin refs unchanged, branch and worktree kept, lock released; the rows, summary and worktree-only roadmap row recorded. |
 | `.bkit/core/engine/commands/install/uninstall.test.ts` | Unit | `runUninstall` orchestrator — format-aware decision matrix (fully-managed / markered-text / byte-equal-text), dry-run, idempotency, `--nuke`; `docs/*.md` block strip (managed marker included, consumer content kept) and `docs/templates/bkit-*.md` deletion on a full uninstall only; a managed `.bkit/lite.md` block stripped with the consumer section kept; a `core` uninstall keeps `.bkit/templates/` and the payload links in a linked worktree of a scratch package root and deletes them in an ordinary consumer folder, and `syncTemplateCopies` and uninstall both leave `.bkit/templates/` unchanged in that worktree. |
 | `.bkit/core/engine/commands/install/uninstall.integration.test.ts` | Integration | Round-trip byte-identity vs `tests/fixtures/heavy-customised-consumer/`; OpenCode uninstall zero-footprint (P4.T7); a real install, reinstall and uninstall keep a hand-added grant equal to a derived one and remove the grants bkit added; `--nuke` with no answer on stdin exits 1 and deletes nothing. |
 | `.bkit/core/engine/install/manifest.test.ts` | Unit | Per-module install-write manifest assertions. |
