import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CommandError, resolveInvocation, runCommand } from "../lib";
import { COMMANDS } from "../registry";
import { runStatusRows, stepsBlock } from "./run-facts";
import { readRuns, readStatusEvents, readStatusRows } from "./status";
import { loopFixture } from "../../../../../tests/fixtures/loop-router.js";

const recoveryPause = (from: string) =>
  `Question: CHALLENGE\nFrom: ${from}\nGroup: 1\n${from === "verify" ? "Verify attempt: 1\n" : from === "holistic" ? "Holistic attempt: 1\n" : ""}`;
const recoveryCounts = (f: ReturnType<typeof loopFixture>, file: string) =>
  f.row("decision-counts", {
    file,
    sourceChanged: false,
    gate: "FAIL",
    loop: {
      title: "Verify",
      options: ["Try again", "Stop"],
      recommended: "Try again",
      reason: "step 3: progress",
    },
  });

it("status resume suppresses gate rerun during verification recovery", async () => {
  for (const from of ["verify", "holistic"]) {
    const f = loopFixture();
    dirs.push(f.root);
    f.check(from, "PASS", 0, { parentSha: "f".repeat(40) });
    recoveryCounts(f, f.report("build-decision-1-1.md", recoveryPause(from)));
    const result = await f.command(["status", "resume", "--workflow=build", `--file=${f.file}`]);
    expect(result.code, result.err).toBe(0);
    expect(result.json.verificationRecovery).not.toBeNull();
    expect(result.json).toMatchObject({ gateRerun: false, rerunFrom: null });
    const ordinary = loopFixture();
    dirs.push(ordinary.root);
    ordinary.check(from, "PASS", 0);
    recoveryCounts(ordinary, ordinary.report("build-decision-1-1.md", recoveryPause(from)));
    ordinary.git("add", ".");
    ordinary.git(
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@example.invalid",
      "commit",
      "-qm",
      "verify",
    );
    const resumed = await ordinary.command([
      "status",
      "resume",
      "--workflow=build",
      `--file=${ordinary.file}`,
    ]);
    expect(resumed.json).toMatchObject({
      verificationRecovery: null,
      gateRerun: true,
      rerunFrom: from,
    });
  }
});

it("status resume reruns the gate after a lone rerun answer before build-decision finish", async () => {
  for (const from of ["verify", "holistic"]) {
    const f = loopFixture();
    dirs.push(f.root);
    f.check(from, "PASS", 0);
    f.gate(from, "FAIL");
    const decision = f.report("build-decision-1-1.md", recoveryPause(from));
    f.row("decision-counts", {
      file: decision,
      sourceChanged: false,
      gate: "FAIL",
      loop: {
        title: "Verify",
        options: ["Try again", "Stop"],
        recommended: "Try again",
        reason: "step 3: progress",
      },
    });
    f.git("add", ".");
    f.git(
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@example.invalid",
      "commit",
      "-qm",
      "verify",
    );
    const routed = await f.command([
      "decisions",
      "route",
      `--file=${path.join(f.root, decision)}`,
      "--rerun",
    ]);
    expect(routed.code, routed.err).toBe(0);
    const persisted = fs.readFileSync(f.file, "utf8");
    expect(persisted).toContain('"why":"rerun"');
    expect(persisted).not.toContain('"step":"build-decision"');
    const result = await f.command(["status", "resume", "--workflow=build", `--file=${f.file}`]);
    expect(result.code, result.err).toBe(0);
    expect(result.json).toMatchObject({
      gateRerun: true,
      rerunFrom: from,
      verificationRecovery: null,
    });
  }
});

it("decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer", async () => {
  const cases = [
    { from: "verify", step: "build-plan-verify", subStep: 7 },
    { from: "holistic", step: "build-plan-verify-holistic", subStep: 4 },
  ];
  for (const { from, step, subStep } of cases) {
    const f = loopFixture();
    dirs.push(f.root);
    f.check(from, "PASS", 0);
    f.gate(from, "FAIL");
    const decision = f.report("build-decision-1-1.md", recoveryPause(from));
    f.row("decision-counts", {
      file: decision,
      sourceChanged: false,
      gate: "FAIL",
      loop: {
        title: "Verify",
        options: ["Try again", "Stop"],
        recommended: "Try again",
        reason: "step 3: progress",
      },
    });
    f.git("add", ".");
    f.git(
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@example.invalid",
      "commit",
      "-qm",
      "verify",
    );
    const args = ["decisions", "route", `--file=${path.join(f.root, decision)}`, "--rerun"];
    const first = await f.command(args);
    expect(first.code, first.err).toBe(0);
    const answersAfterFirst = fs.readFileSync(f.file, "utf8").split('"decision-answer"').length;
    const resumed = await f.command(["status", "resume", "--workflow=build", `--file=${f.file}`]);
    expect(resumed.code, resumed.err).toBe(0);
    expect(resumed.json).toMatchObject({ gateRerun: true, rerunFrom: from });
    const second = await f.command(args);
    expect(second.code, second.err).toBe(0);
    expect(second.json).toMatchObject({
      route: from,
      record: from,
      step,
      subStep,
      gateRerun: true,
    });
    const persisted = fs.readFileSync(f.file, "utf8");
    expect(persisted.split('"decision-answer"').length).toBe(answersAfterFirst);
    expect(persisted).not.toContain('"step":"build-decision"');
    expect(persisted).not.toContain('"type":"allowance-granted"');
  }
});

const restoreRuntime = (prev: string | undefined) => {
  if (prev === undefined) delete process.env.BKIT_RUNTIME;
  else process.env.BKIT_RUNTIME = prev;
};

it("status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop", async () => {
  const cases: Array<{
    from: "verify" | "holistic" | "tests";
    step: string;
    subStep: number;
    verdict: string;
    failures: number;
    addGate: (f: ReturnType<typeof loopFixture>) => void;
  }> = [
    {
      from: "verify",
      step: "build-plan-verify",
      subStep: 7,
      verdict: "PASS",
      failures: 0,
      addGate: (f) => f.gate("verify", "FAIL"),
    },
    {
      from: "holistic",
      step: "build-plan-verify-holistic",
      subStep: 4,
      verdict: "PASS",
      failures: 0,
      addGate: (f) => f.gate("holistic", "FAIL"),
    },
    {
      from: "tests",
      step: "build-run-tests",
      subStep: 1,
      verdict: "FAIL",
      failures: 1,
      addGate: () => {},
    },
  ];
  const prevRuntime = process.env.BKIT_RUNTIME;
  try {
    for (const { from, step, subStep, verdict, failures, addGate } of cases) {
      const f = loopFixture(false, 2);
      dirs.push(f.root);
      f.check(from, verdict, failures);
      addGate(f);
      const decision = f.report("build-decision-1-1.md", recoveryPause(from));
      f.row("decision-counts", {
        file: decision,
        sourceChanged: false,
        gate: "FAIL",
        loop: {
          title: "Verify",
          options: ["Try again", "Stop"],
          recommended: "Stop",
          reason: "step 3: the limit is used up and nobody can be asked",
          step: 3,
          attempt: "2",
          max: "2",
        },
      });
      f.git("add", ".");
      f.git(
        "-c",
        "user.name=test",
        "-c",
        "user.email=test@example.invalid",
        "commit",
        "-qm",
        "verify",
      );
      const decisionPath = path.join(f.root, decision);
      process.env.BKIT_RUNTIME = "GITHUB_ACTION";
      const applied = await f.command([
        "decisions",
        "apply",
        "--by=worker",
        `--file=${decisionPath}`,
        `--point=build.${from}`,
      ]);
      expect(applied.code, applied.err).toBe(0);
      expect(fs.readFileSync(f.file, "utf8")).toContain('"by":"worker"');
      process.env.BKIT_RUNTIME = "LOCAL";
      const args = ["decisions", "route", `--file=${decisionPath}`, "--rerun"];
      const first = await f.command(args);
      expect(first.code, first.err).toBe(0);
      const answersAfterFirst = fs.readFileSync(f.file, "utf8").split('"decision-answer"').length;
      const resumed = await f.command(["status", "resume", "--workflow=build", `--file=${f.file}`]);
      expect(resumed.code, resumed.err).toBe(0);
      expect(resumed.json).toMatchObject({ gateRerun: true, rerunFrom: from });
      const second = await f.command(args);
      expect(second.code, second.err).toBe(0);
      expect(second.json).toMatchObject({
        route: from,
        record: from,
        step,
        subStep,
        gateRerun: true,
      });
      const persisted = fs.readFileSync(f.file, "utf8");
      expect(persisted.split('"decision-answer"').length).toBe(answersAfterFirst);
      expect(persisted).not.toContain('"step":"build-decision"');
      expect(persisted).not.toContain('"type":"allowance-granted"');
    }
  } finally {
    restoreRuntime(prevRuntime);
  }
});

it("status resume ignores an unfinished rerun answer from a superseded pause when no pause or a newer pause is open", async () => {
  const f = loopFixture();
  dirs.push(f.root);
  f.check("verify", "PASS", 0);
  f.gate("verify", "FAIL");
  const oldDecision = f.report("build-decision-1-1.md", recoveryPause("verify"));
  f.row("decision-counts", {
    file: oldDecision,
    sourceChanged: false,
    gate: "FAIL",
    loop: {
      title: "Verify",
      options: ["Try again", "Stop"],
      recommended: "Try again",
      reason: "step 3: progress",
    },
  });
  f.git("add", ".");
  f.git("-c", "user.name=test", "-c", "user.email=test@example.invalid", "commit", "-qm", "verify");
  const first = await f.command([
    "decisions",
    "route",
    `--file=${path.join(f.root, oldDecision)}`,
    "--rerun",
  ]);
  expect(first.code, first.err).toBe(0);
  expect(fs.readFileSync(f.file, "utf8")).toContain('"why":"rerun"');
  expect(fs.readFileSync(f.file, "utf8")).not.toContain('"step":"build-decision"');

  // Supersede build-decision-1-1.md with a higher-attempt group-1 verification row without overwriting the rerun answer.
  fs.appendFileSync(
    f.file,
    `${JSON.stringify({
      type: "step-done",
      workflow: "build",
      step: "build-plan-verify",
      status: "DONE",
      at: new Date().toISOString(),
      parentSha: f.sha,
      artifacts: [],
      verdict: "PASS",
      failures: 0,
      attempt: 2,
      group: 1,
    })}\n`,
  );
  expect(fs.readFileSync(f.file, "utf8")).toContain('"why":"rerun"');

  const resumedNoOpen = await f.command([
    "status",
    "resume",
    "--workflow=build",
    `--file=${f.file}`,
  ]);
  expect(resumedNoOpen.code, resumedNoOpen.err).toBe(0);
  expect(resumedNoOpen.json).toMatchObject({ gateRerun: false, rerunFrom: null });

  const newerDecision = f.report(
    "build-decision-1-2.md",
    "Question: CHALLENGE\nFrom: challenge\nPause step: 11\n\n**Q1 — Challenge finding:** Fix it?\nA) Accept\nB) Fix now\nRecommended: B) Fix now\n",
  );
  fs.appendFileSync(
    f.file,
    `${JSON.stringify({
      type: "decision-counts",
      workflow: "build",
      at: new Date().toISOString(),
      file: newerDecision,
      sourceChanged: false,
    })}\n`,
  );

  const resumedNewerOpen = await f.command([
    "status",
    "resume",
    "--workflow=build",
    `--file=${f.file}`,
  ]);
  expect(resumedNewerOpen.code, resumedNewerOpen.err).toBe(0);
  expect(resumedNewerOpen.json).toMatchObject({ gateRerun: false, rerunFrom: null });
});

const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

function tmp() {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-status-cmd-")));
  dirs.push(d);
  return d;
}

async function run(argv: string[], cwd = process.cwd()) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand([...argv, "--json"], COMMANDS, {
    classicVerbs: new Set(["status"]),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

const SHA = "a".repeat(40);
const started = (workflow: string, at: string) => ({ type: "workflow-started", workflow, at });
const done = (workflow: string, step: string, at: string, extra: Record<string, unknown> = {}) => ({
  type: "step-done",
  workflow,
  step,
  status: "DONE",
  at,
  parentSha: SHA,
  artifacts: [],
  ...extra,
});

function log(rows: object[]) {
  const file = path.join(tmp(), "status.jsonl");
  fs.writeFileSync(file, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
  return file;
}

const ciStateSelection = (extra: Record<string, unknown> = {}) => ({
  mode: "ci",
  provider: "github",
  repo: "example/example",
  runId: "123",
  runAttempt: 2,
  runUrl: "https://github.com/example/example/actions/runs/123/attempts/2",
  workflowId: "456",
  workflowPath: ".github/workflows/consumer-ci.yml",
  headBranch: "fix/ci",
  headSha: SHA,
  conclusion: "failure",
  redTiers: ["integration"],
  via: "prompt-run",
  ...extra,
});
const ciStateMeta = (generation = 1, extra: Record<string, unknown> = {}) => ({
  type: "workflow-meta",
  workflow: "debug",
  at: "2026-10-01T00:00:01Z",
  ciSelection: ciStateSelection(),
  ciGeneration: generation,
  ...extra,
});
const ciStateRoute = (file: string, text = "/bkit-debug 7-x", cwd = process.cwd()) => {
  const prompt = path.join(tmp(), "prompt.md");
  fs.writeFileSync(prompt, text);
  return run(
    ["status", "route", `--file=${file}`, "--workflow=debug", `--prompt-file=${prompt}`],
    cwd,
  );
};
const ciStateWrite = (file: string, selection: object) => {
  const input = path.join(tmp(), "selection.json");
  fs.writeFileSync(input, JSON.stringify(selection));
  return run([
    "status",
    "meta",
    `--file=${file}`,
    "--workflow=debug",
    `--ci-selection-file=${input}`,
  ]);
};

describe("debug evidence state", () => {
  it("persists atomic selections and preserves identical evidence generations", async () => {
    const file = log([started("debug", "2026-10-01T00:00:00Z")]);
    const selection = ciStateSelection();
    const first = await ciStateWrite(file, selection);
    expect(first.code).toBe(0);
    expect(first.json.row).toMatchObject({ ciSelection: selection, ciGeneration: 1 });
    const repeated = await ciStateWrite(file, { ...selection, via: "issue-run" });
    expect(repeated.code).toBe(0);
    expect(repeated.json.row.ciGeneration).toBe(1);
    expect(readRuns(file).at(-1)).toMatchObject({
      ciSelection: { mode: "ci", runId: "123" },
      ciGeneration: 1,
    });
    const local = { mode: "local", reason: "explicit-local" };
    expect((await ciStateWrite(file, local)).code).toBe(0);
    expect(readRuns(file).at(-1)).toMatchObject({ ciSelection: local, ciGeneration: 2 });
    expect(readRuns(file).at(-1)?.ciSelection).toEqual(local);
    const before = fs.readFileSync(file, "utf-8");
    expect((await ciStateWrite(file, { ...selection, runAttempt: 0 })).code).not.toBe(0);
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
  });

  it("resumes saved evidence and replaces it only on explicit new selection", async () => {
    const file = log([started("debug", "2026-10-01T00:00:00Z"), ciStateMeta()]);
    const before = fs.readFileSync(file, "utf-8");
    const resume = await ciStateRoute(file);
    expect(resume.code).toBe(0);
    expect(resume.json).toMatchObject({ ciRun: "123", ciGeneration: 1, redTiers: ["integration"] });
    expect((await ciStateRoute(file)).json).toMatchObject({ ciRun: "123", ciGeneration: 1 });
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
    const next = ciStateSelection({
      runAttempt: 3,
      runUrl: "https://github.com/example/example/actions/runs/123/attempts/3",
    });
    expect((await ciStateWrite(file, next)).code).toBe(0);
    expect((await ciStateRoute(file)).json).toMatchObject({
      ciRun: "123",
      ciGeneration: 2,
      ciFixDone: false,
      ciReproduced: false,
    });
    expect(
      (
        await ciStateWrite(file, {
          ...next,
          runId: "124",
          runUrl: "https://github.com/example/example/actions/runs/124/attempts/3",
        })
      ).code,
    ).toBe(0);
    expect((await ciStateRoute(file)).json).toMatchObject({ ciRun: "124", ciGeneration: 3 });
  });

  it("clears saved CI routing immediately for explicit local selection", async () => {
    const file = log([started("debug", "2026-10-01T00:00:00Z"), ciStateMeta()]);
    const before = fs.readFileSync(file, "utf-8");
    const route = await ciStateRoute(
      file,
      "/bkit-debug 7-x [local] https://github.com/example/example/actions/runs/999",
    );
    expect(route.code).toBe(0);
    expect(route.json).toMatchObject({
      ciRun: null,
      redTiers: [],
      ciFixDone: false,
      ciReproduced: false,
    });
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
    expect((await ciStateWrite(file, { mode: "local", reason: "explicit-local" })).code).toBe(0);
    expect((await ciStateRoute(file)).json).toMatchObject({
      ciRun: null,
      redTiers: [],
      ciGeneration: 2,
    });
    expect(readRuns(file).at(-1)?.ciSelection).toEqual({ mode: "local", reason: "explicit-local" });
  });

  it("counts reproduction and fixes only in the active generation", async () => {
    const file = log([
      started("build", "2026-08-01T00:00:00Z"),
      started("debug", "2026-09-01T00:00:00Z"),
      done("debug", "debug-failure-remediate", "2026-09-01T00:01:00Z", { ciGeneration: 2 }),
      done("debug", "debug-failure-reproduce", "2026-09-01T00:02:00Z", {
        ciGeneration: 2,
        reproduced: "YES",
      }),
      { type: "workflow-done", workflow: "debug", at: "2026-09-01T00:03:00Z" },
      started("debug", "2026-10-01T00:00:00Z"),
      ciStateMeta(2),
      done("debug", "debug-failure-remediate", "2026-10-01T00:01:00Z", { ciGeneration: 1 }),
      done("debug", "debug-failure-reproduce", "2026-10-01T00:02:00Z", {
        ciGeneration: 1,
        reproduced: "YES",
      }),
      done("build", "debug-failure-soak", "2026-10-01T00:03:00Z", { ciGeneration: 2 }),
    ]);
    const root = tmp();
    fs.writeFileSync(
      path.join(root, "package.json"),
      JSON.stringify({ bkit: { workflows: { debug: { fix: { maxAttempts: 2 } } } } }),
    );
    const noCurrent = await ciStateRoute(file, "/bkit-debug 7-x [repro]", root);
    expect(noCurrent.json).toMatchObject({
      ciFixDone: false,
      ciReproduced: false,
      debugMode: "NORMAL",
      budget: "1/2 fix, 2/2 soak",
    });
    fs.appendFileSync(
      file,
      JSON.stringify(
        done("debug", "debug-failure-reproduce", "2026-10-01T00:04:00Z", {
          ciGeneration: 2,
          reproduced: "YES",
        }),
      ) + "\n",
    );
    fs.appendFileSync(
      file,
      JSON.stringify(
        done("debug", "debug-failure-remediate", "2026-10-01T00:05:00Z", { ciGeneration: 2 }),
      ) + "\n",
    );
    expect((await ciStateRoute(file)).json).toMatchObject({ ciFixDone: true, ciReproduced: true });
    fs.appendFileSync(
      file,
      JSON.stringify({ type: "workflow-done", workflow: "debug", at: "2026-10-01T00:06:00Z" }) +
        "\n",
    );
    expect((await ciStateRoute(file)).json).toMatchObject({
      ciRun: null,
      redTiers: [],
      ciFixDone: false,
      ciReproduced: false,
    });
  });

  it("orders covering gates for red tiers and preserves live off", async () => {
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      ciStateMeta(1, { ciSelection: ciStateSelection({ redTiers: ["unit"] }) }),
    ]);
    const unit = await ciStateRoute(file);
    expect(unit.json.gates[0]).toBe("bkit:gate:static-unit");
    expect(new Set(unit.json.gates).size).toBe(unit.json.gates.length);
    const integrationFile = log([started("debug", "2026-10-01T00:00:00Z"), ciStateMeta()]);
    expect((await ciStateRoute(integrationFile)).json.gates[0]).toBe(
      "bkit:gate:static-unit-integration",
    );
    const off = await ciStateRoute(integrationFile, "/bkit-debug 7-x [live=off]");
    expect(off.json.gates.some((gate: string) => gate.endsWith("-live"))).toBe(false);
    const unknownFile = log([
      started("debug", "2026-10-01T00:00:00Z"),
      ciStateMeta(1, { ciSelection: ciStateSelection({ redTiers: [] }) }),
    ]);
    expect((await ciStateRoute(unknownFile)).json.gates[0]).toBe(
      "bkit:gate:static-unit-integration-e2e-live",
    );
  });
});

describe("bkit status path", () => {
  it("returns the main checkout's path outside a worktree, and whether it exists", async () => {
    const root = tmp();
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
    const r = await run(["status", "path", "--workflow=plan", "--fid=7-x", "--month=202610"], root);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      path: path.join(root, "docs/plans/202610/logs/7-x/status.jsonl"),
      bookRoot: root,
      exists: false,
    });
  });

  it("rejects a month that is not YYYYMM", async () => {
    expect(
      (await run(["status", "path", "--workflow=plan", "--fid=x", "--month=2026-10"])).code,
    ).toBe(2);
  });
});

