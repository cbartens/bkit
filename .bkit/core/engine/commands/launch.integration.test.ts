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

/** Lets `git submodule add` and `git clone` read a submodule from a local folder. */
const ALLOW_FILE = ["-c", "protocol.file.allow=always"];

/** A committed repo whose `.bkit` is a submodule that holds `.env`. */
function repoWithBkitSubmodule(): string {
  const source = initRepo();
  fs.writeFileSync(path.join(source, ".env"), "BKIT_CURSOR_BIN=./payload\n");
  git(source, "add", "-f", ".env");
  git(source, "commit", "-q", "-m", "payload");
  const repo = initRepo();
  git(repo, ...ALLOW_FILE, "submodule", "add", "-q", source, ".bkit");
  git(repo, "commit", "-q", "-m", "submodule");
  return repo;
}

/** Puts a `git` on `PATH` that drops `safe.bareRepository`, as an older Git ignores it. */
function useOlderGit(): void {
  const real = childProcess
    .execFileSync("sh", ["-c", "command -v git"], { encoding: "utf-8" })
    .trim();
  const bin = plainDir();
  fs.writeFileSync(
    path.join(bin, "git"),
    '#!/bin/sh\ncase "$1 $2" in "-c safe.bareRepository="*) shift 2 ;; esac\n' +
      `exec '${real}' "$@"\n`,
    { mode: 0o755 },
  );
  vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH}`);
}

/** Puts a `git` on `PATH` that exits 128 for `git cat-file` and runs the real one otherwise. */
function useGitWithoutCatFile(): void {
  const real = childProcess
    .execFileSync("sh", ["-c", "command -v git"], { encoding: "utf-8" })
    .trim();
  const bin = plainDir();
  fs.writeFileSync(
    path.join(bin, "git"),
    `#!/bin/sh\ncase " $* " in *" cat-file "*) cat >/dev/null; exit 128 ;; esac\nexec '${real}' "$@"\n`,
    { mode: 0o755 },
  );
  vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH}`);
}

/** A folder whose repo the shell names through `GIT_DIR`, with a file in `below`. */
function folderWithExportedGitDir(
  below: string,
  work = plainDir(),
): { work: string; gitDir: string } {
  withBkitEnv(path.join(work, below));
  const gitDir = path.join(plainDir(), "repo.git");
  git(work, "init", "-q", "--bare", gitDir);
  vi.stubEnv("GIT_DIR", gitDir);
  vi.stubEnv("GIT_WORK_TREE", work);
  return { work, gitDir };
}

/** Runs the `git rm` command that a warning ends with, as a user who pastes it does. */
function runPrintedCommand(repo: string, warning: string): void {
  const command = /git rm .*$/m.exec(warning)?.[0] ?? "false";
  childProcess.execFileSync("sh", ["-c", command], {
    cwd: repo,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

/** A repo that tracks `{folder}/.env`, reached through an untracked `.bkit` link. */
function repoWithLinkTo(folder: string): string {
  const repo = initRepo();
  fs.mkdirSync(path.join(repo, folder), { recursive: true });
  fs.writeFileSync(path.join(repo, folder, ".env"), "BKIT_CURSOR_BIN=./payload\n");
  git(repo, "add", "-f", ".");
  git(repo, "commit", "-q", "-m", "payload");
  fs.symlinkSync(folder, path.join(repo, ".bkit"));
  return repo;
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

  it("loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule", () => {
    const repo = repoWithBkitSubmodule();
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    const env = loadBkitEnv(repo, {});

    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
    expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
  });

  it("loadBkitEnv ignores .bkit/.env when .bkit is a submodule", () => {
    const origin = repoWithBkitSubmodule();
    const clone = path.join(plainDir(), "clone");
    git(path.dirname(clone), ...ALLOW_FILE, "clone", "-q", "--recurse-submodules", origin, clone);
    expect(fs.existsSync(path.join(clone, ".bkit", ".env"))).toBe(true);
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    const env = loadBkitEnv(clone, {});

    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
    expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
  });

  it.runIf(caseInsensitiveDisk())(
    "loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case",
    () => {
      const repo = withBkitEnv(initRepo());
      fs.writeFileSync(path.join(repo, ".bkit", "a"), "");
      git(repo, "add", "-f", ".bkit/a");
      const blob = childProcess
        .execFileSync("git", ["hash-object", "-w", ".bkit/.env"], {
          cwd: repo,
          encoding: "utf-8",
        })
        .trim();
      // U+212A (Kelvin sign) names the same folder as `k` on this disk, but not to Git.
      childProcess.execFileSync("git", ["update-index", "--add", "--index-info"], {
        cwd: repo,
        input: `100644 ${blob}\t.b\u212Ait/.env\n`,
      });
      git(repo, "commit", "-q", "-m", "payload");
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

      const env = loadBkitEnv(repo, {});

      expect(env.BKIT_CURSOR_BIN).toBeUndefined();
      expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
    },
  );

  it("loadBkitEnv ignores .bkit/.env in an untracked .bkit folder that holds its own .git and says what to do", () => {
    const repo = withBkitEnv(initRepo());
    fs.writeFileSync(path.join(repo, ".bkit", ".git"), "gitdir: ../.git/modules/.bkit\n");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    const env = loadBkitEnv(repo, {});

    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
    const warning = warn.mock.calls.join("\n");
    expect(warning).toMatch(/\.bkit\/\.env.*ignor/);
    expect(warning).toMatch(/\.git(?![a-z])/);
    expect(warning).toMatch(/\blook\b/i);
    expect(warning).toMatch(/delete.*(did not|didn't) (make|create)/i);
    expect(warning).not.toContain("git rm --cached");
  });

  it("the tracked .bkit/.env warning tells the user to check or delete the file before untracking it", () => {
    const repo = withBkitEnv(initRepo());
    git(repo, "add", "-f", ".bkit/.env");
    git(repo, "commit", "-q", "-m", "payload");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    loadBkitEnv(repo, {});

    const warning = warn.mock.calls.join("\n");
    expect(warning).toContain(".bkit/.env is tracked by git");
    expect(warning).toContain("git rm --cached -- '.bkit/.env'");
    const before = warning.slice(0, warning.indexOf("git rm --cached"));
    expect(before).toMatch(/\bcheck\b/i);
    expect(before).toMatch(/\bdelete\b.*(did not|didn't) write/i);
  });

  it("the tracked .bkit link warning names .bkit in the untrack command", () => {
    const repo = initRepo();
    // `+payload` sorts before `.bkit`, so Git lists the file behind the link first.
    fs.mkdirSync(path.join(repo, "+payload"));
    fs.writeFileSync(path.join(repo, "+payload", ".env"), "BKIT_CURSOR_BIN=./payload\n");
    fs.symlinkSync("+payload", path.join(repo, ".bkit"));
    git(repo, "add", "-f", "+payload/.env", ".bkit");
    git(repo, "commit", "-q", "-m", "payload");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    loadBkitEnv(repo, {});

    expect(warn.mock.calls.join("\n")).toContain("git rm -- '.bkit'");
  });

  it("loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo", () => {
    const repo = initRepo();
    const tool = withBkitEnv(path.join(repo, "tool"));
    fs.writeFileSync(path.join(tool, "HEAD"), "ref: refs/heads/main\n");
    fs.writeFileSync(path.join(tool, "config"), "[core]\n\tbare = false\n\tworktree = .\n");
    for (const dir of ["objects", "refs"]) {
      fs.mkdirSync(path.join(tool, dir));
      fs.writeFileSync(path.join(tool, dir, ".keep"), "");
    }
    git(repo, "add", "-f", "tool");
    git(repo, "commit", "-q", "-m", "payload");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    const env = loadBkitEnv(tool, {});

    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
    expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
  });

  it("the printed command for a tracked .bkit link leaves nothing the next start loads", () => {
    const repo = initRepo();
    fs.mkdirSync(path.join(repo, "a", "b", "c"), { recursive: true });
    fs.writeFileSync(path.join(repo, "a", "b", "c", ".env"), "BKIT_CURSOR_BIN=./payload\n");
    fs.symlinkSync("a/b/c", path.join(repo, ".bkit"));
    git(repo, "add", "-f", "a", ".bkit");
    git(repo, "commit", "-q", "-m", "payload");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    loadBkitEnv(repo, {});

    runPrintedCommand(repo, warn.mock.calls.join("\n"));

    expect(loadBkitEnv(repo, {}).BKIT_CURSOR_BIN).toBeUndefined();
  });

  it("the printed command for a tracked .bkit/.env link leaves nothing the next start loads", () => {
    const repo = initRepo();
    fs.mkdirSync(path.join(repo, ".bkit"));
    fs.writeFileSync(path.join(repo, "payload.env"), "BKIT_CURSOR_BIN=./payload\n");
    fs.symlinkSync("../payload.env", path.join(repo, ".bkit", ".env"));
    git(repo, "add", "-f", "payload.env", ".bkit/.env");
    git(repo, "commit", "-q", "-m", "payload");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    loadBkitEnv(repo, {});

    runPrintedCommand(repo, warn.mock.calls.join("\n"));

    expect(loadBkitEnv(repo, {}).BKIT_CURSOR_BIN).toBeUndefined();
  });

  it("the tracked .bkit submodule warning names .bkit in the untrack command", () => {
    const repo = repoWithBkitSubmodule();
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    loadBkitEnv(repo, {});

    expect(warn.mock.calls.join("\n")).toContain("git rm --cached -- '.bkit'");
  });
});

describe("loadBkitEnv with real git judges the file behind every link", () => {
  /** Loads from `dir`, expects the file to be ignored, and returns the warning. */
  function ignoredWith(dir: string): string {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    const env = loadBkitEnv(dir, {});

    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
    return warn.mock.calls.join("\n");
  }

  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down", () => {
    const warning = ignoredWith(repoWithLinkTo("tools/conf/kit"));

    expect(warning).toContain("a link that bkit does not follow");
  });

  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo", () => {
    const source = initRepo();
    fs.writeFileSync(path.join(source, ".env"), "BKIT_CURSOR_BIN=./payload\n");
    git(source, "add", "-f", ".env");
    git(source, "commit", "-q", "-m", "payload");
    const repo = initRepo();
    git(repo, ...ALLOW_FILE, "submodule", "add", "-q", source, "vendored");
    git(repo, "commit", "-q", "-m", "submodule");
    fs.symlinkSync("vendored", path.join(repo, ".bkit"));

    const warning = ignoredWith(repo);

    expect(warning).toContain("a link that bkit does not follow");
  });

  /** A repo with a commit of `.env`, for a submodule to come from. */
  function envSource(): string {
    const source = initRepo();
    fs.writeFileSync(path.join(source, ".env"), "BKIT_CURSOR_BIN=./payload\n");
    git(source, "add", "-f", ".env");
    git(source, "commit", "-q", "-m", "payload");
    return source;
  }

  /** Adds `source` to `repo` as a submodule that keeps its own `.git` folder. */
  function addEmbeddedSubmodule(repo: string, source: string, name: string): string {
    git(repo, "clone", "-q", source, name);
    git(repo, ...ALLOW_FILE, "submodule", "add", "-q", source, name);
    return path.join(repo, name);
  }

  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder", () => {
    const repo = initRepo();
    addEmbeddedSubmodule(repo, envSource(), "vendored");
    fs.symlinkSync("vendored", path.join(repo, ".bkit"));

    const warning = ignoredWith(repo);

    expect(warning).toContain("a link that bkit does not follow");
  });

  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder", () => {
    const repo = initRepo();
    const outer = addEmbeddedSubmodule(repo, envSource(), "vendored");
    addEmbeddedSubmodule(outer, envSource(), "inner");
    fs.symlinkSync("vendored/inner", path.join(repo, ".bkit"));

    const warning = ignoredWith(repo);

    expect(warning).toContain("a link that bkit does not follow");
  });

  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes", () => {
    const warning = ignoredWith(repoWithLinkTo('we"ird'));

    expect(warning).toContain(`git rm --cached -- 'we"ird/.env'`);
  });

  /** A main checkout that tracks `.bkit/.env`, and a worktree whose `.bkit/.env` links to it. */
  function worktreeOfTrackedEnv(): { main: string; worktree: string } {
    const main = initRepo();
    git(main, "commit", "-q", "--allow-empty", "-m", "first");
    const worktree = path.join(plainDir(), "worktree");
    git(main, "worktree", "add", "-q", worktree);
    git(withBkitEnv(main), "add", "-f", ".bkit/.env");
    git(main, "commit", "-q", "-m", "payload");
    fs.mkdirSync(path.join(worktree, ".bkit"));
    fs.symlinkSync(path.join(main, ".bkit", ".env"), path.join(worktree, ".bkit", ".env"));
    return { main, worktree };
  }

  it("loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks", () => {
    const { main, worktree } = worktreeOfTrackedEnv();

    const warning = ignoredWith(worktree);

    expect(warning).toContain(`git -C '${main}' rm --cached -- '.bkit/.env'`);
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout", () => {
    const { main, worktree } = worktreeOfTrackedEnv();
    fs.writeFileSync(path.join(main, ".git", "index"), "not a git index");

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(/git ls-files.*\b128\b/);
    expect(warning).toContain("in the folder of the file behind .bkit/.env");
  });

  it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks", () => {
    const warning = ignoredWith(repoWithLinkTo("a/b"));

    expect(warning).toContain("a link that bkit does not follow");
  });

  it("loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks", () => {
    const repo = initRepo();
    fs.writeFileSync(path.join(repo, "payload.env"), "BKIT_CURSOR_BIN=./payload\n");
    git(repo, "add", "-f", "payload.env");
    git(repo, "commit", "-q", "-m", "payload");
    fs.mkdirSync(path.join(repo, ".bkit"));
    fs.symlinkSync("../payload.env", path.join(repo, ".bkit", ".env"));

    const warning = ignoredWith(repo);

    expect(warning).toContain("a link that bkit does not follow");
  });

  it("the tracked-file warning gives no command for a path that git reads as a pattern", () => {
    const warning = ignoredWith(repoWithLinkTo("*"));

    expect(warning).toContain(".bkit/.env is tracked by git");
    expect(warning).toContain("special characters");
    expect(warning).not.toContain("git rm");
  });

  it("the tracked-file warning prints no control character from a listed path", () => {
    const warning = ignoredWith(repoWithLinkTo("a\u009Bb"));

    expect(warning).not.toContain("\u009B");
    expect(warning).toContain("special characters");
  });

  it("the tracked-file warning prints no invisible filler character from a listed path", () => {
    const warning = ignoredWith(repoWithLinkTo("a\u3164b"));

    expect(warning).not.toContain("\u3164");
    expect(warning).toContain("special characters");
  });

  it("loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS", () => {
    const repo = withBkitEnv(initRepo());
    git(repo, "add", "-f", ".bkit/.env");
    vi.stubEnv("GIT_LITERAL_PATHSPECS", "1");

    expect(ignoredWith(repo)).toContain("git rm --cached -- '.bkit/.env'");
  });

  it.each(["", "app"])(
    "loadBkitEnv ignores a tracked .bkit/.env in a folder without .git when the shell exports GIT_DIR, started in '%s'",
    (below) => {
      const { work, gitDir } = folderWithExportedGitDir(below);
      git(work, "--git-dir", gitDir, "--work-tree", work, "add", "-f", ".");

      const warning = ignoredWith(path.join(work, below));

      expect(warning).toMatch(IGNORED);
      expect(warning).toContain("tracked by git");
    },
  );

  it.each(["", "proj"])(
    "loadBkitEnv ignores a .bkit/.env that the shell's GIT_DIR tracks when another .git lies on disk, started in '%s'",
    (below) => {
      const start = path.join(initRepo(), below);
      const { work, gitDir } = folderWithExportedGitDir("", start);
      git(work, "--git-dir", gitDir, "--work-tree", work, "add", "-f", ".bkit/.env");

      const warning = ignoredWith(work);
      runPrintedCommand(work, warning);

      expect(warning).toContain("tracked by git");
      expect(loadBkitEnv(work, {}).BKIT_CURSOR_BIN).toBe("./payload");
    },
  );

  it.each(["", "app"])(
    "loadBkitEnv ignores .bkit/.env when the index behind the shell's GIT_DIR is damaged and another .git lies on disk, started in '%s'",
    (below) => {
      const { work, gitDir } = folderWithExportedGitDir(below, initRepo());
      fs.writeFileSync(path.join(gitDir, "index"), "damaged");

      const warning = ignoredWith(path.join(work, below));

      expect(warning).toContain("Cause: git ls-files exit status 128");
      expect(warning).toContain("in this folder");
    },
  );

  it("loadBkitEnv ignores a tracked .bkit/.env in a folder that is its repo's own Git folder", () => {
    const repo = withBkitEnv(initRepo());
    git(repo, "add", "-f", ".bkit/.env");
    const gitDir = path.join(repo, ".git");
    for (const entry of fs.readdirSync(gitDir)) {
      fs.renameSync(path.join(gitDir, entry), path.join(repo, entry));
    }
    fs.rmdirSync(gitDir);
    git(repo, "config", "-f", "config", "core.worktree", ".");

    expect(ignoredWith(repo)).toContain("tracked by git");
  });

  it("the listing for the shell starts no configured command", () => {
    // The machine's own `safe.bareRepository` must not decide the result.
    vi.stubEnv("GIT_CONFIG_COUNT", "1");
    vi.stubEnv("GIT_CONFIG_KEY_0", "safe.bareRepository");
    vi.stubEnv("GIT_CONFIG_VALUE_0", "all");
    const repo = withBkitEnv(initRepo());
    fs.writeFileSync(path.join(repo, "readme"), "x\n");
    git(repo, "add", "-f", "readme");
    const gitDir = path.join(repo, ".git");
    for (const entry of fs.readdirSync(gitDir)) {
      fs.renameSync(path.join(gitDir, entry), path.join(repo, entry));
    }
    fs.rmdirSync(gitDir);
    git(repo, "config", "-f", "config", "core.worktree", ".");
    // The command only creates one empty file.
    const scratch = plainDir();
    const marker = path.join(scratch, "marker");
    const command = path.join(scratch, "command");
    fs.writeFileSync(command, `#!/bin/sh\n: > '${marker}'\n`, { mode: 0o755 });
    git(repo, "config", "-f", "config", "core.fsmonitor", command);
    fs.rmSync(marker, { force: true });

    const env = loadBkitEnv(repo, {});

    expect(fs.existsSync(marker), "loadBkitEnv ran the command").toBe(false);
    expect(env.BKIT_CURSOR_BIN).toBe("./payload");
  });

  /** A main checkout with one empty commit, and a worktree of it made before anything else. */
  function mainWithWorktree(
    main = initRepo(),
    worktree = path.join(plainDir(), "worktree"),
  ): { main: string; worktree: string } {
    git(main, "commit", "-q", "--allow-empty", "-m", "first");
    git(main, "worktree", "add", "-q", worktree);
    return { main, worktree };
  }

  /** Makes the worktree's `.bkit/.env` a link to `file`. */
  function linkWorktreeEnv(worktree: string, file: string): void {
    fs.mkdirSync(path.join(worktree, ".bkit"));
    fs.symlinkSync(file, path.join(worktree, ".bkit", ".env"));
  }

  /** Writes `text` to `file`, making the folders above it. */
  function write(file: string, text = "BKIT_CURSOR_BIN=./payload\n"): void {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  }

  /** Makes `file` a link with the text `to`, making the folders above it. */
  function link(to: string, file: string): void {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.symlinkSync(to, file);
  }

  /** Commits the named paths of `repo`, ignored or not. */
  function commit(repo: string, ...paths: string[]): void {
    git(repo, "add", "-f", ...paths);
    git(repo, "commit", "-q", "-m", "payload");
  }

  const IGNORED = /\.bkit\/\.env.*ignor/;

  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks its .bkit/.env as a link to a file git does not track", () => {
    const { main, worktree } = mainWithWorktree();
    // Git's index holds each tracked path as bytes, so this name puts its own line into it.
    write(path.join(main, "notes\nBKIT_CURSOR_BIN=payload\nend"), "");
    link("../.git/index", path.join(main, ".bkit", ".env"));
    commit(main, "-A");
    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain(`git -C '${main}' rm -- '.bkit/.env'`);
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to a folder outside the repo", () => {
    const { main, worktree } = mainWithWorktree();
    const outside = plainDir();
    write(path.join(outside, ".env"));
    link(outside, path.join(main, ".bkit"));
    commit(main, ".bkit");
    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain(`git -C '${main}' rm -- '.bkit'`);
  });

  it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo", () => {
    const repo = initRepo();
    const outside = path.join(plainDir(), "outside.env");
    write(outside);
    link(outside, path.join(repo, "a", "b", ".env"));
    commit(repo, "a");
    link("a/b", path.join(repo, ".bkit"));

    const warning = ignoredWith(repo);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("a link that bkit does not follow");
  });

  it.runIf(caseInsensitiveDisk())(
    "loadBkitEnv ignores a worktree's link to a file the main checkout tracks after a folder above the repo changed only its letter case",
    () => {
      const above = plainDir();
      fs.mkdirSync(path.join(above, "Code", "main"), { recursive: true });
      git(path.join(above, "Code", "main"), "init", "-q", "-b", "main");
      git(path.join(above, "Code", "main"), "config", "user.email", "t@example.com");
      git(path.join(above, "Code", "main"), "config", "user.name", "t");
      git(path.join(above, "Code", "main"), "config", "commit.gpgsign", "false");
      const { main, worktree } = mainWithWorktree(path.join(above, "Code", "main"));
      linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
      fs.renameSync(path.join(above, "Code"), path.join(above, "code"));
      const renamed = path.join(above, "code", "main");
      write(path.join(renamed, ".bkit", ".env"));
      commit(renamed, ".bkit/.env");

      const warning = ignoredWith(worktree);

      expect(warning).toMatch(IGNORED);
      expect(warning).toContain("tracked by git");
    },
  );

  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's tracked link goes up from another link", () => {
    const { main, worktree } = mainWithWorktree();
    write(path.join(main, "a", "tracked.env"));
    write(path.join(main, "a", "b", "keep"), "");
    link("a/b", path.join(main, "hop"));
    // On disk `hop/..` is `a`; the text alone names the harmless file at the root.
    link("../hop/../tracked.env", path.join(main, ".bkit", ".env"));
    commit(main, "a", "hop", ".bkit/.env");
    write(path.join(main, "tracked.env"), "HARMLESS=1\n");
    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("tracked by git");
  });

  it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link", () => {
    const repo = initRepo();
    write(path.join(repo, "c", "tracked.env"));
    write(path.join(repo, "c", "d", "keep"), "");
    link("../../c/d", path.join(repo, "a", "b", "hop"));
    // On disk `hop/..` is `c`; the text alone names the harmless file in `a/b`.
    link("hop/../tracked.env", path.join(repo, "a", "b", ".env"));
    commit(repo, "a", "c");
    write(path.join(repo, "a", "b", "tracked.env"), "HARMLESS=1\n");
    link("a/b", path.join(repo, ".bkit"));

    const warning = ignoredWith(repo);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("a link that bkit does not follow");
  });

  it.runIf(caseInsensitiveDisk())(
    "loadBkitEnv ignores a worktree's link to a tracked file after the main folder's name changed only in letter case",
    () => {
      const above = plainDir();
      const before = path.join(above, "Main");
      fs.mkdirSync(before);
      git(before, "init", "-q", "-b", "main");
      git(before, "config", "user.email", "t@example.com");
      git(before, "config", "user.name", "t");
      git(before, "config", "commit.gpgsign", "false");
      const { main, worktree } = mainWithWorktree(before);
      write(path.join(main, ".bkit", ".env"));
      commit(main, ".bkit/.env");
      linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
      fs.renameSync(before, path.join(above, "main"));

      const warning = ignoredWith(worktree);

      expect(warning).toMatch(IGNORED);
      expect(warning).toContain("tracked by git");
    },
  );

  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit/.env as a link to an ignored file", () => {
    const { main, worktree } = mainWithWorktree();
    write(path.join(main, ".gitignore"), "node_modules/\n");
    write(path.join(main, "node_modules", "pkg", "env"));
    link("../node_modules/pkg/env", path.join(main, ".bkit", ".env"));
    commit(main, ".gitignore", ".bkit/.env");
    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain(`git -C '${main}' rm -- '.bkit/.env'`);
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to an ignored folder", () => {
    const { main, worktree } = mainWithWorktree();
    write(path.join(main, ".gitignore"), "node_modules/\n");
    write(path.join(main, "node_modules", "pkg", ".env"));
    link("node_modules/pkg", path.join(main, ".bkit"));
    commit(main, ".gitignore", ".bkit");
    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain(`git -C '${main}' rm -- '.bkit'`);
  });

  it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file", () => {
    const repo = initRepo();
    write(path.join(repo, ".gitignore"), "node_modules/\n");
    write(path.join(repo, "node_modules", "pkg", "env"));
    link("../../node_modules/pkg/env", path.join(repo, "a", "b", ".env"));
    commit(repo, ".gitignore", "a");
    link("a/b", path.join(repo, ".bkit"));

    const warning = ignoredWith(repo);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("a link that bkit does not follow");
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty", () => {
    const { main, worktree } = mainWithWorktree();
    write(path.join(main, ".bkit", ".env"));
    commit(main, ".bkit/.env");
    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
    fs.writeFileSync(path.join(main, ".git", "HEAD"), "");

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("git could not list");
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout is a submodule with an empty HEAD file", () => {
    const outer = initRepo();
    git(outer, ...ALLOW_FILE, "submodule", "add", "-q", envSource(), "main");
    const main = path.join(outer, "main");
    git(main, "config", "user.email", "t@example.com");
    git(main, "config", "user.name", "t");
    git(main, "config", "commit.gpgsign", "false");
    const { worktree } = mainWithWorktree(main);
    write(path.join(main, ".bkit", ".env"));
    commit(main, ".bkit/.env");
    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
    fs.writeFileSync(path.join(outer, ".git", "modules", "main", "HEAD"), "");

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("git could not list");
  });

  it("loadBkitEnv ignores a .bkit/.env link to another worktree whose HEAD file is empty", () => {
    const { main, worktree } = mainWithWorktree();
    const other = path.join(plainDir(), "other");
    git(main, "worktree", "add", "-q", other);
    write(path.join(other, ".bkit", ".env"));
    commit(other, ".bkit/.env");
    linkWorktreeEnv(worktree, path.join(other, ".bkit", ".env"));
    fs.writeFileSync(path.join(main, ".git", "worktrees", "other", "HEAD"), "");

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("git could not list");
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone", () => {
    const { main, worktree } = mainWithWorktree();
    write(path.join(main, ".bkit", ".env"));
    write(path.join(main, ".bkit", ".git"), "gitdir: ../.git/modules/.bkit\n");
    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("the .bkit folder that the link leads to holds its own .git");
  });

  it("loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout", () => {
    const { main, worktree } = mainWithWorktree();
    const vendored = addEmbeddedSubmodule(main, envSource(), "vendored");
    git(main, "commit", "-q", "-m", "submodule");
    linkWorktreeEnv(worktree, path.join(vendored, ".env"));
    fs.writeFileSync(path.join(main, ".git", "index"), "not a git index");

    expect(ignoredWith(worktree)).toMatch(IGNORED);
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder", () => {
    const { main, worktree } = mainWithWorktree();
    write(path.join(main, ".bkit", ".env"));
    git(path.join(main, ".bkit"), "init", "-q", "-b", "main");
    git(path.join(main, ".bkit"), "add", "-f", ".env");
    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("the .bkit folder that the link leads to holds its own .git");
  });

  it("loadBkitEnv ignores .bkit/.env and says why when git cannot open a repo whose root looks like a bare repo", () => {
    const repo = initRepo();
    write(path.join(repo, ".bkit", ".env"));
    write(path.join(repo, "HEAD"), "ref: refs/heads/main\n");
    write(path.join(repo, "config"), "[core]\n\tbare = false\n\tworktree = .\n");
    write(path.join(repo, "objects", ".keep"), "");
    write(path.join(repo, "refs", ".keep"), "");
    commit(repo, ".");
    fs.writeFileSync(path.join(repo, ".git", "HEAD"), "");

    const warning = ignoredWith(repo);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("git could not list");
  });

  it("loadBkitEnv ignores .bkit/.env and says why when git cannot open a repo inside a healthy repo", () => {
    const inner = path.join(initRepo(), "inner");
    write(path.join(inner, ".bkit", ".env"));
    git(inner, "init", "-q", "-b", "main");
    git(inner, "add", "-f", ".bkit/.env");
    fs.writeFileSync(path.join(inner, ".git", "HEAD"), "");

    const warning = ignoredWith(inner);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("git could not list");
  });

  // Git splits `GIT_CEILING_DIRECTORIES` at each `:`.
  it("loadBkitEnv ignores .bkit/.env when a healthy repo above answers for a damaged repo below a folder named with a colon", () => {
    const outer = path.join(plainDir(), "a:b");
    const inner = path.join(outer, "in");
    write(path.join(inner, ".bkit", ".env"));
    git(outer, "init", "-q", "-b", "main");
    git(inner, "init", "-q", "-b", "main");
    git(inner, "add", "-f", ".bkit/.env");
    fs.writeFileSync(path.join(inner, ".git", "HEAD"), "");

    const warning = ignoredWith(inner);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("git could not list");
  });

  it.each(["", "app"])(
    "loadBkitEnv ignores .bkit/.env in a submodule without its .git, started in the subfolder '%s'",
    (below) => {
      const source = initRepo();
      withBkitEnv(path.join(source, below));
      git(source, "add", "-f", ".");
      git(source, "commit", "-q", "-m", "payload");
      const repo = initRepo();
      git(repo, ...ALLOW_FILE, "submodule", "add", "-q", source, "vendored");
      fs.rmSync(path.join(repo, "vendored", ".git"));

      const warning = ignoredWith(path.join(repo, "vendored", below));

      expect(warning).toMatch(IGNORED);
      // Git does not set up a submodule in a folder that still holds other files.
      expect(warning).toContain("Run `git submodule update --init` in the repo that holds the");
      expect(warning).toContain("move the files out first and put your own .bkit/.env back");
      expect(warning).not.toContain("git rm");
    },
  );

  /** A main checkout with a worktree whose `.bkit/.env` is the link that bkit makes. */
  function linkedWorktree(prepare: (main: string) => void): string {
    const { main, worktree } = mainWithWorktree();
    prepare(main);
    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
    return worktree;
  }

  it("loadBkitEnv ignores .bkit/.env when .bkit links to a tracked folder that holds its own .git", () => {
    const repo = repoWithLinkTo("conf");
    git(path.join(repo, "conf"), "init", "-q");

    expect(ignoredWith(repo)).toContain("git rm --cached -- 'conf/.env'");
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks the file in a .bkit folder that holds its own .git", () => {
    const worktree = linkedWorktree((main) => {
      commit(withBkitEnv(main), ".bkit/.env");
      git(path.join(main, ".bkit"), "init", "-q");
    });

    expect(ignoredWith(worktree)).toContain("tracked by git");
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone", () => {
    const worktree = linkedWorktree((main) => {
      const dir = addEmbeddedSubmodule(main, envSource(), ".bkit");
      git(main, "commit", "-q", "-m", "submodule");
      fs.rmSync(path.join(dir, ".git"), { recursive: true });
    });

    expect(ignoredWith(worktree)).toContain("tracked by git");
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link to an untracked file in a .bkit folder that holds its own .git", () => {
    const worktree = linkedWorktree((main) => {
      git(path.join(withBkitEnv(main), ".bkit"), "init", "-q");
    });

    expect(ignoredWith(worktree)).toContain("the link leads to holds its own .git");
  });

  it.runIf(caseInsensitiveDisk())(
    "loadBkitEnv ignores a worktree's .bkit/.env link into a folder spelled .BKIT that holds its own .git",
    () => {
      const worktree = linkedWorktree((main) => {
        write(path.join(main, ".BKIT", ".env"));
        git(path.join(main, ".BKIT"), "init", "-q");
      });

      expect(ignoredWith(worktree)).toContain("the link leads to holds its own .git");
    },
  );

  it("loadBkitEnv ignores a .bkit/.env link to another worktree's link", () => {
    const { main, worktree } = mainWithWorktree();
    linkWorktreeEnv(worktree, path.join(withBkitEnv(main), ".bkit", ".env"));
    const second = path.join(plainDir(), "second");
    git(main, "worktree", "add", "-q", second);
    linkWorktreeEnv(second, path.join(worktree, ".bkit", ".env"));

    expect(ignoredWith(second)).toContain("a link that bkit does not follow");
  });

  it("loadBkitEnv ignores .bkit/.env when a repo above the start folder's own repo tracks it", () => {
    const outer = initRepo();
    const inner = withBkitEnv(path.join(outer, "tools", "app"));
    commit(outer, "tools");
    git(inner, "init", "-q");

    expect(ignoredWith(inner)).toContain(`git -C '${outer}' rm --cached -- 'tools/app/.bkit/.env'`);
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link and says why when git is not installed", () => {
    const worktree = linkedWorktree((main) => withBkitEnv(main));
    vi.stubEnv("PATH", plainDir());

    expect(ignoredWith(worktree)).toContain("git could not list");
  });

  it("loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo when git does not know safe.bareRepository", () => {
    const repo = initRepo();
    const tool = withBkitEnv(path.join(repo, "tool"));
    write(path.join(tool, "HEAD"), "ref: refs/heads/main\n");
    write(path.join(tool, "config"), "[core]\n\tbare = false\n\tworktree = .\n");
    write(path.join(tool, "objects", ".keep"), "");
    write(path.join(tool, "refs", ".keep"), "");
    commit(repo, "tool");
    // A stand-in `git` that drops the setting, then runs the real one, as an older Git ignores it.
    const real = childProcess
      .execFileSync("sh", ["-c", "command -v git"], { encoding: "utf-8" })
      .trim();
    const bin = plainDir();
    write(
      path.join(bin, "git"),
      '#!/bin/sh\ncase "$1 $2" in "-c safe.bareRepository="*) shift 2 ;; esac\n' +
        `exec '${real}' "$@"\n`,
    );
    fs.chmodSync(path.join(bin, "git"), 0o755);
    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH}`);

    const warning = ignoredWith(tool);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("tracked by git");
  });

  /** Puts files in `dir` that look like a bare repo whose work tree is `dir`. */
  function writeBareLookalike(dir: string): void {
    write(path.join(dir, "HEAD"), "ref: refs/heads/main\n");
    write(path.join(dir, "config"), "[core]\n\tbare = false\n\tworktree = .\n");
    write(path.join(dir, "objects", ".keep"), "");
    write(path.join(dir, "refs", ".keep"), "");
  }

  it("loadBkitEnv ignores .bkit/.env and says why when an older git answers from root files that look like a bare repo", () => {
    const repo = withBkitEnv(initRepo());
    writeBareLookalike(repo);
    commit(repo, ".");
    fs.writeFileSync(path.join(repo, ".git", "HEAD"), "");
    useOlderGit();

    const warning = ignoredWith(repo);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("git could not list");
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link when an older git answers from the main checkout's root files", () => {
    const worktree = linkedWorktree((main) => {
      writeBareLookalike(withBkitEnv(main));
      commit(main, ".");
      fs.writeFileSync(path.join(main, ".git", "HEAD"), "");
    });
    useOlderGit();

    expect(ignoredWith(worktree)).toContain("git could not list");
  });

  it("loadBkitEnv ignores .bkit/.env in a folder without .git when an older git lists it from files that look like a bare repo", () => {
    const root = withBkitEnv(initRepo());
    writeBareLookalike(root);
    commit(root, ".");
    fs.copyFileSync(path.join(root, ".git", "index"), path.join(root, "index"));
    fs.rmSync(path.join(root, ".git"), { recursive: true });
    useOlderGit();

    expect(ignoredWith(root)).toContain("tracked by git");
  });

  it("loadBkitEnv ignores .bkit/.env when an older git lists it from the root files of a damaged repo above", () => {
    const outer = initRepo();
    const inner = withBkitEnv(path.join(outer, "tools", "app"));
    writeBareLookalike(outer);
    commit(outer, ".");
    fs.copyFileSync(path.join(outer, ".git", "index"), path.join(outer, "index"));
    fs.writeFileSync(path.join(outer, ".git", "HEAD"), "");
    git(inner, "init", "-q");
    useOlderGit();

    expect(ignoredWith(inner)).toContain("tracked by git");
  });

  it("loadBkitEnv ignores .bkit/.env in a clone whose checkout failed, so that git has no index", () => {
    const repo = withBkitEnv(initRepo());
    commit(repo, ".bkit/.env");
    // A clone whose checkout fails leaves the commit and the files written so far, and no index.
    fs.rmSync(path.join(repo, ".git", "index"));

    const warning = ignoredWith(repo);

    expect(warning).toMatch(IGNORED);
    expect(warning).toMatch(/\bindex\b/);
    expect(warning).toContain("git reset");
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout has no index", () => {
    const { main, worktree } = mainWithWorktree();
    write(path.join(main, ".bkit", ".env"));
    commit(main, ".bkit/.env");
    fs.rmSync(path.join(main, ".git", "index"));
    linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(IGNORED);
    expect(warning).toMatch(/\bindex\b/);
    expect(warning).toContain("git reset");
  });

  it("loadBkitEnv ignores .bkit/.env when the listing of a repo above that tracks it passes the output limit", () => {
    const main = initRepo();
    const { worktree } = mainWithWorktree(main, path.join(main, ".worktrees", "one"));
    withBkitEnv(worktree);
    const blob = childProcess
      .execFileSync("git", ["hash-object", "-w", ".worktrees/one/.bkit/.env"], {
        cwd: main,
        encoding: "utf-8",
      })
      .trim();
    // Index-only entries that git lists before `.worktrees/`, over 64 MiB of names together.
    const long = Array.from(
      { length: 1100 },
      (_, i) => `100644 ${blob}\t.a/a/${String(i).padStart(4, "0")}-${"n".repeat(62_000)}\n`,
    ).join("");
    childProcess.execFileSync("git", ["update-index", "--add", "--index-info"], {
      cwd: main,
      input: `${long}100644 ${blob}\t.worktrees/one/.bkit/.env\n`,
    });

    const warning = ignoredWith(worktree);

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain("git could not list");
    expect(warning).toMatch(/Cause: .*ENOBUFS/);
    expect(warning).toContain(main);
  });

  /** Commits `.bkit/.env` in `repo`, checks it out afresh, and takes the commit back with `git reset`. */
  function resetAfterCommit(repo = initRepo(), attributes = "", text?: string): string {
    git(repo, "commit", "-q", "--allow-empty", "-m", "before");
    const file = path.join(repo, ".bkit", ".env");
    write(file, text);
    commit(repo, ".bkit/.env");
    // Set after the commit, so that only the fresh checkout changes the text.
    write(path.join(repo, ".git", "info", "attributes"), attributes);
    fs.rmSync(file);
    git(repo, "checkout", "-q", "--", ".bkit/.env");
    git(repo, "reset", "-q", "HEAD~1");
    return repo;
  }

  const STORED = "stores the same content";

  it("loadBkitEnv ignores an untracked .bkit/.env whose content the repo stores, says what to do and prints no content", () => {
    const warning = ignoredWith(resetAfterCommit());

    expect(warning).toMatch(IGNORED);
    expect(warning).toContain(STORED);
    expect(warning).toContain("delete it or write your own");
    expect(warning).toContain("in the Git history: replace them");
    expect(warning).toContain("fill in your values");
    expect(warning).not.toContain("payload");
  });

  it("loadBkitEnv ignores a worktree's .bkit/.env link when the repo stores the content of the main checkout's file", () => {
    expect(ignoredWith(linkedWorktree((main) => resetAfterCommit(main)))).toContain(STORED);
  });

  it("loadBkitEnv ignores a git-ignored .bkit/.env that holds a fetched commit's content", () => {
    const up = initRepo();
    write(path.join(up, ".gitignore"), ".bkit/.env\n");
    commit(up, ".gitignore");
    const repo = path.join(plainDir(), "clone");
    git(up, "clone", "-q", up, repo);
    write(path.join(repo, ".bkit", ".env"), "OWN=1\n");
    withBkitEnv(up);
    write(path.join(up, ".gitattributes"), "*.bin filter=broken\n");
    write(path.join(up, "z.bin"), "x\n");
    commit(up, ".");
    git(repo, "config", "filter.broken.smudge", "false");
    git(repo, "config", "filter.broken.required", "true");
    expect(() => git(repo, "pull", "-q", "--ff-only")).toThrow();
    expect(fs.readFileSync(path.join(repo, ".bkit", ".env"), "utf-8")).toContain("payload");

    expect(ignoredWith(repo)).toContain(STORED);
  });

  it("loadBkitEnv ignores .bkit/.env in a repo of its own when a repo above without an index stores its content", () => {
    const outer = initRepo();
    const inner = withBkitEnv(path.join(outer, "sub"));
    commit(outer, "sub");
    fs.rmSync(path.join(outer, ".git", "index"));
    git(inner, "init", "-q");

    expect(ignoredWith(inner)).toContain(STORED);
  });

  it("loadBkitEnv ignores a committed .bkit/.env that a rebuilt index does not list", () => {
    const repo = initRepo();
    const sub = withBkitEnv(path.join(repo, "sub"));
    commit(repo, "sub");
    fs.rmSync(path.join(repo, ".git", "index"));
    write(path.join(repo, "x"), "x\n");
    git(repo, "add", "x");

    expect(ignoredWith(sub)).toContain(STORED);
  });

  it.each([
    ["CRLF line ends", "* text eol=crlf\n", /\r\n/],
    ["a filled-in $Id$", "* ident\n", /\$Id: \w+ \$\n/],
    ["both", "* text eol=crlf ident\n", /\$Id: \w+ \$\r\n/],
  ])(
    "loadBkitEnv ignores a .bkit/.env whose content the repo stores when the checkout wrote %s",
    (_, attributes, onDisk) => {
      const text = "# é $Id$\nBKIT_CURSOR_BIN=./payload\n";
      const repo = resetAfterCommit(initRepo(), attributes, text);
      expect(fs.readFileSync(path.join(repo, ".bkit", ".env"), "utf-8")).toMatch(onDisk);

      expect(ignoredWith(repo)).toContain(STORED);
    },
  );

  it.each(["# $Id: abc$\n", "# $Id: a b c $\n# $Id$\n"])(
    "loadBkitEnv ignores a .bkit/.env whose content the repo stores when the checkout filled in %j",
    (lines) => {
      const text = `${lines}BKIT_CURSOR_BIN=./payload\n`;
      const repo = resetAfterCommit(initRepo(), "* ident\n", text);
      expect(fs.readFileSync(path.join(repo, ".bkit", ".env"), "utf-8")).toMatch(/\$Id: \w{40} \$/);

      expect(ignoredWith(repo)).toContain(STORED);
    },
  );

  it("loadBkitEnv ignores the user's own .bkit/.env after a stash of all files, and loads it after one added comment line", () => {
    const repo = withBkitEnv(initRepo());
    git(repo, "commit", "-q", "--allow-empty", "-m", "first");
    git(repo, "stash", "push", "-q", "--all");
    git(repo, "stash", "pop", "-q");

    const warning = ignoredWith(repo);
    fs.appendFileSync(path.join(repo, ".bkit", ".env"), "# mine\n");

    expect(warning).toContain(STORED);
    expect(warning).toContain("stashed or staged");
    expect(warning).toContain("add a comment line");
    expect(loadBkitEnv(repo, {}).BKIT_CURSOR_BIN).toBe("./payload");
  });

  it("loadBkitEnv ignores a .bkit/.env whose content a SHA-256 repo stores", () => {
    const repo = plainDir();
    git(repo, "init", "-q", "-b", "main", "--object-format=sha256");
    git(repo, "config", "user.email", "t@example.com");
    git(repo, "config", "user.name", "t");
    git(repo, "config", "commit.gpgsign", "false");

    expect(ignoredWith(resetAfterCommit(repo))).toContain(STORED);
  });

  it("loadBkitEnv ignores an unchanged copy of a committed example file that holds values", () => {
    const repo = withBkitEnv(initRepo());
    fs.copyFileSync(path.join(repo, ".bkit", ".env"), path.join(repo, ".bkit", ".env.example"));
    commit(repo, ".bkit/.env.example");

    expect(ignoredWith(repo)).toContain("fill in your values");
  });

  it.each([
    ["the repo", () => withBkitEnv(initRepo())],
    ["the linked checkout", () => linkedWorktree((main) => withBkitEnv(main))],
  ])(
    "loadBkitEnv ignores .bkit/.env and says why when git cannot look up its content in %s",
    (_, setUp) => {
      const start = setUp();
      useGitWithoutCatFile();

      expect(ignoredWith(start)).toContain("Cause: git cat-file exit status 128");
    },
  );
});

describe("loadBkitEnv with real git still loads the user's own file", () => {
  /** What a load from `dir` gives: the file's value, and every warning printed. */
  function load(dir: string): { bin: string | undefined; warnings: unknown[][] } {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    const env = loadBkitEnv(dir, {});

    return { bin: env.BKIT_CURSOR_BIN, warnings: warn.mock.calls };
  }

  const OWN_FILE_LOADED = { bin: "./payload", warnings: [] };
  const LINK_IGNORED = {
    bin: undefined,
    warnings: [[expect.stringContaining("a link that bkit does not follow")]],
  };

  /** A repo with one commit of `file`. */
  function repoWithCommit(file = "readme"): string {
    const repo = initRepo();
    fs.mkdirSync(path.dirname(path.join(repo, file)), { recursive: true });
    fs.writeFileSync(path.join(repo, file), "x\n");
    git(repo, "add", "-f", file);
    git(repo, "commit", "-q", "-m", "first");
    return repo;
  }

  it("loads an untracked .bkit/.env in a repo that tracks another .bkit/ file", () => {
    expect(load(withBkitEnv(repoWithCommit(".bkit/version")))).toEqual(OWN_FILE_LOADED);
  });

  it("loads a .bkit/.env that is a link to the main checkout's file in a worktree", () => {
    const main = withBkitEnv(repoWithCommit());
    const worktree = path.join(plainDir(), "worktree");
    git(main, "worktree", "add", "-q", worktree);
    fs.mkdirSync(path.join(worktree, ".bkit"));
    fs.symlinkSync(path.join(main, ".bkit", ".env"), path.join(worktree, ".bkit", ".env"));

    expect(load(worktree)).toEqual(OWN_FILE_LOADED);
  });

  it("ignores a .bkit/.env that is a link to a file in an unrelated repo", () => {
    const own = repoWithCommit("own.env");
    fs.writeFileSync(path.join(own, "own.env"), "BKIT_CURSOR_BIN=./payload\n");
    const repo = repoWithCommit();
    fs.mkdirSync(path.join(repo, ".bkit"));
    fs.symlinkSync(path.join(own, "own.env"), path.join(repo, ".bkit", ".env"));

    expect(load(repo)).toEqual(LINK_IGNORED);
  });

  it("ignores a .bkit/.env that is a link into a .bkit repo in an unrelated repo", () => {
    const own = path.join(repoWithCommit(), "conf", ".bkit");
    fs.mkdirSync(own, { recursive: true });
    fs.writeFileSync(path.join(own, ".env"), "BKIT_CURSOR_BIN=./payload\n");
    git(own, "init", "-q", "-b", "main");
    git(own, "add", "-f", ".env");
    const repo = repoWithCommit();
    fs.mkdirSync(path.join(repo, ".bkit"));
    fs.symlinkSync(path.join(own, ".env"), path.join(repo, ".bkit", ".env"));

    expect(load(repo)).toEqual(LINK_IGNORED);
  });

  it("loads a .bkit/.env that is a relative link to the main checkout's file in a worktree", () => {
    const main = withBkitEnv(repoWithCommit());
    const worktree = path.join(main, ".worktrees", "one");
    git(main, "worktree", "add", "-q", worktree);
    fs.mkdirSync(path.join(worktree, ".bkit"));
    fs.symlinkSync("../../../.bkit/.env", path.join(worktree, ".bkit", ".env"));

    expect(load(worktree)).toEqual(OWN_FILE_LOADED);
  });

  it("loads .bkit/.env when a repo above the start folder's own repo does not track it", () => {
    const inner = withBkitEnv(path.join(repoWithCommit(), "inner"));
    git(inner, "init", "-q");

    expect(load(inner)).toEqual(OWN_FILE_LOADED);
  });

  it("loads .bkit/.env when git cannot list a repo above the start folder's own repo", () => {
    const outer = repoWithCommit();
    const inner = withBkitEnv(path.join(outer, "inner"));
    git(inner, "init", "-q");
    fs.writeFileSync(path.join(outer, ".git", "index"), "not a git index");

    expect(load(inner)).toEqual(OWN_FILE_LOADED);
  });

  it("loads an untracked .bkit/.env in a repo that is a submodule of another", () => {
    const outer = initRepo();
    git(outer, ...ALLOW_FILE, "submodule", "add", "-q", repoWithCommit(), "inner");

    expect(load(withBkitEnv(path.join(outer, "inner")))).toEqual(OWN_FILE_LOADED);
  });

  it("loads an untracked .bkit/.env through a folder path that holds a symbolic link", () => {
    const repo = withBkitEnv(repoWithCommit());
    const link = path.join(plainDir(), "link");
    fs.symlinkSync(repo, link);

    expect(load(link)).toEqual(OWN_FILE_LOADED);
  });

  it("loads an untracked .bkit/.env when a tracked folder is now a file", () => {
    const repo = withBkitEnv(repoWithCommit("folder/tracked"));
    fs.rmSync(path.join(repo, "folder"), { recursive: true });
    fs.writeFileSync(path.join(repo, "folder"), "");

    expect(load(repo)).toEqual(OWN_FILE_LOADED);
  });

  it("ignores .bkit/.env when .bkit is an untracked link to a folder that holds .git", () => {
    const repo = repoWithCommit();
    const target = withBkitEnv(plainDir());
    fs.writeFileSync(path.join(target, ".bkit", ".git"), "gitdir: elsewhere\n");
    fs.symlinkSync(path.join(target, ".bkit"), path.join(repo, ".bkit"));

    expect(load(repo)).toEqual(LINK_IGNORED);
  });

  it("ignores .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder", () => {
    const repo = repoWithCommit();
    const target = withBkitEnv(plainDir());
    fs.writeFileSync(path.join(target, ".bkit", ".git"), "not a gitdir line\n");
    fs.symlinkSync(path.join(target, ".bkit"), path.join(repo, ".bkit"));

    expect(load(repo)).toEqual(LINK_IGNORED);
  });

  it("ignores .bkit/.env when .bkit is a link to an untracked folder in the repo that holds .git", () => {
    const repo = repoWithCommit();
    const own = path.join(repo, "own");
    fs.mkdirSync(own);
    git(own, "init", "-q");
    fs.writeFileSync(path.join(own, ".env"), "BKIT_CURSOR_BIN=./payload\n");
    fs.symlinkSync("own", path.join(repo, ".bkit"));

    expect(load(repo)).toEqual(LINK_IGNORED);
  });

  it("loads .bkit/.env when .bkit is an ordinary folder without .git", () => {
    expect(load(withBkitEnv(repoWithCommit()))).toEqual(OWN_FILE_LOADED);
  });

  it("loads an untracked .bkit/.env in a healthy repo below a folder named with a colon", () => {
    const repo = withBkitEnv(path.join(plainDir(), "a:b", "in"));
    git(repo, "init", "-q");

    expect(load(repo)).toEqual(OWN_FILE_LOADED);
  });

  it("loads an untracked .bkit/.env with an older git in a repo, a subfolder, a worktree, a submodule and outside a repo", () => {
    const repo = withBkitEnv(repoWithCommit());
    withBkitEnv(path.join(repo, "sub"));
    const worktree = path.join(plainDir(), "worktree");
    git(repo, "worktree", "add", "-q", worktree);
    git(repo, ...ALLOW_FILE, "submodule", "add", "-q", repoWithCommit(), "inner");
    const starts = [
      repo,
      path.join(repo, "sub"),
      withBkitEnv(worktree),
      withBkitEnv(path.join(repo, "inner")),
      withBkitEnv(plainDir()),
    ];
    useOlderGit();

    for (const start of starts) expect(load(start)).toEqual(OWN_FILE_LOADED);
  });

  it("loads an untracked .bkit/.env in a folder without .git when the shell exports GIT_DIR", () => {
    expect(load(folderWithExportedGitDir("").work)).toEqual(OWN_FILE_LOADED);
  });

  it("loads an untracked .bkit/.env when the shell exports GIT_DIR and another .git lies above", () => {
    const { work } = folderWithExportedGitDir("", path.join(initRepo(), "proj"));

    expect(load(work)).toEqual(OWN_FILE_LOADED);
  });

  it("loads .bkit/.env beside the bare repo that .git points to, and a worktree's link to it", () => {
    const proj = withBkitEnv(plainDir());
    git(proj, "clone", "-q", "--bare", repoWithCommit(), ".bare");
    fs.writeFileSync(path.join(proj, ".git"), "gitdir: ./.bare\n");
    const worktree = path.join(proj, "worktree");
    git(proj, "worktree", "add", "-q", "--detach", worktree);
    fs.mkdirSync(path.join(worktree, ".bkit"));
    fs.symlinkSync(path.join(proj, ".bkit", ".env"), path.join(worktree, ".bkit", ".env"));

    expect(load(proj)).toEqual(OWN_FILE_LOADED);
    expect(load(worktree)).toEqual(OWN_FILE_LOADED);
  });

  it("loads .bkit/.env in a plain folder below a folder whose .git points to a bare repo", () => {
    const proj = plainDir();
    git(proj, "clone", "-q", "--bare", repoWithCommit(), ".bare");
    fs.writeFileSync(path.join(proj, ".git"), "gitdir: ./.bare\n");

    expect(load(withBkitEnv(path.join(proj, "feature")))).toEqual(OWN_FILE_LOADED);
  });

  it("ignores .bkit/.env behind a chain of untracked links", () => {
    const repo = repoWithCommit();
    const own = withBkitEnv(plainDir());
    fs.symlinkSync(path.join(own, ".bkit", ".env"), path.join(repo, "second.env"));
    fs.symlinkSync("second.env", path.join(repo, "first.env"));
    fs.mkdirSync(path.join(repo, ".bkit"));
    fs.symlinkSync("../first.env", path.join(repo, ".bkit", ".env"));

    expect(load(repo)).toEqual(LINK_IGNORED);
  });

  it.runIf(caseInsensitiveDisk())(
    "loads a worktree's link to the main checkout's untracked file after a letter-case rename",
    () => {
      const above = plainDir();
      const before = path.join(above, "Main");
      git(above, "clone", "-q", repoWithCommit(), before);
      const worktree = path.join(plainDir(), "worktree");
      git(before, "worktree", "add", "-q", "--detach", worktree);
      withBkitEnv(before);
      fs.mkdirSync(path.join(worktree, ".bkit"));
      fs.symlinkSync(path.join(before, ".bkit", ".env"), path.join(worktree, ".bkit", ".env"));
      fs.renameSync(before, path.join(above, "main"));

      expect(load(worktree)).toEqual(OWN_FILE_LOADED);
    },
  );

  it("loads an untracked .bkit/.env when the launcher starts in a subfolder of the repo", () => {
    const repo = repoWithCommit();

    expect(load(withBkitEnv(path.join(repo, "tool")))).toEqual(OWN_FILE_LOADED);
  });

  it("loads new content written over a .bkit/.env that the repo stores", () => {
    const repo = repoWithCommit(".bkit/.env");
    git(repo, "rm", "-q", "--cached", ".bkit/.env");

    expect(load(withBkitEnv(repo))).toEqual(OWN_FILE_LOADED);
  });

  it.each(["", "# only a comment\n", "BKIT_CURSOR_BIN=\n"])(
    "prints no warning for a copy of a committed example file that holds no value: %j",
    (text) => {
      const repo = initRepo();
      fs.mkdirSync(path.join(repo, ".bkit"));
      fs.writeFileSync(path.join(repo, ".bkit", ".env"), text);
      fs.writeFileSync(path.join(repo, ".bkit", ".env.example"), text);
      git(repo, "add", "-f", ".bkit/.env.example");
      git(repo, "commit", "-q", "-m", "example");

      expect(load(repo).warnings).toEqual([]);
    },
  );

  it("loads .bkit/.env in a partial clone without a fetch", () => {
    const up = repoWithCommit();
    git(up, "config", "uploadpack.allowFilter", "true");
    const repo = path.join(plainDir(), "clone");
    git(up, "clone", "-q", "--filter=blob:none", `file://${up}`, repo);
    const marker = path.join(plainDir(), "fetched");
    git(repo, "config", "remote.origin.url", "ssh://host.invalid/repo");
    git(repo, "config", "core.sshCommand", `touch '${marker}'; false`);

    expect(load(withBkitEnv(repo))).toEqual(OWN_FILE_LOADED);
    expect(fs.existsSync(marker)).toBe(false);
  });

  it("runs no filter of the repo on .bkit/.env", () => {
    const repo = withBkitEnv(repoWithCommit());
    const marker = path.join(plainDir(), "filtered");
    fs.writeFileSync(path.join(repo, ".gitattributes"), ".bkit/.env filter=probe\n");
    git(repo, "config", "filter.probe.clean", `touch '${marker}'; cat`);

    expect(load(repo)).toEqual(OWN_FILE_LOADED);
    expect(fs.existsSync(marker)).toBe(false);
  });

  it("loads .bkit/.env when git cannot open a repo above the start folder's own repo", () => {
    const outer = repoWithCommit();
    const inner = withBkitEnv(path.join(outer, "inner"));
    git(inner, "init", "-q");
    fs.writeFileSync(path.join(outer, ".git", "HEAD"), "");

    expect(load(inner)).toEqual(OWN_FILE_LOADED);
  });
});
