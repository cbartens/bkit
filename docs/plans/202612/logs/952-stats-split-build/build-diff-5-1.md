diff --git a/.bkit/core/engine/commands/workflow/junit.test.ts b/.bkit/core/engine/commands/workflow/junit.test.ts
index bdc7649df..de129b3e6 100644
--- a/.bkit/core/engine/commands/workflow/junit.test.ts
+++ b/.bkit/core/engine/commands/workflow/junit.test.ts
@@ -265,6 +265,45 @@ describe("underTestsLock", () => {
     expect(typeof lockless.endedAt).toBe("string");
     expect(lockless.durationMs).toBeGreaterThanOrEqual(0);
   });
+
+  it("appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets", () => {
+    const root = fs.realpathSync(tmp());
+    const cwd = path.join(root, "repo");
+    const outside = path.join(root, "outside");
+    fs.mkdirSync(cwd, { recursive: true });
+    fs.mkdirSync(outside, { recursive: true });
+
+    const baseSpan = {
+      workflow: "build",
+      step: "tests-red",
+      startedAt: "2026-12-15T10:00:00.000Z",
+      endedAt: "2026-12-15T10:00:05.000Z",
+      testMs: 5000,
+      lockWaitMs: 0,
+      outcome: "passed",
+      slots: 1,
+    };
+
+    const outsideExisting = path.join(outside, "existing.jsonl");
+    fs.writeFileSync(outsideExisting, "sentinel\n");
+    fs.symlinkSync(outsideExisting, path.join(cwd, "existing-link.jsonl"));
+    expect(appendTestSpan(cwd, { ...baseSpan, file: "existing-link.jsonl" })).toBeNull();
+    expect(fs.readFileSync(outsideExisting, "utf-8")).toBe("sentinel\n");
+
+    const outsideMissing = path.join(outside, "dangling-target.jsonl");
+    fs.symlinkSync(outsideMissing, path.join(cwd, "dangling-link.jsonl"));
+    expect(appendTestSpan(cwd, { ...baseSpan, file: "dangling-link.jsonl" })).toBeNull();
+    expect(fs.existsSync(outsideMissing)).toBe(false);
+
+    const outsideNestedDir = path.join(outside, "nested");
+    expect(appendTestSpan(cwd, { ...baseSpan, file: "../outside/nested/escape.jsonl" })).toBeNull();
+    expect(fs.existsSync(outsideNestedDir)).toBe(false);
+
+    fs.symlinkSync(outside, path.join(cwd, "dir-link"));
+    const viaDirNested = path.join(outside, "via-dir");
+    expect(appendTestSpan(cwd, { ...baseSpan, file: "dir-link/via-dir/escape.jsonl" })).toBeNull();
+    expect(fs.existsSync(viaDirNested)).toBe(false);
+  });
 });
 
 describe("JUnit report symlink containment", () => {
diff --git a/.bkit/core/engine/commands/workflow/junit.ts b/.bkit/core/engine/commands/workflow/junit.ts
index 4cb8f203d..8fed67932 100644
--- a/.bkit/core/engine/commands/workflow/junit.ts
+++ b/.bkit/core/engine/commands/workflow/junit.ts
@@ -159,6 +159,8 @@ export function appendTestSpan(cwd: string, input: TestSpanInput): Record<string
     targetFile = active.file;
     targetWorkflow = active.workflow;
   }
+  if (publishTargetProblem(cwd, targetFile, "file") !== null) return null;
+  if (checkoutRelPath(cwd, targetFile) === null) return null;
   const row: { type: string } & Record<string, unknown> = {
     type: "test-span",
     workflow: targetWorkflow,
@@ -171,12 +173,29 @@ export function appendTestSpan(cwd: string, input: TestSpanInput): Record<string
     outcome: input.outcome,
     slots: input.slots,
   };
+  let fd: number | undefined;
   try {
     fs.mkdirSync(path.dirname(targetFile), { recursive: true });
-    fs.appendFileSync(targetFile, appendLine(row));
+    fd = fs.openSync(
+      targetFile,
+      fs.constants.O_WRONLY |
+        fs.constants.O_APPEND |
+        fs.constants.O_CREAT |
+        fs.constants.O_NOFOLLOW,
+      0o666,
+    );
+    fs.writeSync(fd, appendLine(row));
     return row;
   } catch {
     return null;
+  } finally {
+    if (fd !== undefined) {
+      try {
+        fs.closeSync(fd);
+      } catch {
+        // Best-effort close after write.
+      }
+    }
   }
 }
 
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index cd34f9eda..e944b6953 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -2895,4 +2895,45 @@ describe("five-way time split helpers in run-facts", () => {
     const tb = timeBlock(T0, T0 + 10 * MIN, { rows, chatTimestamps: null });
     expect(tb.split?.tests).toBeGreaterThanOrEqual(4);
   });
