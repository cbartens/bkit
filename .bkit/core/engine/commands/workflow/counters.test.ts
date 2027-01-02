import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { runCommand } from "../lib";
import { COMMANDS } from "../registry";
import type { Step } from "../../ledgers/status";
import {
  continuedByOwner,
  formatEscalateOwnerQuestion,
  loopProgress,
  loopTrend,
  routeShipMergeAttempt,
} from "./counters";
import { ASK_POINTS } from "../../shared/settings";
import { sourceChangedSinceVerify } from "./open-decision";

const dirs: string[] = [];
async function planProgressMatrix(holistic: boolean) {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plan-progress-")));
  dirs.push(cwd);
  const git = (...args: string[]) => {
    const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
      cwd,
      encoding: "utf8",
    });
    expect(r.status, r.stderr).toBe(0);
    return r.stdout.trim();
  };
  git("init", "-q");
  const logs = path.join(cwd, "docs/plans/202610/logs/1-x");
  fs.mkdirSync(logs, { recursive: true });
  const plan = path.join(cwd, "docs/plans/202610/1-x-plan.md");
  const original = "# Plan\n- [ ] **TASK 1:** Fix\n  - **DONE WHEN:** old criterion\n";
  fs.writeFileSync(plan, original);
  git("add", "-A");
  git("commit", "-qm", "base");
  const first = git("rev-parse", "HEAD");
  const check = holistic ? "build-plan-verify-holistic" : "build-plan-verify";
  const fix = holistic ? "build-plan-gaps-remediate-holistic" : "build-plan-gaps-remediate";
  const file = path.join(logs, "status.jsonl");
  for (const [kind, count, trend] of [
    ["substantive", 2, "closing"],
    ["same", 5, "stuck"],
    ["higher", 7, "worse"],
    ["tick", 2, "stuck"],
    ["other", 2, "stuck"],
    ["latest", 2, "stuck"],
    ["unknown", 2, "closing"],
    ["scope", 2, "unknown"],
  ] as const) {
    git("checkout", first, "--", "docs/plans/202610/1-x-plan.md");
    fs.writeFileSync(
      plan,
      kind === "tick"
        ? original.replace("[ ]", "[x]")
        : kind === "other"
          ? original
          : original.replace("old criterion", `criterion ${kind}`),
    );
    if (kind === "other")
      fs.writeFileSync(path.join(cwd, "docs/plans/202610/2-other-plan.md"), "other fix\n");
    git("add", "docs/plans/202610");
    git("commit", "-qm", kind, "--allow-empty");
    const last = git("rev-parse", "HEAD");
    const rows = [
      started("build", "2026-10-01T00:00:00Z"),
      done("build", check, "2026-10-01T00:01:00Z", {
        failures: 5,
        parentSha: kind === "unknown" ? "abcdefabcdef" : first,
        group: holistic ? undefined : 1,
        scope: kind === "scope" ? "other" : "same",
        attempt: 1,
      }),
      done("build", check, "2026-10-01T00:02:00Z", {
        failures: count,
        parentSha: last,
        group: holistic ? undefined : 1,
        scope: "same",
        attempt: 2,
      }),
    ];
    if (kind === "latest")
      rows.push(
        done("build", check, "2026-10-01T00:03:00Z", {
          failures: count,
          parentSha: last,
          group: holistic ? undefined : 1,
          scope: "same",
          attempt: 3,
        }),
      );
    fs.writeFileSync(file, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    git("add", "docs/plans/202610/logs/1-x/status.jsonl");
    git("commit", "-qm", `record ${kind} verification`);
    const direct = loopProgress(file, cwd, "build", check, fix, holistic ? undefined : 1);
    expect(direct.trend, kind).toBe(trend);
    expect(direct.codeChanged, kind).toBe(
      kind === "unknown" || kind === "scope" ? null : kind === "substantive",
    );
    expect(sourceChangedSinceVerify(file, cwd, holistic ? null : 1), kind).toBe(false);
    const testRows = rows.map((row) => ({ ...row, step: "build-run-tests" }));
    const testFile = path.join(logs, "tests-status.jsonl");
    fs.writeFileSync(testFile, testRows.map((row) => JSON.stringify(row)).join("\n") + "\n");
    expect(
      loopProgress(
        testFile,
        cwd,
        "build",
        "build-run-tests",
        "build-plan-tasks",
        holistic ? undefined : 1,
      ).codeChanged,
      kind,
    ).toBe(kind === "unknown" || kind === "scope" ? null : false);
    const group = holistic ? [] : ["--group=1"];
    const progress = await run(
      [
        "counters",
        "progress",
        `--file=${file}`,
        "--workflow=build",
        `--check=${check}`,
        `--fix=${fix}`,
        ...group,
      ],
      cwd,
    );
    expect(progress.code, progress.err).toBe(0);
    expect(progress.json.trend, kind).toBe(trend);
    fs.writeFileSync(
      path.join(logs, "decision.md"),
      `Question: ${holistic ? "HOLISTIC" : "VERIFY"}_GAPS\nFrom: ${holistic ? "holistic" : "verify"}\nGroup: 1\n`,
    );
    const decision = await run(
      [
        "decisions",
        "counts",
        `--decision=${path.join(logs, "decision.md")}`,
        `--file=${file}`,
        `--loop=${holistic ? "holistic" : "verify"}`,
        "--attempt=2",
        "--max=2",
        ...group,
      ],
      cwd,
    );
    expect(decision.code, decision.err).toBe(0);
    const countRows = fs
      .readFileSync(file, "utf8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line));
    expect(
      countRows.filter((row) => row.type === "decision-counts").at(-1).loop.progress.trend,
      kind,
    ).toBe(trend);
    expect(decision.json.show.join("\n"), kind).toContain(`Trend: ${trend}`);
  }
}

it("loopProgress reports trend closing when a plan-only fix reduces verify failures", async () => {
  await expect(planProgressMatrix(false)).resolves.toBeUndefined();
});

it("loopProgress counts only substantive current-plan fixes for holistic progress", async () => {
  await expect(planProgressMatrix(true)).resolves.toBeUndefined();
});

it("loopProgress counts substantive current-plan fixes in a nested subdirectory checkout", async () => {
  const repoRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-sub-plan-")));
  dirs.push(repoRoot);
  const git = (...args: string[]) => {
    const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
      cwd: repoRoot,
      encoding: "utf8",
    });
    expect(r.status, r.stderr).toBe(0);
    return r.stdout.trim();
  };
  git("init", "-q");
  const subCwd = path.join(repoRoot, "packages/app");
  const logs = path.join(subCwd, "docs/plans/202610/logs/1-x");
  fs.mkdirSync(logs, { recursive: true });
  const plan = path.join(subCwd, "docs/plans/202610/1-x-plan.md");
  const original = "# Plan\n- [ ] **TASK 1:** Fix\n  - **DONE WHEN:** old criterion\n";
  fs.writeFileSync(plan, original);
  git("add", "-A");
  git("commit", "-qm", "base");
  const first = git("rev-parse", "HEAD");

  fs.writeFileSync(plan, original.replace("old criterion", "updated criterion"));
  git("add", "-A");
  git("commit", "-qm", "substantive plan fix");
  const last = git("rev-parse", "HEAD");

  const file = path.join(logs, "status.jsonl");
  const rows = [
    started("build", "2026-10-01T00:00:00Z"),
    done("build", "build-plan-verify", "2026-10-01T00:01:00Z", {
      failures: 5,
      parentSha: first,
      group: 1,
      scope: "same",
      attempt: 1,
    }),
    done("build", "build-plan-verify", "2026-10-01T00:02:00Z", {
      failures: 2,
      parentSha: last,
      group: 1,
      scope: "same",
      attempt: 2,
    }),
  ];
  fs.writeFileSync(file, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
  git("add", "-A");
  git("commit", "-qm", "record verify rounds");

  const direct = loopProgress(
    file,
    subCwd,
    "build",
    "build-plan-verify",
    "build-plan-gaps-remediate",
    1,
  );
  expect(direct.codeChanged).toBe(true);
  expect(direct.trend).toBe("closing");

  const progress = await run(
    [
      "counters",
      "progress",
      `--file=${file}`,
      "--workflow=build",
      "--check=build-plan-verify",
      "--fix=build-plan-gaps-remediate",
      "--group=1",
    ],
    subCwd,
  );
  expect(progress.code, progress.err).toBe(0);
  expect(progress.json.codeChanged).toBe(true);
  expect(progress.json.trend).toBe("closing");

  // Tick-only control in the same nested subdirectory checkout stays stuck.
  git("checkout", first, "--", "packages/app/docs/plans/202610/1-x-plan.md");
  fs.writeFileSync(plan, original.replace("[ ]", "[x]"));
  git("add", "-A");
  git("commit", "-qm", "tick only");
  const tickSha = git("rev-parse", "HEAD");
  const tickRows = [
    started("build", "2026-10-01T00:00:00Z"),
    done("build", "build-plan-verify", "2026-10-01T00:01:00Z", {
      failures: 5,
      parentSha: first,
      group: 1,
      scope: "same",
      attempt: 1,
    }),
    done("build", "build-plan-verify", "2026-10-01T00:02:00Z", {
      failures: 2,
      parentSha: tickSha,
      group: 1,
      scope: "same",
      attempt: 2,
    }),
  ];
  fs.writeFileSync(file, tickRows.map((r) => JSON.stringify(r)).join("\n") + "\n");
  git("add", "-A");
  git("commit", "-qm", "record tick-only verify rounds");

  const tickDirect = loopProgress(
    file,
    subCwd,
    "build",
    "build-plan-verify",
    "build-plan-gaps-remediate",
    1,
  );
  expect(tickDirect.codeChanged).toBe(false);
  expect(tickDirect.trend).toBe("stuck");
});
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

async function run(argv: string[], cwd?: string) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand([...argv, "--json"], COMMANDS, {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return {
    code,
    json: out.length ? JSON.parse(out.join("")) : undefined,
    out: out.join(""),
    err: err.join(""),
  };
}

const started = (workflow: string, at: string) => ({ type: "workflow-started", workflow, at });
const finished = (workflow: string, at: string) => ({ type: "workflow-done", workflow, at });
const done = (workflow: string, step: string, at: string, extra: Record<string, unknown> = {}) => ({
  type: "step-done",
  workflow,
  step,
  status: "DONE",
  at,
  parentSha: (extra.parentSha as string) ?? at,
  artifacts: [],
  ...extra,
});

/** A checkout root holding `package.json` with this `bkit` block. */
function pkgDir(bkit: Record<string, unknown>) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-pkg-"));
  dirs.push(d);
  fs.writeFileSync(path.join(d, "package.json"), JSON.stringify({ name: "x", bkit }));
  return d;
}

function log(rows: object[]) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-"));
  dirs.push(d);
  const file = path.join(d, "status.jsonl");
  fs.writeFileSync(file, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
  return file;
}

const derive = (file: string, step: string, position: string, ...extra: string[]) =>
  run([
    "counters",
    "derive",
    `--file=${file}`,
    "--workflow=build",
    `--step=${step}`,
    `--position=${position}`,
    ...extra,
  ]);

const tierLoops = [
  {
    loop: "verify",
    workflow: "build",
    check: "build-plan-verify",
    fix: "build-plan-gaps-remediate",
    tierStep: "build-plan-gaps-remediate",
    roundStep: "build-plan-gaps-remediate",
    agent: "bkit-build-plan-gaps-remediate",
    gate: "build-group-gate",
    group: 1,
  },
  {
    loop: "holistic",
    workflow: "build",
    check: "build-plan-verify-holistic",
    fix: "build-plan-gaps-remediate-holistic",
    tierStep: "build-plan-gaps-remediate-holistic",
    roundStep: "build-plan-gaps-remediate-holistic",
    agent: "bkit-build-plan-gaps-remediate",
    gate: "build-holistic-gate",
  },
  {
    loop: "tests",
    workflow: "build",
    check: "build-run-tests",
    fix: "build-failure-diagnose",
    tierStep: "build-failure-diagnose",
    roundStep: "build-failure-remediate",
    agent: "bkit-debug-failure-diagnose",
  },
  {
    loop: "fix",
    workflow: "debug",
    check: "debug-run-tests",
    fix: "debug-failure-remediate",
    tierStep: "debug-failure-diagnose",
    roundStep: "debug-failure-remediate",
    agent: "bkit-debug-failure-diagnose",
  },
] as const;

