diff --git a/.bkit/core/engine/commands/workflow/junit.test.ts b/.bkit/core/engine/commands/workflow/junit.test.ts
index de129b3e6..890dd2d01 100644
--- a/.bkit/core/engine/commands/workflow/junit.test.ts
+++ b/.bkit/core/engine/commands/workflow/junit.test.ts
@@ -12,6 +12,7 @@ import {
   logEnv,
   parseJunit,
   reportFailures,
+  resolveSpanTestMs,
   runGateUnderLock,
   underTestsLock,
 } from "./junit";
@@ -304,6 +305,29 @@ describe("underTestsLock", () => {
     expect(appendTestSpan(cwd, { ...baseSpan, file: "dir-link/via-dir/escape.jsonl" })).toBeNull();
     expect(fs.existsSync(viaDirNested)).toBe(false);
   });
+
+  it("resolveSpanTestMs zeroes gave-up and refused runs and preserves heldMs or lock-free duration", () => {
+    expect(
+      resolveSpanTestMs(
+        { lock: "tests", outcome: "gave-up", holder: "other", waitMs: 3200, slots: 2 },
+        3250,
+        3200,
+      ),
+    ).toBe(0);
+    expect(resolveSpanTestMs({ lock: "tests", outcome: "refused", holder: "" }, 45, 0)).toBe(0);
+    expect(
+      resolveSpanTestMs(
+        { lock: "tests", outcome: "acquired", holder: "", waitMs: 1400, heldMs: 250, slots: 2 },
+        1700,
+        1400,
+      ),
+    ).toBe(250);
+    expect(
+      resolveSpanTestMs({ lock: "tests", outcome: "acquired", holder: "", waitMs: 400 }, 950, 400),
+    ).toBe(550);
+    expect(resolveSpanTestMs(null, 620, 0)).toBe(620);
+    expect(resolveSpanTestMs(null, 620, 0, true)).toBe(0);
+  });
 });
 
 describe("JUnit report symlink containment", () => {
diff --git a/.bkit/core/engine/commands/workflow/junit.ts b/.bkit/core/engine/commands/workflow/junit.ts
index 8fed67932..09a9d6168 100644
--- a/.bkit/core/engine/commands/workflow/junit.ts
+++ b/.bkit/core/engine/commands/workflow/junit.ts
@@ -137,6 +137,20 @@ export interface TestSpanInput {
   slots: number | null;
 }
 
+/**
+ * Compute `testMs` for a `test-span` row: 0 when the lock gave up or refused (no test ran),
+ * else `status.heldMs` when recorded, falling back to `Math.max(0, durationMs - lockWaitMs)`.
+ */
+export function resolveSpanTestMs(
+  status: LockStatus | null | undefined,
+  durationMs: number,
+  lockWaitMs: number,
+  lockWait = false,
+): number {
+  if (lockWait || status?.outcome === "gave-up" || status?.outcome === "refused") return 0;
+  return status?.heldMs ?? Math.max(0, durationMs - lockWaitMs);
+}
+
 /**
  * Append a `type: "test-span"` mark row to `status.jsonl`. Explicit `file` + `workflow` writes
  * unconditionally (matching `appendTestRun`); implicit callers resolve via `resolveActiveRun`
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index 9be75adbf..ab522082a 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -42,6 +42,7 @@ import {
   readFailureReports,
   reportFailures,
   resolvePreservingLeaf,
+  resolveSpanTestMs,
   appendTestSpan,
   runTestFile,
   type CapturedReportEntry,
@@ -711,6 +712,7 @@ function diagnoseFailures(
     startedAt: string;
     endedAt: string;
     testMs: number;
+    lockWaitMs: number;
     outcome: string;
     slots: number | null;
   }> = [];
@@ -725,7 +727,8 @@ function diagnoseFailures(
     diagSpans.push({
       startedAt: ran.startedAt,
       endedAt: ran.endedAt,
-      testMs: ran.durationMs,
+      testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
+      lockWaitMs: ran.lockWaitMs,
       outcome: ran.lockStatus?.outcome ?? "acquired",
       slots: ran.slots,
     });
@@ -797,7 +800,7 @@ function diagnoseFailures(
       startedAt: span.startedAt,
       endedAt: span.endedAt,
       testMs: span.testMs,
-      lockWaitMs: 0,
+      lockWaitMs: span.lockWaitMs,
       outcome: span.outcome,
       slots: span.slots,
     });
@@ -1036,8 +1039,8 @@ export const testsBaseVerb: VerbSpec = {
           step: "tests-base",
           startedAt: ran.startedAt,
           endedAt: ran.endedAt,
-          testMs: ran.durationMs,
-          lockWaitMs: 0,
+          testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
+          lockWaitMs: ran.lockWaitMs,
           outcome: ran.lockStatus?.outcome ?? "acquired",
           slots: ran.slots,
         });
diff --git a/.bkit/core/engine/commands/workflow/tests-changed.ts b/.bkit/core/engine/commands/workflow/tests-changed.ts
index 1cdd4e6b1..6d9812110 100644
--- a/.bkit/core/engine/commands/workflow/tests-changed.ts
+++ b/.bkit/core/engine/commands/workflow/tests-changed.ts
@@ -25,7 +25,7 @@ import {
 } from "../lib.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
-import { appendTestSpan, runGateUnderLock } from "./junit.js";
+import { appendTestSpan, resolveSpanTestMs, runGateUnderLock } from "./junit.js";
 import { readRecord } from "./ledgers.js";
 import { branchFid, stepBase, stepRun } from "./step-base.js";
 import { activeRunStart } from "./counters.js";
@@ -488,9 +488,7 @@ export const testsChangedVerb: VerbSpec = {
     const couldNotRun = lockExit === "could-not-run" || COULD_NOT_RUN_EXIT_CODES.has(exitCode);
     const lockWait = lockExit === "lock-wait";
     const spanLockWaitMs = run.lockWaitMs;
-    const spanTestMs = lockWait
-      ? 0
-      : (lockStatus?.heldMs ?? Math.max(0, run.durationMs - spanLockWaitMs));
+    const spanTestMs = resolveSpanTestMs(lockStatus, run.durationMs, spanLockWaitMs, lockWait);
     appendTestSpan(top, {
       fid: branchFid(top),
       step: "tests-changed",
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 9f71d1a85..4e3f0fc66 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -6550,6 +6550,92 @@ describe("bkit tests red / green", () => {
     expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-same-second-failed.md"))).toBe(false);
     expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(failedSnapshot);
   });
+
+  it("tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal", async () => {
+    const lockBin = tmp("bkit-tests-lock-bin-");
+    fs.writeFileSync(
+      path.join(lockBin, PACKAGE_RUNNER),
+      "#!/bin/sh\n" +
+        'if [ -n "$FAKE_LOCK_STATUS" ] && [ -n "$LOCAL_STACK_LOCK_STATUS_FILE" ]; then printf "%s" "$FAKE_LOCK_STATUS" > "$LOCAL_STACK_LOCK_STATUS_FILE"; fi\n' +
+        'if [ -n "$FAKE_DELAY_S" ]; then sleep "$FAKE_DELAY_S"; fi\n' +
+        'if [ -n "$BKIT_TEST_REPORT" ] && [ -n "$FAKE_JUNIT" ]; then printf "%s" "$FAKE_JUNIT" > "$BKIT_TEST_REPORT"; fi\n' +
+        'exit "${FAKE_EXIT:-0}"\n',
+      { mode: 0o755 },
+    );
+    vi.stubEnv("PATH", `${lockBin}:${process.env.PATH}`);
+
+    const testSpans = () => rows().filter((r) => r.type === "test-span");
+
+    // 1. tests red hits a tests-lock give-up (exit 75, wait_ms=3200, slots=2, no held_ms).
+    vi.stubEnv(
+      "FAKE_LOCK_STATUS",
+      "lock=tests\noutcome=gave-up\nholder=another agent — /tmp/holder (pid 123, since 12:00:00)\nwait_ms=3200\nslots=2\n",
+    );
+    vi.stubEnv("FAKE_DELAY_S", "0.02");
+    vi.stubEnv("FAKE_JUNIT", undefined);
+    vi.stubEnv("FAKE_EXIT", "75");
+    await red([], "logs/build-tests-red-lock-giveup.md");
+
+    // 2. tests red hits a legacy 3-line tests-lock refusal (exit 73, no wait_ms/held_ms/slots).
+    vi.stubEnv("FAKE_LOCK_STATUS", "lock=tests\noutcome=refused\nholder=\n");
+    vi.stubEnv("FAKE_DELAY_S", "0.02");
+    vi.stubEnv("FAKE_JUNIT", undefined);
+    vi.stubEnv("FAKE_EXIT", "73");
+    await red([], "logs/build-tests-red-lock-refused.md");
+
+    // 3. tests red waits for the tests lock, then acquires it and proves the red test.
+    vi.stubEnv(
+      "FAKE_LOCK_STATUS",
+      "lock=tests\noutcome=acquired\nholder=\nwait_ms=1400\nheld_ms=250\nslots=2\n",
+    );
+    vi.stubEnv("FAKE_DELAY_S", undefined);
+    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
+    vi.stubEnv("FAKE_EXIT", "1");
+    expect((await red([], "logs/build-tests-red-lock-acquired.md")).code).toBe(0);
+
+    // 4. tests green hits a tests-lock give-up (exit 75, wait_ms=2700, slots=2, no held_ms).
+    vi.stubEnv(
+      "FAKE_LOCK_STATUS",
+      "lock=tests\noutcome=gave-up\nholder=another agent — /tmp/holder (pid 123, since 12:00:00)\nwait_ms=2700\nslots=2\n",
+    );
+    vi.stubEnv("FAKE_DELAY_S", "0.02");
+    vi.stubEnv("FAKE_JUNIT", undefined);
+    vi.stubEnv("FAKE_EXIT", "75");
+    await green();
+
+    // 5. tests green hits a legacy 3-line tests-lock refusal (exit 73, no wait_ms/held_ms/slots).
+    vi.stubEnv("FAKE_LOCK_STATUS", "lock=tests\noutcome=refused\nholder=\n");
+    vi.stubEnv("FAKE_DELAY_S", "0.02");
+    vi.stubEnv("FAKE_JUNIT", undefined);
+    vi.stubEnv("FAKE_EXIT", "73");
+    await green();
+
+    // 6. tests green waits for the tests lock, then acquires it and passes.
+    vi.stubEnv(
+      "FAKE_LOCK_STATUS",
+      "lock=tests\noutcome=acquired\nholder=\nwait_ms=900\nheld_ms=180\nslots=2\n",
+    );
+    vi.stubEnv("FAKE_DELAY_S", undefined);
+    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
+    vi.stubEnv("FAKE_EXIT", "0");
+    expect((await green()).code).toBe(0);
+
+    const spans = testSpans().map((s) => ({
+      step: s.step,
+      outcome: s.outcome,
+      lockWaitMs: s.lockWaitMs,
+      testMs: s.testMs,
+      slots: s.slots,
+    }));
+    expect(spans).toEqual([
+      { step: "tests-red", outcome: "gave-up", lockWaitMs: 3200, testMs: 0, slots: 2 },
+      { step: "tests-red", outcome: "refused", lockWaitMs: 0, testMs: 0, slots: null },
+      { step: "tests-red", outcome: "acquired", lockWaitMs: 1400, testMs: 250, slots: 2 },
+      { step: "tests-green", outcome: "gave-up", lockWaitMs: 2700, testMs: 0, slots: 2 },
+      { step: "tests-green", outcome: "refused", lockWaitMs: 0, testMs: 0, slots: null },
+      { step: "tests-green", outcome: "acquired", lockWaitMs: 900, testMs: 180, slots: 2 },
+    ]);
+  });
 });
 
 describe("bkit tests run — status lock and compatibility publication", () => {
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 4afdde53a..16f70ffc7 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -89,6 +89,7 @@ import {
   reportFailures,
   publishTargetProblem,
   resolvePreservingLeaf,
+  resolveSpanTestMs,
   appendTestSpan,
   runGateUnderLock,
   runTestFile,
@@ -3338,10 +3339,12 @@ export const testsCommand: CommandSpec = {
           const lockWait = lockExit === "lock-wait";
           const lockHolder = lockWait ? (lock.run?.status?.holder ?? null) : null;
           const spanLockWaitMs = lock.run?.lockWaitMs ?? 0;
-          const spanTestMs = lockWait
-            ? 0
-            : (lock.run?.status?.heldMs ??
-              Math.max(0, (lock.run?.durationMs ?? 0) - spanLockWaitMs));
+          const spanTestMs = resolveSpanTestMs(
+            lock.run?.status,
+            lock.run?.durationMs ?? 0,
+            spanLockWaitMs,
+            lockWait,
+          );
           const spanSlots = lock.run?.slots ?? null;
           const writeSpan = () => {
             if (lock.run === undefined) return;
@@ -3960,8 +3963,8 @@ export const testsCommand: CommandSpec = {
               step: "tests-red",
               startedAt: ran.startedAt,
               endedAt: ran.endedAt,
-              testMs: ran.durationMs,
-              lockWaitMs: 0,
+              testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
+              lockWaitMs: ran.lockWaitMs,
               outcome: ran.lockStatus?.outcome ?? "acquired",
               slots: ran.slots,
             });
@@ -4205,8 +4208,8 @@ export const testsCommand: CommandSpec = {
             step: "tests-green",
             startedAt: ran.startedAt,
             endedAt: ran.endedAt,
-            testMs: ran.durationMs,
-            lockWaitMs: 0,
+            testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
+            lockWaitMs: ran.lockWaitMs,
             outcome: ran.lockStatus?.outcome ?? "acquired",
             slots: ran.slots,
           });
diff --git a/dist/commands/workflow/junit.js b/dist/commands/workflow/junit.js
index 5dcae2a97..9a635f5c9 100644
--- a/dist/commands/workflow/junit.js
+++ b/dist/commands/workflow/junit.js
@@ -82,6 +82,15 @@ export function underTestsLock(run, forwardStatusTo) {
         slots,
     };
 }
+/**
+ * Compute `testMs` for a `test-span` row: 0 when the lock gave up or refused (no test ran),
+ * else `status.heldMs` when recorded, falling back to `Math.max(0, durationMs - lockWaitMs)`.
+ */
+export function resolveSpanTestMs(status, durationMs, lockWaitMs, lockWait = false) {
+    if (lockWait || status?.outcome === "gave-up" || status?.outcome === "refused")
+        return 0;
+    return status?.heldMs ?? Math.max(0, durationMs - lockWaitMs);
+}
 /**
  * Append a `type: "test-span"` mark row to `status.jsonl`. Explicit `file` + `workflow` writes
  * unconditionally (matching `appendTestRun`); implicit callers resolve via `resolveActiveRun`
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 906ad3116..b287b1071 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -20,7 +20,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { withCleanup } from "../ci/ci.js";
 import { dropLandTree } from "../land.js";
 import { classifyLockOutcome, CommandError, EXIT, git, mainCheckoutRoot, outboxRoot, runGh, runGit, } from "../lib.js";
-import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, publishTargetProblem, readFailureReports, reportFailures, resolvePreservingLeaf, appendTestSpan, runTestFile, } from "./junit.js";
+import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, publishTargetProblem, readFailureReports, reportFailures, resolvePreservingLeaf, resolveSpanTestMs, appendTestSpan, runTestFile, } from "./junit.js";
 import { resolveOwnerRepo } from "./repo.js";
 import { latestRuntimeRow } from "./runtime.js";
 import { changedBetween } from "./tests-changed.js";
@@ -568,7 +568,8 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
         diagSpans.push({
             startedAt: ran.startedAt,
             endedAt: ran.endedAt,
-            testMs: ran.durationMs,
+            testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
+            lockWaitMs: ran.lockWaitMs,
             outcome: ran.lockStatus?.outcome ?? "acquired",
             slots: ran.slots,
         });
@@ -638,7 +639,7 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
             startedAt: span.startedAt,
             endedAt: span.endedAt,
             testMs: span.testMs,
-            lockWaitMs: 0,
+            lockWaitMs: span.lockWaitMs,
             outcome: span.outcome,
             slots: span.slots,
         });
@@ -840,8 +841,8 @@ export const testsBaseVerb = {
                     step: "tests-base",
                     startedAt: ran.startedAt,
                     endedAt: ran.endedAt,
-                    testMs: ran.durationMs,
-                    lockWaitMs: 0,
+                    testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
+                    lockWaitMs: ran.lockWaitMs,
                     outcome: ran.lockStatus?.outcome ?? "acquired",
                     slots: ran.slots,
                 });
diff --git a/dist/commands/workflow/tests-changed.js b/dist/commands/workflow/tests-changed.js
index 28de114e7..a0d74f9d9 100644
--- a/dist/commands/workflow/tests-changed.js
+++ b/dist/commands/workflow/tests-changed.js
@@ -14,7 +14,7 @@ import { HELPER_WHO_FLAG, helperGateWho } from "./tests-jump.js";
 import { CommandError, EXIT, git, OUTPUT_LIMIT, resolveActiveRun, runGit, wholeNumber, } from "../lib.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
-import { appendTestSpan, runGateUnderLock } from "./junit.js";
+import { appendTestSpan, resolveSpanTestMs, runGateUnderLock } from "./junit.js";
 import { readRecord } from "./ledgers.js";
 import { branchFid, stepBase, stepRun } from "./step-base.js";
 import { activeRunStart } from "./counters.js";
@@ -435,9 +435,7 @@ export const testsChangedVerb = {
         const couldNotRun = lockExit === "could-not-run" || COULD_NOT_RUN_EXIT_CODES.has(exitCode);
         const lockWait = lockExit === "lock-wait";
         const spanLockWaitMs = run.lockWaitMs;
-        const spanTestMs = lockWait
-            ? 0
-            : (lockStatus?.heldMs ?? Math.max(0, run.durationMs - spanLockWaitMs));
+        const spanTestMs = resolveSpanTestMs(lockStatus, run.durationMs, spanLockWaitMs, lockWait);
         appendTestSpan(top, {
             fid: branchFid(top),
             step: "tests-changed",
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 62b1cad1d..f60d00d33 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -36,7 +36,7 @@ import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEn
 import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import { resolveGroupStartSha } from "./open-decision.js";
-import { FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, publishTargetProblem, resolvePreservingLeaf, appendTestSpan, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
+import { FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, publishTargetProblem, resolvePreservingLeaf, resolveSpanTestMs, appendTestSpan, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
 import { clampFile } from "./context.js";
 import { minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runWithReceipt } from "../ci/push-gate.js";
@@ -2562,10 +2562,7 @@ export const testsCommand = {
                     const lockWait = lockExit === "lock-wait";
                     const lockHolder = lockWait ? (lock.run?.status?.holder ?? null) : null;
                     const spanLockWaitMs = lock.run?.lockWaitMs ?? 0;
-                    const spanTestMs = lockWait
-                        ? 0
-                        : (lock.run?.status?.heldMs ??
-                            Math.max(0, (lock.run?.durationMs ?? 0) - spanLockWaitMs));
+                    const spanTestMs = resolveSpanTestMs(lock.run?.status, lock.run?.durationMs ?? 0, spanLockWaitMs, lockWait);
                     const spanSlots = lock.run?.slots ?? null;
                     const writeSpan = () => {
                         if (lock.run === undefined)
@@ -3144,8 +3141,8 @@ export const testsCommand = {
                             step: "tests-red",
                             startedAt: ran.startedAt,
                             endedAt: ran.endedAt,
-                            testMs: ran.durationMs,
-                            lockWaitMs: 0,
+                            testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
+                            lockWaitMs: ran.lockWaitMs,
                             outcome: ran.lockStatus?.outcome ?? "acquired",
                             slots: ran.slots,
                         });
@@ -3369,8 +3366,8 @@ export const testsCommand = {
                         step: "tests-green",
                         startedAt: ran.startedAt,
                         endedAt: ran.endedAt,
-                        testMs: ran.durationMs,
-                        lockWaitMs: 0,
+                        testMs: resolveSpanTestMs(ran.lockStatus, ran.durationMs, ran.lockWaitMs),
+                        lockWaitMs: ran.lockWaitMs,
                         outcome: ran.lockStatus?.outcome ?? "acquired",
                         slots: ran.slots,
                     });