describe("the status fold", () => {
  it("skips a row it does not model (no type, an unknown type) and folds the rest", () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      { workflow: "build", at: "2026-10-01T00:00:30Z" },
      { type: "runtime-resolved", workflow: "build", at: "2026-10-01T00:00:40Z", runtime: "LOCAL" },
      { type: 7, workflow: "build", at: "2026-10-01T00:00:50Z" },
      done("build", "build-plan-verify", "2026-10-01T00:01:00Z"),
    ]);
    const runs = readRuns(file);
    expect(runs).toHaveLength(1);
    expect(runs[0]!.workflow).toBe("build");
    expect(runs[0]!.steps.map((s) => s.step)).toEqual(["build-plan-verify"]);
  });

  it("ignores a row type it does not know", () => {
    const rows = [
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-a", "2026-10-01T00:01:00Z"),
      {
        type: "engine-call",
        workflow: "build",
        at: "2026-10-01T00:02:00Z",
        noun: "steps",
        verb: "finish",
        flags: [],
      },
      { type: "completeness", workflow: "build", at: "2026-10-01T00:03:00Z", verdict: "complete" },
      { type: "future-row", workflow: "build", at: "2026-10-01T00:04:00Z" },
      done("build", "build-b", "2026-10-01T00:05:00Z"),
    ];
    const file = log(rows);
    expect(readStatusRows(file)).toHaveLength(rows.length);
    const runs = readRuns(file);
    expect(runs).toHaveLength(1);
    expect(runs[0]!.steps.map((s) => s.step)).toEqual(["build-a", "build-b"]);
    const kept = runStatusRows(readStatusEvents(file), "build", "2026-10-01T00:00:00Z");
    expect(kept.map((r) => r.type)).toEqual([
      "workflow-started",
      "step-done",
      "engine-call",
      "completeness",
      "future-row",
      "step-done",
    ]);
    expect(stepsBlock(kept).total.n).toBe(2);
  });

  it("refuses a line that is not JSON rather than folding around it (exit 3)", () => {
    const file = log([started("build", "2026-10-01T00:00:00Z")]);
    fs.appendFileSync(file, "{not json\n");
    let thrown: unknown;
    try {
      readRuns(file);
    } catch (err) {
      thrown = err;
    }
    expect(thrown).toBeInstanceOf(CommandError);
    expect((thrown as CommandError).code).toBe(3);
    expect((thrown as CommandError).message).toContain("line 2 is not JSON");
  });

  it("a command reading the log reports the malformed line with exit 3", async () => {
    const file = log([started("build", "2026-10-01T00:00:00Z")]);
    fs.appendFileSync(file, "{not json\n");
    const r = await run([
      "counters",
      "derive",
      `--file=${file}`,
      "--workflow=build",
      "--step=build-plan-verify",
      "--position=next",
    ]);
    expect(r.code).toBe(3);
    expect(r.err).toContain("line 2 is not JSON");
  });
});

describe("bkit status route", () => {
  const base = ["status", "route"];

  it("reads the last verdict and failures of a step in the active run, per group", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-plan-verify", "2026-10-01T00:01:00Z", {
        verdict: "FAIL",
        failures: 2,
        group: 1,
      }),
      done("build", "build-plan-verify", "2026-10-01T00:02:00Z", {
        verdict: "PASS",
        failures: 0,
        group: 2,
      }),
    ]);
    const r = await run([
      ...base,
      `--file=${file}`,
      "--workflow=build",
      "--step=build-plan-verify",
      "--group=1",
    ]);
    expect(r.json).toMatchObject({ verdict: "FAIL", failures: 2 });
  });

  it("reads a build-plan-execute row written before the step rename as build-plan-tasks", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-plan-execute", "2026-10-01T00:01:00Z", {
        verdict: "PASS",
        failures: 0,
        group: 1,
      }),
    ]);
    const r = await run([
      ...base,
      `--file=${file}`,
      "--workflow=build",
      "--step=build-plan-tasks",
      "--group=1",
    ]);
    expect(r.json).toMatchObject({ verdict: "PASS", failures: 0, parentSha: SHA });
    // The row on disk is history and keeps its name.
    expect(fs.readFileSync(file, "utf-8")).toContain('"step":"build-plan-execute"');
  });

  it("prints the parentSha of the step's last row in the active run, per group", async () => {
    const g1 = "1".repeat(40);
    const g2 = "2".repeat(40);
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-group-start", "2026-10-01T00:01:00Z", { group: 1, parentSha: g1 }),
      done("build", "build-group-start", "2026-10-01T00:02:00Z", { group: 2, parentSha: g2 }),
    ]);
    const at = (group: string) =>
      run([...base, `--file=${file}`, "--workflow=build", "--step=build-group-start", group]);
    expect((await at("--group=1")).json.parentSha).toBe(g1);
    expect((await at("--group=2")).json.parentSha).toBe(g2);
    const none = await run([...base, `--file=${file}`, "--workflow=build"]);
    expect(none.json.parentSha).toBeNull();
  });

  it("maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged", async () => {
    const root = tmp();
    const gitIn = (...args: string[]) => {
      const res = spawnSync(
        "git",
        [
          "-c",
          "user.email=t@example.invalid",
          "-c",
          "user.name=T",
          "-c",
          "commit.gpgsign=false",
          ...args,
        ],
        { cwd: root, encoding: "utf-8" },
      );
      expect(res.status, res.stderr).toBe(0);
      return res.stdout.trim();
    };
    gitIn("init", "-q", "-b", "dev");
    fs.mkdirSync(path.join(root, "src"), { recursive: true });
    fs.writeFileSync(path.join(root, "src/base.ts"), "export const base = 0;\n");
    gitIn("add", "-A");
    gitIn("commit", "-q", "-m", "base");

    gitIn("checkout", "-q", "-b", "feat/1-rebase");
    const logs = path.join(root, "docs/plans/202612/logs/1-rebase");
    fs.mkdirSync(logs, { recursive: true });
    const file = path.join(logs, "status.jsonl");
    const append = (row: object) => fs.appendFileSync(file, `${JSON.stringify(row)}\n`);
    append(started("build", "2026-12-01T00:00:00Z"));
    gitIn("add", "-A");
    gitIn("commit", "-q", "-m", "chore: start build");
    const g1Start = gitIn("rev-parse", "HEAD");

    append(
      done("build", "build-group-start", "2026-12-01T00:01:00Z", { group: 1, parentSha: g1Start }),
    );
    fs.writeFileSync(path.join(root, "src/g1.ts"), "export const g1 = 1;\n");
    gitIn("add", "-A");
    gitIn("commit", "-q", "-m", "feat: group 1");
    const g2Start = gitIn("rev-parse", "HEAD");

    append(
      done("build", "build-group-start", "2026-12-01T00:02:00Z", { group: 2, parentSha: g2Start }),
    );
    fs.writeFileSync(path.join(root, "src/g2.ts"), "export const g2 = 2;\n");
    gitIn("add", "-A");
    gitIn("commit", "-q", "-m", "feat: group 2");

    const routeGroup = (group: number) =>
      run(
        [
          ...base,
          `--file=${file}`,
          "--workflow=build",
          "--step=build-group-start",
          `--group=${group}`,
        ],
        root,
      );

    // Un-rebased ancestor parentShas stay unchanged.
    expect((await routeGroup(1)).json.parentSha).toBe(g1Start);
    expect((await routeGroup(2)).json.parentSha).toBe(g2Start);

    // Advance dev and rebase the feature branch so the original parentShas leave HEAD's ancestry.
    gitIn("checkout", "-q", "dev");
    fs.writeFileSync(path.join(root, "src/dev-only.ts"), "export const devOnly = true;\n");
    gitIn("add", "-A");
    gitIn("commit", "-q", "-m", "feat: dev advances");
    gitIn("checkout", "-q", "feat/1-rebase");
    gitIn("rebase", "-q", "dev");

    const rebasedG1Base = gitIn("rev-parse", "HEAD~2");
    const rebasedG2Base = gitIn("rev-parse", "HEAD~1");
    expect(rebasedG1Base).not.toBe(g1Start);
    expect(rebasedG2Base).not.toBe(g2Start);

    expect((await routeGroup(1)).json.parentSha).toBe(rebasedG1Base);
    expect((await routeGroup(2)).json.parentSha).toBe(rebasedG2Base);
    const diffNames = gitIn("diff", "--name-only", `${rebasedG2Base}..HEAD`).split("\n");
    expect(diffNames).toContain("src/g2.ts");
    expect(diffNames).not.toContain("src/dev-only.ts");
    expect(diffNames).not.toContain("src/g1.ts");

    // Still resolves when git has pruned the old pre-rebase commits.
    gitIn("reflog", "expire", "--expire=now", "--all");
    gitIn("gc", "--prune=now", "-q");
    const pruned = spawnSync("git", ["cat-file", "-e", `${g2Start}^{commit}`], { cwd: root });
    expect(pruned.status).not.toBe(0);
    expect((await routeGroup(1)).json.parentSha).toBe(rebasedG1Base);
    expect((await routeGroup(2)).json.parentSha).toBe(rebasedG2Base);
  });

  it("prints the source of the step's last row in the active run, else null", async () => {
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      done("debug", "debug-run-tests", "2026-10-01T00:01:00Z", {
        verdict: "FAIL",
        failures: 1,
        source: "local",
      }),
      done("debug", "debug-run-tests", "2026-10-01T00:02:00Z", {
        verdict: "FAIL",
        failures: 1,
        source: "ci",
      }),
    ]);
    const r = await run([...base, `--file=${file}`, "--workflow=debug", "--step=debug-run-tests"]);
    expect(r.json).toMatchObject({ verdict: "FAIL", source: "ci" });
    const none = await run([...base, `--file=${file}`, "--workflow=debug"]);
    expect(none.json.source).toBeNull();
  });

  it("counts absent failures as 0 when a verdict is present", async () => {
    const file = log([done("build", "s", "2026-10-01T00:01:00Z", { verdict: "CONCERNS" })]);
    expect(
      (await run([...base, `--file=${file}`, "--workflow=build", "--step=s"])).json.failures,
    ).toBe(0);
  });

  it("reads an absent failures count on FAIL as null: the count is unknown, not 0", async () => {
    const file = log([done("build", "s", "2026-10-01T00:01:00Z", { verdict: "FAIL" })]);
    const r = await run([...base, `--file=${file}`, "--workflow=build", "--step=s"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ verdict: "FAIL", failures: null });
  });

  it("does not leak a completed run's verdict into a fresh run", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "s", "2026-10-01T00:01:00Z", { verdict: "PASS", failures: 0 }),
      { type: "workflow-done", workflow: "build", at: "2026-10-01T00:02:00Z" },
      started("build", "2026-10-01T00:03:00Z"),
    ]);
    const r = await run([
      ...base,
      `--file=${file}`,
      "--workflow=build",
      "--step=s",
      "--require=verdict",
    ]);
    expect(r.code).toBe(4);
    expect(r.json.verdict).toBeNull();
    expect(r.err).toContain("no DONE s row in the active build run");
  });

  it("ignores legacy strategy fields on prior-run rows and omits strategy keys", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "s", "2026-10-01T00:01:00Z", { strategy: "STANDARD" }),
      { type: "workflow-failed", workflow: "build", at: "2026-10-01T00:02:00Z" },
      started("build", "2026-10-01T00:03:00Z"),
    ]);
    const r = await run([...base, `--file=${file}`, "--workflow=build", "--step=s"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ repeatTests: [] });
    expect("strategy" in r.json).toBe(false);
    expect("nextStrategy" in r.json).toBe(false);
  });

  it("returns empty repeatTests when no test runs are recorded", async () => {
    const file = log([done("build", "s", "2026-10-01T00:01:00Z")]);
    expect(
      (await run([...base, `--file=${file}`, "--workflow=build", "--step=s"])).json.repeatTests,
    ).toEqual([]);
  });

  it("prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt", async () => {
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      done("debug", "debug-run-tests", "2026-10-01T00:01:00Z", { debugMode: "NORMAL" }),
      {
        type: "workflow-meta",
        workflow: "debug",
        at: "2026-10-01T00:02:00Z",
        debugMode: "SOAK",
        pushMode: "PR",
        debugAttempt: 2,
      },
    ]);
    const r = await run([
      ...base,
      `--file=${file}`,
      "--workflow=debug",
      "--require=debugMode",
      "--require=pushMode",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ debugMode: "SOAK", pushMode: "PR", debugAttempt: 2 });
  });

  it("status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout", async () => {
    const git = (cwd: string, ...args: string[]) => {
      const res = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
        cwd,
        encoding: "utf-8",
      });
      expect(res.status, res.stderr).toBe(0);
    };
    const root = tmp();
    git(root, "init", "-q", "-b", "dev");
    fs.writeFileSync(path.join(root, "README.md"), "init\n");
    git(root, "add", "README.md");
    git(root, "commit", "-qm", "init");

    const host = path.join(tmp(), "wt");
    git(root, "worktree", "add", "-q", "-b", "feat/7-host", host);
    const statusPath = path.join(host, "docs", "plans", "202610", "logs", "7-host", "status.jsonl");
    fs.mkdirSync(path.dirname(statusPath), { recursive: true });
    fs.writeFileSync(
      statusPath,
      [
        started("debug", "2026-10-01T00:00:00Z"),
        { type: "workflow-done", workflow: "debug", at: "2026-10-01T00:01:00Z" },
        started("debug", "2026-10-01T00:02:00Z"),
        { type: "workflow-done", workflow: "debug", at: "2026-10-01T00:03:00Z" },
        started("debug", "2026-10-01T00:04:00Z"),
        {
          type: "workflow-meta",
          workflow: "debug",
          at: "2026-10-01T00:05:00Z",
          debugMode: "SOAK",
        },
      ]
        .map((row) => JSON.stringify(row))
        .join("\n") + "\n",
    );

    const prompt = path.join(tmp(), "prompt.txt");
    fs.writeFileSync(prompt, "debug 7-host\n");

    const r = await run(
      [...base, "--workflow=debug", "--fid=7-host", "--month=202610", `--prompt-file=${prompt}`],
      root,
    );
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({ debugAttempt: 3, debugMode: "SOAK" });
  });

  it("fails a --require'd mode that is missing or invalid", async () => {
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      { type: "workflow-meta", workflow: "debug", at: "2026-10-01T00:01:00Z", debugMode: "TURBO" },
    ]);
    const r = await run([
      ...base,
      `--file=${file}`,
      "--workflow=debug",
      "--require=debugMode",
      "--require=pushMode",
    ]);
    expect(r.code).toBe(4);
    expect(r.err).toContain('debugMode "TURBO" is not NORMAL|SOAK');
    expect(r.err).toContain("pushMode not recorded");
  });

  it("is a usage error to require a step field without --step", async () => {
    const file = log([started("debug", "2026-10-01T00:00:00Z")]);
    expect(
      (await run([...base, `--file=${file}`, "--workflow=debug", "--require=verdict"])).code,
    ).toBe(2);
  });

  it("exits 3 when status.jsonl is missing", async () => {
    expect((await run([...base, `--file=${path.join(tmp(), "x")}`, "--workflow=debug"])).code).toBe(
      3,
    );
  });

  it("falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it", async () => {
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      done("debug", "debug-worktree-setup", "2026-10-01T00:01:00Z", {
        debugMode: "NORMAL",
        pushMode: "LOCAL",
      }),
      { type: "workflow-meta", workflow: "debug", at: "2026-10-01T00:02:00Z", debugMode: "SOAK" },
    ]);
    const r = await run([
      ...base,
      `--file=${file}`,
      "--workflow=debug",
      "--require=debugMode",
      "--require=pushMode",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ debugMode: "SOAK", pushMode: "LOCAL" });
  });

  it("reports an invalid mode as null, never as a mode", async () => {
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      { type: "workflow-meta", workflow: "debug", at: "2026-10-01T00:01:00Z", debugMode: "TURBO" },
    ]);
    expect((await run([...base, `--file=${file}`, "--workflow=debug"])).json.debugMode).toBeNull();
  });

  it("fails a --require'd verdict when the last DONE row carries none", async () => {
    const file = log([
      done("build", "s", "2026-10-01T00:01:00Z", { verdict: "PASS", failures: 0 }),
      done("build", "s", "2026-10-01T00:02:00Z"),
    ]);
    const r = await run([
      ...base,
      `--file=${file}`,
      "--workflow=build",
      "--step=s",
      "--require=verdict",
      "--require=failures",
    ]);
    expect(r.code).toBe(4);
    expect(r.json).toMatchObject({ verdict: null, failures: null });
  });

  it("a non-numeric debugAttempt reads as 0", async () => {
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      {
        type: "workflow-meta",
        workflow: "debug",
        at: "2026-10-01T00:01:00Z",
        debugAttempt: "x[$(touch pwned)]",
      },
    ]);
    expect((await run([...base, `--file=${file}`, "--workflow=debug"])).json.debugAttempt).toBe(0);
  });
});

