import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

import { afterAll, afterEach, describe, expect, it, vi } from "vitest";
import { useGateRunner } from "../../../../vitest.gate-fixture";
import { tierTimeouts } from "../../../../vitest.timeout-budget";
import { requireTsx } from "../../../../vitest.tsx-bin";

import { ciCommand } from "./ci/ci";
import { EXIT, runCommand } from "./lib";
import { replayBuild } from "./workflow/branches";
import {
  devMoved,
  devRefRace,
  devRefused,
  landBackoffMs,
  landDir,
  LandLockWait,
  pushToDev,
  withoutHooks,
} from "./land";

useGateRunner();

vi.mock("../shared/timeouts", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../shared/timeouts")>();
  return { TIMEOUTS: { ...actual.TIMEOUTS, LAND_ATTEMPTS: 3, LAND_BACKOFF_START_S: 0 } };
});

const dirs: string[] = [];
afterEach(() => {
  vi.unstubAllEnvs();
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});
const mkTmp = (tag: string) =>
  fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), `bkit-land-${tag}-`)));
const tmp = (tag: string) => {
  const d = mkTmp(tag);
  dirs.push(d);
  return d;
};
const git = (cwd: string, ...args: string[]) =>
  spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
    cwd,
    encoding: "utf-8",
  }).stdout.trim();

/** The gate fixture appends each gate it runs to the file this variable names. */
const GATE_RUNS = "BKIT_TEST_GATE_RUNS";

type FixtureOptions = { integration?: boolean; script?: string; missing?: boolean };

/**
 * One built main checkout and remote per option set, copied for each test: building
 * them takes a dozen git processes (two inits, a commit, a push), and every test needs
 * the same pair.
 */
const templates = new Map<string, { remote: string; root: string }>();
afterAll(() => {
  for (const t of templates.values())
    for (const d of [t.remote, t.root]) fs.rmSync(d, { recursive: true, force: true });
  templates.clear();
});

/** A main checkout on dev pushed to a bare remote. */
function fixture(options: FixtureOptions = {}) {
  const key = JSON.stringify(options);
  const template = templates.get(key) ?? buildTemplate(options);
  templates.set(key, template);
  const remote = tmp("remote");
  const root = tmp("main");
  fs.cpSync(template.remote, remote, { recursive: true });
  fs.cpSync(template.root, root, { recursive: true });
  git(root, "remote", "set-url", "origin", remote);
  vi.stubEnv(GATE_RUNS, path.join(root, ".git", "gate-runs"));
  return { root, remote, dir: path.join(root, ".worktrees", "_land-x") };
}

function buildTemplate(options: FixtureOptions) {
  const remote = mkTmp("template-remote");
  const root = mkTmp("template-main");
  git(remote, "init", "-q", "--bare", "-b", "dev");
  git(root, "init", "-q", "-b", "dev");
  // No detached auto-maintenance to hold objects/maintenance.lock during a copy
  // (docs/testing.md § Fixture git repositories).
  git(remote, "config", "maintenance.auto", "false");
  git(root, "config", "maintenance.auto", "false");
  // The engine's own git calls (the replay's cherry-pick) carry no -c identity.
  git(root, "config", "user.email", "t@t");
  git(root, "config", "user.name", "t");
  fs.writeFileSync(path.join(root, ".gitignore"), ".worktrees/\n.env\nnode_modules/\n");
  fs.writeFileSync(
    path.join(root, "package.json"),
    JSON.stringify({
      scripts: options.missing
        ? {}
        : {
            "bkit:gate:min": "node gate.cjs min",
            "bkit:gate:static-unit": "node gate.cjs unit",
            ...(options.integration
              ? { "bkit:gate:static-unit-integration": "node gate.cjs integration" }
              : {}),
          },
    }),
  );
  fs.writeFileSync(
    path.join(root, "gate.cjs"),
    `
const fs = require('node:fs');
fs.appendFileSync(process.env.${GATE_RUNS}, process.argv[2] + '\\n');
${options.script ?? ""}
`,
  );
  fs.writeFileSync(path.join(root, "notes.txt"), "base\n");
  git(root, "add", "-A");
  git(root, "commit", "-qm", "init");
  git(root, "remote", "add", "origin", remote);
  git(root, "push", "-q", "origin", "dev");
  return { remote, root };
}

/** Commit `file` = `body` in the throwaway checkout. */
const commitIn = (dir: string, file: string, body: string) => {
  fs.writeFileSync(path.join(dir, file), body);
  git(dir, "add", file);
  git(dir, "commit", "-qm", `land ${file}`);
};

/**
 * Land a foreign commit on the remote's dev, as a racing session's push would: the
 * remote's dev moves to a new commit on top of it. Written in the bare remote itself,
 * so no clone and no second push run.
 */
const race = (remote: string) => {
  const tip = git(remote, "rev-parse", "refs/heads/dev");
  const foreign = git(remote, "commit-tree", `${tip}^{tree}`, "-p", tip, "-m", "foreign");
  git(remote, "update-ref", "refs/heads/dev", foreign, tip);
};

