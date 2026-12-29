diff --git a/.bkit/cli.md b/.bkit/cli.md
index f89a834fe..88d96a364 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -88,7 +88,7 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 | `parse` | workflow | **`--prompt-file`** `--workflow` | Read an explicitly named or existing branch from the session prompt. |
 | `sync` | workflow | `--feature-state` `--month` `--reconcile-feature` `--head` `--merge` `--target` `--merge-docs` `--fid` `--file` `--sentinel` | Fetch origin/dev; report whether it is an ancestor of HEAD (Path A/B) and how far docs/ and the ledgers are behind; optionally merge it in. |
 | `regenerate` | workflow | `--fid` `--attempt` `--file` | Run a declared bkit:generate on the feature branch and commit only the paths it changed (ship Step 10's fix round). |
-| `push` | workflow | **`--mode`** `--set-upstream` `--ahead-of` `--commit` `--label` `--file` `--workflow` `--require-ci` `--open-pr` `--fid` | Push the current branch with exactly one git push: plain for dev/main, --force-with-lease otherwise; when the pre-push hook's lock status file says so, 81 tests lock held, 4 tests lock refused the run or stopped it at the hold limit. |
+| `push` | workflow | **`--mode`** `--set-upstream` `--ahead-of` `--commit` `--label` `--file` `--workflow` `--require-ci` `--open-pr` `--fid` | Push the current branch with exactly one git push: plain for dev/main, --force-with-lease otherwise; when the pre-push hook's lock status file says so, 81 tests lock held or push gate gave up on load, 4 tests lock refused the run or stopped it at the hold limit. |
 | `fast-forward` | workflow | **`--onto`** | Fetch a remote branch and fast-forward the checkout onto it; refuse when diverged. |
 | `scan-diff` | by hand | `--base` `--since-step` `--file` `--paths` `--marker` `--code` `--disabled-tests` `--expect-none` | Exit 0 when the branch's diff from --base matches (paths, an added marker line, a source change, or a disabled test); 1 when not — --disabled-tests turns that round: 1 when a test was disabled or lost an assertion, 0 when none was. |
 | `force-build` | workflow | **`--fid`** **`--file`** **`--workflow`** `--label` `--open-pr` `--title-set` | Force a full CI build: put [force build] on the open PR's title, then push an empty marker commit (once per run). |
@@ -396,10 +396,10 @@ Run the deepest declared local gate, or one test file to record a red and audit

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `base` | workflow | `--log` `--file` `--workflow` `--out` `--diagnose` | Check whether the failing tests of a red gate also fail on the commit the branch started from, and with --diagnose compare an unambiguous failed local gate's captured original cases once on verified unchanged source without changing the formal verdict; exit 0 for every verdict. |
-| `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
+| `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
 | `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits. |
-| `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
+| `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
 | `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers. |
 | `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index f5ddd104b..eea1b4851 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -88,7 +88,7 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 | `parse` | workflow | **`--prompt-file`** `--workflow` | Read an explicitly named or existing branch from the session prompt. |
 | `sync` | workflow | `--feature-state` `--month` `--reconcile-feature` `--head` `--merge` `--target` `--merge-docs` `--fid` `--file` `--sentinel` | Fetch origin/dev; report whether it is an ancestor of HEAD (Path A/B) and how far docs/ and the ledgers are behind; optionally merge it in. |
 | `regenerate` | workflow | `--fid` `--attempt` `--file` | Run a declared bkit:generate on the feature branch and commit only the paths it changed (ship Step 10's fix round). |
-| `push` | workflow | **`--mode`** `--set-upstream` `--ahead-of` `--commit` `--label` `--file` `--workflow` `--require-ci` `--open-pr` `--fid` | Push the current branch with exactly one git push: plain for dev/main, --force-with-lease otherwise; when the pre-push hook's lock status file says so, 81 tests lock held, 4 tests lock refused the run or stopped it at the hold limit. |
+| `push` | workflow | **`--mode`** `--set-upstream` `--ahead-of` `--commit` `--label` `--file` `--workflow` `--require-ci` `--open-pr` `--fid` | Push the current branch with exactly one git push: plain for dev/main, --force-with-lease otherwise; when the pre-push hook's lock status file says so, 81 tests lock held or push gate gave up on load, 4 tests lock refused the run or stopped it at the hold limit. |
 | `fast-forward` | workflow | **`--onto`** | Fetch a remote branch and fast-forward the checkout onto it; refuse when diverged. |
 | `scan-diff` | by hand | `--base` `--since-step` `--file` `--paths` `--marker` `--code` `--disabled-tests` `--expect-none` | Exit 0 when the branch's diff from --base matches (paths, an added marker line, a source change, or a disabled test); 1 when not — --disabled-tests turns that round: 1 when a test was disabled or lost an assertion, 0 when none was. |
 | `force-build` | workflow | **`--fid`** **`--file`** **`--workflow`** `--label` `--open-pr` `--title-set` | Force a full CI build: put [force build] on the open PR's title, then push an empty marker commit (once per run). |
@@ -396,10 +396,10 @@ Run the deepest declared local gate, or one test file to record a red and audit

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `base` | workflow | `--log` `--file` `--workflow` `--out` `--diagnose` | Check whether the failing tests of a red gate also fail on the commit the branch started from, and with --diagnose compare an unambiguous failed local gate's captured original cases once on verified unchanged source without changing the formal verdict; exit 0 for every verdict. |
-| `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
+| `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
 | `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits. |
-| `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
+| `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
 | `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers. |
 | `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
diff --git a/.bkit/core/engine/commands/ci/push-gate.ts b/.bkit/core/engine/commands/ci/push-gate.ts
index 9cfbcdbe9..e3e90d27e 100644
--- a/.bkit/core/engine/commands/ci/push-gate.ts
+++ b/.bkit/core/engine/commands/ci/push-gate.ts
@@ -8,7 +8,7 @@ import { readPackageJson } from "../../shared/package-json.js";
 import { scriptCommand } from "../../shared/package-manager.js";
 import { EXIT, git, LOCK_STATUS_FILE_ENV, outboxRoot, runGit } from "../lib.js";
 import { pidAlive } from "../workflow/disk.js";
-import { type LockedRun, runGateUnderLock } from "../workflow/junit.js";
+import { BKIT_LOAD_CHECKED, type LockedRun, runGateUnderLock } from "../workflow/junit.js";
 
 const UNIT = "bkit:gate:static-unit";
 const INTEGRATION = "bkit:gate:static-unit-integration";
@@ -158,14 +158,19 @@ export function runWithReceipt(
  * proof. A tests-lock wait (the lock wrapper gave up, exit 75) leaves the receipt and its
  * markers as they were, and its status file is handed on to a caller that asked for one.
  */
-export function runPushGate(cwd: string, gate: string, log: (message: string) => void): number {
+export function runPushGate(
+  cwd: string,
+  gate: string,
+  log: (message: string) => void,
+  opts: { skipLoadCheck?: boolean } = {},
+): number {
   const pkg = readPackageJson(cwd);
   const script = pkg.ok ? scriptsOf(pkg.pkg)?.[gate] : null;
   if (typeof script !== "string" || script.trim() === "") {
     log(`package.json must declare a non-empty ${gate} script`);
     return EXIT.USAGE;
   }
-  const env = gitEnv();
+  const env = opts.skipLoadCheck ? { ...gitEnv(), [BKIT_LOAD_CHECKED]: "1" } : gitEnv();
   const lock: { run?: LockedRun } = {};
   return runWithReceipt(
     cwd,
@@ -178,7 +183,7 @@ export function runPushGate(cwd: string, gate: string, log: (message: string) =>
         cwd,
         2,
         { LOCAL_STACK_LOCK_WHO: env.LOCAL_STACK_LOCK_WHO || `bkit ci push-gate ${gate}` },
-        { base: env, forwardStatusTo: env[LOCK_STATUS_FILE_ENV] },
+        { base: env, forwardStatusTo: env[LOCK_STATUS_FILE_ENV], note: log },
       );
       return lock.run.exitCode;
     },
diff --git a/.bkit/core/engine/commands/land.test.ts b/.bkit/core/engine/commands/land.test.ts
index adf32c8ce..4696b8eb0 100644
--- a/.bkit/core/engine/commands/land.test.ts
+++ b/.bkit/core/engine/commands/land.test.ts
@@ -717,4 +717,31 @@ describe("pushToDev", { timeout: tierTimeouts(true).testTimeout }, () => {
     expect(git(remote, "rev-parse", "dev")).toBe(before);
     expect(fs.existsSync(dir)).toBe(false);
   });
+
+  it("pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check", async () => {
+    const { root, remote, dir } = fixture();
+    const pkgPath = path.join(root, "package.json");
+    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as Record<string, unknown>;
+    pkg.bkit = { workflows: { maxLoadPerCore: 0.000001 } };
+    fs.writeFileSync(pkgPath, JSON.stringify(pkg));
+    git(root, "add", "package.json");
+    git(root, "commit", "-qm", "set low load limit");
+    git(root, "push", "-q", "origin", "dev");
+    const before = git(remote, "rev-parse", "dev");
+
+    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
+    vi.stubEnv("CI", undefined);
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+    vi.stubEnv("BKIT_LOCK_WAIT_S", "0");
+
+    const res = await pushToDev({
+      root,
+      dir,
+      build: (d) => commitIn(d, "code.ts", "changed\n"),
+      log: () => {},
+    });
+    expect(res.kind).toBe("landed");
+    expect(fs.readFileSync(path.join(root, ".git", "gate-runs"), "utf8")).toBe("unit\n");
+    expect(git(remote, "rev-parse", "dev")).not.toBe(before);
+  });
 });
diff --git a/.bkit/core/engine/commands/land.ts b/.bkit/core/engine/commands/land.ts
index 25e2178c7..3bff0ef9c 100644
--- a/.bkit/core/engine/commands/land.ts
+++ b/.bkit/core/engine/commands/land.ts
@@ -201,7 +201,7 @@ function checkLanding(root: string, dir: string, base: string, log: (line: strin
   prepareLandInputs(root, dir, log);
   if (!unchanged())
     throw new CommandError(EXIT.NO, "landing preparation changed the checkout — nothing pushed");
-  const status = runPushGate(dir, gate, log);
+  const status = runPushGate(dir, gate, log, { skipLoadCheck: true });
   if (status !== 0)
     throw new CommandError(EXIT.NO, `landing ${gate} failed (exit ${status}) — nothing pushed`);
   if (!unchanged())
diff --git a/.bkit/core/engine/commands/lib.test.ts b/.bkit/core/engine/commands/lib.test.ts
index cc9fc5cc3..47e2a9ef0 100644
--- a/.bkit/core/engine/commands/lib.test.ts
+++ b/.bkit/core/engine/commands/lib.test.ts
@@ -1238,6 +1238,24 @@ describe("tests-lock status file", () => {
       fs.rmSync(dir, { recursive: true, force: true });
     }
   });
+
+  it("tests-lock status file a load-high give-up is a lock wait only with exit 75 or a collapsed exit", () => {
+    const file = lockStatusFile();
+    const reading = "1-minute load 12.27, limit 10.00, waited 60 s";
+    const loadHigh = readLockStatus(
+      write(file, `lock=tests\noutcome=load-high\nholder=${reading}\n`),
+    );
+    expect(loadHigh).toEqual({ lock: "tests", outcome: "load-high", holder: reading });
+    expect(classifyLockOutcome(75, loadHigh)).toBe("lock-wait");
+    expect(classifyLockOutcome(null, loadHigh)).toBe("lock-wait");
+    expect(classifyLockOutcome(1, loadHigh)).toBe("gate");
+    expect(classifyLockOutcome(0, loadHigh)).toBe("gate");
+    expect(classifyLockOutcome(73, loadHigh)).toBe("gate");
+    const otherLock = readLockStatus(
+      write(file, `lock=database\noutcome=load-high\nholder=${reading}\n`),
+    );
+    expect(classifyLockOutcome(75, otherLock)).toBe("gate");
+  });
 });
 
 describe("writeInvocation folder mode", () => {
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index 2c9948410..e0276777a 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -174,7 +174,7 @@ export const LOCK_STATUS_FILE_ENV = "LOCAL_STACK_LOCK_STATUS_FILE";
 export interface LockStatus {
   /** The lock the wrapper was asked for (`tests` for the tests lock). */
   lock: string;
-  /** `gave-up` (exit 75), `refused` (exit 73) or `held-too-long` (exit 124, stopped at the hold limit). */
+  /** `gave-up` (exit 75), `load-high` (exit 75, written by the engine only), `refused` (exit 73) or `held-too-long` (exit 124, stopped at the hold limit). */
   outcome: string;
   /** Each holder's `who — checkout (pid N, since HH:MM:SS)` note, joined by `; `. */
   holder: string;
@@ -213,6 +213,15 @@ export function readLockStatus(file: string): LockStatus | null {
   return { lock, outcome, holder: fields.get("holder") ?? "" };
 }
 
+/** Write a tests-lock status file atomically (temp file beside it plus rename, three LF-ended lines). */
+export function writeLockStatus(file: string, status: LockStatus): void {
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  const tmp = `${file}.tmp.${process.pid}.${randomUUID()}`;
+  const body = `lock=${status.lock}\noutcome=${status.outcome}\nholder=${status.holder}\n`;
+  fs.writeFileSync(tmp, body, "utf-8");
+  fs.renameSync(tmp, file);
+}
+
 /** `gate` the gate's own result, `lock-wait` the wait gave up, `could-not-run` the lock refused or stopped the run. */
 export type LockOutcome = "gate" | "lock-wait" | "could-not-run";
 
@@ -228,7 +237,8 @@ export function classifyLockOutcome(
 ): LockOutcome {
   if (status === null || status.lock !== "tests") return "gate";
   const matches = (code: number) => exitCode === null || exitCode === code;
-  if (status.outcome === "gave-up" && matches(75)) return "lock-wait";
+  if ((status.outcome === "gave-up" || status.outcome === "load-high") && matches(75))
+    return "lock-wait";
   if (status.outcome === "refused" && matches(73)) return "could-not-run";
   if (status.outcome === "held-too-long" && matches(124)) return "could-not-run";
   return "gate";
diff --git a/.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts
index dbf45ebd5..6c4537464 100644
--- a/.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts
@@ -200,4 +200,33 @@ describe("branches push through a real pre-push lock", () => {
       git("rev-parse", "HEAD").stdout.trim(),
     );
   });
+
+  it("branches push through a real pre-push lock branches push exits 81 with the load reading when the hook's push gate gives up on load", () => {
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({
+        private: true,
+        scripts: { "bkit:gate:static-unit": "node hook-gate.mjs" },
+        bkit: { workflows: { maxLoadPerCore: 0.000001 } },
+      }),
+    );
+    checkedGit("add", "package.json");
+    checkedGit("commit", "-q", "-m", "add package.json with low load limit");
+    hookBody(
+      `exec ${JSON.stringify(requireTsx())} ${JSON.stringify(CLI)} ci push-gate --gate=bkit:gate:static-unit\n`,
+    );
+    delete env.CI;
+    delete env.BKIT_LOAD_CHECKED;
+    const result = push({ BKIT_RUNTIME: "LOCAL", BKIT_LOCK_WAIT_S: "0" });
+    expect(result.status, result.stderr).toBe(81);
+    expect(result.json).toMatchObject({
+      pushed: false,
+      ref: null,
+      lockHolder: expect.stringContaining("1-minute load"),
+    });
+    expect(
+      git("--git-dir", origin, "show-ref", "--verify", "--quiet", `refs/heads/${BRANCH}`).status,
+    ).toBe(1);
+    expect(fs.existsSync(path.join(tmp, "hook-env.json"))).toBe(false);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 0453d33e2..7f1aba37a 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -3910,7 +3910,7 @@ export const branchesCommand: CommandSpec = {
     },
     push: {
       summary:
-        "Push the current branch with exactly one git push: plain for dev/main, --force-with-lease otherwise; when the pre-push hook's lock status file says so, 81 tests lock held, 4 tests lock refused the run or stopped it at the hold limit.",
+        "Push the current branch with exactly one git push: plain for dev/main, --force-with-lease otherwise; when the pre-push hook's lock status file says so, 81 tests lock held or push gate gave up on load, 4 tests lock refused the run or stopped it at the hold limit.",
       use: "workflow",
       flags: [
         {
@@ -3956,7 +3956,7 @@ export const branchesCommand: CommandSpec = {
       ],
       output: {
         pushed: "true when the push ran and succeeded",
-        lockHolder: "the tests-lock holder on exit 81 (null otherwise)",
+        lockHolder: "the tests-lock holder or machine-load reading on exit 81 (null otherwise)",
         replayed:
           "true when the run's commits went out as copies cherry-picked onto a fresh origin/dev (an in-place run on dev whose local dev holds other commits); sha is then the landed origin/dev commit",
         ref: "the branch pushed — link handover artifacts to this ref; null when nothing was pushed",
diff --git a/.bkit/core/engine/commands/workflow/junit.test.ts b/.bkit/core/engine/commands/workflow/junit.test.ts
index 726f7e514..d323ca710 100644
--- a/.bkit/core/engine/commands/workflow/junit.test.ts
+++ b/.bkit/core/engine/commands/workflow/junit.test.ts
@@ -7,12 +7,14 @@ import { afterEach, describe, expect, it } from "vitest";
 
 import { LOCK_STATUS_FILE_ENV } from "../lib";
 import {
+  BKIT_LOAD_CHECKED,
   caseLabel,
   logEnv,
   parseJunit,
   reportFailures,
   runGateUnderLock,
   underTestsLock,
+  waitForRoom,
 } from "./junit";
 
 const dirs: string[] = [];
@@ -146,6 +148,66 @@ describe("runGateUnderLock", () => {
     expect(run.lock).toBe("lock-wait");
     expect(fs.readFileSync(outer, "utf-8")).toBe(body);
   });
+
+  const localBase = (): NodeJS.ProcessEnv => {
+    const base: NodeJS.ProcessEnv = { ...process.env, BKIT_RUNTIME: "LOCAL" };
+    delete base.BKIT_LOAD_CHECKED;
+    delete base.CI;
+    return base;
+  };
+
+  it("runGateUnderLock never starts the command when the load wait gives up, writes the give-up line into its log and writes the load-high status file", () => {
+    const dir = tmp();
+    fs.writeFileSync(
+      path.join(dir, "package.json"),
+      JSON.stringify({ name: "fixture", bkit: { workflows: { maxLoadPerCore: 0.000001 } } }),
+    );
+    const marker = path.join(dir, "ran");
+    const log = path.join(dir, "logs", "gate.log");
+    const outer = path.join(dir, "outer-status");
+    const run = runGateUnderLock(
+      ["sh", "-c", 'touch "$MARKER"'],
+      dir,
+      log,
+      { MARKER: marker, LOCAL_STACK_LOCK_WAIT_S: "0" },
+      { base: localBase(), forwardStatusTo: outer },
+    );
+    expect(fs.existsSync(marker)).toBe(false);
+    expect(run.exitCode).toBe(75);
+    expect(run.lock).toBe("lock-wait");
+    expect(run.status).toMatchObject({
+      lock: "tests",
+      outcome: "load-high",
+      holder: expect.stringContaining("1-minute load"),
+    });
+    const logText = fs.readFileSync(log, "utf-8");
+    expect(logText).toContain("1-minute load");
+    expect(logText).not.toContain("[machine-lock]");
+    expect(fs.readFileSync(outer, "utf-8")).toContain("lock=tests\noutcome=load-high\n");
+  });
+
+  it("runGateUnderLock hands the command BKIT_LOAD_CHECKED=1 and the remaining budget as LOCAL_STACK_LOCK_WAIT_S", () => {
+    const dir = tmp();
+    fs.writeFileSync(
+      path.join(dir, "package.json"),
+      JSON.stringify({ name: "fixture", bkit: { workflows: { maxLoadPerCore: 100000 } } }),
+    );
+    const log = path.join(dir, "gate.log");
+    const run = runGateUnderLock(
+      [
+        "sh",
+        "-c",
+        'printf "checked=%s wait=%s\\n" "$BKIT_LOAD_CHECKED" "$LOCAL_STACK_LOCK_WAIT_S"',
+      ],
+      dir,
+      log,
+      { LOCAL_STACK_LOCK_WAIT_S: "45" },
+      { base: localBase() },
+    );
+    expect(run.exitCode).toBe(0);
+    expect(run.lock).toBe("gate");
+    expect(fs.readFileSync(log, "utf-8")).toContain("checked=1 wait=45");
+  });
 });
 
 describe("underTestsLock", () => {
@@ -436,3 +498,142 @@ describe("bkit-gate-changed static lint JUnit integration", () => {
     expect(reportFailures(cleanDir)).toEqual([]);
   });
 });
+
+describe("waitForRoom", () => {
+  const pkgDir = (maxLoadPerCore: number) => {
+    const dir = tmp();
+    fs.writeFileSync(
+      path.join(dir, "package.json"),
+      JSON.stringify({ name: "fixture", bkit: { workflows: { maxLoadPerCore } } }),
+    );
+    return dir;
+  };
+  const perCoreForLimit10 = () => 10 / os.availableParallelism();
+
+  it("waitForRoom starts at once while the 1-minute load is below the limit", () => {
+    const dir = pkgDir(perCoreForLimit10());
+    const sleeps: number[] = [];
+    const notes: string[] = [];
+    const res = waitForRoom({
+      cwd: dir,
+      env: { BKIT_RUNTIME: "LOCAL" },
+      readLoad: () => 4.2,
+      now: () => 1_000,
+      sleep: (ms: number) => sleeps.push(ms),
+      note: (line: string) => notes.push(line),
+    });
+    expect(res.ok).toBe(true);
+    expect(res.waitedS).toBe(0);
+    expect(res.load).toBe(4.2);
+    expect(res.limit).toBeCloseTo(10, 5);
+    expect(sleeps).toEqual([]);
+    expect(notes).toEqual([]);
+  });
+
+  it("waitForRoom polls until the load falls below the limit and reports the seconds waited", () => {
+    const dir = pkgDir(perCoreForLimit10());
+    const readings = [12.5, 11.0, 10.0, 9.5];
+    let idx = 0;
+    let clock = 0;
+    const sleeps: number[] = [];
+    const res = waitForRoom({
+      cwd: dir,
+      budgetS: 60,
+      env: { BKIT_RUNTIME: "LOCAL" },
+      readLoad: () => readings[Math.min(idx++, readings.length - 1)]!,
+      now: () => clock,
+      sleep: (ms: number) => {
+        sleeps.push(ms);
+        clock += ms;
+      },
+    });
+    expect(res.ok).toBe(true);
+    expect(res.waitedS).toBe(15);
+    expect(res.load).toBe(9.5);
+    expect(res.limit).toBeCloseTo(10, 5);
+    expect(sleeps).toEqual([5_000, 5_000, 5_000]);
+  });
+
+  const loadUntil = (cutoffMs: number, high: number, low: number, getClock: () => number) => () =>
+    getClock() < cutoffMs ? high : low;
+
+  it("waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited", () => {
+    const dir = pkgDir(perCoreForLimit10());
+    let clock = 0;
+    const res = waitForRoom({
+      cwd: dir,
+      budgetS: 60,
+      env: { BKIT_RUNTIME: "LOCAL" },
+      readLoad: () => 12.27,
+      now: () => clock,
+      sleep: (ms: number) => {
+        clock += ms;
+      },
+    });
+    expect(res.ok).toBe(false);
+    expect(res.waitedS).toBe(60);
+    expect(res.load).toBe(12.27);
+    expect(res.limit).toBeCloseTo(10, 5);
+    expect(res.message).toContain("1-minute load 12.27, limit 10.00, waited 60 s");
+  });
+
+  it("waitForRoom writes the waiting note at the first high reading and then once per minute, not on every poll", () => {
+    const dir = pkgDir(perCoreForLimit10());
+    let clock = 0;
+    const notes: Array<{ atMs: number; line: string }> = [];
+    const res = waitForRoom({
+      cwd: dir,
+      budgetS: 120,
+      env: { BKIT_RUNTIME: "LOCAL" },
+      readLoad: loadUntil(75_000, 12.5, 8.0, () => clock),
+      now: () => clock,
+      sleep: (ms: number) => {
+        clock += ms;
+      },
+      note: (line: string) => notes.push({ atMs: clock, line }),
+    });
+    expect(res.ok).toBe(true);
+    expect(res.waitedS).toBe(75);
+    expect(notes).toHaveLength(2);
+    expect(notes[0]!.atMs).toBe(0);
+    expect(notes[0]!.line).toContain("waiting for room");
+    expect(notes[1]!.atMs).toBe(60_000);
+    expect(notes[1]!.line).toContain("waiting for room");
+  });
+
+  it("waitForRoom is skipped under CI=true through the real classify, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED", () => {
+    const activeDir = pkgDir(perCoreForLimit10());
+    const disabledDir = pkgDir(0);
+    let reads = 0;
+    const readLoad = () => {
+      reads += 1;
+      return 99;
+    };
+
+    const ciRes = waitForRoom({
+      cwd: activeDir,
+      env: { CI: "true" },
+      readLoad,
+    });
+    expect(ciRes.ok).toBe(true);
+    expect(ciRes.waitedS).toBe(0);
+
+    const zeroRes = waitForRoom({
+      cwd: disabledDir,
+      env: { BKIT_RUNTIME: "LOCAL" },
+      readLoad,
+    });
+    expect(zeroRes.ok).toBe(true);
+    expect(zeroRes.waitedS).toBe(0);
+
+    const checkedRes = waitForRoom({
+      cwd: activeDir,
+      env: { BKIT_RUNTIME: "LOCAL", [BKIT_LOAD_CHECKED]: "1" },
+      readLoad,
+    });
+    expect(checkedRes.ok).toBe(true);
+    expect(checkedRes.waitedS).toBe(0);
+
+    expect(reads).toBe(0);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/junit.ts b/.bkit/core/engine/commands/workflow/junit.ts
index 726a1387f..8b40678e3 100644
--- a/.bkit/core/engine/commands/workflow/junit.ts
+++ b/.bkit/core/engine/commands/workflow/junit.ts
@@ -10,18 +10,142 @@ import * as path from "node:path";
 
 import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
 import { scriptCommand, testCommand } from "../../shared/package-manager.js";
+import { readBkitConfig } from "../../shared/settings.js";
 import {
   classifyLockOutcome,
+  git,
   LOCK_STATUS_FILE_ENV,
   type LockOutcome,
   type LockStatus,
   lockStatusFile,
   readLockStatus,
+  writeLockStatus,
 } from "../lib.js";
+import { classify } from "./runtime.js";
 
 /** The env var naming the JUnit report path `bkit:test:file` must write. */
 export const REPORT_ENV = "BKIT_TEST_REPORT";
 
+/** Env marker on a command a test verb starts; a nested test verb skips the load check. */
+export const BKIT_LOAD_CHECKED = "BKIT_LOAD_CHECKED";
+
+const LOAD_POLL_MS = 5_000;
+const LOAD_NOTE_INTERVAL_MS = 60_000;
+const DEFAULT_LOAD_WAIT_S = 60;
+
+const sleepSync = (ms: number): void => {
+  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
+};
+
+interface LoadLimit {
+  limit: number;
+  cores: number;
+  maxLoadPerCore: number;
+}
+
+/**
+ * The machine 1-minute load limit for `cwd` under `env`, or null when the check is skipped:
+ * off the `LOCAL` runtime, at `maxLoadPerCore` 0, or under `BKIT_LOAD_CHECKED`. Never reads
+ * `process.env` directly; `env` is always an explicit input.
+ */
+function loadLimit(cwd: string, env: NodeJS.ProcessEnv): LoadLimit | null {
+  if ((env[BKIT_LOAD_CHECKED] ?? "") !== "") return null;
+  const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+  const root = common ? path.dirname(common) : cwd;
+  if (classify(env, root, () => undefined) !== "LOCAL") return null;
+  const maxLoadPerCore = readBkitConfig(cwd).maxLoadPerCore;
+  if (maxLoadPerCore <= 0) return null;
+  const cores = os.availableParallelism();
+  return { limit: maxLoadPerCore * cores, cores, maxLoadPerCore };
+}
+
+function parseWaitSeconds(raw: string | undefined): number | null {
+  if (raw === undefined || !/^[0-9]+$/.test(raw)) return null;
+  return Number(raw);
+}
+
+/** Resolve the wait budget in seconds: explicit budget, else LOCAL_STACK_LOCK_WAIT_S, else BKIT_LOCK_WAIT_S, else 60. */
+export function resolveLoadBudgetS(env: NodeJS.ProcessEnv, budgetS?: number): number {
+  if (budgetS !== undefined) return Math.max(0, budgetS);
+  return (
+    parseWaitSeconds(env.LOCAL_STACK_LOCK_WAIT_S) ??
+    parseWaitSeconds(env.BKIT_LOCK_WAIT_S) ??
+    DEFAULT_LOAD_WAIT_S
+  );
+}
+
+export interface WaitForRoomOptions {
+  cwd: string;
+  env: NodeJS.ProcessEnv;
+  budgetS?: number;
+  readLoad?: () => number;
+  now?: () => number;
+  sleep?: (ms: number) => void;
+  note?: (line: string) => void;
+}
+
+export interface WaitForRoomResult {
+  ok: boolean;
+  waitedS: number;
+  load: number | null;
+  limit: number | null;
+  message: string | null;
+}
+
+/**
+ * Wait until the machine's 1-minute load falls below `maxLoadPerCore * availableParallelism()`,
+ * polling every 5 seconds up to the budget. Writes a waiting note at the first high reading and
+ * then once per minute of clock time when `note` is provided; prints nothing when `note` is omitted.
+ */
+export function waitForRoom(opts: WaitForRoomOptions): WaitForRoomResult {
+  const cfg = loadLimit(opts.cwd, opts.env);
+  if (cfg === null) {
+    return { ok: true, waitedS: 0, load: null, limit: null, message: null };
+  }
+  const readLoad = opts.readLoad ?? (() => os.loadavg()[0]!);
+  const now = opts.now ?? Date.now;
+  const sleep = opts.sleep ?? sleepSync;
+  const budgetMs = resolveLoadBudgetS(opts.env, opts.budgetS) * 1_000;
+  const startMs = now();
+  let lastNoteAtMs: number | null = null;
+
+  for (;;) {
+    const load = readLoad();
+    const elapsedMs = Math.max(0, now() - startMs);
+    if (load < cfg.limit) {
+      return {
+        ok: true,
+        waitedS: Math.round(elapsedMs / 1_000),
+        load,
+        limit: cfg.limit,
+        message: null,
+      };
+    }
+    if (
+      opts.note &&
+      (lastNoteAtMs === null ||
+        (elapsedMs < budgetMs && elapsedMs - lastNoteAtMs >= LOAD_NOTE_INTERVAL_MS))
+    ) {
+      const leftS = Math.max(0, Math.ceil((budgetMs - elapsedMs) / 1_000));
+      opts.note(
+        `waiting for room: 1-minute load ${load.toFixed(2)}, limit ${cfg.limit.toFixed(2)} (${cfg.cores} cores × ${cfg.maxLoadPerCore}), ${leftS} s left`,
+      );
+      lastNoteAtMs = elapsedMs;
+    }
+    if (elapsedMs >= budgetMs) {
+      const waitedS = Math.round(elapsedMs / 1_000);
+      return {
+        ok: false,
+        waitedS,
+        load,
+        limit: cfg.limit,
+        message: `1-minute load ${load.toFixed(2)}, limit ${cfg.limit.toFixed(2)}, waited ${waitedS} s`,
+      };
+    }
+    sleep(Math.min(LOAD_POLL_MS, budgetMs - elapsedMs));
+  }
+}
+
 /**
  * The environment `runToLog` hands its command: the caller's, plus `env`, without
  * pnpm's silent reporter. `pnpm -s` passes `npm_config_reporter=silent` to every
@@ -94,19 +218,45 @@ export function underTestsLock<Code extends number | null>(
 
 /**
  * Run a gate under the tests lock with its output in `log` (see `runToLog`): the gate's exit
- * code, the lock's status file, and the lock outcome the two give.
+ * code, the lock's status file, and the lock outcome the two give. Waits for the machine's
+ * 1-minute load to fall below the configured limit before starting the command.
  */
 export function runGateUnderLock(
   argv: string[],
   cwd: string,
   log: string | number,
   env: Record<string, string> = {},
-  opts: { base?: NodeJS.ProcessEnv; forwardStatusTo?: string } = {},
+  opts: { base?: NodeJS.ProcessEnv; forwardStatusTo?: string; note?: (line: string) => void } = {},
 ): LockedRun {
-  return underTestsLock(
-    (lockEnv) => runToLog(argv, cwd, log, { ...env, ...lockEnv }, opts.base),
-    opts.forwardStatusTo,
-  );
+  return underTestsLock((lockEnv) => {
+    const effective = { ...(opts.base ?? process.env), ...env };
+    const room = waitForRoom({ cwd, env: effective, note: opts.note });
+    if (!room.ok) {
+      const line = `${room.message} — not started\n`;
+      if (typeof log === "string") {
+        fs.mkdirSync(path.dirname(log), { recursive: true });
+        fs.writeFileSync(log, line, "utf-8");
+      } else {
+        fs.writeSync(log, line);
+      }
+      writeLockStatus(lockEnv[LOCK_STATUS_FILE_ENV]!, {
+        lock: "tests",
+        outcome: "load-high",
+        holder: room.message!,
+      });
+      return 75;
+    }
+    const nextEnv: Record<string, string> = {
+      ...env,
+      ...lockEnv,
+      [BKIT_LOAD_CHECKED]: "1",
+    };
+    if (room.waitedS > 0) {
+      const budgetS = resolveLoadBudgetS(effective);
+      nextEnv.LOCAL_STACK_LOCK_WAIT_S = String(Math.max(0, budgetS - room.waitedS));
+    }
+    return runToLog(argv, cwd, log, nextEnv, opts.base);
+  }, opts.forwardStatusTo);
 }
 
 /**
diff --git a/.bkit/core/engine/commands/workflow/tests-changed.test.ts b/.bkit/core/engine/commands/workflow/tests-changed.test.ts
index 8969dd867..0fbba7bc4 100644
--- a/.bkit/core/engine/commands/workflow/tests-changed.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-changed.test.ts
@@ -554,6 +554,50 @@ describe("tests changed", () => {
     expect(r.code).toBe(2);
     expect(ranWith()).toBeNull();
   });
+
+  it("tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate", async () => {
+    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({
+        scripts: { [BKIT_GATE_CHANGED_SCRIPT]: "x" },
+        bkit: { workflows: { maxLoadPerCore: 0.000001 } },
+      }),
+    );
+    commit("set low load limit");
+    write("src/a.ts", "changed\n");
+    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
+    vi.stubEnv("CI", undefined);
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+    const r = await changed(["--lock-wait-s=0"]);
+    expect(r.code).toBe(81);
+    expect(ranWith()).toBeNull();
+    expect(r.json).toMatchObject({
+      verdict: null,
+      exitCode: 75,
+      lockHolder: expect.stringContaining("1-minute load"),
+    });
+  });
+
+  it("tests changed prints the waiting-for-room note while it waits", async () => {
+    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({
+        scripts: { [BKIT_GATE_CHANGED_SCRIPT]: "x" },
+        bkit: { workflows: { maxLoadPerCore: 0.000001 } },
+      }),
+    );
+    commit("set low load limit");
+    write("src/a.ts", "changed\n");
+    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
+    vi.stubEnv("CI", undefined);
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+    const r = await changed(["--lock-wait-s=0"]);
+    expect(r.code).toBe(81);
+    expect(r.err).toContain("waiting for room");
+    expect(ranWith()).toBeNull();
+  });
 });
 
 describe("tests changed default base", () => {
diff --git a/.bkit/core/engine/commands/workflow/tests-changed.ts b/.bkit/core/engine/commands/workflow/tests-changed.ts
index 4fc4fe44b..b9a482040 100644
--- a/.bkit/core/engine/commands/workflow/tests-changed.ts
+++ b/.bkit/core/engine/commands/workflow/tests-changed.ts
@@ -372,7 +372,7 @@ export function declares(dir: string, name: string): boolean {
 }
 
 export const testsChangedVerb: VerbSpec = {
-  summary: `Check only the files changed since --base: run \`${BKIT_GATE_CHANGED_SCRIPT}\` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone).`,
+  summary: `Check only the files changed since --base: run \`${BKIT_GATE_CHANGED_SCRIPT}\` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone).`,
   use: "by-hand",
   flags: [
     HELPER_WHO_FLAG,
@@ -398,7 +398,7 @@ export const testsChangedVerb: VerbSpec = {
     scope: "the command that ran, without the file arguments, or null",
     exitCode: "the gate's exit code, or null when nothing ran",
     verdict: "PASS / FAIL, or null when nothing ran or the gate could not run",
-    lockHolder: "tests-lock holder when the wait gave up, else null",
+    lockHolder: "tests-lock holder or machine-load reading when the wait gave up, else null",
   },
   exitCodes: {
     [EXIT_NO_GATE]: `neither \`${BKIT_GATE_CHANGED_SCRIPT}\` nor the --fallback gate is declared in package.json`,
@@ -474,11 +474,17 @@ export const testsChangedVerb: VerbSpec = {
       const slopEnv = runStartSlopEnv(top, slopRun);
       if (slopEnv.SLOP_BASE_REF)
         ctx.log(`slop base: ${slopEnv.SLOP_BASE_REF} — the run's start commit`);
-      run = runGateUnderLock(argv, top, log, {
-        ...slopEnv,
-        LOCAL_STACK_LOCK_WAIT_S: String(waitS),
-        LOCAL_STACK_LOCK_WHO: who,
-      });
+      run = runGateUnderLock(
+        argv,
+        top,
+        log,
+        {
+          ...slopEnv,
+          LOCAL_STACK_LOCK_WAIT_S: String(waitS),
+          LOCAL_STACK_LOCK_WHO: who,
+        },
+        { note: ctx.log },
+      );
       for (const line of fs.readFileSync(log, "utf-8").split(/\r?\n/))
         if (line !== "") ctx.log(line);
     } finally {
diff --git a/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
index 731f9d8b7..e21ebf29b 100644
--- a/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
@@ -518,6 +518,54 @@ describe("tests lock through a consumer's wrapped gate", () => {
       "waiting for tests",
     );
   });
+
+  it("tests lock through a consumer's wrapped gate tests run under a limit below the real load exits 81 with the reading and runs no gate, and under a limit far above it runs the gate", () => {
+    const setMaxLoad = (maxLoadPerCore: number) => {
+      const pkgPath = path.join(cwd, "package.json");
+      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as Record<string, unknown>;
+      pkg.bkit = { workflows: { maxLoadPerCore } };
+      fs.writeFileSync(pkgPath, JSON.stringify(pkg));
+    };
+    delete env.BKIT_LOAD_CHECKED;
+    delete env.CI;
+
+    setMaxLoad(0.000001);
+    const blocked = execute(
+      [
+        ...runArgs("logs/load-blocked.md"),
+        "--file=status.jsonl",
+        "--workflow=build",
+        "--step=gate",
+        "--lock-wait-s=0",
+      ],
+      { BKIT_RUNTIME: "LOCAL" },
+    );
+    expect(blocked.status, blocked.stderr).toBe(81);
+    expect(blocked.stderr).toContain("1-minute load");
+    expect(output(blocked)).toMatchObject({
+      row: null,
+      verdict: null,
+      exitCode: 75,
+      lockHolder: expect.stringContaining("1-minute load"),
+    });
+    expect(fs.readFileSync(path.join(cwd, "status.jsonl"), "utf-8").trim()).toBe("");
+    expect(events()).toEqual([]);
+
+    setMaxLoad(100000);
+    const allowed = execute(
+      [
+        ...runArgs("logs/load-allowed.md"),
+        "--file=status.jsonl",
+        "--workflow=build",
+        "--step=gate",
+        "--lock-wait-s=0",
+      ],
+      { BKIT_RUNTIME: "LOCAL" },
+    );
+    expect(allowed.status, allowed.stderr).toBe(0);
+    expect(output(allowed)).toMatchObject({ verdict: "PASS", exitCode: 0 });
+    expect(events().map((event) => event.event)).toEqual(["start", "end"]);
+  });
 });
 
 const jumpMarkers = () =>
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index b96d04d37..1777ead98 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -2915,7 +2915,7 @@ export const testsCommand: CommandSpec = {
     },
     run: {
       summary:
-        "Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone).",
+        "Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone).",
       use: "by-hand",
       flags: [
         HELPER_WHO_FLAG,
@@ -2998,7 +2998,7 @@ export const testsCommand: CommandSpec = {
         artifact: "--artifact as given, else null",
         clamp: "the artifact's clamp record (raw = the log, source = scope), else null",
         row: `the ${TEST_RUN_ROW} row appended to --file ({type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source, tested?, failedTests?, failedTestsTruncated?, localEvidence?}; run = this step's test-run rows in the workflow's active run, this one included; tested = on a local row, the commit (no ref) holding the tree the gate ran on, left off when git cannot build it; failedTests = on a FAIL, each failing case as \`{file or classname} > {name}\` (a CI evidence round: \`job:{name}\` per failed job), unique, sorted, at most ${FAILED_TESTS_CAP}, failedTestsTruncated true when cut; localEvidence = optional {version, id, manifest, sha256} binding the private sealed capture for an executed local gate), else null; a tests-lock wait writes no row`,
-        lockHolder: "tests-lock holder when the wait gave up, else null",
+        lockHolder: "tests-lock holder or machine-load reading when the wait gave up, else null",
       },
       textOmit: ["clamp", "row"],
       exitCodes: {
@@ -3315,6 +3315,7 @@ export const testsCommand: CommandSpec = {
                 LOCAL_STACK_LOCK_WAIT_S: String(waitS),
                 LOCAL_STACK_LOCK_WHO: who,
               },
+              { note: ctx.log },
             );
             return lock.run.exitCode;
           };
@@ -3343,7 +3344,9 @@ export const testsCommand: CommandSpec = {
               ? Number(tailRaw) > 0
                 ? tailLines(execLog, Number(tailRaw))
                 : []
-              : logText.split(/\r?\n/).filter((line) => line.startsWith("[machine-lock]"));
+              : lock.run?.status?.outcome === "load-high"
+                ? logText.split(/\r?\n/).filter((line) => line !== "")
+                : logText.split(/\r?\n/).filter((line) => line.startsWith("[machine-lock]"));
           for (const line of lines) ctx.log(line);
           if (lockWait) {
             ctx.emit({
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index d081ec9df..b0e41c569 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1754,7 +1754,7 @@ function gateMerged(dir: string, branch: string): string | null {
   if (!diff.ok) return `landing gate for ${branch} cannot classify the merge: ${diff.stderr}`;
   const gate = diff.outside.length === 0 ? "bkit:gate:min" : requiredPushGate(dir);
   if (!gate) return `${branch} has no declared landing gate — nothing pushed`;
-  const status = runPushGate(dir, gate, () => {});
+  const status = runPushGate(dir, gate, () => {}, { skipLoadCheck: true });
   if (status !== 0)
     return `landing ${gate} failed (exit ${status}) on the merge of ${branch} — nothing pushed`;
   return null;
diff --git a/.bkit/core/engine/install/modules/core.integration.test.ts b/.bkit/core/engine/install/modules/core.integration.test.ts
index b1f79f275..f659be66d 100644
--- a/.bkit/core/engine/install/modules/core.integration.test.ts
+++ b/.bkit/core/engine/install/modules/core.integration.test.ts
@@ -1228,6 +1228,21 @@ describe("seedBkitDefaults (via seedCorePackageJsonScripts)", () => {
     });
   });
 
+  it("seedBkitDefaults (via seedCorePackageJsonScripts) writes defaults where a key has one and an empty value only for a choice not made", () => {
+    expect(SEEDED_BKIT_DEFAULTS).toMatchObject({
+      workflows: {
+        minFreeGb: 40,
+        maxLoadPerCore: 1,
+      },
+    });
+    seed({});
+    run();
+    expect(JSON.parse(read()).bkit.workflows.maxLoadPerCore).toBe(1);
+    seed({ bkit: { workflows: { maxLoadPerCore: 3 } } });
+    run();
+    expect(JSON.parse(read()).bkit.workflows.maxLoadPerCore).toBe(3);
+  });
+
   it("reads back as the same config as an empty bkit block", () => {
     seed({});
     const empty = readBkitConfig(".");
diff --git a/.bkit/core/engine/install/modules/core.ts b/.bkit/core/engine/install/modules/core.ts
index 5d2b7113a..bf8154991 100644
--- a/.bkit/core/engine/install/modules/core.ts
+++ b/.bkit/core/engine/install/modules/core.ts
@@ -641,6 +641,7 @@ export const SEEDED_BKIT_DEFAULTS: Readonly<Record<string, unknown>> = {
   },
   workflows: {
     minFreeGb: CONFIG_DEFAULTS.diskMinFreeGb,
+    maxLoadPerCore: CONFIG_DEFAULTS.maxLoadPerCore,
     worktree: { copy: [...CONFIG_DEFAULTS.worktreeCopy], install: CONFIG_DEFAULTS.worktreeInstall },
     tasks: { ...CONFIG_DEFAULTS.tasks },
     ...withBuildPublish(askBlocks()),
diff --git a/.bkit/core/engine/shared/settings.test.ts b/.bkit/core/engine/shared/settings.test.ts
index 2a5332cba..dfa00222f 100644
--- a/.bkit/core/engine/shared/settings.test.ts
+++ b/.bkit/core/engine/shared/settings.test.ts
@@ -446,6 +446,23 @@ describe("readBkitConfig", () => {
     expect(invalidBuildPublish({ publish: false })).toEqual(["build.publish"]);
     expect(invalidBuildPublish({ publish: [1] })).toEqual(["build.publish"]);
   });
+
+  it("readBkitConfig reads workflows.maxLoadPerCore as a finite number 0 or more, else 1", () => {
+    const read = (v: unknown) =>
+      readBkitConfig(root(JSON.stringify({ bkit: { workflows: { maxLoadPerCore: v } } })))
+        .maxLoadPerCore;
+    expect(CONFIG_DEFAULTS.maxLoadPerCore).toBe(1);
+    expect(readBkitConfig(root()).maxLoadPerCore).toBe(1);
+    expect(readBkitConfig(root(JSON.stringify({ bkit: {} }))).maxLoadPerCore).toBe(1);
+    expect(read(2.5)).toBe(2.5);
+    expect(read(0)).toBe(0);
+    expect(read(-1)).toBe(1);
+    expect(read(-0.1)).toBe(1);
+    expect(read("2")).toBe(1);
+    expect(read(null)).toBe(1);
+    expect(read(true)).toBe(1);
+    expect(read([2])).toBe(1);
+  });
 });
 
 describe("package manager", () => {
diff --git a/.bkit/core/engine/shared/settings.ts b/.bkit/core/engine/shared/settings.ts
index ead867e11..16ad05c41 100644
--- a/.bkit/core/engine/shared/settings.ts
+++ b/.bkit/core/engine/shared/settings.ts
@@ -120,6 +120,8 @@ export interface BkitConfig {
   worktreeInstall: boolean;
   /** Free GB under which worktree setup and `bkit disk prune --auto` run the max cleanup steps. */
   diskMinFreeGb: number;
+  /** 1-minute load per logical core at or above which test verbs wait; 0 turns the check off. */
+  maxLoadPerCore: number;
   /** Which tracker issues live in: github, linear, jira or none. */
   issueTracker: IssueTracker;
   /** `bkit.github`; each moment's state is the name of a board Status option. */
@@ -191,6 +193,7 @@ export const CONFIG_DEFAULTS: Readonly<BkitConfig> = {
   worktreeCopy: [".env", ".env.local"],
   worktreeInstall: true,
   diskMinFreeGb: 40,
+  maxLoadPerCore: 1,
   issueTracker: DEFAULT_ISSUE_TRACKER,
   // The Status options of GitHub's Kanban and Team planning board templates.
   github: { project: null, projectUrl: null, progress: "In progress", review: "In review" },
@@ -357,6 +360,7 @@ export function readBkitConfig(root: string): BkitConfig {
   const generated = testing.ciGenerated;
   const copy = worktree.copy;
   const minFreeGb = workflows.minFreeGb;
+  const maxLoadPerCore = workflows.maxLoadPerCore;
   const lanes = testing.ciRequired;
   const book = testing.minPushPaths;
   const provider = opencode.default;
@@ -382,6 +386,10 @@ export function readBkitConfig(root: string): BkitConfig {
       typeof minFreeGb === "number" && Number.isFinite(minFreeGb) && minFreeGb >= 0
         ? minFreeGb
         : CONFIG_DEFAULTS.diskMinFreeGb,
+    maxLoadPerCore:
+      typeof maxLoadPerCore === "number" && Number.isFinite(maxLoadPerCore) && maxLoadPerCore >= 0
+        ? maxLoadPerCore
+        : CONFIG_DEFAULTS.maxLoadPerCore,
     issueTracker: parseIssueTracker(tracker.default) ?? CONFIG_DEFAULTS.issueTracker,
     github: {
       project:
diff --git a/.bkit/version b/.bkit/version
index b42fabf64..4def56bfd 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -113,7 +113,7 @@
     ".claude/agents/bkit-build-plan-current.md": "b48763627fe80d43765bc372e009a7e9b908423db97e91ec92f8da4dfa0eb726",
     ".cursor/agents/bkit-build-plan-current.md": "07084679e94dabb3a141711356c7fd684a913f0b5c40966d5a8b834b29a0e6a3",
     ".opencode/agents/bkit-build-plan-current.md": "d5ceff3e24e270b9175111edfd0aae58ba3a0a9b4754100a2595d54ed0aaf51f",
-    "package.json": "a0cebac668584ed5f2f314a6de9c1304a20e0b4a505bd9119ab2489272a1dd2c",
+    "package.json": "bebd45ff3d780b5354c37acbd148ebf910fff953480411d0a1adf68b91c16967",
     ".codex/agents/bkit-build-challenge-1.toml": "f2ed38b2b25673af85382f8c945a04c642b80ebb55f7e62c5e793c947ac74fcd",
     ".codex/agents/bkit-build-challenge-2.toml": "a5b364d194c70d0eb75ab070bd9ead935a87f45e58969bd5513bb3cfd064a4ee",
     ".codex/agents/bkit-build-install-skills.toml": "4176cd2aae9844d1f43075cc8d5bd3a43f92504409234c393233d2a36ff6a57d",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "306d560a46ad73c99a97f9b95cd175dab686649bc2259dd1f429f407bc7b99b0",
+    ".bkit/cli.md": "9c8787f950a1e91cfec0b72c87c110b290a0ed69428099d8a743d15a219e8fb5",
     ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
     ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
     ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
diff --git a/dist/commands/ci/push-gate.js b/dist/commands/ci/push-gate.js
index d5e6eec25..d3083a575 100644
--- a/dist/commands/ci/push-gate.js
+++ b/dist/commands/ci/push-gate.js
@@ -8,7 +8,7 @@ import { readPackageJson } from "../../shared/package-json.js";
 import { scriptCommand } from "../../shared/package-manager.js";
 import { EXIT, git, LOCK_STATUS_FILE_ENV, outboxRoot, runGit } from "../lib.js";
 import { pidAlive } from "../workflow/disk.js";
-import { runGateUnderLock } from "../workflow/junit.js";
+import { BKIT_LOAD_CHECKED, runGateUnderLock } from "../workflow/junit.js";
 const UNIT = "bkit:gate:static-unit";
 const INTEGRATION = "bkit:gate:static-unit-integration";
 const SHA = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/;
@@ -140,18 +140,18 @@ export function runWithReceipt(cwd, gate, tolerated, run, log, waited = () => fa
  * proof. A tests-lock wait (the lock wrapper gave up, exit 75) leaves the receipt and its
  * markers as they were, and its status file is handed on to a caller that asked for one.
  */
-export function runPushGate(cwd, gate, log) {
+export function runPushGate(cwd, gate, log, opts = {}) {
     const pkg = readPackageJson(cwd);
     const script = pkg.ok ? scriptsOf(pkg.pkg)?.[gate] : null;
     if (typeof script !== "string" || script.trim() === "") {
         log(`package.json must declare a non-empty ${gate} script`);
         return EXIT.USAGE;
     }
-    const env = gitEnv();
+    const env = opts.skipLoadCheck ? { ...gitEnv(), [BKIT_LOAD_CHECKED]: "1" } : gitEnv();
     const lock = {};
     return runWithReceipt(cwd, gate, [], () => {
         log(`running ${scriptCommand(gate).join(" ")}`);
-        lock.run = runGateUnderLock(scriptCommand(gate), cwd, 2, { LOCAL_STACK_LOCK_WHO: env.LOCAL_STACK_LOCK_WHO || `bkit ci push-gate ${gate}` }, { base: env, forwardStatusTo: env[LOCK_STATUS_FILE_ENV] });
+        lock.run = runGateUnderLock(scriptCommand(gate), cwd, 2, { LOCAL_STACK_LOCK_WHO: env.LOCAL_STACK_LOCK_WHO || `bkit ci push-gate ${gate}` }, { base: env, forwardStatusTo: env[LOCK_STATUS_FILE_ENV], note: log });
         return lock.run.exitCode;
     }, log, () => lock.run?.lock === "lock-wait");
 }
diff --git a/dist/commands/land.js b/dist/commands/land.js
index 936da032c..1fab26915 100644
--- a/dist/commands/land.js
+++ b/dist/commands/land.js
@@ -177,7 +177,7 @@ function checkLanding(root, dir, base, log) {
     prepareLandInputs(root, dir, log);
     if (!unchanged())
         throw new CommandError(EXIT.NO, "landing preparation changed the checkout — nothing pushed");
-    const status = runPushGate(dir, gate, log);
+    const status = runPushGate(dir, gate, log, { skipLoadCheck: true });
     if (status !== 0)
         throw new CommandError(EXIT.NO, `landing ${gate} failed (exit ${status}) — nothing pushed`);
     if (!unchanged())
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index ed6c1c855..c02a5cefa 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -152,6 +152,14 @@ export function readLockStatus(file) {
         return null;
     return { lock, outcome, holder: fields.get("holder") ?? "" };
 }
+/** Write a tests-lock status file atomically (temp file beside it plus rename, three LF-ended lines). */
+export function writeLockStatus(file, status) {
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    const tmp = `${file}.tmp.${process.pid}.${randomUUID()}`;
+    const body = `lock=${status.lock}\noutcome=${status.outcome}\nholder=${status.holder}\n`;
+    fs.writeFileSync(tmp, body, "utf-8");
+    fs.renameSync(tmp, file);
+}
 /**
  * Classify a wrapped gate's result from its exit code and the status file only. `exitCode`
  * is null when a caller in between (git running a pre-push hook) collapsed the status, so
@@ -162,7 +170,7 @@ export function classifyLockOutcome(exitCode, status) {
     if (status === null || status.lock !== "tests")
         return "gate";
     const matches = (code) => exitCode === null || exitCode === code;
-    if (status.outcome === "gave-up" && matches(75))
+    if ((status.outcome === "gave-up" || status.outcome === "load-high") && matches(75))
         return "lock-wait";
     if (status.outcome === "refused" && matches(73))
         return "could-not-run";
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 6d416996e..484b156c6 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -3257,7 +3257,7 @@ export const branchesCommand = {
             run: regenerateVerb,
         },
         push: {
-            summary: "Push the current branch with exactly one git push: plain for dev/main, --force-with-lease otherwise; when the pre-push hook's lock status file says so, 81 tests lock held, 4 tests lock refused the run or stopped it at the hold limit.",
+            summary: "Push the current branch with exactly one git push: plain for dev/main, --force-with-lease otherwise; when the pre-push hook's lock status file says so, 81 tests lock held or push gate gave up on load, 4 tests lock refused the run or stopped it at the hold limit.",
             use: "workflow",
             flags: [
                 {
@@ -3303,7 +3303,7 @@ export const branchesCommand = {
             ],
             output: {
                 pushed: "true when the push ran and succeeded",
-                lockHolder: "the tests-lock holder on exit 81 (null otherwise)",
+                lockHolder: "the tests-lock holder or machine-load reading on exit 81 (null otherwise)",
                 replayed: "true when the run's commits went out as copies cherry-picked onto a fresh origin/dev (an in-place run on dev whose local dev holds other commits); sha is then the landed origin/dev commit",
                 ref: "the branch pushed — link handover artifacts to this ref; null when nothing was pushed",
                 sha: "HEAD commit pushed (null when not pushed)",
diff --git a/dist/commands/workflow/junit.js b/dist/commands/workflow/junit.js
index 97c482dbf..f156833ee 100644
--- a/dist/commands/workflow/junit.js
+++ b/dist/commands/workflow/junit.js
@@ -8,9 +8,98 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
 import { scriptCommand, testCommand } from "../../shared/package-manager.js";
-import { classifyLockOutcome, LOCK_STATUS_FILE_ENV, lockStatusFile, readLockStatus, } from "../lib.js";
+import { readBkitConfig } from "../../shared/settings.js";
+import { classifyLockOutcome, git, LOCK_STATUS_FILE_ENV, lockStatusFile, readLockStatus, writeLockStatus, } from "../lib.js";
+import { classify } from "./runtime.js";
 /** The env var naming the JUnit report path `bkit:test:file` must write. */
 export const REPORT_ENV = "BKIT_TEST_REPORT";
+/** Env marker on a command a test verb starts; a nested test verb skips the load check. */
+export const BKIT_LOAD_CHECKED = "BKIT_LOAD_CHECKED";
+const LOAD_POLL_MS = 5_000;
+const LOAD_NOTE_INTERVAL_MS = 60_000;
+const DEFAULT_LOAD_WAIT_S = 60;
+const sleepSync = (ms) => {
+    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
+};
+/**
+ * The machine 1-minute load limit for `cwd` under `env`, or null when the check is skipped:
+ * off the `LOCAL` runtime, at `maxLoadPerCore` 0, or under `BKIT_LOAD_CHECKED`. Never reads
+ * `process.env` directly; `env` is always an explicit input.
+ */
+function loadLimit(cwd, env) {
+    if ((env[BKIT_LOAD_CHECKED] ?? "") !== "")
+        return null;
+    const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    const root = common ? path.dirname(common) : cwd;
+    if (classify(env, root, () => undefined) !== "LOCAL")
+        return null;
+    const maxLoadPerCore = readBkitConfig(cwd).maxLoadPerCore;
+    if (maxLoadPerCore <= 0)
+        return null;
+    const cores = os.availableParallelism();
+    return { limit: maxLoadPerCore * cores, cores, maxLoadPerCore };
+}
+function parseWaitSeconds(raw) {
+    if (raw === undefined || !/^[0-9]+$/.test(raw))
+        return null;
+    return Number(raw);
+}
+/** Resolve the wait budget in seconds: explicit budget, else LOCAL_STACK_LOCK_WAIT_S, else BKIT_LOCK_WAIT_S, else 60. */
+export function resolveLoadBudgetS(env, budgetS) {
+    if (budgetS !== undefined)
+        return Math.max(0, budgetS);
+    return (parseWaitSeconds(env.LOCAL_STACK_LOCK_WAIT_S) ??
+        parseWaitSeconds(env.BKIT_LOCK_WAIT_S) ??
+        DEFAULT_LOAD_WAIT_S);
+}
+/**
+ * Wait until the machine's 1-minute load falls below `maxLoadPerCore * availableParallelism()`,
+ * polling every 5 seconds up to the budget. Writes a waiting note at the first high reading and
+ * then once per minute of clock time when `note` is provided; prints nothing when `note` is omitted.
+ */
+export function waitForRoom(opts) {
+    const cfg = loadLimit(opts.cwd, opts.env);
+    if (cfg === null) {
+        return { ok: true, waitedS: 0, load: null, limit: null, message: null };
+    }
+    const readLoad = opts.readLoad ?? (() => os.loadavg()[0]);
+    const now = opts.now ?? Date.now;
+    const sleep = opts.sleep ?? sleepSync;
+    const budgetMs = resolveLoadBudgetS(opts.env, opts.budgetS) * 1_000;
+    const startMs = now();
+    let lastNoteAtMs = null;
+    for (;;) {
+        const load = readLoad();
+        const elapsedMs = Math.max(0, now() - startMs);
+        if (load < cfg.limit) {
+            return {
+                ok: true,
+                waitedS: Math.round(elapsedMs / 1_000),
+                load,
+                limit: cfg.limit,
+                message: null,
+            };
+        }
+        if (opts.note &&
+            (lastNoteAtMs === null ||
+                (elapsedMs < budgetMs && elapsedMs - lastNoteAtMs >= LOAD_NOTE_INTERVAL_MS))) {
+            const leftS = Math.max(0, Math.ceil((budgetMs - elapsedMs) / 1_000));
+            opts.note(`waiting for room: 1-minute load ${load.toFixed(2)}, limit ${cfg.limit.toFixed(2)} (${cfg.cores} cores × ${cfg.maxLoadPerCore}), ${leftS} s left`);
+            lastNoteAtMs = elapsedMs;
+        }
+        if (elapsedMs >= budgetMs) {
+            const waitedS = Math.round(elapsedMs / 1_000);
+            return {
+                ok: false,
+                waitedS,
+                load,
+                limit: cfg.limit,
+                message: `1-minute load ${load.toFixed(2)}, limit ${cfg.limit.toFixed(2)}, waited ${waitedS} s`,
+            };
+        }
+        sleep(Math.min(LOAD_POLL_MS, budgetMs - elapsedMs));
+    }
+}
 /**
  * The environment `runToLog` hands its command: the caller's, plus `env`, without
  * pnpm's silent reporter. `pnpm -s` passes `npm_config_reporter=silent` to every
@@ -67,10 +156,40 @@ export function underTestsLock(run, forwardStatusTo) {
 }
 /**
  * Run a gate under the tests lock with its output in `log` (see `runToLog`): the gate's exit
- * code, the lock's status file, and the lock outcome the two give.
+ * code, the lock's status file, and the lock outcome the two give. Waits for the machine's
+ * 1-minute load to fall below the configured limit before starting the command.
  */
 export function runGateUnderLock(argv, cwd, log, env = {}, opts = {}) {
-    return underTestsLock((lockEnv) => runToLog(argv, cwd, log, { ...env, ...lockEnv }, opts.base), opts.forwardStatusTo);
+    return underTestsLock((lockEnv) => {
+        const effective = { ...(opts.base ?? process.env), ...env };
+        const room = waitForRoom({ cwd, env: effective, note: opts.note });
+        if (!room.ok) {
+            const line = `${room.message} — not started\n`;
+            if (typeof log === "string") {
+                fs.mkdirSync(path.dirname(log), { recursive: true });
+                fs.writeFileSync(log, line, "utf-8");
+            }
+            else {
+                fs.writeSync(log, line);
+            }
+            writeLockStatus(lockEnv[LOCK_STATUS_FILE_ENV], {
+                lock: "tests",
+                outcome: "load-high",
+                holder: room.message,
+            });
+            return 75;
+        }
+        const nextEnv = {
+            ...env,
+            ...lockEnv,
+            [BKIT_LOAD_CHECKED]: "1",
+        };
+        if (room.waitedS > 0) {
+            const budgetS = resolveLoadBudgetS(effective);
+            nextEnv.LOCAL_STACK_LOCK_WAIT_S = String(Math.max(0, budgetS - room.waitedS));
+        }
+        return runToLog(argv, cwd, log, nextEnv, opts.base);
+    }, opts.forwardStatusTo);
 }
 /**
  * The failing plus erroring cases across every `*.xml` under `dir`: `[]` for reports with
diff --git a/dist/commands/workflow/tests-changed.js b/dist/commands/workflow/tests-changed.js
index 7ff461b2e..dcf394b45 100644
--- a/dist/commands/workflow/tests-changed.js
+++ b/dist/commands/workflow/tests-changed.js
@@ -324,7 +324,7 @@ export function declares(dir, name) {
     return typeof body === "string" && body.trim() !== "";
 }
 export const testsChangedVerb = {
-    summary: `Check only the files changed since --base: run \`${BKIT_GATE_CHANGED_SCRIPT}\` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone).`,
+    summary: `Check only the files changed since --base: run \`${BKIT_GATE_CHANGED_SCRIPT}\` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone).`,
     use: "by-hand",
     flags: [
         HELPER_WHO_FLAG,
@@ -350,7 +350,7 @@ export const testsChangedVerb = {
         scope: "the command that ran, without the file arguments, or null",
         exitCode: "the gate's exit code, or null when nothing ran",
         verdict: "PASS / FAIL, or null when nothing ran or the gate could not run",
-        lockHolder: "tests-lock holder when the wait gave up, else null",
+        lockHolder: "tests-lock holder or machine-load reading when the wait gave up, else null",
     },
     exitCodes: {
         [EXIT_NO_GATE]: `neither \`${BKIT_GATE_CHANGED_SCRIPT}\` nor the --fallback gate is declared in package.json`,
@@ -423,7 +423,7 @@ export const testsChangedVerb = {
                 ...slopEnv,
                 LOCAL_STACK_LOCK_WAIT_S: String(waitS),
                 LOCAL_STACK_LOCK_WHO: who,
-            });
+            }, { note: ctx.log });
             for (const line of fs.readFileSync(log, "utf-8").split(/\r?\n/))
                 if (line !== "")
                     ctx.log(line);
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 141a2d50a..84cc58b78 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -2212,7 +2212,7 @@ export const testsCommand = {
             },
         },
         run: {
-            summary: "Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone).",
+            summary: "Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone).",
             use: "by-hand",
             flags: [
                 HELPER_WHO_FLAG,
@@ -2295,7 +2295,7 @@ export const testsCommand = {
                 artifact: "--artifact as given, else null",
                 clamp: "the artifact's clamp record (raw = the log, source = scope), else null",
                 row: `the ${TEST_RUN_ROW} row appended to --file ({type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source, tested?, failedTests?, failedTestsTruncated?, localEvidence?}; run = this step's test-run rows in the workflow's active run, this one included; tested = on a local row, the commit (no ref) holding the tree the gate ran on, left off when git cannot build it; failedTests = on a FAIL, each failing case as \`{file or classname} > {name}\` (a CI evidence round: \`job:{name}\` per failed job), unique, sorted, at most ${FAILED_TESTS_CAP}, failedTestsTruncated true when cut; localEvidence = optional {version, id, manifest, sha256} binding the private sealed capture for an executed local gate), else null; a tests-lock wait writes no row`,
-                lockHolder: "tests-lock holder when the wait gave up, else null",
+                lockHolder: "tests-lock holder or machine-load reading when the wait gave up, else null",
             },
             textOmit: ["clamp", "row"],
             exitCodes: {
@@ -2549,7 +2549,7 @@ export const testsCommand = {
                             ...slopEnv,
                             LOCAL_STACK_LOCK_WAIT_S: String(waitS),
                             LOCAL_STACK_LOCK_WHO: who,
-                        });
+                        }, { note: ctx.log });
                         return lock.run.exitCode;
                     };
                     // The required full gate leaves a push receipt, so the branch's first push
@@ -2569,7 +2569,9 @@ export const testsCommand = {
                         ? Number(tailRaw) > 0
                             ? tailLines(execLog, Number(tailRaw))
                             : []
-                        : logText.split(/\r?\n/).filter((line) => line.startsWith("[machine-lock]"));
+                        : lock.run?.status?.outcome === "load-high"
+                            ? logText.split(/\r?\n/).filter((line) => line !== "")
+                            : logText.split(/\r?\n/).filter((line) => line.startsWith("[machine-lock]"));
                     for (const line of lines)
                         ctx.log(line);
                     if (lockWait) {
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 8fd45d5ed..53dfb8a86 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1389,7 +1389,7 @@ function gateMerged(dir, branch) {
     const gate = diff.outside.length === 0 ? "bkit:gate:min" : requiredPushGate(dir);
     if (!gate)
         return `${branch} has no declared landing gate — nothing pushed`;
-    const status = runPushGate(dir, gate, () => { });
+    const status = runPushGate(dir, gate, () => { }, { skipLoadCheck: true });
     if (status !== 0)
         return `landing ${gate} failed (exit ${status}) on the merge of ${branch} — nothing pushed`;
     return null;
diff --git a/dist/install/modules/core.js b/dist/install/modules/core.js
index 2c19e3a6f..fc6d0b7ab 100644
--- a/dist/install/modules/core.js
+++ b/dist/install/modules/core.js
@@ -535,6 +535,7 @@ export const SEEDED_BKIT_DEFAULTS = {
     },
     workflows: {
         minFreeGb: CONFIG_DEFAULTS.diskMinFreeGb,
+        maxLoadPerCore: CONFIG_DEFAULTS.maxLoadPerCore,
         worktree: { copy: [...CONFIG_DEFAULTS.worktreeCopy], install: CONFIG_DEFAULTS.worktreeInstall },
         tasks: { ...CONFIG_DEFAULTS.tasks },
         ...withBuildPublish(askBlocks()),
diff --git a/dist/shared/settings.js b/dist/shared/settings.js
index e0bc7fde7..b2e12fd21 100644
--- a/dist/shared/settings.js
+++ b/dist/shared/settings.js
@@ -46,6 +46,7 @@ export const CONFIG_DEFAULTS = {
     worktreeCopy: [".env", ".env.local"],
     worktreeInstall: true,
     diskMinFreeGb: 40,
+    maxLoadPerCore: 1,
     issueTracker: DEFAULT_ISSUE_TRACKER,
     // The Status options of GitHub's Kanban and Team planning board templates.
     github: { project: null, projectUrl: null, progress: "In progress", review: "In review" },
@@ -205,6 +206,7 @@ export function readBkitConfig(root) {
     const generated = testing.ciGenerated;
     const copy = worktree.copy;
     const minFreeGb = workflows.minFreeGb;
+    const maxLoadPerCore = workflows.maxLoadPerCore;
     const lanes = testing.ciRequired;
     const book = testing.minPushPaths;
     const provider = opencode.default;
@@ -227,6 +229,9 @@ export function readBkitConfig(root) {
         diskMinFreeGb: typeof minFreeGb === "number" && Number.isFinite(minFreeGb) && minFreeGb >= 0
             ? minFreeGb
             : CONFIG_DEFAULTS.diskMinFreeGb,
+        maxLoadPerCore: typeof maxLoadPerCore === "number" && Number.isFinite(maxLoadPerCore) && maxLoadPerCore >= 0
+            ? maxLoadPerCore
+            : CONFIG_DEFAULTS.maxLoadPerCore,
         issueTracker: parseIssueTracker(tracker.default) ?? CONFIG_DEFAULTS.issueTracker,
         github: {
             project: github.project === false ? false : projectUrl ? parseGithubBoardUrl(projectUrl) : null,
diff --git a/package.json b/package.json
index 504ebeca1..1bf7ace17 100644
--- a/package.json
+++ b/package.json
@@ -236,7 +236,8 @@
           "ask": false,
           "maxAttempts": 2
         }
-      }
+      },
+      "maxLoadPerCore": 1
     },
     "prompts": {
       "roadmapNext": 25
diff --git a/vitest.setup.ts b/vitest.setup.ts
index 5ba5acd65..3f36de45f 100644
--- a/vitest.setup.ts
+++ b/vitest.setup.ts
@@ -1,8 +1,9 @@
 // vitest.setup.ts — runs in every test worker before its test files load.
 //
-// Five jobs: strip inherited git environment variables (below), fail any test that
+// Six jobs: strip inherited git environment variables (below), fail any test that
 // changes the git identity or core.bare of the repo the suite runs from, point the bkit
-// config and cache folders at an empty temp folder, and set the fixed CI / local test
+// config and cache folders at an empty temp folder, set `BKIT_LOAD_CHECKED=1` so fixture
+// CLI calls never wait on the machine's real load, set the fixed CI / local test
 // limits as each test file starts (bottom, via vitest.timeout-budget.ts), and give every
 // synchronous child call that sets no `timeout` the running test's remaining time, so a hung
 // child fails the test instead of blocking the worker (vitest.child-deadline.ts).
@@ -84,6 +85,10 @@ delete process.env.ANTIGRAVITY_APP_DATA_DIR;
 // write into the live run. A test of the journal sets `BKIT_ENGINE_JOURNAL` itself.
 process.env.BKIT_ENGINE_JOURNAL = "off";
 
+// Fixture CLI calls never wait on the machine's real 1-minute load (`commands/workflow/junit.ts`).
+// Tests of the load check delete `BKIT_LOAD_CHECKED` or pass an explicit environment without it.
+process.env.BKIT_LOAD_CHECKED = "1";
+
 // Corepack resolves its cache under `XDG_CACHE_HOME` when `COREPACK_HOME` is unset, so pin
 // `COREPACK_HOME` before redirecting `XDG_CACHE_HOME` to reuse the host's cached pnpm across
 // workers, and disable silent network downloads and latest-version fallback inside test workers.
