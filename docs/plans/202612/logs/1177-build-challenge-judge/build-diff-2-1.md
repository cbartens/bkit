diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 2c9db7d06..059e5d13b 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -537,11 +537,11 @@ Each step posts its own fenced section as a fresh comment.
 | Failed group verification, group gate or holistic gate | A later passing holistic verification (verify) or a later passing Step 12 run (group gate, holistic gate), with 0 failures. |
 | Failed group execution, verification or gap remediation before a verify pause | The pause's decision file answers every item, and each `Fix now` item's `fixTask` names a task that is ticked and covered by a passing verification in its own group after the pause. A pause whose items are all `Accept` needs no fix task. FAIL rows only: remediation warnings and the accepted items stay concerns. An unanswered item, a missing or wrong `fixTask`, or an unticked or unverified fix task keeps the FAIL. |
 | Failed diagnose or test-fix step (build Steps 13 and 14, debug Steps 6 and 7) | A later passing test run in the same run with 0 failures on the same scope as the run the step followed clears a failed test fix. A failed build diagnose step (build Step 13) it answers is reported as a concern (`{step} FAIL, tests passed since ({run})`), not cleared, so the verdict is CONCERNS. A scope that differs or is missing keeps the FAIL. A failed debug diagnose step (debug Step 6) or soak step (debug Step 8) is not cleared by a later pass. The failed run stays listed under `## Tests` and `Assessment History`, and the flake behind it is not a concern. |
-| Build challenge finding | A completed plan task with matching location, severity and challenge round, covered by a later passing verification's `Tasks` list for that group. An accepted finding remains a concern; a LOW finding's closed deferral resolves it. |
+| Build challenge finding | A completed plan task with matching location, severity and challenge round, covered by a later passing verification's `Tasks` list for that group. An accepted finding remains a concern; a closed deferral resolves a LOW finding or an out-of-goal finding, and an open out-of-goal deferral leaves it a concern labelled "out of goal — deferred". |
 | Plan currency | Later passing verification covers every task in the plan. A passing unrelated group does not resolve it. |
 | Deferral | The latest ledger row for that key determines whether it remains open, including a closure written by another workflow. |
 
