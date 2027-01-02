// worktrees.integration.test.ts — `bkit worktrees` against a real bare `origin`:
// fetch, worktree add, rebase and removal, with the package manager stubbed on
// PATH. Integration-tier because every case does real git work over a remote.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { gatePackage, stubDirenv, useGateRunner } from "../../../../../vitest.gate-fixture";
import { requireTsx } from "../../../../../vitest.tsx-bin";

import { runCommand } from "../lib";
import { PACKAGE_RUNNER } from "../../shared/package-manager";
import { branchesCommand } from "./branches";
import { locksCommand } from "./locks";
import { workflowsCommand } from "./workflows";
import { install, ownershipMarker, rebaseNoteFile, worktreesCommand } from "./worktrees";
import { localLimit } from "../../../../../vitest.timeout-budget";

/**
 * Filesystem refusals on demand: `symlink` refuses every symlink (Windows without
 * Developer Mode), `bkitEnvCopy` fails a copy onto `.bkit/.env`. Off, both pass through.
 */
const fsFaults = vi.hoisted(() => ({ symlink: false, bkitEnvCopy: false, refuseRemove: "" }));
const pathPlatform = vi.hoisted(() => ({ windows: false }));
vi.mock("node:path", async (importOriginal) => {
  const real = await importOriginal<typeof import("node:path")>();
  return {
    ...real,
    normalize: (value: string) =>
      pathPlatform.windows ? real.win32.normalize(value) : real.normalize(value),
  };
});
vi.mock("node:fs", async (importOriginal) => {
  const real = await importOriginal<typeof import("node:fs")>();
  const refused = (what: string) =>
    Object.assign(new Error(`EPERM: operation not permitted, ${what}`), { code: "EPERM" });
  const symlinkSync = (...args: Parameters<typeof real.symlinkSync>) => {
    if (fsFaults.symlink) throw refused("symlink");
    return real.symlinkSync(...args);
  };
  const cpSync = (...args: Parameters<typeof real.cpSync>) => {
    if (fsFaults.bkitEnvCopy && String(args[1]).endsWith("/.bkit/.env")) throw refused("copyfile");
    return real.cpSync(...args);
  };
  const rmSync = (...args: Parameters<typeof real.rmSync>) => {
    if (String(args[0]) === fsFaults.refuseRemove) throw refused("remove");
    return real.rmSync(...args);
  };
  return {
    ...real,
    default: { ...real, symlinkSync, cpSync, rmSync },
    symlinkSync,
    cpSync,
    rmSync,
  };
});

const FID = "42-thing";
const MONTH = "202610";
/** A path the carry commit keeps: the run's plan file is part of its record. */
const RECORD_PLAN = `docs/plans/${MONTH}/${FID}-plan.md`;
function writeRecordPlan(wt: string, text: string): void {
  const p = path.join(wt, RECORD_PLAN);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, text);
}
const dirs: string[] = [];
let stubLog = "";
let direnvLog = "";
const savedPath = process.env.PATH;

/**
 * The package manager and direnv, stubbed: each records "<cwd> <args>" and exits
 * with $STUB_EXIT / $DIRENV_EXIT, so no test touches the real direnv allow list.
 */
beforeEach(() => {
  const stub = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-stub-")));
  dirs.push(stub);
  stubLog = path.join(stub, "calls.log");
  const bin = path.join(stub, PACKAGE_RUNNER);
  fs.writeFileSync(bin, `#!/bin/sh\necho "$PWD $*" >> "${stubLog}"\nexit \${STUB_EXIT:-0}\n`);
  fs.chmodSync(bin, 0o755);
  direnvLog = path.join(stub, "direnv.log");
  const direnv = path.join(stub, "direnv");
  fs.writeFileSync(
    direnv,
    `#!/bin/sh\necho "$PWD $*" >> "${direnvLog}"\nexit \${DIRENV_EXIT:-0}\n`,
  );
  fs.chmodSync(direnv, 0o755);
  process.env.PATH = `${stub}${path.delimiter}${savedPath}`;
  delete process.env.STUB_EXIT;
  delete process.env.DIRENV_EXIT;
});
afterEach(() => {
  pathPlatform.windows = false;
  fsFaults.symlink = false;
  fsFaults.bkitEnvCopy = false;
  fsFaults.refuseRemove = "";
  vi.unstubAllEnvs();
  process.env.PATH = savedPath;
  delete process.env.STUB_EXIT;
  delete process.env.DIRENV_EXIT;
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

const g = (cwd: string, ...args: string[]) =>
  spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
    cwd,
    encoding: "utf-8",
  });
const git = (cwd: string, ...args: string[]) => g(cwd, ...args).stdout.trim();
const installCalls = () => (fs.existsSync(stubLog) ? fs.readFileSync(stubLog, "utf-8").trim() : "");
const direnvCalls = () =>
  fs.existsSync(direnvLog) ? fs.readFileSync(direnvLog, "utf-8").trim() : "";

interface Fixture {
  origin: string;
  seed: string;
  repo: string;
}

const layout = (base: string): Fixture => ({
  origin: path.join(base, "origin.git"),
  seed: path.join(base, "seed"),
  repo: path.join(base, "repo"),
});

/** Built once, copied per test: cloning costs a dozen git spawns, a copy costs two. */
let template = "";
beforeAll(() => {
  template = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-template-")));
  const t = layout(template);
  git(template, "init", "-q", "--bare", "-b", "dev", t.origin);
  git(template, "clone", "-q", t.origin, t.seed);
  // No detached auto-maintenance to hold objects/maintenance.lock during a copy
  // (docs/testing.md § Fixture git repositories).
  git(t.origin, "config", "maintenance.auto", "false");
  git(t.seed, "config", "maintenance.auto", "false");
  fs.writeFileSync(path.join(t.seed, "a.txt"), "base\n");
  fs.writeFileSync(path.join(t.seed, "package.json"), '{"private":true}\n');
  git(t.seed, "add", "a.txt", "package.json");
  git(t.seed, "commit", "-q", "-m", "init");
  git(t.seed, "push", "-q", "origin", "HEAD:dev");
  git(template, "clone", "-q", t.origin, t.repo);
  git(t.repo, "config", "maintenance.auto", "false");
  git(t.repo, "config", "user.email", "t@t");
  git(t.repo, "config", "user.name", "t");
  fs.writeFileSync(path.join(t.repo, ".env"), "SECRET=1\n");
});
afterAll(() => fs.rmSync(template, { recursive: true, force: true }));

/** A bare `origin` with `dev`, a seed clone that pushes to it, and the repo under test. */
function fixture(): Fixture {
  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-")));
  dirs.push(base);
  fs.cpSync(template, base, { recursive: true });
  const f = layout(base);
  git(f.seed, "remote", "set-url", "origin", f.origin);
  git(f.repo, "remote", "set-url", "origin", f.origin);
  return f;
}

/** Commit `body` to `file` on origin's `dev`. */
function advanceDev(f: Fixture, file: string, body: string): string {
  git(f.seed, "pull", "-q", "origin", "dev");
  fs.mkdirSync(path.dirname(path.join(f.seed, file)), { recursive: true });
  fs.writeFileSync(path.join(f.seed, file), body);
  git(f.seed, "add", file);
  git(f.seed, "commit", "-q", "-m", `dev: ${file}`);
  git(f.seed, "push", "-q", "origin", "HEAD:dev");
  return git(f.seed, "rev-parse", "HEAD");
}

