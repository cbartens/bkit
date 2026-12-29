diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index 5f5f24613..c8e235318 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -1342,4 +1342,74 @@ describe("computeUnstickStats", () => {
       },
     ]);
   });
+
+  it("computeUnstickStats skips null, non-array list, missing string fields, and non-finite unsticks payloads without throwing or poisoning totals", () => {
+    const withUnsticks = (ts: number, unsticks: unknown): OutcomeRow => {
+      const row = outcomeRow(ts, 60, 1);
+      Object.defineProperty(row, "unsticks", { value: unsticks, enumerable: true });
+      return row;
+    };
+
+    const validWithMixedList = withUnsticks(1_700_000_060_000, {
+      episodes: 1,
+      rows: 2,
+      list: [
+        null,
+        { effortBefore: "medium" },
+        { effortBefore: 1, effortAfter: "high", modelBefore: "m", modelAfter: "m" },
+        {
+          episode: "ep-ok",
+          commits: 2,
+          effortBefore: "medium",
+          effortAfter: "high",
+          modelBefore: "claude-opus-4-7",
+          modelAfter: "claude-opus-4-7",
+        },
+      ],
+    });
+
+    const stats = computeUnstickStats([
+      withUnsticks(1_700_000_051_000, null),
+      withUnsticks(1_700_000_052_000, "malformed"),
+      withUnsticks(1_700_000_053_000, []),
+      withUnsticks(1_700_000_054_000, { episodes: 1, rows: 1 }),
+      withUnsticks(1_700_000_055_000, { episodes: 1, rows: 1, list: "not-an-array" }),
+      withUnsticks(1_700_000_056_000, { episodes: Number.NaN, rows: 1, list: [] }),
+      withUnsticks(1_700_000_057_000, { episodes: Number.POSITIVE_INFINITY, rows: 1, list: [] }),
+      withUnsticks(1_700_000_058_000, { episodes: 1, rows: Number.NaN, list: [] }),
+      withUnsticks(1_700_000_059_000, { episodes: 1.5, rows: 1, list: [] }),
+      withUnsticks(1_700_000_059_500, { episodes: 1, rows: -1, list: [] }),
+      validWithMixedList,
+    ]);
+
+    expect(stats).toEqual({
+      runs: 1,
+      episodes: 1,
+      rows: 2,
+      transitions: [
+        {
+          effortBefore: "medium",
+          effortAfter: "high",
+          modelBefore: "claude-opus-4-7",
+          modelAfter: "claude-opus-4-7",
+          episodes: 1,
+        },
+      ],
+    });
+
+    const statsPath = path.join(tmpDir, "malformed-unsticks.jsonl");
+    fs.writeFileSync(
+      statsPath,
+      [
+        { ...outcomeRow(1_700_000_061_000, 50, 1), unsticks: null },
+        { ...outcomeRow(1_700_000_062_000, 50, 1), unsticks: { episodes: 1, rows: 1 } },
+        validWithMixedList,
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+      "utf-8",
+    );
+    const report = runAnalysis([statsPath]);
+    expect(report.runs.workflow.unsticks).toEqual(stats);
+  });
 });
