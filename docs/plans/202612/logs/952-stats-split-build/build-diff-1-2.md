diff --git a/.bkit/cli.md b/.bkit/cli.md
index 8781d9f8e..30b4eed5c 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -412,7 +412,7 @@ Start, fail, hand over, summarize and close a phase workflow run; promote and li

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `start` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--session-dir` `--lock-held` `--token` `--branch` | Take the feature lock and open a run (workflow-started unless resuming). |
-| `fail` | workflow | **`--workflow`** `--fid` `--month` `--file` `--token` `--max-exceeded` `--label` `--pr` `--step-number` `--step-title` `--sub-step` `--error-file` `--error` `--stderr-file` `--next-step` `--post` `--issue` `--session-dir` | Failure Path: workflow-failed row, abort rebase, release lock, clear sentinels (with --token); the bkit:failed labels and the failure comment. |
+| `fail` | workflow | **`--workflow`** `--fid` `--month` `--file` `--token` `--max-exceeded` `--label` `--pr` `--step-number` `--step-title` `--sub-step` `--error-file` `--error` `--stderr-file` `--next-step` `--post` `--issue` `--cause` `--session-dir` | Failure Path: workflow-failed row, abort rebase, release lock, clear sentinels (with --token); the bkit:failed labels and the failure comment. |
 | `handover` | workflow | **`--workflow`** **`--fid`** `--month` `--push` `--flush` `--open-pr` `--ref` `--list-stray` `--worktree` `--owner-repo` `--post` | Keep a failed run's record: commit and push it on the feature branch, or land its logs and ledgers on dev (--push from dev / main, ship's --flush); print the handover comment. |
 | `close` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--pr-number` `--squash-sha` `--ref` `--owner-repo` `--outbox` `--record-step` `--message` `--label` `--verbose-ci-local` `--number` `--title` `--post` `--tree` `--ending` `--publish` `--flush` `--token` `--branch` `--session-dir` `--final-return` `--summary-file` `--summary` `--summary-missing` `--warning` `--line` `--suggest` | Grade compliance, workflow-done row, counter + outcome telemetry, report, artifact links; --flush lands ship's close on dev. |
 | `input` | workflow | **`--workflow`** **`--fid`** `--month` `--file` **`--run`** **`--prompt-file`** `--description-file` `--comments-file` `--plan` `--design` `--audit` | Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the plan, design and audit reports, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 9401eed13..321cd5aa0 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -412,7 +412,7 @@ Start, fail, hand over, summarize and close a phase workflow run; promote and li

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `start` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--session-dir` `--lock-held` `--token` `--branch` | Take the feature lock and open a run (workflow-started unless resuming). |
-| `fail` | workflow | **`--workflow`** `--fid` `--month` `--file` `--token` `--max-exceeded` `--label` `--pr` `--step-number` `--step-title` `--sub-step` `--error-file` `--error` `--stderr-file` `--next-step` `--post` `--issue` `--session-dir` | Failure Path: workflow-failed row, abort rebase, release lock, clear sentinels (with --token); the bkit:failed labels and the failure comment. |
+| `fail` | workflow | **`--workflow`** `--fid` `--month` `--file` `--token` `--max-exceeded` `--label` `--pr` `--step-number` `--step-title` `--sub-step` `--error-file` `--error` `--stderr-file` `--next-step` `--post` `--issue` `--cause` `--session-dir` | Failure Path: workflow-failed row, abort rebase, release lock, clear sentinels (with --token); the bkit:failed labels and the failure comment. |
 | `handover` | workflow | **`--workflow`** **`--fid`** `--month` `--push` `--flush` `--open-pr` `--ref` `--list-stray` `--worktree` `--owner-repo` `--post` | Keep a failed run's record: commit and push it on the feature branch, or land its logs and ledgers on dev (--push from dev / main, ship's --flush); print the handover comment. |
 | `close` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--pr-number` `--squash-sha` `--ref` `--owner-repo` `--outbox` `--record-step` `--message` `--label` `--verbose-ci-local` `--number` `--title` `--post` `--tree` `--ending` `--publish` `--flush` `--token` `--branch` `--session-dir` `--final-return` `--summary-file` `--summary` `--summary-missing` `--warning` `--line` `--suggest` | Grade compliance, workflow-done row, counter + outcome telemetry, report, artifact links; --flush lands ship's close on dev. |
 | `input` | workflow | **`--workflow`** **`--fid`** `--month` `--file` **`--run`** **`--prompt-file`** `--description-file` `--comments-file` `--plan` `--design` `--audit` | Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the plan, design and audit reports, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end. |
diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index b971e2060..da5942051 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -1177,3 +1177,110 @@ describe("runAnalysis — full report (WS4-T3)", () => {
     );
   });
 });
+
+function rankedEntries(value: unknown, keyField: string): Array<[string, number]> {
+  if (Array.isArray(value)) {
+    return value.map((item) => {
+      const rec = item as Record<string, unknown>;
+      return [String(rec[keyField]), Number(rec["count"])];
+    });
+  }
+  if (value !== null && typeof value === "object") {
+    return Object.entries(value as Record<string, number>);
+  }
+  return [];
+}
+
+describe("computeRunFigures — failed-run aggregation", () => {
+  let tmpDir: string;
+
+  beforeEach(() => {
+    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-analysis-failed-"));
+  });
+
+  afterEach(() => {
+    fs.rmSync(tmpDir, { recursive: true, force: true });
+  });
+
+  it("computes failed-run rate and cause breakdown separately from completed-run elapsed stats", () => {
+    const makeOutcome = (
+      ts: number,
+      workflow: string,
+      ending: string,
+      totalMinutes: number,
+      extra: Record<string, unknown> = {},
+    ) => ({
+      schema: 3,
+      ts,
+      kind: "outcome",
+      repo: "cbartens/bkit",
+      bkit: { version: "6.3.0" },
+      by: { workflow, step: `${workflow}-close-workflow` },
+      summary: `Workflow ${workflow} ended ${ending}.`,
+      run: { parentSha: `${ts}`.padEnd(40, "a").slice(0, 40) },
+      time: { start: ts - totalMinutes * 60_000, end: ts, totalMinutes },
+      ending,
+      ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+      ...extra,
+    });
+
+    const statsPath = path.join(tmpDir, "stats.jsonl");
+    const rows = [
+      makeOutcome(1_700_000_100_001, "build", "done", 40),
+      makeOutcome(1_700_000_200_001, "build", "done", 60),
+      makeOutcome(1_700_000_300_001, "build", "failed", 2, { cause: "max-attempts" }),
+      makeOutcome(1_700_000_400_001, "ship", "failed", 3, { cause: "ci-failed" }),
+      makeOutcome(1_700_000_500_001, "build", "failed", 4, { cause: "max-attempts" }),
+      makeOutcome(1_700_000_600_001, "utility", "failed", 1, {
+        by: { workflow: "utility", step: "manual" },
+        cause: "step-error",
+      }),
+    ];
+    fs.writeFileSync(statsPath, rows.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf-8");
+
+    const report = runAnalysis([statsPath]);
+
+    // Completed-run elapsed stats exclude failed runs (only 40 and 60 min).
+    expect(report.runs.workflow.elapsed).toMatchObject({
+      count: 2,
+      meanMinutes: 50,
+      minMinutes: 40,
+      maxMinutes: 60,
+    });
+
+    const wfFailures = Reflect.get(report.runs.workflow, "failures") as
+      Record<string, unknown> | undefined;
+    expect(wfFailures).toBeDefined();
+    expect(wfFailures).toMatchObject({
+      failedRuns: 3,
+      totalRuns: 5,
+      failureRate: 3 / 5,
+    });
+    expect(rankedEntries(wfFailures?.["byCause"], "cause")).toEqual([
+      ["max-attempts", 2],
+      ["ci-failed", 1],
+    ]);
+    expect(rankedEntries(wfFailures?.["byWorkflow"], "workflow")).toEqual(
+      expect.arrayContaining([
+        ["build", 2],
+        ["ship", 1],
+      ]),
+    );
+
+    const utilFailures = Reflect.get(report.runs.utility, "failures") as
+      Record<string, unknown> | undefined;
+    expect(utilFailures).toMatchObject({
+      failedRuns: 1,
+      totalRuns: 1,
+      failureRate: 1,
+    });
+    expect(rankedEntries(utilFailures?.["byCause"], "cause")).toEqual([["step-error", 1]]);
+
+    const failLine = report.reportLines.find((line) =>
+      /^\[bkit-analysis\] \[workflow\].*failed/i.test(line),
+    );
+    expect(failLine).toBeDefined();
+    expect(failLine).toContain("3");
+    expect(failLine).toContain("5");
+  });
+});
diff --git a/.bkit/core/engine/commands/analysis.ts b/.bkit/core/engine/commands/analysis.ts
index 932afa9f1..f06550b21 100644
--- a/.bkit/core/engine/commands/analysis.ts
+++ b/.bkit/core/engine/commands/analysis.ts
@@ -130,6 +130,57 @@ export function computeElapsedStats(rows: OutcomeRow[]): ElapsedStats {
   };
 }
 
+// ---------------------------------------------------------------------------
+// Failed-run stats
+// ---------------------------------------------------------------------------
+
+export type FailureCauseCount = {
+  cause: string;
+  count: number;
+};
+
+export type FailureWorkflowCount = {
+  workflow: string;
+  count: number;
+};
+
+export type FailureStats = {
+  failedRuns: number;
+  totalRuns: number;
+  failureRate: number;
+  byCause: FailureCauseCount[];
+  byWorkflow: FailureWorkflowCount[];
+};
+
+/** Counts, rate, and ranked cause/workflow breakdowns for `ending: "failed"` outcome rows. */
+export function computeFailureStats(rows: OutcomeRow[]): FailureStats {
+  const causeCounts: Record<string, number> = {};
+  const workflowCounts: Record<string, number> = {};
+  let failedRuns = 0;
+  for (const r of rows) {
+    if (r.ending !== "failed") continue;
+    failedRuns++;
+    const cause = r.cause ?? "unknown";
+    causeCounts[cause] = (causeCounts[cause] ?? 0) + 1;
+    const wf = r.by?.workflow ?? "unknown";
+    workflowCounts[wf] = (workflowCounts[wf] ?? 0) + 1;
+  }
+  const totalRuns = rows.length;
+  const byCause = Object.entries(causeCounts)
+    .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
+    .map(([cause, count]) => ({ cause, count }));
+  const byWorkflow = Object.entries(workflowCounts)
+    .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
+    .map(([workflow, count]) => ({ workflow, count }));
+  return {
+    failedRuns,
+    totalRuns,
+    failureRate: totalRuns === 0 ? 0 : failedRuns / totalRuns,
+    byCause,
+    byWorkflow,
+  };
+}
+
 // ---------------------------------------------------------------------------
 // Build challenge size gate
 // ---------------------------------------------------------------------------
