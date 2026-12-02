// tests-base.integration.test.ts — `bkit tests base` over real temp git repos: the base commit is
// reachable as `refs/remotes/origin/dev`, the package runner is the gate fixture, and `gh` is the
// PATH-shimmed stub. Integration-tier: every case runs the verb against a real checkout.

import { type ChildProcess, spawnSync } from "node:child_process";
import fsModule, * as fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import * as os from "node:os";
import * as path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

import { afterEach, describe, expect, it, vi } from "vitest";

import { useGateRunner } from "../../../../../vitest.gate-fixture";
import { spawnGroup, stopGroup } from "../../../../../vitest.process-group";
import { requireTsx } from "../../../../../vitest.tsx-bin";
import { testRunProblem } from "../../ledgers/status";
import { outboxRoot, runCommand } from "../lib";
import { COMMANDS } from "../registry";
import { caseLabel, fileHash, readFailureReports } from "./junit";
import { changedBetween, snapshotTree } from "./tests-changed";

useGateRunner();

vi.setConfig({ testTimeout: 60_000 });

const REPO_ROOT = fileURLToPath(new URL("../../../../../", import.meta.url));
const CLI_ENTRY = path.join(REPO_ROOT, ".bkit/core/engine/cli.ts");
const LOCK_SCRIPT = path.join(REPO_ROOT, "scripts/ci/bkit-machine-lock.sh");
const AWAKE_SCRIPT = path.join(REPO_ROOT, "scripts/ci/bkit-test-awake.mjs");
const GH_BIN = path.resolve("tests/fixtures/gh/bin");
const dirs: string[] = [];
const activeChildren: ChildProcess[] = [];
afterEach(async () => {
  for (const child of activeChildren.splice(0)) await stopGroup(child);
  vi.unstubAllEnvs();
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

const g = (cwd: string, ...args: string[]) =>
  spawnSync(
    "git",
    ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false", ...args],
    {
      cwd,
      encoding: "utf-8",
    },
  );
const git = (cwd: string, ...args: string[]) => {
  const res = g(cwd, ...args);
  expect(res.status, res.stderr).toBe(0);
  return res.stdout.trim();
};
const write = (cwd: string, rel: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
  fs.writeFileSync(path.join(cwd, rel), body);
};

/** A one-file "test suite": each key is a case, each value `pass`, `fail`, `skip` (reported skipped), `env` (passes only when `.env` exists) or `nohooks` (passes only when `GIT_CONFIG_COUNT` is unset). */
const spec = (cases: Record<string, string>) => JSON.stringify(cases);

/** The package's `bkit:test:file`: runs the named spec files and writes JUnit to $BKIT_TEST_REPORT. */
const RUNNER = `import fs from "node:fs";
const out = process.env.BKIT_TEST_REPORT;
let bad = 0;
const cases = [];
for (const file of process.argv.slice(2)) {
  const spec = JSON.parse(fs.readFileSync(file, "utf8"));
  if (spec.__no_report) process.exit(1);
  if (spec.__crash) {
    if (out) fs.writeFileSync(out, "<testsuite></testsuite>");
    process.exit(1);
  }
  for (const [name, want] of Object.entries(spec)) {
    const ok =
      want === "pass" ||
      (want === "env" && fs.existsSync(".env")) ||
      (want === "nohooks" && !process.env.GIT_CONFIG_COUNT);
    const skipped = want === "skip";
    if (!ok && !skipped) bad++;
    cases.push('<testcase classname="' + file + '" name="' + name + '" file="' + file + '">' + (skipped ? "<skipped/>" : ok ? "" : '<failure message="boom"/>') + "</testcase>");
  }
}
if (out) fs.writeFileSync(out, "<testsuite>" + cases.join("") + "</testsuite>");
process.exit(bad ? 1 : 0);
`;

const withTestFile = { scripts: { "bkit:test:file": 'node runner.mjs "$@"' } };

interface Opts {
  /** Files committed on the base commit. */
  baseFiles?: Record<string, string>;
  /** Files committed on top of the base, on the branch. */
  branchFiles?: Record<string, string>;
  basePackage?: object;
  branchPackage?: object;
  /** Point `refs/remotes/origin/dev` at the base commit (default true). */
  originDev?: boolean;
  /** Give the repo an `origin` remote URL naming a GitHub repo. */
  remote?: boolean;
  /** An untracked `.env` in the checkout. */
  env?: boolean;
  /** The run's `runtimeWorktrees`. */
  worktrees?: boolean;
}

function fixture(o: Opts = {}) {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tests-base-")));
  dirs.push(root);
  const cwd = path.join(root, "repo");
  fs.mkdirSync(cwd);
  git(cwd, "init", "-q", "-b", "feat");
  write(cwd, ".gitignore", "node_modules/\n");
  write(cwd, "runner.mjs", RUNNER);
  write(cwd, "package.json", JSON.stringify(o.basePackage ?? withTestFile));
  for (const [rel, body] of Object.entries(o.baseFiles ?? {})) write(cwd, rel, body);
  git(cwd, "add", "-A");
  git(cwd, "commit", "-q", "-m", "base");
  const base = git(cwd, "rev-parse", "HEAD");
  if (o.originDev !== false) git(cwd, "update-ref", "refs/remotes/origin/dev", base);
  if (o.remote) git(cwd, "remote", "add", "origin", "https://github.com/acme/widgets.git");
  write(cwd, "package.json", JSON.stringify(o.branchPackage ?? o.basePackage ?? withTestFile));
  write(cwd, "branch.txt", "branch work\n");
  for (const [rel, body] of Object.entries(o.branchFiles ?? {})) write(cwd, rel, body);
  git(cwd, "add", "-A");
  git(cwd, "commit", "-q", "-m", "branch");
  if (o.env) write(cwd, ".env", "SECRET=1\n");

  const status = path.join(root, "status.jsonl");
  fs.writeFileSync(
    status,
    `${JSON.stringify({
      type: "runtime-resolved",
      workflow: "build",
      at: "2026-11-09T00:00:00Z",
      runtime: "LOCAL",
      runtimeWorktrees: o.worktrees ?? true,
      runtimeDevPushes: true,
      runtimeGithubCli: false,
      runtimeGithubCliExit: 1,
      runtimeGithubCliErr: "e",
      baseSha: base,
    })}\n`,
  );
  const log = path.join(root, "logs", "gate.log");
  fs.mkdirSync(path.dirname(log), { recursive: true });
  fs.writeFileSync(log, "gate output\n");
  const ghRoot = path.join(root, "gh");
  fs.mkdirSync(path.join(ghRoot, "runs"), { recursive: true });
  fs.mkdirSync(path.join(ghRoot, "jobs"), { recursive: true });
  vi.stubEnv("PATH", `${GH_BIN}${path.delimiter}${process.env.PATH ?? ""}`);
  vi.stubEnv("BKIT_FAKE_GH_FIXTURE_ROOT", ghRoot);
  return { root, cwd, base, status, log, out: path.join(root, "base-check.json"), ghRoot };
}
type Fixture = ReturnType<typeof fixture>;

/** The gate's JUnit report: these cases (`[file, name]`) failed. */
function gateReport(f: Fixture, cases: Array<[string, string]>) {
  write(
    `${f.log}.reports`,
    "gate.xml",
    `<testsuite>${cases
      .map(
        ([file, name]) =>
          `<testcase classname="${file}" name="${name}" file="${file}"><failure message="boom"/></testcase>`,
      )
      .join("")}</testsuite>`,
  );
}

async function bkit(cwd: string, ...argv: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand([...argv, "--json"], COMMANDS, {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

const testsBase = (f: Fixture) =>
  bkit(
    f.cwd,
    "tests",
    "base",
    `--log=${f.log}`,
    `--file=${f.status}`,
    "--workflow=build",
    `--out=${f.out}`,
  );

const registeredWorktrees = (f: Fixture) =>
  git(f.cwd, "worktree", "list", "--porcelain")
    .split("\n")
    .filter((l) => l.startsWith("worktree "));
const installRuns = (f: Fixture) => {
  const file = path.join(f.cwd, ".git", "fixture-install-runs");
  return fs.existsSync(file) ? fs.readFileSync(file, "utf-8").trim().split("\n") : [];
};

/** A completed CI run at `sha` whose jobs are `jobs` (`name` -> conclusion). */
function ciRun(
  f: Fixture,
  o: {
    status?: string;
    conclusion?: string | null;
    event?: string;
    jobs: Record<string, string>;
  },
) {
  write(
    f.ghRoot,
    `runs/${f.base}.json`,
    JSON.stringify({
      total_count: 1,
      workflow_runs: [
        {
          id: 5001,
          name: "ci",
          head_sha: f.base,
          head_branch: "dev",
          status: o.status ?? "completed",
          conclusion: o.conclusion === undefined ? "success" : o.conclusion,
          event: o.event ?? "push",
          html_url: "https://github.com/acme/widgets/actions/runs/5001",
          created_at: "2026-11-09T10:00:00Z",
          updated_at: "2026-11-09T10:05:00Z",
        },
      ],
    }),
  );
  write(
    f.ghRoot,
    "jobs/5001.json",
    JSON.stringify({
      total_count: Object.keys(o.jobs).length,
      jobs: Object.entries(o.jobs).map(([name, conclusion], i) => ({
        id: 9000 + i,
        name,
        head_sha: f.base,
        status: conclusion === "in_progress" ? "in_progress" : "completed",
        conclusion: conclusion === "in_progress" ? null : conclusion,
        started_at: "2026-11-09T10:00:30Z",
        completed_at: "2026-11-09T10:04:30Z",
        html_url: `https://github.com/acme/widgets/actions/runs/5001/job/${9000 + i}`,
      })),
    }),
  );
}

const ciPackage = {
  ...withTestFile,
  bkit: { testing: { ciRequired: ["test"] } },
};
const redOnBase = {
  "tests/a.test.ts": spec({ x: "fail" }),
};

/** Run the optional unchanged-checkout comparison beside the existing base check. */
const diagnose = (f: Fixture) =>
  bkit(
    f.cwd,
    "tests",
    "base",
    `--log=${f.log}`,
    `--file=${f.status}`,
    "--workflow=build",
    `--out=${f.out}`,
    "--diagnose",
  );

function diagnosticFixture(files: Record<string, string>) {
  const f = fixture({ baseFiles: files });
  fs.appendFileSync(path.join(f.cwd, ".gitignore"), "diagnostic-runs.jsonl\n");
  // Only the working checkout records these calls; the committed base runner stays ordinary.
  write(
    f.cwd,
    "runner.mjs",
    RUNNER.replace(
      "const out =",
      'fs.appendFileSync("diagnostic-runs.jsonl", JSON.stringify(process.argv.slice(2)) + "\\n");\nconst out =',
    ),
  );
  return f;
}

function recordFailedGate(f: Fixture) {
  const tested = snapshotTree(f.cwd);
  expect(tested).toBeTruthy();
  const reports = readFailureReports(f.log + ".reports")!;
  fs.appendFileSync(
    f.status,
    JSON.stringify({
      type: "test-run",
      workflow: "build",
      source: "local",
      verdict: "FAIL",
      exitCode: 1,
      failures: reports.all.length,
      failedTests: [...new Set(reports.all.map(caseLabel))].sort(),
      log: f.log,
      tested,
    }) + "\n",
  );
  return tested;
}

const PRODUCER_GATE = `import fs from "node:fs";
import path from "node:path";

const specPath = process.env.BKIT_GATE_SPEC_FILE;
const spec = specPath ? JSON.parse(fs.readFileSync(specPath, "utf8")) : {};
if (spec.enteredMarker) {
  fs.mkdirSync(path.dirname(spec.enteredMarker), { recursive: true });
  fs.writeFileSync(spec.enteredMarker, "entered\\n");
}
if (spec.logLine) process.stdout.write(spec.logLine + "\\n");
const reportDir = process.env.BKIT_TEST_REPORT_DIR;
if (reportDir && spec.reports) {
  for (const [rel, xml] of Object.entries(spec.reports)) {
    const dest = path.join(reportDir, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, String(xml));
  }
}
if (spec.wroteMarker) {
  fs.mkdirSync(path.dirname(spec.wroteMarker), { recursive: true });
  fs.writeFileSync(spec.wroteMarker, "wrote\\n");
}
if (spec.waitFile) {
  const deadline = Date.now() + 10_000;
  const pause = new Int32Array(new SharedArrayBuffer(4));
  while (!fs.existsSync(spec.waitFile) && Date.now() < deadline) {
    Atomics.wait(pause, 0, 0, 20);
  }
}
process.exit(spec.exitCode ?? 1);
`;

const PRODUCER_RUNNER = `import fs from "node:fs";
import path from "node:path";

const diagPath = process.env.BKIT_DIAG_SPEC_FILE;
const rawDiag = diagPath && fs.existsSync(diagPath) ? JSON.parse(fs.readFileSync(diagPath, "utf8")) : null;
const diag =
  rawDiag && (!rawDiag.targetCwd || fs.realpathSync(process.cwd()) === fs.realpathSync(rawDiag.targetCwd))
    ? rawDiag
    : null;

if (diag) {
  if (diag.callsFile) {
    fs.mkdirSync(path.dirname(diag.callsFile), { recursive: true });
    fs.appendFileSync(diag.callsFile, JSON.stringify(process.argv.slice(2)) + "\\n");
  }
  if (diag.writeFiles) {
    for (const [target, content] of Object.entries(diag.writeFiles)) {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, String(content));
    }
  }
  if (diag.lockStatus) {
    if (process.env.LOCAL_STACK_LOCK_STATUS_FILE) {
      fs.writeFileSync(process.env.LOCAL_STACK_LOCK_STATUS_FILE, diag.lockStatus);
    }
    process.exit(diag.exitCode ?? 75);
  }
  if (diag.reports || diag.defaultReport !== undefined) {
    const xml = diag.reports?.[process.argv[2]] ?? diag.defaultReport;
    if (xml && process.env.BKIT_TEST_REPORT) {
      fs.writeFileSync(process.env.BKIT_TEST_REPORT, xml);
    }
    process.exit(diag.exitCode ?? 0);
  }
}

${RUNNER.replace('import fs from "node:fs";\n', "")}`;

interface GateRunSpec {
  enteredMarker?: string;
  wroteMarker?: string;
  waitFile?: string;
  logLine?: string;
  reports?: Record<string, string>;
  exitCode?: number;
}

interface DiagRunnerSpec {
  targetCwd?: string;
  callsFile?: string;
  writeFiles?: Record<string, string>;
  lockStatus?: string;
  reports?: Record<string, string>;
  defaultReport?: string;
  exitCode?: number;
}

function producerFixture(
  files: Record<string, string>,
  opts: { withMachineLock?: boolean; branchFiles?: Record<string, string> } = {},
) {
  const gateCmd = opts.withMachineLock
    ? "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node formal-gate.mjs"
    : "node formal-gate.mjs";
  const pkg = {
    scripts: {
      "bkit:test:file": 'node runner.mjs "$@"',
      "bkit:gate:static-unit": gateCmd,
    },
  };
  const f = fixture({
    baseFiles: files,
    branchFiles: opts.branchFiles,
    basePackage: pkg,
    branchPackage: pkg,
  });
  write(f.cwd, "runner.mjs", PRODUCER_RUNNER);
  write(f.cwd, "formal-gate.mjs", PRODUCER_GATE);
  if (opts.withMachineLock) {
    fs.mkdirSync(path.join(f.cwd, "scripts/ci"), { recursive: true });
    fs.copyFileSync(LOCK_SCRIPT, path.join(f.cwd, "scripts/ci/bkit-machine-lock.sh"));
    fs.chmodSync(path.join(f.cwd, "scripts/ci/bkit-machine-lock.sh"), 0o755);
    fs.copyFileSync(AWAKE_SCRIPT, path.join(f.cwd, "scripts/ci/bkit-test-awake.mjs"));
    fs.chmodSync(path.join(f.cwd, "scripts/ci/bkit-test-awake.mjs"), 0o755);
  }
  git(f.cwd, "add", "-A");
  git(f.cwd, "commit", "-q", "-m", "producer-harness");
  fs.appendFileSync(
    f.status,
    `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" })}\n`,
  );
  const diagSpecFile = path.join(f.root, "diag-spec.json");
  vi.stubEnv("BKIT_DIAG_SPEC_FILE", diagSpecFile);
  const setDiagRunner = (diag: DiagRunnerSpec | null) => {
    if (diag === null) {
      fs.rmSync(diagSpecFile, { force: true });
      return;
    }
    fs.writeFileSync(diagSpecFile, JSON.stringify({ targetCwd: f.cwd, ...diag }));
  };
  return { ...f, diagSpecFile, setDiagRunner };
}
type ProducerFixture = ReturnType<typeof producerFixture>;

function statusRows(statusFile: string): Record<string, unknown>[] {
  return fs
    .readFileSync(statusFile, "utf8")
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line) as Record<string, unknown>);
}

interface LocalEvidenceRef {
  version: number;
  id: string;
  manifest: string;
  sha256: string;
}

function listFilesRecursive(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return (fs.readdirSync(dir, { recursive: true }) as string[])
    .map((rel) => path.join(dir, rel))
    .filter((p) => fs.statSync(p, { throwIfNoEntry: false })?.isFile());
}

function validateBoundCapture(cwd: string, row: Record<string, unknown>) {
  expect(testRunProblem(row)).toBeNull();
  const ref = row.localEvidence as LocalEvidenceRef | undefined;
  expect(ref).toMatchObject({
    version: 1,
    id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
    manifest: expect.any(String),
    sha256: expect.stringMatching(/^[0-9a-f]{64}$/),
  });
  const outbox = outboxRoot(cwd);
  expect(outbox).not.toBeNull();
  const evidenceDir = path.resolve(outbox!, "gate-evidence", ref!.id);
  const manifestPath = path.resolve(outbox!, ref!.manifest);
  expect(manifestPath.startsWith(evidenceDir + path.sep)).toBe(true);
  expect(fs.statSync(manifestPath).isFile()).toBe(true);
  expect(fileHash(manifestPath)).toBe(ref!.sha256);
  const manifestText = fs.readFileSync(manifestPath, "utf8");
  const manifest = JSON.parse(manifestText) as Record<string, unknown>;
  expect(typeof manifest).toBe("object");
  const sealedFiles = listFilesRecursive(evidenceDir).filter((p) => p !== manifestPath);
  const sealedContents = sealedFiles.map((p) => fs.readFileSync(p, "utf8")).join("\n");
  return {
    row,
    ref: ref!,
    outbox: outbox!,
    evidenceDir,
    manifestPath,
    manifestText,
    manifest,
    sealedFiles,
    sealedContents,
  };
}

let specSeq = 0;
async function runGateProducer(
  f: ProducerFixture,
  gateSpec: GateRunSpec,
  opts: {
    log?: string;
    step?: string;
    workflow?: string;
    attempt?: number;
    artifact?: string;
    fid?: string;
  } = {},
) {
  specSeq += 1;
  const specFile = path.join(f.root, `gate-spec-${specSeq}.json`);
  fs.writeFileSync(specFile, JSON.stringify(gateSpec));
  const prev = process.env.BKIT_GATE_SPEC_FILE;
  vi.stubEnv("BKIT_GATE_SPEC_FILE", specFile);
  try {
    const argv = [
      "tests",
      "run",
      "--gate=bkit:gate:static-unit",
      `--workflow=${opts.workflow ?? "build"}`,
      `--step=${opts.step ?? "build-group-gate-1"}`,
      `--file=${f.status}`,
      `--log=${opts.log ?? f.log}`,
      ...(opts.attempt === undefined ? [] : [`--attempt=${opts.attempt}`]),
      ...(opts.fid === undefined ? [] : [`--fid=${opts.fid}`]),
      ...(opts.artifact === undefined ? [] : [`--artifact=${opts.artifact}`]),
    ];
    return await bkit(f.cwd, ...argv);
  } finally {
    if (prev === undefined) vi.stubEnv("BKIT_GATE_SPEC_FILE", "");
    else vi.stubEnv("BKIT_GATE_SPEC_FILE", prev);
  }
}

async function runFailedGate(
  f: ProducerFixture,
  gateSpec: GateRunSpec,
  opts: {
    log?: string;
    step?: string;
    workflow?: string;
    attempt?: number;
    artifact?: string;
    fid?: string;
  } = {},
) {
  const result = await runGateProducer(f, gateSpec, opts);
  expect(result.code, result.err).toBe(1);
  const capture = validateBoundCapture(f.cwd, result.json.row as Record<string, unknown>);
  return { result, row: result.json.row as Record<string, unknown>, capture };
}

function cleanLockEnv(extra: Record<string, string>): NodeJS.ProcessEnv {
  const env: NodeJS.ProcessEnv = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.startsWith("LOCAL_STACK_LOCK_") || key.startsWith("GIT_")) delete env[key];
  }
  return { ...env, ...extra };
}

function spawnCli(cwd: string, argv: string[], env: NodeJS.ProcessEnv) {
  const child = spawnGroup(requireTsx(), [CLI_ENTRY, ...argv, "--json"], {
    cwd,
    env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  activeChildren.push(child);
  const stdout: Buffer[] = [];
  const stderr: Buffer[] = [];
  child.stdout.on("data", (chunk: Buffer) => stdout.push(chunk));
  child.stderr.on("data", (chunk: Buffer) => stderr.push(chunk));
  const wait = () =>
    new Promise<{ code: number | null; json: Record<string, unknown> | undefined; err: string }>(
      (resolve) => {
        const done = () => {
          const outText = Buffer.concat(stdout).toString("utf8").trim();
          resolve({
            code: child.exitCode,
            json: outText ? (JSON.parse(outText) as Record<string, unknown>) : undefined,
            err: Buffer.concat(stderr).toString("utf8"),
          });
        };
        if (child.exitCode !== null || child.signalCode !== null) done();
        else child.once("close", done);
      },
    );
  return { child, wait };
}

async function stopCli(cli: ReturnType<typeof spawnCli> | undefined): Promise<void> {
  if (cli) await stopGroup(cli.child);
}

async function waitForFile(target: string, timeoutMs = 10_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (!fs.existsSync(target)) {
    if (Date.now() >= deadline) throw new Error(`timed out waiting for ${target}`);
    await delay(20);
  }
}

function interruptSecondEvidenceWrite(armedMarker: string) {
  const realCopy = fs.copyFileSync;
  const realWrite = fs.writeFileSync;
  const marker = `${path.sep}gate-evidence${path.sep}`;
  let writes = 0;
  const maybeFail = (dest: unknown) => {
    if (!fs.existsSync(armedMarker)) return;
    if (typeof dest !== "string" || !dest.includes(marker)) return;
    writes += 1;
    if (writes >= 2) {
      throw Object.assign(new Error("EIO: interrupted capture publication"), { code: "EIO" });
    }
  };
  const copySpy = vi.spyOn(fsModule, "copyFileSync").mockImplementation((...args) => {
    maybeFail(args[1]);
    return realCopy(...args);
  });
  const writeSpy = vi.spyOn(fsModule, "writeFileSync").mockImplementation((...args) => {
    maybeFail(args[0]);
    return realWrite(...args);
  });
  syncBuiltinESMExports();
  return {
    writes: () => writes,
    restore: () => {
      copySpy.mockRestore();
      writeSpy.mockRestore();
      syncBuiltinESMExports();
    },
  };
}

describe("local gate evidence capture", () => {
  it("captures the original local gate generation at completion", async () => {
    const f = producerFixture({ "tests/widget.test.ts": spec({ "displays value": "pass" }) });
    const manyCases = Array.from(
      { length: 102 },
      (_, i) =>
        `<testcase file="tests/widget.test.ts" classname="OriginalSuite" name="case-${String(i).padStart(3, "0")}"><failure message="red-${i}"/></testcase>`,
    ).join("");
    const first = await runFailedGate(f, {
      logLine: "original-gate-log-generation-1",
      reports: { "suite.xml": `<testsuite>${manyCases}</testsuite>` },
    });
    expect(first.row).toMatchObject({
      verdict: "FAIL",
      failures: 102,
      failedTestsTruncated: true,
    });
    expect((first.row.failedTests as string[]).length).toBe(100);
    expect(first.capture.sealedContents).toContain("OriginalSuite");
    expect(first.capture.sealedContents).toContain("case-101");
    expect(first.capture.sealedContents).toContain("original-gate-log-generation-1");

    // Replacing the shared compatibility report and log on disk cannot alter the captured generation.
    fs.writeFileSync(f.log, "replaced-log\n");
    write(
      `${f.log}.reports`,
      "suite.xml",
      '<testsuite><testcase file="tests/widget.test.ts" classname="LaterSuite" name="case-000"><failure message="later"/></testcase></testsuite>',
    );
    const rechecked = validateBoundCapture(f.cwd, first.row);
    expect(rechecked.ref).toEqual(first.capture.ref);
    expect(rechecked.sealedContents).toContain("OriginalSuite");
    expect(rechecked.sealedContents).toContain("case-101");
    expect(rechecked.sealedContents).not.toContain("LaterSuite");

    // Interrupting publication after one real file write preserves the formal result with no partial reference.
    const armed = path.join(f.root, "sync/interrupted-gate-wrote");
    const hook = interruptSecondEvidenceWrite(armed);
    let interrupted: Awaited<ReturnType<typeof runGateProducer>>;
    try {
      interrupted = await runGateProducer(f, {
        wroteMarker: armed,
        logLine: "interrupted-gate-log",
        reports: {
          "a.xml":
            '<testsuite><testcase file="tests/widget.test.ts" classname="InterruptedA" name="one"><failure message="a"/></testcase></testsuite>',
          "b.xml":
            '<testsuite><testcase file="tests/widget.test.ts" classname="InterruptedB" name="two"><failure message="b"/></testcase></testsuite>',
        },
      });
    } finally {
      hook.restore();
    }
    expect(hook.writes()).toBeGreaterThanOrEqual(2);
    expect(interrupted.code).toBe(1);
    expect(interrupted.json.row).toMatchObject({
      verdict: "FAIL",
      exitCode: 1,
      failures: 2,
      failedTests: ["tests/widget.test.ts > one", "tests/widget.test.ts > two"],
    });
    expect(interrupted.json.row).not.toHaveProperty("localEvidence");
    expect(testRunProblem(interrupted.json.row)).toBeNull();

    // A subsequent retry allocates a fresh generation distinct from earlier attempts.
    const retry = await runFailedGate(f, {
      logLine: "retry-gate-log",
      reports: {
        "retry.xml":
          '<testsuite><testcase file="tests/widget.test.ts" classname="RetrySuite" name="displays value"><failure message="retry"/></testcase></testsuite>',
      },
    });
    expect(retry.capture.ref.id).not.toBe(first.capture.ref.id);
    expect(retry.capture.sealedContents).toContain("RetrySuite");
    expect(retry.capture.sealedContents).not.toContain("OriginalSuite");
    expect(retry.capture.sealedContents).not.toContain("InterruptedA");
  });

  it("isolates two overlapping executed gates sharing requested output paths", async () => {
    const f = producerFixture(
      {
        "tests/a.test.ts": spec({ alpha: "pass" }),
        "tests/b.test.ts": spec({ beta1: "pass", beta2: "pass" }),
      },
      { withMachineLock: true },
    );
    const xdgCache = path.join(f.root, "xdg-cache");
    const firstWrote = path.join(f.root, "sync/first-wrote");
    const secondWrote = path.join(f.root, "sync/second-wrote");
    const releaseFirst = path.join(f.root, "sync/release-first");
    const releaseSecond = path.join(f.root, "sync/release-second");
    const spec1 = path.join(f.root, "overlap-spec-1.json");
    const spec2 = path.join(f.root, "overlap-spec-2.json");
    fs.writeFileSync(
      spec1,
      JSON.stringify({
        wroteMarker: firstWrote,
        waitFile: releaseFirst,
        logLine: "overlap-first-private-log",
        reports: {
          "shared.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="FirstSuite" name="alpha"><failure message="one"/></testcase></testsuite>',
        },
      }),
    );
    fs.writeFileSync(
      spec2,
      JSON.stringify({
        wroteMarker: secondWrote,
        waitFile: releaseSecond,
        logLine: "overlap-second-private-log",
        reports: {
          "shared.xml":
            '<testsuite><testcase file="tests/b.test.ts" classname="SecondSuite" name="beta1"><failure message="two"/></testcase><testcase file="tests/b.test.ts" classname="SecondSuite" name="beta2"><failure message="three"/></testcase></testsuite>',
        },
      }),
    );
    const commonArgs = [
      "tests",
      "run",
      "--gate=bkit:gate:static-unit",
      "--workflow=build",
      "--step=build-group-gate-1",
      `--file=${f.status}`,
      `--log=${f.log}`,
    ];
    const run1 = spawnCli(
      f.cwd,
      [...commonArgs, "--who=overlap-1"],
      cleanLockEnv({
        XDG_CACHE_HOME: xdgCache,
        BKIT_TEST_SLOTS: "2",
        BKIT_GATE_SPEC_FILE: spec1,
      }),
    );
    let run2: ReturnType<typeof spawnCli> | undefined;
    try {
      await waitForFile(firstWrote);
      run2 = spawnCli(
        f.cwd,
        [...commonArgs, "--who=overlap-2"],
        cleanLockEnv({
          XDG_CACHE_HOME: xdgCache,
          BKIT_TEST_SLOTS: "2",
          BKIT_GATE_SPEC_FILE: spec2,
        }),
      );
      await waitForFile(secondWrote);
      fs.writeFileSync(releaseFirst, "go\n");
      const res1 = await run1.wait();
      fs.writeFileSync(releaseSecond, "go\n");
      const res2 = await run2.wait();

      expect(res1.code, res1.err).toBe(1);
      expect(res2.code, res2.err).toBe(1);
      const row1 = res1.json!.row as Record<string, unknown>;
      const row2 = res2.json!.row as Record<string, unknown>;
      expect(row1).toMatchObject({
        verdict: "FAIL",
        failures: 1,
        failedTests: ["tests/a.test.ts > alpha"],
      });
      expect(row2).toMatchObject({
        verdict: "FAIL",
        failures: 2,
        failedTests: ["tests/b.test.ts > beta1", "tests/b.test.ts > beta2"],
      });
      const cap1 = validateBoundCapture(f.cwd, row1);
      const cap2 = validateBoundCapture(f.cwd, row2);
      expect(cap1.ref.id).not.toBe(cap2.ref.id);
      expect(cap1.sealedContents).toContain("overlap-first-private-log");
      expect(cap1.sealedContents).toContain("FirstSuite");
      expect(cap1.sealedContents).not.toContain("overlap-second-private-log");
      expect(cap1.sealedContents).not.toContain("SecondSuite");
      expect(cap2.sealedContents).toContain("overlap-second-private-log");
      expect(cap2.sealedContents).toContain("SecondSuite");
      expect(cap2.sealedContents).not.toContain("overlap-first-private-log");
      expect(cap2.sealedContents).not.toContain("FirstSuite");
    } finally {
      fs.mkdirSync(path.dirname(releaseFirst), { recursive: true });
      fs.writeFileSync(releaseFirst, "cleanup\n");
      fs.writeFileSync(releaseSecond, "cleanup\n");
      await stopCli(run1);
      await stopCli(run2);
    }
  });

  it("keeps a queue-only contender from changing another gate's evidence", async () => {
    const f = producerFixture(
      { "tests/a.test.ts": spec({ held: "pass" }) },
      { withMachineLock: true },
    );
    const xdgCache = path.join(f.root, "xdg-cache");
    const holderWrote = path.join(f.root, "sync/holder-wrote");
    const releaseHolder = path.join(f.root, "sync/release-holder");
    const contenderEntered = path.join(f.root, "sync/contender-entered");
    const holderSpec = path.join(f.root, "holder-spec.json");
    const contenderSpec = path.join(f.root, "contender-spec.json");
    fs.writeFileSync(
      holderSpec,
      JSON.stringify({
        wroteMarker: holderWrote,
        waitFile: releaseHolder,
        logLine: "holder-exclusive-log-bytes",
        reports: {
          "shared.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="HolderSuite" name="held"><failure message="holder"/></testcase></testsuite>',
        },
      }),
    );
    fs.writeFileSync(
      contenderSpec,
      JSON.stringify({
        enteredMarker: contenderEntered,
        logLine: "contender-should-never-run",
        reports: {
          "shared.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="ContenderSuite" name="bad"><failure message="contender"/></testcase></testsuite>',
        },
      }),
    );
    const commonArgs = [
      "tests",
      "run",
      "--gate=bkit:gate:static-unit",
      "--workflow=build",
      "--step=build-group-gate-1",
      `--file=${f.status}`,
      `--log=${f.log}`,
    ];
    const holder = spawnCli(
      f.cwd,
      [...commonArgs, "--who=holder-gate", "--lock-wait-s=10"],
      cleanLockEnv({
        XDG_CACHE_HOME: xdgCache,
        BKIT_TEST_SLOTS: "1",
        BKIT_GATE_SPEC_FILE: holderSpec,
      }),
    );
    let contender: ReturnType<typeof spawnCli> | undefined;
    try {
      await waitForFile(holderWrote);
      contender = spawnCli(
        f.cwd,
        [...commonArgs, "--who=contender-gate", "--lock-wait-s=0"],
        cleanLockEnv({
          XDG_CACHE_HOME: xdgCache,
          BKIT_TEST_SLOTS: "1",
          BKIT_GATE_SPEC_FILE: contenderSpec,
        }),
      );
      const contenderRes = await contender.wait();
      expect(contenderRes.code, contenderRes.err).toBe(81);
      expect(contenderRes.json).toMatchObject({
        verdict: null,
        exitCode: 75,
        row: null,
        lockHolder: expect.stringContaining("holder-gate"),
      });
      expect(fs.existsSync(contenderEntered)).toBe(false);

      fs.writeFileSync(releaseHolder, "go\n");
      const holderRes = await holder.wait();
      expect(holderRes.code, holderRes.err).toBe(1);
      const holderRow = holderRes.json!.row as Record<string, unknown>;
      expect(holderRow).toMatchObject({
        verdict: "FAIL",
        failures: 1,
        failedTests: ["tests/a.test.ts > held"],
      });
      const testRunRows = statusRows(f.status).filter((r) => r.type === "test-run");
      expect(testRunRows).toHaveLength(1);
      const holderCap = validateBoundCapture(f.cwd, holderRow);
      expect(holderCap.sealedContents).toContain("holder-exclusive-log-bytes");
      expect(holderCap.sealedContents).toContain("HolderSuite");
      expect(holderCap.sealedContents).not.toContain("[machine-lock]");
      expect(fs.readFileSync(f.log, "utf8")).toContain("holder-exclusive-log-bytes");
      expect(fs.readFileSync(path.join(`${f.log}.reports`, "shared.xml"), "utf8")).toContain(
        "HolderSuite",
      );
    } finally {
      fs.mkdirSync(path.dirname(releaseHolder), { recursive: true });
      fs.writeFileSync(releaseHolder, "cleanup\n");
      await stopCli(holder);
      await stopCli(contender);
    }
  });
});

describe("unchanged failed-file diagnosis", () => {
  async function recordedPair(checkoutLog?: string, beforeGate?: (f: Fixture) => void) {
    const f = diagnosticFixture({
      "a.test.ts": spec({ one: "pass" }),
      "b.test.ts": spec({ two: "pass" }),
    });
    if (checkoutLog) f.log = path.join(f.cwd, checkoutLog);
    write(
      f.cwd,
      "package.json",
      JSON.stringify({ scripts: { ...withTestFile.scripts, "review:gate": "node formal.mjs" } }),
    );
    write(
      f.cwd,
      "formal.mjs",
      `import fs from "node:fs";
for (const [file, name] of [["a.test.ts","one"],["b.test.ts","two"]]) {
  fs.writeFileSync(process.env.BKIT_TEST_REPORT_DIR + "/" + file + ".xml", '<testsuite><testcase file="'+file+'" classname="'+file+'" name="'+name+'"><failure message="red"/></testcase></testsuite>');
}
process.exit(1);`,
    );
    beforeGate?.(f);
    const result = await bkit(
      f.cwd,
      "tests",
      "run",
      "--gate=review:gate",
      "--workflow=build",
      "--step=review",
      "--file=" + f.status,
      "--log=" + f.log,
    );
    expect(result.json.row).toMatchObject({ verdict: "FAIL", failures: 2 });
    return f;
  }

  it("retains the formal count when one report disappears or another report takes its place", async () => {
    const f = await recordedPair();
    expect((await diagnose(f)).json.diagnostic.verdict).toBe("PASS");
    const capture = validateBoundCapture(
      f.cwd,
      statusRows(f.status).find((r) => r.type === "test-run")!,
    );
    const dir = f.log + ".reports";
    const sealedDir = path.join(capture.evidenceDir, "reports");
    fs.renameSync(path.join(dir, "b.test.ts.xml"), path.join(f.root, "saved.xml"));
    fs.renameSync(path.join(sealedDir, "b.test.ts.xml"), path.join(f.root, "saved-sealed.xml"));
    const incomplete = { verdict: "unknown", formalFailures: 2, files: [] };
    expect((await diagnose(f)).json).toMatchObject({
      failing: 1,
      undetermined: 0,
      diagnostic: incomplete,
    });
    fs.copyFileSync(path.join(dir, "a.test.ts.xml"), path.join(dir, "b.test.ts.xml"));
    fs.copyFileSync(path.join(sealedDir, "a.test.ts.xml"), path.join(sealedDir, "b.test.ts.xml"));
    expect((await diagnose(f)).json).toMatchObject({
      failing: 2,
      undetermined: 0,
      diagnostic: incomplete,
    });
    fs.renameSync(dir, path.join(f.root, "unavailable-reports"));
    fs.renameSync(sealedDir, path.join(f.root, "unavailable-sealed-reports"));
    expect((await diagnose(f)).json).toMatchObject({
      verdict: "unknown",
      failing: 0,
      undetermined: 0,
      diagnostic: { ...incomplete, originalCases: [] },
    });
  });

  it("verifies newly generated checkout-relative evidence without exempting sibling files", async () => {
    const f = await recordedPair("evidence/gate.log");
    expect((await diagnose(f)).json.diagnostic).toMatchObject({
      sourceStatus: "verified",
      verdict: "PASS",
    });
    expect((await diagnose(f)).json.diagnostic).toMatchObject({
      sourceStatus: "verified",
      verdict: "PASS",
    });
    write(f.cwd, "evidence/unrelated.mjs", "// new source");
    expect((await diagnose(f)).json.diagnostic).toMatchObject({
      sourceStatus: "changed",
      verdict: "unknown",
      files: [],
    });
    fs.renameSync(path.join(f.cwd, "evidence/unrelated.mjs"), path.join(f.root, "aside.mjs"));
    write(f.log + ".reports", "unrelated.xml", "<config/>");
    expect((await diagnose(f)).json.diagnostic).toMatchObject({
      sourceStatus: "changed",
      verdict: "unknown",
      files: [],
    });
  });

  it("requires the recorded failing names and keeps pre-existing files in the source comparison", async () => {
    const f = await recordedPair("evidence/gate.log");
    const originalStatus = fs.readFileSync(f.status, "utf8");
    fs.writeFileSync(
      f.status,
      originalStatus.replace('"a.test.ts > one"', '"a.test.ts > unrecorded"'),
    );
    expect((await diagnose(f)).json).toMatchObject({
      failing: 2,
      diagnostic: { verdict: "unknown", files: [], evidenceStatus: "unverified" },
    });
    fs.writeFileSync(f.status, originalStatus);
    // With a new workflow run, a pre-existing file at its output path belongs to the tested snapshot.
    fs.appendFileSync(
      f.status,
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:05:00Z" })}\n`,
    );
    fs.writeFileSync(f.log, "pre-existing checkout contents");
    const gate = await bkit(
      f.cwd,
      "tests",
      "run",
      "--gate=review:gate",
      "--workflow=build",
      "--step=review",
      "--file=" + f.status,
      "--log=" + f.log,
    );
    expect(gate.json.row.failures).toBe(2);
    expect((await diagnose(f)).json.diagnostic).toMatchObject({
      evidenceStatus: "complete",
      sourceStatus: "changed",
      verdict: "unknown",
      files: [],
    });
  });

  it("keeps a source file selected as the raw log in the checkout comparison", async () => {
    const f = await recordedPair("evidence/new-source.mjs", (x) => {
      write(x.cwd, "evidence/new-source.mjs", "export const preExisting = true;\n");
    });
    expect((await diagnose(f)).json.diagnostic).toMatchObject({
      evidenceStatus: "complete",
      sourceStatus: "changed",
      verdict: "unknown",
      files: [],
    });
  });

  it("uses tested on a local formal row with no source discriminator", async () => {
    const f = await recordedPair();
    const rows = fs
      .readFileSync(f.status, "utf8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line));
    const local = rows.find((r) => r.type === "test-run");
    delete local.source;
    fs.writeFileSync(f.status, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    expect((await diagnose(f)).json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      sourceCommit: local.tested,
    });
    local.failedTestsTruncated = true;
    fs.writeFileSync(f.status, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    expect((await diagnose(f)).json).toMatchObject({
      failing: 2,
      diagnostic: { verdict: "unknown", files: [] },
    });
    local.failures = null;
    fs.writeFileSync(f.status, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    expect((await diagnose(f)).json).toMatchObject({
      failing: 2,
      undetermined: 0,
      diagnostic: { verdict: "unknown", formalFailures: null, files: [] },
    });
  });

  it("diagnostic comparison preserves an explicit original file during class fallback", async () => {
    for (const comparison of [
      { attribute: ' file="tests/missing.test.ts"', verdict: "unknown" },
      { attribute: ' file="../a.test.ts"', verdict: "unknown" },
      { attribute: ' file="tests/./a.test.ts"', verdict: "PASS" },
      { attribute: "", verdict: "PASS" },
    ]) {
      const f = producerFixture({ "tests/a.test.ts": spec({ works: "pass" }) });
      f.setDiagRunner({
        defaultReport:
          '<testsuite><testcase classname="tests/a.test.ts" name="works" file="tests/a.test.ts"/></testsuite>',
        exitCode: 0,
      });
      await runFailedGate(f, {
        reports: {
          "gate.xml": `<testsuite><testcase classname="tests/a.test.ts" name="works"${comparison.attribute}><failure message="expected one item"/></testcase></testsuite>`,
        },
      });
      const report = path.join(`${f.log}.reports`, "gate.xml");
      const original = [f.log, report, f.status].map((file) => fs.readFileSync(file));
      const r = await diagnose(f);
      expect(r.code).toBe(0);
      expect(r.json.diagnostic, comparison.attribute).toMatchObject({
        verdict: comparison.verdict,
        cause: "unknown",
        files: [{ file: "tests/a.test.ts", verdict: comparison.verdict, exitCode: 0 }],
      });
      expect([f.log, report, f.status].map((file) => fs.readFileSync(file))).toEqual(original);
    }
  });

  it("diagnostic comparison keeps ambiguous original identities unknown", async () => {
    const original =
      '<testcase classname="SuiteA" name="works" file="tests/a.test.ts"><failure message="expected one item"/></testcase>';
    const incomplete =
      '<testcase name="works" file="tests/a.test.ts"><failure message="expected one item"/></testcase>';
    for (const comparison of [
      { failures: original + incomplete, verdict: "unknown" },
      { failures: original + original.replace("one item", "two items"), verdict: "unknown" },
      { failures: original + original, verdict: "unknown" },
    ]) {
      const f = producerFixture({ "tests/a.test.ts": spec({ works: "pass" }) });
      f.setDiagRunner({
        defaultReport:
          '<testsuite><testcase classname="SuiteA" name="works" file="tests/a.test.ts"/></testsuite>',
        exitCode: 0,
      });
      await runFailedGate(f, {
        reports: { "gate.xml": `<testsuite>${comparison.failures}</testsuite>` },
      });
      const before = [f.log, path.join(`${f.log}.reports`, "gate.xml"), f.status].map((file) =>
        fs.readFileSync(file),
      );
      const r = await diagnose(f);
      expect(r.code).toBe(0);
      expect(r.json.diagnostic).toMatchObject({
        verdict: comparison.verdict,
        cause: "unknown",
        files: [{ file: "tests/a.test.ts", verdict: comparison.verdict, exitCode: 0 }],
      });
      expect(
        [f.log, path.join(`${f.log}.reports`, "gate.xml"), f.status].map((file) =>
          fs.readFileSync(file),
        ),
      ).toEqual(before);
    }
  });

  it("diagnostic comparison does not substitute a same-name case from another class", async () => {
    const matching = '<testcase classname="SuiteA" name="works" file="tests/a.test.ts"/>';
    const comparisons = [
      {
        cases: '<testcase classname="SuiteB" name="works" file="tests/a.test.ts"/>',
        verdict: "unknown",
        count: 1,
      },
      {
        cases: '<testcase classname="SuiteA" name="works" file="tests/b.test.ts"/>',
        verdict: "unknown",
        count: 1,
      },
      { cases: matching + matching, verdict: "unknown", count: 2 },
      { cases: matching, verdict: "PASS", count: 1 },
    ];
    for (const comparison of comparisons) {
      const f = producerFixture({ "tests/a.test.ts": spec({ works: "pass" }) });
      const diagnosticReport = `<testsuite>${comparison.cases}</testsuite>`;
      f.setDiagRunner({ defaultReport: diagnosticReport, exitCode: 0 });
      await runFailedGate(f, {
        reports: {
          "gate.xml":
            '<testsuite><testcase classname="SuiteA" name="works" file="tests/a.test.ts"><failure message="expected one item"/></testcase></testsuite>',
        },
      });
      const report = path.join(`${f.log}.reports`, "gate.xml");
      const originalLog = fs.readFileSync(f.log);
      const originalReport = fs.readFileSync(report);
      const originalStatus = fs.readFileSync(f.status);
      const r = await diagnose(f);
      expect(r.code).toBe(0);
      expect(r.json.diagnostic, comparison.cases).toMatchObject({
        verdict: comparison.verdict,
        cause: "unknown",
        files: [{ file: "tests/a.test.ts", verdict: comparison.verdict, exitCode: 0 }],
      });
      expect(r.json.diagnostic.files).toHaveLength(1);
      expect(r.json.diagnostic.files[0].cases).toHaveLength(comparison.count);
      expect(fs.readFileSync(f.log)).toEqual(originalLog);
      expect(fs.readFileSync(report)).toEqual(originalReport);
      expect(fs.readFileSync(f.status)).toEqual(originalStatus);
    }
  });

  it("diagnostic comparison runs each unchanged failed file once", async () => {
    const f = producerFixture({
      "tests/a.test.ts": spec({ x: "pass", y: "pass" }),
      "tests/b.test.ts": spec({ z: "pass" }),
      "tests/unrelated.test.ts": spec({ quiet: "pass" }),
    });
    const callsFile = path.join(f.root, "sync/diagnostic-runs.jsonl");
    f.setDiagRunner({ callsFile });
    await runFailedGate(f, {
      reports: {
        "gate.xml":
          "<testsuite>" +
          '<testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="boom"/></testcase>' +
          '<testcase classname="tests/a.test.ts" name="y" file="tests/a.test.ts"><failure message="boom"/></testcase>' +
          '<testcase classname="tests/b.test.ts" name="z" file="tests/b.test.ts"><failure message="boom"/></testcase>' +
          "</testsuite>",
      },
    });
    const r = await diagnose(f);
    expect(r.code).toBe(0);
    expect(r.json.diagnostic.verdict).toBe("PASS");
    const calls = fs
      .readFileSync(callsFile, "utf8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line));
    expect(calls).toEqual([["tests/a.test.ts"], ["tests/b.test.ts"]]);
    expect(r.json.diagnostic.files.map((row: { file: string }) => row.file)).toEqual([
      "tests/a.test.ts",
      "tests/b.test.ts",
    ]);
  });

  it("diagnostic comparison retains original reports beside its own outcomes", async () => {
    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    const failed = await runFailedGate(f, {
      logLine: "gate output",
      reports: {
        "gate.xml":
          '<testsuite><testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="boom"/></testcase></testsuite>',
      },
    });
    const tested = String(failed.row.tested);
    const report = path.join(`${f.log}.reports`, "gate.xml");
    const originalLog = fs.readFileSync(f.log);
    const originalReport = fs.readFileSync(report);
    fs.copyFileSync(report, path.join(`${f.log}.reports`, "copied.xml"));
    const r = await diagnose(f);
    expect(r.code).toBe(0);
    expect(fs.readFileSync(f.log)).toEqual(originalLog);
    expect(fs.readFileSync(report)).toEqual(originalReport);
    expect(r.json).toMatchObject({ verdict: "none", baseRed: 0, branch: 2 });
    expect(r.json.diagnostic).toMatchObject({
      formalFailures: 1,
      sourceCommit: tested,
      sourceStatus: "verified",
      originalCases: [
        { name: "x", classname: "tests/a.test.ts", state: "failure", message: "boom" },
      ],
    });
    const row = r.json.diagnostic.files[0];
    expect(row).toMatchObject({
      file: "tests/a.test.ts",
      command: ["pnpm", "bkit:test:file", "tests/a.test.ts"],
      verdict: "PASS",
      exitCode: 0,
    });
    expect(path.resolve(row.log)).not.toBe(path.resolve(f.log));
    expect(fs.existsSync(row.log)).toBe(true);
    expect(JSON.parse(fs.readFileSync(f.out, "utf8")).diagnostic).toEqual(r.json.diagnostic);
  });

  it("withholds PASS when a copy could stand in for a second formal failure with the same saved label", async () => {
    const f = diagnosticFixture({ "a.test.ts": spec({ works: "pass" }) });
    gateReport(f, [["a.test.ts", "works"]]);
    const dir = f.log + ".reports";
    const first = path.join(dir, "gate.xml");
    write(dir, "second.xml", fs.readFileSync(first, "utf8").replace("boom", "different failure"));
    recordFailedGate(f);
    fs.copyFileSync(first, path.join(dir, "second.xml"));
    expect((await diagnose(f)).json.diagnostic).toMatchObject({
      formalFailures: 2,
      evidenceStatus: "unverified",
      verdict: "unknown",
      files: [],
    });
  });

  it("keeps an unverified or changed checkout from supplying an unchanged result", async () => {
    const f = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    gateReport(f, [["tests/a.test.ts", "x"]]);
    const absent = await diagnose(f);
    expect(absent.json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "unverified",
      files: [],
    });
    const tested = recordFailedGate(f);
    write(f.cwd, "branch.txt", "edited after gate\n");
    const changed = await diagnose(f);
    expect(changed.json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      sourceCommit: tested,
      files: [],
    });
    expect(fs.existsSync(path.join(f.cwd, "diagnostic-runs.jsonl"))).toBe(false);
  });

  it("cannot verify a comparison when the runner edits the tracked source", async () => {
    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    f.setDiagRunner({
      writeFiles: { [path.join(f.cwd, "branch.txt")]: "edited during rerun\n" },
    });
    await runFailedGate(f, {
      reports: {
        "gate.xml":
          '<testsuite><testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="boom"/></testcase></testsuite>',
      },
    });
    const result = await diagnose(f);
    expect(result.json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [{ verdict: "unknown", exitCode: 0, cases: [{ state: "passed" }] }],
    });
  });

  it("diagnostic comparison keeps missing reports setup failures and unresolved paths unknown", async () => {
    const missing = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    const noReport = await diagnose(missing);
    expect(noReport.code).toBe(0);
    expect(noReport.json.diagnostic.verdict).toBe("unknown");
    const setup = producerFixture({ "tests/a.test.ts": spec({ __no_report: "yes" }) });
    await runFailedGate(setup, {
      reports: {
        "gate.xml":
          '<testsuite><testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="boom"/></testcase></testsuite>',
      },
    });
    const failed = await diagnose(setup);
    expect(failed.code).toBe(0);
    expect(failed.json.diagnostic).toMatchObject({ verdict: "unknown" });
    expect(failed.json.diagnostic.files[0]).toMatchObject({ verdict: "unknown", exitCode: 1 });
    const unresolved = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    const unresolvedCalls = path.join(unresolved.root, "sync/unresolved-calls.jsonl");
    unresolved.setDiagRunner({ callsFile: unresolvedCalls });
    await runFailedGate(unresolved, {
      reports: {
        "gate.xml":
          '<testsuite><testcase classname="tests/missing.test.ts" name="x" file="tests/missing.test.ts"><failure message="boom"/></testcase></testsuite>',
      },
    });
    const absent = await diagnose(unresolved);
    expect(absent.code).toBe(0);
    expect(absent.json.diagnostic.verdict).toBe("unknown");
    expect(fs.existsSync(unresolvedCalls)).toBe(false);
  });

  it("diagnostic assertion messages cannot establish a process timeout or machine-load cause", async () => {
    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    await runFailedGate(f, {
      reports: {
        "gate.xml":
          '<testsuite><testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="expected timeout under load"/></testcase></testsuite>',
      },
    });
    const report = path.join(`${f.log}.reports`, "gate.xml");
    const r = await diagnose(f);
    expect(r.code).toBe(0);
    expect(r.json.diagnostic).toMatchObject({ verdict: "PASS", cause: "unknown" });
    expect(r.json.diagnostic.files[0]).toMatchObject({ verdict: "PASS", exitCode: 0 });
    expect(fs.readFileSync(report, "utf8")).toContain('message="expected timeout under load"');
  });

  it("diagnostic comparison preserves a verified lock wait without a test verdict", async () => {
    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    const waitEntered = path.join(f.root, "sync/lock-wait-runner-entered.jsonl");
    // Configure the lock-status runner before the producer takes its tested snapshot.
    f.setDiagRunner({
      callsFile: waitEntered,
      lockStatus: "lock=tests\noutcome=gave-up\nholder=benign fixture\n",
      exitCode: 75,
    });
    await runFailedGate(f, {
      reports: {
        "gate.xml":
          '<testsuite><testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="boom"/></testcase></testsuite>',
      },
    });
    const r = await diagnose(f);
    expect(r.code).toBe(0);
    expect(r.json.diagnostic.verdict).toBe("unknown");
    expect(r.json.diagnostic).toMatchObject({
      sourceStatus: "verified",
      evidenceStatus: "complete",
      formalFailures: 1,
    });
    expect(r.json.diagnostic.files[0]).toMatchObject({
      file: "tests/a.test.ts",
      verdict: null,
      exitCode: 75,
      lockOutcome: "gave-up",
    });
    expect(
      fs
        .readFileSync(waitEntered, "utf8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line)),
    ).toEqual([["tests/a.test.ts"]]);
    expect(statusRows(f.status).filter((row) => row.type === "test-run")).toEqual([
      expect.objectContaining({ verdict: "FAIL", failures: 1 }),
    ]);

    for (const variant of [
      {
        exitCode: 73,
        lockOutcome: "refused",
        statusLine: "lock=tests\noutcome=refused\nholder=\n",
      },
      {
        exitCode: 124,
        lockOutcome: "held-too-long",
        statusLine: "lock=tests\noutcome=held-too-long\nholder=this run\n",
      },
    ]) {
      const rf = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
      const entered = path.join(rf.root, `sync/lock-${variant.lockOutcome}-entered.jsonl`);
      rf.setDiagRunner({
        callsFile: entered,
        lockStatus: variant.statusLine,
        exitCode: variant.exitCode,
      });
      await runFailedGate(rf, {
        reports: {
          "gate.xml":
            '<testsuite><testcase classname="tests/a.test.ts" name="x" file="tests/a.test.ts"><failure message="boom"/></testcase></testsuite>',
        },
      });
      const res = await diagnose(rf);
      expect(res.code).toBe(0);
      expect(res.json.diagnostic).toMatchObject({
        verdict: "unknown",
        sourceStatus: "verified",
        evidenceStatus: "complete",
        formalFailures: 1,
      });
      expect(res.json.diagnostic.files[0]).toMatchObject({
        file: "tests/a.test.ts",
        verdict: null,
        exitCode: variant.exitCode,
        lockOutcome: variant.lockOutcome,
      });
      expect(fs.existsSync(entered)).toBe(true);
      expect(statusRows(rf.status).filter((row) => row.type === "test-run")).toEqual([
        expect.objectContaining({ verdict: "FAIL", failures: 1 }),
      ]);
    }

    // Synthetic legacy rows without bound capture remain unknown without entering the runner.
    const legacy = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    gateReport(legacy, [["tests/a.test.ts", "x"]]);
    recordFailedGate(legacy);
    const legacyRes = await diagnose(legacy);
    expect(legacyRes.code).toBe(0);
    expect(legacyRes.json.diagnostic).toMatchObject({
      verdict: "unknown",
      evidenceStatus: "unverified",
      formalFailures: 1,
      files: [],
    });
    expect(fs.existsSync(path.join(legacy.cwd, "diagnostic-runs.jsonl"))).toBe(false);
  });

  it("does not attribute a later report generation to the original suite", async () => {
    const f = producerFixture({ "tests/widget.test.ts": spec({ "displays value": "pass" }) });
    const first = await runFailedGate(f, {
      logLine: "original-suite-failure",
      reports: {
        "suite.xml":
          '<testsuite><testcase file="tests/widget.test.ts" classname="OriginalSuite" name="displays value"><failure message="original red"/></testcase></testsuite>',
      },
    });
    expect(first.row).toMatchObject({
      verdict: "FAIL",
      failures: 1,
      failedTests: ["tests/widget.test.ts > displays value"],
    });

    // Replace the shared compatibility report and log on disk with a later suite sharing the display name.
    fs.writeFileSync(f.log, "later-suite-failure\n");
    write(
      `${f.log}.reports`,
      "suite.xml",
      '<testsuite><testcase file="tests/widget.test.ts" classname="LaterSuite" name="displays value"><failure message="later red"/></testcase></testsuite>',
    );

    // A diagnostic rerun that passes only LaterSuite cannot satisfy the captured OriginalSuite failure.
    f.setDiagRunner({
      defaultReport:
        '<testsuite><testcase file="tests/widget.test.ts" classname="LaterSuite" name="displays value"/></testsuite>',
      exitCode: 0,
    });
    const wrongSuite = await diagnose(f);
    expect(wrongSuite.code).toBe(0);
    expect(wrongSuite.json.diagnostic).toMatchObject({
      verdict: "unknown",
      cause: "unknown",
      formalFailures: 1,
      sourceStatus: "verified",
      evidenceStatus: "complete",
      originalCases: [
        expect.objectContaining({
          file: "tests/widget.test.ts",
          classname: "OriginalSuite",
          name: "displays value",
          state: "failure",
        }),
      ],
    });
    expect(wrongSuite.json.diagnostic.files).toEqual([
      expect.objectContaining({
        file: "tests/widget.test.ts",
        verdict: "unknown",
        exitCode: 0,
      }),
    ]);

    // When the rerun proves OriginalSuite passed, the bound capture still identifies OriginalSuite.
    f.setDiagRunner({
      defaultReport:
        '<testsuite><testcase file="tests/widget.test.ts" classname="OriginalSuite" name="displays value"/></testsuite>',
      exitCode: 0,
    });
    const provenOriginal = await diagnose(f);
    expect(provenOriginal.code).toBe(0);
    expect(provenOriginal.json.diagnostic).toMatchObject({
      verdict: "PASS",
      cause: "unknown",
      formalFailures: 1,
      sourceStatus: "verified",
      evidenceStatus: "complete",
      originalCases: [
        expect.objectContaining({
          file: "tests/widget.test.ts",
          classname: "OriginalSuite",
          name: "displays value",
        }),
      ],
    });
  });

  it("compares distinct classes in one file with one runner invocation", async () => {
    const f = producerFixture({ "tests/alpha.test.ts": spec({ "returns a value": "pass" }) });
    const callsFile = path.join(f.root, "sync/distinct-classes-calls.jsonl");
    const failed = await runFailedGate(f, {
      reports: {
        "suite.xml":
          "<testsuite>" +
          '<testcase file="tests/alpha.test.ts" classname="group-one" name="returns a value"><failure message="one"/></testcase>' +
          '<testcase file="tests/alpha.test.ts" classname="group-two" name="returns a value"><failure message="two"/></testcase>' +
          "</testsuite>",
      },
    });
    expect(failed.row).toMatchObject({
      verdict: "FAIL",
      failures: 2,
      failedTests: ["tests/alpha.test.ts > returns a value"],
    });

    f.setDiagRunner({
      callsFile,
      defaultReport:
        "<testsuite>" +
        '<testcase file="tests/alpha.test.ts" classname="group-one" name="returns a value"/>' +
        '<testcase file="tests/alpha.test.ts" classname="group-two" name="returns a value"/>' +
        "</testsuite>",
      exitCode: 0,
    });
    const bothPass = await diagnose(f);
    expect(bothPass.code).toBe(0);
    expect(
      fs
        .readFileSync(callsFile, "utf8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line)),
    ).toEqual([["tests/alpha.test.ts"]]);
    expect(bothPass.json.diagnostic).toMatchObject({
      verdict: "PASS",
      cause: "unknown",
      sourceStatus: "verified",
      evidenceStatus: "complete",
      formalFailures: 2,
      originalCases: [
        expect.objectContaining({
          file: "tests/alpha.test.ts",
          classname: "group-one",
          name: "returns a value",
        }),
        expect.objectContaining({
          file: "tests/alpha.test.ts",
          classname: "group-two",
          name: "returns a value",
        }),
      ],
      files: [
        expect.objectContaining({
          file: "tests/alpha.test.ts",
          verdict: "PASS",
          exitCode: 0,
          cases: [
            expect.objectContaining({ classname: "group-one", state: "passed" }),
            expect.objectContaining({ classname: "group-two", state: "passed" }),
          ],
        }),
      ],
    });

    // When one class passes and the other still fails, one file run reports both observations and FAIL.
    fs.rmSync(callsFile, { force: true });
    f.setDiagRunner({
      callsFile,
      defaultReport:
        "<testsuite>" +
        '<testcase file="tests/alpha.test.ts" classname="group-one" name="returns a value"/>' +
        '<testcase file="tests/alpha.test.ts" classname="group-two" name="returns a value"><failure message="still red"/></testcase>' +
        "</testsuite>",
      exitCode: 1,
    });
    const splitOutcome = await diagnose(f);
    expect(splitOutcome.code).toBe(0);
    expect(
      fs
        .readFileSync(callsFile, "utf8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line)),
    ).toEqual([["tests/alpha.test.ts"]]);
    expect(splitOutcome.json.diagnostic).toMatchObject({
      verdict: "FAIL",
      cause: "unknown",
      sourceStatus: "verified",
      evidenceStatus: "complete",
      formalFailures: 2,
      files: [
        expect.objectContaining({
          file: "tests/alpha.test.ts",
          verdict: "FAIL",
          exitCode: 1,
          cases: [
            expect.objectContaining({ classname: "group-one", state: "passed" }),
            expect.objectContaining({ classname: "group-two", state: "failure" }),
          ],
        }),
      ],
    });
  });

  it("keeps formal counts when original evidence is incomplete or legacy", async () => {
    // 1. Legacy synthetic row without localEvidence preserves formal count and skips the runner.
    const legacy = diagnosticFixture({
      "tests/a.test.ts": spec({ one: "pass" }),
      "tests/b.test.ts": spec({ two: "pass" }),
    });
    gateReport(legacy, [
      ["tests/a.test.ts", "one"],
      ["tests/b.test.ts", "two"],
    ]);
    const legacyTested = recordFailedGate(legacy);
    const legacyBefore = fs.readFileSync(legacy.status, "utf8");
    const legacyRes = await diagnose(legacy);
    expect(legacyRes.code).toBe(0);
    expect(legacyRes.json.diagnostic).toMatchObject({
      verdict: "unknown",
      cause: "unknown",
      sourceCommit: legacyTested,
      evidenceStatus: "unverified",
      formalFailures: 2,
      files: [],
    });
    expect(fs.existsSync(path.join(legacy.cwd, "diagnostic-runs.jsonl"))).toBe(false);
    expect(fs.readFileSync(legacy.status, "utf8")).toBe(legacyBefore);

    // 2. Removing one sealed report from a 2-failure capture preserves formalFailures = 2 and runs nothing.
    const partial = producerFixture({
      "tests/a.test.ts": spec({ one: "pass" }),
      "tests/b.test.ts": spec({ two: "pass" }),
    });
    const partialCalls = path.join(partial.root, "sync/partial-calls.jsonl");
    partial.setDiagRunner({ callsFile: partialCalls });
    const twoFailed = await runFailedGate(partial, {
      reports: {
        "a.xml":
          '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="one"><failure message="a"/></testcase></testsuite>',
        "b.xml":
          '<testsuite><testcase file="tests/b.test.ts" classname="SuiteB" name="two"><failure message="b"/></testcase></testsuite>',
      },
    });
    const sealedXml = twoFailed.capture.sealedFiles.filter((p) => p.endsWith(".xml"));
    expect(sealedXml.length).toBeGreaterThanOrEqual(2);
    fs.rmSync(sealedXml[1]!, { force: true });
    const partialRes = await diagnose(partial);
    expect(partialRes.code).toBe(0);
    expect(partialRes.json.diagnostic).toMatchObject({
      verdict: "unknown",
      evidenceStatus: "unverified",
      formalFailures: 2,
      files: [],
    });
    expect(fs.existsSync(partialCalls)).toBe(false);

    // 3. Genuine >100-failure capture is comparable, while mutating failedTestsTruncated on status.jsonl mismatches.
    const large = producerFixture({ "tests/a.test.ts": spec({ c000: "pass" }) });
    const xml101 = Array.from(
      { length: 101 },
      (_, i) =>
        `<testcase file="tests/a.test.ts" classname="BulkSuite" name="c${String(i).padStart(3, "0")}"><failure message="f${i}"/></testcase>`,
    ).join("");
    const pass101 = Array.from(
      { length: 101 },
      (_, i) =>
        `<testcase file="tests/a.test.ts" classname="BulkSuite" name="c${String(i).padStart(3, "0")}"/>`,
    ).join("");
    large.setDiagRunner({ defaultReport: `<testsuite>${pass101}</testsuite>`, exitCode: 0 });
    const largeGate = await runFailedGate(large, {
      reports: { "bulk.xml": `<testsuite>${xml101}</testsuite>` },
    });
    expect(largeGate.row).toMatchObject({ failures: 101, failedTestsTruncated: true });
    const largeOk = await diagnose(large);
    expect(largeOk.code).toBe(0);
    expect(largeOk.json.diagnostic).toMatchObject({
      verdict: "PASS",
      evidenceStatus: "complete",
      formalFailures: 101,
    });

    const largeRows = statusRows(large.status);
    const largeRow = largeRows.find((r) => r.type === "test-run")!;
    delete largeRow.failedTestsTruncated;
    fs.writeFileSync(large.status, largeRows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    const largeTampered = await diagnose(large);
    expect(largeTampered.code).toBe(0);
    expect(largeTampered.json.diagnostic).toMatchObject({
      verdict: "unknown",
      evidenceStatus: "unverified",
      formalFailures: 101,
      files: [],
    });

    // 4. Gate failure without any JUnit report preserves formalFailures = null and unknown evidence.
    const noXml = producerFixture({ "tests/a.test.ts": spec({ one: "pass" }) });
    const noXmlGate = await runGateProducer(noXml, {
      logLine: "crashed-before-junit",
      exitCode: 1,
    });
    expect(noXmlGate.code).toBe(1);
    expect(noXmlGate.json.row).toMatchObject({ verdict: "FAIL", failures: null });
    const noXmlRes = await diagnose(noXml);
    expect(noXmlRes.code).toBe(0);
    expect(noXmlRes.json.diagnostic).toMatchObject({
      verdict: "unknown",
      evidenceStatus: "unverified",
      formalFailures: null,
      files: [],
    });
  });

  it("returns unknown for two formal failures sharing one journal and normalized log", async () => {
    const f = producerFixture({ "tests/widget.test.ts": spec({ "displays value": "pass" }) });
    const callsFile = path.join(f.root, "sync/ambiguous-journal-calls.jsonl");
    f.setDiagRunner({
      callsFile,
      defaultReport:
        '<testsuite><testcase file="tests/widget.test.ts" classname="LaterSuite" name="displays value"/></testsuite>',
      exitCode: 0,
    });

    const first = await runFailedGate(
      f,
      {
        logLine: "first-failure-same-journal",
        reports: {
          "suite.xml":
            '<testsuite><testcase file="tests/widget.test.ts" classname="OriginalSuite" name="displays value"><failure message="first"/></testcase></testsuite>',
        },
      },
      { log: f.log },
    );
    const nonNormalizedSameLog = path.join(path.dirname(f.log), ".", path.basename(f.log));
    const second = await runFailedGate(
      f,
      {
        logLine: "second-failure-same-journal",
        reports: {
          "suite.xml":
            '<testsuite><testcase file="tests/widget.test.ts" classname="LaterSuite" name="displays value"><failure message="second"/></testcase></testsuite>',
        },
      },
      { log: nonNormalizedSameLog },
    );

    expect(first.capture.ref.id).not.toBe(second.capture.ref.id);
    const beforeStatusDigest = fileHash(f.status);
    const beforeCap1Digests = [first.capture.manifestPath, ...first.capture.sealedFiles].map(
      (p) => [p, fileHash(p)] as const,
    );
    const beforeCap2Digests = [second.capture.manifestPath, ...second.capture.sealedFiles].map(
      (p) => [p, fileHash(p)] as const,
    );

    const r = await diagnose(f);
    expect(r.code).toBe(0);
    expect(r.json.diagnostic).toMatchObject({
      verdict: "unknown",
      cause: "unknown",
      sourceCommit: null,
      sourceStatus: "unverified",
      evidenceStatus: "unverified",
      formalFailures: null,
      originalCases: [],
      files: [],
    });
    expect(fs.existsSync(callsFile)).toBe(false);
    expect(fileHash(f.status)).toBe(beforeStatusDigest);
    expect(
      statusRows(f.status)
        .filter((row) => row.type === "test-run")
        .map((row) => ({ verdict: row.verdict, failures: row.failures })),
    ).toEqual([
      { verdict: "FAIL", failures: 1 },
      { verdict: "FAIL", failures: 1 },
    ]);
    for (const [p, digest] of [...beforeCap1Digests, ...beforeCap2Digests]) {
      expect(fileHash(p)).toBe(digest);
    }
  });

  it("keeps gate generations separate across resume and reused log retries", async () => {
    const f = producerFixture({ "tests/widget.test.ts": spec({ "displays value": "pass" }) });
    const callsFile = path.join(f.root, "sync/resume-retry-calls.jsonl");

    // Prior workflow run fails and closes.
    const prior = await runFailedGate(f, {
      logLine: "closed-run-failure",
      reports: {
        "suite.xml":
          '<testsuite><testcase file="tests/widget.test.ts" classname="ClosedRunSuite" name="displays value"><failure message="closed"/></testcase></testsuite>',
      },
    });
    fs.appendFileSync(
      f.status,
      `${JSON.stringify({ type: "workflow-failed", workflow: "build", at: "2026-11-09T00:01:00Z" })}\n` +
        `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:02:00Z" })}\n`,
    );

    // Before any current-run failure, the closed-run row outside the active boundary cannot supply its capture.
    f.setDiagRunner({
      callsFile,
      defaultReport:
        '<testsuite><testcase file="tests/widget.test.ts" classname="ClosedRunSuite" name="displays value"/></testsuite>',
      exitCode: 0,
    });
    const beforeCurrent = await diagnose(f);
    expect(beforeCurrent.code).toBe(0);
    expect(beforeCurrent.json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "unverified",
      evidenceStatus: "unverified",
      formalFailures: null,
      originalCases: [],
      files: [],
    });
    expect(fs.existsSync(callsFile)).toBe(false);

    // One unambiguous candidate in the active resumed run selects its own capture even if shared XML is overwritten.
    const currentOne = await runFailedGate(f, {
      logLine: "resumed-run-first",
      reports: {
        "suite.xml":
          '<testsuite><testcase file="tests/widget.test.ts" classname="ResumedSuiteOne" name="displays value"><failure message="r1"/></testcase></testsuite>',
      },
    });
    write(
      `${f.log}.reports`,
      "suite.xml",
      '<testsuite><testcase file="tests/widget.test.ts" classname="ClosedRunSuite" name="displays value"><failure message="stale"/></testcase></testsuite>',
    );
    f.setDiagRunner({
      callsFile,
      defaultReport:
        '<testsuite><testcase file="tests/widget.test.ts" classname="ResumedSuiteOne" name="displays value"/></testsuite>',
      exitCode: 0,
    });
    const singleSelected = await diagnose(f);
    expect(singleSelected.code).toBe(0);
    expect(singleSelected.json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
      formalFailures: 1,
      originalCases: [expect.objectContaining({ classname: "ResumedSuiteOne" })],
    });
    expect(fs.existsSync(callsFile)).toBe(true);

    // A retry in the same active run reusing --log leaves two current candidates and becomes ambiguous.
    fs.rmSync(callsFile, { force: true });
    const currentTwo = await runFailedGate(f, {
      logLine: "resumed-run-second",
      reports: {
        "suite.xml":
          '<testsuite><testcase file="tests/widget.test.ts" classname="ResumedSuiteTwo" name="displays value"><failure message="r2"/></testcase></testsuite>',
      },
    });
    f.setDiagRunner({
      callsFile,
      defaultReport:
        '<testsuite><testcase file="tests/widget.test.ts" classname="ResumedSuiteTwo" name="displays value"/></testsuite>',
      exitCode: 0,
    });
    const afterRetry = await diagnose(f);
    expect(afterRetry.code).toBe(0);
    expect(afterRetry.json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceCommit: null,
      sourceStatus: "unverified",
      evidenceStatus: "unverified",
      formalFailures: null,
      originalCases: [],
      files: [],
    });
    expect(fs.existsSync(callsFile)).toBe(false);
    expect(
      new Set([prior.capture.ref.id, currentOne.capture.ref.id, currentTwo.capture.ref.id]).size,
    ).toBe(3);
  });

  it("recognizes passing reports and custom logs by captured provenance", async () => {
    const f = producerFixture({
      "tests/a.test.ts": spec({ red1: "pass", red2: "pass" }),
      "tests/ok.test.ts": spec({ ok: "pass" }),
    });
    const callsFile = path.join(f.root, "sync/provenance-calls.jsonl");
    f.setDiagRunner({ callsFile });
    const relLog = "evidence/gate.txt";
    const relArtifact = "docs/plans/202611/logs/1-x/gate-1.md";
    const gate = await runFailedGate(
      f,
      {
        logLine: "custom-extension-log-line",
        reports: {
          "unit-pass.xml":
            '<testsuite><testcase file="tests/ok.test.ts" classname="tests/ok.test.ts" name="ok"/></testsuite>',
          "int-fail.xml":
            "<testsuite>" +
            '<testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="red1"><failure message="one"/></testcase>' +
            '<testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="red2"><failure message="two"/></testcase>' +
            "</testsuite>",
        },
      },
      { log: relLog, artifact: relArtifact, fid: "1-x" },
    );
    expect(fs.existsSync(path.join(f.cwd, relLog))).toBe(true);
    expect(fs.existsSync(path.join(f.cwd, `${relLog}.reports`, "unit-pass.xml"))).toBe(true);
    expect(fs.existsSync(path.join(f.cwd, relArtifact))).toBe(true);
    // Checkout-relative evidence/... remains visible to changedBetween without altering BOOKKEEPING_PATHS.
    const diff = changedBetween(f.cwd, String(gate.row.tested));
    expect(diff?.files).toEqual(
      expect.arrayContaining([
        "evidence/gate.txt",
        "evidence/gate.txt.reports/int-fail.xml",
        "evidence/gate.txt.reports/unit-pass.xml",
      ]),
    );

    const r = await bkit(
      f.cwd,
      "tests",
      "base",
      `--log=${relLog}`,
      `--file=${f.status}`,
      "--workflow=build",
      `--out=${f.out}`,
      "--diagnose",
    );
    expect(r.code).toBe(0);
    expect(r.json.diagnostic).toMatchObject({
      verdict: "PASS",
      cause: "unknown",
      sourceStatus: "verified",
      evidenceStatus: "complete",
      formalFailures: 2,
      files: [expect.objectContaining({ file: "tests/a.test.ts", verdict: "PASS", exitCode: 0 })],
    });
    expect(
      fs
        .readFileSync(callsFile, "utf8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line)),
    ).toEqual([["tests/a.test.ts"]]);
  });

  it("recognizes an unchanged prior diagnostic output on the next invocation", async () => {
    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    const relLog = "evidence/gate.log";
    const relOut1 = "evidence/diag-check-1.json";
    const relOut2 = "evidence/diag-check-2.json";
    const gate = await runFailedGate(
      f,
      {
        logLine: "prior-out-gate",
        reports: {
          "gate.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
        },
      },
      { log: relLog },
    );

    const first = await bkit(
      f.cwd,
      "tests",
      "base",
      `--log=${relLog}`,
      `--file=${f.status}`,
      "--workflow=build",
      `--out=${relOut1}`,
      "--diagnose",
    );
    expect(first.code).toBe(0);
    expect(first.json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
    });
    expect(changedBetween(f.cwd, String(gate.row.tested))?.files).toContain(relOut1);

    // Repeating with the same checkout-relative --out recognizes the first diagnostic's proven output.
    const second = await bkit(
      f.cwd,
      "tests",
      "base",
      `--log=${relLog}`,
      `--file=${f.status}`,
      "--workflow=build",
      `--out=${relOut1}`,
      "--diagnose",
    );
    expect(second.code).toBe(0);
    expect(second.json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
    });

    // A third call writing a second checkout-relative --out also recognizes the unchanged prior output.
    const third = await bkit(
      f.cwd,
      "tests",
      "base",
      `--log=${relLog}`,
      `--file=${f.status}`,
      "--workflow=build",
      `--out=${relOut2}`,
      "--diagnose",
    );
    expect(third.code).toBe(0);
    expect(third.json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
    });

    // Modifying a recorded --out invalidates unchanged-source verification before overwriting it.
    fs.appendFileSync(path.join(f.cwd, relOut1), "// edited by hand\n");
    const editedPriorOut = await bkit(
      f.cwd,
      "tests",
      "base",
      `--log=${relLog}`,
      `--file=${f.status}`,
      "--workflow=build",
      `--out=${relOut1}`,
      "--diagnose",
    );
    expect(editedPriorOut.code).toBe(0);
    expect(editedPriorOut.json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [],
    });

    // An unrecorded checkout-relative file at --out without a prior diagnostic receipt is rejected.
    const fUnrecorded = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    await runFailedGate(
      fUnrecorded,
      {
        reports: {
          "gate.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
        },
      },
      { log: relLog },
    );
    write(fUnrecorded.cwd, relOut1, '{"forged":true}\n');
    const forged = await bkit(
      fUnrecorded.cwd,
      "tests",
      "base",
      `--log=${relLog}`,
      `--file=${fUnrecorded.status}`,
      "--workflow=build",
      `--out=${relOut1}`,
      "--diagnose",
    );
    expect(forged.code).toBe(0);
    expect(forged.json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [],
    });
  });

  it("rejects source edits and unsafe generated output claims", async () => {
    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    const callsFile = path.join(f.root, "sync/unsafe-claims-calls.jsonl");
    f.setDiagRunner({ callsFile });
    const relLog = "evidence/gate.log";
    const relArtifact = "docs/plans/202611/logs/1-x/gate-1.md";
    const gate = await runFailedGate(
      f,
      {
        logLine: "proven-gate-log",
        reports: {
          "gate.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
        },
      },
      { log: relLog, artifact: relArtifact, fid: "1-x" },
    );
    const runDiag = () =>
      bkit(
        f.cwd,
        "tests",
        "base",
        `--log=${relLog}`,
        `--file=${f.status}`,
        "--workflow=build",
        `--out=${f.out}`,
        "--diagnose",
      );

    expect((await runDiag()).json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
    });
    fs.rmSync(callsFile, { force: true });

    const logFull = path.join(f.cwd, relLog);
    const reportFull = path.join(f.cwd, `${relLog}.reports`, "gate.xml");
    const artifactFull = path.join(f.cwd, relArtifact);
    const branchFull = path.join(f.cwd, "branch.txt");
    const savedLog = fs.readFileSync(logFull);
    const savedReport = fs.readFileSync(reportFull);
    const savedArtifact = fs.readFileSync(artifactFull);
    const savedBranch = fs.readFileSync(branchFull);

    // 1. Tampering --artifact under docs/plans/ (filtered by changedBetween) still invalidates sourceStatus.
    fs.appendFileSync(artifactFull, "\ntampered bookkeeping artifact\n");
    const postTamperDiff = changedBetween(f.cwd, String(gate.row.tested))!;
    expect(postTamperDiff.files).not.toContain(relArtifact);
    expect((await runDiag()).json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [],
    });
    expect(fs.existsSync(callsFile)).toBe(false);
    fs.writeFileSync(artifactFull, savedArtifact);

    // 2. Modified generated log bytes prevent comparison.
    fs.appendFileSync(logFull, "edited output bytes\n");
    expect((await runDiag()).json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [],
    });
    expect(fs.existsSync(callsFile)).toBe(false);
    fs.writeFileSync(logFull, savedLog);

    // 3. Modified generated XML report bytes prevent comparison.
    fs.appendFileSync(reportFull, "<!-- edited xml -->\n");
    expect((await runDiag()).json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [],
    });
    expect(fs.existsSync(callsFile)).toBe(false);
    fs.writeFileSync(reportFull, savedReport);

    // 4. Executable bit on a generated output is rejected as unsafe.
    fs.chmodSync(logFull, 0o755);
    expect((await runDiag()).json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [],
    });
    expect(fs.existsSync(callsFile)).toBe(false);
    fs.chmodSync(logFull, 0o644);

    // 5. Symlink at a generated output path (even pointing to identical bytes) is rejected.
    const symlinkTarget = path.join(f.root, "external-log-copy.log");
    fs.writeFileSync(symlinkTarget, savedLog);
    fs.rmSync(logFull, { force: true });
    fs.symlinkSync(symlinkTarget, logFull);
    expect((await runDiag()).json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [],
    });
    expect(fs.existsSync(callsFile)).toBe(false);
    fs.rmSync(logFull, { force: true });
    fs.writeFileSync(logFull, savedLog);

    // 6. Real source edit prevents comparison; restoring returns to verified PASS.
    fs.writeFileSync(branchFull, "real source edit\n");
    expect((await runDiag()).json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [],
    });
    expect(fs.existsSync(callsFile)).toBe(false);
    fs.writeFileSync(branchFull, savedBranch);
    expect((await runDiag()).json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
    });

    // 7. Naming a tracked source file as --log records its preimage and refuses to exempt the overwrite.
    const fTracked = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    const trackedCalls = path.join(fTracked.root, "sync/tracked-collision-calls.jsonl");
    fTracked.setDiagRunner({ callsFile: trackedCalls });
    write(fTracked.cwd, "evidence/tracked-source.log", "committed source content\n");
    git(fTracked.cwd, "add", "evidence/tracked-source.log");
    git(fTracked.cwd, "commit", "-q", "-m", "tracked-log-collision");
    await runFailedGate(
      fTracked,
      {
        logLine: "gate overwrote tracked file",
        reports: {
          "gate.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
        },
      },
      { log: "evidence/tracked-source.log" },
    );
    const collisionRes = await bkit(
      fTracked.cwd,
      "tests",
      "base",
      "--log=evidence/tracked-source.log",
      `--file=${fTracked.status}`,
      "--workflow=build",
      `--out=${fTracked.out}`,
      "--diagnose",
    );
    expect(collisionRes.code).toBe(0);
    expect(collisionRes.json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [],
    });
    expect(fs.existsSync(trackedCalls)).toBe(false);
  });

  it("invalidates passing observations when source or capture changes during comparison", async () => {
    // 1. Tracked source mutated mid-run invalidates provisional PASS while preserving observations.
    const fSource = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    await runFailedGate(
      fSource,
      {
        reports: {
          "gate.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"><failure message="boom"/></testcase></testsuite>',
        },
      },
      { log: "evidence/gate.log" },
    );
    fSource.setDiagRunner({
      writeFiles: { [path.join(fSource.cwd, "branch.txt")]: "mutated mid comparison\n" },
      defaultReport:
        '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"/></testsuite>',
      exitCode: 0,
    });
    const sourceMutated = await bkit(
      fSource.cwd,
      "tests",
      "base",
      "--log=evidence/gate.log",
      `--file=${fSource.status}`,
      "--workflow=build",
      `--out=${fSource.out}`,
      "--diagnose",
    );
    expect(sourceMutated.code).toBe(0);
    expect(sourceMutated.json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [
        expect.objectContaining({
          file: "tests/a.test.ts",
          verdict: "unknown",
          exitCode: 0,
          cases: [expect.objectContaining({ name: "x", state: "passed" })],
        }),
      ],
    });

    // 2. Bookkeeping --artifact under docs/plans/ mutated mid-run also invalidates provisional PASS.
    const fArtifact = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    const relArtifact = "docs/plans/202611/logs/1-x/gate-1.md";
    await runFailedGate(
      fArtifact,
      {
        reports: {
          "gate.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"><failure message="boom"/></testcase></testsuite>',
        },
      },
      { log: "evidence/gate.log", artifact: relArtifact, fid: "1-x" },
    );
    fArtifact.setDiagRunner({
      writeFiles: { [path.join(fArtifact.cwd, relArtifact)]: "tampered artifact mid-run\n" },
      defaultReport:
        '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"/></testsuite>',
      exitCode: 0,
    });
    const artifactMutated = await bkit(
      fArtifact.cwd,
      "tests",
      "base",
      "--log=evidence/gate.log",
      `--file=${fArtifact.status}`,
      "--workflow=build",
      `--out=${fArtifact.out}`,
      "--diagnose",
    );
    expect(artifactMutated.code).toBe(0);
    expect(artifactMutated.json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [
        expect.objectContaining({
          file: "tests/a.test.ts",
          verdict: "unknown",
          exitCode: 0,
          cases: [expect.objectContaining({ name: "x", state: "passed" })],
        }),
      ],
    });

    // 3. Captured private evidence mutated mid-run invalidates provisional PASS and marks evidence unverified.
    const fCapture = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    const gateCapture = await runFailedGate(
      fCapture,
      {
        reports: {
          "gate.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"><failure message="boom"/></testcase></testsuite>',
        },
      },
      { log: "evidence/gate.log" },
    );
    const sealedXml = gateCapture.capture.sealedFiles.find((p) => p.endsWith(".xml"))!;
    expect(sealedXml).toBeTruthy();
    fCapture.setDiagRunner({
      writeFiles: {
        [sealedXml]:
          '<testsuite><testcase file="tests/a.test.ts" classname="TamperedSuite" name="x"><failure message="boom"/></testcase></testsuite>',
      },
      defaultReport:
        '<testsuite><testcase file="tests/a.test.ts" classname="SuiteA" name="x"/></testsuite>',
      exitCode: 0,
    });
    const captureMutated = await bkit(
      fCapture.cwd,
      "tests",
      "base",
      "--log=evidence/gate.log",
      `--file=${fCapture.status}`,
      "--workflow=build",
      `--out=${fCapture.out}`,
      "--diagnose",
    );
    expect(captureMutated.code).toBe(0);
    expect(captureMutated.json.diagnostic).toMatchObject({
      verdict: "unknown",
      evidenceStatus: "unverified",
      files: [
        expect.objectContaining({
          file: "tests/a.test.ts",
          verdict: "unknown",
          exitCode: 0,
          cases: [expect.objectContaining({ name: "x", state: "passed" })],
        }),
      ],
    });
  });
});

