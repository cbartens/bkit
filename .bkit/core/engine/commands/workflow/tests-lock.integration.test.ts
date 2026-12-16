import { type ChildProcess, spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { useGateRunner } from "../../../../../vitest.gate-fixture";
import { spawnGroup, stopGroup } from "../../../../../vitest.process-group";
import { tierTimeouts } from "../../../../../vitest.timeout-budget";
import { requireTsx } from "../../../../../vitest.tsx-bin";

const BUDGET = tierTimeouts(true);
const CLI = path.resolve(".bkit/core/engine/cli.ts");
const TEMPLATE = path.resolve(".bkit/templates/scripts/ci/bkit-machine-lock.sh");
const GATE = "bkit:gate:static-unit";
const TEST = "src/planned.test.ts";
const NAME = "planned failure";

interface Result {
  status: number | null;
  stdout: string;
  stderr: string;
  ms: number;
}
interface GateEvent {
  event: "start" | "end";
  id: string;
  at: number;
  env: Record<string, string>;
  nested: number | null;
}
let tmp: string;
let cwd: string;
let cache: string;
let eventsFile: string;
let env: NodeJS.ProcessEnv;
let children: ChildProcess[];

useGateRunner();

function git(...args: string[]): void {
  const result = spawnSync(
    "git",
    [
      "-c",
      "user.name=Test",
      "-c",
      "user.email=test@example.invalid",
      "-c",
      "commit.gpgsign=false",
      ...args,
    ],
    { cwd, env, encoding: "utf-8" },
  );
  expect(result.status, result.stderr).toBe(0);
}

beforeEach(() => {
  tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tests-lock-")));
  cwd = path.join(tmp, "consumer");
  cache = path.join(tmp, "cache");
  eventsFile = path.join(tmp, "events.jsonl");
  children = [];
  env = {
    ...process.env,
    XDG_CACHE_HOME: cache,
    BKIT_ENGINE_JOURNAL: "off",
    GATE_EVENTS: eventsFile,
  };
  for (const key of Object.keys(env)) {
    if (
      key.startsWith("GIT_") ||
      key.startsWith("LOCAL_STACK_LOCK_") ||
      key.startsWith("BKIT_TEST_") ||
      key === "CI" ||
      key === "BKIT_LOCK_WAIT_S"
    )
      delete env[key];
  }
  env.BKIT_TEST_SLOTS = "1";
  fs.mkdirSync(path.join(cwd, "scripts", "ci"), { recursive: true });
  fs.mkdirSync(path.join(cwd, "src"));
  fs.copyFileSync(TEMPLATE, path.join(cwd, "scripts", "ci", "bkit-machine-lock.sh"));
  fs.copyFileSync(
    path.resolve("scripts/ci/bkit-test-awake.mjs"),
    path.join(cwd, "scripts", "ci", "bkit-test-awake.mjs"),
  );
  fs.mkdirSync(path.join(cwd, "node_modules"));
  fs.symlinkSync(
    fs.realpathSync(path.resolve("node_modules/cross-spawn")),
    path.join(cwd, "node_modules", "cross-spawn"),
    "dir",
  );
  fs.writeFileSync(path.join(cwd, ".gitignore"), "logs/\nnode_modules/\n");
  fs.writeFileSync(
    path.join(cwd, "package.json"),
    JSON.stringify({
      private: true,
      scripts: {
        [GATE]: "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node gate.mjs",
        "bkit:gate:changed":
          "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node gate.mjs",
        "bkit:test:file": "node report.mjs",
      },
    }),
  );
  fs.writeFileSync(
    path.join(cwd, "gate.mjs"),
    [
      'import fs from "node:fs";',
      'import { spawnSync } from "node:child_process";',
      'import { setTimeout as delay } from "node:timers/promises";',
      'const record = (event, nested = null) => fs.appendFileSync(process.env.GATE_EVENTS, JSON.stringify({event, id: process.env.GATE_ID || "gate", at: Date.now(), env: Object.fromEntries(["BKIT_TEST_WORKERS", "LOCAL_STACK_LOCK_OWNER_tests", "LOCAL_STACK_LOCK_WAIT_S", "LOCAL_STACK_LOCK_WHO"].map(key => [key, process.env[key] || ""])), nested}) + "\\n");',
      'record("start");',
      "const deadline = Date.now() + 30000;",
      'while (process.env.GATE_RELEASE_FILE && !fs.existsSync(process.env.GATE_RELEASE_FILE)) { if (Date.now() >= deadline) throw new Error("gate release timed out"); await delay(20); }',
      'const nested = process.env.GATE_NESTED ? spawnSync("bash", ["scripts/ci/bkit-machine-lock.sh", "run", "nested", "--lock", "tests", "--", "node", "-e", "process.stdout.write(\\\"nested ran\\\")"], {encoding: "utf8", timeout: 3000}) : null;',
      'if (nested) process.stdout.write(nested.stdout || "");',
      'record("end", nested ? nested.status : null);',
      "process.exit(Number(process.env.GATE_EXIT || 0));",
    ].join("\n"),
  );
  fs.writeFileSync(
    path.join(cwd, "report.mjs"),
    `import fs from "node:fs";\nfs.writeFileSync(process.env.BKIT_TEST_REPORT, '<testsuite tests="1" failures="1"><testcase name="${NAME}" file="${TEST}"><failure message="planned assertion">expected one to equal two</failure></testcase></testsuite>');\nprocess.exit(1);\n`,
  );
  fs.writeFileSync(
    path.join(cwd, TEST),
    `import { it, expect } from "vitest";\nit("${NAME}", () => { expect(1).toBe(2); });\n`,
  );
  fs.writeFileSync(
    path.join(cwd, "plan.md"),
    [
      "# Plan",
      "<!-- bkit:group 1 start -->",
      "### TASK GROUP 1: Example",
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** Implement the planned behavior",
      "  - **DONE WHEN:** the assertion passes",
      "  - **TEST FIRST:**",
      `    - \`${TEST}\` \`${NAME}\` fails before implementation`,
      "<!-- bkit:task 1 end -->",
      "<!-- bkit:group 1 end -->",
      "",
    ].join("\n"),
  );
  fs.writeFileSync(path.join(cwd, "status.jsonl"), "");
  git("init", "-q", "-b", "dev");
  git("add", "--all");
  git("commit", "-q", "-m", "fixture");
});

afterEach(async () => {
  await Promise.all(children.map(stopGroup));
  fs.rmSync(tmp, { recursive: true, force: true });
});

function execute(args: string[], extra: Record<string, string> = {}): Result {
  const started = Date.now();
  const result = spawnSync(requireTsx(), [CLI, "tests", ...args, "--json"], {
    cwd,
    env: { ...env, ...extra },
    encoding: "utf-8",
    timeout: BUDGET.testTimeout,
  });
  return {
    status: result.status,
    stdout: result.stdout,
    stderr: result.stderr,
    ms: Date.now() - started,
  };
}

function start(args: string[], extra: Record<string, string> = {}) {
  const started = Date.now();
  const child = spawnGroup(requireTsx(), [CLI, "tests", ...args, "--json"], {
    cwd,
    env: { ...env, ...extra },
    stdio: ["ignore", "pipe", "pipe"],
  });
  children.push(child);
  let stdout = "";
  let stderr = "";
  child.stdout.on("data", (data: Buffer) => (stdout += data.toString()));
  child.stderr.on("data", (data: Buffer) => (stderr += data.toString()));
  const done = new Promise<Result>((resolve) =>
    child.on("close", (status) => resolve({ status, stdout, stderr, ms: Date.now() - started })),
  );
  return { child, done };
}

async function waitForFile(file: string, text: string, child: ChildProcess): Promise<void> {
  const until = Date.now() + BUDGET.hookTimeout;
  while (Date.now() < until) {
    if (fs.existsSync(file) && fs.readFileSync(file, "utf-8").includes(text)) return;
    if (child.exitCode !== null || child.signalCode !== null)
      throw new Error(`process exited before writing ${text} to ${file}`);
    await delay(20);
  }
  throw new Error(`process did not write ${text} to ${file}`);
}

async function hold() {
  const child = spawnGroup(
    "bash",
    [
      "-c",
      '. scripts/ci/bkit-machine-lock.sh; take_local_stack_lock "external holder" tests || exit 1; exec sleep 30',
    ],
    { cwd, env, stdio: "ignore" },
  );
  children.push(child);
  await waitForFile(
    path.join(cache, "bkit", "machine-lock", "tests.lock.holder"),
    "external holder",
    child,
  );
  const done = new Promise<void>((resolve) => child.on("exit", () => resolve()));
  return { child, done };
}

const runArgs = (log = "logs/run.md") => ["run", `--gate=${GATE}`, `--log=${log}`];
const output = (result: Result): Record<string, unknown> => JSON.parse(result.stdout);
const events = (): GateEvent[] =>
  fs.existsSync(eventsFile)
    ? fs
        .readFileSync(eventsFile, "utf-8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line) as GateEvent)
    : [];

/** Replace the gate's work while retaining its lock wrapper. */
function gatePrefix(value: string): string {
  const prefix = value.match(/^bash scripts\/ci\/bkit-machine-lock\.sh run --lock tests -- /)?.[0];
  if (!prefix) throw new Error(`Gate wrappers missing: ${value}`);
  return prefix;
}

const queueDir = () => path.join(cache, "bkit", "machine-lock", "tests.queue");

/** Waits until a live ticket in the tests queue contains `text`. */
async function waitForQueued(text: string, child?: ChildProcess): Promise<void> {
  const queued = () =>
    fs.existsSync(queueDir()) &&
    fs.readdirSync(queueDir()).some((name) => {
      if (!/^\d+\.\d{6}-\d+$/.test(name)) return false;
      try {
        return fs.readFileSync(path.join(queueDir(), name), "utf-8").includes(text);
      } catch (err) {
        if ((err as NodeJS.ErrnoException).code === "ENOENT") return false;
        throw err;
      }
    });
  const until = Date.now() + BUDGET.hookTimeout;
  while (!queued() && Date.now() < until) {
    if (child && (child.exitCode !== null || child.signalCode !== null))
      throw new Error(`process exited before queuing ${text}`);
    await delay(20);
  }
  await delay(20);
  expect(child?.exitCode ?? null).toBeNull();
  expect(queued()).toBe(true);
}

describe("tests lock through a consumer's wrapped gate", () => {
  it("a wrapped gate that runs another wrapped gate runs the inner one unlocked, never waiting on itself", async () => {
    const own = JSON.parse(fs.readFileSync(path.resolve("package.json"), "utf-8")) as {
      scripts: Record<string, string>;
    };
    const outer = "bkit:gate:static-unit-integration";
    const ready = path.join(tmp, "outer-ready");
    const release = path.join(tmp, "outer-release");
    const manifest = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf-8")) as {
      scripts: Record<string, string>;
    };
    manifest.scripts[outer] = gatePrefix(own.scripts[outer]!) + "node outer.mjs";
    manifest.scripts[GATE] = gatePrefix(own.scripts[GATE]!) + "node gate.mjs";
    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(manifest));
    fs.writeFileSync(
      path.join(cwd, "outer.mjs"),
      [
        'import fs from "node:fs";',
        'import { spawnSync } from "node:child_process";',
        'import { setTimeout as delay } from "node:timers/promises";',
        `const result = spawnSync("pnpm", ["${GATE}"], { stdio: "inherit", timeout: 5000 });`,
        'fs.writeFileSync(process.env.OUTER_READY, JSON.stringify({owner: process.env.LOCAL_STACK_LOCK_OWNER_tests || "", nested: result.status}));',
        'const until = Date.now() + 30000; while (!fs.existsSync(process.env.OUTER_RELEASE)) { if (Date.now() > until) throw new Error("release timed out"); await delay(20); }',
        "process.exit(result.status ?? 1);",
      ].join("\n"),
    );
    const first = start(["run", `--gate=${outer}`, "--log=logs/outer.md", "--lock-wait-s=2"], {
      OUTER_READY: ready,
      OUTER_RELEASE: release,
    });
    await waitForFile(ready, "nested", first.child);
    const ownership = JSON.parse(fs.readFileSync(ready, "utf-8")) as {
      owner: string;
      nested: number;
    };
    const contrast = execute([...runArgs("logs/contrast.md"), "--lock-wait-s=0"]);
    fs.writeFileSync(release, "release");
    const result = await first.done;
    expect(contrast.status, contrast.stderr).toBe(81);
    expect(result.status, result.stderr).toBe(0);
    expect(ownership.nested).toBe(0);
    expect(ownership.owner).toMatch(/^[1-9][0-9]*$/);
    expect(events().map((event) => event.event)).toEqual(["start", "end"]);
    expect(events()[0]!.env.LOCAL_STACK_LOCK_OWNER_tests).toBe(ownership.owner);
    expect(fs.readFileSync(path.join(cwd, "logs/outer.md"), "utf-8")).not.toContain(
      "waiting for tests",
    );
  });

  it("tests run --file appends no test-run row when it exits 81 on a held tests lock", async () => {
    await hold();
    const result = execute([
      ...runArgs(),
      "--lock-wait-s=0",
      "--file=status.jsonl",
      "--workflow=build",
      "--step=gate",
    ]);
    expect(result.status, result.stderr).toBe(81);
    expect(output(result)).toMatchObject({
      row: null,
      lockHolder: expect.stringContaining("external holder"),
    });
    const rows = fs
      .readFileSync(path.join(cwd, "status.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as Record<string, unknown>);
    expect(rows.filter((r) => r.type === "test-run")).toHaveLength(0);
    expect(rows.filter((r) => r.type === "test-span")).toEqual([
      expect.objectContaining({
        type: "test-span",
        workflow: "build",
        step: "gate",
        outcome: "gave-up",
        testMs: 0,
      }),
    ]);
    expect(events()).toEqual([]);
  });

  it("tests changed exits 81 naming the holder when its wrapped gate gives up on the tests lock", async () => {
    await hold();
    fs.appendFileSync(path.join(cwd, TEST), "// a change\n");
    const result = execute(["changed", `--fallback=${GATE}`, "--lock-wait-s=0"]);
    expect(result.status, result.stderr).toBe(81);
    expect(output(result)).toMatchObject({
      gate: "bkit:gate:changed",
      lockHolder: expect.stringContaining("external holder"),
    });
    expect(result.stderr).toContain("external holder");
    expect(events()).toEqual([]);
  });

  it("tests changed with an unwritable lock dir exits 4 naming the path", () => {
    fs.writeFileSync(cache, "a file cannot hold a lock directory");
    fs.appendFileSync(path.join(cwd, TEST), "// a change\n");
    const result = execute(["changed", `--fallback=${GATE}`]);
    expect(result.status, result.stderr).toBe(4);
    expect(result.stderr).toContain(path.join(cache, "bkit", "machine-lock"));
    expect(output(result)).toMatchObject({ verdict: null });
    expect(events()).toEqual([]);
  });

  it("tests run waits for a held tests lock and runs the gate once the holder finishes", async () => {
    const holder = await hold();
    const run = start([...runArgs(), "--lock-wait-s=10"]);
    await waitForQueued(`bkit tests run ${GATE}`, run.child);
    expect(events()).toEqual([]);
    const releasedAt = Date.now();
    holder.child.kill("SIGTERM");
    await holder.done;
    const result = await run.done;
    expect(result.status, result.stderr).toBe(0);
    expect(output(result)).toMatchObject({ verdict: "PASS", lockHolder: null });
    expect(fs.readFileSync(path.join(cwd, "logs/run.md"), "utf-8")).toContain("waiting for tests");
    expect(events().map((event) => event.event)).toEqual(["start", "end"]);
    expect(events()[0]!.at).toBeGreaterThanOrEqual(releasedAt);
  });

  it("a real lock wait through bkit tests run exits 81 and names the holder", async () => {
    await hold();
    // The wrapper's printed lines go nowhere: only the status file can name the holder.
    const pkgFile = path.join(cwd, "package.json");
    const pkg = JSON.parse(fs.readFileSync(pkgFile, "utf-8")) as {
      scripts: Record<string, string>;
    };
    pkg.scripts[GATE] = `${pkg.scripts[GATE]} 2>/dev/null`;
    fs.writeFileSync(pkgFile, JSON.stringify(pkg));
    const result = execute([
      ...runArgs(),
      "--lock-wait-s=1",
      "--artifact=logs/artifact.md",
      "--fid=example",
      "--step=gate",
    ]);
    expect(result.status, result.stderr).toBe(81);
    expect(result.stderr).not.toContain("gave up after");
    expect(output(result)).toMatchObject({
      lockHolder: expect.stringMatching(
        /^external holder — .+ \(pid [1-9][0-9]*, since [0-9]{2}:[0-9]{2}:[0-9]{2}\)/,
      ),
      artifact: null,
    });
    expect(fs.existsSync(path.join(cwd, "logs/artifact.md"))).toBe(false);
    expect(events()).toEqual([]);
  });

  it("tests run holds the tests lock for the whole gate, so a second tests run waits", async () => {
    const first = start([...runArgs("logs/first.md"), "--lock-wait-s=10"], {
      GATE_ID: "first",
      GATE_RELEASE_FILE: path.join(tmp, "release-first"),
    });
    await waitForFile(eventsFile, '"event":"start"', first.child);
    const second = start([...runArgs("logs/second.md"), "--lock-wait-s=10"], { GATE_ID: "second" });
    await waitForQueued(`bkit tests run ${GATE}`, second.child);
    expect(events().map((event) => event.id)).toEqual(["first"]);
    fs.writeFileSync(path.join(tmp, "release-first"), "release");
    const results = await Promise.all([first.done, second.done]);
    expect(results.map((result) => result.status)).toEqual([0, 0]);
    expect(fs.readFileSync(path.join(cwd, "logs/second.md"), "utf-8")).toContain(
      "waiting for tests",
    );
    expect(events().map((event) => `${event.id}:${event.event}`)).toEqual([
      "first:start",
      "first:end",
      "second:start",
      "second:end",
    ]);
    expect(events()[2]!.at).toBeGreaterThanOrEqual(events()[1]!.at);
  });

  it("tests red runs its test file without waiting for a held tests lock", async () => {
    const holder = await hold();
    const result = execute([
      "red",
      "--file=status.jsonl",
      "--workflow=build",
      "--group=1",
      "--plan=plan.md",
      "--log=logs/red.md",
    ]);
    expect(result.status, result.stderr).toBe(0);
    expect(output(result)).toMatchObject({
      tests: [expect.objectContaining({ testName: NAME, state: "red" })],
    });
    expect(holder.child.exitCode).toBeNull();
    expect(result.ms).toBeLessThan(BUDGET.testTimeout / 2);
    expect(execute([...runArgs(), "--lock-wait-s=0"]).status).toBe(81);
    expect(events()).toEqual([]);
  });

  it("tests run under CI=true never waits on a held tests lock", async () => {
    const holder = await hold();
    const result = execute(runArgs(), { CI: "true" });
    expect(result.status, result.stderr).toBe(0);
    expect(events().map((event) => event.event)).toEqual(["start", "end"]);
    expect(holder.child.exitCode).toBeNull();
    expect(execute([...runArgs(), "--lock-wait-s=0"]).status).toBe(81);
  });

  it("tests run under CI=1 never waits on a held tests lock", async () => {
    const holder = await hold();
    const result = execute(runArgs(), { CI: "1" });
    expect(result.status, result.stderr).toBe(0);
    expect(events().map((event) => event.event)).toEqual(["start", "end"]);
    expect(holder.child.exitCode).toBeNull();
    expect(events()[0]!.env.LOCAL_STACK_LOCK_OWNER_tests).toBe("");
  });

  it("tests run with an unwritable lock dir exits 4 naming the path", () => {
    fs.writeFileSync(cache, "a file cannot hold a lock directory");
    const result = execute(runArgs());
    expect(result.status, result.stderr).toBe(4);
    expect(result.stderr).toContain(path.join(cache, "bkit", "machine-lock"));
    expect(output(result)).toMatchObject({ verdict: null });
    expect(events()).toEqual([]);
  });

  it("tests run exits 4 naming the queue folder when a regular file blocks it", () => {
    const lockDir = path.join(cache, "bkit", "machine-lock");
    fs.mkdirSync(lockDir, { recursive: true });
    const queue = path.join(lockDir, "tests.queue");
    fs.writeFileSync(queue, "a file cannot hold a queue folder");
    const result = execute(runArgs());
    expect(result.status, result.stderr).toBe(4);
    expect(result.stderr).toContain(queue);
    expect(output(result)).toMatchObject({ verdict: null });
    expect(events()).toEqual([]);
  });

  it("tests run with --lock-wait-s=0 exits 81 at once against a held lock", async () => {
    const holder = await hold();
    const result = execute([...runArgs(), "--lock-wait-s=0"]);
    expect(result.status, result.stderr).toBe(81);
    expect(output(result).lockHolder).toEqual(expect.stringContaining("external holder"));
    expect(result.ms).toBeLessThan(BUDGET.testTimeout / 2);
    expect(holder.child.exitCode).toBeNull();
    expect(events()).toEqual([]);
  });

  it("a gate that itself exits 75 is a FAIL verdict, not a lock wait", () => {
    const result = execute(runArgs(), { GATE_EXIT: "75" });
    expect(result.status, result.stderr).toBe(1);
    expect(output(result)).toMatchObject({ verdict: "FAIL", exitCode: 75 });
    expect(events().map((event) => event.event)).toEqual(["start", "end"]);
    expect(events()[0]!.env.LOCAL_STACK_LOCK_OWNER_tests).toMatch(/^[1-9][0-9]*$/);
  });

  it("the gate runs with BKIT_TEST_WORKERS and LOCAL_STACK_LOCK_OWNER_tests set, and a nested run --lock tests inside it does not wait", () => {
    const result = execute([...runArgs(), "--lock-wait-s=2", "--fid=example", "--step=gate"], {
      GATE_NESTED: "1",
    });
    expect(result.status, result.stderr).toBe(0);
    expect(events().map((event) => event.event)).toEqual(["start", "end"]);
    expect(events()[0]!.env).toMatchObject({
      BKIT_TEST_WORKERS: expect.stringMatching(/^[1-9][0-9]*$/),
      LOCAL_STACK_LOCK_OWNER_tests: expect.stringMatching(/^[1-9][0-9]*$/),
      LOCAL_STACK_LOCK_WAIT_S: "2",
      LOCAL_STACK_LOCK_WHO: `bkit tests run ${GATE} example gate`,
    });
    expect(events()[1]!.nested).toBe(0);
    expect(fs.readFileSync(path.join(cwd, "logs/run.md"), "utf-8")).toContain("nested ran");
    expect(fs.readFileSync(path.join(cwd, "logs/run.md"), "utf-8")).not.toContain(
      "waiting for tests",
    );
  });

  it("tests lock through a consumer's wrapped gate tests run under a limit below the real load exits 81 with the reading and runs no gate, and under a limit far above it runs the gate", () => {
    const setMaxLoad = (maxLoadPerCore: number) => {
      const pkgPath = path.join(cwd, "package.json");
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as Record<string, unknown>;
      pkg.bkit = { workflows: { maxLoadPerCore } };
      fs.writeFileSync(pkgPath, JSON.stringify(pkg));
    };
    delete env.BKIT_LOAD_CHECKED;
    delete env.CI;

    setMaxLoad(0.000001);
    const blocked = execute(
      [
        ...runArgs("logs/load-blocked.md"),
        "--file=status.jsonl",
        "--workflow=build",
        "--step=gate",
        "--lock-wait-s=0",
      ],
      { BKIT_RUNTIME: "LOCAL" },
    );
    expect(blocked.status, blocked.stderr).toBe(81);
    expect(blocked.stderr).toContain("1-minute load");
    expect(output(blocked)).toMatchObject({
      row: null,
      verdict: null,
      exitCode: 75,
      lockHolder: expect.stringContaining("1-minute load"),
    });
    expect(fs.readFileSync(path.join(cwd, "status.jsonl"), "utf-8").trim()).toBe("");
    expect(events()).toEqual([]);

    setMaxLoad(100000);
    const allowed = execute(
      [
        ...runArgs("logs/load-allowed.md"),
        "--file=status.jsonl",
        "--workflow=build",
        "--step=gate",
        "--lock-wait-s=0",
      ],
      { BKIT_RUNTIME: "LOCAL" },
    );
    expect(allowed.status, allowed.stderr).toBe(0);
    expect(output(allowed)).toMatchObject({ verdict: "PASS", exitCode: 0 });
    expect(events().map((event) => event.event)).toEqual(["start", "end"]);
  });
});

const jumpMarkers = () =>
  fs.existsSync(queueDir()) ? fs.readdirSync(queueDir()).filter((n) => n.endsWith(".jump")) : [];

describe("bkit tests helper progress", () => {
  const who = `bkit tests run ${GATE} helper gate`;
  const progress = (invocation = "helper-invocation") =>
    execute([
      "progress",
      `--who=${who}`,
      `--checkout=${cwd}`,
      `--invocation=${invocation}`,
      "--budget-ms=1200000",
      `--snapshot=${path.join(tmp, "helper-progress.json")}`,
    ]);
  const helperArgs = (log: string) => [
    ...runArgs(log),
    "--lock-wait-s=30",
    "--fid=helper",
    "--step=gate",
  ];

  it("helper progress observes its exact live waiter and then running work", async () => {
    const initial = progress();
    expect(initial.status, initial.stderr).toBe(0);
    expect(output(initial)).toMatchObject({ state: "unknown", creditedWaitMs: 0 });
    const holder = await hold();
    const release = path.join(tmp, "gate-release");
    const helper = start(helperArgs("logs/helper.md"), {
      GATE_ID: "helper",
      GATE_RELEASE_FILE: release,
    });
    await waitForQueued(who);
    const first = progress();
    expect(first.status, first.stderr).toBe(0);
    expect(output(first)).toMatchObject({ state: "waiting", creditedWaitMs: 0 });
    const second = progress();
    expect(second.status, second.stderr).toBe(0);
    expect(output(second)).toMatchObject({ state: "waiting", creditedWaitMs: expect.any(Number) });
    expect(output(second).creditedWaitMs).toBeGreaterThan(0);
    expect(events()).toEqual([]);
    holder.child.kill("SIGTERM");
    await holder.done;
    await waitForFile(eventsFile, '"event":"start"', helper.child);
    expect(events().map((event) => [event.id, event.event])).toEqual([["helper", "start"]]);
    const acquired = progress();
    expect(acquired.status, acquired.stderr).toBe(0);
    expect(output(acquired)).toMatchObject({ state: "running" });
    const wrongCheckout = execute([
      "progress",
      `--who=${who}`,
      `--checkout=${path.join(tmp, "another-checkout")}`,
      "--invocation=other-helper",
      "--budget-ms=1200000",
      `--snapshot=${path.join(tmp, "other-progress.json")}`,
    ]);
    expect(wrongCheckout.status, wrongCheckout.stderr).toBe(0);
    expect(output(wrongCheckout)).toMatchObject({ state: "unknown", creditedWaitMs: 0 });
    fs.writeFileSync(release, "release");
    const result = await helper.done;
    expect(result.status, result.stderr).toBe(0);
    expect(events().map((event) => [event.id, event.event])).toEqual([
      ["helper", "start"],
      ["helper", "end"],
    ]);
  });

  it("helper progress preserves duplicate-name uncertainty and unrelated lock owners", async () => {
    const initial = progress();
    expect(initial.status, initial.stderr).toBe(0);
    const holder = await hold();
    const holderFile = path.join(cache, "bkit", "machine-lock", "tests.lock.holder");
    const originalHolder = fs.readFileSync(holderFile, "utf8");
    const first = start(helperArgs("logs/duplicate-a.md"), { GATE_ID: "a" });
    await waitForQueued(who);
    const second = start(helperArgs("logs/duplicate-b.md"), { GATE_ID: "b" });
    await expect
      .poll(
        () => fs.readdirSync(queueDir()).filter((name) => /^\d+\.\d{6}-\d+$/.test(name)).length,
        { timeout: BUDGET.hookTimeout },
      )
      .toBe(2);
    const ambiguous = progress();
    expect(ambiguous.status, ambiguous.stderr).toBe(0);
    expect(output(ambiguous)).toMatchObject({ state: "ambiguous", creditedWaitMs: 0 });
    expect(events()).toEqual([]);
    expect(holder.child.exitCode).toBeNull();
    expect(fs.readFileSync(holderFile, "utf8")).toBe(originalHolder);
    expect(jumpMarkers()).toEqual([]);
    holder.child.kill("SIGTERM");
    await holder.done;
    const results = await Promise.all([first.done, second.done]);
    expect(results.map((result) => result.status)).toEqual([0, 0]);
    expect(
      events()
        .filter((event) => event.event === "start")
        .map((event) => event.id),
    ).toEqual(["a", "b"]);
  });
});

describe("helper progress state protection", () => {
  const probe = (snapshot: string, who = "private helper") =>
    execute([
      "progress",
      `--who=${who}`,
      `--checkout=${cwd}`,
      "--invocation=private-invocation",
      "--budget-ms=1200000",
      `--snapshot=${snapshot}`,
    ]);

  it("preserves unrelated files and expires damaged owned snapshots", () => {
    const snapshot = path.join(tmp, "private-progress.json");
    fs.writeFileSync(snapshot, "existing user notes");
    const refused = probe(snapshot);
    expect(refused.status).toBe(2);
    expect(fs.readFileSync(snapshot, "utf8")).toBe("existing user notes");
    fs.writeFileSync(snapshot, JSON.stringify({ kind: "bkit-helper-progress", schema: "damaged" }));
    const expired = probe(snapshot);
    expect(expired.status, expired.stderr).toBe(0);
    expect(output(expired)).toMatchObject({ state: "unknown", remainingMs: 0, creditedWaitMs: 0 });
    expect(fs.statSync(snapshot).mode & 0o777).toBe(0o600);
    const next = probe(snapshot);
    expect(output(next)).toMatchObject({ state: "unknown", remainingMs: 0, creditedWaitMs: 0 });
  });

  it("observes a unique helper identity through the real changed-files gate", async () => {
    const who = "bkit helper private-invocation";
    const snapshot = path.join(tmp, "private-progress.json");
    expect(probe(snapshot, who).status).toBe(0);
    fs.appendFileSync(path.join(cwd, TEST), "\n");
    const holder = await hold();
    const release = path.join(tmp, "gate-release");
    const helper = start(["changed", `--who=${who}`, "--lock-wait-s=30"], {
      GATE_ID: "unique-helper",
      GATE_RELEASE_FILE: release,
    });
    await waitForQueued(who);
    const waiting = probe(snapshot, who);
    expect(waiting.status, waiting.stderr).toBe(0);
    expect(output(waiting)).toMatchObject({ state: "waiting" });
    expect(events()).toEqual([]);
    holder.child.kill("SIGTERM");
    await holder.done;
    await waitForFile(eventsFile, '"event":"start"', helper.child);
    expect(events()[0]!.env.LOCAL_STACK_LOCK_WHO).toBe(who);
    const acquired = probe(snapshot, who);
    expect(output(acquired)).toMatchObject({ state: "running" });
    fs.writeFileSync(release, "release");
    expect((await helper.done).status).toBe(0);
  });

  it("charges an unavailable queue observation before a later verified wait", async () => {
    const who = "bkit helper interrupted-observation";
    const snapshot = path.join(tmp, "private-progress.json");
    expect(probe(snapshot, who).status).toBe(0);
    const holder = await hold();
    fs.appendFileSync(path.join(cwd, TEST), "\n");
    const helper = start(["changed", `--who=${who}`, "--lock-wait-s=30"]);
    await waitForQueued(who);
    expect(output(probe(snapshot, who))).toMatchObject({ state: "waiting", creditedWaitMs: 0 });
    const blocked = path.join(tmp, "blocked-cache");
    fs.writeFileSync(blocked, "file instead of cache");
    const unavailable = execute(
      [
        "progress",
        `--who=${who}`,
        `--checkout=${cwd}`,
        "--invocation=private-invocation",
        "--budget-ms=1200000",
        `--snapshot=${snapshot}`,
      ],
      { XDG_CACHE_HOME: blocked },
    );
    expect(unavailable.status, unavailable.stderr).toBe(0);
    expect(output(unavailable)).toMatchObject({ state: "unknown", creditedWaitMs: 0 });
    expect(output(unavailable).chargedMs).toBeGreaterThan(0);
    expect(output(probe(snapshot, who))).toMatchObject({ state: "waiting", creditedWaitMs: 0 });
    holder.child.kill("SIGTERM");
    await holder.done;
    expect((await helper.done).status).toBe(0);
  });
});

describe("bkit tests jump", () => {
  const whoOf = (fid: string) => `bkit tests run ${GATE} ${fid} gate`;
  const waiterArgs = (fid: string) => [
    ...runArgs(`logs/${fid}.md`),
    "--lock-wait-s=30",
    `--fid=${fid}`,
    "--step=gate",
  ];

  it("tests jump moves a waiting run to the front of the tests line", async () => {
    const holder = await hold();
    const runs = [];
    for (const fid of ["a", "b", "c"]) {
      runs.push(start(waiterArgs(fid), { GATE_ID: fid }));
      await waitForQueued(` ${fid} gate`, runs.at(-1)!.child);
    }
    const jump = execute(["jump", whoOf("c")]);
    expect(jump.status, jump.stderr).toBe(0);
    expect(jumpMarkers()).toHaveLength(1);
    expect(events()).toEqual([]);
    const releasedAt = Date.now();
    holder.child.kill("SIGTERM");
    await holder.done;
    const results = await Promise.all(runs.map((run) => run.done));
    expect(results.map((result) => result.status)).toEqual([0, 0, 0]);
    for (const fid of ["a", "b", "c"]) {
      expect(fs.readFileSync(path.join(cwd, `logs/${fid}.md`), "utf-8")).toContain(
        "waiting for tests",
      );
    }
    const starts = events().filter((event) => event.event === "start");
    expect(starts.map((event) => event.id)).toEqual(["c", "a", "b"]);
    expect(starts[0]!.at).toBeGreaterThanOrEqual(releasedAt);
  });

  it("tests jump refuses a run name no waiting run carries", async () => {
    const holder = await hold();
    const run = start(waiterArgs("a"), { GATE_ID: "a" });
    await waitForQueued(" a gate", run.child);
    const jump = execute(["jump", "nobody-by-that-name"]);
    expect(jump.status, jump.stderr).toBe(1);
    expect(jump.stdout + jump.stderr).toContain("no run named nobody-by-that-name waits for tests");
    expect(jumpMarkers()).toEqual([]);
    holder.child.kill("SIGTERM");
    await holder.done;
    expect((await run.done).status).toBe(0);
    expect(fs.readFileSync(path.join(cwd, "logs/a.md"), "utf-8")).toContain("waiting for tests");
  });

  it("tests jump refuses a run name two waiting runs share", async () => {
    const holder = await hold();
    fs.mkdirSync(queueDir(), { recursive: true });
    const shared = "shared gate run";
    // Held places: the lock script drops a ticket file no live waiter locks.
    fs.writeFileSync(
      path.join(queueDir(), `${Date.now()}.000001-${process.pid}.held`),
      `${shared} — /checkouts/one\n`,
    );
    fs.writeFileSync(
      path.join(queueDir(), `${Date.now()}.000002-${holder.child.pid}.held`),
      `${shared} — /checkouts/two\n`,
    );
    const jump = execute(["jump", shared]);
    expect(jump.status, jump.stderr).toBe(1);
    const text = jump.stdout + jump.stderr;
    expect(text).toContain("/checkouts/one");
    expect(text).toContain("/checkouts/two");
    expect(text).toContain("pass --checkout");
    expect(jumpMarkers()).toEqual([]);
    holder.child.kill("SIGTERM");
    await holder.done;
  });
});

describe("bkit tests helper progress through a symlinked checkout", () => {
  const who = `bkit tests run ${GATE} symlink-helper gate`;
  const helperArgs = (log: string) => [
    ...runArgs(log),
    "--lock-wait-s=30",
    "--fid=symlink-helper",
    "--step=gate",
  ];
  const progressAt = (checkoutPath: string, snapshotPath: string) =>
    execute([
      "progress",
      `--who=${who}`,
      `--checkout=${checkoutPath}`,
      "--invocation=symlink-helper-invocation",
      "--budget-ms=1200000",
      `--snapshot=${snapshotPath}`,
    ]);

  it("helper progress credits a verified lock wait when checkout is passed through a symlink", async () => {
    const symlinkCheckout = path.join(tmp, "consumer-symlink");
    fs.symlinkSync(cwd, symlinkCheckout, "dir");
    const snapshot = path.join(tmp, "symlink-helper-progress.json");

    const initial = progressAt(symlinkCheckout, snapshot);
    expect(initial.status, initial.stderr).toBe(0);
    expect(output(initial)).toMatchObject({ state: "unknown", creditedWaitMs: 0 });

    const holder = await hold();
    const release = path.join(tmp, "symlink-gate-release");
    const helper = start(helperArgs("logs/symlink-helper.md"), {
      GATE_ID: "symlink-helper",
      GATE_RELEASE_FILE: release,
    });
    await waitForQueued(who);

    const first = progressAt(symlinkCheckout, snapshot);
    expect(first.status, first.stderr).toBe(0);
    expect(output(first)).toMatchObject({ state: "waiting", creditedWaitMs: 0 });

    await delay(25);
    const second = progressAt(symlinkCheckout, snapshot);
    expect(second.status, second.stderr).toBe(0);
    expect(output(second)).toMatchObject({ state: "waiting", creditedWaitMs: expect.any(Number) });
    expect(output(second).creditedWaitMs).toBeGreaterThan(0);

    await delay(25);
    const canonicalFollowup = progressAt(cwd, snapshot);
    expect(canonicalFollowup.status, canonicalFollowup.stderr).toBe(0);
    expect(output(canonicalFollowup)).toMatchObject({
      state: "waiting",
      creditedWaitMs: expect.any(Number),
    });
    expect(Number(output(canonicalFollowup).creditedWaitMs)).toBeGreaterThan(
      Number(output(second).creditedWaitMs),
    );

    const missingCheckout = progressAt(
      path.join(tmp, "missing-checkout"),
      path.join(tmp, "missing-checkout-progress.json"),
    );
    expect(missingCheckout.status, missingCheckout.stderr).toBe(0);
    expect(output(missingCheckout)).toMatchObject({ state: "unknown", creditedWaitMs: 0 });

    holder.child.kill("SIGTERM");
    await holder.done;
    await waitForFile(eventsFile, '"event":"start"', helper.child);
    const acquired = progressAt(symlinkCheckout, snapshot);
    expect(acquired.status, acquired.stderr).toBe(0);
    expect(output(acquired)).toMatchObject({ state: "running" });

    fs.writeFileSync(release, "release");
    const result = await helper.done;
    expect(result.status, result.stderr).toBe(0);
    expect(events().map((event) => [event.id, event.event])).toEqual([
      ["symlink-helper", "start"],
      ["symlink-helper", "end"],
    ]);
  });
});

describe("test-span and test-run timing rows across workflow commands", () => {
  const readJsonl = (file: string): Array<Record<string, unknown>> =>
    fs.existsSync(file)
      ? fs
          .readFileSync(file, "utf-8")
          .trim()
          .split("\n")
          .filter(Boolean)
          .map((line) => JSON.parse(line) as Record<string, unknown>)
      : [];

  it("records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry", async () => {
    const statusFile = path.join(cwd, "status.jsonl");
    const holder = await hold();
    const giveUp = execute([
      ...runArgs("logs/give-up.md"),
      "--lock-wait-s=0",
      "--file=status.jsonl",
      "--workflow=build",
      "--step=gate",
    ]);
    await stopGroup(holder.child);

    expect(giveUp.status, giveUp.stderr).toBe(81);
    const afterGiveUp = readJsonl(statusFile);
    expect(afterGiveUp.filter((r) => r.type === "test-run")).toHaveLength(0);
    const giveUpSpans = afterGiveUp.filter((r) => r.type === "test-span");
    expect(giveUpSpans).toHaveLength(1);
    expect(giveUpSpans[0]).toMatchObject({
      type: "test-span",
      workflow: "build",
      step: "gate",
      outcome: "gave-up",
      testMs: 0,
      slots: 1,
    });
    expect(typeof giveUpSpans[0]!.startedAt).toBe("string");
    expect(typeof giveUpSpans[0]!.endedAt).toBe("string");
    expect(typeof giveUpSpans[0]!.lockWaitMs).toBe("number");
    expect(Number(giveUpSpans[0]!.lockWaitMs)).toBeGreaterThanOrEqual(0);

    const retry = execute([
      ...runArgs("logs/retry.md"),
      "--lock-wait-s=5",
      "--file=status.jsonl",
      "--workflow=build",
      "--step=gate",
    ]);
    expect(retry.status, retry.stderr).toBe(0);
    const afterRetry = readJsonl(statusFile);
    const runs = afterRetry.filter((r) => r.type === "test-run");
    expect(runs).toHaveLength(1);
    expect(runs[0]).toMatchObject({
      type: "test-run",
      workflow: "build",
      step: "gate",
      slots: 1,
    });
    expect(typeof runs[0]!.startedAt).toBe("string");
    expect(typeof runs[0]!.durationMs).toBe("number");
    expect(Number(runs[0]!.durationMs)).toBeGreaterThanOrEqual(0);
    expect(typeof runs[0]!.lockWaitMs).toBe("number");
    expect(Number(runs[0]!.lockWaitMs)).toBeGreaterThanOrEqual(0);

    const spans = afterRetry.filter((r) => r.type === "test-span");
    expect(spans).toHaveLength(2);
    expect(spans[1]).toMatchObject({
      type: "test-span",
      workflow: "build",
      step: "gate",
      outcome: "acquired",
      slots: 1,
    });
    expect(typeof spans[1]!.startedAt).toBe("string");
    expect(typeof spans[1]!.endedAt).toBe("string");
    expect(typeof spans[1]!.testMs).toBe("number");
    expect(Number(spans[1]!.testMs)).toBeGreaterThanOrEqual(0);
    expect(typeof spans[1]!.lockWaitMs).toBe("number");
    expect(Number(spans[1]!.lockWaitMs)).toBeGreaterThanOrEqual(0);
  });

  it("records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts", () => {
    const statusRel = "docs/plans/202612/logs/952-span-test/status.jsonl";
    const statusFile = path.join(cwd, statusRel);
    fs.mkdirSync(path.dirname(statusFile), { recursive: true });
    fs.writeFileSync(
      statusFile,
      JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-15T10:00:00.000Z",
      }) + "\n",
    );

    const spansNow = () => readJsonl(statusFile).filter((r) => r.type === "test-span");

    // 1. tests changed
    fs.appendFileSync(path.join(cwd, TEST), "// changed for span test\n");
    const changed = execute(["changed", `--fallback=${GATE}`, "--lock-wait-s=5"]);
    expect(changed.status, changed.stderr).toBe(0);
    expect(spansNow().length).toBeGreaterThanOrEqual(1);
    const afterChangedCount = spansNow().length;

    // 2. tests red (lock-free -> lockWaitMs: 0)
    fs.appendFileSync(
      statusFile,
      JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-plan-tests",
        group: 1,
        status: "DONE",
        at: "2026-12-15T10:00:01.000Z",
      }) + "\n",
    );
    const red = execute([
      "red",
      `--file=${statusRel}`,
      "--workflow=build",
      "--group=1",
      "--plan=plan.md",
      "--log=logs/red.md",
    ]);
    expect(red.status, red.stderr).toBe(0);
    expect(spansNow().length).toBeGreaterThan(afterChangedCount);
    expect(spansNow().at(-1)).toMatchObject({ type: "test-span", lockWaitMs: 0 });
    const afterRedCount = spansNow().length;

    // 3. tests green (lock-free -> lockWaitMs: 0)
    fs.writeFileSync(
      path.join(cwd, "report.mjs"),
      `import fs from "node:fs";\nfs.writeFileSync(process.env.BKIT_TEST_REPORT, '<testsuite tests="1" failures="0"><testcase name="${NAME}" file="${TEST}"/></testsuite>');\nprocess.exit(0);\n`,
    );
    const green = execute([
      "green",
      `--file=${statusRel}`,
      "--workflow=build",
      "--group=1",
      "--plan=plan.md",
      "--log=logs/green.md",
    ]);
    expect(green.status, green.stderr).toBe(0);
    expect(spansNow().length).toBeGreaterThan(afterRedCount);
    expect(spansNow().at(-1)).toMatchObject({ type: "test-span", lockWaitMs: 0 });
    const afterGreenCount = spansNow().length;

    // 4. tests base (runs runTestFile in throwaway base checkout, records test-span in active top status.jsonl)
    const remote = path.join(tmp, "origin.git");
    spawnSync("git", ["init", "--bare", "-q", remote], { env, encoding: "utf-8" });
    git("remote", "add", "origin", remote);
    git("push", "-q", "-u", "origin", "dev");

    const baseLog = path.join(cwd, "logs", "base-gate.md");
    const baseReports = `${baseLog}.reports`;
    fs.mkdirSync(baseReports, { recursive: true });
    fs.writeFileSync(baseLog, "failed gate\n");
    fs.writeFileSync(
      path.join(baseReports, "junit.xml"),
      `<testsuite tests="1" failures="1"><testcase name="${NAME}" file="${TEST}"><failure message="boom">failed</failure></testcase></testsuite>`,
    );
    const baseRes = execute([
      "base",
      "--log=logs/base-gate.md",
      `--file=${statusRel}`,
      "--workflow=build",
    ]);
    expect(baseRes.status, baseRes.stderr).toBe(0);
    expect(spansNow().length).toBeGreaterThan(afterGreenCount);
    expect(spansNow().at(-1)).toMatchObject({ type: "test-span", lockWaitMs: 0 });
    const afterBaseCount = spansNow().length;

    // 5. branches push with pre-push running `bkit ci push-gate` (preserves push receipt!)
    git("checkout", "-q", "-b", "feat/952-span-test");
    fs.appendFileSync(path.join(cwd, "src", "feature.ts"), "export const ok = true;\n");
    git("add", "src/feature.ts", "report.mjs", TEST);
    git("commit", "-q", "-m", "feat(952-span-test): add feature");

    const hookPath = path.join(cwd, ".git", "hooks", "pre-push");
    fs.writeFileSync(
      hookPath,
      `#!/bin/sh\nexec "${requireTsx()}" "${CLI}" ci push-gate --gate=${GATE}\n`,
      {
        mode: 0o755,
      },
    );

    const push = spawnSync(
      requireTsx(),
      [CLI, "branches", "push", "--mode=feature", "--set-upstream", "--json"],
      {
        cwd,
        env,
        encoding: "utf-8",
        timeout: BUDGET.testTimeout,
      },
    );
    expect(push.status, push.stderr).toBe(0);
    expect(spansNow().length).toBeGreaterThan(afterBaseCount);
    const pushSpan = spansNow().at(-1)!;
    expect(pushSpan).toMatchObject({
      type: "test-span",
      workflow: "build",
      slots: 1,
    });
    expect(typeof pushSpan.testMs).toBe("number");
    expect(typeof pushSpan.lockWaitMs).toBe("number");

    const headSha = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd,
      env,
      encoding: "utf-8",
    }).stdout.trim();
    const receiptFile = path.join(cwd, ".git", "bkit-outbox", "push-gates", `${headSha}.json`);
    expect(fs.existsSync(receiptFile), "push receipt missing after branches push").toBe(true);
    const receipt = JSON.parse(fs.readFileSync(receiptFile, "utf-8")) as Record<string, unknown>;
    expect(receipt).toMatchObject({ sha: headSha, gate: GATE, passed: true });
  });

  it("branches push records a test-span row when another IN_PROGRESS status log exists in the repo", () => {
    const month = new Date().toISOString().slice(0, 7).replace("-", "");
    const remote = path.join(tmp, "origin.git");
    spawnSync("git", ["init", "--bare", "-q", remote], { env, encoding: "utf-8" });
    git("remote", "add", "origin", remote);
    git("push", "-q", "-u", "origin", "dev");

    git("checkout", "-q", "-b", "feat/952-push-multi");
    fs.writeFileSync(path.join(cwd, "src", "feature.ts"), "export const ok = true;\n");
    git("add", "src/feature.ts");
    git("commit", "-q", "-m", "feat(952-push-multi): add feature");

    const ownStatus = path.join(cwd, `docs/plans/${month}/logs/952-push-multi/status.jsonl`);
    const siblingStatus = path.join(cwd, `docs/plans/${month}/logs/999-other-run/status.jsonl`);
    for (const file of [ownStatus, siblingStatus]) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(
        file,
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-15T10:00:00.000Z",
        }) + "\n",
      );
    }

    const hookPath = path.join(cwd, ".git", "hooks", "pre-push");
    fs.writeFileSync(
      hookPath,
      `#!/bin/sh\nexec "${requireTsx()}" "${CLI}" ci push-gate --gate=${GATE}\n`,
      { mode: 0o755 },
    );

    const push = spawnSync(
      requireTsx(),
      [CLI, "branches", "push", "--mode=feature", "--set-upstream", "--json"],
      {
        cwd,
        env,
        encoding: "utf-8",
        timeout: BUDGET.testTimeout,
      },
    );
    expect(push.status, push.stderr).toBe(0);

    const ownSpans = readJsonl(ownStatus).filter((r) => r.type === "test-span");
    expect(ownSpans).toHaveLength(1);
    expect(ownSpans[0]).toMatchObject({
      type: "test-span",
      workflow: "build",
      step: "branches-push",
      slots: 1,
    });
    expect(typeof ownSpans[0]!.testMs).toBe("number");
    expect(typeof ownSpans[0]!.lockWaitMs).toBe("number");

    const siblingSpans = readJsonl(siblingStatus).filter((r) => r.type === "test-span");
    expect(siblingSpans).toHaveLength(0);
  });

  it("tests base records a test-span row when another IN_PROGRESS status log exists in the repo", () => {
    const month = new Date().toISOString().slice(0, 7).replace("-", "");
    const remote = path.join(tmp, "origin.git");
    spawnSync("git", ["init", "--bare", "-q", remote], { env, encoding: "utf-8" });
    git("remote", "add", "origin", remote);
    git("push", "-q", "-u", "origin", "dev");

    const ownRel = `docs/plans/${month}/logs/952-base-multi/status.jsonl`;
    const ownStatus = path.join(cwd, ownRel);
    const siblingStatus = path.join(cwd, `docs/plans/${month}/logs/999-other-run/status.jsonl`);
    for (const file of [ownStatus, siblingStatus]) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(
        file,
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-15T10:00:00.000Z",
        }) + "\n",
      );
    }

    const baseLog = path.join(cwd, "logs", "base-gate.md");
    const baseReports = `${baseLog}.reports`;
    fs.mkdirSync(baseReports, { recursive: true });
    fs.writeFileSync(baseLog, "failed gate\n");
    fs.writeFileSync(
      path.join(baseReports, "junit.xml"),
      `<testsuite tests="1" failures="1"><testcase name="${NAME}" file="${TEST}"><failure message="boom">failed</failure></testcase></testsuite>`,
    );

    const baseRes = execute([
      "base",
      "--log=logs/base-gate.md",
      `--file=${ownRel}`,
      "--workflow=build",
    ]);
    expect(baseRes.status, baseRes.stderr).toBe(0);

    const ownSpans = readJsonl(ownStatus).filter((r) => r.type === "test-span");
    expect(ownSpans).toHaveLength(1);
    expect(ownSpans[0]).toMatchObject({
      type: "test-span",
      workflow: "build",
      step: "tests-base",
      lockWaitMs: 0,
    });
    expect(typeof ownSpans[0]!.testMs).toBe("number");

    const siblingSpans = readJsonl(siblingStatus).filter((r) => r.type === "test-span");
    expect(siblingSpans).toHaveLength(0);
  });
});