async function run(cwd: string, argv: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(["worktrees", ...argv, "--json"], [worktreesCommand], {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

const setup = (cwd: string, workflow: string, ...extra: string[]) =>
  run(cwd, ["setup", `--workflow=${workflow}`, `--fid=${FID}`, `--month=${MONTH}`, ...extra]);

const wtOf = (f: Fixture) => path.join(f.repo, ".worktrees", FID);
const marker = (f: Fixture) => ownershipMarker(f.repo, FID);

describe("ship feature reconciliation wiring", () => {
  useGateRunner();
  it(
    "reconciles cloud and laptop feature commits through the command boundary",
    async () => {
      const f = fixture();
      fs.rmSync(path.join(f.repo, ".env"));
      git(f.repo, "switch", "-q", "-c", `feat/${FID}`);
      fs.writeFileSync(path.join(f.repo, "feature.txt"), "shared\n");
      git(f.repo, "add", "feature.txt");
      git(f.repo, "commit", "-qm", "feat: shared work");
      expect(g(f.repo, "push", "-q", "origin", `HEAD:feat/${FID}`).status).toBe(0);
      git(f.seed, "fetch", "-q", "origin", `feat/${FID}`);
      git(f.seed, "switch", "-q", "-c", `feat/${FID}`, "FETCH_HEAD");
      fs.writeFileSync(path.join(f.seed, "cloud.txt"), "cloud contribution\n");
      git(f.seed, "add", "cloud.txt");
      git(f.seed, "commit", "-qm", "feat: cloud contribution");
      const remoteTip = git(f.seed, "rev-parse", "HEAD");
      expect(g(f.seed, "push", "-q", "origin", `HEAD:feat/${FID}`).status).toBe(0);
      fs.writeFileSync(path.join(f.repo, "laptop.txt"), "laptop contribution\n");
      git(f.repo, "add", "laptop.txt");
      git(f.repo, "commit", "-qm", "feat: laptop contribution");
      const localTip = git(f.repo, "rev-parse", "HEAD");
      const configured = await setup(f.repo, "ship", `--branch=feat/${FID}`);
      expect(configured.code, configured.err).toBe(0);
      const errors: string[] = [];
      const output: string[] = [];
      const dispatch = (args: string[]) =>
        runCommand(["branches", ...args, "--json"], [branchesCommand], {
          classicVerbs: new Set(),
          cwd: configured.json.worktreePath,
          io: { stdout: (text) => output.push(text), stderr: (text) => errors.push(text) },
        });
      expect(await dispatch(["sync", "--reconcile-feature", `--fid=${FID}`]), errors.join("")).toBe(
        0,
      );
      expect(await dispatch(["push", "--mode=plain"]), errors.join("")).toBe(0);
      const published = git(f.origin, "rev-parse", `refs/heads/feat/${FID}`);
      expect(g(f.origin, "merge-base", "--is-ancestor", localTip, published).status).toBe(0);
      expect(g(f.origin, "merge-base", "--is-ancestor", remoteTip, published).status).toBe(0);
      expect(git(f.origin, "show", `${published}:cloud.txt`)).toBe("cloud contribution");
      expect(git(f.origin, "show", `${published}:laptop.txt`)).toBe("laptop contribution");
      expect(git(f.origin, "log", "-1", "--format=%s", published)).not.toContain("[skip ci]");
      expect(output.join("")).toContain(published);
    },
    localLimit(60_000),
  );

  async function closeWithRemoteChange(when: "before" | "after-proof" | "recreated") {
    const f = fixture();
    const configured = await setup(f.repo, "build", "--worktrees");
    expect(configured.code, configured.err).toBe(0);
    const wt = configured.json.worktreePath as string;
    fs.writeFileSync(path.join(wt, "feature.txt"), "landed feature\n");
    fs.writeFileSync(path.join(wt, "package.json"), JSON.stringify(gatePackage));
    git(wt, "add", "feature.txt", "package.json");
    git(wt, "commit", "-qm", "feat: landed feature");
    const original = git(wt, "rev-parse", "HEAD");
    expect(g(wt, "push", "-q", "origin", `HEAD:feat/${FID}`).status).toBe(0);
    git(f.seed, "fetch", "-q", "origin", `feat/${FID}`);
    git(f.seed, "merge", "-q", "--squash", "FETCH_HEAD");
    git(f.seed, "commit", "-qm", "feat: squash feature");
    expect(g(f.seed, "push", "-q", "origin", "HEAD:dev").status).toBe(0);
    const squash = git(f.seed, "rev-parse", "HEAD");
    git(f.seed, "switch", "-q", "-c", "remote-candidate", original);
    fs.writeFileSync(path.join(f.seed, "remote-fix.txt"), "new remote work\n");
    git(f.seed, "add", "remote-fix.txt");
    git(f.seed, "commit", "-qm", "fix: newer remote contribution");
    const remoteTip = git(f.seed, "rev-parse", "HEAD");
    expect(g(f.seed, "push", "-q", "origin", "HEAD:remote-candidate").status).toBe(0);
    if (when === "before") {
      git(f.seed, "push", "-q", "origin", `HEAD:feat/${FID}`);
    }
    expect(git(f.origin, "rev-parse", `refs/heads/feat/${FID}`)).toBe(
      when === "before" ? remoteTip : original,
    );
    const log = path.join(wt, "docs/plans", MONTH, "logs", FID);
    fs.mkdirSync(log, { recursive: true });
    const status = path.join(log, "status.jsonl");
    fs.writeFileSync(
      status,
      JSON.stringify({ type: "workflow-started", workflow: "ship", at: new Date().toISOString() }) +
        "\n",
    );
    const bin = path.join(f.repo, "race-bin");
    fs.mkdirSync(bin);
    const realGit = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
    fs.symlinkSync(
      path.resolve(__dirname, "../../../../../tests/fixtures/gh/bin/gh"),
      path.join(bin, "git"),
    );
    const raced = path.join(bin, "raced");
    const body = path.join(bin, "git-body.sh");
    const replace =
      when === "recreated"
        ? `'${realGit}' -C '${f.origin}' update-ref -d 'refs/heads/feat/${FID}' '${original}'; '${realGit}' -C '${f.origin}' update-ref 'refs/heads/feat/${FID}' '${remoteTip}'`
        : `'${realGit}' -C '${f.origin}' update-ref 'refs/heads/feat/${FID}' '${remoteTip}' '${original}'`;
    fs.writeFileSync(
      body,
      [
        `case "$*" in`,
        `  *"update-ref -d refs/heads/feat/${FID}"*|*"branch -D feat/${FID}"*)`,
        `    if [ ! -f '${raced}' ]; then ${replace}; : > '${raced}'; fi ;;`,
        `esac`,
        `exec '${realGit}' "$@"`,
      ].join("\n"),
    );
    const saved = { path: process.env.PATH, body: process.env.BKIT_FAKE_TOOL_SCRIPT };
    if (when !== "before") {
      process.env.PATH = [bin, saved.path].join(path.delimiter);
      process.env.BKIT_FAKE_TOOL_SCRIPT = body;
    }
    const out: string[] = [];
    const err: string[] = [];
    try {
      const code = await runCommand(
        [
          "workflows",
          "close",
          "--workflow=ship",
          `--fid=${FID}`,
          `--month=${MONTH}`,
          `--file=${status}`,
          "--pr-number=42",
          `--squash-sha=${squash}`,
          `--outbox=${path.join(f.repo, ".git", "bkit-outbox", FID)}`,
          "--flush",
          `--branch=feat/${FID}`,
          "--json",
        ],
        [workflowsCommand],
        {
          classicVerbs: new Set(),
          cwd: wt,
          io: { stdout: (text) => out.push(text), stderr: (text) => err.push(text) },
        },
      );
      expect(code, err.join("")).toBe(0);
      const result = JSON.parse(out.join("")) as { worktree: { remoteDeleted: boolean } };
      expect(result.worktree.remoteDeleted).toBe(false);
      expect(git(f.origin, "rev-parse", `refs/heads/feat/${FID}`)).toBe(remoteTip);
      expect(git(f.origin, "show", `feat/${FID}:remote-fix.txt`)).toBe("new remote work");
      expect(git(f.origin, "show", `dev:docs/plans/${MONTH}/logs/${FID}/status.jsonl`)).toContain(
        '"workflow-done"',
      );
      expect(err.join("")).toMatch(/remote|origin/);
      return fs.existsSync(raced);
    } finally {
      if (saved.path === undefined) delete process.env.PATH;
      else process.env.PATH = saved.path;
      if (saved.body === undefined) delete process.env.BKIT_FAKE_TOOL_SCRIPT;
      else process.env.BKIT_FAKE_TOOL_SCRIPT = saved.body;
    }
  }

  it(
    "keeps a newer remote feature tip while closing the landed local tip",
    async () => {
      await closeWithRemoteChange("before");
      expect(await closeWithRemoteChange("after-proof")).toBe(true);
      expect(await closeWithRemoteChange("recreated")).toBe(true);
    },
    localLimit(60_000),
  );
});

describe("bkit worktrees setup — mint (create)", () => {
  it("cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev", async () => {
    const f = fixture();
    // A bare `git fetch origin dev` would write only FETCH_HEAD here and leave origin/dev stale.
    git(f.repo, "config", "remote.origin.fetch", "+refs/heads/none:refs/remotes/origin/none");
    const tip = advanceDev(f, "b.txt", "new\n");
    expect(git(f.repo, "rev-parse", "origin/dev")).not.toBe(tip);

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      worktreePath: wtOf(f),
      repoRoot: f.repo,
      branch: `feat/${FID}`,
      mode: "created",
      owned: true,
      rebaseConflict: false,
      sentinel: null,
      baseSha: tip,
      installed: true,
    });
    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(tip);
    expect(fs.existsSync(path.join(wtOf(f), "docs/plans", MONTH, "logs", FID))).toBe(true);
    expect(fs.existsSync(marker(f))).toBe(true);
    // The marker lives in the git common dir, never inside the worktree.
    expect(marker(f).startsWith(path.join(f.repo, ".git"))).toBe(true);
    expect(installCalls()).toBe(`${wtOf(f)} install --frozen-lockfile`);
  });

  it("cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead", async () => {
    const f = fixture();
    fs.writeFileSync(path.join(f.repo, "held.txt"), "unpushed\n");
    git(f.repo, "add", "held.txt");
    git(f.repo, "commit", "-q", "-m", "held on local dev");
    const tip = git(f.repo, "rev-parse", "origin/dev");

    const r = await setup(f.repo, "plan", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ mode: "created", baseRef: "origin/dev", baseSha: tip });
    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(tip);
    expect(fs.existsSync(path.join(wtOf(f), "held.txt"))).toBe(false);
    expect(r.err).toContain("basing this plan branch on origin/dev");
  });

  it("cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so", async () => {
    const f = fixture();
    fs.writeFileSync(path.join(f.repo, "held.txt"), "unpushed\n");
    git(f.repo, "add", "held.txt");
    git(f.repo, "commit", "-q", "-m", "held on local dev");
    const local = git(f.repo, "rev-parse", "dev");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ mode: "created", baseRef: "dev", baseSha: local });
    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(local);
    expect(fs.existsSync(path.join(wtOf(f), "held.txt"))).toBe(true);
    expect(r.err).toContain("local dev is 1 commit(s) ahead of origin/dev");
  });

  it("stays on origin/dev when local dev has diverged from it, and says so", async () => {
    const f = fixture();
    git(f.repo, "commit", "-q", "--allow-empty", "-m", "local only");
    const tip = advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ baseRef: "origin/dev", baseSha: tip });
    expect(r.err).toContain("have diverged");
  });

  it("runs direnv allow on a .envrc identical to the main checkout's", async () => {
    const f = fixture();
    fs.writeFileSync(path.join(f.seed, ".envrc"), "dotenv_if_exists .bkit/.env\n");
    git(f.seed, "add", ".envrc");
    git(f.seed, "commit", "-q", "-m", "envrc");
    git(f.seed, "push", "-q", "origin", "HEAD:dev");
    git(f.repo, "pull", "-q", "origin", "dev");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.json.direnvAllowed).toBe(true);
    expect(direnvCalls()).toBe(`${wtOf(f)} allow ${wtOf(f)}`);
  });

  it("leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures", async () => {
    const f = fixture();
    fs.writeFileSync(path.join(f.seed, ".envrc"), "export A=1\n");
    git(f.seed, "add", ".envrc");
    git(f.seed, "commit", "-q", "-m", "envrc");
    git(f.seed, "push", "-q", "origin", "HEAD:dev");
    // The main checkout's dev is behind, so it has no .envrc at all.
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.direnvAllowed).toBe(false);
    expect(r.err).toContain("differs from the main checkout's");
    expect(direnvCalls()).toBe("");

    fs.writeFileSync(path.join(f.repo, ".envrc"), "export A=1\n");
    process.env.DIRENV_EXIT = "1";
    git(wtOf(f), "commit", "-q", "--allow-empty", "-m", "feature");
    const again = await setup(f.repo, "build", "--worktrees");
    expect(again.code).toBe(0);
    expect(again.json).toMatchObject({ mode: "resumed", direnvAllowed: false });
    expect(again.err).toContain("direnv allow failed (exit 1)");
  });

  it("setup with an .envrc differing from the main checkout's reports that the push will block", async () => {
    const f = fixture();
    fs.writeFileSync(path.join(f.seed, ".envrc"), "export A=1\n");
    git(f.seed, "add", ".envrc");
    git(f.seed, "commit", "-q", "-m", "envrc");
    git(f.seed, "push", "-q", "origin", "HEAD:dev");
    // The main checkout's dev is behind, so its .envrc differs (it has none).
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.json.direnvAllowed).toBe(false);
    expect(direnvCalls()).toBe("");
    expect(r.err).toContain("push will block");
    expect(r.err).toContain("direnv allow");
  });

  it("copies the configured list, narrates each missing entry, and nothing outside it", async () => {
    const f = fixture();
    fs.mkdirSync(path.join(f.repo, "apps/web"), { recursive: true });
    fs.writeFileSync(path.join(f.repo, "apps/web/.env.preview"), "X=1\n");
    fs.mkdirSync(path.join(f.repo, ".vale/styles/write-good"), { recursive: true });
    fs.writeFileSync(path.join(f.repo, ".vale/styles/write-good/a.yml"), "x\n");
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.json.copied).toEqual([".env"]);
    expect(r.json.copyMissing).toEqual([".env.local"]);
    expect(r.err).toContain(".env.local is not in the main checkout");
    expect(fs.readFileSync(path.join(wtOf(f), ".env"), "utf-8")).toBe("SECRET=1\n");
    expect(fs.existsSync(path.join(wtOf(f), "apps/web/.env.preview"))).toBe(false);
    expect(fs.existsSync(path.join(wtOf(f), ".vale/styles/write-good"))).toBe(false);
  });

  it("reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off", async () => {
    const f = fixture();
    fs.writeFileSync(
      path.join(f.repo, "package.json"),
      JSON.stringify({
        bkit: { workflows: { worktrees: { copy: ["config/local", ".env"], install: false } } },
      }),
    );
    fs.mkdirSync(path.join(f.repo, "config/local"), { recursive: true });
    fs.writeFileSync(path.join(f.repo, "config/local/k.json"), "{}");
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.copied).toEqual(["config/local", ".env"]);
    expect(fs.existsSync(path.join(wtOf(f), "config/local/k.json"))).toBe(true);
    expect(r.json.installed).toBe(false);
    expect(installCalls()).toBe("");
  });

  it("links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in", async () => {
    const f = fixture();
    fs.mkdirSync(path.join(f.repo, ".bkit"), { recursive: true });
    fs.writeFileSync(path.join(f.repo, ".bkit/.env"), "BKIT_GH_TOKEN=tok\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ bkitEnv: "linked" });
    const env = path.join(wtOf(f), ".bkit/.env");
    expect(fs.lstatSync(env).isSymbolicLink()).toBe(true);
    expect(fs.readlinkSync(env)).toBe(path.join(f.repo, ".bkit/.env"));
    expect(fs.readFileSync(env, "utf-8")).toBe("BKIT_GH_TOKEN=tok\n");
  });

  it("creates no .bkit/.env and reports none when the main checkout has none", async () => {
    const f = fixture();

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ bkitEnv: "none" });
    expect(fs.existsSync(path.join(wtOf(f), ".bkit/.env"))).toBe(false);
  });

  it.each(["design", "plan"])("%s installs dependencies like build and debug", async (workflow) => {
    const f = fixture();
    const r = await setup(f.repo, workflow, "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ mode: "created", owned: true, installed: true });
    expect(installCalls()).toBe(`${wtOf(f)} install --frozen-lockfile`);
  });

  it.each(["design", "plan"])("%s stops on a failed install (5)", async (workflow) => {
    const f = fixture();
    process.env.STUB_EXIT = "1";
    const r = await setup(f.repo, workflow, "--worktrees");
    expect(r.code).toBe(5);
    expect(r.json).toMatchObject({ mode: "created", installed: false });
  });

  it("adds the existing local feat/{fid} rather than cutting a new one", async () => {
    const f = fixture();
    git(f.repo, "branch", `feat/${FID}`);
    git(f.repo, "commit", "-q", "--allow-empty", "-m", "on dev only");
    const featSha = git(f.repo, "rev-parse", `feat/${FID}`);
    const r = await setup(f.repo, "plan", "--worktrees");
    expect(r.json.mode).toBe("created");
    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(featSha);
  });

  it("tracks origin/feat/{fid} when only the remote has it", async () => {
    const f = fixture();
    git(f.seed, "commit", "-q", "--allow-empty", "-m", "feature work");
    git(f.seed, "push", "-q", "origin", `HEAD:feat/${FID}`);
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.json.mode).toBe("created");
    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(git(f.seed, "rev-parse", "HEAD"));
    expect(git(wtOf(f), "rev-parse", "--abbrev-ref", "@{upstream}")).toBe(`origin/feat/${FID}`);
  });

  it("fails without minting when origin cannot be reached", async () => {
    const f = fixture();
    git(f.repo, "remote", "set-url", "origin", path.join(f.repo, "..", "gone.git"));
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(4);
    expect(fs.existsSync(wtOf(f))).toBe(false);
  });

  it("reports a failed install with its own exit code, after the worktree is ready", async () => {
    const f = fixture();
    process.env.STUB_EXIT = "1";
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(5);
    expect(r.json).toMatchObject({ mode: "created", installed: false });
    expect(installCalls()).toBe(`${wtOf(f)} install --frozen-lockfile`);
  });

  /**
   * Replace the shared package-manager stub with `body`, after it records each
   * call with the `CI` it was given and whether `node_modules` is there. `CI` is
   * unset for the test, because a CI runner already sets it.
   */
  function stubPnpmRecordingCi(body: string): void {
    vi.stubEnv("CI", undefined);
    const modules = "$([ -e node_modules ] && echo present || echo absent)";
    fs.writeFileSync(
      path.join(path.dirname(stubLog), PACKAGE_RUNNER),
      `#!/bin/sh\necho "$PWD $* CI=\${CI-unset} node_modules=${modules}" >> "${stubLog}"\n${body}\n`,
    );
  }
  const noTty = "echo ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
  /** Shell test that holds from the second call of the stub on. */
  const repeated = () => `[ $(wc -l < "${stubLog}") -gt 1 ]`;
  /** What the stub records for a call with no `CI` and no `node_modules`. */
  const cleanCall = (wt: string) => `${wt} install --frozen-lockfile CI=unset node_modules=absent`;

  it("setup removes its own node_modules and repeats the install without CI when pnpm has no terminal", async () => {
    const f = fixture();
    stubPnpmRecordingCi(`${repeated()} && exit 0\nmkdir -p node_modules/pkg\n${noTty}\nexit 1`);
    const r = await setup(f.repo, "build", "--worktrees");
    expect(installCalls().split("\n")).toEqual([cleanCall(wtOf(f)), cleanCall(wtOf(f))]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ mode: "created", installed: true });
    expect(process.env.CI).toBeUndefined();
    const notice = r.err
      .split("\n")
      .filter((line) => /node_modules/.test(line))
      .find((line) => /rebuil/i.test(line));
    expect(notice).toMatch(/terminal|TTY/i);
  });

  it("setup exits 5 when the repeated install fails too", async () => {
    const f = fixture();
    stubPnpmRecordingCi(`mkdir -p node_modules\n${noTty} >&2\nexit 1`);
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(5);
    expect(r.json).toMatchObject({ mode: "created", installed: false });
    expect(installCalls().split("\n")).toEqual([cleanCall(wtOf(f)), cleanCall(wtOf(f))]);
    expect(r.err).toContain("ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY");
  });

  it("an install with a time limit repeats once inside the same limit", () => {
    const wt = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-limit-")));
    dirs.push(wt);
    // The first try uses 2s of the 5s limit; the second needs 4s: more than is
    // left, less than the whole limit.
    stubPnpmRecordingCi(
      `${repeated()} && { sleep 4; exit 0; }\nmkdir -p node_modules\nsleep 2\n${noTty}\nexit 1`,
    );
    const status = install(wt, () => {}, { timeoutMs: 5000 });
    expect(status).toBe(124);
    expect(installCalls().split("\n")).toEqual([cleanCall(wt), cleanCall(wt)]);
    expect(process.env.CI).toBeUndefined();
  });

  it("reports a package manager that could not run (127) apart from a failed install", async () => {
    const f = fixture();
    process.env.STUB_EXIT = "127";
    const r = await setup(f.repo, "ship", "--worktrees");
    expect(r.code).toBe(6);
    expect(r.err).toContain("could not run");
  });

  /** A fresh folder under the system temp directory, removed after the test. */
  function scratchDir(prefix: string): string {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
    dirs.push(dir);
    return dir;
  }

  it("an install does not repeat when the worktree has no node_modules", () => {
    const wt = scratchDir("bkit-wt-bare-");
    stubPnpmRecordingCi(`${noTty}\nexit 1`);
    const logged: string[] = [];
    const status = install(wt, (m) => logged.push(m));
    expect(installCalls().split("\n")).toEqual([cleanCall(wt)]);
    expect(status).toBe(1);
    const notice = logged.filter((line) => /node_modules/.test(line)).join("\n");
    expect(notice).toMatch(/not exist|missing|no node_modules|absent/i);
  });

  it("setup does not repeat the install when node_modules is a link", async () => {
    const f = fixture();
    const outside = scratchDir("bkit-wt-outside-");
    fs.writeFileSync(path.join(outside, "keep.txt"), "keep\n");
    stubPnpmRecordingCi(`ln -s "${outside}" node_modules\n${noTty}\nexit 1`);
    const r = await setup(f.repo, "build", "--worktrees");
    expect(installCalls().split("\n")).toEqual([cleanCall(wtOf(f))]);
    expect(r.code).toBe(5);
    expect(r.json).toMatchObject({ mode: "created", installed: false });
    const notice = r.err
      .split("\n")
      .filter((line) => /node_modules/.test(line))
      .join("\n");
    expect(notice).toMatch(/\blink\b|symlink/i);
    expect(fs.lstatSync(path.join(wtOf(f), "node_modules")).isSymbolicLink()).toBe(true);
    expect(fs.readFileSync(path.join(outside, "keep.txt"), "utf-8")).toBe("keep\n");
  });

  it("removing node_modules keeps a file outside the worktree that a link inside it points to", () => {
    const wt = scratchDir("bkit-wt-inner-");
    const outside = scratchDir("bkit-wt-outside-");
    const file = path.join(outside, "single.txt");
    const nested = path.join(outside, "folder", "nested.txt");
    fs.writeFileSync(file, "single\n");
    fs.mkdirSync(path.dirname(nested));
    fs.writeFileSync(nested, "nested\n");
    stubPnpmRecordingCi(
      [
        `${repeated()} && exit 0`,
        "mkdir node_modules",
        `ln -s "${file}" node_modules/file-link`,
        `ln -s "${path.dirname(nested)}" node_modules/folder-link`,
        noTty,
        "exit 1",
      ].join("\n"),
    );
    const status = install(wt, () => {});
    expect(installCalls().split("\n")).toEqual([cleanCall(wt), cleanCall(wt)]);
    expect(status).toBe(0);
    expect(fs.readFileSync(file, "utf-8")).toBe("single\n");
    expect(fs.readFileSync(nested, "utf-8")).toBe("nested\n");
  });

  it("an install does not repeat when node_modules cannot be removed", () => {
    const wt = scratchDir("bkit-wt-stuck-");
    fsFaults.refuseRemove = path.join(wt, "node_modules");
    stubPnpmRecordingCi(`mkdir -p node_modules\n${noTty}\nexit 1`);
    const logged: string[] = [];
    const status = install(wt, (m) => logged.push(m));
    expect(installCalls().split("\n")).toEqual([cleanCall(wt)]);
    expect(status).toBe(1);
    expect(logged.join("\n")).toContain("EPERM: operation not permitted, remove");
  });
});

