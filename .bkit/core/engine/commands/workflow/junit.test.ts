import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { pathToFileURL } from "node:url";

import { afterEach, describe, expect, it } from "vitest";

import { localLimit } from "../../../../../vitest.timeout-budget";
import { LOCK_STATUS_FILE_ENV } from "../lib";
import {
  appendTestSpan,
  BKIT_LOAD_CHECKED,
  caseLabel,
  logEnv,
  parseJunit,
  reportFailures,
  resolveLoadBudgetS,
  resolveSpanTestMs,
  runGateUnderLock,
  runTestFile,
  underTestsLock,
  waitForRoom,
} from "./junit";

const dirs: string[] = [];
const tmp = () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-junit-"));
  dirs.push(dir);
  return dir;
};

/**
 * Whether `pid` still runs. A killed process stays listed as a zombie (state `Z`) until its parent
 * reaps it, and in a container whose first process never does, that is for good.
 */
const isRunning = (pid: number): boolean =>
  /^[^Z]/.test(
    spawnSync("ps", ["-o", "stat=", "-p", String(pid)], { encoding: "utf-8" }).stdout.trim(),
  );

afterEach(() => {
  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

const report = (body: string) => `<testsuite>${body}</testsuite>`;

describe("logEnv", () => {
  it("drops pnpm's silent reporter and keeps every other variable and reporter", () => {
    const silent = logEnv({ npm_config_reporter: "silent", PATH: "/bin" }, { EXTRA: "1" });
    expect(silent).toEqual({ PATH: "/bin", EXTRA: "1" });
    expect(logEnv({ npm_config_reporter: "ndjson" })).toEqual({ npm_config_reporter: "ndjson" });
    expect(logEnv({}, { npm_config_reporter: "silent" })).toEqual({});
  });
});

describe("parseJunit", () => {
  it("reads classname and file as null when a case carries neither", () => {
    expect(parseJunit(report('<testcase name="a"/>'))[0]).toMatchObject({
      name: "a",
      classname: null,
      file: null,
    });
  });
});

describe("caseLabel", () => {
  it("caseLabel names the suite of a node test and leaves a test outside a suite alone", () => {
    const label = (attributes: string) =>
      caseLabel(parseJunit(report(`<testcase name="deep" ${attributes}/>`))[0]!);
    const file = "/repo/a.test.mjs";

    expect(label(`classname="other suite" file="${file}"`)).toBe(`${file} > other suite > deep`);
    // `node --test` joins nested suites with a dot.
    expect(label(`classname="outer.inner" file="${file}"`)).toBe(`${file} > outer.inner > deep`);

    // `node --test` writes `test` for a test outside a suite.
    expect(label(`classname="test" file="${file}"`)).toBe(`${file} > deep`);
    expect(label(`classname="${file}" file="${file}"`)).toBe(`${file} > deep`);
    expect(label(`classname="" file="${file}"`)).toBe(`${file} > deep`);
    expect(label(`file="${file}"`)).toBe(`${file} > deep`);
    expect(label('classname="a.bats"')).toBe("a.bats > deep");
    expect(label("")).toBe("deep");
    // A relative path with a class name, as the lint report writes it.
    expect(label('classname="lint" file="src/edited.ts"')).toBe("src/edited.ts > deep");
  });
});

describe("reportFailures", () => {
  it("lists failures and errors, [] for a clean report and null with no report", () => {
    const dir = tmp();
    expect(reportFailures(dir)).toBeNull();
    fs.writeFileSync(path.join(dir, "ok.xml"), report('<testcase name="a"/>'));
    expect(reportFailures(dir)).toEqual([]);
    fs.writeFileSync(
      path.join(dir, "bad.xml"),
      report(
        '<testcase name="b"><failure message="x"/></testcase><testcase name="c"><error/></testcase>',
      ),
    );
    expect(reportFailures(dir)?.length).toBe(2);
    expect(reportFailures(dir)?.map((c) => c.name)).toEqual(["b", "c"]);
  });
});

/** A gate that prints a line, writes $STATUS_BODY (when set) to the lock status file, and exits `code`. */
const gate = (code: number) => [
  "sh",
  "-c",
  `echo "gate ran with $GATE_EXTRA"; [ -z "$STATUS_BODY" ] || printf '%s' "$STATUS_BODY" > "$${LOCK_STATUS_FILE_ENV}"; exit ${code}`,
];

describe("runGateUnderLock", () => {
  it.each([
    { name: "ran and passed", code: 0, status: "", lock: "gate", outcome: null },
    { name: "ran and failed", code: 1, status: "", lock: "gate", outcome: null },
    {
      name: "could not take the busy lock (the wait gave up)",
      code: 75,
      status: "lock=tests\noutcome=gave-up\nholder=other run\n",
      lock: "lock-wait",
      outcome: { outcome: "gave-up" },
    },
    {
      name: "could not take the lock at all (refused)",
      code: 73,
      status: "lock=tests\noutcome=refused\nholder=\n",
      lock: "could-not-run",
      outcome: { outcome: "refused" },
    },
    {
      name: "was stopped at the hold limit",
      code: 124,
      status: "lock=tests\noutcome=held-too-long\nholder=this run\n",
      lock: "could-not-run",
      outcome: { outcome: "held-too-long" },
    },
  ])("a gate that $name returns its exit code and lock outcome $lock", (c) => {
    const dir = tmp();
    const log = path.join(dir, "logs", "gate.log");
    const run = runGateUnderLock(gate(c.code), dir, log, {
      GATE_EXTRA: "extra",
      STATUS_BODY: c.status,
    });
    expect(run.exitCode).toBe(c.code);
    expect(run.lock).toBe(c.lock);
    expect(run).toMatchObject({ status: c.outcome });
    expect(fs.readFileSync(log, "utf-8")).toContain("gate ran with extra");
  });

  it("drops pnpm's silent reporter from the gate's environment, as runToLog does", () => {
    const dir = tmp();
    const log = path.join(dir, "gate.log");
    const argv = ["sh", "-c", 'echo "reporter=[$npm_config_reporter]"'];
    const run = runGateUnderLock(
      argv,
      dir,
      log,
      {},
      { base: { ...process.env, npm_config_reporter: "silent" } },
    );
    expect(run.exitCode).toBe(0);
    expect(fs.readFileSync(log, "utf-8")).toContain("reporter=[]");
  });

  it("a missing command exits 127 and says so in the log", () => {
    const dir = tmp();
    const log = path.join(dir, "gate.log");
    const run = runGateUnderLock(["bkit-no-such-command-998"], dir, log);
    expect(run).toMatchObject({ exitCode: 127, lock: "gate", status: null });
    expect(fs.readFileSync(log, "utf-8")).toContain("bkit-no-such-command-998");
  });

  it("copies the status file to forwardStatusTo before reading it", () => {
    const dir = tmp();
    const outer = path.join(dir, "outer-status");
    const body = "lock=tests\noutcome=gave-up\nholder=other run\n";
    const run = runGateUnderLock(
      gate(75),
      dir,
      path.join(dir, "gate.log"),
      { STATUS_BODY: body },
      { forwardStatusTo: outer },
    );
    expect(run.lock).toBe("lock-wait");
    expect(fs.readFileSync(outer, "utf-8")).toBe(body);
  });

  const localBase = (): NodeJS.ProcessEnv => {
    const base: NodeJS.ProcessEnv = { ...process.env, BKIT_RUNTIME: "LOCAL" };
    delete base.BKIT_LOAD_CHECKED;
    delete base.CI;
    return base;
  };

  it("runGateUnderLock never starts the command when the load wait gives up, writes the give-up line into its log and writes the load-high status file", () => {
    const dir = tmp();
    fs.writeFileSync(
      path.join(dir, "package.json"),
      JSON.stringify({ name: "fixture", bkit: { testing: { maxLoadPerCore: 0.000001 } } }),
    );
    const marker = path.join(dir, "ran");
    const log = path.join(dir, "logs", "gate.log");
    const outer = path.join(dir, "outer-status");
    const run = runGateUnderLock(
      ["sh", "-c", 'touch "$MARKER"'],
      dir,
      log,
      { MARKER: marker, LOCAL_STACK_LOCK_WAIT_S: "0" },
      { base: localBase(), forwardStatusTo: outer },
    );
    expect(fs.existsSync(marker)).toBe(false);
    expect(run.exitCode).toBe(75);
    expect(run.lock).toBe("lock-wait");
    expect(run.status).toMatchObject({
      lock: "tests",
      outcome: "load-high",
      holder: expect.stringContaining("1-minute load"),
    });
    const logText = fs.readFileSync(log, "utf-8");
    expect(logText).toContain("1-minute load");
    expect(logText).not.toContain("[machine-lock]");
    expect(fs.readFileSync(outer, "utf-8")).toContain("lock=tests\noutcome=load-high\n");
  });

  it("runGateUnderLock hands the command BKIT_LOAD_CHECKED=1 and the remaining budget as LOCAL_STACK_LOCK_WAIT_S", () => {
    const dir = tmp();
    fs.writeFileSync(
      path.join(dir, "package.json"),
      JSON.stringify({ name: "fixture", bkit: { testing: { maxLoadPerCore: 100000 } } }),
    );
    const log = path.join(dir, "gate.log");
    const run = runGateUnderLock(
      [
        "sh",
        "-c",
        'printf "checked=%s wait=%s\\n" "$BKIT_LOAD_CHECKED" "$LOCAL_STACK_LOCK_WAIT_S"',
      ],
      dir,
      log,
      { LOCAL_STACK_LOCK_WAIT_S: "45" },
      { base: localBase() },
    );
    expect(run.exitCode).toBe(0);
    expect(run.lock).toBe("gate");
    expect(fs.readFileSync(log, "utf-8")).toContain("checked=1 wait=45");
  });
});

describe("underTestsLock", () => {
  it("names a fresh status file in the env it hands over and classifies a collapsed exit from the file alone", () => {
    const seen: string[] = [];
    const run = underTestsLock((env) => {
      const file = env[LOCK_STATUS_FILE_ENV]!;
      seen.push(file);
      fs.writeFileSync(file, "lock=tests\noutcome=held-too-long\nholder=\n");
      return null;
    });
    expect(run).toMatchObject({ exitCode: null, lock: "could-not-run" });
    expect(fs.existsSync(seen[0]!)).toBe(false);
    expect(underTestsLock(() => 0)).toMatchObject({
      exitCode: 0,
      lock: "gate",
      status: null,
      lockWaitMs: 0,
      slots: null,
    });
  });

  it("appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists", () => {
    const dir = tmp();
    const statusDir = path.join(dir, "docs", "plans", "202612", "logs", "952-done");
    fs.mkdirSync(statusDir, { recursive: true });
    const statusFile = path.join(statusDir, "status.jsonl");
    const completedRows =
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-15T10:00:00.000Z",
        }),
        JSON.stringify({
          type: "workflow-done",
          workflow: "build",
          at: "2026-12-15T10:05:00.000Z",
        }),
      ].join("\n") + "\n";
    fs.writeFileSync(statusFile, completedRows);

    // No IN_PROGRESS run exists in `dir` -> silent no-op.
    const implicit = appendTestSpan(dir, {
      step: "tests-changed",
      startedAt: "2026-12-15T10:06:00.000Z",
      endedAt: "2026-12-15T10:06:05.000Z",
      testMs: 4000,
      lockWaitMs: 1000,
      outcome: "acquired",
      slots: 1,
    });
    expect(implicit).toBeNull();
    expect(fs.readFileSync(statusFile, "utf-8")).toBe(completedRows);

    // Explicit file + workflow writes a test-span row unconditionally.
    const explicitFile = path.join(dir, "explicit-status.jsonl");
    fs.writeFileSync(explicitFile, "");
    const written = appendTestSpan(dir, {
      file: explicitFile,
      workflow: "build",
      step: "gate",
      startedAt: "2026-12-15T10:06:00.000Z",
      endedAt: "2026-12-15T10:06:05.000Z",
      testMs: 4000,
      lockWaitMs: 1000,
      outcome: "acquired",
      slots: 2,
    });
    expect(written).toMatchObject({
      type: "test-span",
      workflow: "build",
      step: "gate",
      startedAt: "2026-12-15T10:06:00.000Z",
      endedAt: "2026-12-15T10:06:05.000Z",
      testMs: 4000,
      lockWaitMs: 1000,
      outcome: "acquired",
      slots: 2,
    });
    const rows = fs
      .readFileSync(explicitFile, "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line) as Record<string, unknown>);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ type: "test-span", workflow: "build", step: "gate" });

    // underTestsLock captures timing fields both with a 6-line status file and for lockless callers.
    const locked = underTestsLock((lockEnv) => {
      fs.writeFileSync(
        lockEnv[LOCK_STATUS_FILE_ENV]!,
        "lock=tests\noutcome=acquired\nholder=\nwait_ms=120\nheld_ms=450\nslots=2\n",
      );
      return 0;
    });
    expect(locked).toMatchObject({
      exitCode: 0,
      lock: "gate",
      lockWaitMs: 120,
      slots: 2,
    });
    expect(typeof locked.startedAt).toBe("string");
    expect(typeof locked.endedAt).toBe("string");
    expect(locked.durationMs).toBeGreaterThanOrEqual(0);

    const lockless = underTestsLock(() => 0);
    expect(lockless).toMatchObject({
      exitCode: 0,
      lock: "gate",
      status: null,
      lockWaitMs: 0,
      slots: null,
    });
    expect(typeof lockless.startedAt).toBe("string");
    expect(typeof lockless.endedAt).toBe("string");
    expect(lockless.durationMs).toBeGreaterThanOrEqual(0);
  });

  it("appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets", () => {
    const root = fs.realpathSync(tmp());
    const cwd = path.join(root, "repo");
    const outside = path.join(root, "outside");
    fs.mkdirSync(cwd, { recursive: true });
    fs.mkdirSync(outside, { recursive: true });

    const baseSpan = {
      workflow: "build",
      step: "tests-red",
      startedAt: "2026-12-15T10:00:00.000Z",
      endedAt: "2026-12-15T10:00:05.000Z",
      testMs: 5000,
      lockWaitMs: 0,
      outcome: "passed",
      slots: 1,
    };

    const outsideExisting = path.join(outside, "existing.jsonl");
    fs.writeFileSync(outsideExisting, "sentinel\n");
    fs.symlinkSync(outsideExisting, path.join(cwd, "existing-link.jsonl"));
    expect(appendTestSpan(cwd, { ...baseSpan, file: "existing-link.jsonl" })).toBeNull();
    expect(fs.readFileSync(outsideExisting, "utf-8")).toBe("sentinel\n");

    const outsideMissing = path.join(outside, "dangling-target.jsonl");
    fs.symlinkSync(outsideMissing, path.join(cwd, "dangling-link.jsonl"));
    expect(appendTestSpan(cwd, { ...baseSpan, file: "dangling-link.jsonl" })).toBeNull();
    expect(fs.existsSync(outsideMissing)).toBe(false);

    const outsideNestedDir = path.join(outside, "nested");
    expect(appendTestSpan(cwd, { ...baseSpan, file: "../outside/nested/escape.jsonl" })).toBeNull();
    expect(fs.existsSync(outsideNestedDir)).toBe(false);

    fs.symlinkSync(outside, path.join(cwd, "dir-link"));
    const viaDirNested = path.join(outside, "via-dir");
    expect(appendTestSpan(cwd, { ...baseSpan, file: "dir-link/via-dir/escape.jsonl" })).toBeNull();
    expect(fs.existsSync(viaDirNested)).toBe(false);
  });

  it("resolveSpanTestMs zeroes gave-up and refused runs and preserves heldMs or lock-free duration", () => {
    expect(
      resolveSpanTestMs(
        { lock: "tests", outcome: "gave-up", holder: "other", waitMs: 3200, slots: 2 },
        3250,
        3200,
      ),
    ).toBe(0);
    expect(resolveSpanTestMs({ lock: "tests", outcome: "refused", holder: "" }, 45, 0)).toBe(0);
    expect(
      resolveSpanTestMs(
        { lock: "tests", outcome: "acquired", holder: "", waitMs: 1400, heldMs: 250, slots: 2 },
        1700,
        1400,
      ),
    ).toBe(250);
    expect(
      resolveSpanTestMs({ lock: "tests", outcome: "acquired", holder: "", waitMs: 400 }, 950, 400),
    ).toBe(550);
    expect(resolveSpanTestMs(null, 620, 0)).toBe(620);
    expect(resolveSpanTestMs(null, 620, 0, true)).toBe(0);
  });

  it("appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root", () => {
    const root = fs.realpathSync(tmp());
    const repo = path.join(root, "repo");
    const sub = path.join(repo, "packages", "sub");
    const outside = path.join(root, "outside");
    fs.mkdirSync(sub, { recursive: true });
    fs.mkdirSync(outside, { recursive: true });

    const init = spawnSync("git", ["init", "-q", "-b", "feat/952-sub"], { cwd: repo });
    expect(init.status).toBe(0);

    const statusFile = path.join(
      repo,
      "docs",
      "plans",
      "202612",
      "logs",
      "952-sub",
      "status.jsonl",
    );
    fs.mkdirSync(path.dirname(statusFile), { recursive: true });
    fs.writeFileSync(
      statusFile,
      `${JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-15T10:00:00.000Z",
      })}\n`,
    );

    const baseSpan = {
      step: "branches-push",
      startedAt: "2026-12-15T10:01:00.000Z",
      endedAt: "2026-12-15T10:01:05.000Z",
      testMs: 4500,
      lockWaitMs: 500,
      outcome: "acquired",
      slots: 2,
    };

    // Implicit call from a subdirectory resolves the active run under the checkout root and writes.
    const implicit = appendTestSpan(sub, baseSpan);
    expect(implicit).toMatchObject({
      type: "test-span",
      workflow: "build",
      step: "branches-push",
      testMs: 4500,
      lockWaitMs: 500,
      outcome: "acquired",
      slots: 2,
    });

    // Explicit call from a subdirectory targeting a path inside the checkout root also succeeds.
    const explicit = appendTestSpan(sub, {
      ...baseSpan,
      workflow: "build",
      file: "../../docs/plans/202612/logs/952-sub/status.jsonl",
      step: "tests-red",
    });
    expect(explicit).toMatchObject({ type: "test-span", step: "tests-red" });

    const lines = fs
      .readFileSync(statusFile, "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(lines.filter((l) => l.type === "test-span")).toHaveLength(2);

    // Paths escaping outside the git checkout root are still refused without creating targets.
    const escapeTarget = path.join(outside, "escape.jsonl");
    expect(
      appendTestSpan(sub, {
        ...baseSpan,
        workflow: "build",
        file: "../../../outside/escape.jsonl",
      }),
    ).toBeNull();
    expect(fs.existsSync(escapeTarget)).toBe(false);

    // Leaf symlinks inside the checkout pointing outside are still refused.
    const linkTarget = path.join(outside, "link-target.jsonl");
    fs.symlinkSync(linkTarget, path.join(repo, "leaf-link.jsonl"));
    expect(
      appendTestSpan(sub, {
        ...baseSpan,
        workflow: "build",
        file: "../../leaf-link.jsonl",
      }),
    ).toBeNull();
    expect(fs.existsSync(linkTarget)).toBe(false);
  });

  it("underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files", () => {
    const dbLock = underTestsLock((lockEnv) => {
      fs.writeFileSync(
        lockEnv[LOCK_STATUS_FILE_ENV]!,
        "lock=database\noutcome=acquired\nholder=other\nwait_ms=1800\nheld_ms=420\nslots=1\n",
      );
      return 0;
    });
    expect(dbLock.lockWaitMs).toBe(0);
    expect(dbLock.slots).toBeNull();
    expect(dbLock.lock).toBe("gate");

    const unnamedLock = underTestsLock((lockEnv) => {
      fs.writeFileSync(
        lockEnv[LOCK_STATUS_FILE_ENV]!,
        "lock=\noutcome=gave-up\nholder=other\nwait_ms=2500\nslots=1\n",
      );
      return 0;
    });
    expect(unnamedLock.lockWaitMs).toBe(0);
    expect(unnamedLock.slots).toBeNull();

    expect(
      resolveSpanTestMs(
        { lock: "database", outcome: "gave-up", holder: "other", waitMs: 3200, slots: 1 },
        900,
        0,
      ),
    ).toBe(900);
    expect(resolveSpanTestMs({ lock: "database", outcome: "refused", holder: "" }, 750, 0)).toBe(
      750,
    );
    expect(
      resolveSpanTestMs(
        { lock: "database", outcome: "acquired", holder: "", waitMs: 400, heldMs: 120, slots: 1 },
        950,
        0,
      ),
    ).toBe(950);
    expect(
      resolveSpanTestMs(
        { lock: "", outcome: "acquired", holder: "", waitMs: 400, heldMs: 120, slots: 1 },
        800,
        0,
      ),
    ).toBe(800);
  });
});

describe("JUnit report symlink containment", () => {
  it("inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories", async () => {
    const { inventoryJunitReports, readFailureReports } = await import("./junit");
    const root = fs.realpathSync(tmp());
    const reportsDir = path.join(root, "reports");
    const externalDir = path.join(root, "external");
    fs.mkdirSync(path.join(reportsDir, "nested"), { recursive: true });
    fs.mkdirSync(path.join(externalDir, "sub"), { recursive: true });

    fs.writeFileSync(
      path.join(reportsDir, "real.xml"),
      report('<testcase name="real-fail"><failure message="boom"/></testcase>'),
    );
    fs.writeFileSync(
      path.join(reportsDir, "nested", "inner.xml"),
      report('<testcase name="inner-pass"/>'),
    );
    fs.writeFileSync(
      path.join(externalDir, "secret-leaf.xml"),
      report('<testcase name="leaked-leaf"><failure message="secret"/></testcase>'),
    );
    fs.writeFileSync(
      path.join(externalDir, "sub", "secret-dir.xml"),
      report('<testcase name="leaked-subdir"><failure message="secret"/></testcase>'),
    );

    fs.symlinkSync(
      path.join(externalDir, "secret-leaf.xml"),
      path.join(reportsDir, "leaf-link.xml"),
    );
    fs.symlinkSync(path.join(externalDir, "sub"), path.join(reportsDir, "linked-sub"), "dir");
    fs.symlinkSync(path.join(reportsDir, "real.xml"), path.join(reportsDir, "intra-leaf-link.xml"));
    fs.symlinkSync(path.join(reportsDir, "nested"), path.join(reportsDir, "intra-dir-link"), "dir");

    const inventoried = inventoryJunitReports(reportsDir);
    expect(inventoried.map((entry) => entry.rel)).toEqual(["nested/inner.xml", "real.xml"]);
    expect(inventoried.flatMap((entry) => entry.cases.map((c) => c.name))).toEqual([
      "inner-pass",
      "real-fail",
    ]);

    const failures = readFailureReports(reportsDir);
    expect(failures).not.toBeNull();
    expect(failures?.all.map((c) => c.name)).toEqual(["real-fail"]);
    expect(failures?.distinct.map((c) => c.name)).toEqual(["real-fail"]);
    expect(failures?.hashes.size).toBe(1);
    expect(failures?.hashes.has("real.xml")).toBe(true);

    const linksOnlyDir = path.join(root, "links-only");
    fs.mkdirSync(linksOnlyDir, { recursive: true });
    fs.symlinkSync(
      path.join(externalDir, "secret-leaf.xml"),
      path.join(linksOnlyDir, "leaf-link.xml"),
    );
    fs.symlinkSync(path.join(externalDir, "sub"), path.join(linksOnlyDir, "linked-sub"), "dir");
    expect(inventoryJunitReports(linksOnlyDir)).toEqual([]);
    expect(readFailureReports(linksOnlyDir)).toBeNull();
  });

  it("checkoutRelPath resolves symlinked directories before checking checkout containment", async () => {
    const { checkoutRelPath } = await import("./junit");
    const root = fs.realpathSync(tmp());
    const top = path.join(root, "repo");
    const outside = path.join(root, "outside");
    fs.mkdirSync(path.join(top, "docs"), { recursive: true });
    fs.mkdirSync(path.join(top, "src", "real-dir"), { recursive: true });
    fs.mkdirSync(outside, { recursive: true });

    fs.writeFileSync(path.join(outside, "secret.txt"), "outside\n");
    fs.writeFileSync(path.join(top, "src", "real-dir", "tracked.ts"), "export const x = 1;\n");

    fs.symlinkSync(outside, path.join(top, "docs", "escape-link"), "dir");
    fs.symlinkSync(path.join(top, "src", "real-dir"), path.join(top, "docs", "intra-link"), "dir");
    const topAlias = path.join(root, "repo-alias");
    fs.symlinkSync(top, topAlias, "dir");

    expect(checkoutRelPath(top, path.join(top, "docs", "escape-link", "secret.txt"))).toBeNull();
    expect(
      checkoutRelPath(top, path.join(top, "docs", "escape-link", "nested", "missing.json")),
    ).toBeNull();
    expect(checkoutRelPath(top, path.join(top, "docs", "intra-link", "tracked.ts"))).toBe(
      "src/real-dir/tracked.ts",
    );
    expect(checkoutRelPath(top, path.join(top, "docs", "intra-link", "planned.ts"))).toBe(
      "src/real-dir/planned.ts",
    );
    expect(checkoutRelPath(topAlias, path.join(top, "src", "real-dir", "tracked.ts"))).toBe(
      "src/real-dir/tracked.ts",
    );
    expect(checkoutRelPath(top, path.join(topAlias, "src", "real-dir", "tracked.ts"))).toBe(
      "src/real-dir/tracked.ts",
    );
    expect(checkoutRelPath(top, top)).toBeNull();
  });

  it("reportFailures skips live and dangling symlinked xml files while preserving recursive order", async () => {
    const { inventoryJunitReports } = await import("./junit");
    const root = fs.realpathSync(tmp());
    const externalDir = path.join(root, "external");
    fs.mkdirSync(path.join(externalDir, "sub"), { recursive: true });
    fs.writeFileSync(
      path.join(externalDir, "secret-leaf.xml"),
      report('<testcase name="leaked-leaf"><failure message="secret"/></testcase>'),
    );
    fs.writeFileSync(
      path.join(externalDir, "sub", "secret-sub.xml"),
      report('<testcase name="leaked-subdir"><failure message="secret"/></testcase>'),
    );

    const liveOnlyDir = path.join(root, "live-only");
    fs.mkdirSync(liveOnlyDir, { recursive: true });
    fs.writeFileSync(
      path.join(liveOnlyDir, "real.xml"),
      report('<testcase name="real-fail"><failure message="boom"/></testcase>'),
    );
    fs.symlinkSync(
      path.join(externalDir, "secret-leaf.xml"),
      path.join(liveOnlyDir, "live-leaf.xml"),
    );
    fs.symlinkSync(path.join(liveOnlyDir, "real.xml"), path.join(liveOnlyDir, "intra-leaf.xml"));

    const reportsDir = path.join(root, "reports");
    fs.mkdirSync(path.join(reportsDir, "a-nested"), { recursive: true });
    fs.writeFileSync(
      path.join(reportsDir, "z-root.xml"),
      report('<testcase name="root-fail"><failure message="root"/></testcase>'),
    );
    fs.writeFileSync(
      path.join(reportsDir, "a-nested", "child.xml"),
      report('<testcase name="nested-error"><error message="nested"/></testcase>'),
    );
    fs.writeFileSync(
      path.join(reportsDir, "a-nested", "passing.xml"),
      report('<testcase name="nested-pass"/>'),
    );
    fs.symlinkSync(
      path.join(externalDir, "missing-root.xml"),
      path.join(reportsDir, "dangling-root.xml"),
    );
    fs.symlinkSync(
      path.join(externalDir, "missing-child.xml"),
      path.join(reportsDir, "a-nested", "dangling-child.xml"),
    );
    fs.symlinkSync(
      path.join(externalDir, "secret-leaf.xml"),
      path.join(reportsDir, "live-leaf.xml"),
    );
    fs.symlinkSync(path.join(reportsDir, "z-root.xml"), path.join(reportsDir, "intra-leaf.xml"));
    fs.symlinkSync(path.join(externalDir, "sub"), path.join(reportsDir, "linked-sub"), "dir");

    expect(reportFailures(liveOnlyDir)?.map((c) => c.name)).toEqual(["real-fail"]);

    const found = reportFailures(reportsDir);
    expect(found?.map((c) => [c.name, c.state])).toEqual([
      ["root-fail", "failure"],
      ["nested-error", "error"],
    ]);

    const inventoried = inventoryJunitReports(reportsDir);
    expect(inventoried.map((entry) => entry.rel)).toEqual([
      "a-nested/child.xml",
      "a-nested/passing.xml",
      "z-root.xml",
    ]);
    expect(inventoried.flatMap((entry) => entry.failures)).toHaveLength(2);

    const linksOnlyDir = path.join(root, "links-only");
    fs.mkdirSync(linksOnlyDir, { recursive: true });
    fs.symlinkSync(
      path.join(externalDir, "secret-leaf.xml"),
      path.join(linksOnlyDir, "live-leaf.xml"),
    );
    fs.symlinkSync(
      path.join(externalDir, "missing.xml"),
      path.join(linksOnlyDir, "dangling-leaf.xml"),
    );
    fs.symlinkSync(path.join(externalDir, "sub"), path.join(linksOnlyDir, "linked-sub"), "dir");
    expect(reportFailures(linksOnlyDir)).toBeNull();

    const cleanPlusLinksDir = path.join(root, "clean-plus-links");
    fs.mkdirSync(cleanPlusLinksDir, { recursive: true });
    fs.writeFileSync(path.join(cleanPlusLinksDir, "ok.xml"), report('<testcase name="ok"/>'));
    fs.symlinkSync(
      path.join(externalDir, "secret-leaf.xml"),
      path.join(cleanPlusLinksDir, "live-leaf.xml"),
    );
    fs.symlinkSync(
      path.join(externalDir, "missing.xml"),
      path.join(cleanPlusLinksDir, "dangling-leaf.xml"),
    );
    expect(reportFailures(cleanPlusLinksDir)).toEqual([]);

    const reportsDirSymlink = path.join(root, "reports-dir-symlink");
    fs.symlinkSync(reportsDir, reportsDirSymlink, "dir");
    expect(reportFailures(reportsDirSymlink)).toBeNull();
    expect(reportFailures(path.join(root, "nonexistent-reports-dir"))).toBeNull();
  });
});

describe("bkit-gate-changed static lint JUnit integration", () => {
  it("parses warning-only lint XML from the gate template into non-null failures with file, rule, and scope labels", async () => {
    const templatePath = path.resolve(".bkit/templates/scripts/ci/bkit-gate-changed.mjs");
    const mod = (await import(pathToFileURL(templatePath).href)) as {
      parseLintJson: (text: string, root?: string) => unknown[] | null;
      groupDiagnosticsByFile: (
        diagnostics: unknown[],
        changedFiles: string[],
        scopeReasons?: Map<string, string> | Record<string, string>,
      ) => unknown[];
      buildStaticJunitXml: (
        stage: string,
        fileFailures: unknown[],
        opts?: { exitCode?: number; checkedFiles?: string[]; changedFiles?: string[] },
      ) => string;
      writeStaticJunit: (reportDir: string, stage: string, xml: string) => string | null;
    };

    const root = process.cwd();
    const warningsJson = JSON.stringify([
      {
        filePath: path.join(root, "src/edited.ts"),
        messages: [
          {
            ruleId: "no-unused-vars",
            severity: 1,
            message: "Value <T> & 'x' is unused",
            line: 3,
            column: 9,
          },
        ],
      },
      {
        filePath: path.join(root, "src/imported.ts"),
        messages: [
          {
            ruleId: "no-console",
            severity: 1,
            message: "Unexpected console statement",
            line: 7,
            column: 1,
          },
        ],
      },
    ]);

    const diags = mod.parseLintJson(warningsJson, root);
    expect(diags).not.toBeNull();
    const grouped = mod.groupDiagnosticsByFile(diags!, ["src/edited.ts"]);
    const xml = mod.buildStaticJunitXml("lint", grouped, { exitCode: 1 });

    const dir = tmp();
    const written = mod.writeStaticJunit(dir, "lint", xml);
    expect(written).not.toBeNull();

    const failures = reportFailures(dir);
    expect(failures).not.toBeNull();
    expect(failures).toHaveLength(2);
    expect(failures!.map(caseLabel)).toEqual([
      "src/edited.ts > lint [directly changed]: no-unused-vars",
      "src/imported.ts > lint [in scope by import]: no-console",
    ]);
    expect(failures![0]!.detail).toContain("Value <T> & 'x' is unused");

    const cleanDir = tmp();
    const cleanXml = mod.buildStaticJunitXml("lint", [], {
      exitCode: 0,
      checkedFiles: ["src/edited.ts"],
      changedFiles: ["src/edited.ts"],
    });
    mod.writeStaticJunit(cleanDir, "lint", cleanXml);
    expect(reportFailures(cleanDir)).toEqual([]);
  });
});

describe("waitForRoom", () => {
  const pkgDir = (maxLoadPerCore: number) => {
    const dir = tmp();
    fs.writeFileSync(
      path.join(dir, "package.json"),
      JSON.stringify({ name: "fixture", bkit: { testing: { maxLoadPerCore } } }),
    );
    return dir;
  };
  const perCoreForLimit10 = () => 10 / os.availableParallelism();

  it("waitForRoom starts at once while the 1-minute load is below the limit", () => {
    const dir = pkgDir(perCoreForLimit10());
    const sleeps: number[] = [];
    const notes: string[] = [];
    const res = waitForRoom({
      cwd: dir,
      env: { BKIT_RUNTIME: "LOCAL" },
      readLoad: () => 4.2,
      now: () => 1_000,
      sleep: (ms: number) => sleeps.push(ms),
      note: (line: string) => notes.push(line),
    });
    expect(res.ok).toBe(true);
    expect(res.waitedS).toBe(0);
    expect(res.load).toBe(4.2);
    expect(res.limit).toBeCloseTo(10, 5);
    expect(sleeps).toEqual([]);
    expect(notes).toEqual([]);
  });

  it("waitForRoom polls until the load falls below the limit and reports the seconds waited", () => {
    const dir = pkgDir(perCoreForLimit10());
    const readings = [12.5, 11.0, 10.0, 9.5];
    let idx = 0;
    let clock = 0;
    const sleeps: number[] = [];
    const res = waitForRoom({
      cwd: dir,
      budgetS: 60,
      env: { BKIT_RUNTIME: "LOCAL" },
      readLoad: () => readings[Math.min(idx++, readings.length - 1)]!,
      now: () => clock,
      sleep: (ms: number) => {
        sleeps.push(ms);
        clock += ms;
      },
    });
    expect(res.ok).toBe(true);
    expect(res.waitedS).toBe(15);
    expect(res.load).toBe(9.5);
    expect(res.limit).toBeCloseTo(10, 5);
    expect(sleeps).toEqual([5_000, 5_000, 5_000]);
  });

  const loadUntil = (cutoffMs: number, high: number, low: number, getClock: () => number) => () =>
    getClock() < cutoffMs ? high : low;

  it("waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited", () => {
    const dir = pkgDir(perCoreForLimit10());
    let clock = 0;
    const res = waitForRoom({
      cwd: dir,
      budgetS: 60,
      env: { BKIT_RUNTIME: "LOCAL" },
      readLoad: () => 12.27,
      now: () => clock,
      sleep: (ms: number) => {
        clock += ms;
      },
    });
    expect(res.ok).toBe(false);
    expect(res.waitedS).toBe(60);
    expect(res.load).toBe(12.27);
    expect(res.limit).toBeCloseTo(10, 5);
    expect(res.message).toContain("1-minute load 12.27, limit 10.00, waited 60 s");
  });

  it("waitForRoom writes the waiting note at the first high reading and then once per minute, not on every poll", () => {
    const dir = pkgDir(perCoreForLimit10());
    let clock = 0;
    const notes: Array<{ atMs: number; line: string }> = [];
    const res = waitForRoom({
      cwd: dir,
      budgetS: 120,
      env: { BKIT_RUNTIME: "LOCAL" },
      readLoad: loadUntil(75_000, 12.5, 8.0, () => clock),
      now: () => clock,
      sleep: (ms: number) => {
        clock += ms;
      },
      note: (line: string) => notes.push({ atMs: clock, line }),
    });
    expect(res.ok).toBe(true);
    expect(res.waitedS).toBe(75);
    expect(notes).toHaveLength(2);
    expect(notes[0]!.atMs).toBe(0);
    expect(notes[0]!.line).toContain("waiting for room");
    expect(notes[1]!.atMs).toBe(60_000);
    expect(notes[1]!.line).toContain("waiting for room");
  });

  it("waitForRoom is skipped under CI=true through the real classify, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED", () => {
    const activeDir = pkgDir(perCoreForLimit10());
    const disabledDir = pkgDir(0);
    let reads = 0;
    const readLoad = () => {
      reads += 1;
      return 99;
    };

    const ciRes = waitForRoom({
      cwd: activeDir,
      env: { CI: "true" },
      readLoad,
    });
    expect(ciRes.ok).toBe(true);
    expect(ciRes.waitedS).toBe(0);

    const zeroRes = waitForRoom({
      cwd: disabledDir,
      env: { BKIT_RUNTIME: "LOCAL" },
      readLoad,
    });
    expect(zeroRes.ok).toBe(true);
    expect(zeroRes.waitedS).toBe(0);

    const checkedRes = waitForRoom({
      cwd: activeDir,
      env: { BKIT_RUNTIME: "LOCAL", [BKIT_LOAD_CHECKED]: "1" },
      readLoad,
    });
    expect(checkedRes.ok).toBe(true);
    expect(checkedRes.waitedS).toBe(0);

    expect(reads).toBe(0);
  });

  const finiteStep = (ms: number, add: (delta: number) => void): void => {
    if (Number.isFinite(ms) && ms > 0) add(ms);
  };

  const highForPolls = (count: number, high: number, low: number) => {
    let seen = 0;
    return () => (seen++ < count ? high : low);
  };

  it("resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings", () => {
    const overflowing = "9".repeat(306);
    expect(resolveLoadBudgetS({}, Number.NaN)).toBe(60);
    expect(resolveLoadBudgetS({}, Number.POSITIVE_INFINITY)).toBe(60);
    expect(resolveLoadBudgetS({}, Number.NEGATIVE_INFINITY)).toBe(60);
    expect(resolveLoadBudgetS({ BKIT_LOCK_WAIT_S: overflowing })).toBe(60);
    expect(resolveLoadBudgetS({ LOCAL_STACK_LOCK_WAIT_S: overflowing })).toBe(60);
    expect(
      resolveLoadBudgetS({ LOCAL_STACK_LOCK_WAIT_S: overflowing, BKIT_LOCK_WAIT_S: "15" }),
    ).toBe(15);
    expect(resolveLoadBudgetS({ BKIT_LOCK_WAIT_S: "25" }, Number.NaN)).toBe(25);
  });

  it("waitForRoom never passes NaN or Infinity to sleep on a non-finite budget", () => {
    const dir = pkgDir(perCoreForLimit10());

    const nanSleeps: number[] = [];
    let nanClock = 0;
    const nanRes = waitForRoom({
      cwd: dir,
      budgetS: Number.NaN,
      env: { BKIT_RUNTIME: "LOCAL" },
      readLoad: highForPolls(2, 12.5, 5.0),
      now: () => nanClock,
      sleep: (ms: number) => {
        nanSleeps.push(ms);
        finiteStep(ms, (delta) => {
          nanClock += delta;
        });
      },
    });
    expect(nanRes.ok).toBe(true);
    expect(nanSleeps).toEqual([5_000, 5_000]);
    expect(nanSleeps.every(Number.isFinite)).toBe(true);

    const infSleeps: number[] = [];
    let infClock = 0;
    const infRes = waitForRoom({
      cwd: dir,
      budgetS: Number.POSITIVE_INFINITY,
      env: { BKIT_RUNTIME: "LOCAL" },
      readLoad: loadUntil(120_000, 12.5, 5.0, () => infClock),
      now: () => infClock,
      sleep: (ms: number) => {
        infSleeps.push(ms);
        finiteStep(ms, (delta) => {
          infClock += delta;
        });
      },
    });
    expect(infRes.ok).toBe(false);
    expect(infRes.waitedS).toBe(60);
    expect(infSleeps.every(Number.isFinite)).toBe(true);
  });
});

describe("runTestFile", () => {
  it("runTestFile honours an explicit budgetS and returns waitedS", () => {
    const dir = tmp();
    fs.writeFileSync(
      path.join(dir, "package.json"),
      JSON.stringify({ name: "fixture", bkit: { testing: { maxLoadPerCore: 0.000001 } } }),
    );
    const log = path.join(dir, "logs", "file.log");
    const base: NodeJS.ProcessEnv = {
      ...process.env,
      BKIT_RUNTIME: "LOCAL",
      BKIT_LOCK_WAIT_S: "1",
    };
    delete base.CI;
    delete base[BKIT_LOAD_CHECKED];
    delete base.LOCAL_STACK_LOCK_WAIT_S;

    const ran = runTestFile(dir, "tests/a.test.ts", log, { base, budgetS: 0 });
    expect(ran.exitCode).toBe(75);
    expect(ran.waitedS).toBe(0);
    expect(ran.lockStatus).toMatchObject({
      lock: "tests",
      outcome: "load-high",
      holder: expect.stringContaining("waited 0 s"),
    });
    expect(fs.readFileSync(log, "utf-8")).toContain("waited 0 s");
  });

  it("terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly", () => {
    const dir = tmp();
    const bin = path.join(dir, "bin");
    fs.mkdirSync(bin, { recursive: true });
    const childPidFile = path.join(dir, "child.pid");
    const runner = path.join(bin, "pnpm");
    fs.writeFileSync(
      runner,
      [
        "#!/bin/sh",
        // Far longer than the limit below, so only the group stop can end it in time.
        `node -e 'setTimeout(() => {}, 60000)' &`,
        `echo $! > "${childPidFile}"`,
        "wait",
      ].join("\n"),
      { mode: 0o755 },
    );
    fs.writeFileSync(
      path.join(dir, "package.json"),
      JSON.stringify({ name: "fixture", bkit: { testing: { maxLoadPerCore: 0 } } }),
    );
    const log = path.join(dir, "logs", "timeout.log");
    const base: NodeJS.ProcessEnv = {
      ...process.env,
      PATH: `${bin}:${String(process.env.PATH)}`,
      BKIT_RUNTIME: "LOCAL",
    };
    delete base.CI;
    delete base[BKIT_LOAD_CHECKED];

    const timed = runTestFile(dir, "tests/slow.test.ts", log, {
      base,
      budgetS: 0,
      // Always spent in full: long enough for a busy machine to start the script and write the pid.
      timeoutMs: localLimit(1_500),
    });
    expect(timed.timedOut).toBe(true);
    expect(timed.exitCode).toBe(124);
    const childPid = Number(fs.readFileSync(childPidFile, "utf-8").trim());
    expect(Number.isFinite(childPid)).toBe(true);
    // This test's own process is the known hit that shows `ps` works here.
    expect(isRunning(process.pid)).toBe(true);
    expect(isRunning(childPid)).toBe(false);

    // High-load wait populates waitMs on lockStatus and lockWaitMs on the return value.
    const loadDir = tmp();
    fs.writeFileSync(
      path.join(loadDir, "package.json"),
      JSON.stringify({ name: "fixture", bkit: { testing: { maxLoadPerCore: 0.000001 } } }),
    );
    const loadLog = path.join(loadDir, "logs", "load.log");
    const loadBase: NodeJS.ProcessEnv = {
      ...process.env,
      BKIT_RUNTIME: "LOCAL",
      BKIT_LOCK_WAIT_S: "1",
    };
    delete loadBase.CI;
    delete loadBase[BKIT_LOAD_CHECKED];
    delete loadBase.LOCAL_STACK_LOCK_WAIT_S;

    const loaded = runTestFile(loadDir, "tests/a.test.ts", loadLog, {
      base: loadBase,
      budgetS: 1,
    });
    expect(loaded.exitCode).toBe(75);
    expect(loaded.waitedS).toBeGreaterThanOrEqual(1);
    const expectedWaitMs = Math.round(loaded.waitedS * 1000);
    expect(loaded.lockStatus).toMatchObject({
      lock: "tests",
      outcome: "load-high",
      waitMs: expectedWaitMs,
    });
    expect(loaded.lockWaitMs).toBe(expectedWaitMs);
  });
});
