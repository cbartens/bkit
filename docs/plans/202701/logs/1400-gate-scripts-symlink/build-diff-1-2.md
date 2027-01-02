diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index a5e019297..76f041757 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -433,6 +433,7 @@ cp .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs scripts/slop/
 - The plugin is a template. Copy `scripts/slop/bkit-slop-type-suppression.mjs`, and point the config's `plugins` entry at it (`boundary/type-suppression`, `boundary/gate-suppression`).
 - **If** you use no plugin → drop the `plugins` entry and both `boundary/*` rules.
 - Adapt: add `ignores` for generated / vendored trees. Use per-file `overrides` with a reason, never a rule disabled repo-wide.
+- Add `docs/plans/**/spike/**`, which the template's `ignores` holds for throwaway spike code, to your dead-code tool's ignore list too.
 - Traps:
   - Keep `**/.bkit/templates/**` in `ignores`, or the copied `.mjs` / `.py` files count as net-new slop on the upgrade commit.
   - Nothing imports the copied plugin, so a reachability scanner (knip, ts-prune, vulture) reads it as dead. Register it as an entry point. Where `scripts/` is its own scanner workspace, register it there, not in the root workspace.
diff --git a/.bkit/core/engine/audits/templates/ci-scripts.test.ts b/.bkit/core/engine/audits/templates/ci-scripts.test.ts
index 55c8fe4b9..155f8d55f 100644
--- a/.bkit/core/engine/audits/templates/ci-scripts.test.ts
+++ b/.bkit/core/engine/audits/templates/ci-scripts.test.ts
@@ -481,3 +481,233 @@ describe("template verbose marker step (manual run)", () => {
     }
   });
 });
+
+// Every script that compared an unresolved `process.argv[1]` with its own path, and a pattern
+// only its main part prints when it is started with `args`.
+interface StartCheck {
+  file: string;
+  args: string[];
+  ran: RegExp;
+}
+
+const START_CHECKS: Record<"template" | "own", StartCheck[]> = (() => {
+  const shared = (dir: string): StartCheck[] => [
+    {
+      file: `${dir}/ci/bkit-check-capstone.mjs`,
+      args: [],
+      ran: /bkit-tests-check FAILED|✅|::warning::/,
+    },
+    {
+      file: `${dir}/ci/bkit-check-dependency-audit.mjs`,
+      args: ["--unreachable=sometimes"],
+      ran: /--unreachable takes fail or warn/,
+    },
+    {
+      file: `${dir}/ci/bkit-test-awake.mjs`,
+      args: [],
+      ran: /name a command, or --shell/,
+    },
+    {
+      file: `${dir}/ci/lanes/bkit-resolve-push-base.mjs`,
+      args: [],
+      ran: /\[resolve-push-base\] base=/,
+    },
+    {
+      file: `${dir}/cleanup/bkit-tmp-prune.mjs`,
+      args: ["--days=none"],
+      ran: /\(n >= 1, default 7\)/,
+    },
+  ];
+  // `notes.txt` is in every scratch folder the gate may take as its checkout.
+  const gate = (file: string): StartCheck => ({
+    file,
+    args: ["notes.txt"],
+    ran: /\[bkit:gate:changed\]/,
+  });
+  const template = ".bkit/templates/scripts";
+  return {
+    template: [
+      ...shared(template),
+      {
+        file: `${template}/ci/bkit-check-accepted-divergences.mjs`,
+        args: [],
+        ran: /\[accepted-divergences\] no registry/,
+      },
+      gate(`${template}/ci/bkit-gate-changed.mjs`),
+      {
+        file: `${template}/ci/bkit-unit-budget.mjs`,
+        args: [],
+        ran: /Expected --packages=/,
+      },
+    ],
+    own: [
+      ...shared("scripts"),
+      { file: "scripts/ci/bkit-test-file.mjs", args: [], ran: /name the test file to run/ },
+      { file: "scripts/ci/bkit-test-powers.mjs", args: [], ran: /name a command to run/ },
+      gate("scripts/gate/bkit-gate-changed.mjs"),
+      {
+        file: "scripts/harvest/bkit-harvest.mjs",
+        args: [],
+        ran: /run in bkit's own checkout/,
+      },
+    ],
+  };
+})();
+
+// Scripts whose start check already resolved `process.argv[1]` before this list was made.
+const ALREADY_RESOLVED = [
+  "gate/bkit-text-ceiling.mjs",
+  "prettier/bkit-insert-ignore.mjs",
+  "secrets/bkit-secrets.mjs",
+];
+
+/** The non-test scripts under `dir` that hold a start check on `process.argv[1]`. */
+function scriptsWithStartCheck(dir: string): string[] {
+  const found: string[] = [];
+  for (const file of fs.readdirSync(dir, { recursive: true }) as string[]) {
+    if (!file.endsWith(".mjs") || file.endsWith(".test.mjs")) continue;
+    if (ALREADY_RESOLVED.includes(file)) continue;
+    const source = fs.readFileSync(path.join(dir, file), "utf-8");
+    if (/^\s*if \((?:.*|[^{]*)process\.argv\[1\]/m.test(source)) found.push(`${dir}/${file}`);
+  }
+  return found.sort();
+}
+
+/**
+ * A scratch folder holding a copy of the scripts in `real/` and `link/`, a symlink to it, so that
+ * no script acts on this checkout.
+ */
+function linkedScripts(): string {
+  const scratch = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "start-check-")));
+  tmpDirs.push(scratch);
+  const real = path.join(scratch, "real");
+  for (const dir of ["scripts", ".bkit/templates/scripts"]) {
+    fs.cpSync(path.resolve(dir), path.join(real, dir), { recursive: true });
+  }
+  fs.copyFileSync("vitest.timeout-budget.ts", path.join(real, "vitest.timeout-budget.ts"));
+  // The harvest script imports engine sources at load; they have no start check of their own.
+  fs.symlinkSync(path.resolve(".bkit/core"), path.join(real, ".bkit/core"));
+  fs.writeFileSync(path.join(real, "package.json"), JSON.stringify({ type: "module" }));
+  for (const dir of [scratch, real]) fs.writeFileSync(path.join(dir, "notes.txt"), "notes\n");
+  fs.symlinkSync(real, path.join(scratch, "link"));
+  fs.mkdirSync(path.join(scratch, "no-tools"));
+  const git = (...args: string[]) => {
+    const res = spawnSync(
+      "git",
+      ["-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", ...args],
+      { cwd: scratch, encoding: "utf-8" },
+    );
+    expect(res.status, `git ${args.join(" ")}: ${res.stderr}`).toBe(0);
+  };
+  git("init", "-q");
+  git("add", "notes.txt", "real/notes.txt");
+  git("commit", "-q", "-m", "baseline");
+  return scratch;
+}
+
+/** Start `script` from `scratch`, with `nodeArgs` before it. */
+function startScript(scratch: string, check: StartCheck, script: string, nodeArgs: string[] = []) {
+  const tsx = check.file.endsWith("bkit-harvest.mjs")
+    ? ["--import", pathToFileURL(path.resolve("node_modules/tsx/dist/loader.mjs")).href]
+    : [];
+  const res = spawnSync(process.execPath, [...tsx, ...nodeArgs, script, ...check.args], {
+    cwd: scratch,
+    encoding: "utf-8",
+    env: {
+      // The push-base resolver would ask GitHub through `gh`.
+      PATH: check.file.endsWith("bkit-resolve-push-base.mjs")
+        ? path.join(scratch, "no-tools")
+        : process.env.PATH,
+      HOME: scratch,
+    },
+  });
+  return { status: res.status, out: res.stdout + res.stderr };
+}
+
+/** The starts through the symlinked folder that never reached the main part. */
+function silentStarts(checks: StartCheck[]): string[] {
+  const scratch = linkedScripts();
+  const silent: string[] = [];
+  for (const check of checks) {
+    const full = path.join(scratch, "link", check.file);
+    const starts: Array<[string, string, string[]]> = [
+      ["full path", full, []],
+      ["relative path", path.join("link", check.file), []],
+      ["full path with --preserve-symlinks-main", full, ["--preserve-symlinks-main"]],
+    ];
+    for (const [label, script, nodeArgs] of starts) {
+      const { status, out } = startScript(scratch, check, script, nodeArgs);
+      if (!check.ran.test(out))
+        silent.push(`${check.file} (${label}): exit ${status}, output ${JSON.stringify(out)}`);
+    }
+  }
+  return silent;
+}
+
+/**
+ * The starts that did not end with the resolve error when `fs.realpathSync` refused the called
+ * path. It refuses only for the called script itself, so that Node can still load it.
+ */
+function startsPastRefusedPath(checks: StartCheck[]): string[] {
+  const scratch = linkedScripts();
+  const preload = path.join(scratch, "refuse-realpath.mjs");
+  fs.writeFileSync(
+    preload,
+    [
+      'import fs from "node:fs";',
+      'import { syncBuiltinESMExports } from "node:module";',
+      'import path from "node:path";',
+      "const original = fs.realpathSync;",
+      "const refusing = (target, options) => {",
+      "  const called = process.argv[1];",
+      "  if (String(target) === called && new Error().stack.includes(path.basename(called)))",
+      '    throw new Error("bkit-test: realpath refused");',
+      "  return original(target, options);",
+      "};",
+      "fs.realpathSync = Object.assign(refusing, { native: original.native });",
+      "syncBuiltinESMExports();",
+      "",
+    ].join("\n"),
+  );
+  const passed: string[] = [];
+  for (const check of checks) {
+    const called = path.join(scratch, "link", check.file);
+    const { status, out } = startScript(scratch, check, called, [
+      "--import",
+      pathToFileURL(preload).href,
+    ]);
+    if (status === 0 || check.ran.test(out) || !out.includes("bkit-test: realpath refused"))
+      passed.push(`${check.file}: exit ${status}, output ${JSON.stringify(out)}`);
+  }
+  return passed;
+}
+
+describe("start checks of the shipped and own scripts", () => {
+  it(
+    "every template script with a start check runs through a symlinked folder",
+    { timeout: localLimit(60_000) },
+    () => {
+      expect(START_CHECKS.template.map((c) => c.file).sort()).toEqual(
+        scriptsWithStartCheck(".bkit/templates/scripts"),
+      );
+      expect(silentStarts(START_CHECKS.template)).toEqual([]);
+    },
+  );
+
+  it(
+    "every bkit-own script with a start check runs through a symlinked folder",
+    { timeout: localLimit(60_000) },
+    () => {
+      expect(START_CHECKS.own.map((c) => c.file).sort()).toEqual(scriptsWithStartCheck("scripts"));
+      expect(silentStarts(START_CHECKS.own)).toEqual([]);
+    },
+  );
+
+  it(
+    "a start check that cannot resolve its path does not pass",
+    { timeout: localLimit(60_000) },
+    () => {
+      expect(startsPastRefusedPath([...START_CHECKS.template, ...START_CHECKS.own])).toEqual([]);
+    },
+  );
+});
diff --git a/.bkit/core/engine/audits/templates/templates-content.test.ts b/.bkit/core/engine/audits/templates/templates-content.test.ts
index 585ead803..114c668dd 100644
--- a/.bkit/core/engine/audits/templates/templates-content.test.ts
+++ b/.bkit/core/engine/audits/templates/templates-content.test.ts
@@ -2600,3 +2600,15 @@ describe("tracker guide waiting label documentation", () => {
     expect(labelDescriptionsLine).toContain("`bkit:question`");
   });
 });
