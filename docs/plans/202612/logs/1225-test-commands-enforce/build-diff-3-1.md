diff --git a/.bkit/core/engine/commands/workflow/junit.test.ts b/.bkit/core/engine/commands/workflow/junit.test.ts
index d323ca710..2354bcdc6 100644
--- a/.bkit/core/engine/commands/workflow/junit.test.ts
+++ b/.bkit/core/engine/commands/workflow/junit.test.ts
@@ -12,7 +12,9 @@ import {
   logEnv,
   parseJunit,
   reportFailures,
+  resolveLoadBudgetS,
   runGateUnderLock,
+  runTestFile,
   underTestsLock,
   waitForRoom,
 } from "./junit";
@@ -636,4 +638,97 @@ describe("waitForRoom", () => {
 
     expect(reads).toBe(0);
   });
+
+  const finiteStep = (ms: number, add: (delta: number) => void): void => {
+    if (Number.isFinite(ms) && ms > 0) add(ms);
+  };
+
+  const highForPolls = (count: number, high: number, low: number) => {
+    let seen = 0;
+    return () => (seen++ < count ? high : low);
+  };
+
+  it("resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings", () => {
+    const overflowing = "9".repeat(306);
+    expect(resolveLoadBudgetS({}, Number.NaN)).toBe(60);
+    expect(resolveLoadBudgetS({}, Number.POSITIVE_INFINITY)).toBe(60);
+    expect(resolveLoadBudgetS({}, Number.NEGATIVE_INFINITY)).toBe(60);
+    expect(resolveLoadBudgetS({ BKIT_LOCK_WAIT_S: overflowing })).toBe(60);
+    expect(resolveLoadBudgetS({ LOCAL_STACK_LOCK_WAIT_S: overflowing })).toBe(60);
+    expect(
+      resolveLoadBudgetS({ LOCAL_STACK_LOCK_WAIT_S: overflowing, BKIT_LOCK_WAIT_S: "15" }),
+    ).toBe(15);
+    expect(resolveLoadBudgetS({ BKIT_LOCK_WAIT_S: "25" }, Number.NaN)).toBe(25);
+  });
+
+  it("waitForRoom never passes NaN or Infinity to sleep on a non-finite budget", () => {
+    const dir = pkgDir(perCoreForLimit10());
+
+    const nanSleeps: number[] = [];
+    let nanClock = 0;
+    const nanRes = waitForRoom({
+      cwd: dir,
+      budgetS: Number.NaN,
+      env: { BKIT_RUNTIME: "LOCAL" },
+      readLoad: highForPolls(2, 12.5, 5.0),
+      now: () => nanClock,
+      sleep: (ms: number) => {
+        nanSleeps.push(ms);
+        finiteStep(ms, (delta) => {
+          nanClock += delta;
+        });
+      },
+    });
+    expect(nanRes.ok).toBe(true);
+    expect(nanSleeps).toEqual([5_000, 5_000]);
+    expect(nanSleeps.every(Number.isFinite)).toBe(true);
+
+    const infSleeps: number[] = [];
+    let infClock = 0;
+    const infRes = waitForRoom({
+      cwd: dir,
+      budgetS: Number.POSITIVE_INFINITY,
+      env: { BKIT_RUNTIME: "LOCAL" },
+      readLoad: loadUntil(120_000, 12.5, 5.0, () => infClock),
+      now: () => infClock,
+      sleep: (ms: number) => {
+        infSleeps.push(ms);
+        finiteStep(ms, (delta) => {
+          infClock += delta;
+        });
+      },
+    });
+    expect(infRes.ok).toBe(false);
+    expect(infRes.waitedS).toBe(60);
+    expect(infSleeps.every(Number.isFinite)).toBe(true);
+  });
+});
+
+describe("runTestFile", () => {
+  it("runTestFile honours an explicit budgetS and returns waitedS", () => {
+    const dir = tmp();
+    fs.writeFileSync(
+      path.join(dir, "package.json"),
+      JSON.stringify({ name: "fixture", bkit: { workflows: { maxLoadPerCore: 0.000001 } } }),
+    );
+    const log = path.join(dir, "logs", "file.log");
+    const base: NodeJS.ProcessEnv = {
+      ...process.env,
+      BKIT_RUNTIME: "LOCAL",
+      BKIT_LOCK_WAIT_S: "1",
+    };
+    delete base.CI;
+    delete base[BKIT_LOAD_CHECKED];
+    delete base.LOCAL_STACK_LOCK_WAIT_S;
+
+    const ran = runTestFile(dir, "tests/a.test.ts", log, { base, budgetS: 0 });
+    expect(ran.exitCode).toBe(75);
+    expect(ran.waitedS).toBe(0);
+    expect(ran.lockStatus).toMatchObject({
+      lock: "tests",
+      outcome: "load-high",
+      holder: expect.stringContaining("waited 0 s"),
+    });
+    expect(fs.readFileSync(log, "utf-8")).toContain("waited 0 s");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/junit.ts b/.bkit/core/engine/commands/workflow/junit.ts
index 7968c9271..20da94259 100644
--- a/.bkit/core/engine/commands/workflow/junit.ts
+++ b/.bkit/core/engine/commands/workflow/junit.ts
@@ -59,15 +59,23 @@ function loadLimit(cwd: string, env: NodeJS.ProcessEnv): LoadLimit | null {
   return { limit: maxLoadPerCore * cores, cores, maxLoadPerCore };
 }
 
+function validWaitSeconds(value: number | undefined): number | null {
+  if (value === undefined || !Number.isFinite(value)) return null;
+  const clamped = Math.max(0, value);
+  const ms = clamped * 1_000;
+  if (!Number.isFinite(ms) || ms > Number.MAX_SAFE_INTEGER) return null;
+  return clamped;
+}
+
 function parseWaitSeconds(raw: string | undefined): number | null {
   if (raw === undefined || !/^[0-9]+$/.test(raw)) return null;
-  return Number(raw);
+  return validWaitSeconds(Number(raw));
 }
 
 /** Resolve the wait budget in seconds: explicit budget, else LOCAL_STACK_LOCK_WAIT_S, else BKIT_LOCK_WAIT_S, else 60. */
 export function resolveLoadBudgetS(env: NodeJS.ProcessEnv, budgetS?: number): number {
-  if (budgetS !== undefined) return Math.max(0, budgetS);
   return (
+    validWaitSeconds(budgetS) ??
     parseWaitSeconds(env.LOCAL_STACK_LOCK_WAIT_S) ??
     parseWaitSeconds(env.BKIT_LOCK_WAIT_S) ??
     DEFAULT_LOAD_WAIT_S
@@ -615,19 +623,31 @@ export function runTestFile(
   top: string,
   test: string,
   log: string,
-  opts: { base?: NodeJS.ProcessEnv; note?: (line: string) => void } = {},
+  opts: {
+    base?: NodeJS.ProcessEnv;
+    budgetS?: number;
+    configRoot?: string;
+    note?: (line: string) => void;
+  } = {},
 ): {
   command: string[];
   exitCode: number;
   cases: JunitCase[] | null;
   lockStatus: LockStatus | null;
+  waitedS: number;
 } {
   const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-report-"));
   const report = path.join(dir, "junit.xml");
   const statusFile = path.join(dir, "lock-status");
   const command = [...scriptCommand(BKIT_TEST_FILE_SCRIPT), test];
   const effective = { ...(opts.base ?? process.env) };
-  const room = waitForRoom({ cwd: top, env: effective, note: opts.note });
+  const budgetS = resolveLoadBudgetS(effective, opts.budgetS);
+  const room = waitForRoom({
+    cwd: opts.configRoot ?? top,
+    env: effective,
+    budgetS,
+    note: opts.note,
+  });
   let exitCode: number;
   if (!room.ok) {
     const line = `${room.message} — not started\n`;
@@ -645,8 +665,7 @@ export function runTestFile(
       [LOCK_STATUS_FILE_ENV]: statusFile,
       [BKIT_LOAD_CHECKED]: "1",
     };
-    if (room.waitedS > 0) {
-      const budgetS = resolveLoadBudgetS(effective);
+    if (opts.budgetS !== undefined || room.waitedS > 0) {
       nextEnv.LOCAL_STACK_LOCK_WAIT_S = String(Math.max(0, budgetS - room.waitedS));
     }
     exitCode = runToLog(command, top, log, nextEnv, opts.base);
@@ -654,5 +673,5 @@ export function runTestFile(
   const lockStatus = readLockStatus(statusFile);
   const cases = fs.existsSync(report) ? parseJunit(fs.readFileSync(report, "utf-8")) : null;
   fs.rmSync(dir, { recursive: true, force: true });
-  return { command, exitCode, cases, lockStatus };
+  return { command, exitCode, cases, lockStatus, waitedS: room.waitedS };
 }
diff --git a/.bkit/core/engine/commands/workflow/tests-base.test.ts b/.bkit/core/engine/commands/workflow/tests-base.test.ts
index 1112564bd..b9f6b48b0 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.test.ts
@@ -898,4 +898,203 @@ describe("tests base — load limit", () => {
       reason: expect.stringMatching(/^not run: .*1-minute load/),
     });
   });
+
+  async function customLoadFixture(opts: {
+    files: string[];
+    maxLoadPerCore: number;
+    waitS: string;
+    testFileScript?: string[];
+  }) {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-load-")));
+    tempDirs.push(root);
+    const cwd = path.join(root, "repo");
+    const bin = path.join(root, "bin");
+    const markerFile = path.join(root, "test-file-ran");
+    fs.mkdirSync(path.join(cwd, "tests"), { recursive: true });
+    fs.mkdirSync(bin, { recursive: true });
+    for (const file of opts.files) {
+      fs.writeFileSync(path.join(cwd, file), "// test\n");
+    }
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({
+        scripts: { "bkit:gate:static-unit": "true", "bkit:test:file": "true" },
+        bkit: { workflows: { maxLoadPerCore: opts.maxLoadPerCore } },
+      }),
+    );
+    const failingXml = `<testsuite>${opts.files
+      .map(
+        (file, idx) =>
+          `<testcase file="${file}" classname="S${idx}" name="c${idx}"><failure message="f"/></testcase>`,
+      )
+      .join("")}</testsuite>`;
+    const testFileLines = opts.testFileScript ?? [
+      '  fs.writeFileSync(process.env.UNIT_FILE_MARKER, "ran\\n");',
+      '  fs.writeFileSync(process.env.BKIT_TEST_REPORT, \'<testsuite><testcase file="tests/a.test.ts" classname="S0" name="c0"/></testsuite>\');',
+      "  process.exit(0);",
+    ];
+    fs.writeFileSync(
+      path.join(bin, PACKAGE_RUNNER),
+      [
+        "#!/usr/bin/env node",
+        'const fs = require("node:fs"), path = require("node:path");',
+        'if (process.argv[2] === "install") process.exit(0);',
+        'if (process.argv[2] === "bkit:gate:static-unit") {',
+        `  fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "r.xml"), ${JSON.stringify(failingXml)});`,
+        "  process.exit(1);",
+        "}",
+        'if (process.argv[2] === "bkit:test:file") {',
+        ...testFileLines,
+        "}",
+        "process.exit(1);",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+
+    const gitArgs = ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false"];
+    expect(spawnSync("git", [...gitArgs, "init", "-q", "-b", "feat"], { cwd }).status).toBe(0);
+    expect(spawnSync("git", [...gitArgs, "add", "-A"], { cwd }).status).toBe(0);
+    expect(spawnSync("git", [...gitArgs, "commit", "-q", "-m", "base"], { cwd }).status).toBe(0);
+    const head = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" }).stdout.trim();
+    expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", head], { cwd }).status).toBe(
+      0,
+    );
+
+    const status = path.join(root, "status.jsonl");
+    const log = path.join(root, "gate.log");
+    fs.writeFileSync(
+      status,
+      `${[
+        JSON.stringify({
+          type: "runtime-resolved",
+          workflow: "build",
+          at: "2026-11-09T00:00:00Z",
+          runtime: "LOCAL",
+          runtimeWorktrees: true,
+          baseSha: head,
+        }),
+        JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" }),
+      ].join("\n")}\n`,
+    );
+
+    vi.stubEnv("PATH", [bin, process.env.PATH].filter(Boolean).join(path.delimiter));
+    vi.stubEnv("UNIT_FILE_MARKER", markerFile);
+    vi.stubEnv("BKIT_LOAD_CHECKED", "1");
+
+    const invoke = async (argv: string[]) => {
+      const stderr: string[] = [];
+      const stdout: string[] = [];
+      const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
+        classicVerbs: new Set(),
+        cwd,
+        io: { stdout: (t) => stdout.push(t), stderr: (t) => stderr.push(t) },
+      });
+      return {
+        code,
+        json: stdout.length > 0 ? (JSON.parse(stdout.join("")) as Record<string, unknown>) : null,
+        err: stderr.join(""),
+      };
+    };
+
+    const gate = await invoke([
+      "run",
+      "--gate=bkit:gate:static-unit",
+      "--workflow=build",
+      "--step=build-group-gate-1",
+      `--file=${status}`,
+      `--log=${log}`,
+    ]);
+    expect(gate.code).toBe(1);
+
+    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
+    vi.stubEnv("CI", undefined);
+    vi.stubEnv("LOCAL_STACK_LOCK_WAIT_S", undefined);
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+    vi.stubEnv("BKIT_LOCK_WAIT_S", opts.waitS);
+
+    return { cwd, invoke, status, log, markerFile };
+  }
+
+  it("tests base --diagnose shares one wait budget across multiple failing test files", async () => {
+    const { invoke, status, log, markerFile } = await customLoadFixture({
+      files: ["tests/a.test.ts", "tests/b.test.ts"],
+      maxLoadPerCore: 0.000001,
+      waitS: "1",
+    });
+    const res = await invoke([
+      "base",
+      `--log=${log}`,
+      `--file=${status}`,
+      "--workflow=build",
+      "--diagnose",
+    ]);
+    expect(res.code).toBe(0);
+    expect(fs.existsSync(markerFile)).toBe(false);
+    const diagnostic = res.json?.diagnostic as {
+      files: Array<{
+        file: string;
+        verdict: string | null;
+        exitCode: number;
+        log: string;
+        lockOutcome?: string;
+      }>;
+    };
+    expect(diagnostic.files).toHaveLength(2);
+    expect(diagnostic.files[0]).toMatchObject({
+      file: "tests/a.test.ts",
+      verdict: null,
+      exitCode: 75,
+      lockOutcome: "load-high",
+    });
+    expect(diagnostic.files[1]).toMatchObject({
+      file: "tests/b.test.ts",
+      verdict: null,
+      exitCode: 75,
+      lockOutcome: "load-high",
+    });
+    expect(fs.readFileSync(diagnostic.files[0]!.log, "utf-8")).toContain("waited 1 s");
+    expect(fs.readFileSync(diagnostic.files[1]!.log, "utf-8")).toContain("waited 0 s");
+  });
+
+  it("tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit", async () => {
+    const { cwd, invoke, status, log, markerFile } = await customLoadFixture({
+      files: ["tests/a.test.ts"],
+      maxLoadPerCore: 0.000001,
+      waitS: "0",
+    });
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({
+        scripts: { "bkit:gate:static-unit": "true", "bkit:test:file": "true" },
+        bkit: { workflows: { maxLoadPerCore: 0 } },
+      }),
+    );
+    const res = await invoke(["base", `--log=${log}`, `--file=${status}`, "--workflow=build"]);
+    expect(res.code).toBe(0);
+    expect(fs.existsSync(markerFile)).toBe(true);
+    expect(res.json).toMatchObject({
+      verdict: "none",
+      reason: null,
+    });
+  });
+
+  it("tests base redacts a tests-lock gave-up holder path from the base-commit reason", async () => {
+    const { invoke, status, log } = await customLoadFixture({
+      files: ["tests/a.test.ts"],
+      maxLoadPerCore: 0,
+      waitS: "0",
+      testFileScript: [
+        '  fs.writeFileSync(process.env.LOCAL_STACK_LOCK_STATUS_FILE, "lock=tests\\noutcome=gave-up\\nholder=alice — /Users/alice/work/other-repo (pid 4242, since 10:00:00)\\n");',
+        "  process.exit(75);",
+      ],
+    });
+    const res = await invoke(["base", `--log=${log}`, `--file=${status}`, "--workflow=build"]);
+    expect(res.code).toBe(0);
+    expect(res.json).toMatchObject({
+      verdict: "unknown",
+      reason: "not run: tests lock held",
+    });
+    expect(String(res.json?.reason)).not.toContain("/Users/");
+    expect(String(res.json?.reason)).not.toContain("other-repo");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index ca77ebfcf..6e78d4e75 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -41,6 +41,7 @@ import {
   publishTargetProblem,
   readFailureReports,
   reportFailures,
+  resolveLoadBudgetS,
   resolvePreservingLeaf,
   runTestFile,
   type CapturedReportEntry,
@@ -706,6 +707,7 @@ function diagnoseFailures(
     path.join(diagParent, outbox !== null ? "diag-" : `${path.basename(gateLog)}.diagnostic-`),
   );
 
+  let remainingWaitS = resolveLoadBudgetS(process.env);
   for (const [index, file] of files.entries()) {
     const sameCase = (original: JunitCase, candidate: JunitCase) =>
       candidate.name === original.name &&
@@ -713,7 +715,8 @@ function diagnoseFailures(
       (original.file === null || safeRelative(original.file) === file) &&
       (candidate.file === null ? original.file === null : safeRelative(candidate.file) === file);
     const output = path.join(dir, `${index}.log`);
-    const ran = runTestFile(top, file, output, { note: warn });
+    const ran = runTestFile(top, file, output, { budgetS: remainingWaitS, note: warn });
+    remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
     const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
     const cases = ran.cases;
     const claimed = new Set<JunitCase>();
@@ -998,14 +1001,23 @@ export const testsBaseVerb: VerbSpec = {
         return { ...result, reason: `${BKIT_TEST_FILE_SCRIPT} not declared at the base commit` };
       const status = install(tmp, ctx.log, { preferOffline: true });
       if (status !== 0) return { ...result, reason: `base install failed (exit ${status})` };
+      let remainingWaitS = resolveLoadBudgetS(process.env);
       for (const [n, f] of files.entries()) {
         if (!fs.existsSync(path.join(tmp, f))) continue;
         const targetLog = path.join(logDir, `${n}.log`);
         refuseUnsafeTarget(top, logDir, "dir", logDir);
         refuseUnsafeTarget(top, targetLog, "file", targetLog);
-        const ran = runTestFile(tmp, f, targetLog, { note: ctx.log });
+        const ran = runTestFile(tmp, f, targetLog, {
+          budgetS: remainingWaitS,
+          configRoot: top,
+          note: ctx.log,
+        });
+        remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
         if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
-          const holder = ran.lockStatus?.holder ?? "tests lock held";
+          const holder =
+            ran.lockStatus?.outcome === "load-high" && ran.lockStatus.holder
+              ? ran.lockStatus.holder
+              : "tests lock held";
           return { ...result, reason: `not run: ${holder}` };
         }
         result.files.set(f, ran.cases);
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 48c15ba4f..6cf928dc2 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -3883,6 +3883,8 @@ export const testsCommand: CommandSpec = {
         const couldNotRun = (script: string, exitCode: number) =>
           `${gateScope(script)} could not run (exit ${exitCode}: ${exitCode === 126 ? "not executable" : "command not found"}) — no test executed`;
         const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tests-red-"));
+        const initialWaitS = resolveLoadBudgetS(process.env);
+        let remainingWaitS = initialWaitS;
         try {
           for (const file of [...new Set(tests.map((t) => t.test))]) {
             const mine = tests.filter((t) => t.test === file);
@@ -3903,15 +3905,20 @@ export const testsCommand: CommandSpec = {
             if (!enforced) continue;
             const runLog = path.join(dir, "run.log");
             if (lint) {
-              const room = waitForRoom({ cwd: top, env: process.env, note: ctx.log });
+              const room = waitForRoom({
+                cwd: top,
+                env: process.env,
+                budgetS: remainingWaitS,
+                note: ctx.log,
+              });
+              remainingWaitS = Math.max(0, remainingWaitS - room.waitedS);
               if (!room.ok) {
                 ctx.log(`${room.message} — not started`);
                 return EXIT.AGENT_WAIT;
               }
               const lintEnv: Record<string, string> = { [BKIT_LOAD_CHECKED]: "1" };
-              if (room.waitedS > 0) {
-                const budgetS = resolveLoadBudgetS(process.env);
-                lintEnv.LOCAL_STACK_LOCK_WAIT_S = String(Math.max(0, budgetS - room.waitedS));
+              if (remainingWaitS !== initialWaitS) {
+                lintEnv.LOCAL_STACK_LOCK_WAIT_S = String(remainingWaitS);
               }
               const linted = runToLog(
                 [...scriptCommand(BKIT_LINT_FILE_SCRIPT), file],
@@ -3938,7 +3945,8 @@ export const testsCommand: CommandSpec = {
                 continue;
               }
             }
-            const ran = runTestFile(top, file, runLog, { note: ctx.log });
+            const ran = runTestFile(top, file, runLog, { budgetS: remainingWaitS, note: ctx.log });
+            remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
             const { exitCode, cases } = ran;
             outputs.push({
               title: `Runner output — \`${file}\``,
@@ -4170,6 +4178,7 @@ export const testsCommand: CommandSpec = {
         const rows: AuditRow[] = [];
         const outputs: Array<{ test: string; tail: string }> = [];
         const greens = new Map<string, { cases: JunitCase[] | null; tail: string }>();
+        let remainingWaitS = resolveLoadBudgetS(process.env);
         /** One run per test file; "could-not-run" or "lock-wait" when the script did not run. */
         const greenRun = (
           test: string,
@@ -4178,7 +4187,8 @@ export const testsCommand: CommandSpec = {
           if (cached !== undefined) return cached;
           const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-green-"));
           const runLog = path.join(dir, "output.log");
-          const ran = runTestFile(top, test, runLog, { note: ctx.log });
+          const ran = runTestFile(top, test, runLog, { budgetS: remainingWaitS, note: ctx.log });
+          remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
           const tail = tailLines(runLog, DEFAULT_TAIL).join("\n");
           fs.rmSync(dir, { recursive: true, force: true });
           if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
diff --git a/dist/commands/workflow/junit.js b/dist/commands/workflow/junit.js
index 475532e6c..cfe78be11 100644
--- a/dist/commands/workflow/junit.js
+++ b/dist/commands/workflow/junit.js
@@ -39,16 +39,24 @@ function loadLimit(cwd, env) {
     const cores = os.availableParallelism();
     return { limit: maxLoadPerCore * cores, cores, maxLoadPerCore };
 }
+function validWaitSeconds(value) {
+    if (value === undefined || !Number.isFinite(value))
+        return null;
+    const clamped = Math.max(0, value);
+    const ms = clamped * 1_000;
+    if (!Number.isFinite(ms) || ms > Number.MAX_SAFE_INTEGER)
+        return null;
+    return clamped;
+}
 function parseWaitSeconds(raw) {
     if (raw === undefined || !/^[0-9]+$/.test(raw))
         return null;
-    return Number(raw);
+    return validWaitSeconds(Number(raw));
 }
 /** Resolve the wait budget in seconds: explicit budget, else LOCAL_STACK_LOCK_WAIT_S, else BKIT_LOCK_WAIT_S, else 60. */
 export function resolveLoadBudgetS(env, budgetS) {
-    if (budgetS !== undefined)
-        return Math.max(0, budgetS);
-    return (parseWaitSeconds(env.LOCAL_STACK_LOCK_WAIT_S) ??
+    return (validWaitSeconds(budgetS) ??
+        parseWaitSeconds(env.LOCAL_STACK_LOCK_WAIT_S) ??
         parseWaitSeconds(env.BKIT_LOCK_WAIT_S) ??
         DEFAULT_LOAD_WAIT_S);
 }
@@ -439,7 +447,13 @@ export function runTestFile(top, test, log, opts = {}) {
     const statusFile = path.join(dir, "lock-status");
     const command = [...scriptCommand(BKIT_TEST_FILE_SCRIPT), test];
     const effective = { ...(opts.base ?? process.env) };
-    const room = waitForRoom({ cwd: top, env: effective, note: opts.note });
+    const budgetS = resolveLoadBudgetS(effective, opts.budgetS);
+    const room = waitForRoom({
+        cwd: opts.configRoot ?? top,
+        env: effective,
+        budgetS,
+        note: opts.note,
+    });
     let exitCode;
     if (!room.ok) {
         const line = `${room.message} — not started\n`;
@@ -458,8 +472,7 @@ export function runTestFile(top, test, log, opts = {}) {
             [LOCK_STATUS_FILE_ENV]: statusFile,
             [BKIT_LOAD_CHECKED]: "1",
         };
-        if (room.waitedS > 0) {
-            const budgetS = resolveLoadBudgetS(effective);
+        if (opts.budgetS !== undefined || room.waitedS > 0) {
             nextEnv.LOCAL_STACK_LOCK_WAIT_S = String(Math.max(0, budgetS - room.waitedS));
         }
         exitCode = runToLog(command, top, log, nextEnv, opts.base);
@@ -467,5 +480,5 @@ export function runTestFile(top, test, log, opts = {}) {
     const lockStatus = readLockStatus(statusFile);
     const cases = fs.existsSync(report) ? parseJunit(fs.readFileSync(report, "utf-8")) : null;
     fs.rmSync(dir, { recursive: true, force: true });
-    return { command, exitCode, cases, lockStatus };
+    return { command, exitCode, cases, lockStatus, waitedS: room.waitedS };
 }
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 4cb811f49..876193c18 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -20,7 +20,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { withCleanup } from "../ci/ci.js";
 import { dropLandTree } from "../land.js";
 import { classifyLockOutcome, CommandError, EXIT, git, mainCheckoutRoot, outboxRoot, runGh, runGit, } from "../lib.js";
-import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, publishTargetProblem, readFailureReports, reportFailures, resolvePreservingLeaf, runTestFile, } from "./junit.js";
+import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, publishTargetProblem, readFailureReports, reportFailures, resolveLoadBudgetS, resolvePreservingLeaf, runTestFile, } from "./junit.js";
 import { resolveOwnerRepo } from "./repo.js";
 import { latestRuntimeRow } from "./runtime.js";
 import { changedBetween } from "./tests-changed.js";
@@ -557,13 +557,15 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
         : path.dirname(gateLog);
     fs.mkdirSync(diagParent, { recursive: true, mode: 0o700 });
     const dir = fs.mkdtempSync(path.join(diagParent, outbox !== null ? "diag-" : `${path.basename(gateLog)}.diagnostic-`));
+    let remainingWaitS = resolveLoadBudgetS(process.env);
     for (const [index, file] of files.entries()) {
         const sameCase = (original, candidate) => candidate.name === original.name &&
             candidate.classname === original.classname &&
             (original.file === null || safeRelative(original.file) === file) &&
             (candidate.file === null ? original.file === null : safeRelative(candidate.file) === file);
         const output = path.join(dir, `${index}.log`);
-        const ran = runTestFile(top, file, output, { note: warn });
+        const ran = runTestFile(top, file, output, { budgetS: remainingWaitS, note: warn });
+        remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
         const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
         const cases = ran.cases;
         const claimed = new Set();
@@ -808,15 +810,23 @@ export const testsBaseVerb = {
             const status = install(tmp, ctx.log, { preferOffline: true });
             if (status !== 0)
                 return { ...result, reason: `base install failed (exit ${status})` };
+            let remainingWaitS = resolveLoadBudgetS(process.env);
             for (const [n, f] of files.entries()) {
                 if (!fs.existsSync(path.join(tmp, f)))
                     continue;
                 const targetLog = path.join(logDir, `${n}.log`);
                 refuseUnsafeTarget(top, logDir, "dir", logDir);
                 refuseUnsafeTarget(top, targetLog, "file", targetLog);
-                const ran = runTestFile(tmp, f, targetLog, { note: ctx.log });
+                const ran = runTestFile(tmp, f, targetLog, {
+                    budgetS: remainingWaitS,
+                    configRoot: top,
+                    note: ctx.log,
+                });
+                remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
                 if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
-                    const holder = ran.lockStatus?.holder ?? "tests lock held";
+                    const holder = ran.lockStatus?.outcome === "load-high" && ran.lockStatus.holder
+                        ? ran.lockStatus.holder
+                        : "tests lock held";
                     return { ...result, reason: `not run: ${holder}` };
                 }
                 result.files.set(f, ran.cases);
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index e0edb4b92..e42c28ff7 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -3064,6 +3064,8 @@ export const testsCommand = {
                 const outputs = [];
                 const couldNotRun = (script, exitCode) => `${gateScope(script)} could not run (exit ${exitCode}: ${exitCode === 126 ? "not executable" : "command not found"}) — no test executed`;
                 const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tests-red-"));
+                const initialWaitS = resolveLoadBudgetS(process.env);
+                let remainingWaitS = initialWaitS;
                 try {
                     for (const file of [...new Set(tests.map((t) => t.test))]) {
                         const mine = tests.filter((t) => t.test === file);
@@ -3085,15 +3087,20 @@ export const testsCommand = {
                             continue;
                         const runLog = path.join(dir, "run.log");
                         if (lint) {
-                            const room = waitForRoom({ cwd: top, env: process.env, note: ctx.log });
+                            const room = waitForRoom({
+                                cwd: top,
+                                env: process.env,
+                                budgetS: remainingWaitS,
+                                note: ctx.log,
+                            });
+                            remainingWaitS = Math.max(0, remainingWaitS - room.waitedS);
                             if (!room.ok) {
                                 ctx.log(`${room.message} — not started`);
                                 return EXIT.AGENT_WAIT;
                             }
                             const lintEnv = { [BKIT_LOAD_CHECKED]: "1" };
-                            if (room.waitedS > 0) {
-                                const budgetS = resolveLoadBudgetS(process.env);
-                                lintEnv.LOCAL_STACK_LOCK_WAIT_S = String(Math.max(0, budgetS - room.waitedS));
+                            if (remainingWaitS !== initialWaitS) {
+                                lintEnv.LOCAL_STACK_LOCK_WAIT_S = String(remainingWaitS);
                             }
                             const linted = runToLog([...scriptCommand(BKIT_LINT_FILE_SCRIPT), file], top, runLog, lintEnv);
                             outputs.push({
@@ -3112,7 +3119,8 @@ export const testsCommand = {
                                 continue;
                             }
                         }
-                        const ran = runTestFile(top, file, runLog, { note: ctx.log });
+                        const ran = runTestFile(top, file, runLog, { budgetS: remainingWaitS, note: ctx.log });
+                        remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
                         const { exitCode, cases } = ran;
                         outputs.push({
                             title: `Runner output — \`${file}\``,
@@ -3324,6 +3332,7 @@ export const testsCommand = {
                 const rows = [];
                 const outputs = [];
                 const greens = new Map();
+                let remainingWaitS = resolveLoadBudgetS(process.env);
                 /** One run per test file; "could-not-run" or "lock-wait" when the script did not run. */
                 const greenRun = (test) => {
                     const cached = greens.get(test);
@@ -3331,7 +3340,8 @@ export const testsCommand = {
                         return cached;
                     const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-green-"));
                     const runLog = path.join(dir, "output.log");
-                    const ran = runTestFile(top, test, runLog, { note: ctx.log });
+                    const ran = runTestFile(top, test, runLog, { budgetS: remainingWaitS, note: ctx.log });
+                    remainingWaitS = Math.max(0, remainingWaitS - ran.waitedS);
                     const tail = tailLines(runLog, DEFAULT_TAIL).join("\n");
                     fs.rmSync(dir, { recursive: true, force: true });
                     if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index e7686ed2e..c913f48bb 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -741,3 +741,6 @@
 {"schema":3,"ts":1797260962739,"firstTs":1794960537165,"updates":2,"kind":"deferral","key":"1028-gate-fails-workflow-challenge-low-scripts-gate-bkit-text-ceiling-mjs-47","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:close-1044-deferrals"},"references":["1028-gate-fails-workflow","1044","scripts/gate/bkit-text-ceiling.mjs",".bkit/core/engine/audits/repo/agent-text-ceiling.test.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A PR grows a workflow above its ceiling, and the CI unit job (a `fetch-depth: 1` checkout) prints `Files that grew most:` with no file under it, because `git log -1 -- {record}` in a shallow clone returns the shallow boundary commit, so every file's delta against it is 0","description":"LOW build challenge finding at scripts/gate/bkit-text-ceiling.mjs:47: A PR grows a workflow above its ceiling, and the CI unit job (a `fetch-depth: 1` checkout) prints `Files that grew most:` with no file under it, because `git log -1 -- {record}` in a shallow clone returns the shallow boundary commit, so every file's delta against it is 0. Done when: `grownFiles` treats a record commit that is a shallow boundary (the clone is shallow and the commit is listed in its `shallow` file) as no commit and falls back to the five largest files, so an above-ceiling `check` in a shallow clone names files under `Files that grew most:`; the existing `names only the files that grew since the record's last commit` test still passes","source":"scripts/gate/bkit-text-ceiling.mjs:47","status":"CLOSED","remediation":"Fixed in #1044: grownFiles in scripts/gate/bkit-text-ceiling.mjs treats a record commit listed in git rev-parse --git-path shallow in a shallow clone as no commit and falls back to the five largest files; covered by shallow-clone test in agent-text-ceiling.test.ts."}
 {"schema":3,"ts":1797260962740,"firstTs":1794960537166,"updates":2,"kind":"deferral","key":"1028-gate-fails-workflow-challenge-low-scripts-gate-bkit-gate-changed-mjs-72","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:close-1044-deferrals"},"references":["1028-gate-fails-workflow","1044","scripts/gate/bkit-gate-changed.mjs","scripts/gate/bkit-gate-changed.test.mjs","docs/testing.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An agent step deletes an unused prompt file and updates `.bkit/prompts.md`; `bkit tests changed` passes only files that still exist, so `bkit-gate-changed.mjs` never sees the deleted path, skips the ceiling test and goes green, and the below-ceiling failure first shows at a later gate that runs the whole unit tier","description":"LOW build challenge finding at scripts/gate/bkit-gate-changed.mjs:72: An agent step deletes an unused prompt file and updates `.bkit/prompts.md`; `bkit tests changed` passes only files that still exist, so `bkit-gate-changed.mjs` never sees the deleted path, skips the ceiling test and goes green, and the below-ceiling failure first shows at a later gate that runs the whole unit tier. Done when: a `bkit:gate:changed` run whose arguments name no file under `.bkit/core/workflows/` or `.bkit/core/prompts/`, in a checkout where a tracked file there (or `scripts/gate/bkit-text-ceiling.json`) is deleted against `HEAD`, runs `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` in its `named` stage; the `Changed files` bullet of `docs/testing.md` says a deleted text file also runs it","source":"scripts/gate/bkit-gate-changed.mjs:72","status":"CLOSED","remediation":"Fixed in #1044: planChanged in scripts/gate/bkit-gate-changed.mjs detects deleted tracked workflow, prompt and ceiling-record files against HEAD and runs the text ceiling test; documented in docs/testing.md and covered in bkit-gate-changed.test.mjs."}
 {"schema":3,"ts":1797260962741,"firstTs":1794960537167,"updates":2,"kind":"deferral","key":"1028-gate-fails-workflow-challenge-low-scripts-gate-bkit-gate-changed-mjs-81","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:close-1044-deferrals"},"references":["1028-gate-fails-workflow","1044","scripts/gate/bkit-gate-changed.mjs","scripts/gate/bkit-gate-changed.test.mjs","docs/testing.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The ceiling test file is renamed or moved and `CEILING_TEST` keeps the old path; the `named` stage hands it to `vitest run --passWithNoTests`, which prints `No test files found, exiting with code 0`, so every workflow or prompt change passes the changed-file gate with no ceiling check","description":"LOW build challenge finding at scripts/gate/bkit-gate-changed.mjs:81: The ceiling test file is renamed or moved and `CEILING_TEST` keeps the old path; the `named` stage hands it to `vitest run --passWithNoTests`, which prints `No test files found, exiting with code 0`, so every workflow or prompt change passes the changed-file gate with no ceiling check. Done when: when a changed path touches the ceiling and `CEILING_TEST` does not exist under the root, the `named` stage fails with one `[bkit:gate:changed]` line naming the missing ceiling test and the gate exits 1, the same fail-closed handling the other `named` sources get from their existence filter","source":"scripts/gate/bkit-gate-changed.mjs:81","status":"CLOSED","remediation":"Fixed in #1044: planChanged and namedCeilingTarget in scripts/gate/bkit-gate-changed.mjs fail the named stage when touchesCeiling is true and the ceiling test file is missing; documented in docs/testing.md and covered in bkit-gate-changed.test.mjs."}
+{"schema":3,"ts":1797311114096,"firstTs":1797311114096,"updates":1,"kind":"deferral","key":"1225-test-commands-enforce-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-1008-9262bae6","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1225-test-commands-enforce"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`tests-base.ts` uses nullish coalescing on `lockStatus.holder` (which `readLockStatus` normalizes to a string), emitting a blank `not run: ` reason when a lock status file has an empty `holder=`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:1008: `tests-base.ts` uses nullish coalescing on `lockStatus.holder` (which `readLockStatus` normalizes to a string), emitting a blank `not run: ` reason when a lock status file has an empty `holder=`. Done when: `tests-base.ts:1008` falls back on an empty or whitespace-only `holder` (`ran.lockStatus?.holder.trim() || \"tests lock held\"`), so a `lock-wait` status file with an empty `holder=` produces `not run: tests lock held` rather than `not run: ` (`.bkit/templates.md` § Machine lock).","source":".bkit/core/engine/commands/workflow/tests-base.ts:1008","status":"OPEN"}
+{"schema":3,"ts":1797311114100,"firstTs":1797311114100,"updates":1,"kind":"deferral","key":"1225-test-commands-enforce-challenge-low-bkit-core-engine-commands-lib-ts-217-63ca2f19","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1225-test-commands-enforce"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`writeLockStatus` writes unsanitized newlines that corrupt `readLockStatus` key-value parsing and leaks its temp file when `fs.renameSync` fails","description":"LOW build challenge finding at .bkit/core/engine/commands/lib.ts:217: `writeLockStatus` writes unsanitized newlines that corrupt `readLockStatus` key-value parsing and leaks its temp file when `fs.renameSync` fails. Done when: `writeLockStatus` (`lib.ts:217-223`) flattens CR/LF characters in `lock`, `outcome` and `holder` before serializing the three-line status file so round-tripping through `readLockStatus` cannot inject or overwrite fields (`.bkit/templates.md` § Machine lock), and unlinks `tmp` in a `catch` block before rethrowing if `fs.renameSync` fails.","source":".bkit/core/engine/commands/lib.ts:217","status":"OPEN"}
+{"schema":3,"ts":1797311114101,"firstTs":1797311114101,"updates":1,"kind":"deferral","key":"1225-test-commands-enforce-challenge-low-bkit-core-engine-commands-lib-ts-220-4fb40acb","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1225-test-commands-enforce"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Newline characters in `writeLockStatus` fields allow forging `lock=` or `outcome=` lines parsed by `readLockStatus`","description":"LOW build challenge finding at .bkit/core/engine/commands/lib.ts:220: Newline characters in `writeLockStatus` fields allow forging `lock=` or `outcome=` lines parsed by `readLockStatus`. Done when: `writeLockStatus` neutralizes CR/LF characters in `status.lock`, `status.outcome`, and `status.holder` before writing the three-line `key=value` file (matching `scripts/ci/bkit-machine-lock.sh:741`) and writes the temp file with mode `0o600`, so a `holder` value containing newlines cannot inject a second `lock=` or `outcome=` line that overwrites the fields `readLockStatus` returns (and `dist/` is rebuilt).","source":".bkit/core/engine/commands/lib.ts:220","status":"OPEN"}