describe("bkit worktrees setup — mint (resume)", () => {
  async function minted(workflow = "build") {
    const f = fixture();
    expect((await setup(f.repo, workflow, "--worktrees")).code).toBe(0);
    fs.rmSync(stubLog, { force: true });
    return f;
  }

  it("rebases onto origin/dev and clears a stale sentinel", async () => {
    const f = await minted();
    fs.writeFileSync(path.join(wtOf(f), "feature.txt"), "x\n");
    git(wtOf(f), "add", "feature.txt");
    git(wtOf(f), "commit", "-q", "-m", "feature");
    const logDir = path.join(wtOf(f), "docs/plans", MONTH, "logs", FID);
    fs.writeFileSync(path.join(logDir, ".rebase-failed"), "");
    const tip = advanceDev(f, "b.txt", "new\n");
    const before = git(wtOf(f), "rev-parse", "HEAD");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ mode: "resumed", sentinel: null, rebaseConflict: false });
    expect(git(wtOf(f), "rev-parse", "HEAD~1")).toBe(tip);
    // The rewrite is on the record: one engine-action row from the old tip to the new.
    const rebases = fs
      .readFileSync(path.join(logDir, "status.jsonl"), "utf-8")
      .split("\n")
      .filter((l) => l.includes('"type":"engine-action"'))
      .map((l) => JSON.parse(l) as { action: string; key: string; ref: string });
    expect(rebases).toMatchObject([
      { action: "rebase", key: `rebase/${before}`, ref: git(wtOf(f), "rev-parse", "HEAD") },
    ]);
    expect(fs.existsSync(path.join(logDir, ".rebase-failed"))).toBe(false);
    expect(installCalls()).toBe(`${wtOf(f)} install --frozen-lockfile`);
  });

  it.each(["build", "design"])(
    "%s: a conflict is left in progress for the resolver, with sentinel and log",
    async (workflow) => {
      const f = await minted(workflow);
      fs.writeFileSync(path.join(wtOf(f), "a.txt"), "feature\n");
      git(wtOf(f), "commit", "-q", "-am", "feature edit");
      advanceDev(f, "a.txt", "dev\n");

      const r = await setup(f.repo, workflow, "--worktrees");
      expect(r.code).toBe(3);
      expect(r.json).toMatchObject({ mode: "resumed", rebaseConflict: true, installed: false });
      const logDir = path.join(wtOf(f), "docs/plans", MONTH, "logs", FID);
      expect(r.json.sentinel).toBe(path.join(logDir, ".rebase-failed"));
      expect(fs.existsSync(r.json.sentinel)).toBe(true);
      // Held outside the tree until `branches rebase` writes the run's log.
      expect(fs.existsSync(path.join(logDir, "rebase-resolve-log.md"))).toBe(false);
      expect(fs.readFileSync(rebaseNoteFile(wtOf(f))!, "utf-8")).toContain(
        "rebase onto origin/dev stopped",
      );
      expect(git(wtOf(f), "diff", "--name-only", "--diff-filter=U")).toBe("a.txt");
      expect(installCalls()).toBe("");

      // Still mid-rebase on a re-run: the same answer, not a second rebase.
      const again = await setup(f.repo, workflow, "--worktrees");
      expect(again.code).toBe(3);
      expect(again.err).toContain("already in progress");

      const debug = await setup(f.repo, "debug", "--worktrees");
      expect(debug.code).toBe(3);
      expect(debug.json).toMatchObject({ rebaseConflict: true, installed: false });
      expect(debug.err).toContain("already in progress");

      // Once resolved, a re-run clears the sentinel.
      fs.writeFileSync(path.join(wtOf(f), "a.txt"), "resolved\n");
      git(wtOf(f), "add", "a.txt");
      expect(
        spawnSync("git", ["-c", "core.editor=true", "rebase", "--continue"], { cwd: wtOf(f) })
          .status,
      ).toBe(0);
      const after = await setup(f.repo, workflow, "--worktrees");
      expect(after.code).toBe(0);
      expect(fs.existsSync(path.join(logDir, ".rebase-failed"))).toBe(false);
    },
  );

  it.each(["build", "plan", "design"])(
    "%s: a branch that tracks its rebase log can continue the paused rebase",
    async (workflow) => {
      const f = await minted(workflow);
      const logDir = path.join(wtOf(f), "docs/plans", MONTH, "logs", FID);
      const log = path.join(logDir, "rebase-resolve-log.md");
      fs.writeFileSync(log, "earlier run\n");
      git(wtOf(f), "add", log);
      git(wtOf(f), "commit", "-q", "-m", "an earlier run's log");
      fs.writeFileSync(path.join(wtOf(f), "a.txt"), "feature\n");
      git(wtOf(f), "commit", "-q", "-am", "feature edit");
      advanceDev(f, "a.txt", "dev\n");

      const r = await setup(f.repo, workflow, "--worktrees");
      expect(r.code).toBe(3);
      // Only the conflict: no tracked file changed while the rebase is paused.
      expect(git(wtOf(f), "status", "--porcelain", "--untracked-files=no")).toBe("UU a.txt");
      expect(fs.readFileSync(log, "utf-8")).toBe("earlier run\n");
      const again = await setup(f.repo, "debug", "--worktrees");
      expect(again.code).toBe(3);
      expect(git(wtOf(f), "status", "--porcelain", "--untracked-files=no")).toBe("UU a.txt");

      fs.writeFileSync(path.join(wtOf(f), "a.txt"), "resolved\n");
      git(wtOf(f), "add", "a.txt");
      const cont = spawnSync("git", ["-c", "core.editor=true", "rebase", "--continue"], {
        cwd: wtOf(f),
        encoding: "utf-8",
      });
      expect(cont.stderr).not.toContain("You must edit all merge conflicts");
      expect(cont.status).toBe(0);
    },
  );

  describe("a plan-closed branch with a leftover push", () => {
    const PLAN_LOG = `docs/plans/${MONTH}/logs/${FID}/plan-v2-reviewed.md`;
    const RULE = "plan file of this feature";

    async function branchesRebase(cwd: string) {
      const out: string[] = [];
      const err: string[] = [];
      const code = await runCommand(["branches", "rebase", "--json"], [branchesCommand], {
        classicVerbs: new Set(),
        cwd,
        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
      });
      return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
    }

    /** The branch holds its own plan log and pushed it; the plan close then put its copy on dev. */
    function leftoverPush(f: Fixture, branchFiles: Record<string, string>) {
      for (const [rel, body] of Object.entries(branchFiles)) {
        fs.mkdirSync(path.dirname(path.join(wtOf(f), rel)), { recursive: true });
        fs.writeFileSync(path.join(wtOf(f), rel), body);
        git(wtOf(f), "add", "-f", rel);
      }
      git(wtOf(f), "commit", "-q", "-m", "plan: branch copy");
      expect(g(wtOf(f), "push", "-q", "origin", `HEAD:refs/heads/feat/${FID}`).status).toBe(0);
    }

    it("a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts", async () => {
      const f = await minted();
      leftoverPush(f, { [PLAN_LOG]: "branch copy\n" });
      advanceDev(f, PLAN_LOG, "dev copy\n");

      const stopped = await setup(f.repo, "build", "--worktrees");
      expect(stopped.code).toBe(3);
      expect(stopped.json).toMatchObject({ rebaseConflict: true });
      expect(git(wtOf(f), "diff", "--name-only", "--diff-filter=U")).toBe(PLAN_LOG);

      const rebased = await branchesRebase(wtOf(f));
      expect(rebased.code, rebased.err).toBe(0);
      expect(rebased.json).toMatchObject({
        outcome: "resolved",
        resolved: [{ path: PLAN_LOG, how: "dev" }],
        refused: null,
      });
      expect(rebased.err).toContain(`RESOLVED ${PLAN_LOG} — took the rebase target's copy`);
      expect(fs.readFileSync(path.join(wtOf(f), PLAN_LOG), "utf-8")).toBe("dev copy\n");

      const started = await setup(f.repo, "build", "--worktrees");
      expect(started.code, started.err).toBe(0);
      expect(started.json).toMatchObject({ mode: "resumed", rebaseConflict: false });
    });

    it("a code conflict beside the plan logs still stops the start, and the reason names the rule", async () => {
      const f = await minted();
      leftoverPush(f, { [PLAN_LOG]: "branch copy\n", "a.txt": "feature\n" });
      advanceDev(f, "a.txt", "dev\n");
      advanceDev(f, PLAN_LOG, "dev copy\n");

      const stopped = await setup(f.repo, "build", "--worktrees");
      expect(stopped.code).toBe(3);
      expect(stopped.json).toMatchObject({ rebaseConflict: true });
      expect(fs.existsSync(stopped.json.sentinel)).toBe(true);

      const rebased = await branchesRebase(wtOf(f));
      expect(rebased.code).toBe(3);
      expect(rebased.json).toMatchObject({ outcome: "refused", refused: "a.txt", aborted: true });
      expect(rebased.json.reason).toContain(RULE);
      expect(fs.existsSync(stopped.json.sentinel)).toBe(true);
    });
  });

  it("rebases onto local dev while it is ahead of origin/dev, without rewriting its commits", async () => {
    const f = await minted();
    git(wtOf(f), "commit", "-q", "--allow-empty", "-m", "feature");
    git(f.repo, "commit", "-q", "--allow-empty", "-m", "held on local dev");
    const local = git(f.repo, "rev-parse", "dev");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ mode: "resumed", baseRef: "dev", baseSha: local });
    expect(git(wtOf(f), "rev-parse", "HEAD~1")).toBe(local);
  });

  it("refuses a resumed design / plan worktree whose branch carries unpushed dev work", async () => {
    const f = await minted("plan");
    fs.writeFileSync(path.join(f.repo, "held.txt"), "unpushed\n");
    git(f.repo, "add", "held.txt");
    git(f.repo, "commit", "-q", "-m", "held on local dev");
    const tip = git(f.repo, "rev-parse", "--short", "dev");
    git(wtOf(f), "rebase", "-q", "dev");

    const r = await setup(f.repo, "plan", "--worktrees");
    expect(r.code).toBe(7);
    expect(r.err).toContain("1 commit(s) of unpushed dev");
    expect(r.err).toContain(`tip ${tip}`);
    expect(r.err).toContain("this branch cannot land");
    expect(r.err).toContain("git log --oneline origin/dev..dev");

    // The same worktree resumes for build, whose PR carries dev's work by design.
    const build = await setup(f.repo, "build", "--worktrees");
    expect(build.code).toBe(0);
    expect(build.json).toMatchObject({ mode: "resumed" });
  });

  it.each(["b.txt", "a.txt"])(
    "debug preserves failed CI ancestry when dev changes %s",
    async (upstreamFile) => {
      const f = await minted();
      fs.writeFileSync(path.join(wtOf(f), "a.txt"), "failed feature\n");
      git(wtOf(f), "add", "a.txt");
      git(wtOf(f), "commit", "-qm", "failed CI head");
      const failedHead = git(wtOf(f), "rev-parse", "HEAD");
      advanceDev(f, upstreamFile, "upstream change\n");
      fs.writeFileSync(path.join(wtOf(f), "pending.txt"), "pending work\n");

      for (let attempt = 0; attempt < 2; attempt++) {
        const r = await setup(f.repo, "debug", "--worktrees");
        expect(r.code).toBe(0);
        expect(r.json).toMatchObject({
          mode: "resumed",
          sentinel: null,
          rebaseConflict: false,
          carriedSha: null,
        });
        expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(failedHead);
        expect(g(wtOf(f), "merge-base", "--is-ancestor", failedHead, "HEAD").status).toBe(0);
        expect(fs.readFileSync(path.join(wtOf(f), "a.txt"), "utf8")).toBe("failed feature\n");
        expect(fs.readFileSync(path.join(wtOf(f), "pending.txt"), "utf8")).toBe("pending work\n");
        expect(r.json.installed).toBe(true);
      }
    },
  );

  it.each(["build"])(
    "%s: commits a failed ship's leftovers, drops the logs dev already holds, then rebases",
    async (workflow) => {
      const f = await minted();
      const rel = `docs/plans/${MONTH}/logs/${FID}`;
      const logDir = path.join(wtOf(f), rel);
      fs.writeFileSync(
        path.join(logDir, "status.jsonl"),
        `${JSON.stringify({ type: "workflow-started", workflow: "ship", at: "2026-10-22T06:51:49Z" })}\n` +
          `${JSON.stringify({ type: "workflow-failed", workflow: "ship", at: "2026-10-22T07:17:00Z" })}\n`,
      );
      fs.writeFileSync(path.join(logDir, "ship-summary.md"), "worktree copy\n");
      fs.writeFileSync(path.join(wtOf(f), "a.txt"), "ship doc edit\n");
      // The flush landed the ship log on dev; the worktree's copy has drifted from it.
      fs.mkdirSync(path.join(f.seed, rel), { recursive: true });
      const tip = advanceDev(f, `${rel}/ship-summary.md`, "landed copy\n");

      const r = await setup(f.repo, workflow, "--worktrees");
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({
        mode: "resumed",
        sentinel: null,
        carriedDropped: [`${rel}/ship-summary.md`],
        carriedAside: ["a.txt"],
      });
      expect(r.json.asidePatch).toMatch(/set-aside\/[^/]+\/leftovers\.patch$/);
      expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).not.toContain("a.txt");
      expect(r.err).toContain("committed the failed ship record left uncommitted");
      expect(git(wtOf(f), "log", "-1", "--format=%s")).toBe(
        `chore(${FID}): carry the failed ship record left uncommitted bkit`,
      );
      expect(r.json.carriedSha).toBe(git(wtOf(f), "rev-parse", "HEAD"));
      expect(git(wtOf(f), "rev-parse", "HEAD~1")).toBe(tip);
      // Only the .env setup copied in and the rebase's engine-action row stay out of the commit.
      expect(git(wtOf(f), "status", "--porcelain")).toBe(`M ${rel}/status.jsonl\n?? .env`);
      expect(fs.readFileSync(path.join(logDir, "status.jsonl"), "utf-8")).toContain(
        '"action":"rebase"',
      );
      expect(fs.readFileSync(path.join(logDir, "ship-summary.md"), "utf-8")).toBe("landed copy\n");
      expect(fs.readFileSync(path.join(wtOf(f), "a.txt"), "utf-8")).toBe("base\n");
      expect(fs.readFileSync(r.json.asidePatch, "utf-8")).toContain("ship doc edit");
    },
  );

  /** Commit `files` (path -> content) in the worktree: the tracked state a failed run started from. */
  function commitTracked(f: Fixture, files: Record<string, string | Buffer>) {
    for (const [rel, body] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(wtOf(f), rel)), { recursive: true });
      fs.writeFileSync(path.join(wtOf(f), rel), body);
    }
    git(wtOf(f), "add", "--", ...Object.keys(files));
    git(wtOf(f), "commit", "-q", "-m", "tracked");
  }
  const recordRel = `docs/plans/${MONTH}/logs/${FID}`;
  const outboxOf = (f: Fixture) => path.join(f.repo, ".git", "bkit-outbox", FID);
  /** Status lines other than the copied .env and the rebase's own status row. */
  const strayStatus = (f: Fixture) =>
    git(wtOf(f), "status", "--porcelain")
      .split("\n")
      .filter((l) => l !== "" && !l.endsWith(" .env") && !l.endsWith("status.jsonl"));
  /** The patch applied on a detached checkout of `before` (HEAD ahead of the carry commit); returns that folder. */
  function applyOn(f: Fixture, before: string, patch: string) {
    const scratch = path.join(
      path.dirname(f.repo),
      `scratch-${path.basename(patch)}-${dirs.length}`,
    );
    expect(g(f.repo, "worktree", "add", "--detach", scratch, before).status).toBe(0);
    const applied = g(scratch, "apply", patch);
    expect(applied.stderr).toBe("");
    expect(applied.status).toBe(0);
    return scratch;
  }

  it("build: a resume after a refused step commits the run record only and sets the source edits aside", async () => {
    const f = await minted();
    commitTracked(f, { "src/app.ts": "export const a = 1;\n", "src/app.test.ts": "test one\n" });
    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "export const a = 2;\n");
    fs.writeFileSync(path.join(wtOf(f), "src/app.test.ts"), "test two\n");
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");
    const before = git(wtOf(f), "rev-parse", "HEAD");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
      `${recordRel}/build-notes.md`,
    );
    expect(r.json.carriedAside.slice().sort()).toEqual(["src/app.test.ts", "src/app.ts"]);
    expect(r.json.asidePatch.startsWith(path.join(outboxOf(f), "set-aside"))).toBe(true);
    expect(path.basename(r.json.asidePatch)).toBe("leftovers.patch");
    expect(fs.statSync(r.json.asidePatch).mode & 0o777).toBe(0o600);
    expect(r.err).toContain("src/app.ts");
    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe(
      "export const a = 1;\n",
    );
    expect(fs.readFileSync(path.join(wtOf(f), "src/app.test.ts"), "utf-8")).toBe("test one\n");
    expect(strayStatus(f)).toEqual([]);
    const scratch = applyOn(f, before, r.json.asidePatch);
    expect(fs.readFileSync(path.join(scratch, "src/app.ts"), "utf-8")).toBe(
      "export const a = 2;\n",
    );
  });

  it("build: an untracked source file left by a failed run is set aside and removed from the tree", async () => {
    const f = await minted();
    fs.writeFileSync(path.join(wtOf(f), "fresh.ts"), "export {};\n");
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.carriedAside).toEqual(["fresh.ts"]);
    expect(fs.existsSync(path.join(wtOf(f), "fresh.ts"))).toBe(false);
    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).not.toContain("fresh.ts");
    expect(git(wtOf(f), "ls-files", "fresh.ts")).toBe("");
    expect(fs.readFileSync(r.json.asidePatch, "utf-8")).toContain("export {};");
    expect(strayStatus(f)).toEqual([]);
  });

  it("build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree", async () => {
    const f = await minted();
    commitTracked(f, { "src/keep.ts": "keep\n", "src/gone.ts": "gone\n", "src/edit.ts": "v1\n" });
    fs.writeFileSync(path.join(wtOf(f), "src/edit.ts"), "v2\n");
    fs.rmSync(path.join(wtOf(f), "src/gone.ts"));
    fs.writeFileSync(path.join(wtOf(f), "src/new.ts"), "new file\n");
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");
    const before = git(wtOf(f), "rev-parse", "HEAD");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(fs.existsSync(r.json.asidePatch)).toBe(true);
    // The deletion is undone in the tree as well.
    expect(fs.readFileSync(path.join(wtOf(f), "src/gone.ts"), "utf-8")).toBe("gone\n");
    const scratch = applyOn(f, before, r.json.asidePatch);
    expect(fs.readFileSync(path.join(scratch, "src/edit.ts"), "utf-8")).toBe("v2\n");
    expect(fs.existsSync(path.join(scratch, "src/gone.ts"))).toBe(false);
    expect(fs.readFileSync(path.join(scratch, "src/new.ts"), "utf-8")).toBe("new file\n");
    expect(fs.readFileSync(path.join(scratch, "src/keep.ts"), "utf-8")).toBe("keep\n");
  });

  it("build: a leftover binary file is held byte for byte in the patch and restored", async () => {
    const f = await minted();
    const original = Buffer.from([0, 1, 2, 3, 255, 254, 0, 9]);
    const edited = Buffer.from([0, 255, 128, 0, 7, 7, 0, 1, 2]);
    const fresh = Buffer.from([0, 0, 255, 1, 0, 200, 13, 10, 0]);
    commitTracked(f, { "assets/tracked.bin": original });
    fs.writeFileSync(path.join(wtOf(f), "assets/tracked.bin"), edited);
    fs.writeFileSync(path.join(wtOf(f), "assets/fresh.bin"), fresh);
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");
    const before = git(wtOf(f), "rev-parse", "HEAD");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.carriedAside.slice().sort()).toEqual(["assets/fresh.bin", "assets/tracked.bin"]);
    expect(fs.readFileSync(path.join(wtOf(f), "assets/tracked.bin")).equals(original)).toBe(true);
    expect(fs.existsSync(path.join(wtOf(f), "assets/fresh.bin"))).toBe(false);
    const scratch = applyOn(f, before, r.json.asidePatch);
    expect(fs.readFileSync(path.join(scratch, "assets/tracked.bin")).equals(edited)).toBe(true);
    expect(fs.readFileSync(path.join(scratch, "assets/fresh.bin")).equals(fresh)).toBe(true);
  });

  it("build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed", async () => {
    const f = await minted();
    fs.mkdirSync(path.join(wtOf(f), "newdir/sub"), { recursive: true });
    fs.writeFileSync(path.join(wtOf(f), "newdir/sub/file.ts"), "deep\n");
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.carriedAside).toEqual(["newdir/sub/file.ts"]);
    expect(fs.existsSync(path.join(wtOf(f), "newdir/sub/file.ts"))).toBe(false);
    expect(fs.existsSync(path.join(wtOf(f), "newdir"))).toBe(false);
    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).not.toContain("newdir");
    expect(fs.readFileSync(r.json.asidePatch, "utf-8")).toContain("deep");
  });

  it("build: a leftover in a path with a space is set aside", async () => {
    const f = await minted();
    commitTracked(f, { "src/other file.ts": "one\n" });
    fs.writeFileSync(path.join(wtOf(f), "src/other file.ts"), "two\n");
    fs.writeFileSync(path.join(wtOf(f), "src/my file.ts"), "spaced\n");
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");
    const before = git(wtOf(f), "rev-parse", "HEAD");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.carriedAside.slice().sort()).toEqual(["src/my file.ts", "src/other file.ts"]);
    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
      `${recordRel}/build-notes.md`,
    );
    expect(fs.existsSync(path.join(wtOf(f), "src/my file.ts"))).toBe(false);
    expect(fs.readFileSync(path.join(wtOf(f), "src/other file.ts"), "utf-8")).toBe("one\n");
    const scratch = applyOn(f, before, r.json.asidePatch);
    expect(fs.readFileSync(path.join(scratch, "src/my file.ts"), "utf-8")).toBe("spaced\n");
    expect(fs.readFileSync(path.join(scratch, "src/other file.ts"), "utf-8")).toBe("two\n");
  });

  it("build: a resume with no leftover outside the record writes no patch and says so", async () => {
    const f = await minted();
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.carriedAside).toEqual([]);
    expect(r.json.asidePatch).toBeNull();
    expect(r.json.carriedSha).toBe(git(wtOf(f), "rev-parse", "HEAD"));
    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
      `${recordRel}/build-notes.md`,
    );
    expect(fs.existsSync(path.join(outboxOf(f), "set-aside"))).toBe(false);
  });

  it("build: a patch that cannot be written stops the resume with the tree as it found it", async () => {
    const f = await minted();
    commitTracked(f, { "src/app.ts": "one\n" });
    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
    fs.writeFileSync(path.join(wtOf(f), "src/fresh.ts"), "fresh\n");
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");
    fs.mkdirSync(outboxOf(f), { recursive: true });
    fs.writeFileSync(path.join(outboxOf(f), "set-aside"), "in the way\n");
    const head = git(wtOf(f), "rev-parse", "HEAD");
    const snapshot = () =>
      git(wtOf(f), "status", "--porcelain")
        .split("\n")
        .filter((l) => !l.includes(".rebase-failed"))
        .join("\n");
    const statusBefore = snapshot();

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(9);
    expect(r.json.carriedSha).toBeNull();
    expect(r.err).toMatch(/set-aside/);
    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(head);
    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe("two\n");
    expect(fs.readFileSync(path.join(wtOf(f), "src/fresh.ts"), "utf-8")).toBe("fresh\n");
    expect(fs.readFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "utf-8")).toBe(
      "record\n",
    );
    expect(snapshot()).toBe(statusBefore);
  });

  it("build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff)", async () => {
    const f = await minted();
    commitTracked(f, { "src/app.ts": "export const a = 1;\n" });
    git(f.repo, "config", "diff.external", "/bin/echo");
    git(f.repo, "config", "diff.noprefix", "true");
    git(f.repo, "config", "color.diff", "always");
    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "export const a = 2;\n");
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");
    const before = git(wtOf(f), "rev-parse", "HEAD");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.carriedAside).toEqual(["src/app.ts"]);
    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe(
      "export const a = 1;\n",
    );
    const scratch = applyOn(f, before, r.json.asidePatch);
    expect(fs.readFileSync(path.join(scratch, "src/app.ts"), "utf-8")).toBe(
      "export const a = 2;\n",
    );
  });

  it("build: a leftover with a textconv diff driver is set aside byte for byte", async () => {
    const f = await minted();
    const driver = path.join(path.dirname(f.repo), "upper.sh");
    fs.writeFileSync(driver, '#!/bin/sh\ntr a-z A-Z < "$1"\n');
    fs.chmodSync(driver, 0o755);
    commitTracked(f, {
      ".gitattributes": "*.lockb diff=lockb\n",
      "deps.lockb": "original lock\n",
    });
    git(f.repo, "config", "diff.lockb.textconv", driver);
    const edited = "edited lock bytes\n";
    fs.writeFileSync(path.join(wtOf(f), "deps.lockb"), edited);
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");
    const before = git(wtOf(f), "rev-parse", "HEAD");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.carriedAside).toEqual(["deps.lockb"]);
    expect(fs.readFileSync(path.join(wtOf(f), "deps.lockb"), "utf-8")).toBe("original lock\n");
    const scratch = applyOn(f, before, r.json.asidePatch);
    expect(fs.readFileSync(path.join(scratch, "deps.lockb"), "utf-8")).toBe(edited);
  });

  it("build: a staged leftover deleted from the tree never rides into the carry commit", async () => {
    const f = await minted();
    fs.mkdirSync(path.join(wtOf(f), "src"), { recursive: true });
    fs.writeFileSync(path.join(wtOf(f), "src/staged.ts"), "staged\n");
    git(wtOf(f), "add", "--", "src/staged.ts");
    fs.rmSync(path.join(wtOf(f), "src/staged.ts"));
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
      `${recordRel}/build-notes.md`,
    );
    expect(git(wtOf(f), "ls-files", "src/staged.ts")).toBe("");
  });

  it("build: a staged edit whose tree copy is back at HEAD is set aside, not committed", async () => {
    const f = await minted();
    commitTracked(f, { "src/app.ts": "one\n" });
    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
    git(wtOf(f), "add", "--", "src/app.ts");
    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "one\n");
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(git(wtOf(f), "show", "HEAD:src/app.ts")).toBe("one");
    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
      `${recordRel}/build-notes.md`,
    );
    expect(r.json.asidePatch).not.toBeNull();
    expect(fs.readFileSync(r.json.asidePatch, "utf-8")).toContain("+two");
  });

  it("build: a leftover nested git repository never crashes the resume and keeps its files", async () => {
    const f = await minted();
    commitTracked(f, { "src/app.ts": "one\n" });
    const nested = path.join(wtOf(f), "vendor/lib");
    fs.mkdirSync(nested, { recursive: true });
    expect(g(nested, "init", "-q").status).toBe(0);
    fs.writeFileSync(path.join(nested, "kept.txt"), "kept\n");
    expect(g(nested, "add", "kept.txt").status).toBe(0);
    expect(g(nested, "commit", "-q", "-m", "inner").status).toBe(0);
    fs.writeFileSync(path.join(nested, "wip.txt"), "work in progress\n");
    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(fs.readFileSync(path.join(nested, "wip.txt"), "utf-8")).toBe("work in progress\n");
    expect(r.json.carriedAside).toEqual(["src/app.ts"]);
    expect(r.err).toContain("vendor/lib/");
  });

  it.each([
    { kind: "ignored file", prepare: (cfg: string) => cfg },
    {
      kind: "nested repository",
      prepare: (cfg: string) => {
        const nested = path.join(cfg, "nested");
        fs.mkdirSync(nested);
        expect(g(nested, "init", "-q").status).toBe(0);
        expect(g(nested, "commit", "--allow-empty", "-qm", "nested").status).toBe(0);
        return nested;
      },
    },
  ])("build: restoring a file over a directory preserves a hidden $kind", async ({ prepare }) => {
    const f = await minted();
    const wt = wtOf(f);
    commitTracked(f, { cfg: "original\n", ".gitignore": "*.log\n" });
    const cfg = path.join(wt, "cfg");
    fs.unlinkSync(cfg);
    fs.mkdirSync(cfg);
    const hidden = prepare(cfg);
    const hiddenHead = git(hidden, "rev-parse", "HEAD");
    fs.writeFileSync(path.join(hidden, "precious.log"), "keep\n");
    fs.writeFileSync(path.join(cfg, "visible"), "also keep\n");
    const log = `${recordRel}/completed.md`;
    advanceDev(f, log, "landed\n");
    fs.writeFileSync(path.join(wt, log), "local record\n");
    writeRecordPlan(wt, "record\n");
    const head = git(wt, "rev-parse", "HEAD");
    const index = git(wt, "write-tree");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(9);
    expect(fs.readFileSync(path.join(hidden, "precious.log"), "utf8")).toBe("keep\n");
    expect(fs.readFileSync(path.join(cfg, "visible"), "utf8")).toBe("also keep\n");
    expect(fs.readFileSync(path.join(wt, log), "utf8")).toBe("local record\n");
    expect(git(hidden, "rev-parse", "HEAD")).toBe(hiddenHead);
    expect(git(wt, "write-tree")).toBe(index);
    expect(git(wt, "rev-parse", "HEAD")).toBe(head);
    expect(r.err).toContain("cfg/");
  });

  it("build: restoring a file over a fully saved directory succeeds", async () => {
    const f = await minted();
    const wt = wtOf(f);
    commitTracked(f, { cfg: "original\n" });
    const head = git(wt, "rev-parse", "HEAD");
    fs.unlinkSync(path.join(wt, "cfg"));
    fs.mkdirSync(path.join(wt, "cfg"));
    fs.writeFileSync(path.join(wt, "cfg/visible"), "keep\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code, r.err).toBe(0);
    expect(fs.readFileSync(path.join(wt, "cfg"), "utf8")).toBe("original\n");
    const scratch = applyOn(f, head, r.json.asidePatch);
    expect(fs.readFileSync(path.join(scratch, "cfg/visible"), "utf8")).toBe("keep\n");
  });

  it("build: a partial set-aside reports its recovery patch and retains ignore rules", async () => {
    const f = await minted();
    const wt = wtOf(f);
    const head = git(wt, "rev-parse", "HEAD");
    for (const [file, body] of Object.entries({
      ".gitignore": "*.log\n",
      "precious.log": "hidden\n",
      first: "one\n",
      second: "two\n",
    }))
      fs.writeFileSync(path.join(wt, file), body);
    fsFaults.refuseRemove = path.join(wt, "second");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(9);
    expect(fs.existsSync(path.join(wt, "first"))).toBe(false);
    expect(r.json.asidePatch).toEqual(expect.any(String));
    expect(r.json.carriedAside.sort()).toEqual(["first", "second"]);
    const scratch = applyOn(f, head, r.json.asidePatch);
    expect(fs.readFileSync(path.join(scratch, "first"), "utf8")).toBe("one\n");
    expect(fs.readFileSync(path.join(scratch, "second"), "utf8")).toBe("two\n");
    expect(g(wt, "check-ignore", "-q", "precious.log").status).toBe(0);
    expect(fs.readFileSync(path.join(wt, "precious.log"), "utf8")).toBe("hidden\n");
  });

  async function withSubmodule() {
    const f = await minted();
    const wt = wtOf(f);
    expect(
      g(wt, "-c", "protocol.file.allow=always", "submodule", "add", "-q", f.seed, "lib").status,
    ).toBe(0);
    expect(g(wt, "commit", "-qm", "track submodule").status).toBe(0);
    const sub = path.join(wt, "lib");
    return { f, wt, sub, original: git(sub, "rev-parse", "HEAD") };
  }

  it.each([
    { kind: "alone", files: [] },
    { kind: "beside a source edit", files: ["a.txt"] },
  ])("build: saves an ignored submodule commit $kind", async ({ files }) => {
    const { f, wt, sub, original } = await withSubmodule();
    expect(g(wt, "config", "submodule.lib.ignore", "all").status).toBe(0);
    expect(g(sub, "commit", "--allow-empty", "-qm", "move").status).toBe(0);
    const moved = git(sub, "rev-parse", "HEAD");
    for (const file of files) fs.writeFileSync(path.join(wt, file), "also saved\n");
    writeRecordPlan(wt, "record\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code, r.err).toBe(0);
    expect(git(sub, "rev-parse", "HEAD")).toBe(original);
    expect(r.json.carriedAside.sort()).toEqual([...files, "lib"].sort());
    const retry = await setup(f.repo, "build", "--worktrees");
    expect(retry.code, retry.err).toBe(0);
    expect(retry.json.asidePatch).toBeNull();
    expect(g(wt, "apply", "--cached", r.json.asidePatch).status).toBe(0);
    expect(git(wt, "rev-parse", ":lib")).toBe(moved);
    for (const file of files) expect(g(wt, "show", `:${file}`).stdout).toBe("also saved\n");
  });

  it("build: commits only protective untracked ignore rules and keeps personal files across two successful resumes", async () => {
    const f = await minted();
    const wt = wtOf(f);
    const before = git(wt, "rev-parse", "HEAD");
    for (const dir of ["nested/hidden", "redundant", "unused"])
      fs.mkdirSync(path.join(wt, dir), { recursive: true });
    const files = {
      ".gitignore": "*.personal\n!visible.personal\n",
      "nested/.gitignore": "hidden/\n",
      "redundant/.gitignore": "*.personal\n",
      "unused/.gitignore": "*.absent\n",
      "mine.personal": "private root\n",
      "nested/hidden/private.local": "private nested\n",
      "redundant/file.personal": "private redundant\n",
      "visible.personal": "visible draft\n",
      "a.txt": "rejected source edit\n",
    };
    for (const [rel, body] of Object.entries(files)) fs.writeFileSync(path.join(wt, rel), body);
    writeRecordPlan(wt, "record\n");
    advanceDev(f, "upstream", "upstream\n");

    const first = await setup(f.repo, "build", "--worktrees");
    expect(first.code, first.err).toBe(0);
    expect(
      git(wt, "diff-tree", "--no-commit-id", "--name-only", "-r", first.json.carriedSha)
        .split("\n")
        .sort(),
    ).toEqual([".gitignore", RECORD_PLAN, "nested/.gitignore"].sort());
    expect(git(wt, "show", "HEAD:.gitignore")).toBe(files[".gitignore"].trimEnd());
    expect(git(wt, "show", "HEAD:nested/.gitignore")).toBe("hidden/");
    expect(first.json.carriedAside.sort()).toEqual([
      "a.txt",
      "redundant/.gitignore",
      "unused/.gitignore",
      "visible.personal",
    ]);
    const recovered = recoverIndexOn(f, before, first.json.asidePatch);
    expect(git(recovered, "diff", "--cached", "--name-only").split("\n").sort()).toEqual(
      first.json.carriedAside,
    );
    expect(fs.readFileSync(path.join(recovered, "a.txt"), "utf8")).toBe(files["a.txt"]);
    const second = await setup(f.repo, "build", "--worktrees");
    expect(second.code, second.err).toBe(0);
    expect(second.json).toMatchObject({ asidePatch: null, carriedAside: [] });
    for (const rel of [
      "mine.personal",
      "nested/hidden/private.local",
      "redundant/file.personal",
    ] as const) {
      expect(fs.readFileSync(path.join(wt, rel), "utf8")).toBe(files[rel]);
      expect(g(wt, "check-ignore", "-q", rel).status).toBe(0);
      expect(g(wt, "ls-files", "--error-unmatch", "--", rel).status).toBe(1);
    }
  });

  it("build: keeps an untracked protective rule when a changed tracked rule goes into the patch", async () => {
    const f = await minted();
    const wt = wtOf(f);
    commitTracked(f, { "nested/.gitignore": "*.old\n" });
    fs.writeFileSync(path.join(wt, "nested/.gitignore"), "*.mine\n");
    fs.writeFileSync(path.join(wt, ".gitignore"), "*.mine\n");
    fs.writeFileSync(path.join(wt, "nested/private.mine"), "personal\n");
    const first = await setup(f.repo, "build", "--worktrees");
    expect(first.code, first.err).toBe(0);
    expect(first.json.carriedAside).toEqual(["nested/.gitignore"]);
    expect(git(wt, "show", "--name-only", "--format=", first.json.carriedSha)).toBe(".gitignore");
    expect(git(wt, "show", "HEAD:nested/.gitignore")).toBe("*.old");
    const second = await setup(f.repo, "build", "--worktrees");
    expect(second.code, second.err).toBe(0);
    expect(second.json.asidePatch).toBeNull();
    expect(fs.readFileSync(path.join(wt, "nested/private.mine"), "utf8")).toBe("personal\n");
  });

  it("build: a retry after partially removing ignore rules preserves personal files", async () => {
    const f = await minted();
    const wt = wtOf(f);
    fs.mkdirSync(path.join(wt, "zz-rules"));
    fs.writeFileSync(path.join(wt, ".gitignore"), "*.hold\n");
    fs.writeFileSync(path.join(wt, "private.hold"), "personal\n");
    fs.writeFileSync(path.join(wt, "zz-rules/.gitignore"), "*.local\n");
    fsFaults.refuseRemove = path.join(wt, "zz-rules/.gitignore");
    const failed = await setup(f.repo, "build", "--worktrees");
    expect(failed.code).toBe(9);
    expect(failed.json.asidePatch).toEqual(expect.any(String));
    expect(g(wt, "check-ignore", "-q", "private.hold").status).toBe(0);
    fsFaults.refuseRemove = "";
    const retried = await setup(f.repo, "build", "--worktrees");
    expect(retried.code, retried.err).toBe(0);
    expect(fs.readFileSync(path.join(wt, "private.hold"), "utf8")).toBe("personal\n");
    expect(retried.json.carriedAside).toEqual(["zz-rules/.gitignore"]);
    expect(git(wt, "show", "HEAD:.gitignore")).toBe("*.hold");
  });

  it.each([
    { eol: "lf", bytes: "first\r\nsecond\nthird\r\n" },
    { eol: "crlf", bytes: "first\nsecond\n" },
  ])(
    "build: refuses normalized bytes before removing the original with eol=$eol",
    async ({ eol, bytes }) => {
      const f = await minted();
      const wt = wtOf(f);
      commitTracked(f, { cfg: "original\n", ".gitattributes": `cfg/*.txt text eol=${eol}\n` });
      fs.unlinkSync(path.join(wt, "cfg"));
      fs.mkdirSync(path.join(wt, "cfg"));
      const raw = Buffer.from(bytes);
      fs.writeFileSync(path.join(wt, "cfg/personal.txt"), raw);
      const index = git(wt, "write-tree");
      const r = await setup(f.repo, "build", "--worktrees");
      expect(r.code, r.err).toBe(9);
      expect(r.json.asidePatch).toBeNull();
      expect(r.err).toContain("cfg/personal.txt");
      expect(fs.readFileSync(path.join(wt, "cfg/personal.txt"))).toEqual(raw);
      expect(git(wt, "write-tree")).toBe(index);
    },
  );

  it("build: a text edit that round-trips through Git attributes remains recoverable", async () => {
    const f = await minted();
    const wt = wtOf(f);
    commitTracked(f, { ".gitattributes": "*.txt text eol=crlf\n" });
    const head = git(wt, "rev-parse", "HEAD");
    const raw = Buffer.from("consistent\r\nline endings\r\n");
    fs.writeFileSync(path.join(wt, "draft.txt"), raw);
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code, r.err).toBe(0);
    const recovered = applyOn(f, head, r.json.asidePatch);
    expect(fs.readFileSync(path.join(recovered, "draft.txt"))).toEqual(raw);
  });

  function recoverIndexOn(f: Fixture, before: string, patch: string) {
    const recovered = path.join(path.dirname(f.repo), "recovered");
    expect(
      g(f.repo, "worktree", "add", "--detach", "--no-checkout", recovered, before).status,
    ).toBe(0);
    expect(g(recovered, "read-tree", "HEAD").status).toBe(0);
    expect(g(recovered, "apply", "--cached", "--whitespace=nowarn", patch).status).toBe(0);
    expect(g(recovered, "checkout-index", "--all").status).toBe(0);
    return recovered;
  }

  it("build: refuses bytes that a detached recovery worktree would check out differently", async () => {
    const f = await minted();
    const wt = wtOf(f);
    commitTracked(f, { ".gitattributes": "*.txt text\n", "notes.txt": "seed\n" });
    expect(g(f.repo, "config", "core.autocrlf", "false").status).toBe(0);
    expect(g(f.repo, "config", "core.eol", "lf").status).toBe(0);
    expect(g(f.repo, "config", "extensions.worktreeConfig", "true").status).toBe(0);
    expect(g(wt, "config", "--worktree", "core.eol", "crlf").status).toBe(0);
    const bytes = Buffer.from("edited\r\nsecond line\r\n");
    fs.writeFileSync(path.join(wt, "notes.txt"), bytes);
    const head = git(wt, "rev-parse", "HEAD");
    const index = git(wt, "write-tree");
    const worktrees = git(f.repo, "worktree", "list", "--porcelain");
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code, r.err).toBe(9);
    expect(r.json.asidePatch).toBeNull();
    expect(git(wt, "rev-parse", "HEAD")).toBe(head);
    expect(git(wt, "write-tree")).toBe(index);
    expect(fs.readFileSync(path.join(wt, "notes.txt"))).toEqual(bytes);
    expect(git(f.repo, "worktree", "list", "--porcelain")).toBe(worktrees);
  });

  it("build: refuses before a protective rule is hidden by a restored parent rule", async () => {
    const f = await minted();
    const wt = wtOf(f);
    commitTracked(f, { ".gitignore": "/pkg/.gitignore\n" });
    const head = git(wt, "rev-parse", "HEAD");
    fs.writeFileSync(path.join(wt, ".gitignore"), "# failed edit\n");
    fs.mkdirSync(path.join(wt, "pkg"));
    fs.writeFileSync(path.join(wt, "pkg/.gitignore"), "scratch.bin\n");
    fs.writeFileSync(path.join(wt, "pkg/scratch.bin"), "personal\n");
    writeRecordPlan(wt, "record\n");
    const index = git(wt, "write-tree");
    for (let attempt = 0; attempt < 2; attempt++) {
      const r = await setup(f.repo, "build", "--worktrees");
      expect(r.code, r.err).toBe(9);
      expect(r.json.asidePatch).toBeNull();
      expect(r.json.carriedSha).toBeNull();
      expect(git(wt, "rev-parse", "HEAD")).toBe(head);
      expect(git(wt, "write-tree")).toBe(index);
      expect(fs.readFileSync(path.join(wt, ".gitignore"), "utf8")).toBe("# failed edit\n");
      expect(fs.readFileSync(path.join(wt, "pkg/.gitignore"), "utf8")).toBe("scratch.bin\n");
      expect(g(wt, "check-ignore", "-q", "pkg/scratch.bin").status).toBe(0);
      expect(fs.readFileSync(path.join(wt, "pkg/scratch.bin"), "utf8")).toBe("personal\n");
    }
  });

  it.each(["shared.excludes", "./config/shared.excludes"])(
    "build: honors a repo-relative excludes file when deciding whether to carry a rule (%s)",
    async (configured) => {
      const f = await minted();
      const wt = wtOf(f);
      commitTracked(f, { [configured]: "*.local\n" });
      expect(g(f.repo, "config", "core.excludesFile", configured).status).toBe(0);
      fs.mkdirSync(path.join(wt, "pkg"));
      fs.writeFileSync(path.join(wt, "pkg/.gitignore"), "*.local\n");
      fs.writeFileSync(path.join(wt, "pkg/user.local"), "personal\n");
      writeRecordPlan(wt, "record\n");
      const r = await setup(f.repo, "build", "--worktrees");
      expect(r.code, r.err).toBe(0);
      expect(r.json.carriedAside).toEqual(["pkg/.gitignore"]);
      expect(git(wt, "show", "--name-only", "--format=", r.json.carriedSha)).toBe(RECORD_PLAN);
      expect(g(wt, "check-ignore", "-q", "pkg/user.local").status).toBe(0);
      expect(fs.readFileSync(path.join(wt, "pkg/user.local"), "utf8")).toBe("personal\n");
    },
  );

  async function caseSpelledExcludesFixture() {
    const f = await minted();
    const wt = wtOf(f);
    const configured = "./Settings/Field.ignore";
    commitTracked(f, { "settings/field.ignore": "*.local\n" });
    expect(g(wt, "config", "core.excludesFile", configured).status).toBe(0);
    fs.mkdirSync(path.join(wt, "pkg"));
    fs.writeFileSync(path.join(wt, "pkg/.gitignore"), "*.local\n");
    fs.writeFileSync(path.join(wt, "pkg/user.local"), "personal\n");
    writeRecordPlan(wt, "record\n");
    return { f, wt, configured: path.join(wt, configured) };
  }

  it("build: honors a stable excludes file with different case in the config", async (ctx) => {
    const { f, wt, configured } = await caseSpelledExcludesFixture();
    ctx.skip(!fs.existsSync(configured), "requires a case-insensitive filesystem");
    expect(fs.realpathSync.native(configured)).toBe(
      fs.realpathSync.native(path.join(wt, "settings/field.ignore")),
    );
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code, r.err).toBe(0);
    expect(r.json.carriedAside).toEqual(["pkg/.gitignore"]);
    expect(git(wt, "show", "--name-only", "--format=", r.json.carriedSha)).toBe(RECORD_PLAN);
    expect(g(wt, "check-ignore", "-q", "pkg/user.local").status).toBe(0);
    expect(fs.readFileSync(path.join(wt, "pkg/user.local"), "utf8")).toBe("personal\n");
  });

  it("build: refuses a changed excludes file when Git and disk spell it differently", async (ctx) => {
    const { f, wt, configured } = await caseSpelledExcludesFixture();
    ctx.skip(!fs.existsSync(configured), "requires a case-insensitive filesystem");
    const file = path.join(wt, "settings/FiELD.ignore");
    const intermediate = path.join(wt, "settings/renaming");
    fs.renameSync(path.join(wt, "settings/field.ignore"), intermediate);
    fs.renameSync(intermediate, file);
    fs.writeFileSync(file, "*.local\n*.draft\n");
    expect(fs.readdirSync(path.dirname(file))).toContain("FiELD.ignore");
    expect(git(wt, "diff", "--name-only", "HEAD", "--", "settings")).toBe("settings/field.ignore");
    const head = git(wt, "rev-parse", "HEAD");
    const index = git(wt, "write-tree");
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code, r.err).toBe(9);
    expect(r.err).toContain("cleanup would change core.excludesFile");
    expect(r.json.asidePatch).toBeNull();
    expect(r.json.carriedSha).toBeNull();
    expect(git(wt, "rev-parse", "HEAD")).toBe(head);
    expect(git(wt, "write-tree")).toBe(index);
    expect(fs.readFileSync(file, "utf8")).toBe("*.local\n*.draft\n");
    expect(fs.readFileSync(path.join(wt, "pkg/.gitignore"), "utf8")).toBe("*.local\n");
    expect(fs.readFileSync(path.join(wt, "pkg/user.local"), "utf8")).toBe("personal\n");
  });

  it.each([
    {
      kind: "parent traversal after a directory link",
      configured: "chosen/../settings.ignore",
      original: "active/sub",
    },
    {
      kind: "a changed intermediate link",
      configured: "chosen/settings.ignore",
      original: "default",
    },
  ])(
    "build: preserves the tree when the excludes file depends on $kind",
    async ({ configured, original }) => {
      const f = await minted();
      const wt = wtOf(f);
      commitTracked(f, {
        "settings.ignore": "# root rules\n",
        "default/settings.ignore": "# default rules\n",
        "active/settings.ignore": "*.local\n",
        "active/sub/settings.ignore": "*.local\n",
      });
      fs.symlinkSync("middle", path.join(wt, "chosen"), "dir");
      fs.symlinkSync(original, path.join(wt, "middle"), "dir");
      expect(g(wt, "add", "--", "chosen", "middle").status).toBe(0);
      expect(g(wt, "commit", "-qm", "record settings links").status).toBe(0);
      fs.unlinkSync(path.join(wt, "middle"));
      fs.symlinkSync("active/sub", path.join(wt, "middle"), "dir");
      expect(g(wt, "config", "core.excludesFile", configured).status).toBe(0);
      fs.mkdirSync(path.join(wt, "pkg"));
      fs.writeFileSync(path.join(wt, "pkg/.gitignore"), "notes.local\n");
      fs.writeFileSync(path.join(wt, "pkg/notes.local"), "local notes\n");
      writeRecordPlan(wt, "record\n");
      // Only the configured excludes file matches this name.
      expect(g(wt, "check-ignore", "-q", "pkg/other.local").status).toBe(0);
      const head = git(wt, "rev-parse", "HEAD");
      const index = git(wt, "write-tree");
      for (let attempt = 0; attempt < 2; attempt++) {
        const r = await setup(f.repo, "build", "--worktrees");
        expect(r.code, r.err).toBe(9);
        expect(r.json.asidePatch).toBeNull();
        expect(r.json.carriedSha).toBeNull();
        expect(git(wt, "rev-parse", "HEAD")).toBe(head);
        expect(git(wt, "write-tree")).toBe(index);
        expect(fs.readlinkSync(path.join(wt, "middle"))).toBe("active/sub");
        expect(fs.readFileSync(path.join(wt, "pkg/.gitignore"), "utf8")).toBe("notes.local\n");
        expect(fs.readFileSync(path.join(wt, "pkg/notes.local"), "utf8")).toBe("local notes\n");
        expect(g(wt, "check-ignore", "-q", "pkg/notes.local").status).toBe(0);
      }
    },
  );

  it("build: preserves directory spelling and ignored siblings of a case-only directory rename", async (ctx) => {
    const f = await minted();
    const wt = wtOf(f);
    commitTracked(f, { "Folder/tracked": "base\n", ".gitignore": "*.local\n" });
    fs.writeFileSync(path.join(wt, "Folder/scratch.local"), "personal\n");
    expect(g(wt, "mv", "Folder", "hop").status).toBe(0);
    expect(g(wt, "mv", "hop", "FOLDER").status).toBe(0);
    ctx.skip(
      !fs.existsSync(path.join(wt, "Folder/tracked")),
      "requires a case-insensitive filesystem",
    );
    const index = git(wt, "write-tree");
    const head = git(wt, "rev-parse", "HEAD");
    for (let i = 0; i < 2; i++) {
      const r = await setup(f.repo, "build", "--worktrees");
      expect(r.code, r.err).toBe(9);
      expect(r.json.asidePatch).toBeNull();
      expect(
        fs
          .readdirSync(wt)
          .filter((p) => p.toLowerCase() === "folder")
          .sort(),
      ).toEqual(["FOLDER"]);
      expect(fs.readFileSync(path.join(wt, "FOLDER/scratch.local"), "utf8")).toBe("personal\n");
    }
    expect(git(wt, "write-tree")).toBe(index);
    expect(git(wt, "rev-parse", "HEAD")).toBe(head);
  });

  it.each(["base\n", "unstaged after rename\n"])(
    "build: recovers the spelling and bytes of a case-only rename (%j)",
    async (body) => {
      const f = await minted();
      const wt = wtOf(f);
      const before = git(wt, "rev-parse", "HEAD");
      expect(g(wt, "mv", "a.txt", "A.txt").status).toBe(0);
      fs.writeFileSync(path.join(wt, "A.txt"), body);
      const r = await setup(f.repo, "build", "--worktrees");
      expect(r.code, r.err).toBe(0);
      expect(fs.readdirSync(wt)).toContain("a.txt");
      expect(fs.readdirSync(wt)).not.toContain("A.txt");
      const recovered = recoverIndexOn(f, before, r.json.asidePatch);
      expect(fs.readdirSync(recovered)).toContain("A.txt");
      expect(fs.readdirSync(recovered)).not.toContain("a.txt");
      expect(fs.readFileSync(path.join(recovered, "A.txt"), "utf8")).toBe(body);
    },
  );

  it("build: restores literal ignore-rule bytes after the checkout attributes change", async () => {
    const f = await minted();
    const wt = wtOf(f);
    commitTracked(f, { ".gitattributes": "a/.gitignore working-tree-encoding=UTF-16LE\n" });
    fs.unlinkSync(path.join(wt, ".gitattributes"));
    const original = Buffer.from("*.mine\n\n");
    fs.appendFileSync(path.join(f.repo, ".git/info/exclude"), "\na/private.mine\n");
    fs.mkdirSync(path.join(wt, "a"));
    fs.mkdirSync(path.join(wt, "z"));
    fs.writeFileSync(path.join(wt, "a/.gitignore"), original);
    fs.writeFileSync(path.join(wt, "a/private.mine"), "keep\n");
    fs.writeFileSync(path.join(wt, "z/.gitignore"), "*.other\n");
    fsFaults.refuseRemove = path.join(wt, "z/.gitignore");
    const failed = await setup(f.repo, "build", "--worktrees");
    expect(failed.code).toBe(9);
    expect(failed.json.asidePatch).toEqual(expect.any(String));
    expect(failed.json.carriedAside).toContain("a/.gitignore");
    expect(fs.readFileSync(path.join(wt, "a/.gitignore"))).toEqual(original);
    expect(g(wt, "check-ignore", "-q", "a/private.mine").status).toBe(0);
    fsFaults.refuseRemove = "";
    const retried = await setup(f.repo, "build", "--worktrees");
    expect(retried.code, retried.err).toBe(0);
    expect(retried.json.carriedAside).not.toContain("a/private.mine");
    expect(fs.readFileSync(path.join(wt, "a/private.mine"), "utf8")).toBe("keep\n");
  });

  it("build: the recovery instructions in the patch restore attributes and draft bytes together", async () => {
    const f = await minted();
    const wt = wtOf(f);
    const before = git(wt, "rev-parse", "HEAD");
    fs.writeFileSync(path.join(wt, ".gitattributes"), "draft.txt text eol=crlf\n");
    const bytes = Buffer.from("first\r\nsecond\r\n");
    fs.writeFileSync(path.join(wt, "draft.txt"), bytes);
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code, r.err).toBe(0);
    const patch = fs.readFileSync(r.json.asidePatch, "utf8");
    expect(patch).toContain(`git worktree add --detach --no-checkout "$recovery" ${before}`);
    expect(patch).toContain('git -C "$recovery" read-tree HEAD');
    expect(patch).toContain('git -C "$recovery" apply --cached --whitespace=nowarn "$patch"');
    expect(patch).toContain('git -C "$recovery" checkout-index --all');
    const recovered = recoverIndexOn(f, before, r.json.asidePatch);
    expect(fs.readFileSync(path.join(recovered, "draft.txt"))).toEqual(bytes);
  });

  it("build: refuses an empty sibling directory before removing its saved neighbor", async () => {
    const f = await minted();
    const wt = wtOf(f);
    commitTracked(f, { cfg: "original\n" });
    fs.unlinkSync(path.join(wt, "cfg"));
    fs.mkdirSync(path.join(wt, "cfg/empty"), { recursive: true });
    fs.writeFileSync(path.join(wt, "cfg/visible"), "keep\n");
    for (let attempt = 0; attempt < 2; attempt++) {
      const r = await setup(f.repo, "build", "--worktrees");
      expect(r.code).toBe(9);
      expect(r.json.asidePatch).toBeNull();
      expect(r.err).toContain("cfg/empty");
      expect(fs.statSync(path.join(wt, "cfg/empty")).isDirectory()).toBe(true);
      expect(fs.readFileSync(path.join(wt, "cfg/visible"), "utf8")).toBe("keep\n");
    }
  });

  it("build: refuses a newly staged submodule before changing the tree or index", async () => {
    const f = await minted();
    const wt = wtOf(f);
    expect(
      g(wt, "-c", "protocol.file.allow=always", "submodule", "add", "-q", f.seed, "lib").status,
    ).toBe(0);
    const index = git(wt, "write-tree");
    const head = git(wt, "rev-parse", "HEAD");
    fs.writeFileSync(path.join(wt, "a.txt"), "also keep\n");
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(9);
    expect(r.json.asidePatch).toBeNull();
    expect(r.err).toContain("lib");
    expect(git(wt, "write-tree")).toBe(index);
    expect(git(wt, "rev-parse", "HEAD")).toBe(head);
    expect(fs.readFileSync(path.join(wt, "a.txt"), "utf8")).toBe("also keep\n");
    expect(fs.existsSync(path.join(wt, ".gitmodules"))).toBe(true);
  });

  it("build: a submodule with a changed commit survives resume", async () => {
    const { f, wt, sub, original } = await withSubmodule();
    expect(g(sub, "commit", "--allow-empty", "-qm", "new submodule commit").status).toBe(0);
    const moved = git(sub, "rev-parse", "HEAD");
    const { r } = await hookDirtiedResume("engine-call", f);
    expect(r.code, r.err).toBe(0);
    expect(git(sub, "rev-parse", "HEAD")).toBe(original);
    expect(git(wt, "rev-parse", "HEAD:lib")).toBe(original);
    expect(r.json.carriedAside).toEqual(["lib"]);
    expect(g(wt, "apply", "--cached", r.json.asidePatch).status).toBe(0);
    expect(git(wt, "rev-parse", ":lib")).toBe(moved);
  });

  it("build: a submodule with an inner edit survives resume", async () => {
    const { f, sub, original } = await withSubmodule();
    fs.writeFileSync(path.join(sub, "a.txt"), "inner edit\n");
    const { r, status, row } = await hookDirtiedResume("engine-call", f);
    expect(r.code, r.err).toBe(0);
    expect(fs.readFileSync(status, "utf8")).toContain(JSON.stringify(row));
    expect(git(sub, "rev-parse", "HEAD")).toBe(original);
    expect(fs.readFileSync(path.join(sub, "a.txt"), "utf8")).toBe("inner edit\n");
    expect(r.json).toMatchObject({ carriedAside: [], asidePatch: null });
    expect(fs.existsSync(path.join(outboxOf(f), "set-aside"))).toBe(false);
  });

  it("build: a failed HEAD listing stops the set-aside before any tracked file is touched", async () => {
    const f = await minted();
    commitTracked(f, { "src/app.ts": "one\n" });
    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");
    const realGit = spawnSync("which", ["git"], { encoding: "utf-8" }).stdout.trim();
    const shim = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-gitshim-")));
    dirs.push(shim);
    fs.writeFileSync(
      path.join(shim, "git"),
      `#!/bin/sh\ncase "$*" in\n  *"ls-tree -r -z HEAD"*) exit 1 ;;\nesac\nexec "${realGit}" "$@"\n`,
    );
    fs.chmodSync(path.join(shim, "git"), 0o755);
    const head = git(wtOf(f), "rev-parse", "HEAD");
    process.env.PATH = `${shim}${path.delimiter}${process.env.PATH}`;

    const r = await setup(f.repo, "build", "--worktrees");
    process.env.PATH = savedPath;
    expect(r.code).toBe(9);
    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe("two\n");
    expect(git(wtOf(f), "ls-files", "src/app.ts")).not.toBe("");
    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(head);
  });

  it("build: a staged edit outside the record never rides into the carry commit", async () => {
    const f = await minted();
    commitTracked(f, { "src/app.ts": "one\n" });
    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
    git(wtOf(f), "add", "--", "src/app.ts");
    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "one\n");
    fs.writeFileSync(path.join(wtOf(f), "src/new.ts"), "v1\n");
    git(wtOf(f), "add", "--", "src/new.ts");
    fs.writeFileSync(path.join(wtOf(f), "src/new.ts"), "v2\n");
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
      `${recordRel}/build-notes.md`,
    );
    expect(git(wtOf(f), "show", "HEAD:src/app.ts")).toBe("one");
    expect(git(wtOf(f), "ls-files", "src/new.ts")).toBe("");
  });

  it("build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry", async () => {
    const f = await minted();
    fs.mkdirSync(path.join(wtOf(f), "src"), { recursive: true });
    fs.writeFileSync(path.join(wtOf(f), "src/staged.ts"), "staged\n");
    git(wtOf(f), "add", "--", "src/staged.ts");
    fs.rmSync(path.join(wtOf(f), "src/staged.ts"));
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.asidePatch).not.toBeNull();
    const patch = fs.readFileSync(r.json.asidePatch, "utf-8");
    expect(patch).toContain("src/staged.ts");
    expect(patch).not.toContain("SECRET=1");
    expect(patch).not.toContain("build-notes.md");
  });

  it("build: a failed index listing stops the set-aside before any unstaged edit is lost", async () => {
    const f = await minted();
    commitTracked(f, { "src/app.ts": "one\n", "src/b.ts": "B1\n" });
    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
    fs.writeFileSync(path.join(wtOf(f), "src/b.ts"), "B2\n");
    git(wtOf(f), "add", "--", "src/b.ts");
    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
    advanceDev(f, "b.txt", "new\n");
    const realGit = spawnSync("which", ["git"], { encoding: "utf-8" }).stdout.trim();
    const shim = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-gitshim-")));
    dirs.push(shim);
    fs.writeFileSync(
      path.join(shim, "git"),
      `#!/bin/sh\ncase "$*" in\n  *"diff-index --cached -z --name-only --no-renames --ignore-submodules=none HEAD"*) exit 1 ;;\nesac\nexec "${realGit}" "$@"\n`,
    );
    fs.chmodSync(path.join(shim, "git"), 0o755);
    const head = git(wtOf(f), "rev-parse", "HEAD");
    process.env.PATH = `${shim}${path.delimiter}${process.env.PATH}`;

    const r = await setup(f.repo, "build", "--worktrees");
    process.env.PATH = savedPath;
    expect(r.code).toBe(9);
    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe("two\n");
    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(head);
  });

  it("build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended", async () => {
    const f = await minted();
    const status = path.join(wtOf(f), recordRel, "status.jsonl");
    const started = { type: "workflow-started", workflow: "build", at: "2026-10-29T10:00:00Z" };
    fs.writeFileSync(status, `${JSON.stringify(started)}\n`);
    git(wtOf(f), "add", status);
    git(wtOf(f), "commit", "-q", "-m", "record");
    const row = {
      type: "engine-call",
      workflow: "build",
      at: "2026-10-29T10:05:00Z",
      noun: "disk",
      verb: "prune",
    };
    const hooks = path.join(f.repo, "hooks");
    fs.mkdirSync(hooks);
    fs.writeFileSync(
      path.join(hooks, "pre-commit"),
      `#!/bin/sh\nprintf '%s\\n' '${JSON.stringify(row)}' >> "${status}"\n`,
    );
    fs.chmodSync(path.join(hooks, "pre-commit"), 0o755);
    git(f.repo, "config", "core.hooksPath", hooks);
    const nested = path.join(wtOf(f), "vendor/lib");
    fs.mkdirSync(nested, { recursive: true });
    expect(g(nested, "init", "-q").status).toBe(0);
    fs.writeFileSync(path.join(nested, "kept.txt"), "kept\n");
    expect(g(nested, "add", "kept.txt").status).toBe(0);
    expect(g(nested, "commit", "-q", "-m", "inner", "--no-verify").status).toBe(0);
    writeRecordPlan(wtOf(f), "uncommitted\n");
    const tip = advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(g(wtOf(f), "merge-base", "--is-ancestor", tip, "HEAD").status).toBe(0);
    const lines = fs.readFileSync(status, "utf-8").trim().split("\n");
    expect(lines.map((l) => JSON.parse(l))).toContainEqual(row);
    expect(fs.existsSync(path.join(nested, "kept.txt"))).toBe(true);
  });

  it("build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside", async () => {
    const f = fixture();
    fs.writeFileSync(path.join(f.repo, "a.txt"), "owner edit\n");
    fs.mkdirSync(path.join(f.repo, ".worktrees"), { recursive: true });
    fs.symlinkSync(f.repo, wtOf(f));
    advanceDev(f, "b.txt", "new\n");
    const head = git(f.repo, "rev-parse", "HEAD");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(10);
    expect(fs.readFileSync(path.join(f.repo, "a.txt"), "utf-8")).toBe("owner edit\n");
    expect(fs.existsSync(path.join(outboxOf(f), "set-aside"))).toBe(false);
    expect(git(f.repo, "rev-parse", "HEAD")).toBe(head);
  });

  it("keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one", async () => {
    const f = await minted();
    const rel = `docs/plans/${MONTH}/logs/${FID}`;
    const logDir = path.join(wtOf(f), rel);
    fs.writeFileSync(path.join(logDir, "ship-summary.md"), "worktree copy\n");
    fs.writeFileSync(path.join(logDir, "same.md"), "same\n");
    fs.mkdirSync(path.join(f.seed, rel), { recursive: true });
    fs.writeFileSync(path.join(f.seed, rel, "same.md"), "same\n");
    git(f.seed, "add", `${rel}/same.md`);
    advanceDev(f, `${rel}/ship-summary.md`, "landed copy\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.carriedDropped).toEqual([`${rel}/same.md`, `${rel}/ship-summary.md`]);
    expect(fs.readFileSync(path.join(logDir, "ship-summary.md"), "utf-8")).toBe("landed copy\n");
    const kept = /moved .*ship-summary\.md.* to (\S+ship-summary\.md)/.exec(r.err)?.[1];
    expect(kept).toBeDefined();
    expect(kept!.startsWith(path.join(f.repo, ".git", "bkit-outbox", FID))).toBe(true);
    expect(fs.readFileSync(kept!, "utf-8")).toBe("worktree copy\n");
    expect(r.err).not.toMatch(/moved .*same\.md/);
  });

  it("keeps a dangling untracked symlink among the dropped logs as a link, and still starts", async () => {
    const f = await minted();
    const rel = `docs/plans/${MONTH}/logs/${FID}`;
    const logDir = path.join(wtOf(f), rel);
    fs.symlinkSync("missing-target.md", path.join(logDir, "link.md"));
    fs.writeFileSync(path.join(logDir, "ship-summary.md"), "worktree copy\n");
    fs.mkdirSync(path.join(f.seed, rel), { recursive: true });
    fs.writeFileSync(path.join(f.seed, rel, "link.md"), "landed link\n");
    git(f.seed, "add", `${rel}/link.md`);
    advanceDev(f, `${rel}/ship-summary.md`, "landed copy\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.carriedDropped).toEqual([`${rel}/link.md`, `${rel}/ship-summary.md`]);
    const keptLink = /moved \S*link\.md to (\S+link\.md)/.exec(r.err)?.[1];
    expect(keptLink).toBeDefined();
    expect(
      keptLink!.startsWith(path.join(f.repo, ".git", "bkit-outbox", FID, "dropped-logs")),
    ).toBe(true);
    expect(fs.lstatSync(keptLink!).isSymbolicLink()).toBe(true);
    expect(fs.readlinkSync(keptLink!)).toBe("missing-target.md");
    const keptFile = /moved \S*ship-summary\.md to (\S+ship-summary\.md)/.exec(r.err)?.[1];
    expect(fs.readFileSync(keptFile!, "utf-8")).toBe("worktree copy\n");
    expect(fs.readFileSync(path.join(logDir, "link.md"), "utf-8")).toBe("landed link\n");
  });

  it("keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched", async () => {
    const f = await minted();
    const rel = `docs/plans/${MONTH}/logs/${FID}`;
    const logDir = path.join(wtOf(f), rel);
    const target = path.join(path.dirname(f.repo), "linked-folder");
    fs.mkdirSync(target);
    fs.writeFileSync(path.join(target, "inside.md"), "inside\n");
    fs.symlinkSync(target, path.join(logDir, "dir-link.md"));
    fs.mkdirSync(path.join(f.seed, rel), { recursive: true });
    advanceDev(f, `${rel}/dir-link.md`, "landed link\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.carriedDropped).toEqual([`${rel}/dir-link.md`]);
    const kept = /moved \S*dir-link\.md to (\S+dir-link\.md)/.exec(r.err)?.[1];
    expect(kept).toBeDefined();
    expect(fs.lstatSync(kept!).isSymbolicLink()).toBe(true);
    expect(fs.readlinkSync(kept!)).toBe(target);
    expect(fs.readdirSync(target)).toEqual(["inside.md"]);
    expect(fs.readFileSync(path.join(target, "inside.md"), "utf-8")).toBe("inside\n");
    expect(fs.readFileSync(path.join(logDir, "dir-link.md"), "utf-8")).toBe("landed link\n");
  });

  it("resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it", async () => {
    const f = fixture();
    fs.writeFileSync(path.join(f.seed, ".env"), "SECRET=placeholder\n");
    git(f.seed, "add", ".env");
    git(f.seed, "commit", "-q", "-m", "env placeholder");
    git(f.seed, "push", "-q", "origin", "HEAD:dev");
    fs.rmSync(path.join(f.repo, ".env"));
    git(f.repo, "pull", "-q", "origin", "dev");
    fs.writeFileSync(path.join(f.repo, ".env"), "SECRET=1\n");
    expect((await setup(f.repo, "build", "--worktrees")).code).toBe(0);
    expect(git(wtOf(f), "status", "--porcelain")).toBe("M .env");
    writeRecordPlan(wtOf(f), "left behind\n");
    const tip = advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ mode: "resumed", sentinel: null });
    expect(git(wtOf(f), "rev-parse", "HEAD~1")).toBe(tip);
    expect(git(wtOf(f), "log", "--format=", "--name-only", `${tip}..HEAD`)).toBe(RECORD_PLAN);
    expect(fs.readFileSync(path.join(wtOf(f), ".env"), "utf-8")).toBe("SECRET=1\n");
  });

  it("commits leftovers when a copy entry points outside the checkout", async () => {
    const f = await minted();
    fs.writeFileSync(
      path.join(f.repo, "package.json"),
      JSON.stringify({ bkit: { workflows: { worktrees: { copy: ["../shared/.env", ".env"] } } } }),
    );
    writeRecordPlan(wtOf(f), "left behind\n");
    advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json.carriedSha).not.toBeNull();
    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(RECORD_PLAN);
  });

  it("never commits the entries setup copies in from the main checkout", async () => {
    const f = await minted();
    expect(fs.readFileSync(path.join(wtOf(f), ".env"), "utf-8")).toBe("SECRET=1\n");
    writeRecordPlan(wtOf(f), "left behind\n");
    advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(RECORD_PLAN);
  });

  it("never commits bkit's own .bkit/.env, even where .gitignore lost its line", async () => {
    const f = fixture();
    fs.mkdirSync(path.join(f.repo, ".bkit"), { recursive: true });
    fs.writeFileSync(path.join(f.repo, ".bkit/.env"), "BKIT_GH_TOKEN=tok\n");
    expect((await setup(f.repo, "build", "--worktrees")).code).toBe(0);
    writeRecordPlan(wtOf(f), "left behind\n");
    advanceDev(f, "b.txt", "new\n");

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(RECORD_PLAN);
    expect(git(wtOf(f), "ls-files", ".bkit")).toBe("");
    expect(fs.lstatSync(path.join(wtOf(f), ".bkit/.env")).isSymbolicLink()).toBe(true);
  });

  it.each([".bkit/.env", "./.bkit/.env"])(
    "resumes with bkit's own env in the copy list (%s)",
    async (entry) => {
      const f = fixture();
      fs.writeFileSync(
        path.join(f.repo, "package.json"),
        JSON.stringify({
          bkit: { workflows: { worktrees: { copy: [entry], install: false } } },
        }),
      );
      fs.mkdirSync(path.join(f.repo, ".bkit"), { recursive: true });
      const source = path.join(f.repo, ".bkit/.env");
      fs.writeFileSync(source, "TEST_VALUE=fixture\n");
      expect((await setup(f.repo, "build", "--worktrees")).code).toBe(0);
      const dest = path.join(wtOf(f), ".bkit/.env");
      expect(fs.lstatSync(dest).isSymbolicLink()).toBe(true);

      const again = await setup(f.repo, "build", "--worktrees");
      expect(again.code).toBe(0);
      expect(again.json).toMatchObject({ mode: "resumed", bkitEnv: "unchanged" });
      expect(fs.realpathSync(dest)).toBe(fs.realpathSync(source));
      expect(fs.readFileSync(source, "utf-8")).toBe("TEST_VALUE=fixture\n");
    },
  );

  it.each([".bkit/.env", "./.bkit/.env", ".bkit\\.env", ".\\.bkit\\.env"])(
    "skips the owned env with Windows path normalization (%s)",
    async (entry) => {
      const f = fixture();
      fs.writeFileSync(
        path.join(f.repo, "package.json"),
        JSON.stringify({
          bkit: { workflows: { worktrees: { copy: [entry, "app.env"], install: false } } },
        }),
      );
      fs.mkdirSync(path.join(f.repo, ".bkit"), { recursive: true });
      const source = path.join(f.repo, ".bkit/.env");
      fs.writeFileSync(source, "TEST_VALUE=fixture\n");
      fs.writeFileSync(path.join(f.repo, "app.env"), "APP_VALUE=fixture\n");
      pathPlatform.windows = true;

      for (const expectedEnv of ["linked", "unchanged"]) {
        const r = await setup(f.repo, "build", "--worktrees");
        expect(r.code).toBe(0);
        expect(r.json.copyMissing).toEqual([]);
        expect(r.json.copied).toEqual(["app.env"]);
        expect(r.json.bkitEnv).toBe(expectedEnv);
        expect(fs.realpathSync(path.join(wtOf(f), ".bkit/.env"))).toBe(source);
        expect(fs.readFileSync(source, "utf8")).toBe("TEST_VALUE=fixture\n");
        expect(fs.readFileSync(path.join(wtOf(f), "app.env"), "utf8")).toBe("APP_VALUE=fixture\n");
      }
    },
  );

  it("re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself", async () => {
    const f = fixture();
    fs.mkdirSync(path.join(f.repo, ".bkit"), { recursive: true });
    fs.writeFileSync(path.join(f.repo, ".bkit/.env"), "BKIT_GH_TOKEN=tok\n");
    expect((await setup(f.repo, "build", "--worktrees")).code).toBe(0);
    fs.rmSync(path.join(wtOf(f), ".bkit/.env"));

    const again = await setup(f.repo, "build", "--worktrees");
    expect(again.code).toBe(0);
    expect(again.json).toMatchObject({ mode: "resumed", bkitEnv: "linked" });
    expect(fs.readFileSync(path.join(wtOf(f), ".bkit/.env"), "utf-8")).toBe("BKIT_GH_TOKEN=tok\n");
  });

  it("leaves a worktree .bkit/.env that differs from the main checkout's, and says so", async () => {
    const f = fixture();
    fs.writeFileSync(path.join(f.seed, ".gitignore"), ".bkit/.env\n");
    git(f.seed, "add", ".gitignore");
    git(f.seed, "commit", "-q", "-m", "gitignore");
    git(f.seed, "push", "-q", "origin", "HEAD:dev");
    git(f.repo, "pull", "-q", "origin", "dev");
    fs.mkdirSync(path.join(f.repo, ".bkit"), { recursive: true });
    fs.writeFileSync(path.join(f.repo, ".bkit/.env"), "BKIT_GH_TOKEN=tok\n");
    expect((await setup(f.repo, "build", "--worktrees")).code).toBe(0);
    fs.rmSync(path.join(wtOf(f), ".bkit/.env"));
    fs.writeFileSync(path.join(wtOf(f), ".bkit/.env"), "BKIT_GH_TOKEN=hand\n");

    const again = await setup(f.repo, "build", "--worktrees");
    expect(again.code).toBe(0);
    expect(again.json).toMatchObject({ mode: "resumed", bkitEnv: "differs" });
    expect(again.err).toContain("differs from the main checkout's");
    expect(fs.readFileSync(path.join(wtOf(f), ".bkit/.env"), "utf-8")).toBe("BKIT_GH_TOKEN=hand\n");
  });

  it("refreshes a bkit-made .bkit/.env copy after the main checkout's token changes", async () => {
    const f = fixture();
    fs.mkdirSync(path.join(f.repo, ".bkit"), { recursive: true });
    fs.writeFileSync(path.join(f.repo, ".bkit/.env"), "BKIT_GH_TOKEN=old\n");
    fsFaults.symlink = true;
    const first = await setup(f.repo, "build", "--worktrees");
    expect(first.json).toMatchObject({ bkitEnv: "copied" });
    expect(fs.lstatSync(path.join(wtOf(f), ".bkit/.env")).isFile()).toBe(true);
    fs.writeFileSync(path.join(f.repo, ".bkit/.env"), "BKIT_GH_TOKEN=new\n");

    const again = await setup(f.repo, "build", "--worktrees");
    expect(again.code).toBe(0);
    expect(again.json).toMatchObject({ mode: "resumed", bkitEnv: "copied" });
    expect(fs.readFileSync(path.join(wtOf(f), ".bkit/.env"), "utf-8")).toBe("BKIT_GH_TOKEN=new\n");

    // A hand edit to the copy is still left for a human to read.
    fs.writeFileSync(path.join(wtOf(f), ".bkit/.env"), "BKIT_GH_TOKEN=hand\n");
    const edited = await setup(f.repo, "build", "--worktrees");
    expect(edited.json).toMatchObject({ bkitEnv: "differs" });
    expect(fs.readFileSync(path.join(wtOf(f), ".bkit/.env"), "utf-8")).toBe("BKIT_GH_TOKEN=hand\n");
  });

  it("reports a .bkit/.env it could neither link nor copy, instead of throwing", async () => {
    const f = fixture();
    fs.mkdirSync(path.join(f.repo, ".bkit"), { recursive: true });
    fs.writeFileSync(path.join(f.repo, ".bkit/.env"), "BKIT_GH_TOKEN=tok\n");
    fsFaults.symlink = true;
    fsFaults.bkitEnvCopy = true;

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ mode: "created", bkitEnv: "failed" });
    expect(r.err).toContain("could not link or copy");
    expect(fs.existsSync(path.join(wtOf(f), ".bkit/.env"))).toBe(false);
  });

  it("leaves a clean worktree's history alone", async () => {
    const f = await minted();
    git(wtOf(f), "commit", "-q", "--allow-empty", "-m", "feature");
    advanceDev(f, "b.txt", "new\n");
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ carriedSha: null, carriedDropped: [] });
    expect(git(wtOf(f), "log", "-1", "--format=%s")).toBe("feature");
    // The untracked .env setup copied in is not left-over work.
    expect(r.err).not.toContain("could not commit");
  });

  it("a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code", async () => {
    const f = await minted();
    const hooks = path.join(f.repo, "hooks");
    fs.mkdirSync(hooks);
    fs.writeFileSync(path.join(hooks, "pre-commit"), "#!/bin/sh\nexit 1\n");
    fs.chmodSync(path.join(hooks, "pre-commit"), 0o755);
    git(f.repo, "config", "core.hooksPath", hooks);
    writeRecordPlan(wtOf(f), "uncommitted\n");
    advanceDev(f, "b.txt", "new\n");
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(9);
    expect(r.json.rebaseConflict).toBe(false);
    expect(r.json.carriedSha).toBe(null);
    expect(r.err).toContain("could not commit what an earlier run left");
    expect(fs.existsSync(r.json.sentinel)).toBe(true);
  });

  /**
   * A resumed worktree whose committed `status.jsonl` a pre-commit hook appends a `type`
   * row to (after the commit snapshotted), with a leftover for the carry commit and dev moved.
   */
  async function hookDirtiedResume(type: string, given?: Fixture) {
    const f = given ?? (await minted());
    const status = path.join(wtOf(f), "docs/plans", MONTH, "logs", FID, "status.jsonl");
    const started = { type: "workflow-started", workflow: "build", at: "2026-10-29T10:00:00Z" };
    fs.writeFileSync(status, `${JSON.stringify(started)}\n`);
    git(wtOf(f), "add", status);
    git(wtOf(f), "commit", "-q", "-m", "record");
    const row = {
      type,
      workflow: "build",
      at: "2026-10-29T10:05:00Z",
      noun: "disk",
      verb: "prune",
    };
    const hooks = path.join(f.repo, "hooks");
    fs.mkdirSync(hooks);
    fs.writeFileSync(
      path.join(hooks, "pre-commit"),
      `#!/bin/sh\nprintf '%s\\n' '${JSON.stringify(row)}' >> "${status}"\n`,
    );
    fs.chmodSync(path.join(hooks, "pre-commit"), 0o755);
    git(f.repo, "config", "core.hooksPath", hooks);
    writeRecordPlan(wtOf(f), "uncommitted\n");
    const tip = advanceDev(f, "b.txt", "new\n");
    return { f, status, row, tip, r: await setup(f.repo, "build", "--worktrees") };
  }

  it("rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back", async () => {
    const { f, status, row, tip, r } = await hookDirtiedResume("engine-call");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ sentinel: null, rebaseConflict: false });
    expect(r.json.carriedSha).not.toBeNull();
    expect(g(wtOf(f), "merge-base", "--is-ancestor", tip, "HEAD").status).toBe(0);
    const lines = fs.readFileSync(status, "utf-8").trim().split("\n");
    // The rebase's own `engine-action` row follows the row put back.
    expect(lines.slice(-2).map((l) => JSON.parse(l))).toMatchObject([
      row,
      { type: "engine-action", action: "rebase" },
    ]);
    expect(git(wtOf(f), "status", "--porcelain", "--", status)).not.toBe("");
  });

  it("still refuses a status file the carry commit's hook dirtied with any other row: exit 9", async () => {
    const { r } = await hookDirtiedResume("step-done");
    expect(r.code).toBe(9);
    expect(r.json.carriedSha).not.toBeNull();
    expect(fs.existsSync(r.json.sentinel)).toBe(true);
  });

  /**
   * A resumed worktree whose committed `.bkit/friction.jsonl` a pre-commit hook appends a
   * `kind` row to (a hook-launched command's unexpected exit), with a leftover and dev moved.
   */
  async function hookDirtiedFriction(kind: string) {
    const f = await minted();
    const friction = path.join(wtOf(f), ".bkit", "friction.jsonl");
    fs.mkdirSync(path.dirname(friction), { recursive: true });
    fs.writeFileSync(friction, `${JSON.stringify({ kind: "friction", key: "earlier" })}\n`);
    git(wtOf(f), "add", friction);
    git(wtOf(f), "commit", "-q", "-m", "record");
    const row = { kind, key: "disk-prune/disk-prune", category: "tool-failure" };
    const hooks = path.join(f.repo, "hooks");
    fs.mkdirSync(hooks);
    fs.writeFileSync(
      path.join(hooks, "pre-commit"),
      `#!/bin/sh\nprintf '%s\\n' '${JSON.stringify(row)}' >> "${friction}"\n`,
    );
    fs.chmodSync(path.join(hooks, "pre-commit"), 0o755);
    git(f.repo, "config", "core.hooksPath", hooks);
    writeRecordPlan(wtOf(f), "uncommitted\n");
    const tip = advanceDev(f, "b.txt", "new\n");
    return { f, friction, row, tip, r: await setup(f.repo, "build", "--worktrees") };
  }

  it("rebases past friction rows the carry commit's hook appended, and puts them back", async () => {
    const { f, friction, row, tip, r } = await hookDirtiedFriction("friction");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ sentinel: null, rebaseConflict: false });
    expect(g(wtOf(f), "merge-base", "--is-ancestor", tip, "HEAD").status).toBe(0);
    const lines = fs.readFileSync(friction, "utf-8").trim().split("\n");
    expect(JSON.parse(lines.at(-1)!)).toEqual(row);
  });

  it("puts friction rows back after a rebase onto a dev that appended to the same file", async () => {
    const f = fixture();
    const earlier = JSON.stringify({ kind: "friction", key: "earlier" });
    fs.mkdirSync(path.join(f.seed, ".bkit"), { recursive: true });
    advanceDev(f, ".bkit/friction.jsonl", `${earlier}\n`);
    expect((await setup(f.repo, "build", "--worktrees")).code).toBe(0);
    const friction = path.join(wtOf(f), ".bkit", "friction.jsonl");
    const row = JSON.stringify({ kind: "friction", key: "disk-prune/disk-prune" });
    const hooks = path.join(f.repo, "hooks");
    fs.mkdirSync(hooks);
    fs.writeFileSync(
      path.join(hooks, "pre-commit"),
      `#!/bin/sh\nprintf '%s\\n' '${row}' >> "${friction}"\n`,
    );
    fs.chmodSync(path.join(hooks, "pre-commit"), 0o755);
    git(f.repo, "config", "core.hooksPath", hooks);
    writeRecordPlan(wtOf(f), "uncommitted\n");
    const onDev = JSON.stringify({ kind: "friction", key: "on-dev" });
    const tip = advanceDev(f, ".bkit/friction.jsonl", `${earlier}\n${onDev}\n`);

    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ sentinel: null, rebaseConflict: false });
    expect(g(wtOf(f), "merge-base", "--is-ancestor", tip, "HEAD").status).toBe(0);
    expect(fs.readFileSync(friction, "utf-8")).toBe(`${earlier}\n${onDev}\n${row}\n`);
    expect(git(wtOf(f), "stash", "list")).toBe("");
  });

  it("still refuses a friction file the carry commit's hook dirtied with another kind: exit 9", async () => {
    const { r } = await hookDirtiedFriction("failure");
    expect(r.code).toBe(9);
    expect(fs.existsSync(r.json.sentinel)).toBe(true);
  });

  it("does not mark a resumed worktree it did not create", async () => {
    const f = fixture();
    git(f.repo, "worktree", "add", "-q", wtOf(f), "-b", `feat/${FID}`);
    const r = await setup(f.repo, "build", "--worktrees");
    expect(r.json).toMatchObject({ mode: "resumed", owned: false });
  });
});

