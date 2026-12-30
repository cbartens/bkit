diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index d7e352d99..202ebcdb6 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -150,7 +150,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Design / plan close never waits for CI:** it creates no PR on the local path, and on the PR path the merge subject carries `bkit [skip ci]` so no run is dispatched. A PR-create-then-wait-then-merge shape (build / debug + ship) is for code, not docs-only closes.
 - **`--delete-branch` is not used by the design / plan PR close:** `gh` also deletes the local branch. That fails when the branch is checked out in a worktree (`git branch -D` refuses), so `gh` returns non-zero after a successful merge. In adopt mode it checks out the base first, which strands a cloud session on `dev`. Head-branch cleanup relies on the repo's auto-delete-head-branches setting.
 - **Adopt mode does no `git worktree add`:** `RUNTIME_WORKTREES` takes the same conservative default as `RUNTIME_DEVPUSHES` (`false` for `CLOUD_CLAUDE` / `UNKNOWN`): a push to `dev` cannot be tested without making it, and a wrong guess strands a session. The claude.ai GitHub proxy does not limit which branches a push can update; it rejects only branch deletions and non-branch pushes such as tags (https://code.claude.com/docs/en/cloud-environments § GitHub proxy). `RUNTIME_WORKTREES=false` works in place on whatever branch the session is already on, with `WORKTREE_PATH=$REPO_ROOT`, and refuses outright if that branch is `dev`. `/bkit-debug` is the exception: it adopts in place in every runtime once there is no `feat/{FID}` to take, `dev` included, because a fix has to land on the branch that went red.
-- **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved). Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
+- **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved; the install is stopped after 5 minutes). The close posts its comment before this sync starts. Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
 - **Close-transport audit rows:** `runtime-resolved` (capability table), `transport-fallback` (one gh → MCP transition), `close-transport` (which shape landed which SHA, plus the body-scan result). All three are additive and none is folded. `bkit runtime row` and `bkit prs transport-row` write them, and `bkit runtime assert` and `bkit prs cross-check` read them back.
 - **`FID` slug assertions (`bkit-auto` Step 1, `bkit runs context`):** `bkit fids` holds the regexes (`runs context` checks a CI_DEV slug against the `any` allowlist and recovers a PR's FID with the same marker parsing as `bkit fids parse`, and a strict branch parsing); they are allowlists (canonical `^[0-9]+-[a-z0-9-]+$` for GitHub issue-prefixed slugs, `^[a-z]+-[0-9]+-[a-z0-9-]+$` for Linear-prefixed slugs, `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` for Jira-prefixed slugs, safe `^[a-z0-9][a-z0-9-]*$` for the no-tracker + branch-derive fallback, tracker-agnostic `^([0-9]+|[a-z][a-z0-9]*-[0-9]+)-[a-z0-9-]+$` for the CI_DEV slug arg, `--tracker=any`). They reject path traversal and shell metacharacters in the untrusted PR-body marker before `{FID}` reaches any filesystem path or downstream dispatch. `bkit fids parse` tries the marker first and falls back to the `feat/{FID}` branch only when the marker is missing or malformed, and the fallback resolves `{ISSUE_ID}` too — from the `{FID}` slug (github: leading numeric segment; linear / jira: first two dash-segments, uppercased), each behind its own allowlist — but keeps it only when `.bkit/issues.jsonl` holds a feature row keyed by that FID shape; otherwise it returns `issueId: null` and the run is issue-less with the suffix verbatim as `{FID}`. A branch suffix that is not a lowercase slug exits 3. `bkit runs context` (the `bkit-auto` dispatch) keeps the strict branch parsing, with no feature-row lookup: an FID that embeds an issue id gives that id, an issue-less slug gives none, and any other shape is rejected. Under the no-tracker variant `{ISSUE_ID}` stays empty by design and the comment is skipped. The branch-derive accepts `feat/**` only — the cloud router's `workflow_run` surface is `feat/**` plus `dev`, and no bkit phase mints any other branch prefix.
 - **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit fids resolve` on it, under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index 1e18a1217..d7a689667 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -1,4 +1,4 @@
-import { spawnSync } from "node:child_process";
+import { spawn, spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -30,8 +30,26 @@ import {
 import { COMMANDS } from "../registry";
 import { NO_MARKERS_REASON } from "./plan-blocks";
 
+// Set by one test: a commit then waits this many seconds for a foreign `index.lock`.
+const fault = vi.hoisted(() => ({ indexLockWaitS: undefined as number | undefined }));
+
+vi.mock("../../shared/timeouts", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("../../shared/timeouts")>();
+  const real: Record<string, number> = actual.TIMEOUTS;
+  return {
+    ...actual,
+    TIMEOUTS: {
+      ...actual.TIMEOUTS,
+      get OWN_COMMIT_INDEX_LOCK_WAIT_S() {
+        return fault.indexLockWaitS ?? real.OWN_COMMIT_INDEX_LOCK_WAIT_S;
+      },
+    },
+  };
+});
+
 const dirs: string[] = [];
 afterEach(() => {
+  fault.indexLockWaitS = undefined;
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
 
@@ -761,6 +779,22 @@ describe("commitOwnSet", () => {
 
   const row = (id: string) => `${JSON.stringify({ id })}\n`;
 
+  it("a foreign index.lock stays in place and nothing is committed", () => {
+    const r = repo();
+    put(r, "a.txt", "a\n");
+    commitAll(r);
+    const before = head(r);
+    const lock = path.join(r, ".git/index.lock");
+    fs.writeFileSync(lock, "theirs");
+    fault.indexLockWaitS = 0.3;
+
+    const res = commitOwnSet(r, { plain: [], ledgers: [] }, "m", { allowEmpty: true });
+
+    expect(res).toEqual({ ok: false, error: expect.stringContaining("another git process holds") });
+    expect(fs.readFileSync(lock, "utf-8")).toBe("theirs");
+    expect(head(r)).toBe(before);
+  });
+
   /** A checked-out dev, and a branch `incoming` one commit ahead of it that adds z.txt. */
   function devWithIncoming() {
     const r = repo();
@@ -1115,6 +1149,83 @@ describe("commitOwnSet", () => {
     expect(git(r, "rev-parse", "MERGE_HEAD")).toBe(git(r, "rev-parse", "incoming"));
     expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
   });
+
+  /** Block this process, as `commitOwnSet` does, until `file` exists or 10 seconds pass. */
+  function blockUntil(file: string) {
+    const until = Date.now() + 10_000;
+    while (!fs.existsSync(file) && Date.now() < until)
+      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 20);
+  }
+
+  it("a slow fast-forward beside a rows commit lets both end well with a clean tree", async () => {
+    const r = devWithIncoming();
+    git(r, "switch", "-q", "incoming");
+    put(r, ".gitattributes", "z.txt filter=slow\n");
+    commitAll(r, "chore: slow checkout of z.txt");
+    git(r, "switch", "-q", "dev");
+    // No row is dirty before the run, so the tree can end clean; the set names the ledger
+    // as rows, which commits it through the temporary index.
+    add(r, ".bkit/issues.jsonl", row("run"));
+    const set = {
+      plain: [],
+      ledgers: [{ path: ".bkit/issues.jsonl", text: `${row("base")}${row("run")}` }],
+    };
+    // The filter says when it runs, inside the merge's lock, and outlasts a 5 s wait.
+    const running = path.join(tmp(), "smudge-running");
+    git(r, "config", "filter.slow.smudge", `: > "${running}"; sleep 6; cat`);
+
+    const merge = spawn("git", ["merge", "--ff-only", "-q", "incoming"], {
+      cwd: r,
+      stdio: "ignore",
+    });
+    const merged = new Promise<number | null>((resolve) => merge.on("close", resolve));
+    blockUntil(running);
+    expect(fs.existsSync(running), "the merge runs its filter").toBe(true);
+    expect(fs.existsSync(path.join(r, ".git/index.lock")), "the merge holds index.lock").toBe(true);
+
+    const made = commitOwnSet(r, set, "chore: rows");
+
+    expect(await merged).toBe(0);
+    expect(made).toEqual({ ok: true, sha: head(r) });
+    expect(git(r, "rev-parse", "HEAD~1")).toBe(git(r, "rev-parse", "incoming"));
+    expect(git(r, "show", "HEAD:.bkit/issues.jsonl")).toBe(rowsInHead(made));
+    expect(git(r, "status", "--porcelain")).toBe("");
+  }, 40_000);
+
+  it("a wrong commit is taken back to its own parent when dev moved without a reflog entry", () => {
+    const { r, set } = runRowOnDev();
+    const logged = head(r);
+    // Both moves write the ref file alone: the first before the run reads HEAD, the second after.
+    const unlogged = (sha: string) => `printf '%s\\n' ${sha} > .git/refs/heads/dev`;
+    const read = git(r, "commit-tree", "HEAD^{tree}", "-p", logged, "-m", "moved before the run");
+    put(r, ".git/refs/heads/dev", `${read}\n`);
+    const theirs = git(r, "commit-tree", "incoming^{tree}", "-p", read, "-m", "theirs");
+    // The reflog's answer for the run's commit is the last commit it knows, not the parent.
+    const reflog = ".git/logs/refs/heads/dev";
+    const rewritten = path.join(r, ".git/reflog-rewritten");
+    fs.writeFileSync(
+      path.join(r, ".git/hooks/post-commit"),
+      [
+        "#!/bin/sh",
+        `[ -e "${rewritten}" ] && exit 0`,
+        `{ sed '$d' ${reflog}; tail -n 1 ${reflog} | sed "s/^[0-9a-f]*/${logged}/"; } > ${reflog}.new`,
+        `mv ${reflog}.new ${reflog}`,
+        `: > "${rewritten}"`,
+        "",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+
+    const { made } = headMovesBeforeCommit(unlogged(theirs), () =>
+      commitOwnSet(r, set, "chore: rows"),
+    );
+
+    expect(fs.existsSync(rewritten), "the reflog was rewritten").toBe(true);
+    expect(git(r, "rev-list", "dev").split("\n"), "dev holds their commit").toContain(theirs);
+    expect(git(r, "rev-parse", "HEAD~1")).toBe(theirs);
+    expect(made).toEqual({ ok: true, sha: head(r) });
+    expect(git(r, "show", "HEAD:z.txt")).toBe("z");
+  });
 });
 
 describe("bkit ledgers commit — a run in place on dev that shares its checkout", () => {
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index 2a1894509..68a630471 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -18,6 +18,7 @@ import * as path from "node:path";
 import { readBkitVersion } from "../../install/version-file.js";
 import { DECISION_STEP, isDecisionStep, LAST_DECISION_STEP } from "../../shared/decision-order.js";
 import { readBkitConfig } from "../../shared/settings.js";
+import { TIMEOUTS } from "../../shared/timeouts.js";
 import {
   APPEND_LEDGERS,
   COMPOSITE_KEY_KINDS,
@@ -748,18 +749,41 @@ function restageLedger(top: string, rel: string): void {
   gitRaw(top, ["update-index", "--cacheinfo", `100644,${blob.stdout.trim()},${rel}`]);
 }
 
-/** How long, and how often, a commit waits for another git process to drop `index.lock`. */
-const INDEX_LOCK_WAIT_MS = 5_000;
+/** How often a commit looks whether another git process dropped `index.lock`. */
 const INDEX_LOCK_RETRY_MS = 100;
-const INDEX_LOCK_SIGNALS = ["SIGHUP", "SIGINT", "SIGTERM"] as const;
+const STOP_SIGNALS = ["SIGHUP", "SIGINT", "SIGTERM"] as const;
+
+/**
+ * Hold back a hangup, interrupt or terminate signal while work blocks the event
+ * loop, until the returned function has been called after that work. A signal that
+ * arrived runs `cleanup` first and then ends the process as it would have.
+ */
+export function holdStopSignals(cleanup?: () => void): () => void {
+  const unlisten = () => {
+    for (const sig of STOP_SIGNALS) process.removeListener(sig, onSignal);
+  };
+  const onSignal = (sig: NodeJS.Signals) => {
+    cleanup?.();
+    unlisten();
+    // With no other listener, the signal ends the process as it would have.
+    if (process.listenerCount(sig) === 0) process.kill(process.pid, sig);
+  };
+  for (const sig of STOP_SIGNALS) process.on(sig, onSignal);
+  // A signal that arrives while the work blocks is delivered on a later turn of the
+  // event loop, so the listeners stay until that turn has passed.
+  return () => {
+    setImmediate(() => setImmediate(unlisten));
+  };
+}
 
 type IndexLock = { ok: true; release: () => void } | { ok: false; error: string };
 
 /**
  * Create the checkout's own `index.lock`, so that no other git process (a merge,
  * a fast-forward, a commit) moves this checkout until `release`. A lock somebody
- * else holds is waited for a short time and never removed. A hangup, interrupt or
- * terminate signal removes this lock before it ends the process.
+ * else holds is waited for up to `OWN_COMMIT_INDEX_LOCK_WAIT_S` seconds and never
+ * removed. A hangup, interrupt or terminate signal removes this lock before it
+ * ends the process.
  */
 function lockIndex(top: string): IndexLock {
   const res = gitRaw(top, ["rev-parse", "--git-path", "index.lock"]);
@@ -770,23 +794,12 @@ function lockIndex(top: string): IndexLock {
     if (held) fs.rmSync(file, { force: true });
     held = false;
   };
-  const unlisten = () => {
-    for (const sig of INDEX_LOCK_SIGNALS) process.removeListener(sig, onSignal);
-  };
-  const onSignal = (sig: NodeJS.Signals) => {
-    drop();
-    unlisten();
-    // With no other listener, the signal ends the process as it would have.
-    if (process.listenerCount(sig) === 0) process.kill(process.pid, sig);
-  };
-  // A signal that arrives while git runs is delivered on a later turn of the
-  // event loop, so the listeners stay until that turn has passed.
+  const letSignalsPass = holdStopSignals(drop);
   const release = () => {
     drop();
-    setImmediate(() => setImmediate(unlisten));
+    letSignalsPass();
   };
-  for (const sig of INDEX_LOCK_SIGNALS) process.on(sig, onSignal);
-  const until = Date.now() + INDEX_LOCK_WAIT_MS;
+  const until = Date.now() + TIMEOUTS.OWN_COMMIT_INDEX_LOCK_WAIT_S * 1000;
   for (;;) {
     try {
       fs.closeSync(fs.openSync(file, "wx"));
@@ -905,7 +918,13 @@ function commitFromHead(
     const parents = parentsOf(top, sha);
     if (parents.join(" ") === (base ?? "")) return { made, sha };
     // git drops the old HEAD from a merge's parents when it is an ancestor of the merged commit.
-    const was = headBefore(top, sha) ?? parents[0] ?? null;
+    // A ref written without a reflog entry makes the reflog name an older commit, so
+    // its answer counts only when it is a parent or the commit that was read.
+    const logged = headBefore(top, sha);
+    const was =
+      logged !== null && (parents.includes(logged) || logged === base)
+        ? logged
+        : (parents[0] ?? null);
     const merged = parents.filter((p) => p !== was);
     const undo = gitRaw(
       top,
diff --git a/.bkit/core/engine/commands/workflow/local-dev.test.ts b/.bkit/core/engine/commands/workflow/local-dev.test.ts
index 7d0965d50..f99238e5b 100644
--- a/.bkit/core/engine/commands/workflow/local-dev.test.ts
+++ b/.bkit/core/engine/commands/workflow/local-dev.test.ts
@@ -1,9 +1,11 @@
 // local-dev.test.ts — `syncLocalDev` against real temporary repos: a bare `origin`, a main
 // checkout, and a second clone that advances `origin/dev`.
 
+import { spawn, spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import { createRequire } from "node:module";
 import * as path from "node:path";
+import { setTimeout as delay } from "node:timers/promises";
 import { pathToFileURL } from "node:url";
 
 import { afterEach, describe, expect, it, vi } from "vitest";
@@ -25,8 +27,26 @@ import {
   write,
 } from "../../../../../vitest.branches-fixture";
 
-// Set by one test: the sync's own fetch then throws, as an unexpected error would.
-const fault = vi.hoisted(() => ({ fetchThrows: false }));
+// Set by one test each: the sync's own fetch then throws, as an unexpected error would; the
+// install's time limit is then this many seconds.
+const fault = vi.hoisted(() => ({
+  fetchThrows: false,
+  installTimeoutS: undefined as number | undefined,
+}));
+
+vi.mock("../../shared/timeouts", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("../../shared/timeouts")>();
+  const real: Record<string, number> = actual.TIMEOUTS;
+  return {
+    ...actual,
+    TIMEOUTS: {
+      ...actual.TIMEOUTS,
+      get LOCAL_DEV_INSTALL_TIMEOUT_S() {
+        return fault.installTimeoutS ?? real.LOCAL_DEV_INSTALL_TIMEOUT_S;
+      },
+    },
+  };
+});
 
 vi.mock("../land", async (importOriginal) => {
   const actual = await importOriginal<typeof import("../land")>();
@@ -41,6 +61,7 @@ vi.mock("../land", async (importOriginal) => {
 
 afterEach(() => {
   fault.fetchThrows = false;
+  fault.installTimeoutS = undefined;
   vi.unstubAllEnvs();
 });
 
@@ -571,4 +592,218 @@ describe("syncLocalDev", { timeout: GIT_TIMEOUT }, () => {
     expect(read(clone, "src.txt")).toBe("my edit\n");
     expect(r.logs).toMatch(/local dev sync: git refused the fast-forward: [\s\S]*src\.txt/);
   });
+
+  it("an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted", async () => {
+    const { origin, clone } = withOrigin("local-deleted");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    fs.rmSync(path.join(clone, "src.txt"));
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(fs.existsSync(path.join(clone, "src.txt"))).toBe(false);
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("edited-files");
+    expect(r.logs).toContain("src.txt");
+    expect(devTip(clone)).toBe(before);
+
+    // A deletion the update does not touch is no obstacle, and stays.
+    const other = withOrigin("local-deleted-unrelated");
+    landOnDev(other.origin, { "src.txt": "landed\n" });
+    fs.rmSync(path.join(other.clone, "docs/testing.md"));
+
+    const moved = await sync(other.clone);
+
+    expect(moved.state).toBe("fast-forwarded");
+    expect(sha(other.clone)).toBe(devTip(other.origin));
+    expect(fs.existsSync(path.join(other.clone, "docs/testing.md"))).toBe(false);
+  });
+
+  it("a folder replaced by a link keeps the link when the update changes a file of that folder", async () => {
+    const { origin, clone } = withOrigin("local-linked-folder");
+    landOnDev(origin, { "lib/a.txt": "v1\n" });
+    expect((await sync(clone)).state).toBe("fast-forwarded");
+    // The linked folder lacks a.txt, so git takes the tracked file for deleted.
+    const elsewhere = tmp("local-linked-folder-target");
+    write(elsewhere, "other.txt", "mine\n");
+    const lib = path.join(clone, "lib");
+    fs.rmSync(lib, { recursive: true });
+    fs.symlinkSync(elsewhere, lib);
+    landOnDev(origin, { "lib/a.txt": "v2\n" });
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(fs.lstatSync(lib).isSymbolicLink()).toBe(true);
+    expect(fs.readdirSync(elsewhere)).toEqual(["other.txt"]);
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("edited-files");
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("an install that outlives its time limit reports installed false", async () => {
+    const { origin, clone } = withOrigin("local-install-slow");
+    write(clone, "package.json", "{}\n");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    fault.installTimeoutS = 1;
+    vi.stubEnv("PATH", withBin(stubBin({ [PACKAGE_RUNNER]: "exec sleep 5" })));
+
+    const r = await sync(clone);
+
+    expect(r.installed).toBe(false);
+    expect(r.state).toBe("fast-forwarded");
+    expect(r.line).toContain("the dependency install failed");
+    expect(r.line).toContain(`${PACKAGE_RUNNER} install --frozen-lockfile`);
+    expect(sha(clone)).toBe(devTip(origin));
+  });
+
+  it("an install that outlives its time limit ends with every process it started", async () => {
+    const { origin, clone } = withOrigin("local-install-tree");
+    write(clone, "package.json", "{}\n");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    fault.installTimeoutS = 1;
+    const beats = path.join(tmp("install-tree-record"), "beats");
+    // The writer is two processes below the runner and ends by itself after 8 s.
+    const beat = `i=0; while [ $i -lt 40 ]; do echo . >> "${beats}"; sleep 0.2; i=$((i+1)); done`;
+    vi.stubEnv("PATH", withBin(stubBin({ [PACKAGE_RUNNER]: `( ( ${beat} ) & wait ) &\nwait` })));
+
+    const r = await sync(clone);
+    const atReturn = fs.statSync(beats).size;
+    await delay(1000);
+
+    expect(r.installed).toBe(false);
+    expect(r.logs).toContain("did not finish in 1 s and was stopped");
+    expect(fs.statSync(beats).size).toBe(atReturn);
+  });
+
+  it("the time limit still ends the install when the process list cannot be read", async () => {
+    const { origin, clone } = withOrigin("local-install-no-ps");
+    write(clone, "package.json", "{}\n");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    fault.installTimeoutS = 1;
+    const done = path.join(tmp("install-no-ps-record"), "done");
+    const bin = stubBin({ [PACKAGE_RUNNER]: `sleep 3\necho . > "${done}"`, ps: "exit 1" });
+    vi.stubEnv("PATH", withBin(bin));
+
+    const r = await sync(clone);
+    await delay(3000);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(r.installed).toBe(false);
+    expect(r.logs).toContain("could not list every process of the install");
+    expect(fs.existsSync(done)).toBe(false);
+  });
+
+  it("a stop signal to the caller's process group ends the install", async () => {
+    const root = tmp("local-install-stopped");
+    write(root, "package.json", "{}\n");
+    const beats = path.join(root, "beats");
+    // The stub ends by itself after 20 s, so a failing run leaves nothing behind.
+    const beat = `i=0\nwhile [ $i -lt 100 ]; do echo . >> "${beats}"; sleep 0.2; i=$((i+1)); done`;
+    vi.stubEnv("PATH", withBin(stubBin({ [PACKAGE_RUNNER]: beat })));
+    const script = path.join(tmp("local-install-caller"), "install.mjs");
+    const moduleUrl = pathToFileURL(path.join(__dirname, "local-dev.ts")).href;
+    fs.writeFileSync(
+      script,
+      `import { install } from ${JSON.stringify(moduleUrl)};\n` +
+        `install(process.argv[2], () => {});\n`,
+    );
+    const loader = pathToFileURL(createRequire(import.meta.url).resolve("tsx")).href;
+    // Its own process group, as the group of a command the host or a user stops.
+    const caller = spawn(process.execPath, ["--import", loader, script, root], {
+      detached: true,
+      stdio: "ignore",
+    });
+    const exited = new Promise((resolve) => caller.on("exit", resolve));
+    await vi.waitFor(() => expect(fs.existsSync(beats)).toBe(true), { timeout: GIT_TIMEOUT / 2 });
+
+    process.kill(-caller.pid!, "SIGKILL");
+    await exited;
+    await delay(500);
+    const stopped = fs.statSync(beats).size;
+    await delay(1000);
+
+    expect(fs.statSync(beats).size).toBe(stopped);
+  });
+
+  it.each(["SIGHUP", "SIGINT", "SIGTERM"] as const)(
+    "%s to the caller's process group while the time limit ends the install leaves no process behind",
+    async (stop) => {
+      const root = tmp("local-install-limit-stopped");
+      write(root, "package.json", "{}\n");
+      const beats = path.join(root, "beats");
+      const listing = path.join(root, "listing");
+      // The runner and its child ignore the signal and end by themselves after 8 s.
+      const beat = `i=0; while [ $i -lt 40 ]; do echo . >> "${beats}"; sleep 0.2; i=$((i+1)); done`;
+      const bin = stubBin({
+        [PACKAGE_RUNNER]: `trap '' HUP INT TERM\n( ${beat} ) &\n${beat}`,
+        // The first list waits for the signal, which ends it; the next ones are real. As
+        // the `ps` of Linux does, it exits 1 on SIGHUP.
+        ps: `trap 'exit 1' HUP\n[ -e "${listing}" ] || { echo . > "${listing}"; sleep 4; }\nPATH="${process.env.PATH}"\nexec ps "$@"`,
+      });
+      vi.stubEnv("PATH", withBin(bin));
+      const script = path.join(tmp("local-install-limit-caller"), "install.mjs");
+      const moduleUrl = (file: string) => pathToFileURL(path.join(__dirname, file)).href;
+      fs.writeFileSync(
+        script,
+        `import { TIMEOUTS } from ${JSON.stringify(moduleUrl("../../shared/timeouts.ts"))};\n` +
+          `import { install } from ${JSON.stringify(moduleUrl("local-dev.ts"))};\n` +
+          `TIMEOUTS.LOCAL_DEV_INSTALL_TIMEOUT_S = 1;\n` +
+          `await install(process.argv[2], () => {});\n` +
+          `setTimeout(() => {}, 5000);\n`,
+      );
+      const loader = pathToFileURL(createRequire(import.meta.url).resolve("tsx")).href;
+      const caller = spawn(process.execPath, ["--import", loader, script, root], {
+        detached: true,
+        stdio: "ignore",
+      });
+      const endedBy = new Promise((resolve) => caller.on("exit", (_code, sig) => resolve(sig)));
+      await vi.waitFor(() => expect(fs.existsSync(listing)).toBe(true), {
+        timeout: GIT_TIMEOUT / 2,
+      });
+
+      process.kill(-caller.pid!, stop);
+      expect(await endedBy).toBe(stop);
+      const atExit = fs.statSync(beats).size;
+      // Wakes a process that was left paused, so that it writes again; fails when none is left.
+      spawnSync("sh", ["-c", `kill -s CONT -- -${caller.pid}`]);
+      await delay(1000);
+
+      expect(fs.statSync(beats).size).toBe(atExit);
+    },
+  );
+
+  it("the time limit ends no process whose parent was not paused before the list was read", async () => {
+    const { origin, clone } = withOrigin("local-install-foreign");
+    write(clone, "package.json", "{}\n");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    fault.installTimeoutS = 1;
+    const other = spawn("sleep", ["30"], { stdio: "ignore" });
+    const endedBy = new Promise((resolve) => other.on("exit", (_code, sig) => resolve(sig)));
+    const dir = tmp("install-foreign-record");
+    // Above every system's highest process number, so it answers as an ended process does.
+    const gone = 2 ** 30;
+    // The first list names `other` below a child that still runs, the later ones below a
+    // process that has ended.
+    const bin = stubBin({
+      [PACKAGE_RUNNER]: `sleep 5 &\necho "$! $$" > "${dir}/child"\nwait`,
+      ps:
+        `read child runner < "${dir}/child"\necho "$child $runner"\n` +
+        `if [ -e "${dir}/listed" ]; then echo "${gone} $runner"; echo "${other.pid} ${gone}"\n` +
+        `else echo . > "${dir}/listed"; echo "${other.pid} $child"; fi`,
+    });
+    vi.stubEnv("PATH", withBin(bin));
+
+    try {
+      const r = await sync(clone);
+
+      expect(r.installed).toBe(false);
+      expect(r.logs).not.toContain("could not list every process");
+      expect(fs.existsSync(path.join(dir, "listed"))).toBe(true);
+      other.kill("SIGTERM");
+      expect(await endedBy).toBe("SIGTERM");
+    } finally {
+      other.kill("SIGKILL");
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/local-dev.ts b/.bkit/core/engine/commands/workflow/local-dev.ts
index d0d1f2063..1c56b4681 100644
--- a/.bkit/core/engine/commands/workflow/local-dev.ts
+++ b/.bkit/core/engine/commands/workflow/local-dev.ts
@@ -3,7 +3,8 @@
 // forward only: local commits, the index, the working tree, the active branch and
 // other worktrees stay as they are.
 
-import { spawnSync } from "node:child_process";
+import { spawn, spawnSync } from "node:child_process";
+import { once } from "node:events";
 import * as fs from "node:fs";
 import * as path from "node:path";
 
@@ -11,6 +12,7 @@ import { DEV, git, runGit } from "../lib.js";
 import { devRefRace, fetchDev, landBackoffMs, sleep } from "../land.js";
 import { COULD_NOT_RUN_EXIT_CODES, installCommand } from "../../shared/package-manager.js";
 import { TIMEOUTS } from "../../shared/timeouts.js";
+import { holdStopSignals } from "./ledgers.js";
 import { branchTree } from "./worktrees.js";
 
 const UPSTREAM = `origin/${DEV}`;
@@ -81,17 +83,94 @@ async function fetched(root: string, log: (message: string) => void): Promise<bo
   }
 }
 
-/** Frozen install in the main checkout: false (logged) when it failed or could not run, null when there is nothing to install. */
-export function install(root: string, log: (message: string) => void): boolean | null {
+/**
+ * Kill the running child `pid` and every process below it. All are paused first: a
+ * paused process starts no child and stays the parent of those it has, so a list
+ * that names nobody new is complete. Without a process list only `pid` is killed.
+ * A stop signal takes effect after the kill, so that nothing stays paused.
+ */
+function killTree(pid: number, log: (message: string) => void): void {
+  const letSignalsPass = holdStopSignals();
+  const paused = new Set<number>();
+  const signal = (p: number, name: "SIGSTOP" | "SIGKILL"): boolean => {
+    try {
+      return process.kill(p, name);
+    } catch (err) {
+      if ((err as NodeJS.ErrnoException).code !== "ESRCH")
+        log(`warning: local ${DEV} sync could not end process ${p} of the install: ${String(err)}`);
+      return false;
+    }
+  };
+  const pause = (p: number) => {
+    if (signal(p, "SIGSTOP")) paused.add(p);
+  };
+  pause(pid);
+  let complete = false;
+  // The bound covers processes that start others faster than `ps` lists them.
+  for (let round = 0; round < 50 && !complete; round++) {
+    const ps = spawnSync("ps", ["-A", "-o", "pid=", "-o", "ppid="], {
+      encoding: "utf-8",
+      timeout: 5000,
+    });
+    if (ps.error !== undefined) break;
+    // A stop signal to the caller's process group makes `ps` fail too; list again.
+    if (ps.status !== 0) continue;
+    // Only a parent paused before `ps` started cannot have reaped its child since,
+    // which would free the child's number for another process.
+    const parents = new Set(paused);
+    for (const row of ps.stdout.split("\n")) {
+      const [child, parent] = row.trim().split(/\s+/).map(Number) as [number, number];
+      if (parents.has(parent) && !paused.has(child)) pause(child);
+    }
+    complete = paused.size === parents.size;
+  }
+  // Children first: a paused parent keeps the number of an ended child reserved.
+  for (const p of [...paused].reverse()) signal(p, "SIGKILL");
+  if (!complete)
+    log(
+      `warning: local ${DEV} sync could not list every process of the install; some may still run`,
+    );
+  letSignalsPass();
+}
+
+/**
+ * Frozen install in the main checkout: false (logged) when it failed, could not
+ * run or outlived its time limit; null when there is nothing to install. It stays
+ * in the caller's process group, so a stop signal to that group reaches it. The
+ * time limit ends the package runner and every process below it.
+ */
+export async function install(
+  root: string,
+  log: (message: string) => void,
+): Promise<boolean | null> {
   if (!fs.existsSync(path.join(root, "package.json"))) return null;
   const argv = installCommand({ frozen: true });
-  const res = spawnSync(argv[0]!, argv.slice(1), { cwd: root, stdio: "ignore" });
-  if (res.status === 0) return true;
-  const couldNotRun = res.error !== undefined || COULD_NOT_RUN_EXIT_CODES.has(res.status ?? -1);
+  const limit = TIMEOUTS.LOCAL_DEV_INSTALL_TIMEOUT_S;
+  let timer: NodeJS.Timeout | undefined;
+  let timedOut = false;
+  let ended: number | string | null;
+  try {
+    const child = spawn(argv[0]!, argv.slice(1), { cwd: root, stdio: "ignore" });
+    timer = setTimeout(() => {
+      timedOut = true;
+      if (child.pid !== undefined) killTree(child.pid, log);
+    }, limit * 1000);
+    const [code, signal] = (await once(child, "exit")) as [number | null, string | null];
+    ended = code ?? signal;
+  } catch (err) {
+    log(`${argv.join(" ")} could not run (${String(err)}) — dependencies not installed`);
+    return false;
+  } finally {
+    clearTimeout(timer);
+  }
+  if (ended === 0) return true;
+  const couldNotRun = typeof ended === "number" && COULD_NOT_RUN_EXIT_CODES.has(ended);
   log(
-    couldNotRun
-      ? `${argv.join(" ")} could not run — dependencies not installed`
-      : `${argv.join(" ")} exited ${String(res.status)} — dependency install failed`,
+    timedOut
+      ? `${argv.join(" ")} did not finish in ${limit} s and was stopped — dependency install failed`
+      : couldNotRun
+        ? `${argv.join(" ")} could not run — dependencies not installed`
+        : `${argv.join(" ")} exited ${ended} — dependency install failed`,
   );
   return false;
 }
@@ -173,14 +252,18 @@ function onDisk(file: string): boolean {
   }
 }
 
-/** The files the move changes that have a staged change in the main checkout. */
-function stagedInTheWay(root: string, from: string, target: string): string[] {
+/**
+ * The files the move changes that have a staged change, or an unstaged deletion,
+ * in the main checkout.
+ */
+function changesInTheWay(root: string, from: string, target: string) {
   const diff = (...args: string[]) =>
     (git(root, ["diff", "--name-only", "--no-renames", "-z", ...args]) ?? "")
       .split("\0")
       .filter((p) => p !== "");
   const changed = new Set(diff(from, target));
-  return diff("--cached").filter((p) => changed.has(p));
+  const inTheWay = (...args: string[]) => diff(...args).filter((p) => changed.has(p));
+  return { staged: inTheWay("--cached"), deleted: inTheWay("--diff-filter=D") };
 }
 
 /**
@@ -223,21 +306,27 @@ async function bringLevel(
   if (behind === 0) return report(o, "equal", seen);
 
   const onDev = git(root, ["symbolic-ref", "-q", "--short", "HEAD"]) === DEV;
-  // git fast-forwards over a staged change that equals the target, and so commits it away.
-  const staged = onDev ? stagedInTheWay(root, from, target) : [];
-  if (staged.length > 0) {
-    log(
-      `warning: local ${DEV} sync: a staged change to a file the update changes is kept: ${staged.join(", ")}`,
-    );
-    return report(o, "blocked", { ...seen, reason: "edited-files" });
+  // git fast-forwards over a staged change that equals the target, and so commits it
+  // away, and over an unstaged deletion, and so puts the file back.
+  const kept = onDev ? changesInTheWay(root, from, target) : { staged: [], deleted: [] };
+  for (const [what, files] of [
+    ["a staged change to", kept.staged],
+    ["an unstaged deletion of", kept.deleted],
+  ] as const) {
+    if (files.length > 0)
+      log(
+        `warning: local ${DEV} sync: ${what} a file the update changes is kept: ${files.join(", ")}`,
+      );
   }
+  if (kept.staged.length > 0 || kept.deleted.length > 0)
+    return report(o, "blocked", { ...seen, reason: "edited-files" });
   const moved = onDev
     ? // The flags make git refuse instead of stashing an edit or replacing an ignored file.
       runGit(root, ["merge", "--ff-only", "--no-autostash", "--no-overwrite-ignore", "-q", target])
     : runGit(root, ["fetch", "-q", ".", `${target}:${LOCAL_REF}`]);
   const to = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]) ?? from;
   if (moved.ok) {
-    const installed = onDev ? install(root, log) : null;
+    const installed = onDev ? await install(root, log) : null;
     return report(o, "fast-forwarded", { ...seen, to, installed });
   }
 
diff --git a/.bkit/core/engine/commands/workflow/workflows-close.test.ts b/.bkit/core/engine/commands/workflow/workflows-close.test.ts
index 54c41fb9f..521b6abc5 100644
--- a/.bkit/core/engine/commands/workflow/workflows-close.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows-close.test.ts
@@ -3564,6 +3564,41 @@ describe("bkit workflows close --flush (ship)", () => {
     expect(git(cwd, "rev-parse", "dev")).toBe(git(remote, "rev-parse", "dev"));
   });
 
+  it("the ship close posts its comment before the local dev install runs", async () => {
+    const { cwd, wt, close } = shipping(true);
+    const summary = path.join(cwd, ".git", "bkit-outbox", FID, "ship-summary.md");
+    fs.writeFileSync(summary, "# Ship Summary\n\nShipped.\n");
+    const tracked = { ...gatePackage, bkit: { tracker: { default: "github" } } };
+    write(cwd, "package.json", JSON.stringify(tracked));
+    const gateRunner = path.resolve(__dirname, "../../../../../tests/fixtures/gates/pnpm.cjs");
+    // One log for both tools: each comment write by gh, and the main checkout's install.
+    const gh = ghScript((bin) => [
+      `  "api "*) case "$*" in *"/comments --method POST"*) cat >/dev/null; echo comment >> "${bin}/order"; echo '{"id":1,"html_url":"https://github.com/o/r/issues/12"}' ;; *) echo '[]' ;; esac ;;`,
+    ]);
+    const order = path.join(gh.bin, "order");
+    fs.writeFileSync(
+      path.join(gh.bin, "pnpm"),
+      `#!/bin/sh\nif [ "$1" = install ] && [ "$(pwd -P)" = "${cwd}" ]; then echo install >> "${order}"; exit 0; fi\nexec "${gateRunner}" "$@"\n`,
+      { mode: 0o755 },
+    );
+
+    const r = await withGhOnPath(gh.bin, () =>
+      run(wt, [
+        ...close,
+        "--number=11",
+        "--title=Close Workflow",
+        "--post",
+        "--final-return",
+        `--summary-file=${summary}`,
+      ]),
+    );
+
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", installed: true });
+    expect(fs.readFileSync(order, "utf-8").trim().split("\n")).toEqual(["comment", "install"]);
+    expect(String(r.json.finalReturn)).toContain("Local dev: synced to origin/dev");
+  });
+
   it("starts the detached min disk clean-up after the close", async () => {
     const { cwd, wt, close } = shipping(true);
     write(cwd, "scripts/cleanup/bkit-disk-prune.mjs", "export default [];\n");
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 224d83774..8b99c7bb7 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -3201,7 +3201,9 @@ async function closePr(
  * landed on dev — a refused push publishes it through a `ship-close/{fid}` PR.
  * Once the close is on dev, the feature worktree and `branch` are removed; then
  * a close that landed (or opened its PR) releases the workflow lock. A close
- * that did not land keeps the lock for the Failure Path.
+ * that did not land keeps the lock for the Failure Path. `level`, on a close
+ * that released the lock, syncs local dev and starts the disk clean-up; the
+ * caller runs it after its comment is posted.
  */
 async function shipClose(
   ctx: RunContext,
@@ -3316,9 +3318,12 @@ async function shipClose(
     return { code: EXIT_FLUSH_FAILED, out: null };
   }
   // The close is on dev or in its PR and the lock is released: the sync only reports.
-  const localDev = await syncLocalDev(root, { runtimeDevPushes: true, ...landing }, ctx.log);
-  maybePruneDisk(root, ctx.log);
-  return { code: EXIT.OK, out: { ...out, landed, worktree, localDev }, localDev };
+  const level = async () => {
+    const localDev = await syncLocalDev(root, { runtimeDevPushes: true, ...landing }, ctx.log);
+    maybePruneDisk(root, ctx.log);
+    return localDev;
+  };
+  return { code: EXIT.OK, out: { ...out, landed, worktree }, level };
 }
 
 // ---------------------------------------------------------------------------
@@ -4471,13 +4476,24 @@ export const workflowsCommand: CommandSpec = {
           const r = await shipClose(ctx, { ...input, branch: str(f.branch) }, str(f.token));
           if (r.out) {
             const out = r.out as Record<string, unknown>;
-            const posted =
-              typeof out.comment === "string"
-                ? await postClose(ctx, input.fid, out)
-                : { ...out, commentFile: null };
-            const localDev = "localDev" in r ? (r.localDev ?? null) : null;
+            // The comment goes out first: the sync's install can take minutes.
+            let posted: Record<string, unknown>;
+            let localDev: LocalDevSync | null = null;
+            try {
+              posted =
+                typeof out.comment === "string"
+                  ? await postClose(ctx, input.fid, out)
+                  : { ...out, commentFile: null };
+            } finally {
+              localDev = (await r.level?.()) ?? null;
+            }
             const final = finalReturnText(ctx, input.workflow, finalParts, localDev);
-            ctx.emit({ ...posted, ...final, ...sessionRemoval(ctx) });
+            ctx.emit({
+              ...posted,
+              ...(localDev && { localDev }),
+              ...final,
+              ...sessionRemoval(ctx),
+            });
           }
           return r.code;
         }
diff --git a/.bkit/core/engine/shared/timeouts.ts b/.bkit/core/engine/shared/timeouts.ts
index cc9ae255e..ce3422b04 100644
--- a/.bkit/core/engine/shared/timeouts.ts
+++ b/.bkit/core/engine/shared/timeouts.ts
@@ -20,6 +20,10 @@ export const TIMEOUTS = {
   LAND_BACKOFF_CAP_S: 30,
   /** Tries at the `origin/dev` fetch of a local `dev` sync while another git process holds the ref. */
   LOCAL_DEV_FETCH_ATTEMPTS: 3,
+  /** Seconds the frozen install of a local `dev` sync may take; a cold install fits, under one agent shell call. */
+  LOCAL_DEV_INSTALL_TIMEOUT_S: 300,
+  /** Seconds a run's own commit waits for another git process to drop `index.lock`. */
+  OWN_COMMIT_INDEX_LOCK_WAIT_S: 30,
   /** Seconds a registry answer for the newest published bkit is reused before asking again. */
   BKIT_LATEST_CACHE_S: 86400,
   /** Seconds a failed registry lookup is remembered, so an offline run does not wait on every call. */
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 02130601b..8d5e70d94 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -47,3 +47,11 @@
 {"schema":3,"ts":1798636613545,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":43,"lastConfirmed":1798636613545}
 {"schema":3,"ts":1798637142630,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":44,"lastConfirmed":1798637142630}
 {"schema":3,"ts":1798637984769,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":45,"lastConfirmed":1798637984769}
+{"schema":3,"ts":1798638471898,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":46,"lastConfirmed":1798638471898}
+{"schema":3,"ts":1798640496644,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":47,"lastConfirmed":1798640496644}
+{"schema":3,"ts":1798641110538,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":48,"lastConfirmed":1798641110538}
+{"schema":3,"ts":1798643693294,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":49,"lastConfirmed":1798643693294}
+{"schema":3,"ts":1798644051352,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":50,"lastConfirmed":1798644051352}
+{"schema":3,"ts":1798645928971,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":51,"lastConfirmed":1798645928971}
+{"schema":3,"ts":1798646585885,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":52,"lastConfirmed":1798646585885}
+{"schema":3,"ts":1798649026632,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":53,"lastConfirmed":1798649026632}
diff --git a/.bkit/version b/.bkit/version
index 03086e62b..187cead23 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "f2c5e5fb6392e9edc1f871cc971c5571ebd38ffecd7ab34beb2c01c261dcb645",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "9c04a9963b8c33d936155566abf7c066553ab9343d3e7aa77451fb0ee9b95ef7",
+    ".bkit/workflows.md": "4f75a5afae2d15c816d0c5348855f8bee669a8fba0fa2ca29d19b1f317d7b11b",
     ".bkit/README.md": "d836e242993cff5d5dbb26066a0d6be5f14bcfa9df704520e98ec4d4c786c8b2",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 07890497d..ab97dbbe2 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -150,7 +150,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Design / plan close never waits for CI:** it creates no PR on the local path, and on the PR path the merge subject carries `bkit [skip ci]` so no run is dispatched. A PR-create-then-wait-then-merge shape (build / debug + ship) is for code, not docs-only closes.
 - **`--delete-branch` is not used by the design / plan PR close:** `gh` also deletes the local branch. That fails when the branch is checked out in a worktree (`git branch -D` refuses), so `gh` returns non-zero after a successful merge. In adopt mode it checks out the base first, which strands a cloud session on `dev`. Head-branch cleanup relies on the repo's auto-delete-head-branches setting.
 - **Adopt mode does no `git worktree add`:** `RUNTIME_WORKTREES` takes the same conservative default as `RUNTIME_DEVPUSHES` (`false` for `CLOUD_CLAUDE` / `UNKNOWN`): a push to `dev` cannot be tested without making it, and a wrong guess strands a session. The claude.ai GitHub proxy does not limit which branches a push can update; it rejects only branch deletions and non-branch pushes such as tags (https://code.claude.com/docs/en/cloud-environments § GitHub proxy). `RUNTIME_WORKTREES=false` works in place on whatever branch the session is already on, with `WORKTREE_PATH=$REPO_ROOT`, and refuses outright if that branch is `dev`. `/bkit-debug` is the exception: it adopts in place in every runtime once there is no `feat/{FID}` to take, `dev` included, because a fix has to land on the branch that went red.
-- **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved). Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
+- **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved; the install is stopped after 5 minutes). The close posts its comment before this sync starts. Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
 - **Close-transport audit rows:** `runtime-resolved` (capability table), `transport-fallback` (one gh → MCP transition), `close-transport` (which shape landed which SHA, plus the body-scan result). All three are additive and none is folded. `bkit runtime row` and `bkit prs transport-row` write them, and `bkit runtime assert` and `bkit prs cross-check` read them back.
 - **`FID` slug assertions (`bkit-auto` Step 1, `bkit runs context`):** `bkit fids` holds the regexes (`runs context` checks a CI_DEV slug against the `any` allowlist and recovers a PR's FID with the same marker parsing as `bkit fids parse`, and a strict branch parsing); they are allowlists (canonical `^[0-9]+-[a-z0-9-]+$` for GitHub issue-prefixed slugs, `^[a-z]+-[0-9]+-[a-z0-9-]+$` for Linear-prefixed slugs, `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` for Jira-prefixed slugs, safe `^[a-z0-9][a-z0-9-]*$` for the no-tracker + branch-derive fallback, tracker-agnostic `^([0-9]+|[a-z][a-z0-9]*-[0-9]+)-[a-z0-9-]+$` for the CI_DEV slug arg, `--tracker=any`). They reject path traversal and shell metacharacters in the untrusted PR-body marker before `{FID}` reaches any filesystem path or downstream dispatch. `bkit fids parse` tries the marker first and falls back to the `feat/{FID}` branch only when the marker is missing or malformed, and the fallback resolves `{ISSUE_ID}` too — from the `{FID}` slug (github: leading numeric segment; linear / jira: first two dash-segments, uppercased), each behind its own allowlist — but keeps it only when `.bkit/issues.jsonl` holds a feature row keyed by that FID shape; otherwise it returns `issueId: null` and the run is issue-less with the suffix verbatim as `{FID}`. A branch suffix that is not a lowercase slug exits 3. `bkit runs context` (the `bkit-auto` dispatch) keeps the strict branch parsing, with no feature-row lookup: an FID that embeds an issue id gives that id, an issue-less slug gives none, and any other shape is rejected. Under the no-tracker variant `{ISSUE_ID}` stays empty by design and the comment is skipped. The branch-derive accepts `feat/**` only — the cloud router's `workflow_run` surface is `feat/**` plus `dev`, and no bkit phase mints any other branch prefix.
 - **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit fids resolve` on it, under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index 8e008072e..3dd12293f 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -16,6 +16,7 @@ import * as path from "node:path";
 import { readBkitVersion } from "../../install/version-file.js";
 import { DECISION_STEP, isDecisionStep, LAST_DECISION_STEP } from "../../shared/decision-order.js";
 import { readBkitConfig } from "../../shared/settings.js";
+import { TIMEOUTS } from "../../shared/timeouts.js";
 import { APPEND_LEDGERS, COMPOSITE_KEY_KINDS, SCHEMA, UNJUSTIFIED_REASON, gitEnv, normalize, parse, queryLedger, resolvedRowKey, mintTs, resolveRepoSlug, decidedByWriter, defaultStatus, validate, withLineage, writerProblem, } from "../../ledgers/telemetry.js";
 import { COMPACT_LEDGERS, compactLedgers } from "../../ledgers/compact.js";
 import { CORRECTION_REJECTED_ROW, CORRECTION_SUCCEEDED_ROW, DECISION_LEDGER_APPEND_ROW, actionHash, appendHeld, appendLine, correctionScope, ledgerEffect, ledgerIntent, ledgerOperation, ledgerOperationsFile, pendingLedgerIntentsFor, recordLedgerIntent, recordLedgerOperation, statusTimestamp, withTargetLock, writePrepared, } from "../../ledgers/status.js";
@@ -564,15 +565,40 @@ function restageLedger(top, rel) {
         return;
     gitRaw(top, ["update-index", "--cacheinfo", `100644,${blob.stdout.trim()},${rel}`]);
 }
-/** How long, and how often, a commit waits for another git process to drop `index.lock`. */
-const INDEX_LOCK_WAIT_MS = 5_000;
+/** How often a commit looks whether another git process dropped `index.lock`. */
 const INDEX_LOCK_RETRY_MS = 100;
-const INDEX_LOCK_SIGNALS = ["SIGHUP", "SIGINT", "SIGTERM"];
+const STOP_SIGNALS = ["SIGHUP", "SIGINT", "SIGTERM"];
+/**
+ * Hold back a hangup, interrupt or terminate signal while work blocks the event
+ * loop, until the returned function has been called after that work. A signal that
+ * arrived runs `cleanup` first and then ends the process as it would have.
+ */
+export function holdStopSignals(cleanup) {
+    const unlisten = () => {
+        for (const sig of STOP_SIGNALS)
+            process.removeListener(sig, onSignal);
+    };
+    const onSignal = (sig) => {
+        cleanup?.();
+        unlisten();
+        // With no other listener, the signal ends the process as it would have.
+        if (process.listenerCount(sig) === 0)
+            process.kill(process.pid, sig);
+    };
+    for (const sig of STOP_SIGNALS)
+        process.on(sig, onSignal);
+    // A signal that arrives while the work blocks is delivered on a later turn of the
+    // event loop, so the listeners stay until that turn has passed.
+    return () => {
+        setImmediate(() => setImmediate(unlisten));
+    };
+}
 /**
  * Create the checkout's own `index.lock`, so that no other git process (a merge,
  * a fast-forward, a commit) moves this checkout until `release`. A lock somebody
- * else holds is waited for a short time and never removed. A hangup, interrupt or
- * terminate signal removes this lock before it ends the process.
+ * else holds is waited for up to `OWN_COMMIT_INDEX_LOCK_WAIT_S` seconds and never
+ * removed. A hangup, interrupt or terminate signal removes this lock before it
+ * ends the process.
  */
 function lockIndex(top) {
     const res = gitRaw(top, ["rev-parse", "--git-path", "index.lock"]);
@@ -585,26 +611,12 @@ function lockIndex(top) {
             fs.rmSync(file, { force: true });
         held = false;
     };
-    const unlisten = () => {
-        for (const sig of INDEX_LOCK_SIGNALS)
-            process.removeListener(sig, onSignal);
-    };
-    const onSignal = (sig) => {
-        drop();
-        unlisten();
-        // With no other listener, the signal ends the process as it would have.
-        if (process.listenerCount(sig) === 0)
-            process.kill(process.pid, sig);
-    };
-    // A signal that arrives while git runs is delivered on a later turn of the
-    // event loop, so the listeners stay until that turn has passed.
+    const letSignalsPass = holdStopSignals(drop);
     const release = () => {
         drop();
-        setImmediate(() => setImmediate(unlisten));
+        letSignalsPass();
     };
-    for (const sig of INDEX_LOCK_SIGNALS)
-        process.on(sig, onSignal);
-    const until = Date.now() + INDEX_LOCK_WAIT_MS;
+    const until = Date.now() + TIMEOUTS.OWN_COMMIT_INDEX_LOCK_WAIT_S * 1000;
     for (;;) {
         try {
             fs.closeSync(fs.openSync(file, "wx"));
@@ -708,7 +720,12 @@ function commitFromHead(top, set, list, env, tail, o) {
         if (parents.join(" ") === (base ?? ""))
             return { made, sha };
         // git drops the old HEAD from a merge's parents when it is an ancestor of the merged commit.
-        const was = headBefore(top, sha) ?? parents[0] ?? null;
+        // A ref written without a reflog entry makes the reflog name an older commit, so
+        // its answer counts only when it is a parent or the commit that was read.
+        const logged = headBefore(top, sha);
+        const was = logged !== null && (parents.includes(logged) || logged === base)
+            ? logged
+            : (parents[0] ?? null);
         const merged = parents.filter((p) => p !== was);
         const undo = gitRaw(top, was === null
             ? ["update-ref", "-d", "HEAD", sha]
diff --git a/dist/commands/workflow/local-dev.js b/dist/commands/workflow/local-dev.js
index baf02d239..3d0b2980b 100644
--- a/dist/commands/workflow/local-dev.js
+++ b/dist/commands/workflow/local-dev.js
@@ -2,13 +2,15 @@
 // fast-forward can do it safely, and say in one line what happened. It moves `dev`
 // forward only: local commits, the index, the working tree, the active branch and
 // other worktrees stay as they are.
-import { spawnSync } from "node:child_process";
+import { spawn, spawnSync } from "node:child_process";
+import { once } from "node:events";
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { DEV, git, runGit } from "../lib.js";
 import { devRefRace, fetchDev, landBackoffMs, sleep } from "../land.js";
 import { COULD_NOT_RUN_EXIT_CODES, installCommand } from "../../shared/package-manager.js";
 import { TIMEOUTS } from "../../shared/timeouts.js";
+import { holdStopSignals } from "./ledgers.js";
 import { branchTree } from "./worktrees.js";
 const UPSTREAM = `origin/${DEV}`;
 const LOCAL_REF = `refs/heads/${DEV}`;
@@ -26,18 +28,98 @@ async function fetched(root, log) {
         await sleep(landBackoffMs(attempt));
     }
 }
-/** Frozen install in the main checkout: false (logged) when it failed or could not run, null when there is nothing to install. */
-export function install(root, log) {
+/**
+ * Kill the running child `pid` and every process below it. All are paused first: a
+ * paused process starts no child and stays the parent of those it has, so a list
+ * that names nobody new is complete. Without a process list only `pid` is killed.
+ * A stop signal takes effect after the kill, so that nothing stays paused.
+ */
+function killTree(pid, log) {
+    const letSignalsPass = holdStopSignals();
+    const paused = new Set();
+    const signal = (p, name) => {
+        try {
+            return process.kill(p, name);
+        }
+        catch (err) {
+            if (err.code !== "ESRCH")
+                log(`warning: local ${DEV} sync could not end process ${p} of the install: ${String(err)}`);
+            return false;
+        }
+    };
+    const pause = (p) => {
+        if (signal(p, "SIGSTOP"))
+            paused.add(p);
+    };
+    pause(pid);
+    let complete = false;
+    // The bound covers processes that start others faster than `ps` lists them.
+    for (let round = 0; round < 50 && !complete; round++) {
+        const ps = spawnSync("ps", ["-A", "-o", "pid=", "-o", "ppid="], {
+            encoding: "utf-8",
+            timeout: 5000,
+        });
+        if (ps.error !== undefined)
+            break;
+        // A stop signal to the caller's process group makes `ps` fail too; list again.
+        if (ps.status !== 0)
+            continue;
+        // Only a parent paused before `ps` started cannot have reaped its child since,
+        // which would free the child's number for another process.
+        const parents = new Set(paused);
+        for (const row of ps.stdout.split("\n")) {
+            const [child, parent] = row.trim().split(/\s+/).map(Number);
+            if (parents.has(parent) && !paused.has(child))
+                pause(child);
+        }
+        complete = paused.size === parents.size;
+    }
+    // Children first: a paused parent keeps the number of an ended child reserved.
+    for (const p of [...paused].reverse())
+        signal(p, "SIGKILL");
+    if (!complete)
+        log(`warning: local ${DEV} sync could not list every process of the install; some may still run`);
+    letSignalsPass();
+}
+/**
+ * Frozen install in the main checkout: false (logged) when it failed, could not
+ * run or outlived its time limit; null when there is nothing to install. It stays
+ * in the caller's process group, so a stop signal to that group reaches it. The
+ * time limit ends the package runner and every process below it.
+ */
+export async function install(root, log) {
     if (!fs.existsSync(path.join(root, "package.json")))
         return null;
     const argv = installCommand({ frozen: true });
-    const res = spawnSync(argv[0], argv.slice(1), { cwd: root, stdio: "ignore" });
-    if (res.status === 0)
+    const limit = TIMEOUTS.LOCAL_DEV_INSTALL_TIMEOUT_S;
+    let timer;
+    let timedOut = false;
+    let ended;
+    try {
+        const child = spawn(argv[0], argv.slice(1), { cwd: root, stdio: "ignore" });
+        timer = setTimeout(() => {
+            timedOut = true;
+            if (child.pid !== undefined)
+                killTree(child.pid, log);
+        }, limit * 1000);
+        const [code, signal] = (await once(child, "exit"));
+        ended = code ?? signal;
+    }
+    catch (err) {
+        log(`${argv.join(" ")} could not run (${String(err)}) — dependencies not installed`);
+        return false;
+    }
+    finally {
+        clearTimeout(timer);
+    }
+    if (ended === 0)
         return true;
-    const couldNotRun = res.error !== undefined || COULD_NOT_RUN_EXIT_CODES.has(res.status ?? -1);
-    log(couldNotRun
-        ? `${argv.join(" ")} could not run — dependencies not installed`
-        : `${argv.join(" ")} exited ${String(res.status)} — dependency install failed`);
+    const couldNotRun = typeof ended === "number" && COULD_NOT_RUN_EXIT_CODES.has(ended);
+    log(timedOut
+        ? `${argv.join(" ")} did not finish in ${limit} s and was stopped — dependency install failed`
+        : couldNotRun
+            ? `${argv.join(" ")} could not run — dependencies not installed`
+            : `${argv.join(" ")} exited ${ended} — dependency install failed`);
     return false;
 }
 const short = (sha) => sha?.slice(0, 7) ?? "";
@@ -109,13 +191,17 @@ function onDisk(file) {
         throw err;
     }
 }
-/** The files the move changes that have a staged change in the main checkout. */
-function stagedInTheWay(root, from, target) {
+/**
+ * The files the move changes that have a staged change, or an unstaged deletion,
+ * in the main checkout.
+ */
+function changesInTheWay(root, from, target) {
     const diff = (...args) => (git(root, ["diff", "--name-only", "--no-renames", "-z", ...args]) ?? "")
         .split("\0")
         .filter((p) => p !== "");
     const changed = new Set(diff(from, target));
-    return diff("--cached").filter((p) => changed.has(p));
+    const inTheWay = (...args) => diff(...args).filter((p) => changed.has(p));
+    return { staged: inTheWay("--cached"), deleted: inTheWay("--diff-filter=D") };
 }
 /**
  * True when the main checkout has an uncommitted edit to a file the move changes,
@@ -151,19 +237,25 @@ async function bringLevel(root, from, o, log) {
     if (behind === 0)
         return report(o, "equal", seen);
     const onDev = git(root, ["symbolic-ref", "-q", "--short", "HEAD"]) === DEV;
-    // git fast-forwards over a staged change that equals the target, and so commits it away.
-    const staged = onDev ? stagedInTheWay(root, from, target) : [];
-    if (staged.length > 0) {
-        log(`warning: local ${DEV} sync: a staged change to a file the update changes is kept: ${staged.join(", ")}`);
-        return report(o, "blocked", { ...seen, reason: "edited-files" });
+    // git fast-forwards over a staged change that equals the target, and so commits it
+    // away, and over an unstaged deletion, and so puts the file back.
+    const kept = onDev ? changesInTheWay(root, from, target) : { staged: [], deleted: [] };
+    for (const [what, files] of [
+        ["a staged change to", kept.staged],
+        ["an unstaged deletion of", kept.deleted],
+    ]) {
+        if (files.length > 0)
+            log(`warning: local ${DEV} sync: ${what} a file the update changes is kept: ${files.join(", ")}`);
     }
+    if (kept.staged.length > 0 || kept.deleted.length > 0)
+        return report(o, "blocked", { ...seen, reason: "edited-files" });
     const moved = onDev
         ? // The flags make git refuse instead of stashing an edit or replacing an ignored file.
             runGit(root, ["merge", "--ff-only", "--no-autostash", "--no-overwrite-ignore", "-q", target])
         : runGit(root, ["fetch", "-q", ".", `${target}:${LOCAL_REF}`]);
     const to = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]) ?? from;
     if (moved.ok) {
-        const installed = onDev ? install(root, log) : null;
+        const installed = onDev ? await install(root, log) : null;
         return report(o, "fast-forwarded", { ...seen, to, installed });
     }
     // A parallel sync may have moved `dev` to or past the target in the meantime.
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 96bce1b73..d4e9c422e 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -2598,7 +2598,9 @@ async function closePr(ctx, dir, o) {
  * landed on dev — a refused push publishes it through a `ship-close/{fid}` PR.
  * Once the close is on dev, the feature worktree and `branch` are removed; then
  * a close that landed (or opened its PR) releases the workflow lock. A close
- * that did not land keeps the lock for the Failure Path.
+ * that did not land keeps the lock for the Failure Path. `level`, on a close
+ * that released the lock, syncs local dev and starts the disk clean-up; the
+ * caller runs it after its comment is posted.
  */
 async function shipClose(ctx, o, token) {
     const root = repoRoot(ctx.cwd);
@@ -2706,9 +2708,12 @@ async function shipClose(ctx, o, token) {
         return { code: EXIT_FLUSH_FAILED, out: null };
     }
     // The close is on dev or in its PR and the lock is released: the sync only reports.
-    const localDev = await syncLocalDev(root, { runtimeDevPushes: true, ...landing }, ctx.log);
-    maybePruneDisk(root, ctx.log);
-    return { code: EXIT.OK, out: { ...out, landed, worktree, localDev }, localDev };
+    const level = async () => {
+        const localDev = await syncLocalDev(root, { runtimeDevPushes: true, ...landing }, ctx.log);
+        maybePruneDisk(root, ctx.log);
+        return localDev;
+    };
+    return { code: EXIT.OK, out: { ...out, landed, worktree }, level };
 }
 // ---------------------------------------------------------------------------
 // promote
@@ -3738,12 +3743,25 @@ export const workflowsCommand = {
                     const r = await shipClose(ctx, { ...input, branch: str(f.branch) }, str(f.token));
                     if (r.out) {
                         const out = r.out;
-                        const posted = typeof out.comment === "string"
-                            ? await postClose(ctx, input.fid, out)
-                            : { ...out, commentFile: null };
-                        const localDev = "localDev" in r ? (r.localDev ?? null) : null;
+                        // The comment goes out first: the sync's install can take minutes.
+                        let posted;
+                        let localDev = null;
+                        try {
+                            posted =
+                                typeof out.comment === "string"
+                                    ? await postClose(ctx, input.fid, out)
+                                    : { ...out, commentFile: null };
+                        }
+                        finally {
+                            localDev = (await r.level?.()) ?? null;
+                        }
                         const final = finalReturnText(ctx, input.workflow, finalParts, localDev);
-                        ctx.emit({ ...posted, ...final, ...sessionRemoval(ctx) });
+                        ctx.emit({
+                            ...posted,
+                            ...(localDev && { localDev }),
+                            ...final,
+                            ...sessionRemoval(ctx),
+                        });
                     }
                     return r.code;
                 }
diff --git a/dist/shared/timeouts.js b/dist/shared/timeouts.js
index c5f6fe6bc..ab2d405d3 100644
--- a/dist/shared/timeouts.js
+++ b/dist/shared/timeouts.js
@@ -19,6 +19,10 @@ export const TIMEOUTS = {
     LAND_BACKOFF_CAP_S: 30,
     /** Tries at the `origin/dev` fetch of a local `dev` sync while another git process holds the ref. */
     LOCAL_DEV_FETCH_ATTEMPTS: 3,
+    /** Seconds the frozen install of a local `dev` sync may take; a cold install fits, under one agent shell call. */
+    LOCAL_DEV_INSTALL_TIMEOUT_S: 300,
+    /** Seconds a run's own commit waits for another git process to drop `index.lock`. */
+    OWN_COMMIT_INDEX_LOCK_WAIT_S: 30,
     /** Seconds a registry answer for the newest published bkit is reused before asking again. */
     BKIT_LATEST_CACHE_S: 86400,
     /** Seconds a failed registry lookup is remembered, so an offline run does not wait on every call. */
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 83a767519..1080de80e 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -567,3 +567,7 @@
 {"schema":3,"ts":1798589620794,"firstTs":1798550778814,"updates":3,"kind":"failure","key":"agent-decision-recorded-as-owner","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/ledgers/telemetry.ts","#1417"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A decision row that an orchestrator appends through a manual utility invocation is stored with `decided.by: owner`, and an agent then has no command to correct it","description":".bkit/core/engine/ledgers/telemetry.ts:936 (decidedByWriter) returns owner for any row that names no subagent, and :2022 enforces it. An orchestrator's own wording is therefore stored as the owner's decision, and the engine then refuses to let the agent correct it.","remediation":"Default to agent in decidedByWriter (.bkit/core/engine/ledgers/telemetry.ts), and record owner only when the owner's words are supplied."}
 {"schema":3,"ts":1798628973422,"firstTs":1798628973422,"updates":1,"kind":"failure","key":"instructions-show-file-with-md-suffix-exits-1-silently","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/tools/instructions.ts","849-keep-local-dev"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"pnpm instructions:show --file bkit-debug.md prints nothing and exits 1; only the name without .md is found","description":"showEntries compares --file with corpus file names that carry no .md suffix, so a basename with the suffix matches no entry and no message is printed.","remediation":"Strip a trailing .md from --file, and say so when no entry is found."}
 {"schema":3,"ts":1798632168934,"firstTs":1798632168934,"updates":1,"kind":"failure","key":"own-commit-of-plain-files-can-return-somebody-elses-sha","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/commands/workflow/ledgers.ts","849-keep-local-dev"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"commitOwnSet returns `rev-parse HEAD` for a commit of plain files, so a commit made right after it is recorded as the run's","description":"The path for plain files reads HEAD after `git commit` has ended. A commit made by another process, or by a post-commit hook, in between is returned as the run's commit and written to the run's record. Reproduced with a post-commit hook that commits. The commit itself is right.","remediation":"Find the commit from git's own summary line, as the path for ledger rows does."}
+{"schema":3,"ts":1798640386157,"firstTs":1798640386157,"updates":1,"kind":"failure","key":"time-limited-run-to-log-command-outlives-an-interrupt","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/junit.ts",".bkit/core/engine/commands/workflow/local-dev.ts","849-keep-local-dev"],"category":"reliability","severity":"LOW","status":"OPEN","summary":"A command that runToLog starts with a time limit keeps running after its caller is interrupted","description":"The watchdog starts the command in its own process group and forwards no signal. An interrupt of the caller's group ends bkit and the watchdog, and the command, such as the install of the local dev sync, runs on without a time limit. Read from code, not reproduced.","remediation":"Make the process group watchdog forward SIGHUP, SIGINT and SIGTERM to the child's group."}
+{"schema":3,"ts":1798641224873,"firstTs":1798640386157,"updates":2,"kind":"failure","key":"time-limited-run-to-log-command-outlives-an-interrupt","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/junit.ts","849-keep-local-dev"],"category":"reliability","severity":"LOW","status":"OPEN","summary":"A command that runToLog starts with a time limit keeps running after its caller is interrupted","description":"The watchdog starts the command in its own process group and forwards no signal. An interrupt of the caller's group ends bkit and the watchdog, and the command, such as the one-file test run, runs on without a time limit. Read from code, not reproduced. The install of the local dev sync no longer uses runToLog.","remediation":"Make the process group watchdog forward SIGHUP, SIGINT and SIGTERM to the child's group. A SIGKILL of the caller's group cannot be forwarded."}
+{"schema":3,"ts":1798641224878,"firstTs":1798641224878,"updates":1,"kind":"failure","key":"local-dev-install-time-limit-leaves-child-processes-running","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts","849-keep-local-dev"],"category":"reliability","severity":"LOW","status":"OPEN","summary":"The time limit of the local dev install kills pnpm but not the processes it started","description":"install() runs pnpm in the caller's process group with a SIGKILL time limit, so only pnpm ends at the limit. A process it started, such as a lifecycle script, runs on. Reproduced with a stub command whose background child kept writing after the limit; not tried with a real pnpm install.","remediation":"Run the install under a watchdog that kills the whole process tree at the limit and also ends it when the caller's process group is stopped."}
+{"schema":3,"ts":1798644436453,"firstTs":1798641224878,"updates":2,"kind":"failure","key":"local-dev-install-time-limit-leaves-child-processes-running","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts","849-keep-local-dev"],"category":"reliability","severity":"LOW","status":"CLOSED","summary":"The time limit of the local dev install kills pnpm but not the processes it started","description":"Fixed: at the limit, install() pauses pnpm and every process below it, found by parent number with ps, and then kills them all. Measured with a real pnpm install, with and without a version pinned in packageManager: the preinstall script stopped at the limit and postinstall never started. When ps cannot be read, only pnpm is killed and a warning is logged.","rootCause":"The spawnSync time limit signals one process id, and the pnpm that is started hands over to a second pnpm process when packageManager pins another version."}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index e04d09686..16bcc9ee0 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -189,3 +189,8 @@
 {"schema":3,"ts":1798628972403,"firstTs":1798628972403,"updates":1,"kind":"knowledge","key":"temporary-index-commit-takes-its-parent-from-head-at-commit-time","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/ledgers.ts","849-keep-local-dev"],"summary":"A git commit from a temporary index read from HEAD deletes what a fast-forward landed between read-tree and commit","description":"With GIT_INDEX_FILE set to a temporary index, git commit takes its parent from HEAD when it starts, not from the tree read into that index, and it does not lock the checkout's own index.","rootCause":"Only the index named by GIT_INDEX_FILE is locked, so another git process can move the checked-out branch in between.","remediation":"Hold the checkout's own index.lock (git rev-parse --git-path index.lock, created exclusively) from before read-tree until after git commit; merge --ff-only then refuses.","status":"ACTIVE"}
 {"schema":3,"ts":1798631301370,"firstTs":1798628972403,"updates":2,"kind":"knowledge","key":"temporary-index-commit-takes-its-parent-from-head-at-commit-time","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/ledgers.ts","849-keep-local-dev"],"summary":"A git commit from a temporary index takes its parent from HEAD at commit time, and holding index.lock does not stop another plain commit from moving HEAD","description":"With GIT_INDEX_FILE set to a temporary index, git commit takes its parent from HEAD when it starts. A fast-forward needs index.lock, but a plain git commit that already wrote its index holds no lock while its pre-commit hook runs and can still move HEAD.","rootCause":"Only the index named by GIT_INDEX_FILE is locked, and the ref update of an earlier started commit takes no index lock.","remediation":"Hold the checkout's index.lock, compare the new commit's parent with the commit that was read into the index, and take a mismatch back with git update-ref compare-and-swap before the lock is released. Take the commit's SHA from git's summary line, not from HEAD.","status":"ACTIVE"}
 {"schema":3,"ts":1798633426547,"firstTs":1798628972403,"updates":3,"kind":"knowledge","key":"temporary-index-commit-takes-its-parent-from-head-at-commit-time","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/ledgers.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"A git commit from a temporary index takes its parent from HEAD at commit time and picks up MERGE_HEAD and CHERRY_PICK_HEAD, and holding index.lock stops neither","description":"With GIT_INDEX_FILE set to a temporary index, git commit takes its parent from HEAD when it starts, and a plain git commit that already wrote its index can still move HEAD. MERGE_HEAD adds its commits as parents, and without MERGE_MODE no-ff git drops the old HEAD when it is an ancestor, so the commit has one wrong parent. CHERRY_PICK_HEAD gives the commit that commit's author. A successful commit removes these state files.","rootCause":"Only the index named by GIT_INDEX_FILE is locked. The state files and the ref update of an earlier started commit need no index lock.","remediation":"Compare the whole parent list of the finished commit with the commit that was read, and take the old HEAD from the reflog of the branch, not from the first parent."}
+{"schema":3,"ts":1798638472662,"firstTs":1798638472662,"updates":1,"kind":"knowledge","key":"reflog-at-one-reads-the-newest-entrys-old-value","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tests","subagent":"bkit-build-plan-tests","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/ledgers.ts","849-keep-local-dev"],"summary":"git rev-parse ref@{1} can name a commit that git reflog never lists as ref@{1}, after a ref moved without a reflog entry","description":"On git 2.43.0, after a ref file was written directly (no reflog entry) and then a commit was made, rev-parse ref@{1} returned the old value of the newest entry, which is the commit's real parent, while git reflog listed an older commit at {1}. A test that moves a ref without a reflog entry therefore does not by itself make ref@{1} stale.","rootCause":"rev-parse reads the old value stored in the newest reflog entry, and git reflog lists the new value of each entry.","remediation":"To test a stale reflog answer, rewrite the old value of the newest entry in a post-commit hook.","status":"ACTIVE"}
+{"schema":3,"ts":1798640385727,"firstTs":1798640385727,"updates":1,"kind":"knowledge","key":"fast-forward-restores-an-unstaged-deletion","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"git merge --ff-only puts a tracked file that was deleted without staging back when the update changes it","description":"A fast-forward keeps unstaged edits by refusing, but it accepts a tracked file that is missing from the working tree and writes the new text. A tracked folder replaced by a link counts as deleted files and is replaced by a real folder.","rootCause":"git treats a missing tracked file as having nothing to lose.","remediation":"Before a fast-forward of a checked-out branch, compare `git diff --name-only --diff-filter=D` with the files the update changes and refuse on overlap."}
+{"schema":3,"ts":1798641225873,"firstTs":1798641225873,"updates":1,"kind":"knowledge","key":"own-process-group-child-outlives-a-stop-of-the-callers-group","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts",".bkit/core/engine/commands/workflow/junit.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"A child in its own process group gets no signal sent to the caller's group, and a spawnSync time limit kills only the direct child","description":"runToLog with a time limit starts its command in a separate process group, so a stop of the caller's group leaves the command running. spawnSync with timeout keeps the child in the caller's group, but at the limit it signals that one process and its own children run on.","rootCause":"Signals sent to a process group reach only its members, and spawnSync's timeout signals one process id.","remediation":"Pick by which bound matters: a stop of the caller (stay in its group) or the whole process tree at the limit (own group, with signals forwarded)."}
+{"schema":3,"ts":1798644437591,"firstTs":1798641225873,"updates":2,"kind":"knowledge","key":"own-process-group-child-outlives-a-stop-of-the-callers-group","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts",".bkit/core/engine/commands/workflow/junit.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"A child in its own process group gets no signal sent to the caller's group, and a spawnSync time limit kills only the direct child","description":"runToLog with a time limit starts its command in a separate process group, so a stop of the caller's group leaves the command running. spawnSync with timeout keeps the child in the caller's group, but at the limit it signals that one process and its own children run on. A pnpm that hands over to the version pinned in packageManager is such a parent: the real install is its child.","rootCause":"Signals sent to a process group reach only its members, and spawnSync's timeout signals one process id.","remediation":"To get both bounds, use the async spawn in the caller's group, and at the limit call a tree kill such as killTree in local-dev.ts: send SIGSTOP to the child, list pid and ppid with ps, pause each new descendant and list again until none is new, then send SIGKILL to all. Do not kill the parent first, because its children then lose their link to it. A process that detached itself from its parent before the limit is not found."}
+{"schema":3,"ts":1798647738322,"firstTs":1798641225873,"updates":3,"kind":"knowledge","key":"own-process-group-child-outlives-a-stop-of-the-callers-group","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":[".bkit/core/engine/commands/workflow/local-dev.ts",".bkit/core/engine/commands/workflow/ledgers.ts",".bkit/core/engine/commands/workflow/junit.ts","849-keep-local-dev"],"status":"ACTIVE","summary":"A child in its own process group gets no signal sent to the caller's group, and a spawnSync time limit kills only the direct child","description":"runToLog with a time limit starts its command in a separate process group, so a stop of the caller's group leaves the command running. spawnSync with timeout keeps the child in the caller's group, but at the limit it signals that one process and its own children run on. A pnpm that hands over to the version pinned in packageManager is such a parent: the real install is its child. A tree kill that pauses first has two traps of its own: a stop signal to the caller in the middle leaves the paused processes behind, and it also makes the running ps fail (the Linux ps can exit 1 on SIGHUP instead of ending by the signal).","rootCause":"Signals sent to a process group reach only its members, and spawnSync's timeout signals one process id. A process number stays reserved only while the parent of the process has not reaped it.","remediation":"To get both bounds, use the async spawn in the caller's group, and at the limit call a tree kill such as killTree in local-dev.ts: hold back the stop signals (holdStopSignals in ledgers.ts), send SIGSTOP to the child, list pid and ppid with ps, and in each round pause only children of processes that were paused before that ps started. Drop a number whose pause fails, start a failed ps again, and list until none is new. Then send SIGKILL to children before their parents. A process that detached itself from its parent before the limit is not found."}
diff --git a/docs/observability.md b/docs/observability.md
index 8a7874f36..036379be1 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -119,7 +119,7 @@ One prefix per verb / subsystem, named for module, not phase: `[bkit-install]` 
 The local `dev` sync (`commands/workflow/local-dev.ts`) logs under the calling command's prefix (`[bkit-branches]`, `[bkit-workflows]`, `[bkit-roadmap]`, `[bkit-runs]`). Canonical grep patterns:
 
 - `Local dev:` — the result sentence, in the output's `localDev.line` and wherever a command logs it.
-- `local dev sync` — `warning: local dev sync hit an internal error: {stack}`, `warning: local dev sync could not count {from}...{target}`, `warning: local dev sync: git refused the fast-forward: {git's error text}`, or `warning: local dev sync: a staged change to a file the update changes is kept: {files}`; the command's exit code is unchanged.
+- `local dev sync` — `warning: local dev sync hit an internal error: {stack}`, `warning: local dev sync could not count {from}...{target}`, `warning: local dev sync: git refused the fast-forward: {git's error text}`, `warning: local dev sync: a staged change to a file the update changes is kept: {files}`, `warning: local dev sync could not list every process of the install; some may still run`, or `warning: local dev sync could not end process {pid} of the install: {error}`; the command's exit code is unchanged.
 - `git fetch origin dev failed` — `git fetch origin dev failed: {stderr}`, when the sync's own fetch fails.
 
 ### `[bkit-decisions]` prefix
diff --git a/docs/testing.md b/docs/testing.md
index 9105adefd..6455bf4d0 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -886,7 +886,7 @@ Replay a stored verdict: each `completeness` row carries `sourceSha` (the sha256
 | `commands/workflow/runs.test.ts` | Unit (`tests/fixtures/gh/` stub + `PATH` shim) | `bkit runs gate`: every exit code (0/2/10/11/12/13/14/15/16/17/19/20/80); `--fresh-base` ancestry before overrides and bookkeeping carry-forward; repository/PR/head/base-scoped MCP facts; `--validated` carry-forward; `--capstone-only` (red run with green capstone passes, capstone still running polls); full mode refuses a green run whose capstone concluded `cancelled` / `skipped` / `timed_out` / `neutral` / `action_required` / `stale` / `startup_failure` (12); override honoured-vs-ignored; config resolution; code 16 opt-in via `bkit.testing.ciRequired`; code 12's `failedSteps` (`{job}/{step}` outside the capstone, `{job}/` for a failed, timed-out or cancelled job with no failed step) and `regenerable` (true only when every failed step is on the floor or `bkit.testing.ciGenerated`, a step name matched in its own job only); `--event` filter. `gate --squash-of --wait`: a run still going at the squash commit is waited for, then judged and recorded; a wait that runs out exits 11 with no `ship-merge-ci` row; an unreadable squash commit exits 20 before any wait; `--wait` without `--squash-of` exits 2. Also `runs mirror`, `runs wait`, `runs dispatch`, `runs declared` |
 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | Unit (markdown-invariant) | No `git add -A`; staging only through `bkit ledgers`; every status write targets `{STATUS}`; the merge pinned to the gate's head (`runs gate --pr` before `prs merge --match-head`); canonical 11 step keys; Step 2 runs `status path` after the `cd` into the worktree; pre-merge pushes confined to Steps 2, 3, 4, Commit + Push Bookkeeping and 10, none forced; no fence checks out or pushes `dev` by hand or runs `branches sync-dev`, the close and the flush bring it level; Failure Path = one `workflows fail` + one `workflows handover --flush`; issue-less runs and the main guard — a ship of `dev` / `main` prints the engine refusal, releases the lock and stops, the naming warning fires when the branch lacks `{FID}` and `ISSUE_ID` is empty, the Step 10 label re-read and Step 11 label calls skip when `ISSUE_ID` is empty, and the MCP merge asserts base `dev`; Step 2's exit-80 (MCP) arm reads check-run conclusions (`get_check_runs` or `actions_list`, never `get_status`), stops on a cancelled, action-required or stale check, sends a failed, timed-out, startup-failure or error check to `/bkit-debug`, and continues only when every check passed. Step 7 recommendations precede pruning and refresh the summary. |
 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | Unit with real Git repositories | Local/remote feature reconciliation, inherited `dev` guards, unrelated staged/unstaged work preservation, and a pinned public merge target checked against the actual pending merge. |
-| `.bkit/core/engine/commands/workflow/local-dev.test.ts` | Unit (boundary: real temp git repo) | `syncLocalDev`: each result state with its counts and line, the fast-forward move, `blocked` reasons read from git state, a failed install reported, and no local commit, staged change, edit or other worktree changed. |
+| `.bkit/core/engine/commands/workflow/local-dev.test.ts` | Unit (boundary: real temp git repo) | `syncLocalDev`: each result state with its counts and line, the fast-forward move, `blocked` reasons read from git state, a failed install and one that outlives its time limit reported, every process of the install ended at that limit (the package runner alone when `ps` fails), also when a stop signal arrives at that moment, no process ended whose parent was not paused before the process list was read, the install ended by a stop signal to the caller's process group, and no local commit, staged change, edit, unstaged deletion of a file the update changes or other worktree changed. |
 | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` | Unit (source parse) | Every verb reachable from a push to `dev` declares `localDev` in its output spec; the pushes that never reach `dev` are named exemptions. |
 | `.bkit/core/engine/commands/workflow/prs.test.ts` | Unit (`gh` process stub) | Merged-on-entry coverage and `--ship-retry` classification: moved head revalidates, a new conflict reintegrates, and other merge refusals remain terminal. Scoped MCP facts follow the same routes. `prs checks` counts a cancelled, action-required or stale check as `cancelled`, apart from `failed`, and never green. |
 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | Integration with real remote refs and worktrees | Landed-work proof for squash merges, independent index and working-tree content, modes, types and deletions; expected-tip deletion of the local ref, lease-guarded deletion of the remote ref at its proved tip (kept and reported when origin refuses), and preservation when evidence is missing or a ref moves. A plan-closed branch with a leftover push: `branches rebase` keeps `dev`'s copy of the feature's plan logs and `setup` then starts the build; a code conflict beside them still stops the start and the reason names the rule. |
@@ -1007,7 +1007,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/challenge.integration.test.ts` | Integration (real `runCommand` with `COMMANDS`, temporary git checkout) | `bkit challenge merge` appends an `out-of-goal` deferral row to `docs/deferrals.jsonl`; the real ledger check accepts it and `ledgers triage` reports it `Exempt`. Two `steps finish` rows drive the round-2 merge to `pause` on a `stuck` trend. |
 | `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, repeats deduped by `path:line`, severity and normalized title, two distinct findings at one line kept, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), the round trend (`stuck` / `worse` → `pause`, `closing` → `fix`, `first-round`, `unknown`, accepted locations dropped, round 3 against the first recorded round, overflow merges), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge merge` appends one `challenge-merge` row, and none when `status.jsonl` is absent. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
 | `commands/workflow/locks.test.ts` | Unit (boundary: real temp git repo + linked worktree) | `bkit locks acquire / release`: month bucket (existing, UTC new, split refused); live vs reclaimable holder (a step in the last 30 minutes is live and refused with exit 8 and `heldBy`, a taken lock prints `heldBy` null; an idle, finished or log-less holder is reclaimed whatever the lock file's age; worktree copy first); ship's lock in the main checkout from its worktree; only the workflow kind; release by token, never another owner's; `acquire` prints `route` `go` with an empty `message` when it takes the lock, `route` `stop` with a `message` naming the holder on a live one, and nothing on stdout when the month bucket is split. |
-| `commands/workflow/workflows.test.ts`, `workflows-close.test.ts` (`fail`, `close` and `close --flush`) | Unit (boundary: real temp git repos + bare remote) | `bkit workflows start / fail / handover / close / promote / links`: run opened vs resumed (a run still resumes after another workflow's run), `--lock-held`, `lastDoneStep` and, as `openDecision` with its `status`, `sourceChanged` (the `Source changed` header) and `holisticAttempt` (the `Holistic attempt` header) on a resume, the run's own `OPEN` decision or a `DECIDED` / `ASSUMED` one that no `build-decision` row names; failed row, own-lock release, rebase or merge abort only when in progress, sentinel clearing, `handoverNeeded` (incl. debug `SOAK`), nothing changed without `--token` (empty values count as absent), labels, failure comment from `--error-file`; handover `--push` (the record committed and pushed on the feature branch with or without a handover, open PR → 9 with no link, pushed → linked comment, the named worktree committed in, and from `dev` only the logs and ledgers landed through a throwaway checkout with the checkout's code untouched, then the landed copies handed back so local `dev` fast-forwards onto them while a staged ledger stays and is named, a refusal → 10 with the record kept) and ship `--flush` (one FAILED commit landed on `dev` from a throwaway checkout with the main checkout untouched, nothing-to-commit, the named worktree's logs carried, a refused flush published through a `ship-failed/{FID}` PR, also when an earlier attempt left that branch (merged into the new record, its open PR reused; a leftover tip refused, its paths named JSON-quoted, when it changes code or another feature's log folder, deletes ledger rows or turns a ledger binary, adds a path that differs from another path on `dev` or on the tip only in letter case or Unicode normal form, or names a log file outside `[A-Za-z0-9._-]`; a shared-ledger line the tip adds lands only when the same ledger in the run's checkout holds it byte for byte, so a blank line or a forged row is left out while the rest of the tip merges), an unmerged flush's handover link at the pushed commit, exit 10 only when the PR path fails too); ship `close --flush` (one DONE commit on `dev` carrying the book, a refused close published through a `ship-close/{FID}` PR that reuses an open one, then the owned worktree and branch removed; an unowned worktree and its branch left in place); `localDev` from `handover`, ship `close --flush` and published build / debug closes, with its line in `--final-return`; compliance rows before counter + outcome rows, one `run.parentSha` on all three, a `build-plan-convert` row → `plan.source` `converted` with groups, plan tasks counted from task headings, unwritable stats never failing the close, ship size + coverage, artifact links, `--message` commit with the exact-match auto-route marker and `--verbose-ci-local`, `--record-step`, `--outbox` + `--number` comment; promote (`--resolve`, exit 12, archive of a changed canonical, anchor from the base commit, bkit release and outdated warning in the anchor, the plan copied alone, a stray `{FID}-plan-N.md` neither copied nor archived); links (comment, branch name in URLs); `close --ending=held --publish=false` writing `ending: held` and `publish: false` on the `workflow-done` row (default `done`, an unknown ending refused) and passing `publish` into the summary; `handover` prints `route` `stop` on every exit it reaches (0, 9 with ship's push skipped on an open PR, 10, 11, `--ref`) and the not-pushed line as `message` on each non-zero one; the run's summary counts an assumed item once; the error and stderr files a failure commits have tokens, home paths and database passwords scrubbed; an `--error-file` / `--stderr-file` that is outside the run's log folder (a symbolic link followed; a linked worktree outside the main checkout counts as the run's), another log-folder file, a directory, a FIFO, a second hard link or a file it cannot rewrite is skipped before any write, named in `refusedFiles` and on the comment's Error line with the reason, and the failure is still recorded. |
+| `commands/workflow/workflows.test.ts`, `workflows-close.test.ts` (`fail`, `close` and `close --flush`) | Unit (boundary: real temp git repos + bare remote) | `bkit workflows start / fail / handover / close / promote / links`: run opened vs resumed (a run still resumes after another workflow's run), `--lock-held`, `lastDoneStep` and, as `openDecision` with its `status`, `sourceChanged` (the `Source changed` header) and `holisticAttempt` (the `Holistic attempt` header) on a resume, the run's own `OPEN` decision or a `DECIDED` / `ASSUMED` one that no `build-decision` row names; failed row, own-lock release, rebase or merge abort only when in progress, sentinel clearing, `handoverNeeded` (incl. debug `SOAK`), nothing changed without `--token` (empty values count as absent), labels, failure comment from `--error-file`; handover `--push` (the record committed and pushed on the feature branch with or without a handover, open PR → 9 with no link, pushed → linked comment, the named worktree committed in, and from `dev` only the logs and ledgers landed through a throwaway checkout with the checkout's code untouched, then the landed copies handed back so local `dev` fast-forwards onto them while a staged ledger stays and is named, a refusal → 10 with the record kept) and ship `--flush` (one FAILED commit landed on `dev` from a throwaway checkout with the main checkout untouched, nothing-to-commit, the named worktree's logs carried, a refused flush published through a `ship-failed/{FID}` PR, also when an earlier attempt left that branch (merged into the new record, its open PR reused; a leftover tip refused, its paths named JSON-quoted, when it changes code or another feature's log folder, deletes ledger rows or turns a ledger binary, adds a path that differs from another path on `dev` or on the tip only in letter case or Unicode normal form, or names a log file outside `[A-Za-z0-9._-]`; a shared-ledger line the tip adds lands only when the same ledger in the run's checkout holds it byte for byte, so a blank line or a forged row is left out while the rest of the tip merges), an unmerged flush's handover link at the pushed commit, exit 10 only when the PR path fails too); ship `close --flush` (one DONE commit on `dev` carrying the book, a refused close published through a `ship-close/{FID}` PR that reuses an open one, then the owned worktree and branch removed; an unowned worktree and its branch left in place); `localDev` from `handover`, ship `close --flush` and published build / debug closes, with its line in `--final-return`, and the ship close's comment posted before the install of its sync; compliance rows before counter + outcome rows, one `run.parentSha` on all three, a `build-plan-convert` row → `plan.source` `converted` with groups, plan tasks counted from task headings, unwritable stats never failing the close, ship size + coverage, artifact links, `--message` commit with the exact-match auto-route marker and `--verbose-ci-local`, `--record-step`, `--outbox` + `--number` comment; promote (`--resolve`, exit 12, archive of a changed canonical, anchor from the base commit, bkit release and outdated warning in the anchor, the plan copied alone, a stray `{FID}-plan-N.md` neither copied nor archived); links (comment, branch name in URLs); `close --ending=held --publish=false` writing `ending: held` and `publish: false` on the `workflow-done` row (default `done`, an unknown ending refused) and passing `publish` into the summary; `handover` prints `route` `stop` on every exit it reaches (0, 9 with ship's push skipped on an open PR, 10, 11, `--ref`) and the not-pushed line as `message` on each non-zero one; the run's summary counts an assumed item once; the error and stderr files a failure commits have tokens, home paths and database passwords scrubbed; an `--error-file` / `--stderr-file` that is outside the run's log folder (a symbolic link followed; a linked worktree outside the main checkout counts as the run's), another log-folder file, a directory, a FIFO, a second hard link or a file it cannot rewrite is skipped before any write, named in `refusedFiles` and on the comment's Error line with the reason, and the failure is still recorded. |
 | `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktrees.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, on pnpm's no-terminal error the worktree's own real `node_modules` removed and the install repeated once with the same environment (no `CI` added; inside the same time limit; a file outside the worktree that a link inside `node_modules` points to is kept), no repeat when `node_modules` is a link, does not exist or cannot be removed, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
 | `commands/workflow/shared-checkout.integration.test.ts` | Integration (real git, real bare `origin`) | A debug run in place on `dev` with foreign work in flight (a modified file, an untracked one, a staged one, a pre-existing ledger row, a local commit): the push sends only the run's commits (replayed as copies onto `origin/dev` when local `dev` is ahead or `origin/dev` moved, a plain push when level, a foreign commit never; with the run's record gone, or another run's newer record present, the push refuses with exit 20 or selects its own `--fid` record), and the run's commits, close commit and roadmap mirror row carry only its own paths and rows, leaving foreign staged, untracked and `.bkit/issues.jsonl` changes behind. |
 | `commands/workflow/branches.test.ts`, `branches-sync.test.ts` (`sync`, `sync-dev` and `land`) | Unit (boundary: real temp git repos) | `bkit branches rebase / anchor-stamp / anchor-read / push / sync / sync-dev`: ledger union byte-identical to `merge=union`, lockfile from the rebase target then regenerated, the feature's own plan logs and `{FID}-plan.md` taking the rebase target's copy (each round with each round's branch copy kept, an emptied commit, beside `status.jsonl`, a branch edit kept under the outbox's `{FID}/dropped-logs/{time}/` and named on the `RESOLVED` line when `dev` changed an adjacent line, every kept copy of one rebase in one `{time}/` folder, the `SKIPPED` line naming the plan log whose target copy emptied the commit, also when the branch deleted it, a glob-named log `dev` deleted removed, or one `dev` changed taken, as a literal path with the other logs and the ledger its name matches kept, a copy that cannot be kept aside refusing with the rebase aborted, sentinel and log written) while another feature's plan log, a plan file on a branch not named `feat/{FID}` or whose `feat/` suffix is not a FID slug, and a code conflict beside them still refuse with the rule named, refuse-before-mutate; idempotent anchor stamp, `--base-ref` override, `bkitVersion` / `bkitLatest` stamped and the visible outdated line written then dropped after an upgrade, the outdated stamp prettier-clean and stable on re-stamp, empty `bkitLatest` when unknown; `--against` skip exits; one `git push`, lease only off `dev`/`main`, `--require-ci`, abort guard + `--open-pr`; a `--require-ci` feature push merging `origin/dev`'s ledger rows first (`mergedDev: true`), pushing as-is when `dev` has not moved or without `--require-ci`, and exiting 11 with nothing pushed on a code conflict; docs-from-dev merge committed as `chore({FID}): merge dev` with no skip token, also when only a ledger outside `docs/` moved, a declared `bkit:generate` run and committed after it (25 when it fails); `sync --merge` (ship Step 4) merging `origin/dev` into the checked-out branch: a clean merge committed with the branch as first parent, `current` when `dev` has not moved with a stale sentinel cleared, uncommitted work carried in its own commit first, a conflicted lockfile taken from `dev`, conflicts outside the ledgers and lockfile left in progress with exit 24 until `git add` and a re-run complete the merge, a failed ledger resolution aborting the merge with the sentinel written (11), `bkit:generate` committed after the merge, `--file` writing one `engine-action` merge row, usage (2) and detached (5) refusals; `regenerate` (ship Steps 3 and 10) committing only the paths `bkit:generate` changed while the run's own uncommitted files stay uncommitted, a rewrite and a delete committed, `--attempt` giving the `fix({FID}): regenerate attempt {N}` subject, `--file` writing one `engine-action` regenerate row, `unchanged` when nothing changed, `undeclared` with no or an empty script, 25 when `bkit:generate` fails or rewrites a file that was already uncommitted, usage (2) for `--attempt=0` and on `dev`; `rebase --file` writing one `engine-action` rebase row for a completed rebase and none for a refused one; `sync-dev` fast-forwarding local `dev` without a checkout, moving the checkout and installing only when on `dev` and `dev` moved (16 on a failed install), reporting `localDev` with local-only `dev` commits counted and never pushed (10 on a failed fetch); `land`, `push` and `force-build` reporting `localDev`; the reworded advice for unpushed `dev` commits; a refused rebase whose `--abort` fails reports `aborted: false` and `ABORT FAILED`. `bkit branches land`: workflow refusal, stray main-checkout artifacts (17), squash off `origin/dev` → `design DONE` commit pushed + audited + local `dev` fast-forwarded, staged files in the main checkout left staged, local-only `dev` commits left unpushed (`localDev` `divergent`), another checked-out branch kept with only the `dev` pointer moved, `dev` moving under the push rebuilt and retried (`pushAttempts: 2`) or exhausted (8, branch kept, throwaway worktree gone), non-doc files refused (17) — a branch carrying unpushed `dev` commits additionally named as such, with the unpushed count and `git log --oneline origin/dev..dev` —, refused `dev` push → PR shape handing the PR to MCP (80, stage `open`) after pushing the roadmap commit (cloud, and on a laptop from the worktree holding the branch), refused PR merge → `origin/dev` merged into the branch locally and pushed (no server-side update-branch) then merged, a CLOSED PR stopping at once (17), uncommitted files in the feature worktree keeping the worktree and branch (`worktree.reason: uncommitted`), branch work missing from `origin/dev` stopping (18) with branch and worktree kept; `landBackoffMs` schedule (2s doubling, 30s cap, jitter, 3min total); the full local close is also run from the workflow in `close-squash.integration.test.ts`. `scan-diff --since-step=<step> --file --code`: exit 0 whether the subagent committed its fix before `steps finish` or left it for the finish commit, exit 1 when the step changed only logs, and skipping a `build-takeover` row a refused finish wrote after the subagent committed. `scan-diff --disabled-tests`: added disabling markers exit 1 with each hit's `file:line` and test name; no unmatched candidates exits 0 with an empty `disabled`. Exact assertion moves consume each added occurrence once and require unchanged test context across files; rewrites pair only within the same file and test. Unchanged duplicates and unrelated additions cannot conceal removals. Removed assertions retain their original test names; deleted files use old line numbers. Comments, non-assertion deletions and quoted markers in docs or source files are excluded. `notOnDev` keeps a landed branch landed after a later `dev` commit on its file, names only the file whose branch version never reached `dev`, and counts a file the branch deleted as landed when `dev` deleted it and a later commit re-added it. |
@@ -1016,7 +1016,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/prs.test.ts` | Unit (stub `gh`) | `bkit prs open / probe / merge / verbose-ci / scan-body / cross-check / transport-row`: marker first in every body, open-PR refusal vs reuse, one retry, base read-back, 80 with the printed title / body; probe states; merge (empty body, `--match-head`, `--delete-branch`, exact-match auto-route subject, already-merged skip, `--expect-merged` 7, 80; `--base=refs/heads/main` spellings refused; a base retarget after the merge fails loudly); verbose-ci on / off / no-op / 5 / 80; body-only token scan; fallback-row cross-check; `transport-row --scan` (clean, token recorded then exit 1, unreadable 8, `--cross-check` refusal unrecorded). |
 | `commands/workflow/issues.test.ts` | Unit | `bkit issues text / labels / comment`: generated drop before the last-marker cut, oldest-first sort; phase vs additive label arithmetic, `merged` clears `bkit:failed`, board payloads from `bkit.tracker.github.project`; comment bodies, defused cut marker, fenced stderr, `--error-file`, `comment --report` posting from an audit report. Never shells out, because tracker writes stay on MCP. |
 | `commands/workflow/runs.test.ts` | Unit (`tests/fixtures/gh/` stub, stub `gh`) | `bkit runs gate / mirror / wait / dispatch / revalidate / context / declared` — see § Ship merge-gate. Locate: a CI selection keeps the failed job names in `failedJobs`, capstone left out. Gate `--pr` / `--squash-of` heads, title skip token (18), `--snapshot` written before deciding, `--record` refusal / `ship-merge-ci` rows (none while CI is missing or still running), unreadable PR (20); revalidate with no head move, unreadable PR (1), 80, bad `--reason`; auto context BRIEF / CI_DEV (slug refused, 9) / CI (marker, branch fallback, not open 7, no run 8, unknown phase 3, 80); dispatch `--file` / `--step` row + close transport; a re-trigger on `dev` reporting `localDev`. |
-| `commands/workflow/ledgers.test.ts` | Unit (boundary: real temp git repo) | `bkit ledgers commit / union / only-bookkeeping / findings` (`findings` prints an audit report's totals and ledger rows): a `--month` that is not six digits or a `--fid` that is not a lowercase slug exits 2 naming the flag and stages nothing, a tracked `*.bkit-lock` that was deleted is committed as a deletion unless the run's shared-checkout record lists it, while an untracked or changed one never is, allow-list per scope, unmatched glob never aborts, empty pathspec refused (exit 6), staging failure no false success, `--squash-of`, `--only-if-dirty-tracked`; union append-only, never `.bkit/issues.jsonl`; carry-forward range check; `append` mints a non-round `ts` and fills `schema` / `repo` / `bkit.version`, fills `firstTs` / `updates` from the entry's earlier rows (across calls, within one batch, after compaction; supplied values replaced; none on other kinds), keeps a row's own `repo`, writes `status: "OPEN"` on a friction, deferral or failure row that gives none and keeps a given `status`, `query --status=OPEN` returns a friction, deferral or failure winner that has no `status` as stored, takes `compliance` / `counter` / `outcome` with `--ledger=stats`, refuses a supplied `ts` / `schema` / `bkit`, a flat top-level field `by` holds, a wrong kind, an invalid row, an empty rows file, an unlisted writer and the `issues` ledger, writing nothing on refusal; `check` passes when every `**Ledger rows:**` key has a `decision` / `deferral` row or the line reads `None`, and exits 11 naming keys with no row (a `knowledge` row does not count), on a missing line or an unfilled one. `triage --fid= --plan=`: a `low-severity` deferral stays `Exempt`, another feature's rows and a FID with no row print and write nothing, an unjustified row prints its `bucket` and appends one same-`key` `unjustified` / `TRIAGED` row with a minted `ts`, a row whose only declaration is itself stays `Lazy`, a `CLOSED` row stays `Exempt` with no test result and no write, an already-adjudicated `unjustified` row reports `Lazy` (never `Exempt`) and writes nothing on a re-run; a plan with no task blocks exits 1 with the no-markers reason, and a plan whose task blocks do not parse exits 2 naming the line, both writing nothing. `compact`: every keyed ledger by default with per-ledger counts, `--ledger` narrows, `--dry-run` writes nothing, a second run changes nothing, an unknown `--ledger` exits 2. |
+| `commands/workflow/ledgers.test.ts` | Unit (boundary: real temp git repo) | `bkit ledgers commit / union / only-bookkeeping / findings` (`findings` prints an audit report's totals and ledger rows): a `--month` that is not six digits or a `--fid` that is not a lowercase slug exits 2 naming the flag and stages nothing, a tracked `*.bkit-lock` that was deleted is committed as a deletion unless the run's shared-checkout record lists it, while an untracked or changed one never is, allow-list per scope, unmatched glob never aborts, empty pathspec refused (exit 6), staging failure no false success, `--squash-of`, `--only-if-dirty-tracked`; union append-only, never `.bkit/issues.jsonl`; carry-forward range check; `append` mints a non-round `ts` and fills `schema` / `repo` / `bkit.version`, fills `firstTs` / `updates` from the entry's earlier rows (across calls, within one batch, after compaction; supplied values replaced; none on other kinds), keeps a row's own `repo`, writes `status: "OPEN"` on a friction, deferral or failure row that gives none and keeps a given `status`, `query --status=OPEN` returns a friction, deferral or failure winner that has no `status` as stored, takes `compliance` / `counter` / `outcome` with `--ledger=stats`, refuses a supplied `ts` / `schema` / `bkit`, a flat top-level field `by` holds, a wrong kind, an invalid row, an empty rows file, an unlisted writer and the `issues` ledger, writing nothing on refusal; `check` passes when every `**Ledger rows:**` key has a `decision` / `deferral` row or the line reads `None`, and exits 11 naming keys with no row (a `knowledge` row does not count), on a missing line or an unfilled one. `triage --fid= --plan=`: a `low-severity` deferral stays `Exempt`, another feature's rows and a FID with no row print and write nothing, an unjustified row prints its `bucket` and appends one same-`key` `unjustified` / `TRIAGED` row with a minted `ts`, a row whose only declaration is itself stays `Lazy`, a `CLOSED` row stays `Exempt` with no test result and no write, an already-adjudicated `unjustified` row reports `Lazy` (never `Exempt`) and writes nothing on a re-run; a plan with no task blocks exits 1 with the no-markers reason, and a plan whose task blocks do not parse exits 2 naming the line, both writing nothing. `compact`: every keyed ledger by default with per-ledger counts, `--ledger` narrows, `--dry-run` writes nothing, a second run changes nothing, an unknown `--ledger` exits 2. `commitOwnSet`: a foreign `index.lock` waited for and left in place, and a commit with wrong parents taken back only to a parent of it or to the commit that was read. |
 | `commands/workflow/context.test.ts` | Unit (boundary: real `bash` for blocks, real temp git repos for `diff`) | `bkit context clamp / clamp-log / ledger-scan / diff / brief / list-blocks / run-block / finalise` (`fetch` in `context-fetch.test.ts`): both profiles read against the clamped file, in-place loss markers, ceiling; ranked ledger scan; `diff` writes `{base}...HEAD` without `docs/plans/**` with `--numstat` totals, `--base` narrows to a group's start sha (a `build-group-start` row's `parentSha` via `status route`), unknown base exits 5 and writes nothing, empty range writes a one-line note, past the 10000-line guard a `partial diff coverage` first line + `--stat` + the largest files first cut to 500 lines each, `topFiles` / `totalLines` ceiling, record in the clamp log; `brief` `--next` picks the first group with an open task (none open: nothing written, `group: null`), leaves out a task with a `DONE — TASK N` log line, carries one-line summaries of earlier `DEPENDS ON` tasks, the note file under Deviations, the reds already recorded, the Reuse Inventory rows and Architecture entries naming the open tasks' files (past the 8 KB work cap left out and counted), prints only path / size / group / tasks / `workBytes` / `workCap`, an unknown group exits 2; block parsing by ordinal; fence written byte-for-byte, clamp inside the fence; finalise verdict / contexts / records; `finalise --record` writes + commits the `context-fetch` row and prints the comment (`--file` required). Validated per-group skills reach code and test briefs outside workBytes and appear in JSON output. |
 | `commands/workflow/roadmap.test.ts` | Unit (real fixture ledgers, real git remote for `mirror`) | `bkit roadmap fold`: ledger projection, deterministic regenerate, `ABANDONED` hidden, fail-open on malformed / absent ledger and unwritable board, consumer text preserved, notes blocks, `## Shipped` cap, marker self-heal. `feature --strict` (exit 1 when not appended); `feature` fills `firstTs` / `updates` from the same-identity rows. `mirror`: worktree row then the same row committed in a throwaway `origin/dev` checkout and pushed as `dev`, skipped only on `dev`, a refused push never fails the close. |
 | `.bkit/core/engine/ledgers/migrate.test.ts` | Unit | Ledger rows without `schema` rewritten through `normalize` (idempotent; malformed, non-object, blank and schema lines kept byte-for-byte; CRLF and missing final newline kept; an old line whose rewrite the file holds dropped, repeated old lines with none kept); `migrateLedgers` rewrites in place via temp file, dry run counts only, missing ledgers skipped; `isSchemaLedger` covers every ledger. |