describe("bkit status route fix label from repeated failing tests", () => {
  const testRun = (
    workflow: string,
    step: string,
    at: string,
    attempt: number,
    failedTests?: string[],
  ) => ({
    type: "test-run",
    workflow,
    step,
    at,
    attempt,
    verdict: failedTests === undefined || failedTests.length > 0 ? "FAIL" : "PASS",
    failures: failedTests?.length ?? 1,
    ...(failedTests === undefined ? {} : { failedTests }),
  });
  const holistic = (file: string) =>
    run([
      "status",
      "route",
      `--file=${file}`,
      "--workflow=build",
      "--step=build-plan-gaps-remediate-holistic",
    ]);
  const fixRow = (at: string, strategy: string, extra: Record<string, unknown> = {}) =>
    done("build", "build-plan-gaps-remediate-holistic", at, { strategy, ...extra });
  /** `n` check rounds of the active run: the gate's newest row counts only at attempt `n`. */
  const checks = (n: number, step = "build-plan-verify-holistic", group?: number) =>
    Array.from({ length: n }, (_, i) =>
      done("build", step, `2026-10-01T00:00:${10 + i}Z`, {
        verdict: "PASS",
        ...(group === undefined ? {} : { group }),
      }),
    );

  it("repeatTests is empty when no failing test failed in an earlier attempt", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      ...checks(2),
      testRun("build", "build-holistic-gate", "2026-10-01T00:01:00Z", 1, ["a"]),
      fixRow("2026-10-01T00:02:00Z", "STANDARD"),
      testRun("build", "build-holistic-gate", "2026-10-01T00:03:00Z", 2, ["b"]),
    ]);
    const r = await holistic(file);
    expect(r.json).toMatchObject({
      repeatTests: [],
    });
  });

  it("repeatTests is empty for a round with no failing tests after an earlier repeat round", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      ...checks(3),
      testRun("build", "build-holistic-gate", "2026-10-01T00:01:00Z", 1, ["a"]),
      testRun("build", "build-holistic-gate", "2026-10-01T00:02:00Z", 2, ["a"]),
      fixRow("2026-10-01T00:03:00Z", "PIVOT"),
      testRun("build", "build-holistic-gate", "2026-10-01T00:04:00Z", 3, []),
    ]);
    const r = await holistic(file);
    expect(r.json).toMatchObject({ repeatTests: [] });
  });

  it("repeatTests lists a failing test that failed in one earlier attempt", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      ...checks(2),
      testRun("build", "build-holistic-gate", "2026-10-01T00:01:00Z", 1, ["a"]),
      testRun("build", "build-holistic-gate", "2026-10-01T00:02:00Z", 2, ["a"]),
    ]);
    const r = await holistic(file);
    expect(r.json).toMatchObject({ repeatTests: ["a"] });
  });

  it("repeatTests lists a failing test that failed in two earlier attempts", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      ...checks(3),
      testRun("build", "build-holistic-gate", "2026-10-01T00:01:00Z", 1, ["a"]),
      fixRow("2026-10-01T00:02:00Z", "STANDARD"),
      testRun("build", "build-holistic-gate", "2026-10-01T00:03:00Z", 2, ["a"]),
      testRun("build", "build-holistic-gate", "2026-10-01T00:04:00Z", 3, ["a"]),
    ]);
    const r = await holistic(file);
    expect(r.json).toMatchObject({ repeatTests: ["a"] });
  });

  it("repeats count distinct earlier attempts, not re-runs under one attempt", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      ...checks(2),
      testRun("build", "build-holistic-gate", "2026-10-01T00:01:00Z", 1, ["a"]),
      testRun("build", "build-holistic-gate", "2026-10-01T00:02:00Z", 1, ["a"]),
      fixRow("2026-10-01T00:03:00Z", "PIVOT"),
      testRun("build", "build-holistic-gate", "2026-10-01T00:04:00Z", 2, ["a"]),
      testRun("build", "build-holistic-gate", "2026-10-01T00:05:00Z", 2, ["a"]),
    ]);
    const r = await holistic(file);
    expect(r.json).toMatchObject({ repeatTests: ["a"] });
  });

  it("repeats read the rows of earlier runs of the workflow", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      ...checks(1),
      testRun("build", "build-holistic-gate", "2026-10-01T00:01:00Z", 1, ["a"]),
      { type: "workflow-failed", workflow: "build", at: "2026-10-01T00:02:00Z" },
      started("build", "2026-10-01T00:03:00Z"),
      done("build", "build-plan-verify-holistic", "2026-10-01T00:03:30Z", { verdict: "PASS" }),
      testRun("build", "build-holistic-gate", "2026-10-01T00:04:00Z", 1, ["a"]),
    ]);
    const r = await holistic(file);
    expect(r.json).toMatchObject({ repeatTests: ["a"] });
  });

  it("a row without failedTests counts as no repeat", async () => {
    const earlier = log([
      started("build", "2026-10-01T00:00:00Z"),
      ...checks(2),
      testRun("build", "build-holistic-gate", "2026-10-01T00:01:00Z", 1),
      fixRow("2026-10-01T00:02:00Z", "STANDARD"),
      testRun("build", "build-holistic-gate", "2026-10-01T00:03:00Z", 2, ["a"]),
    ]);
    const latest = log([
      started("build", "2026-10-01T00:00:00Z"),
      ...checks(2),
      testRun("build", "build-holistic-gate", "2026-10-01T00:01:00Z", 1, ["a"]),
      fixRow("2026-10-01T00:02:00Z", "STANDARD"),
      testRun("build", "build-holistic-gate", "2026-10-01T00:03:00Z", 2),
    ]);
    for (const file of [earlier, latest]) {
      const r = await holistic(file);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ repeatTests: [] });
    }
  });

  it("a group's repeats read only that group's gate rows", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      ...checks(2, "build-plan-verify", 1),
      ...checks(2, "build-plan-verify", 2),
      testRun("build", "build-group-gate-1", "2026-10-01T00:01:00Z", 1, ["a"]),
      testRun("build", "build-group-gate-1", "2026-10-01T00:02:00Z", 2, ["a"]),
      done("build", "build-plan-gaps-remediate", "2026-10-01T00:03:00Z", {
        group: 2,
        strategy: "STANDARD",
      }),
      testRun("build", "build-group-gate-2", "2026-10-01T00:04:00Z", 2, ["a"]),
    ]);
    const at = async (group: string) =>
      (
        await run([
          "status",
          "route",
          `--file=${file}`,
          "--workflow=build",
          "--step=build-plan-gaps-remediate",
          group,
        ])
      ).json;
    expect(await at("--group=2")).toMatchObject({ repeatTests: [] });
    expect(await at("--group=1")).toMatchObject({ repeatTests: ["a"] });
  });

  it("route prints repeatTests with the repeated tests only", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      ...checks(2),
      testRun("build", "build-holistic-gate", "2026-10-01T00:01:00Z", 1, ["b", "x"]),
      testRun("build", "build-holistic-gate", "2026-10-01T00:02:00Z", 2, ["a", "b", "c", "x"]),
    ]);
    const r = await holistic(file);
    expect(r.json).toMatchObject({ repeatTests: ["b", "x"] });
  });

  it("a group gate row from an older attempt gives no repeat tests", async () => {
    // Attempt 3's verify found gaps, so no gate ran: attempt 2's failing tests are not failing now.
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      ...checks(3, "build-plan-verify", 1),
      testRun("build", "build-group-gate-1", "2026-10-01T00:01:00Z", 1, ["a"]),
      testRun("build", "build-group-gate-1", "2026-10-01T00:02:00Z", 2, ["a"]),
    ]);
    const r = await run([
      "status",
      "route",
      `--file=${file}`,
      "--workflow=build",
      "--step=build-plan-gaps-remediate",
      "--group=1",
    ]);
    expect(r.json).toMatchObject({ repeatTests: [] });
  });

  it("a gate row from an earlier run gives no repeat tests when the active run has no gate row", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      ...checks(1),
      testRun("build", "build-holistic-gate", "2026-10-01T00:01:00Z", 1, ["a"]),
      { type: "workflow-failed", workflow: "build", at: "2026-10-01T00:02:00Z" },
      started("build", "2026-10-01T00:03:00Z"),
      done("build", "build-plan-verify-holistic", "2026-10-01T00:04:00Z", { verdict: "FAIL" }),
    ]);
    const r = await holistic(file);
    expect(r.json).toMatchObject({ repeatTests: [] });
  });
});

describe("bkit status resume gate re-run", () => {
  /** A red-gate pause file: the loop question, then one item per `[title, answer]`. */
  const pauseFile = (o: {
    status?: string;
    from?: string;
    items?: Array<[string, string | null]>;
  }) =>
    [
      `Status: ${o.status ?? "OPEN"}`,
      `From: ${o.from ?? "verify"}`,
      "Group: 1",
      `${o.from === "holistic" ? "Holistic" : "Verify"} attempt: 1`,
      "Gate: FAIL",
      "",
      "build verify: attempt 3 of 3",
      "",
      "## Progress",
      "",
      "**Q1 — Verify loop:** another fix round?",
      "A) Try again — another fix round runs",
      "B) Stop — the run ends here",
      "Recommended: A) Try again — the last round made progress",
      "",
      ...(o.items ?? []).flatMap(([title, answer], i) => [
        `**Q${i + 2} — ${title}:** accept it?`,
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — minor",
        ...(answer === null ? [] : [`Decision: ${answer}`]),
        "",
      ]),
    ].join("\n");
  /** An active build run stopped inside the pause `text` (decision 1 of run 1). */
  const stopped = (text: string, rows: object[] = []) => {
    const file = log([
      started("build", "2026-11-01T00:00:00Z"),
      done("build", "build-plan-verify", "2026-11-01T00:10:00Z", { group: 1, verdict: "PASS" }),
      ...rows,
    ]);
    fs.writeFileSync(path.join(path.dirname(file), "build-decision-1-1.md"), text);
    return file;
  };
  const resume = (file: string) => run(["status", "resume", "--workflow=build", `--file=${file}`]);

  it("status resume prints gateRerun true for an open red-gate pause with only the loop question undecided", async () => {
    const r = await resume(stopped(pauseFile({ items: [["Task 3 gap", "Accept — minor"]] })));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ gateRerun: true, rerunFrom: "verify" });
  });

  it("re-runs the gate of a red-gate pause laid out in two files", async () => {
    const root = tmp();
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
    fs.writeFileSync(path.join(root, "package.json"), "{}");
    spawnSync("git", ["add", "package.json"], { cwd: root });
    const committed = spawnSync(
      "git",
      [
        "-c",
        "user.name=test",
        "-c",
        "user.email=test@example.invalid",
        "commit",
        "-qm",
        "baseline",
      ],
      { cwd: root },
    );
    expect(committed.status).toBe(0);
    const baseline = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: root,
      encoding: "utf8",
    }).stdout.trim();
    const logs = path.join(root, "logs");
    fs.mkdirSync(logs);
    const orchestrator = [
      "Question: VERIFY_GAPS",
      "From: verify",
      "Group: 1",
      "Verify attempt: 1",
      "",
      "**Q2 — Task 3 gap:** accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — minor",
      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      "",
    ].join("\n");
    fs.writeFileSync(path.join(logs, "build-decision-1-1.md"), orchestrator);
    const decision = "logs/build-decision-1-1.md";
    const rows = [
      started("build", "2026-11-01T00:00:00Z"),
      done("build", "build-plan-verify", "2026-11-01T00:10:00Z", {
        group: 1,
        verdict: "PASS",
        parentSha: baseline,
      }),
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-11-01T00:11:00Z",
        file: decision,
        sourceChanged: false,
        gate: "FAIL",
        loop: {
          title: "Verify",
          options: ["Try again", "Decide"],
          recommended: "Try again",
          reason: "the last round made progress",
        },
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-11-01T00:12:00Z",
        file: decision,
        q: 2,
        answer: "Accept — minor",
        by: "owner",
      },
    ];
    const status = path.join(logs, "status.jsonl");
    fs.writeFileSync(status, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    spawnSync("git", ["add", "."], { cwd: root });
    expect(
      spawnSync(
        "git",
        [
          "-c",
          "user.name=test",
          "-c",
          "user.email=test@example.invalid",
          "commit",
          "-qm",
          "verification",
        ],
        { cwd: root },
      ).status,
    ).toBe(0);
    expect(fs.existsSync(path.join(logs, "build-decision-1-1-engine.md"))).toBe(false);
    const r = await run(["status", "resume", "--workflow=build", `--file=${status}`], root);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ gateRerun: true, rerunFrom: "verify" });
  });

  it("status resume prints gateRerun false when another question is undecided", async () => {
    const r = await resume(stopped(pauseFile({ items: [["Task 3 gap", null]] })));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ gateRerun: false, rerunFrom: null });
  });

  it("status resume prints gateRerun false for a closed pause", async () => {
    const closed = pauseFile({ status: "DECIDED" }).replace(
      "Recommended: A) Try again — the last round made progress",
      "Recommended: A) Try again — the last round made progress\nDecision: A",
    );
    const r = await resume(stopped(closed));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ gateRerun: false, rerunFrom: null });
  });

  it("status resume prints rerunFrom holistic for a red holistic pause", async () => {
    const r = await resume(stopped(pauseFile({ from: "holistic" })));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ gateRerun: true, rerunFrom: "holistic" });
  });

  it.each([
    ["build-plan-verify", 8, "VERIFY_GAPS", "verify", 2],
    ["build-holistic-gate", 10, "VERIFY_GAPS", "holistic", 1],
    ["build-run-tests", 12, "TESTS_LOOP", "tests", 2],
    ["build-plan-gaps-remediate", 8, "VERIFY_GAPS", "verify", 2],
    ["build-plan-gaps-remediate-holistic", 7, "VERIFY_GAPS", "holistic", 1],
  ])(
    "a pause after %s written before decisions counts ran resumes where a run with no file does: Step %s, decision 1 again",
    async (step, number, question, from, first) => {
      const rows = [
        { ...started("build", "2026-11-01T00:00:00Z"), decisionLayout: "rows" },
        done("build", step, "2026-11-01T00:10:00Z", { group: 1, verdict: "FAIL" }),
      ];
      const bare = await resume(log(rows));
      const file = log(rows);
      fs.writeFileSync(
        path.join(path.dirname(file), "build-decision-1-1.md"),
        [
          `Question: ${question}`,
          `From: ${from}`,
          "Group: 1",
          `${from[0]!.toUpperCase()}${from.slice(1)} attempt: 1`,
          "",
          `**Q${first} — Task 3 gap:** accept it?`,
          "A) Accept — the item is recorded as accepted",
          "B) Fix now — a fix task is added to the plan",
          "Recommended: A) Accept — minor",
          "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
          "",
        ].join("\n"),
      );
      const r = await resume(file);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ number, questions: null, counted: null, gateRerun: false });
      expect(r.json).toEqual(bare.json);
      const next = await run([
        "counters",
        "derive",
        `--file=${file}`,
        "--workflow=build",
        "--step=build-decision",
        "--position=next",
      ]);
      expect(next.json.value).toBe(1);
    },
  );

  it("status resume prints gateRerun false with no active run", async () => {
    const file = log([]);
    fs.writeFileSync(path.join(path.dirname(file), "build-decision-1-1.md"), pauseFile({}));
    const r = await resume(file);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ active: false, gateRerun: false, rerunFrom: null });
  });
});