describe("bkit worktrees setup — a host-made worktree on feat/{fid}", () => {
  it("plan from a host-made worktree on feat/{fid} adopts it without rebasing", async () => {
    const f = fixture();
    const host = path.join(path.dirname(f.repo), "host-wt");
    git(f.repo, "worktree", "add", "-q", host, "-b", `feat/${FID}`);
    const hostReal = fs.realpathSync(host);
    const head = git(hostReal, "rev-parse", "HEAD");
    advanceDev(f, "moved.txt", "moved\n");
    git(f.repo, "fetch", "-q", "origin");

    const r = await setup(hostReal, "plan", "--worktrees");
    expect(r.err).not.toContain("already used by worktree");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      mode: "adopted",
      worktreePath: hostReal,
      rebaseConflict: false,
    });
    expect(r.json.logDir).toBe(path.join(hostReal, "docs/plans", MONTH, "logs", FID));
    expect(git(hostReal, "rev-parse", "HEAD")).toBe(head);
    expect(fs.existsSync(wtOf(f))).toBe(false);
  });

  it("refuses plan from a host-made worktree whose branch carries unpushed dev work", async () => {
    const f = fixture();
    fs.writeFileSync(path.join(f.repo, "held.txt"), "unpushed\n");
    git(f.repo, "add", "held.txt");
    git(f.repo, "commit", "-q", "-m", "held on local dev");
    const host = path.join(path.dirname(f.repo), "host-wt");
    git(f.repo, "worktree", "add", "-q", host, "-b", `feat/${FID}`);
    const hostReal = fs.realpathSync(host);

    const r = await setup(hostReal, "plan", "--worktrees");
    expect(r.code).toBe(7);
    expect(r.err).toContain("1 commit(s) of unpushed dev");
    expect(fs.existsSync(path.join(hostReal, "docs/plans", MONTH, "logs", FID))).toBe(false);

    // The same worktree adopts for build, whose PR carries dev's work by design.
    const build = await setup(hostReal, "build", "--worktrees");
    expect(build.code).toBe(0);
    expect(build.json).toMatchObject({ mode: "adopted", worktreePath: hostReal });
  });
});

