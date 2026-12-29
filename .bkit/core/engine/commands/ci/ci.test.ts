import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { requireTsx } from "../../../../../vitest.tsx-bin";
import { runCommand } from "../lib";
import { testsCommand } from "../workflow/tests";
import {
  ciCommand,
  EXIT_VALE_FAILED,
  formatFindings,
  gateFails,
  globToRegExp,
  netNewFindings,
  proseFiles,
  readSummary,
  resolveBaseRef,
  slopScanArgv,
} from "./ci";
import { localLimit } from "../../../../../vitest.timeout-budget";

const REPO = path.resolve(__dirname, "../../../../..");
const REPO_BIN = path.join(REPO, "node_modules", ".bin");

const dirs: string[] = [];
const ENV_KEYS = [
  "PATH",
  "TMPDIR",
  "SLOP_BASE_REF",
  "BKIT_SLOP_RUN_START_BASE",
  "FAKE_SLOP_JSON",
  "FAKE_SLOP_EXIT",
  "FAKE_SLOP_LOG",
  "FAKE_VALE_EXIT",
  "FAKE_VALE_LOG",
  "FAKE_VALE_SYNC",
  "GIT_CONFIG_COUNT",
  "GIT_CONFIG_KEY_0",
  "GIT_CONFIG_VALUE_0",
];
let savedEnv: Record<string, string | undefined> = {};
let tmpRoot = "";

// Captured before beforeEach points TMPDIR at a per-test directory.
const SYSTEM_TMP = os.tmpdir();

const mkdir = (prefix: string) => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(SYSTEM_TMP, prefix)));
  dirs.push(d);
  return d;
};

/** PATH with `bin` first, ahead of the PATH the test started with. */
const pathWith = (bin: string) => `${bin}${path.delimiter}${savedEnv.PATH ?? ""}`;

/** A child killed by SIGTERM reports either exit status 143 (shell) or signal SIGTERM (node). */
const diedOfSigterm = (res: { status: number | null; signal: NodeJS.Signals | null }) =>
  res.status === 143 || res.signal === "SIGTERM";

beforeEach(() => {
  savedEnv = Object.fromEntries(ENV_KEYS.map((k) => [k, process.env[k]]));
  delete process.env.SLOP_BASE_REF;
  delete process.env.BKIT_SLOP_RUN_START_BASE;
  // The base worktree lands under os.tmpdir(); a private TMPDIR lets each test prove it was removed.
  tmpRoot = mkdir("bkit-ci-tmp-");
  process.env.TMPDIR = tmpRoot;
});

