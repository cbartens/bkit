diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index d489a2d96..20dcf01de 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1250,7 +1250,7 @@ Keep the existing test timeouts. Keep the Mac's lid open; the assertion does not
 
 Wrap each test-running `bkit:gate:*` script with the adopted machine lock (`.bkit/templates.md` § Machine lock). The wrapped script holds the `tests` lock for the whole gate, across repositories. An unwired repository takes no lock.
 
-- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s` as `LOCAL_STACK_LOCK_WAIT_S`, their run name as `LOCAL_STACK_LOCK_WHO` and a fresh temp file as `LOCAL_STACK_LOCK_STATUS_FILE`; they run the declared gate without executing the lock script itself. When inherited `SLOP_BASE_REF` is unset or empty, they default it to the active run's `parentSha` only when it is a full commit ID and an ancestor of HEAD; otherwise the scanner keeps its existing fallbacks. They log the injected base once.
+- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s` as `LOCAL_STACK_LOCK_WAIT_S`, their run name as `LOCAL_STACK_LOCK_WHO` and a fresh temp file as `LOCAL_STACK_LOCK_STATUS_FILE`; they run the declared gate without executing the lock script itself. When inherited `SLOP_BASE_REF` is unset or empty, they default it to the active run's `parentSha` only when it is a full commit ID and an ancestor of HEAD; otherwise the scanner keeps its existing fallbacks. They log the injected base once. The full gate requires the journal's latest folded run to be `IN_PROGRESS` and match the requested workflow. On `feat/{FID}`, changed-gate inference uses only that feature's active run; changed-file selection and non-feature attribution keep their existing behavior.
 - `bkit branches push` passes the same wait budget, its run name and its own status file to Git, and the pre-push hook inherits them. Git collapses a failing hook's exit status, so the file alone decides. A file that says the hook's gate gave up on the tests lock → exit 81 with `lockHolder`, nothing pushed, and the workflow ends the turn and re-runs the block. A file that says the lock was refused, or that the gate was stopped at the hold limit → exit 4. An empty file → a push failure.
 - A run that took the tests lock holds it at most `LOCAL_STACK_LOCK_HOLD_S` seconds (default 3600). At the limit the lock script stops the gate and every process started under it, frees the lock and exits 124. This is the only rule for a holder that keeps the lock too long.
 - The lock script's `run` writes the status file when it exits 75 (the wait gave up), 73 (the lock could not be taken) or 124 (the hold limit stopped the gate): `lock=<name>`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, and `holder=<who and checkout>`. It writes `held-too-long` only when its supervisor reports the stop; a gate's own exit 124 writes no file. A nested wrapper never writes it. The outcome comes from the exit code and this file, never from the lines the script prints.
diff --git a/.bkit/core/engine/commands/workflow/step-base.ts b/.bkit/core/engine/commands/workflow/step-base.ts
index 7f3b77b7e..19f730d07 100644
--- a/.bkit/core/engine/commands/workflow/step-base.ts
+++ b/.bkit/core/engine/commands/workflow/step-base.ts
@@ -14,7 +14,7 @@ import { readStatusRows } from "./status.js";
 const TAKEOVER = "build-takeover";
 
 /** The FID a `feat/{FID}` branch names; undefined on any other branch. */
