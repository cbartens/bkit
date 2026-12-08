diff --git a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
index 63406690e..9fd12a9a3 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
@@ -2876,3 +2876,253 @@ describe("bkit tests base", () => {
     });
   });
 });
+
+describe("group 2 output containment and removed diagnostic receipts", () => {
+  async function runProducerExpectingRejection(
+    f: ProducerFixture,
+    gateSpec: GateRunSpec,
+    opts: {
+      log?: string;
+      step?: string;
+      workflow?: string;
+      attempt?: number;
+      artifact?: string;
+      fid?: string;
+    },
+  ): Promise<boolean> {
+    try {
+      const res = await runGateProducer(f, gateSpec, opts);
+      return res.code !== 0;
+    } catch {
+      return true;
+    }
+  }
+
+  it("refuses to overwrite symlink targets at log or artifact paths during tests run", async () => {
+    const f = producerFixture({
+      "tests/a.test.ts": spec({ x: "pass" }),
+      "tracked-victim.txt": "KEEP_TRACKED_TARGET\n",
+    });
+    const passSpec: GateRunSpec = {
+      exitCode: 0,
+      logLine: "symlink-gate-output",
+      reports: {
+        "gate.xml":
+          '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"/></testsuite>',
+      },
+    };
+
+    const extRoot = path.join(f.root, "external-targets");
+    const externalLog = path.join(extRoot, "victim-log.txt");
+    const externalReportsDir = path.join(extRoot, "victim-reports");
+    const externalReportKeep = path.join(externalReportsDir, "keep.xml");
+    const externalArtifact = path.join(extRoot, "victim-artifact.md");
+    const externalClamp = path.join(extRoot, "victim-clamp.jsonl");
+    const externalAncestorDir = path.join(extRoot, "ancestor-dir");
+    const ancestorLog = path.join(externalAncestorDir, "gate.log");
+    const ancestorReportKeep = path.join(externalAncestorDir, "gate.log.reports", "keep.xml");
+    const ancestorArtifact = path.join(externalAncestorDir, "gate-1.md");
+
+    fs.mkdirSync(externalReportsDir, { recursive: true });
+    fs.mkdirSync(path.dirname(ancestorReportKeep), { recursive: true });
+    fs.writeFileSync(externalLog, "KEEP_EXTERNAL_LOG\n");
+    fs.writeFileSync(externalReportKeep, "KEEP_EXTERNAL_REPORT\n");
+    fs.writeFileSync(externalArtifact, "KEEP_EXTERNAL_ARTIFACT\n");
+    fs.writeFileSync(externalClamp, "KEEP_EXTERNAL_CLAMP\n");
+    fs.writeFileSync(ancestorLog, "KEEP_ANCESTOR_LOG\n");
+    fs.writeFileSync(ancestorReportKeep, "KEEP_ANCESTOR_REPORT\n");
+    fs.writeFileSync(ancestorArtifact, "KEEP_ANCESTOR_ARTIFACT\n");
+
+    const plansLogsDir = path.join(f.cwd, "docs/plans/202611/logs/1-x");
+    fs.mkdirSync(plansLogsDir, { recursive: true });
+    fs.symlinkSync(externalLog, path.join(plansLogsDir, "sym-gate.log"));
+    fs.symlinkSync(externalReportsDir, path.join(plansLogsDir, "rep-gate.log.reports"));
+    fs.symlinkSync(externalArtifact, path.join(plansLogsDir, "sym-artifact.md"));
+    fs.symlinkSync(
+      path.join(f.cwd, "tracked-victim.txt"),
+      path.join(plansLogsDir, "tracked-link.md"),
+    );
+    fs.mkdirSync(path.join(f.cwd, "tmp"), { recursive: true });
+    fs.symlinkSync(
+      externalClamp,
+      path.join(f.cwd, "tmp/bkit-clamp-1-x-build-group-gate-1-1.jsonl"),
+    );
+    fs.symlinkSync(externalAncestorDir, path.join(f.cwd, "docs/plans/202611/linked-dir"));
+
+    const symLogRejected = await runProducerExpectingRejection(f, passSpec, {
+      log: "docs/plans/202611/logs/1-x/sym-gate.log",
+    });
+    expect(fs.readFileSync(externalLog, "utf8")).toBe("KEEP_EXTERNAL_LOG\n");
+    expect(symLogRejected).toBe(true);
+
+    const symReportsRejected = await runProducerExpectingRejection(f, passSpec, {
+      log: "docs/plans/202611/logs/1-x/rep-gate.log",
+    });
+    expect(fs.lstatSync(path.join(plansLogsDir, "rep-gate.log.reports")).isSymbolicLink()).toBe(
+      true,
+    );
+    expect(fs.readFileSync(externalReportKeep, "utf8")).toBe("KEEP_EXTERNAL_REPORT\n");
+    expect(symReportsRejected).toBe(true);
+
+    const symArtifactRejected = await runProducerExpectingRejection(f, passSpec, {
+      log: "evidence/clean-1.log",
+      artifact: "docs/plans/202611/logs/1-x/sym-artifact.md",
+      fid: "1-x",
+      attempt: 2,
+    });
+    expect(fs.readFileSync(externalArtifact, "utf8")).toBe("KEEP_EXTERNAL_ARTIFACT\n");
+    expect(symArtifactRejected).toBe(true);
+
+    const trackedLinkRejected = await runProducerExpectingRejection(f, passSpec, {
+      log: "evidence/clean-2.log",
+      artifact: "docs/plans/202611/logs/1-x/tracked-link.md",
+      fid: "1-x",
+      attempt: 2,
+    });
+    expect(fs.readFileSync(path.join(f.cwd, "tracked-victim.txt"), "utf8")).toBe(
+      "KEEP_TRACKED_TARGET\n",
+    );
+    expect(trackedLinkRejected).toBe(true);
+
+    const symClampRejected = await runProducerExpectingRejection(f, passSpec, {
+      log: "evidence/clean-3.log",
+      artifact: "docs/plans/202611/logs/1-x/clean-artifact.md",
+      fid: "1-x",
+      attempt: 1,
+    });
+    expect(fs.readFileSync(externalClamp, "utf8")).toBe("KEEP_EXTERNAL_CLAMP\n");
+    expect(symClampRejected).toBe(true);
+
+    const ancestorSymRejected = await runProducerExpectingRejection(f, passSpec, {
+      log: "docs/plans/202611/linked-dir/gate.log",
+      artifact: "docs/plans/202611/linked-dir/gate-1.md",
+      fid: "1-x",
+      attempt: 3,
+    });
+    expect(fs.readFileSync(ancestorLog, "utf8")).toBe("KEEP_ANCESTOR_LOG\n");
+    expect(fs.readFileSync(ancestorReportKeep, "utf8")).toBe("KEEP_ANCESTOR_REPORT\n");
+    expect(fs.readFileSync(ancestorArtifact, "utf8")).toBe("KEEP_ANCESTOR_ARTIFACT\n");
+    expect(ancestorSymRejected).toBe(true);
+
+    // Legitimate outbox paths and OS-level symlinks above checkout top continue to work.
+    const osAliasParent = path.join(f.root, "os-alias-parent");
+    fs.symlinkSync(f.root, osAliasParent);
+    const aliasCwd = path.join(osAliasParent, "repo");
+    const outbox = outboxRoot(f.cwd);
+    expect(outbox).not.toBeNull();
+    const outboxLog = path.join(String(outbox), "legit-outbox-gate.log");
+    const legitArtifact = "docs/plans/202611/logs/1-x/legit-artifact.md";
+    const legitSpecFile = path.join(f.root, "legit-pass-spec.json");
+    fs.writeFileSync(legitSpecFile, JSON.stringify(passSpec));
+    vi.stubEnv("BKIT_GATE_SPEC_FILE", legitSpecFile);
+    const legitRes = await bkit(
+      aliasCwd,
+      "tests",
+      "run",
+      "--gate=bkit:gate:static-unit",
+      "--workflow=build",
+      "--step=build-group-gate-1",
+      `--file=${f.status}`,
+      `--log=${outboxLog}`,
+      `--artifact=${legitArtifact}`,
+      "--fid=1-x",
+      "--attempt=4",
+    );
+    expect(legitRes.code, legitRes.err).toBe(0);
+    expect(fs.readFileSync(outboxLog, "utf8")).toContain("symlink-gate-output");
+    expect(fs.readFileSync(path.join(f.cwd, legitArtifact), "utf8")).toContain(
+      "symlink-gate-output",
+    );
+  });
+
+  it("keeps source verified after a prior checkout-relative diagnostic output is removed", async () => {
+    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    const relLog = "evidence/gate.log";
+    const relOut1 = "evidence/diag-out-1.json";
+    const relOut2 = "docs/plans/202611/logs/1-x/diag-out-2.json";
+    await runFailedGate(
+      f,
+      {
+        logLine: "removed-diag-out-gate",
+        reports: {
+          "gate.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
+        },
+      },
+      { log: relLog },
+    );
+
+    const runDiag = (outPath: string) =>
+      bkit(
+        f.cwd,
+        "tests",
+        "base",
+        `--log=${relLog}`,
+        `--file=${f.status}`,
+        "--workflow=build",
+        `--out=${outPath}`,
+        "--diagnose",
+      );
+
+    const first = await runDiag(relOut1);
+    expect(first.code, first.err).toBe(0);
+    expect(first.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+    });
+    const savedOut1Bytes = fs.readFileSync(path.join(f.cwd, relOut1));
+
+    const second = await runDiag(relOut2);
+    expect(second.code, second.err).toBe(0);
+    expect(second.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+    });
+
+    // Removing previously recorded checkout-relative --out files leaves the checkout clean.
+    fs.rmSync(path.join(f.cwd, relOut1));
+    fs.rmSync(path.join(f.cwd, relOut2));
+    const afterRemoval = await runDiag(f.out);
+    expect(afterRemoval.code, afterRemoval.err).toBe(0);
+    expect(afterRemoval.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+    });
+
+    // Remaining modified, executable, or symlinked files at that recorded path are still rejected.
+    write(f.cwd, relOut1, '{"modified":true}\n');
+    expect((await runDiag(f.out)).json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [],
+    });
+
+    fs.writeFileSync(path.join(f.cwd, relOut1), savedOut1Bytes);
+    fs.chmodSync(path.join(f.cwd, relOut1), 0o755);
+    expect((await runDiag(f.out)).json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [],
+    });
+
+    fs.rmSync(path.join(f.cwd, relOut1));
+    const externalCopy = path.join(f.root, "external-diag-copy.json");
+    fs.writeFileSync(externalCopy, savedOut1Bytes);
+    fs.symlinkSync(externalCopy, path.join(f.cwd, relOut1));
+    expect((await runDiag(f.out)).json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      sourceStatus: "changed",
+      files: [],
+    });
+
+    fs.rmSync(path.join(f.cwd, relOut1), { force: true });
+    expect((await runDiag(f.out)).json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests-base.test.ts b/.bkit/core/engine/commands/workflow/tests-base.test.ts
index 6f7a489dd..801e0d295 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.test.ts
@@ -517,3 +517,136 @@ describe("bound capture manifest identity", () => {
     });
   });
 });
