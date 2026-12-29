diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index da5942051..1ccb59727 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -1191,6 +1191,89 @@ function rankedEntries(value: unknown, keyField: string): Array<[string, number]
   return [];
 }
 
+function makeSplitBuildOutcome(
+  t0: number,
+  idx: number,
+  startMin: number,
+  endMin: number,
+  ending: "done" | "failed",
+  split?: {
+    agentWork: number;
+    tests: number;
+    lockWait: number;
+    ownerWait: number;
+    idle: number | null;
+  },
+  testsLock?: {
+    slots: number | null;
+    heldMinutes: number;
+    waitMinutes: number;
+    giveUps: number;
+  },
+) {
+  const min = 60_000;
+  return {
+    schema: 3,
+    ts: t0 + endMin * min + idx,
+    kind: "outcome",
+    repo: "cbartens/bkit",
+    bkit: { version: "6.3.0" },
+    by: { workflow: "build", step: ending === "failed" ? "build-fail" : "build-close-workflow" },
+    summary: `Build #${idx} ended ${ending}.`,
+    run: { parentSha: `${idx}`.repeat(40).slice(0, 40) },
+    time: {
+      start: t0 + startMin * min,
+      end: t0 + endMin * min,
+      totalMinutes: endMin - startMin,
+      ...(split ? { split, activeSpans: [[t0 + startMin * min, t0 + endMin * min]] } : {}),
+    },
+    ending,
+    ...(ending === "failed" ? { cause: "lock-failed" } : {}),
+    ...(testsLock ? { testsLock } : {}),
+    ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+  };
+}
+
+function makeGuardBuildOutcome(
+  t0: number,
+  idx: number,
+  ending: "done" | "failed",
+  slots: number | null,
+  heldMinutes: number,
+) {
+  const min = 60_000;
+  return {
+    schema: 3,
+    ts: t0 + idx * 10 * min,
+    kind: "outcome",
+    repo: "cbartens/bkit",
+    bkit: { version: "6.3.0" },
+    by: { workflow: "build", step: ending === "failed" ? "build-fail" : "build-close-workflow" },
+    summary: `Build guard #${idx}.`,
+    run: { parentSha: `${idx}`.repeat(40).slice(0, 40) },
+    time: {
+      start: t0 + (idx - 1) * 10 * min,
+      end: t0 + idx * 10 * min,
+      totalMinutes: 10,
+      split: {
+        agentWork: 10 - heldMinutes,
+        tests: heldMinutes,
+        lockWait: 0,
+        ownerWait: 0,
+        idle: null,
+      },
+      activeSpans: [[t0 + (idx - 1) * 10 * min, t0 + idx * 10 * min]],
+    },
+    ending,
+    ...(ending === "failed" ? { cause: "step-error" } : {}),
+    testsLock: { slots, heldMinutes, waitMinutes: 0, giveUps: 0 },
+    ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+  };
+}
+
+const adviceLineOf = (busy: Record<string, unknown> | undefined) =>
+  String(busy?.["adviceLine"] ?? "");
+
 describe("computeRunFigures — failed-run aggregation", () => {
   let tmpDir: string;
 
@@ -1283,4 +1366,142 @@ describe("computeRunFigures — failed-run aggregation", () => {
     expect(failLine).toContain("3");
     expect(failLine).toContain("5");
   });
+
+  it("computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice", () => {
+    const T0 = 1_700_000_000_000;
+    const statsPath = path.join(tmpDir, "stats-split.jsonl");
+    const rows = [
+      // 3 non-failed split builds (2 with numeric idle, 1 with idle: null)
+      makeSplitBuildOutcome(
+        T0,
+        1,
+        0,
+        20,
+        "done",
+        { agentWork: 10, tests: 5, lockWait: 1, ownerWait: 2, idle: 2 },
+        { slots: 2, heldMinutes: 5, waitMinutes: 1, giveUps: 0 },
+      ),
+      makeSplitBuildOutcome(
+        T0,
+        2,
+        10,
+        30,
+        "done",
+        { agentWork: 12, tests: 4, lockWait: 2, ownerWait: 0, idle: 2 },
+        { slots: 2, heldMinutes: 4, waitMinutes: 2, giveUps: 0 },
+      ),
+      makeSplitBuildOutcome(
+        T0,
+        3,
+        40,
+        60,
+        "done",
+        { agentWork: 14, tests: 6, lockWait: 0, ownerWait: 0, idle: null },
+        { slots: 2, heldMinutes: 6, waitMinutes: 0, giveUps: 0 },
+      ),
+      // Older unsplit build row: excluded from both buildTimeSplit and testsLockBusy.
+      makeSplitBuildOutcome(T0, 4, 70, 90, "done"),
+      // Failed split build: excluded from buildTimeSplit, INCLUDED in testsLockBusy.
+      makeSplitBuildOutcome(
+        T0,
+        5,
+        50,
+        60,
+        "failed",
+        { agentWork: 2, tests: 5, lockWait: 3, ownerWait: 0, idle: 0 },
+        { slots: 2, heldMinutes: 5, waitMinutes: 3, giveUps: 1 },
+      ),
+    ];
+    fs.writeFileSync(statsPath, rows.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf-8");
+
+    const report = runAnalysis([statsPath]);
+    const split = Reflect.get(report.runs.workflow, "buildTimeSplit") as
+      Record<string, unknown> | undefined;
+    expect(split).toBeDefined();
+    expect(split).toMatchObject({
+      runs: 3,
+      idleMeasuredRuns: 2,
+      agentWork: { p50: 12, p90: 14 },
+      tests: { p50: 5, p90: 6 },
+      lockWait: { p50: 1, p90: 2 },
+      ownerWait: { p50: 0, p90: 2 },
+      idle: { p50: 2, p90: 2 },
+    });
+
+    const lockBusy = Reflect.get(report.runs.workflow, "testsLockBusy") as
+      Record<string, unknown> | undefined;
+    expect(lockBusy).toBeDefined();
+    expect(lockBusy).toMatchObject({
+      runs: 4,
+      slots: 2,
+      activeWindowMinutes: 50,
+      heldMinutes: 20,
+      queueMinutes: 6,
+      giveUps: 1,
+      peakConcurrentBuilds: 2,
+      queueingStartsAtBuilds: 5,
+    });
+    expect(lockBusy?.["busyShare"]).toBeCloseTo(0.2, 5);
+    expect(adviceLineOf(lockBusy)).toMatch(/queueing starts at about/i);
+    expect(adviceLineOf(lockBusy)).toContain("5");
+  });
+
+  it("guards testsLockBusy against null slots and zero testShare and scopes buildTimeSplit to non-failed runs", () => {
+    const T0 = 1_700_000_000_000;
+
+    // Case 1: slots === null
+    const nullSlotsPath = path.join(tmpDir, "null-slots.jsonl");
+    fs.writeFileSync(
+      nullSlotsPath,
+      JSON.stringify(makeGuardBuildOutcome(T0, 1, "done", null, 4)) + "\n",
+      "utf-8",
+    );
+    const nullSlotsReport = runAnalysis([nullSlotsPath]);
+    const nullSlotsBusy = Reflect.get(nullSlotsReport.runs.workflow, "testsLockBusy") as
+      Record<string, unknown> | undefined;
+    expect(nullSlotsBusy).toMatchObject({
+      runs: 1,
+      slots: null,
+      busyShare: null,
+      queueingStartsAtBuilds: null,
+    });
+    const nullAdvice = adviceLineOf(nullSlotsBusy);
+    expect(nullAdvice.length).toBeGreaterThan(0);
+    expect(nullAdvice).not.toMatch(/NaN|Infinity/);
+
+    // Case 2: testShare === 0 (heldMinutes === 0) with slots === 2
+    const zeroTestPath = path.join(tmpDir, "zero-test.jsonl");
+    fs.writeFileSync(
+      zeroTestPath,
+      JSON.stringify(makeGuardBuildOutcome(T0, 2, "done", 2, 0)) + "\n",
+      "utf-8",
+    );
+    const zeroTestReport = runAnalysis([zeroTestPath]);
+    const zeroTestBusy = Reflect.get(zeroTestReport.runs.workflow, "testsLockBusy") as
+      Record<string, unknown> | undefined;
+    expect(zeroTestBusy).toMatchObject({
+      runs: 1,
+      slots: 2,
+      busyShare: 0,
+      queueingStartsAtBuilds: null,
+    });
+    const zeroAdvice = adviceLineOf(zeroTestBusy);
+    expect(zeroAdvice.length).toBeGreaterThan(0);
+    expect(zeroAdvice).not.toMatch(/NaN|Infinity/);
+
+    // Case 3: only failed split build -> excluded from buildTimeSplit, included in testsLockBusy.
+    const failedOnlyPath = path.join(tmpDir, "failed-only.jsonl");
+    fs.writeFileSync(
+      failedOnlyPath,
+      JSON.stringify(makeGuardBuildOutcome(T0, 3, "failed", 2, 5)) + "\n",
+      "utf-8",
+    );
+    const failedOnlyReport = runAnalysis([failedOnlyPath]);
+    const failedSplit = Reflect.get(failedOnlyReport.runs.workflow, "buildTimeSplit") as
+      Record<string, unknown> | undefined;
+    const failedBusy = Reflect.get(failedOnlyReport.runs.workflow, "testsLockBusy") as
+      Record<string, unknown> | undefined;
+    expect(failedSplit).toMatchObject({ runs: 0, idleMeasuredRuns: 0 });
+    expect(failedBusy).toMatchObject({ runs: 1, heldMinutes: 5 });
+  });
 });
diff --git a/.bkit/core/engine/commands/analysis.ts b/.bkit/core/engine/commands/analysis.ts
index f06550b21..01103e30c 100644
--- a/.bkit/core/engine/commands/analysis.ts
+++ b/.bkit/core/engine/commands/analysis.ts
@@ -34,6 +34,7 @@ import {
   type TelemetryEnvelope,
   type TelemetryEvent,
 } from "../ledgers/telemetry.js";
+import { mergeSpans, type Span } from "./workflow/time-split.js";
 
 // ---------------------------------------------------------------------------
 // Types
@@ -742,6 +743,179 @@ export interface RunFigures {
   compactionRereads: CompactionRereadStats;
   /** Host, model and effort per run; empty when no outcome row carries `models`. */
   hosts: RunHost[];
+  /** Five-way build time split medians/p90s over non-failed build runs carrying `time.split`. */
+  buildTimeSplit: BuildTimeSplitStats;
+  /** Machine-level `tests` lock busy share and concurrency advice across split build runs (failed included). */
+  testsLockBusy: TestsLockBusyStats;
+}
+
+export type PercentilePair = {
+  p50: number | null;
+  p90: number | null;
+};
+
+export type BuildTimeSplitStats = {
+  runs: number;
+  idleMeasuredRuns: number;
+  agentWork: PercentilePair;
+  tests: PercentilePair;
+  lockWait: PercentilePair;
+  ownerWait: PercentilePair;
+  idle: PercentilePair;
+};
+
+export type TestsLockBusyStats = {
+  runs: number;
+  slots: number | null;
+  activeWindowMinutes: number;
+  heldMinutes: number;
+  busyShare: number | null;
+  queueMinutes: number;
+  giveUps: number;
+  peakConcurrentBuilds: number;
+  queueingStartsAtBuilds: number | null;
+  adviceLine: string;
+};
+
+function percentiles(values: number[]): PercentilePair {
+  if (values.length === 0) return { p50: null, p90: null };
+  const sorted = [...values].sort((a, b) => a - b);
+  const p50 = sorted[Math.floor(sorted.length / 2)]!;
+  const p90 = sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.9) - 1)]!;
+  return { p50, p90 };
+}
+
+/** Per-kind p50/p90 across non-failed `build` outcome rows that carry `time.split`. */
+export function computeBuildTimeSplit(rows: OutcomeRow[]): BuildTimeSplitStats {
+  const splitRows = rows.filter(
+    (r) => r.by?.workflow === "build" && r.ending !== "failed" && r.time?.split !== undefined,
+  );
+  const agentWork: number[] = [];
+  const tests: number[] = [];
+  const lockWait: number[] = [];
+  const ownerWait: number[] = [];
+  const idle: number[] = [];
+  for (const r of splitRows) {
+    const s = r.time!.split!;
+    agentWork.push(s.agentWork);
+    tests.push(s.tests);
+    lockWait.push(s.lockWait);
+    ownerWait.push(s.ownerWait);
+    if (typeof s.idle === "number") idle.push(s.idle);
+  }
+  return {
+    runs: splitRows.length,
+    idleMeasuredRuns: idle.length,
+    agentWork: percentiles(agentWork),
+    tests: percentiles(tests),
+    lockWait: percentiles(lockWait),
+    ownerWait: percentiles(ownerWait),
+    idle: percentiles(idle),
+  };
+}
+
+/** Machine-level `tests` lock busy share, queue time, peak concurrency and advice across all split build runs. */
+export function computeTestsLockBusy(rows: OutcomeRow[]): TestsLockBusyStats {
+  const splitBuilds = rows
+    .filter(
+      (r) => r.by?.workflow === "build" && r.time?.split !== undefined && r.testsLock !== undefined,
+    )
+    .sort((a, b) => a.ts - b.ts);
+
+  if (splitBuilds.length === 0) {
+    return {
+      runs: 0,
+      slots: null,
+      activeWindowMinutes: 0,
+      heldMinutes: 0,
+      busyShare: null,
+      queueMinutes: 0,
+      giveUps: 0,
+      peakConcurrentBuilds: 0,
+      queueingStartsAtBuilds: null,
+      adviceLine: "No split build runs with tests-lock timings recorded yet.",
+    };
+  }
+
+  let slots: number | null = null;
+  let heldMinutes = 0;
+  let queueMinutes = 0;
+  let giveUps = 0;
+  let workAndTests = 0;
+  const allSpans: Span[] = [];
+  const sweepEvents: Array<{ t: number; delta: number }> = [];
+
+  for (const r of splitBuilds) {
+    const lock = r.testsLock!;
+    const time = r.time!;
+    const split = time.split!;
+    if (typeof lock.slots === "number" && Number.isInteger(lock.slots)) {
+      slots = lock.slots;
+    }
+    heldMinutes += lock.heldMinutes;
+    queueMinutes += lock.waitMinutes;
+    giveUps += lock.giveUps;
+    workAndTests += split.agentWork + split.tests;
+
+    const runSpans: Span[] = Array.isArray(time.activeSpans)
+      ? time.activeSpans
+      : time.end > time.start
+        ? [[time.start, time.end]]
+        : [];
+    for (const [a, b] of mergeSpans(runSpans)) {
+      allSpans.push([a, b]);
+      sweepEvents.push({ t: a, delta: 1 }, { t: b, delta: -1 });
+    }
+  }
+
+  const mergedWindow = mergeSpans(allSpans);
+  const activeWindowMs = mergedWindow.reduce((sum, [a, b]) => sum + (b - a), 0);
+  const activeWindowMinutes = Math.round((activeWindowMs / 60_000) * 10) / 10;
+
+  sweepEvents.sort((a, b) => a.t - b.t || a.delta - b.delta);
+  let cur = 0;
+  let peakConcurrentBuilds = 0;
+  for (const ev of sweepEvents) {
+    cur += ev.delta;
+    if (cur > peakConcurrentBuilds) peakConcurrentBuilds = cur;
+  }
+
+  heldMinutes = Math.round(heldMinutes * 10) / 10;
+  queueMinutes = Math.round(queueMinutes * 10) / 10;
+
+  const busyShare =
+    activeWindowMinutes > 0 && slots !== null && slots > 0
+      ? heldMinutes / (activeWindowMinutes * slots)
+      : null;
+  const testShare = workAndTests > 0 ? heldMinutes / workAndTests : 0;
+  const queueingStartsAtBuilds =
+    slots !== null && slots > 0 && testShare > 0
+      ? Math.max(1, Math.floor(slots / testShare))
+      : null;
+
+  let adviceLine: string;
+  if (slots === null || slots <= 0) {
+    adviceLine = "Tests-lock slot count is unrecorded; concurrency threshold unavailable.";
+  } else if (activeWindowMinutes <= 0 || testShare <= 0 || queueingStartsAtBuilds === null) {
+    adviceLine = "No tests-lock hold time recorded; concurrency threshold unavailable.";
+  } else {
+    const slotWord = slots === 1 ? "slot" : "slots";
+    const buildWord = queueingStartsAtBuilds === 1 ? "build" : "builds";
+    adviceLine = `With ${slots} tests-lock ${slotWord} and tests taking ${(testShare * 100).toFixed(0)}% of build work+test time, queueing starts at about ${queueingStartsAtBuilds} concurrent ${buildWord}.`;
+  }
+
+  return {
+    runs: splitBuilds.length,
+    slots,
+    activeWindowMinutes,
+    heldMinutes,
+    busyShare,
+    queueMinutes,
+    giveUps,
+    peakConcurrentBuilds,
+    queueingStartsAtBuilds,
+    adviceLine,
+  };
 }
 
 export function computeRunFigures(
@@ -763,6 +937,8 @@ export function computeRunFigures(
     agentContext: computeAgentContext(outcomeRows),
     compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
     hosts: computeRunHosts(outcomeRows),
+    buildTimeSplit: computeBuildTimeSplit(completedRows),
+    testsLockBusy: computeTestsLockBusy(outcomeRows),
   };
 }
 