describe("bkit tests base", () => {
  it("reports all from a local run at the merge-base", async () => {
    const f = fixture({
      baseFiles: {
        "tests/a.test.ts": spec({ x: "fail", y: "fail", ok: "pass" }),
        "tests/b.test.ts": spec({ z: "fail" }),
      },
    });
    gateReport(f, [
      ["tests/a.test.ts", "x"],
      ["tests/a.test.ts", "y"],
      ["tests/b.test.ts", "z"],
    ]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      verdict: "all",
      reason: null,
      base: f.base,
      source: "local",
      failing: 3,
      baseRed: 3,
      branch: 0,
      undetermined: 0,
    });
    expect(JSON.parse(fs.readFileSync(f.out, "utf-8"))).toMatchObject({
      verdict: "all",
      baseRed: 3,
    });
    expect(registeredWorktrees(f)).toHaveLength(1);
  });

  it("a failing file absent at the base commit is the branch's", async () => {
    const f = fixture({
      baseFiles: { "tests/a.test.ts": spec({ x: "fail" }) },
      branchFiles: { "tests/new.test.ts": spec({ n: "fail" }) },
    });
    gateReport(f, [["tests/new.test.ts", "n"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      verdict: "none",
      failing: 1,
      baseRed: 0,
      branch: 1,
      undetermined: 0,
    });
    expect(r.json.cases).toEqual([
      expect.objectContaining({ name: "n", file: "tests/new.test.ts", atBase: "absent" }),
    ]);
  });

  it("no JUnit report reads unknown", async () => {
    const f = fixture({ baseFiles: redOnBase });
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json.verdict).toBe("unknown");
    expect(r.json.reason).toContain("no JUnit report");
    expect(installRuns(f)).toEqual([]);
  });

  it("an undeclared bkit:test:file reads unknown", async () => {
    const f = fixture({
      basePackage: { scripts: {} },
      branchPackage: withTestFile,
      baseFiles: redOnBase,
    });
    gateReport(f, [["tests/a.test.ts", "x"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json.verdict).toBe("unknown");
    expect(r.json.baseRed).toBe(0);
    expect(typeof r.json.reason).toBe("string");
    expect(registeredWorktrees(f)).toHaveLength(1);
  });

  it("a failed base install reads unknown and removes the worktree", async () => {
    const f = fixture({
      basePackage: { ...withTestFile, dependencies: { missing: "1.0.0" } },
      baseFiles: redOnBase,
    });
    gateReport(f, [["tests/a.test.ts", "x"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json.verdict).toBe("unknown");
    expect(r.json.reason).toContain("base install failed");
    expect(registeredWorktrees(f)).toHaveLength(1);
  });

  it("installs at base with --frozen-lockfile --prefer-offline", async () => {
    const f = fixture({ baseFiles: redOnBase });
    gateReport(f, [["tests/a.test.ts", "x"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    const args = fs
      .readFileSync(path.join(f.cwd, ".git", "fixture-install-args"), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as string[]);
    expect(args).toContainEqual(["install", "--frozen-lockfile", "--prefer-offline"]);
  });

  it("copies the worktreeCopy entries into the base checkout", async () => {
    const f = fixture({ baseFiles: { "tests/a.test.ts": spec({ e: "env" }) }, env: true });
    gateReport(f, [["tests/a.test.ts", "e"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ verdict: "none", baseRed: 0, branch: 1 });
  });

  it("no origin/dev ref reads unknown", async () => {
    const f = fixture({ baseFiles: redOnBase, originDev: false });
    gateReport(f, [["tests/a.test.ts", "x"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json.verdict).toBe("unknown");
    expect(r.json.reason).toContain("no base commit");
    expect(installRuns(f)).toEqual([]);
    expect(registeredWorktrees(f)).toHaveLength(1);
  });

  it("a base file run that writes no report reads unknown", async () => {
    const f = fixture({ baseFiles: { "tests/a.test.ts": spec({ __no_report: "yes" }) } });
    gateReport(f, [["tests/a.test.ts", "x"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json.verdict).toBe("unknown");
    expect(r.json.reason).toContain("no report from the base run");
  });

  it("a missing required flag is a usage error", async () => {
    const f = fixture({ baseFiles: redOnBase });
    gateReport(f, [["tests/a.test.ts", "x"]]);
    const r = await bkit(
      f.cwd,
      "tests",
      "base",
      `--file=${f.status}`,
      "--workflow=build",
      `--out=${f.out}`,
    );
    expect(r.code).toBe(2);
    expect(r.err).toContain("--log");
    expect(r.err).not.toContain("unknown verb");
    expect(fs.existsSync(f.out)).toBe(false);
    expect(installRuns(f)).toEqual([]);
  });

  it("a passing CI run at the exact base sha settles none without a local run", async () => {
    const f = fixture({
      basePackage: ciPackage,
      baseFiles: redOnBase,
      remote: true,
    });
    ciRun(f, { jobs: { lint: "success", test: "success", "bkit-tests-check": "success" } });
    gateReport(f, [["tests/a.test.ts", "x"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      verdict: "none",
      source: "ci",
      base: f.base,
      baseRed: 0,
      branch: 1,
    });
    expect(installRuns(f)).toEqual([]);
    expect(registeredWorktrees(f)).toHaveLength(1);
  });

  it("a CI run that cannot settle the base falls back to the local run", async () => {
    const green = { lint: "success", test: "success", "bkit-tests-check": "success" };
    const scenarios: Array<{ name: string; prepare: (f: Fixture) => void; remote: boolean }> = [
      {
        name: "skipped lane",
        remote: true,
        prepare: (f) =>
          ciRun(f, { jobs: { lint: "success", test: "skipped", "bkit-tests-check": "success" } }),
      },
      {
        name: "red run",
        remote: true,
        prepare: (f) =>
          ciRun(f, {
            conclusion: "failure",
            jobs: { lint: "success", test: "failure", "bkit-tests-check": "failure" },
          }),
      },
      {
        name: "run still going",
        remote: true,
        prepare: (f) =>
          ciRun(f, {
            status: "in_progress",
            conclusion: null,
            jobs: { lint: "success", test: "in_progress" },
          }),
      },
      {
        name: "gh API error",
        remote: true,
        prepare: (f) => {
          ciRun(f, { jobs: green });
          vi.stubEnv("BKIT_FAKE_GH_API_ERROR", "1");
        },
      },
      { name: "no resolvable repo", prepare: (f) => ciRun(f, { jobs: green }), remote: false },
    ];
    for (const s of scenarios) {
      const f = fixture({
        basePackage: ciPackage,
        baseFiles: redOnBase,
        remote: s.remote,
      });
      s.prepare(f);
      gateReport(f, [["tests/a.test.ts", "x"]]);
      const r = await testsBase(f);
      expect(r.code, s.name).toBe(0);
      expect(r.json, s.name).toMatchObject({ verdict: "all", source: "local", baseRed: 1 });
      expect(installRuns(f), s.name).toHaveLength(1);
      expect(registeredWorktrees(f), s.name).toHaveLength(1);
      vi.unstubAllEnvs();
    }
  });

  it("a pull_request-event CI run at the base sha does not settle none", async () => {
    const f = fixture({ basePackage: ciPackage, baseFiles: redOnBase, remote: true });
    ciRun(f, {
      event: "pull_request",
      jobs: { lint: "success", test: "success", "bkit-tests-check": "success" },
    });
    gateReport(f, [["tests/a.test.ts", "x"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ verdict: "all", source: "local", baseRed: 1 });
    expect(installRuns(f)).toHaveLength(1);
  });

  it("a base file run that exits non-zero without the failing case reads unknown", async () => {
    const f = fixture({ baseFiles: { "tests/a.test.ts": spec({ __crash: "yes" }) } });
    gateReport(f, [["tests/a.test.ts", "x"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json.verdict).toBe("unknown");
    expect(r.json.reason).toContain("exit");
    expect(r.json.branch).toBe(0);
    expect(r.json.cases).toEqual([
      expect.objectContaining({ name: "x", file: "tests/a.test.ts", atBase: "unknown" }),
    ]);
  });

  it("a case skipped at the base commit reads unknown, not the branch's", async () => {
    const f = fixture({ baseFiles: { "tests/a.test.ts": spec({ x: "skip" }) } });
    gateReport(f, [["tests/a.test.ts", "x"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ verdict: "unknown", baseRed: 0, branch: 0, undetermined: 1 });
    expect(r.json.reason).toContain("skipped");
    expect(r.json.cases).toEqual([
      expect.objectContaining({ name: "x", file: "tests/a.test.ts", atBase: "unknown" }),
    ]);
  });

  it("the base test run does not inherit the hooks-off git config", async () => {
    vi.stubEnv("GIT_CONFIG_COUNT", undefined);
    const f = fixture({ baseFiles: { "tests/a.test.ts": spec({ h: "nohooks" }) } });
    gateReport(f, [["tests/a.test.ts", "h"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ verdict: "none", baseRed: 0, branch: 1 });
  });

  it("adopt follows the run's runtimeWorktrees", async () => {
    const adopt = fixture({ baseFiles: redOnBase, worktrees: false });
    gateReport(adopt, [["tests/a.test.ts", "x"]]);
    expect((await testsBase(adopt)).json.adopt).toBe(true);

    const worktrees = fixture({ baseFiles: redOnBase, worktrees: true });
    gateReport(worktrees, [["tests/a.test.ts", "x"]]);
    expect((await testsBase(worktrees)).json.adopt).toBe(false);
  });

  it("worktreeInstall off reads unknown", async () => {
    const off = {
      ...withTestFile,
      bkit: { workflows: { worktree: { install: false } } },
    };
    const f = fixture({ basePackage: off, baseFiles: redOnBase });
    gateReport(f, [["tests/a.test.ts", "x"]]);
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json.verdict).toBe("unknown");
    expect(r.json.reason).toContain("no install at the base commit");
    expect(installRuns(f)).toEqual([]);
    expect(registeredWorktrees(f)).toHaveLength(1);
  });

  it("preserves pinned plain base numbers and nested-report case order", async () => {
    const f = fixture({
      baseFiles: {
        "tests/root.test.ts": spec({ "root failure": "fail" }),
        "tests/nested.test.ts": spec({ "nested failure": "pass" }),
      },
      branchFiles: {
        "tests/nested.test.ts": spec({ "nested failure": "fail" }),
      },
    });
    write(
      `${f.log}.reports`,
      "z-root.xml",
      '<testsuite><testcase file="tests/root.test.ts" classname="tests/root.test.ts" name="root failure"><failure message="root red"/></testcase></testsuite>',
    );
    write(
      `${f.log}.reports`,
      "a-nested/child.xml",
      '<testsuite><testcase file="tests/nested.test.ts" classname="tests/nested.test.ts" name="nested failure"><failure message="nested red"/></testcase></testsuite>',
    );
    const tested = snapshotTree(f.cwd);
    expect(tested).toBeTruthy();
    fs.appendFileSync(
      f.status,
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" })}\n` +
        `${JSON.stringify({
          type: "test-run",
          workflow: "build",
          step: "build-group-gate-1",
          verdict: "FAIL",
          exitCode: 1,
          failures: 2,
          failedTests: [
            "tests/nested.test.ts > nested failure",
            "tests/root.test.ts > root failure",
          ],
          log: f.log,
          source: "local",
          tested,
          localEvidence: {
            version: 1,
            id: "pinned-compat-nested-1",
            manifest: "gate-evidence/pinned-compat-nested-1/manifest.json",
            sha256: "a".repeat(64),
          },
        })}\n`,
    );

    const rootXmlPath = path.join(`${f.log}.reports`, "z-root.xml");
    const nestedXmlPath = path.join(`${f.log}.reports`, "a-nested/child.xml");
    const beforeBytes = [f.status, f.log, rootXmlPath, nestedXmlPath].map((p) =>
      fs.readFileSync(p),
    );

    // Pre-feature pinned 224c20accf62f32de6f867963cce3fba5ce95aa7 CLI baseline (without --diagnose).
    const r = await testsBase(f);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      verdict: "some",
      reason: null,
      failing: 2,
      baseRed: 1,
      branch: 1,
      undetermined: 0,
      base: f.base,
      source: "local",
      cases: [
        { name: "root failure", file: "tests/root.test.ts", atBase: "red" },
        { name: "nested failure", file: "tests/nested.test.ts", atBase: "pass" },
      ],
      adopt: false,
    });
    expect(r.json).not.toHaveProperty("diagnostic");
    expect(JSON.parse(fs.readFileSync(f.out, "utf8"))).toEqual(r.json);
    expect(registeredWorktrees(f)).toHaveLength(1);
    expect([f.status, f.log, rootXmlPath, nestedXmlPath].map((p) => fs.readFileSync(p))).toEqual(
      beforeBytes,
    );

    // Representative plain-base all / none / unknown compatibility alongside optional capture fields.
    const allFixture = fixture({
      baseFiles: {
        "tests/root.test.ts": spec({ "root failure": "fail" }),
        "tests/nested.test.ts": spec({ "nested failure": "fail" }),
      },
    });
    write(
      `${allFixture.log}.reports`,
      "z-root.xml",
      '<testsuite><testcase file="tests/root.test.ts" classname="tests/root.test.ts" name="root failure"><failure message="r"/></testcase></testsuite>',
    );
    write(
      `${allFixture.log}.reports`,
      "a-nested/child.xml",
      '<testsuite><testcase file="tests/nested.test.ts" classname="tests/nested.test.ts" name="nested failure"><failure message="n"/></testcase></testsuite>',
    );
    expect((await testsBase(allFixture)).json).toMatchObject({
      verdict: "all",
      reason: null,
      failing: 2,
      baseRed: 2,
      branch: 0,
      undetermined: 0,
      cases: [
        { name: "root failure", file: "tests/root.test.ts", atBase: "red" },
        { name: "nested failure", file: "tests/nested.test.ts", atBase: "red" },
      ],
    });

    const noneFixture = fixture({
      baseFiles: {
        "tests/root.test.ts": spec({ "root failure": "pass" }),
        "tests/nested.test.ts": spec({ "nested failure": "pass" }),
      },
    });
    write(
      `${noneFixture.log}.reports`,
      "z-root.xml",
      '<testsuite><testcase file="tests/root.test.ts" classname="tests/root.test.ts" name="root failure"><failure message="r"/></testcase></testsuite>',
    );
    write(
      `${noneFixture.log}.reports`,
      "a-nested/child.xml",
      '<testsuite><testcase file="tests/nested.test.ts" classname="tests/nested.test.ts" name="nested failure"><failure message="n"/></testcase></testsuite>',
    );
    expect((await testsBase(noneFixture)).json).toMatchObject({
      verdict: "none",
      reason: null,
      failing: 2,
      baseRed: 0,
      branch: 2,
      undetermined: 0,
      cases: [
        { name: "root failure", file: "tests/root.test.ts", atBase: "pass" },
        { name: "nested failure", file: "tests/nested.test.ts", atBase: "pass" },
      ],
    });

    const unknownFixture = fixture({
      baseFiles: { "tests/root.test.ts": spec({ "root failure": "pass" }) },
    });
    write(
      `${unknownFixture.log}.reports`,
      "z-root.xml",
      '<testsuite><testcase file="tests/missing.test.ts" classname="Missing" name="unresolvable"><failure message="u"/></testcase></testsuite>',
    );
    expect((await testsBase(unknownFixture)).json).toMatchObject({
      verdict: "unknown",
      failing: 1,
      baseRed: 0,
      branch: 0,
      undetermined: 1,
      cases: [{ name: "unresolvable", file: null, atBase: "unknown" }],
    });
  });
});

describe("group 2 output containment and removed diagnostic receipts", () => {
  async function runProducerExpectingRejection(
    f: ProducerFixture,
    gateSpec: GateRunSpec,
    opts: {
      log?: string;
      step?: string;
      workflow?: string;
      attempt?: number;
      artifact?: string;
      fid?: string;
    },
  ): Promise<boolean> {
    try {
      const res = await runGateProducer(f, gateSpec, opts);
      return res.code !== 0;
    } catch {
      return true;
    }
  }

  it("refuses to overwrite symlink targets at log or artifact paths during tests run", async () => {
    const f = producerFixture({
      "tests/a.test.ts": spec({ x: "pass" }),
      "tracked-victim.txt": "KEEP_TRACKED_TARGET\n",
    });
    const passSpec: GateRunSpec = {
      exitCode: 0,
      logLine: "symlink-gate-output",
      reports: {
        "gate.xml":
          '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"/></testsuite>',
      },
    };

    const extRoot = path.join(f.root, "external-targets");
    const externalLog = path.join(extRoot, "victim-log.txt");
    const externalReportsDir = path.join(extRoot, "victim-reports");
    const externalReportKeep = path.join(externalReportsDir, "keep.xml");
    const externalArtifact = path.join(extRoot, "victim-artifact.md");
    const externalClamp = path.join(extRoot, "victim-clamp.jsonl");
    const externalAncestorDir = path.join(extRoot, "ancestor-dir");
    const ancestorLog = path.join(externalAncestorDir, "gate.log");
    const ancestorReportKeep = path.join(externalAncestorDir, "gate.log.reports", "keep.xml");
    const ancestorArtifact = path.join(externalAncestorDir, "gate-1.md");

    fs.mkdirSync(externalReportsDir, { recursive: true });
    fs.mkdirSync(path.dirname(ancestorReportKeep), { recursive: true });
    fs.writeFileSync(externalLog, "KEEP_EXTERNAL_LOG\n");
    fs.writeFileSync(externalReportKeep, "KEEP_EXTERNAL_REPORT\n");
    fs.writeFileSync(externalArtifact, "KEEP_EXTERNAL_ARTIFACT\n");
    fs.writeFileSync(externalClamp, "KEEP_EXTERNAL_CLAMP\n");
    fs.writeFileSync(ancestorLog, "KEEP_ANCESTOR_LOG\n");
    fs.writeFileSync(ancestorReportKeep, "KEEP_ANCESTOR_REPORT\n");
    fs.writeFileSync(ancestorArtifact, "KEEP_ANCESTOR_ARTIFACT\n");

    const plansLogsDir = path.join(f.cwd, "docs/plans/202611/logs/1-x");
    fs.mkdirSync(plansLogsDir, { recursive: true });
    fs.symlinkSync(externalLog, path.join(plansLogsDir, "sym-gate.log"));
    fs.symlinkSync(externalReportsDir, path.join(plansLogsDir, "rep-gate.log.reports"));
    fs.symlinkSync(externalArtifact, path.join(plansLogsDir, "sym-artifact.md"));
    fs.symlinkSync(
      path.join(f.cwd, "tracked-victim.txt"),
      path.join(plansLogsDir, "tracked-link.md"),
    );
    fs.mkdirSync(path.join(f.cwd, "tmp"), { recursive: true });
    fs.symlinkSync(
      externalClamp,
      path.join(f.cwd, "tmp/bkit-clamp-1-x-build-group-gate-1-1.jsonl"),
    );
    fs.symlinkSync(externalAncestorDir, path.join(f.cwd, "docs/plans/202611/linked-dir"));

    const symLogRejected = await runProducerExpectingRejection(f, passSpec, {
      log: "docs/plans/202611/logs/1-x/sym-gate.log",
    });
    expect(fs.readFileSync(externalLog, "utf8")).toBe("KEEP_EXTERNAL_LOG\n");
    expect(symLogRejected).toBe(true);

    const symReportsRejected = await runProducerExpectingRejection(f, passSpec, {
      log: "docs/plans/202611/logs/1-x/rep-gate.log",
    });
    expect(fs.lstatSync(path.join(plansLogsDir, "rep-gate.log.reports")).isSymbolicLink()).toBe(
      true,
    );
    expect(fs.readFileSync(externalReportKeep, "utf8")).toBe("KEEP_EXTERNAL_REPORT\n");
    expect(symReportsRejected).toBe(true);

    const symArtifactRejected = await runProducerExpectingRejection(f, passSpec, {
      log: "evidence/clean-1.log",
      artifact: "docs/plans/202611/logs/1-x/sym-artifact.md",
      fid: "1-x",
      attempt: 2,
    });
    expect(fs.readFileSync(externalArtifact, "utf8")).toBe("KEEP_EXTERNAL_ARTIFACT\n");
    expect(symArtifactRejected).toBe(true);

    const trackedLinkRejected = await runProducerExpectingRejection(f, passSpec, {
      log: "evidence/clean-2.log",
      artifact: "docs/plans/202611/logs/1-x/tracked-link.md",
      fid: "1-x",
      attempt: 2,
    });
    expect(fs.readFileSync(path.join(f.cwd, "tracked-victim.txt"), "utf8")).toBe(
      "KEEP_TRACKED_TARGET\n",
    );
    expect(trackedLinkRejected).toBe(true);

    const symClampRejected = await runProducerExpectingRejection(f, passSpec, {
      log: "evidence/clean-3.log",
      artifact: "docs/plans/202611/logs/1-x/clean-artifact.md",
      fid: "1-x",
      attempt: 1,
    });
    expect(fs.readFileSync(externalClamp, "utf8")).toBe("KEEP_EXTERNAL_CLAMP\n");
    expect(symClampRejected).toBe(true);

    const ancestorSymRejected = await runProducerExpectingRejection(f, passSpec, {
      log: "docs/plans/202611/linked-dir/gate.log",
      artifact: "docs/plans/202611/linked-dir/gate-1.md",
      fid: "1-x",
      attempt: 3,
    });
    expect(fs.readFileSync(ancestorLog, "utf8")).toBe("KEEP_ANCESTOR_LOG\n");
    expect(fs.readFileSync(ancestorReportKeep, "utf8")).toBe("KEEP_ANCESTOR_REPORT\n");
    expect(fs.readFileSync(ancestorArtifact, "utf8")).toBe("KEEP_ANCESTOR_ARTIFACT\n");
    expect(ancestorSymRejected).toBe(true);

    // Legitimate outbox paths and OS-level symlinks above checkout top continue to work.
    const osAliasParent = path.join(f.root, "os-alias-parent");
    fs.symlinkSync(f.root, osAliasParent);
    const aliasCwd = path.join(osAliasParent, "repo");
    const outbox = outboxRoot(f.cwd);
    expect(outbox).not.toBeNull();
    const outboxLog = path.join(String(outbox), "legit-outbox-gate.log");
    const legitArtifact = "docs/plans/202611/logs/1-x/legit-artifact.md";
    const legitSpecFile = path.join(f.root, "legit-pass-spec.json");
    fs.writeFileSync(legitSpecFile, JSON.stringify(passSpec));
    vi.stubEnv("BKIT_GATE_SPEC_FILE", legitSpecFile);
    const legitRes = await bkit(
      aliasCwd,
      "tests",
      "run",
      "--gate=bkit:gate:static-unit",
      "--workflow=build",
      "--step=build-group-gate-1",
      `--file=${f.status}`,
      `--log=${outboxLog}`,
      `--artifact=${legitArtifact}`,
      "--fid=1-x",
      "--attempt=4",
    );
    expect(legitRes.code, legitRes.err).toBe(0);
    expect(fs.readFileSync(outboxLog, "utf8")).toContain("symlink-gate-output");
    expect(fs.readFileSync(path.join(f.cwd, legitArtifact), "utf8")).toContain(
      "symlink-gate-output",
    );
  });

  it("keeps source verified after a prior checkout-relative diagnostic output is removed", async () => {
    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    const relLog = "evidence/gate.log";
    const relOut1 = "evidence/diag-out-1.json";
    const relOut2 = "docs/plans/202611/logs/1-x/diag-out-2.json";
    await runFailedGate(
      f,
      {
        logLine: "removed-diag-out-gate",
        reports: {
          "gate.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
        },
      },
      { log: relLog },
    );

    const runDiag = (outPath: string) =>
      bkit(
        f.cwd,
        "tests",
        "base",
        `--log=${relLog}`,
        `--file=${f.status}`,
        "--workflow=build",
        `--out=${outPath}`,
        "--diagnose",
      );

    const first = await runDiag(relOut1);
    expect(first.code, first.err).toBe(0);
    expect(first.json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
    });
    const savedOut1Bytes = fs.readFileSync(path.join(f.cwd, relOut1));

    const second = await runDiag(relOut2);
    expect(second.code, second.err).toBe(0);
    expect(second.json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
    });

    // Removing previously recorded checkout-relative --out files leaves the checkout clean.
    fs.rmSync(path.join(f.cwd, relOut1));
    fs.rmSync(path.join(f.cwd, relOut2));
    const afterRemoval = await runDiag(f.out);
    expect(afterRemoval.code, afterRemoval.err).toBe(0);
    expect(afterRemoval.json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
    });

    // Remaining modified, executable, or symlinked files at that recorded path are still rejected.
    write(f.cwd, relOut1, '{"modified":true}\n');
    expect((await runDiag(f.out)).json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [],
    });

    fs.writeFileSync(path.join(f.cwd, relOut1), savedOut1Bytes);
    fs.chmodSync(path.join(f.cwd, relOut1), 0o755);
    expect((await runDiag(f.out)).json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [],
    });

    fs.rmSync(path.join(f.cwd, relOut1));
    const externalCopy = path.join(f.root, "external-diag-copy.json");
    fs.writeFileSync(externalCopy, savedOut1Bytes);
    fs.symlinkSync(externalCopy, path.join(f.cwd, relOut1));
    expect((await runDiag(f.out)).json.diagnostic).toMatchObject({
      verdict: "unknown",
      sourceStatus: "changed",
      files: [],
    });

    fs.rmSync(path.join(f.cwd, relOut1), { force: true });
    expect((await runDiag(f.out)).json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
    });
  });
});

describe("group 3 symlinked checkout alias and --out containment", () => {
  let g3SpecSeq = 0;
  async function runGateAt(
    f: ProducerFixture,
    invokeCwd: string,
    gateSpec: GateRunSpec,
    opts: { log: string; statusFile: string; step: string },
  ) {
    g3SpecSeq += 1;
    const specFile = path.join(f.root, `g3-gate-spec-${g3SpecSeq}.json`);
    fs.writeFileSync(specFile, JSON.stringify(gateSpec));
    vi.stubEnv("BKIT_GATE_SPEC_FILE", specFile);
    return await bkit(
      invokeCwd,
      "tests",
      "run",
      "--gate=bkit:gate:static-unit",
      "--workflow=build",
      `--step=${opts.step}`,
      `--file=${opts.statusFile}`,
      `--log=${opts.log}`,
    );
  }

  async function runBaseExpectingRejection(cwd: string, ...argv: string[]): Promise<boolean> {
    try {
      const res = await bkit(cwd, ...argv);
      return res.code !== 0;
    } catch {
      return true;
    }
  }

  it("verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias", async () => {
    const f = producerFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
    const symlinkCwd = path.join(f.root, "repo-alias");
    fs.symlinkSync(f.cwd, symlinkCwd, "dir");

    const seedStatus = fs.readFileSync(f.status, "utf8");
    const relStatusReal = "state/status-real.jsonl";
    const relStatusAlias = "state/status-alias.jsonl";
    write(f.cwd, relStatusReal, seedStatus);
    write(f.cwd, relStatusAlias, seedStatus);

    const failSpec: GateRunSpec = {
      logLine: "symlink-checkout-alias-gate",
      reports: {
        "gate.xml":
          '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
      },
    };

    const relLogReal = "evidence/gate-from-real.log";
    const gateFromReal = await runGateAt(f, f.cwd, failSpec, {
      log: relLogReal,
      statusFile: relStatusReal,
      step: "build-group-gate-real",
    });
    expect(gateFromReal.code, gateFromReal.err).toBe(1);

    const diagViaAlias = await bkit(
      symlinkCwd,
      "tests",
      "base",
      `--log=${relLogReal}`,
      `--file=${relStatusReal}`,
      "--workflow=build",
      `--out=${path.join(f.root, "diag-via-alias.json")}`,
      "--diagnose",
    );
    expect(diagViaAlias.code, diagViaAlias.err).toBe(0);
    expect(diagViaAlias.json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
      formalFailures: 1,
    });

    const relLogAlias = "evidence/gate-from-alias.log";
    const gateFromAlias = await runGateAt(f, symlinkCwd, failSpec, {
      log: relLogAlias,
      statusFile: relStatusAlias,
      step: "build-group-gate-alias",
    });
    expect(gateFromAlias.code, gateFromAlias.err).toBe(1);

    const diagViaReal = await bkit(
      f.cwd,
      "tests",
      "base",
      `--log=${relLogAlias}`,
      `--file=${relStatusAlias}`,
      "--workflow=build",
      `--out=${path.join(f.root, "diag-via-real.json")}`,
      "--diagnose",
    );
    expect(diagViaReal.code, diagViaReal.err).toBe(0);
    expect(diagViaReal.json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
      formalFailures: 1,
    });

    const diagCrossLog = await bkit(
      symlinkCwd,
      "tests",
      "base",
      `--log=${path.join(f.cwd, relLogAlias)}`,
      `--file=${relStatusAlias}`,
      "--workflow=build",
      `--out=${path.join(f.root, "diag-cross-log.json")}`,
      "--diagnose",
    );
    expect(diagCrossLog.code, diagCrossLog.err).toBe(0);
    expect(diagCrossLog.json.diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
      formalFailures: 1,
    });

    const leafSymLog = "evidence/leaf-symlink.log";
    fs.symlinkSync(path.join(f.cwd, relLogReal), path.join(f.cwd, leafSymLog));
    const diagLeafSym = await bkit(
      symlinkCwd,
      "tests",
      "base",
      `--log=${leafSymLog}`,
      `--file=${relStatusReal}`,
      "--workflow=build",
      `--out=${path.join(f.root, "diag-leaf-sym.json")}`,
      "--diagnose",
    );
    expect(diagLeafSym.code, diagLeafSym.err).toBe(0);
    expect(diagLeafSym.json.diagnostic).toMatchObject({
      verdict: "unknown",
      evidenceStatus: "unverified",
      formalFailures: null,
      files: [],
    });
  });

  it("refuses to overwrite a symlink target at --out", async () => {
    const f = producerFixture({
      "tests/a.test.ts": spec({ x: "pass" }),
      "tracked-victim.json": "KEEP_TRACKED_OUT\n",
    });
    const relLog = "evidence/gate.log";
    await runFailedGate(
      f,
      {
        logLine: "out-symlink-gate",
        reports: {
          "gate.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"><failure message="boom"/></testcase></testsuite>',
        },
      },
      { log: relLog },
    );

    const extPlansVictim = path.join(f.root, "ext-plans-victim.json");
    const extEvidenceVictim = path.join(f.root, "ext-evidence-victim.json");
    const extOutsideVictim = path.join(f.root, "ext-outside-victim.json");
    const extAncestorDir = path.join(f.root, "ext-ancestor-dir");
    const extAncestorVictim = path.join(extAncestorDir, "existing.json");
    fs.mkdirSync(extAncestorDir, { recursive: true });
    fs.writeFileSync(extPlansVictim, "KEEP_PLANS_VICTIM\n");
    fs.writeFileSync(extEvidenceVictim, "KEEP_EVIDENCE_VICTIM\n");
    fs.writeFileSync(extOutsideVictim, "KEEP_OUTSIDE_VICTIM\n");
    fs.writeFileSync(extAncestorVictim, "KEEP_ANCESTOR_VICTIM\n");

    const plansLogsDir = path.join(f.cwd, "docs/plans/202611/logs/1-x");
    fs.mkdirSync(plansLogsDir, { recursive: true });
    const plansSymOut = "docs/plans/202611/logs/1-x/sym-out.json";
    const evidenceSymOut = "evidence/sym-out.json";
    const trackedSymOut = "docs/plans/202611/logs/1-x/tracked-sym-out.json";
    const outsideSymOut = path.join(f.root, "outside-sym-out.json");
    const dirAsOut = "docs/plans/202611/logs/1-x/dir-as-out.json";
    fs.symlinkSync(extPlansVictim, path.join(f.cwd, plansSymOut));
    fs.symlinkSync(extEvidenceVictim, path.join(f.cwd, evidenceSymOut));
    fs.symlinkSync(path.join(f.cwd, "tracked-victim.json"), path.join(f.cwd, trackedSymOut));
    fs.symlinkSync(extOutsideVictim, outsideSymOut);
    fs.symlinkSync(extAncestorDir, path.join(f.cwd, "docs/plans/202611/linked-out-dir"), "dir");
    fs.mkdirSync(path.join(f.cwd, dirAsOut), { recursive: true });

    const baseDiagArgs = (outPath: string) => [
      "tests",
      "base",
      `--log=${relLog}`,
      `--file=${f.status}`,
      "--workflow=build",
      `--out=${outPath}`,
      "--diagnose",
    ];
    const basePlainArgs = (outPath: string) => [
      "tests",
      "base",
      `--log=${relLog}`,
      `--file=${f.status}`,
      "--workflow=build",
      `--out=${outPath}`,
    ];

    expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(plansSymOut))).toBe(true);
    expect(fs.readFileSync(extPlansVictim, "utf8")).toBe("KEEP_PLANS_VICTIM\n");

    expect(await runBaseExpectingRejection(f.cwd, ...basePlainArgs(plansSymOut))).toBe(true);
    expect(fs.readFileSync(extPlansVictim, "utf8")).toBe("KEEP_PLANS_VICTIM\n");

    expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(evidenceSymOut))).toBe(true);
    expect(fs.readFileSync(extEvidenceVictim, "utf8")).toBe("KEEP_EVIDENCE_VICTIM\n");

    expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(trackedSymOut))).toBe(true);
    expect(fs.readFileSync(path.join(f.cwd, "tracked-victim.json"), "utf8")).toBe(
      "KEEP_TRACKED_OUT\n",
    );

    expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(outsideSymOut))).toBe(true);
    expect(fs.readFileSync(extOutsideVictim, "utf8")).toBe("KEEP_OUTSIDE_VICTIM\n");

    expect(
      await runBaseExpectingRejection(
        f.cwd,
        ...baseDiagArgs("docs/plans/202611/linked-out-dir/existing.json"),
      ),
    ).toBe(true);
    expect(fs.readFileSync(extAncestorVictim, "utf8")).toBe("KEEP_ANCESTOR_VICTIM\n");

    expect(
      await runBaseExpectingRejection(
        f.cwd,
        ...baseDiagArgs("docs/plans/202611/linked-out-dir/new-leaf.json"),
      ),
    ).toBe(true);
    expect(fs.existsSync(path.join(extAncestorDir, "new-leaf.json"))).toBe(false);

    expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(dirAsOut))).toBe(true);

    // Clean up the untracked symlink under evidence/ and verify legitimate OS-level symlinks above top and outbox paths still work.
    fs.rmSync(path.join(f.cwd, evidenceSymOut), { force: true });
    const osAliasParent = path.join(f.root, "os-alias-parent");
    fs.symlinkSync(f.root, osAliasParent, "dir");
    const aliasCwd = path.join(osAliasParent, "repo");
    const legitCheckoutOut = "docs/plans/202611/logs/1-x/legit-out.json";
    const legitAliasRes = await bkit(aliasCwd, ...baseDiagArgs(legitCheckoutOut));
    expect(legitAliasRes.code, legitAliasRes.err).toBe(0);
    expect(
      JSON.parse(fs.readFileSync(path.join(f.cwd, legitCheckoutOut), "utf8")).diagnostic,
    ).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
    });

    const outbox = outboxRoot(f.cwd);
    expect(outbox).not.toBeNull();
    const legitOutboxOut = path.join(String(outbox), "legit-outbox-base.json");
    const legitOutboxRes = await bkit(f.cwd, ...baseDiagArgs(legitOutboxOut));
    expect(legitOutboxRes.code, legitOutboxRes.err).toBe(0);
    expect(JSON.parse(fs.readFileSync(legitOutboxOut, "utf8")).diagnostic).toMatchObject({
      verdict: "PASS",
      sourceStatus: "verified",
      evidenceStatus: "complete",
    });
  });
});