-**History:** Original step verdicts stay in `status.jsonl` and the summary's `Assessment History`. `Resolved Findings` records the evidence that cleared them; `Reassessed Findings` records partial resolutions. A challenge's `steps finish` row stores `challengeFindings` as `{severity, location, title}` entries, deduplicated by location, before another round can overwrite its report. A malformed report stores `null` and reports the missing evidence; the challenge merge retains its existing correction path. For older rows without that snapshot, a reused report can clear an earlier round only when a later passing challenge covers the same reports and every retained task from the earlier round has passing verification. Current action items use the latest `DONE` or `BLOCKED` entry for each numbered task or remediation step; the original log stays intact.
+**History:** Original step verdicts stay in `status.jsonl` and the summary's `Assessment History`. `Resolved Findings` records the evidence that cleared them; `Reassessed Findings` records partial resolutions. A challenge's `steps finish` row stores `challengeFindings` as `{severity, location, title, goal}` entries, deduplicated by location, before another round can overwrite its report. A malformed report stores `null` and reports the missing evidence; the challenge merge retains its existing correction path. For older rows without that snapshot, a reused report can clear an earlier round only when a later passing challenge covers the same reports and every retained task from the earlier round has passing verification. Current action items use the latest `DONE` or `BLOCKED` entry for each numbered task or remediation step; the original log stays intact.
 
 ```comment
 ###### bkit:generated
diff --git a/.bkit/core/engine/commands/workflow/challenge.integration.test.ts b/.bkit/core/engine/commands/workflow/challenge.integration.test.ts
index 227fddc27..ebefc0321 100644
--- a/.bkit/core/engine/commands/workflow/challenge.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.integration.test.ts
@@ -170,4 +170,73 @@ describe("bkit challenge merge with the real ledger commands", () => {
     ).toEqual([[key, "Exempt"]]);
     expect(deferralRows(cwd)).toHaveLength(1);
   });
+
+  it("steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend", async () => {
+    const cwd = repo();
+    const STATUS = `${LOG}/status.jsonl`;
+    write(
+      cwd,
+      STATUS,
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
+    );
+    /** A report with one in-goal HIGH finding at each location, as the reviewer writes it. */
+    const reportOf = (locations: string[]) =>
+      [
+        "Verdict: CONCERNS",
+        "Failures: 0",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "## Findings Log",
+        "",
+        ...locations.flatMap((location, i) => [
+          `<!-- bkit:task ${i + 1} start -->`,
+          `- [ ] **TASK ${i + 1}:** Defect at ${location}`,
+          `  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** \`${location}\` · **Goal:** in`,
+          `  - **DONE WHEN:** the defect at ${location} is gone`,
+          "  - **TEST FIRST:**",
+          `    - \`src/a.test.ts\` \`guards ${location}\` fails on the defect`,
+          `<!-- bkit:task ${i + 1} end -->`,
+          "",
+        ]),
+      ].join("\n");
+    const finish = (round: number) =>
+      run(cwd, [
+        "steps",
+        "finish",
+        `--file=${STATUS}`,
+        "--workflow=build",
+        "--step=build-challenge",
+        "--attempt=1",
+        `--field=round=${round}`,
+        "--agent=bkit-build-challenge-1",
+        `--artifact=${REPORT}`,
+        "--commit=none",
+      ]);
+
+    // Round 1 reports two in-goal findings; round 2 overwrites the report with two others.
+    write(cwd, REPORT, reportOf(["src/a.ts:10", "src/a.ts:20"]));
+    const first = await finish(1);
+    expect(first.code).toBe(0);
+    expect(first.json.row.challengeFindings).toHaveLength(2);
+    write(cwd, REPORT, reportOf(["src/b.ts:10", "src/b.ts:20"]));
+    const second = await finish(2);
+    expect(second.code).toBe(0);
+
+    const merged = await run(cwd, [
+      "challenge",
+      "merge",
+      `--report=${REPORT}`,
+      `--plan=${PLAN}`,
+      `--log=${LOG}`,
+      "--round=2",
+    ]);
+    expect(merged.code).toBe(0);
+    expect(merged.json).toMatchObject({
+      route: "pause",
+      trend: "stuck",
+      inGoalCounts: "2->2",
+      appended: 2,
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index c76a5a6a7..bc88b2393 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -1164,6 +1164,181 @@ describe("challenge finding goal mark", () => {
     expect(mergeFindings([[out], [unnamed]], new Set()).findings[0]!.goal).toBe("unnamed-attacker");
     expect(mergeFindings([[unnamed], [marked]], new Set()).findings[0]!.goal).toBe("in");
   });
+
+  /** One `challengeFindings` entry as `steps finish` writes it, goal included. */
+  const snap = (
+    location: string,
+    over: { severity?: string; goal?: string } = {},
+  ): Record<string, unknown> => ({
+    severity: over.severity ?? "HIGH",
+    location,
+    title: `Fix ${location}`,
+    goal: over.goal ?? "in",
+  });
+  /** `n` in-goal HIGH snapshot entries at distinct locations. */
+  const snaps = (n: number) => Array.from({ length: n }, (_, k) => snap(`src/r1-${k + 1}.ts:1`));
+  /** `n` HIGH findings for a round's report, at distinct locations. */
+  const highs = (n: number, prefix = "src/a.ts") =>
+    Array.from({ length: n }, (_, k) => ({ sev: "HIGH" as const, loc: `${prefix}:${k + 1}` }));
+  /** The run's `status.jsonl`: its start row, an owner allowance when asked, then one `build-challenge` `step-done` row per round. */
+  const trendStatus = (rounds: Array<{ round: number; findings?: unknown }>, allowance = false) => {
+    const rows: Record<string, unknown>[] = [
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      ...(allowance
+        ? [
+            {
+              type: "allowance-granted",
+              workflow: "build",
+              at: "2026-10-01T00:00:30Z",
+              point: "build.challenge",
+              value: 2,
+            },
+          ]
+        : []),
+      ...rounds.map((r, i) => ({
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        at: `2026-10-01T01:0${i}:00Z`,
+        attempt: 1,
+        round: r.round,
+        verdict: "CONCERNS",
+        failures: 0,
+        ...(r.findings === undefined ? {} : { challengeFindings: r.findings }),
+      })),
+    ];
+    write(`${LOG}/status.jsonl`, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+  };
+
+  it("round 2 with as many in-goal findings as round 1 routes pause with trend stuck", async () => {
+    write(PLAN, plan(2));
+    // The LOW and out-of-goal entries are not counted: round 1 held two in-goal findings.
+    trendStatus([
+      {
+        round: 1,
+        findings: [
+          ...snaps(2),
+          snap("src/low.ts:1", { severity: "LOW" }),
+          snap("src/out.ts:1", { severity: "MEDIUM", goal: "out" }),
+        ],
+      },
+    ]);
+    write(R1, report(...highs(2)));
+    const r = await merge(...args([R1], 2));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ route: "pause", trend: "stuck", inGoalCounts: "2->2" });
+    expect(r.json.fixTasks).not.toBe("");
+  });
+
+  it("round 2 with more in-goal findings than round 1 routes pause with trend worse", async () => {
+    write(PLAN, plan(2));
+    trendStatus([{ round: 1, findings: snaps(1) }]);
+    write(R1, report(...highs(3)));
+    const r = await merge(...args([R1], 2));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ route: "pause", trend: "worse", inGoalCounts: "1->3" });
+  });
+
+  it("round 2 with fewer in-goal findings than round 1 routes fix with trend closing", async () => {
+    write(PLAN, plan(2));
+    trendStatus([{ round: 1, findings: snaps(3) }]);
+    write(R1, report(...highs(1)));
+    const r = await merge(...args([R1], 2));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ route: "fix", trend: "closing", inGoalCounts: "3->1" });
+  });
+
+  it("no round-1 snapshot prints trend unknown and routes as before", async () => {
+    write(PLAN, plan(2));
+    // The run started, but no build-challenge row recorded a snapshot.
+    trendStatus([]);
+    write(R1, report(...highs(2)));
+    const r = await merge(...args([R1], 2));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ route: "fix", trend: "unknown" });
+    // A row whose snapshot is not an array reads the same.
+    trendStatus([{ round: 1, findings: null }]);
+    const again = await merge(...args([R1], 2));
+    expect(again.json).toMatchObject({ trend: "unknown" });
+  });
+
+  it("the trend drops accepted locations from both rounds' counts", async () => {
+    write(PLAN, plan(2));
+    trendStatus([{ round: 1, findings: [...snaps(2), snap("src/acc.ts:5")] }]);
+    write(
+      `${LOG}/build-decision-1-1.md`,
+      [
+        "Status: DECIDED",
+        "Question: CHALLENGE",
+        "",
+        "**Q1 — Wrong target in `src/acc.ts:5`:** known limit.",
+        "Decision: Accept — yes",
+        "",
+      ].join("\n"),
+    );
+    // Round 2 reports the accepted location again plus two others: counting the accepted entry
+    // in round 1 would read 3->2 (closing); dropped from both it reads 2->2.
+    write(R1, report(...highs(2), { sev: "HIGH", loc: "src/acc.ts:5" }));
+    const r = await merge(...args([R1], 2));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({
+      dropped: 1,
+      route: "pause",
+      trend: "stuck",
+      inGoalCounts: "2->2",
+    });
+  });
+
+  it("round 1 prints trend first-round and never pauses on it", async () => {
+    write(PLAN, plan(2));
+    write(R1, report(...highs(3)));
+    const r = await merge(...args([R1], 1));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ route: "fix", trend: "first-round" });
+  });
+
+  it("round 3 compares its in-goal count with the first recorded round", async () => {
+    write(PLAN, plan(2));
+    trendStatus(
+      [
+        { round: 1, findings: snaps(3) },
+        { round: 2, findings: snaps(1) },
+      ],
+      true,
+    );
+    write(R1, report(...highs(2)));
+    const r = await merge(...args([R1], 3));
+    expect(r.code).toBe(0);
+    // Against round 2 (1->2) this would read worse; against round 1 it is 3->2.
+    expect(r.json).toMatchObject({ route: "fix", trend: "closing", inGoalCounts: "3->2" });
+  });
+
+  it("re-running the round-2 merge on the same reports prints the same route and trend", async () => {
+    write(PLAN, plan(2));
+    trendStatus([{ round: 1, findings: snaps(2) }]);
+    write(R1, report(...highs(2)));
+    const first = await merge(...args([R1], 2));
+    expect(first.json).toMatchObject({ route: "pause", trend: "stuck", inGoalCounts: "2->2" });
+    const second = await merge(...args([R1], 2));
+    expect(second.code).toBe(0);
+    expect(second.json).toMatchObject({ route: "pause", trend: "stuck", inGoalCounts: "2->2" });
+    expect(second.json.appended).toBe(0);
+  });
+
+  it("a round-2 overflow merge prints trend and inGoalCounts", async () => {
+    write(PLAN, plan(11));
+    trendStatus([{ round: 1, findings: snaps(15) }]);
+    write(R1, report(...highs(13)));
+    const r = await merge(...args([R1], 2));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({
+      route: "pause",
+      overflow: 13,
+      appended: 0,
+      trend: "closing",
+      inGoalCounts: "15->13",
+    });
+  });
 });
 
 describe("bkit challenge gate", () => {
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index 6a4ab281e..6a97cc6b0 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -40,7 +40,9 @@ import {
   testTier,
 } from "./plan-blocks.js";
 import { readBkitConfig, type TaskCaps } from "../../shared/settings.js";
-import { grantCount } from "./counters.js";
+import { activeRunStart, grantCount, loopTrend, type LoopTrend } from "./counters.js";
+import { runStatusRows } from "./run-facts.js";
+import { readStatusEvents } from "./status.js";
 import { checkPlanText, planCaps, readTestFirst } from "./tests.js";
 import { ledgerRows } from "./workflows.js";
 
@@ -461,6 +463,89 @@ function planProblems(text: string, written: Written, added: number[], caps: Tas
   return problems;
 }
 
+/** One `challengeFindings` entry of a `build-challenge` `step-done` row. */
+export interface SnapshotFinding {
+  severity: Severity;
+  location: string;
+  title: string;
+  goal: "in" | "out";
+}
+
+/**
+ * The entries of a `challengeFindings` snapshot, or `undefined` when it is not an array of
+ * `{severity, location, title}` entries. An entry with no `goal` resolves as `findingGoal`
+ * does for its severity.
+ */
+export function snapshotFindings(value: unknown): SnapshotFinding[] | undefined {
+  if (!Array.isArray(value)) return undefined;
+  const out: SnapshotFinding[] = [];
+  for (const f of value as unknown[]) {
+    if (f === null || typeof f !== "object") return undefined;
+    const e = f as Record<string, unknown>;
+    if (
+      !SEVERITY_ORDER.includes(e.severity as Severity) ||
+      typeof e.location !== "string" ||
+      typeof e.title !== "string" ||
+      (e.goal !== undefined && e.goal !== "in" && e.goal !== "out")
+    )
+      return undefined;
+    const severity = e.severity as Severity;
+    out.push({
+      severity,
+      location: e.location,
+      title: e.title,
+      goal: e.goal ?? findingGoal({ severity }),
+    });
+  }
+  return out;
+}
+
+/** In-goal, non-`LOW` findings outside `accepted`: what the round trend counts. */
+const inGoalCount = (
+  findings: Array<{ severity: Severity; location: string; goal: "in" | "out" }>,
+  accepted: ReadonlySet<string>,
+): number =>
+  findings.filter((f) => f.goal === "in" && f.severity !== "LOW" && !accepted.has(f.location))
+    .length;
+
+/**
+ * The trend of the in-goal counts between the run's first recorded round (before `round`)
+ * and this merge: `first-round` at round 1, `unknown` when the first round left no snapshot.
+ */
+function roundTrend(
+  statusFile: string,
+  roundN: number,
+  now: number,
+  accepted: ReadonlySet<string>,
+  log: (m: string) => void,
+): { trend: LoopTrend; inGoalCounts?: string } {
+  if (roundN < 2) return { trend: "first-round" };
+  const start = activeRunStart(statusFile, "build");
+  if (start === undefined) {
+    log("challenge trend unknown: no build run in status.jsonl");
+    return { trend: "unknown" };
+  }
+  const first = runStatusRows(readStatusEvents(statusFile), "build", String(start.at))
+    .filter(
+      (r) =>
+        r.type === "step-done" &&
+        r.step === "build-challenge" &&
+        typeof r.round === "number" &&
+        r.round < roundN,
+    )
+    .sort((a, b) => Number(a.round) - Number(b.round))[0];
+  const snapshot = snapshotFindings(first?.challengeFindings);
+  if (snapshot === undefined) {
+    log("challenge trend unknown: no readable first-round challengeFindings snapshot");
+    return { trend: "unknown" };
+  }
+  const before = inGoalCount(snapshot, accepted);
+  return {
+    trend: loopTrend([{ failures: before }, { failures: now }], null),
+    inGoalCounts: `${before}->${now}`,
+  };
+}
+
 /** Stable identity shared by the challenge writer and its resolution reader. */
 export const lowDeferralKey = (fid: string, location: string): string =>
   `${fid}-challenge-low-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
@@ -672,6 +757,10 @@ export const challengeCommand: CommandSpec = {
           "`docs/deferrals.jsonl` `out-of-goal` rows this run wrote (one per out-of-goal CRITICAL / HIGH / MEDIUM finding not already deferred and not reported again as an open task)",
         unmarked: "findings that carried no **Goal:** mark; each was read as in goal",
         dropped: "findings at a location a Decision Pause accepted",
+        trend:
+          "first-round (round 1), closing, stuck, worse or unknown (no first-round snapshot): the in-goal count against the run's first recorded round, as `loopTrend` judges it; stuck or worse routes pause",
+        inGoalCounts:
+          "set from round 2 when the first round's snapshot was read: `{first}->{now}` in-goal CRITICAL / HIGH / MEDIUM findings, accepted locations dropped from both",
         plan: "the plan file the tasks are in (repo-relative as given)",
         round: "the round, as given",
         overflow: `set only when the in-goal findings would add more than 4 x \`bkit.workflows.tasks.maxPerGroup\` tasks: how many new CRITICAL / HIGH / MEDIUM findings the Decision Pause must choose from; the plan was not changed, the deferral rows were written`,
@@ -715,7 +804,8 @@ export const challengeCommand: CommandSpec = {
             throw new CommandError(EXIT_NO_REPORT, `--report ${r} does not exist`);
           return parseFindings(fs.readFileSync(abs(r), "utf-8"), r, ctx.cwd);
         });
-        const { findings, dropped } = mergeFindings(reports, acceptedLocations(logDir, ctx.cwd));
+        const acceptedAt = acceptedLocations(logDir, ctx.cwd);
+        const { findings, dropped } = mergeFindings(reports, acceptedAt);
         const unmarked = findings.filter((f) => f.goal === undefined).length;
         const low = findings.filter((f) => f.severity === "LOW");
         const notLow = findings
@@ -723,6 +813,14 @@ export const challengeCommand: CommandSpec = {
           .sort((a, b) => rank(a.severity) - rank(b.severity));
         const tasks = notLow.filter((f) => findingGoal(f) === "in");
         const outOfGoal = notLow.filter((f) => findingGoal(f) === "out");
+        const { trend, inGoalCounts } = roundTrend(
+          path.join(logDir, "status.jsonl"),
+          roundN,
+          tasks.length,
+          acceptedAt,
+          ctx.log,
+        );
+        const trendOut = { trend, ...(inGoalCounts ? { inGoalCounts } : {}) };
 
         const planAbs = abs(planArg);
         if (!fs.existsSync(planAbs))
@@ -772,6 +870,7 @@ export const challengeCommand: CommandSpec = {
             dropped,
             overflow: fresh.length,
             overflowLocations: fresh.map((f) => f.location).join(","),
+            ...trendOut,
             plan: rel(planAbs),
             round: roundN,
           });
@@ -814,7 +913,11 @@ export const challengeCommand: CommandSpec = {
 
         const running = [...fresh, ...open.map((x) => x.f)];
         const route =
-          fixTasks.length === 0 ? "none" : running.some((f) => !f.fixable) ? "pause" : "fix";
+          fixTasks.length === 0
+            ? "none"
+            : running.some((f) => !f.fixable) || trend === "stuck" || trend === "worse"
+              ? "pause"
+              : "fix";
         ctx.emit({
           route,
           fixTasks: fixTasks.join(","),
@@ -824,6 +927,7 @@ export const challengeCommand: CommandSpec = {
           outOfGoal: outRows,
           unmarked,
           dropped,
+          ...trendOut,
           plan: rel(planAbs),
           round: roundN,
         });
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 043559c3a..412b766d2 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -315,7 +315,10 @@ export type LoopTrend = "first-round" | "closing" | "stuck" | "worse" | "unknown
  * `closing` when it fell and the rounds changed code, `stuck` otherwise, and `unknown` when
  * the first or last round recorded no count.
  */
-export function loopTrend(rounds: Step[], codeChanged: boolean | null): LoopTrend {
+export function loopTrend(
+  rounds: Array<Pick<Step, "failures">>,
+  codeChanged: boolean | null,
+): LoopTrend {
   if (rounds.length < 2) return "first-round";
   const first = rounds[0]?.failures;
   const last = rounds.at(-1)?.failures;
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index b9fb74216..1acc40f55 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -1761,7 +1761,7 @@ describe("bkit steps finish", () => {
     const r = await run(cwd, args);
     expect(r.code).toBe(0);
     expect(r.json.row.challengeFindings).toEqual([
-      { severity: "CRITICAL", location: "a.ts:10", title: "Handle missing value." },
+      { severity: "CRITICAL", location: "a.ts:10", title: "Handle missing value.", goal: "in" },
     ]);
     write(
       cwd,
@@ -1771,6 +1771,59 @@ describe("bkit steps finish", () => {
     const events = fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8");
     expect(events).toContain('"location":"a.ts:10"');
     expect(events).toContain('"severity":"CRITICAL"');
+    expect(events).toContain('"goal":"in"');
+  });
+
+  it("records each challenge finding's goal in the step row's snapshot", async () => {
+    const cwd = repo();
+    /** `mark` is the whole ` · **Goal:** x` tail, or empty for a finding with no mark. */
+    const block = (n: number, sev: string, loc: string, mark: string) => [
+      `<!-- bkit:task ${n} start -->`,
+      `- [ ] **TASK ${n}:** Finding ${n}.`,
+      `  **Severity:** ${sev} · **Fixable:** true · **Location:** \`${loc}\`${mark}`,
+      `  - **DONE WHEN:** finding ${n} is gone.`,
+      "  - **TEST FIRST:**",
+      `    - \`a.test.ts\` \`finding ${n}\` fails on the bug`,
+      `<!-- bkit:task ${n} end -->`,
+    ];
+    write(
+      cwd,
+      "logs/challenge.md",
+      [
+        "Verdict: CONCERNS",
+        "Failures: 0",
+        "<!-- verdict:end -->",
+        "## Findings Log",
+        ...block(1, "MEDIUM", "a.ts:10", " · **Goal:** out"),
+        ...block(2, "MEDIUM", "b.ts:20", " · **Goal:** unnamed-attacker"),
+        ...block(3, "HIGH", "c.ts:30", " · **Goal:** unnamed-attacker"),
+        ...block(4, "MEDIUM", "d.ts:40", " · **Goal:** in"),
+        ...block(5, "MEDIUM", "e.ts:50", ""),
+      ].join("\n"),
+    );
+    const r = await run(cwd, [
+      ...FINISH,
+      "--step=build-challenge",
+      "--attempt=1",
+      "--field=round=1",
+      "--agent=bkit-build-challenge-1",
+      "--artifact=logs/challenge.md",
+      "--commit=none",
+    ]);
+    expect(r.code).toBe(0);
+    const goals = Object.fromEntries(
+      (r.json.row.challengeFindings as Array<{ location: string; goal: string }>).map((f) => [
+        f.location,
+        f.goal,
+      ]),
+    );
+    expect(goals).toEqual({
+      "a.ts:10": "out",
+      "b.ts:20": "out",
+      "c.ts:30": "in",
+      "d.ts:40": "in",
+      "e.ts:50": "in",
+    });
   });
 
   it("steps finish refuses route=continue that decisions skip would refuse", async () => {
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 2d387c31a..e14e19c32 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -49,7 +49,7 @@ import type { AskPoint } from "../../shared/settings.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
 import { skipProblem } from "./open-decision.js";
-import { mergeFindings, parseFindings, reportSection } from "./challenge.js";
+import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
 import {
@@ -1866,7 +1866,12 @@ async function finish(ctx: RunContext): Promise<number> {
             parseFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd),
           ),
         new Set(),
-      ).findings.map(({ severity, location, title }) => ({ severity, location, title }));
+      ).findings.map((f) => ({
+        severity: f.severity,
+        location: f.location,
+        title: f.title,
+        goal: findingGoal(f),
+      }));
     } catch (error) {
       extras.challengeFindings = null;
       ctx.log(
diff --git a/.bkit/core/engine/commands/workflow/summary-findings.test.ts b/.bkit/core/engine/commands/workflow/summary-findings.test.ts
index 39b61687d..8087c2510 100644
--- a/.bkit/core/engine/commands/workflow/summary-findings.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary-findings.test.ts
@@ -1,4 +1,5 @@
 import { describe, expect, it } from "vitest";
+import { outOfGoalDeferralKey } from "./challenge";
 import { challengeResolution, taskVerified } from "./summary-findings";
 import { parsePlanBlocks } from "./plan-blocks";
 import type { SummaryInput } from "./summary";
@@ -82,4 +83,82 @@ describe("challenge resolution evidence", () => {
       challengeResolution(input(), { ...finding, challengeFindings: [{}] }, 0, [task]),
     ).toBeUndefined();
   });
+
+  it("labels an out-of-goal finding as deferred, not unresolved", () => {
+    const location = "src/odd.ts:7";
+    // No snapshot on the row: the finding is read again from the report, whose mark says out.
+    const report = [
+      "Verdict: CONCERNS",
+      "Failures: 0",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "## Findings Log",
+      "",
+      "<!-- bkit:task 1 start -->",
+      "- [ ] **TASK 1:** Odd retry path",
+      `  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** \`${location}\` · **Goal:** out`,
+      "  - **DONE WHEN:** the retry stops after three tries",
+      "  - **TEST FIRST:**",
+      "    - `src/odd.test.ts` `stops retrying` fails on the endless retry",
+      "<!-- bkit:task 1 end -->",
+      "",
+    ].join("\n");
+    const { challengeFindings: _snapshot, ...noSnapshot } = finding;
+    const row = { ...noSnapshot, verdict: "CONCERNS" };
+    const deferral = {
+      key: outOfGoalDeferralKey("summary-findings", location),
+      source: location,
+      status: "OPEN",
+      reason: "out-of-goal",
+      severity: "MEDIUM",
+      by: { workflow: "build", step: "build-challenge" },
+    };
+    const resolved = challengeResolution(
+      input({
+        rows: [row],
+        deferrals: [deferral],
+        read: () => report,
+      }),
+      row,
+      0,
+      [],
+    );
+    expect(resolved?.failures).toEqual([]);
+    expect(resolved?.resolved).toEqual([]);
+    expect(resolved?.concerns).toEqual([
+      `build-challenge round 1: MEDIUM ${location}, out of goal — deferred`,
+    ]);
+  });
+
+  it("resolves an out-of-goal finding whose deferral row is closed", () => {
+    const location = "src/odd.ts:7";
+    const row = {
+      ...finding,
+      verdict: "CONCERNS",
+      challengeFindings: [{ severity: "MEDIUM", location, title: "Odd retry path", goal: "out" }],
+    };
+    const resolved = challengeResolution(
+      input({
+        rows: [row],
+        deferrals: [
+          {
+            key: outOfGoalDeferralKey("summary-findings", location),
+            source: location,
+            status: "CLOSED",
+            reason: "out-of-goal",
+            severity: "MEDIUM",
+          },
+        ],
+      }),
+      row,
+      0,
+      [],
+    );
+    expect(resolved?.concerns).toEqual([]);
+    expect(resolved?.failures).toEqual([]);
+    expect(resolved?.resolved).toEqual([
+      `build-challenge round 1: MEDIUM ${location}, resolved by closed deferral`,
+    ]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/summary-findings.ts b/.bkit/core/engine/commands/workflow/summary-findings.ts
index 42d108de0..19fd43d5c 100644
--- a/.bkit/core/engine/commands/workflow/summary-findings.ts
+++ b/.bkit/core/engine/commands/workflow/summary-findings.ts
@@ -3,6 +3,9 @@ import {
   mergeFindings,
   normalizeLocation,
   lowDeferralKey,
+  outOfGoalDeferralKey,
+  findingGoal,
+  snapshotFindings,
   type Finding,
 } from "./challenge.js";
 import type { PlanTaskBlock } from "./plan-blocks.js";
@@ -100,21 +103,10 @@ export function challengeResolution(
       concerns: [],
     };
   }
-  let findings: Pick<Finding, "severity" | "location" | "title">[];
+  let findings: Array<Pick<Finding, "severity" | "location" | "title"> & { goal: "in" | "out" }>;
   if (row.challengeFindings !== undefined) {
-    const snapshot = row.challengeFindings;
-    if (
-      !Array.isArray(snapshot) ||
-      !snapshot.every(
-        (f): f is Pick<Finding, "severity" | "location" | "title"> =>
-          f !== null &&
-          typeof f === "object" &&
-          ["CRITICAL", "HIGH", "MEDIUM", "LOW"].includes(String(f.severity)) &&
-          typeof f.location === "string" &&
-          typeof f.title === "string",
-      )
-    )
-      return undefined;
+    const snapshot = snapshotFindings(row.challengeFindings);
+    if (snapshot === undefined) return undefined;
     findings = snapshot;
   } else {
     const reports = paths.map((p) => input.read(p));
@@ -123,7 +115,7 @@ export function challengeResolution(
       findings = mergeFindings(
         reports.map((t, i) => parseFindings(t!, paths[i]!, input.root ?? process.cwd())),
         new Set(),
-      ).findings;
+      ).findings.map((f) => ({ ...f, goal: findingGoal(f) }));
     } catch (error) {
       return {
         resolved: [],
@@ -156,17 +148,25 @@ export function challengeResolution(
           ),
       ),
     );
-    const closed =
-      f.severity === "LOW" &&
+    const outOfGoal = f.severity !== "LOW" && f.goal === "out";
+    const deferralKey =
+      f.severity === "LOW"
+        ? lowDeferralKey(input.fid, f.location)
+        : outOfGoal
+          ? outOfGoalDeferralKey(input.fid, f.location)
+          : undefined;
+    const rowFor = (status: string) =>
+      deferralKey !== undefined &&
       input.deferrals.some(
         (d) =>
-          d.status === "CLOSED" &&
-          d.key === lowDeferralKey(input.fid, f.location) &&
+          d.status === status &&
+          d.key === deferralKey &&
           typeof d.source === "string" &&
           normalizeLocation(d.source, input.root ?? process.cwd()) === f.location,
       );
     if (accepted) result.concerns.push(`${label}, accepted limitation`);
-    else if (closed) result.resolved.push(`${label}, resolved by closed deferral`);
+    else if (rowFor("CLOSED")) result.resolved.push(`${label}, resolved by closed deferral`);
+    else if (outOfGoal && rowFor("OPEN")) result.concerns.push(`${label}, out of goal — deferred`);
     else if (matches.length === 1 && taskVerified(input, matches[0]!, index))
       result.resolved.push(
         `${label}, resolved by build-plan-verify (group ${matches[0]!.group}, task ${matches[0]!.task})`,
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 34c3e284e..d88bb6cce 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -1497,6 +1497,52 @@ describe("buildSummary", () => {
     expect(large.markdown).not.toContain("challenge-1 skipped");
   });
 
+  it("the Challenge section lists out-of-goal deferrals apart from LOW ones", () => {
+    const by = { workflow: "build", step: "build-challenge" };
+    const s = buildSummary(
+      input({
+        deferrals: [
+          {
+            key: "682-summary-verb-challenge-low-src-c-ts-1",
+            reason: "low-severity",
+            severity: "LOW",
+            status: "OPEN",
+            description: "Minor naming slip",
+            by,
+          },
+          {
+            key: "682-summary-verb-challenge-out-of-goal-src-a-ts-10",
+            reason: "out-of-goal",
+            severity: "MEDIUM",
+            status: "OPEN",
+            description: "Odd retry path",
+            by,
+          },
+          {
+            key: "682-summary-verb-challenge-out-of-goal-src-b-ts-4",
+            reason: "out-of-goal",
+            severity: "HIGH",
+            status: "CLOSED",
+            description: "Unnamed attacker path",
+            by,
+          },
+        ],
+      }),
+    );
+    const section = s.markdown.split("## Challenge")[1]!.split("\n## ")[0]!;
+    expect(section).toContain(
+      "- LOW, deferred: 682-summary-verb-challenge-low-src-c-ts-1 — Minor naming slip",
+    );
+    expect(section).toContain(
+      "- Out of goal, MEDIUM, deferred: 682-summary-verb-challenge-out-of-goal-src-a-ts-10 — Odd retry path",
+    );
+    expect(section).toContain(
+      "- Out of goal, HIGH, closed: 682-summary-verb-challenge-out-of-goal-src-b-ts-4 — Unnamed attacker path",
+    );
+    expect(section).not.toContain("LOW, deferred: 682-summary-verb-challenge-out-of-goal");
+    expect(section).not.toContain("LOW, closed: 682-summary-verb-challenge-out-of-goal");
+  });
+
   it("debug with Reproduced: NO recommends a repro re-run, not FAIL", () => {
     const s = buildSummary(
       input({
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index a86a58e86..60d25d080 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -944,10 +944,12 @@ export function buildSummary(input: SummaryInput): Summary {
       out.push(
         `- Task ${t.task} — ${SEVERITY.exec(t.text)![1]} — ${t.done ? "ticked" : "not ticked"} (\`${t.path}\`)`,
       );
-    for (const r of low)
-      out.push(
-        `- LOW, ${r.status === "CLOSED" ? "closed" : "deferred"}: ${String(r.key ?? "")} — ${String(r.description ?? "")}`,
-      );
+    for (const r of low) {
+      const state = r.status === "CLOSED" ? "closed" : "deferred";
+      const label =
+        r.reason === "out-of-goal" ? `Out of goal, ${String(r.severity ?? "?")}` : "LOW";
+      out.push(`- ${label}, ${state}: ${String(r.key ?? "")} — ${String(r.description ?? "")}`);
+    }
   }
 
   if (workflow === "build" || workflow === "debug") {
diff --git a/.bkit/version b/.bkit/version
index 12270c71c..2fa0655c1 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "26042d5d76f67e1c45e50c2c82e66470b9754119952a5432c160cb237bac2f0d",
     ".bkit/prompts.md": "fac74cadf0adc5584c3d80c6b78e593954518342c63c4fe62c17e0c4d65a3af8",
     ".bkit/trackers.md": "47da4abb74b734f1d8ebec4087cb02da1bc91246b35f74f37db68494948458ba",
-    ".bkit/workflows.md": "bbcf8d4cc4e61acc75732f66aa9c1ab2dfe7290ecd90b5de55d369a4e354a976",
+    ".bkit/workflows.md": "2b515269efeeac559f0ec1999de69d8046e364b3127f625606cc1be1401473c5",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "7d10eec310a97648f5756de344e3dd2afa3176bf19f28d2570f46d6badeb34ae",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index d3200d738..9b617ff84 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -537,11 +537,11 @@ Each step posts its own fenced section as a fresh comment.
 | Failed group verification, group gate or holistic gate | A later passing holistic verification (verify) or a later passing Step 12 run (group gate, holistic gate), with 0 failures. |
 | Failed group execution, verification or gap remediation before a verify pause | The pause's decision file answers every item, and each `Fix now` item's `fixTask` names a task that is ticked and covered by a passing verification in its own group after the pause. A pause whose items are all `Accept` needs no fix task. FAIL rows only: remediation warnings and the accepted items stay concerns. An unanswered item, a missing or wrong `fixTask`, or an unticked or unverified fix task keeps the FAIL. |
 | Failed diagnose or test-fix step (build Steps 13 and 14, debug Steps 6 and 7) | A later passing test run in the same run with 0 failures on the same scope as the run the step followed clears a failed test fix. A failed build diagnose step (build Step 13) it answers is reported as a concern (`{step} FAIL, tests passed since ({run})`), not cleared, so the verdict is CONCERNS. A scope that differs or is missing keeps the FAIL. A failed debug diagnose step (debug Step 6) or soak step (debug Step 8) is not cleared by a later pass. The failed run stays listed under `## Tests` and `Assessment History`, and the flake behind it is not a concern. |
-| Build challenge finding | A completed plan task with matching location, severity and challenge round, covered by a later passing verification's `Tasks` list for that group. An accepted finding remains a concern; a LOW finding's closed deferral resolves it. |
+| Build challenge finding | A completed plan task with matching location, severity and challenge round, covered by a later passing verification's `Tasks` list for that group. An accepted finding remains a concern; a closed deferral resolves a LOW finding or an out-of-goal finding, and an open out-of-goal deferral leaves it a concern labelled "out of goal — deferred". |
 | Plan currency | Later passing verification covers every task in the plan. A passing unrelated group does not resolve it. |
 | Deferral | The latest ledger row for that key determines whether it remains open, including a closure written by another workflow. |
 
-**History:** Original step verdicts stay in `status.jsonl` and the summary's `Assessment History`. `Resolved Findings` records the evidence that cleared them; `Reassessed Findings` records partial resolutions. A challenge's `steps finish` row stores `challengeFindings` as `{severity, location, title}` entries, deduplicated by location, before another round can overwrite its report. A malformed report stores `null` and reports the missing evidence; the challenge merge retains its existing correction path. For older rows without that snapshot, a reused report can clear an earlier round only when a later passing challenge covers the same reports and every retained task from the earlier round has passing verification. Current action items use the latest `DONE` or `BLOCKED` entry for each numbered task or remediation step; the original log stays intact.
+**History:** Original step verdicts stay in `status.jsonl` and the summary's `Assessment History`. `Resolved Findings` records the evidence that cleared them; `Reassessed Findings` records partial resolutions. A challenge's `steps finish` row stores `challengeFindings` as `{severity, location, title, goal}` entries, deduplicated by location, before another round can overwrite its report. A malformed report stores `null` and reports the missing evidence; the challenge merge retains its existing correction path. For older rows without that snapshot, a reused report can clear an earlier round only when a later passing challenge covers the same reports and every retained task from the earlier round has passing verification. Current action items use the latest `DONE` or `BLOCKED` entry for each numbered task or remediation step; the original log stays intact.
 
 ```comment
 ###### bkit:generated
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index a41fc7e11..2adaceced 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -30,7 +30,9 @@ import { decisionItems } from "./open-decision.js";
 import { EXIT_ROW_REFUSED, EXIT_STAGE, appendLedgerRows } from "./ledgers.js";
 import { challengeGroupTitle, derivedTestMatrix, nextFence, parsePlanBlocks, spansOf, testTier, } from "./plan-blocks.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { grantCount } from "./counters.js";
+import { activeRunStart, grantCount, loopTrend } from "./counters.js";
+import { runStatusRows } from "./run-facts.js";
+import { readStatusEvents } from "./status.js";
 import { checkPlanText, planCaps, readTestFirst } from "./tests.js";
 import { ledgerRows } from "./workflows.js";
 /**
@@ -363,6 +365,66 @@ function planProblems(text, written, added, caps) {
     }
     return problems;
 }
+/**
+ * The entries of a `challengeFindings` snapshot, or `undefined` when it is not an array of
+ * `{severity, location, title}` entries. An entry with no `goal` resolves as `findingGoal`
+ * does for its severity.
+ */
+export function snapshotFindings(value) {
+    if (!Array.isArray(value))
+        return undefined;
+    const out = [];
+    for (const f of value) {
+        if (f === null || typeof f !== "object")
+            return undefined;
+        const e = f;
+        if (!SEVERITY_ORDER.includes(e.severity) ||
+            typeof e.location !== "string" ||
+            typeof e.title !== "string" ||
+            (e.goal !== undefined && e.goal !== "in" && e.goal !== "out"))
+            return undefined;
+        const severity = e.severity;
+        out.push({
+            severity,
+            location: e.location,
+            title: e.title,
+            goal: e.goal ?? findingGoal({ severity }),
+        });
+    }
+    return out;
+}
+/** In-goal, non-`LOW` findings outside `accepted`: what the round trend counts. */
+const inGoalCount = (findings, accepted) => findings.filter((f) => f.goal === "in" && f.severity !== "LOW" && !accepted.has(f.location))
+    .length;
+/**
+ * The trend of the in-goal counts between the run's first recorded round (before `round`)
+ * and this merge: `first-round` at round 1, `unknown` when the first round left no snapshot.
+ */
+function roundTrend(statusFile, roundN, now, accepted, log) {
+    if (roundN < 2)
+        return { trend: "first-round" };
+    const start = activeRunStart(statusFile, "build");
+    if (start === undefined) {
+        log("challenge trend unknown: no build run in status.jsonl");
+        return { trend: "unknown" };
+    }
+    const first = runStatusRows(readStatusEvents(statusFile), "build", String(start.at))
+        .filter((r) => r.type === "step-done" &&
+        r.step === "build-challenge" &&
+        typeof r.round === "number" &&
+        r.round < roundN)
+        .sort((a, b) => Number(a.round) - Number(b.round))[0];
+    const snapshot = snapshotFindings(first?.challengeFindings);
+    if (snapshot === undefined) {
+        log("challenge trend unknown: no readable first-round challengeFindings snapshot");
+        return { trend: "unknown" };
+    }
+    const before = inGoalCount(snapshot, accepted);
+    return {
+        trend: loopTrend([{ failures: before }, { failures: now }], null),
+        inGoalCounts: `${before}->${now}`,
+    };
+}
 /** Stable identity shared by the challenge writer and its resolution reader. */
 export const lowDeferralKey = (fid, location) => `${fid}-challenge-low-${location.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.toLowerCase();
 /** Stable identity of an out-of-goal finding's deferral row. */
@@ -536,6 +598,8 @@ export const challengeCommand = {
                 outOfGoal: "`docs/deferrals.jsonl` `out-of-goal` rows this run wrote (one per out-of-goal CRITICAL / HIGH / MEDIUM finding not already deferred and not reported again as an open task)",
                 unmarked: "findings that carried no **Goal:** mark; each was read as in goal",
                 dropped: "findings at a location a Decision Pause accepted",
+                trend: "first-round (round 1), closing, stuck, worse or unknown (no first-round snapshot): the in-goal count against the run's first recorded round, as `loopTrend` judges it; stuck or worse routes pause",
+                inGoalCounts: "set from round 2 when the first round's snapshot was read: `{first}->{now}` in-goal CRITICAL / HIGH / MEDIUM findings, accepted locations dropped from both",
                 plan: "the plan file the tasks are in (repo-relative as given)",
                 round: "the round, as given",
                 overflow: `set only when the in-goal findings would add more than 4 x \`bkit.workflows.tasks.maxPerGroup\` tasks: how many new CRITICAL / HIGH / MEDIUM findings the Decision Pause must choose from; the plan was not changed, the deferral rows were written`,
@@ -568,7 +632,8 @@ export const challengeCommand = {
                         throw new CommandError(EXIT_NO_REPORT, `--report ${r} does not exist`);
                     return parseFindings(fs.readFileSync(abs(r), "utf-8"), r, ctx.cwd);
                 });
-                const { findings, dropped } = mergeFindings(reports, acceptedLocations(logDir, ctx.cwd));
+                const acceptedAt = acceptedLocations(logDir, ctx.cwd);
+                const { findings, dropped } = mergeFindings(reports, acceptedAt);
                 const unmarked = findings.filter((f) => f.goal === undefined).length;
                 const low = findings.filter((f) => f.severity === "LOW");
                 const notLow = findings
@@ -576,6 +641,8 @@ export const challengeCommand = {
                     .sort((a, b) => rank(a.severity) - rank(b.severity));
                 const tasks = notLow.filter((f) => findingGoal(f) === "in");
                 const outOfGoal = notLow.filter((f) => findingGoal(f) === "out");
+                const { trend, inGoalCounts } = roundTrend(path.join(logDir, "status.jsonl"), roundN, tasks.length, acceptedAt, ctx.log);
+                const trendOut = { trend, ...(inGoalCounts ? { inGoalCounts } : {}) };
                 const planAbs = abs(planArg);
                 if (!fs.existsSync(planAbs))
                     throw new CommandError(EXIT.USAGE, `--plan ${planArg} does not exist`);
@@ -625,6 +692,7 @@ export const challengeCommand = {
                         dropped,
                         overflow: fresh.length,
                         overflowLocations: fresh.map((f) => f.location).join(","),
+                        ...trendOut,
                         plan: rel(planAbs),
                         round: roundN,
                     });
@@ -655,7 +723,11 @@ export const challengeCommand = {
                 if (after !== before)
                     writeAtomic(planAbs, after);
                 const running = [...fresh, ...open.map((x) => x.f)];
-                const route = fixTasks.length === 0 ? "none" : running.some((f) => !f.fixable) ? "pause" : "fix";
+                const route = fixTasks.length === 0
+                    ? "none"
+                    : running.some((f) => !f.fixable) || trend === "stuck" || trend === "worse"
+                        ? "pause"
+                        : "fix";
                 ctx.emit({
                     route,
                     fixTasks: fixTasks.join(","),
@@ -665,6 +737,7 @@ export const challengeCommand = {
                     outOfGoal: outRows,
                     unmarked,
                     dropped,
+                    ...trendOut,
                     plan: rel(planAbs),
                     round: roundN,
                 });
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 703aa1135..dc0308dda 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -24,7 +24,7 @@ import { activeRunStart, savedPointLimit } from "./counters.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
 import { skipProblem } from "./open-decision.js";
-import { mergeFindings, parseFindings, reportSection } from "./challenge.js";
+import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
 import { EXIT_FOREIGN_PATH, activeRecord, ownPathCommit, ownSet, } from "./ledgers.js";
@@ -1511,7 +1511,12 @@ async function finish(ctx) {
         try {
             extras.challengeFindings = mergeFindings(artifacts
                 .filter((a) => !isUrl(a))
-                .map((a) => parseFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd)), new Set()).findings.map(({ severity, location, title }) => ({ severity, location, title }));
+                .map((a) => parseFindings(fs.readFileSync(path.resolve(ctx.cwd, a), "utf-8"), a, ctx.cwd)), new Set()).findings.map((f) => ({
+                severity: f.severity,
+                location: f.location,
+                title: f.title,
+                goal: findingGoal(f),
+            }));
         }
         catch (error) {
             extras.challengeFindings = null;
diff --git a/dist/commands/workflow/summary-findings.js b/dist/commands/workflow/summary-findings.js
index d4993e51e..3f6ccc8eb 100644
--- a/dist/commands/workflow/summary-findings.js
+++ b/dist/commands/workflow/summary-findings.js
@@ -1,4 +1,4 @@
-import { parseFindings, mergeFindings, normalizeLocation, lowDeferralKey, } from "./challenge.js";
+import { parseFindings, mergeFindings, normalizeLocation, lowDeferralKey, outOfGoalDeferralKey, findingGoal, snapshotFindings, } from "./challenge.js";
 import { decisionItems } from "./open-decision.js";
 const artifacts = (row) => Array.isArray(row.artifacts)
     ? row.artifacts.filter((p) => typeof p === "string")
@@ -58,13 +58,8 @@ export function challengeResolution(input, row, index, tasks) {
     }
     let findings;
     if (row.challengeFindings !== undefined) {
-        const snapshot = row.challengeFindings;
-        if (!Array.isArray(snapshot) ||
-            !snapshot.every((f) => f !== null &&
-                typeof f === "object" &&
-                ["CRITICAL", "HIGH", "MEDIUM", "LOW"].includes(String(f.severity)) &&
-                typeof f.location === "string" &&
-                typeof f.title === "string"))
+        const snapshot = snapshotFindings(row.challengeFindings);
+        if (snapshot === undefined)
             return undefined;
         findings = snapshot;
     }
@@ -73,7 +68,7 @@ export function challengeResolution(input, row, index, tasks) {
         if (reports.some((t) => t === null))
             return undefined;
         try {
-            findings = mergeFindings(reports.map((t, i) => parseFindings(t, paths[i], input.root ?? process.cwd())), new Set()).findings;
+            findings = mergeFindings(reports.map((t, i) => parseFindings(t, paths[i], input.root ?? process.cwd())), new Set()).findings.map((f) => ({ ...f, goal: findingGoal(f) }));
         }
         catch (error) {
             return {
@@ -99,15 +94,23 @@ export function challengeResolution(input, row, index, tasks) {
         const label = `build-challenge round ${round}: ${f.severity} ${f.location}`;
         const accepted = input.decisionFiles.some((p) => decisionItems(input.read, p).some((item) => /^Accept\b/.test(item.decision ?? "") &&
             [...item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)].some((m) => normalizeLocation(m[0], input.root ?? process.cwd()) === f.location)));
-        const closed = f.severity === "LOW" &&
-            input.deferrals.some((d) => d.status === "CLOSED" &&
-                d.key === lowDeferralKey(input.fid, f.location) &&
+        const outOfGoal = f.severity !== "LOW" && f.goal === "out";
+        const deferralKey = f.severity === "LOW"
+            ? lowDeferralKey(input.fid, f.location)
+            : outOfGoal
+                ? outOfGoalDeferralKey(input.fid, f.location)
+                : undefined;
+        const rowFor = (status) => deferralKey !== undefined &&
+            input.deferrals.some((d) => d.status === status &&
+                d.key === deferralKey &&
                 typeof d.source === "string" &&
                 normalizeLocation(d.source, input.root ?? process.cwd()) === f.location);
         if (accepted)
             result.concerns.push(`${label}, accepted limitation`);
-        else if (closed)
+        else if (rowFor("CLOSED"))
             result.resolved.push(`${label}, resolved by closed deferral`);
+        else if (outOfGoal && rowFor("OPEN"))
+            result.concerns.push(`${label}, out of goal — deferred`);
         else if (matches.length === 1 && taskVerified(input, matches[0], index))
             result.resolved.push(`${label}, resolved by build-plan-verify (group ${matches[0].group}, task ${matches[0].task})`);
         else
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index f1ad0d4e1..89b912b70 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -759,8 +759,11 @@ export function buildSummary(input) {
             out.push("None");
         for (const t of appended)
             out.push(`- Task ${t.task} — ${SEVERITY.exec(t.text)[1]} — ${t.done ? "ticked" : "not ticked"} (\`${t.path}\`)`);
-        for (const r of low)
-            out.push(`- LOW, ${r.status === "CLOSED" ? "closed" : "deferred"}: ${String(r.key ?? "")} — ${String(r.description ?? "")}`);
+        for (const r of low) {
+            const state = r.status === "CLOSED" ? "closed" : "deferred";
+            const label = r.reason === "out-of-goal" ? `Out of goal, ${String(r.severity ?? "?")}` : "LOW";
+            out.push(`- ${label}, ${state}: ${String(r.key ?? "")} — ${String(r.description ?? "")}`);
+        }
     }
     if (workflow === "build" || workflow === "debug") {
         const runs = groups.filter((g) => RUN_TESTS.has(g.step)).flatMap((g) => g.rows);
diff --git a/docs/testing.md b/docs/testing.md
index 680303d4d..2d6f46d01 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -975,8 +975,8 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/open-decision.test.ts` | Unit | The decision-file readers: `decisionHeader` reads the header block only, `parseDecisionItems` each item's number, title and answer, `optionAnswer` a letter reply; one reader folds a decision file's `decision-counts` and `decision-answer` rows (the row appended last for a question wins, computed `Status`; a file with no readable question reads `OPEN` with `questions` 0); `openDecision` skips a file `unwrittenPause` reads as never written (`questions` 0, no `decision-counts` row names it, and its `Question` is not `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN`) (an old file with questions stays), so a lower open pause is found as if the file were absent; `gateRerun` true only for an open red-gate pause whose one undecided question is the loop question; `skipProblem` null when all five conditions hold, else the first failing fact |
 | `commands/workflow/loops.test.ts` | Unit | The build fix loops: `loopGateStep` per group for a grouped loop, `fixTestStep` for each fix step (the gate, else the check; debug's diagnose gives `debug-run-tests`), `gatedCheckStep` only for a loop with a gate |
 | `commands/workflow/plan-blocks.test.ts` | Unit (no file-system access) | `parsePlanBlocks`: group and task order, one `TEST FIRST` test per sub-bullet, `DEPENDS ON` bare numbers, CRLF plans read like LF, markers inside a fence ignored, a fence line with an info string, an unclosed fence, the file-only form, a repeated field keeping the first, task-like text outside a block, TASK 0 and GROUP 0, duplicate task numbers, mismatched markers; `reuseInventory`, `outOfScope` and `derivedTestMatrix` read the table under their own heading, never a later section's. |
-| `commands/workflow/challenge.integration.test.ts` | Integration (real `runCommand` with `COMMANDS`, temporary git checkout) | `bkit challenge merge` appends an `out-of-goal` deferral row to `docs/deferrals.jsonl`; the real ledger check accepts it and `ledgers triage` reports it `Exempt`. |
-| `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, dedupe by `path:line`, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
+| `commands/workflow/challenge.integration.test.ts` | Integration (real `runCommand` with `COMMANDS`, temporary git checkout) | `bkit challenge merge` appends an `out-of-goal` deferral row to `docs/deferrals.jsonl`; the real ledger check accepts it and `ledgers triage` reports it `Exempt`. Two `steps finish` rows drive the round-2 merge to `pause` on a `stuck` trend. |
+| `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, dedupe by `path:line`, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), the round trend (`stuck` / `worse` → `pause`, `closing` → `fix`, `first-round`, `unknown`, accepted locations dropped, round 3 against the first recorded round, overflow merges), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
 | `commands/workflow/locks.test.ts` | Unit (boundary: real temp git repo + linked worktree) | `bkit locks acquire / release`: month bucket (existing, UTC new, split refused); live vs reclaimable holder (a step in the last 30 minutes is live and refused with exit 8 and `heldBy`, a taken lock prints `heldBy` null; an idle, finished or log-less holder is reclaimed whatever the lock file's age; worktree copy first); ship's lock in the main checkout from its worktree; only the workflow kind; release by token, never another owner's; `acquire` prints `route` `go` with an empty `message` when it takes the lock, `route` `stop` with a `message` naming the holder on a live one, and nothing on stdout when the month bucket is split. |
 | `commands/workflow/workflows.test.ts` | Unit (boundary: real temp git repos + bare remote) | `bkit workflows start / fail / handover / close / promote / links`: run opened vs resumed (a run still resumes after another workflow's run), `--lock-held`, `lastDoneStep` and, as `openDecision` with its `status` and `sourceChanged` (the `Source changed` header) on a resume, the run's own `OPEN` decision or a `DECIDED` / `ASSUMED` one that no `build-decision` row names; failed row, own-lock release, rebase or merge abort only when in progress, sentinel clearing, `handoverNeeded` (incl. debug `SOAK`), nothing changed without `--token` (empty values count as absent), labels, failure comment from `--error-file`; handover `--push` (the record committed and pushed on the feature branch with or without a handover, open PR → 9 with no link, pushed → linked comment, the named worktree committed in, and from `dev` only the logs and ledgers landed through a throwaway checkout with the checkout's code untouched, then the landed copies handed back so local `dev` fast-forwards onto them while a staged ledger stays and is named, a refusal → 10 with the record kept) and ship `--flush` (one FAILED commit landed on `dev` from a throwaway checkout with the main checkout untouched, nothing-to-commit, the named worktree's logs carried, a refused flush published through a `ship-failed/{FID}` PR, also when an earlier attempt left that branch (merged into the new record, its open PR reused; a leftover tip refused, its paths named JSON-quoted, when it changes code or another feature's log folder, deletes ledger rows or turns a ledger binary, adds a path that differs from another path on `dev` or on the tip only in letter case or Unicode normal form, or names a log file outside `[A-Za-z0-9._-]`; a shared-ledger line the tip adds lands only when the same ledger in the run's checkout holds it byte for byte, so a blank line or a forged row is left out while the rest of the tip merges), an unmerged flush's handover link at the pushed commit, exit 10 only when the PR path fails too); ship `close --flush` (one DONE commit on `dev` carrying the book, a refused close published through a `ship-close/{FID}` PR that reuses an open one, then the owned worktree and branch removed; an unowned worktree and its branch left in place); compliance rows before counter + outcome rows, one `run.parentSha` on all three, a `build-plan-convert` row → `plan.source` `converted` with groups, plan tasks counted from task headings, unwritable stats never failing the close, ship size + coverage, artifact links, `--message` commit with the exact-match auto-route marker and `--verbose-ci-local`, `--record-step`, `--outbox` + `--number` comment; promote (`--resolve`, exit 12, archive of a changed canonical, anchor from the base commit, bkit release and outdated warning in the anchor, the plan copied alone, a stray `{FID}-plan-N.md` neither copied nor archived); links (comment, branch name in URLs); `close --ending=held --publish=false` writing `ending: held` and `publish: false` on the `workflow-done` row (default `done`, an unknown ending refused) and passing `publish` into the summary; `handover` prints `route` `stop` on every exit it reaches (0, 9 with ship's push skipped on an open PR, 10, 11, `--ref`) and the not-pushed line as `message` on each non-zero one; the run's summary counts an assumed item once; the error and stderr files a failure commits have tokens, home paths and database passwords scrubbed; an `--error-file` / `--stderr-file` that is outside the run's log folder (a symbolic link followed; a linked worktree outside the main checkout counts as the run's), another log-folder file, a directory, a FIFO, a second hard link or a file it cannot rewrite is skipped before any write, named in `refusedFiles` and on the comment's Error line with the reason, and the failure is still recorded. |
 | `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktree.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
