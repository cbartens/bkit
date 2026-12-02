diff --git a/.bkit/core/engine/commands/workflow/junit.test.ts b/.bkit/core/engine/commands/workflow/junit.test.ts
index 310b6cfe5..149e9b22a 100644
--- a/.bkit/core/engine/commands/workflow/junit.test.ts
+++ b/.bkit/core/engine/commands/workflow/junit.test.ts
@@ -249,4 +249,107 @@ describe("JUnit report symlink containment", () => {
     );
     expect(checkoutRelPath(top, top)).toBeNull();
   });
+
+  it("reportFailures skips live and dangling symlinked xml files while preserving recursive order", async () => {
+    const { inventoryJunitReports } = await import("./junit");
+    const root = fs.realpathSync(tmp());
+    const externalDir = path.join(root, "external");
+    fs.mkdirSync(path.join(externalDir, "sub"), { recursive: true });
+    fs.writeFileSync(
+      path.join(externalDir, "secret-leaf.xml"),
+      report('<testcase name="leaked-leaf"><failure message="secret"/></testcase>'),
+    );
+    fs.writeFileSync(
+      path.join(externalDir, "sub", "secret-sub.xml"),
+      report('<testcase name="leaked-subdir"><failure message="secret"/></testcase>'),
+    );
+
+    const liveOnlyDir = path.join(root, "live-only");
+    fs.mkdirSync(liveOnlyDir, { recursive: true });
+    fs.writeFileSync(
+      path.join(liveOnlyDir, "real.xml"),
+      report('<testcase name="real-fail"><failure message="boom"/></testcase>'),
+    );
+    fs.symlinkSync(
+      path.join(externalDir, "secret-leaf.xml"),
+      path.join(liveOnlyDir, "live-leaf.xml"),
+    );
+    fs.symlinkSync(path.join(liveOnlyDir, "real.xml"), path.join(liveOnlyDir, "intra-leaf.xml"));
+
+    const reportsDir = path.join(root, "reports");
+    fs.mkdirSync(path.join(reportsDir, "a-nested"), { recursive: true });
+    fs.writeFileSync(
+      path.join(reportsDir, "z-root.xml"),
+      report('<testcase name="root-fail"><failure message="root"/></testcase>'),
+    );
+    fs.writeFileSync(
+      path.join(reportsDir, "a-nested", "child.xml"),
+      report('<testcase name="nested-error"><error message="nested"/></testcase>'),
+    );
+    fs.writeFileSync(
+      path.join(reportsDir, "a-nested", "passing.xml"),
+      report('<testcase name="nested-pass"/>'),
+    );
+    fs.symlinkSync(
+      path.join(externalDir, "missing-root.xml"),
+      path.join(reportsDir, "dangling-root.xml"),
+    );
+    fs.symlinkSync(
+      path.join(externalDir, "missing-child.xml"),
+      path.join(reportsDir, "a-nested", "dangling-child.xml"),
+    );
+    fs.symlinkSync(
+      path.join(externalDir, "secret-leaf.xml"),
+      path.join(reportsDir, "live-leaf.xml"),
+    );
+    fs.symlinkSync(path.join(reportsDir, "z-root.xml"), path.join(reportsDir, "intra-leaf.xml"));
+    fs.symlinkSync(path.join(externalDir, "sub"), path.join(reportsDir, "linked-sub"), "dir");
+
+    expect(reportFailures(liveOnlyDir)?.map((c) => c.name)).toEqual(["real-fail"]);
+
+    const found = reportFailures(reportsDir);
+    expect(found?.map((c) => [c.name, c.state])).toEqual([
+      ["root-fail", "failure"],
+      ["nested-error", "error"],
+    ]);
+
+    const inventoried = inventoryJunitReports(reportsDir);
+    expect(inventoried.map((entry) => entry.rel)).toEqual([
+      "a-nested/child.xml",
+      "a-nested/passing.xml",
+      "z-root.xml",
+    ]);
+    expect(inventoried.flatMap((entry) => entry.failures)).toHaveLength(2);
+
+    const linksOnlyDir = path.join(root, "links-only");
+    fs.mkdirSync(linksOnlyDir, { recursive: true });
+    fs.symlinkSync(
+      path.join(externalDir, "secret-leaf.xml"),
+      path.join(linksOnlyDir, "live-leaf.xml"),
+    );
+    fs.symlinkSync(
+      path.join(externalDir, "missing.xml"),
+      path.join(linksOnlyDir, "dangling-leaf.xml"),
+    );
+    fs.symlinkSync(path.join(externalDir, "sub"), path.join(linksOnlyDir, "linked-sub"), "dir");
+    expect(reportFailures(linksOnlyDir)).toBeNull();
+
+    const cleanPlusLinksDir = path.join(root, "clean-plus-links");
+    fs.mkdirSync(cleanPlusLinksDir, { recursive: true });
+    fs.writeFileSync(path.join(cleanPlusLinksDir, "ok.xml"), report('<testcase name="ok"/>'));
+    fs.symlinkSync(
+      path.join(externalDir, "secret-leaf.xml"),
+      path.join(cleanPlusLinksDir, "live-leaf.xml"),
+    );
+    fs.symlinkSync(
+      path.join(externalDir, "missing.xml"),
+      path.join(cleanPlusLinksDir, "dangling-leaf.xml"),
+    );
+    expect(reportFailures(cleanPlusLinksDir)).toEqual([]);
+
+    const reportsDirSymlink = path.join(root, "reports-dir-symlink");
+    fs.symlinkSync(reportsDir, reportsDirSymlink, "dir");
+    expect(reportFailures(reportsDirSymlink)).toBeNull();
+    expect(reportFailures(path.join(root, "nonexistent-reports-dir"))).toBeNull();
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/junit.ts b/.bkit/core/engine/commands/workflow/junit.ts
index 39ab8e167..dd97d6727 100644
--- a/.bkit/core/engine/commands/workflow/junit.ts
+++ b/.bkit/core/engine/commands/workflow/junit.ts
@@ -114,9 +114,28 @@ export function runGateUnderLock(
  * none, null when there is no report. Preserves recursive enumeration order.
  */
 export function reportFailures(dir: string): JunitCase[] | null {
-  const xml = (fs.readdirSync(dir, { recursive: true }) as string[]).filter(
-    (f) => f.endsWith(".xml") && fs.statSync(path.join(dir, f)).isFile(),
-  );
+  const dirStat = fs.lstatSync(dir, { throwIfNoEntry: false });
+  if (!dirStat?.isDirectory()) return null;
+  const realDir = fs.realpathSync(dir);
+  const xml = (fs.readdirSync(dir, { recursive: true }) as string[]).filter((f) => {
+    if (!f.endsWith(".xml")) return false;
+    const relSegments = f.split(path.sep).filter(Boolean);
+    if (relSegments.length === 0 || relSegments.includes(".") || relSegments.includes("..")) {
+      return false;
+    }
+    let cur = dir;
+    for (const seg of relSegments.slice(0, -1)) {
+      cur = path.join(cur, seg);
+      if (!fs.lstatSync(cur, { throwIfNoEntry: false })?.isDirectory()) return false;
+    }
+    const full = path.join(dir, ...relSegments);
+    if (!fs.lstatSync(full, { throwIfNoEntry: false })?.isFile()) return false;
+    try {
+      return fs.realpathSync(full) === path.join(realDir, ...relSegments);
+    } catch {
+      return false;
+    }
+  });
   if (xml.length === 0) return null;
   return xml
     .flatMap((f) => parseJunit(fs.readFileSync(path.join(dir, f), "utf-8")))
diff --git a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
index 0341740ed..3fab65611 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
@@ -3394,3 +3394,519 @@ describe("group 3 symlinked checkout alias and --out containment", () => {
     });
   });
 });
