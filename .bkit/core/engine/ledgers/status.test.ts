import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { describe, expect, it } from "vitest";

import {
  type Step,
  type StatusEvent,
  type StatusRow,
  actionHash,
  actionHistory,
  actionKey,
  activeDoneSteps,
  activeRunStatusRows,
  alreadyDone,
  appendLine,
  DIRECTED_ROW_TYPES,
  directedRowProblems,
  fold,
  ledgerEffect,
  ledgerOperation,
  ledgerOperationsFile,
  managerUnstickEpisodes,
  recordLedgerIntent,
  recordAction,
  recordLedgerOperation,
  repeatTests,
  testRunProblem,
  validateCiSelection,
  ciSelectionIdentity,
  ciHandoffIdentity,
  foldCiHandoff,
  validateCiHandoffEvent,
} from "./status";
import { appendLedgerRows } from "../commands/workflow/ledgers";
import { readStatusEvents, readStatusRows } from "../commands/workflow/status";

it("fold handles mixed historical and new step-done rows with trend, tier, model, and effort", () => {
  const legacy: Step = {
    step: "build-plan-gaps-remediate",
    status: "DONE",
    at: "2026-12-01T00:01:00Z",
    parentSha: "first",
    artifacts: ["fix-1.md"],
    attempt: 1,
    group: 1,
  };
  const raised: Step = {
    ...legacy,
    at: "2026-12-01T00:02:00Z",
    parentSha: "second",
    artifacts: ["fix-2.md"],
    attempt: 2,
    trend: "stuck",
    tier: "raised",
    model: "claude-opus-5-5",
    effort: "medium",
  };
  const normal: Step = {
    ...legacy,
    at: "2026-12-01T00:03:00Z",
    parentSha: "third",
    artifacts: ["fix-3.md"],
    attempt: 3,
    trend: "closing",
    tier: "normal",
    model: null,
    effort: null,
  };
  const raisedEvent: StatusEvent = { type: "step-done", workflow: "build", ...raised };
  const rows: StatusEvent[] = [
    { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" },
    { type: "step-done", workflow: "build", ...legacy },
    raisedEvent,
    { type: "step-done", workflow: "build", ...normal },
    raisedEvent,
    { type: "workflow-done", workflow: "build", at: "2026-12-01T00:04:00Z" },
  ];
  const runs = fold(rows);
  expect(runs).toEqual([
    {
      workflow: "build",
      startedAt: "2026-12-01T00:00:00Z",
      status: "DONE",
      steps: [legacy, raised, normal],
    },
  ]);
  expect(runs[0]!.steps[0]).not.toHaveProperty("trend");
  expect(runs[0]!.steps[0]).not.toHaveProperty("tier");
  expect(runs[0]!.steps[0]).not.toHaveProperty("model");
  expect(runs[0]!.steps[0]).not.toHaveProperty("effort");
  expect(runs[0]!.steps[1]).toMatchObject({
    trend: "stuck",
    tier: "raised",
    model: "claude-opus-5-5",
    effort: "medium",
  });
  expect(runs[0]!.steps[2]).toMatchObject({
    trend: "closing",
    tier: "normal",
    model: null,
    effort: null,
  });
});

describe("CI evidence selection contract", () => {
  it("validates atomic CI and local selections with stable evidence identities", () => {
    const selection = {
      mode: "ci" as const,
      provider: "github" as const,
      repo: "example/example",
      runId: "123",
      runAttempt: 2,
      runUrl: "https://github.com/example/example/actions/runs/123/attempts/2",
      workflowId: "456",
      workflowPath: ".github/workflows/consumer-ci.yml",
      headBranch: "fix/ci",
      headSha: "a".repeat(40),
      conclusion: "failure" as const,
      redTiers: ["integration" as const],
      via: "prompt-run",
    };
    expect(validateCiSelection(selection)).toBe(true);
    expect(validateCiSelection({ mode: "local", reason: "explicit-local" })).toBe(true);
    expect(validateCiSelection({ ...selection, headSha: "not-a-commit" })).toBe(false);
    expect(validateCiSelection({ ...selection, runAttempt: 0 })).toBe(false);
    expect(validateCiSelection({ ...selection, runAttempt: 1.5 })).toBe(false);
    expect(validateCiSelection({ ...selection, runId: "../123" })).toBe(false);
    expect(validateCiSelection({ ...selection, repo: "../example" })).toBe(false);
    expect(validateCiSelection({ ...selection, workflowId: "" })).toBe(false);
    expect(validateCiSelection({ ...selection, workflowPath: "../../ci.yml" })).toBe(false);
    expect(validateCiSelection({ ...selection, headBranch: "" })).toBe(false);
    expect(validateCiSelection({ ...selection, headBranch: "fix/../ci" })).toBe(false);
    expect(
      validateCiSelection({
        ...selection,
        runUrl: "https://github.com/other/repo/actions/runs/123/attempts/2",
      }),
    ).toBe(false);
    expect(validateCiSelection({ ...selection, redTiers: ["unknown"] })).toBe(false);
    expect(validateCiSelection({ ...selection, conclusion: "success" })).toBe(false);
    expect(validateCiSelection({ ...selection, provider: "other" })).toBe(false);
    expect(validateCiSelection({ mode: "local", reason: "" })).toBe(false);
    const identity = ciSelectionIdentity(selection);
    expect(identity).toBe(ciSelectionIdentity({ ...selection, via: "issue-run" }));
    expect(identity).not.toBe(ciSelectionIdentity({ ...selection, repo: "other/example" }));
    expect(identity).not.toBe(ciSelectionIdentity({ ...selection, workflowId: "457" }));
    expect(identity).not.toBe(ciSelectionIdentity({ ...selection, runId: "124" }));
    expect(identity).not.toBe(ciSelectionIdentity({ ...selection, runAttempt: 3 }));
    expect(identity).not.toBe(ciSelectionIdentity({ ...selection, headSha: "b".repeat(40) }));
    expect(identity).not.toBe(ciSelectionIdentity({ mode: "local", reason: "explicit-local" }));
  });

  it("validates failedJobCount as a positive whole number outside the identity", () => {
    const selection = {
      mode: "ci" as const,
      provider: "github" as const,
      repo: "example/example",
      runId: "123",
      runAttempt: 2,
      runUrl: "https://github.com/example/example/actions/runs/123/attempts/2",
      workflowId: "456",
      workflowPath: ".github/workflows/consumer-ci.yml",
      headBranch: "fix/ci",
      headSha: "a".repeat(40),
      conclusion: "failure" as const,
      redTiers: ["integration" as const],
      via: "prompt-run",
    };
    expect(validateCiSelection(selection)).toBe(true);
    expect(validateCiSelection({ ...selection, failedJobCount: 2 })).toBe(true);
    expect(validateCiSelection({ ...selection, failedJobCount: 0 })).toBe(false);
    expect(validateCiSelection({ ...selection, failedJobCount: -1 })).toBe(false);
    expect(validateCiSelection({ ...selection, failedJobCount: 1.5 })).toBe(false);
    expect(ciSelectionIdentity({ ...selection, failedJobCount: 2 })).toBe(
      ciSelectionIdentity(selection),
    );
  });

  it("validates failedJobs as an array of job names outside the identity", () => {
    const selection = {
      mode: "ci" as const,
      provider: "github" as const,
      repo: "example/example",
      runId: "123",
      runAttempt: 2,
      runUrl: "https://github.com/example/example/actions/runs/123/attempts/2",
      workflowId: "456",
      workflowPath: ".github/workflows/consumer-ci.yml",
      headBranch: "fix/ci",
      headSha: "a".repeat(40),
      conclusion: "failure" as const,
      redTiers: ["integration" as const],
      failedJobCount: 1,
      via: "prompt-run",
    };
    expect(validateCiSelection({ ...selection, failedJobs: ["bkit-tests-unit"] })).toBe(true);
    expect(validateCiSelection({ ...selection, failedJobs: [] })).toBe(true);
    expect(validateCiSelection({ ...selection, failedJobs: "bkit-tests-unit" })).toBe(false);
    expect(validateCiSelection({ ...selection, failedJobs: [1] })).toBe(false);
    expect(validateCiSelection({ ...selection, failedJobs: [""] })).toBe(false);
    expect(ciSelectionIdentity({ ...selection, failedJobs: ["bkit-tests-unit"] })).toBe(
      ciSelectionIdentity(selection),
    );
  });
});

describe("testRunProblem", () => {
  const local = {
    type: "test-run",
    workflow: "build",
    step: "build-group-gate-1",
    verdict: "FAIL",
    exitCode: 1,
    failures: 2,
    source: "local",
  };

  it("testRunProblem rejects a tested value that is not a full commit sha", () => {
    expect(testRunProblem({ ...local, tested: "a".repeat(40) })).toBeNull();
    expect(testRunProblem({ ...local, tested: "b".repeat(64) })).toBeNull();
    expect(testRunProblem(local)).toBeNull();
    expect(testRunProblem({ ...local, tested: "abc1234" })).toContain("tested");
    expect(testRunProblem({ ...local, tested: "HEAD" })).toContain("tested");
    expect(testRunProblem({ ...local, tested: "A".repeat(40) })).toContain("tested");
    expect(testRunProblem({ ...local, tested: 7 })).toContain("tested");
  });

  it("testRunProblem rejects a failedTests that is not an array of strings", () => {
    expect(testRunProblem({ ...local, failedTests: ["a.test.ts > adds", "b"] })).toBeNull();
    expect(testRunProblem({ ...local, failedTests: ["a"], failedTestsTruncated: true })).toBeNull();
    expect(testRunProblem({ ...local, failedTests: "a.test.ts > adds" })).toContain("failedTests");
    expect(testRunProblem({ ...local, failedTests: ["a", 1] })).toContain("failedTests");
    expect(testRunProblem({ ...local, failedTests: [""] })).toContain("failedTests");
    expect(testRunProblem({ ...local, failedTests: ["a"], failedTestsTruncated: "yes" })).toContain(
      "failedTestsTruncated",
    );
  });

  it("validates optional local evidence references without rejecting older rows", () => {
    const validEvidence = {
      version: 1,
      id: "gen-20261109-0001",
      manifest: "gate-evidence/gen-20261109-0001/manifest.json",
      sha256: "a".repeat(64),
    };
    const validCi = {
      type: "test-run",
      workflow: "debug",
      step: "debug-run-tests",
      verdict: "FAIL",
      exitCode: null,
      failures: 2,
      gate: null,
      ciGeneration: 1,
      runAttempt: 1,
      ciRun: "123",
      scope: "ci:123",
      artifact: "docs/plans/202611/logs/1-x/run-tests-1.md",
      repo: "example/example",
      ciUrl: "https://github.com/example/example/actions/runs/123/attempts/1",
      workflowId: "456",
      workflowPath: ".github/workflows/consumer-ci.yml",
      headSha: "a".repeat(40),
      source: "ci",
    };

    const legacyOmittedSource: Record<string, unknown> = { ...local, tested: "b".repeat(40) };
    delete legacyOmittedSource.source;
    expect(testRunProblem(local)).toBeNull();
    expect(testRunProblem(legacyOmittedSource)).toBeNull();
    expect(testRunProblem(validCi)).toBeNull();
    expect(testRunProblem({ ...local, localEvidence: validEvidence })).toBeNull();
    expect(testRunProblem({ ...legacyOmittedSource, localEvidence: validEvidence })).toBeNull();
    expect(
      testRunProblem({
        ...local,
        verdict: "PASS",
        exitCode: 0,
        failures: 0,
        localEvidence: validEvidence,
      }),
    ).toBeNull();
    expect(testRunProblem({ ...local, failures: null, localEvidence: validEvidence })).toBeNull();

    for (const bad of [
      null,
      "gen-20261109-0001",
      7,
      [],
      { ...validEvidence, version: 0 },
      { ...validEvidence, version: 2 },
      { ...validEvidence, version: "1" },
      { id: validEvidence.id, manifest: validEvidence.manifest, sha256: validEvidence.sha256 },
      { ...validEvidence, id: "" },
      { ...validEvidence, id: "../escape", manifest: "gate-evidence/../escape/manifest.json" },
      { ...validEvidence, id: "nested/id", manifest: "gate-evidence/nested/id/manifest.json" },
      { ...validEvidence, id: "space id", manifest: "gate-evidence/space id/manifest.json" },
      { ...validEvidence, id: 123 },
      { ...validEvidence, manifest: "" },
      { ...validEvidence, manifest: "/abs/gate-evidence/gen-20261109-0001/manifest.json" },
      { ...validEvidence, manifest: "../gate-evidence/gen-20261109-0001/manifest.json" },
      { ...validEvidence, manifest: "gate-evidence/gen-20261109-0001/../other/manifest.json" },
      { ...validEvidence, manifest: "gate-evidence/other-id/manifest.json" },
      { ...validEvidence, manifest: "other-dir/gen-20261109-0001/manifest.json" },
      { ...validEvidence, sha256: "" },
      { ...validEvidence, sha256: "a".repeat(40) },
      { ...validEvidence, sha256: "A".repeat(64) },
      { ...validEvidence, sha256: "g".repeat(64) },
      { ...validEvidence, sha256: 123 },
    ]) {
      expect(testRunProblem({ ...local, localEvidence: bad }), JSON.stringify(bad)).not.toBeNull();
    }

    expect(testRunProblem({ ...validCi, localEvidence: validEvidence })).not.toBeNull();

    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-status-local-evidence-"));
    try {
      const file = path.join(tmpDir, "status.jsonl");
      fs.writeFileSync(
        file,
        appendLine({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" }) +
          appendLine({
            ...local,
            at: "2026-11-01T00:00:01Z",
            localEvidence: validEvidence,
          }),
      );
      expect(fold(readStatusEvents(file))).toEqual([
        { workflow: "build", startedAt: "2026-11-01T00:00:00Z", status: "IN_PROGRESS", steps: [] },
      ]);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});

describe("fold — event log → run array", () => {
  it("folds a single run, step-done appends to the open run", () => {
    const events: StatusEvent[] = [
      { type: "workflow-started", workflow: "design", at: "2026-05-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "design",
        step: "design-start-workflow",
        status: "DONE",
        at: "2026-05-01T00:00:01Z",
        parentSha: "aaa",
        artifacts: [],
      },
      { type: "workflow-done", workflow: "design", at: "2026-05-01T00:00:02Z" },
    ];
    const runs = fold(events);
    expect(runs).toHaveLength(1);
    expect(runs[0].workflow).toBe("design");
    expect(runs[0].status).toBe("DONE");
    expect(runs[0].steps).toHaveLength(1);
    expect(runs[0].steps[0].step).toBe("design-start-workflow");
    // routing fields stripped from the folded step
    expect((runs[0].steps[0] as Record<string, unknown>).type).toBeUndefined();
    expect((runs[0].steps[0] as Record<string, unknown>).workflow).toBeUndefined();
  });

  it("carries the workflow-started progress link onto its run", () => {
    const withLink = fold([
      {
        type: "workflow-started",
        workflow: "plan",
        at: "2026-05-01T00:00:00Z",
        progress: "abc123",
      },
    ] as StatusEvent[]);
    expect((withLink[0] as Record<string, unknown>).progress).toBe("abc123");
    const without = fold([
      { type: "workflow-started", workflow: "plan", at: "2026-05-01T00:00:00Z" },
    ]);
    expect("progress" in without[0]).toBe(false);
  });

  it("preserves multiple phase runs in one log (design → plan → build)", () => {
    const events: StatusEvent[] = [
      { type: "workflow-started", workflow: "design", at: "2026-05-01T00:00:00Z" },
      { type: "workflow-done", workflow: "design", at: "2026-05-01T00:00:05Z" },
      { type: "workflow-started", workflow: "plan", at: "2026-05-02T00:00:00Z" },
      { type: "workflow-done", workflow: "plan", at: "2026-05-02T00:00:05Z" },
      { type: "workflow-started", workflow: "build", at: "2026-05-03T00:00:00Z" },
    ];
    const runs = fold(events);
    expect(runs.map((r) => r.workflow)).toEqual(["design", "plan", "build"]);
    expect(runs.map((r) => r.status)).toEqual(["DONE", "DONE", "IN_PROGRESS"]);
  });

  it("attaches step-done to the latest run of its workflow across two runs of the same phase", () => {
    const events: StatusEvent[] = [
      { type: "workflow-started", workflow: "debug", at: "2026-05-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "debug",
        step: "debug-run-tests",
        status: "DONE",
        at: "2026-05-01T00:00:01Z",
        parentSha: "r1",
        artifacts: [],
      },
      { type: "workflow-failed", workflow: "debug", at: "2026-05-01T00:00:02Z" },
      { type: "workflow-started", workflow: "debug", at: "2026-05-02T00:00:00Z" },
      {
        type: "step-done",
        workflow: "debug",
        step: "debug-run-tests",
        status: "DONE",
        at: "2026-05-02T00:00:01Z",
        parentSha: "r2",
        artifacts: [],
      },
    ];
    const runs = fold(events);
    expect(runs).toHaveLength(2);
    expect(runs[0].status).toBe("FAILED");
    expect(runs[0].steps[0].parentSha).toBe("r1");
    expect(runs[1].status).toBe("IN_PROGRESS");
    expect(runs[1].steps[0].parentSha).toBe("r2");
  });

  it("de-dupes identical lines (union duplication) — keeps one", () => {
    const dup: StatusEvent = {
      type: "step-done",
      workflow: "build",
      step: "build-run-tests",
      status: "DONE",
      at: "2026-05-01T00:00:01Z",
      parentSha: "sha1",
      artifacts: [],
    };
    const events: StatusEvent[] = [
      { type: "workflow-started", workflow: "build", at: "2026-05-01T00:00:00Z" },
      dup,
      { ...dup },
    ];
    const runs = fold(events);
    expect(runs[0].steps).toHaveLength(1);
  });

  it("orders interleaved (union-shuffled) lines by `at`", () => {
    const events: StatusEvent[] = [
      {
        type: "step-done",
        workflow: "build",
        step: "second",
        status: "DONE",
        at: "2026-05-01T00:00:02Z",
        parentSha: "b",
        artifacts: [],
      },
      { type: "workflow-started", workflow: "build", at: "2026-05-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "first",
        status: "DONE",
        at: "2026-05-01T00:00:01Z",
        parentSha: "a",
        artifacts: [],
      },
    ];
    const runs = fold(events);
    expect(runs[0].steps.map((s) => s.step)).toEqual(["first", "second"]);
  });

  it("fold reads an old subPlan row as its group", () => {
    const events: StatusEvent[] = [
      { type: "workflow-started", workflow: "build", at: "2026-05-01T00:00:00Z" },
      ...[1, 2].map((n): StatusEvent => ({
        type: "step-done",
        workflow: "build",
        step: "verify",
        status: "DONE",
        at: `2026-05-01T00:00:0${n}Z`,
        parentSha: "aaa",
        artifacts: [],
        subPlan: n,
      })),
      {
        type: "step-done",
        workflow: "build",
        step: "verify",
        status: "DONE",
        at: "2026-05-01T00:00:03Z",
        parentSha: "aaa",
        artifacts: [],
        group: 2,
      },
    ];
    const runs = fold(events);
    expect(activeDoneSteps(runs, "build", { step: "verify", group: 2 })).toHaveLength(2);
    expect(activeDoneSteps(runs, "build", { step: "verify", group: 1 })).toHaveLength(1);
    expect(activeDoneSteps(runs, "build", { step: "verify" })).toHaveLength(3);
  });

  it("merges workflow-meta onto the run (debugAttempt)", () => {
    const events: StatusEvent[] = [
      { type: "workflow-started", workflow: "debug", at: "2026-05-01T00:00:00Z" },
      { type: "workflow-meta", workflow: "debug", at: "2026-05-01T00:00:01Z", debugAttempt: 2 },
    ];
    const runs = fold(events);
    expect(runs[0].debugAttempt).toBe(2);
  });
});

describe("appendLine", () => {
  it("serializes one event as a newline-terminated JSON line", () => {
    const e: StatusEvent = {
      type: "workflow-started",
      workflow: "design",
      at: "2026-05-01T00:00:00Z",
    };
    expect(appendLine(e)).toBe(`${JSON.stringify(e)}\n`);
  });
});

describe("engine-action rows", () => {
  const tmpFile = () => {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-engine-action-"));
    return path.join(d, "logs", "status.jsonl");
  };

  it("key joins its parts with /, an absent part as -; hash is sha256 hex", () => {
    expect(actionKey("build", 2, "build-plan-verify", undefined, 1, "comment")).toBe(
      "build/2/build-plan-verify/-/1/comment",
    );
    expect(actionHash("x")).toMatch(/^[0-9a-f]{64}$/);
  });

  it("records a row and finds it only by the same key and hash", () => {
    const file = tmpFile();
    expect(alreadyDone(file, "k", "h")).toBeUndefined();
    const row = recordAction(file, { action: "comment", key: "k", hash: "h", ref: "https://c" });
    expect(row).toMatchObject({ type: "engine-action", action: "comment", ref: "https://c" });
    expect(alreadyDone(file, "k", "h")).toEqual(row);
    expect(alreadyDone(file, "k", "h2")).toBeUndefined();
    expect(alreadyDone(file, "k2", "h")).toBeUndefined();
  });

  it("actionHistory returns matching engine-action rows in order while keeping alreadyDone unchanged", () => {
    const file = tmpFile();
    expect(actionHistory(file, "k")).toEqual([]);
    const a1 = recordAction(file, { action: "comment", key: "k", hash: "a", ref: "https://1" });
    recordAction(file, { action: "comment", key: "other", hash: "a", ref: "https://x" });
    const b = recordAction(file, { action: "comment", key: "k", hash: "b", ref: "https://2" });
    const a2 = recordAction(file, { action: "comment", key: "k", hash: "a", ref: "https://3" });
    expect(actionHistory(file, "k")).toEqual([a1, b, a2]);
    expect(actionHistory(file, "missing")).toEqual([]);
    expect(alreadyDone(file, "k", "a")).toEqual(a2);
    expect(alreadyDone(file, "k", "b")).toEqual(b);
  });

  it("skips malformed lines", () => {
    const file = tmpFile();
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, "not json\n");
    recordAction(file, { action: "commit", key: "k", hash: "h", ref: null });
    expect(alreadyDone(file, "k", "h")?.action).toBe("commit");
  });

  it("the fold ignores them", () => {
    const file = tmpFile();
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(
      file,
      appendLine({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" }),
    );
    recordAction(file, { action: "comment", key: "k", hash: "h", ref: null });
    expect(fold(readStatusEvents(file))).toEqual([
      { workflow: "build", startedAt: "2026-10-01T00:00:00Z", status: "IN_PROGRESS", steps: [] },
    ]);
  });
});

describe("ledger operation receipts", () => {
  const tmpFile = () =>
    path.join(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ledger-op-")), "logs", "status.jsonl");

  it("preserves tracker changed-hash actions while rejecting ledger operation collisions", () => {
    const file = tmpFile();

    // Tracker contract: the same key with a changed hash is a deliberate edit and acts again.
    const key = actionKey("tracker", "comment", "run-1");
    const v1 = recordAction(file, {
      action: "comment",
      key,
      hash: actionHash("v1"),
      ref: "https://c/1",
    });
    expect(alreadyDone(file, key, actionHash("v1"))).toEqual(v1);
    expect(alreadyDone(file, key, actionHash("v2"))).toBeUndefined();
    const v2 = recordAction(file, {
      action: "comment",
      key,
      hash: actionHash("v2"),
      ref: "https://c/2",
    });
    expect(alreadyDone(file, key, actionHash("v2"))).toEqual(v2);
    expect(alreadyDone(file, key, actionHash("v1"))).toEqual(v1);

    // Ledger contract: one operation id, one request hash.
    const h1 = actionHash("request-1");
    const h2 = actionHash("request-2");
    expect(ledgerOperation(file, "op-1", h1)).toEqual({ state: "new" });
    const receipt = recordLedgerOperation(file, {
      operation: "op-1",
      hash: h1,
      ref: "docs/failures.jsonl@0+120",
    });
    expect(receipt).toMatchObject({
      type: "engine-action",
      hash: h1,
      ref: "docs/failures.jsonl@0+120",
    });
    expect(ledgerOperation(file, "op-1", h1)).toEqual({ state: "replay", row: receipt });
    expect(ledgerOperation(file, "op-1", h2)).toEqual({ state: "conflict", row: receipt });
    // A new operation with the same request hash is a new effect, not a replay.
    expect(ledgerOperation(file, "op-2", h1)).toEqual({ state: "new" });

    // Recording a conflicting hash for a known operation is refused and writes nothing.
    const before = fs.readFileSync(file, "utf-8");
    expect(() => recordLedgerOperation(file, { operation: "op-1", hash: h2, ref: null })).toThrow();
    expect(fs.readFileSync(file, "utf-8")).toBe(before);

    // The generic action policy is untouched: the ledger row's own key still accepts a changed hash there.
    expect(() =>
      recordAction(file, { action: "comment", key: receipt.key, hash: h2, ref: null }),
    ).not.toThrow();

    // The fold ignores every one of these rows.
    expect(fold(readStatusEvents(file))).toEqual([]);
  });
});

describe("ledger operation effect", () => {
  it("the row block is stored once per operation", () => {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ledger-once-")));
    spawnSync("git", ["init", "-q", "-b", "main"], { cwd: root });
    appendLedgerRows(
      root,
      "failures",
      [
        {
          kind: "failure",
          by: { workflow: "build", step: "build-challenge" },
          key: "stored-once",
          summary: "stored once",
          severity: "HIGH",
          status: "OPEN",
        },
      ],
      undefined,
      { operation: "op-once" },
    );
    const block = fs.readFileSync(path.join(root, "docs/failures.jsonl"), "utf-8");
    const ops = ledgerOperationsFile(root);
    expect(ops).not.toBeNull();
    const text = fs.readFileSync(ops as string, "utf-8");
    // The block appears in exactly one row of the operations file: the intent.
    expect(text.split(JSON.stringify(block)).length - 1).toBe(1);
    expect(ledgerEffect(ops as string, "op-once")).toEqual({
      offset: 0,
      bytes: Buffer.byteLength(block),
      block,
    });

    // An old receipt that holds the block itself still yields it.
    const old = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ledger-old-")), "ops.jsonl");
    const hash = actionHash("old");
    recordLedgerOperation(old, {
      operation: "op-old",
      hash,
      ref: "docs/failures.jsonl@0+8",
      detail: { offset: 0, bytes: 8, block: '{"a":1}\n' },
    });
    expect(ledgerEffect(old, "op-old")).toEqual({ offset: 0, bytes: 8, block: '{"a":1}\n' });
    recordLedgerIntent(old, {
      operation: "op-new",
      hash,
      file: "docs/failures.jsonl",
      offset: 8,
      bytes: 8,
      block: '{"b":2}\n',
    });
    recordLedgerOperation(old, {
      operation: "op-new",
      hash,
      ref: null,
      detail: { offset: 8, bytes: 8 },
    });
    expect(ledgerEffect(old, "op-new")).toEqual({ offset: 8, bytes: 8, block: '{"b":2}\n' });
  });
});

describe("CI handoff events", () => {
  const SHA = "a".repeat(40);
  const NEW_SHA = "b".repeat(40);
  const OTHER_SHA = "c".repeat(40);
  const target = {
    provider: "github" as const,
    repo: "example/example",
    pr: "7",
    head: SHA,
    branch: "feat/1-x",
  };
  const handoff = (at: string, over: Record<string, unknown> = {}) => ({
    type: "ci-handoff",
    workflow: "build",
    at,
    phase: "poll",
    target,
    observation: { result: "none", attempts: 6, errors: 0 },
    ...over,
  });
  const observation = (result: string, attempts: number, errors: number) => ({
    result,
    attempts,
    errors,
  });
  const retrigger = (state: string, extra: Record<string, unknown> = {}) => ({
    state,
    original: SHA,
    ...extra,
  });
  const logFile = (rows: object[]) => {
    const file = path.join(
      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-handoff-")),
      "logs",
      "status.jsonl",
    );
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, rows.map((r) => `${JSON.stringify(r)}\n`).join(""));
    return file;
  };

  it("preserves handoff events across status folding and rejects stale CI selection", () => {
    // Every observation kind and every retrigger checkpoint is a valid event with its own identity.
    const valid = [
      handoff("2026-11-01T00:00:01Z", { observation: observation("none", 6, 0) }),
      handoff("2026-11-01T00:00:02Z", { observation: observation("pending", 3, 0) }),
      handoff("2026-11-01T00:00:03Z", { observation: observation("success", 2, 0) }),
      handoff("2026-11-01T00:00:04Z", { observation: observation("failure", 2, 0) }),
      handoff("2026-11-01T00:00:05Z", { observation: observation("provider-error", 8, 4) }),
      handoff("2026-11-01T00:00:06Z", { retrigger: retrigger("intended") }),
      handoff("2026-11-01T00:00:07Z", {
        observation: observation("pending", 8, 4),
        retrigger: retrigger("commit-created", { commit: NEW_SHA }),
      }),
      handoff("2026-11-01T00:00:08Z", {
        phase: "repoll",
        observation: observation("pending", 8, 4),
        retrigger: retrigger("push-completed", {
          commit: NEW_SHA,
          ref: "refs/heads/feat/1-x",
          remote: NEW_SHA,
        }),
      }),
      handoff("2026-11-01T00:00:09Z", {
        phase: "repoll",
        observation: observation("pending", 8, 4),
        retrigger: retrigger("receipt-completed", {
          commit: NEW_SHA,
          ref: "refs/heads/feat/1-x",
          remote: NEW_SHA,
          receipt: "retrigger-1",
        }),
      }),
    ];
    for (const event of valid) expect(validateCiHandoffEvent(event)).toBe(true);

    // Shapes that carry no usable identity or phase evidence are refused.
    const invalid: Array<Record<string, unknown>> = [
      handoff("t", { observation: observation("maybe", 1, 0) }),
      handoff("t", { observation: observation("none", -1, 0) }),
      handoff("t", { observation: observation("none", 1.5, 0) }),
      handoff("t", { observation: observation("provider-error", 1, 2) }),
      handoff("t", { target: { ...target, head: "not-a-commit" } }),
      handoff("t", { target: { ...target, repo: "../example" } }),
      handoff("t", { target: { ...target, provider: "other" } }),
      handoff("t", { phase: "later" }),
      handoff("t", { phase: "repoll" }),
      handoff("t", { retrigger: retrigger("commit-created") }),
      handoff("t", { retrigger: retrigger("push-completed", { commit: NEW_SHA }) }),
      handoff("t", {
        retrigger: retrigger("receipt-completed", { commit: NEW_SHA, remote: NEW_SHA }),
      }),
    ];
    for (const event of invalid) expect(validateCiHandoffEvent(event)).toBe(false);

    // The target identity ignores wording and tracks repo, PR, head and branch.
    const identity = ciHandoffIdentity(target);
    expect(identity).toBe(ciHandoffIdentity({ ...target, repo: "Example/Example" }));
    expect(identity).not.toBe(ciHandoffIdentity({ ...target, head: OTHER_SHA }));
    expect(identity).not.toBe(ciHandoffIdentity({ ...target, pr: "8" }));
    expect(identity).not.toBe(ciHandoffIdentity({ ...target, repo: "other/example" }));

    // Written, unioned (duplicate and shuffled), read back and folded: the identity and totals survive.
    const rows = [
      { type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" },
      valid[0],
      valid[4],
      valid[6],
      valid[8],
    ];
    const shuffled = [rows[0]!, rows[4]!, rows[2]!, rows[1]!, rows[3]!, rows[2]!];
    const file = logFile(shuffled);
    const reread = readStatusRows(file);
    const state = foldCiHandoff(reread, target);
    expect(state).toMatchObject({
      phase: "repoll",
      attempts: 8,
      errors: 4,
      stale: 0,
      last: { result: "pending" },
      retrigger: {
        state: "receipt-completed",
        original: SHA,
        commit: NEW_SHA,
        remote: NEW_SHA,
        receipt: "retrigger-1",
      },
    });
    // A restart reads the same state from the same bytes.
    expect(foldCiHandoff(readStatusRows(file), target)).toEqual(state);
    // The run fold never mistakes a handoff row for a step or a run.
    expect(fold(readStatusEvents(file))).toEqual([
      { workflow: "build", startedAt: "2026-11-01T00:00:00Z", status: "IN_PROGRESS", steps: [] },
    ]);

    // Evidence for another head, PR or repository never counts toward this target.
    const mixed = [
      valid[0],
      handoff("2026-11-01T00:01:00Z", {
        target: { ...target, head: OTHER_SHA },
        observation: observation("success", 1, 0),
      }),
      handoff("2026-11-01T00:02:00Z", {
        target: { ...target, pr: "8" },
        observation: observation("failure", 1, 0),
      }),
      handoff("2026-11-01T00:03:00Z", {
        target: { ...target, repo: "other/example" },
        observation: observation("success", 1, 0),
      }),
    ];
    expect(foldCiHandoff(mixed, target)).toMatchObject({
      attempts: 6,
      errors: 0,
      stale: 3,
      last: { result: "none" },
    });
    expect(foldCiHandoff(mixed, { ...target, head: OTHER_SHA })).toMatchObject({
      attempts: 1,
      stale: 3,
      last: { result: "success" },
    });
    // A cumulative count that goes backwards is refused, not folded.
    expect(
      foldCiHandoff(
        [valid[0], handoff("2026-11-01T00:04:00Z", { observation: observation("none", 2, 0) })],
        target,
      ),
    ).toMatchObject({ attempts: 6, invalid: 1 });
    // No events for the target is a state, not an error.
    expect(foldCiHandoff([], target)).toMatchObject({
      attempts: 0,
      errors: 0,
      last: null,
      retrigger: null,
    });

    // The failed-only debug selection stays closed to handoff observations and keeps its identity.
    const selection = {
      mode: "ci" as const,
      provider: "github" as const,
      repo: "example/example",
      runId: "123",
      runAttempt: 1,
      runUrl: "https://github.com/example/example/actions/runs/123/attempts/1",
      workflowId: "456",
      workflowPath: ".github/workflows/consumer-ci.yml",
      headBranch: "feat/1-x",
      headSha: SHA,
      conclusion: "failure" as const,
      redTiers: ["unit" as const],
      via: "prompt-run",
    };
    expect(validateCiSelection(selection)).toBe(true);
    expect(validateCiSelection({ ...selection, conclusion: "success" })).toBe(false);
    expect(validateCiSelection({ ...selection, conclusion: "pending" })).toBe(false);
    expect(validateCiSelection(valid[2])).toBe(false);
    expect(validateCiHandoffEvent(selection)).toBe(false);
    expect(ciSelectionIdentity({ ...selection, via: "issue-run" })).toBe(
      ciSelectionIdentity(selection),
    );
    // A saved selection for a different head is not the evidence this target handed off.
    expect(ciSelectionIdentity({ ...selection, headSha: OTHER_SHA })).not.toBe(
      ciSelectionIdentity(selection),
    );
    expect(ciHandoffIdentity(target)).not.toBe(ciSelectionIdentity(selection));
  });
});

describe("directed status rows", () => {
  const validOwnerFix = {
    by: "owner",
    via: "direct",
    words: "fix the typo",
    episode: "2026-12-08T10:00:00Z",
    step: "build-plan-verify",
    attempt: 1,
    why: "typo broke test",
    commit: "abc1234",
    files: ["src/a.ts"],
    fix: "fixed typo and reran unit test",
    resume: "build-plan-verify attempt 2",
  };

  const validManagerFix = {
    by: "manager",
    words: "unstick repeated red verify",
    episode: "2026-12-08T10:00:00Z",
    step: "build-plan-verify",
    attempt: 2,
    why: "missing null check",
    commit: "def5678",
    files: ["src/b.ts"],
    fix: "added null check",
    resume: "build-plan-verify attempt 3",
    effortBefore: "medium",
    effortAfter: "high",
    modelBefore: "claude-sonnet-5-5",
    modelAfter: "claude-opus-5-5",
    redTest: "src/b.test.ts",
  };

  it("DIRECTED_ROW_TYPES holds exactly directed-fix, directed-signoff and directed-change", () => {
    expect(Object.keys(DIRECTED_ROW_TYPES.types)).toEqual([
      "directed-fix",
      "directed-signoff",
      "directed-change",
    ]);
    expect(DIRECTED_ROW_TYPES.types["directed-fix"]).toEqual({
      required: [
        "by",
        "words",
        "episode",
        "step",
        "attempt",
        "why",
        "commit",
        "files",
        "fix",
        "resume",
      ],
      requiredWhenOwner: ["via"],
      requiredWhenManager: ["effortBefore", "effortAfter", "modelBefore", "modelAfter", "redTest"],
      optional: ["group", "limit"],
    });
    expect(DIRECTED_ROW_TYPES.types["directed-signoff"]).toEqual({
      required: ["by", "words", "episode", "boxes"],
      requiredWhenOwner: ["via"],
      requiredWhenManager: [],
      optional: [],
    });
    expect(DIRECTED_ROW_TYPES.types["directed-change"]).toEqual({
      required: ["by", "words", "episode", "supersedes", "why"],
      requiredWhenOwner: ["via"],
      requiredWhenManager: [],
      optional: ["task"],
    });
    expect(DIRECTED_ROW_TYPES.by).toEqual(["owner", "manager"]);
    expect(DIRECTED_ROW_TYPES.via).toEqual(["direct", "manager"]);
    expect(DIRECTED_ROW_TYPES.reservedPrefixes).toEqual([
      "directed-",
      "owner-",
      "manager-",
      "manage-",
    ]);
    expect(DIRECTED_ROW_TYPES.allowedOwnerTypes).toEqual(["owner-pause", "owner-answer"]);
  });

  it("directedRowProblems refuses each old owner and manager row name", () => {
    const oldNames = [
      "owner-directed-fix",
      "owner-directed-fix-detail",
      "owner-authorized-continuation",
      "owner-signoff-verbal",
      "owner-direction-change",
      "manager-directed-fix",
    ];
    for (const name of oldNames) {
      const problems = directedRowProblems(name, {});
      expect(problems.length, name).toBeGreaterThan(0);
      expect(problems.join(" "), name).toContain("directed-fix");
    }
    expect(directedRowProblems("manager-directed-fix", {}).join(" ")).toContain("manager-");
    expect(directedRowProblems("manager-directed-fix", {}).join(" ")).not.toContain("manage-");
  });

  it("directedRowProblems refuses an unlisted directed- name", () => {
    const problems = directedRowProblems("directed-fixx", {});
    expect(problems.length).toBeGreaterThan(0);
    expect(problems.join(" ")).toContain("directed-");
  });

  it("directedRowProblems refuses a manage- row", () => {
    const problems = directedRowProblems("manage-run", {});
    expect(problems.length).toBeGreaterThan(0);
    expect(problems.join(" ")).toContain("manage-");
    expect(problems.join(" ")).not.toContain("manager-");
  });

  it("directedRowProblems passes owner-pause, owner-answer and free types", () => {
    expect(directedRowProblems("owner-pause", { reason: "decision" })).toEqual([]);
    expect(directedRowProblems("owner-answer", {})).toEqual([]);
    expect(directedRowProblems("owner-answer", { by: "owner" })).toEqual([]);
    expect(directedRowProblems("owner-answer", { by: "manager" })).toEqual([]);
    expect(directedRowProblems("ship-merge-ci", { head: "abc123" })).toEqual([]);
  });

  it("directedRowProblems names every missing directed-fix field", () => {
    const problems = directedRowProblems("directed-fix", {});
    const joined = problems.join("\n");
    for (const field of [
      "by",
      "words",
      "episode",
      "step",
      "attempt",
      "why",
      "commit",
      "files",
      "fix",
      "resume",
    ]) {
      expect(joined).toContain(field);
    }
    const emptyStr = directedRowProblems("directed-fix", { ...validOwnerFix, episode: "" });
    expect(emptyStr.length).toBeGreaterThan(0);
    expect(emptyStr.join("\n")).toContain("episode");
  });

  it("directedRowProblems requires via when by is owner", () => {
    const { via: _v, ...noVia } = validOwnerFix;
    expect(directedRowProblems("directed-fix", noVia).join("\n")).toContain("via");
    expect(directedRowProblems("directed-fix", { ...validOwnerFix, via: "" }).join("\n")).toContain(
      "via",
    );
    expect(directedRowProblems("directed-fix", validOwnerFix)).toEqual([]);
    expect(directedRowProblems("directed-fix", { ...validOwnerFix, via: "manager" })).toEqual([]);

    expect(
      directedRowProblems("directed-signoff", {
        by: "owner",
        words: "looks good",
        episode: "2026-12-08T10:00:00Z",
        boxes: ["box-1"],
      }).join("\n"),
    ).toContain("via");
    expect(
      directedRowProblems("directed-change", {
        by: "owner",
        words: "drop task 3",
        episode: "2026-12-08T10:00:00Z",
        supersedes: "task 3",
        why: "out of scope",
      }).join("\n"),
    ).toContain("via");
  });

  it("directedRowProblems requires the raise fields when by is manager", () => {
    const {
      effortBefore: _eb,
      effortAfter: _ea,
      modelBefore: _mb,
      modelAfter: _ma,
      redTest: _rt,
      ...baseManagerFix
    } = validManagerFix;
    const problems = directedRowProblems("directed-fix", baseManagerFix);
    const joined = problems.join("\n");
    for (const field of ["effortBefore", "effortAfter", "modelBefore", "modelAfter", "redTest"]) {
      expect(joined).toContain(field);
    }
    expect(directedRowProblems("directed-fix", validManagerFix)).toEqual([]);
    expect(directedRowProblems("directed-fix", { ...validManagerFix, via: "manager" })).toEqual([]);
  });

  it("directedRowProblems refuses by and via values outside their sets", () => {
    const badBy = directedRowProblems("directed-fix", { ...validOwnerFix, by: "worker" });
    expect(badBy.length).toBeGreaterThan(0);
    expect(badBy.join("\n")).toContain("by");

    const badVia = directedRowProblems("directed-fix", { ...validOwnerFix, via: "session-123" });
    expect(badVia.length).toBeGreaterThan(0);
    expect(badVia.join("\n")).toContain("via");
  });

  it("directedRowProblems refuses an owner-answer by outside owner and manager", () => {
    const problems = directedRowProblems("owner-answer", { by: "worker" });
    expect(problems.length).toBeGreaterThan(0);
    expect(problems.join("\n")).toContain("by");
  });

  it("managerUnstickEpisodes groups multiple directed-fix commits by episode, ignores owner rows, and throws in strict mode on missing episode", () => {
    const rows = [
      {
        type: "directed-fix",
        workflow: "build",
        at: "2026-12-08T10:00:00Z",
        ...validOwnerFix,
        episode: "owner-ep-1",
      },
      {
        type: "directed-fix",
        workflow: "build",
        at: "2026-12-08T10:01:00Z",
        ...validManagerFix,
        episode: "ep-1",
        commit: "aaa1111",
      },
      {
        type: "directed-fix",
        workflow: "build",
        at: "2026-12-08T10:02:00Z",
        ...validManagerFix,
        episode: "ep-1",
        commit: "bbb2222",
      },
      {
        type: "directed-fix",
        workflow: "build",
        at: "2026-12-08T10:03:00Z",
        ...validManagerFix,
        episode: "ep-2",
        commit: "ccc3333",
      },
    ];
    const episodes = managerUnstickEpisodes(rows);
    expect(episodes).toHaveLength(2);
    expect(episodes.map((e) => e.episode)).toEqual(["ep-1", "ep-2"]);
    expect(episodes[0]!.commits).toEqual(["aaa1111", "bbb2222"]);
    expect(episodes[1]!.commits).toEqual(["ccc3333"]);

    const missingEpisodeRow = {
      type: "directed-fix",
      workflow: "build",
      at: "2026-12-08T10:04:00Z",
      ...validManagerFix,
      episode: "",
    };
    expect(() => managerUnstickEpisodes([missingEpisodeRow], { strict: true })).toThrow(/episode/i);
    const { episode: _e, ...noEpisode } = validManagerFix;
    expect(() =>
      managerUnstickEpisodes(
        [{ type: "directed-fix", workflow: "build", at: "2026-12-08T10:05:00Z", ...noEpisode }],
        { strict: true },
      ),
    ).toThrow(/episode/i);
  });

  it("managerUnstickEpisodes captures first effortBefore/modelBefore, last effortAfter/modelAfter, and string or array files across commits", () => {
    const rows = [
      {
        type: "directed-fix",
        workflow: "build",
        at: "2026-12-08T10:01:00Z",
        ...validManagerFix,
        episode: "ep-multi",
        commit: "aaa1111",
        files: "src/a.ts",
        effortBefore: "medium",
        effortAfter: "high",
        modelBefore: "claude-sonnet-5-5",
        modelAfter: "claude-sonnet-5-5",
      },
      {
        type: "directed-fix",
        workflow: "build",
        at: "2026-12-08T10:05:00Z",
        ...validManagerFix,
        episode: "ep-multi",
        commit: "bbb2222",
        files: ["src/a.ts", "src/b.ts"],
        effortBefore: "high",
        effortAfter: "xhigh",
        modelBefore: "claude-sonnet-5-5",
        modelAfter: "claude-opus-5-5",
      },
    ];
    const episodes = managerUnstickEpisodes(rows);
    expect(episodes).toHaveLength(1);
    expect(episodes[0]).toMatchObject({
      episode: "ep-multi",
      commits: ["aaa1111", "bbb2222"],
      files: ["src/a.ts", "src/b.ts"],
      effortBefore: "medium",
      effortAfter: "xhigh",
      modelBefore: "claude-sonnet-5-5",
      modelAfter: "claude-opus-5-5",
    });
  });

  it("managerUnstickEpisodes preserves numeric episode and all-digit commit values written via status row and tracks row counts", () => {
    const rows = [
      {
        type: "directed-fix",
        workflow: "build",
        at: "2026-12-08T10:01:00Z",
        ...validManagerFix,
        episode: 1,
        commit: 1234567,
      },
      {
        type: "directed-fix",
        workflow: "build",
        at: "2026-12-08T10:02:00Z",
        ...validManagerFix,
        episode: 1,
        commit: "",
      },
    ];
    const episodes = managerUnstickEpisodes(rows, { strict: true });
    expect(episodes).toHaveLength(1);
    expect(episodes[0]).toMatchObject({
      episode: "1",
      commits: ["1234567"],
      rows: 2,
    });

    // Non-finite numeric episode values must still be rejected in strict mode.
    expect(() =>
      managerUnstickEpisodes(
        [
          {
            type: "directed-fix",
            workflow: "build",
            at: "2026-12-08T10:03:00Z",
            ...validManagerFix,
            episode: Number.NaN,
          },
        ],
        { strict: true },
      ),
    ).toThrow(/episode/i);
  });

  it("activeRunStatusRows and managerUnstickEpisodes keep chronological order across rows lacking or carrying unparseable timestamps", () => {
    const laterFix = {
      type: "directed-fix",
      workflow: "build",
      at: "2026-12-08T10:02:00Z",
      ...validManagerFix,
      episode: "ep-order",
      commit: "bbb2222",
      effortBefore: "high",
      effortAfter: "xhigh",
    };
    const noAtRow = {
      type: "note",
      workflow: "build",
    };
    const earlierFix = {
      type: "directed-fix",
      workflow: "build",
      at: "2026-12-08T10:01:00Z",
      ...validManagerFix,
      episode: "ep-order",
      commit: "aaa1111",
      effortBefore: "medium",
      effortAfter: "high",
    };

    // managerUnstickEpisodes must sort timestamped rows chronologically even when a row without `at` sits between them.
    const episodes = managerUnstickEpisodes([laterFix, noAtRow, earlierFix]);
    expect(episodes).toHaveLength(1);
    expect(episodes[0]).toMatchObject({
      episode: "ep-order",
      commits: ["aaa1111", "bbb2222"],
      effortBefore: "medium",
      effortAfter: "xhigh",
    });

    // activeRunStatusRows must exclude a prior-run row carrying an unparseable `at` string
    // and sort active timestamped rows chronologically across a row lacking `at`.
    const priorUnparseable = {
      type: "directed-fix",
      workflow: "build",
      at: "not-a-timestamp",
      ...validManagerFix,
      episode: "ep-prior-bad-at",
    };
    const active = activeRunStatusRows(
      [
        priorUnparseable,
        { type: "workflow-started", workflow: "build", at: "2026-12-08T10:00:00Z" },
        laterFix,
        noAtRow,
        earlierFix,
      ],
      "build",
    );
    expect(active.some((r) => r.episode === "ep-prior-bad-at")).toBe(false);
    const fixCommits = active.filter((r) => r.type === "directed-fix").map((r) => r.commit);
    expect(fixCommits).toEqual(["aaa1111", "bbb2222"]);
  });

  it("activeRunStatusRows excludes prior-run rows that share the exact whole-second timestamp of a later workflow-started", () => {
    const sameSecond = "2026-12-08T10:00:00Z";
    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", at: sameSecond },
      {
        type: "directed-fix",
        workflow: "build",
        at: sameSecond,
        ...validManagerFix,
        episode: "ep-run1",
        commit: "aaa1111",
      },
      { type: "workflow-failed", workflow: "build", at: sameSecond },
      { type: "workflow-started", workflow: "build", at: sameSecond },
      {
        type: "directed-fix",
        workflow: "build",
        at: sameSecond,
        ...validManagerFix,
        episode: "ep-run2",
        commit: "bbb2222",
      },
    ];

    const active = activeRunStatusRows(rows, "build");
    expect(active.some((r) => r.episode === "ep-run1")).toBe(false);
    expect(active.some((r) => r.type === "workflow-failed")).toBe(false);
    expect(active.filter((r) => r.type === "directed-fix").map((r) => r.episode)).toEqual([
      "ep-run2",
    ]);
  });
});

describe("repeatTests run and attempt boundaries", () => {
  it("repeatTests ignores null or empty attempt when current is 0 and returns empty when latest test-run belongs to an earlier run", () => {
    const nullAttemptRows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "test-run",
        workflow: "build",
        step: "build-group-gate-1",
        at: "2026-10-01T00:01:00Z",
        attempt: 1,
        failedTests: ["a"],
      },
      {
        type: "test-run",
        workflow: "build",
        step: "build-group-gate-1",
        at: "2026-10-01T00:02:00Z",
        attempt: null,
        failedTests: ["a"],
      },
    ];
    expect(repeatTests(nullAttemptRows, "build", "build-group-gate-1", 0)).toEqual([]);

    const emptyAttemptRows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "test-run",
        workflow: "build",
        step: "build-group-gate-1",
        at: "2026-10-01T00:01:00Z",
        attempt: 1,
        failedTests: ["a"],
      },
      {
        type: "test-run",
        workflow: "build",
        step: "build-group-gate-1",
        at: "2026-10-01T00:02:00Z",
        attempt: "",
        failedTests: ["a"],
      },
    ];
    expect(repeatTests(emptyAttemptRows, "build", "build-group-gate-1", 0)).toEqual([]);

    const priorRunRows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "test-run",
        workflow: "build",
        step: "build-run-tests",
        at: "2026-10-01T00:01:00Z",
        attempt: 1,
        failedTests: ["a"],
      },
      {
        type: "test-run",
        workflow: "build",
        step: "build-run-tests",
        at: "2026-10-01T00:02:00Z",
        attempt: 2,
        failedTests: ["a"],
      },
      { type: "workflow-started", workflow: "build", at: "2026-10-02T00:00:00Z" },
    ];
    expect(repeatTests(priorRunRows, "build", "build-run-tests")).toEqual([]);

    const syntheticRows: StatusRow[] = [
      {
        type: "test-run",
        workflow: "build",
        step: "build-run-tests",
        at: "2026-10-01T00:01:00Z",
        attempt: 1,
        failedTests: ["a"],
      },
      {
        type: "test-run",
        workflow: "build",
        step: "build-run-tests",
        at: "2026-10-01T00:02:00Z",
        attempt: 2,
        failedTests: ["a"],
      },
    ];
    expect(repeatTests(syntheticRows, "build", "build-run-tests")).toEqual(["a"]);
  });
});