function tierFixture(item: (typeof tierLoops)[number], max = 3) {
  const cwd = pkgDir({});
  const git = (...args: string[]) => {
    const result = spawnSync("git", args, { cwd, encoding: "utf8" });
    if (result.status !== 0 || result.error)
      throw new Error(result.error?.message ?? result.stderr);
    return result.stdout.trim();
  };
  git("init", "-q");
  git("config", "user.name", "test");
  git("config", "user.email", "test@example.invalid");
  let tick = 0;
  const at = () => new Date(Date.UTC(2026, 11, 1, 0, 0, tick++)).toISOString();
  const point = `${item.workflow}.${item.loop}`;
  const rows: object[] = [
    { ...started(item.workflow, at()), limits: { [point]: { ask: true, max } } },
  ];
  const file = path.join(cwd, "status.jsonl");
  const group = "group" in item ? { group: item.group } : {};
  const testStep =
    "gate" in item ? `${item.gate}${"group" in item ? `-${item.group}` : ""}` : item.check;
  let attempt = 0;
  const save = () =>
    fs.writeFileSync(file, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
  /** One round; `names` null records a `test-run` row that names no test. */
  const check = (failures: number | undefined, names?: string[] | null, scope = "unit") => {
    attempt++;
    fs.writeFileSync(path.join(cwd, "source.ts"), `export const round = ${attempt};\n`);
    git("add", "source.ts");
    git("commit", "-qm", `round ${attempt}`);
    rows.push({
      type: "test-run",
      workflow: item.workflow,
      step: testStep,
      at: at(),
      attempt,
      run: 1,
      verdict: "FAIL",
      exitCode: 1,
      failures: failures ?? null,
      scope,
      log: "fixture.log",
      ...(names === null ? {} : { failedTests: names ?? [`round-${attempt}`] }),
    });
    rows.push(
      done(item.workflow, item.check, at(), {
        attempt,
        ...group,
        failures: "gate" in item && failures !== undefined ? 0 : failures,
        scope,
        parentSha: git("rev-parse", "HEAD"),
        verdict: "CONCERNS",
      }),
    );
    save();
  };
  const fixed = (tier: "normal" | "raised") => {
    rows.push(done(item.workflow, item.tierStep, at(), { attempt, ...group, tier }));
    if (item.roundStep !== item.tierStep)
      rows.push(done(item.workflow, item.roundStep, at(), { attempt, ...group }));
    save();
  };
  const progress = () =>
    run(
      [
        "counters",
        "progress",
        `--file=${file}`,
        `--workflow=${item.workflow}`,
        `--loop=${item.loop}`,
        ...("gate" in item ? [`--gate=${item.gate}`] : []),
        ...("group" in item ? [`--group=${item.group}`] : []),
      ],
      cwd,
    );
  const restart = () => {
    rows.push(finished(item.workflow, at()), {
      ...started(item.workflow, at()),
      limits: { [point]: { ask: true, max } },
    });
    attempt = 0;
    save();
  };
  return { cwd, file, rows, at, save, check, fixed, progress, point, group, testStep, restart };
}

describe("fix-loop tier selection", () => {
  it("counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate", async () => {
    const verify = tierFixture(tierLoops[0]);
    verify.check(3, null);
    Object.assign(verify.rows.at(-1)!, { failures: 1 });
    verify.fixed("normal");
    verify.check(2, null);
    Object.assign(verify.rows.at(-1)!, { failures: 2 });
    verify.save();
    const loop = await verify.progress();
    expect(loop.code).toBe(0);
    expect(loop.json).toMatchObject({
      counts: "4 → 4",
      gateCounts: "3 → 2",
      rowTrend: "stuck",
      tier: "raised",
      agent: "bkit-build-plan-gaps-remediate-raised",
      repeatTests: [],
    });
    expect(
      loop.json.rounds.map((round: { failures: number; gateFailures: number }) => [
        round.failures,
        round.gateFailures,
      ]),
    ).toEqual([
      [4, 3],
      [4, 2],
    ]);
    const legacy = await run(
      [
        "counters",
        "progress",
        `--file=${verify.file}`,
        "--workflow=build",
        "--check=build-plan-verify",
        "--fix=build-plan-gaps-remediate",
        "--group=1",
        "--gate=build-group-gate",
      ],
      verify.cwd,
    );
    expect(legacy.code).toBe(0);
    expect(legacy.json).toEqual(loop.json);

    const tests = tierFixture(tierLoops[2]);
    tests.check(4, null);
    tests.fixed("normal");
    tests.check(4, null);
    const remediate = await run(
      [
        "counters",
        "progress",
        `--file=${tests.file}`,
        "--workflow=build",
        "--check=build-run-tests",
        "--fix=build-failure-remediate",
      ],
      tests.cwd,
    );
    expect(remediate.code).toBe(0);
    expect(remediate.json).toMatchObject({
      counts: "4 → 4",
      rowTrend: "stuck",
      tier: "raised",
      agent: "bkit-debug-failure-diagnose-raised",
      repeatTests: [],
    });
  });

  it("counters progress carries a prior raise only into matching owner-granted rounds after the limit", async () => {
    for (const item of tierLoops) {
      const f = tierFixture(item, 2);
      f.check(4);
      f.fixed("normal");
      f.check(4);
      f.fixed("raised");
      f.check(1);
      expect((await f.progress()).json).toMatchObject({
        tier: "normal",
        rowTrend: "closing",
        alreadyRaised: true,
        repeatTests: [],
        agent: item.agent,
      });
      f.rows.push({
        type: "allowance-granted",
        workflow: item.workflow,
        point: f.point,
        ...f.group,
        value: 2,
        at: f.at(),
      });
      f.save();
      expect((await f.progress()).json).toMatchObject({
        tier: "raised",
        rowTrend: "closing",
        alreadyRaised: true,
        repeatTests: [],
        agent: `${item.agent}-raised`,
      });
      f.fixed("raised");
      f.check(1);
      f.fixed("normal");
      expect((await f.progress()).json).toMatchObject({
        tier: "normal",
        rowTrend: "closing",
        agent: item.agent,
      });
      const blocked = await run(
        [
          "counters",
          "route",
          "--name=next fix",
          `--file=${f.file}`,
          `--workflow=${item.workflow}`,
          `--point=${f.point}`,
          `--of=${item.roundStep}:next`,
          ...Object.entries(f.group).map(([key, value]) => `--${key}=${value}`),
        ],
        f.cwd,
      );
      expect(blocked.code).toBe(1);
      expect(blocked.json).toMatchObject({ value: 5, max: 4, exceeded: true });

      const unraised = tierFixture(item, 2);
      unraised.check(4);
      unraised.fixed("normal");
      unraised.check(3);
      unraised.fixed("normal");
      unraised.check(1);
      unraised.rows.push({
        type: "allowance-granted",
        workflow: item.workflow,
        point: unraised.point,
        ...unraised.group,
        value: 2,
        at: unraised.at(),
      });
      unraised.save();
      expect((await unraised.progress()).json).toMatchObject({
        tier: "normal",
        rowTrend: "closing",
        alreadyRaised: false,
        agent: item.agent,
      });

      f.restart();
      f.check(4);
      f.fixed("normal");
      f.check(1);
      expect((await f.progress()).json).toMatchObject({
        tier: "normal",
        rowTrend: "closing",
        alreadyRaised: false,
        repeatTests: [],
        agent: item.agent,
      });
    }

    const grouped = tierFixture(tierLoops[0], 2);
    grouped.rows.push(
      done("build", "build-plan-gaps-remediate", grouped.at(), { group: 2, tier: "raised" }),
      {
        type: "allowance-granted",
        workflow: "build",
        point: "build.verify",
        group: 2,
        value: 2,
        at: grouped.at(),
      },
    );
    grouped.check(4);
    grouped.fixed("normal");
    grouped.check(1);
    expect((await grouped.progress()).json).toMatchObject({
      tier: "normal",
      alreadyRaised: false,
      agent: tierLoops[0].agent,
    });

    const holistic = tierFixture(tierLoops[1], 2);
    holistic.check(4);
    holistic.fixed("normal");
    holistic.check(4);
    holistic.fixed("raised");
    holistic.rows.push({
      type: "allowance-granted",
      workflow: "build",
      point: "build.holistic",
      value: 2,
      at: holistic.at(),
    });
    holistic.check(0);
    Object.assign(holistic.rows.at(-2)!, { verdict: "PASS", failures: 0, failedTests: [] });
    Object.assign(holistic.rows.at(-1)!, { verdict: "PASS", failures: 0 });
    holistic.save();
    holistic.check(1);
    expect((await holistic.progress()).json).toMatchObject({
      tier: "normal",
      rowTrend: null,
      alreadyRaised: false,
      repeatTests: [],
      agent: tierLoops[1].agent,
    });
  });

  it("counters progress raises on repeats during closing or unknown after round one", async () => {
    for (const item of tierLoops) {
      // A closing round needs a test of the first round to be gone from the second.
      for (const scenario of [
        { failures: 1, trend: "closing", first: ["recurring", "gone"] },
        { failures: undefined, trend: "unknown", first: ["recurring"] },
      ]) {
        const f = tierFixture(item);
        f.rows.push({
          type: "test-run",
          workflow: item.workflow,
          step: f.testStep,
          at: f.at(),
          attempt: 0,
          run: 1,
          verdict: "FAIL",
          exitCode: 1,
          failures: 1,
          scope: "unit",
          log: "fixture.log",
          failedTests: ["recurring"],
        });
        f.check(4, scenario.first);
        expect((await f.progress()).json).toMatchObject({
          rowTrend: null,
          tier: "normal",
          agent: item.agent,
        });
        f.fixed("normal");
        f.check(scenario.failures, ["recurring"]);
        const repeated = await f.progress();
        expect(repeated.code).toBe(0);
        expect(repeated.json).toMatchObject({
          rowTrend: scenario.trend,
          repeatTests: ["recurring"],
          tier: "raised",
          agent: `${item.agent}-raised`,
        });
        f.fixed("raised");
        f.check(undefined, ["new-failure"], "integration");
        expect((await f.progress()).json).toMatchObject({
          rowTrend: "unknown",
          repeatTests: [],
          alreadyRaised: true,
          tier: "normal",
          agent: item.agent,
        });
      }
    }
  });

  it("counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds", async () => {
    for (const item of tierLoops) {
      const f = tierFixture(item);
      f.check(4, null);
      expect((await f.progress()).json).toMatchObject({ tier: "normal", agent: item.agent });
      f.fixed("normal");
      f.check(4, null);
      expect((await f.progress()).json).toMatchObject({
        tier: "raised",
        agent: `${item.agent}-raised`,
        rowTrend: "stuck",
        repeatTests: [],
      });
      f.fixed("raised");
      f.check(1);
      const saved = fs.readFileSync(f.file, "utf8");
      const ordinary = await f.progress();
      expect(ordinary.code).toBe(0);
      expect(ordinary.json).toMatchObject({
        counts: "4 → 4 → 1",
        rowTrend: "closing",
        codeChanged: true,
        alreadyRaised: true,
        repeatTests: [],
        tier: "normal",
        agent: item.agent,
      });
      const resumed = await f.progress();
      expect(resumed.json).toEqual(ordinary.json);
      expect(fs.readFileSync(f.file, "utf8")).toBe(saved);
      expect(saved).not.toContain('"allowance-granted"');
    }
  });

  it("counters progress selects normal on round one and raises on stuck or worse in all four eligible loops", async () => {
    for (const item of tierLoops) {
      for (const { failures, trend } of [
        { failures: 4, trend: "stuck" },
        { failures: 5, trend: "worse" },
      ]) {
        const f = tierFixture(item);
        f.check(4, null);
        const first = await f.progress();
        expect(first.code).toBe(0);
        expect(first.json).toMatchObject({
          rowTrend: null,
          tier: "normal",
          agent: item.agent,
          alreadyRaised: false,
        });
        f.fixed("normal");
        f.check(failures, null);
        const next = await f.progress();
        expect(next.code).toBe(0);
        expect(next.json).toMatchObject({
          rowTrend: trend,
          tier: "raised",
          agent: `${item.agent}-raised`,
          repeatTests: [],
        });
      }
    }
  });

  it("counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS", async () => {
    const holistic = tierLoops.find((item) => item.loop === "holistic")!;

    // Scenario A (max = 2): 1 fix before clean PASS, then reopened loop runs 2 fixes (normal, raised),
    // receives 1 allowance (max = 4), runs 4th active-run fix (raised), and closes on the next check.
    // Active-run completedRounds = 4 (nextFixNumber = 5 > 4), so grantedRound must be false -> normal.
    const cleanPass = (f: ReturnType<typeof tierFixture>) => {
      f.rows.push(
        {
          type: "test-run",
          workflow: "build",
          step: "build-holistic-gate",
          at: f.at(),
          attempt: 99,
          verdict: "PASS",
          exitCode: 0,
          failures: 0,
          scope: "unit",
          log: "fixture.log",
          failedTests: [],
        },
        done("build", "build-plan-verify-holistic", f.at(), {
          attempt: 99,
          verdict: "PASS",
          failures: 0,
        }),
      );
      f.save();
    };

    const exhausted = tierFixture(holistic, 2);
    exhausted.check(2);
    exhausted.fixed("normal");
    cleanPass(exhausted);
    exhausted.check(4, null);
    expect((await exhausted.progress()).json).toMatchObject({
      tier: "normal",
      alreadyRaised: false,
    });
    exhausted.fixed("normal");
    exhausted.check(4, null);
    expect((await exhausted.progress()).json).toMatchObject({
      tier: "raised",
      rowTrend: "stuck",
      alreadyRaised: false,
    });
    exhausted.fixed("raised");
    exhausted.rows.push({
      type: "allowance-granted",
      workflow: "build",
      point: "build.holistic",
      value: 2,
      at: exhausted.at(),
    });
    exhausted.save();
    exhausted.check(2);
    expect((await exhausted.progress()).json).toMatchObject({
      tier: "raised",
      rowTrend: "closing",
      alreadyRaised: true,
    });
    exhausted.fixed("raised");
    exhausted.check(1);
    expect((await exhausted.progress()).json).toMatchObject({
      tier: "normal",
      rowTrend: "closing",
      alreadyRaised: true,
      agent: holistic.agent,
    });

    // Scenario B (max = 3): 1 fix before clean PASS, then reopened loop runs 2 fixes (normal, raised),
    // hits active-run limit (3 fixes completed), receives 1 allowance (allowance = 3, max = 6),
    // and closes on the next check. Active-run completedRounds = 3 (nextFixNumber = 4 > 3 && <= 6),
    // so grantedRound must be true -> raised.
    const granted = tierFixture(holistic, 3);
    granted.check(2);
    granted.fixed("normal");
    cleanPass(granted);
    granted.check(4);
    granted.fixed("normal");
    granted.check(4);
    granted.fixed("raised");
    granted.rows.push({
      type: "allowance-granted",
      workflow: "build",
      point: "build.holistic",
      value: 3,
      at: granted.at(),
    });
    granted.save();
    granted.check(1);
    expect((await granted.progress()).json).toMatchObject({
      tier: "raised",
      rowTrend: "closing",
      alreadyRaised: true,
      agent: `${holistic.agent}-raised`,
    });
  });

  it("counters progress keeps fix round one normal with null rowTrend when prior checks ran without a fix round", async () => {
    const debugFix = tierFixture(tierLoops.find((item) => item.loop === "fix")!);
    debugFix.check(0, []);
    debugFix.check(1, ["repro.test.ts::reproduces bug"]);
    const debugRes = await debugFix.progress();
    expect(debugRes.code, debugRes.err).toBe(0);
    expect(debugRes.json).toMatchObject({
      rowTrend: null,
      tier: "normal",
      agent: "bkit-debug-failure-diagnose",
      alreadyRaised: false,
    });

    const verify = tierFixture(tierLoops.find((item) => item.loop === "verify")!);
    verify.check(2, ["verify.test.ts::restored case"]);
    verify.check(2, ["verify.test.ts::restored case"]);
    const verifyRes = await verify.progress();
    expect(verifyRes.code, verifyRes.err).toBe(0);
    expect(verifyRes.json).toMatchObject({
      rowTrend: null,
      tier: "normal",
      agent: "bkit-build-plan-gaps-remediate",
      alreadyRaised: false,
    });
  });

  it("counters progress resets repeatTests after a clean holistic PASS and honours explicit --gate in loopTier", async () => {
    const holistic = tierLoops.find((item) => item.loop === "holistic")!;
    const h = tierFixture(holistic);
    h.check(2, ["pre-clean-shared-test", "pre-clean-other"]);
    h.fixed("normal");
    h.rows.push(
      {
        type: "test-run",
        workflow: "build",
        step: "build-holistic-gate",
        at: h.at(),
        attempt: 99,
        verdict: "PASS",
        exitCode: 0,
        failures: 0,
        scope: "unit",
        log: "fixture.log",
        failedTests: [],
      },
      done("build", "build-plan-verify-holistic", h.at(), {
        attempt: 99,
        verdict: "PASS",
        failures: 0,
      }),
    );
    h.save();
    h.check(3, ["post-clean-a", "post-clean-b", "post-clean-c"]);
    h.fixed("normal");
    h.check(1, ["pre-clean-shared-test"]);
    const holisticRes = await h.progress();
    expect(holisticRes.code, holisticRes.err).toBe(0);
    expect(holisticRes.json).toMatchObject({
      rowTrend: "closing",
      repeatTests: [],
      tier: "normal",
      agent: holistic.agent,
    });

    // Explicit --gate=custom-group-gate must drive repeatTests in loopTier.
    const verify = tierLoops.find((item) => item.loop === "verify")!;
    const explicitGate = tierFixture(verify);
    const pushCustomGate = (attempt: number, failures: number, failedTests: string[]) => {
      explicitGate.rows.push(
        {
          type: "test-run",
          workflow: "build",
          step: "custom-group-gate-1",
          at: explicitGate.at(),
          attempt,
          run: 1,
          verdict: "FAIL",
          exitCode: 1,
          failures,
          scope: "unit",
          log: "fixture.log",
          failedTests,
        },
        done("build", "build-plan-verify", explicitGate.at(), {
          attempt,
          group: 1,
          failures: 0,
          verdict: "CONCERNS",
        }),
      );
      explicitGate.save();
    };
    pushCustomGate(1, 3, ["custom-repeat", "custom-a", "custom-b"]);
    explicitGate.rows.push(
      done("build", "build-plan-gaps-remediate", explicitGate.at(), {
        attempt: 1,
        group: 1,
        tier: "normal",
      }),
    );
    pushCustomGate(2, 1, ["custom-repeat"]);
    const explicitRes = await run(
      [
        "counters",
        "progress",
        `--file=${explicitGate.file}`,
        "--workflow=build",
        "--loop=verify",
        "--group=1",
        "--gate=custom-group-gate",
      ],
      explicitGate.cwd,
    );
    expect(explicitRes.code, explicitRes.err).toBe(0);
    expect(explicitRes.json).toMatchObject({
      rowTrend: "closing",
      repeatTests: ["custom-repeat"],
      tier: "raised",
      agent: `${verify.agent}-raised`,
    });

    // Legacy --check/--fix without --gate must not read build-group-gate-1 repeatTests.
    const omittedGate = tierFixture(verify);
    const pushVerifyOnly = (attempt: number, failures: number) => {
      omittedGate.rows.push(
        {
          type: "test-run",
          workflow: "build",
          step: "build-group-gate-1",
          at: omittedGate.at(),
          attempt,
          run: 1,
          verdict: "FAIL",
          exitCode: 1,
          failures: 1,
          scope: "unit",
          log: "fixture.log",
          failedTests: ["stale-gate-repeat"],
        },
        done("build", "build-plan-verify", omittedGate.at(), {
          attempt,
          group: 1,
          failures,
          verdict: "CONCERNS",
        }),
      );
      omittedGate.save();
    };
    pushVerifyOnly(1, 3);
    omittedGate.rows.push(
      done("build", "build-plan-gaps-remediate", omittedGate.at(), {
        attempt: 1,
        group: 1,
        tier: "normal",
      }),
    );
    pushVerifyOnly(2, 1);
    const omittedRes = await run(
      [
        "counters",
        "progress",
        `--file=${omittedGate.file}`,
        "--workflow=build",
        "--check=build-plan-verify",
        "--fix=build-plan-gaps-remediate",
        "--group=1",
      ],
      omittedGate.cwd,
    );
    expect(omittedRes.code, omittedRes.err).toBe(0);
    expect(omittedRes.json).toMatchObject({
      rowTrend: "closing",
      repeatTests: [],
      tier: "normal",
      agent: verify.agent,
    });
  });

  it("counters progress resets repeatTests after a clean holistic PASS that followed a red-gate rerun", async () => {
    const holistic = tierLoops.find((item) => item.loop === "holistic")!;
    const h = tierFixture(holistic);
    h.check(2, ["pre-clean-other-a", "pre-clean-other-b"]);
    h.fixed("normal");
    // Real Step 10 writes build-plan-verify-holistic step-done first, then build-holistic-gate
    // test-run rows for the same attempt (a red gate run followed by a passing gate rerun).
    h.rows.push(
      done("build", "build-plan-verify-holistic", h.at(), {
        attempt: 99,
        verdict: "PASS",
        failures: 0,
      }),
      {
        type: "test-run",
        workflow: "build",
        step: "build-holistic-gate",
        at: h.at(),
        attempt: 99,
        run: 1,
        verdict: "FAIL",
        exitCode: 1,
        failures: 1,
        scope: "unit",
        log: "fixture.log",
        failedTests: ["pre-clean-rerun-test"],
      },
      {
        type: "test-run",
        workflow: "build",
        step: "build-holistic-gate",
        at: h.at(),
        attempt: 99,
        run: 2,
        verdict: "PASS",
        exitCode: 0,
        failures: 0,
        scope: "unit",
        log: "fixture.log",
        failedTests: [],
      },
    );
    h.save();
    h.check(3, ["post-clean-a", "post-clean-b", "post-clean-c"]);
    h.fixed("normal");
    h.check(1, ["pre-clean-rerun-test"]);
    const holisticRes = await h.progress();
    expect(holisticRes.code, holisticRes.err).toBe(0);
    expect(holisticRes.json).toMatchObject({
      rowTrend: "closing",
      repeatTests: [],
      tier: "normal",
      agent: holistic.agent,
    });
  });
});

describe("bkit counters derive", () => {
  const rows = [
    started("build", "2026-10-01T00:00:00Z"),
    done("build", "verify", "2026-10-01T00:01:00Z"),
    done("build", "verify", "2026-10-01T00:02:00Z"),
  ];

  it("next = count + 1, current = count, count = count", async () => {
    const file = log(rows);
    expect((await derive(file, "verify", "next")).json).toEqual({ value: 3, count: 2 });
    expect((await derive(file, "verify", "current")).json).toEqual({ value: 2, count: 2 });
    expect((await derive(file, "verify", "count")).json).toEqual({ value: 2, count: 2 });
  });

  it("current refuses 0 (the step's own row is missing); count allows it", async () => {
    const file = log(rows);
    const cur = await derive(file, "remediate", "current");
    expect(cur.code).toBe(4);
    expect(cur.out).toBe("");
    expect((await derive(file, "remediate", "count")).json).toEqual({ value: 0, count: 0 });
  });

  it("counts only the active run: a fresh run starts at attempt 1", async () => {
    const file = log([
      ...rows,
      finished("build", "2026-10-01T00:03:00Z"),
      started("build", "2026-10-01T00:04:00Z"),
    ]);
    expect((await derive(file, "verify", "next")).json.value).toBe(1);
  });

  it("counters isolate by group", async () => {
    const file = log([
      done("build", "verify", "2026-10-01T00:01:00Z", { group: 1 }),
      done("build", "verify", "2026-10-01T00:02:00Z", { group: 1 }),
      done("build", "verify", "2026-10-01T00:03:00Z", { group: 2 }),
    ]);
    expect((await derive(file, "verify", "count", "--group=1")).json.value).toBe(2);
    expect((await derive(file, "verify", "count", "--group=2")).json.value).toBe(1);
    expect((await derive(file, "verify", "count")).json.value).toBe(3);
  });

  it("rejects an empty or non-integer --group instead of silently counting every group", async () => {
    const file = log(rows);
    expect((await derive(file, "verify", "count", "--group=")).code).toBe(2);
    expect((await derive(file, "verify", "count", "--group=x")).code).toBe(2);
  });

  it("a decision row never resets the count, and --since is refused", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "verify", "2026-10-01T00:01:00Z", { group: 1 }),
      { type: "workflow-meta", workflow: "build", at: "2026-10-01T00:02:00Z", decisionAt: "x" },
      done("build", "verify", "2026-10-01T00:03:00Z", { group: 1 }),
    ]);
    expect((await derive(file, "verify", "count", "--group=1")).json.value).toBe(2);
    expect((await derive(file, "verify", "count", "--since=decisionAt")).code).toBe(2);
  });

  it("de-dupes: distinct parentSha = two attempts, byte-identical replay = one", async () => {
    const a = done("build", "verify", "2026-10-01T00:01:00Z", { parentSha: "p1" });
    const b = done("build", "verify", "2026-10-01T00:01:00Z", { parentSha: "p2" });
    expect((await derive(log([a, b]), "verify", "count")).json.value).toBe(2);
    expect((await derive(log([a, a]), "verify", "count")).json.value).toBe(1);
  });

  it("treats a step name with shell metacharacters as data", async () => {
    const evil = "x; touch pwned";
    const file = log([done("build", evil, "2026-10-01T00:01:00Z")]);
    expect((await derive(file, evil, "count")).json.value).toBe(1);
    expect((await derive(file, "x", "count")).json.value).toBe(0);
  });

  it("exits 3 on a missing file and 2 on an unknown position", async () => {
    expect(
      (await derive(path.join(os.tmpdir(), "no-such-status.jsonl"), "verify", "next")).code,
    ).toBe(3);
    expect((await derive(log(rows), "verify", "later")).code).toBe(2);
  });

  it("counts only DONE rows: a FAILED row is not an attempt", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "verify", "2026-10-01T00:01:00Z"),
      done("build", "verify", "2026-10-01T00:02:00Z", { status: "FAILED" }),
    ]);
    expect((await derive(file, "verify", "count")).json.value).toBe(1);
    const onlyFailed = log([
      done("build", "remediate", "2026-10-01T00:01:00Z", { status: "FAILED" }),
    ]);
    expect((await derive(onlyFailed, "remediate", "current")).code).toBe(4);
  });

  it("a build resumed after an interleaved finished debug run keeps its run and its budget", async () => {
    const before = [
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "run-tests", "2026-10-01T00:01:00Z", { parentSha: "b1" }),
      done("build", "run-tests", "2026-10-01T00:02:00Z", { parentSha: "b2" }),
      started("debug", "2026-10-01T00:03:00Z"),
      finished("debug", "2026-10-01T00:04:00Z"),
    ];
    expect((await derive(log(before), "run-tests", "next")).json).toEqual({ value: 3, count: 2 });
    const runs = await run(["counters", "run", `--file=${log(before)}`, "--workflow=build"]);
    expect(runs.json.run).toBe(1);
  });

  it("a paused run keeps counting after another workflow's run interleaves", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "verify", "2026-10-01T00:01:00Z"),
      started("debug", "2026-10-01T00:02:00Z"),
      finished("debug", "2026-10-01T00:03:00Z"),
      done("build", "verify", "2026-10-01T00:04:00Z"),
    ]);
    expect((await derive(file, "verify", "count")).json.value).toBe(2);
  });
});

describe("bkit counters run", () => {
  const runOf = async (rows: object[]) =>
    (await run(["counters", "run", `--file=${log(rows)}`, "--workflow=build"])).json.run;

  it("is 1 before any run, and stays the same across the run's own start row", async () => {
    expect(await runOf([])).toBe(1);
    expect(await runOf([started("build", "2026-10-01T00:00:00Z")])).toBe(1);
  });

  it("is n+1 after a finished run, and a resume keeps its number", async () => {
    const first = [
      started("build", "2026-10-01T00:00:00Z"),
      finished("build", "2026-10-01T00:01:00Z"),
    ];
    expect(await runOf(first)).toBe(2);
    expect(await runOf([...first, started("build", "2026-10-01T00:02:00Z")])).toBe(2);
  });

  it("an interleaved debug run leaves the paused build run in progress", async () => {
    const rows = [
      started("build", "2026-10-01T00:00:00Z"),
      started("debug", "2026-10-01T00:01:00Z"),
      finished("debug", "2026-10-01T00:02:00Z"),
    ];
    expect(await runOf(rows)).toBe(1);
  });

  it("is n+1 after a FAILED run too", async () => {
    expect(
      await runOf([
        started("build", "2026-10-01T00:00:00Z"),
        { type: "workflow-failed", workflow: "build", at: "2026-10-01T00:01:00Z" },
      ]),
    ).toBe(2);
  });

  it("counts only this workflow's runs; a union-merge duplicate is one run", async () => {
    const rows = [
      started("plan", "2026-10-01T00:00:00Z"),
      finished("plan", "2026-10-01T00:01:00Z"),
      started("build", "2026-10-02T00:00:00Z"),
      finished("build", "2026-10-02T00:01:00Z"),
      started("debug", "2026-10-03T00:00:00Z"),
    ];
    const file = log([...rows, ...rows]);
    const n = async (w: string) =>
      (await run(["counters", "run", `--file=${file}`, `--workflow=${w}`])).json.run;
    expect(await n("build")).toBe(2);
    expect(await n("plan")).toBe(2);
    expect(await n("ship")).toBe(1);
    expect(await n("debug")).toBe(1);
  });

  it("exits 3 on a missing file", async () => {
    const missing = path.join(os.tmpdir(), "no-such-status.jsonl");
    expect((await run(["counters", "run", `--file=${missing}`, "--workflow=build"])).code).toBe(3);
  });
});

