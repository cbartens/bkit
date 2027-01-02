diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index c14aaab74..96b79f2db 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -5,3 +5,10 @@
 {"schema":3,"ts":1798583991500,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":4,"lastConfirmed":1798583991500}
 {"schema":3,"ts":1798584157895,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":5,"lastConfirmed":1798584157895}
 {"schema":3,"ts":1798586819887,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"64e1990e1ce8a7a907b936c8769088cb534fae6c"},"recurrenceCount":2,"lastConfirmed":1798586819887}
+{"schema":3,"ts":1798587753755,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/install/modules/core.integration.test.ts` \"replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"3d658a60e1da66a89812d5e0899e1f45a95a805f"},"recurrenceCount":1}
+{"schema":3,"ts":1798587772957,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":6,"lastConfirmed":1798587772957}
+{"schema":3,"ts":1798590588318,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":7,"lastConfirmed":1798590588318}
+{"schema":3,"ts":1798592792535,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":8,"lastConfirmed":1798592792535}
+{"schema":3,"ts":1798594266431,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":9,"lastConfirmed":1798594266431}
+{"schema":3,"ts":1798596582181,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"64e1990e1ce8a7a907b936c8769088cb534fae6c"},"recurrenceCount":3,"lastConfirmed":1798596582181}
+{"schema":3,"ts":1798601214204,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":10,"lastConfirmed":1798601214204}
diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.mjs
index 5ee510e76..c8fd2d707 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.mjs
@@ -16,21 +16,27 @@ import { pathToFileURL } from "node:url";
 function psBinary() {
   for (const dir of (process.env.PATH ?? "").split(":")) {
     const candidate = join(dir || ".", "ps");
+    // `existsSync` is false for a folder that refuses the lookup, where `statSync` throws.
+    if (!existsSync(candidate)) continue;
     const stat = statSync(candidate, { throwIfNoEntry: false });
     if (stat?.isFile() && (stat.mode & 0o111) !== 0) return candidate;
   }
   return "/bin/ps";
 }
 
-const TABLE_ARGS = ["-A", "-o", "pid=", "-o", "ppid=", "-o", "stat=", "-o", "lstart="];
+/** How long a leftover process has to end by itself after a Ctrl-C at a terminal. */
+const LEFTOVER_MS = 5000;
 
-/** The running processes in `ps` output, by pid, each with its parent and start time. */
+const TABLE_ARGS = "-A -o pid= -o ppid= -o pgid= -o stat= -o lstart=".split(" ");
+
+/** The running processes in `ps` output, by pid, each with its parent, group and start time. */
 function parseTable(stdout) {
   const processes = new Map();
   for (const row of stdout.split("\n")) {
-    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
-    if (!match || match[3].startsWith("Z")) continue;
-    processes.set(Number(match[1]), { parent: Number(match[2]), started: match[4] });
+    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
+    if (!match || match[4].startsWith("Z")) continue;
+    const [, pid, parent, group, , started] = match;
+    processes.set(Number(pid), { parent: Number(parent), group: Number(group), started });
   }
   return processes;
 }
@@ -54,8 +60,8 @@ function processTable(onFailure = () => {}) {
 }
 
 /**
- * `processTable` without blocking the event loop; resolves null when `ps` fails. The `ps` runs in
- * its own process group, so a Ctrl-C at the terminal does not end it.
+ * `processTable` without blocking the event loop; resolves null on any error. The `ps` runs in its
+ * own process group, so a Ctrl-C at the terminal does not end it.
  */
 function readTable() {
   return new Promise((resolve) => {
@@ -70,7 +76,7 @@ function readTable() {
     ps.stdout?.on("data", (chunk) => (stdout += chunk));
     ps.on("error", () => resolve(null));
     ps.on("close", (code) => resolve(code === 0 ? parseTable(stdout) : null));
-  });
+  }).catch(() => null);
 }
 
 function collectDescendants(processes, tracked) {
@@ -99,7 +105,7 @@ function updateTree(processes, tracked) {
 
 /**
  * Record `child`'s process tree while it runs, so a process whose parent exits stays known: often
- * in the first second, then once a second. Resolves to the tree once a record in flight is in it.
+ * in the first second, then once a second. Resolves, once a record in flight is in it, to the tree.
  */
 function recordTree(child) {
   const tree = new Map();
@@ -160,11 +166,17 @@ function inTerminalForeground() {
 }
 
 /**
- * Send `signal` through a shell chain and wait for its descendants, those `recorded` holds too; a
- * null signal only waits. A process that the chain left in the background counts as well, even after
- * its parent has exited: a cancel stops it and waits for it.
+ * Cancel a shell chain and wait for its descendants, those `recorded` holds too. `signal` goes to
+ * the shell, to its children and to each process whose parent has exited; a command that still runs
+ * answers for its own descendants. A process that the chain left in the background counts as well,
+ * even after its parent has exited.
+ *
+ * With `atTerminal`, a Ctrl-C has already reached the wrapper's process group, so `signal` is not
+ * sent there. A process whose parent has exited, other than the shell itself, is a leftover
+ * process: it has 5 seconds to end by itself, then gets one TERM. A process that ignores TERM is
+ * still waited for.
  */
-async function cancelShell(child, signal, recorded) {
+async function cancelShell(child, signal, recorded, atTerminal) {
   const failures = [];
   const recordFailure = (detail) => failures.push(detail);
   let processes = processTable(recordFailure);
@@ -189,20 +201,23 @@ async function cancelShell(child, signal, recorded) {
       console.error(
         `bkit-test-awake: could not inspect shell commands; waiting for completion (${failures.join("; ")})`,
       );
-    if (signal) child.kill(signal);
+    if (!atTerminal) child.kill(signal);
     return;
   }
+  const reached = atTerminal ? processes?.get(process.pid)?.group : undefined;
   const signalled = new Set();
-  const signalProcess = (pid, entry) => {
-    const identity = `${pid}:${entry.started}`;
-    if (signalled.has(identity)) return;
-    signalled.add(identity);
-    if (signal) signalPid(pid, signal);
+  const signalProcess = (pid, entry, sent = signal) => {
+    // The start time tells a process apart from a later one with the same pid.
+    const key = `${pid}:${entry.started}:${sent}`;
+    if (signalled.has(key)) return;
+    signalled.add(key);
+    if (sent !== signal || entry.group !== reached) signalPid(pid, sent);
   };
   // Live command owners retain responsibility for their descendants and locks.
   for (const [pid, entry] of tracked) {
     if (pid === child.pid || entry.parent === child.pid) signalProcess(pid, entry);
   }
+  const termAt = Date.now() + LEFTOVER_MS;
   let inspectionReported = false;
   while (tracked.size > 0) {
     await delay(50);
@@ -216,9 +231,14 @@ async function cancelShell(child, signal, recorded) {
       continue;
     }
     updateTree(processes, tracked);
-    // An exited intermediary can leave a worker behind; cancel that orphan root.
+    // An exited intermediary can leave a worker behind; cancel that orphan root. After a Ctrl-C
+    // at a terminal it gets a TERM in place of the INT, which a shell's `&` job ignores, and
+    // that setting is inherited by what the job starts.
     for (const [pid, entry] of tracked) {
-      if (entry.parent === child.pid || !tracked.has(entry.parent)) signalProcess(pid, entry);
+      const orphan = !tracked.has(entry.parent);
+      if (atTerminal && orphan && pid !== child.pid) {
+        if (Date.now() >= termAt) signalProcess(pid, entry, "SIGTERM");
+      } else if (orphan || entry.parent === child.pid) signalProcess(pid, entry);
     }
   }
 }
@@ -340,13 +360,13 @@ export async function runAwake(
     const forward = (signal) => {
       if (!child?.pid || state.stopping) return;
       // A Ctrl-C at the terminal already reached the command, so it is not sent again; a shell
-      // chain is still waited for.
-      const resend = !(signal === "SIGINT" && platform !== "win32" && foreground());
+      // chain is still waited for, and `cancelShell` picks which of its processes get a signal.
+      const atTerminal = signal === "SIGINT" && platform !== "win32" && foreground();
       if (shell) {
-        cleanup ??= cancelShell(child, resend ? signal : null, recorded);
+        cleanup ??= cancelShell(child, signal, recorded, atTerminal);
         return;
       }
-      if (!resend) return;
+      if (atTerminal) return;
       try {
         child.kill(signal);
       } catch (error) {
@@ -369,6 +389,9 @@ export async function runAwake(
         ? holdLimit(child, new Promise((resolve) => child.on("close", resolve)), hold, state)
         : Promise.resolve(false);
     const [code, signal] = await once(child, "close");
+    // An interrupted chain can close before this process has handled its own SIGINT, which is
+    // what starts the cancel.
+    if (shell && (code === 130 || signal === "SIGINT")) await delay(50);
     await cleanup;
     if (await held) return 124;
     return code ?? 128 + (constants.signals[signal] ?? 1);
diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
index 5af5691f5..38ce5d26f 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
@@ -4,12 +4,14 @@ import { AsyncLocalStorage } from "node:async_hooks";
 import { spawn, spawnSync as rawSpawnSync } from "node:child_process";
 import { once } from "node:events";
 import {
+  chmodSync,
   existsSync,
   mkdirSync,
   mkdtempSync as rawMkdtempSync,
   readdirSync,
   readFileSync,
   rmSync,
+  symlinkSync,
   writeFileSync,
 } from "node:fs";
 import { basename, join, resolve } from "node:path";
@@ -24,6 +26,7 @@ const NESTED_TEST_TIMEOUT_MS = 9500;
 const TEST_CONCURRENCY = 3;
 const WORKER_POOL_SIZE = 2;
 const FIXTURE_CONCURRENCY = 1;
+const TERMINAL_CONCURRENCY = 4;
 const rawProcessKill = process.kill.bind(process);
 
 function createScopeStore() {
@@ -791,6 +794,7 @@ function test(name, options, fn) {
     suiteScheduled = true;
     queueMicrotask(() => {
       const liveProcessTests = [];
+      const terminalTests = [];
       const workerPoolTests = [];
       const directTests = [];
       for (const entry of queuedTests) {
@@ -802,11 +806,14 @@ function test(name, options, fn) {
         const usesLiveProcesses =
           !blocksEventLoop &&
           (usesInProcessAwake ||
-            /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|spawn)\b/.test(
+            /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|terminalFixture|spawn)\b/.test(
               source,
             ));
         if (blocksEventLoop) {
           workerPoolTests.push(entry);
+        } else if (/\bterminalFixture\b/.test(source)) {
+          // Each has its own terminal and folder, and spends its time waiting.
+          terminalTests.push(entry);
         } else if (usesLiveProcesses) {
           liveProcessTests.push([entry, usesInProcessAwake]);
         } else {
@@ -846,6 +853,13 @@ function test(name, options, fn) {
             }
           });
         }
+        if (terminalTests.length > 0) {
+          describe("terminal", { concurrency: TERMINAL_CONCURRENCY }, () => {
+            for (const [entryName, entryOptions, entryFn] of terminalTests) {
+              rawTest(entryName, entryOptions, (t, ...rest) => runScopedTest(t, entryFn, rest));
+            }
+          });
+        }
         for (const [entryName, entryOptions, entryFn] of directTests) {
           rawTest(entryName, entryOptions, (t, ...rest) => runScopedTest(t, entryFn, rest));
         }
@@ -2321,6 +2335,756 @@ test(
   },
 );
 
+test(
+  "a PATH folder that may not be entered changes nothing about a --shell run",
+  { skip: process.platform === "win32", timeout: 12000 },
+  () => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-path-"));
+    // Looking into `locked` throws for any user but `root`; a link to itself throws for `root` too.
+    const locked = join(dir, "locked");
+    const loop = join(dir, "loop");
+    mkdirSync(locked);
+    chmodSync(locked, 0o000);
+    symlinkSync(loop, loop);
+    try {
+      const result = spawnSync(
+        process.execPath,
+        [script, "--shell", "echo start; sleep 1; echo end"],
+        {
+          encoding: "utf8",
+          timeout: FIXTURE_DEADLINE_MS,
+          env: { ...process.env, PATH: `${locked}:${loop}:${process.env.PATH}` },
+        },
+      );
+      assert.equal(result.status, 0, result.stderr);
+      assert.equal(result.stdout, "start\nend\n");
+    } finally {
+      chmodSync(locked, 0o700);
+      rmSync(dir, { recursive: true, force: true });
+    }
+  },
+);
+
+/**
+ * A folder and environment for a `--shell` chain that starts a background job, which logs every
+ * signal it gets, and runs `ending` only once the wrapper has that job in its record.
+ */
+function recordedJobFixture(t, ending = "") {
+  const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
+    encoding: "utf8",
+  }).stdout.trim();
+  assert.ok(realPs, "the fixture needs a ps to stand behind");
+  const base = resolve("tmp");
+  mkdirSync(base, { recursive: true });
+  const dir = mkdtempSync(join(base, "awake-left-"));
+  const file = (name) => join(dir, name);
+  t.after(() => {
+    const pid = existsSync(file("pid-job")) ? Number(readFileSync(file("pid-job"), "utf8")) : 0;
+    if (pid && isRunning(pid)) process.kill(pid, "SIGKILL");
+    rmSync(dir, { recursive: true, force: true });
+  });
+  writeFileSync(
+    file("job.cjs"),
+    `
+    const fs = require("node:fs");
+    const path = require("node:path");
+    for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"])
+      process.on(signal, () => fs.appendFileSync(path.join(__dirname, "signals"), signal + "\\n"));
+    fs.writeFileSync(path.join(__dirname, "pid-job"), String(process.pid));
+    setTimeout(() => process.exit(0), 25000);
+  `,
+  );
+  // Only the wrapper gets this `ps`. The wrapper lists the processes again only once it has
+  // recorded the list before, so a list that follows one with the job in it shows the record.
+  const bin = file("bin");
+  mkdirSync(bin);
+  writeFileSync(
+    join(bin, "ps"),
+    [
+      "#!/bin/sh",
+      // Only the list of all processes asks for start times.
+      `case "$*" in *lstart=*) ;; *) exec ${quote(realPs)} "$@" ;; esac`,
+      `cd ${quote(dir)} || exit`,
+      "[ -e listed ] && : > recorded",
+      `table=$(${quote(realPs)} "$@") || exit`,
+      `printf '%s\\n' "$table"`,
+      `[ -e pid-job ] && printf '%s\\n' "$table" | grep -q "^ *$(cat pid-job) " && : > listed`,
+      "exit 0",
+      "",
+    ].join("\n"),
+    { mode: 0o755 },
+  );
+  const chain = [
+    `${quote(process.execPath)} job.cjs >/dev/null 2>&1 &`,
+    "until [ -e recorded ]; do sleep 0.05; done",
+    ending,
+  ].join("\n");
+  const env = { ...process.env, PATH: `${bin}:${process.env.PATH}` };
+  return { dir, file, chain, env };
+}
+
+// The background job of a `recordedJobFixture` got no signal and runs on.
+async function assertJobLeftAlone({ file }) {
+  const jobPid = Number(readFileSync(file("pid-job"), "utf8"));
+  // Time for a signal sent as the wrapper ended to reach the job's log.
+  await delay(300);
+
+  assert.equal(existsSync(file("signals")), false, "the job gets no signal");
+  assert.equal(isRunning(jobPid), true, "the job runs on");
+}
+
+test(
+  "a normal end of a --shell chain sends a recorded background process no signal",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = recordedJobFixture(t);
+    const result = spawnSync(process.execPath, [script, "--shell", fixture.chain], {
+      cwd: fixture.dir,
+      encoding: "utf8",
+      timeout: FIXTURE_DEADLINE_MS,
+      env: fixture.env,
+    });
+    assert.equal(result.status, 0, result.stderr);
+    await assertJobLeftAlone(fixture);
+  },
+);
+
+test(
+  "a --shell chain that exits 130 by itself leaves its background process running",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = recordedJobFixture(t, "exit 130");
+    const result = spawnSync(process.execPath, [script, "--shell", fixture.chain], {
+      cwd: fixture.dir,
+      encoding: "utf8",
+      timeout: FIXTURE_DEADLINE_MS,
+      env: fixture.env,
+    });
+    assert.equal(result.status, 130, result.stderr);
+    await assertJobLeftAlone(fixture);
+  },
+);
+
+/**
+ * A folder for a run of the wrapper on a new terminal, or null after skipping `t` where none can
+ * be had. A process that writes its number to `pid-{name}` there is checked and cleaned up by name.
+ * The terminal's session leader ignores INT and outlives the wrapper, so the wrapper's exit does
+ * not hang up the terminal and hide a process that it left running.
+ */
+function terminalFixture(t) {
+  // `python3` gives a real terminal on Linux and macOS alike; `script` differs between the two.
+  const probe = rawSpawnSync("python3", ["-c", "import os, pty; os.waitstatus_to_exitcode"]);
+  if (probe.status !== 0) {
+    t.skip(`no pseudo-terminal: python3 3.9 or later with pty is missing on ${process.platform}`);
+    return null;
+  }
+  const base = resolve("tmp");
+  mkdirSync(base, { recursive: true });
+  const dir = mkdtempSync(join(base, "awake-tty-"));
+  const file = (name) => join(dir, name);
+  // Types Ctrl-C at the terminal once a byte arrives on stdin.
+  writeFileSync(
+    file("terminal.py"),
+    [
+      "import os, pty, select, signal, subprocess, sys, time",
+      "def receipt(name, value):",
+      "    target = os.path.join(os.path.dirname(os.path.abspath(__file__)), name)",
+      "    with open(target + '.tmp', 'w') as out:",
+      "        out.write(str(value))",
+      "    os.rename(target + '.tmp', target)",
+      "pid, terminal = pty.fork()",
+      "if pid == 0:",
+      "    signal.signal(signal.SIGINT, signal.SIG_IGN)",
+      "    default = lambda: signal.signal(signal.SIGINT, signal.SIG_DFL)",
+      "    code = subprocess.Popen(sys.argv[1:], preexec_fn=default).wait()",
+      "    receipt('status', code if code >= 0 else 128 - code)",
+      "    time.sleep(30)",
+      "    os._exit(0)",
+      "receipt('leader', pid)",
+      "watched = [0, terminal]",
+      "while True:",
+      "    ready = select.select(watched, [], [], 0.02)[0]",
+      "    if 0 in ready:",
+      "        if os.read(0, 1):",
+      "            os.write(terminal, bytes([3]))",
+      "        else:",
+      "            watched.remove(0)",
+      "    if terminal in ready:",
+      "        try:",
+      "            output = os.read(terminal, 4096)",
+      "        except OSError:",
+      "            output = b''",
+      "        if output:",
+      "            os.write(1, output)",
+      "        else:",
+      "            watched.remove(terminal)",
+      "    if os.waitpid(pid, os.WNOHANG)[0]:",
+      "        sys.exit(0)",
+      "",
+    ].join("\n"),
+  );
+  const read = (name) => (existsSync(file(name)) ? readFileSync(file(name), "utf8") : null);
+  const pidOf = (name) => Number(read(`pid-${name}`) ?? 0);
+  let terminal;
+  let closed;
+  let output = "";
+  let pressed = 0;
+  t.after(async () => {
+    const targets = [-Number(read("leader") ?? 0)];
+    for (const entry of readdirSync(dir)) {
+      if (entry.startsWith("pid-")) targets.push(Number(read(entry)));
+    }
+    for (const target of targets) {
+      if (!target) continue;
+      try {
+        process.kill(target, "SIGKILL");
+      } catch (error) {
+        if (error.code !== "ESRCH") throw error;
+      }
+    }
+    if (terminal) {
+      terminal.kill("SIGKILL");
+      await closed;
+    }
+    rmSync(dir, { recursive: true, force: true });
+  });
+  return {
+    dir,
+    file,
+    read,
+    pidOf,
+    node: (name) => `${quote(process.execPath)} ${quote(file(name))}`,
+    output: () => output,
+    /** Run the wrapper with `--shell chain` in the folder, as the terminal's foreground job. */
+    start(chain, env = process.env) {
+      terminal = spawn(
+        "python3",
+        [file("terminal.py"), process.execPath, script, "--shell", chain],
+        { cwd: dir, env, stdio: ["pipe", "pipe", "pipe"] },
+      );
+      for (const stream of [terminal.stdout, terminal.stderr])
+        stream.on("data", (chunk) => (output = (output + chunk).slice(-4096)));
+      closed = once(terminal, "close");
+    },
+    press() {
+      pressed = Date.now();
+      terminal.stdin.write("c");
+    },
+    sincePress: () => Date.now() - pressed,
+    /** The wrapper's exit status, or a note that it still waits `ms` after the Ctrl-C. */
+    async exit(ms) {
+      while (read("status") === null) {
+        if (Date.now() >= pressed + ms) return `still waiting after ${ms} ms`;
+        await delay(20);
+      }
+      return Number(read("status"));
+    },
+  };
+}
+
+/** Wait for every one of `cases`, run side by side, and report all that failed. */
+async function settleAll(cases) {
+  const results = await Promise.allSettled(cases);
+  const failures = results.filter((result) => result.status === "rejected");
+  assert.equal(failures.length, 0, failures.map((result) => result.reason.message).join("\n"));
+}
+
+// Exit 130 after a Ctrl-C that left a process behind: the limit allows the 5 seconds that such a
+// process has to end by itself, and a margin.
+async function assertExit130(fixture, label = "") {
+  const code = await fixture.exit(8000);
+  assert.equal(code, 130, `${label}\n${fixture.output()}`);
+}
+
+// As `assertExit130`, where the process left behind must also have had its 5 seconds.
+async function assertLateExit(fixture, label) {
+  await assertExit130(fixture, label);
+  const waited = fixture.sincePress();
+  assert.ok(waited >= 4500, `the leftover process was stopped after only ${waited} ms`);
+}
+
+// Start `chain`, which writes `pid-job` and `pid-fg`, press Ctrl-C and see both processes end.
+async function assertLeftoverStopped(
+  fixture,
+  chain,
+  assertExit = assertExit130,
+  press = () => fixture.press(),
+) {
+  const { pidOf } = fixture;
+  fixture.start(chain);
+  await until(() => pidOf("job") > 0 && pidOf("fg") > 0, `both processes of ${chain}`);
+  const jobPid = pidOf("job");
+  const fgPid = pidOf("fg");
+  // Time for the wrapper to record the job while its parent is still there.
+  await delay(1500);
+
+  await press(fixture);
+  await assertExit(fixture, chain);
+
+  await until(() => !isRunning(jobPid) && !isRunning(fgPid), `nothing left running of ${chain}`);
+}
+
+// A command that records its number and then runs until a signal or its own end.
+const lingerScript = (name) => `
+  const fs = require("node:fs");
+  const path = require("node:path");
+  fs.writeFileSync(path.join(__dirname, "pid-${name}"), String(process.pid));
+  setTimeout(() => process.exit(0), 60000);
+`;
+
+// Detached helpers, each logging the signals it gets to `signals-{name}` and ending 300 ms after
+// the first, so a second signal would show. The starter stays long enough for the wrapper to
+// record them, then leaves them behind.
+function writeDetachedHelpers(fixture, names) {
+  writeFileSync(
+    fixture.file("helper.cjs"),
+    `
+    const fs = require("node:fs");
+    const path = require("node:path");
+    const name = process.argv[2];
+    let ending = false;
+    for (const signal of ["SIGINT", "SIGTERM"])
+      process.on(signal, () => {
+        fs.appendFileSync(path.join(__dirname, "signals-" + name), signal + "\\n");
+        if (!ending) setTimeout(() => process.exit(0), 300);
+        ending = true;
+      });
+    fs.writeFileSync(path.join(__dirname, "pid-" + name), String(process.pid));
+    setTimeout(() => process.exit(0), 25000);
+  `,
+  );
+  writeFileSync(
+    fixture.file("starter.cjs"),
+    `
+    const fs = require("node:fs");
+    const path = require("node:path");
+    const { spawn } = require("node:child_process");
+    const names = ${JSON.stringify(names)};
+    for (const name of names)
+      spawn(process.execPath, [path.join(__dirname, "helper.cjs"), name], {
+        detached: true,
+        stdio: "ignore",
+      }).unref();
+    const wait = setInterval(() => {
+      if (!names.every((name) => fs.existsSync(path.join(__dirname, "pid-" + name)))) return;
+      clearInterval(wait);
+      setTimeout(() => {}, 1500);
+    }, 20);
+  `,
+  );
+}
+
+test(
+  "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { file, read, pidOf, node } = fixture;
+    writeDetachedHelpers(fixture, ["helper"]);
+    // Stands for a long command in the wrapper's own group, and counts the INTs that reach it.
+    writeFileSync(
+      file("stayer.cjs"),
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      let interrupts = 0;
+      process.on("SIGINT", () => {
+        fs.writeFileSync(path.join(__dirname, "interrupts"), String(++interrupts));
+        setTimeout(() => process.exit(130), 300);
+      });
+      fs.writeFileSync(path.join(__dirname, "pid-stayer"), String(process.pid));
+      setTimeout(() => process.exit(0), 60000);
+    `,
+    );
+    fixture.start(
+      `${node("starter.cjs")}; ${node("stayer.cjs")}; echo later > ${quote(file("later"))}`,
+    );
+    await until(() => pidOf("helper") > 0, "the detached helper");
+    await until(() => pidOf("stayer") > 0, "the command after the helper's starter");
+    const helperPid = pidOf("helper");
+    const stayerPid = pidOf("stayer");
+
+    fixture.press();
+    await assertLateExit(fixture);
+
+    assert.equal(read("signals-helper"), "SIGTERM\n", "one TERM and no INT for the orphan");
+    assert.equal(read("interrupts"), "1", "INT reaches its own group once");
+    assert.equal(existsSync(file("later")), false);
+    await until(() => !isRunning(helperPid), "helper exit");
+    assert.equal(isRunning(stayerPid), false);
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { file, read, pidOf, node } = fixture;
+    // Ignores INT, counts each TERM and lives on for 300 ms after the first.
+    writeFileSync(
+      file("job.cjs"),
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      let terms = 0;
+      process.on("SIGINT", () => {});
+      process.on("SIGTERM", () => {
+        fs.writeFileSync(path.join(__dirname, "terms"), String(++terms));
+        if (terms === 1) setTimeout(() => process.exit(0), 300);
+      });
+      fs.writeFileSync(path.join(__dirname, "pid-job"), String(process.pid));
+      setTimeout(() => process.exit(0), 25000);
+    `,
+    );
+    writeFileSync(file("fg.cjs"), lingerScript("fg"));
+    writeFileSync(file("nested.sh"), `${node("job.cjs")} &\n${node("fg.cjs")}\n`);
+    fixture.start("sh nested.sh");
+    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "the job and the command after it");
+    const jobPid = pidOf("job");
+    const fgPid = pidOf("fg");
+    // Time for the wrapper to record the job while its parent is still there.
+    await delay(1500);
+
+    fixture.press();
+    await assertLateExit(fixture);
+
+    assert.equal(read("terms"), "1", "the job gets one TERM");
+    await until(() => !isRunning(jobPid) && !isRunning(fgPid), "no process left running");
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { pidOf } = fixture;
+    fixture.start("sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'");
+    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "both sleeps");
+    const jobPid = pidOf("job");
+    const fgPid = pidOf("fg");
+    await delay(1500);
+
+    fixture.press();
+    await assertLateExit(fixture);
+
+    await until(() => !isRunning(jobPid) && !isRunning(fgPid), "no process left running");
+  },
+);
+
+// A command that needs 2 seconds of cleanup after INT, and records any TERM it gets meanwhile.
+const cleanupScript = `
+  const fs = require("node:fs");
+  const path = require("node:path");
+  const file = (name) => path.join(__dirname, name);
+  let interrupted = false;
+  let terms = 0;
+  process.on("SIGTERM", () => fs.writeFileSync(file("terms"), String(++terms)));
+  process.on("SIGINT", () => {
+    if (interrupted) return;
+    interrupted = true;
+    setTimeout(() => {
+      fs.writeFileSync(file("finished"), "done");
+      process.exit(0);
+    }, 2000);
+  });
+  fs.writeFileSync(file("pid-clean"), String(process.pid));
+  setTimeout(() => process.exit(0), 25000);
+`;
+
+async function assertCleanupFinishes(fixture, chain, env) {
+  const { file, read, pidOf } = fixture;
+  writeFileSync(file("clean.cjs"), cleanupScript);
+  fixture.start(chain, env);
+  await until(() => pidOf("clean") > 0, `the command to clean up in ${chain}`);
+  const cleanPid = pidOf("clean");
+  await delay(1500);
+
+  fixture.press();
+  const code = await fixture.exit(6000);
+
+  assert.equal(code, 130, `${chain}\n${fixture.output()}`);
+  assert.equal(read("terms"), null, `no TERM during the cleanup in ${chain}`);
+  assert.equal(read("finished"), "done", `the cleanup finishes before the exit in ${chain}`);
+  assert.equal(existsSync(file("later")), false);
+  await until(() => !isRunning(cleanPid), "cleanup command exit");
+}
+
+test(
+  "a Ctrl-C at a terminal lets a foreground command finish its cleanup, with no TERM, in the chain and in a nested script",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const direct = terminalFixture(t);
+    if (!direct) return;
+    const nested = terminalFixture(t);
+    writeFileSync(nested.file("nested.sh"), `${nested.node("clean.cjs")}\necho after > after\n`);
+    await settleAll([
+      assertCleanupFinishes(direct, `${direct.node("clean.cjs")}; echo later > later`),
+      assertCleanupFinishes(nested, "sh nested.sh; echo later > later"),
+    ]);
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal lets a command under pnpm run finish its cleanup, with no TERM",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    writeFileSync(
+      fixture.file("package.json"),
+      JSON.stringify({ private: true, scripts: { clean: "node clean.cjs" } }),
+    );
+    const env = { ...process.env, npm_config_verify_deps_before_run: "false" };
+    if (rawSpawnSync("pnpm", ["--version"], { cwd: fixture.dir, env }).status !== 0) {
+      t.skip("pnpm is missing, so the case through `pnpm run` cannot run");
+      return;
+    }
+    await assertCleanupFinishes(fixture, "pnpm run clean; echo later > later", env);
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { file, read, pidOf, node } = fixture;
+    // Needs 2 seconds of cleanup after INT, and logs every signal it gets meanwhile.
+    writeFileSync(
+      file("worker.cjs"),
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      const file = (name) => path.join(__dirname, name);
+      let cleaning = false;
+      process.on("SIGTERM", () => fs.appendFileSync(file("signals"), "SIGTERM\\n"));
+      process.on("SIGINT", () => {
+        fs.appendFileSync(file("signals"), "SIGINT\\n");
+        if (cleaning) return;
+        cleaning = true;
+        setTimeout(() => {
+          fs.writeFileSync(file("finished"), "done");
+          process.exit(0);
+        }, 2000);
+      });
+      fs.writeFileSync(file("pid-worker"), String(process.pid));
+      setTimeout(() => process.exit(0), 25000);
+    `,
+    );
+    // Starts the worker in its own group, and exits 300 ms after its INT.
+    writeFileSync(
+      file("runner.cjs"),
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      const { spawn } = require("node:child_process");
+      process.on("SIGINT", () => setTimeout(() => process.exit(130), 300));
+      spawn(process.execPath, [path.join(__dirname, "worker.cjs")], { stdio: "inherit" });
+      fs.writeFileSync(path.join(__dirname, "pid-runner"), String(process.pid));
+      setTimeout(() => process.exit(0), 60000);
+    `,
+    );
+    fixture.start(`${node("runner.cjs")}; echo later > ${quote(file("later"))}`);
+    await until(() => pidOf("runner") > 0 && pidOf("worker") > 0, "the runner and its worker");
+    const workerPid = pidOf("worker");
+    // Time for the wrapper to record the worker while its parent is still there.
+    await delay(1500);
+
+    fixture.press();
+    const code = await fixture.exit(6000);
+
+    assert.equal(code, 130, fixture.output());
+    assert.equal(read("finished"), "done", "the cleanup finishes before the exit");
+    assert.equal(read("signals"), "SIGINT\n", "one INT and no TERM during the cleanup");
+    assert.equal(existsSync(file("later")), false);
+    await until(() => !isRunning(workerPid), "worker exit");
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    // The job's parent becomes `sleep 60`, which `exec` puts in the script's place.
+    writeFileSync(
+      fixture.file("nested.sh"),
+      "sleep 25 &\necho $! > pid-job\necho $$ > pid-fg\nexec sleep 60\n",
+    );
+    await assertLeftoverStopped(fixture, "sh nested.sh", assertLateExit);
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { file, node } = fixture;
+    writeFileSync(file("fg.cjs"), lingerScript("fg"));
+    writeFileSync(file("nested.sh"), `${node("clean.cjs")} &\n${node("fg.cjs")}\n`);
+    await assertCleanupFinishes(fixture, "sh nested.sh; echo later > later");
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal stops the background job of a dash -c or zsh -c chain",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    // Both may replace themselves with the last command of `-c`, depending on their version.
+    const shell = ["dash", "zsh"].find((name) => rawSpawnSync(name, ["-c", ":"]).status === 0);
+    if (!shell) {
+      t.skip("dash and zsh are both missing, so the case through `-c` cannot run");
+      return;
+    }
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    await assertLeftoverStopped(
+      fixture,
+      `${shell} -c 'sleep 25 & echo $! > pid-job; echo $$ > pid-fg; sleep 60'`,
+    );
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal still stops a background job when the wrapper is held up",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const direct = terminalFixture(t);
+    if (!direct) return;
+    const nested = terminalFixture(t);
+    const job = "sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'";
+    writeFileSync(nested.file("nested.sh"), `${job}\n`);
+    // Stopped before the Ctrl-C, the wrapper handles it only after the chain has closed.
+    const holdUp = async (fixture) => {
+      // The chain's parent is the wrapper.
+      const wrapperPid = fixture.pidOf("wrapper");
+      process.kill(wrapperPid, "SIGSTOP");
+      fixture.press();
+      await delay(300);
+      process.kill(wrapperPid, "SIGCONT");
+    };
+    await settleAll([
+      assertLeftoverStopped(direct, `echo $PPID > pid-wrapper; ${job}`, assertExit130, holdUp),
+      assertLeftoverStopped(
+        nested,
+        "echo $PPID > pid-wrapper; sh nested.sh",
+        assertExit130,
+        holdUp,
+      ),
+    ]);
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { file, read, pidOf, node } = fixture;
+    // Run as `program`, it starts itself once more as `child`, in the same group. Each does nothing
+    // on INT, logs each TERM and ends 300 ms after the first, so a second TERM would show.
+    writeFileSync(
+      file("background.cjs"),
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      const { spawn } = require("node:child_process");
+      const name = process.argv[2] || "program";
+      let ending = false;
+      process.on("SIGINT", () => {});
+      process.on("SIGTERM", () => {
+        fs.appendFileSync(path.join(__dirname, "signals-" + name), "SIGTERM\\n");
+        if (!ending) setTimeout(() => process.exit(0), 300);
+        ending = true;
+      });
+      if (name === "program") spawn(process.execPath, [__filename, "child"], { stdio: "inherit" });
+      fs.writeFileSync(path.join(__dirname, "pid-" + name), String(process.pid));
+      setTimeout(() => process.exit(0), 25000);
+    `,
+    );
+    writeFileSync(file("fg.cjs"), lingerScript("fg"));
+    fixture.start(
+      `${node("background.cjs")} & ${node("fg.cjs")}; echo later > ${quote(file("later"))}`,
+    );
+    await until(
+      () => ["program", "child", "fg"].every((name) => pidOf(name) > 0),
+      "the background program, its child and the command after it",
+    );
+    const pids = ["program", "child", "fg"].map(pidOf);
+    // Time for the wrapper to record the child while its parent is still there.
+    await delay(1500);
+
+    fixture.press();
+    await assertLateExit(fixture);
+
+    assert.equal(read("signals-program"), "SIGTERM\n", "one TERM for the background program");
+    assert.equal(read("signals-child"), "SIGTERM\n", "one TERM for its child");
+    assert.equal(existsSync(file("later")), false);
+    await until(() => pids.every((pid) => !isRunning(pid)), "no process left running");
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal sends a reused process number no signal",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
+      encoding: "utf8",
+    }).stdout.trim();
+    assert.ok(realPs, "the fixture needs a ps to stand behind");
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { file, read, pidOf, node } = fixture;
+    writeDetachedHelpers(fixture, ["kept", "reused"]);
+    writeFileSync(file("stayer.cjs"), lingerScript("stayer"));
+    // Only the wrapper gets this `ps`. Once `reused-pid` exists, it lists that number with another
+    // start time, as it would for a new process that was given the number of a recorded one.
+    const bin = file("bin");
+    mkdirSync(bin);
+    writeFileSync(
+      join(bin, "ps"),
+      [
+        "#!/bin/sh",
+        `flag=${quote(file("reused-pid"))}`,
+        `[ -e "$flag" ] || exec ${quote(realPs)} "$@"`,
+        `${quote(realPs)} "$@" | awk -v pid="$(cat "$flag")" '$1 == pid { $NF = "1999" } { print }'`,
+        "",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+    fixture.start(`${node("starter.cjs")}; ${node("stayer.cjs")}`, {
+      ...process.env,
+      PATH: `${bin}:${process.env.PATH}`,
+    });
+    await until(() => pidOf("kept") > 0 && pidOf("reused") > 0, "both detached helpers");
+    await until(() => pidOf("stayer") > 0, "the command after the helpers' starter");
+    const reusedPid = pidOf("reused");
+    writeFileSync(file("reused-pid"), String(reusedPid));
+
+    fixture.press();
+    const code = await fixture.exit(8000);
+
+    assert.equal(code, 130, fixture.output());
+    // The unchanged helper got a signal, so both were in the wrapper's record.
+    assert.match(read("signals-kept") ?? "", /^SIG(INT|TERM)\n$/);
+    await delay(300);
+    assert.equal(read("signals-reused"), null);
+    assert.equal(isRunning(reusedPid), true, "the reused number's process is left alone");
+  },
+);
+
 test("--hold-s and --grace-s need whole numbers", () => {
   for (const args of [
     ["--hold-s", "abc", "--", "true"],
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index ced671124..4d05560b2 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1047,3 +1047,4 @@
 {"schema":3,"ts":1798530205034,"firstTs":1798435452755,"updates":2,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1410-9e6566a5","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-close-workflow","subagent":"bkit-ship-deferred-sweep","modelSource":"unavailable"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines instead of failing closed","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:1410: `approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines instead of failing closed. Done when: `approvedPlanReviewSensitiveChanges` fails closed (returning `null`) whenever the `status.jsonl` beside the decision file contains any malformed line rather than dropping corrupt lines via `sanitizeStatusText`, so a truncated revocation or rejection row cannot leave a stale owner `Accept` authorizing sensitive-file edits. Closed as done: task 13 of `1155-ask-owner-change` made it return `null` on any malformed line, covered by the test `approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line`.","source":".bkit/core/engine/commands/workflow/open-decision.ts:1410","status":"CLOSED"}
 {"schema":3,"ts":1798532364990,"firstTs":1787725177641,"updates":4,"kind":"deferral","key":"conditional-lens-vocabulary-alignment-across-workflow-and-audit","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manual"},"references":["442","402","405","#817"],"type":"feature","category":"agentic","severity":"MEDIUM","reason":"needs-decision","summary":"One vocabulary for conditional-lens outcomes across workflows and audit","description":"The workflow side was to record skipped conditional lenses as step-skipped rows and the audit side its coverage in its own words, so the two sets needed one vocabulary. No engine code, workflow, prompt or bkit doc writes step-skipped rows, so only the audit words exist.","remediation":"Nothing to align. The owner closed issue #817 on 2026-12-29.","source":"plan review merge - tightness lens scope-expansion candidate","status":"CLOSED"}
 {"schema":3,"ts":1798533510242,"firstTs":1797301794011,"updates":4,"kind":"deferral","key":"1188-guardrails-hard-deny-owner-answer-in-managed-run","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#1188","#1153","#260",".bkit/core/hooks/guardrails-tiers.js","1143-decisions-apply-by-owner-hard-deny-only-in-managed-run","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope","docs/plans/202612/1153-may-answer-each-plan.md § Out of Scope","#1073 — `/bkit-manage` with PR landing","https://github.com/cbartens/bkit/issues/1073","1358-owner-answer-allow-prompt-removal-files-approved"],"type":"issue","category":"security","severity":"LOW","reason":"scope-declared","summary":"Hard-denying bkit status row --type=owner-answer --field=by=owner in managed-run guardrails hooks is out of #1153 zero-runtime-code policy scope and belongs in #260 WS-7.","description":"A managed run's guard refuses no recorded owner answer. bkit records the owner's answers from the manager chat with no prompt and no refusal, so a hard deny would undo that.","remediation":"Nothing to build. The owner closed this on 2026-12-29 (chat: \"approve both\", to \"5 yes\" on #1073).","status":"CLOSED"}
+{"schema":3,"ts":1798589814211,"firstTs":1798589814211,"updates":1,"kind":"deferral","key":"1399-cloud-code-push-hung-ps-holds-a-finished-shell-chain","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A ps that hangs after a --shell chain has ended holds bkit-test-awake for 1 s, or for as long as the ps script's child runs.","description":"readTable starts ps for the process record and keeps the event loop alive until ps closes. Measured on Linux: 1.04 s when ps is an exec'd sleep, 8.04 s when it is a shell script with a sleeping child. The exit code stays correct.","remediation":"Unref the record's ps and its stdout pipe once the chain has closed and no cancellation is running.","status":"OPEN"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index d10ba586c..69b917ce8 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -514,3 +514,10 @@
 {"schema":3,"ts":1798550906994,"firstTs":1798550906994,"updates":1,"kind":"failure","key":"ship-handover-posted-with-pending-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/workflows/bkit-ship.md"],"category":"agentic","severity":"LOW","status":"TRIAGED","summary":"Ship can post a failure handover that still holds PENDING placeholders","description":".bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it.","remediation":"Refuse a handover with PENDING text in bkit workflows fail."}
 {"schema":3,"ts":1798584004560,"firstTs":1798584004560,"updates":1,"kind":"failure","key":"script-tests-limits-and-gate-changed-run-by-no-full-check","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-worktree-setup"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399","scripts/ci/bkit-test-limits.test.mjs","scripts/gate/bkit-gate-changed.test.mjs","package.json"],"category":"testing","severity":"LOW","summary":"No full check runs bkit-test-limits.test.mjs or bkit-gate-changed.test.mjs","description":"The two node:test files scripts/ci/bkit-test-limits.test.mjs and scripts/gate/bkit-gate-changed.test.mjs match no Vitest include pattern, and no package.json script names them, so bkit:gate and bkit:gate:min pass without running them. Only a run that names the file, or a changed-files gate that selects it, runs them.","remediation":"Name both files in a package.json script that the full gate runs, as bkit:test:awake does for scripts/ci/bkit-test-awake.test.mjs.","status":"OPEN"}
 {"schema":3,"ts":1798585995550,"firstTs":1798585995550,"updates":1,"kind":"failure","key":"guardrails-test-name-filter-held-as-env-file-read","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/core/hooks/guardrails-tiers.js"],"category":"tooling","severity":"LOW","status":"OPEN","summary":"The guard holds a test run once as a secret-file read when its -t name filter contains .bkit/.env.","description":"pnpm bkit:test:file <file> -t \"… no .bkit/.env, BKIT_GH_TOKEN exported …\" is held once with 'this command reads … an env, secrets or private-key file'; the string is a test name, and the identical repeat runs.","remediation":"Do not read a test-runner name filter argument as a file path."}
+{"schema":3,"ts":1798589574574,"firstTs":1798589574574,"updates":1,"kind":"failure","key":"1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"category":"correctness","severity":"LOW","summary":"After a Ctrl-C at a terminal, bkit-test-awake waits for a background job that a nested script started with SIGINT ignored.","description":"Measured with --shell 'sh nested.sh', where nested.sh runs 'sleep 25 &' and then 'sleep 60': the wrapper exits 130 after 23.5 s, and kill -TERM exits after 0.1 s. The wrapper sends a TERM only to the shell's own & jobs.","rootCause":"A non-interactive sh starts an & job with SIGINT ignored, and ps gives no portable way to read which processes ignore it.","remediation":"Either read SigIgn from /proc/<pid>/status on Linux and TERM the recorded processes that ignore INT, or TERM the recorded processes left in the wrapper's group after a grace period.","status":"OPEN"}
+{"schema":3,"ts":1798591005612,"firstTs":1798589574574,"updates":2,"kind":"failure","key":"1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"category":"correctness","severity":"LOW","summary":"After a Ctrl-C at a terminal, bkit-test-awake waits for a background job that a nested script started with SIGINT ignored.","description":"Measured with --shell 'sh nested.sh', where nested.sh runs 'sleep 25 &' and then 'sleep 60': the wrapper exits 130 after 23.5 s, and kill -TERM exits after 0.1 s. The wrapper sends a TERM only to the shell's own & jobs.","rootCause":"A non-interactive sh starts an & job with SIGINT ignored, and ps gives no portable way to read which processes ignore it.","remediation":"Fixed in cancelShell: after a Ctrl-C at a terminal, each tracked process whose parent has ended gets one SIGTERM.","status":"CLOSED"}
+{"schema":3,"ts":1798595138515,"firstTs":1798589574574,"updates":3,"kind":"failure","key":"1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs","docs/testing.md"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"After a Ctrl-C at a terminal, bkit-test-awake waits for a background job that a nested script started with SIGINT ignored.","description":"Measured with --shell 'sh nested.sh', where nested.sh runs 'sleep 25 &' and then 'sleep 60': the wrapper exited 130 after 23.5 s, and kill -TERM exited after 0.1 s. One case still waits by design: a nested script that runs 'sleep 25 &' and then 'exec sleep 60' has become a program, so its job is waited for (measured 22.55 s).","rootCause":"A non-interactive sh starts an & job with SIGINT ignored, and ps gives no portable way to read which processes ignore it.","remediation":"Fixed in cancelShell: after a Ctrl-C at a terminal, each tracked process whose parent has ended gets one SIGTERM. Exception, where the wrapper only waits: the process is in the terminal's group, its parent was a program and not a shell, and the wrapper had not sent that parent a SIGTERM."}
+{"schema":3,"ts":1798595857599,"firstTs":1798595857599,"updates":1,"kind":"failure","key":"1399-cloud-code-push-terminal-test-own-background-job-left-running-once","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-awake.test.mjs",".bkit/core/engine/audits/repo/test-file-script.integration.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The terminal test of the chain's own background job timed out once waiting for no process to be left running.","description":"On Linux as root, 'a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running' failed once with 'timed out waiting for no process left running' (4.7 s), inside the node case of test-file-script.integration.test.ts during a changed-files gate. The same gate passed on a rerun with no code change. The cause is not known."}
+{"schema":3,"ts":1798595968325,"firstTs":1798595857599,"updates":2,"kind":"failure","key":"1399-cloud-code-push-terminal-test-own-background-job-left-running-once","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-awake.test.mjs",".bkit/core/engine/audits/repo/test-file-script.integration.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The terminal test of the chain's own background job timed out once waiting for no process to be left running.","description":"On Linux as root, 'a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running' failed once with 'timed out waiting for no process left running' (4.7 s), inside the node case of test-file-script.integration.test.ts during a changed-files gate. The same gate passed on a rerun with no code change. The cause is not known. Not reproduced in 48 further runs of the test, 36 of them on a machine with 16 to 40 busy processes.","rootCause":"Likely, not proven: when the wrapper's first ps at the Ctrl-C fails or passes its 1 s limit and the shell ends within 50 ms, cancelShell returns and signals nothing. A stand-in ps that fails at that moment leaves the job running every time, with the wrapper of 723f2aa7f as well.","remediation":"When the first process list fails but the record holds processes, keep asking ps instead of returning once the shell has ended."}
+{"schema":3,"ts":1798600559508,"firstTs":1798589574574,"updates":4,"kind":"failure","key":"1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs","docs/testing.md"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"After a Ctrl-C at a terminal, bkit-test-awake waits for a background job that a nested script started with SIGINT ignored.","description":"With --shell 'sh nested.sh', where nested.sh runs 'sleep 25 &' and then 'sleep 60' or 'exec sleep 60', the wrapper stops the job with one SIGTERM 5 seconds after the Ctrl-C and exits 130. A leftover process has those 5 seconds to end by itself; a process that ignores SIGTERM is still waited for.","rootCause":"A non-interactive sh starts an & job with SIGINT ignored, and ps gives no portable way to read which processes ignore it.","remediation":"Fixed in cancelShell: after a Ctrl-C at a terminal, each tracked process whose parent has ended, never the chain's own shell, gets one SIGTERM once 5 seconds have passed."}
+{"schema":3,"ts":1798600559511,"firstTs":1798595857599,"updates":3,"kind":"failure","key":"1399-cloud-code-push-terminal-test-own-background-job-left-running-once","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-awake.test.mjs",".bkit/templates/scripts/ci/bkit-test-awake.mjs",".bkit/core/engine/audits/repo/test-file-script.integration.test.ts"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"The terminal test of the chain's own background job timed out once waiting for no process to be left running.","description":"On Linux as root, 'a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running' failed once with 'timed out waiting for no process left running'. The manager's review found the cause, and it was reproduced on this machine.","rootCause":"The chain can close before the wrapper has handled its own SIGINT, so no cancel starts and the background job stays.","remediation":"Fixed in runAwake: when a --shell chain closes with exit code 130 or by SIGINT, the wrapper waits 50 ms before it awaits the cancel, so that its own SIGINT is handled first."}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 8d4d1908e..db02af356 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -186,3 +186,5 @@
 {"schema":3,"ts":1798585995217,"firstTs":1798585995217,"updates":1,"kind":"knowledge","key":"third-copy-fixture-of-a-shipped-script-trips-duplicate-signature-slop","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push","slop-scan.config.json","tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs"],"summary":"A byte-copy fixture of a shipped script is a third copy of its functions, which fails the slop delta on the script, its installed copy and the fixture.","rootCause":"structure.duplicate-function-signatures reports signatures that three files share; the template and the installed copy are two, and the fixture is the third.","remediation":"Plan the slop-scan.config.json ignores entry for the fixture as an approved sensitive-file change together with the fixture; a rule override on the fixture alone leaves the other two copies reported.","status":"ACTIVE"}
 {"schema":3,"ts":1798585995219,"firstTs":1798585995219,"updates":1,"kind":"knowledge","key":"ctrl-c-process-record-needs-own-group-and-tolerates-exited-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"summary":"A process-tree record taken around a Ctrl-C must run ps in its own process group and must keep a root that exited after ps listed it.","rootCause":"A terminal Ctrl-C signals the whole foreground group, which includes a ps in flight, and a slow ps result can arrive after the recorded command has exited.","remediation":"Spawn the record's ps detached, and add the root from the listing without requiring the command to still run when the result is applied.","status":"ACTIVE"}
 {"schema":3,"ts":1798585995220,"firstTs":1798585995220,"updates":1,"kind":"knowledge","key":"one-folder-of-path-links-breaks-the-claude-web-rm-stand-in","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts"],"summary":"A test that rebuilds PATH as one folder of links fails on Claude on the web, where a stand-in rm comes first on PATH.","rootCause":"The stand-in runs the next rm on PATH, which a single folder holding only the first rm does not have.","remediation":"Keep each PATH folder in its place and replace only the folder that holds the tool being hidden.","status":"ACTIVE"}
+{"schema":3,"ts":1798589574854,"firstTs":1798589574854,"updates":1,"kind":"knowledge","key":"node-spawn-of-a-bare-name-stops-at-a-looping-path-folder","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-powers.mjs"],"summary":"Node's spawn of a bare command name fails with ELOOP when a PATH folder earlier than the command is a link to itself.","remediation":"Resolve the path with existsSync over PATH and spawn that path.","status":"ACTIVE"}
+{"schema":3,"ts":1798589574856,"firstTs":1798589574856,"updates":1,"kind":"knowledge","key":"pty-session-leader-exit-hangs-up-and-hides-leftover-processes","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push"],"summary":"When the command under test is the pseudo-terminal's session leader, its exit sends SIGHUP to the group, so a process it left running looks stopped.","remediation":"Run the command under a parent that stays alive and handles SIGINT, then look for leftover processes.","status":"ACTIVE"}
diff --git a/docs/testing.md b/docs/testing.md
index 21c10d558..d3e91b73f 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -690,7 +690,12 @@ Direct test commands and package scripts use `scripts/ci/bkit-test-awake.mjs` as
 
 As `root` on Linux, bkit's own test commands start without the `dac_override` and `dac_read_search` file-permission powers, through `scripts/ci/bkit-test-powers.mjs`, so tests that expect a permission refusal get one. Start Vitest through that script in any new command that runs it.
 
-The wrapper records a `--shell` chain's process tree from the start of the command, often in the first second and then about once a second, so a cancellation also stops and waits for a process whose parent has exited. That includes a process that the chain left in the background on purpose.
+The wrapper records a `--shell` chain's process tree from the start of the command, often in the first second and then about once a second, so a cancellation also waits for a process whose parent has exited. That includes a process that the chain left in the background on purpose.
+
+A cancellation reaches the chain in one of two ways:
+
+- **A signal sent to the wrapper** (such as `kill -TERM`): the wrapper passes it to the shell, to the shell's children and to each recorded process whose parent has exited.
+- **A Ctrl-C at a terminal:** the terminal has already sent `SIGINT` to the wrapper's process group, so the wrapper sends it only to the shell's children outside that group. A leftover process, which is a recorded process whose parent has exited, has 5 seconds to end by itself, for instance to finish its cleanup. Then it gets one `SIGTERM`, not `SIGINT`, because a shell starts a background (`&`) job with `SIGINT` ignored, and what the job starts inherits that. A process that ignores `SIGTERM` is still waited for.
 
 When a shell cancellation's initial process lookup is unavailable, the wrapper retries once after 50 ms if its own shell remains live. Persistent lookup failure retains the shell-only fallback and reports bounded lookup status, signal, error code and stderr details. The cancellation fixture keeps the last 4096 characters of wrapper stderr and reports the wrapper's exit state and worker markers in failed wait assertions and failed cleanup diagnostics, so JUnit failure records retain the evidence.
 
diff --git a/scripts/ci/bkit-test-awake.mjs b/scripts/ci/bkit-test-awake.mjs
index 5ee510e76..c8fd2d707 100644
--- a/scripts/ci/bkit-test-awake.mjs
+++ b/scripts/ci/bkit-test-awake.mjs
@@ -16,21 +16,27 @@ import { pathToFileURL } from "node:url";
 function psBinary() {
   for (const dir of (process.env.PATH ?? "").split(":")) {
     const candidate = join(dir || ".", "ps");
+    // `existsSync` is false for a folder that refuses the lookup, where `statSync` throws.
+    if (!existsSync(candidate)) continue;
     const stat = statSync(candidate, { throwIfNoEntry: false });
     if (stat?.isFile() && (stat.mode & 0o111) !== 0) return candidate;
   }
   return "/bin/ps";
 }
 
-const TABLE_ARGS = ["-A", "-o", "pid=", "-o", "ppid=", "-o", "stat=", "-o", "lstart="];
+/** How long a leftover process has to end by itself after a Ctrl-C at a terminal. */
+const LEFTOVER_MS = 5000;
 
-/** The running processes in `ps` output, by pid, each with its parent and start time. */
+const TABLE_ARGS = "-A -o pid= -o ppid= -o pgid= -o stat= -o lstart=".split(" ");
+
+/** The running processes in `ps` output, by pid, each with its parent, group and start time. */
 function parseTable(stdout) {
   const processes = new Map();
   for (const row of stdout.split("\n")) {
-    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
-    if (!match || match[3].startsWith("Z")) continue;
-    processes.set(Number(match[1]), { parent: Number(match[2]), started: match[4] });
+    const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
+    if (!match || match[4].startsWith("Z")) continue;
+    const [, pid, parent, group, , started] = match;
+    processes.set(Number(pid), { parent: Number(parent), group: Number(group), started });
   }
   return processes;
 }
@@ -54,8 +60,8 @@ function processTable(onFailure = () => {}) {
 }
 
 /**
- * `processTable` without blocking the event loop; resolves null when `ps` fails. The `ps` runs in
- * its own process group, so a Ctrl-C at the terminal does not end it.
+ * `processTable` without blocking the event loop; resolves null on any error. The `ps` runs in its
+ * own process group, so a Ctrl-C at the terminal does not end it.
  */
 function readTable() {
   return new Promise((resolve) => {
@@ -70,7 +76,7 @@ function readTable() {
     ps.stdout?.on("data", (chunk) => (stdout += chunk));
     ps.on("error", () => resolve(null));
     ps.on("close", (code) => resolve(code === 0 ? parseTable(stdout) : null));
-  });
+  }).catch(() => null);
 }
 
 function collectDescendants(processes, tracked) {
@@ -99,7 +105,7 @@ function updateTree(processes, tracked) {
 
 /**
  * Record `child`'s process tree while it runs, so a process whose parent exits stays known: often
- * in the first second, then once a second. Resolves to the tree once a record in flight is in it.
+ * in the first second, then once a second. Resolves, once a record in flight is in it, to the tree.
  */
 function recordTree(child) {
   const tree = new Map();
@@ -160,11 +166,17 @@ function inTerminalForeground() {
 }
 
 /**
- * Send `signal` through a shell chain and wait for its descendants, those `recorded` holds too; a
- * null signal only waits. A process that the chain left in the background counts as well, even after
- * its parent has exited: a cancel stops it and waits for it.
+ * Cancel a shell chain and wait for its descendants, those `recorded` holds too. `signal` goes to
+ * the shell, to its children and to each process whose parent has exited; a command that still runs
+ * answers for its own descendants. A process that the chain left in the background counts as well,
+ * even after its parent has exited.
+ *
+ * With `atTerminal`, a Ctrl-C has already reached the wrapper's process group, so `signal` is not
+ * sent there. A process whose parent has exited, other than the shell itself, is a leftover
+ * process: it has 5 seconds to end by itself, then gets one TERM. A process that ignores TERM is
+ * still waited for.
  */
-async function cancelShell(child, signal, recorded) {
+async function cancelShell(child, signal, recorded, atTerminal) {
   const failures = [];
   const recordFailure = (detail) => failures.push(detail);
   let processes = processTable(recordFailure);
@@ -189,20 +201,23 @@ async function cancelShell(child, signal, recorded) {
       console.error(
         `bkit-test-awake: could not inspect shell commands; waiting for completion (${failures.join("; ")})`,
       );
-    if (signal) child.kill(signal);
+    if (!atTerminal) child.kill(signal);
     return;
   }
+  const reached = atTerminal ? processes?.get(process.pid)?.group : undefined;
   const signalled = new Set();
-  const signalProcess = (pid, entry) => {
-    const identity = `${pid}:${entry.started}`;
-    if (signalled.has(identity)) return;
-    signalled.add(identity);
-    if (signal) signalPid(pid, signal);
+  const signalProcess = (pid, entry, sent = signal) => {
+    // The start time tells a process apart from a later one with the same pid.
+    const key = `${pid}:${entry.started}:${sent}`;
+    if (signalled.has(key)) return;
+    signalled.add(key);
+    if (sent !== signal || entry.group !== reached) signalPid(pid, sent);
   };
   // Live command owners retain responsibility for their descendants and locks.
   for (const [pid, entry] of tracked) {
     if (pid === child.pid || entry.parent === child.pid) signalProcess(pid, entry);
   }
+  const termAt = Date.now() + LEFTOVER_MS;
   let inspectionReported = false;
   while (tracked.size > 0) {
     await delay(50);
@@ -216,9 +231,14 @@ async function cancelShell(child, signal, recorded) {
       continue;
     }
     updateTree(processes, tracked);
-    // An exited intermediary can leave a worker behind; cancel that orphan root.
+    // An exited intermediary can leave a worker behind; cancel that orphan root. After a Ctrl-C
+    // at a terminal it gets a TERM in place of the INT, which a shell's `&` job ignores, and
+    // that setting is inherited by what the job starts.
     for (const [pid, entry] of tracked) {
-      if (entry.parent === child.pid || !tracked.has(entry.parent)) signalProcess(pid, entry);
+      const orphan = !tracked.has(entry.parent);
+      if (atTerminal && orphan && pid !== child.pid) {
+        if (Date.now() >= termAt) signalProcess(pid, entry, "SIGTERM");
+      } else if (orphan || entry.parent === child.pid) signalProcess(pid, entry);
     }
   }
 }
@@ -340,13 +360,13 @@ export async function runAwake(
     const forward = (signal) => {
       if (!child?.pid || state.stopping) return;
       // A Ctrl-C at the terminal already reached the command, so it is not sent again; a shell
-      // chain is still waited for.
-      const resend = !(signal === "SIGINT" && platform !== "win32" && foreground());
+      // chain is still waited for, and `cancelShell` picks which of its processes get a signal.
+      const atTerminal = signal === "SIGINT" && platform !== "win32" && foreground();
       if (shell) {
-        cleanup ??= cancelShell(child, resend ? signal : null, recorded);
+        cleanup ??= cancelShell(child, signal, recorded, atTerminal);
         return;
       }
-      if (!resend) return;
+      if (atTerminal) return;
       try {
         child.kill(signal);
       } catch (error) {
@@ -369,6 +389,9 @@ export async function runAwake(
         ? holdLimit(child, new Promise((resolve) => child.on("close", resolve)), hold, state)
         : Promise.resolve(false);
     const [code, signal] = await once(child, "close");
+    // An interrupted chain can close before this process has handled its own SIGINT, which is
+    // what starts the cancel.
+    if (shell && (code === 130 || signal === "SIGINT")) await delay(50);
     await cleanup;
     if (await held) return 124;
     return code ?? 128 + (constants.signals[signal] ?? 1);
diff --git a/scripts/ci/bkit-test-awake.test.mjs b/scripts/ci/bkit-test-awake.test.mjs
index 5af5691f5..38ce5d26f 100644
--- a/scripts/ci/bkit-test-awake.test.mjs
+++ b/scripts/ci/bkit-test-awake.test.mjs
@@ -4,12 +4,14 @@ import { AsyncLocalStorage } from "node:async_hooks";
 import { spawn, spawnSync as rawSpawnSync } from "node:child_process";
 import { once } from "node:events";
 import {
+  chmodSync,
   existsSync,
   mkdirSync,
   mkdtempSync as rawMkdtempSync,
   readdirSync,
   readFileSync,
   rmSync,
+  symlinkSync,
   writeFileSync,
 } from "node:fs";
 import { basename, join, resolve } from "node:path";
@@ -24,6 +26,7 @@ const NESTED_TEST_TIMEOUT_MS = 9500;
 const TEST_CONCURRENCY = 3;
 const WORKER_POOL_SIZE = 2;
 const FIXTURE_CONCURRENCY = 1;
+const TERMINAL_CONCURRENCY = 4;
 const rawProcessKill = process.kill.bind(process);
 
 function createScopeStore() {
@@ -791,6 +794,7 @@ function test(name, options, fn) {
     suiteScheduled = true;
     queueMicrotask(() => {
       const liveProcessTests = [];
+      const terminalTests = [];
       const workerPoolTests = [];
       const directTests = [];
       for (const entry of queuedTests) {
@@ -802,11 +806,14 @@ function test(name, options, fn) {
         const usesLiveProcesses =
           !blocksEventLoop &&
           (usesInProcessAwake ||
-            /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|spawn)\b/.test(
+            /\b(?:cancellationFixture|failingLookupFixture|assertLookupRetry|terminalFixture|spawn)\b/.test(
               source,
             ));
         if (blocksEventLoop) {
           workerPoolTests.push(entry);
+        } else if (/\bterminalFixture\b/.test(source)) {
+          // Each has its own terminal and folder, and spends its time waiting.
+          terminalTests.push(entry);
         } else if (usesLiveProcesses) {
           liveProcessTests.push([entry, usesInProcessAwake]);
         } else {
@@ -846,6 +853,13 @@ function test(name, options, fn) {
             }
           });
         }
+        if (terminalTests.length > 0) {
+          describe("terminal", { concurrency: TERMINAL_CONCURRENCY }, () => {
+            for (const [entryName, entryOptions, entryFn] of terminalTests) {
+              rawTest(entryName, entryOptions, (t, ...rest) => runScopedTest(t, entryFn, rest));
+            }
+          });
+        }
         for (const [entryName, entryOptions, entryFn] of directTests) {
           rawTest(entryName, entryOptions, (t, ...rest) => runScopedTest(t, entryFn, rest));
         }
@@ -2321,6 +2335,756 @@ test(
   },
 );
 
+test(
+  "a PATH folder that may not be entered changes nothing about a --shell run",
+  { skip: process.platform === "win32", timeout: 12000 },
+  () => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-path-"));
+    // Looking into `locked` throws for any user but `root`; a link to itself throws for `root` too.
+    const locked = join(dir, "locked");
+    const loop = join(dir, "loop");
+    mkdirSync(locked);
+    chmodSync(locked, 0o000);
+    symlinkSync(loop, loop);
+    try {
+      const result = spawnSync(
+        process.execPath,
+        [script, "--shell", "echo start; sleep 1; echo end"],
+        {
+          encoding: "utf8",
+          timeout: FIXTURE_DEADLINE_MS,
+          env: { ...process.env, PATH: `${locked}:${loop}:${process.env.PATH}` },
+        },
+      );
+      assert.equal(result.status, 0, result.stderr);
+      assert.equal(result.stdout, "start\nend\n");
+    } finally {
+      chmodSync(locked, 0o700);
+      rmSync(dir, { recursive: true, force: true });
+    }
+  },
+);
+
+/**
+ * A folder and environment for a `--shell` chain that starts a background job, which logs every
+ * signal it gets, and runs `ending` only once the wrapper has that job in its record.
+ */
+function recordedJobFixture(t, ending = "") {
+  const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
+    encoding: "utf8",
+  }).stdout.trim();
+  assert.ok(realPs, "the fixture needs a ps to stand behind");
+  const base = resolve("tmp");
+  mkdirSync(base, { recursive: true });
+  const dir = mkdtempSync(join(base, "awake-left-"));
+  const file = (name) => join(dir, name);
+  t.after(() => {
+    const pid = existsSync(file("pid-job")) ? Number(readFileSync(file("pid-job"), "utf8")) : 0;
+    if (pid && isRunning(pid)) process.kill(pid, "SIGKILL");
+    rmSync(dir, { recursive: true, force: true });
+  });
+  writeFileSync(
+    file("job.cjs"),
+    `
+    const fs = require("node:fs");
+    const path = require("node:path");
+    for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"])
+      process.on(signal, () => fs.appendFileSync(path.join(__dirname, "signals"), signal + "\\n"));
+    fs.writeFileSync(path.join(__dirname, "pid-job"), String(process.pid));
+    setTimeout(() => process.exit(0), 25000);
+  `,
+  );
+  // Only the wrapper gets this `ps`. The wrapper lists the processes again only once it has
+  // recorded the list before, so a list that follows one with the job in it shows the record.
+  const bin = file("bin");
+  mkdirSync(bin);
+  writeFileSync(
+    join(bin, "ps"),
+    [
+      "#!/bin/sh",
+      // Only the list of all processes asks for start times.
+      `case "$*" in *lstart=*) ;; *) exec ${quote(realPs)} "$@" ;; esac`,
+      `cd ${quote(dir)} || exit`,
+      "[ -e listed ] && : > recorded",
+      `table=$(${quote(realPs)} "$@") || exit`,
+      `printf '%s\\n' "$table"`,
+      `[ -e pid-job ] && printf '%s\\n' "$table" | grep -q "^ *$(cat pid-job) " && : > listed`,
+      "exit 0",
+      "",
+    ].join("\n"),
+    { mode: 0o755 },
+  );
+  const chain = [
+    `${quote(process.execPath)} job.cjs >/dev/null 2>&1 &`,
+    "until [ -e recorded ]; do sleep 0.05; done",
+    ending,
+  ].join("\n");
+  const env = { ...process.env, PATH: `${bin}:${process.env.PATH}` };
+  return { dir, file, chain, env };
+}
+
+// The background job of a `recordedJobFixture` got no signal and runs on.
+async function assertJobLeftAlone({ file }) {
+  const jobPid = Number(readFileSync(file("pid-job"), "utf8"));
+  // Time for a signal sent as the wrapper ended to reach the job's log.
+  await delay(300);
+
+  assert.equal(existsSync(file("signals")), false, "the job gets no signal");
+  assert.equal(isRunning(jobPid), true, "the job runs on");
+}
+
+test(
+  "a normal end of a --shell chain sends a recorded background process no signal",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = recordedJobFixture(t);
+    const result = spawnSync(process.execPath, [script, "--shell", fixture.chain], {
+      cwd: fixture.dir,
+      encoding: "utf8",
+      timeout: FIXTURE_DEADLINE_MS,
+      env: fixture.env,
+    });
+    assert.equal(result.status, 0, result.stderr);
+    await assertJobLeftAlone(fixture);
+  },
+);
+
+test(
+  "a --shell chain that exits 130 by itself leaves its background process running",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = recordedJobFixture(t, "exit 130");
+    const result = spawnSync(process.execPath, [script, "--shell", fixture.chain], {
+      cwd: fixture.dir,
+      encoding: "utf8",
+      timeout: FIXTURE_DEADLINE_MS,
+      env: fixture.env,
+    });
+    assert.equal(result.status, 130, result.stderr);
+    await assertJobLeftAlone(fixture);
+  },
+);
+
+/**
+ * A folder for a run of the wrapper on a new terminal, or null after skipping `t` where none can
+ * be had. A process that writes its number to `pid-{name}` there is checked and cleaned up by name.
+ * The terminal's session leader ignores INT and outlives the wrapper, so the wrapper's exit does
+ * not hang up the terminal and hide a process that it left running.
+ */
+function terminalFixture(t) {
+  // `python3` gives a real terminal on Linux and macOS alike; `script` differs between the two.
+  const probe = rawSpawnSync("python3", ["-c", "import os, pty; os.waitstatus_to_exitcode"]);
+  if (probe.status !== 0) {
+    t.skip(`no pseudo-terminal: python3 3.9 or later with pty is missing on ${process.platform}`);
+    return null;
+  }
+  const base = resolve("tmp");
+  mkdirSync(base, { recursive: true });
+  const dir = mkdtempSync(join(base, "awake-tty-"));
+  const file = (name) => join(dir, name);
+  // Types Ctrl-C at the terminal once a byte arrives on stdin.
+  writeFileSync(
+    file("terminal.py"),
+    [
+      "import os, pty, select, signal, subprocess, sys, time",
+      "def receipt(name, value):",
+      "    target = os.path.join(os.path.dirname(os.path.abspath(__file__)), name)",
+      "    with open(target + '.tmp', 'w') as out:",
+      "        out.write(str(value))",
+      "    os.rename(target + '.tmp', target)",
+      "pid, terminal = pty.fork()",
+      "if pid == 0:",
+      "    signal.signal(signal.SIGINT, signal.SIG_IGN)",
+      "    default = lambda: signal.signal(signal.SIGINT, signal.SIG_DFL)",
+      "    code = subprocess.Popen(sys.argv[1:], preexec_fn=default).wait()",
+      "    receipt('status', code if code >= 0 else 128 - code)",
+      "    time.sleep(30)",
+      "    os._exit(0)",
+      "receipt('leader', pid)",
+      "watched = [0, terminal]",
+      "while True:",
+      "    ready = select.select(watched, [], [], 0.02)[0]",
+      "    if 0 in ready:",
+      "        if os.read(0, 1):",
+      "            os.write(terminal, bytes([3]))",
+      "        else:",
+      "            watched.remove(0)",
+      "    if terminal in ready:",
+      "        try:",
+      "            output = os.read(terminal, 4096)",
+      "        except OSError:",
+      "            output = b''",
+      "        if output:",
+      "            os.write(1, output)",
+      "        else:",
+      "            watched.remove(terminal)",
+      "    if os.waitpid(pid, os.WNOHANG)[0]:",
+      "        sys.exit(0)",
+      "",
+    ].join("\n"),
+  );
+  const read = (name) => (existsSync(file(name)) ? readFileSync(file(name), "utf8") : null);
+  const pidOf = (name) => Number(read(`pid-${name}`) ?? 0);
+  let terminal;
+  let closed;
+  let output = "";
+  let pressed = 0;
+  t.after(async () => {
+    const targets = [-Number(read("leader") ?? 0)];
+    for (const entry of readdirSync(dir)) {
+      if (entry.startsWith("pid-")) targets.push(Number(read(entry)));
+    }
+    for (const target of targets) {
+      if (!target) continue;
+      try {
+        process.kill(target, "SIGKILL");
+      } catch (error) {
+        if (error.code !== "ESRCH") throw error;
+      }
+    }
+    if (terminal) {
+      terminal.kill("SIGKILL");
+      await closed;
+    }
+    rmSync(dir, { recursive: true, force: true });
+  });
+  return {
+    dir,
+    file,
+    read,
+    pidOf,
+    node: (name) => `${quote(process.execPath)} ${quote(file(name))}`,
+    output: () => output,
+    /** Run the wrapper with `--shell chain` in the folder, as the terminal's foreground job. */
+    start(chain, env = process.env) {
+      terminal = spawn(
+        "python3",
+        [file("terminal.py"), process.execPath, script, "--shell", chain],
+        { cwd: dir, env, stdio: ["pipe", "pipe", "pipe"] },
+      );
+      for (const stream of [terminal.stdout, terminal.stderr])
+        stream.on("data", (chunk) => (output = (output + chunk).slice(-4096)));
+      closed = once(terminal, "close");
+    },
+    press() {
+      pressed = Date.now();
+      terminal.stdin.write("c");
+    },
+    sincePress: () => Date.now() - pressed,
+    /** The wrapper's exit status, or a note that it still waits `ms` after the Ctrl-C. */
+    async exit(ms) {
+      while (read("status") === null) {
+        if (Date.now() >= pressed + ms) return `still waiting after ${ms} ms`;
+        await delay(20);
+      }
+      return Number(read("status"));
+    },
+  };
+}
+
+/** Wait for every one of `cases`, run side by side, and report all that failed. */
+async function settleAll(cases) {
+  const results = await Promise.allSettled(cases);
+  const failures = results.filter((result) => result.status === "rejected");
+  assert.equal(failures.length, 0, failures.map((result) => result.reason.message).join("\n"));
+}
+
+// Exit 130 after a Ctrl-C that left a process behind: the limit allows the 5 seconds that such a
+// process has to end by itself, and a margin.
+async function assertExit130(fixture, label = "") {
+  const code = await fixture.exit(8000);
+  assert.equal(code, 130, `${label}\n${fixture.output()}`);
+}
+
+// As `assertExit130`, where the process left behind must also have had its 5 seconds.
+async function assertLateExit(fixture, label) {
+  await assertExit130(fixture, label);
+  const waited = fixture.sincePress();
+  assert.ok(waited >= 4500, `the leftover process was stopped after only ${waited} ms`);
+}
+
+// Start `chain`, which writes `pid-job` and `pid-fg`, press Ctrl-C and see both processes end.
+async function assertLeftoverStopped(
+  fixture,
+  chain,
+  assertExit = assertExit130,
+  press = () => fixture.press(),
+) {
+  const { pidOf } = fixture;
+  fixture.start(chain);
+  await until(() => pidOf("job") > 0 && pidOf("fg") > 0, `both processes of ${chain}`);
+  const jobPid = pidOf("job");
+  const fgPid = pidOf("fg");
+  // Time for the wrapper to record the job while its parent is still there.
+  await delay(1500);
+
+  await press(fixture);
+  await assertExit(fixture, chain);
+
+  await until(() => !isRunning(jobPid) && !isRunning(fgPid), `nothing left running of ${chain}`);
+}
+
+// A command that records its number and then runs until a signal or its own end.
+const lingerScript = (name) => `
+  const fs = require("node:fs");
+  const path = require("node:path");
+  fs.writeFileSync(path.join(__dirname, "pid-${name}"), String(process.pid));
+  setTimeout(() => process.exit(0), 60000);
+`;
+
+// Detached helpers, each logging the signals it gets to `signals-{name}` and ending 300 ms after
+// the first, so a second signal would show. The starter stays long enough for the wrapper to
+// record them, then leaves them behind.
+function writeDetachedHelpers(fixture, names) {
+  writeFileSync(
+    fixture.file("helper.cjs"),
+    `
+    const fs = require("node:fs");
+    const path = require("node:path");
+    const name = process.argv[2];
+    let ending = false;
+    for (const signal of ["SIGINT", "SIGTERM"])
+      process.on(signal, () => {
+        fs.appendFileSync(path.join(__dirname, "signals-" + name), signal + "\\n");
+        if (!ending) setTimeout(() => process.exit(0), 300);
+        ending = true;
+      });
+    fs.writeFileSync(path.join(__dirname, "pid-" + name), String(process.pid));
+    setTimeout(() => process.exit(0), 25000);
+  `,
+  );
+  writeFileSync(
+    fixture.file("starter.cjs"),
+    `
+    const fs = require("node:fs");
+    const path = require("node:path");
+    const { spawn } = require("node:child_process");
+    const names = ${JSON.stringify(names)};
+    for (const name of names)
+      spawn(process.execPath, [path.join(__dirname, "helper.cjs"), name], {
+        detached: true,
+        stdio: "ignore",
+      }).unref();
+    const wait = setInterval(() => {
+      if (!names.every((name) => fs.existsSync(path.join(__dirname, "pid-" + name)))) return;
+      clearInterval(wait);
+      setTimeout(() => {}, 1500);
+    }, 20);
+  `,
+  );
+}
+
+test(
+  "a Ctrl-C at a terminal also stops a recorded process outside the terminal's group",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { file, read, pidOf, node } = fixture;
+    writeDetachedHelpers(fixture, ["helper"]);
+    // Stands for a long command in the wrapper's own group, and counts the INTs that reach it.
+    writeFileSync(
+      file("stayer.cjs"),
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      let interrupts = 0;
+      process.on("SIGINT", () => {
+        fs.writeFileSync(path.join(__dirname, "interrupts"), String(++interrupts));
+        setTimeout(() => process.exit(130), 300);
+      });
+      fs.writeFileSync(path.join(__dirname, "pid-stayer"), String(process.pid));
+      setTimeout(() => process.exit(0), 60000);
+    `,
+    );
+    fixture.start(
+      `${node("starter.cjs")}; ${node("stayer.cjs")}; echo later > ${quote(file("later"))}`,
+    );
+    await until(() => pidOf("helper") > 0, "the detached helper");
+    await until(() => pidOf("stayer") > 0, "the command after the helper's starter");
+    const helperPid = pidOf("helper");
+    const stayerPid = pidOf("stayer");
+
+    fixture.press();
+    await assertLateExit(fixture);
+
+    assert.equal(read("signals-helper"), "SIGTERM\n", "one TERM and no INT for the orphan");
+    assert.equal(read("interrupts"), "1", "INT reaches its own group once");
+    assert.equal(existsSync(file("later")), false);
+    await until(() => !isRunning(helperPid), "helper exit");
+    assert.equal(isRunning(stayerPid), false);
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { file, read, pidOf, node } = fixture;
+    // Ignores INT, counts each TERM and lives on for 300 ms after the first.
+    writeFileSync(
+      file("job.cjs"),
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      let terms = 0;
+      process.on("SIGINT", () => {});
+      process.on("SIGTERM", () => {
+        fs.writeFileSync(path.join(__dirname, "terms"), String(++terms));
+        if (terms === 1) setTimeout(() => process.exit(0), 300);
+      });
+      fs.writeFileSync(path.join(__dirname, "pid-job"), String(process.pid));
+      setTimeout(() => process.exit(0), 25000);
+    `,
+    );
+    writeFileSync(file("fg.cjs"), lingerScript("fg"));
+    writeFileSync(file("nested.sh"), `${node("job.cjs")} &\n${node("fg.cjs")}\n`);
+    fixture.start("sh nested.sh");
+    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "the job and the command after it");
+    const jobPid = pidOf("job");
+    const fgPid = pidOf("fg");
+    // Time for the wrapper to record the job while its parent is still there.
+    await delay(1500);
+
+    fixture.press();
+    await assertLateExit(fixture);
+
+    assert.equal(read("terms"), "1", "the job gets one TERM");
+    await until(() => !isRunning(jobPid) && !isRunning(fgPid), "no process left running");
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { pidOf } = fixture;
+    fixture.start("sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'");
+    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "both sleeps");
+    const jobPid = pidOf("job");
+    const fgPid = pidOf("fg");
+    await delay(1500);
+
+    fixture.press();
+    await assertLateExit(fixture);
+
+    await until(() => !isRunning(jobPid) && !isRunning(fgPid), "no process left running");
+  },
+);
+
+// A command that needs 2 seconds of cleanup after INT, and records any TERM it gets meanwhile.
+const cleanupScript = `
+  const fs = require("node:fs");
+  const path = require("node:path");
+  const file = (name) => path.join(__dirname, name);
+  let interrupted = false;
+  let terms = 0;
+  process.on("SIGTERM", () => fs.writeFileSync(file("terms"), String(++terms)));
+  process.on("SIGINT", () => {
+    if (interrupted) return;
+    interrupted = true;
+    setTimeout(() => {
+      fs.writeFileSync(file("finished"), "done");
+      process.exit(0);
+    }, 2000);
+  });
+  fs.writeFileSync(file("pid-clean"), String(process.pid));
+  setTimeout(() => process.exit(0), 25000);
+`;
+
+async function assertCleanupFinishes(fixture, chain, env) {
+  const { file, read, pidOf } = fixture;
+  writeFileSync(file("clean.cjs"), cleanupScript);
+  fixture.start(chain, env);
+  await until(() => pidOf("clean") > 0, `the command to clean up in ${chain}`);
+  const cleanPid = pidOf("clean");
+  await delay(1500);
+
+  fixture.press();
+  const code = await fixture.exit(6000);
+
+  assert.equal(code, 130, `${chain}\n${fixture.output()}`);
+  assert.equal(read("terms"), null, `no TERM during the cleanup in ${chain}`);
+  assert.equal(read("finished"), "done", `the cleanup finishes before the exit in ${chain}`);
+  assert.equal(existsSync(file("later")), false);
+  await until(() => !isRunning(cleanPid), "cleanup command exit");
+}
+
+test(
+  "a Ctrl-C at a terminal lets a foreground command finish its cleanup, with no TERM, in the chain and in a nested script",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const direct = terminalFixture(t);
+    if (!direct) return;
+    const nested = terminalFixture(t);
+    writeFileSync(nested.file("nested.sh"), `${nested.node("clean.cjs")}\necho after > after\n`);
+    await settleAll([
+      assertCleanupFinishes(direct, `${direct.node("clean.cjs")}; echo later > later`),
+      assertCleanupFinishes(nested, "sh nested.sh; echo later > later"),
+    ]);
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal lets a command under pnpm run finish its cleanup, with no TERM",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    writeFileSync(
+      fixture.file("package.json"),
+      JSON.stringify({ private: true, scripts: { clean: "node clean.cjs" } }),
+    );
+    const env = { ...process.env, npm_config_verify_deps_before_run: "false" };
+    if (rawSpawnSync("pnpm", ["--version"], { cwd: fixture.dir, env }).status !== 0) {
+      t.skip("pnpm is missing, so the case through `pnpm run` cannot run");
+      return;
+    }
+    await assertCleanupFinishes(fixture, "pnpm run clean; echo later > later", env);
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { file, read, pidOf, node } = fixture;
+    // Needs 2 seconds of cleanup after INT, and logs every signal it gets meanwhile.
+    writeFileSync(
+      file("worker.cjs"),
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      const file = (name) => path.join(__dirname, name);
+      let cleaning = false;
+      process.on("SIGTERM", () => fs.appendFileSync(file("signals"), "SIGTERM\\n"));
+      process.on("SIGINT", () => {
+        fs.appendFileSync(file("signals"), "SIGINT\\n");
+        if (cleaning) return;
+        cleaning = true;
+        setTimeout(() => {
+          fs.writeFileSync(file("finished"), "done");
+          process.exit(0);
+        }, 2000);
+      });
+      fs.writeFileSync(file("pid-worker"), String(process.pid));
+      setTimeout(() => process.exit(0), 25000);
+    `,
+    );
+    // Starts the worker in its own group, and exits 300 ms after its INT.
+    writeFileSync(
+      file("runner.cjs"),
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      const { spawn } = require("node:child_process");
+      process.on("SIGINT", () => setTimeout(() => process.exit(130), 300));
+      spawn(process.execPath, [path.join(__dirname, "worker.cjs")], { stdio: "inherit" });
+      fs.writeFileSync(path.join(__dirname, "pid-runner"), String(process.pid));
+      setTimeout(() => process.exit(0), 60000);
+    `,
+    );
+    fixture.start(`${node("runner.cjs")}; echo later > ${quote(file("later"))}`);
+    await until(() => pidOf("runner") > 0 && pidOf("worker") > 0, "the runner and its worker");
+    const workerPid = pidOf("worker");
+    // Time for the wrapper to record the worker while its parent is still there.
+    await delay(1500);
+
+    fixture.press();
+    const code = await fixture.exit(6000);
+
+    assert.equal(code, 130, fixture.output());
+    assert.equal(read("finished"), "done", "the cleanup finishes before the exit");
+    assert.equal(read("signals"), "SIGINT\n", "one INT and no TERM during the cleanup");
+    assert.equal(existsSync(file("later")), false);
+    await until(() => !isRunning(workerPid), "worker exit");
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    // The job's parent becomes `sleep 60`, which `exec` puts in the script's place.
+    writeFileSync(
+      fixture.file("nested.sh"),
+      "sleep 25 &\necho $! > pid-job\necho $$ > pid-fg\nexec sleep 60\n",
+    );
+    await assertLeftoverStopped(fixture, "sh nested.sh", assertLateExit);
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { file, node } = fixture;
+    writeFileSync(file("fg.cjs"), lingerScript("fg"));
+    writeFileSync(file("nested.sh"), `${node("clean.cjs")} &\n${node("fg.cjs")}\n`);
+    await assertCleanupFinishes(fixture, "sh nested.sh; echo later > later");
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal stops the background job of a dash -c or zsh -c chain",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    // Both may replace themselves with the last command of `-c`, depending on their version.
+    const shell = ["dash", "zsh"].find((name) => rawSpawnSync(name, ["-c", ":"]).status === 0);
+    if (!shell) {
+      t.skip("dash and zsh are both missing, so the case through `-c` cannot run");
+      return;
+    }
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    await assertLeftoverStopped(
+      fixture,
+      `${shell} -c 'sleep 25 & echo $! > pid-job; echo $$ > pid-fg; sleep 60'`,
+    );
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal still stops a background job when the wrapper is held up",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const direct = terminalFixture(t);
+    if (!direct) return;
+    const nested = terminalFixture(t);
+    const job = "sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'";
+    writeFileSync(nested.file("nested.sh"), `${job}\n`);
+    // Stopped before the Ctrl-C, the wrapper handles it only after the chain has closed.
+    const holdUp = async (fixture) => {
+      // The chain's parent is the wrapper.
+      const wrapperPid = fixture.pidOf("wrapper");
+      process.kill(wrapperPid, "SIGSTOP");
+      fixture.press();
+      await delay(300);
+      process.kill(wrapperPid, "SIGCONT");
+    };
+    await settleAll([
+      assertLeftoverStopped(direct, `echo $PPID > pid-wrapper; ${job}`, assertExit130, holdUp),
+      assertLeftoverStopped(
+        nested,
+        "echo $PPID > pid-wrapper; sh nested.sh",
+        assertExit130,
+        holdUp,
+      ),
+    ]);
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { file, read, pidOf, node } = fixture;
+    // Run as `program`, it starts itself once more as `child`, in the same group. Each does nothing
+    // on INT, logs each TERM and ends 300 ms after the first, so a second TERM would show.
+    writeFileSync(
+      file("background.cjs"),
+      `
+      const fs = require("node:fs");
+      const path = require("node:path");
+      const { spawn } = require("node:child_process");
+      const name = process.argv[2] || "program";
+      let ending = false;
+      process.on("SIGINT", () => {});
+      process.on("SIGTERM", () => {
+        fs.appendFileSync(path.join(__dirname, "signals-" + name), "SIGTERM\\n");
+        if (!ending) setTimeout(() => process.exit(0), 300);
+        ending = true;
+      });
+      if (name === "program") spawn(process.execPath, [__filename, "child"], { stdio: "inherit" });
+      fs.writeFileSync(path.join(__dirname, "pid-" + name), String(process.pid));
+      setTimeout(() => process.exit(0), 25000);
+    `,
+    );
+    writeFileSync(file("fg.cjs"), lingerScript("fg"));
+    fixture.start(
+      `${node("background.cjs")} & ${node("fg.cjs")}; echo later > ${quote(file("later"))}`,
+    );
+    await until(
+      () => ["program", "child", "fg"].every((name) => pidOf(name) > 0),
+      "the background program, its child and the command after it",
+    );
+    const pids = ["program", "child", "fg"].map(pidOf);
+    // Time for the wrapper to record the child while its parent is still there.
+    await delay(1500);
+
+    fixture.press();
+    await assertLateExit(fixture);
+
+    assert.equal(read("signals-program"), "SIGTERM\n", "one TERM for the background program");
+    assert.equal(read("signals-child"), "SIGTERM\n", "one TERM for its child");
+    assert.equal(existsSync(file("later")), false);
+    await until(() => pids.every((pid) => !isRunning(pid)), "no process left running");
+  },
+);
+
+test(
+  "a Ctrl-C at a terminal sends a reused process number no signal",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
+      encoding: "utf8",
+    }).stdout.trim();
+    assert.ok(realPs, "the fixture needs a ps to stand behind");
+    const fixture = terminalFixture(t);
+    if (!fixture) return;
+    const { file, read, pidOf, node } = fixture;
+    writeDetachedHelpers(fixture, ["kept", "reused"]);
+    writeFileSync(file("stayer.cjs"), lingerScript("stayer"));
+    // Only the wrapper gets this `ps`. Once `reused-pid` exists, it lists that number with another
+    // start time, as it would for a new process that was given the number of a recorded one.
+    const bin = file("bin");
+    mkdirSync(bin);
+    writeFileSync(
+      join(bin, "ps"),
+      [
+        "#!/bin/sh",
+        `flag=${quote(file("reused-pid"))}`,
+        `[ -e "$flag" ] || exec ${quote(realPs)} "$@"`,
+        `${quote(realPs)} "$@" | awk -v pid="$(cat "$flag")" '$1 == pid { $NF = "1999" } { print }'`,
+        "",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+    fixture.start(`${node("starter.cjs")}; ${node("stayer.cjs")}`, {
+      ...process.env,
+      PATH: `${bin}:${process.env.PATH}`,
+    });
+    await until(() => pidOf("kept") > 0 && pidOf("reused") > 0, "both detached helpers");
+    await until(() => pidOf("stayer") > 0, "the command after the helpers' starter");
+    const reusedPid = pidOf("reused");
+    writeFileSync(file("reused-pid"), String(reusedPid));
+
+    fixture.press();
+    const code = await fixture.exit(8000);
+
+    assert.equal(code, 130, fixture.output());
+    // The unchanged helper got a signal, so both were in the wrapper's record.
+    assert.match(read("signals-kept") ?? "", /^SIG(INT|TERM)\n$/);
+    await delay(300);
+    assert.equal(read("signals-reused"), null);
+    assert.equal(isRunning(reusedPid), true, "the reused number's process is left alone");
+  },
+);
+
 test("--hold-s and --grace-s need whole numbers", () => {
   for (const args of [
     ["--hold-s", "abc", "--", "true"],
diff --git a/scripts/ci/bkit-test-powers.mjs b/scripts/ci/bkit-test-powers.mjs
index d2c1fe22c..034dcf990 100644
--- a/scripts/ci/bkit-test-powers.mjs
+++ b/scripts/ci/bkit-test-powers.mjs
@@ -14,23 +14,34 @@ import { fileURLToPath } from "node:url";
 
 const DROPPED = "-dac_override,-dac_read_search";
 
+/** Whether `file` is an executable file. */
+function executable(file) {
+  // `existsSync` is false for a folder that refuses the lookup, where `statSync` throws.
+  if (!fs.existsSync(file)) return false;
+  const stat = fs.statSync(file, { throwIfNoEntry: false });
+  return Boolean(stat?.isFile() && stat.mode & 0o111);
+}
+
 const onPath = (name) =>
-  (process.env.PATH ?? "").split(path.delimiter).some((dir) => {
-    const stat = fs.statSync(path.join(dir || ".", name), { throwIfNoEntry: false });
-    return Boolean(stat?.isFile() && stat.mode & 0o111);
-  });
+  (process.env.PATH ?? "")
+    .split(path.delimiter)
+    .map((dir) => path.resolve(dir || ".", name))
+    .find(executable);
 
-const thisSystem = () => ({
-  platform: process.platform,
-  uid: process.getuid?.(),
-  hasSetpriv: onPath("setpriv"),
-});
+/** This process's system; `setpriv` is the path of the one on PATH, looked up only where used. */
+function thisSystem() {
+  const { platform } = process;
+  const uid = process.getuid?.();
+  const setpriv = platform === "linux" && uid === 0 ? onPath("setpriv") : undefined;
+  return { platform, uid, hasSetpriv: Boolean(setpriv), setpriv };
+}
 
 /** The `{ cmd, args }` that starts `cmd` with `args` on `system`. */
 export function startCommand(cmd, args, system = thisSystem()) {
   if (system.platform !== "linux" || system.uid !== 0 || !system.hasSetpriv) return { cmd, args };
   return {
-    cmd: "setpriv",
+    // Spawning a bare name stops at a PATH folder that loops, so a found path is used as it is.
+    cmd: system.setpriv ?? "setpriv",
     args: [`--inh-caps=${DROPPED}`, `--bounding-set=${DROPPED}`, cmd, ...args],
   };
 }
diff --git a/scripts/ci/bkit-test-powers.test.mjs b/scripts/ci/bkit-test-powers.test.mjs
index baace8ac7..2cace7e48 100644
--- a/scripts/ci/bkit-test-powers.test.mjs
+++ b/scripts/ci/bkit-test-powers.test.mjs
@@ -2,7 +2,12 @@
 // Each test imports the script itself, so a missing script fails the named test.
 
 import assert from "node:assert/strict";
+import { spawnSync } from "node:child_process";
+import { chmodSync, mkdirSync, mkdtempSync, rmSync, symlinkSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join } from "node:path";
 import { test } from "node:test";
+import { fileURLToPath } from "node:url";
 
 const args = ["run", "a file.test.ts"];
 
@@ -36,3 +41,31 @@ test("leaves the command unchanged for any other user or system", async () => {
     );
   }
 });
+
+test("starts the command when a PATH folder may not be entered", async () => {
+  await import("./bkit-test-powers.mjs");
+  const script = fileURLToPath(new URL("./bkit-test-powers.mjs", import.meta.url));
+  const dir = mkdtempSync(join(tmpdir(), "powers-path-"));
+  // Looking into `locked` throws for any user but `root`; a link to itself throws for `root` too.
+  const locked = join(dir, "locked");
+  const loop = join(dir, "loop");
+  mkdirSync(locked);
+  chmodSync(locked, 0o000);
+  symlinkSync(loop, loop);
+  try {
+    const result = spawnSync(
+      process.execPath,
+      [script, process.execPath, "-e", "process.stdout.write('started')"],
+      {
+        encoding: "utf8",
+        timeout: 8000,
+        env: { ...process.env, PATH: `${locked}:${loop}:${process.env.PATH}` },
+      },
+    );
+    assert.equal(result.status, 0, result.stderr);
+    assert.equal(result.stdout, "started");
+  } finally {
+    chmodSync(locked, 0o700);
+    rmSync(dir, { recursive: true, force: true });
+  }
+});