afterEach(() => {
  for (const [k, v] of Object.entries(savedEnv)) {
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

const git = (cwd: string, ...args: string[]) =>
  spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
    cwd,
    encoding: "utf-8",
  }).stdout.trim();

const write = (cwd: string, rel: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
  fs.writeFileSync(path.join(cwd, rel), body);
};

const commit = (cwd: string, msg: string) => {
  git(cwd, "add", "-A");
  git(cwd, "commit", "-q", "--allow-empty", "-m", msg);
  return git(cwd, "rev-parse", "HEAD");
};

/** A repo with two commits; `marker` differs between them so the base worktree's contents are checkable. */
function repo() {
  const cwd = mkdir("bkit-ci-repo-");
  git(cwd, "init", "-q", "-b", "feat/1-x");
  write(cwd, "marker", "base\n");
  const base = commit(cwd, "base");
  write(cwd, "marker", "head\n");
  const head = commit(cwd, "head");
  return { cwd, base, head };
}

/**
 * Put a fake `slop-scan` first on PATH. It prints `$FAKE_SLOP_JSON` (a file),
 * exits `$FAKE_SLOP_EXIT`, and logs its argv, cwd and the base worktree's `marker`.
 */
function fakeSlop(summary: Record<string, unknown> | string, exit = 0) {
  const bin = mkdir("bkit-ci-bin-");
  const json = path.join(bin, "out.json");
  fs.writeFileSync(
    json,
    typeof summary === "string" ? summary : JSON.stringify({ schemaVersion: 2, summary }),
  );
  const log = path.join(bin, "calls.log");
  fs.writeFileSync(
    path.join(bin, "slop-scan"),
    [
      "#!/bin/sh",
      'base=""; prev=""',
      'for a in "$@"; do [ "$prev" = "--base" ] && base="$a"; prev="$a"; done',
      'printf "argv=%s\\ncwd=%s\\nmarker=%s\\n" "$*" "$(pwd -P)" "$(cat "$base/marker" 2>/dev/null)" >> "$FAKE_SLOP_LOG"',
      'cat "$FAKE_SLOP_JSON"',
      'echo "fake slop-scan stderr" >&2',
      'exit "${FAKE_SLOP_EXIT:-0}"',
      "",
    ].join("\n"),
    { mode: 0o755 },
  );
  process.env.PATH = pathWith(bin);
  process.env.FAKE_SLOP_JSON = json;
  process.env.FAKE_SLOP_EXIT = String(exit);
  process.env.FAKE_SLOP_LOG = log;
  return { calls: () => (fs.existsSync(log) ? fs.readFileSync(log, "utf-8") : "") };
}

const summary = (over: Record<string, number> = {}) => ({
  addedCount: 0,
  resolvedCount: 0,
  worsenedCount: 0,
  netFindingCount: 0,
  netRepoScore: 0,
  ...over,
});

/** A `slop-scan delta --json` change; `added` / `worsened` carry a head snapshot, `resolved` a base one. */
const change = (status: string, file: string | null, ruleId: string, message: string, line = 1) => {
  const snapshot = { message, primaryLocation: { path: file, line }, locations: [] };
  return {
    status,
    path: file,
    ruleId,
    base: status === "added" ? null : snapshot,
    head: status === "resolved" ? null : snapshot,
  };
};

async function run(cwd: string, argv: string[], verb = "slop") {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(["ci", verb, ...argv, "--json"], [ciCommand], {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

/** No base worktree left behind: not registered in the repo, nothing left in TMPDIR. */
function expectCleaned(cwd: string) {
  expect(git(cwd, "worktree", "list", "--porcelain").match(/^worktree /gm)).toHaveLength(1);
  expect(fs.readdirSync(tmpRoot).filter((f) => f.startsWith("slop-delta"))).toEqual([]);
}

describe("bkit ci slop — gate decision", () => {
  it("fails on a net-new finding, prints the guidance, and removes the base worktree", async () => {
    const { cwd, base } = repo();
    const fake = fakeSlop(summary({ addedCount: 1, netFindingCount: 1, netRepoScore: 3.5 }));
    const r = await run(cwd, [`--base=${base}`]);
    expect(r.code).toBe(1);
    expect(r.json).toEqual({
      passed: false,
      skipped: null,
      baseRef: base,
      base,
      added: 1,
      resolved: 0,
      worsened: 0,
      netFindingCount: 1,
      netScore: 3.5,
      findings: [],
    });
    expect(r.err).toContain(
      "[bkit-ci] added 1, resolved 0, worsened 0; net findings 1, net score 3.50",
    );
    expect(r.err).toContain("names no single net-new finding");
    expect(r.err).toContain("FAIL — change adds/worsens slop on net.");
    expect(r.err).toContain("ONLY fix net-new, NEVER the baseline");
    expect(r.err).toContain("Inspect: slop-scan delta --base <base-worktree> --head .");
    expect(fake.calls()).toMatch(/argv=delta --base \S+ --head \. --json/);
    expectCleaned(cwd);
  });

  it("names each net-new and worsened finding in the log and the JSON", async () => {
    const { cwd, base } = repo();
    fakeSlop(
      JSON.stringify({
        summary: summary({ addedCount: 1, worsenedCount: 1, netFindingCount: 1, netRepoScore: 2 }),
        paths: [
          {
            path: "src/a.ts",
            changes: [
              change("added", "src/a.ts", "defensive.empty-catch", "Empty catch block", 12),
            ],
          },
          {
            path: "src/b.ts",
            changes: [change("worsened", "src/b.ts", "structure.x", "Too many params", 40)],
          },
        ],
        repoChanges: [],
      }),
    );
    const r = await run(cwd, [`--base=${base}`]);
    expect(r.code).toBe(1);
    expect(r.err).toContain("Net-new / worsened findings:");
    expect(r.err).toContain("added     src/a.ts:12  defensive.empty-catch  Empty catch block");
    expect(r.err).toContain("worsened  src/b.ts:40  structure.x  Too many params");
    expect(r.json.findings).toEqual([
      {
        status: "worsened",
        path: "src/b.ts",
        line: 40,
        ruleId: "structure.x",
        message: "Too many params",
      },
      {
        status: "added",
        path: "src/a.ts",
        line: 12,
        ruleId: "defensive.empty-catch",
        message: "Empty catch block",
      },
    ]);
    expectCleaned(cwd);
  });

  it("fails on a net score rise with no net count change", async () => {
    const { cwd, base } = repo();
    fakeSlop(summary({ worsenedCount: 1, netRepoScore: 0.5 }));
    const r = await run(cwd, [`--base=${base}`]);
    expect(r.code).toBe(1);
    expect(r.json.passed).toBe(false);
  });

  it("passes a pre-existing finding that only moved: added and resolved net to zero (#226)", async () => {
    const { cwd, base } = repo();
    fakeSlop(summary({ addedCount: 1, resolvedCount: 1 }));
    const r = await run(cwd, [`--base=${base}`]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ passed: true, added: 1, resolved: 1, netFindingCount: 0 });
    expect(r.err).toContain("OK — no net-new or worsened findings (baseline line-shifts ignored).");
    expectCleaned(cwd);
  });

  it("treats a net score at or below 0.001 as float noise", async () => {
    const { cwd, base } = repo();
    fakeSlop(summary({ netRepoScore: 0.001 }));
    expect((await run(cwd, [`--base=${base}`])).code).toBe(0);
  });

  it("passes when the change only resolves findings", async () => {
    const { cwd, base } = repo();
    fakeSlop(summary({ resolvedCount: 2, netFindingCount: -2, netRepoScore: -7 }));
    expect((await run(cwd, [`--base=${base}`])).code).toBe(0);
  });

  it("compares the base commit's tree against the working-tree top, even when run from a subdirectory", async () => {
    const { cwd, base } = repo();
    write(cwd, "sub/dir/file.txt", "x\n");
    const fake = fakeSlop(summary());
    expect((await run(path.join(cwd, "sub", "dir"), [`--base=${base}`])).code).toBe(0);
    expect(fake.calls()).toContain("marker=base");
    expect(fake.calls()).toContain(`cwd=${cwd}\n`);
  });
});

describe("bkit ci slop — base ref resolution", () => {
  it("skips (exit 0) when the base ref is not present locally, without running slop-scan", async () => {
    const { cwd } = repo();
    const fake = fakeSlop(summary({ netFindingCount: 9 }));
    const r = await run(cwd, ["--base=origin/nope"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      passed: true,
      skipped: "base-not-found",
      baseRef: "origin/nope",
      base: null,
    });
    expect(r.err).toContain("base ref 'origin/nope' not found locally");
    expect(fake.calls()).toBe("");
  });

  it("skips (exit 0) when the base resolves to HEAD", async () => {
    const { cwd, head } = repo();
    const fake = fakeSlop(summary({ netFindingCount: 9 }));
    const r = await run(cwd, ["--base=HEAD"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ skipped: "base-is-head", base: head });
    expect(fake.calls()).toBe("");
    expectCleaned(cwd);
  });

  it("reads $SLOP_BASE_REF when --base is not given, and --base wins over it", async () => {
    const { cwd, base } = repo();
    fakeSlop(summary());
    process.env.SLOP_BASE_REF = base;
    expect((await run(cwd, [])).json.base).toBe(base);
    expect((await run(cwd, ["--base=HEAD"])).json.skipped).toBe("base-is-head");
  });

  it("defaults to the merge-base with origin/dev, then origin/main, then HEAD~1", () => {
    const { cwd, base, head } = repo();
    commit(cwd, "third");
    expect(resolveBaseRef(cwd, undefined)).toBe(head);
    git(cwd, "update-ref", "refs/remotes/origin/main", head);
    expect(resolveBaseRef(cwd, undefined)).toBe(head);
    git(cwd, "update-ref", "refs/remotes/origin/dev", base);
    expect(resolveBaseRef(cwd, undefined)).toBe(base);
    expect(resolveBaseRef(cwd, "given")).toBe("given");
  });

  it("falls back to HEAD on a single-commit repo, which then skips as base-is-head", async () => {
    const cwd = mkdir("bkit-ci-one-");
    git(cwd, "init", "-q");
    commit(cwd, "only");
    fakeSlop(summary());
    const r = await run(cwd, []);
    expect(r.code).toBe(0);
    expect(r.json.skipped).toBe("base-is-head");
  });

  it("is a usage error outside a git repository", async () => {
    const r = await run(mkdir("bkit-ci-nogit-"), []);
    expect(r.code).toBe(2);
    expect(r.err).toContain("not inside a git repository");
  });
});

describe("bkit ci slop — slop-scan failures", () => {
  it("exits 4 when slop-scan fails, logs its stderr, and still removes the worktree", async () => {
    const { cwd, base } = repo();
    fakeSlop(summary(), 2);
    const r = await run(cwd, [`--base=${base}`]);
    expect(r.code).toBe(4);
    expect(r.json).toBeUndefined();
    expect(r.err).toContain("slop-scan delta failed (exit 2)");
    expect(r.err).toContain("fake slop-scan stderr");
    expectCleaned(cwd);
  });

  it("exits 3, not as a gate failure, when slop-scan could not run (126 / 127)", async () => {
    const { cwd, base } = repo();
    fakeSlop(summary(), 127);
    const r = await run(cwd, [`--base=${base}`]);
    expect(r.code).toBe(3);
    expect(r.err).toContain("slop-scan could not run");
    expectCleaned(cwd);
  });

  it.each([
    [
      "a dropped net field",
      JSON.stringify({ summary: { addedCount: 0, netFindingCount: 0 } }),
      "summary.resolvedCount",
    ],
    ["no summary", JSON.stringify({ schemaVersion: 3 }), "summary"],
    ["output that is not JSON", "not json", "summary (output is not JSON)"],
  ])("exits 4 on %s instead of silently passing", async (_, out, missing) => {
    const { cwd, base } = repo();
    fakeSlop(out);
    const r = await run(cwd, [`--base=${base}`]);
    expect(r.code).toBe(4);
    expect(r.err).toContain(`has no ${missing}`);
    expectCleaned(cwd);
  });

  it("exits 5 when the base worktree cannot be created", async () => {
    const { cwd, base } = repo();
    // A file where git keeps its worktree records makes `git worktree add` fail.
    fs.writeFileSync(path.join(cwd, ".git", "worktrees"), "");
    const fake = fakeSlop(summary());
    const r = await run(cwd, [`--base=${base}`]);
    expect(r.code).toBe(5);
    expect(r.err).toContain(`could not check out base ${base} as a worktree`);
    expect(fake.calls()).toBe("");
    expect(fs.readdirSync(tmpRoot)).toEqual([]);
  });
});

describe("bkit ci slop — large reports", () => {
  it("reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing", async () => {
    const { cwd, base } = repo();
    const bin = mkdir("bkit-ci-bin-");
    const report = JSON.stringify({
      schemaVersion: 2,
      padding: "x".repeat(256 * 1024),
      summary: summary({ addedCount: 2, resolvedCount: 2 }),
    });
    fs.writeFileSync(path.join(bin, "report.json"), report);
    fs.writeFileSync(
      path.join(bin, "slop-scan"),
      [
        "#!/usr/bin/env node",
        'const fs = require("node:fs");',
        `process.stdout.write(fs.readFileSync(${JSON.stringify(path.join(bin, "report.json"))}, "utf-8"));`,
        "process.exit(0);",
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    process.env.PATH = pathWith(bin);
    const r = await run(cwd, [`--base=${base}`]);
    expect(r.err).not.toContain("output is not JSON");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ passed: true, added: 2, resolved: 2, netFindingCount: 0 });
    expectCleaned(cwd);
  });
});

describe("slop-scan resolution and summary reading", () => {
  it("uses slop-scan from PATH, else npx --no-install", () => {
    const bin = mkdir("bkit-ci-path-");
    expect(slopScanArgv({ PATH: bin })).toEqual(["npx", "--no-install", "slop-scan"]);
    fs.writeFileSync(path.join(bin, "slop-scan"), "#!/bin/sh\n", { mode: 0o755 });
    expect(slopScanArgv({ PATH: bin })).toEqual(["slop-scan"]);
  });

  it("gates on the net figures only", () => {
    const s = readSummary(
      JSON.stringify({ summary: summary({ addedCount: 5, resolvedCount: 5 }) }),
    );
    expect("missing" in s).toBe(false);
    expect(gateFails(s as ReturnType<typeof summary>)).toBe(false);
    expect(gateFails(summary({ netFindingCount: 1 }))).toBe(true);
    expect(gateFails(summary({ netRepoScore: 0.0011 }))).toBe(true);
  });
});

describe("netNewFindings", () => {
  const report = (changes: ReturnType<typeof change>[]) =>
    JSON.stringify({ summary: summary(), paths: [{ path: "a.ts", changes }], repoChanges: [] });

  it("drops a line shift: one added and one resolved for the same file and rule", () => {
    expect(
      netNewFindings(
        report([change("resolved", "a.ts", "r", "m", 3), change("added", "a.ts", "r", "m", 5)]),
      ),
    ).toEqual([]);
  });

  it("cancels the shifted finding by message and keeps the new one", () => {
    expect(
      netNewFindings(
        report([
          change("resolved", "a.ts", "r", "old", 3),
          change("added", "a.ts", "r", "new", 4),
          change("added", "a.ts", "r", "old", 9),
        ]),
      ),
    ).toEqual([{ status: "added", path: "a.ts", line: 4, ruleId: "r", message: "new" }]);
  });

  it("reads repo-scoped changes, which have no path", () => {
    const raw = JSON.stringify({
      summary: summary(),
      paths: [],
      repoChanges: [change("added", null, "dup", "Duplicated function")],
    });
    expect(netNewFindings(raw)).toEqual([
      { status: "added", path: null, line: 1, ruleId: "dup", message: "Duplicated function" },
    ]);
    expect(formatFindings(netNewFindings(raw))[1]).toBe(
      "  added     (repo):1  dup  Duplicated function",
    );
  });

  it("is empty for a report with no change lists, or not JSON", () => {
    expect(netNewFindings(JSON.stringify({ summary: summary() }))).toEqual([]);
    expect(netNewFindings("not json")).toEqual([]);
  });
});

// Behaviour cases against the real slop-scan this repo installs, end to end
// through the command.
describe("bkit ci slop — real slop-scan", () => {
  const CLEAN = "export function load(p: string) {\n  return JSON.parse(p);\n}\n";
  const EMPTY_CATCH = "export function risky() {\n  try {\n    doThing();\n  } catch (e) {}\n}\n";

  const realRepo = (files: Record<string, string>) => {
    const cwd = mkdir("bkit-ci-real-");
    git(cwd, "init", "-q");
    for (const [rel, body] of Object.entries(files)) write(cwd, rel, body);
    const base = commit(cwd, "base");
    commit(cwd, "head");
    process.env.PATH = pathWith(REPO_BIN);
    return { cwd, base };
  };

  it(
    "a local build excludes inherited findings against stale origin/dev and still rejects a feature finding",
    async () => {
      const { cwd, base: a } = realRepo({ "x.ts": CLEAN });
      git(cwd, "update-ref", "refs/remotes/origin/dev", a);
      // The gate calls the source command in a real child; slop-scan is the installed binary.
      const driver = path.join(mkdir("bkit-ci-gate-"), "slop.mts");
      fs.writeFileSync(
        driver,
        [
          `import { runCommand } from ${JSON.stringify(path.join(__dirname, "..", "lib.ts"))};`,
          `import { ciCommand } from ${JSON.stringify(path.join(__dirname, "ci.ts"))};`,
          'process.exitCode = await runCommand(["ci", "slop", "--json"], [ciCommand], { classicVerbs: new Set(), cwd: process.cwd() });',
        ].join("\n"),
      );
      write(
        cwd,
        "package.json",
        JSON.stringify({
          scripts: {
            "bkit:gate:static": `${JSON.stringify(requireTsx())} ${JSON.stringify(driver)}`,
          },
        }),
      );
      write(cwd, ".gitignore", "/logs/\n/docs/plans/\n");
      write(cwd, "y.ts", EMPTY_CATCH);
      const b = commit(cwd, "local dev inherits a finding");
      git(cwd, "branch", "dev", b);
      const featureBranch = git(cwd, "branch", "--show-current");
      const statusRel = "docs/plans/202612/logs/1-x/status.jsonl";
      write(
        cwd,
        statusRel,
        `${JSON.stringify({ type: "workflow-started", workflow: "build", parentSha: b, at: "2026-12-01T00:00:00Z" })}\n`,
      );
      write(cwd, "feature.txt", "feature work without a finding\n");
      commit(cwd, "feature work");
      git(cwd, "checkout", "dev");
      write(cwd, "later.txt", "local dev advanced\n");
      const laterDev = commit(cwd, "advance dev after run start");
      git(cwd, "checkout", featureBranch);
      expect(git(cwd, "merge-base", "dev", "HEAD")).toBe(b);
      expect(git(cwd, "rev-parse", "dev")).toBe(laterDev);
      expect(git(cwd, "rev-parse", "origin/dev")).toBe(a);
      expect(process.env.SLOP_BASE_REF).toBeUndefined();

      // The explicitly supplied scanner base is a guard; the gate below supplies none.
      const explicit = await run(cwd, [`--base=${b}`]);
      expect(explicit.code).toBe(0);
      expect(explicit.json).toMatchObject({ base: b, passed: true, findings: [] });
      const stale = await run(cwd, [`--base=${a}`]);
      expect(stale.code).toBe(1);
      expect(stale.json.findings).toContainEqual(expect.objectContaining({ path: "y.ts" }));

      const gate = async (log: string) => {
        const out: string[] = [];
        const err: string[] = [];
        const code = await runCommand(
          [
            "tests",
            "run",
            "--gate=bkit:gate:static",
            `--file=${statusRel}`,
            "--workflow=build",
            "--step=build-group-gate-1",
            `--log=${log}`,
            "--json",
          ],
          [testsCommand],
          {
            classicVerbs: new Set(),
            cwd,
            io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
          },
        );
        const text = fs.readFileSync(path.join(cwd, log), "utf8");
        const scannerLine = text.split("\n").find((line) => line.startsWith('{"passed":'));
        expect(scannerLine, text).toBeDefined();
        return {
          code,
          result: JSON.parse(out.join("")) as Record<string, unknown>,
          scanner: JSON.parse(scannerLine!) as Record<string, unknown>,
          err: err.join(""),
          text,
        };
      };
      const inherited = await gate("logs/inherited.log");
      expect(inherited.code, inherited.text).toBe(0);
      expect(inherited.result).toMatchObject({ verdict: "PASS", exitCode: 0 });
      expect(inherited.scanner).toMatchObject({ base: b, passed: true, findings: [] });
      expect(inherited.err).toContain(`slop base: ${b} — the run's start commit`);

      write(cwd, "z.ts", EMPTY_CATCH.replace("risky", "featureRisk"));
      commit(cwd, "feature introduces a finding");
      const feature = await gate("logs/feature.log");
      expect(feature.code, feature.text).toBe(1);
      expect(feature.result).toMatchObject({ verdict: "FAIL", exitCode: 1 });
      expect(feature.scanner).toMatchObject({ base: b, passed: false });
      expect(feature.scanner.findings).toContainEqual(expect.objectContaining({ path: "z.ts" }));
      expect(feature.scanner.findings).not.toContainEqual(
        expect.objectContaining({ path: "y.ts" }),
      );
      expect(git(cwd, "rev-parse", "origin/dev")).toBe(a);
      expectCleaned(cwd);
    },
    localLimit(60_000),
  );

  it(
    "run-start gates reject an uncommitted feature finding while HEAD still equals the start",
    async () => {
      const { cwd, base: a } = realRepo({ "x.ts": CLEAN });
      git(cwd, "update-ref", "refs/remotes/origin/dev", a);
      git(cwd, "checkout", "-qb", "feat/1-x");
      const driver = path.join(mkdir("bkit-ci-dirty-gate-"), "slop.mts");
      fs.writeFileSync(
        driver,
        [
          `import { runCommand } from ${JSON.stringify(path.join(__dirname, "..", "lib.ts"))};`,
          `import { ciCommand } from ${JSON.stringify(path.join(__dirname, "ci.ts"))};`,
          'process.exitCode = await runCommand(["ci", "slop", "--json"], [ciCommand], { classicVerbs: new Set(), cwd: process.cwd() });',
        ].join("\n"),
      );
      write(
        cwd,
        "package.json",
        JSON.stringify({
          scripts: {
            "bkit:gate:static": `${JSON.stringify(requireTsx())} ${JSON.stringify(driver)}`,
          },
        }),
      );
      write(cwd, ".gitignore", "/logs/\n/docs/plans/\n");
      write(cwd, "y.ts", EMPTY_CATCH);
      const b = commit(cwd, "local dev inherits a finding");
      git(cwd, "branch", "dev", b);
      const statusRel = "docs/plans/202612/logs/1-x/status.jsonl";
      write(
        cwd,
        statusRel,
        `${JSON.stringify({ type: "workflow-started", workflow: "build", parentSha: b, at: "2026-12-01T00:00:00Z" })}\n`,
      );
      write(cwd, "z.ts", EMPTY_CATCH.replace("risky", "featureRisk"));
      expect(process.env.SLOP_BASE_REF).toBeUndefined();
      expect(git(cwd, "rev-parse", "HEAD")).toBe(b);
      expect(git(cwd, "rev-parse", "origin/dev")).toBe(a);
      expect(git(cwd, "ls-files", "--others", "--exclude-standard")).toBe("z.ts");

      const gate = async (argv: string[]) => {
        const out: string[] = [];
        const err: string[] = [];
        const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
          classicVerbs: new Set(),
          cwd,
          io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
        });
        return {
          code,
          result: JSON.parse(out.join("")) as Record<string, unknown>,
          err: err.join(""),
        };
      };
      // Execute both direct-call paths before asserting, so a regression shows both outcomes.
      const direct = await gate([
        "run",
        "--gate=bkit:gate:static",
        `--file=${statusRel}`,
        "--workflow=build",
        "--step=build-group-gate-2",
        "--log=logs/dirty.log",
      ]);
      const changed = await gate(["changed", "--fallback=bkit:gate:static"]);
      const outcomes = [
        { ...direct, output: fs.readFileSync(path.join(cwd, "logs/dirty.log"), "utf8") },
        { ...changed, output: changed.err },
      ];
      expect(outcomes.map((result) => result.code)).toEqual([1, 1]);
      for (const outcome of outcomes) {
        expect(outcome.result).toMatchObject({ verdict: "FAIL", exitCode: 1 });
        const scannerLine = outcome.output
          .split("\n")
          .map((line) => line.replace(/^[^{]*/, ""))
          .find((line) => line.startsWith('{"passed":'));
        expect(scannerLine, outcome.output).toBeDefined();
        const scanner = JSON.parse(scannerLine!) as Record<string, unknown>;
        expect(scanner).toMatchObject({ base: b, passed: false, skipped: null });
        expect(scanner.findings).toContainEqual(
          expect.objectContaining({ path: "z.ts", ruleId: "defensive.empty-catch" }),
        );
        expect(scanner.findings).not.toContainEqual(expect.objectContaining({ path: "y.ts" }));
      }
      expect(git(cwd, "rev-parse", "HEAD")).toBe(b);
      expect(git(cwd, "ls-files", "--others", "--exclude-standard")).toBe("z.ts");
      expectCleaned(cwd);
    },
    localLimit(60_000),
  );

  it("only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip", async () => {
    const { cwd, base } = realRepo({ "x.ts": CLEAN });
    const head = git(cwd, "rev-parse", "HEAD");
    process.env.SLOP_BASE_REF = head;
    process.env.BKIT_SLOP_RUN_START_BASE = head;
    const clean = await run(cwd, []);
    expect(clean.code).toBe(0);
    expect(clean.json).toMatchObject({ passed: true, skipped: "base-is-head", base: head });

    write(cwd, "z.ts", EMPTY_CATCH);
    const inferred = await run(cwd, []);
    expect(inferred.code).toBe(1);
    expect(inferred.json).toMatchObject({ passed: false, skipped: null, base: head });
    expect(inferred.json.findings).toContainEqual(expect.objectContaining({ path: "z.ts" }));
    for (const argv of [[`--base=${head}`], [head]]) {
      const explicit = await run(cwd, argv);
      expect(explicit.code).toBe(0);
      expect(explicit.json).toMatchObject({ passed: true, skipped: "base-is-head", base: head });
    }
    process.env.BKIT_SLOP_RUN_START_BASE = base;
    const mismatched = await run(cwd, []);
    expect(mismatched.code).toBe(0);
    expect(mismatched.json).toMatchObject({ passed: true, skipped: "base-is-head", base: head });
    delete process.env.BKIT_SLOP_RUN_START_BASE;
    const inherited = await run(cwd, []);
    expect(inherited.code).toBe(0);
    expect(inherited.json).toMatchObject({ passed: true, skipped: "base-is-head", base: head });
    expectCleaned(cwd);
  });

  it(
    "a genuinely new finding fails the gate",
    async () => {
      const { cwd, base } = realRepo({ "x.ts": CLEAN });
      write(cwd, "y.ts", EMPTY_CATCH);
      const r = await run(cwd, [`--base=${base}`]);
      expect(r.code).toBe(1);
      expect(r.json.netFindingCount).toBeGreaterThan(0);
      expect(r.json.findings).toContainEqual(
        expect.objectContaining({ status: "added", path: "y.ts", line: expect.any(Number) }),
      );
      expect(r.err).toMatch(/added {5}y\.ts:\d+ {2}\S+/);
      expectCleaned(cwd);
    },
    localLimit(30_000),
  );

  it(
    "names the file and rule when a per-file finding's count grows (score rise, flat count)",
    async () => {
      const { cwd, base } = realRepo({ "y.ts": EMPTY_CATCH });
      write(cwd, "y.ts", "// shifted\n" + EMPTY_CATCH + EMPTY_CATCH.replace("risky", "risky2"));
      const r = await run(cwd, [`--base=${base}`]);
      expect(r.code).toBe(1);
      expect(r.json.netFindingCount).toBe(0);
      expect(
        r.json.findings.map((f: { path: string; line: number }) => `${f.path}:${f.line}`),
      ).toEqual(["y.ts:3", "y.ts:8"]);
      expect(r.err).toContain("y.ts:8  defensive.empty-catch  Found 2 empty catch blocks");
    },
    localLimit(30_000),
  );

  it(
    "an unchanged tree nets to zero and passes — and every gated summary field is present",
    async () => {
      const { cwd, base } = realRepo({ "x.ts": CLEAN });
      const r = await run(cwd, [`--base=${base}`]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ passed: true, netFindingCount: 0 });
    },
    localLimit(30_000),
  );

  it(
    "a pre-existing finding that merely moves nets to zero and passes (#226)",
    async () => {
      const { cwd, base } = realRepo({ "y.ts": EMPTY_CATCH });
      write(cwd, "y.ts", "// new line one\n// new line two\n" + EMPTY_CATCH);
      const r = await run(cwd, [`--base=${base}`]);
      expect(r.code).toBe(0);
      expect(r.json.netFindingCount).toBe(0);
    },
    localLimit(30_000),
  );
});

describe("bkit ci slop — interrupted", () => {
  it(
    "removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal",
    () => {
      const { cwd, base } = repo();
      // The fake signals its parent (the command's process) while the scan blocks.
      const bin = mkdir("bkit-ci-sig-");
      fs.writeFileSync(
        path.join(bin, "slop-scan"),
        `#!/bin/sh\nkill -TERM $PPID\nsleep 0.2\necho '${JSON.stringify({ summary: summary() })}'\n`,
        { mode: 0o755 },
      );
      const driver = path.join(bin, "driver.mts");
      fs.writeFileSync(
        driver,
        [
          `import { runCommand } from ${JSON.stringify(path.join(__dirname, "..", "lib.ts"))};`,
          `import { ciCommand } from ${JSON.stringify(path.join(__dirname, "ci.ts"))};`,
          `const code = await runCommand(["ci", "slop", "--base=${base}"], [ciCommand], { classicVerbs: new Set(), cwd: ${JSON.stringify(cwd)} });`,
          `process.stdout.write("returned " + code);`,
        ].join("\n"),
      );
      const res = spawnSync(requireTsx(), [driver], {
        cwd: REPO,
        encoding: "utf-8",
        env: { ...process.env, PATH: pathWith(bin) },
      });
      expect(res.stdout).not.toContain("returned");
      expect(diedOfSigterm(res)).toBe(true);
      expectCleaned(cwd);
    },
    localLimit(30_000),
  );
});

// ---------------------------------------------------------------------------
// bkit ci prose
// ---------------------------------------------------------------------------

/**
 * Put a fake `vale` first on PATH. It logs each argv line to `$FAKE_VALE_LOG`, exits
 * `$FAKE_VALE_EXIT`, and on `vale sync` creates write-good when `$FAKE_VALE_SYNC=1`.
 */
function fakeVale(exit = 0, sync = false) {
  const bin = mkdir("bkit-ci-vale-");
  const log = path.join(bin, "calls.log");
  fs.writeFileSync(
    path.join(bin, "vale"),
    [
      "#!/bin/sh",
      'echo "$*" >> "$FAKE_VALE_LOG"',
      'if [ "$1" = "sync" ]; then',
      '  [ "$FAKE_VALE_SYNC" = "1" ] && mkdir -p .vale/styles/write-good',
      "  exit 0",
      "fi",
      'exit "${FAKE_VALE_EXIT:-0}"',
      "",
    ].join("\n"),
    { mode: 0o755 },
  );
  process.env.PATH = pathWith(bin);
  process.env.FAKE_VALE_LOG = log;
  process.env.FAKE_VALE_EXIT = String(exit);
  process.env.FAKE_VALE_SYNC = sync ? "1" : "0";
  return { calls: () => (fs.existsSync(log) ? fs.readFileSync(log, "utf-8").trim() : "") };
}

/** A repo with markdown at several depths, one under node_modules, and write-good synced. */
function proseRepo(writeGood = true) {
  const cwd = mkdir("bkit-ci-prose-");
  git(cwd, "init", "-q", "-b", "dev");
  for (const rel of [
    "README.md",
    "docs/a.md",
    "docs/plans/p.md",
    ".agents/rules.md",
    "node_modules/pkg/README.md",
    "src/x.ts",
  ]) {
    write(cwd, rel, "text\n");
  }
  if (writeGood) fs.mkdirSync(path.join(cwd, ".vale/styles/write-good"), { recursive: true });
  commit(cwd, "init");
  return cwd;
}

describe("bkit ci prose — file selection", () => {
  it("keeps tracked ignored prose and unusual filenames, skipping deleted tracked files", () => {
    const cwd = proseRepo();
    write(cwd, ".gitignore", "docs/\n");
    write(cwd, " leading space.md", "new\n");
    write(cwd, "line\nbreak.md", "new\n");
    write(cwd, "docs/ignored-new.md", "ignored\n");
    fs.unlinkSync(path.join(cwd, "README.md"));
    expect(proseFiles(cwd)).toEqual([
      " leading space.md",
      ".agents/rules.md",
      "docs/a.md",
      "docs/plans/p.md",
      "line\nbreak.md",
    ]);
  });

  it("walks standalone consumers without entering nested repositories", () => {
    const cwd = mkdir("bkit-prose-standalone-");
    write(cwd, "README.md", "text\n");
    write(cwd, "docs/guide.md", "text\n");
    write(cwd, "node_modules/pkg/README.md", "dependency\n");
    write(cwd, "nested/.git", "gitdir: elsewhere\n");
    write(cwd, "nested/README.md", "nested\n");
    expect(proseFiles(cwd)).toEqual(["README.md", "docs/guide.md"]);
  });

  it("walks standalone consumers even when git is unavailable", () => {
    const cwd = mkdir("bkit-prose-nogit-");
    write(cwd, "README.md", "text\n");
    process.env.PATH = mkdir("bkit-no-git-bin-");
    expect(proseFiles(cwd)).toEqual(["README.md"]);
  });

  it("does not follow a directory symlink replacing tracked prose", () => {
    const cwd = proseRepo();
    const external = mkdir("bkit-prose-external-");
    write(external, "a.md", "external\n");
    fs.rmSync(path.join(cwd, "docs"), { recursive: true });
    fs.symlinkSync(external, path.join(cwd, "docs"));
    expect(proseFiles(cwd)).toEqual([".agents/rules.md", "README.md"]);
  });

  it("defaults to every markdown file outside node_modules", () => {
    expect(proseFiles(proseRepo(), ["**/*.md"])).toEqual([
      ".agents/rules.md",
      "README.md",
      "docs/a.md",
      "docs/plans/p.md",
    ]);
  });

  it("a one-level glob does not descend; ** does; each file once across globs", () => {
    const cwd = proseRepo();
    expect(proseFiles(cwd, ["docs/*.md", "*.md", "./docs/a.md"])).toEqual([
      "README.md",
      "docs/a.md",
    ]);
    expect(proseFiles(cwd, ["docs/**/*.md"])).toEqual(["docs/a.md", "docs/plans/p.md"]);
  });

  it("globToRegExp: * and ? stay within one folder, **/ spans zero or more", () => {
    const re = globToRegExp("**/*.md");
    expect(re.test("a.md")).toBe(true);
    expect(re.test("x/y/a.md")).toBe(true);
    expect(re.test("a.mdx")).toBe(false);
    expect(globToRegExp("docs/*.md").test("docs/plans/p.md")).toBe(false);
    expect(globToRegExp("doc?/a.md").test("docs/a.md")).toBe(true);
    expect(globToRegExp("a+b/(c).md").test("a+b/(c).md")).toBe(true);
  });
});

describe("bkit ci prose — gate", () => {
  it("defaults to tracked and unignored new prose, excluding nested checkouts", async () => {
    const cwd = proseRepo();
    write(cwd, ".gitignore", "tmp/\nignored.md\n");
    write(cwd, "tmp/generated.md", "ignored\n");
    write(cwd, "ignored.md", "ignored\n");
    write(cwd, "new.md", "new\n");
    write(cwd, ".worktrees/nested/README.md", "nested\n");
    git(path.join(cwd, ".worktrees/nested"), "init", "-q");
    git(cwd, "worktree", "add", "-q", "--detach", ".worktrees/linked");
    const vale = fakeVale();
    const result = await run(cwd, [], "prose");
    expect(result.code).toBe(0);
    expect(vale.calls()).toBe(".agents/rules.md README.md docs/a.md docs/plans/p.md new.md");
  });

  it("explicit globs can select ignored prose and nested checkout files", async () => {
    const cwd = proseRepo();
    write(cwd, ".gitignore", "tmp/\n");
    write(cwd, "tmp/generated.md", "ignored\n");
    git(cwd, "worktree", "add", "-q", "--detach", ".worktrees/linked");
    const vale = fakeVale();
    const result = await run(
      cwd,
      ["--glob=tmp/*.md", "--glob=.worktrees/linked/README.md"],
      "prose",
    );
    expect(result.code).toBe(0);
    expect(vale.calls()).toBe(".worktrees/linked/README.md tmp/generated.md");
  });

  it("fails closed when the git index cannot be read", async () => {
    const cwd = proseRepo();
    fs.writeFileSync(path.join(cwd, ".git/index"), "broken index");
    const vale = fakeVale();
    const result = await run(cwd, [], "prose");
    expect(result.code).toBe(EXIT_VALE_FAILED);
    expect(result.json).toMatchObject({ passed: false, skipped: "source-unavailable" });
    expect(vale.calls()).toBe("");
  });

  it("fails closed when a selected prose source cannot be read", async () => {
    const cwd = proseRepo();
    fs.symlinkSync("missing.md", path.join(cwd, "broken.md"));
    const vale = fakeVale();
    const result = await run(cwd, [], "prose");
    expect(result.code).toBe(EXIT_VALE_FAILED);
    expect(result.json).toMatchObject({ passed: false, skipped: "source-unavailable" });
    expect(vale.calls()).toBe("");
  });

  it("fails when vale is not installed", async () => {
    const cwd = proseRepo();
    process.env.PATH = `${mkdir("bkit-ci-novale-")}${path.delimiter}/usr/bin${path.delimiter}/bin`;
    const r = await run(cwd, [], "prose");
    expect(r.code).toBe(EXIT_VALE_FAILED);
    expect(r.json).toEqual({ passed: false, skipped: "vale-missing", files: 0 });
    expect(r.err).toContain("vale not installed");
  });

  it("runs vale on exactly the selected files and passes on its exit 0", async () => {
    const cwd = proseRepo();
    const vale = fakeVale(0);
    const r = await run(cwd, ["--glob=docs/*.md", "--glob=*.md"], "prose");
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ passed: true, skipped: null, files: 2 });
    expect(vale.calls()).toBe("README.md docs/a.md");
  });

  it("fails (exit 1) when vale reports alerts", async () => {
    const cwd = proseRepo();
    fakeVale(1);
    const r = await run(cwd, [], "prose");
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ passed: false, skipped: null, files: 4 });
  });

  it("exits 6 on a vale runtime error", async () => {
    const cwd = proseRepo();
    fakeVale(2);
    const r = await run(cwd, [], "prose");
    expect(r.code).toBe(EXIT_VALE_FAILED);
    expect(r.json).toBeUndefined();
  });

  it("skips with exit 0 when no file matches", async () => {
    const cwd = proseRepo();
    const vale = fakeVale(0);
    const r = await run(cwd, ["--glob=missing/*.md"], "prose");
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ passed: true, skipped: "no-files", files: 0 });
    expect(vale.calls()).toBe("");
  });
});