describe("bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch", () => {
  /** Local dev one commit ahead of origin/dev. */
  function holdOnDev(f: Fixture) {
    fs.writeFileSync(path.join(f.repo, "held.txt"), "unpushed\n");
    git(f.repo, "add", "held.txt");
    git(f.repo, "commit", "-q", "-m", "held on local dev");
  }

  it("adopts plan on a branch named like a top-level path that carries no unpushed dev work", async () => {
    const f = fixture();
    holdOnDev(f);
    git(f.repo, "switch", "-q", "--no-track", "-c", "docs", "origin/dev");
    fs.mkdirSync(path.join(f.repo, "docs"));
    fs.writeFileSync(path.join(f.repo, "docs", "readme.md"), "docs\n");
    git(f.repo, "add", "docs");
    git(f.repo, "commit", "-q", "-m", "a top-level docs folder");

    const r = await setup(f.repo, "plan");
    expect(r.err).not.toContain("ambiguous argument");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ mode: "adopted", branch: "docs", worktreePath: f.repo });
  });

  it("refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched", async () => {
    const f = fixture();
    holdOnDev(f);
    fs.writeFileSync(path.join(f.repo, "keep.txt"), "keep me\n");
    const branch = "--output=keep.txt";
    git(f.repo, "update-ref", `refs/heads/${branch}`, git(f.repo, "rev-parse", "HEAD"));
    git(f.repo, "symbolic-ref", "HEAD", `refs/heads/${branch}`);
    expect(git(f.repo, "branch", "--show-current")).toBe(branch);

    const r = await setup(f.repo, "plan");
    expect(fs.readFileSync(path.join(f.repo, "keep.txt"), "utf-8")).toBe("keep me\n");
    expect(r.code).toBe(7);
    expect(r.err).toContain("1 commit(s) of unpushed dev");
  });
});

