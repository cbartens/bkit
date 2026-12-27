// commands/analysis.test.ts — Unit tests for the analysis CLI:
//   - size↔outcome regression + dispatch-size threshold over `outcome` rows;
//     `counter.source` trust tier labels
//   - per-rule compliance rate over `kind:"compliance"` rows

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  computeAgentContext,
  computeChallengeGate,
  computeCompactionAdvice,
  computeComplianceRates,
  computeCounts,
  computeDeferralDiscipline,
  computeElapsedStats,
  computePlanReviewStats,
  computeRegression,
  computeRunFigures,
  computeTestsLockBusy,
  computeUnstickStats,
  computeVersionCompliance,
  newFailuresThisRun,
  runAnalysis,
  type ComplianceRow,
  type CounterRow,
  type DeferralRow,
  type OutcomeRow,
} from "./analysis";
import type { TelemetryEvent } from "../ledgers/telemetry";

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

function baseEnvelope(kind: string): Record<string, unknown> {
  return {
    schema: 2,
    ts: Date.now(),
    kind,
    repo: "cbartens/bkit",
    bkit: { version: "4.1.4" },
    by: { workflow: "ship", step: "ship-close-workflow" },
  };
}

/** A `lines` block with every added line in `code`. */
function linesBlock(added: number, files: number) {
  const deleted = Math.floor(added * 0.2);
  const none = { added: 0, deleted: 0, files: 0 };
  return {
    total: { added, deleted, changed: added + deleted, files },
    code: { added, deleted, files },
    tests: none,
    docs: none,
    merges: 0,
  };
}

/** `failures`: the repo's cumulative distinct-failure count at close (`ledgers.failures.repo`). */
function outcomeRow(
  ts: number,
  linesAdded: number,
  filesChanged: number,
  over: { failures?: number; minutes?: number } = {},
): OutcomeRow {
  const minutes = over.minutes ?? 60;
  return {
    schema: 2,
    ts,
    kind: "outcome",
    repo: "cbartens/bkit",
    bkit: { version: "4.1.4" },
    by: { workflow: "ship", step: "ship-close-workflow" },
    summary: `Workflow ship close ended done at sha-${ts}.`,
    run: { parentSha: `sha-${ts}`, pr: ts % 10000 },
    time: { start: ts - minutes * 60_000, end: ts, totalMinutes: minutes },
    ending: "done",
    lines: linesBlock(linesAdded, filesChanged),
    ledgers: {
      deferrals: { repo: 0 },
      failures: { repo: over.failures ?? 0 },
      friction: {},
    },
  };
}

/** The counter row the workflow close writes alongside an outcome row (same repo/workflow/run.parentSha). */
function counterRowFor(
  outcome: OutcomeRow,
  source: CounterRow["counter"]["source"] = "shell-bus",
  over: { parentSha?: string; workflow?: string; repo?: string } = {},
): CounterRow {
  return {
    schema: 2,
    ts: outcome.ts - 1,
    kind: "counter",
    repo: over.repo ?? outcome.repo,
    bkit: outcome.bkit,
    by: { ...outcome.by, workflow: over.workflow ?? outcome.by.workflow },
    summary: "Workflow ship close recorded counter SHIP_ATTEMPT=1.",
    run: { parentSha: over.parentSha ?? outcome.run.parentSha ?? "" },
    counter: { name: "SHIP_ATTEMPT", value: 1, source },
  };
}

function complianceRow(
  ts: number,
  rule: string,
  verdict: "pass" | "fail" | "n/a",
  version = "4.1.4",
): ComplianceRow {
  return {
    schema: 2,
    ts,
    kind: "compliance",
    repo: "cbartens/bkit",
    bkit: { version },
    by: { workflow: "ship", step: "ship-close-workflow" },
    summary: `Compliance rule ${rule} recorded verdict ${verdict} for ship.`,
    run: { parentSha: "abc123" },
    rule: { id: rule, verdict },
  };
}

function telemetryRow(
  kind: string,
  ts: number,
  extra: Record<string, unknown> = {},
): TelemetryEvent {
  return { ...baseEnvelope(kind), ts, ...extra } as TelemetryEvent;
}

// ---------------------------------------------------------------------------
// Temp dir helpers
// ---------------------------------------------------------------------------

let tmpDir: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-analysis-"));
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// size↔outcome regression + dispatch-size threshold + counter.source
// ---------------------------------------------------------------------------

// outcome ledgers.*.repo are the repo's CUMULATIVE distinct-entity totals at
// close, so per-run discoveries are the delta against the previous row.
describe("newFailuresThisRun — per-run delta over cumulative totals", () => {
  it("a flat cumulative total is NOT a new failure each run", () => {
    const rows: OutcomeRow[] = [
      outcomeRow(1001, 10, 2, { failures: 1 }), // the repo's first-ever bug
      outcomeRow(1002, 20, 3, { failures: 1 }), // same total — nothing new
      outcomeRow(1003, 30, 4, { failures: 1 }), // still nothing new
    ];
    expect(newFailuresThisRun(rows[0]!, rows)).toBe(1); // no predecessor: total IS delta
    expect(newFailuresThisRun(rows[1]!, rows)).toBe(0);
    expect(newFailuresThisRun(rows[2]!, rows)).toBe(0);

    // Only the first run is an error run — an absolute-total test would flag all three.
    const result = computeRegression(rows, []);
    const xs = result.buckets.find((b) => b.label.startsWith("XS"))!;
    expect(xs.count).toBe(3);
    expect(xs.errorCount).toBe(1);
  });

  it("a rising total marks exactly the run that raised it", () => {
    const rows: OutcomeRow[] = [
      outcomeRow(1001, 10, 2, { failures: 2 }),
      outcomeRow(1002, 20, 3, { failures: 5 }), // +3 discovered this run
    ];
    expect(newFailuresThisRun(rows[1]!, rows)).toBe(3);
  });

  it("deltas are per-repo — another repo's ledger must not leak in", () => {
    const mine = outcomeRow(1002, 20, 3, { failures: 1 });
    const theirs: OutcomeRow = { ...outcomeRow(1001, 10, 2, { failures: 9 }), repo: "other/repo" };
    // Only predecessor is from a different repo, so `mine` has none of its own.
    expect(newFailuresThisRun(mine, [theirs, mine])).toBe(1);
  });

  it("a falling total is not an error run — triage folding duplicates away", () => {
    const rows: OutcomeRow[] = [
      outcomeRow(1001, 10, 2, { failures: 4 }),
      outcomeRow(1002, 20, 3, { failures: 2 }), // sweep collapsed dupes
    ];
    expect(newFailuresThisRun(rows[1]!, rows)).toBe(0);
  });

  it("uses the newest prior row, not file order", () => {
    const newest = outcomeRow(3000, 20, 3, { failures: 5 });
    const oldest = outcomeRow(1000, 10, 2, { failures: 1 });
    const middle = outcomeRow(2000, 15, 2, { failures: 4 });
    // shuffled input — ts must decide the predecessor
    expect(newFailuresThisRun(newest, [newest, oldest, middle])).toBe(1);
  });
});

describe("computeRegression — #183 size↔outcome (WS4-T3)", () => {
  it("computes error rate per size bucket", () => {
    const rows: OutcomeRow[] = [
      // XS (0–49): 2 runs, 0 errors
      outcomeRow(1001, 10, 2),
      outcomeRow(1002, 20, 3),
      // M (200–499): 2 runs, 1 error (the repo's failure count rose)
      outcomeRow(1003, 300, 10, { failures: 1 }),
      outcomeRow(1004, 400, 12, { failures: 1 }),
      // XL (1000+): 2 runs, 2 errors
      outcomeRow(1005, 1500, 30, { failures: 2 }),
      outcomeRow(1006, 2000, 40, { failures: 3 }),
    ];

    const result = computeRegression(rows, []);

    const xs = result.buckets.find((b) => b.label.startsWith("XS"))!;
    const m = result.buckets.find((b) => b.label.startsWith("M"))!;
    const xl = result.buckets.find((b) => b.label.startsWith("XL"))!;

    expect(xs.count).toBe(2);
    expect(xs.errorCount).toBe(0);
    expect(xs.errorRate).toBe(0);

    expect(m.count).toBe(2);
    expect(m.errorCount).toBe(1);
    expect(m.errorRate).toBe(0.5);

    expect(xl.count).toBe(2);
    expect(xl.errorCount).toBe(2);
    expect(xl.errorRate).toBe(1.0);
  });

  it("dispatch-size threshold is the first bucket with errorRate > 50%", () => {
    const rows: OutcomeRow[] = [
      // S (50–199): 2 runs, 1 error (50%) — borderline
      outcomeRow(1001, 100, 5, { failures: 1 }),
      outcomeRow(1002, 150, 6, { failures: 1 }),
      // M (200–499): 2 runs, 2 errors (100%)
      outcomeRow(1003, 250, 8, { failures: 2 }),
      outcomeRow(1004, 300, 9, { failures: 3 }),
    ];

    const result = computeRegression(rows, []);

    // M is first bucket with errorRate > 0.5 (S is exactly 0.5 = NOT strictly > 0.5)
    expect(result.dispatchSizeThreshold).toBe(200); // M bucket min
  });

  it("defaults dispatch-size threshold to 1000 when no bucket exceeds 50%", () => {
    const rows: OutcomeRow[] = [outcomeRow(1001, 10, 2), outcomeRow(1002, 300, 5)];

    const result = computeRegression(rows, []);
    expect(result.dispatchSizeThreshold).toBe(1000);
  });

  it("counts an outcome row as trusted when a shell-bus counter row shares its repo, workflow and parentSha", () => {
    const rows = [outcomeRow(1001, 10, 2), outcomeRow(1002, 20, 3), outcomeRow(1003, 30, 4)];
    const counters = [counterRowFor(rows[0]!), counterRowFor(rows[1]!)];

    const result = computeRegression(rows, counters);
    expect(result.shellBusCount).toBe(2);
    expect(result.modelSelfReportCount).toBe(1);
    expect(result.totalRows).toBe(3);
  });

  it("counts an outcome row with no counter row as untrusted", () => {
    const rows = [outcomeRow(1001, 100, 5), outcomeRow(1002, 200, 6)];

    const result = computeRegression(rows, []);
    expect(result.modelSelfReportCount).toBe(2);
    expect(result.shellBusCount).toBe(0);
    // Still computes regression — just labels them untrusted
    expect(result.totalRows).toBe(2);
  });

  it("counts an outcome row as untrusted when its matching counter row is model-self-report", () => {
    const row = outcomeRow(1001, 100, 5);

    const result = computeRegression([row], [counterRowFor(row, "model-self-report")]);
    expect(result.shellBusCount).toBe(0);
    expect(result.modelSelfReportCount).toBe(1);
  });

  it("does not trust an outcome row because of a shell-bus counter from another parentSha, workflow or repo", () => {
    const row = outcomeRow(1001, 100, 5);
    const counters = [
      counterRowFor(row, "shell-bus", { parentSha: "some-other-sha" }),
      counterRowFor(row, "shell-bus", { workflow: "build" }),
      counterRowFor(row, "shell-bus", { repo: "other/repo" }),
    ];

    const result = computeRegression([row], counters);
    expect(result.shellBusCount).toBe(0);
    expect(result.modelSelfReportCount).toBe(1);
  });

  it("counts an outcome row without a parentSha as untrusted", () => {
    const row = outcomeRow(1001, 100, 5);
    delete row.run.parentSha;

    const result = computeRegression([row], [counterRowFor(row, "shell-bus", { parentSha: "" })]);
    expect(result.shellBusCount).toBe(0);
    expect(result.modelSelfReportCount).toBe(1);
  });

  it("handles empty input", () => {
    const result = computeRegression([], []);
    expect(result.totalRows).toBe(0);
    expect(result.shellBusCount).toBe(0);
    expect(result.modelSelfReportCount).toBe(0);
    expect(result.dispatchSizeThreshold).toBe(1000);
  });
});