describe("bkit ci prose — write-good restore", () => {
  it("copies write-good from the main worktree into a linked one, without vale sync", async () => {
    const main = proseRepo();
    fs.writeFileSync(path.join(main, ".vale/styles/write-good/rule.yml"), "x\n");
    const linked = path.join(mkdir("bkit-ci-linked-"), "wt");
    git(main, "worktree", "add", "-q", "--detach", linked);
    const vale = fakeVale(0);
    const r = await run(linked, ["--glob=*.md"], "prose");
    expect(r.code).toBe(0);
    expect(fs.readFileSync(path.join(linked, ".vale/styles/write-good/rule.yml"), "utf-8")).toBe(
      "x\n",
    );
    expect(vale.calls()).toBe("README.md");
    expect(r.err).toContain("restoring");
  });

  it("falls back to vale sync when the main worktree has none", async () => {
    const cwd = proseRepo(false);
    const vale = fakeVale(0, true);
    const r = await run(cwd, ["--glob=*.md"], "prose");
    expect(r.code).toBe(0);
    expect(vale.calls().split("\n")).toEqual(["sync", "README.md"]);
  });

  it("fails when vale sync cannot restore the required styles", async () => {
    const cwd = proseRepo(false);
    fakeVale(0, false);
    const r = await run(cwd, [], "prose");
    expect(r.code).toBe(EXIT_VALE_FAILED);
    expect(r.json).toEqual({ passed: false, skipped: "write-good-missing", files: 0 });
    expect(r.err).toContain("PROSE LINT UNAVAILABLE");
  });
});

