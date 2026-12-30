diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index 27226877f..4fd533a4b 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -224,7 +224,7 @@ Copy `.bkit/templates/scripts/ci/bkit-test-awake.mjs` and its adjacent test into
 
 Keep each script's existing runner flags and report settings when adding the prefix. Run the wrapper's tests with `node --test scripts/ci/bkit-test-awake.test.mjs`. For a direct runner invocation, use `node scripts/ci/bkit-test-awake.mjs pnpm exec vitest run path/to/example.test.ts`.
 
-On macOS, the wrapper holds `caffeinate -is -w` against its own process and releases it when the command exits. It forwards cancellation to the command and retains the caller's process group so external hard timeouts still reach the tests. POSIX `--shell` chains stop after cancellation and wait for descendant cleanup. Signals reach command owners first; surviving orphan roots receive cancellation after their owner exits. Live owners retain responsibility for their descendants and machine-lock lifetime. A command that starts cleanup children during cancellation must wait for them before exiting. If process inspection is unavailable, the wrapper reports that limitation and waits for foreground completion or a successful cleanup inspection. Linux and Windows do not require `caffeinate`. Test timeouts are unchanged. A Ctrl-C at the terminal already reaches the command, so the wrapper does not send INT again, but a `--shell` chain still waits for descendant cleanup. After that Ctrl-C, a process that is left over because its parent has exited has 5 seconds to end by itself, and then gets one `SIGTERM`. `--hold-s <N> [--grace-s <G>] [--stopped-file <P>] [--pass-fds <A,B>] --` before the command is the machine lock's hold limit (§ Machine lock): after N seconds the wrapper stops the command and every process under it and exits 124. `--stopped-file` names a file the wrapper creates as that stop starts, so a caller can tell it from the command's own 124. `--pass-fds` hands the command the listed open descriptors above 2, which it otherwise does not receive. Leave it to the lock script; a test script does not pass it. Keep the lid open; `.bkit/workflows.md` § Test and release mechanics describes the limits.
+On macOS, the wrapper holds `caffeinate -is -w` against its own process and releases it when the command exits. It forwards cancellation to the command and retains the caller's process group so external hard timeouts still reach the tests. POSIX `--shell` chains stop after cancellation and wait for descendant cleanup. Signals reach command owners first; surviving orphan roots receive cancellation after their owner exits. Live owners retain responsibility for their descendants and machine-lock lifetime. A command that starts cleanup children during cancellation must wait for them before exiting. If process inspection is unavailable, the wrapper reports that limitation and waits for foreground completion or a successful cleanup inspection. Linux and Windows do not require `caffeinate`. Test timeouts are unchanged. A Ctrl-C at the terminal already reaches the command, so the wrapper does not send INT again, but a `--shell` chain still waits for descendant cleanup. `--hold-s <N> [--grace-s <G>] [--stopped-file <P>] [--pass-fds <A,B>] --` before the command is the machine lock's hold limit (§ Machine lock): after N seconds the wrapper stops the command and every process under it and exits 124. `--stopped-file` names a file the wrapper creates as that stop starts, so a caller can tell it from the command's own 124. `--pass-fds` hands the command the listed open descriptors above 2, which it otherwise does not receive. Leave it to the lock script; a test script does not pass it. Keep the lid open; `.bkit/workflows.md` § Test and release mechanics describes the limits.
 
 `bkit tests` already protects the commands it launches using the packaged wrapper. Adopt this template for direct scripts and hooks. Existing consumer-owned scripts are not rewritten on upgrade.
 
diff --git a/.bkit/core/engine/install/modules/core.integration.test.ts b/.bkit/core/engine/install/modules/core.integration.test.ts
index 8c3a09b35..0619210e0 100644
--- a/.bkit/core/engine/install/modules/core.integration.test.ts
+++ b/.bkit/core/engine/install/modules/core.integration.test.ts
@@ -350,20 +350,6 @@ describe("machine-lock copy migration", () => {
     expect(migrateAwake().writes).toEqual([]);
   });
 