describe("bkit status resume debug test round", () => {
  const resume = (file: string, workflow = "debug") =>
    run(["status", "resume", `--workflow=${workflow}`, `--file=${file}`]);
  const tests = (at: string, verdict: string, source: string) =>
    done("debug", "debug-run-tests", at, { verdict, failures: verdict === "FAIL" ? 2 : 0, source });

  it("a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round", async () => {
    const file = log([
      started("debug", "2026-11-01T00:00:00Z"),
      done("debug", "debug-worktree-setup", "2026-11-01T00:01:00Z"),
      tests("2026-11-01T00:02:00Z", "FAIL", "local"),
      done("debug", "debug-failure-remediate", "2026-11-01T00:03:00Z"),
      tests("2026-11-01T00:04:00Z", "FAIL", "ci"),
      done("debug", "context-fetch", "2026-11-01T00:05:00Z"),
    ]);
    const r = await resume(file);
    const derived = await run([
      "counters",
      "derive",
      `--file=${file}`,
      "--workflow=debug",
      "--step=debug-run-tests",
      "--position=current",
    ]);
    const routed = await run([
      "status",
      "route",
      `--file=${file}`,
      "--workflow=debug",
      "--step=debug-run-tests",
      "--require=verdict",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      number: 5,
      testVerdict: "FAIL",
      testSource: "ci",
      normalAttempt: 2,
    });
    expect(r.json.normalAttempt).toBe(derived.json.value);
    expect(r.json.testVerdict).toBe(routed.json.verdict);
    expect(r.json.testSource).toBe(routed.json.source);
  });

  it("a debug run that resumes at Step 3 prints its last round, and one with no round prints null", async () => {
    const file = log([
      started("debug", "2026-11-01T00:00:00Z"),
      done("debug", "debug-worktree-setup", "2026-11-01T00:01:00Z"),
      tests("2026-11-01T00:02:00Z", "PASS", "local"),
    ]);
    const r = await resume(file);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      number: 3,
      testVerdict: "PASS",
      testSource: "local",
      normalAttempt: 1,
    });
    const empty = await resume(log([started("debug", "2026-11-01T00:00:00Z")]));
    expect(empty.json).toMatchObject({
      number: 1,
      testVerdict: null,
      testSource: null,
      normalAttempt: null,
    });
  });

  it("a debug run past Step 3 with no readable test round exits 4", async () => {
    const file = log([
      started("debug", "2026-11-01T00:00:00Z"),
      done("debug", "debug-worktree-setup", "2026-11-01T00:01:00Z"),
      done("debug", "context-fetch", "2026-11-01T00:05:00Z"),
    ]);
    const r = await resume(file);
    expect(r.code).toBe(4);
    expect(r.json).toMatchObject({ number: 5, testVerdict: null });
  });

  it("another workflow prints null test round fields", async () => {
    const r = await resume(log([]), "build");
    expect(r.json).toMatchObject({ testVerdict: null, testSource: null, normalAttempt: null });
  });
});

describe("bkit status route step fields", () => {
  it("status route no longer prints cleanBase", async () => {
    const r = await run([
      "status",
      "route",
      `--file=${log([
        started("build", "2026-10-01T00:00:00Z"),
        done("build", "build-plan-verify-holistic", "2026-10-01T00:01:00Z", {
          parentSha: "a".repeat(40),
          verdict: "PASS",
          failures: 0,
        }),
      ])}`,
      "--workflow=build",
      "--step=build-plan-verify-holistic",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ verdict: "PASS", parentSha: "a".repeat(40) });
    expect(r.json).not.toHaveProperty("cleanBase");
  });
});

describe("bkit status route --prompt-file (debug Step 1)", () => {
  const GATES = [
    "bkit:gate:static-unit-integration-e2e-live",
    "bkit:gate:static-unit-integration-e2e",
    "bkit:gate:static-unit-integration",
    "bkit:gate:static-unit",
  ];
  const prompt = (text: string) => {
    const f = path.join(tmp(), "prompt.md");
    fs.writeFileSync(f, text);
    return f;
  };
  /** A folder whose settings allow two fix and two soak rounds, whatever this repo's own limits are. */
  const twoRoundLimits = () => {
    const cwd = tmp();
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        bkit: { workflows: { debug: { fix: { maxAttempts: 2 }, soak: { maxAttempts: 2 } } } },
      }),
    );
    return cwd;
  };
  const route = (file: string, promptText = "/bkit-debug 7-x", ...extra: string[]) =>
    run(
      [
        "status",
        "route",
        `--file=${file}`,
        "--workflow=debug",
        `--prompt-file=${prompt(promptText)}`,
        ...extra,
      ],
      twoRoundLimits(),
    );
  const fixRound = (at: string) => done("debug", "debug-failure-remediate", at);
  const closed = (at: string) => ({ type: "workflow-done", workflow: "debug", at });
  const soak = (at: string) => done("debug", "debug-failure-soak", at);

  it("a fresh run: attempt 1, NORMAL, no repro, every gate", async () => {
    const r = await route(path.join(tmp(), "status.jsonl"));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      debugAttempt: 1,
      debugMode: "NORMAL",
      repro: false,
      gates: GATES,
    });
  });

  it("a resumed run keeps its attempt number", async () => {
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      closed("2026-10-01T00:01:00Z"),
      started("debug", "2026-10-01T00:02:00Z"),
    ]);
    expect((await route(file)).json).toMatchObject({ debugAttempt: 2, debugMode: "NORMAL" });
  });

  it("finished prior runs do not force SOAK and start with full budget", async () => {
    const file = log([
      {
        ...started("debug", "2026-10-01T00:00:00Z"),
        limits: { "debug.fix": { ask: false, max: 1 }, "debug.soak": { ask: true, max: 1 } },
      },
      fixRound("2026-10-01T00:01:00Z"),
      soak("2026-10-01T00:01:30Z"),
      {
        type: "allowance-granted",
        workflow: "debug",
        at: "2026-10-01T00:01:45Z",
        point: "debug.soak",
      },
      closed("2026-10-01T00:02:00Z"),
      started("debug", "2026-10-01T00:03:00Z"),
      fixRound("2026-10-01T00:04:00Z"),
      fixRound("2026-10-01T00:04:30Z"),
      closed("2026-10-01T00:05:00Z"),
    ]);
    expect((await route(file)).json).toMatchObject({
      debugAttempt: 3,
      debugMode: "NORMAL",
      budget: "2/2 fix, 2/2 soak",
    });
  });

  it("a resumed run keeps its own fix count and remaining budget", async () => {
    const cwd = tmp();
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        bkit: { workflows: { debug: { fix: { maxAttempts: 1 }, soak: { maxAttempts: 1 } } } },
      }),
    );
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      fixRound("2026-10-01T00:01:00Z"),
      fixRound("2026-10-01T00:01:30Z"),
      {
        type: "allowance-granted",
        workflow: "debug",
        at: "2026-10-01T00:01:45Z",
        point: "debug.soak",
      },
      closed("2026-10-01T00:02:00Z"),
      {
        ...started("debug", "2026-10-01T00:03:00Z"),
        limits: { "debug.fix": { ask: false, max: 3 }, "debug.soak": { ask: true, max: 2 } },
      },
      fixRound("2026-10-01T00:04:00Z"),
      {
        type: "allowance-granted",
        workflow: "debug",
        at: "2026-10-01T00:04:30Z",
        point: "debug.soak",
      },
      soak("2026-10-01T00:05:00Z"),
    ]);
    const r = await run(
      [
        "status",
        "route",
        `--file=${file}`,
        "--workflow=debug",
        `--prompt-file=${prompt("/bkit-debug 7-x")}`,
      ],
      cwd,
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      debugAttempt: 2,
      debugMode: "SOAK",
      budget: "2/3 fix, 3/4 soak",
    });

    const normalFile = log([
      started("debug", "2026-10-01T00:00:00Z"),
      fixRound("2026-10-01T00:01:00Z"),
      fixRound("2026-10-01T00:01:30Z"),
      closed("2026-10-01T00:02:00Z"),
      {
        ...started("debug", "2026-10-01T00:03:00Z"),
        limits: { "debug.fix": { ask: false, max: 3 }, "debug.soak": { ask: false, max: 2 } },
      },
      fixRound("2026-10-01T00:04:00Z"),
    ]);
    const normal = await run(
      [
        "status",
        "route",
        `--file=${normalFile}`,
        "--workflow=debug",
        `--prompt-file=${prompt("/bkit-debug 7-x")}`,
      ],
      cwd,
    );
    expect(normal.code).toBe(0);
    expect(normal.json).toMatchObject({
      debugAttempt: 2,
      debugMode: "NORMAL",
      budget: "2/3 fix, 2/2 soak",
    });
  });

  it("a resumed run that spent its fix limit enters SOAK", async () => {
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      fixRound("2026-10-01T00:01:00Z"),
      fixRound("2026-10-01T00:02:00Z"),
    ]);
    expect((await route(file)).json).toMatchObject({
      debugAttempt: 1,
      debugMode: "SOAK",
      budget: "0/2 fix, 2/2 soak",
    });
  });

  it("the fix limit comes from bkit.workflows.debug.fix.maxAttempts", async () => {
    const cwd = tmp();
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({ bkit: { workflows: { debug: { fix: { maxAttempts: 3 } } } } }),
    );
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      fixRound("2026-10-01T00:01:00Z"),
      fixRound("2026-10-01T00:02:00Z"),
    ]);
    const args = ["status", "route", `--file=${file}`, "--workflow=debug"];
    const at = async () =>
      (await run([...args, `--prompt-file=${prompt("/bkit-debug 7-x")}`], cwd)).json.debugMode;
    expect(await at()).toBe("NORMAL");
    fs.appendFileSync(file, JSON.stringify(fixRound("2026-10-01T00:03:00Z")) + "\n");
    expect(await at()).toBe("SOAK");
  });

  it("[soak] and [repro] in the prompt", async () => {
    const r = await route(path.join(tmp(), "status.jsonl"), "/bkit-debug 7-x [soak] [repro]");
    expect(r.json).toMatchObject({ debugMode: "SOAK", repro: true });
  });

  it("a resumed run that soaked continues in SOAK", async () => {
    const file = log([started("debug", "2026-10-01T00:00:00Z"), soak("2026-10-01T00:01:00Z")]);
    expect((await route(file)).json).toMatchObject({
      debugAttempt: 1,
      debugMode: "SOAK",
    });
  });

  it("soak rows of a finished run do not force SOAK on the next run", async () => {
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      soak("2026-10-01T00:01:00Z"),
      closed("2026-10-01T00:02:00Z"),
    ]);
    expect((await route(file)).json).toMatchObject({
      debugAttempt: 2,
      debugMode: "NORMAL",
    });
  });

  it("an escalation recorded only in workflow-meta survives a resume", async () => {
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      {
        type: "workflow-meta",
        workflow: "debug",
        at: "2026-10-01T00:00:01Z",
        debugMode: "NORMAL",
      },
      {
        type: "workflow-meta",
        workflow: "debug",
        at: "2026-10-01T00:05:00Z",
        debugMode: "SOAK",
      },
    ]);
    expect((await route(file)).json).toMatchObject({ debugMode: "SOAK" });
  });

  it("[live=off] in the prompt drops the live gate; the issue body is not read", async () => {
    const off = await route(path.join(tmp(), "status.jsonl"), "/bkit-debug 7-x [live=off]");
    expect(off.json.gates).toEqual(GATES.slice(1));
    const body = path.join(tmp(), "issue-description.md");
    fs.writeFileSync(body, "please run with [live=off]");
    expect((await route(path.join(tmp(), "status.jsonl"))).json.gates).toEqual(GATES);
  });

  it("finds status.jsonl from --fid and --month", async () => {
    const root = tmp();
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
    const dir = path.join(root, "docs/plans/202610/logs/7-x");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
      path.join(dir, "status.jsonl"),
      JSON.stringify(started("debug", "2026-10-01T00:00:00Z")) + "\n",
    );
    const argv = ["status", "route", "--workflow=debug", `--prompt-file=${prompt("x")}`];
    const r = await run([...argv, "--fid=7-x", "--month=202610"], root);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ debugAttempt: 1 });
    expect((await run([...argv, "--fid=8-y", "--month=202610"], root)).json.debugAttempt).toBe(1);
  });

  it("refuses --prompt-file for another workflow, and a missing --file without --fid", async () => {
    const p = prompt("x");
    const other = ["status", "route", "--workflow=ship", `--prompt-file=${p}`];
    expect((await run([...other, `--file=${path.join(tmp(), "s.jsonl")}`])).code).toBe(2);
    expect((await run(["status", "route", "--workflow=debug", `--prompt-file=${p}`])).code).toBe(2);
    expect((await run(["status", "route", "--workflow=debug"])).code).toBe(2);
  });

  it("a missing prompt file is a usage error", async () => {
    const r = await run([
      "status",
      "route",
      `--file=${path.join(tmp(), "status.jsonl")}`,
      "--workflow=debug",
      `--prompt-file=${path.join(tmp(), "nope.md")}`,
    ]);
    expect(r.code).toBe(2);
    expect(r.err).toContain("nope.md");
  });
});

describe("bkit status route --workflow=build publish", () => {
  const runtimeRow = (runtime: string) => ({
    type: "runtime-resolved",
    workflow: "build",
    at: "2026-10-01T00:00:01Z",
    runtime,
    runtimeWorktrees: true,
    runtimeDevPushes: true,
    runtimeGithubCli: true,
  });
  const setup = (rows: object[], promptText: string, config?: object) => {
    const root = tmp();
    if (config)
      fs.writeFileSync(
        path.join(root, "package.json"),
        JSON.stringify({ bkit: { workflows: { build: { publish: config } } } }),
      );
    const file = path.join(root, "status.jsonl");
    fs.writeFileSync(file, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    const prompt = path.join(root, "prompt.md");
    fs.writeFileSync(prompt, promptText);
    return { root, file, prompt };
  };
  const route = (s: ReturnType<typeof setup>) =>
    run(
      ["status", "route", `--file=${s.file}`, "--workflow=build", `--prompt-file=${s.prompt}`],
      s.root,
    );
  const rows = (runtime: string) => [started("build", "2026-10-01T00:00:00Z"), runtimeRow(runtime)];

  it("lets the publish token override publish.local", async () => {
    const r = await route(setup(rows("LOCAL"), "/bkit-build 7 publish=true", { local: false }));
    expect(r.json).toMatchObject({ publish: true, publishSource: "token" });
    const h = await route(setup(rows("LOCAL"), "/bkit-build 7 publish=false"));
    expect(h.json).toMatchObject({ publish: false, publishSource: "token" });
  });

  it("reads publish.local on LOCAL without a token", async () => {
    const r = await route(setup(rows("LOCAL"), "/bkit-build 7", { local: false }));
    expect(r.json).toMatchObject({ publish: false, publishSource: "local" });
  });

  it("coerces publish false to true on a non-LOCAL runtime", async () => {
    const r = await route(setup(rows("CLOUD_CLAUDE"), "/bkit-build 7 publish=false"));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ publish: true, publishSource: "coerced" });
  });

  it("accepts --prompt-file with --workflow=build", async () => {
    const r = await route(setup(rows("LOCAL"), "/bkit-build 7"));
    expect(r.code).toBe(0);
    expect(r.json.debugMode).toBeNull();
    expect(r.json.gates).toBeUndefined();
  });

  it("ignores publish=maybe and falls through to config", async () => {
    const r = await route(setup(rows("LOCAL"), "/bkit-build 7 publish=maybe", { local: false }));
    expect(r.json).toMatchObject({ publish: false, publishSource: "local" });
  });

  it("refuses publish without a runtime-resolved row", async () => {
    const r = await route(setup([started("build", "2026-10-01T00:00:00Z")], "/bkit-build 7"));
    expect(r.code).toBe(4);
    expect(r.err).toContain("Step 2");
  });

  it("prints publishSource for token, local, remote and coerced", async () => {
    const sources = [
      (await route(setup(rows("LOCAL"), "publish=false"))).json.publishSource,
      (await route(setup(rows("LOCAL"), "x"))).json.publishSource,
      (await route(setup(rows("GITHUB_ACTION"), "x"))).json.publishSource,
      (await route(setup(rows("GITHUB_ACTION"), "publish=false"))).json.publishSource,
    ];
    expect(sources).toEqual(["token", "local", "remote", "coerced"]);
  });
});

