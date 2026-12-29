diff --git a/.agents/plugins/bkit/agents/bkit-debug-abort-handover.md b/.agents/plugins/bkit/agents/bkit-debug-abort-handover.md
index c08932220..0a8f7c2b0 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-abort-handover.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-abort-handover.md
@@ -63,47 +63,47 @@ tools:
 
 ## Owner Stop
 
-[Quote the owner question and answer, or the decision file, verbatim. **If** none → omit this section. Initially set to PENDING.]
+[Quote the owner question and answer, or the decision file, verbatim. **If** none → omit this section. Initially set to `PENDING`.]
 
 ## The Short Version
 
-[Two or three plain sentences for a reader who is not an engineer: what is broken and why the run stopped, by owner stop or failure. Initially set to PENDING.]
+[Two or three plain sentences for a reader who is not an engineer: what is broken and why the run stopped, by owner stop or failure. Initially set to `PENDING`.]
 
 ## What's Actually Happening
 
-[Trace Symptom → Trigger → Proximate cause → Root cause → Contributing factors. Initially set to PENDING.]
+[Trace Symptom → Trigger → Proximate cause → Root cause → Contributing factors. Initially set to `PENDING`.]
 
 ## Rot Signals
 
-[List deduplicated comma-separated slugs and evidence. **If** none → None. Initially set to PENDING.]
+[List deduplicated comma-separated slugs and evidence. **If** none → None. Initially set to `PENDING`.]
 
 ## Out-of-Scope Recommendations
 
-[List deduplicated paths and rationales. **If** none → None. Initially set to PENDING.]
+[List deduplicated paths and rationales. **If** none → None. Initially set to `PENDING`.]
 
 ## Attempt History
 
