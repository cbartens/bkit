diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 2f595d680..13922c5cf 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -156,7 +156,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Design / plan close never waits for CI:** it creates no PR on the local path, and on the PR path the merge subject carries `bkit [skip ci]` so no run is dispatched. A PR-create-then-wait-then-merge shape (build / debug + ship) is for code, not docs-only closes.
 - **`--delete-branch` is not used by the design / plan PR close:** `gh` also deletes the local branch. That fails when the branch is checked out in a worktree (`git branch -D` refuses), so `gh` returns non-zero after a successful merge. In adopt mode it checks out the base first, which strands a cloud session on `dev`. Head-branch cleanup relies on the repo's auto-delete-head-branches setting.
 - **Adopt mode does no `git worktree add`:** `RUNTIME_WORKTREES` takes the same conservative default as `RUNTIME_DEVPUSHES` (`false` for `CLOUD_CLAUDE` / `UNKNOWN`): a push to `dev` cannot be tested without making it, and a wrong guess strands a session. The claude.ai GitHub proxy does not limit which branches a push can update; it rejects only branch deletions and non-branch pushes such as tags (https://code.claude.com/docs/en/cloud-environments § GitHub proxy). `RUNTIME_WORKTREES=false` works in place on whatever branch the session is already on, with `WORKTREE_PATH=$REPO_ROOT`, and refuses outright if that branch is `dev`. `/bkit-debug` is the exception: it adopts in place in every runtime once there is no `feat/{FID}` to take, `dev` included, because a fix has to land on the branch that went red.
-- **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved; the install is stopped after 5 minutes). The close posts its comment before this sync starts. Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
+- **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved; the install is stopped after 5 minutes). The close posts its comment before this sync starts. It removes the worktree and `feat/{FID}`, releases the lock and starts the disk clean-up only after the sync, so a close stopped during the install can be run again. Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
 - **Close-transport audit rows:** `runtime-resolved` (capability table), `transport-fallback` (one gh → MCP transition), `close-transport` (which shape landed which SHA, plus the body-scan result). All three are additive and none is folded. `bkit runtime row` and `bkit prs transport-row` write them, and `bkit runtime assert` and `bkit prs cross-check` read them back.
 - **`FID` slug assertions (`bkit-auto` Step 1, `bkit runs context`):** `bkit fids` holds the regexes (`runs context` checks a CI_DEV slug against the `any` allowlist and recovers a PR's FID with the same marker parsing as `bkit fids parse`, and a strict branch parsing); they are allowlists (canonical `^[0-9]+-[a-z0-9-]+$` for GitHub issue-prefixed slugs, `^[a-z]+-[0-9]+-[a-z0-9-]+$` for Linear-prefixed slugs, `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` for Jira-prefixed slugs, safe `^[a-z0-9][a-z0-9-]*$` for the no-tracker + branch-derive fallback, tracker-agnostic `^([0-9]+|[a-z][a-z0-9]*-[0-9]+)-[a-z0-9-]+$` for the CI_DEV slug arg, `--tracker=any`). They reject path traversal and shell metacharacters in the untrusted PR-body marker before `{FID}` reaches any filesystem path or downstream dispatch. `bkit fids parse` tries the marker first and falls back to the `feat/{FID}` branch only when the marker is missing or malformed, and the fallback resolves `{ISSUE_ID}` too — from the `{FID}` slug (github: leading numeric segment; linear / jira: first two dash-segments, uppercased), each behind its own allowlist — but keeps it only when `.bkit/issues.jsonl` holds a feature row keyed by that FID shape; otherwise it returns `issueId: null` and the run is issue-less with the suffix verbatim as `{FID}`. A branch suffix that is not a lowercase slug exits 3. `bkit runs context` (the `bkit-auto` dispatch) keeps the strict branch parsing, with no feature-row lookup: an FID that embeds an issue id gives that id, an issue-less slug gives none, and any other shape is rejected. Under the no-tracker variant `{ISSUE_ID}` stays empty by design and the comment is skipped. The branch-derive accepts `feat/**` only — the cloud router's `workflow_run` surface is `feat/**` plus `dev`, and no bkit phase mints any other branch prefix.
 - **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit fids resolve` on it, under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
diff --git a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
index da745b2d4..08a4abe62 100644
--- a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
@@ -7,12 +7,14 @@
 // fast-forward, worktree removal) runs from the repo's built dist/, linked into
 // the fixture at the path Step 1 resolves.
 
-import { execFileSync, spawnSync } from "node:child_process";
+import { execFileSync, spawn, spawnSync } from "node:child_process";
+import { once } from "node:events";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { afterEach, describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
+import { localLimit } from "../../../../../vitest.timeout-budget";
 import { parseText } from "../../shared/text";
 
 useGateRunner();
@@ -728,3 +730,130 @@ describe("bkit-build.md held close", () => {
     expect(fs.existsSync(path.join(fx.repo, ".bkit/issues.jsonl"))).toBe(false);
   });
 });
+
+// ---------------------------------------------------------------------------
+// Ship's close, run from dist/ as its own process and stopped while the local dev
+// install runs.
+// ---------------------------------------------------------------------------
+
+describe("ship close stopped during the local dev install", () => {
+  it(
+    "a ship close stopped during the local dev install is run again and finishes",
+    async () => {
+      const fx = initFixture("build");
+      const wt = path.join(fx.repo, ".worktrees", FID);
+      const logs = `docs/plans/${MONTH}/logs/${FID}`;
+      const status = path.join(wt, logs, "status.jsonl");
+      const lockFile = path.join(fx.repo, logs, ".lock");
+      // The feature PR is merged: dev holds the branch's work.
+      git(fx.repo, "merge", "-q", "--ff-only", `feat/${FID}`);
+      git(fx.repo, "push", "-q", "origin", "dev");
+      write(status, '{"type":"workflow-started","workflow":"ship","at":"2020-01-01T00:00:00Z"}\n');
+
+      const tmp = path.dirname(fx.repo);
+      const bin = path.join(tmp, "install-bin");
+      const started = path.join(tmp, "install-started");
+      const release = path.join(tmp, "install-release");
+      const ended = path.join(tmp, "install-ended");
+      const gateRunner = path.resolve("tests/fixtures/gates/pnpm.cjs");
+      const main = fs.realpathSync(fx.repo);
+      /** A `pnpm` whose install in the main checkout runs `body`; every other call runs as usual. */
+      const standIn = (body: string) => {
+        write(
+          path.join(bin, "pnpm"),
+          `#!/bin/sh\nif [ "$1" = install ] && [ "$(pwd -P)" = "${main}" ]; then\n${body}\nfi\nexec "${gateRunner}" "$@"\n`,
+        );
+        fs.chmodSync(path.join(bin, "pnpm"), 0o755);
+      };
+      // Waits until released, and at most 30 seconds.
+      standIn(
+        [
+          `: > "${started}"`,
+          "i=0",
+          `while [ ! -f "${release}" ] && [ "$i" -lt 300 ]; do sleep 0.1; i=$((i+1)); done`,
+          `: > "${ended}"`,
+          "exit 1",
+        ].join("\n"),
+      );
+      const env = {
+        ...process.env,
+        BKIT_RUNTIME: "LOCAL",
+        PATH: `${bin}${path.delimiter}${process.env.PATH}`,
+      };
+
+      const lock = spawnSync(
+        process.execPath,
+        [
+          BKIT_BIN,
+          "locks",
+          "acquire",
+          "--kind=workflow",
+          "--workflow=ship",
+          `--fid=${FID}`,
+          `--month=${MONTH}`,
+          "--json",
+        ],
+        { cwd: fx.repo, encoding: "utf-8", env },
+      );
+      expect(lock.status, lock.stderr).toBe(0);
+      const { token } = JSON.parse(lock.stdout) as { token: string };
+      const close = [
+        BKIT_BIN,
+        "workflows",
+        "close",
+        "--workflow=ship",
+        `--fid=${FID}`,
+        `--month=${MONTH}`,
+        `--file=${status}`,
+        "--pr-number=42",
+        `--squash-sha=${git(wt, "rev-parse", "HEAD")}`,
+        `--outbox=${path.join(fx.repo, ".git", "bkit-outbox", FID)}`,
+        "--flush",
+        `--branch=feat/${FID}`,
+        `--token=${token}`,
+        "--json",
+      ];
+
+      const first = spawn(process.execPath, close, { cwd: wt, env, stdio: "ignore" });
+      const firstExit = once(first, "exit");
+      try {
+        await vi.waitFor(
+          () => {
+            expect(first.exitCode, "the close ended before its install started").toBeNull();
+            expect(fs.existsSync(started)).toBe(true);
+          },
+          { timeout: localLimit(20_000), interval: 50 },
+        );
+      } finally {
+        first.kill("SIGKILL");
+        await firstExit;
+        fs.writeFileSync(release, "");
+      }
+      await vi.waitFor(() => expect(fs.existsSync(ended)).toBe(true), {
+        timeout: localLimit(10_000),
+        interval: 50,
+      });
+
+      const left = () => ({
+        worktree: fs.existsSync(wt),
+        branch: git(fx.repo, "branch", "--list", `feat/${FID}`) !== "",
+        status: fs.existsSync(status),
+        lock: fs.existsSync(lockFile),
+      });
+      expect.soft(left()).toEqual({ worktree: true, branch: true, status: true, lock: true });
+
+      standIn("exit 0");
+      const second = spawnSync(process.execPath, close, {
+        // A removed worktree leaves only the main checkout to run from.
+        cwd: [wt, fx.repo].find((dir) => fs.existsSync(dir)),
+        encoding: "utf-8",
+        env,
+      });
+
+      expect(second.status, `${second.stdout}\n${second.stderr}`).toBe(0);
+      expect(JSON.parse(second.stdout)).toMatchObject({ landed: { ref: "dev" } });
+      expect(left()).toEqual({ worktree: false, branch: false, status: false, lock: false });
+    },
+    localLimit(60_000),
+  );
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows-close.test.ts b/.bkit/core/engine/commands/workflow/workflows-close.test.ts
index 521b6abc5..dbb7234f8 100644
--- a/.bkit/core/engine/commands/workflow/workflows-close.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows-close.test.ts
@@ -74,7 +74,20 @@ vi.mock("../../checks/status-holes", async (importOriginal) => {
     },
   };
 });