+
+describe("diagnostic sameCase null classname contract", () => {
+  async function runMissingClassScenario(gateXml: string, rerunXml: string) {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-null-class-")));
+    tempDirs.push(root);
+    const cwd = path.join(root, "repo");
+    const bin = path.join(root, "bin");
+    const gateReportFile = path.join(root, "gate.xml");
+    const rerunReportFile = path.join(root, "rerun.xml");
+    fs.mkdirSync(path.join(cwd, "tests"), { recursive: true });
+    fs.mkdirSync(bin, { recursive: true });
+    fs.writeFileSync(gateReportFile, gateXml);
+    fs.writeFileSync(rerunReportFile, rerunXml);
+    fs.writeFileSync(path.join(cwd, "tests", "a.test.ts"), "// tracked test\n");
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({ scripts: { "bkit:gate:static-unit": "true", "bkit:test:file": "true" } }),
+    );
+    fs.writeFileSync(
+      path.join(bin, PACKAGE_RUNNER),
+      [
+        "#!/usr/bin/env node",
+        'const fs = require("node:fs"), path = require("node:path");',
+        'if (process.argv[2] === "bkit:gate:static-unit") {',
+        '  fs.copyFileSync(process.env.UNIT_GATE_XML, path.join(process.env.BKIT_TEST_REPORT_DIR, "gate.xml"));',
+        "  process.exit(1);",
+        "}",
+        "fs.copyFileSync(process.env.UNIT_RERUN_XML, process.env.BKIT_TEST_REPORT);",
+        "process.exit(0);",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+
+    const gitArgs = ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false"];
+    expect(spawnSync("git", [...gitArgs, "init", "-q", "-b", "feat"], { cwd }).status).toBe(0);
+    expect(spawnSync("git", [...gitArgs, "add", "-A"], { cwd }).status).toBe(0);
+    expect(spawnSync("git", [...gitArgs, "commit", "-q", "-m", "base"], { cwd }).status).toBe(0);
+    const base = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" }).stdout.trim();
+    expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", base], { cwd }).status).toBe(
+      0,
+    );
+
+    const status = path.join(root, "status.jsonl");
+    const log = path.join(root, "gate.log");
+    fs.writeFileSync(
+      status,
+      `${JSON.stringify({
+        type: "runtime-resolved",
+        workflow: "build",
+        at: "2026-11-09T00:00:00Z",
+        runtime: "LOCAL",
+        runtimeWorktrees: true,
+        baseSha: base,
+      })}\n${JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-11-09T00:00:01Z",
+      })}\n`,
+    );
+
+    vi.stubEnv("PATH", [bin, process.env.PATH].filter(Boolean).join(path.delimiter));
+    vi.stubEnv("UNIT_GATE_XML", gateReportFile);
+    vi.stubEnv("UNIT_RERUN_XML", rerunReportFile);
+
+    const invoke = async (argv: string[]) => {
+      const stdout: string[] = [];
+      const stderr: string[] = [];
+      const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
+        classicVerbs: new Set(),
+        cwd,
+        io: { stdout: (t) => stdout.push(t), stderr: (t) => stderr.push(t) },
+      });
+      return { code, json: JSON.parse(stdout.join("")), err: stderr.join("") };
+    };
+
+    const gateRes = await invoke([
+      "run",
+      "--gate=bkit:gate:static-unit",
+      "--workflow=build",
+      "--step=build-group-gate-1",
+      `--file=${status}`,
+      `--log=${log}`,
+    ]);
+    expect(gateRes.code, gateRes.err).toBe(1);
+
+    const diagRes = await invoke([
+      "base",
+      `--log=${log}`,
+      `--file=${status}`,
+      "--workflow=build",
+      "--diagnose",
+    ]);
+    expect(diagRes.code, diagRes.err).toBe(0);
+    return diagRes.json.diagnostic as {
+      verdict: string;
+      evidenceStatus: string;
+      formalFailures: number | null;
+      originalCases: JunitCase[];
+      files: Array<{ file: string; verdict: string | null }>;
+    };
+  }
+
+  it("does not match an original failure missing classname to a named rerun class", async () => {
+    const namedRerun = await runMissingClassScenario(
+      '<testsuite><testcase file="tests/a.test.ts" name="works"><failure message="unnamed"/></testcase></testsuite>',
+      '<testsuite><testcase file="tests/a.test.ts" classname="OtherSuite" name="works"/></testsuite>',
+    );
+    expect(namedRerun).toMatchObject({
+      verdict: "unknown",
+      evidenceStatus: "complete",
+      formalFailures: 1,
+      originalCases: [
+        expect.objectContaining({
+          file: "tests/a.test.ts",
+          classname: null,
+          name: "works",
+        }),
+      ],
+      files: [{ file: "tests/a.test.ts", verdict: "unknown" }],
+    });
+
+    const bothUnnamed = await runMissingClassScenario(
+      '<testsuite><testcase file="tests/a.test.ts" name="works"><failure message="unnamed"/></testcase></testsuite>',
+      '<testsuite><testcase file="tests/a.test.ts" name="works"/></testsuite>',
+    );
+    expect(bothUnnamed).toMatchObject({
+      verdict: "PASS",
+      evidenceStatus: "complete",
+      formalFailures: 1,
+      files: [{ file: "tests/a.test.ts", verdict: "PASS" }],
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index eba3cf43a..50b584ba8 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -698,6 +698,7 @@ function diagnoseFailures(
       if (changes === null) return "unverified";
 
       const provenByRel = new Map<string, OutputProvenance>();
+      const priorOnlyRels = new Set<string>();
       if (capture.manifest !== null) {
         const prior = readPriorDiagOutputs(outbox, capture.manifest.id, warn);
         if (!prior.ok) return "changed";
@@ -714,7 +715,10 @@ function diagnoseFailures(
           provenByRel.set(rel, outProv);
         }
         for (const [rel, outProv] of prior.outputs) {
-          if (!provenByRel.has(rel)) provenByRel.set(rel, outProv);
+          if (!provenByRel.has(rel)) {
+            provenByRel.set(rel, outProv);
+            priorOnlyRels.add(rel);
+          }
         }
 
         // Validate every recorded checkout-relative output directly, including paths filtered out of changedBetween.
@@ -729,6 +733,15 @@ function diagnoseFailures(
             }
             continue;
           }
+          if (
+            priorOnlyRels.has(rel) &&
+            outProv.preExisted === false &&
+            git(top, ["--literal-pathspecs", "ls-tree", "-z", sourceCommit, "--", rel]) === "" &&
+            fs.lstatSync(path.resolve(top, ...rel.split("/")), { throwIfNoEntry: false }) ===
+              undefined
+          ) {
+            continue;
+          }
           if (!verifyProvenanceOutput(top, sourceCommit, outProv, warn)) return "changed";
         }
       }
@@ -800,7 +813,7 @@ function diagnoseFailures(
   for (const [index, file] of files.entries()) {
     const sameCase = (original: JunitCase, candidate: JunitCase) =>
       candidate.name === original.name &&
-      (original.classname === null || candidate.classname === original.classname) &&
+      candidate.classname === original.classname &&
       (original.file === null || safeRelative(original.file) === file) &&
       (candidate.file === null ? original.file === null : safeRelative(candidate.file) === file);
     const output = path.join(dir, `${index}.log`);
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 22b8c5f48..9e44c5184 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -5690,3 +5690,257 @@ describe("bkit tests red / green", () => {
     });
   });
 });
+
+describe("bkit tests run — status lock and compatibility publication", () => {
+  const STATUS = "docs/plans/202611/logs/1-x/status.jsonl";
+  const ARGS = [
+    ...BUILD,
+    `--file=${STATUS}`,
+    "--workflow=build",
+    "--step=build-group-gate-1",
+    "--attempt=2",
+  ];
+  const reportXml = (...cases: string[]) => `<testsuite>${cases.join("")}</testsuite>`;
+  const startStatusRun = () => {
+    const statusFull = path.join(cwd, STATUS);
+    fs.mkdirSync(path.dirname(statusFull), { recursive: true });
+    fs.writeFileSync(
+      statusFull,
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" })}\n`,
+    );
+    return statusFull;
+  };
+  function releaseLockBeforeFirstRead(lockPath: string) {
+    const realReadFileSync = fs.readFileSync;
+    let released = false;
+    const readSpy = vi.spyOn(fsModule, "readFileSync").mockImplementation((...args) => {
+      if (!released && String(args[0]) === lockPath) {
+        released = true;
+        fs.rmSync(lockPath, { force: true });
+      }
+      return realReadFileSync(...args);
+    });
+    syncBuiltinESMExports();
+    return {
+      wasReleased: () => released,
+      readText: (file: string) => realReadFileSync(file, "utf8"),
+      restore: () => {
+        readSpy.mockRestore();
+        syncBuiltinESMExports();
+      },
+    };
+  }
+  async function runUnderHeldLockTimeout(lockPath: string) {
+    const realOpenSync = fs.openSync;
+    const realDateNow = Date.now;
+    let lockChecks = 0;
+    let virtualOffsetMs = 0;
+    const nowSpy = vi.spyOn(Date, "now").mockImplementation(() => realDateNow() + virtualOffsetMs);
+    const openSpy = vi.spyOn(fsModule, "openSync").mockImplementation((...args) => {
+      if (String(args[0]) === lockPath && args[1] === "wx") {
+        lockChecks += 1;
+        if (lockChecks >= 2) virtualOffsetMs += 15_000;
+      }
+      return realOpenSync(...args);
+    });
+    syncBuiltinESMExports();
+    try {
+      const res = await run([...ARGS, "--tail=0"]);
+      return {
+        lockChecks,
+        failedClosed: res.code !== 0 && res.json?.row == null,
+      };
+    } catch (err) {
+      return {
+        lockChecks,
+        failedClosed: err instanceof Error && /lock/i.test(err.message),
+      };
+    } finally {
+      openSpy.mockRestore();
+      nowSpy.mockRestore();
+      syncBuiltinESMExports();
+    }
+  }
+
+  it("retries status append lock when a competing holder releases between stat and read", async () => {
+    const statusFull = startStatusRun();
+    const lockPath = `${statusFull}.bkit-lock`;
+    fs.writeFileSync(lockPath, `${process.pid}\n`);
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv(
+      "FAKE_REPORT_A",
+      reportXml(
+        '<testcase file="src/a.test.ts" classname="SuiteA" name="alpha"><failure message="boom"/></testcase>',
+      ),
+    );
+
+    const hook = releaseLockBeforeFirstRead(lockPath);
+    try {
+      const res = await run([...ARGS, "--tail=0"]);
+      expect(hook.wasReleased()).toBe(true);
+      expect(res.code, res.err).toBe(1);
+      expect(res.json.row).toMatchObject({
+        type: "test-run",
+        workflow: "build",
+        step: "build-group-gate-1",
+        attempt: 2,
+        run: 1,
+        verdict: "FAIL",
+        exitCode: 1,
+        failures: 1,
+        failedTests: ["src/a.test.ts > alpha"],
+        localEvidence: {
+          version: 1,
+          id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
+          manifest: expect.any(String),
+          sha256: expect.stringMatching(/^[0-9a-f]{64}$/),
+        },
+      });
+      expect(testRunProblem(res.json.row)).toBeNull();
+      expect(fs.existsSync(lockPath)).toBe(false);
+      const persistedRows = hook
+        .readText(statusFull)
+        .trim()
+        .split("\n")
+        .map((line) => JSON.parse(line) as Record<string, unknown>);
+      expect(persistedRows.filter((r) => r.type === "test-run")).toEqual([res.json.row]);
+    } finally {
+      hook.restore();
+    }
+  });
+
+  it("refuses to append a test-run row unlocked when the status lock stays held past timeout", async () => {
+    const statusFull = startStatusRun();
+    const initialStatus = fs.readFileSync(statusFull, "utf8");
+    const lockPath = `${statusFull}.bkit-lock`;
+    const holderBody = `${process.pid} live-holder-token\n`;
+    fs.writeFileSync(lockPath, holderBody);
+
+    const outcome = await runUnderHeldLockTimeout(lockPath);
+    expect(outcome.lockChecks).toBeGreaterThanOrEqual(2);
+    expect(fs.readFileSync(statusFull, "utf8")).toBe(initialStatus);
+    expect(outcome.failedClosed).toBe(true);
+    expect(fs.readFileSync(lockPath, "utf8")).toBe(holderBody);
+  });
+
+  function overwriteLogBeforeEmit(logFull: string, competingBody: string) {
+    const realCopyFileSync = fs.copyFileSync;
+    const realRenameSync = fs.renameSync;
+    const realWriteFileSync = fs.writeFileSync;
+    const realReadFileSync = fs.readFileSync;
+    let overwritten = false;
+    const maybeOverwrite = (dest: unknown) => {
+      if (!overwritten && path.resolve(String(dest)) === logFull) {
+        overwritten = true;
+        realWriteFileSync(logFull, competingBody);
+      }
+    };
+    const copySpy = vi.spyOn(fsModule, "copyFileSync").mockImplementation((...args) => {
+      realCopyFileSync(...args);
+      maybeOverwrite(args[1]);
+    });
+    const renameSpy = vi.spyOn(fsModule, "renameSync").mockImplementation((...args) => {
+      realRenameSync(...args);
+      maybeOverwrite(args[1]);
+    });
+    const writeSpy = vi.spyOn(fsModule, "writeFileSync").mockImplementation((...args) => {
+      realWriteFileSync(...args);
+      maybeOverwrite(args[0]);
+    });
+    syncBuiltinESMExports();
+    return {
+      wasOverwritten: () => overwritten,
+      sealedLogBytes: (row: Record<string, unknown>) => {
+        const ref = row.localEvidence as { manifest: string };
+        const manifestPath = path.join(cwd, ".git", "bkit-outbox", ...ref.manifest.split("/"));
+        const manifest = JSON.parse(realReadFileSync(manifestPath, "utf8")) as {
+          rawLog: { bytes: number };
+        };
+        return manifest.rawLog.bytes;
+      },
+      restore: () => {
+        copySpy.mockRestore();
+        renameSpy.mockRestore();
+        writeSpy.mockRestore();
+        syncBuiltinESMExports();
+      },
+    };
+  }
+
+  function interleaveClearDuringReportPublication(compatReports: string) {
+    fs.mkdirSync(compatReports, { recursive: true });
+    fs.writeFileSync(path.join(compatReports, "stale-prev.xml"), "<testsuite/>");
+    const realMkdirSync = fs.mkdirSync;
+    const realRmSync = fs.rmSync;
+    const realWriteFileSync = fs.writeFileSync;
+    let interleaved = false;
+    const mkdirSpy = vi.spyOn(fsModule, "mkdirSync").mockImplementation((...args) => {
+      const result = realMkdirSync(...args);
+      const target = path.resolve(String(args[0]));
+      if (!interleaved && target.startsWith(compatReports + path.sep)) {
+        interleaved = true;
+        realRmSync(compatReports, { recursive: true, force: true });
+        realMkdirSync(compatReports, { recursive: true });
+        realWriteFileSync(path.join(compatReports, "competing.xml"), "<testsuite/>");
+      }
+      return result;
+    });
+    syncBuiltinESMExports();
+    return {
+      listReportFiles: () =>
+        (fs.readdirSync(compatReports, { recursive: true }) as string[])
+          .map((rel) => rel.split(path.sep).join("/"))
+          .filter((rel) => fs.statSync(path.join(compatReports, rel)).isFile())
+          .sort(),
+      restore: () => {
+        mkdirSpy.mockRestore();
+        syncBuiltinESMExports();
+      },
+    };
+  }
+
+  it("reports its own execution logBytes even when a concurrent run replaces the shared compatibility log", async () => {
+    startStatusRun();
+    const logFull = path.join(cwd, "logs/test.md");
+    const competingBody = `${"competing-writer-replaced-shared-compatibility-log\n".repeat(40)}`;
+    const hook = overwriteLogBeforeEmit(logFull, competingBody);
+    try {
+      const res = await run([...ARGS, "--tail=0"]);
+      expect(res.code, res.err).toBe(0);
+      expect(hook.wasOverwritten()).toBe(true);
+      expect(fs.statSync(logFull).size).toBe(Buffer.byteLength(competingBody));
+      const expectedBytes = hook.sealedLogBytes(res.json.row as Record<string, unknown>);
+      expect(expectedBytes).toBeGreaterThan(0);
+      expect(expectedBytes).not.toBe(Buffer.byteLength(competingBody));
+      expect(res.json.logBytes).toBe(expectedBytes);
+    } finally {
+      hook.restore();
+    }
+  });
+
+  it("publishes compatibility reports atomically without mixing or crashing on a concurrent clear", async () => {
+    startStatusRun();
+    const compatReports = path.join(cwd, "logs/test.md.reports");
+    const reportA = reportXml(
+      '<testcase file="src/a.test.ts" classname="SuiteA" name="alpha"><failure message="a"/></testcase>',
+    );
+    const reportB = reportXml(
+      '<testcase file="src/b.test.ts" classname="SuiteB" name="beta"><failure message="b"/></testcase>',
+    );
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv("FAKE_REPORT_A", reportA);
+    vi.stubEnv("FAKE_REPORT_B", reportB);
+
+    const hook = interleaveClearDuringReportPublication(compatReports);
+    try {
+      const res = await run([...ARGS, "--tail=0"]);
+      expect(res.code, res.err).toBe(1);
+      expect(res.json.failures).toBe(2);
+      expect(hook.listReportFiles()).toEqual(["a.xml", "tier/b.xml"]);
+      expect(fs.readFileSync(path.join(compatReports, "a.xml"), "utf8")).toBe(reportA);
+      expect(fs.readFileSync(path.join(compatReports, "tier/b.xml"), "utf8")).toBe(reportB);
+    } finally {
+      hook.restore();
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index d7e982384..420d8353d 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -84,6 +84,7 @@ import {
   fileHash,
   inventoryJunitReports,
   reportFailures,
+  resolvePreservingLeaf,
   runGateUnderLock,
   runTestFile,
   runToLog,
@@ -93,7 +94,7 @@ import {
   type LockedRun,
   type OutputProvenance,
 } from "./junit.js";
-import { appendRecord, clampFile, type ClampRecord } from "./context.js";
+import { clampFile, type ClampRecord } from "./context.js";
 import { minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runWithReceipt } from "../ci/push-gate.js";
 import { testsBaseVerb } from "./tests-base.js";
@@ -241,14 +242,6 @@ function newestPass(
 /** The scope string the status rows record: the package runner plus the script name. */
 export const gateScope = (gate: string) => scriptCommand(gate).join(" ");
 
-/** `{log}.reports`, emptied: a previous attempt's reports never count toward this one. */
-function freshReportDir(log: string): string {
-  const dir = `${log}.reports`;
-  fs.rmSync(dir, { recursive: true, force: true });
-  fs.mkdirSync(dir, { recursive: true });
-  return dir;
-}
-
 const tailLines = (file: string, n: number) =>
   fs
     .readFileSync(file, "utf-8")
@@ -300,33 +293,245 @@ function isPidDead(pid: number): boolean {
   }
 }
 
-function withStatusAppendLock<T>(statusFile: string, fn: () => T): T {
-  const lockPath = `${statusFile}.bkit-lock`;
+function readLockText(lockPath: string): string | null {
+  try {
+    return fs.readFileSync(lockPath, "utf8");
+  } catch (e) {
+    if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
+    throw e;
+  }
+}
+
+function withExclusiveFileLock<T>(lockPath: string, targetLabel: string, fn: () => T): T {
   fs.mkdirSync(path.dirname(lockPath), { recursive: true });
+  const token = randomBytes(16).toString("hex");
+  const ownBody = `${process.pid} ${token}\n`;
   const deadline = Date.now() + 5000;
   const wait = new Int32Array(new SharedArrayBuffer(4));
-  let acquired = false;
-  while (Date.now() < deadline) {
-    if (createExclusive(lockPath, `${process.pid}\n`)) {
-      acquired = true;
-      break;
-    }
+  while (!createExclusive(lockPath, ownBody)) {
+    let disappeared = false;
     if (fs.statSync(lockPath, { throwIfNoEntry: false })?.isFile()) {
-      const text = fs.existsSync(lockPath) ? fs.readFileSync(lockPath, "utf8").trim() : "";
-      const ownerPid = Number.parseInt(text, 10);
-      if (Number.isInteger(ownerPid) && ownerPid > 0 && isPidDead(ownerPid)) {
-        fs.rmSync(lockPath, { force: true });
+      const raw = readLockText(lockPath);
+      if (raw === null) {
+        disappeared = true;
+      } else {
+        const [pidToken] = raw.trim().split(/\s+/);
+        const ownerPid =
+          pidToken !== undefined && /^[0-9]+$/.test(pidToken)
+            ? Number.parseInt(pidToken, 10)
+            : Number.NaN;
+        if (Number.isInteger(ownerPid) && ownerPid > 0 && isPidDead(ownerPid)) {
+          if (readLockText(lockPath) === raw) {
+            fs.rmSync(lockPath, { force: true });
+            disappeared = true;
+          }
+        }
       }
     }
-    Atomics.wait(wait, 0, 0, 10);
+    if (Date.now() >= deadline) {
+      if (disappeared && createExclusive(lockPath, ownBody)) break;
+      const holder = readLockText(lockPath)?.trim() || "unknown";
+      throw new Error(
+        `status target ${targetLabel} is locked by another writer (${holder}); if that process is gone, remove ${lockPath}`,
+      );
+    }
+    if (!disappeared) Atomics.wait(wait, 0, 0, 10);
   }
   try {
     return fn();
   } finally {
-    if (acquired) fs.rmSync(lockPath, { force: true });
+    if (readLockText(lockPath) === ownBody) {
+      fs.rmSync(lockPath, { force: true });
+    }
+  }
+}
+
+function withStatusAppendLock<T>(statusFile: string, fn: () => T): T {
+  return withExclusiveFileLock(`${statusFile}.bkit-lock`, statusFile, fn);
+}
+
+function checkoutRelativeForContainment(top: string, absTarget: string): string | null {
+  const resolvedTop = path.resolve(top);
+  const direct = path.relative(resolvedTop, absTarget);
+  if (
+    direct === "" ||
+    (direct !== ".." && !direct.startsWith(`..${path.sep}`) && !path.isAbsolute(direct))
+  ) {
+    return direct.split(path.sep).join("/");
+  }
+  if (!fs.lstatSync(resolvedTop, { throwIfNoEntry: false })) return null;
+  const realTop = fs.realpathSync(resolvedTop);
+  const parsed = path.parse(absTarget);
+  const rest = absTarget.slice(parsed.root.length).split(path.sep).filter(Boolean);
+  let prefix = parsed.root;
+  for (let i = 0; i < rest.length; i++) {
+    prefix = path.join(prefix, rest[i]!);
+    if (!fs.lstatSync(prefix, { throwIfNoEntry: false })) break;
+    try {
+      if (fs.realpathSync(prefix) === realTop) {
+        return rest.slice(i + 1).join("/");
+      }
+    } catch {
+      return null;
+    }
+  }
+  return null;
+}
+
+function assertPublishTargetSafe(top: string, targetPath: string, kind: "file" | "dir"): void {
+  const abs = path.resolve(targetPath);
+  const leafStat = fs.lstatSync(abs, { throwIfNoEntry: false });
+  if (leafStat !== undefined) {
+    if (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory()) {
+      throw new Error(
+        `refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${targetPath}`,
+      );
+    }
+  }
+  const rel = checkoutRelativeForContainment(top, abs);
+  if (rel !== null) {
+    if (rel === "") {
+      throw new Error(`refusing to overwrite checkout root at ${targetPath}`);
+    }
+    const realTop = fs.lstatSync(top, { throwIfNoEntry: false })
+      ? fs.realpathSync(top)
+      : path.resolve(top);
+    const parts = rel.split("/");
+    let cur = realTop;
+    for (const seg of parts.slice(0, -1)) {
+      cur = path.join(cur, seg);
+      const st = fs.lstatSync(cur, { throwIfNoEntry: false });
+      if (st !== undefined && !st.isDirectory()) {
+        throw new Error(
+          `refusing to traverse symlinked directory inside checkout for ${targetPath}`,
+        );
+      }
+    }
+    const expected = path.join(realTop, ...parts);
+    if (resolvePreservingLeaf(abs) !== expected) {
+      throw new Error(`refusing to traverse symlinked ancestor inside checkout for ${targetPath}`);
+    }
+  }
+}
+
+function publishSafeFile(
+  top: string,
+  destPath: string,
+  content: { srcFile: string } | { bytes: Buffer },
+): void {
+  const abs = path.resolve(destPath);
+  assertPublishTargetSafe(top, abs, "file");
+  const dir = path.dirname(abs);
+  fs.mkdirSync(dir, { recursive: true });
+  assertPublishTargetSafe(top, abs, "file");
+  const stage = path.join(
+    dir,
+    `.${path.basename(abs)}.bkit-stage-${process.pid}-${randomBytes(6).toString("hex")}`,
+  );
+  try {
+    if ("srcFile" in content) {
+      fs.copyFileSync(content.srcFile, stage, fs.constants.COPYFILE_EXCL);
+    } else {
+      fs.writeFileSync(stage, content.bytes, { flag: "wx" });
+    }
+    assertPublishTargetSafe(top, abs, "file");
+    fs.renameSync(stage, abs);
+  } finally {
+    fs.rmSync(stage, { force: true });
   }
 }
 
+function compatPublishLockPath(top: string, log: string): string {
+  const key = createHash("sha256").update(resolvePreservingLeaf(log)).digest("hex");
+  const outbox = outboxRoot(top);
+  const outboxStat = outbox !== null ? fs.lstatSync(outbox, { throwIfNoEntry: false }) : undefined;
+  const usableOutbox =
+    outbox !== null && (outboxStat === undefined || outboxStat.isDirectory()) ? outbox : null;
+  return usableOutbox !== null
+    ? path.join(usableOutbox, "compat-locks", `${key}.bkit-lock`)
+    : path.join(os.tmpdir(), `bkit-compat-${key}.bkit-lock`);
+}
+
+function publishCompatViews(
+  top: string,
+  log: string,
+  execLog: string,
+  execReports: string,
+  inventoried: readonly InventoryReport[],
+): void {
+  const absLog = path.resolve(log);
+  const compatReports = `${absLog}.reports`;
+  assertPublishTargetSafe(top, absLog, "file");
+  assertPublishTargetSafe(top, compatReports, "dir");
+
+  withExclusiveFileLock(compatPublishLockPath(top, absLog), absLog, () => {
+    assertPublishTargetSafe(top, absLog, "file");
+    assertPublishTargetSafe(top, compatReports, "dir");
+    const parentDir = path.dirname(absLog);
+    fs.mkdirSync(parentDir, { recursive: true });
+
+    const suffix = `${process.pid}-${randomBytes(6).toString("hex")}`;
+    const stagedReports = path.join(
+      parentDir,
+      `.${path.basename(compatReports)}.bkit-stage-${suffix}`,
+    );
+    let oldReports: string | null = null;
+    try {
+      fs.mkdirSync(stagedReports, { mode: 0o755 });
+      for (const rep of inventoried) {
+        const dest = path.join(stagedReports, ...rep.rel.split("/"));
+        fs.mkdirSync(path.dirname(dest), { recursive: true });
+        fs.copyFileSync(
+          path.join(execReports, ...rep.rel.split("/")),
+          dest,
+          fs.constants.COPYFILE_EXCL,
+        );
+      }
+
+      publishSafeFile(top, absLog, { srcFile: execLog });
+
+      for (let attempt = 0; attempt < 5; attempt++) {
+        assertPublishTargetSafe(top, compatReports, "dir");
+        const existing = fs.lstatSync(compatReports, { throwIfNoEntry: false });
+        if (existing !== undefined) {
+          oldReports = path.join(
+            parentDir,
+            `.${path.basename(compatReports)}.bkit-old-${suffix}-${attempt}`,
+          );
+          try {
+            fs.renameSync(compatReports, oldReports);
+          } catch (err) {
+            if ((err as NodeJS.ErrnoException).code === "ENOENT") {
+              oldReports = null;
+            } else {
+              throw err;
+            }
+          }
+        }
+        try {
+          fs.renameSync(stagedReports, compatReports);
+          break;
+        } catch (err) {
+          const code = (err as NodeJS.ErrnoException).code;
+          if ((code === "ENOTEMPTY" || code === "EEXIST") && attempt < 4) {
+            if (oldReports !== null) {
+              fs.rmSync(oldReports, { recursive: true, force: true });
+              oldReports = null;
+            }
+            continue;
+          }
+          throw err;
+        }
+      }
+    } finally {
+      fs.rmSync(stagedReports, { recursive: true, force: true });
+      if (oldReports !== null) {
+        fs.rmSync(oldReports, { recursive: true, force: true });
+      }
+    }
+  });
+}
+
 /**
  * Append one `test-run` row to `file`. `run` numbers this step's test-run rows in the
  * workflow's active run (since its last workflow-started row), this one included, so a
@@ -2772,10 +2977,17 @@ export const testsCommand: CommandSpec = {
               "The local gate was not run.",
               "",
             ].join("\n");
-            for (const dest of new Set([artifact, logArg])) {
-              const out = path.resolve(ctx.cwd, dest);
-              fs.mkdirSync(path.dirname(out), { recursive: true });
-              fs.writeFileSync(out, text);
+            const ciTop = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+            const ciBytes = Buffer.from(text, "utf8");
+            try {
+              const targets = [...new Set([artifact, logArg])].map((dest) =>
+                path.resolve(ctx.cwd, dest),
+              );
+              for (const out of targets) assertPublishTargetSafe(ciTop, out, "file");
+              for (const out of targets) publishSafeFile(ciTop, out, { bytes: ciBytes });
+            } catch (err) {
+              ctx.log(`--artifact ${artifact}: ${(err as Error).message}`);
+              return EXIT_ARTIFACT_STEP;
             }
             const evidence = {
               gate: null,
@@ -2896,8 +3108,7 @@ export const testsCommand: CommandSpec = {
         if (scoped !== null && changed.length === 0) {
           const receipt = `Verdict: PASS\nScope: ${scope}\n\nNo gate command ran because the file selection was empty.\n`;
           try {
-            fs.mkdirSync(path.dirname(log), { recursive: true });
-            fs.writeFileSync(log, receipt);
+            publishSafeFile(top, log, { bytes: Buffer.from(receipt, "utf8") });
           } catch (err) {
             ctx.log(`--log ${logArg}: ${String(err)}`);
             return EXIT_ARTIFACT_STEP;
@@ -3053,6 +3264,15 @@ export const testsCommand: CommandSpec = {
             }
           }
 
+          const compatReportsRoot = `${log}.reports`;
+          let logPublishFailed: string | null = null;
+          try {
+            assertPublishTargetSafe(top, log, "file");
+            assertPublishTargetSafe(top, compatReportsRoot, "dir");
+          } catch (err) {
+            logPublishFailed = (err as Error).message;
+          }
+
           let clamp: ClampRecord | null = null;
           let artifactFailed: string | null = null;
           let stagedArtifactBuf: Buffer | null = null;
@@ -3061,6 +3281,8 @@ export const testsCommand: CommandSpec = {
           let stagedClampSha: string | null = null;
           if (artifact !== undefined && artifactFull !== null) {
             try {
+              assertPublishTargetSafe(top, artifactFull, "file");
+              if (clampLogFull !== null) assertPublishTargetSafe(top, clampLogFull, "file");
               const stagedArtifact = path.join(execDir, "artifact.md");
               fs.copyFileSync(execLog, stagedArtifact);
               clamp = clampFile(stagedArtifact, "debug-evidence", artifact, {
@@ -3088,8 +3310,8 @@ export const testsCommand: CommandSpec = {
             repoRel: checkoutRelPath(top, log),
             resolvedPath: log,
             preExisted: logPreExisted,
-            sha256: execLogSha,
-            bytes: execLogBuf.byteLength,
+            sha256: logPublishFailed === null ? execLogSha : null,
+            bytes: logPublishFailed === null ? execLogBuf.byteLength : null,
           };
           const artifactOutput: OutputProvenance | null =
             artifactFull === null
@@ -3111,7 +3333,6 @@ export const testsCommand: CommandSpec = {
                   sha256: stagedClampSha,
                   bytes: stagedClampBuf?.byteLength ?? null,
                 };
-          const compatReportsRoot = `${log}.reports`;
           const reportEntries = inventoried.map((rep) => {
             const compatPath = path.join(compatReportsRoot, ...rep.rel.split("/"));
             return {
@@ -3123,8 +3344,8 @@ export const testsCommand: CommandSpec = {
                 repoRel: checkoutRelPath(top, compatPath),
                 resolvedPath: compatPath,
                 preExisted: existedInSnapshot(top, tested, compatPath),
-                sha256: rep.sha256,
-                bytes: rep.bytes,
+                sha256: logPublishFailed === null ? rep.sha256 : null,
+                bytes: logPublishFailed === null ? rep.bytes : null,
               },
               failures: rep.failures,
             };
@@ -3269,13 +3490,12 @@ export const testsCommand: CommandSpec = {
                 });
 
           // Publish compatibility views only after private sealing and formal row publication complete.
-          fs.mkdirSync(path.dirname(log), { recursive: true });
-          fs.copyFileSync(execLog, log);
-          const compatReports = freshReportDir(log);
-          for (const rep of inventoried) {
-            const dest = path.join(compatReports, ...rep.rel.split("/"));
-            fs.mkdirSync(path.dirname(dest), { recursive: true });
-            fs.copyFileSync(path.join(execReports, ...rep.rel.split("/")), dest);
+          if (logPublishFailed === null) {
+            try {
+              publishCompatViews(top, log, execLog, execReports, inventoried);
+            } catch (err) {
+              logPublishFailed = (err as Error).message;
+            }
           }
 
           if (
@@ -3283,15 +3503,15 @@ export const testsCommand: CommandSpec = {
             artifactFull !== null &&
             artifactFailed === null &&
             stagedArtifactBuf !== null &&
+            stagedClampBuf !== null &&
             clamp !== null
           ) {
             try {
-              fs.mkdirSync(path.dirname(artifactFull), { recursive: true });
-              fs.writeFileSync(artifactFull, stagedArtifactBuf);
               const clampLog = clampLogPath(ctx.cwd, fid!, step!, attempt);
-              fs.mkdirSync(path.dirname(clampLog), { recursive: true });
-              fs.writeFileSync(clampLog, "");
-              appendRecord(clampLog, clamp);
+              assertPublishTargetSafe(top, artifactFull, "file");
+              assertPublishTargetSafe(top, clampLog, "file");
+              publishSafeFile(top, artifactFull, { bytes: stagedArtifactBuf });
+              publishSafeFile(top, clampLog, { bytes: stagedClampBuf });
             } catch (err) {
               clamp = null;
               artifactFailed = (err as Error).message;
@@ -3307,12 +3527,16 @@ export const testsCommand: CommandSpec = {
             failures,
             reports: `${logArg}.reports`,
             log: logArg,
-            logBytes: fs.statSync(log).size,
+            logBytes: execLogBuf.byteLength,
             artifact: artifact ?? null,
             clamp,
             row,
             lockHolder,
           });
+          if (logPublishFailed !== null) {
+            ctx.log(`--log ${logArg}: ${logPublishFailed}`);
+            return EXIT_ARTIFACT_STEP;
+          }
           if (artifactFailed !== null) {
             ctx.log(`--artifact ${artifact}: ${artifactFailed}`);
             return EXIT_ARTIFACT_STEP;
diff --git a/DETAILS.md b/DETAILS.md
index ee99c8354..7e6876ffb 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2126 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2127 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>248 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 8d76ca1d3..5c4b03083 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -541,6 +541,7 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
             if (changes === null)
                 return "unverified";
             const provenByRel = new Map();
+            const priorOnlyRels = new Set();
             if (capture.manifest !== null) {
                 const prior = readPriorDiagOutputs(outbox, capture.manifest.id, warn);
                 if (!prior.ok)
@@ -560,8 +561,10 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
                     provenByRel.set(rel, outProv);
                 }
                 for (const [rel, outProv] of prior.outputs) {
-                    if (!provenByRel.has(rel))
+                    if (!provenByRel.has(rel)) {
                         provenByRel.set(rel, outProv);
+                        priorOnlyRels.add(rel);
+                    }
                 }
                 // Validate every recorded checkout-relative output directly, including paths filtered out of changedBetween.
                 for (const [rel, outProv] of provenByRel) {
@@ -573,6 +576,13 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
                         }
                         continue;
                     }
+                    if (priorOnlyRels.has(rel) &&
+                        outProv.preExisted === false &&
+                        git(top, ["--literal-pathspecs", "ls-tree", "-z", sourceCommit, "--", rel]) === "" &&
+                        fs.lstatSync(path.resolve(top, ...rel.split("/")), { throwIfNoEntry: false }) ===
+                            undefined) {
+                        continue;
+                    }
                     if (!verifyProvenanceOutput(top, sourceCommit, outProv, warn))
                         return "changed";
                 }
@@ -637,7 +647,7 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
     const dir = fs.mkdtempSync(path.join(diagParent, outbox !== null ? "diag-" : `${path.basename(gateLog)}.diagnostic-`));
     for (const [index, file] of files.entries()) {
         const sameCase = (original, candidate) => candidate.name === original.name &&
-            (original.classname === null || candidate.classname === original.classname) &&
+            candidate.classname === original.classname &&
             (original.file === null || safeRelative(original.file) === file) &&
             (candidate.file === null ? original.file === null : safeRelative(candidate.file) === file);
         const output = path.join(dir, `${index}.log`);
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index c3b4361cc..1a29105e0 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -33,8 +33,8 @@ import { FILE_FLAG, GROUP_FLAG, WORKFLOW_FLAG, positiveInt, readStatusRows, read
 import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEngineAppendedGroupTitle, parsePlanBlocks, reuseInventory, spanValue, supersessionInventory, } from "./plan-blocks.js";
 import { writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
-import { FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
-import { appendRecord, clampFile } from "./context.js";
+import { FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, resolvePreservingLeaf, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
+import { clampFile } from "./context.js";
 import { minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runWithReceipt } from "../ci/push-gate.js";
 import { testsBaseVerb } from "./tests-base.js";
@@ -134,13 +134,6 @@ function newestPass(top, file, workflow, steps, log) {
 }
 /** The scope string the status rows record: the package runner plus the script name. */
 export const gateScope = (gate) => scriptCommand(gate).join(" ");
-/** `{log}.reports`, emptied: a previous attempt's reports never count toward this one. */
-function freshReportDir(log) {
-    const dir = `${log}.reports`;
-    fs.rmSync(dir, { recursive: true, force: true });
-    fs.mkdirSync(dir, { recursive: true });
-    return dir;
-}
 const tailLines = (file, n) => fs
     .readFileSync(file, "utf-8")
     .replace(/\r?\n$/, "")
@@ -185,33 +178,214 @@ function isPidDead(pid) {
         return e.code === "ESRCH";
     }
 }
-function withStatusAppendLock(statusFile, fn) {
-    const lockPath = `${statusFile}.bkit-lock`;
+function readLockText(lockPath) {
+    try {
+        return fs.readFileSync(lockPath, "utf8");
+    }
+    catch (e) {
+        if (e.code === "ENOENT")
+            return null;
+        throw e;
+    }
+}
+function withExclusiveFileLock(lockPath, targetLabel, fn) {
     fs.mkdirSync(path.dirname(lockPath), { recursive: true });
+    const token = randomBytes(16).toString("hex");
+    const ownBody = `${process.pid} ${token}\n`;
     const deadline = Date.now() + 5000;
     const wait = new Int32Array(new SharedArrayBuffer(4));
-    let acquired = false;
-    while (Date.now() < deadline) {
-        if (createExclusive(lockPath, `${process.pid}\n`)) {
-            acquired = true;
-            break;
-        }
+    while (!createExclusive(lockPath, ownBody)) {
+        let disappeared = false;
         if (fs.statSync(lockPath, { throwIfNoEntry: false })?.isFile()) {
-            const text = fs.existsSync(lockPath) ? fs.readFileSync(lockPath, "utf8").trim() : "";
-            const ownerPid = Number.parseInt(text, 10);
-            if (Number.isInteger(ownerPid) && ownerPid > 0 && isPidDead(ownerPid)) {
-                fs.rmSync(lockPath, { force: true });
+            const raw = readLockText(lockPath);
+            if (raw === null) {
+                disappeared = true;
             }
+            else {
+                const [pidToken] = raw.trim().split(/\s+/);
+                const ownerPid = pidToken !== undefined && /^[0-9]+$/.test(pidToken)
+                    ? Number.parseInt(pidToken, 10)
+                    : Number.NaN;
+                if (Number.isInteger(ownerPid) && ownerPid > 0 && isPidDead(ownerPid)) {
+                    if (readLockText(lockPath) === raw) {
+                        fs.rmSync(lockPath, { force: true });
+                        disappeared = true;
+                    }
+                }
+            }
+        }
+        if (Date.now() >= deadline) {
+            if (disappeared && createExclusive(lockPath, ownBody))
+                break;
+            const holder = readLockText(lockPath)?.trim() || "unknown";
+            throw new Error(`status target ${targetLabel} is locked by another writer (${holder}); if that process is gone, remove ${lockPath}`);
         }
-        Atomics.wait(wait, 0, 0, 10);
+        if (!disappeared)
+            Atomics.wait(wait, 0, 0, 10);
     }
     try {
         return fn();
     }
     finally {
-        if (acquired)
+        if (readLockText(lockPath) === ownBody) {
             fs.rmSync(lockPath, { force: true });
+        }
+    }
+}
+function withStatusAppendLock(statusFile, fn) {
+    return withExclusiveFileLock(`${statusFile}.bkit-lock`, statusFile, fn);
+}
+function checkoutRelativeForContainment(top, absTarget) {
+    const resolvedTop = path.resolve(top);
+    const direct = path.relative(resolvedTop, absTarget);
+    if (direct === "" ||
+        (direct !== ".." && !direct.startsWith(`..${path.sep}`) && !path.isAbsolute(direct))) {
+        return direct.split(path.sep).join("/");
     }
+    if (!fs.lstatSync(resolvedTop, { throwIfNoEntry: false }))
+        return null;
+    const realTop = fs.realpathSync(resolvedTop);
+    const parsed = path.parse(absTarget);
+    const rest = absTarget.slice(parsed.root.length).split(path.sep).filter(Boolean);
+    let prefix = parsed.root;
+    for (let i = 0; i < rest.length; i++) {
+        prefix = path.join(prefix, rest[i]);
+        if (!fs.lstatSync(prefix, { throwIfNoEntry: false }))
+            break;
+        try {
+            if (fs.realpathSync(prefix) === realTop) {
+                return rest.slice(i + 1).join("/");
+            }
+        }
+        catch {
+            return null;
+        }
+    }
+    return null;
+}
+function assertPublishTargetSafe(top, targetPath, kind) {
+    const abs = path.resolve(targetPath);
+    const leafStat = fs.lstatSync(abs, { throwIfNoEntry: false });
+    if (leafStat !== undefined) {
+        if (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory()) {
+            throw new Error(`refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${targetPath}`);
+        }
+    }
+    const rel = checkoutRelativeForContainment(top, abs);
+    if (rel !== null) {
+        if (rel === "") {
+            throw new Error(`refusing to overwrite checkout root at ${targetPath}`);
+        }
+        const realTop = fs.lstatSync(top, { throwIfNoEntry: false })
+            ? fs.realpathSync(top)
+            : path.resolve(top);
+        const parts = rel.split("/");
+        let cur = realTop;
+        for (const seg of parts.slice(0, -1)) {
+            cur = path.join(cur, seg);
+            const st = fs.lstatSync(cur, { throwIfNoEntry: false });
+            if (st !== undefined && !st.isDirectory()) {
+                throw new Error(`refusing to traverse symlinked directory inside checkout for ${targetPath}`);
+            }
+        }
+        const expected = path.join(realTop, ...parts);
+        if (resolvePreservingLeaf(abs) !== expected) {
+            throw new Error(`refusing to traverse symlinked ancestor inside checkout for ${targetPath}`);
+        }
+    }
+}
+function publishSafeFile(top, destPath, content) {
+    const abs = path.resolve(destPath);
+    assertPublishTargetSafe(top, abs, "file");
+    const dir = path.dirname(abs);
+    fs.mkdirSync(dir, { recursive: true });
+    assertPublishTargetSafe(top, abs, "file");
+    const stage = path.join(dir, `.${path.basename(abs)}.bkit-stage-${process.pid}-${randomBytes(6).toString("hex")}`);
+    try {
+        if ("srcFile" in content) {
+            fs.copyFileSync(content.srcFile, stage, fs.constants.COPYFILE_EXCL);
+        }
+        else {
+            fs.writeFileSync(stage, content.bytes, { flag: "wx" });
+        }
+        assertPublishTargetSafe(top, abs, "file");
+        fs.renameSync(stage, abs);
+    }
+    finally {
+        fs.rmSync(stage, { force: true });
+    }
+}
+function compatPublishLockPath(top, log) {
+    const key = createHash("sha256").update(resolvePreservingLeaf(log)).digest("hex");
+    const outbox = outboxRoot(top);
+    const outboxStat = outbox !== null ? fs.lstatSync(outbox, { throwIfNoEntry: false }) : undefined;
+    const usableOutbox = outbox !== null && (outboxStat === undefined || outboxStat.isDirectory()) ? outbox : null;
+    return usableOutbox !== null
+        ? path.join(usableOutbox, "compat-locks", `${key}.bkit-lock`)
+        : path.join(os.tmpdir(), `bkit-compat-${key}.bkit-lock`);
+}
+function publishCompatViews(top, log, execLog, execReports, inventoried) {
+    const absLog = path.resolve(log);
+    const compatReports = `${absLog}.reports`;
+    assertPublishTargetSafe(top, absLog, "file");
+    assertPublishTargetSafe(top, compatReports, "dir");
+    withExclusiveFileLock(compatPublishLockPath(top, absLog), absLog, () => {
+        assertPublishTargetSafe(top, absLog, "file");
+        assertPublishTargetSafe(top, compatReports, "dir");
+        const parentDir = path.dirname(absLog);
+        fs.mkdirSync(parentDir, { recursive: true });
+        const suffix = `${process.pid}-${randomBytes(6).toString("hex")}`;
+        const stagedReports = path.join(parentDir, `.${path.basename(compatReports)}.bkit-stage-${suffix}`);
+        let oldReports = null;
+        try {
+            fs.mkdirSync(stagedReports, { mode: 0o755 });
+            for (const rep of inventoried) {
+                const dest = path.join(stagedReports, ...rep.rel.split("/"));
+                fs.mkdirSync(path.dirname(dest), { recursive: true });
+                fs.copyFileSync(path.join(execReports, ...rep.rel.split("/")), dest, fs.constants.COPYFILE_EXCL);
+            }
+            publishSafeFile(top, absLog, { srcFile: execLog });
+            for (let attempt = 0; attempt < 5; attempt++) {
+                assertPublishTargetSafe(top, compatReports, "dir");
+                const existing = fs.lstatSync(compatReports, { throwIfNoEntry: false });
+                if (existing !== undefined) {
+                    oldReports = path.join(parentDir, `.${path.basename(compatReports)}.bkit-old-${suffix}-${attempt}`);
+                    try {
+                        fs.renameSync(compatReports, oldReports);
+                    }
+                    catch (err) {
+                        if (err.code === "ENOENT") {
+                            oldReports = null;
+                        }
+                        else {
+                            throw err;
+                        }
+                    }
+                }
+                try {
+                    fs.renameSync(stagedReports, compatReports);
+                    break;
+                }
+                catch (err) {
+                    const code = err.code;
+                    if ((code === "ENOTEMPTY" || code === "EEXIST") && attempt < 4) {
+                        if (oldReports !== null) {
+                            fs.rmSync(oldReports, { recursive: true, force: true });
+                            oldReports = null;
+                        }
+                        continue;
+                    }
+                    throw err;
+                }
+            }
+        }
+        finally {
+            fs.rmSync(stagedReports, { recursive: true, force: true });
+            if (oldReports !== null) {
+                fs.rmSync(oldReports, { recursive: true, force: true });
+            }
+        }
+    });
 }
 /**
  * Append one `test-run` row to `file`. `run` numbers this step's test-run rows in the
@@ -2092,10 +2266,18 @@ export const testsCommand = {
                             "The local gate was not run.",
                             "",
                         ].join("\n");
-                        for (const dest of new Set([artifact, logArg])) {
-                            const out = path.resolve(ctx.cwd, dest);
-                            fs.mkdirSync(path.dirname(out), { recursive: true });
-                            fs.writeFileSync(out, text);
+                        const ciTop = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+                        const ciBytes = Buffer.from(text, "utf8");
+                        try {
+                            const targets = [...new Set([artifact, logArg])].map((dest) => path.resolve(ctx.cwd, dest));
+                            for (const out of targets)
+                                assertPublishTargetSafe(ciTop, out, "file");
+                            for (const out of targets)
+                                publishSafeFile(ciTop, out, { bytes: ciBytes });
+                        }
+                        catch (err) {
+                            ctx.log(`--artifact ${artifact}: ${err.message}`);
+                            return EXIT_ARTIFACT_STEP;
                         }
                         const evidence = {
                             gate: null,
@@ -2202,8 +2384,7 @@ export const testsCommand = {
                 if (scoped !== null && changed.length === 0) {
                     const receipt = `Verdict: PASS\nScope: ${scope}\n\nNo gate command ran because the file selection was empty.\n`;
                     try {
-                        fs.mkdirSync(path.dirname(log), { recursive: true });
-                        fs.writeFileSync(log, receipt);
+                        publishSafeFile(top, log, { bytes: Buffer.from(receipt, "utf8") });
                     }
                     catch (err) {
                         ctx.log(`--log ${logArg}: ${String(err)}`);
@@ -2330,6 +2511,15 @@ export const testsCommand = {
                             ctx.log(`cannot inventory gate reports (${code})`);
                         }
                     }
+                    const compatReportsRoot = `${log}.reports`;
+                    let logPublishFailed = null;
+                    try {
+                        assertPublishTargetSafe(top, log, "file");
+                        assertPublishTargetSafe(top, compatReportsRoot, "dir");
+                    }
+                    catch (err) {
+                        logPublishFailed = err.message;
+                    }
                     let clamp = null;
                     let artifactFailed = null;
                     let stagedArtifactBuf = null;
@@ -2338,6 +2528,9 @@ export const testsCommand = {
                     let stagedClampSha = null;
                     if (artifact !== undefined && artifactFull !== null) {
                         try {
+                            assertPublishTargetSafe(top, artifactFull, "file");
+                            if (clampLogFull !== null)
+                                assertPublishTargetSafe(top, clampLogFull, "file");
                             const stagedArtifact = path.join(execDir, "artifact.md");
                             fs.copyFileSync(execLog, stagedArtifact);
                             clamp = clampFile(stagedArtifact, "debug-evidence", artifact, {
@@ -2365,8 +2558,8 @@ export const testsCommand = {
                         repoRel: checkoutRelPath(top, log),
                         resolvedPath: log,
                         preExisted: logPreExisted,
-                        sha256: execLogSha,
-                        bytes: execLogBuf.byteLength,
+                        sha256: logPublishFailed === null ? execLogSha : null,
+                        bytes: logPublishFailed === null ? execLogBuf.byteLength : null,
                     };
                     const artifactOutput = artifactFull === null
                         ? null
@@ -2386,7 +2579,6 @@ export const testsCommand = {
                             sha256: stagedClampSha,
                             bytes: stagedClampBuf?.byteLength ?? null,
                         };
-                    const compatReportsRoot = `${log}.reports`;
                     const reportEntries = inventoried.map((rep) => {
                         const compatPath = path.join(compatReportsRoot, ...rep.rel.split("/"));
                         return {
@@ -2398,8 +2590,8 @@ export const testsCommand = {
                                 repoRel: checkoutRelPath(top, compatPath),
                                 resolvedPath: compatPath,
                                 preExisted: existedInSnapshot(top, tested, compatPath),
-                                sha256: rep.sha256,
-                                bytes: rep.bytes,
+                                sha256: logPublishFailed === null ? rep.sha256 : null,
+                                bytes: logPublishFailed === null ? rep.bytes : null,
                             },
                             failures: rep.failures,
                         };
@@ -2532,26 +2724,26 @@ export const testsCommand = {
                             });
                         });
                     // Publish compatibility views only after private sealing and formal row publication complete.
-                    fs.mkdirSync(path.dirname(log), { recursive: true });
-                    fs.copyFileSync(execLog, log);
-                    const compatReports = freshReportDir(log);
-                    for (const rep of inventoried) {
-                        const dest = path.join(compatReports, ...rep.rel.split("/"));
-                        fs.mkdirSync(path.dirname(dest), { recursive: true });
-                        fs.copyFileSync(path.join(execReports, ...rep.rel.split("/")), dest);
+                    if (logPublishFailed === null) {
+                        try {
+                            publishCompatViews(top, log, execLog, execReports, inventoried);
+                        }
+                        catch (err) {
+                            logPublishFailed = err.message;
+                        }
                     }
                     if (artifact !== undefined &&
                         artifactFull !== null &&
                         artifactFailed === null &&
                         stagedArtifactBuf !== null &&
+                        stagedClampBuf !== null &&
                         clamp !== null) {
                         try {
-                            fs.mkdirSync(path.dirname(artifactFull), { recursive: true });
-                            fs.writeFileSync(artifactFull, stagedArtifactBuf);
                             const clampLog = clampLogPath(ctx.cwd, fid, step, attempt);
-                            fs.mkdirSync(path.dirname(clampLog), { recursive: true });
-                            fs.writeFileSync(clampLog, "");
-                            appendRecord(clampLog, clamp);
+                            assertPublishTargetSafe(top, artifactFull, "file");
+                            assertPublishTargetSafe(top, clampLog, "file");
+                            publishSafeFile(top, artifactFull, { bytes: stagedArtifactBuf });
+                            publishSafeFile(top, clampLog, { bytes: stagedClampBuf });
                         }
                         catch (err) {
                             clamp = null;
@@ -2567,12 +2759,16 @@ export const testsCommand = {
                         failures,
                         reports: `${logArg}.reports`,
                         log: logArg,
-                        logBytes: fs.statSync(log).size,
+                        logBytes: execLogBuf.byteLength,
                         artifact: artifact ?? null,
                         clamp,
                         row,
                         lockHolder,
                     });
+                    if (logPublishFailed !== null) {
+                        ctx.log(`--log ${logArg}: ${logPublishFailed}`);
+                        return EXIT_ARTIFACT_STEP;
+                    }
                     if (artifactFailed !== null) {
                         ctx.log(`--artifact ${artifact}: ${artifactFailed}`);
                         return EXIT_ARTIFACT_STEP;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 35eab7f12..9c1301e12 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2126 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2127 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>248 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
@@ -300,7 +300,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests["tests<br/>144 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>35 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>36 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>90 symbols · 1 files"]
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 3e3765316..257f79394 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -485,3 +485,5 @@
 {"schema":3,"ts":1796017991227,"firstTs":1794384383935,"updates":2,"kind":"deferral","key":"922-pre-push-load-challenge-low-bkit-core-engine-checks-tips-catalogue-ts-475","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals"},"references":["922-pre-push-load"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A repo whose hook copy predates the log block entirely (no `BKIT_PRE_PUSH_LOGGED`) gets the `pre-push-direnv` tip asking it to \"replace the log block\", a block its hook does not have, so the agent following the ask has nothing to replace","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:652: A repo whose hook copy predates the log block entirely (no `BKIT_PRE_PUSH_LOGGED`) gets the `pre-push-direnv` tip asking it to \"replace the log block\", a block its hook does not have, so the agent following the ask has nothing to replace. Done when: Either `fires` requires `BKIT_PRE_PUSH_LOGGED` in the hook, or the `ask` says to add the template's log block below `set -e` when the hook has none, or replace it when it has one; `dist/checks/tips/catalogue.js` rebuilt to match.","source":".bkit/core/engine/checks/tips/catalogue.ts:652","status":"OPEN"}
 {"schema":3,"ts":1796017991228,"firstTs":1794384383934,"updates":2,"kind":"deferral","key":"922-pre-push-load-challenge-low-bkit-core-engine-checks-tips-catalogue-ts-480","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals"},"references":["922-pre-push-load"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The `pre-push-direnv` tip goes silent for any hook that mentions `direnv exec` anywhere (a comment, or a repo extra such as `direnv exec . pnpm ...`), so a stale log block that still runs `sh \"$0\" \"$@\"` never gets the tip","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:659: The `pre-push-direnv` tip goes silent for any hook that mentions `direnv exec` anywhere (a comment, or a repo extra such as `direnv exec . pnpm ...`), so a stale log block that still runs `sh \"$0\" \"$@\"` never gets the tip. Done when: `fires` matches the inner-run line itself (e.g. `direnv exec . sh \"$0\"`) rather than the bare substring `direnv exec`, in `.bkit/core/engine/checks/tips/catalogue.ts` and the rebuilt `dist/checks/tips/catalogue.js`, and bkit's own repo still does not fire it.","source":".bkit/core/engine/checks/tips/catalogue.ts:659","status":"OPEN"}
 {"schema":3,"ts":1796017991229,"firstTs":1794458052291,"updates":2,"kind":"deferral","key":"922-pre-push-load-challenge-low-bkit-core-engine-checks-after-github-ts-358","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals"},"references":["922-pre-push-load"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"On every push, `bkit check` runs after the hook has unset `BKIT_GH_TOKEN`, so `ghAsEngine` falls back to the shell's `GH_TOKEN` or the `gh` keyring and `buildGithubProjectTokenScopeAdvisory` probes the wrong token: a `GH_TOKEN` without the `project` scope prints \"Give `BKIT_GH_TOKEN` Projects read & write\" into `tmp/pre-push.log` although the PAT is fine, and an agent reading the log rotates a working token. Only the `gh-mcp` advisory got the `BKIT_PRE_PUSH_LOGGED` skip","description":"LOW build challenge finding at .bkit/core/engine/checks/after/github.ts:369: On every push, `bkit check` runs after the hook has unset `BKIT_GH_TOKEN`, so `ghAsEngine` falls back to the shell's `GH_TOKEN` or the `gh` keyring and `buildGithubProjectTokenScopeAdvisory` probes the wrong token: a `GH_TOKEN` without the `project` scope prints \"Give `BKIT_GH_TOKEN` Projects read & write\" into `tmp/pre-push.log` although the PAT is fine, and an agent reading the log rotates a working token. Only the `gh-mcp` advisory got the `BKIT_PRE_PUSH_LOGGED` skip. Done when: `buildGithubProjectTokenScopeAdvisory` returns `null` when `BKIT_PRE_PUSH_LOGGED` is set (beside its `isCloudOrCi()` short-circuit), the same as `detectGhMcpToken`'s call site in `runPostInstallCheck`, and `dist/checks/after/github.js` is rebuilt; no other `bkit check` advisory names `BKIT_GH_TOKEN` while that token is unset on purpose.","source":".bkit/core/engine/checks/after/github.ts:369","status":"OPEN"}
+{"schema":3,"ts":1796116024116,"firstTs":1796116024116,"updates":1,"kind":"deferral","key":"1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-junit-ts-213","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1052-helper-timers-build"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`resolvePreservingLeaf` throws an uncaught `ENOENT` when an existing ancestor directory of a target path is a dangling symlink","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/junit.ts:213: `resolvePreservingLeaf` throws an uncaught `ENOENT` when an existing ancestor directory of a target path is a dangling symlink. Done when: `resolvePreservingLeaf` in `.bkit/core/engine/commands/workflow/junit.ts` handles `ENOENT` from `fs.realpathSync(cur)` when an existing ancestor `cur` is a dangling symlink (walking up to the nearest resolvable ancestor or returning `abs`), so `bkit tests base --diagnose` exits 0 with `verdict: \"unknown\"` instead of throwing an uncaught error (matching `.bkit/core/.bkit/cli.md` § `tests` and `docs/security.md` § Input validation).","source":".bkit/core/engine/commands/workflow/junit.ts:213","status":"OPEN"}
+{"schema":3,"ts":1796116024117,"firstTs":1796116024117,"updates":1,"kind":"deferral","key":"1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-ts-2490","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1052-helper-timers-build"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`helperSnapshot` accepts pre-existing group/world-writable or foreign-owned snapshot files and creates directories before validating flags","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/tests.ts:2490: `helperSnapshot` accepts pre-existing group/world-writable or foreign-owned snapshot files and creates directories before validating flags. Done when: `tests progress` validates `--who`, `--checkout`, `--invocation`, and `--budget-ms` before calling `fs.mkdirSync`, and `helperSnapshot` in `.bkit/core/engine/commands/workflow/tests.ts` refuses any pre-existing snapshot file whose POSIX mode has group/world write bits (`(stat.mode & 0o022) !== 0`) or whose `stat.uid` differs from `process.getuid()` (keeping existing owner `0o644` and `0o600` snapshot tests passing, per `docs/security.md` § Shell-Edit Inspection and `docs/data-schema.md` § Private outbox records), and rebuild `dist/commands/workflow/tests.js` to match.","source":".bkit/core/engine/commands/workflow/tests.ts:2490","status":"OPEN"}
