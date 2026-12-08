diff --git a/.bkit/cli.md b/.bkit/cli.md
index abb1f2f24..49188f2af 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -384,9 +384,10 @@ Run the deepest declared local gate, or one test file to record a red and audit

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `base` | workflow | `--log` `--file` `--workflow` `--out` | Check whether the failing tests of a red gate also fail on the commit the branch started from; exit 0 for every verdict. |
-| `changed` | by hand | `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
+| `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
-| `run` | by hand | **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
+| `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits. |
+| `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers. |
 | `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 0f18857d1..f83f78228 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -384,9 +384,10 @@ Run the deepest declared local gate, or one test file to record a red and audit

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `base` | workflow | `--log` `--file` `--workflow` `--out` | Check whether the failing tests of a red gate also fail on the commit the branch started from; exit 0 for every verdict. |
-| `changed` | by hand | `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
+| `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
-| `run` | by hand | **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
+| `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits. |
+| `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers. |
 | `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
diff --git a/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts b/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts
index d503ebf7c..462c4fc72 100644
--- a/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts
@@ -236,6 +236,12 @@ async function waitForOutput(process: ReturnType<typeof running>, text: string):
   throw new Error(`process did not print ${text}: ${process.output.stderr}`);
 }
 
+async function waitForPath(file: string): Promise<void> {
+  const until = Date.now() + BUDGET.hookTimeout;
+  while (!fs.existsSync(file) && Date.now() < until) await delay(20);
+  expect(fs.existsSync(file)).toBe(true);
+}
+
 function slotHolder(who: string, env: NodeJS.ProcessEnv) {
   return running(`take_local_stack_lock "${who}" tests || exit 1; echo acquired; sleep 30`, env);
 }
@@ -2051,6 +2057,195 @@ describe("machine lock waiting order", { timeout: BUDGET.testTimeout }, () => {
     holder.release();
   });
 