describe("bkit status route --expect", () => {
  const file = () =>
    log([
      started("debug", "2026-10-01T00:00:00Z"),
      {
        type: "workflow-meta",
        workflow: "debug",
        at: "2026-10-01T00:00:01Z",
        debugMode: "NORMAL",
        pushMode: "PR",
      },
      done("debug", "debug-failure-diagnose", "2026-10-01T00:01:00Z", {
        verdict: "PASS",
        strategy: "STANDARD",
      }),
    ]);
  const route = (f: string, ...extra: string[]) =>
    run(["status", "route", `--file=${f}`, "--workflow=debug", ...extra]);

  it("passes when every field holds the expected value", async () => {
    const r = await route(file(), "--expect=debugMode=NORMAL", "--expect=pushMode=PR");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ debugMode: "NORMAL", pushMode: "PR" });
  });

  it("exits 4 naming a field that holds another value", async () => {
    const r = await route(file(), "--expect=debugMode=SOAK");
    expect(r.code).toBe(4);
    expect(r.err).toContain("debugMode is NORMAL, expected SOAK");
  });

  it("an expected field is also required: missing exits 4", async () => {
    const f = log([started("debug", "2026-10-01T00:00:00Z")]);
    expect((await route(f, "--expect=pushMode=PR")).code).toBe(4);
  });

  it("checks a step field with --step, and refuses an unknown field", async () => {
    const f = file();
    expect((await route(f, "--step=debug-failure-diagnose", "--expect=verdict=PASS")).code).toBe(0);
    expect((await route(f, "--expect=colour=red")).code).toBe(2);
    expect((await route(f, "--expect=verdict")).code).toBe(2);
  });
});

describe("bkit status meta", () => {
  it("appends a workflow-meta row the route read then sees", async () => {
    const file = log([started("debug", "2026-10-01T00:00:00Z")]);
    const w = await run([
      "status",
      "meta",
      `--file=${file}`,
      "--workflow=debug",
      "--debug-mode=SOAK",
      "--debug-attempt=2",
    ]);
    expect(w.code).toBe(0);
    expect(w.json.row).toMatchObject({
      type: "workflow-meta",
      workflow: "debug",
      debugMode: "SOAK",
      debugAttempt: 2,
    });
    expect(w.json.row.at).toMatch(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/);
    const r = await run(["status", "route", `--file=${file}`, "--workflow=debug"]);
    expect(r.json).toMatchObject({ debugMode: "SOAK", debugAttempt: 2 });
  });

  it("records openedPr, and refuses the removed --soak-entry and --decision", async () => {
    const file = log([started("debug", "2026-10-01T00:00:00Z")]);
    const meta = (...flags: string[]) =>
      run(["status", "meta", `--file=${file}`, "--workflow=debug", ...flags]);
    const w = await meta("--opened-pr");
    expect(w.code).toBe(0);
    expect(w.json.row).toMatchObject({ openedPr: true });
    expect((await meta("--soak-entry")).code).toBe(2);
    expect((await meta("--decision")).code).toBe(2);
  });

  it("--debug-attempt=run records the active run's number", async () => {
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      { type: "workflow-done", workflow: "debug", at: "2026-10-01T01:00:00Z" },
      started("debug", "2026-10-02T00:00:00Z"),
    ]);
    const w = await run([
      "status",
      "meta",
      `--file=${file}`,
      "--workflow=debug",
      "--debug-attempt=run",
    ]);
    expect(w.code).toBe(0);
    expect(w.json.row).toMatchObject({ debugAttempt: 2 });
  });

  it("meta refuses --plan-source", async () => {
    const file = log([started("build", "2026-10-01T00:00:00Z")]);
    const w = await run([
      "status",
      "meta",
      `--file=${file}`,
      "--workflow=build",
      "--plan-source=brief",
    ]);
    expect(w.code).toBe(2);
    expect(w.err).toContain("unknown flag --plan-source");
  });

  it.each([
    [["--debug-mode=TURBO"], 2],
    [["--push-mode=REMOTE"], 2],
    [["--debug-attempt=0"], 2],
    [[], 2],
  ])("rejects %j", async (flags, code) => {
    const file = log([started("debug", "2026-10-01T00:00:00Z")]);
    expect(
      (await run(["status", "meta", `--file=${file}`, "--workflow=debug", ...flags])).code,
    ).toBe(code);
  });

  it("never starts a log", async () => {
    const file = path.join(tmp(), "status.jsonl");
    expect(
      (await run(["status", "meta", `--file=${file}`, "--workflow=debug", "--push-mode=PR"])).code,
    ).toBe(3);
    expect(fs.existsSync(file)).toBe(false);
  });
});

describe("bkit status row", () => {
  it("appends a typed row with fields parsed as JSON where they are JSON", async () => {
    const file = log([started("ship", "2026-10-01T00:00:00Z")]);
    const r = await run([
      "status",
      "row",
      `--file=${file}`,
      "--workflow=ship",
      "--type=ship-gate-refusal",
      "--field=exitCode=11",
      "--field=head=abc123",
      "--field=dispatched=true",
    ]);
    expect(r.code).toBe(0);
    expect(r.json.row).toMatchObject({
      type: "ship-gate-refusal",
      workflow: "ship",
      exitCode: 11,
      head: "abc123",
      dispatched: true,
    });
    const last = JSON.parse(fs.readFileSync(file, "utf-8").trim().split("\n").at(-1)!);
    expect(last).toEqual(r.json.row);
  });

  it("refuses the engine-only types decision-counts and decision-answer", async () => {
    const file = log([started("build", "2026-10-01T00:00:00Z")]);
    const before = fs.readFileSync(file, "utf-8");
    for (const [type, verb] of [
      ["decision-counts", "decisions counts"],
      ["decision-answer", "decisions apply"],
    ] as const) {
      const r = await run([
        "status",
        "row",
        `--file=${file}`,
        "--workflow=build",
        `--type=${type}`,
        "--field=file=logs/build-decision-1-1.md",
      ]);
      expect(r.code).toBe(2);
      expect(`${JSON.stringify(r.json)}${r.err}`).toContain(verb);
      expect(fs.readFileSync(file, "utf-8")).toBe(before);
    }
  });

  it("refuses engine-only allowance-granted row type via status row", async () => {
    const file = log([started("build", "2026-10-01T00:00:00Z")]);
    const before = fs.readFileSync(file, "utf-8");
    const r = await run([
      "status",
      "row",
      `--file=${file}`,
      "--workflow=build",
      "--type=allowance-granted",
      "--field=point=build.escalate",
      "--field=value=2",
    ]);
    expect(r.code).toBe(2);
    expect(`${JSON.stringify(r.json)}${r.err}`).toMatch(/counters grant|decisions route/i);
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
  });

  it("status row refuses finding-check and points to review check", async () => {
    const file = log([started("build", "2026-10-01T00:00:00Z")]);
    const before = fs.readFileSync(file, "utf-8");
    const r = await run([
      "status",
      "row",
      `--file=${file}`,
      "--workflow=build",
      "--type=finding-check",
      "--field=id=C1-1",
    ]);
    expect(r.code).toBe(2);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("review check");
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
  });

  it("refuses hand-written test-replay-receipt and test-proof rows with tests replay owner hints", async () => {
    const file = log([started("build", "2026-10-01T00:00:00Z")]);
    const before = fs.readFileSync(file, "utf-8");
    for (const type of ["test-replay-receipt", "test-proof"] as const) {
      const r = await run([
        "status",
        "row",
        `--file=${file}`,
        "--workflow=build",
        `--type=${type}`,
        "--field=task=1",
      ]);
      expect(r.code).toBe(2);
      expect(`${JSON.stringify(r.json)}${r.err}`).toContain("tests replay");
      expect(fs.readFileSync(file, "utf-8")).toBe(before);
    }
  });

  it("refuses --type=auto-decision and names bkit decisions record", async () => {
    const file = log([started("design", "2026-10-01T00:00:00Z")]);
    const before = fs.readFileSync(file, "utf-8");
    // The choice record is the engine-only `decision-answer` row, written by `decisions record`.
    const r = await run([
      "status",
      "row",
      `--file=${file}`,
      "--workflow=design",
      "--type=decision-answer",
      "--field=point=design.grill",
    ]);
    expect(r.code).toBe(2);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("decisions record");
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
  });

  it("status row refuses compaction-advice and points to steps finish", async () => {
    const file = log([started("build", "2026-10-01T00:00:00Z")]);
    const before = fs.readFileSync(file, "utf-8");
    const r = await run([
      "status",
      "row",
      `--file=${file}`,
      "--workflow=build",
      "--type=compaction-advice",
      "--field=step=build-x",
    ]);
    expect(r.code).toBe(2);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("steps finish");
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
  });

  it.each([
    [["--type=step-done"], 2],
    [["--type=Ship_Gate"], 2],
    [["--type=x", "--field=at=now"], 2],
    [["--type=x", "--field=Bad=1"], 2],
  ])("refuses %j", async (flags, code) => {
    const file = log([started("ship", "2026-10-01T00:00:00Z")]);
    expect((await run(["status", "row", `--file=${file}`, "--workflow=ship", ...flags])).code).toBe(
      code,
    );
  });

  it("never starts a log (exit 3)", async () => {
    const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-row-")), "status.jsonl");
    expect(
      (await run(["status", "row", `--file=${file}`, "--workflow=ship", "--type=x"])).code,
    ).toBe(3);
    expect(fs.existsSync(file)).toBe(false);
  });

  it("bkit status row refuses manager-directed-fix and lists the allowed names", async () => {
    const file = log([started("build", "2026-12-08T10:00:00Z")]);
    const before = fs.readFileSync(file, "utf-8");
    const r = await run([
      "status",
      "row",
      `--file=${file}`,
      "--workflow=build",
      "--type=manager-directed-fix",
    ]);
    expect(r.code).toBe(2);
    const output = `${JSON.stringify(r.json)}${r.err}`;
    expect(output).toContain("directed-fix");
    expect(output).toContain("directed-signoff");
    expect(output).toContain("directed-change");
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
  });

  it("bkit status row refuses a directed-fix missing episode and names it", async () => {
    const file = log([started("build", "2026-12-08T10:00:00Z")]);
    const before = fs.readFileSync(file, "utf-8");
    const r = await run([
      "status",
      "row",
      `--file=${file}`,
      "--workflow=build",
      "--type=directed-fix",
      "--field=by=owner",
      "--field=via=direct",
      "--field=words=fix the typo",
      "--field=step=build-plan-verify",
      "--field=attempt=1",
      "--field=why=typo broke test",
      "--field=commit=abc1234",
      '--field=files=["src/a.ts"]',
      "--field=fix=fixed typo",
      "--field=resume=build-plan-verify attempt 2",
    ]);
    expect(r.code).toBe(2);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("episode");
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
  });

  it("bkit status row appends a complete directed-fix exactly as given", async () => {
    const file = log([started("build", "2026-12-08T10:00:00Z")]);
    const r = await run([
      "status",
      "row",
      `--file=${file}`,
      "--workflow=build",
      "--type=directed-fix",
      "--field=by=owner",
      "--field=via=direct",
      "--field=words=fix the typo",
      "--field=episode=2026-12-08T10:05:00Z",
      "--field=step=build-plan-verify",
      "--field=attempt=1",
      "--field=why=typo broke test",
      "--field=commit=abc1234",
      '--field=files=["src/a.ts"]',
      "--field=fix=fixed typo and reran unit test",
      "--field=resume=build-plan-verify attempt 2",
      "--field=group=1",
      "--field=limit=build.holistic",
    ]);
    expect(r.code).toBe(0);
    const expected = {
      type: "directed-fix",
      workflow: "build",
      by: "owner",
      via: "direct",
      words: "fix the typo",
      episode: "2026-12-08T10:05:00Z",
      step: "build-plan-verify",
      attempt: 1,
      why: "typo broke test",
      commit: "abc1234",
      files: ["src/a.ts"],
      fix: "fixed typo and reran unit test",
      resume: "build-plan-verify attempt 2",
      group: 1,
      limit: "build.holistic",
    };
    expect(r.json.row).toMatchObject(expected);
    const last = JSON.parse(fs.readFileSync(file, "utf-8").trim().split("\n").at(-1)!);
    expect(last).toEqual(r.json.row);
  });

  it("bkit status row accepts owner-answer with and without by", async () => {
    const file = log([started("build", "2026-12-08T10:00:00Z")]);
    const plain = await run([
      "status",
      "row",
      `--file=${file}`,
      "--workflow=build",
      "--type=owner-answer",
    ]);
    expect(plain.code).toBe(0);
    expect(plain.json.row).not.toHaveProperty("by");

    const byOwner = await run([
      "status",
      "row",
      `--file=${file}`,
      "--workflow=build",
      "--type=owner-answer",
      "--field=by=owner",
    ]);
    expect(byOwner.code).toBe(0);
    expect(byOwner.json.row).toMatchObject({ type: "owner-answer", by: "owner" });

    const byManager = await run([
      "status",
      "row",
      `--file=${file}`,
      "--workflow=build",
      "--type=owner-answer",
      "--field=by=manager",
    ]);
    expect(byManager.code).toBe(0);
    expect(byManager.json.row).toMatchObject({ type: "owner-answer", by: "manager" });

    const beforeBad = fs.readFileSync(file, "utf-8");
    const bad = await run([
      "status",
      "row",
      `--file=${file}`,
      "--workflow=build",
      "--type=owner-answer",
      "--field=by=headless",
    ]);
    expect(bad.code).toBe(2);
    expect(`${JSON.stringify(bad.json)}${bad.err}`).toContain("by");
    expect(fs.readFileSync(file, "utf-8")).toBe(beforeBad);
  });
});

