// checks/status-holes.test.ts — Tier-3 advisory status-hole detector tests.
//
// Validates the detector's core contract:
//   1. Source derivation: expected set parsed from bkit-ship.md (headings +
//      the step keys its `bkit steps done --step=` calls write), cross-checked
//      against the frozen canonical set — NEVER a parallel table.
//   2. Path-conditional classification: Path A (skip conflict-resolve),
//      Path B (include conflict-resolve), MERGED-on-entry (skip middle),
//      Aborted (workflow-failed), In-progress.
//   3. Hole detection: missing mandatory steps surface; invented names
//      (ship-resume-human-override) surface as unexpected; retry-loop steps
//      (failure-diagnose/remediate) are never holes.
//   4. Advisory / fail-open: CLI exits 0 on a known-holey fixture.
//   5. Aborted runs: pre-abort holes detected, post-abort absences ignored.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

import { DECISION_ROUTES, WORKFLOW_STEPS } from "../commands/workflow/step-table";
import { RED_STEP, TAKEOVER_STEP } from "../commands/workflow/tests";
import { fold, type StatusEvent } from "../ledgers/status";
import { substituteWorkflow } from "../render/trackers";
import {
  SHIP_STEP_ORDER,
  auditRun,
  auditStatusJsonl,
  callWords,
  check,
  classifyRun,
  computeMandatoryForPath,
  contractUnits,
  deriveContract,
  detectHoles,
  formatAdvisoryReport,
  main,
  readCompleteness,
  stepSections,
} from "./status-holes";
import type { StatusRow } from "./status-holes";

// __dirname-anchored (G4) — resolves regardless of vitest's invocation cwd.
const REPO_ROOT = path.resolve(__dirname, "../../../..");
const SHIP_MD_PATH = path.join(REPO_ROOT, ".bkit/core/workflows/bkit-ship.md");
const shipMd = fs.readFileSync(SHIP_MD_PATH, "utf-8");
const FLOWS = ["design", "plan", "build", "debug", "ship"] as const;
const flowMd = (name: string) =>
  fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/workflows", `bkit-${name}.md`), "utf-8");
const tableKeys = (name: (typeof FLOWS)[number]) => [
  ...new Set(WORKFLOW_STEPS[name].flatMap((s) => (s.step ? [s.step] : []))),
];

// ---------------------------------------------------------------------------
// Helpers — build synthetic status.jsonl fixtures
// ---------------------------------------------------------------------------

function row(step: string, extra: Record<string, unknown> = {}): string {
  return JSON.stringify({
    type: "step-done",
    workflow: "ship",
    step,
    status: "DONE",
    at: "2026-07-29T00:00:00Z",
    parentSha: "abc123",
    ...extra,
  });
}

function workflowFailedRow(): string {
  return JSON.stringify({
    type: "workflow-failed",
    workflow: "ship",
    at: "2026-07-29T00:00:00Z",
  });
}

/** Build a complete Path A status.jsonl (no conflict-resolve, no retry steps). */
function pathAStatus(): string {
  return [
    row("ship-start-workflow"),
    row("ship-worktree-setup"),
    row("ship-regression-guard"),
    // Step 3 (Base Check) writes no step-done row — it's a router
    // Step 4 (Integrate) skipped — Path A
    row("ship-deferred-sweep"),
    row("ship-update-docs"),
    row("ship-summary"),
    row("ship-prune-skills"),
    row("ship-bookkeeping-push"),
    row("ship-merge-pr", { verdict: "PASS", attempt: 1, failures: 0 }),
    row("ship-switch-to-dev"),
    row("ship-close-workflow"),
  ].join("\n");
}

/** Build a complete Path B status.jsonl (includes conflict-resolve). */
function pathBStatus(): string {
  return [
    row("ship-start-workflow"),
    row("ship-worktree-setup"),
    row("ship-regression-guard"),
    row("ship-conflict-resolve", { verdict: "PASS" }),
    row("ship-deferred-sweep"),
    row("ship-update-docs"),
    row("ship-summary"),
    row("ship-prune-skills"),
    row("ship-bookkeeping-push"),
    row("ship-merge-pr", { verdict: "PASS", attempt: 1, failures: 0 }),
    row("ship-switch-to-dev"),
    row("ship-close-workflow"),
  ].join("\n");
}

/** Build a MERGED-on-entry status.jsonl (Step 2 detects MERGED → Step 11). */
function mergedOnEntryStatus(): string {
  return [
    row("ship-start-workflow"),
    // Step 2 routes to Step 11 at sub-step 5 (`state` = MERGED) — BEFORE sub-step
    // 8 writes ship-worktree-setup + ship-regression-guard, so neither appears.
    // The explicit marker identifies this path.
    JSON.stringify({ type: "ship-merged-on-entry", workflow: "ship", at: "2026-07-29T00:00:00Z" }),
    // Steps 3–10 skipped entirely — PR was already merged
    row("ship-switch-to-dev"),
    row("ship-close-workflow"),
  ].join("\n");
}

// ---------------------------------------------------------------------------
// 1. Source derivation — the expected set comes from the markdown, not a table
// ---------------------------------------------------------------------------

describe("source derivation", () => {
  it("derives the expected step universe for every workflow", () => {
    for (const name of FLOWS) {
      const contract = deriveContract(flowMd(name), name);
      expect([...contract.universe].sort(), name).toEqual([...tableKeys(name)].sort());
      expect(contract.drift, name).toEqual([]);
      expect(contract.orphanSteps, name).toEqual([]);
    }
    // Build writes three row keys outside its numbered steps by design; the contract names them.
    const build = deriveContract(flowMd("build"), "build");
    expect(build.pauseRows).toEqual([DECISION_ROUTES.build!.step]);
    expect(build.subRows).toEqual([RED_STEP, TAKEOVER_STEP]);
    for (const name of ["design", "plan", "debug", "ship"] as const) {
      const contract = deriveContract(flowMd(name), name);
      expect([...contract.pauseRows, ...contract.subRows], name).toEqual([]);
    }
    expect([...SHIP_STEP_ORDER]).toEqual(tableKeys("ship"));
  });

  it("puts the design grill record call on a branch arm", () => {
    const design = deriveContract(flowMd("design"), "design");
    const records = design.steps
      .flatMap((s) => s.calls)
      .filter((c) => c.noun === "decisions")
      .filter((c) => c.verb === "record");
    expect(records.length).toBeGreaterThan(0);
    for (const call of records) expect(call.branch).toBe(true);
  });

  it("reports table drift without failing", () => {
    const md = ["## 🧠 Step 1 — Start Workflow", '"{BKIT}" steps done --step=ship-invented'].join(
      "\n",
    );
    const contract = deriveContract(md, "ship");
    expect(contract.drift).toContain("source-but-not-table:ship-invented");
    expect(contract.drift).toContain("table-but-not-source:ship-merge-pr");
  });

  it("records every BKIT literal in a step as a required call", () => {
    const md = [
      "## Opening",
      '"{BKIT}" runs context --workflow=x',
      "## 🧠 Step 1 — Start",
      "```bash",
      '"{BKIT}" steps finish --workflow=build --step=build-start-workflow --file="{STATUS}" --number=1 | tee x',
      '"{BKIT}" status route --step=a \\',
      "  --require=verdict",
      "```",
      "### 🔒 Gate 1",
      '"{BKIT}" prs probe',
      "## 🧠 Step 2 — Next",
      '"{BKIT}" branches push --remote=origin',
    ].join("\n");
    const contract = deriveContract(md, "build");
    expect(contract.steps.map((s) => s.number)).toEqual([1, 2]);
    expect(contract.steps[0]!.calls).toEqual([
      {
        noun: "steps",
        verb: "finish",
        flags: ["workflow", "step", "file", "number"],
        position: "pre",
        branch: false,
      },
      {
        noun: "status",
        verb: "route",
        flags: ["step", "require"],
        position: "post",
        branch: false,
      },
      { noun: "prs", verb: "probe", flags: [], position: "post", branch: false },
    ]);
    expect(contract.steps[1]!.calls).toEqual([
      { noun: "branches", verb: "push", flags: ["remote"], position: "pre", branch: false },
    ]);
    expect(contract.workflowCalls).toEqual([
      { noun: "runs", verb: "context", flags: ["workflow"] },
    ]);
  });

  it("derives a required call from each {BKIT} literal of every live step section", () => {
    for (const name of FLOWS) {
      const md = flowMd(name);
      const contract = deriveContract(md, name);
      const inSteps = stepSections(md).reduce((n, s) => n + s.body.split('"{BKIT}"').length - 1, 0);
      // Every literal is a step call or a workflow-level call (calls outside the journal window move there).
      expect(
        contract.steps.reduce((n, s) => n + s.calls.length, 0) + contract.workflowCalls.length,
        name,
        // A "{BKIT}" that is a flag's value (`--bkit="{BKIT}"`) starts no call.
      ).toBe(md.split(/(?<!=)"\{BKIT\}"/).length - 1);
      expect(inSteps, name).toBeGreaterThan(0);
    }
    expect(callWords('steps finish --a="x y" | tee')).toEqual(["steps", "finish", '--a="x y"']);
  });

  it("parses a synthetic md with headings + literals", () => {
    const fakeMd = [
      "## 🧠 Step 1 — Start",
      "```bash",
      '  step:"ship-start-workflow"',
      "```",
      "## 🧠 Step 2 — Setup",
      "```bash",
      '  step:"ship-worktree-setup"',
      "```",
    ].join("\n");
    expect(deriveContract(fakeMd, "ship").universe).toEqual([
      "ship-start-workflow",
      "ship-worktree-setup",
    ]);
  });

  it("leaves a fix agent's gate label out of the universe when its gate step is named", () => {
    const fakeMd = [
      "## 🧠 Step 1 — Gate",
      "```bash",
      '"{BKIT}" tests run --step=build-holistic-gate',
      '"{BKIT}" steps finish --step=build-holistic-gate',
      "```",
      'Context: `"{BKIT}" tests run --since-pass-of=build-holistic-gate,build-holistic-gate-fix --step=build-holistic-gate-fix`',
    ].join("\n");
    expect(deriveContract(fakeMd, "build").universe).toEqual(["build-holistic-gate"]);
  });

  it("keeps a key that ends in -fix when no step names its stem", () => {
    const fakeMd = [
      "## 🧠 Step 1 — Fix",
      "```bash",
      '"{BKIT}" steps finish --step=build-quick-fix',
      "```",
    ].join("\n");
    expect(deriveContract(fakeMd, "build").universe).toEqual(["build-quick-fix"]);
  });

  it("flags a status write that lives outside any numbered step (orphanSteps)", () => {
    const fakeMd = [
      "## 🧠 Step 1 — Start",
      "```bash",
      '  step:"ship-start-workflow"',
      "```",
      "## Appendix — not a numbered step",
      "```bash",
      '  step:"ship-orphaned-write"',
      "```",
    ].join("\n");
    const contract = deriveContract(fakeMd, "ship");
    expect(contract.universe).toEqual(["ship-start-workflow"]);
    expect(contract.orphanSteps).toEqual(["ship-orphaned-write"]);
  });
});

// ---------------------------------------------------------------------------
// 2. Run classification
// ---------------------------------------------------------------------------

