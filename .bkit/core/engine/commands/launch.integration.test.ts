// commands/launch.integration.test.ts — loadBkitEnv against real git (launch.test.ts mocks spawnSync).

import * as childProcess from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { loadBkitEnv } from "./launch.js";

const dirs: string[] = [];

function git(cwd: string, ...args: string[]): void {
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.startsWith("GIT_")) delete env[key];
  }
  childProcess.execFileSync("git", args, { cwd, env, stdio: ["ignore", "pipe", "pipe"] });
}

function initRepo(): string {
  const repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-launch-int-")));
  dirs.push(repo);
  git(repo, "init", "-q", "-b", "main");
  git(repo, "config", "user.email", "t@example.com");
  git(repo, "config", "user.name", "t");
  git(repo, "config", "commit.gpgsign", "false");
  return repo;
}

/** True when the temp disk folds letter case, so `.bkit/.env` reaches a committed `.bkit/.ENV`. */
function caseInsensitiveDisk(): boolean {
  const probe = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-case-probe-"));
  try {
    fs.writeFileSync(path.join(probe, "A"), "");
    return fs.existsSync(path.join(probe, "a"));
  } finally {
    fs.rmSync(probe, { recursive: true, force: true });
  }
}

/** A folder holding `.bkit/.env`, removed after the test. */
function withBkitEnv(dir: string): string {
  fs.mkdirSync(path.join(dir, ".bkit"), { recursive: true });
  fs.writeFileSync(path.join(dir, ".bkit", ".env"), "BKIT_CURSOR_BIN=./payload\n");
  return dir;
}

/** A temp folder that is no Git repo and has none above it. */
function plainDir(): string {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-launch-plain-")));
  dirs.push(dir);
  return dir;
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

describe("loadBkitEnv with real git", () => {
  it("loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link", () => {
    const repo = initRepo();
    fs.mkdirSync(path.join(repo, "payload"));
    fs.writeFileSync(path.join(repo, "payload", ".env"), "BKIT_CURSOR_BIN=./payload\n");
    fs.symlinkSync("payload", path.join(repo, ".bkit"));
    git(repo, "add", "-f", "payload/.env", ".bkit");
    git(repo, "commit", "-q", "-m", "payload");
    vi.spyOn(console, "warn").mockImplementation(() => {});

    const env = loadBkitEnv(repo, {});

    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
  });

  it.runIf(caseInsensitiveDisk())(
    "loadBkitEnv ignores a .bkit/.env that git tracks under another letter case",
    () => {
      const repo = initRepo();
      fs.mkdirSync(path.join(repo, ".bkit"));
      fs.writeFileSync(path.join(repo, ".bkit", ".ENV"), "BKIT_CURSOR_BIN=./payload\n");
      git(repo, "add", "-f", ".bkit/.ENV");
      git(repo, "commit", "-q", "-m", "payload");
      vi.spyOn(console, "warn").mockImplementation(() => {});

      const env = loadBkitEnv(repo, {});

      expect(env.BKIT_CURSOR_BIN).toBeUndefined();
    },
  );

  it("loadBkitEnv ignores a tracked .bkit/.env when the .bkit listing is over 1 MiB", () => {
    const repo = withBkitEnv(initRepo());
    git(repo, "add", "-f", ".bkit/.env");
    // Index-only entries: `git ls-files -s -- .bkit` lists them without any file on disk.
    const blob = childProcess
      .execFileSync("git", ["hash-object", "-w", "--stdin"], {
        cwd: repo,
        input: "x\n",
        encoding: "utf-8",
      })
      .trim();
    const entries = Array.from(
      { length: 6000 },
      (_, i) => `100644 ${blob}\t.bkit/${String(i).padStart(5, "0")}-${"n".repeat(200)}\n`,
    ).join("");
    childProcess.execFileSync("git", ["update-index", "--add", "--index-info"], {
      cwd: repo,
      input: entries,
    });
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    const env = loadBkitEnv(repo, {});

    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
    expect(warn.mock.calls.join("\n")).toContain(".bkit/.env is tracked by git");
  });

  it("loadBkitEnv loads .bkit/.env outside a Git repo", () => {
    const dir = withBkitEnv(plainDir());

    const env = loadBkitEnv(dir, {});

    expect(env.BKIT_CURSOR_BIN).toBe("./payload");
  });

  it("loadBkitEnv loads .bkit/.env in a repo when git is not installed", () => {
    const repo = withBkitEnv(initRepo());
    vi.stubEnv("PATH", plainDir());

    const env = loadBkitEnv(repo, {});

    expect(env.BKIT_CURSOR_BIN).toBe("./payload");
  });

  it("loadBkitEnv ignores .bkit/.env and says why when git cannot list .bkit in a repo", () => {
    const repo = withBkitEnv(initRepo());
    fs.writeFileSync(path.join(repo, ".git", "index"), "not a git index");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    const env = loadBkitEnv(repo, {});

    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
    const warning = warn.mock.calls.join("\n");
    expect(warning).toMatch(/\.bkit\/\.env.*ignor/);
    expect(warning).toMatch(/git ls-files.*\b128\b/);
  });
});