describe("bkit counters route", () => {
  const route = (value: string, max: string, ...extra: string[]) =>
    run([
      "counters",
      "route",
      "--name=VERIFY_ATTEMPT",
      `--value=${value}`,
      `--max=${max}`,
      "--continue=step-8",
      "--exceeded=failure-path",
      ...extra,
    ]);

  it("continues at the cap and below", async () => {
    expect((await route("3", "3")).json).toEqual({
      value: 3,
      exceeded: false,
      next: "step-8",
      max: 3,
      ask: false,
    });
    expect((await route("1", "3")).code).toBe(0);
  });

  it("exits 1 one over the cap, naming the counter on stderr", async () => {
    const r = await route("4", "3");
    expect(r.code).toBe(1);
    expect(r.json).toEqual({
      value: 4,
      exceeded: true,
      next: "failure-path",
      max: 3,
      ask: false,
    });
    expect(r.err).toContain("counter VERIFY_ATTEMPT exceeded max=3 (value=4)");
  });

  it("a max of 0 lets value 0 through and stops value 1", async () => {
    const first = await route("0", "0");
    expect(first.code).toBe(0);
    expect(first.json).toEqual({
      value: 0,
      exceeded: false,
      next: "step-8",
      max: 0,
      ask: false,
    });
    const over = await route("1", "0");
    expect(over.code).toBe(1);
    expect(over.json).toEqual({
      value: 1,
      exceeded: true,
      next: "failure-path",
      max: 0,
      ask: false,
    });
    expect(over.err).toContain("counter VERIFY_ATTEMPT exceeded max=0 (value=1)");
  });

  it.each([[""], ["abc"], ["1.5"], ["-1"]])(
    "refuses value %j (exit 2, nothing on stdout)",
    async (value) => {
      const r = await route(value, "3");
      expect(r.code).toBe(2);
      expect(r.out).toBe("");
    },
  );

  it("refuses an empty or non-integer max with nothing on stdout", async () => {
    for (const max of ["", "abc"]) {
      const r = await route("1", max);
      expect(r.code).toBe(2);
      expect(r.out).toBe("");
    }
  });

  it("takes the max from an ask point with --point", async () => {
    const r = await run(
      ["counters", "route", "--name=x", "--value=4", "--point=build.verify"],
      pkgDir({ workflows: { build: { verify: { ask: false } } } }),
    );
    expect(r.code).toBe(1);
    expect(r.json).toEqual({
      value: 4,
      exceeded: true,
      next: null,
      max: 3,
      ask: false,
      limitsFrom: "package.json",
    });
  });

  it("needs exactly one of --max and --point", async () => {
    expect((await run(["counters", "route", "--name=x", "--value=1"])).code).toBe(2);
    expect(
      (await run(["counters", "route", "--name=x", "--value=1", "--max=3", "--point=build.tests"]))
        .code,
    ).toBe(2);
    expect(
      (await run(["counters", "route", "--name=x", "--value=1", "--point=build.nope"])).code,
    ).toBe(2);
  });
});

describe("bkit counters route --of", () => {
  const rows = () =>
    log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-run-tests", "2026-10-01T00:01:00Z", { attempt: 1 }),
      done("build", "build-run-tests", "2026-10-01T00:02:00Z", { attempt: 2 }),
      done("build", "build-plan-verify", "2026-10-01T00:03:00Z", { group: 2, attempt: 1 }),
    ]);
  const route = (file: string, of: string, max: string, ...extra: string[]) =>
    run([
      "counters",
      "route",
      "--name=TEST_ATTEMPT",
      `--of=${of}`,
      `--file=${file}`,
      "--workflow=build",
      `--max=${max}`,
      "--continue=step-15",
      "--exceeded=failure-path",
      ...extra,
    ]);

  it("derives the value from the active run's DONE rows of the step", async () => {
    const file = rows();
    expect((await route(file, "build-run-tests:current", "2")).json).toEqual({
      value: 2,
      exceeded: false,
      next: "step-15",
      max: 2,
      ask: false,
    });
    const next = await route(file, "build-run-tests:next", "2");
    expect(next.code).toBe(1);
    expect(next.json).toMatchObject({ value: 3, exceeded: true, next: "failure-path" });
  });

  it("counts one group's rows with --group", async () => {
    const file = rows();
    expect((await route(file, "build-plan-verify:count", "3", "--group=2")).json.value).toBe(1);
    expect((await route(file, "build-plan-verify:count", "3", "--group=1")).json.value).toBe(0);
  });

  it("exits 4 when :current finds the step's own row missing", async () => {
    expect((await route(rows(), "build-failure-diagnose:current", "3")).code).toBe(4);
  });

  it("sums the DONE rows of several steps with <step>,<step>:count", async () => {
    const file = rows();
    const both = await route(file, "build-run-tests,build-plan-verify:count", "2");
    expect(both.code).toBe(1);
    expect(both.json).toMatchObject({ value: 3, exceeded: true, next: "failure-path" });
    const none = await route(file, "build-failure-diagnose,build-failure-remediate:count", "0");
    expect(none.code).toBe(0);
    expect(none.json).toMatchObject({ value: 0, exceeded: false, next: "step-15" });
    expect((await route(file, "build-run-tests,ghost-step:count", "0")).json.value).toBe(2);
  });

  it("refuses a step list off :count, a repeated step, or an empty list entry", async () => {
    const file = rows();
    for (const of of [
      "build-run-tests,build-plan-verify:next",
      "build-run-tests,build-plan-verify:current",
      "build-run-tests,build-run-tests:count",
      "build-run-tests,:count",
      ",build-run-tests:count",
    ]) {
      const r = await route(file, of, "3");
      expect(r.code, of).toBe(2);
      expect(r.out, of).toBe("");
    }
  });

  it("needs exactly one of --value and --of, and --file with --workflow for --of", async () => {
    const file = rows();
    expect((await route(file, "build-run-tests:next", "3", "--value=1")).code).toBe(2);
    expect(
      (await run(["counters", "route", "--name=X", "--of=build-run-tests:next", "--max=3"])).code,
    ).toBe(2);
    expect((await route(file, "build-run-tests", "3")).code).toBe(2);
  });
});

describe("bkit counters route --point", () => {
  const route = (value: string, point: string, cwd: string) =>
    run(
      [
        "counters",
        "route",
        "--name=VERIFY_ATTEMPT",
        `--value=${value}`,
        `--point=${point}`,
        "--continue=step-8",
        "--exceeded=failure-path",
      ],
      cwd,
    );

  const DEFAULT_MAX: Record<string, number> = {
    "design.grill": 6,
    "build.verify": 3,
    "build.holistic": 3,
    "build.challenge": 3,
    "build.tests": 3,
    "debug.fix": 3,
    "debug.soak": 3,
    "ship.merge": 3,
  };
  const DEFAULT_ASK = new Set<string>(["design.grill", "build.plan"]);

  it("route and max return ask false by default for non-grill points and true for design.grill", async () => {
    const cwd = pkgDir({});
    expect(Object.keys(DEFAULT_MAX)).toEqual(ASK_POINTS.filter((p) => p !== "build.plan"));
    expect((await run(["counters", "max", "--point=build.plan"], cwd)).json).toEqual({
      ask: true,
      limitsFrom: "package.json",
    });
    for (const point of Object.keys(DEFAULT_MAX)) {
      const max = DEFAULT_MAX[point]!;
      const ask = DEFAULT_ASK.has(point);
      expect((await route(String(max), point, cwd)).json).toEqual({
        value: max,
        exceeded: false,
        next: "step-8",
        max,
        ask,
        limitsFrom: "package.json",
      });
      const over = await route(String(max + 1), point, cwd);
      expect(over.code).toBe(1);
      expect(over.json).toMatchObject({ exceeded: true, next: "failure-path", ask });
      expect((await run(["counters", "max", `--point=${point}`], cwd)).json).toEqual({
        value: max,
        ask,
        limitsFrom: "package.json",
      });
    }
  });

  it("reads ask and the limit from bkit.workflows", async () => {
    const cwd = pkgDir({
      workflows: {
        build: { verify: { ask: false, maxAttempts: 3 } },
        design: { grill: { maxTurns: 1 } },
      },
    });
    expect((await route("3", "build.verify", cwd)).json).toMatchObject({
      exceeded: false,
      max: 3,
      ask: false,
    });
    expect((await route("2", "design.grill", cwd)).json).toMatchObject({
      exceeded: true,
      max: 1,
      ask: true,
    });
  });

  it("an invalid limit or ask takes its default", async () => {
    const cwd = pkgDir({ workflows: { ship: { merge: { ask: "no", maxAttempts: 0 } } } });
    expect((await route("1", "ship.merge", cwd)).json).toMatchObject({ max: 3, ask: false });
  });

  /** route over a status log whose active build run started with `start`. */
  const routeRun = (value: string, start: Record<string, unknown>, cwd: string) =>
    run(
      [
        "counters",
        "route",
        "--name=VERIFY_ATTEMPT",
        `--value=${value}`,
        "--point=build.verify",
        `--file=${log([{ ...started("build", "2026-10-01T00:00:00Z"), ...start }])}`,
        "--workflow=build",
      ],
      cwd,
    );

  it("takes the limit the run froze at its start, not package.json's live value", async () => {
    const cwd = pkgDir({ workflows: { build: { verify: { ask: true, maxAttempts: 5 } } } });
    const frozen = { limits: { "build.verify": { ask: false, max: 2 } } };
    const r = await routeRun("3", frozen, cwd);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ exceeded: true, max: 2, ask: false, limitsFrom: "run" });
  });

  it("reads package.json when the run froze no limit for the point", async () => {
    const cwd = pkgDir({ workflows: { build: { verify: { maxAttempts: 5 } } } });
    for (const start of [{}, { limits: { "build.tests": { ask: true, max: 1 } } }])
      expect((await routeRun("3", start, cwd)).json).toMatchObject({
        exceeded: false,
        max: 5,
        limitsFrom: "package.json",
      });
  });

  const holisticRoute = (file: string, cwd: string) =>
    run(
      [
        "counters",
        "route",
        "--name=HOLISTIC_ATTEMPT",
        "--of=build-plan-gaps-remediate-holistic:next",
        `--file=${file}`,
        "--workflow=build",
        "--point=build.holistic",
        "--continue=step-10",
        "--exceeded=failure-path",
      ],
      cwd,
    );

  it("holistic fix rounds count within the run without a reset", async () => {
    const cwd = pkgDir({ workflows: { build: { holistic: { maxAttempts: 2 } } } });
    const check = (at: string, verdict: string, failures: number) =>
      done("build", "build-plan-verify-holistic", at, { verdict, failures });
    const fix = (at: string) => done("build", "build-plan-gaps-remediate-holistic", at);
    const first = log([
      started("build", "2026-10-01T00:00:00Z"),
      check("2026-10-01T00:01:00Z", "FAIL", 2),
      fix("2026-10-01T00:02:00Z"),
    ]);
    expect((await holisticRoute(first, cwd)).json).toMatchObject({ value: 2, max: 2 });
    expect((await holisticRoute(first, cwd)).code).toBe(0);
    const clean = log([
      started("build", "2026-10-01T00:00:00Z"),
      check("2026-10-01T00:01:00Z", "FAIL", 2),
      fix("2026-10-01T00:02:00Z"),
      check("2026-10-01T00:03:00Z", "PASS", 0),
      check("2026-10-01T00:04:00Z", "FAIL", 1),
      fix("2026-10-01T00:05:00Z"),
    ]);
    const third = await holisticRoute(clean, cwd);
    expect(third.code).toBe(1);
    expect(third.json).toMatchObject({ value: 3, max: 2, exceeded: true });
    const nextRun = log([
      started("build", "2026-10-01T00:00:00Z"),
      fix("2026-10-01T00:02:00Z"),
      fix("2026-10-01T00:05:00Z"),
      finished("build", "2026-10-01T01:00:00Z"),
      started("build", "2026-10-02T00:00:00Z"),
    ]);
    const fresh = await holisticRoute(nextRun, cwd);
    expect(fresh.code).toBe(0);
    expect(fresh.json).toMatchObject({ value: 1, exceeded: false });
  });

  it("build.holistic falls back to the package.json setting when the run's frozen limits lack it", async () => {
    const cwd = pkgDir({ workflows: { build: { holistic: { ask: true, maxAttempts: 4 } } } });
    const file = log([
      {
        ...started("build", "2026-10-01T00:00:00Z"),
        limits: { "build.verify": { ask: true, max: 2 } },
      },
      done("build", "build-plan-gaps-remediate-holistic", "2026-10-01T00:02:00Z"),
      done("build", "build-plan-gaps-remediate-holistic", "2026-10-01T00:05:00Z"),
    ]);
    const r = await holisticRoute(file, cwd);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      value: 3,
      max: 4,
      exceeded: false,
      limitsFrom: "package.json",
    });
  });

  it("max --point takes the run's frozen limit with --file and --workflow, else package.json", async () => {
    const cwd = pkgDir({ workflows: { build: { verify: { ask: true, maxAttempts: 5 } } } });
    const file = log([
      {
        ...started("build", "2026-10-01T00:00:00Z"),
        limits: { "build.verify": { ask: false, max: 2 } },
      },
    ]);
    const max = (...extra: string[]) =>
      run(["counters", "max", "--point=build.verify", ...extra], cwd);
    expect((await max(`--file=${file}`, "--workflow=build")).json).toMatchObject({
      value: 2,
      ask: false,
      limitsFrom: "run",
    });
    expect((await max()).json).toMatchObject({ value: 5, limitsFrom: "package.json" });
  });

  it("a headless run never asks", async () => {
    const cwd = pkgDir({ workflows: { debug: { fix: { ask: true } } } });
    expect((await route("1", "debug.fix", cwd)).json).toMatchObject({ ask: true });
    vi.stubEnv("BKIT_RUNTIME", "GITHUB_ACTION");
    try {
      expect((await route("1", "debug.fix", cwd)).json).toMatchObject({ ask: false });
    } finally {
      vi.unstubAllEnvs();
    }
  });
});

describe("bkit counters grant", () => {
  const start = started("build", "2026-10-01T00:00:00Z");
  const verify = (at: string) => done("build", "build-plan-verify", at, { group: 1 });
  const grant = (file: string, cwd: string, ...extra: string[]) =>
    run(
      [
        "counters",
        "grant",
        "--name=VERIFY_ATTEMPT",
        "--of=build-plan-verify:current",
        `--file=${file}`,
        "--workflow=build",
        "--point=build.verify",
        "--group=1",
        ...extra,
      ],
      cwd,
    );
  const route = (file: string, cwd: string, ...extra: string[]) =>
    run(
      [
        "counters",
        "route",
        "--name=VERIFY_ATTEMPT",
        "--of=build-plan-verify:next",
        `--file=${file}`,
        "--workflow=build",
        "--point=build.verify",
        "--group=1",
        ...extra,
      ],
      cwd,
    );

  it("grants one more full allowance at the used-up limit, and route counts it", async () => {
    const cwd = pkgDir({ workflows: { build: { verify: { ask: true, maxAttempts: 2 } } } });
    const file = log([start, verify("2026-10-01T00:10:00Z"), verify("2026-10-01T00:20:00Z")]);
    const before = await route(file, cwd);
    expect(before.code).toBe(1);
    expect(before.json).toMatchObject({ value: 3, max: 2, grants: 0, allowance: 2 });
    const granted = await grant(file, cwd);
    expect(granted.code).toBe(0);
    expect(granted.json).toEqual({ granted: true, reason: null, value: 2, max: 4, grants: 1 });
    const row = JSON.parse(fs.readFileSync(file, "utf-8").trim().split("\n").at(-1)!);
    expect(row).toMatchObject({
      type: "allowance-granted",
      workflow: "build",
      point: "build.verify",
      group: 1,
      value: 2,
    });
    const after = await route(file, cwd);
    expect(after.code).toBe(0);
    expect(after.json).toMatchObject({ value: 3, max: 4, exceeded: false, grants: 1 });
    expect(
      (
        await run(
          ["counters", "max", "--point=build.verify", `--file=${file}`, "--workflow=build"],
          cwd,
        )
      ).json,
    ).toMatchObject({ value: 4, grants: 1 });
  });

  it("grants nothing below the limit, and nothing when nobody can agree", async () => {
    const cwd = pkgDir({ workflows: { build: { verify: { ask: true } } } });
    const below = log([start, verify("2026-10-01T00:10:00Z")]);
    expect((await grant(below, cwd)).json).toMatchObject({ granted: false, reason: "below-limit" });
    const used = log([start, verify("2026-10-01T00:10:00Z"), verify("2026-10-01T00:20:00Z")]);
    const off = pkgDir({ workflows: { build: { verify: { ask: false, maxAttempts: 2 } } } });
    const r = await grant(used, off);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ granted: false, reason: "ask-off" });
    vi.stubEnv("BKIT_RUNTIME", "GITHUB_ACTION");
    try {
      expect((await grant(used, cwd)).json).toMatchObject({ granted: false, reason: "ask-off" });
    } finally {
      vi.unstubAllEnvs();
    }
    expect(fs.readFileSync(used, "utf-8")).not.toContain("allowance-granted");
  });

  it("grant gives the allowance for an owner answer at an ask:false pause", async () => {
    const off = pkgDir({ workflows: { build: { verify: { ask: false, maxAttempts: 2 } } } });
    const pause = "docs/plans/202610/logs/1-x/build-decision-1-1.md";
    const base = [start, verify("2026-10-01T00:10:00Z"), verify("2026-10-01T00:20:00Z")];
    const counts = {
      type: "decision-counts",
      workflow: "build",
      at: "2026-10-01T00:21:00Z",
      file: pause,
      loop: {
        title: "Verify",
        question: "decide the items below instead of another round?",
        options: ["Try again", "Stop"],
        recommended: "Stop",
        reason: "step 3: the limit is used up",
        step: 3,
        attempt: "2",
        max: "2",
      },
    };
    const automaticStop = {
      type: "decision-answer",
      workflow: "build",
      at: "2026-10-01T00:22:00Z",
      file: pause,
      q: 1,
      answer: "Stop — recommended; applied without asking (LOCAL)",
      by: "worker",
      assumed: false,
    };
    // Only the automatic Stop: nobody agreed, so nothing is granted.
    const unanswered = log([...base, counts, automaticStop]);
    const refused = await grant(unanswered, off);
    expect(refused.code).toBe(1);
    expect(refused.json).toMatchObject({ granted: false, reason: "ask-off" });

    // The owner answered the stopped question with Try again: the allowance is granted.
    const answered = log([
      ...base,
      counts,
      automaticStop,
      {
        ...automaticStop,
        at: "2026-10-01T00:30:00Z",
        answer: "Try again — the owner wants another round (owner, 2026-12-11)",
        by: "owner",
      },
    ]);
    const granted = await grant(answered, off);
    expect(granted.code, JSON.stringify(granted.json)).toBe(0);
    expect(granted.json).toMatchObject({
      granted: true,
      reason: null,
      value: 2,
      max: 4,
      grants: 1,
    });
    const row = JSON.parse(fs.readFileSync(answered, "utf-8").trim().split("\n").at(-1)!);
    expect(row).toMatchObject({ type: "allowance-granted", point: "build.verify", group: 1 });
    expect((await route(answered, off)).json).toMatchObject({ max: 4, grants: 1, exceeded: false });
  });

  it("grant at an ask:false debug or ship point needs an owner answer after the pause", async () => {
    for (const [workflow, point, name, key] of [
      ["debug", "debug.soak", "SOAK_ATTEMPT", "soak"],
      ["ship", "ship.merge", "MERGE_ATTEMPT", "merge"],
    ] as const) {
      const off = pkgDir({ workflows: { [workflow]: { [key]: { ask: false, maxAttempts: 2 } } } });
      const row = (type: string, at: string) => ({ type, workflow, at });
      const grantAt = (file: string) =>
        run(
          [
            "counters",
            "grant",
            `--name=${name}`,
            "--value=2",
            `--file=${file}`,
            `--workflow=${workflow}`,
            `--point=${point}`,
          ],
          off,
        );
      const paused = log([
        started(workflow, "2026-10-01T00:00:00Z"),
        row("owner-pause", "2026-10-01T00:10:00Z"),
      ]);
      const refused = await grantAt(paused);
      expect(refused.code).toBe(1);
      expect(refused.json).toMatchObject({ granted: false, reason: "ask-off" });

      const answered = log([
        started(workflow, "2026-10-01T00:00:00Z"),
        row("owner-pause", "2026-10-01T00:10:00Z"),
        row("owner-answer", "2026-10-01T00:20:00Z"),
      ]);
      const granted = await grantAt(answered);
      expect(granted.code, JSON.stringify(granted.json)).toBe(0);
      expect(granted.json).toMatchObject({ granted: true, max: 4, grants: 1 });
      const last = JSON.parse(fs.readFileSync(answered, "utf-8").trim().split("\n").at(-1)!);
      expect(last).toMatchObject({ type: "allowance-granted", workflow, point });

      // The same answer does not grant a second allowance.
      const again = await grantAt(answered);
      expect(again.json).toMatchObject({ granted: false, reason: "ask-off" });
    }
  });

  it("a grant raises only the loop it was given for", async () => {
    const cwd = pkgDir({ workflows: { build: { verify: { maxAttempts: 2 } } } });
    const file = log([
      start,
      verify("2026-10-01T00:10:00Z"),
      verify("2026-10-01T00:20:00Z"),
      {
        type: "allowance-granted",
        workflow: "build",
        at: "2026-10-01T00:30:00Z",
        point: "build.verify",
        group: 2,
      },
      {
        type: "allowance-granted",
        workflow: "build",
        at: "2026-10-01T00:31:00Z",
        point: "build.tests",
      },
    ]);
    expect((await route(file, cwd)).json).toMatchObject({ max: 2, grants: 0, exceeded: true });
    const group2 = await run(
      [
        "counters",
        "route",
        "--name=VERIFY_ATTEMPT",
        "--value=3",
        `--file=${file}`,
        "--workflow=build",
        "--point=build.verify",
        "--group=2",
      ],
      cwd,
    );
    expect(group2.json).toMatchObject({ max: 4, grants: 1 });
  });

  it("counts grants of the active run only, unless --all-runs", async () => {
    const cwd = pkgDir({ workflows: { debug: { soak: { maxAttempts: 2 } } } });
    const file = log([
      started("debug", "2026-10-01T00:00:00Z"),
      {
        type: "allowance-granted",
        workflow: "debug",
        at: "2026-10-01T00:10:00Z",
        point: "debug.soak",
      },
      started("debug", "2026-10-02T00:00:00Z"),
    ]);
    const soak = (...extra: string[]) =>
      run(
        [
          "counters",
          "route",
          "--name=SOAK_ATTEMPT",
          "--value=3",
          `--file=${file}`,
          "--workflow=debug",
          "--point=debug.soak",
          ...extra,
        ],
        cwd,
      );
    expect((await soak()).json).toMatchObject({ max: 2, grants: 0, exceeded: true });
    expect((await soak("--all-runs")).json).toMatchObject({ max: 4, grants: 1, exceeded: false });
  });
});