diff --git a/.bkit/core/engine/commands/conventions.test.ts b/.bkit/core/engine/commands/conventions.test.ts
index ad48167ef..09225fb9d 100644
--- a/.bkit/core/engine/commands/conventions.test.ts
+++ b/.bkit/core/engine/commands/conventions.test.ts
@@ -156,6 +156,8 @@ function commandSources(): string[] {
 const HELPER_SOURCES = new Set([
   // The measured blocks of a run's outcome row, shared by `workflows close` and `runs dispatch`.
   path.join("commands", "workflow", "run-facts.ts"),
+  // Pure five-way time split leaf, shared by `run-facts.ts`, `analysis.ts` and `scripts/harvest/bkit-harvest.mjs`.
+  path.join("commands", "workflow", "time-split.ts"),
   // The engine's tracker client, shared by every verb that reads or writes the issue.
   path.join("commands", "workflow", "tracker.ts"),
   // The summary `workflows summary` writes: verdict rules, next step, markdown.
diff --git a/.bkit/core/engine/commands/stats.test.ts b/.bkit/core/engine/commands/stats.test.ts
index e91ea6597..da64421b7 100644
--- a/.bkit/core/engine/commands/stats.test.ts
+++ b/.bkit/core/engine/commands/stats.test.ts
@@ -395,4 +395,53 @@ describe("bkit stats", () => {
     expect(chats).toContain("| Cause | Failed runs |");
     expect(chats).toContain("| step-error | 1 |");
   });
+
+  it("renders Build time split medians/p90s and Tests lock concurrency advice in .bkit/stats.md", () => {
+    const T0 = 1_700_000_000_000;
+    const MIN = 60_000;
+    fs.writeFileSync(
+      path.join(root, ".bkit", "stats.jsonl"),
+      [
+        row(T0 + 20 * MIN, "outcome", {
+          schema: 3,
+          summary: "Build run #1 with five-way split.",
+          run: { parentSha: "1".repeat(40) },
+          time: {
+            start: T0,
+            end: T0 + 20 * MIN,
+            totalMinutes: 20,
+            split: { agentWork: 10, tests: 5, lockWait: 1, ownerWait: 2, idle: 2 },
+            activeSpans: [[T0, T0 + 20 * MIN]],
+          },
+          ending: "done",
+          testsLock: { slots: 2, heldMinutes: 5, waitMinutes: 1, giveUps: 0 },
+          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+        }),
+        row(T0 + 50 * MIN, "outcome", {
+          schema: 3,
+          summary: "Build run #2 with unmeasured idle.",
+          run: { parentSha: "2".repeat(40) },
+          time: {
+            start: T0 + 30 * MIN,
+            end: T0 + 50 * MIN,
+            totalMinutes: 20,
+            split: { agentWork: 14, tests: 4, lockWait: 2, ownerWait: 0, idle: null },
+            activeSpans: [[T0 + 30 * MIN, T0 + 50 * MIN]],
+          },
+          ending: "done",
+          testsLock: { slots: 2, heldMinutes: 4, waitMinutes: 2, giveUps: 1 },
+          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+        }),
+      ].join("\n") + "\n",
+    );
+
+    const md = buildRepoStats(root);
+    const [, workflow] = md.split(/^## (?:Workflow runs|Direct chats \(`utility`\))$/m);
+
+    expect(workflow).toContain("### Build time split");
+    expect(workflow).toContain("| Kind | Median (min) | p90 (min) |");
+    expect(workflow).toContain("Idle measured on 1 of 2 split build runs");
+    expect(workflow).toContain("### Tests lock & concurrency");
+    expect(workflow).toMatch(/queueing starts at about/i);
+  });
 });
diff --git a/.bkit/core/engine/commands/stats.ts b/.bkit/core/engine/commands/stats.ts
index 8f468dc56..aa561595b 100644
--- a/.bkit/core/engine/commands/stats.ts
+++ b/.bkit/core/engine/commands/stats.ts
@@ -117,6 +117,57 @@ function runFigureSections(f: RunFigures, source: RowSource): string[] {
     );
   }
 
+  const split = f.buildTimeSplit;
+  if (split.runs > 0) {
+    const fmtMin = (v: number | null) => (v === null ? "—" : v.toFixed(1));
+    out.push("### Build time split", "");
+    out.push(
+      ...table(
+        ["Kind", "Median (min)", "p90 (min)"],
+        [
+          ["Agent work", fmtMin(split.agentWork.p50), fmtMin(split.agentWork.p90)],
+          ["Tests", fmtMin(split.tests.p50), fmtMin(split.tests.p90)],
+          ["Lock wait", fmtMin(split.lockWait.p50), fmtMin(split.lockWait.p90)],
+          ["Owner wait", fmtMin(split.ownerWait.p50), fmtMin(split.ownerWait.p90)],
+          ["Idle", fmtMin(split.idle.p50), fmtMin(split.idle.p90)],
+        ],
+      ),
+    );
+    out.push(`Idle measured on ${split.idleMeasuredRuns} of ${split.runs} split build runs.`, "");
+  }
+
+  const lock = f.testsLockBusy;
+  if (lock.runs > 0) {
+    out.push("### Tests lock & concurrency", "");
+    out.push(
+      ...table(
+        [
+          "Split builds",
+          "Slots",
+          "Active window (min)",
+          "Held (min)",
+          "Busy share",
+          "Queue (min)",
+          "Give-ups",
+          "Peak concurrent",
+        ],
+        [
+          [
+            lock.runs,
+            lock.slots ?? "—",
+            lock.activeWindowMinutes.toFixed(1),
+            lock.heldMinutes.toFixed(1),
+            lock.busyShare === null ? "—" : pct(lock.busyShare),
+            lock.queueMinutes.toFixed(1),
+            lock.giveUps,
+            lock.peakConcurrentBuilds,
+          ],
+        ],
+      ),
+    );
+    out.push(lock.adviceLine, "");
+  }
+
   out.push("### Change size vs failures", "");
   out.push(
     `A run counts as an error when it added failures. Dispatch-size threshold: ${regression.dispatchSizeThreshold} lines added.`,
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index bbc225253..9709e2040 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -17,6 +17,7 @@ import {
   buildBlock,
   chatFingerprint,
   ciEntry,
+  claudeChatTimestamps,
   claudeTranscripts,
   ciList,
   contextSource,
@@ -33,6 +34,7 @@ import {
   runLines,
   runStatusRows,
   stepsBlock,
+  testsLockBlock,
   timeBlock,
 } from "./run-facts";
 import { localLimit } from "../../../../../vitest.timeout-budget";
@@ -2485,3 +2487,233 @@ describe("modelsBlock", TIMEOUT, () => {
     expect(models).toEqual([entry("main", "codex", "gpt-5.5-codex", "high", null, "matched")]);
   });
 });
+
+describe("five-way time split helpers in run-facts", () => {
+  const MIN = 60_000;
+  const T0 = Date.parse("2026-12-01T10:00:00Z");
+  const isoAt = (min: number) => new Date(T0 + min * MIN).toISOString();
+
+  it("reads Claude main and subagent chat timestamps for idle and records null on other hosts", () => {
+    const SID = "11111111-2222-3333-4444-555555555555";
+    const dir = tmp();
+    const proj = path.join(dir, "projects", "-tmp-repo");
+    const sub = path.join(proj, SID, "subagents");
+    fs.mkdirSync(sub, { recursive: true });
+
+    const msg = (min: number, role: "user" | "assistant") =>
+      JSON.stringify({
+        type: role,
+        timestamp: isoAt(min),
+        message: { role, content: [{ type: "text", text: "ok" }] },
+      });
+
+    // Main session has timestamps before window (-2), inside window (0, 3, 18), and after window (25).
+    fs.writeFileSync(
+      path.join(proj, `${SID}.jsonl`),
+      [
+        msg(-2, "user"),
+        msg(0, "user"),
+        msg(3, "assistant"),
+        msg(18, "assistant"),
+        msg(25, "user"),
+      ].join("\n") + "\n",
+    );
+    // Subagent has timestamps inside window (5, 9).
+    fs.writeFileSync(
+      path.join(sub, "agent-1.jsonl"),
+      [msg(5, "user"), msg(9, "assistant")].join("\n") + "\n",
+    );
+
+    const stamps = claudeChatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID, claudeDir: dir });
+    expect(stamps).not.toBeNull();
+    expect(stamps).toEqual(
+      expect.arrayContaining([T0, T0 + 3 * MIN, T0 + 5 * MIN, T0 + 9 * MIN, T0 + 18 * MIN]),
+    );
+    expect(stamps).not.toContain(T0 - 2 * MIN);
+    expect(stamps).not.toContain(T0 + 25 * MIN);
+
+    // Also resolves Claude session via recorded chat fingerprints when sessionId is undefined.
+    const fromChats = claudeChatTimestamps(
+      T0,
+      T0 + 20 * MIN,
+      { sessionId: undefined, claudeDir: dir },
+      [chatFingerprint("claude-code", SID)],
+    );
+    expect(fromChats).not.toBeNull();
+    expect(fromChats).toEqual(expect.arrayContaining([T0, T0 + 5 * MIN]));
+
+    // Non-Claude host (Antigravity) or missing transcripts returns null.
+    expect(
+      claudeChatTimestamps(T0, T0 + 20 * MIN, {
+        conversationId: SID,
+        appDataDir: tmp(),
+      }),
+    ).toBeNull();
+    expect(
+      claudeChatTimestamps(T0, T0 + 20 * MIN, {
+        sessionId: SID,
+        claudeDir: path.join(dir, "missing"),
+      }),
+    ).toBeNull();
+  });
+
+  it("populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied", () => {
+    const rows = [
+      { type: "workflow-started", workflow: "build", at: isoAt(0) },
+      {
+        type: "test-span",
+        workflow: "build",
+        step: "build-plan-tasks",
+        at: isoAt(5),
+        startedAt: isoAt(2),
+        endedAt: isoAt(5),
+        lockWaitMs: 1 * MIN,
+        testMs: 2 * MIN,
+        outcome: "ran",
+        slots: 2,
+      },
+      { type: "step-done", workflow: "build", step: "build-plan-tasks", at: isoAt(6) },
+      { type: "owner-pause", workflow: "build", at: isoAt(7), reason: "decision" },
+      { type: "owner-answer", workflow: "build", at: isoAt(11) },
+      { type: "step-done", workflow: "build", step: "build-decision", at: isoAt(12) },
+      {
+        type: "test-span",
+        workflow: "build",
+        step: "build-plan-tasks",
+        at: isoAt(15),
+        startedAt: isoAt(13),
+        endedAt: isoAt(15),
+        lockWaitMs: 2 * MIN,
+        testMs: 0,
+        outcome: "gave-up",
+        slots: 2,
+      },
+      { type: "step-done", workflow: "build", step: "build-plan-tasks", at: isoAt(18) },
+    ] as unknown as Array<StatusEvent & Record<string, unknown>>;
+
+    // Single-argument stepsBlock(rows) preserves existing callers by omitting `split`.
+    const legacy = stepsBlock(rows);
+    expect(legacy.total).not.toHaveProperty("split");
+    expect(legacy.byStep["build-plan-tasks"]).not.toHaveProperty("split");
+
+    const chatTimestamps = [0, 1, 2, 5, 6, 7, 11, 12, 13, 15, 16, 17, 18].map((m) => T0 + m * MIN);
+
+    const tb = timeBlock(T0, T0 + 18 * MIN, { rows, chatTimestamps });
+    expect(tb.totalMinutes).toBe(18);
+    expect(tb.split).toEqual({
+      agentWork: 9,
+      tests: 2,
+      lockWait: 3,
+      ownerWait: 4,
+      idle: 0,
+    });
+    expect(tb.activeSpans).toEqual([
+      [T0, T0 + 7 * MIN],
+      [T0 + 11 * MIN, T0 + 18 * MIN],
+    ]);
+
+    const sb = stepsBlock(rows, { chatTimestamps });
+    expect(sb.byStep["build-plan-tasks"]?.n).toBe(2);
+    expect(sb.byStep["build-plan-tasks"]?.split).toEqual({
+      agentWork: 7,
+      tests: 2,
+      lockWait: 3,
+      ownerWait: 0,
+      idle: 0,
+    });
+    expect(sb.byStep["build-decision"]?.split).toEqual({
+      agentWork: 2,
+      tests: 0,
+      lockWait: 0,
+      ownerWait: 4,
+      idle: 0,
+    });
+    expect(sb.total.split).toEqual({
+      agentWork: 9,
+      tests: 2,
+      lockWait: 3,
+      ownerWait: 4,
+      idle: 0,
+    });
+
+    const lock = testsLockBlock(rows);
+    expect(lock).toEqual({
+      slots: 2,
+      heldMinutes: 2,
+      waitMinutes: 3,
+      giveUps: 1,
+    });
+
+    // Unmeasured transcripts produce idle: null.
+    const tbNull = timeBlock(T0, T0 + 18 * MIN, { rows, chatTimestamps: null });
+    expect(tbNull.split?.idle).toBeNull();
+  });
+
+  it("testsLockBlock prefers test-span rows over test-run rows to avoid double-counting and falls back to test-run when absent", () => {
+    const mixedRows = [
+      { type: "workflow-started", workflow: "build", at: isoAt(0) },
+      {
+        type: "test-span",
+        workflow: "build",
+        step: "build-group-gate",
+        at: isoAt(5),
+        startedAt: isoAt(2),
+        endedAt: isoAt(5),
+        lockWaitMs: 1 * MIN,
+        testMs: 2 * MIN,
+        outcome: "ran",
+        slots: 2,
+      },
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-group-gate",
+        at: isoAt(5),
+        startedAt: isoAt(2),
+        endedAt: isoAt(5),
+        lockWaitMs: 1 * MIN,
+        testMs: 2 * MIN,
+        outcome: "ran",
+        slots: 2,
+      },
+    ] as unknown as Array<StatusEvent & Record<string, unknown>>;
+
+    expect(testsLockBlock(mixedRows)).toEqual({
+      slots: 2,
+      heldMinutes: 2,
+      waitMinutes: 1,
+      giveUps: 0,
+    });
+
+    const fallbackRows = [
+      { type: "workflow-started", workflow: "build", at: isoAt(0) },
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-group-gate",
+        at: isoAt(6),
+        lockWaitMs: 1.5 * MIN,
+        testMs: 3 * MIN,
+        outcome: "ran",
+        slots: 3,
+      },
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-group-gate",
+        at: isoAt(9),
+        lockWaitMs: 2 * MIN,
+        testMs: 0,
+        outcome: "gave-up",
+        slots: 3,
+      },
+    ] as unknown as Array<StatusEvent & Record<string, unknown>>;
+
+    expect(testsLockBlock(fallbackRows)).toEqual({
+      slots: 3,
+      heldMinutes: 3,
+      waitMinutes: 3.5,
+      giveUps: 1,
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 5da1de8de..d092c81c0 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -22,8 +22,11 @@ import {
   PlanBlock,
   PlanTask,
   StepsBlock,
+  type StepTime,
   type TelemetryEvent,
+  type TestsLockBlock,
   type TimeBlock,
+  type TimeSplit,
 } from "../../ledgers/telemetry.js";
 import { configuredModel } from "../../render/models.js";
 import { parseJson, readDirNames, statPath } from "../../shared/json.js";
@@ -44,6 +47,15 @@ import { appendLedgerRows } from "./ledgers.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { readTestFirst } from "./tests.js";
+import {
+  MARK_ROWS,
+  ownerWaitSpans,
+  splitTimeWindow,
+  testAndLockSpans,
+  type RawSplitMs,
+} from "./time-split.js";
+
+export { MARK_ROWS };
 
 type Row = StatusEvent & Record<string, unknown>;
 
@@ -51,9 +63,92 @@ const msOf = (iso: unknown) => (typeof iso === "string" ? Date.parse(iso) : NaN)
 /** Minutes to one decimal. */
 export const minutesOf = (ms: number) => Math.round(ms / 6000) / 10;
 
-/** `start` to `end`, unix ms. */
-export function timeBlock(start: number, end: number): TimeBlock {
-  return { start, end, totalMinutes: minutesOf(end - start) };
+export interface TimeSplitOptions {
+  rows?: Row[];
+  chatTimestamps: number[] | null;
+  closeOpenAtMs?: number;
+}
+
+function roundRawSplit(totalMin: number, raw: RawSplitMs): TimeSplit {
+  const tests = minutesOf(raw.tests);
+  const lockWait = minutesOf(raw.lockWait);
+  const ownerWait = minutesOf(raw.ownerWait);
+  const idle = raw.idle === null ? null : minutesOf(raw.idle);
+  const nonWork = tests + lockWait + ownerWait + (idle ?? 0);
+  const agentWork = Math.max(0, Math.round((totalMin - nonWork) * 10) / 10);
+  return { agentWork, tests, lockWait, ownerWait, idle };
+}
+
+/** `start` to `end`, unix ms. When `splitOpts` is supplied, adds `split` and `activeSpans`. */
+export function timeBlock(start: number, end: number, splitOpts?: TimeSplitOptions): TimeBlock {
+  const totalMinutes = minutesOf(end - start);
+  if (splitOpts === undefined) return { start, end, totalMinutes };
+  const rows = splitOpts.rows ?? [];
+  const ownerWait = ownerWaitSpans(rows, splitOpts.closeOpenAtMs);
+  const { testSpans, lockWaitSpans } = testAndLockSpans(rows);
+  const res = splitTimeWindow({
+    fromMs: start,
+    toMs: end,
+    ownerWait,
+    lockWait: lockWaitSpans,
+    tests: testSpans,
+    chatTimestamps: splitOpts.chatTimestamps,
+  });
+  return {
+    start,
+    end,
+    totalMinutes,
+    split: {
+      agentWork: res.agentWork,
+      tests: res.tests,
+      lockWait: res.lockWait,
+      ownerWait: res.ownerWait,
+      idle: res.idle,
+    },
+    activeSpans: res.activeIntervals,
+  };
+}
+
+/**
+ * Aggregate `tests` lock timings from a run's `test-span` rows, falling back to `test-run` rows
+ * only when no `test-span` row exists so runs emitting both are not double-counted.
+ */
+export function testsLockBlock(rows: Row[]): TestsLockBlock {
+  const all = rows as Array<Record<string, unknown>>;
+  const spans = all.filter((r) => r.type === "test-span");
+  const source = spans.length > 0 ? spans : all.filter((r) => r.type === "test-run");
+  let slots: number | null = null;
+  let heldMs = 0;
+  let waitMs = 0;
+  let giveUps = 0;
+  for (const r of source) {
+    if (typeof r.slots === "number" && Number.isInteger(r.slots) && r.slots >= 0) {
+      slots = r.slots;
+    }
+    const lockWaitMs =
+      typeof r.lockWaitMs === "number" && Number.isFinite(r.lockWaitMs) && r.lockWaitMs >= 0
+        ? r.lockWaitMs
+        : 0;
+    waitMs += lockWaitMs;
+    const outcome = typeof r.outcome === "string" ? r.outcome : null;
+    if (outcome === "gave-up" || outcome === "lock-wait") {
+      giveUps++;
+      continue;
+    }
+    const testMs =
+      typeof r.testMs === "number" && Number.isFinite(r.testMs) && r.testMs >= 0
+        ? r.testMs
+        : typeof r.durationMs === "number" && Number.isFinite(r.durationMs) && r.durationMs >= 0
+          ? r.durationMs
+          : 0;
+    heldMs += testMs;
+  }
+  return {
+    slots,
+    heldMinutes: minutesOf(heldMs),
+    waitMinutes: minutesOf(waitMs),
+    giveUps,
+  };
 }
 
 /** Left out of a run's line counts: plans and run logs, and the ledgers. */
@@ -129,28 +224,86 @@ export function runStatusRows(events: StatusEvent[], workflow: string, startAt:
     .sort((a, b) => msOf(a.at) - msOf(b.at));
 }
 
-/** Per step: its step-done rows and the minutes since the row before each, `MARK_ROWS` skipped. */
-export function stepsBlock(all: Row[]): StepsBlock {
+/**
+ * Per step: its step-done rows and the minutes since the row before each, `MARK_ROWS` skipped.
+ * When `splitOpts` is supplied, computes five-way splits per step (summing raw ms across `n > 1`
+ * occurrences before rounding) and on `total`. Single-argument callers omit `split`.
+ */
+export function stepsBlock(
+  all: Row[],
+  splitOpts?: { chatTimestamps: number[] | null; closeOpenAtMs?: number },
+): StepsBlock {
   const rows = all.filter((r) => !MARK_ROWS.has(r.type));
-  const ms: Record<string, { n: number; ms: number }> = {};
+  const ownerWait = splitOpts ? ownerWaitSpans(all, splitOpts.closeOpenAtMs) : [];
+  const { testSpans, lockWaitSpans } = splitOpts
+    ? testAndLockSpans(all)
+    : { testSpans: [], lockWaitSpans: [] };
+  const ms: Record<string, { n: number; ms: number; raw?: RawSplitMs }> = {};
   for (let i = 1; i < rows.length; i++) {
     const r = rows[i]!;
     if (r.type !== "step-done" || typeof r.step !== "string") continue;
+    const fromMs = msOf(rows[i - 1]!.at);
+    const toMs = msOf(r.at);
     const s = (ms[r.step] ??= { n: 0, ms: 0 });
     s.n++;
-    s.ms += Math.max(0, msOf(r.at) - msOf(rows[i - 1]!.at));
+    s.ms += Math.max(0, toMs - fromMs);
+    if (splitOpts) {
+      const part = splitTimeWindow({
+        fromMs,
+        toMs,
+        ownerWait,
+        lockWait: lockWaitSpans,
+        tests: testSpans,
+        chatTimestamps: splitOpts.chatTimestamps,
+      }).rawMs;
+      if (s.raw === undefined) {
+        s.raw = { ...part };
+      } else {
+        s.raw.agentWork += part.agentWork;
+        s.raw.tests += part.tests;
+        s.raw.lockWait += part.lockWait;
+        s.raw.ownerWait += part.ownerWait;
+        s.raw.idle = s.raw.idle === null || part.idle === null ? null : s.raw.idle + part.idle;
+      }
+    }
   }
-  const byStep = Object.fromEntries(
-    Object.entries(ms).map(([k, v]) => [k, { n: v.n, totalMinutes: minutesOf(v.ms) }]),
+  const byStep: Record<string, StepTime> = Object.fromEntries(
+    Object.entries(ms).map(([k, v]) => {
+      const totalMinutes = minutesOf(v.ms);
+      return [
+        k,
+        splitOpts && v.raw
+          ? { n: v.n, totalMinutes, split: roundRawSplit(totalMinutes, v.raw) }
+          : { n: v.n, totalMinutes },
+      ];
+    }),
   );
   const parts = Object.values(byStep);
-  return {
-    total: {
-      n: parts.reduce((a, p) => a + p.n, 0),
-      totalMinutes: Math.round(parts.reduce((a, p) => a + p.totalMinutes, 0) * 10) / 10,
-    },
-    byStep,
+  const totalMinutes = Math.round(parts.reduce((a, p) => a + p.totalMinutes, 0) * 10) / 10;
+  const total: StepTime = {
+    n: parts.reduce((a, p) => a + p.n, 0),
+    totalMinutes,
   };
+  if (splitOpts) {
+    const totalRaw: RawSplitMs = {
+      agentWork: 0,
+      tests: 0,
+      lockWait: 0,
+      ownerWait: 0,
+      idle: splitOpts.chatTimestamps === null ? null : 0,
+    };
+    for (const v of Object.values(ms)) {
+      if (!v.raw) continue;
+      totalRaw.agentWork += v.raw.agentWork;
+      totalRaw.tests += v.raw.tests;
+      totalRaw.lockWait += v.raw.lockWait;
+      totalRaw.ownerWait += v.raw.ownerWait;
+      totalRaw.idle =
+        totalRaw.idle === null || v.raw.idle === null ? null : totalRaw.idle + v.raw.idle;
+    }
+    total.split = roundRawSplit(totalMinutes, totalRaw);
+  }
+  return { total, byStep };
 }
 
 /** Every close step's CI dispatch, in order. */
@@ -535,24 +688,63 @@ export function hostChat(
 export { chatFingerprint };
 
 /**
- * Status rows that mark a moment rather than the end of a piece of work: step minutes skip
- * them. A `test-run` row lands just before its step's own row, so the run counts toward it.
+ * Numeric event timestamps in `[startMs, endMs]` from Claude Code main and subagent transcripts
+ * linked to the run, read via `shared/chats.ts` (never reading prompt text or paths).
+ * Returns `null` on non-Claude hosts or when no matching Claude transcript can be read.
  */
-export const MARK_ROWS: ReadonlySet<string> = new Set([
-  "session",
-  "owner-pause",
-  "owner-answer",
-  "test-run",
-  "engine-call",
-  "completeness",
-  "invocation",
-  "ci-handoff",
-  "run-commits",
-  "correction-rejected",
-  "correction-candidate",
-  "correction-succeeded",
-  "decision-answer",
-]);
+export function claudeChatTimestamps(
+  startMs: number,
+  endMs: number,
+  src: Partial<ClaudeTranscripts> & Partial<AntigravityTranscripts>,
+  chats: readonly string[] = [],
+  log?: (m: string) => void,
+  hosts: readonly string[] = [],
+): number[] | null {
+  const wanted = new Set(chats);
+  const hasSessionId = src.sessionId !== undefined && src.sessionId !== "";
+  if (hasSessionId && !SESSION_ID.test(src.sessionId!)) return null;
+  if (!hasSessionId) {
+    if (wanted.size === 0) return null;
+    if (hosts.length > 0 && !hosts.includes("claude-code")) return null;
+  }
+  let entries: ChatEntry[] = [];
+  try {
+    entries = listChatsSync(os.homedir(), {
+      platforms: ["claude-code"],
+      ...(src.claudeDir === undefined ? {} : { claudeDir: src.claudeDir }),
+      run: {
+        sessions: [...wanted],
+        start: startMs,
+        ...(hasSessionId ? { chat: { platform: "claude-code", id: src.sessionId! } } : {}),
+      },
+    });
+  } catch (err) {
+    log?.(`[bkit-telemetry] claude-code chats not listed: ${(err as Error).message}`);
+    return null;
+  }
+  if (entries.length === 0) return null;
+  const stamps: number[] = [];
+  let readAny = false;
+  for (const entry of entries) {
+    let chat: ChatContents;
+    try {
+      chat = readChatSync(entry);
+    } catch (err) {
+      log?.(`[bkit-telemetry] claude-code chat not read: ${(err as Error).message}`);
+      continue;
+    }
+    readAny = true;
+    const parts = [chat.main, ...chat.subs.map((sub) => sub.records)];
+    for (const records of parts) {
+      for (const r of records) {
+        if (r.kind === "time" && r.time >= startMs && r.time <= endMs) {
+          stamps.push(r.time);
+        }
+      }
+    }
+  }
+  return readAny ? stamps.sort((a, b) => a - b) : null;
+}
 
 /** The `session` fingerprints on the run's status rows, in row order, each once. */
 export function runChats(rows: Row[]): string[] {
diff --git a/.bkit/core/engine/commands/workflow/time-split.test.ts b/.bkit/core/engine/commands/workflow/time-split.test.ts
new file mode 100644
index 000000000..ecc0aaf2a
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/time-split.test.ts
@@ -0,0 +1,207 @@
+import { describe, expect, it } from "vitest";
+
+import {
+  IDLE_GAP_MS,
+  MARK_ROWS,
+  activeSpans,
+  mergeSpans,
+  overlapMs,
+  ownerStops,
+  ownerWaitSpans,
+  splitTimeWindow,
+  subtractSpans,
+  testAndLockSpans,
+} from "./time-split";
+
+const MIN = 60_000;
+const T0 = Date.parse("2026-12-01T10:00:00Z");
+const isoAt = (min: number) => new Date(T0 + min * MIN).toISOString();
+const sumSplit = (s: {
+  agentWork: number;
+  tests: number;
+  lockWait: number;
+  ownerWait: number;
+  idle: number | null;
+}) => Math.round((s.agentWork + s.tests + s.lockWait + s.ownerWait + (s.idle ?? 0)) * 10) / 10;
+
+describe("time-split", () => {
+  it("partitions run and step windows into five parts and removes owner-pause from build-decision work", () => {
+    expect(IDLE_GAP_MS).toBe(5 * MIN);
+    expect(MARK_ROWS.has("test-span")).toBe(true);
+    expect(MARK_ROWS.has("owner-pause")).toBe(true);
+    expect(MARK_ROWS.has("owner-answer")).toBe(true);
+    expect(MARK_ROWS.has("test-run")).toBe(true);
+
+    const rows: Array<Record<string, unknown>> = [
+      { type: "workflow-started", workflow: "build", at: isoAt(0) },
+      {
+        type: "test-span",
+        workflow: "build",
+        step: "build-plan-tasks",
+        at: isoAt(8),
+        startedAt: isoAt(3),
+        endedAt: isoAt(8),
+        lockWaitMs: 2 * MIN,
+        testMs: 3 * MIN,
+        outcome: "ran",
+        slots: 2,
+      },
+      { type: "step-done", workflow: "build", step: "build-plan-tasks", at: isoAt(10) },
+      { type: "owner-pause", workflow: "build", at: isoAt(11), reason: "decision" },
+      // Consecutive pause while already paused coalesces into the same stop.
+      { type: "owner-pause", workflow: "build", at: isoAt(15), reason: "reminder" },
+      { type: "owner-answer", workflow: "build", at: isoAt(21) },
+      { type: "step-done", workflow: "build", step: "build-decision", at: isoAt(22) },
+      { type: "step-done", workflow: "build", step: "build-verify", at: isoAt(30) },
+    ];
+
+    const stops = ownerStops(rows);
+    expect(stops).toHaveLength(1);
+    expect(stops[0]).toMatchObject({
+      start: T0 + 11 * MIN,
+      end: T0 + 21 * MIN,
+      ms: 10 * MIN,
+      open: false,
+      reason: "decision",
+    });
+
+    // Unanswered owner-pause closes at endMs when provided (failed run).
+    const failedRows: Array<Record<string, unknown>> = [
+      { type: "workflow-started", workflow: "build", at: isoAt(0) },
+      { type: "owner-pause", workflow: "build", at: isoAt(5), reason: "blocked" },
+      { type: "workflow-failed", workflow: "build", at: isoAt(12) },
+    ];
+    expect(ownerWaitSpans(failedRows, T0 + 12 * MIN)).toEqual([[T0 + 5 * MIN, T0 + 12 * MIN]]);
+
+    const ownerWait = ownerWaitSpans(rows);
+    expect(ownerWait).toEqual([[T0 + 11 * MIN, T0 + 21 * MIN]]);
+
+    const { testSpans, lockWaitSpans } = testAndLockSpans(rows);
+    expect(lockWaitSpans).toEqual([[T0 + 3 * MIN, T0 + 5 * MIN]]);
+    expect(testSpans).toEqual([[T0 + 5 * MIN, T0 + 8 * MIN]]);
+
+    // Chat events: active 0..3, 8..11, 21..22, then 6-min idle gap 22..28, then active 28..30.
+    const chatTimestamps = [0, 1, 2, 3, 8, 9, 10, 11, 21, 22, 28, 29, 30].map((m) => T0 + m * MIN);
+
+    const runSplit = splitTimeWindow({
+      fromMs: T0,
+      toMs: T0 + 30 * MIN,
+      ownerWait,
+      lockWait: lockWaitSpans,
+      tests: testSpans,
+      chatTimestamps,
+    });
+    expect(runSplit.ownerWait).toBe(10);
+    expect(runSplit.lockWait).toBe(2);
+    expect(runSplit.tests).toBe(3);
+    expect(runSplit.idle).toBe(6);
+    expect(runSplit.agentWork).toBe(9);
+    expect(sumSplit(runSplit)).toBe(30);
+
+    // Active intervals exclude ownerWait [11, 21] and idle [22, 28], and are sorted and disjoint.
+    expect(runSplit.activeIntervals).toEqual([
+      [T0, T0 + 11 * MIN],
+      [T0 + 21 * MIN, T0 + 22 * MIN],
+      [T0 + 28 * MIN, T0 + 30 * MIN],
+    ]);
+
+    // build-decision step window [10, 22]: 10 min owner-pause removed from agentWork.
+    const decisionSplit = splitTimeWindow({
+      fromMs: T0 + 10 * MIN,
+      toMs: T0 + 22 * MIN,
+      ownerWait,
+      lockWait: lockWaitSpans,
+      tests: testSpans,
+      chatTimestamps,
+    });
+    expect(decisionSplit.ownerWait).toBe(10);
+    expect(decisionSplit.agentWork).toBe(2);
+    expect(decisionSplit.tests).toBe(0);
+    expect(decisionSplit.lockWait).toBe(0);
+    expect(decisionSplit.idle).toBe(0);
+
+    // Residual rounding invariant: 100s = 1.7 min split across sub-tenth boundaries sums to 1.7.
+    const fractional = splitTimeWindow({
+      fromMs: T0,
+      toMs: T0 + 100_000,
+      ownerWait: [[T0 + 10_000, T0 + 33_000]],
+      lockWait: [[T0 + 33_000, T0 + 56_000]],
+      tests: [[T0 + 56_000, T0 + 79_000]],
+      chatTimestamps: [T0, T0 + 10_000, T0 + 79_000, T0 + 100_000],
+    });
+    expect(sumSplit(fractional)).toBe(Math.round(100_000 / 6000) / 10);
+  });
+
+  it("keeps long test and lock-wait spans out of idle and sets idle null when unmeasured", () => {
+    // 20-minute window with a 7-min lockWait [1, 8] and 8-min tests [8, 16].
+    // Chat timestamps only exist at [0, 1] and [17, 20] — a 16-minute gap between chat events,
+    // but boundaries of recorded lockWait/tests spans keep the whole run out of idle.
+    const lockWait: Array<[number, number]> = [[T0 + 1 * MIN, T0 + 8 * MIN]];
+    const tests: Array<[number, number]> = [[T0 + 8 * MIN, T0 + 16 * MIN]];
+    const chatTimestamps = [0, 1, 17, 20].map((m) => T0 + m * MIN);
+
+    const measured = splitTimeWindow({
+      fromMs: T0,
+      toMs: T0 + 20 * MIN,
+      ownerWait: [],
+      lockWait,
+      tests,
+      chatTimestamps,
+    });
+    expect(measured.idle).toBe(0);
+    expect(measured.lockWait).toBe(7);
+    expect(measured.tests).toBe(8);
+    expect(measured.ownerWait).toBe(0);
+    expect(measured.agentWork).toBe(5);
+    expect(measured.activeIntervals).toEqual([[T0, T0 + 20 * MIN]]);
+
+    // Harvest pre-merged chatSpans path preserves >5-minute continuous chat spans without splitting.
+    const fromChatSpans = splitTimeWindow({
+      fromMs: T0,
+      toMs: T0 + 20 * MIN,
+      ownerWait: [],
+      lockWait,
+      tests,
+      chatSpans: [
+        [T0, T0 + 1 * MIN],
+        [T0 + 17 * MIN, T0 + 20 * MIN],
+      ],
+    });
+    expect(fromChatSpans.idle).toBe(0);
+    expect(fromChatSpans.lockWait).toBe(7);
+    expect(fromChatSpans.tests).toBe(8);
+    expect(fromChatSpans.agentWork).toBe(5);
+
+    // Unmeasured transcripts (non-Claude host or absent chat files): idle is null,
+    // agentWork absorbs remaining non-ownerWait/non-test/non-lock time, and
+    // activeIntervals equals window minus ownerWait.
+    const ownerWait: Array<[number, number]> = [[T0 + 16 * MIN, T0 + 19 * MIN]];
+    const unmeasured = splitTimeWindow({
+      fromMs: T0,
+      toMs: T0 + 20 * MIN,
+      ownerWait,
+      lockWait,
+      tests,
+      chatTimestamps: null,
+    });
+    expect(unmeasured.idle).toBeNull();
+    expect(unmeasured.lockWait).toBe(7);
+    expect(unmeasured.tests).toBe(8);
+    expect(unmeasured.ownerWait).toBe(3);
+    expect(unmeasured.agentWork).toBe(2);
+    expect(unmeasured.activeIntervals).toEqual(subtractSpans([[T0, T0 + 20 * MIN]], ownerWait));
+
+    // Core span helpers match harvest semantics.
+    expect(activeSpans([T0, T0 + 2 * MIN, T0 + 10 * MIN, T0 + 12 * MIN])).toEqual([
+      [T0, T0 + 2 * MIN],
+      [T0 + 10 * MIN, T0 + 12 * MIN],
+    ]);
+    expect(
+      mergeSpans([
+        [T0 + 5 * MIN, T0 + 8 * MIN],
+        [T0 + 1 * MIN, T0 + 6 * MIN],
+      ]),
+    ).toEqual([[T0 + 1 * MIN, T0 + 8 * MIN]]);
+    expect(overlapMs([[T0 + 2 * MIN, T0 + 7 * MIN]], T0 + 4 * MIN, T0 + 10 * MIN)).toBe(3 * MIN);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/time-split.ts b/.bkit/core/engine/commands/workflow/time-split.ts
new file mode 100644
index 000000000..f83d73cab
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/time-split.ts
@@ -0,0 +1,377 @@
+/**
+ * Pure five-way time split for workflow runs and steps.
+ *
+ * Zero-import erasable-syntax leaf so both the TypeScript engine (`tsc` / `tsx` / Vitest)
+ * and plain Node scripts (`scripts/harvest/bkit-harvest.mjs` under `node`) import one
+ * source of truth directly.
+ */
+
+export type Span = [number, number];
+
+export interface OwnerStop {
+  start: number;
+  end: number | null;
+  ms: number | null;
+  open: boolean;
+  reason: string | null;
+}
+
+export interface TimeSplit {
+  agentWork: number;
+  tests: number;
+  lockWait: number;
+  ownerWait: number;
+  idle: number | null;
+}
+
+export interface RawSplitMs {
+  agentWork: number;
+  tests: number;
+  lockWait: number;
+  ownerWait: number;
+  idle: number | null;
+}
+
+export interface SplitWindowInput {
+  fromMs: number;
+  toMs: number;
+  ownerWait: Span[];
+  lockWait: Span[];
+  tests: Span[];
+  chatTimestamps?: number[] | null;
+  chatSpans?: Span[] | null;
+}
+
+export interface SplitWindowResult extends TimeSplit {
+  activeIntervals: Span[];
+  rawMs: RawSplitMs;
+}
+
+/** A gap between two chat events longer than this is idle: a human wait or an open session. */
+export const IDLE_GAP_MS = 5 * 60_000;
+
+/**
+ * Status rows that mark a moment rather than the end of a piece of work: step minutes skip
+ * them. A `test-run` or `test-span` row lands inside its step, so it counts toward that step.
+ */
+export const MARK_ROWS: ReadonlySet<string> = new Set([
+  "session",
+  "owner-pause",
+  "owner-answer",
+  "test-run",
+  "test-span",
+  "engine-call",
+  "completeness",
+  "invocation",
+  "ci-handoff",
+  "run-commits",
+  "correction-rejected",
+  "correction-candidate",
+  "correction-succeeded",
+  "decision-answer",
+]);
+
+function msOf(iso: unknown): number {
+  return typeof iso === "string" ? Date.parse(iso) : NaN;
+}
+
+function finiteNonNeg(v: unknown): number | null {
+  return typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : null;
+}
+
+function tenth(ms: number): number {
+  return Math.round(ms / 6000) / 10;
+}
+
+/** Event times -> `[start, end]` spans (unix ms); a gap over IDLE_GAP_MS ends a span. */
+export function activeSpans(times: number[]): Span[] {
+  const sorted = times.filter((t) => Number.isFinite(t)).sort((a, b) => a - b);
+  const spans: Span[] = [];
+  for (const t of sorted) {
+    const last = spans.at(-1);
+    if (last && t - last[1] <= IDLE_GAP_MS) last[1] = t;
+    else spans.push([t, t]);
+  }
+  return spans.filter(([a, b]) => b > a);
+}
+
+/** Spans -> one sorted list with overlapping or touching intervals merged. */
+export function mergeSpans(spans: Span[]): Span[] {
+  const valid = spans
+    .filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b) && b > a)
+    .sort((x, y) => x[0] - y[0] || x[1] - y[1]);
+  const out: Span[] = [];
+  for (const [a, b] of valid) {
+    const last = out.at(-1);
+    if (last && a <= last[1]) last[1] = Math.max(last[1], b);
+    else out.push([a, b]);
+  }
+  return out;
+}
+
+/** Subtract `cut` spans from `base` spans, returning sorted disjoint intervals. */
+export function subtractSpans(base: Span[], cut: Span[]): Span[] {
+  const mergedBase = mergeSpans(base);
+  const mergedCut = mergeSpans(cut);
+  if (mergedBase.length === 0 || mergedCut.length === 0) return mergedBase;
+
+  const out: Span[] = [];
+  let ci = 0;
+  for (const [bStart, bEnd] of mergedBase) {
+    let cur = bStart;
+    while (ci < mergedCut.length && mergedCut[ci][1] <= cur) ci++;
+    let j = ci;
+    while (j < mergedCut.length && mergedCut[j][0] < bEnd) {
+      const [cStart, cEnd] = mergedCut[j];
+      if (cStart > cur) out.push([cur, Math.min(cStart, bEnd)]);
+      cur = Math.max(cur, cEnd);
+      if (cur >= bEnd) break;
+      j++;
+    }
+    if (cur < bEnd) out.push([cur, bEnd]);
+  }
+  return out;
+}
+
+/** Milliseconds of `spans` inside `[from, to]`. */
+export function overlapMs(spans: Span[], from: number, to: number): number {
+  if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from) return 0;
+  let total = 0;
+  for (const [a, b] of spans) {
+    const lo = Math.max(a, from);
+    const hi = Math.min(b, to);
+    if (hi > lo) total += hi - lo;
+  }
+  return total;
+}
+
+function intersectSpans(a: Span[], b: Span[]): Span[] {
+  const ma = mergeSpans(a);
+  const mb = mergeSpans(b);
+  const out: Span[] = [];
+  let i = 0;
+  let j = 0;
+  while (i < ma.length && j < mb.length) {
+    const lo = Math.max(ma[i][0], mb[j][0]);
+    const hi = Math.min(ma[i][1], mb[j][1]);
+    if (hi > lo) out.push([lo, hi]);
+    if (ma[i][1] < mb[j][1]) i++;
+    else j++;
+  }
+  return out;
+}
+
+function spansTotalMs(spans: Span[]): number {
+  let total = 0;
+  for (const [a, b] of spans) {
+    if (b > a) total += b - a;
+  }
+  return total;
+}
+
+/**
+ * Owner pause stops from `owner-pause` / `owner-answer` rows.
+ * Consecutive `owner-pause` rows while already paused coalesce into the same stop.
+ * When `closeOpenAtMs` is provided, an unanswered stop closes at that timestamp (still marked `open: true`).
+ */
+export function ownerStops(
+  rows: Array<Record<string, unknown>>,
+  closeOpenAtMs?: number,
+): OwnerStop[] {
+  const stops: OwnerStop[] = [];
+  let open: { start: number; reason: string | null } | null = null;
+  for (const r of rows) {
+    const at = msOf(r.at);
+    if (!Number.isFinite(at)) continue;
+    if (r.type === "owner-pause") {
+      if (open === null) {
+        open = { start: at, reason: typeof r.reason === "string" ? r.reason : null };
+      }
+    } else if (r.type === "owner-answer" && open !== null) {
+      const end = Math.max(open.start, at);
+      stops.push({
+        start: open.start,
+        end,
+        ms: end - open.start,
+        open: false,
+        reason: open.reason,
+      });
+      open = null;
+    }
+  }
+  if (open !== null) {
+    if (typeof closeOpenAtMs === "number" && Number.isFinite(closeOpenAtMs)) {
+      const end = Math.max(open.start, closeOpenAtMs);
+      stops.push({
+        start: open.start,
+        end,
+        ms: end - open.start,
+        open: true,
+        reason: open.reason,
+      });
+    } else {
+      stops.push({
+        start: open.start,
+        end: null,
+        ms: null,
+        open: true,
+        reason: open.reason,
+      });
+    }
+  }
+  return stops;
+}
+
+/** Merged `[start, end]` owner-wait intervals from status rows. */
+export function ownerWaitSpans(
+  rows: Array<Record<string, unknown>>,
+  closeOpenAtMs?: number,
+): Span[] {
+  const spans: Span[] = [];
+  for (const stop of ownerStops(rows, closeOpenAtMs)) {
+    if (stop.end !== null && stop.end > stop.start) {
+      spans.push([stop.start, stop.end]);
+    }
+  }
+  return mergeSpans(spans);
+}
+
+/** Extract merged test-execution and lock-wait intervals from `test-span` and `test-run` rows. */
+export function testAndLockSpans(rows: Array<Record<string, unknown>>): {
+  testSpans: Span[];
+  lockWaitSpans: Span[];
+} {
+  const testRaw: Span[] = [];
+  const lockRaw: Span[] = [];
+
+  for (const r of rows) {
+    if (r.type !== "test-span" && r.type !== "test-run") continue;
+    const endedMs = msOf(r.endedAt);
+    const atMs = msOf(r.at);
+    const endMs = Number.isFinite(endedMs) ? endedMs : atMs;
+    if (!Number.isFinite(endMs)) continue;
+
+    const lockWaitMs = finiteNonNeg(r.lockWaitMs) ?? 0;
+    const testMs = finiteNonNeg(r.testMs) ?? finiteNonNeg(r.durationMs);
+    let startMs = msOf(r.startedAt);
+    if (!Number.isFinite(startMs)) {
+      const total = lockWaitMs + (testMs ?? 0);
+      if (total <= 0) continue;
+      startMs = endMs - total;
+    }
+    if (endMs <= startMs) continue;
+
+    const outcome = typeof r.outcome === "string" ? r.outcome : null;
+    const isWaitOnly = outcome === "lock-wait" || outcome === "gave-up";
+
+    if (isWaitOnly) {
+      const waitEnd = lockWaitMs > 0 ? Math.min(endMs, startMs + lockWaitMs) : endMs;
+      if (waitEnd > startMs) lockRaw.push([startMs, waitEnd]);
+      continue;
+    }
+
+    const waitEnd = Math.min(endMs, startMs + lockWaitMs);
+    if (waitEnd > startMs) lockRaw.push([startMs, waitEnd]);
+
+    const testStart = waitEnd;
+    const testEnd = testMs !== null ? Math.min(endMs, testStart + testMs) : endMs;
+    if (testEnd > testStart) testRaw.push([testStart, testEnd]);
+  }
+
+  return {
+    testSpans: mergeSpans(testRaw),
+    lockWaitSpans: mergeSpans(lockRaw),
+  };
+}
+
+/**
+ * Partition `[fromMs, toMs]` into disjoint five-way parts (`agentWork`, `tests`, `lockWait`,
+ * `ownerWait`, `idle`) plus `activeIntervals` and raw millisecond counts.
+ *
+ * Hierarchy: ownerWait > lockWait > tests > remaining (split into agentWork and idle when
+ * chat timestamps or pre-merged chat spans are provided, else idle is null).
+ */
+export function splitTimeWindow(input: SplitWindowInput): SplitWindowResult {
+  const { fromMs, toMs } = input;
+  const hasChatSpans = input.chatSpans !== undefined && input.chatSpans !== null;
+  const hasChatTimestamps = input.chatTimestamps !== undefined && input.chatTimestamps !== null;
+  const measured = hasChatSpans || hasChatTimestamps;
+
+  if (!Number.isFinite(fromMs) || !Number.isFinite(toMs) || toMs <= fromMs) {
+    return {
+      agentWork: 0,
+      tests: 0,
+      lockWait: 0,
+      ownerWait: 0,
+      idle: measured ? 0 : null,
+      activeIntervals: [],
+      rawMs: { agentWork: 0, tests: 0, lockWait: 0, ownerWait: 0, idle: measured ? 0 : null },
+    };
+  }
+
+  const windowSpan: Span[] = [[fromMs, toMs]];
+  const owner = intersectSpans(windowSpan, input.ownerWait);
+  const lock = subtractSpans(intersectSpans(windowSpan, input.lockWait), owner);
+  const tests = subtractSpans(
+    intersectSpans(windowSpan, input.tests),
+    mergeSpans([...owner, ...lock]),
+  );
+  const remaining = subtractSpans(windowSpan, mergeSpans([...owner, ...lock, ...tests]));
+
+  const ownerMs = spansTotalMs(owner);
+  const lockMs = spansTotalMs(lock);
+  const testsMs = spansTotalMs(tests);
+
+  let agentWorkMs: number;
+  let idleMs: number | null;
+  let activeIntervals: Span[];
+
+  if (measured) {
+    const boundaries: number[] = [];
+    for (const [a, b] of [...owner, ...lock, ...tests]) {
+      boundaries.push(a, b);
+    }
+    let seededActive: Span[];
+    if (hasChatSpans) {
+      const mergedChat = mergeSpans(input.chatSpans!);
+      const chatPoints: number[] = [];
+      for (const [a, b] of mergedChat) chatPoints.push(a, b);
+      seededActive = mergeSpans([...mergedChat, ...activeSpans([...chatPoints, ...boundaries])]);
+    } else {
+      seededActive = activeSpans([...input.chatTimestamps!, ...boundaries]);
+    }
+    const activeRemaining = intersectSpans(remaining, seededActive);
+    const remainingMs = spansTotalMs(remaining);
+    agentWorkMs = spansTotalMs(activeRemaining);
+    idleMs = Math.max(0, remainingMs - agentWorkMs);
+    activeIntervals = mergeSpans([...tests, ...lock, ...activeRemaining]);
+  } else {
+    idleMs = null;
+    agentWorkMs = spansTotalMs(remaining);
+    activeIntervals = subtractSpans(windowSpan, owner);
+  }
+
+  const totalMin = tenth(toMs - fromMs);
+  const ownerWait = tenth(ownerMs);
+  const lockWait = tenth(lockMs);
+  const testsMin = tenth(testsMs);
+  const idleMin = idleMs === null ? null : tenth(idleMs);
+  const nonWork = ownerWait + lockWait + testsMin + (idleMin ?? 0);
+  const agentWork = Math.max(0, Math.round((totalMin - nonWork) * 10) / 10);
+
+  return {
+    agentWork,
+    tests: testsMin,
+    lockWait,
+    ownerWait,
+    idle: idleMin,
+    activeIntervals,
+    rawMs: {
+      agentWork: agentWorkMs,
+      tests: testsMs,
+      lockWait: lockMs,
+      ownerWait: ownerMs,
+      idle: idleMs,
+    },
+  };
+}
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 32a6c0eea..06ac74965 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -2311,6 +2311,138 @@ describe("bkit workflows close", () => {
       });
     });
 
+    it("workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows", async () => {
+      const start = Date.parse("2020-01-01T00:00:00Z");
+      const min = 60_000;
+      const at = (m: number) => new Date(start + m * min).toISOString();
+
+      // 1. workflows close writes time.split, time.activeSpans, steps.*.split, and testsLock.
+      const cwd = closable("build");
+      fs.appendFileSync(
+        statusOf(cwd),
+        jsonl([
+          {
+            type: "test-span",
+            workflow: "build",
+            step: "build-plan-tasks",
+            at: at(5),
+            startedAt: at(2),
+            endedAt: at(5),
+            lockWaitMs: 1 * min,
+            testMs: 2 * min,
+            outcome: "ran",
+            slots: 2,
+          },
+          { type: "step-done", workflow: "build", step: "build-plan-tasks", at: at(6) },
+          { type: "owner-pause", workflow: "build", at: at(7), reason: "decision" },
+          { type: "owner-answer", workflow: "build", at: at(11) },
+          { type: "step-done", workflow: "build", step: "build-decision", at: at(12) },
+        ]),
+      );
+      const closed = await run(cwd, wf("close", "build"));
+      expect(closed.code, closed.err).toBe(0);
+      const closeOutcome = writtenOutcome(cwd);
+      expect(closeOutcome).toBeDefined();
+      expect(closeOutcome?.time).toMatchObject({
+        split: {
+          agentWork: expect.any(Number),
+          tests: 2,
+          lockWait: 1,
+          ownerWait: 4,
+          idle: null,
+        },
+        activeSpans: expect.any(Array),
+      });
+      expect(closeOutcome?.steps).toMatchObject({
+        total: {
+          split: {
+            agentWork: expect.any(Number),
+            tests: 2,
+            lockWait: 1,
+            ownerWait: 4,
+            idle: null,
+          },
+        },
+        byStep: {
+          "build-decision": {
+            split: expect.objectContaining({ ownerWait: 4 }),
+          },
+        },
+      });
+      expect(closeOutcome?.testsLock).toEqual({
+        slots: 2,
+        heldMinutes: 2,
+        waitMinutes: 1,
+        giveUps: 0,
+      });
+      expect(validate(closeOutcome)).toEqual({ ok: true });
+
+      // 2. workflows fail also writes time.split, time.activeSpans, steps.*.split, and testsLock.
+      const failCwd = repo();
+      git(failCwd, "checkout", "-q", "-b", `feat/${FID}`);
+      const started = await run(failCwd, wf("start", "build"));
+      const now = Date.now();
+      const sAt = (offsetMs: number) => new Date(now + offsetMs).toISOString();
+      fs.appendFileSync(
+        statusOf(failCwd),
+        jsonl([
+          {
+            type: "test-span",
+            workflow: "build",
+            step: "build-plan-tasks",
+            at: sAt(3000),
+            startedAt: sAt(1000),
+            endedAt: sAt(3000),
+            lockWaitMs: 2000,
+            testMs: 0,
+            outcome: "gave-up",
+            slots: 2,
+          },
+          { type: "step-done", workflow: "build", step: "build-plan-tasks", at: sAt(4000) },
+        ]),
+      );
+      const failed = await run(
+        failCwd,
+        wf(
+          "fail",
+          "build",
+          `--month=${M}`,
+          `--token=${started.json.lock.token}`,
+          "--step-number=2",
+          "--step-title=Tasks",
+          "--cause=lock-failed",
+          "--error=lock wait gave up",
+        ),
+      );
+      expect(failed.code, failed.err).toBe(0);
+      const failOutcome = statsOf(failCwd).at(-1);
+      expect(failOutcome).toMatchObject({
+        kind: "outcome",
+        ending: "failed",
+        cause: "lock-failed",
+        time: {
+          split: {
+            agentWork: expect.any(Number),
+            tests: expect.any(Number),
+            lockWait: expect.any(Number),
+            ownerWait: expect.any(Number),
+            idle: null,
+          },
+          activeSpans: expect.any(Array),
+        },
+        steps: {
+          total: {
+            split: expect.objectContaining({ idle: null }),
+          },
+        },
+        testsLock: {
+          slots: 2,
+          giveUps: 1,
+        },
+      });
+      expect(validate(failOutcome)).toEqual({ ok: true });
+    });
+
     it("a Codex close started from a Claude Code shell reads no context from the inherited Claude chat", async () => {
       vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
       launchedBy([
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 8cd214274..5ac13b446 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -122,6 +122,7 @@ import {
   buildBlock,
   chatFingerprint,
   ciList,
+  claudeChatTimestamps,
   contextSource,
   hostChat,
   modelsBlock,
@@ -132,6 +133,7 @@ import {
   runLines,
   runStatusRows,
   stepsBlock,
+  testsLockBlock,
   timeBlock,
 } from "./run-facts.js";
 import { buildSummary, refOf, SUMMARY_WORKFLOWS, type SummaryWorkflow } from "./summary.js";
@@ -520,17 +522,18 @@ function appendFailedOutcome(
           .map((r) => normalize(r))
           .filter((r) => byWorkflow(r) === workflow && Number(r.ts) >= startKnown);
   const closingChat = hostChat(process.env, undefined, log);
+  const ctxSrc = contextSource(process.env, closingChat);
+  const runEndMs = startKnown === undefined ? endMs : Math.max(startKnown, endMs);
+  const runChatFps = runChats(runRowsOf);
+  const runHostList = runHosts(runRowsOf);
   const context =
     startKnown === undefined
       ? undefined
-      : agentContextBlock(
-          startKnown,
-          endMs,
-          contextSource(process.env, closingChat),
-          runChats(runRowsOf),
-          log,
-          runHosts(runRowsOf),
-        );
+      : agentContextBlock(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
+  const chatTimestamps =
+    startKnown === undefined
+      ? null
+      : claudeChatTimestamps(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
   const cleanStep = o.failedStep
     ?.split(/[\r\n]+/)
     .map((part) => part.trim())
@@ -543,18 +546,28 @@ function appendFailedOutcome(
     by: { workflow, step: `${workflow}-fail` },
     summary: `Workflow ${workflow} failed (${o.cause})${stepPart}${shaPart}.`,
     run: { ...(parentSha ? { parentSha } : {}) },
-    time: startKnown === undefined ? null : timeBlock(startKnown, Math.max(startKnown, endMs)),
+    time:
+      startKnown === undefined
+        ? null
+        : timeBlock(startKnown, runEndMs, {
+            rows: runRowsOf,
+            chatTimestamps,
+            closeOpenAtMs: runEndMs,
+          }),
     ending: "failed" as const,
     cause: o.cause,
     ...(cleanStep ? { failedStep: cleanStep } : {}),
     lines,
-    ...(runRowsOf.length > 0 ? { steps: stepsBlock(runRowsOf) } : {}),
+    ...(runRowsOf.length > 0
+      ? { steps: stepsBlock(runRowsOf, { chatTimestamps, closeOpenAtMs: runEndMs }) }
+      : {}),
     ...(ci.length > 0 ? { ci } : {}),
     ledgers: ledgerCounts(tree, workflow, startKnown),
     ...(plan === undefined ? {} : { plan }),
     ...(workflow === "build"
       ? { build: buildBlock(runRowsOf, planFiles(tree, month, fid), runDeferrals()) }
       : {}),
+    testsLock: testsLockBlock(runRowsOf),
     ...(context === undefined ? {} : { context }),
   };
   return appendStats(tree, [outcomeRow], log);
@@ -1869,17 +1882,18 @@ export function closeWorkflow(
           .filter((r) => byWorkflow(r) === workflow && Number(r.ts) >= startKnown);
   const home = os.homedir();
   const closingChat = hostChat(process.env, undefined, log);
+  const ctxSrc = contextSource(process.env, closingChat);
+  const runEndMs = startKnown === undefined ? endMs : Math.max(startKnown, endMs);
+  const runChatFps = runChats(runRowsOf);
+  const runHostList = runHosts(runRowsOf);
   const context =
     startKnown === undefined
       ? undefined
-      : agentContextBlock(
-          startKnown,
-          endMs,
-          contextSource(process.env, closingChat),
-          runChats(runRowsOf),
-          log,
-          runHosts(runRowsOf),
-        );
+      : agentContextBlock(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
+  const chatTimestamps =
+    startKnown === undefined
+      ? null
+      : claudeChatTimestamps(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
   const issue = issueIdOf(o.fid, "github");
   const models =
     startKnown === undefined
@@ -1901,11 +1915,14 @@ export function closeWorkflow(
     by,
     summary: `Workflow ${workflow} close ended ${ending} at ${parentSha}${o.prNumber === undefined ? "" : ` (PR ${o.prNumber})`}.`,
     run: { parentSha, ...(o.prNumber === undefined ? {} : { pr: o.prNumber }) },
-    time: startKnown === undefined ? null : timeBlock(startKnown, Math.max(startKnown, endMs)),
+    time:
+      startKnown === undefined
+        ? null
+        : timeBlock(startKnown, runEndMs, { rows: runRowsOf, chatTimestamps }),
     ending,
     ...(o.publish === undefined ? {} : { publish: o.publish }),
     lines,
-    ...(runRowsOf.length > 0 ? { steps: stepsBlock(runRowsOf) } : {}),
+    ...(runRowsOf.length > 0 ? { steps: stepsBlock(runRowsOf, { chatTimestamps }) } : {}),
     ...(ci.length > 0 ? { ci } : {}),
     ledgers: ledgerCounts(where.tree, workflow, startKnown),
     ...(plan === undefined ? {} : { plan }),
@@ -1914,6 +1931,7 @@ export function closeWorkflow(
           build: buildBlock(runRowsOf, planFiles(where.tree, where.month, o.fid), runDeferrals()),
         }
       : {}),
+    testsLock: testsLockBlock(runRowsOf),
     ...(context === undefined ? {} : { context }),
     ...(models === undefined ? {} : { models }),
     ...(cov ? { ship: { coverage: cov } } : {}),
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index eb33195c0..b77f7de78 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -3822,4 +3822,184 @@ describe("failed outcome rows", () => {
     expect(timeLine).toContain("| 30 (");
     expect(timeLine).not.toContain("| 5 (");
   });
+
+  it("enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null", () => {
+    const start = 1_700_000_000_000;
+    const min = 60_000;
+    const end = start + 20 * min;
+
+    const validMeasured = outcomeEvent({
+      summary: "Build run with valid five-way split and activeSpans.",
+      time: {
+        start,
+        end,
+        totalMinutes: 20,
+        split: { agentWork: 8, tests: 4, lockWait: 2, ownerWait: 4, idle: 2 },
+        activeSpans: [
+          [start, start + 10 * min],
+          [start + 14 * min, start + 18 * min],
+        ],
+      },
+      steps: {
+        total: {
+          n: 2,
+          totalMinutes: 20,
+          split: { agentWork: 8, tests: 4, lockWait: 2, ownerWait: 4, idle: 2 },
+        },
+        byStep: {
+          "build-plan-tasks": {
+            n: 1,
+            totalMinutes: 10,
+            split: { agentWork: 4, tests: 4, lockWait: 2, ownerWait: 0, idle: 0 },
+          },
+          "build-decision": {
+            n: 1,
+            totalMinutes: 10,
+            split: { agentWork: 4, tests: 0, lockWait: 0, ownerWait: 4, idle: 2 },
+          },
+        },
+      },
+      testsLock: { slots: 2, heldMinutes: 4, waitMinutes: 2, giveUps: 0 },
+    });
+    expect(validate(validMeasured)).toEqual({ ok: true });
+
+    // idle: null is valid when transcripts are unmeasured, and testsLock.slots may be null.
+    const validNullIdle = outcomeEvent({
+      summary: "Build run with unmeasured idle null and null lock slots.",
+      time: {
+        start,
+        end,
+        totalMinutes: 20,
+        split: { agentWork: 10, tests: 4, lockWait: 2, ownerWait: 4, idle: null },
+        activeSpans: [
+          [start, start + 12 * min],
+          [start + 16 * min, start + 20 * min],
+        ],
+      },
+      steps: {
+        total: {
+          n: 1,
+          totalMinutes: 20,
+          split: { agentWork: 10, tests: 4, lockWait: 2, ownerWait: 4, idle: null },
+        },
+        byStep: {
+          "build-plan-tasks": {
+            n: 1,
+            totalMinutes: 20,
+            split: { agentWork: 10, tests: 4, lockWait: 2, ownerWait: 4, idle: null },
+          },
+        },
+      },
+      testsLock: { slots: null, heldMinutes: 4, waitMinutes: 2, giveUps: 1 },
+    });
+    expect(validate(validNullIdle)).toEqual({ ok: true });
+
+    // Mismatched time.split sum (> 0.5 min off totalMinutes) is rejected.
+    const badTimeSplit = outcomeEvent({
+      summary: "Build run with mismatched time.split.",
+      time: {
+        start,
+        end,
+        totalMinutes: 20,
+        split: { agentWork: 5, tests: 4, lockWait: 2, ownerWait: 4, idle: 2 },
+      },
+    });
+    expect(validate(badTimeSplit).ok).toBe(false);
+    expect(totalsProblem(badTimeSplit as unknown as Record<string, unknown>)).toBeDefined();
+
+    // Unsorted / overlapping / out-of-bounds / wrong-sum activeSpans are rejected.
+    const badActiveSum = outcomeEvent({
+      summary: "Build run with activeSpans duration mismatch.",
+      time: {
+        start,
+        end,
+        totalMinutes: 20,
+        split: { agentWork: 8, tests: 4, lockWait: 2, ownerWait: 4, idle: 2 },
+        activeSpans: [[start, start + 5 * min]],
+      },
+    });
+    expect(validate(badActiveSum).ok).toBe(false);
+
+    const overlappingActiveSpans = outcomeEvent({
+      summary: "Build run with overlapping activeSpans.",
+      time: {
+        start,
+        end,
+        totalMinutes: 20,
+        split: { agentWork: 8, tests: 4, lockWait: 2, ownerWait: 4, idle: 2 },
+        activeSpans: [
+          [start, start + 10 * min],
+          [start + 8 * min, start + 14 * min],
+        ],
+      },
+    });
+    expect(validate(overlappingActiveSpans).ok).toBe(false);
+
+    const outOfBoundsActiveSpans = outcomeEvent({
+      summary: "Build run with out-of-bounds activeSpans.",
+      time: {
+        start,
+        end,
+        totalMinutes: 20,
+        split: { agentWork: 8, tests: 4, lockWait: 2, ownerWait: 4, idle: 2 },
+        activeSpans: [[start - min, start + 13 * min]],
+      },
+    });
+    expect(validate(outOfBoundsActiveSpans).ok).toBe(false);
+
+    // Mismatched steps.byStep[*].split sum is rejected.
+    const badStepSplit = outcomeEvent({
+      summary: "Build run with mismatched step split.",
+      time: { start, end, totalMinutes: 20 },
+      steps: {
+        total: {
+          n: 1,
+          totalMinutes: 20,
+          split: { agentWork: 10, tests: 0, lockWait: 0, ownerWait: 0, idle: 0 },
+        },
+        byStep: {
+          "build-plan-tasks": {
+            n: 1,
+            totalMinutes: 20,
+            split: { agentWork: 10, tests: 0, lockWait: 0, ownerWait: 0, idle: 0 },
+          },
+        },
+      },
+    });
+    expect(validate(badStepSplit).ok).toBe(false);
+
+    // Mismatched steps.total.split vs sum of byStep[*].split is rejected.
+    const badTotalStepSplit = outcomeEvent({
+      summary: "Build run with mismatched steps.total.split.",
+      time: { start, end, totalMinutes: 20 },
+      steps: {
+        total: {
+          n: 2,
+          totalMinutes: 20,
+          split: { agentWork: 15, tests: 5, lockWait: 0, ownerWait: 0, idle: 0 },
+        },
+        byStep: {
+          "build-plan-tasks": {
+            n: 1,
+            totalMinutes: 10,
+            split: { agentWork: 8, tests: 2, lockWait: 0, ownerWait: 0, idle: 0 },
+          },
+          "build-verify": {
+            n: 1,
+            totalMinutes: 10,
+            split: { agentWork: 10, tests: 0, lockWait: 0, ownerWait: 0, idle: 0 },
+          },
+        },
+      },
+    });
+    expect(validate(badTotalStepSplit).ok).toBe(false);
+
+    // Invalid testsLock fields are rejected.
+    const badTestsLock = outcomeEvent({
+      summary: "Build run with negative testsLock waitMinutes.",
+      time: { start, end, totalMinutes: 20 },
+      testsLock: { slots: 2, heldMinutes: 4, waitMinutes: -1, giveUps: 0 },
+    });
+    expect(validate(badTestsLock).ok).toBe(false);
+  });
 });
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 3fed10588..88350fd68 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -535,6 +535,23 @@ export interface CoverageStats {
   statements?: number;
 }
 
+/** Five-way wall-clock split (minutes, tenths). `idle` is null when chat transcripts are unmeasured. */
+export interface TimeSplit {
+  agentWork: number;
+  tests: number;
+  lockWait: number;
+  ownerWait: number;
+  idle: number | null;
+}
+
+/** Machine-level `tests` lock timings recorded for a workflow run. */
+export interface TestsLockBlock {
+  slots: number | null;
+  heldMinutes: number;
+  waitMinutes: number;
+  giveUps: number;
+}
+
 /** `start` / `end` unix ms; `totalMinutes` = end - start. `chat` and `run` rows add active time. */
 export interface TimeBlock {
   start: number;
@@ -542,6 +559,8 @@ export interface TimeBlock {
   totalMinutes: number;
   activeMinutes?: number | null;
   lastActivity?: number;
+  split?: TimeSplit;
+  activeSpans?: Array<[number, number]>;
   [field: string]: unknown;
 }
 
@@ -565,6 +584,7 @@ export interface StepTime {
   n: number;
   totalMinutes: number;
   activeMinutes?: number | null;
+  split?: TimeSplit;
 }
 
 /** Step-done rows per step; `total` = the sum of `byStep`. */
@@ -719,6 +739,8 @@ export interface OutcomePayload {
   };
   plan?: PlanBlock | StoredPlanBlock;
   build?: BuildBlock;
+  /** Machine-level `tests` lock timings aggregated over the run. */
+  testsLock?: TestsLockBlock;
   /** Optional run-level compaction and post-compaction `.agents/rules.md` re-read counts. */
   compactions?: number;
   compactionRulesRereads?: number;
@@ -1457,6 +1479,14 @@ export function totalsProblem(row: Obj): string | undefined {
   }
 
   const time = row["time"];
+  const splitSum = (split: Obj): number =>
+    sumOf([
+      split["agentWork"],
+      split["tests"],
+      split["lockWait"],
+      split["ownerWait"],
+      split["idle"] === null ? 0 : split["idle"],
+    ]);
   if (isObj(time) && typeof time["start"] === "number" && typeof time["end"] === "number") {
     checks.push(() =>
       eq(
@@ -1475,6 +1505,49 @@ export function totalsProblem(row: Obj): string | undefined {
       const ms = sumOf(spans.map((s) => (Array.isArray(s) ? Number(s[1]) - Number(s[0]) : 0)));
       checks.push(() => eq("time.activeMinutes", time["activeMinutes"], ms / 60000, 0.1));
     }
+    const timeSplit = time["split"];
+    if (isObj(timeSplit)) {
+      checks.push(() => eq("time.split", time["totalMinutes"], splitSum(timeSplit), 0.5));
+    }
+    const activeSpans = time["activeSpans"];
+    if (Array.isArray(activeSpans)) {
+      checks.push(() => {
+        const start = time["start"] as number;
+        const end = time["end"] as number;
+        let prevEnd = -Infinity;
+        let activeMs = 0;
+        for (const [i, span] of activeSpans.entries()) {
+          if (
+            !Array.isArray(span) ||
+            span.length !== 2 ||
+            typeof span[0] !== "number" ||
+            typeof span[1] !== "number" ||
+            !Number.isFinite(span[0]) ||
+            !Number.isFinite(span[1]) ||
+            span[1] <= span[0]
+          ) {
+            return `time.activeSpans[${i}] must be a [start, end] pair with end > start`;
+          }
+          if (span[0] < start || span[1] > end) {
+            return `time.activeSpans[${i}] must lie within [time.start, time.end]`;
+          }
+          if (span[0] < prevEnd) {
+            return "time.activeSpans must be sorted and disjoint";
+          }
+          prevEnd = span[1];
+          activeMs += span[1] - span[0];
+        }
+        if (isObj(timeSplit)) {
+          const expectedActive = sumOf([
+            timeSplit["agentWork"],
+            timeSplit["tests"],
+            timeSplit["lockWait"],
+          ]);
+          return eq("time.activeSpans", expectedActive, activeMs / 60000, 0.5);
+        }
+        return undefined;
+      });
+    }
   }
 
   const steps = row["steps"];
@@ -1486,6 +1559,46 @@ export function totalsProblem(row: Obj): string | undefined {
       const tol = f === "n" ? 0 : 0.1 * Math.max(1, parts.length);
       checks.push(() => eq(`steps.total.${f}`, total, sumOf(parts.map((p) => field(p, f))), tol));
     }
+    for (const [stepName, stepVal] of Object.entries(steps["byStep"])) {
+      if (isObj(stepVal) && isObj(stepVal["split"])) {
+        const s = stepVal["split"];
+        checks.push(() =>
+          eq(`steps.byStep.${stepName}.split`, stepVal["totalMinutes"], splitSum(s), 0.5),
+        );
+      }
+    }
+    const stepsTotal = steps["total"];
+    const totalSplit = stepsTotal["split"];
+    if (isObj(totalSplit)) {
+      checks.push(() =>
+        eq("steps.total.split", stepsTotal["totalMinutes"], splitSum(totalSplit), 0.5),
+      );
+      const splitParts = parts
+        .filter((p): p is Obj => isObj(p) && isObj(p["split"]))
+        .map((p) => p["split"] as Obj);
+      if (splitParts.length > 0) {
+        const tol = 0.1 * Math.max(1, parts.length);
+        for (const f of ["agentWork", "tests", "lockWait", "ownerWait"]) {
+          checks.push(() =>
+            eq(`steps.total.split.${f}`, totalSplit[f], sumOf(splitParts.map((s) => s[f])), tol),
+          );
+        }
+        const anyNullIdle = splitParts.some((s) => s["idle"] === null);
+        checks.push(() => {
+          if (anyNullIdle) {
+            return totalSplit["idle"] === null
+              ? undefined
+              : "steps.total.split.idle must be null when any step split has idle null";
+          }
+          return eq(
+            "steps.total.split.idle",
+            totalSplit["idle"],
+            sumOf(splitParts.map((s) => s["idle"])),
+            tol,
+          );
+        });
+      }
+    }
   }
 
   const plan = row["plan"];
@@ -2038,6 +2151,68 @@ export function validate(event: unknown): ValidationResult {
     }
     const outcomeCompProblem = compactionBoundsProblem("outcome", e);
     if (outcomeCompProblem !== undefined) return { ok: false, reason: outcomeCompProblem };
+    const isNonNegFinite = (v: unknown): v is number =>
+      typeof v === "number" && Number.isFinite(v) && v >= 0;
+    const timeSplitProblem = (label: string, split: unknown): string | undefined => {
+      if (!isObj(split)) return `${label} must be an object`;
+      for (const f of ["agentWork", "tests", "lockWait", "ownerWait"]) {
+        if (!isNonNegFinite(split[f])) return `${label}.${f} must be a non-negative finite number`;
+      }
+      if (split["idle"] !== null && !isNonNegFinite(split["idle"])) {
+        return `${label}.idle must be a non-negative finite number or null`;
+      }
+      return undefined;
+    };
+    if (isObj(time)) {
+      if (time["split"] !== undefined) {
+        const prob = timeSplitProblem("outcome time.split", time["split"]);
+        if (prob !== undefined) return { ok: false, reason: prob };
+      }
+      if (time["activeSpans"] !== undefined && !Array.isArray(time["activeSpans"])) {
+        return { ok: false, reason: "outcome time.activeSpans must be an array" };
+      }
+    }
+    const outcomeSteps = e["steps"];
+    if (isObj(outcomeSteps)) {
+      const totalStep = outcomeSteps["total"];
+      if (isObj(totalStep) && totalStep["split"] !== undefined) {
+        const prob = timeSplitProblem("outcome steps.total.split", totalStep["split"]);
+        if (prob !== undefined) return { ok: false, reason: prob };
+      }
+      const byStep = outcomeSteps["byStep"];
+      if (isObj(byStep)) {
+        for (const [stepName, stepVal] of Object.entries(byStep)) {
+          if (isObj(stepVal) && stepVal["split"] !== undefined) {
+            const prob = timeSplitProblem(
+              `outcome steps.byStep.${stepName}.split`,
+              stepVal["split"],
+            );
+            if (prob !== undefined) return { ok: false, reason: prob };
+          }
+        }
+      }
+    }
+    const testsLock = e["testsLock"];
+    if (testsLock !== undefined) {
+      if (!isObj(testsLock)) {
+        return { ok: false, reason: "outcome testsLock must be an object" };
+      }
+      if (testsLock["slots"] !== null && !isNonNegInt(testsLock["slots"])) {
+        return {
+          ok: false,
+          reason: "outcome testsLock.slots must be a non-negative integer or null",
+        };
+      }
+      if (!isNonNegFinite(testsLock["heldMinutes"])) {
+        return { ok: false, reason: "outcome testsLock.heldMinutes must be a non-negative number" };
+      }
+      if (!isNonNegFinite(testsLock["waitMinutes"])) {
+        return { ok: false, reason: "outcome testsLock.waitMinutes must be a non-negative number" };
+      }
+      if (!isNonNegInt(testsLock["giveUps"])) {
+        return { ok: false, reason: "outcome testsLock.giveUps must be a non-negative integer" };
+      }
+    }
     const cov = field(e["ship"], "coverage");
     if (cov !== undefined) {
       if (!isObj(cov)) return { ok: false, reason: "outcome ship.coverage must be an object" };
diff --git a/DETAILS.md b/DETAILS.md
index 37619ec72..52ec73b5c 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,16 +349,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2507 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2538 symbols · 61 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>280 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>283 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>295 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
-  nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|576| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|477| n_bkit_core_engine_shared
+  nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
+  n_bkit_core_engine_commands -->|579| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|479| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|166| n_bkit_core_engine_shared
@@ -368,6 +368,7 @@ flowchart LR
   n_bkit_core_engine_commands -->|46| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
   n_bkit_core_engine_ledgers -->|20| n_bkit_core_engine_shared
+  nscripts_harvest -->|20| n_bkit_core_engine_commands
   n_bkit_core_engine_install -->|19| n_bkit_core_engine_checks
   nscripts_harvest -->|19| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
@@ -403,7 +404,7 @@ flowchart LR
   linkStyle 6 stroke:#59636e,stroke-width:6px
   linkStyle 7 stroke:#59636e,stroke-width:6px
   linkStyle 8 stroke:#59636e,stroke-width:6px
-  linkStyle 9 stroke:#59636eb3,stroke-width:3px
+  linkStyle 9 stroke:#59636e,stroke-width:6px
   linkStyle 10 stroke:#59636eb3,stroke-width:3px
   linkStyle 11 stroke:#59636eb3,stroke-width:3px
   linkStyle 12 stroke:#59636eb3,stroke-width:3px
@@ -412,7 +413,7 @@ flowchart LR
   linkStyle 15 stroke:#59636eb3,stroke-width:3px
   linkStyle 16 stroke:#59636eb3,stroke-width:3px
   linkStyle 17 stroke:#59636eb3,stroke-width:3px
-  linkStyle 18 stroke:#59636e80,stroke-width:2px
+  linkStyle 18 stroke:#59636eb3,stroke-width:3px
   linkStyle 19 stroke:#59636e80,stroke-width:2px
   linkStyle 20 stroke:#59636e80,stroke-width:2px
   linkStyle 21 stroke:#59636e80,stroke-width:2px
@@ -421,6 +422,7 @@ flowchart LR
   linkStyle 24 stroke:#59636e80,stroke-width:2px
   linkStyle 25 stroke:#59636e80,stroke-width:2px
   linkStyle 26 stroke:#59636e80,stroke-width:2px
+  linkStyle 27 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graph:packages:end -->
diff --git a/dist/commands/analysis.js b/dist/commands/analysis.js
index 49caadf1e..e265787a2 100644
--- a/dist/commands/analysis.js
+++ b/dist/commands/analysis.js
@@ -20,6 +20,7 @@
 // All computation is advisory + inform-only; never gates any workflow.
 // See DE-34 for the shared-entrypoint + crash-isolation contract.
 import { AGENT_CONTEXT_CAP, UNJUSTIFIED_REASON, compactionBoundsProblem, foldFrom, } from "../ledgers/telemetry.js";
+import { mergeSpans } from "./workflow/time-split.js";
 // ---------------------------------------------------------------------------
 // Counts / rates summary
 // ---------------------------------------------------------------------------
@@ -466,6 +467,133 @@ export function computeRunHosts(rows) {
     }
     return out;
 }
+function percentiles(values) {
+    if (values.length === 0)
+        return { p50: null, p90: null };
+    const sorted = [...values].sort((a, b) => a - b);
+    const p50 = sorted[Math.floor(sorted.length / 2)];
+    const p90 = sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.9) - 1)];
+    return { p50, p90 };
+}
+/** Per-kind p50/p90 across non-failed `build` outcome rows that carry `time.split`. */
+export function computeBuildTimeSplit(rows) {
+    const splitRows = rows.filter((r) => r.by?.workflow === "build" && r.ending !== "failed" && r.time?.split !== undefined);
+    const agentWork = [];
+    const tests = [];
+    const lockWait = [];
+    const ownerWait = [];
+    const idle = [];
+    for (const r of splitRows) {
+        const s = r.time.split;
+        agentWork.push(s.agentWork);
+        tests.push(s.tests);
+        lockWait.push(s.lockWait);
+        ownerWait.push(s.ownerWait);
+        if (typeof s.idle === "number")
+            idle.push(s.idle);
+    }
+    return {
+        runs: splitRows.length,
+        idleMeasuredRuns: idle.length,
+        agentWork: percentiles(agentWork),
+        tests: percentiles(tests),
+        lockWait: percentiles(lockWait),
+        ownerWait: percentiles(ownerWait),
+        idle: percentiles(idle),
+    };
+}
+/** Machine-level `tests` lock busy share, queue time, peak concurrency and advice across all split build runs. */
+export function computeTestsLockBusy(rows) {
+    const splitBuilds = rows
+        .filter((r) => r.by?.workflow === "build" && r.time?.split !== undefined && r.testsLock !== undefined)
+        .sort((a, b) => a.ts - b.ts);
+    if (splitBuilds.length === 0) {
+        return {
+            runs: 0,
+            slots: null,
+            activeWindowMinutes: 0,
+            heldMinutes: 0,
+            busyShare: null,
+            queueMinutes: 0,
+            giveUps: 0,
+            peakConcurrentBuilds: 0,
+            queueingStartsAtBuilds: null,
+            adviceLine: "No split build runs with tests-lock timings recorded yet.",
+        };
+    }
+    let slots = null;
+    let heldMinutes = 0;
+    let queueMinutes = 0;
+    let giveUps = 0;
+    let workAndTests = 0;
+    const allSpans = [];
+    const sweepEvents = [];
+    for (const r of splitBuilds) {
+        const lock = r.testsLock;
+        const time = r.time;
+        const split = time.split;
+        if (typeof lock.slots === "number" && Number.isInteger(lock.slots)) {
+            slots = lock.slots;
+        }
+        heldMinutes += lock.heldMinutes;
+        queueMinutes += lock.waitMinutes;
+        giveUps += lock.giveUps;
+        workAndTests += split.agentWork + split.tests;
+        const runSpans = Array.isArray(time.activeSpans)
+            ? time.activeSpans
+            : time.end > time.start
+                ? [[time.start, time.end]]
+                : [];
+        for (const [a, b] of mergeSpans(runSpans)) {
+            allSpans.push([a, b]);
+            sweepEvents.push({ t: a, delta: 1 }, { t: b, delta: -1 });
+        }
+    }
+    const mergedWindow = mergeSpans(allSpans);
+    const activeWindowMs = mergedWindow.reduce((sum, [a, b]) => sum + (b - a), 0);
+    const activeWindowMinutes = Math.round((activeWindowMs / 60_000) * 10) / 10;
+    sweepEvents.sort((a, b) => a.t - b.t || a.delta - b.delta);
+    let cur = 0;
+    let peakConcurrentBuilds = 0;
+    for (const ev of sweepEvents) {
+        cur += ev.delta;
+        if (cur > peakConcurrentBuilds)
+            peakConcurrentBuilds = cur;
+    }
+    heldMinutes = Math.round(heldMinutes * 10) / 10;
+    queueMinutes = Math.round(queueMinutes * 10) / 10;
+    const busyShare = activeWindowMinutes > 0 && slots !== null && slots > 0
+        ? heldMinutes / (activeWindowMinutes * slots)
+        : null;
+    const testShare = workAndTests > 0 ? heldMinutes / workAndTests : 0;
+    const queueingStartsAtBuilds = slots !== null && slots > 0 && testShare > 0
+        ? Math.max(1, Math.floor(slots / testShare))
+        : null;
+    let adviceLine;
+    if (slots === null || slots <= 0) {
+        adviceLine = "Tests-lock slot count is unrecorded; concurrency threshold unavailable.";
+    }
+    else if (activeWindowMinutes <= 0 || testShare <= 0 || queueingStartsAtBuilds === null) {
+        adviceLine = "No tests-lock hold time recorded; concurrency threshold unavailable.";
+    }
+    else {
+        const slotWord = slots === 1 ? "slot" : "slots";
+        const buildWord = queueingStartsAtBuilds === 1 ? "build" : "builds";
+        adviceLine = `With ${slots} tests-lock ${slotWord} and tests taking ${(testShare * 100).toFixed(0)}% of build work+test time, queueing starts at about ${queueingStartsAtBuilds} concurrent ${buildWord}.`;
+    }
+    return {
+        runs: splitBuilds.length,
+        slots,
+        activeWindowMinutes,
+        heldMinutes,
+        busyShare,
+        queueMinutes,
+        giveUps,
+        peakConcurrentBuilds,
+        queueingStartsAtBuilds,
+        adviceLine,
+    };
+}
 export function computeRunFigures(outcomeRows, counterRows, complianceRows, chatRows = []) {
     const completedRows = outcomeRows.filter((r) => r.ending !== "failed");
     return {
@@ -480,6 +608,8 @@ export function computeRunFigures(outcomeRows, counterRows, complianceRows, chat
         agentContext: computeAgentContext(outcomeRows),
         compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
         hosts: computeRunHosts(outcomeRows),
+        buildTimeSplit: computeBuildTimeSplit(completedRows),
+        testsLockBusy: computeTestsLockBusy(outcomeRows),
     };
 }
 function runFigureLines(label, f) {
diff --git a/dist/commands/stats.js b/dist/commands/stats.js
index 31a7874da..e95c61090 100644
--- a/dist/commands/stats.js
+++ b/dist/commands/stats.js
@@ -85,6 +85,45 @@ function runFigureSections(f, source) {
         out.push(`${f.failures.failedRuns} of ${f.failures.totalRuns} runs failed (${pct(f.failures.failureRate)}).`, "");
         out.push(...table(["Cause", "Failed runs"], f.failures.byCause.map((c) => [c.cause, c.count])));
     }
+    const split = f.buildTimeSplit;
+    if (split.runs > 0) {
+        const fmtMin = (v) => (v === null ? "—" : v.toFixed(1));
+        out.push("### Build time split", "");
+        out.push(...table(["Kind", "Median (min)", "p90 (min)"], [
+            ["Agent work", fmtMin(split.agentWork.p50), fmtMin(split.agentWork.p90)],
+            ["Tests", fmtMin(split.tests.p50), fmtMin(split.tests.p90)],
+            ["Lock wait", fmtMin(split.lockWait.p50), fmtMin(split.lockWait.p90)],
+            ["Owner wait", fmtMin(split.ownerWait.p50), fmtMin(split.ownerWait.p90)],
+            ["Idle", fmtMin(split.idle.p50), fmtMin(split.idle.p90)],
+        ]));
+        out.push(`Idle measured on ${split.idleMeasuredRuns} of ${split.runs} split build runs.`, "");
+    }
+    const lock = f.testsLockBusy;
+    if (lock.runs > 0) {
+        out.push("### Tests lock & concurrency", "");
+        out.push(...table([
+            "Split builds",
+            "Slots",
+            "Active window (min)",
+            "Held (min)",
+            "Busy share",
+            "Queue (min)",
+            "Give-ups",
+            "Peak concurrent",
+        ], [
+            [
+                lock.runs,
+                lock.slots ?? "—",
+                lock.activeWindowMinutes.toFixed(1),
+                lock.heldMinutes.toFixed(1),
+                lock.busyShare === null ? "—" : pct(lock.busyShare),
+                lock.queueMinutes.toFixed(1),
+                lock.giveUps,
+                lock.peakConcurrentBuilds,
+            ],
+        ]));
+        out.push(lock.adviceLine, "");
+    }
     out.push("### Change size vs failures", "");
     out.push(`A run counts as an error when it added failures. Dispatch-size threshold: ${regression.dispatchSizeThreshold} lines added.`, "");
     out.push(...table(["Lines added", "Runs", "Errors", "Error rate"], regression.buckets
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index f67433823..5bcba9881 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -16,12 +16,88 @@ import { appendLedgerRows } from "./ledgers.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { readTestFirst } from "./tests.js";
+import { MARK_ROWS, ownerWaitSpans, splitTimeWindow, testAndLockSpans, } from "./time-split.js";
+export { MARK_ROWS };
 const msOf = (iso) => (typeof iso === "string" ? Date.parse(iso) : NaN);
 /** Minutes to one decimal. */
 export const minutesOf = (ms) => Math.round(ms / 6000) / 10;
-/** `start` to `end`, unix ms. */
-export function timeBlock(start, end) {
-    return { start, end, totalMinutes: minutesOf(end - start) };
+function roundRawSplit(totalMin, raw) {
+    const tests = minutesOf(raw.tests);
+    const lockWait = minutesOf(raw.lockWait);
+    const ownerWait = minutesOf(raw.ownerWait);
+    const idle = raw.idle === null ? null : minutesOf(raw.idle);
+    const nonWork = tests + lockWait + ownerWait + (idle ?? 0);
+    const agentWork = Math.max(0, Math.round((totalMin - nonWork) * 10) / 10);
+    return { agentWork, tests, lockWait, ownerWait, idle };
+}
+/** `start` to `end`, unix ms. When `splitOpts` is supplied, adds `split` and `activeSpans`. */
+export function timeBlock(start, end, splitOpts) {
+    const totalMinutes = minutesOf(end - start);
+    if (splitOpts === undefined)
+        return { start, end, totalMinutes };
+    const rows = splitOpts.rows ?? [];
+    const ownerWait = ownerWaitSpans(rows, splitOpts.closeOpenAtMs);
+    const { testSpans, lockWaitSpans } = testAndLockSpans(rows);
+    const res = splitTimeWindow({
+        fromMs: start,
+        toMs: end,
+        ownerWait,
+        lockWait: lockWaitSpans,
+        tests: testSpans,
+        chatTimestamps: splitOpts.chatTimestamps,
+    });
+    return {
+        start,
+        end,
+        totalMinutes,
+        split: {
+            agentWork: res.agentWork,
+            tests: res.tests,
+            lockWait: res.lockWait,
+            ownerWait: res.ownerWait,
+            idle: res.idle,
+        },
+        activeSpans: res.activeIntervals,
+    };
+}
+/**
+ * Aggregate `tests` lock timings from a run's `test-span` rows, falling back to `test-run` rows
+ * only when no `test-span` row exists so runs emitting both are not double-counted.
+ */
+export function testsLockBlock(rows) {
+    const all = rows;
+    const spans = all.filter((r) => r.type === "test-span");
+    const source = spans.length > 0 ? spans : all.filter((r) => r.type === "test-run");
+    let slots = null;
+    let heldMs = 0;
+    let waitMs = 0;
+    let giveUps = 0;
+    for (const r of source) {
+        if (typeof r.slots === "number" && Number.isInteger(r.slots) && r.slots >= 0) {
+            slots = r.slots;
+        }
+        const lockWaitMs = typeof r.lockWaitMs === "number" && Number.isFinite(r.lockWaitMs) && r.lockWaitMs >= 0
+            ? r.lockWaitMs
+            : 0;
+        waitMs += lockWaitMs;
+        const outcome = typeof r.outcome === "string" ? r.outcome : null;
+        if (outcome === "gave-up" || outcome === "lock-wait") {
+            giveUps++;
+            continue;
+        }
+        const testMs = typeof r.testMs === "number" && Number.isFinite(r.testMs) && r.testMs >= 0
+            ? r.testMs
+            : typeof r.durationMs === "number" && Number.isFinite(r.durationMs) && r.durationMs >= 0
+                ? r.durationMs
+                : 0;
+        heldMs += testMs;
+    }
+    return {
+        slots,
+        heldMinutes: minutesOf(heldMs),
+        waitMinutes: minutesOf(waitMs),
+        giveUps,
+    };
 }
 /** Left out of a run's line counts: plans and run logs, and the ledgers. */
 const LINES_EXCLUDE = [
@@ -96,27 +172,84 @@ export function runStatusRows(events, workflow, startAt) {
         .filter((e) => e.workflow === workflow && typeof e.at === "string" && e.at >= startAt)
         .sort((a, b) => msOf(a.at) - msOf(b.at));
 }
-/** Per step: its step-done rows and the minutes since the row before each, `MARK_ROWS` skipped. */
-export function stepsBlock(all) {
+/**
+ * Per step: its step-done rows and the minutes since the row before each, `MARK_ROWS` skipped.
+ * When `splitOpts` is supplied, computes five-way splits per step (summing raw ms across `n > 1`
+ * occurrences before rounding) and on `total`. Single-argument callers omit `split`.
+ */
+export function stepsBlock(all, splitOpts) {
     const rows = all.filter((r) => !MARK_ROWS.has(r.type));
+    const ownerWait = splitOpts ? ownerWaitSpans(all, splitOpts.closeOpenAtMs) : [];
+    const { testSpans, lockWaitSpans } = splitOpts
+        ? testAndLockSpans(all)
+        : { testSpans: [], lockWaitSpans: [] };
     const ms = {};
     for (let i = 1; i < rows.length; i++) {
         const r = rows[i];
         if (r.type !== "step-done" || typeof r.step !== "string")
             continue;
+        const fromMs = msOf(rows[i - 1].at);
+        const toMs = msOf(r.at);
         const s = (ms[r.step] ??= { n: 0, ms: 0 });
         s.n++;
-        s.ms += Math.max(0, msOf(r.at) - msOf(rows[i - 1].at));
+        s.ms += Math.max(0, toMs - fromMs);
+        if (splitOpts) {
+            const part = splitTimeWindow({
+                fromMs,
+                toMs,
+                ownerWait,
+                lockWait: lockWaitSpans,
+                tests: testSpans,
+                chatTimestamps: splitOpts.chatTimestamps,
+            }).rawMs;
+            if (s.raw === undefined) {
+                s.raw = { ...part };
+            }
+            else {
+                s.raw.agentWork += part.agentWork;
+                s.raw.tests += part.tests;
+                s.raw.lockWait += part.lockWait;
+                s.raw.ownerWait += part.ownerWait;
+                s.raw.idle = s.raw.idle === null || part.idle === null ? null : s.raw.idle + part.idle;
+            }
+        }
     }
-    const byStep = Object.fromEntries(Object.entries(ms).map(([k, v]) => [k, { n: v.n, totalMinutes: minutesOf(v.ms) }]));
+    const byStep = Object.fromEntries(Object.entries(ms).map(([k, v]) => {
+        const totalMinutes = minutesOf(v.ms);
+        return [
+            k,
+            splitOpts && v.raw
+                ? { n: v.n, totalMinutes, split: roundRawSplit(totalMinutes, v.raw) }
+                : { n: v.n, totalMinutes },
+        ];
+    }));
     const parts = Object.values(byStep);
-    return {
-        total: {
-            n: parts.reduce((a, p) => a + p.n, 0),
-            totalMinutes: Math.round(parts.reduce((a, p) => a + p.totalMinutes, 0) * 10) / 10,
-        },
-        byStep,
+    const totalMinutes = Math.round(parts.reduce((a, p) => a + p.totalMinutes, 0) * 10) / 10;
+    const total = {
+        n: parts.reduce((a, p) => a + p.n, 0),
+        totalMinutes,
     };
+    if (splitOpts) {
+        const totalRaw = {
+            agentWork: 0,
+            tests: 0,
+            lockWait: 0,
+            ownerWait: 0,
+            idle: splitOpts.chatTimestamps === null ? null : 0,
+        };
+        for (const v of Object.values(ms)) {
+            if (!v.raw)
+                continue;
+            totalRaw.agentWork += v.raw.agentWork;
+            totalRaw.tests += v.raw.tests;
+            totalRaw.lockWait += v.raw.lockWait;
+            totalRaw.ownerWait += v.raw.ownerWait;
+            totalRaw.idle =
+                totalRaw.idle === null || v.raw.idle === null ? null : totalRaw.idle + v.raw.idle;
+        }
+        total.split = roundRawSplit(totalMinutes, totalRaw);
+    }
+    return { total, byStep };
 }
 /** Every close step's CI dispatch, in order. */
 export function ciList(rows) {
@@ -428,24 +561,62 @@ export function hostChat(env, evidence, log) {
 }
 export { chatFingerprint };
 /**
- * Status rows that mark a moment rather than the end of a piece of work: step minutes skip
- * them. A `test-run` row lands just before its step's own row, so the run counts toward it.
+ * Numeric event timestamps in `[startMs, endMs]` from Claude Code main and subagent transcripts
+ * linked to the run, read via `shared/chats.ts` (never reading prompt text or paths).
+ * Returns `null` on non-Claude hosts or when no matching Claude transcript can be read.
  */
-export const MARK_ROWS = new Set([
-    "session",
-    "owner-pause",
-    "owner-answer",
-    "test-run",
-    "engine-call",
-    "completeness",
-    "invocation",
-    "ci-handoff",
-    "run-commits",
-    "correction-rejected",
-    "correction-candidate",
-    "correction-succeeded",
-    "decision-answer",
-]);
+export function claudeChatTimestamps(startMs, endMs, src, chats = [], log, hosts = []) {
+    const wanted = new Set(chats);
+    const hasSessionId = src.sessionId !== undefined && src.sessionId !== "";
+    if (hasSessionId && !SESSION_ID.test(src.sessionId))
+        return null;
+    if (!hasSessionId) {
+        if (wanted.size === 0)
+            return null;
+        if (hosts.length > 0 && !hosts.includes("claude-code"))
+            return null;
+    }
+    let entries = [];
+    try {
+        entries = listChatsSync(os.homedir(), {
+            platforms: ["claude-code"],
+            ...(src.claudeDir === undefined ? {} : { claudeDir: src.claudeDir }),
+            run: {
+                sessions: [...wanted],
+                start: startMs,
+                ...(hasSessionId ? { chat: { platform: "claude-code", id: src.sessionId } } : {}),
+            },
+        });
+    }
+    catch (err) {
+        log?.(`[bkit-telemetry] claude-code chats not listed: ${err.message}`);
+        return null;
+    }
+    if (entries.length === 0)
+        return null;
+    const stamps = [];
+    let readAny = false;
+    for (const entry of entries) {
+        let chat;
+        try {
+            chat = readChatSync(entry);
+        }
+        catch (err) {
+            log?.(`[bkit-telemetry] claude-code chat not read: ${err.message}`);
+            continue;
+        }
+        readAny = true;
+        const parts = [chat.main, ...chat.subs.map((sub) => sub.records)];
+        for (const records of parts) {
+            for (const r of records) {
+                if (r.kind === "time" && r.time >= startMs && r.time <= endMs) {
+                    stamps.push(r.time);
+                }
+            }
+        }
+    }
+    return readAny ? stamps.sort((a, b) => a - b) : null;
+}
 /** The `session` fingerprints on the run's status rows, in row order, each once. */
 export function runChats(rows) {
     const out = [];
diff --git a/dist/commands/workflow/time-split.js b/dist/commands/workflow/time-split.js
new file mode 100644
index 000000000..0ddc32a48
--- /dev/null
+++ b/dist/commands/workflow/time-split.js
@@ -0,0 +1,322 @@
+/**
+ * Pure five-way time split for workflow runs and steps.
+ *
+ * Zero-import erasable-syntax leaf so both the TypeScript engine (`tsc` / `tsx` / Vitest)
+ * and plain Node scripts (`scripts/harvest/bkit-harvest.mjs` under `node`) import one
+ * source of truth directly.
+ */
+/** A gap between two chat events longer than this is idle: a human wait or an open session. */
+export const IDLE_GAP_MS = 5 * 60_000;
+/**
+ * Status rows that mark a moment rather than the end of a piece of work: step minutes skip
+ * them. A `test-run` or `test-span` row lands inside its step, so it counts toward that step.
+ */
+export const MARK_ROWS = new Set([
+    "session",
+    "owner-pause",
+    "owner-answer",
+    "test-run",
+    "test-span",
+    "engine-call",
+    "completeness",
+    "invocation",
+    "ci-handoff",
+    "run-commits",
+    "correction-rejected",
+    "correction-candidate",
+    "correction-succeeded",
+    "decision-answer",
+]);
+function msOf(iso) {
+    return typeof iso === "string" ? Date.parse(iso) : NaN;
+}
+function finiteNonNeg(v) {
+    return typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : null;
+}
+function tenth(ms) {
+    return Math.round(ms / 6000) / 10;
+}
+/** Event times -> `[start, end]` spans (unix ms); a gap over IDLE_GAP_MS ends a span. */
+export function activeSpans(times) {
+    const sorted = times.filter((t) => Number.isFinite(t)).sort((a, b) => a - b);
+    const spans = [];
+    for (const t of sorted) {
+        const last = spans.at(-1);
+        if (last && t - last[1] <= IDLE_GAP_MS)
+            last[1] = t;
+        else
+            spans.push([t, t]);
+    }
+    return spans.filter(([a, b]) => b > a);
+}
+/** Spans -> one sorted list with overlapping or touching intervals merged. */
+export function mergeSpans(spans) {
+    const valid = spans
+        .filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b) && b > a)
+        .sort((x, y) => x[0] - y[0] || x[1] - y[1]);
+    const out = [];
+    for (const [a, b] of valid) {
+        const last = out.at(-1);
+        if (last && a <= last[1])
+            last[1] = Math.max(last[1], b);
+        else
+            out.push([a, b]);
+    }
+    return out;
+}
+/** Subtract `cut` spans from `base` spans, returning sorted disjoint intervals. */
+export function subtractSpans(base, cut) {
+    const mergedBase = mergeSpans(base);
+    const mergedCut = mergeSpans(cut);
+    if (mergedBase.length === 0 || mergedCut.length === 0)
+        return mergedBase;
+    const out = [];
+    let ci = 0;
+    for (const [bStart, bEnd] of mergedBase) {
+        let cur = bStart;
+        while (ci < mergedCut.length && mergedCut[ci][1] <= cur)
+            ci++;
+        let j = ci;
+        while (j < mergedCut.length && mergedCut[j][0] < bEnd) {
+            const [cStart, cEnd] = mergedCut[j];
+            if (cStart > cur)
+                out.push([cur, Math.min(cStart, bEnd)]);
+            cur = Math.max(cur, cEnd);
+            if (cur >= bEnd)
+                break;
+            j++;
+        }
+        if (cur < bEnd)
+            out.push([cur, bEnd]);
+    }
+    return out;
+}
+/** Milliseconds of `spans` inside `[from, to]`. */
+export function overlapMs(spans, from, to) {
+    if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from)
+        return 0;
+    let total = 0;
+    for (const [a, b] of spans) {
+        const lo = Math.max(a, from);
+        const hi = Math.min(b, to);
+        if (hi > lo)
+            total += hi - lo;
+    }
+    return total;
+}
+function intersectSpans(a, b) {
+    const ma = mergeSpans(a);
+    const mb = mergeSpans(b);
+    const out = [];
+    let i = 0;
+    let j = 0;
+    while (i < ma.length && j < mb.length) {
+        const lo = Math.max(ma[i][0], mb[j][0]);
+        const hi = Math.min(ma[i][1], mb[j][1]);
+        if (hi > lo)
+            out.push([lo, hi]);
+        if (ma[i][1] < mb[j][1])
+            i++;
+        else
+            j++;
+    }
+    return out;
+}
+function spansTotalMs(spans) {
+    let total = 0;
+    for (const [a, b] of spans) {
+        if (b > a)
+            total += b - a;
+    }
+    return total;
+}
+/**
+ * Owner pause stops from `owner-pause` / `owner-answer` rows.
+ * Consecutive `owner-pause` rows while already paused coalesce into the same stop.
+ * When `closeOpenAtMs` is provided, an unanswered stop closes at that timestamp (still marked `open: true`).
+ */
+export function ownerStops(rows, closeOpenAtMs) {
+    const stops = [];
+    let open = null;
+    for (const r of rows) {
+        const at = msOf(r.at);
+        if (!Number.isFinite(at))
+            continue;
+        if (r.type === "owner-pause") {
+            if (open === null) {
+                open = { start: at, reason: typeof r.reason === "string" ? r.reason : null };
+            }
+        }
+        else if (r.type === "owner-answer" && open !== null) {
+            const end = Math.max(open.start, at);
+            stops.push({
+                start: open.start,
+                end,
+                ms: end - open.start,
+                open: false,
+                reason: open.reason,
+            });
+            open = null;
+        }
+    }
+    if (open !== null) {
+        if (typeof closeOpenAtMs === "number" && Number.isFinite(closeOpenAtMs)) {
+            const end = Math.max(open.start, closeOpenAtMs);
+            stops.push({
+                start: open.start,
+                end,
+                ms: end - open.start,
+                open: true,
+                reason: open.reason,
+            });
+        }
+        else {
+            stops.push({
+                start: open.start,
+                end: null,
+                ms: null,
+                open: true,
+                reason: open.reason,
+            });
+        }
+    }
+    return stops;
+}
+/** Merged `[start, end]` owner-wait intervals from status rows. */
+export function ownerWaitSpans(rows, closeOpenAtMs) {
+    const spans = [];
+    for (const stop of ownerStops(rows, closeOpenAtMs)) {
+        if (stop.end !== null && stop.end > stop.start) {
+            spans.push([stop.start, stop.end]);
+        }
+    }
+    return mergeSpans(spans);
+}
+/** Extract merged test-execution and lock-wait intervals from `test-span` and `test-run` rows. */
+export function testAndLockSpans(rows) {
+    const testRaw = [];
+    const lockRaw = [];
+    for (const r of rows) {
+        if (r.type !== "test-span" && r.type !== "test-run")
+            continue;
+        const endedMs = msOf(r.endedAt);
+        const atMs = msOf(r.at);
+        const endMs = Number.isFinite(endedMs) ? endedMs : atMs;
+        if (!Number.isFinite(endMs))
+            continue;
+        const lockWaitMs = finiteNonNeg(r.lockWaitMs) ?? 0;
+        const testMs = finiteNonNeg(r.testMs) ?? finiteNonNeg(r.durationMs);
+        let startMs = msOf(r.startedAt);
+        if (!Number.isFinite(startMs)) {
+            const total = lockWaitMs + (testMs ?? 0);
+            if (total <= 0)
+                continue;
+            startMs = endMs - total;
+        }
+        if (endMs <= startMs)
+            continue;
+        const outcome = typeof r.outcome === "string" ? r.outcome : null;
+        const isWaitOnly = outcome === "lock-wait" || outcome === "gave-up";
+        if (isWaitOnly) {
+            const waitEnd = lockWaitMs > 0 ? Math.min(endMs, startMs + lockWaitMs) : endMs;
+            if (waitEnd > startMs)
+                lockRaw.push([startMs, waitEnd]);
+            continue;
+        }
+        const waitEnd = Math.min(endMs, startMs + lockWaitMs);
+        if (waitEnd > startMs)
+            lockRaw.push([startMs, waitEnd]);
+        const testStart = waitEnd;
+        const testEnd = testMs !== null ? Math.min(endMs, testStart + testMs) : endMs;
+        if (testEnd > testStart)
+            testRaw.push([testStart, testEnd]);
+    }
+    return {
+        testSpans: mergeSpans(testRaw),
+        lockWaitSpans: mergeSpans(lockRaw),
+    };
+}
+/**
+ * Partition `[fromMs, toMs]` into disjoint five-way parts (`agentWork`, `tests`, `lockWait`,
+ * `ownerWait`, `idle`) plus `activeIntervals` and raw millisecond counts.
+ *
+ * Hierarchy: ownerWait > lockWait > tests > remaining (split into agentWork and idle when
+ * chat timestamps or pre-merged chat spans are provided, else idle is null).
+ */
+export function splitTimeWindow(input) {
+    const { fromMs, toMs } = input;
+    const hasChatSpans = input.chatSpans !== undefined && input.chatSpans !== null;
+    const hasChatTimestamps = input.chatTimestamps !== undefined && input.chatTimestamps !== null;
+    const measured = hasChatSpans || hasChatTimestamps;
+    if (!Number.isFinite(fromMs) || !Number.isFinite(toMs) || toMs <= fromMs) {
+        return {
+            agentWork: 0,
+            tests: 0,
+            lockWait: 0,
+            ownerWait: 0,
+            idle: measured ? 0 : null,
+            activeIntervals: [],
+            rawMs: { agentWork: 0, tests: 0, lockWait: 0, ownerWait: 0, idle: measured ? 0 : null },
+        };
+    }
+    const windowSpan = [[fromMs, toMs]];
+    const owner = intersectSpans(windowSpan, input.ownerWait);
+    const lock = subtractSpans(intersectSpans(windowSpan, input.lockWait), owner);
+    const tests = subtractSpans(intersectSpans(windowSpan, input.tests), mergeSpans([...owner, ...lock]));
+    const remaining = subtractSpans(windowSpan, mergeSpans([...owner, ...lock, ...tests]));
+    const ownerMs = spansTotalMs(owner);
+    const lockMs = spansTotalMs(lock);
+    const testsMs = spansTotalMs(tests);
+    let agentWorkMs;
+    let idleMs;
+    let activeIntervals;
+    if (measured) {
+        const boundaries = [];
+        for (const [a, b] of [...owner, ...lock, ...tests]) {
+            boundaries.push(a, b);
+        }
+        let seededActive;
+        if (hasChatSpans) {
+            const mergedChat = mergeSpans(input.chatSpans);
+            const chatPoints = [];
+            for (const [a, b] of mergedChat)
+                chatPoints.push(a, b);
+            seededActive = mergeSpans([...mergedChat, ...activeSpans([...chatPoints, ...boundaries])]);
+        }
+        else {
+            seededActive = activeSpans([...input.chatTimestamps, ...boundaries]);
+        }
+        const activeRemaining = intersectSpans(remaining, seededActive);
+        const remainingMs = spansTotalMs(remaining);
+        agentWorkMs = spansTotalMs(activeRemaining);
+        idleMs = Math.max(0, remainingMs - agentWorkMs);
+        activeIntervals = mergeSpans([...tests, ...lock, ...activeRemaining]);
+    }
+    else {
+        idleMs = null;
+        agentWorkMs = spansTotalMs(remaining);
+        activeIntervals = subtractSpans(windowSpan, owner);
+    }
+    const totalMin = tenth(toMs - fromMs);
+    const ownerWait = tenth(ownerMs);
+    const lockWait = tenth(lockMs);
+    const testsMin = tenth(testsMs);
+    const idleMin = idleMs === null ? null : tenth(idleMs);
+    const nonWork = ownerWait + lockWait + testsMin + (idleMin ?? 0);
+    const agentWork = Math.max(0, Math.round((totalMin - nonWork) * 10) / 10);
+    return {
+        agentWork,
+        tests: testsMin,
+        lockWait,
+        ownerWait,
+        idle: idleMin,
+        activeIntervals,
+        rawMs: {
+            agentWork: agentWorkMs,
+            tests: testsMs,
+            lockWait: lockMs,
+            ownerWait: ownerMs,
+            idle: idleMs,
+        },
+    };
+}
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 7e27cab77..36b164958 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -39,7 +39,7 @@ import { anchorBkitStatus, pushBranch, readAnchor, restoreBranchRows, stampAncho
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, issueParts, parseComments, sortOldestFirst, trackerState, transitionLabels, } from "./issues.js";
 import { EXIT_EMPTY, activeRecord, changedOutside, appendRunCommits, commitBookkeeping, gitRaw, nulList, ownPathCommit, ownSet, removeRecord, appendLedgerRows, runRows, unionLedgers, writeParkedCommits, } from "./ledgers.js";
 import { issueIdOf, readIssueTracker } from "./fids.js";
-import { agentContextBlock, buildBlock, chatFingerprint, ciList, contextSource, hostChat, modelsBlock, planBlock, planFiles, runChats, runHosts, runLines, runStatusRows, stepsBlock, timeBlock, } from "./run-facts.js";
+import { agentContextBlock, buildBlock, chatFingerprint, ciList, claudeChatTimestamps, contextSource, hostChat, modelsBlock, planBlock, planFiles, runChats, runHosts, runLines, runStatusRows, stepsBlock, testsLockBlock, timeBlock, } from "./run-facts.js";
 import { buildSummary, refOf, SUMMARY_WORKFLOWS } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
 import { EXIT_LOCK_BUSY, EXIT_REMOVE_FAILED, EXIT_SPLIT_BUCKET, acquireWorkflowLock, owns, readHolder, readRunsLenient, releaseLock, resolveMonth, workflowLockPath, } from "./locks.js";
@@ -312,9 +312,16 @@ function appendFailedOutcome(tree, status, month, fid, workflow, o, log) {
             .map((r) => normalize(r))
             .filter((r) => byWorkflow(r) === workflow && Number(r.ts) >= startKnown);
     const closingChat = hostChat(process.env, undefined, log);
+    const ctxSrc = contextSource(process.env, closingChat);
+    const runEndMs = startKnown === undefined ? endMs : Math.max(startKnown, endMs);
+    const runChatFps = runChats(runRowsOf);
+    const runHostList = runHosts(runRowsOf);
     const context = startKnown === undefined
         ? undefined
-        : agentContextBlock(startKnown, endMs, contextSource(process.env, closingChat), runChats(runRowsOf), log, runHosts(runRowsOf));
+        : agentContextBlock(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
+    const chatTimestamps = startKnown === undefined
+        ? null
+        : claudeChatTimestamps(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
     const cleanStep = o.failedStep
         ?.split(/[\r\n]+/)
         .map((part) => part.trim())
@@ -327,18 +334,27 @@ function appendFailedOutcome(tree, status, month, fid, workflow, o, log) {
         by: { workflow, step: `${workflow}-fail` },
         summary: `Workflow ${workflow} failed (${o.cause})${stepPart}${shaPart}.`,
         run: { ...(parentSha ? { parentSha } : {}) },
-        time: startKnown === undefined ? null : timeBlock(startKnown, Math.max(startKnown, endMs)),
+        time: startKnown === undefined
+            ? null
+            : timeBlock(startKnown, runEndMs, {
+                rows: runRowsOf,
+                chatTimestamps,
+                closeOpenAtMs: runEndMs,
+            }),
         ending: "failed",
         cause: o.cause,
         ...(cleanStep ? { failedStep: cleanStep } : {}),
         lines,
-        ...(runRowsOf.length > 0 ? { steps: stepsBlock(runRowsOf) } : {}),
+        ...(runRowsOf.length > 0
+            ? { steps: stepsBlock(runRowsOf, { chatTimestamps, closeOpenAtMs: runEndMs }) }
+            : {}),
         ...(ci.length > 0 ? { ci } : {}),
         ledgers: ledgerCounts(tree, workflow, startKnown),
         ...(plan === undefined ? {} : { plan }),
         ...(workflow === "build"
             ? { build: buildBlock(runRowsOf, planFiles(tree, month, fid), runDeferrals()) }
             : {}),
+        testsLock: testsLockBlock(runRowsOf),
         ...(context === undefined ? {} : { context }),
     };
     return appendStats(tree, [outcomeRow], log);
@@ -1450,9 +1466,16 @@ export function closeWorkflow(cwd, o, log) {
             .filter((r) => byWorkflow(r) === workflow && Number(r.ts) >= startKnown);
     const home = os.homedir();
     const closingChat = hostChat(process.env, undefined, log);
+    const ctxSrc = contextSource(process.env, closingChat);
+    const runEndMs = startKnown === undefined ? endMs : Math.max(startKnown, endMs);
+    const runChatFps = runChats(runRowsOf);
+    const runHostList = runHosts(runRowsOf);
     const context = startKnown === undefined
         ? undefined
-        : agentContextBlock(startKnown, endMs, contextSource(process.env, closingChat), runChats(runRowsOf), log, runHosts(runRowsOf));
+        : agentContextBlock(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
+    const chatTimestamps = startKnown === undefined
+        ? null
+        : claudeChatTimestamps(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
     const issue = issueIdOf(o.fid, "github");
     const models = startKnown === undefined
         ? undefined
@@ -1473,11 +1496,13 @@ export function closeWorkflow(cwd, o, log) {
         by,
         summary: `Workflow ${workflow} close ended ${ending} at ${parentSha}${o.prNumber === undefined ? "" : ` (PR ${o.prNumber})`}.`,
         run: { parentSha, ...(o.prNumber === undefined ? {} : { pr: o.prNumber }) },
-        time: startKnown === undefined ? null : timeBlock(startKnown, Math.max(startKnown, endMs)),
+        time: startKnown === undefined
+            ? null
+            : timeBlock(startKnown, runEndMs, { rows: runRowsOf, chatTimestamps }),
         ending,
         ...(o.publish === undefined ? {} : { publish: o.publish }),
         lines,
-        ...(runRowsOf.length > 0 ? { steps: stepsBlock(runRowsOf) } : {}),
+        ...(runRowsOf.length > 0 ? { steps: stepsBlock(runRowsOf, { chatTimestamps }) } : {}),
         ...(ci.length > 0 ? { ci } : {}),
         ledgers: ledgerCounts(where.tree, workflow, startKnown),
         ...(plan === undefined ? {} : { plan }),
@@ -1486,6 +1511,7 @@ export function closeWorkflow(cwd, o, log) {
                 build: buildBlock(runRowsOf, planFiles(where.tree, where.month, o.fid), runDeferrals()),
             }
             : {}),
+        testsLock: testsLockBlock(runRowsOf),
         ...(context === undefined ? {} : { context }),
         ...(models === undefined ? {} : { models }),
         ...(cov ? { ship: { coverage: cov } } : {}),
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index 92a0a1975..faddcb4d2 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -814,6 +814,13 @@ export function totalsProblem(row) {
         }
     }
     const time = row["time"];
+    const splitSum = (split) => sumOf([
+        split["agentWork"],
+        split["tests"],
+        split["lockWait"],
+        split["ownerWait"],
+        split["idle"] === null ? 0 : split["idle"],
+    ]);
     if (isObj(time) && typeof time["start"] === "number" && typeof time["end"] === "number") {
         checks.push(() => eq("time.totalMinutes", time["totalMinutes"], (time["end"] - time["start"]) / 60000, 0.1));
         const spans = time["spans"];
@@ -823,6 +830,47 @@ export function totalsProblem(row) {
             const ms = sumOf(spans.map((s) => (Array.isArray(s) ? Number(s[1]) - Number(s[0]) : 0)));
             checks.push(() => eq("time.activeMinutes", time["activeMinutes"], ms / 60000, 0.1));
         }
+        const timeSplit = time["split"];
+        if (isObj(timeSplit)) {
+            checks.push(() => eq("time.split", time["totalMinutes"], splitSum(timeSplit), 0.5));
+        }
+        const activeSpans = time["activeSpans"];
+        if (Array.isArray(activeSpans)) {
+            checks.push(() => {
+                const start = time["start"];
+                const end = time["end"];
+                let prevEnd = -Infinity;
+                let activeMs = 0;
+                for (const [i, span] of activeSpans.entries()) {
+                    if (!Array.isArray(span) ||
+                        span.length !== 2 ||
+                        typeof span[0] !== "number" ||
+                        typeof span[1] !== "number" ||
+                        !Number.isFinite(span[0]) ||
+                        !Number.isFinite(span[1]) ||
+                        span[1] <= span[0]) {
+                        return `time.activeSpans[${i}] must be a [start, end] pair with end > start`;
+                    }
+                    if (span[0] < start || span[1] > end) {
+                        return `time.activeSpans[${i}] must lie within [time.start, time.end]`;
+                    }
+                    if (span[0] < prevEnd) {
+                        return "time.activeSpans must be sorted and disjoint";
+                    }
+                    prevEnd = span[1];
+                    activeMs += span[1] - span[0];
+                }
+                if (isObj(timeSplit)) {
+                    const expectedActive = sumOf([
+                        timeSplit["agentWork"],
+                        timeSplit["tests"],
+                        timeSplit["lockWait"],
+                    ]);
+                    return eq("time.activeSpans", expectedActive, activeMs / 60000, 0.5);
+                }
+                return undefined;
+            });
+        }
     }
     const steps = row["steps"];
     if (isObj(steps) && isObj(steps["byStep"]) && isObj(steps["total"])) {
@@ -834,6 +882,35 @@ export function totalsProblem(row) {
             const tol = f === "n" ? 0 : 0.1 * Math.max(1, parts.length);
             checks.push(() => eq(`steps.total.${f}`, total, sumOf(parts.map((p) => field(p, f))), tol));
         }
+        for (const [stepName, stepVal] of Object.entries(steps["byStep"])) {
+            if (isObj(stepVal) && isObj(stepVal["split"])) {
+                const s = stepVal["split"];
+                checks.push(() => eq(`steps.byStep.${stepName}.split`, stepVal["totalMinutes"], splitSum(s), 0.5));
+            }
+        }
+        const stepsTotal = steps["total"];
+        const totalSplit = stepsTotal["split"];
+        if (isObj(totalSplit)) {
+            checks.push(() => eq("steps.total.split", stepsTotal["totalMinutes"], splitSum(totalSplit), 0.5));
+            const splitParts = parts
+                .filter((p) => isObj(p) && isObj(p["split"]))
+                .map((p) => p["split"]);
+            if (splitParts.length > 0) {
+                const tol = 0.1 * Math.max(1, parts.length);
+                for (const f of ["agentWork", "tests", "lockWait", "ownerWait"]) {
+                    checks.push(() => eq(`steps.total.split.${f}`, totalSplit[f], sumOf(splitParts.map((s) => s[f])), tol));
+                }
+                const anyNullIdle = splitParts.some((s) => s["idle"] === null);
+                checks.push(() => {
+                    if (anyNullIdle) {
+                        return totalSplit["idle"] === null
+                            ? undefined
+                            : "steps.total.split.idle must be null when any step split has idle null";
+                    }
+                    return eq("steps.total.split.idle", totalSplit["idle"], sumOf(splitParts.map((s) => s["idle"])), tol);
+                });
+            }
+        }
     }
     const plan = row["plan"];
     if (isObj(plan) && isObj(plan["total"]) && Array.isArray(plan["groups"])) {
@@ -1303,6 +1380,69 @@ export function validate(event) {
         const outcomeCompProblem = compactionBoundsProblem("outcome", e);
         if (outcomeCompProblem !== undefined)
             return { ok: false, reason: outcomeCompProblem };
+        const isNonNegFinite = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0;
+        const timeSplitProblem = (label, split) => {
+            if (!isObj(split))
+                return `${label} must be an object`;
+            for (const f of ["agentWork", "tests", "lockWait", "ownerWait"]) {
+                if (!isNonNegFinite(split[f]))
+                    return `${label}.${f} must be a non-negative finite number`;
+            }
+            if (split["idle"] !== null && !isNonNegFinite(split["idle"])) {
+                return `${label}.idle must be a non-negative finite number or null`;
+            }
+            return undefined;
+        };
+        if (isObj(time)) {
+            if (time["split"] !== undefined) {
+                const prob = timeSplitProblem("outcome time.split", time["split"]);
+                if (prob !== undefined)
+                    return { ok: false, reason: prob };
+            }
+            if (time["activeSpans"] !== undefined && !Array.isArray(time["activeSpans"])) {
+                return { ok: false, reason: "outcome time.activeSpans must be an array" };
+            }
+        }
+        const outcomeSteps = e["steps"];
+        if (isObj(outcomeSteps)) {
+            const totalStep = outcomeSteps["total"];
+            if (isObj(totalStep) && totalStep["split"] !== undefined) {
+                const prob = timeSplitProblem("outcome steps.total.split", totalStep["split"]);
+                if (prob !== undefined)
+                    return { ok: false, reason: prob };
+            }
+            const byStep = outcomeSteps["byStep"];
+            if (isObj(byStep)) {
+                for (const [stepName, stepVal] of Object.entries(byStep)) {
+                    if (isObj(stepVal) && stepVal["split"] !== undefined) {
+                        const prob = timeSplitProblem(`outcome steps.byStep.${stepName}.split`, stepVal["split"]);
+                        if (prob !== undefined)
+                            return { ok: false, reason: prob };
+                    }
+                }
+            }
+        }
+        const testsLock = e["testsLock"];
+        if (testsLock !== undefined) {
+            if (!isObj(testsLock)) {
+                return { ok: false, reason: "outcome testsLock must be an object" };
+            }
+            if (testsLock["slots"] !== null && !isNonNegInt(testsLock["slots"])) {
+                return {
+                    ok: false,
+                    reason: "outcome testsLock.slots must be a non-negative integer or null",
+                };
+            }
+            if (!isNonNegFinite(testsLock["heldMinutes"])) {
+                return { ok: false, reason: "outcome testsLock.heldMinutes must be a non-negative number" };
+            }
+            if (!isNonNegFinite(testsLock["waitMinutes"])) {
+                return { ok: false, reason: "outcome testsLock.waitMinutes must be a non-negative number" };
+            }
+            if (!isNonNegInt(testsLock["giveUps"])) {
+                return { ok: false, reason: "outcome testsLock.giveUps must be a non-negative integer" };
+            }
+        }
         const cov = field(e["ship"], "coverage");
         if (cov !== undefined) {
             if (!isObj(cov))
diff --git a/docs/capabilities.md b/docs/capabilities.md
index df18a34f9..20493cb6c 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -89,7 +89,7 @@ Not scanned; run the rollup with `--reachability`.
 
 ## Import-time side effects
 
-15 module-scope side effects in 6 of 132 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
+15 module-scope side effects in 6 of 133 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
 
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
@@ -126,16 +126,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2507 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2538 symbols · 61 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>280 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>283 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>295 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
-  nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|576| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|477| n_bkit_core_engine_shared
+  nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
+  n_bkit_core_engine_commands -->|579| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|479| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|166| n_bkit_core_engine_shared
@@ -145,6 +145,7 @@ flowchart LR
   n_bkit_core_engine_commands -->|46| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
   n_bkit_core_engine_ledgers -->|20| n_bkit_core_engine_shared
+  nscripts_harvest -->|20| n_bkit_core_engine_commands
   n_bkit_core_engine_install -->|19| n_bkit_core_engine_checks
   nscripts_harvest -->|19| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
@@ -180,7 +181,7 @@ flowchart LR
   linkStyle 6 stroke:#59636e,stroke-width:6px
   linkStyle 7 stroke:#59636e,stroke-width:6px
   linkStyle 8 stroke:#59636e,stroke-width:6px
-  linkStyle 9 stroke:#59636eb3,stroke-width:3px
+  linkStyle 9 stroke:#59636e,stroke-width:6px
   linkStyle 10 stroke:#59636eb3,stroke-width:3px
   linkStyle 11 stroke:#59636eb3,stroke-width:3px
   linkStyle 12 stroke:#59636eb3,stroke-width:3px
@@ -189,7 +190,7 @@ flowchart LR
   linkStyle 15 stroke:#59636eb3,stroke-width:3px
   linkStyle 16 stroke:#59636eb3,stroke-width:3px
   linkStyle 17 stroke:#59636eb3,stroke-width:3px
-  linkStyle 18 stroke:#59636e80,stroke-width:2px
+  linkStyle 18 stroke:#59636eb3,stroke-width:3px
   linkStyle 19 stroke:#59636e80,stroke-width:2px
   linkStyle 20 stroke:#59636e80,stroke-width:2px
   linkStyle 21 stroke:#59636e80,stroke-width:2px
@@ -198,6 +199,7 @@ flowchart LR
   linkStyle 24 stroke:#59636e80,stroke-width:2px
   linkStyle 25 stroke:#59636e80,stroke-width:2px
   linkStyle 26 stroke:#59636e80,stroke-width:2px
+  linkStyle 27 stroke:#59636e80,stroke-width:2px
 ```
 
 ## Architecture — modules
@@ -235,11 +237,11 @@ flowchart LR
     n_bkit_core_engine_shared_package_roots[".bkit/core/engine/shared/package-roots<br/>16 symbols · 1 files"]
   end
   subgraph gncustom_telemetry["Telemetry"]
-    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>56 symbols · 1 files"]
+    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>62 symbols · 1 files"]
     n_bkit_core_engine_commands_comply[".bkit/core/engine/commands/comply<br/>20 symbols · 1 files"]
     n_bkit_core_engine_commands_stats[".bkit/core/engine/commands/stats<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_placeholders[".bkit/core/engine/install/placeholders<br/>6 symbols · 1 files"]
-    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>142 symbols · 1 files"]
+    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>145 symbols · 1 files"]
   end
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     subgraph gn_bkit_core_engine_checks[".bkit/core/engine/checks"]
@@ -296,7 +298,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>57 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>60 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>20 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>44 symbols · 1 files"]
@@ -310,6 +312,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>39 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_time_split["time-split<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>122 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>91 symbols · 1 files"]
@@ -352,15 +355,15 @@ flowchart LR
       n_bkit_core_engine_tools_instructions_sources["instructions-sources<br/>52 symbols · 1 files"]
     end
   end
-  nscripts_harvest["scripts/harvest<br/>182 symbols · 3 files"]
+  nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|132| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|84| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_worktrees -->|56| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|51| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_workflows -->|45| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_decisions -->|41| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
@@ -402,12 +405,14 @@ flowchart LR
   n_bkit_core_engine_commands_lib -->|19| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_context -->|19| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_decisions -->|19| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_issues
   n_bkit_core_engine_checks_before_repo -->|18| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_challenge -->|18| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_run_facts -->|18| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tests_base -->|18| n_bkit_core_engine_commands_lib
@@ -416,14 +421,13 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_shared_chats
-  n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_ledgers_compact -->|16| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_shared_chats -->|16| n_bkit_core_engine_shared_json
+  nscripts_harvest -->|16| n_bkit_core_engine_commands_workflow_time_split
   nscripts_harvest -->|16| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_checks_after_index -->|15| n_bkit_core_engine_checks_after_github
   n_bkit_core_engine_commands_ci_ci -->|15| n_bkit_core_engine_commands_workflow_ledgers
@@ -461,6 +465,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|12| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_open_decision -->|12| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_run_facts -->|12| n_bkit_core_engine_commands_workflow_time_split
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
@@ -711,6 +716,7 @@ flowchart LR
   style n_bkit_core_engine_commands_workflow_tests_base stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_tests_changed stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_tests_jump stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_commands_workflow_time_split stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_tracker stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_workflows stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_worktrees stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
@@ -829,7 +835,7 @@ flowchart LR
   linkStyle 87 stroke:#59636e,stroke-width:6px
   linkStyle 88 stroke:#59636e,stroke-width:6px
   linkStyle 89 stroke:#59636e,stroke-width:6px
-  linkStyle 90 stroke:#59636eb3,stroke-width:3px
+  linkStyle 90 stroke:#59636e,stroke-width:6px
   linkStyle 91 stroke:#59636eb3,stroke-width:3px
   linkStyle 92 stroke:#59636eb3,stroke-width:3px
   linkStyle 93 stroke:#59636eb3,stroke-width:3px
@@ -918,8 +924,8 @@ flowchart LR
   linkStyle 176 stroke:#59636eb3,stroke-width:3px
   linkStyle 177 stroke:#59636eb3,stroke-width:3px
   linkStyle 178 stroke:#59636eb3,stroke-width:3px
-  linkStyle 179 stroke:#59636e80,stroke-width:2px
-  linkStyle 180 stroke:#59636e80,stroke-width:2px
+  linkStyle 179 stroke:#59636eb3,stroke-width:3px
+  linkStyle 180 stroke:#59636eb3,stroke-width:3px
   linkStyle 181 stroke:#59636e80,stroke-width:2px
   linkStyle 182 stroke:#59636e80,stroke-width:2px
   linkStyle 183 stroke:#59636e80,stroke-width:2px
@@ -1007,6 +1013,8 @@ flowchart LR
   linkStyle 265 stroke:#59636e80,stroke-width:2px
   linkStyle 266 stroke:#59636e80,stroke-width:2px
   linkStyle 267 stroke:#59636e80,stroke-width:2px
+  linkStyle 268 stroke:#59636e80,stroke-width:2px
+  linkStyle 269 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index d49f8aaeb..a45bfaea6 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -165,8 +165,28 @@ import {
   SKILL_NAME,
   TYPED_CMD,
 } from "../../.bkit/core/engine/shared/chats.ts";
-
-export { chatRuns, expandedCommand, issueRef };
+import {
+  IDLE_GAP_MS,
+  MARK_ROWS,
+  activeSpans,
+  mergeSpans,
+  overlapMs,
+  ownerStops,
+  ownerWaitSpans,
+  splitTimeWindow,
+  testAndLockSpans,
+} from "../../.bkit/core/engine/commands/workflow/time-split.ts";
+
+export {
+  IDLE_GAP_MS,
+  MARK_ROWS,
+  activeSpans,
+  chatRuns,
+  expandedCommand,
+  issueRef,
+  mergeSpans,
+  overlapMs,
+};
 
 export const DEFAULT_SETTLE_HOURS = 24;
 /** Platform of rows written before rows carried one. */
@@ -1010,40 +1030,12 @@ export function chatRow(platform, sessionId, main, subs, repo, history, source,
 }
 
 // ---------------------------------------------------------------------------
-// Active time: spans of a chat with no gap over IDLE_GAP_MS between its events
+// Active time: shared definitions imported from time-split.ts above
 // ---------------------------------------------------------------------------
 
-/** A gap between two events of a chat longer than this is idle: a human wait, or the session left open. */
-export const IDLE_GAP_MS = 5 * 60_000;
 /** Fewest code + test lines for "M per 100 lines": a tiny diff makes the ratio explode. */
 export const LINES_FLOOR = 100;
 
-/** Event times → `[start, end]` spans, unix ms; a gap over IDLE_GAP_MS ends a span. */
-export function activeSpans(times) {
-  const spans = [];
-  for (const t of [...times].sort((a, b) => a - b)) {
-    const last = spans.at(-1);
-    if (last && t - last[1] <= IDLE_GAP_MS) last[1] = t;
-    else spans.push([t, t]);
-  }
-  return spans.filter(([a, b]) => b > a);
-}
-
-/** Spans of several chats → one sorted list with overlaps merged. */
-export function mergeSpans(spans) {
-  const out = [];
-  for (const [a, b] of [...spans].sort((x, y) => x[0] - y[0])) {
-    const last = out.at(-1);
-    if (last && a <= last[1]) last[1] = Math.max(last[1], b);
-    else out.push([a, b]);
-  }
-  return out;
-}
-
-/** Milliseconds of `spans` inside `[from, to]`. */
-export const overlapMs = (spans, from, to) =>
-  spans.reduce((t, [a, b]) => t + Math.max(0, Math.min(b, to) - Math.max(a, from)), 0);
-
 // ---------------------------------------------------------------------------
 // One workflow run (from its run log) → one `run` row
 // ---------------------------------------------------------------------------
@@ -1414,6 +1406,7 @@ const lastClose = (run) =>
 const joinSha = (run) =>
   run.rows.findLast((r) => r.type === "workflow-done")?.parentSha ??
   lastClose(run)?.parentSha ??
+  run.rows.findLast((r) => r.type === "workflow-failed")?.parentSha ??
   null;
 
 /**
@@ -1444,27 +1437,6 @@ export function endingOf(run, dir, ordinal) {
   return "stopped";
 }
 
-/**
- * Audit rows that mark a moment, not the end of a step: a step's minutes run from the row before
- * it that is not one of these. A copy of the engine's `MARK_ROWS`
- * (`.bkit/core/engine/commands/workflow/run-facts.ts`); a test holds the two equal.
- */
-export const MARK_ROWS = new Set([
-  "session",
-  "owner-pause",
-  "owner-answer",
-  "test-run",
-  "engine-call",
-  "completeness",
-  "invocation",
-  "ci-handoff",
-  "run-commits",
-  "correction-rejected",
-  "correction-candidate",
-  "correction-succeeded",
-  "decision-answer",
-]);
-
 /** A run row's key: `<fid fp>:<workflow>:<start>`. */
 const runKey = (slug, fid, workflow, start) =>
   `${fingerprint(`${slug}:${fid}`)}:${workflow}:${start}`;
@@ -1480,16 +1452,8 @@ const runSessions = (run) =>
  * null for the folder's first run.
  */
 export function ownerBlock(run, prev) {
-  const stops = [];
-  let open = null;
-  for (const r of run.rows) {
-    if (r.type === "owner-pause") open ??= { at: msOf(r.at), reason: r.reason ?? null };
-    else if (r.type === "owner-answer" && open) {
-      stops.push({ ms: msOf(r.at) - open.at, open: false, reason: open.reason });
-      open = null;
-    }
-  }
-  if (open) stops.push({ ms: null, open: true, reason: open.reason });
+  const failedAt = run.end?.type === "workflow-failed" ? msOf(run.end.at) : undefined;
+  const stops = ownerStops(run.rows, failedAt);
   const start = msOf(run.rows[0].at);
   return {
     waitBeforeMinutes: prev ? tenth(Math.max(0, start - msOf(prev.last.at))) : null,
@@ -1602,9 +1566,23 @@ export function runRows(dir, repo, history, activity = () => null, usage = () =>
     const end = msOf(run.rows.at(-1).at);
     const issue = n ? issueFp(repo.slug, Number(n)) : null;
     const act = activity(issue, start, end);
+    const failedAt = run.end?.type === "workflow-failed" ? msOf(run.end.at) : undefined;
+    const ownerWait = ownerWaitSpans(run.rows, failedAt);
+    const { testSpans, lockWaitSpans } = testAndLockSpans(run.rows);
+    const activeWindowMs = (from, to) => {
+      const res = splitTimeWindow({
+        fromMs: from,
+        toMs: to,
+        ownerWait,
+        lockWait: lockWaitSpans,
+        tests: testSpans,
+        chatSpans: act.spans,
+      });
+      return res.rawMs.agentWork + res.rawMs.tests + res.rawMs.lockWait;
+    };
     // A step's minutes = time since the row before it that is not a mark row; its active
-    // minutes = the part of that time inside the chats' active spans. Summed in ms; rounded to a
-    // tenth only when written.
+    // minutes = agentWork + tests + lockWait from splitTimeWindow (excluding ownerWait and idle).
+    // Summed in ms; rounded to a tenth only when written.
     const stepMs = {};
     const timed = run.rows.filter((r) => !MARK_ROWS.has(r.type));
     for (let j = 1; j < timed.length; j++) {
@@ -1614,7 +1592,7 @@ export function runRows(dir, repo, history, activity = () => null, usage = () =>
       const from = msOf(timed[j - 1].at);
       s.n++;
       s.ms += msOf(r.at) - from;
-      if (act) s.active += overlapMs(act.spans, from, msOf(r.at));
+      if (act) s.active += activeWindowMs(from, msOf(r.at));
     }
     const stepParts = Object.values(stepMs);
     const steps = {
@@ -1668,7 +1646,7 @@ export function runRows(dir, repo, history, activity = () => null, usage = () =>
         start,
         end,
         totalMinutes: tenth(end - start),
-        activeMinutes: act ? tenth(overlapMs(act.spans, start, end)) : null,
+        activeMinutes: act ? tenth(activeWindowMs(start, end)) : null,
         activeFrom: act ? act.from : null,
         // The log's last row of any kind, rows after the end row included: what `settled` is judged on.
         lastActivity: msOf(run.last.at) || end,
@@ -2421,11 +2399,19 @@ export function latestOutcomes(rows) {
     const workflow = r.by?.workflow ?? r.workflow;
     const group = out[workflow === "utility" ? "utility" : "workflow"];
     const sha = r.run?.parentSha ?? r.parentSha;
-    if (!sha) {
+    const isFailed = r.ending === "failed";
+    const start = r.time?.start;
+    if (!isFailed && !sha) {
       group.push(r);
       continue;
     }
-    const k = [r.repo, workflow, sha].join("\u0000");
+    if (isFailed && start === undefined && !sha) {
+      group.push(r);
+      continue;
+    }
+    const k = isFailed
+      ? [r.repo, workflow, "failed", start ?? sha].join("\u0000")
+      : [r.repo, workflow, sha].join("\u0000");
     const i = at.get(k);
     if (i === undefined) at.set(k, group.push(r) - 1);
     else if ((r.ts ?? 0) >= (group[i].ts ?? 0)) group[i] = r;
@@ -3367,10 +3353,26 @@ export function renderReport(ledgerRows, names, now = Date.now(), logDirs = new
   );
   const wfOf = (r) => r.by?.workflow;
   const outcomes = latestOutcomes(ledgerRows).workflow;
+  const normRepo = (o) =>
+    typeof o.repo === "string" && o.repo
+      ? o.repo.startsWith("fp:")
+        ? o.repo
+        : repoFp(o.repo)
+      : "";
+  const outcomeKey = (o) => {
+    const wf = o.by?.workflow ?? o.workflow;
+    if (o.ending === "failed" && o.time?.start != null) {
+      return `${normRepo(o)}\u0000${wf}\u0000failed\u0000${o.time.start}`;
+    }
+    return o.run?.parentSha ? `${wf}\u0000${o.run.parentSha}` : null;
+  };
   const outcomeBySha = new Map(
-    outcomes.filter((r) => r.run?.parentSha).map((r) => [r.run.parentSha, r]),
+    outcomes.map((r) => [outcomeKey(r), r]).filter(([k]) => k !== null),
   );
-  const outcomeOf = (r) => (r.run.parentSha ? (outcomeBySha.get(r.run.parentSha) ?? null) : null);
+  const outcomeOf = (r) => {
+    const k = outcomeKey(r);
+    return k ? (outcomeBySha.get(k) ?? null) : null;
+  };
   const featureName = (r) => (names.has(r.run.fid) ? names.get(r.run.fid) : name(r.run.issue));
   const churn = (c) => c.added + c.deleted;
   /** Code and test lines a run's own commits changed (git), or null. */
@@ -3891,18 +3893,24 @@ export function runCheck(rows) {
   const byRepo = new Map();
   const of = (fp) =>
     byRepo.get(fp) ?? byRepo.set(fp, { both: 0, outcomeOnly: [], runOnly: [] }).get(fp);
-  const runKey = (fp, sha) => `${fp}\u0000${sha}`;
+  const checkKey = (fp, row) => {
+    if (row.ending === "failed" && row.time?.start != null) {
+      const wf = row.by?.workflow ?? row.workflow ?? "";
+      return `${fp}\u0000${wf}\u0000failed\u0000${row.time.start}`;
+    }
+    return `${fp}\u0000${row.run.parentSha}`;
+  };
   const runs = new Map();
   for (const r of latestRows(rows, "run").values()) {
     if (!r.run?.parentSha || r.scan?.settled === false) continue;
-    runs.set(runKey(r.repo, r.run.parentSha), r);
+    runs.set(checkKey(r.repo, r), r);
   }
   const matched = new Set();
   for (const o of latestOutcomes(rows).workflow) {
     const sha = o.run?.parentSha;
     if (!sha || typeof o.repo !== "string") continue;
     const fp = o.repo.startsWith("fp:") ? o.repo : repoFp(o.repo);
-    const k = runKey(fp, sha);
+    const k = checkKey(fp, o);
     if (runs.has(k)) {
       of(fp).both++;
       matched.add(k);
diff --git a/scripts/harvest/bkit-harvest.test.mjs b/scripts/harvest/bkit-harvest.test.mjs
index 08f3d4589..fd337dec5 100644
--- a/scripts/harvest/bkit-harvest.test.mjs
+++ b/scripts/harvest/bkit-harvest.test.mjs
@@ -3225,14 +3225,11 @@ await test("run row records owner waits and stops", () => {
   assert.deepEqual(w, [], "no roots, no windows");
 });
 
-await test("MARK_ROWS is the engine's", () => {
-  const facts = fs.readFileSync(
-    new URL("../../.bkit/core/engine/commands/workflow/run-facts.ts", import.meta.url),
-    "utf8",
-  );
-  const list = facts.match(/export const MARK_ROWS[^=]*= new Set\((\[[^\]]*\])\)/)?.[1];
-  assert.deepEqual([...MARK_ROWS], JSON.parse(list.replace(/,\s*\]$/, "]")));
-  for (const t of ["engine-call", "completeness"]) assert.ok(MARK_ROWS.has(t), `${t} is a mark row`);
+await test("MARK_ROWS is the engine's", async () => {
+  const timeSplit = await import("../../.bkit/core/engine/commands/workflow/time-split.ts");
+  assert.equal(MARK_ROWS, timeSplit.MARK_ROWS);
+  for (const t of ["engine-call", "completeness", "test-span"])
+    assert.ok(MARK_ROWS.has(t), `${t} is a mark row`);
 });
 
 await test("report shows per-run tokens and owner waits", () => {
@@ -3813,5 +3810,231 @@ await test("the harvest counts each Codex chat and model call once across sessio
   assert.deepEqual(validateTotals(archivedRow), { ok: true });
 });
 
+await test("shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module", async () => {
+  const timeSplit = await import("../../.bkit/core/engine/commands/workflow/time-split.ts");
+  assert.equal(harvestModule.IDLE_GAP_MS, timeSplit.IDLE_GAP_MS);
+  assert.equal(harvestModule.MARK_ROWS, timeSplit.MARK_ROWS);
+  assert.equal(harvestModule.activeSpans, timeSplit.activeSpans);
+  assert.equal(harvestModule.mergeSpans, timeSplit.mergeSpans);
+  assert.equal(harvestModule.overlapMs, timeSplit.overlapMs);
+  assert.ok(MARK_ROWS.has("test-span"), "MARK_ROWS includes test-span");
+
+  const dir = path.join(tmp, "shared-split", "docs", "plans", "202612", "logs", "952-split");
+  fs.mkdirSync(dir, { recursive: true });
+  // 20-minute build with 7-min lockWait [1..8], 8-min tests [8..16], and 2-min ownerWait [16..18].
+  const rows = [
+    status(0, "workflow-started", { workflow: "build" }),
+    status(16, "test-span", {
+      workflow: "build",
+      step: "build-plan-tasks",
+      startedAt: at(1),
+      endedAt: at(16),
+      lockWaitMs: 7 * 60_000,
+      testMs: 8 * 60_000,
+      outcome: "ran",
+      slots: 2,
+    }),
+    status(16, "owner-pause", { workflow: "build", reason: "decision" }),
+    status(18, "owner-answer", { workflow: "build" }),
+    step(20, "build", "build-plan-tasks"),
+    status(20, "workflow-done", { workflow: "build" }),
+  ];
+  fs.writeFileSync(path.join(dir, "status.jsonl"), rows.join(""));
+
+  // Chat spans exist only at [0..1] and [18..20]; >5-min lockWait + tests spans must NOT be idle,
+  // while ownerWait [16..18] IS excluded from activeMinutes.
+  const chatSpans = [
+    [ms(0), ms(1)],
+    [ms(18), ms(20)],
+  ];
+  const [run] = runRows(
+    dir,
+    { slug: "acme/widget", root: null },
+    [],
+    () => ({ spans: chatSpans, from: "chat" }),
+  );
+  assert.equal(run.time.activeMinutes, 18);
+  assert.equal(run.steps.byStep["build-plan-tasks"].activeMinutes, 18);
+  assert.equal(run.owner.total.minutes, 2);
+});
+
+await test("latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs", () => {
+  const sha = "a".repeat(40);
+  const fp = repoFp("acme/widget");
+  const fid = fingerprint("acme/widget:952-join");
+  const issue = issueFp("acme/widget", 952);
+
+  const doneOutcome = {
+    schema: SCHEMA,
+    ts: ms(30),
+    kind: "outcome",
+    repo: fp,
+    bkit: { version: "6.3.0" },
+    by: { workflow: "build", step: "build-close-workflow" },
+    summary: "Closed build run.",
+    run: { parentSha: sha },
+    time: { start: ms(0), end: ms(25), totalMinutes: 25 },
+    ending: "done",
+    ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+  };
+  const failOutcome1 = {
+    schema: SCHEMA,
+    ts: ms(12),
+    kind: "outcome",
+    repo: fp,
+    bkit: { version: "6.3.0" },
+    by: { workflow: "build", step: "build-fail" },
+    summary: "First failed build attempt.",
+    run: { parentSha: sha },
+    time: { start: ms(5), end: ms(12), totalMinutes: 7 },
+    ending: "failed",
+    cause: "step-error",
+    ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+  };
+  const failOutcome2 = {
+    schema: SCHEMA,
+    ts: ms(50),
+    kind: "outcome",
+    repo: fp,
+    bkit: { version: "6.3.0" },
+    by: { workflow: "build", step: "build-fail" },
+    summary: "Second failed build attempt after close.",
+    run: { parentSha: sha },
+    time: { start: ms(40), end: ms(50), totalMinutes: 10 },
+    ending: "failed",
+    cause: "max-attempts",
+    ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+  };
+
+  const makeRun = (startMin, endMin, ending, parentSha, n) => ({
+    schema: SCHEMA,
+    ts: ms(endMin),
+    kind: "run",
+    key: `${fid}:build:${ms(startMin)}`,
+    repo: fp,
+    bkit: { version: "6.3.0" },
+    by: { workflow: "build", step: "scan" },
+    summary: `Run #${n}.`,
+    run: { fid, issue, n, parentSha, parentShas: parentSha ? [parentSha] : [] },
+    time: {
+      start: ms(startMin),
+      end: ms(endMin),
+      totalMinutes: endMin - startMin,
+      activeMinutes: null,
+      activeFrom: null,
+      lastActivity: ms(endMin),
+    },
+    ending,
+    ci: [],
+    steps: { total: { n: 0, totalMinutes: 0, activeMinutes: null }, byStep: {} },
+    owner: { waitBeforeMinutes: null, total: { stops: 0, minutes: 0 }, stops: [] },
+    usage: null,
+    scan: { rows: 2, afterEnd: 0, settled: true },
+  });
+
+  const rows = [
+    doneOutcome,
+    failOutcome1,
+    failOutcome2,
+    makeRun(0, 25, "done", sha, 1),
+    makeRun(5, 12, "failed", sha, 2),
+    makeRun(40, 50, "failed", sha, 3),
+    // Pre-#952 failed run with parentSha: null must be skipped without flooding runOnly or crashing renderRunCheck.
+    makeRun(60, 65, "failed", null, 4),
+  ];
+
+  const latest = latestOutcomes(rows).workflow;
+  assert.equal(latest.length, 3, "closed run and both failed runs at same parentSha stay distinct");
+  assert.equal(latest.filter((o) => o.ending === "done").length, 1);
+  assert.equal(latest.filter((o) => o.ending === "failed").length, 2);
+
+  const checked = runCheck(rows);
+  const entry = checked.get(fp);
+  assert.equal(entry.both, 3);
+  assert.deepEqual(entry.outcomeOnly, []);
+  assert.deepEqual(entry.runOnly, []);
+  const rendered = renderRunCheck(checked, new Map([[fp, "acme/widget"]]));
+  assert.match(rendered, /acme\/widget \| 3 \| 0 \| 0/);
+});
+
+await test("renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start", () => {
+  const fpAlpha = repoFp("acme/alpha");
+  const fpBeta = repoFp("acme/beta");
+  const fidAlpha = fingerprint("acme/alpha:101-alpha");
+  const fidBeta = fingerprint("acme/beta:202-beta");
+  const issueAlpha = issueFp("acme/alpha", 101);
+  const issueBeta = issueFp("acme/beta", 202);
+  const shaAlpha = "b".repeat(40);
+  const shaBeta = "c".repeat(40);
+  const sharedStart = ms(10);
+
+  const makeFailedOutcome = (repo, sha, tasks, tsMin) => ({
+    schema: SCHEMA,
+    ts: ms(tsMin),
+    kind: "outcome",
+    repo,
+    bkit: { version: "6.3.0" },
+    by: { workflow: "build", step: "build-fail" },
+    summary: "Failed build attempt.",
+    run: { parentSha: sha },
+    time: { start: sharedStart, end: ms(tsMin), totalMinutes: tsMin - 10 },
+    ending: "failed",
+    cause: "step-error",
+    plan: { total: { tasks } },
+    ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+  });
+
+  const makeFailedRun = (repo, fid, issue, sha, endMin) => ({
+    schema: SCHEMA,
+    ts: ms(endMin),
+    kind: "run",
+    key: `${fid}:build:${sharedStart}`,
+    repo,
+    bkit: { version: "6.3.0" },
+    by: { workflow: "build", step: "scan" },
+    summary: "Failed build run.",
+    run: { fid, issue, n: 1, parentSha: sha, parentShas: [sha] },
+    time: {
+      start: sharedStart,
+      end: ms(endMin),
+      totalMinutes: endMin - 10,
+      activeMinutes: null,
+      activeFrom: null,
+      lastActivity: ms(endMin),
+    },
+    ending: "failed",
+    ci: [],
+    steps: { total: { n: 0, totalMinutes: 0, activeMinutes: null }, byStep: {} },
+    owner: { waitBeforeMinutes: null, total: { stops: 0, minutes: 0 }, stops: [] },
+    usage: null,
+    scan: { rows: 2, afterEnd: 0, settled: true },
+  });
+
+  const names = new Map([
+    [fpAlpha, "alpha"],
+    [fpBeta, "beta"],
+    [issueAlpha, "alpha#101"],
+    [issueBeta, "beta#202"],
+    [fidAlpha, "101-alpha"],
+    [fidBeta, "202-beta"],
+  ]);
+
+  const md = renderReport(
+    [
+      ...readLedger(statsFile),
+      // Raw slug repo on outcome vs fingerprinted repo on run must still match, and must not collide with beta at same time.start.
+      makeFailedOutcome("acme/alpha", shaAlpha, 4, 20),
+      makeFailedOutcome(fpBeta, shaBeta, 9, 25),
+      makeFailedRun(fpAlpha, fidAlpha, issueAlpha, shaAlpha, 20),
+      makeFailedRun(fpBeta, fidBeta, issueBeta, shaBeta, 25),
+    ],
+    names,
+    T0 + DAY,
+  );
+
+  assert.match(md, /\| alpha#101 \| 101-alpha \| build \| 0 \| - \| - \| - \| 10 \| - \| 4 \|/);
+  assert.match(md, /\| beta#202 \| 202-beta \| build \| 0 \| - \| - \| - \| 15 \| - \| 9 \|/);
+});
+
 fs.rmSync(tmp, { recursive: true, force: true });
 endRoot();
