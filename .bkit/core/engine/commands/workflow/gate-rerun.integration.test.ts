import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, expect, it } from "vitest";

import { useGateRunner } from "../../../../../vitest.gate-fixture";
import { tierTimeouts } from "../../../../../vitest.timeout-budget";
import { requireTsx } from "../../../../../vitest.tsx-bin";

const CLI = path.resolve(".bkit/core/engine/cli.ts");
const LOG = "docs/plans/202611/logs/1-gate-rerun";
const STATUS = `${LOG}/status.jsonl`;
const ARTIFACT = `${LOG}/build-holistic-gate-1-1.md`;
const GATE = "bkit:gate:static-unit";
const dirs: string[] = [];

useGateRunner();

afterEach(() => {
  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

function failedGateWithPassingFix() {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gate-rerun-")));
  dirs.push(cwd);
  const env = {
    ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_"))),
    BKIT_ENGINE_JOURNAL: "off",
  };
  const git = (...args: string[]) => {
    const result = spawnSync(
      "git",
      ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", ...args],
      { cwd, env, encoding: "utf-8" },
    );
    expect(result.status, result.stderr).toBe(0);
  };
  git("init", "-q", "-b", "feat/1-gate-rerun");
  git("-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init");
  fs.mkdirSync(path.join(cwd, LOG), { recursive: true });
  fs.writeFileSync(
    path.join(cwd, "package.json"),
    JSON.stringify({ scripts: { [GATE]: "exit 23", "bkit:gate:changed": 'node gate.mjs "$@"' } }),
  );
  fs.writeFileSync(
    path.join(cwd, "gate.mjs"),
    [
      'import fs from "node:fs";',
      'import path from "node:path";',
      'fs.mkdirSync("tmp", { recursive: true });',
      'const red = fs.existsSync("gate-red");',
      'fs.appendFileSync("tmp/invocations", red ? "F" : "P");',
      'fs.writeFileSync("tmp/selected.json", JSON.stringify(process.argv.slice(2)));',
      'console.log(red ? "First gate failure" : "Gate recovered");',
      'fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "gate.xml"), `<testsuite tests="1" failures="${red ? 1 : 0}"><testcase name="gate assertion" file="src/gate.test.ts">${red ? \'<failure message="gate is red"/>\' : ""}</testcase></testsuite>`);',
      "process.exit(red ? 1 : 0);",
    ].join("\n"),
  );
  fs.writeFileSync(path.join(cwd, ".gitignore"), "docs/plans/\ntmp/\ngate-red\n");
  fs.writeFileSync(path.join(cwd, "feature.ts"), "export const version = 1;\n");
  git("add", ".gitignore", "package.json", "gate.mjs", "feature.ts");
  git("-c", "commit.gpgsign=false", "commit", "-qm", "declare consumer gates");
  fs.writeFileSync(
    path.join(cwd, STATUS),
    [
      { type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z", run: 1 },
      {
        type: "step-done",
        workflow: "build",
        step: "build-plan-verify-holistic",
        at: "2026-11-01T00:01:00Z",
        status: "DONE",
        attempt: 1,
        verdict: "PASS",
      },
    ]
      .map((row) => JSON.stringify(row))
      .join("\n") + "\n",
  );
  const run = (...args: string[]) => {
    const result = spawnSync(requireTsx(), [CLI, ...args, "--json"], {
      cwd,
      env,
      encoding: "utf-8",
      timeout: tierTimeouts(true).testTimeout,
    });
    expect(result.error, result.stderr).toBeUndefined();
    expect(result.stdout, `CLI exit ${result.status}: ${result.stderr}`).not.toBe("");
    return { ...result, json: JSON.parse(result.stdout) };
  };
  const step = "build-holistic-gate";
  const incremental = ["--changed-since=HEAD^", `--since-pass-of=${step},${step}-fix`];
  const gate = () =>
    run(
      "tests",
      "run",
      `--gate=${GATE}`,
      "--log=tmp/gate.log",
      `--artifact=${ARTIFACT}`,
      "--fid=1-gate-rerun",
      `--file=${STATUS}`,
      "--workflow=build",
      `--step=${step}`,
      "--attempt=1",
      ...incremental,
    );
  const evidence = (artifact: string) => [
    `--derived-artifact=${artifact}`,
    "--clamp-log=build-holistic-gate:<attempt>",
  ];
  const finish = (verdict: string, scope: string, ...attachments: string[]) => {
    const result = run(
      "steps",
      "finish",
      `--file=${STATUS}`,
      "--workflow=build",
      "--step=build-holistic-gate",
      `--verdict=${verdict}`,
      `--scope=${scope}`,
      "--attempt-of=build-plan-verify-holistic:current",
      ...attachments,
      "--commit=none",
    );
    expect(result.status, result.stderr).toBe(0);
    return fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line))
      .filter((row) => row.type === "step-done")
      .filter((row) => row.step === step);
  };
  fs.writeFileSync(path.join(cwd, "gate-red"), "red");
  const first = gate();
  expect(first.status, first.stderr).toBe(1);
  expect(first.json.verdict).toBe("FAIL");
  const firstFinish = finish(
    first.json.verdict,
    first.json.scope,
    ...evidence(first.json.artifact),
  );
  expect(firstFinish).toMatchObject([
    { verdict: "FAIL", attempt: 1, artifacts: [ARTIFACT], clamped: [first.json.clamp] },
  ]);
  expect(fs.readFileSync(path.join(cwd, ARTIFACT), "utf-8")).toContain("First gate failure");

  fs.unlinkSync(path.join(cwd, "gate-red"));
  // The fixer passes without changing source. Its log and clamp are independent of the gate's.
  const fixed = run(
    "tests",
    "run",
    `--gate=${GATE}`,
    "--log=tmp/fix.log",
    `--file=${STATUS}`,
    "--workflow=build",
    `--step=${step}-fix`,
    "--attempt=1",
    ...incremental,
  );
  expect(fixed.status, fixed.stderr).toBe(0);
  expect(fixed.json).toMatchObject({ verdict: "PASS", gate: "bkit:gate:changed" });
  return { cwd, gate, finish, evidence };
}

it("same-attempt holistic gate rerun records a zero-file pass without attaching earlier evidence", () => {
  const { cwd, gate, finish } = failedGateWithPassingFix();
  const unchanged = gate();
  expect(unchanged.status, unchanged.stderr).toBe(0);
  expect(unchanged.json).toMatchObject({ verdict: "PASS", artifact: null, clamp: null });
  expect(unchanged.json.scope).toContain("(0 changed files)");
  const rows = finish(unchanged.json.verdict, unchanged.json.scope);
  expect(rows).toMatchObject([
    { attempt: 1, verdict: "FAIL" },
    { attempt: 1, verdict: "PASS", scope: unchanged.json.scope, artifacts: [] },
  ]);
  expect(rows[1]).not.toHaveProperty("clamped");
  expect(fs.readFileSync(path.join(cwd, "tmp/invocations"), "utf-8")).toBe("FP");
});

it("same-attempt holistic gate rerun accepts both rows and updates the gate artifact", () => {
  const { cwd, gate, finish, evidence } = failedGateWithPassingFix();
  fs.appendFileSync(path.join(cwd, "feature.ts"), "export const enabled = true;\n");
  const second = gate();
  expect(second.status, second.stderr).toBe(0);
  expect(second.json.verdict).toBe("PASS");
  expect(second.json.gate).toBe("bkit:gate:changed");
  expect(second.json.scope).toContain("(1 changed file)");
  expect(second.json.artifact).toBe(ARTIFACT);
  expect(JSON.parse(fs.readFileSync(path.join(cwd, "tmp/selected.json"), "utf-8"))).toEqual([
    "feature.ts",
  ]);
  expect(second.json.clamp).toMatchObject({ clamped: false, raw: null, source: second.json.scope });
  expect(fs.readFileSync(path.join(cwd, "tmp/invocations"), "utf-8")).toBe("FPP");
  const rows = finish(second.json.verdict, second.json.scope, ...evidence(second.json.artifact));
  expect(rows).toMatchObject([
    { attempt: 1, verdict: "FAIL" },
    {
      attempt: 1,
      verdict: "PASS",
      scope: second.json.scope,
      artifacts: [ARTIFACT],
      clamped: [second.json.clamp],
    },
  ]);
  const artifact = fs.readFileSync(path.join(cwd, ARTIFACT), "utf-8");
  expect(artifact).toContain("Gate recovered");
  expect(artifact).not.toContain("First gate failure");
});