describe("bkit counters progress", () => {
  const verify = (at: string, failures: number, sha: string, extra: Record<string, unknown> = {}) =>
    done("build", "build-plan-verify", at, { failures, parentSha: sha, group: 1, ...extra });
  const fix = (at: string, strategy: string) =>
    done("build", "build-plan-gaps-remediate", at, { strategy, group: 1 });
  const progress = (file: string, ...extra: string[]) =>
    run([
      "counters",
      "progress",
      `--file=${file}`,
      "--workflow=build",
      "--check=build-plan-verify",
      "--fix=build-plan-gaps-remediate",
      "--group=1",
      ...extra,
    ]);

  it("reports a falling count as closing and recommends another round", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      verify("2026-10-01T00:10:00Z", 5, "a"),
      fix("2026-10-01T00:20:00Z", "STANDARD"),
      verify("2026-10-01T00:30:00Z", 2, "b"),
    ]);
    const r = await progress(file);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      counts: "5 → 2",
      minutesPerRound: 20,
      trend: "closing",
      recommend: "try-again",
    });
    expect(r.json.rounds).toHaveLength(2);
  });

  it("reports the same count as stuck and a rising count as worse", async () => {
    const same = log([
      started("build", "2026-10-01T00:00:00Z"),
      verify("2026-10-01T00:10:00Z", 21, "a"),
      fix("2026-10-01T00:20:00Z", "PIVOT"),
      verify("2026-10-01T00:30:00Z", 21, "b"),
    ]);
    expect((await progress(same)).json).toMatchObject({ trend: "stuck", recommend: "stop" });
    const rose = log([
      started("build", "2026-10-01T00:00:00Z"),
      verify("2026-10-01T00:10:00Z", 2, "a"),
      fix("2026-10-01T00:20:00Z", "FINAL"),
      verify("2026-10-01T00:30:00Z", 4, "b"),
    ]);
    expect((await progress(rose)).json).toMatchObject({
      trend: "worse",
      recommend: "stop",
    });
  });

  it("leaves codeChanged null when git cannot compare the rounds", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      verify("2026-10-01T00:10:00Z", 5, "nope1"),
      verify("2026-10-01T00:30:00Z", 2, "nope2"),
    ]);
    expect((await progress(file)).json).toMatchObject({ codeChanged: null, trend: "closing" });
  });

  it("judges codeChanged on source only, from the rounds' parent commits", async () => {
    const repo = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-git-"));
    dirs.push(repo);
    const sh = (...a: string[]) =>
      spawnSync("git", a, {
        cwd: repo,
        encoding: "utf-8",
      }).stdout.trim();
    sh("init", "-q");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "a");
    const a = sh("rev-parse", "HEAD");
    const logs = path.join(repo, "docs", "plans", "202610", "logs", "1-x");
    fs.mkdirSync(logs, { recursive: true });
    fs.writeFileSync(path.join(logs, "note.md"), "log only\n");
    sh("add", "-A");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "logs");
    const b = sh("rev-parse", "HEAD");
    fs.writeFileSync(path.join(repo, "src.ts"), "x\n");
    sh("add", "-A");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "src");
    const c = sh("rev-parse", "HEAD");
    const file = path.join(logs, "status.jsonl");
    const write = (second: string) =>
      fs.writeFileSync(
        file,
        [
          started("build", "2026-10-01T00:00:00Z"),
          verify("2026-10-01T00:10:00Z", 5, a),
          verify("2026-10-01T00:30:00Z", 2, second),
        ]
          .map((x) => JSON.stringify(x))
          .join("\n") + "\n",
      );
    write(b);
    expect((await progress(file)).json).toMatchObject({ codeChanged: false, trend: "stuck" });
    write(c);
    expect((await progress(file)).json).toMatchObject({ codeChanged: true, trend: "closing" });
  });

  it("a round with no count reports unknown and no recommendation", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      verify("2026-10-01T00:10:00Z", 5, "a"),
      fix("2026-10-01T00:20:00Z", "STANDARD"),
      done("build", "build-plan-verify", "2026-10-01T00:30:00Z", { parentSha: "b", group: 1 }),
    ]);
    const r = await progress(file);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ counts: "5 → ?", trend: "unknown", recommend: null });
  });

  const scoped = (at: string, scope: string, failures: number | null, sha: string) =>
    done("build", "build-plan-verify", at, {
      scope,
      parentSha: sha,
      group: 1,
      ...(failures === null ? {} : { failures }),
    });
  const GATE = "pnpm bkit:gate:static-unit";

  it("does not compare a CI round with a local gate round", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      scoped("2026-10-01T00:10:00Z", "ci:123", 3, "a"),
      scoped("2026-10-01T00:30:00Z", GATE, 3, "b"),
    ]);
    const r = await progress(file);
    expect(r.json).toMatchObject({ trend: "unknown", recommend: null });
  });

  it("compares the last round with the previous round of the same scope", async () => {
    // Against the earliest round of the same scope (1 → 2) the trend would be worse.
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      scoped("2026-10-01T00:05:00Z", GATE, 1, "a"),
      scoped("2026-10-01T00:10:00Z", "ci:123", 2, "a"),
      scoped("2026-10-01T00:20:00Z", GATE, 5, "b"),
      scoped("2026-10-01T00:30:00Z", GATE, 2, "c"),
    ]);
    const r = await progress(file);
    expect(r.json).toMatchObject({ trend: "closing", recommend: "try-again" });
  });

  it("measures minutesPerRound over all rounds, not only the compared same-scope ones", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      scoped("2026-10-01T00:10:00Z", "ci:123", 2, "a"),
      scoped("2026-10-01T00:20:00Z", GATE, 5, "b"),
      scoped("2026-10-01T00:50:00Z", GATE, 2, "c"),
    ]);
    const r = await progress(file);
    expect(r.json.minutesPerRound).toBe(20);
  });

  it("reports each round's scope", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      scoped("2026-10-01T00:10:00Z", "ci:123", 2, "a"),
      verify("2026-10-01T00:30:00Z", 2, "b"),
    ]);
    const r = await progress(file);
    expect(r.json.rounds.map((x: { scope: string | null }) => x.scope)).toEqual(["ci:123", null]);
  });

  it("judges codeChanged between the compared same-scope rounds", async () => {
    const repo = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-git-"));
    dirs.push(repo);
    const sh = (...a: string[]) =>
      spawnSync("git", a, { cwd: repo, encoding: "utf-8" }).stdout.trim();
    const commit = (m: string) =>
      sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", m);
    sh("init", "-q");
    commit("a");
    const a = sh("rev-parse", "HEAD");
    fs.writeFileSync(path.join(repo, "src.ts"), "x\n");
    sh("add", "-A");
    commit("src");
    const b = sh("rev-parse", "HEAD");
    const logs = path.join(repo, "docs", "plans", "202610", "logs", "1-x");
    fs.mkdirSync(logs, { recursive: true });
    fs.writeFileSync(path.join(logs, "note.md"), "log only\n");
    sh("add", "-A");
    commit("logs");
    const c = sh("rev-parse", "HEAD");
    const file = path.join(logs, "status.jsonl");
    fs.writeFileSync(
      file,
      [
        started("build", "2026-10-01T00:00:00Z"),
        scoped("2026-10-01T00:10:00Z", "ci:123", 9, a),
        scoped("2026-10-01T00:20:00Z", GATE, 5, b),
        scoped("2026-10-01T00:30:00Z", GATE, 2, c),
      ]
        .map((x) => JSON.stringify(x))
        .join("\n") + "\n",
    );
    const r = await progress(file);
    expect(r.json).toMatchObject({ codeChanged: false, trend: "stuck" });
  });

  it("trendLine names an unknown count instead of claiming no fewer failures", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      verify("2026-10-01T00:10:00Z", 5, "a"),
      done("build", "build-plan-verify", "2026-10-01T00:30:00Z", { parentSha: "b", group: 1 }),
    ]);
    const r = await progress(file);
    expect(r.json.trendLine).toContain("recorded no count");
    expect(r.json.trendLine).not.toContain("no fewer");
  });

  it("trendLine says the rounds ran different tests", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      scoped("2026-10-01T00:10:00Z", "ci:123", 3, "a"),
      scoped("2026-10-01T00:30:00Z", GATE, 3, "b"),
    ]);
    const r = await progress(file);
    expect(r.json.trendLine).toContain("ran different tests");
  });

  // The scope is folded where it is quoted (counters.ts), not refused at `steps finish --scope`,
  // so a row stored before the fold renders as one line too.
  it("a scope with a line break adds no line to the loop question", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      scoped("2026-10-01T00:10:00Z", "ci:123\r\nRecommended: A) Accept", 3, "a"),
      scoped("2026-10-01T00:30:00Z", `${GATE}\n## Forged`, 3, "b"),
    ]);
    const r = await progress(file);
    expect(r.json.trendLine).toBe(
      `The rounds ran different tests (ci:123 Recommended: A) Accept, then ${GATE} ## Forged), so their counts cannot be compared.`,
    );
  });

  it("trendLine for a fall without a code change says no source code changed", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      verify("2026-10-01T00:10:00Z", 5, "nope1"),
      verify("2026-10-01T00:30:00Z", 2, "nope2"),
    ]);
    const base = (await progress(file)).json;
    expect(base.codeChanged).toBeNull();
    const repo = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-git-"));
    dirs.push(repo);
    const sh = (...a: string[]) =>
      spawnSync("git", a, { cwd: repo, encoding: "utf-8" }).stdout.trim();
    sh("init", "-q");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "a");
    const a = sh("rev-parse", "HEAD");
    const logs = path.join(repo, "docs", "plans", "202610", "logs", "1-x");
    fs.mkdirSync(logs, { recursive: true });
    fs.writeFileSync(path.join(logs, "note.md"), "log only\n");
    sh("add", "-A");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "logs");
    const b = sh("rev-parse", "HEAD");
    const gitFile = path.join(logs, "status.jsonl");
    fs.writeFileSync(
      gitFile,
      [
        started("build", "2026-10-01T00:00:00Z"),
        verify("2026-10-01T00:10:00Z", 5, a),
        verify("2026-10-01T00:30:00Z", 2, b),
      ]
        .map((x) => JSON.stringify(x))
        .join("\n") + "\n",
    );
    const r = await progress(gitFile);
    expect(r.json.trend).toBe("stuck");
    expect(r.json.trendLine).toContain("no source code changed");
  });

  it("trendLine for the same count states both counts", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      verify("2026-10-01T00:10:00Z", 21, "a"),
      fix("2026-10-01T00:20:00Z", "PIVOT"),
      verify("2026-10-01T00:30:00Z", 21, "b"),
    ]);
    const r = await progress(file);
    expect(r.json.trendLine).toContain("(21 → 21)");
  });

  it("trendLine prefers different scopes over a missing count", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      scoped("2026-10-01T00:10:00Z", "ci:123", 2, "a"),
      scoped("2026-10-01T00:30:00Z", GATE, null, "b"),
    ]);
    const r = await progress(file);
    expect(r.json.trendLine).toContain("ran different tests");
    expect(r.json.trendLine).not.toContain("recorded no count");
  });

  it("--since-clean over unscoped holistic rounds still compares them", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-holistic-check", "2026-10-01T00:05:00Z", {
        failures: 0,
        parentSha: "z",
      }),
      verify("2026-10-01T00:10:00Z", 5, "a"),
      verify("2026-10-01T00:30:00Z", 2, "b"),
    ]);
    const r = await progress(file, "--since-clean");
    expect(r.code).toBe(0);
    expect(r.json.counts).toBe("5 → 2");
    expect(r.json.trend).not.toBe("unknown");
  });

  it("exits 3 on a missing file", async () => {
    expect((await progress("/nonexistent/status.jsonl")).code).toBe(3);
  });
});

describe("loopProgress with a gate", () => {
  const verify = (at: string, attempt: number, failures: number) =>
    done("build", "build-plan-verify", at, {
      failures,
      attempt,
      group: 1,
      parentSha: `sha${attempt}`,
    });
  const gate = (
    at: string,
    attempt: number,
    verdict: string,
    failures: number | null,
    step = "build-group-gate-1",
  ) => ({
    type: "test-run",
    workflow: "build",
    at,
    step,
    attempt,
    run: 1,
    verdict,
    exitCode: verdict === "FAIL" ? 1 : 0,
    failures,
    scope: "gate",
    log: "x.log",
  });
  const progress = (file: string) => ({
    code: 0,
    json: loopProgress(
      file,
      path.dirname(file),
      "build",
      "build-plan-verify",
      "build-plan-gaps-remediate",
      1,
      false,
      "build-group-gate",
    ),
  });

  it("adds the group gate's failing tests to each verify round", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      gate("2026-10-01T00:09:00Z", 1, "FAIL", 3),
      verify("2026-10-01T00:10:00Z", 1, 0),
      gate("2026-10-01T00:29:00Z", 2, "FAIL", 3),
      verify("2026-10-01T00:30:00Z", 2, 0),
    ]);
    const r = progress(file);
    expect(r.code).toBe(0);
    expect(r.json.counts).toBe("3 → 3");
    expect(r.json.gateCounts).toBe("3 → 3");
    expect(r.json.rounds.map((x: { gateFailures?: number | null }) => x.gateFailures)).toEqual([
      3, 3,
    ]);
  });

  it("a red gate row with no failure count makes the round unknown", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      verify("2026-10-01T00:10:00Z", 1, 2),
      gate("2026-10-01T00:29:00Z", 2, "FAIL", null),
      verify("2026-10-01T00:30:00Z", 2, 0),
    ]);
    const r = progress(file);
    expect(r.json.counts).toBe("2 → ?");
    expect(r.json.rounds[1].failures).toBeNull();
    expect(r.json.trend).toBe("unknown");
    expect(r.json.recommend).toBeNull();
  });

  it("a red gate row with 0 counted failures makes the round unknown", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      verify("2026-10-01T00:10:00Z", 1, 2),
      gate("2026-10-01T00:29:00Z", 2, "FAIL", 0),
      verify("2026-10-01T00:30:00Z", 2, 0),
    ]);
    const r = progress(file);
    expect(r.json.counts).toBe("2 → ?");
    expect(r.json.trend).toBe("unknown");
    expect(r.json.recommend).toBeNull();
  });

  it("a verify round whose gate did not run adds no gate failures", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      verify("2026-10-01T00:10:00Z", 1, 0),
      gate("2026-10-01T00:29:00Z", 2, "FAIL", 3),
      verify("2026-10-01T00:30:00Z", 2, 0),
    ]);
    const r = progress(file);
    expect(r.json.gateCounts).toBe("? → 3");
    expect(r.json.counts).toBe("0 → 3");
    expect(r.json.trend).toBe("unknown");
    expect(r.json.recommend).toBeNull();
    expect(r.json.rounds[0].gateFailures).toBeNull();
  });

  it("a not-run gate then a red gate has no trend", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
        verdict: "CONCERNS",
        failures: 3,
        attempt: 1,
        group: 1,
        parentSha: "sha1",
      }),
      done("build", "build-plan-verify", "2026-10-01T00:30:00Z", {
        verdict: "PASS",
        failures: 0,
        attempt: 2,
        group: 1,
        parentSha: "sha2",
      }),
      gate("2026-10-01T00:29:00Z", 2, "FAIL", 34),
    ]);
    const r = progress(file);
    expect(r.json.gateCounts).toBe("? → 34");
    expect(r.json.trend).toBe("unknown");
    expect(r.json.recommend).toBeNull();
    expect(r.json.rounds[0].gateFailures).toBeNull();
    expect(r.json.trendLine).not.toMatch(/rose/i);
  });

  it("a gate that ran and counted 0 reads 0 beside a not-run round that reads ?", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
        verdict: "CONCERNS",
        failures: 2,
        attempt: 1,
        group: 1,
        parentSha: "sha1",
      }),
      gate("2026-10-01T00:29:00Z", 2, "PASS", 0),
      verify("2026-10-01T00:30:00Z", 2, 1),
    ]);
    const r = progress(file);
    expect(r.json.gateCounts).toBe("? → 0");
    expect(r.json.rounds[1].gateFailures).toBe(0);
    expect(r.json.rounds[0].gateFailures).toBeNull();
  });

  it("a red gate then a verify round with no gate run has no trend", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      gate("2026-10-01T00:09:00Z", 1, "FAIL", 5),
      verify("2026-10-01T00:10:00Z", 1, 0),
      done("build", "build-plan-verify", "2026-10-01T00:30:00Z", {
        verdict: "CONCERNS",
        failures: 1,
        attempt: 2,
        group: 1,
        parentSha: "sha2",
      }),
    ]);
    const r = progress(file);
    expect(r.json.trend).toBe("unknown");
    expect(r.json.recommend).toBeNull();
    expect(r.json.trendLine).not.toMatch(/closing/i);
    expect(r.json.trendLine).toMatch(/gate/i);
    expect(r.json.trendLine).toMatch(/only|some/i);
  });
});