@@ -683,6 +734,7 @@ export interface RunFigures {
   compliance: number;
   elapsed: ElapsedStats;
   regression: RegressionResult;
+  failures: FailureStats;
   complianceRates: ComplianceRuleRate[];
   versionCompliance: VersionComplianceEntry[];
   challengeGate: ChallengeGateCounts;
@@ -698,11 +750,13 @@ export function computeRunFigures(
   complianceRows: ComplianceRow[],
   chatRows: ChatRow[] = [],
 ): RunFigures {
+  const completedRows = outcomeRows.filter((r) => r.ending !== "failed");
   return {
     outcomes: outcomeRows.length,
     compliance: complianceRows.length,
-    elapsed: computeElapsedStats(outcomeRows),
-    regression: computeRegression(outcomeRows, counterRows),
+    elapsed: computeElapsedStats(completedRows),
+    regression: computeRegression(completedRows, counterRows),
+    failures: computeFailureStats(outcomeRows),
     complianceRates: computeComplianceRates(complianceRows),
     versionCompliance: computeVersionCompliance(complianceRows),
     challengeGate: computeChallengeGate(outcomeRows),
@@ -715,7 +769,7 @@ export function computeRunFigures(
 function runFigureLines(label: string, f: RunFigures): string[] {
   const p = `[bkit-analysis] [${label}]`;
   const lines = [`${p} Run outcomes: ${f.outcomes} | Compliance rows: ${f.compliance}`];
-  const { elapsed, regression, challengeGate, complianceRates, versionCompliance } = f;
+  const { elapsed, regression, failures, challengeGate, complianceRates, versionCompliance } = f;
 
   if (elapsed.count > 0) {
     lines.push(
@@ -723,6 +777,14 @@ function runFigureLines(label: string, f: RunFigures): string[] {
     );
   }
 
+  if (failures.failedRuns > 0) {
+    const causes = failures.byCause.map((c) => `${c.cause}=${c.count}`).join(", ");
+    const causePart = causes ? ` (${causes})` : "";
+    lines.push(
+      `${p} Failed runs: ${failures.failedRuns}/${failures.totalRuns} (${(failures.failureRate * 100).toFixed(1)}%)${causePart}`,
+    );
+  }
+
   lines.push(
     `${p} #183 Size↔outcome regression (dispatch-size threshold: ${regression.dispatchSizeThreshold} lines added):`,
   );
diff --git a/.bkit/core/engine/commands/stats.test.ts b/.bkit/core/engine/commands/stats.test.ts
index f2103ad90..e91ea6597 100644
--- a/.bkit/core/engine/commands/stats.test.ts
+++ b/.bkit/core/engine/commands/stats.test.ts
@@ -323,4 +323,76 @@ describe("bkit stats", () => {
     expect(md.startsWith("# bkit stats\n\n> [!CAUTION]\n> **Purpose:** ")).toBe(true);
     expect(md).toContain("> - Generated — do not edit. `bkit stats` rewrites this file.");
   });
+
+  it("renders Failed runs rate and cause table in .bkit/stats.md", () => {
+    fs.writeFileSync(
+      path.join(root, ".bkit", "stats.jsonl"),
+      [
+        row(1_700_000_100_001, "outcome", {
+          schema: 3,
+          summary: "Workflow build close ended done.",
+          run: { parentSha: "a".repeat(40) },
+          time: { start: 1_700_000_000_000, end: 1_700_000_100_000, totalMinutes: 25 },
+          ending: "done",
+          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+        }),
+        row(1_700_000_200_001, "outcome", {
+          schema: 3,
+          summary: "Workflow build failed (max-attempts) #1.",
+          run: { parentSha: "b".repeat(40) },
+          time: { start: 1_700_000_150_000, end: 1_700_000_200_000, totalMinutes: 2 },
+          ending: "failed",
+          cause: "max-attempts",
+          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+        }),
+        row(1_700_000_300_001, "outcome", {
+          schema: 3,
+          summary: "Workflow build failed (max-attempts) #2.",
+          run: { parentSha: "b".repeat(40) },
+          time: { start: 1_700_000_250_000, end: 1_700_000_300_000, totalMinutes: 3 },
+          ending: "failed",
+          cause: "max-attempts",
+          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+        }),
+        row(1_700_000_400_001, "outcome", {
+          schema: 3,
+          summary: "Workflow ship failed (ci-failed).",
+          by: { workflow: "ship", step: "ship-fail" },
+          run: { parentSha: "c".repeat(40) },
+          time: { start: 1_700_000_350_000, end: 1_700_000_400_000, totalMinutes: 4 },
+          ending: "failed",
+          cause: "ci-failed",
+          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+        }),
+        row(1_700_000_500_001, "outcome", {
+          schema: 3,
+          summary: "Direct chat failed (step-error).",
+          by: { workflow: "utility", step: "manual" },
+          run: { parentSha: "d".repeat(40) },
+          time: { start: 1_700_000_450_000, end: 1_700_000_500_000, totalMinutes: 1 },
+          ending: "failed",
+          cause: "step-error",
+          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+        }),
+      ].join("\n") + "\n",
+    );
+
+    const md = buildRepoStats(root);
+    const [, workflow, chats] = md.split(/^## (?:Workflow runs|Direct chats \(`utility`\))$/m);
+
+    expect(workflow).toContain("### Failed runs");
+    expect(workflow).toContain("75.0%");
+    expect(workflow).toContain("| Cause | Failed runs |");
+    expect(workflow).toContain("| max-attempts | 2 |");
+    expect(workflow).toContain("| ci-failed | 1 |");
+    expect(workflow!.indexOf("| max-attempts | 2 |")).toBeLessThan(
+      workflow!.indexOf("| ci-failed | 1 |"),
+    );
+    expect(workflow).not.toContain("step-error");
+    expect(workflow).toContain("| 1 | 25.0 | 25.0 | 25 | 25 |");
+
+    expect(chats).toContain("### Failed runs");
+    expect(chats).toContain("| Cause | Failed runs |");
+    expect(chats).toContain("| step-error | 1 |");
+  });
 });
diff --git a/.bkit/core/engine/commands/stats.ts b/.bkit/core/engine/commands/stats.ts
index 2b10a48af..8f468dc56 100644
--- a/.bkit/core/engine/commands/stats.ts
+++ b/.bkit/core/engine/commands/stats.ts
@@ -103,6 +103,20 @@ function runFigureSections(f: RunFigures, source: RowSource): string[] {
     );
   }
 
+  if (f.failures.failedRuns > 0) {
+    out.push("### Failed runs", "");
+    out.push(
+      `${f.failures.failedRuns} of ${f.failures.totalRuns} runs failed (${pct(f.failures.failureRate)}).`,
+      "",
+    );
+    out.push(
+      ...table(
+        ["Cause", "Failed runs"],
+        f.failures.byCause.map((c) => [c.cause, c.count]),
+      ),
+    );
+  }
+
   out.push("### Change size vs failures", "");
   out.push(
     `A run counts as an error when it added failures. Dispatch-size threshold: ${regression.dispatchSizeThreshold} lines added.`,
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 0104c94d1..bbc225253 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -774,6 +774,49 @@ describe("restateOutcome", () => {
     expect(String(restatedB["summary"])).toContain("dispatched");
     expect(validate(restatedB)).toEqual({ ok: true });
   });
+
+  it("restateOutcome ignores failed outcome rows sharing parentSha with a closed run", () => {
+    const { tree, status, stats } = closed();
+    const closedTs = readRows(stats)[0]!["ts"] as number;
+    fs.appendFileSync(
+      stats,
+      `${JSON.stringify({
+        schema: SCHEMA,
+        ts: closedTs + 60_001,
+        kind: "outcome",
+        repo: "cbartens/bkit",
+        bkit: { version: "6.3.0" },
+        by: { workflow: "build", step: "build-fail" },
+        summary: `Workflow build failed (ci-failed) at step build-verify (${SHA}).`,
+        run: { parentSha: SHA },
+        time: timeBlock(T0 + 120_000, T0 + 180_000),
+        ending: "failed",
+        cause: "ci-failed",
+        failedStep: "build-verify",
+        ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+      })}\n`,
+    );
+
+    const log: string[] = [];
+    expect(
+      restateOutcome(tree, status, "build", { outcome: "dispatched", attempts: 1 }, (m) =>
+        log.push(m),
+      ),
+    ).toBe(true);
+    expect(log).toEqual([]);
+    const restated = readRows(stats).at(-1)!;
+    expect(restated).toMatchObject({
+      ending: "done",
+      run: { parentSha: SHA },
+      ci: [
+        { status: "unresolved", reason: "gh-error", attempts: 3 },
+        { status: "dispatched", reason: null, attempts: 1 },
+      ],
+    });
+    expect(restated["cause"]).toBeUndefined();
+    expect(restated["failedStep"]).toBeUndefined();
+    expect(validate(restated)).toEqual({ ok: true });
+  });
 });
 
 describe("agentContextBlock", () => {
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index e2928510b..5da1de8de 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -952,7 +952,10 @@ export function restateOutcome(
     ? [...foldFrom([stats]).state.values()]
         .filter(
           (e): e is Extract<TelemetryEvent, { kind: "outcome" }> =>
-            e.kind === "outcome" && e.by?.workflow === workflow && e.run?.parentSha === sha,
+            e.kind === "outcome" &&
+            e.by?.workflow === workflow &&
+            e.run?.parentSha === sha &&
+            e.ending !== "failed",
         )
         .at(-1)
     : undefined;
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index dde53fe90..32a6c0eea 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -2007,6 +2007,176 @@ describe("bkit workflows fail", () => {
     const r = await run(cwd, wf("fail", "debug", `--month=${M}`, "--token=t"));
     expect(r.json.handoverNeeded).toBe(true);
   });
+
+  it("workflows fail writes cause and step on workflow-failed and appends a failed outcome row", async () => {
+    const cwd = repo();
+    git(cwd, "checkout", "-q", "-b", `feat/${FID}`);
+    const started = await run(cwd, wf("start", "build"));
+    fs.appendFileSync(
+      statusOf(cwd),
+      `${JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tests",
+        at: new Date().toISOString(),
+      })}\n`,
+    );
+    const head = git(cwd, "rev-parse", "HEAD");
+
+    const r = await run(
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
+    expect(r.code).toBe(0);
+    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({
+      type: "workflow-failed",
+      workflow: "build",
+      parentSha: head,
+      cause: "step-error",
+      stepNumber: "3",
+      stepTitle: "Verify",
+      subStep: "build-verify",
+      lastStep: "build-plan-tests",
+    });
+
+    const statsPath = path.join(cwd, ".bkit", "stats.jsonl");
+    expect(fs.existsSync(statsPath)).toBe(true);
+    const statsRows = rows(statsPath);
+    const outcome = statsRows.at(-1)!;
+    expect(outcome).toMatchObject({
+      kind: "outcome",
+      ending: "failed",
+      cause: "step-error",
+      failedStep: "build-verify",
+      run: { parentSha: head },
+      summary: expect.stringMatching(/^\S[^\r\n]*$/),
+    });
+    expect(validate(outcome)).toEqual({ ok: true });
+
+    const stray = await run(cwd, wf("handover", "build", `--month=${M}`, "--list-stray"));
+    expect(stray.code).toBe(0);
+    expect(stray.json.modified).not.toContain(".bkit/stats.jsonl");
+    expect(stray.json.untracked).not.toContain(".bkit/stats.jsonl");
+
+    // Pre-lock call (without --token) writes neither workflow-failed nor a failed outcome row.
+    const preLock = repo();
+    write(
+      preLock,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-started", workflow: "build", at: "2026-07-01T00:00:00Z" }]),
+    );
+    const skipped = await run(
+      preLock,
+      wf("fail", "build", `--month=${M}`, "--step-number=1", "--error=pre-lock error"),
+    );
+    expect(skipped.code).toBe(0);
+    expect(skipped.json.row).toBeNull();
+    expect(rows(statusOf(preLock)).some((e) => e.type === "workflow-failed")).toBe(false);
+    expect(fs.existsSync(path.join(preLock, ".bkit", "stats.jsonl"))).toBe(false);
+  });
+
+  it("workflows fail derives every closed-list cause and validates --cause", async () => {
+    const runValid = async (setup: (cwd: string) => void, extraFlags: string[]) => {
+      const cwd = repo();
+      const started = await run(cwd, wf("start", "build"));
+      setup(cwd);
+      const r = await run(
+        cwd,
+        wf("fail", "build", `--month=${M}`, `--token=${started.json.lock.token}`, ...extraFlags),
+      );
+      const statsPath = path.join(cwd, ".bkit", "stats.jsonl");
+      expect(r.code).toBe(0);
+      expect(fs.existsSync(statsPath)).toBe(true);
+      return { cwd, r, outcome: rows(statsPath).at(-1)! };
+    };
+
+    const maxAttempts = await runValid(() => {}, ["--max-exceeded"]);
+    expect(maxAttempts.r.json.row).toMatchObject({ cause: "max-attempts" });
+    expect(maxAttempts.outcome).toMatchObject({ ending: "failed", cause: "max-attempts" });
+
+    const rebaseConflict = await runValid(
+      (cwd) => write(cwd, `${REL}/.rebase-failed`, "conflict\n"),
+      [],
+    );
+    expect(rebaseConflict.r.json.row).toMatchObject({ cause: "rebase-conflict" });
+    expect(rebaseConflict.outcome).toMatchObject({ ending: "failed", cause: "rebase-conflict" });
+
+    const deferredBlocked = await runValid(
+      (cwd) => write(cwd, `${REL}/.deferred-blocked`, "blocked\n"),
+      [],
+    );
+    expect(deferredBlocked.r.json.row).toMatchObject({ cause: "deferred-blocked" });
+    expect(deferredBlocked.outcome).toMatchObject({ ending: "failed", cause: "deferred-blocked" });
+
+    const ciFailed = await runValid(() => {}, [
+      "--next-step=/bkit-debug 12-export-csv",
+      "--step-title=CI",
+      "--error=CI failed on PR",
+    ]);
+    expect(ciFailed.r.json.row).toMatchObject({ cause: "ci-failed" });
+    expect(ciFailed.outcome).toMatchObject({ ending: "failed", cause: "ci-failed" });
+
+    const lockCwd = repo();
+    await run(lockCwd, wf("start", "build"));
+    write(lockCwd, `${REL}/.lock`, "2026-07-01T00:00:00Z design 12-export-csv other\n");
+    const lockFailed = await run(
+      lockCwd,
+      wf("fail", "build", `--month=${M}`, "--token=wrong-token", "--error=Lock failed"),
+    );
+    expect(lockFailed.code).toBe(0);
+    expect(lockFailed.json.row).toMatchObject({ cause: "lock-failed" });
+    expect(rows(path.join(lockCwd, ".bkit", "stats.jsonl")).at(-1)).toMatchObject({
+      ending: "failed",
+      cause: "lock-failed",
+    });
+
+    const summaryFailed = await runValid(() => {}, [
+      "--step-title=Summary",
+      "--sub-step=build-summary",
+      "--error=Summary failed",
+    ]);
+    expect(summaryFailed.r.json.row).toMatchObject({ cause: "summary-failed" });
+    expect(summaryFailed.outcome).toMatchObject({ ending: "failed", cause: "summary-failed" });
+
+    const stepError = await runValid(() => {}, [
+      "--step-number=2",
+      "--step-title=Build",
+      "--error=unexpected failure",
+    ]);
+    expect(stepError.r.json.row).toMatchObject({ cause: "step-error" });
+    expect(stepError.outcome).toMatchObject({ ending: "failed", cause: "step-error" });
+
+    // Explicit --cause overrides derived cause.
+    const overridden = await runValid(() => {}, ["--max-exceeded", "--cause=step-error"]);
+    expect(overridden.r.json.row).toMatchObject({ cause: "step-error" });
+    expect(overridden.outcome).toMatchObject({ ending: "failed", cause: "step-error" });
+
+    // Unknown --cause is rejected with exit 2 before any state mutation.
+    const badCwd = repo();
+    const badStarted = await run(badCwd, wf("start", "build"));
+    const bad = await run(
+      badCwd,
+      wf(
+        "fail",
+        "build",
+        `--month=${M}`,
+        `--token=${badStarted.json.lock.token}`,
+        "--cause=not-a-cause",
+      ),
+    );
+    expect(bad.code).toBe(2);
+    expect(rows(statusOf(badCwd)).some((e) => e.type === "workflow-failed")).toBe(false);
+    expect(fs.existsSync(path.join(badCwd, ".bkit", "stats.jsonl"))).toBe(false);
+  });
 });
 
 async function mergedQueueFailure(labels: string[]) {
@@ -4274,6 +4444,76 @@ describe("bkit workflows handover", () => {
     expect((await run(cwd, wf("handover", "build", "--push", "--flush"))).code).toBe(2);
     expect((await run(cwd, wf("handover", "build", "--flush"))).code).toBe(2);
   });
+
+  it("workflows handover carries the failed outcome row from a shared checkout", async () => {
+    // --push from shared dev checkout carries the failed debug outcome row.
+    const pushCase = withDevRemote();
+    const debugStarted = await run(pushCase.cwd, wf("start", "debug", `--month=${M}`));
+    const debugFailed = await run(
+      pushCase.cwd,
+      wf(
+        "fail",
+        "debug",
+        `--month=${M}`,
+        `--token=${debugStarted.json.lock.token}`,
+        "--cause=step-error",
+        "--step-number=2",
+        "--step-title=Diagnose",
+      ),
+    );
+    expect(debugFailed.code).toBe(0);
+    const pushed = await run(pushCase.cwd, wf("handover", "debug", `--month=${M}`, "--push"));
+    expect(pushed.code).toBe(0);
+    expect(pushed.json).toMatchObject({ pushed: true, ref: "dev" });
+    const pushedStats = git(pushCase.remote, "show", "dev:.bkit/stats.jsonl")
+      .split("\n")
+      .filter(Boolean)
+      .map((line) => JSON.parse(line) as Record<string, unknown>);
+    expect(pushedStats).toEqual(
+      expect.arrayContaining([
+        expect.objectContaining({
+          kind: "outcome",
+          ending: "failed",
+          cause: "step-error",
+          by: expect.objectContaining({ workflow: "debug" }),
+        }),
+      ]),
+    );
+
+    // --flush for ship carries the failed ship outcome row onto dev.
+    const flushCase = withDevRemote();
+    const shipStarted = await run(flushCase.wt, wf("start", "ship", `--month=${M}`));
+    const shipFailed = await run(
+      flushCase.wt,
+      wf(
+        "fail",
+        "ship",
+        `--month=${M}`,
+        `--token=${shipStarted.json.lock.token}`,
+        "--cause=ci-failed",
+        "--step-number=4",
+        "--step-title=CI",
+      ),
+    );
+    expect(shipFailed.code).toBe(0);
+    const flushed = await run(flushCase.wt, wf("handover", "ship", `--month=${M}`, "--flush"));
+    expect(flushed.code).toBe(0);
+    expect(flushed.json).toMatchObject({ pushed: true, ref: "dev" });
+    const flushedStats = git(flushCase.remote, "show", "dev:.bkit/stats.jsonl")
+      .split("\n")
+      .filter(Boolean)
+      .map((line) => JSON.parse(line) as Record<string, unknown>);
+    expect(flushedStats).toEqual(
+      expect.arrayContaining([
+        expect.objectContaining({
+          kind: "outcome",
+          ending: "failed",
+          cause: "ci-failed",
+          by: expect.objectContaining({ workflow: "ship" }),
+        }),
+      ]),
+    );
+  });
 });
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index d081ec9df..8cd214274 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -38,11 +38,14 @@ import {
 } from "../../ledgers/status.js";
 import {
   compareTs,
+  FAILURE_CAUSES,
+  FAILURE_CAUSES_LIST,
   foldFrom,
   normalize,
   resolveRepoSlug,
   workflowTelemetry,
   type CoverageStats,
+  type FailureCause,
   type OutcomePayload,
 } from "../../ledgers/telemetry.js";
 import { isAdvisorySuppressed } from "../../checks/after/suppression.js";
@@ -311,8 +314,57 @@ function abortRebase(tree: string, log: (m: string) => void): boolean {
   return res.ok;
 }
 
+/** Derive closed-list failure cause from failure signals in precedence order. */
+function deriveFailureCause(o: {
+  maxExceeded: boolean;
+  rebaseAborted: boolean;
+  sentinels: Array<{ name: string; path: string }>;
+  nextStep?: string;
+  stepTitle?: string;
+  subStep?: string;
+  error?: string;
+  lockHeldBy: string | null;
+  removeFailed: boolean;
+}): FailureCause {
+  if (o.maxExceeded) return "max-attempts";
+  if (o.rebaseAborted || o.sentinels.some((s) => s.name === ".rebase-failed")) {
+    return "rebase-conflict";
+  }
+  if (o.sentinels.some((s) => s.name === ".deferred-blocked")) {
+    return "deferred-blocked";
+  }
+  if (
+    (o.nextStep !== undefined && /^\/bkit-debug(?:\s|$)/.test(o.nextStep)) ||
+    (o.stepTitle !== undefined && /\bci\b/i.test(o.stepTitle)) ||
+    (o.subStep !== undefined && /\bci\b/i.test(o.subStep)) ||
+    (o.error !== undefined && /\bci\b/i.test(o.error))
+  ) {
+    return "ci-failed";
+  }
+  if (
+    o.lockHeldBy !== null ||
+    o.removeFailed ||
+    (o.error !== undefined && /\block\b/i.test(o.error))
+  ) {
+    return "lock-failed";
+  }
+  if (
+    (o.subStep !== undefined && /\bsummary\b/i.test(o.subStep)) ||
+    (o.stepTitle !== undefined && /\bsummary\b/i.test(o.stepTitle)) ||
+    (o.error !== undefined && /\bsummary\b/i.test(o.error))
+  ) {
+    return "summary-failed";
+  }
+  return "step-error";
+}
+
 /** The workflow-failed state: row, rebase abort, lock release, sentinels. */
-function failState(ctx: RunContext, workflow: string, fid: string) {
+function failState(
+  ctx: RunContext,
+  workflow: string,
+  fid: string,
+  opts: { explicitCause?: FailureCause; nextStep?: string; errorText?: string } = {},
+) {
   const root = repoRoot(ctx.cwd);
   const month = resolveMonth(root, fid, str(ctx.flags.month) || undefined);
   const file = str(ctx.flags.file) || undefined;
@@ -322,24 +374,17 @@ function failState(ctx: RunContext, workflow: string, fid: string) {
 
   // The run's own tree: the feature worktree when there is one, else this checkout.
   // Never the main checkout behind a worktree, where a rebase would be a human's.
+  const checkoutTree = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root;
   const worktree = path.join(root, ".worktrees", fid);
-  const tree = fs.existsSync(worktree)
-    ? worktree
-    : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
+  const rebaseTree = fs.existsSync(worktree) ? worktree : checkoutTree;
+  const tree =
+    fs.existsSync(worktree) &&
+    path.resolve(status).startsWith(`${path.resolve(worktree)}${path.sep}`)
+      ? worktree
+      : checkoutTree;
   // Abort first: the abort resets the tree, which would drop a row appended to a
   // tracked status.jsonl before it.
-  const rebaseAborted = abortRebase(tree, ctx.log);
-
-  let row: Record<string, unknown> | null = null;
-  let soak = false;
-  if (fs.existsSync(status)) {
-    soak =
-      workflow === "debug" && runOrStepField(readRuns(status), "debug", "debugMode") === "SOAK";
-    row = { type: "workflow-failed", workflow, at: statusTimestamp() };
-    fs.appendFileSync(status, appendLine(row as StatusEvent));
-  } else {
-    ctx.log(`${status} does not exist — no workflow-failed row written`);
-  }
+  const rebaseAborted = abortRebase(rebaseTree, ctx.log);
 
   const lockFile = workflowLockPath(root, month, fid);
   const { removeFailed, ...lock } = releaseLock(lockFile, {
@@ -353,7 +398,11 @@ function failState(ctx: RunContext, workflow: string, fid: string) {
 
   // Each sentinel is cleared where it was created: `.rebase-failed` in the run's
   // tree, `.deferred-blocked` beside status.jsonl.
-  const logDirs = new Set([path.join(tree, logDirRel(month, fid)), path.dirname(status)]);
+  const logDirs = new Set([
+    path.join(rebaseTree, logDirRel(month, fid)),
+    path.join(tree, logDirRel(month, fid)),
+    path.dirname(status),
+  ]);
   const sentinels: Array<{ name: string; path: string }> = [];
   for (const dir of logDirs) {
     for (const name of SENTINELS) {
@@ -363,7 +412,152 @@ function failState(ctx: RunContext, workflow: string, fid: string) {
       fs.rmSync(p, { force: true });
     }
   }
-  return { row, rebaseAborted, lock, sentinels, removeFailed, soak, status };
+
+  const stepNumber = str(ctx.flags.stepNumber) || undefined;
+  const stepTitle = str(ctx.flags.stepTitle) || undefined;
+  const subStep = str(ctx.flags.subStep) || undefined;
+  const cause: FailureCause =
+    opts.explicitCause ??
+    deriveFailureCause({
+      maxExceeded: ctx.flags.maxExceeded === true,
+      rebaseAborted,
+      sentinels,
+      nextStep: opts.nextStep,
+      stepTitle,
+      subStep,
+      error: opts.errorText ?? (str(ctx.flags.error) || undefined),
+      lockHeldBy: lock.heldBy,
+      removeFailed,
+    });
+  const parentSha = headSha(tree) || undefined;
+
+  let row: Record<string, unknown> | null = null;
+  let soak = false;
+  let lastStep: string | undefined;
+  if (fs.existsSync(status)) {
+    const events = readStatusEvents(status);
+    soak =
+      workflow === "debug" && runOrStepField(readRuns(status), "debug", "debugMode") === "SOAK";
+    let startIdx = -1;
+    for (let i = events.length - 1; i >= 0; i--) {
+      if (events[i]?.type === "workflow-started" && events[i]?.workflow === workflow) {
+        startIdx = i;
+        break;
+      }
+    }
+    const activeRows = (startIdx >= 0 ? events.slice(startIdx) : events).filter(
+      (e) => e.workflow === workflow,
+    );
+    const lastDone = [...activeRows].reverse().find((e) => e.type === "step-done");
+    if (lastDone && typeof lastDone.step === "string" && lastDone.step.trim() !== "") {
+      lastStep = lastDone.step;
+    }
+    row = {
+      type: "workflow-failed",
+      workflow,
+      at: statusTimestamp(),
+      ...(parentSha === undefined ? {} : { parentSha }),
+      cause,
+      ...(stepNumber === undefined ? {} : { stepNumber }),
+      ...(stepTitle === undefined ? {} : { stepTitle }),
+      ...(subStep === undefined ? {} : { subStep }),
+      ...(lastStep === undefined ? {} : { lastStep }),
+    };
+    fs.appendFileSync(status, appendLine(row as StatusEvent));
+  } else {
+    ctx.log(`${status} does not exist — no workflow-failed row written`);
+  }
+
+  return {
+    row,
+    rebaseAborted,
+    lock,
+    sentinels,
+    removeFailed,
+    soak,
+    status,
+    tree,
+    month,
+    cause,
+    parentSha,
+    lastStep,
+  };
+}
+
+/** Append a best-effort `ending: "failed"` outcome row to `.bkit/stats.jsonl` under `tree`. */
+function appendFailedOutcome(
+  tree: string,
+  status: string,
+  month: string,
+  fid: string,
+  workflow: string,
+  o: {
+    at: string;
+    parentSha?: string;
+    cause: FailureCause;
+    failedStep?: string;
+  },
+  log: (m: string) => void,
+): boolean {
+  const events = readStatusEvents(status);
+  const started = lastOfType(events, "workflow-started", workflow);
+  const startAt = started?.at;
+  const startMs = startAt ? Date.parse(startAt) : NaN;
+  const startKnown = Number.isFinite(startMs) ? startMs : undefined;
+  const runRowsOf = startAt === undefined ? [] : runStatusRows(events, workflow, startAt);
+  const endMs = Date.parse(o.at);
+  const parentSha = o.parentSha || headSha(tree);
+  const base = typeof started?.parentSha === "string" ? started.parentSha : "";
+  const lines = parentSha ? runLines(tree, base, parentSha) : null;
+  const ci = ciList(runRowsOf);
+  const plan = ["plan", "build", "ship"].includes(workflow)
+    ? planBlock(tree, month, fid, events)
+    : undefined;
+  const runDeferrals = () =>
+    startKnown === undefined
+      ? []
+      : ledgerRows(path.join(tree, "docs", "deferrals.jsonl"))
+          .map((r) => normalize(r))
+          .filter((r) => byWorkflow(r) === workflow && Number(r.ts) >= startKnown);
+  const closingChat = hostChat(process.env, undefined, log);
+  const context =
+    startKnown === undefined
+      ? undefined
+      : agentContextBlock(
+          startKnown,
+          endMs,
+          contextSource(process.env, closingChat),
+          runChats(runRowsOf),
+          log,
+          runHosts(runRowsOf),
+        );
+  const cleanStep = o.failedStep
+    ?.split(/[\r\n]+/)
+    .map((part) => part.trim())
+    .filter(Boolean)
+    .join(" ");
+  const stepPart = cleanStep ? ` at step ${cleanStep}` : "";
+  const shaPart = parentSha ? ` at ${parentSha}` : "";
+  const outcomeRow = {
+    kind: "outcome",
+    by: { workflow, step: `${workflow}-fail` },
+    summary: `Workflow ${workflow} failed (${o.cause})${stepPart}${shaPart}.`,
+    run: { ...(parentSha ? { parentSha } : {}) },
+    time: startKnown === undefined ? null : timeBlock(startKnown, Math.max(startKnown, endMs)),
+    ending: "failed" as const,
+    cause: o.cause,
+    ...(cleanStep ? { failedStep: cleanStep } : {}),
+    lines,
+    ...(runRowsOf.length > 0 ? { steps: stepsBlock(runRowsOf) } : {}),
+    ...(ci.length > 0 ? { ci } : {}),
+    ledgers: ledgerCounts(tree, workflow, startKnown),
+    ...(plan === undefined ? {} : { plan }),
+    ...(workflow === "build"
+      ? { build: buildBlock(runRowsOf, planFiles(tree, month, fid), runDeferrals()) }
+      : {}),
+    ...(context === undefined ? {} : { context }),
+  };
+  return appendStats(tree, [outcomeRow], log);
 }
 
 /** Exit code: `workflows fail` refused `--next-step` before any write; no other usage error of that verb uses it. */
@@ -563,6 +757,14 @@ async function failVerb(ctx: RunContext): Promise<number> {
   const nextStep = str(ctx.flags.nextStep) || undefined;
   if (nextStep !== undefined && !NEXT_STEP_SHAPE.test(nextStep))
     throw new CommandError(EXIT_NEXT_STEP_REFUSED, "--next-step must be one /bkit-* command line");
+  const rawCause = str(ctx.flags.cause) || undefined;
+  if (rawCause !== undefined && !FAILURE_CAUSES.has(rawCause)) {
+    throw new CommandError(
+      EXIT.USAGE,
+      `--cause must be ${FAILURE_CAUSES_LIST.join("|")} (got: ${rawCause})`,
+    );
+  }
+  const explicitCause = rawCause as FailureCause | undefined;
 
   // A refused file is skipped, so the failure below is still recorded and the lock released.
   const { text, refused } = scrubFailureFiles(
@@ -586,8 +788,47 @@ async function failVerb(ctx: RunContext): Promise<number> {
           removeFailed: false,
           soak: false,
           status: undefined,
+          tree: undefined,
+          month: undefined,
+          cause: undefined,
+          parentSha: undefined,
+          lastStep: undefined,
         }
-      : failState(ctx, workflow, fid);
+      : failState(ctx, workflow, fid, {
+          explicitCause,
+          nextStep,
+          errorText: text.error?.replace(/\n+$/, "") ?? (str(ctx.flags.error) || undefined),
+        });
+
+  if (
+    token !== undefined &&
+    fid !== undefined &&
+    state.row !== null &&
+    state.status !== undefined &&
+    state.tree !== undefined &&
+    state.month !== undefined &&
+    state.cause !== undefined
+  ) {
+    const failedStep =
+      (str(ctx.flags.subStep) || undefined) ??
+      (str(ctx.flags.stepTitle) || undefined) ??
+      (str(ctx.flags.stepNumber) || undefined) ??
+      state.lastStep;
+    appendFailedOutcome(
+      state.tree,
+      state.status,
+      state.month,
+      fid,
+      workflow,
+      {
+        at: String(state.row["at"]),
+        parentSha: state.parentSha,
+        cause: state.cause,
+        failedStep,
+      },
+      ctx.log,
+    );
+  }
 
   // Labels: bkit:failed added; a ship whose PR already merged also moves to bkit:merged.
   const pr = str(ctx.flags.pr) || undefined;
@@ -622,10 +863,13 @@ async function failVerb(ctx: RunContext): Promise<number> {
   };
   const failedState = trackerState(transition, undefined, readBkitConfig(repoRoot(ctx.cwd)));
 
-  // The failure comment, when the step is named.
+  // The failure comment, when the step is named with a title (or --post asks for one).
   let comment: string | null = null;
   const stepNumber = str(ctx.flags.stepNumber);
-  if (stepNumber !== undefined) {
+  if (
+    stepNumber !== undefined &&
+    (str(ctx.flags.stepTitle) !== undefined || ctx.flags.post === true)
+  ) {
     // The comment quotes the text read through the scrub's own handle, never the path again.
     // A refused error file is named as skipped, with its reason, so the line is never blank.
     const skipped = refused.find((r) => r.file === str(ctx.flags.errorFile));
@@ -1077,13 +1321,28 @@ async function landFailedRecord(
   }
 }
 
+/** Shared ledger paths excluded from `handover --list-stray`. */
+const SHARED_LEDGER_PATHS: ReadonlySet<string> = new Set([
+  ".bkit/stats.jsonl",
+  ".bkit/friction.jsonl",
+  "docs/deferrals.jsonl",
+  "docs/failures.jsonl",
+  "docs/knowledge.jsonl",
+  "docs/decisions.jsonl",
+]);
+
 /**
  * What `handover --push` would sweep into the abort commit besides the run's own
  * logs: tracked files with changes, and untracked files (each one listed, not its folder).
  */
 function strayPaths(tree: string, logDir: string): { modified: string[]; untracked: string[] } {
   const outside = (out: string | null) =>
-    (out ?? "").split("\0").filter((p) => p !== "" && p !== logDir && !p.startsWith(`${logDir}/`));
+    (out ?? "")
+      .split("\0")
+      .filter(
+        (p) =>
+          p !== "" && p !== logDir && !p.startsWith(`${logDir}/`) && !SHARED_LEDGER_PATHS.has(p),
+      );
   return {
     // Staged and unstaged changes alike, against HEAD.
     modified: outside(git(tree, ["diff", "--name-only", "-z", "--no-renames", "HEAD"])),
@@ -2865,6 +3124,11 @@ export const workflowsCommand: CommandSpec = {
           type: "string",
           help: "with --post: the issue id when there is no --fid yet",
         },
+        {
+          name: "cause",
+          type: "string",
+          help: `closed-list failure cause (${FAILURE_CAUSES_LIST.join("|")}); derived from failure signals when omitted`,
+        },
         SESSION_DIR_FLAG,
       ],
       output: {
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 87dd88b99..7e495a1f7 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -438,7 +438,17 @@ export type StatusEvent =
       ending?: "done" | "held";
       publish?: boolean;
     }
-  | { type: "workflow-failed"; workflow: string; at: string };
+  | {
+      type: "workflow-failed";
+      workflow: string;
+      at: string;
+      parentSha?: string;
+      cause?: string;
+      stepNumber?: string;
+      stepTitle?: string;
+      subStep?: string;
+      lastStep?: string;
+    };
 
 // Identity for de-dup under union merge. `step-done` is unique per
 // (workflow, step, parentSha, at); workflow-level events per (type, workflow, at).
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index 641ed3ec4..eb33195c0 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -9,6 +9,7 @@ import {
   ANY_WRITER,
   APPEND_LEDGERS,
   DEFERRAL_REASONS,
+  FAILURE_CAUSES,
   FEATURE_STATUSES,
   KIND_WRITERS,
   MAX_ROWS_BEFORE_ROLLUP,
@@ -3659,3 +3660,166 @@ describe("decision rows: decided provenance", () => {
     expect(validate(decisionEvent("legacy", { by: subagent })).ok).toBe(true);
   });
 });
+
+describe("failed outcome rows", () => {
+  it("validates failed outcome cause against FAILURE_CAUSES", () => {
+    const expectedCauses = [
+      "max-attempts",
+      "rebase-conflict",
+      "deferred-blocked",
+      "ci-failed",
+      "lock-failed",
+      "summary-failed",
+      "step-error",
+    ];
+    expect(OUTCOME_ENDINGS.has("failed")).toBe(true);
+    expect([...FAILURE_CAUSES].sort()).toEqual([...expectedCauses].sort());
+
+    for (const cause of expectedCauses) {
+      expect(
+        validate(
+          outcomeEvent({
+            ending: "failed",
+            cause,
+            failedStep: "build-verify",
+            summary: `Workflow build failed (${cause}) at step build-verify.`,
+          }),
+        ),
+        cause,
+      ).toEqual({ ok: true });
+    }
+
+    expect(
+      validate(
+        outcomeEvent({
+          ending: "failed",
+          cause: "step-error",
+          summary: "Workflow build failed (step-error).",
+        }),
+      ),
+    ).toEqual({ ok: true });
+
+    expect(validate(outcomeEvent({ ending: "failed" })).ok).toBe(false);
+    expect(validate(outcomeEvent({ ending: "failed", cause: "not-a-cause" })).ok).toBe(false);
+    expect(
+      validate(outcomeEvent({ ending: "failed", cause: "step-error", failedStep: "" })).ok,
+    ).toBe(false);
+    expect(
+      validate(outcomeEvent({ ending: "failed", cause: "step-error", failedStep: "   " })).ok,
+    ).toBe(false);
+    expect(validate(outcomeEvent({ ending: "done", cause: "step-error" })).ok).toBe(false);
+    expect(validate(outcomeEvent({ ending: "done", failedStep: "build-verify" })).ok).toBe(false);
+    expect(validate(outcomeEvent({ ending: "close-failed", cause: "ci-failed" })).ok).toBe(false);
+  });
+
+  it("keys failed outcome identity on time.start without changing done restatement", () => {
+    const sha = "a".repeat(40);
+    const failA = outcomeEvent({
+      ts: 1_700_000_060_000,
+      run: { parentSha: sha },
+      time: { start: 1_700_000_000_000, end: 1_700_000_060_000, totalMinutes: 1 },
+      ending: "failed",
+      cause: "step-error",
+      summary: "Workflow build failed (step-error) on first attempt.",
+    });
+    const failB = outcomeEvent({
+      ts: 1_700_000_660_000,
+      run: { parentSha: sha },
+      time: { start: 1_700_000_600_000, end: 1_700_000_660_000, totalMinutes: 1 },
+      ending: "failed",
+      cause: "max-attempts",
+      summary: "Workflow build failed (max-attempts) on second attempt.",
+    });
+    const failNoTime = outcomeEvent({
+      ts: 1_700_000_900_000,
+      run: { parentSha: sha },
+      time: null,
+      ending: "failed",
+      cause: "lock-failed",
+      summary: "Workflow build failed (lock-failed) with no start time.",
+    });
+
+    expect(identity(failA)).toBe(`outcome ${failA.repo} build failed:1700000000000`);
+    expect(identity(failB)).toBe(`outcome ${failB.repo} build failed:1700000600000`);
+    expect(identity(failNoTime)).toBe(`outcome ${failNoTime.repo} build failed:${sha}`);
+    expect(fold([failA, failB, failNoTime]).size).toBe(3);
+
+    const done = outcomeEvent({
+      ts: 1_700_001_000_000,
+      run: { parentSha: sha },
+      ending: "done",
+      summary: `Workflow build close ended done at ${sha}.`,
+    });
+    const closeFailed = outcomeEvent({
+      ts: 1_700_001_100_000,
+      run: { parentSha: sha },
+      ending: "close-failed",
+      summary: `Workflow build close restated as close-failed at ${sha}.`,
+    });
+    expect(identity(done)).toBe(`outcome ${done.repo} build ${sha}`);
+    expect(identity(closeFailed)).toBe(identity(done));
+    const foldedDone = fold([done, closeFailed]);
+    expect(foldedDone.size).toBe(1);
+    expect([...foldedDone.values()][0]).toMatchObject({ ending: "close-failed" });
+  });
+
+  it("workflowTelemetry excludes failed outcome rows from close baseline and current close row", () => {
+    const done1 = outcomeEvent({
+      ts: 1_700_000_100_000,
+      run: { parentSha: "1".repeat(40) },
+      time: timeOf(30),
+      ending: "done",
+    });
+    const done2 = outcomeEvent({
+      ts: 1_700_000_200_000,
+      run: { parentSha: "2".repeat(40) },
+      time: timeOf(30),
+      ending: "done",
+    });
+    const done3 = outcomeEvent({
+      ts: 1_700_000_300_000,
+      run: { parentSha: "3".repeat(40) },
+      time: timeOf(30),
+      ending: "done",
+    });
+    const failedEarly = outcomeEvent({
+      ts: 1_700_000_350_000,
+      run: { parentSha: "4".repeat(40) },
+      time: { start: 1_700_000_340_000, end: 1_700_000_350_000, totalMinutes: 1 },
+      ending: "failed",
+      cause: "step-error",
+      summary: "Workflow build failed (step-error) early.",
+    });
+    const currentDone = outcomeEvent({
+      ts: 1_700_000_400_000,
+      run: { parentSha: "5".repeat(40) },
+      time: timeOf(40),
+      ending: "done",
+    });
+    const failedNewer = outcomeEvent({
+      ts: 1_700_000_500_000,
+      run: { parentSha: "5".repeat(40) },
+      time: { start: 1_700_000_450_000, end: 1_700_000_500_000, totalMinutes: 5 },
+      ending: "failed",
+      cause: "max-attempts",
+      summary: "Workflow build failed (max-attempts) after close.",
+    });
+
+    const rows = [done1, done2, done3, failedEarly, currentDone, failedNewer];
+    const summary = workflowTelemetry(
+      {
+        state: fold(rows),
+        rowCount: rows.length,
+        malformedLineCount: 0,
+        versionCounts: { "6.3.0": rows.length },
+        maxRowsWarning: false,
+      },
+      "build",
+    );
+    const timeLine = summary.lines.find((line) => line.startsWith("| time.totalMinutes |"));
+    expect(timeLine).toBeDefined();
+    expect(timeLine).toContain("| 40 (");
+    expect(timeLine).toContain("| 30 (");
+    expect(timeLine).not.toContain("| 5 (");
+  });
+});
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 87ce6593b..3fed10588 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -668,10 +668,25 @@ export const MODEL_ENTRY_AGENT = /^[A-Za-z0-9._:-]{1,128}$/;
 /** A `ModelEntry` model or effort: printable ASCII, 1-128 characters. */
 export const MODEL_ENTRY_TEXT = /^[\x20-\x7e]{1,128}$/;
 
-export const OUTCOME_ENDINGS: Set<string> = new Set(["done", "close-failed", "held"]);
+export const OUTCOME_ENDINGS: Set<string> = new Set(["done", "close-failed", "held", "failed"]);
+
+export const FAILURE_CAUSES_LIST = [
+  "max-attempts",
+  "rebase-conflict",
+  "deferred-blocked",
+  "ci-failed",
+  "lock-failed",
+  "summary-failed",
+  "step-error",
+] as const;
+
+export type FailureCause = (typeof FAILURE_CAUSES_LIST)[number];
+
+export const FAILURE_CAUSES: ReadonlySet<string> = new Set(FAILURE_CAUSES_LIST);
 
 // outcome — one row per WORKFLOW RUN, keyed by (repo, by.workflow, run.parentSha), written
-// by `bkit workflows close`. Blocks that do not apply to the workflow are absent.
+// by `bkit workflows close` (or `bkit workflows fail` with ending "failed"). Blocks that do
+// not apply to the workflow are absent.
 export interface OutcomePayload {
   summary: string;
   run: RunRef;
@@ -679,9 +694,14 @@ export interface OutcomePayload {
   time: TimeBlock | null;
   /**
    * `close-failed` = the work finished and the close after it did not (its CI never started);
-   * `held` = a local build that published nothing.
+   * `held` = a local build that published nothing;
+   * `failed` = the workflow stopped via `bkit workflows fail`.
    */
-  ending: "done" | "close-failed" | "held";
+  ending: "done" | "close-failed" | "held" | "failed";
+  /** Required when `ending === "failed"`; forbidden otherwise. */
+  cause?: FailureCause;
+  /** Optional failing step identifier when `ending === "failed"`; forbidden otherwise. */
+  failedStep?: string;
   /** A build's resolved publish value; `false` with `held`. */
   publish?: boolean;
   lines?: LinesBlock | null;
@@ -934,10 +954,14 @@ export function identity(event: TelemetryEvent): string {
     case "outcome": {
       // One run row per workflow run: keyed by (repo, workflow, run.parentSha).
       // A ship row with no parentSha falls back to run.pr (then ts), so it stays
-      // uniquely keyed per PR.
+      // uniquely keyed per PR. Failed rows key on time.start (falling back to
+      // anchor) so pre-commit failures sharing parentSha stay distinct.
       const anchor =
         event.run?.parentSha ??
         (event.run?.pr !== undefined ? `pr${event.run.pr}` : `ts${event.ts}`);
+      if (event.ending === "failed") {
+        return `outcome ${event.repo} ${workflow} failed:${event.time?.start ?? anchor}`;
+      }
       return `outcome ${event.repo} ${workflow} ${anchor}`;
     }
     case "counter":
@@ -1914,6 +1938,36 @@ export function validate(event: unknown): ValidationResult {
         reason: `outcome ending must be ${[...OUTCOME_ENDINGS].join("|")} (got: ${String(e["ending"])})`,
       };
     }
+    if (e["ending"] === "failed") {
+      if (typeof e["cause"] !== "string" || !FAILURE_CAUSES.has(e["cause"])) {
+        return {
+          ok: false,
+          reason: `failed outcome cause must be ${[...FAILURE_CAUSES].join("|")} (got: ${String(e["cause"])})`,
+        };
+      }
+      if (
+        e["failedStep"] !== undefined &&
+        (typeof e["failedStep"] !== "string" || e["failedStep"].trim().length === 0)
+      ) {
+        return {
+          ok: false,
+          reason: "outcome failedStep must be a non-empty string when present",
+        };
+      }
+    } else {
+      if (e["cause"] !== undefined) {
+        return {
+          ok: false,
+          reason: `outcome cause is only valid when ending is failed (got ending: ${String(e["ending"])})`,
+        };
+      }
+      if (e["failedStep"] !== undefined) {
+        return {
+          ok: false,
+          reason: `outcome failedStep is only valid when ending is failed (got ending: ${String(e["ending"])})`,
+        };
+      }
+    }
     if (e["publish"] !== undefined && typeof e["publish"] !== "boolean") {
       return {
         ok: false,
@@ -2515,9 +2569,13 @@ export function workflowTelemetry(result: FoldFromResult, workflow?: string): Te
     return { ...base, lines: [ledgerLine(result), ...maxRowsLines] };
   }
 
-  // This workflow's run rows (generalized outcome), oldest → newest.
+  // This workflow's completed run rows (generalized outcome), oldest → newest.
+  // Exclude failed runs so partial runs neither skew medians nor render as the close row.
   const runs = events
-    .filter((e): e is OutcomeEvent => e.kind === "outcome" && e.by?.workflow === workflow)
+    .filter(
+      (e): e is OutcomeEvent =>
+        e.kind === "outcome" && e.by?.workflow === workflow && e.ending !== "failed",
+    )
     .sort(compareTs);
   const cur = runs.at(-1);
   // Baseline only against runs of the same plan source — a converted run's plan was
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index da6e293c3..382a58f91 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -135,7 +135,7 @@ Clause section lines:
 - prompt:
   - verbatim: `bkit-plan-generate`, `bkit-plan-update`, `bkit-plan-review-1`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:47`: "existing code, minimal new infrastructure and the fastest path to ship" the lens ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do; line 52 'Prefer reuse, then extending, then new code. Apply YAGNI ruthlessly' condenses `improve-over-duplicate` / `no-speculative-scope`
+  - `bkit-design-brainstorm-ideate-1:46`: "existing code, minimal new infrastructure and the fastest path to ship" the lens ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do; line 52 'Prefer reuse, then extending, then new code. Apply YAGNI ruthlessly' condenses `improve-over-duplicate` / `no-speculative-scope`
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -195,9 +195,9 @@ Clause section lines:
 - hook:
   - specialised: `gateguard-new-file`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:50`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
+  - `bkit-design-brainstorm-ideate-1:49`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
-  - `bkit-design-brainstorm-ideate-2:49`: "as a default" 'Ignore "we already have X" as a default' runs against `improve-over-duplicate` (ALWAYS extend existing solutions); deliberate lens, reconciled later in design-generate
+  - `bkit-design-brainstorm-ideate-2:48`: "as a default" 'Ignore "we already have X" as a default' runs against `improve-over-duplicate` (ALWAYS extend existing solutions); deliberate lens, reconciled later in design-generate
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -220,9 +220,9 @@ Clause section lines:
   - specialised: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`
   - applies: `bkit-plan-scope-*`, `bkit-plan-review-1`, `bkit-ship-deferred-sweep`
 - drift:
-  - `bkit-build-plan-tasks:33`: "NEVER append to `docs/deferrals.jsonl`, because blocked plan tasks" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
+  - `bkit-build-plan-tasks:32`: "NEVER append to `docs/deferrals.jsonl`, because blocked plan tasks" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
     - kept: a blocked in-scope plan task is not a deferral; it is reported to the orchestrator, which routes it
-  - `bkit-build-plan-gaps-remediate:33`: "NEVER append to `docs/deferrals.jsonl`" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
+  - `bkit-build-plan-gaps-remediate:32`: "NEVER append to `docs/deferrals.jsonl`" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
     - kept: a blocked in-scope plan task is not a deferral; it is reported to the orchestrator, which routes it
 
 ```text
@@ -264,7 +264,7 @@ Clause section lines:
   - condensed: `bkit-design-brainstorm-ideate-1`
   - applies: `bkit-plan-review-1`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:50`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
+  - `bkit-design-brainstorm-ideate-1:49`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -368,7 +368,7 @@ Clause section lines:
   - specialised: all except `bkit-audit-adoption`, `bkit-audit-analytics`, `bkit-audit-config`, `bkit-audit-security`, `bkit-audit-slop`
   - applies: `bkit-audit-agents`, `bkit-audit-dead-code`, `bkit-audit-deferrals`, `bkit-audit-models`
 - drift:
-  - `bkit-ship-conflict-resolve:108`: "Run `pnpm bkit:gate:install-static-unit-build`." Runs `pnpm bkit:gate:install-static-unit-build`, not the push gate the pre-push hook runs
+  - `bkit-ship-conflict-resolve:107`: "Run `pnpm bkit:gate:install-static-unit-build`." Runs `pnpm bkit:gate:install-static-unit-build`, not the push gate the pre-push hook runs
     - kept: subagents never push; they run their own lighter gate (`local-tests`: a `/bkit-*` step's named command is the only wider run) and the pre-push hook runs the push gate
 
 ```text
@@ -951,11 +951,11 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-deferrals`
 - drift:
-  - `bkit-build-plan-tasks:33`: "NEVER append to `docs/deferrals.jsonl`, because blocked plan tasks" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
+  - `bkit-build-plan-tasks:32`: "NEVER append to `docs/deferrals.jsonl`, because blocked plan tasks" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
     - kept: a blocked in-scope plan task is not a deferral; it is reported to the orchestrator, which routes it
-  - `bkit-build-plan-gaps-remediate:33`: "NEVER append to `docs/deferrals.jsonl`" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
+  - `bkit-build-plan-gaps-remediate:32`: "NEVER append to `docs/deferrals.jsonl`" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
     - kept: a blocked in-scope plan task is not a deferral; it is reported to the orchestrator, which routes it
-  - `bkit-ship-update-docs:67`: "Do not write `docs/deferrals.jsonl`." Forbids writing `docs/deferrals.jsonl`; deferrals are surfaced for human review only
+  - `bkit-ship-update-docs:66`: "Do not write `docs/deferrals.jsonl`." Forbids writing `docs/deferrals.jsonl`; deferrals are surfaced for human review only
     - kept: the rows it surfaces already sit in `docs/deferrals.jsonl`; it reads them for human review and adds no deferral of its own
 
 ```text
@@ -1190,7 +1190,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-issues`
 - drift:
-  - `bkit-utility-update-tracker:104`: "`mcp__github__list_issues({ owner: "{OWNER}", repo: "{REPO}", state: "OPEN" })`" Lists open issues, reads milestones, children, parent, priority, size, board items, board fields, repo labels and team states, and writes title, labels, board status, priority, size, milestone, parent and blocked-by through the tracker MCP in steps 7 and 9 with no `bkit` verb tried first; `tracker-mcps` allows the MCP only when a verb prints `tracker.done: false` or exits 80
+  - `bkit-utility-update-tracker:103`: "`mcp__github__list_issues({ owner: "{OWNER}", repo: "{REPO}", state: "OPEN" })`" Lists open issues, reads milestones, children, parent, priority, size, board items, board fields, repo labels and team states, and writes title, labels, board status, priority, size, milestone, parent and blocked-by through the tracker MCP in steps 7 and 9 with no `bkit` verb tried first; `tracker-mcps` allows the MCP only when a verb prints `tracker.done: false` or exits 80
     - kept: no bkit verb lists issues, reads these fields or writes them outside a workflow step; the same MCP read returns title, labels, state, body and blocker ids, so a `bkit issues fetch` or `bkit issues blocked-by` per issue would repeat it (`command-output`)
 
 ```text
@@ -1235,7 +1235,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-adoption`, `bkit-audit-dependencies`, `bkit-audit-usability`
 - drift:
-  - `bkit-ship-conflict-resolve:32`: "`git add`, `git checkout --theirs|--ours <conflicted>`" Permits `git add` (`commits` says subagents do not commit; staging is allowed here only for rebase or merge resolution, matching `destructive-git-prohibited`'s in-progress-rebase carve-out)
+  - `bkit-ship-conflict-resolve:31`: "`git add`, `git checkout --theirs|--ours <conflicted>`" Permits `git add` (`commits` says subagents do not commit; staging is allowed here only for rebase or merge resolution, matching `destructive-git-prohibited`'s in-progress-rebase carve-out)
     - kept: staging and `git rebase --continue` are the in-progress rebase resolution `destructive-git-prohibited` carves out, and `git merge --abort` is on none of its prohibited forms; the caller commits and pushes
 
 ```text
@@ -1377,7 +1377,7 @@ Clause section lines:
 - permission:
   - partial: `deny-force-push`
 - drift:
-  - `bkit-ship-conflict-resolve:32`: "`git add`, `git checkout --theirs|--ours <conflicted>`" Permits `git add` (`commits` says subagents do not commit; staging is allowed here only for rebase or merge resolution, matching `destructive-git-prohibited`'s in-progress-rebase carve-out)
+  - `bkit-ship-conflict-resolve:31`: "`git add`, `git checkout --theirs|--ours <conflicted>`" Permits `git add` (`commits` says subagents do not commit; staging is allowed here only for rebase or merge resolution, matching `destructive-git-prohibited`'s in-progress-rebase carve-out)
     - kept: staging and `git rebase --continue` are the in-progress rebase resolution `destructive-git-prohibited` carves out, and `git merge --abort` is on none of its prohibited forms; the caller commits and pushes
 
 ```text
@@ -1620,7 +1620,7 @@ Clause section lines:
   - condensed: `bkit-debug-failure-diagnose`, `bkit-plan-review-1`, `bkit-plan-review-2`
   - specialised: `bkit-utility-update-decisions`
 - drift:
-  - `bkit-utility-update-decisions:60`: "Fold the `docs/decisions.jsonl` ledger by `key`, highest `ts` wins" Applies `check-gotchas-first`'s knowledge.jsonl fold to docs/decisions.jsonl; rules.md has no decisions-read rule
+  - `bkit-utility-update-decisions:59`: "Fold the `docs/decisions.jsonl` ledger by `key`, highest `ts` wins" Applies `check-gotchas-first`'s knowledge.jsonl fold to docs/decisions.jsonl; rules.md has no decisions-read rule
     - kept: every append-only ledger is read by folding on `key` with the highest `ts` winning (`.bkit/jsonl.md`); `check-gotchas-first` names the knowledge ledger only
 
 ```text
@@ -1721,7 +1721,7 @@ Clause section lines:
 - prompt:
   - verbatim: `bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-verify`, `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-soak`
 - drift:
-  - `bkit-build-plan-gaps-remediate:110`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
+  - `bkit-build-plan-gaps-remediate:109`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
     - kept: subagents never push; they run their own lighter gate (`local-tests`: a `/bkit-*` step's named command is the only wider run) and the pre-push hook runs the push gate
 
 ```text
@@ -1789,7 +1789,7 @@ Clause section lines:
   - specialised: `bkit-debug-failure-soak`
   - applies: `bkit-debug-failure-remediate`
 - drift:
-  - `bkit-debug-failure-remediate:93`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
+  - `bkit-debug-failure-remediate:92`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
     - kept: subagents never push; they run their own lighter gate (`local-tests`: a `/bkit-*` step's named command is the only wider run) and the pre-push hook runs the push gate
 
 ```text
diff --git a/.bkit/version b/.bkit/version
index 7c1fcf963..f2734fd06 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "2ff5c3e942b9f049468d6a460249ae35b874538498f1ba0fbd84928d9c85bc81",
+    ".bkit/cli.md": "78b9946a335187ebb217e76010006abc1d2e97324a6a36e93b406fb0dd789282",
     ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
     ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
     ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
diff --git a/DETAILS.md b/DETAILS.md
index 89dbb8cd0..37619ec72 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,15 +349,15 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2499 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2507 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>277 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>280 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>295 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|572| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|576| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|477| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
diff --git a/dist/commands/analysis.js b/dist/commands/analysis.js
index 44ceffafe..49caadf1e 100644
--- a/dist/commands/analysis.js
+++ b/dist/commands/analysis.js
@@ -67,6 +67,35 @@ export function computeElapsedStats(rows) {
         p50Minutes: durations[Math.floor(durations.length / 2)] ?? 0,
     };
 }
+/** Counts, rate, and ranked cause/workflow breakdowns for `ending: "failed"` outcome rows. */
+export function computeFailureStats(rows) {
+    const causeCounts = {};
+    const workflowCounts = {};
+    let failedRuns = 0;
+    for (const r of rows) {
+        if (r.ending !== "failed")
+            continue;
+        failedRuns++;
+        const cause = r.cause ?? "unknown";
+        causeCounts[cause] = (causeCounts[cause] ?? 0) + 1;
+        const wf = r.by?.workflow ?? "unknown";
+        workflowCounts[wf] = (workflowCounts[wf] ?? 0) + 1;
+    }
+    const totalRuns = rows.length;
+    const byCause = Object.entries(causeCounts)
+        .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
+        .map(([cause, count]) => ({ cause, count }));
+    const byWorkflow = Object.entries(workflowCounts)
+        .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
+        .map(([workflow, count]) => ({ workflow, count }));
+    return {
+        failedRuns,
+        totalRuns,
+        failureRate: totalRuns === 0 ? 0 : failedRuns / totalRuns,
+        byCause,
+        byWorkflow,
+    };
+}
 /** Over the outcome rows whose `build.challenge.gate` is set. */
 export function computeChallengeGate(rows) {
     const out = { runs: 0, small: 0, large: 0 };
@@ -438,11 +467,13 @@ export function computeRunHosts(rows) {
     return out;
 }
 export function computeRunFigures(outcomeRows, counterRows, complianceRows, chatRows = []) {
+    const completedRows = outcomeRows.filter((r) => r.ending !== "failed");
     return {
         outcomes: outcomeRows.length,
         compliance: complianceRows.length,
-        elapsed: computeElapsedStats(outcomeRows),
-        regression: computeRegression(outcomeRows, counterRows),
+        elapsed: computeElapsedStats(completedRows),
+        regression: computeRegression(completedRows, counterRows),
+        failures: computeFailureStats(outcomeRows),
         complianceRates: computeComplianceRates(complianceRows),
         versionCompliance: computeVersionCompliance(complianceRows),
         challengeGate: computeChallengeGate(outcomeRows),
@@ -454,10 +485,15 @@ export function computeRunFigures(outcomeRows, counterRows, complianceRows, chat
 function runFigureLines(label, f) {
     const p = `[bkit-analysis] [${label}]`;
     const lines = [`${p} Run outcomes: ${f.outcomes} | Compliance rows: ${f.compliance}`];
-    const { elapsed, regression, challengeGate, complianceRates, versionCompliance } = f;
+    const { elapsed, regression, failures, challengeGate, complianceRates, versionCompliance } = f;
     if (elapsed.count > 0) {
         lines.push(`${p} Duration (min): mean=${elapsed.meanMinutes.toFixed(1)} | p50=${elapsed.p50Minutes.toFixed(1)} | min=${elapsed.minMinutes} | max=${elapsed.maxMinutes}`);
     }
+    if (failures.failedRuns > 0) {
+        const causes = failures.byCause.map((c) => `${c.cause}=${c.count}`).join(", ");
+        const causePart = causes ? ` (${causes})` : "";
+        lines.push(`${p} Failed runs: ${failures.failedRuns}/${failures.totalRuns} (${(failures.failureRate * 100).toFixed(1)}%)${causePart}`);
+    }
     lines.push(`${p} #183 Size↔outcome regression (dispatch-size threshold: ${regression.dispatchSizeThreshold} lines added):`);
     for (const b of regression.buckets) {
         if (b.count > 0) {
diff --git a/dist/commands/stats.js b/dist/commands/stats.js
index b330b286c..31a7874da 100644
--- a/dist/commands/stats.js
+++ b/dist/commands/stats.js
@@ -80,6 +80,11 @@ function runFigureSections(f, source) {
             ],
         ]));
     }
+    if (f.failures.failedRuns > 0) {
+        out.push("### Failed runs", "");
+        out.push(`${f.failures.failedRuns} of ${f.failures.totalRuns} runs failed (${pct(f.failures.failureRate)}).`, "");
+        out.push(...table(["Cause", "Failed runs"], f.failures.byCause.map((c) => [c.cause, c.count])));
+    }
     out.push("### Change size vs failures", "");
     out.push(`A run counts as an error when it added failures. Dispatch-size threshold: ${regression.dispatchSizeThreshold} lines added.`, "");
     out.push(...table(["Lines added", "Runs", "Errors", "Error rate"], regression.buckets
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 0acaa884b..f67433823 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -779,7 +779,10 @@ export function restateOutcome(tree, status, workflow, dispatch, log) {
     const stats = path.join(tree, ".bkit", "stats.jsonl");
     const outcome = fs.existsSync(stats)
         ? [...foldFrom([stats]).state.values()]
-            .filter((e) => e.kind === "outcome" && e.by?.workflow === workflow && e.run?.parentSha === sha)
+            .filter((e) => e.kind === "outcome" &&
+            e.by?.workflow === workflow &&
+            e.run?.parentSha === sha &&
+            e.ending !== "failed")
             .at(-1)
         : undefined;
     if (outcome === undefined) {
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 8fd45d5ed..7e27cab77 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -23,7 +23,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { appendLine, DECISION_LEDGER_APPEND_ROW, fold, lastRun, runNumber, runOrStepField, statusTimestamp, withTargetLock, } from "../../ledgers/status.js";
-import { compareTs, foldFrom, normalize, resolveRepoSlug, workflowTelemetry, } from "../../ledgers/telemetry.js";
+import { compareTs, FAILURE_CAUSES, FAILURE_CAUSES_LIST, foldFrom, normalize, resolveRepoSlug, workflowTelemetry, } from "../../ledgers/telemetry.js";
 import { isAdvisorySuppressed } from "../../checks/after/suppression.js";
 import { listUnfilledProjectDocs } from "../../checks/after/tools.js";
 import { check as checkCompleteness, deriveContract, parseRows, readCompleteness, } from "../../checks/status-holes.js";
@@ -149,8 +149,36 @@ function abortRebase(tree, log) {
         log(`git ${op} --abort failed in ${tree}: ${res.stderr}`);
     return res.ok;
 }
+/** Derive closed-list failure cause from failure signals in precedence order. */
+function deriveFailureCause(o) {
+    if (o.maxExceeded)
+        return "max-attempts";
+    if (o.rebaseAborted || o.sentinels.some((s) => s.name === ".rebase-failed")) {
+        return "rebase-conflict";
+    }
+    if (o.sentinels.some((s) => s.name === ".deferred-blocked")) {
+        return "deferred-blocked";
+    }
+    if ((o.nextStep !== undefined && /^\/bkit-debug(?:\s|$)/.test(o.nextStep)) ||
+        (o.stepTitle !== undefined && /\bci\b/i.test(o.stepTitle)) ||
+        (o.subStep !== undefined && /\bci\b/i.test(o.subStep)) ||
+        (o.error !== undefined && /\bci\b/i.test(o.error))) {
+        return "ci-failed";
+    }
+    if (o.lockHeldBy !== null ||
+        o.removeFailed ||
+        (o.error !== undefined && /\block\b/i.test(o.error))) {
+        return "lock-failed";
+    }
+    if ((o.subStep !== undefined && /\bsummary\b/i.test(o.subStep)) ||
+        (o.stepTitle !== undefined && /\bsummary\b/i.test(o.stepTitle)) ||
+        (o.error !== undefined && /\bsummary\b/i.test(o.error))) {
+        return "summary-failed";
+    }
+    return "step-error";
+}
 /** The workflow-failed state: row, rebase abort, lock release, sentinels. */
-function failState(ctx, workflow, fid) {
+function failState(ctx, workflow, fid, opts = {}) {
     const root = repoRoot(ctx.cwd);
     const month = resolveMonth(root, fid, str(ctx.flags.month) || undefined);
     const file = str(ctx.flags.file) || undefined;
@@ -159,24 +187,16 @@ function failState(ctx, workflow, fid) {
         : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
     // The run's own tree: the feature worktree when there is one, else this checkout.
     // Never the main checkout behind a worktree, where a rebase would be a human's.
+    const checkoutTree = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root;
     const worktree = path.join(root, ".worktrees", fid);
-    const tree = fs.existsSync(worktree)
+    const rebaseTree = fs.existsSync(worktree) ? worktree : checkoutTree;
+    const tree = fs.existsSync(worktree) &&
+        path.resolve(status).startsWith(`${path.resolve(worktree)}${path.sep}`)
         ? worktree
-        : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
+        : checkoutTree;
     // Abort first: the abort resets the tree, which would drop a row appended to a
     // tracked status.jsonl before it.
-    const rebaseAborted = abortRebase(tree, ctx.log);
-    let row = null;
-    let soak = false;
-    if (fs.existsSync(status)) {
-        soak =
-            workflow === "debug" && runOrStepField(readRuns(status), "debug", "debugMode") === "SOAK";
-        row = { type: "workflow-failed", workflow, at: statusTimestamp() };
-        fs.appendFileSync(status, appendLine(row));
-    }
-    else {
-        ctx.log(`${status} does not exist — no workflow-failed row written`);
-    }
+    const rebaseAborted = abortRebase(rebaseTree, ctx.log);
     const lockFile = workflowLockPath(root, month, fid);
     const { removeFailed, ...lock } = releaseLock(lockFile, {
         workflow,
@@ -189,7 +209,11 @@ function failState(ctx, workflow, fid) {
         ctx.log(`lock removal failed: ${lockFile}`);
     // Each sentinel is cleared where it was created: `.rebase-failed` in the run's
     // tree, `.deferred-blocked` beside status.jsonl.
-    const logDirs = new Set([path.join(tree, logDirRel(month, fid)), path.dirname(status)]);
+    const logDirs = new Set([
+        path.join(rebaseTree, logDirRel(month, fid)),
+        path.join(tree, logDirRel(month, fid)),
+        path.dirname(status),
+    ]);
     const sentinels = [];
     for (const dir of logDirs) {
         for (const name of SENTINELS) {
@@ -200,7 +224,124 @@ function failState(ctx, workflow, fid) {
             fs.rmSync(p, { force: true });
         }
     }
-    return { row, rebaseAborted, lock, sentinels, removeFailed, soak, status };
+    const stepNumber = str(ctx.flags.stepNumber) || undefined;
+    const stepTitle = str(ctx.flags.stepTitle) || undefined;
+    const subStep = str(ctx.flags.subStep) || undefined;
+    const cause = opts.explicitCause ??
+        deriveFailureCause({
+            maxExceeded: ctx.flags.maxExceeded === true,
+            rebaseAborted,
+            sentinels,
+            nextStep: opts.nextStep,
+            stepTitle,
+            subStep,
+            error: opts.errorText ?? (str(ctx.flags.error) || undefined),
+            lockHeldBy: lock.heldBy,
+            removeFailed,
+        });
+    const parentSha = headSha(tree) || undefined;
+    let row = null;
+    let soak = false;
+    let lastStep;
+    if (fs.existsSync(status)) {
+        const events = readStatusEvents(status);
+        soak =
+            workflow === "debug" && runOrStepField(readRuns(status), "debug", "debugMode") === "SOAK";
+        let startIdx = -1;
+        for (let i = events.length - 1; i >= 0; i--) {
+            if (events[i]?.type === "workflow-started" && events[i]?.workflow === workflow) {
+                startIdx = i;
+                break;
+            }
+        }
+        const activeRows = (startIdx >= 0 ? events.slice(startIdx) : events).filter((e) => e.workflow === workflow);
+        const lastDone = [...activeRows].reverse().find((e) => e.type === "step-done");
+        if (lastDone && typeof lastDone.step === "string" && lastDone.step.trim() !== "") {
+            lastStep = lastDone.step;
+        }
+        row = {
+            type: "workflow-failed",
+            workflow,
+            at: statusTimestamp(),
+            ...(parentSha === undefined ? {} : { parentSha }),
+            cause,
+            ...(stepNumber === undefined ? {} : { stepNumber }),
+            ...(stepTitle === undefined ? {} : { stepTitle }),
+            ...(subStep === undefined ? {} : { subStep }),
+            ...(lastStep === undefined ? {} : { lastStep }),
+        };
+        fs.appendFileSync(status, appendLine(row));
+    }
+    else {
+        ctx.log(`${status} does not exist — no workflow-failed row written`);
+    }
+    return {
+        row,
+        rebaseAborted,
+        lock,
+        sentinels,
+        removeFailed,
+        soak,
+        status,
+        tree,
+        month,
+        cause,
+        parentSha,
+        lastStep,
+    };
+}
+/** Append a best-effort `ending: "failed"` outcome row to `.bkit/stats.jsonl` under `tree`. */
+function appendFailedOutcome(tree, status, month, fid, workflow, o, log) {
+    const events = readStatusEvents(status);
+    const started = lastOfType(events, "workflow-started", workflow);
+    const startAt = started?.at;
+    const startMs = startAt ? Date.parse(startAt) : NaN;
+    const startKnown = Number.isFinite(startMs) ? startMs : undefined;
+    const runRowsOf = startAt === undefined ? [] : runStatusRows(events, workflow, startAt);
+    const endMs = Date.parse(o.at);
+    const parentSha = o.parentSha || headSha(tree);
+    const base = typeof started?.parentSha === "string" ? started.parentSha : "";
+    const lines = parentSha ? runLines(tree, base, parentSha) : null;
+    const ci = ciList(runRowsOf);
+    const plan = ["plan", "build", "ship"].includes(workflow)
+        ? planBlock(tree, month, fid, events)
+        : undefined;
+    const runDeferrals = () => startKnown === undefined
+        ? []
+        : ledgerRows(path.join(tree, "docs", "deferrals.jsonl"))
+            .map((r) => normalize(r))
+            .filter((r) => byWorkflow(r) === workflow && Number(r.ts) >= startKnown);
+    const closingChat = hostChat(process.env, undefined, log);
+    const context = startKnown === undefined
+        ? undefined
+        : agentContextBlock(startKnown, endMs, contextSource(process.env, closingChat), runChats(runRowsOf), log, runHosts(runRowsOf));
+    const cleanStep = o.failedStep
+        ?.split(/[\r\n]+/)
+        .map((part) => part.trim())
+        .filter(Boolean)
+        .join(" ");
+    const stepPart = cleanStep ? ` at step ${cleanStep}` : "";
+    const shaPart = parentSha ? ` at ${parentSha}` : "";
+    const outcomeRow = {
+        kind: "outcome",
+        by: { workflow, step: `${workflow}-fail` },
+        summary: `Workflow ${workflow} failed (${o.cause})${stepPart}${shaPart}.`,
+        run: { ...(parentSha ? { parentSha } : {}) },
+        time: startKnown === undefined ? null : timeBlock(startKnown, Math.max(startKnown, endMs)),
+        ending: "failed",
+        cause: o.cause,
+        ...(cleanStep ? { failedStep: cleanStep } : {}),
+        lines,
+        ...(runRowsOf.length > 0 ? { steps: stepsBlock(runRowsOf) } : {}),
+        ...(ci.length > 0 ? { ci } : {}),
+        ledgers: ledgerCounts(tree, workflow, startKnown),
+        ...(plan === undefined ? {} : { plan }),
+        ...(workflow === "build"
+            ? { build: buildBlock(runRowsOf, planFiles(tree, month, fid), runDeferrals()) }
+            : {}),
+        ...(context === undefined ? {} : { context }),
+    };
+    return appendStats(tree, [outcomeRow], log);
 }
 /** Exit code: `workflows fail` refused `--next-step` before any write; no other usage error of that verb uses it. */
 const EXIT_NEXT_STEP_REFUSED = 6;
@@ -388,6 +529,11 @@ async function failVerb(ctx) {
     const nextStep = str(ctx.flags.nextStep) || undefined;
     if (nextStep !== undefined && !NEXT_STEP_SHAPE.test(nextStep))
         throw new CommandError(EXIT_NEXT_STEP_REFUSED, "--next-step must be one /bkit-* command line");
+    const rawCause = str(ctx.flags.cause) || undefined;
+    if (rawCause !== undefined && !FAILURE_CAUSES.has(rawCause)) {
+        throw new CommandError(EXIT.USAGE, `--cause must be ${FAILURE_CAUSES_LIST.join("|")} (got: ${rawCause})`);
+    }
+    const explicitCause = rawCause;
     // A refused file is skipped, so the failure below is still recorded and the lock released.
     const { text, refused } = scrubFailureFiles(ctx.cwd, workflow, { fid, month: str(ctx.flags.month) || undefined }, { errorFile: str(ctx.flags.errorFile), stderrFile: str(ctx.flags.stderrFile) });
     for (const { file, reason } of refused)
@@ -403,8 +549,35 @@ async function failVerb(ctx) {
             removeFailed: false,
             soak: false,
             status: undefined,
+            tree: undefined,
+            month: undefined,
+            cause: undefined,
+            parentSha: undefined,
+            lastStep: undefined,
         }
-        : failState(ctx, workflow, fid);
+        : failState(ctx, workflow, fid, {
+            explicitCause,
+            nextStep,
+            errorText: text.error?.replace(/\n+$/, "") ?? (str(ctx.flags.error) || undefined),
+        });
+    if (token !== undefined &&
+        fid !== undefined &&
+        state.row !== null &&
+        state.status !== undefined &&
+        state.tree !== undefined &&
+        state.month !== undefined &&
+        state.cause !== undefined) {
+        const failedStep = (str(ctx.flags.subStep) || undefined) ??
+            (str(ctx.flags.stepTitle) || undefined) ??
+            (str(ctx.flags.stepNumber) || undefined) ??
+            state.lastStep;
+        appendFailedOutcome(state.tree, state.status, state.month, fid, workflow, {
+            at: String(state.row["at"]),
+            parentSha: state.parentSha,
+            cause: state.cause,
+            failedStep,
+        }, ctx.log);
+    }
     // Labels: bkit:failed added; a ship whose PR already merged also moves to bkit:merged.
     const pr = str(ctx.flags.pr) || undefined;
     let prState = null;
@@ -435,10 +608,11 @@ async function failVerb(ctx) {
     };
     let { labels, add, remove } = delta(current);
     const failedState = trackerState(transition, undefined, readBkitConfig(repoRoot(ctx.cwd)));
-    // The failure comment, when the step is named.
+    // The failure comment, when the step is named with a title (or --post asks for one).
     let comment = null;
     const stepNumber = str(ctx.flags.stepNumber);
-    if (stepNumber !== undefined) {
+    if (stepNumber !== undefined &&
+        (str(ctx.flags.stepTitle) !== undefined || ctx.flags.post === true)) {
         // The comment quotes the text read through the scrub's own handle, never the path again.
         // A refused error file is named as skipped, with its reason, so the line is never blank.
         const skipped = refused.find((r) => r.file === str(ctx.flags.errorFile));
@@ -829,12 +1003,23 @@ async function landFailedRecord(ctx, o) {
             return stop(EXIT_FLUSH_FAILED, `throwaway checkout failed: ${res.stderr}`);
     }
 }
+/** Shared ledger paths excluded from `handover --list-stray`. */
+const SHARED_LEDGER_PATHS = new Set([
+    ".bkit/stats.jsonl",
+    ".bkit/friction.jsonl",
+    "docs/deferrals.jsonl",
+    "docs/failures.jsonl",
+    "docs/knowledge.jsonl",
+    "docs/decisions.jsonl",
+]);
 /**
  * What `handover --push` would sweep into the abort commit besides the run's own
  * logs: tracked files with changes, and untracked files (each one listed, not its folder).
  */
 function strayPaths(tree, logDir) {
-    const outside = (out) => (out ?? "").split("\0").filter((p) => p !== "" && p !== logDir && !p.startsWith(`${logDir}/`));
+    const outside = (out) => (out ?? "")
+        .split("\0")
+        .filter((p) => p !== "" && p !== logDir && !p.startsWith(`${logDir}/`) && !SHARED_LEDGER_PATHS.has(p));
     return {
         // Staged and unstaged changes alike, against HEAD.
         modified: outside(git(tree, ["diff", "--name-only", "-z", "--no-renames", "HEAD"])),
@@ -2378,6 +2563,11 @@ export const workflowsCommand = {
                     type: "string",
                     help: "with --post: the issue id when there is no --fid yet",
                 },
+                {
+                    name: "cause",
+                    type: "string",
+                    help: `closed-list failure cause (${FAILURE_CAUSES_LIST.join("|")}); derived from failure signals when omitted`,
+                },
                 SESSION_DIR_FLAG,
             ],
             output: {
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index 51cfa0bf8..92a0a1975 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -318,7 +318,17 @@ export const MODEL_ENTRY_SOURCES = new Set(["read", "matched", "configured"]);
 export const MODEL_ENTRY_AGENT = /^[A-Za-z0-9._:-]{1,128}$/;
 /** A `ModelEntry` model or effort: printable ASCII, 1-128 characters. */
 export const MODEL_ENTRY_TEXT = /^[\x20-\x7e]{1,128}$/;
-export const OUTCOME_ENDINGS = new Set(["done", "close-failed", "held"]);
+export const OUTCOME_ENDINGS = new Set(["done", "close-failed", "held", "failed"]);
+export const FAILURE_CAUSES_LIST = [
+    "max-attempts",
+    "rebase-conflict",
+    "deferred-blocked",
+    "ci-failed",
+    "lock-failed",
+    "summary-failed",
+    "step-error",
+];
+export const FAILURE_CAUSES = new Set(FAILURE_CAUSES_LIST);
 /** The `decided.by` a row's writer implies: a subagent writes on its own (`agent`), an orchestrator relays the owner (`owner`). */
 export function decidedByWriter(by) {
     return isObj(by) && typeof by["subagent"] === "string" ? "agent" : "owner";
@@ -343,9 +353,13 @@ export function identity(event) {
         case "outcome": {
             // One run row per workflow run: keyed by (repo, workflow, run.parentSha).
             // A ship row with no parentSha falls back to run.pr (then ts), so it stays
-            // uniquely keyed per PR.
+            // uniquely keyed per PR. Failed rows key on time.start (falling back to
+            // anchor) so pre-commit failures sharing parentSha stay distinct.
             const anchor = event.run?.parentSha ??
                 (event.run?.pr !== undefined ? `pr${event.run.pr}` : `ts${event.ts}`);
+            if (event.ending === "failed") {
+                return `outcome ${event.repo} ${workflow} failed:${event.time?.start ?? anchor}`;
+            }
             return `outcome ${event.repo} ${workflow} ${anchor}`;
         }
         case "counter":
@@ -1192,6 +1206,35 @@ export function validate(event) {
                 reason: `outcome ending must be ${[...OUTCOME_ENDINGS].join("|")} (got: ${String(e["ending"])})`,
             };
         }
+        if (e["ending"] === "failed") {
+            if (typeof e["cause"] !== "string" || !FAILURE_CAUSES.has(e["cause"])) {
+                return {
+                    ok: false,
+                    reason: `failed outcome cause must be ${[...FAILURE_CAUSES].join("|")} (got: ${String(e["cause"])})`,
+                };
+            }
+            if (e["failedStep"] !== undefined &&
+                (typeof e["failedStep"] !== "string" || e["failedStep"].trim().length === 0)) {
+                return {
+                    ok: false,
+                    reason: "outcome failedStep must be a non-empty string when present",
+                };
+            }
+        }
+        else {
+            if (e["cause"] !== undefined) {
+                return {
+                    ok: false,
+                    reason: `outcome cause is only valid when ending is failed (got ending: ${String(e["ending"])})`,
+                };
+            }
+            if (e["failedStep"] !== undefined) {
+                return {
+                    ok: false,
+                    reason: `outcome failedStep is only valid when ending is failed (got ending: ${String(e["ending"])})`,
+                };
+            }
+        }
         if (e["publish"] !== undefined && typeof e["publish"] !== "boolean") {
             return {
                 ok: false,
@@ -1680,9 +1723,10 @@ export function workflowTelemetry(result, workflow) {
     if (!workflow) {
         return { ...base, lines: [ledgerLine(result), ...maxRowsLines] };
     }
-    // This workflow's run rows (generalized outcome), oldest → newest.
+    // This workflow's completed run rows (generalized outcome), oldest → newest.
+    // Exclude failed runs so partial runs neither skew medians nor render as the close row.
     const runs = events
-        .filter((e) => e.kind === "outcome" && e.by?.workflow === workflow)
+        .filter((e) => e.kind === "outcome" && e.by?.workflow === workflow && e.ending !== "failed")
         .sort(compareTs);
     const cur = runs.at(-1);
     // Baseline only against runs of the same plan source — a converted run's plan was
diff --git a/docs/capabilities.md b/docs/capabilities.md
index b2f6eda61..df18a34f9 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,15 +126,15 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2499 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2507 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>277 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>280 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>295 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|572| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|576| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|477| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
@@ -235,11 +235,11 @@ flowchart LR
     n_bkit_core_engine_shared_package_roots[".bkit/core/engine/shared/package-roots<br/>16 symbols · 1 files"]
   end
   subgraph gncustom_telemetry["Telemetry"]
-    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>52 symbols · 1 files"]
+    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>56 symbols · 1 files"]
     n_bkit_core_engine_commands_comply[".bkit/core/engine/commands/comply<br/>20 symbols · 1 files"]
     n_bkit_core_engine_commands_stats[".bkit/core/engine/commands/stats<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_placeholders[".bkit/core/engine/install/placeholders<br/>6 symbols · 1 files"]
-    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>139 symbols · 1 files"]
+    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>142 symbols · 1 files"]
   end
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     subgraph gn_bkit_core_engine_checks[".bkit/core/engine/checks"]
@@ -311,7 +311,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>118 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>122 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>91 symbols · 1 files"]
       end
     end
@@ -360,6 +360,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_worktrees -->|56| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_workflows -->|45| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_decisions -->|41| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
@@ -367,11 +368,10 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_ledgers -->|34| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_status -->|33| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_base -->|32| n_bkit_core_engine_commands_workflow_junit
-  n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_run_facts
-  n_bkit_core_engine_commands_workflow_workflows -->|31| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_commands_workflow_status
@@ -387,6 +387,7 @@ flowchart LR
   n_bkit_core_engine_checks_tips_catalogue -->|23| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_summary_findings -->|23| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_tests -->|23| n_bkit_core_engine_commands_workflow_junit
+  n_bkit_core_engine_commands_workflow_workflows -->|22| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_checks_before_index -->|21| n_bkit_core_engine_checks_before_repo
@@ -410,7 +411,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tests_base -->|18| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|18| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_opencode -->|18| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 6dd79cefc..c3941b8f8 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -411,3 +411,4 @@
 {"schema":3,"ts":1797252996936,"firstTs":1797252996936,"updates":1,"kind":"failure","key":"machine-lock-test-pidfile-exists-race","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"step":"manual"},"references":[".bkit/core/engine/audits/templates/machine-lock.integration.test.ts:626-628","7d054769c"],"category":"test-failure","severity":"LOW","status":"OPEN","summary":"machine-lock.integration.test.ts:626-628 polls fs.existsSync(pidFile) then immediately reads Number(readFileSync(pidFile).trim()), racing with shell redirection creation before PID bytes flush and throwing AssertionError: expected 0 to be greater than 0 under pre-push load"}
 {"schema":3,"ts":1797303977266,"firstTs":1794803318751,"updates":2,"kind":"failure","key":"ship-stop-handover-and-lock-release-in-one-block","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:failures"},"references":[".bkit/core/workflows/bkit-ship.md","964","913"],"category":"correctness","severity":"MEDIUM","summary":"ship's owner Stop runs the handover and the lock release in one bash block and sends every non-zero handover exit to the Failure Path","description":"Resolved by #913: bkit-ship.md Merge Question Stop now runs context diff and @bkit-debug-abort-handover, runs workflows handover --post --push in its own fenced block with exit 80 open-PR lookup and route/message handling that proceeds to step 4 without calling workflows fail or routing to Failure Path, and releases the lock in separate step 4 before STOP. Covered by workflow-shape.test.ts.","remediation":"Split Merge Question Stop into step 3 (context diff + @bkit-debug-abort-handover + workflows handover --post --push with exit 80 and route handling) and step 4 (locks release + STOP), matching debug and build.","status":"CLOSED"}
 {"schema":3,"ts":1797317453204,"firstTs":1797317453204,"updates":1,"kind":"failure","key":"instructions-drift-cites-stale-prompt-lines","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manual"},"references":["6b13c109d",".bkit/instructions.md",".bkit/core/prompts/bkit-design-brainstorm-ideate-1.md"],"summary":"The instructions check rejects 16 references to prompt lines that have moved.","severity":"MEDIUM","description":"Running pnpm exec tsx .bkit/core/engine/tools/instructions.ts on 6b13c109d reports 16 mismatches in .bkit/instructions.md. For example, the quoted text for bkit-design-brainstorm-ideate-1:47 is on line 46.","remediation":"Check the excerpts against the current prompts, refresh the affected line references and rerun the instructions check.","status":"OPEN"}
+{"schema":3,"ts":1797338136157,"firstTs":1797239739151,"updates":2,"kind":"failure","key":"runs-test-fs-cpsync-enoent-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gemini-4-neon"},"references":[".bkit/core/engine/commands/workflow/runs.test.ts:151","a61c513d7","952-stats-split-build","docs/plans/202612/logs/952-stats-split-build/build-group-gate-1-1.md"],"category":"testing","severity":"MEDIUM","status":"OPEN","summary":"runs.test.ts:151 (fs.cpSync(template.root, copy, { recursive: true })) intermittently throws ENOENT on .git/objects under heavy machine load during parallel vitest runs; seen again in #952 group 1 gate while passing in isolation and in the related stage of the same gate"}