+
+  it("stepsBlock isolates Object.prototype from __proto__ and constructor step names", () => {
+    const rows = [
+      { type: "workflow-started", workflow: "build", at: isoAt(0) },
+      { type: "step-done", workflow: "build", step: "__proto__", at: isoAt(2) },
+      { type: "step-done", workflow: "build", step: "constructor", at: isoAt(5) },
+      { type: "step-done", workflow: "build", step: "toString", at: isoAt(7) },
+      { type: "step-done", workflow: "build", step: "build-normal", at: isoAt(10) },
+    ] as unknown as Row[];
+
+    try {
+      const steps = stepsBlock(rows, {
+        chatTimestamps: [0, 2, 5, 7, 10].map((m) => T0 + m * MIN),
+      });
+
+      for (const prop of ["n", "ms", "raw"] as const) {
+        expect(Object.hasOwn(Object.prototype, prop)).toBe(false);
+        expect(Object.hasOwn(Object, prop)).toBe(false);
+        expect(Object.hasOwn(Object.prototype.toString, prop)).toBe(false);
+      }
+
+      expect(steps.total.n).toBe(4);
+      expect(steps.total.totalMinutes).toBe(10);
+      expect(Object.hasOwn(steps.byStep, "__proto__")).toBe(true);
+      expect(Object.getOwnPropertyDescriptor(steps.byStep, "__proto__")?.value).toMatchObject({
+        n: 1,
+        totalMinutes: 2,
+      });
+      expect(Object.hasOwn(steps.byStep, "constructor")).toBe(true);
+      expect(steps.byStep["constructor"]).toMatchObject({ n: 1, totalMinutes: 3 });
+      expect(Object.hasOwn(steps.byStep, "toString")).toBe(true);
+      expect(steps.byStep["toString"]).toMatchObject({ n: 1, totalMinutes: 2 });
+      expect(steps.byStep["build-normal"]).toMatchObject({ n: 1, totalMinutes: 3 });
+    } finally {
+      for (const prop of ["n", "ms", "raw"]) {
+        Reflect.deleteProperty(Object.prototype, prop);
+        Reflect.deleteProperty(Object, prop);
+        Reflect.deleteProperty(Object.prototype.toString, prop);
+      }
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 44a6fd061..9efe93498 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -250,13 +250,17 @@ export function stepsBlock(
   const { testSpans, lockWaitSpans } = splitOpts
     ? testAndLockSpans(all)
     : { testSpans: [], lockWaitSpans: [] };
-  const ms: Record<string, { n: number; ms: number; raw?: RawSplitMs }> = {};
+  const ms = new Map<string, { n: number; ms: number; raw?: RawSplitMs }>();
   for (let i = 1; i < rows.length; i++) {
     const r = rows[i]!;
     if (r.type !== "step-done" || typeof r.step !== "string") continue;
     const fromMs = msOf(rows[i - 1]!.at);
     const toMs = msOf(r.at);
-    const s = (ms[r.step] ??= { n: 0, ms: 0 });
+    let s = ms.get(r.step);
+    if (s === undefined) {
+      s = { n: 0, ms: 0 };
+      ms.set(r.step, s);
+    }
     s.n++;
     s.ms += Math.max(0, toMs - fromMs);
     if (splitOpts) {
@@ -280,7 +284,7 @@ export function stepsBlock(
     }
   }
   const byStep: Record<string, StepTime> = Object.fromEntries(
-    Object.entries(ms).map(([k, v]) => {
+    Array.from(ms.entries(), ([k, v]) => {
       const totalMinutes = minutesOf(v.ms);
       return [
         k,
diff --git a/.bkit/core/engine/commands/workflow/time-split.test.ts b/.bkit/core/engine/commands/workflow/time-split.test.ts
index ecc0aaf2a..561ce7bbd 100644
--- a/.bkit/core/engine/commands/workflow/time-split.test.ts
+++ b/.bkit/core/engine/commands/workflow/time-split.test.ts
@@ -204,4 +204,62 @@ describe("time-split", () => {
     ).toEqual([[T0 + 1 * MIN, T0 + 8 * MIN]]);
     expect(overlapMs([[T0 + 2 * MIN, T0 + 7 * MIN]], T0 + 4 * MIN, T0 + 10 * MIN)).toBe(3 * MIN);
   });
+
+  it("keeps post-test bookend work out of idle when a step boundary falls between test end and the next chat event", () => {
+    const tests: Array<[number, number]> = [[T0 + 1 * MIN, T0 + 10 * MIN]];
+    const chatTimestamps = [0, 1, 12, 15].map((m) => T0 + m * MIN);
+
+    const fullRun = splitTimeWindow({
+      fromMs: T0,
+      toMs: T0 + 15 * MIN,
+      ownerWait: [],
+      lockWait: [],
+      tests,
+      chatTimestamps,
+    });
+    const step1 = splitTimeWindow({
+      fromMs: T0,
+      toMs: T0 + 10 * MIN,
+      ownerWait: [],
+      lockWait: [],
+      tests,
+      chatTimestamps,
+    });
+    const step2 = splitTimeWindow({
+      fromMs: T0 + 10 * MIN,
+      toMs: T0 + 15 * MIN,
+      ownerWait: [],
+      lockWait: [],
+      tests,
+      chatTimestamps,
+    });
+
+    expect(fullRun.idle).toBe(0);
+    expect(fullRun.agentWork).toBe(6);
+    expect(fullRun.tests).toBe(9);
+
+    expect(step1.idle).toBe(0);
+    expect(step1.agentWork).toBe(1);
+    expect(step1.tests).toBe(9);
+
+    expect(step2.idle).toBe(0);
+    expect(step2.agentWork).toBe(5);
+    expect(step2.tests).toBe(0);
+    expect(step1.agentWork + step2.agentWork).toBe(fullRun.agentWork);
+    expect(Number(step1.idle) + Number(step2.idle)).toBe(fullRun.idle);
+
+    const step2FromChatSpans = splitTimeWindow({
+      fromMs: T0 + 10 * MIN,
+      toMs: T0 + 15 * MIN,
+      ownerWait: [],
+      lockWait: [],
+      tests,
+      chatSpans: [
+        [T0, T0 + 1 * MIN],
+        [T0 + 12 * MIN, T0 + 15 * MIN],
+      ],
+    });
+    expect(step2FromChatSpans.idle).toBe(0);
+    expect(step2FromChatSpans.agentWork).toBe(5);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/time-split.ts b/.bkit/core/engine/commands/workflow/time-split.ts
index f83d73cab..806a1a3e7 100644
--- a/.bkit/core/engine/commands/workflow/time-split.ts
+++ b/.bkit/core/engine/commands/workflow/time-split.ts
@@ -328,8 +328,10 @@ export function splitTimeWindow(input: SplitWindowInput): SplitWindowResult {
 
   if (measured) {
     const boundaries: number[] = [];
-    for (const [a, b] of [...owner, ...lock, ...tests]) {
-      boundaries.push(a, b);
+    for (const [a, b] of [...input.ownerWait, ...input.lockWait, ...input.tests]) {
+      if (Number.isFinite(a) && Number.isFinite(b) && b > a) {
+        boundaries.push(a, b);
+      }
     }
     let seededActive: Span[];
     if (hasChatSpans) {
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 06ac74965..fb6a67ce6 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -2084,6 +2084,62 @@ describe("bkit workflows fail", () => {
     expect(fs.existsSync(path.join(preLock, ".bkit", "stats.jsonl"))).toBe(false);
   });
 
+  it("workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo", async () => {
+    const outer = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-fail-parent-")));
+    dirs.push(outer);
+    const cwd = path.join(outer, "repo");
+    fs.mkdirSync(cwd, { recursive: true });
+    git(cwd, "init", "-q", "-b", "dev");
+    git(cwd, "config", "user.email", "t@t");
+    git(cwd, "config", "user.name", "t");
+    git(cwd, "remote", "add", "origin", "https://github.com/cbartens/bkit.git");
+    fs.mkdirSync(path.join(cwd, REL), { recursive: true });
+    fs.mkdirSync(path.join(cwd, ".bkit"), { recursive: true });
+    fs.writeFileSync(path.join(cwd, ".bkit/version"), JSON.stringify({ pinnedVersion: "4.6.3" }));
+    fs.writeFileSync(path.join(cwd, "a.txt"), "base\n");
+    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(gatePackage));
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "base");
+
+    const statusFile = path.join(cwd, REL, "status.jsonl");
+    const initialStatus = jsonl([
+      { type: "workflow-started", workflow: "build", at: "2026-07-01T00:00:00Z" },
+    ]);
+    fs.writeFileSync(statusFile, initialStatus);
+    const sentinel = path.join(cwd, REL, ".rebase-failed");
+    fs.writeFileSync(sentinel, "keep\n");
+
+    const r = await run(cwd, [
+      "workflows",
+      "fail",
+      "--workflow=build",
+      "--fid=../..",
+      `--month=${M}`,
+      `--file=${statusFile}`,
+      "--token=tok-1",
+      "--step-number=1",
+      "--error=boom",
+    ]);
+
+    expect(r.code).toBe(2);
+    expect(fs.existsSync(path.join(outer, ".bkit", "stats.jsonl"))).toBe(false);
+    expect(fs.existsSync(path.join(cwd, ".bkit", "stats.jsonl"))).toBe(false);
+    expect(fs.existsSync(sentinel)).toBe(true);
+    expect(fs.readFileSync(statusFile, "utf-8")).toBe(initialStatus);
+
+    // Pre-lock call without --token also rejects invalid --fid before scrubbing files.
+    const preLock = await run(cwd, [
+      "workflows",
+      "fail",
+      "--workflow=build",
+      "--fid=../escape",
+      `--month=${M}`,
+      "--error=boom",
+    ]);
+    expect(preLock.code).toBe(2);
+    expect(fs.existsSync(path.join(outer, ".bkit", "stats.jsonl"))).toBe(false);
+  });
+
   it("workflows fail derives every closed-list cause and validates --cause", async () => {
     const runValid = async (setup: (cwd: string) => void, extraFlags: string[]) => {
       const cwd = repo();
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 5ac13b446..c719eb8b3 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -763,6 +763,8 @@ async function failVerb(ctx: RunContext): Promise<number> {
   const workflow = workflowName(String(ctx.flags.workflow));
   // An empty value is a placeholder not held yet (the failure came before it was set).
   const fid = str(ctx.flags.fid) || undefined;
+  if (fid !== undefined && !/^[a-z0-9][a-z0-9-]*$/.test(fid))
+    throw new CommandError(EXIT.USAGE, `--fid must match /^[a-z0-9][a-z0-9-]*$/ (got: ${fid})`);
   const token = str(ctx.flags.token) || undefined;
   if (token !== undefined && fid === undefined)
     throw new CommandError(EXIT.USAGE, "--token needs --fid");
diff --git a/DETAILS.md b/DETAILS.md
index b7a89f417..d669a6a4b 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2541 symbols · 61 files"]
+    n_bkit_core_engine_commands["commands<br/>2542 symbols · 61 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>283 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -357,7 +357,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|584| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|585| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|479| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/junit.js b/dist/commands/workflow/junit.js
index 1cb8141bb..5dcae2a97 100644
--- a/dist/commands/workflow/junit.js
+++ b/dist/commands/workflow/junit.js
@@ -106,6 +106,10 @@ export function appendTestSpan(cwd, input) {
         targetFile = active.file;
         targetWorkflow = active.workflow;
     }
+    if (publishTargetProblem(cwd, targetFile, "file") !== null)
+        return null;
+    if (checkoutRelPath(cwd, targetFile) === null)
+        return null;
     const row = {
         type: "test-span",
         workflow: targetWorkflow,
@@ -118,14 +122,29 @@ export function appendTestSpan(cwd, input) {
         outcome: input.outcome,
         slots: input.slots,
     };
+    let fd;
     try {
         fs.mkdirSync(path.dirname(targetFile), { recursive: true });
-        fs.appendFileSync(targetFile, appendLine(row));
+        fd = fs.openSync(targetFile, fs.constants.O_WRONLY |
+            fs.constants.O_APPEND |
+            fs.constants.O_CREAT |
+            fs.constants.O_NOFOLLOW, 0o666);
+        fs.writeSync(fd, appendLine(row));
         return row;
     }
     catch {
         return null;
     }
+    finally {
+        if (fd !== undefined) {
+            try {
+                fs.closeSync(fd);
+            }
+            catch {
+                // Best-effort close after write.
+            }
+        }
+    }
 }
 /**
  * Run a gate under the tests lock with its output in `log` (see `runToLog`): the gate's exit
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 8f4db95cc..57db618f4 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -191,14 +191,18 @@ export function stepsBlock(all, splitOpts) {
     const { testSpans, lockWaitSpans } = splitOpts
         ? testAndLockSpans(all)
         : { testSpans: [], lockWaitSpans: [] };
-    const ms = {};
+    const ms = new Map();
     for (let i = 1; i < rows.length; i++) {
         const r = rows[i];
         if (r.type !== "step-done" || typeof r.step !== "string")
             continue;
         const fromMs = msOf(rows[i - 1].at);
         const toMs = msOf(r.at);
-        const s = (ms[r.step] ??= { n: 0, ms: 0 });
+        let s = ms.get(r.step);
+        if (s === undefined) {
+            s = { n: 0, ms: 0 };
+            ms.set(r.step, s);
+        }
         s.n++;
         s.ms += Math.max(0, toMs - fromMs);
         if (splitOpts) {
@@ -222,7 +226,7 @@ export function stepsBlock(all, splitOpts) {
             }
         }
     }
-    const byStep = Object.fromEntries(Object.entries(ms).map(([k, v]) => {
+    const byStep = Object.fromEntries(Array.from(ms.entries(), ([k, v]) => {
         const totalMinutes = minutesOf(v.ms);
         return [
             k,
diff --git a/dist/commands/workflow/time-split.js b/dist/commands/workflow/time-split.js
index 0ddc32a48..ff7a0a29e 100644
--- a/dist/commands/workflow/time-split.js
+++ b/dist/commands/workflow/time-split.js
@@ -272,8 +272,10 @@ export function splitTimeWindow(input) {
     let activeIntervals;
     if (measured) {
         const boundaries = [];
-        for (const [a, b] of [...owner, ...lock, ...tests]) {
-            boundaries.push(a, b);
+        for (const [a, b] of [...input.ownerWait, ...input.lockWait, ...input.tests]) {
+            if (Number.isFinite(a) && Number.isFinite(b) && b > a) {
+                boundaries.push(a, b);
+            }
         }
         let seededActive;
         if (hasChatSpans) {
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 36b164958..a4cced287 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -538,6 +538,8 @@ async function failVerb(ctx) {
     const workflow = workflowName(String(ctx.flags.workflow));
     // An empty value is a placeholder not held yet (the failure came before it was set).
     const fid = str(ctx.flags.fid) || undefined;
+    if (fid !== undefined && !/^[a-z0-9][a-z0-9-]*$/.test(fid))
+        throw new CommandError(EXIT.USAGE, `--fid must match /^[a-z0-9][a-z0-9-]*$/ (got: ${fid})`);
     const token = str(ctx.flags.token) || undefined;
     if (token !== undefined && fid === undefined)
         throw new CommandError(EXIT.USAGE, "--token needs --fid");
diff --git a/docs/capabilities.md b/docs/capabilities.md
index fdedc9b16..1328b340e 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2541 symbols · 61 files"]
+    n_bkit_core_engine_commands["commands<br/>2542 symbols · 61 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>283 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -134,7 +134,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|584| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|585| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|479| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
@@ -298,7 +298,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>60 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>61 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>20 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>44 symbols · 1 files"]
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index a45bfaea6..3588c282a 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -1583,18 +1583,22 @@ export function runRows(dir, repo, history, activity = () => null, usage = () =>
     // A step's minutes = time since the row before it that is not a mark row; its active
     // minutes = agentWork + tests + lockWait from splitTimeWindow (excluding ownerWait and idle).
     // Summed in ms; rounded to a tenth only when written.
-    const stepMs = {};
+    const stepMs = new Map();
     const timed = run.rows.filter((r) => !MARK_ROWS.has(r.type));
     for (let j = 1; j < timed.length; j++) {
       const r = timed[j];
       if (r.type !== "step-done" || !r.step) continue;
-      const s = (stepMs[r.step] ??= { n: 0, ms: 0, active: 0 });
+      let s = stepMs.get(r.step);
+      if (s === undefined) {
+        s = { n: 0, ms: 0, active: 0 };
+        stepMs.set(r.step, s);
+      }
       const from = msOf(timed[j - 1].at);
       s.n++;
       s.ms += msOf(r.at) - from;
       if (act) s.active += activeWindowMs(from, msOf(r.at));
     }
-    const stepParts = Object.values(stepMs);
+    const stepParts = Array.from(stepMs.values());
     const steps = {
       total: {
         n: sumOf(stepParts.map((p) => p.n)),
@@ -1602,7 +1606,7 @@ export function runRows(dir, repo, history, activity = () => null, usage = () =>
         activeMinutes: act ? tenth(sumOf(stepParts.map((p) => p.active))) : null,
       },
       byStep: Object.fromEntries(
-        Object.entries(stepMs).map(([k, { n, ms, active }]) => [
+        Array.from(stepMs.entries(), ([k, { n, ms, active }]) => [
           k,
           { n, totalMinutes: tenth(ms), activeMinutes: act ? tenth(active) : null },
         ]),
diff --git a/scripts/harvest/bkit-harvest.test.mjs b/scripts/harvest/bkit-harvest.test.mjs
index fd337dec5..5f9ddc330 100644
--- a/scripts/harvest/bkit-harvest.test.mjs
+++ b/scripts/harvest/bkit-harvest.test.mjs
@@ -4036,5 +4036,58 @@ await test("renderReport outcomeBySha keys failed outcomes by normalized repo, w
   assert.match(md, /\| beta#202 \| 202-beta \| build \| 0 \| - \| - \| - \| 15 \| - \| 9 \|/);
 });
 
+await test("runRows isolates Object.prototype from __proto__ and constructor step names", () => {
+  const dir = path.join(tmp, "docs/plans/202612/logs/952-proto-pollution");
+  fs.mkdirSync(dir, { recursive: true });
+  const rows = [
+    status(0, "workflow-started", { workflow: "build" }),
+    step(2, "build", "__proto__"),
+    step(5, "build", "constructor"),
+    step(8, "build", "build-normal"),
+    status(8, "workflow-done", { workflow: "build" }),
+  ];
+  fs.writeFileSync(path.join(dir, "status.jsonl"), rows.join(""));
+
+  try {
+    const [run] = runRows(
+      dir,
+      { slug: "acme/widget", root: null },
+      [],
+      () => ({ spans: [[ms(0), ms(8)]], from: "chat" }),
+    );
+
+    for (const prop of ["n", "ms", "active"]) {
+      assert.equal(Object.hasOwn(Object.prototype, prop), false);
+      assert.equal(Object.hasOwn(Object, prop), false);
+    }
+
+    assert.equal(run.steps.total.n, 3);
+    assert.equal(run.steps.total.totalMinutes, 8);
+    assert.equal(run.steps.total.activeMinutes, 8);
+    assert.equal(Object.hasOwn(run.steps.byStep, "__proto__"), true);
+    assert.deepEqual(Object.getOwnPropertyDescriptor(run.steps.byStep, "__proto__")?.value, {
+      n: 1,
+      totalMinutes: 2,
+      activeMinutes: 2,
+    });
+    assert.equal(Object.hasOwn(run.steps.byStep, "constructor"), true);
+    assert.deepEqual(run.steps.byStep.constructor, {
+      n: 1,
+      totalMinutes: 3,
+      activeMinutes: 3,
+    });
+    assert.deepEqual(run.steps.byStep["build-normal"], {
+      n: 1,
+      totalMinutes: 3,
+      activeMinutes: 3,
+    });
+  } finally {
+    for (const prop of ["n", "ms", "active"]) {
+      Reflect.deleteProperty(Object.prototype, prop);
+      Reflect.deleteProperty(Object, prop);
+    }
+  }
+});
+
 fs.rmSync(tmp, { recursive: true, force: true });
 endRoot();