-  it("replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once", () => {
-    const previousAwake = fs.readFileSync(
-      path.join(getPkgRoot(), "tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt"),
-    );
-    seed();
-    fs.writeFileSync(awake, previousAwake);
-    const dry = migrateAwake(true);
-    expect(fs.readFileSync(awake)).toEqual(previousAwake);
-    expect(dry.writes).toEqual([{ path: awake, action: "update", unhashed: true }]);
-    expect(migrateAwake()).toEqual(dry);
-    expect(fs.readFileSync(awake)).toEqual(currentAwake);
-    expect(migrateAwake().writes).toEqual([]);
-  });
-
   it("an edited bkit-test-awake.mjs without --hold-s is left alone, warning that tests-lock runs are refused with exit 73", () => {
     seed(currentLock);
     const custom = Buffer.concat([shippedAwake, Buffer.from("\n// consumer customization\n")]);
diff --git a/.bkit/core/engine/install/modules/core.ts b/.bkit/core/engine/install/modules/core.ts
index 774151d32..c5923cd0c 100644
--- a/.bkit/core/engine/install/modules/core.ts
+++ b/.bkit/core/engine/install/modules/core.ts
@@ -1038,7 +1038,6 @@ const SHIPPED_AWAKE_HASHES: readonly string[] = [
   "0842c2e2789a1c77935655130de5b8cf253bfe0655407834f23a6abaaf1b0bb1",
   "0dce1b50638cd609183a871ed8d0d9e3d20c545073f0a32f18526d6f38b5b748",
   "4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202",
-  "4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8",
 ];
 
 // The machine-lock script runs a command holding its own tests lock under
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index d7063464c..6342d0719 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -16,3 +16,5 @@
 {"schema":3,"ts":1798603794896,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":12,"lastConfirmed":1798603794896}
 {"schema":3,"ts":1798604120683,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":13,"lastConfirmed":1798604120683}
 {"schema":3,"ts":1798605699961,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":14,"lastConfirmed":1798605699961}
+{"schema":3,"ts":1798606511583,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":15,"lastConfirmed":1798606511583}
+{"schema":3,"ts":1798607719895,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":16,"lastConfirmed":1798607719895}
diff --git a/.bkit/templates.md b/.bkit/templates.md
index 2d7b47980..8a9aff424 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -224,7 +224,7 @@ Copy `.bkit/templates/scripts/ci/bkit-test-awake.mjs` and its adjacent test into
 
 Keep each script's existing runner flags and report settings when adding the prefix. Run the wrapper's tests with `node --test scripts/ci/bkit-test-awake.test.mjs`. For a direct runner invocation, use `node scripts/ci/bkit-test-awake.mjs pnpm exec vitest run path/to/example.test.ts`.
 
-On macOS, the wrapper holds `caffeinate -is -w` against its own process and releases it when the command exits. It forwards cancellation to the command and retains the caller's process group so external hard timeouts still reach the tests. POSIX `--shell` chains stop after cancellation and wait for descendant cleanup. Signals reach command owners first; surviving orphan roots receive cancellation after their owner exits. Live owners retain responsibility for their descendants and machine-lock lifetime. A command that starts cleanup children during cancellation must wait for them before exiting. If process inspection is unavailable, the wrapper reports that limitation and waits for foreground completion or a successful cleanup inspection. Linux and Windows do not require `caffeinate`. Test timeouts are unchanged. A Ctrl-C at the terminal already reaches the command, so the wrapper does not send INT again, but a `--shell` chain still waits for descendant cleanup. After that Ctrl-C, a process that is left over because its parent has exited has 5 seconds to end by itself, and then gets one `SIGTERM`. `--hold-s <N> [--grace-s <G>] [--stopped-file <P>] [--pass-fds <A,B>] --` before the command is the machine lock's hold limit (§ Machine lock): after N seconds the wrapper stops the command and every process under it and exits 124. `--stopped-file` names a file the wrapper creates as that stop starts, so a caller can tell it from the command's own 124. `--pass-fds` hands the command the listed open descriptors above 2, which it otherwise does not receive. Leave it to the lock script; a test script does not pass it. Keep the lid open; `.bkit/workflows.md` § Test and release mechanics describes the limits.
+On macOS, the wrapper holds `caffeinate -is -w` against its own process and releases it when the command exits. It forwards cancellation to the command and retains the caller's process group so external hard timeouts still reach the tests. POSIX `--shell` chains stop after cancellation and wait for descendant cleanup. Signals reach command owners first; surviving orphan roots receive cancellation after their owner exits. Live owners retain responsibility for their descendants and machine-lock lifetime. A command that starts cleanup children during cancellation must wait for them before exiting. If process inspection is unavailable, the wrapper reports that limitation and waits for foreground completion or a successful cleanup inspection. Linux and Windows do not require `caffeinate`. Test timeouts are unchanged. A Ctrl-C at the terminal already reaches the command, so the wrapper does not send INT again, but a `--shell` chain still waits for descendant cleanup. `--hold-s <N> [--grace-s <G>] [--stopped-file <P>] [--pass-fds <A,B>] --` before the command is the machine lock's hold limit (§ Machine lock): after N seconds the wrapper stops the command and every process under it and exits 124. `--stopped-file` names a file the wrapper creates as that stop starts, so a caller can tell it from the command's own 124. `--pass-fds` hands the command the listed open descriptors above 2, which it otherwise does not receive. Leave it to the lock script; a test script does not pass it. Keep the lid open; `.bkit/workflows.md` § Test and release mechanics describes the limits.
 
 `bkit tests` already protects the commands it launches using the packaged wrapper. Adopt this template for direct scripts and hooks. Existing consumer-owned scripts are not rewritten on upgrade.
 
diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.mjs
index c8fd2d707..767f46df5 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.mjs
@@ -16,37 +16,22 @@ import { pathToFileURL } from "node:url";
 function psBinary() {
   for (const dir of (process.env.PATH ?? "").split(":")) {
     const candidate = join(dir || ".", "ps");
-    // `existsSync` is false for a folder that refuses the lookup, where `statSync` throws.
-    if (!existsSync(candidate)) continue;
     const stat = statSync(candidate, { throwIfNoEntry: false });
     if (stat?.isFile() && (stat.mode & 0o111) !== 0) return candidate;
   }
   return "/bin/ps";
 }
 
-/** How long a leftover process has to end by itself after a Ctrl-C at a terminal. */
-const LEFTOVER_MS = 5000;
-
-const TABLE_ARGS = "-A -o pid= -o ppid= -o pgid= -o stat= -o lstart=".split(" ");
-
-/** The running processes in `ps` output, by pid, each with its parent, group and start time. */
-function parseTable(stdout) {
-  const processes = new Map();
-  for (const row of stdout.split("\n")) {
-    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
-    if (!match || match[4].startsWith("Z")) continue;
-    const [, pid, parent, group, , started] = match;
-    processes.set(Number(pid), { parent: Number(parent), group: Number(group), started });
-  }
-  return processes;
-}
-
 function processTable(onFailure = () => {}) {
-  const result = spawnSync(psBinary(), TABLE_ARGS, {
-    encoding: "utf8",
-    timeout: 1000,
-    env: { ...process.env, LC_ALL: "C" },
-  });
+  const result = spawnSync(
+    psBinary(),
+    ["-A", "-o", "pid=", "-o", "ppid=", "-o", "stat=", "-o", "lstart="],
+    {
+      encoding: "utf8",
+      timeout: 1000,
+      env: { ...process.env, LC_ALL: "C" },
+    },
+  );
   if (result.error || result.status !== 0) {
     const stderr = String(result.stderr ?? "")
       .trim()
@@ -56,27 +41,13 @@ function processTable(onFailure = () => {}) {
     );
     return null;
   }
-  return parseTable(result.stdout);
-}
-
-/**
- * `processTable` without blocking the event loop; resolves null on any error. The `ps` runs in its
- * own process group, so a Ctrl-C at the terminal does not end it.
- */
-function readTable() {
-  return new Promise((resolve) => {
-    const ps = spawn(psBinary(), TABLE_ARGS, {
-      stdio: ["ignore", "pipe", "ignore"],
-      timeout: 1000,
-      detached: process.platform !== "win32",
-      env: { ...process.env, LC_ALL: "C" },
-    });
-    let stdout = "";
-    ps.stdout?.setEncoding("utf8");
-    ps.stdout?.on("data", (chunk) => (stdout += chunk));
-    ps.on("error", () => resolve(null));
-    ps.on("close", (code) => resolve(code === 0 ? parseTable(stdout) : null));
-  }).catch(() => null);
+  const processes = new Map();
+  for (const row of result.stdout.split("\n")) {
+    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
+    if (!match || match[3].startsWith("Z")) continue;
+    processes.set(Number(match[1]), { parent: Number(match[2]), started: match[4] });
+  }
+  return processes;
 }
 
 function collectDescendants(processes, tracked) {
@@ -92,46 +63,6 @@ function collectDescendants(processes, tracked) {
   } while (added);
 }
 
-/** Bring a tracked tree up to date: drop exited and reused pids, then add new descendants. */
-function updateTree(processes, tracked) {
-  for (const [pid, entry] of tracked) {
-    const current = processes.get(pid);
-    // A null entry is a command that no table has listed yet.
-    if (!current || (entry && current.started !== entry.started)) tracked.delete(pid);
-    else tracked.set(pid, current);
-  }
-  collectDescendants(processes, tracked);
-}
-
-/**
- * Record `child`'s process tree while it runs, so a process whose parent exits stays known: often
- * in the first second, then once a second. Resolves, once a record in flight is in it, to the tree.
- */
-function recordTree(child) {
-  const tree = new Map();
-  const running = () => child.exitCode === null && child.signalCode === null;
-  const from = Date.now();
-  let pending;
-  const record = async () => {
-    while (running()) {
-      pending = readTable().then((processes) => {
-        if (!processes) return;
-        // The command may have exited since `ps` listed it; its descendants are still recorded.
-        if (!tree.has(child.pid) && processes.has(child.pid))
-          tree.set(child.pid, processes.get(child.pid));
-        updateTree(processes, tree);
-      });
-      await pending;
-      await delay(Date.now() - from < 1000 ? 100 : 1000, undefined, { ref: false });
-    }
-  };
-  record();
-  return async () => {
-    await pending;
-    return tree;
-  };
-}
-
 /** Whether `pid` still runs; a signal it cannot receive from us counts as running. */
 function alive(pid) {
   try {
@@ -165,18 +96,8 @@ function inTerminalForeground() {
   return result.status === 0 && tpgid > 0 && tpgid === pgid;
 }
 
-/**
- * Cancel a shell chain and wait for its descendants, those `recorded` holds too. `signal` goes to
- * the shell, to its children and to each process whose parent has exited; a command that still runs
- * answers for its own descendants. A process that the chain left in the background counts as well,
- * even after its parent has exited.
- *
- * With `atTerminal`, a Ctrl-C has already reached the wrapper's process group, so `signal` is not
- * sent there. A process whose parent has exited, other than the shell itself, is a leftover
- * process: it has 5 seconds to end by itself, then gets one TERM. A process that ignores TERM is
- * still waited for.
- */
-async function cancelShell(child, signal, recorded, atTerminal) {
+/** Send `signal` through a shell chain and wait for its descendants; a null signal only waits. */
+async function cancelShell(child, signal) {
   const failures = [];
   const recordFailure = (detail) => failures.push(detail);
   let processes = processTable(recordFailure);
@@ -187,37 +108,27 @@ async function cancelShell(child, signal, recorded, atTerminal) {
     processes = processTable(recordFailure);
   }
   const root = processes?.get(child.pid);
-  const tracked = new Map(root ? [[child.pid, root]] : []);
-  if (processes) {
-    // A recorded process counts while the same pid still has the same start time.
-    for (const [pid, entry] of await recorded()) {
-      const current = processes.get(pid);
-      if (current?.started === entry.started) tracked.set(pid, current);
-    }
-    collectDescendants(processes, tracked);
-  }
-  if (tracked.size === 0) {
+  if (!root) {
     if (!processes)
       console.error(
         `bkit-test-awake: could not inspect shell commands; waiting for completion (${failures.join("; ")})`,
       );
-    if (!atTerminal) child.kill(signal);
+    if (signal) child.kill(signal);
     return;
   }
-  const reached = atTerminal ? processes?.get(process.pid)?.group : undefined;
+  const tracked = new Map([[child.pid, root]]);
+  collectDescendants(processes, tracked);
   const signalled = new Set();
-  const signalProcess = (pid, entry, sent = signal) => {
-    // The start time tells a process apart from a later one with the same pid.
-    const key = `${pid}:${entry.started}:${sent}`;
-    if (signalled.has(key)) return;
-    signalled.add(key);
-    if (sent !== signal || entry.group !== reached) signalPid(pid, sent);
+  const signalProcess = (pid, entry) => {
+    const identity = `${pid}:${entry.started}`;
+    if (signalled.has(identity)) return;
+    signalled.add(identity);
+    if (signal) signalPid(pid, signal);
   };
   // Live command owners retain responsibility for their descendants and locks.
   for (const [pid, entry] of tracked) {
     if (pid === child.pid || entry.parent === child.pid) signalProcess(pid, entry);
   }
-  const termAt = Date.now() + LEFTOVER_MS;
   let inspectionReported = false;
   while (tracked.size > 0) {
     await delay(50);
@@ -230,15 +141,15 @@ async function cancelShell(child, signal, recorded, atTerminal) {
       inspectionReported = true;
       continue;
     }
-    updateTree(processes, tracked);
-    // An exited intermediary can leave a worker behind; cancel that orphan root. After a Ctrl-C
-    // at a terminal it gets a TERM in place of the INT, which a shell's `&` job ignores, and
-    // that setting is inherited by what the job starts.
     for (const [pid, entry] of tracked) {
-      const orphan = !tracked.has(entry.parent);
-      if (atTerminal && orphan && pid !== child.pid) {
-        if (Date.now() >= termAt) signalProcess(pid, entry, "SIGTERM");
-      } else if (orphan || entry.parent === child.pid) signalProcess(pid, entry);
+      const current = processes.get(pid);
+      if (current?.started !== entry.started) tracked.delete(pid);
+      else tracked.set(pid, current);
+    }
+    collectDescendants(processes, tracked);
+    // An exited intermediary can leave a worker behind; cancel that orphan root.
+    for (const [pid, entry] of tracked) {
+      if (entry.parent === child.pid || !tracked.has(entry.parent)) signalProcess(pid, entry);
     }
   }
 }
@@ -269,7 +180,13 @@ async function holdLimit(child, closing, { holdS, graceS, stoppedFile }, state)
       return;
     }
     const processes = processTable();
-    if (processes) updateTree(processes, tracked);
+    if (!processes) return;
+    for (const [pid, entry] of tracked) {
+      const current = processes.get(pid);
+      if (!current || (entry && current.started !== entry.started)) tracked.delete(pid);
+      else tracked.set(pid, current);
+    }
+    collectDescendants(processes, tracked);
   };
   const end = Date.now() + holdS * 1000;
   while (!closed && Date.now() < end) {
@@ -356,17 +273,16 @@ export async function runAwake(
     let child;
     const state = { stopping: false };
     let cleanup;
-    let recorded;
     const forward = (signal) => {
       if (!child?.pid || state.stopping) return;
       // A Ctrl-C at the terminal already reached the command, so it is not sent again; a shell
-      // chain is still waited for, and `cancelShell` picks which of its processes get a signal.
-      const atTerminal = signal === "SIGINT" && platform !== "win32" && foreground();
+      // chain is still waited for.
+      const resend = !(signal === "SIGINT" && platform !== "win32" && foreground());
       if (shell) {
-        cleanup ??= cancelShell(child, signal, recorded, atTerminal);
+        cleanup ??= cancelShell(child, resend ? signal : null);
         return;
       }
-      if (atTerminal) return;
+      if (!resend) return;
       try {
         child.kill(signal);
       } catch (error) {
@@ -383,15 +299,11 @@ export async function runAwake(
     child = spawnCommand(command, args, {
       stdio: ["inherit", "inherit", "inherit", ...extra],
     });
-    if (shell && child.pid) recorded = recordTree(child);
     const held =
       hold && child.pid
         ? holdLimit(child, new Promise((resolve) => child.on("close", resolve)), hold, state)
         : Promise.resolve(false);
     const [code, signal] = await once(child, "close");
-    // An interrupted chain can close before this process has handled its own SIGINT, which is
-    // what starts the cancel.
-    if (shell && (code === 130 || signal === "SIGINT")) await delay(50);
     await cleanup;
     if (await held) return 124;
     return code ?? 128 + (constants.signals[signal] ?? 1);
diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
index 38ce5d26f..80606805d 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
@@ -4,14 +4,12 @@ import { AsyncLocalStorage } from "node:async_hooks";
 import { spawn, spawnSync as rawSpawnSync } from "node:child_process";
 import { once } from "node:events";
 import {
-  chmodSync,
   existsSync,
   mkdirSync,
   mkdtempSync as rawMkdtempSync,
   readdirSync,
   readFileSync,
   rmSync,
-  symlinkSync,
   writeFileSync,
 } from "node:fs";
 import { basename, join, resolve } from "node:path";
@@ -26,7 +24,6 @@ const NESTED_TEST_TIMEOUT_MS = 9500;
 const TEST_CONCURRENCY = 3;
 const WORKER_POOL_SIZE = 2;
 const FIXTURE_CONCURRENCY = 1;
-const TERMINAL_CONCURRENCY = 4;
 const rawProcessKill = process.kill.bind(process);
 
 function createScopeStore() {
@@ -794,7 +791,6 @@ function test(name, options, fn) {
     suiteScheduled = true;
     queueMicrotask(() => {
       const liveProcessTests = [];
-      const terminalTests = [];
       const workerPoolTests = [];
       const directTests = [];
       for (const entry of queuedTests) {
@@ -806,14 +802,11 @@ function test(name, options, fn) {
         const usesLiveProcesses =
           !blocksEventLoop &&
           (usesInProcessAwake ||
-            /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|terminalFixture|spawn)\b/.test(
+            /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|spawn)\b/.test(
               source,
             ));
         if (blocksEventLoop) {
           workerPoolTests.push(entry);
-        } else if (/\bterminalFixture\b/.test(source)) {
-          // Each has its own terminal and folder, and spends its time waiting.
-          terminalTests.push(entry);
         } else if (usesLiveProcesses) {
           liveProcessTests.push([entry, usesInProcessAwake]);
         } else {
@@ -853,13 +846,6 @@ function test(name, options, fn) {
             }
           });
         }
-        if (terminalTests.length > 0) {
-          describe("terminal", { concurrency: TERMINAL_CONCURRENCY }, () => {
-            for (const [entryName, entryOptions, entryFn] of terminalTests) {
-              rawTest(entryName, entryOptions, (t, ...rest) => runScopedTest(t, entryFn, rest));
-            }
-          });
-        }
         for (const [entryName, entryOptions, entryFn] of directTests) {
           rawTest(entryName, entryOptions, (t, ...rest) => runScopedTest(t, entryFn, rest));
         }
@@ -2271,817 +2257,132 @@ test(
 );
 
 test(
-  "waits for a worker whose parent exits before ps answers",
+  "a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back",
   { skip: process.platform === "win32", timeout: 12000 },
   async (t) => {
+    // `python3` gives a real pseudo-terminal on Linux and macOS alike.
+    if (rawSpawnSync("python3", ["-c", "import pty"]).status !== 0) {
+      t.skip(`no pseudo-terminal: python3 with pty is missing on ${process.platform}`);
+      return;
+    }
     const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
       encoding: "utf8",
     }).stdout.trim();
     assert.ok(realPs, "the fixture needs a ps to slow down");
-    // The runner starts the worker and exits as soon as Ctrl-C reaches it, so the worker has lost
-    // its parent before a slow ps can list it.
-    const fixture = cancellationFixture(
-      t,
-      (worker, dir) => [
-        "--shell",
-        `${quote(process.execPath)} ${quote(join(dir, "runner.cjs"))} ${quote(worker)}; echo later > ${quote(join(dir, "later"))}`,
-      ],
-      (dir, env) => {
-        writeFileSync(
-          join(dir, "runner.cjs"),
-          `
-          const fs = require("node:fs");
-          const path = require("node:path");
-          const { spawn } = require("node:child_process");
-          process.on("SIGINT", () => process.exit(130));
-          spawn(process.execPath, [process.argv[2]], { stdio: "inherit" });
-          fs.writeFileSync(path.join(__dirname, "runner"), String(process.pid));
-          setInterval(() => {}, 100);
-        `,
-        );
-        // Only the wrapper under test gets this PATH; the test's own ps calls stay fast.
-        const bin = join(dir, "bin");
-        mkdirSync(bin);
-        writeFileSync(join(bin, "ps"), `#!/bin/sh\nsleep 0.35\nexec ${quote(realPs)} "$@"\n`, {
-          mode: 0o755,
-        });
-        env.PATH = `${bin}:${env.PATH}`;
-      },
-    );
-    await until(
-      () => existsSync(fixture.file("ready")) && existsSync(fixture.file("runner")),
-      "worker readiness",
-    );
-    const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
-    const runnerPid = Number(readFileSync(fixture.file("runner"), "utf8"));
-    // Time for the wrapper to have seen the worker while its parent was still there.
-    await delay(2000);
-    // As a terminal's Ctrl-C does, signal the whole process group at once.
-    fixture.killGroup("SIGINT");
-    await until(() => existsSync(fixture.file("cancelled")), "worker cancellation");
-    await until(() => !isRunning(runnerPid), "runner exit");
-    await delay(1500);
-    assert.equal(
-      isRunning(fixture.child.pid),
-      true,
-      "the wrapper returned before its worker finished",
-    );
-    writeFileSync(fixture.file("release"), "finish cleanup");
-    const [code] = await fixture.closed;
-    assert.equal(code, 130);
-    assert.equal(existsSync(fixture.file("finished")), true);
-    assert.equal(existsSync(fixture.file("later")), false);
-    assert.equal(isRunning(pid), false);
-  },
-);
-
-test(
-  "a PATH folder that may not be entered changes nothing about a --shell run",
-  { skip: process.platform === "win32", timeout: 12000 },
-  () => {
     const base = resolve("tmp");
     mkdirSync(base, { recursive: true });
-    const dir = mkdtempSync(join(base, "awake-path-"));
-    // Looking into `locked` throws for any user but `root`; a link to itself throws for `root` too.
-    const locked = join(dir, "locked");
-    const loop = join(dir, "loop");
-    mkdirSync(locked);
-    chmodSync(locked, 0o000);
-    symlinkSync(loop, loop);
-    try {
-      const result = spawnSync(
-        process.execPath,
-        [script, "--shell", "echo start; sleep 1; echo end"],
-        {
-          encoding: "utf8",
-          timeout: FIXTURE_DEADLINE_MS,
-          env: { ...process.env, PATH: `${locked}:${loop}:${process.env.PATH}` },
-        },
-      );
-      assert.equal(result.status, 0, result.stderr);
-      assert.equal(result.stdout, "start\nend\n");
-    } finally {
-      chmodSync(locked, 0o700);
-      rmSync(dir, { recursive: true, force: true });
-    }
-  },
-);
-
-/**
- * A folder and environment for a `--shell` chain that starts a background job, which logs every
- * signal it gets, and runs `ending` only once the wrapper has that job in its record.
- */
-function recordedJobFixture(t, ending = "") {
-  const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
-    encoding: "utf8",
-  }).stdout.trim();
-  assert.ok(realPs, "the fixture needs a ps to stand behind");
-  const base = resolve("tmp");
-  mkdirSync(base, { recursive: true });
-  const dir = mkdtempSync(join(base, "awake-left-"));
-  const file = (name) => join(dir, name);
-  t.after(() => {
-    const pid = existsSync(file("pid-job")) ? Number(readFileSync(file("pid-job"), "utf8")) : 0;
-    if (pid && isRunning(pid)) process.kill(pid, "SIGKILL");
-    rmSync(dir, { recursive: true, force: true });
-  });
-  writeFileSync(
-    file("job.cjs"),
-    `
-    const fs = require("node:fs");
-    const path = require("node:path");
-    for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"])
-      process.on(signal, () => fs.appendFileSync(path.join(__dirname, "signals"), signal + "\\n"));
-    fs.writeFileSync(path.join(__dirname, "pid-job"), String(process.pid));
-    setTimeout(() => process.exit(0), 25000);
-  `,
-  );
-  // Only the wrapper gets this `ps`. The wrapper lists the processes again only once it has
-  // recorded the list before, so a list that follows one with the job in it shows the record.
-  const bin = file("bin");
-  mkdirSync(bin);
-  writeFileSync(
-    join(bin, "ps"),
-    [
-      "#!/bin/sh",
-      // Only the list of all processes asks for start times.
-      `case "$*" in *lstart=*) ;; *) exec ${quote(realPs)} "$@" ;; esac`,
-      `cd ${quote(dir)} || exit`,
-      "[ -e listed ] && : > recorded",
-      `table=$(${quote(realPs)} "$@") || exit`,
-      `printf '%s\\n' "$table"`,
-      `[ -e pid-job ] && printf '%s\\n' "$table" | grep -q "^ *$(cat pid-job) " && : > listed`,
-      "exit 0",
-      "",
-    ].join("\n"),
-    { mode: 0o755 },
-  );
-  const chain = [
-    `${quote(process.execPath)} job.cjs >/dev/null 2>&1 &`,
-    "until [ -e recorded ]; do sleep 0.05; done",
-    ending,
-  ].join("\n");
-  const env = { ...process.env, PATH: `${bin}:${process.env.PATH}` };
-  return { dir, file, chain, env };
-}
-
-// The background job of a `recordedJobFixture` got no signal and runs on.
-async function assertJobLeftAlone({ file }) {
-  const jobPid = Number(readFileSync(file("pid-job"), "utf8"));
-  // Time for a signal sent as the wrapper ended to reach the job's log.
-  await delay(300);
-
-  assert.equal(existsSync(file("signals")), false, "the job gets no signal");
-  assert.equal(isRunning(jobPid), true, "the job runs on");
-}
-
-test(
-  "a normal end of a --shell chain sends a recorded background process no signal",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = recordedJobFixture(t);
-    const result = spawnSync(process.execPath, [script, "--shell", fixture.chain], {
-      cwd: fixture.dir,
-      encoding: "utf8",
-      timeout: FIXTURE_DEADLINE_MS,
-      env: fixture.env,
-    });
-    assert.equal(result.status, 0, result.stderr);
-    await assertJobLeftAlone(fixture);
-  },
-);
-
-test(
-  "a --shell chain that exits 130 by itself leaves its background process running",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = recordedJobFixture(t, "exit 130");
-    const result = spawnSync(process.execPath, [script, "--shell", fixture.chain], {
-      cwd: fixture.dir,
-      encoding: "utf8",
-      timeout: FIXTURE_DEADLINE_MS,
-      env: fixture.env,
-    });
-    assert.equal(result.status, 130, result.stderr);
-    await assertJobLeftAlone(fixture);
-  },
-);
-
-/**
- * A folder for a run of the wrapper on a new terminal, or null after skipping `t` where none can
- * be had. A process that writes its number to `pid-{name}` there is checked and cleaned up by name.
- * The terminal's session leader ignores INT and outlives the wrapper, so the wrapper's exit does
- * not hang up the terminal and hide a process that it left running.
- */
-function terminalFixture(t) {
-  // `python3` gives a real terminal on Linux and macOS alike; `script` differs between the two.
-  const probe = rawSpawnSync("python3", ["-c", "import os, pty; os.waitstatus_to_exitcode"]);
-  if (probe.status !== 0) {
-    t.skip(`no pseudo-terminal: python3 3.9 or later with pty is missing on ${process.platform}`);
-    return null;
-  }
-  const base = resolve("tmp");
-  mkdirSync(base, { recursive: true });
-  const dir = mkdtempSync(join(base, "awake-tty-"));
-  const file = (name) => join(dir, name);
-  // Types Ctrl-C at the terminal once a byte arrives on stdin.
-  writeFileSync(
-    file("terminal.py"),
-    [
-      "import os, pty, select, signal, subprocess, sys, time",
-      "def receipt(name, value):",
-      "    target = os.path.join(os.path.dirname(os.path.abspath(__file__)), name)",
-      "    with open(target + '.tmp', 'w') as out:",
-      "        out.write(str(value))",
-      "    os.rename(target + '.tmp', target)",
-      "pid, terminal = pty.fork()",
-      "if pid == 0:",
-      "    signal.signal(signal.SIGINT, signal.SIG_IGN)",
-      "    default = lambda: signal.signal(signal.SIGINT, signal.SIG_DFL)",
-      "    code = subprocess.Popen(sys.argv[1:], preexec_fn=default).wait()",
-      "    receipt('status', code if code >= 0 else 128 - code)",
-      "    time.sleep(30)",
-      "    os._exit(0)",
-      "receipt('leader', pid)",
-      "watched = [0, terminal]",
-      "while True:",
-      "    ready = select.select(watched, [], [], 0.02)[0]",
-      "    if 0 in ready:",
-      "        if os.read(0, 1):",
-      "            os.write(terminal, bytes([3]))",
-      "        else:",
-      "            watched.remove(0)",
-      "    if terminal in ready:",
-      "        try:",
-      "            output = os.read(terminal, 4096)",
-      "        except OSError:",
-      "            output = b''",
-      "        if output:",
-      "            os.write(1, output)",
-      "        else:",
-      "            watched.remove(terminal)",
-      "    if os.waitpid(pid, os.WNOHANG)[0]:",
-      "        sys.exit(0)",
-      "",
-    ].join("\n"),
-  );
-  const read = (name) => (existsSync(file(name)) ? readFileSync(file(name), "utf8") : null);
-  const pidOf = (name) => Number(read(`pid-${name}`) ?? 0);
-  let terminal;
-  let closed;
-  let output = "";
-  let pressed = 0;
-  t.after(async () => {
-    const targets = [-Number(read("leader") ?? 0)];
-    for (const entry of readdirSync(dir)) {
-      if (entry.startsWith("pid-")) targets.push(Number(read(entry)));
-    }
-    for (const target of targets) {
-      if (!target) continue;
-      try {
-        process.kill(target, "SIGKILL");
-      } catch (error) {
-        if (error.code !== "ESRCH") throw error;
+    const dir = mkdtempSync(join(base, "awake-tty-"));
+    const file = (name) => join(dir, name);
+    const pidOf = (name) =>
+      existsSync(file(`pid-${name}`)) ? Number(readFileSync(file(`pid-${name}`), "utf8")) : 0;
+    let terminal;
+    let closed;
+    t.after(async () => {
+      for (const name of ["wrapper", "shell", "job", "fg", "parent", "leader"]) {
+        const pid = pidOf(name);
+        if (!pid) continue;
+        try {
+          process.kill(pid, "SIGKILL");
+        } catch (error) {
+          if (error.code !== "ESRCH") throw error;
+        }
       }
-    }
-    if (terminal) {
-      terminal.kill("SIGKILL");
-      await closed;
-    }
-    rmSync(dir, { recursive: true, force: true });
-  });
-  return {
-    dir,
-    file,
-    read,
-    pidOf,
-    node: (name) => `${quote(process.execPath)} ${quote(file(name))}`,
-    output: () => output,
-    /** Run the wrapper with `--shell chain` in the folder, as the terminal's foreground job. */
-    start(chain, env = process.env) {
-      terminal = spawn(
-        "python3",
-        [file("terminal.py"), process.execPath, script, "--shell", chain],
-        { cwd: dir, env, stdio: ["pipe", "pipe", "pipe"] },
-      );
-      for (const stream of [terminal.stdout, terminal.stderr])
-        stream.on("data", (chunk) => (output = (output + chunk).slice(-4096)));
-      closed = once(terminal, "close");
-    },
-    press() {
-      pressed = Date.now();
-      terminal.stdin.write("c");
-    },
-    sincePress: () => Date.now() - pressed,
-    /** The wrapper's exit status, or a note that it still waits `ms` after the Ctrl-C. */
-    async exit(ms) {
-      while (read("status") === null) {
-        if (Date.now() >= pressed + ms) return `still waiting after ${ms} ms`;
-        await delay(20);
+      if (terminal) {
+        terminal.kill("SIGKILL");
+        await closed;
       }
-      return Number(read("status"));
-    },
-  };
-}
-
-/** Wait for every one of `cases`, run side by side, and report all that failed. */
-async function settleAll(cases) {
-  const results = await Promise.allSettled(cases);
-  const failures = results.filter((result) => result.status === "rejected");
-  assert.equal(failures.length, 0, failures.map((result) => result.reason.message).join("\n"));
-}
-
-// Exit 130 after a Ctrl-C that left a process behind: the limit allows the 5 seconds that such a
-// process has to end by itself, and a margin.
-async function assertExit130(fixture, label = "") {
-  const code = await fixture.exit(8000);
-  assert.equal(code, 130, `${label}\n${fixture.output()}`);
-}
-
-// As `assertExit130`, where the process left behind must also have had its 5 seconds.
-async function assertLateExit(fixture, label) {
-  await assertExit130(fixture, label);
-  const waited = fixture.sincePress();
-  assert.ok(waited >= 4500, `the leftover process was stopped after only ${waited} ms`);
-}
-
-// Start `chain`, which writes `pid-job` and `pid-fg`, press Ctrl-C and see both processes end.
-async function assertLeftoverStopped(
-  fixture,
-  chain,
-  assertExit = assertExit130,
-  press = () => fixture.press(),
-) {
-  const { pidOf } = fixture;
-  fixture.start(chain);
-  await until(() => pidOf("job") > 0 && pidOf("fg") > 0, `both processes of ${chain}`);
-  const jobPid = pidOf("job");
-  const fgPid = pidOf("fg");
-  // Time for the wrapper to record the job while its parent is still there.
-  await delay(1500);
-
-  await press(fixture);
-  await assertExit(fixture, chain);
-
-  await until(() => !isRunning(jobPid) && !isRunning(fgPid), `nothing left running of ${chain}`);
-}
-
-// A command that records its number and then runs until a signal or its own end.
-const lingerScript = (name) => `
-  const fs = require("node:fs");
-  const path = require("node:path");
-  fs.writeFileSync(path.join(__dirname, "pid-${name}"), String(process.pid));
-  setTimeout(() => process.exit(0), 60000);
-`;
-
-// Detached helpers, each logging the signals it gets to `signals-{name}` and ending 300 ms after
-// the first, so a second signal would show. The starter stays long enough for the wrapper to
-// record them, then leaves them behind.
-function writeDetachedHelpers(fixture, names) {
-  writeFileSync(
-    fixture.file("helper.cjs"),
-    `
-    const fs = require("node:fs");
-    const path = require("node:path");
-    const name = process.argv[2];
-    let ending = false;
-    for (const signal of ["SIGINT", "SIGTERM"])
-      process.on(signal, () => {
-        fs.appendFileSync(path.join(__dirname, "signals-" + name), signal + "\\n");
-        if (!ending) setTimeout(() => process.exit(0), 300);
-        ending = true;
-      });
-    fs.writeFileSync(path.join(__dirname, "pid-" + name), String(process.pid));
-    setTimeout(() => process.exit(0), 25000);
-  `,
-  );
-  writeFileSync(
-    fixture.file("starter.cjs"),
-    `
-    const fs = require("node:fs");
-    const path = require("node:path");
-    const { spawn } = require("node:child_process");
-    const names = ${JSON.stringify(names)};
-    for (const name of names)
-      spawn(process.execPath, [path.join(__dirname, "helper.cjs"), name], {
-        detached: true,
-        stdio: "ignore",
-      }).unref();
-    const wait = setInterval(() => {
-      if (!names.every((name) => fs.existsSync(path.join(__dirname, "pid-" + name)))) return;
-      clearInterval(wait);
-      setTimeout(() => {}, 1500);
-    }, 20);
-  `,
-  );
-}
-
-test(
-  "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { file, read, pidOf, node } = fixture;
-    writeDetachedHelpers(fixture, ["helper"]);
-    // Stands for a long command in the wrapper's own group, and counts the INTs that reach it.
-    writeFileSync(
-      file("stayer.cjs"),
-      `
-      const fs = require("node:fs");
-      const path = require("node:path");
-      let interrupts = 0;
-      process.on("SIGINT", () => {
-        fs.writeFileSync(path.join(__dirname, "interrupts"), String(++interrupts));
-        setTimeout(() => process.exit(130), 300);
-      });
-      fs.writeFileSync(path.join(__dirname, "pid-stayer"), String(process.pid));
-      setTimeout(() => process.exit(0), 60000);
-    `,
-    );
-    fixture.start(
-      `${node("starter.cjs")}; ${node("stayer.cjs")}; echo later > ${quote(file("later"))}`,
-    );
-    await until(() => pidOf("helper") > 0, "the detached helper");
-    await until(() => pidOf("stayer") > 0, "the command after the helper's starter");
-    const helperPid = pidOf("helper");
-    const stayerPid = pidOf("stayer");
-
-    fixture.press();
-    await assertLateExit(fixture);
-
-    assert.equal(read("signals-helper"), "SIGTERM\n", "one TERM and no INT for the orphan");
-    assert.equal(read("interrupts"), "1", "INT reaches its own group once");
-    assert.equal(existsSync(file("later")), false);
-    await until(() => !isRunning(helperPid), "helper exit");
-    assert.equal(isRunning(stayerPid), false);
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { file, read, pidOf, node } = fixture;
-    // Ignores INT, counts each TERM and lives on for 300 ms after the first.
-    writeFileSync(
-      file("job.cjs"),
-      `
-      const fs = require("node:fs");
-      const path = require("node:path");
-      let terms = 0;
-      process.on("SIGINT", () => {});
-      process.on("SIGTERM", () => {
-        fs.writeFileSync(path.join(__dirname, "terms"), String(++terms));
-        if (terms === 1) setTimeout(() => process.exit(0), 300);
-      });
-      fs.writeFileSync(path.join(__dirname, "pid-job"), String(process.pid));
-      setTimeout(() => process.exit(0), 25000);
-    `,
-    );
-    writeFileSync(file("fg.cjs"), lingerScript("fg"));
-    writeFileSync(file("nested.sh"), `${node("job.cjs")} &\n${node("fg.cjs")}\n`);
-    fixture.start("sh nested.sh");
-    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "the job and the command after it");
-    const jobPid = pidOf("job");
-    const fgPid = pidOf("fg");
-    // Time for the wrapper to record the job while its parent is still there.
-    await delay(1500);
-
-    fixture.press();
-    await assertLateExit(fixture);
-
-    assert.equal(read("terms"), "1", "the job gets one TERM");
-    await until(() => !isRunning(jobPid) && !isRunning(fgPid), "no process left running");
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { pidOf } = fixture;
-    fixture.start("sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'");
-    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "both sleeps");
-    const jobPid = pidOf("job");
-    const fgPid = pidOf("fg");
-    await delay(1500);
-
-    fixture.press();
-    await assertLateExit(fixture);
-
-    await until(() => !isRunning(jobPid) && !isRunning(fgPid), "no process left running");
-  },
-);
-
-// A command that needs 2 seconds of cleanup after INT, and records any TERM it gets meanwhile.
-const cleanupScript = `
-  const fs = require("node:fs");
-  const path = require("node:path");
-  const file = (name) => path.join(__dirname, name);
-  let interrupted = false;
-  let terms = 0;
-  process.on("SIGTERM", () => fs.writeFileSync(file("terms"), String(++terms)));
-  process.on("SIGINT", () => {
-    if (interrupted) return;
-    interrupted = true;
-    setTimeout(() => {
-      fs.writeFileSync(file("finished"), "done");
-      process.exit(0);
-    }, 2000);
-  });
-  fs.writeFileSync(file("pid-clean"), String(process.pid));
-  setTimeout(() => process.exit(0), 25000);
-`;
-
-async function assertCleanupFinishes(fixture, chain, env) {
-  const { file, read, pidOf } = fixture;
-  writeFileSync(file("clean.cjs"), cleanupScript);
-  fixture.start(chain, env);
-  await until(() => pidOf("clean") > 0, `the command to clean up in ${chain}`);
-  const cleanPid = pidOf("clean");
-  await delay(1500);
-
-  fixture.press();
-  const code = await fixture.exit(6000);
-
-  assert.equal(code, 130, `${chain}\n${fixture.output()}`);
-  assert.equal(read("terms"), null, `no TERM during the cleanup in ${chain}`);
-  assert.equal(read("finished"), "done", `the cleanup finishes before the exit in ${chain}`);
-  assert.equal(existsSync(file("later")), false);
-  await until(() => !isRunning(cleanPid), "cleanup command exit");
-}
-
-test(
-  "a Ctrl-C at a terminal lets a foreground command finish its cleanup, with no TERM, in the chain and in a nested script",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const direct = terminalFixture(t);
-    if (!direct) return;
-    const nested = terminalFixture(t);
-    writeFileSync(nested.file("nested.sh"), `${nested.node("clean.cjs")}\necho after > after\n`);
-    await settleAll([
-      assertCleanupFinishes(direct, `${direct.node("clean.cjs")}; echo later > later`),
-      assertCleanupFinishes(nested, "sh nested.sh; echo later > later"),
-    ]);
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal lets a command under pnpm run finish its cleanup, with no TERM",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    writeFileSync(
-      fixture.file("package.json"),
-      JSON.stringify({ private: true, scripts: { clean: "node clean.cjs" } }),
-    );
-    const env = { ...process.env, npm_config_verify_deps_before_run: "false" };
-    if (rawSpawnSync("pnpm", ["--version"], { cwd: fixture.dir, env }).status !== 0) {
-      t.skip("pnpm is missing, so the case through `pnpm run` cannot run");
-      return;
-    }
-    await assertCleanupFinishes(fixture, "pnpm run clean; echo later > later", env);
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { file, read, pidOf, node } = fixture;
-    // Needs 2 seconds of cleanup after INT, and logs every signal it gets meanwhile.
-    writeFileSync(
-      file("worker.cjs"),
-      `
-      const fs = require("node:fs");
-      const path = require("node:path");
-      const file = (name) => path.join(__dirname, name);
-      let cleaning = false;
-      process.on("SIGTERM", () => fs.appendFileSync(file("signals"), "SIGTERM\\n"));
-      process.on("SIGINT", () => {
-        fs.appendFileSync(file("signals"), "SIGINT\\n");
-        if (cleaning) return;
-        cleaning = true;
-        setTimeout(() => {
-          fs.writeFileSync(file("finished"), "done");
-          process.exit(0);
-        }, 2000);
-      });
-      fs.writeFileSync(file("pid-worker"), String(process.pid));
-      setTimeout(() => process.exit(0), 25000);
-    `,
-    );
-    // Starts the worker in its own group, and exits 300 ms after its INT.
-    writeFileSync(
-      file("runner.cjs"),
-      `
-      const fs = require("node:fs");
-      const path = require("node:path");
-      const { spawn } = require("node:child_process");
-      process.on("SIGINT", () => setTimeout(() => process.exit(130), 300));
-      spawn(process.execPath, [path.join(__dirname, "worker.cjs")], { stdio: "inherit" });
-      fs.writeFileSync(path.join(__dirname, "pid-runner"), String(process.pid));
-      setTimeout(() => process.exit(0), 60000);
-    `,
-    );
-    fixture.start(`${node("runner.cjs")}; echo later > ${quote(file("later"))}`);
-    await until(() => pidOf("runner") > 0 && pidOf("worker") > 0, "the runner and its worker");
-    const workerPid = pidOf("worker");
-    // Time for the wrapper to record the worker while its parent is still there.
-    await delay(1500);
-
-    fixture.press();
-    const code = await fixture.exit(6000);
-
-    assert.equal(code, 130, fixture.output());
-    assert.equal(read("finished"), "done", "the cleanup finishes before the exit");
-    assert.equal(read("signals"), "SIGINT\n", "one INT and no TERM during the cleanup");
-    assert.equal(existsSync(file("later")), false);
-    await until(() => !isRunning(workerPid), "worker exit");
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    // The job's parent becomes `sleep 60`, which `exec` puts in the script's place.
-    writeFileSync(
-      fixture.file("nested.sh"),
-      "sleep 25 &\necho $! > pid-job\necho $$ > pid-fg\nexec sleep 60\n",
-    );
-    await assertLeftoverStopped(fixture, "sh nested.sh", assertLateExit);
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { file, node } = fixture;
-    writeFileSync(file("fg.cjs"), lingerScript("fg"));
-    writeFileSync(file("nested.sh"), `${node("clean.cjs")} &\n${node("fg.cjs")}\n`);
-    await assertCleanupFinishes(fixture, "sh nested.sh; echo later > later");
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal stops the background job of a dash -c or zsh -c chain",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    // Both may replace themselves with the last command of `-c`, depending on their version.
-    const shell = ["dash", "zsh"].find((name) => rawSpawnSync(name, ["-c", ":"]).status === 0);
-    if (!shell) {
-      t.skip("dash and zsh are both missing, so the case through `-c` cannot run");
-      return;
-    }
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    await assertLeftoverStopped(
-      fixture,
-      `${shell} -c 'sleep 25 & echo $! > pid-job; echo $$ > pid-fg; sleep 60'`,
-    );
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal still stops a background job when the wrapper is held up",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const direct = terminalFixture(t);
-    if (!direct) return;
-    const nested = terminalFixture(t);
-    const job = "sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'";
-    writeFileSync(nested.file("nested.sh"), `${job}\n`);
-    // Stopped before the Ctrl-C, the wrapper handles it only after the chain has closed.
-    const holdUp = async (fixture) => {
-      // The chain's parent is the wrapper.
-      const wrapperPid = fixture.pidOf("wrapper");
-      process.kill(wrapperPid, "SIGSTOP");
-      fixture.press();
-      await delay(300);
-      process.kill(wrapperPid, "SIGCONT");
-    };
-    await settleAll([
-      assertLeftoverStopped(direct, `echo $PPID > pid-wrapper; ${job}`, assertExit130, holdUp),
-      assertLeftoverStopped(
-        nested,
-        "echo $PPID > pid-wrapper; sh nested.sh",
-        assertExit130,
-        holdUp,
-      ),
-    ]);
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { file, read, pidOf, node } = fixture;
-    // Run as `program`, it starts itself once more as `child`, in the same group. Each does nothing
-    // on INT, logs each TERM and ends 300 ms after the first, so a second TERM would show.
+      // A slowed `ps` that the wrapper had started ends by itself.
+      await delay(500);
+      rmSync(dir, { recursive: true, force: true });
+    });
+    // Plays an interactive shell: it puts the program it starts in the terminal's foreground
+    // group, takes the terminal back as soon as that program has died, and stays, so the terminal
+    // is not hung up. Ctrl-C is typed once a byte arrives on stdin.
     writeFileSync(
-      file("background.cjs"),
+      file("terminal.py"),
       `
-      const fs = require("node:fs");
-      const path = require("node:path");
-      const { spawn } = require("node:child_process");
-      const name = process.argv[2] || "program";
-      let ending = false;
-      process.on("SIGINT", () => {});
-      process.on("SIGTERM", () => {
-        fs.appendFileSync(path.join(__dirname, "signals-" + name), "SIGTERM\\n");
-        if (!ending) setTimeout(() => process.exit(0), 300);
-        ending = true;
-      });
-      if (name === "program") spawn(process.execPath, [__filename, "child"], { stdio: "inherit" });
-      fs.writeFileSync(path.join(__dirname, "pid-" + name), String(process.pid));
-      setTimeout(() => process.exit(0), 25000);
-    `,
+import os, pty, select, signal, subprocess, sys, time
+
+def receipt(name, pid):
+    with open("pid-" + name, "w") as out:
+        out.write(str(pid))
+
+def foreground():
+    os.setpgrp()
+    os.tcsetpgrp(0, os.getpgrp())
+    signal.signal(signal.SIGINT, signal.SIG_DFL)
+    signal.signal(signal.SIGTTOU, signal.SIG_DFL)
+
+# Like \`git push\` while its hook runs: it keeps the default INT action and waits for its child.
+PARENT = """
+import signal, subprocess, sys
+signal.signal(signal.SIGINT, signal.SIG_DFL)
+sys.exit(subprocess.Popen(sys.argv[1:]).wait())
+"""
+
+pid, terminal = pty.fork()
+if pid == 0:
+    signal.signal(signal.SIGINT, signal.SIG_IGN)
+    signal.signal(signal.SIGTTOU, signal.SIG_IGN)
+    parent = subprocess.Popen([sys.executable, "-c", PARENT] + sys.argv[1:], preexec_fn=foreground)
+    receipt("parent", parent.pid)
+    parent.wait()
+    os.tcsetpgrp(0, os.getpgrp())
+    time.sleep(30)
+    os._exit(0)
+receipt("leader", pid)
+watched = [0, terminal]
+while True:
+    ready = select.select(watched, [], [], 0.02)[0]
+    if 0 in ready:
+        if os.read(0, 1):
+            os.write(terminal, bytes([3]))
+        else:
+            watched.remove(0)
+    if terminal in ready:
+        try:
+            output = os.read(terminal, 4096)
+        except OSError:
+            output = b""
+        if not output:
+            watched.remove(terminal)
+    if os.waitpid(pid, os.WNOHANG)[0]:
+        sys.exit(0)
+`,
     );
-    writeFileSync(file("fg.cjs"), lingerScript("fg"));
-    fixture.start(
-      `${node("background.cjs")} & ${node("fg.cjs")}; echo later > ${quote(file("later"))}`,
-    );
-    await until(
-      () => ["program", "child", "fg"].every((name) => pidOf(name) > 0),
-      "the background program, its child and the command after it",
-    );
-    const pids = ["program", "child", "fg"].map(pidOf);
-    // Time for the wrapper to record the child while its parent is still there.
-    await delay(1500);
-
-    fixture.press();
-    await assertLateExit(fixture);
-
-    assert.equal(read("signals-program"), "SIGTERM\n", "one TERM for the background program");
-    assert.equal(read("signals-child"), "SIGTERM\n", "one TERM for its child");
-    assert.equal(existsSync(file("later")), false);
-    await until(() => pids.every((pid) => !isRunning(pid)), "no process left running");
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal sends a reused process number no signal",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
-      encoding: "utf8",
-    }).stdout.trim();
-    assert.ok(realPs, "the fixture needs a ps to stand behind");
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { file, read, pidOf, node } = fixture;
-    writeDetachedHelpers(fixture, ["kept", "reused"]);
-    writeFileSync(file("stayer.cjs"), lingerScript("stayer"));
-    // Only the wrapper gets this `ps`. Once `reused-pid` exists, it lists that number with another
-    // start time, as it would for a new process that was given the number of a recorded one.
+    // A slow \`ps\`, so that the terminal is always back before the wrapper can ask who has it.
     const bin = file("bin");
     mkdirSync(bin);
-    writeFileSync(
-      join(bin, "ps"),
-      [
-        "#!/bin/sh",
-        `flag=${quote(file("reused-pid"))}`,
-        `[ -e "$flag" ] || exec ${quote(realPs)} "$@"`,
-        `${quote(realPs)} "$@" | awk -v pid="$(cat "$flag")" '$1 == pid { $NF = "1999" } { print }'`,
-        "",
-      ].join("\n"),
-      { mode: 0o755 },
-    );
-    fixture.start(`${node("starter.cjs")}; ${node("stayer.cjs")}`, {
-      ...process.env,
-      PATH: `${bin}:${process.env.PATH}`,
+    writeFileSync(file("bin/ps"), `#!/bin/sh\nsleep 0.2\nexec ${quote(realPs)} "$@"\n`, {
+      mode: 0o755,
+    });
+    const chain = [
+      "echo $PPID > pid-wrapper; echo $$ > pid-shell",
+      "sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'",
+    ].join("\n");
+    terminal = spawn("python3", [file("terminal.py"), process.execPath, script, "--shell", chain], {
+      cwd: dir,
+      env: { ...process.env, PATH: `${bin}:${process.env.PATH}` },
+      stdio: ["pipe", "ignore", "pipe"],
     });
-    await until(() => pidOf("kept") > 0 && pidOf("reused") > 0, "both detached helpers");
-    await until(() => pidOf("stayer") > 0, "the command after the helpers' starter");
-    const reusedPid = pidOf("reused");
-    writeFileSync(file("reused-pid"), String(reusedPid));
+    let errors = "";
+    terminal.stderr.on("data", (chunk) => (errors = (errors + chunk).slice(-4096)));
+    closed = once(terminal, "close");
+    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "both sleeps");
+    const wrapperPid = pidOf("wrapper");
+    assert.equal(isRunning(wrapperPid), true, errors);
+    // Time for the wrapper to record the job while its parent is still there.
+    await delay(1500);
 
-    fixture.press();
-    const code = await fixture.exit(8000);
+    const pressed = Date.now();
+    terminal.stdin.write("c");
+    while (isRunning(wrapperPid) && Date.now() < pressed + 8000) await delay(20);
 
-    assert.equal(code, 130, fixture.output());
-    // The unchanged helper got a signal, so both were in the wrapper's record.
-    assert.match(read("signals-kept") ?? "", /^SIG(INT|TERM)\n$/);
-    await delay(300);
-    assert.equal(read("signals-reused"), null);
-    assert.equal(isRunning(reusedPid), true, "the reused number's process is left alone");
+    assert.equal(
+      isRunning(wrapperPid),
+      false,
+      `the wrapper still waits for \`sleep 25\` 8 seconds after the Ctrl-C\n${errors}`,
+    );
   },
 );
 
diff --git a/.bkit/version b/.bkit/version
index a970b596c..8a8f784ab 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -202,7 +202,7 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "154717bb29bc95849cafc00af1feeedc2a55c976c9b0a90f8f696fe0f8d7dff8",
     "docs/templates/bkit-audit-agents.md": "63f5fcb5d97cc0dac3d100c19a71f8bb36f18831066496c93b00fbe4bc1ec1f2",
     "docs/templates/bkit-audit-prompts.md": "2f316714845436e66f539071eeee011eafbb0869039371a5f7821cd5a8a25d40",
-    ".bkit/templates.md": "b93e5cedc2343f9c8babf383d469e3b5f5c67159b8cc524e09bf2e9011a4c6ef",
+    ".bkit/templates.md": "bca192e63dc8e0f5af45b50df6257fa769e3177bd3c224dfa6529bb19faf1ebe",
     "docs/templates/bkit-audit-adoption.md": "3f734d5ce5d7d763b59c0647bcb4d4c9153f9dc607b4983249b59a26311c448c",
     ".bkit/cloud.md": "78772b4b5498b1c9a82efcb6a9f81119e6e014848514c439c3f3db4130e7e8a0",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
diff --git a/dist/install/modules/core.js b/dist/install/modules/core.js
index 6f1bfb36c..036c40501 100644
--- a/dist/install/modules/core.js
+++ b/dist/install/modules/core.js
@@ -863,7 +863,6 @@ const SHIPPED_AWAKE_HASHES = [
     "0842c2e2789a1c77935655130de5b8cf253bfe0655407834f23a6abaaf1b0bb1",
     "0dce1b50638cd609183a871ed8d0d9e3d20c545073f0a32f18526d6f38b5b748",
     "4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202",
-    "4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8",
 ];
 // The machine-lock script runs a command holding its own tests lock under
 // scripts/ci/bkit-test-awake.mjs --hold-s: write the template there when the file is missing,
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 70ab3e799..d45731b80 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1052,3 +1052,8 @@
 {"schema":3,"ts":1798605903995,"firstTs":1798605903995,"updates":1,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-bkit-templates-scripts-ci-bkit-test-awake-mjs-240-b46502ce","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"With one wrapped chain inside another, a leftover process gets two `SIGTERM` about 10 ms apart after a Ctrl-C, so a program that takes the second one as \"stop now\" cuts its cleanup short","description":"LOW build challenge finding at .bkit/templates/scripts/ci/bkit-test-awake.mjs:240: With one wrapped chain inside another, a leftover process gets two `SIGTERM` about 10 ms apart after a Ctrl-C, so a program that takes the second one as \"stop now\" cuts its cleanup short. Done when: after a Ctrl-C at a terminal, a leftover process below two nested `--shell` wrappers gets at most one `SIGTERM`. The recorded owner decision \"Q35 A\" adds no further rule to this file, so the return to `723f2aa7f` in TASK 1 closes this too: that wrapper sends no signal after a Ctrl-C at a terminal","source":".bkit/templates/scripts/ci/bkit-test-awake.mjs:240","status":"OPEN"}
 {"schema":3,"ts":1798605903997,"firstTs":1798605903997,"updates":1,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-42-42ff413e","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a container whose `root` may not drop powers, every command that starts Vitest ends with exit 127 before the first test, so no code push gets through","description":"LOW build challenge finding at scripts/ci/bkit-test-powers.mjs:42: In a container whose `root` may not drop powers, every command that starts Vitest ends with exit 127 before the first test, so no code push gets through. Done when: as `root` on Linux, a `setpriv` that is refused no longer stops the tests: the command starts unchanged, and one line on stderr says that the permission tests may fail","source":"scripts/ci/bkit-test-powers.mjs:42","status":"OPEN"}
 {"schema":3,"ts":1798605903998,"firstTs":1798605903998,"updates":1,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-45-6f9cf500","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A command whose name starts with `-` is read by `setpriv` as its own option, so as `root` on Linux it can change the user the tests run as, or stop the run","description":"LOW build challenge finding at scripts/ci/bkit-test-powers.mjs:45: A command whose name starts with `-` is read by `setpriv` as its own option, so as `root` on Linux it can change the user the tests run as, or stop the run. Done when: `startCommand` puts `--` directly before the command in the `setpriv` start, so `setpriv` reads no part of the command as its own option; `setpriv` here accepts it (`setpriv --inh-caps=… --bounding-set=… -- echo separator-ok` exits 0). The exact-arguments assertion in `starts the tests without the file-permission powers when it runs as root on Linux` (plan TASK 5) gains the same `--`, and the start under `Sensitive-file changes` in the plan is updated with the owner's approval of the new text","source":"scripts/ci/bkit-test-powers.mjs:45","status":"OPEN"}
+{"schema":3,"ts":1798607662393,"firstTs":1798589814211,"updates":2,"kind":"deferral","key":"1399-cloud-code-push-hung-ps-holds-a-finished-shell-chain","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Closed: the process record that could hold a finished --shell chain no longer exists.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. The fault was in readTable, which only the changed wrapper had.","status":"CLOSED"}
+{"schema":3,"ts":1798607662395,"firstTs":1798605903995,"updates":2,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-bkit-templates-scripts-ci-bkit-test-awake-mjs-240-b46502ce","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Closed: the second SIGTERM after a Ctrl-C through two nested wrappers no longer exists.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. That wrapper sends no signal after a Ctrl-C at a terminal.","source":".bkit/templates/scripts/ci/bkit-test-awake.mjs:240","status":"CLOSED"}
+{"schema":3,"ts":1798607662396,"firstTs":1798603060792,"updates":2,"kind":"deferral","key":"1399-cloud-code-push-ctrl-c-rare-leftovers","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"After a cancellation, bkit-test-awake leaves a --shell chain's background (&) job running, or waits for it.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. The three rare cases of the landing review are cases of this older behaviour. Measured with that wrapper on Linux: (1) after a Ctrl-C at a terminal, the wrapper ends within 0.04 s and the job of 'sleep 25 & sleep 60' keeps running, directly in the chain and in a nested script (13 of 13 runs). (2) A SIGINT sent only to the wrapper makes it wait for that job, because a shell starts an & job with SIGINT ignored (1 run: still waiting after 8 s, and ended once the job was stopped).","remediation":"Do not change the wrapper for this alone: the owner approved one last round for this file, and it was taken out again (issue 1399, Q35 A). When the wrapper is next reworked, cover both cases with tests first, and the case where the program that started the wrapper dies at once on the Ctrl-C.","status":"OPEN"}
+{"schema":3,"ts":1798607662397,"firstTs":1798605903997,"updates":2,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-42-42ff413e","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399","scripts/ci/bkit-test-powers.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Two LOW points in bkit-test-powers.mjs, as root on Linux: a refused setpriv stops every Vitest start, and a command that starts with - is read as setpriv's own option.","description":"LOW build challenge findings of round 1. (1) scripts/ci/bkit-test-powers.mjs:42: in a container whose root may not drop powers, every command that starts Vitest ends with exit 127 before the first test. (2) scripts/ci/bkit-test-powers.mjs:45: startCommand puts no -- before the command, so setpriv reads a command whose name starts with - as its own option. No command in this repository starts with one.","remediation":"(1) When setpriv is refused, start the command unchanged and say on stderr that the permission tests may fail. (2) Put -- directly before the command, and update the exact-arguments assertion in bkit-test-powers.test.mjs. Both change a sensitive file, so the owner approves them first.","source":"scripts/ci/bkit-test-powers.mjs:42","status":"OPEN"}
+{"schema":3,"ts":1798607662398,"firstTs":1798605903998,"updates":2,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-45-6f9cf500","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399","scripts/ci/bkit-test-powers.mjs","1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-42-42ff413e"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Closed as merged: the missing -- before the command is in the row 1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-42-42ff413e.","description":"Not fixed. The other row holds both LOW points in scripts/ci/bkit-test-powers.mjs.","source":"scripts/ci/bkit-test-powers.mjs:45","status":"CLOSED"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 69b917ce8..dbbf0434b 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -521,3 +521,6 @@
 {"schema":3,"ts":1798595968325,"firstTs":1798595857599,"updates":2,"kind":"failure","key":"1399-cloud-code-push-terminal-test-own-background-job-left-running-once","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-awake.test.mjs",".bkit/core/engine/audits/repo/test-file-script.integration.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The terminal test of the chain's own background job timed out once waiting for no process to be left running.","description":"On Linux as root, 'a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running' failed once with 'timed out waiting for no process left running' (4.7 s), inside the node case of test-file-script.integration.test.ts during a changed-files gate. The same gate passed on a rerun with no code change. The cause is not known. Not reproduced in 48 further runs of the test, 36 of them on a machine with 16 to 40 busy processes.","rootCause":"Likely, not proven: when the wrapper's first ps at the Ctrl-C fails or passes its 1 s limit and the shell ends within 50 ms, cancelShell returns and signals nothing. A stand-in ps that fails at that moment leaves the job running every time, with the wrapper of 723f2aa7f as well.","remediation":"When the first process list fails but the record holds processes, keep asking ps instead of returning once the shell has ended."}
 {"schema":3,"ts":1798600559508,"firstTs":1798589574574,"updates":4,"kind":"failure","key":"1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs","docs/testing.md"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"After a Ctrl-C at a terminal, bkit-test-awake waits for a background job that a nested script started with SIGINT ignored.","description":"With --shell 'sh nested.sh', where nested.sh runs 'sleep 25 &' and then 'sleep 60' or 'exec sleep 60', the wrapper stops the job with one SIGTERM 5 seconds after the Ctrl-C and exits 130. A leftover process has those 5 seconds to end by itself; a process that ignores SIGTERM is still waited for.","rootCause":"A non-interactive sh starts an & job with SIGINT ignored, and ps gives no portable way to read which processes ignore it.","remediation":"Fixed in cancelShell: after a Ctrl-C at a terminal, each tracked process whose parent has ended, never the chain's own shell, gets one SIGTERM once 5 seconds have passed."}
 {"schema":3,"ts":1798600559511,"firstTs":1798595857599,"updates":3,"kind":"failure","key":"1399-cloud-code-push-terminal-test-own-background-job-left-running-once","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-awake.test.mjs",".bkit/templates/scripts/ci/bkit-test-awake.mjs",".bkit/core/engine/audits/repo/test-file-script.integration.test.ts"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"The terminal test of the chain's own background job timed out once waiting for no process to be left running.","description":"On Linux as root, 'a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running' failed once with 'timed out waiting for no process left running'. The manager's review found the cause, and it was reproduced on this machine.","rootCause":"The chain can close before the wrapper has handled its own SIGINT, so no cancel starts and the background job stays.","remediation":"Fixed in runAwake: when a --shell chain closes with exit code 130 or by SIGINT, the wrapper waits 50 ms before it awaits the cancel, so that its own SIGINT is handled first."}
+{"schema":3,"ts":1798607662680,"firstTs":1798589574574,"updates":5,"kind":"failure","key":"1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs","1399-cloud-code-push-ctrl-c-rare-leftovers"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"After a Ctrl-C at a terminal, this build's changed bkit-test-awake waited for a background job that a nested script started.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. With 723f2aa7f the wrapper does not wait: it ends within 0.04 s and the job keeps running. That older behaviour is the open deferral 1399-cloud-code-push-ctrl-c-rare-leftovers.","rootCause":"The process record of the changed wrapper tracked the job, and the job ignores SIGINT.","remediation":"No fix remains in the code. The changed wrapper that waited is gone, and so is the later rule that stopped the job."}
+{"schema":3,"ts":1798607662682,"firstTs":1798595857599,"updates":4,"kind":"failure","key":"1399-cloud-code-push-terminal-test-own-background-job-left-running-once","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-awake.test.mjs",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"A terminal test of this build timed out once waiting for no process to be left running.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. The test tested the changed wrapper and is gone too.","rootCause":"The chain could close before the wrapper had handled its own SIGINT, so no cancel started and the background job stayed.","remediation":"No fix remains in the code: the test and the change that it tested are gone."}
+{"schema":3,"ts":1798607662683,"firstTs":1798607662683,"updates":1,"kind":"failure","key":"machine-lock-tests-lock-free-while-its-run-still-ends-after-ctrl-c","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-machine-lock.sh","scripts/ci/bkit-machine-lock.sh"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"After a Ctrl-C at a terminal, the tests lock of bkit-machine-lock.sh may be free while the run it protected is still ending.","description":"Reported by a Build Challenge reviewer on 30 December 2026 and not checked by the build that wrote this row: \"On a Ctrl-C at a terminal, the small process that holds the tests lock in bkit-machine-lock.sh seems to end at once. The lock was free while the run it protected was still ending. I saw this with this build's wrapper.\" That wrapper waited up to 5 s after a Ctrl-C and has since been taken out again. The wrapper of 723f2aa7f ends sooner, and whether the lock is free too early with it is not known.","remediation":"Reproduce it first, with a run that needs a few seconds to end after a Ctrl-C at a terminal."}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index ce204b57e..dc0b8f6e3 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -189,3 +189,6 @@
 {"schema":3,"ts":1798589574854,"firstTs":1798589574854,"updates":1,"kind":"knowledge","key":"node-spawn-of-a-bare-name-stops-at-a-looping-path-folder","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-powers.mjs"],"summary":"Node's spawn of a bare command name fails with ELOOP when a PATH folder earlier than the command is a link to itself.","remediation":"Resolve the path with existsSync over PATH and spawn that path.","status":"ACTIVE"}
 {"schema":3,"ts":1798589574856,"firstTs":1798589574856,"updates":1,"kind":"knowledge","key":"pty-session-leader-exit-hangs-up-and-hides-leftover-processes","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push"],"summary":"When the command under test is the pseudo-terminal's session leader, its exit sends SIGHUP to the group, so a process it left running looks stopped.","remediation":"Run the command under a parent that stays alive and handles SIGINT, then look for leftover processes.","status":"ACTIVE"}
 {"schema":3,"ts":1798604123876,"firstTs":1798585995217,"updates":2,"kind":"knowledge","key":"third-copy-fixture-of-a-shipped-script-trips-duplicate-signature-slop","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify-holistic"},"references":["1399-cloud-code-push","tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt"],"summary":"A byte-copy fixture of a shipped script is a third copy of its functions, which fails the slop delta on the script, its installed copy and the fixture.","rootCause":"structure.duplicate-function-signatures reports signatures that three files share; the template and the installed copy are two, and the fixture is the third.","remediation":"Name the fixture with an extra .txt extension (.mjs.txt), so that the slop scan does not read it as code, and have the test copy it to its real name. No slop-scan.config.json entry is needed.","status":"ACTIVE"}
+{"schema":3,"ts":1798607662958,"firstTs":1798585995219,"updates":2,"kind":"knowledge","key":"ctrl-c-process-record-needs-own-group-and-tolerates-exited-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"summary":"A process-tree record taken around a Ctrl-C must run ps in its own process group and must keep a root that exited after ps listed it.","description":"bkit-test-awake.mjs keeps no such record for a --shell chain: the build of issue 1399 added one and took it out again. This applies when one is written again.","rootCause":"A terminal Ctrl-C signals the whole foreground group, which includes a ps in flight, and a slow ps result can arrive after the recorded command has exited.","remediation":"Spawn the record's ps detached, and add the root from the listing without requiring the command to still run when the result is applied.","status":"ACTIVE"}
+{"schema":3,"ts":1798607662960,"firstTs":1798607662960,"updates":1,"kind":"knowledge","key":"ctrl-c-check-for-the-terminal-group-comes-too-late-when-the-parent-dies","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"summary":"A program cannot reliably tell a Ctrl-C at a terminal from a sent SIGINT by asking, after the signal, which group has the terminal.","rootCause":"When the program that the user started dies at once on the Ctrl-C, as git push or flock does, the user's shell takes the terminal back within a few milliseconds, before ps answers.","remediation":"Read who has the terminal before the signal arrives, or do not let the behaviour depend on it. Test with a parent that has the default SIGINT action, not only with sh or pnpm run.","status":"ACTIVE"}
+{"schema":3,"ts":1798607662961,"firstTs":1798585995217,"updates":3,"kind":"knowledge","key":"third-copy-fixture-of-a-shipped-script-trips-duplicate-signature-slop","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push"],"summary":"A byte-copy fixture of a shipped script is a third copy of its functions, which fails the slop delta on the script, its installed copy and the fixture.","rootCause":"structure.duplicate-function-signatures reports signatures that three files share; the template and the installed copy are two, and the fixture is the third.","remediation":"Name the fixture with an extra .txt extension (.mjs.txt), so that the slop scan does not read it as code, and have the test copy it to its real name. No slop-scan.config.json entry is needed.","status":"ACTIVE"}
diff --git a/docs/migrations.md b/docs/migrations.md
index 78a3029a6..f61ac6fe6 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -45,7 +45,7 @@
 | Branded CI script files | `.bkit/core/engine/install/modules/core.ts` (`migrateBrandedTemplateFiles`, `SHIPPED_CI_SCRIPT_HASHES`, called by `runBkitDocs` before `migrateBrandedFileTokens`) | A unit under `scripts/ci/` (`check-capstone`, `check-dependency-audit` + `accepted-advisories.json`, `check-accepted-divergences` + `accepted-divergences.json`, `lanes/resolve-push-base`, with their `.test.mjs`) whose `.mjs` files all match a shipped release and whose `bkit-` targets are absent moves to the `bkit-` names; every `scripts/ci/<old>` path in the hooks, the CI workflow, `bkit-trivy.yml` and package.json scripts is rewritten. An edited unit, an existing target, a unit whose old path a workflow outside the path pass or a composite action (`.github/actions/**/action.yml`) still names, or a source, target or directory that is a symlink is left with a warning naming the manual move. Unhashed writes. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Machine-lock copies without the queue | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: absent or equal to the template is silent; not a regular file or under a symlink is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand; a copy byte-identical to a shipped release without the queue is replaced with the template (unhashed write, one `core:` line); any other copy whose text has no `.queue` is left with a warning that waiting runs take the lock out of arrival order until merged by hand. | 6.1.0-6.1.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Machine-lock copies without the status file | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: a copy byte-identical to a shipped release is replaced with the template; any other copy whose text has no `LOCAL_STACK_LOCK_STATUS_FILE` is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because until then a lock wait that gives up reads as a gate failure (exit 1) instead of exit 81. A copy that also has no `.queue` gets both warnings. | 6.1.0-6.2.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
-| Machine-lock copies without the hold limit | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, `migrateHoldSupervisor`, `SHIPPED_AWAKE_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: a copy byte-identical to a shipped release is replaced with the template; any other copy whose text has no `LOCAL_STACK_LOCK_HOLD_S` is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because until then a hung run holds the tests lock until someone stops it. A copy that also lacks the queue or the status file gets those warnings too. A copy that names `bkit-test-awake.mjs` (the template, replaced or current) runs its hold limit through that file: a missing `scripts/ci/bkit-test-awake.mjs` is added from the template; a copy byte-identical to a shipped template is replaced with the current one; an edited copy without `--hold-s` is left with a warning to merge by hand, because until then the lock script refuses every run that holds the tests lock with exit 73 and `outcome=refused`. | 6.1.0-6.4.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
+| Machine-lock copies without the hold limit | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, `migrateHoldSupervisor`, `SHIPPED_AWAKE_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: a copy byte-identical to a shipped release is replaced with the template; any other copy whose text has no `LOCAL_STACK_LOCK_HOLD_S` is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because until then a hung run holds the tests lock until someone stops it. A copy that also lacks the queue or the status file gets those warnings too. A copy that names `bkit-test-awake.mjs` (the template, replaced or current) runs its hold limit through that file: a missing `scripts/ci/bkit-test-awake.mjs` is added from the template; a copy byte-identical to a shipped template is replaced with the current one; an edited copy without `--hold-s` is left with a warning to merge by hand, because until then the lock script refuses every run that holds the tests lock with exit 73 and `outcome=refused`. | 6.1.0-6.2.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Machine-lock copies without wait and hold times | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: an exact-byte copy matching a shipped `6.1.0-6.3.0` release (including the distinct `v6.2.0` `4d6ace20…` and `v6.3.0` `13154206…` baselines) is replaced with the current timing template (unhashed write, dry-run identical); any consumer-edited copy whose text has no `wait_ms=` stays byte-identical with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because lock-wait and held-time durations stay 0 until merged. A copy that also lacks the queue, the status file or the hold limit gets those warnings too. | 6.1.0-6.3.0 | `.bkit/core/engine/install/modules/core.integration.test.ts` (fixtures `tests/fixtures/machine-lock/machine-lock-6.2.0.sh`, `machine-lock-6.3.0.sh`) |
 | Machine-lock copies without the fast-push mode | `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, called by `runBkitDocs`) | `scripts/ci/bkit-machine-lock.sh`: a copy byte-identical to a shipped release is replaced with the template; any other copy whose text has no `LOCAL_STACK_LOCK_WHOLE` is left with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand, because until then a push started with `BKIT_PUSH_FAST=1` runs at normal speed. A copy that also lacks the queue, the status file, the hold limit or the timings gets those warnings too. | 6.1.0-6.3.0 | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Branded check names | `.bkit/core/engine/install/modules/core.ts` (`migrateBrandedCheckNames`, called by `runBkitDocs`) | Exact shipped old `name:` lines in `.github/workflows/bkit-cloud.yml` (`context`, `claude`, `opencode` jobs), `bkit-renovate.yml` (`Renovate`) and `bkit-trivy.yml` (`Trivy`) → `bkit-*`; a job `name:` is inserted under `renovate:` / `trivy:` when the workflow name was rewritten and the job has none (comment lines at job-key indent do not end the job block; a result with two job `name:` lines is not written and logs a warning naming the manual rename); the old `bkit-stub:health` block in the `bkit.testing.ciWorkflow` file → the current block. A customised line stays. One log line per renamed check names old and new and says to update branch protection. Unhashed writes. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
diff --git a/docs/testing.md b/docs/testing.md
index d3e91b73f..38df807bd 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -690,13 +690,6 @@ Direct test commands and package scripts use `scripts/ci/bkit-test-awake.mjs` as
 
 As `root` on Linux, bkit's own test commands start without the `dac_override` and `dac_read_search` file-permission powers, through `scripts/ci/bkit-test-powers.mjs`, so tests that expect a permission refusal get one. Start Vitest through that script in any new command that runs it.
 
-The wrapper records a `--shell` chain's process tree from the start of the command, often in the first second and then about once a second, so a cancellation also waits for a process whose parent has exited. That includes a process that the chain left in the background on purpose.
-
-A cancellation reaches the chain in one of two ways:
-
-- **A signal sent to the wrapper** (such as `kill -TERM`): the wrapper passes it to the shell, to the shell's children and to each recorded process whose parent has exited.
-- **A Ctrl-C at a terminal:** the terminal has already sent `SIGINT` to the wrapper's process group, so the wrapper sends it only to the shell's children outside that group. A leftover process, which is a recorded process whose parent has exited, has 5 seconds to end by itself, for instance to finish its cleanup. Then it gets one `SIGTERM`, not `SIGINT`, because a shell starts a background (`&`) job with `SIGINT` ignored, and what the job starts inherits that. A process that ignores `SIGTERM` is still waited for.
-
 When a shell cancellation's initial process lookup is unavailable, the wrapper retries once after 50 ms if its own shell remains live. Persistent lookup failure retains the shell-only fallback and reports bounded lookup status, signal, error code and stderr details. The cancellation fixture keeps the last 4096 characters of wrapper stderr and reports the wrapper's exit state and worker markers in failed wait assertions and failed cleanup diagnostics, so JUnit failure records retain the evidence.
 
 Keep the existing test timeouts. Keep the Mac's lid open; the assertion does not guarantee protection against lid closure or an explicit sleep request. The display may sleep normally.
diff --git a/scripts/ci/bkit-test-awake.mjs b/scripts/ci/bkit-test-awake.mjs
index c8fd2d707..767f46df5 100644
--- a/scripts/ci/bkit-test-awake.mjs
+++ b/scripts/ci/bkit-test-awake.mjs
@@ -16,37 +16,22 @@ import { pathToFileURL } from "node:url";
 function psBinary() {
   for (const dir of (process.env.PATH ?? "").split(":")) {
     const candidate = join(dir || ".", "ps");
-    // `existsSync` is false for a folder that refuses the lookup, where `statSync` throws.
-    if (!existsSync(candidate)) continue;
     const stat = statSync(candidate, { throwIfNoEntry: false });
     if (stat?.isFile() && (stat.mode & 0o111) !== 0) return candidate;
   }
   return "/bin/ps";
 }
 
-/** How long a leftover process has to end by itself after a Ctrl-C at a terminal. */
-const LEFTOVER_MS = 5000;
-
-const TABLE_ARGS = "-A -o pid= -o ppid= -o pgid= -o stat= -o lstart=".split(" ");
-
-/** The running processes in `ps` output, by pid, each with its parent, group and start time. */
-function parseTable(stdout) {
-  const processes = new Map();
-  for (const row of stdout.split("\n")) {
-    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
-    if (!match || match[4].startsWith("Z")) continue;
-    const [, pid, parent, group, , started] = match;
-    processes.set(Number(pid), { parent: Number(parent), group: Number(group), started });
-  }
-  return processes;
-}
-
 function processTable(onFailure = () => {}) {
-  const result = spawnSync(psBinary(), TABLE_ARGS, {
-    encoding: "utf8",
-    timeout: 1000,
-    env: { ...process.env, LC_ALL: "C" },
-  });
+  const result = spawnSync(
+    psBinary(),
+    ["-A", "-o", "pid=", "-o", "ppid=", "-o", "stat=", "-o", "lstart="],
+    {
+      encoding: "utf8",
+      timeout: 1000,
+      env: { ...process.env, LC_ALL: "C" },
+    },
+  );
   if (result.error || result.status !== 0) {
     const stderr = String(result.stderr ?? "")
       .trim()
@@ -56,27 +41,13 @@ function processTable(onFailure = () => {}) {
     );
     return null;
   }
-  return parseTable(result.stdout);
-}
-
-/**
- * `processTable` without blocking the event loop; resolves null on any error. The `ps` runs in its
- * own process group, so a Ctrl-C at the terminal does not end it.
- */
-function readTable() {
-  return new Promise((resolve) => {
-    const ps = spawn(psBinary(), TABLE_ARGS, {
-      stdio: ["ignore", "pipe", "ignore"],
-      timeout: 1000,
-      detached: process.platform !== "win32",
-      env: { ...process.env, LC_ALL: "C" },
-    });
-    let stdout = "";
-    ps.stdout?.setEncoding("utf8");
-    ps.stdout?.on("data", (chunk) => (stdout += chunk));
-    ps.on("error", () => resolve(null));
-    ps.on("close", (code) => resolve(code === 0 ? parseTable(stdout) : null));
-  }).catch(() => null);
+  const processes = new Map();
+  for (const row of result.stdout.split("\n")) {
+    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
+    if (!match || match[3].startsWith("Z")) continue;
+    processes.set(Number(match[1]), { parent: Number(match[2]), started: match[4] });
+  }
+  return processes;
 }
 
 function collectDescendants(processes, tracked) {
@@ -92,46 +63,6 @@ function collectDescendants(processes, tracked) {
   } while (added);
 }
 
-/** Bring a tracked tree up to date: drop exited and reused pids, then add new descendants. */
-function updateTree(processes, tracked) {
-  for (const [pid, entry] of tracked) {
-    const current = processes.get(pid);
-    // A null entry is a command that no table has listed yet.
-    if (!current || (entry && current.started !== entry.started)) tracked.delete(pid);
-    else tracked.set(pid, current);
-  }
-  collectDescendants(processes, tracked);
-}
-
-/**
- * Record `child`'s process tree while it runs, so a process whose parent exits stays known: often
- * in the first second, then once a second. Resolves, once a record in flight is in it, to the tree.
- */
-function recordTree(child) {
-  const tree = new Map();
-  const running = () => child.exitCode === null && child.signalCode === null;
-  const from = Date.now();
-  let pending;
-  const record = async () => {
-    while (running()) {
-      pending = readTable().then((processes) => {
-        if (!processes) return;
-        // The command may have exited since `ps` listed it; its descendants are still recorded.
-        if (!tree.has(child.pid) && processes.has(child.pid))
-          tree.set(child.pid, processes.get(child.pid));
-        updateTree(processes, tree);
-      });
-      await pending;
-      await delay(Date.now() - from < 1000 ? 100 : 1000, undefined, { ref: false });
-    }
-  };
-  record();
-  return async () => {
-    await pending;
-    return tree;
-  };
-}
-
 /** Whether `pid` still runs; a signal it cannot receive from us counts as running. */
 function alive(pid) {
   try {
@@ -165,18 +96,8 @@ function inTerminalForeground() {
   return result.status === 0 && tpgid > 0 && tpgid === pgid;
 }
 
-/**
- * Cancel a shell chain and wait for its descendants, those `recorded` holds too. `signal` goes to
- * the shell, to its children and to each process whose parent has exited; a command that still runs
- * answers for its own descendants. A process that the chain left in the background counts as well,
- * even after its parent has exited.
- *
- * With `atTerminal`, a Ctrl-C has already reached the wrapper's process group, so `signal` is not
- * sent there. A process whose parent has exited, other than the shell itself, is a leftover
- * process: it has 5 seconds to end by itself, then gets one TERM. A process that ignores TERM is
- * still waited for.
- */
-async function cancelShell(child, signal, recorded, atTerminal) {
+/** Send `signal` through a shell chain and wait for its descendants; a null signal only waits. */
+async function cancelShell(child, signal) {
   const failures = [];
   const recordFailure = (detail) => failures.push(detail);
   let processes = processTable(recordFailure);
@@ -187,37 +108,27 @@ async function cancelShell(child, signal, recorded, atTerminal) {
     processes = processTable(recordFailure);
   }
   const root = processes?.get(child.pid);
-  const tracked = new Map(root ? [[child.pid, root]] : []);
-  if (processes) {
-    // A recorded process counts while the same pid still has the same start time.
-    for (const [pid, entry] of await recorded()) {
-      const current = processes.get(pid);
-      if (current?.started === entry.started) tracked.set(pid, current);
-    }
-    collectDescendants(processes, tracked);
-  }
-  if (tracked.size === 0) {
+  if (!root) {
     if (!processes)
       console.error(
         `bkit-test-awake: could not inspect shell commands; waiting for completion (${failures.join("; ")})`,
       );
-    if (!atTerminal) child.kill(signal);
+    if (signal) child.kill(signal);
     return;
   }
-  const reached = atTerminal ? processes?.get(process.pid)?.group : undefined;
+  const tracked = new Map([[child.pid, root]]);
+  collectDescendants(processes, tracked);
   const signalled = new Set();
-  const signalProcess = (pid, entry, sent = signal) => {
-    // The start time tells a process apart from a later one with the same pid.
-    const key = `${pid}:${entry.started}:${sent}`;
-    if (signalled.has(key)) return;
-    signalled.add(key);
-    if (sent !== signal || entry.group !== reached) signalPid(pid, sent);
+  const signalProcess = (pid, entry) => {
+    const identity = `${pid}:${entry.started}`;
+    if (signalled.has(identity)) return;
+    signalled.add(identity);
+    if (signal) signalPid(pid, signal);
   };
   // Live command owners retain responsibility for their descendants and locks.
   for (const [pid, entry] of tracked) {
     if (pid === child.pid || entry.parent === child.pid) signalProcess(pid, entry);
   }
-  const termAt = Date.now() + LEFTOVER_MS;
   let inspectionReported = false;
   while (tracked.size > 0) {
     await delay(50);
@@ -230,15 +141,15 @@ async function cancelShell(child, signal, recorded, atTerminal) {
       inspectionReported = true;
       continue;
     }
-    updateTree(processes, tracked);
-    // An exited intermediary can leave a worker behind; cancel that orphan root. After a Ctrl-C
-    // at a terminal it gets a TERM in place of the INT, which a shell's `&` job ignores, and
-    // that setting is inherited by what the job starts.
     for (const [pid, entry] of tracked) {
-      const orphan = !tracked.has(entry.parent);
-      if (atTerminal && orphan && pid !== child.pid) {
-        if (Date.now() >= termAt) signalProcess(pid, entry, "SIGTERM");
-      } else if (orphan || entry.parent === child.pid) signalProcess(pid, entry);
+      const current = processes.get(pid);
+      if (current?.started !== entry.started) tracked.delete(pid);
+      else tracked.set(pid, current);
+    }
+    collectDescendants(processes, tracked);
+    // An exited intermediary can leave a worker behind; cancel that orphan root.
+    for (const [pid, entry] of tracked) {
+      if (entry.parent === child.pid || !tracked.has(entry.parent)) signalProcess(pid, entry);
     }
   }
 }
@@ -269,7 +180,13 @@ async function holdLimit(child, closing, { holdS, graceS, stoppedFile }, state)
       return;
     }
     const processes = processTable();
-    if (processes) updateTree(processes, tracked);
+    if (!processes) return;
+    for (const [pid, entry] of tracked) {
+      const current = processes.get(pid);
+      if (!current || (entry && current.started !== entry.started)) tracked.delete(pid);
+      else tracked.set(pid, current);
+    }
+    collectDescendants(processes, tracked);
   };
   const end = Date.now() + holdS * 1000;
   while (!closed && Date.now() < end) {
@@ -356,17 +273,16 @@ export async function runAwake(
     let child;
     const state = { stopping: false };
     let cleanup;
-    let recorded;
     const forward = (signal) => {
       if (!child?.pid || state.stopping) return;
       // A Ctrl-C at the terminal already reached the command, so it is not sent again; a shell
-      // chain is still waited for, and `cancelShell` picks which of its processes get a signal.
-      const atTerminal = signal === "SIGINT" && platform !== "win32" && foreground();
+      // chain is still waited for.
+      const resend = !(signal === "SIGINT" && platform !== "win32" && foreground());
       if (shell) {
-        cleanup ??= cancelShell(child, signal, recorded, atTerminal);
+        cleanup ??= cancelShell(child, resend ? signal : null);
         return;
       }
-      if (atTerminal) return;
+      if (!resend) return;
       try {
         child.kill(signal);
       } catch (error) {
@@ -383,15 +299,11 @@ export async function runAwake(
     child = spawnCommand(command, args, {
       stdio: ["inherit", "inherit", "inherit", ...extra],
     });
-    if (shell && child.pid) recorded = recordTree(child);
     const held =
       hold && child.pid
         ? holdLimit(child, new Promise((resolve) => child.on("close", resolve)), hold, state)
         : Promise.resolve(false);
     const [code, signal] = await once(child, "close");
-    // An interrupted chain can close before this process has handled its own SIGINT, which is
-    // what starts the cancel.
-    if (shell && (code === 130 || signal === "SIGINT")) await delay(50);
     await cleanup;
     if (await held) return 124;
     return code ?? 128 + (constants.signals[signal] ?? 1);
diff --git a/scripts/ci/bkit-test-awake.test.mjs b/scripts/ci/bkit-test-awake.test.mjs
index 38ce5d26f..80606805d 100644
--- a/scripts/ci/bkit-test-awake.test.mjs
+++ b/scripts/ci/bkit-test-awake.test.mjs
@@ -4,14 +4,12 @@ import { AsyncLocalStorage } from "node:async_hooks";
 import { spawn, spawnSync as rawSpawnSync } from "node:child_process";
 import { once } from "node:events";
 import {
-  chmodSync,
   existsSync,
   mkdirSync,
   mkdtempSync as rawMkdtempSync,
   readdirSync,
   readFileSync,
   rmSync,
-  symlinkSync,
   writeFileSync,
 } from "node:fs";
 import { basename, join, resolve } from "node:path";
@@ -26,7 +24,6 @@ const NESTED_TEST_TIMEOUT_MS = 9500;
 const TEST_CONCURRENCY = 3;
 const WORKER_POOL_SIZE = 2;
 const FIXTURE_CONCURRENCY = 1;
-const TERMINAL_CONCURRENCY = 4;
 const rawProcessKill = process.kill.bind(process);
 
 function createScopeStore() {
@@ -794,7 +791,6 @@ function test(name, options, fn) {
     suiteScheduled = true;
     queueMicrotask(() => {
       const liveProcessTests = [];
-      const terminalTests = [];
       const workerPoolTests = [];
       const directTests = [];
       for (const entry of queuedTests) {
@@ -806,14 +802,11 @@ function test(name, options, fn) {
         const usesLiveProcesses =
           !blocksEventLoop &&
           (usesInProcessAwake ||
-            /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|terminalFixture|spawn)\b/.test(
+            /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|spawn)\b/.test(
               source,
             ));
         if (blocksEventLoop) {
           workerPoolTests.push(entry);
-        } else if (/\bterminalFixture\b/.test(source)) {
-          // Each has its own terminal and folder, and spends its time waiting.
-          terminalTests.push(entry);
         } else if (usesLiveProcesses) {
           liveProcessTests.push([entry, usesInProcessAwake]);
         } else {
@@ -853,13 +846,6 @@ function test(name, options, fn) {
             }
           });
         }
-        if (terminalTests.length > 0) {
-          describe("terminal", { concurrency: TERMINAL_CONCURRENCY }, () => {
-            for (const [entryName, entryOptions, entryFn] of terminalTests) {
-              rawTest(entryName, entryOptions, (t, ...rest) => runScopedTest(t, entryFn, rest));
-            }
-          });
-        }
         for (const [entryName, entryOptions, entryFn] of directTests) {
           rawTest(entryName, entryOptions, (t, ...rest) => runScopedTest(t, entryFn, rest));
         }
@@ -2271,817 +2257,132 @@ test(
 );
 
 test(
-  "waits for a worker whose parent exits before ps answers",
+  "a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back",
   { skip: process.platform === "win32", timeout: 12000 },
   async (t) => {
+    // `python3` gives a real pseudo-terminal on Linux and macOS alike.
+    if (rawSpawnSync("python3", ["-c", "import pty"]).status !== 0) {
+      t.skip(`no pseudo-terminal: python3 with pty is missing on ${process.platform}`);
+      return;
+    }
     const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
       encoding: "utf8",
     }).stdout.trim();
     assert.ok(realPs, "the fixture needs a ps to slow down");
-    // The runner starts the worker and exits as soon as Ctrl-C reaches it, so the worker has lost
-    // its parent before a slow ps can list it.
-    const fixture = cancellationFixture(
-      t,
-      (worker, dir) => [
-        "--shell",
-        `${quote(process.execPath)} ${quote(join(dir, "runner.cjs"))} ${quote(worker)}; echo later > ${quote(join(dir, "later"))}`,
-      ],
-      (dir, env) => {
-        writeFileSync(
-          join(dir, "runner.cjs"),
-          `
-          const fs = require("node:fs");
-          const path = require("node:path");
-          const { spawn } = require("node:child_process");
-          process.on("SIGINT", () => process.exit(130));
-          spawn(process.execPath, [process.argv[2]], { stdio: "inherit" });
-          fs.writeFileSync(path.join(__dirname, "runner"), String(process.pid));
-          setInterval(() => {}, 100);
-        `,
-        );
-        // Only the wrapper under test gets this PATH; the test's own ps calls stay fast.
-        const bin = join(dir, "bin");
-        mkdirSync(bin);
-        writeFileSync(join(bin, "ps"), `#!/bin/sh\nsleep 0.35\nexec ${quote(realPs)} "$@"\n`, {
-          mode: 0o755,
-        });
-        env.PATH = `${bin}:${env.PATH}`;
-      },
-    );
-    await until(
-      () => existsSync(fixture.file("ready")) && existsSync(fixture.file("runner")),
-      "worker readiness",
-    );
-    const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
-    const runnerPid = Number(readFileSync(fixture.file("runner"), "utf8"));
-    // Time for the wrapper to have seen the worker while its parent was still there.
-    await delay(2000);
-    // As a terminal's Ctrl-C does, signal the whole process group at once.
-    fixture.killGroup("SIGINT");
-    await until(() => existsSync(fixture.file("cancelled")), "worker cancellation");
-    await until(() => !isRunning(runnerPid), "runner exit");
-    await delay(1500);
-    assert.equal(
-      isRunning(fixture.child.pid),
-      true,
-      "the wrapper returned before its worker finished",
-    );
-    writeFileSync(fixture.file("release"), "finish cleanup");
-    const [code] = await fixture.closed;
-    assert.equal(code, 130);
-    assert.equal(existsSync(fixture.file("finished")), true);
-    assert.equal(existsSync(fixture.file("later")), false);
-    assert.equal(isRunning(pid), false);
-  },
-);
-
-test(
-  "a PATH folder that may not be entered changes nothing about a --shell run",
-  { skip: process.platform === "win32", timeout: 12000 },
-  () => {
     const base = resolve("tmp");
     mkdirSync(base, { recursive: true });
-    const dir = mkdtempSync(join(base, "awake-path-"));
-    // Looking into `locked` throws for any user but `root`; a link to itself throws for `root` too.
-    const locked = join(dir, "locked");
-    const loop = join(dir, "loop");
-    mkdirSync(locked);
-    chmodSync(locked, 0o000);
-    symlinkSync(loop, loop);
-    try {
-      const result = spawnSync(
-        process.execPath,
-        [script, "--shell", "echo start; sleep 1; echo end"],
-        {
-          encoding: "utf8",
-          timeout: FIXTURE_DEADLINE_MS,
-          env: { ...process.env, PATH: `${locked}:${loop}:${process.env.PATH}` },
-        },
-      );
-      assert.equal(result.status, 0, result.stderr);
-      assert.equal(result.stdout, "start\nend\n");
-    } finally {
-      chmodSync(locked, 0o700);
-      rmSync(dir, { recursive: true, force: true });
-    }
-  },
-);
-
-/**
- * A folder and environment for a `--shell` chain that starts a background job, which logs every
- * signal it gets, and runs `ending` only once the wrapper has that job in its record.
- */
-function recordedJobFixture(t, ending = "") {
-  const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
-    encoding: "utf8",
-  }).stdout.trim();
-  assert.ok(realPs, "the fixture needs a ps to stand behind");
-  const base = resolve("tmp");
-  mkdirSync(base, { recursive: true });
-  const dir = mkdtempSync(join(base, "awake-left-"));
-  const file = (name) => join(dir, name);
-  t.after(() => {
-    const pid = existsSync(file("pid-job")) ? Number(readFileSync(file("pid-job"), "utf8")) : 0;
-    if (pid && isRunning(pid)) process.kill(pid, "SIGKILL");
-    rmSync(dir, { recursive: true, force: true });
-  });
-  writeFileSync(
-    file("job.cjs"),
-    `
-    const fs = require("node:fs");
-    const path = require("node:path");
-    for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"])
-      process.on(signal, () => fs.appendFileSync(path.join(__dirname, "signals"), signal + "\\n"));
-    fs.writeFileSync(path.join(__dirname, "pid-job"), String(process.pid));
-    setTimeout(() => process.exit(0), 25000);
-  `,
-  );
-  // Only the wrapper gets this `ps`. The wrapper lists the processes again only once it has
-  // recorded the list before, so a list that follows one with the job in it shows the record.
-  const bin = file("bin");
-  mkdirSync(bin);
-  writeFileSync(
-    join(bin, "ps"),
-    [
-      "#!/bin/sh",
-      // Only the list of all processes asks for start times.
-      `case "$*" in *lstart=*) ;; *) exec ${quote(realPs)} "$@" ;; esac`,
-      `cd ${quote(dir)} || exit`,
-      "[ -e listed ] && : > recorded",
-      `table=$(${quote(realPs)} "$@") || exit`,
-      `printf '%s\\n' "$table"`,
-      `[ -e pid-job ] && printf '%s\\n' "$table" | grep -q "^ *$(cat pid-job) " && : > listed`,
-      "exit 0",
-      "",
-    ].join("\n"),
-    { mode: 0o755 },
-  );
-  const chain = [
-    `${quote(process.execPath)} job.cjs >/dev/null 2>&1 &`,
-    "until [ -e recorded ]; do sleep 0.05; done",
-    ending,
-  ].join("\n");
-  const env = { ...process.env, PATH: `${bin}:${process.env.PATH}` };
-  return { dir, file, chain, env };
-}
-
-// The background job of a `recordedJobFixture` got no signal and runs on.
-async function assertJobLeftAlone({ file }) {
-  const jobPid = Number(readFileSync(file("pid-job"), "utf8"));
-  // Time for a signal sent as the wrapper ended to reach the job's log.
-  await delay(300);
-
-  assert.equal(existsSync(file("signals")), false, "the job gets no signal");
-  assert.equal(isRunning(jobPid), true, "the job runs on");
-}
-
-test(
-  "a normal end of a --shell chain sends a recorded background process no signal",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = recordedJobFixture(t);
-    const result = spawnSync(process.execPath, [script, "--shell", fixture.chain], {
-      cwd: fixture.dir,
-      encoding: "utf8",
-      timeout: FIXTURE_DEADLINE_MS,
-      env: fixture.env,
-    });
-    assert.equal(result.status, 0, result.stderr);
-    await assertJobLeftAlone(fixture);
-  },
-);
-
-test(
-  "a --shell chain that exits 130 by itself leaves its background process running",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = recordedJobFixture(t, "exit 130");
-    const result = spawnSync(process.execPath, [script, "--shell", fixture.chain], {
-      cwd: fixture.dir,
-      encoding: "utf8",
-      timeout: FIXTURE_DEADLINE_MS,
-      env: fixture.env,
-    });
-    assert.equal(result.status, 130, result.stderr);
-    await assertJobLeftAlone(fixture);
-  },
-);
-
-/**
- * A folder for a run of the wrapper on a new terminal, or null after skipping `t` where none can
- * be had. A process that writes its number to `pid-{name}` there is checked and cleaned up by name.
- * The terminal's session leader ignores INT and outlives the wrapper, so the wrapper's exit does
- * not hang up the terminal and hide a process that it left running.
- */
-function terminalFixture(t) {
-  // `python3` gives a real terminal on Linux and macOS alike; `script` differs between the two.
-  const probe = rawSpawnSync("python3", ["-c", "import os, pty; os.waitstatus_to_exitcode"]);
-  if (probe.status !== 0) {
-    t.skip(`no pseudo-terminal: python3 3.9 or later with pty is missing on ${process.platform}`);
-    return null;
-  }
-  const base = resolve("tmp");
-  mkdirSync(base, { recursive: true });
-  const dir = mkdtempSync(join(base, "awake-tty-"));
-  const file = (name) => join(dir, name);
-  // Types Ctrl-C at the terminal once a byte arrives on stdin.
-  writeFileSync(
-    file("terminal.py"),
-    [
-      "import os, pty, select, signal, subprocess, sys, time",
-      "def receipt(name, value):",
-      "    target = os.path.join(os.path.dirname(os.path.abspath(__file__)), name)",
-      "    with open(target + '.tmp', 'w') as out:",
-      "        out.write(str(value))",
-      "    os.rename(target + '.tmp', target)",
-      "pid, terminal = pty.fork()",
-      "if pid == 0:",
-      "    signal.signal(signal.SIGINT, signal.SIG_IGN)",
-      "    default = lambda: signal.signal(signal.SIGINT, signal.SIG_DFL)",
-      "    code = subprocess.Popen(sys.argv[1:], preexec_fn=default).wait()",
-      "    receipt('status', code if code >= 0 else 128 - code)",
-      "    time.sleep(30)",
-      "    os._exit(0)",
-      "receipt('leader', pid)",
-      "watched = [0, terminal]",
-      "while True:",
-      "    ready = select.select(watched, [], [], 0.02)[0]",
-      "    if 0 in ready:",
-      "        if os.read(0, 1):",
-      "            os.write(terminal, bytes([3]))",
-      "        else:",
-      "            watched.remove(0)",
-      "    if terminal in ready:",
-      "        try:",
-      "            output = os.read(terminal, 4096)",
-      "        except OSError:",
-      "            output = b''",
-      "        if output:",
-      "            os.write(1, output)",
-      "        else:",
-      "            watched.remove(terminal)",
-      "    if os.waitpid(pid, os.WNOHANG)[0]:",
-      "        sys.exit(0)",
-      "",
-    ].join("\n"),
-  );
-  const read = (name) => (existsSync(file(name)) ? readFileSync(file(name), "utf8") : null);
-  const pidOf = (name) => Number(read(`pid-${name}`) ?? 0);
-  let terminal;
-  let closed;
-  let output = "";
-  let pressed = 0;
-  t.after(async () => {
-    const targets = [-Number(read("leader") ?? 0)];
-    for (const entry of readdirSync(dir)) {
-      if (entry.startsWith("pid-")) targets.push(Number(read(entry)));
-    }
-    for (const target of targets) {
-      if (!target) continue;
-      try {
-        process.kill(target, "SIGKILL");
-      } catch (error) {
-        if (error.code !== "ESRCH") throw error;
+    const dir = mkdtempSync(join(base, "awake-tty-"));
+    const file = (name) => join(dir, name);
+    const pidOf = (name) =>
+      existsSync(file(`pid-${name}`)) ? Number(readFileSync(file(`pid-${name}`), "utf8")) : 0;
+    let terminal;
+    let closed;
+    t.after(async () => {
+      for (const name of ["wrapper", "shell", "job", "fg", "parent", "leader"]) {
+        const pid = pidOf(name);
+        if (!pid) continue;
+        try {
+          process.kill(pid, "SIGKILL");
+        } catch (error) {
+          if (error.code !== "ESRCH") throw error;
+        }
       }
-    }
-    if (terminal) {
-      terminal.kill("SIGKILL");
-      await closed;
-    }
-    rmSync(dir, { recursive: true, force: true });
-  });
-  return {
-    dir,
-    file,
-    read,
-    pidOf,
-    node: (name) => `${quote(process.execPath)} ${quote(file(name))}`,
-    output: () => output,
-    /** Run the wrapper with `--shell chain` in the folder, as the terminal's foreground job. */
-    start(chain, env = process.env) {
-      terminal = spawn(
-        "python3",
-        [file("terminal.py"), process.execPath, script, "--shell", chain],
-        { cwd: dir, env, stdio: ["pipe", "pipe", "pipe"] },
-      );
-      for (const stream of [terminal.stdout, terminal.stderr])
-        stream.on("data", (chunk) => (output = (output + chunk).slice(-4096)));
-      closed = once(terminal, "close");
-    },
-    press() {
-      pressed = Date.now();
-      terminal.stdin.write("c");
-    },
-    sincePress: () => Date.now() - pressed,
-    /** The wrapper's exit status, or a note that it still waits `ms` after the Ctrl-C. */
-    async exit(ms) {
-      while (read("status") === null) {
-        if (Date.now() >= pressed + ms) return `still waiting after ${ms} ms`;
-        await delay(20);
+      if (terminal) {
+        terminal.kill("SIGKILL");
+        await closed;
       }
-      return Number(read("status"));
-    },
-  };
-}
-
-/** Wait for every one of `cases`, run side by side, and report all that failed. */
-async function settleAll(cases) {
-  const results = await Promise.allSettled(cases);
-  const failures = results.filter((result) => result.status === "rejected");
-  assert.equal(failures.length, 0, failures.map((result) => result.reason.message).join("\n"));
-}
-
-// Exit 130 after a Ctrl-C that left a process behind: the limit allows the 5 seconds that such a
-// process has to end by itself, and a margin.
-async function assertExit130(fixture, label = "") {
-  const code = await fixture.exit(8000);
-  assert.equal(code, 130, `${label}\n${fixture.output()}`);
-}
-
-// As `assertExit130`, where the process left behind must also have had its 5 seconds.
-async function assertLateExit(fixture, label) {
-  await assertExit130(fixture, label);
-  const waited = fixture.sincePress();
-  assert.ok(waited >= 4500, `the leftover process was stopped after only ${waited} ms`);
-}
-
-// Start `chain`, which writes `pid-job` and `pid-fg`, press Ctrl-C and see both processes end.
-async function assertLeftoverStopped(
-  fixture,
-  chain,
-  assertExit = assertExit130,
-  press = () => fixture.press(),
-) {
-  const { pidOf } = fixture;
-  fixture.start(chain);
-  await until(() => pidOf("job") > 0 && pidOf("fg") > 0, `both processes of ${chain}`);
-  const jobPid = pidOf("job");
-  const fgPid = pidOf("fg");
-  // Time for the wrapper to record the job while its parent is still there.
-  await delay(1500);
-
-  await press(fixture);
-  await assertExit(fixture, chain);
-
-  await until(() => !isRunning(jobPid) && !isRunning(fgPid), `nothing left running of ${chain}`);
-}
-
-// A command that records its number and then runs until a signal or its own end.
-const lingerScript = (name) => `
-  const fs = require("node:fs");
-  const path = require("node:path");
-  fs.writeFileSync(path.join(__dirname, "pid-${name}"), String(process.pid));
-  setTimeout(() => process.exit(0), 60000);
-`;
-
-// Detached helpers, each logging the signals it gets to `signals-{name}` and ending 300 ms after
-// the first, so a second signal would show. The starter stays long enough for the wrapper to
-// record them, then leaves them behind.
-function writeDetachedHelpers(fixture, names) {
-  writeFileSync(
-    fixture.file("helper.cjs"),
-    `
-    const fs = require("node:fs");
-    const path = require("node:path");
-    const name = process.argv[2];
-    let ending = false;
-    for (const signal of ["SIGINT", "SIGTERM"])
-      process.on(signal, () => {
-        fs.appendFileSync(path.join(__dirname, "signals-" + name), signal + "\\n");
-        if (!ending) setTimeout(() => process.exit(0), 300);
-        ending = true;
-      });
-    fs.writeFileSync(path.join(__dirname, "pid-" + name), String(process.pid));
-    setTimeout(() => process.exit(0), 25000);
-  `,
-  );
-  writeFileSync(
-    fixture.file("starter.cjs"),
-    `
-    const fs = require("node:fs");
-    const path = require("node:path");
-    const { spawn } = require("node:child_process");
-    const names = ${JSON.stringify(names)};
-    for (const name of names)
-      spawn(process.execPath, [path.join(__dirname, "helper.cjs"), name], {
-        detached: true,
-        stdio: "ignore",
-      }).unref();
-    const wait = setInterval(() => {
-      if (!names.every((name) => fs.existsSync(path.join(__dirname, "pid-" + name)))) return;
-      clearInterval(wait);
-      setTimeout(() => {}, 1500);
-    }, 20);
-  `,
-  );
-}
-
-test(
-  "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { file, read, pidOf, node } = fixture;
-    writeDetachedHelpers(fixture, ["helper"]);
-    // Stands for a long command in the wrapper's own group, and counts the INTs that reach it.
-    writeFileSync(
-      file("stayer.cjs"),
-      `
-      const fs = require("node:fs");
-      const path = require("node:path");
-      let interrupts = 0;
-      process.on("SIGINT", () => {
-        fs.writeFileSync(path.join(__dirname, "interrupts"), String(++interrupts));
-        setTimeout(() => process.exit(130), 300);
-      });
-      fs.writeFileSync(path.join(__dirname, "pid-stayer"), String(process.pid));
-      setTimeout(() => process.exit(0), 60000);
-    `,
-    );
-    fixture.start(
-      `${node("starter.cjs")}; ${node("stayer.cjs")}; echo later > ${quote(file("later"))}`,
-    );
-    await until(() => pidOf("helper") > 0, "the detached helper");
-    await until(() => pidOf("stayer") > 0, "the command after the helper's starter");
-    const helperPid = pidOf("helper");
-    const stayerPid = pidOf("stayer");
-
-    fixture.press();
-    await assertLateExit(fixture);
-
-    assert.equal(read("signals-helper"), "SIGTERM\n", "one TERM and no INT for the orphan");
-    assert.equal(read("interrupts"), "1", "INT reaches its own group once");
-    assert.equal(existsSync(file("later")), false);
-    await until(() => !isRunning(helperPid), "helper exit");
-    assert.equal(isRunning(stayerPid), false);
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { file, read, pidOf, node } = fixture;
-    // Ignores INT, counts each TERM and lives on for 300 ms after the first.
-    writeFileSync(
-      file("job.cjs"),
-      `
-      const fs = require("node:fs");
-      const path = require("node:path");
-      let terms = 0;
-      process.on("SIGINT", () => {});
-      process.on("SIGTERM", () => {
-        fs.writeFileSync(path.join(__dirname, "terms"), String(++terms));
-        if (terms === 1) setTimeout(() => process.exit(0), 300);
-      });
-      fs.writeFileSync(path.join(__dirname, "pid-job"), String(process.pid));
-      setTimeout(() => process.exit(0), 25000);
-    `,
-    );
-    writeFileSync(file("fg.cjs"), lingerScript("fg"));
-    writeFileSync(file("nested.sh"), `${node("job.cjs")} &\n${node("fg.cjs")}\n`);
-    fixture.start("sh nested.sh");
-    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "the job and the command after it");
-    const jobPid = pidOf("job");
-    const fgPid = pidOf("fg");
-    // Time for the wrapper to record the job while its parent is still there.
-    await delay(1500);
-
-    fixture.press();
-    await assertLateExit(fixture);
-
-    assert.equal(read("terms"), "1", "the job gets one TERM");
-    await until(() => !isRunning(jobPid) && !isRunning(fgPid), "no process left running");
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { pidOf } = fixture;
-    fixture.start("sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'");
-    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "both sleeps");
-    const jobPid = pidOf("job");
-    const fgPid = pidOf("fg");
-    await delay(1500);
-
-    fixture.press();
-    await assertLateExit(fixture);
-
-    await until(() => !isRunning(jobPid) && !isRunning(fgPid), "no process left running");
-  },
-);
-
-// A command that needs 2 seconds of cleanup after INT, and records any TERM it gets meanwhile.
-const cleanupScript = `
-  const fs = require("node:fs");
-  const path = require("node:path");
-  const file = (name) => path.join(__dirname, name);
-  let interrupted = false;
-  let terms = 0;
-  process.on("SIGTERM", () => fs.writeFileSync(file("terms"), String(++terms)));
-  process.on("SIGINT", () => {
-    if (interrupted) return;
-    interrupted = true;
-    setTimeout(() => {
-      fs.writeFileSync(file("finished"), "done");
-      process.exit(0);
-    }, 2000);
-  });
-  fs.writeFileSync(file("pid-clean"), String(process.pid));
-  setTimeout(() => process.exit(0), 25000);
-`;
-
-async function assertCleanupFinishes(fixture, chain, env) {
-  const { file, read, pidOf } = fixture;
-  writeFileSync(file("clean.cjs"), cleanupScript);
-  fixture.start(chain, env);
-  await until(() => pidOf("clean") > 0, `the command to clean up in ${chain}`);
-  const cleanPid = pidOf("clean");
-  await delay(1500);
-
-  fixture.press();
-  const code = await fixture.exit(6000);
-
-  assert.equal(code, 130, `${chain}\n${fixture.output()}`);
-  assert.equal(read("terms"), null, `no TERM during the cleanup in ${chain}`);
-  assert.equal(read("finished"), "done", `the cleanup finishes before the exit in ${chain}`);
-  assert.equal(existsSync(file("later")), false);
-  await until(() => !isRunning(cleanPid), "cleanup command exit");
-}
-
-test(
-  "a Ctrl-C at a terminal lets a foreground command finish its cleanup, with no TERM, in the chain and in a nested script",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const direct = terminalFixture(t);
-    if (!direct) return;
-    const nested = terminalFixture(t);
-    writeFileSync(nested.file("nested.sh"), `${nested.node("clean.cjs")}\necho after > after\n`);
-    await settleAll([
-      assertCleanupFinishes(direct, `${direct.node("clean.cjs")}; echo later > later`),
-      assertCleanupFinishes(nested, "sh nested.sh; echo later > later"),
-    ]);
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal lets a command under pnpm run finish its cleanup, with no TERM",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    writeFileSync(
-      fixture.file("package.json"),
-      JSON.stringify({ private: true, scripts: { clean: "node clean.cjs" } }),
-    );
-    const env = { ...process.env, npm_config_verify_deps_before_run: "false" };
-    if (rawSpawnSync("pnpm", ["--version"], { cwd: fixture.dir, env }).status !== 0) {
-      t.skip("pnpm is missing, so the case through `pnpm run` cannot run");
-      return;
-    }
-    await assertCleanupFinishes(fixture, "pnpm run clean; echo later > later", env);
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { file, read, pidOf, node } = fixture;
-    // Needs 2 seconds of cleanup after INT, and logs every signal it gets meanwhile.
-    writeFileSync(
-      file("worker.cjs"),
-      `
-      const fs = require("node:fs");
-      const path = require("node:path");
-      const file = (name) => path.join(__dirname, name);
-      let cleaning = false;
-      process.on("SIGTERM", () => fs.appendFileSync(file("signals"), "SIGTERM\\n"));
-      process.on("SIGINT", () => {
-        fs.appendFileSync(file("signals"), "SIGINT\\n");
-        if (cleaning) return;
-        cleaning = true;
-        setTimeout(() => {
-          fs.writeFileSync(file("finished"), "done");
-          process.exit(0);
-        }, 2000);
-      });
-      fs.writeFileSync(file("pid-worker"), String(process.pid));
-      setTimeout(() => process.exit(0), 25000);
-    `,
-    );
-    // Starts the worker in its own group, and exits 300 ms after its INT.
-    writeFileSync(
-      file("runner.cjs"),
-      `
-      const fs = require("node:fs");
-      const path = require("node:path");
-      const { spawn } = require("node:child_process");
-      process.on("SIGINT", () => setTimeout(() => process.exit(130), 300));
-      spawn(process.execPath, [path.join(__dirname, "worker.cjs")], { stdio: "inherit" });
-      fs.writeFileSync(path.join(__dirname, "pid-runner"), String(process.pid));
-      setTimeout(() => process.exit(0), 60000);
-    `,
-    );
-    fixture.start(`${node("runner.cjs")}; echo later > ${quote(file("later"))}`);
-    await until(() => pidOf("runner") > 0 && pidOf("worker") > 0, "the runner and its worker");
-    const workerPid = pidOf("worker");
-    // Time for the wrapper to record the worker while its parent is still there.
-    await delay(1500);
-
-    fixture.press();
-    const code = await fixture.exit(6000);
-
-    assert.equal(code, 130, fixture.output());
-    assert.equal(read("finished"), "done", "the cleanup finishes before the exit");
-    assert.equal(read("signals"), "SIGINT\n", "one INT and no TERM during the cleanup");
-    assert.equal(existsSync(file("later")), false);
-    await until(() => !isRunning(workerPid), "worker exit");
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    // The job's parent becomes `sleep 60`, which `exec` puts in the script's place.
-    writeFileSync(
-      fixture.file("nested.sh"),
-      "sleep 25 &\necho $! > pid-job\necho $$ > pid-fg\nexec sleep 60\n",
-    );
-    await assertLeftoverStopped(fixture, "sh nested.sh", assertLateExit);
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { file, node } = fixture;
-    writeFileSync(file("fg.cjs"), lingerScript("fg"));
-    writeFileSync(file("nested.sh"), `${node("clean.cjs")} &\n${node("fg.cjs")}\n`);
-    await assertCleanupFinishes(fixture, "sh nested.sh; echo later > later");
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal stops the background job of a dash -c or zsh -c chain",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    // Both may replace themselves with the last command of `-c`, depending on their version.
-    const shell = ["dash", "zsh"].find((name) => rawSpawnSync(name, ["-c", ":"]).status === 0);
-    if (!shell) {
-      t.skip("dash and zsh are both missing, so the case through `-c` cannot run");
-      return;
-    }
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    await assertLeftoverStopped(
-      fixture,
-      `${shell} -c 'sleep 25 & echo $! > pid-job; echo $$ > pid-fg; sleep 60'`,
-    );
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal still stops a background job when the wrapper is held up",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const direct = terminalFixture(t);
-    if (!direct) return;
-    const nested = terminalFixture(t);
-    const job = "sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'";
-    writeFileSync(nested.file("nested.sh"), `${job}\n`);
-    // Stopped before the Ctrl-C, the wrapper handles it only after the chain has closed.
-    const holdUp = async (fixture) => {
-      // The chain's parent is the wrapper.
-      const wrapperPid = fixture.pidOf("wrapper");
-      process.kill(wrapperPid, "SIGSTOP");
-      fixture.press();
-      await delay(300);
-      process.kill(wrapperPid, "SIGCONT");
-    };
-    await settleAll([
-      assertLeftoverStopped(direct, `echo $PPID > pid-wrapper; ${job}`, assertExit130, holdUp),
-      assertLeftoverStopped(
-        nested,
-        "echo $PPID > pid-wrapper; sh nested.sh",
-        assertExit130,
-        holdUp,
-      ),
-    ]);
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { file, read, pidOf, node } = fixture;
-    // Run as `program`, it starts itself once more as `child`, in the same group. Each does nothing
-    // on INT, logs each TERM and ends 300 ms after the first, so a second TERM would show.
+      // A slowed `ps` that the wrapper had started ends by itself.
+      await delay(500);
+      rmSync(dir, { recursive: true, force: true });
+    });
+    // Plays an interactive shell: it puts the program it starts in the terminal's foreground
+    // group, takes the terminal back as soon as that program has died, and stays, so the terminal
+    // is not hung up. Ctrl-C is typed once a byte arrives on stdin.
     writeFileSync(
-      file("background.cjs"),
+      file("terminal.py"),
       `
-      const fs = require("node:fs");
-      const path = require("node:path");
-      const { spawn } = require("node:child_process");
-      const name = process.argv[2] || "program";
-      let ending = false;
-      process.on("SIGINT", () => {});
-      process.on("SIGTERM", () => {
-        fs.appendFileSync(path.join(__dirname, "signals-" + name), "SIGTERM\\n");
-        if (!ending) setTimeout(() => process.exit(0), 300);
-        ending = true;
-      });
-      if (name === "program") spawn(process.execPath, [__filename, "child"], { stdio: "inherit" });
-      fs.writeFileSync(path.join(__dirname, "pid-" + name), String(process.pid));
-      setTimeout(() => process.exit(0), 25000);
-    `,
+import os, pty, select, signal, subprocess, sys, time
+
+def receipt(name, pid):
+    with open("pid-" + name, "w") as out:
+        out.write(str(pid))
+
+def foreground():
+    os.setpgrp()
+    os.tcsetpgrp(0, os.getpgrp())
+    signal.signal(signal.SIGINT, signal.SIG_DFL)
+    signal.signal(signal.SIGTTOU, signal.SIG_DFL)
+
+# Like \`git push\` while its hook runs: it keeps the default INT action and waits for its child.
+PARENT = """
+import signal, subprocess, sys
+signal.signal(signal.SIGINT, signal.SIG_DFL)
+sys.exit(subprocess.Popen(sys.argv[1:]).wait())
+"""
+
+pid, terminal = pty.fork()
+if pid == 0:
+    signal.signal(signal.SIGINT, signal.SIG_IGN)
+    signal.signal(signal.SIGTTOU, signal.SIG_IGN)
+    parent = subprocess.Popen([sys.executable, "-c", PARENT] + sys.argv[1:], preexec_fn=foreground)
+    receipt("parent", parent.pid)
+    parent.wait()
+    os.tcsetpgrp(0, os.getpgrp())
+    time.sleep(30)
+    os._exit(0)
+receipt("leader", pid)
+watched = [0, terminal]
+while True:
+    ready = select.select(watched, [], [], 0.02)[0]
+    if 0 in ready:
+        if os.read(0, 1):
+            os.write(terminal, bytes([3]))
+        else:
+            watched.remove(0)
+    if terminal in ready:
+        try:
+            output = os.read(terminal, 4096)
+        except OSError:
+            output = b""
+        if not output:
+            watched.remove(terminal)
+    if os.waitpid(pid, os.WNOHANG)[0]:
+        sys.exit(0)
+`,
     );
-    writeFileSync(file("fg.cjs"), lingerScript("fg"));
-    fixture.start(
-      `${node("background.cjs")} & ${node("fg.cjs")}; echo later > ${quote(file("later"))}`,
-    );
-    await until(
-      () => ["program", "child", "fg"].every((name) => pidOf(name) > 0),
-      "the background program, its child and the command after it",
-    );
-    const pids = ["program", "child", "fg"].map(pidOf);
-    // Time for the wrapper to record the child while its parent is still there.
-    await delay(1500);
-
-    fixture.press();
-    await assertLateExit(fixture);
-
-    assert.equal(read("signals-program"), "SIGTERM\n", "one TERM for the background program");
-    assert.equal(read("signals-child"), "SIGTERM\n", "one TERM for its child");
-    assert.equal(existsSync(file("later")), false);
-    await until(() => pids.every((pid) => !isRunning(pid)), "no process left running");
-  },
-);
-
-test(
-  "a Ctrl-C at a terminal sends a reused process number no signal",
-  { skip: process.platform === "win32", timeout: 12000 },
-  async (t) => {
-    const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
-      encoding: "utf8",
-    }).stdout.trim();
-    assert.ok(realPs, "the fixture needs a ps to stand behind");
-    const fixture = terminalFixture(t);
-    if (!fixture) return;
-    const { file, read, pidOf, node } = fixture;
-    writeDetachedHelpers(fixture, ["kept", "reused"]);
-    writeFileSync(file("stayer.cjs"), lingerScript("stayer"));
-    // Only the wrapper gets this `ps`. Once `reused-pid` exists, it lists that number with another
-    // start time, as it would for a new process that was given the number of a recorded one.
+    // A slow \`ps\`, so that the terminal is always back before the wrapper can ask who has it.
     const bin = file("bin");
     mkdirSync(bin);
-    writeFileSync(
-      join(bin, "ps"),
-      [
-        "#!/bin/sh",
-        `flag=${quote(file("reused-pid"))}`,
-        `[ -e "$flag" ] || exec ${quote(realPs)} "$@"`,
-        `${quote(realPs)} "$@" | awk -v pid="$(cat "$flag")" '$1 == pid { $NF = "1999" } { print }'`,
-        "",
-      ].join("\n"),
-      { mode: 0o755 },
-    );
-    fixture.start(`${node("starter.cjs")}; ${node("stayer.cjs")}`, {
-      ...process.env,
-      PATH: `${bin}:${process.env.PATH}`,
+    writeFileSync(file("bin/ps"), `#!/bin/sh\nsleep 0.2\nexec ${quote(realPs)} "$@"\n`, {
+      mode: 0o755,
+    });
+    const chain = [
+      "echo $PPID > pid-wrapper; echo $$ > pid-shell",
+      "sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'",
+    ].join("\n");
+    terminal = spawn("python3", [file("terminal.py"), process.execPath, script, "--shell", chain], {
+      cwd: dir,
+      env: { ...process.env, PATH: `${bin}:${process.env.PATH}` },
+      stdio: ["pipe", "ignore", "pipe"],
     });