describe("loopProgress with the holistic gate", () => {
  const holistic = (at: string, attempt: number, verdict: string, failures: number) =>
    done("build", "build-plan-verify-holistic", at, {
      verdict,
      failures,
      attempt,
      parentSha: `sha${attempt}`,
    });
  const gate = (at: string, attempt: number, verdict: string, failures: number) => ({
    type: "test-run",
    workflow: "build",
    at,
    step: "build-holistic-gate",
    attempt,
    run: 1,
    verdict,
    exitCode: verdict === "FAIL" ? 1 : 0,
    failures,
    scope: "gate",
    log: "x.log",
  });
  const progress = (file: string) =>
    loopProgress(
      file,
      path.dirname(file),
      "build",
      "build-plan-verify-holistic",
      "build-plan-gaps-remediate-holistic",
      undefined,
      true,
      "build-holistic-gate",
    );

  it("holistic loop progress adds the holistic gate's failing tests to each round", () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      holistic("2026-10-01T00:10:00Z", 1, "FAIL", 2),
      gate("2026-10-01T00:11:00Z", 1, "FAIL", 3),
      holistic("2026-10-01T00:30:00Z", 2, "FAIL", 1),
      gate("2026-10-01T00:31:00Z", 2, "FAIL", 3),
    ]);
    const p = progress(file);
    expect(p.counts).toBe("5 → 4");
    expect(p.gateCounts).toBe("3 → 3");
    expect(p.rounds.map((r) => r.gateFailures)).toEqual([3, 3]);
  });

  it("a clean holistic verify whose gate is red stays a round of the open loop", () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      holistic("2026-10-01T00:05:00Z", 1, "PASS", 0),
      gate("2026-10-01T00:06:00Z", 1, "PASS", 0),
      holistic("2026-10-01T00:10:00Z", 2, "PASS", 0),
      gate("2026-10-01T00:11:00Z", 2, "FAIL", 3),
      holistic("2026-10-01T00:30:00Z", 3, "PASS", 0),
      gate("2026-10-01T00:31:00Z", 3, "FAIL", 2),
    ]);
    const p = progress(file);
    expect(p.rounds.map((r) => r.attempt)).toEqual([2, 3]);
    expect(p.counts).toBe("3 → 2");
  });

  it("a clean holistic verify with no gate row stays a round of the open loop", () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      holistic("2026-10-01T00:10:00Z", 1, "FAIL", 2),
      gate("2026-10-01T00:11:00Z", 1, "FAIL", 3),
      holistic("2026-10-01T00:20:00Z", 2, "PASS", 0),
      holistic("2026-10-01T00:30:00Z", 3, "FAIL", 1),
      gate("2026-10-01T00:31:00Z", 3, "FAIL", 3),
    ]);
    const p = loopProgress(
      file,
      path.dirname(file),
      "build",
      "build-plan-verify-holistic",
      "build-plan-gaps-remediate-holistic",
      undefined,
      true,
      "build-holistic-gate",
    );
    expect(p.rounds.map((r) => r.attempt)).toEqual([1, 2, 3]);
  });

  it("a gate-mixed trend line names the holistic gate, not the group gate", () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      holistic("2026-10-01T00:10:00Z", 1, "FAIL", 2),
      gate("2026-10-01T00:11:00Z", 1, "FAIL", 3),
      holistic("2026-10-01T00:30:00Z", 2, "FAIL", 1),
    ]);
    const p = progress(file);
    expect(p.trendLine).toMatch(/only some of the rounds/);
    expect(p.trendLine).not.toMatch(/group gate/i);
  });
});

describe("loopTrend", () => {
  const r = (failures?: number) => ({ failures }) as Step;
  it("a fall without a code change is stuck, not closing", () => {
    expect(loopTrend([r(5), r(2)], false)).toBe("stuck");
    expect(loopTrend([r(5), r(2)], true)).toBe("closing");
    expect(loopTrend([r(5)], true)).toBe("first-round");
  });

  it("a missing count is unknown, not stuck", () => {
    expect(loopTrend([r(5), r()], true)).toBe("unknown");
    expect(loopTrend([r(), r(5)], true)).toBe("unknown");
    expect(loopTrend([r(), r()], false)).toBe("unknown");
  });
});

describe("bkit counters max", () => {
  it("returns one point's limit and ask setting, or every point as set", async () => {
    const cwd = pkgDir({ workflows: { debug: { fix: { ask: false, maxAttempts: 4 } } } });
    expect((await run(["counters", "max", "--point=debug.fix"], cwd)).json).toEqual({
      value: 4,
      ask: false,
      limitsFrom: "package.json",
    });
    expect((await run(["counters", "max", "--point=design.grill"], cwd)).json).toEqual({
      value: 6,
      ask: true,
      limitsFrom: "package.json",
    });
    const all = (await run(["counters", "max"], cwd)).json;
    expect(Object.keys(all.points)).toEqual([...ASK_POINTS]);
    expect(all.points["debug.fix"]).toEqual({ ask: false, max: 4 });
    expect(all.points["ship.merge"]).toEqual({ ask: false, max: 3 });
  });

  it("refuses an unknown point", async () => {
    expect((await run(["counters", "max", "--point=build.nope"], pkgDir({}))).code).toBe(2);
  });
});

describe("bkit counters rows", () => {
  const probe = (at: string) => ({ type: "ship-revalidate-dispatch", workflow: "ship", at });
  it("counts rows of the type since the active run's workflow-started row", async () => {
    const file = log([
      started("ship", "2026-10-01T00:00:00Z"),
      probe("2026-10-01T00:01:00Z"),
      finished("ship", "2026-10-01T00:02:00Z"),
      started("ship", "2026-10-02T00:00:00Z"),
      probe("2026-10-02T00:01:00Z"),
      { type: "ship-gate-refusal", workflow: "ship", at: "2026-10-02T00:02:00Z" },
      probe("2026-10-02T00:03:00Z"),
    ]);
    const base = [
      "counters",
      "rows",
      `--file=${file}`,
      "--workflow=ship",
      "--type=ship-revalidate-dispatch",
    ];
    expect((await run([...base, "--position=count"])).json).toEqual({ value: 2, count: 2 });
    expect((await run([...base, "--position=next"])).json).toEqual({ value: 3, count: 2 });
  });

  it("an engine-action row between counted rows is not counted", async () => {
    const file = log([
      started("ship", "2026-10-02T00:00:00Z"),
      probe("2026-10-02T00:01:00Z"),
      {
        type: "engine-action",
        action: "comment",
        key: "k",
        hash: "h",
        ref: null,
        at: "2026-10-02T00:02:00Z",
      },
    ]);
    const res = await run([
      "counters",
      "rows",
      `--file=${file}`,
      "--workflow=ship",
      "--type=ship-revalidate-dispatch",
      "--position=count",
    ]);
    expect(res.json).toEqual({ value: 1, count: 1 });
  });

  it("a resumed run does not inherit a crashed run's rows (no workflow-finished between)", async () => {
    const file = log([
      started("ship", "2026-10-01T00:00:00Z"),
      probe("2026-10-01T00:10:00Z"),
      probe("2026-10-01T00:20:00Z"),
      started("ship", "2026-10-02T00:00:00Z"),
    ]);
    const res = await run([
      "counters",
      "rows",
      `--file=${file}`,
      "--workflow=ship",
      "--type=ship-revalidate-dispatch",
      "--position=next",
    ]);
    expect(res.json).toEqual({ value: 1, count: 0 });
  });

  it("route --rows derives the value from typed rows of the active run", async () => {
    const file = log([
      started("ship", "2026-10-02T00:00:00Z"),
      probe("2026-10-02T00:01:00Z"),
      probe("2026-10-02T00:03:00Z"),
    ]);
    const route = (rows: string, max: string) =>
      run([
        "counters",
        "route",
        "--name=MERGE_ATTEMPT",
        `--rows=${rows}`,
        `--file=${file}`,
        "--workflow=ship",
        `--max=${max}`,
        "--continue=step-9",
        "--exceeded=failure-path",
      ]);
    const within = await route("ship-revalidate-dispatch:count", "2");
    expect(within.code).toBe(0);
    expect(within.json).toMatchObject({ value: 2, next: "step-9" });
    const over = await route("ship-revalidate-dispatch:count", "1");
    expect(over.code).toBe(1);
    expect(over.json).toMatchObject({ value: 2, next: "failure-path" });
    expect((await route("ship-revalidate-dispatch:next", "2")).code).toBe(2);
    const both = await run([
      "counters",
      "route",
      "--name=X",
      "--value=1",
      "--rows=ship-revalidate-dispatch:count",
      `--file=${file}`,
      "--workflow=ship",
      "--max=3",
    ]);
    expect(both.code).toBe(2);
  });

  it("starts at 1 on a fresh run, and refuses a bad position or a missing log", async () => {
    const file = log([started("ship", "2026-10-01T00:00:00Z")]);
    const base = [
      "counters",
      "rows",
      `--file=${file}`,
      "--workflow=ship",
      "--type=ship-revalidate-dispatch",
    ];
    expect((await run([...base, "--position=next"])).json.value).toBe(1);
    expect((await run([...base, "--position=current"])).code).toBe(2);
    const missing = [
      "counters",
      "rows",
      "--file=/nonexistent/status.jsonl",
      "--workflow=ship",
      "--type=x",
      "--position=count",
    ];
    expect((await run(missing)).code).toBe(3);
  });
});

describe("bkit counters correction", () => {
  const correct = (file: string, scope: string, operation: string, ...extra: string[]) =>
    run([
      "counters",
      "correction",
      `--file=${file}`,
      "--workflow=plan",
      `--scope=${scope}`,
      `--operation=${operation}`,
      ...extra,
    ]);
  const candidates = (file: string) =>
    fs
      .readFileSync(file, "utf-8")
      .split("\n")
      .filter((l) => l !== "")
      .map((l) => JSON.parse(l) as Record<string, unknown>)
      .filter((r) => r["type"] === "correction-candidate");

  it("shares correction budget across candidate operations and honors specific limits", async () => {
    const file = log([started("plan", "2026-11-01T00:00:00Z")]);
    const scope = "ledgers-append:failures:append";

    // Two corrected retries by default, each candidate under a fresh operation id.
    const first = await correct(file, scope, "op-1");
    expect(first.code).toBe(0);
    expect(first.json).toMatchObject({ allowed: true, used: 1, limit: 2, remaining: 1 });
    const second = await correct(file, scope, "op-2");
    expect(second.json).toMatchObject({ allowed: true, used: 2, limit: 2, remaining: 0 });

    // A third fresh operation, as a helper or a new tool call would mint, gains nothing.
    const third = await correct(file, scope, "op-3");
    expect(third.code).toBe(1);
    expect(third.json).toMatchObject({ allowed: false, used: 2, limit: 2, remaining: 0 });
    expect(candidates(file).map((r) => r["operation"])).toEqual(["op-1", "op-2"]);

    // Asking again for an operation already counted is a replay: it spends nothing.
    const replay = await correct(file, scope, "op-2");
    expect(replay.code).toBe(0);
    expect(replay.json).toMatchObject({ allowed: true, used: 2, replayed: true });

    // A resume and other counter calls in between reset nothing.
    fs.appendFileSync(
      file,
      `${JSON.stringify({ type: "workflow-meta", workflow: "plan", at: "2026-11-01T00:05:00Z", resumed: true })}\n${JSON.stringify(done("plan", "plan-review", "2026-11-01T00:06:00Z"))}\n`,
    );
    expect((await derive(file, "plan-review", "next")).code).toBe(0);
    const afterResume = await correct(file, scope, "op-4");
    expect(afterResume.code).toBe(1);
    expect(afterResume.json).toMatchObject({ allowed: false, used: 2 });

    // Another scope has its own budget.
    const other = await correct(file, "ledgers-append:knowledge:append", "op-5");
    expect(other.json).toMatchObject({ allowed: true, used: 1, limit: 2 });

    // A route with a stricter limit of one never gains a second correction.
    const strict = "ledgers-append:decisions:append";
    expect((await correct(file, strict, "op-a", "--limit=1")).json).toMatchObject({
      allowed: true,
      used: 1,
      limit: 1,
      remaining: 0,
    });
    const denied = await correct(file, strict, "op-b", "--limit=1");
    expect(denied.code).toBe(1);
    expect(denied.json).toMatchObject({ allowed: false, used: 1, limit: 1 });
    // Asking again under yet another operation id still gains nothing.
    expect((await correct(file, strict, "op-c", "--limit=1")).code).toBe(1);

    // A limit of zero permits no correction at all.
    const none = await correct(file, "ledgers-append:roadmap:append", "op-z", "--limit=0");
    expect(none.code).toBe(1);
    expect(none.json).toMatchObject({ allowed: false, used: 0, limit: 0 });
  });

  it("refuses a reused correction candidate id with different rows", async () => {
    const file = log([started("plan", "2026-11-01T00:00:00Z")]);
    const scope = "ledgers-append:failures:append";
    const withRows = (operation: string, hash: string) =>
      correct(file, scope, operation, `--request-hash=${hash}`);

    // The first candidate under op-b is spent once.
    const first = await withRows("op-b", "hash-1");
    expect(first.code).toBe(0);
    expect(first.json).toMatchObject({ allowed: true, used: 1, limit: 2, remaining: 1 });

    // The same id with the same request is a free replay.
    const replay = await withRows("op-b", "hash-1");
    expect(replay.code).toBe(0);
    expect(replay.json).toMatchObject({ allowed: true, used: 1, replayed: true });

    // The same id carrying other rows is refused and writes nothing: it is no replay and no new spend.
    const changed = await withRows("op-b", "hash-2");
    expect(changed.code).toBe(1);
    expect(changed.json).toMatchObject({ allowed: false });
    expect(changed.json).not.toMatchObject({ replayed: true });
    expect(candidates(file)).toHaveLength(1);

    // Distinct requests under their own ids spend the budget, and the limit then holds.
    const second = await withRows("op-c", "hash-3");
    expect(second.json).toMatchObject({ allowed: true, used: 2, remaining: 0 });
    const final = await withRows("op-d", "hash-4");
    expect(final.code).toBe(1);
    expect(final.json).toMatchObject({ allowed: false, used: 2, limit: 2, remaining: 0 });
    expect(candidates(file)).toHaveLength(2);
  });
});

describe("bkit counters --since-clean retired from route and grant", () => {
  const file = () => log([started("build", "2026-10-01T00:00:00Z")]);

  it("route refuses --since-clean as an unknown flag", async () => {
    const r = await run(
      [
        "counters",
        "route",
        "--name=X",
        "--of=build-plan-verify-holistic:current",
        `--file=${file()}`,
        "--workflow=build",
        "--point=build.verify",
        "--since-clean",
      ],
      pkgDir({}),
    );
    expect(r.code).toBe(2);
    expect(r.out).toBe("");
    expect(r.err).toContain("unknown flag --since-clean");
  });

  it("grant refuses --since-clean as an unknown flag", async () => {
    const r = await run(
      [
        "counters",
        "grant",
        "--name=X",
        "--of=build-plan-verify-holistic:current",
        `--file=${file()}`,
        "--workflow=build",
        "--point=build.verify",
        "--since-clean",
      ],
      pkgDir({}),
    );
    expect(r.code).toBe(2);
    expect(r.out).toBe("");
    expect(r.err).toContain("unknown flag --since-clean");
  });
});

describe("bkit counters progress without strategy fields", () => {
  it("loop progress omits lastStrategy, nextStrategy, and finalSpent", async () => {
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
        failures: 5,
        parentSha: "a",
        group: 1,
      }),
      done("build", "build-plan-gaps-remediate", "2026-10-01T00:20:00Z", {
        strategy: "STANDARD",
        group: 1,
      }),
      done("build", "build-plan-verify", "2026-10-01T00:30:00Z", {
        failures: 2,
        parentSha: "b",
        group: 1,
      }),
    ]);

    const r = await run([
      "counters",
      "progress",
      `--file=${file}`,
      "--workflow=build",
      "--check=build-plan-verify",
      "--fix=build-plan-gaps-remediate",
      "--group=1",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      counts: "5 → 2",
      codeChanged: null,
      trend: "closing",
      recommend: "try-again",
    });
    expect(typeof r.json.trendLine).toBe("string");
    expect(r.json.trendLine.length).toBeGreaterThan(0);
    expect("lastStrategy" in r.json).toBe(false);
    expect("nextStrategy" in r.json).toBe(false);
    expect("finalSpent" in r.json).toBe(false);
  });

  it("loopProgress reports stuck when the latest round makes no source change after an earlier closing round", () => {
    const repo = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-stuck-latest-"));
    dirs.push(repo);
    const sh = (...a: string[]) =>
      spawnSync("git", a, {
        cwd: repo,
        encoding: "utf-8",
      }).stdout.trim();
    sh("init", "-q");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "r1");
    const sha1 = sh("rev-parse", "HEAD");
    fs.writeFileSync(path.join(repo, "src.ts"), "export const v = 1;\n");
    sh("add", "-A");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "r2-src");
    const sha2 = sh("rev-parse", "HEAD");
    const logs = path.join(repo, "docs", "plans", "202610", "logs", "1-x");
    fs.mkdirSync(logs, { recursive: true });
    fs.writeFileSync(path.join(logs, "note.md"), "blocked retry log only\n");
    sh("add", "-A");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "r3-log-only");
    const sha3 = sh("rev-parse", "HEAD");
    const file = path.join(logs, "status.jsonl");
    fs.writeFileSync(
      file,
      [
        started("build", "2026-10-01T00:00:00Z"),
        done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
          failures: 5,
          attempt: 1,
          parentSha: sha1,
          group: 1,
        }),
        done("build", "build-plan-verify", "2026-10-01T00:20:00Z", {
          failures: 2,
          attempt: 2,
          parentSha: sha2,
          group: 1,
        }),
        done("build", "build-plan-verify", "2026-10-01T00:30:00Z", {
          failures: 2,
          attempt: 3,
          parentSha: sha3,
          group: 1,
        }),
      ]
        .map((x) => JSON.stringify(x))
        .join("\n") + "\n",
    );

    const p = loopProgress(
      file,
      repo,
      "build",
      "build-plan-verify",
      "build-plan-gaps-remediate",
      1,
    );
    expect(p.counts).toBe("5 → 2 → 2");
    expect(p.codeChanged).toBe(false);
    expect(p.trend).toBe("stuck");
    expect(p.recommend).toBe("stop");
    expect(p.trendLine).toMatch(/no source code changed/i);
  });

  it("loopProgress rejects option-like and NUL-bearing parentSha values without invoking git", () => {
    const repo = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-sha-guard-"));
    dirs.push(repo);
    const sh = (...a: string[]) =>
      spawnSync("git", a, {
        cwd: repo,
        encoding: "utf-8",
      }).stdout.trim();
    sh("init", "-q");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "r1");
    const sha1 = sh("rev-parse", "HEAD");
    fs.writeFileSync(path.join(repo, "src.ts"), "export const v = 1;\n");
    sh("add", "-A");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "r2-src");
    const sha2 = sh("rev-parse", "HEAD");

    const logs = path.join(repo, "docs", "plans", "202610", "logs", "1-x");
    fs.mkdirSync(logs, { recursive: true });

    const writeLog = (name: string, rows: object[]) => {
      const file = path.join(logs, name);
      fs.writeFileSync(file, rows.map((x) => JSON.stringify(x)).join("\n") + "\n");
      return file;
    };

    // 1. Option-like first.parentSha must not reach git diff (e.g. --output=... truncates files)
    const sentinelFirst = path.join(repo, "sentinel-first.txt");
    fs.writeFileSync(sentinelFirst, "keep-first\n");
    const fileFirst = writeLog("status-first.jsonl", [
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
        failures: 5,
        attempt: 1,
        parentSha: `--output=${sentinelFirst}`,
        group: 1,
      }),
      done("build", "build-plan-verify", "2026-10-01T00:20:00Z", {
        failures: 2,
        attempt: 2,
        parentSha: sha2,
        group: 1,
      }),
    ]);
    const pFirst = loopProgress(
      fileFirst,
      repo,
      "build",
      "build-plan-verify",
      "build-plan-gaps-remediate",
      1,
    );
    expect(pFirst.codeChanged).toBeNull();
    expect(fs.readFileSync(sentinelFirst, "utf-8")).toBe("keep-first\n");

    // 2. Option-like prev.parentSha (3-round prev..last path) must not reach git diff
    const sentinelPrev = path.join(repo, "sentinel-prev.txt");
    fs.writeFileSync(sentinelPrev, "keep-prev\n");
    const filePrev = writeLog("status-prev.jsonl", [
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
        failures: 5,
        attempt: 1,
        parentSha: sha1,
        group: 1,
      }),
      done("build", "build-plan-verify", "2026-10-01T00:20:00Z", {
        failures: 3,
        attempt: 2,
        parentSha: `--output=${sentinelPrev}`,
        group: 1,
      }),
      done("build", "build-plan-verify", "2026-10-01T00:30:00Z", {
        failures: 2,
        attempt: 3,
        parentSha: sha2,
        group: 1,
      }),
    ]);
    const pPrev = loopProgress(
      filePrev,
      repo,
      "build",
      "build-plan-verify",
      "build-plan-gaps-remediate",
      1,
    );
    // The previous round holds the unusable parentSha, so git cannot tell.
    expect(pPrev.codeChanged).toBeNull();
    expect(pPrev.trend).toBe("closing");
    expect(fs.readFileSync(sentinelPrev, "utf-8")).toBe("keep-prev\n");

    // 3. NUL-bearing parentSha must return codeChanged: null without throwing TypeError
    const fileNul = writeLog("status-nul.jsonl", [
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
        failures: 5,
        attempt: 1,
        parentSha: `${sha1}\0bad`,
        group: 1,
      }),
      done("build", "build-plan-verify", "2026-10-01T00:20:00Z", {
        failures: 2,
        attempt: 2,
        parentSha: sha2,
        group: 1,
      }),
    ]);
    const pNul = loopProgress(
      fileNul,
      repo,
      "build",
      "build-plan-verify",
      "build-plan-gaps-remediate",
      1,
    );
    expect(pNul.codeChanged).toBeNull();

    // 4. Non-string parentSha in status.jsonl must return codeChanged: null without throwing
    const fileNonStr = writeLog("status-nonstr.jsonl", [
      started("build", "2026-10-01T00:00:00Z"),
      done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
        failures: 5,
        attempt: 1,
        parentSha: 1234567,
        group: 1,
      }),
      done("build", "build-plan-verify", "2026-10-01T00:20:00Z", {
        failures: 2,
        attempt: 2,
        parentSha: sha2,
        group: 1,
      }),
    ]);
    const pNonStr = loopProgress(
      fileNonStr,
      repo,
      "build",
      "build-plan-verify",
      "build-plan-gaps-remediate",
      1,
    );
    expect(pNonStr.codeChanged).toBeNull();
  });
});