describe("bkit status row owner-pause friction", () => {
  beforeEach(() => vi.stubEnv("BKIT_ENGINE_JOURNAL", "on"));
  afterEach(() => vi.unstubAllEnvs());
  const at = (s: number) => `2026-11-01T00:00:${String(s).padStart(2, "0")}Z`;

  /** A git checkout holding one IN_PROGRESS run's status.jsonl in the docs/plans layout. */
  function book(workflow: string) {
    const root = tmp();
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
    const file = path.join(root, "docs/plans/202611/logs/802-x/status.jsonl");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, `${JSON.stringify(started(workflow, at(0)))}\n`);
    return { root, file };
  }
  const friction = (root: string) => {
    const f = path.join(root, ".bkit", "friction.jsonl");
    if (!fs.existsSync(f)) return [];
    return fs
      .readFileSync(f, "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
  };
  const row = (root: string, file: string, workflow: string, type: string, ...fields: string[]) =>
    run(
      [
        "status",
        "row",
        `--file=${file}`,
        `--workflow=${workflow}`,
        `--type=${type}`,
        ...fields.map((f) => `--field=${f}`),
      ],
      root,
    );
  const pause = (root: string, file: string, workflow: string, reason: string) =>
    row(root, file, workflow, "owner-pause", `reason=${reason}`);
  const stepDone = (file: string, workflow: string, step: string) =>
    fs.appendFileSync(file, `${JSON.stringify(done(workflow, step, at(30)))}\n`);

  it("status row owner-pause appends one human-confirm friction row", async () => {
    const { root, file } = book("debug");
    const r = await pause(root, file, "debug", "foreign-path");
    expect(r.code).toBe(0);
    expect(r.json.row).toMatchObject({
      type: "owner-pause",
      workflow: "debug",
      reason: "foreign-path",
    });
    const rows = friction(root);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      kind: "friction",
      key: "owner-pause/debug.foreign-path",
      category: "human-confirm",
      by: { workflow: "debug", step: "owner-pause" },
      recurrenceCount: 1,
    });
  });

  it("status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason", async () => {
    const { root, file } = book("build");
    expect((await pause(root, file, "build", "decision")).code).toBe(0);
    expect((await row(root, file, "build", "owner-answer")).code).toBe(0);
    expect((await pause(root, file, "build", "decision")).code).toBe(0);
    expect((await pause(root, file, "build", "decision")).code).toBe(0);
    expect(friction(root)).toHaveLength(1);
    const pauses = readStatusRows(file).filter((r) => r.type === "owner-pause");
    expect(pauses).toHaveLength(3);
  });

  it("status row owner-pause with a new reason appends its own row with no step-done in between", async () => {
    const { root, file } = book("design");
    for (const reason of ["grill", "grill", "draft", "grill", "draft"]) {
      expect((await pause(root, file, "design", reason)).code).toBe(0);
    }
    const rows = friction(root);
    expect(rows.map((r) => r["key"])).toEqual([
      "owner-pause/design.grill",
      "owner-pause/design.draft",
    ]);
    expect(rows.map((r) => r["recurrenceCount"])).toEqual([1, 1]);
  });

  it("status row owner-pause in a later pause appends a same-key recurrence", async () => {
    const { root, file } = book("build");
    expect((await pause(root, file, "build", "decision")).code).toBe(0);
    stepDone(file, "build", "build-decisions");
    expect((await pause(root, file, "build", "decision")).code).toBe(0);
    const rows = friction(root);
    expect(rows.map((r) => r["key"])).toEqual([
      "owner-pause/build.decision",
      "owner-pause/build.decision",
    ]);
    expect(rows.map((r) => r["recurrenceCount"])).toEqual([1, 2]);
    expect(rows[0]).not.toHaveProperty("lastConfirmed");
    expect(rows[1]!["lastConfirmed"]).toBe(rows[1]!["ts"]);
  });

  it("status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off", async () => {
    const { root, file } = book("ship");
    expect((await row(root, file, "ship", "ship-gate-refusal", "exitCode=11")).code).toBe(0);
    expect((await row(root, file, "ship", "owner-answer")).code).toBe(0);
    expect(friction(root)).toHaveLength(0);
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "off");
    expect((await pause(root, file, "ship", "merge")).code).toBe(0);
    expect(friction(root)).toHaveLength(0);
    expect(readStatusRows(file).filter((r) => r.type === "owner-pause")).toHaveLength(1);
  });

  it("status row owner-pause keeps the status row and exits 4 when the friction row cannot be written", async () => {
    const { root, file } = book("build");
    fs.writeFileSync(path.join(root, ".bkit"), "not a directory");
    const r = await pause(root, file, "build", "decision");
    expect(r.code).toBe(4);
    expect(r.err).toContain("friction");
    expect(readStatusRows(file).filter((r) => r.type === "owner-pause")).toHaveLength(1);
  });
});

describe("bkit status invocation", () => {
  const REL = "docs/plans/202611/logs/860-x/status.jsonl";
  const runRepo = (rows: object[] = [started("build", "2026-11-09T10:00:00Z")]) => {
    const root = tmp();
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
    fs.mkdirSync(path.dirname(path.join(root, REL)), { recursive: true });
    fs.writeFileSync(path.join(root, REL), rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    return root;
  };

  it("issues invocation metadata from an explicit run and registered step", async () => {
    const root = runRepo();
    const statusBefore = fs.readFileSync(path.join(root, REL), "utf-8");
    const r = await run(
      [
        "status",
        "invocation",
        "--workflow=build",
        "--step=build-branch-sync",
        `--file=${REL}`,
        "--agent=bkit-build-plan-tests",
        "--host=claude",
        "--configured-model=sonnet",
      ],
      root,
    );
    expect(r.code).toBe(0);
    // Number, title and paths come from the step table and the explicit run, not the caller.
    expect(r.json).toMatchObject({
      workflow: "build",
      step: "build-branch-sync",
      number: 3,
      title: "Branch Sync",
      run: 1,
      scope: "run",
      statusPath: path.join(root, REL),
      bookRoot: root,
      agent: "bkit-build-plan-tests",
      host: "claude",
      configuredModel: "sonnet",
    });
    expect(typeof r.json.invocation).toBe("string");
    expect(r.json.invocation).not.toBe("");
    // Issuing appends only the invocation event to the issuing run's own status log; the receipt is an outbox index.
    const statusAfter = fs.readFileSync(path.join(root, REL), "utf-8");
    expect(statusAfter.startsWith(statusBefore)).toBe(true);
    expect(statusAfter.length).toBeGreaterThan(statusBefore.length);
    expect(statusAfter.slice(statusBefore.length)).toContain(String(r.json.invocation));
    expect(fs.existsSync(String(r.json.receipt))).toBe(true);
    expect(String(r.json.receipt)).toContain("bkit-outbox");

    // An unregistered step, and a step of another workflow, are refused.
    const bad = await run(
      ["status", "invocation", "--workflow=build", "--step=not-a-step", `--file=${REL}`],
      root,
    );
    expect(bad.code).toBe(2);
    const cross = await run(
      ["status", "invocation", "--workflow=build", "--step=plan-generate", `--file=${REL}`],
      root,
    );
    expect(cross.code).toBe(2);

    // A runless audit gets scoped outbox authority without a fabricated run or status file.
    const bare = tmp();
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: bare });
    const audit = await run(
      ["status", "invocation", "--standalone=audit", "--name=bkit-audit-example"],
      bare,
    );
    expect(audit.code).toBe(0);
    expect(audit.json).toMatchObject({ scope: "outbox", run: null, statusPath: null });
    expect(fs.existsSync(String(audit.json.receipt))).toBe(true);
    expect(fs.existsSync(path.join(bare, "docs"))).toBe(false);
  });

  it("refuses to issue an invocation into a status file outside the issuing checkout", async () => {
    const mine = runRepo();
    const other = runRepo();
    const otherFile = path.join(other, REL);
    const before = fs.readFileSync(otherFile, "utf-8");
    const mineBefore = fs.readFileSync(path.join(mine, REL), "utf-8");
    const r = await run(
      [
        "status",
        "invocation",
        "--workflow=build",
        "--step=build-branch-sync",
        `--file=${otherFile}`,
      ],
      mine,
    );
    expect(r.code).not.toBe(0);
    expect(fs.readFileSync(otherFile, "utf-8")).toBe(before);
    expect(fs.readFileSync(path.join(mine, REL), "utf-8")).toBe(mineBefore);
    const relative = path.relative(mine, otherFile);
    const viaRelative = await run(
      [
        "status",
        "invocation",
        "--workflow=build",
        "--step=build-branch-sync",
        `--file=${relative}`,
      ],
      mine,
    );
    expect(viaRelative.code).not.toBe(0);
    expect(fs.readFileSync(otherFile, "utf-8")).toBe(before);
  });

  it("refuses a status file inside a worktree nested under the issuing checkout", async () => {
    const mine = runRepo();
    const nested = path.join(mine, "nested");
    fs.mkdirSync(path.join(nested, path.dirname(REL)), { recursive: true });
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: nested });
    const nestedFile = path.join(nested, REL);
    fs.writeFileSync(nestedFile, JSON.stringify(started("build", "2026-11-09T10:00:00Z")) + "\n");
    const before = fs.readFileSync(nestedFile, "utf-8");
    const r = await run(
      [
        "status",
        "invocation",
        "--workflow=build",
        "--step=build-branch-sync",
        `--file=${nestedFile}`,
      ],
      mine,
    );
    expect(r.code).not.toBe(0);
    expect(r.err).toContain("outside this checkout");
    expect(fs.readFileSync(nestedFile, "utf-8")).toBe(before);
  });

  it("still accepts a status file named through a linked alias of the checkout", async () => {
    const root = runRepo();
    const alias = path.join(tmp(), "alias");
    fs.symlinkSync(root, alias);
    const r = await run(
      [
        "status",
        "invocation",
        "--workflow=build",
        "--step=build-branch-sync",
        `--file=${path.join(alias, REL)}`,
      ],
      root,
    );
    expect(r.code, r.err).toBe(0);
    expect(fs.readFileSync(path.join(root, REL), "utf-8")).toContain(String(r.json.invocation));
  });

  it("issues an invocation for a status file that is a link inside the checkout, and the invocation resolves", async () => {
    const root = runRepo();
    const real = path.join(root, REL);
    const target = path.join(path.dirname(real), "real-status.jsonl");
    fs.renameSync(real, target);
    fs.symlinkSync(target, real);
    const before = fs.readFileSync(target, "utf-8");
    const r = await run(
      ["status", "invocation", "--workflow=build", "--step=build-branch-sync", `--file=${REL}`],
      root,
    );
    expect(r.err).not.toContain("is a symbolic link");
    expect(r.code).toBe(0);
    expect(typeof r.json.invocation).toBe("string");
    expect(r.json.invocation).not.toBe("");
    const after = fs.readFileSync(target, "utf-8");
    expect(after.startsWith(before)).toBe(true);
    expect(after.slice(before.length)).toContain(String(r.json.invocation));
    expect(fs.existsSync(String(r.json.receipt))).toBe(true);
  });

  it("writes no absolute checkout path into the run's committed invocation event", async () => {
    const root = runRepo();
    const statusFile = path.join(root, REL);
    const before = fs.readFileSync(statusFile, "utf-8");
    const issued = await run(
      [
        "status",
        "invocation",
        "--workflow=build",
        "--step=build-branch-sync",
        `--file=${REL}`,
        "--agent=bkit-build-plan-tests",
        "--host=claude",
        "--configured-model=sonnet",
      ],
      root,
    );
    expect(issued.code).toBe(0);
    const id = String(issued.json.invocation);

    const after = fs.readFileSync(statusFile, "utf-8");
    const added = after.slice(before.length);
    const events = added
      .split("\n")
      .filter((l) => l !== "")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ type: "invocation", id });

    // The committed row names the checkout nowhere: no absolute path in any field.
    expect(added).not.toContain(root);
    expect(added).not.toContain(os.homedir());
    const absolute = Object.entries(events[0]!)
      .filter(([, value]) => path.isAbsolute(String(value)))
      .map(([key]) => key);
    expect(absolute).toEqual([]);

    // The private receipt and the printed result keep the absolute paths.
    expect(issued.json.statusPath).toBe(statusFile);
    expect(issued.json.bookRoot).toBe(root);

    // A lookup still resolves the absolute paths from the relative event and the current top.
    fs.rmSync(String(issued.json.receipt));
    expect(resolveInvocation(root, id, {})).toMatchObject({
      id,
      statusPath: statusFile,
      bookRoot: root,
    });
  });

  it("records the issued invocation in the run status log and rebuilds a deleted receipt", async () => {
    const root = runRepo();
    const statusFile = path.join(root, REL);
    const before = fs.readFileSync(statusFile, "utf-8");
    const issued = await run(
      [
        "status",
        "invocation",
        "--workflow=build",
        "--step=build-branch-sync",
        `--file=${REL}`,
        "--agent=bkit-build-plan-tests",
        "--host=claude",
        "--configured-model=sonnet",
      ],
      root,
    );
    expect(issued.code).toBe(0);
    const id = String(issued.json.invocation);

    // The run's own status log gains exactly one additive row, and it names the invocation.
    const after = fs.readFileSync(statusFile, "utf-8");
    expect(after.startsWith(before)).toBe(true);
    const added = after
      .slice(before.length)
      .split("\n")
      .filter((l) => l !== "")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(added).toHaveLength(1);
    expect(JSON.stringify(added[0])).toContain(id);
    expect(added[0]).toMatchObject({
      workflow: "build",
      step: "build-branch-sync",
      agent: "bkit-build-plan-tests",
    });

    // Losing the receipt does not lose the live run's id: the lookup rebuilds it from the event.
    fs.rmSync(String(issued.json.receipt));
    expect(fs.existsSync(String(issued.json.receipt))).toBe(false);
    const resolved = resolveInvocation(root, id, {});
    expect(resolved).toMatchObject({
      id,
      workflow: "build",
      step: "build-branch-sync",
      agent: "bkit-build-plan-tests",
      statusPath: statusFile,
      run: 1,
    });
    expect(fs.existsSync(String(issued.json.receipt))).toBe(true);

    // A forged id with no event stays refused, and the lookup adds nothing to the log.
    expect(() => resolveInvocation(root, `inv-${"0".repeat(32)}`, {})).toThrow(/invocation/);
    expect(fs.readFileSync(statusFile, "utf-8")).toBe(after);
  });

  it("binds group and attempt and registers setup, remediation and ship steps", async () => {
    const root = runRepo([
      started("build", "2026-11-09T10:00:00Z"),
      started("ship", "2026-11-09T10:30:00Z"),
    ]);
    const issue = (workflow: string, step: string, extra: string[] = []) =>
      run(
        [
          "status",
          "invocation",
          `--workflow=${workflow}`,
          `--step=${step}`,
          `--file=${REL}`,
          ...extra,
        ],
        root,
      );

    const remediate = await issue("build", "build-plan-gaps-remediate", [
      "--group=2",
      "--attempt=3",
      "--agent=bkit-build-plan-gaps-remediate",
    ]);
    expect(remediate.code).toBe(0);
    expect(remediate.json).toMatchObject({
      scope: "run",
      group: "2",
      attempt: "3",
      agent: "bkit-build-plan-gaps-remediate",
      bookRoot: root,
    });
    // An agent with no reported model is recorded unavailable.
    expect(remediate.json.observedModel).toBe("unavailable");

    const setup = await issue("build", "build-worktree-setup");
    expect(setup.json).toMatchObject({
      number: 2,
      group: null,
      attempt: null,
      observedModel: null,
    });

    const ship = await issue("ship", "ship-summary");
    expect(ship.code).toBe(0);
    expect(ship.json).toMatchObject({ workflow: "ship", number: 6, bookRoot: root });

    const debug = await issue("debug", "debug-run-tests");
    expect(debug.code).toBe(0);
    expect(debug.json).toMatchObject({ workflow: "debug", number: 3 });

    // Malformed ids and standalone calls with a group are refused.
    expect((await issue("build", "build-branch-sync", ["--group=a/b"])).code).toBe(2);
    expect((await issue("build", "build-branch-sync", ["--agent=Bad Name"])).code).toBe(2);
    const bare = await run(
      ["status", "invocation", "--standalone=utility", "--name=u", "--group=1"],
      root,
    );
    expect(bare.code).toBe(2);
    const runless = await run(
      ["status", "invocation", "--standalone=audit", "--name=bkit-audit-x", "--agent=bkit-audit-x"],
      root,
    );
    expect(runless.json).toMatchObject({
      declaredStep: "audit:bkit-audit-x",
      allowedAgent: "bkit-audit-x",
      observedModel: "unavailable",
    });
  });
  it("a standalone invocation named for a shipped subagent without --agent is refused", async () => {
    const root = runRepo();
    const bare = await run(
      ["status", "invocation", "--standalone=utility", "--name=bkit-utility-update-decisions"],
      root,
    );
    expect(bare.code).not.toBe(0);
    expect(bare.json?.invocation).toBeUndefined();
  });
  it("registers the no-plan conversion step", async () => {
    const root = runRepo([started("build", "2026-11-09T10:00:00Z")]);
    const convert = await run(
      ["status", "invocation", "--workflow=build", "--step=build-plan-convert", `--file=${REL}`],
      root,
    );
    expect(convert.code).toBe(0);
    expect(convert.json).toMatchObject({
      workflow: "build",
      step: "build-plan-convert",
      number: 4,
      bookRoot: root,
    });
  });
});