describe("bkit worktrees setup — debug adopts, never mints", () => {
  it("adopts the session branch in place when there is no worktree and no feat/{fid}", async () => {
    const f = fixture();
    git(f.repo, "switch", "-q", "-c", "fix/ci");
    const r = await setup(f.repo, "debug", "--worktrees");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ worktreePath: f.repo, branch: "fix/ci", mode: "adopted" });
    expect(git(f.repo, "branch", "--list", `feat/${FID}`)).toBe("");
  });

  it("adds a worktree for an existing feat/{fid}, marks it, installs", async () => {
    const f = fixture();
    git(f.repo, "branch", `feat/${FID}`);
    const r = await setup(f.repo, "debug", "--worktrees");
    expect(r.json).toMatchObject({ mode: "created", owned: true, installed: true });
  });
});

describe("bkit worktrees setup — ship", () => {
  it("ships origin's feat/{fid} over the session branch when only the remote has it", async () => {
    const f = fixture();
    git(f.seed, "push", "-q", "origin", `HEAD:feat/${FID}`);
    git(f.repo, "switch", "-q", "-c", "claude/work");
    const r = await setup(f.repo, "ship", "--worktrees");
    expect(r.json).toMatchObject({ mode: "created", branch: `feat/${FID}` });
  });

  it("mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume", async () => {
    const f = fixture();
    const r = await setup(f.repo, "ship", "--worktrees");
    expect(r.json).toMatchObject({ mode: "created", branch: `feat/${FID}`, owned: true });
    const head = git(wtOf(f), "rev-parse", "HEAD");
    advanceDev(f, "b.txt", "new\n");
    const again = await setup(f.repo, "ship", "--worktrees");
    expect(again.json.mode).toBe("resumed");
    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(head);
  });
});

