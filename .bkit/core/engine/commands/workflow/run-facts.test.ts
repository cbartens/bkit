import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { DatabaseSync } from "node:sqlite";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { type StatusEvent, type StatusRow, appendLine, recordAction } from "../../ledgers/status";
import { foldFrom, SCHEMA, totalsProblem, validate } from "../../ledgers/telemetry";
import { runCommand, type CommandSpec } from "../lib";
import { appendLedgerRows } from "./ledgers";
import { readStatusEvents, readStatusRows } from "./status";
import { blockHash } from "./test-identity";
import { testsReplayVerb } from "./test-proof";
import {
  agentContextBlock,
  antigravityTranscripts,
  buildBlock,
  chatFingerprint,
  ciEntry,
  chatTimestamps,
  claudeTranscripts,
  ciList,
  contextSource,
  hostChat,
  lineClass,
  minutesOf,
  modelsBlock,
  planBlock,
  planFiles,
  planTasks,
  readHostHooks,
  restateOutcome,
  runChats,
  runLines,
  runStatusRows,
  stepsBlock,
  testsLockBlock,
  timeBlock,
} from "./run-facts";
import { localLimit } from "../../../../../vitest.timeout-budget";

// Real git repos per test; a busy machine needs more than the default 5s.
const TIMEOUT = { timeout: localLimit(30_000) };

const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

const tmp = () => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-run-facts-")));
  dirs.push(d);
  return d;
};
const git = (cwd: string, ...args: string[]) =>
  spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
    cwd,
    encoding: "utf-8",
  }).stdout.trim();
const write = (root: string, rel: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  fs.writeFileSync(path.join(root, rel), body);
};
const lines = (n: number) => Array.from({ length: n }, (_, i) => `l${i}`).join("\n") + "\n";
/** Write `files` and commit them; returns the new HEAD. */
const commit = (cwd: string, msg: string, files: Record<string, string>) => {
  for (const [rel, body] of Object.entries(files)) write(cwd, rel, body);
  git(cwd, "add", "-A");
  git(cwd, "commit", "-qm", msg);
  return git(cwd, "rev-parse", "HEAD");
};
function repo() {
  const cwd = tmp();
  git(cwd, "init", "-q", "-b", "dev");
  const base = commit(cwd, "base", { "README.md": "base\n" });
  return { cwd, base };
}

type Row = StatusRow;
const T0 = Date.parse("2026-10-01T00:00:00Z");
/** A status row's step, or its type for a row with no step. */
const labelOf = (r: StatusEvent): string => ("step" in r ? String(r.step) : r.type);
const at = (minutes: number) => new Date(T0 + minutes * 60_000).toISOString();
const step = (minutes: number, name: string, extra: Record<string, unknown> = {}): Row =>
  ({ type: "step-done", workflow: "build", step: name, at: at(minutes), ...extra }) as Row;
const started = (minutes = 0): Row =>
  ({ type: "workflow-started", workflow: "build", at: at(minutes) }) as Row;

// ---------------------------------------------------------------------------

describe("lineClass", () => {
  it("splits changed files into code, tests and docs", () => {
    expect(lineClass("src/a.ts")).toBe("code");
    expect(lineClass("src/a.test.ts")).toBe("tests");
    expect(lineClass("tests/fixtures/x.json")).toBe("tests");
    expect(lineClass("pkg/foo_test.go")).toBe("tests");
    expect(lineClass("README.md")).toBe("docs");
    expect(lineClass("docs/diagram.svg")).toBe("docs");
  });
});

describe("timeBlock / minutesOf", () => {
  it("is start to end in minutes, to one decimal", () => {
    expect(minutesOf(90_000)).toBe(1.5);
    expect(timeBlock(T0, T0 + 196.4 * 60_000)).toEqual({
      start: T0,
      end: T0 + 196.4 * 60_000,
      totalMinutes: 196.4,
    });
  });
});

describe("runLines", TIMEOUT, () => {
  it("counts code, tests and docs apart, and leaves out plans, run logs and the ledgers", () => {
    const { cwd, base } = repo();
    const last = commit(cwd, "work", {
      "src/a.ts": lines(2),
      "src/a.test.ts": lines(3),
      "docs/guide.md": lines(1),
      "CHANGELOG.md": lines(1),
      // Left out: the plan and its log folder, and the ledgers.
      "docs/plans/202610/1-x-plan.md": lines(40),
      "docs/plans/202610/logs/1-x/status.jsonl": lines(9),
      "docs/deferrals.jsonl": lines(5),
      ".bkit/stats.jsonl": lines(7),
    });
    expect(runLines(cwd, base, last)).toEqual({
      total: { added: 7, deleted: 0, changed: 7, files: 4 },
      code: { added: 2, deleted: 0, files: 1 },
      tests: { added: 3, deleted: 0, files: 1 },
      docs: { added: 2, deleted: 0, files: 2 },
      merges: 0,
    });
  });

  it("counts deleted lines into changed", () => {
    const { cwd } = repo();
    const first = commit(cwd, "add", { "src/a.ts": lines(4) });
    const last = commit(cwd, "trim", { "src/a.ts": lines(1) });
    expect(runLines(cwd, first, last)?.total).toEqual({
      added: 0,
      deleted: 3,
      changed: 3,
      files: 1,
    });
  });

  it("cuts at each merge on the first-parent chain, so merged-in work is not counted", () => {
    const { cwd, base } = repo();
    git(cwd, "checkout", "-q", "-b", "side");
    commit(cwd, "side work", { "src/side.ts": lines(50) });
    git(cwd, "checkout", "-q", "dev");
    commit(cwd, "before merge", { "src/f1.ts": lines(1) });
    git(cwd, "merge", "-q", "--no-ff", "-m", "sync", "side");
    const last = commit(cwd, "after merge", { "src/f2.ts": lines(2) });
    expect(runLines(cwd, base, last)).toEqual({
      total: { added: 3, deleted: 0, changed: 3, files: 2 },
      code: { added: 3, deleted: 0, files: 2 },
      tests: { added: 0, deleted: 0, files: 0 },
      docs: { added: 0, deleted: 0, files: 0 },
      merges: 1,
    });
  });

  it("is null when first is not an ancestor of last, or either is missing", () => {
    const { cwd, base } = repo();
    git(cwd, "checkout", "-q", "-b", "other");
    const other = commit(cwd, "other", { "x.ts": lines(1) });
    git(cwd, "checkout", "-q", "dev");
    const last = commit(cwd, "mine", { "y.ts": lines(1) });
    expect(runLines(cwd, other, last)).toBeNull();
    expect(runLines(cwd, "", last)).toBeNull();
    expect(runLines(cwd, base, "")).toBeNull();
    expect(runLines(cwd, "0".repeat(40), last)).toBeNull();
  });

  it("is all zero for an empty range", () => {
    const { cwd, base } = repo();
    expect(runLines(cwd, base, base)).toMatchObject({
      total: { added: 0, deleted: 0, changed: 0, files: 0 },
      merges: 0,
    });
  });
});

describe("runStatusRows / stepsBlock / ciList", () => {
  it("takes the workflow's rows from its start on, in time order", () => {
    const events = [
      step(5, "build-a"),
      started(1),
      step(0, "build-before-start"),
      { ...step(3, "build-other"), workflow: "plan" },
      step(2, "build-b"),
    ] as StatusEvent[];
    expect(runStatusRows(events, "build", at(1)).map(labelOf)).toEqual([
      "workflow-started",
      "build-b",
      "build-a",
    ]);
  });

  it("leaves out engine-action rows (they carry no workflow)", () => {
    const file = path.join(tmp(), "status.jsonl");
    fs.writeFileSync(file, appendLine(started(1)));
    recordAction(file, { action: "comment", key: "k", hash: "h", ref: null });
    fs.appendFileSync(file, appendLine(step(3, "build-a")));
    expect(runStatusRows(readStatusEvents(file), "build", at(1)).map(labelOf)).toEqual([
      "workflow-started",
      "build-a",
    ]);
  });

  it("counts each step's rows and the minutes since the row before each; total = sum of byStep", () => {
    const rows = [
      started(0),
      step(1, "build-plan-verify"),
      { type: "workflow-meta", workflow: "build", at: at(2) } as Row,
      step(4, "build-tests-red"),
      step(5.5, "build-plan-verify"),
    ];
    const steps = stepsBlock(rows);
    expect(steps).toEqual({
      total: { n: 3, totalMinutes: 4.5 },
      byStep: {
        "build-plan-verify": { n: 2, totalMinutes: 2.5 },
        "build-tests-red": { n: 1, totalMinutes: 2 },
      },
    });
    expect(totalsProblem({ steps })).toBeUndefined();
  });

  // A row read back from `status.jsonl`: its type is not one `StatusEvent` declares.
  const journalRow = (fields: Record<string, unknown>): Row =>
    JSON.parse(JSON.stringify({ workflow: "build", ...fields }));

  it("leaves a run's step minutes unchanged when journal rows land between step rows", () => {
    const plain = [started(0), step(1, "build-a"), step(4, "build-b")];
    const journaled = [
      started(0),
      step(1, "build-a"),
      journalRow({ type: "engine-call", at: at(2), noun: "steps", verb: "finish" }),
      journalRow({ type: "completeness", at: at(3), verdict: "complete" }),
      step(4, "build-b"),
    ];
    expect(stepsBlock(journaled)).toEqual(stepsBlock(plain));
  });

  it("leaves a run's step minutes unchanged when a run-commits row lands between step rows", () => {
    const plain = [started(0), step(1, "build-a"), step(4, "build-b")];
    const stopped = [
      started(0),
      step(1, "build-a"),
      journalRow({ type: "run-commits", at: at(3), startSha: "a", commits: [], pushed: [] }),
      step(4, "build-b"),
    ];
    expect(stepsBlock(stopped)).toEqual(stepsBlock(plain));
  });

  it("starts a step clock at the previous step row, not at an invocation row", () => {
    const plain = [started(0), step(1, "build-a"), step(4, "build-b")];
    const issued = [
      started(0),
      step(1, "build-a"),
      journalRow({ type: "invocation", at: at(3), id: `inv-${"0".repeat(32)}`, step: "build-b" }),
      step(4, "build-b"),
    ];
    expect(stepsBlock(issued).byStep["build-b"]).toEqual({ n: 1, totalMinutes: 3 });
    expect(stepsBlock(issued)).toEqual(stepsBlock(plain));
  });

  it.each(["ci-handoff", "correction-rejected", "correction-candidate", "correction-succeeded"])(
    "starts a step clock at the previous step row, not at a %s row",
    (type) => {
      const plain = [started(0), step(1, "build-a"), step(4, "build-b")];
      const marked = [
        started(0),
        step(1, "build-a"),
        journalRow({ type, at: at(3), step: "build-b" }),
        step(4, "build-b"),
      ];
      expect(stepsBlock(marked).byStep["build-b"]).toEqual({ n: 1, totalMinutes: 3 });
      expect(stepsBlock(marked)).toEqual(stepsBlock(plain));
    },
  );

  it("is empty when the run has only its start row", () => {
    expect(stepsBlock([started(0)])).toEqual({ total: { n: 0, totalMinutes: 0 }, byStep: {} });
  });

  it("lists every close step's CI dispatch, in order, with outcome as status", () => {
    const rows = [
      started(0),
      step(1, "build-close-workflow", {
        ciDispatch: { outcome: "unresolved", reason: "ci-declared-no-run", attempts: 12 },
      }),
      step(2, "build-plan-verify", { ciDispatch: { outcome: "dispatched" } }),
      step(3, "build-close-workflow"),
      step(4, "build-close-workflow", { ciDispatch: { outcome: "dispatched", attempts: 1 } }),
    ];
    expect(ciList(rows)).toEqual([
      { status: "unresolved", reason: "ci-declared-no-run", attempts: 12 },
      { status: "dispatched", reason: null, attempts: 1 },
    ]);
    expect(ciEntry({})).toEqual({ status: null, reason: null, attempts: null });
  });

  it("stepsBlock skips auto-decision rows in step minutes", () => {
    const at = (m: number) => new Date(T0 + m * 60_000).toISOString();
    // One record per choice is a `decision-answer` row; it marks a moment, so it never splits a step.
    const rows = [
      { type: "workflow-started", workflow: "design", at: at(0) },
      { type: "decision-answer", workflow: "design", at: at(4), point: "design.grill" },
      { type: "step-done", workflow: "design", step: "design-x", at: at(10) },
    ];
    expect(stepsBlock(rows as never).byStep["design-x"]).toEqual({ n: 1, totalMinutes: 10 });
  });

  it("stepsBlock skips compaction-advice moment rows", () => {
    const at = (m: number) => new Date(T0 + m * 60_000).toISOString();
    const rows = [
      { type: "workflow-started", workflow: "build", at: at(0) },
      {
        type: "compaction-advice",
        workflow: "build",
        at: at(4),
        step: "build-x",
        stepLabel: "3",
        platform: "antigravity",
        session: "fp:0123456789ab",
        result: "advised",
        size: 312480,
        window: 300000,
        posted: true,
      },
      { type: "step-done", workflow: "build", step: "build-x", at: at(10) },
    ];
    expect(stepsBlock(rows as never).byStep["build-x"]).toEqual({ n: 1, totalMinutes: 10 });
  });
});

// ---------------------------------------------------------------------------

const FID = "5-x";
const MONTH = "202610";
const planRel = (name: string) => `docs/plans/${MONTH}/${name}`;
/** A task block with its TEST FIRST field (none when `tests` is null) and sub-step checkboxes. */
const task = (
  n: number,
  tests: Array<[string, string]> | null,
  subSteps = 0,
  extra: string[] = [],
) =>
  [
    `<!-- bkit:task ${n} start -->`,
    `- [ ] **TASK ${n}:** Do ${n}.`,
    ...extra,
    "  - **DONE WHEN:** done.",
    ...(tests === null
      ? []
      : ["  - **TEST FIRST:**", ...tests.map(([file, name]) => `    - \`${file}\` \`${name}\``)]),
    ...Array.from({ length: subSteps }, (_, i) => `  - [ ] Step ${n}.${i + 1}`),
    `<!-- bkit:task ${n} end -->`,
  ].join("\n");
/** GROUP `g` holding `tasks`. */
const group = (g: number, ...tasks: string[]) =>
  [
    `<!-- bkit:group ${g} start -->`,
    `### GROUP ${g}: Work`,
    ...tasks,
    `<!-- bkit:group ${g} end -->`,
  ].join("\n");
/** A plan holding `tasks` in GROUP 1. */
const plan = (...tasks: string[]) => `# Plan\n\n${group(1, ...tasks)}\n`;