-    await until(() => pidOf("kept") > 0 && pidOf("reused") > 0, "both detached helpers");
-    await until(() => pidOf("stayer") > 0, "the command after the helpers' starter");
-    const reusedPid = pidOf("reused");
-    writeFileSync(file("reused-pid"), String(reusedPid));
+    let errors = "";
+    terminal.stderr.on("data", (chunk) => (errors = (errors + chunk).slice(-4096)));
+    closed = once(terminal, "close");
+    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "both sleeps");
+    const wrapperPid = pidOf("wrapper");
+    assert.equal(isRunning(wrapperPid), true, errors);
+    // Time for the wrapper to record the job while its parent is still there.
+    await delay(1500);
 
-    fixture.press();
-    const code = await fixture.exit(8000);
+    const pressed = Date.now();
+    terminal.stdin.write("c");
+    while (isRunning(wrapperPid) && Date.now() < pressed + 8000) await delay(20);
 
-    assert.equal(code, 130, fixture.output());
-    // The unchanged helper got a signal, so both were in the wrapper's record.
-    assert.match(read("signals-kept") ?? "", /^SIG(INT|TERM)\n$/);
-    await delay(300);
-    assert.equal(read("signals-reused"), null);
-    assert.equal(isRunning(reusedPid), true, "the reused number's process is left alone");
+    assert.equal(
+      isRunning(wrapperPid),
+      false,
+      `the wrapper still waits for \`sleep 25\` 8 seconds after the Ctrl-C\n${errors}`,
+    );
   },
 );
 