// ---------------------------------------------------------------------------
// bkit ci skip-token
// ---------------------------------------------------------------------------

describe("bkit ci skip-token", () => {
  it("exits 0 with the token when HEAD's message carries one, in subject or body", async () => {
    const { cwd } = repo();
    git(cwd, "commit", "-q", "--allow-empty", "-m", "docs(1): x bkit [skip ci]");
    expect((await run(cwd, [], "skip-token")).json).toMatchObject({
      ref: "HEAD",
      token: "[skip ci]",
    });
    git(cwd, "commit", "-q", "--allow-empty", "-m", "feat(1): x", "-m", "* chore: y [CI SKIP]");
    const r = await run(cwd, [], "skip-token");
    expect(r.code).toBe(0);
    expect(r.json.token).toBe("[CI SKIP]");
    expect(r.json.sha).toBe(git(cwd, "rev-parse", "HEAD"));
  });

  it("exits 1 with a null token when the message carries none; --ref reads another commit", async () => {
    const { cwd, base } = repo();
    git(cwd, "commit", "-q", "--allow-empty", "-m", "chore: [skip ci]");
    const r = await run(cwd, [`--ref=${base}`], "skip-token");
    expect(r.code).toBe(1);
    expect(r.json).toEqual({ ref: base, sha: base, token: null });
  });

  it("is a usage error when the commit cannot be read", async () => {
    const { cwd } = repo();
    const r = await run(cwd, ["--ref=no-such-ref"], "skip-token");
    expect(r.code).toBe(2);
    expect(r.err).toContain("cannot read commit 'no-such-ref'");
  });
});