describe("classifyRun", () => {
  it("classifies a clean Path A run (no conflict-resolve)", () => {
    const observed = new Set([
      "ship-start-workflow",
      "ship-worktree-setup",
      "ship-regression-guard",
      "ship-deferred-sweep",
      "ship-update-docs",
      "ship-summary",
      "ship-prune-skills",
      "ship-bookkeeping-push",
      "ship-merge-pr",
      "ship-switch-to-dev",
      "ship-close-workflow",
    ]);
    expect(classifyRun(observed, false)).toBe("PATH_A");
  });

  it("classifies a Path B run (conflict-resolve present)", () => {
    const observed = new Set([
      "ship-start-workflow",
      "ship-worktree-setup",
      "ship-regression-guard",
      "ship-conflict-resolve",
      "ship-deferred-sweep",
      "ship-update-docs",
      "ship-summary",
      "ship-prune-skills",
      "ship-bookkeeping-push",
      "ship-merge-pr",
      "ship-switch-to-dev",
      "ship-close-workflow",
    ]);
    expect(classifyRun(observed, false)).toBe("PATH_B");
  });

  it("classifies a MERGED-on-entry run (Step 2 routed to Step 11 before its writes)", () => {
    // bkit-ship.md Step 2 routes on `state` = MERGED at sub-step 5, BEFORE
    // sub-step 8 writes ship-worktree-setup + ship-regression-guard — so a real
    // MERGED-on-entry resume carries neither.
    const observed = new Set(["ship-start-workflow", "ship-switch-to-dev", "ship-close-workflow"]);
    expect(classifyRun(observed, false)).toBe("MERGED_ON_ENTRY");
  });

  it("does NOT read a double hole as MERGED_ON_ENTRY (regression)", () => {
    // A Path A run that dropped BOTH ship-merge-pr and ship-deferred-sweep stays Path A
    // and reports both holes.
    const observed = new Set([
      "ship-start-workflow",
      "ship-worktree-setup",
      "ship-regression-guard",
      "ship-update-docs",
      "ship-summary",
      "ship-prune-skills",
      "ship-bookkeeping-push",
      "ship-switch-to-dev",
      "ship-close-workflow",
    ]);
    expect(classifyRun(observed, false)).toBe("PATH_A");

    const universe = [...SHIP_STEP_ORDER];
    const { missing } = detectHoles(observed, universe, "PATH_A");
    expect(missing).toContain("ship-merge-pr");
    expect(missing).toContain("ship-deferred-sweep");
  });

  it("classifies an aborted run (workflow-failed, no close-workflow)", () => {
    const observed = new Set([
      "ship-start-workflow",
      "ship-worktree-setup",
      "ship-regression-guard",
    ]);
    expect(classifyRun(observed, true)).toBe("ABORTED");
  });

  it("classifies an in-progress run (no close-workflow, no workflow-failed)", () => {
    const observed = new Set(["ship-start-workflow", "ship-worktree-setup"]);
    expect(classifyRun(observed, false)).toBe("IN_PROGRESS");
  });
});

// ---------------------------------------------------------------------------
// 3. Path-conditional mandatory sets
// ---------------------------------------------------------------------------

