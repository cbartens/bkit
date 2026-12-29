diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index e3d41090d..712ef362b 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -1885,6 +1885,118 @@ describe("branches push", { timeout: GIT_TIMEOUT }, () => {
     expect(remoteSha(origin, "feat/1-x")).toBe(sha(clone));
   });
 
+  it("pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs", async () => {
+    const installLockHook = (repoDir: string) => {
+      const hook = path.join(repoDir, ".git", "hooks", "pre-push");
+      fs.writeFileSync(
+        hook,
+        [
+          "#!/bin/sh",
+          'if [ -n "$LOCAL_STACK_LOCK_STATUS_FILE" ]; then',
+          "  printf 'lock=tests\\noutcome=acquired\\nholder=\\nwait_ms=120\\nheld_ms=480\\nslots=2\\n' > \"$LOCAL_STACK_LOCK_STATUS_FILE\"",
+          "fi",
+          "exit 0",
+          "",
+        ].join("\n"),
+      );
+      fs.chmodSync(hook, 0o755);
+    };
+    const readStatusRows = (file: string) =>
+      fs
+        .readFileSync(file, "utf-8")
+        .trim()
+        .split("\n")
+        .filter(Boolean)
+        .map((line) => JSON.parse(line) as Record<string, unknown>);
+
+    // 1. Subdirectory invocation on a feature branch still records branches-push test-span.
+    const { clone: featClone } = feature("push-subdir-span");
+    installLockHook(featClone);
+    const featStatus = path.join(
+      featClone,
+      "docs",
+      "plans",
+      "202612",
+      "logs",
+      "1-x",
+      "status.jsonl",
+    );
+    fs.mkdirSync(path.dirname(featStatus), { recursive: true });
+    fs.writeFileSync(
+      featStatus,
+      `${JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-15T10:00:00.000Z",
+      })}\n`,
+    );
+    const sub = path.join(featClone, "packages", "sub");
+    fs.mkdirSync(sub, { recursive: true });
+
+    const featRes = await run(sub, ["push", "--mode=feature"]);
+    expect(featRes.code).toBe(0);
+    expect(readStatusRows(featStatus).find((row) => row.type === "test-span")).toMatchObject({
+      type: "test-span",
+      workflow: "build",
+      step: "branches-push",
+      testMs: 480,
+      lockWaitMs: 120,
+      outcome: "acquired",
+      slots: 2,
+    });
+
+    // 2. Shared dev fast-forward push passes rec.fid so multiple active status logs disambiguate.
+    const { clone: devClone } = withOrigin("push-shared-dev-span", true);
+    installLockHook(devClone);
+    const targetFid = "650-own-push";
+    writeRecord(devClone, newRecord(devClone, targetFid, "dev"));
+    commit(devClone, { "own.txt": "own\n" }, "feat(650-own-push): own commit");
+    appendRecordCommit(devClone, targetFid, sha(devClone));
+
+    const ownStatus = path.join(
+      devClone,
+      "docs",
+      "plans",
+      "202612",
+      "logs",
+      targetFid,
+      "status.jsonl",
+    );
+    const otherStatus = path.join(
+      devClone,
+      "docs",
+      "plans",
+      "202612",
+      "logs",
+      "999-other",
+      "status.jsonl",
+    );
+    for (const file of [ownStatus, otherStatus]) {
+      fs.mkdirSync(path.dirname(file), { recursive: true });
+      fs.writeFileSync(
+        file,
+        `${JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-15T10:00:00.000Z",
+        })}\n`,
+      );
+    }
+
+    const devRes = await run(devClone, ["push", "--mode=dev", `--fid=${targetFid}`]);
+    expect(devRes.code).toBe(0);
+    expect(readStatusRows(ownStatus).find((row) => row.type === "test-span")).toMatchObject({
+      type: "test-span",
+      workflow: "build",
+      step: "branches-push",
+      testMs: 480,
+      lockWaitMs: 120,
+      outcome: "acquired",
+      slots: 2,
+    });
+    expect(readStatusRows(otherStatus).some((row) => row.type === "test-span")).toBe(false);
+  });
+
   it("runs exactly one git push", async () => {
     const { clone } = feature("push-once");
     const log = path.join(tmp("log"), "calls");
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index b6e884822..4038c6c1e 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -67,7 +67,7 @@ import {
   type SharedCheckoutRecord,
 } from "./ledgers.js";
 import { releaseLock, resolveMonth, workflowLockPath } from "./locks.js";
-import { appendTestSpan, underTestsLock } from "./junit.js";
+import { appendTestSpan, testsLockStatus, underTestsLock } from "./junit.js";
 import {
   EXIT_BASE_NOT_DEV,
   FORCE_BUILD,
@@ -992,7 +992,8 @@ export interface PushOutcome {
 }
 
 /** Git collapses a failing pre-push hook's status, so the hook's tests-lock status file alone decides. */
-function runPush(cwd: string, args: string[], branch: string) {
+function runPush(cwd: string, args: string[], branch: string, fid?: string) {
+  const top = topLevel(cwd);
   const who = `bkit branches push ${branch}`;
   const wait = wholeNumber(process.env.BKIT_LOCK_WAIT_S, "BKIT_LOCK_WAIT_S", 60);
   let res: ReturnType<typeof runGit> | undefined;
@@ -1004,15 +1005,16 @@ function runPush(cwd: string, args: string[], branch: string) {
     });
     return res.ok ? 0 : null;
   });
-  if (status !== null) {
-    appendTestSpan(cwd, {
-      fid: branchFid(cwd),
+  const testsStatus = testsLockStatus(status);
+  if (testsStatus !== null) {
+    appendTestSpan(top, {
+      fid: fid ?? branchFid(top),
       step: "branches-push",
       startedAt,
       endedAt,
-      testMs: status.heldMs ?? 0,
+      testMs: testsStatus.heldMs ?? 0,
       lockWaitMs,
-      outcome: status.outcome,
+      outcome: testsStatus.outcome,
       slots,
     });
   }
@@ -1134,7 +1136,7 @@ export async function pushBranch(
     REMOTE,
     branch,
   ];
-  const res = runPush(cwd, args, branch);
+  const res = runPush(cwd, args, branch, o.fid);
   if (!res.ok) {
     log(`git ${args.join(" ")} failed: ${res.stderr}`);
     return notPushed(res.lockExit ?? EXIT_PUSH_FAILED, { lockHolder: res.lockHolder });
@@ -1353,7 +1355,7 @@ async function pushOwnCommits(
       REMOTE,
       `${last}:refs/heads/${rec.branch}`,
     ];
-    const res = runPush(cwd, args, rec.branch);
+    const res = runPush(cwd, args, rec.branch, rec.fid);
     if (res.ok) {
       log(`pushed ${rec.branch}: the run's ${pending.length} commit(s) are all local dev holds`);
       return {
diff --git a/.bkit/core/engine/commands/workflow/junit.test.ts b/.bkit/core/engine/commands/workflow/junit.test.ts
index 890dd2d01..0751f9e1f 100644
--- a/.bkit/core/engine/commands/workflow/junit.test.ts
+++ b/.bkit/core/engine/commands/workflow/junit.test.ts
@@ -1,3 +1,4 @@
+import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -328,6 +329,146 @@ describe("underTestsLock", () => {
     expect(resolveSpanTestMs(null, 620, 0)).toBe(620);
     expect(resolveSpanTestMs(null, 620, 0, true)).toBe(0);
   });
+
+  it("appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root", () => {
+    const root = fs.realpathSync(tmp());
+    const repo = path.join(root, "repo");
+    const sub = path.join(repo, "packages", "sub");
+    const outside = path.join(root, "outside");
+    fs.mkdirSync(sub, { recursive: true });
+    fs.mkdirSync(outside, { recursive: true });
+
+    const init = spawnSync("git", ["init", "-q", "-b", "feat/952-sub"], { cwd: repo });
+    expect(init.status).toBe(0);
+
+    const statusFile = path.join(
+      repo,
+      "docs",
+      "plans",
+      "202612",
+      "logs",
+      "952-sub",
+      "status.jsonl",
+    );
+    fs.mkdirSync(path.dirname(statusFile), { recursive: true });
+    fs.writeFileSync(
+      statusFile,
+      `${JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-15T10:00:00.000Z",
+      })}\n`,
+    );
+
+    const baseSpan = {
+      step: "branches-push",
+      startedAt: "2026-12-15T10:01:00.000Z",
+      endedAt: "2026-12-15T10:01:05.000Z",
+      testMs: 4500,
+      lockWaitMs: 500,
+      outcome: "acquired",
+      slots: 2,
+    };
+
+    // Implicit call from a subdirectory resolves the active run under the checkout root and writes.
+    const implicit = appendTestSpan(sub, baseSpan);
+    expect(implicit).toMatchObject({
+      type: "test-span",
+      workflow: "build",
+      step: "branches-push",
+      testMs: 4500,
+      lockWaitMs: 500,
+      outcome: "acquired",
+      slots: 2,
+    });
+
+    // Explicit call from a subdirectory targeting a path inside the checkout root also succeeds.
+    const explicit = appendTestSpan(sub, {
+      ...baseSpan,
+      workflow: "build",
+      file: "../../docs/plans/202612/logs/952-sub/status.jsonl",
+      step: "tests-red",
+    });
+    expect(explicit).toMatchObject({ type: "test-span", step: "tests-red" });
+
+    const lines = fs
+      .readFileSync(statusFile, "utf-8")
+      .trim()
+      .split("\n")
+      .map((l) => JSON.parse(l) as Record<string, unknown>);
+    expect(lines.filter((l) => l.type === "test-span")).toHaveLength(2);
+
+    // Paths escaping outside the git checkout root are still refused without creating targets.
+    const escapeTarget = path.join(outside, "escape.jsonl");
+    expect(
+      appendTestSpan(sub, {
+        ...baseSpan,
+        workflow: "build",
+        file: "../../../outside/escape.jsonl",
+      }),
+    ).toBeNull();
+    expect(fs.existsSync(escapeTarget)).toBe(false);
+
+    // Leaf symlinks inside the checkout pointing outside are still refused.
+    const linkTarget = path.join(outside, "link-target.jsonl");
+    fs.symlinkSync(linkTarget, path.join(repo, "leaf-link.jsonl"));
+    expect(
+      appendTestSpan(sub, {
+        ...baseSpan,
+        workflow: "build",
+        file: "../../leaf-link.jsonl",
+      }),
+    ).toBeNull();
+    expect(fs.existsSync(linkTarget)).toBe(false);
+  });
+
+  it("underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files", () => {
+    const dbLock = underTestsLock((lockEnv) => {
+      fs.writeFileSync(
+        lockEnv[LOCK_STATUS_FILE_ENV]!,
+        "lock=database\noutcome=acquired\nholder=other\nwait_ms=1800\nheld_ms=420\nslots=1\n",
+      );
+      return 0;
+    });
+    expect(dbLock.lockWaitMs).toBe(0);
+    expect(dbLock.slots).toBeNull();
+    expect(dbLock.lock).toBeNull();
+
+    const unnamedLock = underTestsLock((lockEnv) => {
+      fs.writeFileSync(
+        lockEnv[LOCK_STATUS_FILE_ENV]!,
+        "lock=\noutcome=gave-up\nholder=other\nwait_ms=2500\nslots=1\n",
+      );
+      return 0;
+    });
+    expect(unnamedLock.lockWaitMs).toBe(0);
+    expect(unnamedLock.slots).toBeNull();
+
+    expect(
+      resolveSpanTestMs(
+        { lock: "database", outcome: "gave-up", holder: "other", waitMs: 3200, slots: 1 },
+        900,
+        0,
+      ),
+    ).toBe(900);
+    expect(resolveSpanTestMs({ lock: "database", outcome: "refused", holder: "" }, 750, 0)).toBe(
+      750,
+    );
+    expect(
+      resolveSpanTestMs(
+        { lock: "database", outcome: "acquired", holder: "", waitMs: 400, heldMs: 120, slots: 1 },
+        950,
+        0,
+      ),
+    ).toBe(950);
+    expect(
+      resolveSpanTestMs(
+        { lock: "", outcome: "acquired", holder: "", waitMs: 400, heldMs: 120, slots: 1 },
+        800,
+        0,
+      ),
+    ).toBe(800);
+  });
 });
 
 describe("JUnit report symlink containment", () => {
diff --git a/.bkit/core/engine/commands/workflow/junit.ts b/.bkit/core/engine/commands/workflow/junit.ts
index 09a9d6168..b4f132e9c 100644
--- a/.bkit/core/engine/commands/workflow/junit.ts
+++ b/.bkit/core/engine/commands/workflow/junit.ts
@@ -13,6 +13,7 @@ import { appendLine, statusTimestamp } from "../../ledgers/status.js";
 import { scriptCommand, testCommand } from "../../shared/package-manager.js";
 import {
   classifyLockOutcome,
+  git,
   LOCK_STATUS_FILE_ENV,
   type LockOutcome,
   type LockStatus,
@@ -87,6 +88,11 @@ export interface LockedRun<Code extends number | null = number> {
   slots: number | null;
 }
 
+/** Narrow a lock status to one written by the `tests` lock; other locks return `null`. */
+export function testsLockStatus(status: LockStatus | null | undefined): LockStatus | null {
+  return status?.lock === "tests" ? status : null;
+}
+
 /**
  * Hand `run` the environment naming a fresh tests-lock status file, then read and delete that
  * file and classify the run. With `forwardStatusTo`, the file is first copied there, for a
@@ -105,9 +111,10 @@ export function underTestsLock<Code extends number | null>(
   if (forwardStatusTo && fs.statSync(statusPath, { throwIfNoEntry: false })?.isFile())
     fs.copyFileSync(statusPath, forwardStatusTo);
   const status = readLockStatus(statusPath);
+  const testsStatus = testsLockStatus(status);
   const durationMs = Math.max(0, endMs - startMs);
-  const lockWaitMs = status?.waitMs ?? 0;
-  const slots = status?.slots ?? null;
+  const lockWaitMs = testsStatus?.waitMs ?? 0;
+  const slots = testsStatus?.slots ?? null;
   return {
     exitCode,
     status,
@@ -147,8 +154,10 @@ export function resolveSpanTestMs(
   lockWaitMs: number,
   lockWait = false,
 ): number {
-  if (lockWait || status?.outcome === "gave-up" || status?.outcome === "refused") return 0;
-  return status?.heldMs ?? Math.max(0, durationMs - lockWaitMs);
+  const testsStatus = testsLockStatus(status);
+  if (lockWait || testsStatus?.outcome === "gave-up" || testsStatus?.outcome === "refused")
+    return 0;
+  return testsStatus?.heldMs ?? Math.max(0, durationMs - lockWaitMs);
 }
 
 /**
@@ -159,9 +168,11 @@ export function resolveSpanTestMs(
 export function appendTestSpan(cwd: string, input: TestSpanInput): Record<string, unknown> | null {
   let targetFile: string;
   let targetWorkflow: string;
+  let root: string;
   if (input.file !== undefined && input.workflow !== undefined) {
     targetFile = path.resolve(cwd, input.file);
     targetWorkflow = input.workflow;
+    root = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
   } else {
     const active = resolveActiveRun({
       cwd,
@@ -172,9 +183,10 @@ export function appendTestSpan(cwd: string, input: TestSpanInput): Record<string
     if (active === undefined) return null;
     targetFile = active.file;
     targetWorkflow = active.workflow;
+    root = active.bookRoot;
   }
-  if (publishTargetProblem(cwd, targetFile, "file") !== null) return null;
-  if (checkoutRelPath(cwd, targetFile) === null) return null;
+  if (publishTargetProblem(root, targetFile, "file") !== null) return null;
+  if (checkoutRelPath(root, targetFile) === null) return null;
   const row: { type: string } & Record<string, unknown> = {
     type: "test-span",
     workflow: targetWorkflow,
@@ -607,6 +619,7 @@ export function runTestFile(
   const endMs = Date.now();
   const endedAt = new Date(endMs).toISOString();
   const lockStatus = readLockStatus(statusFile);
+  const testsStatus = testsLockStatus(lockStatus);
   const cases = fs.existsSync(report) ? parseJunit(fs.readFileSync(report, "utf-8")) : null;
   fs.rmSync(dir, { recursive: true, force: true });
   return {
@@ -617,7 +630,7 @@ export function runTestFile(
     startedAt,
     endedAt,
     durationMs: Math.max(0, endMs - startMs),
-    lockWaitMs: lockStatus?.waitMs ?? 0,
-    slots: lockStatus?.slots ?? null,
+    lockWaitMs: testsStatus?.waitMs ?? 0,
+    slots: testsStatus?.slots ?? null,
   };
 }
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index e944b6953..ddc836b17 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -2936,4 +2936,89 @@ describe("five-way time split helpers in run-facts", () => {
       }
     }
   });
+
+  it("timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps", () => {
+    // 1. Short 3-minute run with one inside-window chat timestamp is active, not 100% idle.
+    const singleEventRows = [
+      { type: "workflow-started", workflow: "build", at: isoAt(0) },
+      { type: "step-done", workflow: "build", step: "build-quick", at: isoAt(3) },
+    ] as unknown as Row[];
+    const singleTs = [T0 + 1.5 * MIN];
+    const singleTime = timeBlock(T0, T0 + 3 * MIN, {
+      rows: singleEventRows,
+      chatTimestamps: singleTs,
+    });
+    expect(singleTime.split).toEqual({
+      agentWork: 3,
+      tests: 0,
+      lockWait: 0,
+      ownerWait: 0,
+      idle: 0,
+    });
+    expect(singleTime.activeSpans).toEqual([[T0, T0 + 3 * MIN]]);
+
+    const singleSteps = stepsBlock(singleEventRows, { chatTimestamps: singleTs });
+    expect(singleSteps.total.split).toEqual(singleTime.split);
+    expect(singleSteps.byStep["build-quick"]?.split).toEqual({
+      agentWork: 3,
+      tests: 0,
+      lockWait: 0,
+      ownerWait: 0,
+      idle: 0,
+    });
+
+    // 2. Active start and close tails within IDLE_GAP_MS (2 min <= 5 min) count as agentWork.
+    const tailRows = [
+      { type: "workflow-started", workflow: "build", at: isoAt(0) },
+      { type: "step-done", workflow: "build", step: "step-a", at: isoAt(4) },
+      { type: "step-done", workflow: "build", step: "step-b", at: isoAt(10) },
+    ] as unknown as Row[];
+    const tailTs = [T0 + 2 * MIN, T0 + 5 * MIN, T0 + 8 * MIN];
+    const tailTime = timeBlock(T0, T0 + 10 * MIN, {
+      rows: tailRows,
+      chatTimestamps: tailTs,
+    });
+    expect(tailTime.split).toEqual({
+      agentWork: 10,
+      tests: 0,
+      lockWait: 0,
+      ownerWait: 0,
+      idle: 0,
+    });
+    expect(tailTime.activeSpans).toEqual([[T0, T0 + 10 * MIN]]);
+
+    const tailSteps = stepsBlock(tailRows, { chatTimestamps: tailTs });
+    expect(tailSteps.total.split).toEqual(tailTime.split);
+    expect(tailSteps.byStep["step-a"]?.split).toMatchObject({ agentWork: 4, idle: 0 });
+    expect(tailSteps.byStep["step-b"]?.split).toMatchObject({ agentWork: 6, idle: 0 });
+
+    // 3. Leading/trailing gaps exceeding IDLE_GAP_MS (8 min > 5 min) stay idle.
+    const longGapTs = [T0 + 8 * MIN, T0 + 10 * MIN, T0 + 12 * MIN];
+    const longGapTime = timeBlock(T0, T0 + 20 * MIN, {
+      rows: [],
+      chatTimestamps: longGapTs,
+    });
+    expect(longGapTime.split).toEqual({
+      agentWork: 4,
+      tests: 0,
+      lockWait: 0,
+      ownerWait: 0,
+      idle: 16,
+    });
+    expect(longGapTime.activeSpans).toEqual([[T0 + 8 * MIN, T0 + 12 * MIN]]);
+
+    // 4. Empty chatTimestamps: [] remains 100% idle with no active spans.
+    const emptyTime = timeBlock(T0, T0 + 3 * MIN, {
+      rows: [],
+      chatTimestamps: [],
+    });
+    expect(emptyTime.split).toEqual({
+      agentWork: 0,
+      tests: 0,
+      lockWait: 0,
+      ownerWait: 0,
+      idle: 3,
+    });
+    expect(emptyTime.activeSpans).toEqual([]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 9efe93498..379f2bcf1 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -53,6 +53,7 @@ import {
   splitTimeWindow,
   testAndLockSpans,
   type RawSplitMs,
+  type Span,
 } from "./time-split.js";
 
 export { MARK_ROWS };
@@ -98,6 +99,7 @@ export function timeBlock(start: number, end: number, splitOpts?: TimeSplitOptio
     lockWait: lockWaitSpans,
     tests: testSpans,
     chatTimestamps: splitOpts.chatTimestamps,
+    runBounds: [start, end],
   });
   return {
     start,
@@ -246,6 +248,18 @@ export function stepsBlock(
   splitOpts?: { chatTimestamps: number[] | null; closeOpenAtMs?: number },
 ): StepsBlock {
   const rows = all.filter((r) => !MARK_ROWS.has(r.type));
+  const firstRowMs = rows.length > 0 ? msOf(rows[0]!.at) : NaN;
+  const lastRowMs = rows.length > 0 ? msOf(rows[rows.length - 1]!.at) : NaN;
+  const runEndMs =
+    splitOpts?.closeOpenAtMs !== undefined && Number.isFinite(splitOpts.closeOpenAtMs)
+      ? Number.isFinite(lastRowMs)
+        ? Math.max(lastRowMs, splitOpts.closeOpenAtMs)
+        : splitOpts.closeOpenAtMs
+      : lastRowMs;
+  const runBounds: Span | undefined =
+    Number.isFinite(firstRowMs) && Number.isFinite(runEndMs) && runEndMs > firstRowMs
+      ? [firstRowMs, runEndMs]
+      : undefined;
   const ownerWait = splitOpts ? ownerWaitSpans(all, splitOpts.closeOpenAtMs) : [];
   const { testSpans, lockWaitSpans } = splitOpts
     ? testAndLockSpans(all)
@@ -271,6 +285,7 @@ export function stepsBlock(
         lockWait: lockWaitSpans,
         tests: testSpans,
         chatTimestamps: splitOpts.chatTimestamps,
+        runBounds,
       }).rawMs;
       if (s.raw === undefined) {
         s.raw = { ...part };
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index ab522082a..e2bffa9c5 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -45,6 +45,7 @@ import {
   resolveSpanTestMs,
   appendTestSpan,
   runTestFile,
+  testsLockStatus,
   type CapturedReportEntry,
   type JunitCase,
   type LocalGateManifest,
@@ -729,7 +730,7 @@ function diagnoseFailures(
       endedAt: ran.endedAt,
       testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
       lockWaitMs: ran.lockWaitMs,
-      outcome: ran.lockStatus?.outcome ?? "acquired",
+      outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
       slots: ran.slots,
     });
     const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
@@ -1041,7 +1042,7 @@ export const testsBaseVerb: VerbSpec = {
           endedAt: ran.endedAt,
           testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
           lockWaitMs: ran.lockWaitMs,
-          outcome: ran.lockStatus?.outcome ?? "acquired",
+          outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
           slots: ran.slots,
         });
         result.files.set(f, ran.cases);
diff --git a/.bkit/core/engine/commands/workflow/tests-changed.ts b/.bkit/core/engine/commands/workflow/tests-changed.ts
index 6d9812110..59dc99bc0 100644
--- a/.bkit/core/engine/commands/workflow/tests-changed.ts
+++ b/.bkit/core/engine/commands/workflow/tests-changed.ts
@@ -25,7 +25,7 @@ import {
 } from "../lib.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
-import { appendTestSpan, resolveSpanTestMs, runGateUnderLock } from "./junit.js";
+import { appendTestSpan, resolveSpanTestMs, runGateUnderLock, testsLockStatus } from "./junit.js";
 import { readRecord } from "./ledgers.js";
 import { branchFid, stepBase, stepRun } from "./step-base.js";
 import { activeRunStart } from "./counters.js";
@@ -496,7 +496,7 @@ export const testsChangedVerb: VerbSpec = {
       endedAt: run.endedAt,
       testMs: spanTestMs,
       lockWaitMs: spanLockWaitMs,
-      outcome: lockStatus?.outcome ?? (lockWait ? "gave-up" : "acquired"),
+      outcome: testsLockStatus(lockStatus)?.outcome ?? (lockWait ? "gave-up" : "acquired"),
       slots: run.slots,
     });
     const verdict = couldNotRun || lockWait ? null : exitCode === 0 ? "PASS" : "FAIL";
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 16f70ffc7..e267888a6 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -94,6 +94,7 @@ import {
   runGateUnderLock,
   runTestFile,
   runToLog,
+  testsLockStatus,
   type InventoryReport,
   type JunitCase,
   type LocalGateManifest,
@@ -3357,7 +3358,8 @@ export const testsCommand: CommandSpec = {
               endedAt: lock.run.endedAt,
               testMs: spanTestMs,
               lockWaitMs: spanLockWaitMs,
-              outcome: lock.run.status?.outcome ?? (lockWait ? "gave-up" : "acquired"),
+              outcome:
+                testsLockStatus(lock.run.status)?.outcome ?? (lockWait ? "gave-up" : "acquired"),
               slots: spanSlots,
             });
           };
@@ -3965,7 +3967,7 @@ export const testsCommand: CommandSpec = {
               endedAt: ran.endedAt,
               testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
               lockWaitMs: ran.lockWaitMs,
-              outcome: ran.lockStatus?.outcome ?? "acquired",
+              outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
               slots: ran.slots,
             });
             outputs.push({
@@ -4210,7 +4212,7 @@ export const testsCommand: CommandSpec = {
             endedAt: ran.endedAt,
             testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
             lockWaitMs: ran.lockWaitMs,
-            outcome: ran.lockStatus?.outcome ?? "acquired",
+            outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
             slots: ran.slots,
           });
           const tail = tailLines(runLog, DEFAULT_TAIL).join("\n");
diff --git a/.bkit/core/engine/commands/workflow/time-split.ts b/.bkit/core/engine/commands/workflow/time-split.ts
index 806a1a3e7..e4c85fdf8 100644
--- a/.bkit/core/engine/commands/workflow/time-split.ts
+++ b/.bkit/core/engine/commands/workflow/time-split.ts
@@ -40,6 +40,8 @@ export interface SplitWindowInput {
   tests: Span[];
   chatTimestamps?: number[] | null;
   chatSpans?: Span[] | null;
+  /** Optional `[runStart, runEnd]` bounds anchored alongside non-empty `chatTimestamps`. */
+  runBounds?: Span;
 }
 
 export interface SplitWindowResult extends TimeSplit {
@@ -340,7 +342,14 @@ export function splitTimeWindow(input: SplitWindowInput): SplitWindowResult {
       for (const [a, b] of mergedChat) chatPoints.push(a, b);
       seededActive = mergeSpans([...mergedChat, ...activeSpans([...chatPoints, ...boundaries])]);
     } else {
-      seededActive = activeSpans([...input.chatTimestamps!, ...boundaries]);
+      const anchors: number[] = [];
+      if (input.chatTimestamps!.length > 0 && input.runBounds !== undefined) {
+        const [rStart, rEnd] = input.runBounds;
+        if (Number.isFinite(rStart) && Number.isFinite(rEnd) && rEnd > rStart) {
+          anchors.push(rStart, rEnd);
+        }
+      }
+      seededActive = activeSpans([...input.chatTimestamps!, ...boundaries, ...anchors]);
     }
     const activeRemaining = intersectSpans(remaining, seededActive);
     const remainingMs = spansTotalMs(remaining);
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index fb6a67ce6..6efcc206f 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -8,7 +8,7 @@ import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
 
 import { contractUnits, deriveContract } from "../../checks/status-holes";
-import { validate } from "../../ledgers/telemetry";
+import { fold, type TelemetryEvent, validate } from "../../ledgers/telemetry";
 import { substituteWorkflow } from "../../render/trackers";
 import { runCommand } from "../lib";
 import { tipsText } from "../tips";
@@ -2084,6 +2084,126 @@ describe("bkit workflows fail", () => {
     expect(fs.existsSync(path.join(preLock, ".bkit", "stats.jsonl"))).toBe(false);
   });
 
+  it("workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row", async () => {
+    const cwd = repo();
+    git(cwd, "checkout", "-q", "-b", `feat/${FID}`);
+    const started = await run(cwd, wf("start", "build"));
+    expect(started.code).toBe(0);
+    const now = Date.now();
+    const sAt = (offsetMs: number) => new Date(now + offsetMs).toISOString();
+    fs.appendFileSync(
+      statusOf(cwd),
+      jsonl([
+        {
+          type: "test-span",
+          workflow: "build",
+          step: "build-plan-tests",
+          at: sAt(65_000),
+          startedAt: sAt(5_000),
+          endedAt: sAt(65_000),
+          lockWaitMs: 10_000,
+          testMs: 50_000,
+          outcome: "acquired",
+          slots: 1,
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-tests",
+          at: sAt(70_000),
+        },
+      ]),
+    );
+
+    const firstFail = await run(
+      cwd,
+      wf(
+        "fail",
+        "build",
+        `--month=${M}`,
+        `--token=${started.json.lock.token}`,
+        "--step-number=3",
+        "--step-title=Verify",
+        "--sub-step=build-verify",
+        "--error=verify failed",
+      ),
+    );
+    expect(firstFail.code).toBe(0);
+
+    const statsPath = path.join(cwd, ".bkit", "stats.jsonl");
+    const firstStats = rows(statsPath);
+    expect(firstStats).toHaveLength(1);
+    const firstOutcome = firstStats[0]!;
+    expect(firstOutcome.time).not.toBeNull();
+    expect((firstOutcome.time as { start?: number }).start).toBeTypeOf("number");
+
+    // Retry fails after acquiring a fresh workflow lock and before calling `workflows start`.
+    const retryLock = await run(cwd, [
+      "locks",
+      "acquire",
+      "--kind=workflow",
+      "--workflow=build",
+      `--fid=${FID}`,
+    ]);
+    expect(retryLock.code).toBe(0);
+
+    const secondFail = await run(
+      cwd,
+      wf(
+        "fail",
+        "build",
+        `--month=${M}`,
+        `--token=${retryLock.json.token}`,
+        "--step-number=1",
+        "--step-title=Setup",
+        "--error=setup failed",
+      ),
+    );
+    expect(secondFail.code).toBe(0);
+
+    const secondStatusRow = rows(statusOf(cwd)).at(-1)!;
+    expect(secondStatusRow).toMatchObject({
+      type: "workflow-failed",
+      workflow: "build",
+      stepNumber: "1",
+      stepTitle: "Setup",
+    });
+    expect(secondStatusRow.lastStep).toBeUndefined();
+
+    const allStats = rows(statsPath);
+    expect(allStats).toHaveLength(2);
+    const secondOutcome = allStats[1]!;
+    expect(secondOutcome).toMatchObject({
+      kind: "outcome",
+      ending: "failed",
+      time: null,
+      testsLock: {
+        slots: null,
+        heldMinutes: 0,
+        waitMinutes: 0,
+        giveUps: 0,
+      },
+    });
+    expect(secondOutcome.steps).toBeUndefined();
+    expect(validate(secondOutcome)).toEqual({ ok: true });
+
+    const folded = [...fold(allStats as unknown as TelemetryEvent[]).values()];
+    expect(folded).toHaveLength(2);
+    expect(folded).toEqual(
+      expect.arrayContaining([
+        expect.objectContaining({
+          ending: "failed",
+          failedStep: "build-verify",
+          time: expect.objectContaining({ start: expect.any(Number) }),
+        }),
+        expect.objectContaining({
+          ending: "failed",
+          time: null,
+        }),
+      ]),
+    );
+  });
+
   it("workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo", async () => {
     const outer = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-fail-parent-")));
     dirs.push(outer);
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index c719eb8b3..81d04fe00 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -440,20 +440,14 @@ function failState(
     const events = readStatusEvents(status);
     soak =
       workflow === "debug" && runOrStepField(readRuns(status), "debug", "debugMode") === "SOAK";
-    let startIdx = -1;
-    for (let i = events.length - 1; i >= 0; i--) {
-      if (events[i]?.type === "workflow-started" && events[i]?.workflow === workflow) {
-        startIdx = i;
-        break;
+    const startIdx = activeWorkflowStartIndex(events, workflow);
+    if (startIdx >= 0) {
+      const activeRows = events.slice(startIdx).filter((e) => e.workflow === workflow);
+      const lastDone = [...activeRows].reverse().find((e) => e.type === "step-done");
+      if (lastDone && typeof lastDone.step === "string" && lastDone.step.trim() !== "") {
+        lastStep = lastDone.step;
       }
     }
-    const activeRows = (startIdx >= 0 ? events.slice(startIdx) : events).filter(
-      (e) => e.workflow === workflow,
-    );
-    const lastDone = [...activeRows].reverse().find((e) => e.type === "step-done");
-    if (lastDone && typeof lastDone.step === "string" && lastDone.step.trim() !== "") {
-      lastStep = lastDone.step;
-    }
     row = {
       type: "workflow-failed",
       workflow,
@@ -486,6 +480,17 @@ function failState(
   };
 }
 
+/** Return the index of the latest in-progress `workflow-started` row for `workflow`, or `-1` when closed or absent. */
+function activeWorkflowStartIndex(events: StatusEvent[], workflow: string): number {
+  for (let i = events.length - 1; i >= 0; i--) {
+    const e = events[i];
+    if (e?.workflow !== workflow) continue;
+    if (e.type === "workflow-done" || e.type === "workflow-failed") return -1;
+    if (e.type === "workflow-started") return i;
+  }
+  return -1;
+}
+
 /** Append a best-effort `ending: "failed"` outcome row to `.bkit/stats.jsonl` under `tree`. */
 function appendFailedOutcome(
   tree: string,
@@ -502,7 +507,18 @@ function appendFailedOutcome(
   log: (m: string) => void,
 ): boolean {
   const events = readStatusEvents(status);
-  const started = lastOfType(events, "workflow-started", workflow);
+  let priorEnd = events.length;
+  for (let i = events.length - 1; i >= 0; i--) {
+    const e = events[i];
+    if (e?.type === "workflow-failed" && e.workflow === workflow && e.at === o.at) {
+      priorEnd = i;
+      break;
+    }
+  }
+  const priorEvents = events.slice(0, priorEnd);
+  const startIdx = activeWorkflowStartIndex(priorEvents, workflow);
+  const started =
+    startIdx >= 0 ? (priorEvents[startIdx] as StatusEvent & Record<string, unknown>) : undefined;
   const startAt = started?.at;
   const startMs = startAt ? Date.parse(startAt) : NaN;
   const startKnown = Number.isFinite(startMs) ? startMs : undefined;
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 66bb29f9d..557c34002 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -27,7 +27,7 @@ import { TIMEOUTS } from "../../shared/timeouts.js";
 import { schedule as scheduleDiskPrune } from "./disk.js";
 import { activeRecord, bookPathspecs, checkOnlyBookkeeping, commitBookkeeping, gitRaw, markRecordPushed, nulList, recordOnBranch, } from "./ledgers.js";
 import { releaseLock, resolveMonth, workflowLockPath } from "./locks.js";
-import { appendTestSpan, underTestsLock } from "./junit.js";
+import { appendTestSpan, testsLockStatus, underTestsLock } from "./junit.js";
 import { EXIT_BASE_NOT_DEV, FORCE_BUILD, closeTransportRow, crossCheckRows, mergePr, openPrFor, probePr, } from "./prs.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
 import { appendFeature } from "./roadmap.js";
@@ -777,7 +777,8 @@ function rebasedFid(top) {
     return m && FID_PATTERNS.none.test(m[1]) ? { fid: m[1] } : null;
 }
 /** Git collapses a failing pre-push hook's status, so the hook's tests-lock status file alone decides. */
-function runPush(cwd, args, branch) {
+function runPush(cwd, args, branch, fid) {
+    const top = topLevel(cwd);
     const who = `bkit branches push ${branch}`;
     const wait = wholeNumber(process.env.BKIT_LOCK_WAIT_S, "BKIT_LOCK_WAIT_S", 60);
     let res;
@@ -789,15 +790,16 @@ function runPush(cwd, args, branch) {
         });
         return res.ok ? 0 : null;
     });
-    if (status !== null) {
-        appendTestSpan(cwd, {
-            fid: branchFid(cwd),
+    const testsStatus = testsLockStatus(status);
+    if (testsStatus !== null) {
+        appendTestSpan(top, {
+            fid: fid ?? branchFid(top),
             step: "branches-push",
             startedAt,
             endedAt,
-            testMs: status.heldMs ?? 0,
+            testMs: testsStatus.heldMs ?? 0,
             lockWaitMs,
-            outcome: status.outcome,
+            outcome: testsStatus.outcome,
             slots,
         });
     }
@@ -900,7 +902,7 @@ export async function pushBranch(cwd, o, log) {
         REMOTE,
         branch,
     ];
-    const res = runPush(cwd, args, branch);
+    const res = runPush(cwd, args, branch, o.fid);
     if (!res.ok) {
         log(`git ${args.join(" ")} failed: ${res.stderr}`);
         return notPushed(res.lockExit ?? EXIT_PUSH_FAILED, { lockHolder: res.lockHolder });
@@ -1085,7 +1087,7 @@ async function pushOwnCommits(cwd, rec, o, log, notPushed) {
             REMOTE,
             `${last}:refs/heads/${rec.branch}`,
         ];
-        const res = runPush(cwd, args, rec.branch);
+        const res = runPush(cwd, args, rec.branch, rec.fid);
         if (res.ok) {
             log(`pushed ${rec.branch}: the run's ${pending.length} commit(s) are all local dev holds`);
             return {
diff --git a/dist/commands/workflow/junit.js b/dist/commands/workflow/junit.js
index 9a635f5c9..229dbc990 100644
--- a/dist/commands/workflow/junit.js
+++ b/dist/commands/workflow/junit.js
@@ -9,7 +9,7 @@ import * as path from "node:path";
 import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
 import { appendLine, statusTimestamp } from "../../ledgers/status.js";
 import { scriptCommand, testCommand } from "../../shared/package-manager.js";
-import { classifyLockOutcome, LOCK_STATUS_FILE_ENV, lockStatusFile, readLockStatus, resolveActiveRun, } from "../lib.js";
+import { classifyLockOutcome, git, LOCK_STATUS_FILE_ENV, lockStatusFile, readLockStatus, resolveActiveRun, } from "../lib.js";
 /** The env var naming the JUnit report path `bkit:test:file` must write. */
 export const REPORT_ENV = "BKIT_TEST_REPORT";
 /**
@@ -53,6 +53,10 @@ export function runToLog(argv, cwd, log, env, base = process.env) {
         return res.status;
     return 128 + ((res.signal ? os.constants.signals[res.signal] : undefined) ?? 1);
 }
+/** Narrow a lock status to one written by the `tests` lock; other locks return `null`. */
+export function testsLockStatus(status) {
+    return status?.lock === "tests" ? status : null;
+}
 /**
  * Hand `run` the environment naming a fresh tests-lock status file, then read and delete that
  * file and classify the run. With `forwardStatusTo`, the file is first copied there, for a
@@ -68,9 +72,10 @@ export function underTestsLock(run, forwardStatusTo) {
     if (forwardStatusTo && fs.statSync(statusPath, { throwIfNoEntry: false })?.isFile())
         fs.copyFileSync(statusPath, forwardStatusTo);
     const status = readLockStatus(statusPath);
+    const testsStatus = testsLockStatus(status);
     const durationMs = Math.max(0, endMs - startMs);
-    const lockWaitMs = status?.waitMs ?? 0;
-    const slots = status?.slots ?? null;
+    const lockWaitMs = testsStatus?.waitMs ?? 0;
+    const slots = testsStatus?.slots ?? null;
     return {
         exitCode,
         status,
@@ -87,9 +92,10 @@ export function underTestsLock(run, forwardStatusTo) {
  * else `status.heldMs` when recorded, falling back to `Math.max(0, durationMs - lockWaitMs)`.
  */
 export function resolveSpanTestMs(status, durationMs, lockWaitMs, lockWait = false) {
-    if (lockWait || status?.outcome === "gave-up" || status?.outcome === "refused")
+    const testsStatus = testsLockStatus(status);
+    if (lockWait || testsStatus?.outcome === "gave-up" || testsStatus?.outcome === "refused")
         return 0;
-    return status?.heldMs ?? Math.max(0, durationMs - lockWaitMs);
+    return testsStatus?.heldMs ?? Math.max(0, durationMs - lockWaitMs);
 }
 /**
  * Append a `type: "test-span"` mark row to `status.jsonl`. Explicit `file` + `workflow` writes
@@ -99,9 +105,11 @@ export function resolveSpanTestMs(status, durationMs, lockWaitMs, lockWait = fal
 export function appendTestSpan(cwd, input) {
     let targetFile;
     let targetWorkflow;
+    let root;
     if (input.file !== undefined && input.workflow !== undefined) {
         targetFile = path.resolve(cwd, input.file);
         targetWorkflow = input.workflow;
+        root = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
     }
     else {
         const active = resolveActiveRun({
@@ -114,10 +122,11 @@ export function appendTestSpan(cwd, input) {
             return null;
         targetFile = active.file;
         targetWorkflow = active.workflow;
+        root = active.bookRoot;
     }
-    if (publishTargetProblem(cwd, targetFile, "file") !== null)
+    if (publishTargetProblem(root, targetFile, "file") !== null)
         return null;
-    if (checkoutRelPath(cwd, targetFile) === null)
+    if (checkoutRelPath(root, targetFile) === null)
         return null;
     const row = {
         type: "test-span",
@@ -415,6 +424,7 @@ export function runTestFile(top, test, log) {
     const endMs = Date.now();
     const endedAt = new Date(endMs).toISOString();
     const lockStatus = readLockStatus(statusFile);
+    const testsStatus = testsLockStatus(lockStatus);
     const cases = fs.existsSync(report) ? parseJunit(fs.readFileSync(report, "utf-8")) : null;
     fs.rmSync(dir, { recursive: true, force: true });
     return {
@@ -425,7 +435,7 @@ export function runTestFile(top, test, log) {
         startedAt,
         endedAt,
         durationMs: Math.max(0, endMs - startMs),
-        lockWaitMs: lockStatus?.waitMs ?? 0,
-        slots: lockStatus?.slots ?? null,
+        lockWaitMs: testsStatus?.waitMs ?? 0,
+        slots: testsStatus?.slots ?? null,
     };
 }
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 57db618f4..653f17cd0 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -50,6 +50,7 @@ export function timeBlock(start, end, splitOpts) {
         lockWait: lockWaitSpans,
         tests: testSpans,
         chatTimestamps: splitOpts.chatTimestamps,
+        runBounds: [start, end],
     });
     return {
         start,
@@ -187,6 +188,16 @@ export function runStatusRows(events, workflow, startAt) {
  */
 export function stepsBlock(all, splitOpts) {
     const rows = all.filter((r) => !MARK_ROWS.has(r.type));
+    const firstRowMs = rows.length > 0 ? msOf(rows[0].at) : NaN;
+    const lastRowMs = rows.length > 0 ? msOf(rows[rows.length - 1].at) : NaN;
+    const runEndMs = splitOpts?.closeOpenAtMs !== undefined && Number.isFinite(splitOpts.closeOpenAtMs)
+        ? Number.isFinite(lastRowMs)
+            ? Math.max(lastRowMs, splitOpts.closeOpenAtMs)
+            : splitOpts.closeOpenAtMs
+        : lastRowMs;
+    const runBounds = Number.isFinite(firstRowMs) && Number.isFinite(runEndMs) && runEndMs > firstRowMs
+        ? [firstRowMs, runEndMs]
+        : undefined;
     const ownerWait = splitOpts ? ownerWaitSpans(all, splitOpts.closeOpenAtMs) : [];
     const { testSpans, lockWaitSpans } = splitOpts
         ? testAndLockSpans(all)
@@ -213,6 +224,7 @@ export function stepsBlock(all, splitOpts) {
                 lockWait: lockWaitSpans,
                 tests: testSpans,
                 chatTimestamps: splitOpts.chatTimestamps,
+                runBounds,
             }).rawMs;
             if (s.raw === undefined) {
                 s.raw = { ...part };
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index b287b1071..d188d2d8d 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -20,7 +20,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { withCleanup } from "../ci/ci.js";
 import { dropLandTree } from "../land.js";
 import { classifyLockOutcome, CommandError, EXIT, git, mainCheckoutRoot, outboxRoot, runGh, runGit, } from "../lib.js";
-import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, publishTargetProblem, readFailureReports, reportFailures, resolvePreservingLeaf, resolveSpanTestMs, appendTestSpan, runTestFile, } from "./junit.js";
+import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, publishTargetProblem, readFailureReports, reportFailures, resolvePreservingLeaf, resolveSpanTestMs, appendTestSpan, runTestFile, testsLockStatus, } from "./junit.js";
 import { resolveOwnerRepo } from "./repo.js";
 import { latestRuntimeRow } from "./runtime.js";
 import { changedBetween } from "./tests-changed.js";
@@ -570,7 +570,7 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
             endedAt: ran.endedAt,
             testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
             lockWaitMs: ran.lockWaitMs,
-            outcome: ran.lockStatus?.outcome ?? "acquired",
+            outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
             slots: ran.slots,
         });
         const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
@@ -843,7 +843,7 @@ export const testsBaseVerb = {
                     endedAt: ran.endedAt,
                     testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
                     lockWaitMs: ran.lockWaitMs,
-                    outcome: ran.lockStatus?.outcome ?? "acquired",
+                    outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
                     slots: ran.slots,
                 });
                 result.files.set(f, ran.cases);
diff --git a/dist/commands/workflow/tests-changed.js b/dist/commands/workflow/tests-changed.js
index a0d74f9d9..e2c79c17f 100644
--- a/dist/commands/workflow/tests-changed.js
+++ b/dist/commands/workflow/tests-changed.js
@@ -14,7 +14,7 @@ import { HELPER_WHO_FLAG, helperGateWho } from "./tests-jump.js";
 import { CommandError, EXIT, git, OUTPUT_LIMIT, resolveActiveRun, runGit, wholeNumber, } from "../lib.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
-import { appendTestSpan, resolveSpanTestMs, runGateUnderLock } from "./junit.js";
+import { appendTestSpan, resolveSpanTestMs, runGateUnderLock, testsLockStatus } from "./junit.js";
 import { readRecord } from "./ledgers.js";
 import { branchFid, stepBase, stepRun } from "./step-base.js";
 import { activeRunStart } from "./counters.js";
@@ -443,7 +443,7 @@ export const testsChangedVerb = {
             endedAt: run.endedAt,
             testMs: spanTestMs,
             lockWaitMs: spanLockWaitMs,
-            outcome: lockStatus?.outcome ?? (lockWait ? "gave-up" : "acquired"),
+            outcome: testsLockStatus(lockStatus)?.outcome ?? (lockWait ? "gave-up" : "acquired"),
             slots: run.slots,
         });
         const verdict = couldNotRun || lockWait ? null : exitCode === 0 ? "PASS" : "FAIL";
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index f60d00d33..281b26f82 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -36,7 +36,7 @@ import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEn
 import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import { resolveGroupStartSha } from "./open-decision.js";
-import { FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, publishTargetProblem, resolvePreservingLeaf, resolveSpanTestMs, appendTestSpan, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
+import { FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, publishTargetProblem, resolvePreservingLeaf, resolveSpanTestMs, appendTestSpan, runGateUnderLock, runTestFile, runToLog, testsLockStatus, } from "./junit.js";
 import { clampFile } from "./context.js";
 import { minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runWithReceipt } from "../ci/push-gate.js";
@@ -2576,7 +2576,7 @@ export const testsCommand = {
                             endedAt: lock.run.endedAt,
                             testMs: spanTestMs,
                             lockWaitMs: spanLockWaitMs,
-                            outcome: lock.run.status?.outcome ?? (lockWait ? "gave-up" : "acquired"),
+                            outcome: testsLockStatus(lock.run.status)?.outcome ?? (lockWait ? "gave-up" : "acquired"),
                             slots: spanSlots,
                         });
                     };
@@ -3143,7 +3143,7 @@ export const testsCommand = {
                             endedAt: ran.endedAt,
                             testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
                             lockWaitMs: ran.lockWaitMs,
-                            outcome: ran.lockStatus?.outcome ?? "acquired",
+                            outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
                             slots: ran.slots,
                         });
                         outputs.push({
@@ -3368,7 +3368,7 @@ export const testsCommand = {
                         endedAt: ran.endedAt,
                         testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
                         lockWaitMs: ran.lockWaitMs,
-                        outcome: ran.lockStatus?.outcome ?? "acquired",
+                        outcome: testsLockStatus(ran.lockStatus)?.outcome ?? "acquired",
                         slots: ran.slots,
                     });
                     const tail = tailLines(runLog, DEFAULT_TAIL).join("\n");
diff --git a/dist/commands/workflow/time-split.js b/dist/commands/workflow/time-split.js
index ff7a0a29e..05e9e21b3 100644
--- a/dist/commands/workflow/time-split.js
+++ b/dist/commands/workflow/time-split.js
@@ -286,7 +286,14 @@ export function splitTimeWindow(input) {
             seededActive = mergeSpans([...mergedChat, ...activeSpans([...chatPoints, ...boundaries])]);
         }
         else {
-            seededActive = activeSpans([...input.chatTimestamps, ...boundaries]);
+            const anchors = [];
+            if (input.chatTimestamps.length > 0 && input.runBounds !== undefined) {
+                const [rStart, rEnd] = input.runBounds;
+                if (Number.isFinite(rStart) && Number.isFinite(rEnd) && rEnd > rStart) {
+                    anchors.push(rStart, rEnd);
+                }
+            }
+            seededActive = activeSpans([...input.chatTimestamps, ...boundaries, ...anchors]);
         }
         const activeRemaining = intersectSpans(remaining, seededActive);
         const remainingMs = spansTotalMs(remaining);
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index a4cced287..056c83d9d 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -247,18 +247,14 @@ function failState(ctx, workflow, fid, opts = {}) {
         const events = readStatusEvents(status);
         soak =
             workflow === "debug" && runOrStepField(readRuns(status), "debug", "debugMode") === "SOAK";
-        let startIdx = -1;
-        for (let i = events.length - 1; i >= 0; i--) {
-            if (events[i]?.type === "workflow-started" && events[i]?.workflow === workflow) {
-                startIdx = i;
-                break;
+        const startIdx = activeWorkflowStartIndex(events, workflow);
+        if (startIdx >= 0) {
+            const activeRows = events.slice(startIdx).filter((e) => e.workflow === workflow);
+            const lastDone = [...activeRows].reverse().find((e) => e.type === "step-done");
+            if (lastDone && typeof lastDone.step === "string" && lastDone.step.trim() !== "") {
+                lastStep = lastDone.step;
             }
         }
-        const activeRows = (startIdx >= 0 ? events.slice(startIdx) : events).filter((e) => e.workflow === workflow);
-        const lastDone = [...activeRows].reverse().find((e) => e.type === "step-done");
-        if (lastDone && typeof lastDone.step === "string" && lastDone.step.trim() !== "") {
-            lastStep = lastDone.step;
-        }
         row = {
             type: "workflow-failed",
             workflow,
@@ -290,10 +286,33 @@ function failState(ctx, workflow, fid, opts = {}) {
         lastStep,
     };
 }
+/** Return the index of the latest in-progress `workflow-started` row for `workflow`, or `-1` when closed or absent. */
+function activeWorkflowStartIndex(events, workflow) {
+    for (let i = events.length - 1; i >= 0; i--) {
+        const e = events[i];
+        if (e?.workflow !== workflow)
+            continue;
+        if (e.type === "workflow-done" || e.type === "workflow-failed")
+            return -1;
+        if (e.type === "workflow-started")
+            return i;
+    }
+    return -1;
+}
 /** Append a best-effort `ending: "failed"` outcome row to `.bkit/stats.jsonl` under `tree`. */
 function appendFailedOutcome(tree, status, month, fid, workflow, o, log) {
     const events = readStatusEvents(status);
-    const started = lastOfType(events, "workflow-started", workflow);
+    let priorEnd = events.length;
+    for (let i = events.length - 1; i >= 0; i--) {
+        const e = events[i];
+        if (e?.type === "workflow-failed" && e.workflow === workflow && e.at === o.at) {
+            priorEnd = i;
+            break;
+        }
+    }
+    const priorEvents = events.slice(0, priorEnd);
+    const startIdx = activeWorkflowStartIndex(priorEvents, workflow);
+    const started = startIdx >= 0 ? priorEvents[startIdx] : undefined;
     const startAt = started?.at;
     const startMs = startAt ? Date.parse(startAt) : NaN;
     const startKnown = Number.isFinite(startMs) ? startMs : undefined;
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 2c9fd71c6..9b0caaf63 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -747,3 +747,5 @@
 {"schema":3,"ts":1797301794012,"firstTs":1797301794012,"updates":1,"kind":"deferral","key":"1188-harvest-run-row-unsticks-fields","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1188","scripts/harvest/bkit-harvest.mjs","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope"],"type":"feature","category":"observability","severity":"LOW","reason":"scope-declared","summary":"Duplicating unstick episode parsing inside scripts/harvest/bkit-harvest.mjs raw run rows is excluded from #1188 because harvest/stats.md already renders outcome.unsticks via renderStatsMarkdown.","description":"bkit workflows close persists outcome.unsticks into .bkit/stats.jsonl, and scripts/harvest/bkit-harvest.mjs already invokes renderStatsMarkdown over outcome rows for harvest/stats.md. Adding duplicate unstick fields to raw harvest run rows is unnecessary for #1188.","remediation":"Add unstick fields to harvest run rows only if a future cross-repo run-level query needs per-episode data independent of outcome rows.","status":"OPEN"}
 {"schema":3,"ts":1797309322661,"firstTs":1797309322661,"updates":1,"kind":"deferral","key":"1240-break-preexisting-workflow-esm-cycle","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1240","docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-review-1.md","docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-v2-reviewed.md",".bkit/core/engine/commands/workflow/run-facts.ts",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/engine/commands/workflow/steps.ts","workflow-ledgers-importing-tests-closes-a-steps-cycle"],"type":"issue","category":"architecture","severity":"LOW","reason":"own-cycle","summary":"Break the pre-existing run-facts.ts -> tests.ts -> steps.ts -> run-facts.ts ESM import cycle in a dedicated refactor outside #1240.","description":"Breaking the pre-existing ESM cycle across run-facts.ts, tests.ts, steps.ts, and context.ts requires extracting shared workflow helpers and re-verifying module initialization order across all workflow commands, making it plan-sized work separate from #1240. Plan #1240 keeps compaction-advice.ts strictly below run-facts.ts with zero command-module imports so it never enters the cycle.","remediation":"Run a dedicated refactor cycle to extract shared workflow primitives out of steps.ts, tests.ts, and run-facts.ts and add an acyclic import test across commands/workflow/.","source":"docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-review-1.md","status":"OPEN"}
 {"schema":3,"ts":1797361186961,"firstTs":1797361186961,"updates":1,"kind":"deferral","key":"952-stats-split-build-challenge-out-of-goal-bkit-core-engine-commands-analysis-ts-158-88e0d2a5","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["952-stats-split-build"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"Prototype-key `cause` or `by.workflow` values in unvalidated `.bkit/stats.jsonl` rows corrupt `computeFailureStats` counts and stats output","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/analysis.ts:158: Prototype-key `cause` or `by.workflow` values in unvalidated `.bkit/stats.jsonl` rows corrupt `computeFailureStats` counts and stats output. Done when: `computeFailureStats` accumulates `causeCounts` and `workflowCounts` in `Map<string, number>` instances (and coerces non-string values to `\"unknown\"`) so unvalidated `.bkit/stats.jsonl` rows parsed via `foldFrom` / `parse` (per `docs/security.md` § Input validation) with `\"toString\"`, `\"constructor\"`, or `\"__proto__\"` produce numeric counts instead of stringified native functions or silently dropped causes. Tests: `.bkit/core/engine/commands/analysis.test.ts` `computeFailureStats counts prototype-key cause and workflow names as numeric counts` fails on `causeCounts[\"toString\"]` becoming a stringified function and `causeCounts[\"__proto__\"]` being silently dropped","remediation":"`computeFailureStats` accumulates `causeCounts` and `workflowCounts` in `Map<string, number>` instances (and coerces non-string values to `\"unknown\"`) so unvalidated `.bkit/stats.jsonl` rows parsed via `foldFrom` / `parse` (per `docs/security.md` § Input validation) with `\"toString\"`, `\"constructor\"`, or `\"__proto__\"` produce numeric counts instead of stringified native functions or silently dropped causes","source":".bkit/core/engine/commands/analysis.ts:158","status":"OPEN"}
+{"schema":3,"ts":1797380071994,"firstTs":1797380071994,"updates":1,"kind":"deferral","key":"952-stats-split-build-challenge-low-bkit-core-engine-commands-analysis-ts-158-8aa3b760","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["952-stats-split-build"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`computeFailureStats` accumulates `cause` and `workflow` counts in plain `{}` objects, corrupting counts when an unvalidated ledger row carries a prototype property name","description":"LOW build challenge finding at .bkit/core/engine/commands/analysis.ts:158: `computeFailureStats` accumulates `cause` and `workflow` counts in plain `{}` objects, corrupting counts when an unvalidated ledger row carries a prototype property name. Done when: `computeFailureStats` (`analysis.ts:157-183`) tallies `causeCounts` and `workflowCounts` in `Map<string, number>` instances (matching `stepsBlock` in `run-facts.ts:253` and `runRows` in `bkit-harvest.mjs:1586`, per `docs/security.md` § Untrusted Content & Prompt Injection) so unvalidated ledger rows carrying `\"toString\"`, `\"constructor\"`, or `\"__proto__\"` never produce string-concatenated counts, `NaN` sort comparisons, or dropped `\"__proto__\"` entries where `byCause` totals diverge from `failedRuns`.","source":".bkit/core/engine/commands/analysis.ts:158","status":"OPEN"}
+{"schema":3,"ts":1797380071997,"firstTs":1797380071997,"updates":1,"kind":"deferral","key":"952-stats-split-build-challenge-out-of-goal-bkit-core-engine-commands-analysis-ts-791-acc500b2","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["952-stats-split-build"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"Malformed `time.split`, `testsLock`, or `time.activeSpans` values in unvalidated `.bkit/stats.jsonl` rows crash `runAnalysis`, `bkit stats`, and `pnpm harvest` with unhandled `TypeError`","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/analysis.ts:791: Malformed `time.split`, `testsLock`, or `time.activeSpans` values in unvalidated `.bkit/stats.jsonl` rows crash `runAnalysis`, `bkit stats`, and `pnpm harvest` with unhandled `TypeError`. Done when: `computeBuildTimeSplit` and `computeTestsLockBusy` guard `time.split`, `testsLock`, and their numeric fields with runtime object/finite-number checks (matching `computeCompactionRereads` and `computeElapsedStats` in `analysis.ts`) and `mergeSpans` (`.bkit/core/engine/commands/workflow/time-split.ts:110`) skips non-array/non-pair entries before destructuring, so unvalidated `.bkit/stats.jsonl` rows parsed via `foldFrom` / `parse` (per `docs/security.md` § Input validation and `docs/observability.md` § Harvest — every repo, every chat) carrying `time.split: null`, `testsLock: null`, non-numeric split/lock fields, or `time.activeSpans: [null]` never throw `TypeError` in `runAnalysis`, `bkit stats`, or `pnpm harvest`. Tests: `.bkit/core/engine/commands/analysis.test.ts` `computeBuildTimeSplit and computeTestsLockBusy skip null or malformed split, testsLock and activeSpans fields without throwing` fails on `runAnalysis` throwing `TypeError` when a build outcome row carries `time.split: null`, `testsLock: null`, or `time.activeSpans: [null]`","remediation":"`computeBuildTimeSplit` and `computeTestsLockBusy` guard `time.split`, `testsLock`, and their numeric fields with runtime object/finite-number checks (matching `computeCompactionRereads` and `computeElapsedStats` in `analysis.ts`) and `mergeSpans` (`.bkit/core/engine/commands/workflow/time-split.ts:110`) skips non-array/non-pair entries before destructuring, so unvalidated `.bkit/stats.jsonl` rows parsed via `foldFrom` / `parse` (per `docs/security.md` § Input validation and `docs/observability.md` § Harvest — every repo, every chat) carrying `time.split: null`, `testsLock: null`, non-numeric split/lock fields, or `time.activeSpans: [null]` never throw `TypeError` in `runAnalysis`, `bkit stats`, or `pnpm harvest`","source":".bkit/core/engine/commands/analysis.ts:791","status":"OPEN"}
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index 3588c282a..8fef0577a 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -3365,8 +3365,9 @@ export function renderReport(ledgerRows, names, now = Date.now(), logDirs = new
       : "";
   const outcomeKey = (o) => {
     const wf = o.by?.workflow ?? o.workflow;
-    if (o.ending === "failed" && o.time?.start != null) {
-      return `${normRepo(o)}\u0000${wf}\u0000failed\u0000${o.time.start}`;
+    if (o.ending === "failed") {
+      const id = o.time?.start ?? (o.run?.parentSha || undefined);
+      return id !== undefined ? `${normRepo(o)}\u0000${wf}\u0000failed\u0000${id}` : null;
     }
     return o.run?.parentSha ? `${wf}\u0000${o.run.parentSha}` : null;
   };
@@ -3898,9 +3899,9 @@ export function runCheck(rows) {
   const of = (fp) =>
     byRepo.get(fp) ?? byRepo.set(fp, { both: 0, outcomeOnly: [], runOnly: [] }).get(fp);
   const checkKey = (fp, row) => {
-    if (row.ending === "failed" && row.time?.start != null) {
+    if (row.ending === "failed") {
       const wf = row.by?.workflow ?? row.workflow ?? "";
-      return `${fp}\u0000${wf}\u0000failed\u0000${row.time.start}`;
+      return `${fp}\u0000${wf}\u0000failed\u0000${row.time?.start ?? row.run.parentSha}`;
     }
     return `${fp}\u0000${row.run.parentSha}`;
   };
diff --git a/scripts/harvest/bkit-harvest.test.mjs b/scripts/harvest/bkit-harvest.test.mjs
index 5f9ddc330..e4a0f7976 100644
--- a/scripts/harvest/bkit-harvest.test.mjs
+++ b/scripts/harvest/bkit-harvest.test.mjs
@@ -4089,5 +4089,86 @@ await test("runRows isolates Object.prototype from __proto__ and constructor ste
   }
 });
 
+await test("runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha", () => {
+  const fp = repoFp("acme/null-time");
+  const fid = fingerprint("acme/null-time:952-null-time");
+  const issue = issueFp("acme/null-time", 952);
+  const sha = "d".repeat(40);
+
+  const doneOutcome = {
+    schema: SCHEMA,
+    ts: ms(25),
+    kind: "outcome",
+    repo: fp,
+    bkit: { version: "6.3.0" },
+    by: { workflow: "build", step: "build-close-workflow" },
+    summary: "Closed build run.",
+    run: { parentSha: sha },
+    time: { start: ms(0), end: ms(20), totalMinutes: 20 },
+    ending: "done",
+    plan: { total: { tasks: 7 } },
+    ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+  };
+  const failedNullTimeOutcome = {
+    schema: SCHEMA,
+    ts: ms(35),
+    kind: "outcome",
+    repo: fp,
+    bkit: { version: "6.3.0" },
+    by: { workflow: "build", step: "build-fail" },
+    summary: "Pre-start failed build attempt.",
+    run: { parentSha: sha },
+    time: null,
+    ending: "failed",
+    cause: "step-error",
+    plan: { total: { tasks: 1 } },
+    ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+  };
+  const doneRun = {
+    schema: SCHEMA,
+    ts: ms(20),
+    kind: "run",
+    key: `${fid}:build:${ms(0)}`,
+    repo: fp,
+    bkit: { version: "6.3.0" },
+    by: { workflow: "build", step: "scan" },
+    summary: "Closed build run.",
+    run: { fid, issue, n: 1, parentSha: sha, parentShas: [sha] },
+    time: {
+      start: ms(0),
+      end: ms(20),
+      totalMinutes: 20,
+      activeMinutes: null,
+      activeFrom: null,
+      lastActivity: ms(20),
+    },
+    ending: "done",
+    ci: [],
+    steps: { total: { n: 0, totalMinutes: 0, activeMinutes: null }, byStep: {} },
+    owner: { waitBeforeMinutes: null, total: { stops: 0, minutes: 0 }, stops: [] },
+    usage: null,
+    scan: { rows: 2, afterEnd: 0, settled: true },
+  };
+
+  const checked = runCheck([doneOutcome, failedNullTimeOutcome, doneRun]).get(fp);
+  assert.equal(checked.both, 1);
+  assert.equal(checked.outcomeOnly.length, 1);
+  assert.equal(checked.outcomeOnly[0].ending, "failed");
+  assert.equal(checked.outcomeOnly[0].time, null);
+  assert.deepEqual(checked.runOnly, []);
+
+  const names = new Map([
+    [fp, "null-time"],
+    [issue, "null-time#952"],
+    [fid, "952-null-time"],
+  ]);
+  const md = renderReport(
+    [...readLedger(statsFile), doneOutcome, failedNullTimeOutcome, doneRun],
+    names,
+    T0 + DAY,
+  );
+  assert.match(md, /\| null-time#952 \| 952-null-time \| build \| 0 \| - \| - \| - \| 20 \| - \| 7 \|/);
+});
+
 fs.rmSync(tmp, { recursive: true, force: true });
 endRoot();
