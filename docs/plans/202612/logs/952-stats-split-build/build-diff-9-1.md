diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index 1ccb59727..ed9bc082e 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -16,6 +16,7 @@ import {
   computeElapsedStats,
   computeRegression,
   computeRunFigures,
+  computeTestsLockBusy,
   computeVersionCompliance,
   newFailuresThisRun,
   runAnalysis,
@@ -1504,4 +1505,70 @@ describe("computeRunFigures — failed-run aggregation", () => {
     expect(failedSplit).toMatchObject({ runs: 0, idleMeasuredRuns: 0 });
     expect(failedBusy).toMatchObject({ runs: 1, heldMinutes: 5 });
   });
+
+  it("computeTestsLockBusy ignores non-positive slots and keeps queueingStartsAtBuilds consistent with adviceLine when activeWindowMinutes is zero", () => {
+    const T0 = 1_700_000_000_000;
+    const min = 60_000;
+
+    const makeRow = (
+      idx: number,
+      slots: number | null,
+      heldMinutes: number,
+      activeSpans: Array<[number, number]>,
+    ): OutcomeRow => ({
+      schema: 3,
+      ts: T0 + idx * 10 * min,
+      kind: "outcome",
+      repo: "cbartens/bkit",
+      bkit: { version: "6.3.0" },
+      by: { workflow: "build", step: "build-close-workflow" },
+      summary: `Build lock case #${idx}.`,
+      run: { parentSha: `${idx}`.repeat(40).slice(0, 40) },
+      time: {
+        start: T0 + (idx - 1) * 10 * min,
+        end: T0 + idx * 10 * min,
+        totalMinutes: 10,
+        split: {
+          agentWork: 10 - heldMinutes,
+          tests: heldMinutes,
+          lockWait: 0,
+          ownerWait: 0,
+          idle: 0,
+        },
+        activeSpans,
+      },
+      ending: "done",
+      testsLock: { slots, heldMinutes, waitMinutes: 0, giveUps: 0 },
+      ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+    });
+
+    // Later rows with slots: 0 or slots: -1 must not overwrite an earlier valid slots: 2.
+    const nonPositiveSlots = computeTestsLockBusy([
+      makeRow(1, 2, 4, [[T0, T0 + 10 * min]]),
+      makeRow(2, 0, 4, [[T0 + 10 * min, T0 + 20 * min]]),
+      makeRow(3, -1, 2, [[T0 + 20 * min, T0 + 30 * min]]),
+    ]);
+    expect(nonPositiveSlots.slots).toBe(2);
+    expect(nonPositiveSlots.activeWindowMinutes).toBe(30);
+    expect(nonPositiveSlots.heldMinutes).toBe(10);
+    expect(nonPositiveSlots.busyShare).toBeCloseTo(10 / 60, 5);
+    expect(nonPositiveSlots.queueingStartsAtBuilds).toBe(6);
+    expect(nonPositiveSlots.adviceLine).toMatch(/queueing starts at about 6 concurrent builds/i);
+
+    // activeWindowMinutes === 0 with heldMinutes > 0 must not claim "No tests-lock hold time recorded"
+    // or return a non-null queueingStartsAtBuilds alongside an "unavailable" adviceLine.
+    const zeroWindow = computeTestsLockBusy([makeRow(1, 2, 4, [])]);
+    expect(zeroWindow.slots).toBe(2);
+    expect(zeroWindow.activeWindowMinutes).toBe(0);
+    expect(zeroWindow.heldMinutes).toBe(4);
+    expect(zeroWindow.busyShare).toBeNull();
+    expect(zeroWindow.adviceLine).not.toMatch(/No tests-lock hold time recorded/i);
+    expect(zeroWindow.adviceLine).not.toMatch(/NaN|Infinity/);
+    const claimsUnavailable = /unavailable/i.test(zeroWindow.adviceLine);
+    expect(zeroWindow.queueingStartsAtBuilds === null).toBe(claimsUnavailable);
+    expect([null, 5]).toContain(zeroWindow.queueingStartsAtBuilds);
+    expect(/queueing starts at about 5 concurrent builds/i.test(zeroWindow.adviceLine)).toBe(
+      zeroWindow.queueingStartsAtBuilds === 5,
+    );
+  });
 });
