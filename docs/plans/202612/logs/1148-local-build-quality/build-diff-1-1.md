diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index ec52c7348..9f96c43fb 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -395,7 +395,7 @@ vale sync
 
 ## slop-scan — `slop-scan.config.json`
 
-`lint:slop` reports. `bkit:slop:delta` (`bkit ci slop`, in `bkit:gate:static`) fails on net-new findings against the base. The base is `--base` / the bare argument, else `$SLOP_BASE_REF`, else the merge-base with `origin/dev` (else `origin/main`). CI passes its planner base, and pre-push on a `dev` push exports the same base as `SLOP_BASE_REF` (§ Git hooks), so both compare against the last green CI push run. On failure it logs each net-new / worsened finding (`path:line`, rule, message; line shifts dropped) and emits them as `findings`. Reference: https://github.com/benvinegar/slop-scan.
+`lint:slop` reports. `bkit:slop:delta` (`bkit ci slop`, in `bkit:gate:static`) fails on net-new findings against the base. The base is `--base` / the bare argument, else `$SLOP_BASE_REF`, else the merge-base with `origin/dev` (else `origin/main`). `bkit tests run` and `bkit tests changed` supply the active run's start commit as `SLOP_BASE_REF` when the inherited value is unset or empty and `parentSha` is a full commit ID and an ancestor of HEAD. Explicit and inherited overrides still win. Without that default, the scanner uses the remote merge-base, then `HEAD~1`, then HEAD. CI passes its planner base, and pre-push on a `dev` push exports the same base as `SLOP_BASE_REF` (§ Git hooks), so both compare against the last green CI push run. On failure it logs each net-new / worsened finding (`path:line`, rule, message; line shifts dropped) and emits them as `findings`. Reference: https://github.com/benvinegar/slop-scan.
 
 ```bash
 pnpm add -D slop-scan@^0.3.0
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c9df2a5a9..d489a2d96 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1250,7 +1250,7 @@ Keep the existing test timeouts. Keep the Mac's lid open; the assertion does not
 
 Wrap each test-running `bkit:gate:*` script with the adopted machine lock (`.bkit/templates.md` § Machine lock). The wrapped script holds the `tests` lock for the whole gate, across repositories. An unwired repository takes no lock.
 
-- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s` as `LOCAL_STACK_LOCK_WAIT_S`, their run name as `LOCAL_STACK_LOCK_WHO` and a fresh temp file as `LOCAL_STACK_LOCK_STATUS_FILE`; they run the declared gate without executing the lock script itself.
+- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s` as `LOCAL_STACK_LOCK_WAIT_S`, their run name as `LOCAL_STACK_LOCK_WHO` and a fresh temp file as `LOCAL_STACK_LOCK_STATUS_FILE`; they run the declared gate without executing the lock script itself. When inherited `SLOP_BASE_REF` is unset or empty, they default it to the active run's `parentSha` only when it is a full commit ID and an ancestor of HEAD; otherwise the scanner keeps its existing fallbacks. They log the injected base once.
 - `bkit branches push` passes the same wait budget, its run name and its own status file to Git, and the pre-push hook inherits them. Git collapses a failing hook's exit status, so the file alone decides. A file that says the hook's gate gave up on the tests lock → exit 81 with `lockHolder`, nothing pushed, and the workflow ends the turn and re-runs the block. A file that says the lock was refused, or that the gate was stopped at the hold limit → exit 4. An empty file → a push failure.
 - A run that took the tests lock holds it at most `LOCAL_STACK_LOCK_HOLD_S` seconds (default 3600). At the limit the lock script stops the gate and every process started under it, frees the lock and exits 124. This is the only rule for a holder that keeps the lock too long.
 - The lock script's `run` writes the status file when it exits 75 (the wait gave up), 73 (the lock could not be taken) or 124 (the hold limit stopped the gate): `lock=<name>`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, and `holder=<who and checkout>`. It writes `held-too-long` only when its supervisor reports the stop; a gate's own exit 124 writes no file. A nested wrapper never writes it. The outcome comes from the exit code and this file, never from the lines the script prints.
diff --git a/.bkit/core/engine/commands/ci/ci.test.ts b/.bkit/core/engine/commands/ci/ci.test.ts
index a7e37ba65..1f2b4d0a8 100644
--- a/.bkit/core/engine/commands/ci/ci.test.ts
+++ b/.bkit/core/engine/commands/ci/ci.test.ts
@@ -7,6 +7,7 @@ import { afterEach, beforeEach, describe, expect, it } from "vitest";
 
 import { requireTsx } from "../../../../../vitest.tsx-bin";
 import { runCommand } from "../lib";
+import { testsCommand } from "../workflow/tests";
 import {
   ciCommand,
   EXIT_VALE_FAILED,
@@ -508,6 +509,114 @@ describe("bkit ci slop — real slop-scan", () => {
     return { cwd, base };
   };
 
+  it(
+    "a local build excludes inherited findings against stale origin/dev and still rejects a feature finding",
+    async () => {
+      const { cwd, base: a } = realRepo({ "x.ts": CLEAN });
+      git(cwd, "update-ref", "refs/remotes/origin/dev", a);
+      // The gate calls the source command in a real child; slop-scan is the installed binary.
+      const driver = path.join(mkdir("bkit-ci-gate-"), "slop.mts");
+      fs.writeFileSync(
+        driver,
+        [
+          `import { runCommand } from ${JSON.stringify(path.join(__dirname, "..", "lib.ts"))};`,
+          `import { ciCommand } from ${JSON.stringify(path.join(__dirname, "ci.ts"))};`,
+          'process.exitCode = await runCommand(["ci", "slop", "--json"], [ciCommand], { classicVerbs: new Set(), cwd: process.cwd() });',
+        ].join("\n"),
+      );
+      write(
+        cwd,
+        "package.json",
+        JSON.stringify({
+          scripts: {
+            "bkit:gate:static": `${JSON.stringify(requireTsx())} ${JSON.stringify(driver)}`,
+          },
+        }),
+      );
+      write(cwd, ".gitignore", "/logs/\n/docs/plans/\n");
+      write(cwd, "y.ts", EMPTY_CATCH);
+      const b = commit(cwd, "local dev inherits a finding");
+      git(cwd, "branch", "dev", b);
+      const featureBranch = git(cwd, "branch", "--show-current");
+      const statusRel = "docs/plans/202612/logs/1-x/status.jsonl";
+      write(
+        cwd,
+        statusRel,
+        `${JSON.stringify({ type: "workflow-started", workflow: "build", parentSha: b, at: "2026-12-01T00:00:00Z" })}\n`,
+      );
+      write(cwd, "feature.txt", "feature work without a finding\n");
+      commit(cwd, "feature work");
+      git(cwd, "checkout", "dev");
+      write(cwd, "later.txt", "local dev advanced\n");
+      const laterDev = commit(cwd, "advance dev after run start");
+      git(cwd, "checkout", featureBranch);
+      expect(git(cwd, "merge-base", "dev", "HEAD")).toBe(b);
+      expect(git(cwd, "rev-parse", "dev")).toBe(laterDev);
+      expect(git(cwd, "rev-parse", "origin/dev")).toBe(a);
+      expect(process.env.SLOP_BASE_REF).toBeUndefined();
+
+      // The explicitly supplied scanner base is a guard; the gate below supplies none.
+      const explicit = await run(cwd, [`--base=${b}`]);
+      expect(explicit.code).toBe(0);
+      expect(explicit.json).toMatchObject({ base: b, passed: true, findings: [] });
+      const stale = await run(cwd, [`--base=${a}`]);
+      expect(stale.code).toBe(1);
+      expect(stale.json.findings).toContainEqual(expect.objectContaining({ path: "y.ts" }));
+
+      const gate = async (log: string) => {
+        const out: string[] = [];
+        const err: string[] = [];
+        const code = await runCommand(
+          [
+            "tests",
+            "run",
+            "--gate=bkit:gate:static",
+            `--file=${statusRel}`,
+            "--workflow=build",
+            "--step=build-group-gate-1",
+            `--log=${log}`,
+            "--json",
+          ],
+          [testsCommand],
+          {
+            classicVerbs: new Set(),
+            cwd,
+            io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+          },
+        );
+        const text = fs.readFileSync(path.join(cwd, log), "utf8");
+        const scannerLine = text.split("\n").find((line) => line.startsWith('{"passed":'));
+        expect(scannerLine, text).toBeDefined();
+        return {
+          code,
+          result: JSON.parse(out.join("")) as Record<string, unknown>,
+          scanner: JSON.parse(scannerLine!) as Record<string, unknown>,
+          err: err.join(""),
+          text,
+        };
+      };
+      const inherited = await gate("logs/inherited.log");
+      expect(inherited.code, inherited.text).toBe(0);
+      expect(inherited.result).toMatchObject({ verdict: "PASS", exitCode: 0 });
+      expect(inherited.scanner).toMatchObject({ base: b, passed: true, findings: [] });
+      expect(inherited.err).toContain(`slop base: ${b} — the run's start commit`);
+
+      write(cwd, "z.ts", EMPTY_CATCH.replace("risky", "featureRisk"));
+      commit(cwd, "feature introduces a finding");
+      const feature = await gate("logs/feature.log");
+      expect(feature.code, feature.text).toBe(1);
+      expect(feature.result).toMatchObject({ verdict: "FAIL", exitCode: 1 });
+      expect(feature.scanner).toMatchObject({ base: b, passed: false });
+      expect(feature.scanner.findings).toContainEqual(expect.objectContaining({ path: "z.ts" }));
+      expect(feature.scanner.findings).not.toContainEqual(
+        expect.objectContaining({ path: "y.ts" }),
+      );
+      expect(git(cwd, "rev-parse", "origin/dev")).toBe(a);
+      expectCleaned(cwd);
+    },
+    localLimit(60_000),
+  );
+
   it(
     "a genuinely new finding fails the gate",
     async () => {
diff --git a/.bkit/core/engine/commands/workflow/tests-changed.test.ts b/.bkit/core/engine/commands/workflow/tests-changed.test.ts
index 7818e57f7..a63366a51 100644
--- a/.bkit/core/engine/commands/workflow/tests-changed.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-changed.test.ts
@@ -69,6 +69,7 @@ beforeEach(() => {
   fs.writeFileSync(
     path.join(bin, PACKAGE_RUNNER),
     '#!/bin/sh\nfor a in "$@"; do echo "$a" >> "$FAKE_ARGS"; done\necho "ran $1"\n' +
+      'if [ -n "$SLOP_BASE_REF" ]; then echo "slop-base=$SLOP_BASE_REF"; fi\n' +
       'if [ -n "$FAKE_LOCK_GIVEUP" ]; then echo "[machine-lock] a reworded line the engine never reads"; printf "lock=tests\\noutcome=gave-up\\nholder=another agent — /tmp/holder (pid 123, since 12:00:00)\\n" > "$LOCAL_STACK_LOCK_STATUS_FILE"; exit 75; fi\n' +
       'if [ -n "$FAKE_LOCK_HELD" ]; then printf "lock=tests\\noutcome=held-too-long\\nholder=this gate — /tmp/here (pid 9, since 12:00:00)\\n" > "$LOCAL_STACK_LOCK_STATUS_FILE"; exit 124; fi\n' +
       'exit "${FAKE_EXIT:-0}"\n',
@@ -76,6 +77,7 @@ beforeEach(() => {
   );
   vi.stubEnv("FAKE_ARGS", argsFile);
   vi.stubEnv("FAKE_EXIT", "0");
+  vi.stubEnv("SLOP_BASE_REF", undefined);
   vi.stubEnv("PATH", `${bin}:${process.env.PATH}`);
 });
 afterEach(() => {
@@ -497,6 +499,46 @@ describe("tests changed default base", () => {
     fs.mkdirSync(path.dirname(file), { recursive: true });
     fs.appendFileSync(file, `${JSON.stringify(row)}\n`);
   };
+
+  it("tests changed passes the active run's start commit to the gate as SLOP_BASE_REF", async () => {
+    const start = checkout({ [STATIC]: "x" });
+    git("checkout", "-qb", "feat/1-x");
+    appendRow({
+      type: "workflow-started",
+      workflow: "build",
+      parentSha: start,
+      at: "2026-12-01T00:00:00Z",
+    });
+    write("src/a.ts", "feature edit\n");
+    const head = commit("feature changes after run start");
+    expect(spawnSync("git", ["merge-base", "--is-ancestor", start, "HEAD"], { cwd }).status).toBe(
+      0,
+    );
+    const first = await changed([`--fallback=${STATIC}`]);
+    expect(first.code).toBe(0);
+    expect(first.json).toMatchObject({ gate: STATIC, verdict: "PASS", exitCode: 0 });
+    expect(first.err).toContain(`slop-base=${start}`);
+    expect(first.err.split(`slop base: ${start} — the run's start commit`)).toHaveLength(2);
+
+    // --base remains the changed-file selector, independently of the scanner's base.
+    const selection = await changed([`--fallback=${STATIC}`, `--base=${head}`]);
+    expect(selection.code).toBe(0);
+    expect(selection.err).toContain(`slop-base=${start}`);
+    vi.stubEnv("SLOP_BASE_REF", head);
+    const override = await changed([`--fallback=${STATIC}`]);
+    expect(override.code).toBe(0);
+    expect(override.err).toContain(`slop-base=${head}`);
+    expect(override.err).not.toContain("slop base:");
+    vi.stubEnv("SLOP_BASE_REF", "");
+    expect((await changed([`--fallback=${STATIC}`])).err).toContain(`slop-base=${start}`);
+    vi.stubEnv("SLOP_BASE_REF", undefined);
+    fs.rmSync(path.join(cwd, STATUS_REL));
+    const noRun = await changed([`--fallback=${STATIC}`]);
+    expect(noRun.code).toBe(0);
+    expect(noRun.json).toMatchObject({ gate: STATIC, verdict: "PASS" });
+    expect(noRun.err).not.toContain("slop-base=");
+    expect(noRun.err).not.toContain("slop base:");
+  });
   /**
    * A run in flight: its start row in one commit, then a previous step that committed
    * `src/prev.ts` together with its `step-done` row. Returns nothing; HEAD is that commit.
diff --git a/.bkit/core/engine/commands/workflow/tests-changed.ts b/.bkit/core/engine/commands/workflow/tests-changed.ts
index 75c99074e..3dd580618 100644
--- a/.bkit/core/engine/commands/workflow/tests-changed.ts
+++ b/.bkit/core/engine/commands/workflow/tests-changed.ts
@@ -17,6 +17,19 @@ import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-ma
 import { runGateUnderLock } from "./junit.js";
 import { readRecord } from "./ledgers.js";
 import { stepBase, stepRun } from "./step-base.js";
+import { activeRunStart } from "./counters.js";
+
+/** Default slop base from the active run, only while its start commit is an ancestor. */
+export function runStartSlopEnv(
+  top: string,
+  run: { file: string; workflow: string } | undefined,
+): Record<string, string> {
+  if (process.env.SLOP_BASE_REF || run === undefined) return {};
+  const sha = activeRunStart(run.file, run.workflow)?.parentSha;
+  if (typeof sha !== "string" || !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(sha)) return {};
+  if (!runGit(top, ["merge-base", "--is-ancestor", sha, "HEAD"]).ok) return {};
+  return { SLOP_BASE_REF: sha };
+}
 
 /**
  * bkit's own workflow bookkeeping records: plans, logs, audit reports, ledgers, roadmap,
@@ -281,7 +294,11 @@ export const testsChangedVerb: VerbSpec = {
     const log = path.join(dir, "out.log");
     let run;
     try {
+      const slopEnv = runStartSlopEnv(top, stepRun({ cwd: top }));
+      if (slopEnv.SLOP_BASE_REF)
+        ctx.log(`slop base: ${slopEnv.SLOP_BASE_REF} — the run's start commit`);
       run = runGateUnderLock(argv, top, log, {
+        ...slopEnv,
         LOCAL_STACK_LOCK_WAIT_S: String(waitS),
         LOCAL_STACK_LOCK_WHO: who,
       });
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 8778879c8..b59e3f679 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -45,6 +45,7 @@ import {
 import { parseJunit, reportFailures, type JunitCase } from "./junit";
 import { gappedTasks } from "./tasks";
 import * as testsJump from "./tests-jump";
+import { runStartSlopEnv } from "./tests-changed";
 
 const dirs: string[] = [];
 const tmp = (prefix: string) => {
@@ -78,6 +79,7 @@ beforeEach(() => {
   fs.writeFileSync(
     path.join(bin, PACKAGE_RUNNER),
     '#!/bin/sh\necho "out: $1 in $(pwd)"\necho "err: $1" >&2\necho "arg: $2"\n' +
+      'if [ -n "$SLOP_BASE_REF" ]; then echo "slop-base=$SLOP_BASE_REF"; fi\n' +
       'printf "wait=%s who=%s\\n" "$LOCAL_STACK_LOCK_WAIT_S" "$LOCAL_STACK_LOCK_WHO"\n' +
       'if [ -n "$FAKE_ARGS_LOG" ]; then echo "$*" >> "$FAKE_ARGS_LOG"; fi\n' +
       'if [ -n "$FAKE_LOCK_GIVEUP" ]; then echo "[machine-lock] a reworded line the engine never reads"; printf "lock=tests\\noutcome=gave-up\\nholder=another agent — /tmp/holder (pid 123, since 12:00:00)\\n" > "$LOCAL_STACK_LOCK_STATUS_FILE"; exit 75; fi\n' +
@@ -92,6 +94,7 @@ beforeEach(() => {
     { mode: 0o755 },
   );
   vi.stubEnv("FAKE_EXIT", "0");
+  vi.stubEnv("SLOP_BASE_REF", undefined);
   vi.stubEnv("PATH", `${bin}:${process.env.PATH}`);
   checkout(scripts({ [SHALLOW]: "x", [DEEP]: "y" }));
 });
@@ -114,6 +117,120 @@ async function run(argv: string[], at = cwd, verb = "run") {
 const BUILD = [...BKIT_BUILD_GATES.map((g) => `--gate=${g}`), "--log=logs/test.md"];
 const readLog = () => fs.readFileSync(path.join(cwd, "logs/test.md"), "utf-8");
 
+it("a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins", async () => {
+  const git = (...args: string[]) => {
+    const result = spawnSync(
+      "git",
+      ["-c", "user.name=test", "-c", "user.email=test@example.invalid", ...args],
+      { cwd, encoding: "utf8" },
+    );
+    expect(result.status, result.stderr).toBe(0);
+    return result.stdout.trim();
+  };
+  const commit = (message: string) => {
+    git("add", "-A");
+    git("commit", "-qm", message);
+    return git("rev-parse", "HEAD");
+  };
+  fs.writeFileSync(path.join(cwd, ".gitignore"), "/status.jsonl\n/logs/\n");
+  const a = commit("remote base");
+  git("update-ref", "refs/remotes/origin/dev", a);
+  fs.writeFileSync(path.join(cwd, "inherited.txt"), "inherited\n");
+  const b = commit("local dev start");
+  git("branch", "dev", b);
+  fs.writeFileSync(path.join(cwd, "feature.txt"), "feature\n");
+  const c = commit("feature work");
+  const status = path.join(cwd, "status.jsonl");
+  const startRow = (parent: unknown, workflow = "build") => {
+    fs.writeFileSync(
+      status,
+      `${JSON.stringify({ type: "workflow-started", workflow, parentSha: parent, at: "2026-12-01T00:00:00Z" })}\n`,
+    );
+  };
+  const expectBase = async (
+    expected: string[],
+    workflow = "build",
+    fileArgs = [`--file=${status}`],
+  ) => {
+    const result = await run([
+      `--gate=${SHALLOW}`,
+      "--log=logs/test.md",
+      `--workflow=${workflow}`,
+      `--step=${workflow}-gate`,
+      ...fileArgs,
+    ]);
+    expect(result.code).toBe(0);
+    const baseLines = readLog()
+      .split("\n")
+      .filter((line) => line.startsWith("slop-base="));
+    expect(baseLines).toEqual(expected.map((base) => `slop-base=${base}`));
+    return result;
+  };
+
+  startRow(b);
+  const injected = await expectBase([b]);
+  expect(injected.err.split(`slop base: ${b} — the run's start commit`)).toHaveLength(2);
+  vi.stubEnv("SLOP_BASE_REF", a);
+  const overridden = await expectBase([a]);
+  expect(overridden.err).not.toContain("slop base:");
+  vi.stubEnv("SLOP_BASE_REF", "");
+  await expectBase([b]);
+  vi.stubEnv("SLOP_BASE_REF", undefined);
+  startRow(b, "debug");
+  await expectBase([b], "debug");
+
+  // Moving local dev does not move this run's recorded base, including after a merge.
+  git("checkout", "-qb", "dev-later", b);
+  fs.writeFileSync(path.join(cwd, "later.txt"), "later\n");
+  const later = commit("advance local dev");
+  git("update-ref", "refs/heads/dev", later);
+  git("checkout", "--detach", c);
+  startRow(b);
+  await expectBase([b]);
+  git("merge", "--no-edit", "dev");
+  await expectBase([b]);
+
+  git("checkout", "-qb", "unrelated", a);
+  fs.writeFileSync(path.join(cwd, "other.txt"), "other branch\n");
+  const unrelated = commit("not an ancestor");
+  git("checkout", "--detach", c);
+  for (const invalid of [unrelated, undefined, "", 7]) {
+    startRow(invalid);
+    const guarded = await expectBase([]);
+    expect(guarded.err).not.toContain("slop base:");
+  }
+  startRow(b);
+  await expectBase([], "build", []);
+  fs.writeFileSync(status, "");
+  await expectBase([]);
+});
+
+it("run-start slop defaults reject mutable refs even when they name an ancestor", () => {
+  const committed = spawnSync(
+    "git",
+    [
+      "-c",
+      "user.name=test",
+      "-c",
+      "user.email=test@example.invalid",
+      "commit",
+      "--allow-empty",
+      "-qm",
+      "base",
+    ],
+    { cwd },
+  );
+  expect(committed.status).toBe(0);
+  const status = path.join(cwd, "status.jsonl");
+  for (const parentSha of ["HEAD", "HEAD~0", "--help"]) {
+    fs.writeFileSync(
+      status,
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", parentSha, at: "2026-12-01T00:00:00Z" })}\n`,
+    );
+    expect(runStartSlopEnv(cwd, { file: status, workflow: "build" })).toEqual({});
+  }
+});
+
 it("a passing diagnostic leaves the original gate failed and its counts unchanged", async () => {
   fs.appendFileSync(path.join(cwd, ".gitignore"), "\n/status.jsonl\n/gate.log*\n");
   fs.writeFileSync(path.join(cwd, "tests.test.ts"), "fixture\n");
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 1f8f2ad87..0d7da0245 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -107,6 +107,7 @@ import {
   snapshotTree,
   deletedFiles,
   importersOf,
+  runStartSlopEnv,
   testsChangedVerb,
 } from "./tests-changed.js";
 import { ORIGIN_DEV, featureBase } from "./feature-base.js";
@@ -3235,12 +3236,21 @@ export const testsCommand: CommandSpec = {
           // The gate's run under the tests lock, kept for the receipt's lock-wait check.
           const lock: { run?: LockedRun } = {};
           const runGate = () => {
+            const slopEnv = runStartSlopEnv(
+              top,
+              status === undefined || workflow === undefined
+                ? undefined
+                : { file: status, workflow },
+            );
+            if (slopEnv.SLOP_BASE_REF)
+              ctx.log(`slop base: ${slopEnv.SLOP_BASE_REF} — the run's start commit`);
             lock.run = runGateUnderLock(
               useChanged ? [...scriptCommand(gate), ...changed] : scriptCommand(gate),
               top,
               execLog,
               {
                 [REPORT_DIR_ENV]: execReports,
+                ...slopEnv,
                 LOCAL_STACK_LOCK_WAIT_S: String(waitS),
                 LOCAL_STACK_LOCK_WHO: who,
               },
diff --git a/.bkit/templates.md b/.bkit/templates.md
index 593d5b8ee..0319d7739 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -395,7 +395,7 @@ vale sync
 
 ## slop-scan — `slop-scan.config.json`
 
-`lint:slop` reports. `bkit:slop:delta` (`bkit ci slop`, in `bkit:gate:static`) fails on net-new findings against the base. The base is `--base` / the bare argument, else `$SLOP_BASE_REF`, else the merge-base with `origin/dev` (else `origin/main`). CI passes its planner base, and pre-push on a `dev` push exports the same base as `SLOP_BASE_REF` (§ Git hooks), so both compare against the last green CI push run. On failure it logs each net-new / worsened finding (`path:line`, rule, message; line shifts dropped) and emits them as `findings`. Reference: https://github.com/benvinegar/slop-scan.
+`lint:slop` reports. `bkit:slop:delta` (`bkit ci slop`, in `bkit:gate:static`) fails on net-new findings against the base. The base is `--base` / the bare argument, else `$SLOP_BASE_REF`, else the merge-base with `origin/dev` (else `origin/main`). `bkit tests run` and `bkit tests changed` supply the active run's start commit as `SLOP_BASE_REF` when the inherited value is unset or empty and `parentSha` is a full commit ID and an ancestor of HEAD. Explicit and inherited overrides still win. Without that default, the scanner uses the remote merge-base, then `HEAD~1`, then HEAD. CI passes its planner base, and pre-push on a `dev` push exports the same base as `SLOP_BASE_REF` (§ Git hooks), so both compare against the last green CI push run. On failure it logs each net-new / worsened finding (`path:line`, rule, message; line shifts dropped) and emits them as `findings`. Reference: https://github.com/benvinegar/slop-scan.
 
 ```bash
 pnpm add -D slop-scan@^0.3.0
diff --git a/.bkit/version b/.bkit/version
index f932ca88f..3ea7279f5 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -202,7 +202,7 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "cf60f656e53acc2a26f69b40f95b277d1f5dccb7edf32fabb391fd8978213ec9",
     "docs/templates/bkit-audit-agents.md": "041a887ecba769063d36c19281b4614203ed48aa0b8a5f34dc62803b6bd70f9b",
     "docs/templates/bkit-audit-prompts.md": "6a4e3ca69508aac3324c09613a833581100ea362ff41d6b110331ca15830d2b6",
-    ".bkit/templates.md": "731c16800faa437130ec1feabd749f11150fbc802ddbf112ad73f50c23fe8827",
+    ".bkit/templates.md": "536911d970f106d28eaba02e83d34fc1eb16be8d6beb833e599b9ef2468012fe",
     "docs/templates/bkit-audit-adoption.md": "bf5f6e52c54caadec42097931f4bfa636561ea0dc1ed4882b55deafdfe0f8db5",
     ".bkit/cloud.md": "a30f3cba0fb2a73a4122063aef515b5e6a3fecb550abcb047ed8f8fecc6b162a",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "6ae9c5046d5e398b926ad53e72c884fdfd2cfb13760e334f8dcbb9b2aa9f9dfd",
     ".bkit/prompts.md": "6ea3629ff4f30fe5756b2c354f13f79d886677d457ded49f78eb1d3b02dbd0e3",
     ".bkit/trackers.md": "643ad077f84bdeaf46cfd07a3e526373970c8223838d1b5679aa1502b6fb8551",
-    ".bkit/workflows.md": "c3603ad21c200c8fbda5f40f312eb42c5ca579c48d50d217f0dabf90ad3b9260",
+    ".bkit/workflows.md": "25ee9cb8731ab336e5960a8e6fabecf6fe70463e903afeabcfd4c5e555aca62b",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 8102fa310..aded4bd1f 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1250,7 +1250,7 @@ Keep the existing test timeouts. Keep the Mac's lid open; the assertion does not
 
 Wrap each test-running `bkit:gate:*` script with the adopted machine lock (`.bkit/templates.md` § Machine lock). The wrapped script holds the `tests` lock for the whole gate, across repositories. An unwired repository takes no lock.
 
-- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s` as `LOCAL_STACK_LOCK_WAIT_S`, their run name as `LOCAL_STACK_LOCK_WHO` and a fresh temp file as `LOCAL_STACK_LOCK_STATUS_FILE`; they run the declared gate without executing the lock script itself.
+- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s` as `LOCAL_STACK_LOCK_WAIT_S`, their run name as `LOCAL_STACK_LOCK_WHO` and a fresh temp file as `LOCAL_STACK_LOCK_STATUS_FILE`; they run the declared gate without executing the lock script itself. When inherited `SLOP_BASE_REF` is unset or empty, they default it to the active run's `parentSha` only when it is a full commit ID and an ancestor of HEAD; otherwise the scanner keeps its existing fallbacks. They log the injected base once.
 - `bkit branches push` passes the same wait budget, its run name and its own status file to Git, and the pre-push hook inherits them. Git collapses a failing hook's exit status, so the file alone decides. A file that says the hook's gate gave up on the tests lock → exit 81 with `lockHolder`, nothing pushed, and the workflow ends the turn and re-runs the block. A file that says the lock was refused, or that the gate was stopped at the hold limit → exit 4. An empty file → a push failure.
 - A run that took the tests lock holds it at most `LOCAL_STACK_LOCK_HOLD_S` seconds (default 3600). At the limit the lock script stops the gate and every process started under it, frees the lock and exits 124. This is the only rule for a holder that keeps the lock too long.
 - The lock script's `run` writes the status file when it exits 75 (the wait gave up), 73 (the lock could not be taken) or 124 (the hold limit stopped the gate): `lock=<name>`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, and `holder=<who and checkout>`. It writes `held-too-long` only when its supervisor reports the stop; a gate's own exit 124 writes no file. A nested wrapper never writes it. The outcome comes from the exit code and this file, never from the lines the script prints.
diff --git a/dist/commands/workflow/tests-changed.js b/dist/commands/workflow/tests-changed.js
index 54d37a344..dae95be8a 100644
--- a/dist/commands/workflow/tests-changed.js
+++ b/dist/commands/workflow/tests-changed.js
@@ -15,6 +15,18 @@ import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-ma
 import { runGateUnderLock } from "./junit.js";
 import { readRecord } from "./ledgers.js";
 import { stepBase, stepRun } from "./step-base.js";
+import { activeRunStart } from "./counters.js";
+/** Default slop base from the active run, only while its start commit is an ancestor. */
+export function runStartSlopEnv(top, run) {
+    if (process.env.SLOP_BASE_REF || run === undefined)
+        return {};
+    const sha = activeRunStart(run.file, run.workflow)?.parentSha;
+    if (typeof sha !== "string" || !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(sha))
+        return {};
+    if (!runGit(top, ["merge-base", "--is-ancestor", sha, "HEAD"]).ok)
+        return {};
+    return { SLOP_BASE_REF: sha };
+}
 /**
  * bkit's own workflow bookkeeping records: plans, logs, audit reports, ledgers, roadmap,
  * `.bkit/*.jsonl` state files, and transient `.bkit-lock` files — never files the gate checks.
@@ -252,7 +264,11 @@ export const testsChangedVerb = {
         const log = path.join(dir, "out.log");
         let run;
         try {
+            const slopEnv = runStartSlopEnv(top, stepRun({ cwd: top }));
+            if (slopEnv.SLOP_BASE_REF)
+                ctx.log(`slop base: ${slopEnv.SLOP_BASE_REF} — the run's start commit`);
             run = runGateUnderLock(argv, top, log, {
+                ...slopEnv,
                 LOCAL_STACK_LOCK_WAIT_S: String(waitS),
                 LOCAL_STACK_LOCK_WHO: who,
             });
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index d8850324b..bf292234e 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -38,7 +38,7 @@ import { clampFile } from "./context.js";
 import { minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runWithReceipt } from "../ci/push-gate.js";
 import { testsBaseVerb } from "./tests-base.js";
-import { changedBetween, changedFiles, commitExists, declares, snapshotTree, deletedFiles, importersOf, testsChangedVerb, } from "./tests-changed.js";
+import { changedBetween, changedFiles, commitExists, declares, snapshotTree, deletedFiles, importersOf, runStartSlopEnv, testsChangedVerb, } from "./tests-changed.js";
 import { ORIGIN_DEV, featureBase } from "./feature-base.js";
 import { HELPER_WHO_FLAG, helperGateWho, lockScript, testsJumpVerb } from "./tests-jump.js";
 import { readPlanRows } from "./ledgers.js";
@@ -2481,8 +2481,14 @@ export const testsCommand = {
                     // The gate's run under the tests lock, kept for the receipt's lock-wait check.
                     const lock = {};
                     const runGate = () => {
+                        const slopEnv = runStartSlopEnv(top, status === undefined || workflow === undefined
+                            ? undefined
+                            : { file: status, workflow });
+                        if (slopEnv.SLOP_BASE_REF)
+                            ctx.log(`slop base: ${slopEnv.SLOP_BASE_REF} — the run's start commit`);
                         lock.run = runGateUnderLock(useChanged ? [...scriptCommand(gate), ...changed] : scriptCommand(gate), top, execLog, {
                             [REPORT_DIR_ENV]: execReports,
+                            ...slopEnv,
                             LOCAL_STACK_LOCK_WAIT_S: String(waitS),
                             LOCAL_STACK_LOCK_WHO: who,
                         });
diff --git a/docs/testing.md b/docs/testing.md
index 05e4cf84c..f8ec12cdd 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -691,7 +691,7 @@ Keep the existing test timeouts. Keep the Mac's lid open; the assertion does not
 
 Wrap each test-running `bkit:gate:*` script with the adopted machine lock (`.bkit/templates.md` § Machine lock). The wrapped script holds the `tests` lock for the whole gate, across repositories, up to the hold limit (`LOCAL_STACK_LOCK_HOLD_S`, default 3600 seconds), where the script stops the gate and exits 124. An unwired repository takes no lock.
 
-- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s` as `LOCAL_STACK_LOCK_WAIT_S`, their run name as `LOCAL_STACK_LOCK_WHO` and a fresh temp file as `LOCAL_STACK_LOCK_STATUS_FILE`; they run the declared gate without executing the lock script itself.
+- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s` as `LOCAL_STACK_LOCK_WAIT_S`, their run name as `LOCAL_STACK_LOCK_WHO` and a fresh temp file as `LOCAL_STACK_LOCK_STATUS_FILE`; they run the declared gate without executing the lock script itself. When inherited `SLOP_BASE_REF` is unset or empty, they default it to the active run's `parentSha` only when it is a full commit ID and an ancestor of HEAD; otherwise the scanner keeps its existing fallbacks. They log the injected base once.
 - `bkit branches push` passes the same wait budget, its run name and its own status file to Git, and the pre-push hook inherits them. Git collapses a failing hook's exit status, so the file alone decides. A file that says the hook's gate gave up on the tests lock → exit 81 with `lockHolder`, nothing pushed, and the workflow ends the turn and re-runs the block. A file that says the lock was refused or the hold limit stopped the gate → exit 4. An empty file → a push failure.
 - The lock script's `run` writes the status file when it exits 75 (the wait gave up), 73 (the lock could not be taken) or 124 (the hold limit stopped the gate): `lock=<name>`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, and `holder=<who and checkout>`. A nested wrapper never writes it. The outcome comes from the exit code and this file, never from the lines the script prints, so rewording a printed line changes no result.
 - Exit 75 with `lock=tests` and `outcome=gave-up` becomes exit 81 with `lockHolder` from `holder=`. Exit 73 with `lock=tests` and `outcome=refused`, or exit 124 with `lock=tests` and `outcome=held-too-long`, becomes exit 4: a `test-run` row with a null verdict, never `FAIL`. A lock wait writes no `test-run` status row. Any other result is a gate failure (exit 1): exit 75, 73 or 124 with no file, an empty file or a file for another lock. A raw gate caller sees exit 75 and the printed holder line. A consumer copy of the script that never writes the file therefore reads a give-up as a gate failure.
@@ -968,10 +968,10 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `shared/bkit-latest.test.ts` | Unit (boundary: temp dirs, fake `pnpm` on PATH) | Outdated-bkit check: `compareSemver` numeric order (5.10.0 > 5.9.0) and prerelease order; unpinned and `BKIT_NO_UPDATE_CHECK` skip the registry (`0` does not); one lookup per day, a failed lookup remembered for an hour, corrupt / future-dated cache rewritten, no git dir → no cache; `lookupLatestPublished` null on a pnpm failure, non-version output, or no pnpm. |
 | `commands/workflow/fids.test.ts` | Unit | `bkit fids check / parse`: per-tracker shapes, `any` for CI_DEV, linear / jira lowercased, tracker from the main checkout's `package.json`; marker beats branch, malformed or foreign marker falls through, neither → exit 3; `bkit fids check --issue`: an issue given → the FID must embed that same id (`123-foo` with `--issue=456` fails), empty → any lowercase slug; `parse --branch` takes the suffix verbatim and links an embedded issue only when `.bkit/issues.jsonl` has a feature row for it (else `issueId` null, `upgrade-react-19` accepted, a non-slug exits 3); `featureIssueIds`; `parse --prompt-file`: per-tracker issue forms in prompt order, `ref`, a named FID, a missing file exits 7; `slugWords` / `mintFid`; `bkit fids resolve`: prompt, branch, logged (working tree and `dev`, several → exit 4), minted, then the first free `-b`, `-c`, … suffix, an IN_PROGRESS run continued, exit 5 when every name is used, exit 1 on a bad format; `bkit fids plans`: single / none (numbered files beside the plan are not plans); `bkit fids design --description-file --prompt-file`: link, own design, audit paths, exit 7 for a missing file. `bkit fids find --issue`: one (0) / none (1) / several (4), never a longer issue number, Linear case-insensitive; auto's FID entry points go through `runs context`. |
 | `commands/workflow/tests-base.test.ts` | Unit | `bkit tests base` classification and conservative one-to-one multiset case matching: each failing gate case is `base-red` or `branch-red` against the base run's cases, the verdict is `all`, `some`, `none` or `unknown` with a reason, and diagnostic matching requires one distinct proven passing observation per original occurrence without reusing a pass or guessing missing identity fields. |
-| `commands/workflow/tests-changed.test.ts` | Unit (boundary: real temp git repos) | `snapshotTree` holds uncommitted and untracked files and leaves the index, worktree, refs, HEAD and stash unchanged; `changedBetween` splits changed and deleted files, null when the snapshot is gone; `deletedFiles`; `importersOf` lists the files that mention each deleted file, null when the search cannot read a blob; a gate whose status file says `held-too-long` (exit 124) exits 4 with no verdict; with no `--base`, a file the subagent committed after the last `step-done` commit is listed, the same file left uncommitted is listed, and a file only the previous step's own commit touched is left out; on a `feat/{FID}` branch with another feature's run also in progress, that FID's run is picked and the subagent's committed file is listed; on a branch that is not `feat/{FID}` with another feature's run also in progress, the run whose `status.jsonl` this branch changed is picked and the subagent's committed file is listed; on an in-place shared-branch run the base stays `HEAD`, so a file another agent committed after the last `step-done` commit is left out; bkit bookkeeping records (`docs/plans/**`, `docs/audits/**`, `docs/*.jsonl`, `docs/roadmap.md`, `.bkit/*.jsonl`, `*.bkit-lock`) are excluded from `changedFiles`, `changedBetween`, `deletedFiles` and `importersOf`. |
+| `commands/workflow/tests-changed.test.ts` | Unit (boundary: real temp git repos) | Run-start slop base propagation uses a real ancestor commit; inherited overrides win, empty overrides use the start, and no active run preserves the fallback. `snapshotTree` holds uncommitted and untracked files and leaves the index, worktree, refs, HEAD and stash unchanged; `changedBetween` splits changed and deleted files, null when the snapshot is gone; `deletedFiles`; `importersOf` lists the files that mention each deleted file, null when the search cannot read a blob; a gate whose status file says `held-too-long` (exit 124) exits 4 with no verdict; with no `--base`, a file the subagent committed after the last `step-done` commit is listed, the same file left uncommitted is listed, and a file only the previous step's own commit touched is left out; on a `feat/{FID}` branch with another feature's run also in progress, that FID's run is picked and the subagent's committed file is listed; on a branch that is not `feat/{FID}` with another feature's run also in progress, the run whose `status.jsonl` this branch changed is picked and the subagent's committed file is listed; on an in-place shared-branch run the base stays `HEAD`, so a file another agent committed after the last `step-done` commit is left out; bkit bookkeeping records (`docs/plans/**`, `docs/audits/**`, `docs/*.jsonl`, `docs/roadmap.md`, `.bkit/*.jsonl`, `*.bkit-lock`) are excluded from `changedFiles`, `changedBetween`, `deletedFiles` and `importersOf`. |
 | `commands/workflow/junit.test.ts` | Unit | `reportFailures` and `inventoryJunitReports`: failing cases in recursive enumeration order, `[]` for a clean report, null with no report, and complete sealed report inventory. |
 | `commands/workflow/tests-base.integration.test.ts` | Integration (real git, real subprocess) | `bkit tests base` and `--diagnose`: local run at the base commit in a worktree, CI evidence at the base sha, pinned recursive nested-report order and numeric values, run mode and install setting; immutable `localEvidence` capture at completion, a complete capture read as recorded with no hash or resolved-path re-check and a capture file shorter than its manifest read as unknown, overlapping executed gates and raw-75 queue-only contenders sharing requested output paths, unambiguous report-replacement isolation, two distinct classes in one file run once, incomplete/legacy/tampered `failedTestsTruncated` unknown handling with preserved formal denominators, over-100-failure captures, same-journal same-log ambiguity and resume/retry boundary separation, producer-backed lock-wait and refusal preservation with runner-entry proof, and exact output provenance for passing-only XML, custom log suffixes, repeated `--out` receipts, `--artifact` tamper under `docs/plans/`, pre-existing source collisions, unsafe files and mid-run mutations. |
-| `commands/workflow/tests.test.ts` | Unit (boundary: real subprocess) | `bkit tests run`: deepest declared gate wins, an empty script is not declared; PASS / FAIL with the log always saved; no gate declared → exit 3; runner could not run → exit 4 (never FAIL); runs at the checkout top; `--tail`; `--changed-since=<sha>` runs `bkit:gate:changed` on the files changed since that commit (the resolved gate whole when it is undeclared; no changed file → PASS row, nothing run; a sha naming no commit → exit 2; a lock wait read from the status file → exit 81, no row; exit 75 with no status file → a gate failure; a deleted file runs the gate on the files that mention it, a failed search runs it whole; `--changed-since=feature-base`; `--since-pass-of` measures from the newest passing run's `tested` snapshot, falling back to `--changed-since`). A `--file` row records its `tested` snapshot and optional `localEvidence` reference (preserving the formal verdict and count when capture is unavailable and leaving the formal `FAIL` row unchanged after a passing diagnostic); a FAIL row records `failedTests` (at most 100, `failedTestsTruncated` when cut); a CI evidence row lists each failed job as `job:{name}`. A passing run of the exact required push gate records a push-gate receipt for HEAD (uncommitted changes inside the min-push paths are tolerated, any other uncommitted change records none), a failing run leaves the `.failed` marker, a lock wait or a gate other than the required push gate records none. `bkit tests plan-check`: the group and task blocks, `DONE WHEN` / `TEST FIRST`, `DEPENDS ON` order, a `Reuse Inventory` `NEW` row per `CREATE` file, a `Supersession Inventory` row per `DELETE`, the matrix header exactly `Test description \| Type \| Target file \| Task` and a row per test-bearing task (a header with a missing, extra or reordered column or no closing pipe, a row without exactly 4 cells or with anything but task numbers in its `Task` cell, an unmapped row, two tasks, an undefined task and a test-bearing task with no row each refused), the caps from `bkit.workflows.tasks`, `packing` of adjacent unticked authored groups whose combined tasks and `TEST FIRST` tests fit within those caps including 0-test tail groups while ignoring groups with a ticked task or an engine-appended title, `--no-packing` skipping `packing` while keeping cap, format, matrix and supersession checks, symbol existence skipped on a ticked task, the change-issue form example accepted. `bkit tests red` / `green`: the named test decides, never the exit code alone; one red row per group run with a state and blob per planned test, a test an earlier row proved red skipped while its file is unchanged; green merges the group's rows per test, prints `verdict` and a `fixable` per gap, an empty `gaps` on a clean plan, and folds a multi-line failure message onto its gap line so a `## ` line never ends the `## Gaps` section. Takeovers: `plan-check` lists `takeovers` (a later task naming an earlier task's test, a suite-path name matched on its last segment); the red records `from` and `taken-over`; green lists `takenOver` with its diff, never a gap or `unproven`. `plan-check --ledger-rows`: a key on the `**Ledger rows:**` line with no row on disk is refused and named, a missing or unfilled line is refused, a plan whose keys all have a decision or deferral row passes, and the line stays unchecked without the flag. |
+| `commands/workflow/tests.test.ts` | Unit (boundary: real subprocess) | Run-start slop bases stay fixed when local dev advances or merges; debug runs, empty overrides, missing or invalid parents, non-ancestors, no file and mutable refs retain their specified behavior. `bkit tests run`: deepest declared gate wins, an empty script is not declared; PASS / FAIL with the log always saved; no gate declared → exit 3; runner could not run → exit 4 (never FAIL); runs at the checkout top; `--tail`; `--changed-since=<sha>` runs `bkit:gate:changed` on the files changed since that commit (the resolved gate whole when it is undeclared; no changed file → PASS row, nothing run; a sha naming no commit → exit 2; a lock wait read from the status file → exit 81, no row; exit 75 with no status file → a gate failure; a deleted file runs the gate on the files that mention it, a failed search runs it whole; `--changed-since=feature-base`; `--since-pass-of` measures from the newest passing run's `tested` snapshot, falling back to `--changed-since`). A `--file` row records its `tested` snapshot and optional `localEvidence` reference (preserving the formal verdict and count when capture is unavailable and leaving the formal `FAIL` row unchanged after a passing diagnostic); a FAIL row records `failedTests` (at most 100, `failedTestsTruncated` when cut); a CI evidence row lists each failed job as `job:{name}`. A passing run of the exact required push gate records a push-gate receipt for HEAD (uncommitted changes inside the min-push paths are tolerated, any other uncommitted change records none), a failing run leaves the `.failed` marker, a lock wait or a gate other than the required push gate records none. `bkit tests plan-check`: the group and task blocks, `DONE WHEN` / `TEST FIRST`, `DEPENDS ON` order, a `Reuse Inventory` `NEW` row per `CREATE` file, a `Supersession Inventory` row per `DELETE`, the matrix header exactly `Test description \| Type \| Target file \| Task` and a row per test-bearing task (a header with a missing, extra or reordered column or no closing pipe, a row without exactly 4 cells or with anything but task numbers in its `Task` cell, an unmapped row, two tasks, an undefined task and a test-bearing task with no row each refused), the caps from `bkit.workflows.tasks`, `packing` of adjacent unticked authored groups whose combined tasks and `TEST FIRST` tests fit within those caps including 0-test tail groups while ignoring groups with a ticked task or an engine-appended title, `--no-packing` skipping `packing` while keeping cap, format, matrix and supersession checks, symbol existence skipped on a ticked task, the change-issue form example accepted. `bkit tests red` / `green`: the named test decides, never the exit code alone; one red row per group run with a state and blob per planned test, a test an earlier row proved red skipped while its file is unchanged; green merges the group's rows per test, prints `verdict` and a `fixable` per gap, an empty `gaps` on a clean plan, and folds a multi-line failure message onto its gap line so a `## ` line never ends the `## Gaps` section. Takeovers: `plan-check` lists `takeovers` (a later task naming an earlier task's test, a suite-path name matched on its last segment); the red records `from` and `taken-over`; green lists `takenOver` with its diff, never a gap or `unproven`. `plan-check --ledger-rows`: a key on the `**Ledger rows:**` line with no row on disk is refused and named, a missing or unfilled line is refused, a plan whose keys all have a decision or deferral row passes, and the line stays unchecked without the flag. |
 | `commands/workflow/tasks.test.ts` | Unit (boundary: real temp git repo for `currency`) | `bkit tasks tick / open / currency`: `tick` marks only the named group tasks, refuses another group's task, a plan with no task blocks, a non-number and a missing file, narrows the group by `--tasks`, reads `--green` gaps only from the report's `## Gaps` section (a task listed only under `## Updated tests` or `## Already landed` is ticked; an empty section ticks every named task; a report with no `## Gaps` heading, or fewer gap lines than its `Gaps: N` header, exits 2 and ticks nothing), treats `--tasks=none` (the verify header's empty form) as nothing to tick, `--decision` ticks only the task each item with an `Accept` or assumed `Accept` row names at the start of its title (`Task {N}`, any case; a title that only mentions a task and a `Fix now` item's task stay open), still refuses an unknown or other-group `--tasks` number, refuses a file with no or another `From`, a `Gate: FAIL` header, or a verify `Group` that is missing or not `--group`, and ticks a `From: holistic` file's accepted tasks in their own groups without `--group` (twice ticks nothing new), leaves every other plan line byte-identical, idempotent on a ticked task; `open` lists each task holding neither a `DONE` nor a `BLOCKED` line and sets `handover` only when one is open; `currency` matches a task on a moved symbol, emits no hunk outside the matched set, judges `{base}...{against}`, exits 0 with no match, refuses a plan with no task blocks; `addTakeoverTasks` output passing `checkPlanText` under default caps after an open tail group or an earlier red-recorded takeover group. |
 | `commands/workflow/decisions.test.ts` | Unit (boundary: real temp git repo) | `bkit decisions check / counts / apply / answers / skip / pending` (`check` refuses an orchestrator file without lettered options, a Recommended or a Default line, exit 6, and a `Decision`, `Fix task`, `Rejected` or `Deferred` line, a file no `decision-counts` row names, one numbered from `Q2` whose row holds no loop question, and one whose row's loop question was built for a different question count, while a `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause numbered from `Q1` passes with a bare row; `counts` appends a `decision-counts` row to the `status.jsonl` beside the file; `apply` appends `decision-answer` rows and never edits the decision file, and on a file `check` refuses writes no row and exits 6: each form (`--by=headless`; `--by=owner` with `--answer`, `--fix-task` alone, `--confirm` or `--reject`; `--by=rerun`) on a file no counts row names; headless on a loop question built for a different question count, and each owner form and rerun on a counted file whose loop question no longer fits its item count (the owner forms with an item against a `Stop` loop, rerun with no item against a `Decide` loop); owner `--answer` on a file that gained a `Decision:` line after the check, and rerun on one that gained a `Source changed:` header line, which leaves a later `decision-counts` row with no answer, while a checked counted file takes the owner's answers and reads `DECIDED`, and stays checked and `DECIDED` after an `Owner ({date}):` block of `> `-quoted lines is appended, even lines that quote `Decision:` or a `**Qn — …:**` item; an answer row written before the file's first `decision-counts` row answers nothing; `answers` prints the row appended last for each question, its `by` and flags and writes nothing): `skip` exits 0 with `route: continue` only for a `From: verify` / `holistic` pause whose items are all `Accept` / `Accept (assumed)`, whose loop question is `Decide`, with no `Gate: FAIL` header and `Source changed: false`; exit 1 names the first failing fact (`From`, an item not `Accept`, the loop question, `Gate: FAIL`, a missing `Source changed`), exit 2 for a missing file; `pending` refuses a `--fid` that is not a lowercase slug (exit 2); a holistic limit pause given `--attempt` above `--max` prints the rounds run (`attempt 2 of 2`), never above max. |
 | `commands/workflow/open-decision.test.ts` | Unit | The decision-file readers: `decisionHeader` reads the header block only, `parseDecisionItems` each item's number, title and answer, `optionAnswer` a letter reply; one reader folds a decision file's `decision-counts` and `decision-answer` rows (the row appended last for a question wins, computed `Status`; a file with no readable question reads `OPEN` with `questions` 0); `openDecision` skips a file `unwrittenPause` reads as never written (`questions` 0, no `decision-counts` row names it, and its `Question` is not `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN`) (an old file with questions stays), so a lower open pause is found as if the file were absent; `gateRerun` true only for an open red-gate pause whose one undecided question is the loop question; `skipProblem` null when all five conditions hold, else the first failing fact |
@@ -996,7 +996,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/ledgers/compact.test.ts` | Unit | Keyed-ledger compaction: superseded rows dropped, winner kept in place (equal `ts` → later line); fold unchanged apart from `firstTs` / `updates`; winners stamped `firstTs` / `updates` right after `ts`, stale values corrected; idempotent; malformed, non-object, blank, keyless and other-kind lines kept byte-for-byte; CRLF and missing final newline kept; union-resurrected rows dropped again with the count kept; parallel same-key updates both counted; same-`ts` copies counted once; old-shape rows folded by identity; `compactLedgers` writes via temp file, dry run counts only, an already-compact or missing ledger untouched. |
 | `.bkit/core/engine/ledgers/clamp-log.test.ts` | Unit | Clamp record log path (checkout `tmp/`, attempt suffix, non-git fallback) and reading (never drained, malformed line reported, missing log empty). |
 | `commands/workflow/plans.test.ts` | Unit | `bkit plans parse / comment`: `WS-N` and `P-N` blocks with `Covers` and `Requires`, one implicit plan per workstream when no `## Suggested Plans`, none → exit 3, comment body lists each plan with its covered workstreams. |
-| `commands/ci/ci.test.ts` | Unit + real `slop-scan` | `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
+| `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; an explicit scanner base and override precedence remain covered. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
 | `commands/setup/setup.test.ts` | Unit (stub `gh`) | `bkit setup protect-main`: policy payload requiring `bkit.testing.ciCapstone`, pre-flight on the CI workflow and job name, `--dry-run`, `--print`, unauthenticated vs missing `gh`. |
 | `.bkit/core/engine/shared/settings.test.ts`, `json.test.ts`, `package-json.test.ts`, `package-manager.test.ts`, `timeouts.test.ts`, `egress.test.ts`, `branches.test.ts` | Unit | `package.json` `bkit` settings with per-key defaults (`testing.ciWorkflow`, `testing.ciCapstone`, `testing.ciGenerated` and `ciGeneratedSteps` = `CI_GENERATED_FLOOR` plus the key, `workflows.worktree.copy` / `install`, ask points (`ask` and limit per point, bad values falling back), tracker, board, required lanes, OpenCode providers, cloud variant, dependency-updater opt-out, which of tracker / cloud variant were explicitly set, an unknown tracker value kept as written); `package.json` edits; `parseJson` / `readJsonFile` (not JSON, a missing file and a directory all give `{ ok: false }`, never a throw); the installing-version reader (`readInstallingVersion`: the package's own version, and a throw naming the file when `package.json` is missing, not a JSON object, or lacks a non-empty string `version`); package-manager commands and could-not-run codes; the `TIMEOUTS` table; egress registry shape (bare lowercase hostnames, no duplicates, provider key placeholders); shared-branch rule (`isSharedBranch` true for `dev` / `main` only, false for look-alikes and the empty string); `workflows.build.publish` (default `true`, an explicit `local: false`, `remote: false` coerced to `true`, every invalid key listed, a non-object block reported). |
 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; both `VERIFY_GAPS` lists titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, the four `status route --require=strategy` sites, each holding `repeatTests` and passing `Repeat tests` to its agent, with the gaps-remediate and failure-diagnose prompts applying `PIVOT` and `FINAL` to `Repeat tests` only, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 7 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to the holistic fix round with a `Holistic gate` Context line, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). |