+
+describe("group 4 symlinked status file and base rerun log containment", () => {
+  let g4SpecSeq = 0;
+
+  function statusContainmentFixture(seedStatus: string) {
+    const f = producerFixture({
+      "tests/a.test.ts": spec({ x: "pass" }),
+      "tracked-status-victim.jsonl": seedStatus,
+    });
+    const pkg = JSON.parse(fs.readFileSync(path.join(f.cwd, "package.json"), "utf8")) as {
+      scripts: Record<string, string>;
+    };
+    pkg.scripts["bkit:gate:changed"] = "node formal-gate.mjs";
+    write(f.cwd, "package.json", JSON.stringify(pkg));
+    write(f.cwd, "tracked-status-victim.jsonl", seedStatus);
+    git(f.cwd, "add", "-A");
+    git(f.cwd, "commit", "-q", "-m", "add-gate-changed-and-tracked-status");
+    return f;
+  }
+
+  async function runTestsVerbAt(
+    f: ProducerFixture,
+    invokeCwd: string,
+    gateSpec: GateRunSpec,
+    argv: string[],
+  ) {
+    g4SpecSeq += 1;
+    const specFile = path.join(f.root, `g4-gate-spec-${g4SpecSeq}.json`);
+    fs.writeFileSync(specFile, JSON.stringify(gateSpec));
+    vi.stubEnv("BKIT_GATE_SPEC_FILE", specFile);
+    return await bkit(invokeCwd, "tests", "run", ...argv);
+  }
+
+  async function runStatusExpectingRejection(
+    f: ProducerFixture,
+    invokeCwd: string,
+    gateSpec: GateRunSpec,
+    argv: string[],
+  ): Promise<boolean> {
+    try {
+      const res = await runTestsVerbAt(f, invokeCwd, gateSpec, argv);
+      return res.code !== 0;
+    } catch {
+      return true;
+    }
+  }
+
+  it("refuses to append to symlinked status file targets during tests run", async () => {
+    const seedStatus = `${[
+      {
+        type: "runtime-resolved",
+        workflow: "build",
+        at: "2026-11-09T00:00:00Z",
+        runtime: "LOCAL",
+        runtimeWorktrees: true,
+        runtimeDevPushes: true,
+        runtimeGithubCli: false,
+        runtimeGithubCliExit: 1,
+        runtimeGithubCliErr: "e",
+      },
+      { type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" },
+    ]
+      .map((row) => JSON.stringify(row))
+      .join("\n")}\n`;
+
+    const f = statusContainmentFixture(seedStatus);
+
+    const extLeafVictim = path.join(f.root, "ext-leaf-status.jsonl");
+    const extAncestorDir = path.join(f.root, "ext-ancestor-status-dir");
+    const extAncestorVictim = path.join(extAncestorDir, "status.jsonl");
+    const extOutsideVictim = path.join(f.root, "ext-outside-status.jsonl");
+    fs.mkdirSync(extAncestorDir, { recursive: true });
+    fs.writeFileSync(extLeafVictim, seedStatus);
+    fs.writeFileSync(extAncestorVictim, seedStatus);
+    fs.writeFileSync(extOutsideVictim, seedStatus);
+
+    const ciSelection = {
+      mode: "ci",
+      provider: "github",
+      repo: "acme/widgets",
+      runId: "123",
+      runAttempt: 2,
+      runUrl: "https://github.com/acme/widgets/actions/runs/123/attempts/2",
+      workflowId: "456",
+      workflowPath: ".github/workflows/ci.yml",
+      headBranch: "feat",
+      headSha: f.base,
+      conclusion: "failure",
+      redTiers: ["unit"],
+      via: "prompt-run",
+    };
+    const ciSeedStatus = `${[
+      { type: "workflow-started", workflow: "debug", at: "2026-11-09T00:00:00Z" },
+      {
+        type: "workflow-meta",
+        workflow: "debug",
+        at: "2026-11-09T00:00:01Z",
+        ciSelection,
+        ciGeneration: 1,
+      },
+    ]
+      .map((row) => JSON.stringify(row))
+      .join("\n")}\n`;
+    const extCiVictim = path.join(f.root, "ext-ci-status.jsonl");
+    fs.writeFileSync(extCiVictim, ciSeedStatus);
+
+    const plansLogsDir = path.join(f.cwd, "docs/plans/202611/logs/1-x");
+    fs.mkdirSync(plansLogsDir, { recursive: true });
+    const leafSymRel = "docs/plans/202611/logs/1-x/sym-status.jsonl";
+    const trackedSymRel = "docs/plans/202611/logs/1-x/tracked-sym-status.jsonl";
+    const ancestorSymDirRel = "docs/plans/202611/linked-status-dir";
+    const ancestorSymRel = `${ancestorSymDirRel}/status.jsonl`;
+    const dirAsStatusRel = "docs/plans/202611/logs/1-x/dir-as-status.jsonl";
+    const ciSymRel = "docs/plans/202611/logs/1-x/sym-ci-status.jsonl";
+    const outsideSymStatus = path.join(f.root, "outside-sym-status.jsonl");
+
+    fs.symlinkSync(extLeafVictim, path.join(f.cwd, leafSymRel));
+    fs.symlinkSync(
+      path.join(f.cwd, "tracked-status-victim.jsonl"),
+      path.join(f.cwd, trackedSymRel),
+    );
+    fs.symlinkSync(extAncestorDir, path.join(f.cwd, ancestorSymDirRel), "dir");
+    fs.mkdirSync(path.join(f.cwd, dirAsStatusRel), { recursive: true });
+    fs.symlinkSync(extCiVictim, path.join(f.cwd, ciSymRel));
+    fs.symlinkSync(extOutsideVictim, outsideSymStatus);
+
+    const enteredMarker = path.join(f.root, "unsafe-status-gate-entered.txt");
+    const passSpec: GateRunSpec = {
+      exitCode: 0,
+      enteredMarker,
+      logLine: "status-symlink-gate-output",
+      reports: {
+        "gate.xml":
+          '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"/></testsuite>',
+      },
+    };
+    const localArgs = (statusArg: string, logRel: string) => [
+      "--gate=bkit:gate:static-unit",
+      "--workflow=build",
+      "--step=build-group-gate-1",
+      `--file=${statusArg}`,
+      `--log=${logRel}`,
+    ];
+
+    expect(
+      await runStatusExpectingRejection(
+        f,
+        f.cwd,
+        passSpec,
+        localArgs(leafSymRel, "evidence/sym-leaf.log"),
+      ),
+    ).toBe(true);
+    expect(fs.readFileSync(extLeafVictim, "utf8")).toBe(seedStatus);
+    expect(fs.existsSync(enteredMarker)).toBe(false);
+    expect(fs.existsSync(`${path.join(f.cwd, leafSymRel)}.bkit-lock`)).toBe(false);
+    expect(fs.existsSync(`${extLeafVictim}.bkit-lock`)).toBe(false);
+
+    expect(
+      await runStatusExpectingRejection(
+        f,
+        f.cwd,
+        passSpec,
+        localArgs(trackedSymRel, "evidence/sym-tracked.log"),
+      ),
+    ).toBe(true);
+    expect(fs.readFileSync(path.join(f.cwd, "tracked-status-victim.jsonl"), "utf8")).toBe(
+      seedStatus,
+    );
+    expect(fs.existsSync(enteredMarker)).toBe(false);
+
+    expect(
+      await runStatusExpectingRejection(
+        f,
+        f.cwd,
+        passSpec,
+        localArgs(ancestorSymRel, "evidence/sym-ancestor.log"),
+      ),
+    ).toBe(true);
+    expect(fs.readFileSync(extAncestorVictim, "utf8")).toBe(seedStatus);
+    expect(fs.existsSync(`${extAncestorVictim}.bkit-lock`)).toBe(false);
+    expect(fs.existsSync(enteredMarker)).toBe(false);
+
+    expect(
+      await runStatusExpectingRejection(
+        f,
+        f.cwd,
+        passSpec,
+        localArgs(outsideSymStatus, "evidence/sym-outside.log"),
+      ),
+    ).toBe(true);
+    expect(fs.readFileSync(extOutsideVictim, "utf8")).toBe(seedStatus);
+    expect(fs.existsSync(enteredMarker)).toBe(false);
+
+    expect(
+      await runStatusExpectingRejection(
+        f,
+        f.cwd,
+        passSpec,
+        localArgs(dirAsStatusRel, "evidence/dir-status.log"),
+      ),
+    ).toBe(true);
+    expect(fs.existsSync(enteredMarker)).toBe(false);
+
+    // Empty changed-since path also refuses symlinked --file without writing a log or test-run row.
+    expect(
+      await runStatusExpectingRejection(f, f.cwd, passSpec, [
+        ...localArgs(leafSymRel, "evidence/empty-changed.log"),
+        "--changed-since=HEAD",
+      ]),
+    ).toBe(true);
+    expect(fs.readFileSync(extLeafVictim, "utf8")).toBe(seedStatus);
+    expect(fs.existsSync(path.join(f.cwd, "evidence/empty-changed.log"))).toBe(false);
+
+    // CI round path also refuses symlinked --file without publishing artifacts or appending rows.
+    const ciArtifactRel = "docs/plans/202611/logs/1-x/ci-round-art.md";
+    expect(
+      await runStatusExpectingRejection(f, f.cwd, passSpec, [
+        "--gate=bkit:gate:static-unit",
+        "--workflow=debug",
+        "--step=debug-run-tests",
+        "--attempt=1",
+        `--file=${ciSymRel}`,
+        "--log=evidence/ci-round.log",
+        `--ci-run=${ciSelection.runId}`,
+        `--ci-url=${ciSelection.runUrl}`,
+        `--artifact=${ciArtifactRel}`,
+        "--fid=1-x",
+      ]),
+    ).toBe(true);
+    expect(fs.readFileSync(extCiVictim, "utf8")).toBe(ciSeedStatus);
+    expect(fs.existsSync(path.join(f.cwd, ciArtifactRel))).toBe(false);
+
+    // Legitimate out-of-checkout status paths, symlinked checkout aliases, and OS-level symlinks above top continue to work.
+    const cleanPassSpec: GateRunSpec = {
+      exitCode: 0,
+      logLine: "legit-status-gate-output",
+      reports: {
+        "gate.xml":
+          '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"/></testsuite>',
+      },
+    };
+    const outOfCheckoutRes = await runTestsVerbAt(
+      f,
+      f.cwd,
+      cleanPassSpec,
+      localArgs(f.status, "evidence/legit-outside.log"),
+    );
+    expect(outOfCheckoutRes.code, outOfCheckoutRes.err).toBe(0);
+    expect(statusRows(f.status).filter((r) => r.type === "test-run")).toHaveLength(1);
+
+    const aliasCwd = path.join(f.root, "repo-alias");
+    fs.symlinkSync(f.cwd, aliasCwd, "dir");
+    const legitAliasStatusRel = "docs/plans/202611/logs/1-x/legit-alias-status.jsonl";
+    write(f.cwd, legitAliasStatusRel, seedStatus);
+    const aliasRes = await runTestsVerbAt(
+      f,
+      aliasCwd,
+      cleanPassSpec,
+      localArgs(legitAliasStatusRel, "evidence/legit-alias.log"),
+    );
+    expect(aliasRes.code, aliasRes.err).toBe(0);
+    expect(
+      statusRows(path.join(f.cwd, legitAliasStatusRel)).filter((r) => r.type === "test-run"),
+    ).toHaveLength(1);
+
+    const osAliasParent = path.join(f.root, "os-alias-parent");
+    fs.symlinkSync(f.root, osAliasParent, "dir");
+    const osAliasCwd = path.join(osAliasParent, "repo");
+    const legitOsStatusRel = "docs/plans/202611/logs/1-x/legit-os-status.jsonl";
+    write(f.cwd, legitOsStatusRel, seedStatus);
+    const osAliasRes = await runTestsVerbAt(
+      f,
+      osAliasCwd,
+      cleanPassSpec,
+      localArgs(legitOsStatusRel, "evidence/legit-os.log"),
+    );
+    expect(osAliasRes.code, osAliasRes.err).toBe(0);
+    expect(
+      statusRows(path.join(f.cwd, legitOsStatusRel)).filter((r) => r.type === "test-run"),
+    ).toHaveLength(1);
+  });
+
+  async function runBaseVerbExpectingRejection(cwd: string, ...argv: string[]): Promise<boolean> {
+    try {
+      const res = await bkit(cwd, ...argv);
+      return res.code !== 0;
+    } catch {
+      return true;
+    }
+  }
+
+  function writeGateLogAndReport(baseDir: string, relLog: string, files: string[]) {
+    write(baseDir, relLog, "gate output\n");
+    const casesXml = files
+      .map(
+        (file, idx) =>
+          `<testcase file="${file}" classname="${file}" name="case-${idx}"><failure message="boom"/></testcase>`,
+      )
+      .join("");
+    write(
+      `${path.join(baseDir, relLog)}.reports`,
+      "gate.xml",
+      `<testsuite>${casesXml}</testsuite>`,
+    );
+  }
+
+  it("refuses to overwrite symlink targets under the base rerun log directory", async () => {
+    const f = producerFixture({
+      "tests/a.test.ts": spec({ "case-0": "pass" }),
+      "tests/b.test.ts": spec({ "case-1": "pass" }),
+      "tracked-base-victim.log": "KEEP_TRACKED_BASE_LOG\n",
+    });
+
+    const extBaseDir = path.join(f.root, "ext-base-dir");
+    const extBaseDirVictim0 = path.join(extBaseDir, "0.log");
+    const extLeafVictim0 = path.join(f.root, "ext-leaf-0.log");
+    const extAncestorDir = path.join(f.root, "ext-base-ancestor");
+    const extAncestorVictim0 = path.join(extAncestorDir, "gate.log.base", "0.log");
+    const extOutsideVictim0 = path.join(f.root, "ext-outside-base-0.log");
+
+    fs.mkdirSync(extBaseDir, { recursive: true });
+    fs.mkdirSync(path.dirname(extAncestorVictim0), { recursive: true });
+    fs.writeFileSync(extBaseDirVictim0, "KEEP_EXT_BASE_DIR_0\n");
+    fs.writeFileSync(extLeafVictim0, "KEEP_EXT_LEAF_0\n");
+    fs.writeFileSync(extAncestorVictim0, "KEEP_ANCESTOR_BASE_0\n");
+    fs.writeFileSync(extOutsideVictim0, "KEEP_OUTSIDE_BASE_0\n");
+
+    // 1. {log}.base under checkout is a symlink to an external directory.
+    const symDirLogRel = "docs/plans/202611/logs/1-x/symdir-gate.log";
+    writeGateLogAndReport(f.cwd, symDirLogRel, ["tests/a.test.ts"]);
+    fs.symlinkSync(extBaseDir, `${path.join(f.cwd, symDirLogRel)}.base`, "dir");
+
+    expect(
+      await runBaseVerbExpectingRejection(
+        f.cwd,
+        "tests",
+        "base",
+        `--log=${symDirLogRel}`,
+        `--file=${f.status}`,
+        "--workflow=build",
+      ),
+    ).toBe(true);
+    expect(fs.readFileSync(extBaseDirVictim0, "utf8")).toBe("KEEP_EXT_BASE_DIR_0\n");
+
+    // 2. {log}.base/0.log under checkout is a symlink to an external file.
+    const symLeaf0LogRel = "docs/plans/202611/logs/1-x/symleaf0-gate.log";
+    writeGateLogAndReport(f.cwd, symLeaf0LogRel, ["tests/a.test.ts"]);
+    const symLeaf0BaseDir = `${path.join(f.cwd, symLeaf0LogRel)}.base`;
+    fs.mkdirSync(symLeaf0BaseDir, { recursive: true });
+    fs.symlinkSync(extLeafVictim0, path.join(symLeaf0BaseDir, "0.log"));
+
+    expect(
+      await runBaseVerbExpectingRejection(
+        f.cwd,
+        "tests",
+        "base",
+        `--log=${symLeaf0LogRel}`,
+        `--file=${f.status}`,
+        "--workflow=build",
+      ),
+    ).toBe(true);
+    expect(fs.readFileSync(extLeafVictim0, "utf8")).toBe("KEEP_EXT_LEAF_0\n");
+
+    // 3. {log}.base/1.log is a symlink to a tracked file when multiple files fail.
+    const symLeaf1LogRel = "docs/plans/202611/logs/1-x/symleaf1-gate.log";
+    writeGateLogAndReport(f.cwd, symLeaf1LogRel, ["tests/a.test.ts", "tests/b.test.ts"]);
+    const symLeaf1BaseDir = `${path.join(f.cwd, symLeaf1LogRel)}.base`;
+    fs.mkdirSync(symLeaf1BaseDir, { recursive: true });
+    fs.symlinkSync(
+      path.join(f.cwd, "tracked-base-victim.log"),
+      path.join(symLeaf1BaseDir, "1.log"),
+    );
+
+    expect(
+      await runBaseVerbExpectingRejection(
+        f.cwd,
+        "tests",
+        "base",
+        `--log=${symLeaf1LogRel}`,
+        `--file=${f.status}`,
+        "--workflow=build",
+      ),
+    ).toBe(true);
+    expect(fs.readFileSync(path.join(f.cwd, "tracked-base-victim.log"), "utf8")).toBe(
+      "KEEP_TRACKED_BASE_LOG\n",
+    );
+
+    // 4. {log}.base is a regular file (non-directory) or {log}.base/0.log is a directory (non-regular file).
+    const fileAsBaseLogRel = "docs/plans/202611/logs/1-x/file-as-base.log";
+    writeGateLogAndReport(f.cwd, fileAsBaseLogRel, ["tests/a.test.ts"]);
+    fs.writeFileSync(`${path.join(f.cwd, fileAsBaseLogRel)}.base`, "NOT_A_DIR\n");
+
+    expect(
+      await runBaseVerbExpectingRejection(
+        f.cwd,
+        "tests",
+        "base",
+        `--log=${fileAsBaseLogRel}`,
+        `--file=${f.status}`,
+        "--workflow=build",
+      ),
+    ).toBe(true);
+    expect(fs.readFileSync(`${path.join(f.cwd, fileAsBaseLogRel)}.base`, "utf8")).toBe(
+      "NOT_A_DIR\n",
+    );
+
+    const dirAsZeroLogRel = "docs/plans/202611/logs/1-x/dir-as-zero.log";
+    writeGateLogAndReport(f.cwd, dirAsZeroLogRel, ["tests/a.test.ts"]);
+    fs.mkdirSync(path.join(`${path.join(f.cwd, dirAsZeroLogRel)}.base`, "0.log"), {
+      recursive: true,
+    });
+
+    expect(
+      await runBaseVerbExpectingRejection(
+        f.cwd,
+        "tests",
+        "base",
+        `--log=${dirAsZeroLogRel}`,
+        `--file=${f.status}`,
+        "--workflow=build",
+      ),
+    ).toBe(true);
+
+    // 5. Checkout-relative logDir traverses a symlinked ancestor directory inside top.
+    writeGateLogAndReport(extAncestorDir, "gate.log", ["tests/a.test.ts"]);
+    fs.symlinkSync(extAncestorDir, path.join(f.cwd, "docs/plans/202611/linked-base-dir"), "dir");
+
+    expect(
+      await runBaseVerbExpectingRejection(
+        f.cwd,
+        "tests",
+        "base",
+        "--log=docs/plans/202611/linked-base-dir/gate.log",
+        `--file=${f.status}`,
+        "--workflow=build",
+      ),
+    ).toBe(true);
+    expect(fs.readFileSync(extAncestorVictim0, "utf8")).toBe("KEEP_ANCESTOR_BASE_0\n");
+
+    // 6. Outside-checkout --log with --diagnose also refuses {log}.base/0.log symlink targets.
+    const outsideGateRel = "outside-gate.log";
+    const outsideGateFull = path.join(f.root, outsideGateRel);
+    writeGateLogAndReport(f.root, outsideGateRel, ["tests/a.test.ts"]);
+    fs.mkdirSync(`${outsideGateFull}.base`, { recursive: true });
+    fs.symlinkSync(extOutsideVictim0, path.join(`${outsideGateFull}.base`, "0.log"));
+
+    expect(
+      await runBaseVerbExpectingRejection(
+        f.cwd,
+        "tests",
+        "base",
+        `--log=${outsideGateFull}`,
+        `--file=${f.status}`,
+        "--workflow=build",
+        "--diagnose",
+      ),
+    ).toBe(true);
+    expect(fs.readFileSync(extOutsideVictim0, "utf8")).toBe("KEEP_OUTSIDE_BASE_0\n");
+
+    // 7. Legitimate OS-level symlinks above top and outbox paths continue to work.
+    const osAliasParent = path.join(f.root, "os-base-alias-parent");
+    fs.symlinkSync(f.root, osAliasParent, "dir");
+    const osAliasCwd = path.join(osAliasParent, "repo");
+    const legitGateLogRel = "docs/plans/202611/logs/1-x/legit-base-gate.log";
+    writeGateLogAndReport(f.cwd, legitGateLogRel, ["tests/a.test.ts"]);
+    const legitAliasRes = await bkit(
+      osAliasCwd,
+      "tests",
+      "base",
+      `--log=${legitGateLogRel}`,
+      `--file=${f.status}`,
+      "--workflow=build",
+    );
+    expect(legitAliasRes.code, legitAliasRes.err).toBe(0);
+    expect(legitAliasRes.json).toMatchObject({
+      verdict: "none",
+      failing: 1,
+      branch: 1,
+    });
+    expect(
+      fs.lstatSync(path.join(`${path.join(f.cwd, legitGateLogRel)}.base`, "0.log")).isFile(),
+    ).toBe(true);
+
+    const fDiag = producerFixture({ "tests/a.test.ts": spec({ "case-0": "pass" }) });
+    await runFailedGate(
+      fDiag,
+      {
+        logLine: "outbox-base-rerun-gate",
+        reports: {
+          "gate.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="case-0"><failure message="boom"/></testcase></testsuite>',
+        },
+      },
+      { log: "evidence/outbox-gate.log" },
+    );
+    const outboxDiagRes = await bkit(
+      fDiag.cwd,
+      "tests",
+      "base",
+      "--log=evidence/outbox-gate.log",
+      `--file=${fDiag.status}`,
+      "--workflow=build",
+      `--out=${fDiag.out}`,
+      "--diagnose",
+    );
+    expect(outboxDiagRes.code, outboxDiagRes.err).toBe(0);
+    expect(outboxDiagRes.json).toMatchObject({
+      verdict: "none",
+      diagnostic: {
+        verdict: "PASS",
+        sourceStatus: "verified",
+        evidenceStatus: "complete",
+      },
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index d09599c9a..4594e5b4a 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -916,23 +916,32 @@ function checkoutRelativeForOutContainment(top: string, absTarget: string): stri
   ) {
     return direct.split(path.sep).join("/");
   }
-  if (fs.statSync(resolvedTop, { throwIfNoEntry: false }) === undefined) return null;
+  if (!fs.lstatSync(resolvedTop, { throwIfNoEntry: false })) return null;
   const realTop = fs.realpathSync(resolvedTop);
   const parsed = path.parse(absTarget);
   const rest = absTarget.slice(parsed.root.length).split(path.sep).filter(Boolean);
   let prefix = parsed.root;
   for (let i = 0; i < rest.length; i++) {
     prefix = path.join(prefix, rest[i]!);
-    if (fs.statSync(prefix, { throwIfNoEntry: false }) === undefined) break;
-    if (fs.realpathSync(prefix) === realTop) {
-      return rest.slice(i + 1).join("/");
+    if (!fs.lstatSync(prefix, { throwIfNoEntry: false })) break;
+    try {
+      if (fs.realpathSync(prefix) === realTop) {
+        return rest.slice(i + 1).join("/");
+      }
+    } catch {
+      return null;
     }
   }
   return null;
 }
 
-function assertSafeOutTarget(top: string, outFull: string): void {
-  const abs = path.resolve(outFull);
+function assertSafeWriteTarget(
+  top: string,
+  targetFull: string,
+  kind: "file" | "dir",
+  label: string,
+): void {
+  const abs = path.resolve(targetFull);
   const parsed = path.parse(abs);
   const absSegments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
   let parentExists = true;
@@ -947,30 +956,26 @@ function assertSafeOutTarget(top: string, outFull: string): void {
     if (lst.isDirectory()) continue;
     if (lst.isSymbolicLink()) {
       const targetStat = fs.statSync(walk, { throwIfNoEntry: false });
-      if (targetStat === undefined) {
-        parentExists = false;
-        break;
-      }
-      if (targetStat.isDirectory()) continue;
+      if (targetStat?.isDirectory()) continue;
     }
-    throw new CommandError(
-      EXIT.USAGE,
-      `refusing to traverse non-directory ancestor at --out ${outFull}`,
-    );
+    throw new CommandError(EXIT.USAGE, `refusing to traverse non-directory ancestor at ${label}`);
   }
   if (parentExists) {
     const leafStat = fs.lstatSync(abs, { throwIfNoEntry: false });
-    if (leafStat !== undefined && !leafStat.isFile()) {
+    if (
+      leafStat !== undefined &&
+      (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory())
+    ) {
       throw new CommandError(
         EXIT.USAGE,
-        `refusing to overwrite symlink or non-regular file at --out ${outFull}`,
+        `refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${label}`,
       );
     }
   }
   const rel = checkoutRelativeForOutContainment(top, abs);
   if (rel !== null) {
     if (rel === "") {
-      throw new CommandError(EXIT.USAGE, `refusing to overwrite checkout root at --out ${outFull}`);
+      throw new CommandError(EXIT.USAGE, `refusing to overwrite checkout root at ${label}`);
     }
     const realTop =
       fs.statSync(top, { throwIfNoEntry: false }) !== undefined
@@ -985,7 +990,7 @@ function assertSafeOutTarget(top: string, outFull: string): void {
       if (!st.isDirectory()) {
         throw new CommandError(
           EXIT.USAGE,
-          `refusing to traverse symlinked directory inside checkout for --out ${outFull}`,
+          `refusing to traverse symlinked directory inside checkout for ${label}`,
         );
       }
     }
@@ -993,12 +998,24 @@ function assertSafeOutTarget(top: string, outFull: string): void {
     if (resolvePreservingLeaf(abs) !== expected) {
       throw new CommandError(
         EXIT.USAGE,
-        `refusing to traverse symlinked ancestor inside checkout for --out ${outFull}`,
+        `refusing to traverse symlinked ancestor inside checkout for ${label}`,
       );
     }
   }
 }
 
+function assertSafeOutTarget(top: string, outFull: string): void {
+  assertSafeWriteTarget(top, outFull, "file", `--out ${outFull}`);
+}
+
+function assertSafeBaseLogTargets(top: string, logDir: string, count: number): void {
+  assertSafeWriteTarget(top, logDir, "dir", logDir);
+  for (let n = 0; n < count; n++) {
+    const targetLog = path.join(logDir, `${n}.log`);
+    assertSafeWriteTarget(top, targetLog, "file", targetLog);
+  }
+}
+
 function plainBaseFailures(dir: string, warn: (message: string) => void): JunitCase[] | null {
   if (!fs.existsSync(dir)) return null;
   try {
@@ -1149,8 +1166,9 @@ export const testsBaseVerb: VerbSpec = {
       );
 
     const files = [...new Set(resolved.flatMap((r) => (r.file === null ? [] : [r.file])))];
-    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-"));
     const logDir = `${baseEvidenceLog}.base`;
+    assertSafeBaseLogTargets(top, logDir, files.length);
+    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-"));
     const baseRun = (): BaseRun => {
       const result: BaseRun = { reason: null, files: new Map(), exits: new Map() };
       const added = runGit(top, [
@@ -1177,7 +1195,10 @@ export const testsBaseVerb: VerbSpec = {
       if (status !== 0) return { ...result, reason: `base install failed (exit ${status})` };
       files.forEach((f, n) => {
         if (!fs.existsSync(path.join(tmp, f))) return;
-        const ran = runTestFile(tmp, f, path.join(logDir, `${n}.log`));
+        const targetLog = path.join(logDir, `${n}.log`);
+        assertSafeWriteTarget(top, logDir, "dir", logDir);
+        assertSafeWriteTarget(top, targetLog, "file", targetLog);
+        const ran = runTestFile(tmp, f, targetLog);
         result.files.set(f, ran.cases);
         result.exits.set(f, ran.exitCode);
       });
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 9e44c5184..fb2e369cc 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -5943,4 +5943,144 @@ describe("bkit tests run — status lock and compatibility publication", () => {
       hook.restore();
     }
   });
+
+  async function probeStatusLock(lockPath: string, secretTarget: string) {
+    const realOpenSync = fs.openSync;
+    const realReadFileSync = fs.readFileSync;
+    const realDateNow = Date.now;
+    let sawLockAttempt = false;
+    let slept = 0;
+    let targetReads = 0;
+    let virtualOffsetMs = 0;
+    const nowSpy = vi.spyOn(Date, "now").mockImplementation(() => realDateNow() + virtualOffsetMs);
+    const openSpy = vi.spyOn(fsModule, "openSync").mockImplementation((...args) => {
+      if (path.resolve(String(args[0])) === lockPath && args[1] === "wx") {
+        sawLockAttempt = true;
+      }
+      return realOpenSync(...args);
+    });
+    const readSpy = vi.spyOn(fsModule, "readFileSync").mockImplementation((...args) => {
+      const target = path.resolve(String(args[0]));
+      if (target === lockPath || target === secretTarget) {
+        targetReads += 1;
+      }
+      return realReadFileSync(...args);
+    });
+    const waitSpy = vi.spyOn(Atomics, "wait").mockImplementation(() => {
+      if (sawLockAttempt) {
+        slept += 1;
+        virtualOffsetMs += 6_000;
+      }
+      return "timed-out";
+    });
+    syncBuiltinESMExports();
+    try {
+      const res = await run([...ARGS, "--tail=0"]);
+      return {
+        failedClosed: res.code !== 0 && res.json?.row == null,
+        surfaceText: `${res.err}\n${JSON.stringify(res.json ?? null)}`,
+        errorCode: undefined,
+        slept,
+        targetReads,
+      };
+    } catch (err) {
+      const errorCode =
+        err && typeof err === "object" && "code" in err && typeof err.code === "string"
+          ? err.code
+          : undefined;
+      const surfaceText = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
+      return {
+        failedClosed: true,
+        surfaceText,
+        errorCode,
+        slept,
+        targetReads,
+      };
+    } finally {
+      waitSpy.mockRestore();
+      readSpy.mockRestore();
+      openSpy.mockRestore();
+      nowSpy.mockRestore();
+      syncBuiltinESMExports();
+    }
+  }
+
+  function swapStatusLockForDirAfterAppend(statusFull: string, lockPath: string) {
+    const realAppendFileSync = fs.appendFileSync;
+    const appendSpy = vi.spyOn(fsModule, "appendFileSync").mockImplementation((...args) => {
+      realAppendFileSync(...args);
+      if (path.resolve(String(args[0])) === statusFull) {
+        fs.rmSync(lockPath, { force: true });
+        fs.mkdirSync(lockPath);
+      }
+    });
+    syncBuiltinESMExports();
+    return {
+      restore: () => {
+        appendSpy.mockRestore();
+        syncBuiltinESMExports();
+        fs.rmSync(lockPath, { recursive: true, force: true });
+      },
+    };
+  }
+
+  it("refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR", async () => {
+    const statusFull = startStatusRun();
+    const initialStatus = fs.readFileSync(statusFull, "utf8");
+    const lockPath = `${statusFull}.bkit-lock`;
+    const externalDir = tmp("bkit-tests-lock-ext-");
+    const secretTarget = path.join(externalDir, "secret-target.txt");
+    const secretSentinel = "LOCK_TARGET_SECRET_SENTINEL_1052";
+    fs.writeFileSync(secretTarget, `${secretSentinel}\n`);
+
+    fs.symlinkSync(secretTarget, lockPath);
+    const symlinkOutcome = await probeStatusLock(lockPath, secretTarget);
+    const symlinkStillPresent = fs.lstatSync(lockPath).isSymbolicLink();
+    const statusAfterSymlink = fs.readFileSync(statusFull, "utf8");
+
+    fs.rmSync(lockPath, { force: true });
+    fs.symlinkSync(path.join(externalDir, "dangling-target.txt"), lockPath);
+    const danglingOutcome = await probeStatusLock(lockPath, secretTarget);
+    const danglingStillPresent = fs.lstatSync(lockPath).isSymbolicLink();
+    const statusAfterDangling = fs.readFileSync(statusFull, "utf8");
+
+    fs.rmSync(lockPath, { force: true });
+    fs.mkdirSync(lockPath);
+    const dirOutcome = await probeStatusLock(lockPath, secretTarget);
+    const dirStillPresent = fs.lstatSync(lockPath).isDirectory();
+    const statusAfterDir = fs.readFileSync(statusFull, "utf8");
+    fs.rmSync(lockPath, { recursive: true, force: true });
+
+    expect(symlinkOutcome.failedClosed).toBe(true);
+    expect(symlinkOutcome.surfaceText).not.toContain(secretSentinel);
+    expect(symlinkOutcome.slept).toBe(0);
+    expect(symlinkOutcome.targetReads).toBe(0);
+    expect(symlinkStillPresent).toBe(true);
+    expect(fs.readFileSync(secretTarget, "utf8")).toBe(`${secretSentinel}\n`);
+    expect(statusAfterSymlink).toBe(initialStatus);
+
+    expect(danglingOutcome.failedClosed).toBe(true);
+    expect(danglingOutcome.errorCode).not.toBe("ENOENT");
+    expect(danglingOutcome.slept).toBe(0);
+    expect(danglingOutcome.targetReads).toBe(0);
+    expect(danglingStillPresent).toBe(true);
+    expect(statusAfterDangling).toBe(initialStatus);
+
+    expect(dirOutcome.failedClosed).toBe(true);
+    expect(dirOutcome.errorCode).not.toBe("EISDIR");
+    expect(dirOutcome.surfaceText).not.toMatch(/\bEISDIR\b/);
+    expect(dirOutcome.slept).toBe(0);
+    expect(dirOutcome.targetReads).toBe(0);
+    expect(dirStillPresent).toBe(true);
+    expect(statusAfterDir).toBe(initialStatus);
+
+    const swapHook = swapStatusLockForDirAfterAppend(statusFull, lockPath);
+    try {
+      const midHoldDirRes = await run([...ARGS, "--tail=0"]);
+      expect(midHoldDirRes.code, midHoldDirRes.err).toBe(0);
+      expect(fs.lstatSync(lockPath).isDirectory()).toBe(true);
+    } finally {
+      swapHook.restore();
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index a73f4cde8..933590502 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -293,15 +293,27 @@ function isPidDead(pid: number): boolean {
   }
 }
 
+const MAX_LOCK_TEXT_BYTES = 256;
+
 function readLockText(lockPath: string): string | null {
+  const st = fs.lstatSync(lockPath, { throwIfNoEntry: false });
+  if (!st?.isFile()) return null;
+  if (st.size > MAX_LOCK_TEXT_BYTES) return "";
   try {
     return fs.readFileSync(lockPath, "utf8");
   } catch (e) {
-    if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
+    const code = (e as NodeJS.ErrnoException).code;
+    if (code === "ENOENT" || code === "EISDIR") return null;
     throw e;
   }
 }
 
+function formatLockHolder(raw: string | null): string {
+  if (!raw) return "unknown";
+  const [pidToken] = raw.trim().split(/\s+/);
+  return pidToken !== undefined && /^[0-9]+$/.test(pidToken) ? `pid ${pidToken}` : "unknown";
+}
+
 function withExclusiveFileLock<T>(lockPath: string, targetLabel: string, fn: () => T): T {
   fs.mkdirSync(path.dirname(lockPath), { recursive: true });
   const token = randomBytes(16).toString("hex");
@@ -310,7 +322,15 @@ function withExclusiveFileLock<T>(lockPath: string, targetLabel: string, fn: ()
   const wait = new Int32Array(new SharedArrayBuffer(4));
   while (!createExclusive(lockPath, ownBody)) {
     let disappeared = false;
-    if (fs.statSync(lockPath, { throwIfNoEntry: false })?.isFile()) {
+    const lockStat = fs.lstatSync(lockPath, { throwIfNoEntry: false });
+    if (lockStat === undefined) {
+      disappeared = true;
+    } else if (!lockStat.isFile()) {
+      throw new CommandError(
+        EXIT_COULD_NOT_RUN,
+        `refusing symlink or non-regular lock file at ${lockPath}`,
+      );
+    } else {
       const raw = readLockText(lockPath);
       if (raw === null) {
         disappeared = true;
@@ -330,8 +350,9 @@ function withExclusiveFileLock<T>(lockPath: string, targetLabel: string, fn: ()
     }
     if (Date.now() >= deadline) {
       if (disappeared && createExclusive(lockPath, ownBody)) break;
-      const holder = readLockText(lockPath)?.trim() || "unknown";
-      throw new Error(
+      const holder = formatLockHolder(readLockText(lockPath));
+      throw new CommandError(
+        EXIT_COULD_NOT_RUN,
         `status target ${targetLabel} is locked by another writer (${holder}); if that process is gone, remove ${lockPath}`,
       );
     }
@@ -346,8 +367,17 @@ function withExclusiveFileLock<T>(lockPath: string, targetLabel: string, fn: ()
   }
 }
 
-function withStatusAppendLock<T>(statusFile: string, fn: () => T): T {
-  return withExclusiveFileLock(`${statusFile}.bkit-lock`, statusFile, fn);
+function withStatusAppendLock<T>(
+  top: string,
+  statusFile: string,
+  fn: () => T,
+  displayArg = statusFile,
+): T {
+  assertStatusTargetSafe(top, statusFile, displayArg);
+  return withExclusiveFileLock(`${statusFile}.bkit-lock`, statusFile, () => {
+    assertStatusTargetSafe(top, statusFile, displayArg);
+    return fn();
+  });
 }
 
 function checkoutRelativeForContainment(top: string, absTarget: string): string | null {
@@ -380,7 +410,25 @@ function checkoutRelativeForContainment(top: string, absTarget: string): string
 
 function assertPublishTargetSafe(top: string, targetPath: string, kind: "file" | "dir"): void {
   const abs = path.resolve(targetPath);
-  const leafStat = fs.lstatSync(abs, { throwIfNoEntry: false });
+  const parsed = path.parse(abs);
+  const absSegments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
+  let parentExists = true;
+  let walk = parsed.root;
+  for (const seg of absSegments.slice(0, -1)) {
+    walk = path.join(walk, seg);
+    const lst = fs.lstatSync(walk, { throwIfNoEntry: false });
+    if (lst === undefined) {
+      parentExists = false;
+      break;
+    }
+    if (lst.isDirectory()) continue;
+    if (lst.isSymbolicLink()) {
+      const targetStat = fs.statSync(walk, { throwIfNoEntry: false });
+      if (targetStat?.isDirectory()) continue;
+    }
+    throw new Error(`refusing to traverse non-directory ancestor at ${targetPath}`);
+  }
+  const leafStat = parentExists ? fs.lstatSync(abs, { throwIfNoEntry: false }) : undefined;
   if (leafStat !== undefined) {
     if (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory()) {
       throw new Error(
@@ -393,9 +441,10 @@ function assertPublishTargetSafe(top: string, targetPath: string, kind: "file" |
     if (rel === "") {
       throw new Error(`refusing to overwrite checkout root at ${targetPath}`);
     }
-    const realTop = fs.lstatSync(top, { throwIfNoEntry: false })
-      ? fs.realpathSync(top)
-      : path.resolve(top);
+    const realTop =
+      fs.statSync(top, { throwIfNoEntry: false }) !== undefined
+        ? fs.realpathSync(top)
+        : resolvePreservingLeaf(top);
     const parts = rel.split("/");
     let cur = realTop;
     for (const seg of parts.slice(0, -1)) {
@@ -414,6 +463,20 @@ function assertPublishTargetSafe(top: string, targetPath: string, kind: "file" |
   }
 }
 
+function assertStatusTargetSafe(top: string, statusFile: string, displayArg = statusFile): void {
+  try {
+    assertPublishTargetSafe(top, statusFile, "file");
+  } catch (err) {
+    throw new CommandError(EXIT.USAGE, `--file ${displayArg}: ${(err as Error).message}`);
+  }
+  if (!fs.lstatSync(statusFile, { throwIfNoEntry: false })?.isFile()) {
+    throw new CommandError(
+      EXIT.USAGE,
+      `--file ${displayArg} does not exist (a test-run row never starts a log)`,
+    );
+  }
+}
+
 function publishSafeFile(
   top: string,
   destPath: string,
@@ -447,8 +510,11 @@ function compatPublishLockPath(top: string, log: string): string {
   const outboxStat = outbox !== null ? fs.lstatSync(outbox, { throwIfNoEntry: false }) : undefined;
   const usableOutbox =
     outbox !== null && (outboxStat === undefined || outboxStat.isDirectory()) ? outbox : null;
-  return usableOutbox !== null
-    ? path.join(usableOutbox, "compat-locks", `${key}.bkit-lock`)
+  const compatDir = usableOutbox !== null ? path.join(usableOutbox, "compat-locks") : null;
+  const compatDirStat =
+    compatDir !== null ? fs.lstatSync(compatDir, { throwIfNoEntry: false }) : undefined;
+  return compatDir !== null && (compatDirStat === undefined || compatDirStat.isDirectory())
+    ? path.join(compatDir, `${key}.bkit-lock`)
     : path.join(os.tmpdir(), `bkit-compat-${key}.bkit-lock`);
 }
 
@@ -538,6 +604,7 @@ function publishCompatViews(
  * gate re-run under the same attempt still shows.
  */
 function appendTestRun(
+  top: string,
   file: string,
   r: {
     workflow: string;
@@ -558,7 +625,9 @@ function appendTestRun(
     failedTestsTruncated?: true;
     localEvidence?: LocalEvidenceRef;
   },
+  displayArg = file,
 ): Record<string, unknown> {
+  assertStatusTargetSafe(top, file, displayArg);
   const run = r.run ?? nextStepRunInfo(file, r.workflow, r.step).run;
   const row = {
     type: TEST_RUN_ROW,
@@ -582,6 +651,7 @@ function appendTestRun(
   };
   const problem = testRunProblem(row);
   if (problem !== null) throw new CommandError(EXIT.USAGE, problem);
+  assertStatusTargetSafe(top, file, displayArg);
   fs.appendFileSync(file, appendLine(row));
   return row;
 }
@@ -2933,12 +3003,11 @@ export const testsCommand: CommandSpec = {
         const workflow = str(ctx.flags.workflow);
         if (statusArg !== undefined && (!workflow || !step))
           throw new CommandError(EXIT.USAGE, "--file needs --workflow and --step");
+        // Gates are declared and run at the top of the checkout being tested (the
+        // feature worktree), wherever in it the caller happens to stand.
+        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         const status = statusArg === undefined ? undefined : path.resolve(ctx.cwd, statusArg);
-        if (status !== undefined && !fs.existsSync(status))
-          throw new CommandError(
-            EXIT.USAGE,
-            `--file ${statusArg} does not exist (a test-run row never starts a log)`,
-          );
+        if (status !== undefined) assertStatusTargetSafe(top, status, statusArg);
         if (ctx.flags.ciRun !== undefined || ctx.flags.ciUrl !== undefined) {
           const active = status === undefined ? undefined : readRuns(status).at(-1);
           const selection = active?.ciSelection;
@@ -2986,14 +3055,13 @@ export const testsCommand: CommandSpec = {
               "The local gate was not run.",
               "",
             ].join("\n");
-            const ciTop = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
             const ciBytes = Buffer.from(text, "utf8");
             try {
               const targets = [...new Set([artifact, logArg])].map((dest) =>
                 path.resolve(ctx.cwd, dest),
               );
-              for (const out of targets) assertPublishTargetSafe(ciTop, out, "file");
-              for (const out of targets) publishSafeFile(ciTop, out, { bytes: ciBytes });
+              for (const out of targets) assertPublishTargetSafe(top, out, "file");
+              for (const out of targets) publishSafeFile(top, out, { bytes: ciBytes });
             } catch (err) {
               ctx.log(`--artifact ${artifact}: ${(err as Error).message}`);
               return EXIT_ARTIFACT_STEP;
@@ -3009,20 +3077,31 @@ export const testsCommand: CommandSpec = {
               workflowPath: selection.workflowPath,
               headSha: selection.headSha,
             };
-            const row = appendTestRun(status, {
-              workflow,
-              step: step!,
-              attempt,
-              source: "ci",
-              verdict: "FAIL",
-              exitCode: null,
-              failures: selection.failedJobCount ?? null,
-              scope,
-              log: logArg,
-              artifact,
-              evidence,
-              ...failedTestsField((selection.failedJobs ?? []).map((job) => `job:${job}`)),
-            });
+            const row = withStatusAppendLock(
+              top,
+              status,
+              () =>
+                appendTestRun(
+                  top,
+                  status,
+                  {
+                    workflow,
+                    step: step!,
+                    attempt,
+                    source: "ci",
+                    verdict: "FAIL",
+                    exitCode: null,
+                    failures: selection.failedJobCount ?? null,
+                    scope,
+                    log: logArg,
+                    artifact,
+                    evidence,
+                    ...failedTestsField((selection.failedJobs ?? []).map((job) => `job:${job}`)),
+                  },
+                  statusArg,
+                ),
+              statusArg,
+            );
             ctx.emit({
               source: "ci",
               verdict: "FAIL",
@@ -3047,9 +3126,6 @@ export const testsCommand: CommandSpec = {
             `--tail must be a non-negative integer, got "${tailRaw}"`,
           );
         }
-        // Gates are declared and run at the top of the checkout being tested (the
-        // feature worktree), wherever in it the caller happens to stand.
-        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         const passSteps = str(ctx.flags.sincePassOf)
           ?.split(",")
           .map((s) => s.trim())
@@ -3130,19 +3206,30 @@ export const testsCommand: CommandSpec = {
           const row =
             status === undefined
               ? null
-              : appendTestRun(status, {
-                  workflow: workflow!,
-                  step: step!,
-                  attempt,
-                  verdict: "PASS",
-                  exitCode: 0,
-                  failures: 0,
-                  scope,
-                  log: logArg,
-                  artifact: undefined,
-                  source: "local",
-                  tested,
-                });
+              : withStatusAppendLock(
+                  top,
+                  status,
+                  () =>
+                    appendTestRun(
+                      top,
+                      status,
+                      {
+                        workflow: workflow!,
+                        step: step!,
+                        attempt,
+                        verdict: "PASS",
+                        exitCode: 0,
+                        failures: 0,
+                        scope,
+                        log: logArg,
+                        artifact: undefined,
+                        source: "local",
+                        tested,
+                      },
+                      statusArg,
+                    ),
+                  statusArg,
+                );
           ctx.emit({
             source: "local",
             verdict: "PASS",
@@ -3363,140 +3450,153 @@ export const testsCommand: CommandSpec = {
           const row =
             status === undefined
               ? null
-              : withStatusAppendLock(status, () => {
-                  const { run: nextRun, workflowStartedAt } = nextStepRunInfo(
-                    status,
-                    workflow!,
-                    step!,
-                  );
-                  let localEvidence: LocalEvidenceRef | undefined;
-                  if (!couldNotRun) {
-                    const outbox = outboxRoot(top);
-                    if (outbox === null) {
-                      ctx.log("local gate evidence capture unavailable: no git common outbox");
-                    } else {
-                      const evidenceRoot = path.join(outbox, "gate-evidence");
-                      const evidenceDir = path.join(evidenceRoot, generationId);
-                      const manifestPath = path.join(evidenceDir, "manifest.json");
-                      try {
-                        fs.mkdirSync(evidenceRoot, { recursive: true, mode: 0o700 });
-                        fs.mkdirSync(evidenceDir, { mode: 0o700 });
-                        const sealedLogPath = path.join(evidenceDir, "gate.log");
-                        fs.copyFileSync(execLog, sealedLogPath, fs.constants.COPYFILE_EXCL);
-                        fs.chmodSync(sealedLogPath, 0o600);
-                        if (fileHash(sealedLogPath) !== execLogSha) {
-                          throw Object.assign(new Error("sealed log digest mismatch"), {
-                            code: "EINTEGRITY",
-                          });
-                        }
-                        for (const rep of inventoried) {
-                          const sealedRepPath = path.join(evidenceDir, ...rep.sealedRel.split("/"));
-                          if (!sealedRepPath.startsWith(evidenceDir + path.sep)) {
-                            throw Object.assign(new Error("unsafe report path"), {
-                              code: "EINVAL",
+              : withStatusAppendLock(
+                  top,
+                  status,
+                  () => {
+                    const { run: nextRun, workflowStartedAt } = nextStepRunInfo(
+                      status,
+                      workflow!,
+                      step!,
+                    );
+                    let localEvidence: LocalEvidenceRef | undefined;
+                    if (!couldNotRun) {
+                      const outbox = outboxRoot(top);
+                      if (outbox === null) {
+                        ctx.log("local gate evidence capture unavailable: no git common outbox");
+                      } else {
+                        const evidenceRoot = path.join(outbox, "gate-evidence");
+                        const evidenceDir = path.join(evidenceRoot, generationId);
+                        const manifestPath = path.join(evidenceDir, "manifest.json");
+                        try {
+                          fs.mkdirSync(evidenceRoot, { recursive: true, mode: 0o700 });
+                          fs.mkdirSync(evidenceDir, { mode: 0o700 });
+                          const sealedLogPath = path.join(evidenceDir, "gate.log");
+                          fs.copyFileSync(execLog, sealedLogPath, fs.constants.COPYFILE_EXCL);
+                          fs.chmodSync(sealedLogPath, 0o600);
+                          if (fileHash(sealedLogPath) !== execLogSha) {
+                            throw Object.assign(new Error("sealed log digest mismatch"), {
+                              code: "EINTEGRITY",
                             });
                           }
-                          fs.mkdirSync(path.dirname(sealedRepPath), {
-                            recursive: true,
-                            mode: 0o700,
-                          });
-                          fs.copyFileSync(
-                            path.join(execReports, ...rep.rel.split("/")),
-                            sealedRepPath,
-                            fs.constants.COPYFILE_EXCL,
-                          );
-                          fs.chmodSync(sealedRepPath, 0o600);
-                          if (fileHash(sealedRepPath) !== rep.sha256) {
-                            throw Object.assign(new Error("sealed report digest mismatch"), {
+                          for (const rep of inventoried) {
+                            const sealedRepPath = path.join(
+                              evidenceDir,
+                              ...rep.sealedRel.split("/"),
+                            );
+                            if (!sealedRepPath.startsWith(evidenceDir + path.sep)) {
+                              throw Object.assign(new Error("unsafe report path"), {
+                                code: "EINVAL",
+                              });
+                            }
+                            fs.mkdirSync(path.dirname(sealedRepPath), {
+                              recursive: true,
+                              mode: 0o700,
+                            });
+                            fs.copyFileSync(
+                              path.join(execReports, ...rep.rel.split("/")),
+                              sealedRepPath,
+                              fs.constants.COPYFILE_EXCL,
+                            );
+                            fs.chmodSync(sealedRepPath, 0o600);
+                            if (fileHash(sealedRepPath) !== rep.sha256) {
+                              throw Object.assign(new Error("sealed report digest mismatch"), {
+                                code: "EINTEGRITY",
+                              });
+                            }
+                          }
+                          const manifest: LocalGateManifest = {
+                            kind: "bkit-local-gate-evidence",
+                            version: 1,
+                            id: generationId,
+                            row: {
+                              workflow: workflow!,
+                              workflowStartedAt,
+                              step: step!,
+                              attempt: attempt ?? null,
+                              run: nextRun,
+                              source: "local",
+                              verdict,
+                              exitCode,
+                              failures,
+                              scope,
+                              log: logArg,
+                              resolvedLog: log,
+                              artifact: artifact ?? null,
+                              tested,
+                              failedTests: failedFields.failedTests ?? null,
+                              failedTestsTruncated: failedFields.failedTestsTruncated === true,
+                            },
+                            rawLog: {
+                              sealedRel: "gate.log",
+                              sha256: execLogSha,
+                              bytes: execLogBuf.byteLength,
+                              output: logOutput,
+                            },
+                            artifactOutput,
+                            clampOutput,
+                            reportsComplete: inventoriedOk && inventoried.length > 0,
+                            reports: reportEntries,
+                          };
+                          const manifestText = `${JSON.stringify(manifest, null, 2)}\n`;
+                          const expectedManifestSha = createHash("sha256")
+                            .update(manifestText)
+                            .digest("hex");
+                          fs.writeFileSync(manifestPath, manifestText, { flag: "wx", mode: 0o600 });
+                          const actualManifestSha = fileHash(manifestPath);
+                          if (actualManifestSha !== expectedManifestSha) {
+                            throw Object.assign(new Error("manifest digest mismatch"), {
                               code: "EINTEGRITY",
                             });
                           }
+                          localEvidence = {
+                            version: 1,
+                            id: generationId,
+                            manifest: `gate-evidence/${generationId}/manifest.json`,
+                            sha256: actualManifestSha,
+                          };
+                        } catch (err) {
+                          localEvidence = undefined;
+                          if (fs.statSync(evidenceDir, { throwIfNoEntry: false })?.isDirectory()) {
+                            fs.rmSync(manifestPath, { force: true });
+                          }
+                          const code =
+                            err &&
+                            typeof err === "object" &&
+                            "code" in err &&
+                            typeof (err as { code?: unknown }).code === "string"
+                              ? String((err as { code: string }).code)
+                              : "error";
+                          ctx.log(
+                            `local gate evidence capture unavailable (${code}) — preserving formal result without localEvidence`,
+                          );
                         }
-                        const manifest: LocalGateManifest = {
-                          kind: "bkit-local-gate-evidence",
-                          version: 1,
-                          id: generationId,
-                          row: {
-                            workflow: workflow!,
-                            workflowStartedAt,
-                            step: step!,
-                            attempt: attempt ?? null,
-                            run: nextRun,
-                            source: "local",
-                            verdict,
-                            exitCode,
-                            failures,
-                            scope,
-                            log: logArg,
-                            resolvedLog: log,
-                            artifact: artifact ?? null,
-                            tested,
-                            failedTests: failedFields.failedTests ?? null,
-                            failedTestsTruncated: failedFields.failedTestsTruncated === true,
-                          },
-                          rawLog: {
-                            sealedRel: "gate.log",
-                            sha256: execLogSha,
-                            bytes: execLogBuf.byteLength,
-                            output: logOutput,
-                          },
-                          artifactOutput,
-                          clampOutput,
-                          reportsComplete: inventoriedOk && inventoried.length > 0,
-                          reports: reportEntries,
-                        };
-                        const manifestText = `${JSON.stringify(manifest, null, 2)}\n`;
-                        const expectedManifestSha = createHash("sha256")
-                          .update(manifestText)
-                          .digest("hex");
-                        fs.writeFileSync(manifestPath, manifestText, { flag: "wx", mode: 0o600 });
-                        const actualManifestSha = fileHash(manifestPath);
-                        if (actualManifestSha !== expectedManifestSha) {
-                          throw Object.assign(new Error("manifest digest mismatch"), {
-                            code: "EINTEGRITY",
-                          });
-                        }
-                        localEvidence = {
-                          version: 1,
-                          id: generationId,
-                          manifest: `gate-evidence/${generationId}/manifest.json`,
-                          sha256: actualManifestSha,
-                        };
-                      } catch (err) {
-                        localEvidence = undefined;
-                        if (fs.statSync(evidenceDir, { throwIfNoEntry: false })?.isDirectory()) {
-                          fs.rmSync(manifestPath, { force: true });
-                        }
-                        const code =
-                          err &&
-                          typeof err === "object" &&
-                          "code" in err &&
-                          typeof (err as { code?: unknown }).code === "string"
-                            ? String((err as { code: string }).code)
-                            : "error";
-                        ctx.log(
-                          `local gate evidence capture unavailable (${code}) — preserving formal result without localEvidence`,
-                        );
                       }
                     }
-                  }
-                  return appendTestRun(status, {
-                    workflow: workflow!,
-                    step: step!,
-                    attempt,
-                    run: nextRun,
-                    verdict,
-                    exitCode,
-                    failures,
-                    scope,
-                    log: logArg,
-                    artifact,
-                    source: "local",
-                    tested,
-                    ...failedFields,
-                    localEvidence,
-                  });
-                });
+                    return appendTestRun(
+                      top,
+                      status,
+                      {
+                        workflow: workflow!,
+                        step: step!,
+                        attempt,
+                        run: nextRun,
+                        verdict,
+                        exitCode,
+                        failures,
+                        scope,
+                        log: logArg,
+                        artifact,
+                        source: "local",
+                        tested,
+                        ...failedFields,
+                        localEvidence,
+                      },
+                      statusArg,
+                    );
+                  },
+                  statusArg,
+                );
 
           // Publish compatibility views only after private sealing and formal row publication complete.
           if (logPublishFailed === null) {
diff --git a/dist/commands/workflow/junit.js b/dist/commands/workflow/junit.js
index e01328f54..f150ea508 100644
--- a/dist/commands/workflow/junit.js
+++ b/dist/commands/workflow/junit.js
@@ -77,7 +77,33 @@ export function runGateUnderLock(argv, cwd, log, env = {}, opts = {}) {
  * none, null when there is no report. Preserves recursive enumeration order.
  */
 export function reportFailures(dir) {
-    const xml = fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith(".xml") && fs.statSync(path.join(dir, f)).isFile());
+    const dirStat = fs.lstatSync(dir, { throwIfNoEntry: false });
+    if (!dirStat?.isDirectory())
+        return null;
+    const realDir = fs.realpathSync(dir);
+    const xml = fs.readdirSync(dir, { recursive: true }).filter((f) => {
+        if (!f.endsWith(".xml"))
+            return false;
+        const relSegments = f.split(path.sep).filter(Boolean);
+        if (relSegments.length === 0 || relSegments.includes(".") || relSegments.includes("..")) {
+            return false;
+        }
+        let cur = dir;
+        for (const seg of relSegments.slice(0, -1)) {
+            cur = path.join(cur, seg);
+            if (!fs.lstatSync(cur, { throwIfNoEntry: false })?.isDirectory())
+                return false;
+        }
+        const full = path.join(dir, ...relSegments);
+        if (!fs.lstatSync(full, { throwIfNoEntry: false })?.isFile())
+            return false;
+        try {
+            return fs.realpathSync(full) === path.join(realDir, ...relSegments);
+        }
+        catch {
+            return false;
+        }
+    });
     if (xml.length === 0)
         return null;
     return xml
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 8d639a093..ca8c23b9b 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -742,7 +742,7 @@ function checkoutRelativeForOutContainment(top, absTarget) {
         (direct !== ".." && !direct.startsWith(`..${path.sep}`) && !path.isAbsolute(direct))) {
         return direct.split(path.sep).join("/");
     }
-    if (fs.statSync(resolvedTop, { throwIfNoEntry: false }) === undefined)
+    if (!fs.lstatSync(resolvedTop, { throwIfNoEntry: false }))
         return null;
     const realTop = fs.realpathSync(resolvedTop);
     const parsed = path.parse(absTarget);
@@ -750,16 +750,21 @@ function checkoutRelativeForOutContainment(top, absTarget) {
     let prefix = parsed.root;
     for (let i = 0; i < rest.length; i++) {
         prefix = path.join(prefix, rest[i]);
-        if (fs.statSync(prefix, { throwIfNoEntry: false }) === undefined)
+        if (!fs.lstatSync(prefix, { throwIfNoEntry: false }))
             break;
-        if (fs.realpathSync(prefix) === realTop) {
-            return rest.slice(i + 1).join("/");
+        try {
+            if (fs.realpathSync(prefix) === realTop) {
+                return rest.slice(i + 1).join("/");
+            }
+        }
+        catch {
+            return null;
         }
     }
     return null;
 }
-function assertSafeOutTarget(top, outFull) {
-    const abs = path.resolve(outFull);
+function assertSafeWriteTarget(top, targetFull, kind, label) {
+    const abs = path.resolve(targetFull);
     const parsed = path.parse(abs);
     const absSegments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
     let parentExists = true;
@@ -775,25 +780,22 @@ function assertSafeOutTarget(top, outFull) {
             continue;
         if (lst.isSymbolicLink()) {
             const targetStat = fs.statSync(walk, { throwIfNoEntry: false });
-            if (targetStat === undefined) {
-                parentExists = false;
-                break;
-            }
-            if (targetStat.isDirectory())
+            if (targetStat?.isDirectory())
                 continue;
         }
-        throw new CommandError(EXIT.USAGE, `refusing to traverse non-directory ancestor at --out ${outFull}`);
+        throw new CommandError(EXIT.USAGE, `refusing to traverse non-directory ancestor at ${label}`);
     }
     if (parentExists) {
         const leafStat = fs.lstatSync(abs, { throwIfNoEntry: false });
-        if (leafStat !== undefined && !leafStat.isFile()) {
-            throw new CommandError(EXIT.USAGE, `refusing to overwrite symlink or non-regular file at --out ${outFull}`);
+        if (leafStat !== undefined &&
+            (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory())) {
+            throw new CommandError(EXIT.USAGE, `refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${label}`);
         }
     }
     const rel = checkoutRelativeForOutContainment(top, abs);
     if (rel !== null) {
         if (rel === "") {
-            throw new CommandError(EXIT.USAGE, `refusing to overwrite checkout root at --out ${outFull}`);
+            throw new CommandError(EXIT.USAGE, `refusing to overwrite checkout root at ${label}`);
         }
         const realTop = fs.statSync(top, { throwIfNoEntry: false }) !== undefined
             ? fs.realpathSync(top)
@@ -806,15 +808,25 @@ function assertSafeOutTarget(top, outFull) {
             if (st === undefined)
                 break;
             if (!st.isDirectory()) {
-                throw new CommandError(EXIT.USAGE, `refusing to traverse symlinked directory inside checkout for --out ${outFull}`);
+                throw new CommandError(EXIT.USAGE, `refusing to traverse symlinked directory inside checkout for ${label}`);
             }
         }
         const expected = path.join(realTop, ...parts);
         if (resolvePreservingLeaf(abs) !== expected) {
-            throw new CommandError(EXIT.USAGE, `refusing to traverse symlinked ancestor inside checkout for --out ${outFull}`);
+            throw new CommandError(EXIT.USAGE, `refusing to traverse symlinked ancestor inside checkout for ${label}`);
         }
     }
 }
+function assertSafeOutTarget(top, outFull) {
+    assertSafeWriteTarget(top, outFull, "file", `--out ${outFull}`);
+}
+function assertSafeBaseLogTargets(top, logDir, count) {
+    assertSafeWriteTarget(top, logDir, "dir", logDir);
+    for (let n = 0; n < count; n++) {
+        const targetLog = path.join(logDir, `${n}.log`);
+        assertSafeWriteTarget(top, targetLog, "file", targetLog);
+    }
+}
 function plainBaseFailures(dir, warn) {
     if (!fs.existsSync(dir))
         return null;
@@ -935,8 +947,9 @@ export const testsBaseVerb = {
         if (!readBkitConfig(top).worktreeInstall)
             return unknown("no install at the base commit (worktreeInstall off)", base, rowsWith(() => "unknown"));
         const files = [...new Set(resolved.flatMap((r) => (r.file === null ? [] : [r.file])))];
-        const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-"));
         const logDir = `${baseEvidenceLog}.base`;
+        assertSafeBaseLogTargets(top, logDir, files.length);
+        const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-"));
         const baseRun = () => {
             const result = { reason: null, files: new Map(), exits: new Map() };
             const added = runGit(top, [
@@ -965,7 +978,10 @@ export const testsBaseVerb = {
             files.forEach((f, n) => {
                 if (!fs.existsSync(path.join(tmp, f)))
                     return;
-                const ran = runTestFile(tmp, f, path.join(logDir, `${n}.log`));
+                const targetLog = path.join(logDir, `${n}.log`);
+                assertSafeWriteTarget(top, logDir, "dir", logDir);
+                assertSafeWriteTarget(top, targetLog, "file", targetLog);
+                const ran = runTestFile(tmp, f, targetLog);
                 result.files.set(f, ran.cases);
                 result.exits.set(f, ran.exitCode);
             });
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index b9180a69d..49d59a81f 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -178,16 +178,29 @@ function isPidDead(pid) {
         return e.code === "ESRCH";
     }
 }
+const MAX_LOCK_TEXT_BYTES = 256;
 function readLockText(lockPath) {
+    const st = fs.lstatSync(lockPath, { throwIfNoEntry: false });
+    if (!st?.isFile())
+        return null;
+    if (st.size > MAX_LOCK_TEXT_BYTES)
+        return "";
     try {
         return fs.readFileSync(lockPath, "utf8");
     }
     catch (e) {
-        if (e.code === "ENOENT")
+        const code = e.code;
+        if (code === "ENOENT" || code === "EISDIR")
             return null;
         throw e;
     }
 }
+function formatLockHolder(raw) {
+    if (!raw)
+        return "unknown";
+    const [pidToken] = raw.trim().split(/\s+/);
+    return pidToken !== undefined && /^[0-9]+$/.test(pidToken) ? `pid ${pidToken}` : "unknown";
+}
 function withExclusiveFileLock(lockPath, targetLabel, fn) {
     fs.mkdirSync(path.dirname(lockPath), { recursive: true });
     const token = randomBytes(16).toString("hex");
@@ -196,7 +209,14 @@ function withExclusiveFileLock(lockPath, targetLabel, fn) {
     const wait = new Int32Array(new SharedArrayBuffer(4));
     while (!createExclusive(lockPath, ownBody)) {
         let disappeared = false;
-        if (fs.statSync(lockPath, { throwIfNoEntry: false })?.isFile()) {
+        const lockStat = fs.lstatSync(lockPath, { throwIfNoEntry: false });
+        if (lockStat === undefined) {
+            disappeared = true;
+        }
+        else if (!lockStat.isFile()) {
+            throw new CommandError(EXIT_COULD_NOT_RUN, `refusing symlink or non-regular lock file at ${lockPath}`);
+        }
+        else {
             const raw = readLockText(lockPath);
             if (raw === null) {
                 disappeared = true;
@@ -217,8 +237,8 @@ function withExclusiveFileLock(lockPath, targetLabel, fn) {
         if (Date.now() >= deadline) {
             if (disappeared && createExclusive(lockPath, ownBody))
                 break;
-            const holder = readLockText(lockPath)?.trim() || "unknown";
-            throw new Error(`status target ${targetLabel} is locked by another writer (${holder}); if that process is gone, remove ${lockPath}`);
+            const holder = formatLockHolder(readLockText(lockPath));
+            throw new CommandError(EXIT_COULD_NOT_RUN, `status target ${targetLabel} is locked by another writer (${holder}); if that process is gone, remove ${lockPath}`);
         }
         if (!disappeared)
             Atomics.wait(wait, 0, 0, 10);
@@ -232,8 +252,12 @@ function withExclusiveFileLock(lockPath, targetLabel, fn) {
         }
     }
 }
-function withStatusAppendLock(statusFile, fn) {
-    return withExclusiveFileLock(`${statusFile}.bkit-lock`, statusFile, fn);
+function withStatusAppendLock(top, statusFile, fn, displayArg = statusFile) {
+    assertStatusTargetSafe(top, statusFile, displayArg);
+    return withExclusiveFileLock(`${statusFile}.bkit-lock`, statusFile, () => {
+        assertStatusTargetSafe(top, statusFile, displayArg);
+        return fn();
+    });
 }
 function checkoutRelativeForContainment(top, absTarget) {
     const resolvedTop = path.resolve(top);
@@ -265,7 +289,27 @@ function checkoutRelativeForContainment(top, absTarget) {
 }
 function assertPublishTargetSafe(top, targetPath, kind) {
     const abs = path.resolve(targetPath);
-    const leafStat = fs.lstatSync(abs, { throwIfNoEntry: false });
+    const parsed = path.parse(abs);
+    const absSegments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
+    let parentExists = true;
+    let walk = parsed.root;
+    for (const seg of absSegments.slice(0, -1)) {
+        walk = path.join(walk, seg);
+        const lst = fs.lstatSync(walk, { throwIfNoEntry: false });
+        if (lst === undefined) {
+            parentExists = false;
+            break;
+        }
+        if (lst.isDirectory())
+            continue;
+        if (lst.isSymbolicLink()) {
+            const targetStat = fs.statSync(walk, { throwIfNoEntry: false });
+            if (targetStat?.isDirectory())
+                continue;
+        }
+        throw new Error(`refusing to traverse non-directory ancestor at ${targetPath}`);
+    }
+    const leafStat = parentExists ? fs.lstatSync(abs, { throwIfNoEntry: false }) : undefined;
     if (leafStat !== undefined) {
         if (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory()) {
             throw new Error(`refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${targetPath}`);
@@ -276,9 +320,9 @@ function assertPublishTargetSafe(top, targetPath, kind) {
         if (rel === "") {
             throw new Error(`refusing to overwrite checkout root at ${targetPath}`);
         }
-        const realTop = fs.lstatSync(top, { throwIfNoEntry: false })
+        const realTop = fs.statSync(top, { throwIfNoEntry: false }) !== undefined
             ? fs.realpathSync(top)
-            : path.resolve(top);
+            : resolvePreservingLeaf(top);
         const parts = rel.split("/");
         let cur = realTop;
         for (const seg of parts.slice(0, -1)) {
@@ -294,6 +338,17 @@ function assertPublishTargetSafe(top, targetPath, kind) {
         }
     }
 }
+function assertStatusTargetSafe(top, statusFile, displayArg = statusFile) {
+    try {
+        assertPublishTargetSafe(top, statusFile, "file");
+    }
+    catch (err) {
+        throw new CommandError(EXIT.USAGE, `--file ${displayArg}: ${err.message}`);
+    }
+    if (!fs.lstatSync(statusFile, { throwIfNoEntry: false })?.isFile()) {
+        throw new CommandError(EXIT.USAGE, `--file ${displayArg} does not exist (a test-run row never starts a log)`);
+    }
+}
 function publishSafeFile(top, destPath, content) {
     const abs = path.resolve(destPath);
     assertPublishTargetSafe(top, abs, "file");
@@ -320,8 +375,10 @@ function compatPublishLockPath(top, log) {
     const outbox = outboxRoot(top);
     const outboxStat = outbox !== null ? fs.lstatSync(outbox, { throwIfNoEntry: false }) : undefined;
     const usableOutbox = outbox !== null && (outboxStat === undefined || outboxStat.isDirectory()) ? outbox : null;
-    return usableOutbox !== null
-        ? path.join(usableOutbox, "compat-locks", `${key}.bkit-lock`)
+    const compatDir = usableOutbox !== null ? path.join(usableOutbox, "compat-locks") : null;
+    const compatDirStat = compatDir !== null ? fs.lstatSync(compatDir, { throwIfNoEntry: false }) : undefined;
+    return compatDir !== null && (compatDirStat === undefined || compatDirStat.isDirectory())
+        ? path.join(compatDir, `${key}.bkit-lock`)
         : path.join(os.tmpdir(), `bkit-compat-${key}.bkit-lock`);
 }
 function publishCompatViews(top, log, execLog, execReports, inventoried) {
@@ -392,7 +449,8 @@ function publishCompatViews(top, log, execLog, execReports, inventoried) {
  * workflow's active run (since its last workflow-started row), this one included, so a
  * gate re-run under the same attempt still shows.
  */
-function appendTestRun(file, r) {
+function appendTestRun(top, file, r, displayArg = file) {
+    assertStatusTargetSafe(top, file, displayArg);
     const run = r.run ?? nextStepRunInfo(file, r.workflow, r.step).run;
     const row = {
         type: TEST_RUN_ROW,
@@ -417,6 +475,7 @@ function appendTestRun(file, r) {
     const problem = testRunProblem(row);
     if (problem !== null)
         throw new CommandError(EXIT.USAGE, problem);
+    assertStatusTargetSafe(top, file, displayArg);
     fs.appendFileSync(file, appendLine(row));
     return row;
 }
@@ -2230,9 +2289,12 @@ export const testsCommand = {
                 const workflow = str(ctx.flags.workflow);
                 if (statusArg !== undefined && (!workflow || !step))
                     throw new CommandError(EXIT.USAGE, "--file needs --workflow and --step");
+                // Gates are declared and run at the top of the checkout being tested (the
+                // feature worktree), wherever in it the caller happens to stand.
+                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                 const status = statusArg === undefined ? undefined : path.resolve(ctx.cwd, statusArg);
-                if (status !== undefined && !fs.existsSync(status))
-                    throw new CommandError(EXIT.USAGE, `--file ${statusArg} does not exist (a test-run row never starts a log)`);
+                if (status !== undefined)
+                    assertStatusTargetSafe(top, status, statusArg);
                 if (ctx.flags.ciRun !== undefined || ctx.flags.ciUrl !== undefined) {
                     const active = status === undefined ? undefined : readRuns(status).at(-1);
                     const selection = active?.ciSelection;
@@ -2272,14 +2334,13 @@ export const testsCommand = {
                             "The local gate was not run.",
                             "",
                         ].join("\n");
-                        const ciTop = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                         const ciBytes = Buffer.from(text, "utf8");
                         try {
                             const targets = [...new Set([artifact, logArg])].map((dest) => path.resolve(ctx.cwd, dest));
                             for (const out of targets)
-                                assertPublishTargetSafe(ciTop, out, "file");
+                                assertPublishTargetSafe(top, out, "file");
                             for (const out of targets)
-                                publishSafeFile(ciTop, out, { bytes: ciBytes });
+                                publishSafeFile(top, out, { bytes: ciBytes });
                         }
                         catch (err) {
                             ctx.log(`--artifact ${artifact}: ${err.message}`);
@@ -2296,7 +2357,7 @@ export const testsCommand = {
                             workflowPath: selection.workflowPath,
                             headSha: selection.headSha,
                         };
-                        const row = appendTestRun(status, {
+                        const row = withStatusAppendLock(top, status, () => appendTestRun(top, status, {
                             workflow,
                             step: step,
                             attempt,
@@ -2309,7 +2370,7 @@ export const testsCommand = {
                             artifact,
                             evidence,
                             ...failedTestsField((selection.failedJobs ?? []).map((job) => `job:${job}`)),
-                        });
+                        }, statusArg), statusArg);
                         ctx.emit({
                             source: "ci",
                             verdict: "FAIL",
@@ -2331,9 +2392,6 @@ export const testsCommand = {
                 if (!/^[0-9]+$/.test(tailRaw)) {
                     throw new CommandError(EXIT.USAGE, `--tail must be a non-negative integer, got "${tailRaw}"`);
                 }
-                // Gates are declared and run at the top of the checkout being tested (the
-                // feature worktree), wherever in it the caller happens to stand.
-                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                 const passSteps = str(ctx.flags.sincePassOf)
                     ?.split(",")
                     .map((s) => s.trim())
@@ -2401,7 +2459,7 @@ export const testsCommand = {
                         : `only deleted files that no file mentions changed since ${sinceRaw} — nothing to run`);
                     const row = status === undefined
                         ? null
-                        : appendTestRun(status, {
+                        : withStatusAppendLock(top, status, () => appendTestRun(top, status, {
                             workflow: workflow,
                             step: step,
                             attempt,
@@ -2413,7 +2471,7 @@ export const testsCommand = {
                             artifact: undefined,
                             source: "local",
                             tested,
-                        });
+                        }, statusArg), statusArg);
                     ctx.emit({
                         source: "local",
                         verdict: "PASS",
@@ -2604,7 +2662,7 @@ export const testsCommand = {
                     });
                     const row = status === undefined
                         ? null
-                        : withStatusAppendLock(status, () => {
+                        : withStatusAppendLock(top, status, () => {
                             const { run: nextRun, workflowStartedAt } = nextStepRunInfo(status, workflow, step);
                             let localEvidence;
                             if (!couldNotRun) {
@@ -2712,7 +2770,7 @@ export const testsCommand = {
                                     }
                                 }
                             }
-                            return appendTestRun(status, {
+                            return appendTestRun(top, status, {
                                 workflow: workflow,
                                 step: step,
                                 attempt,
@@ -2727,8 +2785,8 @@ export const testsCommand = {
                                 tested,
                                 ...failedFields,
                                 localEvidence,
-                            });
-                        });
+                            }, statusArg);
+                        }, statusArg);
                     // Publish compatibility views only after private sealing and formal row publication complete.
                     if (logPublishFailed === null) {
                         try {
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 257f79394..e140ea5b9 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -487,3 +487,7 @@
 {"schema":3,"ts":1796017991229,"firstTs":1794458052291,"updates":2,"kind":"deferral","key":"922-pre-push-load-challenge-low-bkit-core-engine-checks-after-github-ts-358","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals"},"references":["922-pre-push-load"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"On every push, `bkit check` runs after the hook has unset `BKIT_GH_TOKEN`, so `ghAsEngine` falls back to the shell's `GH_TOKEN` or the `gh` keyring and `buildGithubProjectTokenScopeAdvisory` probes the wrong token: a `GH_TOKEN` without the `project` scope prints \"Give `BKIT_GH_TOKEN` Projects read & write\" into `tmp/pre-push.log` although the PAT is fine, and an agent reading the log rotates a working token. Only the `gh-mcp` advisory got the `BKIT_PRE_PUSH_LOGGED` skip","description":"LOW build challenge finding at .bkit/core/engine/checks/after/github.ts:369: On every push, `bkit check` runs after the hook has unset `BKIT_GH_TOKEN`, so `ghAsEngine` falls back to the shell's `GH_TOKEN` or the `gh` keyring and `buildGithubProjectTokenScopeAdvisory` probes the wrong token: a `GH_TOKEN` without the `project` scope prints \"Give `BKIT_GH_TOKEN` Projects read & write\" into `tmp/pre-push.log` although the PAT is fine, and an agent reading the log rotates a working token. Only the `gh-mcp` advisory got the `BKIT_PRE_PUSH_LOGGED` skip. Done when: `buildGithubProjectTokenScopeAdvisory` returns `null` when `BKIT_PRE_PUSH_LOGGED` is set (beside its `isCloudOrCi()` short-circuit), the same as `detectGhMcpToken`'s call site in `runPostInstallCheck`, and `dist/checks/after/github.js` is rebuilt; no other `bkit check` advisory names `BKIT_GH_TOKEN` while that token is unset on purpose.","source":".bkit/core/engine/checks/after/github.ts:369","status":"OPEN"}
 {"schema":3,"ts":1796116024116,"firstTs":1796116024116,"updates":1,"kind":"deferral","key":"1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-junit-ts-213","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1052-helper-timers-build"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`resolvePreservingLeaf` throws an uncaught `ENOENT` when an existing ancestor directory of a target path is a dangling symlink","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/junit.ts:213: `resolvePreservingLeaf` throws an uncaught `ENOENT` when an existing ancestor directory of a target path is a dangling symlink. Done when: `resolvePreservingLeaf` in `.bkit/core/engine/commands/workflow/junit.ts` handles `ENOENT` from `fs.realpathSync(cur)` when an existing ancestor `cur` is a dangling symlink (walking up to the nearest resolvable ancestor or returning `abs`), so `bkit tests base --diagnose` exits 0 with `verdict: \"unknown\"` instead of throwing an uncaught error (matching `.bkit/core/.bkit/cli.md` § `tests` and `docs/security.md` § Input validation).","source":".bkit/core/engine/commands/workflow/junit.ts:213","status":"OPEN"}
 {"schema":3,"ts":1796116024117,"firstTs":1796116024117,"updates":1,"kind":"deferral","key":"1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-ts-2490","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1052-helper-timers-build"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`helperSnapshot` accepts pre-existing group/world-writable or foreign-owned snapshot files and creates directories before validating flags","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/tests.ts:2490: `helperSnapshot` accepts pre-existing group/world-writable or foreign-owned snapshot files and creates directories before validating flags. Done when: `tests progress` validates `--who`, `--checkout`, `--invocation`, and `--budget-ms` before calling `fs.mkdirSync`, and `helperSnapshot` in `.bkit/core/engine/commands/workflow/tests.ts` refuses any pre-existing snapshot file whose POSIX mode has group/world write bits (`(stat.mode & 0o022) !== 0`) or whose `stat.uid` differs from `process.getuid()` (keeping existing owner `0o644` and `0o600` snapshot tests passing, per `docs/security.md` § Shell-Edit Inspection and `docs/data-schema.md` § Private outbox records), and rebuild `dist/commands/workflow/tests.js` to match.","source":".bkit/core/engine/commands/workflow/tests.ts:2490","status":"OPEN"}
+{"schema":3,"ts":1796134511266,"firstTs":1796134511266,"updates":1,"kind":"deferral","key":"1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-junit-ts-434","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1052-helper-timers-build"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`runTestFile` crashes with uncaught `EISDIR` and leaks `bkit-test-report-*` temp directories when `$BKIT_TEST_REPORT` is a directory or symlink","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/junit.ts:434: `runTestFile` crashes with uncaught `EISDIR` and leaks `bkit-test-report-*` temp directories when `$BKIT_TEST_REPORT` is a directory or symlink. Done when: `runTestFile` in `.bkit/core/engine/commands/workflow/junit.ts` wraps execution and report reading in `try { ... } finally { fs.rmSync(dir, { recursive: true, force: true }); }` and checks `fs.lstatSync(report, { throwIfNoEntry: false })?.isFile()` before reading `$BKIT_TEST_REPORT`, returning `cases: null` without crashing with `EISDIR`, following symlinks, or leaking `bkit-test-report-*` temp directories (matching `docs/security.md` § Input validation and `docs/testing.md` § Test reports), with `dist/commands/workflow/junit.js` rebuilt to match.","source":".bkit/core/engine/commands/workflow/junit.ts:434","status":"OPEN"}
+{"schema":3,"ts":1796134511267,"firstTs":1796134511267,"updates":1,"kind":"deferral","key":"1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-521","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1052-helper-timers-build"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`readPriorDiagOutputs` calls `fs.lstatSync` outside its `try/catch`, crashing `tests base --diagnose` with uncaught `ENOTDIR` when an outbox diagnostic parent is a file","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:521: `readPriorDiagOutputs` calls `fs.lstatSync` outside its `try/catch`, crashing `tests base --diagnose` with uncaught `ENOTDIR` when an outbox diagnostic parent is a file. Done when: `readPriorDiagOutputs` in `.bkit/core/engine/commands/workflow/tests-base.ts` moves `fs.lstatSync(receiptsDir, { throwIfNoEntry: false })` inside its `try/catch` block so a non-directory `gate-diagnostics` or `gate-diagnostics/{id}` file in the private outbox logs a bounded warning and returns `{ ok: false, outputs }` (`sourceStatus: \"changed\"`, `verdict: \"unknown\"`, exit 0) instead of crashing `bkit tests base --diagnose` with an uncaught `ENOTDIR` (matching `docs/observability.md` § Correlation and `docs/data-schema.md` § Private outbox records), with `dist/commands/workflow/tests-base.js` rebuilt to match.","source":".bkit/core/engine/commands/workflow/tests-base.ts:521","status":"OPEN"}
+{"schema":3,"ts":1796134511268,"firstTs":1796134511268,"updates":1,"kind":"deferral","key":"1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-428","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1052-helper-timers-build"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`verifyBoundCapture` checks `entry.sealedRel.startsWith(\"reports/\")` before path normalization, letting `reports/../` read non-report files inside `evidenceDir` as JUnit reports","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:428: `verifyBoundCapture` checks `entry.sealedRel.startsWith(\"reports/\")` before path normalization, letting `reports/../` read non-report files inside `evidenceDir` as JUnit reports. Done when: `verifyBoundCapture` in `.bkit/core/engine/commands/workflow/tests-base.ts` normalizes both `entry.rel` and `entry.sealedRel` via `safeRelative` and requires `safeEntryRel === entry.rel` and `safeSealedRel === \"reports/\" + safeEntryRel` so `reports/../` segments cannot read sibling files inside `evidenceDir` as JUnit reports (per `docs/security.md` § Input validation and `docs/data-schema.md` § Private outbox records), with `dist/commands/workflow/tests-base.js` rebuilt to match.","source":".bkit/core/engine/commands/workflow/tests-base.ts:428","status":"OPEN"}
+{"schema":3,"ts":1796134511269,"firstTs":1796134511269,"updates":1,"kind":"deferral","key":"1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-1081","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1052-helper-timers-build"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`tests base --out` writes directly via `fs.writeFileSync(outFull)` instead of atomic stage-and-rename, overwriting hard-linked files in place and leaving a symlink-swap TOCTOU window","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:1081: `tests base --out` writes directly via `fs.writeFileSync(outFull)` instead of atomic stage-and-rename, overwriting hard-linked files in place and leaving a symlink-swap TOCTOU window. Done when: `tests-base.ts:1078-1081` publishes `--out` atomically via an exclusive sibling stage file (`flag: \"wx\"`) followed by `assertSafeOutTarget(top, outFull)` and `fs.renameSync(stage, outFull)` (cleaning up the stage file in `finally`, matching `publishSafeFile` in `tests.ts`), so hard-linked targets and concurrent symlink swaps cannot overwrite an external inode in place (per `docs/security.md` § Trust boundaries and § Input validation), with `dist/commands/workflow/tests-base.js` rebuilt to match.","source":".bkit/core/engine/commands/workflow/tests-base.ts:1081","status":"OPEN"}
