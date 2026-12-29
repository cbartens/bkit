import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { StatusRow } from "../../ledgers/status";
import { runCommand } from "../lib";
import {
  acceptedLocations,
  CHALLENGE_SMALL,
  challengeCommand,
  challengeGate,
  findingGoal,
  mergeFindings,
  parseFindings,
  resolveAcceptedFindings,
} from "./challenge";
import type { Finding } from "./challenge";
import { derivedTestMatrix, parsePlanBlocks } from "./plan-blocks";
import { findingKey } from "./review-findings";
import { checkPlanText, planCaps, readTestFirst } from "./tests";

const MONTH = "202610";
const FID = "682-challenge-fold";
const PLAN = `docs/plans/${MONTH}/${FID}-plan.md`;
const LOG = `docs/plans/${MONTH}/logs/${FID}`;
const R1 = `${LOG}/build-challenge-1.md`;
const R2 = `${LOG}/build-challenge-2.md`;

let cwd: string;
beforeEach(() => {
  cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-challenge-")));
  // The group arithmetic below assumes a cap of 3 tasks, so the cap is pinned here and does not move with the defaults.
  fs.writeFileSync(
    path.join(cwd, "package.json"),
    JSON.stringify({ bkit: { workflows: { plan: { tasks: { maxPerGroup: 3 } } } } }),
  );
});
afterEach(() => fs.rmSync(cwd, { recursive: true, force: true }));

const write = (rel: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
  fs.writeFileSync(path.join(cwd, rel), body);
};
/** Starts the log folder's `status.jsonl` with run 1's start row from before the engine marked it, so its old decision files read as written. */
const preMarkerRun = () =>
  write(
    `${LOG}/status.jsonl`,
    `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`,
  );
const read = (rel: string) => fs.readFileSync(path.join(cwd, rel), "utf-8");
const readIf = (rel: string): string | null => {
  const abs = path.join(cwd, rel);
  return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
};

const planTask = (n: number) =>
  [
    `<!-- bkit:task ${n} start -->`,
    `- [x] **TASK ${n}:** Step ${n}.`,
    `  - **DONE WHEN:** step ${n} done.`,
    "  - **TEST FIRST:**",
    `    - \`src/s${n}.test.ts\` \`step ${n}\` fails on step ${n} missing.`,
    `<!-- bkit:task ${n} end -->`,
  ].join("\n");
/** Tasks `from`..`to` in groups of three, the first numbered `group`. */
const groups = (from: number, to: number, group = 1) =>
  Array.from({ length: Math.ceil((to - from + 1) / 3) }, (_, g) => {
    const first = from + g * 3;
    const tasks = Array.from({ length: Math.min(3, to - first + 1) }, (_, k) =>
      planTask(first + k),
    );
    const n = group + g;
    return [
      `<!-- bkit:group ${n} start -->`,
      `### GROUP ${n}: Steps`,
      ...tasks,
      `<!-- bkit:group ${n} end -->`,
    ].join("\n");
  });
/** A plan file with `n` tasks in groups of three, then the gate checkpoints and the verification plan. */
const plan = (n: number) =>
  [
    "# Challenge Fold Implementation Plan",
    "",
    "## Agent Execution Runbook",
    "",
    ...groups(1, n),
    "",
    "### 🔒 Gate 2: Code Implementation Check",
    "",
    "- [x] Test first: every task recorded a red per test before its code.",
    "- [x] **Gate 2 - Verified:** Every checkbox above independently verified.",
    "",
    "## Verification Plan",
    "",
    "- [ ] **Run all tests:** green.",
    "",
  ].join("\n");

interface F {
  sev: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  loc: string;
  fixable?: boolean;
  title?: string;
  /** TEST FIRST entries; default one test guarding `loc`. */
  tests?: string[];
  /** The `**Goal:**` mark as the reviewer wrote it; absent writes no mark. Any string, so a test can write one outside the closed set. */
  goal?: string;
}
/** One finding as the reviewers write it: a task block under `## Findings Log`. */
const finding = (f: F, n = 1) =>
  [
    `<!-- bkit:task ${n} start -->`,
    `- [ ] **TASK ${n}:** ${f.title ?? `Fix ${f.loc}`}`,
    `  **Severity:** ${f.sev} · **Class:** mechanical · **Fixable:** ${f.fixable === false ? "false" : "true"} · **Location:** \`${f.loc}\`${f.goal === undefined ? "" : ` · **Goal:** ${f.goal}`}`,
    `  - **DONE WHEN:** the bug at ${f.loc} is gone`,
    "  - **TEST FIRST:**",
    ...(f.tests ?? [`\`src/a.test.ts\` \`guards ${f.loc}\` fails on the bug at ${f.loc}`]).map(
      (t) => `    - ${t}`,
    ),
    `<!-- bkit:task ${n} end -->`,
  ].join("\n");
const report = (...findings: F[]) => {
  const worst = findings.some((f) => f.sev === "CRITICAL")
    ? "FAIL"
    : findings.length > 0
      ? "CONCERNS"
      : "PASS";
  return [
    `Verdict: ${worst}`,
    `Failures: ${findings.filter((f) => f.sev === "CRITICAL").length}`,
    "",
    "<!-- verdict:end -->",
    "",
    "# Build Challenge",
    "",
    "## Findings Log",
    "",
    ...findings.map((f, i) => finding(f, i + 1)),
    "",
    "## Notes",
    "",
    "None.",
    "",
  ].join("\n");
};