// ---------------------------------------------------------------------------
// WS4-T3: per-rule compliance rate (WS-2→WS-4 edge artefact)
// ---------------------------------------------------------------------------

describe("computeComplianceRates — per-rule compliance (WS4-T3, WS-2→WS-4 edge)", () => {
  it("computes pass rate per rule from kind:compliance rows", () => {
    const rows: ComplianceRow[] = [
      complianceRow(1001, "no-mirror-edit", "pass"),
      complianceRow(1002, "no-mirror-edit", "pass"),
      complianceRow(1003, "no-mirror-edit", "fail"),
      complianceRow(1004, "skip-ci-not-head", "pass"),
      complianceRow(1005, "skip-ci-not-head", "n/a"),
    ];

    const rates = computeComplianceRates(rows);
    const mirrorRate = rates.find((r) => r.rule === "no-mirror-edit")!;
    const skipRate = rates.find((r) => r.rule === "skip-ci-not-head")!;

    expect(mirrorRate.passCount).toBe(2);
    expect(mirrorRate.failCount).toBe(1);
    expect(mirrorRate.totalCount).toBe(3);
    expect(mirrorRate.passRate).toBeCloseTo(2 / 3);

    expect(skipRate.passCount).toBe(1);
    expect(skipRate.naCount).toBe(1);
    expect(skipRate.totalCount).toBe(2);
    expect(skipRate.passRate).toBe(0.5);
  });

  it("returns empty array for no compliance rows", () => {
    expect(computeComplianceRates([])).toHaveLength(0);
  });

  it("handles all-fail rule", () => {
    const rows: ComplianceRow[] = [
      complianceRow(1001, "no-mirror-edit", "fail"),
      complianceRow(1002, "no-mirror-edit", "fail"),
    ];
    const rates = computeComplianceRates(rows);
    expect(rates[0]!.passRate).toBe(0);
    expect(rates[0]!.failCount).toBe(2);
  });
});

// ---------------------------------------------------------------------------
// computeVersionCompliance
// ---------------------------------------------------------------------------

describe("computeVersionCompliance", () => {
  it("computes per-bkit.version compliance trend", () => {
    const rows: ComplianceRow[] = [
      complianceRow(1001, "no-mirror-edit", "pass", "4.1.3"),
      complianceRow(1002, "no-mirror-edit", "fail", "4.1.3"),
      complianceRow(1003, "no-mirror-edit", "pass", "4.1.4"),
      complianceRow(1004, "no-mirror-edit", "pass", "4.1.4"),
    ];

    const result = computeVersionCompliance(rows);
    const v413 = result.find((v) => v.version === "4.1.3")!;
    const v414 = result.find((v) => v.version === "4.1.4")!;

    expect(v413.passRate).toBe(0.5);
    expect(v413.totalRuns).toBe(2);
    expect(v414.passRate).toBe(1.0);
    expect(v414.totalRuns).toBe(2);
  });
});

// ---------------------------------------------------------------------------
// computeDeferralDiscipline
// ---------------------------------------------------------------------------

