diff --git a/.bkit/core/engine/commands/conventions.test.ts b/.bkit/core/engine/commands/conventions.test.ts
index 17bcb32b3..39b0b67ed 100644
--- a/.bkit/core/engine/commands/conventions.test.ts
+++ b/.bkit/core/engine/commands/conventions.test.ts
@@ -178,6 +178,8 @@ const HELPER_SOURCES = new Set([
   path.join("commands", "workflow", "test-blocks.ts"),
   // Cycle-free leaf for test-block identity, hashing, line diffing, and pure red/green classifiers.
   path.join("commands", "workflow", "test-identity.ts"),
+  // The fast-forward of local `dev` after a landing, called by the verbs that push `dev`.
+  path.join("commands", "workflow", "local-dev.ts"),
   // The `tests replay` verb, registered on `bkit tests` in tests.ts.
   path.join("commands", "workflow", "test-proof.ts"),
   // The commit a feature's work starts after and its diff range, read by `context diff`, `challenge`, `branches` and `status`.
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 9edcf7f3d..409d9d8c0 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -66,6 +66,7 @@ import {
   recordOnBranch,
   type SharedCheckoutRecord,
 } from "./ledgers.js";
+import { install } from "./local-dev.js";
 import { releaseLock, resolveMonth, workflowLockPath } from "./locks.js";
 import { appendTestSpan, testsLockStatus, underTestsLock } from "./junit.js";
 import {
@@ -89,6 +90,7 @@ import {
   EXIT_REFUSED as EXIT_SHIP_INELIGIBLE,
   addAllButCopied,
   assertShipEligible,
+  branchTree,
   copyExcludes,
   devBase,
   droppedLogsDir,
@@ -101,12 +103,7 @@ import {
   resolveFeatureWorktree,
   worktreeDir,
 } from "./worktrees.js";
-import {
-  COULD_NOT_RUN_EXIT_CODES,
-  LOCKFILE_REGENERATE,
-  installCommand,
-  scriptCommand,
-} from "../../shared/package-manager.js";
+import { LOCKFILE_REGENERATE, scriptCommand } from "../../shared/package-manager.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { str } from "./status.js";
 
@@ -3045,27 +3042,12 @@ function syncDevVerb(ctx: RunContext): number {
   }
   const devLocal = fastForwardDev(root, git(root, ["rev-parse", UPSTREAM]) ?? "", ctx.log);
   const branch = currentBranch(root);
-  const installed = branch === DEV && devLocal === "fast-forwarded" ? install(ctx, root) : null;
+  const installed = branch === DEV && devLocal === "fast-forwarded" ? install(root, ctx.log) : null;
   maybePruneDisk(root, ctx.log);
   ctx.emit({ devLocal, branch, installed });
   return installed === false ? EXIT_INSTALL_FAILED : EXIT.OK;
 }
 
-/** Frozen install in the main checkout: false (logged) when it failed or could not run, null when there is nothing to install. */
-function install(ctx: RunContext, root: string): boolean | null {
-  if (!fs.existsSync(path.join(root, "package.json"))) return null;
-  const argv = installCommand({ frozen: true });
-  const res = spawnSync(argv[0]!, argv.slice(1), { cwd: root, stdio: "ignore" });
-  if (res.status === 0) return true;
-  const couldNotRun = res.error !== undefined || COULD_NOT_RUN_EXIT_CODES.has(res.status ?? -1);
-  ctx.log(
-    couldNotRun
-      ? `${argv.join(" ")} could not run — dependencies not installed`
-      : `${argv.join(" ")} exited ${String(res.status)} — dependency install failed`,
-  );
-  return false;
-}
-
 // ---------------------------------------------------------------------------
 // land (design / plan close)
 // ---------------------------------------------------------------------------
@@ -3290,16 +3272,6 @@ async function landDirect(
   }
 }
 
-/** The checkout that has `branch` checked out, or null. */
-function branchTree(root: string, branch: string): string | null {
-  for (const block of (git(root, ["worktree", "list", "--porcelain"]) ?? "").split("\n\n")) {
-    const lines = block.split("\n");
-    if (lines.includes(`branch refs/heads/${branch}`))
-      return lines.find((l) => l.startsWith("worktree "))?.slice("worktree ".length) ?? null;
-  }
-  return null;
-}
-
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
  * the checkout holding it and push, so the PR carries dev's ledger rows. GitHub's
diff --git a/.bkit/core/engine/commands/workflow/local-dev.test.ts b/.bkit/core/engine/commands/workflow/local-dev.test.ts
new file mode 100644
index 000000000..d2ff658d3
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/local-dev.test.ts
@@ -0,0 +1,412 @@
+// local-dev.test.ts — `syncLocalDev` against real temporary repos: a bare `origin`, a main
+// checkout, and a second clone that advances `origin/dev`.
+
+import * as fs from "node:fs";
+import { createRequire } from "node:module";
+import * as path from "node:path";
+import { pathToFileURL } from "node:url";
+
+import { afterEach, describe, expect, it, vi } from "vitest";
+
+import { PACKAGE_RUNNER } from "../../shared/package-manager";
+import { syncLocalDev } from "./local-dev";
+import {
+  GIT_TIMEOUT,
+  REAL_GIT,
+  commit,
+  git,
+  landOnDev,
+  read,
+  sha,
+  stubBin,
+  tmp,
+  withBin,
+  withOrigin,
+  write,
+} from "../../../../../vitest.branches-fixture";
+
+// Set by one test: the sync's own fetch then throws, as an unexpected error would.
+const fault = vi.hoisted(() => ({ fetchThrows: false }));
+
+vi.mock("../land", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("../land")>();
+  return {
+    ...actual,
+    fetchDev: (cwd: string) => {
+      if (fault.fetchThrows) throw new Error("injected fetch fault");
+      return actual.fetchDev(cwd);
+    },
+  };
+});
+
+afterEach(() => {
+  fault.fetchThrows = false;
+  vi.unstubAllEnvs();
+});
+
+describe("syncLocalDev", { timeout: GIT_TIMEOUT }, () => {
+  /** A clone whose main checkout is on `feat/1-x`, so `dev` is checked out nowhere. */
+  function onFeature(name: string) {
+    const repos = withOrigin(name);
+    git(repos.clone, "checkout", "-q", "-b", "feat/1-x");
+    return repos;
+  }
+
+  const devTip = (repo: string) => sha(repo, "refs/heads/dev");
+  const branchOf = (repo: string) => git(repo, "branch", "--show-current").out;
+
+  async function sync(root: string, o: Partial<Parameters<typeof syncLocalDev>[1]> = {}) {
+    const logs: string[] = [];
+    const result = await syncLocalDev(root, { runtimeDevPushes: true, ...o }, (m) => {
+      logs.push(m);
+    });
+    return { ...result, logs: logs.join("\n") };
+  }
+
+  /** Puts a package runner on PATH that records its arguments and exits `code`. */
+  function stubInstall(code: number): string {
+    const record = path.join(tmp("install-record"), "argv");
+    vi.stubEnv(
+      "PATH",
+      withBin(stubBin({ [PACKAGE_RUNNER]: `echo "$@" >> "${record}"\nexit ${code}` })),
+    );
+    return record;
+  }
+
+  it("equal: local dev matches origin/dev, nothing moves", async () => {
+    const { clone } = onFeature("local-equal");
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("equal");
+    expect(r.ahead).toBe(0);
+    expect(r.behind).toBe(0);
+    expect(r.line).toContain(`Local dev: level with origin/dev (${before.slice(0, 7)}`);
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("behind with the main checkout on another branch moves only the dev ref", async () => {
+    const { origin, clone } = onFeature("local-ref-only");
+    const head = sha(clone);
+    landOnDev(origin, { "src.txt": "landed\n" });
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(r.line).toContain("Local dev: synced to origin/dev (");
+    expect(devTip(clone)).toBe(devTip(origin));
+    expect(branchOf(clone)).toBe("feat/1-x");
+    expect(sha(clone)).toBe(head);
+    expect(read(clone, "src.txt")).toBe("code v0\n");
+    expect(git(clone, "status", "--porcelain").out).toBe("");
+  });
+
+  it("behind with the main checkout on dev fast-forwards and runs the frozen install", async () => {
+    const { origin, clone } = withOrigin("local-on-dev");
+    write(clone, "package.json", "{}\n");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    const record = stubInstall(0);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(r.installed).toBe(true);
+    expect(fs.readFileSync(record, "utf-8").trim()).toBe("install --frozen-lockfile");
+    expect(branchOf(clone)).toBe("dev");
+    expect(sha(clone)).toBe(devTip(origin));
+    expect(read(clone, "src.txt")).toBe("code v0\nlanded\n");
+  });
+
+  it("ahead: reports the count and a manual step, keeps local commits", async () => {
+    const { clone } = withOrigin("local-ahead");
+    commit(clone, { "one.txt": "1\n" }, "local one");
+    commit(clone, { "two.txt": "2\n" }, "local two");
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("ahead");
+    expect(r.ahead).toBe(2);
+    expect(r.behind).toBe(0);
+    expect(r.line).toContain("2 ahead of origin/dev");
+    expect(r.line).toContain("git log --oneline origin/dev..dev");
+    expect(r.line).toContain("bring local dev level by hand");
+    expect(r.line).not.toMatch(/git pull --rebase|git reset|git push/);
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("divergent: reports both counts and never moves", async () => {
+    const { origin, clone } = withOrigin("local-divergent");
+    commit(clone, { "one.txt": "1\n" }, "local one");
+    commit(clone, { "two.txt": "2\n" }, "local two");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("divergent");
+    expect(r.ahead).toBe(2);
+    expect(r.behind).toBe(1);
+    expect(r.line).toContain("2 ahead / 1 behind origin/dev (divergent)");
+    expect(r.line).toContain("git log --oneline origin/dev..dev");
+    expect(r.line).not.toMatch(/git pull --rebase|git reset|git push/);
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("a failed fetch reports unavailable: fetch-failed", async () => {
+    const { clone } = withOrigin("local-fetch-failed");
+    git(clone, "remote", "set-url", "origin", path.join(tmp("gone"), "no-such-repo"));
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("unavailable");
+    expect(r.reason).toBe("fetch-failed");
+    expect(r.line).toContain("fetching origin/dev failed");
+    expect(r.line).toContain("bkit branches sync-dev");
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("an open close PR reports pending and fetches nothing", async () => {
+    const { origin, clone } = withOrigin("local-pending");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    const tracked = sha(clone, "origin/dev");
+    const before = devTip(clone);
+
+    const r = await sync(clone, { pendingPr: 123 });
+
+    expect(r.state).toBe("pending");
+    expect(r.reason).toBe("close-pr-open");
+    expect(r.line).toContain("#123");
+    expect(sha(clone, "origin/dev")).toBe(tracked);
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("not-applicable for a runtime that cannot push dev and for a clone without local dev", async () => {
+    const cloud = onFeature("local-cloud");
+    landOnDev(cloud.origin, { "src.txt": "landed\n" });
+    const tracked = sha(cloud.clone, "origin/dev");
+
+    const noPush = await sync(cloud.clone, { runtimeDevPushes: false });
+
+    expect(noPush.state).toBe("not-applicable");
+    expect(noPush.reason).toBe("no-dev-push-runtime");
+    expect(sha(cloud.clone, "origin/dev")).toBe(tracked);
+    expect(devTip(cloud.clone)).toBe(tracked);
+
+    const bare = onFeature("local-no-dev");
+    expect(git(bare.clone, "branch", "-q", "-D", "dev").ok).toBe(true);
+
+    const noDev = await sync(bare.clone);
+
+    expect(noDev.state).toBe("not-applicable");
+    expect(noDev.reason).toBe("no-local-dev");
+    expect(git(bare.clone, "rev-parse", "-q", "--verify", "refs/heads/dev").ok).toBe(false);
+  });
+
+  it("targets the fetched origin/dev tip, not the landed SHA, and says the work landed", async () => {
+    const { origin, clone } = onFeature("local-target");
+    landOnDev(origin, { "src.txt": "our work\n" });
+    const landed = devTip(origin);
+    landOnDev(origin, { "src.txt": "a later landing\n" });
+
+    const r = await sync(clone, { landed });
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(devTip(clone)).toBe(devTip(origin));
+    expect(devTip(clone)).not.toBe(landed);
+    expect(r.line).toContain(`Your work landed on origin/dev (${landed.slice(0, 7)}`);
+  });
+
+  it("dev checked out in another worktree reports blocked: occupied", async () => {
+    const { origin, clone } = onFeature("local-occupied");
+    const other = path.join(tmp("local-occupied-wt"), "wt");
+    expect(git(clone, "worktree", "add", "-q", other, "dev").ok).toBe(true);
+    landOnDev(origin, { "src.txt": "landed\n" });
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("occupied");
+    expect(r.line).toContain(`dev is checked out in ${other}`);
+    expect(devTip(clone)).toBe(before);
+    expect(read(other, "src.txt")).toBe("code v0\n");
+    expect(git(other, "status", "--porcelain").out).toBe("");
+  });
+
+  it("an edit to a file the update changes reports blocked: edited-files and keeps the edit and index", async () => {
+    const { origin, clone } = withOrigin("local-edited");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "src.txt", "staged edit\n");
+    git(clone, "add", "src.txt");
+    write(clone, "src.txt", "working edit\n");
+    const index = git(clone, "ls-files", "-s").out;
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("edited-files");
+    expect(r.line).toContain("an uncommitted edit touches a file the update changes");
+    expect(devTip(clone)).toBe(before);
+    expect(read(clone, "src.txt")).toBe("working edit\n");
+    expect(git(clone, "ls-files", "-s").out).toBe(index);
+  });
+
+  it("an untracked file at a path the update adds reports blocked: edited-files", async () => {
+    const { origin, clone } = withOrigin("local-untracked");
+    landOnDev(origin, { "new.txt": "from dev\n" });
+    write(clone, "new.txt", "mine\n");
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("edited-files");
+    expect(read(clone, "new.txt")).toBe("mine\n");
+    expect(git(clone, "ls-files", "--", "new.txt").out).toBe("");
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("an edit to an unrelated file still fast-forwards and keeps the edit", async () => {
+    const { origin, clone } = withOrigin("local-unrelated-edit");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "docs/testing.md", "my edit\n");
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(sha(clone)).toBe(devTip(origin));
+    expect(read(clone, "src.txt")).toBe("code v0\nlanded\n");
+    expect(read(clone, "docs/testing.md")).toBe("my edit\n");
+    expect(git(clone, "diff", "--name-only").out).toBe("docs/testing.md");
+  });
+
+  it("a staged change to an unrelated file still fast-forwards and keeps the index", async () => {
+    const { origin, clone } = withOrigin("local-unrelated-staged");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "docs/testing.md", "my staged edit\n");
+    git(clone, "add", "docs/testing.md");
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(sha(clone)).toBe(devTip(origin));
+    expect(git(clone, "diff", "--cached", "--name-only").out).toBe("docs/testing.md");
+    expect(git(clone, "show", ":docs/testing.md").out).toBe("my staged edit");
+  });
+
+  it("a failed frozen install keeps fast-forwarded and names the re-run", async () => {
+    const { origin, clone } = withOrigin("local-install-failed");
+    write(clone, "package.json", "{}\n");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    stubInstall(1);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(r.installed).toBe(false);
+    expect(r.line).toContain("the dependency install failed");
+    expect(r.line).toContain(`${PACKAGE_RUNNER} install --frozen-lockfile`);
+    expect(sha(clone)).toBe(devTip(origin));
+    expect(fs.existsSync(path.join(clone, ".bkit/friction.jsonl"))).toBe(false);
+  });
+
+  it("an exception inside the sync reports unavailable: internal and does not throw", async () => {
+    const { origin, clone } = onFeature("local-internal");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    const before = devTip(clone);
+    fault.fetchThrows = true;
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("unavailable");
+    expect(r.reason).toBe("internal");
+    expect(r.line).toContain("internal error");
+    expect(r.logs).toContain("injected fetch fault");
+    // The stack, not only the message.
+    expect(r.logs).toMatch(/\n\s+at /);
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("the routine debug-on-dev wording counts the run's replayed commits", async () => {
+    const { origin, clone } = withOrigin("local-replayed");
+    for (const n of ["1", "2", "3"]) commit(clone, { [`${n}.txt`]: `${n}\n` }, `fix ${n}`);
+    landOnDev(origin, { "src.txt": "landed\n" });
+    const before = devTip(clone);
+
+    const r = await sync(clone, { replayedOwn: 3 });
+
+    expect(r.state).toBe("divergent");
+    expect(r.line).toContain("3 ahead / 1 behind origin/dev");
+    expect(r.line).toContain("the 3 are this run's own commits");
+    expect(r.line).toContain("expected after a debug run on dev");
+    expect(r.line).toContain("git log --oneline origin/dev..dev");
+    expect(r.line).not.toMatch(/git pull --rebase|git reset|git push/);
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("the routine failure-handover wording for edited-files", async () => {
+    const { origin, clone } = withOrigin("local-handover");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "src.txt", "record edit\n");
+
+    const r = await sync(clone, { routine: "failure-handover" });
+
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("edited-files");
+    expect(r.line).toContain("expected after a failure handover on dev");
+    expect(r.line).toContain("bkit branches sync-dev");
+    expect(read(clone, "src.txt")).toBe("record edit\n");
+  });
+
+  it("two concurrent syncs in one clone end level and never move dev backwards", async () => {
+    const { origin, clone } = onFeature("local-concurrent");
+    landOnDev(origin, { "src.txt": "first landing\n" });
+    const first = devTip(origin);
+    // A second landing, held on a side branch until both syncs are under way.
+    const writer = path.join(tmp("local-concurrent-writer"), "clone");
+    git(path.dirname(writer), "clone", "-q", "-b", "dev", origin, writer);
+    commit(writer, { "src.txt": "second landing\n" }, "second landing");
+    expect(git(writer, "push", "-q", "origin", "HEAD:refs/heads/next").ok).toBe(true);
+    const second = sha(writer);
+
+    // Just before the first sync moves `dev` (its fetch is done), the second landing reaches
+    // origin's dev and a second sync runs to the end in its own process.
+    const work = tmp("local-concurrent-work");
+    const script = path.join(work, "second-sync.mjs");
+    const moduleUrl = pathToFileURL(path.join(__dirname, "local-dev.ts")).href;
+    fs.writeFileSync(
+      script,
+      `import { syncLocalDev } from ${JSON.stringify(moduleUrl)};\n` +
+        `const r = await syncLocalDev(process.argv[2], { runtimeDevPushes: true }, () => {});\n` +
+        `process.stdout.write(JSON.stringify(r));\n`,
+    );
+    const loader = pathToFileURL(createRequire(import.meta.url).resolve("tsx")).href;
+    const marker = path.join(work, "interleaved");
+    const out = path.join(work, "second.json");
+    const shim = [
+      `case "$*" in`,
+      `  "fetch "*" . "*":refs/heads/dev")`,
+      `    if [ ! -e "${marker}" ]; then`,
+      `      : > "${marker}"`,
+      `      "${REAL_GIT}" -C "${origin}" update-ref refs/heads/dev refs/heads/next`,
+      `      "${process.execPath}" --import "${loader}" "${script}" "${clone}" > "${out}"`,
+      `    fi ;;`,
+      `esac`,
+      `exec "${REAL_GIT}" "$@"`,
+    ].join("\n");
+    vi.stubEnv("PATH", withBin(stubBin({ git: shim })));
+
+    const a = await sync(clone);
+
+    expect(fs.existsSync(marker)).toBe(true);
+    const b = JSON.parse(fs.readFileSync(out, "utf-8")) as { state: string };
+    expect(b.state).toBe("fast-forwarded");
+    expect(a.state).toBe("equal");
+    expect(devTip(clone)).toBe(second);
+    expect(devTip(clone)).not.toBe(first);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/local-dev.ts b/.bkit/core/engine/commands/workflow/local-dev.ts
new file mode 100644
index 000000000..a6b077b5b
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/local-dev.ts
@@ -0,0 +1,237 @@
+// local-dev.ts — bring local `dev` level with `origin/dev` after a landing, when a
+// fast-forward can do it safely, and say in one line what happened. It moves `dev`
+// forward only: local commits, the index, the working tree, the active branch and
+// other worktrees stay as they are.
+
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as path from "node:path";
+
+import { DEV, git, runGit } from "../lib.js";
+import { devRefRace, fetchDev, landBackoffMs, sleep } from "../land.js";
+import { COULD_NOT_RUN_EXIT_CODES, installCommand } from "../../shared/package-manager.js";
+import { TIMEOUTS } from "../../shared/timeouts.js";
+import { branchTree } from "./worktrees.js";
+
+const UPSTREAM = `origin/${DEV}`;
+const LOCAL_REF = `refs/heads/${DEV}`;
+const UPSTREAM_REF = `refs/remotes/${UPSTREAM}`;
+
+export type LocalDevState =
+  | "equal"
+  | "fast-forwarded"
+  | "ahead"
+  | "divergent"
+  | "blocked"
+  | "unavailable"
+  | "pending"
+  | "not-applicable";
+
+export type LocalDevReason =
+  | "occupied"
+  | "edited-files"
+  | "git-refused"
+  | "fetch-failed"
+  | "internal"
+  | "close-pr-open"
+  | "no-local-dev"
+  | "no-dev-push-runtime";
+
+export interface LocalDevSync {
+  state: LocalDevState;
+  reason: LocalDevReason | null;
+  /** Commits local `dev` has that the fetched tip lacks; null when not counted. */
+  ahead: number | null;
+  /** Commits the fetched tip had that local `dev` lacked; null when not counted. */
+  behind: number | null;
+  /** Local `dev` before the sync. */
+  from: string | null;
+  /** Local `dev` after the sync. */
+  to: string | null;
+  /** The fetched `origin/dev` tip. */
+  target: string | null;
+  /** The frozen install: true, false (failed), null (not run). */
+  installed: boolean | null;
+  line: string;
+}
+
+export interface LocalDevOptions {
+  runtimeDevPushes: boolean;
+  /** An open close PR still holds the landing. */
+  pendingPr?: number;
+  /** The commit the caller landed on `origin/dev`. */
+  landed?: string;
+  /** How many of the run's own commits are on `origin/dev` as copies. */
+  replayedOwn?: number;
+  routine?: "failure-handover";
+  /** The caller fetched `origin/dev` successfully after its landing. */
+  fetched?: boolean;
+}
+
+/** Fetch `origin/dev`, retrying while another git process holds the ref. */
+async function fetched(root: string): Promise<boolean> {
+  for (let attempt = 1; ; attempt++) {
+    const res = fetchDev(root);
+    if (res.ok) return true;
+    if (attempt >= TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS || !devRefRace(res.stderr)) return false;
+    await sleep(landBackoffMs(attempt));
+  }
+}
+
+/** Frozen install in the main checkout: false (logged) when it failed or could not run, null when there is nothing to install. */
+export function install(root: string, log: (message: string) => void): boolean | null {
+  if (!fs.existsSync(path.join(root, "package.json"))) return null;
+  const argv = installCommand({ frozen: true });
+  const res = spawnSync(argv[0]!, argv.slice(1), { cwd: root, stdio: "ignore" });
+  if (res.status === 0) return true;
+  const couldNotRun = res.error !== undefined || COULD_NOT_RUN_EXIT_CODES.has(res.status ?? -1);
+  log(
+    couldNotRun
+      ? `${argv.join(" ")} could not run — dependencies not installed`
+      : `${argv.join(" ")} exited ${String(res.status)} — dependency install failed`,
+  );
+  return false;
+}
+
+const short = (sha: string | null) => sha?.slice(0, 7) ?? "";
+
+/** The one sentence a workflow shows; it names no command that rewrites or publishes history. */
+function lineFor(r: Omit<LocalDevSync, "line">, o: LocalDevOptions, holder?: string): string {
+  const see = `git log --oneline ${UPSTREAM}..${DEV}`;
+  const level = `bring local ${DEV} level by hand`;
+  const rerun = "bkit branches sync-dev";
+  switch (r.state) {
+    case "equal":
+      return `Local ${DEV}: level with ${UPSTREAM} (${short(r.to)}).`;
+    case "fast-forwarded": {
+      const synced = `Local ${DEV}: synced to ${UPSTREAM} (${short(r.to)})`;
+      return r.installed === false
+        ? `${synced}, but the dependency install failed — run the frozen install by hand: ${installCommand({ frozen: true }).join(" ")}.`
+        : `${synced}.`;
+    }
+    case "ahead":
+      return `Local ${DEV}: not moved — ${r.ahead} ahead of ${UPSTREAM}. See them with ${see}, then ${level}.`;
+    case "divergent":
+      return o.replayedOwn === r.ahead
+        ? `Local ${DEV}: ${r.ahead} ahead / ${r.behind} behind ${UPSTREAM} — the ${r.ahead} are this run's own commits, already on GitHub as copies (expected after a debug run on ${DEV}). See them with ${see}, then ${level}.`
+        : `Local ${DEV}: not moved — ${r.ahead} ahead / ${r.behind} behind ${UPSTREAM} (divergent). See the local-only commits with ${see}, then ${level}.`;
+    case "blocked": {
+      const notMoved = `Local ${DEV}: not moved — ${r.behind} behind;`;
+      if (r.reason === "occupied")
+        return `${notMoved} ${DEV} is checked out in ${holder}. Run ${rerun} there or after it is free.`;
+      if (r.reason !== "edited-files")
+        return `${notMoved} git refused the fast-forward. Run ${rerun} to see why.`;
+      return o.routine === "failure-handover"
+        ? `Local ${DEV}: not moved — the failure record's edits touch files the update changes (expected after a failure handover on ${DEV}). Run ${rerun} once they are committed or moved.`
+        : `${notMoved} an uncommitted edit touches a file the update changes. Commit or move it, then run ${rerun}.`;
+    }
+    case "pending":
+      return `Local ${DEV}: not checked — landing pending on close PR #${o.pendingPr}; run ${rerun} after it merges.`;
+    case "unavailable":
+      return r.reason === "fetch-failed"
+        ? `Local ${DEV}: not checked — fetching ${UPSTREAM} failed; run ${rerun}.`
+        : `Local ${DEV}: not checked — the sync hit an internal error (logged); run ${rerun}.`;
+    case "not-applicable":
+      return r.reason === "no-local-dev"
+        ? `Local ${DEV}: not applicable — this clone has no local ${DEV} branch.`
+        : `Local ${DEV}: not applicable — this runtime does not push ${DEV}.`;
+  }
+}
+
+function report(
+  o: LocalDevOptions,
+  state: LocalDevState,
+  rest: Partial<Omit<LocalDevSync, "state" | "line">> = {},
+  holder?: string,
+): LocalDevSync {
+  const r = {
+    state,
+    reason: null,
+    ahead: null,
+    behind: null,
+    from: null,
+    to: null,
+    target: null,
+    installed: null,
+    ...rest,
+  };
+  const prefix =
+    o.landed === undefined ? "" : `Your work landed on ${UPSTREAM} (${short(o.landed)}). `;
+  return { ...r, line: `${prefix}${lineFor(r, o, holder)}` };
+}
+
+/** True when an uncommitted or untracked file of the main checkout is one the move changes. */
+function editsInTheWay(root: string, from: string, target: string): boolean {
+  const paths = (args: string[]) => (git(root, args) ?? "").split("\n").filter((p) => p !== "");
+  const changed = new Set(paths(["diff", "--name-only", "--no-renames", from, target]));
+  return [
+    ...paths(["diff", "--name-only", "--no-renames", "HEAD"]),
+    ...paths(["ls-files", "--others", "--exclude-standard"]),
+  ].some((p) => changed.has(p));
+}
+
+/** Fetch, count and move local `dev` from `from`. */
+async function bringLevel(
+  root: string,
+  from: string,
+  o: LocalDevOptions,
+  log: (message: string) => void,
+): Promise<LocalDevSync> {
+  const unfetched = () => report(o, "unavailable", { reason: "fetch-failed", from, to: from });
+  if (o.fetched !== true && !(await fetched(root))) return unfetched();
+  const target = git(root, ["rev-parse", "-q", "--verify", UPSTREAM_REF]);
+  if (target === null) return unfetched();
+  const counts = git(root, ["rev-list", "--left-right", "--count", `${from}...${target}`]);
+  if (counts === null) {
+    log(`warning: local ${DEV} sync could not count ${from}...${target}`);
+    return report(o, "unavailable", { reason: "internal", from, to: from, target });
+  }
+  const [ahead, behind] = counts.split(/\s+/).map(Number) as [number, number];
+  const seen = { ahead, behind, from, to: from, target };
+  if (ahead > 0) return report(o, behind > 0 ? "divergent" : "ahead", seen);
+  if (behind === 0) return report(o, "equal", seen);
+
+  const onDev = git(root, ["symbolic-ref", "-q", "--short", "HEAD"]) === DEV;
+  const moved = onDev
+    ? runGit(root, ["merge", "--ff-only", "-q", target])
+    : runGit(root, ["fetch", "-q", ".", `${target}:${LOCAL_REF}`]);
+  const to = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]) ?? from;
+  if (moved.ok) {
+    const installed = onDev ? install(root, log) : null;
+    return report(o, "fast-forwarded", { ...seen, to, installed });
+  }
+
+  // A parallel sync may have moved `dev` to or past the target in the meantime.
+  const isAncestor = (a: string, b: string) =>
+    runGit(root, ["merge-base", "--is-ancestor", a, b]).ok;
+  if (isAncestor(target, to) && isAncestor(to, UPSTREAM_REF))
+    return report(o, "equal", { ...seen, ahead: 0, behind: 0, to });
+  const holder = onDev ? null : branchTree(root, DEV);
+  if (holder !== null) return report(o, "blocked", { ...seen, to, reason: "occupied" }, holder);
+  const reason = onDev && editsInTheWay(root, from, target) ? "edited-files" : "git-refused";
+  return report(o, "blocked", { ...seen, to, reason });
+}
+
+/**
+ * Fast-forward local `dev` to the fetched `origin/dev` when it is only behind:
+ * `merge --ff-only` when the main checkout `root` is on `dev`, followed by a
+ * frozen install, else the ref alone. Nothing is checked out or pushed. Every
+ * outcome is a result, so it never changes a caller's exit code.
+ */
+export async function syncLocalDev(
+  root: string,
+  o: LocalDevOptions,
+  log: (message: string) => void,
+): Promise<LocalDevSync> {
+  if (o.pendingPr !== undefined) return report(o, "pending", { reason: "close-pr-open" });
+  if (!o.runtimeDevPushes) return report(o, "not-applicable", { reason: "no-dev-push-runtime" });
+  const from = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]);
+  if (from === null) return report(o, "not-applicable", { reason: "no-local-dev" });
+  try {
+    return await bringLevel(root, from, o, log);
+  } catch (err) {
+    const detail = err instanceof Error ? (err.stack ?? err.message) : String(err);
+    log(`warning: local ${DEV} sync hit an internal error: ${detail}`);
+    return report(o, "unavailable", { reason: "internal", from });
+  }
+}
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index c749b76ef..c168b6819 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -2028,6 +2028,16 @@ function onlyJournalRows(wt: string, fid: string, dirty: string[]): boolean {
   return journal !== null && journal.size === 1 && journal.has(path.relative(wt, statusFile));
 }
 
+/** The checkout that has `branch` checked out, or null, also when git cannot list them. */
+export function branchTree(root: string, branch: string): string | null {
+  for (const block of (git(root, ["worktree", "list", "--porcelain"]) ?? "").split("\n\n")) {
+    const lines = block.split("\n");
+    if (lines.includes(`branch refs/heads/${branch}`))
+      return lines.find((l) => l.startsWith("worktree "))?.slice("worktree ".length) ?? null;
+  }
+  return null;
+}
+
 /** The worktree (main checkout included) with `branch` checked out, else null. */
 export function worktreeHolding(root: string, branch: string): string | null {
   const result = cleanupRead(root, ["worktree", "list", "--porcelain"]);
diff --git a/.bkit/core/engine/shared/timeouts.ts b/.bkit/core/engine/shared/timeouts.ts
index a0de8014d..cc9ae255e 100644
--- a/.bkit/core/engine/shared/timeouts.ts
+++ b/.bkit/core/engine/shared/timeouts.ts
@@ -18,6 +18,8 @@ export const TIMEOUTS = {
   LAND_BACKOFF_START_S: 2,
   /** Longest single wait between landing retries, in seconds. */
   LAND_BACKOFF_CAP_S: 30,
+  /** Tries at the `origin/dev` fetch of a local `dev` sync while another git process holds the ref. */
+  LOCAL_DEV_FETCH_ATTEMPTS: 3,
   /** Seconds a registry answer for the newest published bkit is reused before asking again. */
   BKIT_LATEST_CACHE_S: 86400,
   /** Seconds a failed registry lookup is remembered, so an offline run does not wait on every call. */
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7c93d9c12..5ece6337e 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -6,3 +6,5 @@
 {"schema":3,"ts":1798598089003,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":3,"lastConfirmed":1798598089003}
 {"schema":3,"ts":1798598151164,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":47,"lastConfirmed":1798598151164}
 {"schema":3,"ts":1798600069229,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":4,"lastConfirmed":1798600069229}
+{"schema":3,"ts":1798600444371,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":5,"lastConfirmed":1798600444371}
+{"schema":3,"ts":1798601933300,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":6,"lastConfirmed":1798601933300}
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index ac17c4c43..30f563f33 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -26,6 +26,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { TIMEOUTS } from "../../shared/timeouts.js";
 import { schedule as scheduleDiskPrune } from "./disk.js";
 import { activeRecord, bookPathspecs, checkOnlyBookkeeping, commitBookkeeping, gitRaw, markRecordPushed, nulList, recordOnBranch, } from "./ledgers.js";
+import { install } from "./local-dev.js";
 import { releaseLock, resolveMonth, workflowLockPath } from "./locks.js";
 import { appendTestSpan, testsLockStatus, underTestsLock } from "./junit.js";
 import { EXIT_BASE_NOT_DEV, FORCE_BUILD, closeTransportRow, crossCheckRows, mergePr, openPrFor, probePr, } from "./prs.js";
@@ -37,8 +38,8 @@ import { defaultRange } from "./feature-base.js";
 import { branchFid, stepBase } from "./step-base.js";
 import { readRuns, readStatusRows, readStatusRowsAt } from "./status.js";
 import { declaredName, testSource } from "./test-blocks.js";
-import { EXIT_REFUSED as EXIT_SHIP_INELIGIBLE, addAllButCopied, assertShipEligible, copyExcludes, devBase, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, resolveFeatureWorktree, worktreeDir, } from "./worktrees.js";
-import { COULD_NOT_RUN_EXIT_CODES, LOCKFILE_REGENERATE, installCommand, scriptCommand, } from "../../shared/package-manager.js";
+import { EXIT_REFUSED as EXIT_SHIP_INELIGIBLE, addAllButCopied, assertShipEligible, branchTree, copyExcludes, devBase, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, resolveFeatureWorktree, worktreeDir, } from "./worktrees.js";
+import { LOCKFILE_REGENERATE, scriptCommand } from "../../shared/package-manager.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { str } from "./status.js";
 const REMOTE = "origin";
@@ -2551,25 +2552,11 @@ function syncDevVerb(ctx) {
     }
     const devLocal = fastForwardDev(root, git(root, ["rev-parse", UPSTREAM]) ?? "", ctx.log);
     const branch = currentBranch(root);
-    const installed = branch === DEV && devLocal === "fast-forwarded" ? install(ctx, root) : null;
+    const installed = branch === DEV && devLocal === "fast-forwarded" ? install(root, ctx.log) : null;
     maybePruneDisk(root, ctx.log);
     ctx.emit({ devLocal, branch, installed });
     return installed === false ? EXIT_INSTALL_FAILED : EXIT.OK;
 }
-/** Frozen install in the main checkout: false (logged) when it failed or could not run, null when there is nothing to install. */
-function install(ctx, root) {
-    if (!fs.existsSync(path.join(root, "package.json")))
-        return null;
-    const argv = installCommand({ frozen: true });
-    const res = spawnSync(argv[0], argv.slice(1), { cwd: root, stdio: "ignore" });
-    if (res.status === 0)
-        return true;
-    const couldNotRun = res.error !== undefined || COULD_NOT_RUN_EXIT_CODES.has(res.status ?? -1);
-    ctx.log(couldNotRun
-        ? `${argv.join(" ")} could not run — dependencies not installed`
-        : `${argv.join(" ")} exited ${String(res.status)} — dependency install failed`);
-    return false;
-}
 // ---------------------------------------------------------------------------
 // land (design / plan close)
 // ---------------------------------------------------------------------------
@@ -2728,15 +2715,6 @@ async function landDirect(ctx, root, o) {
             throw new Stop(EXIT_PUSH_FAILED, `dev moved before each of ${res.attempts} pushes — nothing landed; ${o.branch} and its worktree kept; re-run the land`);
     }
 }
-/** The checkout that has `branch` checked out, or null. */
-function branchTree(root, branch) {
-    for (const block of (git(root, ["worktree", "list", "--porcelain"]) ?? "").split("\n\n")) {
-        const lines = block.split("\n");
-        if (lines.includes(`branch refs/heads/${branch}`))
-            return lines.find((l) => l.startsWith("worktree "))?.slice("worktree ".length) ?? null;
-    }
-    return null;
-}
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
  * the checkout holding it and push, so the PR carries dev's ledger rows. GitHub's
diff --git a/dist/commands/workflow/local-dev.js b/dist/commands/workflow/local-dev.js
new file mode 100644
index 000000000..2f47d5567
--- /dev/null
+++ b/dist/commands/workflow/local-dev.js
@@ -0,0 +1,168 @@
+// local-dev.ts — bring local `dev` level with `origin/dev` after a landing, when a
+// fast-forward can do it safely, and say in one line what happened. It moves `dev`
+// forward only: local commits, the index, the working tree, the active branch and
+// other worktrees stay as they are.
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as path from "node:path";
+import { DEV, git, runGit } from "../lib.js";
+import { devRefRace, fetchDev, landBackoffMs, sleep } from "../land.js";
+import { COULD_NOT_RUN_EXIT_CODES, installCommand } from "../../shared/package-manager.js";
+import { TIMEOUTS } from "../../shared/timeouts.js";
+import { branchTree } from "./worktrees.js";
+const UPSTREAM = `origin/${DEV}`;
+const LOCAL_REF = `refs/heads/${DEV}`;
+const UPSTREAM_REF = `refs/remotes/${UPSTREAM}`;
+/** Fetch `origin/dev`, retrying while another git process holds the ref. */
+async function fetched(root) {
+    for (let attempt = 1;; attempt++) {
+        const res = fetchDev(root);
+        if (res.ok)
+            return true;
+        if (attempt >= TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS || !devRefRace(res.stderr))
+            return false;
+        await sleep(landBackoffMs(attempt));
+    }
+}
+/** Frozen install in the main checkout: false (logged) when it failed or could not run, null when there is nothing to install. */
+export function install(root, log) {
+    if (!fs.existsSync(path.join(root, "package.json")))
+        return null;
+    const argv = installCommand({ frozen: true });
+    const res = spawnSync(argv[0], argv.slice(1), { cwd: root, stdio: "ignore" });
+    if (res.status === 0)
+        return true;
+    const couldNotRun = res.error !== undefined || COULD_NOT_RUN_EXIT_CODES.has(res.status ?? -1);
+    log(couldNotRun
+        ? `${argv.join(" ")} could not run — dependencies not installed`
+        : `${argv.join(" ")} exited ${String(res.status)} — dependency install failed`);
+    return false;
+}
+const short = (sha) => sha?.slice(0, 7) ?? "";
+/** The one sentence a workflow shows; it names no command that rewrites or publishes history. */
+function lineFor(r, o, holder) {
+    const see = `git log --oneline ${UPSTREAM}..${DEV}`;
+    const level = `bring local ${DEV} level by hand`;
+    const rerun = "bkit branches sync-dev";
+    switch (r.state) {
+        case "equal":
+            return `Local ${DEV}: level with ${UPSTREAM} (${short(r.to)}).`;
+        case "fast-forwarded": {
+            const synced = `Local ${DEV}: synced to ${UPSTREAM} (${short(r.to)})`;
+            return r.installed === false
+                ? `${synced}, but the dependency install failed — run the frozen install by hand: ${installCommand({ frozen: true }).join(" ")}.`
+                : `${synced}.`;
+        }
+        case "ahead":
+            return `Local ${DEV}: not moved — ${r.ahead} ahead of ${UPSTREAM}. See them with ${see}, then ${level}.`;
+        case "divergent":
+            return o.replayedOwn === r.ahead
+                ? `Local ${DEV}: ${r.ahead} ahead / ${r.behind} behind ${UPSTREAM} — the ${r.ahead} are this run's own commits, already on GitHub as copies (expected after a debug run on ${DEV}). See them with ${see}, then ${level}.`
+                : `Local ${DEV}: not moved — ${r.ahead} ahead / ${r.behind} behind ${UPSTREAM} (divergent). See the local-only commits with ${see}, then ${level}.`;
+        case "blocked": {
+            const notMoved = `Local ${DEV}: not moved — ${r.behind} behind;`;
+            if (r.reason === "occupied")
+                return `${notMoved} ${DEV} is checked out in ${holder}. Run ${rerun} there or after it is free.`;
+            if (r.reason !== "edited-files")
+                return `${notMoved} git refused the fast-forward. Run ${rerun} to see why.`;
+            return o.routine === "failure-handover"
+                ? `Local ${DEV}: not moved — the failure record's edits touch files the update changes (expected after a failure handover on ${DEV}). Run ${rerun} once they are committed or moved.`
+                : `${notMoved} an uncommitted edit touches a file the update changes. Commit or move it, then run ${rerun}.`;
+        }
+        case "pending":
+            return `Local ${DEV}: not checked — landing pending on close PR #${o.pendingPr}; run ${rerun} after it merges.`;
+        case "unavailable":
+            return r.reason === "fetch-failed"
+                ? `Local ${DEV}: not checked — fetching ${UPSTREAM} failed; run ${rerun}.`
+                : `Local ${DEV}: not checked — the sync hit an internal error (logged); run ${rerun}.`;
+        case "not-applicable":
+            return r.reason === "no-local-dev"
+                ? `Local ${DEV}: not applicable — this clone has no local ${DEV} branch.`
+                : `Local ${DEV}: not applicable — this runtime does not push ${DEV}.`;
+    }
+}
+function report(o, state, rest = {}, holder) {
+    const r = {
+        state,
+        reason: null,
+        ahead: null,
+        behind: null,
+        from: null,
+        to: null,
+        target: null,
+        installed: null,
+        ...rest,
+    };
+    const prefix = o.landed === undefined ? "" : `Your work landed on ${UPSTREAM} (${short(o.landed)}). `;
+    return { ...r, line: `${prefix}${lineFor(r, o, holder)}` };
+}
+/** True when an uncommitted or untracked file of the main checkout is one the move changes. */
+function editsInTheWay(root, from, target) {
+    const paths = (args) => (git(root, args) ?? "").split("\n").filter((p) => p !== "");
+    const changed = new Set(paths(["diff", "--name-only", "--no-renames", from, target]));
+    return [
+        ...paths(["diff", "--name-only", "--no-renames", "HEAD"]),
+        ...paths(["ls-files", "--others", "--exclude-standard"]),
+    ].some((p) => changed.has(p));
+}
+/** Fetch, count and move local `dev` from `from`. */
+async function bringLevel(root, from, o, log) {
+    const unfetched = () => report(o, "unavailable", { reason: "fetch-failed", from, to: from });
+    if (o.fetched !== true && !(await fetched(root)))
+        return unfetched();
+    const target = git(root, ["rev-parse", "-q", "--verify", UPSTREAM_REF]);
+    if (target === null)
+        return unfetched();
+    const counts = git(root, ["rev-list", "--left-right", "--count", `${from}...${target}`]);
+    if (counts === null) {
+        log(`warning: local ${DEV} sync could not count ${from}...${target}`);
+        return report(o, "unavailable", { reason: "internal", from, to: from, target });
+    }
+    const [ahead, behind] = counts.split(/\s+/).map(Number);
+    const seen = { ahead, behind, from, to: from, target };
+    if (ahead > 0)
+        return report(o, behind > 0 ? "divergent" : "ahead", seen);
+    if (behind === 0)
+        return report(o, "equal", seen);
+    const onDev = git(root, ["symbolic-ref", "-q", "--short", "HEAD"]) === DEV;
+    const moved = onDev
+        ? runGit(root, ["merge", "--ff-only", "-q", target])
+        : runGit(root, ["fetch", "-q", ".", `${target}:${LOCAL_REF}`]);
+    const to = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]) ?? from;
+    if (moved.ok) {
+        const installed = onDev ? install(root, log) : null;
+        return report(o, "fast-forwarded", { ...seen, to, installed });
+    }
+    // A parallel sync may have moved `dev` to or past the target in the meantime.
+    const isAncestor = (a, b) => runGit(root, ["merge-base", "--is-ancestor", a, b]).ok;
+    if (isAncestor(target, to) && isAncestor(to, UPSTREAM_REF))
+        return report(o, "equal", { ...seen, ahead: 0, behind: 0, to });
+    const holder = onDev ? null : branchTree(root, DEV);
+    if (holder !== null)
+        return report(o, "blocked", { ...seen, to, reason: "occupied" }, holder);
+    const reason = onDev && editsInTheWay(root, from, target) ? "edited-files" : "git-refused";
+    return report(o, "blocked", { ...seen, to, reason });
+}
+/**
+ * Fast-forward local `dev` to the fetched `origin/dev` when it is only behind:
+ * `merge --ff-only` when the main checkout `root` is on `dev`, followed by a
+ * frozen install, else the ref alone. Nothing is checked out or pushed. Every
+ * outcome is a result, so it never changes a caller's exit code.
+ */
+export async function syncLocalDev(root, o, log) {
+    if (o.pendingPr !== undefined)
+        return report(o, "pending", { reason: "close-pr-open" });
+    if (!o.runtimeDevPushes)
+        return report(o, "not-applicable", { reason: "no-dev-push-runtime" });
+    const from = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]);
+    if (from === null)
+        return report(o, "not-applicable", { reason: "no-local-dev" });
+    try {
+        return await bringLevel(root, from, o, log);
+    }
+    catch (err) {
+        const detail = err instanceof Error ? (err.stack ?? err.message) : String(err);
+        log(`warning: local ${DEV} sync hit an internal error: ${detail}`);
+        return report(o, "unavailable", { reason: "internal", from });
+    }
+}
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index fbffd2094..e2102e280 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -1780,6 +1780,15 @@ function onlyJournalRows(wt, fid, dirty) {
     const journal = journalRowsAppended(wt, statusFile);
     return journal !== null && journal.size === 1 && journal.has(path.relative(wt, statusFile));
 }
+/** The checkout that has `branch` checked out, or null, also when git cannot list them. */
+export function branchTree(root, branch) {
+    for (const block of (git(root, ["worktree", "list", "--porcelain"]) ?? "").split("\n\n")) {
+        const lines = block.split("\n");
+        if (lines.includes(`branch refs/heads/${branch}`))
+            return lines.find((l) => l.startsWith("worktree "))?.slice("worktree ".length) ?? null;
+    }
+    return null;
+}
 /** The worktree (main checkout included) with `branch` checked out, else null. */
 export function worktreeHolding(root, branch) {
     const result = cleanupRead(root, ["worktree", "list", "--porcelain"]);
diff --git a/dist/shared/timeouts.js b/dist/shared/timeouts.js
index 5c4f37fef..c5f6fe6bc 100644
--- a/dist/shared/timeouts.js
+++ b/dist/shared/timeouts.js
@@ -17,6 +17,8 @@ export const TIMEOUTS = {
     LAND_BACKOFF_START_S: 2,
     /** Longest single wait between landing retries, in seconds. */
     LAND_BACKOFF_CAP_S: 30,
+    /** Tries at the `origin/dev` fetch of a local `dev` sync while another git process holds the ref. */
+    LOCAL_DEV_FETCH_ATTEMPTS: 3,
     /** Seconds a registry answer for the newest published bkit is reused before asking again. */
     BKIT_LATEST_CACHE_S: 86400,
     /** Seconds a failed registry lookup is remembered, so an offline run does not wait on every call. */
diff --git a/docs/observability.md b/docs/observability.md
index 567138269..d348f1b29 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -114,6 +114,13 @@ A `bkit` command that fails before any write prints a structured error with `eff
 
 One prefix per verb / subsystem, named for module, not phase: `[bkit-install]` · `[bkit-check]` · `[bkit-doctor]` · `[bkit-status]` · `[bkit-upgrade]` · `[bkit-uninstall]` · `[bkit-modules]` · `[bkit-placeholders]` · `[bkit-status-holes]` · `[bkit-instructions]` · `[bkit-grammar]` · `[bkit-comply]` · `[bkit-harvest]` · `[bkit-analysis]` · `[bkit-telemetry]` · `[bkit-roadmap]`. Workflow commands log as `[bkit-<noun>]` on stderr (`[bkit-locks]`, `[bkit-worktrees]`, `[bkit-runs]`, `[bkit-ledgers]`, `[bkit-review]`, …); their stdout is one output object (text by default, one JSON line under `--json`), never a log line. New prefix only alongside new module or command noun; else reuse owning module's prefix.
 
+### Local dev sync lines
+
+The local `dev` sync (`commands/workflow/local-dev.ts`) logs under the calling command's prefix (`[bkit-branches]`, `[bkit-workflows]`, `[bkit-roadmap]`, `[bkit-runs]`). Canonical grep patterns:
+
+- `Local dev:` — the result sentence, in the output's `localDev.line` and wherever a command logs it.
+- `local dev sync` — `warning: local dev sync hit an internal error: {stack}`, or `warning: local dev sync could not count {from}...{target}`; the command's exit code is unchanged.
+
 ### `[bkit-decisions]` prefix
 
 Decision pause engine (`commands/workflow/decisions.ts`). Canonical stderr grep patterns:
