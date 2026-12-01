diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 2227f4b51..22471a00f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -1,3 +1,4 @@
 {"schema":3,"ts":1795595075926,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":1}
 {"schema":3,"ts":1795605866321,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"a180d19846026468cdd2c86a871e5751cb734edf"},"recurrenceCount":1}
 {"schema":3,"ts":1796100514777,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"a180d19846026468cdd2c86a871e5751cb734edf"},"recurrenceCount":2,"lastConfirmed":1796100514777}
+{"schema":3,"ts":1796108285180,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":2,"lastConfirmed":1796108285180}
diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
index 0bf4cf40a..70c0ed25d 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
@@ -6,13 +6,13 @@ import { once } from "node:events";
 import {
   existsSync,
   mkdirSync,
-  mkdtempSync,
+  mkdtempSync as rawMkdtempSync,
   readdirSync,
   readFileSync,
   rmSync,
   writeFileSync,
 } from "node:fs";
-import { join, resolve } from "node:path";
+import { basename, join, resolve } from "node:path";
 import { after, describe, test as rawTest } from "node:test";
 import { fileURLToPath } from "node:url";
 import { isMainThread, parentPort, Worker } from "node:worker_threads";
@@ -27,6 +27,8 @@ const FIXTURE_CONCURRENCY = 1;
 const fallbackContext = {
   activeFixtures: [],
   nestedFixtureDirs: new Set(),
+  nestedRunDirs: new Set(),
+  tempDirs: new Set(),
   fixtureCleanups: [],
 };
 const testContext = new AsyncLocalStorage();
@@ -36,6 +38,7 @@ const hasTestNamePattern = [...process.execArgv, ...process.argv].some((arg) =>
 const workerTests = new Map();
 const queuedTests = [];
 const idleWorkers = [];
+const terminatingWorkers = new Set();
 const waitingForWorker = [];
 const waitingForFixtureSlot = [];
 let activeWorkers = 0;
@@ -45,63 +48,223 @@ let signalChain = Promise.resolve();
 const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
 const quote = (value) => `'${value.replaceAll("'", "'\\''")}'`;
 
-async function cleanupNestedFixtures(nestedFixtureDirs = fallbackContext.nestedFixtureDirs) {
+function mkdtempSync(prefix, ...rest) {
+  const created = rawMkdtempSync(prefix, ...rest);
+  const store = testContext.getStore();
+  if (store) {
+    store.tempDirs.add(created);
+    if (!isMainThread) parentPort.postMessage({ type: "track", tempDir: created });
+  }
+  return created;
+}
+
+function isSafeTempDir(candidate, expectedPrefix) {
+  return (
+    typeof candidate === "string" &&
+    candidate.length > 0 &&
+    basename(candidate).startsWith(expectedPrefix)
+  );
+}
+
+function isProcessGroupAlive(pgid) {
+  if (!pgid || pgid <= 0) return false;
+  try {
+    process.kill(-pgid, 0);
+    return true;
+  } catch (error) {
+    return error.code !== "ESRCH";
+  }
+}
+
+function psField(pid, field) {
+  if (!pid || !isRunning(pid)) return null;
+  const result = rawSpawnSync("ps", ["-p", String(pid), "-o", `${field}=`], {
+    encoding: "utf8",
+    timeout: 1000,
+    env: { ...process.env, LC_ALL: "C" },
+  });
+  if (result.error || result.status !== 0) return null;
+  return String(result.stdout ?? "").trim() || null;
+}
+
+function processStartTime(pid) {
+  return psField(pid, "lstart");
+}
+
+function processGroupId(pid) {
+  return Number(psField(pid, "pgid")) || null;
+}
+
+function processComm(pid) {
+  return psField(pid, "comm");
+}
+
+async function cleanupTrackedReceipt(record) {
+  if (!record || typeof record !== "object") return;
+  const {
+    wrapperPid = null,
+    wrapperStarted = null,
+    workerPid: recordedWorkerPid = null,
+    caffeinatePid: recordedCaffeinatePid = null,
+    cancelDir = null,
+    closed = false,
+  } = record;
+  const wrapperLive =
+    !closed &&
+    Boolean(wrapperPid) &&
+    isRunning(wrapperPid) &&
+    (wrapperStarted
+      ? processStartTime(wrapperPid) === wrapperStarted
+      : processGroupId(wrapperPid) === wrapperPid);
+  let workerPid = recordedWorkerPid;
+  if (!workerPid && isSafeTempDir(cancelDir, "awake-cancel-")) {
+    const ready = join(cancelDir, "ready");
+    if (existsSync(ready)) {
+      try {
+        workerPid = JSON.parse(readFileSync(ready, "utf8")).pid || null;
+      } catch {
+        workerPid = null;
+      }
+    }
+  }
+  const workerLive =
+    Boolean(workerPid) &&
+    isRunning(workerPid) &&
+    (wrapperPid ? processGroupId(workerPid) === wrapperPid : true);
+  const caffeinatePid =
+    process.platform === "darwin"
+      ? recordedCaffeinatePid ||
+        (wrapperLive
+          ? Number(
+              String(
+                rawSpawnSync("pgrep", ["-P", String(wrapperPid), "caffeinate"], {
+                  encoding: "utf8",
+                  timeout: 1000,
+                }).stdout ?? "",
+              ).trim(),
+            ) || null
+          : null)
+      : null;
+  const caffeinateLive =
+    Boolean(caffeinatePid) &&
+    isRunning(caffeinatePid) &&
+    Boolean(processComm(caffeinatePid)?.includes("caffeinate"));
+  const targets = [
+    wrapperLive ? -wrapperPid : null,
+    wrapperLive ? wrapperPid : null,
+    workerLive ? workerPid : null,
+    caffeinateLive ? caffeinatePid : null,
+  ];
+  for (const target of targets) {
+    if (!target) continue;
+    try {
+      process.kill(target, "SIGKILL");
+    } catch (error) {
+      if (error.code !== "ESRCH") throw error;
+    }
+  }
+  if (targets.some(Boolean)) {
+    for (
+      let attempt = 0;
+      attempt < 50 &&
+      ((wrapperLive && isRunning(wrapperPid)) ||
+        (workerLive && isRunning(workerPid)) ||
+        (caffeinateLive && isRunning(caffeinatePid)));
+      attempt++
+    ) {
+      await delay(20);
+    }
+  }
+  if (isSafeTempDir(cancelDir, "awake-cancel-")) {
+    rmSync(cancelDir, { recursive: true, force: true });
+  }
+}
+
+async function cleanupNestedFixtures(
+  nestedFixtureDirs = fallbackContext.nestedFixtureDirs,
+  nestedRunDirs = fallbackContext.nestedRunDirs,
+) {
+  let firstError = null;
   for (const dir of [...nestedFixtureDirs]) {
     nestedFixtureDirs.delete(dir);
     if (!existsSync(dir)) continue;
     for (const entry of readdirSync(dir)) {
       if (!/^nested-fixture-\d+\.json$/.test(entry)) continue;
-      const { wrapperPid, cancelDir } = JSON.parse(readFileSync(join(dir, entry), "utf8"));
-      const ready = cancelDir ? join(cancelDir, "ready") : null;
-      const workerPid =
-        ready && existsSync(ready) ? JSON.parse(readFileSync(ready, "utf8")).pid : null;
-      const caffeinatePid =
-        process.platform === "darwin" && wrapperPid
-          ? Number(
-              rawSpawnSync("pgrep", ["-P", String(wrapperPid), "caffeinate"], {
-                encoding: "utf8",
-              }).stdout.trim(),
-            ) || null
-          : null;
-      for (const target of [
-        wrapperPid ? -wrapperPid : null,
-        wrapperPid,
-        workerPid,
-        caffeinatePid,
-      ]) {
-        if (!target) continue;
-        try {
-          process.kill(target, "SIGKILL");
-        } catch (error) {
-          if (error.code !== "ESRCH") throw error;
-        }
+      const receiptPath = join(dir, entry);
+      let record;
+      try {
+        record = JSON.parse(readFileSync(receiptPath, "utf8"));
+      } catch {
+        continue;
       }
-      for (
-        let attempt = 0;
-        attempt < 50 &&
-        ((wrapperPid && isRunning(wrapperPid)) ||
-          (workerPid && isRunning(workerPid)) ||
-          (caffeinatePid && isRunning(caffeinatePid)));
-        attempt++
-      ) {
-        await delay(20);
+      try {
+        await cleanupTrackedReceipt(record);
+        rmSync(receiptPath, { force: true });
+      } catch (error) {
+        firstError ??= error;
       }
-      if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
     }
   }
+  for (const dir of [...nestedRunDirs]) {
+    nestedRunDirs.delete(dir);
+    if (!existsSync(dir)) continue;
+    const singleReceipt = join(dir, "inner-fixture.json");
+    if (existsSync(singleReceipt)) {
+      try {
+        const record = JSON.parse(readFileSync(singleReceipt, "utf8"));
+        await cleanupTrackedReceipt(record);
+        rmSync(singleReceipt, { force: true });
+      } catch (error) {
+        firstError ??= error;
+      }
+    }
+    for (const jsonlName of ["spawned-fixtures.jsonl", "spawned-wrappers.jsonl"]) {
+      const jsonlPath = join(dir, jsonlName);
+      if (!existsSync(jsonlPath)) continue;
+      try {
+        const rows = readFileSync(jsonlPath, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line));
+        for (const row of rows) {
+          await cleanupTrackedReceipt(row);
+        }
+        rmSync(jsonlPath, { force: true });
+      } catch (error) {
+        firstError ??= error;
+      }
+    }
+  }
+  if (firstError) throw firstError;
 }
 
 function runScopedTest(t, fn, rest = [], onAfterCleanup = () => {}) {
-  const store = { activeFixtures: [], nestedFixtureDirs: new Set(), fixtureCleanups: [] };
+  const store = {
+    activeFixtures: [],
+    nestedFixtureDirs: new Set(),
+    nestedRunDirs: new Set(),
+    tempDirs: new Set(),
+    fixtureCleanups: [],
+  };
   t.after(async () => {
+    let firstError = null;
     try {
       for (const cleanup of store.fixtureCleanups) {
-        await cleanup();
+        try {
+          await cleanup();
+        } catch (error) {
+          firstError ??= error;
+        }
+      }
+      try {
+        await cleanupNestedFixtures(store.nestedFixtureDirs, store.nestedRunDirs);
+      } catch (error) {
+        firstError ??= error;
       }
-      await cleanupNestedFixtures(store.nestedFixtureDirs);
     } finally {
       onAfterCleanup();
     }
+    if (firstError) throw firstError;
   });
   return testContext.run(store, () => fn(t, ...rest));
 }
@@ -140,6 +303,10 @@ function releaseFixtureSlot() {
 
 async function withFixtureSlot(t, fn, rest = []) {
   await acquireFixtureSlot(t.signal);
+  if (t.signal?.aborted) {
+    releaseFixtureSlot();
+    throw t.signal.reason ?? new Error("test aborted");
+  }
   let released = false;
   return runScopedTest(t, fn, rest, () => {
     if (released) return;
@@ -216,29 +383,71 @@ async function runInWorker(name, t) {
     releaseWorker(worker, true);
     throw t.signal.reason ?? new Error("test aborted");
   }
+  const trackedNestedDirs = new Set();
+  const trackedTempDirs = new Set();
+  let workerCleanedUp = false;
+  let released = false;
+  let terminatingPromise = null;
+  const releaseOnce = (reusable) => {
+    if (released) return;
+    released = true;
+    releaseWorker(worker, reusable);
+  };
+  const terminateWorker = () => {
+    if (!terminatingPromise) {
+      const promise = (async () => {
+        try {
+          await worker.terminate();
+        } finally {
+          terminatingWorkers.delete(promise);
+          releaseOnce(false);
+        }
+      })();
+      terminatingWorkers.add(promise);
+      terminatingPromise = promise;
+    }
+    return terminatingPromise;
+  };
+  t.after(async () => {
+    if (!workerCleanedUp) {
+      await terminateWorker();
+      await cleanupNestedFixtures(trackedNestedDirs, new Set());
+      for (const tempDir of trackedTempDirs) {
+        if (isSafeTempDir(tempDir, "awake-")) {
+          rmSync(tempDir, { recursive: true, force: true });
+        }
+      }
+    }
+  });
   return new Promise((resolve, reject) => {
     let settled = false;
-    const cleanup = (reusable) => {
+    const detachListeners = () => {
       worker.off("message", onMessage);
       worker.off("error", onError);
       worker.off("exit", onExit);
       t.signal?.removeEventListener("abort", onAbort);
-      releaseWorker(worker, reusable);
     };
-    const finishReject = (error, reusable) => {
+    const onAbort = () => {
       if (settled) return;
       settled = true;
-      cleanup(reusable);
-      reject(error);
-    };
-    const onAbort = () => {
-      void worker.terminate();
-      finishReject(t.signal.reason ?? new Error("test aborted"), false);
+      detachListeners();
+      const reason = t.signal.reason ?? new Error("test aborted");
+      terminateWorker().then(
+        () => reject(reason),
+        () => reject(reason),
+      );
     };
     const onMessage = (reply) => {
+      if (reply?.type === "track") {
+        if (reply.nestedFixtureDir) trackedNestedDirs.add(reply.nestedFixtureDir);
+        if (reply.tempDir) trackedTempDirs.add(reply.tempDir);
+        return;
+      }
       if (settled) return;
       settled = true;
-      cleanup(true);
+      workerCleanedUp = true;
+      detachListeners();
+      releaseOnce(true);
       for (const line of reply.diagnostics) t.diagnostic(line);
       if (reply.ok) {
         resolve();
@@ -249,9 +458,22 @@ async function runInWorker(name, t) {
       error.stack = reply.error.stack;
       reject(error);
     };
-    const onError = (error) => finishReject(error, false);
-    const onExit = (code) =>
-      finishReject(new Error(`test worker exited unexpectedly with code ${code}`), false);
+    const onError = (error) => {
+      if (settled) return;
+      settled = true;
+      detachListeners();
+      terminateWorker().then(
+        () => reject(error),
+        () => reject(error),
+      );
+    };
+    const onExit = (code) => {
+      if (settled) return;
+      settled = true;
+      detachListeners();
+      releaseOnce(false);
+      reject(new Error(`test worker exited unexpectedly with code ${code}`));
+    };
     worker.on("message", onMessage);
     worker.on("error", onError);
     worker.on("exit", onExit);
@@ -291,6 +513,7 @@ if (!isMainThread) {
     parentPort.postMessage(
       failure
         ? {
+            type: "result",
             ok: false,
             diagnostics,
             error: {
@@ -299,7 +522,7 @@ if (!isMainThread) {
               stack: failure.stack,
             },
           }
-        : { ok: true, diagnostics },
+        : { type: "result", ok: true, diagnostics },
     );
   });
 }
@@ -317,43 +540,76 @@ function test(name, options, fn) {
   if (!suiteScheduled) {
     suiteScheduled = true;
     queueMicrotask(() => {
+      const liveProcessTests = [];
+      const workerPoolTests = [];
+      const directTests = [];
+      for (const entry of queuedTests) {
+        const [, , entryFn] = entry;
+        const source = String(entryFn);
+        const usesInProcessAwake = /\brunAwake\b/.test(source);
+        const blocksEventLoop =
+          !usesInProcessAwake && /\bspawnSync\s*\(\s*process\.execPath\b/.test(source);
+        const usesLiveProcesses =
+          !blocksEventLoop &&
+          (usesInProcessAwake ||
+            /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|spawn)\b/.test(
+              source,
+            ));
+        if (blocksEventLoop) {
+          workerPoolTests.push(entry);
+        } else if (usesLiveProcesses) {
+          liveProcessTests.push([entry, usesInProcessAwake]);
+        } else {
+          directTests.push(entry);
+        }
+      }
       describe("bkit-test-awake", { concurrency: TEST_CONCURRENCY }, () => {
         after(async () => {
-          await Promise.all(idleWorkers.splice(0).map((worker) => worker.terminate()));
+          await Promise.all([
+            ...[...terminatingWorkers],
+            ...idleWorkers.splice(0).map((worker) => worker.terminate()),
+          ]);
         });
-        for (const [entryName, entryOptions, entryFn] of queuedTests) {
-          const source = String(entryFn);
-          const usesInProcessAwake = /\brunAwake\b/.test(source);
-          const blocksEventLoop =
-            !usesInProcessAwake && /\bspawnSync\s*\(\s*process\.execPath\b/.test(source);
-          const usesLiveProcesses =
-            !blocksEventLoop &&
-            (usesInProcessAwake ||
-              /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|spawn)\b/.test(
-                source,
-              ));
-          rawTest(entryName, entryOptions, (t, ...rest) => {
-            if (blocksEventLoop) return runInWorker(entryName, t);
-            if (usesInProcessAwake) {
-              return withFixtureSlot(
-                t,
-                (scopedT, ...scopedRest) =>
-                  withSignalIsolation(() => entryFn(scopedT, ...scopedRest)),
-                rest,
+        if (liveProcessTests.length > 0) {
+          describe("live-process", { concurrency: FIXTURE_CONCURRENCY }, () => {
+            for (const [
+              [entryName, entryOptions, entryFn],
+              usesInProcessAwake,
+            ] of liveProcessTests) {
+              rawTest(entryName, entryOptions, (t, ...rest) =>
+                usesInProcessAwake
+                  ? withFixtureSlot(
+                      t,
+                      (scopedT, ...scopedRest) =>
+                        withSignalIsolation(() => entryFn(scopedT, ...scopedRest)),
+                      rest,
+                    )
+                  : withFixtureSlot(t, entryFn, rest),
               );
             }
-            if (usesLiveProcesses) {
-              return withFixtureSlot(t, entryFn, rest);
+          });
+        }
+        if (workerPoolTests.length > 0) {
+          describe("worker-pool", { concurrency: WORKER_POOL_SIZE }, () => {
+            for (const [entryName, entryOptions] of workerPoolTests) {
+              rawTest(entryName, entryOptions, (t) => runInWorker(entryName, t));
             }
-            return runScopedTest(t, entryFn, rest);
           });
         }
+        for (const [entryName, entryOptions, entryFn] of directTests) {
+          rawTest(entryName, entryOptions, (t, ...rest) => runScopedTest(t, entryFn, rest));
+        }
       });
     });
   }
 }
 
 function spawnSync(command, args, options) {
+  if (isSafeTempDir(options?.cwd, "awake-")) {
+    const store = testContext.getStore() ?? fallbackContext;
+    store.nestedRunDirs.add(options.cwd);
+    if (!isMainThread) parentPort.postMessage({ type: "track", nestedFixtureDir: options.cwd });
+  }
   if (
     command === process.execPath &&
     Array.isArray(args) &&
@@ -459,7 +715,12 @@ function cancellationFixture(t, command, prepare = () => {}) {
       const index = activeFixtures.lastIndexOf(fixture);
       if (index !== -1) activeFixtures.splice(index, 1);
       const state = deadlineState ?? snapshot();
-      killGroup("SIGKILL");
+      if (
+        (child.exitCode === null && child.signalCode === null) ||
+        isProcessGroupAlive(child.pid)
+      ) {
+        killGroup("SIGKILL");
+      }
       await closed;
       clearTimeout(deadline);
       if (!t.passed) {
@@ -480,7 +741,9 @@ function assertionPid(owner) {
 }
 
 function lookupFailurePreload(dir, mode) {
-  (testContext.getStore() ?? fallbackContext).nestedFixtureDirs.add(dir);
+  const store = testContext.getStore() ?? fallbackContext;
+  store.nestedFixtureDirs.add(dir);
+  if (!isMainThread) parentPort.postMessage({ type: "track", nestedFixtureDir: dir });
   const preload = join(dir, "lookup-failure.cjs");
   writeFileSync(
     preload,
@@ -541,15 +804,47 @@ function lookupFailurePreload(dir, mode) {
       syncBuiltinESMExports();
     } else {
       const origSpawn = cp.spawn;
+      const origSpawnSync = cp.spawnSync;
       cp.spawn = function (command, args, options) {
         const child = origSpawn.call(this, command, args, options);
         if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
-          const tmp = path.join(root, \`nested-fixture-\${child.pid}.tmp\`);
-          fs.writeFileSync(
-            tmp,
-            JSON.stringify({ wrapperPid: child.pid, cancelDir: options?.env?.TMPDIR ?? null }),
-          );
-          fs.renameSync(tmp, path.join(root, \`nested-fixture-\${child.pid}.json\`));
+          const cancelDir = options?.env?.TMPDIR ?? null;
+          const wrapperStarted =
+            String(
+              origSpawnSync("ps", ["-p", String(child.pid), "-o", "lstart="], {
+                encoding: "utf8",
+                timeout: 1000,
+                env: { ...process.env, LC_ALL: "C" },
+              }).stdout ?? "",
+            ).trim() || null;
+          const receiptPath = path.join(root, \`nested-fixture-\${child.pid}.json\`);
+          const writeReceipt = (closed) => {
+            if (!fs.existsSync(root)) return;
+            const tmp = path.join(root, \`nested-fixture-\${child.pid}.tmp\`);
+            fs.writeFileSync(
+              tmp,
+              JSON.stringify({
+                wrapperPid: child.pid,
+                wrapperStarted,
+                cancelDir,
+                closed,
+              }),
+            );
+            fs.renameSync(tmp, receiptPath);
+          };
+          writeReceipt(false);
+          child.once("close", () => {
+            try {
+              writeReceipt(true);
+            } catch {}
+          });
+          process.once("exit", () => {
+            try {
+              if (!cancelDir || !fs.existsSync(cancelDir)) {
+                fs.rmSync(receiptPath, { force: true });
+              }
+            } catch {}
+          });
         }
         return child;
       };
@@ -1611,3 +1906,509 @@ test(
     assert.throws(() => process.kill(pid, 0), { code: "ESRCH" });
   },
 );
+
+test(
+  "worker-thread test timeout cleans up nested detached processes and temp directories",
+  { skip: process.platform === "win32", timeout: 15000 },
+  async (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-worker-timeout-"));
+    const receipt = join(dir, "inner-fixture.json");
+    const diagnosticsReceipt = join(dir, "diagnostics-dir.txt");
+    const preload = join(dir, "worker-timeout.cjs");
+    t.after(async () => {
+      if (existsSync(receipt)) {
+        const { wrapperPid, workerPid, caffeinatePid, cancelDir } = JSON.parse(
+          readFileSync(receipt, "utf8"),
+        );
+        for (const target of [
+          wrapperPid ? -wrapperPid : null,
+          wrapperPid,
+          workerPid,
+          caffeinatePid,
+        ]) {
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
+      if (existsSync(diagnosticsReceipt)) {
+        const diagnosticsDir = readFileSync(diagnosticsReceipt, "utf8").trim();
+        if (diagnosticsDir) rmSync(diagnosticsDir, { recursive: true, force: true });
+      }
+      rmSync(dir, { recursive: true, force: true });
+    });
+    writeFileSync(
+      preload,
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      const cp = require("node:child_process");
+      const nt = require("node:test");
+      const { isMainThread } = require("node:worker_threads");
+      const { syncBuiltinESMExports } = require("node:module");
+      const innerPattern = "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$";
+      const hasInnerPattern =
+        process.argv.includes(innerPattern) || process.execArgv.includes(innerPattern);
+      const hasAnyPattern = [...process.execArgv, ...process.argv].some((arg) =>
+        arg.startsWith("--test-name-pattern"),
+      );
+      const origMkdtempSync = fs.mkdtempSync;
+      fs.mkdtempSync = function (prefix, ...rest) {
+        const created = origMkdtempSync.call(this, prefix, ...rest);
+        if (String(prefix).includes("awake-diagnostics-")) {
+          fs.writeFileSync(${JSON.stringify(diagnosticsReceipt)}, created);
+        }
+        return created;
+      };
+      const origSpawnSync = cp.spawnSync;
+      cp.spawnSync = function (command, args, options) {
+        if (Array.isArray(args) && args.includes(innerPattern)) {
+          return origSpawnSync.call(this, command, args, { ...options, timeout: 2800 });
+        }
+        return origSpawnSync.call(this, command, args, options);
+      };
+      if (isMainThread && !hasAnyPattern && process.env.NODE_TEST_CONTEXT) {
+        const origTest = nt.test;
+        nt.test = function (name, options, fn) {
+          if (typeof options === "function") return nt.test(name, undefined, options);
+          if (name !== "cancellation fixture reports captured wrapper diagnostics on failure") {
+            return Promise.resolve();
+          }
+          return origTest.call(this, name, { ...options, timeout: 1600 }, fn);
+        };
+      }
+      if (hasInnerPattern) {
+        let slow = false;
+        const origSetTimeout = globalThis.setTimeout;
+        globalThis.setTimeout = function (fn, ms, ...args) {
+          return origSetTimeout.call(this, fn, slow && ms === 20 ? 45 : ms, ...args);
+        };
+        const origSpawn = cp.spawn;
+        cp.spawn = function (command, args, options) {
+          const child = origSpawn.call(this, command, args, options);
+          if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
+            const cancelDir = options?.env?.TMPDIR ?? null;
+            const origKill = child.kill;
+            child.kill = function (signal) {
+              if (signal === "SIGHUP" && cancelDir) {
+                const workerPid = JSON.parse(
+                  fs.readFileSync(path.join(cancelDir, "ready"), "utf8"),
+                ).pid;
+                const caffeinate =
+                  process.platform === "darwin"
+                    ? Number(
+                        origSpawnSync("pgrep", ["-P", String(child.pid), "caffeinate"], {
+                          encoding: "utf8",
+                        }).stdout.trim(),
+                      ) || null
+                    : null;
+                const tmp = ${JSON.stringify(`${receipt}.tmp`)};
+                fs.writeFileSync(
+                  tmp,
+                  JSON.stringify({
+                    wrapperPid: child.pid,
+                    workerPid,
+                    caffeinatePid: caffeinate,
+                    cancelDir,
+                  }),
+                );
+                fs.renameSync(tmp, ${JSON.stringify(receipt)});
+                slow = true;
+              }
+              return origKill.call(this, signal);
+            };
+          }
+          return child;
+        };
+      }
+      syncBuiltinESMExports();
+    `,
+    );
+    const result = spawnSync(process.execPath, ["--test", fileURLToPath(import.meta.url)], {
+      cwd: dir,
+      encoding: "utf8",
+      timeout: 12000,
+      maxBuffer: 256 * 1024,
+      env: {
+        ...process.env,
+        NODE_TEST_CONTEXT: undefined,
+        NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
+      },
+    });
+    const output = result.stdout + result.stderr;
+    assert.equal(result.error, undefined, output);
+    assert.notEqual(result.status, 0, output);
+    assert.equal(
+      existsSync(diagnosticsReceipt),
+      true,
+      `diagnostics directory must be created\n${output}`,
+    );
+    assert.equal(existsSync(receipt), true, `nested fixture must start before timeout\n${output}`);
+    const diagnosticsDir = readFileSync(diagnosticsReceipt, "utf8").trim();
+    const { wrapperPid, workerPid, caffeinatePid, cancelDir } = JSON.parse(
+      readFileSync(receipt, "utf8"),
+    );
+    assert.equal(
+      isRunning(wrapperPid),
+      false,
+      "detached wrapper must be cleaned up on worker timeout",
+    );
+    assert.equal(isRunning(workerPid), false, "worker must be cleaned up on worker timeout");
+    if (caffeinatePid) {
+      assert.equal(
+        isRunning(caffeinatePid),
+        false,
+        "sleep assertion must be cleaned up on worker timeout",
+      );
+    }
+    assert.equal(
+      existsSync(cancelDir),
+      false,
+      "inner awake-cancel directory must be removed on worker timeout",
+    );
+    assert.equal(
+      existsSync(diagnosticsDir),
+      false,
+      "outer awake-diagnostics directory must be removed on worker timeout",
+    );
+  },
+);
+
+test(
+  "queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow",
+  { skip: process.platform === "win32", timeout: 15000 },
+  async (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-queued-timeout-"));
+    const receiptsFile = join(dir, "spawned-fixtures.jsonl");
+    const preload = join(dir, "slow-siblings.cjs");
+    t.after(async () => {
+      if (existsSync(receiptsFile)) {
+        const rows = readFileSync(receiptsFile, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line));
+        for (const { wrapperPid, cancelDir } of rows) {
+          const ready = cancelDir ? join(cancelDir, "ready") : null;
+          const workerPid =
+            ready && existsSync(ready) ? JSON.parse(readFileSync(ready, "utf8")).pid : null;
+          const caffeinatePid =
+            process.platform === "darwin" && wrapperPid
+              ? Number(
+                  rawSpawnSync("pgrep", ["-P", String(wrapperPid), "caffeinate"], {
+                    encoding: "utf8",
+                  }).stdout.trim(),
+                ) || null
+              : null;
+          for (const target of [
+            wrapperPid ? -wrapperPid : null,
+            wrapperPid,
+            workerPid,
+            caffeinatePid,
+          ]) {
+            if (!target) continue;
+            try {
+              process.kill(target, "SIGKILL");
+            } catch (error) {
+              if (error.code !== "ESRCH") throw error;
+            }
+          }
+          for (
+            let attempt = 0;
+            attempt < 50 &&
+            ((wrapperPid && isRunning(wrapperPid)) ||
+              (workerPid && isRunning(workerPid)) ||
+              (caffeinatePid && isRunning(caffeinatePid)));
+            attempt++
+          ) {
+            await delay(20);
+          }
+          if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
+        }
+      }
+      rmSync(dir, { recursive: true, force: true });
+    });
+    writeFileSync(
+      preload,
+      `
+      const fs = require("node:fs");
+      const cp = require("node:child_process");
+      const nt = require("node:test");
+      const { isMainThread } = require("node:worker_threads");
+      const { syncBuiltinESMExports } = require("node:module");
+      if (process.argv[1]?.endsWith("worker.cjs")) {
+        const origExit = process.exit;
+        process.exit = function (code) {
+          Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1150);
+          return origExit.call(this, code);
+        };
+      } else {
+        const hasAnyPattern = [...process.execArgv, ...process.argv].some((arg) =>
+          arg.startsWith("--test-name-pattern"),
+        );
+        const origSpawn = cp.spawn;
+        cp.spawn = function (command, args, options) {
+          const child = origSpawn.call(this, command, args, options);
+          if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
+            fs.appendFileSync(
+              ${JSON.stringify(receiptsFile)},
+              JSON.stringify({
+                wrapperPid: child.pid,
+                cancelDir: options?.env?.TMPDIR ?? null,
+              }) + "\\n",
+            );
+          }
+          return child;
+        };
+        if (isMainThread && !hasAnyPattern && process.env.NODE_TEST_CONTEXT) {
+          const selected = new Set([
+            "direct cancellation waits for SIGTERM cleanup",
+            "direct cancellation waits for SIGINT cleanup",
+            "direct cancellation waits for SIGHUP cleanup",
+          ]);
+          const origTest = nt.test;
+          nt.test = function (name, options, fn) {
+            if (typeof options === "function") return nt.test(name, undefined, options);
+            if (!selected.has(name)) return Promise.resolve();
+            return origTest.call(this, name, { ...options, timeout: 2500 }, fn);
+          };
+        }
+        syncBuiltinESMExports();
+      }
+    `,
+    );
+    const result = spawnSync(
+      process.execPath,
+      ["--test", "--test-reporter=spec", fileURLToPath(import.meta.url)],
+      {
+        cwd: dir,
+        encoding: "utf8",
+        timeout: 12000,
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
+    assert.equal(result.status, 0, output);
+    const receipts = existsSync(receiptsFile)
+      ? readFileSync(receiptsFile, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line))
+      : [];
+    assert.equal(receipts.length, 3, output);
+    assert.match(output, /direct cancellation waits for SIGTERM cleanup/);
+    assert.match(output, /direct cancellation waits for SIGINT cleanup/);
+    assert.match(output, /direct cancellation waits for SIGHUP cleanup/);
+  },
+);
+
+test(
+  "nested cancellation teardown does not signal exited wrapper pids after clean inner completion",
+  { skip: process.platform === "win32", timeout: 15000 },
+  async (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-clean-teardown-"));
+    const spawnedFile = join(dir, "spawned-wrappers.jsonl");
+    const closedFile = join(dir, "closed-wrappers.jsonl");
+    const postInnerFile = join(dir, "post-inner.json");
+    const killsFile = join(dir, "exited-kills.jsonl");
+    const preload = join(dir, "observe-teardown.cjs");
+    t.after(async () => {
+      if (existsSync(spawnedFile)) {
+        const rows = readFileSync(spawnedFile, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line));
+        for (const { wrapperPid, cancelDir } of rows) {
+          for (const target of [wrapperPid ? -wrapperPid : null, wrapperPid]) {
+            if (!target) continue;
+            try {
+              process.kill(target, "SIGKILL");
+            } catch (error) {
+              if (error.code !== "ESRCH") throw error;
+            }
+          }
+          for (let attempt = 0; attempt < 50 && wrapperPid && isRunning(wrapperPid); attempt++) {
+            await delay(20);
+          }
+          if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
+        }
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
+      const outerPattern =
+        "--test-name-pattern=^cancellation fixture reports captured wrapper diagnostics on failure$";
+      const innerPattern = "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$";
+      const isOuter =
+        (process.argv.includes(outerPattern) || process.execArgv.includes(outerPattern)) &&
+        Boolean(process.env.NODE_TEST_CONTEXT);
+      let diagnosticsDir = null;
+      const snapshotReceipts = () => {
+        const unclosedReceipts = [];
+        if (diagnosticsDir && fs.existsSync(diagnosticsDir)) {
+          for (const entry of fs.readdirSync(diagnosticsDir)) {
+            if (!/^nested-fixture-\\d+\\.json$/.test(entry)) continue;
+            const parsed = JSON.parse(fs.readFileSync(path.join(diagnosticsDir, entry), "utf8"));
+            if (!parsed.closed) unclosedReceipts.push(entry);
+          }
+        }
+        fs.writeFileSync(${JSON.stringify(postInnerFile)}, JSON.stringify({ unclosedReceipts }));
+      };
+      const origSpawn = cp.spawn;
+      cp.spawn = function (command, args, options) {
+        const child = origSpawn.call(this, command, args, options);
+        if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
+          fs.appendFileSync(
+            ${JSON.stringify(spawnedFile)},
+            JSON.stringify({
+              wrapperPid: child.pid,
+              cancelDir: options?.env?.TMPDIR ?? null,
+            }) + "\\n",
+          );
+          child.once("close", (code, signal) => {
+            fs.appendFileSync(
+              ${JSON.stringify(closedFile)},
+              JSON.stringify({ wrapperPid: child.pid, code, signal }) + "\\n",
+            );
+          });
+        } else if (isOuter && Array.isArray(args) && args.includes(innerPattern)) {
+          child.once("close", snapshotReceipts);
+        }
+        return child;
+      };
+      if (isOuter) {
+        const origMkdtempSync = fs.mkdtempSync;
+        fs.mkdtempSync = function (prefix, ...rest) {
+          const created = origMkdtempSync.call(this, prefix, ...rest);
+          if (String(prefix).includes("awake-diagnostics-")) diagnosticsDir = created;
+          return created;
+        };
+        const origSpawnSync = cp.spawnSync;
+        cp.spawnSync = function (command, args, options) {
+          const res = origSpawnSync.call(this, command, args, options);
+          if (Array.isArray(args) && args.includes(innerPattern)) snapshotReceipts();
+          return res;
+        };
+        const origKill = process.kill;
+        process.kill = function (target, signal) {
+          const numeric = Number(target);
+          const absPid = Math.abs(numeric);
+          if (
+            signal &&
+            signal !== 0 &&
+            Number.isInteger(absPid) &&
+            absPid > 0 &&
+            fs.existsSync(${JSON.stringify(spawnedFile)})
+          ) {
+            const tracked = new Set(
+              fs
+                .readFileSync(${JSON.stringify(spawnedFile)}, "utf8")
+                .split("\\n")
+                .filter(Boolean)
+                .map((line) => JSON.parse(line).wrapperPid),
+            );
+            if (tracked.has(absPid)) {
+              let alive = true;
+              try {
+                origKill.call(process, absPid, 0);
+              } catch (error) {
+                if (error.code === "ESRCH") alive = false;
+              }
+              if (!alive) {
+                fs.appendFileSync(
+                  ${JSON.stringify(killsFile)},
+                  JSON.stringify({ target: numeric, signal: String(signal) }) + "\\n",
+                );
+              }
+            }
+          }
+          return origKill.call(process, target, signal);
+        };
+      }
+      syncBuiltinESMExports();
+    `,
+    );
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
+        timeout: 12000,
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
+    assert.equal(result.status, 0, output);
+    const spawnedWrappers = existsSync(spawnedFile)
+      ? readFileSync(spawnedFile, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line))
+      : [];
+    const closedWrappers = existsSync(closedFile)
+      ? readFileSync(closedFile, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line))
+      : [];
+    assert.equal(spawnedWrappers.length, 1, output);
+    assert.equal(closedWrappers.length, 1, output);
+    const exitedKills = existsSync(killsFile)
+      ? readFileSync(killsFile, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line))
+      : [];
+    assert.deepEqual(exitedKills, [], "teardown must not signal already-exited wrapper pids");
+    const postInner = existsSync(postInnerFile)
+      ? JSON.parse(readFileSync(postInnerFile, "utf8"))
+      : { unclosedReceipts: ["missing-post-inner-snapshot"] };
+    assert.deepEqual(
+      postInner.unclosedReceipts,
+      [],
+      "nested-fixture receipt must be cleared or marked closed on clean child close",
+    );
+  },
+);
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index d17407c08..8a4ba1e9d 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -626,3 +626,4 @@
 {"schema":3,"ts":1795156559998,"firstTs":1795156559998,"updates":1,"kind":"deferral","key":"1042-ship-s-pr-review-low-bkit-core-engine-commands-workflow-workflows-test-ts-close-flush","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1042","1042-ship-s-pr","https://github.com/cbartens/bkit/issues/1042"],"type":"issue","category":"testing","severity":"LOW","reason":"low-severity","summary":"The outside review drove only the ship FAILED flush; the `close --flush` route (`ship-close/{FID}`) and a merge on a Linux file system were checked from reading only.","description":"The review's fixtures ran `bkit workflows handover --workflow=ship --flush` against a remote that refuses `dev`. The `ship-close/{FID}` route calls the same `closePr`, and was not run through a fixture. The refusal of two names that differ only in Unicode normal form was run on macOS, where `git merge` also stops; on a Linux file system only the engine check stands between the tip and `dev`, and that run was not made. The outside reviewer's mutation runs were valid for the path allow-list only.","source":".bkit/core/engine/commands/workflow/workflows.test.ts","status":"OPEN"}
 {"schema":3,"ts":1795156559999,"firstTs":1795156559999,"updates":1,"kind":"deferral","key":"1042-ship-s-pr-review-low-docs-security-md-93","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1042","1042-ship-s-pr","https://github.com/cbartens/bkit/issues/1042"],"type":"issue","category":"docs","severity":"LOW","reason":"low-severity","summary":"`docs/security.md` says a landing's content is checked only by the local landing gate, while `bkit-trivy.yml` also scans on a schedule and on the release PR.","description":"The sentence under \"No workflow on a `[skip ci]` push to `dev`\" holds for the push to `dev` itself. It reads as if nothing else ever scans the content. The smallest fix writes \"on `dev`, only the local landing gate\" and names the scheduled scan.","source":"docs/security.md:93","status":"OPEN"}
 {"schema":3,"ts":1796093044574,"firstTs":1796093044574,"updates":1,"kind":"deferral","key":"1103-shell-cancellation-test-challenge-low-bkit-templates-scripts-ci-bkit-test-awake-mjs-135","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1103-shell-cancellation-test"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`cancelShell` cleanup polling loop calls `processTable()` without `onFailure`, discarding lookup status, signal, error code, and `stderr` when `ps` fails after initial enumeration succeeds","description":"LOW build challenge finding at .bkit/templates/scripts/ci/bkit-test-awake.mjs:135: `cancelShell` cleanup polling loop calls `processTable()` without `onFailure`, discarding lookup status, signal, error code, and `stderr` when `ps` fails after initial enumeration succeeds. Done when: In both byte-identical wrapper files (`.bkit/templates/scripts/ci/bkit-test-awake.mjs` and `scripts/ci/bkit-test-awake.mjs`), the polling `processTable` call in `cancelShell` passes an `onFailure` callback and includes the bounded `status`/`signal`/`error`/`stderr` failure detail once when `!inspectionReported`, preserving the existing single-emission bound per cancellation (`docs/observability.md` § Signals, `docs/testing.md` § Local test sleep prevention).","source":".bkit/templates/scripts/ci/bkit-test-awake.mjs:135","status":"OPEN"}
+{"schema":3,"ts":1796103968746,"firstTs":1796103968746,"updates":1,"kind":"deferral","key":"1103-shell-cancellation-test-challenge-low-bkit-templates-scripts-ci-bkit-test-awake-test-mjs-60","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1103-shell-cancellation-test"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`cleanupNestedFixtures` crashes on null `pgrep` `stdout` or unreadable `ready` files before killing leaked processes and deletes unvalidated `cancelDir` paths, while `runScopedTest` skips remaining cleanups and releases the fixture slot early when one cleanup throws","description":"LOW build challenge finding at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:60: `cleanupNestedFixtures` crashes on null `pgrep` `stdout` or unreadable `ready` files before killing leaked processes and deletes unvalidated `cancelDir` paths, while `runScopedTest` skips remaining cleanups and releases the fixture slot early when one cleanup throws. Done when: In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), `cleanupNestedFixtures` null-guards `pgrep`'s `stdout` (also guarding `slow-nested-run.cjs`), tolerates missing or unreadable `ready` files so `wrapperPid` and remaining receipts are still cleaned up, restricts recursive removal to `awake-cancel-*` directories under `tmp/`, and `runScopedTest` isolates errors across all `store.fixtureCleanups` and `cleanupNestedFixtures` entries before running `onAfterCleanup` (`docs/testing.md` § Runner configuration).","source":".bkit/templates/scripts/ci/bkit-test-awake.test.mjs:60","status":"OPEN"}
diff --git a/scripts/ci/bkit-test-awake.test.mjs b/scripts/ci/bkit-test-awake.test.mjs
index 0bf4cf40a..70c0ed25d 100644
--- a/scripts/ci/bkit-test-awake.test.mjs
+++ b/scripts/ci/bkit-test-awake.test.mjs
@@ -6,13 +6,13 @@ import { once } from "node:events";
 import {
   existsSync,
   mkdirSync,
-  mkdtempSync,
+  mkdtempSync as rawMkdtempSync,
   readdirSync,
   readFileSync,
   rmSync,
   writeFileSync,
 } from "node:fs";
-import { join, resolve } from "node:path";
+import { basename, join, resolve } from "node:path";
 import { after, describe, test as rawTest } from "node:test";
 import { fileURLToPath } from "node:url";
 import { isMainThread, parentPort, Worker } from "node:worker_threads";
@@ -27,6 +27,8 @@ const FIXTURE_CONCURRENCY = 1;
 const fallbackContext = {
   activeFixtures: [],
   nestedFixtureDirs: new Set(),
+  nestedRunDirs: new Set(),
+  tempDirs: new Set(),
   fixtureCleanups: [],
 };
 const testContext = new AsyncLocalStorage();
@@ -36,6 +38,7 @@ const hasTestNamePattern = [...process.execArgv, ...process.argv].some((arg) =>
 const workerTests = new Map();
 const queuedTests = [];
 const idleWorkers = [];
+const terminatingWorkers = new Set();
 const waitingForWorker = [];
 const waitingForFixtureSlot = [];
 let activeWorkers = 0;
@@ -45,63 +48,223 @@ let signalChain = Promise.resolve();
 const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
 const quote = (value) => `'${value.replaceAll("'", "'\\''")}'`;
 
-async function cleanupNestedFixtures(nestedFixtureDirs = fallbackContext.nestedFixtureDirs) {
+function mkdtempSync(prefix, ...rest) {
+  const created = rawMkdtempSync(prefix, ...rest);
+  const store = testContext.getStore();
+  if (store) {
+    store.tempDirs.add(created);
+    if (!isMainThread) parentPort.postMessage({ type: "track", tempDir: created });
+  }
+  return created;
+}
+
+function isSafeTempDir(candidate, expectedPrefix) {
+  return (
+    typeof candidate === "string" &&
+    candidate.length > 0 &&
+    basename(candidate).startsWith(expectedPrefix)
+  );
+}
+
+function isProcessGroupAlive(pgid) {
+  if (!pgid || pgid <= 0) return false;
+  try {
+    process.kill(-pgid, 0);
+    return true;
+  } catch (error) {
+    return error.code !== "ESRCH";
+  }
+}
+
+function psField(pid, field) {
+  if (!pid || !isRunning(pid)) return null;
+  const result = rawSpawnSync("ps", ["-p", String(pid), "-o", `${field}=`], {
+    encoding: "utf8",
+    timeout: 1000,
+    env: { ...process.env, LC_ALL: "C" },
+  });
+  if (result.error || result.status !== 0) return null;
+  return String(result.stdout ?? "").trim() || null;
+}
+
+function processStartTime(pid) {
+  return psField(pid, "lstart");
+}
+
+function processGroupId(pid) {
+  return Number(psField(pid, "pgid")) || null;
+}
+
+function processComm(pid) {
+  return psField(pid, "comm");
+}
+
+async function cleanupTrackedReceipt(record) {
+  if (!record || typeof record !== "object") return;
+  const {
+    wrapperPid = null,
+    wrapperStarted = null,
+    workerPid: recordedWorkerPid = null,
+    caffeinatePid: recordedCaffeinatePid = null,
+    cancelDir = null,
+    closed = false,
+  } = record;
+  const wrapperLive =
+    !closed &&
+    Boolean(wrapperPid) &&
+    isRunning(wrapperPid) &&
+    (wrapperStarted
+      ? processStartTime(wrapperPid) === wrapperStarted
+      : processGroupId(wrapperPid) === wrapperPid);
+  let workerPid = recordedWorkerPid;
+  if (!workerPid && isSafeTempDir(cancelDir, "awake-cancel-")) {
+    const ready = join(cancelDir, "ready");
+    if (existsSync(ready)) {
+      try {
+        workerPid = JSON.parse(readFileSync(ready, "utf8")).pid || null;
+      } catch {
+        workerPid = null;
+      }
+    }
+  }
+  const workerLive =
+    Boolean(workerPid) &&
+    isRunning(workerPid) &&
+    (wrapperPid ? processGroupId(workerPid) === wrapperPid : true);
+  const caffeinatePid =
+    process.platform === "darwin"
+      ? recordedCaffeinatePid ||
+        (wrapperLive
+          ? Number(
+              String(
+                rawSpawnSync("pgrep", ["-P", String(wrapperPid), "caffeinate"], {
+                  encoding: "utf8",
+                  timeout: 1000,
+                }).stdout ?? "",
+              ).trim(),
+            ) || null
+          : null)
+      : null;
+  const caffeinateLive =
+    Boolean(caffeinatePid) &&
+    isRunning(caffeinatePid) &&
+    Boolean(processComm(caffeinatePid)?.includes("caffeinate"));
+  const targets = [
+    wrapperLive ? -wrapperPid : null,
+    wrapperLive ? wrapperPid : null,
+    workerLive ? workerPid : null,
+    caffeinateLive ? caffeinatePid : null,
+  ];
+  for (const target of targets) {
+    if (!target) continue;
+    try {
+      process.kill(target, "SIGKILL");
+    } catch (error) {
+      if (error.code !== "ESRCH") throw error;
+    }
+  }
+  if (targets.some(Boolean)) {
+    for (
+      let attempt = 0;
+      attempt < 50 &&
+      ((wrapperLive && isRunning(wrapperPid)) ||
+        (workerLive && isRunning(workerPid)) ||
+        (caffeinateLive && isRunning(caffeinatePid)));
+      attempt++
+    ) {
+      await delay(20);
+    }
+  }
+  if (isSafeTempDir(cancelDir, "awake-cancel-")) {
+    rmSync(cancelDir, { recursive: true, force: true });
+  }
+}
+
+async function cleanupNestedFixtures(
+  nestedFixtureDirs = fallbackContext.nestedFixtureDirs,
+  nestedRunDirs = fallbackContext.nestedRunDirs,
+) {
+  let firstError = null;
   for (const dir of [...nestedFixtureDirs]) {
     nestedFixtureDirs.delete(dir);
     if (!existsSync(dir)) continue;
     for (const entry of readdirSync(dir)) {
       if (!/^nested-fixture-\d+\.json$/.test(entry)) continue;
-      const { wrapperPid, cancelDir } = JSON.parse(readFileSync(join(dir, entry), "utf8"));
-      const ready = cancelDir ? join(cancelDir, "ready") : null;
-      const workerPid =
-        ready && existsSync(ready) ? JSON.parse(readFileSync(ready, "utf8")).pid : null;
-      const caffeinatePid =
-        process.platform === "darwin" && wrapperPid
-          ? Number(
-              rawSpawnSync("pgrep", ["-P", String(wrapperPid), "caffeinate"], {
-                encoding: "utf8",
-              }).stdout.trim(),
-            ) || null
-          : null;
-      for (const target of [
-        wrapperPid ? -wrapperPid : null,
-        wrapperPid,
-        workerPid,
-        caffeinatePid,
-      ]) {
-        if (!target) continue;
-        try {
-          process.kill(target, "SIGKILL");
-        } catch (error) {
-          if (error.code !== "ESRCH") throw error;
-        }
+      const receiptPath = join(dir, entry);
+      let record;
+      try {
+        record = JSON.parse(readFileSync(receiptPath, "utf8"));
+      } catch {
+        continue;
       }
-      for (
-        let attempt = 0;
-        attempt < 50 &&
-        ((wrapperPid && isRunning(wrapperPid)) ||
-          (workerPid && isRunning(workerPid)) ||
-          (caffeinatePid && isRunning(caffeinatePid)));
-        attempt++
-      ) {
-        await delay(20);
+      try {
+        await cleanupTrackedReceipt(record);
+        rmSync(receiptPath, { force: true });
+      } catch (error) {
+        firstError ??= error;
       }
-      if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
     }
   }
+  for (const dir of [...nestedRunDirs]) {
+    nestedRunDirs.delete(dir);
+    if (!existsSync(dir)) continue;
+    const singleReceipt = join(dir, "inner-fixture.json");
+    if (existsSync(singleReceipt)) {
+      try {
+        const record = JSON.parse(readFileSync(singleReceipt, "utf8"));
+        await cleanupTrackedReceipt(record);
+        rmSync(singleReceipt, { force: true });
+      } catch (error) {
+        firstError ??= error;
+      }
+    }
+    for (const jsonlName of ["spawned-fixtures.jsonl", "spawned-wrappers.jsonl"]) {
+      const jsonlPath = join(dir, jsonlName);
+      if (!existsSync(jsonlPath)) continue;
+      try {
+        const rows = readFileSync(jsonlPath, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line));
+        for (const row of rows) {
+          await cleanupTrackedReceipt(row);
+        }
+        rmSync(jsonlPath, { force: true });
+      } catch (error) {
+        firstError ??= error;
+      }
+    }
+  }
+  if (firstError) throw firstError;
 }
 
 function runScopedTest(t, fn, rest = [], onAfterCleanup = () => {}) {
-  const store = { activeFixtures: [], nestedFixtureDirs: new Set(), fixtureCleanups: [] };
+  const store = {
+    activeFixtures: [],
+    nestedFixtureDirs: new Set(),
+    nestedRunDirs: new Set(),
+    tempDirs: new Set(),
+    fixtureCleanups: [],
+  };
   t.after(async () => {
+    let firstError = null;
     try {
       for (const cleanup of store.fixtureCleanups) {
-        await cleanup();
+        try {
+          await cleanup();
+        } catch (error) {
+          firstError ??= error;
+        }
+      }
+      try {
+        await cleanupNestedFixtures(store.nestedFixtureDirs, store.nestedRunDirs);
+      } catch (error) {
+        firstError ??= error;
       }
-      await cleanupNestedFixtures(store.nestedFixtureDirs);
     } finally {
       onAfterCleanup();
     }
+    if (firstError) throw firstError;
   });
   return testContext.run(store, () => fn(t, ...rest));
 }
@@ -140,6 +303,10 @@ function releaseFixtureSlot() {
 
 async function withFixtureSlot(t, fn, rest = []) {
   await acquireFixtureSlot(t.signal);
+  if (t.signal?.aborted) {
+    releaseFixtureSlot();
+    throw t.signal.reason ?? new Error("test aborted");
+  }
   let released = false;
   return runScopedTest(t, fn, rest, () => {
     if (released) return;
@@ -216,29 +383,71 @@ async function runInWorker(name, t) {
     releaseWorker(worker, true);
     throw t.signal.reason ?? new Error("test aborted");
   }
+  const trackedNestedDirs = new Set();
+  const trackedTempDirs = new Set();
+  let workerCleanedUp = false;
+  let released = false;
+  let terminatingPromise = null;
+  const releaseOnce = (reusable) => {
+    if (released) return;
+    released = true;
+    releaseWorker(worker, reusable);
+  };
+  const terminateWorker = () => {
+    if (!terminatingPromise) {
+      const promise = (async () => {
+        try {
+          await worker.terminate();
+        } finally {
+          terminatingWorkers.delete(promise);
+          releaseOnce(false);
+        }
+      })();
+      terminatingWorkers.add(promise);
+      terminatingPromise = promise;
+    }
+    return terminatingPromise;
+  };
+  t.after(async () => {
+    if (!workerCleanedUp) {
+      await terminateWorker();
+      await cleanupNestedFixtures(trackedNestedDirs, new Set());
+      for (const tempDir of trackedTempDirs) {
+        if (isSafeTempDir(tempDir, "awake-")) {
+          rmSync(tempDir, { recursive: true, force: true });
+        }
+      }
+    }
+  });
   return new Promise((resolve, reject) => {
     let settled = false;
-    const cleanup = (reusable) => {
+    const detachListeners = () => {
       worker.off("message", onMessage);
       worker.off("error", onError);
       worker.off("exit", onExit);
       t.signal?.removeEventListener("abort", onAbort);
-      releaseWorker(worker, reusable);
     };
-    const finishReject = (error, reusable) => {
+    const onAbort = () => {
       if (settled) return;
       settled = true;
-      cleanup(reusable);
-      reject(error);
-    };
-    const onAbort = () => {
-      void worker.terminate();
-      finishReject(t.signal.reason ?? new Error("test aborted"), false);
+      detachListeners();
+      const reason = t.signal.reason ?? new Error("test aborted");
+      terminateWorker().then(
+        () => reject(reason),
+        () => reject(reason),
+      );
     };
     const onMessage = (reply) => {
+      if (reply?.type === "track") {
+        if (reply.nestedFixtureDir) trackedNestedDirs.add(reply.nestedFixtureDir);
+        if (reply.tempDir) trackedTempDirs.add(reply.tempDir);
+        return;
+      }
       if (settled) return;
       settled = true;
-      cleanup(true);
+      workerCleanedUp = true;
+      detachListeners();
+      releaseOnce(true);
       for (const line of reply.diagnostics) t.diagnostic(line);
       if (reply.ok) {
         resolve();
@@ -249,9 +458,22 @@ async function runInWorker(name, t) {
       error.stack = reply.error.stack;
       reject(error);
     };
-    const onError = (error) => finishReject(error, false);
-    const onExit = (code) =>
-      finishReject(new Error(`test worker exited unexpectedly with code ${code}`), false);
+    const onError = (error) => {
+      if (settled) return;
+      settled = true;
+      detachListeners();
+      terminateWorker().then(
+        () => reject(error),
+        () => reject(error),
+      );
+    };
+    const onExit = (code) => {
+      if (settled) return;
+      settled = true;
+      detachListeners();
+      releaseOnce(false);
+      reject(new Error(`test worker exited unexpectedly with code ${code}`));
+    };
     worker.on("message", onMessage);
     worker.on("error", onError);
     worker.on("exit", onExit);
@@ -291,6 +513,7 @@ if (!isMainThread) {
     parentPort.postMessage(
       failure
         ? {
+            type: "result",
             ok: false,
             diagnostics,
             error: {
@@ -299,7 +522,7 @@ if (!isMainThread) {
               stack: failure.stack,
             },
           }
-        : { ok: true, diagnostics },
+        : { type: "result", ok: true, diagnostics },
     );
   });
 }
@@ -317,43 +540,76 @@ function test(name, options, fn) {
   if (!suiteScheduled) {
     suiteScheduled = true;
     queueMicrotask(() => {
+      const liveProcessTests = [];
+      const workerPoolTests = [];
+      const directTests = [];
+      for (const entry of queuedTests) {
+        const [, , entryFn] = entry;
+        const source = String(entryFn);
+        const usesInProcessAwake = /\brunAwake\b/.test(source);
+        const blocksEventLoop =
+          !usesInProcessAwake && /\bspawnSync\s*\(\s*process\.execPath\b/.test(source);
+        const usesLiveProcesses =
+          !blocksEventLoop &&
+          (usesInProcessAwake ||
+            /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|spawn)\b/.test(
+              source,
+            ));
+        if (blocksEventLoop) {
+          workerPoolTests.push(entry);
+        } else if (usesLiveProcesses) {
+          liveProcessTests.push([entry, usesInProcessAwake]);
+        } else {
+          directTests.push(entry);
+        }
+      }
       describe("bkit-test-awake", { concurrency: TEST_CONCURRENCY }, () => {
         after(async () => {
-          await Promise.all(idleWorkers.splice(0).map((worker) => worker.terminate()));
+          await Promise.all([
+            ...[...terminatingWorkers],
+            ...idleWorkers.splice(0).map((worker) => worker.terminate()),
+          ]);
         });
-        for (const [entryName, entryOptions, entryFn] of queuedTests) {
-          const source = String(entryFn);
-          const usesInProcessAwake = /\brunAwake\b/.test(source);
-          const blocksEventLoop =
-            !usesInProcessAwake && /\bspawnSync\s*\(\s*process\.execPath\b/.test(source);
-          const usesLiveProcesses =
-            !blocksEventLoop &&
-            (usesInProcessAwake ||
-              /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|spawn)\b/.test(
-                source,
-              ));
-          rawTest(entryName, entryOptions, (t, ...rest) => {
-            if (blocksEventLoop) return runInWorker(entryName, t);
-            if (usesInProcessAwake) {
-              return withFixtureSlot(
-                t,
-                (scopedT, ...scopedRest) =>
-                  withSignalIsolation(() => entryFn(scopedT, ...scopedRest)),
-                rest,
+        if (liveProcessTests.length > 0) {
+          describe("live-process", { concurrency: FIXTURE_CONCURRENCY }, () => {
+            for (const [
+              [entryName, entryOptions, entryFn],
+              usesInProcessAwake,
+            ] of liveProcessTests) {
+              rawTest(entryName, entryOptions, (t, ...rest) =>
+                usesInProcessAwake
+                  ? withFixtureSlot(
+                      t,
+                      (scopedT, ...scopedRest) =>
+                        withSignalIsolation(() => entryFn(scopedT, ...scopedRest)),
+                      rest,
+                    )
+                  : withFixtureSlot(t, entryFn, rest),
               );
             }
-            if (usesLiveProcesses) {
-              return withFixtureSlot(t, entryFn, rest);
+          });
+        }
+        if (workerPoolTests.length > 0) {
+          describe("worker-pool", { concurrency: WORKER_POOL_SIZE }, () => {
+            for (const [entryName, entryOptions] of workerPoolTests) {
+              rawTest(entryName, entryOptions, (t) => runInWorker(entryName, t));
             }
-            return runScopedTest(t, entryFn, rest);
           });
         }
+        for (const [entryName, entryOptions, entryFn] of directTests) {
+          rawTest(entryName, entryOptions, (t, ...rest) => runScopedTest(t, entryFn, rest));
+        }
       });
     });
   }
 }
 
 function spawnSync(command, args, options) {
+  if (isSafeTempDir(options?.cwd, "awake-")) {
+    const store = testContext.getStore() ?? fallbackContext;
+    store.nestedRunDirs.add(options.cwd);
+    if (!isMainThread) parentPort.postMessage({ type: "track", nestedFixtureDir: options.cwd });
+  }
   if (
     command === process.execPath &&
     Array.isArray(args) &&
@@ -459,7 +715,12 @@ function cancellationFixture(t, command, prepare = () => {}) {
       const index = activeFixtures.lastIndexOf(fixture);
       if (index !== -1) activeFixtures.splice(index, 1);
       const state = deadlineState ?? snapshot();
-      killGroup("SIGKILL");
+      if (
+        (child.exitCode === null && child.signalCode === null) ||
+        isProcessGroupAlive(child.pid)
+      ) {
+        killGroup("SIGKILL");
+      }
       await closed;
       clearTimeout(deadline);
       if (!t.passed) {
@@ -480,7 +741,9 @@ function assertionPid(owner) {
 }
 
 function lookupFailurePreload(dir, mode) {
-  (testContext.getStore() ?? fallbackContext).nestedFixtureDirs.add(dir);
+  const store = testContext.getStore() ?? fallbackContext;
+  store.nestedFixtureDirs.add(dir);
+  if (!isMainThread) parentPort.postMessage({ type: "track", nestedFixtureDir: dir });
   const preload = join(dir, "lookup-failure.cjs");
   writeFileSync(
     preload,
@@ -541,15 +804,47 @@ function lookupFailurePreload(dir, mode) {
       syncBuiltinESMExports();
     } else {
       const origSpawn = cp.spawn;
+      const origSpawnSync = cp.spawnSync;
       cp.spawn = function (command, args, options) {
         const child = origSpawn.call(this, command, args, options);
         if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
-          const tmp = path.join(root, \`nested-fixture-\${child.pid}.tmp\`);
-          fs.writeFileSync(
-            tmp,
-            JSON.stringify({ wrapperPid: child.pid, cancelDir: options?.env?.TMPDIR ?? null }),
-          );
-          fs.renameSync(tmp, path.join(root, \`nested-fixture-\${child.pid}.json\`));
+          const cancelDir = options?.env?.TMPDIR ?? null;
+          const wrapperStarted =
+            String(
+              origSpawnSync("ps", ["-p", String(child.pid), "-o", "lstart="], {
+                encoding: "utf8",
+                timeout: 1000,
+                env: { ...process.env, LC_ALL: "C" },
+              }).stdout ?? "",
+            ).trim() || null;
+          const receiptPath = path.join(root, \`nested-fixture-\${child.pid}.json\`);
+          const writeReceipt = (closed) => {
+            if (!fs.existsSync(root)) return;
+            const tmp = path.join(root, \`nested-fixture-\${child.pid}.tmp\`);
+            fs.writeFileSync(
+              tmp,
+              JSON.stringify({
+                wrapperPid: child.pid,
+                wrapperStarted,
+                cancelDir,
+                closed,
+              }),
+            );
+            fs.renameSync(tmp, receiptPath);
+          };
+          writeReceipt(false);
+          child.once("close", () => {
+            try {
+              writeReceipt(true);
+            } catch {}
+          });
+          process.once("exit", () => {
+            try {
+              if (!cancelDir || !fs.existsSync(cancelDir)) {
+                fs.rmSync(receiptPath, { force: true });
+              }
+            } catch {}
+          });
         }
         return child;
       };
@@ -1611,3 +1906,509 @@ test(
     assert.throws(() => process.kill(pid, 0), { code: "ESRCH" });
   },
 );
+
+test(
+  "worker-thread test timeout cleans up nested detached processes and temp directories",
+  { skip: process.platform === "win32", timeout: 15000 },
+  async (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-worker-timeout-"));
+    const receipt = join(dir, "inner-fixture.json");
+    const diagnosticsReceipt = join(dir, "diagnostics-dir.txt");
+    const preload = join(dir, "worker-timeout.cjs");
+    t.after(async () => {
+      if (existsSync(receipt)) {
+        const { wrapperPid, workerPid, caffeinatePid, cancelDir } = JSON.parse(
+          readFileSync(receipt, "utf8"),
+        );
+        for (const target of [
+          wrapperPid ? -wrapperPid : null,
+          wrapperPid,
+          workerPid,
+          caffeinatePid,
+        ]) {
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
+      if (existsSync(diagnosticsReceipt)) {
+        const diagnosticsDir = readFileSync(diagnosticsReceipt, "utf8").trim();
+        if (diagnosticsDir) rmSync(diagnosticsDir, { recursive: true, force: true });
+      }
+      rmSync(dir, { recursive: true, force: true });
+    });
+    writeFileSync(
+      preload,
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      const cp = require("node:child_process");
+      const nt = require("node:test");
+      const { isMainThread } = require("node:worker_threads");
+      const { syncBuiltinESMExports } = require("node:module");
+      const innerPattern = "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$";
+      const hasInnerPattern =
+        process.argv.includes(innerPattern) || process.execArgv.includes(innerPattern);
+      const hasAnyPattern = [...process.execArgv, ...process.argv].some((arg) =>
+        arg.startsWith("--test-name-pattern"),
+      );
+      const origMkdtempSync = fs.mkdtempSync;
+      fs.mkdtempSync = function (prefix, ...rest) {
+        const created = origMkdtempSync.call(this, prefix, ...rest);
+        if (String(prefix).includes("awake-diagnostics-")) {
+          fs.writeFileSync(${JSON.stringify(diagnosticsReceipt)}, created);
+        }
+        return created;
+      };
+      const origSpawnSync = cp.spawnSync;
+      cp.spawnSync = function (command, args, options) {
+        if (Array.isArray(args) && args.includes(innerPattern)) {
+          return origSpawnSync.call(this, command, args, { ...options, timeout: 2800 });
+        }
+        return origSpawnSync.call(this, command, args, options);
+      };
+      if (isMainThread && !hasAnyPattern && process.env.NODE_TEST_CONTEXT) {
+        const origTest = nt.test;
+        nt.test = function (name, options, fn) {
+          if (typeof options === "function") return nt.test(name, undefined, options);
+          if (name !== "cancellation fixture reports captured wrapper diagnostics on failure") {
+            return Promise.resolve();
+          }
+          return origTest.call(this, name, { ...options, timeout: 1600 }, fn);
+        };
+      }
+      if (hasInnerPattern) {
+        let slow = false;
+        const origSetTimeout = globalThis.setTimeout;
+        globalThis.setTimeout = function (fn, ms, ...args) {
+          return origSetTimeout.call(this, fn, slow && ms === 20 ? 45 : ms, ...args);
+        };
+        const origSpawn = cp.spawn;
+        cp.spawn = function (command, args, options) {
+          const child = origSpawn.call(this, command, args, options);
+          if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
+            const cancelDir = options?.env?.TMPDIR ?? null;
+            const origKill = child.kill;
+            child.kill = function (signal) {
+              if (signal === "SIGHUP" && cancelDir) {
+                const workerPid = JSON.parse(
+                  fs.readFileSync(path.join(cancelDir, "ready"), "utf8"),
+                ).pid;
+                const caffeinate =
+                  process.platform === "darwin"
+                    ? Number(
+                        origSpawnSync("pgrep", ["-P", String(child.pid), "caffeinate"], {
+                          encoding: "utf8",
+                        }).stdout.trim(),
+                      ) || null
+                    : null;
+                const tmp = ${JSON.stringify(`${receipt}.tmp`)};
+                fs.writeFileSync(
+                  tmp,
+                  JSON.stringify({
+                    wrapperPid: child.pid,
+                    workerPid,
+                    caffeinatePid: caffeinate,
+                    cancelDir,
+                  }),
+                );
+                fs.renameSync(tmp, ${JSON.stringify(receipt)});
+                slow = true;
+              }
+              return origKill.call(this, signal);
+            };
+          }
+          return child;
+        };
+      }
+      syncBuiltinESMExports();
+    `,
+    );
+    const result = spawnSync(process.execPath, ["--test", fileURLToPath(import.meta.url)], {
+      cwd: dir,
+      encoding: "utf8",
+      timeout: 12000,
+      maxBuffer: 256 * 1024,
+      env: {
+        ...process.env,
+        NODE_TEST_CONTEXT: undefined,
+        NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
+      },
+    });
+    const output = result.stdout + result.stderr;
+    assert.equal(result.error, undefined, output);
+    assert.notEqual(result.status, 0, output);
+    assert.equal(
+      existsSync(diagnosticsReceipt),
+      true,
+      `diagnostics directory must be created\n${output}`,
+    );
+    assert.equal(existsSync(receipt), true, `nested fixture must start before timeout\n${output}`);
+    const diagnosticsDir = readFileSync(diagnosticsReceipt, "utf8").trim();
+    const { wrapperPid, workerPid, caffeinatePid, cancelDir } = JSON.parse(
+      readFileSync(receipt, "utf8"),
+    );
+    assert.equal(
+      isRunning(wrapperPid),
+      false,
+      "detached wrapper must be cleaned up on worker timeout",
+    );
+    assert.equal(isRunning(workerPid), false, "worker must be cleaned up on worker timeout");
+    if (caffeinatePid) {
+      assert.equal(
+        isRunning(caffeinatePid),
+        false,
+        "sleep assertion must be cleaned up on worker timeout",
+      );
+    }
+    assert.equal(
+      existsSync(cancelDir),
+      false,
+      "inner awake-cancel directory must be removed on worker timeout",
+    );
+    assert.equal(
+      existsSync(diagnosticsDir),
+      false,
+      "outer awake-diagnostics directory must be removed on worker timeout",
+    );
+  },
+);
+
+test(
+  "queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow",
+  { skip: process.platform === "win32", timeout: 15000 },
+  async (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-queued-timeout-"));
+    const receiptsFile = join(dir, "spawned-fixtures.jsonl");
+    const preload = join(dir, "slow-siblings.cjs");
+    t.after(async () => {
+      if (existsSync(receiptsFile)) {
+        const rows = readFileSync(receiptsFile, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line));
+        for (const { wrapperPid, cancelDir } of rows) {
+          const ready = cancelDir ? join(cancelDir, "ready") : null;
+          const workerPid =
+            ready && existsSync(ready) ? JSON.parse(readFileSync(ready, "utf8")).pid : null;
+          const caffeinatePid =
+            process.platform === "darwin" && wrapperPid
+              ? Number(
+                  rawSpawnSync("pgrep", ["-P", String(wrapperPid), "caffeinate"], {
+                    encoding: "utf8",
+                  }).stdout.trim(),
+                ) || null
+              : null;
+          for (const target of [
+            wrapperPid ? -wrapperPid : null,
+            wrapperPid,
+            workerPid,
+            caffeinatePid,
+          ]) {
+            if (!target) continue;
+            try {
+              process.kill(target, "SIGKILL");
+            } catch (error) {
+              if (error.code !== "ESRCH") throw error;
+            }
+          }
+          for (
+            let attempt = 0;
+            attempt < 50 &&
+            ((wrapperPid && isRunning(wrapperPid)) ||
+              (workerPid && isRunning(workerPid)) ||
+              (caffeinatePid && isRunning(caffeinatePid)));
+            attempt++
+          ) {
+            await delay(20);
+          }
+          if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
+        }
+      }
+      rmSync(dir, { recursive: true, force: true });
+    });
+    writeFileSync(
+      preload,
+      `
+      const fs = require("node:fs");
+      const cp = require("node:child_process");
+      const nt = require("node:test");
+      const { isMainThread } = require("node:worker_threads");
+      const { syncBuiltinESMExports } = require("node:module");
+      if (process.argv[1]?.endsWith("worker.cjs")) {
+        const origExit = process.exit;
+        process.exit = function (code) {
+          Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1150);
+          return origExit.call(this, code);
+        };
+      } else {
+        const hasAnyPattern = [...process.execArgv, ...process.argv].some((arg) =>
+          arg.startsWith("--test-name-pattern"),
+        );
+        const origSpawn = cp.spawn;
+        cp.spawn = function (command, args, options) {
+          const child = origSpawn.call(this, command, args, options);
+          if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
+            fs.appendFileSync(
+              ${JSON.stringify(receiptsFile)},
+              JSON.stringify({
+                wrapperPid: child.pid,
+                cancelDir: options?.env?.TMPDIR ?? null,
+              }) + "\\n",
+            );
+          }
+          return child;
+        };
+        if (isMainThread && !hasAnyPattern && process.env.NODE_TEST_CONTEXT) {
+          const selected = new Set([
+            "direct cancellation waits for SIGTERM cleanup",
+            "direct cancellation waits for SIGINT cleanup",
+            "direct cancellation waits for SIGHUP cleanup",
+          ]);
+          const origTest = nt.test;
+          nt.test = function (name, options, fn) {
+            if (typeof options === "function") return nt.test(name, undefined, options);
+            if (!selected.has(name)) return Promise.resolve();
+            return origTest.call(this, name, { ...options, timeout: 2500 }, fn);
+          };
+        }
+        syncBuiltinESMExports();
+      }
+    `,
+    );
+    const result = spawnSync(
+      process.execPath,
+      ["--test", "--test-reporter=spec", fileURLToPath(import.meta.url)],
+      {
+        cwd: dir,
+        encoding: "utf8",
+        timeout: 12000,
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
+    assert.equal(result.status, 0, output);
+    const receipts = existsSync(receiptsFile)
+      ? readFileSync(receiptsFile, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line))
+      : [];
+    assert.equal(receipts.length, 3, output);
+    assert.match(output, /direct cancellation waits for SIGTERM cleanup/);
+    assert.match(output, /direct cancellation waits for SIGINT cleanup/);
+    assert.match(output, /direct cancellation waits for SIGHUP cleanup/);
+  },
+);
+
+test(
+  "nested cancellation teardown does not signal exited wrapper pids after clean inner completion",
+  { skip: process.platform === "win32", timeout: 15000 },
+  async (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-clean-teardown-"));
+    const spawnedFile = join(dir, "spawned-wrappers.jsonl");
+    const closedFile = join(dir, "closed-wrappers.jsonl");
+    const postInnerFile = join(dir, "post-inner.json");
+    const killsFile = join(dir, "exited-kills.jsonl");
+    const preload = join(dir, "observe-teardown.cjs");
+    t.after(async () => {
+      if (existsSync(spawnedFile)) {
+        const rows = readFileSync(spawnedFile, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line));
+        for (const { wrapperPid, cancelDir } of rows) {
+          for (const target of [wrapperPid ? -wrapperPid : null, wrapperPid]) {
+            if (!target) continue;
+            try {
+              process.kill(target, "SIGKILL");
+            } catch (error) {
+              if (error.code !== "ESRCH") throw error;
+            }
+          }
+          for (let attempt = 0; attempt < 50 && wrapperPid && isRunning(wrapperPid); attempt++) {
+            await delay(20);
+          }
+          if (cancelDir) rmSync(cancelDir, { recursive: true, force: true });
+        }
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
+      const outerPattern =
+        "--test-name-pattern=^cancellation fixture reports captured wrapper diagnostics on failure$";
+      const innerPattern = "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$";
+      const isOuter =
+        (process.argv.includes(outerPattern) || process.execArgv.includes(outerPattern)) &&
+        Boolean(process.env.NODE_TEST_CONTEXT);
+      let diagnosticsDir = null;
+      const snapshotReceipts = () => {
+        const unclosedReceipts = [];
+        if (diagnosticsDir && fs.existsSync(diagnosticsDir)) {
+          for (const entry of fs.readdirSync(diagnosticsDir)) {
+            if (!/^nested-fixture-\\d+\\.json$/.test(entry)) continue;
+            const parsed = JSON.parse(fs.readFileSync(path.join(diagnosticsDir, entry), "utf8"));
+            if (!parsed.closed) unclosedReceipts.push(entry);
+          }
+        }
+        fs.writeFileSync(${JSON.stringify(postInnerFile)}, JSON.stringify({ unclosedReceipts }));
+      };
+      const origSpawn = cp.spawn;
+      cp.spawn = function (command, args, options) {
+        const child = origSpawn.call(this, command, args, options);
+        if (args?.[0] === ${JSON.stringify(script)} && child.pid) {
+          fs.appendFileSync(
+            ${JSON.stringify(spawnedFile)},
+            JSON.stringify({
+              wrapperPid: child.pid,
+              cancelDir: options?.env?.TMPDIR ?? null,
+            }) + "\\n",
+          );
+          child.once("close", (code, signal) => {
+            fs.appendFileSync(
+              ${JSON.stringify(closedFile)},
+              JSON.stringify({ wrapperPid: child.pid, code, signal }) + "\\n",
+            );
+          });
+        } else if (isOuter && Array.isArray(args) && args.includes(innerPattern)) {
+          child.once("close", snapshotReceipts);
+        }
+        return child;
+      };
+      if (isOuter) {
+        const origMkdtempSync = fs.mkdtempSync;
+        fs.mkdtempSync = function (prefix, ...rest) {
+          const created = origMkdtempSync.call(this, prefix, ...rest);
+          if (String(prefix).includes("awake-diagnostics-")) diagnosticsDir = created;
+          return created;
+        };
+        const origSpawnSync = cp.spawnSync;
+        cp.spawnSync = function (command, args, options) {
+          const res = origSpawnSync.call(this, command, args, options);
+          if (Array.isArray(args) && args.includes(innerPattern)) snapshotReceipts();
+          return res;
+        };
+        const origKill = process.kill;
+        process.kill = function (target, signal) {
+          const numeric = Number(target);
+          const absPid = Math.abs(numeric);
+          if (
+            signal &&
+            signal !== 0 &&
+            Number.isInteger(absPid) &&
+            absPid > 0 &&
+            fs.existsSync(${JSON.stringify(spawnedFile)})
+          ) {
+            const tracked = new Set(
+              fs
+                .readFileSync(${JSON.stringify(spawnedFile)}, "utf8")
+                .split("\\n")
+                .filter(Boolean)
+                .map((line) => JSON.parse(line).wrapperPid),
+            );
+            if (tracked.has(absPid)) {
+              let alive = true;
+              try {
+                origKill.call(process, absPid, 0);
+              } catch (error) {
+                if (error.code === "ESRCH") alive = false;
+              }
+              if (!alive) {
+                fs.appendFileSync(
+                  ${JSON.stringify(killsFile)},
+                  JSON.stringify({ target: numeric, signal: String(signal) }) + "\\n",
+                );
+              }
+            }
+          }
+          return origKill.call(process, target, signal);
+        };
+      }
+      syncBuiltinESMExports();
+    `,
+    );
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
+        timeout: 12000,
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
+    assert.equal(result.status, 0, output);
+    const spawnedWrappers = existsSync(spawnedFile)
+      ? readFileSync(spawnedFile, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line))
+      : [];
+    const closedWrappers = existsSync(closedFile)
+      ? readFileSync(closedFile, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line))
+      : [];
+    assert.equal(spawnedWrappers.length, 1, output);
+    assert.equal(closedWrappers.length, 1, output);
+    const exitedKills = existsSync(killsFile)
+      ? readFileSync(killsFile, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line))
+      : [];
+    assert.deepEqual(exitedKills, [], "teardown must not signal already-exited wrapper pids");
+    const postInner = existsSync(postInnerFile)
+      ? JSON.parse(readFileSync(postInnerFile, "utf8"))
+      : { unclosedReceipts: ["missing-post-inner-snapshot"] };
+    assert.deepEqual(
+      postInner.unclosedReceipts,
+      [],
+      "nested-fixture receipt must be cleared or marked closed on clean child close",
+    );
+  },
+);