+  it("publishes the complete holder record after its start identity is available", async () => {
+    const fakeBin = path.join(tmp, "paused-ps");
+    const lookup = path.join(tmp, "lookup-started");
+    const resume = path.join(tmp, "lookup-resume");
+    const release = path.join(tmp, "holder-release");
+    fs.mkdirSync(fakeBin);
+    fs.writeFileSync(
+      path.join(fakeBin, "ps"),
+      `#!/bin/sh\n: > "${lookup}"\nwhile [ ! -f "${resume}" ]; do sleep 0.02; done\nexec /bin/ps "$@"\n`,
+      { mode: 0o755 },
+    );
+    const env = waitEnv({ PATH: [fakeBin, coreProbeBin(4), process.env.PATH].join(":") });
+    const holder = running(
+      `take_local_stack_lock atomic-holder tests || exit 1; echo acquired; while [ ! -f "${release}" ]; do sleep 0.02; done; release_local_stack_lock tests`,
+      env,
+    );
+    await waitForPath(lookup);
+    const holderFile = path.join(cache, "bkit", "machine-lock", "tests.lock.holder");
+    expect(fs.existsSync(holderFile)).toBe(false);
+    fs.writeFileSync(resume, "resume");
+    await waitForOutput(holder, "acquired");
+    const complete = fs.readFileSync(holderFile, "utf8");
+    expect(complete).toMatch(/^atomic-holder — .+\n$/);
+    expect(complete.split("\n")).toHaveLength(2);
+    expect(fs.readFileSync(holderFile + ".identity", "utf8")).toMatch(
+      /^atomic-holder — .+\nstarted=\S.+\n$/,
+    );
+    fs.writeFileSync(release, "release");
+    expect((await holder.done).status, holder.output.stderr).toBe(0);
+  });
+
+  it("keeps the legacy holder note separate from verified process identity", async () => {
+    const env = waitEnv();
+    const holder = await queueHolder(env, "tests");
+    const holderFile = path.join(cache, "bkit", "machine-lock", "tests.lock.holder");
+    const note = fs.readFileSync(holderFile, "utf8");
+    expect(note).toMatch(/^[^\n]+\n$/);
+    expect(note.trim()).toBe(run("local_stack_lock_holder tests", env).stdout.trim());
+    const observed = spawnSync("bash", [SCRIPT, "queue", "--json"], {
+      env,
+      encoding: "utf8",
+    });
+    expect(observed.status, observed.stderr).toBe(0);
+    expect(JSON.parse(observed.stdout)).toMatchObject({
+      holders: [{ state: "running", identity: { started: expect.stringMatching(/\S/) } }],
+    });
+    const identityFile = holderFile + ".identity";
+    expect(fs.readFileSync(identityFile, "utf8")).toContain(note);
+    holder.release();
+    await expect
+      .poll(() => [fs.existsSync(holderFile), fs.existsSync(identityFile)], {
+        timeout: BUDGET.hookTimeout,
+      })
+      .toEqual([false, false]);
+  });
+
+  it("structured queue retains an older holder without process identity as unknown", async () => {
+    const env = waitEnv();
+    const release = path.join(tmp, "legacy-release");
+    const holder = wrapped(
+      "legacy-helper",
+      env,
+      `echo acquired; while [ ! -f "${release}" ]; do sleep 0.05; done`,
+      { lock: "tests", script: OLD_LOCK_SCRIPT },
+    );
+    await waitForOutput(holder, "acquired");
+    const observed = spawnSync("bash", [SCRIPT, "queue", "--json"], {
+      env,
+      encoding: "utf8",
+    });
+    expect(observed.status, observed.stderr).toBe(0);
+    expect(JSON.parse(observed.stdout)).toMatchObject({
+      holders: [{ who: "legacy-helper", checkout: CHECKOUT, state: "unknown", identity: null }],
+    });
+    fs.writeFileSync(release, "release");
+    expect((await holder.done).status).toBe(0);
+  });
+
+  it("structured queue identifies a live waiter and its process instance", async () => {
+    const env = waitEnv();
+    const holder = await queueHolder(env, "tests");
+    const order = path.join(tmp, "order");
+    const waiter = await queuedWaiter("observed", env, order, "tests");
+    const pid = ticketPid(queueOf("tests"), "observed");
+    const result = spawnSync("bash", [SCRIPT, "queue", "--json"], { env, encoding: "utf-8" });
+    expect(result.status, result.stderr).toBe(0);
+    expect(() => JSON.parse(result.stdout)).not.toThrow();
+    const observed: unknown = JSON.parse(result.stdout);
+    expect(observed).toMatchObject({
+      entries: [{ who: "observed", checkout: CHECKOUT, state: "waiting", identity: { pid } }],
+    });
+    expect(observed).toMatchObject({
+      entries: [
+        {
+          identity: {
+            started: expect.stringMatching(/\S/),
+            ticket: expect.stringMatching(/^\d+\.\d{6}-\d+$/),
+          },
+        },
+      ],
+    });
+    expect(readLines(order)).toEqual([]);
+    holder.release();
+    await expectAllExit([waiter]);
+    expect(readLines(order)).toEqual(["observed"]);
+  });
+
+  it("structured queue distinguishes a held place from an active waiter", async () => {
+    const env = waitEnv();
+    const holder = await queueHolder(env, "tests");
+    const order = path.join(tmp, "order");
+    const expired = await queuedWaiter(
+      "parked",
+      { ...env, LOCAL_STACK_LOCK_WAIT_S: "1" },
+      order,
+      "tests",
+    );
+    expect((await expired.done).status).toBe(75);
+    await waitForHeldPlace(queueOf("tests"), "parked");
+    const waiter = await queuedWaiter("live", env, order, "tests");
+    const result = spawnSync("bash", [SCRIPT, "queue", "--json"], { env, encoding: "utf-8" });
+    expect(result.status, result.stderr).toBe(0);
+    expect(() => JSON.parse(result.stdout)).not.toThrow();
+    const observed: unknown = JSON.parse(result.stdout);
+    expect(observed).toMatchObject({
+      entries: [
+        { who: "parked", state: "held", identity: null },
+        { who: "live", state: "waiting", identity: { pid: ticketPid(queueOf("tests"), "live") } },
+      ],
+    });
+    holder.release();
+    await expectAllExit([waiter]);
+    expect(readLines(order)).toEqual(["live"]);
+  });
+
+  it("structured queue preserves ambiguity and rejects dead or unverifiable tickets", async () => {
+    const env = waitEnv();
+    const holder = await queueHolder(env, "tests");
+    const order = path.join(tmp, "order");
+    const first = await queuedWaiter("duplicate", env, order, "tests");
+    const second = wrapped("duplicate", env, `echo duplicate >> "${order}"`, { lock: "tests" });
+    await expect
+      .poll(() => ticketsIn(queueOf("tests")).length, { timeout: BUDGET.hookTimeout })
+      .toBe(2);
+    const dead = path.join(queueOf("tests"), "1.000001-99999999");
+    fs.writeFileSync(dead, `unverifiable — ${CHECKOUT}\nslots=1\n`);
+    const result = spawnSync("bash", [SCRIPT, "queue", "--json"], { env, encoding: "utf-8" });
+    expect(result.status, result.stderr).toBe(0);
+    expect(() => JSON.parse(result.stdout)).not.toThrow();
+    const observed: unknown = JSON.parse(result.stdout);
+    expect(observed).toMatchObject({
+      entries: [
+        { who: "duplicate", state: "waiting" },
+        { who: "duplicate", state: "waiting" },
+      ],
+    });
+    expect(result.stdout).not.toContain("unverifiable");
+    expect(fs.existsSync(dead)).toBe(false);
+    expect(ticketsIn(queueOf("tests"))).toHaveLength(2);
+    holder.release();
+    await expectAllExit([first, second]);
+    expect(readLines(order)).toEqual(["duplicate", "duplicate"]);
+  });
+
+  it("structured queue leaves plain queue and slot ordering unchanged", async () => {
+    const env = waitEnv();
+    const holder = await queueHolder(env, "tests");
+    const order = path.join(tmp, "order");
+    const first = await queuedWaiter("first", env, order, "tests");
+    const second = await queuedWaiter("second", env, order, "tests");
+    const before = spawnSync("bash", [SCRIPT, "queue"], { env, encoding: "utf-8" });
+    const structured = spawnSync("bash", [SCRIPT, "queue", "--json"], { env, encoding: "utf-8" });
+    expect(structured.status, structured.stderr).toBe(0);
+    expect(() => JSON.parse(structured.stdout)).not.toThrow();
+    expect(JSON.parse(structured.stdout)).toMatchObject({
+      entries: [{ who: "first" }, { who: "second" }],
+    });
+    const after = spawnSync("bash", [SCRIPT, "queue"], { env, encoding: "utf-8" });
+    expect(before.status, before.stderr).toBe(0);
+    expect(after.status, after.stderr).toBe(0);
+    expect(after.stdout).toBe(before.stdout);
+    expect(after.stdout).toBe(`first — ${CHECKOUT}\nsecond — ${CHECKOUT}\n`);
+    expect(readLines(order)).toEqual([]);
+    expect(holder.proc.child.exitCode).toBeNull();
+    holder.release();
+    await expectAllExit([first, second]);
+    expect(readLines(order)).toEqual(["first", "second"]);
+  });
+
   it("the queue subcommand lists live tickets and held places as who and checkout lines", async () => {
     const env = waitEnv();
     const queue = queueOf("tests");
diff --git a/.bkit/core/engine/commands/workflow/tests-changed.ts b/.bkit/core/engine/commands/workflow/tests-changed.ts
index 68e658b80..d5daccea0 100644
--- a/.bkit/core/engine/commands/workflow/tests-changed.ts
+++ b/.bkit/core/engine/commands/workflow/tests-changed.ts
@@ -10,6 +10,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 
 import { BKIT_GATE_CHANGED_SCRIPT } from "../../install/manifest.js";
+import { HELPER_WHO_FLAG, helperGateWho } from "./tests-jump.js";
 import { CommandError, EXIT, git, runGit, wholeNumber, type VerbSpec } from "../lib.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
@@ -169,6 +170,7 @@ export const testsChangedVerb: VerbSpec = {
   summary: `Check only the files changed since --base: run \`${BKIT_GATE_CHANGED_SCRIPT}\` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone).`,
   use: "by-hand",
   flags: [
+    HELPER_WHO_FLAG,
     {
       name: "lock-wait-s",
       type: "string",
@@ -256,7 +258,7 @@ export const testsChangedVerb: VerbSpec = {
     }
     const scope = scriptCommand(gate).join(" ");
     ctx.log(`running ${scope}`);
-    const who = `bkit tests changed ${gate}`;
+    const who = helperGateWho(ctx.flags.who, `bkit tests changed ${gate}`);
     const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tests-changed-"));
     const log = path.join(dir, "out.log");
     let run;
diff --git a/.bkit/core/engine/commands/workflow/tests-jump.ts b/.bkit/core/engine/commands/workflow/tests-jump.ts
index 287f30669..73e559d26 100644
--- a/.bkit/core/engine/commands/workflow/tests-jump.ts
+++ b/.bkit/core/engine/commands/workflow/tests-jump.ts
@@ -10,14 +10,27 @@
 import { spawnSync } from "node:child_process";
 import * as path from "node:path";
 
-import { CommandError, EXIT, type VerbSpec } from "../lib.js";
+import { CommandError, EXIT, type FlagSpec, type FlagValue, type VerbSpec } from "../lib.js";
 import { getTemplatesRoot } from "../../shared/package-roots.js";
 
 /** Exit code: the lock script could not read the queue or write the jump marker. */
 export const EXIT_JUMP_FAILED = 3;
 
+export const HELPER_WHO_FLAG: FlagSpec = {
+  name: "who",
+  type: "string",
+  help: "unique helper gate name for progress observation (default: the command's run name)",
+};
+
+export function helperGateWho(value: FlagValue, fallback: string): string {
+  if (value === undefined) return fallback;
+  if (typeof value !== "string" || !value.trim() || /[\r\n\0]/.test(value) || value.includes(" — "))
+    throw new CommandError(EXIT.USAGE, "--who must name one helper on a single line");
+  return value;
+}
+
 /** Run a queue subcommand of the template's lock script on the tests lock. */
-function lockScript(args: string[]): { status: number; stdout: string; stderr: string } {
+export function lockScript(args: string[]): { status: number; stdout: string; stderr: string } {
   const script = path.join(getTemplatesRoot(), "scripts", "ci", "bkit-machine-lock.sh");
   const res = spawnSync("bash", [script, args[0]!, "--lock", "tests", ...args.slice(1)], {
     encoding: "utf-8",
diff --git a/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
index f30b2c313..b2eff6a25 100644
--- a/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
@@ -507,6 +507,187 @@ async function waitForQueued(text: string): Promise<void> {
   expect(queued()).toBe(true);
 }
 
+describe("bkit tests helper progress", () => {
+  const who = `bkit tests run ${GATE} helper gate`;
+  const progress = (invocation = "helper-invocation") =>
+    execute([
+      "progress",
+      `--who=${who}`,
+      `--checkout=${cwd}`,
+      `--invocation=${invocation}`,
+      "--budget-ms=1200000",
+      `--snapshot=${path.join(tmp, "helper-progress.json")}`,
+    ]);
+  const helperArgs = (log: string) => [
+    ...runArgs(log),
+    "--lock-wait-s=30",
+    "--fid=helper",
+    "--step=gate",
+  ];
+
+  it("helper progress observes its exact live waiter and then running work", async () => {
+    const initial = progress();
+    expect(initial.status, initial.stderr).toBe(0);
+    expect(output(initial)).toMatchObject({ state: "unknown", creditedWaitMs: 0 });
+    const holder = await hold();
+    const release = path.join(tmp, "gate-release");
+    const helper = start(helperArgs("logs/helper.md"), {
+      GATE_ID: "helper",
+      GATE_RELEASE_FILE: release,
+    });
+    await waitForQueued(who);
+    const first = progress();
+    expect(first.status, first.stderr).toBe(0);
+    expect(output(first)).toMatchObject({ state: "waiting", creditedWaitMs: 0 });
+    const second = progress();
+    expect(second.status, second.stderr).toBe(0);
+    expect(output(second)).toMatchObject({ state: "waiting", creditedWaitMs: expect.any(Number) });
+    expect(output(second).creditedWaitMs).toBeGreaterThan(0);
+    expect(events()).toEqual([]);
+    holder.child.kill("SIGTERM");
+    await holder.done;
+    await waitForFile(eventsFile, '"event":"start"', helper.child);
+    expect(events().map((event) => [event.id, event.event])).toEqual([["helper", "start"]]);
+    const acquired = progress();
+    expect(acquired.status, acquired.stderr).toBe(0);
+    expect(output(acquired)).toMatchObject({ state: "running" });
+    const wrongCheckout = execute([
+      "progress",
+      `--who=${who}`,
+      `--checkout=${path.join(tmp, "another-checkout")}`,
+      "--invocation=other-helper",
+      "--budget-ms=1200000",
+      `--snapshot=${path.join(tmp, "other-progress.json")}`,
+    ]);
+    expect(wrongCheckout.status, wrongCheckout.stderr).toBe(0);
+    expect(output(wrongCheckout)).toMatchObject({ state: "unknown", creditedWaitMs: 0 });
+    fs.writeFileSync(release, "release");
+    const result = await helper.done;
+    expect(result.status, result.stderr).toBe(0);
+    expect(events().map((event) => [event.id, event.event])).toEqual([
+      ["helper", "start"],
+      ["helper", "end"],
+    ]);
+  });
+
+  it("helper progress preserves duplicate-name uncertainty and unrelated lock owners", async () => {
+    const initial = progress();
+    expect(initial.status, initial.stderr).toBe(0);
+    const holder = await hold();
+    const holderFile = path.join(cache, "bkit", "machine-lock", "tests.lock.holder");
+    const originalHolder = fs.readFileSync(holderFile, "utf8");
+    const first = start(helperArgs("logs/duplicate-a.md"), { GATE_ID: "a" });
+    await waitForQueued(who);
+    const second = start(helperArgs("logs/duplicate-b.md"), { GATE_ID: "b" });
+    await expect
+      .poll(
+        () => fs.readdirSync(queueDir()).filter((name) => /^\d+\.\d{6}-\d+$/.test(name)).length,
+        { timeout: BUDGET.hookTimeout },
+      )
+      .toBe(2);
+    const ambiguous = progress();
+    expect(ambiguous.status, ambiguous.stderr).toBe(0);
+    expect(output(ambiguous)).toMatchObject({ state: "ambiguous", creditedWaitMs: 0 });
+    expect(events()).toEqual([]);
+    expect(holder.child.exitCode).toBeNull();
+    expect(fs.readFileSync(holderFile, "utf8")).toBe(originalHolder);
+    expect(jumpMarkers()).toEqual([]);
+    holder.child.kill("SIGTERM");
+    await holder.done;
+    const results = await Promise.all([first.done, second.done]);
+    expect(results.map((result) => result.status)).toEqual([0, 0]);
+    expect(
+      events()
+        .filter((event) => event.event === "start")
+        .map((event) => event.id),
+    ).toEqual(["a", "b"]);
+  });
+});
+
+describe("helper progress state protection", () => {
+  const probe = (snapshot: string, who = "private helper") =>
+    execute([
+      "progress",
+      `--who=${who}`,
+      `--checkout=${cwd}`,
+      "--invocation=private-invocation",
+      "--budget-ms=1200000",
+      `--snapshot=${snapshot}`,
+    ]);
+
+  it("preserves unrelated files and expires damaged owned snapshots", () => {
+    const snapshot = path.join(tmp, "private-progress.json");
+    fs.writeFileSync(snapshot, "existing user notes");
+    const refused = probe(snapshot);
+    expect(refused.status).toBe(2);
+    expect(fs.readFileSync(snapshot, "utf8")).toBe("existing user notes");
+    fs.writeFileSync(snapshot, JSON.stringify({ kind: "bkit-helper-progress", schema: "damaged" }));
+    const expired = probe(snapshot);
+    expect(expired.status, expired.stderr).toBe(0);
+    expect(output(expired)).toMatchObject({ state: "unknown", remainingMs: 0, creditedWaitMs: 0 });
+    expect(fs.statSync(snapshot).mode & 0o777).toBe(0o600);
+    const next = probe(snapshot);
+    expect(output(next)).toMatchObject({ state: "unknown", remainingMs: 0, creditedWaitMs: 0 });
+  });
+
+  it("observes a unique helper identity through the real changed-files gate", async () => {
+    const who = "bkit helper private-invocation";
+    const snapshot = path.join(tmp, "private-progress.json");
+    expect(probe(snapshot, who).status).toBe(0);
+    fs.appendFileSync(path.join(cwd, TEST), "\n");
+    const holder = await hold();
+    const release = path.join(tmp, "gate-release");
+    const helper = start(["changed", `--who=${who}`, "--lock-wait-s=30"], {
+      GATE_ID: "unique-helper",
+      GATE_RELEASE_FILE: release,
+    });
+    await waitForQueued(who);
+    const waiting = probe(snapshot, who);
+    expect(waiting.status, waiting.stderr).toBe(0);
+    expect(output(waiting)).toMatchObject({ state: "waiting" });
+    expect(events()).toEqual([]);
+    holder.child.kill("SIGTERM");
+    await holder.done;
+    await waitForFile(eventsFile, '"event":"start"', helper.child);
+    expect(events()[0]!.env.LOCAL_STACK_LOCK_WHO).toBe(who);
+    const acquired = probe(snapshot, who);
+    expect(output(acquired)).toMatchObject({ state: "running" });
+    fs.writeFileSync(release, "release");
+    expect((await helper.done).status).toBe(0);
+  });
+
+  it("charges an unavailable queue observation before a later verified wait", async () => {
+    const who = "bkit helper interrupted-observation";
+    const snapshot = path.join(tmp, "private-progress.json");
+    expect(probe(snapshot, who).status).toBe(0);
+    const holder = await hold();
+    fs.appendFileSync(path.join(cwd, TEST), "\n");
+    const helper = start(["changed", `--who=${who}`, "--lock-wait-s=30"]);
+    await waitForQueued(who);
+    expect(output(probe(snapshot, who))).toMatchObject({ state: "waiting", creditedWaitMs: 0 });
+    const blocked = path.join(tmp, "blocked-cache");
+    fs.writeFileSync(blocked, "file instead of cache");
+    const unavailable = execute(
+      [
+        "progress",
+        `--who=${who}`,
+        `--checkout=${cwd}`,
+        "--invocation=private-invocation",
+        "--budget-ms=1200000",
+        `--snapshot=${snapshot}`,
+      ],
+      { XDG_CACHE_HOME: blocked },
+    );
+    expect(unavailable.status, unavailable.stderr).toBe(0);
+    expect(output(unavailable)).toMatchObject({ state: "unknown", creditedWaitMs: 0 });
+    expect(output(unavailable).chargedMs).toBeGreaterThan(0);
+    expect(output(probe(snapshot, who))).toMatchObject({ state: "waiting", creditedWaitMs: 0 });
+    holder.child.kill("SIGTERM");
+    await holder.done;
+    expect((await helper.done).status).toBe(0);
+  });
+});
+
 describe("bkit tests jump", () => {
   const whoOf = (fid: string) => `bkit tests run ${GATE} ${fid} gate`;
   const waiterArgs = (fid: string) => [
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 42a32c887..9b7e6a043 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -1,5 +1,6 @@
 import { spawnSync } from "node:child_process";
-import * as fs from "node:fs";
+import fsModule, * as fs from "node:fs";
+import { syncBuiltinESMExports } from "node:module";
 import * as os from "node:os";
 import * as path from "node:path";
 
@@ -44,6 +45,7 @@ import {
 import { parseJunit, reportFailures, type JunitCase } from "./junit";
 import { writeStepRow } from "./steps";
 import { gappedTasks } from "./tasks";
+import * as testsJump from "./tests-jump";
 
 const dirs: string[] = [];
 const tmp = (prefix: string) => {
@@ -113,6 +115,271 @@ async function run(argv: string[], at = cwd, verb = "run") {
 const BUILD = [...BKIT_BUILD_GATES.map((g) => `--gate=${g}`), "--log=logs/test.md"];
 const readLog = () => fs.readFileSync(path.join(cwd, "logs/test.md"), "utf-8");
 
+describe("helper fallback accounting", () => {
+  const identity = {
+    who: "bkit tests changed helper-1",
+    checkout: "/fixture/checkout",
+    invocation: "helper-invocation-1",
+    budgetMs: 1200,
+    host: "fixture-host",
+    clock: "fixture-boot",
+  };
+  const waiting = {
+    state: "waiting",
+    identity: { pid: 123, started: "process-start-1", ticket: "1.000001-123" },
+  };
+
+  async function account(
+    previous: unknown,
+    nowMs: number,
+    observation: unknown,
+    overrides: Partial<typeof identity> = {},
+  ): Promise<unknown> {
+    const module: Record<string, unknown> = await import("./tests");
+    const reducer = module.helperProgressBudget;
+    expect(
+      reducer,
+      "the tests command exports its controlled-clock accounting function",
+    ).toBeTypeOf("function");
+    if (typeof reducer !== "function") throw new Error("helperProgressBudget is unavailable");
+    const result: unknown = Reflect.apply(reducer, undefined, [
+      {
+        ...identity,
+        ...overrides,
+        previous,
+        nowMs,
+        observation,
+      },
+    ]);
+    return result;
+  }
+
+  it("helper budget excludes only the same continuously verified waiter", async () => {
+    const initial = await account(null, 1000, waiting);
+    expect(initial).toMatchObject({ creditedWaitMs: 0, chargedMs: 0, remainingMs: 1200 });
+    const stillWaiting = await account(initial, 1600, waiting);
+    expect(stillWaiting).toMatchObject({ creditedWaitMs: 600, chargedMs: 0, remainingMs: 1200 });
+    const running = await account(stillWaiting, 1800, { state: "running" });
+    expect(running).toMatchObject({ creditedWaitMs: 600, chargedMs: 200, remainingMs: 1000 });
+    const finished = await account(running, 2100, { state: "unknown" });
+    expect(finished).toMatchObject({ creditedWaitMs: 600, chargedMs: 500, remainingMs: 700 });
+  });
+
+  it("helper budget charges held places running work and unknown observations", async () => {
+    for (const state of ["held", "running", "unknown", "ambiguous"]) {
+      const initial = await account(null, 1000, { state });
+      const elapsed = await account(initial, 1700, { state });
+      expect(elapsed, state).toMatchObject({ creditedWaitMs: 0, chargedMs: 700, remainingMs: 500 });
+      expect(await account(elapsed, 2400, { state }), state).toMatchObject({
+        creditedWaitMs: 0,
+        chargedMs: 1400,
+        remainingMs: 0,
+      });
+    }
+  });
+
+  it("helper budget does not bridge repeated invocations or reused process identities", async () => {
+    const initial = await account(null, 1000, waiting);
+    const credited = await account(initial, 1500, waiting);
+    for (const changed of [
+      { ...waiting, identity: { ...waiting.identity, ticket: "2.000001-123" } },
+      { ...waiting, identity: { ...waiting.identity, started: "reused-pid-start" } },
+      { ...waiting, identity: { ...waiting.identity, pid: 124 } },
+    ]) {
+      expect(await account(credited, 1900, changed)).toMatchObject({
+        creditedWaitMs: 500,
+        chargedMs: 400,
+        remainingMs: 800,
+      });
+    }
+    const restarted = await account(credited, 1900, waiting, { invocation: "helper-invocation-2" });
+    expect(restarted).toMatchObject({ state: "unknown", creditedWaitMs: 0, remainingMs: 0 });
+    expect(await account(null, 1900, waiting, { invocation: "helper-invocation-2" })).toMatchObject(
+      {
+        creditedWaitMs: 0,
+        chargedMs: 0,
+        remainingMs: 1200,
+      },
+    );
+  });
+
+  it("helper budget rejects mismatched snapshots and invalid clock continuity", async () => {
+    const initial = await account(null, 1000, waiting);
+    const credited = await account(initial, 1500, waiting);
+    for (const previous of [{}, { creditedWaitMs: 999999999 }, "malformed snapshot"]) {
+      const result = await account(previous, 1800, waiting);
+      expect(result).toMatchObject({ state: "unknown", creditedWaitMs: 0, remainingMs: 0 });
+    }
+    for (const overrides of [
+      { checkout: "/different/checkout" },
+      { who: "another helper" },
+      { host: "different-host" },
+      { clock: "different-boot" },
+      { budgetMs: 2400 },
+    ]) {
+      expect(await account(credited, 1800, waiting, overrides)).toMatchObject({
+        state: "unknown",
+        creditedWaitMs: 0,
+        remainingMs: 0,
+      });
+    }
+    expect(await account(credited, 900, waiting)).toMatchObject({
+      state: "unknown",
+      creditedWaitMs: 0,
+      remainingMs: 0,
+    });
+    expect(await account(credited, Number.NaN, waiting)).toMatchObject({
+      state: "unknown",
+      creditedWaitMs: 0,
+      remainingMs: 0,
+    });
+  });
+});
+
+it("helper progress charges an unknown holder matching its verified waiter", async () => {
+  const who = "mixed-version helper";
+  const waiting = {
+    who,
+    checkout: cwd,
+    state: "waiting",
+    identity: { pid: 123, started: "fixture-start", ticket: "1.000001-123" },
+  };
+  const queue = vi.spyOn(testsJump, "lockScript").mockReturnValue({
+    status: 0,
+    stdout: JSON.stringify({
+      entries: [waiting],
+      holders: [{ who, checkout: cwd, state: "unknown", identity: null }],
+    }),
+    stderr: "",
+  });
+  try {
+    const result = await run(
+      [
+        `--who=${who}`,
+        `--checkout=${cwd}`,
+        "--invocation=fixture-invocation",
+        "--budget-ms=1200",
+        `--snapshot=${path.join(cwd, "mixed-version-progress.json")}`,
+      ],
+      cwd,
+      "progress",
+    );
+    expect(result.code, result.err).toBe(0);
+    expect(result.json).toMatchObject({ state: "ambiguous", identity: null });
+    const { helperProgressBudget } = await import("./tests");
+    const scope = {
+      who,
+      checkout: cwd,
+      invocation: "fixture-invocation",
+      budgetMs: 1200,
+      host: "fixture-host",
+      clock: "fixture-clock",
+    };
+    const initial = helperProgressBudget({
+      ...scope,
+      previous: null,
+      nowMs: 1000,
+      observation: waiting,
+    });
+    const ambiguous = helperProgressBudget({
+      ...scope,
+      previous: initial,
+      nowMs: 1600,
+      observation: result.json,
+    });
+    expect(ambiguous).toMatchObject({ creditedWaitMs: 0, chargedMs: 600, remainingMs: 600 });
+    expect(
+      helperProgressBudget({
+        ...scope,
+        previous: ambiguous,
+        nowMs: 2200,
+        observation: result.json,
+      }),
+    ).toMatchObject({ creditedWaitMs: 0, chargedMs: 1200, remainingMs: 0 });
+  } finally {
+    queue.mockRestore();
+  }
+});
+
+function failLinuxBootIdentity() {
+  const platform = Object.getOwnPropertyDescriptor(process, "platform");
+  if (!platform) throw new Error("process.platform descriptor is unavailable");
+  const read = fs.readFileSync;
+  const readSpy = vi.spyOn(fsModule, "readFileSync").mockImplementation((...args) => {
+    if (args[0] === "/proc/sys/kernel/random/boot_id")
+      throw new Error("fixture boot identity unavailable");
+    return read(...args);
+  });
+  syncBuiltinESMExports();
+  Object.defineProperty(process, "platform", { value: "linux", configurable: true });
+  return {
+    read,
+    restore: () => {
+      readSpy.mockRestore();
+      syncBuiltinESMExports();
+      Object.defineProperty(process, "platform", platform);
+    },
+  };
+}
+
+describe("helper progress clock failures", () => {
+  it("persists an expired unknown snapshot when the Linux boot identity cannot be read", async () => {
+    const snapshot = path.join(cwd, "helper-progress.json");
+    const scope = {
+      who: "clock-error helper",
+      checkout: cwd,
+      invocation: "clock-error-invocation",
+      budgetMs: 1200000,
+      host: os.hostname(),
+      clock: "fixture-boot",
+    };
+    const { helperProgressBudget } = await import("./tests");
+    const waiting = helperProgressBudget({
+      ...scope,
+      previous: null,
+      nowMs: 1000,
+      observation: {
+        state: "waiting",
+        identity: { pid: 123, started: "fixture-start", ticket: "1.000001-123" },
+      },
+    });
+    fs.writeFileSync(snapshot, JSON.stringify({ kind: "bkit-helper-progress", ...waiting }));
+    const failedClock = failLinuxBootIdentity();
+    try {
+      const result = await run(
+        [
+          "--who=clock-error helper",
+          `--checkout=${cwd}`,
+          "--invocation=clock-error-invocation",
+          "--budget-ms=1200000",
+          `--snapshot=${snapshot}`,
+        ],
+        cwd,
+        "progress",
+      );
+      expect(result.code, result.err).toBe(0);
+      expect(result.err).toContain("fixture boot identity unavailable");
+      expect(result.json).toMatchObject({
+        state: "unknown",
+        creditedWaitMs: 0,
+        remainingMs: 0,
+      });
+      const saved = JSON.parse(failedClock.read(snapshot, "utf8"));
+      expect(saved).toMatchObject({ state: "unknown", clock: "", remainingMs: 0 });
+      expect(
+        helperProgressBudget({
+          ...scope,
+          previous: saved,
+          nowMs: Number(process.hrtime.bigint()) / 1e6,
+          observation: waiting,
+        }),
+      ).toMatchObject({ state: "unknown", creditedWaitMs: 0, remainingMs: 0 });
+    } finally {
+      failedClock.restore();
+    }
+  });
+});
+
 function ciRoundFixture() {
   const selection = {
     mode: "ci",
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 8c19db1d4..e3d8e393f 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -87,8 +87,9 @@ import {
   testsChangedVerb,
 } from "./tests-changed.js";
 import { ORIGIN_DEV, featureBase } from "./feature-base.js";
-import { testsJumpVerb } from "./tests-jump.js";
+import { HELPER_WHO_FLAG, helperGateWho, lockScript, testsJumpVerb } from "./tests-jump.js";
 import { readPlanRows } from "./ledgers.js";
+import { acquirePublicationLock, releasePublicationLock } from "./locks.js";
 
 /** Exit code: no candidate gate is declared in package.json. */
 export const EXIT_NO_GATE = 3;
@@ -2173,6 +2174,248 @@ function writeAuditReport(
   fs.writeFileSync(log, `${out.join("\n")}\n`);
 }
 
+type HelperState = "waiting" | "held" | "running" | "unknown" | "ambiguous";
+
+interface WaitIdentity {
+  pid: number;
+  started: string;
+  ticket: string;
+}
+
+interface HelperObservation {
+  state: HelperState;
+  identity: WaitIdentity | null;
+}
+
+interface HelperProgressInput {
+  who: string;
+  checkout: string;
+  invocation: string;
+  budgetMs: number;
+  host: string;
+  clock: string;
+  nowMs: number;
+  observation: unknown;
+  previous: unknown;
+}
+
+interface HelperProgressSnapshot extends HelperObservation {
+  schema: 1;
+  who: string;
+  checkout: string;
+  invocation: string;
+  budgetMs: number;
+  host: string;
+  clock: string;
+  startedMs: number;
+  nowMs: number;
+  creditedWaitMs: number;
+  chargedMs: number;
+  remainingMs: number;
+}
+
+const progressRecord = (value: unknown): value is Record<string, unknown> =>
+  value !== null && typeof value === "object" && !Array.isArray(value);
+
+function waitIdentity(value: unknown): value is WaitIdentity {
+  return (
+    progressRecord(value) &&
+    typeof value.pid === "number" &&
+    Number.isSafeInteger(value.pid) &&
+    value.pid > 0 &&
+    typeof value.started === "string" &&
+    value.started.trim().length > 0 &&
+    typeof value.ticket === "string" &&
+    /^\d+\.\d{6}-\d+$/.test(value.ticket)
+  );
+}
+
+function helperObservation(value: unknown): HelperObservation {
+  if (!progressRecord(value)) return { state: "unknown", identity: null };
+  if (value.state === "waiting" && waitIdentity(value.identity))
+    return { state: "waiting", identity: value.identity };
+  if (value.state === "held" || value.state === "running" || value.state === "ambiguous")
+    return { state: value.state, identity: null };
+  return { state: "unknown", identity: null };
+}
+
+function progressSnapshot(value: unknown): value is HelperProgressSnapshot {
+  if (!progressRecord(value) || value.schema !== 1) return false;
+  for (const key of ["who", "checkout", "invocation", "host", "clock"]) {
+    if (typeof value[key] !== "string" || value[key].length === 0) return false;
+  }
+  for (const key of [
+    "budgetMs",
+    "startedMs",
+    "nowMs",
+    "creditedWaitMs",
+    "chargedMs",
+    "remainingMs",
+  ]) {
+    if (typeof value[key] !== "number" || !Number.isFinite(value[key]) || value[key] < 0)
+      return false;
+  }
+  const { budgetMs, startedMs, nowMs, creditedWaitMs, chargedMs, remainingMs } = value;
+  if (
+    typeof budgetMs !== "number" ||
+    typeof startedMs !== "number" ||
+    typeof nowMs !== "number" ||
+    typeof creditedWaitMs !== "number" ||
+    typeof chargedMs !== "number" ||
+    typeof remainingMs !== "number"
+  )
+    return false;
+  return (
+    budgetMs > 0 &&
+    nowMs >= startedMs &&
+    Math.abs(nowMs - startedMs - creditedWaitMs - chargedMs) < 0.01 &&
+    remainingMs === Math.max(0, budgetMs - chargedMs) &&
+    helperObservation(value).state === value.state &&
+    (value.state !== "waiting" || waitIdentity(value.identity))
+  );
+}
+
+/** Charge every interval except two observations of the same verified waiting instance. */
+export function helperProgressBudget(input: HelperProgressInput): HelperProgressSnapshot {
+  const { previous, observation, nowMs, ...scope } = input;
+  const current = helperObservation(observation);
+  const validClock = Number.isFinite(nowMs) && nowMs >= 0 && scope.clock.length > 0;
+  const base: HelperProgressSnapshot = {
+    schema: 1,
+    ...scope,
+    ...current,
+    startedMs: validClock ? nowMs : 0,
+    nowMs: validClock ? nowMs : 0,
+    creditedWaitMs: 0,
+    chargedMs: 0,
+    remainingMs: scope.budgetMs,
+  };
+  if (validClock && previous === null) return base;
+  if (
+    !validClock ||
+    !progressSnapshot(previous) ||
+    previous.who !== scope.who ||
+    previous.checkout !== scope.checkout ||
+    previous.invocation !== scope.invocation ||
+    previous.budgetMs !== scope.budgetMs ||
+    previous.host !== scope.host ||
+    previous.clock !== scope.clock ||
+    previous.nowMs > nowMs
+  ) {
+    return {
+      ...base,
+      state: "unknown",
+      identity: null,
+      startedMs: base.nowMs,
+      chargedMs: scope.budgetMs,
+      remainingMs: 0,
+    };
+  }
+  const continuous =
+    current.state === "waiting" &&
+    previous.state === "waiting" &&
+    current.identity !== null &&
+    previous.identity !== null &&
+    current.identity.pid === previous.identity.pid &&
+    current.identity.started === previous.identity.started &&
+    current.identity.ticket === previous.identity.ticket;
+  const interval = nowMs - previous.nowMs;
+  const creditedWaitMs = previous.creditedWaitMs + (continuous ? interval : 0);
+  const chargedMs = previous.chargedMs + (continuous ? 0 : interval);
+  return {
+    ...base,
+    startedMs: previous.startedMs,
+    creditedWaitMs,
+    chargedMs,
+    remainingMs: Math.max(0, scope.budgetMs - chargedMs),
+  };
+}
+
+function observeHelper(
+  who: string,
+  checkout: string,
+  log: (message: string) => void,
+): HelperObservation {
+  let result;
+  try {
+    result = lockScript(["queue", "--json"]);
+  } catch (error) {
+    log(
+      `helper queue observation unavailable: ${error instanceof Error ? error.message : String(error)}`,
+    );
+    return { state: "unknown", identity: null };
+  }
+  if (result.status !== 0) {
+    log(result.stderr || "cannot observe the tests queue");
+    return { state: "unknown", identity: null };
+  }
+  const parsed = parseJson(result.stdout);
+  if (
+    !parsed.ok ||
+    !progressRecord(parsed.value) ||
+    !Array.isArray(parsed.value.entries) ||
+    !Array.isArray(parsed.value.holders)
+  )
+    return { state: "unknown", identity: null };
+  const matches: Record<string, unknown>[] = [...parsed.value.entries, ...parsed.value.holders]
+    .filter(progressRecord)
+    .filter((entry) => entry.who === who && entry.checkout === checkout);
+  if (matches.length > 1) return { state: "ambiguous", identity: null };
+  return helperObservation(matches[0]);
+}
+
+function helperClock(log: (message: string) => void): string {
+  try {
+    if (process.platform === "linux")
+      return fs.readFileSync("/proc/sys/kernel/random/boot_id", "utf8").trim();
+    if (process.platform === "darwin") {
+      const result = spawnSync("sysctl", ["-n", "kern.boottime"], { encoding: "utf8" });
+      if (result.status === 0 && result.stdout.trim()) return result.stdout.trim();
+      log("helper clock identity unavailable: kern.boottime could not be read");
+      return "";
+    }
+    log(`helper clock identity unavailable on ${process.platform}`);
+  } catch (error) {
+    log(
+      `helper clock identity unavailable: ${error instanceof Error ? error.message : String(error)}`,
+    );
+  }
+  return "";
+}
+
+function helperSnapshot(file: string, input: Omit<HelperProgressInput, "previous">) {
+  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
+  const parent = fs.realpathSync(path.dirname(file));
+  file = path.join(parent, path.basename(file));
+  let temporary: string | undefined;
+  try {
+    const stat = fs.lstatSync(file, { throwIfNoEntry: false });
+    if (stat && (!stat.isFile() || stat.isSymbolicLink() || stat.nlink !== 1))
+      throw new CommandError(EXIT.USAGE, "helper snapshot must be a regular private file");
+    const text = stat ? fs.readFileSync(file, "utf8") : null;
+    const parsed = text === null ? null : parseJson(text);
+    if (
+      parsed !== null &&
+      (!parsed.ok || !progressRecord(parsed.value) || parsed.value.kind !== "bkit-helper-progress")
+    )
+      throw new CommandError(
+        EXIT.USAGE,
+        "refusing to replace a file that is not a helper progress snapshot",
+      );
+    const previous: unknown = parsed === null ? null : parsed.ok ? parsed.value : text;
+    const snapshot = helperProgressBudget({ ...input, previous });
+    temporary = fs.mkdtempSync(path.join(parent, ".bkit-helper-progress-"));
+    const output = path.join(temporary, "snapshot");
+    fs.writeFileSync(output, JSON.stringify({ kind: "bkit-helper-progress", ...snapshot }) + "\n", {
+      mode: 0o600,
+    });
+    fs.renameSync(output, file);
+    return snapshot;
+  } finally {
+    if (temporary) fs.rmSync(temporary, { recursive: true, force: true });
+  }
+}
+
 export const testsCommand: CommandSpec = {
   noun: "tests",
   summary:
@@ -2181,11 +2424,94 @@ export const testsCommand: CommandSpec = {
     base: testsBaseVerb,
     changed: testsChangedVerb,
     jump: testsJumpVerb,
+    progress: {
+      summary:
+        "Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits.",
+      use: "by-hand",
+      flags: [
+        { name: "who", type: "string", required: true, help: "exact gate run name" },
+        { name: "checkout", type: "string", required: true, help: "exact helper checkout" },
+        {
+          name: "invocation",
+          type: "string",
+          required: true,
+          unresolved: true,
+          help: "unique helper invocation identity",
+        },
+        {
+          name: "budget-ms",
+          type: "string",
+          required: true,
+          help: "configured fallback budget in milliseconds",
+        },
+        {
+          name: "snapshot",
+          type: "string",
+          required: true,
+          help: "private snapshot path initialized before launching the helper",
+        },
+      ],
+      output: {
+        state: "waiting, held, running, ambiguous or unknown for this helper",
+        creditedWaitMs:
+          "continuously verified waiting milliseconds excluded from the fallback budget",
+        chargedMs: "elapsed milliseconds charged to the fallback budget",
+        remainingMs: "remaining charged fallback budget in milliseconds",
+      },
+      run: async (ctx) => {
+        const who = helperGateWho(ctx.flags.who, "");
+        const checkout = path.resolve(ctx.cwd, String(ctx.flags.checkout));
+        const invocation = String(ctx.flags.invocation);
+        const budgetMs = wholeNumber(ctx.flags.budgetMs, "--budget-ms", 1, 1);
+        const requestedFile = path.resolve(ctx.cwd, String(ctx.flags.snapshot));
+        fs.mkdirSync(path.dirname(requestedFile), { recursive: true, mode: 0o700 });
+        const file = path.join(
+          fs.realpathSync(path.dirname(requestedFile)),
+          path.basename(requestedFile),
+        );
+        if (!Number.isSafeInteger(budgetMs))
+          throw new CommandError(EXIT.USAGE, "--budget-ms must be a safe positive integer");
+        if (!who.trim() || !invocation.trim() || /[\r\n\0]/.test(who + checkout + invocation))
+          throw new CommandError(
+            EXIT.USAGE,
+            "helper identity must contain nonempty single-line values",
+          );
+        const lock = await acquirePublicationLock(ctx.cwd, {
+          target: file,
+          invocation: "helper-progress",
+          timeoutMs: 1000,
+        });
+        if (lock === null)
+          throw new CommandError(
+            EXIT_COULD_NOT_RUN,
+            "helper snapshot is busy or its writer cannot be verified",
+          );
+        try {
+          const observation = observeHelper(who, checkout, ctx.log);
+          const snapshot = helperSnapshot(file, {
+            who,
+            checkout,
+            invocation,
+            budgetMs,
+            observation,
+            host: os.hostname(),
+            clock: helperClock(ctx.log),
+            nowMs: Number(process.hrtime.bigint()) / 1e6,
+          });
+          ctx.emit({ ...snapshot });
+          return EXIT.OK;
+        } finally {
+          if (!(await releasePublicationLock(lock)))
+            ctx.log("helper snapshot writer lock could not be released");
+        }
+      },
+    },
     run: {
       summary:
         "Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone).",
       use: "by-hand",
       flags: [
+        HELPER_WHO_FLAG,
         {
           name: "gate",
           type: "string",
@@ -2512,7 +2838,10 @@ export const testsCommand: CommandSpec = {
         const reports = freshReportDir(log);
         ctx.log(`running ${scope} — full output in ${logArg}`);
         const fetchedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
-        const who = ["bkit tests run", gate, fid, step].filter(Boolean).join(" ");
+        const who = helperGateWho(
+          ctx.flags.who,
+          ["bkit tests run", gate, fid, step].filter(Boolean).join(" "),
+        );
         // The gate's run under the tests lock, kept for the receipt's lock-wait check.
         const lock: { run?: LockedRun } = {};
         const runGate = () => {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index e69de29bb..b2bcfe735 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -0,0 +1 @@
+{"schema":3,"ts":1795610955075,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"eae5b410f280a8f9f6d25f26440a5237957382a1"},"recurrenceCount":1}
diff --git a/.bkit/templates/scripts/ci/bkit-machine-lock.sh b/.bkit/templates/scripts/ci/bkit-machine-lock.sh
index a450d16fb..125381c9f 100644
--- a/.bkit/templates/scripts/ci/bkit-machine-lock.sh
+++ b/.bkit/templates/scripts/ci/bkit-machine-lock.sh
@@ -37,7 +37,7 @@
 # for its command, so a nested wrapper never writes the file.
 # The run name defaults to LOCAL_STACK_LOCK_WHO, npm_lifecycle_event, then run.
 #   bash scripts/ci/bkit-machine-lock.sh slots    # prints "slots=N workers=N" for this run, exit 0
-#   bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>]
+#   bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>] [--json]
 #     prints one "<who> — <checkout>" line per waiting run and held place, in queue order, exit 0
 #   bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>]
 #     moves that run to the front: exit 0 printing its line, 1 none matches, 3 several match
@@ -210,6 +210,8 @@ _local_stack_lock_helper() {
     use File::Glob qw(bsd_glob);
     use POSIX qw(strftime);
     use Time::HiRes qw(clock_gettime CLOCK_MONOTONIC);
+    use JSON::PP qw(encode_json);
+    use Encode qw(decode_utf8);
     my ($file, $owner, $who, $checkout, $fifo, $wait_s, $mode, $label, $slots, $name) = @ARGV;
     # The caller is the parent of this process. When it exits, this process goes to init (or a
     # subreaper) at once, while `kill 0` would still find it until whoever started it reaps it.
@@ -270,6 +272,23 @@ _local_stack_lock_helper() {
       chomp $first;
       return $first;
     };
+    my $started = sub {
+      my $pid = shift;
+      return undef unless $pid =~ /^[1-9]\d*$/;
+      local $ENV{LC_ALL} = "C";
+      my $child = open(my $ps, "-|");
+      return undef unless defined $child;
+      if ($child == 0) {
+        open(STDERR, ">", "/dev/null") or exit 1;
+        exec("ps", "-p", $pid, "-o", "lstart=");
+        exit 1;
+      }
+      my $value = <$ps>;
+      my $ok = close $ps;
+      return undef unless $ok && defined $value;
+      $value =~ s/^\s+|\s+$//g;
+      return length($value) ? $value : undef;
+    };
     my $scan = sub {
       my (@live, @markers, %known);
       @order = ();
@@ -327,8 +346,50 @@ _local_stack_lock_helper() {
     # queue prints the line of each live ticket and held place in queue order. jump writes a
     # <ms>.jump marker naming the one line of run $who (and checkout $checkout, when given): exit 0
     # printing that line, 1 when none matches, 3 when several do (printing them).
-    if ($mode eq "queue" || $mode eq "jump") {
+    if ($mode eq "queue" || $mode eq "queue-json" || $mode eq "jump") {
       $scan->();
+      if ($mode eq "queue-json") {
+        my @entries;
+        for my $entry (@order) {
+          next unless defined $entry->[4];
+          my ($run, $root) = split / — /, $entry->[4], 2;
+          next unless defined $root;
+          my $birth = $entry->[6] ? undef : $started->($entry->[2]);
+          my $identity = defined $birth ? {
+            pid => 0 + $entry->[2], started => $birth,
+            ticket => sprintf("%d.%06d-%d", @$entry[0, 1, 2]),
+          } : undef;
+          push @entries, { who => decode_utf8($run), checkout => decode_utf8($root),
+            state => $entry->[6] ? "held" : defined $identity ? "waiting" : "unknown",
+            identity => $identity };
+        }
+        my @holders;
+        my @files = ("$file.holder");
+        push @files, grep { /^\Q$stem\E\.\d+\.lock\.holder$/ } bsd_glob("$stem.*.lock.holder") if $name eq "tests";
+        for my $held (@files) {
+          my $lock_file = $held; $lock_file =~ s/\.holder$//;
+          open(my $active, "<", $lock_file) or next;
+          if (flock($active, LOCK_EX | LOCK_NB)) { close $active; next }
+          my $line = $first_line->($held);
+          next unless defined $line;
+          my ($run, $root, $pid) = $line =~ /^(.*?) — (.*) \(pid (\d+), since [^)]*\)$/;
+          next unless defined $pid;
+          my $holder = { who => decode_utf8($run), checkout => decode_utf8($root),
+            state => "unknown", identity => undef };
+          push @holders, $holder;
+          my $birth = $started->($pid);
+          next unless defined $birth;
+          open(my $note, "<", "$held.identity") or next;
+          my $recorded_note = <$note>;
+          my $recorded = <$note>; close $note;
+          next unless defined $recorded_note && $recorded_note eq "$line\n";
+          next unless defined $recorded && $recorded eq "started=$birth\n";
+          $holder->{state} = "running";
+          $holder->{identity} = { pid => 0 + $pid, started => $birth };
+        }
+        print encode_json({ entries => \@entries, holders => \@holders }), "\n";
+        exit 0;
+      }
       my (@lines, %seen);
       for my $e (@order) { push @lines, $e->[4] if defined $e->[4] && !$seen{$e->[4]}++ }
       if ($mode eq "queue") { print "$_\n" for @lines; exit 0 }
@@ -436,9 +497,19 @@ _local_stack_lock_helper() {
     my $stopping = 0;
     $SIG{TERM} = $SIG{INT} = $SIG{HUP} = sub { $stopping = 1 };
     my $held_since = time;
-    if (open(my $h, ">", "$held_file.holder")) {
-      print $h "$who — $checkout (pid $owner, since " . strftime("%H:%M:%S", localtime) . ")\n";
-      close $h;
+    my $birth = $started->($owner);
+    my $note_text = "$who — $checkout (pid $owner, since " . strftime("%H:%M:%S", localtime) . ")\n";
+    my $identity_file = "$held_file.holder.identity";
+    my $identity_tmp = "$identity_file.$$";
+    unlink $identity_file;
+    if (defined $birth && open(my $identity, ">", $identity_tmp)) {
+      print $identity $note_text, "started=$birth\n";
+      if (!close($identity) || !rename($identity_tmp, $identity_file)) { unlink $identity_tmp }
+    }
+    my $holder_tmp = "$held_file.holder.$$";
+    if (open(my $h, ">", $holder_tmp)) {
+      print $h $note_text;
+      if (!close($h) || !rename($holder_tmp, "$held_file.holder")) { unlink $holder_tmp }
     }
     print $out "ok\n";
     close $out;
@@ -464,6 +535,7 @@ _local_stack_lock_helper() {
       } else { print STDERR "[machine-lock] could not lock $history for held-time history: $!\n" }
     }
     unlink "$held_file.holder";
+    unlink $identity_file;
   ' "$@"
 }
 
@@ -602,7 +674,7 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
   _lsl_run_usage() {
     echo 'usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…]' >&2
     echo '       bash scripts/ci/bkit-machine-lock.sh slots' >&2
-    echo '       bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>]' >&2
+    echo '       bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>] [--json]' >&2
     echo '       bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>]' >&2
     exit 2
   }
@@ -618,6 +690,7 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
         shift 2
       fi
       if [ "$_lsl_sub" = queue ]; then
+        if [ "${1:-}" = --json ]; then _lsl_sub=queue-json; shift; fi
         [ "$#" -eq 0 ] || _lsl_run_usage
       else
         [ -n "${1:-}" ] && [ "$#" -le 2 ] || _lsl_run_usage
diff --git a/.bkit/version b/.bkit/version
index 2c73d9ed2..bcb291519 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "9367aae0fb97b6a8e02c064e9c2a9c201106cf49cebd2e811a6ac05174276193",
+    ".bkit/cli.md": "083bfd868754fe63508fc386f38db4a96a3804089a0094ba6c9a45bafb76a236",
     ".claude/agents/bkit-build-plan-tests.md": "b3c3bb00dd77943ad5a0a4581308550a787ad53c98fd2b8e0dd8ff3ce9b9335e",
     ".cursor/agents/bkit-build-plan-tests.md": "f7e5256d9ce9a80787617345599710feb3980e9b3f9bb114a0a395c51bddf093",
     ".opencode/agents/bkit-build-plan-tests.md": "1c820a90a3b7b3b37d8a5b1fcd88228860b4c660fdbe225412a730baa2ef0bcb",
diff --git a/DETAILS.md b/DETAILS.md
index 2feca0699..e5ab6d05b 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,15 +347,15 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2050 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2065 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>382 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>159 symbols · 13 files<br/>1 open finding"]
   end
-  nscripts_harvest["scripts/harvest<br/>199 symbols · 2 files"]
+  nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
   n_bkit_core_engine_commands -->|499| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|435| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|437| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|224| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|147| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/tests-changed.js b/dist/commands/workflow/tests-changed.js
index e65d1ecde..c2ce3ccd6 100644
--- a/dist/commands/workflow/tests-changed.js
+++ b/dist/commands/workflow/tests-changed.js
@@ -8,6 +8,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { BKIT_GATE_CHANGED_SCRIPT } from "../../install/manifest.js";
+import { HELPER_WHO_FLAG, helperGateWho } from "./tests-jump.js";
 import { CommandError, EXIT, git, runGit, wholeNumber } from "../lib.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
@@ -151,6 +152,7 @@ export const testsChangedVerb = {
     summary: `Check only the files changed since --base: run \`${BKIT_GATE_CHANGED_SCRIPT}\` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone).`,
     use: "by-hand",
     flags: [
+        HELPER_WHO_FLAG,
         {
             name: "lock-wait-s",
             type: "string",
@@ -232,7 +234,7 @@ export const testsChangedVerb = {
         }
         const scope = scriptCommand(gate).join(" ");
         ctx.log(`running ${scope}`);
-        const who = `bkit tests changed ${gate}`;
+        const who = helperGateWho(ctx.flags.who, `bkit tests changed ${gate}`);
         const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tests-changed-"));
         const log = path.join(dir, "out.log");
         let run;
diff --git a/dist/commands/workflow/tests-jump.js b/dist/commands/workflow/tests-jump.js
index 2fdf5b160..e4db04ca2 100644
--- a/dist/commands/workflow/tests-jump.js
+++ b/dist/commands/workflow/tests-jump.js
@@ -12,8 +12,20 @@ import { CommandError, EXIT } from "../lib.js";
 import { getTemplatesRoot } from "../../shared/package-roots.js";
 /** Exit code: the lock script could not read the queue or write the jump marker. */
 export const EXIT_JUMP_FAILED = 3;
+export const HELPER_WHO_FLAG = {
+    name: "who",
+    type: "string",
+    help: "unique helper gate name for progress observation (default: the command's run name)",
+};
+export function helperGateWho(value, fallback) {
+    if (value === undefined)
+        return fallback;
+    if (typeof value !== "string" || !value.trim() || /[\r\n\0]/.test(value) || value.includes(" — "))
+        throw new CommandError(EXIT.USAGE, "--who must name one helper on a single line");
+    return value;
+}
 /** Run a queue subcommand of the template's lock script on the tests lock. */
-function lockScript(args) {
+export function lockScript(args) {
     const script = path.join(getTemplatesRoot(), "scripts", "ci", "bkit-machine-lock.sh");
     const res = spawnSync("bash", [script, args[0], "--lock", "tests", ...args.slice(1)], {
         encoding: "utf-8",
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index f4a751757..685b76740 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -40,8 +40,9 @@ import { requiredPushGate, runWithReceipt } from "../ci/push-gate.js";
 import { testsBaseVerb } from "./tests-base.js";
 import { changedBetween, changedFiles, commitExists, declares, snapshotTree, deletedFiles, importersOf, testsChangedVerb, } from "./tests-changed.js";
 import { ORIGIN_DEV, featureBase } from "./feature-base.js";
-import { testsJumpVerb } from "./tests-jump.js";
+import { HELPER_WHO_FLAG, helperGateWho, lockScript, testsJumpVerb } from "./tests-jump.js";
 import { readPlanRows } from "./ledgers.js";
+import { acquirePublicationLock, releasePublicationLock } from "./locks.js";
 /** Exit code: no candidate gate is declared in package.json. */
 export const EXIT_NO_GATE = 3;
 /** Exit code: the gate could not run (exit 126 / 127, or the package runner is missing), or the tests lock refused the run or its hold limit was hit. */
@@ -1615,6 +1616,185 @@ function writeAuditReport(log, o) {
     fs.mkdirSync(path.dirname(log), { recursive: true });
     fs.writeFileSync(log, `${out.join("\n")}\n`);
 }
+const progressRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
+function waitIdentity(value) {
+    return (progressRecord(value) &&
+        typeof value.pid === "number" &&
+        Number.isSafeInteger(value.pid) &&
+        value.pid > 0 &&
+        typeof value.started === "string" &&
+        value.started.trim().length > 0 &&
+        typeof value.ticket === "string" &&
+        /^\d+\.\d{6}-\d+$/.test(value.ticket));
+}
+function helperObservation(value) {
+    if (!progressRecord(value))
+        return { state: "unknown", identity: null };
+    if (value.state === "waiting" && waitIdentity(value.identity))
+        return { state: "waiting", identity: value.identity };
+    if (value.state === "held" || value.state === "running" || value.state === "ambiguous")
+        return { state: value.state, identity: null };
+    return { state: "unknown", identity: null };
+}
+function progressSnapshot(value) {
+    if (!progressRecord(value) || value.schema !== 1)
+        return false;
+    for (const key of ["who", "checkout", "invocation", "host", "clock"]) {
+        if (typeof value[key] !== "string" || value[key].length === 0)
+            return false;
+    }
+    for (const key of [
+        "budgetMs",
+        "startedMs",
+        "nowMs",
+        "creditedWaitMs",
+        "chargedMs",
+        "remainingMs",
+    ]) {
+        if (typeof value[key] !== "number" || !Number.isFinite(value[key]) || value[key] < 0)
+            return false;
+    }
+    const { budgetMs, startedMs, nowMs, creditedWaitMs, chargedMs, remainingMs } = value;
+    if (typeof budgetMs !== "number" ||
+        typeof startedMs !== "number" ||
+        typeof nowMs !== "number" ||
+        typeof creditedWaitMs !== "number" ||
+        typeof chargedMs !== "number" ||
+        typeof remainingMs !== "number")
+        return false;
+    return (budgetMs > 0 &&
+        nowMs >= startedMs &&
+        Math.abs(nowMs - startedMs - creditedWaitMs - chargedMs) < 0.01 &&
+        remainingMs === Math.max(0, budgetMs - chargedMs) &&
+        helperObservation(value).state === value.state &&
+        (value.state !== "waiting" || waitIdentity(value.identity)));
+}
+/** Charge every interval except two observations of the same verified waiting instance. */
+export function helperProgressBudget(input) {
+    const { previous, observation, nowMs, ...scope } = input;
+    const current = helperObservation(observation);
+    const validClock = Number.isFinite(nowMs) && nowMs >= 0 && scope.clock.length > 0;
+    const base = {
+        schema: 1,
+        ...scope,
+        ...current,
+        startedMs: validClock ? nowMs : 0,
+        nowMs: validClock ? nowMs : 0,
+        creditedWaitMs: 0,
+        chargedMs: 0,
+        remainingMs: scope.budgetMs,
+    };
+    if (validClock && previous === null)
+        return base;
+    if (!validClock ||
+        !progressSnapshot(previous) ||
+        previous.who !== scope.who ||
+        previous.checkout !== scope.checkout ||
+        previous.invocation !== scope.invocation ||
+        previous.budgetMs !== scope.budgetMs ||
+        previous.host !== scope.host ||
+        previous.clock !== scope.clock ||
+        previous.nowMs > nowMs) {
+        return {
+            ...base,
+            state: "unknown",
+            identity: null,
+            startedMs: base.nowMs,
+            chargedMs: scope.budgetMs,
+            remainingMs: 0,
+        };
+    }
+    const continuous = current.state === "waiting" &&
+        previous.state === "waiting" &&
+        current.identity !== null &&
+        previous.identity !== null &&
+        current.identity.pid === previous.identity.pid &&
+        current.identity.started === previous.identity.started &&
+        current.identity.ticket === previous.identity.ticket;
+    const interval = nowMs - previous.nowMs;
+    const creditedWaitMs = previous.creditedWaitMs + (continuous ? interval : 0);
+    const chargedMs = previous.chargedMs + (continuous ? 0 : interval);
+    return {
+        ...base,
+        startedMs: previous.startedMs,
+        creditedWaitMs,
+        chargedMs,
+        remainingMs: Math.max(0, scope.budgetMs - chargedMs),
+    };
+}
+function observeHelper(who, checkout, log) {
+    let result;
+    try {
+        result = lockScript(["queue", "--json"]);
+    }
+    catch (error) {
+        log(`helper queue observation unavailable: ${error instanceof Error ? error.message : String(error)}`);
+        return { state: "unknown", identity: null };
+    }
+    if (result.status !== 0) {
+        log(result.stderr || "cannot observe the tests queue");
+        return { state: "unknown", identity: null };
+    }
+    const parsed = parseJson(result.stdout);
+    if (!parsed.ok ||
+        !progressRecord(parsed.value) ||
+        !Array.isArray(parsed.value.entries) ||
+        !Array.isArray(parsed.value.holders))
+        return { state: "unknown", identity: null };
+    const matches = [...parsed.value.entries, ...parsed.value.holders]
+        .filter(progressRecord)
+        .filter((entry) => entry.who === who && entry.checkout === checkout);
+    if (matches.length > 1)
+        return { state: "ambiguous", identity: null };
+    return helperObservation(matches[0]);
+}
+function helperClock(log) {
+    try {
+        if (process.platform === "linux")
+            return fs.readFileSync("/proc/sys/kernel/random/boot_id", "utf8").trim();
+        if (process.platform === "darwin") {
+            const result = spawnSync("sysctl", ["-n", "kern.boottime"], { encoding: "utf8" });
+            if (result.status === 0 && result.stdout.trim())
+                return result.stdout.trim();
+            log("helper clock identity unavailable: kern.boottime could not be read");
+            return "";
+        }
+        log(`helper clock identity unavailable on ${process.platform}`);
+    }
+    catch (error) {
+        log(`helper clock identity unavailable: ${error instanceof Error ? error.message : String(error)}`);
+    }
+    return "";
+}
+function helperSnapshot(file, input) {
+    fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
+    const parent = fs.realpathSync(path.dirname(file));
+    file = path.join(parent, path.basename(file));
+    let temporary;
+    try {
+        const stat = fs.lstatSync(file, { throwIfNoEntry: false });
+        if (stat && (!stat.isFile() || stat.isSymbolicLink() || stat.nlink !== 1))
+            throw new CommandError(EXIT.USAGE, "helper snapshot must be a regular private file");
+        const text = stat ? fs.readFileSync(file, "utf8") : null;
+        const parsed = text === null ? null : parseJson(text);
+        if (parsed !== null &&
+            (!parsed.ok || !progressRecord(parsed.value) || parsed.value.kind !== "bkit-helper-progress"))
+            throw new CommandError(EXIT.USAGE, "refusing to replace a file that is not a helper progress snapshot");
+        const previous = parsed === null ? null : parsed.ok ? parsed.value : text;
+        const snapshot = helperProgressBudget({ ...input, previous });
+        temporary = fs.mkdtempSync(path.join(parent, ".bkit-helper-progress-"));
+        const output = path.join(temporary, "snapshot");
+        fs.writeFileSync(output, JSON.stringify({ kind: "bkit-helper-progress", ...snapshot }) + "\n", {
+            mode: 0o600,
+        });
+        fs.renameSync(output, file);
+        return snapshot;
+    }
+    finally {
+        if (temporary)
+            fs.rmSync(temporary, { recursive: true, force: true });
+    }
+}
 export const testsCommand = {
     noun: "tests",
     summary: "Run the deepest declared local gate, or one test file to record a red and audit a green.",
@@ -1622,10 +1802,83 @@ export const testsCommand = {
         base: testsBaseVerb,
         changed: testsChangedVerb,
         jump: testsJumpVerb,
+        progress: {
+            summary: "Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits.",
+            use: "by-hand",
+            flags: [
+                { name: "who", type: "string", required: true, help: "exact gate run name" },
+                { name: "checkout", type: "string", required: true, help: "exact helper checkout" },
+                {
+                    name: "invocation",
+                    type: "string",
+                    required: true,
+                    unresolved: true,
+                    help: "unique helper invocation identity",
+                },
+                {
+                    name: "budget-ms",
+                    type: "string",
+                    required: true,
+                    help: "configured fallback budget in milliseconds",
+                },
+                {
+                    name: "snapshot",
+                    type: "string",
+                    required: true,
+                    help: "private snapshot path initialized before launching the helper",
+                },
+            ],
+            output: {
+                state: "waiting, held, running, ambiguous or unknown for this helper",
+                creditedWaitMs: "continuously verified waiting milliseconds excluded from the fallback budget",
+                chargedMs: "elapsed milliseconds charged to the fallback budget",
+                remainingMs: "remaining charged fallback budget in milliseconds",
+            },
+            run: async (ctx) => {
+                const who = helperGateWho(ctx.flags.who, "");
+                const checkout = path.resolve(ctx.cwd, String(ctx.flags.checkout));
+                const invocation = String(ctx.flags.invocation);
+                const budgetMs = wholeNumber(ctx.flags.budgetMs, "--budget-ms", 1, 1);
+                const requestedFile = path.resolve(ctx.cwd, String(ctx.flags.snapshot));
+                fs.mkdirSync(path.dirname(requestedFile), { recursive: true, mode: 0o700 });
+                const file = path.join(fs.realpathSync(path.dirname(requestedFile)), path.basename(requestedFile));
+                if (!Number.isSafeInteger(budgetMs))
+                    throw new CommandError(EXIT.USAGE, "--budget-ms must be a safe positive integer");
+                if (!who.trim() || !invocation.trim() || /[\r\n\0]/.test(who + checkout + invocation))
+                    throw new CommandError(EXIT.USAGE, "helper identity must contain nonempty single-line values");
+                const lock = await acquirePublicationLock(ctx.cwd, {
+                    target: file,
+                    invocation: "helper-progress",
+                    timeoutMs: 1000,
+                });
+                if (lock === null)
+                    throw new CommandError(EXIT_COULD_NOT_RUN, "helper snapshot is busy or its writer cannot be verified");
+                try {
+                    const observation = observeHelper(who, checkout, ctx.log);
+                    const snapshot = helperSnapshot(file, {
+                        who,
+                        checkout,
+                        invocation,
+                        budgetMs,
+                        observation,
+                        host: os.hostname(),
+                        clock: helperClock(ctx.log),
+                        nowMs: Number(process.hrtime.bigint()) / 1e6,
+                    });
+                    ctx.emit({ ...snapshot });
+                    return EXIT.OK;
+                }
+                finally {
+                    if (!(await releasePublicationLock(lock)))
+                        ctx.log("helper snapshot writer lock could not be released");
+                }
+            },
+        },
         run: {
             summary: "Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone).",
             use: "by-hand",
             flags: [
+                HELPER_WHO_FLAG,
                 {
                     name: "gate",
                     type: "string",
@@ -1920,7 +2173,7 @@ export const testsCommand = {
                 const reports = freshReportDir(log);
                 ctx.log(`running ${scope} — full output in ${logArg}`);
                 const fetchedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
-                const who = ["bkit tests run", gate, fid, step].filter(Boolean).join(" ");
+                const who = helperGateWho(ctx.flags.who, ["bkit tests run", gate, fid, step].filter(Boolean).join(" "));
                 // The gate's run under the tests lock, kept for the receipt's lock-wait check.
                 const lock = {};
                 const runGate = () => {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index cb68a12dd..99d873c0a 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,15 +126,15 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2050 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2065 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>382 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>159 symbols · 13 files<br/>1 open finding"]
   end
-  nscripts_harvest["scripts/harvest<br/>199 symbols · 2 files"]
+  nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
   n_bkit_core_engine_commands -->|499| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|435| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|437| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|224| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|147| n_bkit_core_engine_shared
@@ -299,9 +299,10 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_summary["summary<br/>37 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>23 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>130 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>143 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>10 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>90 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>92 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>81 symbols · 1 files"]
@@ -341,7 +342,7 @@ flowchart LR
       n_bkit_core_engine_tools_instructions_sources["instructions-sources<br/>50 symbols · 1 files"]
     end
   end
-  nscripts_harvest["scripts/harvest<br/>199 symbols · 2 files"]
+  nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
   n_bkit_core_engine_commands_workflow_branches -->|127| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|81| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|76| n_bkit_core_engine_commands_lib
@@ -427,6 +428,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_tasks -->|13| n_bkit_core_engine_commands_workflow_tests
+  n_bkit_core_engine_commands_workflow_tests -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_changed -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
@@ -439,7 +441,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
-  n_bkit_core_engine_commands_workflow_tests -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_analysis -->|11| n_bkit_core_engine_ledgers_telemetry
@@ -498,6 +499,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|8| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|8| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_codex -->|8| n_bkit_core_engine_install_write
@@ -568,6 +570,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_summary -->|6| n_bkit_core_engine_commands_workflow_summary_findings
+  n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_commands_workflow_tests_jump
   n_bkit_core_engine_commands_workflow_tracker -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_steps
@@ -666,6 +669,7 @@ flowchart LR
   style n_bkit_core_engine_commands_workflow_tests stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_tests_base stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_tests_changed stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_commands_workflow_tests_jump stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_tracker stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_workflows stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_worktrees stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
@@ -782,7 +786,7 @@ flowchart LR
   linkStyle 88 stroke:#59636e,stroke-width:6px
   linkStyle 89 stroke:#59636e,stroke-width:6px
   linkStyle 90 stroke:#59636e,stroke-width:6px
-  linkStyle 91 stroke:#59636eb3,stroke-width:3px
+  linkStyle 91 stroke:#59636e,stroke-width:6px
   linkStyle 92 stroke:#59636eb3,stroke-width:3px
   linkStyle 93 stroke:#59636eb3,stroke-width:3px
   linkStyle 94 stroke:#59636eb3,stroke-width:3px
@@ -852,7 +856,7 @@ flowchart LR
   linkStyle 158 stroke:#59636eb3,stroke-width:3px
   linkStyle 159 stroke:#59636eb3,stroke-width:3px
   linkStyle 160 stroke:#59636eb3,stroke-width:3px
-  linkStyle 161 stroke:#59636e80,stroke-width:2px
+  linkStyle 161 stroke:#59636eb3,stroke-width:3px
   linkStyle 162 stroke:#59636e80,stroke-width:2px
   linkStyle 163 stroke:#59636e80,stroke-width:2px
   linkStyle 164 stroke:#59636e80,stroke-width:2px
@@ -927,6 +931,8 @@ flowchart LR
   linkStyle 233 stroke:#59636e80,stroke-width:2px
   linkStyle 234 stroke:#59636e80,stroke-width:2px
   linkStyle 235 stroke:#59636e80,stroke-width:2px
+  linkStyle 236 stroke:#59636e80,stroke-width:2px
+  linkStyle 237 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 4fd01a312..408d469a6 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -409,3 +409,7 @@
 {"schema":3,"ts":1795131845322,"firstTs":1795127949605,"updates":2,"kind":"failure","key":"tracker-test-append-success-within-budget-flaky-under-machine-load","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-holistic-gate"},"references":["1042-ship-s-pr",".bkit/core/engine/commands/workflow/tracker.test.ts","99964ef0674f94b1c96a7a035c9ace22361bd576","2f4567550d4696f539ba80d34c8cf1977e0eb63e","tracker-test-comment-budget-flaky-under-machine-load"],"category":"testing","severity":"LOW","status":"OPEN","summary":"Flaky: tracker.test.ts 'recognizes append success within budget without unnecessary resend' delivers two comments instead of one under machine load","description":"In 1042-ship-s-pr (2026-11-20) the test 'bounded nonfatal publication > recognizes append success within budget without unnecessary resend' failed in the related pass of two holistic gate runs (pnpm bkit:gate:changed), each time at tracker.test.ts:620 (soleComment, tracker.test.ts:331): expected 1 comment, got 2. Both times it passed in the same gate's named pass. First run: load about 18. Re-run: 1-minute load 9.98 at start (5-minute 14.1) and 18.8 at the end. Run alone, tracker.test.ts passed 107/107 seven times at load 10.7 to 17. The branch does not change tracker.ts, tracker.test.ts or any file tracker.ts imports.","rootCause":"The test depends on a real-time delivery budget: when the loaded machine overruns it, the append is not recognized in time and a fallback comment is created. Not confirmed by a quiet-machine rerun.","remediation":"Give the delivery-budget path a clock the test controls (a fake timer) instead of real elapsed time."}
 {"schema":3,"ts":1795131845324,"firstTs":1794380000634,"updates":3,"kind":"failure","key":"publication-lock-test-fails-under-load-30ms-ps-budget","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-holistic-gate"},"references":[".bkit/core/engine/commands/workflow/locks.test.ts:100",".bkit/core/engine/commands/workflow/locks.ts:144","1042-ship-s-pr","2f4567550d4696f539ba80d34c8cf1977e0eb63e"],"category":"testing","severity":"LOW","status":"OPEN","summary":"Publication lock tests intermittently fail under machine load","description":"locks.test.ts 'bounds acquisition and preserves unverifiable owners' (and once 'reclaims only a proven dead matching process identity') got a null lock on first acquire in three gate runs and one isolated run at load ~8-24, and passes isolated runs at load 10-40. In 1042-ship-s-pr's holistic gate re-run (2026-11-20, pnpm bkit:gate:changed, 1-minute load 9.98 at start and 18.8 at the end) it failed in the named pass at locks.test.ts:89 (ownedPublication, called from :118) with 'expected null not to be null', and passed in the related pass; run alone afterwards it passed 27/27 five times at load 9.7 to 10.7. That branch changes neither locks.ts nor locks.test.ts. In the 1035-ledger-commit-outbox group-1 code step, 'serializes publication for one target and invocation' failed once in a `bkit tests changed` run at load 15-17 and passed 26/26 when locks.test.ts ran alone, with no code change to locks.ts.","rootCause":"Probable: the 30ms test deadline leaves the ps start-time probe only its 50ms floor, which a loaded machine can miss. Not confirmed by instrumentation.","remediation":"Give the test acquisitions a ps budget independent of the short acquisition deadline, or a clock the test controls."}
 {"schema":3,"ts":1795141110973,"firstTs":1795141110973,"updates":1,"kind":"failure","key":"vitest-child-deadline-past-clock-test-timing-flaky-under-machine-load","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":[".bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts","1012","1052","machine-lock-test-lock-order-refusal-timing-flaky-under-machine-load"],"category":"testing","severity":"LOW","status":"OPEN","summary":"Flaky: the child-deadline test for a past system time fails its 8000 ms limit while other builds run their gates","description":"In the pre-push hook of a push of `dev` on 2026-11-20 (log `tmp/pre-push.log`, integration tier, 63 of 64 files and 2473 of 2474 tests passed, duration 1016.88s) the test `stops a hung child at the test's timeout when the test sets a past system time` failed at `.bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts:143` with `expected 9043 to be less than 8000`. The 1-minute load was between 15 and 26 during the run: three builds and two helpers ran their own test files, and the macOS file-watching service used most of one core. The push was refused and nothing reached origin.","rootCause":"The assertion measures wall-clock time around a nested vitest run: the 5000 ms test timeout plus a fixed 3000 ms margin for starting and stopping the nested runner. Under load the nested runner's start alone takes longer than the margin, so the limit is passed although the child was stopped at the timeout.","remediation":"Retry the push when the 1-minute load is below 10. A lasting fix measures what the test is about (the nested run reports the timeout, and the child is stopped before its 12 s sleep ends) instead of a fixed start-up margin; it belongs with the machine-load work tracked in issue 1052."}
+{"schema":3,"ts":1795608887710,"firstTs":1795608887710,"updates":1,"kind":"failure","key":"helper-progress-holder-record-partial-publication","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":[".bkit/core/engine/commands/workflow/tests-lock.integration.test.ts","tmp/bkit-1052-group1-changed.log","docs/plans/202611/logs/1052-helper-timers-build/build-tests-green-1-1.md","tmp/bkit-1052-remediate-publisher-red.log"],"category":"testing","severity":"MEDIUM","summary":"Helper progress holder-record assertion intermittently sees a partial publication","description":"The duplicate-name progress test passed in targeted execution, then failed in the original changed-files run and the formal test-first audit. The initial holder snapshot contained one line and the later snapshot also contained started=. A deterministic paused process-start fixture reproduced the visible partial record before the lookup completed.","rootCause":"The lock publisher opened the final holder-note path and wrote its first line before running the process-start lookup and appending the second line.","remediation":"Publish the complete holder note by same-directory rename after resolving the optional process-start identity. Preserve the existing observation assertion and diagnostic contracts. Targeted corrected proofs pass; the required changed-files check remains pending.","status":"OPEN"}
+{"schema":3,"ts":1795610825956,"firstTs":1795608887710,"updates":2,"kind":"failure","key":"helper-progress-holder-record-partial-publication","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":[".bkit/core/engine/commands/workflow/tests-lock.integration.test.ts","tmp/bkit-1052-group1-changed.log","docs/plans/202611/logs/1052-helper-timers-build/build-tests-green-1-1.md","tmp/bkit-1052-remediate-publisher-red.log","tmp/bkit-1052-remediate-progress-green.log","tmp/bkit-1052-remediate-changed-14.log"],"category":"testing","severity":"MEDIUM","summary":"Helper progress holder-record assertion intermittently sees a partial publication","description":"The duplicate-name progress test passed in targeted execution, then failed in the original changed-files run and the formal test-first audit. The initial holder snapshot contained one line and the later snapshot also contained started=. A deterministic paused process-start fixture reproduced the visible partial record before the lookup completed.","rootCause":"The lock publisher opened the final holder-note path and wrote its first line before running the process-start lookup and appending the second line.","remediation":"The publisher now resolves optional start identity before an atomic same-directory rename. The deterministic publisher regression and unchanged planned duplicate-name assertion passed. Attempt 14 executed the named progress file and reported only the distinct legacy global-setup diagnostic failure. That separate metadata compatibility regression is recorded as machine-lock-holder-metadata-breaks-legacy-diagnostic.","status":"CLOSED"}
+{"schema":3,"ts":1795610825957,"firstTs":1795610825957,"updates":1,"kind":"failure","key":"machine-lock-holder-metadata-breaks-legacy-diagnostic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":[".bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts",".bkit/templates/scripts/ci/bkit-machine-lock.sh","tmp/bkit-1052-remediate-changed-14.log"],"category":"testing","severity":"MEDIUM","summary":"Additional holder-file metadata breaks the legacy exact diagnostic contract","description":"Changed-files attempt 14 acquired its test slot and exited 1/FAIL. All 3155 related tests passed across 40 files. The named Vitest phase had one failed assertion, 1604 passed and three skipped across 21 files. The existing global-setup case reads the entire holder file and expects it in the lock-wait diagnostic. The file now has the original note plus started= metadata, but the diagnostic still contains its original single-line note. This is an assertion failure after actual test execution, distinct from the earlier exit-81 waits.","rootCause":"The helper progress change added a second line to the legacy holder file while the existing diagnostic reads its first line. The complete holder-file contract therefore diverges from the diagnostic observed by the existing global-setup test.","remediation":"Preserve the established single-line holder-note and diagnostic contract in the next fix round while retaining separately verifiable process-start identity. Receipt collection makes no source or test changes.","status":"OPEN"}
+{"schema":3,"ts":1795647935361,"firstTs":1795610825957,"updates":2,"kind":"failure","key":"machine-lock-holder-metadata-breaks-legacy-diagnostic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":[".bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts",".bkit/templates/scripts/ci/bkit-machine-lock.sh","tmp/bkit-1052-remediate-changed-14.log","tmp/bkit-1052-holder-contract-red.log","tmp/bkit-1052-holder-contract-green.log","tmp/bkit-1052-holder-contract-generate-resume.log","tmp/bkit-1052-holder-contract-changed-resume.log","tmp/bkit-1052-holder-contract-fix-gate-resume-2.log"],"category":"testing","severity":"MEDIUM","summary":"Additional holder-file metadata breaks the legacy exact diagnostic contract","description":"The original changed-files attempt and formal group gate failed the existing assertion that the complete single-line holder note appears in the wait diagnostic. Added process-start metadata had changed that holder file to two lines. The new isolated legacy-note regression reproduced the same contract failure before the source correction.","rootCause":"The helper progress writer added identity metadata to the established display record, while diagnostic and older adopted readers consume that record as display text.","remediation":"Restored the exact single-line holder note and atomically publish correlated process-start identity in an accompanying record. Seven focused cases passed with the unchanged legacy diagnostic assertion. Resumed generation passed 290 renderer tests and changed-files passed all stages. The prescribed formal Group 1 fix gate exited 0/PASS with zero failures, 3179 related tests and 7260 named Vitest tests passed, with three existing skips.","status":"CLOSED"}
diff --git a/scripts/ci/bkit-machine-lock.sh b/scripts/ci/bkit-machine-lock.sh
index a450d16fb..125381c9f 100644
--- a/scripts/ci/bkit-machine-lock.sh
+++ b/scripts/ci/bkit-machine-lock.sh
@@ -37,7 +37,7 @@
 # for its command, so a nested wrapper never writes the file.
 # The run name defaults to LOCAL_STACK_LOCK_WHO, npm_lifecycle_event, then run.
 #   bash scripts/ci/bkit-machine-lock.sh slots    # prints "slots=N workers=N" for this run, exit 0
-#   bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>]
+#   bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>] [--json]
 #     prints one "<who> — <checkout>" line per waiting run and held place, in queue order, exit 0
 #   bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>]
 #     moves that run to the front: exit 0 printing its line, 1 none matches, 3 several match
@@ -210,6 +210,8 @@ _local_stack_lock_helper() {
     use File::Glob qw(bsd_glob);
     use POSIX qw(strftime);
     use Time::HiRes qw(clock_gettime CLOCK_MONOTONIC);
+    use JSON::PP qw(encode_json);
+    use Encode qw(decode_utf8);
     my ($file, $owner, $who, $checkout, $fifo, $wait_s, $mode, $label, $slots, $name) = @ARGV;
     # The caller is the parent of this process. When it exits, this process goes to init (or a
     # subreaper) at once, while `kill 0` would still find it until whoever started it reaps it.
@@ -270,6 +272,23 @@ _local_stack_lock_helper() {
       chomp $first;
       return $first;
     };
+    my $started = sub {
+      my $pid = shift;
+      return undef unless $pid =~ /^[1-9]\d*$/;
+      local $ENV{LC_ALL} = "C";
+      my $child = open(my $ps, "-|");
+      return undef unless defined $child;
+      if ($child == 0) {
+        open(STDERR, ">", "/dev/null") or exit 1;
+        exec("ps", "-p", $pid, "-o", "lstart=");
+        exit 1;
+      }
+      my $value = <$ps>;
+      my $ok = close $ps;
+      return undef unless $ok && defined $value;
+      $value =~ s/^\s+|\s+$//g;
+      return length($value) ? $value : undef;
+    };
     my $scan = sub {
       my (@live, @markers, %known);
       @order = ();
@@ -327,8 +346,50 @@ _local_stack_lock_helper() {
     # queue prints the line of each live ticket and held place in queue order. jump writes a
     # <ms>.jump marker naming the one line of run $who (and checkout $checkout, when given): exit 0
     # printing that line, 1 when none matches, 3 when several do (printing them).
-    if ($mode eq "queue" || $mode eq "jump") {
+    if ($mode eq "queue" || $mode eq "queue-json" || $mode eq "jump") {
       $scan->();
+      if ($mode eq "queue-json") {
+        my @entries;
+        for my $entry (@order) {
+          next unless defined $entry->[4];
+          my ($run, $root) = split / — /, $entry->[4], 2;
+          next unless defined $root;
+          my $birth = $entry->[6] ? undef : $started->($entry->[2]);
+          my $identity = defined $birth ? {
+            pid => 0 + $entry->[2], started => $birth,
+            ticket => sprintf("%d.%06d-%d", @$entry[0, 1, 2]),
+          } : undef;
+          push @entries, { who => decode_utf8($run), checkout => decode_utf8($root),
+            state => $entry->[6] ? "held" : defined $identity ? "waiting" : "unknown",
+            identity => $identity };
+        }
+        my @holders;
+        my @files = ("$file.holder");
+        push @files, grep { /^\Q$stem\E\.\d+\.lock\.holder$/ } bsd_glob("$stem.*.lock.holder") if $name eq "tests";
+        for my $held (@files) {
+          my $lock_file = $held; $lock_file =~ s/\.holder$//;
+          open(my $active, "<", $lock_file) or next;
+          if (flock($active, LOCK_EX | LOCK_NB)) { close $active; next }
+          my $line = $first_line->($held);
+          next unless defined $line;
+          my ($run, $root, $pid) = $line =~ /^(.*?) — (.*) \(pid (\d+), since [^)]*\)$/;
+          next unless defined $pid;
+          my $holder = { who => decode_utf8($run), checkout => decode_utf8($root),
+            state => "unknown", identity => undef };
+          push @holders, $holder;
+          my $birth = $started->($pid);
+          next unless defined $birth;
+          open(my $note, "<", "$held.identity") or next;
+          my $recorded_note = <$note>;
+          my $recorded = <$note>; close $note;
+          next unless defined $recorded_note && $recorded_note eq "$line\n";
+          next unless defined $recorded && $recorded eq "started=$birth\n";
+          $holder->{state} = "running";
+          $holder->{identity} = { pid => 0 + $pid, started => $birth };
+        }
+        print encode_json({ entries => \@entries, holders => \@holders }), "\n";
+        exit 0;
+      }
       my (@lines, %seen);
       for my $e (@order) { push @lines, $e->[4] if defined $e->[4] && !$seen{$e->[4]}++ }
       if ($mode eq "queue") { print "$_\n" for @lines; exit 0 }
@@ -436,9 +497,19 @@ _local_stack_lock_helper() {
     my $stopping = 0;
     $SIG{TERM} = $SIG{INT} = $SIG{HUP} = sub { $stopping = 1 };
     my $held_since = time;
-    if (open(my $h, ">", "$held_file.holder")) {
-      print $h "$who — $checkout (pid $owner, since " . strftime("%H:%M:%S", localtime) . ")\n";
-      close $h;
+    my $birth = $started->($owner);
+    my $note_text = "$who — $checkout (pid $owner, since " . strftime("%H:%M:%S", localtime) . ")\n";
+    my $identity_file = "$held_file.holder.identity";
+    my $identity_tmp = "$identity_file.$$";
+    unlink $identity_file;
+    if (defined $birth && open(my $identity, ">", $identity_tmp)) {
+      print $identity $note_text, "started=$birth\n";
+      if (!close($identity) || !rename($identity_tmp, $identity_file)) { unlink $identity_tmp }
+    }
+    my $holder_tmp = "$held_file.holder.$$";
+    if (open(my $h, ">", $holder_tmp)) {
+      print $h $note_text;
+      if (!close($h) || !rename($holder_tmp, "$held_file.holder")) { unlink $holder_tmp }
     }
     print $out "ok\n";
     close $out;
@@ -464,6 +535,7 @@ _local_stack_lock_helper() {
       } else { print STDERR "[machine-lock] could not lock $history for held-time history: $!\n" }
     }
     unlink "$held_file.holder";
+    unlink $identity_file;
   ' "$@"
 }
 
@@ -602,7 +674,7 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
   _lsl_run_usage() {
     echo 'usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…]' >&2
     echo '       bash scripts/ci/bkit-machine-lock.sh slots' >&2
-    echo '       bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>]' >&2
+    echo '       bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>] [--json]' >&2
     echo '       bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>]' >&2
     exit 2
   }
@@ -618,6 +690,7 @@ if [ "${BASH_SOURCE[0]}" = "$0" ]; then
         shift 2
       fi
       if [ "$_lsl_sub" = queue ]; then
+        if [ "${1:-}" = --json ]; then _lsl_sub=queue-json; shift; fi
         [ "$#" -eq 0 ] || _lsl_run_usage
       else
         [ -n "${1:-}" ] && [ "$#" -le 2 ] || _lsl_run_usage