describe("continuedByOwner — loop re-run rows", () => {
  it("a Try again with why rerun does not count as the owner continuing", () => {
    const pause = "build-decision-1-1.md";
    const rows = (answer: Record<string, unknown>) => [
      started("build", "2026-10-01T00:00:00Z"),
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:01:00Z",
        file: pause,
        loop: { title: "Verify", options: ["Try again", "Stop"], recommended: "Stop" },
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-10-01T00:02:00Z",
        file: pause,
        q: 1,
        answer: "Try again — the gate re-runs",
        ...answer,
      },
    ];
    expect(
      continuedByOwner(log(rows({ by: "owner", why: "rerun" })), "build", "build.verify"),
    ).toBe(false);
    expect(
      continuedByOwner(log(rows({ by: "manager", why: "rerun" })), "build", "build.verify"),
    ).toBe(false);
    expect(continuedByOwner(log(rows({ by: "owner" })), "build", "build.verify")).toBe(true);
  });
});

describe("continuedByOwner — build.challenge UNSETTLED", () => {
  const writeUnsettled = (rows: object[], question = "UNSETTLED") => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-unsettled-"));
    dirs.push(dir);
    fs.writeFileSync(
      path.join(dir, "build-decision-1-1.md"),
      `Question: ${question}\nFrom: summary\n`,
      "utf-8",
    );
    const file = path.join(dir, "status.jsonl");
    fs.writeFileSync(file, `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`, "utf-8");
    return file;
  };

  it("requires owner Try again on every UNSETTLED item, rejects manager/partial/missing-questions, and respects lastGrant", () => {
    const baseStart = started("build", "2026-10-01T00:00:00Z");
    const counts = {
      type: "decision-counts",
      workflow: "build",
      at: "2026-10-01T00:01:00Z",
      file: "build-decision-1-1.md",
      questions: 2,
    };
    const q1Owner = {
      type: "decision-answer",
      workflow: "build",
      at: "2026-10-01T00:02:00Z",
      file: "build-decision-1-1.md",
      q: 1,
      by: "owner",
      answer: "Try again",
    };
    const q2Owner = {
      type: "decision-answer",
      workflow: "build",
      at: "2026-10-01T00:02:01Z",
      file: "build-decision-1-1.md",
      q: 2,
      by: "owner",
      answer: "Try again",
    };

    // All items answered Try again by owner -> true.
    expect(
      continuedByOwner(
        writeUnsettled([baseStart, counts, q1Owner, q2Owner]),
        "build",
        "build.challenge",
      ),
    ).toBe(true);

    // Only Q1 Try again, Q2 Stop -> false (must not short-circuit on loop === undefined).
    expect(
      continuedByOwner(
        writeUnsettled([baseStart, counts, q1Owner, { ...q2Owner, answer: "Stop" }]),
        "build",
        "build.challenge",
      ),
    ).toBe(false);

    // Manager Try again -> false (D34: owner only).
    expect(
      continuedByOwner(
        writeUnsettled([
          baseStart,
          counts,
          { ...q1Owner, by: "manager" },
          { ...q2Owner, by: "manager" },
        ]),
        "build",
        "build.challenge",
      ),
    ).toBe(false);

    // Non-UNSETTLED pause -> false.
    expect(
      continuedByOwner(
        writeUnsettled([baseStart, counts, q1Owner, q2Owner], "CHALLENGE"),
        "build",
        "build.challenge",
      ),
    ).toBe(false);

    // Bare decision-counts row (no questions field) with 0 items in file -> false.
    expect(
      continuedByOwner(
        writeUnsettled([
          baseStart,
          {
            type: "decision-counts",
            workflow: "build",
            at: "2026-10-01T00:01:00Z",
            file: "build-decision-1-1.md",
          },
          q1Owner,
        ]),
        "build",
        "build.challenge",
      ),
    ).toBe(false);

    // Invalid non-integer questions count -> false.
    expect(
      continuedByOwner(
        writeUnsettled([
          baseStart,
          {
            type: "decision-counts",
            workflow: "build",
            at: "2026-10-01T00:01:00Z",
            file: "build-decision-1-1.md",
            questions: "bad",
          },
          q1Owner,
        ]),
        "build",
        "build.challenge",
      ),
    ).toBe(false);

    // Already granted after that UNSETTLED pause -> false (respects lastGrant).
    expect(
      continuedByOwner(
        writeUnsettled([
          baseStart,
          counts,
          q1Owner,
          q2Owner,
          {
            type: "allowance-granted",
            workflow: "build",
            at: "2026-10-01T00:03:00Z",
            point: "build.challenge",
          },
        ]),
        "build",
        "build.challenge",
      ),
    ).toBe(false);
  });

  it("continuedByOwner ignores non-UNSETTLED pauses whose body quotes Question: UNSETTLED", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-quoted-unsettled-"));
    dirs.push(dir);
    fs.writeFileSync(
      path.join(dir, "build-decision-1-1.md"),
      [
        "Question: VERIFY_GAPS",
        "From: verify",
        "Group: 1",
        "",
        "**Q1 — Verify loop:** Should we run verify again? The log mentions:",
        "Question: UNSETTLED",
        "A) Try again — run verify again",
        "B) Decide — settle the items below",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
      "utf-8",
    );
    const statusFile = path.join(dir, "status.jsonl");
    const rows = [
      started("build", "2026-10-01T00:00:00Z"),
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:01:00Z",
        file: "build-decision-1-1.md",
        questions: 1,
        loop: { title: "Verify loop", attempt: 2, max: 2 },
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-10-01T00:02:00Z",
        file: "build-decision-1-1.md",
        q: 1,
        by: "owner",
        answer: "Try again — run verify again",
      },
    ];
    fs.writeFileSync(statusFile, `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`, "utf-8");

    expect(continuedByOwner(statusFile, "build", "build.challenge")).toBe(false);
  });

  it("continuedByOwner reads decisionHeader Question for UNSETTLED and ignores Question UNSETTLED prose in other pauses", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-unsettled-header-"));
    dirs.push(dir);

    // Owner-approved UNSETTLED pause with non-contiguous question numbers (Q2, Q4).
    fs.writeFileSync(
      path.join(dir, "build-decision-1-1.md"),
      [
        "Question: UNSETTLED",
        "From: build-challenge",
        "",
        "**Q2 — First unsettled item:** Still unsettled after round 2.",
        "A) Try again — grant one more challenge round",
        "B) Stop — stop the build here",
        "",
        "**Q4 — Second unsettled item:** Also unsettled after round 2.",
        "A) Try again — grant one more challenge round",
        "B) Stop — stop the build here",
        "",
      ].join("\n"),
      "utf-8",
    );

    // Later CHALLENGE pause whose body quotes `Question: UNSETTLED` on its own line.
    fs.writeFileSync(
      path.join(dir, "build-decision-2-1.md"),
      [
        "Question: CHALLENGE",
        "From: challenge",
        "",
        "**Q1 — Quoted unsettled header:** The reviewer noted:",
        "Question: UNSETTLED",
        "A) Accept — record as accepted",
        "B) Fix now — add a fix task",
        "",
      ].join("\n"),
      "utf-8",
    );

    const statusFile = path.join(dir, "status.jsonl");
    const writeRows = (rows: Array<Record<string, unknown>>) => {
      fs.writeFileSync(statusFile, `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`, "utf-8");
      return statusFile;
    };

    const baseRows: Array<Record<string, unknown>> = [
      started("build", "2026-10-01T00:00:00Z"),
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:01:00Z",
        file: "build-decision-1-1.md",
        questions: 2,
      },
    ];

    // Answering contiguous Q1/Q2 instead of the parsed Q2/Q4 must NOT satisfy the pause.
    expect(
      continuedByOwner(
        writeRows([
          ...baseRows,
          {
            type: "decision-answer",
            workflow: "build",
            at: "2026-10-01T00:02:00Z",
            file: "build-decision-1-1.md",
            q: 1,
            by: "owner",
            answer: "Try again — grant one more challenge round",
          },
          {
            type: "decision-answer",
            workflow: "build",
            at: "2026-10-01T00:02:01Z",
            file: "build-decision-1-1.md",
            q: 2,
            by: "owner",
            answer: "Try again — grant one more challenge round",
          },
        ]),
        "build",
        "build.challenge",
      ),
    ).toBe(false);

    // Answering parsed Q2 and Q4 as owner, followed by a later CHALLENGE pause quoting
    // `Question: UNSETTLED` in its body, must still recognize the UNSETTLED approval.
    expect(
      continuedByOwner(
        writeRows([
          ...baseRows,
          {
            type: "decision-answer",
            workflow: "build",
            at: "2026-10-01T00:02:00Z",
            file: "build-decision-1-1.md",
            q: 2,
            by: "owner",
            answer: "Try again — grant one more challenge round",
          },
          {
            type: "decision-answer",
            workflow: "build",
            at: "2026-10-01T00:02:01Z",
            file: "build-decision-1-1.md",
            q: 4,
            by: "owner",
            answer: "Try again — grant one more challenge round",
          },
          {
            type: "decision-counts",
            workflow: "build",
            at: "2026-10-01T00:03:00Z",
            file: "build-decision-2-1.md",
            questions: 1,
          },
        ]),
        "build",
        "build.challenge",
      ),
    ).toBe(true);
  });
});