+/** Makes posting a verb's comment throw when a test sets the flag; otherwise the real one. */
+const commenting = vi.hoisted(() => ({ throwPost: false }));
+vi.mock("./tracker", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("./tracker")>();
+  return {
+    ...actual,
+    postForVerb: (...args: Parameters<typeof actual.postForVerb>) => {
+      if (commenting.throwPost) return Promise.reject(new Error("forced comment failure"));
+      return actual.postForVerb(...args);
+    },
+  };
+});
 afterEach(() => {
+  commenting.throwPost = false;
   removing.onEnter = null;
   holes.throwCheck = false;
   holes.throwRead = false;
@@ -3599,6 +3612,90 @@ describe("bkit workflows close --flush (ship)", () => {
     expect(String(r.json.finalReturn)).toContain("Local dev: synced to origin/dev");
   });
 
+  /**
+   * A `pnpm` in `bin` that appends to `bin/order`, at the main checkout's install, whether the
+   * worktree and the lock exist then; every other call runs as usual.
+   */
+  function installProbe(cwd: string, wt: string, bin: string) {
+    const order = path.join(bin, "order");
+    const gateRunner = path.resolve(__dirname, "../../../../../tests/fixtures/gates/pnpm.cjs");
+    fs.writeFileSync(
+      path.join(bin, "pnpm"),
+      `#!/bin/sh\nif [ "$1" = install ] && [ "$(pwd -P)" = "${cwd}" ]; then ${presence("install", cwd, wt, order)}; exit 0; fi\nexec "${gateRunner}" "$@"\n`,
+      { mode: 0o755 },
+    );
+    return () => fs.readFileSync(order, "utf-8").trim().split("\n");
+  }
+
+  /**
+   * Shell that appends `{label} worktree={yes|no} lock={yes|no}` to `file`. The worktree counts by
+   * its `.git` file: a file written below a removed worktree brings the folder back.
+   */
+  function presence(label: string, cwd: string, wt: string, file: string) {
+    const lockFile = path.join(cwd, REL, ".lock");
+    return `w=no; [ -f "${wt}/.git" ] && w=yes; l=no; [ -f "${lockFile}" ] && l=yes; echo "${label} worktree=$w lock=$l" >> "${file}"`;
+  }
+
+  async function shipLock(cwd: string): Promise<string> {
+    const lock = await run(cwd, [
+      "locks",
+      "acquire",
+      "--kind=workflow",
+      "--workflow=ship",
+      `--fid=${FID}`,
+    ]);
+    expect(lock.code, lock.err).toBe(0);
+    return String(lock.json.token);
+  }
+
+  it("the ship close removes the worktree and releases the lock after the local dev install", async () => {
+    const { cwd, wt, close } = shipping(true);
+    const token = await shipLock(cwd);
+    const { bin } = ghScript(() => []);
+    const order = installProbe(cwd, wt, bin);
+
+    const r = await withGhOnPath(bin, () => run(wt, [...close, `--token=${token}`]));
+
+    expect(r.code, r.err).toBe(0);
+    expect(order()).toEqual(["install worktree=yes lock=yes"]);
+    expect(r.json.worktree).toMatchObject({ removed: true, branchDeleted: true });
+    expect(fs.existsSync(wt)).toBe(false);
+    expect(git(cwd, "branch", "--list", `feat/${FID}`)).toBe("");
+    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
+  });
+
+  it("a ship close whose comment step fails still removes the worktree and the lock after the sync", async () => {
+    const { cwd, wt, close } = shipping(true);
+    const token = await shipLock(cwd);
+    const { bin } = ghScript(() => []);
+    const order = installProbe(cwd, wt, bin);
+    commenting.throwPost = true;
+    // As in an installed repo, the comment's body file under `tmp/` leaves the worktree clean.
+    fs.appendFileSync(path.join(cwd, ".git", "info", "exclude"), "tmp/\n");
+
+    // The comment step's own error may end the command or become its exit code.
+    const failure = await withGhOnPath(bin, () =>
+      run(wt, [...close, `--token=${token}`, "--number=11", "--title=Close Workflow", "--post"]),
+    ).then(
+      (r) => r.err,
+      (err: unknown) => String(err),
+    );
+
+    expect(failure).toContain("forced comment failure");
+    expect(order()).toEqual(["install worktree=yes lock=yes"]);
+    expect(fs.existsSync(wt)).toBe(false);
+    expect(git(cwd, "branch", "--list", `feat/${FID}`)).toBe("");
+    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
+  });
+
+  it("the ship close's comment file outlives the worktree", async () => {
+    const { wt, close } = shipping(true);
+    const r = await run(wt, [...close, "--number=11", "--title=Close Workflow"]);
+    expect(r.code, r.err).toBe(0);
+    expect(fs.existsSync(wt)).toBe(false);
+    expect(fs.readFileSync(String(r.json.commentFile), "utf-8")).toBe(r.json.comment);
+  });
+
   it("starts the detached min disk clean-up after the close", async () => {
     const { cwd, wt, close } = shipping(true);
     write(cwd, "scripts/cleanup/bkit-disk-prune.mjs", "export default [];\n");
@@ -3907,6 +4004,34 @@ describe("bkit workflows close --flush (ship)", () => {
       expect(git(cwd, "rev-parse", "dev")).toBe(before);
     });
 
+    it("a ship close whose PR stays open holds the lock until its comment is posted and keeps the worktree and branch", async () => {
+      const { cwd, wt, close, bin } = refusedDev("none");
+      const token = await shipLock(cwd);
+      const tracked = { ...gatePackage, bkit: { tracker: { default: "github" } } };
+      write(cwd, "package.json", JSON.stringify(tracked));
+      // In front of the PR stub: the comment calls are answered here, all others by the stub.
+      const order = path.join(bin, "order");
+      fs.renameSync(path.join(bin, "gh"), path.join(bin, "gh-pr"));
+      fs.writeFileSync(
+        path.join(bin, "gh"),
+        `#!/bin/sh\nif [ "$1" = api ]; then case "$*" in *"/comments --method POST"*) cat >/dev/null; ${presence("comment", cwd, wt, order)}; echo '{"id":1,"html_url":"https://github.com/o/r/issues/12"}' ;; *) echo '[]' ;; esac; exit 0; fi\nexec "${bin}/gh-pr" "$@"\n`,
+        { mode: 0o755 },
+      );
+
+      const r = await withGh(bin, () =>
+        run(wt, [...close, `--token=${token}`, "--number=11", "--title=Close Workflow", "--post"]),
+      );
+
+      expect(r.code, r.err).toBe(0);
+      expect(r.json.landed).toEqual({ ref: `ship-close/${FID}`, via: "close-pr-open" });
+      expect(fs.readFileSync(order, "utf-8").trim().split("\n")).toEqual([
+        "comment worktree=yes lock=yes",
+      ]);
+      expect(fs.existsSync(wt)).toBe(true);
+      expect(git(cwd, "branch", "--list", `feat/${FID}`)).not.toBe("");
+      expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
+    });
+
     it("closePr refuses when the PR base is unknown", async () => {
       const { wt, close, bin, calls } = refusedDev("none");
       const r = await withGh(bin, () => run(wt, close));
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 8b99c7bb7..c40012e59 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -3199,11 +3199,13 @@ async function closePr(
  * checkout): the close rows there, then ONE `docs({fid}): ship DONE bkit [skip ci]`
  * commit built in a throwaway origin/dev checkout carrying the run's book and
  * landed on dev — a refused push publishes it through a `ship-close/{fid}` PR.
- * Once the close is on dev, the feature worktree and `branch` are removed; then
- * a close that landed (or opened its PR) releases the workflow lock. A close
- * that did not land keeps the lock for the Failure Path. `level`, on a close
- * that released the lock, syncs local dev and starts the disk clean-up; the
- * caller runs it after its comment is posted.
+ * A close that landed (or opened its PR) returns `level`, which syncs local dev,
+ * and `finish`, the last step. The caller posts its comment, runs `level`, then
+ * runs `finish` whatever the two did, so a close stopped before it can be run
+ * again. `finish` removes the feature worktree and `branch` once the close is on
+ * dev, releases the workflow lock and starts the disk clean-up; it returns null
+ * when the lock cannot be removed. A close that did not land returns neither and
+ * keeps the lock for the Failure Path.
  */
 async function shipClose(
   ctx: RunContext,
@@ -3288,42 +3290,42 @@ async function shipClose(
       return { code: EXIT_FLUSH_FAILED, out: null };
   }
 
-  // The book is on dev only once the close landed or its PR merged. The worktree
-  // goes while the lock is still held, so no run of this FID resumes into it.
-  let worktree: RemoveResult | null = null;
   if (landed.via === "close-pr-open") {
     ctx.log(`close PR not merged — ${kept} until it is`);
-  } else {
-    if (landed.via === "close-pr") {
-      if (fetchDev(root).ok) landing = { fetched: true };
-      else
-        ctx.log(
-          `fetch of dev after the close PR failed — origin/${DEV} is stale until the next fetch`,
-        );
-    }
-    try {
-      worktree = removeWorktree(root, o.fid, o.branch, ctx.log, { landed: true });
-    } catch (err) {
-      ctx.log(`${(err as Error).message} — remove ${book} by hand`);
-    }
+  } else if (landed.via === "close-pr") {
+    if (fetchDev(root).ok) landing = { fetched: true };
+    else
+      ctx.log(
+        `fetch of dev after the close PR failed — origin/${DEV} is stale until the next fetch`,
+      );
   }
 
-  const released = releaseLock(workflowLockPath(root, month, o.fid), {
-    workflow: "ship",
-    fid: o.fid,
-    token,
-  });
-  if (released.removeFailed) {
-    ctx.log("Lock removal failed");
-    return { code: EXIT_FLUSH_FAILED, out: null };
-  }
-  // The close is on dev or in its PR and the lock is released: the sync only reports.
-  const level = async () => {
-    const localDev = await syncLocalDev(root, { runtimeDevPushes: true, ...landing }, ctx.log);
+  // The close is on dev or in its PR: the sync only reports.
+  const level = () => syncLocalDev(root, { runtimeDevPushes: true, ...landing }, ctx.log);
+  const finish = () => {
+    // The book is on dev only once the close landed or its PR merged. The worktree
+    // goes while the lock is still held, so no run of this FID resumes into it.
+    let worktree: RemoveResult | null = null;
+    if (landed.via !== "close-pr-open") {
+      try {
+        worktree = removeWorktree(root, o.fid, o.branch, ctx.log, { landed: true });
+      } catch (err) {
+        ctx.log(`${(err as Error).message} — remove ${book} by hand`);
+      }
+    }
+    const released = releaseLock(workflowLockPath(root, month, o.fid), {
+      workflow: "ship",
+      fid: o.fid,
+      token,
+    });
+    if (released.removeFailed) {
+      ctx.log("Lock removal failed");
+      return null;
+    }
     maybePruneDisk(root, ctx.log);
-    return localDev;
+    return { worktree };
   };
-  return { code: EXIT.OK, out: { ...out, landed, worktree }, level };
+  return { code: EXIT.OK, out: { ...out, landed }, level, finish };
 }
 
 // ---------------------------------------------------------------------------
@@ -3627,10 +3629,10 @@ const SESSION_REMOVED_OUTPUT =
  * `--session-dir`: delete the run's session folder. Only a folder directly under
  * `<git common dir>/bkit-outbox/sessions/` is deleted; any other path is kept and logged.
  */
-function sessionRemoval(ctx: RunContext): { sessionRemoved?: boolean } {
+function sessionRemoval(ctx: RunContext, repo = ctx.cwd): { sessionRemoved?: boolean } {
   const given = str(ctx.flags.sessionDir);
   if (!given) return {};
-  const common = git(ctx.cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+  const common = git(repo, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
   const real = (p: string) => (fs.existsSync(p) ? fs.realpathSync(p) : p);
   const sessions = common === null ? null : real(path.join(common, "bkit-outbox", "sessions"));
   const abs = path.resolve(ctx.cwd, given);
@@ -4473,26 +4475,37 @@ export const workflowsCommand: CommandSpec = {
         const finalParts = finalReturnParts(ctx, input.fid);
         if (f.flush === true) {
           if (input.workflow !== "ship") throw new CommandError(EXIT.USAGE, "--flush is ship only");
+          // Outlives the run's worktree, which the close's last step removes.
+          const root = repoRoot(ctx.cwd);
           const r = await shipClose(ctx, { ...input, branch: str(f.branch) }, str(f.token));
           if (r.out) {
             const out = r.out as Record<string, unknown>;
             // The comment goes out first: the sync's install can take minutes.
             let posted: Record<string, unknown>;
             let localDev: LocalDevSync | null = null;
+            let final: { finalReturn?: string } = {};
+            let finished: { worktree: RemoveResult | null } | null | undefined;
             try {
-              posted =
-                typeof out.comment === "string"
-                  ? await postClose(ctx, input.fid, out)
-                  : { ...out, commentFile: null };
+              try {
+                posted =
+                  typeof out.comment === "string"
+                    ? await postClose({ ...ctx, cwd: root }, input.fid, out)
+                    : { ...out, commentFile: null };
+              } finally {
+                localDev = (await r.level?.()) ?? null;
+              }
+              // Read before the last step: the tips come from the worktree.
+              final = finalReturnText(ctx, input.workflow, finalParts, localDev);
             } finally {
-              localDev = (await r.level?.()) ?? null;
+              finished = r.finish?.();
             }
-            const final = finalReturnText(ctx, input.workflow, finalParts, localDev);
+            if (finished === null) return EXIT_FLUSH_FAILED;
             ctx.emit({
               ...posted,
+              ...finished,
               ...(localDev && { localDev }),
               ...final,
-              ...sessionRemoval(ctx),
+              ...sessionRemoval(ctx, root),
             });
           }
           return r.code;
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 78d362f4a..55195c234 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -76,3 +76,6 @@
 {"schema":3,"ts":1798669921389,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":72,"lastConfirmed":1798669921389}
 {"schema":3,"ts":1798670783836,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":73,"lastConfirmed":1798670783836}
 {"schema":3,"ts":1798670845985,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":48,"lastConfirmed":1798670845985}
+{"schema":3,"ts":1798671343483,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":74,"lastConfirmed":1798671343483}
+{"schema":3,"ts":1798672006944,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` \"the ship close posts its comment before the local dev install runs\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"495e929ebe0580c2ff8407ddb40abd0c2a41e82f"},"recurrenceCount":1}
+{"schema":3,"ts":1798672319640,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":75,"lastConfirmed":1798672319640}
diff --git a/.bkit/version b/.bkit/version
index a27842ba7..5644e7b6c 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "f2c5e5fb6392e9edc1f871cc971c5571ebd38ffecd7ab34beb2c01c261dcb645",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "be248bcb3e81a2783bd56dbdb3c49d3562e16ffa28f40312689b3b3b1d6c7b45",
+    ".bkit/workflows.md": "fa273f4c803617cde48ca5b3b21ad4ae6ec9842f9f6b5f827073202d899da126",
     ".bkit/README.md": "d836e242993cff5d5dbb26066a0d6be5f14bcfa9df704520e98ec4d4c786c8b2",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index b11ccb10c..a01a95eeb 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -156,7 +156,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Design / plan close never waits for CI:** it creates no PR on the local path, and on the PR path the merge subject carries `bkit [skip ci]` so no run is dispatched. A PR-create-then-wait-then-merge shape (build / debug + ship) is for code, not docs-only closes.
 - **`--delete-branch` is not used by the design / plan PR close:** `gh` also deletes the local branch. That fails when the branch is checked out in a worktree (`git branch -D` refuses), so `gh` returns non-zero after a successful merge. In adopt mode it checks out the base first, which strands a cloud session on `dev`. Head-branch cleanup relies on the repo's auto-delete-head-branches setting.
 - **Adopt mode does no `git worktree add`:** `RUNTIME_WORKTREES` takes the same conservative default as `RUNTIME_DEVPUSHES` (`false` for `CLOUD_CLAUDE` / `UNKNOWN`): a push to `dev` cannot be tested without making it, and a wrong guess strands a session. The claude.ai GitHub proxy does not limit which branches a push can update; it rejects only branch deletions and non-branch pushes such as tags (https://code.claude.com/docs/en/cloud-environments § GitHub proxy). `RUNTIME_WORKTREES=false` works in place on whatever branch the session is already on, with `WORKTREE_PATH=$REPO_ROOT`, and refuses outright if that branch is `dev`. `/bkit-debug` is the exception: it adopts in place in every runtime once there is no `feat/{FID}` to take, `dev` included, because a fix has to land on the branch that went red.
-- **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved; the install is stopped after 5 minutes). The close posts its comment before this sync starts. Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
+- **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved; the install is stopped after 5 minutes). The close posts its comment before this sync starts. It removes the worktree and `feat/{FID}`, releases the lock and starts the disk clean-up only after the sync, so a close stopped during the install can be run again. Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
 - **Close-transport audit rows:** `runtime-resolved` (capability table), `transport-fallback` (one gh → MCP transition), `close-transport` (which shape landed which SHA, plus the body-scan result). All three are additive and none is folded. `bkit runtime row` and `bkit prs transport-row` write them, and `bkit runtime assert` and `bkit prs cross-check` read them back.
 - **`FID` slug assertions (`bkit-auto` Step 1, `bkit runs context`):** `bkit fids` holds the regexes (`runs context` checks a CI_DEV slug against the `any` allowlist and recovers a PR's FID with the same marker parsing as `bkit fids parse`, and a strict branch parsing); they are allowlists (canonical `^[0-9]+-[a-z0-9-]+$` for GitHub issue-prefixed slugs, `^[a-z]+-[0-9]+-[a-z0-9-]+$` for Linear-prefixed slugs, `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` for Jira-prefixed slugs, safe `^[a-z0-9][a-z0-9-]*$` for the no-tracker + branch-derive fallback, tracker-agnostic `^([0-9]+|[a-z][a-z0-9]*-[0-9]+)-[a-z0-9-]+$` for the CI_DEV slug arg, `--tracker=any`). They reject path traversal and shell metacharacters in the untrusted PR-body marker before `{FID}` reaches any filesystem path or downstream dispatch. `bkit fids parse` tries the marker first and falls back to the `feat/{FID}` branch only when the marker is missing or malformed, and the fallback resolves `{ISSUE_ID}` too — from the `{FID}` slug (github: leading numeric segment; linear / jira: first two dash-segments, uppercased), each behind its own allowlist — but keeps it only when `.bkit/issues.jsonl` holds a feature row keyed by that FID shape; otherwise it returns `issueId: null` and the run is issue-less with the suffix verbatim as `{FID}`. A branch suffix that is not a lowercase slug exits 3. `bkit runs context` (the `bkit-auto` dispatch) keeps the strict branch parsing, with no feature-row lookup: an FID that embeds an issue id gives that id, an issue-less slug gives none, and any other shape is rejected. Under the no-tracker variant `{ISSUE_ID}` stays empty by design and the comment is skipped. The branch-derive accepts `feat/**` only — the cloud router's `workflow_run` surface is `feat/**` plus `dev`, and no bkit phase mints any other branch prefix.
 - **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit fids resolve` on it, under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index d4e9c422e..fcd2c42e6 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -2596,11 +2596,13 @@ async function closePr(ctx, dir, o) {
  * checkout): the close rows there, then ONE `docs({fid}): ship DONE bkit [skip ci]`
  * commit built in a throwaway origin/dev checkout carrying the run's book and
  * landed on dev — a refused push publishes it through a `ship-close/{fid}` PR.
- * Once the close is on dev, the feature worktree and `branch` are removed; then
- * a close that landed (or opened its PR) releases the workflow lock. A close
- * that did not land keeps the lock for the Failure Path. `level`, on a close
- * that released the lock, syncs local dev and starts the disk clean-up; the
- * caller runs it after its comment is posted.
+ * A close that landed (or opened its PR) returns `level`, which syncs local dev,
+ * and `finish`, the last step. The caller posts its comment, runs `level`, then
+ * runs `finish` whatever the two did, so a close stopped before it can be run
+ * again. `finish` removes the feature worktree and `branch` once the close is on
+ * dev, releases the workflow lock and starts the disk clean-up; it returns null
+ * when the lock cannot be removed. A close that did not land returns neither and
+ * keeps the lock for the Failure Path.
  */
 async function shipClose(ctx, o, token) {
     const root = repoRoot(ctx.cwd);
@@ -2678,42 +2680,42 @@ async function shipClose(ctx, o, token) {
             ctx.log(`throwaway checkout failed: ${res.stderr} — ${kept}`);
             return { code: EXIT_FLUSH_FAILED, out: null };
     }
-    // The book is on dev only once the close landed or its PR merged. The worktree
-    // goes while the lock is still held, so no run of this FID resumes into it.
-    let worktree = null;
     if (landed.via === "close-pr-open") {
         ctx.log(`close PR not merged — ${kept} until it is`);
     }
-    else {
-        if (landed.via === "close-pr") {
-            if (fetchDev(root).ok)
-                landing = { fetched: true };
-            else
-                ctx.log(`fetch of dev after the close PR failed — origin/${DEV} is stale until the next fetch`);
-        }
-        try {
-            worktree = removeWorktree(root, o.fid, o.branch, ctx.log, { landed: true });
+    else if (landed.via === "close-pr") {
+        if (fetchDev(root).ok)
+            landing = { fetched: true };
+        else
+            ctx.log(`fetch of dev after the close PR failed — origin/${DEV} is stale until the next fetch`);
+    }
+    // The close is on dev or in its PR: the sync only reports.
+    const level = () => syncLocalDev(root, { runtimeDevPushes: true, ...landing }, ctx.log);
+    const finish = () => {
+        // The book is on dev only once the close landed or its PR merged. The worktree
+        // goes while the lock is still held, so no run of this FID resumes into it.
+        let worktree = null;
+        if (landed.via !== "close-pr-open") {
+            try {
+                worktree = removeWorktree(root, o.fid, o.branch, ctx.log, { landed: true });
+            }
+            catch (err) {
+                ctx.log(`${err.message} — remove ${book} by hand`);
+            }
         }
-        catch (err) {
-            ctx.log(`${err.message} — remove ${book} by hand`);
+        const released = releaseLock(workflowLockPath(root, month, o.fid), {
+            workflow: "ship",
+            fid: o.fid,
+            token,
+        });
+        if (released.removeFailed) {
+            ctx.log("Lock removal failed");
+            return null;
         }
-    }
-    const released = releaseLock(workflowLockPath(root, month, o.fid), {
-        workflow: "ship",
-        fid: o.fid,
-        token,
-    });
-    if (released.removeFailed) {
-        ctx.log("Lock removal failed");
-        return { code: EXIT_FLUSH_FAILED, out: null };
-    }
-    // The close is on dev or in its PR and the lock is released: the sync only reports.
-    const level = async () => {
-        const localDev = await syncLocalDev(root, { runtimeDevPushes: true, ...landing }, ctx.log);
         maybePruneDisk(root, ctx.log);
-        return localDev;
+        return { worktree };
     };
-    return { code: EXIT.OK, out: { ...out, landed, worktree }, level };
+    return { code: EXIT.OK, out: { ...out, landed }, level, finish };
 }
 // ---------------------------------------------------------------------------
 // promote
@@ -2962,11 +2964,11 @@ const SESSION_REMOVED_OUTPUT = "with --session-dir: the folder was deleted (fals
  * `--session-dir`: delete the run's session folder. Only a folder directly under
  * `<git common dir>/bkit-outbox/sessions/` is deleted; any other path is kept and logged.
  */
-function sessionRemoval(ctx) {
+function sessionRemoval(ctx, repo = ctx.cwd) {
     const given = str(ctx.flags.sessionDir);
     if (!given)
         return {};
-    const common = git(ctx.cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    const common = git(repo, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
     const real = (p) => (fs.existsSync(p) ? fs.realpathSync(p) : p);
     const sessions = common === null ? null : real(path.join(common, "bkit-outbox", "sessions"));
     const abs = path.resolve(ctx.cwd, given);
@@ -3740,27 +3742,40 @@ export const workflowsCommand = {
                 if (f.flush === true) {
                     if (input.workflow !== "ship")
                         throw new CommandError(EXIT.USAGE, "--flush is ship only");
+                    // Outlives the run's worktree, which the close's last step removes.
+                    const root = repoRoot(ctx.cwd);
                     const r = await shipClose(ctx, { ...input, branch: str(f.branch) }, str(f.token));
                     if (r.out) {
                         const out = r.out;
                         // The comment goes out first: the sync's install can take minutes.
                         let posted;
                         let localDev = null;
+                        let final = {};
+                        let finished;
                         try {
-                            posted =
-                                typeof out.comment === "string"
-                                    ? await postClose(ctx, input.fid, out)
-                                    : { ...out, commentFile: null };
+                            try {
+                                posted =
+                                    typeof out.comment === "string"
+                                        ? await postClose({ ...ctx, cwd: root }, input.fid, out)
+                                        : { ...out, commentFile: null };
+                            }
+                            finally {
+                                localDev = (await r.level?.()) ?? null;
+                            }
+                            // Read before the last step: the tips come from the worktree.
+                            final = finalReturnText(ctx, input.workflow, finalParts, localDev);
                         }
                         finally {
-                            localDev = (await r.level?.()) ?? null;
+                            finished = r.finish?.();
                         }
-                        const final = finalReturnText(ctx, input.workflow, finalParts, localDev);
+                        if (finished === null)
+                            return EXIT_FLUSH_FAILED;
                         ctx.emit({
                             ...posted,
+                            ...finished,
                             ...(localDev && { localDev }),
                             ...final,
-                            ...sessionRemoval(ctx),
+                            ...sessionRemoval(ctx, root),
                         });
                     }
                     return r.code;
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index f3b036c94..6d22af001 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1097,3 +1097,4 @@
 {"schema":3,"ts":1798670788769,"firstTs":1798670788769,"updates":1,"kind":"deferral","key":"849-keep-local-dev-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3336-146c0443","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["849-keep-local-dev"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A feature is planned a second time, its branch is renamed before the close, and `branches land` exits 0 with \"Your work landed\" for the first plan while the new plan is only in the worktree","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:3336: A feature is planned a second time, its branch is renamed before the close, and `branches land` exits 0 with \"Your work landed\" for the first plan while the new plan is only in the worktree. Done when: While the run's worktree still stands and its branch is missing, `branches land` counts no earlier landing: it exits 17, pushes nothing and keeps the worktree. With both gone, the earlier landing is still recognised.","source":".bkit/core/engine/commands/workflow/branches.ts:3336","status":"OPEN"}
 {"schema":3,"ts":1798670788773,"firstTs":1798670788773,"updates":1,"kind":"deferral","key":"849-keep-local-dev-challenge-low-bkit-core-engine-commands-workflow-branches-ts-3338-6213b061","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["849-keep-local-dev"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Another close updates `origin/dev` in the moment a stopped close is run again, git refuses the fetch, and the re-run exits 10 at once, so the landed plan takes the Failure Path after all","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/branches.ts:3338: Another close updates `origin/dev` in the moment a stopped close is run again, git refuses the fetch, and the re-run exits 10 at once, so the landed plan takes the Failure Path after all. Done when: The re-run tries its `origin/dev` fetch again while another git process holds the ref, as the other two callers do. It exits 10 only when the tries are used up or the fetch fails for another reason, and then logs git's reason. The help for exit 10 does not claim that nothing landed.","source":".bkit/core/engine/commands/workflow/branches.ts:3338","status":"OPEN"}
 {"schema":3,"ts":1798670788774,"firstTs":1798670788774,"updates":1,"kind":"deferral","key":"849-keep-local-dev-challenge-low-bkit-core-engine-commands-workflow-local-dev-ts-306-4632e096","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["849-keep-local-dev"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A close is stopped in the middle of the dependency install, and every later sync says that local `dev` is level, so nobody is told that the install never finished","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/local-dev.ts:306: A close is stopped in the middle of the dependency install, and every later sync says that local `dev` is level, so nobody is told that the install never finished. Done when: After a sync whose install did not end, the next sync of that checkout runs the frozen install again, or its line says that the install did not finish and names the command. This stops once an install has succeeded. A checkout with no unfinished install still reports `equal` and installs nothing.","source":".bkit/core/engine/commands/workflow/local-dev.ts:306","status":"OPEN"}
+{"schema":3,"ts":1798672128346,"firstTs":1798672128346,"updates":1,"kind":"deferral","key":"849-ship-comment-failure-row-can-block-the-sync","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["849-keep-local-dev"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The row a failed ship comment adds to `.bkit/friction.jsonl` in the main checkout can keep local `dev` behind as `blocked: edited-files`","description":"When the tracker fails, the comment step of `workflows close --flush` appends a friction row in the main checkout before the local `dev` sync. When that checkout is on `dev` and the incoming commits change `.bkit/friction.jsonl`, git refuses the fast-forward. The close still exits 0 and removes the worktree. A trial with the tracker answering 502 gave the same refusal with the build at 58c142e38. Done when: a ship close with a failing tracker fast-forwards local `dev`, the comment still goes out before the sync, and no ledger row is lost.","source":".bkit/core/engine/commands/workflow/tracker.ts","status":"OPEN"}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 2221a7b43..c1fc792cf 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -200,3 +200,4 @@
 {"schema":3,"ts":1798665085757,"firstTs":1798664206390,"updates":2,"kind":"knowledge","key":"line-set-comparison-misses-reorder-and-repeat","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["849-keep-local-dev",".bkit/core/engine/commands/workflow/branches.ts"],"category":"correctness","status":"SUPERSEDED","summary":"Comparing a file's lines as sets to prove a branch landed misses a commit that only reorders or repeats lines","description":"Superseded: `devHoldsBranch`, the comparison this row describes, was removed. A `branches land` re-run counts an earlier landing only when the branch is gone."}
 {"schema":3,"ts":1798665804292,"firstTs":1798661188522,"updates":3,"kind":"knowledge","key":"noton-dev-empty-is-not-proof-a-branch-has-nothing-to-land","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":[".bkit/core/engine/commands/workflow/branches.ts",".bkit/core/engine/commands/workflow/worktrees.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"An empty `notOnDev` result does not prove that a branch has nothing left to land","symptom":"A branch with a new hand-written `docs/roadmap.md` line, or with a removed ledger row, compares as landed","rootCause":"`unlandedFiles` skips docs/roadmap.md, and it passes a `.jsonl` file that only lost rows because it looks for added lines only","fix":"Do not treat a kept branch as landed because `notOnDev` is empty. Count an earlier landing only when the branch is gone (`branchGone` and `landedCommit` in branches.ts), and land a kept branch again"}
 {"schema":3,"ts":1798665831775,"firstTs":1798661188522,"updates":4,"kind":"knowledge","key":"noton-dev-empty-is-not-proof-a-branch-has-nothing-to-land","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":[".bkit/core/engine/commands/workflow/branches.ts",".bkit/core/engine/commands/workflow/worktrees.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"An empty `notOnDev` result does not prove that a branch has nothing left to land","description":"A branch with a new hand-written `docs/roadmap.md` line, or with a removed ledger row, compares as landed","rootCause":"`unlandedFiles` skips docs/roadmap.md, and it passes a `.jsonl` file that only lost rows because it looks for added lines only","remediation":"Do not treat a kept branch as landed because `notOnDev` is empty. Count an earlier landing only when the branch is gone (`branchGone` and `landedCommit` in branches.ts), and land a kept branch again"}
+{"schema":3,"ts":1798671900206,"firstTs":1798671900206,"updates":1,"kind":"knowledge","key":"writes-into-a-worktree-before-its-removal-keep-the-worktree","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/engine/commands/workflow/worktrees.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"A write into a run's worktree before `removeWorktree` keeps the worktree as uncommitted work","description":"A command step that runs from the feature worktree and before its removal can write there: a comment body under `tmp/`, or a friction row when the tracker is unavailable","rootCause":"`commentFileOf` and `commentDiagnostic` write under the Git top level of the cwd they are given, and `dirtyWork` counts those files","remediation":"Give such a step the main checkout (`repoRoot(ctx.cwd)`) as its cwd, or run it after the removal from a path that outlives the worktree"}