async function merge(...argv: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(["challenge", "merge", ...argv, "--json"], [challengeCommand], {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}
const args = (reports: string[], round = 1, planPath = PLAN) => [
  ...reports.map((r) => `--report=${r}`),
  `--plan=${planPath}`,
  `--log=${LOG}`,
  `--round=${round}`,
];
const severities = (text: string) =>
  [...text.matchAll(/\*\*Severity:\*\*\s*(\w+)/g)].map((m) => m[1]);
const deferrals = () => {
  const file = path.join(cwd, "docs", "deferrals.jsonl");
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, "utf-8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l) as Record<string, unknown>);
};

describe("bkit challenge merge", () => {
  it("keeps two findings at one line with different titles", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", title: "Retry never stops" }));
    write(R2, report({ sev: "MEDIUM", loc: "src/a.ts:10", title: "Result is discarded" }));
    const result = await merge(...args([R1, R2]));
    expect(result.code).toBe(0);
    expect(result.json).toMatchObject({ appended: 2, route: "fix" });
    expect(
      parsePlanBlocks(read(PLAN))
        .tasks.slice(2)
        .map((t) => t.title),
    ).toEqual(["Retry never stops", "Result is discarded"]);
    // Whitespace repeats still fold, while a different severity is its own finding.
    const repeated = parseFindings(
      report(
        { sev: "MEDIUM", loc: "src/a.ts:10", title: "Retry   never stops" },
        { sev: "MEDIUM", loc: "src/a.ts:10", title: "Retry never stops", fixable: false },
        { sev: "HIGH", loc: "src/a.ts:10", title: "Retry never stops" },
      ),
      R1,
      cwd,
    );
    const folded = mergeFindings([repeated], new Set()).findings;
    expect(folded.map((f) => [f.severity, f.fixable])).toEqual([
      ["MEDIUM", false],
      ["HIGH", true],
    ]);
  });

  it("a second finding at the line of an open earlier task gets its own task", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10", title: "Retry never stops" }));
    expect((await merge(...args([R1], 1))).json).toMatchObject({ appended: 1, fixTasks: "3" });
    write(R2, report({ sev: "HIGH", loc: "src/a.ts:10", title: "Result is discarded" }));
    const second = await merge(...args([R2], 2));
    expect(second.code).toBe(0);
    expect(second.json).toMatchObject({ appended: 1, reopened: "", fixTasks: "4" });
    expect(
      parsePlanBlocks(read(PLAN))
        .tasks.slice(2)
        .map((t) => t.title),
    ).toEqual(["Retry never stops", "Result is discarded"]);
    // A different out-of-goal MEDIUM must not borrow the earlier task either.
    write(PLAN, plan(2));
    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", title: "Retry never stops" }));
    await merge(...args([R1], 1));
    write(
      R2,
      report({ sev: "MEDIUM", loc: "src/a.ts:10", title: "Result is discarded", goal: "out" }),
    );
    const outside = await merge(...args([R2], 2));
    expect(outside.code).toBe(0);
    expect(outside.json).toMatchObject({ appended: 0, reopened: "", outOfGoal: 1 });
    expect(deferrals().map((row) => row.summary)).toEqual(["Result is discarded"]);
  });

  it("keeps each goal for different MEDIUM titles at one line", async () => {
    for (const reports of [
      [R1, R2],
      [R2, R1],
    ]) {
      write(PLAN, plan(2));
      write("docs/deferrals.jsonl", "");
      write(
        R1,
        report({ sev: "MEDIUM", loc: "src/a.ts:10", title: "Retry never stops", goal: "in" }),
      );
      write(
        R2,
        report({ sev: "MEDIUM", loc: "src/a.ts:10", title: "Result is discarded", goal: "out" }),
      );
      const result = await merge(...args(reports));
      expect(result.code).toBe(0);
      expect(result.json).toMatchObject({ appended: 1, outOfGoal: 1, deferred: 0 });
      expect(
        parsePlanBlocks(read(PLAN))
          .tasks.slice(2)
          .map((t) => t.title),
      ).toEqual(["Retry never stops"]);
      expect(deferrals()).toHaveLength(1);
      expect(deferrals()[0]).toMatchObject({
        summary: "Result is discarded",
        reason: "out-of-goal",
      });
    }
  });

  it("two LOW findings at one line get distinct deferral keys, and a location-only row still counts as written", async () => {
    write(PLAN, plan(2));
    const titles = ["Retry never stops", "Result is discarded"];
    const keys = titles.map(
      (title) =>
        `${FID}-challenge-low-src-c-ts-1-${createHash("sha256").update(title).digest("hex").slice(0, 8)}`,
    );
    write(R1, report(...titles.map((title): F => ({ sev: "LOW", loc: "src/c.ts:1", title }))));
    const first = await merge(...args([R1]));
    expect(first.code).toBe(0);
    expect(first.json).toMatchObject({ appended: 0, deferred: 2 });
    expect(deferrals().map((row) => row.key)).toEqual(keys);
    const stored = read("docs/deferrals.jsonl");
    write(
      R1,
      report(
        { sev: "LOW", loc: "src/c.ts:1", title: "  Retry   never stops  " },
        { sev: "LOW", loc: "src/c.ts:1", title: titles[1] },
      ),
    );
    expect((await merge(...args([R1]))).code).toBe(0);
    expect(read("docs/deferrals.jsonl")).toBe(stored);
    const legacy = {
      kind: "deferral",
      key: `${FID}-challenge-low-src-d-ts-2`,
      source: "src/d.ts:2",
      severity: "LOW",
      reason: "low-severity",
      summary: "Historical finding",
    };
    write("docs/deferrals.jsonl", `${stored}${JSON.stringify(legacy)}\n`);
    const withLegacy = read("docs/deferrals.jsonl");
    write(R2, report({ sev: "LOW", loc: "src/d.ts:2", title: "Another finding" }));
    expect((await merge(...args([R2]))).code).toBe(0);
    expect(deferrals()).toHaveLength(3);
    expect(read("docs/deferrals.jsonl")).toBe(withLegacy);
  });

  it("writes separate out-of-goal MEDIUM deferrals and replays new and legacy keys", async () => {
    write(PLAN, plan(2));
    const low = {
      kind: "deferral",
      key: `${FID}-challenge-low-src-a-ts-10`,
      source: "src/a.ts:10",
      severity: "LOW",
      reason: "low-severity",
      summary: "Historical LOW",
    };
    const lowBytes = `${JSON.stringify(low)}\n`;
    write("docs/deferrals.jsonl", lowBytes);
    const titles = ["Retry never stops", "Result is discarded"];
    const keys = titles.map(
      (title) =>
        `${FID}-challenge-out-of-goal-src-a-ts-10-${createHash("sha256").update(title).digest("hex").slice(0, 8)}`,
    );
    write(
      R1,
      report(
        ...titles.map((title): F => ({ sev: "MEDIUM", loc: "src/a.ts:10", goal: "out", title })),
      ),
    );
    const first = await merge(...args([R1]));
    expect(first.code).toBe(0);
    expect(first.json).toMatchObject({ appended: 0, deferred: 0, outOfGoal: 2 });
    expect(deferrals().map((row) => row.key)).toEqual([low.key, ...keys]);
    expect(read("docs/deferrals.jsonl").startsWith(lowBytes)).toBe(true);
    const stored = read("docs/deferrals.jsonl");
    expect((await merge(...args([R1]))).code).toBe(0);
    expect(read("docs/deferrals.jsonl")).toBe(stored);
    const legacy = {
      kind: "deferral",
      key: `${FID}-challenge-out-of-goal-src-d-ts-2`,
      source: "src/d.ts:2",
      severity: "MEDIUM",
      reason: "out-of-goal",
      summary: "Historical MEDIUM",
    };
    write("docs/deferrals.jsonl", `${stored}${JSON.stringify(legacy)}\n`);
    const withLegacy = read("docs/deferrals.jsonl");
    write(R2, report({ sev: "MEDIUM", loc: "src/d.ts:2", title: "Another finding", goal: "out" }));
    expect((await merge(...args([R2]))).code).toBe(0);
    expect(deferrals()).toHaveLength(4);
    expect(read("docs/deferrals.jsonl")).toBe(withLegacy);
  });

  it("merges one report", async () => {
    write(PLAN, plan(2));
    write(
      R2,
      report(
        { sev: "HIGH", loc: "src/a.ts:10" },
        { sev: "MEDIUM", loc: "src/b.ts:4" },
        { sev: "LOW", loc: "src/c.ts:1" },
      ),
    );
    const r = await merge(...args([R2]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      route: "fix",
      fixTasks: "3,4",
      appended: 2,
      deferred: 1,
      dropped: 0,
      plan: PLAN,
      round: 1,
    });
    expect(r.json).not.toHaveProperty("newSubPlan");
    expect(severities(read(PLAN))).toEqual(["HIGH", "MEDIUM"]);
  });

  it("merges a repeat of one finding into one task that is not fixable when either report says so", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10", title: "Missing field" }));
    write(
      R2,
      report({ sev: "HIGH", loc: "./src/a.ts:10", title: "Missing   field", fixable: false }),
    );
    const r = await merge(...args([R1, R2]));
    expect(r.code).toBe(0);
    expect(r.json.appended).toBe(1);
    expect(r.json.route).toBe("pause");
    expect(severities(read(PLAN))).toEqual(["HIGH"]);
  });

  it("drops an accepted finding", async () => {
    write(PLAN, plan(2));
    preMarkerRun();
    write(
      `${LOG}/build-decision-1-1.md`,
      [
        "Status: DECIDED",
        "Question: CHALLENGE",
        "",
        "**Q1 — Null deref in `src/a.ts:10`:** the handler reads a missing field.",
        "Recommended: Accept — guarded upstream.",
        "Decision: Accept — yes",
        "",
        "**Q2 — Retry loop in `src/b.ts:4`:** spins forever.",
        "Recommended: Fix now — real bug.",
        "Decision: Fix now — yes",
        "",
      ].join("\n"),
    );
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10" }, { sev: "MEDIUM", loc: "src/b.ts:4" }));
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ appended: 1, dropped: 1, fixTasks: "3" });
    expect(read(PLAN)).not.toContain("src/a.ts:10");
    expect(read(PLAN)).toContain("src/b.ts:4");
  });

  it("numbers after the last task", async () => {
    write(PLAN, plan(6));
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10" }, { sev: "MEDIUM", loc: "src/b.ts:4" }));
    const r = await merge(...args([R1]));
    expect(r.json.fixTasks).toBe("7,8");
    const tasks = readTestFirst(read(PLAN));
    expect(tasks.map((t) => t.task)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(tasks.every((t) => t.kind === "test")).toBe(true);
    // The new tasks sit inside the runbook, before the gate checkpoints.
    const text = read(PLAN);
    expect(text.indexOf("**TASK 8:**")).toBeLessThan(text.indexOf("Gate 2"));
  });

  it("writes findings as new last groups of at most 3 tasks, each a block that passes plan-check", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      report(
        ...Array.from({ length: 4 }, (_, k) => ({
          sev: "HIGH" as const,
          loc: `src/a.ts:${k + 1}`,
        })),
      ),
    );
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json.fixTasks).toBe("3,4,5,6");
    const blocks = parsePlanBlocks(read(PLAN));
    expect(blocks.errors).toEqual([]);
    expect(blocks.groups.map((g) => [g.group, g.tasks.map((t) => t.task)])).toEqual([
      [1, [1, 2]],
      [2, [3, 4, 5]],
      [3, [6]],
    ]);
    expect(blocks.groups[1]!.title).toBe("Challenge round 1 findings");
    expect(checkPlanText(read(PLAN), planCaps(cwd)).problems).toEqual([]);
  });

  it("appends findings as TASK GROUP headings", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:1" }));
    expect((await merge(...args([R1]))).code).toBe(0);
    const headings = read(PLAN)
      .split("\n")
      .filter((l) => /^### .*GROUP/.test(l));
    expect(headings.at(-1)).toBe("### TASK GROUP 2: Challenge round 1 findings");
  });

  it("challenge merge writes a matrix row for each appended finding task", async () => {
    write(
      PLAN,
      [
        plan(2),
        "",
        "## Derived Test Matrix",
        "",
        "<!-- prettier-ignore -->",
        "| Test description | Type | Target file | Task |",
        "| --- | --- | --- | --- |",
        "| case 1 | Unit | `src/a.test.ts` | 1 |",
        "| case 2 | Unit | `src/b.test.ts` | 2 |",
        "",
      ].join("\n"),
    );
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10" }, { sev: "MEDIUM", loc: "src/b.ts:4" }));
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json.fixTasks).toBe("3,4");
    const merged = read(PLAN);
    expect(derivedTestMatrix(merged)?.rows.map((row) => row.tasks)).toEqual([[1], [2], [3], [4]]);
    expect(checkPlanText(merged, planCaps(cwd)).problems).toEqual([]);
  });

  it("challenge merge reads a test name holding escaped backticks whole for its matrix row", async () => {
    write(
      PLAN,
      [
        plan(2),
        "",
        "## Derived Test Matrix",
        "",
        "<!-- prettier-ignore -->",
        "| Test description | Type | Target file | Task |",
        "| --- | --- | --- | --- |",
        "| case 1 | Unit | `src/a.test.ts` | 1 |",
        "",
      ].join("\n"),
    );
    write(
      R1,
      report({
        sev: "HIGH",
        loc: "src/a.ts:10",
        tests: ["`src/a.test.ts` `ASK on \\`git push\\` — hosts` fails on the bug"],
      }),
    );
    expect((await merge(...args([R1]))).code).toBe(0);
    const merged = read(PLAN);
    expect(derivedTestMatrix(merged)?.rows.at(-1)?.cells.slice(0, 2)).toEqual([
      "ASK on `git push` — hosts",
      "Unit",
    ]);
    expect(readTestFirst(merged).at(-1)).toMatchObject({
      task: 3,
      tests: [{ test: "src/a.test.ts", name: "ASK on `git push` — hosts" }],
    });
  });

  it("challenge merge refuses a matrix row a pipe in the test name would break", async () => {
    write(
      PLAN,
      [
        plan(2),
        "",
        "## Derived Test Matrix",
        "",
        "<!-- prettier-ignore -->",
        "| Test description | Type | Target file | Task |",
        "| --- | --- | --- | --- |",
        "| case 1 | Unit | `src/a.test.ts` | 1 |",
        "",
      ].join("\n"),
    );
    write(
      R1,
      report({
        sev: "HIGH",
        loc: "src/a.ts:10",
        tests: ["`src/a.test.ts` `splits | 9` fails on the bug"],
      }),
    );
    const before = read(PLAN);
    const r = await merge(...args([R1]));
    expect(r.code).toBe(23);
    expect(r.json.problems.join("\n")).toMatch(/TASK 3 \(src\/a\.ts:10\).*\|/);
    expect(read(PLAN)).toBe(before);
  });

  it("leaves the plan unchanged when plan-check fails", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10", tests: [] }));
    const before = read(PLAN);
    const r = await merge(...args([R1]));
    expect(r.code).toBe(23);
    expect(r.json.problems.length).toBeGreaterThan(0);
    expect(read(PLAN)).toBe(before);
    expect(deferrals()).toEqual([]);
  });

  it("routes unfixable HIGH to pause", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10", fixable: false }));
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "pause", appended: 1, fixTasks: "3" });
  });

  it("routes unfixable MEDIUM to pause", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", fixable: false }));
    const r = await merge(...args([R1]));
    expect(r.json.route).toBe("pause");
  });

  it("routes a fixable task in the last round to fix", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10" }));
    const r = await merge(...args([R1], 2));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "fix", appended: 1, fixTasks: "3", round: 2 });
  });

  it("routes an unfixable task in the last round to pause", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", fixable: false }));
    const r = await merge(...args([R1], 2));
    expect(r.json).toMatchObject({ route: "pause", appended: 1, round: 2 });
  });

  it("refuses a round over the limit, and takes it once the owner granted one more allowance", async () => {
    write(
      "package.json",
      JSON.stringify({ bkit: { workflows: { build: { challenge: { maxAttempts: 2 } } } } }),
    );
    write(PLAN, plan(2));
    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10" }));
    const refused = await merge(...args([R1], 3));
    expect(refused.code).toBe(2);
    expect(refused.err).toContain("--round must be 1 to 2");
    write(
      `${LOG}/status.jsonl`,
      [
        { type: "workflow-started", workflow: "build", at: "2026-11-02T00:00:00Z" },
        {
          type: "allowance-granted",
          workflow: "build",
          at: "2026-11-02T00:01:00Z",
          point: "build.challenge",
          value: 2,
        },
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );
    const r = await merge(...args([R1], 3));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "fix", round: 3 });
  });

  it("refuses an old-format report with findings", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      [
        "Verdict: CONCERNS",
        "Failures: 0",
        "",
        "<!-- verdict:end -->",
        "",
        "## Findings Log",
        "",
        "1. **HIGH** · mechanical · `src/a.ts:10` — null deref",
        "",
      ].join("\n"),
    );
    const before = read(PLAN);
    const r = await merge(...args([R1]));
    expect(r.code).toBe(22);
    expect(read(PLAN)).toBe(before);
  });

  it("refuses a report in task-line form", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      [
        "Verdict: CONCERNS",
        "Failures: 0",
        "",
        "<!-- verdict:end -->",
        "",
        "## Findings Log",
        "",
        "- [ ] **Task 1:** Null deref",
        "  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `src/a.ts:10`",
        "  **Done when:** guarded",
        "  **Test first:** `src/a.test.ts` `guards` fails on the deref",
        "",
      ].join("\n"),
    );
    const before = read(PLAN);
    const r = await merge(...args([R1]));
    expect(r.code).toBe(22);
    expect(r.err).toContain("task-block form");
    expect(read(PLAN)).toBe(before);
  });

  it("refuses a finding block with no Location", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      report({ sev: "HIGH", loc: "src/a.ts:10" }).replace(/ · \*\*Location:\*\* `[^`]+`/, ""),
    );
    const r = await merge(...args([R1]));
    expect(r.code).toBe(22);
    expect(r.err).toContain("TASK 1 has no **Location:** path:line");
  });

  it("refuses a missing report", async () => {
    write(PLAN, plan(2));
    const r = await merge(...args([R1]));
    expect(r.code).toBe(21);
  });

  it("a second run with the same reports appends nothing", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10" }, { sev: "LOW", loc: "src/c.ts:1" }));
    const first = await merge(...args([R1]));
    const after = read(PLAN);
    const second = await merge(...args([R1]));
    expect(second.code).toBe(0);
    expect(read(PLAN)).toBe(after);
    expect(second.json).toMatchObject({ appended: 0, route: "fix", fixTasks: first.json.fixTasks });
    expect(deferrals()).toHaveLength(1);
  });

  it("a finding reported again in round 2 reruns its open round-1 task instead of a twin", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10" }));
    const first = await merge(...args([R1], 1));
    expect(first.json).toMatchObject({ route: "fix", fixTasks: "3", appended: 1 });
    // Task 3 stays open (the fix group was BLOCKED); round 2 reports the same finding.
    const second = await merge(...args([R1], 2));
    expect(second.code).toBe(0);
    expect(second.json).toMatchObject({ route: "fix", fixTasks: "3", appended: 0, round: 2 });
    const text = read(PLAN);
    expect(text.match(/\*\*Location:\*\* `src\/a\.ts:10`/g)).toHaveLength(1);
    expect(parsePlanBlocks(text).tasks.map((t) => t.task)).toEqual([1, 2, 3]);
    expect(text).toContain("**Location:** `src/a.ts:10` · **Round:** 1, 2");
    // A re-run of round 2 changes nothing and names the same task.
    const third = await merge(...args([R1], 2));
    expect(third.json).toMatchObject({ fixTasks: "3", appended: 0 });
    expect(read(PLAN)).toBe(text);
  });

  it("a finding whose round-1 task is ticked done but comes back in round 2 gets a new task", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10" }));
    await merge(...args([R1], 1));
    write(PLAN, read(PLAN).replace("- [ ] **TASK 3:**", "- [x] **TASK 3:**"));
    // A re-run of round 1 after the fix keeps the done task: nothing to append.
    const rerun = await merge(...args([R1], 1));
    expect(rerun.json).toMatchObject({ route: "none", fixTasks: "", appended: 0 });
    // Round 2 reports it again: the fix did not hold, so it is a new task.
    const second = await merge(...args([R1], 2));
    expect(second.json).toMatchObject({ route: "fix", fixTasks: "4", appended: 1 });
    expect(read(PLAN).match(/\*\*Location:\*\* `src\/a\.ts:10`/g)).toHaveLength(2);
    // Task 4 done, round 2 re-run: no third task.
    write(PLAN, read(PLAN).replace("- [ ] **TASK 4:**", "- [x] **TASK 4:**"));
    const again = await merge(...args([R1], 2));
    expect(again.json).toMatchObject({ route: "none", fixTasks: "", appended: 0 });
  });

  it("a reopened task that is ticked done after round 2 is not appended again on a re-run", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10" }));
    await merge(...args([R1], 1));
    await merge(...args([R1], 2));
    write(PLAN, read(PLAN).replace("- [ ] **TASK 3:**", "- [x] **TASK 3:**"));
    const rerun = await merge(...args([R1], 2));
    expect(rerun.json).toMatchObject({ route: "none", fixTasks: "", appended: 0 });
  });

  it("drops a finding at an accepted extensionless path", async () => {
    write(PLAN, plan(2));
    preMarkerRun();
    write(
      `${LOG}/build-decision-1-1.md`,
      [
        "Status: DECIDED",
        "Question: CHALLENGE",
        "",
        "**Q1 — Wrong target in `Makefile:12`:** builds twice.",
        "Decision: Accept — yes",
        "",
      ].join("\n"),
    );
    write(R1, report({ sev: "HIGH", loc: "Makefile:12" }));
    const r = await merge(...args([R1]));
    expect(r.json).toMatchObject({ appended: 0, dropped: 1, route: "none" });
  });

  it("acceptedLocations counts a lettered Decision: A) Accept line", () => {
    preMarkerRun();
    write(
      `${LOG}/build-decision-1-1.md`,
      [
        "Status: DECIDED",
        "Question: CHALLENGE",
        "",
        "**Q1 — Null deref in `src/a.ts:10`:** the handler reads a missing field.",
        "Options: A) Accept / B) Fix now",
        "Recommended: A) Accept — guarded upstream",
        "Decision: A) Accept — fine by me",
        "",
        "**Q2 — Retry loop in `src/b.ts:4`:** spins forever.",
        "Options: A) Accept / B) Fix now",
        "Recommended: B) Fix now — real bug",
        "Decision: B",
        "",
        "**Q3 — Stale cache in `src/c.ts:7`:** serves old data.",
        "Options: A) Accept / B) Fix now",
        "Recommended: B) Fix now — real bug",
        "Decision: A",
        "",
      ].join("\n"),
    );
    expect([...acceptedLocations(path.join(cwd, LOG), cwd)].sort()).toEqual([
      "src/a.ts:10",
      "src/c.ts:7",
    ]);
  });

  it("acceptedLocations reads a lettered decision in a per-line file as Accept", () => {
    preMarkerRun();
    const opts = [
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
    ];
    write(
      `${LOG}/build-decision-1-1.md`,
      [
        "Status: DECIDED",
        "Question: CHALLENGE",
        "",
        "**Q1 — Null deref in `src/a.ts:10`:** the handler reads a missing field.",
        ...opts,
        "Recommended: A) Accept — guarded upstream",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "Decision: A) Accept — fine by me",
        "",
        "**Q2 — Retry loop in `src/b.ts:4`:** spins forever.",
        ...opts,
        "Recommended: B) Fix now — real bug",
        "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
        "Decision: B",
        "",
        "**Q3 — Stale cache in `src/c.ts:7`:** serves old data.",
        ...opts,
        "Recommended: B) Fix now — real bug",
        "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
        "Decision: A",
        "",
      ].join("\n"),
    );
    expect([...acceptedLocations(path.join(cwd, LOG), cwd)].sort()).toEqual([
      "src/a.ts:10",
      "src/c.ts:7",
    ]);
  });

  it.each([
    ["a decision-counts row", { type: "decision-counts" }],
    [
      "only an owner answer row on another question",
      { type: "decision-answer", q: 2, answer: "Stop", by: "owner" },
    ],
    [
      "no decision row, in a run whose start row the engine marked",
      { type: "workflow-started", decisionLayout: "rows" },
    ],
  ])(
    "keeps a finding whose Accept the agent wrote into a pause file named by %s",
    async (_name, row) => {
      write(PLAN, plan(2));
      const decision = `${LOG}/build-decision-1-1.md`;
      const item = (n: number, loc: string) => [
        `**Q${n} — Null deref in \`${loc}\`:** the handler reads a missing field.`,
        "A) Accept — the item is recorded as accepted",
        "B) Stop — the run stops and hands over; the next run resumes here",
        "Recommended: none — only the owner knows",
        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
      ];
      write(
        decision,
        [
          "Status: DECIDED",
          "Question: CHALLENGE",
          "From: challenge",
          "",
          ...item(1, "src/a.ts:10"),
          "Decision: Accept — fine",
          "",
          ...item(2, "src/b.ts:4"),
          "",
        ].join("\n"),
      );
      write(
        `${LOG}/status.jsonl`,
        `${JSON.stringify({ workflow: "build", at: "2026-10-01T00:00:00Z", file: decision, ...row })}\n`,
      );
      expect([...acceptedLocations(path.join(cwd, LOG), cwd)]).toEqual([]);
      write(R1, report({ sev: "HIGH", loc: "src/a.ts:10" }));
      const r = await merge(...args([R1]));
      expect(r.json).toMatchObject({ appended: 1, dropped: 0 });
    },
  );

  it("deferred counts the rows written", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "LOW", loc: "src/c.ts:1" }));
    expect((await merge(...args([R1]))).json.deferred).toBe(1);
    expect((await merge(...args([R1]))).json.deferred).toBe(0);
    expect(deferrals()).toHaveLength(1);
  });

  it("7 findings give three new groups of 3, 3 and 1", async () => {
    write(PLAN, plan(11));
    write(
      R1,
      report(
        ...Array.from({ length: 7 }, (_, k) => ({
          sev: "HIGH" as const,
          loc: `src/a.ts:${k + 1}`,
        })),
      ),
    );
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    // A long plan grows in place: no second plan file.
    expect(r.json).toMatchObject({ route: "fix", fixTasks: "12,13,14,15,16,17,18", plan: PLAN });
    expect(fs.readdirSync(path.join(cwd, `docs/plans/${MONTH}`)).sort()).toEqual([
      `${FID}-plan.md`,
      "logs",
    ]);
    const blocks = parsePlanBlocks(read(PLAN));
    expect(blocks.errors).toEqual([]);
    expect(blocks.groups.slice(4).map((g) => [g.group, g.tasks.map((t) => t.task)])).toEqual([
      [5, [12, 13, 14]],
      [6, [15, 16, 17]],
      [7, [18]],
    ]);
    expect(checkPlanText(read(PLAN), planCaps(cwd)).problems).toEqual([]);
  });

  it("challenge merge splits groups at the configured maxPerGroup", async () => {
    write(
      "package.json",
      JSON.stringify({ bkit: { workflows: { plan: { tasks: { maxPerGroup: 4 } } } } }),
    );
    write(PLAN, plan(11));
    write(
      R1,
      report(
        ...Array.from({ length: 13 }, (_, k) => ({
          sev: "HIGH" as const,
          loc: `src/a.ts:${k + 1}`,
        })),
      ),
    );
    // 13 tasks stay under four groups of 4, so the merge writes them.
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "fix", appended: 13 });
    const blocks = parsePlanBlocks(read(PLAN));
    expect(blocks.groups.slice(4).map((g) => g.tasks.length)).toEqual([4, 4, 4, 1]);
  });

  it("refuses a finding with 16 planned tests", async () => {
    write(PLAN, plan(2));
    const tests = Array.from(
      { length: 16 },
      (_, k) => `\`src/a.test.ts\` \`case ${k + 1}\` fails on case ${k + 1}`,
    );
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10", tests }));
    const before = read(PLAN);
    const r = await merge(...args([R1]));
    expect(r.code).toBe(23);
    expect(r.json.problems.join("\n")).toContain("TASK 3 names 16 TEST FIRST tests");
    expect(read(PLAN)).toBe(before);
  });

  it("routes more findings than one round may add to pause and writes only the deferral rows", async () => {
    write(PLAN, plan(11));
    // One finding is already a task in the plan: it is not one the pause must choose from.
    write(R2, report({ sev: "HIGH", loc: "src/a.ts:1" }));
    await merge(...args([R2]));
    write(
      R1,
      report(
        ...Array.from({ length: 14 }, (_, k) => ({
          sev: "HIGH" as const,
          loc: `src/a.ts:${k + 1}`,
        })),
        { sev: "LOW", loc: "src/c.ts:1" },
      ),
    );
    const before = read(PLAN);
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      route: "pause",
      fixTasks: "",
      appended: 0,
      deferred: 1,
      overflow: 13,
      plan: PLAN,
    });
    expect(read(PLAN)).toBe(before);
    expect(deferrals()).toHaveLength(1);
    expect(deferrals()[0]).toMatchObject({
      reason: "low-severity",
      severity: "LOW",
      source: "src/c.ts:1",
    });
  });

  it("an out-of-goal MEDIUM finding becomes an out-of-goal deferral row, not a task", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", goal: "out", title: "Odd retry path" }));
    const before = read(PLAN);
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "none", fixTasks: "", appended: 0, outOfGoal: 1 });
    expect(read(PLAN)).toBe(before);
    const rows = deferrals();
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      kind: "deferral",
      key: `${FID}-challenge-out-of-goal-src-a-ts-10-${createHash("sha256").update("Odd retry path").digest("hex").slice(0, 8)}`,
      reason: "out-of-goal",
      severity: "MEDIUM",
      source: "src/a.ts:10",
      summary: "Odd retry path",
      remediation: "the bug at src/a.ts:10 is gone",
      by: { workflow: "build", step: "build-challenge" },
    });
    const description = String(rows[0]!.description);
    expect(description).toContain("src/a.ts:10");
    expect(description).toContain("Odd retry path");
    expect(description).toContain("the bug at src/a.ts:10 is gone");
    expect(description).toContain("src/a.test.ts");
  });

  it("a MEDIUM unnamed-attacker finding is deferred and a HIGH one becomes a task", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      report(
        { sev: "MEDIUM", loc: "src/a.ts:10", goal: "unnamed-attacker" },
        { sev: "HIGH", loc: "src/b.ts:4", goal: "unnamed-attacker" },
      ),
    );
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "fix", fixTasks: "3", appended: 1, outOfGoal: 1 });
    expect(severities(read(PLAN))).toEqual(["HIGH"]);
    expect(read(PLAN)).toContain("src/b.ts:4");
    expect(read(PLAN)).not.toContain("src/a.ts:10");
    const rows = deferrals();
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      reason: "out-of-goal",
      severity: "MEDIUM",
      source: "src/a.ts:10",
    });
  });

  it("a goal token quoted in backticks in a finding's TEST FIRST text does not refuse the report", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      report({
        sev: "MEDIUM",
        loc: "src/a.ts:10",
        goal: "in",
        tests: [
          "`src/a.test.ts` `guards the mark` fails when the merge reads `**Goal:** out` from this text",
        ],
      }),
    );
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ appended: 1 });
    expect(severities(read(PLAN))).toContain("MEDIUM");
  });

  it("a goal token in a finding's TASK title does not refuse the report", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      report({
        sev: "MEDIUM",
        loc: "src/a.ts:10",
        goal: "in",
        title: "merge reads **Goal:** out from quoted diff text",
      }),
    );
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ appended: 1 });
    expect(deferrals().filter((row) => row.reason === "out-of-goal")).toHaveLength(0);
  });

  it("a goal token in a finding's TASK title does not refuse the report when a blank line follows the start marker", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      report({
        sev: "MEDIUM",
        loc: "src/a.ts:10",
        goal: "in",
        title: "merge reads **Goal:** out from quoted diff text",
      }).replace("<!-- bkit:task 1 start -->\n", "<!-- bkit:task 1 start -->\n\n"),
    );
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ appended: 1 });
    expect(severities(read(PLAN))).toContain("MEDIUM");
    expect(deferrals().filter((row) => row.reason === "out-of-goal")).toHaveLength(0);
  });

  it("a goal token in a finding's TEST FIRST prose does not override the meta line's mark", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      report({
        sev: "MEDIUM",
        loc: "src/a.ts:10",
        goal: "in",
        tests: [
          "`src/a.test.ts` `guards the mark` fails when **Goal:** out is read from this text",
        ],
      }),
    );
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ appended: 1 });
    expect(deferrals().filter((row) => row.reason === "out-of-goal")).toHaveLength(0);
  });

  it("a re-run with the same reports writes no second out-of-goal row", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", goal: "out" }));
    const first = await merge(...args([R1]));
    expect(first.json).toMatchObject({ outOfGoal: 1 });
    const second = await merge(...args([R1]));
    expect(second.code).toBe(0);
    expect(second.json).toMatchObject({ outOfGoal: 0, appended: 0, route: "none" });
    const rows = deferrals().filter((row) => row.reason === "out-of-goal");
    expect(rows).toHaveLength(1);
    expect(rows[0]!.key).toBe(
      `${FID}-challenge-out-of-goal-src-a-ts-10-${createHash("sha256").update("Fix src/a.ts:10").digest("hex").slice(0, 8)}`,
    );
  });

  it("a report with no Goal marks merges every finding as in goal and prints unmarked", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      report(
        { sev: "HIGH", loc: "src/a.ts:10" },
        { sev: "MEDIUM", loc: "src/b.ts:4" },
        { sev: "HIGH", loc: "src/c.ts:7", goal: "in" },
      ),
    );
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      route: "fix",
      appended: 3,
      fixTasks: "3,4,5",
      outOfGoal: 0,
      unmarked: 2,
    });
    expect(deferrals()).toEqual([]);
  });

  it("more in-goal findings than one merge adds write the deferral rows and print the in-goal overflowLocations", async () => {
    write(PLAN, plan(11));
    const inGoal = Array.from({ length: 13 }, (_, k) => `src/a.ts:${k + 1}`);
    write(
      R1,
      report(
        ...inGoal.map((loc) => ({ sev: "HIGH" as const, loc })),
        { sev: "MEDIUM", loc: "src/b.ts:2", goal: "out" },
        { sev: "LOW", loc: "src/c.ts:1" },
      ),
    );
    const before = read(PLAN);
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      route: "pause",
      fixTasks: "",
      appended: 0,
      overflow: 13,
      outOfGoal: 1,
    });
    // The locations print as a list or as one comma-joined value; either names only the in-goal findings.
    const locations = [r.json.overflowLocations]
      .flat()
      .flatMap((value: unknown) => String(value).split(","))
      .sort();
    expect(locations).toEqual([...inGoal].sort());
    expect(read(PLAN)).toBe(before);
    expect(
      deferrals()
        .map((row) => [row.reason, row.source])
        .sort(),
    ).toEqual([
      ["low-severity", "src/c.ts:1"],
      ["out-of-goal", "src/b.ts:2"],
    ]);
  });

  it("a round whose findings are all out of goal routes none", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      report(
        { sev: "MEDIUM", loc: "src/a.ts:10", goal: "out" },
        { sev: "MEDIUM", loc: "src/b.ts:4", goal: "unnamed-attacker" },
      ),
    );
    const before = read(PLAN);
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "none", fixTasks: "", appended: 0, outOfGoal: 2 });
    expect(read(PLAN)).toBe(before);
    expect(deferrals().map((row) => row.reason)).toEqual(["out-of-goal", "out-of-goal"]);
  });

  it("a LOW finding marked out or unnamed-attacker becomes a low-severity row", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      report(
        { sev: "LOW", loc: "src/c.ts:1", goal: "out" },
        { sev: "LOW", loc: "src/d.ts:2", goal: "unnamed-attacker" },
      ),
    );
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "none", appended: 0, deferred: 2, outOfGoal: 0 });
    const rows = deferrals();
    expect(rows.map((row) => [row.reason, row.severity, row.source])).toEqual([
      ["low-severity", "LOW", "src/c.ts:1"],
      ["low-severity", "LOW", "src/d.ts:2"],
    ]);
    for (const row of rows) expect(String(row.key)).toContain("-challenge-low-");
  });

  it("an out-of-goal finding at an open task's location reports the task again and writes no deferral row", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10" }));
    const first = await merge(...args([R1], 1));
    expect(first.json).toMatchObject({ route: "fix", fixTasks: "3", appended: 1 });
    // Task 3 stays open; round 2 reports the same location and severity, marked out of goal.
    write(R2, report({ sev: "MEDIUM", loc: "src/a.ts:10", goal: "out" }));
    const second = await merge(...args([R2], 2));
    expect(second.code).toBe(0);
    expect(second.json).toMatchObject({
      route: "fix",
      fixTasks: "3",
      reopened: "3",
      appended: 0,
      outOfGoal: 0,
    });
    expect(deferrals()).toEqual([]);
    expect(parsePlanBlocks(read(PLAN)).tasks.map((t) => t.task)).toEqual([1, 2, 3]);
  });

  it("LOW finding becomes a deferral row", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "LOW", loc: "src/c.ts:1" }, { sev: "LOW", loc: "src/d.ts:2" }));
    const before = read(PLAN);
    const r = await merge(...args([R1]));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "none", appended: 0, deferred: 2, fixTasks: "" });
    expect(read(PLAN)).toBe(before);
    const rows = deferrals();
    expect(rows).toHaveLength(2);
    for (const row of rows)
      expect(row).toMatchObject({
        kind: "deferral",
        severity: "LOW",
        reason: "low-severity",
        by: { workflow: "build", step: "build-challenge" },
      });
    expect(rows.map((row) => row.source)).toEqual(["src/c.ts:1", "src/d.ts:2"]);
  });

  it("a failed LOW deferral append leaves the plan unchanged; the re-run writes both", async () => {
    const plan2 = "work/p-plan.md";
    const log2 = `work/logs/${FID}`;
    const r1 = `${log2}/build-challenge-1.md`;
    const argv = [`--report=${r1}`, `--plan=${plan2}`, `--log=${log2}`, "--round=1"];
    write(plan2, plan(2));
    write(r1, report({ sev: "HIGH", loc: "src/a.ts:10" }, { sev: "LOW", loc: "src/c.ts:1" }));
    const before = read(plan2);
    // docs/deferrals.jsonl cannot be created: docs is a file.
    write("docs", "");
    const failed = await merge(...argv);
    expect(failed.code).toBe(4);
    expect(read(plan2)).toBe(before);
    fs.rmSync(path.join(cwd, "docs"));
    const r = await merge(...argv);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ appended: 1, deferred: 1 });
    expect(read(plan2)).not.toBe(before);
    expect(deferrals()).toHaveLength(1);
  });

  it("writes LOW deferrals at the checkout root when run from a subfolder", async () => {
    spawnSync("git", ["init", "-q"], { cwd });
    write(PLAN, plan(2));
    write(R1, report({ sev: "LOW", loc: "src/c.ts:1" }));
    fs.mkdirSync(path.join(cwd, "sub"));
    const out: string[] = [];
    const code = await runCommand(
      [
        "challenge",
        "merge",
        `--report=../${R1}`,
        `--plan=../${PLAN}`,
        `--log=../${LOG}`,
        "--round=1",
        "--json",
      ],
      [challengeCommand],
      {
        classicVerbs: new Set(),
        cwd: path.join(cwd, "sub"),
        io: { stdout: (t) => out.push(t), stderr: () => {} },
      },
    );
    expect(code).toBe(0);
    expect(JSON.parse(out.join(""))).toMatchObject({ deferred: 1 });
    expect(deferrals()).toHaveLength(1);
    expect(fs.existsSync(path.join(cwd, "sub", "docs"))).toBe(false);
  });

  it("appends fresh round-2 findings without exit 23 when round-1 challenge group is still open", async () => {
    write(
      PLAN,
      [
        plan(2),
        "",
        "## Derived Test Matrix",
        "",
        "<!-- prettier-ignore -->",
        "| Test description | Type | Target file | Task |",
        "| --- | --- | --- | --- |",
        "| case 1 | Unit | `src/s1.test.ts` | 1 |",
        "| case 2 | Unit | `src/s2.test.ts` | 2 |",
        "",
      ].join("\n"),
    );
    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10" }));
    const r1 = await merge(...args([R1], 1));
    expect(r1.code).toBe(0);
    expect(r1.json).toMatchObject({ route: "fix", fixTasks: "3", appended: 1, round: 1 });

    // Round-1 challenge group (GROUP 2, TASK 3) remains open when round 2 reports a fresh finding.
    write(R2, report({ sev: "HIGH", loc: "src/b.ts:20" }));
    const r2 = await merge(...args([R2], 2));
    expect(r2.code).toBe(0);
    expect(r2.json).toMatchObject({ route: "fix", fixTasks: "4", appended: 1, round: 2 });
    const merged = read(PLAN);
    expect(merged).toContain("### TASK GROUP 2: Challenge round 1 findings");
    expect(merged).toContain("### TASK GROUP 3: Challenge round 2 findings");
    expect(checkPlanText(merged, planCaps(cwd)).problems).toEqual([]);
    expect(checkPlanText(merged.replaceAll("- [x]", "- [ ]"), planCaps(cwd)).problems).toEqual([]);
  });
});