-function branchFid(cwd: string): string | undefined {
+export function branchFid(cwd: string): string | undefined {
   const branch = git(cwd, ["rev-parse", "--abbrev-ref", "HEAD"]);
   const m = branch === null ? null : /^feat\/(.+)$/.exec(branch);
   return m === null || m === undefined ? undefined : m[1];
diff --git a/.bkit/core/engine/commands/workflow/tests-changed.test.ts b/.bkit/core/engine/commands/workflow/tests-changed.test.ts
index a63366a51..c47982b2b 100644
--- a/.bkit/core/engine/commands/workflow/tests-changed.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-changed.test.ts
@@ -500,6 +500,52 @@ describe("tests changed default base", () => {
     fs.appendFileSync(file, `${JSON.stringify(row)}\n`);
   };
 
+  it("a feature without an active run does not inherit the sole foreign run slop base", async () => {
+    const a = checkout({ [STATIC]: "x" });
+    write("src/b.ts", "local dev\n");
+    const b = commit("local dev start");
+    git("checkout", "-qb", "feat/current");
+    expect(git("branch", "--show-current")).toBe("feat/current");
+    expect(spawnSync("git", ["merge-base", "--is-ancestor", a, b], { cwd }).status).toBe(0);
+    vi.stubEnv("SLOP_BASE_REF", undefined);
+    vi.stubEnv("BKIT_SLOP_RUN_START_BASE", undefined);
+    const current = "docs/plans/202612/logs/current/status.jsonl";
+    const foreign = "docs/plans/202612/logs/foreign/status.jsonl";
+    const started = (parentSha: string) => ({
+      type: "workflow-started",
+      workflow: "build",
+      parentSha,
+      at: "2026-12-01T00:00:00Z",
+    });
+    write(foreign, JSON.stringify(started(a)) + "\n");
+    write(
+      current,
+      [started(b), { type: "workflow-done", workflow: "build", at: "2026-12-01T00:01:00Z" }]
+        .map((row) => JSON.stringify(row))
+        .join("\n") + "\n",
+    );
+    write("src/a.ts", "feature edit\n");
+
+    const closed = await changed([`--fallback=${STATIC}`]);
+    expect(closed.code).toBe(0);
+    expect(closed.json).toMatchObject({ files: ["src/a.ts"], gate: STATIC, verdict: "PASS" });
+    expect(closed.err).toContain(`ran ${STATIC}`);
+    expect.soft(closed.err, "completed current run").not.toContain("slop-base=");
+    fs.rmSync(path.join(cwd, current));
+    const absent = await changed([`--fallback=${STATIC}`]);
+    expect(absent.code).toBe(0);
+    expect(absent.json).toMatchObject({ files: ["src/a.ts"], gate: STATIC, verdict: "PASS" });
+    expect(absent.err).toContain(`ran ${STATIC}`);
+    expect.soft(absent.err, "absent current journal").not.toContain("slop-base=");
+
+    write(current, JSON.stringify(started(b)) + "\n");
+    const active = await changed([`--fallback=${STATIC}`]);
+    expect(active.code).toBe(0);
+    expect(active.json).toMatchObject({ files: ["src/a.ts"], gate: STATIC, verdict: "PASS" });
+    expect(active.err).toContain(`slop-base=${b}`);
+    expect(active.err).not.toContain(`slop-base=${a}`);
+  });
+
   it("tests changed passes the active run's start commit to the gate as SLOP_BASE_REF", async () => {
     const start = checkout({ [STATIC]: "x" });
     git("checkout", "-qb", "feat/1-x");
diff --git a/.bkit/core/engine/commands/workflow/tests-changed.ts b/.bkit/core/engine/commands/workflow/tests-changed.ts
index 8e308cbf9..261e445f9 100644
--- a/.bkit/core/engine/commands/workflow/tests-changed.ts
+++ b/.bkit/core/engine/commands/workflow/tests-changed.ts
@@ -11,13 +11,22 @@ import * as path from "node:path";
 
 import { BKIT_GATE_CHANGED_SCRIPT } from "../../install/manifest.js";
 import { HELPER_WHO_FLAG, helperGateWho } from "./tests-jump.js";
-import { CommandError, EXIT, git, runGit, wholeNumber, type VerbSpec } from "../lib.js";
+import {
+  CommandError,
+  EXIT,
+  git,
+  resolveActiveRun,
+  runGit,
+  wholeNumber,
+  type VerbSpec,
+} from "../lib.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
 import { runGateUnderLock } from "./junit.js";
 import { readRecord } from "./ledgers.js";
-import { stepBase, stepRun } from "./step-base.js";
+import { branchFid, stepBase, stepRun } from "./step-base.js";
 import { activeRunStart } from "./counters.js";
+import { readRuns } from "./status.js";
 
 /** Default slop base from the active run, only while its start commit is an ancestor. */
 export function runStartSlopEnv(
@@ -25,6 +34,9 @@ export function runStartSlopEnv(
   run: { file: string; workflow: string } | undefined,
 ): Record<string, string> {
   if (process.env.SLOP_BASE_REF || run === undefined) return {};
+  if (!fs.existsSync(run.file)) return {};
+  const latest = readRuns(run.file).at(-1);
+  if (latest?.status !== "IN_PROGRESS" || latest.workflow !== run.workflow) return {};
   const sha = activeRunStart(run.file, run.workflow)?.parentSha;
   if (typeof sha !== "string" || !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(sha)) return {};
   if (!runGit(top, ["merge-base", "--is-ancestor", sha, "HEAD"]).ok) return {};
@@ -294,7 +306,10 @@ export const testsChangedVerb: VerbSpec = {
     const log = path.join(dir, "out.log");
     let run;
     try {
-      const slopEnv = runStartSlopEnv(top, stepRun({ cwd: top }));
+      const fid = branchFid(top);
+      const slopRun =
+        fid === undefined ? stepRun({ cwd: top }) : resolveActiveRun({ cwd: top, fid });
+      const slopEnv = runStartSlopEnv(top, slopRun);
       if (slopEnv.SLOP_BASE_REF)
         ctx.log(`slop base: ${slopEnv.SLOP_BASE_REF} — the run's start commit`);
       run = runGateUnderLock(argv, top, log, {
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index b59e3f679..158957965 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -117,6 +117,86 @@ async function run(argv: string[], at = cwd, verb = "run") {
 const BUILD = [...BKIT_BUILD_GATES.map((g) => `--gate=${g}`), "--log=logs/test.md"];
 const readLog = () => fs.readFileSync(path.join(cwd, "logs/test.md"), "utf-8");
 
+function slopRunFixture() {
+  const git = (...args: string[]) => {
+    const result = spawnSync(
+      "git",
+      ["-c", "user.name=test", "-c", "user.email=test@example.invalid", ...args],
+      { cwd, encoding: "utf8" },
+    );
+    expect(result.status, result.stderr).toBe(0);
+    return result.stdout.trim();
+  };
+  fs.writeFileSync(path.join(cwd, ".gitignore"), "/status.jsonl\n/logs/\n");
+  git("add", "-A");
+  git("commit", "-qm", "run start");
+  const b = git("rev-parse", "HEAD");
+  fs.writeFileSync(path.join(cwd, "feature.txt"), "feature\n");
+  git("add", "-A");
+  git("commit", "-qm", "debug start");
+  const c = git("rev-parse", "HEAD");
+  const status = path.join(cwd, "status.jsonl");
+  const invoke = (workflow: string) =>
+    run([
+      `--gate=${SHALLOW}`,
+      "--log=logs/test.md",
+      `--workflow=${workflow}`,
+      `--step=${workflow}-gate`,
+      `--file=${status}`,
+    ]);
+  return { b, c, status, invoke };
+}
+
+it("closed workflow runs do not supply a slop base to the full gate", async () => {
+  const { b, status, invoke } = slopRunFixture();
+  vi.stubEnv("SLOP_BASE_REF", undefined);
+  vi.stubEnv("BKIT_SLOP_RUN_START_BASE", undefined);
+  for (const type of ["workflow-done", "workflow-failed"]) {
+    fs.writeFileSync(
+      status,
+      [
+        { type: "workflow-started", workflow: "build", parentSha: b, at: "2026-12-01T00:00:00Z" },
+        { type, workflow: "build", at: "2026-12-01T00:01:00Z" },
+      ]
+        .map((row) => JSON.stringify(row))
+        .join("\n") + "\n",
+    );
+    const result = await invoke("build");
+    expect(result.code).toBe(0);
+    expect(readLog()).toContain(`out: ${SHALLOW}`);
+    expect.soft(readLog(), type).not.toContain("slop-base=");
+    expect.soft(result.err, type).not.toContain("slop base:");
+  }
+});
+
+it("a newer debug run prevents a completed build from supplying its slop base", async () => {
+  const { b, c, status, invoke } = slopRunFixture();
+  vi.stubEnv("SLOP_BASE_REF", undefined);
+  vi.stubEnv("BKIT_SLOP_RUN_START_BASE", undefined);
+  fs.writeFileSync(
+    status,
+    [
+      { type: "workflow-started", workflow: "build", parentSha: b, at: "2026-12-01T00:00:00Z" },
+      { type: "workflow-done", workflow: "build", at: "2026-12-01T00:01:00Z" },
+      { type: "workflow-started", workflow: "debug", parentSha: c, at: "2026-12-01T00:02:00Z" },
+    ]
+      .map((row) => JSON.stringify(row))
+      .join("\n") + "\n",
+  );
+  const build = await invoke("build");
+  expect(build.code).toBe(0);
+  expect(readLog()).toContain(`out: ${SHALLOW}`);
+  expect.soft(readLog()).not.toContain("slop-base=");
+  expect.soft(build.err).not.toContain("slop base:");
+  const debug = await invoke("debug");
+  expect(debug.code).toBe(0);
+  expect(
+    readLog()
+      .split("\n")
+      .filter((line) => line.startsWith("slop-base=")),
+  ).toEqual([`slop-base=${c}`]);
+});
+
 it("a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins", async () => {
   const git = (...args: string[]) => {
     const result = spawnSync(
diff --git a/.bkit/version b/.bkit/version
index d360bfe54..6bb5ce8a1 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "6ae9c5046d5e398b926ad53e72c884fdfd2cfb13760e334f8dcbb9b2aa9f9dfd",
     ".bkit/prompts.md": "6ea3629ff4f30fe5756b2c354f13f79d886677d457ded49f78eb1d3b02dbd0e3",
     ".bkit/trackers.md": "643ad077f84bdeaf46cfd07a3e526373970c8223838d1b5679aa1502b6fb8551",
-    ".bkit/workflows.md": "25ee9cb8731ab336e5960a8e6fabecf6fe70463e903afeabcfd4c5e555aca62b",
+    ".bkit/workflows.md": "69672c6c9fbff7a6cbe8e02653701cb4a9d804ee293804a9d5efe39fbd4cffe4",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index aded4bd1f..a9e0ce2cb 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1250,7 +1250,7 @@ Keep the existing test timeouts. Keep the Mac's lid open; the assertion does not
 
 Wrap each test-running `bkit:gate:*` script with the adopted machine lock (`.bkit/templates.md` § Machine lock). The wrapped script holds the `tests` lock for the whole gate, across repositories. An unwired repository takes no lock.
 
-- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s` as `LOCAL_STACK_LOCK_WAIT_S`, their run name as `LOCAL_STACK_LOCK_WHO` and a fresh temp file as `LOCAL_STACK_LOCK_STATUS_FILE`; they run the declared gate without executing the lock script itself. When inherited `SLOP_BASE_REF` is unset or empty, they default it to the active run's `parentSha` only when it is a full commit ID and an ancestor of HEAD; otherwise the scanner keeps its existing fallbacks. They log the injected base once.
+- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s` as `LOCAL_STACK_LOCK_WAIT_S`, their run name as `LOCAL_STACK_LOCK_WHO` and a fresh temp file as `LOCAL_STACK_LOCK_STATUS_FILE`; they run the declared gate without executing the lock script itself. When inherited `SLOP_BASE_REF` is unset or empty, they default it to the active run's `parentSha` only when it is a full commit ID and an ancestor of HEAD; otherwise the scanner keeps its existing fallbacks. They log the injected base once. The full gate requires the journal's latest folded run to be `IN_PROGRESS` and match the requested workflow. On `feat/{FID}`, changed-gate inference uses only that feature's active run; changed-file selection and non-feature attribution keep their existing behavior.
 - `bkit branches push` passes the same wait budget, its run name and its own status file to Git, and the pre-push hook inherits them. Git collapses a failing hook's exit status, so the file alone decides. A file that says the hook's gate gave up on the tests lock → exit 81 with `lockHolder`, nothing pushed, and the workflow ends the turn and re-runs the block. A file that says the lock was refused, or that the gate was stopped at the hold limit → exit 4. An empty file → a push failure.
 - A run that took the tests lock holds it at most `LOCAL_STACK_LOCK_HOLD_S` seconds (default 3600). At the limit the lock script stops the gate and every process started under it, frees the lock and exits 124. This is the only rule for a holder that keeps the lock too long.
 - The lock script's `run` writes the status file when it exits 75 (the wait gave up), 73 (the lock could not be taken) or 124 (the hold limit stopped the gate): `lock=<name>`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, and `holder=<who and checkout>`. It writes `held-too-long` only when its supervisor reports the stop; a gate's own exit 124 writes no file. A nested wrapper never writes it. The outcome comes from the exit code and this file, never from the lines the script prints.
diff --git a/dist/commands/workflow/step-base.js b/dist/commands/workflow/step-base.js
index 17f4f4c1b..1b5f2ffd2 100644
--- a/dist/commands/workflow/step-base.js
+++ b/dist/commands/workflow/step-base.js
@@ -10,7 +10,7 @@ import { readStatusRows } from "./status.js";
 /** The step a refused `steps finish` writes into the step being measured (`TAKEOVER_STEP` in tests.ts; not imported, since tests.ts imports this module's callers). */
 const TAKEOVER = "build-takeover";
 /** The FID a `feat/{FID}` branch names; undefined on any other branch. */
-function branchFid(cwd) {
+export function branchFid(cwd) {
     const branch = git(cwd, ["rev-parse", "--abbrev-ref", "HEAD"]);
     const m = branch === null ? null : /^feat\/(.+)$/.exec(branch);
     return m === null || m === undefined ? undefined : m[1];
diff --git a/dist/commands/workflow/tests-changed.js b/dist/commands/workflow/tests-changed.js
index 23fd4d30d..76e67bfeb 100644
--- a/dist/commands/workflow/tests-changed.js
+++ b/dist/commands/workflow/tests-changed.js
@@ -9,17 +9,23 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { BKIT_GATE_CHANGED_SCRIPT } from "../../install/manifest.js";
 import { HELPER_WHO_FLAG, helperGateWho } from "./tests-jump.js";
-import { CommandError, EXIT, git, runGit, wholeNumber } from "../lib.js";
+import { CommandError, EXIT, git, resolveActiveRun, runGit, wholeNumber, } from "../lib.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
 import { runGateUnderLock } from "./junit.js";
 import { readRecord } from "./ledgers.js";
-import { stepBase, stepRun } from "./step-base.js";
+import { branchFid, stepBase, stepRun } from "./step-base.js";
 import { activeRunStart } from "./counters.js";
+import { readRuns } from "./status.js";
 /** Default slop base from the active run, only while its start commit is an ancestor. */
 export function runStartSlopEnv(top, run) {
     if (process.env.SLOP_BASE_REF || run === undefined)
         return {};
+    if (!fs.existsSync(run.file))
+        return {};
+    const latest = readRuns(run.file).at(-1);
+    if (latest?.status !== "IN_PROGRESS" || latest.workflow !== run.workflow)
+        return {};
     const sha = activeRunStart(run.file, run.workflow)?.parentSha;
     if (typeof sha !== "string" || !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(sha))
         return {};
@@ -264,7 +270,9 @@ export const testsChangedVerb = {
         const log = path.join(dir, "out.log");
         let run;
         try {
-            const slopEnv = runStartSlopEnv(top, stepRun({ cwd: top }));
+            const fid = branchFid(top);
+            const slopRun = fid === undefined ? stepRun({ cwd: top }) : resolveActiveRun({ cwd: top, fid });
+            const slopEnv = runStartSlopEnv(top, slopRun);
             if (slopEnv.SLOP_BASE_REF)
                 ctx.log(`slop base: ${slopEnv.SLOP_BASE_REF} — the run's start commit`);
             run = runGateUnderLock(argv, top, log, {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 603d3c0d8..50133aba1 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -409,6 +409,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tasks -->|17| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tests_base -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_commands_ci_ci -->|16| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_roadmap -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
@@ -416,7 +417,6 @@ flowchart LR
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_ledgers_compact -->|16| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_checks_after_index -->|15| n_bkit_core_engine_checks_after_github
-  n_bkit_core_engine_commands_ci_ci -->|15| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_install_uninstall -->|15| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_land -->|15| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_fids -->|15| n_bkit_core_engine_commands_lib
diff --git a/docs/testing.md b/docs/testing.md
index c5ac8d55d..e43a796ea 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -691,7 +691,7 @@ Keep the existing test timeouts. Keep the Mac's lid open; the assertion does not
 
 Wrap each test-running `bkit:gate:*` script with the adopted machine lock (`.bkit/templates.md` § Machine lock). The wrapped script holds the `tests` lock for the whole gate, across repositories, up to the hold limit (`LOCAL_STACK_LOCK_HOLD_S`, default 3600 seconds), where the script stops the gate and exits 124. An unwired repository takes no lock.
 
-- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s` as `LOCAL_STACK_LOCK_WAIT_S`, their run name as `LOCAL_STACK_LOCK_WHO` and a fresh temp file as `LOCAL_STACK_LOCK_STATUS_FILE`; they run the declared gate without executing the lock script itself. When inherited `SLOP_BASE_REF` is unset or empty, they default it to the active run's `parentSha` only when it is a full commit ID and an ancestor of HEAD; otherwise the scanner keeps its existing fallbacks. They log the injected base once.
+- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s` as `LOCAL_STACK_LOCK_WAIT_S`, their run name as `LOCAL_STACK_LOCK_WHO` and a fresh temp file as `LOCAL_STACK_LOCK_STATUS_FILE`; they run the declared gate without executing the lock script itself. When inherited `SLOP_BASE_REF` is unset or empty, they default it to the active run's `parentSha` only when it is a full commit ID and an ancestor of HEAD; otherwise the scanner keeps its existing fallbacks. They log the injected base once. The full gate requires the journal's latest folded run to be `IN_PROGRESS` and match the requested workflow. On `feat/{FID}`, changed-gate inference uses only that feature's active run; changed-file selection and non-feature attribution keep their existing behavior.
 - `bkit branches push` passes the same wait budget, its run name and its own status file to Git, and the pre-push hook inherits them. Git collapses a failing hook's exit status, so the file alone decides. A file that says the hook's gate gave up on the tests lock → exit 81 with `lockHolder`, nothing pushed, and the workflow ends the turn and re-runs the block. A file that says the lock was refused or the hold limit stopped the gate → exit 4. An empty file → a push failure.
 - The lock script's `run` writes the status file when it exits 75 (the wait gave up), 73 (the lock could not be taken) or 124 (the hold limit stopped the gate): `lock=<name>`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, and `holder=<who and checkout>`. A nested wrapper never writes it. The outcome comes from the exit code and this file, never from the lines the script prints, so rewording a printed line changes no result.
 - Exit 75 with `lock=tests` and `outcome=gave-up` becomes exit 81 with `lockHolder` from `holder=`. Exit 73 with `lock=tests` and `outcome=refused`, or exit 124 with `lock=tests` and `outcome=held-too-long`, becomes exit 4: a `test-run` row with a null verdict, never `FAIL`. A lock wait writes no `test-run` status row. Any other result is a gate failure (exit 1): exit 75, 73 or 124 with no file, an empty file or a file for another lock. A raw gate caller sees exit 75 and the printed holder line. A consumer copy of the script that never writes the file therefore reads a give-up as a gate failure.
@@ -968,10 +968,10 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `shared/bkit-latest.test.ts` | Unit (boundary: temp dirs, fake `pnpm` on PATH) | Outdated-bkit check: `compareSemver` numeric order (5.10.0 > 5.9.0) and prerelease order; unpinned and `BKIT_NO_UPDATE_CHECK` skip the registry (`0` does not); one lookup per day, a failed lookup remembered for an hour, corrupt / future-dated cache rewritten, no git dir → no cache; `lookupLatestPublished` null on a pnpm failure, non-version output, or no pnpm. |
 | `commands/workflow/fids.test.ts` | Unit | `bkit fids check / parse`: per-tracker shapes, `any` for CI_DEV, linear / jira lowercased, tracker from the main checkout's `package.json`; marker beats branch, malformed or foreign marker falls through, neither → exit 3; `bkit fids check --issue`: an issue given → the FID must embed that same id (`123-foo` with `--issue=456` fails), empty → any lowercase slug; `parse --branch` takes the suffix verbatim and links an embedded issue only when `.bkit/issues.jsonl` has a feature row for it (else `issueId` null, `upgrade-react-19` accepted, a non-slug exits 3); `featureIssueIds`; `parse --prompt-file`: per-tracker issue forms in prompt order, `ref`, a named FID, a missing file exits 7; `slugWords` / `mintFid`; `bkit fids resolve`: prompt, branch, logged (working tree and `dev`, several → exit 4), minted, then the first free `-b`, `-c`, … suffix, an IN_PROGRESS run continued, exit 5 when every name is used, exit 1 on a bad format; `bkit fids plans`: single / none (numbered files beside the plan are not plans); `bkit fids design --description-file --prompt-file`: link, own design, audit paths, exit 7 for a missing file. `bkit fids find --issue`: one (0) / none (1) / several (4), never a longer issue number, Linear case-insensitive; auto's FID entry points go through `runs context`. |
 | `commands/workflow/tests-base.test.ts` | Unit | `bkit tests base` classification and conservative one-to-one multiset case matching: each failing gate case is `base-red` or `branch-red` against the base run's cases, the verdict is `all`, `some`, `none` or `unknown` with a reason, and diagnostic matching requires one distinct proven passing observation per original occurrence without reusing a pass or guessing missing identity fields. |
-| `commands/workflow/tests-changed.test.ts` | Unit (boundary: real temp git repos) | Run-start slop base propagation uses a real ancestor commit; inherited overrides win, empty overrides use the start, and no active run preserves the fallback. `snapshotTree` holds uncommitted and untracked files and leaves the index, worktree, refs, HEAD and stash unchanged; `changedBetween` splits changed and deleted files, null when the snapshot is gone; `deletedFiles`; `importersOf` lists the files that mention each deleted file, null when the search cannot read a blob; a gate whose status file says `held-too-long` (exit 124) exits 4 with no verdict; with no `--base`, a file the subagent committed after the last `step-done` commit is listed, the same file left uncommitted is listed, and a file only the previous step's own commit touched is left out; on a `feat/{FID}` branch with another feature's run also in progress, that FID's run is picked and the subagent's committed file is listed; on a branch that is not `feat/{FID}` with another feature's run also in progress, the run whose `status.jsonl` this branch changed is picked and the subagent's committed file is listed; on an in-place shared-branch run the base stays `HEAD`, so a file another agent committed after the last `step-done` commit is left out; bkit bookkeeping records (`docs/plans/**`, `docs/audits/**`, `docs/*.jsonl`, `docs/roadmap.md`, `.bkit/*.jsonl`, `*.bkit-lock`) are excluded from `changedFiles`, `changedBetween`, `deletedFiles` and `importersOf`. |
+| `commands/workflow/tests-changed.test.ts` | Unit (boundary: real temp git repos) | Run-start slop base propagation uses a real ancestor commit; inherited overrides win, empty overrides use the start, and no active run preserves the fallback. A feature with a closed or absent journal does not borrow a foreign run's slop base, while same-feature inference and changed-file selection remain covered. `snapshotTree` holds uncommitted and untracked files and leaves the index, worktree, refs, HEAD and stash unchanged; `changedBetween` splits changed and deleted files, null when the snapshot is gone; `deletedFiles`; `importersOf` lists the files that mention each deleted file, null when the search cannot read a blob; a gate whose status file says `held-too-long` (exit 124) exits 4 with no verdict; with no `--base`, a file the subagent committed after the last `step-done` commit is listed, the same file left uncommitted is listed, and a file only the previous step's own commit touched is left out; on a `feat/{FID}` branch with another feature's run also in progress, that FID's run is picked and the subagent's committed file is listed; on a branch that is not `feat/{FID}` with another feature's run also in progress, the run whose `status.jsonl` this branch changed is picked and the subagent's committed file is listed; on an in-place shared-branch run the base stays `HEAD`, so a file another agent committed after the last `step-done` commit is left out; bkit bookkeeping records (`docs/plans/**`, `docs/audits/**`, `docs/*.jsonl`, `docs/roadmap.md`, `.bkit/*.jsonl`, `*.bkit-lock`) are excluded from `changedFiles`, `changedBetween`, `deletedFiles` and `importersOf`. |
 | `commands/workflow/junit.test.ts` | Unit | `reportFailures` and `inventoryJunitReports`: failing cases in recursive enumeration order, `[]` for a clean report, null with no report, and complete sealed report inventory. |
 | `commands/workflow/tests-base.integration.test.ts` | Integration (real git, real subprocess) | `bkit tests base` and `--diagnose`: local run at the base commit in a worktree, CI evidence at the base sha, pinned recursive nested-report order and numeric values, run mode and install setting; immutable `localEvidence` capture at completion, a complete capture read as recorded with no hash or resolved-path re-check and a capture file shorter than its manifest read as unknown, overlapping executed gates and raw-75 queue-only contenders sharing requested output paths, unambiguous report-replacement isolation, two distinct classes in one file run once, incomplete/legacy/tampered `failedTestsTruncated` unknown handling with preserved formal denominators, over-100-failure captures, same-journal same-log ambiguity and resume/retry boundary separation, producer-backed lock-wait and refusal preservation with runner-entry proof, and exact output provenance for passing-only XML, custom log suffixes, repeated `--out` receipts, `--artifact` tamper under `docs/plans/`, pre-existing source collisions, unsafe files and mid-run mutations. |
-| `commands/workflow/tests.test.ts` | Unit (boundary: real subprocess) | Run-start slop bases stay fixed when local dev advances or merges; debug runs, empty overrides, missing or invalid parents, non-ancestors, no file and mutable refs retain their specified behavior. `bkit tests run`: deepest declared gate wins, an empty script is not declared; PASS / FAIL with the log always saved; no gate declared → exit 3; runner could not run → exit 4 (never FAIL); runs at the checkout top; `--tail`; `--changed-since=<sha>` runs `bkit:gate:changed` on the files changed since that commit (the resolved gate whole when it is undeclared; no changed file → PASS row, nothing run; a sha naming no commit → exit 2; a lock wait read from the status file → exit 81, no row; exit 75 with no status file → a gate failure; a deleted file runs the gate on the files that mention it, a failed search runs it whole; `--changed-since=feature-base`; `--since-pass-of` measures from the newest passing run's `tested` snapshot, falling back to `--changed-since`). A `--file` row records its `tested` snapshot and optional `localEvidence` reference (preserving the formal verdict and count when capture is unavailable and leaving the formal `FAIL` row unchanged after a passing diagnostic); a FAIL row records `failedTests` (at most 100, `failedTestsTruncated` when cut); a CI evidence row lists each failed job as `job:{name}`. A passing run of the exact required push gate records a push-gate receipt for HEAD (uncommitted changes inside the min-push paths are tolerated, any other uncommitted change records none), a failing run leaves the `.failed` marker, a lock wait or a gate other than the required push gate records none. `bkit tests plan-check`: the group and task blocks, `DONE WHEN` / `TEST FIRST`, `DEPENDS ON` order, a `Reuse Inventory` `NEW` row per `CREATE` file, a `Supersession Inventory` row per `DELETE`, the matrix header exactly `Test description \| Type \| Target file \| Task` and a row per test-bearing task (a header with a missing, extra or reordered column or no closing pipe, a row without exactly 4 cells or with anything but task numbers in its `Task` cell, an unmapped row, two tasks, an undefined task and a test-bearing task with no row each refused), the caps from `bkit.workflows.tasks`, `packing` of adjacent unticked authored groups whose combined tasks and `TEST FIRST` tests fit within those caps including 0-test tail groups while ignoring groups with a ticked task or an engine-appended title, `--no-packing` skipping `packing` while keeping cap, format, matrix and supersession checks, symbol existence skipped on a ticked task, the change-issue form example accepted. `bkit tests red` / `green`: the named test decides, never the exit code alone; one red row per group run with a state and blob per planned test, a test an earlier row proved red skipped while its file is unchanged; green merges the group's rows per test, prints `verdict` and a `fixable` per gap, an empty `gaps` on a clean plan, and folds a multi-line failure message onto its gap line so a `## ` line never ends the `## Gaps` section. Takeovers: `plan-check` lists `takeovers` (a later task naming an earlier task's test, a suite-path name matched on its last segment); the red records `from` and `taken-over`; green lists `takenOver` with its diff, never a gap or `unproven`. `plan-check --ledger-rows`: a key on the `**Ledger rows:**` line with no row on disk is refused and named, a missing or unfilled line is refused, a plan whose keys all have a decision or deferral row passes, and the line stays unchecked without the flag. |
+| `commands/workflow/tests.test.ts` | Unit (boundary: real subprocess) | Run-start slop bases stay fixed when local dev advances or merges; debug runs, empty overrides, missing or invalid parents, non-ancestors, no file and mutable refs retain their specified behavior. Closed and superseded runs supply no slop base; a newer active debug run supplies its own start only to a matching debug call. `bkit tests run`: deepest declared gate wins, an empty script is not declared; PASS / FAIL with the log always saved; no gate declared → exit 3; runner could not run → exit 4 (never FAIL); runs at the checkout top; `--tail`; `--changed-since=<sha>` runs `bkit:gate:changed` on the files changed since that commit (the resolved gate whole when it is undeclared; no changed file → PASS row, nothing run; a sha naming no commit → exit 2; a lock wait read from the status file → exit 81, no row; exit 75 with no status file → a gate failure; a deleted file runs the gate on the files that mention it, a failed search runs it whole; `--changed-since=feature-base`; `--since-pass-of` measures from the newest passing run's `tested` snapshot, falling back to `--changed-since`). A `--file` row records its `tested` snapshot and optional `localEvidence` reference (preserving the formal verdict and count when capture is unavailable and leaving the formal `FAIL` row unchanged after a passing diagnostic); a FAIL row records `failedTests` (at most 100, `failedTestsTruncated` when cut); a CI evidence row lists each failed job as `job:{name}`. A passing run of the exact required push gate records a push-gate receipt for HEAD (uncommitted changes inside the min-push paths are tolerated, any other uncommitted change records none), a failing run leaves the `.failed` marker, a lock wait or a gate other than the required push gate records none. `bkit tests plan-check`: the group and task blocks, `DONE WHEN` / `TEST FIRST`, `DEPENDS ON` order, a `Reuse Inventory` `NEW` row per `CREATE` file, a `Supersession Inventory` row per `DELETE`, the matrix header exactly `Test description \| Type \| Target file \| Task` and a row per test-bearing task (a header with a missing, extra or reordered column or no closing pipe, a row without exactly 4 cells or with anything but task numbers in its `Task` cell, an unmapped row, two tasks, an undefined task and a test-bearing task with no row each refused), the caps from `bkit.workflows.tasks`, `packing` of adjacent unticked authored groups whose combined tasks and `TEST FIRST` tests fit within those caps including 0-test tail groups while ignoring groups with a ticked task or an engine-appended title, `--no-packing` skipping `packing` while keeping cap, format, matrix and supersession checks, symbol existence skipped on a ticked task, the change-issue form example accepted. `bkit tests red` / `green`: the named test decides, never the exit code alone; one red row per group run with a state and blob per planned test, a test an earlier row proved red skipped while its file is unchanged; green merges the group's rows per test, prints `verdict` and a `fixable` per gap, an empty `gaps` on a clean plan, and folds a multi-line failure message onto its gap line so a `## ` line never ends the `## Gaps` section. Takeovers: `plan-check` lists `takeovers` (a later task naming an earlier task's test, a suite-path name matched on its last segment); the red records `from` and `taken-over`; green lists `takenOver` with its diff, never a gap or `unproven`. `plan-check --ledger-rows`: a key on the `**Ledger rows:**` line with no row on disk is refused and named, a missing or unfilled line is refused, a plan whose keys all have a decision or deferral row passes, and the line stays unchecked without the flag. |
 | `commands/workflow/tasks.test.ts` | Unit (boundary: real temp git repo for `currency`) | `bkit tasks tick / open / currency`: `tick` marks only the named group tasks, refuses another group's task, a plan with no task blocks, a non-number and a missing file, narrows the group by `--tasks`, reads `--green` gaps only from the report's `## Gaps` section (a task listed only under `## Updated tests` or `## Already landed` is ticked; an empty section ticks every named task; a report with no `## Gaps` heading, or fewer gap lines than its `Gaps: N` header, exits 2 and ticks nothing), treats `--tasks=none` (the verify header's empty form) as nothing to tick, `--decision` ticks only the task each item with an `Accept` or assumed `Accept` row names at the start of its title (`Task {N}`, any case; a title that only mentions a task and a `Fix now` item's task stay open), still refuses an unknown or other-group `--tasks` number, refuses a file with no or another `From`, a `Gate: FAIL` header, or a verify `Group` that is missing or not `--group`, and ticks a `From: holistic` file's accepted tasks in their own groups without `--group` (twice ticks nothing new), leaves every other plan line byte-identical, idempotent on a ticked task; `open` lists each task holding neither a `DONE` nor a `BLOCKED` line and sets `handover` only when one is open; `currency` matches a task on a moved symbol, emits no hunk outside the matched set, judges `{base}...{against}`, exits 0 with no match, refuses a plan with no task blocks; `addTakeoverTasks` output passing `checkPlanText` under default caps after an open tail group or an earlier red-recorded takeover group. |
 | `commands/workflow/decisions.test.ts` | Unit (boundary: real temp git repo) | `bkit decisions check / counts / apply / answers / skip / pending` (`check` refuses an orchestrator file without lettered options, a Recommended or a Default line, exit 6, and a `Decision`, `Fix task`, `Rejected` or `Deferred` line, a file no `decision-counts` row names, one numbered from `Q2` whose row holds no loop question, and one whose row's loop question was built for a different question count, while a `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause numbered from `Q1` passes with a bare row; `counts` appends a `decision-counts` row to the `status.jsonl` beside the file; `apply` appends `decision-answer` rows and never edits the decision file, and on a file `check` refuses writes no row and exits 6: each form (`--by=headless`; `--by=owner` with `--answer`, `--fix-task` alone, `--confirm` or `--reject`; `--by=rerun`) on a file no counts row names; headless on a loop question built for a different question count, and each owner form and rerun on a counted file whose loop question no longer fits its item count (the owner forms with an item against a `Stop` loop, rerun with no item against a `Decide` loop); owner `--answer` on a file that gained a `Decision:` line after the check, and rerun on one that gained a `Source changed:` header line, which leaves a later `decision-counts` row with no answer, while a checked counted file takes the owner's answers and reads `DECIDED`, and stays checked and `DECIDED` after an `Owner ({date}):` block of `> `-quoted lines is appended, even lines that quote `Decision:` or a `**Qn — …:**` item; an answer row written before the file's first `decision-counts` row answers nothing; `answers` prints the row appended last for each question, its `by` and flags and writes nothing): `skip` exits 0 with `route: continue` only for a `From: verify` / `holistic` pause whose items are all `Accept` / `Accept (assumed)`, whose loop question is `Decide`, with no `Gate: FAIL` header and `Source changed: false`; exit 1 names the first failing fact (`From`, an item not `Accept`, the loop question, `Gate: FAIL`, a missing `Source changed`), exit 2 for a missing file; `pending` refuses a `--fid` that is not a lowercase slug (exit 2); a holistic limit pause given `--attempt` above `--max` prints the rounds run (`attempt 2 of 2`), never above max. |
 | `commands/workflow/open-decision.test.ts` | Unit | The decision-file readers: `decisionHeader` reads the header block only, `parseDecisionItems` each item's number, title and answer, `optionAnswer` a letter reply; one reader folds a decision file's `decision-counts` and `decision-answer` rows (the row appended last for a question wins, computed `Status`; a file with no readable question reads `OPEN` with `questions` 0); `openDecision` skips a file `unwrittenPause` reads as never written (`questions` 0, no `decision-counts` row names it, and its `Question` is not `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN`) (an old file with questions stays), so a lower open pause is found as if the file were absent; `gateRerun` true only for an open red-gate pause whose one undecided question is the loop question; `skipProblem` null when all five conditions hold, else the first failing fact |
