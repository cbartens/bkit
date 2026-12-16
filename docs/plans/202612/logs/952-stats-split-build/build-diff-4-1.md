diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index e539a4bf0..b6e884822 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -82,7 +82,7 @@ import { appendFeature } from "./roadmap.js";
 import { detect } from "./runtime.js";
 import { FID_PATTERNS } from "./fids.js";
 import { defaultRange } from "./feature-base.js";
-import { stepBase } from "./step-base.js";
+import { branchFid, stepBase } from "./step-base.js";
 import { readRuns, readStatusRows, readStatusRowsAt } from "./status.js";
 import { declaredName, testSource } from "./test-blocks.js";
 import {
@@ -1006,6 +1006,7 @@ function runPush(cwd: string, args: string[], branch: string) {
   });
   if (status !== null) {
     appendTestSpan(cwd, {
+      fid: branchFid(cwd),
       step: "branches-push",
       startedAt,
       endedAt,
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 9709e2040..cd34f9eda 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -7,7 +7,7 @@ import { DatabaseSync } from "node:sqlite";
 
 import { afterEach, describe, expect, it, vi } from "vitest";
 
-import { type StatusEvent, appendLine, recordAction } from "../../ledgers/status";
+import { type StatusEvent, type StatusRow, appendLine, recordAction } from "../../ledgers/status";
 import { foldFrom, SCHEMA, totalsProblem, validate } from "../../ledgers/telemetry";
 import { appendLedgerRows } from "./ledgers";
 import { readStatusEvents } from "./status";
@@ -76,7 +76,7 @@ function repo() {
   return { cwd, base };
 }
 
-type Row = StatusEvent & Record<string, unknown>;
+type Row = StatusRow;
 const T0 = Date.parse("2026-10-01T00:00:00Z");
 /** A status row's step, or its type for a row with no step. */
 const labelOf = (r: StatusEvent): string => ("step" in r ? String(r.step) : r.type);
@@ -2716,4 +2716,183 @@ describe("five-way time split helpers in run-facts", () => {
       giveUps: 1,
     });
   });
+
+  it("stepsBlock produces validate-clean total.split across many short steps without rounding drift", () => {
+    const stepMs = 2_900;
+    const rows: Row[] = [
+      { type: "workflow-started", workflow: "build", at: new Date(T0).toISOString() } as Row,
+    ];
+    for (let i = 0; i < 12; i++) {
+      const startMs = T0 + i * stepMs;
+      const endMs = startMs + stepMs;
+      rows.push({
+        type: "test-span",
+        workflow: "build",
+        step: `build-short-${i}`,
+        at: new Date(endMs).toISOString(),
+        startedAt: new Date(startMs).toISOString(),
+        endedAt: new Date(endMs).toISOString(),
+        lockWaitMs: 0,
+        testMs: stepMs,
+        outcome: "acquired",
+        slots: 1,
+      } as Row);
+      rows.push({
+        type: "step-done",
+        workflow: "build",
+        step: `build-short-${i}`,
+        at: new Date(endMs).toISOString(),
+      } as Row);
+    }
+
+    const steps = stepsBlock(rows, { chatTimestamps: [T0, T0 + 12 * stepMs] });
+    expect(steps.total.n).toBe(12);
+    expect(steps.total.totalMinutes).toBe(0);
+    expect(steps.total.split).toEqual({
+      agentWork: 0,
+      tests: 0,
+      lockWait: 0,
+      ownerWait: 0,
+      idle: 0,
+    });
+
+    const outcomeRow = {
+      schema: SCHEMA,
+      ts: T0,
+      kind: "outcome",
+      repo: "o/r",
+      bkit: { version: "1.0.0" },
+      by: { workflow: "build", step: "build-close-workflow" },
+      summary: "Workflow build close ended done.",
+      run: { parentSha: "a".repeat(40) },
+      time: null,
+      ending: "done",
+      ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+      steps,
+    };
+    expect(totalsProblem(outcomeRow)).toBeUndefined();
+    expect(validate(outcomeRow)).toEqual({ ok: true });
+  });
+
+  it("claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps", () => {
+    const SID = "22222222-3333-4444-5555-666666666666";
+
+    // Case 1: unreadable transcript file (0o000)
+    const dirUnreadable = tmp();
+    const projUnreadable = path.join(dirUnreadable, "projects", "-tmp-unreadable");
+    fs.mkdirSync(projUnreadable, { recursive: true });
+    const unreadableFile = path.join(projUnreadable, `${SID}.jsonl`);
+    fs.writeFileSync(
+      unreadableFile,
+      JSON.stringify({
+        type: "user",
+        timestamp: isoAt(5),
+        message: { role: "user", content: [{ type: "text", text: "ok" }] },
+      }) + "\n",
+    );
+    fs.chmodSync(unreadableFile, 0o000);
+    let unreadableStamps: number[] | null;
+    try {
+      unreadableStamps = claudeChatTimestamps(T0, T0 + 20 * MIN, {
+        sessionId: SID,
+        claudeDir: dirUnreadable,
+      });
+    } finally {
+      fs.chmodSync(unreadableFile, 0o644);
+    }
+    expect(unreadableStamps).toBeNull();
+
+    // Case 2: timestamp-less / corrupt JSONL transcript
+    const dirNoTs = tmp();
+    const projNoTs = path.join(dirNoTs, "projects", "-tmp-no-ts");
+    fs.mkdirSync(projNoTs, { recursive: true });
+    fs.writeFileSync(
+      path.join(projNoTs, `${SID}.jsonl`),
+      [
+        JSON.stringify({ type: "user", message: { role: "user", content: [] } }),
+        "not-valid-json",
+      ].join("\n") + "\n",
+    );
+    const noTsStamps = claudeChatTimestamps(T0, T0 + 20 * MIN, {
+      sessionId: SID,
+      claudeDir: dirNoTs,
+    });
+    expect(noTsStamps).toBeNull();
+
+    // Downstream timeBlock treats null timestamps as unmeasured idle (not 100% idle).
+    const tb = timeBlock(T0, T0 + 20 * MIN, { rows: [], chatTimestamps: noTsStamps });
+    expect(tb.split).toEqual({
+      agentWork: 20,
+      tests: 0,
+      lockWait: 0,
+      ownerWait: 0,
+      idle: null,
+    });
+    expect(tb.activeSpans).toEqual([[T0, T0 + 20 * MIN]]);
+  });
+
+  it("testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes", () => {
+    const rows = [
+      { type: "workflow-started", workflow: "build", at: isoAt(0) },
+      {
+        type: "test-span",
+        workflow: "build",
+        step: "build-group-gate",
+        at: isoAt(2),
+        startedAt: isoAt(0.5),
+        endedAt: isoAt(2),
+        lockWaitMs: 0.5 * MIN,
+        testMs: 1 * MIN,
+        outcome: "acquired",
+        slots: 2,
+      },
+      {
+        type: "test-span",
+        workflow: "build",
+        step: "tests-red",
+        at: isoAt(6),
+        startedAt: isoAt(3),
+        endedAt: isoAt(6),
+        lockWaitMs: 0,
+        testMs: 3 * MIN,
+        outcome: "acquired",
+        slots: null,
+      },
+      {
+        type: "test-span",
+        workflow: "build",
+        step: "build-group-gate",
+        at: isoAt(9),
+        startedAt: isoAt(7),
+        endedAt: isoAt(9),
+        lockWaitMs: 0,
+        testMs: 2 * MIN,
+        outcome: "refused",
+        slots: 2,
+      },
+      {
+        type: "test-span",
+        workflow: "build",
+        step: "tests-green",
+        at: isoAt(10),
+        startedAt: isoAt(9.5),
+        endedAt: isoAt(10),
+        lockWaitMs: 0,
+        testMs: 0.5 * MIN,
+        outcome: "acquired",
+        slots: 0,
+      },
+    ] as unknown as Array<StatusEvent & Record<string, unknown>>;
+
+    expect(testsLockBlock(rows)).toEqual({
+      slots: 2,
+      heldMinutes: 1,
+      waitMinutes: 0.5,
+      giveUps: 0,
+    });
+
+    // Lock-free test execution remains counted in time.split.tests.
+    const tb = timeBlock(T0, T0 + 10 * MIN, { rows, chatTimestamps: null });
+    expect(tb.split?.tests).toBeGreaterThanOrEqual(4);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index d092c81c0..44a6fd061 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -8,7 +8,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 import * as vm from "node:vm";
 
-import type { StatusEvent } from "../../ledgers/status.js";
+import type { StatusEvent, StatusRow } from "../../ledgers/status.js";
 import {
   foldFrom,
   type BuildBlock,
@@ -57,7 +57,7 @@ import {
 
 export { MARK_ROWS };
 
-type Row = StatusEvent & Record<string, unknown>;
+type Row = StatusRow;
 
 const msOf = (iso: unknown) => (typeof iso === "string" ? Date.parse(iso) : NaN);
 /** Minutes to one decimal. */
@@ -70,12 +70,17 @@ export interface TimeSplitOptions {
 }
 
 function roundRawSplit(totalMin: number, raw: RawSplitMs): TimeSplit {
-  const tests = minutesOf(raw.tests);
-  const lockWait = minutesOf(raw.lockWait);
-  const ownerWait = minutesOf(raw.ownerWait);
-  const idle = raw.idle === null ? null : minutesOf(raw.idle);
-  const nonWork = tests + lockWait + ownerWait + (idle ?? 0);
-  const agentWork = Math.max(0, Math.round((totalMin - nonWork) * 10) / 10);
+  let remaining = Math.max(0, Math.round(totalMin * 10));
+  const cap = (ms: number): number => {
+    const tenths = Math.min(remaining, Math.max(0, Math.round(ms / 6000)));
+    remaining -= tenths;
+    return tenths / 10;
+  };
+  const ownerWait = cap(raw.ownerWait);
+  const lockWait = cap(raw.lockWait);
+  const tests = cap(raw.tests);
+  const idle = raw.idle === null ? null : cap(raw.idle);
+  const agentWork = remaining / 10;
   return { agentWork, tests, lockWait, ownerWait, idle };
 }
 
@@ -122,8 +127,10 @@ export function testsLockBlock(rows: Row[]): TestsLockBlock {
   let waitMs = 0;
   let giveUps = 0;
   for (const r of source) {
-    if (typeof r.slots === "number" && Number.isInteger(r.slots) && r.slots >= 0) {
-      slots = r.slots;
+    const rowSlots =
+      typeof r.slots === "number" && Number.isInteger(r.slots) && r.slots >= 1 ? r.slots : null;
+    if (rowSlots !== null) {
+      slots = rowSlots;
     }
     const lockWaitMs =
       typeof r.lockWaitMs === "number" && Number.isFinite(r.lockWaitMs) && r.lockWaitMs >= 0
@@ -135,6 +142,7 @@ export function testsLockBlock(rows: Row[]): TestsLockBlock {
       giveUps++;
       continue;
     }
+    if (rowSlots === null || outcome === "refused") continue;
     const testMs =
       typeof r.testMs === "number" && Number.isFinite(r.testMs) && r.testMs >= 0
         ? r.testMs
@@ -218,8 +226,12 @@ export function runLines(cwd: string, first: string, last: string): LinesBlock |
 }
 
 /** The run's status rows of `workflow` from its start row on, in `at` order. */
-export function runStatusRows(events: StatusEvent[], workflow: string, startAt: string): Row[] {
-  return (events as Row[])
+export function runStatusRows(
+  events: StatusEvent[],
+  workflow: string,
+  startAt: string,
+): Array<StatusEvent & Record<string, unknown>> {
+  return (events as Array<StatusEvent & Record<string, unknown>>)
     .filter((e) => e.workflow === workflow && typeof e.at === "string" && e.at >= startAt)
     .sort((a, b) => msOf(a.at) - msOf(b.at));
 }
@@ -285,23 +297,27 @@ export function stepsBlock(
     totalMinutes,
   };
   if (splitOpts) {
-    const totalRaw: RawSplitMs = {
-      agentWork: 0,
-      tests: 0,
-      lockWait: 0,
-      ownerWait: 0,
-      idle: splitOpts.chatTimestamps === null ? null : 0,
-    };
-    for (const v of Object.values(ms)) {
-      if (!v.raw) continue;
-      totalRaw.agentWork += v.raw.agentWork;
-      totalRaw.tests += v.raw.tests;
-      totalRaw.lockWait += v.raw.lockWait;
-      totalRaw.ownerWait += v.raw.ownerWait;
-      totalRaw.idle =
-        totalRaw.idle === null || v.raw.idle === null ? null : totalRaw.idle + v.raw.idle;
+    const round1 = (n: number) => Math.round(n * 10) / 10;
+    let agentWork = 0;
+    let tests = 0;
+    let lockWait = 0;
+    let ownerWait = 0;
+    let idle: number | null = splitOpts.chatTimestamps === null ? null : 0;
+    for (const p of parts) {
+      if (!p.split) continue;
+      agentWork += p.split.agentWork;
+      tests += p.split.tests;
+      lockWait += p.split.lockWait;
+      ownerWait += p.split.ownerWait;
+      idle = idle === null || p.split.idle === null ? null : idle + p.split.idle;
     }
-    total.split = roundRawSplit(totalMinutes, totalRaw);
+    total.split = {
+      agentWork: round1(agentWork),
+      tests: round1(tests),
+      lockWait: round1(lockWait),
+      ownerWait: round1(ownerWait),
+      idle: idle === null ? null : round1(idle),
+    };
   }
   return { total, byStep };
 }
@@ -357,7 +373,7 @@ export function planBlock(
   tree: string,
   month: string,
   fid: string,
-  events: StatusEvent[],
+  events: StatusRow[],
 ): PlanBlock | undefined {
   const [file] = planFiles(tree, month, fid);
   if (file === undefined) return undefined;
@@ -724,7 +740,6 @@ export function claudeChatTimestamps(
   }
   if (entries.length === 0) return null;
   const stamps: number[] = [];
-  let readAny = false;
   for (const entry of entries) {
     let chat: ChatContents;
     try {
@@ -733,7 +748,6 @@ export function claudeChatTimestamps(
       log?.(`[bkit-telemetry] claude-code chat not read: ${(err as Error).message}`);
       continue;
     }
-    readAny = true;
     const parts = [chat.main, ...chat.subs.map((sub) => sub.records)];
     for (const records of parts) {
       for (const r of records) {
@@ -743,7 +757,11 @@ export function claudeChatTimestamps(
       }
     }
   }
-  return readAny ? stamps.sort((a, b) => a - b) : null;
+  if (stamps.length === 0) {
+    log?.("[bkit-telemetry] claude-code chats yielded no timestamps in run window");
+    return null;
+  }
+  return stamps.sort((a, b) => a - b);
 }
 
 /** The `session` fingerprints on the run's status rows, in row order, each once. */
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index de3df1eb1..9be75adbf 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -792,6 +792,7 @@ function diagnoseFailures(
   });
   for (const span of diagSpans) {
     appendTestSpan(top, {
+      file: statusPath,
       step: "tests-base",
       startedAt: span.startedAt,
       endedAt: span.endedAt,
@@ -1031,6 +1032,7 @@ export const testsBaseVerb: VerbSpec = {
         refuseUnsafeTarget(top, targetLog, "file", targetLog);
         const ran = runTestFile(tmp, f, targetLog);
         appendTestSpan(top, {
+          file: statusPath,
           step: "tests-base",
           startedAt: ran.startedAt,
           endedAt: ran.endedAt,
diff --git a/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
index 0ccf06da9..9c00ff3a5 100644
--- a/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts
@@ -1090,4 +1090,117 @@ describe("test-span and test-run timing rows across workflow commands", () => {
     const receipt = JSON.parse(fs.readFileSync(receiptFile, "utf-8")) as Record<string, unknown>;
     expect(receipt).toMatchObject({ sha: headSha, gate: GATE, passed: true });
   });
+
+  it("branches push records a test-span row when another IN_PROGRESS status log exists in the repo", () => {
+    const month = new Date().toISOString().slice(0, 7).replace("-", "");
+    const remote = path.join(tmp, "origin.git");
+    spawnSync("git", ["init", "--bare", "-q", remote], { env, encoding: "utf-8" });
+    git("remote", "add", "origin", remote);
+    git("push", "-q", "-u", "origin", "dev");
+
+    git("checkout", "-q", "-b", "feat/952-push-multi");
+    fs.writeFileSync(path.join(cwd, "src", "feature.ts"), "export const ok = true;\n");
+    git("add", "src/feature.ts");
+    git("commit", "-q", "-m", "feat(952-push-multi): add feature");
+
+    const ownStatus = path.join(cwd, `docs/plans/${month}/logs/952-push-multi/status.jsonl`);
+    const siblingStatus = path.join(cwd, `docs/plans/${month}/logs/999-other-run/status.jsonl`);
+    for (const file of [ownStatus, siblingStatus]) {
+      fs.mkdirSync(path.dirname(file), { recursive: true });
+      fs.writeFileSync(
+        file,
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-15T10:00:00.000Z",
+        }) + "\n",
+      );
+    }
+
+    const hookPath = path.join(cwd, ".git", "hooks", "pre-push");
+    fs.writeFileSync(
+      hookPath,
+      `#!/bin/sh\nexec "${requireTsx()}" "${CLI}" ci push-gate --gate=${GATE}\n`,
+      { mode: 0o755 },
+    );
+
+    const push = spawnSync(
+      requireTsx(),
+      [CLI, "branches", "push", "--mode=feature", "--set-upstream", "--json"],
+      {
+        cwd,
+        env,
+        encoding: "utf-8",
+        timeout: BUDGET.testTimeout,
+      },
+    );
+    expect(push.status, push.stderr).toBe(0);
+
+    const ownSpans = readJsonl(ownStatus).filter((r) => r.type === "test-span");
+    expect(ownSpans).toHaveLength(1);
+    expect(ownSpans[0]).toMatchObject({
+      type: "test-span",
+      workflow: "build",
+      step: "branches-push",
+      slots: 1,
+    });
+    expect(typeof ownSpans[0]!.testMs).toBe("number");
+    expect(typeof ownSpans[0]!.lockWaitMs).toBe("number");
+
+    const siblingSpans = readJsonl(siblingStatus).filter((r) => r.type === "test-span");
+    expect(siblingSpans).toHaveLength(0);
+  });
+
+  it("tests base records a test-span row when another IN_PROGRESS status log exists in the repo", () => {
+    const month = new Date().toISOString().slice(0, 7).replace("-", "");
+    const remote = path.join(tmp, "origin.git");
+    spawnSync("git", ["init", "--bare", "-q", remote], { env, encoding: "utf-8" });
+    git("remote", "add", "origin", remote);
+    git("push", "-q", "-u", "origin", "dev");
+
+    const ownRel = `docs/plans/${month}/logs/952-base-multi/status.jsonl`;
+    const ownStatus = path.join(cwd, ownRel);
+    const siblingStatus = path.join(cwd, `docs/plans/${month}/logs/999-other-run/status.jsonl`);
+    for (const file of [ownStatus, siblingStatus]) {
+      fs.mkdirSync(path.dirname(file), { recursive: true });
+      fs.writeFileSync(
+        file,
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-15T10:00:00.000Z",
+        }) + "\n",
+      );
+    }
+
+    const baseLog = path.join(cwd, "logs", "base-gate.md");
+    const baseReports = `${baseLog}.reports`;
+    fs.mkdirSync(baseReports, { recursive: true });
+    fs.writeFileSync(baseLog, "failed gate\n");
+    fs.writeFileSync(
+      path.join(baseReports, "junit.xml"),
+      `<testsuite tests="1" failures="1"><testcase name="${NAME}" file="${TEST}"><failure message="boom">failed</failure></testcase></testsuite>`,
+    );
+
+    const baseRes = execute([
+      "base",
+      "--log=logs/base-gate.md",
+      `--file=${ownRel}`,
+      "--workflow=build",
+    ]);
+    expect(baseRes.status, baseRes.stderr).toBe(0);
+
+    const ownSpans = readJsonl(ownStatus).filter((r) => r.type === "test-span");
+    expect(ownSpans).toHaveLength(1);
+    expect(ownSpans[0]).toMatchObject({
+      type: "test-span",
+      workflow: "build",
+      step: "tests-base",
+      lockWaitMs: 0,
+    });
+    expect(typeof ownSpans[0]!.testMs).toBe("number");
+
+    const siblingSpans = readJsonl(siblingStatus).filter((r) => r.type === "test-span");
+    expect(siblingSpans).toHaveLength(0);
+  });
 });
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 257394dcf..66bb29f9d 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -34,7 +34,7 @@ import { appendFeature } from "./roadmap.js";
 import { detect } from "./runtime.js";
 import { FID_PATTERNS } from "./fids.js";
 import { defaultRange } from "./feature-base.js";
-import { stepBase } from "./step-base.js";
+import { branchFid, stepBase } from "./step-base.js";
 import { readRuns, readStatusRows, readStatusRowsAt } from "./status.js";
 import { declaredName, testSource } from "./test-blocks.js";
 import { EXIT_REFUSED as EXIT_SHIP_INELIGIBLE, addAllButCopied, assertShipEligible, copyExcludes, devBase, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, worktreeDir, } from "./worktrees.js";
@@ -791,6 +791,7 @@ function runPush(cwd, args, branch) {
     });
     if (status !== null) {
         appendTestSpan(cwd, {
+            fid: branchFid(cwd),
             step: "branches-push",
             startedAt,
             endedAt,
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 5bcba9881..8f4db95cc 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -22,12 +22,17 @@ const msOf = (iso) => (typeof iso === "string" ? Date.parse(iso) : NaN);
 /** Minutes to one decimal. */
 export const minutesOf = (ms) => Math.round(ms / 6000) / 10;
 function roundRawSplit(totalMin, raw) {
-    const tests = minutesOf(raw.tests);
-    const lockWait = minutesOf(raw.lockWait);
-    const ownerWait = minutesOf(raw.ownerWait);
-    const idle = raw.idle === null ? null : minutesOf(raw.idle);
-    const nonWork = tests + lockWait + ownerWait + (idle ?? 0);
-    const agentWork = Math.max(0, Math.round((totalMin - nonWork) * 10) / 10);
+    let remaining = Math.max(0, Math.round(totalMin * 10));
+    const cap = (ms) => {
+        const tenths = Math.min(remaining, Math.max(0, Math.round(ms / 6000)));
+        remaining -= tenths;
+        return tenths / 10;
+    };
+    const ownerWait = cap(raw.ownerWait);
+    const lockWait = cap(raw.lockWait);
+    const tests = cap(raw.tests);
+    const idle = raw.idle === null ? null : cap(raw.idle);
+    const agentWork = remaining / 10;
     return { agentWork, tests, lockWait, ownerWait, idle };
 }
 /** `start` to `end`, unix ms. When `splitOpts` is supplied, adds `split` and `activeSpans`. */
@@ -73,8 +78,9 @@ export function testsLockBlock(rows) {
     let waitMs = 0;
     let giveUps = 0;
     for (const r of source) {
-        if (typeof r.slots === "number" && Number.isInteger(r.slots) && r.slots >= 0) {
-            slots = r.slots;
+        const rowSlots = typeof r.slots === "number" && Number.isInteger(r.slots) && r.slots >= 1 ? r.slots : null;
+        if (rowSlots !== null) {
+            slots = rowSlots;
         }
         const lockWaitMs = typeof r.lockWaitMs === "number" && Number.isFinite(r.lockWaitMs) && r.lockWaitMs >= 0
             ? r.lockWaitMs
@@ -85,6 +91,8 @@ export function testsLockBlock(rows) {
             giveUps++;
             continue;
         }
+        if (rowSlots === null || outcome === "refused")
+            continue;
         const testMs = typeof r.testMs === "number" && Number.isFinite(r.testMs) && r.testMs >= 0
             ? r.testMs
             : typeof r.durationMs === "number" && Number.isFinite(r.durationMs) && r.durationMs >= 0
@@ -230,24 +238,28 @@ export function stepsBlock(all, splitOpts) {
         totalMinutes,
     };
     if (splitOpts) {
-        const totalRaw = {
-            agentWork: 0,
-            tests: 0,
-            lockWait: 0,
-            ownerWait: 0,
-            idle: splitOpts.chatTimestamps === null ? null : 0,
-        };
-        for (const v of Object.values(ms)) {
-            if (!v.raw)
+        const round1 = (n) => Math.round(n * 10) / 10;
+        let agentWork = 0;
+        let tests = 0;
+        let lockWait = 0;
+        let ownerWait = 0;
+        let idle = splitOpts.chatTimestamps === null ? null : 0;
+        for (const p of parts) {
+            if (!p.split)
                 continue;
-            totalRaw.agentWork += v.raw.agentWork;
-            totalRaw.tests += v.raw.tests;
-            totalRaw.lockWait += v.raw.lockWait;
-            totalRaw.ownerWait += v.raw.ownerWait;
-            totalRaw.idle =
-                totalRaw.idle === null || v.raw.idle === null ? null : totalRaw.idle + v.raw.idle;
+            agentWork += p.split.agentWork;
+            tests += p.split.tests;
+            lockWait += p.split.lockWait;
+            ownerWait += p.split.ownerWait;
+            idle = idle === null || p.split.idle === null ? null : idle + p.split.idle;
         }
-        total.split = roundRawSplit(totalMinutes, totalRaw);
+        total.split = {
+            agentWork: round1(agentWork),
+            tests: round1(tests),
+            lockWait: round1(lockWait),
+            ownerWait: round1(ownerWait),
+            idle: idle === null ? null : round1(idle),
+        };
     }
     return { total, byStep };
 }
@@ -595,7 +607,6 @@ export function claudeChatTimestamps(startMs, endMs, src, chats = [], log, hosts
     if (entries.length === 0)
         return null;
     const stamps = [];
-    let readAny = false;
     for (const entry of entries) {
         let chat;
         try {
@@ -605,7 +616,6 @@ export function claudeChatTimestamps(startMs, endMs, src, chats = [], log, hosts
             log?.(`[bkit-telemetry] claude-code chat not read: ${err.message}`);
             continue;
         }
-        readAny = true;
         const parts = [chat.main, ...chat.subs.map((sub) => sub.records)];
         for (const records of parts) {
             for (const r of records) {
@@ -615,7 +625,11 @@ export function claudeChatTimestamps(startMs, endMs, src, chats = [], log, hosts
             }
         }
     }
-    return readAny ? stamps.sort((a, b) => a - b) : null;
+    if (stamps.length === 0) {
+        log?.("[bkit-telemetry] claude-code chats yielded no timestamps in run window");
+        return null;
+    }
+    return stamps.sort((a, b) => a - b);
 }
 /** The `session` fingerprints on the run's status rows, in row order, each once. */
 export function runChats(rows) {
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 53504bcdc..906ad3116 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -633,6 +633,7 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
     });
     for (const span of diagSpans) {
         appendTestSpan(top, {
+            file: statusPath,
             step: "tests-base",
             startedAt: span.startedAt,
             endedAt: span.endedAt,
@@ -835,6 +836,7 @@ export const testsBaseVerb = {
                 refuseUnsafeTarget(top, targetLog, "file", targetLog);
                 const ran = runTestFile(tmp, f, targetLog);
                 appendTestSpan(top, {
+                    file: statusPath,
                     step: "tests-base",
                     startedAt: ran.startedAt,
                     endedAt: ran.endedAt,
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 5c5e1e907..2c9fd71c6 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -746,3 +746,4 @@
 {"schema":3,"ts":1797301794011,"firstTs":1797301794011,"updates":1,"kind":"deferral","key":"1188-guardrails-hard-deny-owner-answer-in-managed-run","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1188","#1153",".bkit/core/hooks/guardrails-tiers.js","1143-decisions-apply-by-owner-hard-deny-only-in-managed-run","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope"],"type":"issue","category":"security","severity":"LOW","reason":"scope-declared","summary":"Hard-denying bkit status row --type=owner-answer --field=by=owner in managed-run guardrails hooks belongs with #1153 rather than #1188.","description":"Issue #1188 enforces owner-only escalate allowance grants in bkit counters grant by refusing owner-answer rows with by=manager under Agents mean well. Mirroring 1143-decisions-apply-by-owner-hard-deny-only-in-managed-run as a hard-deny hook rule in .bkit/core/hooks/guardrails-tiers.js belongs with the managed-run answer-authority matrix in #1153.","remediation":"Evaluate and add any managed-run guardrails hard-deny rule for status row --type=owner-answer --field=by=owner when implementing #1153.","status":"OPEN"}
 {"schema":3,"ts":1797301794012,"firstTs":1797301794012,"updates":1,"kind":"deferral","key":"1188-harvest-run-row-unsticks-fields","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1188","scripts/harvest/bkit-harvest.mjs","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope"],"type":"feature","category":"observability","severity":"LOW","reason":"scope-declared","summary":"Duplicating unstick episode parsing inside scripts/harvest/bkit-harvest.mjs raw run rows is excluded from #1188 because harvest/stats.md already renders outcome.unsticks via renderStatsMarkdown.","description":"bkit workflows close persists outcome.unsticks into .bkit/stats.jsonl, and scripts/harvest/bkit-harvest.mjs already invokes renderStatsMarkdown over outcome rows for harvest/stats.md. Adding duplicate unstick fields to raw harvest run rows is unnecessary for #1188.","remediation":"Add unstick fields to harvest run rows only if a future cross-repo run-level query needs per-episode data independent of outcome rows.","status":"OPEN"}
 {"schema":3,"ts":1797309322661,"firstTs":1797309322661,"updates":1,"kind":"deferral","key":"1240-break-preexisting-workflow-esm-cycle","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1240","docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-review-1.md","docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-v2-reviewed.md",".bkit/core/engine/commands/workflow/run-facts.ts",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/engine/commands/workflow/steps.ts","workflow-ledgers-importing-tests-closes-a-steps-cycle"],"type":"issue","category":"architecture","severity":"LOW","reason":"own-cycle","summary":"Break the pre-existing run-facts.ts -> tests.ts -> steps.ts -> run-facts.ts ESM import cycle in a dedicated refactor outside #1240.","description":"Breaking the pre-existing ESM cycle across run-facts.ts, tests.ts, steps.ts, and context.ts requires extracting shared workflow helpers and re-verifying module initialization order across all workflow commands, making it plan-sized work separate from #1240. Plan #1240 keeps compaction-advice.ts strictly below run-facts.ts with zero command-module imports so it never enters the cycle.","remediation":"Run a dedicated refactor cycle to extract shared workflow primitives out of steps.ts, tests.ts, and run-facts.ts and add an acyclic import test across commands/workflow/.","source":"docs/plans/202612/logs/1240-chat-compaction-recommendation/plan-review-1.md","status":"OPEN"}
+{"schema":3,"ts":1797361186961,"firstTs":1797361186961,"updates":1,"kind":"deferral","key":"952-stats-split-build-challenge-out-of-goal-bkit-core-engine-commands-analysis-ts-158-88e0d2a5","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["952-stats-split-build"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"Prototype-key `cause` or `by.workflow` values in unvalidated `.bkit/stats.jsonl` rows corrupt `computeFailureStats` counts and stats output","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/analysis.ts:158: Prototype-key `cause` or `by.workflow` values in unvalidated `.bkit/stats.jsonl` rows corrupt `computeFailureStats` counts and stats output. Done when: `computeFailureStats` accumulates `causeCounts` and `workflowCounts` in `Map<string, number>` instances (and coerces non-string values to `\"unknown\"`) so unvalidated `.bkit/stats.jsonl` rows parsed via `foldFrom` / `parse` (per `docs/security.md` § Input validation) with `\"toString\"`, `\"constructor\"`, or `\"__proto__\"` produce numeric counts instead of stringified native functions or silently dropped causes. Tests: `.bkit/core/engine/commands/analysis.test.ts` `computeFailureStats counts prototype-key cause and workflow names as numeric counts` fails on `causeCounts[\"toString\"]` becoming a stringified function and `causeCounts[\"__proto__\"]` being silently dropped","remediation":"`computeFailureStats` accumulates `causeCounts` and `workflowCounts` in `Map<string, number>` instances (and coerces non-string values to `\"unknown\"`) so unvalidated `.bkit/stats.jsonl` rows parsed via `foldFrom` / `parse` (per `docs/security.md` § Input validation) with `\"toString\"`, `\"constructor\"`, or `\"__proto__\"` produce numeric counts instead of stringified native functions or silently dropped causes","source":".bkit/core/engine/commands/analysis.ts:158","status":"OPEN"}