diff --git a/.bkit/core/engine/commands/analysis.ts b/.bkit/core/engine/commands/analysis.ts
index 6e24f1490..a2212d06f 100644
--- a/.bkit/core/engine/commands/analysis.ts
+++ b/.bkit/core/engine/commands/analysis.ts
@@ -701,12 +701,34 @@ export function computeUnstickStats(outcomeRows: OutcomeRow[]): UnstickStats {
   let rows = 0;
   const byKey = new Map<string, UnstickTransition>();
   for (const r of outcomeRows) {
-    const u = r.unsticks;
-    if (u === undefined || u.episodes <= 0) continue;
+    const raw: unknown = r.unsticks;
+    if (raw === null || typeof raw !== "object" || Array.isArray(raw)) continue;
+    const u = raw as Record<string, unknown>;
+    if (
+      typeof u.episodes !== "number" ||
+      !Number.isInteger(u.episodes) ||
+      u.episodes <= 0 ||
+      typeof u.rows !== "number" ||
+      !Number.isInteger(u.rows) ||
+      u.rows < 0 ||
+      !Array.isArray(u.list)
+    ) {
+      continue;
+    }
     runs += 1;
     episodes += u.episodes;
     rows += u.rows;
-    for (const ep of u.list) {
+    for (const item of u.list) {
+      if (item === null || typeof item !== "object" || Array.isArray(item)) continue;
+      const ep = item as Record<string, unknown>;
+      if (
+        typeof ep.effortBefore !== "string" ||
+        typeof ep.effortAfter !== "string" ||
+        typeof ep.modelBefore !== "string" ||
+        typeof ep.modelAfter !== "string"
+      ) {
+        continue;
+      }
       const key = `${ep.effortBefore}\0${ep.effortAfter}\0${ep.modelBefore}\0${ep.modelAfter}`;
       const cur = byKey.get(key);
       if (cur) {
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index e5366b90b..cd41a2a1a 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -1208,10 +1208,22 @@ export function isManagedRun(cwd: string): boolean {
   const outbox = outboxRoot(cwd);
   if (outbox === null) return false;
   const dir = path.join(outbox, "manage");
-  if (!fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory()) return false;
-  for (const parent of fs.readdirSync(dir, { withFileTypes: true })) {
-    if (!parent.isDirectory()) continue;
-    if (fs.lstatSync(path.join(dir, parent.name, "active"), { throwIfNoEntry: false })) {
+  let parents: string[];
+  try {
+    parents = fs.readdirSync(dir);
+  } catch (err) {
+    const code = (err as NodeJS.ErrnoException).code;
+    if (code === "ENOENT" || code === "ENOTDIR") return false;
+    return true;
+  }
+  for (const parent of parents) {
+    try {
+      if (fs.lstatSync(path.join(dir, parent, "active"), { throwIfNoEntry: false })) {
+        return true;
+      }
+    } catch (err) {
+      const code = (err as NodeJS.ErrnoException).code;
+      if (code === "ENOENT" || code === "ENOTDIR") continue;
       return true;
     }
   }
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index fe8f7b141..ace4390a5 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -15,6 +15,7 @@ import * as path from "node:path";
 import {
   activeDoneSteps,
   activeDoneStepsSinceClean,
+  activeRunStatusRows,
   allRunsDoneSteps,
   appendLine,
   cleanRound,
@@ -24,6 +25,7 @@ import {
   repeatStrategy,
   runNumber,
   statusTimestamp,
+  tsCompare,
   type StatusRow,
   type Step,
 } from "../../ledgers/status.js";
@@ -193,7 +195,7 @@ export function activeRunStart(
   if (!fs.existsSync(file)) return undefined;
   return readStatusRows(file)
     .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
-    .sort((a, b) => String(a.at).localeCompare(String(b.at)))
+    .sort((a, b) => tsCompare(a.at, b.at))
     .at(-1);
 }
 
@@ -234,28 +236,9 @@ export function frozenEscalateSetting(
     : undefined;
 }
 
-function tsCompare(a: unknown, b: unknown): number {
-  const sa = String(a ?? "");
-  const sb = String(b ?? "");
-  const ma = Date.parse(sa);
-  const mb = Date.parse(sb);
-  if (!Number.isNaN(ma) && !Number.isNaN(mb)) return ma - mb;
-  return sa.localeCompare(sb);
-}
-
-/** Rows of `workflow`'s active run, sorted chronologically by `at` (preserving file order on ties). */
+/** Rows of `workflow`'s active run, sorted chronologically by `at` and deduplicated. */
 function activeEscalateRunRows(rows: readonly StatusRow[], workflow: string): StatusRow[] {
-  const started = rows
-    .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
-    .sort((a, b) => tsCompare(a.at, b.at))
-    .at(-1);
-  const scoped = !started
-    ? rows.filter((r) => r.workflow === undefined || r.workflow === workflow)
-    : rows.filter(
-        (r) =>
-          tsCompare(r.at, started.at) >= 0 && (r.workflow === undefined || r.workflow === workflow),
-      );
-  return scoped.sort((a, b) => tsCompare(a.at, b.at));
+  return activeRunStatusRows(rows, workflow);
 }
 
 /** POSIX single-quote a shell argument, escaping embedded single quotes as `'\''`. */
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index e2928510b..0b04c9a81 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -8,7 +8,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 import * as vm from "node:vm";
 
-import type { StatusEvent } from "../../ledgers/status.js";
+import { tsCompare, type StatusEvent } from "../../ledgers/status.js";
 import {
   foldFrom,
   type BuildBlock,
@@ -125,8 +125,10 @@ export function runLines(cwd: string, first: string, last: string): LinesBlock |
 /** The run's status rows of `workflow` from its start row on, in `at` order. */
 export function runStatusRows(events: StatusEvent[], workflow: string, startAt: string): Row[] {
   return (events as Row[])
-    .filter((e) => e.workflow === workflow && typeof e.at === "string" && e.at >= startAt)
-    .sort((a, b) => msOf(a.at) - msOf(b.at));
+    .filter(
+      (e) => e.workflow === workflow && typeof e.at === "string" && tsCompare(e.at, startAt) >= 0,
+    )
+    .sort((a, b) => tsCompare(a.at, b.at));
 }
 
 /** Per step: its step-done rows and the minutes since the row before each, `MARK_ROWS` skipped. */
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 8da8df4db..5ea3e0aa2 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -147,6 +147,8 @@ export interface SummaryInput {
   ref?: string;
   /** This run's status rows, in `at` order. */
   rows: Row[];
+  /** Active-run status rows for manager unstick extraction (including workflow-less rows). */
+  unstickRows?: Row[];
   /** The plan files the run worked from, repo-relative path and text. */
   plans: Array<{ path: string; text: string }>;
   /** Current deferrals whose keys this workflow touched since the run started, including closed ones. */
@@ -775,7 +777,9 @@ export function buildSummary(input: SummaryInput): Summary {
   ];
   out.push("", "## Decisions Taken Without You", "", ...(taken.length > 0 ? taken : ["None"]));
 
-  const statusRows = input.rows.filter((r): r is StatusRow => typeof r.type === "string");
+  const statusRows = (input.unstickRows ?? input.rows).filter(
+    (r): r is StatusRow => typeof r.type === "string",
+  );
   const unsticks = managerUnstickEpisodes(statusRows);
   if (unsticks.length > 0) {
     const commitRows = unsticks.reduce((sum, ep) => sum + ep.rows, 0);
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 1ec3b228a..7795b7171 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -10,7 +10,7 @@ import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
 import { contractUnits, deriveContract } from "../../checks/status-holes";
 import { validate } from "../../ledgers/telemetry";
 import { substituteWorkflow } from "../../render/trackers";
-import { runCommand } from "../lib";
+import { isManagedRun, runCommand } from "../lib";
 import { tipsText } from "../tips";
 import { newRecord, writeRecord } from "./ledgers";
 import { branchesCommand } from "./branches";
@@ -3019,6 +3019,147 @@ describe("bkit workflows close", () => {
     expect(validate(emptyOutcome)).toEqual({ ok: true });
     expect(emptyOutcome?.unsticks).toBeUndefined();
   });
+
+  it("workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows", async () => {
+    const cwd = closable("build");
+    const statusPath = path.join(cwd, `${REL}/status.jsonl`);
+
+    const earlierOffsetRow = {
+      type: "directed-fix",
+      workflow: "build",
+      at: "2020-01-01T01:00:00+02:00",
+      by: "manager",
+      words: 40,
+      episode: "ep-before",
+      step: "build-group-gate",
+      attempt: 1,
+      why: "prior run offset row",
+      commit: "0000000",
+      files: ["src/old.ts"],
+      fix: "old fix",
+      resume: "build-group-gate",
+      effortBefore: "medium",
+      effortAfter: "high",
+      modelBefore: "claude-opus-4-7",
+      modelAfter: "claude-opus-4-7",
+      redTest: "src/old.test.ts",
+    };
+    const sameSecondSubsecRow = {
+      type: "directed-fix",
+      at: "2020-01-01T00:00:00.500Z",
+      by: "manager",
+      words: 50,
+      episode: "ep-subsec",
+      step: "build-group-gate",
+      attempt: 1,
+      why: "same-second fractional timestamp without workflow field",
+      commit: "sub1111",
+      files: ["src/sub.ts"],
+      fix: "subsecond fix",
+      resume: "build-group-gate",
+      effortBefore: "medium",
+      effortAfter: "high",
+      modelBefore: "claude-opus-4-7",
+      modelAfter: "claude-opus-4-7",
+      redTest: "src/sub.test.ts",
+    };
+    const laterCommitRow = {
+      type: "directed-fix",
+      workflow: "build",
+      at: "2020-01-01T00:02:00Z",
+      by: "manager",
+      words: 60,
+      episode: "ep-order",
+      step: "build-group-gate",
+      attempt: 2,
+      why: "multi-commit merge=union episode",
+      commit: "bbb2222",
+      files: ["src/b.ts"],
+      fix: "second commit",
+      resume: "build-group-gate",
+      effortBefore: "high",
+      effortAfter: "xhigh",
+      modelBefore: "claude-opus-4-7",
+      modelAfter: "claude-opus-4-7",
+      redTest: "src/a.test.ts",
+    };
+    const earlierCommitRow = {
+      type: "directed-fix",
+      workflow: "build",
+      at: "2020-01-01T00:01:00Z",
+      by: "manager",
+      words: 70,
+      episode: "ep-order",
+      step: "build-group-gate",
+      attempt: 2,
+      why: "multi-commit merge=union episode",
+      commit: "aaa1111",
+      files: ["src/a.ts"],
+      fix: "first commit",
+      resume: "build-group-gate",
+      effortBefore: "medium",
+      effortAfter: "high",
+      modelBefore: "claude-sonnet-4-6",
+      modelAfter: "claude-opus-4-7",
+      redTest: "src/a.test.ts",
+    };
+
+    // Out-of-order commits + exact duplicate merge=union line.
+    fs.appendFileSync(
+      statusPath,
+      jsonl([
+        earlierOffsetRow,
+        sameSecondSubsecRow,
+        laterCommitRow,
+        earlierCommitRow,
+        earlierCommitRow,
+      ]),
+    );
+
+    const sumRes = await run(cwd, [
+      "workflows",
+      "summary",
+      "--workflow=build",
+      `--file=${statusPath}`,
+    ]);
+    expect(sumRes.code, sumRes.err).toBe(0);
+    const md = fs.readFileSync(path.join(cwd, sumRes.json.file as string), "utf-8");
+    expect(md).toContain("## Manager Unsticks");
+    const section = md.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
+    expect(section).toContain("Episodes: 2 (3 commit rows).");
+    expect(section).toContain("`ep-subsec`");
+    expect(section).toContain("`ep-order`");
+    expect(section).not.toContain("`ep-before`");
+    expect(section).toContain("medium → xhigh");
+    expect(section).toContain("claude-sonnet-4-6 → claude-opus-4-7");
+
+    const closeRes = await run(cwd, wf("close", "build"));
+    expect(closeRes.code, closeRes.err).toBe(0);
+    const outcome = writtenOutcome(cwd);
+    expect(validate(outcome)).toEqual({ ok: true });
+    expect(outcome?.unsticks).toEqual({
+      episodes: 2,
+      rows: 3,
+      list: [
+        {
+          episode: "ep-subsec",
+          commits: 1,
+          effortBefore: "medium",
+          effortAfter: "high",
+          modelBefore: "claude-opus-4-7",
+          modelAfter: "claude-opus-4-7",
+        },
+        {
+          episode: "ep-order",
+          commits: 2,
+          effortBefore: "medium",
+          effortAfter: "xhigh",
+          modelBefore: "claude-sonnet-4-6",
+          modelAfter: "claude-opus-4-7",
+        },
+      ],
+    });
+  });
 });
 
 // ---------------------------------------------------------------------------
@@ -6488,4 +6629,87 @@ describe("bkit workflows start & fail — manager escalate limits and Failure Pa
     expect(fs.existsSync(lock.path)).toBe(true);
     expect(rows(statusOf(cwd)).some((r) => r.type === "workflow-failed")).toBe(false);
   });
+
+  it("workflows fail rejects path-traversal --fid before resolving worktree or escalate settings", async () => {
+    const cwd = repo();
+    setEscalate(cwd, "build", undefined);
+    const started = await run(cwd, wf("start", "build", `--month=${M}`));
+    expect(started.code, started.err).toBe(0);
+    const lock = started.json.lock as { token: string; path: string };
+    markManaged(cwd);
+
+    // Sibling directory outside the repo that `path.join(root, ".worktrees", "../../<name>")` reaches.
+    const outsideName = `outside-${path.basename(cwd)}`;
+    const outside = path.join(path.dirname(cwd), outsideName);
+    fs.mkdirSync(outside, { recursive: true });
+    dirs.push(outside);
+    fs.writeFileSync(
+      path.join(outside, "package.json"),
+      JSON.stringify({
+        bkit: { workflows: { build: { escalate: { ask: true, maxEscalate: 9 } } } },
+      }),
+    );
+
+    const traversal = await run(cwd, [
+      "workflows",
+      "fail",
+      "--workflow=build",
+      `--fid=../../${outsideName}`,
+      `--file=${statusOf(cwd)}`,
+      `--month=${M}`,
+      `--token=${lock.token}`,
+      "--next-step=/bkit-debug 12",
+    ]);
+    expect(traversal.code, traversal.err).toBe(2);
+    expect(traversal.json).toBeUndefined();
+    expect(fs.existsSync(lock.path)).toBe(true);
+    expect(rows(statusOf(cwd)).some((r) => r.type === "workflow-failed")).toBe(false);
+
+    const invalidSlug = await run(cwd, [
+      "workflows",
+      "fail",
+      "--workflow=build",
+      "--fid=../escape",
+      "--next-step=/bkit-debug 12",
+    ]);
+    expect(invalidSlug.code, invalidSlug.err).toBe(2);
+  });
+
+  it("isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories", () => {
+    const cwdEmpty = repo();
+    expect(isManagedRun(cwdEmpty)).toBe(false);
+
+    // Symlinked parent directory under bkit-outbox/manage/ containing an active marker.
+    const cwdSym = repo();
+    const commonSym = git(cwdSym, "rev-parse", "--path-format=absolute", "--git-common-dir");
+    const targetDir = path.join(commonSym, "bkit-outbox", "target-run");
+    fs.mkdirSync(targetDir, { recursive: true });
+    fs.writeFileSync(path.join(targetDir, "active"), "active\n");
+    const manageSym = path.join(commonSym, "bkit-outbox", "manage");
+    fs.mkdirSync(manageSym, { recursive: true });
+    fs.symlinkSync(targetDir, path.join(manageSym, "manage-sym"));
+    expect(isManagedRun(cwdSym)).toBe(true);
+
+    // Unreadable manage/<parent> directory (0o000) fails closed without throwing EACCES.
+    const cwdPerm = repo();
+    const commonPerm = git(cwdPerm, "rev-parse", "--path-format=absolute", "--git-common-dir");
+    const managePerm = path.join(commonPerm, "bkit-outbox", "manage");
+    const lockedParent = path.join(managePerm, "manage-locked");
+    fs.mkdirSync(lockedParent, { recursive: true });
+    fs.writeFileSync(path.join(lockedParent, "active"), "active\n");
+    fs.chmodSync(lockedParent, 0o000);
+    try {
+      expect(isManagedRun(cwdPerm)).toBe(true);
+    } finally {
+      fs.chmodSync(lockedParent, 0o755);
+    }
+
+    // Unreadable manage/ directory itself (0o000) also fails closed without throwing EACCES.
+    fs.chmodSync(managePerm, 0o000);
+    try {
+      expect(isManagedRun(cwdPerm)).toBe(true);
+    } finally {
+      fs.chmodSync(managePerm, 0o755);
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index bba9e169a..ea64656dd 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -25,6 +25,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 
 import {
+  activeRunStatusRows,
   appendLine,
   DECISION_LEDGER_APPEND_ROW,
   fold,
@@ -392,6 +393,9 @@ const EXIT_NEXT_STEP_REFUSED = 6;
  */
 const NEXT_STEP_SHAPE = /^\/bkit-[a-z0-9-]+(?: [#A-Za-z0-9._-]+)*$/;
 
+/** Path-safe FID slug allowlist (docs/security.md § FID slug allowlist). */
+const FID_SLUG = /^[a-z0-9][a-z0-9-]*$/;
+
 const CREDENTIAL_NAME =
   /TOKEN|SECRET|PASSWORD|PASSWD|API_KEY|PRIVATE_KEY|CREDENTIAL|WEBHOOK|SESSION|(?:KEY|PASS|AUTH|PAT)$|PWD$/i;
 const URL_PASSWORD = /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]*:[^\s/@]+@/i;
@@ -572,6 +576,8 @@ async function failVerb(ctx: RunContext): Promise<number> {
   const workflow = workflowName(String(ctx.flags.workflow));
   // An empty value is a placeholder not held yet (the failure came before it was set).
   const fid = str(ctx.flags.fid) || undefined;
+  if (fid !== undefined && !FID_SLUG.test(fid))
+    throw new CommandError(EXIT.USAGE, `--fid must match ${FID_SLUG}: ${fid}`);
   const token = str(ctx.flags.token) || undefined;
   if (token !== undefined && fid === undefined)
     throw new CommandError(EXIT.USAGE, "--token needs --fid");
@@ -1660,25 +1666,10 @@ export function closeWorkflow(
   const startKnown = Number.isFinite(startMs) ? startMs : undefined;
   const allCloseRows = readStatusEvents(where.status);
   const runRowsOf = startAt === undefined ? [] : runStatusRows(allCloseRows, workflow, startAt);
-  let startedIdx = -1;
-  if (startAt !== undefined) {
-    for (let i = allCloseRows.length - 1; i >= 0; i -= 1) {
-      const r = allCloseRows[i];
-      if (r && r.type === "workflow-started" && r.workflow === workflow && r.at === startAt) {
-        startedIdx = i;
-        break;
-      }
-    }
-  }
   const unstickCandidateRows =
     startAt === undefined
       ? []
-      : allCloseRows.filter((r, idx) => {
-          const row = r as StatusRow;
-          if (row.workflow !== undefined && row.workflow !== workflow) return false;
-          if (typeof row.at === "string") return row.at >= startAt;
-          return startedIdx >= 0 && idx > startedIdx;
-        });
+      : activeRunStatusRows(allCloseRows as StatusRow[], workflow, { startAt });
   const base = typeof started?.parentSha === "string" ? started.parentSha : "";
   const lines = o.squashSha
     ? runLines(where.tree, `${o.squashSha}^`, o.squashSha)
@@ -2393,6 +2384,9 @@ function summaryVerb(ctx: RunContext): number {
   if (started === undefined)
     throw new CommandError(EXIT_NO_RUN, `${file} has no ${workflow} run (no workflow-started row)`);
   const rows = runStatusRows(events, workflow, started.at);
+  const unstickRows = activeRunStatusRows(events as StatusRow[], workflow, {
+    startAt: started.at,
+  });
   const startMs = Date.parse(started.at);
   const rel = (abs: string) => path.relative(tree, abs).split(path.sep).join("/");
   const given = list(ctx.flags.plan).map((p) => path.resolve(ctx.cwd, p));
@@ -2465,6 +2459,7 @@ function summaryVerb(ctx: RunContext): number {
     fid,
     ref: refOf(fid, readIssueTracker(tree)),
     rows,
+    unstickRows,
     plans: plans.map((p) => ({ path: rel(p), text: fs.readFileSync(p, "utf-8") })),
     deferrals,
     agentDecisions: agentDecisions as Array<Record<string, unknown>>,
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 635d1824a..51a13b885 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -549,18 +549,105 @@ const rowFiles = (v: unknown): string[] => {
   return single !== "" ? [single] : [];
 };
 
+/** Compare two ISO-8601 timestamps chronologically via `Date.parse`, falling back to lexical order. */
+export function tsCompare(a: unknown, b: unknown): number {
+  const sa = String(a ?? "");
+  const sb = String(b ?? "");
+  const ma = Date.parse(sa);
+  const mb = Date.parse(sb);
+  if (!Number.isNaN(ma) && !Number.isNaN(mb)) return ma - mb;
+  return sa.localeCompare(sb);
+}
+
+function canonicalJson(value: unknown): string {
+  if (value === null || typeof value !== "object") return JSON.stringify(value);
+  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
+  const rec = value as Record<string, unknown>;
+  const keys = Object.keys(rec).sort();
+  return `{${keys
+    .filter((k) => rec[k] !== undefined)
+    .map((k) => `${JSON.stringify(k)}:${canonicalJson(rec[k])}`)
+    .join(",")}}`;
+}
+
+/** Deduplicate identical status rows (e.g. git `merge=union` duplicate lines), keeping first-seen order. */
+export function dedupeStatusRows<T extends Record<string, unknown>>(rows: readonly T[]): T[] {
+  const seen = new Set<string>();
+  const out: T[] = [];
+  for (const row of rows) {
+    const key = canonicalJson(row);
+    if (seen.has(key)) continue;
+    seen.add(key);
+    out.push(row);
+  }
+  return out;
+}
+
+/**
+ * Active-run status rows for `workflow`, filtered via `Date.parse` (`tsCompare(row.at, startAt) >= 0`),
+ * sorted chronologically by `at` (preserving file order on ties), and deduplicated against `merge=union`
+ * duplicate lines. Includes `workflow`-less rows (such as `directed-fix` rows without `workflow`) by default.
+ */
+export function activeRunStatusRows(
+  rows: readonly StatusRow[],
+  workflow: string,
+  opts?: { startAt?: string; includeWorkflowless?: boolean },
+): StatusRow[] {
+  const includeWorkflowless = opts?.includeWorkflowless ?? true;
+  const startAt =
+    opts?.startAt !== undefined
+      ? opts.startAt
+      : rows
+          .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
+          .sort((a, b) => tsCompare(a.at, b.at))
+          .at(-1)?.at;
+  let startedIdx = -1;
+  if (typeof startAt === "string") {
+    for (let i = rows.length - 1; i >= 0; i -= 1) {
+      const r = rows[i];
+      if (r && r.type === "workflow-started" && r.workflow === workflow && r.at === startAt) {
+        startedIdx = i;
+        break;
+      }
+    }
+  }
+  const matchesWorkflow = (r: StatusRow) =>
+    r.workflow === workflow || (includeWorkflowless && r.workflow === undefined);
+  const scoped =
+    typeof startAt !== "string"
+      ? rows.filter(matchesWorkflow)
+      : rows.filter((r, idx) => {
+          if (!matchesWorkflow(r)) return false;
+          if (typeof r.at === "string") return tsCompare(r.at, startAt) >= 0;
+          return startedIdx >= 0 && idx > startedIdx;
+        });
+  return dedupeStatusRows(
+    scoped.sort((a, b) => {
+      if (typeof a.at === "string" && typeof b.at === "string") return tsCompare(a.at, b.at);
+      return 0;
+    }),
+  );
+}
+
 /**
  * Extract distinct manager unstick episodes from `directed-fix` (`by: "manager"`) rows.
- * Multi-commit episodes collapse by `episode` id in first-seen order, preserving the first
- * `effortBefore`/`modelBefore`, the last `effortAfter`/`modelAfter`, all commits, and deduped
- * `files`. Under `strict: true`, throws if a manager `directed-fix` row lacks a non-empty `episode`.
+ * Multi-commit episodes collapse by `episode` id in chronological (`at`) order, deduplicating
+ * identical `merge=union` rows and preserving the first `effortBefore`/`modelBefore`, the last
+ * `effortAfter`/`modelAfter`, all commits, and deduped `files`. Under `strict: true`, throws if
+ * a manager `directed-fix` row lacks a non-empty `episode`.
  */
 export function managerUnstickEpisodes(
   rows: readonly StatusRow[],
   opts?: { strict?: boolean },
 ): UnstickEpisode[] {
+  const ordered = dedupeStatusRows(
+    [...rows].sort((a, b) => {
+      if (typeof a.at === "string" && typeof b.at === "string") return tsCompare(a.at, b.at);
+      return 0;
+    }),
+  );
   const byEpisode = new Map<string, UnstickEpisode>();
-  for (const row of rows) {
+  for (const row of ordered) {
     if (row.type !== "directed-fix" || row.by !== "manager") continue;
     const episode = stringOrFiniteNumber(row.episode);
     if (episode === "") {
diff --git a/.bkit/core/engine/shared/settings.test.ts b/.bkit/core/engine/shared/settings.test.ts
index 3557e29a8..9038d0d1b 100644
--- a/.bkit/core/engine/shared/settings.test.ts
+++ b/.bkit/core/engine/shared/settings.test.ts
@@ -578,6 +578,26 @@ describe("readBkitConfig", () => {
       invalidEscalateSettings({ build: { escalate: { ask: false, maxEscalate: 0 } } }),
     ).toEqual([]);
   });
+
+  it("invalidEscalateSettings flags partial escalate blocks missing ask or maxEscalate", () => {
+    expect(
+      invalidEscalateSettings({
+        build: { escalate: { maxEscalate: 2 } },
+        plan: { escalate: { ask: true } },
+        ship: { escalate: {} },
+      }),
+    ).toEqual([
+      "plan.escalate.maxEscalate",
+      "build.escalate.ask",
+      "ship.escalate.ask",
+      "ship.escalate.maxEscalate",
+    ]);
+    expect(
+      invalidEscalateSettings({
+        design: { escalate: { ask: true, maxEscalate: 2 } },
+      }),
+    ).toEqual([]);
+  });
 });
 
 describe("package manager", () => {
diff --git a/.bkit/core/engine/shared/settings.ts b/.bkit/core/engine/shared/settings.ts
index 6a42dd833..af78ed081 100644
--- a/.bkit/core/engine/shared/settings.ts
+++ b/.bkit/core/engine/shared/settings.ts
@@ -393,9 +393,8 @@ export function invalidEscalateSettings(workflows: unknown): string[] {
       continue;
     }
     const block = raw as Record<string, unknown>;
-    if (block.ask !== undefined && typeof block.ask !== "boolean") bad.push(`${point}.ask`);
-    if (block.maxEscalate !== undefined && !validMaxEscalate(block.maxEscalate))
-      bad.push(`${point}.maxEscalate`);
+    if (typeof block.ask !== "boolean") bad.push(`${point}.ask`);
+    if (!validMaxEscalate(block.maxEscalate)) bad.push(`${point}.maxEscalate`);
   }
   return bad;
 }
diff --git a/DETAILS.md b/DETAILS.md
index ccfe23348..66ebff7aa 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,16 +349,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2530 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2533 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>283 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>284 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>304 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
   n_bkit_core_engine_commands -->|583| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|491| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|492| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|170| n_bkit_core_engine_shared
diff --git a/dist/commands/analysis.js b/dist/commands/analysis.js
index a59219479..5212afb46 100644
--- a/dist/commands/analysis.js
+++ b/dist/commands/analysis.js
@@ -444,13 +444,32 @@ export function computeUnstickStats(outcomeRows) {
     let rows = 0;
     const byKey = new Map();
     for (const r of outcomeRows) {
-        const u = r.unsticks;
-        if (u === undefined || u.episodes <= 0)
+        const raw = r.unsticks;
+        if (raw === null || typeof raw !== "object" || Array.isArray(raw))
             continue;
+        const u = raw;
+        if (typeof u.episodes !== "number" ||
+            !Number.isInteger(u.episodes) ||
+            u.episodes <= 0 ||
+            typeof u.rows !== "number" ||
+            !Number.isInteger(u.rows) ||
+            u.rows < 0 ||
+            !Array.isArray(u.list)) {
+            continue;
+        }
         runs += 1;
         episodes += u.episodes;
         rows += u.rows;
-        for (const ep of u.list) {
+        for (const item of u.list) {
+            if (item === null || typeof item !== "object" || Array.isArray(item))
+                continue;
+            const ep = item;
+            if (typeof ep.effortBefore !== "string" ||
+                typeof ep.effortAfter !== "string" ||
+                typeof ep.modelBefore !== "string" ||
+                typeof ep.modelAfter !== "string") {
+                continue;
+            }
             const key = `${ep.effortBefore}\0${ep.effortAfter}\0${ep.modelBefore}\0${ep.modelAfter}`;
             const cur = byKey.get(key);
             if (cur) {
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index 8dc077d31..b9c7aa71c 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -943,12 +943,26 @@ export function isManagedRun(cwd) {
     if (outbox === null)
         return false;
     const dir = path.join(outbox, "manage");
-    if (!fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory())
-        return false;
-    for (const parent of fs.readdirSync(dir, { withFileTypes: true })) {
-        if (!parent.isDirectory())
-            continue;
-        if (fs.lstatSync(path.join(dir, parent.name, "active"), { throwIfNoEntry: false })) {
+    let parents;
+    try {
+        parents = fs.readdirSync(dir);
+    }
+    catch (err) {
+        const code = err.code;
+        if (code === "ENOENT" || code === "ENOTDIR")
+            return false;
+        return true;
+    }
+    for (const parent of parents) {
+        try {
+            if (fs.lstatSync(path.join(dir, parent, "active"), { throwIfNoEntry: false })) {
+                return true;
+            }
+        }
+        catch (err) {
+            const code = err.code;
+            if (code === "ENOENT" || code === "ENOTDIR")
+                continue;
             return true;
         }
     }
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index 6b204edde..b48d873b1 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -10,7 +10,7 @@
 //            0 is a legal answer (that step simply has not run).
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { activeDoneSteps, activeDoneStepsSinceClean, allRunsDoneSteps, appendLine, cleanRound, CORRECTION_CANDIDATE_ROW, lastDoneStepAllRuns, managerUnstickEpisodes, repeatStrategy, runNumber, statusTimestamp, } from "../../ledgers/status.js";
+import { activeDoneSteps, activeDoneStepsSinceClean, activeRunStatusRows, allRunsDoneSteps, appendLine, cleanRound, CORRECTION_CANDIDATE_ROW, lastDoneStepAllRuns, managerUnstickEpisodes, repeatStrategy, runNumber, statusTimestamp, tsCompare, } from "../../ledgers/status.js";
 import { ASK_POINTS, ESCALATE_WORKFLOWS, readBkitConfig, readEscalateSetting, } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { fixTestStep, gatedCheckStep, LOOPS } from "./loops.js";
@@ -104,7 +104,7 @@ export function activeRunStart(file, workflow) {
         return undefined;
     return readStatusRows(file)
         .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
-        .sort((a, b) => String(a.at).localeCompare(String(b.at)))
+        .sort((a, b) => tsCompare(a.at, b.at))
         .at(-1);
 }
 /** The point's limit as the active run froze it in its `workflow-started` row's `limits`. */
@@ -135,25 +135,9 @@ export function frozenEscalateSetting(file, workflow) {
         ? { ask: rec.ask, maxEscalate: cap }
         : undefined;
 }
-function tsCompare(a, b) {
-    const sa = String(a ?? "");
-    const sb = String(b ?? "");
-    const ma = Date.parse(sa);
-    const mb = Date.parse(sb);
-    if (!Number.isNaN(ma) && !Number.isNaN(mb))
-        return ma - mb;
-    return sa.localeCompare(sb);
-}
-/** Rows of `workflow`'s active run, sorted chronologically by `at` (preserving file order on ties). */
+/** Rows of `workflow`'s active run, sorted chronologically by `at` and deduplicated. */
 function activeEscalateRunRows(rows, workflow) {
-    const started = rows
-        .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
-        .sort((a, b) => tsCompare(a.at, b.at))
-        .at(-1);
-    const scoped = !started
-        ? rows.filter((r) => r.workflow === undefined || r.workflow === workflow)
-        : rows.filter((r) => tsCompare(r.at, started.at) >= 0 && (r.workflow === undefined || r.workflow === workflow));
-    return scoped.sort((a, b) => tsCompare(a.at, b.at));
+    return activeRunStatusRows(rows, workflow);
 }
 /** POSIX single-quote a shell argument, escaping embedded single quotes as `'\''`. */
 function posixSingleQuote(value) {
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 0acaa884b..470d653dc 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -6,6 +6,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import * as vm from "node:vm";
+import { tsCompare } from "../../ledgers/status.js";
 import { foldFrom, MODEL_ENTRY_AGENT, MODEL_ENTRY_TEXT, } from "../../ledgers/telemetry.js";
 import { configuredModel } from "../../render/models.js";
 import { parseJson, readDirNames, statPath } from "../../shared/json.js";
@@ -93,8 +94,8 @@ export function runLines(cwd, first, last) {
 /** The run's status rows of `workflow` from its start row on, in `at` order. */
 export function runStatusRows(events, workflow, startAt) {
     return events
-        .filter((e) => e.workflow === workflow && typeof e.at === "string" && e.at >= startAt)
-        .sort((a, b) => msOf(a.at) - msOf(b.at));
+        .filter((e) => e.workflow === workflow && typeof e.at === "string" && tsCompare(e.at, startAt) >= 0)
+        .sort((a, b) => tsCompare(a.at, b.at));
 }
 /** Per step: its step-done rows and the minutes since the row before each, `MARK_ROWS` skipped. */
 export function stepsBlock(all) {
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 498952ddc..a8f0efccf 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -610,7 +610,7 @@ export function buildSummary(input) {
         ...legacy,
     ];
     out.push("", "## Decisions Taken Without You", "", ...(taken.length > 0 ? taken : ["None"]));
-    const statusRows = input.rows.filter((r) => typeof r.type === "string");
+    const statusRows = (input.unstickRows ?? input.rows).filter((r) => typeof r.type === "string");
     const unsticks = managerUnstickEpisodes(statusRows);
     if (unsticks.length > 0) {
         const commitRows = unsticks.reduce((sum, ep) => sum + ep.rows, 0);
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 6af349aaf..0c2b8aba1 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -22,7 +22,7 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { appendLine, DECISION_LEDGER_APPEND_ROW, fold, lastRun, managerUnstickEpisodes, runNumber, runOrStepField, statusTimestamp, withTargetLock, } from "../../ledgers/status.js";
+import { activeRunStatusRows, appendLine, DECISION_LEDGER_APPEND_ROW, fold, lastRun, managerUnstickEpisodes, runNumber, runOrStepField, statusTimestamp, withTargetLock, } from "../../ledgers/status.js";
 import { compareTs, foldFrom, normalize, resolveRepoSlug, workflowTelemetry, } from "../../ledgers/telemetry.js";
 import { isAdvisorySuppressed } from "../../checks/after/suppression.js";
 import { listUnfilledProjectDocs } from "../../checks/after/tools.js";
@@ -215,6 +215,8 @@ const EXIT_NEXT_STEP_REFUSED = 6;
  * failure comment, so nothing that could end the span or start markdown or HTML gets through.
  */
 const NEXT_STEP_SHAPE = /^\/bkit-[a-z0-9-]+(?: [#A-Za-z0-9._-]+)*$/;
+/** Path-safe FID slug allowlist (docs/security.md § FID slug allowlist). */
+const FID_SLUG = /^[a-z0-9][a-z0-9-]*$/;
 const CREDENTIAL_NAME = /TOKEN|SECRET|PASSWORD|PASSWD|API_KEY|PRIVATE_KEY|CREDENTIAL|WEBHOOK|SESSION|(?:KEY|PASS|AUTH|PAT)$|PWD$/i;
 const URL_PASSWORD = /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]*:[^\s/@]+@/i;
 /** Token-shaped values scrubbed whatever the environment holds. */
@@ -386,6 +388,8 @@ async function failVerb(ctx) {
     const workflow = workflowName(String(ctx.flags.workflow));
     // An empty value is a placeholder not held yet (the failure came before it was set).
     const fid = str(ctx.flags.fid) || undefined;
+    if (fid !== undefined && !FID_SLUG.test(fid))
+        throw new CommandError(EXIT.USAGE, `--fid must match ${FID_SLUG}: ${fid}`);
     const token = str(ctx.flags.token) || undefined;
     if (token !== undefined && fid === undefined)
         throw new CommandError(EXIT.USAGE, "--token needs --fid");
@@ -1305,26 +1309,9 @@ export function closeWorkflow(cwd, o, log) {
     const startKnown = Number.isFinite(startMs) ? startMs : undefined;
     const allCloseRows = readStatusEvents(where.status);
     const runRowsOf = startAt === undefined ? [] : runStatusRows(allCloseRows, workflow, startAt);
-    let startedIdx = -1;
-    if (startAt !== undefined) {
-        for (let i = allCloseRows.length - 1; i >= 0; i -= 1) {
-            const r = allCloseRows[i];
-            if (r && r.type === "workflow-started" && r.workflow === workflow && r.at === startAt) {
-                startedIdx = i;
-                break;
-            }
-        }
-    }
     const unstickCandidateRows = startAt === undefined
         ? []
-        : allCloseRows.filter((r, idx) => {
-            const row = r;
-            if (row.workflow !== undefined && row.workflow !== workflow)
-                return false;
-            if (typeof row.at === "string")
-                return row.at >= startAt;
-            return startedIdx >= 0 && idx > startedIdx;
-        });
+        : activeRunStatusRows(allCloseRows, workflow, { startAt });
     const base = typeof started?.parentSha === "string" ? started.parentSha : "";
     const lines = o.squashSha
         ? runLines(where.tree, `${o.squashSha}^`, o.squashSha)
@@ -1960,6 +1947,9 @@ function summaryVerb(ctx) {
     if (started === undefined)
         throw new CommandError(EXIT_NO_RUN, `${file} has no ${workflow} run (no workflow-started row)`);
     const rows = runStatusRows(events, workflow, started.at);
+    const unstickRows = activeRunStatusRows(events, workflow, {
+        startAt: started.at,
+    });
     const startMs = Date.parse(started.at);
     const rel = (abs) => path.relative(tree, abs).split(path.sep).join("/");
     const given = list(ctx.flags.plan).map((p) => path.resolve(ctx.cwd, p));
@@ -2008,6 +1998,7 @@ function summaryVerb(ctx) {
         fid,
         ref: refOf(fid, readIssueTracker(tree)),
         rows,
+        unstickRows,
         plans: plans.map((p) => ({ path: rel(p), text: fs.readFileSync(p, "utf-8") })),
         deferrals,
         agentDecisions: agentDecisions,
diff --git a/dist/ledgers/status.js b/dist/ledgers/status.js
index 2719d7a85..add3b8d1e 100644
--- a/dist/ledgers/status.js
+++ b/dist/ledgers/status.js
@@ -398,15 +398,95 @@ const rowFiles = (v) => {
     const single = trimmedString(v);
     return single !== "" ? [single] : [];
 };
+/** Compare two ISO-8601 timestamps chronologically via `Date.parse`, falling back to lexical order. */
+export function tsCompare(a, b) {
+    const sa = String(a ?? "");
+    const sb = String(b ?? "");
+    const ma = Date.parse(sa);
+    const mb = Date.parse(sb);
+    if (!Number.isNaN(ma) && !Number.isNaN(mb))
+        return ma - mb;
+    return sa.localeCompare(sb);
+}
+function canonicalJson(value) {
+    if (value === null || typeof value !== "object")
+        return JSON.stringify(value);
+    if (Array.isArray(value))
+        return `[${value.map(canonicalJson).join(",")}]`;
+    const rec = value;
+    const keys = Object.keys(rec).sort();
+    return `{${keys
+        .filter((k) => rec[k] !== undefined)
+        .map((k) => `${JSON.stringify(k)}:${canonicalJson(rec[k])}`)
+        .join(",")}}`;
+}
+/** Deduplicate identical status rows (e.g. git `merge=union` duplicate lines), keeping first-seen order. */
+export function dedupeStatusRows(rows) {
+    const seen = new Set();
+    const out = [];
+    for (const row of rows) {
+        const key = canonicalJson(row);
+        if (seen.has(key))
+            continue;
+        seen.add(key);
+        out.push(row);
+    }
+    return out;
+}
+/**
+ * Active-run status rows for `workflow`, filtered via `Date.parse` (`tsCompare(row.at, startAt) >= 0`),
+ * sorted chronologically by `at` (preserving file order on ties), and deduplicated against `merge=union`
+ * duplicate lines. Includes `workflow`-less rows (such as `directed-fix` rows without `workflow`) by default.
+ */
+export function activeRunStatusRows(rows, workflow, opts) {
+    const includeWorkflowless = opts?.includeWorkflowless ?? true;
+    const startAt = opts?.startAt !== undefined
+        ? opts.startAt
+        : rows
+            .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
+            .sort((a, b) => tsCompare(a.at, b.at))
+            .at(-1)?.at;
+    let startedIdx = -1;
+    if (typeof startAt === "string") {
+        for (let i = rows.length - 1; i >= 0; i -= 1) {
+            const r = rows[i];
+            if (r && r.type === "workflow-started" && r.workflow === workflow && r.at === startAt) {
+                startedIdx = i;
+                break;
+            }
+        }
+    }
+    const matchesWorkflow = (r) => r.workflow === workflow || (includeWorkflowless && r.workflow === undefined);
+    const scoped = typeof startAt !== "string"
+        ? rows.filter(matchesWorkflow)
+        : rows.filter((r, idx) => {
+            if (!matchesWorkflow(r))
+                return false;
+            if (typeof r.at === "string")
+                return tsCompare(r.at, startAt) >= 0;
+            return startedIdx >= 0 && idx > startedIdx;
+        });
+    return dedupeStatusRows(scoped.sort((a, b) => {
+        if (typeof a.at === "string" && typeof b.at === "string")
+            return tsCompare(a.at, b.at);
+        return 0;
+    }));
+}
 /**
  * Extract distinct manager unstick episodes from `directed-fix` (`by: "manager"`) rows.
- * Multi-commit episodes collapse by `episode` id in first-seen order, preserving the first
- * `effortBefore`/`modelBefore`, the last `effortAfter`/`modelAfter`, all commits, and deduped
- * `files`. Under `strict: true`, throws if a manager `directed-fix` row lacks a non-empty `episode`.
+ * Multi-commit episodes collapse by `episode` id in chronological (`at`) order, deduplicating
+ * identical `merge=union` rows and preserving the first `effortBefore`/`modelBefore`, the last
+ * `effortAfter`/`modelAfter`, all commits, and deduped `files`. Under `strict: true`, throws if
+ * a manager `directed-fix` row lacks a non-empty `episode`.
  */
 export function managerUnstickEpisodes(rows, opts) {
+    const ordered = dedupeStatusRows([...rows].sort((a, b) => {
+        if (typeof a.at === "string" && typeof b.at === "string")
+            return tsCompare(a.at, b.at);
+        return 0;
+    }));
     const byEpisode = new Map();
-    for (const row of rows) {
+    for (const row of ordered) {
         if (row.type !== "directed-fix" || row.by !== "manager")
             continue;
         const episode = stringOrFiniteNumber(row.episode);
diff --git a/dist/shared/settings.js b/dist/shared/settings.js
index acc6a4c66..8344fe9a5 100644
--- a/dist/shared/settings.js
+++ b/dist/shared/settings.js
@@ -218,9 +218,9 @@ export function invalidEscalateSettings(workflows) {
             continue;
         }
         const block = raw;
-        if (block.ask !== undefined && typeof block.ask !== "boolean")
+        if (typeof block.ask !== "boolean")
             bad.push(`${point}.ask`);
-        if (block.maxEscalate !== undefined && !validMaxEscalate(block.maxEscalate))
+        if (!validMaxEscalate(block.maxEscalate))
             bad.push(`${point}.maxEscalate`);
     }
     return bad;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index b059c6bc6..80ea80222 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,16 +127,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2530 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2533 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>283 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>284 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>304 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
   n_bkit_core_engine_commands -->|583| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|491| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|492| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|170| n_bkit_core_engine_shared
@@ -281,7 +281,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>54 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>102 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_counters["counters<br/>51 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_counters["counters<br/>53 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>38 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
@@ -300,7 +300,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>57 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>20 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_status["status<br/>44 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_status["status<br/>45 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>20 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_steps["steps<br/>107 symbols · 1 files"]
@@ -334,7 +334,7 @@ flowchart LR
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
       n_bkit_core_engine_ledgers_compact["compact<br/>8 symbols · 1 files"]
       n_bkit_core_engine_ledgers_journal["journal<br/>18 symbols · 1 files"]
-      n_bkit_core_engine_ledgers_status["status<br/>107 symbols · 1 files"]
+      n_bkit_core_engine_ledgers_status["status<br/>108 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_render[".bkit/core/engine/render"]
       n_bkit_core_engine_render_hosts["hosts<br/>32 symbols · 1 files"]