describe("computeMandatoryForPath", () => {
  const universe = [...SHIP_STEP_ORDER];

  it("Path A excludes conflict-resolve", () => {
    const mandatory = computeMandatoryForPath("PATH_A", universe);
    expect(mandatory.has("ship-conflict-resolve")).toBe(false);
    expect(mandatory.has("ship-merge-pr")).toBe(true);
    expect(mandatory.has("ship-close-workflow")).toBe(true);
  });

  it("Path B includes conflict-resolve", () => {
    const mandatory = computeMandatoryForPath("PATH_B", universe);
    expect(mandatory.has("ship-conflict-resolve")).toBe(true);
  });

  it("MERGED-on-entry excludes the entire middle", () => {
    const mandatory = computeMandatoryForPath("MERGED_ON_ENTRY", universe);
    expect(mandatory.has("ship-conflict-resolve")).toBe(false);
    expect(mandatory.has("ship-deferred-sweep")).toBe(false);
    expect(mandatory.has("ship-merge-pr")).toBe(false);
    expect(mandatory.has("ship-switch-to-dev")).toBe(false);
    expect(mandatory.has("ship-close-workflow")).toBe(true);
  });

  it("ABORTED returns empty mandatory set", () => {
    const mandatory = computeMandatoryForPath("ABORTED", universe);
    expect(mandatory.size).toBe(0);
  });

  it("IN_PROGRESS returns empty mandatory set", () => {
    const mandatory = computeMandatoryForPath("IN_PROGRESS", universe);
    expect(mandatory.size).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// 4. Hole detection — missing mandatory + unexpected invented
// ---------------------------------------------------------------------------

describe("detectHoles", () => {
  const universe = [...SHIP_STEP_ORDER];

  it("reports no holes for a clean Path A run", () => {
    const observed = new Set([
      "ship-start-workflow",
      "ship-worktree-setup",
      "ship-regression-guard",
      "ship-deferred-sweep",
      "ship-update-docs",
      "ship-summary",
      "ship-prune-skills",
      "ship-bookkeeping-push",
      "ship-merge-pr",
      "ship-switch-to-dev",
      "ship-close-workflow",
    ]);
    const { missing, unexpected } = detectHoles(observed, universe, "PATH_A");
    expect(missing).toEqual([]);
    expect(unexpected).toEqual([]);
  });

  it("reports ship-regression-guard as missing when skipped in a completed Path A run", () => {
    const observed = new Set([
      "ship-start-workflow",
      "ship-worktree-setup",
      // ship-regression-guard SKIPPED — this is a real hole
      "ship-deferred-sweep",
      "ship-update-docs",
      "ship-summary",
      "ship-prune-skills",
      "ship-bookkeeping-push",
      "ship-merge-pr",
      "ship-switch-to-dev",
      "ship-close-workflow",
    ]);
    const { missing, unexpected } = detectHoles(observed, universe, "PATH_A");
    expect(missing).toContain("ship-regression-guard");
    expect(unexpected).toEqual([]);
  });

  it("reports conflict-resolve as missing when skipped in a completed Path B run", () => {
    const observed = new Set([
      "ship-start-workflow",
      "ship-worktree-setup",
      "ship-regression-guard",
      // ship-conflict-resolve SKIPPED but merge-pr is present → classified PATH_B
      "ship-deferred-sweep",
      "ship-update-docs",
      "ship-summary",
      "ship-prune-skills",
      "ship-bookkeeping-push",
      "ship-merge-pr",
      "ship-switch-to-dev",
      "ship-close-workflow",
    ]);
    // This set has merge-pr + no conflict-resolve → PATH_A classification.
    // But if we force PATH_B, conflict-resolve is mandatory.
    const { missing } = detectHoles(observed, universe, "PATH_B");
    expect(missing).toContain("ship-conflict-resolve");
  });

  it("surfaces invented step names as unexpected (ship-resume-human-override)", () => {
    const observed = new Set([
      "ship-start-workflow",
      "ship-worktree-setup",
      "ship-regression-guard",
      "ship-deferred-sweep",
      "ship-update-docs",
      "ship-summary",
      "ship-prune-skills",
      "ship-bookkeeping-push",
      "ship-merge-pr",
      "ship-switch-to-dev",
      "ship-close-workflow",
      "ship-resume-human-override", // invented name — not in canonical set
    ]);
    const { missing, unexpected } = detectHoles(observed, universe, "PATH_A");
    expect(missing).toEqual([]);
    expect(unexpected).toContain("ship-resume-human-override");
  });

  it("detectHoles reports a pre-change run's ship-failure rows as unexpected and no step as missing", () => {
    const observed = new Set([
      ...universe.filter((step) => step !== "ship-conflict-resolve"),
      "ship-failure-diagnose",
      "ship-failure-remediate",
    ]);
    const { missing, unexpected } = detectHoles(observed, universe, "PATH_A");
    expect(missing).toEqual([]);
    expect(unexpected).toEqual(["ship-failure-diagnose", "ship-failure-remediate"]);
  });

  it("aborted run: flags pre-abort holes but not post-abort absences", () => {
    const observed = new Set([
      "ship-start-workflow",
      "ship-worktree-setup",
      // ship-regression-guard SKIPPED — this is a hole before the abort
      "ship-deferred-sweep",
      // Run aborted here — merge-pr and everything after is NOT a hole
    ]);
    const { missing } = detectHoles(observed, universe, "ABORTED");
    expect(missing).toContain("ship-regression-guard"); // pre-abort hole
    expect(missing).not.toContain("ship-merge-pr"); // post-abort — not a hole
    expect(missing).not.toContain("ship-close-workflow"); // post-abort — not a hole
  });

  it("in-progress run: no holes reported", () => {
    const observed = new Set(["ship-start-workflow", "ship-worktree-setup"]);
    const { missing, unexpected } = detectHoles(observed, universe, "IN_PROGRESS");
    expect(missing).toEqual([]);
    expect(unexpected).toEqual([]);
  });

  it("an old ship log that recorded ship-switch-to-dev reports no unexpected step", () => {
    const status = pathAStatus();
    const observed = new Set(
      status.split("\n").map((l) => (JSON.parse(l) as { step: string }).step),
    );
    expect(observed).toContain("ship-switch-to-dev");
    // The step order without the retired step, which only the old log still names.
    const current = universe.filter((k) => k !== "ship-switch-to-dev");
    expect(detectHoles(observed, current, "PATH_A").unexpected).toEqual([]);
    // The full audit lists unexpected steps on its own, so it must accept the key too.
    expect(auditStatusJsonl(status, shipMd).unexpected).toEqual([]);
  });

  it("a new ship run without ship-switch-to-dev reports no missing step", () => {
    const status = pathAStatus()
      .split("\n")
      .filter((l) => !l.includes("ship-switch-to-dev"));
    const observed = new Set(status.map((l) => (JSON.parse(l) as { step: string }).step));
    expect(detectHoles(observed, universe, "PATH_A").missing).toEqual([]);
    const merged = new Set(["ship-start-workflow", "ship-close-workflow"]);
    expect(detectHoles(merged, universe, "MERGED_ON_ENTRY").missing).toEqual([]);
    expect(auditStatusJsonl(status.join("\n"), shipMd).missing).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// 5. Full audit — end-to-end with synthetic status.jsonl + real bkit-ship.md
// ---------------------------------------------------------------------------

describe("auditStatusJsonl (end-to-end)", () => {
  it("Path A: no holes against real bkit-ship.md", () => {
    const report = auditStatusJsonl(pathAStatus(), shipMd);
    expect(report.path).toBe("PATH_A");
    expect(report.missing).toEqual([]);
    expect(report.unexpected).toEqual([]);
    expect(report.sourceCanonicalDrift).toEqual([]);
  });

  it("Path A with engine-action rows interleaved: same report", () => {
    const action = JSON.stringify({
      type: "engine-action",
      action: "comment",
      key: "ship/1/ship-start-workflow/-/-/comment",
      hash: "h",
      ref: null,
      at: "2026-05-01T00:00:00Z",
    });
    const withActions = pathAStatus()
      .split("\n")
      .filter((l) => l.trim() !== "")
      .flatMap((l) => [l, action])
      .join("\n");
    expect(auditStatusJsonl(withActions, shipMd)).toEqual(auditStatusJsonl(pathAStatus(), shipMd));
  });

  it("Path B: no holes against real bkit-ship.md", () => {
    const report = auditStatusJsonl(pathBStatus(), shipMd);
    expect(report.path).toBe("PATH_B");
    expect(report.missing).toEqual([]);
    expect(report.unexpected).toEqual([]);
  });

  it("MERGED-on-entry: no holes against real bkit-ship.md", () => {
    const report = auditStatusJsonl(mergedOnEntryStatus(), shipMd);
    expect(report.path).toBe("MERGED_ON_ENTRY");
    expect(report.missing).toEqual([]);
    expect(report.unexpected).toEqual([]);
  });

  it("a pre-change run's ship-failure rows are unexpected against the current ship workflow", () => {
    const status = [
      row("ship-start-workflow"),
      row("ship-worktree-setup"),
      row("ship-regression-guard"),
      row("ship-conflict-resolve", { verdict: "PASS" }),
      row("ship-deferred-sweep"),
      row("ship-update-docs"),
      row("ship-summary"),
      row("ship-prune-skills"),
      row("ship-bookkeeping-push"),
      row("ship-merge-pr", { verdict: "FAIL", attempt: 1, failures: 1 }),
      row("ship-failure-diagnose", { verdict: "PASS", attempt: 1 }),
      row("ship-failure-remediate", { verdict: "PASS", attempt: 1, strategy: "STANDARD" }),
      row("ship-merge-pr", { verdict: "PASS", attempt: 2, failures: 0 }),
      row("ship-switch-to-dev"),
      row("ship-close-workflow"),
    ].join("\n");
    const report = auditStatusJsonl(status, shipMd);
    expect(report.path).toBe("PATH_B");
    expect(report.missing).toEqual([]);
    expect(report.unexpected).toEqual(["ship-failure-diagnose", "ship-failure-remediate"]);
    expect([...report.sourceUniverse].sort()).toEqual([...SHIP_STEP_ORDER].sort());
  });

  it("holey fixture: ship-regression-guard missing surfaces in advisory report", () => {
    const holey = [
      row("ship-start-workflow"),
      row("ship-worktree-setup"),
      // ship-regression-guard SKIPPED
      row("ship-deferred-sweep"),
      row("ship-merge-pr", { verdict: "PASS" }),
      row("ship-switch-to-dev"),
      row("ship-update-docs"),
      row("ship-summary"),
      row("ship-prune-skills"),
      row("ship-close-workflow"),
    ].join("\n");
    const report = auditStatusJsonl(holey, shipMd);
    expect(report.path).toBe("PATH_A");
    expect(report.missing).toContain("ship-regression-guard");
    const formatted = formatAdvisoryReport(report);
    expect(formatted).toContain("ADVISORY");
    expect(formatted).toContain("ship-regression-guard");
  });

  it("invented name (ship-resume-human-override) surfaces as unexpected", () => {
    const withInvented = pathAStatus() + "\n" + row("ship-resume-human-override");
    const report = auditStatusJsonl(withInvented, shipMd);
    expect(report.unexpected).toContain("ship-resume-human-override");
  });

  it("aborted run with pre-abort hole detected", () => {
    const aborted = [
      row("ship-start-workflow"),
      row("ship-worktree-setup"),
      // ship-regression-guard SKIPPED — hole before abort
      row("ship-deferred-sweep"),
      workflowFailedRow(),
    ].join("\n");
    const report = auditStatusJsonl(aborted, shipMd);
    expect(report.path).toBe("ABORTED");
    expect(report.missing).toContain("ship-regression-guard");
  });

  it("empty status.jsonl → IN_PROGRESS, no holes, no crash", () => {
    const report = auditStatusJsonl("", shipMd);
    expect(report.path).toBe("IN_PROGRESS");
    expect(report.missing).toEqual([]);
    expect(report.unexpected).toEqual([]);
  });

  it("unparseable lines skipped without crash", () => {
    const junk = [
      "not json at all",
      row("ship-start-workflow"),
      "{ broken json",
      row("ship-close-workflow"),
    ].join("\n");
    const report = auditStatusJsonl(junk, shipMd);
    // start-workflow + close-workflow, no merge-pr → MERGED_ON_ENTRY
    expect(report.observed).toContain("ship-start-workflow");
    expect(report.observed).toContain("ship-close-workflow");
  });
});

// ---------------------------------------------------------------------------
// 6. Advisory report format
// ---------------------------------------------------------------------------

describe("formatAdvisoryReport", () => {
  it("includes ADVISORY prefix + fail-open note", () => {
    const report = auditStatusJsonl(pathAStatus(), shipMd);
    const formatted = formatAdvisoryReport(report);
    expect(formatted).toContain("ADVISORY");
    expect(formatted).toContain("fail-open");
  });

  it("includes path classification in output", () => {
    const report = auditStatusJsonl(pathBStatus(), shipMd);
    const formatted = formatAdvisoryReport(report);
    expect(formatted).toContain("PATH_B");
  });
});

// ---------------------------------------------------------------------------
// 7. CLI main() — advisory / fail-open (Done-when: exits 0 on holey fixture)
// ---------------------------------------------------------------------------

describe("CLI main() — advisory exit 0", () => {
  it("exits 0 with advisory output on a known-holey fixture (no throw)", () => {
    // Build a holey status.jsonl in a temp file
    const tmpFile = path.join(
      fs.mkdtempSync(path.join(require("node:os").tmpdir(), "bkit-shd-")),
      "status.jsonl",
    );
    const holey = [
      row("ship-start-workflow"),
      row("ship-worktree-setup"),
      // ship-regression-guard SKIPPED — hole
      row("ship-deferred-sweep"),
      row("ship-merge-pr", { verdict: "PASS" }),
      row("ship-switch-to-dev"),
      row("ship-update-docs"),
      row("ship-summary"),
      row("ship-prune-skills"),
      row("ship-close-workflow"),
    ].join("\n");
    fs.writeFileSync(tmpFile, holey, "utf-8");

    // Capture stdout — main() must NOT throw and must write advisory output
    const originalWrite = process.stdout.write.bind(process.stdout);
    let captured = "";
    process.stdout.write = ((chunk: unknown) => {
      captured += String(chunk);
      return true;
    }) as typeof process.stdout.write;
    try {
      // main() never throws (fail-open) — if it did, the test fails
      main(["node", "checks/status-holes.ts", tmpFile]);
    } finally {
      process.stdout.write = originalWrite;
    }
    // Verify advisory output appeared
    expect(captured).toContain("ADVISORY");
    expect(captured).toContain("ship-regression-guard"); // the hole surfaced
    // No explicit exit code assertion — main() returning = exit 0 (no process.exit)
  });

  it("finds bkit-ship.md from the built dist/ layout, not only from source", () => {
    const pkgRoot = path.resolve(__dirname, "../../../..");
    const built = path.join(pkgRoot, "dist", "checks", "status-holes.js");
    expect(fs.existsSync(built), `${built} missing — run pnpm build`).toBe(true);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-shd-dist-"));
    try {
      const status = path.join(dir, "status.jsonl");
      fs.writeFileSync(status, [row("ship-start-workflow"), row("ship-close-workflow")].join("\n"));
      const r = spawnSync(process.execPath, [built, status], { cwd: dir, encoding: "utf-8" });
      expect(r.status, r.stderr).toBe(0);
      expect(r.stdout).not.toContain("not found");
      expect(r.stdout).toContain("ADVISORY");
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it("main() with no args writes skip message and returns (exit 0)", () => {
    const originalWrite = process.stdout.write.bind(process.stdout);
    let captured = "";
    process.stdout.write = ((chunk: unknown) => {
      captured += String(chunk);
      return true;
    }) as typeof process.stdout.write;
    try {
      main(["node", "checks/status-holes.ts"]);
    } finally {
      process.stdout.write = originalWrite;
    }
    expect(captured).toContain("skipping");
  });

  it("main() with missing file writes skip message and returns (exit 0)", () => {
    const originalWrite = process.stdout.write.bind(process.stdout);
    let captured = "";
    process.stdout.write = ((chunk: unknown) => {
      captured += String(chunk);
      return true;
    }) as typeof process.stdout.write;
    try {
      main(["node", "checks/status-holes.ts", "/nonexistent/path/status.jsonl"]);
    } finally {
      process.stdout.write = originalWrite;
    }
    expect(captured).toContain("skipping");
  });
});

describe("step conditionality", () => {
  // Step numbers whose section carries a column-0 marker (or a `(Path X only)` heading).
  const CONDITIONAL_STEPS = {
    design: [7, 11, 12],
    plan: [8],
    build: [6, 9, 13, 14, 15, 16],
    debug: [4, 5, 6, 7, 8, 9, 10, 11],
    ship: [4],
  } as const;

  it("classifies a step conditional only under the column-0 marker rule", () => {
    for (const name of FLOWS) {
      const contract = deriveContract(flowMd(name), name);
      expect(
        contract.steps.filter((s) => s.conditional).map((s) => s.number),
        name,
      ).toEqual([...CONDITIONAL_STEPS[name]]);
    }
    const md = [
      "## 🧠 Step 1 — Plain",
      "   **Skip if** `ISSUE_ID` empty. Indented sub-step marker.",
      "## 🧠 Step 2 — Column zero",
      "text",
      "**Skip if** `X` empty.",
      "## 🧠 Step 3 — Heading marker (Path B only)",
      "text",
      "## 🧠 Step 4 — Run",
      "**Run only if** `Y`.",
      "## Failure Path",
      "**Run only if** `Z`.",
      "## 🧠 Step 5 — Last",
    ].join("\n");
    expect(deriveContract(md, "ship").steps.map((s) => [s.number, s.conditional])).toEqual([
      [1, false],
      [2, true],
      [3, true],
      [4, true],
      [5, false],
    ]);
    // A marker added in a non-step section changes no verdict.
    const base = deriveContract(md.replace("**Run only if** `Z`.", "text"), "ship");
    expect(deriveContract(md, "ship").steps).toEqual(base.steps);
  });

  it("does not report a conditional step as a step hole", () => {
    const md = [
      "## 🧠 Step 1 — Start",
      '"{BKIT}" steps done --step=build-start-workflow',
      "## 🧠 Step 2 — Maybe",
      "**Skip if** `X`.",
      '"{BKIT}" steps done --step=build-maybe',
      "## 🧠 Step 3 — Always",
      '"{BKIT}" steps done --step=build-always',
      "## 🧠 Step 4 — Close",
      '"{BKIT}" steps done --step=build-close-workflow',
    ].join("\n");
    const rows = ["build-start-workflow", "build-close-workflow"].map((step) => ({
      type: "step-done",
      workflow: "build",
      step,
    }));
    const report = auditRun(rows, "build", md);
    expect(report.missing).toEqual(["build-always"]);
  });
});

describe("resume re-run of a red group gate", () => {
  it("reports no hole for a build-decision row followed by a second build-group-gate row under the same verify attempt", () => {
    const md = [
      "## 🧠 Step 1 — Start",
      '"{BKIT}" steps done --step=build-start-workflow',
      "## 🧠 Step 8 — Verify",
      '"{BKIT}" steps finish --step=build-plan-verify',
      '"{BKIT}" steps finish --step=build-group-gate',
      '"{BKIT}" steps finish --step=build-decision',
      "## 🧠 Step 17 — Close",
      '"{BKIT}" steps done --step=build-close-workflow',
    ].join("\n");
    const rows = [
      { step: "build-start-workflow" },
      { step: "build-plan-verify", attempt: 1, group: 1 },
      { step: "build-group-gate", attempt: 1, group: 1, verdict: "FAIL" },
      { step: "build-decision", attempt: 1 },
      { step: "build-group-gate", attempt: 1, group: 1, verdict: "PASS" },
      { step: "build-close-workflow" },
    ].map((r) => ({ type: "step-done", workflow: "build", ...r }));
    const report = auditRun(rows, "build", md);
    expect(report.missing).toEqual([]);
    expect(report.unexpected).toEqual([]);
  });
});

describe("CLI sweep summary", () => {
  const capture = (args: string[]): string => {
    const originalWrite = process.stdout.write.bind(process.stdout);
    let captured = "";
    process.stdout.write = ((chunk: unknown) => {
      captured += String(chunk);
      return true;
    }) as typeof process.stdout.write;
    try {
      main(["node", "checks/status-holes.ts", ...args]);
    } finally {
      process.stdout.write = originalWrite;
    }
    return captured;
  };
  const flowRow = (workflow: string, step: string) =>
    JSON.stringify({
      type: "step-done",
      workflow,
      step,
      status: "DONE",
      at: "2026-07-29T00:00:00Z",
    });

  it("prints a sweep summary line and exits 0", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-shd-sweep-"));
    try {
      const write = (name: string, body: string) => {
        const p = path.join(dir, name);
        fs.writeFileSync(p, body, "utf-8");
        return p;
      };
      const holeyShip = write(
        "a.jsonl",
        [row("ship-start-workflow"), row("ship-worktree-setup"), row("ship-close-workflow")].join(
          "\n",
        ),
      );
      // One file, two holey runs of two other workflows.
      const mixed = write(
        "b.jsonl",
        [
          flowRow("debug", "debug-start-workflow"),
          flowRow("debug", "debug-close-workflow"),
          flowRow("plan", "plan-start-workflow"),
          flowRow("plan", "plan-close-workflow"),
        ].join("\n"),
      );
      const junk = write("c.jsonl", "not json\n");
      const clean = write("d.jsonl", pathAStatus());
      const out = capture([holeyShip, mixed, junk, clean]);
      expect(out).toContain("[bkit-status-holes] sweep: 4 file(s), 3 holey\n");
      expect(out.match(/\[bkit-status-holes\] sweep:/g)).toHaveLength(1);
      expect(out).toContain(`${junk}: no workflow rows`);
      expect(out).toContain("debug");
      expect(out).toContain("plan");
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it("checks each run of one workflow in a file on its own", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-shd-runs-"));
    try {
      const keys = contractUnits(deriveContract(flowMd("build"), "build")).flatMap((u) => u.keys);
      const at = (h: number, s: number) =>
        `2026-07-29T0${h}:${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}Z`;
      const step = (key: string, when: string) =>
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: key,
          status: "DONE",
          at: when,
        });
      const start = (when: string) =>
        JSON.stringify({ type: "workflow-started", workflow: "build", at: when });
      // A full run 1, then a run 2 that recorded only its close.
      const file = path.join(dir, "status.jsonl");
      fs.writeFileSync(
        file,
        [
          start(at(0, 0)),
          ...keys.map((k, i) => step(k, at(0, i + 1))),
          start(at(1, 0)),
          step("build-close-workflow", at(1, 1)),
        ].join("\n"),
        "utf-8",
      );
      const out = capture([file]);
      expect(out).toContain("[bkit-status-holes] sweep: 1 file(s), 1 holey\n");
      expect(out.match(/ {2}workflow: build/g)).toHaveLength(2);
      expect(out).toContain("  missing: none");
      expect(out).toMatch(/missing \(mandatory for COMPLETED\): .*build-branch-sync/);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

// ---------------------------------------------------------------------------
// Completeness check — rows + contract → verdict
// ---------------------------------------------------------------------------

describe("check — hole classes", () => {
  const AT = "2026-10-29T00:00:00Z";
  const stepRow = (workflow: string, step: string, extra: Record<string, unknown> = {}) => ({
    type: "step-done",
    workflow,
    step,
    status: "DONE",
    at: AT,
    ...extra,
  });
  const callRow = (workflow: string, noun: string, verb: string) => ({
    type: "engine-call",
    workflow,
    at: AT,
    noun,
    verb,
    flags: [],
  });
  const fence = (...calls: string[]) => ["```bash", ...calls.map((c) => `"{BKIT}" ${c}`), "```"];
  const FINISH = (key: string, n: number) =>
    `steps finish --workflow=build --step=${key} --number=${n}`;

  it("audits evidence-first debug rounds without requiring a local discovery run", () => {
    const md = [
      "## Step 1 — Run Tests",
      ...fence(
        "tests run --ci-run=123 --ci-url=https://github.com/example/example/actions/runs/123/attempts/2",
        "steps finish --workflow=debug --step=debug-run-tests --number=1",
      ),
      "## Step 2 — Fetch Context",
      ...fence(
        "context fetch --context=ci",
        "steps finish --workflow=debug --step=context-fetch --number=2",
      ),
      "## Step 3 — Diagnose",
      ...fence("steps finish --workflow=debug --step=debug-failure-diagnose --number=3"),
      "## Step 4 — Close",
      ...fence("steps finish --workflow=debug --step=debug-close-workflow --number=4"),
    ].join("\n");
    const selection = {
      mode: "ci",
      provider: "github",
      repo: "example/example",
      runId: "123",
      runAttempt: 2,
      runUrl: "https://github.com/example/example/actions/runs/123/attempts/2",
      workflowId: "456",
      workflowPath: ".github/workflows/consumer-ci.yml",
      headBranch: "fix/ci",
      headSha: "a".repeat(40),
      conclusion: "failure",
      redTiers: ["integration"],
      via: "prompt-run",
    };
    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "debug", at: AT },
      { type: "workflow-meta", workflow: "debug", at: AT, ciSelection: selection, ciGeneration: 1 },
      callRow("debug", "tests", "run"),
      {
        type: "test-run",
        workflow: "debug",
        at: AT,
        step: "debug-run-tests",
        source: "ci",
        scope: "ci:123",
        verdict: "FAIL",
        exitCode: null,
        failures: null,
        ciRun: "123",
        ciUrl: selection.runUrl,
        repo: selection.repo,
        workflowId: selection.workflowId,
        workflowPath: selection.workflowPath,
        headSha: selection.headSha,
        gate: null,
        runAttempt: 2,
        ciGeneration: 1,
        artifact: "logs/ci-round-1.md",
        log: "logs/ci-round-1.md",
        attempt: 1,
        run: 1,
      },
      callRow("debug", "steps", "finish"),
      stepRow("debug", "debug-run-tests", {
        source: "ci",
        scope: "ci:123",
        verdict: "FAIL",
        attempt: 1,
        ciGeneration: 1,
        artifacts: ["logs/ci-round-1.md"],
      }),
      callRow("debug", "context", "fetch"),
      callRow("debug", "steps", "finish"),
      stepRow("debug", "context-fetch", { attempt: 1, artifacts: ["logs/context-ci-1.md"] }),
      callRow("debug", "steps", "finish"),
      stepRow("debug", "debug-failure-diagnose", {
        attempt: 1,
        strategy: "STANDARD",
        ciGeneration: 1,
      }),
      callRow("debug", "steps", "finish"),
      stepRow("debug", "debug-close-workflow"),
    ];
    const contract = deriveContract(md, "debug");
    expect(check(rows, contract).verdict).toBe("CLEAN");
    expect(auditRun(rows, "debug", md).missing).toEqual([]);
    expect(
      check(
        rows.filter((value) => value.type !== "test-run"),
        contract,
      ).verdict,
    ).toBe("HOLEY");
    const missingContext = rows.filter((value) => value.noun !== "context");
    expect(
      check(missingContext, contract).evidenceHoles.some((hole) => hole.step === "context-fetch"),
    ).toBe(true);
    const evidenceIndex = rows.findIndex((value) => value.type === "test-run");
    const forged = [...rows];
    forged[evidenceIndex] = { ...rows[evidenceIndex]!, ciGeneration: 2 };
    expect(check(forged, contract).verdict).toBe("HOLEY");
  });

  it("a counted CI round with its step-done row raises no CI evidence hole", () => {
    const md = [
      "## Step 1 — Run Tests",
      ...fence(
        "tests run --ci-run=123 --ci-url=https://github.com/example/example/actions/runs/123/attempts/2",
        "steps finish --workflow=debug --step=debug-run-tests --number=1",
      ),
    ].join("\n");
    const selection = {
      mode: "ci",
      provider: "github",
      repo: "example/example",
      runId: "123",
      runAttempt: 2,
      runUrl: "https://github.com/example/example/actions/runs/123/attempts/2",
      workflowId: "456",
      workflowPath: ".github/workflows/consumer-ci.yml",
      headBranch: "fix/ci",
      headSha: "a".repeat(40),
      conclusion: "failure",
      redTiers: ["integration"],
      failedJobCount: 2,
      via: "prompt-run",
    };
    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "debug", at: AT },
      { type: "workflow-meta", workflow: "debug", at: AT, ciSelection: selection, ciGeneration: 1 },
      callRow("debug", "tests", "run"),
      {
        type: "test-run",
        workflow: "debug",
        at: AT,
        step: "debug-run-tests",
        source: "ci",
        scope: "ci:123",
        verdict: "FAIL",
        exitCode: null,
        failures: 2,
        ciRun: "123",
        ciUrl: selection.runUrl,
        repo: selection.repo,
        workflowId: selection.workflowId,
        workflowPath: selection.workflowPath,
        headSha: selection.headSha,
        gate: null,
        runAttempt: 2,
        ciGeneration: 1,
        artifact: "logs/ci-round-1.md",
        log: "logs/ci-round-1.md",
        attempt: 1,
        run: 1,
      },
      callRow("debug", "steps", "finish"),
      stepRow("debug", "debug-run-tests", {
        source: "ci",
        scope: "ci:123",
        verdict: "FAIL",
        failures: 2,
        attempt: 1,
        ciGeneration: 1,
        artifacts: ["logs/ci-round-1.md"],
      }),
    ];
    const contract = deriveContract(md, "debug");
    const holes = check(rows, contract).evidenceHoles;
    expect(holes.filter((hole) => hole.step === "debug-run-tests")).toEqual([]);
    expect(holes.some((hole) => JSON.stringify(hole).includes("tests run --ci-run"))).toBe(false);
  });

  const contextSelection = {
    mode: "ci",
    provider: "github",
    repo: "example/example",
    runId: "123",
    runAttempt: 2,
    runUrl: "https://github.com/example/example/actions/runs/123/attempts/2",
    workflowId: "456",
    workflowPath: ".github/workflows/consumer-ci.yml",
    headBranch: "fix/ci",
    headSha: "a".repeat(40),
    conclusion: "failure",
    redTiers: ["integration"],
    via: "prompt-run",
  };
  const contextRound: StatusRow = {
    type: "test-run",
    workflow: "debug",
    at: AT,
    step: "debug-run-tests",
    source: "ci",
    scope: "ci:123",
    verdict: "FAIL",
    exitCode: null,
    failures: null,
    ciRun: "123",
    ciUrl: contextSelection.runUrl,
    repo: contextSelection.repo,
    workflowId: contextSelection.workflowId,
    workflowPath: contextSelection.workflowPath,
    headSha: contextSelection.headSha,
    gate: null,
    runAttempt: 2,
    ciGeneration: 1,
    artifact: "logs/ci-round-1.md",
    log: "logs/ci-round-1.md",
    attempt: 1,
    run: 1,
  };

  it.each([
    ["local replacement", { mode: "local", reason: "explicit-local" }, 2],
    ["new generation", contextSelection, 2],
    ["changed identity", { ...contextSelection, headSha: "b".repeat(40) }, 1],
    ["invalid selection", { mode: "ci" }, 1],
  ])("ignores stale CI context-fetch requirements after %s", (_name, selection, generation) => {
    const md = [
      "## Step 1 — Fetch Context",
      ...fence("steps finish --workflow=debug --step=context-fetch --number=1"),
    ].join("\n");
    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "debug", at: AT },
      {
        type: "workflow-meta",
        workflow: "debug",
        at: AT,
        ciSelection: contextSelection,
        ciGeneration: 1,
      },
      contextRound,
      {
        type: "workflow-meta",
        workflow: "debug",
        at: AT,
        ciSelection: selection,
        ciGeneration: generation,
      },
      callRow("debug", "steps", "finish"),
      stepRow("debug", "context-fetch"),
    ];
    expect(check(rows, deriveContract(md, "debug")).evidenceHoles).toEqual([]);
  });

  /** Calls and row of every step section of a workflow, in markdown order, each step on its first arm. */
  const replay = (name: (typeof FLOWS)[number], withBranches: boolean): StatusRow[] => {
    return contractUnits(deriveContract(flowMd(name), name)).flatMap((u) => {
      const take = (position: "pre" | "post") =>
        u.calls
          .filter((c) => c.position === position)
          .filter((c) => withBranches || !c.branch)
          // A fresh run finds no active run at `workflows start`, so the journal never holds it.
          .filter((c) => !(c.noun === "workflows" && c.verb === "start"))
          .map((c) => callRow(name, c.noun, c.verb) as StatusRow);
      // A post call sits below the step's own finish line, so it follows the step's first row
      // and precedes a row an arm below it writes (build Step 8's group gate).
      // A secondary writer only a branch reaches (build-group-gate) writes its row on that branch.
      const [first, ...rest] = u.keys
        .filter((k, i) => withBranches || i === 0 || !u.branchOnlyKeys.includes(k))
        .map((k) => stepRow(name, k) as StatusRow);
      return [...take("pre"), ...(first ? [first] : []), ...take("post"), ...rest];
    });
  };

  /** Rows of a run that journals every unconditional call of the workflow rendered for `none`. */
  const noneRows = (name: (typeof FLOWS)[number]): StatusRow[] => {
    const rendered = substituteWorkflow(flowMd(name), "none").output;
    return contractUnits(deriveContract(rendered, name)).flatMap((u) => {
      const take = (position: "pre" | "post") =>
        u.calls
          .filter((c) => c.position === position)
          .filter((c) => !c.branch)
          .filter((c) => `${c.noun} ${c.verb}` !== "workflows start")
          .map((c) => callRow(name, c.noun, c.verb) as StatusRow);
      return [...take("pre"), ...u.keys.map((k) => stepRow(name, k) as StatusRow), ...take("post")];
    });
  };

  it("a tracker-none run that journals every rendered call is CLEAN", () => {
    for (const name of ["design", "plan", "debug", "ship"] as const) {
      const verdict = check(noneRows(name), deriveContract(flowMd(name), name, "none"));
      expect(verdict.evidenceHoles, name).toEqual([]);
      expect(verdict.verdict, name).toBe("CLEAN");
    }
  });

  it("names an evidence hole with its missing calls", () => {
    const md = [
      "## 🧠 Step 1 — Verify",
      ...fence("tests run --gate=a", FINISH("build-a", 1)),
      "## 🧠 Step 2 — Close",
      ...fence(FINISH("build-close-workflow", 2)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    const holey = check(
      [
        callRow("build", "steps", "finish"),
        stepRow("build", "build-a"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-close-workflow"),
      ] as StatusRow[],
      contract,
    );
    expect(holey.verdict).toBe("HOLEY");
    expect(holey.evidenceHoles).toHaveLength(1);
    expect(holey.evidenceHoles[0]).toMatchObject({ step: "build-a", number: 1 });
    expect(holey.evidenceHoles[0]!.missing.map((c) => `${c.noun} ${c.verb}`)).toEqual([
      "tests run",
    ]);
    const whole = check(
      [
        callRow("build", "tests", "run"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-a"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-close-workflow"),
      ] as StatusRow[],
      contract,
    );
    expect(whole.evidenceHoles).toEqual([]);
    expect(whole.verdict).toBe("CLEAN");
  });

  it("a run whose journal starts mid-run reports no evidence hole for steps finished before its first engine-call row", () => {
    const md = [
      "## 🧠 Step 1 — Setup",
      ...fence("tests run --gate=a", FINISH("build-worktree-setup", 1)),
      "## 🧠 Step 2 — Verify",
      ...fence("tests run --gate=b", FINISH("build-b", 2)),
      "## 🧠 Step 3 — Close",
      ...fence(FINISH("build-close-workflow", 3)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    const midRun = check(
      [
        stepRow("build", "build-worktree-setup"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-b"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-close-workflow"),
      ] as StatusRow[],
      contract,
    );
    expect(midRun.preJournal).toBe(false);
    expect(midRun.evidenceHoles.map((h) => h.step)).toEqual(["build-b"]);
    const none = check(
      [stepRow("build", "build-worktree-setup"), stepRow("build", "build-b")] as StatusRow[],
      contract,
    );
    expect(none.preJournal).toBe(true);
  });

  it("a run whose journal saw only ambient calls reports no evidence hole for steps whose finish call was not journaled", () => {
    const md = [
      "## 🧠 Step 1 — Setup",
      ...fence("tests run --gate=a", FINISH("build-worktree-setup", 1)),
      "## 🧠 Step 2 — Verify",
      ...fence("tests run --gate=b", FINISH("build-b", 2)),
      "## 🧠 Step 3 — Close",
      ...fence(FINISH("build-close-workflow", 3)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    const ambient = check(
      [
        callRow("build", "disk", "prune"),
        stepRow("build", "build-worktree-setup"),
        callRow("build", "disk", "prune"),
        stepRow("build", "build-b"),
        stepRow("build", "build-close-workflow"),
      ] as StatusRow[],
      contract,
    );
    expect(ambient.evidenceHoles).toEqual([]);
    expect(ambient.verdict).toBe("CLEAN");
    const journaledWriter = check(
      [
        callRow("build", "disk", "prune"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-b"),
        stepRow("build", "build-close-workflow"),
      ] as StatusRow[],
      contract,
    );
    expect(journaledWriter.evidenceHoles.map((h) => h.step)).toEqual(["build-b"]);
  });

  it("a visit whose row writer sits below workflows close is judged steps-only when the journal saw none of its calls", () => {
    const md = [
      "## 🧠 Step 1 — Verify",
      ...fence("tests run --gate=a", FINISH("build-a", 1)),
      "## 🤖 Step 2 — Close Workflow & Create PR",
      ...fence(
        "prs probe --base=dev",
        "workflows close --workflow=build",
        "steps done --workflow=build --step=build-create-pr",
        "steps done --workflow=build --step=build-close-workflow",
      ),
    ].join("\n");
    const contract = deriveContract(md, "build");
    const head = [
      callRow("build", "tests", "run"),
      callRow("build", "steps", "finish"),
      stepRow("build", "build-a"),
    ];
    const unjournaled = check(
      [
        ...head,
        stepRow("build", "build-create-pr"),
        stepRow("build", "build-close-workflow"),
      ] as StatusRow[],
      contract,
    );
    expect(unjournaled.evidenceHoles).toEqual([]);
    expect(unjournaled.verdict).toBe("CLEAN");
    const journaled = check(
      [
        ...head,
        callRow("build", "workflows", "close"),
        stepRow("build", "build-create-pr"),
        stepRow("build", "build-close-workflow"),
      ] as StatusRow[],
      contract,
    );
    expect(journaled.verdict).toBe("HOLEY");
    expect(journaled.evidenceHoles[0]!.missing.map((c) => `${c.noun} ${c.verb}`)).toEqual([
      "prs probe",
    ]);
  });

  it("reports a missing required step as a step hole", () => {
    const md = [
      "## 🧠 Step 1 — Start",
      ...fence(FINISH("build-a", 1)),
      "## 🧠 Step 2 — Required",
      ...fence(FINISH("build-b", 2)),
      "## 🧠 Step 3 — Conditional",
      "**Skip if** nothing to do.",
      ...fence(FINISH("build-c", 3)),
      "## 🧠 Step 4 — Close",
      ...fence(FINISH("build-close-workflow", 4)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    const closed = check(
      [stepRow("build", "build-a"), stepRow("build", "build-close-workflow")] as StatusRow[],
      contract,
    );
    expect(closed.stepHoles).toEqual(["build-b"]);
    expect(closed.holey).toBe(true);
    // Not closed and not failed: nothing is a hole yet.
    const open = check([stepRow("build", "build-a")] as StatusRow[], contract);
    expect(open.stepHoles).toEqual([]);
    // Failed run: only steps before the last observed one count.
    const failed = check(
      [
        stepRow("build", "build-a"),
        { type: "workflow-failed", workflow: "build", at: AT } as StatusRow,
      ],
      contract,
    );
    expect(failed.stepHoles).toEqual([]);
  });

  it("reports unexercised calls without marking the run holey", () => {
    const md = [
      "## 🧠 Step 1 — Route",
      "1. Probe:",
      ...fence("prs probe"),
      "   Route:",
      "   - **If** red:",
      "     ```bash",
      '     "{BKIT}" counters route --a=1',
      "     ```",
      "   - **Else** → next.",
      "## 🧠 Step 2 — Close",
      ...fence(FINISH("build-close-workflow", 2)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    expect(contract.steps[0]!.calls.map((c) => [c.verb, c.branch])).toEqual([
      ["probe", false],
      ["route", true],
    ]);
    const verdict = check(
      [
        callRow("build", "prs", "probe"),
        stepRow("build", "build-route"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-close-workflow"),
      ] as StatusRow[],
      deriveContract(
        md.replace("## 🧠 Step 1 — Route", "## 🧠 Step 1 — Route\n`--step=build-route`"),
        "build",
      ),
    );
    expect(verdict.unexercised).toEqual([
      { step: "build-route", call: { noun: "counters", verb: "route" } },
    ]);
    expect(verdict.holey).toBe(false);
    expect(verdict.verdict).toBe("CLEAN");
  });

  it("charges calls below a step's finish line to that step", () => {
    const build = deriveContract(flowMd("build"), "build");
    const step15 = build.steps.find((s) => s.number === 15)!;
    expect(
      step15.calls.filter((c) => c.position === "post").map((c) => `${c.noun} ${c.verb}`),
    ).toEqual(expect.arrayContaining(["prs probe", "branches push"]));
    for (const name of FLOWS) {
      const verdict = check(replay(name, false), deriveContract(flowMd(name), name));
      expect(verdict.evidenceHoles, name).toEqual([]);
      expect(verdict.unexpected, name).toEqual([]);
      expect(verdict.unattributable, name).toEqual([]);
      expect(verdict.stepHoles, name).toEqual([]);
      expect(verdict.verdict, name).toBe("CLEAN");
    }
  });

  it("calls outside the journal window are matched but never required", () => {
    const md = [
      "## 🧠 Step 1 — Preflight",
      ...fence("branches check", FINISH("build-a", 1)),
      "## 🧠 Step 2 — Start",
      ...fence("workflows start --workflow=build", FINISH("build-b", 2)),
      "## 🧠 Step 3 — Close",
      ...fence("tests run --gate=a", "workflows close --workflow=build", "prs probe"),
      ...fence(FINISH("build-c", 3)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    const required = contractUnits(contract).flatMap((u) =>
      u.calls.map((c) => `${c.noun} ${c.verb}`),
    );
    expect(required).not.toContain("branches check");
    expect(required).not.toContain("prs probe");
    expect(required).toContain("tests run");
    const inWindow = [
      callRow("build", "steps", "finish"),
      stepRow("build", "build-a"),
      callRow("build", "steps", "finish"),
      stepRow("build", "build-b"),
      callRow("build", "tests", "run"),
      callRow("build", "workflows", "close"),
      callRow("build", "steps", "finish"),
      stepRow("build", "build-c"),
    ] as StatusRow[];
    const clean = check(inWindow, contract);
    expect(clean.evidenceHoles).toEqual([]);
    expect(clean.verdict).toBe("CLEAN");
    // An outside call the journal does hold is matched, never unexpected.
    expect(
      check([callRow("build", "prs", "probe") as StatusRow, ...inWindow], contract).unexpected,
    ).toEqual([]);
    // An in-window call that is missing still reads HOLEY.
    const missing = inWindow.filter((r) => r["noun"] !== "tests");
    expect(check(missing, contract).verdict).toBe("HOLEY");
  });

  it("never requires the workflows start call, which a fresh run cannot journal", () => {
    for (const name of FLOWS) {
      const contract = deriveContract(flowMd(name), name);
      const required = contractUnits(contract).flatMap((u) =>
        u.calls.map((c) => `${c.noun} ${c.verb}`),
      );
      expect(required, name).not.toContain("workflows start");
      const verdict = check(replay(name, false), contract);
      expect(verdict.evidenceHoles, name).toEqual([]);
      expect(verdict.verdict, name).toBe("CLEAN");
    }
  });

  it("reports an untaken route arm as unexercised", () => {
    const build = deriveContract(flowMd("build"), "build");
    // Step 8's gate run is an arm: it runs only after a PASS verify with more groups to go.
    const step8 = build.steps.find((s) => s.number === 8)!;
    const routes = step8.calls.filter((c) => `${c.noun} ${c.verb}` === "tests run");
    expect(routes.map((c) => c.branch)).toEqual([true]);
    const step5 = build.steps.find((s) => s.number === 5)!;
    const finishes = step5.calls.filter((c) => `${c.noun} ${c.verb}` === "steps finish");
    expect(finishes.map((c) => c.branch).sort()).toEqual([false, true]);
    const verdict = check(replay("build", false), build);
    expect(verdict.holey).toBe(false);
    const unit8 = contractUnits(build).find((u) => u.number === 8)!;
    expect(verdict.unexercised).toContainEqual({
      step: unit8.keys[0],
      call: { noun: "tests", verb: "run" },
    });
    // Taking the arm as well leaves nothing unexercised for it.
    const taken = check(replay("build", true), build);
    expect(taken.holey).toBe(false);
    expect(taken.unexercised).not.toContainEqual({
      step: unit8.keys[0],
      call: { noun: "tests", verb: "run" },
    });
    // With every arm taken, nothing is unexercised: not Step 16's arms, not `branches push`.
    expect(taken.unexercised).toEqual([]);
  });

  it("credits a repeated route-arm call to the step that names it next", () => {
    const md = [
      "## 🧠 Step 1 — Summary",
      ...fence(FINISH("build-summary", 1)),
      "- **If** clean → push:",
      "  ```bash",
      '  "{BKIT}" branches push --mode=feature',
      "  ```",
      "## 🧠 Step 2 — Close",
      "- **If** clean → push again:",
      "  ```bash",
      '  "{BKIT}" branches push --mode=feature',
      "  ```",
      ...fence(FINISH("build-close-workflow", 2)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    const rows = (pushes: number) =>
      [
        callRow("build", "steps", "finish"),
        stepRow("build", "build-summary"),
        ...Array.from({ length: pushes }, () => callRow("build", "branches", "push")),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-close-workflow"),
      ] as StatusRow[];
    const both = check(rows(2), contract);
    expect(both.unexercised).toEqual([]);
    expect(both.unexpected).toEqual([]);
    expect(both.verdict).toBe("CLEAN");
    // One push is the first arm's: the second step's arm stays unexercised.
    expect(check(rows(1), contract).unexercised).toEqual([
      { step: "build-close-workflow", call: { noun: "branches", verb: "push" } },
    ]);
    // A repeat no later step names still belongs to the step that ran it.
    const repeated = check(
      [
        callRow("build", "steps", "finish"),
        stepRow("build", "build-summary"),
        callRow("build", "branches", "push"),
        callRow("build", "branches", "push"),
      ] as StatusRow[],
      deriveContract(md.split("## 🧠 Step 2")[0]!, "build"),
    );
    expect(repeated.unexpected).toEqual([]);
    expect(repeated.unattributable).toEqual([]);
  });

  it("credits a post route-arm call before a next step's required call only when a second call follows for the next step", () => {
    const md = [
      "## 🧠 Step 1 — Challenge",
      ...fence(FINISH("build-challenge", 1)),
      "- **If** validating:",
      "  ```bash",
      '  "{BKIT}" counters derive --step=build-challenge --position=current',
      "  ```",
      "## 🧠 Step 2 — Run Tests",
      ...fence(
        "counters derive --step=build-run-tests --position=next",
        FINISH("build-run-tests", 2),
      ),
    ].join("\n");
    const contract = deriveContract(md, "build");
    const rows = (derives: number) =>
      [
        callRow("build", "steps", "finish"),
        stepRow("build", "build-challenge"),
        ...Array.from({ length: derives }, () => callRow("build", "counters", "derive")),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-run-tests"),
      ] as StatusRow[];
    // One derive belongs to Step 2's required pre-call; Step 1's optional arm stays unexercised.
    const one = check(rows(1), contract);
    expect(one.evidenceHoles).toEqual([]);
    expect(one.verdict).toBe("CLEAN");
    expect(one.unexercised).toEqual([
      { step: "build-challenge", call: { noun: "counters", verb: "derive" } },
    ]);
    // Two derives satisfy Step 1's post route arm first and Step 2's required pre-call second.
    const two = check(rows(2), contract);
    expect(two.evidenceHoles).toEqual([]);
    expect(two.unexercised).toEqual([]);
    expect(two.unexpected).toEqual([]);
    expect(two.verdict).toBe("CLEAN");
  });

  it("never reports the rows build writes outside its numbered steps as unexpected", () => {
    const md = flowMd("build");
    const build = deriveContract(md, "build");
    // `postCalls`: how many of the step's own post calls come before the rows, as a Decision
    // Pause follows the routing call that sends the run to it.
    const after: Array<[string, StatusRow[], number]> = [
      // Step 7's `tests red` writes its own row between the group's start and finish rows.
      [
        "build-group-start",
        [callRow("build", "tests", "red"), stepRow("build", RED_STEP)] as StatusRow[],
        0,
      ],
      // A Decision Pause after Run Tests writes `build-decision` with no step number.
      [
        "build-run-tests",
        [
          callRow("build", "steps", "finish"),
          stepRow("build", "build-decision", { route: "tests" }),
        ] as StatusRow[],
        1,
      ],
    ];
    const replayed = replay("build", false);
    const insertAfter = after.map(
      ([key, extra, postCalls]) =>
        [replayed.findIndex((r) => r.step === key) + postCalls, extra] as const,
    );
    const rows = replayed.flatMap((r, i): StatusRow[] => [
      r,
      ...insertAfter.filter(([at]) => at === i).flatMap(([, extra]) => extra),
    ]);
    const verdict = check(rows, build);
    expect(verdict.unexpected).toEqual([]);
    expect(verdict.unattributable).toEqual([]);
    expect(verdict.evidenceHoles).toEqual([]);
    expect(verdict.verdict).toBe("CLEAN");
    const report = auditRun(rows, "build", md);
    expect(report.unexpected).toEqual([]);
    expect(report.orphanSteps).toEqual([]);
    // A step key the contract does not name is still unexpected.
    const invented = check([...rows, stepRow("build", "build-invented") as StatusRow], build);
    expect(invented.unexpected).toEqual([{ step: "build-invented" }]);
  });

  it("holistic Step 9 replay accounts for both remediation branches", () => {
    const build = deriveContract(flowMd("build"), "build");
    const unit9 = contractUnits(build).find((u) => u.number === 9)!;
    expect(unit9, "Step 9 contract unit").toBeDefined();
    const verifyKey = "build-plan-gaps-remediate";
    const holisticKey = "build-plan-gaps-remediate-holistic";
    expect(unit9.keys).toEqual(expect.arrayContaining([verifyKey, holisticKey]));
    const finishes = unit9.calls.filter((c) => `${c.noun} ${c.verb}` === "steps finish");
    expect(finishes.length, "one finish call per remediation branch").toBeGreaterThanOrEqual(2);
    const loops = unit9.calls.filter((c) => `${c.noun} ${c.verb}` === "loops next");
    expect(loops.length, "the resume read and the route call").toBeGreaterThanOrEqual(2);

    const full = replay("build", true);
    const without = (key: string) => full.filter((r) => r.step !== key);
    // Each branch on its own: the other branch's row never ran, and nothing is missing or invented.
    for (const [branch, other] of [
      [verifyKey, holisticKey],
      [holisticKey, verifyKey],
    ] as const) {
      const verdict = check(without(other), build);
      const label = `${branch} branch`;
      expect(verdict.unexpected, label).toEqual([]);
      expect(verdict.unattributable, label).toEqual([]);
      expect(verdict.evidenceHoles, label).toEqual([]);
      expect(
        verdict.unexercised.filter((u) => u.step === branch),
        label,
      ).toEqual([]);
    }
    // Both branches replayed leave no Step 9 call unexercised.
    const both = check(full, build);
    expect(both.unexpected).toEqual([]);
    expect(both.evidenceHoles).toEqual([]);
    expect(both.unexercised.filter((u) => unit9.keys.includes(u.step))).toEqual([]);
    // A remediation key outside the contract is still unexpected.
    const invented = check(
      [...full, stepRow("build", "build-plan-gaps-remediate-other") as StatusRow],
      build,
    );
    expect(invented.unexpected).toEqual([{ step: "build-plan-gaps-remediate-other" }]);
  });

  it("gives each group-loop repeat its own gaps", () => {
    const md = [
      "## 🧠 Step 1 — Execute",
      ...fence("tests run --gate=a", FINISH("build-plan-execute", 1)),
      "## 🧠 Step 2 — Close",
      ...fence(FINISH("build-close-workflow", 2)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    const rows = (secondCalls: StatusRow[]) =>
      [
        callRow("build", "tests", "run"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-plan-execute", { group: 1 }),
        ...secondCalls,
        callRow("build", "steps", "finish"),
        stepRow("build", "build-plan-execute", { group: 2 }),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-close-workflow"),
      ] as StatusRow[];
    const whole = check(rows([callRow("build", "tests", "run") as StatusRow]), contract);
    expect(whole.unattributable).toEqual([]);
    expect(whole.evidenceHoles).toEqual([]);
    const holey = check(rows([]), contract);
    expect(holey.unattributable).toEqual([]);
    expect(holey.evidenceHoles).toHaveLength(1);
    expect(holey.evidenceHoles[0]).toMatchObject({
      step: "build-plan-execute",
      index: 2,
      group: 2,
    });
  });

  it("charges a row two steps write to the step whose visit it sits in", () => {
    const md = [
      "## 🧠 Step 1 — Execute",
      ...fence(
        "context brief --group=1",
        FINISH("build-group-start", 1),
        "tests red --group=1",
        FINISH("build-plan-tests", 1),
        "tasks open --group=1",
        FINISH("build-plan-tasks", 1),
      ),
      "## 🧠 Step 2 — Repair",
      "**Run only if** Step 1 routed here.",
      ...fence(
        "status route --group=1",
        FINISH("build-plan-tests", 2),
        "tests run --gate=a",
        FINISH("build-plan-gaps-remediate", 2),
      ),
      "## 🧠 Step 3 — Close",
      ...fence(FINISH("build-close-workflow", 3)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    const execute = [
      callRow("build", "context", "brief"),
      callRow("build", "steps", "finish"),
      stepRow("build", "build-group-start", { group: 1 }),
      callRow("build", "tests", "red"),
      callRow("build", "steps", "finish"),
      stepRow("build", "build-plan-tests", { group: 1 }),
      callRow("build", "tasks", "open"),
      callRow("build", "steps", "finish"),
      stepRow("build", "build-plan-tasks", { group: 1 }),
    ] as StatusRow[];
    const repair = [
      callRow("build", "status", "route"),
      callRow("build", "steps", "finish"),
      stepRow("build", "build-plan-tests", { group: 1 }),
      callRow("build", "tests", "run"),
      callRow("build", "steps", "finish"),
      stepRow("build", "build-plan-gaps-remediate", { group: 1 }),
    ] as StatusRow[];
    const close = [
      callRow("build", "steps", "finish"),
      stepRow("build", "build-close-workflow"),
    ] as StatusRow[];
    for (const rows of [
      [...execute, ...close],
      [...execute, ...repair, ...close],
    ]) {
      const verdict = check(rows, contract);
      expect(verdict.evidenceHoles).toEqual([]);
      expect(verdict.unexpected).toEqual([]);
    }
    // A tests row no step's route leads to stays a hole.
    const detour = check(
      [
        ...execute,
        callRow("build", "steps", "finish"),
        stepRow("build", "build-plan-tests", { group: 1 }),
        ...close,
      ] as StatusRow[],
      contract,
    );
    expect(detour.evidenceHoles.map((h) => h.step)).toEqual(["build-plan-tests"]);
  });

  it("treats a call written after an inline If arrow in the same sentence as a route arm", () => {
    const md = [
      "## 🧠 Step 1 — Remediate",
      '1. Context: group 1. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=static`. Run `"{BKIT}" tests green --fid=1` first.',
      "2. Merge the findings.",
      "   **If** `SIZE` = small → drop the `--report` pair:",
      "   ```bash",
      '   "{BKIT}" counters max --name=ROUNDS',
      "   ```",
      ...fence(FINISH("build-plan-gaps-remediate", 1)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    expect(contract.steps[0]!.calls.map((c) => [`${c.noun} ${c.verb}`, c.branch])).toEqual([
      ["tests run", true],
      ["tests green", false],
      ["counters max", false],
      ["steps finish", false],
    ]);
  });

  it("treats a numbered If sub-step as a route arm", () => {
    const md = [
      "## 🧠 Step 1 — Verify",
      "1. Finish:",
      "   ```bash",
      '   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --number=1',
      "   ```",
      "2. **If** the verdict is not PASS → route on the rounds:",
      "   ```bash",
      '   "{BKIT}" counters route --name=VERIFY_ATTEMPT',
      "   ```",
      "3. **Else** → Step 2.",
      "## 🧠 Step 2 — Close",
      ...fence(FINISH("build-close-workflow", 2)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    expect(contract.steps[0]!.calls.map((c) => [c.verb, c.branch])).toEqual([
      ["finish", false],
      ["route", true],
    ]);
    const verdict = check(
      [
        callRow("build", "steps", "finish"),
        stepRow("build", "build-plan-verify"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-close-workflow"),
      ] as StatusRow[],
      contract,
    );
    expect(verdict.evidenceHoles).toEqual([]);
  });

  it("treats a named block an If line picks as a route arm", () => {
    const md = [
      "## 🧠 Step 1 — Close",
      ...fence("tests green --group=1"),
      "**If** `PUBLISH` = false → **Held close**.",
      "**Else** → **Publish close**.",
      "",
      "**Held close:** Run the block below.",
      "",
      ...fence("roadmap feature --fid=1", "locks release --kind=workflow"),
      "",
      "**Publish close:**",
      "",
      "1. Probe:",
      "   ```bash",
      '   "{BKIT}" prs probe --base=dev',
      "   ```",
      "2. Record:",
      "   ```bash",
      '   "{BKIT}" steps done --workflow=build --step=build-create-pr',
      "   ```",
      "",
      "### 🔒 Gate 1 — Close",
      "",
      ...fence("steps gate --workflow=build --step=build-create-pr"),
    ].join("\n");
    const contract = deriveContract(md, "build");
    expect(contract.steps[0]!.calls.map((c) => [`${c.noun} ${c.verb}`, c.branch])).toEqual([
      ["tests green", false],
      ["roadmap feature", true],
      ["locks release", true],
      ["prs probe", true],
      ["steps done", true],
      ["steps gate", false],
    ]);
  });

  it("charges a call below a step's first finish line to that step when its optional finish is skipped", () => {
    const md = [
      "## 🧠 Step 1 — Verify",
      "1. Finish:",
      "   ```bash",
      '   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --number=1',
      "   ```",
      "2. Tick:",
      "   ```bash",
      '   "{BKIT}" tasks tick --group=1',
      "   ```",
      "3. Route:",
      "   - **If** PASS → run the group gate:",
      "     ```bash",
      '     "{BKIT}" steps finish --workflow=build --step=build-group-gate --number=1',
      "     ```",
      "   - **Else** → Step 2.",
      "## 🧠 Step 2 — Repair",
      ...fence("status route --group=1", FINISH("build-plan-gaps-remediate", 2)),
      "## 🧠 Step 3 — Close",
      ...fence(FINISH("build-close-workflow", 3)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    const verify = [
      callRow("build", "steps", "finish"),
      stepRow("build", "build-plan-verify"),
      callRow("build", "tasks", "tick"),
    ] as StatusRow[];
    const close = [
      callRow("build", "steps", "finish"),
      stepRow("build", "build-close-workflow"),
    ] as StatusRow[];
    for (const rows of [
      [...verify, callRow("build", "steps", "finish"), stepRow("build", "build-group-gate")],
      [
        ...verify,
        callRow("build", "status", "route"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-plan-gaps-remediate"),
      ],
    ]) {
      const verdict = check([...rows, ...close] as StatusRow[], contract);
      expect(verdict.evidenceHoles).toEqual([]);
      expect(verdict.unexpected).toEqual([]);
    }
  });

  it("matches a call the Contract allows at any point", () => {
    for (const name of FLOWS) {
      const append = callRow(name, "ledgers", "append");
      const contract = deriveContract(flowMd(name), name);
      // Every workflow's Contract lets the orchestrator append friction rows at any point.
      expect(contract.anywhereCalls, name).toEqual([
        { noun: "ledgers", verb: "append", flags: [] },
      ]);
      const replayed = replay(name, false);
      const rows = [
        append,
        ...replayed.slice(0, 3),
        append,
        ...replayed.slice(3),
        append,
      ] as StatusRow[];
      const verdict = check(rows, contract);
      expect(verdict.unexpected, name).toEqual([]);
      expect(verdict.unattributable, name).toEqual([]);
      expect(verdict.verdict, name).toBe("CLEAN");
    }
    // A workflow whose Contract does not name the call gets no such allowance.
    const md = [
      "**Contract:** The terms.",
      "",
      "## 🧠 Step 1 — Start",
      ...fence(FINISH("build-start-workflow", 1)),
      "## 🧠 Step 2 — Close",
      ...fence(FINISH("build-close-workflow", 2)),
    ].join("\n");
    const bare = deriveContract(md, "build");
    expect(bare.anywhereCalls).toEqual([]);
    const verdict = check(
      [
        callRow("build", "steps", "finish"),
        stepRow("build", "build-start-workflow"),
        callRow("build", "ledgers", "append"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-close-workflow"),
      ] as StatusRow[],
      bare,
    );
    expect(verdict.unexpected).toEqual([{ noun: "ledgers", verb: "append" }]);
  });

  it("matches workflow-level calls outside any step", () => {
    const md = [
      '"{BKIT}" runs context --workflow=build',
      "## 🤖 Decision Pause",
      ...fence("status row --kind=pause"),
      "## 🧠 Step 1 — Start",
      ...fence(FINISH("build-start-workflow", 1)),
      "## 🧠 Step 2 — Close",
      ...fence(FINISH("build-close-workflow", 2)),
    ].join("\n");
    const contract = deriveContract(md, "build");
    const verdict = check(
      [
        callRow("build", "runs", "context"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-start-workflow"),
        callRow("build", "status", "row"),
        callRow("build", "steps", "finish"),
        stepRow("build", "build-close-workflow"),
        callRow("build", "status", "row"),
      ] as StatusRow[],
      contract,
    );
    expect(verdict.unexpected).toEqual([]);
    expect(verdict.unattributable).toEqual([]);
    expect(verdict.evidenceHoles).toEqual([]);
    expect(verdict.workflowCalls).toContainEqual({ noun: "status", verb: "row" });
  });
});

describe("check — verdict metadata", () => {
  const AT = "2026-10-29T00:00:00Z";
  const stepRow = (step: string, extra: Record<string, unknown> = {}) =>
    ({ type: "step-done", workflow: "build", step, status: "DONE", at: AT, ...extra }) as StatusRow;
  const callRow = (noun: string, verb: string) =>
    ({ type: "engine-call", workflow: "build", at: AT, noun, verb, flags: [] }) as StatusRow;
  const md = [
    "## 🧠 Step 1 — Verify",
    "```bash",
    '"{BKIT}" tests run --gate=a',
    '"{BKIT}" steps finish --workflow=build --step=build-a --number=1',
    "```",
    "## 🧠 Step 2 — Close",
    "```bash",
    '"{BKIT}" steps finish --workflow=build --step=build-close-workflow --number=2',
    "```",
  ].join("\n");
  const contract = deriveContract(md, "build");

  it("gives a pre-journal run a steps-only verdict", () => {
    const rows = [stepRow("build-a"), stepRow("build-close-workflow")];
    const plain = check(rows, contract);
    expect(plain.preJournal).toBe(true);
    expect(plain.evidenceHoles).toEqual([]);
    expect(plain.unexpected).toEqual([]);
    expect(plain.verdict).toBe("CLEAN");
    expect(plain.journalSuspect).toBe(false);
    expect(check(rows, contract, { journalSuspect: true }).journalSuspect).toBe(true);
    // A step hole still shows on a pre-journal run.
    const holey = check([stepRow("build-close-workflow")], contract);
    expect(holey.stepHoles).toEqual(["build-a"]);
    // The heartbeat is only for a run that recorded no call.
    const journaled = check(
      [callRow("tests", "run"), callRow("steps", "finish"), ...rows],
      contract,
      { journalSuspect: true },
    );
    expect(journaled.preJournal).toBe(false);
    expect(journaled.journalSuspect).toBe(false);
  });

  it("names a call no contract step owns", () => {
    const verdict = check(
      [
        callRow("tests", "run"),
        callRow("steps", "finish"),
        stepRow("build-a"),
        stepRow("build-outside-one"),
        callRow("pr", "ghost"),
        stepRow("build-outside-two"),
        callRow("steps", "finish"),
        stepRow("build-close-workflow"),
        callRow("fids", "late"),
      ],
      contract,
    );
    expect(verdict.unattributable).toEqual([
      { noun: "pr", verb: "ghost" },
      { noun: "fids", verb: "late" },
    ]);
    expect(verdict.unexpected).toEqual([
      { step: "build-outside-one" },
      { step: "build-outside-two" },
    ]);
    expect(verdict.evidenceHoles).toEqual([]);
  });

  it("excludes its own journaled call", () => {
    const selfContract = deriveContract(
      md.replace(
        '"{BKIT}" tests run --gate=a',
        '"{BKIT}" tests run --gate=a\n"{BKIT}" completeness check --workflow=build',
      ),
      "build",
    );
    const verdict = check(
      [
        callRow("tests", "run"),
        callRow("completeness", "check"),
        callRow("steps", "finish"),
        stepRow("build-a"),
        callRow("completeness", "check"),
        callRow("steps", "finish"),
        stepRow("build-close-workflow"),
      ],
      selfContract,
    );
    expect(verdict.unexpected).toEqual([]);
    expect(verdict.evidenceHoles).toEqual([]);
    expect(verdict.observed.calls).toBe(3);
    // Without the call journaled, the contract's own mention is not an expectation either.
    const absent = check(
      [
        callRow("tests", "run"),
        callRow("steps", "finish"),
        stepRow("build-a"),
        callRow("steps", "finish"),
        stepRow("build-close-workflow"),
      ],
      selfContract,
    );
    expect(absent.evidenceHoles).toEqual([]);
  });

  it("takes the last completeness row and recomputes when rows follow it", () => {
    const stored = (verdict: string, extra: Record<string, unknown> = {}) =>
      ({
        type: "completeness",
        workflow: "build",
        at: AT,
        verdict,
        preJournal: false,
        journalSuspect: false,
        observed: { steps: 1, calls: 1 },
        evidenceHoles: [],
        stepHoles: [],
        unexercised: [],
        unexpected: [],
        unattributable: [],
        sourceSha: "x",
        ...extra,
      }) as StatusRow;
    const base = [stepRow("build-a"), stepRow("build-close-workflow")];
    const first = readCompleteness([...base, stored("CLEAN"), stored("HOLEY")], contract);
    expect(first.source).toBe("stored");
    expect(first.verdict.verdict).toBe("HOLEY");
    expect(first.verdict.holey).toBe(true);
    const second = readCompleteness([...base, stored("HOLEY"), stored("CLEAN")], contract);
    expect(second.verdict.verdict).toBe("CLEAN");
    // A row after the stored one (not a completeness row) forces a recompute.
    const later = readCompleteness(
      [stepRow("build-close-workflow"), stored("CLEAN"), stepRow("build-a")],
      contract,
    );
    expect(later.source).toBe("computed");
    expect(later.verdict.observed.steps).toBe(2);
    // The closing workflow-done row follows the stored row and does not force one.
    const closing = readCompleteness(
      [...base, stored("HOLEY"), { type: "workflow-done", workflow: "build", at: AT }],
      contract,
    );
    expect(closing.source).toBe("stored");
  });

  it("reports a hole in a long-closed run with no baseline", () => {
    const old = { at: "2019-01-01T00:00:00Z" };
    const verdict = check(
      [
        callRow("steps", "finish"),
        stepRow("build-a", old),
        callRow("steps", "finish"),
        stepRow("build-close-workflow", old),
      ].map((r) => ({ ...r, ...old })),
      contract,
    );
    expect(verdict.evidenceHoles.map((h) => h.step)).toEqual(["build-a"]);
    expect(verdict.holey).toBe(true);
  });

  it("recognizes conditional build-test-proof step including post-replay Decision Pause before build-summary", () => {
    const buildContract = deriveContract(flowMd("build"), "build");
    expect(buildContract.universe).toContain("build-test-proof");

    const step15Md = [
      "## 🧠 Step 15 — Summary",
      "1. Audit planned tests:",
      "```bash",
      '"{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="p.md" --log="g.md"',
      "```",
      "- **If** `UNPROVEN_TESTS` is not empty:",
      "  ```bash",
      '  "{BKIT}" tests replay --file="{STATUS}" --plan="p.md" --out="e.md"',
      '  "{BKIT}" status invocation --workflow=build --step=build-test-proof --file="{STATUS}" --agent=bkit-build-test-proof',
      '  "{BKIT}" tests replay --apply --file="{STATUS}" --plan="p.md" --proof="p.md"',
      '  "{BKIT}" steps finish --workflow=build --step=build-test-proof --file="{STATUS}" --attempt=next --number=15 --title="Test Proof"',
      '  "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="p.md" --log="g.md"',
      "  ```",
      "2. Write summary:",
      "```bash",
      '"{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish=true',
      "```",
      "3. Finish:",
      "```bash",
      '"{BKIT}" steps finish --workflow=build --step=build-summary --file="{STATUS}" --attempt=1 --number=15 --title=Summary',
      "```",
      "```bash",
      '"{BKIT}" prs probe --base=dev',
      "```",
    ].join("\n");

    const syntheticContract = deriveContract(step15Md, "build");
    const call = (noun: string, verb: string): StatusRow => ({
      type: "engine-call",
      workflow: "build",
      at: AT,
      noun,
      verb,
    });

    // Replay ran build-test-proof, re-ran tests green, then paused at build-decision before build-summary.
    const pausedVerdict = check(
      [
        call("tests", "green"),
        call("tests", "replay"),
        call("status", "invocation"),
        call("tests", "replay"),
        call("steps", "finish"),
        stepRow("build-test-proof"),
        call("tests", "green"),
        stepRow("build-decision"),
      ],
      syntheticContract,
    );
    expect(pausedVerdict.holey).toBe(false);
    expect(pausedVerdict.evidenceHoles).toEqual([]);
    expect(pausedVerdict.unattributable).toEqual([]);

    // Clean build skipped build-test-proof and completed build-summary + prs probe.
    const cleanVerdict = check(
      [
        call("tests", "green"),
        call("workflows", "summary"),
        call("steps", "finish"),
        stepRow("build-summary"),
        call("prs", "probe"),
      ],
      syntheticContract,
    );
    expect(cleanVerdict.holey).toBe(false);
    expect(cleanVerdict.evidenceHoles).toEqual([]);
    expect(cleanVerdict.unattributable).toEqual([]);
  });

  it("handles nested If blocks in real bkit-build.md Step 15 without false holes on build-decision pause", () => {
    const buildContract = deriveContract(flowMd("build"), "build");
    const call = (noun: string, verb: string): StatusRow => ({
      type: "engine-call",
      workflow: "build",
      at: AT,
      noun,
      verb,
    });
    const verdict = check(
      [
        call("tests", "green"),
        call("tests", "replay"),
        call("status", "invocation"),
        call("tests", "replay"),
        call("steps", "finish"),
        stepRow("build-test-proof"),
        call("tests", "green"),
        stepRow("build-decision"),
      ],
      buildContract,
    );
    expect(verdict.holey).toBe(false);
    expect(verdict.evidenceHoles).toEqual([]);
    expect(verdict.unattributable).toEqual([]);
  });
});

describe("check — Step 8 and Step 10 attribution", () => {
  const AT = "2026-10-29T00:00:00Z";
  const build = deriveContract(flowMd("build"), "build");

  const calls = (...names: string[]): StatusRow[] =>
    names.map((name) => {
      const [noun, verb] = name.split(" ");
      return { type: "engine-call", workflow: "build", at: AT, noun, verb, flags: [] };
    });
  const stepRow = (step: string, group?: number): StatusRow => ({
    type: "step-done",
    workflow: "build",
    step,
    status: "DONE",
    at: AT,
    ...(group === undefined ? {} : { group }),
  });
  const without = (names: string[], skipped: string[]) => names.filter((n) => !skipped.includes(n));

  const VERIFY = ["counters derive", "tests green", "status route", "context diff", "steps finish"];
  const GATE = ["tests plan-check", "tests run", "steps finish"];
  // A resumed gate holds no GROUP_BASE, so it derives it with `status route` first.
  const GATE_RERUN = ["status route", "tests run", "steps finish"];
  const HOLISTIC = ["counters derive", "context diff", "steps finish"];
  const HOLISTIC_GATE = ["tests run", "steps finish"];

  /** One Step 8 visit: the verify round, the group gate, then the loop route. */
  const step8 = (group: number, skipped: string[] = []): StatusRow[] => [
    ...calls(...without(VERIFY, skipped)),
    stepRow("build-plan-verify", group),
    ...calls(...without(GATE, skipped)),
    stepRow("build-group-gate", group),
    ...calls("loops next"),
  ];
  const gateRerun = (group: number, skipped: string[] = []): StatusRow[] => [
    ...calls(...without(GATE_RERUN, skipped)),
    stepRow("build-group-gate", group),
    ...calls(...without(["loops next"], skipped)),
  ];
  const step10 = (skipped: string[] = []): StatusRow[] => [
    ...calls(...without(HOLISTIC, skipped)),
    stepRow("build-plan-verify-holistic"),
    ...calls(...without(HOLISTIC_GATE, skipped)),
    stepRow("build-holistic-gate"),
    ...calls(...without(["loops next"], skipped)),
  ];
  const holisticRerun = (skipped: string[] = []): StatusRow[] => [
    ...calls(...without(HOLISTIC_GATE, skipped)),
    stepRow("build-holistic-gate"),
    ...calls(...without(["loops next"], skipped)),
  ];
  const pause = (): StatusRow[] => [
    ...calls("decisions route", "steps finish"),
    stepRow("build-decision"),
  ];

  const holes = (rows: StatusRow[]) =>
    check(rows, build).evidenceHoles.map((h) => ({
      step: h.step,
      missing: h.missing.map((c) => `${c.noun} ${c.verb}`),
    }));
  const missing = (rows: StatusRow[]) => holes(rows).flatMap((h) => h.missing);

  it("reports CLEAN on a standalone build-group-gate visit after build-decision without demanding build-plan-verify calls", () => {
    const rows = [...step8(1), ...pause(), ...gateRerun(1)];
    expect(holes(rows)).toEqual([]);
    expect(check(rows, build).verdict).toBe("CLEAN");
  });

  it("flags build-group-gate for missing tests run when a standalone build-group-gate visit skips the gate command", () => {
    const rows = [...step8(1), ...pause(), ...gateRerun(1, ["tests run"])];
    expect(holes(rows)).toEqual([{ step: "build-group-gate", missing: ["tests run"] }]);
    expect(check(rows, build).verdict).toBe("HOLEY");
  });

  it("flags build-plan-verify for missing context diff and build-group-gate for missing tests run on a combined Step 8 visit", () => {
    const found = holes(step8(1, ["context diff", "tests run"]));
    expect(found).toHaveLength(2);
    expect(found).toEqual(
      expect.arrayContaining([
        { step: "build-plan-verify", missing: ["context diff"] },
        { step: "build-group-gate", missing: ["tests run"] },
      ]),
    );
  });

  it("accepts a repeat build-plan-verify round of the same group once round 1 resolved GROUP_BASE while requiring status route on a new group or fresh build-group-start", () => {
    // `status route` stands in the verify segment only, so the rounds below skip it there.
    const repeat = (group: number) => step8(group, ["status route"]);
    const owed = [{ step: "build-plan-verify", missing: ["status route"] }];
    expect(holes([...step8(1), ...repeat(1)])).toEqual([]);
    expect(holes([...step8(1), ...repeat(2)])).toEqual(owed);
    expect(holes([...step8(1), stepRow("build-group-start", 2), ...repeat(2)])).toEqual(owed);
    expect(holes([...step8(1), stepRow("build-group-start", 1), ...repeat(1)])).toEqual(owed);
  });

  it("still reports a status route skipped by a repeat Step 7 visit of a group whose verify round ran it", () => {
    /** Rows of one Step 7 visit after the verify round, `startRows` being its group's start row. */
    const rows = (startRows: StatusRow[], skipped: string[] = []): StatusRow[] => [
      ...step8(1),
      ...calls(...without(["context brief", "status route", "steps done"], skipped)),
      ...startRows,
      ...calls("context brief", "steps finish"),
      stepRow("build-plan-tests", 1),
      ...calls("counters derive", "tests red", "steps finish"),
      stepRow("build-plan-tasks", 1),
      ...calls("tasks open"),
    ];
    const started = [stepRow("build-group-start", 1)];
    expect(holes(rows(started))).toEqual([]);
    expect(missing(rows(started, ["status route"]))).toEqual(["status route"]);
    expect(holes(rows([]))).toEqual([]);
    expect(missing(rows([], ["status route"]))).toEqual(["status route"]);
  });

  it("reports no hole on a complete holistic visit and names only the skipped call when tests run or loops next is missing", () => {
    expect(holes(step10())).toEqual([]);
    expect(holes(step10(["tests run"]))).toEqual([
      { step: "build-holistic-gate", missing: ["tests run"] },
    ]);
    expect(missing(step10(["loops next"]))).toEqual(["loops next"]);
  });

  it("accepts a standalone build-holistic-gate visit after build-decision and flags it when tests run or loops next is missing", () => {
    const after = (skipped: string[] = []) => [...step10(), ...pause(), ...holisticRerun(skipped)];
    expect(holes(after())).toEqual([]);
    expect(holes(after(["tests run"]))).toEqual([
      { step: "build-holistic-gate", missing: ["tests run"] },
    ]);
    expect(missing(after(["loops next"]))).toEqual(["loops next"]);
  });

  it("still demands the verify calls on a gate-only visit with no build-decision before it", () => {
    const verifyCalls = expect.arrayContaining(["counters derive", "context diff"]);
    expect(missing([...step10(), ...holisticRerun()])).toEqual(verifyCalls);
    expect(missing([...step8(1), ...gateRerun(1)])).toEqual(verifyCalls);
    // A group that started after the pause owes its own verify round.
    expect(
      missing([...step8(1), ...pause(), stepRow("build-group-start", 2), ...gateRerun(2)]),
    ).toEqual(verifyCalls);
    // After a pause, or a restart of the run, the verify calls are not owed.
    expect(holes([...step10(), ...pause(), ...holisticRerun()])).toEqual([]);
    expect(holes([...step10(), stepRow("build-start-workflow"), ...holisticRerun()])).toEqual([]);
  });

  it("reports no nameless call on a Step 9 repair round and still flags a skipped counters progress", () => {
    const repair = (skipped: string[] = []): StatusRow[] => [
      ...calls(...without(["loops next", "counters progress", "steps finish"], skipped)),
      stepRow("build-plan-gaps-remediate", 1),
      ...calls("loops next"),
    ];
    expect(holes(repair())).toEqual([]);
    expect(holes(repair(["counters progress"]))).toEqual([
      { step: "build-plan-gaps-remediate", missing: ["counters progress"] },
    ]);
  });

  /** One Step 9 fix round, `step` naming the loop it repairs. */
  const fix = (step: string, group?: number): StatusRow[] => [
    ...calls("loops next", "counters progress", "steps finish"),
    stepRow(step, group),
    ...calls("loops next"),
  ];
  // Neither the verify round that was due nor its own `steps finish` ran before the gate.
  const owedVerify = {
    step: "build-plan-verify",
    missing: ["counters derive", "context diff", "steps finish"],
  };

  it("reports the verify calls of a group gate rerun when a fix step ran after the pause", () => {
    const rows = [...step8(1), ...pause(), ...fix("build-plan-gaps-remediate", 1), ...gateRerun(1)];
    expect(holes(rows)).toEqual([owedVerify]);
    expect(check(rows, build).verdict).toBe("HOLEY");
  });

  it("reports the verify calls of a group gate rerun when a fix step ran after a restart", () => {
    const rows = [
      ...step8(1),
      stepRow("build-start-workflow"),
      ...fix("build-plan-gaps-remediate", 1),
      ...gateRerun(1),
    ];
    expect(holes(rows)).toEqual([owedVerify]);
    expect(check(rows, build).verdict).toBe("HOLEY");
  });

  it("reports the verify calls of a group gate rerun when a code step ran after the pause", () => {
    // A whole Step 7 visit of the same group, with no new `build-group-start` row.
    const code: StatusRow[] = [
      ...calls("context brief", "status route", "steps done", "context brief", "steps finish"),
      stepRow("build-plan-tests", 1),
      ...calls("counters derive", "tests red", "steps finish"),
      stepRow("build-plan-tasks", 1),
      ...calls("tasks open"),
    ];
    const rows = [...step8(1), ...pause(), ...code, ...gateRerun(1)];
    expect(holes(rows)).toEqual([owedVerify]);
    expect(check(rows, build).verdict).toBe("HOLEY");
  });

  it("reports the verify calls of a holistic gate rerun when a fix step ran after the pause", () => {
    const rows = [
      ...step10(),
      ...pause(),
      ...fix("build-plan-gaps-remediate-holistic"),
      ...holisticRerun(),
    ];
    expect(holes(rows)).toEqual([
      {
        step: "build-plan-verify-holistic",
        missing: ["counters derive", "context diff", "steps finish"],
      },
    ]);
    expect(check(rows, build).verdict).toBe("HOLEY");
  });

  it("reports no hole on a gate rerun when the fix step ran before the pause", () => {
    const group = [...step8(1), ...fix("build-plan-gaps-remediate", 1), ...pause()];
    expect(holes([...group, ...gateRerun(1)])).toEqual([]);
    const holistic = [...step10(), ...fix("build-plan-gaps-remediate-holistic"), ...pause()];
    expect(holes([...holistic, ...holisticRerun()])).toEqual([]);
  });

  it("reports no hole on a gate rerun when only a takeover test was recorded after the pause", () => {
    // § Pending takeovers records the tests and writes no code step row. The row stands
    // without its calls, so Step 7 is judged on the row and only the gate visit is measured.
    const rows = [...step8(1), ...pause(), stepRow("build-plan-tests", 1), ...gateRerun(1)];
    expect(holes(rows)).toEqual([]);
    expect(check(rows, build).verdict).toBe("CLEAN");
  });

  it("reports the verify calls of a group gate rerun when the run restarted after a fix step", () => {
    const rows = [
      ...step8(1),
      ...fix("build-plan-gaps-remediate", 1),
      stepRow("build-start-workflow"),
      ...gateRerun(1),
    ];
    expect(holes(rows)).toEqual([owedVerify]);
    expect(check(rows, build).verdict).toBe("HOLEY");
  });

  it("reports the verify calls of a holistic gate rerun when the run restarted after a fix step", () => {
    const rows = [
      ...step10(),
      ...fix("build-plan-gaps-remediate-holistic"),
      stepRow("build-start-workflow"),
      ...holisticRerun(),
    ];
    expect(holes(rows)).toEqual([
      {
        step: "build-plan-verify-holistic",
        missing: ["counters derive", "context diff", "steps finish"],
      },
    ]);
    expect(check(rows, build).verdict).toBe("HOLEY");
  });

  it("reports no hole on a gate rerun when a pause follows the fix step and the restart", () => {
    const restarted = [stepRow("build-start-workflow"), ...pause()];
    const group = [...step8(1), ...fix("build-plan-gaps-remediate", 1), ...restarted];
    expect(holes([...group, ...gateRerun(1)])).toEqual([]);
    const holistic = [...step10(), ...fix("build-plan-gaps-remediate-holistic"), ...restarted];
    expect(holes([...holistic, ...holisticRerun()])).toEqual([]);
  });

  it("reports no hole on a gate rerun when the run restarts after the pause that followed the fix step", () => {
    const paused = [...pause(), stepRow("build-start-workflow")];
    const group = [...step8(1), ...fix("build-plan-gaps-remediate", 1), ...paused];
    expect(holes([...group, ...gateRerun(1)])).toEqual([]);
    const holistic = [...step10(), ...fix("build-plan-gaps-remediate-holistic"), ...paused];
    expect(holes([...holistic, ...holisticRerun()])).toEqual([]);
  });
});

describe("historical status logs", () => {
  it("historical logs 803, 887 and 895 fold their November 2026 build runs to FAILED rather than IN_PROGRESS", () => {
    const FOLDED = [
      "workflow-started",
      "step-done",
      "workflow-meta",
      "workflow-done",
      "workflow-failed",
    ];
    const lastBuildStatus = (fid: string) => {
      const file = path.join(REPO_ROOT, "docs/plans/202611/logs", fid, "status.jsonl");
      const events = fs
        .readFileSync(file, "utf-8")
        .split("\n")
        .filter((line) => line.trim() !== "")
        .map((line) => JSON.parse(line) as StatusEvent)
        .filter((event) => FOLDED.includes(event.type));
      return fold(events)
        .filter((run) => run.workflow === "build")
        .at(-1)?.status;
    };
    const FIDS = ["803-close-codex-opencode", "887-review-doc-starters", "895-one-question-format"];
    expect(Object.fromEntries(FIDS.map((fid) => [fid, lastBuildStatus(fid)]))).toEqual(
      Object.fromEntries(FIDS.map((fid) => [fid, "FAILED"])),
    );
  });
});