// ---------------------------------------------------------------------------
// bkit ci min-push
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// bkit ci bookkeeping-push
// ---------------------------------------------------------------------------

describe("bkit ci bookkeeping-push", () => {
  /** A feat/1-x repo: a base commit (the head the remote holds), then a commit writing `files`. */
  function pushed(files: Record<string, string>, pkg?: unknown, branch = "feat/1-x") {
    const cwd = mkdir("bkit-ci-bookpush-");
    git(cwd, "init", "-q", "-b", branch);
    write(cwd, "src/a.ts", "export {};\n");
    write(cwd, "CHANGELOG.md", "# Changelog\n");
    if (pkg !== undefined) write(cwd, "package.json", JSON.stringify(pkg));
    const remote = commit(cwd, "feat(1): code");
    for (const [rel, body] of Object.entries(files)) write(cwd, rel, body);
    const head = commit(cwd, "docs(1): ship bookkeeping bkit [skip ci]");
    return { cwd, remote, head };
  }

  it("exits 0 when the push adds docs, the FID's logs in any month and ledgers only", async () => {
    const { cwd, remote } = pushed({
      "docs/plans/202611/logs/1-x/ship-summary.md": "s\n",
      "docs/architecture.md": "a\n",
      "docs/decisions.jsonl": "{}\n",
    });
    const r = await run(cwd, [`--from=${remote}`], "bookkeeping-push");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ bookkeepingPush: true, reason: null, outside: [] });
  });

  it("exits 1 naming the code file, whatever the commit message says", async () => {
    const { cwd, remote } = pushed({
      "docs/architecture.md": "a\n",
      "src/a.ts": "export const a = 1;\n",
    });
    const r = await run(cwd, [`--from=${remote}`], "bookkeeping-push");
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({
      bookkeepingPush: false,
      reason: "outside",
      outside: ["src/a.ts"],
    });
  });

  it("exits 1 when the remote head is not an ancestor (a rewritten PR head)", async () => {
    const { cwd, remote } = pushed({ "docs/architecture.md": "a\n" });
    git(cwd, "checkout", "-q", "--orphan", "rewritten");
    const other = commit(cwd, "feat(1): rewritten");
    const r = await run(
      cwd,
      [`--from=${remote}`, `--to=${other}`, "--branch=feat/1-x"],
      "bookkeeping-push",
    );
    expect(r.code).toBe(1);
    expect(r.json.reason).toBe("not-ancestor");
  });

  it("exits 1 on an all-zero remote head and on a branch that is not feat/{FID}", async () => {
    const { cwd, remote } = pushed({ "docs/architecture.md": "a\n" });
    const zero = await run(cwd, [`--from=${"0".repeat(40)}`], "bookkeeping-push");
    expect(zero.code).toBe(1);
    expect(zero.json.reason).toBe("no-remote-head");
    const branch = await run(cwd, [`--from=${remote}`, "--branch=release/1.0"], "bookkeeping-push");
    expect(branch.code).toBe(1);
    expect(branch.json.reason).toBe("not-a-feature-branch");
  });

  it("CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json", async () => {
    const { cwd, remote } = pushed(
      { "CHANGELOG.md": "# Changelog\n\n- x\n" },
      { bkit: { testing: { ciSkipPaths: ["CHANGELOG.md"] } } },
    );
    expect((await run(cwd, [`--from=${remote}`], "bookkeeping-push")).code).toBe(0);
    const plain = pushed({ "CHANGELOG.md": "# Changelog\n\n- x\n" });
    const r = await run(plain.cwd, [`--from=${plain.remote}`], "bookkeeping-push");
    expect(r.code).toBe(1);
    expect(r.json.outside).toEqual(["CHANGELOG.md"]);
  });

  it("exits 7 when a commit cannot be read", async () => {
    const { cwd } = pushed({});
    const r = await run(cwd, ["--from=deadbeef"], "bookkeeping-push");
    expect(r.code).toBe(7);
  });
});