+
+describe("spike code and the slop check", () => {
+  // A design spike keeps its throwaway probe code under the plan's log folder.
+  it("slop settings ignore the spike folder", () => {
+    for (const file of [".bkit/templates/slop-scan.config.json", "slop-scan.config.json"]) {
+      const config = JSON.parse(fs.readFileSync(path.resolve(file), "utf-8")) as {
+        ignores: string[];
+      };
+      expect(config.ignores, file).toContain("docs/plans/**/spike/**");
+    }
+  });
+});
diff --git a/.bkit/core/engine/install/modules/core.integration.test.ts b/.bkit/core/engine/install/modules/core.integration.test.ts
index 64119b445..c63f5a8ee 100644
--- a/.bkit/core/engine/install/modules/core.integration.test.ts
+++ b/.bkit/core/engine/install/modules/core.integration.test.ts
@@ -350,6 +350,19 @@ describe("machine-lock copy migration", () => {
     expect(migrateAwake().writes).toEqual([]);
   });
 
+  it("replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once", () => {
+    // Read here, so a missing fixture fails only this test.
+    const older = fs.readFileSync(
+      path.join(getPkgRoot(), "tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt"),
+    );
+    seed();
+    fs.writeFileSync(awake, older);
+    expect(migrateAwake().writes).toEqual([{ path: awake, action: "update", unhashed: true }]);
+    expect(fs.readFileSync(awake)).toEqual(currentAwake);
+    expect(fs.readFileSync(awake)).not.toEqual(older);
+    expect(migrateAwake().writes).toEqual([]);
+  });
+
   it("an edited bkit-test-awake.mjs without --hold-s is left alone, warning that tests-lock runs are refused with exit 73", () => {
     seed(currentLock);
     const custom = Buffer.concat([shippedAwake, Buffer.from("\n// consumer customization\n")]);
diff --git a/.bkit/core/engine/install/modules/core.ts b/.bkit/core/engine/install/modules/core.ts
index c5923cd0c..774151d32 100644
--- a/.bkit/core/engine/install/modules/core.ts
+++ b/.bkit/core/engine/install/modules/core.ts
@@ -1038,6 +1038,7 @@ const SHIPPED_AWAKE_HASHES: readonly string[] = [
   "0842c2e2789a1c77935655130de5b8cf253bfe0655407834f23a6abaaf1b0bb1",
   "0dce1b50638cd609183a871ed8d0d9e3d20c545073f0a32f18526d6f38b5b748",
   "4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202",
+  "4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8",
 ];
 
 // The machine-lock script runs a command holding its own tests lock under
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7aaf628ad..e1002eaa9 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -364,3 +364,4 @@
 {"schema":3,"ts":1798765832282,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":81,"lastConfirmed":1798765832282}
 {"schema":3,"ts":1798766174027,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":82,"lastConfirmed":1798766174027}
 {"schema":3,"ts":1798768733072,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":83,"lastConfirmed":1798768733072}
+{"schema":3,"ts":1798774689539,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":84,"lastConfirmed":1798774689539}
diff --git a/.bkit/templates.md b/.bkit/templates.md
index 1e23dbd4e..b7cc92a37 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -433,6 +433,7 @@ cp .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs scripts/slop/
 - The plugin is a template. Copy `scripts/slop/bkit-slop-type-suppression.mjs`, and point the config's `plugins` entry at it (`boundary/type-suppression`, `boundary/gate-suppression`).
 - **If** you use no plugin → drop the `plugins` entry and both `boundary/*` rules.
 - Adapt: add `ignores` for generated / vendored trees. Use per-file `overrides` with a reason, never a rule disabled repo-wide.
+- Add `docs/plans/**/spike/**`, which the template's `ignores` holds for throwaway spike code, to your dead-code tool's ignore list too.
 - Traps:
   - Keep `**/.bkit/templates/**` in `ignores`, or the copied `.mjs` / `.py` files count as net-new slop on the upgrade commit.
   - Nothing imports the copied plugin, so a reachability scanner (knip, ts-prune, vulture) reads it as dead. Register it as an entry point. Where `scripts/` is its own scanner workspace, register it there, not in the root workspace.
diff --git a/.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs b/.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
index c3c128e09..77cc7bc5b 100644
--- a/.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
+++ b/.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
@@ -191,6 +191,9 @@ function main(argv) {
   process.exit(failed);
 }
 
-if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   main(process.argv.slice(2));
 }
diff --git a/.bkit/templates/scripts/ci/bkit-check-capstone.mjs b/.bkit/templates/scripts/ci/bkit-check-capstone.mjs
index 6c021d8e3..59c1b696b 100644
--- a/.bkit/templates/scripts/ci/bkit-check-capstone.mjs
+++ b/.bkit/templates/scripts/ci/bkit-check-capstone.mjs
@@ -33,7 +33,7 @@
  * Exit:   0 = every expectation met, 1 = at least one failure.
  */
 
-import path from "node:path";
+import fs from "node:fs";
 import { fileURLToPath } from "node:url";
 
 const LANE_NAME = /^[a-z][a-z0-9-]*$/i;
@@ -169,6 +169,9 @@ function main() {
   console.log(`✅ ${summary}`);
 }
 
-if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   main();
 }
diff --git a/.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs b/.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
index c47dc9bef..8180e131c 100644
--- a/.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
+++ b/.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
@@ -280,6 +280,9 @@ function main(argv) {
   process.exit(failed);
 }
 
-if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   main(process.argv.slice(2));
 }
diff --git a/.bkit/templates/scripts/ci/bkit-gate-changed.mjs b/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
index 14709616b..26232d5f6 100644
--- a/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
+++ b/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
@@ -65,6 +65,7 @@
 
 import { spawnSync } from "node:child_process";
 import fs from "node:fs";
+import os from "node:os";
 import path from "node:path";
 import { fileURLToPath } from "node:url";
 
@@ -521,6 +522,31 @@ function testsNaming(changed) {
   return res.stdout.split("\n").filter((f) => f !== "" && fs.existsSync(path.join(ROOT, f)));
 }
 
+/**
+ * Repo-relative test files the Vitest JSON report at `report` shows as passed. A missing or
+ * unreadable report shows none, so `named` runs every file.
+ */
+function passedTestFiles(report) {
+  const none = (why) => {
+    console.error(`[bkit:gate:changed] related: ${why}, so named leaves no file out`);
+    return new Set();
+  };
+  if (!fs.existsSync(report)) return none("no JSON report");
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(report, "utf-8"));
+  } catch (err) {
+    if (!(err instanceof SyntaxError)) throw err;
+    return none(`unreadable JSON report (${err.message})`);
+  }
+  if (!Array.isArray(parsed?.testResults)) return none("the JSON report lists no files");
+  return new Set(
+    parsed.testResults
+      .filter((result) => result?.status === "passed")
+      .map((result) => normalizeRelPath(result.name)),
+  );
+}
+
 function runCli() {
   const files = process.argv.slice(2).filter((f) => fs.existsSync(path.join(ROOT, f)));
   if (files.length === 0) process.exit(0);
@@ -548,23 +574,38 @@ function runCli() {
   if (widensToFullUnit) {
     stage("unit", run("unit", bin("vitest"), ["run", ...workerArgs, ...junitArgs("vitest-unit")]));
   } else {
-    stage(
+    // A `--reporter` argument replaces the configured reporters, so the JSON report is named
+    // beside the console and JUnit ones.
+    const reporters = reportDir
+      ? junitArgs("vitest-related")
+      : [
+          "--reporter=default",
+          ...(process.env.GITHUB_ACTIONS === "true" ? ["--reporter=github-actions"] : []),
+        ];
+    const reportHome = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-related-"));
+    const report = path.join(reportHome, "related.json");
+    const code = run("related", bin("vitest"), [
       "related",
-      run("related", bin("vitest"), [
-        "related",
-        "--run",
-        "--passWithNoTests",
-        ...workerArgs,
-        ...junitArgs("vitest-related"),
-        ...files,
-      ]),
-    );
+      "--run",
+      "--passWithNoTests",
+      ...workerArgs,
+      ...reporters,
+      "--reporter=json",
+      `--outputFile.json=${report}`,
+      ...files,
+    ]);
+    // A failed run leaves nothing out.
+    const passed = code === 0 ? passedTestFiles(report) : new Set();
+    fs.rmSync(reportHome, { recursive: true, force: true });
+    stage("related", code);
 
     const isTest = (f) => TEST_GLOBS.some((g) => f.endsWith(g.slice(1)));
     const named = testsNaming(files);
     if (named === null) stage("named", 1);
     else {
-      const tests = [...new Set([...named, ...files.filter(isTest)])].sort();
+      const tests = [...new Set([...named, ...files.filter(isTest)])]
+        .filter((f) => !passed.has(f))
+        .sort();
       if (tests.length > 0) {
         stage(
           "named",
@@ -666,6 +707,9 @@ function runCli() {
   console.log("\n[bkit:gate:changed] every stage passed");
 }
 
-if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   runCli();
 }
diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.mjs
index 767f46df5..ea24bfa06 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.mjs
@@ -6,11 +6,11 @@
 
 import { spawn, spawnSync } from "node:child_process";
 import { once } from "node:events";
-import { existsSync, statSync, writeFile } from "node:fs";
+import { existsSync, realpathSync, statSync, writeFile } from "node:fs";
 import { constants } from "node:os";
 import { join } from "node:path";
 import { setTimeout as delay } from "node:timers/promises";
-import { pathToFileURL } from "node:url";
+import { fileURLToPath } from "node:url";
 
 /** The first executable `ps` on PATH, else /bin/ps. */
 function psBinary() {
@@ -356,7 +356,10 @@ function holdOptions(argv) {
   return { hold: { holdS, graceS, stoppedFile, fds }, rest };
 }
 
-if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
+if (
+  process.argv[1] &&
+  realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))
+) {
   let argv = process.argv.slice(2);
   let hold = null;
   if (argv[0] === "--hold-s") {
diff --git a/.bkit/templates/scripts/ci/bkit-unit-budget.mjs b/.bkit/templates/scripts/ci/bkit-unit-budget.mjs
index 553a63992..59344865b 100644
--- a/.bkit/templates/scripts/ci/bkit-unit-budget.mjs
+++ b/.bkit/templates/scripts/ci/bkit-unit-budget.mjs
@@ -2,7 +2,8 @@
 // Example. Copy into scripts/ci/ next to the test launcher and own it.
 // bkit install does not write this file and does not overwrite a copy.
 // Read the lock budget before Turbo filters the environment.
-import { pathToFileURL } from "node:url";
+import fs from "node:fs";
+import { fileURLToPath } from "node:url";
 
 function positiveInteger(value, name) {
   if (!/^[1-9]\d*$/.test(String(value)) || !Number.isSafeInteger(Number(value))) {
@@ -19,7 +20,10 @@ export function allocateUnitBudget(packages, budget = process.env.BKIT_TEST_WORK
   return { concurrency, workers: Math.floor(total / concurrency) };
 }
 
-if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   try {
     const args = process.argv.slice(2);
     if (args.length !== 1 || !args[0].startsWith("--packages=")) {
diff --git a/.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs b/.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
index bbca36147..a469296a8 100644
--- a/.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
+++ b/.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
@@ -30,7 +30,7 @@
 
 import { spawnSync } from "node:child_process";
 import fs from "node:fs";
-import { pathToFileURL } from "node:url";
+import { fileURLToPath } from "node:url";
 
 /** The workflow whose runs establish the base. Set WORKFLOW_FILE if your CI file has another name. */
 export const WORKFLOW_FILE = process.env.WORKFLOW_FILE || "bkit-ci.yml";
@@ -195,6 +195,6 @@ export function main(env, argv = []) {
   }
 }
 
-if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
+if (fs.realpathSync(process.argv[1] ?? "") === fs.realpathSync(fileURLToPath(import.meta.url))) {
   main(process.env, process.argv.slice(2));
 }
diff --git a/.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs b/.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
index 348a9e3f0..2f8327aaf 100644
--- a/.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
+++ b/.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
@@ -110,6 +110,9 @@ export function main(argv, { cwd = process.cwd(), log = console.log, err = conso
   return failed.length > 0 ? 1 : 0;
 }
 
-if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   process.exit(main(process.argv.slice(2)));
 }
diff --git a/.bkit/templates/slop-scan.config.json b/.bkit/templates/slop-scan.config.json
index 6d692e5a5..bbd27984a 100644
--- a/.bkit/templates/slop-scan.config.json
+++ b/.bkit/templates/slop-scan.config.json
@@ -10,6 +10,7 @@
     "**/.agents/skills/**",
     "**/.claude/skills/**",
     "**/.cursor/skills/**",
+    "docs/plans/**/spike/**",
     "**/.bkit/templates/**"
   ],
   "plugins": {
diff --git a/.bkit/version b/.bkit/version
index 8c7921080..b80816140 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -202,7 +202,7 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "154717bb29bc95849cafc00af1feeedc2a55c976c9b0a90f8f696fe0f8d7dff8",
     "docs/templates/bkit-audit-agents.md": "63f5fcb5d97cc0dac3d100c19a71f8bb36f18831066496c93b00fbe4bc1ec1f2",
     "docs/templates/bkit-audit-prompts.md": "2f316714845436e66f539071eeee011eafbb0869039371a5f7821cd5a8a25d40",
-    ".bkit/templates.md": "ed9f2e68d2f7704d5718d2d17f57400cb35194c1361588ea4b60f7f61f51d7df",
+    ".bkit/templates.md": "c0e3a87d99654ce510c849847170b2ba3dc30580ea3a5b63cc9ce99e5a54638a",
     "docs/templates/bkit-audit-adoption.md": "3f734d5ce5d7d763b59c0647bcb4d4c9153f9dc607b4983249b59a26311c448c",
     ".bkit/cloud.md": "32a7a94613eeb15c09d4f71e00aa20c52837b23dfc57a04fea0536760377ff97",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
diff --git a/DETAILS.md b/DETAILS.md
index d721ed592..68de2c97a 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -360,7 +360,7 @@ flowchart LR
   end
   subgraph gnscripts["scripts"]
     nscripts_ci["ci<br/>53 symbols · 7 files"]
-    nscripts_gate["gate<br/>100 symbols · 4 files"]
+    nscripts_gate["gate<br/>101 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
   n_bkit_core_engine_commands -->|692| n_bkit_core_engine_ledgers
diff --git a/dist/install/modules/core.js b/dist/install/modules/core.js
index 036c40501..6f1bfb36c 100644
--- a/dist/install/modules/core.js
+++ b/dist/install/modules/core.js
@@ -863,6 +863,7 @@ const SHIPPED_AWAKE_HASHES = [
     "0842c2e2789a1c77935655130de5b8cf253bfe0655407834f23a6abaaf1b0bb1",
     "0dce1b50638cd609183a871ed8d0d9e3d20c545073f0a32f18526d6f38b5b748",
     "4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202",
+    "4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8",
 ];
 // The machine-lock script runs a command holding its own tests lock under
 // scripts/ci/bkit-test-awake.mjs --hold-s: write the template there when the file is missing,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 67882830a..561a51c8d 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -137,7 +137,7 @@ flowchart LR
   end
   subgraph gnscripts["scripts"]
     nscripts_ci["ci<br/>53 symbols · 7 files"]
-    nscripts_gate["gate<br/>100 symbols · 4 files"]
+    nscripts_gate["gate<br/>101 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
   n_bkit_core_engine_commands -->|692| n_bkit_core_engine_ledgers
@@ -375,7 +375,7 @@ flowchart LR
     end
   end
   nscripts_ci["scripts/ci<br/>41 symbols · 6 files"]
-  nscripts_gate["scripts/gate<br/>100 symbols · 4 files"]
+  nscripts_gate["scripts/gate<br/>101 symbols · 4 files"]
   nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|133| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|113| n_bkit_core_engine_commands_lib
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 5fb5ea005..a0f603031 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -224,3 +224,4 @@
 {"schema":3,"ts":1798689693564,"firstTs":1783235804593,"updates":6,"kind":"knowledge","key":"kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["KN-32","#226",".bkit/core/engine/commands/ci/ci.ts","slop-scan.config.json",".bkit/templates/slop-scan.config.json"],"summary":"`bkit:slop:delta` (`bkit ci slop`) scans `--head .` (live tree) against a clean base worktree — gitignored build output surfaces as phantom \"added\" findings","description":"- **Category:** infra\n- **Symptom:** A consumer's `pnpm bkit:slop:delta` failed on hundreds of phantom \"added\" findings (707, all from `apps/web/.next/`) before anything shipped. The build output exists in the live tree but not in the base, so the gate read it as net-new slop and FAILed spuriously. After adding `**/.next/**` to the consumer's `slop-scan.config.json` ignores, net dropped to -1 and the gate passed.\n- **Root cause:** Two compounding facts. (1) `slop-scan delta --base <wt> --head .` is asymmetric — the base is a detached `git worktree` (a fresh checkout: tracked files only, no untracked or gitignored build output), while `--head .` scans the real working tree (which has `.next/`, `.turbo/`, etc. from local builds). Any path present live but absent from the base checkout reads as added. (2) slop-scan respects only the **root** `.gitignore`, not nested ones; in a monorepo, build output ignored by a package-level `.gitignore` (e.g. `apps/web/.gitignore`) is never excluded. The shipped default ignores compounded it by being root-relative (`dist/**`, which matches only the repo root, not `apps/web/dist/` — confirmed: `dist/**` still flags the nested path, `**/dist/**` does not).\n- **Fix or rule:** Ship depth-agnostic, monorepo-safe build-output ignores in the default `slop-scan.config.json` — `**/dist/**`, `**/coverage/**`, `**/node_modules/**`, `**/.next/**`, `**/.turbo/**` (`**/X/**` matches root and nested alike, so bkit's own tracked root `dist/` stays ignored). Never slop-scan build output. Residual: the `--head .`-vs-clean-worktree asymmetry makes any untracked or gitignored build artifact a latent false-positive source, so a consumer with other generated dirs (`.svelte-kit/`, `.nuxt/`, `out/`) still adds them to their own `slop-scan.config.json`. CI checks out a clean tree (no prior build) and never sees this; local pre-push on a built tree does.\n- **Type:** gotcha\n- **Confidence:** high (both mechanisms — glob depth and root-only `.gitignore` — reproduced in isolation)\n- **Severity:** medium (spurious local pre-push FAIL for any consumer with build artifacts in the tree; the consumer-side ignore unblocks immediately; never ships bad code)\n- **Source:** consumer dogfood feedback\n- **Related:** #226, `bkit ci slop` (`.bkit/core/engine/commands/ci/ci.ts`), `slop-scan.config.json`\n- **Same cause, .git/ (2026-12-31):** A managed run keeps scratch copies of the code under .git/bkit-outbox/manage/, and slop-scan walks .git/ too. The pre-push gate refused a push of dev with 24,395 added findings from that folder, plus duplicated-function-signature findings on unchanged files, because the scratch copies hold the same functions. **/.git/** in the ignores of slop-scan.config.json and its template keeps the folder out.","rootCause":"Two compounding facts. (1) `slop-scan delta --base <wt> --head .` is asymmetric — the base is a detached `git worktree` (a fresh checkout: tracked files only, no untracked or gitignored build output), while `--head .` scans the real working tree (which has `.next/`, `.turbo/`, etc. from local builds). Any path present live but absent from the base checkout reads as added. (2) slop-scan respects only the **root** `.gitignore`, not nested ones; in a monorepo, build output ignored by a package-level `.gitignore` (e.g. `apps/web/.gitignore`) is never excluded. The shipped default ignores compounded it by being root-relative (`dist/**`, which matches only the repo root, not `apps/web/dist/` — confirmed: `dist/**` still flags the nested path, `**/dist/**` does not).","remediation":"Ship depth-agnostic, monorepo-safe build-output ignores in the default `slop-scan.config.json` — `**/dist/**`, `**/coverage/**`, `**/node_modules/**`, `**/.next/**`, `**/.turbo/**` (`**/X/**` matches root and nested alike, so bkit's own tracked root `dist/` stays ignored). Never slop-scan build output. Residual: the `--head .`-vs-clean-worktree asymmetry makes any untracked or gitignored build artifact a latent false-positive source, so a consumer with other generated dirs (`.svelte-kit/`, `.nuxt/`, `out/`) still adds them to their own `slop-scan.config.json`. CI checks out a clean tree (no prior build) and never sees this; local pre-push on a built tree does. The ignores also hold **/.git/**, because a managed run keeps scratch copies of the code under .git/bkit-outbox/.","status":"ACTIVE"}
 {"schema":3,"ts":1798674996116,"firstTs":1798674996116,"updates":1,"kind":"knowledge","key":"git-show-superproject-silent-when-parent-index-unreadable","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build:tasks"},"references":[".bkit/core/engine/commands/launch.ts"],"status":"ACTIVE","summary":"git rev-parse --show-superproject-working-tree exits 0 with empty output when it cannot list the repo above, not only when there is no superproject","rootCause":"Git treats a failing listing in the parent folder as an unrelated or missing parent repo and reports no superproject.","remediation":"On an empty answer, list the repo found above on disk. If that listing fails, treat the answer as unknown."}
 {"schema":3,"ts":1798739042498,"firstTs":1798739042498,"updates":1,"kind":"knowledge","key":"claude-agent-teams-share-one-shell-folder","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".claude/commands/manage.md"],"status":"ACTIVE","summary":"In a Claude Code CLI agent team, a bare `cd` in one agent's shell also moves the shell folder of the other agents in the same session","rootCause":"All teammates run in one process, and the session keeps one current folder for shell calls. A relative path in another agent's next call then points into the wrong worktree.","remediation":"Start each shell call with `cd {absolute worktree}` in the same call, or use `git -C` and absolute paths. The manager uses a subshell, `( cd X && ... )`, and never a bare `cd`."}
+{"schema":3,"ts":1798773453205,"firstTs":1798773453205,"updates":1,"kind":"knowledge","key":"dogfood-slop-config-template-keeps-bkit-templates-entry-last","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["slop-scan.config.json",".bkit/core/engine/audits/repo/dogfood-templates.test.ts"],"summary":"A new `ignores` entry in the slop-scan template goes above `**/.bkit/templates/**`, or the dogfood-parity test fails","description":"`dogfood-templates.test.ts` rebuilds the repo's `slop-scan.config.json` from `.bkit/templates/slop-scan.config.json` with a text edit that removes the last `ignores` entry, `**/.bkit/templates/**`, together with the comma before it. An entry added after it makes the edit find nothing.","rootCause":"The bkit-only edit matches the exact text `,\\n    \"**/.bkit/templates/**\"\\n`.","remediation":"Add a new `ignores` entry above `**/.bkit/templates/**` in the template, and at the end of `ignores` in the repo's own config.","status":"ACTIVE"}
diff --git a/docs/migrations.md b/docs/migrations.md
index f61ac6fe6..78a3029a6 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -45,7 +45,7 @@
 | Branded CI script files | `.bkit/core/engine/install/modules/core.ts` (`migrateBrandedTemplateFiles`, `SHIPPED_CI_SCRIPT_HASHES`, called by `runBkitDocs` before `migrateBrandedFileTokens`) | A unit under `scripts/ci/` (`check-capstone`, `check-dependency-audit` + `accepted-advisories.json`, `check-accepted-divergences` + `accepted-divergences.json`, `lanes/resolve-push-base`, with their `.test.mjs`) whose `.mjs` files all match a shipped release and whose `bkit-` targets are absent moves to the `bkit-` names; every `scripts/ci/<old>` path in the hooks, the CI workflow, `bkit-trivy.yml` and package.json scripts is rewritten. An edited unit, an existing target, a unit whose old path a workflow outside the path pass or a composite action (`.github/actions/**/action.yml`) still names, or a source, target or directory that is a symlink is left with a warning naming the manual move. Unhashed writes. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Machine-lock copies without the queue | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: absent or equal to the template is silent; not a regular file or under a symlink is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand; a copy byte-identical to a shipped release without the queue is replaced with the template (unhashed write, one `core:` line); any other copy whose text has no `.queue` is left with a warning that waiting runs take the lock out of arrival order until merged by hand. | 6.1.0-6.1.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Machine-lock copies without the status file | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: a copy byte-identical to a shipped release is replaced with the template; any other copy whose text has no `LOCAL_STACK_LOCK_STATUS_FILE` is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because until then a lock wait that gives up reads as a gate failure (exit 1) instead of exit 81. A copy that also has no `.queue` gets both warnings. | 6.1.0-6.2.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
-| Machine-lock copies without the hold limit | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, `migrateHoldSupervisor`, `SHIPPED_AWAKE_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: a copy byte-identical to a shipped release is replaced with the template; any other copy whose text has no `LOCAL_STACK_LOCK_HOLD_S` is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because until then a hung run holds the tests lock until someone stops it. A copy that also lacks the queue or the status file gets those warnings too. A copy that names `bkit-test-awake.mjs` (the template, replaced or current) runs its hold limit through that file: a missing `scripts/ci/bkit-test-awake.mjs` is added from the template; a copy byte-identical to a shipped template is replaced with the current one; an edited copy without `--hold-s` is left with a warning to merge by hand, because until then the lock script refuses every run that holds the tests lock with exit 73 and `outcome=refused`. | 6.1.0-6.2.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
+| Machine-lock copies without the hold limit | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, `migrateHoldSupervisor`, `SHIPPED_AWAKE_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: a copy byte-identical to a shipped release is replaced with the template; any other copy whose text has no `LOCAL_STACK_LOCK_HOLD_S` is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because until then a hung run holds the tests lock until someone stops it. A copy that also lacks the queue or the status file gets those warnings too. A copy that names `bkit-test-awake.mjs` (the template, replaced or current) runs its hold limit through that file: a missing `scripts/ci/bkit-test-awake.mjs` is added from the template; a copy byte-identical to a shipped template is replaced with the current one; an edited copy without `--hold-s` is left with a warning to merge by hand, because until then the lock script refuses every run that holds the tests lock with exit 73 and `outcome=refused`. | 6.1.0-6.4.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Machine-lock copies without wait and hold times | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: an exact-byte copy matching a shipped `6.1.0-6.3.0` release (including the distinct `v6.2.0` `4d6ace20…` and `v6.3.0` `13154206…` baselines) is replaced with the current timing template (unhashed write, dry-run identical); any consumer-edited copy whose text has no `wait_ms=` stays byte-identical with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because lock-wait and held-time durations stay 0 until merged. A copy that also lacks the queue, the status file or the hold limit gets those warnings too. | 6.1.0-6.3.0 | `.bkit/core/engine/install/modules/core.integration.test.ts` (fixtures `tests/fixtures/machine-lock/machine-lock-6.2.0.sh`, `machine-lock-6.3.0.sh`) |
 | Machine-lock copies without the fast-push mode | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: a copy byte-identical to a shipped release is replaced with the template; any other copy whose text has no `LOCAL_STACK_LOCK_WHOLE` is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because until then a push started with `BKIT_PUSH_FAST=1` runs at normal speed. A copy that also lacks the queue, the status file, the hold limit or the timings gets those warnings too. | 6.1.0-6.3.0 | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Branded check names | `.bkit/core/engine/install/modules/core.ts` (`migrateBrandedCheckNames`, called by `runBkitDocs`) | Exact shipped old `name:` lines in `.github/workflows/bkit-cloud.yml` (`context`, `claude`, `opencode` jobs), `bkit-renovate.yml` (`Renovate`) and `bkit-trivy.yml` (`Trivy`) → `bkit-*`; a job `name:` is inserted under `renovate:` / `trivy:` when the workflow name was rewritten and the job has none (comment lines at job-key indent do not end the job block; a result with two job `name:` lines is not written and logs a warning naming the manual rename); the old `bkit-stub:health` block in the `bkit.testing.ciWorkflow` file → the current block. A customised line stays. One log line per renamed check names old and new and says to update branch protection. Unhashed writes. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
diff --git a/docs/testing.md b/docs/testing.md
index 6f518191c..73766d3c9 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -735,7 +735,7 @@ Manual host-hook compatibility experiments live in [`tests/experiments/hooks/`](
 
 - **Raw Vitest:** `vitest.test-lock.ts` makes heavy root runs queue for the machine-wide `tests` lock in global setup; runs filtered entirely to existing files, watch mode, CI and nested runs with a live owner bypass acquisition. The lock script keeps its 60-second default wait without a TTY and honours an inherited wait budget. When the config loads, `testWorkers` sets `maxWorkers` from an inherited `BKIT_TEST_WORKERS`, else no limit under `CI=true` / `CI=1`, else the `workers` value of `bash scripts/ci/bkit-machine-lock.sh slots`, so the script is the only place that holds the slot rule (for example 4 workers on 10 local cores). The global setup then asks the lock for the same slot count and takes whichever slot is free, so a raw run and a gate hold both slots at once; it waits only while every slot is held. `BKIT_TEST_SLOTS=1` gives one slot at full width.
 - **Time limits:** under `CI` the Vitest per-test and per-hook budgets (`vitest.timeout-budget.ts`) are strict (5s / 10s unit, 30s integration); off CI each is a fixed 6 times that (30s / 60s / 180s), a hang limit with no load reading. A limit a test file sets itself goes through `localLimit(ms)`, including one held in a named constant or set with `vi.setConfig`, so it stays as written under `CI` and is 6 times that off CI; `vitest.setup.ts` records the factor in `BKIT_LIMIT_FACTOR` before it clears `CI`, so a test file still reads the CI factor. The budgets also cap synchronous child calls (`vitest.child-deadline.ts`): a call with no `timeout` gets, from a test body, the test's timeout counted from when the body starts (`beforeEach` time is not taken off it; time the body spent before the call is), and, from a file's own `beforeEach` / `afterEach` hook (read from the hook state Vitest records on the running test, so it holds across an `await`), the test's remaining time but never less than the hook timeout so cleanup is not cut short, and is ended with SIGKILL (unless the caller sets `killSignal`) so a child that ignores SIGTERM cannot outlast it. From a `beforeAll` / `afterAll` hook, the call gets the hook timeout. No child limit reads a hook's own timeout, so a hook given a longer limit of its own, such as `beforeAll(fn, localLimit(120_000))`, passes `timeout` to the child processes it starts. `node --test` runs get `--test-timeout` and `--test-force-exit` from `scripts/ci/bkit-test-limits.mjs`, derived from the integration budget (30s under CI); `pnpm bkit:test:awake` runs its test file through `scripts/ci/bkit-test-file.mjs`, so it gets them too. Bats gets `BATS_TEST_TIMEOUT` from the same source, or from `tests/shell/setup_suite.bash` for `pnpm bkit:test:bats`. A limit kills only the direct child, so a grandchild it started can outlive the run. `patches/bats@1.13.0.patch` fixes two bats 1.13.0 defects: `bats-exec-test` declared the watchdog pid with `declare -r` inside a function, so a failing test could not stop its watchdog and waited out the whole limit; `bin/bats` ran `env` on a path that pnpm's patched-package directory name makes look like an assignment.
-- **Changed files:** `pnpm bkit:gate:changed {file}...` holds the `tests` lock through `scripts/ci/bkit-machine-lock.sh` and passes the file arguments to `scripts/gate/bkit-gate-changed.mjs`, which `bkit tests changed` calls for build and debug agents (its default `--base` is the commit holding the active run's last `step-done` row, so a subagent's own commit and an uncommitted edit list the same files and the previous step's commit is never listed) and `bkit tests run --changed-since=<sha>` calls for the build group gate. It runs eleven stages: the Vitest unit suite when Vitest config, setup or manifest files changed, else `vitest related --run` on the changed files (`unit` / `related`); every test file that names a changed path batched by runner through `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into `$BKIT_TEST_REPORT_DIR` when set) plus the text ceiling test when a changed path or a deletion against `HEAD` is under `.bkit/core/workflows/` or `.bkit/core/prompts/`, or is `.bkit/core/.agents/rules.md` or `scripts/gate/bkit-text-ceiling.json` (a missing ceiling test fails the `named` stage); Oxlint on changed engine `.ts` (`lint`); Prettier on every changed non-symlink file it formats (`format`); `bkit ci prose` on changed non-symlink `.md` files matching the `bkit:lint:prose` globs in `package.json` (`prose`); `pnpm typecheck` when a `.ts` file changed (`types`); `pnpm bkit:slop:delta` when a code file changed (`slop`); the instructions dry-run (`tools/instructions.ts`, which writes nothing) and `bkit check` when an agent source, template or hook changed (`instructions`, `mirror`; `instructions` also runs for a changed `.agents/rules.md` or installed audit template, and `mirror` for a changed host mirror); `pnpm bkit:graph:check` when an engine `.ts` file, `scripts/harvest/*.{mjs,js,ts}`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md` or `DETAILS.md` changed (`graph`, skipped with a notice when Graphify is not installed); and the markdown table check on changed tracked `.md` files under the paths `format:tables:check` names in `package.json`, outside `docs/plans`, `docs/audits` and any `skills` folder (`tables`). Runs every stage, and exits 1 when any fails; when `git diff` or `git ls-files` itself fails, it stops before any stage. A Git list that cannot be read in full fails the gate.
+- **Changed files:** `pnpm bkit:gate:changed {file}...` holds the `tests` lock through `scripts/ci/bkit-machine-lock.sh` and passes the file arguments to `scripts/gate/bkit-gate-changed.mjs`, which `bkit tests changed` calls for build and debug agents (its default `--base` is the commit holding the active run's last `step-done` row, so a subagent's own commit and an uncommitted edit list the same files and the previous step's commit is never listed) and `bkit tests run --changed-since=<sha>` calls for the build group gate. It runs eleven stages: the Vitest unit suite when Vitest config, setup or manifest files changed, else `vitest related --run` on the changed files (`unit` / `related`); every test file that names a changed path batched by runner through `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into `$BKIT_TEST_REPORT_DIR` when set) plus the text ceiling test when a changed path or a deletion against `HEAD` is under `.bkit/core/workflows/` or `.bkit/core/prompts/`, or is `.bkit/core/.agents/rules.md` or `scripts/gate/bkit-text-ceiling.json` (a missing ceiling test fails the `named` stage), leaving out each Vitest file that a passing `related` run reported as passed; Oxlint on changed engine `.ts` (`lint`); Prettier on every changed non-symlink file it formats (`format`); `bkit ci prose` on changed non-symlink `.md` files matching the `bkit:lint:prose` globs in `package.json` (`prose`); `pnpm typecheck` when a `.ts` file changed (`types`); `pnpm bkit:slop:delta` when a code file changed (`slop`); the instructions dry-run (`tools/instructions.ts`, which writes nothing) and `bkit check` when an agent source, template or hook changed (`instructions`, `mirror`; `instructions` also runs for a changed `.agents/rules.md` or installed audit template, and `mirror` for a changed host mirror); `pnpm bkit:graph:check` when an engine `.ts` file, `scripts/harvest/*.{mjs,js,ts}`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md` or `DETAILS.md` changed (`graph`, skipped with a notice when Graphify is not installed); and the markdown table check on changed tracked `.md` files under the paths `format:tables:check` names in `package.json`, outside `docs/plans`, `docs/audits` and any `skills` folder (`tables`). Runs every stage, and exits 1 when any fails; when `git diff` or `git ls-files` itself fails, it stops before any stage. A Git list that cannot be read in full fails the gate.
 - **Test gates:** `bkit:gate:static-unit`, `bkit:gate:static-unit-integration` and `bkit:gate:install-static-unit-build` hold the same `tests` lock for their whole run. A nested gate inherits its parent's live lock owner and runs unlocked.
 - **Text ceiling:** the unit tier and the changed-file gate (`bkit:gate:changed`) run its test, which fails when the word total of one of its three sources differs from `scripts/gate/bkit-text-ceiling.json`: `.bkit/core/workflows/*.md`, `.bkit/core/prompts/*.md`, and `.bkit/core/.agents/rules.md`, the master that installs as `.agents/rules.md`. `pnpm bkit:text:ceiling lower` shrinks the record and needs no reason; `pnpm bkit:text:ceiling update --reason "<why>"` sets every ceiling to the current totals, up or down, and adds a ceiling the record lacks. The first try writes nothing: it prints each source's old ceiling, change and new ceiling, and the command to run after the owner's yes in chat, which adds `--approved` with the new counts (`docs/security.md` § Word ceiling update). In an active managed run, the manager may approve the counts when all the added wording carries out an earlier owner decision, with `--reason` naming that decision, or for an issue's in-scope wording up to 250 words per issue, with `--manager-issue <N>`; any other wording still needs the owner's yes in chat. It refuses when those counts are no longer the current totals. No workflow or hook calls it. It refuses when no total is above its ceiling, naming `lower` when one is below, and names each other worktree of the repository whose total on disk is above that worktree's own record, with a `cd` command to run `update` there, because a raise run in the wrong folder raises nothing. `check` counts the files on disk. Inside a git work tree, `lower` and `update` count the files as staged in the index, so stage text edits with `git add` before `lower`; `lower --worktree` counts the files on disk instead, with no `git add`; they print one note naming each file whose unstaged changes they leave out and one naming each counted file whose staged change is not yet committed, because the record passes `check` only on a commit that carries every staged change they counted (`git commit -- {paths}` leaves out staged files it does not name). They refuse a source whose files are on disk but none staged, and refuse before any count while a counted workflow, prompt or rules file is unmerged, whether or not the record is in conflict. Outside a git work tree, all three commands count the files on disk. A record that the git index holds unmerged is a conflict, whatever the file holds; `check` and `update` refuse it and name `lower`. `lower` refuses a record outside `--root`, and reads the record's three index stages; it refuses when one is missing or holds a ceiling that is not a whole number, or when neither side holds a ceiling for a source. A side without a ceiling for a source, such as a record with no `rules` entry, takes the other side's ceiling, and a merge base without one takes the smaller side's. Each source may hold the smaller of ours + theirs - base and the higher of ours and theirs only when git is in a merge or a rebase (no `REVERT_HEAD` or `CHERRY_PICK_HEAD`) and the conflict's incoming side is that operation's own commit: the record's stage 3 has the object id of the record in `MERGE_HEAD` or `REBASE_HEAD`. Every other conflict (revert, cherry-pick with or without `-n`, `git am`, `git apply -3`, `git stash pop`, `git merge --squash`, `git checkout -m`, any of these while a rebase is paused unless it replays the commit the rebase stopped on, which counts as the rebase's own, or one git does not mark) may hold ours' ceiling less any lowering theirs carries: the smaller of ours and ours + theirs - base. A total at most that number becomes the ceiling; above it, `lower` refuses and leaves the record unchanged. `lower` never stages the record. An owner-approved raise on one side carries through a merge; raises on both sides do not add up, and the owner raises again. Merging a branch whose owner raise already landed through a squash merge, or picking again the commit a paused rebase stopped on, counts that raise again, up to its size, because the three index stages cannot show that one side already landed. Resolve unusual ceiling-record conflicts manually and rerun `check`.
 - **Test files** sit next to the file they test under `.bkit/core/engine/`; tests that read shipped text (workflows, templates, hooks, this repo's own docs and ledgers) sit in `.bkit/core/engine/audits/{workflows,templates,hooks,repo}/`. `tests/` holds automated shell tests in `shell/`, reusable inputs in `fixtures/` and manual research in `experiments/{compression,hooks}/`. Experiments keep reports in `reports/`, illustrations in `assets/` and preserved observations in dated `results/` folders.
diff --git a/scripts/ci/bkit-check-capstone.mjs b/scripts/ci/bkit-check-capstone.mjs
index 6c021d8e3..59c1b696b 100644
--- a/scripts/ci/bkit-check-capstone.mjs
+++ b/scripts/ci/bkit-check-capstone.mjs
@@ -33,7 +33,7 @@
  * Exit:   0 = every expectation met, 1 = at least one failure.
  */
 
-import path from "node:path";
+import fs from "node:fs";
 import { fileURLToPath } from "node:url";
 
 const LANE_NAME = /^[a-z][a-z0-9-]*$/i;
@@ -169,6 +169,9 @@ function main() {
   console.log(`✅ ${summary}`);
 }
 
-if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   main();
 }
diff --git a/scripts/ci/bkit-check-dependency-audit.mjs b/scripts/ci/bkit-check-dependency-audit.mjs
index c47dc9bef..8180e131c 100644
--- a/scripts/ci/bkit-check-dependency-audit.mjs
+++ b/scripts/ci/bkit-check-dependency-audit.mjs
@@ -280,6 +280,9 @@ function main(argv) {
   process.exit(failed);
 }
 
-if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   main(process.argv.slice(2));
 }
diff --git a/scripts/ci/bkit-test-awake.mjs b/scripts/ci/bkit-test-awake.mjs
index 767f46df5..ea24bfa06 100644
--- a/scripts/ci/bkit-test-awake.mjs
+++ b/scripts/ci/bkit-test-awake.mjs
@@ -6,11 +6,11 @@
 
 import { spawn, spawnSync } from "node:child_process";
 import { once } from "node:events";
-import { existsSync, statSync, writeFile } from "node:fs";
+import { existsSync, realpathSync, statSync, writeFile } from "node:fs";
 import { constants } from "node:os";
 import { join } from "node:path";
 import { setTimeout as delay } from "node:timers/promises";
-import { pathToFileURL } from "node:url";
+import { fileURLToPath } from "node:url";
 
 /** The first executable `ps` on PATH, else /bin/ps. */
 function psBinary() {
@@ -356,7 +356,10 @@ function holdOptions(argv) {
   return { hold: { holdS, graceS, stoppedFile, fds }, rest };
 }
 
-if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
+if (
+  process.argv[1] &&
+  realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))
+) {
   let argv = process.argv.slice(2);
   let hold = null;
   if (argv[0] === "--hold-s") {
diff --git a/scripts/ci/bkit-test-file.mjs b/scripts/ci/bkit-test-file.mjs
index 8a0736566..f8f9378bb 100644
--- a/scripts/ci/bkit-test-file.mjs
+++ b/scripts/ci/bkit-test-file.mjs
@@ -107,6 +107,9 @@ function runCli() {
   process.exit(res.status ?? 1);
 }
 
-if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   runCli();
 }
diff --git a/scripts/ci/bkit-test-powers.mjs b/scripts/ci/bkit-test-powers.mjs
index 034dcf990..064a9a022 100644
--- a/scripts/ci/bkit-test-powers.mjs
+++ b/scripts/ci/bkit-test-powers.mjs
@@ -46,7 +46,10 @@ export function startCommand(cmd, args, system = thisSystem()) {
   };
 }
 
-if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   const [command, ...commandArgs] = process.argv.slice(2);
   if (!command) {
     console.error("bkit-test-powers: name a command to run");
diff --git a/scripts/ci/lanes/bkit-resolve-push-base.mjs b/scripts/ci/lanes/bkit-resolve-push-base.mjs
index bbca36147..a469296a8 100644
--- a/scripts/ci/lanes/bkit-resolve-push-base.mjs
+++ b/scripts/ci/lanes/bkit-resolve-push-base.mjs
@@ -30,7 +30,7 @@
 
 import { spawnSync } from "node:child_process";
 import fs from "node:fs";
-import { pathToFileURL } from "node:url";
+import { fileURLToPath } from "node:url";
 
 /** The workflow whose runs establish the base. Set WORKFLOW_FILE if your CI file has another name. */
 export const WORKFLOW_FILE = process.env.WORKFLOW_FILE || "bkit-ci.yml";
@@ -195,6 +195,6 @@ export function main(env, argv = []) {
   }
 }
 
-if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
+if (fs.realpathSync(process.argv[1] ?? "") === fs.realpathSync(fileURLToPath(import.meta.url))) {
   main(process.env, process.argv.slice(2));
 }
diff --git a/scripts/cleanup/bkit-tmp-prune.mjs b/scripts/cleanup/bkit-tmp-prune.mjs
index 348a9e3f0..2f8327aaf 100644
--- a/scripts/cleanup/bkit-tmp-prune.mjs
+++ b/scripts/cleanup/bkit-tmp-prune.mjs
@@ -110,6 +110,9 @@ export function main(argv, { cwd = process.cwd(), log = console.log, err = conso
   return failed.length > 0 ? 1 : 0;
 }
 
-if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   process.exit(main(process.argv.slice(2)));
 }
diff --git a/scripts/gate/bkit-gate-changed.mjs b/scripts/gate/bkit-gate-changed.mjs
index a78ff2686..6ca030ba0 100644
--- a/scripts/gate/bkit-gate-changed.mjs
+++ b/scripts/gate/bkit-gate-changed.mjs
@@ -26,6 +26,7 @@
 
 import { spawnSync } from "node:child_process";
 import fs from "node:fs";
+import os from "node:os";
 import path from "node:path";
 import { fileURLToPath } from "node:url";
 
@@ -741,6 +742,31 @@ function testsNaming(paths) {
   return res.stdout.split("\n").filter((f) => f !== "" && fs.existsSync(path.join(ROOT, f)));
 }
 
+/**
+ * Repo-relative test files the Vitest JSON report at `report` shows as passed. A missing or
+ * unreadable report shows none, so `named` runs every file.
+ */
+function passedTestFiles(report) {
+  const none = (why) => {
+    console.error(`[bkit:gate:changed] related: ${why}, so named leaves no file out`);
+    return new Set();
+  };
+  if (!fs.existsSync(report)) return none("no JSON report");
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(report, "utf-8"));
+  } catch (err) {
+    if (!(err instanceof SyntaxError)) throw err;
+    return none(`unreadable JSON report (${err.message})`);
+  }
+  if (!Array.isArray(parsed?.testResults)) return none("the JSON report lists no files");
+  return new Set(
+    parsed.testResults
+      .filter((result) => result?.status === "passed")
+      .map((result) => normalizeRelPath(result.name, ROOT)),
+  );
+}
+
 function runCli() {
   const files = process.argv.slice(2).filter((f) => fs.existsSync(path.join(ROOT, f)));
   if (files.length === 0) process.exit(0);
@@ -753,6 +779,7 @@ function runCli() {
   const failed = [];
   const stage = stageRecorder(reportDir, failed);
 
+  let passed = new Set();
   if (plan.fullVitestUnit) {
     stage(
       "unit",
@@ -765,10 +792,27 @@ function runCli() {
       ]),
     );
   } else {
-    stage(
+    // A `--reporter` argument replaces the reporters `vitest.config.ts` sets, so they are named
+    // beside the JSON report.
+    const configured = reportDir
+      ? "junit"
+      : process.env.GITHUB_ACTIONS === "true" && "github-actions";
+    const reportHome = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-related-"));
+    const report = path.join(reportHome, "related.json");
+    const code = run("related", bin("vitest"), [
       "related",
-      run("related", bin("vitest"), ["related", "--run", "--passWithNoTests", ...files]),
-    );
+      "--run",
+      "--passWithNoTests",
+      "--reporter=default",
+      ...(configured ? [`--reporter=${configured}`] : []),
+      "--reporter=json",
+      `--outputFile.json=${report}`,
+      ...files,
+    ]);
+    // A failed run leaves nothing out.
+    if (code === 0) passed = passedTestFiles(report);
+    fs.rmSync(reportHome, { recursive: true, force: true });
+    stage("related", code);
   }
 
   const isTest = (f) => TEST_GLOBS.some((g) => f.endsWith(g.slice(1)));
@@ -780,7 +824,10 @@ function runCli() {
     const tests = [...new Set([...named, ...files.filter(isTest), ...ceiling.tests])].sort();
     for (const kind of ["vitest", "node", "bats"]) {
       if (kind === "vitest" && plan.fullVitestUnit) continue;
-      const batch = tests.filter((f) => kindOf(f) === kind);
+      // Only Vitest files can be in the `related` report.
+      const batch = tests.filter(
+        (f) => kindOf(f) === kind && !(kind === "vitest" && passed.has(f)),
+      );
       if (batch.length === 0) continue;
       const spec = runnerCommand(kind, batch, {
         report: reportFor(kind),
@@ -877,6 +924,9 @@ function runCli() {
   console.log("\n[bkit:gate:changed] every stage passed");
 }
 
-if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   runCli();
 }
diff --git a/scripts/gate/bkit-gate-changed.test.mjs b/scripts/gate/bkit-gate-changed.test.mjs
index 3590277a6..98c1fa395 100644
--- a/scripts/gate/bkit-gate-changed.test.mjs
+++ b/scripts/gate/bkit-gate-changed.test.mjs
@@ -1021,3 +1021,223 @@ test("the template gate fails its named stage when git grep's list of tests is c
   assert.match(res.stderr, /named: git grep failed.*ENOBUFS/);
   assert.match(res.stderr, /failed:.*named/);
 });
+
+// ---------------------------------------------------------------------------
+// A test file that a passing `related` run has reported does not run again in `named`.
+// ---------------------------------------------------------------------------
+
+test("a test reported by related is left out of named", (t) => {
+  const repo = gitRepo(t, {
+    ".gitignore": "node_modules\n",
+    "package.json": JSON.stringify({ type: "module" }),
+    "vitest.config.mjs": 'export default { test: { include: ["**/*.test.ts"] } };\n',
+    "thing.js": "export const thing = 1;\n",
+    // Imports the changed file and, by doing so, names it.
+    "thing.test.ts": [
+      'import { appendFileSync } from "node:fs";',
+      'import { expect, test } from "vitest";',
+      'import { thing } from "./thing.js";',
+      'test("thing", () => {',
+      '  appendFileSync(process.env.RUN_LOG, "run\\n");',
+      "  expect(thing).toBe(1);",
+      "});",
+      "",
+    ].join("\n"),
+  });
+  symlinkSync(join(root, "node_modules"), join(repo, "node_modules"));
+  for (const file of [
+    "scripts/gate/bkit-gate-changed.mjs",
+    "scripts/ci/bkit-test-file.mjs",
+    "scripts/ci/bkit-test-limits.mjs",
+    "scripts/ci/bkit-test-powers.mjs",
+    "vitest.timeout-budget.ts",
+  ]) {
+    mkdirSync(join(repo, file, ".."), { recursive: true });
+    copyFileSync(join(root, file), join(repo, file));
+  }
+  const logDir = mkdtempSync(join(tmpdir(), "bkit-gate-runs-"));
+  t.after(() => rmSync(logDir, { recursive: true, force: true }));
+  const runLog = join(logDir, "runs.log");
+  const { NODE_TEST_CONTEXT: _context, ...env } = process.env;
+  const res = spawnSync(process.execPath, ["scripts/gate/bkit-gate-changed.mjs", "thing.js"], {
+    cwd: repo,
+    encoding: "utf-8",
+    env: { ...env, BKIT_TEST_REPORT_DIR: "", RUN_LOG: runLog },
+  });
+  assert.equal(res.status, 0, res.stdout + res.stderr);
+  assert.equal(readFileSync(runLog, "utf-8"), "run\n", res.stdout + res.stderr);
+});
+
+/**
+ * Stands in for every tool of a gate. It logs each call, and on `related` writes the JSON report
+ * the gate asked for, as `FAKE_REPORT` says: `full`, `empty`, `truncated` or `missing`.
+ */
+const REPORTING_TOOL = [
+  'import { appendFileSync, writeFileSync } from "node:fs";',
+  'import { resolve } from "node:path";',
+  "const args = process.argv.slice(2);",
+  'appendFileSync(process.env.FAKE_CALLS, JSON.stringify(args) + "\\n");',
+  'if (args[0] !== "related") process.exit(0);',
+  "let report;",
+  "args.forEach((arg, i) => {",
+  "  const joined = /^--outputFile(?:\\.json)?=(.+)$/.exec(arg);",
+  "  if (joined) report = joined[1];",
+  "  else if (/^--outputFile(?:\\.json)?$/.test(arg)) report = args[i + 1];",
+  "});",
+  'if (report && process.env.FAKE_REPORT !== "missing") {',
+  "  const testResults = JSON.parse(process.env.FAKE_PASSED).map((file) => ({",
+  "    name: resolve(file),",
+  '    status: "passed",',
+  '    assertionResults: [{ status: "passed" }],',
+  "  }));",
+  "  const full = JSON.stringify({ success: true, testResults });",
+  "  const body = { full, empty: '', truncated: full.slice(0, -10) }[process.env.FAKE_REPORT];",
+  "  writeFileSync(report, body);",
+  '  appendFileSync(process.env.FAKE_REPORTS, resolve(report) + "\\n");',
+  "}",
+  "process.exit(Number(process.env.FAKE_STATUS));",
+  "",
+].join("\n");
+
+/** A scratch repository holding one changed file, the tests naming it, and the fake tools. */
+function reportingGate(t, gateScript, copies, testFiles) {
+  const repo = gitRepo(t, {
+    "package.json": JSON.stringify({ type: "module" }),
+    "subject.js": "export const subject = 1;\n",
+    ...testFiles,
+  });
+  for (const [from, to] of copies) {
+    mkdirSync(join(repo, to, ".."), { recursive: true });
+    copyFileSync(join(root, from), join(repo, to));
+  }
+  const logDir = mkdtempSync(join(tmpdir(), "bkit-gate-report-"));
+  t.after(() => rmSync(logDir, { recursive: true, force: true }));
+  const tool = join(logDir, "tool.mjs");
+  writeFileSync(tool, REPORTING_TOOL);
+  const body = join(logDir, "tool.sh");
+  writeFileSync(body, `exec '${process.execPath}' '${tool}' "$@"\n`);
+  const bin = join(repo, "node_modules/.bin");
+  mkdirSync(bin, { recursive: true });
+  const dispatcher = join(root, "tests/fixtures/gh/bin/gh");
+  for (const name of ["vitest", "prettier", "bats", "pnpm"])
+    symlinkSync(dispatcher, join(bin, name));
+  const calls = join(logDir, "calls.log");
+  const reports = join(logDir, "reports.log");
+  const lines = (file) =>
+    existsSync(file) ? readFileSync(file, "utf-8").split("\n").filter(Boolean) : [];
+  return ({ passed, report = "full", status = 0, reportDir = false }) => {
+    rmSync(calls, { force: true });
+    rmSync(reports, { force: true });
+    const { NODE_TEST_CONTEXT: _context, ...env } = process.env;
+    const res = spawnSync(process.execPath, [join(repo, gateScript), "subject.js"], {
+      cwd: repo,
+      encoding: "utf-8",
+      env: {
+        ...env,
+        PATH: `${bin}:/usr/bin:/bin`,
+        BKIT_FAKE_TOOL_SCRIPT: body,
+        BKIT_TEST_REPORT_DIR: reportDir ? join(logDir, "junit") : "",
+        FAKE_CALLS: calls,
+        FAKE_REPORTS: reports,
+        FAKE_PASSED: JSON.stringify(passed),
+        FAKE_REPORT: report,
+        FAKE_STATUS: String(status),
+      },
+    });
+    const ran = lines(calls).map((line) => JSON.parse(line));
+    return {
+      status: res.status,
+      out: res.stdout + res.stderr,
+      related: ran.find((args) => args[0] === "related") ?? [],
+      // The files of each `vitest run` and `bats` call of the named stage.
+      vitest: ran
+        .filter((args) => args[0] === "run")
+        .map((args) => args.slice(1).filter((arg) => !arg.startsWith("-"))),
+      bats: ran.filter((args) => args.at(-1).endsWith(".bats")).map((args) => args.at(-1)),
+      written: lines(reports),
+    };
+  };
+}
+
+/**
+ * The cases both gates share. `alpha` and `beta` are Vitest files that name the changed file.
+ * `related` keeps the reporters it has without the JSON report, and the report is removed.
+ */
+function assertOnlyReportedFilesAreLeftOut(run) {
+  const both = ["alpha.test.ts", "beta.test.ts"];
+  const reporters = (args) =>
+    args.flatMap((arg, i) => {
+      if (arg === "--reporter") return [args[i + 1]];
+      return arg.startsWith("--reporter=") ? [arg.slice("--reporter=".length)] : [];
+    });
+
+  const partial = run({ passed: ["alpha.test.ts"] });
+  assert.equal(partial.status, 0, partial.out);
+  assert.deepEqual(partial.vitest, [["beta.test.ts"]], partial.out);
+
+  const all = run({ passed: both });
+  assert.equal(all.status, 0, all.out);
+  assert.deepEqual(all.vitest, [], "no Vitest run may start with an empty file list");
+  assert.equal(all.written.length, 1, all.out);
+  assert.ok(!existsSync(all.written[0]), "the JSON report is removed afterwards");
+  assert.ok(reporters(all.related).includes("default"), all.related.join(" "));
+
+  const junit = run({ passed: both, reportDir: true });
+  assert.ok(reporters(junit.related).includes("default"), junit.related.join(" "));
+  assert.ok(reporters(junit.related).includes("junit"), junit.related.join(" "));
+
+  const failed = run({ passed: both, status: 1 });
+  assert.notEqual(failed.status, 0, failed.out);
+  assert.deepEqual(failed.vitest, [both], failed.out);
+  assert.ok(!failed.written.some((file) => existsSync(file)), "a failed run removes its report");
+
+  for (const report of ["missing", "empty", "truncated"]) {
+    const res = run({ passed: both, report });
+    assert.equal(res.status, 0, `${report}: ${res.out}`);
+    assert.deepEqual(res.vitest, [both], `${report}: ${res.out}`);
+  }
+}
+
+const namingTests = {
+  "alpha.test.ts": "// subject.js\n",
+  "beta.test.ts": "// subject.js\n",
+};
+
+test("the gate leaves out only what a passing related run reported", (t) => {
+  const run = reportingGate(
+    t,
+    "scripts/gate/bkit-gate-changed.mjs",
+    [
+      "scripts/gate/bkit-gate-changed.mjs",
+      "scripts/ci/bkit-test-file.mjs",
+      "scripts/ci/bkit-test-limits.mjs",
+      "scripts/ci/bkit-test-powers.mjs",
+      "vitest.timeout-budget.ts",
+    ].map((file) => [file, file]),
+    {
+      ...namingTests,
+      "gamma.test.mjs":
+        'import { test } from "node:test";\n// subject.js\ntest("gamma", () => {});\n',
+      "delta.bats": "# subject.js\n",
+    },
+  );
+  assertOnlyReportedFilesAreLeftOut(run);
+
+  // `node` and `bats` files are never left out, whatever the report says.
+  const res = run({ passed: ["alpha.test.ts", "beta.test.ts", "gamma.test.mjs", "delta.bats"] });
+  assert.equal(res.status, 0, res.out);
+  assert.match(res.out, /named: node --test .*gamma\.test\.mjs/);
+  assert.deepEqual(res.bats, ["delta.bats"], res.out);
+});
+
+test("the template gate leaves out only what a passing related run reported", (t) => {
+  const script = "scripts/ci/bkit-gate-changed.mjs";
+  const run = reportingGate(
+    t,
+    script,
+    // Adopted by copying the template to its consumer path.
+    [[`.bkit/templates/${script}`, script]],
+    namingTests,
+  );
+  assertOnlyReportedFilesAreLeftOut(run);
+});
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index 7a225d4d3..e0ba263f8 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -4247,6 +4247,9 @@ async function main() {
   }
 }
 
-if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+if (
+  process.argv[1] &&
+  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
+) {
   process.exitCode = await main();
 }
diff --git a/slop-scan.config.json b/slop-scan.config.json
index 5a683d257..61e5d7bed 100644
--- a/slop-scan.config.json
+++ b/slop-scan.config.json
@@ -9,7 +9,8 @@
     "**/*.generated.ts",
     "**/.agents/skills/**",
     "**/.claude/skills/**",
-    "**/.cursor/skills/**"
+    "**/.cursor/skills/**",
+    "docs/plans/**/spike/**"
   ],
   "plugins": {
     "boundary": "./scripts/slop/bkit-slop-type-suppression.mjs"
diff --git a/tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt b/tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt
new file mode 100644
index 000000000..767f46df5
--- /dev/null
+++ b/tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt
@@ -0,0 +1,379 @@
+#!/usr/bin/env node
+// Example. Copy into scripts/ci/ and own it. bkit install does not write this file.
+// Usage: node scripts/ci/bkit-test-awake.mjs command [args...]
+// Chains: node scripts/ci/bkit-test-awake.mjs --shell 'first && second'
+// Hold limit: node scripts/ci/bkit-test-awake.mjs --hold-s N [--grace-s G] [--stopped-file P] [--pass-fds 3,4] -- command [args...]
+
+import { spawn, spawnSync } from "node:child_process";
+import { once } from "node:events";
+import { existsSync, statSync, writeFile } from "node:fs";
+import { constants } from "node:os";
+import { join } from "node:path";
+import { setTimeout as delay } from "node:timers/promises";
+import { pathToFileURL } from "node:url";
+
+/** The first executable `ps` on PATH, else /bin/ps. */
+function psBinary() {
+  for (const dir of (process.env.PATH ?? "").split(":")) {
+    const candidate = join(dir || ".", "ps");
+    const stat = statSync(candidate, { throwIfNoEntry: false });
+    if (stat?.isFile() && (stat.mode & 0o111) !== 0) return candidate;
+  }
+  return "/bin/ps";
+}
+
+function processTable(onFailure = () => {}) {
+  const result = spawnSync(
+    psBinary(),
+    ["-A", "-o", "pid=", "-o", "ppid=", "-o", "stat=", "-o", "lstart="],
+    {
+      encoding: "utf8",
+      timeout: 1000,
+      env: { ...process.env, LC_ALL: "C" },
+    },
+  );
+  if (result.error || result.status !== 0) {
+    const stderr = String(result.stderr ?? "")
+      .trim()
+      .slice(-1024);
+    onFailure(
+      `status=${result.status} signal=${result.signal ?? "none"} error=${result.error?.code ?? "none"} stderr=${stderr}`,
+    );
+    return null;
+  }
+  const processes = new Map();
+  for (const row of result.stdout.split("\n")) {
+    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
+    if (!match || match[3].startsWith("Z")) continue;
+    processes.set(Number(match[1]), { parent: Number(match[2]), started: match[4] });
+  }
+  return processes;
+}
+
+function collectDescendants(processes, tracked) {
+  let added;
+  do {
+    added = false;
+    for (const [pid, entry] of processes) {
+      if (!tracked.has(pid) && tracked.has(entry.parent) && pid !== process.pid) {
+        tracked.set(pid, entry);
+        added = true;
+      }
+    }
+  } while (added);
+}
+
+/** Whether `pid` still runs; a signal it cannot receive from us counts as running. */
+function alive(pid) {
+  try {
+    process.kill(pid, 0);
+    return true;
+  } catch (error) {
+    return error.code !== "ESRCH";
+  }
+}
+
+/** Signal `pid`; a process that already exited is not an error. */
+function signalPid(pid, signal) {
+  try {
+    process.kill(pid, signal);
+  } catch (error) {
+    if (error.code !== "ESRCH")
+      console.error(`bkit-test-awake: could not signal command ${pid}: ${error.message}`);
+  }
+}
+
+/**
+ * True when this process is in its terminal's foreground group: a Ctrl-C there already reached
+ * the command, so passing INT on would deliver it twice.
+ */
+function inTerminalForeground() {
+  const result = spawnSync(psBinary(), ["-o", "tpgid=", "-o", "pgid=", "-p", String(process.pid)], {
+    encoding: "utf8",
+    timeout: 1000,
+  });
+  const [tpgid, pgid] = (result.stdout ?? "").trim().split(/\s+/).map(Number);
+  return result.status === 0 && tpgid > 0 && tpgid === pgid;
+}
+
+/** Send `signal` through a shell chain and wait for its descendants; a null signal only waits. */
+async function cancelShell(child, signal) {
+  const failures = [];
+  const recordFailure = (detail) => failures.push(detail);
+  let processes = processTable(recordFailure);
+  if (!processes) {
+    if (child.exitCode !== null || child.signalCode !== null) return;
+    await delay(50);
+    if (child.exitCode !== null || child.signalCode !== null) return;
+    processes = processTable(recordFailure);
+  }
+  const root = processes?.get(child.pid);
+  if (!root) {
+    if (!processes)
+      console.error(
+        `bkit-test-awake: could not inspect shell commands; waiting for completion (${failures.join("; ")})`,
+      );
+    if (signal) child.kill(signal);
+    return;
+  }
+  const tracked = new Map([[child.pid, root]]);
+  collectDescendants(processes, tracked);
+  const signalled = new Set();
+  const signalProcess = (pid, entry) => {
+    const identity = `${pid}:${entry.started}`;
+    if (signalled.has(identity)) return;
+    signalled.add(identity);
+    if (signal) signalPid(pid, signal);
+  };
+  // Live command owners retain responsibility for their descendants and locks.
+  for (const [pid, entry] of tracked) {
+    if (pid === child.pid || entry.parent === child.pid) signalProcess(pid, entry);
+  }
+  let inspectionReported = false;
+  while (tracked.size > 0) {
+    await delay(50);
+    processes = processTable();
+    if (!processes) {
+      if (!inspectionReported)
+        console.error(
+          "bkit-test-awake: waiting to inspect cancelled commands before releasing the assertion",
+        );
+      inspectionReported = true;
+      continue;
+    }
+    for (const [pid, entry] of tracked) {
+      const current = processes.get(pid);
+      if (current?.started !== entry.started) tracked.delete(pid);
+      else tracked.set(pid, current);
+    }
+    collectDescendants(processes, tracked);
+    // An exited intermediary can leave a worker behind; cancel that orphan root.
+    for (const [pid, entry] of tracked) {
+      if (entry.parent === child.pid || !tracked.has(entry.parent)) signalProcess(pid, entry);
+    }
+  }
+}
+
+/**
+ * Stop `child` and every process started under it once `holdS` seconds pass: one TERM to each,
+ * then KILL to those left after `graceS`. The tree is recorded every second, so a process whose
+ * parent exited is still stopped; each is recorded with its start time, so a reused pid is never
+ * signalled. Without a ps that lists start times, only the command itself can be stopped.
+ * `stoppedFile`, when set, is created as the stop starts. Resolves true when it stopped the
+ * command, false when the command finished first.
+ */
+async function holdLimit(child, closing, { holdS, graceS, stoppedFile }, state) {
+  let closed = false;
+  closing.then(() => (closed = true));
+  const pause = (ms) => Promise.race([delay(ms, undefined, { ref: false }), closing]);
+  const first = processTable();
+  const tree = first !== null;
+  if (!tree)
+    console.error(
+      "bkit-test-awake: ps with lstart is not available (procps on Linux), so the --hold-s limit can stop only the command itself, not the processes started under it",
+    );
+  // The command's start time is null when it was already gone from the first table.
+  const tracked = new Map([[child.pid, first?.get(child.pid) ?? null]]);
+  const refresh = () => {
+    if (!tree) {
+      for (const pid of tracked.keys()) if (!alive(pid)) tracked.delete(pid);
+      return;
+    }
+    const processes = processTable();
+    if (!processes) return;
+    for (const [pid, entry] of tracked) {
+      const current = processes.get(pid);
+      if (!current || (entry && current.started !== entry.started)) tracked.delete(pid);
+      else tracked.set(pid, current);
+    }
+    collectDescendants(processes, tracked);
+  };
+  const end = Date.now() + holdS * 1000;
+  while (!closed && Date.now() < end) {
+    refresh();
+    await pause(Math.min(1000, Math.max(0, end - Date.now())));
+  }
+  if (closed) return false;
+  refresh();
+  if (!tracked.has(child.pid) || !alive(child.pid)) return false;
+  state.stopping = true;
+  // The stop goes ahead without the file; the caller then reads the 124 as the command's own.
+  if (stoppedFile)
+    writeFile(stoppedFile, "", (error) => {
+      if (error) console.error(`bkit-test-awake: could not write ${stoppedFile}: ${error.message}`);
+    });
+  // Each process gets one TERM, so a second one never cuts short its own shutdown.
+  const termed = new Set();
+  const term = () => {
+    for (const [pid, entry] of tracked) {
+      const identity = `${pid}:${entry?.started}`;
+      if (termed.has(identity)) continue;
+      termed.add(identity);
+      signalPid(pid, "SIGTERM");
+    }
+  };
+  term();
+  const killAt = Date.now() + graceS * 1000;
+  while (tracked.size > 0 && Date.now() < killAt) {
+    await delay(100);
+    refresh();
+    term();
+  }
+  for (let round = 0; round < 20 && tracked.size > 0; round++) {
+    for (const pid of tracked.keys()) signalPid(pid, "SIGKILL");
+    await delay(100);
+    refresh();
+  }
+  return true;
+}
+
+/**
+ * Run a command with a macOS sleep assertion owned by this process. With `hold`, the command is
+ * stopped once `hold.holdS` seconds pass (see `holdLimit`) and the result is 124, and the
+ * descriptors in `hold.fds` are handed to the command too. `foreground` says whether this process
+ * is in its terminal's foreground group.
+ */
+export async function runAwake(
+  command,
+  args,
+  platform = process.platform,
+  hold = null,
+  foreground = inTerminalForeground,
+) {
+  const shell = command === "--shell" && platform !== "win32";
+  if (command === "--shell") {
+    command = shell ? "/bin/sh" : process.env.ComSpec || "cmd.exe";
+    args = shell
+      ? ["-c", `trap 'exit 130' INT\ntrap 'exit 143' TERM\ntrap 'exit 129' HUP\n${args[0]}`]
+      : ["/d", "/s", "/c", args[0]];
+  }
+  let assertion;
+  if (platform === "darwin") {
+    assertion = spawn("/usr/bin/caffeinate", ["-is", "-w", String(process.pid)], {
+      stdio: "ignore",
+      detached: true,
+    });
+    try {
+      await once(assertion, "spawn");
+    } catch (error) {
+      console.error(`bkit-test-awake: caffeinate could not run: ${error.message}`);
+      return 127;
+    }
+  }
+
+  // cross-spawn handles Windows command shims and argument escaping; elsewhere it is spawn.
+  const spawnCommand = platform === "win32" ? (await import("cross-spawn")).default : spawn;
+  // Descriptors above 2 reach the command only when listed in `hold.fds`, each at its own number.
+  const fds = hold?.fds ?? [];
+  const extra = Array.from({ length: Math.max(2, ...fds) - 2 }, (_, i) =>
+    fds.includes(i + 3) ? i + 3 : "ignore",
+  );
+  let handlers = [];
+  try {
+    let child;
+    const state = { stopping: false };
+    let cleanup;
+    const forward = (signal) => {
+      if (!child?.pid || state.stopping) return;
+      // A Ctrl-C at the terminal already reached the command, so it is not sent again; a shell
+      // chain is still waited for.
+      const resend = !(signal === "SIGINT" && platform !== "win32" && foreground());
+      if (shell) {
+        cleanup ??= cancelShell(child, resend ? signal : null);
+        return;
+      }
+      if (!resend) return;
+      try {
+        child.kill(signal);
+      } catch (error) {
+        if (error.code !== "ESRCH") throw error;
+      }
+    };
+    // The handlers go in before the command starts: a signal without one ends this process and
+    // leaves the command running. A handler runs only once the command has started.
+    handlers = ["SIGINT", "SIGTERM", "SIGHUP"].map((signal) => {
+      const handler = () => forward(signal);
+      process.on(signal, handler);
+      return [signal, handler];
+    });
+    child = spawnCommand(command, args, {
+      stdio: ["inherit", "inherit", "inherit", ...extra],
+    });
+    const held =
+      hold && child.pid
+        ? holdLimit(child, new Promise((resolve) => child.on("close", resolve)), hold, state)
+        : Promise.resolve(false);
+    const [code, signal] = await once(child, "close");
+    await cleanup;
+    if (await held) return 124;
+    return code ?? 128 + (constants.signals[signal] ?? 1);
+  } catch (error) {
+    const reason = error.code === "ENOENT" ? "not found on PATH" : "could not run";
+    console.error(`bkit-test-awake: ${command} ${reason}: ${error.message}`);
+    return error.code === "EACCES" ? 126 : 127;
+  } finally {
+    for (const [signal, handler] of handlers) process.off(signal, handler);
+    if (assertion && assertion.exitCode === null && assertion.signalCode === null) {
+      const closed = once(assertion, "close");
+      assertion.kill();
+      await closed;
+    }
+  }
+}
+
+/**
+ * `--hold-s N [--grace-s G] [--stopped-file P] [--pass-fds A,B] [--]` off the front of argv: the
+ * limits, the file to create when the limit stops the command, the open descriptors above 2 to
+ * hand the command, and the rest; null when a value is invalid.
+ */
+function holdOptions(argv) {
+  const whole = (value, min) =>
+    /^\d+$/.test(value ?? "") && Number(value) >= min ? Number(value) : null;
+  const holdS = whole(argv[1], 1);
+  let rest = argv.slice(2);
+  let graceS = 10;
+  if (rest[0] === "--grace-s") {
+    graceS = whole(rest[1], 0);
+    rest = rest.slice(2);
+  }
+  let stoppedFile = null;
+  if (rest[0] === "--stopped-file") {
+    stoppedFile = rest[1] || null;
+    if (!stoppedFile) return null;
+    rest = rest.slice(2);
+  }
+  let fds = [];
+  if (rest[0] === "--pass-fds") {
+    fds = (rest[1] ?? "")
+      .split(",")
+      .filter(Boolean)
+      .map((fd) => whole(fd, 3));
+    rest = rest.slice(2);
+  }
+  if (rest[0] === "--") rest = rest.slice(1);
+  if (holdS === null || graceS === null) return null;
+  if (fds.some((fd) => fd === null || !existsSync(`/dev/fd/${fd}`))) return null;
+  return { hold: { holdS, graceS, stoppedFile, fds }, rest };
+}
+
+if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
+  let argv = process.argv.slice(2);
+  let hold = null;
+  if (argv[0] === "--hold-s") {
+    const options = holdOptions(argv);
+    if (!options) {
+      console.error(
+        "bkit-test-awake: --hold-s needs a whole number of seconds of at least 1, --grace-s one of at least 0, --stopped-file a path, and --pass-fds open descriptor numbers of at least 3",
+      );
+      process.exit(2);
+    }
+    ({ hold, rest: argv } = options);
+  }
+  const [command, ...args] = argv;
+  if (!command || (command === "--shell" && args.length !== 1)) {
+    console.error("bkit-test-awake: name a command, or --shell followed by one command string");
+    process.exitCode = 2;
+  } else {
+    process.exitCode = await runAwake(command, args, process.platform, hold);
+  }
+}