/** The repo's stable fixture executable; a per-test hook body runs through it. */
const DISPATCHER = fileURLToPath(new URL("../../../../tests/fixtures/gh/bin/gh", import.meta.url));
const CLI = fileURLToPath(new URL("../cli.ts", import.meta.url));

/** Put fake `vale` and `slop-scan` binaries first on PATH so landing checks run end to end. */
function stubGateTools() {
  const bin = tmp("gate-tools");
  const checkLog = path.join(bin, "checks.log");
  const checkOut = path.join(bin, "checks.jsonl");
  fs.writeFileSync(
    path.join(bin, "vale"),
    '#!/bin/sh\nprintf "vale:%s\\n" "$*" >> "$BKIT_TEST_CHECK_LOG"\nexit 0\n',
    { mode: 0o755 },
  );
  fs.writeFileSync(
    path.join(bin, "slop-scan"),
    [
      "#!/bin/sh",
      'printf "slop:%s\\n" "$*" >> "$BKIT_TEST_CHECK_LOG"',
      'printf \'%s\\n\' \'{"schemaVersion":2,"summary":{"addedCount":0,"resolvedCount":0,"worsenedCount":0,"netFindingCount":0,"netRepoScore":0},"changes":[]}\'',
      "exit 0",
      "",
    ].join("\n"),
    { mode: 0o755 },
  );
  vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
  vi.stubEnv("BKIT_TEST_CHECK_LOG", checkLog);
  vi.stubEnv("BKIT_TEST_CHECK_OUT", checkOut);
  return { checkLog, checkOut };
}

/** Gate script body that runs real `bkit ci prose` and `bkit ci slop` in the landing checkout. */
const LANDING_CHECKS_SCRIPT = `
const { spawnSync } = require('node:child_process');
for (const args of [
  ['ci', 'prose', '--glob=docs/plans/*.md', '--json'],
  ['ci', 'slop', '--base=origin/dev', '--json'],
]) {
  const r = spawnSync(${JSON.stringify(requireTsx())}, [${JSON.stringify(CLI)}, ...args], {
    encoding: 'utf8',
  });
  if (r.status !== 0) {
    process.stderr.write((r.stderr || '') + (r.stdout || ''));
    process.exit(r.status || 1);
  }
  fs.appendFileSync(process.env.BKIT_TEST_CHECK_OUT, r.stdout);
}
`;

const ACTIVE_STATUS_ROW = `${JSON.stringify({
  type: "workflow-started",
  workflow: "design",
  at: "2026-11-01T00:00:00Z",
})}\n`;

const CLOSED_STATUS_ROWS =
  [
    JSON.stringify({ type: "workflow-started", workflow: "ship", at: "2026-11-01T00:00:00Z" }),
    JSON.stringify({ type: "workflow-done", workflow: "ship", at: "2026-11-01T00:05:00Z" }),
  ].join("\n") + "\n";

/** Raw `git show` stdout without trailing-newline trimming, for byte-for-byte assertions. */
const gitRaw = (cwd: string, ...args: string[]) =>
  spawnSync("git", args, { cwd, encoding: "utf8" }).stdout;

/**
 * Install `body` as the remote's `hook`. The hook is a link to the stable dispatcher
 * rather than a new executable, whose first start is slow on macOS.
 */
const remoteHook = (remote: string, hook: string, body: string) => {
  const script = path.join(remote, `${hook}.sh`);
  fs.writeFileSync(script, body);
  fs.symlinkSync(DISPATCHER, path.join(remote, "hooks", hook));
  vi.stubEnv("BKIT_FAKE_TOOL_SCRIPT", script);
};

/** A landing log that records every line and removes `lock` once the fetch race is retried. */
const releaseOnRetry = (log: string[], lock: string) => (line: string) => {
  log.push(line);
  if (line.includes("origin/dev during the fetch")) fs.rmSync(lock, { force: true });
};

/** `fn` on the first call only. */
function once(fn: () => void): () => void {
  let done = false;
  return () => {
    if (done) return;
    done = true;
    fn();
  };
}

describe("landBackoffMs", () => {
  it("doubles from the start wait, caps it, and jitters down by at most half", () => {
    const top = () => 1;
    expect([1, 2, 3, 4, 5, 9].map((n) => landBackoffMs(n, top, 2, 30))).toEqual([
      2000, 4000, 8000, 16000, 30000, 30000,
    ]);
    expect(landBackoffMs(1, () => 0, 2, 30)).toBe(1000);
  });

  it("ten tries wait at most three minutes in all", () => {
    const total = [1, 2, 3, 4, 5, 6, 7, 8, 9].reduce(
      (t, n) => t + landBackoffMs(n, () => 1, 2, 30),
      0,
    );
    expect(total).toBe(180_000);
  });
});