describe("bkit status resume with an unticked takeover task", () => {
  const TEST = "src/a.test.ts";
  const takeoverPlan = (ticked: boolean) =>
    [
      "# Plan",
      "",
      "## The work",
      "",
      "<!-- bkit:group 1 start -->",
      "### GROUP 1: Group 1 title",
      "",
      "<!-- bkit:task 1 start -->",
      "- [x] **TASK 1:** Task 1 title.",
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:**",
      `    - \`${TEST}\` \`adds a row\` fails on the stub`,
      "<!-- bkit:task 1 end -->",
      "",
      "<!-- bkit:group 1 end -->",
      "",
      "<!-- bkit:group 2 start -->",
      "### GROUP 2: Planned tests the build took over",
      "",
      "<!-- bkit:task 2 start -->",
      `- [${ticked ? "x" : " "}] **TASK 2:** Take over \`adds a row\` from TASK 1`,
      "  - **DEPENDS ON:** 1",
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:**",
      `    - \`${TEST}\` \`adds a row\` fails until TASK 1's code exists: prior change`,
      "<!-- bkit:task 2 end -->",
      "",
      "<!-- bkit:group 2 end -->",
      "",
    ].join("\n");
  const takeoverRow = {
    type: "step-done",
    workflow: "build",
    step: "build-takeover",
    status: "DONE",
    at: "2026-11-01T00:11:00Z",
    parentSha: SHA,
    artifacts: [],
    task: 2,
    from: 1,
    test: TEST,
    name: "adds a row",
    reason: "prior change",
  };
  const redRow = {
    type: "step-done",
    workflow: "build",
    step: "build-tests-red",
    status: "DONE",
    at: "2026-11-01T00:12:00Z",
    parentSha: SHA,
    artifacts: [],
    group: 2,
    tests: [{ task: 2, test: TEST, testName: "adds a row", state: "red", blob: null }],
  };
  /** A red holistic pause: the loop question the only one undecided. */
  const holisticPause = [
    "Status: OPEN",
    "From: holistic",
    "Group: 1",
    "Holistic attempt: 1",
    "Gate: FAIL",
    "",
    "build holistic: attempt 3 of 3",
    "",
    "## Progress",
    "",
    "**Q1 — Holistic loop:** another fix round?",
    "A) Try again — another fix round runs",
    "B) Stop — the run ends here",
    "Recommended: A) Try again — the last round made progress",
    "",
  ].join("\n");

  /** A checkout laid out as a feature's logs: status rows, the run plan beside them, and `pause` when given. */
  function feature(o: { rows: object[]; ticked?: boolean; pause?: string }) {
    const root = tmp();
    const logs = path.join(root, "docs/plans/202612/logs/9-x");
    fs.mkdirSync(logs, { recursive: true });
    const status = path.join(logs, "status.jsonl");
    fs.writeFileSync(status, o.rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    fs.writeFileSync(
      path.join(root, "docs/plans/202612/9-x-plan.md"),
      takeoverPlan(o.ticked === true),
    );
    if (o.pause !== undefined) fs.writeFileSync(path.join(logs, "build-decision-1-1.md"), o.pause);
    return { root, status };
  }
  const resume = (f: { root: string; status: string }) =>
    run(["status", "resume", "--workflow=build", `--file=${f.status}`], f.root);
  const holisticRows = [
    started("build", "2026-11-01T00:00:00Z"),
    done("build", "build-plan-verify-holistic", "2026-11-01T00:10:00Z", { verdict: "FAIL" }),
    takeoverRow,
  ];

  it("status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red", async () => {
    const plain = await resume(feature({ rows: holisticRows, pause: holisticPause }));
    expect(plain.code).toBe(0);
    expect(plain.json).toMatchObject({
      gateRerun: true,
      rerunFrom: "holistic",
      step: "build-plan-tasks",
      number: 7,
      title: "Plan Execute",
    });
    const recorded = await resume(
      feature({ rows: [...holisticRows, redRow], pause: holisticPause }),
    );
    expect(recorded.json).toMatchObject({
      gateRerun: true,
      rerunFrom: "holistic",
      step: "build-plan-tasks",
      number: 7,
    });
    // Every takeover task ticked: the holistic gate re-runs at Step 10 as before.
    const built = await resume(
      feature({ rows: [...holisticRows, redRow], ticked: true, pause: holisticPause }),
    );
    expect(built.json).toMatchObject({ gateRerun: true, rerunFrom: "holistic", number: 10 });
  });

  it("status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked", async () => {
    const decided = (route: string, extra: object[] = []) => [
      ...holisticRows,
      ...extra,
      done("build", "build-decision", "2026-11-01T00:20:00Z", { route }),
    ];
    for (const route of ["continue", "holistic"]) {
      const r = await resume(feature({ rows: decided(route) }));
      expect(r.code, route).toBe(0);
      expect(r.json, route).toMatchObject({
        step: "build-plan-tasks",
        number: 7,
        title: "Plan Execute",
      });
      const afterRed = await resume(feature({ rows: decided(route, [redRow]) }));
      expect(afterRed.json, route).toMatchObject({ step: "build-plan-tasks", number: 7 });
    }
    // With every takeover task ticked the recorded routes stand.
    const cont = await resume(feature({ rows: decided("continue", [redRow]), ticked: true }));
    expect(cont.json).toMatchObject({ step: "build-challenge", number: 11 });
    const hol = await resume(feature({ rows: decided("holistic", [redRow]), ticked: true }));
    expect(hol.json).toMatchObject({ step: "build-plan-verify-holistic", number: 10 });
  });

  /** `feature`, in a git checkout whose HEAD is the commit a verify row can name. */
  function recoverable(o: {
    rows: (sha: string) => object[];
    pause?: string;
    ticked?: boolean;
    resolvable: boolean;
  }) {
    const root = tmp();
    const git = (...args: string[]) =>
      spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
        cwd: root,
        encoding: "utf-8",
      }).stdout.trim();
    git("init", "-q", "-b", "dev");
    fs.writeFileSync(path.join(root, "a.ts"), "export const a = 1;\n");
    git("add", "-A");
    git("commit", "-q", "-m", "base");
    const sha = o.resolvable ? git("rev-parse", "HEAD") : "0".repeat(40);
    const logs = path.join(root, "docs/plans/202612/logs/9-x");
    fs.mkdirSync(logs, { recursive: true });
    const status = path.join(logs, "status.jsonl");
    fs.writeFileSync(
      status,
      o
        .rows(sha)
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );
    fs.writeFileSync(
      path.join(root, "docs/plans/202612/9-x-plan.md"),
      takeoverPlan(o.ticked === true),
    );
    if (o.pause !== undefined) fs.writeFileSync(path.join(logs, "build-decision-1-1.md"), o.pause);
    // The verify step's own commit: the rows land in a commit after the one `sha` names.
    git("add", "-A");
    git("commit", "-q", "-m", "chore(9-x): plan-verify attempt 1");
    return { root, status };
  }
  const verifyRow = (sha: string, step: string, extra: Record<string, unknown> = {}) =>
    done("build", step, "2026-11-01T00:10:00Z", { verdict: "FAIL", parentSha: sha, ...extra });
  /** An open pause with one answered item and one unanswered one: a mixed pause. */
  const mixedPause = (from: string) =>
    [
      "Status: OPEN",
      `From: ${from}`,
      "Group: 1",
      `${from === "holistic" ? "Holistic" : "Verify"} attempt: 1`,
      "Source changed: false",
      "",
      "**Q1 — Task 1 gap:** accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — minor",
      "Decision: Accept — minor",
      "",
      "**Q2 — Task 3 gap:** accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — minor",
      "",
    ].join("\n");

  it("status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers", async () => {
    // An open mixed pause whose group verification commit cannot be resolved: the signal comes
    // before the unanswered question, names the group, and leaves the questions as they are.
    const mixed = recoverable({
      resolvable: false,
      rows: (sha) => [
        started("build", "2026-11-01T00:00:00Z"),
        verifyRow(sha, "build-plan-verify", { group: 1 }),
      ],
      pause: mixedPause("verify"),
    });
    const decisionBefore = fs.readFileSync(
      path.join(path.dirname(mixed.status), "build-decision-1-1.md"),
      "utf-8",
    );
    const open = await resume(mixed);
    expect(open.code).toBe(0);
    expect(open.json).toMatchObject({
      step: "build-plan-verify",
      number: 8,
      verificationRecovery: { scope: "group", group: 1 },
    });
    expect(String(open.json.verificationRecovery.file)).toMatch(/build-decision-1-1\.md$/);
    expect(
      fs.readFileSync(path.join(path.dirname(mixed.status), "build-decision-1-1.md"), "utf-8"),
    ).toBe(decisionBefore);

    // The same pause with a resolvable commit asks its question as before: no recovery signal.
    const known = recoverable({
      resolvable: true,
      rows: (sha) => [
        started("build", "2026-11-01T00:00:00Z"),
        verifyRow(sha, "build-plan-verify", { group: 1 }),
      ],
      pause: mixedPause("verify"),
    });
    expect((await resume(known)).json.verificationRecovery).toBeFalsy();

    // A recorded settled decision: continue does not skip the verification whose commit is gone.
    const recorded = (route: string, step: string, group?: Record<string, unknown>) =>
      recoverable({
        resolvable: false,
        rows: (sha) => [
          started("build", "2026-11-01T00:00:00Z"),
          verifyRow(sha, step, group),
          done("build", "build-decision", "2026-11-01T00:20:00Z", { route, parentSha: sha }),
        ],
      });
    const group = await resume(recorded("continue", "build-plan-verify", { group: 1 }));
    expect(group.json).toMatchObject({
      step: "build-plan-verify",
      number: 8,
      verificationRecovery: { scope: "group", group: 1 },
    });
    const whole = await resume(recorded("continue", "build-plan-verify-holistic"));
    expect(whole.json).toMatchObject({
      step: "build-plan-verify-holistic",
      number: 10,
      verificationRecovery: { scope: "build" },
    });

    // Unfinished takeover code is built first; verification follows it.
    const takeover = recoverable({
      resolvable: false,
      rows: (sha) => [
        started("build", "2026-11-01T00:00:00Z"),
        verifyRow(sha, "build-plan-verify-holistic"),
        { ...takeoverRow, parentSha: sha },
        done("build", "build-decision", "2026-11-01T00:20:00Z", {
          route: "continue",
          parentSha: sha,
        }),
      ],
    });
    expect((await resume(takeover)).json).toMatchObject({
      step: "build-plan-tasks",
      number: 7,
      verificationRecovery: { scope: "build" },
    });
  });

  it("status resume computes allowance-aware challengeMax and challengeDone false after UNSETTLED Try again grant", async () => {
    const dir = tmp();
    fs.writeFileSync(
      path.join(dir, "package.json"),
      JSON.stringify({ bkit: { workflows: { build: { challenge: { maxAttempts: 2 } } } } }),
    );
    const file = path.join(dir, "status.jsonl");
    const baseRows = [
      {
        type: "workflow-started",
        workflow: "build",
        at: "2026-10-01T00:00:00Z",
        limits: { "build.challenge": { ask: false, max: 2 } },
      },
      done("build", "build-challenge", "2026-10-01T00:01:00Z", {
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
      }),
      done("build", "build-plan-tasks", "2026-10-01T00:02:00Z", { group: 2, verdict: "PASS" }),
      done("build", "build-challenge", "2026-10-01T00:03:00Z", {
        attempt: 2,
        round: 2,
        verdict: "CONCERNS",
      }),
      done("build", "build-run-tests", "2026-10-01T00:04:00Z", { attempt: 1, verdict: "PASS" }),
    ];

    // Before the allowance grant, round 2 is the max so challengeDone is true.
    fs.writeFileSync(file, baseRows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    const before = await run(["status", "resume", `--file=${file}`, "--workflow=build"], dir);
    expect(before.code, before.err).toBe(0);
    expect(before.json).toMatchObject({ challengeDone: true, challengeRound: 2 });

    // After the UNSETTLED Try again allowance grant, effective challengeMax rises to 4.
    fs.appendFileSync(
      file,
      `${JSON.stringify({
        type: "allowance-granted",
        workflow: "build",
        at: "2026-10-01T00:05:00Z",
        point: "build.challenge",
        value: 2,
      })}\n`,
    );
    const after = await run(["status", "resume", `--file=${file}`, "--workflow=build"], dir);
    expect(after.code, after.err).toBe(0);
    expect(after.json).toMatchObject({ challengeDone: false, challengeRound: 3 });
  });

  it("status resume keeps challengeRound and challengeDone false after a CHECK_HARM build-decision with route challenge", async () => {
    const dir = tmp();
    fs.writeFileSync(
      path.join(dir, "package.json"),
      JSON.stringify({ bkit: { workflows: { build: { challenge: { maxAttempts: 2 } } } } }),
    );
    const file = path.join(dir, "status.jsonl");

    // Round 1: build-decision(route=challenge) right after build-challenge must not advance challengeRound to 2.
    fs.writeFileSync(
      file,
      [
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-10-01T00:00:00Z",
          limits: { "build.challenge": { ask: false, max: 2 } },
        },
        done("build", "build-challenge", "2026-10-01T00:01:00Z", {
          attempt: 1,
          round: 1,
          verdict: "CONCERNS",
        }),
        done("build", "build-decision", "2026-10-01T00:02:00Z", {
          attempt: 1,
          route: "challenge",
        }),
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );
    const r1 = await run(["status", "resume", `--file=${file}`, "--workflow=build"], dir);
    expect(r1.code, r1.err).toBe(0);
    expect(r1.json).toMatchObject({
      step: "build-challenge",
      number: 11,
      challengeRound: 1,
      challengeDone: false,
    });

    // Final round (round 2): build-decision(route=challenge) must not flip challengeDone to true.
    fs.writeFileSync(
      file,
      [
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-10-01T00:00:00Z",
          limits: { "build.challenge": { ask: false, max: 2 } },
        },
        done("build", "build-challenge", "2026-10-01T00:01:00Z", {
          attempt: 1,
          round: 1,
          verdict: "CONCERNS",
        }),
        done("build", "build-plan-tasks", "2026-10-01T00:02:00Z", { group: 2, verdict: "PASS" }),
        done("build", "build-challenge", "2026-10-01T00:03:00Z", {
          attempt: 2,
          round: 2,
          verdict: "CONCERNS",
        }),
        done("build", "build-decision", "2026-10-01T00:04:00Z", {
          attempt: 1,
          route: "challenge",
        }),
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );
    const r2 = await run(["status", "resume", `--file=${file}`, "--workflow=build"], dir);
    expect(r2.code, r2.err).toBe(0);
    expect(r2.json).toMatchObject({
      step: "build-challenge",
      number: 11,
      challengeRound: 2,
      challengeDone: false,
    });
  });
});

