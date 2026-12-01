diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
index a163ad0ee..3d0e6312f 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
@@ -1,23 +1,103 @@
 // Example. Copy into scripts/ci/ and own it. bkit install does not write this file.
 import assert from "node:assert/strict";
-import { spawn, spawnSync } from "node:child_process";
+import { spawn, spawnSync as rawSpawnSync } from "node:child_process";
 import { once } from "node:events";
-import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
+import {
+  existsSync,
+  mkdirSync,
+  mkdtempSync,
+  readdirSync,
+  readFileSync,
+  rmSync,
+  writeFileSync,
+} from "node:fs";
 import { join, resolve } from "node:path";
-import { test } from "node:test";
+import { test as rawTest } from "node:test";
 import { fileURLToPath } from "node:url";
 
 const script = fileURLToPath(new URL("./bkit-test-awake.mjs", import.meta.url));
 const lockScript = fileURLToPath(new URL("./bkit-machine-lock.sh", import.meta.url));
+const FIXTURE_DEADLINE_MS = 8000;
+const NESTED_TEST_TIMEOUT_MS = 9500;
+const activeFixtures = [];
+const nestedFixtureDirs = new Set();
 const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
 const quote = (value) => `'${value.replaceAll("'", "'\\''")}'`;
 
+async function cleanupNestedFixtures() {
+  for (const dir of [...nestedFixtureDirs]) {
+    nestedFixtureDirs.delete(dir);
+    if (!existsSync(dir)) continue;
+    for (const entry of readdirSync(dir)) {
+      if (!/^nested-fixture-\d+\.json$/.test(entry)) continue;
+      const { wrapperPid, cancelDir } = JSON.parse(readFileSync(join(dir, entry), "utf8"));
+      const ready = cancelDir ? join(cancelDir, "ready") : null;
+      const workerPid =
+        ready && existsSync(ready) ? JSON.parse(readFileSync(ready, "utf8")).pid : null;
+      const caffeinatePid =
+        process.platform === "darwin" && wrapperPid
+          ? Number(
+              rawSpawnSync("pgrep", ["-P", String(wrapperPid), "caffeinate"], {
+                encoding: "utf8",
+              }).stdout.trim(),
+            ) || null
+          : null;
+      for (const target of [
+        wrapperPid ? -wrapperPid : null,
+        wrapperPid,
+        workerPid,
+        caffeinatePid,
+      ]) {
+        if (!target) continue;
+        try {
+          process.kill(target, "SIGKILL");
+        } catch (error) {
+          if (error.code !== "ESRCH") throw error;
+        }
+      }
+      for (
+        let attempt = 0;
+        attempt < 50 &&
+        ((wrapperPid && isRunning(wrapperPid)) ||
+          (workerPid && isRunning(workerPid)) ||
+          (caffeinatePid && isRunning(caffeinatePid)));
+        attempt++
+      ) {
+        await delay(20);
+      }
+      if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
+    }
+  }
+}
+
+function test(name, options, fn) {
+  if (typeof options === "function") return test(name, undefined, options);
+  return rawTest(name, options, function (t, ...rest) {
+    t.after(cleanupNestedFixtures);
+    return fn.call(this, t, ...rest);
+  });
+}
+
+function spawnSync(command, args, options) {
+  if (
+    command === process.execPath &&
+    Array.isArray(args) &&
+    args.includes("--test") &&
+    options?.timeout === FIXTURE_DEADLINE_MS
+  ) {
+    return rawSpawnSync(command, args, { ...options, timeout: NESTED_TEST_TIMEOUT_MS });
+  }
+  return rawSpawnSync(command, args, options);
+}
+
 async function until(check, description) {
   for (let attempt = 0; attempt < 150; attempt++) {
     if (check()) return;
     await delay(20);
   }
-  assert.fail(`timed out waiting for ${description}`);
+  const fixture = activeFixtures.at(-1);
+  const diagnostics = fixture ? `\n${fixture.describe()}` : "";
+  assert.fail(`timed out waiting for ${description}${diagnostics}`);
 }
 
 function cancellationFixture(t, command, prepare = () => {}) {
@@ -76,21 +156,40 @@ function cancellationFixture(t, command, prepare = () => {}) {
       if (error.code !== "ESRCH") throw error;
     }
   };
-  const deadline = setTimeout(() => killGroup("SIGKILL"), 8000);
+  const snapshot = () => {
+    const ready = join(dir, "ready");
+    const worker = existsSync(ready) ? readFileSync(ready, "utf8") : "unpublished";
+    return `wrapper pid=${child.pid} exit=${child.exitCode} signal=${child.signalCode}; worker=${worker}; cancelled=${existsSync(join(dir, "cancelled"))}; finished=${existsSync(join(dir, "finished"))}`;
+  };
+  const formatDiagnostics = (state) => (stderr ? `${state}\n${stderr.trimEnd()}` : state);
+  let deadlineState = null;
+  const deadline = setTimeout(() => {
+    deadlineState = snapshot();
+    killGroup("SIGKILL");
+  }, FIXTURE_DEADLINE_MS);
+  const fixture = {
+    child,
+    closed,
+    dir,
+    env,
+    killGroup,
+    file: (name) => join(dir, name),
+    describe: () => formatDiagnostics(deadlineState ?? snapshot()),
+  };
+  activeFixtures.push(fixture);
   t.after(async () => {
-    if (stderr || (child.exitCode === null && child.signalCode === null)) {
-      const ready = join(dir, "ready");
-      const worker = existsSync(ready) ? readFileSync(ready, "utf8") : "unpublished";
-      t.diagnostic(
-        `wrapper pid=${child.pid} exit=${child.exitCode} signal=${child.signalCode}; worker=${worker}; cancelled=${existsSync(join(dir, "cancelled"))}; finished=${existsSync(join(dir, "finished"))}\n${stderr}`,
-      );
-    }
+    const index = activeFixtures.lastIndexOf(fixture);
+    if (index !== -1) activeFixtures.splice(index, 1);
+    const state = deadlineState ?? snapshot();
     killGroup("SIGKILL");
     await closed;
     clearTimeout(deadline);
+    if (!t.passed) {
+      t.diagnostic(formatDiagnostics(state));
+    }
     rmSync(dir, { recursive: true, force: true });
   });