describe("planBlock", () => {
  const convertRow = step(1, "build-plan-convert", { attempt: 1 });

  it("counts task headings, not every `- [` line: sub-step checkboxes are not tasks", () => {
    const root = tmp();
    write(
      root,
      planRel(`${FID}-plan.md`),
      plan(task(1, [["a.test.ts", "one"]], 3), task(2, [["b.test.ts", "two"]], 3)),
    );
    const block = planBlock(root, MONTH, FID, []);
    // Eight `- [` lines, two tasks.
    expect(block?.total.tasks).toBe(2);
    expect(block?.groups[0]?.tasks).toHaveLength(2);
  });

  it("planBlock reports converted when a convert row exists", () => {
    const root = tmp();
    write(root, planRel(`${FID}-plan.md`), plan(task(1, null)));
    expect(planBlock(root, MONTH, FID, [started(0)])?.source).toBe("file");
    expect(planBlock(root, MONTH, FID, [started(0), convertRow])?.source).toBe("converted");
    // A convert row of another workflow, or one that is not a step row, is not a conversion.
    const shipRow = { ...convertRow, workflow: "ship" } as Row;
    const meta = {
      type: "workflow-meta",
      workflow: "build",
      at: at(1),
      step: "build-plan-convert",
    };
    expect(planBlock(root, MONTH, FID, [shipRow, meta as Row])?.source).toBe("file");
  });

  it("planBlock reads groups from the plan", () => {
    const root = tmp();
    const pad = (text: string, kb: number) => text + "x".repeat(kb * 1024 - text.length);
    const text = `# Plan\n\n${group(1, task(1, null), task(2, [["a.test.ts", "x"]]))}\n${group(2, task(3, null))}\n`;
    write(root, planRel(`${FID}-plan.md`), pad(text, 2));
    // Files a split wrote are not read: the plan file is the whole plan.
    write(root, planRel(`${FID}-plan-1.md`), plan(task(1, null)));
    const block = planBlock(root, MONTH, FID, [convertRow]);
    expect(block).toEqual({
      source: "converted",
      total: { tasks: 3, kb: 2 },
      groups: [
        {
          tasks: [
            { tests: null, testFiles: null },
            { tests: 1, testFiles: 1 },
          ],
        },
        { tasks: [{ tests: null, testFiles: null }] },
      ],
    });
    expect(totalsProblem({ plan: block })).toBeUndefined();
    expect(block).not.toHaveProperty("subPlans");
    expect(block).not.toHaveProperty("complexity");
  });

  it("reads per task its Test first tests and distinct test files; null for a task without the field", () => {
    const root = tmp();
    write(
      root,
      planRel(`${FID}-plan.md`),
      plan(
        task(1, [
          ["a.test.ts", "one"],
          ["a.test.ts", "two"],
          ["b.test.ts", "three"],
        ]),
        task(2, null),
        [
          "<!-- bkit:task 3 start -->",
          "- [ ] **TASK 3:** Docs.",
          "  - **DONE WHEN:** done.",
          "  - **TEST FIRST:** n/a — docs only.",
          "<!-- bkit:task 3 end -->",
        ].join("\n"),
      ),
    );
    expect(planBlock(root, MONTH, FID, [])?.groups[0]?.tasks).toEqual([
      { tests: 3, testFiles: 2 },
      { tests: null, testFiles: null },
      { tests: 0, testFiles: 0 },
    ]);
  });

  it("planTasks counts tasks per group", () => {
    const text = `# Plan\n\n${group(1, task(1, null), task(2, null))}\n${group(2, task(3, [["a.test.ts", "x"]]))}\n`;
    expect(planTasks(text)).toEqual([
      [
        { tests: null, testFiles: null },
        { tests: null, testFiles: null },
      ],
      [{ tests: 1, testFiles: 1 }],
    ]);
  });

  it("is undefined when the feature has no plan file", () => {
    const root = tmp();
    write(root, planRel(`${FID}-plan-1.md`), plan(task(1, null)));
    expect(planBlock(root, MONTH, FID, [convertRow])).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------

describe("buildBlock", () => {
  const rows = [
    started(0),
    step(1, "build-tests-red"),
    step(2, "build-tests-red"),
    step(3, "build-plan-verify", { group: 1, attempt: 1, verdict: "FAIL", failures: 1 }),
    step(4, "build-plan-gaps-remediate", {
      group: 1,
      attempt: 1,
      verdict: "FAIL",
      strategy: "STANDARD",
    }),
    step(5, "build-plan-verify", { group: 1, attempt: 2, verdict: "PASS", failures: 0 }),
    step(6, "build-tests-red"),
    step(7, "build-plan-verify-holistic", { verdict: "FAIL", failures: 2 }),
    step(8, "build-plan-verify-holistic", { verdict: "PASS", failures: 0 }),
    step(9, "build-challenge", { verdict: "CONCERNS" }),
  ];

  /** A plan file holding planned tasks and the tasks `challenge merge` appended at `severities`. */
  function challengePlan(...severities: string[]) {
    const file = path.join(tmp(), "plan.md");
    const appended = severities.map((sev, i) =>
      task(i + 3, [["src/a.test.ts", "guards it"]], 0, [
        `  **Severity:** ${sev} · **Fixable:** true · **Location:** \`src/a.ts:${i + 1}\` · **Round:** 1`,
      ]),
    );
    fs.writeFileSync(
      file,
      `# Plan\n\n${group(1, task(1, null), task(2, null))}\n${group(2, ...appended)}\n`,
    );
    return file;
  }
  /** `docs/deferrals.jsonl` rows `challenge merge` writes for LOW findings, plus one from another step. */
  const lowRows = (n: number) => [
    ...Array.from({ length: n }, (_, i) => ({
      kind: "deferral",
      key: `5-x-challenge-low-src-b-ts-${i}`,
      severity: "LOW",
      by: { workflow: "build", step: "build-challenge" },
    })),
    { kind: "deferral", key: "other", severity: "LOW", by: { workflow: "build", step: "build-x" } },
  ];

  it("reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs", () => {
    const block = buildBlock(rows, [challengePlan("HIGH", "MEDIUM")], lowRows(2));
    expect(block).toEqual({
      verify: [
        { group: 1, attempt: 1, verdict: "FAIL", failures: 1 },
        { group: 1, attempt: 2, verdict: "PASS", failures: 0 },
      ],
      gapsRemediate: [{ group: 1, attempt: 1, verdict: "FAIL" }],
      holistic: { verdict: "PASS", failures: 0 },
      challenge: {
        verdict: "CONCERNS",
        findings: { total: 4, CRITICAL: 0, HIGH: 1, MEDIUM: 1, LOW: 2 },
      },
      redTests: 3,
    });
  });

  it("buildBlock keys verify attempts by group", () => {
    const grouped = [
      started(0),
      step(1, "build-plan-verify", { group: 1, attempt: 1, verdict: "PASS", failures: 0 }),
      step(2, "build-plan-verify", { group: 2, attempt: 1, verdict: "FAIL", failures: 1 }),
      step(3, "build-plan-gaps-remediate", {
        group: 2,
        attempt: 1,
        verdict: "PASS",
        strategy: "STANDARD",
      }),
    ];
    const block = buildBlock(grouped, [], []);
    expect(block.verify).toEqual([
      { group: 1, attempt: 1, verdict: "PASS", failures: 0 },
      { group: 2, attempt: 1, verdict: "FAIL", failures: 1 },
    ]);
    expect(block.gapsRemediate).toEqual([{ group: 2, attempt: 1, verdict: "PASS" }]);
    for (const v of [...block.verify!, ...block.gapsRemediate!])
      expect(v).not.toHaveProperty("subPlan");
  });

  it("its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows", () => {
    const build = buildBlock(rows, [challengePlan("HIGH", "MEDIUM")], lowRows(2));
    const f = build.challenge!.findings!;
    expect(f.total).toBe(f.CRITICAL + f.HIGH + f.MEDIUM + f.LOW);
    const steps = stepsBlock(rows);
    expect(build.redTests).toBe(steps.byStep["build-tests-red"]!.n);
    expect(totalsProblem({ steps, build })).toBeUndefined();
  });

  it("carries the latest challenge size gate on the challenge block", () => {
    const gateRow = (
      linesChanged: number,
      filesChanged: number,
      size: string,
      skipped: boolean,
    ) => ({
      type: "challenge-gate",
      workflow: "build",
      at: rows.at(-1)!.at,
      range: "origin/dev...HEAD",
      linesChanged,
      filesChanged,
      size,
      skipped,
    });
    // `challenge-gate` rows are not fold events; the run's rows carry them all the same.
    const withGate = [
      ...rows.slice(0, -1),
      gateRow(900, 12, "large", false),
      gateRow(42, 3, "small", true),
      rows.at(-1)!,
    ] as typeof rows;
    const block = buildBlock(withGate, [challengePlan()], []);
    expect(block.challenge).toEqual({
      verdict: "CONCERNS",
      findings: { total: 0, CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 },
      gate: { size: "small", linesChanged: 42, filesChanged: 3, skipped: true },
    });
  });

  it("counts challenge findings from appended tasks", () => {
    expect(buildBlock(rows, [challengePlan("HIGH", "MEDIUM")], lowRows(1)).challenge).toEqual({
      verdict: "CONCERNS",
      findings: { total: 3, CRITICAL: 0, HIGH: 1, MEDIUM: 1, LOW: 1 },
    });
  });

  it("counts findings once the merge ran; empty without the build's steps", () => {
    expect(buildBlock(rows, [challengePlan()], []).challenge).toEqual({
      verdict: "CONCERNS",
      findings: { total: 0, CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 },
    });
    expect(buildBlock([started(0)], [challengePlan("HIGH")], lowRows(1))).toEqual({
      verify: [],
      gapsRemediate: [],
      holistic: null,
      challenge: null,
      redTests: 0,
    });
  });
});

// ---------------------------------------------------------------------------

describe("restateOutcome", () => {
  const SHA = "a".repeat(40);
  function closed(opts: { done?: boolean; outcome?: boolean } = {}) {
    const tree = tmp();
    const status = path.join(tree, "status.jsonl");
    const rows = [
      { type: "workflow-started", workflow: "build", at: at(0) },
      ...(opts.done === false
        ? []
        : [
            { type: "workflow-done", workflow: "build", at: at(1), parentSha: "b".repeat(40) },
            { type: "workflow-done", workflow: "build", at: at(5), parentSha: SHA },
            { type: "workflow-done", workflow: "plan", at: at(6), parentSha: "c".repeat(40) },
          ]),
    ];
    fs.writeFileSync(status, rows.map((r) => `${JSON.stringify(r)}\n`).join(""));
    if (opts.outcome !== false) {
      appendLedgerRows(tree, "stats", [
        {
          kind: "outcome",
          by: { workflow: "build", step: "build-close-workflow" },
          summary: `Workflow build close ended done at ${SHA}.`,
          run: { parentSha: SHA },
          time: timeBlock(T0, T0 + 60_000),
          ending: "done",
          ci: [{ status: "unresolved", reason: "gh-error", attempts: 3 }],
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
        },
      ]);
    }
    return { tree, status, stats: path.join(tree, ".bkit", "stats.jsonl") };
  }
  const readRows = (file: string) =>
    fs
      .readFileSync(file, "utf-8")
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>);

  it("appends the run's outcome again with the dispatch added to ci; it supersedes the close's", () => {
    const { tree, status, stats } = closed();
    const log: string[] = [];
    expect(
      restateOutcome(tree, status, "build", { outcome: "dispatched", attempts: 1 }, (m) =>
        log.push(m),
      ),
    ).toBe(true);
    const [first, second] = readRows(stats);
    expect(second).toMatchObject({
      schema: 3,
      kind: "outcome",
      run: { parentSha: SHA },
      ending: "done",
      ci: [
        { status: "unresolved", reason: "gh-error", attempts: 3 },
        { status: "dispatched", reason: null, attempts: 1 },
      ],
    });
    expect(second!.ts as number).toBeGreaterThan(first!.ts as number);
    expect(validate(second)).toEqual({ ok: true });
    const folded = [...foldFrom([stats]).state.values()].filter((e) => e.kind === "outcome");
    expect(folded).toHaveLength(1);
    expect(folded[0]).toMatchObject({ ending: "done", ci: [{}, { status: "dispatched" }] });
    expect(log).toEqual([]);
  });

  it("ending is close-failed when the dispatch is unresolved", () => {
    const { tree, status, stats } = closed();
    restateOutcome(tree, status, "build", { outcome: "unresolved", reason: "gh-error" }, () => {});
    expect(readRows(stats).at(-1)).toMatchObject({
      ending: "close-failed",
      ci: [{}, { status: "unresolved", reason: "gh-error", attempts: null }],
    });
  });

  it("is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it", () => {
    const noDone = closed({ done: false });
    const log: string[] = [];
    expect(restateOutcome(noDone.tree, noDone.status, "build", {}, (m) => log.push(m))).toBe(false);
    expect(log.join("\n")).toContain("no build workflow-done row with parentSha");

    const noOutcome = closed({ outcome: false });
    expect(restateOutcome(noOutcome.tree, noOutcome.status, "build", {}, (m) => log.push(m))).toBe(
      false,
    );
    expect(log.join("\n")).toContain(`no build outcome row for ${SHA.slice(0, 12)}`);
    expect(fs.existsSync(noOutcome.stats)).toBe(false);
  });

  it("restateOutcome writes an updated summary and handles older summaryless outcome rows", () => {
    const initialSummary = "Initial build close outcome before CI dispatch.";
    const treeA = tmp();
    const statusA = path.join(treeA, "status.jsonl");
    const statsA = path.join(treeA, ".bkit", "stats.jsonl");
    fs.writeFileSync(
      statusA,
      `${JSON.stringify({ type: "workflow-done", workflow: "build", at: at(5), parentSha: SHA })}\n`,
    );
    appendLedgerRows(treeA, "stats", [
      {
        kind: "outcome",
        by: { workflow: "build", step: "build-close-workflow" },
        summary: initialSummary,
        run: { parentSha: SHA },
        time: timeBlock(T0, T0 + 60_000),
        ending: "done",
        ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
      },
    ]);

    const logA: string[] = [];
    expect(
      restateOutcome(
        treeA,
        statusA,
        "build",
        { outcome: "unresolved", reason: "gh-error", attempts: 2 },
        (m) => logA.push(m),
      ),
    ).toBe(true);
    expect(logA).toEqual([]);
    const restatedA = readRows(statsA).at(-1)!;
    expect(restatedA["summary"]).not.toBe(initialSummary);
    expect(restatedA).toMatchObject({
      ending: "close-failed",
      summary: expect.stringMatching(/^\S[^\r\n]*$/),
    });
    expect(String(restatedA["summary"])).toContain("close-failed");
    expect(String(restatedA["summary"])).toContain("unresolved");
    expect(validate(restatedA)).toEqual({ ok: true });

    const treeB = tmp();
    const statusB = path.join(treeB, "status.jsonl");
    const statsB = path.join(treeB, ".bkit", "stats.jsonl");
    fs.writeFileSync(
      statusB,
      `${JSON.stringify({ type: "workflow-done", workflow: "build", at: at(5), parentSha: SHA })}\n`,
    );
    fs.mkdirSync(path.dirname(statsB), { recursive: true });
    fs.writeFileSync(
      statsB,
      `${JSON.stringify({
        schema: SCHEMA,
        ts: T0 + 60_001,
        kind: "outcome",
        repo: "cbartens/bkit",
        bkit: { version: "6.2.0" },
        by: { workflow: "build", step: "build-close-workflow" },
        run: { parentSha: SHA },
        time: timeBlock(T0, T0 + 60_000),
        ending: "done",
        ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
      })}\n`,
    );

    const logB: string[] = [];
    expect(
      restateOutcome(treeB, statusB, "build", { outcome: "dispatched", attempts: 1 }, (m) =>
        logB.push(m),
      ),
    ).toBe(true);
    expect(logB).toEqual([]);
    const restatedB = readRows(statsB).at(-1)!;
    expect(restatedB).toMatchObject({
      ending: "done",
      summary: expect.stringMatching(/^\S[^\r\n]*$/),
    });
    expect(String(restatedB["summary"])).toContain("done");
    expect(String(restatedB["summary"])).toContain("dispatched");
    expect(validate(restatedB)).toEqual({ ok: true });
  });

  it("restateOutcome ignores failed outcome rows sharing parentSha with a closed run", () => {
    const { tree, status, stats } = closed();
    const closedTs = readRows(stats)[0]!["ts"] as number;
    fs.appendFileSync(
      stats,
      `${JSON.stringify({
        schema: SCHEMA,
        ts: closedTs + 60_001,
        kind: "outcome",
        repo: "cbartens/bkit",
        bkit: { version: "6.3.0" },
        by: { workflow: "build", step: "build-fail" },
        summary: `Workflow build failed (ci-failed) at step build-verify (${SHA}).`,
        run: { parentSha: SHA },
        time: timeBlock(T0 + 120_000, T0 + 180_000),
        ending: "failed",
        cause: "ci-failed",
        failedStep: "build-verify",
        ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
      })}\n`,
    );

    const log: string[] = [];
    expect(
      restateOutcome(tree, status, "build", { outcome: "dispatched", attempts: 1 }, (m) =>
        log.push(m),
      ),
    ).toBe(true);
    expect(log).toEqual([]);
    const restated = readRows(stats).at(-1)!;
    expect(restated).toMatchObject({
      ending: "done",
      run: { parentSha: SHA },
      ci: [
        { status: "unresolved", reason: "gh-error", attempts: 3 },
        { status: "dispatched", reason: null, attempts: 1 },
      ],
    });
    expect(restated["cause"]).toBeUndefined();
    expect(restated["failedStep"]).toBeUndefined();
    expect(validate(restated)).toEqual({ ok: true });
  });
});

describe("agentContextBlock", () => {
  beforeEach(() => {
    vi.stubEnv("CODEX_HOME", tmp());
  });
  afterEach(() => {
    vi.unstubAllEnvs();
  });
  const SID = "bd405f8d-04d5-5a84-a4a1-4aeb49608fa9";
  const T0 = Date.parse("2026-10-24T10:00:00.000Z");
  const iso = (ms: number) => new Date(ms).toISOString();
  /** One assistant line: context = input + cache write + cache read. */
  const turn = (ms: number, id: string, input: number, write: number, read: number, model = "m") =>
    JSON.stringify({
      type: "assistant",
      timestamp: iso(ms),
      message: {
        id,
        model,
        usage: {
          input_tokens: input,
          cache_creation_input_tokens: write,
          cache_read_input_tokens: read,
          output_tokens: 7,
        },
      },
    });
  /** A Claude config dir holding `agents` as subagents of session SID under project `proj`. */
  const claudeDir = (
    agents: Array<{ name: string; type?: string; lines: string[] }>,
    proj = "-tmp-repo",
    mainLines: string[] = [],
  ) => {
    const dir = tmp();
    const sub = path.join(dir, "projects", proj, SID, "subagents");
    fs.mkdirSync(sub, { recursive: true });
    fs.writeFileSync(
      path.join(dir, "projects", proj, `${SID}.jsonl`),
      mainLines.length === 0 ? "" : mainLines.join("\n") + "\n",
    );
    for (const a of agents) {
      fs.writeFileSync(path.join(sub, `${a.name}.jsonl`), a.lines.join("\n") + "\n");
      if (a.type !== undefined)
        fs.writeFileSync(
          path.join(sub, `${a.name}.meta.json`),
          JSON.stringify({ agentType: a.type }),
        );
    }
    return dir;
  };

  it("per agent type: the largest context of any of its subagents and how many ran", () => {
    const dir = claudeDir([
      {
        name: "agent-a1",
        type: "bkit-build-plan-tasks",
        lines: [turn(T0 + 1000, "m1", 10, 100, 1000), turn(T0 + 2000, "m2", 5, 50, 90_000)],
      },
      {
        name: "agent-a2",
        type: "bkit-build-plan-tasks",
        lines: [turn(T0 + 3000, "m3", 1, 2, 170_000)],
      },
      { name: "agent-a3", type: "bkit-build-plan-verify", lines: [turn(T0 + 4000, "m4", 1, 1, 1)] },
    ]);
    expect(agentContextBlock(T0, T0 + 60_000, { sessionId: SID, claudeDir: dir })).toEqual({
      host: "claude-code",
      byAgent: {
        "bkit-build-plan-tasks": { peak: 170_003, runs: 2 },
        "bkit-build-plan-verify": { peak: 3, runs: 1 },
      },
    });
  });

  it("leaves out model calls outside the run, synthetic messages and malformed lines", () => {
    const dir = claudeDir([
      { name: "agent-early", type: "x", lines: [turn(T0 - 1000, "e1", 1, 1, 500_000)] },
      { name: "agent-late", type: "x", lines: [turn(T0 + 120_000, "l1", 1, 1, 500_000)] },
      {
        name: "agent-in",
        type: "x",
        lines: [
          "{not json",
          turn(T0 + 10, "i1", 1, 0, 9),
          turn(T0 + 20, "i2", 0, 0, 999_999, "<synthetic>"),
        ],
      },
    ]);
    expect(agentContextBlock(T0, T0 + 60_000, { sessionId: SID, claudeDir: dir })).toEqual({
      host: "claude-code",
      byAgent: { x: { peak: 10, runs: 1 } },
    });
  });

  it("context block counts calls by their own time across the run's chats", () => {
    const dir = claudeDir([
      {
        name: "agent-span",
        type: "x",
        lines: [turn(T0 - 1000, "s1", 0, 0, 400_000), turn(T0 + 10, "s2", 0, 0, 20)],
      },
    ]);
    const OTHER = "0a0b0c0d-1111-2222-3333-444455556666";
    const sub = path.join(dir, "projects", "-tmp-repo", OTHER, "subagents");
    fs.mkdirSync(sub, { recursive: true });
    fs.writeFileSync(path.join(sub, "agent-o.jsonl"), turn(T0 + 20, "o1", 0, 0, 30) + "\n");
    fs.writeFileSync(path.join(sub, "agent-o.meta.json"), JSON.stringify({ agentType: "y" }));
    const src = { sessionId: SID, claudeDir: dir };
    // Started before the run, called the model inside it: only the call inside counts.
    expect(agentContextBlock(T0, T0 + 60_000, src)?.byAgent).toEqual({ x: { peak: 20, runs: 1 } });
    // A second chat named on the run's session rows is read too.
    expect(
      agentContextBlock(T0, T0 + 60_000, src, [chatFingerprint("claude-code", OTHER)])?.byAgent,
    ).toEqual({ x: { peak: 20, runs: 1 }, y: { peak: 30, runs: 1 } });
    // With no running chat, the session rows alone name the chats.
    expect(
      agentContextBlock(T0, T0 + 60_000, { sessionId: undefined, claudeDir: dir }, [
        chatFingerprint("claude-code", OTHER),
      ])?.byAgent,
    ).toEqual({ y: { peak: 30, runs: 1 } });
  });

  it("a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>`", () => {
    expect(chatFingerprint("claude-code", SID)).toBe(
      `fp:${createHash("sha256").update(`claude-code:${SID}`).digest("hex").slice(0, 12)}`,
    );
    const none = { ancestry: [], hooks: [] };
    expect(hostChat({ CLAUDE_CODE_SESSION_ID: SID }, none)).toEqual({
      platform: "claude-code",
      id: SID,
    });
    expect(hostChat({ CLAUDE_CODE_SESSION_ID: "../x" }, none)).toEqual({ platform: "unknown" });
    expect(hostChat({}, none)).toEqual({ platform: "unknown" });
  });

  it("runChats: the run's session fingerprints, each once, in row order", () => {
    const rows = [
      { type: "workflow-started", workflow: "build", at: "a" },
      { type: "session", workflow: "build", at: "b", session: "fp:1" },
      { type: "session", workflow: "build", at: "c", session: "fp:2" },
      { type: "session", workflow: "build", at: "d", session: "fp:1" },
    ];
    expect(runChats(rows as never)).toEqual(["fp:1", "fp:2"]);
  });

  it("stepsBlock skips session and owner rows when timing a step", () => {
    const at = (m: number) => new Date(T0 + m * 60_000).toISOString();
    const rows = [
      { type: "workflow-started", workflow: "build", at: at(0) },
      { type: "session", workflow: "build", at: at(5) },
      { type: "owner-pause", workflow: "build", at: at(6) },
      { type: "owner-answer", workflow: "build", at: at(8) },
      { type: "step-done", workflow: "build", step: "build-x", at: at(10) },
    ];
    expect(stepsBlock(rows as never).byStep["build-x"]).toEqual({ n: 1, totalMinutes: 10 });
  });

  it("stepsBlock times a gate step across its test-run rows", () => {
    const at = (m: number) => new Date(T0 + m * 60_000).toISOString();
    const rows = [
      { type: "workflow-started", workflow: "build", at: at(0) },
      { type: "test-run", workflow: "build", step: "build-group-gate-1", at: at(4) },
      { type: "test-run", workflow: "build", step: "build-group-gate-1", at: at(9) },
      { type: "step-done", workflow: "build", step: "build-group-gate", at: at(10) },
    ];
    expect(stepsBlock(rows as never).byStep["build-group-gate"]).toEqual({
      n: 1,
      totalMinutes: 10,
    });
  });

  it("a subagent without a meta file counts as `unknown`", () => {
    const dir = claudeDir([{ name: "agent-n", lines: [turn(T0 + 10, "n1", 4, 0, 0)] }]);
    expect(agentContextBlock(T0, T0 + 60_000, { sessionId: SID, claudeDir: dir })?.byAgent).toEqual(
      { unknown: { peak: 4, runs: 1 } },
    );
  });

  it("undefined, never a throw, without a session id, a transcript or a subagent in the run", () => {
    const dir = claudeDir([{ name: "agent-e", type: "x", lines: [turn(T0 - 5, "e", 1, 1, 1)] }]);
    expect(agentContextBlock(T0, T0 + 1, { sessionId: undefined, claudeDir: dir })).toBeUndefined();
    expect(agentContextBlock(T0, T0 + 1, { sessionId: "../etc", claudeDir: dir })).toBeUndefined();
    expect(
      agentContextBlock(T0, T0 + 1, { sessionId: SID, claudeDir: path.join(dir, "missing") }),
    ).toBeUndefined();
    expect(agentContextBlock(T0, T0 + 1, { sessionId: SID, claudeDir: dir })).toBeUndefined();
    const other = claudeDir([]);
    fs.writeFileSync(path.join(other, "projects", "a-file"), "");
    expect(agentContextBlock(T0, T0 + 1, { sessionId: SID, claudeDir: other })).toBeUndefined();
  });

  it.skipIf(process.getuid?.() === 0)(
    "undefined, never a throw, when a folder cannot be read",
    () => {
      const dir = claudeDir([{ name: "agent-u", type: "x", lines: [turn(T0 + 1, "u", 1, 1, 1)] }]);
      const sub = path.join(dir, "projects", "-tmp-repo", SID, "subagents");
      const run = () => agentContextBlock(T0, T0 + 10, { sessionId: SID, claudeDir: dir });
      for (const [locked, mode] of [
        [sub, 0o000],
        [sub, 0o444],
        [path.join(dir, "projects"), 0o000],
        [dir, 0o000],
      ] as const) {
        fs.chmodSync(locked, mode);
        try {
          expect(run(), `${locked} ${mode.toString(8)}`).toBeUndefined();
        } finally {
          fs.chmodSync(locked, 0o755);
        }
      }
      fs.mkdirSync(path.join(dir, "projects", "-a-locked"));
      fs.chmodSync(path.join(dir, "projects", "-a-locked"), 0o000);
      try {
        expect(run()?.byAgent).toEqual({ x: { peak: 3, runs: 1 } });
      } finally {
        fs.chmodSync(path.join(dir, "projects", "-a-locked"), 0o755);
      }
    },
  );

  it("the block passes outcome-row validation", () => {
    const dir = claudeDir([{ name: "agent-v", type: "x", lines: [turn(T0 + 1, "v", 1, 2, 3)] }]);
    const context = agentContextBlock(T0, T0 + 10, { sessionId: SID, claudeDir: dir });
    const row = {
      schema: SCHEMA,
      ts: T0,
      kind: "outcome",
      repo: "o/r",
      bkit: { version: "1.0.0" },
      by: { workflow: "build", step: "build-close-workflow" },
      summary: "Workflow build close ended done.",
      run: { parentSha: "a".repeat(40) },
      time: null,
      ending: "done",
      ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
      context,
    };
    expect(validate(row)).toEqual({ ok: true });
    expect(
      validate({ ...row, context: { host: "claude-code", byAgent: { x: { peak: "1" } } } }).ok,
    ).toBe(false);
  });

  it("hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID", () => {
    const OTHER = "0a0b0c0d-1111-2222-3333-444455556666";
    const none = { ancestry: [], hooks: [] };
    const inClaude = { ancestry: ["/bin/zsh", "/usr/local/bin/claude"], hooks: [] };
    expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: SID }, none)).toEqual({
      platform: "antigravity",
      id: SID,
    });
    expect(
      hostChat({ CLAUDE_CODE_SESSION_ID: "", ANTIGRAVITY_CONVERSATION_ID: SID }, none),
    ).toEqual({ platform: "antigravity", id: SID });
    expect(
      hostChat({ CLAUDE_CODE_SESSION_ID: OTHER, ANTIGRAVITY_CONVERSATION_ID: SID }, inClaude),
    ).toEqual({ platform: "claude-code", id: OTHER });
    // Two variables and no host program: nothing decides between them.
    expect(
      hostChat({ CLAUDE_CODE_SESSION_ID: OTHER, ANTIGRAVITY_CONVERSATION_ID: SID }, none),
    ).toEqual({ platform: "unknown" });
    expect(
      hostChat({ CLAUDE_CODE_SESSION_ID: "../x", ANTIGRAVITY_CONVERSATION_ID: SID }, inClaude),
    ).toEqual({ platform: "claude-code" });
    expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: "../etc" }, none)).toEqual({
      platform: "unknown",
    });
    expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: "" }, none)).toEqual({ platform: "unknown" });
  });

  const plannerTurn = (ms: number, input: number, cacheRead: number, output = 7) =>
    JSON.stringify({
      type: "PLANNER_RESPONSE",
      created_at: iso(ms),
      input_tokens: input,
      cache_read_tokens: cacheRead,
      output_tokens: output,
    });
  const antigravityDir = (conversations: Array<{ id: string; lines: string[] }>) => {
    const dir = tmp();
    for (const c of conversations) {
      const logDir = path.join(dir, "brain", c.id, ".system_generated", "logs");
      fs.mkdirSync(logDir, { recursive: true });
      fs.writeFileSync(path.join(logDir, "transcript.jsonl"), c.lines.join("\n") + "\n");
    }
    return dir;
  };
  const antigravitySrc = (conversationId: string | undefined, appDataDir: string) => ({
    sessionId: undefined,
    claudeDir: path.join(appDataDir, ".claude"),
    conversationId,
    appDataDir,
  });

  it("agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl", () => {
    const OTHER = "0a0b0c0d-1111-2222-3333-444455556666";
    const dir = antigravityDir([
      {
        id: SID,
        lines: [
          plannerTurn(T0 - 1000, 500_000, 0),
          "{not json",
          JSON.stringify({
            type: "GENERIC",
            created_at: iso(T0 + 500),
            input_tokens: 999_999,
            cache_read_tokens: 999_999,
          }),
          plannerTurn(T0 + 1000, 17_094, 0, 400),
          plannerTurn(T0 + 2000, 27_016, 17_095, 600),
          plannerTurn(T0 + 120_000, 500_000, 0),
        ],
      },
      {
        id: OTHER,
        lines: [plannerTurn(T0 + 3000, 50_000, 500, 50)],
      },
    ]);
    const context = agentContextBlock(T0, T0 + 60_000, antigravitySrc(SID, dir));
    expect(context).toEqual({
      host: "antigravity",
      byAgent: { orchestrator: { peak: 44_111, runs: 1 } },
    });
    expect(
      agentContextBlock(T0, T0 + 60_000, antigravitySrc(SID, dir), [
        chatFingerprint("antigravity", OTHER),
      ]),
    ).toEqual({
      host: "antigravity",
      byAgent: { orchestrator: { peak: 50_500, runs: 2 } },
    });
    expect(
      agentContextBlock(T0, T0 + 60_000, antigravitySrc(undefined, dir), [
        chatFingerprint("antigravity", OTHER),
      ]),
    ).toEqual({
      host: "antigravity",
      byAgent: { orchestrator: { peak: 50_500, runs: 1 } },
    });
    const row = {
      schema: SCHEMA,
      ts: T0,
      kind: "outcome",
      repo: "o/r",
      bkit: { version: "1.0.0" },
      by: { workflow: "build", step: "build-close-workflow" },
      summary: "Workflow build close ended done.",
      run: { parentSha: "a".repeat(40) },
      time: null,
      ending: "done",
      ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
      context,
    };
    expect(validate(row)).toEqual({ ok: true });
    expect(
      agentContextBlock(T0, T0 + 60_000, antigravitySrc(SID, path.join(dir, "missing"))),
    ).toBeUndefined();
    expect(agentContextBlock(T0, T0 + 60_000, antigravitySrc("../etc", dir))).toBeUndefined();
    expect(agentContextBlock(T0, T0 + 60_000, antigravitySrc(undefined, dir))).toBeUndefined();
    const outOfWindow = antigravityDir([
      { id: SID, lines: ["{corrupt", plannerTurn(T0 - 5000, 100, 50)] },
    ]);
    expect(agentContextBlock(T0, T0 + 60_000, antigravitySrc(SID, outOfWindow))).toBeUndefined();
  });
  it("antigravity transcripts handle partial fields, missing files and invalid brain entries", () => {
    const dir = antigravityDir([
      {
        id: SID,
        lines: [
          "",
          "null",
          JSON.stringify({ type: "PLANNER_RESPONSE", created_at: "not-a-date", input_tokens: 99 }),
          JSON.stringify({ type: "PLANNER_RESPONSE", created_at: iso(T0 + 100), input_tokens: 42 }),
        ],
      },
    ]);
    fs.mkdirSync(path.join(dir, "brain", ".invalid"), { recursive: true });
    expect(
      agentContextBlock(
        T0,
        T0 + 60_000,
        antigravityTranscripts({ ANTIGRAVITY_CONVERSATION_ID: SID, ANTIGRAVITY_APP_DATA_DIR: dir }),
      ),
    ).toEqual({
      host: "antigravity",
      byAgent: { orchestrator: { peak: 42, runs: 1 } },
    });
    const emptyBrain = tmp();
    fs.mkdirSync(path.join(emptyBrain, "brain", SID), { recursive: true });
    expect(
      agentContextBlock(T0, T0 + 60_000, { conversationId: SID, appDataDir: emptyBrain }),
    ).toBeUndefined();
    expect(
      agentContextBlock(T0, T0 + 60_000, { conversationId: SID, appDataDir: "" }),
    ).toBeUndefined();
  });

  it("agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls", () => {
    const AGY_CHAT = "0a0b0c0d-1111-2222-3333-444455556666";
    const CLAUDE_CHAT = "1a1b1c1d-1111-2222-3333-444455556666";
    const UNLISTED = "2a2b2c2d-1111-2222-3333-444455556666";
    const emptyClaude = claudeDir([]);
    const populatedAgy = antigravityDir([
      { id: AGY_CHAT, lines: [plannerTurn(T0 + 1000, 12_000, 3000)] },
      { id: UNLISTED, lines: [plannerTurn(T0 + 2000, 900_000, 0)] },
    ]);
    expect(
      agentContextBlock(
        T0,
        T0 + 60_000,
        {
          sessionId: SID,
          claudeDir: emptyClaude,
          conversationId: UNLISTED,
          appDataDir: populatedAgy,
        },
        [chatFingerprint("antigravity", AGY_CHAT)],
      ),
    ).toEqual({
      host: "antigravity",
      byAgent: { orchestrator: { peak: 15_000, runs: 1 } },
    });

    const populatedClaude = claudeDir([]);
    const claudeSub = path.join(populatedClaude, "projects", "-tmp-repo", CLAUDE_CHAT, "subagents");
    fs.mkdirSync(claudeSub, { recursive: true });
    fs.writeFileSync(
      path.join(claudeSub, "agent-cross.jsonl"),
      turn(T0 + 1500, "m1", 100, 200, 4000) + "\n",
    );
    fs.writeFileSync(
      path.join(claudeSub, "agent-cross.meta.json"),
      JSON.stringify({ agentType: "bkit-build-plan-tasks" }),
    );
    const unlistedSub = path.join(populatedClaude, "projects", "-tmp-repo", UNLISTED, "subagents");
    fs.mkdirSync(unlistedSub, { recursive: true });
    fs.writeFileSync(
      path.join(unlistedSub, "agent-unlisted.jsonl"),
      turn(T0 + 2500, "m2", 0, 0, 800_000) + "\n",
    );
    const emptyAgy = antigravityDir([]);
    expect(
      agentContextBlock(
        T0,
        T0 + 60_000,
        {
          sessionId: undefined,
          claudeDir: populatedClaude,
          conversationId: SID,
          appDataDir: emptyAgy,
        },
        [chatFingerprint("claude-code", CLAUDE_CHAT)],
      ),
    ).toEqual({
      host: "claude-code",
      byAgent: { "bkit-build-plan-tasks": { peak: 4300, runs: 1 } },
    });

    expect(
      agentContextBlock(T0, T0 + 60_000, {
        sessionId: SID,
        claudeDir: emptyClaude,
        conversationId: AGY_CHAT,
        appDataDir: populatedAgy,
      }),
    ).toBeUndefined();
    const activeClaude = claudeDir([
      {
        name: "agent-active",
        type: "bkit-build-plan-verify",
        lines: [turn(T0 + 500, "m3", 5, 10, 20)],
      },
    ]);
    expect(
      agentContextBlock(T0, T0 + 60_000, {
        sessionId: SID,
        claudeDir: activeClaude,
        conversationId: AGY_CHAT,
        appDataDir: populatedAgy,
      }),
    ).toEqual({
      host: "claude-code",
      byAgent: { "bkit-build-plan-verify": { peak: 35, runs: 1 } },
    });
    expect(
      agentContextBlock(
        T0,
        T0 + 60_000,
        {
          sessionId: "../bad",
          claudeDir: emptyClaude,
          conversationId: undefined,
          appDataDir: populatedAgy,
        },
        [chatFingerprint("antigravity", AGY_CHAT)],
      ),
    ).toBeUndefined();
    expect(
      agentContextBlock(
        T0,
        T0 + 60_000,
        {
          sessionId: undefined,
          claudeDir: populatedClaude,
          conversationId: "../bad",
          appDataDir: emptyAgy,
        },
        [chatFingerprint("claude-code", CLAUDE_CHAT)],
      ),
    ).toBeUndefined();
  });

  it("agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type", () => {
    // An older or newer Antigravity build: a `steps` table without the columns the reader selects.
    const appDataDir = tmp();
    const file = path.join(appDataDir, "conversations", `${SID}.db`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const db = new DatabaseSync(file);
    db.exec("create table steps(idx integer, data blob)");
    db.prepare("insert into steps values (1, x'00')").run();
    db.close();
    // A throw here is the defect: the close appends `workflow-done` before it reads context.
    expect(agentContextBlock(T0, T0 + 60_000, { conversationId: SID, appDataDir })).toBeUndefined();
  });

  it("agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host", () => {
    const appDataDir = tmp();
    /** A length-delimited protobuf field; the fixture strings stay under 128 bytes. */
    const lenField = (field: number, body: Buffer) =>
      Buffer.concat([Buffer.from([field * 8 + 2, body.length]), body]);
    /** A conversation `<id>.db` whose metadata blob column is `column` and workspace (1.1) is `url`. */
    const conversation = (id: string, column: string, url: string) => {
      const file = path.join(appDataDir, "conversations", `${id}.db`);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      const db = new DatabaseSync(file);
      db.exec(`create table steps (idx integer primary key, step_type integer, status integer, metadata blob, step_payload blob);
        create table gen_metadata (idx integer primary key, data blob, size integer);
        create table trajectory_metadata_blob (id text primary key, ${column} blob)`);
      db.prepare("insert into trajectory_metadata_blob values ('main', ?)").run(
        lenField(1, lenField(1, Buffer.from(url))),
      );
      db.close();
    };
    // Other chats on the machine, none of them the closing one.
    conversation("a1a1a1a1-1111-4111-8111-111111111111", "payload", "file:///Users/me/repo");
    conversation("b2b2b2b2-2222-4222-8222-222222222222", "data", "file://server/share/repo");
    conversation("c3c3c3c3-3333-4333-8333-333333333333", "data", "file:///Users/me/a%2Fb");
    // A throw here is the defect: the close appends `workflow-done` before it reads context.
    const logged: string[] = [];
    let block: ReturnType<typeof agentContextBlock> | "threw" = "threw";
    expect(() => {
      block = agentContextBlock(T0, T0 + 60_000, { conversationId: SID, appDataDir }, [], (m) =>
        logged.push(m),
      );
    }).not.toThrow();
    expect(block).toBeUndefined();
  });

  it("agentContextBlock for a Claude Code-only run opens no Antigravity conversation database", () => {
    const appDataDir = tmp();
    const file = path.join(appDataDir, "conversations", `${SID}.db`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const db = new DatabaseSync(file);
    db.exec("create table steps(idx integer, step_type integer, step_payload blob)");
    db.prepare("insert into steps values (1, 101, x'00')").run();
    db.close();
    // `agentContextBlock` must neither copy `${SID}.db` nor leave any `bkit-chats-db-*` folder.
    const privateTmp = tmp();
    vi.stubEnv("TMPDIR", privateTmp);
    const copySpy = vi.spyOn(fs, "copyFileSync");
    let copiedSources: string[] = [];
    let block: ReturnType<typeof agentContextBlock>;
    try {
      block = agentContextBlock(
        T0,
        T0 + 60_000,
        { sessionId: SID, claudeDir: claudeDir([]), appDataDir },
        [chatFingerprint("claude-code", SID)],
        undefined,
        ["claude-code"],
      );
      copiedSources = copySpy.mock.calls.map(([src]) => String(src));
    } finally {
      copySpy.mockRestore();
      vi.unstubAllEnvs();
    }
    expect(copiedSources).not.toContain(file);
    expect(fs.readdirSync(privateTmp).filter((name) => name.startsWith("bkit-chats-db-"))).toEqual(
      [],
    );
    expect(block).toBeUndefined();
  });

  const opencodeDbFile = (
    sessions: Array<{
      id: string;
      parentId?: string | null;
      /** The session's agent name; `build` when omitted, no name at all for `null`. */
      agent?: string | null;
      /** The model id of the session's messages; Opus 5.5 when omitted. */
      model?: string;
      messages: Array<{
        id: string;
        seq: number;
        time: number;
        input: number;
        cacheRead: number;
        cacheWrite?: number;
      }>;
    }>,
  ) => {
    const dir = tmp();
    const dbPath = path.join(dir, "opencode.db");
    const db = new DatabaseSync(dbPath);
    db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
      version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
      create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
      time_updated integer, data text)`);
    const insSession = db.prepare(
      "insert into session_v2 values (?, 'p', ?, '/tmp/repo', 't', '2.1.2', ?, ?, ?, ?, 'succeeded')",
    );
    const insMsg = db.prepare("insert into session_message values (?, ?, 'assistant', ?, ?, ?, ?)");
    for (const s of sessions) {
      insSession.run(
        s.id,
        s.parentId ?? null,
        s.agent === undefined ? "build" : s.agent,
        T0,
        T0 + 10_000,
        T0 + 10_000,
      );
      for (const m of s.messages) {
        insMsg.run(
          m.id,
          s.id,
          m.seq,
          m.time,
          m.time,
          JSON.stringify({
            id: m.id,
            agent: "build",
            model: {
              id: s.model ?? "anthropic/claude-opus-5.5",
              providerID: "openrouter",
              variant: "high",
            },
            tokens: {
              input: m.input,
              output: 50,
              reasoning: 0,
              cache: { read: m.cacheRead, write: m.cacheWrite ?? 0 },
            },
            content: [],
          }),
        );
      }
    }
    db.close();
    return dbPath;
  };

  it("agentContextBlock reads opencode session peaks using input plus cacheRead only and counts advised, unadvised, and unreadable per chat fingerprint", () => {
    const advisedId = "ses_advised_1";
    const unadvisedId = "ses_unadvised_2";
    const unreadableId = "ses_unreadable_3";
    const dbPath = opencodeDbFile([
      {
        id: advisedId,
        messages: [
          {
            id: "m1",
            seq: 1,
            time: T0 + 1000,
            input: 200_000,
            cacheRead: 120_000,
            cacheWrite: 90_000,
          },
        ],
      },
      {
        id: unadvisedId,
        messages: [
          {
            id: "m2",
            seq: 1,
            time: T0 + 2000,
            input: 250_000,
            cacheRead: 60_000,
            cacheWrite: 50_000,
          },
        ],
      },
    ]);
    const rows = [
      {
        at: iso(T0 + 1500),
        workflow: "build",
        type: "compaction-advice",
        step: "build-plan-tasks",
        platform: "opencode",
        session: chatFingerprint("opencode", advisedId),
        result: "advised",
        size: 320_000,
        window: 300_000,
        posted: true,
      },
      {
        at: iso(T0 + 2500),
        workflow: "build",
        type: "compaction-advice",
        step: "build-plan-tasks",
        platform: "opencode",
        session: chatFingerprint("opencode", unreadableId),
        result: "unreadable",
        reason: "missing",
      },
    ];

    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      { opencodeSessionId: advisedId, opencodeDb: dbPath },
      [
        chatFingerprint("opencode", advisedId),
        chatFingerprint("opencode", unadvisedId),
        chatFingerprint("opencode", unreadableId),
      ],
      undefined,
      ["opencode"],
      { rows, window: 300_000, overrideSet: false },
    );

    expect(block).toEqual({
      host: "opencode",
      byAgent: { orchestrator: { peak: 320_000, runs: 2 } },
      windowCrossedAdvised: 1,
      windowCrossedUnadvised: 1,
      sizeUnreadable: 1,
    });
  });

  it("agentContextBlock evaluates per-fingerprint peaks across multiple antigravity chats and dual-counts a recovered unreadable chat", () => {
    const CHAT_A = "aaaa1111-1111-2222-3333-444455556666";
    const CHAT_B = "bbbb2222-1111-2222-3333-444455556666";
    const dir = antigravityDir([
      { id: CHAT_A, lines: [plannerTurn(T0 + 1000, 300_000, 50_000)] },
      { id: CHAT_B, lines: [plannerTurn(T0 + 2000, 260_000, 50_000)] },
    ]);
    const rows = [
      {
        at: iso(T0 + 500),
        workflow: "build",
        type: "compaction-advice",
        step: "build-plan-tests",
        platform: "antigravity",
        session: chatFingerprint("antigravity", CHAT_A),
        result: "unreadable",
        reason: "no-tokens",
      },
      {
        at: iso(T0 + 1500),
        workflow: "build",
        type: "compaction-advice",
        step: "build-plan-tasks",
        platform: "antigravity",
        session: chatFingerprint("antigravity", CHAT_A),
        result: "advised",
        size: 350_000,
        window: 300_000,
        posted: true,
      },
    ];

    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      antigravitySrc(CHAT_A, dir),
      [chatFingerprint("antigravity", CHAT_A), chatFingerprint("antigravity", CHAT_B)],
      undefined,
      ["antigravity"],
      { rows, window: 300_000, overrideSet: false },
    );

    expect(block).toEqual({
      host: "antigravity",
      byAgent: { orchestrator: { peak: 350_000, runs: 2 } },
      windowCrossedAdvised: 1,
      windowCrossedUnadvised: 1,
      sizeUnreadable: 1,
    });
  });

  it("agentContextBlock emits context with sizeUnreadable on unreadable or tokenless recommend-once chats while preserving cross-host fallback", () => {
    const TOKENLESS = "cccc3333-1111-2222-3333-444455556666";
    const MISSING_AGY = "dddd4444-1111-2222-3333-444455556666";
    const CLAUDE_CHAT = "eeee5555-1111-2222-3333-444455556666";

    const tokenlessDir = antigravityDir([
      {
        id: TOKENLESS,
        lines: [JSON.stringify({ type: "PLANNER_RESPONSE", created_at: iso(T0 + 1000) })],
      },
    ]);
    expect(
      agentContextBlock(
        T0,
        T0 + 60_000,
        antigravitySrc(TOKENLESS, tokenlessDir),
        [chatFingerprint("antigravity", TOKENLESS)],
        undefined,
        ["antigravity"],
        { rows: [], window: 300_000, overrideSet: false },
      ),
    ).toEqual({
      host: "antigravity",
      byAgent: {},
      windowCrossedAdvised: 0,
      windowCrossedUnadvised: 0,
      sizeUnreadable: 1,
    });

    const emptyAgy = antigravityDir([]);
    expect(
      agentContextBlock(
        T0,
        T0 + 60_000,
        antigravitySrc(MISSING_AGY, emptyAgy),
        [chatFingerprint("antigravity", MISSING_AGY)],
        undefined,
        ["antigravity"],
        { rows: [], window: 300_000, overrideSet: false },
      ),
    ).toEqual({
      host: "antigravity",
      byAgent: {},
      windowCrossedAdvised: 0,
      windowCrossedUnadvised: 0,
      sizeUnreadable: 1,
    });

    const populatedClaude = claudeDir([]);
    const claudeSub = path.join(populatedClaude, "projects", "-tmp-repo", CLAUDE_CHAT, "subagents");
    fs.mkdirSync(claudeSub, { recursive: true });
    fs.writeFileSync(
      path.join(claudeSub, "agent-fallback.jsonl"),
      turn(T0 + 1500, "m1", 100, 200, 4000) + "\n",
    );
    fs.writeFileSync(
      path.join(claudeSub, "agent-fallback.meta.json"),
      JSON.stringify({ agentType: "bkit-build-plan-tasks" }),
    );
    expect(
      agentContextBlock(
        T0,
        T0 + 60_000,
        {
          sessionId: undefined,
          claudeDir: populatedClaude,
          conversationId: MISSING_AGY,
          appDataDir: emptyAgy,
        },
        [chatFingerprint("claude-code", CLAUDE_CHAT)],
        undefined,
        ["antigravity", "claude-code"],
        { rows: [], window: 300_000, overrideSet: false },
      ),
    ).toEqual({
      host: "claude-code",
      byAgent: { "bkit-build-plan-tasks": { peak: 4300, runs: 1 } },
    });
  });

  it("agentContextBlock emits recommend-once counts when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset and omits them when set", () => {
    const dir = antigravityDir([{ id: SID, lines: [plannerTurn(T0 + 1000, 300_000, 50_000)] }]);

    expect(
      agentContextBlock(
        T0,
        T0 + 60_000,
        antigravitySrc(SID, dir),
        [chatFingerprint("antigravity", SID)],
        undefined,
        ["antigravity"],
        { rows: [], window: 300_000, overrideSet: false },
      ),
    ).toEqual({
      host: "antigravity",
      byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
      windowCrossedAdvised: 0,
      windowCrossedUnadvised: 1,
      sizeUnreadable: 0,
    });

    expect(
      agentContextBlock(
        T0,
        T0 + 60_000,
        { ...antigravitySrc(SID, dir), overrideSet: true },
        [chatFingerprint("antigravity", SID)],
        undefined,
        ["antigravity"],
        { rows: [], window: 300_000, overrideSet: true },
      ),
    ).toEqual({
      host: "antigravity",
      byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
    });
  });

  it("agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent", () => {
    const parentId = "ses_parent";
    const forkId = "ses_fork";
    const dbPath = opencodeDbFile([
      {
        id: parentId,
        messages: [
          {
            id: "m_parent",
            seq: 1,
            time: T0 - 30_000,
            input: 100_000,
            cacheRead: 20_000,
          },
        ],
      },
      {
        id: forkId,
        parentId,
        messages: [
          {
            id: "m_fork",
            seq: 1,
            time: T0 + 5_000,
            input: 260_000,
            cacheRead: 60_000,
            cacheWrite: 40_000,
          },
        ],
      },
    ]);

    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      { opencodeSessionId: forkId, opencodeDb: dbPath },
      [chatFingerprint("opencode", forkId)],
      undefined,
      ["opencode"],
      { rows: [], window: 300_000, overrideSet: false },
    );

    expect(block).toEqual({
      host: "opencode",
      byAgent: { orchestrator: { peak: 320_000, runs: 1 } },
      windowCrossedAdvised: 0,
      windowCrossedUnadvised: 1,
      sizeUnreadable: 0,
    });
  });

  const pbVarint = (n: number) => {
    const out: number[] = [];
    let rem = n;
    do {
      let b = rem % 128;
      rem = Math.floor(rem / 128);
      if (rem) b |= 128;
      out.push(b);
    } while (rem);
    return Buffer.from(out);
  };
  const pbEncode = (...fields: Array<[number, number | string | Buffer]>): Buffer =>
    Buffer.concat(
      fields.map(([f, v]) => {
        if (typeof v === "number") return Buffer.concat([pbVarint(f * 8), pbVarint(v)]);
        const b = Buffer.isBuffer(v) ? v : Buffer.from(String(v));
        return Buffer.concat([pbVarint(f * 8 + 2), pbVarint(b.length), b]);
      }),
    );
  const pbTimestamp = (t: number): Buffer =>
    pbEncode([1, Math.floor(t / 1000)], [2, (t % 1000) * 1e6]);

  it("agentContextBlock classifies an Antigravity db chat with tokenless gen_metadata as sizeUnreadable instead of peak 0", () => {
    const CHAT_ID = "f0f0f0f0-1111-2222-3333-444455556666";
    const appDataDir = tmp();
    const dbFile = path.join(appDataDir, "conversations", `${CHAT_ID}.db`);
    fs.mkdirSync(path.dirname(dbFile), { recursive: true });
    const db = new DatabaseSync(dbFile);
    db.exec(`create table steps (idx integer primary key, step_type integer, status integer, metadata blob, step_payload blob);
      create table gen_metadata (idx integer primary key, data blob, size integer);
      create table trajectory_metadata_blob (id text primary key, data blob)`);
    db.prepare("insert into trajectory_metadata_blob values ('main', ?)").run(
      pbEncode([2, pbTimestamp(T0 + 1_000)], [6, CHAT_ID]),
    );
    db.prepare("insert into steps values (0, 15, 3, ?, ?)").run(
      pbEncode([1, pbTimestamp(T0 + 5_000)]),
      pbEncode([20, pbEncode([3, "done"])]),
    );
    // gen_metadata with model (1.19) and step idx (2), but no token block (1.4.*).
    db.prepare("insert into gen_metadata values (0, ?, 0)").run(
      pbEncode([1, pbEncode([19, "gemini-3.5-pro"])], [2, 0]),
    );
    db.close();

    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      { conversationId: CHAT_ID, appDataDir },
      [chatFingerprint("antigravity", CHAT_ID)],
      undefined,
      ["antigravity"],
      { rows: [], window: 300_000, overrideSet: false },
    );

    expect(block).toEqual({
      host: "antigravity",
      byAgent: {},
      windowCrossedAdvised: 0,
      windowCrossedUnadvised: 0,
      sizeUnreadable: 1,
    });
  });

  it("agentContextBlock preserves unreadable recommend-once fallback block when closing Claude Code chat has no subagents", () => {
    const CLAUDE_CHAT = "aaaa1313-1111-2222-3333-444455556666";
    const MISSING_AGY = "bbbb1313-1111-2222-3333-444455556666";
    const agyFp = chatFingerprint("antigravity", MISSING_AGY);
    const emptyClaude = claudeDir([]);
    const emptyAgy = antigravityDir([]);

    const unreadableBlock = agentContextBlock(
      T0,
      T0 + 60_000,
      {
        sessionId: CLAUDE_CHAT,
        claudeDir: emptyClaude,
        conversationId: undefined,
        appDataDir: emptyAgy,
      },
      [agyFp],
      undefined,
      ["claude-code", "antigravity"],
      {
        rows: [
          {
            at: iso(T0 + 1000),
            workflow: "build",
            type: "session",
            platform: "antigravity",
            session: agyFp,
          },
        ],
        window: 300_000,
        overrideSet: false,
      },
    );

    expect(unreadableBlock).toEqual({
      host: "antigravity",
      byAgent: {},
      windowCrossedAdvised: 0,
      windowCrossedUnadvised: 0,
      sizeUnreadable: 1,
    });

    const advisedBlock = agentContextBlock(
      T0,
      T0 + 60_000,
      {
        sessionId: CLAUDE_CHAT,
        claudeDir: emptyClaude,
        conversationId: undefined,
        appDataDir: emptyAgy,
      },
      [agyFp],
      undefined,
      ["claude-code", "antigravity"],
      {
        rows: [
          {
            at: iso(T0 + 1500),
            workflow: "build",
            type: "compaction-advice",
            step: "build-plan-tasks",
            platform: "antigravity",
            session: agyFp,
            result: "advised",
            size: 320_000,
            window: 300_000,
            posted: true,
          },
        ],
        window: 300_000,
        overrideSet: false,
      },
    );

    expect(advisedBlock).toEqual({
      host: "antigravity",
      byAgent: {},
      windowCrossedAdvised: 1,
      windowCrossedUnadvised: 0,
      sizeUnreadable: 0,
    });
  });

  it("agentContextBlock lists compaction-advice sessions omitted from chats and counts recovered mid-step crossings", () => {
    const CHAT_A = "aaaa1414-1111-2222-3333-444455556666";
    const CHAT_B = "bbbb1414-1111-2222-3333-444455556666";
    const CHAT_C = "cccc1414-1111-2222-3333-444455556666";
    const CLAUDE_CHAT = "dddd1414-1111-2222-3333-444455556666";
    const dir = antigravityDir([
      { id: CHAT_A, lines: [plannerTurn(T0 + 1000, 100_000, 20_000)] },
      { id: CHAT_B, lines: [plannerTurn(T0 + 2000, 300_000, 50_000)] },
      { id: CHAT_C, lines: [plannerTurn(T0 + 3000, 270_000, 50_000)] },
    ]);
    const chatAFp = chatFingerprint("antigravity", CHAT_A);
    const chatBFp = chatFingerprint("antigravity", CHAT_B);
    const chatCFp = chatFingerprint("antigravity", CHAT_C);

    // CHAT_B ran steps finish without a prior session row (omitted from chats), had an earlier
    // unreadable row, and then recovered and crossed 350,000 tokens mid-step without advice.
    const recoveredBlock = agentContextBlock(
      T0,
      T0 + 60_000,
      antigravitySrc(CHAT_A, dir),
      [chatAFp],
      undefined,
      ["antigravity"],
      {
        rows: [
          {
            at: iso(T0 + 500),
            workflow: "build",
            type: "compaction-advice",
            step: "build-plan-tests",
            platform: "antigravity",
            session: chatBFp,
            result: "unreadable",
            reason: "no-tokens",
          },
        ],
        window: 300_000,
        overrideSet: false,
      },
    );

    expect(recoveredBlock).toEqual({
      host: "antigravity",
      byAgent: { orchestrator: { peak: 350_000, runs: 2 } },
      windowCrossedAdvised: 0,
      windowCrossedUnadvised: 1,
      sizeUnreadable: 1,
    });

    const advisedRow = {
      at: iso(T0 + 2500),
      workflow: "build",
      type: "compaction-advice",
      step: "build-plan-tasks",
      stepLabel: "Plan tasks",
      platform: "antigravity",
      session: chatCFp,
      result: "advised",
      size: 320_000,
      window: 300_000,
      posted: true,
    };

    // Run started without a chat ID and closed with no closing chat ID: chats is empty, but
    // compaction.rows names an advised Antigravity chat.
    const noClosingChatBlock = agentContextBlock(
      T0,
      T0 + 60_000,
      antigravitySrc(undefined, dir),
      [],
      undefined,
      [],
      {
        rows: [advisedRow],
        window: 300_000,
        overrideSet: false,
      },
    );

    expect(noClosingChatBlock).toEqual({
      host: "antigravity",
      byAgent: { orchestrator: { peak: 320_000, runs: 1 } },
      windowCrossedAdvised: 1,
      windowCrossedUnadvised: 0,
      sizeUnreadable: 0,
    });

    // Cross-host fallback when closing Claude Code chat has no subagents, chats is empty, and
    // hosts names only claude-code while compaction.rows names an advised Antigravity chat.
    const emptyClaude = claudeDir([]);
    const crossHostBlock = agentContextBlock(
      T0,
      T0 + 60_000,
      {
        sessionId: CLAUDE_CHAT,
        claudeDir: emptyClaude,
        conversationId: undefined,
        appDataDir: dir,
      },
      [],
      undefined,
      ["claude-code"],
      {
        rows: [advisedRow],
        window: 300_000,
        overrideSet: false,
      },
    );

    expect(crossHostBlock).toEqual({
      host: "antigravity",
      byAgent: { orchestrator: { peak: 320_000, runs: 1 } },
      windowCrossedAdvised: 1,
      windowCrossedUnadvised: 0,
      sizeUnreadable: 0,
    });
  });

  /** An OpenCode message at `time` whose context is `input + cacheRead`. */
  const ocMsg = (id: string, time: number, input: number, cacheRead: number) => ({
    id,
    seq: Number(id.replace(/\D/g, "") || 1),
    time,
    input,
    cacheRead,
  });
  const AFTER_RUN = T0 + 120_000;

  /**
   * One Antigravity conversation `<appDataDir>/conversations/<id>.db`, its model calls written with
   * field 2 packed, as current builds do. A call with `ms: null` names a step the database does
   * not hold, so the call has no time. `agent` and `spawner` make it a subagent of `spawner`.
   */
  const agyChatDb = (
    appDataDir: string,
    id: string,
    o: {
      spawner?: string;
      agent?: string;
      calls: Array<{ ms: number | null; input: number; cacheRead: number }>;
    },
  ) => {
    const file = path.join(appDataDir, "conversations", `${id}.db`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const db = new DatabaseSync(file);
    db.exec(`create table steps (idx integer primary key, step_type integer, status integer, metadata blob, step_payload blob);
      create table gen_metadata (idx integer primary key, data blob, size integer);
      create table trajectory_metadata_blob (id text primary key, data blob)`);
    db.prepare("insert into trajectory_metadata_blob values ('main', ?)").run(
      pbEncode([2, pbTimestamp(T0 + 500)], [6, id]),
    );
    const step = db.prepare("insert into steps values (?, ?, 3, ?, ?)");
    step.run(0, 14, pbEncode([1, pbTimestamp(T0 + 600)]), pbEncode([19, pbEncode([2, "go"])]));
    const brief =
      o.spawner === undefined
        ? pbEncode([19, pbEncode([2, "hi"])])
        : pbEncode([
            114,
            pbEncode([
              4,
              pbEncode(
                [3, o.spawner],
                [
                  4,
                  o.agent === undefined
                    ? "Summarise the diff."
                    : `Read and follow .agents/plugins/bkit/agents/${o.agent}.md.`,
                ],
              ),
            ]),
          ]);
    step.run(1, o.spawner === undefined ? 14 : 101, pbEncode([1, pbTimestamp(T0 + 700)]), brief);
    const gen = db.prepare("insert into gen_metadata values (?, ?, 0)");
    o.calls.forEach((c, i) => {
      const idx = 2 + i;
      if (c.ms !== null)
        step.run(idx, 15, pbEncode([1, pbTimestamp(c.ms)]), pbEncode([20, pbEncode([3, "done"])]));
      gen.run(
        i,
        pbEncode(
          [
            1,
            pbEncode(
              [19, "gemini-3.5-flash"],
              [4, pbEncode([2, c.input], [3, 10], [5, c.cacheRead])],
            ),
          ],
          [2, Buffer.from([idx, idx])],
        ),
      );
    });
    db.close();
  };

  it("agentContextBlock records OpenCode subagent peaks by agent type beside the orchestrator across the run's named chats", () => {
    const dbPath = opencodeDbFile([
      {
        id: "ses_main",
        messages: [ocMsg("m1", T0 + 1000, 200_000, 120_000), ocMsg("m2", T0 + 2000, 10, 10)],
      },
      {
        id: "ses_sub_a",
        parentId: "ses_main",
        agent: "explore",
        // The call after the run's end is left out; the call inside it counts.
        messages: [ocMsg("a1", T0 + 3000, 300_000, 100_000), ocMsg("a2", AFTER_RUN, 900_000, 0)],
      },
      {
        id: "ses_sub_b",
        parentId: "ses_main",
        agent: "explore",
        messages: [ocMsg("b1", T0 + 4000, 50_000, 1000)],
      },
      {
        id: "ses_sub_c",
        parentId: "ses_main",
        agent: "review",
        messages: [ocMsg("c1", T0 + 5000, 70_000, 0)],
      },
      // A second chat the run's session rows name, with its own subagent.
      { id: "ses_main2", messages: [ocMsg("n1", T0 + 6000, 60_000, 40_000)] },
      {
        id: "ses_sub_d",
        parentId: "ses_main2",
        agent: "review",
        messages: [ocMsg("d1", T0 + 7000, 80_000, 5000)],
      },
    ]);
    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      { opencodeSessionId: "ses_main", opencodeDb: dbPath },
      [chatFingerprint("opencode", "ses_main"), chatFingerprint("opencode", "ses_main2")],
      undefined,
      ["opencode"],
      { rows: [], window: 300_000, overrideSet: false },
    );
    expect(block).toEqual({
      host: "opencode",
      byAgent: {
        orchestrator: { peak: 320_000, runs: 2 },
        explore: { peak: 400_000, runs: 2 },
        review: { peak: 85_000, runs: 2 },
      },
      // What the orchestrator chats alone give: a subagent over the window adds nothing.
      windowCrossedAdvised: 0,
      windowCrossedUnadvised: 1,
      sizeUnreadable: 0,
    });
  });

  it("agentContextBlock records Antigravity subagent peaks by agent type beside the orchestrator across the run's named chats", () => {
    const MAIN = "a1a1a1a1-1111-2222-3333-444455556666";
    const MAIN2 = "a2a2a2a2-1111-2222-3333-444455556666";
    const OTHER = "a3a3a3a3-1111-2222-3333-444455556666";
    const SUB_A = "b1b1b1b1-1111-2222-3333-444455556666";
    const SUB_B = "b2b2b2b2-1111-2222-3333-444455556666";
    const SUB_C = "b3b3b3b3-1111-2222-3333-444455556666";
    const SUB_D = "b4b4b4b4-1111-2222-3333-444455556666";
    // A transcript-only conversation the run names: no database, so no spawner link.
    const dir = antigravityDir([{ id: OTHER, lines: [plannerTurn(T0 + 8000, 50_000, 500)] }]);
    agyChatDb(dir, MAIN, {
      calls: [
        { ms: T0 + 1000, input: 200_000, cacheRead: 120_000 },
        { ms: T0 + 2000, input: 10, cacheRead: 10 },
      ],
    });
    agyChatDb(dir, SUB_A, {
      spawner: MAIN,
      agent: "bkit-build-plan-tasks",
      calls: [
        { ms: T0 + 3000, input: 300_000, cacheRead: 100_000 },
        { ms: AFTER_RUN, input: 900_000, cacheRead: 0 },
      ],
    });
    agyChatDb(dir, SUB_B, {
      spawner: MAIN,
      agent: "bkit-build-plan-tasks",
      calls: [{ ms: T0 + 4000, input: 50_000, cacheRead: 1000 }],
    });
    agyChatDb(dir, SUB_C, {
      spawner: MAIN,
      agent: "bkit-build-plan-verify",
      calls: [{ ms: T0 + 5000, input: 70_000, cacheRead: 0 }],
    });
    agyChatDb(dir, MAIN2, { calls: [{ ms: T0 + 6000, input: 60_000, cacheRead: 40_000 }] });
    agyChatDb(dir, SUB_D, {
      spawner: MAIN2,
      agent: "bkit-build-plan-verify",
      calls: [{ ms: T0 + 7000, input: 80_000, cacheRead: 5000 }],
    });
    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      antigravitySrc(MAIN, dir),
      [
        chatFingerprint("antigravity", MAIN),
        chatFingerprint("antigravity", MAIN2),
        chatFingerprint("antigravity", OTHER),
      ],
      undefined,
      ["antigravity"],
      { rows: [], window: 300_000, overrideSet: false },
    );
    expect(block).toEqual({
      host: "antigravity",
      byAgent: {
        // MAIN, MAIN2 and the transcript-only OTHER: each its own entry, none rolled up.
        orchestrator: { peak: 320_000, runs: 3 },
        "bkit-build-plan-tasks": { peak: 400_000, runs: 2 },
        "bkit-build-plan-verify": { peak: 85_000, runs: 2 },
      },
      windowCrossedAdvised: 0,
      windowCrossedUnadvised: 1,
      sizeUnreadable: 0,
    });
  });

  it("agentContextBlock counts only the in-run calls of an OpenCode subagent that began before the run", () => {
    const dbPath = opencodeDbFile([
      { id: "ses_main", messages: [ocMsg("m1", T0 + 1000, 200_000, 120_000)] },
      {
        id: "ses_sub_a",
        parentId: "ses_main",
        agent: "explore",
        messages: [ocMsg("a1", T0 - 5000, 900_000, 0), ocMsg("a2", T0 + 3000, 30_000, 10_000)],
      },
    ]);
    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      { opencodeSessionId: "ses_main", opencodeDb: dbPath },
      [chatFingerprint("opencode", "ses_main")],
      undefined,
      ["opencode"],
      { rows: [], window: 300_000, overrideSet: false },
    );
    expect(block?.byAgent).toEqual({
      orchestrator: { peak: 320_000, runs: 1 },
      explore: { peak: 40_000, runs: 1 },
    });
  });

  it("agentContextBlock counts only the in-run calls of an Antigravity subagent that began before the run", () => {
    const MAIN = "a1a1a1a1-1111-2222-3333-444455556666";
    const SUB = "b1b1b1b1-1111-2222-3333-444455556666";
    const dir = antigravityDir([]);
    agyChatDb(dir, MAIN, { calls: [{ ms: T0 + 1000, input: 200_000, cacheRead: 120_000 }] });
    agyChatDb(dir, SUB, {
      spawner: MAIN,
      agent: "bkit-build-plan-tasks",
      calls: [
        { ms: T0 - 5000, input: 900_000, cacheRead: 0 },
        { ms: T0 + 3000, input: 30_000, cacheRead: 10_000 },
      ],
    });
    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      antigravitySrc(MAIN, dir),
      [chatFingerprint("antigravity", MAIN)],
      undefined,
      ["antigravity"],
      { rows: [], window: 300_000, overrideSet: false },
    );
    expect(block?.byAgent).toEqual({
      orchestrator: { peak: 320_000, runs: 1 },
      "bkit-build-plan-tasks": { peak: 40_000, runs: 1 },
    });
  });

  it("agentContextBlock prefers a later host's unreadable-only block over an orchestrator-only Claude Code fallback", () => {
    const dir = claudeDir([], "-tmp-repo", [turn(T0 + 1000, "p1", 5, 5, 90)]);
    const dbPath = opencodeDbFile([{ id: "ses_other", messages: [ocMsg("m1", T0 + 2000, 40, 2)] }]);
    const fp = chatFingerprint("opencode", "ses_gone");
    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      { codexThreadId: CX(1), claudeDir: dir, opencodeDb: dbPath },
      [chatFingerprint("claude-code", SID), fp],
      undefined,
      ["claude-code", "opencode"],
      {
        rows: [
          {
            type: "compaction-advice",
            step: "build-plan-tasks",
            platform: "opencode",
            session: fp,
            result: "unreadable",
            reason: "missing",
          },
        ],
        window: 300_000,
        overrideSet: false,
      },
    );
    expect(block?.host).toBe("opencode");
    expect(block?.byAgent).toEqual({});
    expect(block?.sizeUnreadable).toBe(1);
  });

  it("agentContextBlock files a subagent with no agent name or an unsafe one under unknown on Claude Code and OpenCode", () => {
    const logs: string[] = [];
    const unsafe = "bad name; rm -rf /";
    const claude = agentContextBlock(
      T0,
      T0 + 60_000,
      {
        sessionId: SID,
        claudeDir: claudeDir([
          { name: "agent-u1", type: unsafe, lines: [turn(T0 + 1000, "u1", 0, 0, 30)] },
          { name: "agent-u2", lines: [turn(T0 + 2000, "u2", 0, 0, 40)] },
          { name: "agent-u3", type: "good-type", lines: [turn(T0 + 3000, "u3", 0, 0, 5)] },
        ]),
      },
      [],
      (m) => logs.push(m),
    );
    expect(claude).toEqual({
      host: "claude-code",
      byAgent: { unknown: { peak: 40, runs: 2 }, "good-type": { peak: 5, runs: 1 } },
    });
    const dbPath = opencodeDbFile([
      { id: "ses_root", messages: [ocMsg("r1", T0 + 1000, 10, 0)] },
      {
        id: "ses_c1",
        parentId: "ses_root",
        agent: "bad key; DROP TABLE",
        messages: [ocMsg("c1", T0 + 2000, 20, 0)],
      },
      {
        id: "ses_c2",
        parentId: "ses_root",
        agent: null,
        messages: [ocMsg("c2", T0 + 3000, 30, 0)],
      },
      {
        id: "ses_c3",
        parentId: "ses_root",
        agent: "ok-agent",
        messages: [ocMsg("c3", T0 + 4000, 40, 0)],
      },
    ]);
    const opencode = agentContextBlock(
      T0,
      T0 + 60_000,
      { opencodeSessionId: "ses_root", opencodeDb: dbPath },
      [chatFingerprint("opencode", "ses_root")],
      (m) => logs.push(m),
      ["opencode"],
    );
    expect(opencode).toEqual({
      host: "opencode",
      byAgent: {
        orchestrator: { peak: 10, runs: 1 },
        unknown: { peak: 30, runs: 2 },
        "ok-agent": { peak: 40, runs: 1 },
      },
    });
    for (const raw of ["rm -rf", "bad key", "DROP TABLE"]) {
      expect(JSON.stringify([claude, opencode])).not.toContain(raw);
      expect(logs.join("\n")).not.toContain(raw);
    }
  });

  it("agentContextBlock logs once per host for subagent chats whose model calls carry no time", () => {
    const MAIN = "c1c1c1c1-1111-2222-3333-444455556666";
    const dir = tmp();
    agyChatDb(dir, MAIN, { calls: [{ ms: T0 + 1000, input: 10, cacheRead: 5 }] });
    for (const [n, id] of ["d1d1d1d1", "d2d2d2d2"].entries())
      agyChatDb(dir, `${id}-1111-2222-3333-444455556666`, {
        spawner: MAIN,
        agent: `bkit-agent-${n}`,
        // The call names a step the database does not hold: it has no time.
        calls: [{ ms: null, input: 100, cacheRead: 0 }],
      });
    const logs: string[] = [];
    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      antigravitySrc(MAIN, dir),
      [chatFingerprint("antigravity", MAIN)],
      (m) => logs.push(m),
      ["antigravity"],
    );
    expect(block).toEqual({
      host: "antigravity",
      byAgent: { orchestrator: { peak: 15, runs: 1 } },
    });
    expect(logs.filter((m) => m.includes("subagent chat has no timed model calls"))).toEqual([
      "[bkit-telemetry] antigravity subagent chat has no timed model calls; left out of outcome.context",
    ]);
  });

  it("agentContextBlock files a named OpenCode fork's other children as subagents and leaves its unnamed root out", () => {
    const dbPath = opencodeDbFile([
      // The unnamed root calls the model inside the run, and is neither orchestrator nor subagent.
      { id: "ses_fk_root", messages: [ocMsg("r1", T0 + 1000, 500_000, 0)] },
      {
        id: "ses_fk_fork",
        parentId: "ses_fk_root",
        messages: [ocMsg("f1", T0 + 2000, 260_000, 60_000)],
      },
      {
        id: "ses_fk_kid",
        parentId: "ses_fk_fork",
        agent: "explore",
        messages: [ocMsg("k1", T0 + 3000, 50_000, 10_000)],
      },
    ]);
    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      { opencodeSessionId: "ses_fk_fork", opencodeDb: dbPath },
      [chatFingerprint("opencode", "ses_fk_fork")],
      undefined,
      ["opencode"],
    );
    expect(block).toEqual({
      host: "opencode",
      byAgent: {
        orchestrator: { peak: 320_000, runs: 1 },
        explore: { peak: 60_000, runs: 1 },
      },
    });
  });

  it("agentContextBlock keeps a primary OpenCode block whose only in-run calls are a subagent's", () => {
    const dbPath = opencodeDbFile([
      // The orchestrator called the model only after the run ended.
      { id: "ses_po_main", messages: [ocMsg("m1", AFTER_RUN, 100, 0)] },
      {
        id: "ses_po_sub",
        parentId: "ses_po_main",
        agent: "explore",
        messages: [ocMsg("s1", T0 + 1000, 30_000, 2000)],
      },
    ]);
    // A Claude Code chat the run names has subagent calls inside the run: no fallback to it.
    const dir = claudeDir([{ name: "agent-cc", type: "x", lines: [turn(T0 + 10, "x1", 1, 1, 1)] }]);
    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      { opencodeSessionId: "ses_po_main", opencodeDb: dbPath, claudeDir: dir },
      [chatFingerprint("opencode", "ses_po_main"), chatFingerprint("claude-code", SID)],
      undefined,
      ["opencode", "claude-code"],
    );
    expect(block).toEqual({
      host: "opencode",
      byAgent: { explore: { peak: 32_000, runs: 1 } },
    });
  });

  it("agentContextBlock records the Claude Code orchestrator peak from the main chat's calls inside the run beside its subagents", () => {
    const dir = claudeDir(
      [{ name: "agent-a", type: "x", lines: [turn(T0 + 1000, "s1", 0, 0, 30)] }],
      "-tmp-repo",
      [
        // Before the run: left out. Inside: input + cache write + cache read.
        turn(T0 - 1000, "p0", 0, 0, 900_000),
        turn(T0 + 2000, "p1", 5, 10, 1000),
        turn(T0 + 3000, "p2", 100, 200, 3000),
      ],
    );
    const OTHER = "0a0b0c0d-1111-2222-3333-444455556666";
    fs.writeFileSync(
      path.join(dir, "projects", "-tmp-repo", `${OTHER}.jsonl`),
      turn(T0 + 4000, "o1", 1, 2, 4997) + "\n",
    );
    const src = { sessionId: SID, claudeDir: dir };
    expect(agentContextBlock(T0, T0 + 60_000, src)).toEqual({
      host: "claude-code",
      byAgent: { x: { peak: 30, runs: 1 }, orchestrator: { peak: 3300, runs: 1 } },
    });
    // A second chat named on the run's session rows adds its main calls.
    expect(
      agentContextBlock(T0, T0 + 60_000, src, [chatFingerprint("claude-code", OTHER)]),
    ).toEqual({
      host: "claude-code",
      byAgent: { x: { peak: 30, runs: 1 }, orchestrator: { peak: 5000, runs: 2 } },
    });
  });

  it("agentContextBlock falls back from a Claude Code block holding only orchestrator and keeps it when no other host gives a block", () => {
    const dir = claudeDir([], "-tmp-repo", [turn(T0 + 1000, "p1", 5, 5, 90)]);
    const dbPath = opencodeDbFile([{ id: "ses_fb", messages: [ocMsg("m1", T0 + 2000, 40, 2)] }]);
    const src = { sessionId: SID, claudeDir: dir, opencodeDb: dbPath };
    // An OpenCode chat the run names gives a block: the orchestrator-only Claude Code block yields.
    expect(
      agentContextBlock(T0, T0 + 60_000, src, [chatFingerprint("opencode", "ses_fb")], undefined, [
        "claude-code",
        "opencode",
      ]),
    ).toEqual({ host: "opencode", byAgent: { orchestrator: { peak: 42, runs: 1 } } });
    // No other host gives a block: the Claude Code block is returned with its orchestrator.
    expect(
      agentContextBlock(T0, T0 + 60_000, src, [chatFingerprint("claude-code", SID)], undefined, [
        "claude-code",
      ]),
    ).toEqual({ host: "claude-code", byAgent: { orchestrator: { peak: 100, runs: 1 } } });
  });

  /**
   * One Codex rollout under `<codexHome>/sessions`: a `session_meta` line (`meta` adds to its
   * payload, which is how a subagent names its parent), then one `token_count` per call whose
   * `last_token_usage.input_tokens` is the call's context.
   */
  const codexRollout = (
    codexHome: string,
    id: string,
    o: {
      startMs: number;
      meta?: Record<string, unknown>;
      calls: Array<{ ms: number; input: number; cached: number }>;
    },
  ) => {
    const ev = (ms: number, type: string, payload: unknown) =>
      JSON.stringify({ timestamp: iso(ms), type, payload }) + "\n";
    let total = 0;
    const body =
      ev(o.startMs, "session_meta", {
        id,
        cwd: "/tmp/repo",
        cli_version: "0.146.0",
        source: "cli",
        ...o.meta,
      }) +
      ev(o.startMs, "turn_context", {
        turn_id: "t1",
        cwd: "/tmp/repo",
        model: "gpt-5.5-codex",
        effort: "high",
      }) +
      o.calls
        .map((c) => {
          total += c.input + 100;
          return ev(c.ms, "event_msg", {
            type: "token_count",
            info: {
              total_token_usage: { total_tokens: total },
              last_token_usage: {
                input_tokens: c.input,
                cached_input_tokens: c.cached,
                output_tokens: 100,
                total_tokens: c.input + 100,
              },
            },
          });
        })
        .join("");
    const file = path.join(
      codexHome,
      "sessions",
      "2026",
      "10",
      "24",
      `rollout-2026-10-24T10-00-00-${id}.jsonl`,
    );
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, body);
  };
  const CX = (n: number) => `0199a1b2-0000-7000-8000-0000000000a${n}`;

  it("context block counts calls by their own time across the run's Codex chats", () => {
    const codexHome = tmp();
    // The closing chat: a call before the run is left out; the context is last_token_usage.input_tokens.
    codexRollout(codexHome, CX(1), {
      startMs: T0 - 1000,
      calls: [
        { ms: T0 - 500, input: 900_000, cached: 0 },
        { ms: T0 + 1000, input: 5000, cached: 1000 },
        { ms: T0 + 2000, input: 20_000, cached: 15_000 },
      ],
    });
    // Started before the run, called the model inside it: only the call inside counts.
    codexRollout(codexHome, CX(2), {
      startMs: T0 - 5000,
      meta: {
        parent_thread_id: CX(1),
        source: { subagent: { thread_spawn: { parent_thread_id: CX(1), agent_role: "worker" } } },
      },
      calls: [
        { ms: T0 - 4000, input: 900_000, cached: 0 },
        { ms: T0 + 3000, input: 60_000, cached: 50_000 },
      ],
    });
    codexRollout(codexHome, CX(3), {
      startMs: T0 + 100,
      meta: { parent_thread_id: CX(1), source: { subagent: "guardian" } },
      calls: [{ ms: T0 + 4000, input: 7000, cached: 0 }],
    });
    // A second Codex chat named on the run's session rows.
    codexRollout(codexHome, CX(4), {
      startMs: T0 + 4500,
      calls: [{ ms: T0 + 5000, input: 30_000, cached: 10_000 }],
    });
    vi.stubEnv("CODEX_HOME", codexHome);
    try {
      const src = { codexThreadId: CX(1) };
      expect(agentContextBlock(T0, T0 + 60_000, src, [], undefined, ["codex"])).toEqual({
        host: "codex",
        byAgent: {
          orchestrator: { peak: 20_000, runs: 1 },
          worker: { peak: 60_000, runs: 1 },
          "codex-guardian": { peak: 7000, runs: 1 },
        },
      });
      expect(
        agentContextBlock(T0, T0 + 60_000, src, [chatFingerprint("codex", CX(4))], undefined, [
          "codex",
        ]),
      ).toEqual({
        host: "codex",
        byAgent: {
          orchestrator: { peak: 30_000, runs: 2 },
          worker: { peak: 60_000, runs: 1 },
          "codex-guardian": { peak: 7000, runs: 1 },
        },
      });
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("agentContextBlock falls back to a Codex chat the run's session rows name when the closing Claude Code chat has no subagent calls", () => {
    const codexHome = tmp();
    codexRollout(codexHome, CX(5), {
      startMs: T0,
      calls: [{ ms: T0 + 1000, input: 8000, cached: 3000 }],
    });
    vi.stubEnv("CODEX_HOME", codexHome);
    try {
      expect(
        agentContextBlock(
          T0,
          T0 + 60_000,
          { sessionId: SID, claudeDir: claudeDir([]) },
          [chatFingerprint("claude-code", SID), chatFingerprint("codex", CX(5))],
          undefined,
          ["claude-code", "codex"],
        ),
      ).toEqual({ host: "codex", byAgent: { orchestrator: { peak: 8000, runs: 1 } } });
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("agentContextBlock reads the Codex store only for a run whose session rows name Codex", () => {
    const codexHome = tmp();
    codexRollout(codexHome, CX(6), {
      startMs: T0,
      calls: [{ ms: T0 + 1000, input: 8000, cached: 3000 }],
    });
    vi.stubEnv("CODEX_HOME", codexHome);
    try {
      const src = { sessionId: SID, claudeDir: claudeDir([]) };
      // The session rows name only Claude Code: the Codex fixture is not read, so no block.
      expect(
        agentContextBlock(T0, T0 + 60_000, src, [chatFingerprint("claude-code", SID)], undefined, [
          "claude-code",
        ]),
      ).toBeUndefined();
      // The same fixture gives a block to the run that names Codex.
      expect(
        agentContextBlock(
          T0,
          T0 + 60_000,
          src,
          [chatFingerprint("claude-code", SID), chatFingerprint("codex", CX(6))],
          undefined,
          ["claude-code", "codex"],
        ),
      ).toEqual({ host: "codex", byAgent: { orchestrator: { peak: 8000, runs: 1 } } });
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("agentContextBlock tests point CODEX_HOME at a temporary folder", () => {
    const codexHome = process.env.CODEX_HOME;
    expect(codexHome).toBeTruthy();
    const inTmp = [os.tmpdir(), fs.realpathSync(os.tmpdir())].some((t) =>
      path.resolve(String(codexHome)).startsWith(path.resolve(t) + path.sep),
    );
    expect(inTmp).toBe(true);
    expect(path.resolve(String(codexHome))).not.toBe(path.join(os.homedir(), ".codex"));
  });

  it("agentContextBlock leaves out the subagents of an unnamed sibling of the run's named child chat", () => {
    const dbPath = opencodeDbFile([
      { id: "ses_mgr", messages: [ocMsg("r1", T0 + 500, 900_000, 0)] },
      // The run's own chat, a child of the manager, with one subagent of its own.
      {
        id: "ses_w1",
        parentId: "ses_mgr",
        messages: [ocMsg("w1", T0 + 1000, 100_000, 20_000)],
      },
      {
        id: "ses_w1_kid",
        parentId: "ses_w1",
        agent: "review",
        messages: [ocMsg("k1", T0 + 2000, 30_000, 0)],
      },
      // An unnamed sibling worker and its own subagent belong to another run.
      {
        id: "ses_w2",
        parentId: "ses_mgr",
        agent: "planner",
        messages: [ocMsg("w2", T0 + 3000, 400_000, 0)],
      },
      {
        id: "ses_w2_kid",
        parentId: "ses_w2",
        agent: "explore",
        messages: [ocMsg("x1", T0 + 4000, 500_000, 0)],
      },
    ]);
    const block = agentContextBlock(
      T0,
      T0 + 60_000,
      { opencodeSessionId: "ses_w1", opencodeDb: dbPath },
      [chatFingerprint("opencode", "ses_w1")],
      undefined,
      ["opencode"],
    );
    expect(block).toEqual({
      host: "opencode",
      byAgent: {
        orchestrator: { peak: 120_000, runs: 1 },
        review: { peak: 30_000, runs: 1 },
      },
    });
    // A run that names the root chat still counts every other member.
    const rootBlock = agentContextBlock(
      T0,
      T0 + 60_000,
      { opencodeSessionId: "ses_mgr", opencodeDb: dbPath },
      [chatFingerprint("opencode", "ses_mgr")],
      undefined,
      ["opencode"],
    );
    expect(Object.keys({ ...rootBlock?.byAgent }).sort()).toEqual(
      ["build", "explore", "orchestrator", "planner", "review"].sort(),
    );
  });

  it("modelsBlock records a run worked in a named child chat with that chat as main and leaves out its unnamed root and siblings", () => {
    const dbPath = opencodeDbFile([
      { id: "ses_mgr", model: "mgr-model", messages: [ocMsg("r1", T0 + 500, 900_000, 0)] },
      {
        id: "ses_w1",
        parentId: "ses_mgr",
        model: "w1-model",
        messages: [ocMsg("w1", T0 + 1000, 100_000, 20_000)],
      },
      {
        id: "ses_w1_kid",
        parentId: "ses_w1",
        agent: "review",
        model: "w1-kid-model",
        messages: [ocMsg("k1", T0 + 2000, 30_000, 0)],
      },
      {
        id: "ses_w2",
        parentId: "ses_mgr",
        agent: "planner",
        model: "w2-model",
        messages: [ocMsg("w2", T0 + 3000, 400_000, 0)],
      },
      {
        id: "ses_w2_kid",
        parentId: "ses_w2",
        agent: "explore",
        model: "w2-kid-model",
        messages: [ocMsg("x1", T0 + 4000, 500_000, 0)],
      },
    ]);
    const home = tmp();
    const dbDir = path.join(home, ".local", "share", "opencode");
    fs.mkdirSync(dbDir, { recursive: true });
    fs.renameSync(dbPath, path.join(dbDir, "opencode.db"));
    const models = modelsBlock({
      rows: [
        {
          type: "session",
          workflow: "build",
          at: new Date(T0 + 1000).toISOString(),
          platform: "opencode",
          session: chatFingerprint("opencode", "ses_w1"),
        },
      ],
      startMs: T0,
      endMs: T0 + 60_000,
      chat: { platform: "opencode", id: "ses_w1" },
      root: tmp(),
      home,
    });
    expect(models).toEqual([
      {
        role: "main",
        host: "opencode",
        model: "w1-model",
        effort: "high",
        agent: null,
        source: "read",
      },
      {
        role: "subagent",
        host: "opencode",
        model: "w1-kid-model",
        effort: "high",
        agent: "review",
        source: "read",
      },
    ]);
  });
  it("agentContextBlock files a subagent named orchestrator under unknown, apart from the orchestrator chats", () => {
    const dbPath = opencodeDbFile([
      { id: "ses_o_root", messages: [ocMsg("r1", T0 + 1000, 10_000, 0)] },
      {
        id: "ses_o_kid",
        parentId: "ses_o_root",
        agent: "orchestrator",
        messages: [ocMsg("k1", T0 + 2000, 70_000, 0)],
      },
    ]);
    expect(
      agentContextBlock(
        T0,
        T0 + 60_000,
        { opencodeSessionId: "ses_o_root", opencodeDb: dbPath },
        [chatFingerprint("opencode", "ses_o_root")],
        undefined,
        ["opencode"],
      ),
    ).toEqual({
      host: "opencode",
      byAgent: {
        orchestrator: { peak: 10_000, runs: 1 },
        unknown: { peak: 70_000, runs: 1 },
      },
    });
    // On Claude Code a block whose only subagent is named orchestrator has subagent data, so it
    // does not fall back to the OpenCode chat the run names.
    const dir = claudeDir([
      { name: "agent-o", type: "orchestrator", lines: [turn(T0 + 1000, "o1", 0, 0, 30)] },
    ]);
    const other = opencodeDbFile([
      { id: "ses_o_other", messages: [ocMsg("m1", T0 + 2000, 40, 2)] },
    ]);
    expect(
      agentContextBlock(
        T0,
        T0 + 60_000,
        { sessionId: SID, claudeDir: dir, opencodeDb: other },
        [chatFingerprint("claude-code", SID), chatFingerprint("opencode", "ses_o_other")],
        undefined,
        ["claude-code", "opencode"],
      ),
    ).toEqual({ host: "claude-code", byAgent: { unknown: { peak: 30, runs: 1 } } });
  });

  it("agentContextBlock counts a subagent named after an Object.prototype property without polluting built-ins", () => {
    const hasPolluted = () =>
      [Object.prototype, Object]
        .flatMap((o) => ["runs", "peak"].map((k) => Object.hasOwn(o, k)))
        .includes(true);
    /** Everything the block files for subagents, whichever key it sits under. */
    const subagents = (byAgent: Record<string, { peak: number; runs: number }> | undefined) => {
      const e = Object.entries({ ...byAgent }).filter(([k]) => k !== "orchestrator");
      return {
        runs: e.reduce((n, [, v]) => n + v.runs, 0),
        peak: Math.max(0, ...e.map(([, v]) => v.peak)),
      };
    };
    const codexHome = tmp();
    try {
      const dbPath = opencodeDbFile([
        { id: "ses_p_root", messages: [ocMsg("r1", T0 + 1000, 10, 0)] },
        {
          id: "ses_p_a",
          parentId: "ses_p_root",
          agent: "__proto__",
          messages: [ocMsg("a1", T0 + 2000, 20, 0)],
        },
        {
          id: "ses_p_b",
          parentId: "ses_p_root",
          agent: "constructor",
          messages: [ocMsg("b1", T0 + 3000, 30, 0)],
        },
      ]);
      const oc = agentContextBlock(
        T0,
        T0 + 60_000,
        { opencodeSessionId: "ses_p_root", opencodeDb: dbPath },
        [chatFingerprint("opencode", "ses_p_root")],
        undefined,
        ["opencode"],
      );
      expect(subagents(oc?.byAgent)).toEqual({ runs: 2, peak: 30 });
      expect(hasPolluted()).toBe(false);

      const cc = agentContextBlock(
        T0,
        T0 + 60_000,
        {
          sessionId: SID,
          claudeDir: claudeDir([
            { name: "agent-p1", type: "__proto__", lines: [turn(T0 + 1000, "p1", 0, 0, 25)] },
            { name: "agent-p2", type: "constructor", lines: [turn(T0 + 2000, "p2", 0, 0, 35)] },
          ]),
        },
        [],
      );
      expect(subagents(cc?.byAgent)).toEqual({ runs: 2, peak: 35 });
      expect(hasPolluted()).toBe(false);

      codexRollout(codexHome, CX(1), {
        startMs: T0 - 1000,
        calls: [{ ms: T0 + 1000, input: 5, cached: 0 }],
      });
      codexRollout(codexHome, CX(2), {
        startMs: T0,
        meta: {
          parent_thread_id: CX(1),
          source: {
            subagent: { thread_spawn: { parent_thread_id: CX(1), agent_role: "__proto__" } },
          },
        },
        calls: [{ ms: T0 + 2000, input: 45, cached: 0 }],
      });
      vi.stubEnv("CODEX_HOME", codexHome);
      const cx = agentContextBlock(T0, T0 + 60_000, { codexThreadId: CX(1) }, [], undefined, [
        "codex",
      ]);
      expect(subagents(cx?.byAgent)).toEqual({ runs: 1, peak: 45 });
      expect(hasPolluted()).toBe(false);
    } finally {
      for (const k of ["runs", "peak"]) {
        Reflect.deleteProperty(Object.prototype, k);
        Reflect.deleteProperty(Object, k);
      }
      vi.unstubAllEnvs();
    }
  });

  it("agentContextBlock files a Codex subagent named orchestrator under unknown", () => {
    const codexHome = tmp();
    try {
      codexRollout(codexHome, CX(1), {
        startMs: T0 - 1000,
        calls: [{ ms: T0 + 1000, input: 10, cached: 0 }],
      });
      codexRollout(codexHome, CX(2), {
        startMs: T0,
        meta: {
          parent_thread_id: CX(1),
          source: {
            subagent: { thread_spawn: { parent_thread_id: CX(1), agent_role: "orchestrator" } },
          },
        },
        calls: [{ ms: T0 + 2000, input: 70, cached: 0 }],
      });
      vi.stubEnv("CODEX_HOME", codexHome);
      expect(
        agentContextBlock(T0, T0 + 60_000, { codexThreadId: CX(1) }, [], undefined, ["codex"]),
      ).toEqual({
        host: "codex",
        byAgent: { orchestrator: { peak: 10, runs: 1 }, unknown: { peak: 70, runs: 1 } },
      });
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("agentContextBlock files Antigravity subagents named orchestrator or after an Object.prototype property under unknown without polluting built-ins", () => {
    const MAIN = "a1a1a1a1-1111-2222-3333-444455556666";
    const dir = tmp();
    agyChatDb(dir, MAIN, { calls: [{ ms: T0 + 1000, input: 10, cacheRead: 0 }] });
    agyChatDb(dir, "b1b1b1b1-1111-2222-3333-444455556666", {
      spawner: MAIN,
      agent: "orchestrator",
      calls: [{ ms: T0 + 2000, input: 70, cacheRead: 0 }],
    });
    agyChatDb(dir, "b2b2b2b2-1111-2222-3333-444455556666", {
      spawner: MAIN,
      agent: "__proto__",
      calls: [{ ms: T0 + 3000, input: 20, cacheRead: 0 }],
    });
    agyChatDb(dir, "b3b3b3b3-1111-2222-3333-444455556666", {
      spawner: MAIN,
      agent: "constructor",
      calls: [{ ms: T0 + 4000, input: 30, cacheRead: 0 }],
    });
    try {
      const block = agentContextBlock(
        T0,
        T0 + 60_000,
        antigravitySrc(MAIN, dir),
        [chatFingerprint("antigravity", MAIN)],
        undefined,
        ["antigravity"],
      );
      expect(block).toEqual({
        host: "antigravity",
        byAgent: { orchestrator: { peak: 10, runs: 1 }, unknown: { peak: 70, runs: 3 } },
      });
      for (const o of [Object.prototype, Object])
        for (const k of ["runs", "peak"]) expect(Object.hasOwn(o, k)).toBe(false);
    } finally {
      for (const k of ["runs", "peak"]) {
        Reflect.deleteProperty(Object.prototype, k);
        Reflect.deleteProperty(Object, k);
      }
    }
  });
});

describe("claudeTranscripts", () => {
  it("reads the session id from CLAUDE_CODE_SESSION_ID", () => {
    expect(claudeTranscripts({ CLAUDE_CODE_SESSION_ID: "abc" })).toEqual({ sessionId: "abc" });
    expect(claudeTranscripts({})).toEqual({ sessionId: undefined });
  });
});

describe("contextSource", () => {
  const env = {
    CLAUDE_CODE_SESSION_ID: "cl",
    CODEX_THREAD_ID: "cx",
    ANTIGRAVITY_CONVERSATION_ID: "ag",
    ANTIGRAVITY_APP_DATA_DIR: "/a",
  };

  it("names the closing chat only for the host hostChat names", () => {
    expect(contextSource(env, { platform: "claude-code", id: "cl" })).toEqual({
      sessionId: "cl",
      conversationId: undefined,
      appDataDir: "/a",
    });
    expect(contextSource(env, { platform: "antigravity", id: "ag" })).toEqual({
      sessionId: undefined,
      conversationId: "ag",
      appDataDir: "/a",
    });
  });

  it("drops a Claude Code chat id inherited by a Codex chat", () => {
    expect(contextSource(env, { platform: "codex", id: "cx" })).toEqual({
      sessionId: undefined,
      conversationId: undefined,
      codexThreadId: "cx",
      appDataDir: "/a",
    });
    // A Cursor chat passes no chat id of any host.
    const cursor = contextSource(env, { platform: "cursor", id: "cu" });
    expect(cursor).toEqual({
      sessionId: undefined,
      conversationId: undefined,
      cursorChat: true,
      appDataDir: "/a",
    });
    expect(Object.values(cursor)).not.toContain("cu");
    expect(contextSource({ CLAUDE_CODE_SESSION_ID: "cl" }, { platform: "unknown" })).toEqual({
      sessionId: undefined,
      conversationId: undefined,
    });
  });

  it("contextSource populates opencodeSessionId only for opencode hostChat and sets overrideSet only when override env is non-empty", () => {
    expect(
      contextSource({ OPENCODE_SESSION_ID: "ses_1" }, { platform: "opencode", id: "ses_1" }),
    ).toEqual({
      sessionId: undefined,
      conversationId: undefined,
      opencodeSessionId: "ses_1",
    });

    // Inherited OPENCODE_SESSION_ID under another host must not leak into opencodeSessionId.
    expect(
      contextSource(
        { CLAUDE_CODE_SESSION_ID: "cl", OPENCODE_SESSION_ID: "ses_inherited" },
        { platform: "claude-code", id: "cl" },
      ),
    ).toEqual({
      sessionId: "cl",
      conversationId: undefined,
    });

    expect(
      contextSource(
        { ANTIGRAVITY_CONVERSATION_ID: "ag", AGY_CLI_AUTO_COMPACT_OVERRIDE: "350000" },
        { platform: "antigravity", id: "ag" },
      ),
    ).toEqual({
      sessionId: undefined,
      conversationId: "ag",
      overrideSet: true,
    });

    expect(
      contextSource(
        { ANTIGRAVITY_CONVERSATION_ID: "ag", AGY_CLI_AUTO_COMPACT_OVERRIDE: "   " },
        { platform: "antigravity", id: "ag" },
      ),
    ).toEqual({
      sessionId: undefined,
      conversationId: "ag",
    });
  });
});

describe("antigravityTranscripts", () => {
  it("reads ANTIGRAVITY_CONVERSATION_ID and names a folder only when ANTIGRAVITY_APP_DATA_DIR is set", () => {
    expect(
      antigravityTranscripts({
        ANTIGRAVITY_CONVERSATION_ID: "abc",
        ANTIGRAVITY_APP_DATA_DIR: "/a",
      }),
    ).toEqual({ conversationId: "abc", appDataDir: "/a" });
    expect(antigravityTranscripts({})).toEqual({ conversationId: undefined });
  });

  it("agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset", () => {
    const id = "c1c1c1c1-2222-3333-4444-555566667777";
    const home = tmp();
    vi.stubEnv("HOME", home);
    vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", "");
    try {
      const logs = path.join(home, ".gemini", "antigravity-cli", "brain", id);
      fs.mkdirSync(path.join(logs, ".system_generated", "logs"), { recursive: true });
      fs.writeFileSync(
        path.join(logs, ".system_generated", "logs", "transcript.jsonl"),
        `${JSON.stringify({
          type: "PLANNER_RESPONSE",
          created_at: new Date(T0 + 100).toISOString(),
          input_tokens: 42,
        })}\n`,
      );
      expect(
        agentContextBlock(
          T0,
          T0 + 60_000,
          antigravityTranscripts({ ANTIGRAVITY_CONVERSATION_ID: id }),
        ),
      ).toEqual({ host: "antigravity", byAgent: { orchestrator: { peak: 42, runs: 1 } } });
    } finally {
      vi.unstubAllEnvs();
    }
  });
});

describe("vitest.setup.ts host session isolation", TIMEOUT, () => {
  it("vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder", () => {
    const root = process.cwd();
    const dir = tmp();
    const observedFile = path.join(dir, "observed.json");
    fs.writeFileSync(
      path.join(dir, "vitest.config.mjs"),
      `export default { test: { globals: true, maxWorkers: 1, include: ["probe.test.mjs"], setupFiles: [${JSON.stringify(path.join(root, "vitest.setup.ts"))}] } };\n`,
    );
    fs.writeFileSync(
      path.join(dir, "probe.test.mjs"),
      [
        'import fs from "node:fs";',
        "import { hostChat } from " +
          JSON.stringify(path.join(root, ".bkit/core/engine/commands/workflow/run-facts.ts")) +
          ";",
        "const moduleEnv = {",
        "  CLAUDE_CODE_SESSION_ID: process.env.CLAUDE_CODE_SESSION_ID ?? null,",
        "  CLAUDE_CONFIG_DIR: process.env.CLAUDE_CONFIG_DIR ?? null,",
        "  CODEX_HOME: process.env.CODEX_HOME ?? null,",
        "  ANTIGRAVITY_CONVERSATION_ID: process.env.ANTIGRAVITY_CONVERSATION_ID ?? null,",
        "  ANTIGRAVITY_APP_DATA_DIR: process.env.ANTIGRAVITY_APP_DATA_DIR ?? null,",
        "  hostChat: hostChat(process.env, { ancestry: [], hooks: [] }),",
        "};",
        'it("runs isolated from host session env vars", () => {',
        `  fs.writeFileSync(${JSON.stringify(observedFile)}, JSON.stringify({`,
        "    moduleEnv,",
        "    testEnv: {",
        "      CLAUDE_CODE_SESSION_ID: process.env.CLAUDE_CODE_SESSION_ID ?? null,",
        "      CLAUDE_CONFIG_DIR: process.env.CLAUDE_CONFIG_DIR ?? null,",
        "      CODEX_HOME: process.env.CODEX_HOME ?? null,",
        "      ANTIGRAVITY_CONVERSATION_ID: process.env.ANTIGRAVITY_CONVERSATION_ID ?? null,",
        "      ANTIGRAVITY_APP_DATA_DIR: process.env.ANTIGRAVITY_APP_DATA_DIR ?? null,",
        "      hostChat: hostChat(process.env, { ancestry: [], hooks: [] }),",
        "    },",
        "  }));",
        "});",
        "",
      ].join("\n"),
    );
    const childEnv: NodeJS.ProcessEnv = {
      ...process.env,
      CI: "1",
      CLAUDE_CODE_SESSION_ID: "claude-live-session-123",
      CLAUDE_CONFIG_DIR: path.join(dir, "live-claude"),
      CODEX_HOME: path.join(dir, "live-codex"),
      ANTIGRAVITY_CONVERSATION_ID: "agy-live-conversation-456",
      ANTIGRAVITY_APP_DATA_DIR: path.join(dir, "live-antigravity"),
    };
    delete childEnv.NODE_V8_COVERAGE;
    delete childEnv.BKIT_TEST_REPORT;
    delete childEnv.BKIT_TEST_REPORT_DIR;
    const run = spawnSync(
      path.join(root, "node_modules", ".bin", "vitest"),
      ["run", "--root", dir, "--config", path.join(dir, "vitest.config.mjs")],
      { cwd: root, encoding: "utf-8", timeout: localLimit(25_000), env: childEnv },
    );
    const output = `${run.stdout}${run.stderr}`;
    expect(run.error, output).toBeUndefined();
    expect(run.status, output).toBe(0);
    const stripped = {
      CLAUDE_CODE_SESSION_ID: null,
      CLAUDE_CONFIG_DIR: expect.stringMatching(/bkit-test-xdg-[^/\\]+[/\\]claude$/),
      CODEX_HOME: expect.stringMatching(/bkit-test-xdg-[^/\\]+[/\\]codex$/),
      ANTIGRAVITY_CONVERSATION_ID: null,
      ANTIGRAVITY_APP_DATA_DIR: null,
      hostChat: { platform: "unknown" },
    };
    expect(JSON.parse(fs.readFileSync(observedFile, "utf-8"))).toEqual({
      moduleEnv: stripped,
      testEnv: stripped,
    });
  });

  it("vitest.setup.ts isolates HOME and XDG_DATA_HOME so Antigravity, OpenCode, and Cursor chat stores stay empty under real process ancestry", () => {
    const root = process.cwd();
    const dir = tmp();
    const hostHome = tmp();
    const observedFile = path.join(dir, "observed-home-chats.json");
    const agyId = "a7a7a7a7-1111-2222-3333-444455556666";
    const agyDb = path.join(hostHome, ".gemini", "antigravity", "conversations", `${agyId}.db`);
    fs.mkdirSync(path.dirname(agyDb), { recursive: true });
    const agyConn = new DatabaseSync(agyDb);
    agyConn.exec("create table steps (idx integer, step_type integer, step_payload blob)");
    agyConn.close();
    const cursorId = "c7c7c7c7-1111-2222-3333-444455556666";
    const cursorFile = path.join(
      hostHome,
      ".cursor",
      "projects",
      "Users-me-repo",
      "agent-transcripts",
      cursorId,
      `${cursorId}.jsonl`,
    );
    fs.mkdirSync(path.dirname(cursorFile), { recursive: true });
    fs.writeFileSync(
      cursorFile,
      `${JSON.stringify({ role: "user", message: { content: [{ type: "text", text: "go" }] } })}\n` +
        `${JSON.stringify({ role: "assistant", message: { content: [{ type: "text", text: "ok" }] } })}\n`,
    );
    const opencodeDb = path.join(hostHome, ".local", "share", "opencode", "opencode.db");
    fs.mkdirSync(path.dirname(opencodeDb), { recursive: true });
    const db = new DatabaseSync(opencodeDb);
    db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
      version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
      create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
      time_updated integer, data text)`);
    db.prepare(
      "insert into session_v2 values ('ses_iso_1', 'p', null, '/tmp/repo', 't', '2.1.2', 'build', ?, ?, ?, 'succeeded')",
    ).run(T0, T0 + 10_000, T0 + 10_000);
    db.prepare(
      "insert into session_message values ('msg_iso_1', 'ses_iso_1', 'assistant', 1, ?, ?, ?)",
    ).run(
      T0 + 1000,
      T0 + 1000,
      JSON.stringify({
        id: "msg_iso_1",
        agent: "build",
        model: { id: "anthropic/claude-opus-5.5", providerID: "openrouter", variant: "high" },
        tokens: { input: 100, output: 50, reasoning: 0, cache: { read: 0, write: 0 } },
        content: [],
      }),
    );
    db.close();

    fs.writeFileSync(
      path.join(dir, "vitest.config.mjs"),
      `export default { test: { globals: true, maxWorkers: 1, include: ["probe.test.mjs"], setupFiles: [${JSON.stringify(path.join(root, "vitest.setup.ts"))}] } };\n`,
    );
    fs.writeFileSync(
      path.join(dir, "probe.test.mjs"),
      [
        'import fs from "node:fs";',
        'import os from "node:os";',
        "import { listChatsSync } from " +
          JSON.stringify(path.join(root, ".bkit/core/engine/shared/chats.ts")) +
          ";",
        'it("keeps Antigravity, OpenCode, and Cursor chat stores empty", () => {',
        "  const chats = listChatsSync(os.homedir(), {",
        '    platforms: ["antigravity", "opencode", "cursor"],',
        "  });",
        `  const hostChats = listChatsSync(${JSON.stringify(hostHome)}, {`,
        '    platforms: ["antigravity", "opencode", "cursor"],',
        "  });",
        `  fs.writeFileSync(${JSON.stringify(observedFile)}, JSON.stringify({`,
        "    HOME: process.env.HOME ?? null,",
        "    osHomedir: os.homedir(),",
        "    XDG_DATA_HOME: process.env.XDG_DATA_HOME ?? null,",
        "    ANTIGRAVITY_APP_DATA_DIR: process.env.ANTIGRAVITY_APP_DATA_DIR ?? null,",
        "    chats: chats.map((c) => c.platform),",
        "    hostChats: hostChats.map((c) => c.platform).sort(),",
        "  }));",
        "});",
        "",
      ].join("\n"),
    );
    const childEnv: NodeJS.ProcessEnv = {
      ...process.env,
      CI: "1",
      HOME: hostHome,
      USERPROFILE: hostHome,
      XDG_DATA_HOME: path.join(hostHome, ".local", "share"),
      ANTIGRAVITY_APP_DATA_DIR: path.join(hostHome, ".gemini", "antigravity"),
    };
    delete childEnv.NODE_V8_COVERAGE;
    delete childEnv.BKIT_TEST_REPORT;
    delete childEnv.BKIT_TEST_REPORT_DIR;
    const run = spawnSync(
      path.join(root, "node_modules", ".bin", "vitest"),
      ["run", "--root", dir, "--config", path.join(dir, "vitest.config.mjs")],
      { cwd: root, encoding: "utf-8", timeout: localLimit(25_000), env: childEnv },
    );
    const output = `${run.stdout}${run.stderr}`;
    expect(run.error, output).toBeUndefined();
    expect(run.status, output).toBe(0);
    const observed = JSON.parse(fs.readFileSync(observedFile, "utf-8"));
    expect(observed).toEqual({
      HOME: expect.stringMatching(/bkit-test-xdg-[^/\\]+$/),
      osHomedir: expect.stringMatching(/bkit-test-xdg-[^/\\]+$/),
      XDG_DATA_HOME: expect.stringMatching(/bkit-test-xdg-[^/\\]+[/\\]data$/),
      ANTIGRAVITY_APP_DATA_DIR: null,
      chats: [],
      hostChats: ["antigravity", "cursor", "opencode"],
    });
  });

  it("vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars", () => {
    const root = process.cwd();
    const dir = tmp();
    const observedFile = path.join(dir, "observed-advice.json");
    fs.writeFileSync(
      path.join(dir, "vitest.config.mjs"),
      `export default { test: { globals: true, maxWorkers: 1, include: ["probe.test.mjs"], setupFiles: [${JSON.stringify(path.join(root, "vitest.setup.ts"))}] } };\n`,
    );
    fs.writeFileSync(
      path.join(dir, "probe.test.mjs"),
      [
        'import fs from "node:fs";',
        "const moduleEnv = {",
        "  BKIT_COMPACTION_ADVICE: process.env.BKIT_COMPACTION_ADVICE ?? null,",
        "  ANTIGRAVITY_CONVERSATION_ID: process.env.ANTIGRAVITY_CONVERSATION_ID ?? null,",
        "};",
        'it("runs isolated from BKIT_COMPACTION_ADVICE", () => {',
        `  fs.writeFileSync(${JSON.stringify(observedFile)}, JSON.stringify({`,
        "    moduleEnv,",
        "    testEnv: {",
        "      BKIT_COMPACTION_ADVICE: process.env.BKIT_COMPACTION_ADVICE ?? null,",
        "      ANTIGRAVITY_CONVERSATION_ID: process.env.ANTIGRAVITY_CONVERSATION_ID ?? null,",
        "    },",
        "  }));",
        "});",
        "",
      ].join("\n"),
    );
    const childEnv: NodeJS.ProcessEnv = {
      ...process.env,
      CI: "1",
      BKIT_COMPACTION_ADVICE: "off",
      ANTIGRAVITY_CONVERSATION_ID: "agy-live-conversation-789",
    };
    delete childEnv.NODE_V8_COVERAGE;
    delete childEnv.BKIT_TEST_REPORT;
    delete childEnv.BKIT_TEST_REPORT_DIR;
    const run = spawnSync(
      path.join(root, "node_modules", ".bin", "vitest"),
      ["run", "--root", dir, "--config", path.join(dir, "vitest.config.mjs")],
      { cwd: root, encoding: "utf-8", timeout: localLimit(25_000), env: childEnv },
    );
    const output = `${run.stdout}${run.stderr}`;
    expect(run.error, output).toBeUndefined();
    expect(run.status, output).toBe(0);
    const stripped = {
      BKIT_COMPACTION_ADVICE: null,
      ANTIGRAVITY_CONVERSATION_ID: null,
    };
    expect(JSON.parse(fs.readFileSync(observedFile, "utf-8"))).toEqual({
      moduleEnv: stripped,
      testEnv: stripped,
    });
  });
});