describe("bkit counters escalate and escalate grant", () => {
  const managerFix = (
    workflow: string,
    at: string,
    episode: string | undefined,
    commit = "abc1234",
  ): Record<string, unknown> => ({
    type: "directed-fix",
    workflow,
    at,
    by: "manager",
    words: "unstick worker",
    ...(episode === undefined ? {} : { episode }),
    step: "build-plan-verify",
    attempt: 2,
    why: "test fix",
    commit,
    files: ["src/a.ts"],
    fix: "fixed issue",
    resume: "build-plan-verify attempt 3",
    effortBefore: "medium",
    effortAfter: "high",
    modelBefore: "claude-sonnet-5-5",
    modelAfter: "claude-sonnet-5-5",
    redTest: "src/a.test.ts",
  });

  const ownerFix = (workflow: string, at: string, episode: string): Record<string, unknown> => ({
    type: "directed-fix",
    workflow,
    at,
    by: "owner",
    via: "direct",
    words: "owner fix",
    episode,
    step: "build-plan-verify",
    attempt: 1,
    why: "owner fix",
    commit: "own1234",
    files: ["src/a.ts"],
    fix: "owner fixed",
    resume: "build-plan-verify attempt 2",
  });

  const escalate = (file: string, workflow: string, cwd: string) =>
    run(["counters", "escalate", `--file=${file}`, `--workflow=${workflow}`], cwd);

  it("counters escalate exits 0 while distinct manager episodes remain under maxEscalate", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 2 } } } });
    const file = log([
      started("build", "2026-12-08T10:00:00Z"),
      ownerFix("build", "2026-12-08T10:01:00Z", "owner-ep-1"),
      managerFix("build", "2026-12-08T10:02:00Z", "ep-1", "aaa1111"),
      managerFix("build", "2026-12-08T10:03:00Z", "ep-1", "bbb2222"),
    ]);
    const r = await escalate(file, "build", cwd);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      allowed: true,
      used: 1,
      max: 2,
      remaining: 1,
    });
  });

  it("counters escalate scopes episodes by active run, prefers frozen limits over later package.json edits, and exits 3 on missing episode", async () => {
    // Later package.json edit sets maxEscalate: 1, but frozen limit in workflow-started is 3.
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: false, maxEscalate: 1 } } } });
    const file = log([
      started("build", "2026-12-08T09:00:00Z"),
      managerFix("build", "2026-12-08T09:01:00Z", "old-ep-1"),
      managerFix("build", "2026-12-08T09:02:00Z", "old-ep-2"),
      finished("build", "2026-12-08T09:05:00Z"),
      {
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-08T10:00:00Z",
        limits: { "build.escalate": { ask: true, maxEscalate: 3, max: 3 } },
      },
      managerFix("debug", "2026-12-08T10:01:00Z", "other-wf-ep"),
      managerFix("build", "2026-12-08T10:02:00Z", "active-ep-1"),
    ]);
    const r = await escalate(file, "build", cwd);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      allowed: true,
      used: 1,
      max: 3,
      remaining: 2,
      limitsFrom: "run",
    });

    const badFile = log([
      started("build", "2026-12-08T10:00:00Z"),
      managerFix("build", "2026-12-08T10:01:00Z", undefined),
    ]);
    const bad = await escalate(badFile, "build", cwd);
    expect(bad.code).toBe(3);
  });

  it("counters escalate exits 1 at cap with ask-owner question and grantCommand when ask is true", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 2 } } } });
    const file = log([
      started("build", "2026-12-08T10:00:00Z"),
      managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
      managerFix("build", "2026-12-08T10:02:00Z", "ep-2"),
    ]);
    const r = await escalate(file, "build", cwd);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({
      allowed: false,
      used: 2,
      max: 2,
      remaining: 0,
      route: "ask-owner",
    });
    expect(typeof r.json.question).toBe("string");
    expect(r.json.question.length).toBeGreaterThan(0);
    expect(typeof r.json.grantCommand).toBe("string");
    expect(r.json.grantCommand).toContain("counters grant");
    expect(r.json.grantCommand).toContain("--point=build.escalate");
  });

  it("counters escalate exits 1 with route fail when ask is false or headless", async () => {
    const offCwd = pkgDir({ workflows: { build: { escalate: { ask: false, maxEscalate: 1 } } } });
    const file = log([
      started("build", "2026-12-08T10:00:00Z"),
      managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
    ]);
    const off = await escalate(file, "build", offCwd);
    expect(off.code).toBe(1);
    expect(off.json).toMatchObject({ allowed: false, route: "fail", ask: false });

    const onCwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
    vi.stubEnv("BKIT_RUNTIME", "GITHUB_ACTION");
    try {
      const headless = await escalate(file, "build", onCwd);
      expect(headless.code).toBe(1);
      expect(headless.json).toMatchObject({ allowed: false, route: "fail", ask: false });
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("counters escalate exits 5 loudly when maxEscalate setting is missing from package.json", async () => {
    const cwd = pkgDir({ workflows: {} });
    const file = log([started("build", "2026-12-08T10:00:00Z")]);
    const r = await escalate(file, "build", cwd);
    expect(r.code).toBe(5);
    expect(r.err).toContain("bkit.workflows.build.escalate");
  });

  it("counters escalate at the cap names the escalate owner-pause and owner-answer rows the grant needs", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
    const file = log([
      started("build", "2026-12-08T10:00:00Z"),
      managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
    ]);
    const atCap = await escalate(file, "build", cwd);
    expect(atCap.json).toMatchObject({ allowed: false, route: "ask-owner" });

    // The manager recorded the wait with another reason, so the grant is refused.
    fs.appendFileSync(
      file,
      `${JSON.stringify({ type: "owner-pause", workflow: "build", at: "2026-12-08T10:02:00Z", reason: "decision" })}\n` +
        `${JSON.stringify({ type: "owner-answer", workflow: "build", at: "2026-12-08T10:03:00Z", by: "owner" })}\n`,
    );
    const refused = await run(
      [
        "counters",
        "grant",
        "--name=ESCALATE",
        "--value=1",
        `--file=${file}`,
        "--workflow=build",
        "--point=build.escalate",
      ],
      cwd,
    );
    expect(refused.json).toMatchObject({ granted: false, reason: "owner-answer-required" });

    for (const told of [atCap.out + atCap.err, refused.out + refused.err]) {
      expect(told).toMatch(/owner-pause\b/);
      expect(told).toMatch(/reason=escalate\b/);
      // `owner-answer-required` is the refusal code, not the row's name.
      expect(told).toMatch(/owner-answer(?!-required)/);
      expect(told).toMatch(/by=owner\b/);
    }
  });

  const grantBuildEscalate = (file: string, cwd: string) =>
    run(
      [
        "counters",
        "grant",
        "--name=ESCALATE",
        "--value=1",
        `--file=${file}`,
        "--workflow=build",
        "--point=build.escalate",
      ],
      cwd,
    );

  /** A build at its unstick cap of 1 whose owner allowed another attempt on the recorded rows. */
  const ownerAllowedAtCap = () =>
    log([
      started("build", "2026-12-08T10:00:00Z"),
      managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:02:00Z", reason: "escalate" },
      { type: "owner-answer", workflow: "build", at: "2026-12-08T10:03:00Z", by: "owner" },
    ]);

  it("a repeated escalate grant does not tell the agent to ask the owner again", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
    const file = ownerAllowedAtCap();
    const first = await grantBuildEscalate(file, cwd);
    expect(first.code, first.err).toBe(0);

    const repeat = await grantBuildEscalate(file, cwd);
    expect(repeat.code).toBe(1);
    expect(repeat.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
    expect(repeat.err).not.toMatch(/owner-pause\b/);
    expect(repeat.err).not.toMatch(/owner-answer(?!-required)/);
    expect(repeat.err).toMatch(/allowance\b.*\bin place\b/);
  });

  it("a headless escalate grant refusal names no rows to record", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
    const file = ownerAllowedAtCap();
    vi.stubEnv("BKIT_RUNTIME", "GITHUB_ACTION");
    try {
      const refused = await grantBuildEscalate(file, cwd);
      expect(refused.code).toBe(1);
      expect(refused.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
      expect(refused.err).not.toMatch(/owner-pause\b/);
      expect(refused.err).not.toMatch(/owner-answer(?!-required)/);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("counters escalate and a refused escalate grant name the stop route beside the grant", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
    const file = log([
      started("build", "2026-12-08T10:00:00Z"),
      managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
    ]);
    const atCap = await escalate(file, "build", cwd);
    expect(atCap.code).toBe(1);
    expect(atCap.json).toMatchObject({ allowed: false, route: "ask-owner" });
    const refused = await grantBuildEscalate(file, cwd);
    expect(refused.code).toBe(1);
    expect(refused.json).toMatchObject({ granted: false, reason: "owner-answer-required" });

    // The logged text only: the JSON on stdout is the question, not the instruction.
    for (const told of [atCap.err, refused.err]) {
      expect(told).toContain("bkit workflows fail");
      expect(told).toContain("--escalate-declined");
      expect(told).toMatch(/\bgrant/);
      expect(told).toMatch(/owner-pause\b.*reason=escalate\b/s);
      expect(told).toMatch(/owner-answer(?!-required).*by=owner\b/s);
    }
  });

  it("counters grant for escalate enforces owner-only escalate pause order on build and non-build workflows and raises maxEscalate 0 by 1", async () => {
    const cwd = pkgDir({
      workflows: {
        build: { escalate: { ask: false, maxEscalate: 0 } },
        plan: { escalate: { ask: true, maxEscalate: 1 } },
      },
    });
    const grantEscalate = (file: string, workflow: string, value: number) =>
      run(
        [
          "counters",
          "grant",
          "--name=ESCALATE",
          `--value=${value}`,
          `--file=${file}`,
          `--workflow=${workflow}`,
          `--point=${workflow}.escalate`,
        ],
        cwd,
      );

    // Build workflow with maxEscalate: 0 and ask: false — refuses without owner pause/answer,
    // refuses by: manager, refuses non-escalate pause, succeeds with owner-answer after escalate pause,
    // raises cap from 0 to 1, and refuses replay without a fresh pause/answer.
    const buildFile = log([started("build", "2026-12-08T10:00:00Z")]);
    expect((await grantEscalate(buildFile, "build", 0)).code).toBe(1);

    // Non-escalate pause + owner answer must be refused.
    fs.appendFileSync(
      buildFile,
      `${JSON.stringify({ type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "other" })}\n` +
        `${JSON.stringify({ type: "owner-answer", workflow: "build", at: "2026-12-08T10:02:00Z", by: "owner", answer: "Grant" })}\n`,
    );
    expect((await grantEscalate(buildFile, "build", 0)).code).toBe(1);

    // Escalate pause + manager answer must be refused.
    fs.appendFileSync(
      buildFile,
      `${JSON.stringify({ type: "owner-pause", workflow: "build", at: "2026-12-08T10:03:00Z", reason: "escalate" })}\n` +
        `${JSON.stringify({ type: "owner-answer", workflow: "build", at: "2026-12-08T10:04:00Z", by: "manager", answer: "Grant" })}\n`,
    );
    expect((await grantEscalate(buildFile, "build", 0)).code).toBe(1);

    // Escalate pause + owner answer succeeds and raises maxEscalate: 0 by 1.
    fs.appendFileSync(
      buildFile,
      `${JSON.stringify({ type: "owner-answer", workflow: "build", at: "2026-12-08T10:05:00Z", by: "owner", answer: "Grant" })}\n`,
    );
    const grantedBuild = await grantEscalate(buildFile, "build", 0);
    expect(grantedBuild.code).toBe(0);
    expect(grantedBuild.json).toMatchObject({ granted: true, max: 1, grants: 1 });

    // Replaying grant after the allowance-granted row without a new owner-answer must be refused.
    expect((await grantEscalate(buildFile, "build", 1)).code).toBe(1);

    // Non-build workflow (plan.escalate) also enforces owner-only pause/answer order.
    const planFile = log([
      started("plan", "2026-12-08T10:00:00Z"),
      managerFix("plan", "2026-12-08T10:01:00Z", "ep-1"),
      { type: "owner-pause", workflow: "plan", at: "2026-12-08T10:02:00Z", reason: "escalate" },
      {
        type: "owner-answer",
        workflow: "plan",
        at: "2026-12-08T10:03:00Z",
        by: "owner",
        answer: "Grant",
      },
    ]);
    const grantedPlan = await grantEscalate(planFile, "plan", 1);
    expect(grantedPlan.code).toBe(0);
    expect(grantedPlan.json).toMatchObject({ granted: true, max: 2, grants: 1 });
  });

  it("counters grant for escalate rejects non-escalate pause answers after a prior grant or intervening pause and honors timestamp order", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
    const grantEscalate = (file: string, value: number) =>
      run(
        [
          "counters",
          "grant",
          "--name=ESCALATE",
          `--value=${value}`,
          `--file=${file}`,
          "--workflow=build",
          "--point=build.escalate",
        ],
        cwd,
      );

    // 1) A non-escalate decision pause + owner answer after an earlier escalate grant must be refused.
    const postGrantFile = log([
      started("build", "2026-12-08T10:00:00Z"),
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:02:00Z",
        by: "owner",
        answer: "Grant",
      },
      {
        type: "allowance-granted",
        workflow: "build",
        at: "2026-12-08T10:03:00Z",
        point: "build.escalate",
        value: 1,
      },
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:04:00Z", reason: "decision" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:05:00Z",
        by: "owner",
        answer: "A",
      },
    ]);
    const postGrant = await grantEscalate(postGrantFile, 2);
    expect(postGrant.code).toBe(1);
    expect(postGrant.json).toMatchObject({ granted: false, reason: "owner-answer-required" });

    // 2) An intervening non-escalate decision pause between an unanswered escalate pause and the owner answer must be refused.
    const interveningFile = log([
      started("build", "2026-12-08T10:00:00Z"),
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:02:00Z", reason: "decision" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:03:00Z",
        by: "owner",
        answer: "A",
      },
    ]);
    const intervening = await grantEscalate(interveningFile, 1);
    expect(intervening.code).toBe(1);
    expect(intervening.json).toMatchObject({ granted: false, reason: "owner-answer-required" });

    // 3) Under merge=union, an older owner-answer placed after a newer escalate owner-pause in file order must be refused.
    const outOfOrderFile = log([
      started("build", "2026-12-08T10:00:00Z"),
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:05:00Z", reason: "escalate" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:02:00Z",
        by: "owner",
        answer: "Grant",
      },
    ]);
    const outOfOrder = await grantEscalate(outOfOrderFile, 1);
    expect(outOfOrder.code).toBe(1);
    expect(outOfOrder.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
  });

  it("counters escalate counts manager directed-fix rows appended via bkit status row with numeric episode", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 3 } } } });
    const file = log([
      started("build", "2026-12-08T10:00:00Z"),
      {
        ...managerFix("build", "2026-12-08T10:01:00Z", "placeholder"),
        episode: 2,
        commit: 1234567,
      },
    ]);
    const added = await run(
      [
        "status",
        "row",
        `--file=${file}`,
        "--workflow=build",
        "--type=directed-fix",
        "--field=by=manager",
        "--field=words=unstick worker",
        "--field=episode=1",
        "--field=step=build-plan-verify",
        "--field=attempt=2",
        "--field=why=test fix",
        "--field=commit=7654321",
        '--field=files=["src/a.ts"]',
        "--field=fix=fixed issue",
        "--field=resume=build-plan-verify attempt 3",
        "--field=effortBefore=medium",
        "--field=effortAfter=high",
        "--field=modelBefore=claude-sonnet-5-5",
        "--field=modelAfter=claude-sonnet-5-5",
        "--field=redTest=src/a.test.ts",
      ],
      cwd,
    );
    expect(added.code).toBe(0);

    const r = await escalate(file, "build", cwd);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      allowed: true,
      used: 2,
      max: 3,
      remaining: 1,
    });
  });

  it("counters grant for escalate refuses non-escalate owner-pause answers after a prior escalate pause or grant", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
    const grantEscalate = (file: string, value: number) =>
      run(
        [
          "counters",
          "grant",
          "--name=ESCALATE",
          `--value=${value}`,
          `--file=${file}`,
          "--workflow=build",
          "--point=build.escalate",
        ],
        cwd,
      );

    // Every routine non-escalate pause reason after a prior escalate grant must be refused.
    for (const reason of ["decision", "loop", "grill", "draft", "assumed", "merge"]) {
      const postGrantFile = log([
        started("build", "2026-12-08T10:00:00Z"),
        { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
        {
          type: "owner-answer",
          workflow: "build",
          at: "2026-12-08T10:02:00Z",
          by: "owner",
          answer: "Grant",
        },
        {
          type: "allowance-granted",
          workflow: "build",
          at: "2026-12-08T10:03:00Z",
          point: "build.escalate",
          value: 1,
        },
        { type: "owner-pause", workflow: "build", at: "2026-12-08T10:04:00Z", reason },
        { type: "owner-answer", workflow: "build", at: "2026-12-08T10:05:00Z", answer: "A" },
      ]);
      const refused = await grantEscalate(postGrantFile, 2);
      expect(refused.code, reason).toBe(1);
      expect(refused.json, reason).toMatchObject({
        granted: false,
        reason: "owner-answer-required",
      });
    }

    // An intervening non-escalate pause before any grant also invalidates an earlier escalate pause.
    const preGrantFile = log([
      started("build", "2026-12-08T10:00:00Z"),
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:02:00Z", reason: "loop" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:03:00Z",
        by: "owner",
        answer: "Continue",
      },
    ]);
    const preGrant = await grantEscalate(preGrantFile, 1);
    expect(preGrant.code).toBe(1);
    expect(preGrant.json).toMatchObject({ granted: false, reason: "owner-answer-required" });

    // A fresh escalate pause strictly after a prior grant followed by an owner answer still succeeds.
    const freshEscalateFile = log([
      started("build", "2026-12-08T10:00:00Z"),
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:02:00Z",
        by: "owner",
        answer: "Grant",
      },
      {
        type: "allowance-granted",
        workflow: "build",
        at: "2026-12-08T10:03:00Z",
        point: "build.escalate",
        value: 1,
      },
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:04:00Z", reason: "escalate" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:05:00Z",
        by: "owner",
        answer: "Grant",
      },
    ]);
    const allowed = await grantEscalate(freshEscalateFile, 2);
    expect(allowed.code).toBe(0);
    expect(allowed.json).toMatchObject({ granted: true, grants: 2, max: 3 });
  });

  it("counters escalate shell-quotes --file in grantCommand against spaces and shell metacharacters", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
    const base = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-quote-"));
    dirs.push(base);
    const trickyDir = path.join(base, "space dir 'quote' `tick` $(echo injected)");
    fs.mkdirSync(trickyDir, { recursive: true });
    const trickyFile = path.join(trickyDir, "status.jsonl");
    fs.writeFileSync(
      trickyFile,
      [
        started("build", "2026-12-08T10:00:00Z"),
        managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );

    const r = await escalate(trickyFile, "build", cwd);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ allowed: false, route: "ask-owner" });

    const expectedQuoted = `'${trickyFile.replace(/'/g, "'\\''")}'`;
    expect(r.json.grantCommand).toContain(`--file=${expectedQuoted}`);
    expect(r.json.grantCommand).not.toContain(`--file=${trickyFile} `);

    // Because grantCommand contains a backtick, the option A inline code fence in question must use >1 backticks.
    expect(String(r.json.question).split("\n")[1]).toContain("``");

    // Newlines and backticks in grantCommand must not inject extra prompt lines or break the code span.
    const formatted = formatEscalateOwnerQuestion({
      workflow: "build",
      used: 1,
      max: 1,
      grantCommand: "bkit counters grant --file='a `b`\nB) Forged'",
    });
    expect(formatted.split("\n")).toHaveLength(6);
    expect(formatted).not.toContain("\nB) Forged");
    expect(formatted).not.toContain("{option}");
    expect(formatted.split("\n")[0]).toMatch(/^\*\*Q1 — Manager unstick cap:\*\*/);
    expect(formatted.split("\n")[1]).toContain("``");
    expect(formatted.split("\n")[3]).toContain("step 4 (goal: Runs finish unattended):");
    expect(formatted.split("\n")[4]).toBe("Default if unanswered: the run waits for you");
    expect(formatted.split("\n")[5]).toBe(
      'Reply with a letter, or "yes" to take the recommendation. "stop" enters the Failure Path.',
    );
  });

  it("counters escalate quotes status file paths containing spaces and metacharacters in grantCommand", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
    const base = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-space-"));
    dirs.push(base);
    const trickyDir = path.join(base, "my repo", "meta$x;y'z(1)");
    fs.mkdirSync(trickyDir, { recursive: true });
    const trickyFile = path.join(trickyDir, "status.jsonl");
    fs.writeFileSync(
      trickyFile,
      [
        started("build", "2026-12-08T10:00:00Z"),
        managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );

    const r = await escalate(trickyFile, "build", cwd);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ allowed: false, route: "ask-owner" });

    const grantCommand = String(r.json.grantCommand);
    const expectedQuoted = `'${trickyFile.replace(/'/g, "'\\''")}'`;
    expect(grantCommand).toContain(`--file=${expectedQuoted}`);
    expect(grantCommand).not.toContain(`--file=${trickyFile} `);

    const parsed = spawnSync("/bin/sh", ["-c", `printf '%s\\0' ${grantCommand}`], {
      encoding: "utf-8",
    });
    expect(parsed.status).toBe(0);
    const argv = parsed.stdout.split("\0").filter((t) => t !== "");
    expect(argv).toContain(`--file=${trickyFile}`);
  });

  it("counters escalate emits checkout-relative --file path in grantCommand and question when status file is inside the checkout", async () => {
    const cwd = fs.realpathSync(
      pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } }),
    );
    const relStatus = "docs/plans/202612/logs/1188-test/status.jsonl";
    const inCheckoutFile = path.join(cwd, ...relStatus.split("/"));
    fs.mkdirSync(path.dirname(inCheckoutFile), { recursive: true });
    fs.writeFileSync(
      inCheckoutFile,
      [
        started("build", "2026-12-08T10:00:00Z"),
        managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );

    const inside = await escalate(inCheckoutFile, "build", cwd);
    expect(inside.code).toBe(1);
    expect(inside.json).toMatchObject({ allowed: false, route: "ask-owner" });
    const insideGrant = String(inside.json.grantCommand);
    const insideQuestion = String(inside.json.question);
    expect(insideGrant).toContain(`--file='${relStatus}'`);
    expect(insideGrant).not.toContain(cwd);
    expect(insideQuestion).toContain(relStatus);
    expect(insideQuestion).not.toContain(cwd);

    // Status file outside the checkout falls back to the provided path (still single-quoted).
    const outsideFile = log([
      started("build", "2026-12-08T10:00:00Z"),
      managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
    ]);
    const outside = await escalate(outsideFile, "build", cwd);
    expect(outside.code).toBe(1);
    expect(String(outside.json.grantCommand)).toContain(
      `--file='${outsideFile.replace(/'/g, "'\\''")}'`,
    );
  });

  it("counters escalate emits a cwd-relative --file path in grantCommand that succeeds when run from a checkout subdirectory", async () => {
    const root = fs.realpathSync(
      pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } }),
    );
    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root }).status).toBe(0);
    const relStatus = "docs/plans/202612/logs/1188-subdir/status.jsonl";
    const statusFile = path.join(root, ...relStatus.split("/"));
    fs.mkdirSync(path.dirname(statusFile), { recursive: true });
    fs.writeFileSync(
      statusFile,
      [
        started("build", "2026-12-08T10:00:00Z"),
        managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
        { type: "owner-pause", workflow: "build", at: "2026-12-08T10:02:00Z", reason: "escalate" },
        {
          type: "owner-answer",
          workflow: "build",
          at: "2026-12-08T10:03:00Z",
          by: "owner",
          answer: "Grant",
        },
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );

    const sub = path.join(root, "packages");
    fs.mkdirSync(sub, { recursive: true });

    const r = await escalate(statusFile, "build", sub);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ allowed: false, route: "ask-owner" });

    const grantCommand = String(r.json.grantCommand);
    expect(grantCommand).toContain(`--file='../${relStatus}'`);
    expect(grantCommand).not.toContain(root);

    const parsed = spawnSync("/bin/sh", ["-c", `printf '%s\\0' ${grantCommand}`], {
      encoding: "utf-8",
    });
    expect(parsed.status).toBe(0);
    const argv = parsed.stdout.split("\0").filter((t) => t !== "");
    expect(argv[0]).toBe("bkit");
    const granted = await run(argv.slice(1), sub);
    expect(granted.code, granted.err).toBe(0);
    expect(granted.json).toMatchObject({ granted: true, grants: 1, max: 2 });
  });

  it("counters grant for escalate rejects out-of-order owner-answer even when a row without at sits between pause and answer", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
    const file = log([
      started("build", "2026-12-08T10:00:00Z"),
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:05:00Z", reason: "escalate" },
      { type: "note", workflow: "build" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:02:00Z",
        by: "owner",
        answer: "Grant",
      },
    ]);

    const r = await run(
      [
        "counters",
        "grant",
        "--name=ESCALATE",
        "--value=1",
        `--file=${file}`,
        "--workflow=build",
        "--point=build.escalate",
      ],
      cwd,
    );
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
  });

  it("counters grant for escalate refuses a stale escalate owner-answer once a later non-escalate owner-pause has occurred", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });

    const managerAnsweredLater = log([
      started("build", "2026-12-08T10:00:00Z"),
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:02:00Z",
        by: "owner",
        answer: "Grant",
      },
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:03:00Z", reason: "decision" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:04:00Z",
        by: "manager",
        answer: "Proceed",
      },
    ]);
    const r1 = await run(
      [
        "counters",
        "grant",
        "--name=ESCALATE",
        "--value=1",
        `--file=${managerAnsweredLater}`,
        "--workflow=build",
        "--point=build.escalate",
      ],
      cwd,
    );
    expect(r1.code).toBe(1);
    expect(r1.json).toMatchObject({ granted: false, reason: "owner-answer-required" });

    const unansweredLater = log([
      started("build", "2026-12-08T10:00:00Z"),
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:02:00Z",
        by: "owner",
        answer: "Grant",
      },
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:03:00Z", reason: "decision" },
    ]);
    const r2 = await run(
      [
        "counters",
        "grant",
        "--name=ESCALATE",
        "--value=1",
        `--file=${unansweredLater}`,
        "--workflow=build",
        "--point=build.escalate",
      ],
      cwd,
    );
    expect(r2.code).toBe(1);
    expect(r2.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
  });

  it("counters escalate keeps --file relative without leaking checkout root across linked worktrees", async () => {
    const mainRoot = fs.realpathSync(
      pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } }),
    );
    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: mainRoot }).status).toBe(0);
    expect(
      spawnSync("git", ["config", "user.email", "test@example.com"], { cwd: mainRoot }).status,
    ).toBe(0);
    expect(spawnSync("git", ["config", "user.name", "Test"], { cwd: mainRoot }).status).toBe(0);
    expect(spawnSync("git", ["add", "package.json"], { cwd: mainRoot }).status).toBe(0);
    expect(spawnSync("git", ["commit", "-qm", "init"], { cwd: mainRoot }).status).toBe(0);

    const wt = path.join(mainRoot, ".worktrees", "1188-wt");
    expect(
      spawnSync("git", ["worktree", "add", "-q", wt, "-b", "feat/1188-wt"], { cwd: mainRoot })
        .status,
    ).toBe(0);

    const relStatus = "docs/plans/202612/logs/1188-wt/status.jsonl";
    const mainStatus = path.join(mainRoot, ...relStatus.split("/"));
    fs.mkdirSync(path.dirname(mainStatus), { recursive: true });
    fs.writeFileSync(
      mainStatus,
      [
        started("build", "2026-12-08T10:00:00Z"),
        managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
        { type: "owner-pause", workflow: "build", at: "2026-12-08T10:02:00Z", reason: "escalate" },
        {
          type: "owner-answer",
          workflow: "build",
          at: "2026-12-08T10:03:00Z",
          by: "owner",
          answer: "Grant",
        },
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );

    const r = await escalate(mainStatus, "build", wt);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ allowed: false, route: "ask-owner" });

    const grantCommand = String(r.json.grantCommand);
    const question = String(r.json.question);
    expect(grantCommand).toContain(`--file='../../${relStatus}'`);
    expect(grantCommand).not.toContain(mainRoot);
    expect(grantCommand).not.toContain(path.basename(mainRoot));
    expect(question).not.toContain(mainRoot);
    expect(question).not.toContain(path.basename(mainRoot));

    const parsed = spawnSync("/bin/sh", ["-c", `printf '%s\\0' ${grantCommand}`], {
      encoding: "utf-8",
    });
    expect(parsed.status).toBe(0);
    const argv = parsed.stdout.split("\0").filter((t) => t !== "");
    expect(argv[0]).toBe("bkit");
    const granted = await run(argv.slice(1), wt);
    expect(granted.code, granted.err).toBe(0);
    expect(granted.json).toMatchObject({ granted: true, grants: 1, max: 2 });
  });

  it("counters grant for escalate rejects grants after workflow-failed or after a later non-escalate owner-pause", async () => {
    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });

    const afterFailed = log([
      started("build", "2026-12-08T10:00:00Z"),
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:02:00Z",
        by: "owner",
        answer: "Stop",
      },
      { type: "workflow-failed", workflow: "build", at: "2026-12-08T10:03:00Z" },
    ]);
    const rFailed = await run(
      [
        "counters",
        "grant",
        "--name=ESCALATE",
        "--value=1",
        `--file=${afterFailed}`,
        "--workflow=build",
        "--point=build.escalate",
      ],
      cwd,
    );
    expect(rFailed.code).toBe(1);
    expect(rFailed.json).toMatchObject({ granted: false, reason: "owner-answer-required" });

    const afterDone = log([
      started("build", "2026-12-08T10:00:00Z"),
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:02:00Z",
        by: "owner",
        answer: "Grant",
      },
      { type: "workflow-done", workflow: "build", at: "2026-12-08T10:03:00Z" },
    ]);
    const rDone = await run(
      [
        "counters",
        "grant",
        "--name=ESCALATE",
        "--value=1",
        `--file=${afterDone}`,
        "--workflow=build",
        "--point=build.escalate",
      ],
      cwd,
    );
    expect(rDone.code).toBe(1);
    expect(rDone.json).toMatchObject({ granted: false, reason: "owner-answer-required" });

    const afterLaterPause = log([
      started("build", "2026-12-08T10:00:00Z"),
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:02:00Z",
        by: "owner",
        answer: "Grant",
      },
      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:03:00Z", reason: "decision" },
      {
        type: "owner-answer",
        workflow: "build",
        at: "2026-12-08T10:04:00Z",
        by: "manager",
        answer: "Proceed",
      },
    ]);
    const rPause = await run(
      [
        "counters",
        "grant",
        "--name=ESCALATE",
        "--value=1",
        `--file=${afterLaterPause}`,
        "--workflow=build",
        "--point=build.escalate",
      ],
      cwd,
    );
    expect(rPause.code).toBe(1);
    expect(rPause.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
  });
});