describe("bkit status resume after build-plan-tasks HANDOVER", () => {
  const planWithTwoTasks = [
    "# Plan",
    "",
    "## The work",
    "",
    "<!-- bkit:group 1 start -->",
    "### GROUP 1: First group",
    "",
    "<!-- bkit:task 1 start -->",
    "- [x] **TASK 1:** Already done",
    "  - **DONE WHEN:** passes",
    "<!-- bkit:task 1 end -->",
    "",
    "<!-- bkit:group 1 end -->",
    "",
    "<!-- bkit:group 2 start -->",
    "### GROUP 2: Active group",
    "",
    "<!-- bkit:task 2 start -->",
    "- [ ] **TASK 2:** Implement A",
    "  - **DONE WHEN:** passes",
    "<!-- bkit:task 2 end -->",
    "",
    "<!-- bkit:task 3 start -->",
    "- [ ] **TASK 3:** Implement B",
    "  - **DONE WHEN:** passes",
    "<!-- bkit:task 3 end -->",
    "",
    "<!-- bkit:group 2 end -->",
    "",
  ].join("\n");

  function setupHandover(o: { plan?: string; log?: string }) {
    const root = tmp();
    const logs = path.join(root, "docs/plans/202612/logs/9-handover");
    fs.mkdirSync(logs, { recursive: true });
    const status = path.join(logs, "status.jsonl");
    const rows = [
      started("build", "2026-11-01T00:00:00Z"),
      done("build", "build-plan-tasks", "2026-11-01T00:10:00Z", {
        group: 2,
        verdict: "HANDOVER",
      }),
    ];
    fs.writeFileSync(status, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    if (o.plan !== undefined)
      fs.writeFileSync(path.join(root, "docs/plans/202612/9-handover-plan.md"), o.plan);
    if (o.log !== undefined) fs.writeFileSync(path.join(logs, "build-plan-tasks-2-log.md"), o.log);
    return { root, status };
  }

  const resume = (f: { root: string; status: string }) =>
    run(["status", "resume", "--workflow=build", `--file=${f.status}`], f.root);

  it("routes HANDOVER to build-plan-verify (Step 8, same group) when every task in the group is logged DONE or BLOCKED", async () => {
    const allDone = await resume(
      setupHandover({
        plan: planWithTwoTasks,
        log: [
          "Verdict: HANDOVER",
          "<!-- verdict:end -->",
          "DONE — TASK 2: implemented A",
          "DONE — TASK 3: implemented B",
          "",
        ].join("\n"),
      }),
    );
    expect(allDone.code).toBe(0);
    expect(allDone.json).toMatchObject({
      step: "build-plan-verify",
      number: 8,
      title: "Plan Verify",
      after: "build-plan-tasks",
      group: 2,
      active: true,
    });

    const mixedClosed = await resume(
      setupHandover({
        plan: planWithTwoTasks,
        log: [
          "Verdict: HANDOVER",
          "<!-- verdict:end -->",
          "DONE — TASK 2: implemented A",
          "BLOCKED — TASK 3: missing fixture",
          "",
        ].join("\n"),
      }),
    );
    expect(mixedClosed.code).toBe(0);
    expect(mixedClosed.json).toMatchObject({
      step: "build-plan-verify",
      number: 8,
      title: "Plan Verify",
      after: "build-plan-tasks",
      group: 2,
    });
  });

  it("keeps build-plan-tasks (Step 7, same group) on HANDOVER when at least one task in the group is still open", async () => {
    const partial = await resume(
      setupHandover({
        plan: planWithTwoTasks,
        log: ["Verdict: HANDOVER", "<!-- verdict:end -->", "DONE — TASK 2: implemented A", ""].join(
          "\n",
        ),
      }),
    );
    expect(partial.code).toBe(0);
    expect(partial.json).toMatchObject({
      step: "build-plan-tasks",
      number: 7,
      title: "Plan Execute",
      after: "build-plan-tasks",
      group: 2,
      active: true,
    });

    const noLog = await resume(setupHandover({ plan: planWithTwoTasks }));
    expect(noLog.code).toBe(0);
    expect(noLog.json).toMatchObject({
      step: "build-plan-tasks",
      number: 7,
      after: "build-plan-tasks",
      group: 2,
    });
  });
});

describe("bkit status route without strategy labels", () => {
  const testRun = (
    workflow: string,
    step: string,
    at: string,
    attempt: number,
    failedTests: string[],
  ) => ({
    type: "test-run",
    workflow,
    step,
    at,
    attempt,
    verdict: failedTests.length > 0 ? "FAIL" : "PASS",
    failures: failedTests.length,
    failedTests,
  });

  it("status route returns repeatTests without strategy or nextStrategy fields", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-plan-verify", "2026-10-01T00:01:00Z", {
        group: 1,
        attempt: 1,
        verdict: "FAIL",
        failures: 1,
      }),
      testRun("build", "build-group-gate-1", "2026-10-01T00:01:30Z", 1, ["a"]),
      started("build", "2026-10-01T00:02:00Z"),
      done("build", "build-plan-verify", "2026-10-01T00:03:00Z", {
        group: 1,
        attempt: 1,
        verdict: "FAIL",
        failures: 1,
      }),
      testRun("build", "build-group-gate-1", "2026-10-01T00:03:30Z", 1, ["a"]),
      done("build", "build-plan-verify", "2026-10-01T00:04:00Z", {
        group: 2,
        attempt: 1,
        verdict: "FAIL",
        failures: 1,
      }),
      testRun("build", "build-group-gate-2", "2026-10-01T00:04:30Z", 1, ["b"]),
    ]);

    const g1 = await run([
      "status",
      "route",
      `--file=${file}`,
      "--workflow=build",
      "--step=build-plan-gaps-remediate",
      "--group=1",
    ]);
    expect(g1.code).toBe(0);
    expect(g1.json.repeatTests).toEqual(["a"]);
    expect("strategy" in g1.json).toBe(false);
    expect("nextStrategy" in g1.json).toBe(false);

    const g2 = await run([
      "status",
      "route",
      `--file=${file}`,
      "--workflow=build",
      "--step=build-plan-gaps-remediate",
      "--group=2",
    ]);
    expect(g2.code).toBe(0);
    expect(g2.json.repeatTests).toEqual([]);
    expect("strategy" in g2.json).toBe(false);
    expect("nextStrategy" in g2.json).toBe(false);
  });

  it("status route rejects --require=strategy as an unknown field", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-plan-gaps-remediate", "2026-10-01T00:01:00Z", {
        group: 1,
        attempt: 1,
        verdict: "PASS",
      }),
    ]);
    const r = await run([
      "status",
      "route",
      `--file=${file}`,
      "--workflow=build",
      "--step=build-plan-gaps-remediate",
      "--group=1",
      "--require=strategy",
    ]);
    expect(r.code).toBe(2);
    expect(r.err).toContain("--require strategy");
  });

  it("status route and status resume read legacy status rows carrying strategy cleanly", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-plan-verify", "2026-10-01T00:01:00Z", {
        group: 1,
        attempt: 1,
        verdict: "FAIL",
        failures: 1,
      }),
      testRun("build", "build-group-gate-1", "2026-10-01T00:01:30Z", 1, ["a"]),
      done("build", "build-plan-gaps-remediate", "2026-10-01T00:02:00Z", {
        group: 1,
        attempt: 1,
        verdict: "PASS",
        strategy: "STANDARD",
      }),
      done("build", "build-plan-verify", "2026-10-01T00:03:00Z", {
        group: 1,
        attempt: 2,
        verdict: "FAIL",
        failures: 1,
      }),
      testRun("build", "build-group-gate-1", "2026-10-01T00:03:30Z", 2, ["a"]),
      done("build", "build-plan-gaps-remediate", "2026-10-01T00:04:00Z", {
        group: 1,
        attempt: 2,
        verdict: "PASS",
        strategy: "PIVOT",
      }),
      done("build", "build-plan-verify", "2026-10-01T00:05:00Z", {
        group: 1,
        attempt: 3,
        verdict: "FAIL",
        failures: 1,
      }),
      testRun("build", "build-group-gate-1", "2026-10-01T00:05:30Z", 3, ["a"]),
      done("build", "build-plan-gaps-remediate", "2026-10-01T00:06:00Z", {
        group: 1,
        attempt: 3,
        verdict: "PASS",
        strategy: "FINAL",
      }),
    ]);

    const routed = await run([
      "status",
      "route",
      `--file=${file}`,
      "--workflow=build",
      "--step=build-plan-gaps-remediate",
      "--group=1",
    ]);
    expect(routed.code).toBe(0);
    expect(routed.json.repeatTests).toEqual(["a"]);
    expect("strategy" in routed.json).toBe(false);
    expect("nextStrategy" in routed.json).toBe(false);

    const resumed = await run(["status", "resume", `--file=${file}`, "--workflow=build"]);
    expect(resumed.code).toBe(0);
    expect(resumed.json.after).toBe("build-plan-gaps-remediate");
  });

  it("status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row", async () => {
    const buildFile = log([
      started("build", "2026-10-01T00:00:00Z"),
      testRun("build", "build-run-tests", "2026-10-01T00:01:00Z", 1, ["a"]),
      testRun("build", "build-run-tests", "2026-10-01T00:02:00Z", 2, ["a"]),
      started("build", "2026-10-02T00:00:00Z"),
    ]);
    const buildRoute = await run([
      "status",
      "route",
      `--file=${buildFile}`,
      "--workflow=build",
      "--step=build-failure-diagnose",
    ]);
    expect(buildRoute.code).toBe(0);
    expect(buildRoute.json.repeatTests).toEqual([]);

    const debugFile = log([
      started("debug", "2026-10-01T00:00:00Z"),
      testRun("debug", "debug-run-tests", "2026-10-01T00:01:00Z", 1, ["b"]),
      testRun("debug", "debug-run-tests", "2026-10-01T00:02:00Z", 2, ["b"]),
      started("debug", "2026-10-02T00:00:00Z"),
    ]);
    const debugRoute = await run([
      "status",
      "route",
      `--file=${debugFile}`,
      "--workflow=debug",
      "--step=debug-failure-diagnose",
    ]);
    expect(debugRoute.code).toBe(0);
    expect(debugRoute.json.repeatTests).toEqual([]);
  });

  it("status route floors raw PASS plan-review row with reviewFindings null or unchecked or stale possible CRITICAL below PASS", async () => {
    const nullFile = log([
      started("plan", "2026-12-16T10:00:00Z"),
      done("plan", "plan-review", "2026-12-16T10:05:00Z", {
        attempt: 1,
        round: 1,
        verdict: "PASS",
        reviewFindings: null,
      }),
    ]);
    const nullRouted = await run([
      "status",
      "route",
      `--file=${nullFile}`,
      "--workflow=plan",
      "--step=plan-review",
      "--require=verdict",
    ]);
    expect(nullRouted.code, nullRouted.err).toBe(0);
    expect(nullRouted.json.verdict).toBe("CONCERNS");

    const uncheckedFile = log([
      started("plan", "2026-12-16T10:00:00Z"),
      done("plan", "plan-review", "2026-12-16T10:05:00Z", {
        attempt: 1,
        round: 1,
        verdict: "PASS",
        reviewFindings: [
          {
            id: "P1-1",
            key: "|CRITICAL|Unchecked plan risk",
            severity: "CRITICAL",
            location: "",
            title: "Unchecked plan risk",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      }),
    ]);
    const uncheckedRouted = await run([
      "status",
      "route",
      `--file=${uncheckedFile}`,
      "--workflow=plan",
      "--step=plan-review",
      "--require=verdict",
    ]);
    expect(uncheckedRouted.code, uncheckedRouted.err).toBe(0);
    expect(uncheckedRouted.json.verdict).toBe("CONCERNS");

    // Stale rejected check: modify evidence file after recorded check SHA.
    const repoDir = tmp();
    const gitEnv: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    const runGit = (...args: string[]) => {
      const res = spawnSync("git", args, { cwd: repoDir, env: gitEnv, encoding: "utf-8" });
      expect(res.status, res.stderr).toBe(0);
      return res.stdout.trim();
    };
    runGit("init", "-q", "-b", "feat/1238-stale");
    runGit("config", "commit.gpgsign", "false");
    fs.mkdirSync(path.join(repoDir, "src"), { recursive: true });
    fs.writeFileSync(path.join(repoDir, "src/a.ts"), "export const a = 1;\n");
    runGit("add", "src/a.ts");
    runGit("commit", "-q", "-m", "init");
    const checkSha = runGit("rev-parse", "HEAD");
    fs.writeFileSync(path.join(repoDir, "src/a.ts"), "export const a = 2;\n");

    const staleFile = path.join(repoDir, "status.jsonl");
    const findingKeyVal = "src/a.ts:1|CRITICAL|Stale rejected plan finding";
    fs.writeFileSync(
      staleFile,
      [
        started("plan", "2026-12-16T10:00:00Z"),
        done("plan", "plan-review", "2026-12-16T10:05:00Z", {
          attempt: 1,
          round: 1,
          verdict: "PASS",
          reviewFindings: [
            {
              id: "P1-1",
              key: findingKeyVal,
              severity: "CRITICAL",
              location: "src/a.ts:1",
              title: "Stale rejected plan finding",
              confidence: "possible",
              confidenceMarked: true,
            },
          ],
        }),
        {
          type: "finding-check",
          workflow: "plan",
          at: "2026-12-16T10:06:00Z",
          id: "P1-1",
          key: findingKeyVal,
          step: "plan-review",
          round: 1,
          attempt: 1,
          result: "rejected",
          basis: "read",
          why: "checked before edit",
          evidence: { run: "", files: ["src/a.ts"] },
          sha: checkSha,
        },
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );

    const staleRouted = await run(
      [
        "status",
        "route",
        `--file=${staleFile}`,
        "--workflow=plan",
        "--step=plan-review",
        "--require=verdict",
      ],
      repoDir,
    );
    expect(staleRouted.code, staleRouted.err).toBe(0);
    expect(staleRouted.json.verdict).toBe("CONCERNS");
  });

  it("status route floors raw PASS plan-review with checked unsettled CRITICAL to CONCERNS while preserving CONCERNS without upgrading to FAIL", async () => {
    const finding = {
      id: "P1-1",
      key: "|CRITICAL|Unsettled plan risk",
      severity: "CRITICAL",
      location: "",
      title: "Unsettled plan risk",
      confidence: "possible",
      confidenceMarked: true,
    };
    const unsettledCheck = {
      type: "finding-check",
      workflow: "plan",
      at: "2026-12-16T10:06:00Z",
      id: "P1-1",
      key: finding.key,
      step: "plan-review",
      round: 1,
      attempt: 1,
      result: "unsettled",
      basis: "read",
      why: "cannot confirm without runtime probe",
      evidence: { run: "", files: [] },
      sha: SHA,
    };

    const rawPassFile = log([
      started("plan", "2026-12-16T10:00:00Z"),
      done("plan", "plan-review", "2026-12-16T10:05:00Z", {
        attempt: 1,
        round: 1,
        verdict: "PASS",
        reviewFindings: [finding],
      }),
      unsettledCheck,
    ]);
    const rawPassRouted = await run([
      "status",
      "route",
      `--file=${rawPassFile}`,
      "--workflow=plan",
      "--step=plan-review",
      "--require=verdict",
    ]);
    expect(rawPassRouted.code, rawPassRouted.err).toBe(0);
    expect(rawPassRouted.json.verdict).toBe("CONCERNS");

    const concernsFile = log([
      started("plan", "2026-12-16T10:00:00Z"),
      done("plan", "plan-review", "2026-12-16T10:05:00Z", {
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        reviewFindings: [finding],
      }),
      unsettledCheck,
    ]);
    const concernsRouted = await run([
      "status",
      "route",
      `--file=${concernsFile}`,
      "--workflow=plan",
      "--step=plan-review",
      "--require=verdict",
    ]);
    expect(concernsRouted.code, concernsRouted.err).toBe(0);
    expect(concernsRouted.json.verdict).toBe("CONCERNS");
  });

  it("status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check", async () => {
    const repoDir = tmp();
    const gitEnv: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    const runGit = (...args: string[]) => {
      const res = spawnSync("git", args, { cwd: repoDir, env: gitEnv, encoding: "utf-8" });
      expect(res.status, res.stderr).toBe(0);
      return res.stdout.trim();
    };
    runGit("init", "-q", "-b", "feat/1238-superseded");
    runGit("config", "commit.gpgsign", "false");
    fs.mkdirSync(path.join(repoDir, "src"), { recursive: true });
    fs.writeFileSync(path.join(repoDir, "src/a.ts"), "export const a = 1;\n");
    runGit("add", "src/a.ts");
    runGit("commit", "-q", "-m", "init");
    const staleSha = runGit("rev-parse", "HEAD");

    fs.writeFileSync(path.join(repoDir, "src/a.ts"), "export const a = 2;\n");
    runGit("add", "src/a.ts");
    runGit("commit", "-q", "-m", "edit evidence file");
    const freshSha = runGit("rev-parse", "HEAD");

    const statusFile = path.join(repoDir, "status.jsonl");
    const findingKeyVal = "src/a.ts:1|CRITICAL|Superseded stale rejected finding";
    fs.writeFileSync(
      statusFile,
      [
        started("plan", "2026-12-16T10:00:00Z"),
        done("plan", "plan-review", "2026-12-16T10:05:00Z", {
          attempt: 1,
          round: 1,
          verdict: "PASS",
          reviewFindings: [
            {
              id: "P1-1",
              key: findingKeyVal,
              severity: "CRITICAL",
              location: "src/a.ts:1",
              title: "Superseded stale rejected finding",
              confidence: "possible",
              confidenceMarked: true,
            },
          ],
        }),
        {
          type: "finding-check",
          workflow: "plan",
          at: "2026-12-16T10:06:00Z",
          id: "P1-1",
          key: findingKeyVal,
          step: "plan-review",
          round: 1,
          attempt: 1,
          result: "rejected",
          basis: "read",
          why: "initial check before edit",
          evidence: { run: "", files: ["src/a.ts"] },
          sha: staleSha,
        },
        {
          type: "finding-check",
          workflow: "plan",
          at: "2026-12-16T10:07:00Z",
          id: "P1-1",
          key: findingKeyVal,
          step: "plan-review",
          round: 1,
          attempt: 1,
          result: "rejected",
          basis: "read",
          why: "re-checked at HEAD after edit",
          evidence: { run: "", files: ["src/a.ts"] },
          sha: freshSha,
        },
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );

    const routed = await run(
      [
        "status",
        "route",
        `--file=${statusFile}`,
        "--workflow=plan",
        "--step=plan-review",
        "--require=verdict",
      ],
      repoDir,
    );
    expect(routed.code, routed.err).toBe(0);
    expect(routed.json.verdict).toBe("PASS");
  });

  it("status route uses folded last step reviewFindings on union-merged out-of-order status rows", async () => {
    const dir = tmp();
    const outOfOrderFile = path.join(dir, "status-union-merged.jsonl");
    const uncheckedCritical = {
      id: "P1-1",
      key: "src/a.ts:1|CRITICAL|Unchecked round 1 finding",
      severity: "CRITICAL",
      location: "src/a.ts:1",
      title: "Unchecked round 1 finding",
      confidence: "possible",
      confidenceMarked: true,
    };
    fs.writeFileSync(
      outOfOrderFile,
      [
        started("plan", "2026-12-16T10:00:00Z"),
        done("plan", "plan-review", "2026-12-16T10:10:00Z", {
          attempt: 2,
          round: 2,
          verdict: "PASS",
          failures: 0,
          reviewFindings: [],
        }),
        done("plan", "plan-review", "2026-12-16T10:01:00Z", {
          attempt: 1,
          round: 1,
          verdict: "CONCERNS",
          failures: 1,
          reviewFindings: [uncheckedCritical],
        }),
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );

    const routed = await run(
      [
        "status",
        "route",
        `--file=${outOfOrderFile}`,
        "--workflow=plan",
        "--step=plan-review",
        "--require=verdict",
      ],
      dir,
    );
    expect(routed.code, routed.err).toBe(0);
    expect(routed.json.verdict).toBe("PASS");

    const nonDoneTrailingFile = path.join(dir, "status-non-done-trailing.jsonl");
    fs.writeFileSync(
      nonDoneTrailingFile,
      [
        started("plan", "2026-12-16T10:00:00Z"),
        done("plan", "plan-review", "2026-12-16T10:10:00Z", {
          attempt: 2,
          round: 2,
          verdict: "PASS",
          failures: 0,
          reviewFindings: [],
        }),
        {
          type: "step-done",
          workflow: "plan",
          step: "plan-review",
          status: "FAILED",
          at: "2026-12-16T10:11:00Z",
          attempt: 2,
          round: 2,
          reviewFindings: null,
        },
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );

    const nonDoneRouted = await run(
      [
        "status",
        "route",
        `--file=${nonDoneTrailingFile}`,
        "--workflow=plan",
        "--step=plan-review",
        "--require=verdict",
      ],
      dir,
    );
    expect(nonDoneRouted.code, nonDoneRouted.err).toBe(0);
    expect(nonDoneRouted.json.verdict).toBe("PASS");
  });
});