describe("planFiles", () => {
  const plans = (...names: string[]) => {
    const tree = tmp();
    const dir = path.join(tree, "docs", "plans", "202610");
    fs.mkdirSync(dir, { recursive: true });
    for (const n of names) fs.writeFileSync(path.join(dir, n), "# plan\n");
    return (fid: string) => planFiles(tree, "202610", fid).map((f) => path.basename(f));
  };

  it("a single plan is the plan file", () => {
    expect(plans("7-x-plan.md")("7-x")).toEqual(["7-x-plan.md"]);
  });

  it("reads only the plan file, never {FID}-plan-N.md files; none without it", () => {
    expect(plans("7-x-plan.md", "7-x-plan-2.md", "7-x-plan-1.md")("7-x")).toEqual(["7-x-plan.md"]);
    expect(plans("7-x-plan-1.md", "7-y-plan.md")("7-x")).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// hostChat — which host runs this command, and its chat
// ---------------------------------------------------------------------------

/**
 * `hostChat(env, evidence)`: `evidence.ancestry` = this process's ancestor names, nearest first
 * (what `readAncestry` lists); `evidence.hooks` = the host records the session-start hooks wrote
 * (what `readHostHooks` reads), each `{ host, session }`.
 */
describe("hostChat — host detection", () => {
  const CL = "c1c1c1c1-1111-2222-3333-444455556666";
  const CX = "019a0b0c-1111-7222-8333-444455556666";
  const OC = "ses_4f3a2b1c0d9e8f7a6b5c4d3e2f";
  const CU = "d4d4d4d4-1111-2222-3333-444455556666";
  const AG = "a9a9a9a9-1111-2222-3333-444455556666";
  /** Every host's chat-id variable set at once, as a nested launch can leave them. */
  const ALL = {
    CLAUDE_CODE_SESSION_ID: CL,
    CODEX_THREAD_ID: CX,
    OPENCODE_SESSION_ID: OC,
    CURSOR_CONVERSATION_ID: CU,
    ANTIGRAVITY_CONVERSATION_ID: AG,
  };
  const CLAUDE_APP = "/Applications/Claude.app/Contents/MacOS/claude";

  it("a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored", () => {
    const ancestry = ["/bin/zsh", "/opt/homebrew/bin/codex", "/bin/zsh", CLAUDE_APP];
    expect(
      hostChat({ CLAUDE_CODE_SESSION_ID: CL, CODEX_THREAD_ID: CX }, { ancestry, hooks: [] }),
    ).toEqual({ platform: "codex", id: CX });
    // Codex without its own variable: still codex, and the Claude id never becomes its chat.
    const bare = hostChat({ CLAUDE_CODE_SESSION_ID: CL }, { ancestry, hooks: [] });
    expect(bare).toEqual({ platform: "codex" });
    expect(JSON.stringify(bare)).not.toContain(CL);
  });

  it("a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id", () => {
    // `bkit cursor` / `bkit opencode` run from a Claude Code shell pass its environment on.
    const viaBkit = (host: string) => ["/bin/zsh", host, "node", "/bin/zsh", CLAUDE_APP];
    expect(
      hostChat(
        { CLAUDE_CODE_SESSION_ID: CL, CURSOR_CONVERSATION_ID: CU },
        { ancestry: viaBkit("/Applications/Cursor.app/Contents/MacOS/Cursor"), hooks: [] },
      ),
    ).toEqual({ platform: "cursor", id: CU });
    expect(
      hostChat(
        { CLAUDE_CODE_SESSION_ID: CL, CURSOR_CONVERSATION_ID: CU },
        { ancestry: viaBkit("/usr/local/bin/cursor-agent"), hooks: [] },
      ),
    ).toEqual({ platform: "cursor", id: CU });
    expect(
      hostChat(
        { CLAUDE_CODE_SESSION_ID: CL, OPENCODE_SESSION_ID: OC },
        { ancestry: viaBkit("/opt/homebrew/bin/opencode"), hooks: [] },
      ),
    ).toEqual({ platform: "opencode", id: OC });
  });

  it("each host's chat id comes from its own variable", () => {
    const cases: Array<[string, { platform: string; id: string }]> = [
      [CLAUDE_APP, { platform: "claude-code", id: CL }],
      ["/opt/homebrew/bin/codex", { platform: "codex", id: CX }],
      ["/opt/homebrew/bin/opencode", { platform: "opencode", id: OC }],
      ["/Applications/Cursor.app/Contents/MacOS/Cursor", { platform: "cursor", id: CU }],
      [
        "/Applications/Antigravity.app/Contents/MacOS/Antigravity",
        { platform: "antigravity", id: AG },
      ],
      ["/usr/local/bin/agy", { platform: "antigravity", id: AG }],
    ];
    for (const [program, want] of cases)
      expect(hostChat(ALL, { ancestry: ["/bin/zsh", program], hooks: [] }), program).toEqual(want);
    // A malformed id is no chat; the host still stands.
    expect(
      hostChat(
        { ...ALL, CODEX_THREAD_ID: "../etc/passwd" },
        { ancestry: ["/opt/homebrew/bin/codex"], hooks: [] },
      ),
    ).toEqual({ platform: "codex" });
  });

  it("one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk", () => {
    const env = { CLAUDE_CODE_SESSION_ID: CL, CODEX_THREAD_ID: CX };
    // The walk alone would say claude-code; the Codex hook confirmed this Codex chat.
    expect(
      hostChat(env, {
        ancestry: ["/bin/zsh", CLAUDE_APP],
        hooks: [{ host: "codex", session: CX }],
      }),
    ).toEqual({ platform: "codex", id: CX });
    // Both variables confirmed: the hooks cannot decide, so the nearest host process does.
    expect(
      hostChat(env, {
        ancestry: ["/bin/zsh", CLAUDE_APP],
        hooks: [
          { host: "codex", session: CX },
          { host: "claude-code", session: CL },
        ],
      }),
    ).toEqual({ platform: "claude-code", id: CL });
    expect(
      hostChat(env, {
        ancestry: ["/bin/zsh", "/opt/homebrew/bin/codex", CLAUDE_APP],
        hooks: [
          { host: "codex", session: CX },
          { host: "claude-code", session: CL },
        ],
      }),
    ).toEqual({ platform: "codex", id: CX });
  });

  it("a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record", () => {
    // The outer Claude Code chat's hook record always exists; the inner Codex wrote none.
    expect(
      hostChat(
        { CLAUDE_CODE_SESSION_ID: CL, CODEX_THREAD_ID: CX },
        {
          ancestry: ["/bin/zsh", "/opt/homebrew/bin/codex", "/bin/zsh", CLAUDE_APP],
          hooks: [{ host: "claude-code", session: CL }],
        },
      ),
    ).toEqual({ platform: "codex", id: CX });
  });

  it("a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists", () => {
    expect(
      hostChat(
        { CLAUDE_CODE_SESSION_ID: CL, CURSOR_CONVERSATION_ID: CU },
        {
          ancestry: ["/bin/zsh", "/usr/local/bin/cursor-agent", "node", "/bin/zsh", CLAUDE_APP],
          hooks: [{ host: "claude-code", session: CL }],
        },
      ),
    ).toEqual({ platform: "cursor", id: CU });
  });

  it("no hook record, no host program and no variable gives platform unknown", () => {
    const none = hostChat({}, { ancestry: ["/bin/sh", "/bin/zsh", "/sbin/launchd"], hooks: [] });
    expect(none).toEqual({ platform: "unknown" });
    expect(none).not.toHaveProperty("id");
    expect(hostChat({}, { ancestry: [], hooks: [] })).toEqual({ platform: "unknown" });
    // A hook record with no matching variable confirms nothing.
    expect(
      hostChat({}, { ancestry: ["/bin/zsh"], hooks: [{ host: "codex", session: CX }] }),
    ).toEqual({ platform: "unknown" });
  });

  it("a hook record confirms only the chat-id variable of the host and id it names", () => {
    // The state dir the session-start hooks write: one `<session id>.json` per session.
    const dir = tmp();
    const record = (id: string, body: Record<string, unknown>) =>
      fs.writeFileSync(path.join(dir, `${id}.json`), JSON.stringify(body));
    record(CX, { at: T0, host: "cursor" }); // names Codex's id under another host
    record(CL, { at: T0 }); // an advisory-only file: no host
    record(OC, { at: T0, host: "opencode" });
    fs.writeFileSync(path.join(dir, "no-session.json"), JSON.stringify({ at: T0, host: "codex" }));
    fs.writeFileSync(path.join(dir, `${AG}.json`), "{not json");

    const hooks = readHostHooks(dir);
    expect(hooks).toContainEqual({ host: "cursor", session: CX });
    expect(hooks).toContainEqual({ host: "opencode", session: OC });
    expect(hooks.some((h) => h.session === CL)).toBe(false);
    expect(hooks.some((h) => h.session === AG)).toBe(false);

    const walk = ["/bin/zsh", CLAUDE_APP];
    // The cursor record names CX, but CX is the Codex variable's id: it confirms nothing.
    expect(
      hostChat({ CLAUDE_CODE_SESSION_ID: CL, CODEX_THREAD_ID: CX }, { ancestry: walk, hooks }),
    ).toEqual({ platform: "claude-code", id: CL });
    // The opencode record names OPENCODE_SESSION_ID's id: it confirms that variable.
    expect(
      hostChat({ CLAUDE_CODE_SESSION_ID: CL, OPENCODE_SESSION_ID: OC }, { ancestry: walk, hooks }),
    ).toEqual({ platform: "opencode", id: OC });
    // A missing state dir reads as no records.
    expect(readHostHooks(path.join(dir, "missing"))).toEqual([]);
  });

  it("readHostHooks reads no record from a state dir other users can write, or one reached through a symbolic link", () => {
    const dir = tmp();
    fs.writeFileSync(path.join(dir, `${CX}.json`), JSON.stringify({ at: T0, host: "codex" }));
    expect(readHostHooks(dir)).toEqual([{ host: "codex", session: CX }]);
    const lines: string[] = [];
    const link = path.join(tmp(), "state");
    fs.symlinkSync(dir, link);
    expect(readHostHooks(link, (m) => lines.push(m))).toEqual([]);
    fs.chmodSync(dir, 0o777);
    expect(readHostHooks(dir, (m) => lines.push(m))).toEqual([]);
    expect(lines).toEqual([
      "[bkit-telemetry] host records not read: the state dir is not private to this user",
      "[bkit-telemetry] host records not read: the state dir is not private to this user",
    ]);
  });

  it("readHostHooks skips a record file that is a symbolic link and still reads the others", () => {
    const dir = tmp();
    const elsewhere = path.join(tmp(), "record.json");
    fs.writeFileSync(elsewhere, JSON.stringify({ at: T0, host: "codex" }));
    fs.symlinkSync(elsewhere, path.join(dir, `${CX}.json`));
    fs.writeFileSync(path.join(dir, `${OC}.json`), JSON.stringify({ at: T0, host: "opencode" }));
    expect(readHostHooks(dir)).toEqual([{ host: "opencode", session: OC }]);
  });

  it("readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others", () => {
    const dir = tmp();
    expect(spawnSync("mkfifo", [path.join(dir, `${CX}.json`)]).status).toBe(0);
    fs.writeFileSync(path.join(dir, `${OC}.json`), JSON.stringify({ at: T0, host: "opencode" }));
    // A child process, so a read that blocks on the FIFO ends at the timeout, not the worker.
    // The CLI entry loads first, so the engine's modules initialise in their usual order.
    const engine = path.join(process.cwd(), ".bkit/core/engine");
    const script = [
      `await import(${JSON.stringify(path.join(engine, "cli.ts"))});`,
      `const { readHostHooks } = await import(${JSON.stringify(path.join(engine, "commands/workflow/run-facts.ts"))});`,
      "process.stdout.write(JSON.stringify(readHostHooks(process.env.BKIT_STATE_DIR)));",
    ].join("\n");
    const run = spawnSync(
      process.execPath,
      ["--import", "tsx", "--input-type=module", "-e", script],
      {
        cwd: process.cwd(),
        encoding: "utf-8",
        timeout: localLimit(5_000),
        env: { ...process.env, BKIT_STATE_DIR: dir },
      },
    );
    expect(run.error, run.stderr).toBeUndefined();
    expect(run.status, run.stderr).toBe(0);
    expect(JSON.parse(run.stdout)).toEqual([{ host: "opencode", session: OC }]);
  });
});

// ---------------------------------------------------------------------------
// modelsBlock — host, model and effort of the run's main chat and each subagent prompt
// ---------------------------------------------------------------------------

/**
 * `modelsBlock({ rows, startMs, endMs, chat?, root, home, repo?, issue? })`: `rows` = the run's
 * status rows (`runStatusRows`), `chat` = the closing chat (`hostChat`), `root` = the checkout
 * whose installed agent files `configuredModel` reads, `home` = where `shared/chats.ts` lists
 * chats, `repo` / `issue` = what a chat must name to be linked by time (`matched`).
 */
describe("modelsBlock", TIMEOUT, () => {
  const MT0 = Date.parse("2026-10-24T10:00:00.000Z");
  const mAt = (min: number) => new Date(MT0 + min * 60_000).toISOString();
  const mMs = (min: number) => MT0 + min * 60_000;
  const SID = "5e5e5e5e-1111-2222-3333-444455556666";
  /** The build run's status rows as the close reads them: its start, then one session row per chat. */
  const runRows = (...sessions: Array<[string, string]>) => {
    const file = path.join(tmp(), "status.jsonl");
    const written = [
      { type: "workflow-started", workflow: "build", at: mAt(0) },
      ...sessions.map(([platform, id], i) => ({
        type: "session",
        workflow: "build",
        at: mAt(0.1 + i * 0.01),
        platform,
        session: chatFingerprint(platform, id),
      })),
    ];
    fs.writeFileSync(file, written.map((r) => JSON.stringify(r) + "\n").join(""));
    return runStatusRows(readStatusEvents(file), "build", mAt(0));
  };
  const line = (o: unknown) => JSON.stringify(o) + "\n";
  const assistant = (
    min: number,
    id: string,
    model: string,
    effort: string | undefined,
    content: unknown[] = [{ type: "text", text: "ok" }],
  ) =>
    line({
      type: "assistant",
      timestamp: mAt(min),
      ...(effort === undefined ? {} : { effort }),
      message: {
        id,
        model,
        usage: { input_tokens: 1, cache_read_input_tokens: 1, output_tokens: 1 },
        content,
      },
    });
  const user = (min: number, text: string, cwd: string) =>
    line({ type: "user", timestamp: mAt(min), cwd, message: { role: "user", content: text } });
  const agentCall = (id: string, subagentType: string | undefined) => ({
    type: "tool_use",
    id,
    name: "Agent",
    input: {
      description: "run a step",
      prompt: "Follow your agent file.",
      ...(subagentType === undefined ? {} : { subagent_type: subagentType }),
    },
  });
  /** A Claude Code chat `sid` under `home`, with its subagents (name, agent type, body). */
  function claudeChat(
    home: string,
    sid: string,
    main: string,
    subs: Array<{ name: string; type?: string; body: string }> = [],
  ) {
    const proj = path.join(home, ".claude", "projects", "-repo");
    fs.mkdirSync(path.join(proj, sid, "subagents"), { recursive: true });
    fs.writeFileSync(path.join(proj, `${sid}.jsonl`), main);
    for (const s of subs) {
      fs.writeFileSync(path.join(proj, sid, "subagents", `${s.name}.jsonl`), s.body);
      if (s.type !== undefined)
        fs.writeFileSync(
          path.join(proj, sid, "subagents", `${s.name}.meta.json`),
          JSON.stringify({ agentType: s.type }),
        );
    }
  }
  const entry = (
    role: "main" | "subagent",
    host: string,
    model: string | null,
    effort: string | null,
    agent: string | null,
    source: "read" | "matched" | "configured",
  ) => ({ role, host, model, effort, agent, source });

  it("modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read", () => {
    const home = tmp();
    const root = tmp();
    claudeChat(
      home,
      SID,
      user(0.5, "/bkit-build 12", "/repo") +
        // Before the run: never counted.
        assistant(-30, "m0", "claude-haiku-5-5", "low") +
        assistant(1, "m1", "claude-opus-5-5", "high") +
        assistant(2, "m2", "claude-sonnet-5-5", "low") +
        assistant(3, "m3", "claude-opus-5-5", "high"),
      [
        {
          name: "agent-a",
          type: "bkit-build-plan-tests",
          body: assistant(4, "a1", "claude-sonnet-5-5", "medium"),
        },
        {
          name: "agent-b",
          type: "bkit-build-plan-verify",
          body: assistant(5, "b1", "claude-opus-5-5", "high"),
        },
        // No meta file: the host names no agent.
        { name: "agent-c", body: assistant(6, "c1", "claude-haiku-5-5", undefined) },
        // Ran before the run: no entry.
        { name: "agent-d", type: "bkit-plan-tasks", body: assistant(-20, "d1", "x", "low") },
      ],
    );
    const models = modelsBlock({
      rows: runRows(["claude-code", SID]),
      startMs: mMs(0),
      endMs: mMs(60),
      root,
      home,
    });
    expect(models).toHaveLength(4);
    expect(models).toEqual(
      expect.arrayContaining([
        entry("main", "claude-code", "claude-opus-5-5", "high", null, "read"),
        entry(
          "subagent",
          "claude-code",
          "claude-sonnet-5-5",
          "medium",
          "bkit-build-plan-tests",
          "read",
        ),
        entry(
          "subagent",
          "claude-code",
          "claude-opus-5-5",
          "high",
          "bkit-build-plan-verify",
          "read",
        ),
        entry("subagent", "claude-code", "claude-haiku-5-5", null, null, "read"),
      ]),
    );
    expect(models.filter((m) => m.role === "main")).toHaveLength(1);
    // No raw chat id lands in the block.
    expect(JSON.stringify(models)).not.toContain(SID);
  });

  it("a chat found only by repo, issue and time is marked matched", () => {
    const home = tmp();
    const repoDir = tmp();
    git(repoDir, "init", "-q");
    git(repoDir, "remote", "add", "origin", "git@github.com:acme/widget.git");
    const OTHER = "6f6f6f6f-1111-2222-3333-444455556666";
    // Named by the run's session row: read.
    claudeChat(
      home,
      SID,
      user(0.5, "hello", repoDir) + assistant(1, "m1", "claude-opus-5-5", "high"),
    );
    // Named by nothing, but started /bkit-build 12 in acme/widget inside the run: matched.
    claudeChat(
      home,
      OTHER,
      user(
        2,
        "<command-name>/bkit-build</command-name>\n<command-args>12</command-args>",
        repoDir,
      ) + assistant(3, "o1", "claude-sonnet-5-5", "medium"),
      [
        {
          name: "agent-a",
          type: "bkit-build-plan-tests",
          body: assistant(4, "oa1", "claude-sonnet-5-5", "low"),
        },
      ],
    );
    const models = modelsBlock({
      rows: runRows(["claude-code", SID]),
      startMs: mMs(0),
      endMs: mMs(60),
      root: tmp(),
      home,
      repo: "acme/widget",
      issue: 12,
    });
    expect(models).toEqual(
      expect.arrayContaining([
        entry("main", "claude-code", "claude-opus-5-5", "high", null, "read"),
        entry("main", "claude-code", "claude-sonnet-5-5", "medium", null, "matched"),
        entry(
          "subagent",
          "claude-code",
          "claude-sonnet-5-5",
          "low",
          "bkit-build-plan-tests",
          "matched",
        ),
      ]),
    );
    expect(models).toHaveLength(3);
    // Without the repo and issue, the unnamed chat is not the run's.
    const named = modelsBlock({
      rows: runRows(["claude-code", SID]),
      startMs: mMs(0),
      endMs: mMs(60),
      root: tmp(),
      home,
    });
    expect(named).toEqual([entry("main", "claude-code", "claude-opus-5-5", "high", null, "read")]);
  });

  it("a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build", () => {
    const home = tmp();
    const repoDir = tmp();
    git(repoDir, "init", "-q");
    git(repoDir, "remote", "add", "origin", "git@github.com:acme/widget.git");
    const OTHER = "7a7a7a7a-1111-2222-3333-444455556666";
    claudeChat(
      home,
      SID,
      user(0.5, "hello", repoDir) + assistant(1, "m1", "claude-opus-5-5", "high"),
    );
    // Ran /bkit-plan 12 two hours before the build, then got one more reply during it.
    claudeChat(
      home,
      OTHER,
      user(-120, "/bkit-plan 12", repoDir) + assistant(5, "o1", "claude-sonnet-5-5", "medium"),
    );
    const models = modelsBlock({
      rows: runRows(["claude-code", SID]),
      startMs: mMs(0),
      endMs: mMs(60),
      root: tmp(),
      home,
      repo: "acme/widget",
      issue: 12,
    });
    expect(models.filter((m) => m.source === "matched")).toEqual([]);
    expect(models).toEqual([entry("main", "claude-code", "claude-opus-5-5", "high", null, "read")]);
  });

  it("a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not", () => {
    const home = tmp();
    const root = tmp();
    write(
      root,
      ".claude/agents/bkit-build-plan-tests.md",
      "---\nname: bkit-build-plan-tests\ndescription: Writes planned tests.\neffort: medium\nmodel: claude-sonnet-5-5\n---\n\nBody.\n",
    );
    write(
      root,
      ".claude/agents/bkit-build-plan-verify.md",
      "---\nname: bkit-build-plan-verify\ndescription: Verifies.\neffort: high\nmodel: claude-opus-5-5\n---\n\nBody.\n",
    );
    claudeChat(
      home,
      SID,
      user(0.5, "/bkit-build 12", "/repo") +
        assistant(1, "m1", "claude-opus-5-5", "high", [
          agentCall("t1", "bkit-build-plan-tests"),
          agentCall("t2", "bkit-build-plan-verify"),
          // No agent named: nothing can say what it ran.
          agentCall("t3", undefined),
        ]),
      // Only the verify subagent's chat is on disk.
      [
        {
          name: "agent-v",
          type: "bkit-build-plan-verify",
          body: assistant(2, "v1", "claude-opus-5-5", "xhigh"),
        },
      ],
    );
    const models = modelsBlock({
      rows: runRows(["claude-code", SID]),
      startMs: mMs(0),
      endMs: mMs(60),
      root,
      home,
    });
    expect(models).toEqual(
      expect.arrayContaining([
        entry("main", "claude-code", "claude-opus-5-5", "high", null, "read"),
        entry(
          "subagent",
          "claude-code",
          "claude-opus-5-5",
          "xhigh",
          "bkit-build-plan-verify",
          "read",
        ),
        entry(
          "subagent",
          "claude-code",
          "claude-sonnet-5-5",
          "medium",
          "bkit-build-plan-tests",
          "configured",
        ),
      ]),
    );
    expect(models).toHaveLength(3);
    // The verify call's chat was read, so it gets no configured entry of its own.
    expect(models.filter((m) => m.source === "configured")).toHaveLength(1);
  });

  it("modelsBlock records no agent name from a Task call that is not a plain agent identifier or names no installed agent file, and logs each one dropped without its value", () => {
    const home = tmp();
    const root = tmp();
    write(
      root,
      ".claude/agents/bkit-build-plan-tests.md",
      "---\nname: bkit-build-plan-tests\ndescription: Writes planned tests.\neffort: medium\nmodel: claude-sonnet-5-5\n---\n\nBody.\n",
    );
    // Fake token shapes, built so no scanner reads them as real ones.
    const ghShaped = ["ghp", "Q".repeat(36)].join("_");
    const skShaped = ["sk", "proj", "Q".repeat(40)].join("-");
    const long = `${"x".repeat(5000)}\nline two\u001b[31m`;
    const escape = "bkit\u001b]0;title\u0007";
    claudeChat(
      home,
      SID,
      user(0.5, "/bkit-build 12", "/repo") +
        assistant(1, "m1", "claude-opus-5-5\u001b[2J", "high", [
          agentCall("t1", "bkit-build-plan-tests"),
          agentCall("t2", long),
          agentCall("t3", escape),
          agentCall("t4", ghShaped),
          agentCall("t5", skShaped),
        ]),
      // A subagent chat whose host file names an agent with an escape code.
      [
        {
          name: "agent-e",
          type: "named\u001b[31m",
          body: assistant(2, "e1", "claude-haiku-5-5", "low"),
        },
      ],
    );
    const logged: string[] = [];
    const models = modelsBlock({
      rows: runRows(["claude-code", SID]),
      startMs: mMs(0),
      endMs: mMs(60),
      root,
      home,
      log: (m) => logged.push(m),
    });
    expect(models).toEqual([
      entry("main", "claude-code", null, "high", null, "read"),
      entry("subagent", "claude-code", "claude-haiku-5-5", "low", null, "read"),
      entry(
        "subagent",
        "claude-code",
        "claude-sonnet-5-5",
        "medium",
        "bkit-build-plan-tests",
        "configured",
      ),
      entry("subagent", "claude-code", null, null, null, "configured"),
      entry("subagent", "claude-code", null, null, null, "configured"),
      entry("subagent", "claude-code", null, null, null, "configured"),
      entry("subagent", "claude-code", null, null, null, "configured"),
    ]);
    const written = JSON.stringify(models);
    for (const value of [ghShaped, skShaped, "xxxxxxxxxx", "\u001b"]) {
      expect(written).not.toContain(JSON.stringify(value).slice(1, -1));
    }
    // The two token shapes fit the name pattern and name no installed agent file: dropped silently.
    expect(logged.filter((m) => m.includes("agent dropped from outcome.models"))).toHaveLength(3);
    expect(logged.filter((m) => m.includes("model dropped from outcome.models"))).toHaveLength(1);
    for (const m of logged) {
      expect(m.startsWith("[bkit-telemetry] claude-code ")).toBe(true);
      for (const value of [ghShaped, skShaped, "xxxxxxxxxx", "\u001b"]) {
        expect(m).not.toContain(value);
      }
    }
  });

  // Antigravity conversations: SQLite databases holding protobuf, as `shared/chats.ts` reads them.
  const varint = (n: number) => {
    const out: number[] = [];
    do {
      let b = n % 128;
      n = Math.floor(n / 128);
      if (n) b |= 128;
      out.push(b);
    } while (n);
    return Buffer.from(out);
  };
  type Field = [number, number | string | Buffer];
  const pb = (...fields: Field[]): Buffer =>
    Buffer.concat(
      fields.map(([f, v]) => {
        if (typeof v === "number") return Buffer.concat([varint(f * 8), varint(v)]);
        const b = Buffer.isBuffer(v) ? v : Buffer.from(String(v));
        return Buffer.concat([varint(f * 8 + 2), varint(b.length), b]);
      }),
    );
  const pbTime = (t: number): Buffer => pb([1, Math.floor(t / 1000)], [2, (t % 1000) * 1e6]);
  /** One conversation `<home>/.gemini/antigravity/conversations/<id>.db`, one model call at minute 2. */
  function agyConversation(
    home: string,
    id: string,
    o: {
      model: string;
      label?: string;
      spawner?: string;
      brief?: string;
      /** Model calls written with field 2 packed, as current Antigravity builds do; replaces the one default call. */
      packedCalls?: Array<{ model: string; label?: string; min: number }>;
    },
  ) {
    const file = path.join(home, ".gemini", "antigravity", "conversations", `${id}.db`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const db = new DatabaseSync(file);
    db.exec(`create table steps (idx integer primary key, step_type integer, status integer, has_subtrajectory numeric, metadata blob,
        error_details blob, permissions blob, task_details blob, render_info blob, step_payload blob, step_format integer);
      create table gen_metadata (idx integer primary key, data blob, size integer);
      create table trajectory_metadata_blob (id text primary key, data blob)`);
    db.prepare("insert into trajectory_metadata_blob values ('main', ?)").run(
      pb([2, pbTime(mMs(0.5))], [6, id]),
    );
    const step = db.prepare(
      "insert into steps (idx, step_type, status, metadata, step_payload) values (?, ?, 3, ?, ?)",
    );
    step.run(0, 14, pb([1, pbTime(mMs(1))]), pb([19, pb([2, "go"])]));
    const briefPay =
      o.spawner === undefined
        ? pb([19, pb([2, "hi"])])
        : pb([114, pb([4, pb([3, o.spawner], [4, o.brief ?? ""])])]);
    step.run(1, o.spawner === undefined ? 14 : 101, pb([1, pbTime(mMs(1.5))]), briefPay);
    step.run(2, 15, pb([1, pbTime(mMs(2))]), pb([20, pb([3, "done"])]));
    if (o.packedCalls !== undefined) {
      const gen = db.prepare("insert into gen_metadata values (?, ?, 0)");
      o.packedCalls.forEach((c, i) => {
        step.run(3 + i, 15, pb([1, pbTime(mMs(c.min))]), pb([20, pb([3, "done"])]));
        const fields: Field[] = [
          [19, c.model],
          ...(c.label === undefined ? [] : ([[21, c.label]] as Field[])),
          [4, pb([2, 100], [3, 10], [5, 50])],
        ];
        // One packed run holding the step index twice: the call takes that step's time.
        gen.run(i, pb([1, pb(...fields)], [2, Buffer.from([3 + i, 3 + i])]));
      });
      db.close();
      return;
    }
    const inner: Field[] = [
      [19, o.model],
      ...(o.label === undefined ? [] : ([[21, o.label]] as Field[])),
      [4, pb([2, 100], [3, 10], [5, 50])],
      [2, 2],
    ];
    db.prepare("insert into gen_metadata values (0, ?, 0)").run(pb([1, pb(...inner)], [2, 2]));
    db.close();
  }
  const agentPath = (name: string) => `.agents/plugins/bkit/agents/${name}.md`;

  it("Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty", () => {
    const home = tmp();
    const MAIN = "a0a0a0a0-1111-2222-3333-444455556666";
    agyConversation(home, MAIN, { model: "gemini-3.5-pro", label: "Gemini 3.5 Pro (High)" });
    agyConversation(home, "a1a1a1a1-1111-2222-3333-444455556666", {
      model: "gemini-3.5-flash-medium",
      spawner: MAIN,
      brief: `Read and follow ${agentPath("bkit-build-plan-tests")}.`,
    });
    agyConversation(home, "a2a2a2a2-1111-2222-3333-444455556666", {
      model: "gemini-3.5-flash-low",
      spawner: MAIN,
      brief: "Summarise the diff.",
    });
    agyConversation(home, "a3a3a3a3-1111-2222-3333-444455556666", {
      model: "gemini-3.5-pro",
      label: "Gemini 3.5 Pro (Medium)",
      spawner: MAIN,
      brief: `Read ${agentPath("bkit-build-plan-tests")} and ${agentPath("bkit-build-plan-verify")}.`,
    });
    const models = modelsBlock({
      rows: runRows(["antigravity", MAIN]),
      startMs: mMs(0),
      endMs: mMs(60),
      root: tmp(),
      home,
    });
    expect(models).toEqual(
      expect.arrayContaining([
        entry("main", "antigravity", "gemini-3.5-pro", "high", null, "read"),
        entry(
          "subagent",
          "antigravity",
          "gemini-3.5-flash",
          "medium",
          "bkit-build-plan-tests",
          "read",
        ),
        entry("subagent", "antigravity", "gemini-3.5-flash", "low", null, "read"),
        entry("subagent", "antigravity", "gemini-3.5-pro", "medium", null, "read"),
      ]),
    );
    expect(models).toHaveLength(4);

    // A main conversation whose database and transcript cannot be read: the host is still
    // known from the run's session row; model and effort stay empty.
    const badHome = tmp();
    const BAD = "b0b0b0b0-1111-2222-3333-444455556666";
    write(badHome, `.gemini/antigravity/conversations/${BAD}.db`, "this is not a database");
    const unread = modelsBlock({
      rows: runRows(["antigravity", BAD]),
      startMs: mMs(0),
      endMs: mMs(60),
      root: tmp(),
      home: badHome,
    });
    expect(unread).toEqual([entry("main", "antigravity", null, null, null, "read")]);
  });

  it("modelsBlock leaves out a packed Antigravity call timed outside the run", () => {
    const home = tmp();
    const MAIN = "a9a9a9a9-1111-2222-3333-444455556666";
    // Two flash calls before the run started, one pro call inside it. The chat's span overlaps
    // the run, so counting by the chat's span would count all three and pick flash.
    agyConversation(home, MAIN, {
      model: "gemini-3.5-flash",
      packedCalls: [
        { model: "gemini-3.5-flash", label: "Gemini 3.5 Flash (Low)", min: -30 },
        { model: "gemini-3.5-flash", label: "Gemini 3.5 Flash (Low)", min: -20 },
        { model: "gemini-3.5-pro", label: "Gemini 3.5 Pro (High)", min: 5 },
      ],
    });
    const models = modelsBlock({
      rows: runRows(["antigravity", MAIN]),
      startMs: mMs(0),
      endMs: mMs(60),
      root: tmp(),
      home,
    });
    expect(models).toEqual([entry("main", "antigravity", "gemini-3.5-pro", "high", null, "read")]);
  });

  it("modelsBlock forwards antigravityDir into listChatsSync and skips home/.gemini/antigravity/conversations", () => {
    const home = tmp();
    const agyOverrideParent = tmp();
    const MAIN = "a8a8a8a8-1111-2222-3333-444455556666";
    agyConversation(home, MAIN, {
      model: "gemini-3.5-flash",
      packedCalls: [{ model: "gemini-3.5-flash", label: "Gemini 3.5 Flash (Low)", min: 5 }],
    });
    agyConversation(agyOverrideParent, MAIN, {
      model: "gemini-3.5-pro",
      packedCalls: [{ model: "gemini-3.5-pro", label: "Gemini 3.5 Pro (High)", min: 5 }],
    });
    const isolatedAgy = path.join(agyOverrideParent, ".gemini", "antigravity");
    const hostDb = path.join(home, ".gemini", "antigravity", "conversations", `${MAIN}.db`);
    const privateTmp = tmp();
    vi.stubEnv("TMPDIR", privateTmp);
    const copySpy = vi.spyOn(fs, "copyFileSync");
    const logs: string[] = [];
    let copiedSources: string[] = [];
    let models: ReturnType<typeof modelsBlock>;
    try {
      models = modelsBlock({
        rows: runRows(["antigravity", MAIN]),
        startMs: mMs(0),
        endMs: mMs(60),
        root: tmp(),
        home,
        antigravityDir: isolatedAgy,
        log: (m) => logs.push(m),
      });
      copiedSources = copySpy.mock.calls.map(([src]) => String(src));
    } finally {
      copySpy.mockRestore();
      vi.unstubAllEnvs();
    }
    expect(logs).toEqual([]);
    expect(copiedSources).not.toContain(hostDb);
    expect(fs.readdirSync(privateTmp).filter((name) => name.startsWith("bkit-chats-db-"))).toEqual(
      [],
    );
    expect(models).toEqual([entry("main", "antigravity", "gemini-3.5-pro", "high", null, "read")]);
  });

  it("modelsBlock forwards opencodeDb into listChatsSync and skips home/.local/share/opencode/opencode.db", () => {
    const home = tmp();
    const SES = "ses_forward_1";
    const seedOpencode = (dbFile: string, modelId: string, variant: string) => {
      fs.mkdirSync(path.dirname(dbFile), { recursive: true });
      const db = new DatabaseSync(dbFile);
      db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
        version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
        create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
        time_updated integer, data text)`);
      db.prepare(
        "insert into session_v2 values (?, 'p', null, '/tmp/repo', 't', '2.1.2', 'build', ?, ?, ?, 'succeeded')",
      ).run(SES, mMs(0), mMs(10), mMs(10));
      db.prepare("insert into session_message values ('msg_1', ?, 'assistant', 1, ?, ?, ?)").run(
        SES,
        mMs(5),
        mMs(5),
        JSON.stringify({
          id: "msg_1",
          agent: "build",
          model: { id: modelId, providerID: "openrouter", variant },
          tokens: { input: 100, output: 50, reasoning: 0, cache: { read: 0, write: 0 } },
          content: [],
        }),
      );
      db.close();
    };
    const hostOpencodeDb = path.join(home, ".local", "share", "opencode", "opencode.db");
    const overrideDb = path.join(tmp(), "override-opencode.db");
    seedOpencode(hostOpencodeDb, "anthropic/claude-sonnet-4", "low");
    seedOpencode(overrideDb, "anthropic/claude-opus-5.5", "high");
    const privateTmp = tmp();
    vi.stubEnv("TMPDIR", privateTmp);
    const copySpy = vi.spyOn(fs, "copyFileSync");
    const logs: string[] = [];
    let copiedSources: string[] = [];
    let models: ReturnType<typeof modelsBlock>;
    try {
      models = modelsBlock({
        rows: runRows(["opencode", SES]),
        startMs: mMs(0),
        endMs: mMs(60),
        root: tmp(),
        home,
        opencodeDb: overrideDb,
        log: (m) => logs.push(m),
      });
      copiedSources = copySpy.mock.calls.map(([src]) => String(src));
    } finally {
      copySpy.mockRestore();
      vi.unstubAllEnvs();
    }
    expect(logs).toEqual([]);
    expect(copiedSources).not.toContain(hostOpencodeDb);
    expect(fs.readdirSync(privateTmp).filter((name) => name.startsWith("bkit-chats-db-"))).toEqual(
      [],
    );
    expect(models).toEqual([
      entry("main", "opencode", "anthropic/claude-opus-5.5", "high", null, "read"),
    ]);
  });

  it("an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort", () => {
    const home = tmp();
    claudeChat(
      home,
      SID,
      user(0.5, "/bkit-build 12", "/repo") + assistant(1, "m1", "claude-opus-5-5", "high"),
    );
    // The Cursor CLI creates the file before its tables: zero bytes, no `meta`, no `blobs`.
    write(home, ".cursor/chats/h1/c1/store.db", "");
    const models = modelsBlock({
      rows: runRows(["claude-code", SID]),
      startMs: mMs(0),
      endMs: mMs(60),
      root: tmp(),
      home,
    });
    expect(models).toEqual([entry("main", "claude-code", "claude-opus-5-5", "high", null, "read")]);
  });

  it("a Cursor subagent transcript last written before the run gets no subagent entry", () => {
    const home = tmp();
    const P = "c0c0c0c0-1111-2222-3333-444455556666";
    const STALE = "c1c1c1c1-1111-2222-3333-444455556666";
    const LIVE = "c2c2c2c2-1111-2222-3333-444455556666";
    const dir = path.join(home, ".cursor", "projects", "Users-me-repo", "agent-transcripts", P);
    const transcript = (rel: string, ms: number) => {
      const file = path.join(dir, rel);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(
        file,
        line({ role: "user", message: { content: [{ type: "text", text: "go" }] } }) +
          line({ role: "assistant", message: { content: [{ type: "text", text: "ok" }] } }),
      );
      // A Cursor transcript holds no times: its mtime is its chat's only time.
      fs.utimesSync(file, ms / 1000, ms / 1000);
    };
    transcript(`${P}.jsonl`, mMs(10));
    // A subagent from an earlier run in the same composer: 30 minutes before this run.
    transcript(`subagents/${STALE}.jsonl`, mMs(-30));
    // A subagent this run spawned.
    transcript(`subagents/${LIVE}.jsonl`, mMs(5));
    const models = modelsBlock({
      rows: runRows(["cursor", P]),
      startMs: mMs(0),
      endMs: mMs(60),
      root: tmp(),
      home,
    });
    expect(models).toEqual(
      expect.arrayContaining([
        entry("main", "cursor", null, null, null, "read"),
        entry("subagent", "cursor", null, null, null, "read"),
      ]),
    );
    expect(models.filter((m) => m.role === "subagent")).toHaveLength(1);
    expect(models).toHaveLength(2);
  });

  it("a Claude Code run's models block copies no other host's chat database", () => {
    const home = tmp();
    const root = tmp();
    claudeChat(
      home,
      SID,
      user(0.5, "/bkit-build 12", "/repo") + assistant(1, "m1", "claude-opus-5-5", "high"),
    );
    // Another host's database on the same machine: the close must not open or copy it.
    const opencode = path.join(home, ".local", "share", "opencode", "opencode.db");
    fs.mkdirSync(path.dirname(opencode), { recursive: true });
    const db = new DatabaseSync(opencode);
    db.exec("create table session_v2 (id text primary key)");
    db.close();
    // `modelsBlock` must neither copy `opencode.db` nor leave any `bkit-chats-db-*` folder.
    const privateTmp = tmp();
    vi.stubEnv("TMPDIR", privateTmp);
    const copySpy = vi.spyOn(fs, "copyFileSync");
    let copiedSources: string[] = [];
    let models: ReturnType<typeof modelsBlock>;
    try {
      models = modelsBlock({
        rows: runRows(["claude-code", SID]),
        startMs: mMs(0),
        endMs: mMs(60),
        root,
        home,
      });
      copiedSources = copySpy.mock.calls.map(([src]) => String(src));
    } finally {
      copySpy.mockRestore();
      vi.unstubAllEnvs();
    }
    expect(copiedSources).not.toContain(opencode);
    expect(fs.readdirSync(privateTmp).filter((name) => name.startsWith("bkit-chats-db-"))).toEqual(
      [],
    );
    expect(models).toEqual([entry("main", "claude-code", "claude-opus-5-5", "high", null, "read")]);
  });

  it("a run naming no host copies no host's chat database at close", () => {
    const home = tmp();
    // An OpenCode database on the same machine: a run that names no host must not open or copy it.
    const opencode = path.join(home, ".local", "share", "opencode", "opencode.db");
    fs.mkdirSync(path.dirname(opencode), { recursive: true });
    const db = new DatabaseSync(opencode);
    db.exec("create table session_v2 (id text primary key)");
    db.close();
    // `modelsBlock` must neither copy `opencode.db` nor leave any `bkit-chats-db-*` folder.
    const privateTmp = tmp();
    vi.stubEnv("TMPDIR", privateTmp);
    const copySpy = vi.spyOn(fs, "copyFileSync");
    let copiedSources: string[] = [];
    try {
      modelsBlock({
        rows: runRows(["unknown", "d0d0d0d0-1111-2222-3333-444455556666"]),
        startMs: mMs(0),
        endMs: mMs(60),
        root: tmp(),
        home,
        repo: "acme/widget",
        issue: 12,
      });
      copiedSources = copySpy.mock.calls.map(([src]) => String(src));
    } finally {
      copySpy.mockRestore();
      vi.unstubAllEnvs();
    }
    expect(copiedSources).not.toContain(opencode);
    expect(fs.readdirSync(privateTmp).filter((name) => name.startsWith("bkit-chats-db-"))).toEqual(
      [],
    );
  });

  it("a run naming no host still reports its Codex chat as matched at close", () => {
    const home = tmp();
    const repoDir = tmp();
    git(repoDir, "init", "-q");
    git(repoDir, "remote", "add", "origin", "git@github.com:acme/widget.git");
    const CODEX = "0199a1b2-0000-7000-8000-0000000000aa";
    const ev = (min: number, type: string, payload: unknown) =>
      line({ timestamp: mAt(min), type, payload });
    // Named by nothing, but started $bkit-build 12 in acme/widget inside the run: matched.
    write(
      home,
      ".codex/sessions/2026/10/24/rollout-2026-10-24T10-00-00-codex.jsonl",
      ev(0.5, "session_meta", { id: CODEX, cwd: repoDir, cli_version: "0.146.0", source: "cli" }) +
        ev(0.5, "turn_context", {
          turn_id: "t1",
          cwd: repoDir,
          model: "gpt-5.5-codex",
          effort: "high",
        }) +
        ev(1, "event_msg", { type: "user_message", message: "$bkit-build 12" }) +
        ev(2, "event_msg", {
          type: "token_count",
          info: {
            total_token_usage: { total_tokens: 1100 },
            last_token_usage: {
              input_tokens: 1000,
              cached_input_tokens: 500,
              output_tokens: 100,
              total_tokens: 1100,
            },
          },
        }),
    );
    const models = modelsBlock({
      rows: runRows(["unknown", "d1d1d1d1-1111-2222-3333-444455556666"]),
      startMs: mMs(0),
      endMs: mMs(60),
      root: tmp(),
      home,
      repo: "acme/widget",
      issue: 12,
      workflow: "build",
    });
    expect(models).toEqual([entry("main", "codex", "gpt-5.5-codex", "high", null, "matched")]);
  });

  it("build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS", () => {
    const started: StatusEvent = {
      type: "workflow-started",
      workflow: "build",
      at: "2026-10-01T00:00:00Z",
    };
    const uncheckedHigh: StatusEvent = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      status: "DONE",
      parentSha: "",
      artifacts: [],
      attempt: 1,
      round: 1,
      verdict: "PASS",
      failures: 0,
      at: "2026-10-01T00:01:00Z",
      challengeFindings: [
        {
          id: "C1-1",
          key: "src/h.ts:10|HIGH|Possible high finding",
          severity: "HIGH",
          location: "src/h.ts:10",
          title: "Possible high finding",
          goal: "in",
          confidence: "possible",
          confidenceMarked: true,
        },
      ],
    };
    expect(buildBlock([started, uncheckedHigh], [], []).challenge?.verdict).toBe("CONCERNS");

    const unsettledCrit: StatusEvent = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      status: "DONE",
      parentSha: "",
      artifacts: [],
      attempt: 1,
      round: 1,
      verdict: "PASS",
      failures: 0,
      at: "2026-10-01T00:01:00Z",
      challengeFindings: [
        {
          id: "C1-1",
          key: "src/c.ts:5|CRITICAL|Possible critical finding",
          severity: "CRITICAL",
          location: "src/c.ts:5",
          title: "Possible critical finding",
          goal: "in",
          confidence: "possible",
          confidenceMarked: true,
        },
      ],
    };
    const unsettledCheck: StatusEvent = {
      type: "finding-check",
      workflow: "build",
      at: "2026-10-01T00:02:00Z",
      id: "C1-1",
      key: "src/c.ts:5|CRITICAL|Possible critical finding",
      step: "build-challenge",
      round: 1,
      attempt: 1,
      result: "unsettled",
      basis: "ran",
      why: "inconclusive",
      evidence: { run: "pnpm test", files: ["src/c.ts"] },
      sha: "",
    };
    expect(buildBlock([started, unsettledCrit, unsettledCheck], [], []).challenge?.verdict).toBe(
      "FAIL",
    );
  });

  it("build challenge verdict in run-facts folds unsettled round-1 HIGH finding when round 2 finishes PASS with empty findings", () => {
    const started: StatusEvent = {
      type: "workflow-started",
      workflow: "build",
      at: "2026-10-01T00:00:00Z",
    };
    const round1Done: StatusEvent = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      status: "DONE",
      parentSha: "",
      artifacts: [],
      attempt: 1,
      round: 1,
      verdict: "CONCERNS",
      failures: 1,
      at: "2026-10-01T00:01:00Z",
      challengeFindings: [
        {
          id: "C1-1",
          key: "src/h.ts:10|HIGH|Unsettled round-1 high finding",
          severity: "HIGH",
          location: "src/h.ts:10",
          title: "Unsettled round-1 high finding",
          goal: "in",
          confidence: "possible",
          confidenceMarked: true,
        },
      ],
    };
    const round1Check: StatusEvent = {
      type: "finding-check",
      workflow: "build",
      at: "2026-10-01T00:02:00Z",
      id: "C1-1",
      key: "src/h.ts:10|HIGH|Unsettled round-1 high finding",
      step: "build-challenge",
      round: 1,
      attempt: 1,
      result: "unsettled",
      basis: "ran",
      why: "could not reproduce in round 1",
      evidence: { run: "pnpm test", files: ["src/h.ts"] },
      sha: "",
    };
    const round2Done: StatusEvent = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      status: "DONE",
      parentSha: "",
      artifacts: [],
      attempt: 2,
      round: 2,
      verdict: "PASS",
      failures: 0,
      at: "2026-10-01T00:10:00Z",
      challengeFindings: [],
    };
    expect(
      buildBlock([started, round1Done, round1Check, round2Done], [], []).challenge?.verdict,
    ).toBe("CONCERNS");
  });

  it("buildBlock uses only the latest step-done attempt per round so a superseded null snapshot does not floor build challenge verdict", () => {
    const started: StatusEvent = {
      type: "workflow-started",
      workflow: "build",
      at: "2026-10-01T00:00:00Z",
    };
    const attempt1Null: StatusEvent = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      status: "DONE",
      parentSha: "",
      artifacts: [],
      attempt: 1,
      round: 1,
      verdict: "CONCERNS",
      failures: 1,
      at: "2026-10-01T00:01:00Z",
      challengeFindings: null,
    };
    const attempt2Pass: StatusEvent = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      status: "DONE",
      parentSha: "",
      artifacts: [],
      attempt: 2,
      round: 1,
      verdict: "PASS",
      failures: 0,
      at: "2026-10-01T00:02:00Z",
      challengeFindings: [],
    };
    expect(buildBlock([started, attempt1Null, attempt2Pass], [], []).challenge?.verdict).toBe(
      "PASS",
    );
  });

  it("buildBlock respects owner-accepted challenge findings when computing floored build.challenge.verdict", () => {
    const decisionDir = tmp();
    fs.writeFileSync(
      path.join(decisionDir, "build-decision-1-1.md"),
      [
        "Question: CHALLENGE",
        "From: challenge",
        "Run: 2026-10-01T00:00:00Z",
        "",
        "**Q1 — Task 9 C1-1 [src/c.ts:5]:** Possible critical finding.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — acceptable (step 5)",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n"),
      "utf-8",
    );
    const statusFile = path.join(decisionDir, "status.jsonl");
    const rawRows = [
      {
        type: "workflow-started",
        workflow: "build",
        at: "2026-10-01T00:00:00Z",
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        parentSha: "",
        artifacts: [],
        attempt: 1,
        round: 1,
        verdict: "PASS",
        failures: 0,
        at: "2026-10-01T00:01:00Z",
        challengeFindings: [
          {
            id: "C1-1",
            key: "src/c.ts:5|CRITICAL|Possible critical finding",
            severity: "CRITICAL",
            location: "src/c.ts:5",
            title: "Possible critical finding",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:02:00Z",
        id: "C1-1",
        key: "src/c.ts:5|CRITICAL|Possible critical finding",
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "unsettled",
        basis: "ran",
        why: "inconclusive",
        evidence: { run: "pnpm test", files: ["src/c.ts"] },
        sha: "",
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:03:00Z",
        file: "build-decision-1-1.md",
        questions: 1,
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-10-01T00:04:00Z",
        file: "build-decision-1-1.md",
        q: 1,
        by: "owner",
        answer: "Accept — the item is recorded as accepted",
      },
    ];
    fs.writeFileSync(
      statusFile,
      `${rawRows.map((row) => JSON.stringify(row)).join("\n")}\n`,
      "utf-8",
    );
    const rows = readStatusEvents(statusFile);

    expect(buildBlock(rows, [], [], decisionDir).challenge?.verdict).toBe("PASS");
  });
});

describe("buildBlock without strategy on gapsRemediate", () => {
  it("buildBlock omits strategy from gapsRemediate entries", () => {
    const rows: Row[] = [
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-plan-gaps-remediate",
        status: "DONE",
        at: "2026-10-01T00:05:00Z",
        parentSha: "a".repeat(40),
        artifacts: [],
        group: 1,
        attempt: 1,
        verdict: "PASS",
        strategy: "STANDARD",
      },
    ];
    const block = buildBlock(rows, [], []);
    expect(block.gapsRemediate).toEqual([{ group: 1, attempt: 1, verdict: "PASS" }]);
    expect("strategy" in block.gapsRemediate![0]!).toBe(false);
  });
});

describe("five-way time split helpers in run-facts", () => {
  const MIN = 60_000;
  const T0 = Date.parse("2026-12-01T10:00:00Z");
  const isoAt = (min: number) => new Date(T0 + min * MIN).toISOString();

  it("reads Claude main and subagent chat timestamps for idle and records null on other hosts", () => {
    const SID = "11111111-2222-3333-4444-555555555555";
    const dir = tmp();
    const proj = path.join(dir, "projects", "-tmp-repo");
    const sub = path.join(proj, SID, "subagents");
    fs.mkdirSync(sub, { recursive: true });

    const msg = (min: number, role: "user" | "assistant") =>
      JSON.stringify({
        type: role,
        timestamp: isoAt(min),
        message: { role, content: [{ type: "text", text: "ok" }] },
      });

    // Main session has timestamps before window (-2), inside window (0, 3, 18), and after window (25).
    fs.writeFileSync(
      path.join(proj, `${SID}.jsonl`),
      [
        msg(-2, "user"),
        msg(0, "user"),
        msg(3, "assistant"),
        msg(18, "assistant"),
        msg(25, "user"),
      ].join("\n") + "\n",
    );
    // Subagent has timestamps inside window (5, 9).
    fs.writeFileSync(
      path.join(sub, "agent-1.jsonl"),
      [msg(5, "user"), msg(9, "assistant")].join("\n") + "\n",
    );

    const stamps = chatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID, claudeDir: dir });
    expect(stamps).not.toBeNull();
    expect(stamps).toEqual(
      expect.arrayContaining([T0, T0 + 3 * MIN, T0 + 5 * MIN, T0 + 9 * MIN, T0 + 18 * MIN]),
    );
    expect(stamps).not.toContain(T0 - 2 * MIN);
    expect(stamps).not.toContain(T0 + 25 * MIN);

    // Also resolves Claude session via recorded chat fingerprints when sessionId is undefined.
    const fromChats = chatTimestamps(T0, T0 + 20 * MIN, { sessionId: undefined, claudeDir: dir }, [
      chatFingerprint("claude-code", SID),
    ]);
    expect(fromChats).not.toBeNull();
    expect(fromChats).toEqual(expect.arrayContaining([T0, T0 + 5 * MIN]));

    // Non-Claude host (Antigravity) or missing transcripts returns null.
    expect(
      chatTimestamps(T0, T0 + 20 * MIN, {
        conversationId: SID,
        appDataDir: tmp(),
      }),
    ).toBeNull();
    expect(
      chatTimestamps(T0, T0 + 20 * MIN, {
        sessionId: SID,
        claudeDir: path.join(dir, "missing"),
      }),
    ).toBeNull();
  });

  /** One Codex rollout under `<codexHome>/sessions`; every line carries a timestamp. */
  const writeRollout = (
    codexHome: string,
    id: string,
    startMin: number,
    eventMins: number[],
    meta: Record<string, unknown> = {},
  ) => {
    const line = (min: number, type: string, payload: unknown) =>
      JSON.stringify({ timestamp: isoAt(min), type, payload }) + "\n";
    const body =
      line(startMin, "session_meta", { id, cwd: "/tmp/repo", cli_version: "0.146.0", ...meta }) +
      eventMins
        .map((m) =>
          line(m, "event_msg", {
            type: "token_count",
            info: {
              total_token_usage: { total_tokens: 100 },
              last_token_usage: {
                input_tokens: 10,
                cached_input_tokens: 0,
                output_tokens: 5,
                total_tokens: 15,
              },
            },
          }),
        )
        .join("");
    const file = path.join(
      codexHome,
      "sessions",
      "2026",
      "12",
      "01",
      `rollout-2026-12-01T10-00-00-${id}.jsonl`,
    );
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, body);
    return file;
  };
  const CXID = (n: number) => `0199a1b2-0000-7000-8000-0000000000b${n}`;

  it("Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator", () => {
    const codexHome = tmp();
    // The closing Codex chat: lines before (-2) and after (25) the run are left out.
    writeRollout(codexHome, CXID(1), -2, [1, 2, 15, 25]);
    // A subagent chat of the closing chat, with its own times inside the run.
    writeRollout(codexHome, CXID(2), 4, [5], {
      parent_thread_id: CXID(1),
      source: { subagent: { thread_spawn: { parent_thread_id: CXID(1), agent_role: "worker" } } },
    });
    vi.stubEnv("CODEX_HOME", codexHome);
    try {
      const stamps = chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(1) }, [], undefined, [
        "codex",
      ]);
      expect(stamps).not.toBeNull();
      expect(stamps).toEqual(
        expect.arrayContaining([T0 + MIN, T0 + 2 * MIN, T0 + 4 * MIN, T0 + 5 * MIN, T0 + 15 * MIN]),
      );
      expect(stamps).not.toContain(T0 - 2 * MIN);
      expect(stamps).not.toContain(T0 + 25 * MIN);
      expect([...stamps!].sort((a, b) => a - b)).toEqual(stamps);

      // The same times feed the shared 5-minute calculator: measured idle, never null.
      const tb = timeBlock(T0, T0 + 20 * MIN, { rows: [], chatTimestamps: stamps });
      expect(tb.split?.idle).not.toBeNull();
      expect(tb.split!.idle!).toBeGreaterThan(0);
      expect(tb.split!.idle!).toBeLessThan(20);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("ignores unreadable Codex rollouts outside the run window unless the run names them", () => {
    const codexHome = tmp();
    writeRollout(codexHome, CXID(1), 0, [1, 15]);
    const other = writeRollout(codexHome, CXID(2), 45, []);
    const compressed = `${other}.zst`;
    fs.renameSync(other, compressed);
    vi.stubEnv("CODEX_HOME", codexHome);
    const stamps = (sessions: string[]) =>
      chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(1) }, sessions, undefined, ["codex"]);
    try {
      for (const minute of [45, -1]) {
        fs.utimesSync(compressed, new Date(T0), new Date(T0 + minute * MIN));
        expect(stamps([])).toEqual([T0, T0 + MIN, T0 + 15 * MIN]);
        expect(stamps([chatFingerprint("codex", CXID(2))])).toBeNull();
      }
      fs.utimesSync(compressed, new Date(T0), new Date(T0 + 20 * MIN));
      expect(stamps([])).toBeNull();
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("keeps an unreadable archived copy of a known Codex descendant in scope after close", () => {
    const codexHome = tmp();
    writeRollout(codexHome, CXID(1), 0, [1, 15]);
    const child = writeRollout(codexHome, CXID(2), 4, [5], { parent_thread_id: CXID(1) });
    const archive = path.join(codexHome, "archived_sessions");
    fs.mkdirSync(archive);
    const copy = path.join(archive, `${path.basename(child)}.zst`);
    fs.copyFileSync(child, copy);
    fs.utimesSync(copy, new Date(T0), new Date(T0 + 45 * MIN));
    vi.stubEnv("CODEX_HOME", codexHome);
    try {
      expect(
        chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(1) }, [], undefined, ["codex"]),
      ).toBeNull();
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("A Codex rollout that cannot be read while listing makes the host's idle null", () => {
    const codexHome = tmp();
    writeRollout(codexHome, CXID(1), -2, [1, 2, 15]);
    writeRollout(codexHome, CXID(2), 4, [5], {
      parent_thread_id: CXID(1),
      source: { subagent: { thread_spawn: { parent_thread_id: CXID(1), agent_role: "worker" } } },
    });
    const child = path.join(
      codexHome,
      "sessions",
      "2026",
      "12",
      "01",
      `rollout-2026-12-01T10-00-00-${CXID(2)}.jsonl`,
    );
    // Plain JSONL under a compressed rollout name fails decoding even for root.
    fs.renameSync(child, `${child}.zst`);
    fs.utimesSync(`${child}.zst`, new Date(T0), new Date(T0 + 5 * MIN));
    vi.stubEnv("CODEX_HOME", codexHome);
    const logs: string[] = [];
    try {
      expect(
        chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(1) }, [], (m) => logs.push(m), [
          "codex",
        ]),
      ).toBeNull();
      expect(logs).toContain("[bkit-telemetry] codex chat not read");
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator", () => {
    const SID = "33333333-4444-5555-6666-777777777777";
    const dir = tmp();
    const proj = path.join(dir, "projects", "-tmp-repo");
    fs.mkdirSync(proj, { recursive: true });
    // The one Claude Code chat holds a single timestamp inside the run.
    fs.writeFileSync(
      path.join(proj, `${SID}.jsonl`),
      JSON.stringify({
        type: "user",
        timestamp: isoAt(3),
        message: { role: "user", content: [{ type: "text", text: "ok" }] },
      }) + "\n",
    );
    // A Cursor chat the run names must add no stamps: Cursor holds only a start and an end time.
    const cursorFp = chatFingerprint("cursor", "cursor-chat-1");
    expect(
      chatTimestamps(
        T0,
        T0 + 20 * MIN,
        { sessionId: SID, claudeDir: dir },
        [chatFingerprint("claude-code", SID), cursorFp],
        undefined,
        ["claude-code", "cursor"],
      ),
    ).toBeNull();
    // A Cursor-only run is unmeasured.
    expect(chatTimestamps(T0, T0 + 20 * MIN, {}, [cursorFp], undefined, ["cursor"])).toBeNull();
  });

  it("No records, < 2 timestamps and unreadable chats return null (never 0)", () => {
    const logs: string[] = [];
    const log = (m: string) => logs.push(m);

    // Codex: a rollout with a single line inside the run window gives one stamp: null.
    const codexHome = tmp();
    writeRollout(codexHome, CXID(3), -5, [10]);
    vi.stubEnv("CODEX_HOME", codexHome);
    try {
      expect(
        chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(3) }, [], log, ["codex"]),
      ).toBeNull();
      // No records: a Codex chat id that no rollout holds.
      expect(
        chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(9) }, [], log, ["codex"]),
      ).toBeNull();
    } finally {
      vi.unstubAllEnvs();
    }

    // Claude Code: a single timestamp inside the window is not enough to measure a gap.
    const SID = "44444444-5555-6666-7777-888888888888";
    const dir = tmp();
    const proj = path.join(dir, "projects", "-tmp-repo");
    fs.mkdirSync(proj, { recursive: true });
    fs.writeFileSync(
      path.join(proj, `${SID}.jsonl`),
      [-3, 7, 30]
        .map((min) =>
          JSON.stringify({
            type: "user",
            timestamp: isoAt(min),
            message: { role: "user", content: [{ type: "text", text: "ok" }] },
          }),
        )
        .join("\n") + "\n",
    );
    expect(
      chatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID, claudeDir: dir }, [], log),
    ).toBeNull();

    // OpenCode: a database file that does not exist.
    expect(
      chatTimestamps(
        T0,
        T0 + 20 * MIN,
        { opencodeSessionId: "ses_none", opencodeDb: path.join(tmp(), "missing.db") },
        [],
        log,
        ["opencode"],
      ),
    ).toBeNull();

    // Downstream: null stays unmeasured, never 0 idle.
    const tb = timeBlock(T0, T0 + 20 * MIN, { rows: [], chatTimestamps: null });
    expect(tb.split?.idle).toBeNull();
  });

  it("Antigravity conversation record times feed the idle calculator through AntigravityTranscripts", () => {
    const CONV = "5a5b5c5d-1111-2222-3333-444455556666";
    const appDataDir = tmp();
    const logDir = path.join(appDataDir, "brain", CONV, ".system_generated", "logs");
    fs.mkdirSync(logDir, { recursive: true });
    fs.writeFileSync(
      path.join(logDir, "transcript.jsonl"),
      [-5, 1, 3, 6, 30]
        .map((min) =>
          JSON.stringify({
            type: "PLANNER_RESPONSE",
            created_at: isoAt(min),
            input_tokens: 100,
            cache_read_tokens: 10,
            output_tokens: 5,
          }),
        )
        .join("\n") + "\n",
    );
    const stamps = chatTimestamps(
      T0,
      T0 + 20 * MIN,
      antigravityTranscripts({
        ANTIGRAVITY_CONVERSATION_ID: CONV,
        ANTIGRAVITY_APP_DATA_DIR: appDataDir,
      }),
      [],
      undefined,
      ["antigravity"],
    );
    expect(stamps).not.toBeNull();
    expect(stamps).toEqual(expect.arrayContaining([T0 + MIN, T0 + 3 * MIN, T0 + 6 * MIN]));
    expect(stamps).not.toContain(T0 - 5 * MIN);
    expect(stamps).not.toContain(T0 + 30 * MIN);
    const tb = timeBlock(T0, T0 + 20 * MIN, { rows: [], chatTimestamps: stamps });
    expect(tb.split?.idle).not.toBeNull();
  });

  it("chatTimestamps leaves out the times of an unnamed root and sibling worker chats", () => {
    const dbPath = path.join(tmp(), "opencode.db");
    const db = new DatabaseSync(dbPath);
    db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
      version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
      create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
      time_updated integer, data text)`);
    const insSession = db.prepare(
      "insert into session_v2 values (?, 'p', ?, '/tmp/repo', 't', '2.1.2', 'build', ?, ?, ?, 'succeeded')",
    );
    const insMsg = db.prepare("insert into session_message values (?, ?, 'assistant', ?, ?, ?, ?)");
    const sessions: Array<{ id: string; parentId: string | null; mins: number[] }> = [
      { id: "ses_mgr", parentId: null, mins: [5, 6] },
      { id: "ses_w1", parentId: "ses_mgr", mins: [1, 3] },
      { id: "ses_w1_kid", parentId: "ses_w1", mins: [2] },
      { id: "ses_w2", parentId: "ses_mgr", mins: [8, 9] },
      { id: "ses_w2_kid", parentId: "ses_w2", mins: [10] },
    ];
    let seq = 1;
    for (const s of sessions) {
      insSession.run(s.id, s.parentId, T0, T0 + 10_000, T0 + 10_000);
      for (const m of s.mins) {
        const time = T0 + m * MIN;
        insMsg.run(
          `${s.id}_m${seq}`,
          s.id,
          seq,
          time,
          time,
          JSON.stringify({
            id: `${s.id}_m${seq}`,
            agent: "build",
            model: { id: "anthropic/claude-opus-5.5", providerID: "openrouter", variant: "high" },
            tokens: { input: 10, output: 5, reasoning: 0, cache: { read: 0, write: 0 } },
            content: [],
          }),
        );
        seq++;
      }
    }
    db.close();

    const stamps = chatTimestamps(
      T0,
      T0 + 20 * MIN,
      { opencodeSessionId: "ses_w1", opencodeDb: dbPath },
      [chatFingerprint("opencode", "ses_w1")],
      undefined,
      ["opencode"],
    );
    expect(stamps).not.toBeNull();
    // The named child chat and its own subagent count.
    expect(stamps).toEqual(expect.arrayContaining([T0 + MIN, T0 + 2 * MIN, T0 + 3 * MIN]));
    // The unnamed root and the unnamed sibling (with its subagent) add no stamps.
    for (const m of [5, 6, 8, 9, 10]) expect(stamps).not.toContain(T0 + m * MIN);
  });

  it("chatTimestamps returns null for a run that also ran on Cursor", () => {
    const codexHome = tmp();
    // A Codex rollout with 3 stamps late in the run window: measurable on its own.
    writeRollout(codexHome, CXID(4), 12, [14, 16]);
    vi.stubEnv("CODEX_HOME", codexHome);
    const logs: string[] = [];
    try {
      const codexOnly = chatTimestamps(
        T0,
        T0 + 20 * MIN,
        { codexThreadId: CXID(4) },
        [chatFingerprint("codex", CXID(4))],
        undefined,
        ["codex"],
      );
      expect(codexOnly).not.toBeNull();
      expect(codexOnly!.length).toBeGreaterThanOrEqual(3);

      // The same run with a Cursor chat is unmeasured: the Cursor stretch would count as idle.
      expect(
        chatTimestamps(
          T0,
          T0 + 20 * MIN,
          { codexThreadId: CXID(4) },
          [chatFingerprint("codex", CXID(4)), chatFingerprint("cursor", "cursor-chat-2")],
          (m) => logs.push(m),
          ["codex", "cursor"],
        ),
      ).toBeNull();
      expect(logs.some((m) => m.startsWith("[bkit-telemetry]"))).toBe(true);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("chatTimestamps returns null when the closing chat is on Cursor", () => {
    const codexHome = tmp();
    writeRollout(codexHome, CXID(4), 12, [14, 16]);
    vi.stubEnv("CODEX_HOME", codexHome);
    const logs: string[] = [];
    try {
      const src = contextSource({}, { platform: "cursor", id: "cursor-chat-2" });
      expect(
        chatTimestamps(
          T0,
          T0 + 20 * MIN,
          { ...src, codexThreadId: CXID(4) },
          [chatFingerprint("codex", CXID(4))],
          (m) => logs.push(m),
          ["codex"],
        ),
      ).toBeNull();
      expect(logs.some((m) => m.startsWith("[bkit-telemetry]"))).toBe(true);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied", () => {
    const rows: Row[] = [
      { type: "workflow-started", workflow: "build", at: isoAt(0) },
      {
        type: "test-span",
        workflow: "build",
        step: "build-plan-tasks",
        at: isoAt(5),
        startedAt: isoAt(2),
        endedAt: isoAt(5),
        lockWaitMs: 1 * MIN,
        testMs: 2 * MIN,
        outcome: "ran",
        slots: 2,
      },
      { type: "step-done", workflow: "build", step: "build-plan-tasks", at: isoAt(6) },
      { type: "owner-pause", workflow: "build", at: isoAt(7), reason: "decision" },
      { type: "owner-answer", workflow: "build", at: isoAt(11) },
      { type: "step-done", workflow: "build", step: "build-decision", at: isoAt(12) },
      {
        type: "test-span",
        workflow: "build",
        step: "build-plan-tasks",
        at: isoAt(15),
        startedAt: isoAt(13),
        endedAt: isoAt(15),
        lockWaitMs: 2 * MIN,
        testMs: 0,
        outcome: "gave-up",
        slots: 2,
      },
      { type: "step-done", workflow: "build", step: "build-plan-tasks", at: isoAt(18) },
    ];

    // Single-argument stepsBlock(rows) preserves existing callers by omitting `split`.
    const legacy = stepsBlock(rows);
    expect(legacy.total).not.toHaveProperty("split");
    expect(legacy.byStep["build-plan-tasks"]).not.toHaveProperty("split");

    const chatTimestamps = [0, 1, 2, 5, 6, 7, 11, 12, 13, 15, 16, 17, 18].map((m) => T0 + m * MIN);

    const tb = timeBlock(T0, T0 + 18 * MIN, { rows, chatTimestamps });
    expect(tb.totalMinutes).toBe(18);
    expect(tb.split).toEqual({
      agentWork: 9,
      tests: 2,
      lockWait: 3,
      ownerWait: 4,
      idle: 0,
    });
    expect(tb.activeSpans).toEqual([
      [T0, T0 + 7 * MIN],
      [T0 + 11 * MIN, T0 + 18 * MIN],
    ]);

    const sb = stepsBlock(rows, { chatTimestamps });
    expect(sb.byStep["build-plan-tasks"]?.n).toBe(2);
    expect(sb.byStep["build-plan-tasks"]?.split).toEqual({
      agentWork: 7,
      tests: 2,
      lockWait: 3,
      ownerWait: 0,
      idle: 0,
    });
    expect(sb.byStep["build-decision"]?.split).toEqual({
      agentWork: 2,
      tests: 0,
      lockWait: 0,
      ownerWait: 4,
      idle: 0,
    });
    expect(sb.total.split).toEqual({
      agentWork: 9,
      tests: 2,
      lockWait: 3,
      ownerWait: 4,
      idle: 0,
    });

    const lock = testsLockBlock(rows);
    expect(lock).toEqual({
      slots: 2,
      heldMinutes: 2,
      waitMinutes: 3,
      giveUps: 1,
    });

    // Unmeasured transcripts produce idle: null.
    const tbNull = timeBlock(T0, T0 + 18 * MIN, { rows, chatTimestamps: null });
    expect(tbNull.split?.idle).toBeNull();
  });

  it("testsLockBlock prefers test-span rows over test-run rows to avoid double-counting and falls back to test-run when absent", () => {
    const mixedRows: Row[] = [
      { type: "workflow-started", workflow: "build", at: isoAt(0) },
      {
        type: "test-span",
        workflow: "build",
        step: "build-group-gate",
        at: isoAt(5),
        startedAt: isoAt(2),
        endedAt: isoAt(5),
        lockWaitMs: 1 * MIN,
        testMs: 2 * MIN,
        outcome: "ran",
        slots: 2,
      },
      {
        type: "test-run",
        workflow: "build",
        step: "build-group-gate",
        at: isoAt(5),
        startedAt: isoAt(2),
        endedAt: isoAt(5),
        lockWaitMs: 1 * MIN,
        testMs: 2 * MIN,
        outcome: "ran",
        slots: 2,
      },
    ];

    expect(testsLockBlock(mixedRows)).toEqual({
      slots: 2,
      heldMinutes: 2,
      waitMinutes: 1,
      giveUps: 0,
    });

    const fallbackRows: Row[] = [
      { type: "workflow-started", workflow: "build", at: isoAt(0) },
      {
        type: "test-run",
        workflow: "build",
        step: "build-group-gate",
        at: isoAt(6),
        lockWaitMs: 1.5 * MIN,
        testMs: 3 * MIN,
        outcome: "ran",
        slots: 3,
      },
      {
        type: "test-run",
        workflow: "build",
        step: "build-group-gate",
        at: isoAt(9),
        lockWaitMs: 2 * MIN,
        testMs: 0,
        outcome: "gave-up",
        slots: 3,
      },
    ];

    expect(testsLockBlock(fallbackRows)).toEqual({
      slots: 3,
      heldMinutes: 3,
      waitMinutes: 3.5,
      giveUps: 1,
    });
  });

  it("stepsBlock produces validate-clean total.split across many short steps without rounding drift", () => {
    const stepMs = 2_900;
    const rows: Row[] = [
      { type: "workflow-started", workflow: "build", at: new Date(T0).toISOString() } as Row,
    ];
    for (let i = 0; i < 12; i++) {
      const startMs = T0 + i * stepMs;
      const endMs = startMs + stepMs;
      rows.push({
        type: "test-span",
        workflow: "build",
        step: `build-short-${i}`,
        at: new Date(endMs).toISOString(),
        startedAt: new Date(startMs).toISOString(),
        endedAt: new Date(endMs).toISOString(),
        lockWaitMs: 0,
        testMs: stepMs,
        outcome: "acquired",
        slots: 1,
      } as Row);
      rows.push({
        type: "step-done",
        workflow: "build",
        step: `build-short-${i}`,
        at: new Date(endMs).toISOString(),
      } as Row);
    }

    const steps = stepsBlock(rows, { chatTimestamps: [T0, T0 + 12 * stepMs] });
    expect(steps.total.n).toBe(12);
    expect(steps.total.totalMinutes).toBe(0);
    expect(steps.total.split).toEqual({
      agentWork: 0,
      tests: 0,
      lockWait: 0,
      ownerWait: 0,
      idle: 0,
    });

    const outcomeRow = {
      schema: SCHEMA,
      ts: T0,
      kind: "outcome",
      repo: "o/r",
      bkit: { version: "1.0.0" },
      by: { workflow: "build", step: "build-close-workflow" },
      summary: "Workflow build close ended done.",
      run: { parentSha: "a".repeat(40) },
      time: null,
      ending: "done",
      ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
      steps,
    };
    expect(totalsProblem(outcomeRow)).toBeUndefined();
    expect(validate(outcomeRow)).toEqual({ ok: true });
  });

  it("chatTimestamps returns null when a subagent chat of a single-host run cannot be read", () => {
    const SID = "33333333-4444-5555-6666-777777777777";
    const dir = tmp();
    const proj = path.join(dir, "projects", "-tmp-sub-unreadable");
    const sub = path.join(proj, SID, "subagents");
    fs.mkdirSync(sub, { recursive: true });
    const msg = (min: number, role: "user" | "assistant") =>
      JSON.stringify({
        type: role,
        timestamp: isoAt(min),
        message: { role, content: [{ type: "text", text: "ok" }] },
      });
    fs.writeFileSync(
      path.join(proj, `${SID}.jsonl`),
      [msg(1, "user"), msg(2, "assistant"), msg(15, "assistant")].join("\n") + "\n",
    );
    const subFile = path.join(sub, "agent-1.jsonl");
    fs.writeFileSync(
      subFile,
      [msg(5, "user"), msg(8, "assistant"), msg(11, "assistant")].join("\n") + "\n",
    );
    fs.chmodSync(subFile, 0o000);
    let stamps: number[] | null;
    try {
      stamps = chatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID, claudeDir: dir });
    } finally {
      fs.chmodSync(subFile, 0o644);
    }
    expect(stamps).toBeNull();
  });

  it("chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps", () => {
    const SID = "22222222-3333-4444-5555-666666666666";

    // Case 1: unreadable transcript file (0o000)
    const dirUnreadable = tmp();
    const projUnreadable = path.join(dirUnreadable, "projects", "-tmp-unreadable");
    fs.mkdirSync(projUnreadable, { recursive: true });
    const unreadableFile = path.join(projUnreadable, `${SID}.jsonl`);
    fs.writeFileSync(
      unreadableFile,
      JSON.stringify({
        type: "user",
        timestamp: isoAt(5),
        message: { role: "user", content: [{ type: "text", text: "ok" }] },
      }) + "\n",
    );
    fs.chmodSync(unreadableFile, 0o000);
    let unreadableStamps: number[] | null;
    try {
      unreadableStamps = chatTimestamps(T0, T0 + 20 * MIN, {
        sessionId: SID,
        claudeDir: dirUnreadable,
      });
    } finally {
      fs.chmodSync(unreadableFile, 0o644);
    }
    expect(unreadableStamps).toBeNull();

    // Case 2: timestamp-less / corrupt JSONL transcript
    const dirNoTs = tmp();
    const projNoTs = path.join(dirNoTs, "projects", "-tmp-no-ts");
    fs.mkdirSync(projNoTs, { recursive: true });
    fs.writeFileSync(
      path.join(projNoTs, `${SID}.jsonl`),
      [
        JSON.stringify({ type: "user", message: { role: "user", content: [] } }),
        "not-valid-json",
      ].join("\n") + "\n",
    );
    const noTsStamps = chatTimestamps(T0, T0 + 20 * MIN, {
      sessionId: SID,
      claudeDir: dirNoTs,
    });
    expect(noTsStamps).toBeNull();

    // Downstream timeBlock treats null timestamps as unmeasured idle (not 100% idle).
    const tb = timeBlock(T0, T0 + 20 * MIN, { rows: [], chatTimestamps: noTsStamps });
    expect(tb.split).toEqual({
      agentWork: 20,
      tests: 0,
      lockWait: 0,
      ownerWait: 0,
      idle: null,
    });
    expect(tb.activeSpans).toEqual([[T0, T0 + 20 * MIN]]);
  });

  it("testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes", () => {
    const rows: Row[] = [
      { type: "workflow-started", workflow: "build", at: isoAt(0) },
      {
        type: "test-span",
        workflow: "build",
        step: "build-group-gate",
        at: isoAt(2),
        startedAt: isoAt(0.5),
        endedAt: isoAt(2),
        lockWaitMs: 0.5 * MIN,
        testMs: 1 * MIN,
        outcome: "acquired",
        slots: 2,
      },
      {
        type: "test-span",
        workflow: "build",
        step: "tests-red",
        at: isoAt(6),
        startedAt: isoAt(3),
        endedAt: isoAt(6),
        lockWaitMs: 0,
        testMs: 3 * MIN,
        outcome: "acquired",
        slots: null,
      },
      {
        type: "test-span",
        workflow: "build",
        step: "build-group-gate",
        at: isoAt(9),
        startedAt: isoAt(7),
        endedAt: isoAt(9),
        lockWaitMs: 0,
        testMs: 2 * MIN,
        outcome: "refused",
        slots: 2,
      },
      {
        type: "test-span",
        workflow: "build",
        step: "tests-green",
        at: isoAt(10),
        startedAt: isoAt(9.5),
        endedAt: isoAt(10),
        lockWaitMs: 0,
        testMs: 0.5 * MIN,
        outcome: "acquired",
        slots: 0,
      },
    ];

    expect(testsLockBlock(rows)).toEqual({
      slots: 2,
      heldMinutes: 1,
      waitMinutes: 0.5,
      giveUps: 0,
    });

    // Lock-free test execution remains counted in time.split.tests.
    const tb = timeBlock(T0, T0 + 10 * MIN, { rows, chatTimestamps: null });
    expect(tb.split?.tests).toBeGreaterThanOrEqual(4);
  });

  it("stepsBlock isolates Object.prototype from __proto__ and constructor step names", () => {
    const rows: Row[] = [
      { type: "workflow-started", workflow: "build", at: isoAt(0) },
      { type: "step-done", workflow: "build", step: "__proto__", at: isoAt(2) },
      { type: "step-done", workflow: "build", step: "constructor", at: isoAt(5) },
      { type: "step-done", workflow: "build", step: "toString", at: isoAt(7) },
      { type: "step-done", workflow: "build", step: "build-normal", at: isoAt(10) },
    ];

    try {
      const steps = stepsBlock(rows, {
        chatTimestamps: [0, 2, 5, 7, 10].map((m) => T0 + m * MIN),
      });

      for (const prop of ["n", "ms", "raw"] as const) {
        expect(Object.hasOwn(Object.prototype, prop)).toBe(false);
        expect(Object.hasOwn(Object, prop)).toBe(false);
        expect(Object.hasOwn(Object.prototype.toString, prop)).toBe(false);
      }

      expect(steps.total.n).toBe(4);
      expect(steps.total.totalMinutes).toBe(10);
      expect(Object.hasOwn(steps.byStep, "__proto__")).toBe(true);
      expect(Object.getOwnPropertyDescriptor(steps.byStep, "__proto__")?.value).toMatchObject({
        n: 1,
        totalMinutes: 2,
      });
      expect(Object.hasOwn(steps.byStep, "constructor")).toBe(true);
      expect(steps.byStep["constructor"]).toMatchObject({ n: 1, totalMinutes: 3 });
      expect(Object.hasOwn(steps.byStep, "toString")).toBe(true);
      expect(steps.byStep["toString"]).toMatchObject({ n: 1, totalMinutes: 2 });
      expect(steps.byStep["build-normal"]).toMatchObject({ n: 1, totalMinutes: 3 });
    } finally {
      for (const prop of ["n", "ms", "raw"]) {
        Reflect.deleteProperty(Object.prototype, prop);
        Reflect.deleteProperty(Object, prop);
        Reflect.deleteProperty(Object.prototype.toString, prop);
      }
    }
  });

  it("timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps", () => {
    // 1. Short 3-minute run with one inside-window chat timestamp is active, not 100% idle.
    const singleEventRows: Row[] = [
      { type: "workflow-started", workflow: "build", at: isoAt(0) },
      { type: "step-done", workflow: "build", step: "build-quick", at: isoAt(3) },
    ];
    const singleTs = [T0 + 1.5 * MIN];
    const singleTime = timeBlock(T0, T0 + 3 * MIN, {
      rows: singleEventRows,
      chatTimestamps: singleTs,
    });
    expect(singleTime.split).toEqual({
      agentWork: 3,
      tests: 0,
      lockWait: 0,
      ownerWait: 0,
      idle: 0,
    });
    expect(singleTime.activeSpans).toEqual([[T0, T0 + 3 * MIN]]);

    const singleSteps = stepsBlock(singleEventRows, { chatTimestamps: singleTs });
    expect(singleSteps.total.split).toEqual(singleTime.split);
    expect(singleSteps.byStep["build-quick"]?.split).toEqual({
      agentWork: 3,
      tests: 0,
      lockWait: 0,
      ownerWait: 0,
      idle: 0,
    });

    // 2. Active start and close tails within IDLE_GAP_MS (2 min <= 5 min) count as agentWork.
    const tailRows: Row[] = [
      { type: "workflow-started", workflow: "build", at: isoAt(0) },
      { type: "step-done", workflow: "build", step: "step-a", at: isoAt(4) },
      { type: "step-done", workflow: "build", step: "step-b", at: isoAt(10) },
    ];
    const tailTs = [T0 + 2 * MIN, T0 + 5 * MIN, T0 + 8 * MIN];
    const tailTime = timeBlock(T0, T0 + 10 * MIN, {
      rows: tailRows,
      chatTimestamps: tailTs,
    });
    expect(tailTime.split).toEqual({
      agentWork: 10,
      tests: 0,
      lockWait: 0,
      ownerWait: 0,
      idle: 0,
    });
    expect(tailTime.activeSpans).toEqual([[T0, T0 + 10 * MIN]]);

    const tailSteps = stepsBlock(tailRows, { chatTimestamps: tailTs });
    expect(tailSteps.total.split).toEqual(tailTime.split);
    expect(tailSteps.byStep["step-a"]?.split).toMatchObject({ agentWork: 4, idle: 0 });
    expect(tailSteps.byStep["step-b"]?.split).toMatchObject({ agentWork: 6, idle: 0 });

    // 3. Leading/trailing gaps exceeding IDLE_GAP_MS (8 min > 5 min) stay idle.
    const longGapTs = [T0 + 8 * MIN, T0 + 10 * MIN, T0 + 12 * MIN];
    const longGapTime = timeBlock(T0, T0 + 20 * MIN, {
      rows: [],
      chatTimestamps: longGapTs,
    });
    expect(longGapTime.split).toEqual({
      agentWork: 4,
      tests: 0,
      lockWait: 0,
      ownerWait: 0,
      idle: 16,
    });
    expect(longGapTime.activeSpans).toEqual([[T0 + 8 * MIN, T0 + 12 * MIN]]);

    // 4. Empty chatTimestamps: [] remains 100% idle with no active spans.
    const emptyTime = timeBlock(T0, T0 + 3 * MIN, {
      rows: [],
      chatTimestamps: [],
    });
    expect(emptyTime.split).toEqual({
      agentWork: 0,
      tests: 0,
      lockWait: 0,
      ownerWait: 0,
      idle: 3,
    });
    expect(emptyTime.activeSpans).toEqual([]);
  });

  it("computes outcome.build.testProof counters from test-replay-receipt and test-proof rows", () => {
    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" },
      {
        type: "test-replay-receipt",
        workflow: "build",
        at: "2026-12-27T00:05:00Z",
        run: 1,
        evidenceHash: "ev-1",
        task: 1,
        originTask: 1,
        test: "a.test.ts",
        testName: "t1",
        candidateBlob: "b1",
        candidateFileSha256: "s1",
        candidateBlock: "k1",
        originalRed: { state: "red", blob: "ob1", block: "ok1" },
        testDiff: "",
        preFixSha: "abc1234",
        replay: { status: "red", redState: "red", failureMessage: "expected 1 to be 2" },
        candidatePassed: true,
      },
      {
        type: "test-replay-receipt",
        workflow: "build",
        at: "2026-12-27T00:05:01Z",
        run: 1,
        evidenceHash: "ev-2",
        task: 2,
        originTask: 2,
        test: "b.test.ts",
        testName: "t2",
        candidateBlob: "b2",
        candidateFileSha256: "s2",
        candidateBlock: "k2",
        originalRed: { state: "red", blob: "ob2", block: "ok2" },
        testDiff: "",
        preFixSha: "def5678",
        replay: { status: "rejected-floor", redState: "passed" },
        candidatePassed: true,
      },
      {
        type: "test-replay-receipt",
        workflow: "build",
        at: "2026-12-27T00:05:02Z",
        run: 1,
        evidenceHash: "ev-3",
        task: 3,
        originTask: 3,
        test: "c.test.ts",
        testName: "t3",
        candidateBlob: "b3",
        candidateFileSha256: "s3",
        candidateBlock: "k3",
        originalRed: { state: "missing", blob: null, block: null },
        testDiff: "",
        preFixSha: null,
        replay: { status: "skipped", skipReason: "shared-stack" },
        candidatePassed: true,
      },
      {
        type: "test-proof",
        workflow: "build",
        at: "2026-12-27T00:06:00Z",
        run: 1,
        proofId: "p-1",
        evidenceHash: "ev-1",
        task: 1,
        test: "a.test.ts",
        testName: "t1",
        candidateBlob: "b1",
        candidateFileSha256: "s1",
        candidateBlock: "k1",
        outcome: "red-replayed",
        originalRed: { state: "red", blob: "ob1", block: "ok1" },
        testDiff: "",
        preFixSha: "abc1234",
        replayFailure: { message: "expected 1 to be 2" },
        candidatePassed: true,
        reviewer: {
          artifact: "docs/plans/202612/logs/fid/build-test-proof-1.md",
          verdict: "REPLAY_PROVEN",
          assertion: "expect(1).toBe(2)",
          rationale: "reproduced failure",
        },
      },
      {
        type: "test-proof",
        workflow: "build",
        at: "2026-12-27T00:06:01Z",
        run: 1,
        proofId: "p-2",
        evidenceHash: "ev-2",
        task: 2,
        test: "b.test.ts",
        testName: "t2",
        candidateBlob: "b2",
        candidateFileSha256: "s2",
        candidateBlock: "k2",
        outcome: "history-equivalent",
        originalRed: { state: "red", blob: "ob2", block: "ok2" },
        testDiff: "",
        preFixSha: null,
        replayFailure: null,
        candidatePassed: true,
        reviewer: {
          artifact: "docs/plans/202612/logs/fid/build-test-proof-1.md",
          verdict: "HISTORY_EQUIVALENT",
          assertion: "expect(ok).toBe(true)",
          rationale: "refactor preserved assertion",
        },
      },
    ];

    const block = buildBlock(rows, [], []);
    expect(block).toMatchObject({
      testProof: {
        unprovenInput: 3,
        replayAttempted: 2,
        replayRed: 1,
        replayRejectedFloor: 1,
        replaySkippedByReason: { "shared-stack": 1 },
        verdictReplayProven: 1,
        verdictHistoryEquivalent: 1,
        verdictOwnerRequired: 0,
        reviewerErrors: 0,
        hashDriftRefusals: 0,
        managerVerifiedClosures: 0,
        ownerWaivers: 0,
      },
    });

    const cleanRows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" },
    ];
    const clean = buildBlock(cleanRows, [], []);
    expect("testProof" in clean).toBe(false);
  });

  it("counts verdictOwnerRequired, reviewerErrors, and hashDriftRefusals from test-proof-apply rows", () => {
    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" },
      {
        type: "test-proof-apply",
        workflow: "build",
        run: 1,
        at: "2026-12-27T00:05:00Z",
        artifact: "docs/plans/202612/logs/fid/build-test-proof-1.md",
        ownerRequired: 1,
        reviewerErrors: 2,
        hashDriftRefusals: 1,
      },
      {
        type: "test-proof-apply",
        workflow: "build",
        run: 1,
        at: "2026-12-27T00:06:00Z",
        artifact: "docs/plans/202612/logs/fid/build-test-proof-1.md",
        ownerRequired: 2,
        reviewerErrors: 0,
        hashDriftRefusals: 1,
      },
    ];
    const block = buildBlock(rows, [], []);
    expect(block.testProof).toMatchObject({
      verdictOwnerRequired: 2,
      reviewerErrors: 2,
      hashDriftRefusals: 2,
    });
  });

  it("counts load-high tests-replay test-span waitMinutes and giveUps in outcome.testsLock", () => {
    const rows: StatusRow[] = [
      {
        type: "test-span",
        workflow: "build",
        kind: "tests-replay",
        at: "2026-12-27T00:05:00Z",
        slots: 2,
        lockWaitMs: 90_000,
        testMs: 0,
        outcome: "load-high",
      },
      {
        type: "test-span",
        workflow: "build",
        kind: "tests-replay",
        at: "2026-12-27T00:07:00Z",
        slots: 2,
        lockWaitMs: 30_000,
        testMs: 60_000,
        outcome: "pass",
      },
    ];

    expect(testsLockBlock(rows)).toEqual({
      slots: 2,
      heldMinutes: 1,
      waitMinutes: 2,
      giveUps: 1,
    });
  });

  it("counts ownerWaivers from real decision-answer rows referencing Question UNPROVEN decision files", () => {
    const decisionDir = tmp();
    write(
      decisionDir,
      "build-decision-1-1.md",
      [
        "Question: UNPROVEN",
        "From: tests",
        "Run: 2026-12-27T00:00:00Z",
        "Attempt: 1",
        "",
        "**Q1 — Task 1 (`a.test.ts` `t1`):** Test could not prove red.",
        "A) Accept — record an owner TEST EXCEPTION",
        "B) Fix now — rewrite the test",
        "Recommended: A) Accept — step 5",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    write(
      decisionDir,
      "build-decision-1-2.md",
      [
        "Question: VERIFY_GAPS",
        "From: verify",
        "Group: 1",
        "",
        "**Q1 — Task 2:** Verify gap.",
        "A) Accept — accept gap",
        "B) Fix now — fix gap",
        "Recommended: A) Accept — step 5",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );

    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" },
      {
        type: "test-replay-receipt",
        workflow: "build",
        at: "2026-12-27T00:05:00Z",
        run: 1,
        evidenceHash: "ev-1",
        task: 1,
        originTask: 1,
        test: "a.test.ts",
        testName: "t1",
        candidateBlob: "b1",
        candidateFileSha256: "s1",
        candidateBlock: "k1",
        originalRed: { state: "missing", blob: null, block: null },
        testDiff: "",
        preFixSha: null,
        replay: { status: "skipped", skipReason: "shared-stack" },
        candidatePassed: true,
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-27T00:06:00Z",
        file: "build-decision-1-1.md",
        q: 1,
        answer: "Accept — the owner's choice (owner, 2026-12-27)",
        by: "owner",
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-27T00:06:30Z",
        file: "build-decision-1-1.md",
        q: 1,
        answer: "Accept — updated owner choice (owner, 2026-12-27)",
        by: "owner",
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-27T00:07:00Z",
        file: "build-decision-1-2.md",
        q: 1,
        answer: "Accept — the owner's choice (owner, 2026-12-27)",
        by: "owner",
      },
    ];

    const block = buildBlock(rows, [], [], decisionDir);
    expect(block.testProof).toMatchObject({
      ownerWaivers: 1,
    });
  });

  it(
    "resets stale ownerRequired after clean retry, preserves it across malformed retries, and folds superseded test-proof rows by test key",
    TIMEOUT,
    async () => {
      const replayGroup: CommandSpec = {
        noun: "tests",
        summary: "test-proof retry harness",
        verbs: { replay: testsReplayVerb },
      };
      const runApply = async (cwd: string, statusPath: string, verdictPath: string) =>
        runCommand(
          [
            "tests",
            "replay",
            "--apply",
            `--file=${statusPath}`,
            "--workflow=build",
            `--verdict=${verdictPath}`,
            "--json",
          ],
          [replayGroup],
          { classicVerbs: new Set(), cwd, io: { stdout: () => {}, stderr: () => {} } },
        );

      const { cwd } = repo();
      const testBody = ['it("t1", () => {', "  expect(1).toBe(1);", "});", ""].join("\n");
      write(cwd, "tests/a.test.ts", testBody);
      const blob = git(cwd, "hash-object", "-w", "tests/a.test.ts");
      const fileSha = createHash("sha256").update(testBody, "utf-8").digest("hex");
      const block = blockHash(testBody, "t1");
      const evidenceHash = "e".repeat(64);
      const statusPath = path.join(cwd, "logs", "status.jsonl");
      const verdictPath = path.join(cwd, "logs", "build-test-proof-1.md");

      const seedStatus = (targetStatus: string) => {
        write(
          cwd,
          path.relative(cwd, targetStatus),
          [
            { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" },
            {
              type: "test-replay-receipt",
              workflow: "build",
              run: 1,
              at: "2026-12-27T00:01:00Z",
              evidenceHash,
              task: 1,
              originTask: 1,
              test: "tests/a.test.ts",
              testName: "t1",
              candidateBlob: blob,
              candidateFileSha256: fileSha,
              candidateBlock: block,
              originalRed: { state: "red", blob, block },
              testDiff: "",
              preFixSha: "1".repeat(40),
              replay: { status: "red", redState: "red", failureMessage: "expected 1" },
              candidatePassed: true,
            },
          ]
            .map((r) => JSON.stringify(r))
            .join("\n") + "\n",
        );
      };

      const ownerVerdict = [
        "Verdict: CONCERNS",
        "",
        "<!-- verdict:end -->",
        "",
        "### Task 1 — `tests/a.test.ts` :: `t1`",
        "- **Proof:** OWNER_REQUIRED",
        `- **evidenceHash:** \`${evidenceHash}\``,
        "- **failingAssertion:** `none`",
        "- **rationale:** needs owner review",
        "",
      ].join("\n");

      const cleanVerdict = [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "### Task 1 — `tests/a.test.ts` :: `t1`",
        "- **Proof:** REPLAY_PROVEN",
        `- **evidenceHash:** \`${evidenceHash}\``,
        "- **failingAssertion:** `expect(1).toBe(1)`",
        "- **rationale:** clean retry proved replay",
        "",
      ].join("\n");

      // Scenario 1: OWNER_REQUIRED followed by a malformed retry preserves verdictOwnerRequired: 1,
      // then a clean retry resets verdictOwnerRequired back to 0.
      seedStatus(statusPath);
      fs.writeFileSync(verdictPath, ownerVerdict);
      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
        verdictOwnerRequired: 1,
      });

      fs.writeFileSync(verdictPath, "Verdict: PASS\nmissing verdict end marker\n");
      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
        verdictOwnerRequired: 1,
        reviewerErrors: 1,
      });

      fs.writeFileSync(verdictPath, cleanVerdict);
      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
        verdictReplayProven: 1,
        verdictOwnerRequired: 0,
      });

      // Scenario 2: Superseded test-proof rows for the same (task, test, testName) with different proofIds
      // must fold by test key instead of double-counting both history-equivalent and red-replayed.
      const supersededRows: StatusRow[] = [
        { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" },
        {
          type: "test-proof",
          workflow: "build",
          run: 1,
          at: "2026-12-27T00:05:00Z",
          proofId: "proof-old",
          evidenceHash: "ev-1",
          task: 1,
          test: "tests/a.test.ts",
          testName: "t1",
          candidateBlob: blob,
          candidateFileSha256: fileSha,
          candidateBlock: block,
          outcome: "history-equivalent",
          originalRed: { state: "red", blob, block },
          testDiff: "",
          preFixSha: null,
          replayFailure: null,
          candidatePassed: true,
          reviewer: {
            artifact: "logs/build-test-proof-1.md",
            verdict: "HISTORY_EQUIVALENT",
            assertion: "expect(1).toBe(1)",
            rationale: "initial history classification",
          },
        },
        {
          type: "test-proof",
          workflow: "build",
          run: 1,
          at: "2026-12-27T00:06:00Z",
          proofId: "proof-new",
          evidenceHash: "ev-2",
          task: 1,
          test: "tests/a.test.ts",
          testName: "t1",
          candidateBlob: blob,
          candidateFileSha256: fileSha,
          candidateBlock: block,
          outcome: "red-replayed",
          originalRed: { state: "red", blob, block },
          testDiff: "",
          preFixSha: "1".repeat(40),
          replayFailure: { message: "expected 1" },
          candidatePassed: true,
          reviewer: {
            artifact: "logs/build-test-proof-1.md",
            verdict: "REPLAY_PROVEN",
            assertion: "expect(1).toBe(1)",
            rationale: "superseded by replay proof",
          },
        },
      ];
      expect(buildBlock(supersededRows, [], []).testProof).toMatchObject({
        verdictReplayProven: 1,
        verdictHistoryEquivalent: 0,
      });
    },
  );

  it(
    "preserves verdictOwnerRequired across empty-body and unparsed-heading malformed retries",
    TIMEOUT,
    async () => {
      const replayGroup: CommandSpec = {
        noun: "tests",
        summary: "test-proof malformed body retry harness",
        verbs: { replay: testsReplayVerb },
      };
      const runApply = async (cwd: string, statusPath: string, verdictPath: string) =>
        runCommand(
          [
            "tests",
            "replay",
            "--apply",
            `--file=${statusPath}`,
            "--workflow=build",
            `--verdict=${verdictPath}`,
            "--json",
          ],
          [replayGroup],
          { classicVerbs: new Set(), cwd, io: { stdout: () => {}, stderr: () => {} } },
        );

      const { cwd } = repo();
      const testBody = ['it("t1", () => {', "  expect(1).toBe(1);", "});", ""].join("\n");
      write(cwd, "tests/a.test.ts", testBody);
      const blob = git(cwd, "hash-object", "-w", "tests/a.test.ts");
      const fileSha = createHash("sha256").update(testBody, "utf-8").digest("hex");
      const block = blockHash(testBody, "t1");
      const evidenceHash = "e".repeat(64);
      const statusPath = path.join(cwd, "logs", "status.jsonl");
      const verdictPath = path.join(cwd, "logs", "build-test-proof-1.md");

      write(
        cwd,
        path.relative(cwd, statusPath),
        [
          { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" },
          {
            type: "test-replay-receipt",
            workflow: "build",
            run: 1,
            at: "2026-12-27T00:01:00Z",
            evidenceHash,
            task: 1,
            originTask: 1,
            test: "tests/a.test.ts",
            testName: "t1",
            candidateBlob: blob,
            candidateFileSha256: fileSha,
            candidateBlock: block,
            originalRed: { state: "red", blob, block },
            testDiff: "",
            preFixSha: "1".repeat(40),
            replay: { status: "red", redState: "red", failureMessage: "expected 1" },
            candidatePassed: true,
          },
        ]
          .map((r) => JSON.stringify(r))
          .join("\n") + "\n",
      );

      // Pass 1: valid OWNER_REQUIRED verdict sets verdictOwnerRequired: 1.
      fs.writeFileSync(
        verdictPath,
        [
          "Verdict: CONCERNS",
          "",
          "<!-- verdict:end -->",
          "",
          "### Task 1 — `tests/a.test.ts` :: `t1`",
          "- **Proof:** OWNER_REQUIRED",
          `- **evidenceHash:** \`${evidenceHash}\``,
          "- **failingAssertion:** `none`",
          "- **rationale:** needs owner review",
          "",
        ].join("\n"),
      );
      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
        verdictOwnerRequired: 1,
      });

      // Retry 1: valid header + empty body must preserve verdictOwnerRequired: 1.
      fs.writeFileSync(
        verdictPath,
        ["Verdict: CONCERNS", "", "<!-- verdict:end -->", "", "# Build Test Proof", ""].join("\n"),
      );
      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
        verdictOwnerRequired: 1,
      });

      // Retry 2: valid header + wholly unparsed `### Task 1` heading must preserve verdictOwnerRequired: 1.
      fs.writeFileSync(
        verdictPath,
        [
          "Verdict: CONCERNS",
          "",
          "<!-- verdict:end -->",
          "",
          "### Task 1",
          "- **Proof:** OWNER_REQUIRED",
          "",
        ].join("\n"),
      );
      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
        verdictOwnerRequired: 1,
      });

      // Retry 3: clean parsed retry resets verdictOwnerRequired back to 0.
      fs.writeFileSync(
        verdictPath,
        [
          "Verdict: PASS",
          "",
          "<!-- verdict:end -->",
          "",
          "### Task 1 — `tests/a.test.ts` :: `t1`",
          "- **Proof:** REPLAY_PROVEN",
          `- **evidenceHash:** \`${evidenceHash}\``,
          "- **failingAssertion:** `expect(1).toBe(1)`",
          "- **rationale:** clean retry proved replay",
          "",
        ].join("\n"),
      );
      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
        verdictReplayProven: 1,
        verdictOwnerRequired: 0,
      });
    },
  );
});