describe("bkit worktrees remove", () => {
  it("preserves a worktree setup created when it holds uncommitted changes", async () => {
    const f = fixture();
    await setup(f.repo, "design", "--worktrees");
    fs.writeFileSync(path.join(wtOf(f), "dirty.txt"), "x\n");
    const r = await run(f.repo, ["remove", `--fid=${FID}`]);
    expect(r.json).toMatchObject({ removed: false, reason: "uncommitted", repoRoot: f.repo });
    expect(fs.readFileSync(path.join(wtOf(f), "dirty.txt"), "utf-8")).toBe("x\n");
    expect(fs.existsSync(marker(f))).toBe(true);
    expect(git(f.repo, "worktree", "list")).toContain(".worktrees");
    expect(git(f.repo, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
  });
});

describe("bkit worktrees setup — the project's own setup script", () => {
  const SCRIPT = "bkit:worktree:setup";

  /** A fixture whose `dev` declares the setup script, with a stub that can fail it alone. */
  function declaring(): Fixture {
    const f = fixture();
    advanceDev(
      f,
      "package.json",
      `${JSON.stringify({ private: true, scripts: { [SCRIPT]: "build-packages" } })}\n`,
    );
    fs.writeFileSync(
      path.join(path.dirname(stubLog), PACKAGE_RUNNER),
      `#!/bin/sh\necho "$PWD $*" >> "${stubLog}"\n` +
        `if [ "$1" = "${SCRIPT}" ]; then echo setup-script-output; exit \${SCRIPT_EXIT:-0}; fi\n` +
        `exit \${STUB_EXIT:-0}\n`,
    );
    return f;
  }

  /** The package-manager calls since the last read. */
  function takeCalls(): string[] {
    const calls = installCalls();
    fs.rmSync(stubLog, { force: true });
    return calls === "" ? [] : calls.split("\n");
  }
  const installed = (f: Fixture) => `${wtOf(f)} install --frozen-lockfile`;
  const scripted = (f: Fixture) => `${wtOf(f)} ${SCRIPT}`;

  it(
    "setup runs the declared script and reports its failure",
    async () => {
      const ok = declaring();
      const passed = await setup(ok.repo, "build", "--worktrees");
      expect(passed.code, passed.err).toBe(0);
      expect(takeCalls()).toEqual([installed(ok), scripted(ok)]);

      const failing = declaring();
      vi.stubEnv("SCRIPT_EXIT", "1");
      const failed = await setup(failing.repo, "build", "--worktrees");
      expect(failed.code, failed.err).toBe(5);
      expect(failed.err).toContain(SCRIPT);
      expect(failed.err).toContain("setup-script-output");
      expect(takeCalls()).toEqual([installed(failing), scripted(failing)]);
      // The next setup resumes the worktree and runs the script again.
      vi.stubEnv("SCRIPT_EXIT", "0");
      const again = await setup(failing.repo, "build", "--worktrees");
      expect(again.code, again.err).toBe(0);
      expect(again.json.mode).toBe("resumed");
      expect(takeCalls()).toEqual([installed(failing), scripted(failing)]);

      const absent = declaring();
      vi.stubEnv("SCRIPT_EXIT", "127");
      const notRun = await setup(absent.repo, "build", "--worktrees");
      expect(notRun.code, notRun.err).toBe(6);
      expect(notRun.err).toContain(SCRIPT);
      takeCalls();

      const broken = declaring();
      vi.stubEnv("SCRIPT_EXIT", "0");
      vi.stubEnv("STUB_EXIT", "1");
      const noInstall = await setup(broken.repo, "build", "--worktrees");
      expect(noInstall.code, noInstall.err).toBe(5);
      expect(takeCalls()).toEqual([installed(broken)]);
    },
    localLimit(60_000),
  );

  const SCRIPT_FAILED = new RegExp(`${SCRIPT}\\b.*\\bfailed\\b`);

  it(
    "a debug setup goes on when the declared script fails and logs its output",
    async () => {
      const f = declaring();
      git(f.repo, "fetch", "-q", "origin", "dev");
      git(f.repo, "branch", "--no-track", `feat/${FID}`, "origin/dev");

      vi.stubEnv("SCRIPT_EXIT", "1");
      const created = await setup(f.repo, "debug", "--worktrees");
      expect(created.code, created.err).toBe(0);
      expect(created.json).toMatchObject({ mode: "created", installed: true });
      expect(created.err).toContain("setup-script-output");
      expect(created.err).toMatch(SCRIPT_FAILED);
      expect(takeCalls()).toEqual([installed(f), scripted(f)]);

      // The next setup runs the failed script again.
      const resumed = await setup(f.repo, "debug", "--worktrees");
      expect(resumed.code, resumed.err).toBe(0);
      expect(resumed.json.mode).toBe("resumed");
      expect(resumed.err).toMatch(SCRIPT_FAILED);
      expect(takeCalls()).toEqual([installed(f), scripted(f)]);

      // A script that could not start still stops a debug run.
      vi.stubEnv("SCRIPT_EXIT", "127");
      const notRun = await setup(f.repo, "debug", "--worktrees");
      expect(notRun.code, notRun.err).toBe(6);
      expect(notRun.err).toContain(SCRIPT);
    },
    localLimit(60_000),
  );

  it(
    "a build resumed in its own worktree goes on when the declared script fails",
    async () => {
      const f = declaring();
      vi.stubEnv("SCRIPT_EXIT", "0");
      const created = await setup(f.repo, "build", "--worktrees");
      expect(created.code, created.err).toBe(0);
      takeCalls();

      vi.stubEnv("SCRIPT_EXIT", "1");
      const resumed = await setup(f.repo, "build", "--worktrees");
      expect(resumed.code, resumed.err).toBe(0);
      expect(resumed.json).toMatchObject({ mode: "resumed", installed: true });
      expect(resumed.err).toContain("setup-script-output");
      expect(resumed.err).toMatch(SCRIPT_FAILED);
      expect(takeCalls()).toEqual([installed(f), scripted(f)]);

      // The next setup runs the failed script again.
      const again = await setup(f.repo, "build", "--worktrees");
      expect(again.code, again.err).toBe(0);
      expect(takeCalls()).toEqual([installed(f), scripted(f)]);
    },
    localLimit(60_000),
  );

  it(
    "setup runs the declared script with the variables of the project's .envrc",
    async () => {
      // A local shell that never loaded `.envrc`, with a `direnv` that loads it on `exec`.
      stubDirenv(path.dirname(stubLog));
      vi.stubEnv("BKIT_RUNTIME", "LOCAL");
      vi.stubEnv("CI", "");
      vi.stubEnv("BKIT_PRE_PUSH_LOGGED", "");
      vi.stubEnv("WT_FROM_ENVRC", undefined);

      /** A fixture that tracks a `.envrc`, whose stub records the variable each call sees. */
      function withEnvrc(...markers: string[]): Fixture {
        const f = declaring();
        advanceDev(f, ".envrc", "export WT_FROM_ENVRC=loaded\n");
        for (const marker of markers) advanceDev(f, marker, "");
        git(f.repo, "pull", "-q", "origin", "dev");
        fs.writeFileSync(
          path.join(path.dirname(stubLog), PACKAGE_RUNNER),
          `#!/bin/sh\necho "$PWD $* seen=\${WT_FROM_ENVRC:-unset}" >> "${stubLog}"\n`,
        );
        return f;
      }

      const f = withEnvrc();
      const r = await setup(f.repo, "build", "--worktrees");
      expect(r.code, r.err).toBe(0);
      expect(takeCalls()).toEqual([`${installed(f)} seen=unset`, `${scripted(f)} seen=loaded`]);

      // Variables that cannot be loaded: the script does not start.
      const blocked = withEnvrc(".envrc-untrusted");
      const refused = await setup(blocked.repo, "build", "--worktrees");
      expect(refused.code, refused.err).toBe(6);
      expect(refused.err).toContain(".envrc is not trusted");
      expect(takeCalls()).toEqual([`${installed(blocked)} seen=unset`]);
    },
    localLimit(60_000),
  );
});

describe("bkit worktrees setup — no worktrees, starting on dev", () => {
  const BRANCH = `feat/${FID}`;
  const WORKFLOWS_THAT_SWITCH = ["design", "plan", "build"];

  /** A fixture on `dev` with nothing uncommitted: the untracked `.env` is removed. */
  function cleanOnDev(): Fixture {
    const f = fixture();
    fs.rmSync(path.join(f.repo, ".env"));
    return f;
  }
  const current = (f: Fixture) => git(f.repo, "branch", "--show-current");
  const head = (cwd: string) => git(cwd, "rev-parse", "HEAD");

  it(
    "a run without worktrees leaves a clean dev for its branch",
    async () => {
      for (const workflow of WORKFLOWS_THAT_SWITCH) {
        const f = cleanOnDev();
        const tip = advanceDev(f, "b.txt", "new\n");
        const r = await setup(f.repo, workflow);
        expect(r.code, r.err).toBe(0);
        expect(r.json).toMatchObject({ mode: "adopted", branch: BRANCH, worktreePath: f.repo });
        expect(current(f)).toBe(BRANCH);
        // No feature branch anywhere: a new one is cut off a freshly fetched dev.
        expect(head(f.repo)).toBe(tip);
        expect(fs.existsSync(wtOf(f))).toBe(false);
      }

      const local = cleanOnDev();
      git(local.repo, "switch", "-q", "-c", BRANCH);
      git(local.repo, "commit", "-q", "--allow-empty", "-m", "local feature work");
      const featTip = head(local.repo);
      git(local.repo, "switch", "-q", "dev");
      const r = await setup(local.repo, "build");
      expect(r.code, r.err).toBe(0);
      expect(current(local)).toBe(BRANCH);
      expect(head(local.repo)).toBe(featTip);
    },
    localLimit(60_000),
  );

  it(
    "a run without worktrees on a dev with uncommitted changes refuses and names the files",
    async () => {
      for (const workflow of WORKFLOWS_THAT_SWITCH) {
        const f = cleanOnDev();
        fs.writeFileSync(path.join(f.repo, "a.txt"), "edited\n");
        fs.writeFileSync(path.join(f.repo, "untracked-note.txt"), "new\n");
        const r = await setup(f.repo, workflow);
        expect(r.code, r.err).toBe(7);
        expect(r.err).toContain("a.txt");
        expect(r.err).toContain("untracked-note.txt");
        expect(current(f)).toBe("dev");
        expect(git(f.repo, "branch", "--list", BRANCH)).toBe("");
        expect(fs.readFileSync(path.join(f.repo, "a.txt"), "utf-8")).toBe("edited\n");
      }

      // One untracked file is enough.
      const untracked = fixture();
      const r = await setup(untracked.repo, "build");
      expect(r.code, r.err).toBe(7);
      expect(r.err).toContain(".env");
      expect(current(untracked)).toBe("dev");
    },
    localLimit(60_000),
  );

  it(
    "a run without worktrees takes the feature branch that origin holds",
    async () => {
      for (const workflow of WORKFLOWS_THAT_SWITCH) {
        const f = cleanOnDev();
        git(f.seed, "commit", "-q", "--allow-empty", "-m", "feature work");
        git(f.seed, "push", "-q", "origin", `HEAD:${BRANCH}`);
        const r = await setup(f.repo, workflow);
        expect(r.code, r.err).toBe(0);
        expect(r.json).toMatchObject({ mode: "adopted", branch: BRANCH, worktreePath: f.repo });
        expect(current(f)).toBe(BRANCH);
        expect(head(f.repo)).toBe(head(f.seed));
      }
    },
    localLimit(60_000),
  );

  it("a design run without worktrees cuts its branch off origin/dev while local dev is ahead", async () => {
    const f = cleanOnDev();
    fs.writeFileSync(path.join(f.repo, "held.txt"), "unpushed\n");
    git(f.repo, "add", "held.txt");
    git(f.repo, "commit", "-q", "-m", "held on local dev");
    const tip = git(f.repo, "rev-parse", "origin/dev");

    const r = await setup(f.repo, "design");
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({ mode: "adopted", branch: BRANCH, baseRef: "origin/dev" });
    expect(current(f)).toBe(BRANCH);
    expect(head(f.repo)).toBe(tip);
    expect(fs.existsSync(path.join(f.repo, "held.txt"))).toBe(false);
  });

  it(
    "a run without worktrees does not leave a dev that another live run works on",
    async () => {
      const OTHER = "77-other";
      const f = cleanOnDev();
      advanceDev(f, ".gitignore", ".worktrees/\ndocs/plans/*/logs/**/.lock\n");
      git(f.repo, "pull", "-q", "origin", "dev");
      const bkit = async (...argv: string[]) => {
        const out: string[] = [];
        const err: string[] = [];
        const code = await runCommand(
          [...argv, "--json"],
          [worktreesCommand, locksCommand, workflowsCommand],
          {
            classicVerbs: new Set(),
            cwd: f.repo,
            io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
          },
        );
        expect(code, err.join("")).toBe(0);
        return JSON.parse(out.join(""));
      };
      // Another feature's debug run, in place on dev: its record, its lock and its status log.
      const other = [`--fid=${OTHER}`, `--month=${MONTH}`];
      await bkit("worktrees", "setup", "--workflow=debug", ...other);
      const lock = await bkit("locks", "acquire", "--kind=workflow", "--workflow=debug", ...other);
      await bkit(
        "workflows",
        "start",
        "--workflow=debug",
        ...other,
        "--lock-held",
        `--token=${lock.token}`,
      );
      git(f.repo, "add", "-A");
      git(f.repo, "commit", "-q", "-m", "other run's status log");
      git(f.repo, "push", "-q", "origin", "dev");
      expect(git(f.repo, "status", "--porcelain")).toBe("");

      for (const workflow of WORKFLOWS_THAT_SWITCH) {
        const r = await setup(f.repo, workflow);
        expect(r.code, r.err).toBe(13);
        expect(r.err).toContain(OTHER);
        expect(current(f)).toBe("dev");
        expect(git(f.repo, "branch", "--list", BRANCH)).toBe("");
      }

      // A record whose run is over does not block the switch.
      await bkit("locks", "release", "--kind=workflow", "--workflow=debug", ...other);
      const r = await setup(f.repo, "build");
      expect(r.code, r.err).toBe(0);
      expect(current(f)).toBe(BRANCH);
    },
    localLimit(60_000),
  );

  const untrackedFiles = (f: Fixture) =>
    git(f.repo, "ls-files", "--others", "--exclude-standard").split("\n").filter(Boolean);

  it(
    "a run without worktrees leaves a dev that holds only the files of its own first step",
    async () => {
      const f = cleanOnDev();
      advanceDev(f, ".gitignore", ".worktrees/\n");
      advanceDev(f, "package.json", '{"private":true,"bkit":{"tracker":{"default":"github"}}}\n');
      git(f.repo, "pull", "-q", "origin", "dev");
      // The tracker is unavailable: this `gh` answers first on PATH and fails every call.
      const ghCalls = path.join(path.dirname(stubLog), "gh.log");
      const gh = path.join(path.dirname(stubLog), "gh");
      fs.writeFileSync(
        gh,
        `#!/bin/sh\necho "$*" >> "${ghCalls}"\necho "HTTP 503: unavailable" >&2\nexit 1\n`,
      );
      fs.chmodSync(gh, 0o755);
      const cli = (...args: string[]) => {
        const res = spawnSync(
          requireTsx(),
          [path.resolve(".bkit/core/engine/cli.ts"), ...args, "--json"],
          {
            cwd: f.repo,
            encoding: "utf-8",
            env: {
              ...process.env,
              BKIT_ENGINE_JOURNAL: "off",
              BKIT_NO_UPDATE_CHECK: "1",
              BKIT_GH_TOKEN: "disposable-fixture-token",
            },
          },
        );
        expect(res.status, res.stderr).toBe(0);
        return JSON.parse(res.stdout);
      };
      const { sessionDir } = cli("repo", "info");

      const comment = cli(
        "issues",
        "comment",
        "--post",
        "--issue=42",
        "--workflow=build",
        "--step-number=1",
        "--step-title=Start Workflow",
        `--session-dir=${sessionDir}`,
      );
      expect(comment.tracker).toMatchObject({ done: false });
      expect(fs.readFileSync(ghCalls, "utf-8")).not.toBe("");
      const commentFile = path.relative(f.repo, comment.commentFile);
      expect(commentFile).toMatch(/^tmp\/bkit-comment-[0-9a-f]+\.md$/);
      expect(untrackedFiles(f).sort()).toEqual([".bkit/friction.jsonl", commentFile].sort());

      const r = await setup(f.repo, "build");
      expect(r.code, r.err).toBe(0);
      expect(r.json).toMatchObject({ mode: "adopted", branch: BRANCH, worktreePath: f.repo });
      expect(current(f)).toBe(BRANCH);
    },
    localLimit(60_000),
  );

  it(
    "a run without worktrees refuses one more untracked file in tmp and names only that file",
    async () => {
      const f = cleanOnDev();
      const own = "tmp/bkit-comment-0123456789ab.md";
      const friction = ".bkit/friction.jsonl";
      const write = (file: string, body: string) => {
        fs.mkdirSync(path.dirname(path.join(f.repo, file)), { recursive: true });
        fs.writeFileSync(path.join(f.repo, file), body);
      };
      write(own, "comment\n");
      write(friction, "{}\n");
      write("tmp/other-note.md", "mine\n");

      const r = await setup(f.repo, "build");
      expect(r.code, r.err).toBe(7);
      expect(r.err).toContain("tmp/other-note.md");
      expect(r.err).not.toContain(own);
      expect(r.err).not.toContain(friction);
      expect(current(f)).toBe("dev");

      // A tracked friction.jsonl with changes is the project's own work.
      fs.rmSync(path.join(f.repo, "tmp/other-note.md"));
      git(f.repo, "add", friction);
      git(f.repo, "commit", "-q", "-m", "track friction");
      write(friction, '{"changed":true}\n');
      expect(untrackedFiles(f)).toEqual([own]);

      const tracked = await setup(f.repo, "build");
      expect(tracked.code, tracked.err).toBe(7);
      expect(tracked.err).toContain(friction);
      expect(tracked.err).not.toContain(own);
      expect(current(f)).toBe("dev");
    },
    localLimit(60_000),
  );
});