describe("group 4 symlinked status file and base rerun log containment", () => {
  let g4SpecSeq = 0;

  function statusContainmentFixture(seedStatus: string) {
    const f = producerFixture({
      "tests/a.test.ts": spec({ x: "pass" }),
      "tracked-status-victim.jsonl": seedStatus,
    });
    const pkg = JSON.parse(fs.readFileSync(path.join(f.cwd, "package.json"), "utf8")) as {
      scripts: Record<string, string>;
    };
    pkg.scripts["bkit:gate:changed"] = "node formal-gate.mjs";
    write(f.cwd, "package.json", JSON.stringify(pkg));
    write(f.cwd, "tracked-status-victim.jsonl", seedStatus);
    git(f.cwd, "add", "-A");
    git(f.cwd, "commit", "-q", "-m", "add-gate-changed-and-tracked-status");
    return f;
  }

  async function runTestsVerbAt(
    f: ProducerFixture,
    invokeCwd: string,
    gateSpec: GateRunSpec,
    argv: string[],
  ) {
    g4SpecSeq += 1;
    const specFile = path.join(f.root, `g4-gate-spec-${g4SpecSeq}.json`);
    fs.writeFileSync(specFile, JSON.stringify(gateSpec));
    vi.stubEnv("BKIT_GATE_SPEC_FILE", specFile);
    return await bkit(invokeCwd, "tests", "run", ...argv);
  }

  async function runStatusExpectingRejection(
    f: ProducerFixture,
    invokeCwd: string,
    gateSpec: GateRunSpec,
    argv: string[],
  ): Promise<boolean> {
    try {
      const res = await runTestsVerbAt(f, invokeCwd, gateSpec, argv);
      return res.code !== 0;
    } catch {
      return true;
    }
  }

  it("refuses to append to symlinked status file targets during tests run", async () => {
    const seedStatus = `${[
      {
        type: "runtime-resolved",
        workflow: "build",
        at: "2026-11-09T00:00:00Z",
        runtime: "LOCAL",
        runtimeWorktrees: true,
        runtimeDevPushes: true,
        runtimeGithubCli: false,
        runtimeGithubCliExit: 1,
        runtimeGithubCliErr: "e",
      },
      { type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" },
    ]
      .map((row) => JSON.stringify(row))
      .join("\n")}\n`;

    const f = statusContainmentFixture(seedStatus);

    const extLeafVictim = path.join(f.root, "ext-leaf-status.jsonl");
    const extAncestorDir = path.join(f.root, "ext-ancestor-status-dir");
    const extAncestorVictim = path.join(extAncestorDir, "status.jsonl");
    const extOutsideVictim = path.join(f.root, "ext-outside-status.jsonl");
    fs.mkdirSync(extAncestorDir, { recursive: true });
    fs.writeFileSync(extLeafVictim, seedStatus);
    fs.writeFileSync(extAncestorVictim, seedStatus);
    fs.writeFileSync(extOutsideVictim, seedStatus);

    const ciSelection = {
      mode: "ci",
      provider: "github",
      repo: "acme/widgets",
      runId: "123",
      runAttempt: 2,
      runUrl: "https://github.com/acme/widgets/actions/runs/123/attempts/2",
      workflowId: "456",
      workflowPath: ".github/workflows/ci.yml",
      headBranch: "feat",
      headSha: f.base,
      conclusion: "failure",
      redTiers: ["unit"],
      via: "prompt-run",
    };
    const ciSeedStatus = `${[
      { type: "workflow-started", workflow: "debug", at: "2026-11-09T00:00:00Z" },
      {
        type: "workflow-meta",
        workflow: "debug",
        at: "2026-11-09T00:00:01Z",
        ciSelection,
        ciGeneration: 1,
      },
    ]
      .map((row) => JSON.stringify(row))
      .join("\n")}\n`;
    const extCiVictim = path.join(f.root, "ext-ci-status.jsonl");
    fs.writeFileSync(extCiVictim, ciSeedStatus);

    const plansLogsDir = path.join(f.cwd, "docs/plans/202611/logs/1-x");
    fs.mkdirSync(plansLogsDir, { recursive: true });
    const leafSymRel = "docs/plans/202611/logs/1-x/sym-status.jsonl";
    const trackedSymRel = "docs/plans/202611/logs/1-x/tracked-sym-status.jsonl";
    const ancestorSymDirRel = "docs/plans/202611/linked-status-dir";
    const ancestorSymRel = `${ancestorSymDirRel}/status.jsonl`;
    const dirAsStatusRel = "docs/plans/202611/logs/1-x/dir-as-status.jsonl";
    const ciSymRel = "docs/plans/202611/logs/1-x/sym-ci-status.jsonl";
    const outsideSymStatus = path.join(f.root, "outside-sym-status.jsonl");

    fs.symlinkSync(extLeafVictim, path.join(f.cwd, leafSymRel));
    fs.symlinkSync(
      path.join(f.cwd, "tracked-status-victim.jsonl"),
      path.join(f.cwd, trackedSymRel),
    );
    fs.symlinkSync(extAncestorDir, path.join(f.cwd, ancestorSymDirRel), "dir");
    fs.mkdirSync(path.join(f.cwd, dirAsStatusRel), { recursive: true });
    fs.symlinkSync(extCiVictim, path.join(f.cwd, ciSymRel));
    fs.symlinkSync(extOutsideVictim, outsideSymStatus);

    const enteredMarker = path.join(f.root, "unsafe-status-gate-entered.txt");
    const passSpec: GateRunSpec = {
      exitCode: 0,
      enteredMarker,
      logLine: "status-symlink-gate-output",
      reports: {
        "gate.xml":
          '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"/></testsuite>',
      },
    };
    const localArgs = (statusArg: string, logRel: string) => [
      "--gate=bkit:gate:static-unit",
      "--workflow=build",
      "--step=build-group-gate-1",
      `--file=${statusArg}`,
      `--log=${logRel}`,
    ];

    expect(
      await runStatusExpectingRejection(
        f,
        f.cwd,
        passSpec,
        localArgs(leafSymRel, "evidence/sym-leaf.log"),
      ),
    ).toBe(true);
    expect(fs.readFileSync(extLeafVictim, "utf8")).toBe(seedStatus);
    expect(fs.existsSync(enteredMarker)).toBe(false);
    expect(fs.existsSync(`${path.join(f.cwd, leafSymRel)}.bkit-lock`)).toBe(false);
    expect(fs.existsSync(`${extLeafVictim}.bkit-lock`)).toBe(false);

    expect(
      await runStatusExpectingRejection(
        f,
        f.cwd,
        passSpec,
        localArgs(trackedSymRel, "evidence/sym-tracked.log"),
      ),
    ).toBe(true);
    expect(fs.readFileSync(path.join(f.cwd, "tracked-status-victim.jsonl"), "utf8")).toBe(
      seedStatus,
    );
    expect(fs.existsSync(enteredMarker)).toBe(false);

    expect(
      await runStatusExpectingRejection(
        f,
        f.cwd,
        passSpec,
        localArgs(ancestorSymRel, "evidence/sym-ancestor.log"),
      ),
    ).toBe(true);
    expect(fs.readFileSync(extAncestorVictim, "utf8")).toBe(seedStatus);
    expect(fs.existsSync(`${extAncestorVictim}.bkit-lock`)).toBe(false);
    expect(fs.existsSync(enteredMarker)).toBe(false);

    expect(
      await runStatusExpectingRejection(
        f,
        f.cwd,
        passSpec,
        localArgs(outsideSymStatus, "evidence/sym-outside.log"),
      ),
    ).toBe(true);
    expect(fs.readFileSync(extOutsideVictim, "utf8")).toBe(seedStatus);
    expect(fs.existsSync(enteredMarker)).toBe(false);

    expect(
      await runStatusExpectingRejection(
        f,
        f.cwd,
        passSpec,
        localArgs(dirAsStatusRel, "evidence/dir-status.log"),
      ),
    ).toBe(true);
    expect(fs.existsSync(enteredMarker)).toBe(false);

    // Empty changed-since path also refuses symlinked --file without writing a log or test-run row.
    expect(
      await runStatusExpectingRejection(f, f.cwd, passSpec, [
        ...localArgs(leafSymRel, "evidence/empty-changed.log"),
        "--changed-since=HEAD",
      ]),
    ).toBe(true);
    expect(fs.readFileSync(extLeafVictim, "utf8")).toBe(seedStatus);
    expect(fs.existsSync(path.join(f.cwd, "evidence/empty-changed.log"))).toBe(false);

    // CI round path also refuses symlinked --file without publishing artifacts or appending rows.
    const ciArtifactRel = "docs/plans/202611/logs/1-x/ci-round-art.md";
    expect(
      await runStatusExpectingRejection(f, f.cwd, passSpec, [
        "--gate=bkit:gate:static-unit",
        "--workflow=debug",
        "--step=debug-run-tests",
        "--attempt=1",
        `--file=${ciSymRel}`,
        "--log=evidence/ci-round.log",
        `--ci-run=${ciSelection.runId}`,
        `--ci-url=${ciSelection.runUrl}`,
        `--artifact=${ciArtifactRel}`,
        "--fid=1-x",
      ]),
    ).toBe(true);
    expect(fs.readFileSync(extCiVictim, "utf8")).toBe(ciSeedStatus);
    expect(fs.existsSync(path.join(f.cwd, ciArtifactRel))).toBe(false);

    // Legitimate out-of-checkout status paths, symlinked checkout aliases, and OS-level symlinks above top continue to work.
    const cleanPassSpec: GateRunSpec = {
      exitCode: 0,
      logLine: "legit-status-gate-output",
      reports: {
        "gate.xml":
          '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="x"/></testsuite>',
      },
    };
    const outOfCheckoutRes = await runTestsVerbAt(
      f,
      f.cwd,
      cleanPassSpec,
      localArgs(f.status, "evidence/legit-outside.log"),
    );
    expect(outOfCheckoutRes.code, outOfCheckoutRes.err).toBe(0);
    expect(statusRows(f.status).filter((r) => r.type === "test-run")).toHaveLength(1);

    const aliasCwd = path.join(f.root, "repo-alias");
    fs.symlinkSync(f.cwd, aliasCwd, "dir");
    const legitAliasStatusRel = "docs/plans/202611/logs/1-x/legit-alias-status.jsonl";
    write(f.cwd, legitAliasStatusRel, seedStatus);
    const aliasRes = await runTestsVerbAt(
      f,
      aliasCwd,
      cleanPassSpec,
      localArgs(legitAliasStatusRel, "evidence/legit-alias.log"),
    );
    expect(aliasRes.code, aliasRes.err).toBe(0);
    expect(
      statusRows(path.join(f.cwd, legitAliasStatusRel)).filter((r) => r.type === "test-run"),
    ).toHaveLength(1);

    const osAliasParent = path.join(f.root, "os-alias-parent");
    fs.symlinkSync(f.root, osAliasParent, "dir");
    const osAliasCwd = path.join(osAliasParent, "repo");
    const legitOsStatusRel = "docs/plans/202611/logs/1-x/legit-os-status.jsonl";
    write(f.cwd, legitOsStatusRel, seedStatus);
    const osAliasRes = await runTestsVerbAt(
      f,
      osAliasCwd,
      cleanPassSpec,
      localArgs(legitOsStatusRel, "evidence/legit-os.log"),
    );
    expect(osAliasRes.code, osAliasRes.err).toBe(0);
    expect(
      statusRows(path.join(f.cwd, legitOsStatusRel)).filter((r) => r.type === "test-run"),
    ).toHaveLength(1);
  });

  async function runBaseVerbExpectingRejection(cwd: string, ...argv: string[]): Promise<boolean> {
    try {
      const res = await bkit(cwd, ...argv);
      return res.code !== 0;
    } catch {
      return true;
    }
  }

  function writeGateLogAndReport(baseDir: string, relLog: string, files: string[]) {
    write(baseDir, relLog, "gate output\n");
    const casesXml = files
      .map(
        (file, idx) =>
          `<testcase file="${file}" classname="${file}" name="case-${idx}"><failure message="boom"/></testcase>`,
      )
      .join("");
    write(
      `${path.join(baseDir, relLog)}.reports`,
      "gate.xml",
      `<testsuite>${casesXml}</testsuite>`,
    );
  }

  it("refuses to overwrite symlink targets under the base rerun log directory", async () => {
    const f = producerFixture({
      "tests/a.test.ts": spec({ "case-0": "pass" }),
      "tests/b.test.ts": spec({ "case-1": "pass" }),
      "tracked-base-victim.log": "KEEP_TRACKED_BASE_LOG\n",
    });

    const extBaseDir = path.join(f.root, "ext-base-dir");
    const extBaseDirVictim0 = path.join(extBaseDir, "0.log");
    const extLeafVictim0 = path.join(f.root, "ext-leaf-0.log");
    const extAncestorDir = path.join(f.root, "ext-base-ancestor");
    const extAncestorVictim0 = path.join(extAncestorDir, "gate.log.base", "0.log");
    const extOutsideVictim0 = path.join(f.root, "ext-outside-base-0.log");

    fs.mkdirSync(extBaseDir, { recursive: true });
    fs.mkdirSync(path.dirname(extAncestorVictim0), { recursive: true });
    fs.writeFileSync(extBaseDirVictim0, "KEEP_EXT_BASE_DIR_0\n");
    fs.writeFileSync(extLeafVictim0, "KEEP_EXT_LEAF_0\n");
    fs.writeFileSync(extAncestorVictim0, "KEEP_ANCESTOR_BASE_0\n");
    fs.writeFileSync(extOutsideVictim0, "KEEP_OUTSIDE_BASE_0\n");

    // 1. {log}.base under checkout is a symlink to an external directory.
    const symDirLogRel = "docs/plans/202611/logs/1-x/symdir-gate.log";
    writeGateLogAndReport(f.cwd, symDirLogRel, ["tests/a.test.ts"]);
    fs.symlinkSync(extBaseDir, `${path.join(f.cwd, symDirLogRel)}.base`, "dir");

    expect(
      await runBaseVerbExpectingRejection(
        f.cwd,
        "tests",
        "base",
        `--log=${symDirLogRel}`,
        `--file=${f.status}`,
        "--workflow=build",
      ),
    ).toBe(true);
    expect(fs.readFileSync(extBaseDirVictim0, "utf8")).toBe("KEEP_EXT_BASE_DIR_0\n");

    // 2. {log}.base/0.log under checkout is a symlink to an external file.
    const symLeaf0LogRel = "docs/plans/202611/logs/1-x/symleaf0-gate.log";
    writeGateLogAndReport(f.cwd, symLeaf0LogRel, ["tests/a.test.ts"]);
    const symLeaf0BaseDir = `${path.join(f.cwd, symLeaf0LogRel)}.base`;
    fs.mkdirSync(symLeaf0BaseDir, { recursive: true });
    fs.symlinkSync(extLeafVictim0, path.join(symLeaf0BaseDir, "0.log"));

    expect(
      await runBaseVerbExpectingRejection(
        f.cwd,
        "tests",
        "base",
        `--log=${symLeaf0LogRel}`,
        `--file=${f.status}`,
        "--workflow=build",
      ),
    ).toBe(true);
    expect(fs.readFileSync(extLeafVictim0, "utf8")).toBe("KEEP_EXT_LEAF_0\n");

    // 3. {log}.base/1.log is a symlink to a tracked file when multiple files fail.
    const symLeaf1LogRel = "docs/plans/202611/logs/1-x/symleaf1-gate.log";
    writeGateLogAndReport(f.cwd, symLeaf1LogRel, ["tests/a.test.ts", "tests/b.test.ts"]);
    const symLeaf1BaseDir = `${path.join(f.cwd, symLeaf1LogRel)}.base`;
    fs.mkdirSync(symLeaf1BaseDir, { recursive: true });
    fs.symlinkSync(
      path.join(f.cwd, "tracked-base-victim.log"),
      path.join(symLeaf1BaseDir, "1.log"),
    );

    expect(
      await runBaseVerbExpectingRejection(
        f.cwd,
        "tests",
        "base",
        `--log=${symLeaf1LogRel}`,
        `--file=${f.status}`,
        "--workflow=build",
      ),
    ).toBe(true);
    expect(fs.readFileSync(path.join(f.cwd, "tracked-base-victim.log"), "utf8")).toBe(
      "KEEP_TRACKED_BASE_LOG\n",
    );

    // 4. {log}.base is a regular file (non-directory) or {log}.base/0.log is a directory (non-regular file).
    const fileAsBaseLogRel = "docs/plans/202611/logs/1-x/file-as-base.log";
    writeGateLogAndReport(f.cwd, fileAsBaseLogRel, ["tests/a.test.ts"]);
    fs.writeFileSync(`${path.join(f.cwd, fileAsBaseLogRel)}.base`, "NOT_A_DIR\n");

    expect(
      await runBaseVerbExpectingRejection(
        f.cwd,
        "tests",
        "base",
        `--log=${fileAsBaseLogRel}`,
        `--file=${f.status}`,
        "--workflow=build",
      ),
    ).toBe(true);
    expect(fs.readFileSync(`${path.join(f.cwd, fileAsBaseLogRel)}.base`, "utf8")).toBe(
      "NOT_A_DIR\n",
    );

    const dirAsZeroLogRel = "docs/plans/202611/logs/1-x/dir-as-zero.log";
    writeGateLogAndReport(f.cwd, dirAsZeroLogRel, ["tests/a.test.ts"]);
    fs.mkdirSync(path.join(`${path.join(f.cwd, dirAsZeroLogRel)}.base`, "0.log"), {
      recursive: true,
    });

    expect(
      await runBaseVerbExpectingRejection(
        f.cwd,
        "tests",
        "base",
        `--log=${dirAsZeroLogRel}`,
        `--file=${f.status}`,
        "--workflow=build",
      ),
    ).toBe(true);

    // 5. Checkout-relative logDir traverses a symlinked ancestor directory inside top.
    writeGateLogAndReport(extAncestorDir, "gate.log", ["tests/a.test.ts"]);
    fs.symlinkSync(extAncestorDir, path.join(f.cwd, "docs/plans/202611/linked-base-dir"), "dir");

    expect(
      await runBaseVerbExpectingRejection(
        f.cwd,
        "tests",
        "base",
        "--log=docs/plans/202611/linked-base-dir/gate.log",
        `--file=${f.status}`,
        "--workflow=build",
      ),
    ).toBe(true);
    expect(fs.readFileSync(extAncestorVictim0, "utf8")).toBe("KEEP_ANCESTOR_BASE_0\n");

    // 6. Outside-checkout --log with --diagnose also refuses {log}.base/0.log symlink targets.
    const outsideGateRel = "outside-gate.log";
    const outsideGateFull = path.join(f.root, outsideGateRel);
    writeGateLogAndReport(f.root, outsideGateRel, ["tests/a.test.ts"]);
    fs.mkdirSync(`${outsideGateFull}.base`, { recursive: true });
    fs.symlinkSync(extOutsideVictim0, path.join(`${outsideGateFull}.base`, "0.log"));

    expect(
      await runBaseVerbExpectingRejection(
        f.cwd,
        "tests",
        "base",
        `--log=${outsideGateFull}`,
        `--file=${f.status}`,
        "--workflow=build",
        "--diagnose",
      ),
    ).toBe(true);
    expect(fs.readFileSync(extOutsideVictim0, "utf8")).toBe("KEEP_OUTSIDE_BASE_0\n");

    // 7. Legitimate OS-level symlinks above top and outbox paths continue to work.
    const osAliasParent = path.join(f.root, "os-base-alias-parent");
    fs.symlinkSync(f.root, osAliasParent, "dir");
    const osAliasCwd = path.join(osAliasParent, "repo");
    const legitGateLogRel = "docs/plans/202611/logs/1-x/legit-base-gate.log";
    writeGateLogAndReport(f.cwd, legitGateLogRel, ["tests/a.test.ts"]);
    const legitAliasRes = await bkit(
      osAliasCwd,
      "tests",
      "base",
      `--log=${legitGateLogRel}`,
      `--file=${f.status}`,
      "--workflow=build",
    );
    expect(legitAliasRes.code, legitAliasRes.err).toBe(0);
    expect(legitAliasRes.json).toMatchObject({
      verdict: "none",
      failing: 1,
      branch: 1,
    });
    expect(
      fs.lstatSync(path.join(`${path.join(f.cwd, legitGateLogRel)}.base`, "0.log")).isFile(),
    ).toBe(true);

    const fDiag = producerFixture({ "tests/a.test.ts": spec({ "case-0": "pass" }) });
    await runFailedGate(
      fDiag,
      {
        logLine: "outbox-base-rerun-gate",
        reports: {
          "gate.xml":
            '<testsuite><testcase file="tests/a.test.ts" classname="tests/a.test.ts" name="case-0"><failure message="boom"/></testcase></testsuite>',
        },
      },
      { log: "evidence/outbox-gate.log" },
    );
    const outboxDiagRes = await bkit(
      fDiag.cwd,
      "tests",
      "base",
      "--log=evidence/outbox-gate.log",
      `--file=${fDiag.status}`,
      "--workflow=build",
      `--out=${fDiag.out}`,
      "--diagnose",
    );
    expect(outboxDiagRes.code, outboxDiagRes.err).toBe(0);
    expect(outboxDiagRes.json).toMatchObject({
      verdict: "none",
      diagnostic: {
        verdict: "PASS",
        sourceStatus: "verified",
        evidenceStatus: "complete",
      },
    });
  });
});