describe("devMoved / devRefused", () => {
  const before = " ! [rejected]        HEAD -> dev (fetch first)\nerror: failed to push some refs";
  const nonFf = " ! [rejected]        HEAD -> dev (non-fast-forward)";
  const during = " ! [remote rejected] HEAD -> dev (incorrect old value provided)";
  const lockRace =
    " ! [remote rejected] HEAD -> dev (cannot lock ref 'refs/heads/dev': is at 1 but expected 2)";
  const hook = " ! [remote rejected] HEAD -> dev (pre-receive hook declined)";
  const ruleset = "remote: error: GH013: Repository rule violations found for refs/heads/dev.";
  const http = "error: RPC failed; HTTP 403 curl 22 The requested URL returned error: 403";
  const network = "fatal: unable to access 'https://github.com/o/r.git/': Could not resolve host";

  it("dev moved before or while the push was sent: retry", () => {
    for (const e of [before, nonFf, during, lockRace]) {
      expect(devMoved(e), e).toBe(true);
      expect(devRefused(e), e).toBe(false);
    }
  });
  it("a server refusal (hook, ruleset, HTTP 403): the PR route", () => {
    for (const e of [hook, ruleset, http]) {
      expect(devMoved(e), e).toBe(false);
      expect(devRefused(e), e).toBe(true);
    }
  });
  it("no server answer: neither", () => {
    expect(devMoved(network)).toBe(false);
    expect(devRefused(network)).toBe(false);
  });
});

describe("devRefRace", () => {
  it("another fetch moved or holds origin/dev: retry", () => {
    const moved =
      "error: cannot lock ref 'refs/remotes/origin/dev': is at d849eac but expected 49576d1";
    const held =
      "error: cannot lock ref 'refs/remotes/origin/dev': Unable to create '/r/.git/refs/remotes/origin/dev.lock': File exists.";
    for (const e of [moved, held]) expect(devRefRace(e), e).toBe(true);
  });
  it("any other fetch failure, or another ref: not a race", () => {
    const network = "fatal: unable to access 'https://github.com/o/r.git/': Could not resolve host";
    const other = "error: cannot lock ref 'refs/remotes/origin/main': is at 1 but expected 2";
    for (const e of [network, other]) expect(devRefRace(e), e).toBe(false);
  });
});

describe("landDir", () => {
  it("names the throwaway beside the feature worktrees", () => {
    expect(landDir("/r", "639-land")).toBe(path.join("/r", ".worktrees", "_land-639-land"));
  });
  it.each(["../x", "a/b", "", ".hidden", "a..b"])("refuses %j as a feature id", (fid) => {
    expect(() => landDir("/r", fid)).toThrow("is not a feature id");
  });
});

describe("withoutHooks", () => {
  afterEach(() => vi.unstubAllEnvs());
  it("points core.hooksPath nowhere for the call, then restores the environment", async () => {
    vi.stubEnv("GIT_CONFIG_COUNT", "1");
    vi.stubEnv("GIT_CONFIG_KEY_0", "user.name");
    vi.stubEnv("GIT_CONFIG_VALUE_0", "kept");
    const seen = await withoutHooks(() => ({
      count: process.env.GIT_CONFIG_COUNT,
      key: process.env.GIT_CONFIG_KEY_1,
      kept: process.env.GIT_CONFIG_KEY_0,
    }));
    expect(seen).toEqual({ count: "2", key: "core.hooksPath", kept: "user.name" });
    expect(process.env.GIT_CONFIG_COUNT).toBe("1");
    expect(process.env.GIT_CONFIG_KEY_1).toBeUndefined();
    expect(process.env.GIT_CONFIG_VALUE_1).toBeUndefined();
  });
});