diff --git a/tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt b/tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt
deleted file mode 100644
index 767f46df5..000000000
--- a/tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt
+++ /dev/null
@@ -1,379 +0,0 @@
-#!/usr/bin/env node
-// Example. Copy into scripts/ci/ and own it. bkit install does not write this file.
-// Usage: node scripts/ci/bkit-test-awake.mjs command [args...]
-// Chains: node scripts/ci/bkit-test-awake.mjs --shell 'first && second'
-// Hold limit: node scripts/ci/bkit-test-awake.mjs --hold-s N [--grace-s G] [--stopped-file P] [--pass-fds 3,4] -- command [args...]
-
-import { spawn, spawnSync } from "node:child_process";
-import { once } from "node:events";
-import { existsSync, statSync, writeFile } from "node:fs";
-import { constants } from "node:os";
-import { join } from "node:path";
-import { setTimeout as delay } from "node:timers/promises";
-import { pathToFileURL } from "node:url";
-
-/** The first executable `ps` on PATH, else /bin/ps. */
-function psBinary() {
-  for (const dir of (process.env.PATH ?? "").split(":")) {
-    const candidate = join(dir || ".", "ps");
-    const stat = statSync(candidate, { throwIfNoEntry: false });
-    if (stat?.isFile() && (stat.mode & 0o111) !== 0) return candidate;
-  }
-  return "/bin/ps";
-}
-
-function processTable(onFailure = () => {}) {
-  const result = spawnSync(
-    psBinary(),
-    ["-A", "-o", "pid=", "-o", "ppid=", "-o", "stat=", "-o", "lstart="],
-    {
-      encoding: "utf8",
-      timeout: 1000,
-      env: { ...process.env, LC_ALL: "C" },
-    },
-  );
-  if (result.error || result.status !== 0) {
-    const stderr = String(result.stderr ?? "")
-      .trim()
-      .slice(-1024);
-    onFailure(
-      `status=${result.status} signal=${result.signal ?? "none"} error=${result.error?.code ?? "none"} stderr=${stderr}`,
-    );
-    return null;
-  }
-  const processes = new Map();
-  for (const row of result.stdout.split("\n")) {
-    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
-    if (!match || match[3].startsWith("Z")) continue;
-    processes.set(Number(match[1]), { parent: Number(match[2]), started: match[4] });
-  }
-  return processes;
-}
-
-function collectDescendants(processes, tracked) {
-  let added;
-  do {
-    added = false;
-    for (const [pid, entry] of processes) {
-      if (!tracked.has(pid) && tracked.has(entry.parent) && pid !== process.pid) {
-        tracked.set(pid, entry);
-        added = true;
-      }
-    }
-  } while (added);
-}
-
-/** Whether `pid` still runs; a signal it cannot receive from us counts as running. */
-function alive(pid) {
-  try {
-    process.kill(pid, 0);
-    return true;
-  } catch (error) {
-    return error.code !== "ESRCH";
-  }
-}
-
-/** Signal `pid`; a process that already exited is not an error. */
-function signalPid(pid, signal) {
-  try {
-    process.kill(pid, signal);
-  } catch (error) {
-    if (error.code !== "ESRCH")
-      console.error(`bkit-test-awake: could not signal command ${pid}: ${error.message}`);
-  }
-}
-
-/**
- * True when this process is in its terminal's foreground group: a Ctrl-C there already reached
- * the command, so passing INT on would deliver it twice.
- */
-function inTerminalForeground() {
-  const result = spawnSync(psBinary(), ["-o", "tpgid=", "-o", "pgid=", "-p", String(process.pid)], {
-    encoding: "utf8",
-    timeout: 1000,
-  });
-  const [tpgid, pgid] = (result.stdout ?? "").trim().split(/\s+/).map(Number);
-  return result.status === 0 && tpgid > 0 && tpgid === pgid;
-}
-
-/** Send `signal` through a shell chain and wait for its descendants; a null signal only waits. */
-async function cancelShell(child, signal) {
-  const failures = [];
-  const recordFailure = (detail) => failures.push(detail);
-  let processes = processTable(recordFailure);
-  if (!processes) {
-    if (child.exitCode !== null || child.signalCode !== null) return;
-    await delay(50);
-    if (child.exitCode !== null || child.signalCode !== null) return;
-    processes = processTable(recordFailure);
-  }
-  const root = processes?.get(child.pid);
-  if (!root) {
-    if (!processes)
-      console.error(
-        `bkit-test-awake: could not inspect shell commands; waiting for completion (${failures.join("; ")})`,
-      );
-    if (signal) child.kill(signal);
-    return;
-  }
-  const tracked = new Map([[child.pid, root]]);
-  collectDescendants(processes, tracked);
-  const signalled = new Set();
-  const signalProcess = (pid, entry) => {
-    const identity = `${pid}:${entry.started}`;
-    if (signalled.has(identity)) return;
-    signalled.add(identity);
-    if (signal) signalPid(pid, signal);
-  };
-  // Live command owners retain responsibility for their descendants and locks.
-  for (const [pid, entry] of tracked) {
-    if (pid === child.pid || entry.parent === child.pid) signalProcess(pid, entry);
-  }
-  let inspectionReported = false;
-  while (tracked.size > 0) {
-    await delay(50);
-    processes = processTable();
-    if (!processes) {
-      if (!inspectionReported)
-        console.error(
-          "bkit-test-awake: waiting to inspect cancelled commands before releasing the assertion",
-        );
-      inspectionReported = true;
-      continue;
-    }
-    for (const [pid, entry] of tracked) {
-      const current = processes.get(pid);
-      if (current?.started !== entry.started) tracked.delete(pid);
-      else tracked.set(pid, current);
-    }
-    collectDescendants(processes, tracked);
-    // An exited intermediary can leave a worker behind; cancel that orphan root.
-    for (const [pid, entry] of tracked) {
-      if (entry.parent === child.pid || !tracked.has(entry.parent)) signalProcess(pid, entry);
-    }
-  }
-}
-
-/**
- * Stop `child` and every process started under it once `holdS` seconds pass: one TERM to each,
- * then KILL to those left after `graceS`. The tree is recorded every second, so a process whose
- * parent exited is still stopped; each is recorded with its start time, so a reused pid is never
- * signalled. Without a ps that lists start times, only the command itself can be stopped.
- * `stoppedFile`, when set, is created as the stop starts. Resolves true when it stopped the
- * command, false when the command finished first.
- */
-async function holdLimit(child, closing, { holdS, graceS, stoppedFile }, state) {
-  let closed = false;
-  closing.then(() => (closed = true));
-  const pause = (ms) => Promise.race([delay(ms, undefined, { ref: false }), closing]);
-  const first = processTable();
-  const tree = first !== null;
-  if (!tree)
-    console.error(
-      "bkit-test-awake: ps with lstart is not available (procps on Linux), so the --hold-s limit can stop only the command itself, not the processes started under it",
-    );
-  // The command's start time is null when it was already gone from the first table.
-  const tracked = new Map([[child.pid, first?.get(child.pid) ?? null]]);
-  const refresh = () => {
-    if (!tree) {
-      for (const pid of tracked.keys()) if (!alive(pid)) tracked.delete(pid);
-      return;
-    }
-    const processes = processTable();
-    if (!processes) return;
-    for (const [pid, entry] of tracked) {
-      const current = processes.get(pid);
-      if (!current || (entry && current.started !== entry.started)) tracked.delete(pid);
-      else tracked.set(pid, current);
-    }
-    collectDescendants(processes, tracked);
-  };
-  const end = Date.now() + holdS * 1000;
-  while (!closed && Date.now() < end) {
-    refresh();
-    await pause(Math.min(1000, Math.max(0, end - Date.now())));
-  }
-  if (closed) return false;
-  refresh();
-  if (!tracked.has(child.pid) || !alive(child.pid)) return false;
-  state.stopping = true;
-  // The stop goes ahead without the file; the caller then reads the 124 as the command's own.
-  if (stoppedFile)
-    writeFile(stoppedFile, "", (error) => {
-      if (error) console.error(`bkit-test-awake: could not write ${stoppedFile}: ${error.message}`);
-    });
-  // Each process gets one TERM, so a second one never cuts short its own shutdown.
-  const termed = new Set();
-  const term = () => {
-    for (const [pid, entry] of tracked) {
-      const identity = `${pid}:${entry?.started}`;
-      if (termed.has(identity)) continue;
-      termed.add(identity);
-      signalPid(pid, "SIGTERM");
-    }
-  };
-  term();
-  const killAt = Date.now() + graceS * 1000;
-  while (tracked.size > 0 && Date.now() < killAt) {
-    await delay(100);
-    refresh();
-    term();
-  }
-  for (let round = 0; round < 20 && tracked.size > 0; round++) {
-    for (const pid of tracked.keys()) signalPid(pid, "SIGKILL");
-    await delay(100);
-    refresh();
-  }
-  return true;
-}
-
-/**
- * Run a command with a macOS sleep assertion owned by this process. With `hold`, the command is
- * stopped once `hold.holdS` seconds pass (see `holdLimit`) and the result is 124, and the
- * descriptors in `hold.fds` are handed to the command too. `foreground` says whether this process
- * is in its terminal's foreground group.
- */
-export async function runAwake(
-  command,
-  args,
-  platform = process.platform,
-  hold = null,
-  foreground = inTerminalForeground,
-) {
-  const shell = command === "--shell" && platform !== "win32";
-  if (command === "--shell") {
-    command = shell ? "/bin/sh" : process.env.ComSpec || "cmd.exe";
-    args = shell
-      ? ["-c", `trap 'exit 130' INT\ntrap 'exit 143' TERM\ntrap 'exit 129' HUP\n${args[0]}`]
-      : ["/d", "/s", "/c", args[0]];
-  }
-  let assertion;
-  if (platform === "darwin") {
-    assertion = spawn("/usr/bin/caffeinate", ["-is", "-w", String(process.pid)], {
-      stdio: "ignore",
-      detached: true,
-    });
-    try {
-      await once(assertion, "spawn");
-    } catch (error) {
-      console.error(`bkit-test-awake: caffeinate could not run: ${error.message}`);
-      return 127;
-    }
-  }
-
-  // cross-spawn handles Windows command shims and argument escaping; elsewhere it is spawn.
-  const spawnCommand = platform === "win32" ? (await import("cross-spawn")).default : spawn;
-  // Descriptors above 2 reach the command only when listed in `hold.fds`, each at its own number.
-  const fds = hold?.fds ?? [];
-  const extra = Array.from({ length: Math.max(2, ...fds) - 2 }, (_, i) =>
-    fds.includes(i + 3) ? i + 3 : "ignore",
-  );
-  let handlers = [];
-  try {
-    let child;
-    const state = { stopping: false };
-    let cleanup;
-    const forward = (signal) => {
-      if (!child?.pid || state.stopping) return;
-      // A Ctrl-C at the terminal already reached the command, so it is not sent again; a shell
-      // chain is still waited for.
-      const resend = !(signal === "SIGINT" && platform !== "win32" && foreground());
-      if (shell) {
-        cleanup ??= cancelShell(child, resend ? signal : null);
-        return;
-      }
-      if (!resend) return;
-      try {
-        child.kill(signal);
-      } catch (error) {
-        if (error.code !== "ESRCH") throw error;
-      }
-    };
-    // The handlers go in before the command starts: a signal without one ends this process and
-    // leaves the command running. A handler runs only once the command has started.
-    handlers = ["SIGINT", "SIGTERM", "SIGHUP"].map((signal) => {
-      const handler = () => forward(signal);
-      process.on(signal, handler);
-      return [signal, handler];
-    });
-    child = spawnCommand(command, args, {
-      stdio: ["inherit", "inherit", "inherit", ...extra],
-    });
-    const held =
-      hold && child.pid
-        ? holdLimit(child, new Promise((resolve) => child.on("close", resolve)), hold, state)
-        : Promise.resolve(false);
-    const [code, signal] = await once(child, "close");
-    await cleanup;
-    if (await held) return 124;
-    return code ?? 128 + (constants.signals[signal] ?? 1);
-  } catch (error) {
-    const reason = error.code === "ENOENT" ? "not found on PATH" : "could not run";
-    console.error(`bkit-test-awake: ${command} ${reason}: ${error.message}`);
-    return error.code === "EACCES" ? 126 : 127;
-  } finally {
-    for (const [signal, handler] of handlers) process.off(signal, handler);
-    if (assertion && assertion.exitCode === null && assertion.signalCode === null) {
-      const closed = once(assertion, "close");
-      assertion.kill();
-      await closed;
-    }
-  }
-}
-
-/**
- * `--hold-s N [--grace-s G] [--stopped-file P] [--pass-fds A,B] [--]` off the front of argv: the
- * limits, the file to create when the limit stops the command, the open descriptors above 2 to
- * hand the command, and the rest; null when a value is invalid.
- */
-function holdOptions(argv) {
-  const whole = (value, min) =>
-    /^\d+$/.test(value ?? "") && Number(value) >= min ? Number(value) : null;
-  const holdS = whole(argv[1], 1);
-  let rest = argv.slice(2);
-  let graceS = 10;
-  if (rest[0] === "--grace-s") {
-    graceS = whole(rest[1], 0);
-    rest = rest.slice(2);
-  }
-  let stoppedFile = null;
-  if (rest[0] === "--stopped-file") {
-    stoppedFile = rest[1] || null;
-    if (!stoppedFile) return null;
-    rest = rest.slice(2);
-  }
-  let fds = [];
-  if (rest[0] === "--pass-fds") {
-    fds = (rest[1] ?? "")
-      .split(",")
-      .filter(Boolean)
-      .map((fd) => whole(fd, 3));
-    rest = rest.slice(2);
-  }
-  if (rest[0] === "--") rest = rest.slice(1);
-  if (holdS === null || graceS === null) return null;
-  if (fds.some((fd) => fd === null || !existsSync(`/dev/fd/${fd}`))) return null;
-  return { hold: { holdS, graceS, stoppedFile, fds }, rest };
-}
-
-if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
-  let argv = process.argv.slice(2);
-  let hold = null;
-  if (argv[0] === "--hold-s") {
-    const options = holdOptions(argv);
-    if (!options) {
-      console.error(
-        "bkit-test-awake: --hold-s needs a whole number of seconds of at least 1, --grace-s one of at least 0, --stopped-file a path, and --pass-fds open descriptor numbers of at least 3",
-      );
-      process.exit(2);
-    }
-    ({ hold, rest: argv } = options);
-  }
-  const [command, ...args] = argv;
-  if (!command || (command === "--shell" && args.length !== 1)) {
-    console.error("bkit-test-awake: name a command, or --shell followed by one command string");
-    process.exitCode = 2;
-  } else {
-    process.exitCode = await runAwake(command, args, process.platform, hold);
-  }
-}
