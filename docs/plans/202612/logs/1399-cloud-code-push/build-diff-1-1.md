diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index 39a24e40c..9616d135d 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -1588,12 +1588,8 @@ it("mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping
 });
 
 it("advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny", () => {
-  const { secretFileKind, classifyShell } = loadParts(FETCH_PARTS, [
-    "secretFileKind",
-    "classifyShell",
-  ]) as {
+  const { secretFileKind } = loadParts(FETCH_PARTS, ["secretFileKind"]) as {
     secretFileKind: (filePath: string) => string | null;
-    classifyShell: Classify;
   };
   const cases: [string, string][] = [
     ["50 KiB unclosed brackets", "{" + "*[,".repeat(17000) + "}"],
@@ -1605,10 +1601,10 @@ it("advanceGlob stays linear on brace-separated unclosed brackets and preserves
     expect(performance.now() - start, label).toBeLessThan(localLimit(1000));
   }
 
-  fs.mkdirSync(path.join(tmp, ".git"));
-  const ctx = { cwd: tmp, root: tmp, dirs: [tmp] };
+  // The controlled clocks keep the guard's deadline out of the verdict on a slow machine.
+  const classify = classifyPastDeadline(() => false);
   const arg = "{" + "*[,".repeat(14000) + "}";
-  const verdict = classifyShell(`cat ${arg} && echo x > .claude/settings.json`, "claude", ctx);
+  const verdict = classify(`cat ${arg} && echo x > .claude/settings.json`);
   expect(verdict).toMatchObject({ tier: "deny", table: "hard", id: "live-file-write" });
 });
 
diff --git a/.bkit/core/engine/audits/repo/package-json.test.ts b/.bkit/core/engine/audits/repo/package-json.test.ts
index 2575b85ae..215481ed3 100644
--- a/.bkit/core/engine/audits/repo/package-json.test.ts
+++ b/.bkit/core/engine/audits/repo/package-json.test.ts
@@ -20,6 +20,11 @@ function generationFixture(graphify: boolean, syncFailure: boolean) {
   const dispatcher = path.resolve("tests/fixtures/gh/bin/gh");
   for (const name of ["pnpm", "vitest", "prettier", ...(graphify ? ["graphify"] : [])])
     fs.symlinkSync(dispatcher, path.join(bin, name));
+  // The script starts Vitest through bkit's own start script, which needs `node` and these files.
+  fs.symlinkSync(process.execPath, path.join(bin, "node"));
+  fs.mkdirSync(path.join(dir, "scripts", "ci"), { recursive: true });
+  for (const file of ["scripts/ci/bkit-test-powers.mjs", "scripts/ci/bkit-test-awake.mjs"])
+    fs.copyFileSync(path.resolve(file), path.join(dir, file));
   const body = path.join(dir, "tool.sh");
   fs.writeFileSync(
     body,
diff --git a/.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts b/.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts
index de2851fe5..d81cc4729 100644
--- a/.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts
@@ -1467,20 +1467,21 @@ describe(".husky/pre-push direnv", () => {
     return fs.existsSync(p) ? fs.readFileSync(p, "utf-8").trim().split("\n") : [];
   };
 
-  /** A bin dir holding every tool on PATH except `direnv`, so the hook finds none. */
+  /**
+   * PATH with no `direnv`, so the hook finds none: each folder stays in its place, and a folder
+   * that holds `direnv` becomes a folder of links to its other tools.
+   */
   const pathWithoutDirenv = (): string => {
-    const dir = path.join(tmp, "nodirenv");
-    fs.mkdirSync(dir);
-    const linked = new Set<string>();
-    for (const d of (process.env.PATH ?? "").split(path.delimiter)) {
-      if (!d || !fs.existsSync(d)) continue;
+    const folders = (process.env.PATH ?? "").split(path.delimiter).map((d, i) => {
+      if (!d || !fs.existsSync(path.join(d, "direnv"))) return d;
+      const links = path.join(tmp, "nodirenv", String(i));
+      fs.mkdirSync(links, { recursive: true });
       for (const name of fs.readdirSync(d)) {
-        if (name === "direnv" || linked.has(name)) continue;
-        linked.add(name);
-        fs.symlinkSync(path.join(d, name), path.join(dir, name));
+        if (name !== "direnv") fs.symlinkSync(path.join(d, name), path.join(links, name));
       }
-    }
-    return `${path.join(tmp, "bin-pnpm")}:${dir}`;
+      return links;
+    });
+    return [path.join(tmp, "bin-pnpm"), ...folders].join(path.delimiter);
   };
 
   const runHook = (
diff --git a/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts b/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts
index 96768a13b..1231d20c0 100644
--- a/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts
@@ -2537,14 +2537,11 @@ describe("machine lock waiting order", { timeout: BUDGET.testTimeout }, () => {
 
 // ---- run stops a command that holds its lock past LOCAL_STACK_LOCK_HOLD_S ----
 
+/** Whether `pid` still runs; a finished process the machine has not cleared (state Z) counts as stopped. */
 function pidAlive(pid: number): boolean {
-  try {
-    process.kill(pid, 0);
-    return true;
-  } catch (error) {
-    if (error instanceof Error && "code" in error && error.code === "ESRCH") return false;
-    throw error;
-  }
+  return /^[^Z]/.test(
+    spawnSync("ps", ["-o", "stat=", "-p", String(pid)], { encoding: "utf-8" }).stdout.trim(),
+  );
 }
 
 function readPid(file: string): number {
diff --git a/.bkit/core/engine/install/modules/core.integration.test.ts b/.bkit/core/engine/install/modules/core.integration.test.ts
index 0619210e0..e3e6e7dec 100644
--- a/.bkit/core/engine/install/modules/core.integration.test.ts
+++ b/.bkit/core/engine/install/modules/core.integration.test.ts
@@ -350,6 +350,20 @@ describe("machine-lock copy migration", () => {
     expect(migrateAwake().writes).toEqual([]);
   });
 
+  it("replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once", () => {
+    const previousAwake = fs.readFileSync(
+      path.join(getPkgRoot(), "tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs"),
+    );
+    seed();
+    fs.writeFileSync(awake, previousAwake);
+    const dry = migrateAwake(true);
+    expect(fs.readFileSync(awake)).toEqual(previousAwake);
+    expect(dry.writes).toEqual([{ path: awake, action: "update", unhashed: true }]);
+    expect(migrateAwake()).toEqual(dry);
+    expect(fs.readFileSync(awake)).toEqual(currentAwake);
+    expect(migrateAwake().writes).toEqual([]);
+  });
+
   it("an edited bkit-test-awake.mjs without --hold-s is left alone, warning that tests-lock runs are refused with exit 73", () => {
     seed(currentLock);
     const custom = Buffer.concat([shippedAwake, Buffer.from("\n// consumer customization\n")]);
diff --git a/.bkit/core/engine/install/modules/core.ts b/.bkit/core/engine/install/modules/core.ts
index cc0a8e323..774151d32 100644
--- a/.bkit/core/engine/install/modules/core.ts
+++ b/.bkit/core/engine/install/modules/core.ts
@@ -1037,6 +1037,8 @@ const SHIPPED_AWAKE_HASHES: readonly string[] = [
   "a686bf75700f2ff54de2cedd3b7afc943774da40a68c243b9911bc435742f434",
   "0842c2e2789a1c77935655130de5b8cf253bfe0655407834f23a6abaaf1b0bb1",
   "0dce1b50638cd609183a871ed8d0d9e3d20c545073f0a32f18526d6f38b5b748",
+  "4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202",
+  "4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8",
 ];
 
 // The machine-lock script runs a command holding its own tests lock under
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 282102825..dee95c5f4 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -3,3 +3,4 @@
 {"schema":3,"ts":1798581525696,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":3,"lastConfirmed":1798581525696}
 {"schema":3,"ts":1798581561870,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"64e1990e1ce8a7a907b936c8769088cb534fae6c"},"recurrenceCount":1}
 {"schema":3,"ts":1798583991500,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":4,"lastConfirmed":1798583991500}
+{"schema":3,"ts":1798584157895,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":5,"lastConfirmed":1798584157895}
diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.mjs
index 767f46df5..4a645f345 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.mjs
@@ -22,16 +22,25 @@ function psBinary() {
   return "/bin/ps";
 }
 
+const TABLE_ARGS = ["-A", "-o", "pid=", "-o", "ppid=", "-o", "stat=", "-o", "lstart="];
+
+/** The running processes in `ps` output, by pid, each with its parent and start time. */
+function parseTable(stdout) {
+  const processes = new Map();
+  for (const row of stdout.split("\n")) {
+    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
+    if (!match || match[3].startsWith("Z")) continue;
+    processes.set(Number(match[1]), { parent: Number(match[2]), started: match[4] });
+  }
+  return processes;
+}
+
 function processTable(onFailure = () => {}) {
-  const result = spawnSync(
-    psBinary(),
-    ["-A", "-o", "pid=", "-o", "ppid=", "-o", "stat=", "-o", "lstart="],
-    {
-      encoding: "utf8",
-      timeout: 1000,
-      env: { ...process.env, LC_ALL: "C" },
-    },
-  );
+  const result = spawnSync(psBinary(), TABLE_ARGS, {
+    encoding: "utf8",
+    timeout: 1000,
+    env: { ...process.env, LC_ALL: "C" },
+  });
   if (result.error || result.status !== 0) {
     const stderr = String(result.stderr ?? "")
       .trim()
@@ -41,13 +50,27 @@ function processTable(onFailure = () => {}) {
     );
     return null;
   }
-  const processes = new Map();
-  for (const row of result.stdout.split("\n")) {
-    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
-    if (!match || match[3].startsWith("Z")) continue;
-    processes.set(Number(match[1]), { parent: Number(match[2]), started: match[4] });
-  }
-  return processes;
+  return parseTable(result.stdout);
+}
+
+/**
+ * `processTable` without blocking the event loop; resolves null when `ps` fails. The `ps` runs in
+ * its own process group, so a Ctrl-C at the terminal does not end it.
+ */
+function readTable() {
+  return new Promise((resolve) => {
+    const ps = spawn(psBinary(), TABLE_ARGS, {
+      stdio: ["ignore", "pipe", "ignore"],
+      timeout: 1000,
+      detached: process.platform !== "win32",
+      env: { ...process.env, LC_ALL: "C" },
+    });
+    let stdout = "";
+    ps.stdout?.setEncoding("utf8");
+    ps.stdout?.on("data", (chunk) => (stdout += chunk));
+    ps.on("error", () => resolve(null));
+    ps.on("close", (code) => resolve(code === 0 ? parseTable(stdout) : null));
+  });
 }
 
 function collectDescendants(processes, tracked) {
@@ -63,6 +86,46 @@ function collectDescendants(processes, tracked) {
   } while (added);
 }
 
+/** Bring a tracked tree up to date: drop exited and reused pids, then add new descendants. */
+function updateTree(processes, tracked) {
+  for (const [pid, entry] of tracked) {
+    const current = processes.get(pid);
+    // A null entry is a command that no table has listed yet.
+    if (!current || (entry && current.started !== entry.started)) tracked.delete(pid);
+    else tracked.set(pid, current);
+  }
+  collectDescendants(processes, tracked);
+}
+
+/**
+ * Record `child`'s process tree while it runs, so a process whose parent exits stays known: often
+ * in the first second, then once a second. Resolves to the tree once a record in flight is in it.
+ */
+function recordTree(child) {
+  const tree = new Map();
+  const running = () => child.exitCode === null && child.signalCode === null;
+  const from = Date.now();
+  let pending;
+  const record = async () => {
+    while (running()) {
+      pending = readTable().then((processes) => {
+        if (!processes) return;
+        // The command may have exited since `ps` listed it; its descendants are still recorded.
+        if (!tree.has(child.pid) && processes.has(child.pid))
+          tree.set(child.pid, processes.get(child.pid));
+        updateTree(processes, tree);
+      });
+      await pending;
+      await delay(Date.now() - from < 1000 ? 100 : 1000, undefined, { ref: false });
+    }
+  };
+  record();
+  return async () => {
+    await pending;
+    return tree;
+  };
+}
+
 /** Whether `pid` still runs; a signal it cannot receive from us counts as running. */
 function alive(pid) {
   try {
@@ -96,8 +159,11 @@ function inTerminalForeground() {
   return result.status === 0 && tpgid > 0 && tpgid === pgid;
 }
 
-/** Send `signal` through a shell chain and wait for its descendants; a null signal only waits. */
-async function cancelShell(child, signal) {
+/**
+ * Send `signal` through a shell chain and wait for its descendants, those `recorded` holds too; a
+ * null signal only waits.
+ */
+async function cancelShell(child, signal, recorded) {
   const failures = [];
   const recordFailure = (detail) => failures.push(detail);
   let processes = processTable(recordFailure);
@@ -108,7 +174,16 @@ async function cancelShell(child, signal) {
     processes = processTable(recordFailure);
   }
   const root = processes?.get(child.pid);
-  if (!root) {
+  const tracked = new Map(root ? [[child.pid, root]] : []);
+  if (processes) {
+    // A recorded process counts while the same pid still has the same start time.
+    for (const [pid, entry] of await recorded()) {
+      const current = processes.get(pid);
+      if (current?.started === entry.started) tracked.set(pid, current);
+    }
+    collectDescendants(processes, tracked);
+  }
+  if (tracked.size === 0) {
     if (!processes)
       console.error(
         `bkit-test-awake: could not inspect shell commands; waiting for completion (${failures.join("; ")})`,
@@ -116,8 +191,6 @@ async function cancelShell(child, signal) {
     if (signal) child.kill(signal);
     return;
   }
-  const tracked = new Map([[child.pid, root]]);
-  collectDescendants(processes, tracked);
   const signalled = new Set();
   const signalProcess = (pid, entry) => {
     const identity = `${pid}:${entry.started}`;
@@ -141,12 +214,7 @@ async function cancelShell(child, signal) {
       inspectionReported = true;
       continue;
     }
-    for (const [pid, entry] of tracked) {
-      const current = processes.get(pid);
-      if (current?.started !== entry.started) tracked.delete(pid);
-      else tracked.set(pid, current);
-    }
-    collectDescendants(processes, tracked);
+    updateTree(processes, tracked);
     // An exited intermediary can leave a worker behind; cancel that orphan root.
     for (const [pid, entry] of tracked) {
       if (entry.parent === child.pid || !tracked.has(entry.parent)) signalProcess(pid, entry);
@@ -180,13 +248,7 @@ async function holdLimit(child, closing, { holdS, graceS, stoppedFile }, state)
       return;
     }
     const processes = processTable();
-    if (!processes) return;
-    for (const [pid, entry] of tracked) {
-      const current = processes.get(pid);
-      if (!current || (entry && current.started !== entry.started)) tracked.delete(pid);
-      else tracked.set(pid, current);
-    }
-    collectDescendants(processes, tracked);
+    if (processes) updateTree(processes, tracked);
   };
   const end = Date.now() + holdS * 1000;
   while (!closed && Date.now() < end) {
@@ -273,13 +335,14 @@ export async function runAwake(
     let child;
     const state = { stopping: false };
     let cleanup;
+    let recorded;
     const forward = (signal) => {
       if (!child?.pid || state.stopping) return;
       // A Ctrl-C at the terminal already reached the command, so it is not sent again; a shell
       // chain is still waited for.
       const resend = !(signal === "SIGINT" && platform !== "win32" && foreground());
       if (shell) {
-        cleanup ??= cancelShell(child, resend ? signal : null);
+        cleanup ??= cancelShell(child, resend ? signal : null, recorded);
         return;
       }
       if (!resend) return;
@@ -299,6 +362,7 @@ export async function runAwake(
     child = spawnCommand(command, args, {
       stdio: ["inherit", "inherit", "inherit", ...extra],
     });
+    if (shell && child.pid) recorded = recordTree(child);
     const held =
       hold && child.pid
         ? holdLimit(child, new Promise((resolve) => child.on("close", resolve)), hold, state)
diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
index a6746a22c..5af5691f5 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
@@ -2256,6 +2256,71 @@ test(
   },
 );
 
+test(
+  "waits for a worker whose parent exits before ps answers",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
+      encoding: "utf8",
+    }).stdout.trim();
+    assert.ok(realPs, "the fixture needs a ps to slow down");
+    // The runner starts the worker and exits as soon as Ctrl-C reaches it, so the worker has lost
+    // its parent before a slow ps can list it.
+    const fixture = cancellationFixture(
+      t,
+      (worker, dir) => [
+        "--shell",
+        `${quote(process.execPath)} ${quote(join(dir, "runner.cjs"))} ${quote(worker)}; echo later > ${quote(join(dir, "later"))}`,
+      ],
+      (dir, env) => {
+        writeFileSync(
+          join(dir, "runner.cjs"),
+          `
+          const fs = require("node:fs");
+          const path = require("node:path");
+          const { spawn } = require("node:child_process");
+          process.on("SIGINT", () => process.exit(130));
+          spawn(process.execPath, [process.argv[2]], { stdio: "inherit" });
+          fs.writeFileSync(path.join(__dirname, "runner"), String(process.pid));
+          setInterval(() => {}, 100);
+        `,
+        );
+        // Only the wrapper under test gets this PATH; the test's own ps calls stay fast.
+        const bin = join(dir, "bin");
+        mkdirSync(bin);
+        writeFileSync(join(bin, "ps"), `#!/bin/sh\nsleep 0.35\nexec ${quote(realPs)} "$@"\n`, {
+          mode: 0o755,
+        });
+        env.PATH = `${bin}:${env.PATH}`;
+      },
+    );
+    await until(
+      () => existsSync(fixture.file("ready")) && existsSync(fixture.file("runner")),
+      "worker readiness",
+    );
+    const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
+    const runnerPid = Number(readFileSync(fixture.file("runner"), "utf8"));
+    // Time for the wrapper to have seen the worker while its parent was still there.
+    await delay(2000);
+    // As a terminal's Ctrl-C does, signal the whole process group at once.
+    fixture.killGroup("SIGINT");
+    await until(() => existsSync(fixture.file("cancelled")), "worker cancellation");
+    await until(() => !isRunning(runnerPid), "runner exit");
+    await delay(1500);
+    assert.equal(
+      isRunning(fixture.child.pid),
+      true,
+      "the wrapper returned before its worker finished",
+    );
+    writeFileSync(fixture.file("release"), "finish cleanup");
+    const [code] = await fixture.closed;
+    assert.equal(code, 130);
+    assert.equal(existsSync(fixture.file("finished")), true);
+    assert.equal(existsSync(fixture.file("later")), false);
+    assert.equal(isRunning(pid), false);
+  },
+);
+
 test("--hold-s and --grace-s need whole numbers", () => {
   for (const args of [
     ["--hold-s", "abc", "--", "true"],
@@ -2334,7 +2399,7 @@ test(
     child.kill("SIGTERM");
     const [code] = await closed;
     assert.equal(code, 143);
-    assert.throws(() => process.kill(pid, 0), { code: "ESRCH" });
+    assert.equal(isRunning(pid), false);
   },
 );
 
@@ -2354,7 +2419,7 @@ test(
     assert.equal(result.status, 0, result.stderr);
     const { pid, command, owner } = JSON.parse(result.stdout);
     assert.match(command, new RegExp("caffeinate -is -w " + owner));
-    assert.throws(() => process.kill(pid, 0), { code: "ESRCH" });
+    assert.equal(isRunning(pid), false);
   },
 );
 
diff --git a/dist/install/modules/core.js b/dist/install/modules/core.js
index 3bfda2260..6f1bfb36c 100644
--- a/dist/install/modules/core.js
+++ b/dist/install/modules/core.js
@@ -862,6 +862,8 @@ const SHIPPED_AWAKE_HASHES = [
     "a686bf75700f2ff54de2cedd3b7afc943774da40a68c243b9911bc435742f434",
     "0842c2e2789a1c77935655130de5b8cf253bfe0655407834f23a6abaaf1b0bb1",
     "0dce1b50638cd609183a871ed8d0d9e3d20c545073f0a32f18526d6f38b5b748",
+    "4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202",
+    "4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8",
 ];
 // The machine-lock script runs a command holding its own tests lock under
 // scripts/ci/bkit-test-awake.mjs --hold-s: write the template there when the file is missing,
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index d9ccc5bf8..d10ba586c 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -512,3 +512,5 @@
 {"schema":3,"ts":1798550906991,"firstTs":1798550906991,"updates":1,"kind":"failure","key":"debug-pass-with-no-tests-run","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md","https://github.com/cbartens/bkit/issues/980",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-debug.md"],"category":"agentic","severity":"HIGH","status":"TRIAGED","summary":"A debug run reads exit 0 as PASS even when the gate ran no tests, so a failure can be reported as fixed","description":".bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home.","remediation":"Report how many tests ran in bkit tests run, and do not route a debug run to PASS on zero."}
 {"schema":3,"ts":1798550906993,"firstTs":1798550906993,"updates":1,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
 {"schema":3,"ts":1798550906994,"firstTs":1798550906994,"updates":1,"kind":"failure","key":"ship-handover-posted-with-pending-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/workflows/bkit-ship.md"],"category":"agentic","severity":"LOW","status":"TRIAGED","summary":"Ship can post a failure handover that still holds PENDING placeholders","description":".bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it.","remediation":"Refuse a handover with PENDING text in bkit workflows fail."}
+{"schema":3,"ts":1798584004560,"firstTs":1798584004560,"updates":1,"kind":"failure","key":"script-tests-limits-and-gate-changed-run-by-no-full-check","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-worktree-setup"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399","scripts/ci/bkit-test-limits.test.mjs","scripts/gate/bkit-gate-changed.test.mjs","package.json"],"category":"testing","severity":"LOW","summary":"No full check runs bkit-test-limits.test.mjs or bkit-gate-changed.test.mjs","description":"The two node:test files scripts/ci/bkit-test-limits.test.mjs and scripts/gate/bkit-gate-changed.test.mjs match no Vitest include pattern, and no package.json script names them, so bkit:gate and bkit:gate:min pass without running them. Only a run that names the file, or a changed-files gate that selects it, runs them.","remediation":"Name both files in a package.json script that the full gate runs, as bkit:test:awake does for scripts/ci/bkit-test-awake.test.mjs.","status":"OPEN"}
+{"schema":3,"ts":1798585995550,"firstTs":1798585995550,"updates":1,"kind":"failure","key":"guardrails-test-name-filter-held-as-env-file-read","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/core/hooks/guardrails-tiers.js"],"category":"tooling","severity":"LOW","status":"OPEN","summary":"The guard holds a test run once as a secret-file read when its -t name filter contains .bkit/.env.","description":"pnpm bkit:test:file <file> -t \"… no .bkit/.env, BKIT_GH_TOKEN exported …\" is held once with 'this command reads … an env, secrets or private-key file'; the string is a test name, and the identical repeat runs.","remediation":"Do not read a test-runner name filter argument as a file path."}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index d51ad4aff..8d4d1908e 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -183,3 +183,6 @@
 {"schema":3,"ts":1798543908094,"firstTs":1798543908094,"updates":1,"kind":"knowledge","key":"codex-exec-cloud-stream-drops-while-task-runs-on","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365"],"status":"ACTIVE","summary":"codex exec --cloud can exit 1 with 'Cloud stream ended' after about five minutes while the cloud task goes on, so exit 1 does not mean that the task failed","rootCause":"The command line loses its connection to the cloud session; the session is not stopped.","remediation":"Run codex exec resume --cloud {thread} until it stops answering 'remote thread already has an active turn', and ask for the finished output. Do not start the work again."}
 {"schema":3,"ts":1798544252073,"firstTs":1798544252073,"updates":1,"kind":"knowledge","key":"cursor-cloud-agent-puts-its-own-node-and-gh-ahead-of-the-image","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".cursor/Dockerfile",".cursor/environment.json",".bkit/cloud.md"],"status":"ACTIVE","summary":"On a Cursor Cloud Agent, plain node is Cursor's own copy in /exec-daemon and not the version the Dockerfile installs in /usr/local/bin, and the Dockerfile's ENV PATH does not reach the agent","rootCause":"Cursor puts /exec-daemon ahead of /usr/local/bin in PATH. Agent shells search /home/ubuntu/.local/bin before it, because ~/.profile adds that folder. Hook commands start directly from Cursor's daemon and search /exec-daemon first. Cursor also replaces /usr/local/bin/gh with a link to its own gh.","remediation":"Link a tool that must win in agent shells into /home/ubuntu/.local/bin, as the last RUN of .cursor/Dockerfile does for node, npm and npx. Hook commands still run on Cursor's Node, so keep hook scripts working on that version. No environment variable names a Cursor cloud session, so the install command in .cursor/environment.json writes .bkit/.runtime-cursor for bkit runtime detect."}
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
+{"schema":3,"ts":1798585995217,"firstTs":1798585995217,"updates":1,"kind":"knowledge","key":"third-copy-fixture-of-a-shipped-script-trips-duplicate-signature-slop","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push","slop-scan.config.json","tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs"],"summary":"A byte-copy fixture of a shipped script is a third copy of its functions, which fails the slop delta on the script, its installed copy and the fixture.","rootCause":"structure.duplicate-function-signatures reports signatures that three files share; the template and the installed copy are two, and the fixture is the third.","remediation":"Plan the slop-scan.config.json ignores entry for the fixture as an approved sensitive-file change together with the fixture; a rule override on the fixture alone leaves the other two copies reported.","status":"ACTIVE"}
+{"schema":3,"ts":1798585995219,"firstTs":1798585995219,"updates":1,"kind":"knowledge","key":"ctrl-c-process-record-needs-own-group-and-tolerates-exited-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"summary":"A process-tree record taken around a Ctrl-C must run ps in its own process group and must keep a root that exited after ps listed it.","rootCause":"A terminal Ctrl-C signals the whole foreground group, which includes a ps in flight, and a slow ps result can arrive after the recorded command has exited.","remediation":"Spawn the record's ps detached, and add the root from the listing without requiring the command to still run when the result is applied.","status":"ACTIVE"}
+{"schema":3,"ts":1798585995220,"firstTs":1798585995220,"updates":1,"kind":"knowledge","key":"one-folder-of-path-links-breaks-the-claude-web-rm-stand-in","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts"],"summary":"A test that rebuilds PATH as one folder of links fails on Claude on the web, where a stand-in rm comes first on PATH.","rootCause":"The stand-in runs the next rm on PATH, which a single folder holding only the first rm does not have.","remediation":"Keep each PATH folder in its place and replace only the folder that holds the tool being hidden.","status":"ACTIVE"}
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
index da420c425..54c26d5db 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -688,6 +688,10 @@ Interrupted-review fixtures in `commands/workflow/steps.test.ts` exercise missin
 
 Direct test commands and package scripts use `scripts/ci/bkit-test-awake.mjs` as described in `.bkit/templates.md` § Local test sleep prevention. Wrap every test entry point and the complete gate chain. CI calls those same scripts. A raw runner command outside these entry points needs the wrapper too.
 
+As `root` on Linux, bkit's own test commands start without the `dac_override` and `dac_read_search` file-permission powers, through `scripts/ci/bkit-test-powers.mjs`, so tests that expect a permission refusal get one. Start Vitest through that script in any new command that runs it.
+
+The wrapper records a `--shell` chain's process tree from the start of the command, often in the first second and then about once a second, so cancellation also waits for a process whose parent has exited.
+
 When a shell cancellation's initial process lookup is unavailable, the wrapper retries once after 50 ms if its own shell remains live. Persistent lookup failure retains the shell-only fallback and reports bounded lookup status, signal, error code and stderr details. The cancellation fixture keeps the last 4096 characters of wrapper stderr and reports the wrapper's exit state and worker markers in failed wait assertions and failed cleanup diagnostics, so JUnit failure records retain the evidence.
 
 Keep the existing test timeouts. Keep the Mac's lid open; the assertion does not guarantee protection against lid closure or an explicit sleep request. The display may sleep normally.
diff --git a/package.json b/package.json
index 8a1faf725..6bc814cde 100644
--- a/package.json
+++ b/package.json
@@ -55,7 +55,7 @@
   "license": "MIT",
   "scripts": {
     "bkit:gate:format": "node scripts/ci/bkit-test-awake.mjs pnpm lint-staged",
-    "bkit:gate:min": "node scripts/ci/bkit-test-awake.mjs --shell \"pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta && vitest run .bkit/core/engine/audits/repo/ledger-integrity.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/templates/template-no-userpath.test.ts\"",
+    "bkit:gate:min": "node scripts/ci/bkit-test-awake.mjs --shell \"pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta && node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/audits/repo/ledger-integrity.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/templates/template-no-userpath.test.ts\"",
     "bkit:gate:static": "node scripts/ci/bkit-test-awake.mjs --shell \"pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta\"",
     "bkit:gate:static-unit": "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'",
     "bkit:gate:static-unit-integration": "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'",
@@ -64,7 +64,7 @@
     "bkit:deps:audit": "pnpm audit",
     "bkit:test:file": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs",
     "bkit:gate:changed": "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs",
-    "bkit:generate": "pnpm cli:sync && pnpm exec prettier --write --ignore-unknown .bkit/core .bkit/shared .bkit/templates .bkit/instructions.md && pnpm build || exit $?; rc=0; pnpm instructions:sync || rc=1; pnpm bkit upgrade || rc=1; ${BKIT_LOCK_WAIT_S:+env LOCAL_STACK_LOCK_WAIT_S=${LOCAL_STACK_LOCK_WAIT_S:-$BKIT_LOCK_WAIT_S}} vitest run .bkit/core/engine/render -u || rc=1; if command -v graphify >/dev/null 2>&1; then pnpm bkit:graph:refresh --worktree || rc=1; else echo \"[bkit] graphify missing — skipping the capability register (install graphify to rebuild docs/capabilities.md)\"; fi; exit $rc",
+    "bkit:generate": "pnpm cli:sync && pnpm exec prettier --write --ignore-unknown .bkit/core .bkit/shared .bkit/templates .bkit/instructions.md && pnpm build || exit $?; rc=0; pnpm instructions:sync || rc=1; pnpm bkit upgrade || rc=1; ${BKIT_LOCK_WAIT_S:+env LOCAL_STACK_LOCK_WAIT_S=${LOCAL_STACK_LOCK_WAIT_S:-$BKIT_LOCK_WAIT_S}} node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/render -u || rc=1; if command -v graphify >/dev/null 2>&1; then pnpm bkit:graph:refresh --worktree || rc=1; else echo \"[bkit] graphify missing — skipping the capability register (install graphify to rebuild docs/capabilities.md)\"; fi; exit $rc",
     "bkit:lint:file": "oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern",
     "bkit": "node dist/cli.js",
     "typecheck": "tsc --noEmit && pnpm bkit:typecheck:tests",
@@ -79,11 +79,11 @@
     "bkit:slop:delta": "bkit ci slop",
     "bkit:text:ceiling": "node scripts/gate/bkit-text-ceiling.mjs",
     "bkit:lint:workflows": "bash -c 'if command -v actionlint >/dev/null 2>&1; then actionlint; else echo \"[bkit] actionlint missing — skipping workflow lint (install actionlint to enable)\"; fi'",
-    "test": "node scripts/ci/bkit-test-awake.mjs vitest run",
+    "test": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-powers.mjs vitest run",
     "harvest": "tsx scripts/harvest/bkit-harvest.mjs",
     "test:harvest": "node scripts/ci/bkit-test-awake.mjs tsx scripts/harvest/bkit-harvest.test.mjs",
-    "test:integration": "node scripts/ci/bkit-test-awake.mjs vitest run integration.test",
-    "test:coverage:unit": "node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'",
+    "test:integration": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-powers.mjs vitest run integration.test",
+    "test:coverage:unit": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-powers.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'",
     "bkit:test:bats": "node scripts/ci/bkit-test-awake.mjs --shell 'pnpm exec bats ${BKIT_TEST_REPORT_DIR:+--report-formatter junit --output \"$BKIT_TEST_REPORT_DIR\"} tests/shell/*.bats'",
     "build": "tsc && chmod +x dist/cli.js",
     "bkit:check:dist": "node scripts/gate/bkit-check-dist.mjs",
@@ -102,7 +102,7 @@
     "instructions:sync": "tsx .bkit/core/engine/tools/instructions.ts --write",
     "cli:sync": "tsx .bkit/core/engine/tools/cli-doc.ts --write",
     "prepare": "husky",
-    "bkit:test:awake": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-awake.test.mjs"
+    "bkit:test:awake": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-powers.test.mjs"
   },
   "devDependencies": {
     "@types/node": "24.19.5",
diff --git a/scripts/ci/bkit-test-awake.mjs b/scripts/ci/bkit-test-awake.mjs
index 767f46df5..4a645f345 100644
--- a/scripts/ci/bkit-test-awake.mjs
+++ b/scripts/ci/bkit-test-awake.mjs
@@ -22,16 +22,25 @@ function psBinary() {
   return "/bin/ps";
 }
 
+const TABLE_ARGS = ["-A", "-o", "pid=", "-o", "ppid=", "-o", "stat=", "-o", "lstart="];
+
+/** The running processes in `ps` output, by pid, each with its parent and start time. */
+function parseTable(stdout) {
+  const processes = new Map();
+  for (const row of stdout.split("\n")) {
+    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
+    if (!match || match[3].startsWith("Z")) continue;
+    processes.set(Number(match[1]), { parent: Number(match[2]), started: match[4] });
+  }
+  return processes;
+}
+
 function processTable(onFailure = () => {}) {
-  const result = spawnSync(
-    psBinary(),
-    ["-A", "-o", "pid=", "-o", "ppid=", "-o", "stat=", "-o", "lstart="],
-    {
-      encoding: "utf8",
-      timeout: 1000,
-      env: { ...process.env, LC_ALL: "C" },
-    },
-  );
+  const result = spawnSync(psBinary(), TABLE_ARGS, {
+    encoding: "utf8",
+    timeout: 1000,
+    env: { ...process.env, LC_ALL: "C" },
+  });
   if (result.error || result.status !== 0) {
     const stderr = String(result.stderr ?? "")
       .trim()
@@ -41,13 +50,27 @@ function processTable(onFailure = () => {}) {
     );
     return null;
   }
-  const processes = new Map();
-  for (const row of result.stdout.split("\n")) {
-    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
-    if (!match || match[3].startsWith("Z")) continue;
-    processes.set(Number(match[1]), { parent: Number(match[2]), started: match[4] });
-  }
-  return processes;
+  return parseTable(result.stdout);
+}
+
+/**
+ * `processTable` without blocking the event loop; resolves null when `ps` fails. The `ps` runs in
+ * its own process group, so a Ctrl-C at the terminal does not end it.
+ */
+function readTable() {
+  return new Promise((resolve) => {
+    const ps = spawn(psBinary(), TABLE_ARGS, {
+      stdio: ["ignore", "pipe", "ignore"],
+      timeout: 1000,
+      detached: process.platform !== "win32",
+      env: { ...process.env, LC_ALL: "C" },
+    });
+    let stdout = "";
+    ps.stdout?.setEncoding("utf8");
+    ps.stdout?.on("data", (chunk) => (stdout += chunk));
+    ps.on("error", () => resolve(null));
+    ps.on("close", (code) => resolve(code === 0 ? parseTable(stdout) : null));
+  });
 }
 
 function collectDescendants(processes, tracked) {
@@ -63,6 +86,46 @@ function collectDescendants(processes, tracked) {
   } while (added);
 }
 
+/** Bring a tracked tree up to date: drop exited and reused pids, then add new descendants. */
+function updateTree(processes, tracked) {
+  for (const [pid, entry] of tracked) {
+    const current = processes.get(pid);
+    // A null entry is a command that no table has listed yet.
+    if (!current || (entry && current.started !== entry.started)) tracked.delete(pid);
+    else tracked.set(pid, current);
+  }
+  collectDescendants(processes, tracked);
+}
+
+/**
+ * Record `child`'s process tree while it runs, so a process whose parent exits stays known: often
+ * in the first second, then once a second. Resolves to the tree once a record in flight is in it.
+ */
+function recordTree(child) {
+  const tree = new Map();
+  const running = () => child.exitCode === null && child.signalCode === null;
+  const from = Date.now();
+  let pending;
+  const record = async () => {
+    while (running()) {
+      pending = readTable().then((processes) => {
+        if (!processes) return;
+        // The command may have exited since `ps` listed it; its descendants are still recorded.
+        if (!tree.has(child.pid) && processes.has(child.pid))
+          tree.set(child.pid, processes.get(child.pid));
+        updateTree(processes, tree);
+      });
+      await pending;
+      await delay(Date.now() - from < 1000 ? 100 : 1000, undefined, { ref: false });
+    }
+  };
+  record();
+  return async () => {
+    await pending;
+    return tree;
+  };
+}
+
 /** Whether `pid` still runs; a signal it cannot receive from us counts as running. */
 function alive(pid) {
   try {
@@ -96,8 +159,11 @@ function inTerminalForeground() {
   return result.status === 0 && tpgid > 0 && tpgid === pgid;
 }
 
-/** Send `signal` through a shell chain and wait for its descendants; a null signal only waits. */
-async function cancelShell(child, signal) {
+/**
+ * Send `signal` through a shell chain and wait for its descendants, those `recorded` holds too; a
+ * null signal only waits.
+ */
+async function cancelShell(child, signal, recorded) {
   const failures = [];
   const recordFailure = (detail) => failures.push(detail);
   let processes = processTable(recordFailure);
@@ -108,7 +174,16 @@ async function cancelShell(child, signal) {
     processes = processTable(recordFailure);
   }
   const root = processes?.get(child.pid);
-  if (!root) {
+  const tracked = new Map(root ? [[child.pid, root]] : []);
+  if (processes) {
+    // A recorded process counts while the same pid still has the same start time.
+    for (const [pid, entry] of await recorded()) {
+      const current = processes.get(pid);
+      if (current?.started === entry.started) tracked.set(pid, current);
+    }
+    collectDescendants(processes, tracked);
+  }
+  if (tracked.size === 0) {
     if (!processes)
       console.error(
         `bkit-test-awake: could not inspect shell commands; waiting for completion (${failures.join("; ")})`,
@@ -116,8 +191,6 @@ async function cancelShell(child, signal) {
     if (signal) child.kill(signal);
     return;
   }
-  const tracked = new Map([[child.pid, root]]);
-  collectDescendants(processes, tracked);
   const signalled = new Set();
   const signalProcess = (pid, entry) => {
     const identity = `${pid}:${entry.started}`;
@@ -141,12 +214,7 @@ async function cancelShell(child, signal) {
       inspectionReported = true;
       continue;
     }
-    for (const [pid, entry] of tracked) {
-      const current = processes.get(pid);
-      if (current?.started !== entry.started) tracked.delete(pid);
-      else tracked.set(pid, current);
-    }
-    collectDescendants(processes, tracked);
+    updateTree(processes, tracked);
     // An exited intermediary can leave a worker behind; cancel that orphan root.
     for (const [pid, entry] of tracked) {
       if (entry.parent === child.pid || !tracked.has(entry.parent)) signalProcess(pid, entry);
@@ -180,13 +248,7 @@ async function holdLimit(child, closing, { holdS, graceS, stoppedFile }, state)
       return;
     }
     const processes = processTable();
-    if (!processes) return;
-    for (const [pid, entry] of tracked) {
-      const current = processes.get(pid);
-      if (!current || (entry && current.started !== entry.started)) tracked.delete(pid);
-      else tracked.set(pid, current);
-    }
-    collectDescendants(processes, tracked);
+    if (processes) updateTree(processes, tracked);
   };
   const end = Date.now() + holdS * 1000;
   while (!closed && Date.now() < end) {
@@ -273,13 +335,14 @@ export async function runAwake(
     let child;
     const state = { stopping: false };
     let cleanup;
+    let recorded;
     const forward = (signal) => {
       if (!child?.pid || state.stopping) return;
       // A Ctrl-C at the terminal already reached the command, so it is not sent again; a shell
       // chain is still waited for.
       const resend = !(signal === "SIGINT" && platform !== "win32" && foreground());
       if (shell) {
-        cleanup ??= cancelShell(child, resend ? signal : null);
+        cleanup ??= cancelShell(child, resend ? signal : null, recorded);
         return;
       }
       if (!resend) return;
@@ -299,6 +362,7 @@ export async function runAwake(
     child = spawnCommand(command, args, {
       stdio: ["inherit", "inherit", "inherit", ...extra],
     });
+    if (shell && child.pid) recorded = recordTree(child);
     const held =
       hold && child.pid
         ? holdLimit(child, new Promise((resolve) => child.on("close", resolve)), hold, state)
diff --git a/scripts/ci/bkit-test-awake.test.mjs b/scripts/ci/bkit-test-awake.test.mjs
index a6746a22c..5af5691f5 100644
--- a/scripts/ci/bkit-test-awake.test.mjs
+++ b/scripts/ci/bkit-test-awake.test.mjs
@@ -2256,6 +2256,71 @@ test(
   },
 );
 
+test(
+  "waits for a worker whose parent exits before ps answers",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
+      encoding: "utf8",
+    }).stdout.trim();
+    assert.ok(realPs, "the fixture needs a ps to slow down");
+    // The runner starts the worker and exits as soon as Ctrl-C reaches it, so the worker has lost
+    // its parent before a slow ps can list it.
+    const fixture = cancellationFixture(
+      t,
+      (worker, dir) => [
+        "--shell",
+        `${quote(process.execPath)} ${quote(join(dir, "runner.cjs"))} ${quote(worker)}; echo later > ${quote(join(dir, "later"))}`,
+      ],
+      (dir, env) => {
+        writeFileSync(
+          join(dir, "runner.cjs"),
+          `
+          const fs = require("node:fs");
+          const path = require("node:path");
+          const { spawn } = require("node:child_process");
+          process.on("SIGINT", () => process.exit(130));
+          spawn(process.execPath, [process.argv[2]], { stdio: "inherit" });
+          fs.writeFileSync(path.join(__dirname, "runner"), String(process.pid));
+          setInterval(() => {}, 100);
+        `,
+        );
+        // Only the wrapper under test gets this PATH; the test's own ps calls stay fast.
+        const bin = join(dir, "bin");
+        mkdirSync(bin);
+        writeFileSync(join(bin, "ps"), `#!/bin/sh\nsleep 0.35\nexec ${quote(realPs)} "$@"\n`, {
+          mode: 0o755,
+        });
+        env.PATH = `${bin}:${env.PATH}`;
+      },
+    );
+    await until(
+      () => existsSync(fixture.file("ready")) && existsSync(fixture.file("runner")),
+      "worker readiness",
+    );
+    const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
+    const runnerPid = Number(readFileSync(fixture.file("runner"), "utf8"));
+    // Time for the wrapper to have seen the worker while its parent was still there.
+    await delay(2000);
+    // As a terminal's Ctrl-C does, signal the whole process group at once.
+    fixture.killGroup("SIGINT");
+    await until(() => existsSync(fixture.file("cancelled")), "worker cancellation");
+    await until(() => !isRunning(runnerPid), "runner exit");
+    await delay(1500);
+    assert.equal(
+      isRunning(fixture.child.pid),
+      true,
+      "the wrapper returned before its worker finished",
+    );
+    writeFileSync(fixture.file("release"), "finish cleanup");
+    const [code] = await fixture.closed;
+    assert.equal(code, 130);
+    assert.equal(existsSync(fixture.file("finished")), true);
+    assert.equal(existsSync(fixture.file("later")), false);
+    assert.equal(isRunning(pid), false);
+  },
+);
+
 test("--hold-s and --grace-s need whole numbers", () => {
   for (const args of [
     ["--hold-s", "abc", "--", "true"],
@@ -2334,7 +2399,7 @@ test(
     child.kill("SIGTERM");
     const [code] = await closed;
     assert.equal(code, 143);
-    assert.throws(() => process.kill(pid, 0), { code: "ESRCH" });
+    assert.equal(isRunning(pid), false);
   },
 );
 
@@ -2354,7 +2419,7 @@ test(
     assert.equal(result.status, 0, result.stderr);
     const { pid, command, owner } = JSON.parse(result.stdout);
     assert.match(command, new RegExp("caffeinate -is -w " + owner));
-    assert.throws(() => process.kill(pid, 0), { code: "ESRCH" });
+    assert.equal(isRunning(pid), false);
   },
 );
 
diff --git a/scripts/ci/bkit-test-file.mjs b/scripts/ci/bkit-test-file.mjs
index b5711c94a..8a0736566 100644
--- a/scripts/ci/bkit-test-file.mjs
+++ b/scripts/ci/bkit-test-file.mjs
@@ -15,6 +15,7 @@ import path from "node:path";
 import { fileURLToPath } from "node:url";
 
 import { batsTestTimeoutSeconds, nodeTestLimitArgs } from "./bkit-test-limits.mjs";
+import { startCommand } from "./bkit-test-powers.mjs";
 
 const ROOT = path.resolve(import.meta.dirname, "..", "..");
 const bin = (name) => path.join(ROOT, "node_modules", ".bin", name);
@@ -96,10 +97,11 @@ function runCli() {
     process.exit(2);
   }
   const spec = runnerCommand(kinds[0], files, { report: process.env.BKIT_TEST_REPORT || "" });
-  const res = spawnSync(spec.cmd, spec.args, { stdio: "inherit", env: spec.env });
+  const { cmd, args } = kinds[0] === "vitest" ? startCommand(spec.cmd, spec.args) : spec;
+  const res = spawnSync(cmd, args, { stdio: "inherit", env: spec.env });
   spec.finish?.();
   if (res.error) {
-    console.error(`bkit:test:file: ${spec.cmd} could not run — ${res.error.message}`);
+    console.error(`bkit:test:file: ${cmd} could not run — ${res.error.message}`);
     process.exit(127);
   }
   process.exit(res.status ?? 1);
diff --git a/scripts/ci/bkit-test-powers.mjs b/scripts/ci/bkit-test-powers.mjs
new file mode 100644
index 000000000..d2c1fe22c
--- /dev/null
+++ b/scripts/ci/bkit-test-powers.mjs
@@ -0,0 +1,47 @@
+#!/usr/bin/env node
+// bkit's own checkout only; never shipped (not in dist, .bkit/core, .bkit/shared or .bkit/templates).
+/**
+ * bkit-test-powers.mjs — starts bkit's own tests without `root`'s two file-permission powers, so
+ * that a test which makes a file unreadable or a folder read-only sees the refusal it expects.
+ *   node scripts/ci/bkit-test-powers.mjs <command> [args...]
+ * On Linux, as `root`, with `setpriv` on PATH, the command starts under `setpriv`; everywhere else
+ * it starts unchanged. Exit: the command's exit code; 2 = no command named.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import { fileURLToPath } from "node:url";
+
+const DROPPED = "-dac_override,-dac_read_search";
+
+const onPath = (name) =>
+  (process.env.PATH ?? "").split(path.delimiter).some((dir) => {
+    const stat = fs.statSync(path.join(dir || ".", name), { throwIfNoEntry: false });
+    return Boolean(stat?.isFile() && stat.mode & 0o111);
+  });
+
+const thisSystem = () => ({
+  platform: process.platform,
+  uid: process.getuid?.(),
+  hasSetpriv: onPath("setpriv"),
+});
+
+/** The `{ cmd, args }` that starts `cmd` with `args` on `system`. */
+export function startCommand(cmd, args, system = thisSystem()) {
+  if (system.platform !== "linux" || system.uid !== 0 || !system.hasSetpriv) return { cmd, args };
+  return {
+    cmd: "setpriv",
+    args: [`--inh-caps=${DROPPED}`, `--bounding-set=${DROPPED}`, cmd, ...args],
+  };
+}
+
+if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+  const [command, ...commandArgs] = process.argv.slice(2);
+  if (!command) {
+    console.error("bkit-test-powers: name a command to run");
+    process.exit(2);
+  }
+  const { runAwake } = await import("./bkit-test-awake.mjs");
+  const { cmd, args } = startCommand(command, commandArgs);
+  process.exitCode = await runAwake(cmd, args);
+}
diff --git a/scripts/ci/bkit-test-powers.test.mjs b/scripts/ci/bkit-test-powers.test.mjs
new file mode 100644
index 000000000..baace8ac7
--- /dev/null
+++ b/scripts/ci/bkit-test-powers.test.mjs
@@ -0,0 +1,38 @@
+// bkit's own checkout only; never shipped (not in dist, .bkit/core, .bkit/shared or .bkit/templates).
+// Each test imports the script itself, so a missing script fails the named test.
+
+import assert from "node:assert/strict";
+import { test } from "node:test";
+
+const args = ["run", "a file.test.ts"];
+
+test("starts the tests without the file-permission powers when it runs as root on Linux", async () => {
+  const { startCommand } = await import("./bkit-test-powers.mjs");
+
+  assert.deepEqual(startCommand("vitest", args, { platform: "linux", uid: 0, hasSetpriv: true }), {
+    cmd: "setpriv",
+    args: [
+      "--inh-caps=-dac_override,-dac_read_search",
+      "--bounding-set=-dac_override,-dac_read_search",
+      "vitest",
+      ...args,
+    ],
+  });
+});
+
+test("leaves the command unchanged for any other user or system", async () => {
+  const { startCommand } = await import("./bkit-test-powers.mjs");
+
+  for (const system of [
+    { platform: "linux", uid: 1000, hasSetpriv: true },
+    { platform: "linux", uid: 0, hasSetpriv: false },
+    { platform: "darwin", uid: 0, hasSetpriv: true },
+    { platform: "win32", uid: undefined, hasSetpriv: false },
+  ]) {
+    assert.deepEqual(
+      startCommand("vitest", args, system),
+      { cmd: "vitest", args },
+      JSON.stringify(system),
+    );
+  }
+});
diff --git a/scripts/gate/bkit-gate-changed.mjs b/scripts/gate/bkit-gate-changed.mjs
index 8d1406bfe..36b655c94 100644
--- a/scripts/gate/bkit-gate-changed.mjs
+++ b/scripts/gate/bkit-gate-changed.mjs
@@ -29,6 +29,7 @@ import path from "node:path";
 import { fileURLToPath } from "node:url";
 
 import { kindOf, runnerCommand } from "../ci/bkit-test-file.mjs";
+import { startCommand } from "../ci/bkit-test-powers.mjs";
 
 const ROOT = path.resolve(import.meta.dirname, "..", "..");
 const bin = (name) => path.join(ROOT, "node_modules", ".bin", name);
@@ -321,7 +322,8 @@ export function namedCeilingTarget(plan, reportError = console.error) {
 
 function run(stage, cmd, args, env = process.env) {
   console.log(`\n[bkit:gate:changed] ${stage}: ${[path.basename(cmd), ...args].join(" ")}`);
-  const res = spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit", env });
+  const start = cmd === bin("vitest") ? startCommand(cmd, args) : { cmd, args };
+  const res = spawnSync(start.cmd, start.args, { cwd: ROOT, stdio: "inherit", env });
   if (res.error) {
     console.error(`[bkit:gate:changed] ${stage}: ${cmd} could not run — ${res.error.message}`);
     return 1;
diff --git a/scripts/gate/bkit-gate-changed.test.mjs b/scripts/gate/bkit-gate-changed.test.mjs
index ddb9b6c29..6a0748ac0 100644
--- a/scripts/gate/bkit-gate-changed.test.mjs
+++ b/scripts/gate/bkit-gate-changed.test.mjs
@@ -60,6 +60,7 @@ function mechanicalGateFixture(t, { graphify = true } = {}) {
     "scripts/gate/bkit-gate-changed.mjs",
     "scripts/ci/bkit-test-file.mjs",
     "scripts/ci/bkit-test-limits.mjs",
+    "scripts/ci/bkit-test-powers.mjs",
     "vitest.timeout-budget.ts",
     "scripts/prettier/bkit-insert-ignore.mjs",
   ]) {
diff --git a/tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs b/tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs
new file mode 100644
index 000000000..767f46df5
--- /dev/null
+++ b/tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs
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