describe("pushToDev", { timeout: tierTimeouts(true).testTimeout }, () => {
  it.each([
    ["docs/plans/notes.md", false, "min"],
    ["code.ts", false, "unit"],
    ["code.ts", true, "integration"],
  ] as const)(
    "runs %s through its declared gate in the built checkout",
    async (file, integration, expected) => {
      const { root, dir } = fixture({
        integration,
        script: `if (!fs.existsSync(${JSON.stringify(file)})) process.exit(9);`,
      });
      const res = await pushToDev({
        root,
        dir,
        build: (d) => {
          fs.mkdirSync(path.dirname(path.join(d, file)), { recursive: true });
          commitIn(d, file, "changed\n");
        },
        log: () => {},
      });
      expect(res.kind).toBe("landed");
      expect(fs.readFileSync(path.join(root, ".git", "gate-runs"), "utf8")).toBe(`${expected}\n`);
    },
  );

  it("runs docs/audits/202611/logs.md through its declared gate in the built checkout", async () => {
    const file = "docs/audits/202611/logs.md";
    const { root, dir } = fixture({
      script: `if (!fs.existsSync(${JSON.stringify(file)})) process.exit(9);`,
    });
    const res = await pushToDev({
      root,
      dir,
      build: (d) => {
        fs.mkdirSync(path.dirname(path.join(d, file)), { recursive: true });
        commitIn(d, file, "# Report\n");
      },
      log: () => {},
    });
    expect(res.kind).toBe("landed");
    expect(fs.readFileSync(path.join(root, ".git", "gate-runs"), "utf8")).toBe("min\n");
  });

  it("runs an audit template's project-section change through bkit:gate:min", async () => {
    const file = "docs/templates/bkit-audit-x.md";
    const template = (project: string) =>
      `<!-- bkit:start -->\n<!-- managed-version: 1 -->\nblock\n<!-- bkit:end -->\n\n## Project Instructions\n${project}\n`;
    const { root, dir } = fixture();
    fs.mkdirSync(path.join(root, "docs", "templates"), { recursive: true });
    fs.writeFileSync(path.join(root, file), template("old"));
    git(root, "add", "-A");
    git(root, "commit", "-qm", "add audit template");
    git(root, "push", "-q", "origin", "dev");
    const res = await pushToDev({
      root,
      dir,
      build: (d) => commitIn(d, file, template("new project text")),
      log: () => {},
    });
    expect(res.kind).toBe("landed");
    expect(fs.readFileSync(path.join(root, ".git", "gate-runs"), "utf8")).toBe("min\n");
  });

  it.each([
    { script: "process.exit(7);" },
    { script: "fs.writeFileSync('notes.txt', 'gate mutation');" },
    { script: "fs.writeFileSync('untracked.txt', 'gate output');" },
    { missing: true },
  ])("refuses a failed or unverifiable landing before updating the remote: %j", async (options) => {
    const { root, remote, dir } = fixture(options);
    const before = git(remote, "rev-parse", "dev");
    await expect(
      pushToDev({ root, dir, build: (d) => commitIn(d, "code.ts", "changed\n"), log: () => {} }),
    ).rejects.toThrow();
    expect(git(remote, "rev-parse", "dev")).toBe(before);
    expect(fs.existsSync(dir)).toBe(false);
  });

  it("runs the full gate for replayed debug code", async () => {
    const { root, remote, dir } = fixture({ script: "process.exit(7);" });
    commitIn(root, "code.ts", "debug fix\n");
    const before = git(remote, "rev-parse", "dev");
    await expect(
      pushToDev({ root, dir, build: replayBuild([git(root, "rev-parse", "HEAD")]), log: () => {} }),
    ).rejects.toThrow();
    expect(fs.readFileSync(path.join(root, ".git", "gate-runs"), "utf8")).toBe("unit\n");
    expect(git(remote, "rev-parse", "dev")).toBe(before);
  });

  it("copies ignored inputs while retaining the built checkout's tracked files", async () => {
    const { root, dir } = fixture({
      script:
        "if (fs.readFileSync('.env', 'utf8') !== 'copied' || fs.readFileSync('notes.txt', 'utf8') !== 'target') process.exit(8); fs.writeFileSync('.env', 'writable');",
    });
    fs.writeFileSync(path.join(root, ".env"), "copied");
    fs.writeFileSync(path.join(root, "notes.txt"), "root edit");
    const res = await pushToDev({
      root,
      dir,
      build: (d) => {
        const pkg = JSON.parse(fs.readFileSync(path.join(d, "package.json"), "utf8"));
        pkg.bkit = { workflows: { worktrees: { copy: [".env", "notes.txt"] } } };
        commitIn(d, "package.json", JSON.stringify(pkg));
        commitIn(d, "notes.txt", "target");
      },
      log: () => {},
    });
    expect(res.kind).toBe("landed");
    expect(fs.readFileSync(path.join(root, ".git", "gate-runs"), "utf8")).toBe("unit\n");
    expect(fs.readFileSync(path.join(root, ".env"), "utf8")).toBe("copied");
    expect(fs.readFileSync(path.join(root, "notes.txt"), "utf8")).toBe("root edit");
  });

  it("installs local dependencies against the built target tree", async () => {
    const { root, dir } = fixture({
      script: "if (require('local-input') !== 'target') process.exit(8);",
    });
    fs.mkdirSync(path.join(root, "support"));
    fs.writeFileSync(
      path.join(root, "support", "package.json"),
      JSON.stringify({ name: "local-input", version: "1.0.0", main: "index.cjs" }),
    );
    fs.writeFileSync(path.join(root, "support", "index.cjs"), "module.exports = 'base';\n");
    const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
    pkg.dependencies = { "local-input": "file:./support" };
    fs.writeFileSync(path.join(root, "package.json"), JSON.stringify(pkg));
    git(root, "add", "package.json", "support");
    git(root, "commit", "-qm", "local dependency");
    git(root, "push", "-q", "origin", "dev");
    fs.writeFileSync(path.join(root, "support", "index.cjs"), "module.exports = 'dirty-root';\n");
    const res = await pushToDev({
      root,
      dir,
      build: (d) => commitIn(d, "support/index.cjs", "module.exports = 'target';\n"),
      log: () => {},
    });
    expect(res.kind).toBe("landed");
    expect(fs.readFileSync(path.join(root, ".git", "gate-runs"), "utf8")).toBe("unit\n");
    expect(fs.readFileSync(path.join(root, "support", "index.cjs"), "utf8")).toContain(
      "dirty-root",
    );
    expect(fs.existsSync(path.join(root, "node_modules"))).toBe(false);
  });

  it("runs the configured frozen install even without root dependencies", async () => {
    const { root, dir } = fixture();
    const res = await pushToDev({
      root,
      dir,
      build: (d) => commitIn(d, "code.ts", "changed\n"),
      log: () => {},
    });
    expect(res.kind).toBe("landed");
    expect(fs.readFileSync(path.join(root, ".git", "fixture-install-runs"), "utf8")).toBe(
      `${dir}\n`,
    );
  });

  it.each([
    { targetWorkspace: false, files: { "code.ts": "changed\n" } },
    {
      targetWorkspace: true,
      files: { "code.ts": "changed\n", "pnpm-workspace.yaml": "packages: ['packages/*']\n" },
    },
  ])(
    "isolates installation from the main checkout's workspace (target workspace: $targetWorkspace)",
    async ({ targetWorkspace, files }) => {
      const { root, dir } = fixture();
      fs.writeFileSync(path.join(root, "pnpm-workspace.yaml"), "packages: ['other']\n");
      const result = await pushToDev({
        root,
        dir,
        build: (d) => Object.entries(files).forEach(([file, body]) => commitIn(d, file, body)),
        log: () => {},
      });
      expect(result.kind).toBe("landed");
      const args = JSON.parse(
        fs.readFileSync(path.join(root, ".git", "fixture-install-args"), "utf8"),
      );
      expect(args.includes("--ignore-workspace")).toBe(!targetWorkspace);
      expect(fs.readFileSync(path.join(root, "pnpm-workspace.yaml"), "utf8")).toBe(
        "packages: ['other']\n",
      );
    },
  );

  it("lands the commit on origin/dev and leaves the main checkout alone", async () => {
    const { root, remote, dir } = fixture();
    git(root, "checkout", "-q", "-b", "other");
    fs.writeFileSync(path.join(root, "notes.txt"), "edited\n");
    fs.writeFileSync(path.join(root, "staged.txt"), "staged\n");
    git(root, "add", "staged.txt");
    const res = await pushToDev({
      root,
      dir,
      build: (d) => commitIn(d, "row.txt", "row\n"),
      log: () => {},
    });
    expect(res).toEqual({ kind: "landed", attempts: 1, sha: git(remote, "rev-parse", "dev") });
    expect(git(remote, "show", "dev:row.txt")).toBe("row");
    expect(git(root, "branch", "--show-current")).toBe("other");
    expect(git(root, "status", "--porcelain")).toBe("M notes.txt\nA  staged.txt");
    expect(fs.existsSync(dir)).toBe(false);
  });

  it("never pushes local dev commits missing from origin/dev", async () => {
    const { root, remote, dir } = fixture();
    git(root, "commit", "-q", "--allow-empty", "-m", "wip");
    const res = await pushToDev({
      root,
      dir,
      build: (d) => commitIn(d, "row.txt", "row\n"),
      log: () => {},
    });
    expect(res.kind).toBe("landed");
    expect(git(remote, "log", "--format=%s", "dev")).not.toContain("wip");
    expect(git(root, "log", "-1", "--format=%s", "dev")).toBe("wip");
  });

  it("dev moved: rebuilds on the new dev and pushes again", async () => {
    const { root, remote, dir } = fixture();
    const log: string[] = [];
    const raceFirst = once(() => race(remote));
    const res = await pushToDev({
      root,
      dir,
      build: (d) => {
        commitIn(d, "row.txt", "row\n");
        raceFirst();
      },
      log: (l) => log.push(l),
    });
    expect(res).toMatchObject({ kind: "landed", attempts: 2 });
    expect(git(remote, "log", "-2", "--format=%s", "dev")).toBe("land row.txt\nforeign");
    expect(log.join("\n")).toContain("dev moved before push 1 of 3");
  });

  it("dev moved before every push: exhausted, nothing landed", async () => {
    const { root, remote, dir } = fixture();
    const res = await pushToDev({
      root,
      dir,
      build: (d) => {
        commitIn(d, "row.txt", "row\n");
        race(remote);
      },
      log: () => {},
    });
    expect(res).toEqual({ kind: "exhausted", attempts: 3 });
    expect(git(remote, "log", "--format=%s", "dev")).not.toContain("land row.txt");
    expect(fs.existsSync(dir)).toBe(false);
  });

  it("any other refusal is returned, not retried", async () => {
    const { root, remote, dir } = fixture();
    remoteHook(remote, "pre-receive", 'echo "dev is protected" >&2\nexit 1\n');
    let builds = 0;
    const seen: string[] = [];
    const res = await pushToDev({
      root,
      dir,
      build: (d) => {
        builds++;
        commitIn(d, "row.txt", "row\n");
      },
      refused: async (d, stderr) => {
        seen.push(git(d, "log", "-1", "--format=%s"), stderr);
      },
      log: () => {},
    });
    expect(res).toEqual({ kind: "refused", stderr: expect.stringContaining("dev is protected") });
    expect(builds).toBe(1);
    expect(seen).toEqual(["land row.txt", expect.stringContaining("dev is protected")]);
    expect(fs.existsSync(dir)).toBe(false);
  });

  it("pushToDev replays a commit range onto origin/dev", async () => {
    const { root, remote, dir } = fixture();
    // Local dev holds a foreign commit, then two commits of a run.
    git(root, "commit", "-q", "--allow-empty", "-m", "foreign wip");
    fs.writeFileSync(path.join(root, "one.txt"), "1\n");
    git(root, "add", "one.txt");
    git(root, "commit", "-qm", "run one");
    const one = git(root, "rev-parse", "HEAD");
    fs.writeFileSync(path.join(root, "two.txt"), "2\n");
    git(root, "add", "two.txt");
    git(root, "commit", "-qm", "run two");
    const two = git(root, "rev-parse", "HEAD");
    const res = await pushToDev({ root, dir, build: replayBuild([one, two]), log: () => {} });
    expect(res).toEqual({ kind: "landed", attempts: 1, sha: git(remote, "rev-parse", "dev") });
    expect(git(remote, "log", "--format=%s", "dev")).toBe("run two\nrun one\ninit");
    expect(fs.existsSync(dir)).toBe(false);
  });

  it("a replay retries on the new dev when dev moved", async () => {
    const { root, remote, dir } = fixture();
    fs.writeFileSync(path.join(root, "one.txt"), "1\n");
    git(root, "add", "one.txt");
    git(root, "commit", "-qm", "run one");
    const one = git(root, "rev-parse", "HEAD");
    const replay = replayBuild([one]);
    const raceFirst = once(() => race(remote));
    const res = await pushToDev({
      root,
      dir,
      build: (d) => {
        replay(d);
        raceFirst();
      },
      log: () => {},
    });
    expect(res).toMatchObject({ kind: "landed", attempts: 2 });
    expect(git(remote, "log", "-2", "--format=%s", "dev")).toBe("run one\nforeign");
  });

  it("pushToDev log line names what it lands", async () => {
    const { root, dir } = fixture();
    const log: string[] = [];
    await pushToDev({
      root,
      dir,
      build: (d) => commitIn(d, "row.txt", "row\n"),
      log: (l) => log.push(l),
    });
    const line = log.find((l) => l.startsWith("git hooks skipped"));
    expect(line).toContain("its declared minimum or full gate runs explicitly");
    expect(log.join("\n")).not.toContain("bookkeeping only");
  });

  it("runs no git hooks in the throwaway checkout, and says so", async () => {
    const { root, remote, dir } = fixture();
    const hooks = path.join(root, ".git", "hooks");
    for (const h of ["pre-commit", "pre-push"])
      fs.writeFileSync(path.join(hooks, h), "#!/bin/sh\nexit 1\n", { mode: 0o755 });
    const log: string[] = [];
    const res = await pushToDev({
      root,
      dir,
      build: (d) => commitIn(d, "row.txt", "row\n"),
      log: (l) => log.push(l),
    });
    expect(res.kind).toBe("landed");
    expect(git(remote, "show", "dev:row.txt")).toBe("row");
    expect(log.join("\n")).toContain("git hooks skipped in the throwaway dev checkout");
  });

  it("removes a locked throwaway a killed landing left behind, then lands", async () => {
    const { root, remote, dir } = fixture();
    git(root, "worktree", "add", "--lock", "--detach", dir, "HEAD");
    fs.writeFileSync(path.join(dir, "stray.txt"), "left\n");
    const res = await pushToDev({
      root,
      dir,
      build: (d) => {
        expect(fs.existsSync(path.join(d, "stray.txt"))).toBe(false);
        commitIn(d, "row.txt", "row\n");
      },
      log: () => {},
    });
    expect(res.kind).toBe("landed");
    expect(git(remote, "show", "dev:row.txt")).toBe("row");
    expect(fs.existsSync(dir)).toBe(false);
    expect(git(root, "worktree", "list", "--porcelain")).not.toContain("_land-x");
  });

  it("a push that fails without a server answer is returned once, never retried", async () => {
    const { root, dir } = fixture();
    git(root, "remote", "set-url", "--push", "origin", path.join(root, "no-such-remote"));
    let builds = 0;
    const res = await pushToDev({
      root,
      dir,
      build: (d) => {
        builds++;
        commitIn(d, "row.txt", "row\n");
      },
      log: () => {},
    });
    expect(res.kind).toBe("push-failed");
    expect(builds).toBe(1);
    expect(fs.existsSync(dir)).toBe(false);
  });

  it("a failed fetch is returned before anything is built", async () => {
    const { root, remote, dir } = fixture();
    fs.rmSync(remote, { recursive: true, force: true });
    const res = await pushToDev({
      root,
      dir,
      build: () => {
        throw new Error("built");
      },
      log: () => {},
    });
    expect(res.kind).toBe("fetch-failed");
  });

  it("a fetch that loses the origin/dev ref race retries and lands", async () => {
    const { root, remote, dir } = fixture();
    race(remote);
    // Another landing's fetch holds refs/remotes/origin/dev while this one's runs.
    const lock = path.join(root, ".git", "refs", "remotes", "origin", "dev.lock");
    fs.writeFileSync(lock, "");
    const log: string[] = [];
    const res = await pushToDev({
      root,
      dir,
      build: (d) => commitIn(d, "row.txt", "row\n"),
      log: releaseOnRetry(log, lock),
    });
    expect(res).toMatchObject({ kind: "landed", attempts: 2 });
    expect(git(remote, "log", "-2", "--format=%s", "dev")).toBe("land row.txt\nforeign");
    expect(log.join("\n")).toContain("another git process updated origin/dev during the fetch");
  });

  it("a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed", async () => {
    const { root, remote, dir } = fixture();
    race(remote);
    fs.writeFileSync(path.join(root, ".git", "refs", "remotes", "origin", "dev.lock"), "");
    let builds = 0;
    const res = await pushToDev({
      root,
      dir,
      build: () => {
        builds++;
      },
      log: () => {},
    });
    expect(res).toMatchObject({
      kind: "fetch-failed",
      stderr: expect.stringContaining("cannot lock ref"),
    });
    expect(builds).toBe(0);
  });

  it("lands from a clone whose fetch refspec omits dev", async () => {
    const { root, remote, dir } = fixture();
    git(root, "config", "remote.origin.fetch", "+refs/heads/main:refs/remotes/origin/main");
    race(remote);
    const res = await pushToDev({
      root,
      dir,
      build: (d) => commitIn(d, "row.txt", "row\n"),
      log: () => {},
    });
    expect(res).toMatchObject({ kind: "landed", attempts: 1 });
    expect(git(remote, "log", "-2", "--format=%s", "dev")).toBe("land row.txt\nforeign");
  });

  it("build throwing stops the landing and removes the throwaway checkout", async () => {
    const { root, remote, dir } = fixture();
    const before = git(remote, "rev-parse", "dev");
    await expect(
      pushToDev({
        root,
        dir,
        build: () => {
          throw new Error("refused by the build");
        },
        log: () => {},
      }),
    ).rejects.toThrow("refused by the build");
    expect(git(remote, "rev-parse", "dev")).toBe(before);
    expect(fs.existsSync(dir)).toBe(false);
  });

  it("pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check", async () => {
    const { root, remote, dir } = fixture();
    const pkgPath = path.join(root, "package.json");
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as Record<string, unknown>;
    pkg.bkit = { testing: { maxLoadPerCore: 0.000001 } };
    fs.writeFileSync(pkgPath, JSON.stringify(pkg));
    git(root, "add", "package.json");
    git(root, "commit", "-qm", "set low load limit");
    git(root, "push", "-q", "origin", "dev");
    const before = git(remote, "rev-parse", "dev");

    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
    vi.stubEnv("CI", undefined);
    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
    vi.stubEnv("BKIT_LOCK_WAIT_S", "0");

    const res = await pushToDev({
      root,
      dir,
      build: (d) => commitIn(d, "code.ts", "changed\n"),
      log: () => {},
    });
    expect(res.kind).toBe("landed");
    expect(fs.readFileSync(path.join(root, ".git", "gate-runs"), "utf8")).toBe("unit\n");
    expect(git(remote, "rev-parse", "dev")).not.toBe(before);
  });

  it.each([0, 1, 2])(
    "runs bkit ci prose and bkit ci slop cleanly during landing with %d other active run(s)",
    async (activeRuns) => {
      vi.stubEnv("BKIT_ENGINE_JOURNAL", undefined);
      const { checkLog, checkOut } = stubGateTools();
      const { root, remote, dir } = fixture({ script: LANDING_CHECKS_SCRIPT });

      fs.mkdirSync(path.join(root, ".vale", "styles", "write-good"), { recursive: true });
      fs.writeFileSync(path.join(root, ".vale", "styles", "write-good", ".keep"), "");
      fs.mkdirSync(path.join(root, "docs", "plans"), { recursive: true });
      fs.writeFileSync(path.join(root, "docs", "plans", "notes.md"), "# Plan\n");

      const statusFiles: string[] = [];
      for (let i = 1; i <= activeRuns; i++) {
        const rel = path.join("docs", "plans", "202611", "logs", `active-${i}`, "status.jsonl");
        fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
        fs.writeFileSync(path.join(root, rel), ACTIVE_STATUS_ROW);
        statusFiles.push(rel);
      }
      git(root, "add", "-A");
      git(root, "commit", "-qm", `seed ${activeRuns} active run(s)`);
      git(root, "push", "-q", "origin", "dev");

      const closeRel = path.join("docs", "plans", "202611", "logs", "ship-close", "status.jsonl");
      const res = await pushToDev({
        root,
        dir,
        build: (d) => {
          fs.mkdirSync(path.dirname(path.join(d, closeRel)), { recursive: true });
          commitIn(d, closeRel, CLOSED_STATUS_ROWS);
        },
        log: () => {},
      });

      expect(res.kind).toBe("landed");
      expect(fs.readFileSync(path.join(root, ".git", "gate-runs"), "utf8")).toBe("min\n");
      const invoked = fs.readFileSync(checkLog, "utf8");
      expect(invoked).toContain("vale:docs/plans/notes.md");
      expect(invoked).toContain("slop:delta ");
      const outputs = fs
        .readFileSync(checkOut, "utf8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line) as Record<string, unknown>);
      expect(outputs).toHaveLength(2);
      expect(outputs[0]).toMatchObject({ passed: true, skipped: null, files: 1 });
      expect(outputs[1]).toMatchObject({ passed: true, skipped: null });

      for (const rel of statusFiles) {
        const posixRel = rel.split(path.sep).join("/");
        expect(fs.readFileSync(path.join(root, rel), "utf8")).toBe(ACTIVE_STATUS_ROW);
        expect(gitRaw(remote, "show", `dev:${posixRel}`)).toBe(ACTIVE_STATUS_ROW);
      }
      expect(process.env.BKIT_ENGINE_JOURNAL).toBeUndefined();
    },
  );

  it("still blocks the push when a landing gate exits 0 after modifying a tracked file", async () => {
    const { root, remote, dir } = fixture({
      script: "fs.writeFileSync('notes.txt', 'gate mutation\\n');",
    });
    const before = git(remote, "rev-parse", "dev");
    await expect(
      pushToDev({
        root,
        dir,
        build: (d) => {
          fs.mkdirSync(path.join(d, "docs", "plans"), { recursive: true });
          commitIn(d, "docs/plans/notes.md", "# Plan\n");
        },
        log: () => {},
      }),
    ).rejects.toThrow("landing gate changed the checkout");
    expect(git(remote, "rev-parse", "dev")).toBe(before);
    expect(fs.existsSync(dir)).toBe(false);
  });

  it("keeps engine journaling enabled for normal bkit calls outside the landing gate", async () => {
    vi.stubEnv("BKIT_ENGINE_JOURNAL", undefined);
    stubGateTools();
    const { root, dir } = fixture({ script: LANDING_CHECKS_SCRIPT });

    fs.mkdirSync(path.join(root, ".vale", "styles", "write-good"), { recursive: true });
    fs.writeFileSync(path.join(root, ".vale", "styles", "write-good", ".keep"), "");
    fs.mkdirSync(path.join(root, "docs", "plans"), { recursive: true });
    fs.writeFileSync(path.join(root, "docs", "plans", "notes.md"), "# Plan\n");
    const activeRel = path.join("docs", "plans", "202611", "logs", "active-1", "status.jsonl");
    fs.mkdirSync(path.dirname(path.join(root, activeRel)), { recursive: true });
    fs.writeFileSync(path.join(root, activeRel), ACTIVE_STATUS_ROW);
    git(root, "add", "-A");
    git(root, "commit", "-qm", "seed sole active run");
    git(root, "push", "-q", "origin", "dev");

    const closeRel = path.join("docs", "plans", "202611", "logs", "ship-close", "status.jsonl");
    const res = await pushToDev({
      root,
      dir,
      build: (d) => {
        fs.mkdirSync(path.dirname(path.join(d, closeRel)), { recursive: true });
        commitIn(d, closeRel, CLOSED_STATUS_ROWS);
      },
      log: () => {},
    });
    expect(res.kind).toBe("landed");
    expect(process.env.BKIT_ENGINE_JOURNAL).toBeUndefined();
    expect(fs.readFileSync(path.join(root, activeRel), "utf8")).toBe(ACTIVE_STATUS_ROW);

    const status = await runCommand(
      ["ci", "prose", "--glob=docs/plans/*.md", "--json"],
      [ciCommand],
      {
        cwd: root,
        classicVerbs: new Set(),
        io: { stdout: () => {}, stderr: () => {} },
      },
    );
    expect(status).toBe(0);
    const lines = fs.readFileSync(path.join(root, activeRel), "utf8").trim().split("\n");
    expect(lines).toHaveLength(2);
    expect(JSON.parse(lines[1]!)).toMatchObject({
      type: "engine-call",
      workflow: "design",
      noun: "ci",
      verb: "prose",
    });
  });

  it("throws LandLockWait with exit code 1 after one attempt when the landing gate waits on the tests lock", async () => {
    const { root, remote, dir } = fixture({
      script:
        "fs.writeFileSync(process.env.LOCAL_STACK_LOCK_STATUS_FILE, 'lock=tests\\noutcome=gave-up\\n'); process.exit(75);",
    });
    const before = git(remote, "rev-parse", "dev");
    let builds = 0;
    const error = await pushToDev({
      root,
      dir,
      build: (d) => {
        builds++;
        commitIn(d, "code.ts", "changed\n");
      },
      log: () => {},
    }).then(
      () => null,
      (thrown: unknown) => thrown,
    );
    expect(error).toBeInstanceOf(LandLockWait);
    expect(error).toMatchObject({ code: EXIT.NO });
    expect(builds).toBe(1);
    expect(fs.readFileSync(path.join(root, ".git", "gate-runs"), "utf8")).toBe("unit\n");
    expect(git(remote, "rev-parse", "dev")).toBe(before);
    expect(fs.existsSync(dir)).toBe(false);
  });
});