describe("challenge finding goal mark", () => {
  const found = (over: Partial<Finding> = {}): Finding => ({
    severity: "MEDIUM",
    fixable: true,
    location: "src/a.ts:10",
    title: "Null deref",
    doneWhen: "guarded",
    tests: [],
    confidence: "likely",
    confidenceMarked: false,
    ...over,
  });

  it("parseFindings reads each finding's Goal mark", () => {
    const text = report(
      { sev: "MEDIUM", loc: "src/a.ts:1", goal: "in" },
      { sev: "MEDIUM", loc: "src/b.ts:2", goal: "out" },
      { sev: "HIGH", loc: "src/c.ts:3", goal: "unnamed-attacker" },
      { sev: "HIGH", loc: "src/d.ts:4" },
    );
    const parsed = parseFindings(text, R1, cwd);
    expect(parsed.map((f) => f.goal)).toEqual(["in", "out", "unnamed-attacker", undefined]);
    expect(parsed[3]).not.toHaveProperty("goal");
    expect(parsed.map((f) => f.location)).toEqual([
      "src/a.ts:1",
      "src/b.ts:2",
      "src/c.ts:3",
      "src/d.ts:4",
    ]);
  });

  it("refuses a finding whose Goal is not in, out or unnamed-attacker", async () => {
    write(PLAN, plan(2));
    write(R1, report({ sev: "MEDIUM", loc: "src/a.ts:10", goal: "maybe" }));
    const before = read(PLAN);
    const r = await merge(...args([R1]));
    expect(r.code).toBe(22);
    expect(r.err).toContain("TASK 1");
    expect(r.err).toContain("has a **Goal:** other than");
    expect(read(PLAN)).toBe(before);
    expect(deferrals()).toEqual([]);
  });

  it("findingGoal builds an unnamed-attacker finding at HIGH and defers it at MEDIUM", () => {
    expect(findingGoal({ severity: "HIGH", goal: "unnamed-attacker" })).toBe("in");
    expect(findingGoal({ severity: "MEDIUM", goal: "unnamed-attacker" })).toBe("out");
    expect(findingGoal({ severity: "LOW", goal: "unnamed-attacker" })).toBe("out");
  });

  it("findingGoal keeps a HIGH or CRITICAL finding in goal whatever its mark", () => {
    for (const severity of ["CRITICAL", "HIGH"] as const)
      for (const goal of ["in", "out", "unnamed-attacker", undefined] as const)
        expect(findingGoal({ severity, goal }), `${severity} ${goal}`).toBe("in");
    expect(findingGoal({ severity: "MEDIUM", goal: "out" })).toBe("out");
    expect(findingGoal({ severity: "LOW", goal: "out" })).toBe("out");
  });

  it("findingGoal reads a finding with no Goal mark as in goal", () => {
    for (const severity of ["CRITICAL", "HIGH", "MEDIUM", "LOW"] as const) {
      expect(findingGoal({ severity }), severity).toBe("in");
      expect(findingGoal({ severity, goal: "in" }), severity).toBe("in");
    }
  });

  it("merging two reports at one location keeps in goal over out", () => {
    // The out report comes first at the same severity: mergeFindings keeps the earlier finding then.
    const out = found({ goal: "out" });
    const marked = found({ goal: "in" });
    const unnamed = found({ goal: "unnamed-attacker" });
    expect(mergeFindings([[out], [marked]], new Set()).findings[0]!.goal).toBe("in");
    expect(mergeFindings([[marked], [out]], new Set()).findings[0]!.goal).toBe("in");
    // No mark counts as in goal, so it beats out too.
    const unmarked = mergeFindings([[out], [found()]], new Set()).findings;
    expect(unmarked).toHaveLength(1);
    expect(findingGoal(unmarked[0]!)).toBe("in");
    // unnamed-attacker sits between them.
    expect(mergeFindings([[out], [unnamed]], new Set()).findings[0]!.goal).toBe("unnamed-attacker");
    expect(mergeFindings([[unnamed], [marked]], new Set()).findings[0]!.goal).toBe("in");
  });

  /** One `challengeFindings` entry as `steps finish` writes it, goal included. */
  const snap = (
    location: string,
    over: { severity?: string; goal?: string } = {},
  ): Record<string, unknown> => ({
    severity: over.severity ?? "HIGH",
    location,
    title: `Fix ${location}`,
    goal: over.goal ?? "in",
  });
  /** `n` in-goal HIGH snapshot entries at distinct locations. */
  const snaps = (n: number) => Array.from({ length: n }, (_, k) => snap(`src/r1-${k + 1}.ts:1`));
  /** `n` HIGH findings for a round's report, at distinct locations. */
  const highs = (n: number, prefix = "src/a.ts") =>
    Array.from({ length: n }, (_, k) => ({ sev: "HIGH" as const, loc: `${prefix}:${k + 1}` }));
  /** The run's `status.jsonl`: its start row, an owner allowance when asked, then one `build-challenge` `step-done` row per round. */
  const trendStatus = (
    rounds: Array<{ round: number; findings?: unknown; artifacts?: string[] }>,
    allowance = false,
  ) => {
    const rows: Record<string, unknown>[] = [
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      ...(allowance
        ? [
            {
              type: "allowance-granted",
              workflow: "build",
              at: "2026-10-01T00:00:30Z",
              point: "build.challenge",
              value: 2,
            },
          ]
        : []),
      ...rounds.map((r, i) => ({
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        at: `2026-10-01T01:0${i}:00Z`,
        attempt: 1,
        round: r.round,
        verdict: "CONCERNS",
        failures: 0,
        ...(r.artifacts === undefined ? {} : { artifacts: r.artifacts }),
        ...(r.findings === undefined ? {} : { challengeFindings: r.findings }),
      })),
    ];
    write(`${LOG}/status.jsonl`, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
  };

  it("round 2 with as many in-goal findings as round 1 routes pause with trend stuck", async () => {
    write(PLAN, plan(2));
    // The LOW and out-of-goal entries are not counted: round 1 held two in-goal findings.
    trendStatus([
      {
        round: 1,
        findings: [
          ...snaps(2),
          snap("src/low.ts:1", { severity: "LOW" }),
          snap("src/out.ts:1", { severity: "MEDIUM", goal: "out" }),
        ],
      },
    ]);
    write(R1, report(...highs(2)));
    const r = await merge(...args([R1], 2));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "pause", trend: "stuck", inGoalCounts: "2->2" });
    expect(r.json.fixTasks).not.toBe("");
  });

  it("round 2 with more in-goal findings than round 1 routes pause with trend worse", async () => {
    write(PLAN, plan(2));
    trendStatus([{ round: 1, findings: snaps(1) }]);
    write(R1, report(...highs(3)));
    const r = await merge(...args([R1], 2));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "pause", trend: "worse", inGoalCounts: "1->3" });
  });

  it("round 2 with fewer in-goal findings than round 1 routes fix with trend closing", async () => {
    write(PLAN, plan(2));
    trendStatus([{ round: 1, findings: snaps(3) }]);
    write(R1, report(...highs(1)));
    const r = await merge(...args([R1], 2));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "fix", trend: "closing", inGoalCounts: "3->1" });
  });

  it("a round re-run by Step 11 counts the latest round-1 row as the baseline", async () => {
    write(PLAN, plan(2));
    trendStatus([
      { round: 1, findings: snaps(1) },
      { round: 1, findings: snaps(3) },
    ]);
    write(R1, report(...highs(1)));
    const r = await merge(...args([R1], 2));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "fix", trend: "closing", inGoalCounts: "3->1" });
  });

  it("no round-1 snapshot prints trend unknown and routes as before", async () => {
    write(PLAN, plan(2));
    // The run started, but no build-challenge row recorded a snapshot.
    trendStatus([]);
    write(R1, report(...highs(2)));
    const r = await merge(...args([R1], 2));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "fix", trend: "unknown" });
    // A row whose snapshot is not an array reads the same.
    trendStatus([{ round: 1, findings: null }]);
    const again = await merge(...args([R1], 2));
    expect(again.json).toMatchObject({ trend: "unknown" });
  });

  it("the trend drops accepted locations from both rounds' counts", async () => {
    write(PLAN, plan(2));
    trendStatus([{ round: 1, findings: [...snaps(2), snap("src/acc.ts:5")] }]);
    write(
      `${LOG}/build-decision-1-1.md`,
      [
        "Status: DECIDED",
        "Question: CHALLENGE",
        "",
        "**Q1 — Wrong target in `src/acc.ts:5`:** known limit.",
        "Decision: Accept — yes",
        "",
      ].join("\n"),
    );
    // Round 2 reports the accepted location again plus two others: counting the accepted entry
    // in round 1 would read 3->2 (closing); dropped from both it reads 2->2.
    write(R1, report(...highs(2), { sev: "HIGH", loc: "src/acc.ts:5" }));
    const r = await merge(...args([R1], 2));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      dropped: 1,
      route: "pause",
      trend: "stuck",
      inGoalCounts: "2->2",
    });
  });

  it("round 1 prints trend first-round and never pauses on it", async () => {
    write(PLAN, plan(2));
    write(R1, report(...highs(3)));
    const r = await merge(...args([R1], 1));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "fix", trend: "first-round" });
  });

  it("round 3 compares its in-goal count with the first recorded round", async () => {
    write(PLAN, plan(2));
    trendStatus(
      [
        { round: 1, findings: snaps(3) },
        { round: 2, findings: snaps(1) },
      ],
      true,
    );
    write(R1, report(...highs(2)));
    const r = await merge(...args([R1], 3));
    expect(r.code).toBe(0);
    // Against round 2 (1->2) this would read worse; against round 1 it is 3->2.
    expect(r.json).toMatchObject({ route: "fix", trend: "closing", inGoalCounts: "3->2" });
  });

  it("re-running the round-2 merge on the same reports prints the same route and trend", async () => {
    write(PLAN, plan(2));
    trendStatus([{ round: 1, findings: snaps(2) }]);
    write(R1, report(...highs(2)));
    const first = await merge(...args([R1], 2));
    expect(first.json).toMatchObject({ route: "pause", trend: "stuck", inGoalCounts: "2->2" });
    const second = await merge(...args([R1], 2));
    expect(second.code).toBe(0);
    expect(second.json).toMatchObject({ route: "pause", trend: "stuck", inGoalCounts: "2->2" });
    expect(second.json.appended).toBe(0);
  });

  it("round 2 with a reviewer round 1 did not run reads trend unknown", async () => {
    write(PLAN, plan(2));
    // Round 1 ran only the security reviewer; round 2 runs both, so the counts are not comparable.
    trendStatus([{ round: 1, findings: snaps(1), artifacts: [R2] }]);
    write(R1, report({ sev: "HIGH", loc: "src/x.ts:1" }));
    write(R2, report({ sev: "HIGH", loc: "src/y.ts:1" }));
    const r = await merge(...args([R1, R2], 2));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ route: "fix", trend: "unknown" });
    expect(r.json.route).not.toBe("pause");
  });

  it("a round-2 overflow merge prints trend and inGoalCounts", async () => {
    write(PLAN, plan(11));
    trendStatus([{ round: 1, findings: snaps(15) }]);
    write(R1, report(...highs(13)));
    const r = await merge(...args([R1], 2));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      route: "pause",
      overflow: 13,
      appended: 0,
      trend: "closing",
      inGoalCounts: "15->13",
    });
  });
});

