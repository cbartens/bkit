diff --git a/.bkit/core/engine/commands/workflow/junit.test.ts b/.bkit/core/engine/commands/workflow/junit.test.ts
index 61b43149a..310b6cfe5 100644
--- a/.bkit/core/engine/commands/workflow/junit.test.ts
+++ b/.bkit/core/engine/commands/workflow/junit.test.ts
@@ -154,3 +154,99 @@ describe("underTestsLock", () => {
     expect(underTestsLock(() => 0)).toEqual({ exitCode: 0, lock: "gate", status: null });
   });
 });
+
+describe("JUnit report symlink containment", () => {
+  it("inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories", async () => {
+    const { inventoryJunitReports, readFailureReports } = await import("./junit");
+    const root = fs.realpathSync(tmp());
+    const reportsDir = path.join(root, "reports");
+    const externalDir = path.join(root, "external");
+    fs.mkdirSync(path.join(reportsDir, "nested"), { recursive: true });
+    fs.mkdirSync(path.join(externalDir, "sub"), { recursive: true });
+
+    fs.writeFileSync(
+      path.join(reportsDir, "real.xml"),
+      report('<testcase name="real-fail"><failure message="boom"/></testcase>'),
+    );
+    fs.writeFileSync(
+      path.join(reportsDir, "nested", "inner.xml"),
+      report('<testcase name="inner-pass"/>'),
+    );
+    fs.writeFileSync(
+      path.join(externalDir, "secret-leaf.xml"),
+      report('<testcase name="leaked-leaf"><failure message="secret"/></testcase>'),
+    );
+    fs.writeFileSync(
+      path.join(externalDir, "sub", "secret-dir.xml"),
+      report('<testcase name="leaked-subdir"><failure message="secret"/></testcase>'),
+    );
+
+    fs.symlinkSync(
+      path.join(externalDir, "secret-leaf.xml"),
+      path.join(reportsDir, "leaf-link.xml"),
+    );
+    fs.symlinkSync(path.join(externalDir, "sub"), path.join(reportsDir, "linked-sub"), "dir");
+    fs.symlinkSync(path.join(reportsDir, "real.xml"), path.join(reportsDir, "intra-leaf-link.xml"));
+    fs.symlinkSync(path.join(reportsDir, "nested"), path.join(reportsDir, "intra-dir-link"), "dir");
+
+    const inventoried = inventoryJunitReports(reportsDir);
+    expect(inventoried.map((entry) => entry.rel)).toEqual(["nested/inner.xml", "real.xml"]);
+    expect(inventoried.flatMap((entry) => entry.cases.map((c) => c.name))).toEqual([
+      "inner-pass",
+      "real-fail",
+    ]);
+
+    const failures = readFailureReports(reportsDir);
+    expect(failures).not.toBeNull();
+    expect(failures?.all.map((c) => c.name)).toEqual(["real-fail"]);
+    expect(failures?.distinct.map((c) => c.name)).toEqual(["real-fail"]);
+    expect(failures?.hashes.size).toBe(1);
+    expect(failures?.hashes.has("real.xml")).toBe(true);
+
+    const linksOnlyDir = path.join(root, "links-only");
+    fs.mkdirSync(linksOnlyDir, { recursive: true });
+    fs.symlinkSync(
+      path.join(externalDir, "secret-leaf.xml"),
+      path.join(linksOnlyDir, "leaf-link.xml"),
+    );
+    fs.symlinkSync(path.join(externalDir, "sub"), path.join(linksOnlyDir, "linked-sub"), "dir");
+    expect(inventoryJunitReports(linksOnlyDir)).toEqual([]);
+    expect(readFailureReports(linksOnlyDir)).toBeNull();
+  });
+
+  it("checkoutRelPath resolves symlinked directories before checking checkout containment", async () => {
+    const { checkoutRelPath } = await import("./junit");
+    const root = fs.realpathSync(tmp());
+    const top = path.join(root, "repo");
+    const outside = path.join(root, "outside");
+    fs.mkdirSync(path.join(top, "docs"), { recursive: true });
+    fs.mkdirSync(path.join(top, "src", "real-dir"), { recursive: true });
+    fs.mkdirSync(outside, { recursive: true });
+
+    fs.writeFileSync(path.join(outside, "secret.txt"), "outside\n");
+    fs.writeFileSync(path.join(top, "src", "real-dir", "tracked.ts"), "export const x = 1;\n");
+
+    fs.symlinkSync(outside, path.join(top, "docs", "escape-link"), "dir");
+    fs.symlinkSync(path.join(top, "src", "real-dir"), path.join(top, "docs", "intra-link"), "dir");
+    const topAlias = path.join(root, "repo-alias");
+    fs.symlinkSync(top, topAlias, "dir");
+
+    expect(checkoutRelPath(top, path.join(top, "docs", "escape-link", "secret.txt"))).toBeNull();
+    expect(
+      checkoutRelPath(top, path.join(top, "docs", "escape-link", "nested", "missing.json")),
+    ).toBeNull();
+    expect(checkoutRelPath(top, path.join(top, "docs", "intra-link", "tracked.ts"))).toBe(
+      "src/real-dir/tracked.ts",
+    );
+    expect(checkoutRelPath(top, path.join(top, "docs", "intra-link", "planned.ts"))).toBe(
+      "src/real-dir/planned.ts",
+    );
+    expect(checkoutRelPath(topAlias, path.join(top, "src", "real-dir", "tracked.ts"))).toBe(
+      "src/real-dir/tracked.ts",
+    );
+    expect(checkoutRelPath(top, path.join(topAlias, "src", "real-dir", "tracked.ts"))).toBe(
+      "src/real-dir/tracked.ts",
+    );
+    expect(checkoutRelPath(top, top)).toBeNull();
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/junit.ts b/.bkit/core/engine/commands/workflow/junit.ts
index 29c4d3b37..39ab8e167 100644
--- a/.bkit/core/engine/commands/workflow/junit.ts
+++ b/.bkit/core/engine/commands/workflow/junit.ts
@@ -203,34 +203,45 @@ export function failedTestsField(names: readonly string[]): {
     : { failedTests: unique };
 }
 
-/** Resolve existing ancestor directories without dereferencing `target` itself. */
-export function resolvePreservingLeaf(target: string): string {
+function resolveSegments(target: string, preserveLeaf: boolean, depth = 0): string {
   const abs = path.resolve(target);
-  const tail: string[] = [path.basename(abs)];
-  let cur = path.dirname(abs);
-  while (cur !== path.dirname(cur)) {
-    if (fs.lstatSync(cur, { throwIfNoEntry: false }) !== undefined) {
-      return path.join(fs.realpathSync(cur), ...tail.reverse());
+  if (depth > 40) return abs;
+  const parsed = path.parse(abs);
+  const segments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
+  if (segments.length === 0) return abs;
+  const limit = preserveLeaf ? segments.length - 1 : segments.length;
+  let cur = parsed.root;
+  for (let i = 0; i < limit; i++) {
+    const next = path.join(cur, segments[i]!);
+    const lst = fs.lstatSync(next, { throwIfNoEntry: false });
+    if (lst === undefined) {
+      return path.join(cur, ...segments.slice(i));
+    }
+    if (lst.isDirectory()) {
+      cur = next;
+      continue;
+    }
+    if (lst.isSymbolicLink()) {
+      const linkTarget = path.resolve(cur, fs.readlinkSync(next));
+      return resolveSegments(
+        path.join(linkTarget, ...segments.slice(i + 1)),
+        preserveLeaf,
+        depth + 1,
+      );
     }
-    tail.push(path.basename(cur));
-    cur = path.dirname(cur);
+    return path.join(next, ...segments.slice(i + 1));
   }
-  return abs;
+  return preserveLeaf ? path.join(cur, segments[segments.length - 1]!) : cur;
+}
+
+/** Resolve existing ancestor directories without dereferencing `target` itself. */
+export function resolvePreservingLeaf(target: string): string {
+  return resolveSegments(target, true);
 }
 
 /** Normalized POSIX path inside `top`, or null when `fullPath` lies outside `top`. */
 export function checkoutRelPath(top: string, fullPath: string): string | null {
-  const direct = path.relative(top, path.resolve(fullPath));
-  if (
-    direct !== "" &&
-    direct !== ".." &&
-    !direct.startsWith(`..${path.sep}`) &&
-    !path.isAbsolute(direct)
-  ) {
-    const posixDirect = direct.split(path.sep).join("/");
-    return posixDirect.split("/").includes("..") ? null : posixDirect;
-  }
-  const realTop = fs.lstatSync(top, { throwIfNoEntry: false }) ? fs.realpathSync(top) : top;
+  const realTop = resolveSegments(top, false);
   const rel = path.relative(realTop, resolvePreservingLeaf(fullPath));
   if (rel === "" || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))
     return null;
@@ -251,19 +262,54 @@ export interface InventoryReport {
 export const fileHash = (file: string): string =>
   createHash("sha256").update(fs.readFileSync(file)).digest("hex");
 
+function listContainedXmlFiles(dir: string): { fsRel: string; rel: string }[] {
+  const dirStat = fs.lstatSync(dir, { throwIfNoEntry: false });
+  if (!dirStat || !dirStat.isDirectory()) return [];
+  const realDir = fs.realpathSync(dir);
+  const results: { fsRel: string; rel: string }[] = [];
+  const visit = (relSegments: string[]) => {
+    const currentDir = path.join(dir, ...relSegments);
+    for (const name of fs.readdirSync(currentDir)) {
+      if (name === "" || name === "." || name === "..") continue;
+      const nextSegments = [...relSegments, name];
+      const full = path.join(dir, ...nextSegments);
+      const st = fs.lstatSync(full, { throwIfNoEntry: false });
+      if (!st) continue;
+      if (st.isDirectory()) {
+        const subRel = path.relative(realDir, fs.realpathSync(full));
+        if (
+          subRel !== "" &&
+          subRel !== ".." &&
+          !subRel.startsWith(`..${path.sep}`) &&
+          !path.isAbsolute(subRel)
+        ) {
+          visit(nextSegments);
+        }
+      } else if (st.isFile() && name.endsWith(".xml")) {
+        const fileRel = path.relative(realDir, fs.realpathSync(full));
+        if (
+          fileRel !== "" &&
+          fileRel !== ".." &&
+          !fileRel.startsWith(`..${path.sep}`) &&
+          !path.isAbsolute(fileRel)
+        ) {
+          results.push({
+            fsRel: nextSegments.join(path.sep),
+            rel: nextSegments.join("/"),
+          });
+        }
+      }
+    }
+  };
+  visit([]);
+  return results;
+}
+
 /** Inventory every regular `*.xml` report under `dir` (including passing-only XML) in deterministic order. */
 export function inventoryJunitReports(dir: string): InventoryReport[] {
-  if (!fs.existsSync(dir)) return [];
-  const entries = (fs.readdirSync(dir, { recursive: true }) as string[])
-    .filter((f) => f.endsWith(".xml") && fs.lstatSync(path.join(dir, f)).isFile())
-    .map((f) => ({ fsRel: f, rel: f.split(path.sep).join("/") }))
-    .filter(
-      ({ rel }) =>
-        rel !== "" &&
-        !rel.startsWith("/") &&
-        !rel.split("/").some((seg) => seg === "" || seg === "." || seg === ".."),
-    )
-    .sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));
+  const entries = listContainedXmlFiles(dir).sort((a, b) =>
+    a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0,
+  );
   return entries.map(({ fsRel, rel }) => {
     const rawBytes = fs.readFileSync(path.join(dir, fsRel));
     const sha256 = createHash("sha256").update(rawBytes).digest("hex");
@@ -283,14 +329,12 @@ export function inventoryJunitReports(dir: string): InventoryReport[] {
 
 /** Preserve every formal occurrence; a copied report contributes only once to a legacy summary. */
 export function readFailureReports(dir: string): FailureReports | null {
-  const xml = (fs.readdirSync(dir, { recursive: true }) as string[]).filter(
-    (f) => f.endsWith(".xml") && fs.statSync(path.join(dir, f)).isFile(),
-  );
+  const xml = listContainedXmlFiles(dir);
   if (xml.length === 0) return null;
   const hashes = new Map<string, string>();
   const seen = new Map<string, JunitCase[]>();
-  const all = xml.flatMap((file) => {
-    const bytes = fs.readFileSync(path.join(dir, file));
+  const all = xml.flatMap(({ fsRel }) => {
+    const bytes = fs.readFileSync(path.join(dir, fsRel));
     const hash = createHash("sha256").update(bytes).digest("hex");
     const copy = seen.get(hash);
     const failures =
@@ -299,7 +343,7 @@ export function readFailureReports(dir: string): FailureReports | null {
         (c) => c.state === "failure" || c.state === "error",
       );
     seen.set(hash, failures);
-    if (failures.length > 0) hashes.set(file, hash);
+    if (failures.length > 0) hashes.set(fsRel, hash);
     return failures;
   });
   return { all, distinct: [...seen.values()].flat(), hashes };
diff --git a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
index 9fd12a9a3..0341740ed 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
@@ -3126,3 +3126,271 @@ describe("group 2 output containment and removed diagnostic receipts", () => {
     });
   });
 });
+
+describe("group 3 symlinked checkout alias and --out containment", () => {
+  let g3SpecSeq = 0;
+  async function runGateAt(
+    f: ProducerFixture,
+    invokeCwd: string,
+    gateSpec: GateRunSpec,
+    opts: { log: string; statusFile: string; step: string },
+  ) {
+    g3SpecSeq += 1;
+    const specFile = path.join(f.root, `g3-gate-spec-${g3SpecSeq}.json`);
+    fs.writeFileSync(specFile, JSON.stringify(gateSpec));
+    vi.stubEnv("BKIT_GATE_SPEC_FILE", specFile);
+    return await bkit(
+      invokeCwd,
+      "tests",
+      "run",
+      "--gate=bkit:gate:static-unit",
+      "--workflow=build",
+      `--step=${opts.step}`,
+      `--file=${opts.statusFile}`,
+      `--log=${opts.log}`,
+    );
+  }
+
+  async function runBaseExpectingRejection(cwd: string, ...argv: string[]): Promise<boolean> {
+    try {
+      const res = await bkit(cwd, ...argv);
+      return res.code !== 0;
+    } catch {
+      return true;
+    }
+  }
+
+  it("verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias", async () => {
+    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    const symlinkCwd = path.join(f.root, "repo-alias");
+    fs.symlinkSync(f.cwd, symlinkCwd, "dir");
+
+    const seedStatus = fs.readFileSync(f.status, "utf8");
+    const relStatusReal = "state/status-real.jsonl";
+    const relStatusAlias = "state/status-alias.jsonl";
+    write(f.cwd, relStatusReal, seedStatus);
+    write(f.cwd, relStatusAlias, seedStatus);
+
+    const failSpec: GateRunSpec = {
+      logLine: "symlink-checkout-alias-gate",
+      reports: {
+        "gate.xml":
+          '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
+      },
+    };
+
+    const relLogReal = "evidence/gate-from-real.log";
+    const gateFromReal = await runGateAt(f, f.cwd, failSpec, {
+      log: relLogReal,
+      statusFile: relStatusReal,
+      step: "build-group-gate-real",
+    });
+    expect(gateFromReal.code, gateFromReal.err).toBe(1);
+
+    const diagViaAlias = await bkit(
+      symlinkCwd,
+      "tests",
+      "base",
+      `--log=${relLogReal}`,
+      `--file=${relStatusReal}`,
+      "--workflow=build",
+      `--out=${path.join(f.root, "diag-via-alias.json")}`,
+      "--diagnose",
+    );
+    expect(diagViaAlias.code, diagViaAlias.err).toBe(0);
+    expect(diagViaAlias.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+      formalFailures: 1,
+    });
+
+    const relLogAlias = "evidence/gate-from-alias.log";
+    const gateFromAlias = await runGateAt(f, symlinkCwd, failSpec, {
+      log: relLogAlias,
+      statusFile: relStatusAlias,
+      step: "build-group-gate-alias",
+    });
+    expect(gateFromAlias.code, gateFromAlias.err).toBe(1);
+
+    const diagViaReal = await bkit(
+      f.cwd,
+      "tests",
+      "base",
+      `--log=${relLogAlias}`,
+      `--file=${relStatusAlias}`,
+      "--workflow=build",
+      `--out=${path.join(f.root, "diag-via-real.json")}`,
+      "--diagnose",
+    );
+    expect(diagViaReal.code, diagViaReal.err).toBe(0);
+    expect(diagViaReal.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+      formalFailures: 1,
+    });
+
+    const diagCrossLog = await bkit(
+      symlinkCwd,
+      "tests",
+      "base",
+      `--log=${path.join(f.cwd, relLogAlias)}`,
+      `--file=${relStatusAlias}`,
+      "--workflow=build",
+      `--out=${path.join(f.root, "diag-cross-log.json")}`,
+      "--diagnose",
+    );
+    expect(diagCrossLog.code, diagCrossLog.err).toBe(0);
+    expect(diagCrossLog.json.diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+      formalFailures: 1,
+    });
+
+    const leafSymLog = "evidence/leaf-symlink.log";
+    fs.symlinkSync(path.join(f.cwd, relLogReal), path.join(f.cwd, leafSymLog));
+    const diagLeafSym = await bkit(
+      symlinkCwd,
+      "tests",
+      "base",
+      `--log=${leafSymLog}`,
+      `--file=${relStatusReal}`,
+      "--workflow=build",
+      `--out=${path.join(f.root, "diag-leaf-sym.json")}`,
+      "--diagnose",
+    );
+    expect(diagLeafSym.code, diagLeafSym.err).toBe(0);
+    expect(diagLeafSym.json.diagnostic).toMatchObject({
+      verdict: "unknown",
+      evidenceStatus: "unverified",
+      formalFailures: null,
+      files: [],
+    });
+  });
+
+  it("refuses to overwrite a symlink target at --out", async () => {
+    const f = producerFixture({
+      "tests/a.test.ts": spec({ x: "pass" }),
+      "tracked-victim.json": "KEEP_TRACKED_OUT\n",
+    });
+    const relLog = "evidence/gate.log";
+    await runFailedGate(
+      f,
+      {
+        logLine: "out-symlink-gate",
+        reports: {
+          "gate.xml":
+            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
+        },
+      },
+      { log: relLog },
+    );
+
+    const extPlansVictim = path.join(f.root, "ext-plans-victim.json");
+    const extEvidenceVictim = path.join(f.root, "ext-evidence-victim.json");
+    const extOutsideVictim = path.join(f.root, "ext-outside-victim.json");
+    const extAncestorDir = path.join(f.root, "ext-ancestor-dir");
+    const extAncestorVictim = path.join(extAncestorDir, "existing.json");
+    fs.mkdirSync(extAncestorDir, { recursive: true });
+    fs.writeFileSync(extPlansVictim, "KEEP_PLANS_VICTIM\n");
+    fs.writeFileSync(extEvidenceVictim, "KEEP_EVIDENCE_VICTIM\n");
+    fs.writeFileSync(extOutsideVictim, "KEEP_OUTSIDE_VICTIM\n");
+    fs.writeFileSync(extAncestorVictim, "KEEP_ANCESTOR_VICTIM\n");
+
+    const plansLogsDir = path.join(f.cwd, "docs/plans/202611/logs/1-x");
+    fs.mkdirSync(plansLogsDir, { recursive: true });
+    const plansSymOut = "docs/plans/202611/logs/1-x/sym-out.json";
+    const evidenceSymOut = "evidence/sym-out.json";
+    const trackedSymOut = "docs/plans/202611/logs/1-x/tracked-sym-out.json";
+    const outsideSymOut = path.join(f.root, "outside-sym-out.json");
+    const dirAsOut = "docs/plans/202611/logs/1-x/dir-as-out.json";
+    fs.symlinkSync(extPlansVictim, path.join(f.cwd, plansSymOut));
+    fs.symlinkSync(extEvidenceVictim, path.join(f.cwd, evidenceSymOut));
+    fs.symlinkSync(path.join(f.cwd, "tracked-victim.json"), path.join(f.cwd, trackedSymOut));
+    fs.symlinkSync(extOutsideVictim, outsideSymOut);
+    fs.symlinkSync(extAncestorDir, path.join(f.cwd, "docs/plans/202611/linked-out-dir"), "dir");
+    fs.mkdirSync(path.join(f.cwd, dirAsOut), { recursive: true });
+
+    const baseDiagArgs = (outPath: string) => [
+      "tests",
+      "base",
+      `--log=${relLog}`,
+      `--file=${f.status}`,
+      "--workflow=build",
+      `--out=${outPath}`,
+      "--diagnose",
+    ];
+    const basePlainArgs = (outPath: string) => [
+      "tests",
+      "base",
+      `--log=${relLog}`,
+      `--file=${f.status}`,
+      "--workflow=build",
+      `--out=${outPath}`,
+    ];
+
+    expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(plansSymOut))).toBe(true);
+    expect(fs.readFileSync(extPlansVictim, "utf8")).toBe("KEEP_PLANS_VICTIM\n");
+
+    expect(await runBaseExpectingRejection(f.cwd, ...basePlainArgs(plansSymOut))).toBe(true);
+    expect(fs.readFileSync(extPlansVictim, "utf8")).toBe("KEEP_PLANS_VICTIM\n");
+
+    expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(evidenceSymOut))).toBe(true);
+    expect(fs.readFileSync(extEvidenceVictim, "utf8")).toBe("KEEP_EVIDENCE_VICTIM\n");
+
+    expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(trackedSymOut))).toBe(true);
+    expect(fs.readFileSync(path.join(f.cwd, "tracked-victim.json"), "utf8")).toBe(
+      "KEEP_TRACKED_OUT\n",
+    );
+
+    expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(outsideSymOut))).toBe(true);
+    expect(fs.readFileSync(extOutsideVictim, "utf8")).toBe("KEEP_OUTSIDE_VICTIM\n");
+
+    expect(
+      await runBaseExpectingRejection(
+        f.cwd,
+        ...baseDiagArgs("docs/plans/202611/linked-out-dir/existing.json"),
+      ),
+    ).toBe(true);
+    expect(fs.readFileSync(extAncestorVictim, "utf8")).toBe("KEEP_ANCESTOR_VICTIM\n");
+
+    expect(
+      await runBaseExpectingRejection(
+        f.cwd,
+        ...baseDiagArgs("docs/plans/202611/linked-out-dir/new-leaf.json"),
+      ),
+    ).toBe(true);
+    expect(fs.existsSync(path.join(extAncestorDir, "new-leaf.json"))).toBe(false);
+
+    expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(dirAsOut))).toBe(true);
+
+    // Clean up the untracked symlink under evidence/ and verify legitimate OS-level symlinks above top and outbox paths still work.
+    fs.rmSync(path.join(f.cwd, evidenceSymOut), { force: true });
+    const osAliasParent = path.join(f.root, "os-alias-parent");
+    fs.symlinkSync(f.root, osAliasParent, "dir");
+    const aliasCwd = path.join(osAliasParent, "repo");
+    const legitCheckoutOut = "docs/plans/202611/logs/1-x/legit-out.json";
+    const legitAliasRes = await bkit(aliasCwd, ...baseDiagArgs(legitCheckoutOut));
+    expect(legitAliasRes.code, legitAliasRes.err).toBe(0);
+    expect(
+      JSON.parse(fs.readFileSync(path.join(f.cwd, legitCheckoutOut), "utf8")).diagnostic,
+    ).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+    });
+
+    const outbox = outboxRoot(f.cwd);
+    expect(outbox).not.toBeNull();
+    const legitOutboxOut = path.join(String(outbox), "legit-outbox-base.json");
+    const legitOutboxRes = await bkit(f.cwd, ...baseDiagArgs(legitOutboxOut));
+    expect(legitOutboxRes.code, legitOutboxRes.err).toBe(0);
+    expect(JSON.parse(fs.readFileSync(legitOutboxOut, "utf8")).diagnostic).toMatchObject({
+      verdict: "PASS",
+      sourceStatus: "verified",
+      evidenceStatus: "complete",
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index 50b584ba8..d09599c9a 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -40,6 +40,7 @@ import {
   parseJunit,
   readFailureReports,
   reportFailures,
+  resolvePreservingLeaf,
   runTestFile,
   type CapturedReportEntry,
   type JunitCase,
@@ -180,6 +181,7 @@ function selectGateReceipt(
   });
   const startedRow = start >= 0 ? rows[start] : undefined;
   const workflowStartedAt = typeof startedRow?.at === "string" ? startedRow.at : null;
+  const resolvedGateLog = resolvePreservingLeaf(gateLog);
   const candidates = rows
     .slice(start + 1)
     .filter(
@@ -187,7 +189,7 @@ function selectGateReceipt(
         row.workflow === workflow &&
         row.type === "test-run" &&
         typeof row.log === "string" &&
-        path.resolve(cwd, row.log) === gateLog,
+        resolvePreservingLeaf(path.resolve(cwd, row.log)) === resolvedGateLog,
     );
   if (candidates.length === 0) return { status: "none", workflowStartedAt };
   if (candidates.length > 1) return { status: "ambiguous", workflowStartedAt };
@@ -294,6 +296,7 @@ function manifestMatchesReceipt(
       ? null
       : null;
   if (receipt.failedTests !== undefined && !Array.isArray(receipt.failedTests)) return false;
+  const resolvedGateLog = resolvePreservingLeaf(gateLog);
   return (
     m.workflow === receipt.workflow &&
     m.workflowStartedAt === workflowStartedAt &&
@@ -309,8 +312,8 @@ function manifestMatchesReceipt(
     m.scope === receipt.scope &&
     typeof receipt.log === "string" &&
     m.log === receipt.log &&
-    path.resolve(cwd, receipt.log) === gateLog &&
-    path.resolve(m.resolvedLog) === gateLog &&
+    resolvePreservingLeaf(path.resolve(cwd, receipt.log)) === resolvedGateLog &&
+    resolvePreservingLeaf(m.resolvedLog) === resolvedGateLog &&
     m.artifact === (receipt.artifact ?? null) &&
     m.tested === (receipt.tested ?? null) &&
     m.failedTestsTruncated === (receipt.failedTestsTruncated === true) &&
@@ -746,9 +749,10 @@ function diagnoseFailures(
         }
       }
 
+      const statusRel = checkoutRelPath(top, statusPath);
       const changed = [...changes.files, ...changes.deleted].some((file) => {
-        const full = path.resolve(top, ...file.split("/"));
-        if (full === statusPath) return !isSafeRegularCheckoutFile(top, statusPath);
+        if (statusRel !== null && file === statusRel)
+          return !isSafeRegularCheckoutFile(top, statusPath);
         const outProv = provenByRel.get(file);
         if (!outProv || outProv.sha256 === null) return true;
         return !verifyProvenanceOutput(top, sourceCommit, outProv, warn);
@@ -903,6 +907,98 @@ function readRows(file: string): Record<string, unknown>[] {
   return rows;
 }
 
+function checkoutRelativeForOutContainment(top: string, absTarget: string): string | null {
+  const resolvedTop = path.resolve(top);
+  const direct = path.relative(resolvedTop, absTarget);
+  if (
+    direct === "" ||
+    (direct !== ".." && !direct.startsWith(`..${path.sep}`) && !path.isAbsolute(direct))
+  ) {
+    return direct.split(path.sep).join("/");
+  }
+  if (fs.statSync(resolvedTop, { throwIfNoEntry: false }) === undefined) return null;
+  const realTop = fs.realpathSync(resolvedTop);
+  const parsed = path.parse(absTarget);
+  const rest = absTarget.slice(parsed.root.length).split(path.sep).filter(Boolean);
+  let prefix = parsed.root;
+  for (let i = 0; i < rest.length; i++) {
+    prefix = path.join(prefix, rest[i]!);
+    if (fs.statSync(prefix, { throwIfNoEntry: false }) === undefined) break;
+    if (fs.realpathSync(prefix) === realTop) {
+      return rest.slice(i + 1).join("/");
+    }
+  }
+  return null;
+}
+
+function assertSafeOutTarget(top: string, outFull: string): void {
+  const abs = path.resolve(outFull);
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
+      if (targetStat === undefined) {
+        parentExists = false;
+        break;
+      }
+      if (targetStat.isDirectory()) continue;
+    }
+    throw new CommandError(
+      EXIT.USAGE,
+      `refusing to traverse non-directory ancestor at --out ${outFull}`,
+    );
+  }
+  if (parentExists) {
+    const leafStat = fs.lstatSync(abs, { throwIfNoEntry: false });
+    if (leafStat !== undefined && !leafStat.isFile()) {
+      throw new CommandError(
+        EXIT.USAGE,
+        `refusing to overwrite symlink or non-regular file at --out ${outFull}`,
+      );
+    }
+  }
+  const rel = checkoutRelativeForOutContainment(top, abs);
+  if (rel !== null) {
+    if (rel === "") {
+      throw new CommandError(EXIT.USAGE, `refusing to overwrite checkout root at --out ${outFull}`);
+    }
+    const realTop =
+      fs.statSync(top, { throwIfNoEntry: false }) !== undefined
+        ? fs.realpathSync(top)
+        : resolvePreservingLeaf(top);
+    const parts = rel.split("/");
+    let cur = realTop;
+    for (const seg of parts.slice(0, -1)) {
+      cur = path.join(cur, seg);
+      const st = fs.lstatSync(cur, { throwIfNoEntry: false });
+      if (st === undefined) break;
+      if (!st.isDirectory()) {
+        throw new CommandError(
+          EXIT.USAGE,
+          `refusing to traverse symlinked directory inside checkout for --out ${outFull}`,
+        );
+      }
+    }
+    const expected = path.join(realTop, ...parts);
+    if (resolvePreservingLeaf(abs) !== expected) {
+      throw new CommandError(
+        EXIT.USAGE,
+        `refusing to traverse symlinked ancestor inside checkout for --out ${outFull}`,
+      );
+    }
+  }
+}
+
 function plainBaseFailures(dir: string, warn: (message: string) => void): JunitCase[] | null {
   if (!fs.existsSync(dir)) return null;
   try {
@@ -956,6 +1052,7 @@ export const testsBaseVerb: VerbSpec = {
     const out = str(ctx.flags.out);
     const outFull = out !== undefined ? path.resolve(ctx.cwd, out) : null;
     const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+    if (outFull !== null) assertSafeOutTarget(top, outFull);
     const statusPath = path.resolve(ctx.cwd, file!);
     const rows = readRows(statusPath);
     const runtime = latestRuntimeRow(rows, workflow);
@@ -978,7 +1075,9 @@ export const testsBaseVerb: VerbSpec = {
     const finish = (r: Omit<Output, "adopt">): number => {
       const output: Output = { ...r, adopt, ...(diagnostic === undefined ? {} : { diagnostic }) };
       if (outFull !== null) {
+        assertSafeOutTarget(top, outFull);
         fs.mkdirSync(path.dirname(outFull), { recursive: true });
+        assertSafeOutTarget(top, outFull);
         fs.writeFileSync(outFull, `${JSON.stringify(output, null, 2)}\n`);
         if (
           diagResult !== undefined &&
diff --git a/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
index b2eff6a25..6a218dfe6 100644
--- a/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
@@ -756,3 +756,83 @@ describe("bkit tests jump", () => {
     await holder.done;
   });
 });
+
+describe("bkit tests helper progress through a symlinked checkout", () => {
+  const who = `bkit tests run ${GATE} symlink-helper gate`;
+  const helperArgs = (log: string) => [
+    ...runArgs(log),
+    "--lock-wait-s=30",
+    "--fid=symlink-helper",
+    "--step=gate",
+  ];
+  const progressAt = (checkoutPath: string, snapshotPath: string) =>
+    execute([
+      "progress",
+      `--who=${who}`,
+      `--checkout=${checkoutPath}`,
+      "--invocation=symlink-helper-invocation",
+      "--budget-ms=1200000",
+      `--snapshot=${snapshotPath}`,
+    ]);
+
+  it("helper progress credits a verified lock wait when checkout is passed through a symlink", async () => {
+    const symlinkCheckout = path.join(tmp, "consumer-symlink");
+    fs.symlinkSync(cwd, symlinkCheckout, "dir");
+    const snapshot = path.join(tmp, "symlink-helper-progress.json");
+
+    const initial = progressAt(symlinkCheckout, snapshot);
+    expect(initial.status, initial.stderr).toBe(0);
+    expect(output(initial)).toMatchObject({ state: "unknown", creditedWaitMs: 0 });
+
+    const holder = await hold();
+    const release = path.join(tmp, "symlink-gate-release");
+    const helper = start(helperArgs("logs/symlink-helper.md"), {
+      GATE_ID: "symlink-helper",
+      GATE_RELEASE_FILE: release,
+    });
+    await waitForQueued(who);
+
+    const first = progressAt(symlinkCheckout, snapshot);
+    expect(first.status, first.stderr).toBe(0);
+    expect(output(first)).toMatchObject({ state: "waiting", creditedWaitMs: 0 });
+
+    await delay(25);
+    const second = progressAt(symlinkCheckout, snapshot);
+    expect(second.status, second.stderr).toBe(0);
+    expect(output(second)).toMatchObject({ state: "waiting", creditedWaitMs: expect.any(Number) });
+    expect(output(second).creditedWaitMs).toBeGreaterThan(0);
+
+    await delay(25);
+    const canonicalFollowup = progressAt(cwd, snapshot);
+    expect(canonicalFollowup.status, canonicalFollowup.stderr).toBe(0);
+    expect(output(canonicalFollowup)).toMatchObject({
+      state: "waiting",
+      creditedWaitMs: expect.any(Number),
+    });
+    expect(Number(output(canonicalFollowup).creditedWaitMs)).toBeGreaterThan(
+      Number(output(second).creditedWaitMs),
+    );
+
+    const missingCheckout = progressAt(
+      path.join(tmp, "missing-checkout"),
+      path.join(tmp, "missing-checkout-progress.json"),
+    );
+    expect(missingCheckout.status, missingCheckout.stderr).toBe(0);
+    expect(output(missingCheckout)).toMatchObject({ state: "unknown", creditedWaitMs: 0 });
+
+    holder.child.kill("SIGTERM");
+    await holder.done;
+    await waitForFile(eventsFile, '"event":"start"', helper.child);
+    const acquired = progressAt(symlinkCheckout, snapshot);
+    expect(acquired.status, acquired.stderr).toBe(0);
+    expect(output(acquired)).toMatchObject({ state: "running" });
+
+    fs.writeFileSync(release, "release");
+    const result = await helper.done;
+    expect(result.status, result.stderr).toBe(0);
+    expect(events().map((event) => [event.id, event.event])).toEqual([
+      ["symlink-helper", "start"],
+      ["symlink-helper", "end"],
+    ]);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 420d8353d..a73f4cde8 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -2762,7 +2762,7 @@ export const testsCommand: CommandSpec = {
       },
       run: async (ctx) => {
         const who = helperGateWho(ctx.flags.who, "");
-        const checkout = path.resolve(ctx.cwd, String(ctx.flags.checkout));
+        const rawCheckout = String(ctx.flags.checkout);
         const invocation = String(ctx.flags.invocation);
         const budgetMs = wholeNumber(ctx.flags.budgetMs, "--budget-ms", 1, 1);
         const requestedFile = path.resolve(ctx.cwd, String(ctx.flags.snapshot));
@@ -2773,7 +2773,16 @@ export const testsCommand: CommandSpec = {
         );
         if (!Number.isSafeInteger(budgetMs))
           throw new CommandError(EXIT.USAGE, "--budget-ms must be a safe positive integer");
-        if (!who.trim() || !invocation.trim() || /[\r\n\0]/.test(who + checkout + invocation))
+        if (!who.trim() || !invocation.trim() || /[\r\n\0]/.test(who + rawCheckout + invocation))
+          throw new CommandError(
+            EXIT.USAGE,
+            "helper identity must contain nonempty single-line values",
+          );
+        const resolvedCheckout = path.resolve(ctx.cwd, rawCheckout);
+        const checkout = fs.statSync(resolvedCheckout, { throwIfNoEntry: false })?.isDirectory()
+          ? fs.realpathSync(resolvedCheckout)
+          : resolvedCheckout;
+        if (/[\r\n\0]/.test(checkout))
           throw new CommandError(
             EXIT.USAGE,
             "helper identity must contain nonempty single-line values",
diff --git a/DETAILS.md b/DETAILS.md
index 7e6876ffb..7b0ac91b5 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2127 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2133 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>248 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
diff --git a/dist/commands/workflow/junit.js b/dist/commands/workflow/junit.js
index 9a76bb3da..e01328f54 100644
--- a/dist/commands/workflow/junit.js
+++ b/dist/commands/workflow/junit.js
@@ -98,31 +98,41 @@ export function failedTestsField(names) {
         ? { failedTests: unique.slice(0, FAILED_TESTS_CAP), failedTestsTruncated: true }
         : { failedTests: unique };
 }
-/** Resolve existing ancestor directories without dereferencing `target` itself. */
-export function resolvePreservingLeaf(target) {
+function resolveSegments(target, preserveLeaf, depth = 0) {
     const abs = path.resolve(target);
-    const tail = [path.basename(abs)];
-    let cur = path.dirname(abs);
-    while (cur !== path.dirname(cur)) {
-        if (fs.lstatSync(cur, { throwIfNoEntry: false }) !== undefined) {
-            return path.join(fs.realpathSync(cur), ...tail.reverse());
+    if (depth > 40)
+        return abs;
+    const parsed = path.parse(abs);
+    const segments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
+    if (segments.length === 0)
+        return abs;
+    const limit = preserveLeaf ? segments.length - 1 : segments.length;
+    let cur = parsed.root;
+    for (let i = 0; i < limit; i++) {
+        const next = path.join(cur, segments[i]);
+        const lst = fs.lstatSync(next, { throwIfNoEntry: false });
+        if (lst === undefined) {
+            return path.join(cur, ...segments.slice(i));
+        }
+        if (lst.isDirectory()) {
+            cur = next;
+            continue;
+        }
+        if (lst.isSymbolicLink()) {
+            const linkTarget = path.resolve(cur, fs.readlinkSync(next));
+            return resolveSegments(path.join(linkTarget, ...segments.slice(i + 1)), preserveLeaf, depth + 1);
         }
-        tail.push(path.basename(cur));
-        cur = path.dirname(cur);
+        return path.join(next, ...segments.slice(i + 1));
     }
-    return abs;
+    return preserveLeaf ? path.join(cur, segments[segments.length - 1]) : cur;
+}
+/** Resolve existing ancestor directories without dereferencing `target` itself. */
+export function resolvePreservingLeaf(target) {
+    return resolveSegments(target, true);
 }
 /** Normalized POSIX path inside `top`, or null when `fullPath` lies outside `top`. */
 export function checkoutRelPath(top, fullPath) {
-    const direct = path.relative(top, path.resolve(fullPath));
-    if (direct !== "" &&
-        direct !== ".." &&
-        !direct.startsWith(`..${path.sep}`) &&
-        !path.isAbsolute(direct)) {
-        const posixDirect = direct.split(path.sep).join("/");
-        return posixDirect.split("/").includes("..") ? null : posixDirect;
-    }
-    const realTop = fs.lstatSync(top, { throwIfNoEntry: false }) ? fs.realpathSync(top) : top;
+    const realTop = resolveSegments(top, false);
     const rel = path.relative(realTop, resolvePreservingLeaf(fullPath));
     if (rel === "" || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))
         return null;
@@ -130,17 +140,51 @@ export function checkoutRelPath(top, fullPath) {
     return posixRel.split("/").includes("..") ? null : posixRel;
 }
 export const fileHash = (file) => createHash("sha256").update(fs.readFileSync(file)).digest("hex");
+function listContainedXmlFiles(dir) {
+    const dirStat = fs.lstatSync(dir, { throwIfNoEntry: false });
+    if (!dirStat || !dirStat.isDirectory())
+        return [];
+    const realDir = fs.realpathSync(dir);
+    const results = [];
+    const visit = (relSegments) => {
+        const currentDir = path.join(dir, ...relSegments);
+        for (const name of fs.readdirSync(currentDir)) {
+            if (name === "" || name === "." || name === "..")
+                continue;
+            const nextSegments = [...relSegments, name];
+            const full = path.join(dir, ...nextSegments);
+            const st = fs.lstatSync(full, { throwIfNoEntry: false });
+            if (!st)
+                continue;
+            if (st.isDirectory()) {
+                const subRel = path.relative(realDir, fs.realpathSync(full));
+                if (subRel !== "" &&
+                    subRel !== ".." &&
+                    !subRel.startsWith(`..${path.sep}`) &&
+                    !path.isAbsolute(subRel)) {
+                    visit(nextSegments);
+                }
+            }
+            else if (st.isFile() && name.endsWith(".xml")) {
+                const fileRel = path.relative(realDir, fs.realpathSync(full));
+                if (fileRel !== "" &&
+                    fileRel !== ".." &&
+                    !fileRel.startsWith(`..${path.sep}`) &&
+                    !path.isAbsolute(fileRel)) {
+                    results.push({
+                        fsRel: nextSegments.join(path.sep),
+                        rel: nextSegments.join("/"),
+                    });
+                }
+            }
+        }
+    };
+    visit([]);
+    return results;
+}
 /** Inventory every regular `*.xml` report under `dir` (including passing-only XML) in deterministic order. */
 export function inventoryJunitReports(dir) {
-    if (!fs.existsSync(dir))
-        return [];
-    const entries = fs.readdirSync(dir, { recursive: true })
-        .filter((f) => f.endsWith(".xml") && fs.lstatSync(path.join(dir, f)).isFile())
-        .map((f) => ({ fsRel: f, rel: f.split(path.sep).join("/") }))
-        .filter(({ rel }) => rel !== "" &&
-        !rel.startsWith("/") &&
-        !rel.split("/").some((seg) => seg === "" || seg === "." || seg === ".."))
-        .sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));
+    const entries = listContainedXmlFiles(dir).sort((a, b) => a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0);
     return entries.map(({ fsRel, rel }) => {
         const rawBytes = fs.readFileSync(path.join(dir, fsRel));
         const sha256 = createHash("sha256").update(rawBytes).digest("hex");
@@ -159,20 +203,20 @@ export function inventoryJunitReports(dir) {
 }
 /** Preserve every formal occurrence; a copied report contributes only once to a legacy summary. */
 export function readFailureReports(dir) {
-    const xml = fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith(".xml") && fs.statSync(path.join(dir, f)).isFile());
+    const xml = listContainedXmlFiles(dir);
     if (xml.length === 0)
         return null;
     const hashes = new Map();
     const seen = new Map();
-    const all = xml.flatMap((file) => {
-        const bytes = fs.readFileSync(path.join(dir, file));
+    const all = xml.flatMap(({ fsRel }) => {
+        const bytes = fs.readFileSync(path.join(dir, fsRel));
         const hash = createHash("sha256").update(bytes).digest("hex");
         const copy = seen.get(hash);
         const failures = copy ??
             parseJunit(bytes.toString("utf8")).filter((c) => c.state === "failure" || c.state === "error");
         seen.set(hash, failures);
         if (failures.length > 0)
-            hashes.set(file, hash);
+            hashes.set(fsRel, hash);
         return failures;
     });
     return { all, distinct: [...seen.values()].flat(), hashes };
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 5c4b03083..8d639a093 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -20,7 +20,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { withCleanup } from "../ci/ci.js";
 import { dropLandTree } from "../land.js";
 import { classifyLockOutcome, CommandError, EXIT, git, mainCheckoutRoot, outboxRoot, runGh, runGit, } from "../lib.js";
-import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, readFailureReports, reportFailures, runTestFile, } from "./junit.js";
+import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, readFailureReports, reportFailures, resolvePreservingLeaf, runTestFile, } from "./junit.js";
 import { resolveOwnerRepo } from "./repo.js";
 import { latestRuntimeRow } from "./runtime.js";
 import { changedBetween } from "./tests-changed.js";
@@ -94,12 +94,13 @@ function selectGateReceipt(rows, workflow, cwd, gateLog) {
     });
     const startedRow = start >= 0 ? rows[start] : undefined;
     const workflowStartedAt = typeof startedRow?.at === "string" ? startedRow.at : null;
+    const resolvedGateLog = resolvePreservingLeaf(gateLog);
     const candidates = rows
         .slice(start + 1)
         .filter((row) => row.workflow === workflow &&
         row.type === "test-run" &&
         typeof row.log === "string" &&
-        path.resolve(cwd, row.log) === gateLog);
+        resolvePreservingLeaf(path.resolve(cwd, row.log)) === resolvedGateLog);
     if (candidates.length === 0)
         return { status: "none", workflowStartedAt };
     if (candidates.length > 1)
@@ -198,6 +199,7 @@ function manifestMatchesReceipt(manifest, receipt, workflowStartedAt, cwd, gateL
             : null;
     if (receipt.failedTests !== undefined && !Array.isArray(receipt.failedTests))
         return false;
+    const resolvedGateLog = resolvePreservingLeaf(gateLog);
     return (m.workflow === receipt.workflow &&
         m.workflowStartedAt === workflowStartedAt &&
         m.step === receipt.step &&
@@ -212,8 +214,8 @@ function manifestMatchesReceipt(manifest, receipt, workflowStartedAt, cwd, gateL
         m.scope === receipt.scope &&
         typeof receipt.log === "string" &&
         m.log === receipt.log &&
-        path.resolve(cwd, receipt.log) === gateLog &&
-        path.resolve(m.resolvedLog) === gateLog &&
+        resolvePreservingLeaf(path.resolve(cwd, receipt.log)) === resolvedGateLog &&
+        resolvePreservingLeaf(m.resolvedLog) === resolvedGateLog &&
         m.artifact === (receipt.artifact ?? null) &&
         m.tested === (receipt.tested ?? null) &&
         m.failedTestsTruncated === (receipt.failedTestsTruncated === true) &&
@@ -587,9 +589,9 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
                         return "changed";
                 }
             }
+            const statusRel = checkoutRelPath(top, statusPath);
             const changed = [...changes.files, ...changes.deleted].some((file) => {
-                const full = path.resolve(top, ...file.split("/"));
-                if (full === statusPath)
+                if (statusRel !== null && file === statusRel)
                     return !isSafeRegularCheckoutFile(top, statusPath);
                 const outProv = provenByRel.get(file);
                 if (!outProv || outProv.sha256 === null)
@@ -733,6 +735,86 @@ function readRows(file) {
     }
     return rows;
 }
+function checkoutRelativeForOutContainment(top, absTarget) {
+    const resolvedTop = path.resolve(top);
+    const direct = path.relative(resolvedTop, absTarget);
+    if (direct === "" ||
+        (direct !== ".." && !direct.startsWith(`..${path.sep}`) && !path.isAbsolute(direct))) {
+        return direct.split(path.sep).join("/");
+    }
+    if (fs.statSync(resolvedTop, { throwIfNoEntry: false }) === undefined)
+        return null;
+    const realTop = fs.realpathSync(resolvedTop);
+    const parsed = path.parse(absTarget);
+    const rest = absTarget.slice(parsed.root.length).split(path.sep).filter(Boolean);
+    let prefix = parsed.root;
+    for (let i = 0; i < rest.length; i++) {
+        prefix = path.join(prefix, rest[i]);
+        if (fs.statSync(prefix, { throwIfNoEntry: false }) === undefined)
+            break;
+        if (fs.realpathSync(prefix) === realTop) {
+            return rest.slice(i + 1).join("/");
+        }
+    }
+    return null;
+}
+function assertSafeOutTarget(top, outFull) {
+    const abs = path.resolve(outFull);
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
+            if (targetStat === undefined) {
+                parentExists = false;
+                break;
+            }
+            if (targetStat.isDirectory())
+                continue;
+        }
+        throw new CommandError(EXIT.USAGE, `refusing to traverse non-directory ancestor at --out ${outFull}`);
+    }
+    if (parentExists) {
+        const leafStat = fs.lstatSync(abs, { throwIfNoEntry: false });
+        if (leafStat !== undefined && !leafStat.isFile()) {
+            throw new CommandError(EXIT.USAGE, `refusing to overwrite symlink or non-regular file at --out ${outFull}`);
+        }
+    }
+    const rel = checkoutRelativeForOutContainment(top, abs);
+    if (rel !== null) {
+        if (rel === "") {
+            throw new CommandError(EXIT.USAGE, `refusing to overwrite checkout root at --out ${outFull}`);
+        }
+        const realTop = fs.statSync(top, { throwIfNoEntry: false }) !== undefined
+            ? fs.realpathSync(top)
+            : resolvePreservingLeaf(top);
+        const parts = rel.split("/");
+        let cur = realTop;
+        for (const seg of parts.slice(0, -1)) {
+            cur = path.join(cur, seg);
+            const st = fs.lstatSync(cur, { throwIfNoEntry: false });
+            if (st === undefined)
+                break;
+            if (!st.isDirectory()) {
+                throw new CommandError(EXIT.USAGE, `refusing to traverse symlinked directory inside checkout for --out ${outFull}`);
+            }
+        }
+        const expected = path.join(realTop, ...parts);
+        if (resolvePreservingLeaf(abs) !== expected) {
+            throw new CommandError(EXIT.USAGE, `refusing to traverse symlinked ancestor inside checkout for --out ${outFull}`);
+        }
+    }
+}
 function plainBaseFailures(dir, warn) {
     if (!fs.existsSync(dir))
         return null;
@@ -785,6 +867,8 @@ export const testsBaseVerb = {
         const out = str(ctx.flags.out);
         const outFull = out !== undefined ? path.resolve(ctx.cwd, out) : null;
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+        if (outFull !== null)
+            assertSafeOutTarget(top, outFull);
         const statusPath = path.resolve(ctx.cwd, file);
         const rows = readRows(statusPath);
         const runtime = latestRuntimeRow(rows, workflow);
@@ -804,7 +888,9 @@ export const testsBaseVerb = {
         const finish = (r) => {
             const output = { ...r, adopt, ...(diagnostic === undefined ? {} : { diagnostic }) };
             if (outFull !== null) {
+                assertSafeOutTarget(top, outFull);
                 fs.mkdirSync(path.dirname(outFull), { recursive: true });
+                assertSafeOutTarget(top, outFull);
                 fs.writeFileSync(outFull, `${JSON.stringify(output, null, 2)}\n`);
                 if (diagResult !== undefined &&
                     diagResult.evidenceId !== null &&
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 1a29105e0..b9180a69d 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -2075,7 +2075,7 @@ export const testsCommand = {
             },
             run: async (ctx) => {
                 const who = helperGateWho(ctx.flags.who, "");
-                const checkout = path.resolve(ctx.cwd, String(ctx.flags.checkout));
+                const rawCheckout = String(ctx.flags.checkout);
                 const invocation = String(ctx.flags.invocation);
                 const budgetMs = wholeNumber(ctx.flags.budgetMs, "--budget-ms", 1, 1);
                 const requestedFile = path.resolve(ctx.cwd, String(ctx.flags.snapshot));
@@ -2083,7 +2083,13 @@ export const testsCommand = {
                 const file = path.join(fs.realpathSync(path.dirname(requestedFile)), path.basename(requestedFile));
                 if (!Number.isSafeInteger(budgetMs))
                     throw new CommandError(EXIT.USAGE, "--budget-ms must be a safe positive integer");
-                if (!who.trim() || !invocation.trim() || /[\r\n\0]/.test(who + checkout + invocation))
+                if (!who.trim() || !invocation.trim() || /[\r\n\0]/.test(who + rawCheckout + invocation))
+                    throw new CommandError(EXIT.USAGE, "helper identity must contain nonempty single-line values");
+                const resolvedCheckout = path.resolve(ctx.cwd, rawCheckout);
+                const checkout = fs.statSync(resolvedCheckout, { throwIfNoEntry: false })?.isDirectory()
+                    ? fs.realpathSync(resolvedCheckout)
+                    : resolvedCheckout;
+                if (/[\r\n\0]/.test(checkout))
                     throw new CommandError(EXIT.USAGE, "helper identity must contain nonempty single-line values");
                 const lock = await acquirePublicationLock(ctx.cwd, {
                     target: file,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 9c1301e12..24cdaceba 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>302 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2127 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2133 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>248 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
@@ -299,7 +299,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_summary["summary<br/>37 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>23 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>144 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>150 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>36 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
@@ -375,6 +375,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_decisions -->|23| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_checks_after_tools -->|22| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
+  n_bkit_core_engine_commands_workflow_tests -->|21| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_checks_tips_catalogue -->|20| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
@@ -386,7 +387,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_issues
-  n_bkit_core_engine_commands_workflow_tests -->|18| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_lib -->|18| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|18| n_bkit_core_engine_ledgers_telemetry
@@ -396,10 +396,10 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|17| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_steps -->|17| n_bkit_core_engine_commands_workflow_tests
+  n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_roadmap -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
-  n_bkit_core_engine_commands_workflow_tests -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_base -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