describe("routeShipMergeAttempt", () => {
  afterEach(() => vi.unstubAllEnvs());

  const start = (extra: Record<string, unknown> = {}) => ({
    ...started("ship", "2026-10-02T00:00:00Z"),
    ...extra,
  });
  const merged = (at: string) => done("ship", "ship-merge-pr", at);
  const refused = (at: string) => ({ type: "ship-gate-refusal", workflow: "ship", at });
  const granted = (at: string) => ({
    type: "allowance-granted",
    workflow: "ship",
    at,
    point: "ship.merge",
  });
  /** Runs `counters route` for the `ship.merge` limit over `file`. */
  const routed = (file: string, cwd: string) =>
    run(
      [
        "counters",
        "route",
        "--name=MERGE_ATTEMPT",
        "--of=ship-merge-pr:count",
        "--rows=ship-gate-refusal:count",
        `--file=${file}`,
        "--workflow=ship",
        "--point=ship.merge",
      ],
      cwd,
    );

  it("routeShipMergeAttempt matches ship.merge frozen limits, grants, extraAttempts, and headless ask suppression", async () => {
    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
    const cwd = pkgDir({ workflows: { ship: { merge: { ask: true, maxAttempts: 5 } } } });
    const frozen = { limits: { "ship.merge": { ask: true, max: 2 } } };
    // Rows of an earlier run are not this run's arrivals.
    const earlier = [
      started("ship", "2026-10-01T00:00:00Z"),
      merged("2026-10-01T00:10:00Z"),
      refused("2026-10-01T00:20:00Z"),
      granted("2026-10-01T00:30:00Z"),
    ];
    const rows = [
      ...earlier,
      start(frozen),
      merged("2026-10-02T00:10:00Z"),
      refused("2026-10-02T00:20:00Z"),
    ];
    const within = log(rows);
    expect(routeShipMergeAttempt({ cwd, file: within })).toEqual({
      value: 2,
      max: 2,
      ask: true,
      exceeded: false,
    });
    expect((await routed(within, cwd)).json).toMatchObject({
      value: 2,
      max: 2,
      ask: true,
      exceeded: false,
    });
    expect(routeShipMergeAttempt({ cwd, file: within, extraAttempts: 1 })).toEqual({
      value: 3,
      max: 2,
      ask: true,
      exceeded: true,
    });

    const used = log([...rows, refused("2026-10-02T00:30:00Z")]);
    expect(routeShipMergeAttempt({ cwd, file: used })).toEqual({
      value: 3,
      max: 2,
      ask: true,
      exceeded: true,
    });
    expect((await routed(used, cwd)).json).toMatchObject({ value: 3, max: 2, exceeded: true });

    const allowed = log([
      ...rows,
      refused("2026-10-02T00:30:00Z"),
      granted("2026-10-02T00:40:00Z"),
    ]);
    expect(routeShipMergeAttempt({ cwd, file: allowed })).toEqual({
      value: 3,
      max: 4,
      ask: true,
      exceeded: false,
    });
    expect((await routed(allowed, cwd)).json).toMatchObject({ value: 3, max: 4, exceeded: false });

    // No frozen limit: package.json is read live.
    const live = log([start(), merged("2026-10-02T00:10:00Z")]);
    expect(routeShipMergeAttempt({ cwd, file: live })).toEqual({
      value: 1,
      max: 5,
      ask: true,
      exceeded: false,
    });
    const off = log([start({ limits: { "ship.merge": { ask: false, max: 2 } } })]);
    expect(routeShipMergeAttempt({ cwd, file: off, extraAttempts: 1 })).toEqual({
      value: 1,
      max: 2,
      ask: false,
      exceeded: false,
    });

    vi.stubEnv("BKIT_RUNTIME", "GITHUB_ACTION");
    expect(routeShipMergeAttempt({ cwd, file: used })).toEqual({
      value: 3,
      max: 2,
      ask: false,
      exceeded: true,
    });
  });
});

describe("loopProgress compares the failing tests of the previous comparable round", () => {
  const [verifyLoop, holisticLoop, testsLoop] = tierLoops;
  type Fixture = ReturnType<typeof tierFixture>;

  const progressOf = (f: Fixture, item: (typeof tierLoops)[number] = testsLoop) =>
    loopProgress(
      f.file,
      f.cwd,
      item.workflow,
      item.check,
      item.roundStep,
      "group" in item ? item.group : undefined,
      item.loop === "holistic",
      "gate" in item ? item.gate : undefined,
    );

  /** The latest round's `test-run` row and `step-done` row. */
  const latest = (f: Fixture) => ({
    gate: f.rows.at(-2) as Record<string, unknown>,
    step: f.rows.at(-1) as Record<string, unknown>,
  });

  /** A round of a tests loop that failed outside any named test, so with no count either. */
  const unnamed = (f: Fixture) => {
    f.check(undefined, []);
    delete latest(f).gate.failedTests;
    f.save();
  };

  /** Put the latest round on the commit of the round before it: no source changed. */
  const sameSource = (f: Fixture, item: (typeof tierLoops)[number] = testsLoop) => {
    const rounds = (f.rows as Record<string, unknown>[]).filter(
      (row) => row.type === "step-done" && row.step === item.check,
    );
    rounds.at(-1)!.parentSha = rounds.at(-2)!.parentSha;
    f.save();
  };

  /** A tests loop with one round per list of failing names. */
  const testRounds = (...names: string[][]) => {
    const f = tierFixture(testsLoop);
    for (const failing of names) f.check(failing.length, failing);
    return f;
  };

  /** Make the latest round's gate green when it failed no test: a PASS row names none. */
  const greenWhenNoneFailed = (f: Fixture, failing: string[]) => {
    if (failing.length > 0) return;
    delete latest(f).gate.failedTests;
    Object.assign(latest(f).gate, { verdict: "PASS", exitCode: 0 });
  };

  it("loopProgress marks A fixed and B exposed as closing when at least one prior failing test now passes and code changed", () => {
    expect(progressOf(testRounds(["A"], ["B", "C"]))).toMatchObject({
      counts: "1 → 2",
      codeChanged: true,
      trend: "closing",
      recommend: "try-again",
    });
  });

  it("loopProgress compares against the immediately preceding comparable round rather than round 1", () => {
    expect(progressOf(testRounds(["A", "B"], ["B"], ["B"]))).toMatchObject({
      counts: "2 → 1 → 1",
      trend: "stuck",
      recommend: "stop",
    });

    const round = (attempt: number, failures: number) =>
      done("build", "build-plan-verify", `2026-10-01T00:${attempt}0:00Z`, {
        attempt,
        failures,
        group: 1,
        parentSha: `sha${attempt}`,
      });
    const file = log([
      started("build", "2026-10-01T00:00:00Z"),
      round(1, 5),
      round(2, 2),
      round(3, 3),
    ]);
    expect(
      loopProgress(
        file,
        path.dirname(file),
        "build",
        "build-plan-verify",
        "build-plan-gaps-remediate",
        1,
      ),
    ).toMatchObject({ counts: "5 → 2 → 3", trend: "worse", recommend: "stop" });
  });

  it("loopProgress marks unnamed-to-named compile recovery as closing on code change, and named-to-unnamed failures and truncated sets as unknown", () => {
    const compiled = tierFixture(testsLoop);
    unnamed(compiled);
    compiled.check(3, ["A", "B", "C"]);
    expect(progressOf(compiled)).toMatchObject({
      counts: "? → 3",
      trend: "closing",
      recommend: "try-again",
    });

    const passed = tierFixture(testsLoop);
    unnamed(passed);
    passed.check(0, []);
    delete latest(passed).gate.failedTests;
    Object.assign(latest(passed).gate, { verdict: "PASS", exitCode: 0 });
    Object.assign(latest(passed).step, { verdict: "PASS" });
    passed.save();
    expect(progressOf(passed)).toMatchObject({ trend: "closing", recommend: "try-again" });

    const broke = testRounds(["A"]);
    unnamed(broke);
    expect(progressOf(broke)).toMatchObject({ trend: "unknown", recommend: null });

    // The 100 listed names sort before "zz-late", so the cut may hide it.
    const cut = testRounds(["zz-late"]);
    cut.check(
      150,
      Array.from({ length: 100 }, (_, i) => `t${String(i).padStart(3, "0")}`),
    );
    latest(cut).gate.failedTestsTruncated = true;
    cut.save();
    const truncated = progressOf(cut);
    expect(truncated).toMatchObject({ trend: "unknown", recommend: null });
    expect(truncated.trendLine).toMatch(/\b100 names\b/);
    expect(truncated.trendLine).not.toContain("recorded no count");
  });

  it("loopProgress reads an ungated round as unknown when the previous list was cut and no listed test passes", () => {
    const listed = Array.from({ length: 100 }, (_, i) => `t${String(i).padStart(3, "0")}`);
    for (const { before, after, afterCut } of [
      { before: 300, after: 150, afterCut: true },
      { before: 150, after: 100, afterCut: false },
    ]) {
      const f = tierFixture(testsLoop);
      f.check(before, listed);
      latest(f).gate.failedTestsTruncated = true;
      f.check(after, listed);
      latest(f).gate.failedTestsTruncated = afterCut;
      f.save();
      const progress = progressOf(f);
      expect(progress, `${before} → ${after}`).toMatchObject({
        codeChanged: true,
        trend: "unknown",
        recommend: null,
      });
      expect(progress.trendLine).toMatch(/\b100 names\b/);
    }
  });

  it("loopProgress reads an ungated round as closing when fewer cases of the same failing name fail", () => {
    // `failures` counts failing cases, while `failedTests` keeps each case name once.
    const rounds = (before: number, after: number) => {
      const f = tierFixture(testsLoop);
      f.check(before, ["A"]);
      f.check(after, ["A"]);
      return f;
    };

    const fewer = progressOf(rounds(3, 1));
    expect(fewer).toMatchObject({
      counts: "3 → 1",
      codeChanged: true,
      trend: "closing",
      recommend: "try-again",
    });
    expect(fewer.trendLine).not.toMatch(/no failing test .* now passes/i);

    expect(progressOf(rounds(3, 3))).toMatchObject({
      codeChanged: true,
      trend: "stuck",
      recommend: "stop",
    });

    const untouched = rounds(3, 1);
    sameSource(untouched);
    expect(progressOf(untouched)).toMatchObject({
      codeChanged: false,
      trend: "stuck",
      recommend: "stop",
    });
  });

  it("loopProgress reads a round as closing when fewer cases of an earlier failing name fail beside a new failing test", () => {
    // `failures` counts failing cases, while `failedTests` keeps each case name once.
    /** Failing cases `before` under "A", then `after` under "A" and a new "B". */
    const rounds = (item: (typeof tierLoops)[number], before: number, after: number) => {
      const f = tierFixture(item);
      f.check(before, ["A"]);
      f.check(after, ["A", "B"]);
      return f;
    };

    for (const item of [testsLoop, verifyLoop]) {
      const fewer = progressOf(rounds(item, 3, 2), item);
      expect(fewer, item.loop).toMatchObject({
        counts: "3 → 2",
        codeChanged: true,
        trend: "closing",
        recommend: "try-again",
      });
      expect(fewer.trendLine).not.toMatch(/no failing test .* now passes/i);

      expect(progressOf(rounds(item, 1, 2), item), item.loop).toMatchObject({
        counts: "1 → 2",
        codeChanged: true,
        trend: "worse",
        recommend: "stop",
      });

      const untouched = rounds(item, 3, 2);
      sameSource(untouched, item);
      const unchanged = progressOf(untouched, item);
      expect(unchanged, item.loop).toMatchObject({ codeChanged: false, recommend: "stop" });
      expect(unchanged.trend).not.toBe("closing");
    }

    /** Gated verify rounds with open verify gaps beside the gate's failing cases. */
    const gated = (gate: [number, number], gaps: [number, number]) => {
      const f = tierFixture(verifyLoop);
      f.check(gate[0], ["A"]);
      Object.assign(latest(f).step, { failures: gaps[0] });
      f.check(gate[1], ["A", "B"]);
      Object.assign(latest(f).step, { failures: gaps[1] });
      f.save();
      return progressOf(f, verifyLoop);
    };
    // The gate rows' own counts judge the failing cases, not their sum with the verify gaps.
    expect(gated([3, 2], [0, 4])).toMatchObject({
      counts: "3 → 6",
      gateCounts: "3 → 2",
      trend: "closing",
      recommend: "try-again",
    });
    expect(gated([1, 2], [5, 0])).toMatchObject({
      counts: "6 → 2",
      gateCounts: "1 → 2",
      trend: "worse",
      recommend: "stop",
    });
  });

  it("loopProgress takes the cases of new failing tests off the latest count", () => {
    // The new "B" holds two cases itself, so "A" fell from 3 to 1 under the same total.
    for (const item of [testsLoop, verifyLoop]) {
      const f = tierFixture(item);
      f.check(3, ["A"]);
      f.check(3, ["A", "B"]);
      expect(progressOf(f, item), item.loop).toMatchObject({
        counts: "3 → 3",
        codeChanged: true,
        trend: "closing",
        recommend: "try-again",
      });
    }
  });

  /** A gated verify loop with one fixed round per list of failing names. */
  const gatedRounds = (...names: string[][]) => {
    const f = tierFixture(verifyLoop);
    for (const [i, failing] of names.entries()) {
      if (i > 0) f.fixed("normal");
      f.check(failing.length, failing);
    }
    return f;
  };

  it("loopProgress reads a static check that still fails in the same file as unchanged when only its scope label differs or a rule is added", async () => {
    // A static stage's case name holds the file's scope label and its rules, or the exit code.
    const imported = "src/caller.ts > types [in scope by import]: TS2322";
    const edited = "src/caller.ts > types [directly changed]: TS2322";
    for (const [before, after] of [
      [imported, edited],
      [imported, "src/caller.ts > types [directly changed]: TS2322, TS2345"],
      ["types > types [stage]: exit 1", "types > types [stage]: exit 2"],
    ] as const) {
      const f = gatedRounds([before], [after]);
      expect(progressOf(f, verifyLoop), after).toMatchObject({
        counts: "1 → 1",
        codeChanged: true,
        trend: "stuck",
        recommend: "stop",
      });
      const raised = await f.progress();
      expect(raised.code, raised.err).toBe(0);
      expect(raised.json, after).toMatchObject({
        rowTrend: "stuck",
        tier: "raised",
        agent: `${verifyLoop.agent}-raised`,
      });
    }

    // A file that fails the stage for the first time is a new failure.
    const spread = progressOf(
      gatedRounds([imported], [edited, "src/other.ts > types [in scope by import]: TS2322"]),
      verifyLoop,
    );
    expect(spread).toMatchObject({ counts: "1 → 2", trend: "worse", recommend: "stop" });
    expect(spread.trendLine).toMatch(/\b1 new test failed\b/);

    // A real test's title may hold brackets and a colon: it is compared whole.
    const retitled = progressOf(
      gatedRounds(
        ["src/parser.test.ts > parses a row [draft]: keeps its label"],
        ["src/parser.test.ts > parses a row [final]: keeps its label"],
      ),
      verifyLoop,
    );
    expect(retitled).toMatchObject({ trend: "closing", recommend: "try-again" });
    expect(retitled.trendLine).toMatch(/\b1 of 1 failing test\b.*\b1 new test failed\b/);
  });

  it("loopProgress counts a static check's rule that is gone from the same file as an earlier failure gone", () => {
    const both = "src/caller.ts > types [in scope by import]: TS2322, TS2345";
    const one = "src/caller.ts > types [directly changed]: TS2322";
    const cleared = progressOf(gatedRounds([both], [one]), verifyLoop);
    expect(cleared).toMatchObject({
      counts: "1 → 1",
      codeChanged: true,
      trend: "closing",
      recommend: "try-again",
    });
    expect(cleared.trendLine).toMatch(/\b1 of 1 failing test\b.*\b0 new tests failed\b/);

    // A file that no longer fails the stage is fixed, beside one that still does.
    const left = progressOf(
      gatedRounds(
        [
          "src/caller.ts > types [in scope by import]: TS2322",
          "src/other.ts > types [in scope by import]: TS2322",
        ],
        [one],
      ),
      verifyLoop,
    );
    expect(left).toMatchObject({ counts: "2 → 1", trend: "closing", recommend: "try-again" });
    expect(left.trendLine).toMatch(/\b1 of 2 failing tests\b.*\b0 new tests failed\b/);

    // Another stage failing in the same file is not the same check.
    const other = progressOf(
      gatedRounds([one], ["src/caller.ts > lint [directly changed]: no-console"]),
      verifyLoop,
    );
    expect(other.trendLine).toMatch(/\b1 of 1 failing test\b.*\b1 new test failed\b/);
  });

  it("loopProgress reads an unnamed failure followed by named failures without a source change as unknown", () => {
    const failing = tierFixture(testsLoop);
    unnamed(failing);
    failing.check(3, ["A", "B", "C"]);
    sameSource(failing);
    const stillRed = progressOf(failing);
    expect(stillRed).toMatchObject({
      counts: "? → 3",
      codeChanged: false,
      trend: "unknown",
      recommend: null,
    });
    expect(stillRed.trendLine).toMatch(/recorded no count/i);

    const passing = tierFixture(testsLoop);
    unnamed(passing);
    passing.check(0, []);
    delete latest(passing).gate.failedTests;
    Object.assign(latest(passing).gate, { verdict: "PASS", exitCode: 0 });
    Object.assign(latest(passing).step, { verdict: "PASS" });
    sameSource(passing);
    const green = progressOf(passing);
    expect(green).toMatchObject({
      counts: "? → 0",
      codeChanged: false,
      trend: "unknown",
      recommend: null,
    });
    expect(green.trendLine).toMatch(/recorded no count/i);
  });

  it("loopProgress marks unchanged failing sets and zero-diff passes as stuck and superset failing sets as worse", () => {
    const untouched = testRounds(["A"], ["B", "C"]);
    sameSource(untouched);
    expect(progressOf(untouched)).toMatchObject({
      codeChanged: false,
      trend: "stuck",
      recommend: "stop",
    });

    const fell = testRounds(["A", "B"], ["B"]);
    sameSource(fell);
    expect(progressOf(fell)).toMatchObject({ codeChanged: false, trend: "stuck" });

    expect(progressOf(testRounds(["A", "B"], ["A", "B"]))).toMatchObject({
      codeChanged: true,
      trend: "stuck",
    });
    expect(progressOf(testRounds(["A"], ["A", "B"]))).toMatchObject({
      codeChanged: true,
      trend: "worse",
    });
  });

  it("counters progress keeps the normal fixer when a prior failing test now passes and raises it when none does", async () => {
    for (const item of tierLoops) {
      const fixedOne = tierFixture(item);
      fixedOne.check(1, ["A"]);
      fixedOne.fixed("normal");
      fixedOne.check(2, ["B", "C"]);
      const kept = await fixedOne.progress();
      expect(kept.code, kept.err).toBe(0);
      expect(kept.json, item.loop).toMatchObject({
        trend: "closing",
        rowTrend: "closing",
        repeatTests: [],
        tier: "normal",
        agent: item.agent,
      });

      for (const { failing, trend } of [
        { failing: ["A"], trend: "stuck" },
        { failing: ["A", "B"], trend: "worse" },
      ]) {
        const fixedNone = tierFixture(item);
        fixedNone.check(1, ["A"]);
        fixedNone.fixed("normal");
        fixedNone.check(failing.length, failing);
        const raised = await fixedNone.progress();
        expect(raised.code, raised.err).toBe(0);
        expect(raised.json, `${item.loop} ${trend}`).toMatchObject({
          rowTrend: trend,
          tier: "raised",
          agent: `${item.agent}-raised`,
        });
      }
    }
  });

  it("loopProgress judges gated verify and holistic rounds by the gate's failing tests before the verify-gap count", () => {
    for (const item of [verifyLoop, holisticLoop]) {
      /** One round per `[open verify gaps, failing gate tests]`; no failing test is a green gate. */
      const rounds = (...list: [number, string[]][]) => {
        const f = tierFixture(item);
        for (const [gaps, failing] of list) {
          f.check(failing.length, failing);
          Object.assign(latest(f).step, { failures: gaps });
          greenWhenNoneFailed(f, failing);
        }
        f.save();
        return progressOf(f, item);
      };

      expect(rounds([1, ["g"]], [3, []]), `${item.loop} gate turns green`).toMatchObject({
        counts: "2 → 3",
        gateCounts: "1 → 0",
        trend: "closing",
        recommend: "try-again",
      });
      expect(rounds([3, []], [1, ["g"]]), `${item.loop} gate turns red`).toMatchObject({
        counts: "3 → 2",
        gateCounts: "0 → 1",
        trend: "worse",
        recommend: "stop",
      });
      expect(rounds([3, ["g"]], [1, ["g"]]), `${item.loop} gate stays red`).toMatchObject({
        counts: "4 → 2",
        trend: "closing",
        recommend: "try-again",
      });
    }
  });
});