describe("bkit challenge gate", () => {
  const stat = (linesChanged: number, filesChanged: number) => ({
    linesChanged,
    filesChanged,
    linesAdded: linesChanged,
    linesDeleted: 0,
  });

  it("challenge-1 skipped below threshold", () => {
    expect(CHALLENGE_SMALL).toEqual({ lines: 300, files: 10 });
    const small = { size: "small", skipped: true, agents: ["bkit-build-challenge-2"] };
    const large = {
      size: "large",
      skipped: false,
      agents: ["bkit-build-challenge-1", "bkit-build-challenge-2"],
    };
    expect(challengeGate(stat(299, 9))).toEqual(small);
    expect(challengeGate(stat(0, 0))).toEqual(small);
    expect(challengeGate(stat(300, 9))).toEqual(large);
    expect(challengeGate(stat(299, 10))).toEqual(large);
  });

  const g = (...argv: string[]) =>
    spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...argv], {
      cwd,
      encoding: "utf-8",
    }).stdout.trim();
  const commitAll = (msg: string) => {
    g("add", "-A");
    g("commit", "-q", "-m", msg);
  };
  async function gate(...argv: string[]) {
    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand(["challenge", "gate", ...argv, "--json"], [challengeCommand], {
      classicVerbs: new Set(),
      cwd,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    });
    return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
  }
  const STATUS = `${LOG}/status.jsonl`;
  const rows = () =>
    read(STATUS)
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>);

  it("challenge gate writes a challenge-gate row", async () => {
    g("init", "-q", "-b", "dev");
    write("src/a.ts", "a\n");
    write(STATUS, "");
    commitAll("base");
    g("update-ref", "refs/remotes/origin/dev", "HEAD");
    g("checkout", "-q", "-b", "feat/1-x");
    write("src/a.ts", "a\nb\nc\n");
    write(PLAN, plan(40));
    commitAll("work");

    const r = await gate(`--file=${STATUS}`);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      size: "small",
      skipped: true,
      linesChanged: 2,
      filesChanged: 1,
      agents: "bkit-build-challenge-2",
    });
    const row = rows().at(-1)!;
    expect(row).toMatchObject({
      type: "challenge-gate",
      workflow: "build",
      range: "origin/dev...HEAD",
      linesChanged: 2,
      filesChanged: 1,
      size: "small",
      skipped: true,
      limit: { lines: 300, files: 10 },
    });
    expect(typeof row.at).toBe("string");

    write("src/big.ts", Array.from({ length: 300 }, (_, i) => `line ${i}`).join("\n") + "\n");
    commitAll("more");
    const again = await gate(`--file=${STATUS}`);
    expect(again.json).toMatchObject({ size: "large", skipped: false });
    expect(rows().filter((x) => x.type === "challenge-gate")).toHaveLength(2);
  });

  it("challenge gate fetches origin dev first, so dev's own changes do not count", async () => {
    const remote = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-challenge-remote-")),
    );
    try {
      g("init", "-q", "-b", "dev");
      write("src/a.ts", "a\n");
      write(STATUS, "");
      commitAll("base");
      spawnSync("git", ["init", "-q", "--bare", remote]);
      g("remote", "add", "origin", remote);
      g("push", "-q", "origin", "dev");
      g("fetch", "-q", "origin");
      // dev moves on with a large change the branch then picks up by merging it.
      g("checkout", "-q", "-b", "other");
      write("src/big.ts", Array.from({ length: 300 }, (_, i) => `line ${i}`).join("\n") + "\n");
      commitAll("dev work");
      g("push", "-q", "origin", "other:dev");
      g("update-ref", "refs/remotes/origin/dev", g("rev-parse", "dev"));
      g("checkout", "-q", "-b", "feat", "other");
      write("src/a.ts", "a\nb\n");
      commitAll("work");

      const r = await gate(`--file=${STATUS}`);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ size: "small", linesChanged: 1, filesChanged: 1 });
    } finally {
      fs.rmSync(remote, { recursive: true, force: true });
    }
  });

  it("challenge gate measures against the local origin/dev when the fetch fails", async () => {
    g("init", "-q", "-b", "dev");
    write("src/a.ts", "a\n");
    write(STATUS, "");
    commitAll("base");
    g("update-ref", "refs/remotes/origin/dev", "HEAD");
    g("checkout", "-q", "-b", "feat/1-x");
    write("src/a.ts", "a\nb\n");
    commitAll("work");
    const r = await gate(`--file=${STATUS}`);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ size: "small", linesChanged: 1 });
    expect(r.err).toContain("git fetch origin dev failed");
  });

  it("challenge gate without --base sizes only the branch's own lines", async () => {
    g("init", "-q", "-b", "dev");
    write("src/a.ts", "a\n");
    write(STATUS, "");
    commitAll("base");
    g("update-ref", "refs/remotes/origin/dev", "HEAD");
    // Local dev is ahead of origin/dev by a large commit the branch is cut from.
    write("src/big.ts", Array.from({ length: 300 }, (_, i) => `line ${i}`).join("\n") + "\n");
    commitAll("unpushed dev work");
    g("checkout", "-q", "-b", "feat");
    write("src/a.ts", "a\nb\n");
    commitAll("work");

    const r = await gate(`--file=${STATUS}`);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      size: "small",
      skipped: true,
      linesChanged: 1,
      filesChanged: 1,
    });
  });

  it("challenge gate exits 5 when --base names no commit", async () => {
    g("init", "-q", "-b", "dev");
    write(STATUS, "");
    commitAll("base");
    const r = await gate(`--file=${STATUS}`, "--base=origin/nope");
    expect(r.code).toBe(5);
    expect(rows()).toEqual([]);
  });
});