-[Give a table of each attempt's Strategy (STANDARD|PIVOT|FINAL), what was tried and why it failed. Initially set to PENDING.]
+[Give a table of each attempt's Strategy (`STANDARD|PIVOT|FINAL`), what was tried and why it failed. Initially set to `PENDING`.]
 
 ## Verified Resolutions (do not roll back)
 
-[List working changes to keep. Initially set to PENDING.]
+[List working changes to keep. Initially set to `PENDING`.]
 
 ## Persistent Errors
 
-[List failed jobs or requirements, files, exact errors and the event sequence. Initially set to PENDING.]
+[List failed jobs or requirements, files, exact errors and the event sequence. Initially set to `PENDING`.]
 
 ## Recommended Next Steps
 
-[Give 3-4 ranked options with ✅ FIXES, ❌ does not FIX and ⚠️ COST. Initially set to PENDING.]
+[Give 3-4 ranked options with ✅ FIXES, ❌ does not FIX and ⚠️ COST. Initially set to `PENDING`.]
 
 ## Recommended Path
 
-[Name the chosen option and explain why. Initially set to PENDING.]
+[Name the chosen option and explain why. Initially set to `PENDING`.]
 
 ## Reference Docs
 
-[List diagnoses, remediations, CI runs and observability evidence. Initially set to PENDING.]
+[List diagnoses, remediations, CI runs and observability evidence. Initially set to `PENDING`.]
 
 [End with the caller's resume line and any Next step: line.]
 ```
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 966b97cbf..8bff2b3fc 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -264,6 +264,8 @@ Parse the organised design's suggested plans and workstreams and build the advis
 | --- | --- | --- | --- |
 | `parse` | by hand | **`--artifact`** | List each P-{N} with its name, Covers and Requires; one plan per workstream when the design has no Suggested Plans. |
 | `comment` | workflow | **`--artifact`** **`--fid`** **`--month`** **`--owner-repo`** | The Step 11 comment body for the feature's own issue (posted via MCP by the workflow). |
+| `summary` | workflow | **`--plan`** **`--status`** `--decision-file` | Build a concise plan summary comment body (unstamped) highlighting up to two [check this first] points. |
+| `unreviewed` | by hand | — | List built plans waiting for the owner's review across checkout and worktrees. |
 
 ### `prs`
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 731adc618..4f8ee3cd9 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -264,6 +264,8 @@ Parse the organised design's suggested plans and workstreams and build the advis
 | --- | --- | --- | --- |
 | `parse` | by hand | **`--artifact`** | List each P-{N} with its name, Covers and Requires; one plan per workstream when the design has no Suggested Plans. |
 | `comment` | workflow | **`--artifact`** **`--fid`** **`--month`** **`--owner-repo`** | The Step 11 comment body for the feature's own issue (posted via MCP by the workflow). |
+| `summary` | workflow | **`--plan`** **`--status`** `--decision-file` | Build a concise plan summary comment body (unstamped) highlighting up to two [check this first] points. |
+| `unreviewed` | by hand | — | List built plans waiting for the owner's review across checkout and worktrees. |
 
 ### `prs`
 
diff --git a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
index 03ddddc14..ef3c39743 100644
--- a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
@@ -860,6 +860,6 @@ process.exit(1);
     runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" workflows summary'));
     const md = summaryOf("build");
     expect(md).toContain(SECTION);
-    expect(sectionOf(md)).toBe("None");
+    expect(sectionOf(md)).toContain("Built from a plan you haven't reviewed");
   });
 });
diff --git a/.bkit/core/engine/checks/tips/index.test.ts b/.bkit/core/engine/checks/tips/index.test.ts
index 4c301b05f..de6b4a468 100644
--- a/.bkit/core/engine/checks/tips/index.test.ts
+++ b/.bkit/core/engine/checks/tips/index.test.ts
@@ -5,6 +5,7 @@ import { spawnSync } from "node:child_process";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
 import type { PreflightFinding } from "../before/index";
 import type { SuppressionNote } from "../after/suppression";
+import { tipsText } from "../../commands/tips";
 import type { SetupTip } from "./catalogue";
 import {
   STAR_TIP,
@@ -331,3 +332,98 @@ describe("Setup tips sections", () => {
     expect(setupTipsMarkdownLines([])).toEqual([]);
   });
 });
+
+describe("tipsText pending plan reviews", () => {
+  const PLAN_DECISION = [
+    "Question: PLAN_REVIEW",
+    "From: plan",
+    "",
+    "**Q1 — Plan review:** Review the plan summary before proceeding?",
+    "A) Accept — I have reviewed the plan",
+    "B) Stop — pause and adjust the plan",
+    "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
+    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+    "",
+  ].join("\n");
+
+  function writePending(root: string, month: string, fid: string) {
+    const logDir = path.join(root, "docs", "plans", month, "logs", fid);
+    const file = `docs/plans/${month}/logs/${fid}/build-decision-1-1.md`;
+    fs.mkdirSync(logDir, { recursive: true });
+    fs.writeFileSync(path.join(logDir, "build-decision-1-1.md"), PLAN_DECISION);
+    fs.writeFileSync(
+      path.join(logDir, "status.jsonl"),
+      [
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-15T00:00:00Z",
+          decisionLayout: "rows",
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-15T00:01:00Z",
+          file,
+          provenance: 1,
+        },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-15T00:02:00Z",
+          file,
+          q: 1,
+          answer: "A",
+          by: "headless",
+          assumed: true,
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+  }
+
+  it("tipsText prints pending plan review count outside setup-tip cap alongside disk-prune notes and omits it at zero", () => {
+    const emptyOut = tipsText(false, "build", cwd);
+    expect(emptyOut).not.toContain("bkit plans unreviewed");
+
+    writePending(cwd, "202612", "101-first");
+    writePending(cwd, "202612", "102-second");
+    const out = tipsText(false, "build", cwd);
+    expect(out).toContain("2");
+    expect(out).toContain("bkit plans unreviewed");
+  });
+
+  it("tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase", () => {
+    const g = (...args: string[]) =>
+      spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], { cwd });
+    expect(g("init", "-q").status).toBe(0);
+    g("add", "package.json");
+    expect(g("commit", "-q", "-m", "init").status).toBe(0);
+    const wt = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tips-plan-wt-"));
+    const plain = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tips-plan-plain-"));
+    try {
+      expect(g("worktree", "add", "-q", wt).status).toBe(0);
+      writePending(cwd, "202612", "101-shared");
+      writePending(wt, "202612", "101-shared");
+      writePending(wt, "202612", "102-wt-only");
+      const brokenDir = path.join(wt, "docs", "plans", "202612", "logs", "103-broken");
+      fs.mkdirSync(brokenDir, { recursive: true });
+      fs.writeFileSync(path.join(brokenDir, "build-decision-1-1.md"), PLAN_DECISION);
+      fs.writeFileSync(path.join(brokenDir, "status.jsonl"), "{broken-json\n");
+
+      const wtOut = tipsText(false, "build", wt);
+      expect(wtOut).toContain("2");
+      expect(wtOut).toContain("bkit plans unreviewed");
+
+      expect(tipsBase(plain)).toBeNull();
+      writePending(plain, "202612", "104-plain");
+      expect(() => tipsText(false, "build", plain)).not.toThrow();
+      expect(tipsText(false, "build", plain)).toContain("1");
+      expect(tipsText(false, "build", plain)).toContain("bkit plans unreviewed");
+    } finally {
+      fs.rmSync(wt, { recursive: true, force: true });
+      fs.rmSync(plain, { recursive: true, force: true });
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index b971e2060..9a6911ded 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -14,6 +14,7 @@ import {
   computeCounts,
   computeDeferralDiscipline,
   computeElapsedStats,
+  computePlanReviewStats,
   computeRegression,
   computeRunFigures,
   computeVersionCompliance,
@@ -1177,3 +1178,24 @@ describe("runAnalysis — full report (WS4-T3)", () => {
     );
   });
 });
+
+describe("computePlanReviewStats", () => {
+  it("computePlanReviewStats counts unreviewed builds out of total builds recording planReviewed and excludes legacy rows", () => {
+    const buildOutcome = (ts: number, extra: Record<string, unknown> = {}): OutcomeRow => ({
+      ...outcomeRow(ts, 10, 1),
+      by: { workflow: "build", step: "build-close-workflow" },
+      ...extra,
+    });
+    const rows: OutcomeRow[] = [
+      buildOutcome(1_700_000_001_000, { build: { planReviewed: false } }),
+      buildOutcome(1_700_000_002_000, { build: { planReviewed: false } }),
+      buildOutcome(1_700_000_003_000, { build: { planReviewed: true } }),
+      buildOutcome(1_700_000_004_000, { build: { redTests: 2 } }),
+      buildOutcome(1_700_000_005_000),
+      outcomeRow(1_700_000_006_000, 10, 1),
+    ];
+
+    expect(computePlanReviewStats(rows)).toEqual({ unreviewed: 2, total: 3 });
+    expect(computePlanReviewStats([])).toEqual({ unreviewed: 0, total: 0 });
+  });
+});
diff --git a/.bkit/core/engine/commands/analysis.ts b/.bkit/core/engine/commands/analysis.ts
index 932afa9f1..8454bd810 100644
--- a/.bkit/core/engine/commands/analysis.ts
+++ b/.bkit/core/engine/commands/analysis.ts
@@ -156,6 +156,25 @@ export function computeChallengeGate(rows: OutcomeRow[]): ChallengeGateCounts {
   return out;
 }
 
+export interface PlanReviewStats {
+  /** Build runs recording `build.planReviewed === false`. */
+  unreviewed: number;
+  /** Build runs recording a boolean `build.planReviewed` (excludes legacy rows omitting it). */
+  total: number;
+}
+
+/** Over the outcome rows whose `build.planReviewed` is a boolean. */
+export function computePlanReviewStats(rows: OutcomeRow[]): PlanReviewStats {
+  const out: PlanReviewStats = { unreviewed: 0, total: 0 };
+  for (const r of rows) {
+    const reviewed = r.build?.planReviewed;
+    if (typeof reviewed !== "boolean") continue;
+    out.total++;
+    if (!reviewed) out.unreviewed++;
+  }
+  return out;
+}
+
 export interface AgentContextEntry {
   agent: string;
   /** Subagents of this type, over every run. */
@@ -686,6 +705,7 @@ export interface RunFigures {
   complianceRates: ComplianceRuleRate[];
   versionCompliance: VersionComplianceEntry[];
   challengeGate: ChallengeGateCounts;
+  planReview: PlanReviewStats;
   agentContext: AgentContextReport;
   compactionRereads: CompactionRereadStats;
   /** Host, model and effort per run; empty when no outcome row carries `models`. */
@@ -706,6 +726,7 @@ export function computeRunFigures(
     complianceRates: computeComplianceRates(complianceRows),
     versionCompliance: computeVersionCompliance(complianceRows),
     challengeGate: computeChallengeGate(outcomeRows),
+    planReview: computePlanReviewStats(outcomeRows),
     agentContext: computeAgentContext(outcomeRows),
     compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
     hosts: computeRunHosts(outcomeRows),
diff --git a/.bkit/core/engine/commands/stats.test.ts b/.bkit/core/engine/commands/stats.test.ts
index f2103ad90..ba325bbb2 100644
--- a/.bkit/core/engine/commands/stats.test.ts
+++ b/.bkit/core/engine/commands/stats.test.ts
@@ -323,4 +323,45 @@ describe("bkit stats", () => {
     expect(md.startsWith("# bkit stats\n\n> [!CAUTION]\n> **Purpose:** ")).toBe(true);
     expect(md).toContain("> - Generated — do not edit. `bkit stats` rewrites this file.");
   });
+
+  it("renderStatsMarkdown renders built without your review N of M trend and omits section when M is zero", () => {
+    const withReviewPath = path.join(root, ".bkit", "stats.jsonl");
+    fs.writeFileSync(
+      withReviewPath,
+      [
+        row(1_700_000_000_001, "outcome", {
+          run: { parentSha: "a".repeat(40) },
+          build: { planReviewed: false },
+        }),
+        row(1_700_000_000_002, "outcome", {
+          run: { parentSha: "b".repeat(40) },
+          build: { planReviewed: false },
+        }),
+        row(1_700_000_000_003, "outcome", {
+          run: { parentSha: "c".repeat(40) },
+          build: { planReviewed: true },
+        }),
+        row(1_700_000_000_004, "outcome", {
+          run: { parentSha: "d".repeat(40) },
+        }),
+      ].join("\n") + "\n",
+    );
+
+    const mdWith = renderStatsMarkdown(runAnalysis([withReviewPath]));
+    expect(mdWith).toContain("### Plan review");
+    expect(mdWith).toContain("built without your review: 2 of 3");
+
+    fs.writeFileSync(
+      withReviewPath,
+      [
+        row(1_700_000_000_005, "outcome", {
+          run: { parentSha: "e".repeat(40) },
+        }),
+      ].join("\n") + "\n",
+    );
+
+    const mdWithout = renderStatsMarkdown(runAnalysis([withReviewPath]));
+    expect(mdWithout).not.toContain("### Plan review");
+    expect(mdWithout).not.toContain("built without your review:");
+  });
 });
diff --git a/.bkit/core/engine/commands/stats.ts b/.bkit/core/engine/commands/stats.ts
index 2b10a48af..f36ca4740 100644
--- a/.bkit/core/engine/commands/stats.ts
+++ b/.bkit/core/engine/commands/stats.ts
@@ -135,6 +135,14 @@ function runFigureSections(f: RunFigures, source: RowSource): string[] {
     );
   }
 
+  if (f.planReview.total > 0) {
+    out.push("### Plan review", "");
+    out.push(
+      `Builds built without your review: ${f.planReview.unreviewed} of ${f.planReview.total}.`,
+      "",
+    );
+  }
+
   const context = f.agentContext;
   out.push("### Agent context peaks", "");
   if (context.recorded === 0) {
@@ -217,7 +225,11 @@ function runFigureSections(f: RunFigures, source: RowSource): string[] {
  * The report as markdown sections under `## ` headings. `title` is the `# ` heading;
  * `header` the block under it: which rows were read, and the rules for reading the file.
  */
-export function renderStatsMarkdown(report: AnalysisReport, title: string, header: string): string {
+export function renderStatsMarkdown(
+  report: AnalysisReport,
+  title = "bkit stats",
+  header = "",
+): string {
   const { counts, runs, deferralDiscipline } = report;
   const out: string[] = [`# ${title}`, "", header, ""];
 
diff --git a/.bkit/core/engine/commands/tips.ts b/.bkit/core/engine/commands/tips.ts
index 295cee6c1..f3c237048 100644
--- a/.bkit/core/engine/commands/tips.ts
+++ b/.bkit/core/engine/commands/tips.ts
@@ -6,14 +6,36 @@
 // nothing when no tip fires and no star line shows; exits 0. What the last disk clean-up left
 // for the person to decide (`bkit disk prune` notes) comes first, outside the tip cap.
 
+import * as path from "node:path";
+
 import type { TipsContext } from "../cli.js";
-import { collectTips, formatTips } from "../checks/tips/index.js";
+import { collectTips, formatTips, tipsBase } from "../checks/tips/index.js";
 import { formatNotes, readNotes } from "./workflow/disk.js";
+import { pendingPlanReviews } from "./workflow/plans.js";
+
+function pendingPlanReviewNote(cwd: string): string {
+  const base = tipsBase(cwd);
+  const seen = new Set<string>();
+  const addFrom = (root: string) => {
+    for (const item of pendingPlanReviews(root)) {
+      seen.add(`${item.month}/${item.fid}`);
+    }
+  };
+  if (base !== null) addFrom(base);
+  if (base === null || path.resolve(cwd) !== path.resolve(base)) addFrom(cwd);
+  return seen.size > 0
+    ? `Plans waiting for your review: ${seen.size} — run \`bkit plans unreviewed\` to see them.`
+    : "";
+}
 
-/** What `bkit tips` prints: disk-prune notes, then the tips; "" when nothing applies. */
+/** What `bkit tips` prints: pending plan reviews, disk-prune notes, then the tips; "" when nothing applies. */
 export function tipsText(all: boolean, workflow: TipsContext | null, cwd: string): string {
   const { tips, star } = collectTips(cwd);
-  return [formatNotes(readNotes(cwd)), formatTips(tips, { all, workflow, star })]
+  return [
+    pendingPlanReviewNote(cwd),
+    formatNotes(readNotes(cwd)),
+    formatTips(tips, { all, workflow, star }),
+  ]
     .filter((part) => part !== "")
     .join("\n\n");
 }
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index a7977e5e0..bae8b5d74 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -9,6 +9,7 @@ import {
   decisionHeader,
   decisionItems,
   gateRerun,
+  hasOwnerPlanReview,
   isPauseSettled,
   openDecision,
   optionAnswer,
@@ -1038,3 +1039,67 @@ describe("pause settlement and live source change", () => {
     expect(resolveGroupStartSha(rootStatus, rootRow, "f".repeat(40))).toBe("f".repeat(40));
   });
 });
+
+describe("hasOwnerPlanReview", () => {
+  const PLAN_REVIEW_FILE = [
+    "Question: PLAN_REVIEW",
+    "From: plan",
+    "",
+    "**Q1 — Plan review:** Review the plan summary before proceeding?",
+    "A) Accept — I have reviewed the plan",
+    "B) Stop — pause and adjust the plan",
+    "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
+    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+    "",
+  ].join("\n");
+
+  const planCountsRow = () =>
+    statusRow("decision-counts", {
+      provenance: 1,
+    });
+
+  it("hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl", () => {
+    const { tree, logDir, read, rel } = rowDir(PLAN_REVIEW_FILE, [startRow(true), planCountsRow()]);
+    fs.writeFileSync(
+      path.join(tree, "plan.md"),
+      [
+        "### 👤 ✅ Human Confirmation",
+        "- [x] **Acceptance Scenario confirmed:** ticked by hand",
+        "- [x] **Breaking Changes confirmed:** ticked by hand",
+        "- [x] **Open Questions & Assumptions confirmed:** ticked by hand",
+      ].join("\n"),
+    );
+
+    expect(hasOwnerPlanReview(read, "logs/status.jsonl", [rel])).toBe(false);
+
+    fs.writeFileSync(
+      path.join(logDir, "status.jsonl"),
+      [startRow(true), planCountsRow(), answerRow(1, "A", { by: "headless", assumed: true })]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+    expect(hasOwnerPlanReview(read, "logs/status.jsonl", [rel])).toBe(false);
+
+    fs.appendFileSync(path.join(logDir, "status.jsonl"), "{not-valid-json\n");
+    expect(() => hasOwnerPlanReview(read, "logs/status.jsonl", [rel])).not.toThrow();
+    expect(hasOwnerPlanReview(read, "logs/status.jsonl", [rel])).toBe(false);
+  });
+
+  it("hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed", () => {
+    const buildDir = rowDir(PLAN_REVIEW_FILE, [
+      startRow(true),
+      planCountsRow(),
+      answerRow(1, "A", { by: "headless", assumed: true }),
+      answerRow(1, "A", { workflow: "build", by: "owner", assumed: false }),
+    ]);
+    expect(hasOwnerPlanReview(buildDir.read, "logs/status.jsonl", [buildDir.rel])).toBe(true);
+
+    const shipDir = rowDir(PLAN_REVIEW_FILE, [
+      startRow(true),
+      planCountsRow(),
+      answerRow(1, "A", { by: "headless", assumed: true }),
+      answerRow(1, "A", { workflow: "ship", by: "owner", assumed: false }),
+    ]);
+    expect(hasOwnerPlanReview(shipDir.read, "logs/status.jsonl", [shipDir.rel])).toBe(true);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 7a465d0d0..3cfd4fc48 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1153,7 +1153,63 @@ export interface OpenDecision {
 }
 
 /** The pauses whose `decisions counts` takes no flags, so a resume can write their row. */
-export const BARE_COUNT_QUESTIONS = ["CHALLENGE", "CHANGED_TESTS", "UNPROVEN"];
+export const BARE_COUNT_QUESTIONS = ["CHALLENGE", "CHANGED_TESTS", "UNPROVEN", "PLAN_REVIEW"];
+
+/** Whether a decision file header belongs to a `PLAN_REVIEW` pause. */
+export const isPlanReviewHeader = (header: Record<string, string>): boolean =>
+  header.From === "plan" || header.Question === "PLAN_REVIEW";
+
+/** Drops malformed JSONL lines from `status.jsonl` text so read-only checks never throw. */
+function sanitizeStatusText(text: string): string {
+  const valid: string[] = [];
+  for (const line of text.split(/\r?\n/)) {
+    const trimmed = line.trim();
+    if (trimmed === "") continue;
+    const parsed = parseStatusLines(trimmed, "status.jsonl");
+    if (!("line" in parsed)) valid.push(trimmed);
+  }
+  return valid.length > 0 ? `${valid.join("\n")}\n` : "";
+}
+
+/**
+ * Whether any `From: plan` / `Question: PLAN_REVIEW` decision file in `decisionFiles` has a
+ * folded `Q1` `decision-answer` row recorded by the owner (`by === "owner"`, `assumed === false`,
+ * not `Stop`, not rejected). Reads answers across all workflows (so `/bkit-ship` confirmations
+ * count), ignores `[x]` checkboxes in the plan file, and tolerates malformed `status.jsonl` lines.
+ */
+export function hasOwnerPlanReview(
+  read: ReadText,
+  statusRel: string,
+  decisionFiles: readonly string[],
+): boolean {
+  for (const rel of decisionFiles) {
+    const text = read(rel);
+    if (text === null) continue;
+    const header = decisionHeader(text);
+    if (!isPlanReviewHeader(header)) continue;
+    const besideRel = path.join(path.dirname(rel), "status.jsonl");
+    const safeRead: ReadText = (target) => {
+      if (target === besideRel || target === statusRel) {
+        const raw = read(statusRel) ?? read(target);
+        return raw === null ? null : sanitizeStatusText(raw);
+      }
+      return read(target);
+    };
+    const items = decisionItems(safeRead, rel);
+    const q1 = items.find((i) => i.n === 1);
+    if (
+      q1 !== undefined &&
+      q1.decision !== null &&
+      !/^Stop\b/i.test(q1.decision) &&
+      q1.by === "owner" &&
+      !q1.assumed &&
+      !q1.rejected
+    ) {
+      return true;
+    }
+  }
+  return false;
+}
 
 /**
  * Whether the pause file `rel` reads as never written: no `decision-counts` row names it, it
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index cdee3b08a..48073eb12 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -1,3 +1,4 @@
+import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -5,7 +6,13 @@ import * as path from "node:path";
 import { afterEach, describe, expect, it } from "vitest";
 
 import { runCommand } from "../lib";
-import { parsePlans, parseWorkstreams, plansCommand } from "./plans";
+import {
+  extractPlanSummary,
+  parsePlans,
+  parseWorkstreams,
+  pendingPlanReviews,
+  plansCommand,
+} from "./plans";
 import { stampMarker } from "./tracker";
 
 const dirs: string[] = [];
@@ -259,3 +266,280 @@ describe("bkit plans comment", () => {
     expect((await run(["comment", "--fid=1-x", "--month=202610"], ORGANISED)).code).toBe(2);
   });
 });
+
+describe("plan review summary and unreviewed listing", () => {
+  const PLAN_REVIEW_DECISION = [
+    "Question: PLAN_REVIEW",
+    "From: plan",
+    "",
+    "**Q1 — Plan review:** Review the plan summary before proceeding?",
+    "A) Accept — I have reviewed the plan",
+    "B) Stop — pause and adjust the plan",
+    "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
+    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+    "",
+  ].join("\n");
+
+  function writePlanReviewLog(
+    root: string,
+    month: string,
+    fid: string,
+    rows: object[],
+    rawAppend = "",
+  ) {
+    const logDir = path.join(root, "docs", "plans", month, "logs", fid);
+    fs.mkdirSync(logDir, { recursive: true });
+    fs.writeFileSync(path.join(logDir, "build-decision-1-1.md"), PLAN_REVIEW_DECISION);
+    fs.writeFileSync(
+      path.join(logDir, "status.jsonl"),
+      rows.map((r) => JSON.stringify(r)).join("\n") + "\n" + rawAppend,
+    );
+  }
+
+  function reviewRows(month: string, fid: string, extra: object[] = []): object[] {
+    const file = `docs/plans/${month}/logs/${fid}/build-decision-1-1.md`;
+    return [
+      {
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-15T00:00:00Z",
+        decisionLayout: "rows",
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-12-15T00:01:00Z",
+        file,
+        provenance: 1,
+      },
+      ...extra.map((r) => ({ file, ...r })),
+    ];
+  }
+
+  it("extractPlanSummary renders narrative, criteria, breaking changes, assumptions, up to two check-this-first markers, and review command", () => {
+    const planText = [
+      "# Feature Implementation Plan",
+      "",
+      "### Narrative",
+      "Surface non-blocking plan review reminders across build, ship, tips, and stats.",
+      "",
+      "### Success Criteria",
+      "1. Post a concise plan summary before code is written.",
+      "2. Hold unreviewed builds at CONCERNS.",
+      "",
+      "## Breaking Changes & Naming Review",
+      "- Renames `oldFlag` to `newFlag` in CLI output. [check this first]",
+      "",
+      "## Open Questions & Assumptions",
+      "- Assumes `build.plan` defaults to `ask: true` as a carve-out. [check this first]",
+      "",
+      "## Runbook",
+      "- Task 1 touches `plans.ts` directly. [check this first]",
+    ].join("\n");
+
+    const decisionFile = "docs/plans/202612/logs/909-demo/build-decision-1-1.md";
+    const summary = extractPlanSummary(planText, { decisionFile, reviewed: false });
+
+    expect(summary.checkFirst).toHaveLength(2);
+    expect(summary.checkFirst[0]).toContain("oldFlag");
+    expect(summary.checkFirst[1]).toContain("build.plan");
+    expect(summary.comment).toContain("Surface non-blocking plan review reminders");
+    expect(summary.comment).toContain("Post a concise plan summary");
+    expect(summary.comment).toContain("oldFlag");
+    expect(summary.comment).toContain("build.plan");
+    expect(summary.comment).not.toContain("touches `plans.ts` directly");
+    expect(summary.comment).toContain(
+      `bkit decisions apply --by=owner --file="${decisionFile}" --answer=Q1=A`,
+    );
+    expect(summary.comment.split("\n").length).toBeLessThanOrEqual(20);
+
+    const reviewedSummary = extractPlanSummary(planText, { decisionFile, reviewed: true });
+    expect(reviewedSummary.comment).not.toContain("bkit decisions apply --by=owner");
+  });
+
+  it("extractPlanSummary prints not in this plan for missing sections and notes when no risky assumptions are marked", () => {
+    const convertedPlan = [
+      "# Converted Plan",
+      "",
+      "### Narrative",
+      "Quick fix converted from an issue body.",
+    ].join("\n");
+
+    const summary = extractPlanSummary(convertedPlan, {
+      decisionFile: "docs/plans/202612/logs/910-converted/build-decision-1-1.md",
+      reviewed: false,
+    });
+
+    expect(summary.checkFirst).toEqual([]);
+    expect(summary.comment).toContain("not in this plan");
+    expect(summary.comment).toMatch(/none marked|no risky assumptions|no \[check this first\]/i);
+  });
+
+  it("pendingPlanReviews counts built plans without an owner decision-answer row across worktrees and ignores hand-ticked boxes and legacy logs", () => {
+    const repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-wt-main-")));
+    const wt = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-wt-child-")));
+    dirs.push(repo, wt);
+    fs.rmSync(wt, { recursive: true, force: true });
+
+    const git = (...args: string[]) =>
+      spawnSync(
+        "git",
+        [
+          "-c",
+          "user.name=t",
+          "-c",
+          "user.email=t@example.invalid",
+          "-c",
+          "commit.gpgsign=false",
+          ...args,
+        ],
+        { cwd: repo, encoding: "utf-8" },
+      );
+    expect(git("init", "-q", "-b", "dev").status).toBe(0);
+    fs.writeFileSync(path.join(repo, "README.md"), "# demo\n");
+    expect(git("add", "README.md").status).toBe(0);
+    expect(git("commit", "-q", "-m", "init").status).toBe(0);
+    expect(git("worktree", "add", "-q", "-b", "feat/104", wt).status).toBe(0);
+
+    // 1. Unreviewed plan in main checkout with hand-ticked [x] boxes and headless assumed row
+    fs.mkdirSync(path.join(repo, "docs", "plans", "202612"), { recursive: true });
+    fs.writeFileSync(
+      path.join(repo, "docs", "plans", "202612", "101-unreviewed-plan.md"),
+      "- [x] **Acceptance Scenario confirmed:** hand-ticked\n",
+    );
+    writePlanReviewLog(
+      repo,
+      "202612",
+      "101-unreviewed",
+      reviewRows("202612", "101-unreviewed", [
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-15T00:02:00Z",
+          q: 1,
+          answer: "A",
+          by: "headless",
+          assumed: true,
+        },
+      ]),
+    );
+
+    // 2. Owner-reviewed plan in main checkout — must not be counted
+    writePlanReviewLog(
+      repo,
+      "202612",
+      "102-reviewed",
+      reviewRows("202612", "102-reviewed", [
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-15T00:02:00Z",
+          q: 1,
+          answer: "A",
+          by: "owner",
+          assumed: false,
+        },
+      ]),
+    );
+
+    // 3. Legacy pre-#909 log without a PLAN_REVIEW decision file — must not be counted
+    const legacyDir = path.join(repo, "docs", "plans", "202612", "logs", "103-legacy");
+    fs.mkdirSync(legacyDir, { recursive: true });
+    fs.writeFileSync(
+      path.join(legacyDir, "status.jsonl"),
+      JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-11-01T00:00:00Z",
+      }) + "\n",
+    );
+
+    // 4. Unreviewed plan living only in the active git worktree — must be counted
+    writePlanReviewLog(
+      wt,
+      "202612",
+      "104-wt-unreviewed",
+      reviewRows("202612", "104-wt-unreviewed", [
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-15T00:03:00Z",
+          q: 1,
+          answer: "A",
+          by: "headless",
+          assumed: true,
+        },
+      ]),
+    );
+
+    const pending = pendingPlanReviews(repo);
+    expect(pending.map((p) => p.fid).sort()).toEqual(["101-unreviewed", "104-wt-unreviewed"]);
+    for (const item of pending) {
+      expect(item.command).toContain("bkit decisions apply --by=owner");
+      expect(item.command).toContain("--answer=Q1=A");
+    }
+  });
+
+  it("bkit plans unreviewed prints count and per-plan owner-runnable review commands", async () => {
+    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-unrev-")));
+    dirs.push(dir);
+    writePlanReviewLog(
+      dir,
+      "202612",
+      "201-pending",
+      reviewRows("202612", "201-pending", [
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-15T00:02:00Z",
+          q: 1,
+          answer: "A",
+          by: "headless",
+          assumed: true,
+        },
+      ]),
+    );
+
+    const out: string[] = [];
+    const err: string[] = [];
+    const code = await runCommand(["plans", "unreviewed", "--json"], [plansCommand], {
+      classicVerbs: new Set(),
+      cwd: dir,
+      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+    });
+    expect(code).toBe(0);
+    const json = JSON.parse(out.join(""));
+    expect(json.count).toBe(1);
+    expect(json.plans).toHaveLength(1);
+    expect(json.plans[0].fid).toBe("201-pending");
+    expect(json.plans[0].command).toContain("bkit decisions apply --by=owner");
+    expect(json.plans[0].command).toContain("--answer=Q1=A");
+  });
+
+  it("pendingPlanReviews tolerates malformed status.jsonl lines without throwing", () => {
+    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-malformed-")));
+    dirs.push(dir);
+
+    writePlanReviewLog(dir, "202612", "301-broken", [], "{not-valid-json\n");
+    writePlanReviewLog(
+      dir,
+      "202612",
+      "302-valid",
+      reviewRows("202612", "302-valid", [
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-15T00:02:00Z",
+          q: 1,
+          answer: "A",
+          by: "headless",
+          assumed: true,
+        },
+      ]),
+    );
+
+    expect(() => pendingPlanReviews(dir)).not.toThrow();
+    const pending = pendingPlanReviews(dir);
+    expect(pending.some((p) => p.fid === "302-valid")).toBe(true);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index 88cbc26b6..9c3942f99 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -11,7 +11,21 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 
-import { CommandError, EXIT, type CommandSpec, type FlagSpec, type RunContext } from "../lib.js";
+import {
+  CommandError,
+  EXIT,
+  runGit,
+  type CommandSpec,
+  type FlagSpec,
+  type RunContext,
+} from "../lib.js";
+import {
+  decisionHeader,
+  hasOwnerPlanReview,
+  isPlanReviewHeader,
+  type ReadText,
+} from "./open-decision.js";
+import { parseStatusLines } from "../../ledgers/status.js";
 import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, stampMarker } from "./tracker.js";
 
 /** Exit code: no workstream parsed — the workflow's Failure Path. */
@@ -179,6 +193,267 @@ export function commentBody(
   return stampMarker(lines.join("\n"));
 }
 
+export interface PlanSummary {
+  comment: string;
+  checkFirst: string[];
+}
+
+export interface PendingPlanReview {
+  month: string;
+  fid: string;
+  statusFile: string;
+  decisionFile: string;
+  worktree: string | null;
+  command: string;
+}
+
+const CHECK_FIRST_TAG = /\[check this first\]/i;
+const SUMMARY_MISSING = "not in this plan";
+
+/** Strips leading emoji / non-alphanumeric prefix from a markdown heading title. */
+function normalizeHeadingTitle(raw: string): string {
+  return raw
+    .replace(/^[^A-Za-z0-9]+/, "")
+    .trim()
+    .toLowerCase();
+}
+
+/** Collects concise substantive lines under the first heading matching `matcher`. */
+function extractSectionSnippet(planText: string, matcher: RegExp, maxLines: number): string | null {
+  const lines = planText.split(/\r?\n/);
+  let start = -1;
+  let level = 0;
+  for (let i = 0; i < lines.length; i++) {
+    const m = /^(#{2,3})\s+(.*?)\s*$/.exec(lines[i]!);
+    if (m === null) continue;
+    if (matcher.test(normalizeHeadingTitle(m[2]!))) {
+      start = i;
+      level = m[1]!.length;
+      break;
+    }
+  }
+  if (start === -1) return null;
+  const collected: string[] = [];
+  for (const raw of lines.slice(start + 1)) {
+    const h = /^(#{1,6})\s+/.exec(raw);
+    if (h !== null && h[1]!.length <= level) break;
+    if (h !== null && /human confirmation/i.test(raw)) break;
+    const trimmed = raw.trim();
+    if (
+      trimmed === "" ||
+      trimmed === "---" ||
+      trimmed.startsWith("<!--") ||
+      /^\|[\s:|-]+\|$/.test(trimmed) ||
+      /^- \[[ xX]\] /.test(trimmed) ||
+      trimmed.startsWith(">")
+    ) {
+      continue;
+    }
+    const clean = trimmed
+      .replace(/^[-*]\s+/, "")
+      .replace(CHECK_FIRST_TAG, "")
+      .trim();
+    if (clean === "") continue;
+    collected.push(clean);
+    if (collected.length >= maxLines) break;
+  }
+  return collected.length > 0 ? collected.join(" ") : null;
+}
+
+/**
+ * Extracts a concise (~15-line) plan summary comment from `planText`, scanning the full text
+ * for up to two `[check this first]` points, filling missing sections with `"not in this plan"`,
+ * and appending the one-line owner review command when unreviewed.
+ */
+export function extractPlanSummary(
+  planText: string,
+  opts: { decisionFile?: string; reviewed?: boolean } = {},
+): PlanSummary {
+  const checkFirst: string[] = [];
+  for (const line of planText.split(/\r?\n/)) {
+    if (!CHECK_FIRST_TAG.test(line)) continue;
+    const clean = line
+      .trim()
+      .replace(/^(?:[-*]|\d+\.)\s+/, "")
+      .replace(CHECK_FIRST_TAG, "")
+      .trim();
+    if (clean !== "") checkFirst.push(clean);
+    if (checkFirst.length >= 2) break;
+  }
+
+  const narrative = extractSectionSnippet(planText, /^narrative\b/, 2) ?? SUMMARY_MISSING;
+  const criteria = extractSectionSnippet(planText, /^success criteria\b/, 3) ?? SUMMARY_MISSING;
+  const breaking = extractSectionSnippet(planText, /^breaking changes\b/, 2) ?? SUMMARY_MISSING;
+  const assumptions = extractSectionSnippet(planText, /^open questions\b/, 2) ?? SUMMARY_MISSING;
+
+  const lines = [
+    "### Plan Summary",
+    `- **What it does:** ${narrative}`,
+    `- **Done means:** ${criteria}`,
+    `- **Breaking changes & renames:** ${breaking}`,
+    `- **Assumptions & open questions:** ${assumptions}`,
+    "**Check this first:**",
+    ...(checkFirst.length > 0
+      ? checkFirst.map((point) => `- ${point}`)
+      : ["- None marked (no risky assumptions tagged `[check this first]` in this plan)."]),
+  ];
+  if (!opts.reviewed && opts.decisionFile) {
+    lines.push(
+      `**Record your review:** \`bkit decisions apply --by=owner --file="${opts.decisionFile}" --answer=Q1=A\``,
+    );
+  }
+  return { comment: lines.join("\n"), checkFirst };
+}
+
+function decisionSortKey(filename: string): [number, number] {
+  const m = /-decision-(\d+)-(\d+)\.md$/.exec(filename);
+  return m ? [Number(m[1]), Number(m[2])] : [0, 0];
+}
+
+function safeRealpath(dir: string): string {
+  try {
+    return fs.realpathSync(dir);
+  } catch {
+    return path.resolve(dir);
+  }
+}
+
+function activeRoots(root: string): string[] {
+  const primary = safeRealpath(root);
+  const seen = new Set<string>([primary]);
+  const out = [primary];
+  const res = runGit(primary, ["worktree", "list", "--porcelain"]);
+  if (res.ok) {
+    for (const line of res.stdout.split(/\r?\n/)) {
+      if (!line.startsWith("worktree ")) continue;
+      const wt = line.slice("worktree ".length).trim();
+      if (wt === "" || !fs.existsSync(wt)) continue;
+      const resolved = safeRealpath(wt);
+      if (!seen.has(resolved)) {
+        seen.add(resolved);
+        out.push(resolved);
+      }
+    }
+  }
+  return out;
+}
+
+/**
+ * Scans `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` across `root` and active git worktrees,
+ * returning built plans that have a `From: plan` / `Question: PLAN_REVIEW` decision file without
+ * a recorded owner `decision-answer` row. Deduplicates by `(month, fid)`, ignores hand-ticked
+ * checkboxes and legacy pre-`#909` logs, and tolerates malformed `status.jsonl` lines.
+ */
+export function pendingPlanReviews(root: string): PendingPlanReview[] {
+  const roots = activeRoots(root);
+  const primary = roots[0]!;
+  const reviewedKeys = new Set<string>();
+  const pendingByKey = new Map<string, PendingPlanReview>();
+
+  for (const tree of roots) {
+    const plansDir = path.join(tree, "docs", "plans");
+    if (!fs.existsSync(plansDir)) continue;
+    let months: string[];
+    try {
+      months = fs
+        .readdirSync(plansDir)
+        .filter((d) => /^\d{6}$/.test(d))
+        .sort();
+    } catch {
+      continue;
+    }
+    const read: ReadText = (rel) => {
+      const abs = path.isAbsolute(rel) ? rel : path.join(tree, rel);
+      try {
+        return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+      } catch {
+        return null;
+      }
+    };
+    for (const month of months) {
+      const logsDir = path.join(plansDir, month, "logs");
+      if (!fs.existsSync(logsDir)) continue;
+      let fids: string[];
+      try {
+        fids = fs.readdirSync(logsDir).sort();
+      } catch {
+        continue;
+      }
+      for (const fid of fids) {
+        const logDir = path.join(logsDir, fid);
+        const statusAbs = path.join(logDir, "status.jsonl");
+        if (!fs.existsSync(statusAbs)) continue;
+        let files: string[];
+        try {
+          files = fs.readdirSync(logDir);
+        } catch {
+          continue;
+        }
+        const planDecisions = files
+          .filter((f) => /^[a-z]+-decision-\d+-\d+\.md$/.test(f))
+          .filter((f) => {
+            const text = read(path.relative(tree, path.join(logDir, f)));
+            return text !== null && isPlanReviewHeader(decisionHeader(text));
+          })
+          .sort((a, b) => {
+            const [ar, ad] = decisionSortKey(a);
+            const [br, bd] = decisionSortKey(b);
+            return ar !== br ? ar - br : ad - bd;
+          });
+        if (planDecisions.length === 0) continue;
+
+        const statusText = read(path.relative(tree, statusAbs));
+        if (statusText === null) continue;
+        const planDecisionNames = new Set(planDecisions);
+        const countedNames = new Set<string>();
+        for (const line of statusText.split(/\r?\n/)) {
+          const trimmed = line.trim();
+          if (trimmed === "") continue;
+          const parsed = parseStatusLines(trimmed, "status.jsonl");
+          if ("line" in parsed) continue;
+          for (const row of parsed.rows) {
+            if (
+              row.type === "decision-counts" &&
+              typeof row.file === "string" &&
+              planDecisionNames.has(path.basename(row.file))
+            ) {
+              countedNames.add(path.basename(row.file));
+            }
+          }
+        }
+        const countedDecisions = planDecisions.filter((f) => countedNames.has(f));
+        if (countedDecisions.length === 0) continue;
+
+        const key = `${month}/${fid}`;
+        const statusRel = path.relative(tree, statusAbs);
+        const decisionRels = countedDecisions.map((f) => path.relative(tree, path.join(logDir, f)));
+        if (hasOwnerPlanReview(read, statusRel, decisionRels)) {
+          reviewedKeys.add(key);
+          pendingByKey.delete(key);
+          continue;
+        }
+        if (reviewedKeys.has(key) || pendingByKey.has(key)) continue;
+
+        const latestRel = decisionRels.at(-1)!;
+        const isWorktree = tree !== primary;
+        const commandTarget = isWorktree ? path.join(tree, latestRel) : latestRel;
+        pendingByKey.set(key, {
+          month,
+          fid,
+          statusFile: statusRel,
+          decisionFile: latestRel,
+          worktree: isWorktree ? tree : null,
+          command: `bkit decisions apply --by=owner --file="${commandTarget}" --answer=Q1=A`,
+        });
+      }
+    }
+  }
+
+  return [...pendingByKey.values()].sort((a, b) =>
+    a.month !== b.month ? a.month.localeCompare(b.month) : a.fid.localeCompare(b.fid),
+  );
+}
+
 const ARTIFACT_FLAG: FlagSpec = {
   name: "artifact",
   type: "string",
@@ -253,5 +528,84 @@ export const plansCommand: CommandSpec = {
         return EXIT.OK;
       },
     },
+    summary: {
+      summary:
+        "Build a concise plan summary comment body (unstamped) highlighting up to two [check this first] points.",
+      use: "workflow",
+      flags: [
+        { name: "plan", type: "string", required: true, help: "path to the plan markdown file" },
+        {
+          name: "status",
+          type: "string",
+          required: true,
+          help: "path to the run's status.jsonl",
+        },
+        {
+          name: "decision-file",
+          type: "string",
+          help: "optional path to the PLAN_REVIEW decision file",
+        },
+      ],
+      output: {
+        comment: "the unstamped plan summary comment body",
+        commentFile: COMMENT_FILE_OUTPUT,
+        reviewed: "whether an owner decision-answer row already exists for the plan",
+        checkFirst: "up to two [check this first] points found in the plan",
+      },
+      run: (ctx) => {
+        const planAbs = path.resolve(ctx.cwd, String(ctx.flags.plan));
+        if (!fs.existsSync(planAbs))
+          throw new CommandError(EXIT.USAGE, `--plan ${planAbs} does not exist`);
+        const planText = fs.readFileSync(planAbs, "utf-8");
+        const statusFlag = String(ctx.flags.status);
+        const statusAbs = path.resolve(ctx.cwd, statusFlag);
+        const statusRel = path.relative(ctx.cwd, statusAbs);
+        const decisionFlag =
+          ctx.flags.decisionFile !== undefined ? String(ctx.flags.decisionFile) : undefined;
+        const logDir = path.dirname(statusAbs);
+        const decisionSet = new Set<string>();
+        if (decisionFlag !== undefined) {
+          decisionSet.add(path.relative(ctx.cwd, path.resolve(ctx.cwd, decisionFlag)));
+        }
+        if (fs.existsSync(logDir)) {
+          for (const f of fs.readdirSync(logDir)) {
+            if (/^[a-z]+-decision-\d+-\d+\.md$/.test(f)) {
+              decisionSet.add(path.relative(ctx.cwd, path.join(logDir, f)));
+            }
+          }
+        }
+        const read: ReadText = (rel) => {
+          const abs = path.isAbsolute(rel) ? rel : path.join(ctx.cwd, rel);
+          return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+        };
+        const reviewed = hasOwnerPlanReview(read, statusRel, [...decisionSet]);
+        const { comment, checkFirst } = extractPlanSummary(planText, {
+          decisionFile: decisionFlag,
+          reviewed,
+        });
+        ctx.emit({
+          comment,
+          commentFile: commentFileOf(ctx.cwd, comment, ctx),
+          reviewed,
+          checkFirst,
+        });
+        return EXIT.OK;
+      },
+    },
+    unreviewed: {
+      summary: "List built plans waiting for the owner's review across checkout and worktrees.",
+      use: "by-hand",
+      flags: [],
+      output: {
+        count: "number of built plans waiting for owner review",
+        plans:
+          "[{month, fid, statusFile, decisionFile, worktree, command}] sorted by month and fid",
+      },
+      run: (ctx) => {
+        const plans = pendingPlanReviews(ctx.cwd);
+        ctx.emit({ count: plans.length, plans });
+        return EXIT.OK;
+      },
+    },
   },
 };
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index e2928510b..0f497156f 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -238,6 +238,7 @@ export function buildBlock(
   rows: Row[],
   plans: string[],
   deferrals: Array<Record<string, unknown>>,
+  planReviewed?: boolean,
 ): BuildBlock {
   const steps = rows.filter((r) => r.type === "step-done");
   const verify = steps
@@ -304,6 +305,7 @@ export function buildBlock(
         }
       : null,
     redTests: steps.filter((r) => r.step === "build-tests-red").length,
+    ...(planReviewed === undefined ? {} : { planReviewed }),
   };
 }
 
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index c3da1086c..0e405616f 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -2975,4 +2975,113 @@ describe("buildSummary", () => {
       expect(section).toContain(`state unknown (${gone} not found)`);
     });
   }
+
+  describe("plan review verdict and Decisions Taken Without You", () => {
+    const PLAN_LOG = "docs/plans/202612/logs/909-demo";
+    const PLAN_DEC = `${PLAN_LOG}/build-decision-1-1.md`;
+    const PLAN_DEC_TEXT = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      "",
+      "**Q1 — Plan review:** Review the plan summary before proceeding?",
+      "A) Accept — I have reviewed the plan",
+      "B) Stop — pause and adjust the plan",
+      "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
+      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+      "",
+    ].join("\n");
+
+    const planStatusReader = (answer: Record<string, unknown> | null) => {
+      const rows: object[] = [
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-15T00:00:00Z",
+          decisionLayout: "rows",
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-15T00:01:00Z",
+          file: PLAN_DEC,
+          provenance: 1,
+        },
+      ];
+      if (answer !== null) {
+        rows.push({
+          type: "decision-answer",
+          workflow: "build",
+          at: "2026-12-15T00:02:00Z",
+          file: PLAN_DEC,
+          q: 1,
+          answer: "A",
+          ...answer,
+        });
+      }
+      return reader({
+        [PLAN_DEC]: PLAN_DEC_TEXT,
+        [`${PLAN_LOG}/status.jsonl`]: rows.map((r) => JSON.stringify(r)).join("\n") + "\n",
+      });
+    };
+
+    const decisionStepRow = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-decision",
+      at: "2026-12-15T00:03:00Z",
+      artifacts: [PLAN_DEC],
+    };
+
+    const decisionsSection = (md: string) =>
+      md.split("## Decisions Taken Without You\n")[1]?.split("\n## ")[0] ?? "";
+
+    it("holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists", () => {
+      const s = buildSummary(
+        input({
+          planReviewed: false,
+          rows: [decisionStepRow],
+          decisionFiles: [PLAN_DEC],
+          read: planStatusReader({ by: "headless", assumed: true }),
+        }),
+      );
+      expect(s.verdict).toBe("CONCERNS");
+      expect(s.reasons[0]).toContain("Built from a plan you haven't reviewed");
+      expect(s.reasons.join("\n")).not.toContain("item(s) accepted without the owner");
+      expect(s.markdown).toContain("Built from a plan you haven't reviewed");
+    });
+
+    it("allows build verdict PASS when a real From: plan build-decision artifact has an owner decision-answer row", () => {
+      const s = buildSummary(
+        input({
+          planReviewed: true,
+          rows: [decisionStepRow],
+          decisionFiles: [PLAN_DEC],
+          read: planStatusReader({ by: "owner", assumed: false }),
+        }),
+      );
+      expect(s.verdict).toBe("PASS");
+      expect(s.reasons).toEqual([]);
+      expect(s.markdown).not.toContain("item(s) accepted at the Decision Pause");
+    });
+
+    it("lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked", () => {
+      const tickedPlan = [
+        donePlan,
+        "",
+        "### 👤 ✅ Human Confirmation",
+        "- [x] **Acceptance Scenario confirmed:** hand-ticked",
+        "- [x] **Breaking Changes confirmed:** hand-ticked",
+        "- [x] **Open Questions & Assumptions confirmed:** hand-ticked",
+      ].join("\n");
+      const s = buildSummary(
+        input({
+          planReviewed: false,
+          plans: [{ path: "docs/plans/p-plan.md", text: tickedPlan }],
+        }),
+      );
+      const section = decisionsSection(s.markdown);
+      expect(section.trim()).not.toBe("None");
+      expect(section).toMatch(/haven't reviewed|unreviewed|plan review/i);
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 69630c832..a90e240e3 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -7,8 +7,10 @@ import { coversList, type Plan, type Workstream } from "./plans.js";
 import { issueIdOf, type FidTracker } from "./fids.js";
 import {
   decisionFileHeader,
+  decisionHeader,
   decisionItems,
   gateRerunAtCounts,
+  isPlanReviewHeader,
   settledPause,
   unwrittenPause,
   type RerunFrom,
@@ -174,6 +176,8 @@ export interface SummaryInput {
   pr?: { number: number; additions: number; deletions: number; changedFiles: number };
   /** Unfilled project documents inspected on disk (missing, empty, or starter), after advisory suppression. */
   unfilledDocs?: readonly UnfilledProjectDoc[];
+  /** build: whether an owner `decision-answer` row exists for the plan review (`hasOwnerPlanReview`). */
+  planReviewed?: boolean;
 }
 
 export interface Summary {
@@ -645,18 +649,20 @@ export function buildSummary(input: SummaryInput): Summary {
   const decided = groups
     .filter((g) => g.step === "build-decision")
     .flatMap((g) => g.rows.flatMap(({ row }) => artifactsOf(row)));
-  const acceptItems = decided.flatMap((rel) =>
-    decisionItems(read, rel, "build")
-      .filter((i) => /^Accept\b/.test(i.decision ?? ""))
-      .map((i) => ({
-        assumed: i.assumed,
-        line: `${rel}: Decision: ${i.decision}`,
-        rel,
-        n: i.n,
-        title: i.title,
-        decision: i.decision ?? "",
-      })),
-  );
+  const acceptItems = decided
+    .filter((rel) => !isPlanReviewHeader(decisionHeader(read(rel) ?? "")))
+    .flatMap((rel) =>
+      decisionItems(read, rel, "build")
+        .filter((i) => /^Accept\b/.test(i.decision ?? ""))
+        .map((i) => ({
+          assumed: i.assumed,
+          line: `${rel}: Decision: ${i.decision}`,
+          rel,
+          n: i.n,
+          title: i.title,
+          decision: i.decision ?? "",
+        })),
+    );
   // `Accept (assumed)`: taken without the owner (`ask: false` or headless); ship asks to confirm.
   const assumedItems = acceptItems.filter((a) => a.assumed);
   const assumed = assumedItems.map((a) => a.line);
@@ -685,6 +691,8 @@ export function buildSummary(input: SummaryInput): Summary {
     concerns.push(`${grillAssumed.length} grill answer(s) assumed without the owner`);
   if (input.deferralsAdded > 0)
     concerns.push(`${input.deferralsAdded} deferral(s) from this run remain open`);
+  const unreviewedPlan = workflow === "build" && input.planReviewed === false;
+  if (unreviewedPlan) concerns.unshift("Built from a plan you haven't reviewed");
 
   const verdict: SummaryVerdict =
     fails.length > 0 ? "FAIL" : concerns.length > 0 ? "CONCERNS" : "PASS";
@@ -766,7 +774,12 @@ export function buildSummary(input: SummaryInput): Summary {
           `- ${unlinked} agent-written ledger row${unlinked === 1 ? "" : "s"} since this run began ${unlinked === 1 ? "has" : "have"} no run link (written before run linking or by another run), so linkage is unavailable and ${unlinked === 1 ? "it is" : "they are"} not listed here.`,
         ]
       : [];
+  const planReviewLines =
+    unreviewedPlan && !choices.some((r) => r.point === "build.plan")
+      ? ["- Plan review: Built from a plan you haven't reviewed (no owner review recorded)."]
+      : [];
   const taken = [
+    ...planReviewLines,
     ...choices.map((r) => choiceLine(r, workflow, read)),
     ...agentLines,
     ...unlinkedLines,
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index dde53fe90..ceaa01f2d 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -5802,8 +5802,50 @@ describe("bkit workflows summary", () => {
     expect(r.json.failures).toBe(0);
   });
 
+  const withOwnerPlanReview = (cwd: string) => {
+    const decRel = `${SREL}/build-decision-1-1.md`;
+    write(
+      cwd,
+      decRel,
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        "",
+        "**Q1 — Plan review:** Review the plan summary before proceeding?",
+        "A) Accept — I have reviewed the plan",
+        "B) Stop — pause and adjust the plan",
+        "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+    fs.appendFileSync(
+      path.join(cwd, SREL, "status.jsonl"),
+      jsonl([
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2020-01-01T00:00:10Z",
+          file: decRel,
+          provenance: 1,
+        },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2020-01-01T00:00:20Z",
+          file: decRel,
+          q: 1,
+          answer: "A",
+          by: "owner",
+          assumed: false,
+        },
+      ]),
+    );
+  };
+
   it("a deferral closed later no longer lowers the verdict, while its history stays on disk", async () => {
     const cwd = tree([], planOf(task(1, true)));
+    withOwnerPlanReview(cwd);
     const ledger = jsonl([
       {
         kind: "deferral",
@@ -5835,6 +5877,7 @@ describe("bkit workflows summary", () => {
       ],
       planOf(task(1, true)),
     );
+    withOwnerPlanReview(cwd);
     const before = fs.readFileSync(path.join(cwd, SREL, "status.jsonl"), "utf-8");
     const r = await summarize(cwd);
     expect(r.json.verdict).toBe("PASS");
@@ -5936,6 +5979,7 @@ describe("bkit workflows summary", () => {
       [done("build-run-tests", "2020-01-01T00:10:00Z", { verdict: "PASS", failures: 0 })],
       planOf(task(1, true)),
     );
+    withOwnerPlanReview(passed);
     const p = await summarize(passed);
     expect(p.json.verdict).toBe("PASS");
     expect(p.json.nextStep).toBe("/bkit-ship #682");
@@ -6074,6 +6118,18 @@ describe("bkit workflows summary", () => {
     expect((await summarize(cwd)).code).toBe(3);
     expect((await summarize(cwd, "release")).code).toBe(2);
   });
+
+  it("workflows summary marks a build from an unreviewed plan as CONCERNS", async () => {
+    const cwd = tree(
+      [done("build-run-tests", "2020-01-01T00:10:00Z", { verdict: "PASS", failures: 0 })],
+      planOf(task(1, true)),
+    );
+    const r = await summarize(cwd);
+    expect(r.code).toBe(0);
+    expect(r.json.verdict).toBe("CONCERNS");
+    const md = fs.readFileSync(path.join(cwd, SREL, "build-summary.md"), "utf-8");
+    expect(md).toContain("Built from a plan you haven't reviewed");
+  });
 });
 
 describe("bkit workflows start — the run's progress link", () => {
@@ -6123,3 +6179,83 @@ describe("bkit workflows start — the run's progress link", () => {
     expect(friction).toContain("comment-association");
   });
 });
+
+describe("bkit workflows close — build.planReviewed", () => {
+  const PLAN_DEC_TEXT = [
+    "Question: PLAN_REVIEW",
+    "From: plan",
+    "",
+    "**Q1 — Plan review:** Review the plan summary before proceeding?",
+    "A) Accept — I have reviewed the plan",
+    "B) Stop — pause and adjust the plan",
+    "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
+    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+    "",
+  ].join("\n");
+
+  function closablePlanReview(answer: Record<string, unknown>) {
+    const cwd = repo();
+    const base = git(cwd, "rev-parse", "HEAD");
+    const decRel = `${REL}/build-decision-1-1.md`;
+    write(cwd, decRel, PLAN_DEC_TEXT);
+    write(
+      cwd,
+      `${REL}/status.jsonl`,
+      jsonl([
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2020-01-01T00:00:00Z",
+          parentSha: base,
+          decisionLayout: "rows",
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2020-01-01T00:00:10Z",
+          file: decRel,
+          provenance: 1,
+        },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: "2020-01-01T00:00:20Z",
+          file: decRel,
+          q: 1,
+          answer: "A",
+          ...answer,
+        },
+      ]),
+    );
+    write(cwd, "a.txt", "work\n");
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "work");
+    return cwd;
+  }
+
+  it("workflows close records build planReviewed false when assumed and true when owner reviewed", async () => {
+    const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-close-home-")));
+    dirs.push(home);
+    vi.stubEnv("HOME", home);
+    vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
+    vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
+
+    const assumedCwd = closablePlanReview({ by: "headless", assumed: true });
+    expect((await run(assumedCwd, wf("close", "build"))).code).toBe(0);
+    const assumedOutcome = rows(path.join(assumedCwd, ".bkit/stats.jsonl")).find(
+      (x) => x.kind === "outcome",
+    );
+    expect((assumedOutcome?.build as { planReviewed?: unknown } | undefined)?.planReviewed).toBe(
+      false,
+    );
+
+    const ownerCwd = closablePlanReview({ by: "owner", assumed: false });
+    expect((await run(ownerCwd, wf("close", "build"))).code).toBe(0);
+    const ownerOutcome = rows(path.join(ownerCwd, ".bkit/stats.jsonl")).find(
+      (x) => x.kind === "outcome",
+    );
+    expect((ownerOutcome?.build as { planReviewed?: unknown } | undefined)?.planReviewed).toBe(
+      true,
+    );
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index b0e41c569..46c7f55bc 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -145,7 +145,7 @@ import {
   resolveMonth,
   workflowLockPath,
 } from "./locks.js";
-import { DECISION_LAYOUT, openDecision } from "./open-decision.js";
+import { DECISION_LAYOUT, hasOwnerPlanReview, openDecision } from "./open-decision.js";
 import { highestVersion } from "./plan-versions.js";
 import { mergePr, probePr } from "./prs.js";
 import { FEATURE_STATUS } from "./roadmap.js";
@@ -1652,7 +1652,34 @@ export function closeWorkflow(
     ...(plan === undefined ? {} : { plan }),
     ...(workflow === "build"
       ? {
-          build: buildBlock(runRowsOf, planFiles(where.tree, where.month, o.fid), runDeferrals()),
+          build: buildBlock(
+            runRowsOf,
+            planFiles(where.tree, where.month, o.fid),
+            runDeferrals(),
+            (() => {
+              const logDir = path.join(where.tree, logDirRel(where.month, o.fid));
+              const statusRel = path
+                .join(logDirRel(where.month, o.fid), "status.jsonl")
+                .split(path.sep)
+                .join("/");
+              const decFiles = fs.existsSync(logDir)
+                ? fs
+                    .readdirSync(logDir)
+                    .filter((f) => /^build-decision-.*\.md$/.test(f))
+                    .sort()
+                    .map((f) =>
+                      path.join(logDirRel(where.month, o.fid), f).split(path.sep).join("/"),
+                    )
+                : [];
+              const readFile = (r: string) => {
+                const abs = path.resolve(where.tree, r);
+                return fs.existsSync(abs) && fs.statSync(abs).isFile()
+                  ? fs.readFileSync(abs, "utf-8")
+                  : null;
+              };
+              return hasOwnerPlanReview(readFile, statusRel, decFiles);
+            })(),
+          ),
         }
       : {}),
     ...(context === undefined ? {} : { context }),
@@ -2326,6 +2353,17 @@ function summaryVerb(ctx: RunContext): number {
     doc.state === "missing" ? !ignoreMissing : !ignoreUnpopulated,
   );
 
+  const decisionFiles =
+    (workflow === "build" || workflow === "ship") && fs.existsSync(logDir)
+      ? fs
+          .readdirSync(logDir)
+          .filter((f) => /^build-decision-.*\.md$/.test(f))
+          .sort()
+          .map((f) => rel(path.join(logDir, f)))
+      : [];
+  const planReviewed =
+    workflow === "build" ? hasOwnerPlanReview(read, rel(file), decisionFiles) : undefined;
+
   const summary = buildSummary({
     root: tree,
     publish: publishFlag === undefined ? undefined : publishFlag === "true",
@@ -2338,14 +2376,8 @@ function summaryVerb(ctx: RunContext): number {
     agentDecisions: agentDecisions as Array<Record<string, unknown>>,
     unlinkedAgentDecisions,
     deferralsAdded: deferrals.filter((r) => r.status !== "CLOSED").length,
-    decisionFiles:
-      (workflow === "build" || workflow === "ship") && fs.existsSync(logDir)
-        ? fs
-            .readdirSync(logDir)
-            .filter((f) => /^build-decision-.*\.md$/.test(f))
-            .sort()
-            .map((f) => rel(path.join(logDir, f)))
-        : [],
+    decisionFiles,
+    planReviewed,
     read,
     featureRows:
       workflow === "ship"
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index 641ed3ec4..3172d5d2c 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -3659,3 +3659,21 @@ describe("decision rows: decided provenance", () => {
     expect(validate(decisionEvent("legacy", { by: subagent })).ok).toBe(true);
   });
 });
+
+describe("outcome rows: build.planReviewed", () => {
+  it("validate accepts boolean build.planReviewed, rejects non-boolean values, and accepts legacy rows omitting planReviewed", () => {
+    expect(validate(outcomeEvent({ build: { planReviewed: true } }))).toEqual({ ok: true });
+    expect(validate(outcomeEvent({ build: { planReviewed: false } }))).toEqual({ ok: true });
+    expect(validate(outcomeEvent({ build: { redTests: 2 } }))).toEqual({ ok: true });
+    expect(validate(outcomeEvent({}))).toEqual({ ok: true });
+
+    for (const bad of ["true", 1, 0, null, {}]) {
+      const r = validate(outcomeEvent({ build: { planReviewed: bad } }));
+      expect(r.ok, JSON.stringify(bad)).toBe(false);
+      expect(r.reason, JSON.stringify(bad)).toContain("planReviewed");
+    }
+
+    const normalized = normalize(outcomeEvent({ build: { planReviewed: false } }));
+    expect((normalized as { build?: { planReviewed?: unknown } }).build?.planReviewed).toBe(false);
+  });
+});
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 87ce6593b..7bf541a25 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -621,6 +621,7 @@ export interface BuildBlock {
     };
   } | null;
   redTests?: number;
+  planReviewed?: boolean;
 }
 
 /**
@@ -1311,7 +1312,9 @@ function oldRun(r: Obj): Obj {
   const parts = steps.map(([, st]) => st);
   const isBuild =
     r["workflow"] === "build" ||
-    ["verify", "gapsRemediate", "holistic", "challenge", "redTests"].some((k) => k in r);
+    ["verify", "gapsRemediate", "holistic", "challenge", "redTests", "planReviewed"].some(
+      (k) => k in r,
+    );
   const ch = isObj(r["challenge"]) ? r["challenge"] : undefined;
   const f = isObj(ch?.["findings"]) ? (ch!["findings"] as Obj) : undefined;
   const lines = objOf(r["lines"]);
@@ -1384,6 +1387,7 @@ function oldRun(r: Obj): Obj {
               }
             : undefined,
           redTests: numOr(r["redTests"]),
+          planReviewed: typeof r["planReviewed"] === "boolean" ? r["planReviewed"] : undefined,
         })
       : undefined,
     scan: defined({ rows: r["sourceRows"], afterEnd: r["afterEnd"], settled: r["settled"] }),
@@ -1943,6 +1947,18 @@ export function validate(event: unknown): ValidationResult {
         reason: `outcome plan.source must be file|converted (got: ${String(source)})`,
       };
     }
+    const buildObj = e["build"];
+    if (buildObj !== undefined) {
+      if (!isObj(buildObj)) {
+        return { ok: false, reason: "outcome build must be an object when present" };
+      }
+      if (buildObj["planReviewed"] !== undefined && typeof buildObj["planReviewed"] !== "boolean") {
+        return {
+          ok: false,
+          reason: `outcome build.planReviewed must be a boolean when present (got: ${String(buildObj["planReviewed"])})`,
+        };
+      }
+    }
     const context = e["context"];
     if (context !== undefined) {
       const byAgent = field(context, "byAgent");
diff --git a/.bkit/core/prompts/bkit-debug-abort-handover.md b/.bkit/core/prompts/bkit-debug-abort-handover.md
index b4d8b024f..87d881711 100644
--- a/.bkit/core/prompts/bkit-debug-abort-handover.md
+++ b/.bkit/core/prompts/bkit-debug-abort-handover.md
@@ -64,47 +64,47 @@ maxTurns: 100
 
 ## Owner Stop
 
-[Quote the owner question and answer, or the decision file, verbatim. **If** none → omit this section. Initially set to PENDING.]
+[Quote the owner question and answer, or the decision file, verbatim. **If** none → omit this section. Initially set to `PENDING`.]
 
 ## The Short Version
 
-[Two or three plain sentences for a reader who is not an engineer: what is broken and why the run stopped, by owner stop or failure. Initially set to PENDING.]
+[Two or three plain sentences for a reader who is not an engineer: what is broken and why the run stopped, by owner stop or failure. Initially set to `PENDING`.]
 
 ## What's Actually Happening
 
-[Trace Symptom → Trigger → Proximate cause → Root cause → Contributing factors. Initially set to PENDING.]
+[Trace Symptom → Trigger → Proximate cause → Root cause → Contributing factors. Initially set to `PENDING`.]
 
 ## Rot Signals
 
-[List deduplicated comma-separated slugs and evidence. **If** none → None. Initially set to PENDING.]
+[List deduplicated comma-separated slugs and evidence. **If** none → None. Initially set to `PENDING`.]
 
 ## Out-of-Scope Recommendations
 
-[List deduplicated paths and rationales. **If** none → None. Initially set to PENDING.]
+[List deduplicated paths and rationales. **If** none → None. Initially set to `PENDING`.]
 
 ## Attempt History
 
-[Give a table of each attempt's Strategy (STANDARD|PIVOT|FINAL), what was tried and why it failed. Initially set to PENDING.]
+[Give a table of each attempt's Strategy (`STANDARD|PIVOT|FINAL`), what was tried and why it failed. Initially set to `PENDING`.]
 
 ## Verified Resolutions (do not roll back)
 
-[List working changes to keep. Initially set to PENDING.]
+[List working changes to keep. Initially set to `PENDING`.]
 
 ## Persistent Errors
 
-[List failed jobs or requirements, files, exact errors and the event sequence. Initially set to PENDING.]
+[List failed jobs or requirements, files, exact errors and the event sequence. Initially set to `PENDING`.]
 
 ## Recommended Next Steps
 
-[Give 3-4 ranked options with ✅ FIXES, ❌ does not FIX and ⚠️ COST. Initially set to PENDING.]
+[Give 3-4 ranked options with ✅ FIXES, ❌ does not FIX and ⚠️ COST. Initially set to `PENDING`.]
 
 ## Recommended Path
 
-[Name the chosen option and explain why. Initially set to PENDING.]
+[Name the chosen option and explain why. Initially set to `PENDING`.]
 
 ## Reference Docs
 
-[List diagnoses, remediations, CI runs and observability evidence. Initially set to PENDING.]
+[List diagnoses, remediations, CI runs and observability evidence. Initially set to `PENDING`.]
 
 [End with the caller's resume line and any Next step: line.]
 ```
diff --git a/.bkit/version b/.bkit/version
index 10af49e0d..97b06c5b8 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -22,7 +22,7 @@
     ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "efcbe2da0777a3ecb11a1f48a456214666b6c881a99ded9346276e7cb8d7526b",
     ".claude/agents/bkit-build-plan-verify.md": "bc6d320a48ecb10280dc63f604a19f630eec498e372cdf36986458513844e618",
-    ".claude/agents/bkit-debug-abort-handover.md": "6e276a87558ea67945dc4b1cd4335c2baa4f66097c4e6c65670f9f94ff78cb5e",
+    ".claude/agents/bkit-debug-abort-handover.md": "3b004d5136258fd6b8432973a38bcccd21d821927cdbcf09c9356379f36f048d",
     ".claude/agents/bkit-debug-failure-diagnose.md": "4ae462f5f70c5d188ddf4ad6cf926e62a15e8b17e8c89286f9f39447d943fd98",
     ".claude/agents/bkit-debug-failure-remediate.md": "4bb1c3db6d29d6a94ce2257c08754c12b407cd9160f24859a5c53ef2438ff3af",
     ".claude/agents/bkit-debug-failure-soak.md": "95b44f95be4b41154cf30d26aef0a501270615d8fcb813eaadb80329f61b4bd2",
@@ -54,7 +54,7 @@
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "bd0f06bb0059752dcb731407a83f3b79bb53ce7073edccca537cc46b9b7bb1a6",
     ".cursor/agents/bkit-build-plan-verify.md": "554ec8b3fc684ffb85647931c0f0776f9f91ebe6c794d80e7ca0e3fe903c1b69",
-    ".cursor/agents/bkit-debug-abort-handover.md": "e7a3eb04acf98362fdac9a55cd8890729ed4ab1825cfe6c1f16dc170751424e4",
+    ".cursor/agents/bkit-debug-abort-handover.md": "a376cdb429db9e65fd5c6b9ee8e0d672ba58aa3a3a49bbf313565c2cd1e8056d",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "e1006449d98656805195312745a8df34fbd25bb6150a21d1ad885a777722fffe",
     ".cursor/agents/bkit-debug-failure-remediate.md": "d7487b20e7066af92bf05f3b6ed9ea52ac3fb51ca19362e26f9f6e3b2508ba6c",
     ".cursor/agents/bkit-debug-failure-soak.md": "983f407c30cdd5f62436053a3f422ec190a342ced1faaebf0577c4a97d12f21e",
@@ -80,7 +80,7 @@
     ".opencode/agents/bkit-build-install-skills.md": "0708da65441cd8554bf20b19bdcdb7dd81efd95346ec9a8721b52a33d4b2378a",
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "065ded71e3a235c5a2390439dbde3ff342296bb5130889dc91f2f53f48d5a603",
     ".opencode/agents/bkit-build-plan-verify.md": "fc889d21fa6860b28571a770119d2b124439ccb4f4b849d2f14b36810b9702e8",
-    ".opencode/agents/bkit-debug-abort-handover.md": "35d9fe37f5286af0f4eb62e4aaae41173ca6e786cd1905d9fa4d61436dd44b53",
+    ".opencode/agents/bkit-debug-abort-handover.md": "f1c893f53a7708d2dcab81c5134630d6a68af9714003be82cf623c7850e49bac",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "ee29a779cab9adcf169b507bb0730e68d6c823c62191452f3bbc25a796d84b5b",
     ".opencode/agents/bkit-debug-failure-remediate.md": "ead7897dee3946d12b155257d9aad34cf4c21ce4a49272f0ff3865cc8742ed20",
     ".opencode/agents/bkit-debug-failure-soak.md": "412fa58d5f325e12bf7752976bd5f0cb86a2b56e6f918c1bdad160aca4f89031",
@@ -120,7 +120,7 @@
     ".codex/agents/bkit-build-plan-current.toml": "c85145d717ee2a5f39d472714a4807179563bac4d44c28f9cea268b556753724",
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "7f25aee40a00cdd3e34a37322f9ad2b0a4abd4c734622e6b5bfb51778e1f9268",
     ".codex/agents/bkit-build-plan-verify.toml": "d05afc996c26c59c76f6a042f404e51254bef61b651eb4d9ed4113fb2f04295e",
-    ".codex/agents/bkit-debug-abort-handover.toml": "6fdbb7ec2c6b7a598501ae7f6e492875dcd221cb65ced0ba3f72f1b5d05f5a9b",
+    ".codex/agents/bkit-debug-abort-handover.toml": "b88f017282abb3ce4d5b05ffdc3b0b8c248edfdf14181e8bdf2a53f5fec0837a",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "80c2d11bada719e428a1b092aaa06b2cfb39a81d7887f46f3d41784abf54cff9",
     ".codex/agents/bkit-debug-failure-remediate.toml": "235137d0b2118994b04bdb0d29ffa1542bc0a4f4abb7b8116ae05881dbd431e6",
     ".codex/agents/bkit-debug-failure-soak.toml": "dba406303a530fd2f57d4d222b890e14f4b60507b0f79362506f4a6159a316d3",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "bfe9c426086773fb47bb6188702738536afe160d65c53441559b47e95ed2ba77",
+    ".bkit/cli.md": "1dc466259a584b36d2346daedbf49a63ab40c6631251aef4d8863b440da01da0",
     ".claude/agents/bkit-build-plan-tests.md": "dd40c5151e992e75a24e54b92fa071becbe8f81bb96efa2a42fb5a6073b6d39a",
     ".cursor/agents/bkit-build-plan-tests.md": "eda8dbf492dfd98e1680be019bf5d77c106c25dfe8d07faa866c42e48737700e",
     ".opencode/agents/bkit-build-plan-tests.md": "0b01284f9662793accc1d0f5e4186e8157aae4321f2f00cee8fb570836d8624c",
diff --git a/.claude/agents/bkit-debug-abort-handover.md b/.claude/agents/bkit-debug-abort-handover.md
index 0c2e583fd..03d0b3ea1 100644
--- a/.claude/agents/bkit-debug-abort-handover.md
+++ b/.claude/agents/bkit-debug-abort-handover.md
@@ -66,47 +66,47 @@ autoCompactWindow: 300000
 
 ## Owner Stop
 
-[Quote the owner question and answer, or the decision file, verbatim. **If** none → omit this section. Initially set to PENDING.]
+[Quote the owner question and answer, or the decision file, verbatim. **If** none → omit this section. Initially set to `PENDING`.]
 
 ## The Short Version
 
-[Two or three plain sentences for a reader who is not an engineer: what is broken and why the run stopped, by owner stop or failure. Initially set to PENDING.]
+[Two or three plain sentences for a reader who is not an engineer: what is broken and why the run stopped, by owner stop or failure. Initially set to `PENDING`.]
 
 ## What's Actually Happening
 
-[Trace Symptom → Trigger → Proximate cause → Root cause → Contributing factors. Initially set to PENDING.]
+[Trace Symptom → Trigger → Proximate cause → Root cause → Contributing factors. Initially set to `PENDING`.]
 
 ## Rot Signals
 
-[List deduplicated comma-separated slugs and evidence. **If** none → None. Initially set to PENDING.]
+[List deduplicated comma-separated slugs and evidence. **If** none → None. Initially set to `PENDING`.]
 
 ## Out-of-Scope Recommendations
 
-[List deduplicated paths and rationales. **If** none → None. Initially set to PENDING.]
+[List deduplicated paths and rationales. **If** none → None. Initially set to `PENDING`.]
 
 ## Attempt History
 
-[Give a table of each attempt's Strategy (STANDARD|PIVOT|FINAL), what was tried and why it failed. Initially set to PENDING.]
+[Give a table of each attempt's Strategy (`STANDARD|PIVOT|FINAL`), what was tried and why it failed. Initially set to `PENDING`.]
 
 ## Verified Resolutions (do not roll back)
 
-[List working changes to keep. Initially set to PENDING.]
+[List working changes to keep. Initially set to `PENDING`.]
 
 ## Persistent Errors
 
-[List failed jobs or requirements, files, exact errors and the event sequence. Initially set to PENDING.]
+[List failed jobs or requirements, files, exact errors and the event sequence. Initially set to `PENDING`.]
 
 ## Recommended Next Steps
 
-[Give 3-4 ranked options with ✅ FIXES, ❌ does not FIX and ⚠️ COST. Initially set to PENDING.]
+[Give 3-4 ranked options with ✅ FIXES, ❌ does not FIX and ⚠️ COST. Initially set to `PENDING`.]
 
 ## Recommended Path
 
-[Name the chosen option and explain why. Initially set to PENDING.]
+[Name the chosen option and explain why. Initially set to `PENDING`.]
 
 ## Reference Docs
 
-[List diagnoses, remediations, CI runs and observability evidence. Initially set to PENDING.]
+[List diagnoses, remediations, CI runs and observability evidence. Initially set to `PENDING`.]
 
 [End with the caller's resume line and any Next step: line.]
 ```
diff --git a/.codex/agents/bkit-debug-abort-handover.toml b/.codex/agents/bkit-debug-abort-handover.toml
index d40390847..19e0f7c51 100644
--- a/.codex/agents/bkit-debug-abort-handover.toml
+++ b/.codex/agents/bkit-debug-abort-handover.toml
@@ -56,47 +56,47 @@ developer_instructions = """
 
 ## Owner Stop
 
-[Quote the owner question and answer, or the decision file, verbatim. **If** none → omit this section. Initially set to PENDING.]
+[Quote the owner question and answer, or the decision file, verbatim. **If** none → omit this section. Initially set to `PENDING`.]
 
 ## The Short Version
 
-[Two or three plain sentences for a reader who is not an engineer: what is broken and why the run stopped, by owner stop or failure. Initially set to PENDING.]
+[Two or three plain sentences for a reader who is not an engineer: what is broken and why the run stopped, by owner stop or failure. Initially set to `PENDING`.]
 
 ## What's Actually Happening
 
-[Trace Symptom → Trigger → Proximate cause → Root cause → Contributing factors. Initially set to PENDING.]
+[Trace Symptom → Trigger → Proximate cause → Root cause → Contributing factors. Initially set to `PENDING`.]
 
 ## Rot Signals
 
-[List deduplicated comma-separated slugs and evidence. **If** none → None. Initially set to PENDING.]
+[List deduplicated comma-separated slugs and evidence. **If** none → None. Initially set to `PENDING`.]
 
 ## Out-of-Scope Recommendations
 
-[List deduplicated paths and rationales. **If** none → None. Initially set to PENDING.]
+[List deduplicated paths and rationales. **If** none → None. Initially set to `PENDING`.]
 
 ## Attempt History
 
-[Give a table of each attempt's Strategy (STANDARD|PIVOT|FINAL), what was tried and why it failed. Initially set to PENDING.]
+[Give a table of each attempt's Strategy (`STANDARD|PIVOT|FINAL`), what was tried and why it failed. Initially set to `PENDING`.]
 
 ## Verified Resolutions (do not roll back)
 
-[List working changes to keep. Initially set to PENDING.]
+[List working changes to keep. Initially set to `PENDING`.]
 
 ## Persistent Errors
 
-[List failed jobs or requirements, files, exact errors and the event sequence. Initially set to PENDING.]
+[List failed jobs or requirements, files, exact errors and the event sequence. Initially set to `PENDING`.]
 
 ## Recommended Next Steps
 
-[Give 3-4 ranked options with ✅ FIXES, ❌ does not FIX and ⚠️ COST. Initially set to PENDING.]
+[Give 3-4 ranked options with ✅ FIXES, ❌ does not FIX and ⚠️ COST. Initially set to `PENDING`.]
 
 ## Recommended Path
 
-[Name the chosen option and explain why. Initially set to PENDING.]
+[Name the chosen option and explain why. Initially set to `PENDING`.]
 
 ## Reference Docs
 
-[List diagnoses, remediations, CI runs and observability evidence. Initially set to PENDING.]
+[List diagnoses, remediations, CI runs and observability evidence. Initially set to `PENDING`.]
 
 [End with the caller's resume line and any Next step: line.]
 ```
diff --git a/.cursor/agents/bkit-debug-abort-handover.md b/.cursor/agents/bkit-debug-abort-handover.md
index 2146d0f13..6ec30252e 100644
--- a/.cursor/agents/bkit-debug-abort-handover.md
+++ b/.cursor/agents/bkit-debug-abort-handover.md
@@ -63,47 +63,47 @@ tools:
 
 ## Owner Stop
 
-[Quote the owner question and answer, or the decision file, verbatim. **If** none → omit this section. Initially set to PENDING.]
+[Quote the owner question and answer, or the decision file, verbatim. **If** none → omit this section. Initially set to `PENDING`.]
 
 ## The Short Version
 
-[Two or three plain sentences for a reader who is not an engineer: what is broken and why the run stopped, by owner stop or failure. Initially set to PENDING.]
+[Two or three plain sentences for a reader who is not an engineer: what is broken and why the run stopped, by owner stop or failure. Initially set to `PENDING`.]
 
 ## What's Actually Happening
 
-[Trace Symptom → Trigger → Proximate cause → Root cause → Contributing factors. Initially set to PENDING.]
+[Trace Symptom → Trigger → Proximate cause → Root cause → Contributing factors. Initially set to `PENDING`.]
 
 ## Rot Signals
 
-[List deduplicated comma-separated slugs and evidence. **If** none → None. Initially set to PENDING.]
+[List deduplicated comma-separated slugs and evidence. **If** none → None. Initially set to `PENDING`.]
 
 ## Out-of-Scope Recommendations
 
-[List deduplicated paths and rationales. **If** none → None. Initially set to PENDING.]
+[List deduplicated paths and rationales. **If** none → None. Initially set to `PENDING`.]
 
 ## Attempt History
 
-[Give a table of each attempt's Strategy (STANDARD|PIVOT|FINAL), what was tried and why it failed. Initially set to PENDING.]
+[Give a table of each attempt's Strategy (`STANDARD|PIVOT|FINAL`), what was tried and why it failed. Initially set to `PENDING`.]
 
 ## Verified Resolutions (do not roll back)
 
-[List working changes to keep. Initially set to PENDING.]
+[List working changes to keep. Initially set to `PENDING`.]
 
 ## Persistent Errors
 
-[List failed jobs or requirements, files, exact errors and the event sequence. Initially set to PENDING.]
+[List failed jobs or requirements, files, exact errors and the event sequence. Initially set to `PENDING`.]
 
 ## Recommended Next Steps
 
-[Give 3-4 ranked options with ✅ FIXES, ❌ does not FIX and ⚠️ COST. Initially set to PENDING.]
+[Give 3-4 ranked options with ✅ FIXES, ❌ does not FIX and ⚠️ COST. Initially set to `PENDING`.]
 
 ## Recommended Path
 
-[Name the chosen option and explain why. Initially set to PENDING.]
+[Name the chosen option and explain why. Initially set to `PENDING`.]
 
 ## Reference Docs
 
-[List diagnoses, remediations, CI runs and observability evidence. Initially set to PENDING.]
+[List diagnoses, remediations, CI runs and observability evidence. Initially set to `PENDING`.]
 
 [End with the caller's resume line and any Next step: line.]
 ```
diff --git a/.opencode/agents/bkit-debug-abort-handover.md b/.opencode/agents/bkit-debug-abort-handover.md
index 144f7213e..873ab317b 100644
--- a/.opencode/agents/bkit-debug-abort-handover.md
+++ b/.opencode/agents/bkit-debug-abort-handover.md
@@ -64,47 +64,47 @@ tools:
 
 ## Owner Stop
 
-[Quote the owner question and answer, or the decision file, verbatim. **If** none → omit this section. Initially set to PENDING.]
+[Quote the owner question and answer, or the decision file, verbatim. **If** none → omit this section. Initially set to `PENDING`.]
 
 ## The Short Version
 
-[Two or three plain sentences for a reader who is not an engineer: what is broken and why the run stopped, by owner stop or failure. Initially set to PENDING.]
+[Two or three plain sentences for a reader who is not an engineer: what is broken and why the run stopped, by owner stop or failure. Initially set to `PENDING`.]
 
 ## What's Actually Happening
 
-[Trace Symptom → Trigger → Proximate cause → Root cause → Contributing factors. Initially set to PENDING.]
+[Trace Symptom → Trigger → Proximate cause → Root cause → Contributing factors. Initially set to `PENDING`.]
 
 ## Rot Signals
 
-[List deduplicated comma-separated slugs and evidence. **If** none → None. Initially set to PENDING.]
+[List deduplicated comma-separated slugs and evidence. **If** none → None. Initially set to `PENDING`.]
 
 ## Out-of-Scope Recommendations
 
-[List deduplicated paths and rationales. **If** none → None. Initially set to PENDING.]
+[List deduplicated paths and rationales. **If** none → None. Initially set to `PENDING`.]
 
 ## Attempt History
 
-[Give a table of each attempt's Strategy (STANDARD|PIVOT|FINAL), what was tried and why it failed. Initially set to PENDING.]
+[Give a table of each attempt's Strategy (`STANDARD|PIVOT|FINAL`), what was tried and why it failed. Initially set to `PENDING`.]
 
 ## Verified Resolutions (do not roll back)
 
-[List working changes to keep. Initially set to PENDING.]
+[List working changes to keep. Initially set to `PENDING`.]
 
 ## Persistent Errors
 
-[List failed jobs or requirements, files, exact errors and the event sequence. Initially set to PENDING.]
+[List failed jobs or requirements, files, exact errors and the event sequence. Initially set to `PENDING`.]
 
 ## Recommended Next Steps
 
-[Give 3-4 ranked options with ✅ FIXES, ❌ does not FIX and ⚠️ COST. Initially set to PENDING.]
+[Give 3-4 ranked options with ✅ FIXES, ❌ does not FIX and ⚠️ COST. Initially set to `PENDING`.]
 
 ## Recommended Path
 
-[Name the chosen option and explain why. Initially set to PENDING.]
+[Name the chosen option and explain why. Initially set to `PENDING`.]
 
 ## Reference Docs
 
-[List diagnoses, remediations, CI runs and observability evidence. Initially set to PENDING.]
+[List diagnoses, remediations, CI runs and observability evidence. Initially set to `PENDING`.]
 
 [End with the caller's resume line and any Next step: line.]
 ```
diff --git a/DETAILS.md b/DETAILS.md
index 4744ba3d7..bd7036a9e 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2511 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2527 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>277 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -357,12 +357,12 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|572| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|576| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|481| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|166| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|98| n_bkit_core_engine_checks
+  n_bkit_core_engine_commands -->|100| n_bkit_core_engine_checks
   n_bkit_core_engine_checks -->|97| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
   n_bkit_core_engine_commands -->|46| n_bkit_core_engine_render
diff --git a/dist/commands/analysis.js b/dist/commands/analysis.js
index 44ceffafe..2b4279833 100644
--- a/dist/commands/analysis.js
+++ b/dist/commands/analysis.js
@@ -82,6 +82,19 @@ export function computeChallengeGate(rows) {
     }
     return out;
 }
+/** Over the outcome rows whose `build.planReviewed` is a boolean. */
+export function computePlanReviewStats(rows) {
+    const out = { unreviewed: 0, total: 0 };
+    for (const r of rows) {
+        const reviewed = r.build?.planReviewed;
+        if (typeof reviewed !== "boolean")
+            continue;
+        out.total++;
+        if (!reviewed)
+            out.unreviewed++;
+    }
+    return out;
+}
 /** Each agent type's context peak over the outcome rows' `context` blocks, against `cap`. */
 export function computeAgentContext(rows, cap = AGENT_CONTEXT_CAP) {
     const by = {};
@@ -446,6 +459,7 @@ export function computeRunFigures(outcomeRows, counterRows, complianceRows, chat
         complianceRates: computeComplianceRates(complianceRows),
         versionCompliance: computeVersionCompliance(complianceRows),
         challengeGate: computeChallengeGate(outcomeRows),
+        planReview: computePlanReviewStats(outcomeRows),
         agentContext: computeAgentContext(outcomeRows),
         compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
         hosts: computeRunHosts(outcomeRows),
diff --git a/dist/commands/stats.js b/dist/commands/stats.js
index b330b286c..dbcb54ba4 100644
--- a/dist/commands/stats.js
+++ b/dist/commands/stats.js
@@ -91,6 +91,10 @@ function runFigureSections(f, source) {
         out.push(`Small changes (under ${CHALLENGE_SMALL.lines} lines and ${CHALLENGE_SMALL.files} files) run the security reviewer alone.`, "");
         out.push(...table(["Runs", "Small (challenge-1 skipped)", "Large"], [[challengeGate.runs, challengeGate.small, challengeGate.large]]));
     }
+    if (f.planReview.total > 0) {
+        out.push("### Plan review", "");
+        out.push(`Builds built without your review: ${f.planReview.unreviewed} of ${f.planReview.total}.`, "");
+    }
     const context = f.agentContext;
     out.push("### Agent context peaks", "");
     if (context.recorded === 0) {
@@ -136,7 +140,7 @@ function runFigureSections(f, source) {
  * The report as markdown sections under `## ` headings. `title` is the `# ` heading;
  * `header` the block under it: which rows were read, and the rules for reading the file.
  */
-export function renderStatsMarkdown(report, title, header) {
+export function renderStatsMarkdown(report, title = "bkit stats", header = "") {
     const { counts, runs, deferralDiscipline } = report;
     const out = [`# ${title}`, "", header, ""];
     out.push("## Rows", "");
diff --git a/dist/commands/tips.js b/dist/commands/tips.js
index 4964b16e5..1cd502c56 100644
--- a/dist/commands/tips.js
+++ b/dist/commands/tips.js
@@ -5,12 +5,34 @@
 // output unless `bkit-star` is in `bkit.advisories.ignore`. Local checks only, no network; prints
 // nothing when no tip fires and no star line shows; exits 0. What the last disk clean-up left
 // for the person to decide (`bkit disk prune` notes) comes first, outside the tip cap.
-import { collectTips, formatTips } from "../checks/tips/index.js";
+import * as path from "node:path";
+import { collectTips, formatTips, tipsBase } from "../checks/tips/index.js";
 import { formatNotes, readNotes } from "./workflow/disk.js";
-/** What `bkit tips` prints: disk-prune notes, then the tips; "" when nothing applies. */
+import { pendingPlanReviews } from "./workflow/plans.js";
+function pendingPlanReviewNote(cwd) {
+    const base = tipsBase(cwd);
+    const seen = new Set();
+    const addFrom = (root) => {
+        for (const item of pendingPlanReviews(root)) {
+            seen.add(`${item.month}/${item.fid}`);
+        }
+    };
+    if (base !== null)
+        addFrom(base);
+    if (base === null || path.resolve(cwd) !== path.resolve(base))
+        addFrom(cwd);
+    return seen.size > 0
+        ? `Plans waiting for your review: ${seen.size} — run \`bkit plans unreviewed\` to see them.`
+        : "";
+}
+/** What `bkit tips` prints: pending plan reviews, disk-prune notes, then the tips; "" when nothing applies. */
 export function tipsText(all, workflow, cwd) {
     const { tips, star } = collectTips(cwd);
-    return [formatNotes(readNotes(cwd)), formatTips(tips, { all, workflow, star })]
+    return [
+        pendingPlanReviewNote(cwd),
+        formatNotes(readNotes(cwd)),
+        formatTips(tips, { all, workflow, star }),
+    ]
         .filter((part) => part !== "")
         .join("\n\n");
 }
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 02b3d4a04..296983537 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -995,7 +995,57 @@ export function tickCarriedVerifyTasks(planFile, read, rel, group) {
     return ticked;
 }
 /** The pauses whose `decisions counts` takes no flags, so a resume can write their row. */
-export const BARE_COUNT_QUESTIONS = ["CHALLENGE", "CHANGED_TESTS", "UNPROVEN"];
+export const BARE_COUNT_QUESTIONS = ["CHALLENGE", "CHANGED_TESTS", "UNPROVEN", "PLAN_REVIEW"];
+/** Whether a decision file header belongs to a `PLAN_REVIEW` pause. */
+export const isPlanReviewHeader = (header) => header.From === "plan" || header.Question === "PLAN_REVIEW";
+/** Drops malformed JSONL lines from `status.jsonl` text so read-only checks never throw. */
+function sanitizeStatusText(text) {
+    const valid = [];
+    for (const line of text.split(/\r?\n/)) {
+        const trimmed = line.trim();
+        if (trimmed === "")
+            continue;
+        const parsed = parseStatusLines(trimmed, "status.jsonl");
+        if (!("line" in parsed))
+            valid.push(trimmed);
+    }
+    return valid.length > 0 ? `${valid.join("\n")}\n` : "";
+}
+/**
+ * Whether any `From: plan` / `Question: PLAN_REVIEW` decision file in `decisionFiles` has a
+ * folded `Q1` `decision-answer` row recorded by the owner (`by === "owner"`, `assumed === false`,
+ * not `Stop`, not rejected). Reads answers across all workflows (so `/bkit-ship` confirmations
+ * count), ignores `[x]` checkboxes in the plan file, and tolerates malformed `status.jsonl` lines.
+ */
+export function hasOwnerPlanReview(read, statusRel, decisionFiles) {
+    for (const rel of decisionFiles) {
+        const text = read(rel);
+        if (text === null)
+            continue;
+        const header = decisionHeader(text);
+        if (!isPlanReviewHeader(header))
+            continue;
+        const besideRel = path.join(path.dirname(rel), "status.jsonl");
+        const safeRead = (target) => {
+            if (target === besideRel || target === statusRel) {
+                const raw = read(statusRel) ?? read(target);
+                return raw === null ? null : sanitizeStatusText(raw);
+            }
+            return read(target);
+        };
+        const items = decisionItems(safeRead, rel);
+        const q1 = items.find((i) => i.n === 1);
+        if (q1 !== undefined &&
+            q1.decision !== null &&
+            !/^Stop\b/i.test(q1.decision) &&
+            q1.by === "owner" &&
+            !q1.assumed &&
+            !q1.rejected) {
+            return true;
+        }
+    }
+    return false;
+}
 /**
  * Whether the pause file `rel` reads as never written: no `decision-counts` row names it, it
  * holds no question a resume reads (`pauseProblem` refuses it, or an old file has none), and its
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 192eec6bb..3d771a6ca 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -9,7 +9,9 @@
 // write itself stays an MCP call in the workflow; this prepares its body.
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { CommandError, EXIT } from "../lib.js";
+import { CommandError, EXIT, runGit, } from "../lib.js";
+import { decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, } from "./open-decision.js";
+import { parseStatusLines } from "../../ledgers/status.js";
 import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, stampMarker } from "./tracker.js";
 /** Exit code: no workstream parsed — the workflow's Failure Path. */
 export const EXIT_NONE = 3;
@@ -134,6 +136,252 @@ export function commentBody(plans, ws, opts) {
     ];
     return stampMarker(lines.join("\n"));
 }
+const CHECK_FIRST_TAG = /\[check this first\]/i;
+const SUMMARY_MISSING = "not in this plan";
+/** Strips leading emoji / non-alphanumeric prefix from a markdown heading title. */
+function normalizeHeadingTitle(raw) {
+    return raw
+        .replace(/^[^A-Za-z0-9]+/, "")
+        .trim()
+        .toLowerCase();
+}
+/** Collects concise substantive lines under the first heading matching `matcher`. */
+function extractSectionSnippet(planText, matcher, maxLines) {
+    const lines = planText.split(/\r?\n/);
+    let start = -1;
+    let level = 0;
+    for (let i = 0; i < lines.length; i++) {
+        const m = /^(#{2,3})\s+(.*?)\s*$/.exec(lines[i]);
+        if (m === null)
+            continue;
+        if (matcher.test(normalizeHeadingTitle(m[2]))) {
+            start = i;
+            level = m[1].length;
+            break;
+        }
+    }
+    if (start === -1)
+        return null;
+    const collected = [];
+    for (const raw of lines.slice(start + 1)) {
+        const h = /^(#{1,6})\s+/.exec(raw);
+        if (h !== null && h[1].length <= level)
+            break;
+        if (h !== null && /human confirmation/i.test(raw))
+            break;
+        const trimmed = raw.trim();
+        if (trimmed === "" ||
+            trimmed === "---" ||
+            trimmed.startsWith("<!--") ||
+            /^\|[\s:|-]+\|$/.test(trimmed) ||
+            /^- \[[ xX]\] /.test(trimmed) ||
+            trimmed.startsWith(">")) {
+            continue;
+        }
+        const clean = trimmed
+            .replace(/^[-*]\s+/, "")
+            .replace(CHECK_FIRST_TAG, "")
+            .trim();
+        if (clean === "")
+            continue;
+        collected.push(clean);
+        if (collected.length >= maxLines)
+            break;
+    }
+    return collected.length > 0 ? collected.join(" ") : null;
+}
+/**
+ * Extracts a concise (~15-line) plan summary comment from `planText`, scanning the full text
+ * for up to two `[check this first]` points, filling missing sections with `"not in this plan"`,
+ * and appending the one-line owner review command when unreviewed.
+ */
+export function extractPlanSummary(planText, opts = {}) {
+    const checkFirst = [];
+    for (const line of planText.split(/\r?\n/)) {
+        if (!CHECK_FIRST_TAG.test(line))
+            continue;
+        const clean = line
+            .trim()
+            .replace(/^(?:[-*]|\d+\.)\s+/, "")
+            .replace(CHECK_FIRST_TAG, "")
+            .trim();
+        if (clean !== "")
+            checkFirst.push(clean);
+        if (checkFirst.length >= 2)
+            break;
+    }
+    const narrative = extractSectionSnippet(planText, /^narrative\b/, 2) ?? SUMMARY_MISSING;
+    const criteria = extractSectionSnippet(planText, /^success criteria\b/, 3) ?? SUMMARY_MISSING;
+    const breaking = extractSectionSnippet(planText, /^breaking changes\b/, 2) ?? SUMMARY_MISSING;
+    const assumptions = extractSectionSnippet(planText, /^open questions\b/, 2) ?? SUMMARY_MISSING;
+    const lines = [
+        "### Plan Summary",
+        `- **What it does:** ${narrative}`,
+        `- **Done means:** ${criteria}`,
+        `- **Breaking changes & renames:** ${breaking}`,
+        `- **Assumptions & open questions:** ${assumptions}`,
+        "**Check this first:**",
+        ...(checkFirst.length > 0
+            ? checkFirst.map((point) => `- ${point}`)
+            : ["- None marked (no risky assumptions tagged `[check this first]` in this plan)."]),
+    ];
+    if (!opts.reviewed && opts.decisionFile) {
+        lines.push(`**Record your review:** \`bkit decisions apply --by=owner --file="${opts.decisionFile}" --answer=Q1=A\``);
+    }
+    return { comment: lines.join("\n"), checkFirst };
+}
+function decisionSortKey(filename) {
+    const m = /-decision-(\d+)-(\d+)\.md$/.exec(filename);
+    return m ? [Number(m[1]), Number(m[2])] : [0, 0];
+}
+function safeRealpath(dir) {
+    try {
+        return fs.realpathSync(dir);
+    }
+    catch {
+        return path.resolve(dir);
+    }
+}
+function activeRoots(root) {
+    const primary = safeRealpath(root);
+    const seen = new Set([primary]);
+    const out = [primary];
+    const res = runGit(primary, ["worktree", "list", "--porcelain"]);
+    if (res.ok) {
+        for (const line of res.stdout.split(/\r?\n/)) {
+            if (!line.startsWith("worktree "))
+                continue;
+            const wt = line.slice("worktree ".length).trim();
+            if (wt === "" || !fs.existsSync(wt))
+                continue;
+            const resolved = safeRealpath(wt);
+            if (!seen.has(resolved)) {
+                seen.add(resolved);
+                out.push(resolved);
+            }
+        }
+    }
+    return out;
+}
+/**
+ * Scans `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` across `root` and active git worktrees,
+ * returning built plans that have a `From: plan` / `Question: PLAN_REVIEW` decision file without
+ * a recorded owner `decision-answer` row. Deduplicates by `(month, fid)`, ignores hand-ticked
+ * checkboxes and legacy pre-`#909` logs, and tolerates malformed `status.jsonl` lines.
+ */
+export function pendingPlanReviews(root) {
+    const roots = activeRoots(root);
+    const primary = roots[0];
+    const reviewedKeys = new Set();
+    const pendingByKey = new Map();
+    for (const tree of roots) {
+        const plansDir = path.join(tree, "docs", "plans");
+        if (!fs.existsSync(plansDir))
+            continue;
+        let months;
+        try {
+            months = fs
+                .readdirSync(plansDir)
+                .filter((d) => /^\d{6}$/.test(d))
+                .sort();
+        }
+        catch {
+            continue;
+        }
+        const read = (rel) => {
+            const abs = path.isAbsolute(rel) ? rel : path.join(tree, rel);
+            try {
+                return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+            }
+            catch {
+                return null;
+            }
+        };
+        for (const month of months) {
+            const logsDir = path.join(plansDir, month, "logs");
+            if (!fs.existsSync(logsDir))
+                continue;
+            let fids;
+            try {
+                fids = fs.readdirSync(logsDir).sort();
+            }
+            catch {
+                continue;
+            }
+            for (const fid of fids) {
+                const logDir = path.join(logsDir, fid);
+                const statusAbs = path.join(logDir, "status.jsonl");
+                if (!fs.existsSync(statusAbs))
+                    continue;
+                let files;
+                try {
+                    files = fs.readdirSync(logDir);
+                }
+                catch {
+                    continue;
+                }
+                const planDecisions = files
+                    .filter((f) => /^[a-z]+-decision-\d+-\d+\.md$/.test(f))
+                    .filter((f) => {
+                    const text = read(path.relative(tree, path.join(logDir, f)));
+                    return text !== null && isPlanReviewHeader(decisionHeader(text));
+                })
+                    .sort((a, b) => {
+                    const [ar, ad] = decisionSortKey(a);
+                    const [br, bd] = decisionSortKey(b);
+                    return ar !== br ? ar - br : ad - bd;
+                });
+                if (planDecisions.length === 0)
+                    continue;
+                const statusText = read(path.relative(tree, statusAbs));
+                if (statusText === null)
+                    continue;
+                const planDecisionNames = new Set(planDecisions);
+                const countedNames = new Set();
+                for (const line of statusText.split(/\r?\n/)) {
+                    const trimmed = line.trim();
+                    if (trimmed === "")
+                        continue;
+                    const parsed = parseStatusLines(trimmed, "status.jsonl");
+                    if ("line" in parsed)
+                        continue;
+                    for (const row of parsed.rows) {
+                        if (row.type === "decision-counts" &&
+                            typeof row.file === "string" &&
+                            planDecisionNames.has(path.basename(row.file))) {
+                            countedNames.add(path.basename(row.file));
+                        }
+                    }
+                }
+                const countedDecisions = planDecisions.filter((f) => countedNames.has(f));
+                if (countedDecisions.length === 0)
+                    continue;
+                const key = `${month}/${fid}`;
+                const statusRel = path.relative(tree, statusAbs);
+                const decisionRels = countedDecisions.map((f) => path.relative(tree, path.join(logDir, f)));
+                if (hasOwnerPlanReview(read, statusRel, decisionRels)) {
+                    reviewedKeys.add(key);
+                    pendingByKey.delete(key);
+                    continue;
+                }
+                if (reviewedKeys.has(key) || pendingByKey.has(key))
+                    continue;
+                const latestRel = decisionRels.at(-1);
+                const isWorktree = tree !== primary;
+                const commandTarget = isWorktree ? path.join(tree, latestRel) : latestRel;
+                pendingByKey.set(key, {
+                    month,
+                    fid,
+                    statusFile: statusRel,
+                    decisionFile: latestRel,
+                    worktree: isWorktree ? tree : null,
+                    command: `bkit decisions apply --by=owner --file="${commandTarget}" --answer=Q1=A`,
+                });
+            }
+        }
+    }
+    return [...pendingByKey.values()].sort((a, b) => a.month !== b.month ? a.month.localeCompare(b.month) : a.fid.localeCompare(b.fid));
+}
 const ARTIFACT_FLAG = {
     name: "artifact",
     type: "string",
@@ -201,5 +449,81 @@ export const plansCommand = {
                 return EXIT.OK;
             },
         },
+        summary: {
+            summary: "Build a concise plan summary comment body (unstamped) highlighting up to two [check this first] points.",
+            use: "workflow",
+            flags: [
+                { name: "plan", type: "string", required: true, help: "path to the plan markdown file" },
+                {
+                    name: "status",
+                    type: "string",
+                    required: true,
+                    help: "path to the run's status.jsonl",
+                },
+                {
+                    name: "decision-file",
+                    type: "string",
+                    help: "optional path to the PLAN_REVIEW decision file",
+                },
+            ],
+            output: {
+                comment: "the unstamped plan summary comment body",
+                commentFile: COMMENT_FILE_OUTPUT,
+                reviewed: "whether an owner decision-answer row already exists for the plan",
+                checkFirst: "up to two [check this first] points found in the plan",
+            },
+            run: (ctx) => {
+                const planAbs = path.resolve(ctx.cwd, String(ctx.flags.plan));
+                if (!fs.existsSync(planAbs))
+                    throw new CommandError(EXIT.USAGE, `--plan ${planAbs} does not exist`);
+                const planText = fs.readFileSync(planAbs, "utf-8");
+                const statusFlag = String(ctx.flags.status);
+                const statusAbs = path.resolve(ctx.cwd, statusFlag);
+                const statusRel = path.relative(ctx.cwd, statusAbs);
+                const decisionFlag = ctx.flags.decisionFile !== undefined ? String(ctx.flags.decisionFile) : undefined;
+                const logDir = path.dirname(statusAbs);
+                const decisionSet = new Set();
+                if (decisionFlag !== undefined) {
+                    decisionSet.add(path.relative(ctx.cwd, path.resolve(ctx.cwd, decisionFlag)));
+                }
+                if (fs.existsSync(logDir)) {
+                    for (const f of fs.readdirSync(logDir)) {
+                        if (/^[a-z]+-decision-\d+-\d+\.md$/.test(f)) {
+                            decisionSet.add(path.relative(ctx.cwd, path.join(logDir, f)));
+                        }
+                    }
+                }
+                const read = (rel) => {
+                    const abs = path.isAbsolute(rel) ? rel : path.join(ctx.cwd, rel);
+                    return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+                };
+                const reviewed = hasOwnerPlanReview(read, statusRel, [...decisionSet]);
+                const { comment, checkFirst } = extractPlanSummary(planText, {
+                    decisionFile: decisionFlag,
+                    reviewed,
+                });
+                ctx.emit({
+                    comment,
+                    commentFile: commentFileOf(ctx.cwd, comment, ctx),
+                    reviewed,
+                    checkFirst,
+                });
+                return EXIT.OK;
+            },
+        },
+        unreviewed: {
+            summary: "List built plans waiting for the owner's review across checkout and worktrees.",
+            use: "by-hand",
+            flags: [],
+            output: {
+                count: "number of built plans waiting for owner review",
+                plans: "[{month, fid, statusFile, decisionFile, worktree, command}] sorted by month and fid",
+            },
+            run: (ctx) => {
+                const plans = pendingPlanReviews(ctx.cwd);
+                ctx.emit({ count: plans.length, plans });
+                return EXIT.OK;
+            },
+        },
     },
 };
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 0acaa884b..c6360d278 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -181,7 +181,7 @@ const str = (v) => (typeof v === "string" ? v : null);
  * `plans`, LOW from its `build-challenge` rows among `deferrals` (the run's rows). The
  * challenge block carries the latest `challenge-gate` row's size as `gate`, when one exists.
  */
-export function buildBlock(rows, plans, deferrals) {
+export function buildBlock(rows, plans, deferrals, planReviewed) {
     const steps = rows.filter((r) => r.type === "step-done");
     const verify = steps
         .filter((r) => r.step === "build-plan-verify")
@@ -243,6 +243,7 @@ export function buildBlock(rows, plans, deferrals) {
             }
             : null,
         redTests: steps.filter((r) => r.step === "build-tests-red").length,
+        ...(planReviewed === undefined ? {} : { planReviewed }),
     };
 }
 /**
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 1ddabdde9..e3df70001 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -4,7 +4,7 @@
 // disk and passes `read` for the log files.
 import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
-import { decisionFileHeader, decisionItems, gateRerunAtCounts, settledPause, unwrittenPause, } from "./open-decision.js";
+import { decisionFileHeader, decisionHeader, decisionItems, gateRerunAtCounts, isPlanReviewHeader, settledPause, unwrittenPause, } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { oneLine } from "../../shared/text.js";
 import { challengeResolution, taskVerified } from "./summary-findings.js";
@@ -511,7 +511,9 @@ export function buildSummary(input) {
     const decided = groups
         .filter((g) => g.step === "build-decision")
         .flatMap((g) => g.rows.flatMap(({ row }) => artifactsOf(row)));
-    const acceptItems = decided.flatMap((rel) => decisionItems(read, rel, "build")
+    const acceptItems = decided
+        .filter((rel) => !isPlanReviewHeader(decisionHeader(read(rel) ?? "")))
+        .flatMap((rel) => decisionItems(read, rel, "build")
         .filter((i) => /^Accept\b/.test(i.decision ?? ""))
         .map((i) => ({
         assumed: i.assumed,
@@ -542,6 +544,9 @@ export function buildSummary(input) {
         concerns.push(`${grillAssumed.length} grill answer(s) assumed without the owner`);
     if (input.deferralsAdded > 0)
         concerns.push(`${input.deferralsAdded} deferral(s) from this run remain open`);
+    const unreviewedPlan = workflow === "build" && input.planReviewed === false;
+    if (unreviewedPlan)
+        concerns.unshift("Built from a plan you haven't reviewed");
     const verdict = fails.length > 0 ? "FAIL" : concerns.length > 0 ? "CONCERNS" : "PASS";
     const reasons = [...fails, ...concerns];
     // Next step.
@@ -602,7 +607,11 @@ export function buildSummary(input) {
             `- ${unlinked} agent-written ledger row${unlinked === 1 ? "" : "s"} since this run began ${unlinked === 1 ? "has" : "have"} no run link (written before run linking or by another run), so linkage is unavailable and ${unlinked === 1 ? "it is" : "they are"} not listed here.`,
         ]
         : [];
+    const planReviewLines = unreviewedPlan && !choices.some((r) => r.point === "build.plan")
+        ? ["- Plan review: Built from a plan you haven't reviewed (no owner review recorded)."]
+        : [];
     const taken = [
+        ...planReviewLines,
         ...choices.map((r) => choiceLine(r, workflow, read)),
         ...agentLines,
         ...unlinkedLines,
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 53dfb8a86..0482f7a47 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -43,7 +43,7 @@ import { agentContextBlock, buildBlock, chatFingerprint, ciList, contextSource,
 import { buildSummary, refOf, SUMMARY_WORKFLOWS } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
 import { EXIT_LOCK_BUSY, EXIT_REMOVE_FAILED, EXIT_SPLIT_BUCKET, acquireWorkflowLock, owns, readHolder, readRunsLenient, releaseLock, resolveMonth, workflowLockPath, } from "./locks.js";
-import { DECISION_LAYOUT, openDecision } from "./open-decision.js";
+import { DECISION_LAYOUT, hasOwnerPlanReview, openDecision } from "./open-decision.js";
 import { highestVersion } from "./plan-versions.js";
 import { mergePr, probePr } from "./prs.js";
 import { FEATURE_STATUS } from "./roadmap.js";
@@ -1298,7 +1298,27 @@ export function closeWorkflow(cwd, o, log) {
         ...(plan === undefined ? {} : { plan }),
         ...(workflow === "build"
             ? {
-                build: buildBlock(runRowsOf, planFiles(where.tree, where.month, o.fid), runDeferrals()),
+                build: buildBlock(runRowsOf, planFiles(where.tree, where.month, o.fid), runDeferrals(), (() => {
+                    const logDir = path.join(where.tree, logDirRel(where.month, o.fid));
+                    const statusRel = path
+                        .join(logDirRel(where.month, o.fid), "status.jsonl")
+                        .split(path.sep)
+                        .join("/");
+                    const decFiles = fs.existsSync(logDir)
+                        ? fs
+                            .readdirSync(logDir)
+                            .filter((f) => /^build-decision-.*\.md$/.test(f))
+                            .sort()
+                            .map((f) => path.join(logDirRel(where.month, o.fid), f).split(path.sep).join("/"))
+                        : [];
+                    const readFile = (r) => {
+                        const abs = path.resolve(where.tree, r);
+                        return fs.existsSync(abs) && fs.statSync(abs).isFile()
+                            ? fs.readFileSync(abs, "utf-8")
+                            : null;
+                    };
+                    return hasOwnerPlanReview(readFile, statusRel, decFiles);
+                })()),
             }
             : {}),
         ...(context === undefined ? {} : { context }),
@@ -1883,6 +1903,14 @@ function summaryVerb(ctx) {
     const ignoreMissing = isAdvisorySuppressed(tree, "project-docs-missing", "advisory");
     const ignoreUnpopulated = isAdvisorySuppressed(tree, "project-docs-unpopulated", "advisory");
     const unfilledDocs = listUnfilledProjectDocs(tree).filter((doc) => doc.state === "missing" ? !ignoreMissing : !ignoreUnpopulated);
+    const decisionFiles = (workflow === "build" || workflow === "ship") && fs.existsSync(logDir)
+        ? fs
+            .readdirSync(logDir)
+            .filter((f) => /^build-decision-.*\.md$/.test(f))
+            .sort()
+            .map((f) => rel(path.join(logDir, f)))
+        : [];
+    const planReviewed = workflow === "build" ? hasOwnerPlanReview(read, rel(file), decisionFiles) : undefined;
     const summary = buildSummary({
         root: tree,
         publish: publishFlag === undefined ? undefined : publishFlag === "true",
@@ -1895,13 +1923,8 @@ function summaryVerb(ctx) {
         agentDecisions: agentDecisions,
         unlinkedAgentDecisions,
         deferralsAdded: deferrals.filter((r) => r.status !== "CLOSED").length,
-        decisionFiles: (workflow === "build" || workflow === "ship") && fs.existsSync(logDir)
-            ? fs
-                .readdirSync(logDir)
-                .filter((f) => /^build-decision-.*\.md$/.test(f))
-                .sort()
-                .map((f) => rel(path.join(logDir, f)))
-            : [],
+        decisionFiles,
+        planReviewed,
         read,
         featureRows: workflow === "ship"
             ? events
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index 51cfa0bf8..fab89e27e 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -694,7 +694,7 @@ function oldRun(r) {
     ]));
     const parts = steps.map(([, st]) => st);
     const isBuild = r["workflow"] === "build" ||
-        ["verify", "gapsRemediate", "holistic", "challenge", "redTests"].some((k) => k in r);
+        ["verify", "gapsRemediate", "holistic", "challenge", "redTests", "planReviewed"].some((k) => k in r);
     const ch = isObj(r["challenge"]) ? r["challenge"] : undefined;
     const f = isObj(ch?.["findings"]) ? ch["findings"] : undefined;
     const lines = objOf(r["lines"]);
@@ -766,6 +766,7 @@ function oldRun(r) {
                     }
                     : undefined,
                 redTests: numOr(r["redTests"]),
+                planReviewed: typeof r["planReviewed"] === "boolean" ? r["planReviewed"] : undefined,
             })
             : undefined,
         scan: defined({ rows: r["sourceRows"], afterEnd: r["afterEnd"], settled: r["settled"] }),
@@ -1219,6 +1220,18 @@ export function validate(event) {
                 reason: `outcome plan.source must be file|converted (got: ${String(source)})`,
             };
         }
+        const buildObj = e["build"];
+        if (buildObj !== undefined) {
+            if (!isObj(buildObj)) {
+                return { ok: false, reason: "outcome build must be an object when present" };
+            }
+            if (buildObj["planReviewed"] !== undefined && typeof buildObj["planReviewed"] !== "boolean") {
+                return {
+                    ok: false,
+                    reason: `outcome build.planReviewed must be a boolean when present (got: ${String(buildObj["planReviewed"])})`,
+                };
+            }
+        }
         const context = e["context"];
         if (context !== undefined) {
             const byAgent = field(context, "byAgent");
diff --git a/docs/capabilities.md b/docs/capabilities.md
index f3120caf8..600f88039 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2511 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2527 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>277 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -134,12 +134,12 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|572| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|576| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|481| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|166| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|98| n_bkit_core_engine_checks
+  n_bkit_core_engine_commands -->|100| n_bkit_core_engine_checks
   n_bkit_core_engine_checks -->|97| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
   n_bkit_core_engine_commands -->|46| n_bkit_core_engine_render
@@ -235,7 +235,7 @@ flowchart LR
     n_bkit_core_engine_shared_package_roots[".bkit/core/engine/shared/package-roots<br/>16 symbols · 1 files"]
   end
   subgraph gncustom_telemetry["Telemetry"]
-    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>52 symbols · 1 files"]
+    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>54 symbols · 1 files"]
     n_bkit_core_engine_commands_comply[".bkit/core/engine/commands/comply<br/>20 symbols · 1 files"]
     n_bkit_core_engine_commands_stats[".bkit/core/engine/commands/stats<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_placeholders[".bkit/core/engine/install/placeholders<br/>6 symbols · 1 files"]
@@ -274,6 +274,7 @@ flowchart LR
       n_bkit_core_engine_commands_land["land<br/>17 symbols · 1 files"]
       n_bkit_core_engine_commands_lib["lib<br/>99 symbols · 1 files"]
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
+      n_bkit_core_engine_commands_tips["tips<br/>5 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>27 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_branches["branches<br/>162 symbols · 1 files"]
@@ -290,9 +291,9 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>8 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>77 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>80 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>53 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_plans["plans<br/>15 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_plans["plans<br/>24 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
@@ -410,6 +411,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_commands_workflow_tests
+  n_bkit_core_engine_commands_workflow_summary -->|18| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tests_base -->|18| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|18| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_opencode -->|18| n_bkit_core_engine_install_write
@@ -441,7 +443,6 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_roadmap -->|14| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_summary -->|14| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_checks_after_index -->|13| n_bkit_core_engine_checks_after_tools
@@ -450,6 +451,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_context -->|13| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
+  n_bkit_core_engine_commands_workflow_open_decision -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_package_roots
@@ -459,7 +461,6 @@ flowchart LR
   n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_context -->|12| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_ledgers -->|12| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_open_decision -->|12| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_plan_blocks
@@ -505,6 +506,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_uninstall -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_commands_workflow_plans -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_open_decision
@@ -525,6 +527,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_counters -->|8| n_bkit_core_engine_commands_workflow_loops
   n_bkit_core_engine_commands_workflow_decisions -->|8| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
+  n_bkit_core_engine_commands_workflow_plans -->|8| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|8| n_bkit_core_engine_commands_workflow_tasks
   n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
@@ -554,6 +557,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|7| n_bkit_core_engine_install_placeholders
   n_bkit_core_engine_commands_install_upgrade -->|7| n_bkit_core_engine_commands_install_install
   n_bkit_core_engine_commands_stats -->|7| n_bkit_core_engine_commands_analysis
+  n_bkit_core_engine_commands_tips -->|7| n_bkit_core_engine_checks_tips_index
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_shared_package_manager
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_challenge -->|7| n_bkit_core_engine_commands_workflow_counters
@@ -561,7 +565,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_open_decision -->|7| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_plans -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_commands_workflow_step_table
@@ -572,6 +575,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
+  n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
   n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_ledgers_telemetry
@@ -676,6 +680,7 @@ flowchart LR
   style n_bkit_core_engine_commands_land stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_lib stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_setup_setup stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_commands_tips stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_audit_report stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_branches stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_challenge stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
@@ -918,8 +923,8 @@ flowchart LR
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
@@ -1007,6 +1012,9 @@ flowchart LR
   linkStyle 265 stroke:#59636e80,stroke-width:2px
   linkStyle 266 stroke:#59636e80,stroke-width:2px
   linkStyle 267 stroke:#59636e80,stroke-width:2px
+  linkStyle 268 stroke:#59636e80,stroke-width:2px
+  linkStyle 269 stroke:#59636e80,stroke-width:2px
+  linkStyle 270 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