diff --git a/.bkit/core/engine/commands/analysis.ts b/.bkit/core/engine/commands/analysis.ts
index 01103e30c..8c266e1f6 100644
--- a/.bkit/core/engine/commands/analysis.ts
+++ b/.bkit/core/engine/commands/analysis.ts
@@ -849,7 +849,7 @@ export function computeTestsLockBusy(rows: OutcomeRow[]): TestsLockBusyStats {
     const lock = r.testsLock!;
     const time = r.time!;
     const split = time.split!;
-    if (typeof lock.slots === "number" && Number.isInteger(lock.slots)) {
+    if (typeof lock.slots === "number" && Number.isInteger(lock.slots) && lock.slots >= 1) {
       slots = lock.slots;
     }
     heldMinutes += lock.heldMinutes;
@@ -896,7 +896,7 @@ export function computeTestsLockBusy(rows: OutcomeRow[]): TestsLockBusyStats {
   let adviceLine: string;
   if (slots === null || slots <= 0) {
     adviceLine = "Tests-lock slot count is unrecorded; concurrency threshold unavailable.";
-  } else if (activeWindowMinutes <= 0 || testShare <= 0 || queueingStartsAtBuilds === null) {
+  } else if (testShare <= 0 || queueingStartsAtBuilds === null) {
     adviceLine = "No tests-lock hold time recorded; concurrency threshold unavailable.";
   } else {
     const slotWord = slots === 1 ? "slot" : "slots";
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index b77f7de78..eb649e86e 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -4002,4 +4002,39 @@ describe("failed outcome rows", () => {
     });
     expect(validate(badTestsLock).ok).toBe(false);
   });
+
+  it("validate rejects outcome testsLock.slots equal to 0", () => {
+    const start = 1_700_000_000_000;
+    const end = start + 20 * 60_000;
+
+    const zeroSlots = outcomeEvent({
+      summary: "Build run with zero testsLock.slots.",
+      time: { start, end, totalMinutes: 20 },
+      testsLock: { slots: 0, heldMinutes: 4, waitMinutes: 1, giveUps: 0 },
+    });
+    const zeroResult = validate(zeroSlots);
+    expect(zeroResult.ok).toBe(false);
+    expect(zeroResult.reason).toMatch(/testsLock\.slots/i);
+
+    const negativeSlots = outcomeEvent({
+      summary: "Build run with negative testsLock.slots.",
+      time: { start, end, totalMinutes: 20 },
+      testsLock: { slots: -1, heldMinutes: 4, waitMinutes: 1, giveUps: 0 },
+    });
+    expect(validate(negativeSlots).ok).toBe(false);
+
+    const positiveSlots = outcomeEvent({
+      summary: "Build run with positive testsLock.slots.",
+      time: { start, end, totalMinutes: 20 },
+      testsLock: { slots: 1, heldMinutes: 4, waitMinutes: 1, giveUps: 0 },
+    });
+    expect(validate(positiveSlots)).toEqual({ ok: true });
+
+    const nullSlots = outcomeEvent({
+      summary: "Build run with null testsLock.slots.",
+      time: { start, end, totalMinutes: 20 },
+      testsLock: { slots: null, heldMinutes: 4, waitMinutes: 1, giveUps: 0 },
+    });
+    expect(validate(nullSlots)).toEqual({ ok: true });
+  });
 });
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 88350fd68..c959054e7 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -1776,6 +1776,10 @@ function isNonNegInt(v: unknown): v is number {
   return typeof v === "number" && Number.isInteger(v) && v >= 0;
 }
 
+function isPosInt(v: unknown): v is number {
+  return typeof v === "number" && Number.isInteger(v) && v >= 1;
+}
+
 export function compactionBoundsProblem(
   label: string,
   obj: Record<string, unknown>,
@@ -2197,10 +2201,10 @@ export function validate(event: unknown): ValidationResult {
       if (!isObj(testsLock)) {
         return { ok: false, reason: "outcome testsLock must be an object" };
       }
-      if (testsLock["slots"] !== null && !isNonNegInt(testsLock["slots"])) {
+      if (testsLock["slots"] !== null && !isPosInt(testsLock["slots"])) {
         return {
           ok: false,
-          reason: "outcome testsLock.slots must be a non-negative integer or null",
+          reason: "outcome testsLock.slots must be a positive integer or null",
         };
       }
       if (!isNonNegFinite(testsLock["heldMinutes"])) {
diff --git a/dist/commands/analysis.js b/dist/commands/analysis.js
index e265787a2..6affacaca 100644
--- a/dist/commands/analysis.js
+++ b/dist/commands/analysis.js
@@ -532,7 +532,7 @@ export function computeTestsLockBusy(rows) {
         const lock = r.testsLock;
         const time = r.time;
         const split = time.split;
-        if (typeof lock.slots === "number" && Number.isInteger(lock.slots)) {
+        if (typeof lock.slots === "number" && Number.isInteger(lock.slots) && lock.slots >= 1) {
             slots = lock.slots;
         }
         heldMinutes += lock.heldMinutes;
@@ -573,7 +573,7 @@ export function computeTestsLockBusy(rows) {
     if (slots === null || slots <= 0) {
         adviceLine = "Tests-lock slot count is unrecorded; concurrency threshold unavailable.";
     }
-    else if (activeWindowMinutes <= 0 || testShare <= 0 || queueingStartsAtBuilds === null) {
+    else if (testShare <= 0 || queueingStartsAtBuilds === null) {
         adviceLine = "No tests-lock hold time recorded; concurrency threshold unavailable.";
     }
     else {
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index faddcb4d2..a0ada58a8 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -1017,6 +1017,9 @@ export function totalsProblem(row) {
 function isNonNegInt(v) {
     return typeof v === "number" && Number.isInteger(v) && v >= 0;
 }
+function isPosInt(v) {
+    return typeof v === "number" && Number.isInteger(v) && v >= 1;
+}
 export function compactionBoundsProblem(label, obj) {
     const comp = obj["compactions"];
     const rereads = obj["compactionRulesRereads"];
@@ -1427,10 +1430,10 @@ export function validate(event) {
             if (!isObj(testsLock)) {
                 return { ok: false, reason: "outcome testsLock must be an object" };
             }
-            if (testsLock["slots"] !== null && !isNonNegInt(testsLock["slots"])) {
+            if (testsLock["slots"] !== null && !isPosInt(testsLock["slots"])) {
                 return {
                     ok: false,
-                    reason: "outcome testsLock.slots must be a non-negative integer or null",
+                    reason: "outcome testsLock.slots must be a positive integer or null",
                 };
             }
             if (!isNonNegFinite(testsLock["heldMinutes"])) {