describe("bkit challenge merge — shared findings integration", () => {
  interface RichFinding extends F {
    confidence?: "proven" | "likely" | "possible";
    evidence?: string;
    prior?: string;
  }

  const richBlock = (f: RichFinding, n: number) => {
    const parts = [
      `**Severity:** ${f.sev}`,
      "**Class:** mechanical",
      `**Fixable:** ${f.fixable === false ? "false" : "true"}`,
      `**Location:** \`${f.loc}\``,
    ];
    if (f.goal !== undefined) parts.push(`**Goal:** ${f.goal}`);
    if (f.confidence !== undefined) parts.push(`**Confidence:** ${f.confidence}`);
    if (f.evidence !== undefined) parts.push(`**Evidence:** ${f.evidence}`);
    if (f.prior !== undefined) parts.push(`**Prior:** ${f.prior}`);
    return [
      `<!-- bkit:task ${n} start -->`,
      `- [ ] **TASK ${n}:** ${f.title ?? `Fix ${f.loc}`}`,
      `  ${parts.join(" · ")}`,
      `  - **DONE WHEN:** the bug at ${f.loc} is gone`,
      "  - **TEST FIRST:**",
      ...(f.tests ?? [`\`src/a.test.ts\` \`guards ${f.loc}\` fails on the bug at ${f.loc}`]).map(
        (t) => `    - ${t}`,
      ),
      `<!-- bkit:task ${n} end -->`,
    ].join("\n");
  };

  const richReport = (...findings: RichFinding[]) => {
    const worst = findings.some((f) => f.sev === "CRITICAL")
      ? "FAIL"
      : findings.length > 0
        ? "CONCERNS"
        : "PASS";
    return [
      `Verdict: ${worst}`,
      `Failures: ${findings.filter((f) => f.sev === "CRITICAL").length}`,
      "",
      "<!-- verdict:end -->",
      "",
      "# Build Challenge",
      "",
      "## Findings Log",
      "",
      ...findings.map((f, i) => richBlock(f, i + 1)),
      "",
      "## Notes",
      "",
      "None.",
      "",
    ].join("\n");
  };

  const writeStatus = (entries: Array<Record<string, unknown>>) =>
    write(`${LOG}/status.jsonl`, entries.map((e) => JSON.stringify(e)).join("\n") + "\n");

  const findIdsInAdditiveFields = (json: Record<string, unknown>): string[] => {
    const base = new Set(["route", "fixTasks", "overflowLocations", "plan", "reopened", "trend"]);
    const found: string[] = [];
    for (const [k, v] of Object.entries(json)) {
      if (base.has(k)) continue;
      const matches = JSON.stringify(v).match(/\bC\d+-\d+\b/g);
      if (matches) found.push(...matches);
    }
    return [...new Set(found)];
  };

  it("challenge merge routes validate for unchecked possible HIGH or CRITICAL without modifying plan", async () => {
    write(PLAN, plan(2));
    writeStatus([{ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" }]);
    const before = read(PLAN);

    write(
      R1,
      richReport(
        { sev: "HIGH", loc: "src/h.ts:10", title: "Possible high bug", confidence: "possible" },
        { sev: "MEDIUM", loc: "src/m.ts:20", title: "Likely medium bug", confidence: "likely" },
      ),
    );
    const highRes = await merge(...args([R1], 1));
    expect(highRes.code, highRes.err).toBe(0);
    expect(highRes.json).toMatchObject({
      route: "validate",
      needsValidation: 1,
      appended: 0,
      fixTasks: "",
    });
    expect(read(PLAN)).toBe(before);

    write(
      R1,
      richReport({
        sev: "CRITICAL",
        loc: "src/c.ts:5",
        title: "Possible critical bug",
        confidence: "possible",
      }),
    );
    const critRes = await merge(...args([R1], 1));
    expect(critRes.code, critRes.err).toBe(0);
    expect(critRes.json).toMatchObject({
      route: "validate",
      needsValidation: 1,
      appended: 0,
      fixTasks: "",
    });
    expect(read(PLAN)).toBe(before);
  });

  it("challenge merge excludes rejected findings from plan and builds confirmed and unsettled findings", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      richReport(
        { sev: "HIGH", loc: "src/rej.ts:10", title: "False positive", confidence: "possible" },
        { sev: "HIGH", loc: "src/conf.ts:20", title: "Real null deref", confidence: "possible" },
        { sev: "HIGH", loc: "src/uns.ts:30", title: "Unsettled race", confidence: "possible" },
      ),
    );
    writeStatus([
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:01:00Z",
        id: "C1-1",
        key: "src/rej.ts:10|HIGH|False positive",
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "ran",
        why: "guard handles null",
        evidence: { run: "pnpm test", files: ["src/rej.ts"] },
        sha: "",
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:02:00Z",
        id: "C1-2",
        key: "src/conf.ts:20|HIGH|Real null deref",
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "confirmed",
        basis: "ran",
        why: "reproduced TypeError",
        evidence: { run: "pnpm test", files: ["src/conf.ts"] },
        sha: "",
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:03:00Z",
        id: "C1-3",
        key: "src/uns.ts:30|HIGH|Unsettled race",
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "unsettled",
        basis: "ran",
        why: "timing could not be forced",
        evidence: { run: "pnpm test", files: ["src/uns.ts"] },
        sha: "",
      },
    ]);

    const r = await merge(...args([R1], 1));
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      route: "fix",
      rejected: 1,
      needsValidation: 0,
      appended: 2,
    });
    const updatedPlan = read(PLAN);
    expect(updatedPlan).not.toContain("False positive");
    expect(updatedPlan).not.toContain("src/rej.ts:10");
    expect(updatedPlan).toContain("Real null deref");
    expect(updatedPlan).toContain("Unsettled race");
  });

  it("challenge merge keeps a second distinct finding on the same line when one is accepted by id and key", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      richReport(
        {
          sev: "HIGH",
          loc: "src/same.ts:10",
          title: "First bug on line 10",
          confidence: "likely",
        },
        {
          sev: "HIGH",
          loc: "src/same.ts:10",
          title: "Second bug on line 10",
          confidence: "likely",
        },
        {
          sev: "HIGH",
          loc: "src/legacy.ts:5",
          title: "Legacy accepted bug",
          confidence: "likely",
        },
      ),
    );
    writeStatus([
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        at: "2026-10-01T00:01:00Z",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        failures: 0,
        challengeFindings: [
          {
            id: "C1-1",
            key: "src/same.ts:10|HIGH|First bug on line 10",
            severity: "HIGH",
            location: "src/same.ts:10",
            title: "First bug on line 10",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: "src/same.ts:10|HIGH|Second bug on line 10",
            severity: "HIGH",
            location: "src/same.ts:10",
            title: "Second bug on line 10",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
          {
            id: "C1-3",
            key: "src/legacy.ts:5|HIGH|Legacy accepted bug",
            severity: "HIGH",
            location: "src/legacy.ts:5",
            title: "Legacy accepted bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
    ]);
    write(
      `${LOG}/build-decision-1-1.md`,
      [
        "Status: DECIDED",
        "Question: CHALLENGE",
        "Run: 2026-10-01T00:00:00Z",
        "",
        "**Q1 — Task 3 C1-1 [src/same.ts:10]:** First bug on line 10.",
        "Options: A) Accept / B) Fix now",
        "Decision: A) Accept — acceptable risk",
        "",
        "**Q2 — Legacy bug in `src/legacy.ts:5`:** pre-P-1 item without finding id.",
        "Options: A) Accept / B) Fix now",
        "Decision: A) Accept — legacy accept",
        "",
      ].join("\n"),
    );

    const r = await merge(...args([R1], 1));
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      route: "fix",
      dropped: 2,
      appended: 1,
    });
    const updatedPlan = read(PLAN);
    expect(updatedPlan).toContain("Second bug on line 10");
    expect(updatedPlan).not.toContain("First bug on line 10");
    expect(updatedPlan).not.toContain("Legacy accepted bug");
  });

  it("challenge merge derives stable ids across resume, exposes task and overflow ids, and prints all new counts in JSON and stderr", async () => {
    write(PLAN, plan(2));
    writeStatus([
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        at: "2026-10-01T00:01:00Z",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        failures: 0,
        artifacts: [R1],
        challengeFindings: [
          {
            id: "C1-1",
            key: "src/a.ts:10|HIGH|Alpha bug",
            severity: "HIGH",
            location: "src/a.ts:10",
            title: "Alpha bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: "src/b.ts:20|HIGH|Beta bug",
            severity: "HIGH",
            location: "src/b.ts:20",
            title: "Beta bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
    ]);
    write(
      R1,
      richReport(
        {
          sev: "HIGH",
          loc: "src/a.ts:10",
          title: "Alpha bug",
          confidence: "likely",
          prior: "C1-1",
        },
        {
          sev: "HIGH",
          loc: "src/c.ts:30",
          title: "Gamma bug",
          prior: "C9-9",
        },
      ),
    );

    const first = await merge(...args([R1], 2));
    expect(first.code, first.err).toBe(0);
    expect(first.json).toMatchObject({
      needsValidation: 0,
      rejected: 0,
      cameBack: 1,
      new: 1,
      matchedByText: 0,
      matchedBySeverity: 0,
      unknownPrior: 1,
      unmarkedConfidence: 1,
      overBudget: 0,
      widened: 0,
    });
    for (const label of [
      "needsValidation",
      "rejected",
      "cameBack",
      "new",
      "matchedByText",
      "matchedBySeverity",
      "unknownPrior",
      "unmarkedConfidence",
      "overBudget",
      "widened",
    ]) {
      expect(first.err).toContain(label);
    }
    const firstIds = findIdsInAdditiveFields(first.json as Record<string, unknown>);
    expect(firstIds).toContain("C1-1");
    expect(firstIds).toContain("C2-2");

    // Re-running on resume yields identical finding ids.
    const resumed = await merge(...args([R1], 2));
    expect(resumed.code, resumed.err).toBe(0);
    expect(findIdsInAdditiveFields(resumed.json as Record<string, unknown>)).toEqual(firstIds);

    // Overflow exposes finding ids additively alongside overflowLocations.
    write(PLAN, plan(11));
    writeStatus([{ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" }]);
    const overflowFindings: RichFinding[] = Array.from({ length: 13 }, (_, k) => ({
      sev: "HIGH",
      loc: `src/ov.ts:${k + 1}`,
      title: `Overflow bug ${k + 1}`,
      confidence: "likely",
    }));
    write(R1, richReport(...overflowFindings));
    const ov = await merge(...args([R1], 1));
    expect(ov.code, ov.err).toBe(0);
    expect(ov.json.overflow).toBe(13);
    const ovIds = findIdsInAdditiveFields(ov.json as Record<string, unknown>);
    expect(ovIds).toContain("C1-1");
    expect(ovIds).toContain("C1-13");
  });

  it("challenge merge keeps severity pairs and settles both with one finding-check row", async () => {
    write(PLAN, plan(2));
    write(
      R1,
      richReport({
        sev: "HIGH",
        loc: "src/dup.ts:10",
        title: "Missing auth check",
        confidence: "possible",
      }),
    );
    write(
      R2,
      richReport({
        sev: "CRITICAL",
        loc: "src/dup.ts:10",
        title: "Missing auth check",
        confidence: "possible",
      }),
    );
    writeStatus([{ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" }]);

    const beforeCheck = await merge(...args([R1, R2], 1));
    expect(beforeCheck.code, beforeCheck.err).toBe(0);
    expect(beforeCheck.json).toMatchObject({
      route: "validate",
      needsValidation: 2,
      matchedBySeverity: 1,
    });

    writeStatus([
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:01:00Z",
        id: "C1-1",
        key: "src/dup.ts:10|HIGH|Missing auth check",
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "ran",
        why: "auth middleware covers this route",
        evidence: { run: "pnpm test", files: ["src/dup.ts"] },
        sha: "",
      },
    ]);

    const afterCheck = await merge(...args([R1, R2], 1));
    expect(afterCheck.code, afterCheck.err).toBe(0);
    expect(afterCheck.json).toMatchObject({
      route: "none",
      needsValidation: 0,
      rejected: 2,
      matchedBySeverity: 1,
      appended: 0,
    });
  });

  it("roundTrend inGoalCount filters accepted findings by key instead of bare location", async () => {
    write(PLAN, plan(2));
    writeStatus([
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        at: "2026-10-01T00:01:00Z",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        failures: 0,
        artifacts: [R1],
        challengeFindings: [
          {
            id: "C1-1",
            key: "src/same.ts:10|HIGH|First bug",
            severity: "HIGH",
            location: "src/same.ts:10",
            title: "First bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: "src/same.ts:10|HIGH|Second bug",
            severity: "HIGH",
            location: "src/same.ts:10",
            title: "Second bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
    ]);
    write(
      `${LOG}/build-decision-1-1.md`,
      [
        "Status: DECIDED",
        "Question: CHALLENGE",
        "Run: 2026-10-01T00:00:00Z",
        "",
        "**Q1 — Task 3 C1-1 [src/same.ts:10]:** First bug.",
        "Options: A) Accept / B) Fix now",
        "Decision: A) Accept — acceptable",
        "",
      ].join("\n"),
    );
    write(
      R1,
      richReport({
        sev: "HIGH",
        loc: "src/same.ts:10",
        title: "Second bug",
        confidence: "likely",
        prior: "C1-2",
      }),
    );

    const r = await merge(...args([R1], 2));
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      route: "pause",
      trend: "stuck",
      inGoalCounts: "1->1",
      appended: 1,
    });
  });

  it("challenge merge proceeds to build over-budget unsettled findings once maxPerGroup checks are spent", async () => {
    write(PLAN, plan(2));
    write(
      "package.json",
      JSON.stringify({ bkit: { workflows: { plan: { tasks: { maxPerGroup: 1 } } } } }),
    );
    write(
      R1,
      richReport(
        {
          sev: "HIGH",
          loc: "src/budget.ts:10",
          title: "First suspect bug",
          confidence: "possible",
        },
        {
          sev: "HIGH",
          loc: "src/budget.ts:20",
          title: "Second suspect bug",
          confidence: "possible",
        },
      ),
    );
    writeStatus([
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:01:00Z",
        id: "C1-1",
        key: "src/budget.ts:10|HIGH|First suspect bug",
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "ran",
        why: "repro disproved",
        evidence: { run: "pnpm test", files: ["src/budget.ts"] },
        sha: "",
      },
    ]);

    const r = await merge(...args([R1], 1));
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      route: "fix",
      needsValidation: 0,
      rejected: 1,
      overBudget: 1,
      appended: 1,
    });
  });

  it("challenge merge resets round-1 checked finding to needs-validation in round 2 when evidence.files were touched", async () => {
    write(PLAN, plan(2));
    write("src/stale.ts", "export const v = 1;\n");
    const git = (gitArgs: string[]) =>
      spawnSync("git", gitArgs, {
        cwd,
        encoding: "utf-8",
        env: {
          ...process.env,
          GIT_AUTHOR_NAME: "Test",
          GIT_AUTHOR_EMAIL: "test@example.com",
          GIT_COMMITTER_NAME: "Test",
          GIT_COMMITTER_EMAIL: "test@example.com",
        },
      });
    git(["init"]);
    git(["add", "src/stale.ts"]);
    git(["commit", "-m", "initial"]);
    const sha1 = git(["rev-parse", "HEAD"]).stdout.trim();

    // Touch evidence file after round-1 check.
    write("src/stale.ts", "export const v = 2;\n");

    write(
      R1,
      richReport({
        sev: "HIGH",
        loc: "src/stale.ts:1",
        title: "Stale suspect bug",
        confidence: "possible",
        prior: "C1-1",
      }),
    );
    const baseRows = [
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        at: "2026-10-01T00:01:00Z",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        failures: 0,
        artifacts: [R1],
        challengeFindings: [
          {
            id: "C1-1",
            key: "src/stale.ts:1|HIGH|Stale suspect bug",
            severity: "HIGH",
            location: "src/stale.ts:1",
            title: "Stale suspect bug",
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
        key: "src/stale.ts:1|HIGH|Stale suspect bug",
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "ran",
        why: "not reproducible in round 1",
        evidence: { run: "pnpm test", files: ["src/stale.ts"] },
        sha: sha1,
      },
    ];
    writeStatus(baseRows);

    const staleRes = await merge(...args([R1], 2));
    expect(staleRes.code, staleRes.err).toBe(0);
    expect(staleRes.json).toMatchObject({
      route: "validate",
      needsValidation: 1,
      rejected: 0,
      widened: 1,
    });

    // Re-checking in round 2 at the updated commit settles the finding again and clears widened.
    git(["add", "src/stale.ts"]);
    git(["commit", "-m", "round-2 edit"]);
    const sha2 = git(["rev-parse", "HEAD"]).stdout.trim();
    writeStatus([
      ...baseRows,
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:03:00Z",
        id: "C1-1",
        key: "src/stale.ts:1|HIGH|Stale suspect bug",
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "rejected",
        basis: "ran",
        why: "still not reproducible in round 2",
        evidence: { run: "pnpm test", files: ["src/stale.ts"] },
        sha: sha2,
      },
    ]);
    const settledRes = await merge(...args([R1], 2));
    expect(settledRes.code, settledRes.err).toBe(0);
    expect(settledRes.json).toMatchObject({
      route: "none",
      needsValidation: 0,
      rejected: 1,
      widened: 0,
    });
  });

  it("resolveAcceptedFindings resolves renumbered ids against the build-challenge row preceding decision-counts", async () => {
    write(PLAN, plan(2));
    const decisionPath = `${LOG}/build-decision-1-1.md`;
    writeStatus([
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        at: "2026-10-01T00:01:00Z",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        failures: 0,
        artifacts: [R1],
        challengeFindings: [
          {
            id: "C1-1",
            key: "src/renum.ts:10|HIGH|Original accepted bug",
            severity: "HIGH",
            location: "src/renum.ts:10",
            title: "Original accepted bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:02:00Z",
        file: decisionPath,
        questions: 1,
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-10-01T00:02:10Z",
        file: decisionPath,
        q: 1,
        answer: "A",
        by: "owner",
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        at: "2026-10-01T00:03:00Z",
        attempt: 2,
        round: 1,
        verdict: "CONCERNS",
        failures: 0,
        artifacts: [R1],
        challengeFindings: [
          {
            id: "C1-1",
            key: "src/renum.ts:10|HIGH|Renumbered new bug",
            severity: "HIGH",
            location: "src/renum.ts:10",
            title: "Renumbered new bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: "src/renum.ts:10|HIGH|Original accepted bug",
            severity: "HIGH",
            location: "src/renum.ts:10",
            title: "Original accepted bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
    ]);
    // No Attempt: header — pause attempt must be resolved from the build-challenge row preceding decision-counts.
    write(
      decisionPath,
      [
        "Question: CHALLENGE",
        "From: challenge",
        "Run: 2026-10-01T00:00:00Z",
        "",
        "**Q1 — Task 3 C1-1 [src/renum.ts:10]:** Original accepted bug.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — acceptable (step 5)",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n"),
    );
    write(
      R1,
      richReport(
        {
          sev: "HIGH",
          loc: "src/renum.ts:10",
          title: "Renumbered new bug",
          confidence: "likely",
        },
        {
          sev: "HIGH",
          loc: "src/renum.ts:10",
          title: "Original accepted bug",
          confidence: "likely",
        },
      ),
    );

    const r = await merge(...args([R1], 1));
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      route: "fix",
      dropped: 1,
      appended: 1,
    });
    const planText = fs.readFileSync(path.join(cwd, PLAN), "utf-8");
    expect(planText).toContain("Renumbered new bug");
    expect(planText).not.toContain("Original accepted bug");
  });

  it("challenge merge emits validationFindings with id and key in severity-then-report order when routing validate", async () => {
    write(PLAN, plan(2));
    writeStatus([{ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" }]);
    write(
      R1,
      richReport(
        {
          sev: "HIGH",
          loc: "src/h.ts:10",
          title: "Possible high race",
          confidence: "possible",
        },
        {
          sev: "CRITICAL",
          loc: "src/c.ts:5",
          title: "Possible critical leak",
          confidence: "possible",
        },
      ),
    );
    const r = await merge(...args([R1], 1));
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      route: "validate",
      needsValidation: 2,
    });
    const vf = r.json?.validationFindings as Array<Record<string, unknown>>;
    expect(vf).toHaveLength(2);
    expect(vf[0]).toMatchObject({
      severity: "CRITICAL",
      location: "src/c.ts:5",
      title: "Possible critical leak",
    });
    expect(typeof vf[0].id).toBe("string");
    expect(typeof vf[0].key).toBe("string");
    expect(vf[1]).toMatchObject({
      severity: "HIGH",
      location: "src/h.ts:10",
      title: "Possible high race",
    });
    expect(typeof vf[1].id).toBe("string");
    expect(typeof vf[1].key).toBe("string");
  });

  it("resolveAcceptedFindings ignores sibling ids in question prose and preserves legacy accepts containing alphanumeric dash tokens", () => {
    const key1 = "src/a.ts:10|HIGH|Accepted primary bug";
    const key2 = "src/a.ts:20|HIGH|Unaccepted sibling bug";
    const keyR2 = "src/r2.ts:40|HIGH|Later round bug";
    const decisionRel = `${LOG}/build-decision-1-1.md`;
    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-10-01T00:01:00Z",
        round: 1,
        attempt: 1,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:10",
            title: "Accepted primary bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: key2,
            severity: "HIGH",
            location: "src/a.ts:20",
            title: "Unaccepted sibling bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:02:00Z",
        file: decisionRel,
        pause: "CHALLENGE",
        items: 3,
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-10-01T00:03:00Z",
        file: decisionRel,
        q: 1,
        answer: "A",
        by: "owner",
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-10-01T00:03:01Z",
        file: decisionRel,
        q: 2,
        answer: "A",
        by: "owner",
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-10-01T00:03:02Z",
        file: decisionRel,
        q: 3,
        answer: "A",
        by: "owner",
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-10-01T00:10:00Z",
        round: 2,
        attempt: 2,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C2-1",
            key: keyR2,
            severity: "HIGH",
            location: "src/r2.ts:40",
            title: "Later round bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
    ];
    write(`${LOG}/status.jsonl`, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    write(
      decisionRel,
      [
        "Question: CHALLENGE",
        "From: challenge",
        "Run: 2026-10-01T00:00:00Z",
        "Attempt: 1",
        "",
        "**Q1 — Task 3 C1-1 [src/a.ts:10]:** Related to sibling C1-2 in src/a.ts:20.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — acceptable (step 5)",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
        "**Q2 — Legacy finding [src/legacy.ts:30]:** Mentions token V1-2 in prose.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — acceptable (step 5)",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
        "**Q3 — Task 4 C2-1 [src/r2.ts:40]:** Unknown in attempt 1 snapshot.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — acceptable (step 5)",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n"),
    );

    const accepted = resolveAcceptedFindings({
      decisionFiles: [decisionRel],
      read: readIf,
      cwd,
      rows,
      workflow: "build",
    });

    expect(accepted.keys.has(key1)).toBe(true);
    expect(accepted.keys.has(key2)).toBe(false);
    expect(accepted.keys.has(keyR2)).toBe(false);
    expect(accepted.locations.has("src/legacy.ts:30")).toBe(true);
  });

  it("challenge merge ignores superseded round-1 checks with unresolved sha when round 2 holds a fresh check", async () => {
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    const git = (...argv: string[]) => {
      const res = spawnSync("git", argv, { cwd, env, encoding: "utf-8" });
      expect(res.status, `git ${argv.join(" ")} failed: ${res.stderr}`).toBe(0);
      return res.stdout.trim();
    };
    git("init", "-q", "-b", "feat/1237-test");
    git("config", "commit.gpgsign", "false");
    write("src/superseded.ts", "export const s = 1;\n");
    write("src/unaffected.ts", "export const u = 1;\n");
    git("add", "src/superseded.ts", "src/unaffected.ts");
    git("commit", "-q", "-m", "init");
    const validSha = git("rev-parse", "HEAD");

    const key1 = findingKey("src/superseded.ts:1", "HIGH", "Superseded bug");
    const key2 = findingKey("src/unaffected.ts:1", "HIGH", "Unaffected bug");

    write(PLAN, plan(2));
    writeStatus([
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-10-01T00:01:00Z",
        round: 1,
        attempt: 1,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/superseded.ts:1",
            title: "Superseded bug",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: key2,
            severity: "HIGH",
            location: "src/unaffected.ts:1",
            title: "Unaffected bug",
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
        key: key1,
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "ran",
        why: "round 1 rejected before rebase",
        evidence: { run: "pnpm test", files: ["src/superseded.ts"] },
        sha: "000000000000000000000000000000000000dead",
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:02:30Z",
        id: "C1-2",
        key: key2,
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "ran",
        why: "round 1 unaffected finding rejected",
        evidence: { run: "pnpm test", files: ["src/unaffected.ts"] },
        sha: validSha,
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:05:00Z",
        id: "C1-1",
        key: key1,
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "rejected",
        basis: "ran",
        why: "round 2 fresh rejection supersedes round 1",
        evidence: { run: "pnpm test", files: ["src/superseded.ts"] },
        sha: validSha,
      },
    ]);

    write(
      R1,
      richReport(
        {
          sev: "HIGH",
          loc: "src/superseded.ts:1",
          title: "Superseded bug",
          goal: "in",
          confidence: "possible",
          prior: "C1-1",
        },
        {
          sev: "HIGH",
          loc: "src/unaffected.ts:1",
          title: "Unaffected bug",
          goal: "in",
          confidence: "possible",
          prior: "C1-2",
        },
      ),
    );

    const res = await merge(...args([R1], 2));
    expect(res.code, res.err).toBe(0);
    expect(res.json).toMatchObject({
      route: "none",
      needsValidation: 0,
      rejected: 2,
      widened: 0,
    });
  });

  it("resolveAcceptedFindings matches finding ids only in item title and ignores non-CHALLENGE pauses like UNPROVEN", () => {
    const key1 = findingKey("src/a.ts:10", "HIGH", "Accepted challenge bug");
    const key2 = findingKey("src/a.ts:20", "HIGH", "Sibling challenge bug");
    const key3 = findingKey("src/crit.ts:30", "CRITICAL", "Unrelated critical bug");
    const challengeDec = `${LOG}/build-decision-1-1.md`;
    const unprovenDec = `${LOG}/build-decision-1-2.md`;
    const legacyDec = `${LOG}/build-decision-1-3.md`;

    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-10-01T00:01:00Z",
        round: 1,
        attempt: 1,
        verdict: "FAIL",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:10",
            title: "Accepted challenge bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: key2,
            severity: "HIGH",
            location: "src/a.ts:20",
            title: "Sibling challenge bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
          {
            id: "C1-3",
            key: key3,
            severity: "CRITICAL",
            location: "src/crit.ts:30",
            title: "Unrelated critical bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:02:00Z",
        file: challengeDec,
        pause: "CHALLENGE",
        items: 1,
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-10-01T00:02:30Z",
        file: challengeDec,
        q: 1,
        answer: "A",
        by: "owner",
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:03:00Z",
        file: unprovenDec,
        pause: "UNPROVEN",
        items: 1,
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-10-01T00:03:30Z",
        file: unprovenDec,
        q: 1,
        answer: "A",
        by: "worker",
      },
    ];
    write(`${LOG}/status.jsonl`, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");

    write(
      challengeDec,
      [
        "Question: CHALLENGE",
        "From: challenge",
        "Run: 2026-10-01T00:00:00Z",
        "Attempt: 1",
        "",
        "**Q1 — Task 3 C1-1 [src/a.ts:10]:** Mentions sibling C1-2 in src/a.ts:20 in prose.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — acceptable (step 5)",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n"),
    );

    write(
      unprovenDec,
      [
        "Question: UNPROVEN",
        "From: tests",
        "Run: 2026-10-01T00:00:00Z",
        "Attempt: 1",
        "",
        "**Q1 — Unproven test for C1-3 [src/crit.ts:30]:** Test could not prove red.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — rewrite the test",
        "Recommended: A) Accept — acceptable (step 5)",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n"),
    );

    write(
      legacyDec,
      [
        "Status: DECIDED",
        "",
        "**Q1 — Legacy headerless finding [src/legacy.ts:44]:** Accepted without Question/From header.",
        "Decision: Accept — owner accepted",
        "",
      ].join("\n"),
    );

    const accepted = resolveAcceptedFindings({
      decisionFiles: [challengeDec, unprovenDec, legacyDec],
      read: readIf,
      cwd,
      rows,
      workflow: "build",
    });

    expect(accepted.keys.has(key1)).toBe(true);
    expect(accepted.keys.has(key2)).toBe(false);
    expect(accepted.keys.has(key3)).toBe(false);
    expect(accepted.locations.has("src/crit.ts:30")).toBe(false);
    expect(accepted.locations.has("src/legacy.ts:44")).toBe(true);
  });

  it("challenge merge includes legacy roundless round-1 snapshots in priorIds matching steps finish", async () => {
    write(PLAN, plan(2));
    writeStatus([
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        at: "2026-10-01T00:01:00Z",
        attempt: 1,
        verdict: "CONCERNS",
        failures: 0,
        artifacts: [R1],
        challengeFindings: [
          {
            id: "C1-1",
            key: "src/legacy.ts:10|HIGH|Legacy roundless bug",
            severity: "HIGH",
            location: "src/legacy.ts:10",
            title: "Legacy roundless bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
    ]);
    write(
      R1,
      richReport({
        sev: "HIGH",
        loc: "src/legacy.ts:10",
        title: "Legacy roundless bug",
        confidence: "likely",
        prior: "C1-1",
      }),
    );

    const r = await merge(...args([R1], 2));
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      unknownPrior: 0,
      cameBack: 1,
    });
    const ids = findIdsInAdditiveFields(r.json as Record<string, unknown>);
    expect(ids).toContain("C1-1");
    expect(ids).not.toContain("C2-1");
  });

  it("resolveAcceptedFindings ignores assumed accepts rejected by the owner", () => {
    const keyRejected = findingKey("src/auth.ts:10", "HIGH", "Rejected assumed finding");
    const keyKept = findingKey("src/ok.ts:20", "MEDIUM", "Accepted finding");
    const challengeDec = `${LOG}/build-decision-1-1.md`;
    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        at: "2026-10-01T00:01:00Z",
        round: 1,
        attempt: 1,
        verdict: "CONCERNS",
        failures: 0,
        artifacts: [R1],
        challengeFindings: [
          {
            id: "C1-1",
            key: keyRejected,
            severity: "HIGH",
            location: "src/auth.ts:10",
            title: "Rejected assumed finding",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: keyKept,
            severity: "MEDIUM",
            location: "src/ok.ts:20",
            title: "Accepted finding",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:02:00Z",
        file: challengeDec,
        pause: "CHALLENGE",
        items: 3,
      },
      {
        type: "decision-answer",
        workflow: "ship",
        at: "2026-10-01T00:03:00Z",
        file: challengeDec,
        q: 1,
        answer: "Accept (assumed) — minor (ask:false, LOCAL, 2026-10-01)",
        by: "owner",
        assumed: true,
        rejected: true,
      },
      {
        type: "decision-answer",
        workflow: "ship",
        at: "2026-10-01T00:03:01Z",
        file: challengeDec,
        q: 2,
        answer: "Accept (assumed) — minor (ask:false, LOCAL, 2026-10-01)",
        by: "owner",
        assumed: true,
        rejected: true,
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-10-01T00:03:02Z",
        file: challengeDec,
        q: 3,
        answer: "Accept — owner confirmed",
        by: "owner",
      },
    ];
    write(`${LOG}/status.jsonl`, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");

    write(
      challengeDec,
      [
        "Question: CHALLENGE",
        "From: challenge",
        "Run: 2026-10-01T00:00:00Z",
        "Attempt: 1",
        "",
        "**Q1 — Task 3 C1-1 [src/auth.ts:10]:** Rejected assumed accept by id.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — acceptable (step 5)",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
        "**Q2 — Legacy security finding [src/sec.ts:30]:** Rejected assumed accept by location.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — acceptable (step 5)",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
        "**Q3 — Task 4 C1-2 [src/ok.ts:20]:** Non-rejected accept stays accepted.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — acceptable (step 5)",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n"),
    );

    const accepted = resolveAcceptedFindings({
      decisionFiles: [challengeDec],
      read: readIf,
      cwd,
      rows,
      workflow: "build",
    });

    expect(accepted.keys.has(keyRejected)).toBe(false);
    expect(accepted.locations.has("src/sec.ts:30")).toBe(false);
    expect(accepted.keys.has(keyKept)).toBe(true);
  });

  it("challenge merge settles a stale same-round rejected check when superseded by a fresh HEAD check", async () => {
    write(PLAN, plan(2));
    write("src/stale-same.ts", "export const v = 1;\n");
    write("src/stale-confirm.ts", "export const c = 1;\n");
    const git = (gitArgs: string[]) =>
      spawnSync("git", gitArgs, {
        cwd,
        encoding: "utf-8",
        env: {
          ...process.env,
          GIT_AUTHOR_NAME: "Test",
          GIT_AUTHOR_EMAIL: "test@example.com",
          GIT_COMMITTER_NAME: "Test",
          GIT_COMMITTER_EMAIL: "test@example.com",
        },
      });
    git(["init"]);
    git(["add", "src/stale-same.ts", "src/stale-confirm.ts"]);
    git(["commit", "-m", "initial"]);
    const sha1 = git(["rev-parse", "HEAD"]).stdout.trim();

    // Edit both evidence files and commit HEAD so sha1 checks are stale.
    write("src/stale-same.ts", "export const v = 2;\n");
    write("src/stale-confirm.ts", "export const c = 2;\n");
    git(["add", "src/stale-same.ts", "src/stale-confirm.ts"]);
    git(["commit", "-m", "edit both"]);
    const sha2 = git(["rev-parse", "HEAD"]).stdout.trim();

    write(
      R1,
      richReport(
        {
          sev: "HIGH",
          loc: "src/stale-same.ts:1",
          title: "Same-round re-rejected bug",
          confidence: "possible",
        },
        {
          sev: "HIGH",
          loc: "src/stale-confirm.ts:1",
          title: "Same-round confirmed bug",
          confidence: "possible",
        },
      ),
    );
    const key1 = "src/stale-same.ts:1|HIGH|Same-round re-rejected bug";
    const key2 = "src/stale-confirm.ts:1|HIGH|Same-round confirmed bug";
    writeStatus([
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      // Stale round-2 rejected rows at sha1.
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:01:00Z",
        id: "C2-1",
        key: key1,
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "rejected",
        basis: "ran",
        why: "stale rejection 1",
        evidence: { run: "pnpm test", files: ["src/stale-same.ts"] },
        sha: sha1,
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:01:01Z",
        id: "C2-2",
        key: key2,
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "rejected",
        basis: "ran",
        why: "stale rejection 2",
        evidence: { run: "pnpm test", files: ["src/stale-confirm.ts"] },
        sha: sha1,
      },
      // Fresh superseding round-2 rows at sha2 (HEAD).
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:02:00Z",
        id: "C2-1",
        key: key1,
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "rejected",
        basis: "ran",
        why: "still disproved at HEAD",
        evidence: { run: "pnpm test", files: ["src/stale-same.ts"] },
        sha: sha2,
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:02:01Z",
        id: "C2-2",
        key: key2,
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "confirmed",
        basis: "ran",
        why: "reproduced at HEAD",
        evidence: { run: "pnpm test", files: ["src/stale-confirm.ts"] },
        sha: sha2,
      },
    ]);

    const res = await merge(...args([R1], 2));
    expect(res.code, res.err).toBe(0);
    expect(res.json).toMatchObject({
      route: "fix",
      needsValidation: 0,
      rejected: 1,
      widened: 0,
      appended: 1,
    });
  });

  it("challenge merge logs all-unmarked-confidence warning without double prefixing", async () => {
    const unmarkedReport = [
      "Verdict: CONCERNS",
      "Failures: 0",
      "<!-- verdict:end -->",
      "",
      "## Findings Log",
      "",
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** Missing confidence warning check",
      "      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `src/warn.ts:5` · **Goal:** in",
      "  - **DONE WHEN:** fixed",
      "  - **TEST FIRST:**",
      "    - `src/warn.test.ts` `covers warning` fails on missing guard",
      "<!-- bkit:task 1 end -->",
    ].join("\n");
    write(PLAN, plan(2));
    write(R1, unmarkedReport);
    const res = await merge(...args([R1], 1));
    expect(res.code, res.err).toBe(0);
    expect(res.err).toContain("all 1 finding(s) omit **Confidence:**; treating as likely");
    expect(res.err).not.toContain("[bkit-challenge] [bkit-review]");
  });

  it("challenge merge skips challenge-merge append instead of crashing or creating a headless status.jsonl when status.jsonl is absent", async () => {
    const sampleReport = report({
      sev: "HIGH",
      loc: "src/absent.ts:10",
      title: "Missing status guard",
      goal: "in",
    });

    // Case 1: --log directory exists, but status.jsonl is absent — must not create a headless status.jsonl.
    write(PLAN, plan(2));
    write(R1, sampleReport);
    expect(fs.existsSync(path.join(cwd, `${LOG}/status.jsonl`))).toBe(false);
    const existingDirRes = await merge(...args([R1], 1));
    expect(existingDirRes.code, existingDirRes.err).toBe(0);
    expect(fs.existsSync(path.join(cwd, `${LOG}/status.jsonl`))).toBe(false);

    // Case 2: --log directory itself does not exist — must not crash with ENOENT after writing the plan.
    write(PLAN, plan(2));
    const externalReport = `docs/plans/${MONTH}/external-challenge-1.md`;
    const missingLog = `docs/plans/${MONTH}/logs/absent-log-dir`;
    write(externalReport, sampleReport);
    expect(fs.existsSync(path.join(cwd, missingLog))).toBe(false);
    const missingDirRes = await merge(
      `--plan=${PLAN}`,
      `--log=${missingLog}`,
      "--round=1",
      `--report=${externalReport}`,
    );
    expect(missingDirRes.code, missingDirRes.err).toBe(0);
    expect(fs.existsSync(path.join(cwd, `${missingLog}/status.jsonl`))).toBe(false);
  });
});