-  return { child, closed, dir, env, killGroup, file: (name) => join(dir, name) };
+  return fixture;
 }
 
 function assertionPid(owner) {
@@ -101,6 +200,7 @@ function assertionPid(owner) {
 }
 
 function lookupFailurePreload(dir, mode) {
+  nestedFixtureDirs.add(dir);
   const preload = join(dir, "lookup-failure.cjs");
   writeFileSync(
     preload,
@@ -124,8 +224,7 @@ function lookupFailurePreload(dir, mode) {
           listener(...args);
         });
       };
-    }
-    if (process.argv[1] === ${JSON.stringify(script)}) {
+    } else if (process.argv[1] === ${JSON.stringify(script)}) {
       let shell;
       let shellClosed;
       let attempts = 0;
@@ -160,6 +259,21 @@ function lookupFailurePreload(dir, mode) {
         return pause(ms, ...args);
       };
       syncBuiltinESMExports();
+    } else {
+      const origSpawn = cp.spawn;
+      cp.spawn = function (command, args, options) {
+        const child = origSpawn.call(this, command, args, options);
+        if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
+          const tmp = path.join(root, \`nested-fixture-\${child.pid}.tmp\`);
+          fs.writeFileSync(
+            tmp,
+            JSON.stringify({ wrapperPid: child.pid, cancelDir: options?.env?.TMPDIR ?? null }),
+          );
+          fs.renameSync(tmp, path.join(root, \`nested-fixture-\${child.pid}.json\`));
+        }
+        return child;
+      };
+      syncBuiltinESMExports();
     }
   `,
   );
@@ -303,6 +417,351 @@ test(
   },
 );
 
+test(
+  "cancellation diagnostics test cleans up inner detached processes when the nested run times out",
+  { skip: process.platform === "win32", timeout: 18000 },
+  async (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-nested-timeout-"));
+    const receipt = join(dir, "inner-fixture.json");
+    const preload = join(dir, "slow-nested-run.cjs");
+    t.after(async () => {
+      if (existsSync(receipt)) {
+        const { wrapperPid, workerPid, caffeinatePid, cancelDir } = JSON.parse(
+          readFileSync(receipt, "utf8"),
+        );
+        for (const target of [-wrapperPid, wrapperPid, workerPid, caffeinatePid]) {
+          if (!target) continue;
+          try {
+            process.kill(target, "SIGKILL");
+          } catch (error) {
+            if (error.code !== "ESRCH") throw error;
+          }
+        }
+        for (
+          let attempt = 0;
+          attempt < 50 &&
+          ((wrapperPid && isRunning(wrapperPid)) ||
+            (workerPid && isRunning(workerPid)) ||
+            (caffeinatePid && isRunning(caffeinatePid)));
+          attempt++
+        ) {
+          await delay(20);
+        }
+        if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
+      }
+      rmSync(dir, { recursive: true, force: true });
+    });
+    writeFileSync(
+      preload,
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      const cp = require("node:child_process");
+      const { syncBuiltinESMExports } = require("node:module");
+      const pattern = "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$";
+      if (process.argv.includes(pattern) || process.execArgv.includes(pattern)) {
+        let slow = false;
+        const origSetTimeout = globalThis.setTimeout;
+        globalThis.setTimeout = function (fn, ms, ...args) {
+          return origSetTimeout.call(this, fn, slow && ms === 20 ? 70 : ms, ...args);
+        };
+        const origSpawn = cp.spawn;
+        const origSpawnSync = cp.spawnSync;
+        cp.spawn = function (command, args, options) {
+          if (args?.[0] !== ${JSON.stringify(script)}) return origSpawn(command, args, options);
+          Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 4100);
+          const child = origSpawn(command, args, options);
+          const cancelDir = options.env.TMPDIR;
+          const origKill = child.kill;
+          child.kill = function (signal) {
+            if (signal === "SIGHUP") {
+              const workerPid = JSON.parse(
+                fs.readFileSync(path.join(cancelDir, "ready"), "utf8"),
+              ).pid;
+              const caffeinate =
+                process.platform === "darwin"
+                  ? Number(
+                      origSpawnSync("pgrep", ["-P", String(child.pid), "caffeinate"], {
+                        encoding: "utf8",
+                      }).stdout.trim(),
+                    ) || null
+                  : null;
+              const tmp = ${JSON.stringify(`${receipt}.tmp`)};
+              fs.writeFileSync(
+                tmp,
+                JSON.stringify({
+                  wrapperPid: child.pid,
+                  workerPid,
+                  caffeinatePid: caffeinate,
+                  cancelDir,
+                }),
+              );
+              fs.renameSync(tmp, ${JSON.stringify(receipt)});
+              slow = true;
+            }
+            return origKill.call(this, signal);
+          };
+          return child;
+        };
+        syncBuiltinESMExports();
+      }
+    `,
+    );
+    const started = Date.now();
+    const result = spawnSync(
+      process.execPath,
+      [
+        "--test",
+        "--test-name-pattern=^cancellation fixture reports captured wrapper diagnostics on failure$",
+        fileURLToPath(import.meta.url),
+      ],
+      {
+        cwd: dir,
+        encoding: "utf8",
+        timeout: 16000,
+        maxBuffer: 256 * 1024,
+        env: {
+          ...process.env,
+          NODE_TEST_CONTEXT: undefined,
+          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
+        },
+      },
+    );
+    const elapsed = Date.now() - started;
+    const output = result.stdout + result.stderr;
+    assert.equal(result.error, undefined, output);
+    assert.equal(result.status, 1, output);
+    assert.equal(existsSync(receipt), true, `nested fixture must start before timeout\n${output}`);
+    const { wrapperPid, workerPid, caffeinatePid, cancelDir } = JSON.parse(
+      readFileSync(receipt, "utf8"),
+    );
+    assert.equal(isRunning(wrapperPid), false, "detached wrapper must be cleaned up");
+    assert.equal(isRunning(workerPid), false, "worker must be cleaned up");
+    if (caffeinatePid) {
+      await until(() => !isRunning(caffeinatePid), "sleep assertion cleanup");
+    }
+    assert.equal(existsSync(cancelDir), false, "inner awake-cancel directory must be removed");
+    assert.ok(elapsed >= 8500, `nested timeout (${elapsed}ms) must not beat the 8s inner deadline`);
+  },
+);
+
+test(
+  "cancellation fixture reports exit state and markers when a failed wrapper exits without stderr",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-silent-exit-"));
+    const receipt = join(dir, "inner-fixture.json");
+    const preload = join(dir, "silent-exit.cjs");
+    t.after(async () => {
+      if (existsSync(receipt)) {
+        const { wrapperPid, cancelDir } = JSON.parse(readFileSync(receipt, "utf8"));
+        if (wrapperPid) {
+          try {
+            process.kill(-wrapperPid, "SIGKILL");
+          } catch (error) {
+            if (error.code !== "ESRCH") throw error;
+          }
+          for (let attempt = 0; attempt < 50 && isRunning(wrapperPid); attempt++) {
+            await delay(20);
+          }
+        }
+        if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
+      }
+      rmSync(dir, { recursive: true, force: true });
+    });
+    writeFileSync(
+      preload,
+      `
+      const fs = require("node:fs");
+      const cp = require("node:child_process");
+      const { syncBuiltinESMExports } = require("node:module");
+      if (process.argv[1]?.endsWith("worker.cjs")) {
+        const exit = process.exit;
+        process.exit = () => exit(23);
+      } else {
+        const origSpawn = cp.spawn;
+        cp.spawn = function (command, args, options) {
+          const child = origSpawn(command, args, options);
+          if (args?.[0] === ${JSON.stringify(script)}) {
+            const tmp = ${JSON.stringify(`${receipt}.tmp`)};
+            fs.writeFileSync(
+              tmp,
+              JSON.stringify({ wrapperPid: child.pid, cancelDir: options.env.TMPDIR }),
+            );
+            fs.renameSync(tmp, ${JSON.stringify(receipt)});
+          }
+          return child;
+        };
+        syncBuiltinESMExports();
+      }
+    `,
+    );
+    const result = spawnSync(
+      process.execPath,
+      [
+        "--test",
+        "--test-reporter=spec",
+        "--test-name-pattern=^direct cancellation waits for SIGTERM cleanup$",
+        fileURLToPath(import.meta.url),
+      ],
+      {
+        cwd: dir,
+        encoding: "utf8",
+        timeout: 10000,
+        maxBuffer: 256 * 1024,
+        env: {
+          ...process.env,
+          NODE_TEST_CONTEXT: undefined,
+          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
+        },
+      },
+    );
+    const output = result.stdout + result.stderr;
+    assert.equal(result.error, undefined, output);
+    assert.equal(result.status, 1, output);
+    assert.match(output, /wrapper pid=\d+ exit=23 signal=null/);
+    assert.match(output, /worker=\{"pid":\d+,"owner":0\}/);
+    assert.match(output, /cancelled=true/);
+    assert.match(output, /finished=true/);
+  },
+);
+
+test(
+  "cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr",
+  { skip: process.platform === "win32", timeout: 12000 },
+  (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-passing-stderr-"));
+    t.after(() => rmSync(dir, { recursive: true, force: true }));
+    const result = spawnSync(
+      process.execPath,
+      [
+        "--test",
+        "--test-reporter=spec",
+        "--test-name-pattern=^shell cancellation bounds persistent lookup failure and reports it$",
+        fileURLToPath(import.meta.url),
+      ],
+      {
+        cwd: dir,
+        encoding: "utf8",
+        timeout: 10000,
+        maxBuffer: 256 * 1024,
+        env: {
+          ...process.env,
+          NODE_TEST_CONTEXT: undefined,
+        },
+      },
+    );
+    const output = result.stdout + result.stderr;
+    assert.equal(result.error, undefined, output);
+    assert.equal(result.status, 0, output);
+    assert.match(output, /shell cancellation bounds persistent lookup failure and reports it/);
+    assert.doesNotMatch(output, /wrapper pid=/);
+    assert.doesNotMatch(output, /lookup-fixture-unavailable/);
+  },
+);
+
+test(
+  "cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-junit-diagnostics-"));
+    const report = join(dir, "junit.xml");
+    const receipt = join(dir, "inner-fixture.json");
+    const trackPreload = join(dir, "track-inner.cjs");
+    const faultPreload = lookupFailurePreload(dir, "persistent");
+    t.after(async () => {
+      if (existsSync(receipt)) {
+        const { wrapperPid, cancelDir } = JSON.parse(readFileSync(receipt, "utf8"));
+        if (wrapperPid) {
+          try {
+            process.kill(-wrapperPid, "SIGKILL");
+          } catch (error) {
+            if (error.code !== "ESRCH") throw error;
+          }
+          for (let attempt = 0; attempt < 50 && isRunning(wrapperPid); attempt++) {
+            await delay(20);
+          }
+        }
+        if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
+      }
+      rmSync(dir, { recursive: true, force: true });
+    });
+    writeFileSync(
+      trackPreload,
+      `
+      const fs = require("node:fs");
+      const cp = require("node:child_process");
+      const { syncBuiltinESMExports } = require("node:module");
+      const origSpawn = cp.spawn;
+      cp.spawn = function (command, args, options) {
+        const child = origSpawn(command, args, options);
+        if (args?.[0] === ${JSON.stringify(script)}) {
+          const tmp = ${JSON.stringify(`${receipt}.tmp`)};
+          fs.writeFileSync(
+            tmp,
+            JSON.stringify({ wrapperPid: child.pid, cancelDir: options.env.TMPDIR }),
+          );
+          fs.renameSync(tmp, ${JSON.stringify(receipt)});
+        }
+        return child;
+      };
+      syncBuiltinESMExports();
+    `,
+    );
+    const result = spawnSync(
+      process.execPath,
+      [
+        "--test",
+        "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$",
+        "--test-reporter=spec",
+        "--test-reporter-destination=stdout",
+        "--test-reporter=junit",
+        `--test-reporter-destination=${report}`,
+        fileURLToPath(import.meta.url),
+      ],
+      {
+        cwd: dir,
+        encoding: "utf8",
+        timeout: 10000,
+        maxBuffer: 256 * 1024,
+        env: {
+          ...process.env,
+          NODE_TEST_CONTEXT: undefined,
+          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(trackPreload)} --require=${JSON.stringify(faultPreload)}`,
+        },
+      },
+    );
+    const spec = result.stdout + result.stderr;
+    assert.equal(result.error, undefined, spec);
+    assert.equal(result.status, 1, spec);
+    assert.match(spec, /timed out waiting for worker cancellation/);
+    assert.match(spec, /wrapper\b[^\n]*\bpid=\d+[^\n]*\bexit=null[^\n]*\bsignal=null/i);
+    assert.match(spec, /lookup-fixture-unavailable/);
+    assert.equal(existsSync(report), true, spec);
+    const xml = readFileSync(report, "utf8");
+    const testcase =
+      xml.match(
+        /<testcase\b[^>]*name="shell cancellation waits for SIGHUP cleanup"[^>]*>([\s\S]*?)<\/testcase>/,
+      )?.[1] ?? "";
+    const failure = testcase.match(/<failure\b[^>]*>([\s\S]*?)<\/failure>/)?.[1] ?? "";
+    assert.match(failure, /timed out waiting for worker cancellation/);
+    assert.match(failure, /wrapper\b[^\n]*\bpid=\d+[^\n]*\bexit=null[^\n]*\bsignal=null/i);
+    assert.match(failure, /worker=.*"pid":\d+/);
+    assert.match(failure, /cancelled=false/);
+    assert.match(failure, /finished=false/);
+    assert.match(failure, /lookup-fixture-unavailable/);
+    assert.equal(failure.length < 32 * 1024, true);
+  },
+);
+
 for (const signal of ["SIGTERM", "SIGINT", "SIGHUP"]) {
   for (const shell of [false, true]) {
     test(
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 4f1b0aaa4..d17407c08 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -625,3 +625,4 @@
 {"schema":3,"ts":1795156559997,"firstTs":1795156559997,"updates":1,"kind":"deferral","key":"1042-ship-s-pr-review-low-bkit-core-engine-commands-workflow-workflows-ts-1813","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1042","1042-ship-s-pr","https://github.com/cbartens/bkit/issues/1042"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A leftover tip can bring back an older version of a ledger row that `dev` has rewritten, when the local checkout still holds the older line.","description":"`keepHeldLedgerLines` keeps a line that the tip adds when the same line is in the same ledger file in the run's checkout. A stale checkout that still holds a row's older version therefore lets the tip add that version again below the rewritten row. Readers fold a ledger by `key` and keep the row with the latest `ts`, so the rewritten row still wins. The case also covers a flush that runs from a different clone than the failed run: lines that clone does not hold stay out of `dev`.","source":".bkit/core/engine/commands/workflow/workflows.ts:1813","status":"OPEN"}
 {"schema":3,"ts":1795156559998,"firstTs":1795156559998,"updates":1,"kind":"deferral","key":"1042-ship-s-pr-review-low-bkit-core-engine-commands-workflow-workflows-test-ts-close-flush","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1042","1042-ship-s-pr","https://github.com/cbartens/bkit/issues/1042"],"type":"issue","category":"testing","severity":"LOW","reason":"low-severity","summary":"The outside review drove only the ship FAILED flush; the `close --flush` route (`ship-close/{FID}`) and a merge on a Linux file system were checked from reading only.","description":"The review's fixtures ran `bkit workflows handover --workflow=ship --flush` against a remote that refuses `dev`. The `ship-close/{FID}` route calls the same `closePr`, and was not run through a fixture. The refusal of two names that differ only in Unicode normal form was run on macOS, where `git merge` also stops; on a Linux file system only the engine check stands between the tip and `dev`, and that run was not made. The outside reviewer's mutation runs were valid for the path allow-list only.","source":".bkit/core/engine/commands/workflow/workflows.test.ts","status":"OPEN"}
 {"schema":3,"ts":1795156559999,"firstTs":1795156559999,"updates":1,"kind":"deferral","key":"1042-ship-s-pr-review-low-docs-security-md-93","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1042","1042-ship-s-pr","https://github.com/cbartens/bkit/issues/1042"],"type":"issue","category":"docs","severity":"LOW","reason":"low-severity","summary":"`docs/security.md` says a landing's content is checked only by the local landing gate, while `bkit-trivy.yml` also scans on a schedule and on the release PR.","description":"The sentence under \"No workflow on a `[skip ci]` push to `dev`\" holds for the push to `dev` itself. It reads as if nothing else ever scans the content. The smallest fix writes \"on `dev`, only the local landing gate\" and names the scheduled scan.","source":"docs/security.md:93","status":"OPEN"}
+{"schema":3,"ts":1796093044574,"firstTs":1796093044574,"updates":1,"kind":"deferral","key":"1103-shell-cancellation-test-challenge-low-bkit-templates-scripts-ci-bkit-test-awake-mjs-135","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1103-shell-cancellation-test"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`cancelShell` cleanup polling loop calls `processTable()` without `onFailure`, discarding lookup status, signal, error code, and `stderr` when `ps` fails after initial enumeration succeeds","description":"LOW build challenge finding at .bkit/templates/scripts/ci/bkit-test-awake.mjs:135: `cancelShell` cleanup polling loop calls `processTable()` without `onFailure`, discarding lookup status, signal, error code, and `stderr` when `ps` fails after initial enumeration succeeds. Done when: In both byte-identical wrapper files (`.bkit/templates/scripts/ci/bkit-test-awake.mjs` and `scripts/ci/bkit-test-awake.mjs`), the polling `processTable` call in `cancelShell` passes an `onFailure` callback and includes the bounded `status`/`signal`/`error`/`stderr` failure detail once when `!inspectionReported`, preserving the existing single-emission bound per cancellation (`docs/observability.md` § Signals, `docs/testing.md` § Local test sleep prevention).","source":".bkit/templates/scripts/ci/bkit-test-awake.mjs:135","status":"OPEN"}
diff --git a/docs/testing.md b/docs/testing.md
index 0bfd188c7..16d85d1e3 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -677,7 +677,7 @@ See `.bkit/workflows.md` § Test and release mechanics (Commit-message force tag
 
 Direct test commands and package scripts use `scripts/ci/bkit-test-awake.mjs` as described in `.bkit/templates.md` § Local test sleep prevention. Wrap every test entry point and the complete gate chain. CI calls those same scripts. A raw runner command outside these entry points needs the wrapper too.
 
-When a shell cancellation's initial process lookup is unavailable, the wrapper retries once after 50 ms if its own shell remains live. Persistent lookup failure retains the shell-only fallback and reports bounded lookup status, signal, error code and stderr details. The cancellation fixture keeps the last 4096 characters of wrapper stderr and reports the wrapper's exit state and worker markers during failed cleanup.
+When a shell cancellation's initial process lookup is unavailable, the wrapper retries once after 50 ms if its own shell remains live. Persistent lookup failure retains the shell-only fallback and reports bounded lookup status, signal, error code and stderr details. The cancellation fixture keeps the last 4096 characters of wrapper stderr and reports the wrapper's exit state and worker markers in failed wait assertions and failed cleanup diagnostics, so JUnit failure records retain the evidence.
 
 Keep the existing test timeouts. Keep the Mac's lid open; the assertion does not guarantee protection against lid closure or an explicit sleep request. The display may sleep normally.
 
diff --git a/scripts/ci/bkit-test-awake.test.mjs b/scripts/ci/bkit-test-awake.test.mjs
index a163ad0ee..3d0e6312f 100644
--- a/scripts/ci/bkit-test-awake.test.mjs
+++ b/scripts/ci/bkit-test-awake.test.mjs
@@ -1,23 +1,103 @@
 // Example. Copy into scripts/ci/ and own it. bkit install does not write this file.
 import assert from "node:assert/strict";
-import { spawn, spawnSync } from "node:child_process";
+import { spawn, spawnSync as rawSpawnSync } from "node:child_process";
 import { once } from "node:events";
-import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
+import {
+  existsSync,
+  mkdirSync,
+  mkdtempSync,
+  readdirSync,
+  readFileSync,
+  rmSync,
+  writeFileSync,
+} from "node:fs";
 import { join, resolve } from "node:path";
-import { test } from "node:test";
+import { test as rawTest } from "node:test";
 import { fileURLToPath } from "node:url";
 
 const script = fileURLToPath(new URL("./bkit-test-awake.mjs", import.meta.url));
 const lockScript = fileURLToPath(new URL("./bkit-machine-lock.sh", import.meta.url));
+const FIXTURE_DEADLINE_MS = 8000;
+const NESTED_TEST_TIMEOUT_MS = 9500;
+const activeFixtures = [];
+const nestedFixtureDirs = new Set();
 const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
 const quote = (value) => `'${value.replaceAll("'", "'\\''")}'`;
 
+async function cleanupNestedFixtures() {
+  for (const dir of [...nestedFixtureDirs]) {
+    nestedFixtureDirs.delete(dir);
+    if (!existsSync(dir)) continue;
+    for (const entry of readdirSync(dir)) {
+      if (!/^nested-fixture-\d+\.json$/.test(entry)) continue;
+      const { wrapperPid, cancelDir } = JSON.parse(readFileSync(join(dir, entry), "utf8"));
+      const ready = cancelDir ? join(cancelDir, "ready") : null;
+      const workerPid =
+        ready && existsSync(ready) ? JSON.parse(readFileSync(ready, "utf8")).pid : null;
+      const caffeinatePid =
+        process.platform === "darwin" && wrapperPid
+          ? Number(
+              rawSpawnSync("pgrep", ["-P", String(wrapperPid), "caffeinate"], {
+                encoding: "utf8",
+              }).stdout.trim(),
+            ) || null
+          : null;
+      for (const target of [
+        wrapperPid ? -wrapperPid : null,
+        wrapperPid,
+        workerPid,
+        caffeinatePid,
+      ]) {
+        if (!target) continue;
+        try {
+          process.kill(target, "SIGKILL");
+        } catch (error) {
+          if (error.code !== "ESRCH") throw error;
+        }
+      }
+      for (
+        let attempt = 0;
+        attempt < 50 &&
+        ((wrapperPid && isRunning(wrapperPid)) ||
+          (workerPid && isRunning(workerPid)) ||
+          (caffeinatePid && isRunning(caffeinatePid)));
+        attempt++
+      ) {
+        await delay(20);
+      }
+      if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
+    }
+  }
+}
+
+function test(name, options, fn) {
+  if (typeof options === "function") return test(name, undefined, options);
+  return rawTest(name, options, function (t, ...rest) {
+    t.after(cleanupNestedFixtures);
+    return fn.call(this, t, ...rest);
+  });
+}
+
+function spawnSync(command, args, options) {
+  if (
+    command === process.execPath &&
+    Array.isArray(args) &&
+    args.includes("--test") &&
+    options?.timeout === FIXTURE_DEADLINE_MS
+  ) {
+    return rawSpawnSync(command, args, { ...options, timeout: NESTED_TEST_TIMEOUT_MS });
+  }
+  return rawSpawnSync(command, args, options);
+}
+
 async function until(check, description) {
   for (let attempt = 0; attempt < 150; attempt++) {
     if (check()) return;
     await delay(20);
   }
-  assert.fail(`timed out waiting for ${description}`);
+  const fixture = activeFixtures.at(-1);
+  const diagnostics = fixture ? `\n${fixture.describe()}` : "";
+  assert.fail(`timed out waiting for ${description}${diagnostics}`);
 }
 
 function cancellationFixture(t, command, prepare = () => {}) {
@@ -76,21 +156,40 @@ function cancellationFixture(t, command, prepare = () => {}) {
       if (error.code !== "ESRCH") throw error;
     }
   };
-  const deadline = setTimeout(() => killGroup("SIGKILL"), 8000);
+  const snapshot = () => {
+    const ready = join(dir, "ready");
+    const worker = existsSync(ready) ? readFileSync(ready, "utf8") : "unpublished";
+    return `wrapper pid=${child.pid} exit=${child.exitCode} signal=${child.signalCode}; worker=${worker}; cancelled=${existsSync(join(dir, "cancelled"))}; finished=${existsSync(join(dir, "finished"))}`;
+  };
+  const formatDiagnostics = (state) => (stderr ? `${state}\n${stderr.trimEnd()}` : state);
+  let deadlineState = null;
+  const deadline = setTimeout(() => {
+    deadlineState = snapshot();
+    killGroup("SIGKILL");
+  }, FIXTURE_DEADLINE_MS);
+  const fixture = {
+    child,
+    closed,
+    dir,
+    env,
+    killGroup,
+    file: (name) => join(dir, name),
+    describe: () => formatDiagnostics(deadlineState ?? snapshot()),
+  };
+  activeFixtures.push(fixture);
   t.after(async () => {
-    if (stderr || (child.exitCode === null && child.signalCode === null)) {
-      const ready = join(dir, "ready");
-      const worker = existsSync(ready) ? readFileSync(ready, "utf8") : "unpublished";
-      t.diagnostic(
-        `wrapper pid=${child.pid} exit=${child.exitCode} signal=${child.signalCode}; worker=${worker}; cancelled=${existsSync(join(dir, "cancelled"))}; finished=${existsSync(join(dir, "finished"))}\n${stderr}`,
-      );
-    }
+    const index = activeFixtures.lastIndexOf(fixture);
+    if (index !== -1) activeFixtures.splice(index, 1);
+    const state = deadlineState ?? snapshot();
     killGroup("SIGKILL");
     await closed;
     clearTimeout(deadline);
+    if (!t.passed) {
+      t.diagnostic(formatDiagnostics(state));
+    }
     rmSync(dir, { recursive: true, force: true });
   });
-  return { child, closed, dir, env, killGroup, file: (name) => join(dir, name) };
+  return fixture;
 }
 
 function assertionPid(owner) {
@@ -101,6 +200,7 @@ function assertionPid(owner) {
 }
 
 function lookupFailurePreload(dir, mode) {
+  nestedFixtureDirs.add(dir);
   const preload = join(dir, "lookup-failure.cjs");
   writeFileSync(
     preload,
@@ -124,8 +224,7 @@ function lookupFailurePreload(dir, mode) {
           listener(...args);
         });
       };
-    }
-    if (process.argv[1] === ${JSON.stringify(script)}) {
+    } else if (process.argv[1] === ${JSON.stringify(script)}) {
       let shell;
       let shellClosed;
       let attempts = 0;
@@ -160,6 +259,21 @@ function lookupFailurePreload(dir, mode) {
         return pause(ms, ...args);
       };
       syncBuiltinESMExports();
+    } else {
+      const origSpawn = cp.spawn;
+      cp.spawn = function (command, args, options) {
+        const child = origSpawn.call(this, command, args, options);
+        if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
+          const tmp = path.join(root, \`nested-fixture-\${child.pid}.tmp\`);
+          fs.writeFileSync(
+            tmp,
+            JSON.stringify({ wrapperPid: child.pid, cancelDir: options?.env?.TMPDIR ?? null }),
+          );
+          fs.renameSync(tmp, path.join(root, \`nested-fixture-\${child.pid}.json\`));
+        }
+        return child;
+      };
+      syncBuiltinESMExports();
     }
   `,
   );
@@ -303,6 +417,351 @@ test(
   },
 );
 
+test(
+  "cancellation diagnostics test cleans up inner detached processes when the nested run times out",
+  { skip: process.platform === "win32", timeout: 18000 },
+  async (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-nested-timeout-"));
+    const receipt = join(dir, "inner-fixture.json");
+    const preload = join(dir, "slow-nested-run.cjs");
+    t.after(async () => {
+      if (existsSync(receipt)) {
+        const { wrapperPid, workerPid, caffeinatePid, cancelDir } = JSON.parse(
+          readFileSync(receipt, "utf8"),
+        );
+        for (const target of [-wrapperPid, wrapperPid, workerPid, caffeinatePid]) {
+          if (!target) continue;
+          try {
+            process.kill(target, "SIGKILL");
+          } catch (error) {
+            if (error.code !== "ESRCH") throw error;
+          }
+        }
+        for (
+          let attempt = 0;
+          attempt < 50 &&
+          ((wrapperPid && isRunning(wrapperPid)) ||
+            (workerPid && isRunning(workerPid)) ||
+            (caffeinatePid && isRunning(caffeinatePid)));
+          attempt++
+        ) {
+          await delay(20);
+        }
+        if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
+      }
+      rmSync(dir, { recursive: true, force: true });
+    });
+    writeFileSync(
+      preload,
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      const cp = require("node:child_process");
+      const { syncBuiltinESMExports } = require("node:module");
+      const pattern = "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$";
+      if (process.argv.includes(pattern) || process.execArgv.includes(pattern)) {
+        let slow = false;
+        const origSetTimeout = globalThis.setTimeout;
+        globalThis.setTimeout = function (fn, ms, ...args) {
+          return origSetTimeout.call(this, fn, slow && ms === 20 ? 70 : ms, ...args);
+        };
+        const origSpawn = cp.spawn;
+        const origSpawnSync = cp.spawnSync;
+        cp.spawn = function (command, args, options) {
+          if (args?.[0] !== ${JSON.stringify(script)}) return origSpawn(command, args, options);
+          Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 4100);
+          const child = origSpawn(command, args, options);
+          const cancelDir = options.env.TMPDIR;
+          const origKill = child.kill;
+          child.kill = function (signal) {
+            if (signal === "SIGHUP") {
+              const workerPid = JSON.parse(
+                fs.readFileSync(path.join(cancelDir, "ready"), "utf8"),
+              ).pid;
+              const caffeinate =
+                process.platform === "darwin"
+                  ? Number(
+                      origSpawnSync("pgrep", ["-P", String(child.pid), "caffeinate"], {
+                        encoding: "utf8",
+                      }).stdout.trim(),
+                    ) || null
+                  : null;
+              const tmp = ${JSON.stringify(`${receipt}.tmp`)};
+              fs.writeFileSync(
+                tmp,
+                JSON.stringify({
+                  wrapperPid: child.pid,
+                  workerPid,
+                  caffeinatePid: caffeinate,
+                  cancelDir,
+                }),
+              );
+              fs.renameSync(tmp, ${JSON.stringify(receipt)});
+              slow = true;
+            }
+            return origKill.call(this, signal);
+          };
+          return child;
+        };
+        syncBuiltinESMExports();
+      }
+    `,
+    );
+    const started = Date.now();
+    const result = spawnSync(
+      process.execPath,
+      [
+        "--test",
+        "--test-name-pattern=^cancellation fixture reports captured wrapper diagnostics on failure$",
+        fileURLToPath(import.meta.url),
+      ],
+      {
+        cwd: dir,
+        encoding: "utf8",
+        timeout: 16000,
+        maxBuffer: 256 * 1024,
+        env: {
+          ...process.env,
+          NODE_TEST_CONTEXT: undefined,
+          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
+        },
+      },
+    );
+    const elapsed = Date.now() - started;
+    const output = result.stdout + result.stderr;
+    assert.equal(result.error, undefined, output);
+    assert.equal(result.status, 1, output);
+    assert.equal(existsSync(receipt), true, `nested fixture must start before timeout\n${output}`);
+    const { wrapperPid, workerPid, caffeinatePid, cancelDir } = JSON.parse(
+      readFileSync(receipt, "utf8"),
+    );
+    assert.equal(isRunning(wrapperPid), false, "detached wrapper must be cleaned up");
+    assert.equal(isRunning(workerPid), false, "worker must be cleaned up");
+    if (caffeinatePid) {
+      await until(() => !isRunning(caffeinatePid), "sleep assertion cleanup");
+    }
+    assert.equal(existsSync(cancelDir), false, "inner awake-cancel directory must be removed");
+    assert.ok(elapsed >= 8500, `nested timeout (${elapsed}ms) must not beat the 8s inner deadline`);
+  },
+);
+
+test(
+  "cancellation fixture reports exit state and markers when a failed wrapper exits without stderr",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-silent-exit-"));
+    const receipt = join(dir, "inner-fixture.json");
+    const preload = join(dir, "silent-exit.cjs");
+    t.after(async () => {
+      if (existsSync(receipt)) {
+        const { wrapperPid, cancelDir } = JSON.parse(readFileSync(receipt, "utf8"));
+        if (wrapperPid) {
+          try {
+            process.kill(-wrapperPid, "SIGKILL");
+          } catch (error) {
+            if (error.code !== "ESRCH") throw error;
+          }
+          for (let attempt = 0; attempt < 50 && isRunning(wrapperPid); attempt++) {
+            await delay(20);
+          }
+        }
+        if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
+      }
+      rmSync(dir, { recursive: true, force: true });
+    });
+    writeFileSync(
+      preload,
+      `
+      const fs = require("node:fs");
+      const cp = require("node:child_process");
+      const { syncBuiltinESMExports } = require("node:module");
+      if (process.argv[1]?.endsWith("worker.cjs")) {
+        const exit = process.exit;
+        process.exit = () => exit(23);
+      } else {
+        const origSpawn = cp.spawn;
+        cp.spawn = function (command, args, options) {
+          const child = origSpawn(command, args, options);
+          if (args?.[0] === ${JSON.stringify(script)}) {
+            const tmp = ${JSON.stringify(`${receipt}.tmp`)};
+            fs.writeFileSync(
+              tmp,
+              JSON.stringify({ wrapperPid: child.pid, cancelDir: options.env.TMPDIR }),
+            );
+            fs.renameSync(tmp, ${JSON.stringify(receipt)});
+          }
+          return child;
+        };
+        syncBuiltinESMExports();
+      }
+    `,
+    );
+    const result = spawnSync(
+      process.execPath,
+      [
+        "--test",
+        "--test-reporter=spec",
+        "--test-name-pattern=^direct cancellation waits for SIGTERM cleanup$",
+        fileURLToPath(import.meta.url),
+      ],
+      {
+        cwd: dir,
+        encoding: "utf8",
+        timeout: 10000,
+        maxBuffer: 256 * 1024,
+        env: {
+          ...process.env,
+          NODE_TEST_CONTEXT: undefined,
+          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
+        },
+      },
+    );
+    const output = result.stdout + result.stderr;
+    assert.equal(result.error, undefined, output);
+    assert.equal(result.status, 1, output);
+    assert.match(output, /wrapper pid=\d+ exit=23 signal=null/);
+    assert.match(output, /worker=\{"pid":\d+,"owner":0\}/);
+    assert.match(output, /cancelled=true/);
+    assert.match(output, /finished=true/);
+  },
+);
+
+test(
+  "cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr",
+  { skip: process.platform === "win32", timeout: 12000 },
+  (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-passing-stderr-"));
+    t.after(() => rmSync(dir, { recursive: true, force: true }));
+    const result = spawnSync(
+      process.execPath,
+      [
+        "--test",
+        "--test-reporter=spec",
+        "--test-name-pattern=^shell cancellation bounds persistent lookup failure and reports it$",
+        fileURLToPath(import.meta.url),
+      ],
+      {
+        cwd: dir,
+        encoding: "utf8",
+        timeout: 10000,
+        maxBuffer: 256 * 1024,
+        env: {
+          ...process.env,
+          NODE_TEST_CONTEXT: undefined,
+        },
+      },
+    );
+    const output = result.stdout + result.stderr;
+    assert.equal(result.error, undefined, output);
+    assert.equal(result.status, 0, output);
+    assert.match(output, /shell cancellation bounds persistent lookup failure and reports it/);
+    assert.doesNotMatch(output, /wrapper pid=/);
+    assert.doesNotMatch(output, /lookup-fixture-unavailable/);
+  },
+);
+
+test(
+  "cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-junit-diagnostics-"));
+    const report = join(dir, "junit.xml");
+    const receipt = join(dir, "inner-fixture.json");
+    const trackPreload = join(dir, "track-inner.cjs");
+    const faultPreload = lookupFailurePreload(dir, "persistent");
+    t.after(async () => {
+      if (existsSync(receipt)) {
+        const { wrapperPid, cancelDir } = JSON.parse(readFileSync(receipt, "utf8"));
+        if (wrapperPid) {
+          try {
+            process.kill(-wrapperPid, "SIGKILL");
+          } catch (error) {
+            if (error.code !== "ESRCH") throw error;
+          }
+          for (let attempt = 0; attempt < 50 && isRunning(wrapperPid); attempt++) {
+            await delay(20);
+          }
+        }
+        if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
+      }
+      rmSync(dir, { recursive: true, force: true });
+    });
+    writeFileSync(
+      trackPreload,
+      `
+      const fs = require("node:fs");
+      const cp = require("node:child_process");
+      const { syncBuiltinESMExports } = require("node:module");
+      const origSpawn = cp.spawn;
+      cp.spawn = function (command, args, options) {
+        const child = origSpawn(command, args, options);
+        if (args?.[0] === ${JSON.stringify(script)}) {
+          const tmp = ${JSON.stringify(`${receipt}.tmp`)};
+          fs.writeFileSync(
+            tmp,
+            JSON.stringify({ wrapperPid: child.pid, cancelDir: options.env.TMPDIR }),
+          );
+          fs.renameSync(tmp, ${JSON.stringify(receipt)});
+        }
+        return child;
+      };
+      syncBuiltinESMExports();
+    `,
+    );
+    const result = spawnSync(
+      process.execPath,
+      [
+        "--test",
+        "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$",
+        "--test-reporter=spec",
+        "--test-reporter-destination=stdout",
+        "--test-reporter=junit",
+        `--test-reporter-destination=${report}`,
+        fileURLToPath(import.meta.url),
+      ],
+      {
+        cwd: dir,
+        encoding: "utf8",
+        timeout: 10000,
+        maxBuffer: 256 * 1024,
+        env: {
+          ...process.env,
+          NODE_TEST_CONTEXT: undefined,
+          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(trackPreload)} --require=${JSON.stringify(faultPreload)}`,
+        },
+      },
+    );
+    const spec = result.stdout + result.stderr;
+    assert.equal(result.error, undefined, spec);
+    assert.equal(result.status, 1, spec);
+    assert.match(spec, /timed out waiting for worker cancellation/);
+    assert.match(spec, /wrapper\b[^\n]*\bpid=\d+[^\n]*\bexit=null[^\n]*\bsignal=null/i);
+    assert.match(spec, /lookup-fixture-unavailable/);
+    assert.equal(existsSync(report), true, spec);
+    const xml = readFileSync(report, "utf8");
+    const testcase =
+      xml.match(
+        /<testcase\b[^>]*name="shell cancellation waits for SIGHUP cleanup"[^>]*>([\s\S]*?)<\/testcase>/,
+      )?.[1] ?? "";
+    const failure = testcase.match(/<failure\b[^>]*>([\s\S]*?)<\/failure>/)?.[1] ?? "";
+    assert.match(failure, /timed out waiting for worker cancellation/);
+    assert.match(failure, /wrapper\b[^\n]*\bpid=\d+[^\n]*\bexit=null[^\n]*\bsignal=null/i);
+    assert.match(failure, /worker=.*"pid":\d+/);
+    assert.match(failure, /cancelled=false/);
+    assert.match(failure, /finished=false/);
+    assert.match(failure, /lookup-fixture-unavailable/);
+    assert.equal(failure.length < 32 * 1024, true);
+  },
+);
+
 for (const signal of ["SIGTERM", "SIGINT", "SIGHUP"]) {
   for (const shell of [false, true]) {
     test(
