// audits/templates/husky-pre-push.integration.test.ts — the shipped `.husky/pre-push` hook, run for real.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { localLimit } from "../../../../../vitest.timeout-budget";

// Gate-order fixtures stand in for package execution; the min-push suite runs the real CLI.
const UNWRAP_PUSH_GATE =
  'case "$*" in "-s bkit ci push-gate --gate="*) shift 4; set -- "${1#--gate=}" ;; esac';

const hintLine = (stderr: string) =>
  stderr.split("\n").find((l) => l.includes("Add a clean trigger commit and re-push")) ?? "";

// ---------------------------------------------------------------------------
// .husky/pre-push delete-only skip — runs the real hook with a stub `pnpm` on PATH
// that records each gate call, feeding git's pre-push stdin shape.
// ---------------------------------------------------------------------------

describe(".husky/pre-push delete-only push", () => {
  const ZERO = "0".repeat(40);
  const SHA = "a".repeat(40);
  const REPO = process.cwd();
  let tmp: string;

  beforeEach(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prepush-"));
    fs.mkdirSync(path.join(tmp, "bin"));
    fs.writeFileSync(
      path.join(tmp, "bin", "pnpm"),
      `#!/bin/sh\necho "$*" >> "${tmp}/pnpm.log"\nexit 1\n`,
      { mode: 0o755 },
    );
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  const runHook = (hook: string, stdin: string) => {
    const result = spawnSync("sh", [path.join(REPO, hook)], {
      cwd: tmp,
      input: stdin,
      encoding: "utf-8",
      timeout: 10_000,
      env: { ...process.env, PATH: `${path.join(tmp, "bin")}:${process.env.PATH}` },
    });
    const log = path.join(tmp, "pnpm.log");
    return { status: result.status, gated: fs.existsSync(log) };
  };

  for (const hook of [".bkit/templates/.husky/pre-push", ".husky/pre-push"]) {
    it(`${hook}: every ref deleted → exits 0 without running a gate`, () => {
      const stdin =
        `(delete) ${ZERO} refs/heads/a ${SHA}\n` + `(delete) ${ZERO} refs/heads/b ${SHA}\n`;
      expect(runHook(hook, stdin)).toEqual({ status: 0, gated: false });
    });

    it(`${hook}: a delete mixed with an update → gates still run`, () => {
      const stdin =
        `(delete) ${ZERO} refs/heads/a ${SHA}\n` + `refs/heads/dev ${SHA} refs/heads/dev ${ZERO}\n`;
      const r = runHook(hook, stdin);
      expect(r.gated).toBe(true);
      expect(r.status).not.toBe(0);
    });

    it(`${hook}: empty stdin → gates still run`, () => {
      expect(runHook(hook, "").gated).toBe(true);
    });
  }
});

// ---------------------------------------------------------------------------
// .husky/pre-push log — the hook re-runs itself once with everything it prints copied to
// `tmp/pre-push.log`. Stub `pnpm` reports no skip-CI token and no min push, prints a line
// for every other call and fails it with exit 3.
// ---------------------------------------------------------------------------

describe(".husky/pre-push log", () => {
  const ZERO = "0".repeat(40);
  const SHA = "a".repeat(40);
  const REPO = process.cwd();
  const LOG_LINE = "[pre-push] log: tmp/pre-push.log";
  let tmp: string;

  beforeEach(() => {
    tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prepush-log-")));
    fs.mkdirSync(path.join(tmp, "bin"));
    fs.writeFileSync(
      path.join(tmp, "bin", "pnpm"),
      `#!/bin/sh\ncase "$*" in *skip-token*|*"ci min-push"*) exit 1 ;; esac\necho "gate: $*"\nexit 3\n`,
      { mode: 0o755 },
    );
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  /** This process's env without the logged-run marker: run inside a real push, the outer hook sets it and the hook under test would skip its log. */
  const outsideHookEnv = (): NodeJS.ProcessEnv => {
    const env = { ...process.env };
    delete env.BKIT_PRE_PUSH_LOGGED;
    return env;
  };

  const runHook = (hook: string, stdin: string) => {
    const result = spawnSync("sh", [path.join(REPO, hook)], {
      cwd: tmp,
      input: stdin,
      encoding: "utf-8",
      timeout: 10_000,
      env: { ...outsideHookEnv(), PATH: `${path.join(tmp, "bin")}:${process.env.PATH}` },
    });
    const log = path.join(tmp, "tmp", "pre-push.log");
    return {
      status: result.status,
      stderr: result.stderr,
      log: fs.existsSync(log) ? fs.readFileSync(log, "utf-8") : null,
    };
  };

  for (const hook of [".bkit/templates/.husky/pre-push", ".husky/pre-push"]) {
    it(`${hook}: failing gate → tmp/pre-push.log holds its output, exit code kept`, () => {
      const r = runHook(hook, `refs/heads/dev ${SHA} refs/heads/dev ${ZERO}\n`);
      expect(r.status).toBe(3);
      expect(r.log).toContain("gate: bkit check");
      expect(r.log).toContain("exit 3");
    });

    it(`${hook}: delete-only push → the early exit is logged, exit 0`, () => {
      const r = runHook(hook, `(delete) ${ZERO} refs/heads/a ${SHA}\n`);
      expect(r.status).toBe(0);
      expect(r.log).toContain("delete-only push");
    });

    it(`${hook}: first and last lines name the log`, () => {
      const lines = runHook(hook, `refs/heads/dev ${SHA} refs/heads/dev ${ZERO}\n`)
        .stderr.trim()
        .split("\n");
      expect(lines[0]).toBe(LOG_LINE);
      expect(lines.at(-1)).toContain(LOG_LINE);
    });

    it(`${hook}: the hook body runs once`, () => {
      const r = runHook(hook, `refs/heads/dev ${SHA} refs/heads/dev ${ZERO}\n`);
      expect(r.stderr.split("gate: bkit check").length - 1).toBe(1);
      expect(r.stderr.split(LOG_LINE).length - 1).toBe(2);
    });
  }
});

// ---------------------------------------------------------------------------
// .husky/pre-push already-tested skip — bkit's own hook only. A real repo holds commit A on
// `refs/remotes/origin/main` and `origin/dev`, commit B (same files as A) on no remote branch,
// and commit C (one more file) on no remote branch; stub `pnpm` records each gate.
// ---------------------------------------------------------------------------

describe(".husky/pre-push already-tested push (bkit repo only)", () => {
  const ZERO = "0".repeat(40);
  const REPO = process.cwd();
  let tmp: string;
  let onOrigin: string;
  let localOnly: string;
  let changed: string;

  const gitIn = (...args: string[]) =>
    spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
      cwd: tmp,
      encoding: "utf-8",
    }).stdout.trim();

  beforeEach(() => {
    tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prepush-tag-")));
    fs.mkdirSync(path.join(tmp, "bin"));
    fs.writeFileSync(
      path.join(tmp, "bin", "pnpm"),
      `#!/bin/sh\necho "$*" >> "${tmp}/pnpm.log"\nexit 1\n`,
      { mode: 0o755 },
    );
    gitIn("init", "-q", "-b", "dev");
    gitIn("commit", "-q", "--allow-empty", "-m", "a");
    onOrigin = gitIn("rev-parse", "HEAD");
    gitIn("update-ref", "refs/remotes/origin/main", onOrigin);
    gitIn("update-ref", "refs/remotes/origin/dev", onOrigin);
    gitIn("tag", "-a", "v1.0.0", "-m", "release", onOrigin);
    gitIn("commit", "-q", "--allow-empty", "-m", "b");
    localOnly = gitIn("rev-parse", "HEAD");
    fs.writeFileSync(path.join(tmp, "new.txt"), "new\n");
    gitIn("add", "new.txt");
    gitIn("commit", "-q", "-m", "c");
    changed = gitIn("rev-parse", "HEAD");
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  const runHook = (hook: string, stdin: string) => {
    const result = spawnSync("sh", [path.join(REPO, hook), "origin", "git@example:o/r.git"], {
      cwd: tmp,
      input: stdin,
      encoding: "utf-8",
      timeout: 10_000,
      env: { ...process.env, PATH: `${path.join(tmp, "bin")}:${process.env.PATH}` },
    });
    return { status: result.status, gated: fs.existsSync(path.join(tmp, "pnpm.log")) };
  };
  const tagObject = () => gitIn("rev-parse", "refs/tags/v1.0.0");

  it("annotated tag on a commit origin holds → exits 0 without running a gate", () => {
    const stdin = `refs/tags/v1.0.0 ${tagObject()} refs/tags/v1.0.0 ${ZERO}\n`;
    expect(runHook(".husky/pre-push", stdin)).toEqual({ status: 0, gated: false });
  });

  it("tag delete alongside that tag → still skipped", () => {
    const stdin =
      `refs/tags/v1.0.0 ${tagObject()} refs/tags/v1.0.0 ${ZERO}\n` +
      `(delete) ${ZERO} refs/tags/old ${onOrigin}\n`;
    expect(runHook(".husky/pre-push", stdin)).toEqual({ status: 0, gated: false });
  });

  it("tag on a commit no origin branch holds → gates run", () => {
    const r = runHook(".husky/pre-push", `refs/tags/v2 ${localOnly} refs/tags/v2 ${ZERO}\n`);
    expect(r.gated).toBe(true);
    expect(r.status).not.toBe(0);
  });

  it("tag pushed with a branch → gates run", () => {
    const stdin =
      `refs/tags/v1.0.0 ${tagObject()} refs/tags/v1.0.0 ${ZERO}\n` +
      `refs/heads/dev ${localOnly} refs/heads/dev ${onOrigin}\n`;
    const r = runHook(".husky/pre-push", stdin);
    expect(r.gated).toBe(true);
    expect(r.status).not.toBe(0);
  });

  it("release branch with the files of origin/dev → exits 0 without running a gate", () => {
    const stdin = `refs/heads/release/1.0.0 ${localOnly} refs/heads/release/1.0.0 ${ZERO}\n`;
    expect(runHook(".husky/pre-push", stdin)).toEqual({ status: 0, gated: false });
  });

  it("release branch and a tag, both already tested → still skipped", () => {
    const stdin =
      `refs/heads/release/1.0.0 ${localOnly} refs/heads/release/1.0.0 ${ZERO}\n` +
      `refs/tags/v1.0.0 ${tagObject()} refs/tags/v1.0.0 ${ZERO}\n`;
    expect(runHook(".husky/pre-push", stdin)).toEqual({ status: 0, gated: false });
  });

  it("branch with files no origin dev / main tip has → gates run", () => {
    const r = runHook(".husky/pre-push", `refs/heads/feat ${changed} refs/heads/feat ${ZERO}\n`);
    expect(r.gated).toBe(true);
    expect(r.status).not.toBe(0);
  });

  it("dev push with the files origin/dev already has → gates run", () => {
    const r = runHook(
      ".husky/pre-push",
      `refs/heads/dev ${localOnly} refs/heads/dev ${onOrigin}\n`,
    );
    expect(r.gated).toBe(true);
    expect(r.status).not.toBe(0);
  });

  it("main push with the files origin/main already has → gates run", () => {
    const r = runHook(
      ".husky/pre-push",
      `refs/heads/main ${localOnly} refs/heads/main ${onOrigin}\n`,
    );
    expect(r.gated).toBe(true);
    expect(r.status).not.toBe(0);
  });

  it("no origin dev / main ref fetched → a branch push gates", () => {
    gitIn("update-ref", "-d", "refs/remotes/origin/dev");
    gitIn("update-ref", "-d", "refs/remotes/origin/main");
    const stdin = `refs/heads/release/1.0.0 ${localOnly} refs/heads/release/1.0.0 ${ZERO}\n`;
    expect(runHook(".husky/pre-push", stdin).gated).toBe(true);
  });

  it(".bkit/templates/.husky/pre-push: the shipped hook gates a release branch push", () => {
    const stdin = `refs/heads/release/1.0.0 ${localOnly} refs/heads/release/1.0.0 ${ZERO}\n`;
    expect(runHook(".bkit/templates/.husky/pre-push", stdin).gated).toBe(true);
  });

  it(".bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push", () => {
    const stdin = `refs/tags/v1.0.0 ${tagObject()} refs/tags/v1.0.0 ${ZERO}\n`;
    expect(runHook(".bkit/templates/.husky/pre-push", stdin).gated).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// .husky/pre-push CI-suppressor guard — the skip-CI token comes from `bkit ci
// skip-token` (the built CLI), not a regex in the hook. Stub `pnpm` routes that one
// call to dist/cli.js and records every other call; stub `gh` reports PR #7 open.
// ---------------------------------------------------------------------------

describe(".husky/pre-push CI-suppressor guard", () => {
  const REPO = process.cwd();
  const SHA = "a".repeat(40);
  let tmp: string;

  const gitIn = (cwd: string, ...args: string[]) =>
    spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
      cwd,
      encoding: "utf-8",
    });

  beforeEach(() => {
    tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prepush-skip-")));
    const bin = path.join(tmp, "bin");
    fs.mkdirSync(bin);
    fs.writeFileSync(
      path.join(bin, "pnpm"),
      [
        "#!/bin/sh",
        'if [ "$*" = "-s bkit ci skip-token" ]; then',
        `  exec node ${JSON.stringify(path.join(REPO, "dist", "cli.js"))} ci skip-token`,
        "fi",
        'case "$*" in "-s bkit ci bookkeeping-push "*)',
        `  shift 2; exec node ${JSON.stringify(path.join(REPO, "dist", "cli.js"))} "$@" ;;`,
        "esac",
        'case "$*" in *"ci min-push"*) exit 1 ;; esac',
        UNWRAP_PUSH_GATE,
        `echo "$*" >> "${tmp}/pnpm.log"`,
        "exit 0",
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    fs.writeFileSync(path.join(bin, "gh"), "#!/bin/sh\necho 7\n", { mode: 0o755 });
    gitIn(tmp, "init", "-q", "-b", "feat/1-x");
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  /** Commit `files` (empty: an empty commit) under `message`, then push onto `remoteSha`. */
  const pushWithHead = (
    hook: string,
    message: string,
    files: Record<string, string> = {},
    remoteSha = "0".repeat(40),
  ) => {
    for (const [rel, body] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(tmp, rel)), { recursive: true });
      fs.writeFileSync(path.join(tmp, rel), body);
      gitIn(tmp, "add", rel);
    }
    gitIn(tmp, "commit", "-q", "--allow-empty", "-m", message);
    const result = spawnSync("sh", [path.join(REPO, hook)], {
      cwd: tmp,
      input: `refs/heads/feat/1-x ${SHA} refs/heads/feat/1-x ${remoteSha}\n`,
      encoding: "utf-8",
      timeout: 20_000,
      env: { ...process.env, PATH: `${path.join(tmp, "bin")}:${process.env.PATH}` },
    });
    const log = path.join(tmp, "pnpm.log");
    return {
      status: result.status,
      stderr: result.stderr,
      gates: fs.existsSync(log) ? fs.readFileSync(log, "utf-8") : "",
    };
  };

  for (const hook of [".bkit/templates/.husky/pre-push", ".husky/pre-push"]) {
    it(`${hook}: HEAD carrying [skip ci] with an open PR → blocked before any gate`, () => {
      const r = pushWithHead(hook, "docs(1): status bkit [skip ci]");
      expect(r.status).toBe(1);
      expect(r.stderr).toContain("PR #7 is open");
      expect(r.gates).toBe("");
    });

    it(`${hook}: the open-PR block names bkit branches push, not a raw git push`, () => {
      const r = pushWithHead(hook, "docs(1): status bkit [skip ci]");
      expect(r.status).toBe(1);
      const hint = hintLine(r.stderr);
      expect(hint).toContain("pnpm bkit branches push --mode=feature");
      expect(hint).not.toMatch(/&& git push/);
    });

    it(`${hook}: the full-page PR lookup block names bkit branches push, not a raw git push`, () => {
      fs.writeFileSync(path.join(tmp, "bin", "gh"), "#!/bin/sh\necho FULL\n", { mode: 0o755 });
      const r = pushWithHead(hook, "docs(1): status bkit [skip ci]");
      expect(r.status).toBe(1);
      expect(r.stderr).toContain("1000 open PRs share this head branch name");
      const hint = hintLine(r.stderr);
      expect(hint).toContain("pnpm bkit branches push --mode=feature");
      expect(hint).not.toMatch(/&& git push/);
    });

    it(`${hook}: HEAD without a token → the gates run`, () => {
      const r = pushWithHead(hook, "feat(1): change");
      expect(r.stderr).not.toContain("BLOCKED");
      expect(r.gates).toContain("bkit:gate:static-unit");
    });

    it(`${hook}: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run`, () => {
      // CHANGELOG.md is bookkeeping only because the repo's package.json says so.
      fs.writeFileSync(
        path.join(tmp, "package.json"),
        JSON.stringify({ bkit: { testing: { ciSkipPaths: ["CHANGELOG.md"] } } }),
      );
      gitIn(tmp, "add", "package.json");
      gitIn(tmp, "commit", "-q", "-m", "feat(1): code");
      const remote = gitIn(tmp, "rev-parse", "HEAD").stdout.trim();
      const r = pushWithHead(
        hook,
        "docs(1): ship bookkeeping bkit [skip ci]",
        { "docs/plans/202611/logs/1-x/ship-summary.md": "s\n", "CHANGELOG.md": "- x\n" },
        remote,
      );
      expect(r.stderr).not.toContain("BLOCKED");
      expect(r.stderr).toContain("is bookkeeping");
      expect(r.gates).toContain("bkit:gate:static-unit");
    });

    it(`${hook}: [skip ci] head that also changes code, open PR → blocked before any gate`, () => {
      gitIn(tmp, "commit", "-q", "--allow-empty", "-m", "feat(1): code");
      const remote = gitIn(tmp, "rev-parse", "HEAD").stdout.trim();
      const r = pushWithHead(
        hook,
        "docs(1): ship bookkeeping bkit [skip ci]",
        { "docs/architecture.md": "a\n", "src/a.ts": "export {};\n" },
        remote,
      );
      expect(r.status).toBe(1);
      expect(r.stderr).toContain("PR #7 is open");
      expect(r.gates).toBe("");
    });

    it(`${hook}: no integration gate declared → the unit gate runs`, () => {
      fs.writeFileSync(path.join(tmp, "package.json"), JSON.stringify({ scripts: {} }));
      const gates = pushWithHead(hook, "feat(1): change").gates.split("\n");
      expect(gates).toContain("bkit:gate:static-unit");
      expect(gates).not.toContain("bkit:gate:static-unit-integration");
    });

    it(`${hook}: integration gate declared → it runs in place of the unit gate`, () => {
      const scripts = {
        "bkit:gate:static-unit-integration": "pnpm bkit:gate:static-unit && pnpm test:integration",
      };
      fs.writeFileSync(path.join(tmp, "package.json"), JSON.stringify({ scripts }, null, 2));
      const gates = pushWithHead(hook, "feat(1): change").gates.split("\n");
      expect(gates).toContain("bkit:gate:static-unit-integration");
      expect(gates).not.toContain("bkit:gate:static-unit");
    });
  }
});

// ---------------------------------------------------------------------------
// .husky/pre-push tmp/ prune — the hook runs scripts/cleanup/bkit-tmp-prune.mjs when the
// copy exists, before any gate, and a failing prune never blocks the push.
// ---------------------------------------------------------------------------

describe(".husky/pre-push tmp/ prune", () => {
  const REPO = process.cwd();
  const SHA = "a".repeat(40);
  const UPDATE = `refs/heads/dev ${SHA} refs/heads/dev ${"0".repeat(40)}\n`;
  let tmp: string;

  beforeEach(() => {
    tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prepush-prune-")));
    fs.mkdirSync(path.join(tmp, "bin"));
    fs.writeFileSync(
      path.join(tmp, "bin", "pnpm"),
      `#!/bin/sh\ncase "$*" in *skip-token*|*"ci min-push"*) exit 1 ;; esac\necho "$*" >> "${tmp}/pnpm.log"\nexit 0\n`,
      { mode: 0o755 },
    );
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  const oldFile = (rel: string) => {
    const abs = path.join(tmp, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, "x");
    const t = Date.now() / 1000 - 30 * 24 * 60 * 60;
    fs.utimesSync(abs, t, t);
    return abs;
  };

  const adopt = (script: string) => {
    fs.mkdirSync(path.join(tmp, "scripts", "cleanup"), { recursive: true });
    fs.writeFileSync(path.join(tmp, "scripts", "cleanup", "bkit-tmp-prune.mjs"), script);
  };

  const runHook = (hook: string) => {
    const result = spawnSync("sh", [path.join(REPO, hook)], {
      cwd: tmp,
      input: UPDATE,
      encoding: "utf-8",
      timeout: 20_000,
      env: { ...process.env, PATH: `${path.join(tmp, "bin")}:${process.env.PATH}` },
    });
    const log = path.join(tmp, "pnpm.log");
    return {
      status: result.status,
      stderr: result.stderr,
      gates: fs.existsSync(log) ? fs.readFileSync(log, "utf-8") : "",
    };
  };

  for (const hook of [".bkit/templates/.husky/pre-push", ".husky/pre-push"]) {
    it(`${hook}: adopted script → old tmp/ files go, then the gates run`, () => {
      adopt(
        fs.readFileSync(
          path.join(REPO, ".bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs"),
          "utf-8",
        ),
      );
      const old = oldFile("tmp/old.log");
      const r = runHook(hook);
      expect(r.status).toBe(0);
      expect(fs.existsSync(old)).toBe(false);
      expect(r.gates).toContain("bkit:gate:static-unit");
    });

    it(`${hook}: no adopted script → tmp/ untouched, gates still run`, () => {
      const old = oldFile("tmp/old.log");
      const r = runHook(hook);
      expect(r.status).toBe(0);
      expect(fs.existsSync(old)).toBe(true);
      expect(r.gates).toContain("bkit:gate:static-unit");
    });

    it(`${hook}: failing prune → warns, push not blocked`, () => {
      adopt("process.exit(1);\n");
      const r = runHook(hook);
      expect(r.status).toBe(0);
      expect(r.stderr).toContain("tmp/ prune failed; push continues");
      expect(r.gates).toContain("bkit:gate:static-unit");
    });
  }
});

// ---------------------------------------------------------------------------
// .husky/pre-push disk prune — `bkit disk prune --mode=max --auto` is the hook's last
// call, made only once every gate passed, and its failure never blocks the push.
// ---------------------------------------------------------------------------

describe(".husky/pre-push disk prune", () => {
  const REPO = process.cwd();
  const UPDATE = `refs/heads/dev ${"a".repeat(40)} refs/heads/dev ${"0".repeat(40)}\n`;
  const PRUNE = "-s bkit disk prune --mode=max --auto";
  let tmp: string;

  beforeEach(() => {
    tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prepush-disk-")));
    fs.mkdirSync(path.join(tmp, "bin"));
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  /** Run `hook` with a stub pnpm that logs each call and fails the calls matching `fail`. */
  const runHook = (hook: string, fail: string) => {
    fs.writeFileSync(
      path.join(tmp, "bin", "pnpm"),
      `#!/bin/sh\ncase "$*" in *"ci min-push"*) exit 1 ;; esac\n${UNWRAP_PUSH_GATE}\necho "$*" >> "${tmp}/pnpm.log"\ncase "$*" in ${fail}) exit 1 ;; esac\nexit 0\n`,
      { mode: 0o755 },
    );
    const result = spawnSync("sh", [path.join(REPO, hook)], {
      cwd: tmp,
      input: UPDATE,
      encoding: "utf-8",
      timeout: 20_000,
      env: { ...process.env, PATH: `${path.join(tmp, "bin")}:${process.env.PATH}` },
    });
    const log = path.join(tmp, "pnpm.log");
    const calls = fs.existsSync(log) ? fs.readFileSync(log, "utf-8").trim().split("\n") : [];
    return { status: result.status, stderr: result.stderr, calls };
  };

  for (const hook of [".bkit/templates/.husky/pre-push", ".husky/pre-push"]) {
    it(`${hook}: every gate passes → the disk prune is the last call`, () => {
      const r = runHook(hook, "*skip-token*");
      expect(r.status).toBe(0);
      expect(r.calls).toContain("bkit check");
      expect(r.calls.at(-1)).toBe(PRUNE);
    });

    it(`${hook}: a gate fails → no disk prune`, () => {
      const r = runHook(hook, "*skip-token*|bkit:gate:static-unit");
      expect(r.status).not.toBe(0);
      expect(r.calls).not.toContain(PRUNE);
    });

    it(`${hook}: the disk prune fails → warns, push not blocked`, () => {
      const r = runHook(hook, "*skip-token*|*disk*");
      expect(r.status).toBe(0);
      expect(r.stderr).toContain("disk prune failed; push continues");
    });
  }
});

// ---------------------------------------------------------------------------
// .husky/pre-push template fast checks — `bkit check` and the capability register run BEFORE
// the gates, so a stale register or drifted install stops the push in seconds. Stub
// `scripts/graphify/bkit-graph-pre-push.sh` logs its env and exits as asked.
// ---------------------------------------------------------------------------

describe(".husky/pre-push template fast checks", () => {
  const REPO = process.cwd();
  const HOOK = ".bkit/templates/.husky/pre-push";
  const SHA = "c".repeat(40);
  const UPDATE = `refs/heads/dev ${SHA} refs/heads/dev ${"0".repeat(40)}\n`;
  let tmp: string;

  beforeEach(() => {
    tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prepush-fast-")));
    fs.mkdirSync(path.join(tmp, "bin"));
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  /** Run the template; `register` = the stub register script's exit, or null for no script. */
  const runHook = (register: number | null, fail = "*skip-token*") => {
    fs.writeFileSync(
      path.join(tmp, "bin", "pnpm"),
      `#!/bin/sh\ncase "$*" in *"ci min-push"*) exit 1 ;; esac\n${UNWRAP_PUSH_GATE}\necho "$*" >> "${tmp}/calls.log"\ncase "$*" in ${fail}) exit 1 ;; esac\nexit 0\n`,
      { mode: 0o755 },
    );
    if (register !== null) {
      fs.mkdirSync(path.join(tmp, "scripts", "graphify"), { recursive: true });
      fs.writeFileSync(
        path.join(tmp, "scripts", "graphify", "bkit-graph-pre-push.sh"),
        `echo "register $PUSH_DEV_SHA $IS_REVERT" >> "${tmp}/calls.log"\n` +
          `echo "register-vars \${BRANCH+set} \${PUSH_BRANCH_SHA+set}" >> "${tmp}/calls.log"\n` +
          `exit ${register}\n`,
      );
    }
    const result = spawnSync("sh", [path.join(REPO, HOOK)], {
      cwd: tmp,
      input: UPDATE,
      encoding: "utf-8",
      timeout: 20_000,
      env: { ...process.env, PATH: `${path.join(tmp, "bin")}:${process.env.PATH}` },
    });
    const log = path.join(tmp, "calls.log");
    const calls = fs.existsSync(log) ? fs.readFileSync(log, "utf-8").trim().split("\n") : [];
    return { status: result.status, calls };
  };
  const gateAt = (calls: string[]) => calls.findIndex((c) => c.startsWith("bkit:gate"));

  it("the register runs before any gate, with the pushed dev commit", () => {
    const r = runHook(0);
    expect(r.status).toBe(0);
    const at = r.calls.indexOf(`register ${SHA} 0`);
    expect(at).toBeGreaterThanOrEqual(0);
    expect(gateAt(r.calls)).toBeGreaterThan(at);
    // The open-PR gate reads the checked-out branch and the commit pushed to it.
    expect(r.calls).toContain("register-vars set set");
  });

  it("a stale register stops the push before any gate runs", () => {
    const r = runHook(1);
    expect(r.status).not.toBe(0);
    expect(r.calls).toContain(`register ${SHA} 0`);
    expect(gateAt(r.calls)).toBe(-1);
  });

  it("bkit check fails → the push stops before any gate runs", () => {
    const r = runHook(0, '*skip-token*|"bkit check"');
    expect(r.status).not.toBe(0);
    expect(gateAt(r.calls)).toBe(-1);
  });

  it("the dependency audit runs before any gate, when its script is present", () => {
    fs.mkdirSync(path.join(tmp, "scripts", "ci"), { recursive: true });
    fs.writeFileSync(
      path.join(tmp, "scripts", "ci", "bkit-check-dependency-audit.mjs"),
      `import { appendFileSync } from "node:fs";\nappendFileSync(${JSON.stringify(path.join(tmp, "calls.log"))}, "audit\\n");\n`,
    );
    const r = runHook(0);
    expect(r.status).toBe(0);
    const at = r.calls.indexOf("audit");
    expect(at).toBeGreaterThanOrEqual(0);
    expect(gateAt(r.calls)).toBeGreaterThan(at);
  });

  it("no dependency-audit script → skipped, the gates still run", () => {
    const r = runHook(0);
    expect(r.calls).not.toContain("audit");
    expect(gateAt(r.calls)).toBeGreaterThanOrEqual(0);
  });

  it("no register script → skipped, the gates still run", () => {
    const r = runHook(null);
    expect(r.status).toBe(0);
    expect(r.calls.some((c) => c.startsWith("register"))).toBe(false);
    expect(gateAt(r.calls)).toBeGreaterThanOrEqual(0);
  });
});

// ---------------------------------------------------------------------------
// .husky/pre-push slop base — on a dev push the hook asks scripts/ci/lanes/
// bkit-resolve-push-base.mjs (local mode) for CI's base and hands it to the gates as
// SLOP_BASE_REF. Stub resolver logs its argv and answers a fixed base + source; stub `pnpm`
// logs each gate with the SLOP_BASE_REF it sees.
// ---------------------------------------------------------------------------

describe(".husky/pre-push slop base", () => {
  const REPO = process.cwd();
  const SHA = "c".repeat(40);
  const BASE = "a".repeat(40);
  const ORIGIN = "d".repeat(40);
  const devPush = `refs/heads/dev ${SHA} refs/heads/dev ${"0".repeat(40)}\n`;
  const featurePush = `refs/heads/feat/1-x ${SHA} refs/heads/feat/1-x ${"0".repeat(40)}\n`;
  let tmp: string;

  beforeEach(() => {
    tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prepush-slopbase-")));
    fs.mkdirSync(path.join(tmp, "bin"));
    fs.writeFileSync(
      path.join(tmp, "bin", "pnpm"),
      [
        "#!/bin/sh",
        'case "$*" in *"ci min-push"*|*"ci skip-token"*) exit 1 ;; esac',
        UNWRAP_PUSH_GATE,
        `echo "$* SLOP_BASE_REF=\${SLOP_BASE_REF:-}" >> "${tmp}/calls.log"`,
        "exit 0",
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: tmp });
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  const adoptResolver = (base: string, source: string) => {
    fs.mkdirSync(path.join(tmp, "scripts", "ci", "lanes"), { recursive: true });
    fs.writeFileSync(
      path.join(tmp, "scripts", "ci", "lanes", "bkit-resolve-push-base.mjs"),
      [
        'import fs from "node:fs";',
        `fs.appendFileSync(${JSON.stringify(`${tmp}/calls.log`)}, \`resolver \${process.argv.slice(2).join(" ")}\\n\`);`,
        `if (process.env.SOURCE_FILE) fs.writeFileSync(process.env.SOURCE_FILE, ${JSON.stringify(`${source}\n`)});`,
        `process.stdout.write(${JSON.stringify(`${base}\n`)});`,
        "",
      ].join("\n"),
    );
  };

  const runHook = (hook: string, stdin: string) => {
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      PATH: `${path.join(tmp, "bin")}:${process.env.PATH}`,
    };
    delete env.SLOP_BASE_REF;
    const result = spawnSync("sh", [path.join(REPO, hook)], {
      cwd: tmp,
      input: stdin,
      encoding: "utf-8",
      timeout: 20_000,
      env,
    });
    const log = path.join(tmp, "calls.log");
    const calls = fs.existsSync(log) ? fs.readFileSync(log, "utf-8").trim().split("\n") : [];
    const gate = calls.find((c) => c.startsWith("bkit:gate")) ?? "";
    return { status: result.status, stderr: result.stderr, calls, gate };
  };

  for (const hook of [".bkit/templates/.husky/pre-push", ".husky/pre-push"]) {
    it(`${hook}: dev push → resolver in local mode on the pushed commit; the gate gets its base`, () => {
      adoptResolver(BASE, "last-green-run");
      const r = runHook(hook, devPush);
      expect(r.status).toBe(0);
      const at = r.calls.indexOf(`resolver --local --branch=dev --head=${SHA}`);
      expect(at).toBeGreaterThanOrEqual(0);
      expect(r.calls.findIndex((c) => c.startsWith("bkit:gate"))).toBeGreaterThan(at);
      expect(r.gate).toMatch(/^bkit:gate:static-unit /);
      expect(r.gate).toContain(`SLOP_BASE_REF=${BASE}`);
      expect(r.stderr).toContain(`slop base: ${BASE} (last-green-run)`);
    });

    it(`${hook}: non-dev push → no resolver call, the gate keeps the default base`, () => {
      adoptResolver(BASE, "last-green-run");
      const r = runHook(hook, featurePush);
      expect(r.status).toBe(0);
      expect(r.calls.some((c) => c.startsWith("resolver"))).toBe(false);
      expect(r.gate).toMatch(/SLOP_BASE_REF=$/);
    });

    it(`${hook}: failed run lookup → loud warning, origin/dev as the base, push goes on`, () => {
      adoptResolver(ORIGIN, "origin/dev (run lookup failed)");
      const r = runHook(hook, devPush);
      expect(r.status).toBe(0);
      expect(r.stderr).toContain("WARNING: could not read CI's last green run on dev");
      expect(r.gate).toContain(`SLOP_BASE_REF=${ORIGIN}`);
    });

    it(`${hook}: no resolver adopted → the gate keeps the default base`, () => {
      const r = runHook(hook, devPush);
      expect(r.status).toBe(0);
      expect(r.gate).toMatch(/^bkit:gate:static-unit .*SLOP_BASE_REF=$/);
    });
  }
});

// ---------------------------------------------------------------------------
// graphify register gate — shipped snippet run for real. Stub
// `scripts/graphify/bkit-graphify.sh` logs its args and fails `check-at` on request; stub
// `graphify` on PATH = installed. PATH cut to system dirs so a real graphify cannot answer.
// ---------------------------------------------------------------------------

describe("graphify register pre-push gate", () => {
  const REPO = process.cwd();
  const SNIPPET = ".bkit/templates/scripts/graphify/bkit-graph-pre-push.sh";
  const SHA = "b".repeat(40);
  let tmp: string;

  beforeEach(() => {
    tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prepush-graph-")));
    fs.mkdirSync(path.join(tmp, "bin"));
    fs.mkdirSync(path.join(tmp, "docs"));
    fs.writeFileSync(path.join(tmp, "docs", "capabilities.md"), "# Capabilities\n");
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  /** Adopt a stub wrapper; `check-at` exits `checkStatus`, `spec` prints a pin. */
  const adopt = (checkStatus: number) => {
    fs.mkdirSync(path.join(tmp, "scripts", "graphify"), { recursive: true });
    fs.writeFileSync(
      path.join(tmp, "scripts", "graphify", "bkit-graphify.sh"),
      `echo "$*" >> "${tmp}/graph.log"\n` +
        `[ "$1" = spec ] && { echo 'graphifyy[sql]==9.9.9'; exit 0; }\n` +
        `exit ${checkStatus}\n`,
    );
  };
  const installGraphify = () =>
    fs.writeFileSync(path.join(tmp, "bin", "graphify"), "#!/bin/sh\nexit 0\n", { mode: 0o755 });

  const run = (env: Record<string, string>) => {
    const result = spawnSync("sh", [path.join(REPO, SNIPPET)], {
      cwd: tmp,
      encoding: "utf-8",
      timeout: 10_000,
      env: { PATH: `${path.join(tmp, "bin")}:/usr/bin:/bin`, HOME: tmp, ...env },
    });
    const log = path.join(tmp, "graph.log");
    return {
      status: result.status,
      stderr: result.stderr,
      calls: fs.existsSync(log) ? fs.readFileSync(log, "utf-8") : "",
    };
  };

  it("push to dev, register stale → blocked, check-at ran on the pushed commit", () => {
    adopt(1);
    installGraphify();
    const r = run({ PUSH_DEV_SHA: SHA });
    expect(r.status).toBe(1);
    expect(r.calls).toContain(`check-at ${SHA}`);
    expect(r.stderr).toContain(
      "BLOCKED: docs/capabilities.md is not what the pushed commit builds",
    );
  });

  it("push to dev, register current → push goes on", () => {
    adopt(0);
    installGraphify();
    const r = run({ PUSH_DEV_SHA: SHA });
    expect(r.status).toBe(0);
    expect(r.calls).toContain(`check-at ${SHA}`);
  });

  it("push to dev, graphify not installed → loud NOT-checked warning, push goes on", () => {
    adopt(1);
    const r = run({ PUSH_DEV_SHA: SHA });
    expect(r.status).toBe(0);
    expect(r.calls).not.toContain("check-at");
    expect(r.stderr).toContain("docs/capabilities.md was NOT checked");
    expect(r.stderr).toContain("uv tool install 'graphifyy[sql]==9.9.9'");
  });

  it("push to another branch → no check, push goes on", () => {
    adopt(1);
    installGraphify();
    const r = run({ PUSH_DEV_SHA: "" });
    expect(r.status).toBe(0);
    expect(r.calls).toBe("");
  });

  it("revert push to dev → no check, push goes on", () => {
    adopt(1);
    installGraphify();
    const r = run({ PUSH_DEV_SHA: SHA, IS_REVERT: "1" });
    expect(r.status).toBe(0);
    expect(r.calls).toBe("");
  });

  it("graphify not adopted → nothing runs", () => {
    installGraphify();
    const r = run({ PUSH_DEV_SHA: SHA });
    expect(r.status).toBe(0);
    expect(r.stderr).toBe("");
  });

  // A branch with an open PR into dev: CI's Check Capability Register fails the PR, so the
  // push is gated as a push to dev is. Stub gh logs its args and prints `pr` for `pr list`.
  const installGh = (pr: string) =>
    fs.writeFileSync(
      path.join(tmp, "bin", "gh"),
      `#!/bin/sh\necho "$*" >> "${tmp}/gh.log"\necho "${pr}"\n`,
      { mode: 0o755 },
    );
  const ghCalls = () => {
    const log = path.join(tmp, "gh.log");
    return fs.existsSync(log) ? fs.readFileSync(log, "utf-8") : "";
  };
  const BRANCH_SHA = "c".repeat(40);
  const branchPush = { PUSH_DEV_SHA: "", BRANCH: "feat/1-x", PUSH_BRANCH_SHA: BRANCH_SHA };
  /** A PATH with no gh on it: the stubs, then only the system tools the snippet calls,
   * linked from `/usr/bin` / `/bin`. GitHub runners ship gh at `/usr/bin/gh`. */
  const pathWithoutGh = () => {
    const dir = path.join(tmp, "sysbin");
    fs.mkdirSync(dir);
    for (const tool of ["sh", "bash", "git", "env", "sed", "head", "tr", "wc"]) {
      const found = ["/usr/bin", "/bin"]
        .map((d) => path.join(d, tool))
        .find((p) => fs.existsSync(p));
      if (found === undefined) throw new Error(`${tool} is in neither /usr/bin nor /bin`);
      fs.symlinkSync(found, path.join(dir, tool));
    }
    return `${path.join(tmp, "bin")}:${dir}`;
  };

  it("branch with an open PR into dev, register stale → blocked, check-at on the pushed commit", () => {
    adopt(1);
    installGraphify();
    installGh("7");
    const r = run(branchPush);
    expect(r.status).toBe(1);
    expect(ghCalls()).toContain("pr list --head feat/1-x --base dev --state open");
    expect(r.calls).toContain(`check-at ${BRANCH_SHA}`);
    expect(r.stderr).toContain(
      "BLOCKED: docs/capabilities.md is not what the pushed commit builds",
    );
    expect(r.stderr).toContain("CI fails PR #7 into dev on it");
  });

  it("branch with an open PR into dev, register current → push goes on", () => {
    adopt(0);
    installGraphify();
    installGh("7");
    const r = run(branchPush);
    expect(r.status).toBe(0);
    expect(r.calls).toContain(`check-at ${BRANCH_SHA}`);
  });

  it("branch with no open PR → no check, push goes on", () => {
    adopt(1);
    installGraphify();
    installGh("");
    const r = run(branchPush);
    expect(r.status).toBe(0);
    expect(ghCalls()).toContain("pr list");
    expect(r.calls).toBe("");
  });

  it("branch push, gh not installed → loud NOT-checked warning, push goes on", () => {
    adopt(1);
    installGraphify();
    const r = run({ ...branchPush, PATH: pathWithoutGh() });
    expect(r.status).toBe(0);
    expect(r.calls).toBe("");
    expect(r.stderr).toContain("docs/capabilities.md was NOT checked — gh is not installed");
  });

  it("branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on", () => {
    adopt(1);
    installGraphify();
    fs.writeFileSync(
      path.join(tmp, "bin", "gh"),
      `#!/bin/sh\necho "$*" >> "${tmp}/gh.log"\necho "gh: not logged in" >&2\nexit 4\n`,
      { mode: 0o755 },
    );
    const r = run(branchPush);
    expect(r.status).toBe(0);
    expect(ghCalls()).toContain("pr list");
    expect(r.calls).toBe("");
    expect(r.stderr).toContain("docs/capabilities.md was NOT checked — gh pr list failed");
    expect(r.stderr).toContain("whether 'feat/1-x' has an open PR is unknown");
  });

  it("branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR", () => {
    adopt(1);
    installGh("7");
    const r = run(branchPush);
    expect(r.status).toBe(0);
    expect(r.calls).not.toContain("check-at");
    expect(r.stderr).toContain("docs/capabilities.md was NOT checked — graphify is not installed");
    expect(r.stderr).toContain("checks it for PR #7 into dev");
  });

  it("a push that does not update the checked-out branch → no PR lookup, no check", () => {
    adopt(1);
    installGraphify();
    installGh("7");
    const r = run({ ...branchPush, PUSH_BRANCH_SHA: "" });
    expect(r.status).toBe(0);
    expect(ghCalls()).toBe("");
    expect(r.calls).toBe("");
  });

  it("revert push of a branch with an open PR → no check", () => {
    adopt(1);
    installGraphify();
    installGh("7");
    const r = run({ ...branchPush, IS_REVERT: "1" });
    expect(r.status).toBe(0);
    expect(r.calls).toBe("");
  });

  it("an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in", () => {
    adopt(1);
    installGraphify();
    installGh("7");
    const git = (...a: string[]) =>
      spawnSync("git", a, { cwd: tmp, encoding: "utf-8" }).stdout.trim();
    git("init", "-q", "-b", "feat/1-x");
    git("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "x");
    const r = run({ PUSH_DEV_SHA: "" });
    expect(r.status).toBe(1);
    expect(ghCalls()).toContain("pr list --head feat/1-x");
    expect(r.calls).toContain(`check-at ${git("rev-parse", "HEAD")}`);
  });

  // bkit's own hook carries the snippet: git's stdin ref reaches it as PUSH_DEV_SHA only for
  // a push to dev. Stub pnpm passes every gate, reports no skip-CI token.
  const runRepoHook = (stdin: string) => {
    fs.writeFileSync(
      path.join(tmp, "bin", "pnpm"),
      `#!/bin/sh\ncase "$*" in *skip-token*|*"ci min-push"*) exit 1 ;; esac\nexit 0\n`,
      { mode: 0o755 },
    );
    return spawnSync("sh", [path.join(REPO, ".husky/pre-push")], {
      cwd: tmp,
      input: stdin,
      encoding: "utf-8",
      timeout: 20_000,
      env: { PATH: `${path.join(tmp, "bin")}:/usr/bin:/bin`, HOME: tmp },
    });
  };

  it(".husky/pre-push: push to dev → the register gate checks the pushed commit and blocks", () => {
    adopt(1);
    installGraphify();
    const r = runRepoHook(`refs/heads/dev ${SHA} refs/heads/dev ${"0".repeat(40)}\n`);
    expect(r.status).toBe(1);
    expect(fs.readFileSync(path.join(tmp, "graph.log"), "utf-8")).toContain(`check-at ${SHA}`);
  });

  it(".husky/pre-push: push to a feature branch → the register gate does not run", () => {
    adopt(1);
    installGraphify();
    const r = runRepoHook(`refs/heads/x ${SHA} refs/heads/feature ${"0".repeat(40)}\n`);
    expect(r.status).toBe(0);
    expect(fs.existsSync(path.join(tmp, "graph.log"))).toBe(false);
  });

  it(".husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit", () => {
    adopt(1);
    installGraphify();
    installGh("7");
    // An unborn branch has no name for `git rev-parse --abbrev-ref HEAD` → commit once.
    spawnSync("git", ["init", "-q", "-b", "feature"], { cwd: tmp });
    spawnSync(
      "git",
      ["-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "x"],
      { cwd: tmp },
    );
    const r = runRepoHook(`refs/heads/feature ${SHA} refs/heads/feature ${"0".repeat(40)}\n`);
    expect(r.status).toBe(1);
    expect(fs.readFileSync(path.join(tmp, "graph.log"), "utf-8")).toContain(`check-at ${SHA}`);
  });
});

// ---------------------------------------------------------------------------
// .husky/pre-push min push — a real repo whose first commit is `origin/dev`. Stub
// `pnpm` routes `-s bkit ci …` to the built CLI and records every other call; stub `gh`
// reports no open PR.
// ---------------------------------------------------------------------------

describe(".husky/pre-push min push", () => {
  const REPO = process.cwd();
  const ZERO = "0".repeat(40);
  let tmp: string;

  const gitIn = (...args: string[]) =>
    spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
      cwd: tmp,
      encoding: "utf-8",
    }).stdout.trim();

  /** Write `files`, commit them with `message`, return the commit. */
  const commitFiles = (files: Record<string, string>, message: string) => {
    for (const [rel, body] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(tmp, rel)), { recursive: true });
      fs.writeFileSync(path.join(tmp, rel), body);
    }
    gitIn("add", "-A");
    gitIn("commit", "-q", "--allow-empty", "-m", message);
    return gitIn("rev-parse", "HEAD");
  };

  beforeEach(() => {
    tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prepush-book-")));
    const bin = path.join(tmp, "bin");
    fs.mkdirSync(bin);
    fs.writeFileSync(
      path.join(bin, "pnpm"),
      [
        "#!/bin/sh",
        'if [ "$1" = "-s" ] && [ "$2" = "bkit" ] && [ "$3" = "ci" ]; then',
        "  shift 2",
        `  exec node ${JSON.stringify(path.join(REPO, "dist", "cli.js"))} "$@"`,
        "fi",
        `echo "$*" >> "${tmp}/pnpm.log"`,
        "exit 0",
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    fs.writeFileSync(path.join(bin, "gh"), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
    gitIn("init", "-q", "-b", "feat/1-x");
    gitIn(
      "update-ref",
      "refs/remotes/origin/dev",
      commitFiles(
        {
          "src/a.ts": "a\n",
          ".gitignore": "bin/\ntmp/\npnpm.log\n",
          "package.json": JSON.stringify({
            scripts: {
              "bkit:gate:static-unit": "echo full",
              "bkit:gate:min": "echo minimum",
            },
          }),
        },
        "base",
      ),
    );
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  const push = (
    hook: string,
    sha: string,
    remoteRef = "refs/heads/feat/1-x",
    remoteSha = ZERO,
    extraRefs = "",
  ) => {
    fs.writeFileSync(path.join(tmp, "pnpm.log"), "");
    const result = spawnSync("sh", [path.join(REPO, hook)], {
      cwd: tmp,
      input: `refs/heads/feat/1-x ${sha} ${remoteRef} ${remoteSha}\n${extraRefs}`,
      encoding: "utf-8",
      timeout: 30_000,
      env: { ...process.env, PATH: `${path.join(tmp, "bin")}:${process.env.PATH}` },
    });
    const log = path.join(tmp, "pnpm.log");
    const calls = fs.existsSync(log)
      ? fs.readFileSync(log, "utf-8").trim().split("\n").filter(Boolean)
      : [];
    return { status: result.status, stderr: result.stderr, calls };
  };

  const PLAN = {
    "docs/plans/202610/logs/1-x/status.jsonl": "{}\n",
    "docs/decisions.jsonl": "{}\n",
  };

  for (const hook of [".bkit/templates/.husky/pre-push", ".husky/pre-push"]) {
    it(`${hook}: checked code followed by bookkeeping runs only the minimum gate`, () => {
      const code = commitFiles({ "src/a.ts": "b\n" }, "feat(1): code");
      expect(push(hook, code).calls).toContain("bkit:gate:static-unit");
      const book = commitFiles(PLAN, "docs(1): summary");
      const r = push(hook, book, "refs/heads/feat/1-x", code);
      expect(r.status).toBe(0);
      expect(r.calls).toContain("bkit:gate:min");
      expect(r.calls).not.toContain("bkit:gate:static-unit");
    });

    it(`${hook}: a checked empty trigger uses minimum validation`, () => {
      const code = commitFiles({ "src/a.ts": "b\n" }, "feat(1): code");
      expect(push(hook, code).status).toBe(0);
      const trigger = commitFiles({}, "chore(1): trigger CI");
      const r = push(hook, trigger, "refs/heads/feat/1-x", code);
      expect(r.status).toBe(0);
      expect(r.calls).toContain("bkit:gate:min");
      expect(r.calls).not.toContain("bkit:gate:static-unit");
    });

    it(`${hook}: a remote code head without checked evidence still runs the full gate`, () => {
      const code = commitFiles({ "src/a.ts": "b\n" }, "feat(1): code");
      const book = commitFiles(PLAN, "docs(1): summary");
      const r = push(hook, book, "refs/heads/feat/1-x", code);
      expect(r.status).toBe(0);
      expect(r.calls).toContain("bkit:gate:static-unit");
      expect(r.calls).not.toContain("bkit:gate:min");
    });

    it(`${hook}: code on another outgoing ref prevents a bookkeeping shortcut`, () => {
      const code = commitFiles({ "src/a.ts": "b\n" }, "feat(1): code");
      expect(push(hook, code).status).toBe(0);
      const book = commitFiles(PLAN, "docs(1): summary");
      const changed = commitFiles({ "src/a.ts": "c\n" }, "feat(2): code");
      const r = push(
        hook,
        book,
        "refs/heads/feat/1-x",
        code,
        `refs/heads/other ${changed} refs/heads/other ${code}\n`,
      );
      expect(r.status).toBe(0);
      expect(r.calls).toContain("bkit:gate:static-unit");
      expect(r.calls).not.toContain("bkit:gate:min");
    });

    it(`${hook}: plan logs and ledgers only → bkit:gate:min, not the full gate`, () => {
      const r = push(hook, commitFiles(PLAN, "docs(1): plan bkit [skip ci]"));
      expect(r.status).toBe(0);
      expect(r.stderr).toContain("min push");
      expect(r.calls).toContain("bkit:gate:min");
      expect(r.calls).not.toContain("bkit:gate:static-unit");
      expect(r.calls).toContain("bkit check");
    });

    it(`${hook}: a code file in the push → the full gate`, () => {
      commitFiles({ "src/a.ts": "b\n" }, "feat(1): a");
      const r = push(hook, commitFiles(PLAN, "docs(1): status bkit [skip ci]"));
      expect(r.status).toBe(0);
      expect(r.calls).toContain("bkit:gate:static-unit");
      expect(r.calls).not.toContain("bkit:gate:min");
    });

    it(`${hook}: code to dev under a [skip ci] head → blocked before any gate`, () => {
      commitFiles({ "src/a.ts": "b\n" }, "feat(1): a");
      const head = commitFiles(PLAN, "docs(1): status bkit [skip ci]");
      const r = push(hook, head, "refs/heads/dev");
      expect(r.status).toBe(1);
      expect(r.stderr).toContain(`BLOCKED: ${head} carries a CI-suppressing token`);
      expect(r.calls).toEqual([]);
    });

    it(`${hook}: the dev-push block names bkit branches push, not a raw git push`, () => {
      commitFiles({ "src/a.ts": "b\n" }, "feat(1): a");
      const head = commitFiles(PLAN, "docs(1): status bkit [skip ci]");
      const r = push(hook, head, "refs/heads/dev");
      expect(r.status).toBe(1);
      const hint = hintLine(r.stderr);
      expect(hint).toContain("pnpm bkit branches push --mode=feature");
      expect(hint).not.toMatch(/&& git push/);
    });

    it(`${hook}: min push to dev under a [skip ci] head → allowed, light gate`, () => {
      const r = push(hook, commitFiles(PLAN, "docs(1): plan bkit [skip ci]"), "refs/heads/dev");
      expect(r.status).toBe(0);
      expect(r.calls).toContain("bkit:gate:min");
    });

    it(`${hook}: audit report to dev under a [skip ci] head → allowed, light gate`, () => {
      const head = commitFiles(
        { "docs/audits/202611/security.md": "# Report\n" },
        "docs(1): audit report bkit [skip ci]",
      );
      const r = push(hook, head, "refs/heads/dev");
      expect(r.status).toBe(0);
      expect(r.stderr).not.toContain("CI-suppressing token");
      expect(r.stderr).not.toContain("BLOCKED");
      expect(r.calls).toContain("bkit:gate:min");
      expect(r.calls).not.toContain("bkit:gate:static-unit");
    });

    it(`${hook}: audit-template project section to dev under a [skip ci] head → allowed, light gate`, () => {
      const template = (project: string) =>
        `<!-- bkit:start -->\n<!-- managed-version: 1 -->\nblock\n<!-- bkit:end -->\n\n## Project Instructions\n${project}\n`;
      const file = "docs/templates/bkit-audit-x.md";
      const remote = commitFiles({ [file]: template("old") }, "docs(1): add template");
      gitIn("update-ref", "refs/remotes/origin/dev", remote);
      const head = commitFiles(
        { [file]: template("new project text") },
        "docs(1): audit project section bkit [skip ci]",
      );
      const r = push(hook, head, "refs/heads/dev", remote);
      expect(r.status).toBe(0);
      expect(r.stderr).not.toContain("CI-suppressing token");
      expect(r.stderr).not.toContain("BLOCKED");
      expect(r.calls).toContain("bkit:gate:min");
      expect(r.calls).not.toContain("bkit:gate:static-unit");
    });

    /** `origin/main` at the base commit `origin/dev` holds. */
    const mainAtBase = () =>
      gitIn(
        "update-ref",
        "refs/remotes/origin/main",
        gitIn("rev-parse", "refs/remotes/origin/dev"),
      );
    const TEMPLATE_FILE = "docs/templates/bkit-audit-x.md";
    const template = (project: string) =>
      `<!-- bkit:start -->\n<!-- managed-version: 1 -->\nblock\n<!-- bkit:end -->\n\n## Project Instructions\n${project}\n`;

    it(`${hook}: audit report to main under a [skip ci] head → blocked before any gate`, () => {
      mainAtBase();
      const head = commitFiles(
        { "docs/audits/202611/security.md": "# Report\n" },
        "docs(1): audit report bkit [skip ci]",
      );
      const r = push(hook, head, "refs/heads/main");
      expect(r.status).toBe(1);
      expect(r.stderr).toContain("docs/audits/202611/security.md");
      expect(r.calls).toEqual([]);
    });

    it(`${hook}: audit-template project section to main under a [skip ci] head → blocked before any gate`, () => {
      const remote = commitFiles({ [TEMPLATE_FILE]: template("old") }, "docs(1): add template");
      gitIn("update-ref", "refs/remotes/origin/dev", remote);
      gitIn("update-ref", "refs/remotes/origin/main", remote);
      const head = commitFiles(
        { [TEMPLATE_FILE]: template("new project text") },
        "docs(1): audit project section bkit [skip ci]",
      );
      const r = push(hook, head, "refs/heads/main", remote);
      expect(r.status).toBe(1);
      expect(r.stderr).toContain(TEMPLATE_FILE);
      expect(r.calls).toEqual([]);
    });

    it(`${hook}: plans-only change to main under a [skip ci] head → allowed, light gate`, () => {
      mainAtBase();
      const r = push(hook, commitFiles(PLAN, "docs(1): plan bkit [skip ci]"), "refs/heads/main");
      expect(r.status).toBe(0);
      expect(r.stderr).not.toContain("BLOCKED");
      expect(r.calls).toContain("bkit:gate:min");
      expect(r.calls).not.toContain("bkit:gate:static-unit");
    });

    it(`${hook}: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate`, () => {
      mainAtBase();
      const head = commitFiles(
        { "docs/audits/202611/security.md": "# Report\n" },
        "docs(1): audit report bkit [skip ci]",
      );
      const r = push(
        hook,
        head,
        "refs/heads/dev",
        ZERO,
        `refs/heads/feat/1-x ${head} refs/heads/main ${ZERO}\n`,
      );
      expect(r.status).toBe(1);
      expect(r.stderr).toContain("docs/audits/202611/security.md");
      expect(r.calls).toEqual([]);
    });

    const DEV_ONLY = "may skip CI on dev only";

    it(`${hook}: audit report to main under a [skip ci] head → the dev-only audit sentence is printed`, () => {
      mainAtBase();
      const head = commitFiles(
        { "docs/audits/202611/security.md": "# Report\n" },
        "docs(1): audit report bkit [skip ci]",
      );
      const r = push(hook, head, "refs/heads/main");
      expect(r.status).toBe(1);
      expect(r.stderr).toContain(DEV_ONLY);
      expect(r.stderr.split(DEV_ONLY).length - 1).toBe(1);
    });

    it(`${hook}: code to main under a [skip ci] head → blocked, no claim that audit files were named`, () => {
      mainAtBase();
      commitFiles({ "src/a.ts": "b\n" }, "feat(1): a");
      const head = commitFiles(PLAN, "docs(1): status bkit [skip ci]");
      const r = push(hook, head, "refs/heads/main");
      expect(r.status).toBe(1);
      expect(r.stderr).toContain(`BLOCKED: ${head} carries a CI-suppressing token`);
      expect(r.stderr).not.toContain(DEV_ONLY);
      expect(r.stderr).not.toContain("files are named above");
      expect(r.calls).toEqual([]);
    });

    it(`${hook}: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named`, () => {
      const head = commitFiles(
        { "docs/audits/202611/security.md": "# Report\n" },
        "docs(1): audit report bkit [skip ci]",
      );
      const r = push(hook, head, "refs/heads/main");
      expect(r.status).toBe(1);
      expect(r.stderr).toContain("not proven a min push");
      expect(r.stderr).not.toContain(DEV_ONLY);
      expect(r.stderr).not.toContain("files are named above");
      expect(r.calls).toEqual([]);
    });

    it(`${hook}: code to dev with a clean head → not blocked, full gate`, () => {
      const r = push(hook, commitFiles({ "src/a.ts": "b\n" }, "feat(1): a"), "refs/heads/dev");
      expect(r.status).toBe(0);
      expect(r.calls).toContain("bkit:gate:static-unit");
    });
  }

  it(".husky/pre-push: a min push skips bkit's dist and actionlint checks", () => {
    const r = push(".husky/pre-push", commitFiles(PLAN, "docs(1): plan bkit [skip ci]"));
    expect(r.calls).not.toContain("bkit:check:dist");
    expect(r.calls).not.toContain("bkit:lint:workflows");
  });

  it(".husky/pre-push: a code push still runs them", () => {
    const sha = commitFiles({ "src/a.ts": "b\n" }, "feat(1): a");
    const r = push(".husky/pre-push", sha);
    expect(r.calls).toContain(`bkit:check:dist --ref=${sha}`);
    expect(r.calls).not.toContain("bkit:check:dist");
    expect(r.calls).toContain("bkit:lint:workflows");
  });

  it(".husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit", () => {
    const devSha = commitFiles({ "src/a.ts": "b\n" }, "feat(1): a");
    const branchSha = commitFiles({ "src/a.ts": "c\n" }, "feat(1): b");
    const r = push(
      ".husky/pre-push",
      devSha,
      "refs/heads/dev",
      ZERO,
      `refs/heads/feat/1-x ${branchSha} refs/heads/feat/1-x ${ZERO}\n`,
    );
    expect(r.calls).toContain(`bkit:check:dist --ref=${devSha}`);
    expect(r.calls).not.toContain(`bkit:check:dist --ref=${branchSha}`);
    expect(r.calls).not.toContain("bkit:check:dist");
  });

  it(".husky/pre-push: a push with no dev or branch commit runs the dist check with no argument", () => {
    const r = push(
      ".husky/pre-push",
      commitFiles({ "src/a.ts": "b\n" }, "feat(1): a"),
      "refs/heads/other",
    );
    expect(r.calls).toContain("bkit:check:dist");
    expect(r.calls.some((c) => c.startsWith("bkit:check:dist --ref"))).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// .husky/pre-push direnv — the logged inner run goes through `direnv exec .` when the repo
// has an `.envrc`, `direnv` is on PATH and CI is unset; an untrusted `.envrc` blocks first.
// Stub `direnv` records its argv, fails every call when `untrusted` exists (the blocked
// message) or `broken` exists (a load error of a trusted file), and otherwise runs the command
// after `exec .` with GATE_VAR set; stub `pnpm` records the GATE_VAR it sees.
// ---------------------------------------------------------------------------

describe(".husky/pre-push direnv", () => {
  const ZERO = "0".repeat(40);
  const SHA = "d".repeat(40);
  const REPO = process.cwd();
  const HOOKS = [".bkit/templates/.husky/pre-push", ".husky/pre-push"];
  const UPDATE = `refs/heads/dev ${SHA} refs/heads/dev ${ZERO}\n`;
  const DELETE = `(delete) ${ZERO} refs/heads/a ${SHA}\n`;
  let tmp: string;

  beforeEach(() => {
    tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prepush-direnv-")));
    fs.mkdirSync(path.join(tmp, "bin"));
    fs.writeFileSync(
      path.join(tmp, "bin", "pnpm"),
      `#!/bin/sh\ncase "$*" in *skip-token*|*"ci min-push"*) exit 1 ;; esac\necho "pnpm: $* GATE_VAR=\${GATE_VAR:-unset}" >> "${tmp}/calls.log"\nexit 0\n`,
      { mode: 0o755 },
    );
    fs.writeFileSync(
      path.join(tmp, "bin", "direnv"),
      `#!/bin/sh\necho "$*" >> "${tmp}/direnv.log"\nif [ -e "${tmp}/untrusted" ]; then echo "direnv: error ${tmp}/.envrc is blocked. Run \\\`direnv allow\\\` to approve its content" >&2; exit 1; fi\nif [ -e "${tmp}/broken" ]; then echo "direnv: error ${tmp}/.envrc:1: ENVRC-LOAD-FAILURE" >&2; exit 1; fi\nshift 2\nGATE_VAR=from-envrc exec "$@"\n`,
      { mode: 0o755 },
    );
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  const lines = (file: string): string[] => {
    const p = path.join(tmp, file);
    return fs.existsSync(p) ? fs.readFileSync(p, "utf-8").trim().split("\n") : [];
  };

  /**
   * PATH with no `direnv`, so the hook finds none: each folder stays in its place, and a folder
   * that holds `direnv` becomes a folder of links to its other tools.
   */
  const pathWithoutDirenv = (): string => {
    const folders = (process.env.PATH ?? "").split(path.delimiter).map((d, i) => {
      if (!d || !fs.existsSync(path.join(d, "direnv"))) return d;
      const links = path.join(tmp, "nodirenv", String(i));
      fs.mkdirSync(links, { recursive: true });
      for (const name of fs.readdirSync(d)) {
        if (name !== "direnv") fs.symlinkSync(path.join(d, name), path.join(links, name));
      }
      return links;
    });
    return [path.join(tmp, "bin-pnpm"), ...folders].join(path.delimiter);
  };

  const runHook = (
    hook: string,
    stdin: string,
    opts: {
      envrc?: boolean;
      untrusted?: boolean;
      broken?: boolean;
      ci?: boolean;
      noDirenv?: boolean;
      extraEnv?: Record<string, string>;
    } = {},
  ) => {
    const {
      envrc = true,
      untrusted = false,
      broken = false,
      ci = false,
      noDirenv = false,
      extraEnv = {},
    } = opts;
    if (envrc) fs.writeFileSync(path.join(tmp, ".envrc"), "export GATE_VAR=from-envrc\n");
    if (untrusted) fs.writeFileSync(path.join(tmp, "untrusted"), "");
    if (broken) fs.writeFileSync(path.join(tmp, "broken"), "");
    const env = { ...process.env };
    delete env.BKIT_PRE_PUSH_LOGGED;
    delete env.CI;
    delete env.GATE_VAR;
    if (ci) env.CI = "1";
    let pathVar = `${path.join(tmp, "bin")}:${process.env.PATH}`;
    if (noDirenv) {
      fs.mkdirSync(path.join(tmp, "bin-pnpm"));
      fs.copyFileSync(path.join(tmp, "bin", "pnpm"), path.join(tmp, "bin-pnpm", "pnpm"));
      fs.chmodSync(path.join(tmp, "bin-pnpm", "pnpm"), 0o755);
      pathVar = pathWithoutDirenv();
    }
    const result = spawnSync("sh", [path.join(REPO, hook)], {
      cwd: tmp,
      input: stdin,
      encoding: "utf-8",
      timeout: 20_000,
      env: { ...env, ...extraEnv, PATH: pathVar },
    });
    return {
      status: result.status,
      stderr: result.stderr,
      calls: lines("calls.log"),
      direnv: lines("direnv.log"),
    };
  };

  it("trusted .envrc → the gate sees its variables", () => {
    for (const hook of HOOKS) {
      fs.rmSync(path.join(tmp, "calls.log"), { force: true });
      fs.rmSync(path.join(tmp, "direnv.log"), { force: true });
      const r = runHook(hook, UPDATE);
      expect(r.status, hook).toBe(0);
      expect(
        r.direnv.some((c) => c.startsWith("exec . sh ")),
        hook,
      ).toBe(true);
      const gate = r.calls.filter((c) => c.includes("push-gate"));
      expect(gate.length, hook).toBeGreaterThan(0);
      for (const g of gate) expect(g, hook).toContain("GATE_VAR=from-envrc");
    }
  });

  it("untrusted .envrc → blocked before bkit check, names direnv allow", () => {
    for (const hook of HOOKS) {
      fs.rmSync(path.join(tmp, "calls.log"), { force: true });
      const r = runHook(hook, UPDATE, { untrusted: true });
      expect(r.status, hook).toBe(1);
      expect(r.stderr, hook).toContain("direnv allow .");
      expect(
        r.calls.some((c) => c.includes("bkit check")),
        hook,
      ).toBe(false);
      expect(
        r.calls.some((c) => c.includes("push-gate")),
        hook,
      ).toBe(false);
    }
  });

  it('trusted .envrc that fails to load prints the cause, not "not trusted"', () => {
    for (const hook of HOOKS) {
      fs.rmSync(path.join(tmp, "calls.log"), { force: true });
      const r = runHook(hook, UPDATE, { broken: true });
      expect(r.status, hook).toBe(1);
      expect(r.stderr, hook).toContain("ENVRC-LOAD-FAILURE");
      expect(r.stderr, hook).toMatch(/\.envrc failed to load/);
      expect(r.stderr, hook).not.toContain("not trusted");
      expect(r.stderr, hook).not.toContain("direnv allow .");
      expect(
        r.calls.some((c) => c.includes("bkit check")),
        hook,
      ).toBe(false);
    }
  });

  it("untrusted .envrc still prints the direnv allow line", () => {
    for (const hook of HOOKS) {
      const r = runHook(hook, UPDATE, { untrusted: true });
      expect(r.status, hook).toBe(1);
      expect(r.stderr, hook).toContain(".envrc is not trusted");
      expect(r.stderr, hook).toContain("direnv allow .");
      expect(r.stderr, hook).toContain("is blocked");
    }
  });

  it("no .envrc → no direnv call", () => {
    for (const hook of HOOKS) {
      fs.rmSync(path.join(tmp, "calls.log"), { force: true });
      fs.rmSync(path.join(tmp, "direnv.log"), { force: true });
      const r = runHook(hook, UPDATE, { envrc: false });
      expect(r.status, hook).toBe(0);
      expect(r.direnv, hook).toEqual([]);
      expect(
        r.calls.some((c) => c.includes("push-gate")),
        hook,
      ).toBe(true);
    }
  });

  it("direnv not on PATH → gates run, no warning", () => {
    for (const hook of HOOKS) {
      fs.rmSync(path.join(tmp, "calls.log"), { force: true });
      fs.rmSync(path.join(tmp, "nodirenv"), { recursive: true, force: true });
      fs.rmSync(path.join(tmp, "bin-pnpm"), { recursive: true, force: true });
      const r = runHook(hook, UPDATE, { noDirenv: true });
      expect(r.status, hook).toBe(0);
      expect(r.direnv, hook).toEqual([]);
      expect(
        r.calls.some((c) => c.includes("push-gate")),
        hook,
      ).toBe(true);
      expect(r.stderr.toLowerCase(), hook).not.toContain("direnv");
      expect(r.stderr, hook).not.toContain("WARN");
    }
  });

  it("CI set → no direnv call", () => {
    for (const hook of HOOKS) {
      fs.rmSync(path.join(tmp, "calls.log"), { force: true });
      fs.rmSync(path.join(tmp, "direnv.log"), { force: true });
      const r = runHook(hook, UPDATE, { ci: true });
      expect(r.status, hook).toBe(0);
      expect(r.direnv, hook).toEqual([]);
      expect(
        r.calls.some((c) => c.includes("push-gate")),
        hook,
      ).toBe(true);
    }
  });

  it("delete-only push through direnv exec → exit 0, no gate", () => {
    for (const hook of HOOKS) {
      fs.rmSync(path.join(tmp, "calls.log"), { force: true });
      fs.rmSync(path.join(tmp, "direnv.log"), { force: true });
      const r = runHook(hook, DELETE);
      expect(r.status, hook).toBe(0);
      expect(
        r.direnv.some((c) => c.startsWith("exec . sh ")),
        hook,
      ).toBe(true);
      expect(r.calls, hook).toEqual([]);
      expect(r.stderr, hook).toContain("delete-only push");
    }
  });

  it("trusted .envrc → .bkit/.env tooling keys do not reach the gate", () => {
    for (const hook of HOOKS) {
      fs.rmSync(path.join(tmp, "calls.log"), { force: true });
      fs.rmSync(path.join(tmp, "direnv.log"), { force: true });
      fs.mkdirSync(path.join(tmp, ".bkit"), { recursive: true });
      fs.writeFileSync(
        path.join(tmp, ".bkit", ".env"),
        "BKIT_GH_TOKEN=dummy-write-pat\nBKIT_OTHER_KEY=dummy-other\n",
      );
      // direnv stub: like `dotenv_if_exists .bkit/.env` in the .envrc, export the file's keys
      // and the .envrc's own variable, then run the command after `exec .`.
      fs.writeFileSync(
        path.join(tmp, "bin", "direnv"),
        `#!/bin/sh\necho "$*" >> "${tmp}/direnv.log"\nshift 2\nset -a\n. ./.bkit/.env\nGATE_VAR=from-envrc\nset +a\nexec "$@"\n`,
        { mode: 0o755 },
      );
      fs.writeFileSync(
        path.join(tmp, "bin", "pnpm"),
        `#!/bin/sh\ncase "$*" in *skip-token*|*"ci min-push"*) exit 1 ;; esac\necho "pnpm: $* GATE_VAR=\${GATE_VAR:-unset} BKIT_GH_TOKEN=\${BKIT_GH_TOKEN:-unset} BKIT_OTHER_KEY=\${BKIT_OTHER_KEY:-unset}" >> "${tmp}/calls.log"\nexit 0\n`,
        { mode: 0o755 },
      );
      const r = runHook(hook, UPDATE);
      expect(r.status, hook).toBe(0);
      const gate = r.calls.filter((c) => c.includes("push-gate"));
      expect(gate.length, hook).toBeGreaterThan(0);
      for (const g of gate) {
        expect(g, hook).toContain("GATE_VAR=from-envrc");
        expect(g, hook).toContain("BKIT_GH_TOKEN=unset");
        expect(g, hook).toContain("BKIT_OTHER_KEY=unset");
      }
      expect(r.stderr, hook).not.toContain("dummy-write-pat");
    }
  });

  it("trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate", () => {
    for (const hook of HOOKS) {
      fs.rmSync(path.join(tmp, "calls.log"), { force: true });
      fs.mkdirSync(path.join(tmp, ".bkit"), { recursive: true });
      fs.writeFileSync(
        path.join(tmp, ".bkit", ".env"),
        "BKIT_GH_TOKEN = dummy-write-pat\nBKIT_OTHER_KEY: dummy-other\nexport BKIT_THIRD_KEY=dummy-third\n",
      );
      // direnv's dotenv grammar exports spaced, colon and `export` lines; the stub does the same.
      fs.writeFileSync(
        path.join(tmp, "bin", "direnv"),
        `#!/bin/sh\necho "$*" >> "${tmp}/direnv.log"\nshift 2\nBKIT_GH_TOKEN=dummy-write-pat BKIT_OTHER_KEY=dummy-other BKIT_THIRD_KEY=dummy-third GATE_VAR=from-envrc exec "$@"\n`,
        { mode: 0o755 },
      );
      fs.writeFileSync(
        path.join(tmp, "bin", "pnpm"),
        `#!/bin/sh\ncase "$*" in *skip-token*|*"ci min-push"*) exit 1 ;; esac\necho "pnpm: $* GATE_VAR=\${GATE_VAR:-unset} BKIT_GH_TOKEN=\${BKIT_GH_TOKEN:-unset} BKIT_OTHER_KEY=\${BKIT_OTHER_KEY:-unset} BKIT_THIRD_KEY=\${BKIT_THIRD_KEY:-unset}" >> "${tmp}/calls.log"\nexit 0\n`,
        { mode: 0o755 },
      );
      const r = runHook(hook, UPDATE);
      expect(r.status, hook).toBe(0);
      const gate = r.calls.filter((c) => c.includes("push-gate"));
      expect(gate.length, hook).toBeGreaterThan(0);
      for (const g of gate) {
        expect(g, hook).toContain("GATE_VAR=from-envrc");
        expect(g, hook).toContain("BKIT_GH_TOKEN=unset");
        expect(g, hook).toContain("BKIT_OTHER_KEY=unset");
        expect(g, hook).toContain("BKIT_THIRD_KEY=unset");
      }
      expect(r.stderr, hook).not.toContain("dummy-write-pat");
    }
  });

  it("no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it", () => {
    for (const hook of HOOKS) {
      fs.rmSync(path.join(tmp, "calls.log"), { force: true });
      fs.rmSync(path.join(tmp, "bin-pnpm"), { recursive: true, force: true });
      fs.rmSync(path.join(tmp, "nodirenv"), { recursive: true, force: true });
      fs.writeFileSync(
        path.join(tmp, "bin", "pnpm"),
        `#!/bin/sh\ncase "$*" in *skip-token*|*"ci min-push"*) exit 1 ;; esac\necho "pnpm: $* BKIT_GH_TOKEN=\${BKIT_GH_TOKEN:-unset}" >> "${tmp}/calls.log"\nexit 0\n`,
        { mode: 0o755 },
      );
      const r = runHook(hook, UPDATE, {
        envrc: false,
        noDirenv: true,
        extraEnv: { BKIT_GH_TOKEN: "dummy-write-pat" },
      });
      expect(r.status, hook).toBe(0);
      expect(fs.existsSync(path.join(tmp, ".bkit", ".env")), hook).toBe(false);
      const gate = r.calls.filter((c) => c.includes("push-gate"));
      expect(gate.length, hook).toBeGreaterThan(0);
      for (const g of gate) expect(g, hook).toContain("BKIT_GH_TOKEN=unset");
      expect(r.stderr, hook).not.toContain("dummy-write-pat");
    }
  });
});

describe("the gate's vitest run", () => {
  it(
    "the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED",
    () => {
      const env: NodeJS.ProcessEnv = { ...process.env, BKIT_PRE_PUSH_LOGGED: "1" };
      delete env.CI;
      delete env.GITHUB_ACTIONS;
      const result = spawnSync(
        "pnpm",
        [
          "exec",
          "vitest",
          "run",
          "-c",
          "vitest.unit.config.ts",
          ".bkit/core/engine/checks/tips/catalogue.test.ts",
          "-t",
          "inside the pre-push hook",
        ],
        { cwd: process.cwd(), encoding: "utf-8", timeout: 120_000, env },
      );
      expect(`${result.stdout}\n${result.stderr}`, "vitest output").toContain("1 passed");
      expect(result.status).toBe(0);
    },
    localLimit(150_000),
  );
});

// ---------------------------------------------------------------------------
// .husky/pre-push PR conflict — a feature-branch push whose open PR no longer merges into its
// base stops before `bkit check` and the gate. A real repo and bare origin carry the base and
// the branch; stub `gh` answers "<number> <base>", stub `pnpm` records every call, and a `git`
// wrapper records each call before running the real git.
// ---------------------------------------------------------------------------

describe(".husky/pre-push PR conflict", () => {
  const REPO = process.cwd();
  const ZERO = "0".repeat(40);
  const HOOKS = [".bkit/templates/.husky/pre-push", ".husky/pre-push"];
  let tmp: string;
  let work: string;
  let realGit: string;

  const gitIn = (...args: string[]) => {
    const env: NodeJS.ProcessEnv = { ...process.env };
    for (const key of Object.keys(env)) if (key.startsWith("GIT_")) delete env[key];
    return spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
      cwd: work,
      encoding: "utf-8",
      env,
    }).stdout.trim();
  };
  const commitFile = (rel: string, body: string, message: string) => {
    fs.writeFileSync(path.join(work, rel), body);
    gitIn("add", "-A");
    gitIn("commit", "-q", "-m", message);
    return gitIn("rev-parse", "HEAD");
  };
  const readLog = (name: string) => {
    const log = path.join(tmp, name);
    return fs.existsSync(log)
      ? fs.readFileSync(log, "utf-8").trim().split("\n").filter(Boolean)
      : [];
  };

  /** Build origin + work repo. `conflict` = the base edits the line the branch edits. Leaves the
   * checkout on `startBranch`. */
  const setup = (conflict: boolean, startBranch = "feat/1-x") => {
    fs.mkdirSync(path.join(tmp, "bin"));
    fs.mkdirSync(work);
    fs.mkdirSync(path.join(tmp, "origin.git"));
    gitIn("init", "-q", "--bare", "-b", "dev", path.join(tmp, "origin.git"));
    gitIn("init", "-q", "-b", "dev");
    fs.writeFileSync(path.join(work, ".gitignore"), "tmp/\n");
    commitFile("f.txt", "one\ntwo\nthree\n", "base");
    gitIn("remote", "add", "origin", path.join(tmp, "origin.git"));
    gitIn("push", "-q", "origin", "dev");
    gitIn("checkout", "-q", "-b", "feat/1-x");
    commitFile("f.txt", "one\nbranch\nthree\n", "feat: branch edit");
    gitIn("checkout", "-q", "dev");
    if (conflict) commitFile("f.txt", "one\nbase\nthree\n", "base edit");
    else commitFile("g.txt", "other\n", "base adds a file");
    gitIn("push", "-q", "origin", "dev");
    // The local tracking ref is stale on purpose: the hook must fetch the base itself.
    gitIn("update-ref", "refs/remotes/origin/dev", gitIn("rev-parse", "HEAD~1"));
    gitIn("checkout", "-q", startBranch);
    realGit = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
    fs.writeFileSync(
      path.join(tmp, "bin", "git"),
      `#!/bin/sh\necho "$*" >> "${tmp}/git.log"\nexec ${realGit} "$@"\n`,
      { mode: 0o755 },
    );
  };

  const installPnpm = (minPush: boolean) =>
    fs.writeFileSync(
      path.join(tmp, "bin", "pnpm"),
      [
        "#!/bin/sh",
        `echo "$*" >> "${tmp}/pnpm.log"`,
        'case "$*" in *skip-token*) exit 1 ;; esac',
        `case "$*" in *"ci min-push"*) exit ${minPush ? 0 : 1} ;; esac`,
        "exit 0",
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
  const installGh = (reply: string) =>
    fs.writeFileSync(
      path.join(tmp, "bin", "gh"),
      `#!/bin/sh\necho "$*" >> "${tmp}/gh.log"\necho "${reply}"\n`,
      { mode: 0o755 },
    );
  /** A PATH with the stubs and only the system tools the hook calls — no gh. */
  const pathWithoutGh = () => {
    const dir = path.join(tmp, "sysbin");
    fs.mkdirSync(dir, { recursive: true });
    for (const tool of [
      "sh",
      "bash",
      "env",
      "sed",
      "head",
      "tr",
      "wc",
      "cat",
      "grep",
      "rm",
      "mkdir",
      "tee",
      "mktemp",
      "dirname",
      "basename",
    ]) {
      const found = ["/usr/bin", "/bin"]
        .map((d) => path.join(d, tool))
        .find((p) => fs.existsSync(p));
      if (found !== undefined && !fs.existsSync(path.join(dir, tool))) {
        fs.symlinkSync(found, path.join(dir, tool));
      }
    }
    return `${path.join(tmp, "bin")}:${dir}`;
  };

  const push = (
    hook: string,
    opts: {
      branch?: string;
      pathEnv?: string;
      env?: Record<string, string>;
      args?: string[];
    } = {},
  ) => {
    const branch = opts.branch ?? "feat/1-x";
    fs.rmSync(path.join(tmp, "pnpm.log"), { force: true });
    fs.rmSync(path.join(tmp, "git.log"), { force: true });
    fs.rmSync(path.join(tmp, "gh.log"), { force: true });
    const sha = gitIn("rev-parse", "HEAD");
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      BKIT_PRE_PUSH_LOGGED: "1",
      PATH: opts.pathEnv ?? `${path.join(tmp, "bin")}:${process.env.PATH}`,
      ...opts.env,
    };
    for (const key of Object.keys(env)) if (key.startsWith("GIT_")) delete env[key];
    const r = spawnSync("sh", [path.join(REPO, hook), ...(opts.args ?? [])], {
      cwd: work,
      input: `refs/heads/${branch} ${sha} refs/heads/${branch} ${ZERO}\n`,
      encoding: "utf-8",
      timeout: 30_000,
      env,
    });
    const pnpm = readLog("pnpm.log");
    return {
      status: r.status,
      stderr: r.stderr,
      pnpm,
      git: readLog("git.log"),
      gh: readLog("gh.log"),
      gated: pnpm.some((c) => c.includes("push-gate")),
      checked: pnpm.some((c) => c === "bkit check" || c.endsWith(" bkit check")),
    };
  };

  beforeEach(() => {
    tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prepush-conflict-")));
    work = path.join(tmp, "work");
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

  it("open PR whose base conflicts → blocked before bkit check, names the file", () => {
    setup(true);
    installPnpm(false);
    installGh("7 dev");
    for (const hook of HOOKS) {
      const r = push(hook);
      expect(r.status, hook).toBe(1);
      expect(r.stderr, hook).toContain("BLOCKED");
      expect(r.stderr, hook).toContain("f.txt");
      expect(r.checked, hook).toBe(false);
      expect(r.gated, hook).toBe(false);
    }
  });

  it("open PR that merges cleanly → gates run, no message", () => {
    setup(false);
    installPnpm(false);
    installGh("7 dev");
    for (const hook of HOOKS) {
      const r = push(hook);
      expect(r.status, hook).toBe(0);
      expect(r.checked, hook).toBe(true);
      expect(r.gated, hook).toBe(true);
      expect(r.stderr, hook).not.toContain("BLOCKED");
      expect(r.stderr, hook).not.toContain("WARN");
    }
  });

  it("no open PR → no fetch, gates run", () => {
    setup(true);
    installPnpm(false);
    installGh("");
    for (const hook of HOOKS) {
      const r = push(hook);
      expect(r.status, hook).toBe(0);
      expect(
        r.git.filter((c) => c.startsWith("fetch")),
        hook,
      ).toEqual([]);
      expect(r.gated, hook).toBe(true);
      expect(r.stderr, hook).not.toContain("WARN");
      expect(r.stderr, hook).not.toContain("BLOCKED");
    }
  });

  it("gh not on PATH → warns, gates run", () => {
    setup(true);
    installPnpm(false);
    for (const hook of HOOKS) {
      const r = push(hook, { pathEnv: pathWithoutGh() });
      expect(r.status, hook).toBe(0);
      expect(r.stderr, hook).toMatch(/WARN[^\n]*conflict/i);
      expect(r.stderr, hook).not.toContain("BLOCKED");
      expect(r.gated, hook).toBe(true);
    }
  });

  it("gh not on PATH → warns, gates run for both hook copies", () => {
    setup(true);
    installPnpm(false);
    const seen: string[] = [];
    for (const hook of HOOKS) {
      // A fresh PATH helper call per hook copy: the helper must be safe to call repeatedly.
      const r = push(hook, { pathEnv: pathWithoutGh() });
      seen.push(hook);
      expect(r.status, hook).toBe(0);
      expect(r.stderr, hook).toMatch(/WARN[^\n]*conflict/i);
      expect(r.stderr, hook).not.toContain("BLOCKED");
      expect(r.gated, hook).toBe(true);
    }
    expect(seen).toEqual(HOOKS);
  });

  it("base fetch fails → warns, gates run", () => {
    setup(true);
    installPnpm(false);
    installGh("7 dev");
    gitIn("remote", "set-url", "origin", path.join(tmp, "missing.git"));
    for (const hook of HOOKS) {
      const r = push(hook);
      expect(r.status, hook).toBe(0);
      expect(r.stderr, hook).toMatch(/WARN[^\n]*conflict/i);
      expect(r.stderr, hook).not.toContain("BLOCKED");
      expect(r.gated, hook).toBe(true);
    }
  });

  it("dev push → no PR lookup", () => {
    setup(false, "dev");
    installPnpm(false);
    installGh("7 dev");
    for (const hook of HOOKS) {
      const r = push(hook, { branch: "dev" });
      expect(r.status, hook).toBe(0);
      expect(r.gh, hook).toEqual([]);
      expect(r.gated, hook).toBe(true);
    }
  });

  it("min push of a conflicting PR → blocked", () => {
    setup(true);
    installPnpm(true);
    installGh("7 dev");
    for (const hook of HOOKS) {
      const r = push(hook);
      expect(r.status, hook).toBe(1);
      expect(r.stderr, hook).toContain("f.txt");
      expect(r.pnpm.join("\n"), hook).not.toContain("bkit:gate:min");
      expect(r.gated, hook).toBe(false);
    }
  });

  it("BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run", () => {
    setup(true);
    installPnpm(false);
    installGh("7 dev");
    for (const hook of HOOKS) {
      const r = push(hook, { env: { BKIT_PR_CONFLICT_CHECK: "false" } });
      expect(r.status, hook).toBe(0);
      expect(r.stderr, hook).toContain(
        "[pre-push] PR conflict check off (BKIT_PR_CONFLICT_CHECK=false).",
      );
      expect(r.stderr, hook).not.toContain("BLOCKED");
      expect(
        r.git.filter((c) => /^(fetch|merge-tree)/.test(c)),
        hook,
      ).toEqual([]);
      expect(r.gated, hook).toBe(true);
    }
  });

  it("open PR whose only conflict is a merge=union ledger → blocked", () => {
    setup(false);
    installPnpm(false);
    installGh("7 dev");
    // Base and branch both append to a.jsonl; `*.jsonl merge=union` hides that from merge-tree
    // unless the hook ignores the work tree's attributes, as GitHub does.
    gitIn("checkout", "-q", "dev");
    fs.writeFileSync(path.join(work, ".gitattributes"), "*.jsonl merge=union\n");
    commitFile("a.jsonl", "start\n", "ledger");
    gitIn("push", "-q", "origin", "dev");
    gitIn("checkout", "-q", "feat/1-x");
    gitIn("merge", "-q", "--no-edit", "dev");
    commitFile("a.jsonl", "start\nbranch\n", "branch appends");
    gitIn("checkout", "-q", "dev");
    commitFile("a.jsonl", "start\nbase\n", "base appends");
    gitIn("push", "-q", "origin", "dev");
    gitIn("update-ref", "refs/remotes/origin/dev", gitIn("rev-parse", "HEAD~1"));
    gitIn("checkout", "-q", "feat/1-x");
    for (const hook of HOOKS) {
      const r = push(hook);
      expect(r.status, hook).toBe(1);
      expect(r.stderr, hook).toContain("BLOCKED");
      expect(r.stderr, hook).toContain("a.jsonl");
      expect(r.gated, hook).toBe(false);
    }
  });

  it("single-branch fetch refspec → checks the fetched base, no false block", () => {
    setup(false);
    installPnpm(false);
    installGh("7 dev");
    gitIn("config", "remote.origin.fetch", "+refs/heads/feat/1-x:refs/remotes/origin/feat/1-x");
    gitIn("update-ref", "-d", "refs/remotes/origin/dev");
    for (const hook of HOOKS) {
      gitIn("update-ref", "-d", "refs/remotes/origin/dev");
      const r = push(hook);
      expect(r.status, hook).toBe(0);
      expect(r.stderr, hook).not.toContain("BLOCKED");
      expect(r.gated, hook).toBe(true);
    }
  });

  it("fork PR with the same head branch name → ignored, gates run", () => {
    setup(true);
    installPnpm(false);
    // Stub gh applies the hook's own --jq filter with real jq to a fork PR.
    fs.writeFileSync(
      path.join(tmp, "bin", "gh"),
      [
        "#!/bin/sh",
        `echo "$*" >> "${tmp}/gh.log"`,
        'while [ $# -gt 0 ]; do case "$1" in --jq) shift; F="$1" ;; esac; shift; done',
        `echo '[{"number":8,"baseRefName":"dev","isCrossRepository":true}]' | jq -r "$F"`,
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    for (const hook of HOOKS) {
      const r = push(hook);
      expect(r.status, hook).toBe(0);
      expect(r.stderr, hook).not.toContain("BLOCKED");
      expect(r.gated, hook).toBe(true);
    }
  });

  it("shallow clone → no base fetch, warns, gates run", () => {
    setup(true);
    installPnpm(false);
    installGh("7 dev");
    gitIn("push", "-q", "origin", "feat/1-x");
    const origin = path.join(tmp, "origin.git");
    const full = path.join(tmp, "work-full");
    fs.renameSync(work, full);
    const env = Object.fromEntries(
      Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_")),
    );
    const cloned = spawnSync(
      "git",
      [
        "clone",
        "-q",
        "--depth=1",
        "--single-branch",
        "--branch",
        "feat/1-x",
        `file://${origin}`,
        work,
      ],
      { encoding: "utf-8", env },
    );
    expect(cloned.status, cloned.stderr).toBe(0);
    expect(gitIn("rev-parse", "--is-shallow-repository")).toBe("true");
    for (const hook of HOOKS) {
      const r = push(hook);
      expect(r.status, hook).toBe(0);
      expect(
        r.git.filter((l) => l.startsWith("fetch")),
        hook,
      ).toEqual([]);
      expect(r.stderr, hook).toMatch(/shallow/i);
      expect(r.stderr, hook).toContain("git fetch --unshallow");
      expect(r.stderr, hook).not.toContain("git merge-tree failed");
      expect(r.stderr, hook).not.toContain("BLOCKED");
      expect(r.gated, hook).toBe(true);
    }
  });

  it("fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard", () => {
    setup(false);
    fs.writeFileSync(
      path.join(tmp, "bin", "pnpm"),
      [
        "#!/bin/sh",
        `echo "$*" >> "${tmp}/pnpm.log"`,
        'case "$*" in *skip-token*) exit 0 ;; esac',
        'case "$*" in *bookkeeping-push*) exit 1 ;; esac',
        "exit 0",
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    fs.writeFileSync(
      path.join(tmp, "bin", "gh"),
      [
        "#!/bin/sh",
        `echo "$*" >> "${tmp}/gh.log"`,
        'while [ $# -gt 0 ]; do case "$1" in --jq) shift; F="$1" ;; esac; shift; done',
        `echo '[{"number":7,"baseRefName":"dev","isCrossRepository":true,"headRepositoryOwner":{"login":"contrib"},"headRepository":{"name":"repo"}}]' | jq -r "$F"`,
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    for (const hook of HOOKS) {
      const r = push(hook, { args: ["origin", "https://github.com/contrib/repo.git"] });
      expect(r.status, hook).toBe(1);
      expect(r.stderr, hook).toContain("BLOCKED");
      expect(r.stderr, hook).toContain("PR #7 is open");
      expect(r.gated, hook).toBe(false);
    }
  });

  it("full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR", () => {
    setup(false);
    fs.writeFileSync(
      path.join(tmp, "bin", "pnpm"),
      [
        "#!/bin/sh",
        `echo "$*" >> "${tmp}/pnpm.log"`,
        'case "$*" in *skip-token*) exit 0 ;; esac',
        'case "$*" in *bookkeeping-push*) exit 1 ;; esac',
        "exit 0",
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    fs.writeFileSync(
      path.join(tmp, "bin", "gh"),
      [
        "#!/bin/sh",
        `echo "$*" >> "${tmp}/gh.log"`,
        'while [ $# -gt 0 ]; do case "$1" in --jq) shift; F="$1" ;; esac; shift; done',
        `jq -n '[range(1000)|{number:(100+.),baseRefName:"other",isCrossRepository:true,headRepositoryOwner:{login:"evil"},headRepository:{name:"repo"}}]' | jq -r "$F"`,
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    for (const hook of HOOKS) {
      const r = push(hook, { args: ["origin", "https://github.com/owner/repo.git"] });
      expect(r.status, hook).toBe(1);
      expect(r.stderr, hook).toContain("BLOCKED");
      expect(r.stderr, hook).toContain("1000 open PRs");
      expect(r.gated, hook).toBe(false);
    }
  });

  it("fork PRs past gh's page limit → same-repo PR still found, conflict blocked", () => {
    setup(true);
    installPnpm(false);
    // Stub gh emulates GitHub: 30 newer fork PRs plus the same-repo PR 7. `pr list` applies the
    // hook's --jq to the first --limit entries only; `api` with head=<owner>: returns the same-repo PR.
    fs.writeFileSync(
      path.join(tmp, "bin", "gh"),
      [
        "#!/bin/sh",
        `echo "$*" >> "${tmp}/gh.log"`,
        'MODE="$1"; L=30; F=""; HEADQ=""',
        'for a in "$@"; do case "$a" in *head=*:*) HEADQ=1 ;; esac; done',
        'while [ $# -gt 0 ]; do case "$1" in --jq) shift; F="$1" ;; --limit|-L) shift; L="$1" ;; esac; shift; done',
        `SAME='{"number":7,"baseRefName":"dev","isCrossRepository":false,"headRepositoryOwner":{"login":"owner"},"headRepository":{"name":"repo"},"base":{"ref":"dev"},"head":{"repo":{"full_name":"owner/repo","name":"repo","owner":{"login":"owner"}}}}'`,
        'if [ "$MODE" = "api" ]; then',
        '  if [ -n "$HEADQ" ]; then echo "[$SAME]" | jq -r "${F:-.}"; else echo "[]" | jq -r "${F:-.}"; fi',
        "  exit 0",
        "fi",
        `FORK='{"baseRefName":"other","isCrossRepository":true,"headRepositoryOwner":{"login":"evil"},"headRepository":{"name":"repo"},"base":{"ref":"other"},"head":{"repo":{"full_name":"evil/repo","name":"repo","owner":{"login":"evil"}}}}'`,
        `jq -n --argjson fork "$FORK" --argjson same "$SAME" --argjson l "$L" '([range(30)|$fork + {number:(100+.)}] + [$same])[0:$l]' | jq -r "$F"`,
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    for (const hook of HOOKS) {
      const r = push(hook, { args: ["origin", "https://github.com/owner/repo.git"] });
      expect(r.status, hook).toBe(1);
      expect(r.stderr, hook).toContain("BLOCKED");
      expect(r.stderr, hook).toContain("f.txt");
      expect(r.gated, hook).toBe(false);
      expect(r.checked, hook).toBe(false);
    }
  });
});