describe("bkit ci min-push", () => {
  /** A repo whose first commit is `origin/dev`, then a branch commit writing `files`. */
  function pushed(files: Record<string, string>, pkg?: unknown) {
    const cwd = mkdir("bkit-ci-book-");
    git(cwd, "init", "-q", "-b", "feat/1-x");
    write(cwd, "src/a.ts", "export {};\n");
    if (pkg !== undefined) write(cwd, "package.json", JSON.stringify(pkg));
    const base = commit(cwd, "base");
    git(cwd, "update-ref", "refs/remotes/origin/dev", base);
    for (const [rel, body] of Object.entries(files)) write(cwd, rel, body);
    const head = commit(cwd, "docs(1): plan bkit [skip ci]");
    return { cwd, base, head };
  }

  it("exits 0 when every changed file is a plan log or a ledger", async () => {
    const { cwd, head } = pushed({
      "docs/plans/202610/logs/1-x/status.jsonl": "{}\n",
      "docs/plans/202610/1-x-plan.md": "# Plan\n",
      "docs/decisions.jsonl": "{}\n",
      ".bkit/friction.jsonl": "{}\n",
    });
    const r = await run(cwd, [`--ref=${head}`], "min-push");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ minPush: true, reason: null, changed: 4, outside: [] });
  });

  it("exits 1 naming the files outside, whatever the commit message says", async () => {
    // A nested doc: only top-level `docs/*.md` is on ship's allow-list.
    const { cwd, head } = pushed({
      "docs/plans/202610/logs/1-x/status.jsonl": "{}\n",
      "docs/guides/design.md": "# Design\n",
      "src/a.ts": "export const a = 1;\n",
    });
    const r = await run(cwd, [`--ref=${head}`], "min-push");
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({
      minPush: false,
      reason: "outside",
      changed: 3,
      outside: ["docs/guides/design.md", "src/a.ts"],
    });
  });

  it("checks every --ref: one code ref among min-push refs fails the push", async () => {
    const { cwd, head } = pushed({ "docs/knowledge.jsonl": "{}\n" });
    git(cwd, "checkout", "-q", "-b", "feat/2-y", "origin/dev");
    write(cwd, "src/b.ts", "export {};\n");
    const code = commit(cwd, "feat(2): b");
    expect((await run(cwd, [`--ref=${head}`], "min-push")).code).toBe(0);
    const r = await run(cwd, [`--ref=${head}`, `--ref=${code}`], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.outside).toEqual(["src/b.ts"]);
  });

  it("measures from the merge-base, so earlier code commits on the branch count", async () => {
    const { cwd } = pushed({ "src/c.ts": "export {};\n" });
    write(cwd, "docs/plans/202610/logs/1-x/status.jsonl", "{}\n");
    const head = commit(cwd, "docs(1): status bkit [skip ci]");
    const r = await run(cwd, [`--ref=${head}`], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.outside).toEqual(["src/c.ts"]);
  });

  it("the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it", async () => {
    const floor = pushed(
      {
        "docs/architecture.md": "# A\n",
        "docs/plans/202610/1-x-design.md": "# D\n",
        "docs/roadmap.md": "x\n",
        ".claude/skills/old/SKILL.md": "x\n",
      },
      { bkit: { testing: { minPushPaths: [] } } },
    );
    const r = await run(floor.cwd, [`--ref=${floor.head}`], "min-push");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ minPush: true, reason: null, changed: 4, outside: [] });
    expect(r.json.paths).toContain(":(glob)docs/*.md");
    expect(r.json.paths).toContain(":(glob)docs/plans/**");
  });

  it("bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them", async () => {
    const bare = pushed({ "notes/today.md": "x\n", "CHANGELOG.md": "# C\n" });
    const r = await run(bare.cwd, [`--ref=${bare.head}`], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.outside).toEqual(["CHANGELOG.md", "notes/today.md"]);
    const named = pushed(
      { "notes/today.md": "x\n", "CHANGELOG.md": "# C\n" },
      { bkit: { testing: { minPushPaths: ["notes/**"], ciSkipPaths: ["CHANGELOG.md"] } } },
    );
    expect((await run(named.cwd, [`--ref=${named.head}`], "min-push")).code).toBe(0);
  });

  it("a top-level glob in the setting does not reach into folders", async () => {
    const { cwd, head } = pushed(
      { "notes/sub/deep.md": "x\n" },
      { bkit: { testing: { minPushPaths: ["notes/*.md"] } } },
    );
    const r = await run(cwd, [`--ref=${head}`], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.outside).toEqual(["notes/sub/deep.md"]);
  });

  it("a push that changes no files is not proven a min push", async () => {
    const { cwd, base } = pushed({});
    const r = await run(cwd, [`--ref=${base}`], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.reason).toBe("no-changes");
  });

  it("exits 7 when a commit or its base cannot be read", async () => {
    const { cwd } = pushed({ "docs/decisions.jsonl": "{}\n" });
    const unknown = await run(cwd, ["--ref=no-such-ref"], "min-push");
    expect(unknown.code).toBe(7);
    expect(unknown.json).toMatchObject({ minPush: false, reason: "unknown" });
    git(cwd, "update-ref", "-d", "refs/remotes/origin/dev");
    const noBase = await run(cwd, [], "min-push");
    expect(noBase.code).toBe(7);
    expect(noBase.err).toContain("neither origin/dev nor origin/main");
  });

  it("exits 0 when every changed file is an audit report under docs/audits", async () => {
    const { cwd, head } = pushed({
      "docs/audits/202611/security.md": "# Report\n",
      "docs/audits/202611/deep/nested/slug.md": "# Report\n",
    });
    const r = await run(cwd, [`--ref=${head}`], "min-push");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ minPush: true, reason: null, changed: 2, outside: [] });
    expect(r.json.paths).toContain(":(glob)docs/audits/**");
  });

  /** An installed audit template: managed block with a version stamp, then the project section. */
  const auditTemplate = (block: string, project: string, end = "<!-- bkit:end -->") =>
    `<!-- bkit:start -->\n<!-- managed-version: 1 -->\n${block}\n${end}\n\n## Project Instructions\n${project}\n`;
  const T1 = "docs/templates/bkit-audit-one.md";
  const T2 = "docs/templates/bkit-audit-two.md";

  /** A repo whose `origin/dev` commit holds `before`, then a head commit applying `after` (null deletes). */
  function pushedFrom(
    before: Record<string, string>,
    after: Record<string, string | null>,
    pkg?: unknown,
  ) {
    const cwd = mkdir("bkit-ci-tpl-");
    git(cwd, "init", "-q", "-b", "feat/1-x");
    write(cwd, "src/a.ts", "export {};\n");
    if (pkg !== undefined) write(cwd, "package.json", JSON.stringify(pkg));
    for (const [rel, body] of Object.entries(before)) write(cwd, rel, body);
    const base = commit(cwd, "base");
    git(cwd, "update-ref", "refs/remotes/origin/dev", base);
    for (const [rel, body] of Object.entries(after)) {
      if (body === null) fs.rmSync(path.join(cwd, rel));
      else write(cwd, rel, body);
    }
    const head = commit(cwd, "docs(1): audit bkit [skip ci]");
    return { cwd, base, head };
  }

  const belowOnly = {
    before: { [T1]: auditTemplate("block", "old") },
    after: { [T1]: auditTemplate("block", "new project text") },
  };

  /** Pushes `after` over `before` with the below-only `T1` beside it. */
  async function pushBeside(before: Record<string, string>, after: Record<string, string | null>) {
    const { cwd, head } = pushedFrom(
      { ...belowOnly.before, ...before },
      { ...belowOnly.after, ...after },
    );
    return run(cwd, [`--ref=${head}`], "min-push");
  }

  it("exits 0 when an audit template changes only below its bkit:end, and says why", async () => {
    const { cwd, head } = pushedFrom(belowOnly.before, belowOnly.after);
    const r = await run(cwd, [`--ref=${head}`], "min-push");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ minPush: true, reason: null, changed: 1, outside: [] });
    expect(r.err).toContain(`${T1}: only its project section below <!-- bkit:end --> changed`);
  });

  it("refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end", async () => {
    const r = await pushBeside(
      { [T2]: auditTemplate("block", "p") },
      { [T2]: auditTemplate("changed block", "p") },
    );
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ minPush: false, reason: "outside" });
    expect(r.json.outside).toEqual([T2]);
  });

  it("refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end", async () => {
    const r = await pushBeside(
      { [T2]: auditTemplate("block", "p") },
      { [T2]: auditTemplate("changed block", "p2") },
    );
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ minPush: false, reason: "outside" });
    expect(r.json.outside).toEqual([T2]);
  });

  it("refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end", async () => {
    const r = await pushBeside(
      { [T2]: auditTemplate("block", "p") },
      { [T2]: auditTemplate("block", "p", "<!-- bkit:end -->  ") },
    );
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ minPush: false, reason: "outside" });
    expect(r.json.outside).toEqual([T2]);
  });

  it("refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end", async () => {
    const r = await pushBeside({}, { [T2]: auditTemplate("block", "p") });
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ minPush: false, reason: "outside" });
    expect(r.json.outside).toEqual([T2]);
  });

  it("refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end", async () => {
    const r = await pushBeside({ [T2]: auditTemplate("block", "p") }, { [T2]: null });
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ minPush: false, reason: "outside" });
    expect(r.json.outside).toEqual([T2]);
  });

  it("refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end", async () => {
    const renamed = "docs/templates/bkit-audit-renamed.md";
    const r = await pushBeside(
      { [T2]: auditTemplate("block", "p") },
      { [T2]: null, [renamed]: auditTemplate("block", "p") },
    );
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ minPush: false, reason: "outside" });
    expect(r.json.outside).toEqual([renamed, T2]);
  });

  it("refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end", async () => {
    const r = await pushBeside(
      { [T2]: auditTemplate("block", "p") },
      { [T2]: auditTemplate("block", "p\n<!-- bkit:end -->\nmore") },
    );
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ minPush: false, reason: "outside" });
    expect(r.json.outside).toEqual([T2]);
  });

  it("refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below", async () => {
    const plan = "docs/templates/bkit-plan.md";
    const r = await pushBeside(
      { [plan]: auditTemplate("block", "p") },
      { [plan]: auditTemplate("block", "p changed") },
    );
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ minPush: false, reason: "outside" });
    expect(r.json.outside).toEqual([plan]);
  });

  it("refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below", async () => {
    const nested = "docs/templates/sub/bkit-audit-x.md";
    const r = await pushBeside(
      { [nested]: auditTemplate("block", "p") },
      { [nested]: auditTemplate("block", "p changed") },
    );
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ minPush: false, reason: "outside" });
    expect(r.json.outside).toEqual([nested]);
  });

  it("--update exits 0 when the update changes only an audit template's project section, and logs the template once", async () => {
    const { cwd, base, head } = pushedFrom(belowOnly.before, belowOnly.after);
    const r = await run(cwd, [`--update=${base}:${head}`], "min-push");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ minPush: true, reason: null, outside: [] });
    const line = `${T1}: only its project section below <!-- bkit:end --> changed`;
    expect(r.err.split(line).length - 1).toBe(1);
  });

  it("--update exits 1 and lists only the code file when a project-section edit ships beside a code file", async () => {
    const { cwd, base, head } = pushedFrom(belowOnly.before, {
      ...belowOnly.after,
      "src/a.ts": "export const a = 1;\n",
    });
    const r = await run(cwd, [`--update=${base}:${head}`], "min-push");
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ minPush: false, reason: "outside" });
    expect(r.json.outside).toEqual(["src/a.ts"]);
  });

  /** `pushedFrom` with `origin/main` also at the base commit (the commit `origin/dev` holds). */
  function pushedToMain(
    before: Record<string, string>,
    after: Record<string, string | null>,
    pkg?: unknown,
  ) {
    const p = pushedFrom(before, after, pkg);
    git(p.cwd, "update-ref", "refs/remotes/origin/main", p.base);
    return p;
  }

  it("--target=main refuses a docs/audits change even when minPushPaths matches it", async () => {
    const { cwd, head } = pushedToMain(
      {},
      { "docs/audits/202611/security.md": "# Report\n" },
      { bkit: { testing: { minPushPaths: ["docs/audits/**"] } } },
    );
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain("docs/audits/202611/security.md");
    const plain = await run(cwd, [`--ref=${head}`], "min-push");
    expect(plain.code).toBe(0);
  });

  it("--target=main refuses a change to an audit template's project section only", async () => {
    const { cwd, head } = pushedToMain(belowOnly.before, belowOnly.after);
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain(T1);
    const plain = await run(cwd, [`--ref=${head}`], "min-push");
    expect(plain.code).toBe(0);
  });

  it("--target=main accepts a plans-only range", async () => {
    const { cwd, head } = pushedToMain(
      {},
      { "docs/plans/202610/logs/1-x/status.jsonl": "{}\n", "docs/decisions.jsonl": "{}\n" },
    );
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ minPush: true, reason: null, outside: [] });
  });

  it("--target=main finds an audit report already on origin/dev but not on origin/main", async () => {
    const cwd = mkdir("bkit-ci-main-");
    git(cwd, "init", "-q", "-b", "feat/1-x");
    write(cwd, "src/a.ts", "export {};\n");
    const onMain = commit(cwd, "main");
    git(cwd, "update-ref", "refs/remotes/origin/main", onMain);
    write(cwd, "docs/audits/202611/security.md", "# Report\n");
    const onDev = commit(cwd, "docs(1): audit bkit [skip ci]");
    git(cwd, "update-ref", "refs/remotes/origin/dev", onDev);
    write(cwd, "docs/plans/202611/logs/1-x/status.jsonl", "{}\n");
    const head = commit(cwd, "docs(1): plan bkit [skip ci]");
    const plain = await run(cwd, [`--ref=${head}`], "min-push");
    expect(plain.code).toBe(0);
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain("docs/audits/202611/security.md");
  });

  it("--target=main accepts a range that looks empty against origin/dev and adds no audit file", async () => {
    const cwd = mkdir("bkit-ci-main-");
    git(cwd, "init", "-q", "-b", "feat/1-x");
    write(cwd, "src/a.ts", "export {};\n");
    const onMain = commit(cwd, "main");
    git(cwd, "update-ref", "refs/remotes/origin/main", onMain);
    write(cwd, "docs/plans/202611/logs/1-x/status.jsonl", "{}\n");
    const head = commit(cwd, "docs(1): plan bkit [skip ci]");
    git(cwd, "update-ref", "refs/remotes/origin/dev", head);
    const plain = await run(cwd, [`--ref=${head}`], "min-push");
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(plain.code);
    expect(r.json.reason).toBe(plain.json.reason);
    expect(r.json.outside).toEqual([]);
    expect(r.err).not.toContain("docs/audits");
  });

  it("--target=main is not proven a min push when origin/main does not resolve", async () => {
    const { cwd, head } = pushedFrom({}, { "docs/decisions.jsonl": "{}\n" });
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(7);
    expect(r.json).toMatchObject({ minPush: false, reason: "unknown" });
  });

  it("without --target, an audit-only range is still a min push", async () => {
    const { cwd, head } = pushedToMain({}, { "docs/audits/202611/security.md": "# Report\n" });
    const r = await run(cwd, [`--ref=${head}`], "min-push");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ minPush: true, reason: null, outside: [] });
  });

  it("--target=main refuses an audit template's project section even when minPushPaths matches docs/**", async () => {
    const { cwd, head } = pushedToMain(belowOnly.before, belowOnly.after, {
      bkit: { testing: { minPushPaths: ["docs/**"] } },
    });
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain(T1);
  });

  it("--target=main refuses a docs/audits file whose name has non-ASCII characters", async () => {
    process.env.GIT_CONFIG_COUNT = "1";
    process.env.GIT_CONFIG_KEY_0 = "core.quotePath";
    process.env.GIT_CONFIG_VALUE_0 = "true";
    const name = "docs/audits/202611/sécurité.md";
    const { cwd, head } = pushedToMain({}, { [name]: "# Report\n" });
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain(name);
  });

  it("--target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main", async () => {
    const cwd = mkdir("bkit-ci-main-");
    git(cwd, "init", "-q", "-b", "feat/1-x");
    write(cwd, "src/a.ts", "export {};\n");
    write(cwd, T1, auditTemplate("block", "old"));
    const onMain = commit(cwd, "main");
    git(cwd, "update-ref", "refs/remotes/origin/main", onMain);
    write(cwd, T1, auditTemplate("block2", "new project text"));
    const onDev = commit(cwd, "docs(1): audit bkit [skip ci]");
    git(cwd, "update-ref", "refs/remotes/origin/dev", onDev);
    write(cwd, "docs/plans/202611/logs/1-x/status.jsonl", "{}\n");
    const head = commit(cwd, "docs(1): plan bkit [skip ci]");
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain(T1);
  });

  it("--target=main refuses an audit template new to main whose project section was edited on origin/dev", async () => {
    const cwd = mkdir("bkit-ci-main-");
    git(cwd, "init", "-q", "-b", "feat/1-x");
    write(cwd, "src/a.ts", "export {};\n");
    const onMain = commit(cwd, "main");
    git(cwd, "update-ref", "refs/remotes/origin/main", onMain);
    write(cwd, T1, auditTemplate("block", "new project text"));
    const onDev = commit(cwd, "docs(1): audit bkit [skip ci]");
    git(cwd, "update-ref", "refs/remotes/origin/dev", onDev);
    write(cwd, "docs/plans/202611/logs/1-x/status.jsonl", "{}\n");
    const head = commit(cwd, "docs(1): plan bkit [skip ci]");
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain(T1);
  });

  const docsPaths = { bkit: { testing: { minPushPaths: ["docs/**"] } } };
  const twoEnds = "<!-- bkit:end -->\n<!-- bkit:end -->";

  it("--target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/**", async () => {
    const custom = "docs/templates/bkit-audit-custom.md";
    const { cwd, head } = pushedToMain(
      {},
      { [custom]: "# Custom audit\n\nProject text\n" },
      docsPaths,
    );
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain(custom);
  });

  it("--target=main refuses an audit template edit when a second end marker sits in its project section", async () => {
    const { cwd, head } = pushedToMain(
      { [T1]: auditTemplate("block", "old", twoEnds) },
      { [T1]: auditTemplate("block", "new project text", twoEnds) },
      docsPaths,
    );
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain(T1);
  });

  it("--target=main refuses a CRLF audit template edit even when minPushPaths matches docs/**", async () => {
    process.env.GIT_CONFIG_COUNT = "1";
    process.env.GIT_CONFIG_KEY_0 = "core.autocrlf";
    process.env.GIT_CONFIG_VALUE_0 = "false";
    const crlf = (text: string) => text.replace(/\n/g, "\r\n");
    const { cwd, head } = pushedToMain(
      { [T1]: crlf(belowOnly.before[T1]) },
      { [T1]: crlf(belowOnly.after[T1]) },
      docsPaths,
    );
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain(T1);
  });

  it("--target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker", async () => {
    const cwd = mkdir("bkit-ci-main-");
    git(cwd, "init", "-q", "-b", "feat/1-x");
    write(cwd, "src/a.ts", "export {};\n");
    write(cwd, "package.json", JSON.stringify(docsPaths));
    const onMain = commit(cwd, "main");
    git(cwd, "update-ref", "refs/remotes/origin/main", onMain);
    write(cwd, T1, auditTemplate("block", "<!-- bkit:end -->\nnew project text"));
    const onDev = commit(cwd, "docs(1): audit bkit [skip ci]");
    git(cwd, "update-ref", "refs/remotes/origin/dev", onDev);
    write(cwd, "docs/plans/202611/logs/1-x/status.jsonl", "{}\n");
    const head = commit(cwd, "docs(1): plan bkit [skip ci]");
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain(T1);
  });

  it("--target=main still compares only the project section of a template whose block parses at both sides", async () => {
    const { cwd, head } = pushedToMain(
      { [T1]: auditTemplate("block", "p") },
      { [T1]: auditTemplate("changed block", "p") },
      docsPaths,
    );
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ minPush: true, reason: null, audit: [] });
  });

  it("--target=main is not proven a min push when a changed audit template cannot be read at the pushed commit", async () => {
    const { cwd, base } = pushedToMain({ [T1]: auditTemplate("block", "old") }, {}, docsPaths);
    git(cwd, "rm", "-q", "--cached", T1);
    git(cwd, "update-index", "--add", "--cacheinfo", `160000,${base},${T1}`);
    git(cwd, "commit", "-q", "-m", "docs(1): x [skip ci]");
    const head = git(cwd, "rev-parse", "HEAD");
    expect(git(cwd, "ls-tree", head, T1)).toMatch(/^160000 commit /);
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(7);
    expect(r.json).toMatchObject({ minPush: false, reason: "unknown" });
  });

  it("--target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref", async () => {
    const { cwd, head } = pushedToMain({}, { "docs/audits/202611/security.md": "# Report\n" });
    git(cwd, "branch", "origin/main", head);
    expect(git(cwd, "rev-parse", "--verify", "--quiet", "refs/heads/origin/main")).toBe(head);
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain("docs/audits/202611/security.md");
  });

  it("--target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref", async () => {
    const { cwd, head } = pushedToMain({}, { "docs/audits/202611/security.md": "# Report\n" });
    git(cwd, "tag", "origin/main", head);
    expect(git(cwd, "rev-parse", "--verify", "--quiet", "refs/tags/origin/main")).toBe(head);
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json.minPush).toBe(false);
    expect(r.err).toContain("docs/audits/202611/security.md");
  });

  it("--target=main is not proven a min push when only a local branch named origin/main exists", async () => {
    const { cwd, base, head } = pushedFrom({}, { "docs/decisions.jsonl": "{}\n" });
    git(cwd, "branch", "origin/main", base);
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(7);
    expect(r.json).toMatchObject({ minPush: false, reason: "unknown" });
  });

  it("--target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal", async () => {
    const audit = pushedToMain({}, { "docs/audits/202611/security.md": "# Report\n" });
    const refused = await run(audit.cwd, [`--ref=${audit.head}`, "--target=main"], "min-push");
    expect(refused.code).toBe(1);
    expect(refused.err).toContain(
      "audit reports and audit-template project sections may skip CI on dev only",
    );
    const code = pushedToMain({}, { "src/b.ts": "export {};\n" });
    const outside = await run(code.cwd, [`--ref=${code.head}`, "--target=main"], "min-push");
    expect(outside.code).toBe(1);
    expect(outside.json.reason).toBe("outside");
    expect(outside.err).not.toContain("may skip CI on dev only");
  });

  it("--target=main lists refused audit files in audit and keeps outside for files no min-push path matches", async () => {
    const { cwd, head } = pushedToMain(
      {},
      { "docs/audits/202611/security.md": "# Report\n", "src/b.ts": "export {};\n" },
    );
    const r = await run(cwd, [`--ref=${head}`, "--target=main"], "min-push");
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({
      minPush: false,
      reason: "audit",
      changed: 2,
      audit: ["docs/audits/202611/security.md"],
      outside: ["src/b.ts"],
    });
    expect(r.err).toContain("1 of 2 changed files match no min-push path");
    const only = pushedToMain({}, { "docs/audits/202611/security.md": "# Report\n" });
    const auditOnly = await run(only.cwd, [`--ref=${only.head}`, "--target=main"], "min-push");
    expect(auditOnly.json).toMatchObject({
      reason: "audit",
      audit: ["docs/audits/202611/security.md"],
      outside: [],
    });
  });
});