describe("computeDeferralDiscipline", () => {
  const deferral = (
    over: { key?: string; subagent?: string; model?: string } & Partial<
      Pick<DeferralRow, "reason">
    > = {},
  ): DeferralRow => {
    const { key, subagent, model, ...rest } = over;
    return {
      schema: 2,
      ts: 1000,
      kind: "deferral",
      ...(key === undefined ? {} : { key }),
      repo: "cbartens/bkit",
      bkit: { version: "4.10.0" },
      by: {
        workflow: "ship",
        step: "ship-deferred-sweep",
        subagent: subagent ?? "bkit-ship-deferred-sweep",
        model: model ?? "claude-sonnet-5",
      },
      reason: "scope-declared",
      ...rest,
    };
  };
  /** A row an orchestrator wrote: no `by.subagent` / `by.model`. */
  const orchestratorDeferral = (ts: number, workflow?: string): DeferralRow => ({
    schema: 2,
    ts,
    kind: "deferral",
    repo: "r",
    bkit: { version: "4.10.0" },
    by: { ...(workflow === undefined ? {} : { workflow }), step: "close" },
    reason: "own-cycle",
  });

  it("rates unjustified deferrals per (subagent, model)", () => {
    const result = computeDeferralDiscipline([
      deferral({ key: "a", reason: "unjustified" }),
      deferral({ key: "b", reason: "unjustified" }),
      deferral({ key: "c", reason: "hard-blocked" }),
      deferral({ key: "d", reason: "scope-declared" }),
      deferral({ key: "e", subagent: "bkit-design-generate", model: "claude-opus-5" }),
    ]);

    const sweep = result.find((d) => d.writer === "bkit-ship-deferred-sweep")!;
    expect(sweep.total).toBe(4);
    expect(sweep.unjustifiedCount).toBe(2);
    expect(sweep.unjustifiedRate).toBe(0.5);
    expect(sweep.byReason).toEqual({ unjustified: 2, "hard-blocked": 1, "scope-declared": 1 });

    const design = result.find((d) => d.writer === "bkit-design-generate")!;
    expect(design.unjustifiedCount).toBe(0);
    expect(design.unjustifiedRate).toBe(0);
  });

  // Same prompt, two models is the comparison the split exists for — a rate that
  // collapses them cannot tell a bad prompt from a model that gives up early.
  it("splits one subagent across the models that ran it", () => {
    const result = computeDeferralDiscipline([
      deferral({ key: "a", model: "claude-sonnet-5", reason: "unjustified" }),
      deferral({ key: "b", model: "claude-opus-5" }),
    ]);
    expect(result).toHaveLength(2);
    expect(result.map((d) => d.model).sort()).toEqual(["claude-opus-5", "claude-sonnet-5"]);
  });

  // `.bkit/jsonl.md` § Who Wrote It: subagent/model are absent on orchestrator rows.
  it("attributes orchestrator-written rows to the workflow", () => {
    const result = computeDeferralDiscipline([
      orchestratorDeferral(1, "ship"),
      orchestratorDeferral(2),
    ]);
    expect(result.map((d) => d.writer).sort()).toEqual(["ship (orchestrator)", "unattributed"]);
    expect(result.every((d) => d.model === "unknown")).toBe(true);
  });

  // Rows predating the field read as unknown, never as justified.
  it("buckets a missing reason as unspecified, not as a justification", () => {
    const [entry] = computeDeferralDiscipline([deferral({ key: "a", reason: undefined })]);
    expect(entry!.byReason).toEqual({ unspecified: 1 });
    expect(entry!.unjustifiedCount).toBe(0);
  });

  it("ranks the worst offender first", () => {
    const result = computeDeferralDiscipline([
      deferral({ key: "a", subagent: "clean", reason: "hard-blocked" }),
      deferral({ key: "b", subagent: "sloppy", reason: "unjustified" }),
      deferral({ key: "c", subagent: "sloppy", reason: "unjustified" }),
    ]);
    expect(result[0]!.writer).toBe("sloppy");
  });

  it("returns nothing when no deferrals exist", () => {
    expect(computeDeferralDiscipline([])).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// computeElapsedStats
// ---------------------------------------------------------------------------

describe("computeElapsedStats", () => {
  it("computes mean/p50/min/max over time.totalMinutes", () => {
    const rows: OutcomeRow[] = [
      outcomeRow(1001, 10, 2, { minutes: 10 }),
      outcomeRow(1002, 20, 3, { minutes: 20 }),
      outcomeRow(1003, 30, 4, { minutes: 30 }),
    ];

    const stats = computeElapsedStats(rows);
    expect(stats.count).toBe(3);
    expect(stats.totalMinutes).toBe(60);
    expect(stats.meanMinutes).toBeCloseTo(20);
    expect(stats.p50Minutes).toBe(20);
    expect(stats.minMinutes).toBe(10);
    expect(stats.maxMinutes).toBe(30);
  });

  it("leaves out rows whose time is null (start unknown)", () => {
    const rows: OutcomeRow[] = [
      outcomeRow(1001, 10, 2, { minutes: 10 }),
      { ...outcomeRow(1002, 20, 3), time: null },
    ];
    const stats = computeElapsedStats(rows);
    expect(stats.count).toBe(1);
    expect(stats.totalMinutes).toBe(10);
  });

  it("handles empty input", () => {
    const stats = computeElapsedStats([]);
    expect(stats.count).toBe(0);
    expect(stats.totalMinutes).toBe(0);
  });
});

describe("computeChallengeGate", () => {
  const withGate = (ts: number, gate?: { size: string; skipped: boolean }): OutcomeRow => ({
    ...outcomeRow(ts, 10, 1),
    build: {
      challenge: {
        verdict: "PASS",
        findings: null,
        ...(gate && { gate: { ...gate, linesChanged: 1, filesChanged: 1 } }),
      },
    },
  });

  it("counts build runs by challenge size, leaving out runs with no gate", () => {
    expect(
      computeChallengeGate([
        withGate(1, { size: "small", skipped: true }),
        withGate(2, { size: "small", skipped: true }),
        withGate(3, { size: "large", skipped: false }),
        withGate(4),
        outcomeRow(5, 10, 1),
      ]),
    ).toEqual({ runs: 3, small: 2, large: 1 });
  });
});

// ---------------------------------------------------------------------------
// computeRunFigures — host, model and effort per run
// ---------------------------------------------------------------------------

describe("computeRunFigures — hosts", () => {
  type Models = NonNullable<OutcomeRow["models"]>;
  const withModels = (ts: number, workflow: string, models: Models): OutcomeRow => ({
    ...outcomeRow(ts, 10, 1),
    by: { workflow, step: `${workflow}-close-workflow` },
    models,
  });

  it("computeRunFigures lists one host row per run from outcome.models and none when no row has models", () => {
    const build = withModels(1_700_000_000_000, "build", [
      {
        role: "subagent",
        host: "codex",
        model: "gpt-6.2-sol",
        effort: "medium",
        agent: "bkit-build-plan-tests",
        source: "read",
      },
      {
        role: "main",
        host: "codex",
        model: "gpt-6.1",
        effort: "high",
        agent: null,
        source: "read",
      },
      {
        role: "subagent",
        host: "codex",
        model: "gpt-6.2-sol",
        effort: "low",
        agent: "bkit-build-plan-verify",
        source: "configured",
      },
    ]);
    const plan = withModels(1_700_000_100_000, "plan", [
      {
        role: "main",
        host: "antigravity",
        model: null,
        effort: null,
        agent: null,
        source: "matched",
      },
    ]);
    const older = outcomeRow(1_700_000_200_000, 10, 1);

    const figures = computeRunFigures([build, plan, older], [], []);
    expect(figures.hosts).toEqual([
      {
        workflow: "build",
        run: "sha-1700000000000",
        host: "codex",
        model: "gpt-6.1",
        effort: "high",
        source: "read",
      },
      {
        workflow: "plan",
        run: "sha-1700000100000",
        host: "antigravity",
        model: null,
        effort: null,
        source: "matched",
      },
    ]);

    expect(computeRunFigures([older, outcomeRow(1_700_000_300_000, 5, 1)], [], []).hosts).toEqual(
      [],
    );
    expect(computeRunFigures([], [], []).hosts).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// computeCounts
// ---------------------------------------------------------------------------

describe("computeCounts", () => {
  it("counts by kind, by.workflow, repo", () => {
    const events: TelemetryEvent[] = [
      telemetryRow("compliance", 1001),
      telemetryRow("compliance", 1002, { by: { workflow: "build", step: "build-close-workflow" } }),
      { ...outcomeRow(1003, 0, 0), kind: "outcome" },
    ];

    const counts = computeCounts(events);
    expect(counts.total).toBe(3);
    expect(counts.byKind["compliance"]).toEqual({ workflow: 2, utility: 0 });
    expect(counts.byKind["outcome"]).toEqual({ workflow: 1, utility: 0 });
    expect(counts.byWorkflow).toEqual({ ship: 2, build: 1 });
  });

  it("counts a direct chat's rows of a kind apart from workflow rows", () => {
    const counts = computeCounts([
      { ...outcomeRow(1001, 0, 0), kind: "outcome" },
      { ...outcomeRow(1002, 0, 0), kind: "outcome", by: { workflow: "utility", step: "manual" } },
    ]);
    expect(counts.byKind["outcome"]).toEqual({ workflow: 1, utility: 1 });
    expect(counts.byWorkflow).toEqual({ ship: 1, utility: 1 });
  });
});

// ---------------------------------------------------------------------------
// runAnalysis — full report
// ---------------------------------------------------------------------------

describe("runAnalysis — full report (WS4-T3)", () => {
  it("produces a report from JSONL files on disk", () => {
    const statsPath = path.join(tmpDir, "stats.jsonl");
    const outcome = outcomeRow(1_700_000_001_000, 50, 5);
    outcome.run = { parentSha: "abc123", pr: 1 };
    const rows = [
      outcome,
      { ...counterRowFor(outcome), ts: 1_700_000_000_999 },
      { ...complianceRow(1_700_000_001_001, "no-mirror-edit", "pass") },
      {
        ...complianceRow(1_700_000_001_002, "no-mirror-edit", "fail"),
        by: { workflow: "build", step: "build-close-workflow" },
        run: { parentSha: "def456" },
      },
    ];
    fs.writeFileSync(statsPath, rows.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf-8");

    const report = runAnalysis([statsPath]);

    // Report lines should describe counts, regression, compliance
    const joined = report.reportLines.join("\n");
    expect(joined).toMatch(/rows: 4/);
    expect(joined).toMatch(/compliance.*2/i);
    expect(joined).toMatch(/no-mirror-edit/);
    expect(joined).toContain("Duration (min): mean=60.0");
    const figures = report.runs.workflow;
    expect(figures.complianceRates).toHaveLength(1);
    expect(figures.complianceRates[0]!.rule).toBe("no-mirror-edit");
    expect(figures.regression.totalRows).toBe(1);
    expect(figures.regression.shellBusCount).toBe(1);
    expect(joined).toContain("counter.source trust: shell-bus=1 (trusted) | model-self-report=0");
  });

  // Rows written before `schema` existed are read through `normalize`.
  it("matches counter rows to outcome rows by parentSha on rows written without schema", () => {
    const statsPath = path.join(tmpDir, "stats.jsonl");
    const legacy = {
      repo: "cbartens/bkit",
      bkitVersion: "4.1.4",
      workflow: "ship",
      step: "ship-close-workflow",
    };
    const outcomeFields = {
      linesAdded: 5,
      linesDeleted: 1,
      linesChanged: 6,
      filesChanged: 1,
      taskCount: 1,
      durationSeconds: 60,
      deferrals: 0,
      failures: 0,
    };
    const rows = [
      {
        ...legacy,
        kind: "counter",
        ts: 1_700_000_000_001,
        counterName: "SHIP_ATTEMPT",
        counterValue: 1,
        counterSource: "shell-bus",
        parentSha: "sha-a",
      },
      { ...legacy, kind: "outcome", ts: 1_700_000_000_002, parentSha: "sha-a", ...outcomeFields },
      { ...legacy, kind: "outcome", ts: 1_700_000_000_003, parentSha: "sha-b", ...outcomeFields },
    ];
    fs.writeFileSync(statsPath, rows.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf-8");

    const report = runAnalysis([statsPath]);
    expect(report.reportLines.join("\n")).toContain(
      "counter.source trust: shell-bus=1 (trusted) | model-self-report=1 (untrusted",
    );
  });

  // A direct chat may write stats rows by hand; no workflow run stands behind them.
  it("reports a direct chat's outcome, counter and compliance rows apart from workflow rows", () => {
    const statsPath = path.join(tmpDir, "stats.jsonl");
    const workflowOutcome = outcomeRow(1_700_000_001_000, 600, 12, { minutes: 300, failures: 2 });
    workflowOutcome.build = {
      challenge: {
        verdict: "PASS",
        findings: null,
        gate: { size: "large", linesChanged: 720, filesChanged: 12, skipped: false },
      },
    } as OutcomeRow["build"];
    workflowOutcome.context = {
      host: "claude-code",
      byAgent: { "bkit-build-plan-tasks": { peak: 150_000, runs: 2 } },
    };
    const utility = { workflow: "utility", step: "manual" };
    const utilityOutcome: OutcomeRow = {
      ...outcomeRow(1_700_000_002_000, 10, 1, { minutes: 2 }),
      by: utility,
      repo: "cbartens/bkit",
    };
    const rows = [
      workflowOutcome,
      counterRowFor(workflowOutcome, "shell-bus"),
      complianceRow(1_700_000_001_001, "no-mirror-edit", "pass"),
      utilityOutcome,
      counterRowFor(utilityOutcome, "model-self-report"),
      { ...complianceRow(1_700_000_002_001, "no-mirror-edit", "fail", "6.0.0"), by: utility },
    ];
    fs.writeFileSync(statsPath, rows.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf-8");

    const { runs, counts, reportLines } = runAnalysis([statsPath]);

    expect(counts.byKind).toEqual({
      outcome: { workflow: 1, utility: 1 },
      counter: { workflow: 1, utility: 1 },
      compliance: { workflow: 1, utility: 1 },
    });

    const w = runs.workflow;
    expect(w.outcomes).toBe(1);
    expect(w.compliance).toBe(1);
    expect(w.elapsed).toMatchObject({ count: 1, meanMinutes: 300, minMinutes: 300 });
    expect(w.regression.totalRows).toBe(1);
    expect(w.regression.shellBusCount).toBe(1);
    expect(w.regression.modelSelfReportCount).toBe(0);
    expect(w.regression.buckets.find((b) => b.count > 0)?.label).toBe("L (500–999)");
    expect(w.complianceRates).toEqual([
      {
        rule: "no-mirror-edit",
        passCount: 1,
        failCount: 0,
        naCount: 0,
        totalCount: 1,
        passRate: 1,
      },
    ]);
    expect(w.versionCompliance).toEqual([{ version: "4.1.4", passRate: 1, totalRuns: 1 }]);
    expect(w.challengeGate).toEqual({ runs: 1, small: 0, large: 1 });
    expect(w.agentContext).toMatchObject({ outcomes: 1, recorded: 1 });

    const u = runs.utility;
    expect(u.outcomes).toBe(1);
    expect(u.compliance).toBe(1);
    expect(u.elapsed).toMatchObject({ count: 1, meanMinutes: 2, maxMinutes: 2 });
    expect(u.regression.totalRows).toBe(1);
    expect(u.regression.shellBusCount).toBe(0);
    expect(u.regression.modelSelfReportCount).toBe(1);
    expect(u.regression.buckets.find((b) => b.count > 0)?.label).toBe("XS (0–49)");
    expect(u.complianceRates).toEqual([
      {
        rule: "no-mirror-edit",
        passCount: 0,
        failCount: 1,
        naCount: 0,
        totalCount: 1,
        passRate: 0,
      },
    ]);
    expect(u.versionCompliance).toEqual([{ version: "6.0.0", passRate: 0, totalRuns: 1 }]);
    expect(u.challengeGate).toEqual({ runs: 0, small: 0, large: 0 });
    expect(u.agentContext).toMatchObject({ outcomes: 1, recorded: 0, byAgent: [] });

    const joined = reportLines.join("\n");
    expect(joined).toContain("[workflow] Run outcomes: 1 | Compliance rows: 1");
    expect(joined).toContain("[utility] Run outcomes: 1 | Compliance rows: 1");
    expect(joined).not.toMatch(/Run outcomes: 2/);
  });

  it("handles missing files gracefully", () => {
    const report = runAnalysis([path.join(tmpDir, "does-not-exist.jsonl")]);
    expect(report.counts.total).toBe(0);
    expect(report.runs.workflow.regression.totalRows).toBe(0);
    expect(report.runs.utility.regression.totalRows).toBe(0);
    expect(report.runs.workflow.complianceRates).toHaveLength(0);
    expect(report.deferralDiscipline).toHaveLength(0);
  });

  // The deferral ledger is a separate file from stats.jsonl, so the discipline
  // rate only exists if the caller passes it — `bkit analysis` adding
  // docs/deferrals.jsonl to its path list is the other half of this.
  it("folds deferral rows from a ledger path into the discipline rate", () => {
    const deferralsPath = path.join(tmpDir, "deferrals.jsonl");
    const row = (key: string, reason: string, ts: number) => ({
      ...baseEnvelope("deferral"),
      ts,
      key,
      type: "issue",
      category: "agentic",
      severity: "LOW",
      description: "d",
      by: {
        workflow: "ship",
        step: "ship-deferred-sweep",
        subagent: "bkit-ship-deferred-sweep",
        model: "claude-sonnet-5",
      },
      reason,
    });
    // Same key twice: raised, then adjudicated. Folding must count ONE deferral.
    const rows = [
      row("a", "own-cycle", 1_700_000_002_000),
      row("a", "unjustified", 1_700_000_003_000),
      row("b", "hard-blocked", 1_700_000_004_000),
    ];
    fs.writeFileSync(deferralsPath, rows.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf-8");

    const report = runAnalysis([deferralsPath]);

    expect(report.deferralDiscipline).toHaveLength(1);
    const entry = report.deferralDiscipline[0]!;
    expect(entry.writer).toBe("bkit-ship-deferred-sweep");
    expect(entry.total).toBe(2);
    expect(entry.unjustifiedCount).toBe(1);
    expect(entry.unjustifiedRate).toBe(0.5);
    expect(report.reportLines.join("\n")).toMatch(/Deferral discipline: 1\/2/);
  });

  it("aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs", () => {
    const withCompactionsPath = path.join(tmpDir, "with-compactions.jsonl");
    const row1 = {
      ...outcomeRow(1_700_000_010_000, 100, 3),
      compactions: 2,
      compactionRulesRereads: 1,
    };
    const row2 = {
      ...outcomeRow(1_700_000_020_000, 80, 2),
      context: {
        host: "claude-code",
        byAgent: {},
        compactions: 1,
        compactionRulesRereads: 1,
      },
    };
    fs.writeFileSync(
      withCompactionsPath,
      [row1, row2].map((r) => JSON.stringify(r)).join("\n") + "\n",
      "utf-8",
    );

    const report = runAnalysis([withCompactionsPath]);
    expect(report.reportLines.join("\n")).toContain(
      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 2/3 (66.7%)",
    );

    const zeroCompactionsPath = path.join(tmpDir, "zero-compactions.jsonl");
    const rowZero = {
      ...outcomeRow(1_700_000_030_000, 50, 1),
      compactions: 0,
      compactionRulesRereads: 0,
    };
    const rowLegacy = outcomeRow(1_700_000_040_000, 40, 1);
    fs.writeFileSync(
      zeroCompactionsPath,
      [rowZero, rowLegacy].map((r) => JSON.stringify(r)).join("\n") + "\n",
      "utf-8",
    );

    const zeroReport = runAnalysis([zeroCompactionsPath]);
    expect(zeroReport.reportLines.join("\n")).toContain(
      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 0/0 (n/a)",
    );
  });

  it("ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent", () => {
    const legacyMixPath = path.join(tmpDir, "legacy-compactions.jsonl");
    const measuredOutcome = {
      ...outcomeRow(1_700_000_050_000, 90, 2),
      compactions: 2,
      compactionRulesRereads: 2,
    };
    const legacyOutcome = {
      ...outcomeRow(1_700_000_051_000, 60, 1),
      compactions: 3,
    };
    const legacyChat = {
      schema: 2,
      ts: 1_700_000_052_000,
      kind: "chat",
      key: "claude-code:legacy-chat-1",
      repo: "cbartens/bkit",
      bkit: { version: "4.1.4" },
      by: { workflow: "build", step: "harvest" },
      summary: "Legacy workflow chat row without compactionRulesRereads.",
      session: { platform: "claude-code", id: "legacy-chat-1" },
      time: { start: 1_700_000_051_500, end: 1_700_000_052_000, totalMinutes: 1 },
      issue: { id: null, all: [], mentioned: [] },
      run: { parentShas: [] },
      scan: { files: 1, bytes: 100, settled: true },
      usage: { total: { compactions: 4 } },
    };
    fs.writeFileSync(
      legacyMixPath,
      [measuredOutcome, legacyOutcome, legacyChat].map((r) => JSON.stringify(r)).join("\n") + "\n",
      "utf-8",
    );

    const legacyReport = runAnalysis([legacyMixPath]);
    expect(legacyReport.reportLines.join("\n")).toContain(
      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 2/2 (100.0%)",
    );

    const mixedScopePath = path.join(tmpDir, "mixed-scope-compactions.jsonl");
    const mixedOutcome = {
      ...outcomeRow(1_700_000_060_000, 75, 2),
      compactions: 1,
      context: {
        host: "claude-code" as const,
        byAgent: {},
        compactions: 4,
        compactionRulesRereads: 3,
      },
    };
    fs.writeFileSync(mixedScopePath, JSON.stringify(mixedOutcome) + "\n", "utf-8");

    const mixedReport = runAnalysis([mixedScopePath]);
    const mixedJoined = mixedReport.reportLines.join("\n");
    expect(mixedJoined).not.toContain("3/1 (300.0%)");
    expect(mixedReport.runs.workflow.compactionRereads.rereads).toBeLessThanOrEqual(
      mixedReport.runs.workflow.compactionRereads.compactions,
    );
    expect([
      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 0/0 (n/a)",
      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 3/4 (75.0%)",
    ]).toContain(
      mixedReport.reportLines.find((l) => l.includes("(workflow) Post-compaction rules re-reads:")),
    );

    const contextOnlyPath = path.join(tmpDir, "context-only-compactions.jsonl");
    const contextOutcome = {
      ...outcomeRow(1_700_000_070_000, 70, 2),
      context: {
        host: "claude-code" as const,
        byAgent: {},
        compactions: 4,
        compactionRulesRereads: 3,
      },
    };
    fs.writeFileSync(contextOnlyPath, JSON.stringify(contextOutcome) + "\n", "utf-8");

    const contextReport = runAnalysis([contextOnlyPath]);
    expect(contextReport.reportLines.join("\n")).toContain(
      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 3/4 (75.0%)",
    );
  });

  it("resolves outcome compaction pairs from one scope and ignores non-integer compaction values", () => {
    const scopeSplitPath = path.join(tmpDir, "scope-split-compactions.jsonl");
    const splitOutcome = {
      ...outcomeRow(1_700_000_080_000, 80, 2),
      compactions: 0,
      context: {
        host: "claude-code",
        byAgent: {},
        compactionRulesRereads: 2,
      },
    };
    fs.writeFileSync(scopeSplitPath, JSON.stringify(splitOutcome) + "\n", "utf-8");

    const splitReport = runAnalysis([scopeSplitPath]);
    expect(splitReport.reportLines.join("\n")).toContain(
      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 0/0 (n/a)",
    );

    const nonIntegerPath = path.join(tmpDir, "non-integer-compactions.jsonl");
    const fracCompactionsOutcome = {
      ...outcomeRow(1_700_000_081_000, 60, 1),
      compactions: 2.5,
      compactionRulesRereads: 1,
    };
    const fracRereadsOutcome = {
      ...outcomeRow(1_700_000_082_000, 65, 1),
      compactions: 2,
      compactionRulesRereads: 1.5,
    };
    const malformedNestedContextOutcome = {
      ...outcomeRow(1_700_000_083_000, 70, 2),
      compactions: 2,
      compactionRulesRereads: 1,
      context: {
        host: "claude-code",
        byAgent: {},
        compactions: 1.5,
      },
    };
    const malformedNestedUsageChat = {
      schema: 3,
      ts: 1_700_000_084_000,
      kind: "chat",
      key: "claude-code:non-int-chat-1",
      repo: "cbartens/bkit",
      bkit: { version: "4.1.4" },
      by: { workflow: "build", step: "harvest" },
      summary: "Chat row with non-integer nested compaction values.",
      session: { platform: "claude-code", id: "non-int-chat-1" },
      time: { start: 1_700_000_083_500, end: 1_700_000_084_000, totalMinutes: 1 },
      issue: { id: null, all: [], mentioned: [] },
      run: { parentShas: [] },
      scan: { files: 1, bytes: 100, settled: true },
      usage: {
        total: {
          turns: 2,
          tokens: { input: 10, cacheWrite: 0, cacheRead: 0, output: 5, outputEst: 5, read: 10 },
          context: { start: 10, peak: 20 },
          compactions: 4,
          compactionRulesRereads: 2,
        },
        main: {
          turns: 2,
          tokens: { input: 10, cacheWrite: 0, cacheRead: 0, output: 5, outputEst: 5, read: 10 },
          context: { peak: 20 },
          compactions: 1.5,
          compactionRulesRereads: 1,
          mix: {},
        },
      },
      agents: {
        byAgent: {
          x: {
            usage: {
              turns: 0,
              tokens: { input: 0, cacheWrite: 0, cacheRead: 0, output: 0, outputEst: 0, read: 0 },
              context: { peak: 0 },
              compactions: 2.5,
              compactionRulesRereads: 1,
            },
          },
        },
      },
    };
    fs.writeFileSync(
      nonIntegerPath,
      [
        fracCompactionsOutcome,
        fracRereadsOutcome,
        malformedNestedContextOutcome,
        malformedNestedUsageChat,
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
      "utf-8",
    );

    const nonIntReport = runAnalysis([nonIntegerPath]);
    expect(nonIntReport.reportLines.join("\n")).toContain(
      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 0/0 (n/a)",
    );
  });

  it("counts harvested chat rows with empty, object-map, and null usage.byRun", () => {
    const tokens = { input: 10, cacheWrite: 0, cacheRead: 0, output: 5, outputEst: 5, read: 10 };
    const zeroTokens = { input: 0, cacheWrite: 0, cacheRead: 0, output: 0, outputEst: 0, read: 0 };
    const makeByRunChat = (
      id: string,
      ts: number,
      compactions: number,
      compactionRulesRereads: number,
      byRun: unknown,
    ) => ({
      schema: 3,
      ts,
      kind: "chat",
      key: `claude-code:${id}`,
      repo: "cbartens/bkit",
      bkit: { version: "6.2.0" },
      by: { workflow: "build", step: "harvest" },
      summary: `Harvested chat row ${id}.`,
      session: { platform: "claude-code", id },
      time: { start: ts - 500, end: ts, totalMinutes: 1 },
      issue: { id: null, all: [], mentioned: [] },
      run: { parentShas: [] },
      scan: { files: 1, bytes: 100, settled: true },
      usage: {
        total: {
          turns: 2,
          tokens,
          context: { start: 10, peak: 20 },
          compactions,
          compactionRulesRereads,
        },
        main: {
          turns: 2,
          tokens,
          context: { peak: 20 },
          compactions,
          compactionRulesRereads,
          mix: {},
        },
        byRun,
      },
      agents: { byAgent: {} },
    });

    const byRunPath = path.join(tmpDir, "harvested-by-run-chats.jsonl");
    const validRows = [
      makeByRunChat("by-run-empty", 1_700_000_090_000, 2, 1, {}),
      makeByRunChat("by-run-map", 1_700_000_091_000, 3, 2, {
        "run-1": {
          main: { turns: 1, tokens },
          agents: { turns: 0, tokens: zeroTokens },
        },
      }),
      makeByRunChat("by-run-null", 1_700_000_092_000, 1, 1, null),
    ];
    const invalidRows = [
      makeByRunChat("by-run-prim", 1_700_000_093_000, 2, 2, "invalid"),
      makeByRunChat("by-run-bad-sub", 1_700_000_094_000, 2, 2, {
        "run-1": { main: { turns: 1, tokens, compactionRulesRereads: 1 } },
      }),
      makeByRunChat("by-run-bad-arr", 1_700_000_095_000, 2, 2, [{ compactionRulesRereads: 1 }]),
    ];
    fs.writeFileSync(
      byRunPath,
      [...validRows, ...invalidRows].map((r) => JSON.stringify(r)).join("\n") + "\n",
      "utf-8",
    );

    const byRunReport = runAnalysis([byRunPath]);
    expect(byRunReport.runs.workflow.compactionRereads).toEqual({
      compactions: 6,
      rereads: 4,
      rate: 4 / 6,
    });
    expect(byRunReport.reportLines.join("\n")).toContain(
      "[bkit-analysis] (workflow) Post-compaction rules re-reads: 4/6 (66.7%)",
    );
  });
});

describe("computePlanReviewStats", () => {
  it("computePlanReviewStats counts unreviewed builds out of total builds recording planReviewed and excludes legacy rows", () => {
    const buildOutcome = (ts: number, extra: Record<string, unknown> = {}): OutcomeRow => ({
      ...outcomeRow(ts, 10, 1),
      by: { workflow: "build", step: "build-close-workflow" },
      ...extra,
    });
    const rows: OutcomeRow[] = [
      buildOutcome(1_700_000_001_000, { build: { planReviewed: false } }),
      buildOutcome(1_700_000_002_000, { build: { planReviewed: false } }),
      buildOutcome(1_700_000_003_000, { build: { planReviewed: true } }),
      buildOutcome(1_700_000_004_000, { build: { redTests: 2 } }),
      buildOutcome(1_700_000_005_000),
      outcomeRow(1_700_000_006_000, 10, 1),
    ];

    expect(computePlanReviewStats(rows)).toEqual({ unreviewed: 2, total: 3 });
    expect(computePlanReviewStats([])).toEqual({ unreviewed: 0, total: 0 });
  });
});

function rankedEntries(value: unknown, keyField: string): Array<[string, number]> {
  if (Array.isArray(value)) {
    return value.map((item) => {
      const rec = item as Record<string, unknown>;
      return [String(rec[keyField]), Number(rec["count"])];
    });
  }
  if (value !== null && typeof value === "object") {
    return Object.entries(value as Record<string, number>);
  }
  return [];
}

function makeSplitBuildOutcome(
  t0: number,
  idx: number,
  startMin: number,
  endMin: number,
  ending: "done" | "failed",
  split?: {
    agentWork: number;
    tests: number;
    lockWait: number;
    ownerWait: number;
    idle: number | null;
  },
  testsLock?: {
    slots: number | null;
    heldMinutes: number;
    waitMinutes: number;
    giveUps: number;
  },
) {
  const min = 60_000;
  return {
    schema: 3,
    ts: t0 + endMin * min + idx,
    kind: "outcome",
    repo: "cbartens/bkit",
    bkit: { version: "6.3.0" },
    by: { workflow: "build", step: ending === "failed" ? "build-fail" : "build-close-workflow" },
    summary: `Build #${idx} ended ${ending}.`,
    run: { parentSha: `${idx}`.repeat(40).slice(0, 40) },
    time: {
      start: t0 + startMin * min,
      end: t0 + endMin * min,
      totalMinutes: endMin - startMin,
      ...(split ? { split, activeSpans: [[t0 + startMin * min, t0 + endMin * min]] } : {}),
    },
    ending,
    ...(ending === "failed" ? { cause: "lock-failed" } : {}),
    ...(testsLock ? { testsLock } : {}),
    ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
  };
}

function makeGuardBuildOutcome(
  t0: number,
  idx: number,
  ending: "done" | "failed",
  slots: number | null,
  heldMinutes: number,
) {
  const min = 60_000;
  return {
    schema: 3,
    ts: t0 + idx * 10 * min,
    kind: "outcome",
    repo: "cbartens/bkit",
    bkit: { version: "6.3.0" },
    by: { workflow: "build", step: ending === "failed" ? "build-fail" : "build-close-workflow" },
    summary: `Build guard #${idx}.`,
    run: { parentSha: `${idx}`.repeat(40).slice(0, 40) },
    time: {
      start: t0 + (idx - 1) * 10 * min,
      end: t0 + idx * 10 * min,
      totalMinutes: 10,
      split: {
        agentWork: 10 - heldMinutes,
        tests: heldMinutes,
        lockWait: 0,
        ownerWait: 0,
        idle: null,
      },
      activeSpans: [[t0 + (idx - 1) * 10 * min, t0 + idx * 10 * min]],
    },
    ending,
    ...(ending === "failed" ? { cause: "step-error" } : {}),
    testsLock: { slots, heldMinutes, waitMinutes: 0, giveUps: 0 },
    ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
  };
}

const adviceLineOf = (busy: Record<string, unknown> | undefined) =>
  String(busy?.["adviceLine"] ?? "");

describe("computeRunFigures — failed-run aggregation", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-analysis-failed-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("computes failed-run rate and cause breakdown separately from completed-run elapsed stats", () => {
    const makeOutcome = (
      ts: number,
      workflow: string,
      ending: string,
      totalMinutes: number,
      extra: Record<string, unknown> = {},
    ) => ({
      schema: 3,
      ts,
      kind: "outcome",
      repo: "cbartens/bkit",
      bkit: { version: "6.3.0" },
      by: { workflow, step: `${workflow}-close-workflow` },
      summary: `Workflow ${workflow} ended ${ending}.`,
      run: { parentSha: `${ts}`.padEnd(40, "a").slice(0, 40) },
      time: { start: ts - totalMinutes * 60_000, end: ts, totalMinutes },
      ending,
      ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
      ...extra,
    });

    const statsPath = path.join(tmpDir, "stats.jsonl");
    const rows = [
      makeOutcome(1_700_000_100_001, "build", "done", 40),
      makeOutcome(1_700_000_200_001, "build", "done", 60),
      makeOutcome(1_700_000_300_001, "build", "failed", 2, { cause: "max-attempts" }),
      makeOutcome(1_700_000_400_001, "ship", "failed", 3, { cause: "ci-failed" }),
      makeOutcome(1_700_000_500_001, "build", "failed", 4, { cause: "max-attempts" }),
      makeOutcome(1_700_000_600_001, "utility", "failed", 1, {
        by: { workflow: "utility", step: "manual" },
        cause: "step-error",
      }),
    ];
    fs.writeFileSync(statsPath, rows.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf-8");

    const report = runAnalysis([statsPath]);

    // Completed-run elapsed stats exclude failed runs (only 40 and 60 min).
    expect(report.runs.workflow.elapsed).toMatchObject({
      count: 2,
      meanMinutes: 50,
      minMinutes: 40,
      maxMinutes: 60,
    });

    const wfFailures = Reflect.get(report.runs.workflow, "failures") as
      Record<string, unknown> | undefined;
    expect(wfFailures).toBeDefined();
    expect(wfFailures).toMatchObject({
      failedRuns: 3,
      totalRuns: 5,
      failureRate: 3 / 5,
    });
    expect(rankedEntries(wfFailures?.["byCause"], "cause")).toEqual([
      ["max-attempts", 2],
      ["ci-failed", 1],
    ]);
    expect(rankedEntries(wfFailures?.["byWorkflow"], "workflow")).toEqual(
      expect.arrayContaining([
        ["build", 2],
        ["ship", 1],
      ]),
    );

    const utilFailures = Reflect.get(report.runs.utility, "failures") as
      Record<string, unknown> | undefined;
    expect(utilFailures).toMatchObject({
      failedRuns: 1,
      totalRuns: 1,
      failureRate: 1,
    });
    expect(rankedEntries(utilFailures?.["byCause"], "cause")).toEqual([["step-error", 1]]);

    const failLine = report.reportLines.find((line) =>
      /^\[bkit-analysis\] \[workflow\].*failed/i.test(line),
    );
    expect(failLine).toBeDefined();
    expect(failLine).toContain("3");
    expect(failLine).toContain("5");
  });

  it("computeBuildTimeSplit counts measured idle runs per host and overall", () => {
    const T0 = 1_700_000_000_000;
    const statsPath = path.join(tmpDir, "stats-split-hosts.jsonl");
    const split = (idle: number | null) => ({
      agentWork: 10,
      tests: 2,
      lockWait: 0,
      ownerWait: 0,
      idle,
    });
    const sub = {
      role: "subagent",
      host: "other",
      model: null,
      effort: null,
      agent: "bkit-build-plan-tasks",
      source: "read",
    };
    const main = (host: string) => ({
      role: "main",
      host,
      model: null,
      effort: null,
      source: "read",
    });
    const onHost = (models: unknown[], idx: number, idle: number | null) => ({
      ...makeSplitBuildOutcome(T0, idx, idx * 30, idx * 30 + 20, "done", split(idle)),
      models,
    });
    const rows = [
      onHost([sub, main("codex")], 1, 3),
      onHost([main("codex")], 2, 4),
      onHost([main("codex")], 3, null),
      onHost([main("claude-code")], 4, 5),
      // Cursor holds no per-call times, so its idle is unmeasured.
      onHost([main("cursor")], 5, null),
      // No main model entry: counted under unknown.
      onHost([sub], 6, 6),
    ];
    fs.writeFileSync(statsPath, rows.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf-8");

    const stats = Reflect.get(runAnalysis([statsPath]).runs.workflow, "buildTimeSplit") as Record<
      string,
      unknown
    >;
    // Overall counts stay as they were.
    expect(stats).toMatchObject({ runs: 6, idleMeasuredRuns: 4 });
    // Per host: split build runs and the ones with measured idle; the subagent's host is ignored.
    expect(stats["idleByHost"]).toEqual({
      codex: { runs: 3, idleMeasuredRuns: 2 },
      "claude-code": { runs: 1, idleMeasuredRuns: 1 },
      cursor: { runs: 1, idleMeasuredRuns: 0 },
      unknown: { runs: 1, idleMeasuredRuns: 1 },
    });
  });

  it("computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice", () => {
    const T0 = 1_700_000_000_000;
    const statsPath = path.join(tmpDir, "stats-split.jsonl");
    const rows = [
      // 3 non-failed split builds (2 with numeric idle, 1 with idle: null)
      makeSplitBuildOutcome(
        T0,
        1,
        0,
        20,
        "done",
        { agentWork: 10, tests: 5, lockWait: 1, ownerWait: 2, idle: 2 },
        { slots: 2, heldMinutes: 5, waitMinutes: 1, giveUps: 0 },
      ),
      makeSplitBuildOutcome(
        T0,
        2,
        10,
        30,
        "done",
        { agentWork: 12, tests: 4, lockWait: 2, ownerWait: 0, idle: 2 },
        { slots: 2, heldMinutes: 4, waitMinutes: 2, giveUps: 0 },
      ),
      makeSplitBuildOutcome(
        T0,
        3,
        40,
        60,
        "done",
        { agentWork: 14, tests: 6, lockWait: 0, ownerWait: 0, idle: null },
        { slots: 2, heldMinutes: 6, waitMinutes: 0, giveUps: 0 },
      ),
      // Older unsplit build row: excluded from both buildTimeSplit and testsLockBusy.
      makeSplitBuildOutcome(T0, 4, 70, 90, "done"),
      // Failed split build: excluded from buildTimeSplit, INCLUDED in testsLockBusy.
      makeSplitBuildOutcome(
        T0,
        5,
        50,
        60,
        "failed",
        { agentWork: 2, tests: 5, lockWait: 3, ownerWait: 0, idle: 0 },
        { slots: 2, heldMinutes: 5, waitMinutes: 3, giveUps: 1 },
      ),
    ];
    fs.writeFileSync(statsPath, rows.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf-8");

    const report = runAnalysis([statsPath]);
    const split = Reflect.get(report.runs.workflow, "buildTimeSplit") as
      Record<string, unknown> | undefined;
    expect(split).toBeDefined();
    expect(split).toMatchObject({
      runs: 3,
      idleMeasuredRuns: 2,
      agentWork: { p50: 12, p90: 14 },
      tests: { p50: 5, p90: 6 },
      lockWait: { p50: 1, p90: 2 },
      ownerWait: { p50: 0, p90: 2 },
      idle: { p50: 2, p90: 2 },
    });

    const lockBusy = Reflect.get(report.runs.workflow, "testsLockBusy") as
      Record<string, unknown> | undefined;
    expect(lockBusy).toBeDefined();
    expect(lockBusy).toMatchObject({
      runs: 4,
      slots: 2,
      activeWindowMinutes: 50,
      heldMinutes: 20,
      queueMinutes: 6,
      giveUps: 1,
      peakConcurrentBuilds: 2,
      queueingStartsAtBuilds: 5,
    });
    expect(lockBusy?.["busyShare"]).toBeCloseTo(0.2, 5);
    expect(adviceLineOf(lockBusy)).toMatch(/queueing starts at about/i);
    expect(adviceLineOf(lockBusy)).toContain("5");
  });

  it("guards testsLockBusy against null slots and zero testShare and scopes buildTimeSplit to non-failed runs", () => {
    const T0 = 1_700_000_000_000;

    // Case 1: slots === null
    const nullSlotsPath = path.join(tmpDir, "null-slots.jsonl");
    fs.writeFileSync(
      nullSlotsPath,
      JSON.stringify(makeGuardBuildOutcome(T0, 1, "done", null, 4)) + "\n",
      "utf-8",
    );
    const nullSlotsReport = runAnalysis([nullSlotsPath]);
    const nullSlotsBusy = Reflect.get(nullSlotsReport.runs.workflow, "testsLockBusy") as
      Record<string, unknown> | undefined;
    expect(nullSlotsBusy).toMatchObject({
      runs: 1,
      slots: null,
      busyShare: null,
      queueingStartsAtBuilds: null,
    });
    const nullAdvice = adviceLineOf(nullSlotsBusy);
    expect(nullAdvice.length).toBeGreaterThan(0);
    expect(nullAdvice).not.toMatch(/NaN|Infinity/);

    // Case 2: testShare === 0 (heldMinutes === 0) with slots === 2
    const zeroTestPath = path.join(tmpDir, "zero-test.jsonl");
    fs.writeFileSync(
      zeroTestPath,
      JSON.stringify(makeGuardBuildOutcome(T0, 2, "done", 2, 0)) + "\n",
      "utf-8",
    );
    const zeroTestReport = runAnalysis([zeroTestPath]);
    const zeroTestBusy = Reflect.get(zeroTestReport.runs.workflow, "testsLockBusy") as
      Record<string, unknown> | undefined;
    expect(zeroTestBusy).toMatchObject({
      runs: 1,
      slots: 2,
      busyShare: 0,
      queueingStartsAtBuilds: null,
    });
    const zeroAdvice = adviceLineOf(zeroTestBusy);
    expect(zeroAdvice.length).toBeGreaterThan(0);
    expect(zeroAdvice).not.toMatch(/NaN|Infinity/);

    // Case 3: only failed split build -> excluded from buildTimeSplit, included in testsLockBusy.
    const failedOnlyPath = path.join(tmpDir, "failed-only.jsonl");
    fs.writeFileSync(
      failedOnlyPath,
      JSON.stringify(makeGuardBuildOutcome(T0, 3, "failed", 2, 5)) + "\n",
      "utf-8",
    );
    const failedOnlyReport = runAnalysis([failedOnlyPath]);
    const failedSplit = Reflect.get(failedOnlyReport.runs.workflow, "buildTimeSplit") as
      Record<string, unknown> | undefined;
    const failedBusy = Reflect.get(failedOnlyReport.runs.workflow, "testsLockBusy") as
      Record<string, unknown> | undefined;
    expect(failedSplit).toMatchObject({ runs: 0, idleMeasuredRuns: 0 });
    expect(failedBusy).toMatchObject({ runs: 1, heldMinutes: 5 });
  });

  it("computeTestsLockBusy ignores non-positive slots and keeps queueingStartsAtBuilds consistent with adviceLine when activeWindowMinutes is zero", () => {
    const T0 = 1_700_000_000_000;
    const min = 60_000;

    const makeRow = (
      idx: number,
      slots: number | null,
      heldMinutes: number,
      activeSpans: Array<[number, number]>,
    ): OutcomeRow => ({
      schema: 3,
      ts: T0 + idx * 10 * min,
      kind: "outcome",
      repo: "cbartens/bkit",
      bkit: { version: "6.3.0" },
      by: { workflow: "build", step: "build-close-workflow" },
      summary: `Build lock case #${idx}.`,
      run: { parentSha: `${idx}`.repeat(40).slice(0, 40) },
      time: {
        start: T0 + (idx - 1) * 10 * min,
        end: T0 + idx * 10 * min,
        totalMinutes: 10,
        split: {
          agentWork: 10 - heldMinutes,
          tests: heldMinutes,
          lockWait: 0,
          ownerWait: 0,
          idle: 0,
        },
        activeSpans,
      },
      ending: "done",
      testsLock: { slots, heldMinutes, waitMinutes: 0, giveUps: 0 },
      ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
    });

    // Later rows with slots: 0 or slots: -1 must not overwrite an earlier valid slots: 2.
    const nonPositiveSlots = computeTestsLockBusy([
      makeRow(1, 2, 4, [[T0, T0 + 10 * min]]),
      makeRow(2, 0, 4, [[T0 + 10 * min, T0 + 20 * min]]),
      makeRow(3, -1, 2, [[T0 + 20 * min, T0 + 30 * min]]),
    ]);
    expect(nonPositiveSlots.slots).toBe(2);
    expect(nonPositiveSlots.activeWindowMinutes).toBe(30);
    expect(nonPositiveSlots.heldMinutes).toBe(10);
    expect(nonPositiveSlots.busyShare).toBeCloseTo(10 / 60, 5);
    expect(nonPositiveSlots.queueingStartsAtBuilds).toBe(6);
    expect(nonPositiveSlots.adviceLine).toMatch(/queueing starts at about 6 concurrent builds/i);

    // activeWindowMinutes === 0 with heldMinutes > 0 must not claim "No tests-lock hold time recorded"
    // or return a non-null queueingStartsAtBuilds alongside an "unavailable" adviceLine.
    const zeroWindow = computeTestsLockBusy([makeRow(1, 2, 4, [])]);
    expect(zeroWindow.slots).toBe(2);
    expect(zeroWindow.activeWindowMinutes).toBe(0);
    expect(zeroWindow.heldMinutes).toBe(4);
    expect(zeroWindow.busyShare).toBeNull();
    expect(zeroWindow.adviceLine).not.toMatch(/No tests-lock hold time recorded/i);
    expect(zeroWindow.adviceLine).not.toMatch(/NaN|Infinity/);
    const claimsUnavailable = /unavailable/i.test(zeroWindow.adviceLine);
    expect(zeroWindow.queueingStartsAtBuilds === null).toBe(claimsUnavailable);
    expect([null, 5]).toContain(zeroWindow.queueingStartsAtBuilds);
    expect(/queueing starts at about 5 concurrent builds/i.test(zeroWindow.adviceLine)).toBe(
      zeroWindow.queueingStartsAtBuilds === 5,
    );
  });
});

describe("computeCompactionAdvice and computeAgentContext empty-byAgent guard", () => {
  const compactionOutcome = (ts: number, context: OutcomeRow["context"]): OutcomeRow => ({
    ...outcomeRow(ts, 10, 1),
    by: { workflow: "build", step: "build-close-workflow" },
    context,
  });

  it("computeCompactionAdvice sums advised, unadvised, and unreadable counts across outcome rows and surfaces runFigureLines", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-compaction-advice-"));
    try {
      const rows: OutcomeRow[] = [
        compactionOutcome(1_700_000_001_000, {
          host: "antigravity",
          byAgent: { orchestrator: { peak: 340_000, runs: 2 } },
          windowCrossedAdvised: 2,
          windowCrossedUnadvised: 1,
          sizeUnreadable: 0,
        }),
        compactionOutcome(1_700_000_002_000, {
          host: "opencode",
          byAgent: { orchestrator: { peak: 310_000, runs: 1 } },
          windowCrossedAdvised: 1,
          windowCrossedUnadvised: 0,
          sizeUnreadable: 2,
        }),
        compactionOutcome(1_700_000_003_000, {
          host: "claude-code",
          byAgent: { planner: { peak: 80_000, runs: 1 } },
        }),
      ];

      const summary = computeCompactionAdvice(rows);
      expect(summary).toMatchObject({
        runs: 2,
        advised: 3,
        unadvised: 1,
        unreadable: 2,
      });

      const ledgerPath = path.join(tmpDir, "stats.jsonl");
      fs.writeFileSync(ledgerPath, rows.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf-8");
      const report = runAnalysis([ledgerPath]);
      expect(report.runs.workflow.compactionAdvice).toMatchObject({
        runs: 2,
        advised: 3,
        unadvised: 1,
        unreadable: 2,
      });
      const adviceLine = report.reportLines.find((l) =>
        /compaction.*advised.*unadvised.*unreadable/i.test(l),
      );
      expect(adviceLine).toBeDefined();
      expect(adviceLine).toContain("3");
      expect(adviceLine).toContain("1");
      expect(adviceLine).toContain("2");
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it("computeCompactionAdvice flags midStepDecisionNeeded only when more than 1 in 5 crossing chats went unadvised over the last 20 runs", () => {
    const exactBoundary = computeCompactionAdvice([
      compactionOutcome(1_700_000_010_000, {
        host: "antigravity",
        byAgent: { orchestrator: { peak: 350_000, runs: 5 } },
        windowCrossedAdvised: 4,
        windowCrossedUnadvised: 1,
        sizeUnreadable: 0,
      }),
    ]);
    expect(exactBoundary.midStepDecisionNeeded).toBe(false);

    const noCrossings = computeCompactionAdvice([
      compactionOutcome(1_700_000_011_000, {
        host: "antigravity",
        byAgent: {},
        windowCrossedAdvised: 0,
        windowCrossedUnadvised: 0,
        sizeUnreadable: 2,
      }),
    ]);
    expect(noCrossings.midStepDecisionNeeded).toBe(false);

    const aboveBoundary = computeCompactionAdvice([
      compactionOutcome(1_700_000_012_000, {
        host: "antigravity",
        byAgent: { orchestrator: { peak: 350_000, runs: 9 } },
        windowCrossedAdvised: 7,
        windowCrossedUnadvised: 2,
        sizeUnreadable: 0,
      }),
    ]);
    expect(aboveBoundary.midStepDecisionNeeded).toBe(true);
  });

  it("computeCompactionAdvice ignores runs older than the last 20 recommend-once runs for the mid-step flag", () => {
    const rows: OutcomeRow[] = [];
    for (let i = 0; i < 5; i++) {
      rows.push(
        compactionOutcome(1_700_000_100_000 + i * 1000, {
          host: "antigravity",
          byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
          windowCrossedAdvised: 0,
          windowCrossedUnadvised: 10,
          sizeUnreadable: 0,
        }),
      );
    }
    for (let i = 0; i < 20; i++) {
      rows.push(
        compactionOutcome(1_700_000_200_000 + i * 1000, {
          host: "antigravity",
          byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
          windowCrossedAdvised: 1,
          windowCrossedUnadvised: 0,
          sizeUnreadable: 0,
        }),
      );
    }

    const summary = computeCompactionAdvice(rows);
    expect(summary).toMatchObject({
      runs: 25,
      advised: 20,
      unadvised: 50,
      unreadable: 0,
      midStepDecisionNeeded: false,
    });
  });

  it("computeAgentContext skips unreadable-only empty byAgent runs when counting recorded agent context runs", () => {
    const rows: OutcomeRow[] = [
      compactionOutcome(1_700_000_300_000, {
        host: "antigravity",
        byAgent: {},
        windowCrossedAdvised: 0,
        windowCrossedUnadvised: 0,
        sizeUnreadable: 1,
      }),
      compactionOutcome(1_700_000_301_000, {
        host: "antigravity",
        byAgent: { orchestrator: { peak: 120_000, runs: 1 } },
        windowCrossedAdvised: 0,
        windowCrossedUnadvised: 0,
        sizeUnreadable: 0,
      }),
    ];

    const report = computeAgentContext(rows);
    expect(report.outcomes).toBe(2);
    expect(report.recorded).toBe(1);
    expect(report.byAgent).toEqual([
      { agent: "orchestrator", subagents: 1, runs: 1, peak: 120_000, overCap: 0 },
    ]);
  });
});

describe("computeUnstickStats", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-analysis-unsticks-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions", () => {
    const r1 = {
      ...outcomeRow(1_700_000_010_000, 120, 3),
      unsticks: {
        episodes: 2,
        rows: 3,
        list: [
          {
            episode: "ep-1",
            commits: 2,
            effortBefore: "medium",
            effortAfter: "high",
            modelBefore: "claude-opus-4-7",
            modelAfter: "claude-opus-4-7",
          },
          {
            episode: "ep-2",
            commits: 1,
            effortBefore: "high",
            effortAfter: "xhigh",
            modelBefore: "claude-opus-4-7",
            modelAfter: "claude-opus-4-7",
          },
        ],
      },
    } as OutcomeRow;
    const r2 = {
      ...outcomeRow(1_700_000_020_000, 80, 2),
      unsticks: {
        episodes: 1,
        rows: 1,
        list: [
          {
            episode: "ep-3",
            commits: 1,
            effortBefore: "medium",
            effortAfter: "high",
            modelBefore: "claude-opus-4-7",
            modelAfter: "claude-opus-4-7",
          },
        ],
      },
    } as OutcomeRow;
    const r3 = outcomeRow(1_700_000_030_000, 40, 1);

    const stats = computeUnstickStats([r1, r2, r3]);
    expect(stats.runs).toBe(2);
    expect(stats.episodes).toBe(3);
    expect(stats.rows).toBe(4);
    expect(stats.transitions).toHaveLength(2);
    expect(stats.transitions).toEqual(
      expect.arrayContaining([
        {
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
          episodes: 2,
        },
        {
          effortBefore: "high",
          effortAfter: "xhigh",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
          episodes: 1,
        },
      ]),
    );

    const figures = computeRunFigures([r1, r2, r3], [], []);
    expect(figures.unsticks).toEqual(stats);
  });

  it("computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart", () => {
    const empty = computeUnstickStats([outcomeRow(1_700_000_000_001, 100, 2)]);
    expect(empty).toEqual({ runs: 0, episodes: 0, rows: 0, transitions: [] });

    const wfWithUnsticks = {
      ...outcomeRow(1_700_000_040_000, 100, 2),
      by: { workflow: "build", step: "build-close-workflow" },
      unsticks: {
        episodes: 2,
        rows: 3,
        list: [
          {
            episode: "wf-ep-1",
            commits: 2,
            effortBefore: "medium",
            effortAfter: "high",
            modelBefore: "claude-opus-4-7",
            modelAfter: "claude-opus-4-7",
          },
          {
            episode: "wf-ep-2",
            commits: 1,
            effortBefore: "high",
            effortAfter: "xhigh",
            modelBefore: "claude-opus-4-7",
            modelAfter: "claude-opus-4-7",
          },
        ],
      },
    };
    const wfWithoutUnsticks = {
      ...outcomeRow(1_700_000_045_000, 50, 1),
      by: { workflow: "ship", step: "ship-close-workflow" },
    };
    const utilWithUnsticks = {
      ...outcomeRow(1_700_000_050_000, 60, 1),
      by: { workflow: "utility", step: "utility-close" },
      unsticks: {
        episodes: 1,
        rows: 1,
        list: [
          {
            episode: "util-ep-1",
            commits: 1,
            effortBefore: "medium",
            effortAfter: "high",
            modelBefore: "gpt-5.4",
            modelAfter: "gpt-5.4",
          },
        ],
      },
    };

    const statsPath = path.join(tmpDir, "stats.jsonl");
    fs.writeFileSync(
      statsPath,
      [wfWithUnsticks, wfWithoutUnsticks, utilWithUnsticks]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
      "utf-8",
    );

    const report = runAnalysis([statsPath]);
    expect(report.runs.workflow.unsticks.runs).toBe(1);
    expect(report.runs.workflow.unsticks.episodes).toBe(2);
    expect(report.runs.workflow.unsticks.rows).toBe(3);
    expect(report.runs.utility.unsticks.runs).toBe(1);
    expect(report.runs.utility.unsticks.episodes).toBe(1);
    expect(report.runs.utility.unsticks.rows).toBe(1);
    expect(report.runs.utility.unsticks.transitions).toEqual([
      {
        effortBefore: "medium",
        effortAfter: "high",
        modelBefore: "gpt-5.4",
        modelAfter: "gpt-5.4",
        episodes: 1,
      },
    ]);
  });

  it("computeUnstickStats skips null, non-array list, missing string fields, and non-finite unsticks payloads without throwing or poisoning totals", () => {
    const withUnsticks = (ts: number, unsticks: unknown): OutcomeRow => {
      const row = outcomeRow(ts, 60, 1);
      Object.defineProperty(row, "unsticks", { value: unsticks, enumerable: true });
      return row;
    };

    const validWithMixedList = withUnsticks(1_700_000_060_000, {
      episodes: 1,
      rows: 2,
      list: [
        null,
        { effortBefore: "medium" },
        { effortBefore: 1, effortAfter: "high", modelBefore: "m", modelAfter: "m" },
        {
          episode: "ep-ok",
          commits: 2,
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
        },
      ],
    });

    const stats = computeUnstickStats([
      withUnsticks(1_700_000_051_000, null),
      withUnsticks(1_700_000_052_000, "malformed"),
      withUnsticks(1_700_000_053_000, []),
      withUnsticks(1_700_000_054_000, { episodes: 1, rows: 1 }),
      withUnsticks(1_700_000_055_000, { episodes: 1, rows: 1, list: "not-an-array" }),
      withUnsticks(1_700_000_056_000, { episodes: Number.NaN, rows: 1, list: [] }),
      withUnsticks(1_700_000_057_000, { episodes: Number.POSITIVE_INFINITY, rows: 1, list: [] }),
      withUnsticks(1_700_000_058_000, { episodes: 1, rows: Number.NaN, list: [] }),
      withUnsticks(1_700_000_059_000, { episodes: 1.5, rows: 1, list: [] }),
      withUnsticks(1_700_000_059_500, { episodes: 1, rows: -1, list: [] }),
      validWithMixedList,
    ]);

    expect(stats).toEqual({
      runs: 1,
      episodes: 1,
      rows: 2,
      transitions: [
        {
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
          episodes: 1,
        },
      ],
    });

    const statsPath = path.join(tmpDir, "malformed-unsticks.jsonl");
    fs.writeFileSync(
      statsPath,
      [
        { ...outcomeRow(1_700_000_061_000, 50, 1), unsticks: null },
        { ...outcomeRow(1_700_000_062_000, 50, 1), unsticks: { episodes: 1, rows: 1 } },
        validWithMixedList,
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
      "utf-8",
    );
    const report = runAnalysis([statsPath]);
    expect(report.runs.workflow.unsticks).toEqual(stats);
  });

  it("computeUnstickStats skips malformed unsticks blocks without crashing runAnalysis", () => {
    const statsPath = path.join(tmpDir, "malformed-unsticks-run-analysis.jsonl");
    const validRow = {
      ...outcomeRow(1_700_000_070_000, 90, 2),
      unsticks: {
        episodes: 1,
        rows: 1,
        list: [
          {
            episode: "ep-valid",
            commits: 1,
            effortBefore: "medium",
            effortAfter: "high",
            modelBefore: "claude-opus-4-7",
            modelAfter: "claude-opus-4-7",
          },
          { effortBefore: "medium", effortAfter: 42, modelBefore: "m", modelAfter: "m" },
        ],
      },
    };
    fs.writeFileSync(
      statsPath,
      [
        { ...outcomeRow(1_700_000_071_000, 50, 1), unsticks: null },
        {
          ...outcomeRow(1_700_000_072_000, 50, 1),
          unsticks: { episodes: 1, rows: 1, list: "not-an-array" },
        },
        { ...outcomeRow(1_700_000_073_000, 50, 1), unsticks: { episodes: 0, rows: 0, list: [] } },
        validRow,
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
      "utf-8",
    );

    expect(() => runAnalysis([statsPath])).not.toThrow();
    const report = runAnalysis([statsPath]);
    expect(report.runs.workflow.unsticks).toEqual({
      runs: 1,
      episodes: 1,
      rows: 1,
      transitions: [
        {
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
          episodes: 1,
        },
      ],
    });
  });

  it("aggregates and surfaces outcome.build.testProof counters in bkit stats output", () => {
    const statsPath = path.join(tmpDir, "test-proof-stats.jsonl");
    const run1 = {
      ...outcomeRow(1_700_000_080_000, 120, 3),
      build: {
        testProof: {
          unprovenInput: 2,
          replayAttempted: 2,
          replayRed: 1,
          replayRejectedFloor: 1,
          replaySkippedByReason: {},
          verdictReplayProven: 1,
          verdictHistoryEquivalent: 1,
          verdictOwnerRequired: 0,
          reviewerErrors: 0,
          hashDriftRefusals: 0,
          managerVerifiedClosures: 0,
          ownerWaivers: 0,
        },
      },
    };
    const run2 = {
      ...outcomeRow(1_700_000_090_000, 80, 2),
      build: {
        testProof: {
          unprovenInput: 1,
          replayAttempted: 0,
          replayRed: 0,
          replayRejectedFloor: 0,
          replaySkippedByReason: { "shared-stack": 1 },
          verdictReplayProven: 0,
          verdictHistoryEquivalent: 0,
          verdictOwnerRequired: 1,
          reviewerErrors: 0,
          hashDriftRefusals: 0,
          managerVerifiedClosures: 0,
          ownerWaivers: 1,
        },
      },
    };
    fs.writeFileSync(
      statsPath,
      [run1, run2].map((r) => JSON.stringify(r)).join("\n") + "\n",
      "utf-8",
    );

    const report = runAnalysis([statsPath]);
    expect(report.runs.workflow).toMatchObject({
      testProof: {
        runs: 2,
        unprovenInput: 3,
        replayAttempted: 2,
        replayRed: 1,
        replayRejectedFloor: 1,
        replaySkippedByReason: { "shared-stack": 1 },
        verdictReplayProven: 1,
        verdictHistoryEquivalent: 1,
        verdictOwnerRequired: 1,
        reviewerErrors: 0,
        hashDriftRefusals: 0,
        managerVerifiedClosures: 0,
        ownerWaivers: 1,
      },
    });
    expect(report.reportLines.join("\n")).toMatch(/test[- ]?proof/i);
  });

  it("prints all 12 outcome.build.testProof counters in runFigureLines", () => {
    const statsPath = path.join(tmpDir, "test-proof-all-12.jsonl");
    const run = {
      ...outcomeRow(1_700_000_100_000, 90, 2),
      build: {
        testProof: {
          unprovenInput: 5,
          replayAttempted: 4,
          replayRed: 3,
          replayRejectedFloor: 1,
          replaySkippedByReason: { "no-script": 1 },
          verdictReplayProven: 2,
          verdictHistoryEquivalent: 1,
          verdictOwnerRequired: 1,
          reviewerErrors: 2,
          hashDriftRefusals: 3,
          managerVerifiedClosures: 1,
          ownerWaivers: 1,
        },
      },
    };
    fs.writeFileSync(statsPath, JSON.stringify(run) + "\n", "utf-8");

    const report = runAnalysis([statsPath]);
    const line = report.reportLines.find((l) => l.includes("Test proof:"));
    expect(line).toBeDefined();
    expect(line).toContain("unproven=5");
    expect(line).toContain("attempted=4");
    expect(line).toContain("red=3");
    expect(line).toContain("rejectedFloor=1");
    expect(line).toContain("replayProven=2");
    expect(line).toContain("historyEquivalent=1");
    expect(line).toContain("ownerRequired=1");
    expect(line).toContain("reviewerErrors=2");
    expect(line).toContain("hashDriftRefusals=3");
    expect(line).toContain("managerVerifiedClosures=1");
    expect(line).toContain("ownerWaivers=1");
    expect(line).toContain("skipped(no-script=1)");
  });
});
