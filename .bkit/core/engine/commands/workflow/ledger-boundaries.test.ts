import * as childProcess from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { CommandError } from "../lib";
import { checkOnlyBookkeeping, commitBookkeeping } from "./ledgers";

vi.mock("node:child_process", { spy: true });

const originalChildProcess =
  await vi.importActual<typeof import("node:child_process")>("node:child_process");

const dirs: string[] = [];
afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

function git(root: string, ...args: string[]): string {
  const result = originalChildProcess.spawnSync("git", args, { cwd: root, encoding: "utf8" });
  expect(result.status, result.stderr).toBe(0);
  return result.stdout.trim();
}

function put(root: string, name: string, body: string): void {
  const file = path.join(root, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, body);
}

function repo(): string {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-literal-boundary-")));
  dirs.push(root);
  git(root, "init", "-q", "-b", "dev");
  git(root, "config", "user.email", "t@example.test");
  git(root, "config", "user.name", "test");
  put(root, "tracked.md", "initial\n");
  put(root, "staged.md", "initial\n");
  git(root, "add", "--", "tracked.md", "staged.md");
  git(root, "commit", "-q", "-m", "initial");
  return root;
}

function changes(root: string): void {
  put(root, "tracked.md", "changed\n");
  put(root, "staged.md", "staged\n");
  git(root, "add", "--", "staged.md");
  put(root, "untracked.md", "untracked\n");
  put(root, "docs/neighbor.md", "neighbor\n");
}

function literalBoundary() {
  const blocked: string[][] = [];
  const selected: string[][] = [];
  const spy = vi.spyOn(childProcess, "spawnSync").mockImplementation((command, args, options) => {
    const argv = Array.isArray(args) ? [...args] : [];
    const delimiter = argv.indexOf("--");
    const selectsPaths = ["add", "commit", "diff"].some((verb) => argv.includes(verb));
    if (command === "git" && delimiter >= 0 && selectsPaths) {
      selected.push(argv);
      const literal =
        argv.includes("--literal-pathspecs") || options?.env?.["GIT_LITERAL_PATHSPECS"] === "1";
      if (!literal) {
        blocked.push(argv);
        throw new Error("the fixture refused a nonliteral Git selection");
      }
    }
    return originalChildProcess.spawnSync(command, args, options);
  });
  return { blocked, selected, restore: () => spy.mockRestore() };
}

const commitPath = (root: string, name: string) =>
  commitBookkeeping(
    {
      root,
      month: "202611",
      fid: "1057-fixture",
      scope: "core",
      mode: "commit",
      message: "fixture literal path",
      path: name,
    },
    () => {},
  );

describe("ledger selection boundaries", () => {
  it("missing pathspec spellings leave HEAD and the index unchanged", () => {
    const root = repo();
    changes(root);
    const beforeHead = git(root, "rev-parse", "HEAD");
    const index = path.join(root, ".git/index");
    const beforeIndex = fs.readFileSync(index);
    const boundary = literalBoundary();
    try {
      for (const name of ["*", ":(top)", "docs/*.md", "docs"]) {
        expect(() => commitPath(root, name)).toThrow(CommandError);
        expect(boundary.blocked).toEqual([]);
        expect(git(root, "rev-parse", "HEAD")).toBe(beforeHead);
        expect(fs.readFileSync(index)).toEqual(beforeIndex);
      }
    } finally {
      boundary.restore();
    }
    expect(git(root, "diff", "--cached", "--name-only")).toBe("staged.md");
    expect(fs.readFileSync(path.join(root, "docs/neighbor.md"), "utf8")).toBe("neighbor\n");
  });

  it("commits only a literal filename containing pathspec characters", () => {
    for (const name of ["literal*.md", "literal?.md", "literal[ab].md", ":(top)"]) {
      const root = repo();
      changes(root);
      put(root, name, "literal\n");
      put(root, "literal-neighbor.md", "neighbor\n");
      const boundary = literalBoundary();
      try {
        expect(commitPath(root, name).outcome).toBe("committed");
        expect(boundary.blocked).toEqual([]);
        expect(boundary.selected.some((args) => args.includes("add"))).toBe(true);
        expect(boundary.selected.some((args) => args.includes("diff"))).toBe(true);
        expect(boundary.selected.some((args) => args.includes("commit"))).toBe(true);
      } finally {
        boundary.restore();
      }
      expect(git(root, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD")).toBe(name);
      expect(git(root, "diff", "--cached", "--name-only")).toBe("staged.md");
      expect(git(root, "status", "--porcelain")).toContain("literal-neighbor.md");
      expect(git(root, "status", "--porcelain")).toContain("tracked.md");
      expect(fs.readFileSync(path.join(root, name), "utf8")).toBe("literal\n");
    }
  });

  it("all-months bookkeeping requires an explicit caller allowance", () => {
    const root = repo();
    const from = git(root, "rev-parse", "HEAD");
    put(root, "docs/plans/202610/logs/1057-fixture/report.md", "first month\n");
    put(root, "docs/plans/202611/logs/1057-fixture/report.md", "second month\n");
    git(root, "add", "--", "docs");
    git(root, "commit", "-q", "-m", "fixture bookkeeping");
    const to = git(root, "rev-parse", "HEAD");
    const options = { month: "*", fid: "1057-fixture", from, to };
    const lookup = vi.spyOn(childProcess, "spawnSync").mockImplementation(() => {
      throw new Error("unexpected Git lookup before identifier validation");
    });
    try {
      expect(() => checkOnlyBookkeeping(root, options)).toThrow(/--month/);
      expect(lookup).not.toHaveBeenCalled();
    } finally {
      lookup.mockRestore();
    }
    const allowed = { ...options, allowAnyMonth: true };
    expect(checkOnlyBookkeeping(root, allowed)).toEqual({ kind: "ok" });
    expect(checkOnlyBookkeeping(root, { ...options, month: "202611" })).toEqual({
      kind: "outside",
      outside: ["docs/plans/202610/logs/1057-fixture/report.md"],
    });
    expect(() => checkOnlyBookkeeping(root, { ...allowed, fid: "INVALID" })).toThrow(/--fid/);
    expect(() => checkOnlyBookkeeping(root, { ...allowed, month: "20261" })).toThrow(/--month/);
  });

  it("subdirectory root checks HEAD ancestors relative to root", () => {
    const replacedRoot = repo();
    put(replacedRoot, "sub/parent", "tracked ancestor\n");
    git(replacedRoot, "add", "--", "sub/parent");
    git(replacedRoot, "commit", "-q", "-m", "tracked ancestor");
    git(replacedRoot, "rm", "-q", "--", "sub/parent");
    put(replacedRoot, "sub/parent/child.md", "replacement child\n");
    put(replacedRoot, "sub/parent/deeper/child.md", "deeper child\n");
    const replacedSub = path.join(replacedRoot, "sub");
    const beforeHead = git(replacedRoot, "rev-parse", "HEAD");
    const index = path.join(replacedRoot, ".git/index");
    const beforeIndex = fs.readFileSync(index);
    for (const name of ["parent/child.md", "parent/deeper/child.md"]) {
      expect(() => commitPath(replacedSub, name)).toThrow(CommandError);
      expect(() => commitPath(replacedSub, name)).toThrow(/ancestor/);
      expect(git(replacedRoot, "rev-parse", "HEAD")).toBe(beforeHead);
      expect(fs.readFileSync(index)).toEqual(beforeIndex);
    }
    expect(git(replacedRoot, "diff", "--cached", "--name-status")).toBe("D\tsub/parent");

    const nestedRoot = repo();
    put(nestedRoot, "shared", "top-level blob\n");
    put(nestedRoot, "sub/shared/nested.md", "initial nested\n");
    put(nestedRoot, "sub/:(top)/nested.md", "initial magic\n");
    git(
      nestedRoot,
      "--literal-pathspecs",
      "add",
      "--",
      "shared",
      "sub/shared/nested.md",
      "sub/:(top)/nested.md",
    );
    git(nestedRoot, "commit", "-q", "-m", "nested fixture");
    changes(nestedRoot);
    put(nestedRoot, "sub/shared/nested.md", "updated nested\n");
    put(nestedRoot, "sub/:(top)/nested.md", "updated magic\n");
    const nestedSub = path.join(nestedRoot, "sub");
    expect(commitPath(nestedSub, "shared/nested.md").outcome).toBe("committed");
    expect(git(nestedRoot, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD")).toBe(
      "sub/shared/nested.md",
    );
    expect(commitPath(nestedSub, ":(top)/nested.md").outcome).toBe("committed");
    expect(git(nestedRoot, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD")).toBe(
      "sub/:(top)/nested.md",
    );
    expect(git(nestedRoot, "diff", "--cached", "--name-only")).toBe("staged.md");
  });

  it("non-directory and symlink-loop path ancestors fail with EXIT_STAGE", async () => {
    const { runCommand } = await import("../lib");
    const { EXIT_STAGE, ledgersCommand } = await import("./ledgers");
    const root = repo();
    changes(root);
    fs.symlinkSync("loop-b", path.join(root, "loop-a"));
    fs.symlinkSync("loop-a", path.join(root, "loop-b"));
    const beforeHead = git(root, "rev-parse", "HEAD");
    const index = path.join(root, ".git/index");
    const beforeIndex = fs.readFileSync(index);
    for (const name of ["tracked.md/child.md", "loop-a/child.md"]) {
      const out: string[] = [];
      const err: string[] = [];
      const code = await runCommand(
        [
          "ledgers",
          "commit",
          `--root=${root}`,
          "--month=202611",
          "--fid=1057-fixture",
          "--mode=commit",
          "--message=fixture literal path",
          `--path=${name}`,
        ],
        [ledgersCommand],
        {
          classicVerbs: new Set(),
          cwd: root,
          io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
          journal: { call() {}, failure() {} },
        },
      );
      expect(code).toBe(EXIT_STAGE);
      expect(code).toBe(4);
      expect(out).toEqual([]);
      const stderr = err.join("");
      expect(stderr).toContain("[bkit-ledgers]");
      expect(stderr).toContain("--path");
      expect(git(root, "rev-parse", "HEAD")).toBe(beforeHead);
      expect(fs.readFileSync(index)).toEqual(beforeIndex);
    }
    expect(git(root, "diff", "--cached", "--name-only")).toBe("staged.md");
  });

  it("subdirectory root refuses tracked or staged file ancestors at or above root", async () => {
    const { EXIT_STAGE } = await import("./ledgers");

    const stagedDeleted = repo();
    put(stagedDeleted, "sub", "tracked ancestor\n");
    git(stagedDeleted, "add", "--", "sub");
    git(stagedDeleted, "commit", "-q", "-m", "tracked sub");
    git(stagedDeleted, "rm", "-q", "--", "sub");
    put(stagedDeleted, "sub/file.md", "replacement file\n");
    put(stagedDeleted, "sub/deeper/leaf.md", "replacement leaf\n");

    const unstagedDeleted = repo();
    put(unstagedDeleted, "sub", "tracked ancestor\n");
    git(unstagedDeleted, "add", "--", "sub");
    git(unstagedDeleted, "commit", "-q", "-m", "tracked sub");
    fs.unlinkSync(path.join(unstagedDeleted, "sub"));
    put(unstagedDeleted, "sub/file.md", "replacement file\n");
    put(unstagedDeleted, "sub/deeper/leaf.md", "replacement leaf\n");

    const trackedSymlink = repo();
    fs.symlinkSync("tracked.md", path.join(trackedSymlink, "sub"));
    git(trackedSymlink, "add", "--", "sub");
    git(trackedSymlink, "commit", "-q", "-m", "tracked symlink");
    git(trackedSymlink, "rm", "-q", "--", "sub");
    put(trackedSymlink, "sub/file.md", "replacement file\n");
    put(trackedSymlink, "sub/deeper/leaf.md", "replacement leaf\n");

    const stagedNew = repo();
    put(stagedNew, "sub", "staged new ancestor\n");
    put(stagedNew, "literal[ab]", "staged glob ancestor\n");
    git(stagedNew, "--literal-pathspecs", "add", "--", "sub", "literal[ab]");
    fs.unlinkSync(path.join(stagedNew, "sub"));
    fs.unlinkSync(path.join(stagedNew, "literal[ab]"));
    put(stagedNew, "sub/file.md", "replacement file\n");
    put(stagedNew, "sub/deeper/leaf.md", "replacement leaf\n");
    put(stagedNew, "literal[ab]/file.md", "replacement glob file\n");

    for (const root of [stagedDeleted, unstagedDeleted, trackedSymlink, stagedNew]) {
      const beforeHead = git(root, "rev-parse", "HEAD");
      const index = path.join(root, ".git/index");
      const beforeIndex = fs.readFileSync(index);
      const cases: Array<[string, string]> = [
        [path.join(root, "sub"), "file.md"],
        [path.join(root, "sub"), "deeper/leaf.md"],
        [path.join(root, "sub/deeper"), "leaf.md"],
      ];
      for (const [subRoot, name] of cases) {
        let thrown: unknown;
        try {
          commitPath(subRoot, name);
        } catch (err) {
          thrown = err;
        }
        expect(thrown).toBeInstanceOf(CommandError);
        expect(thrown).toMatchObject({
          code: EXIT_STAGE,
          message: expect.stringMatching(/ancestor/),
        });
        expect(git(root, "rev-parse", "HEAD")).toBe(beforeHead);
        expect(fs.readFileSync(index)).toEqual(beforeIndex);
      }
    }
    const beforeGlobHead = git(stagedNew, "rev-parse", "HEAD");
    const stagedNewIndex = path.join(stagedNew, ".git/index");
    const beforeGlobIndex = fs.readFileSync(stagedNewIndex);
    let globThrown: unknown;
    try {
      commitPath(path.join(stagedNew, "literal[ab]"), "file.md");
    } catch (err) {
      globThrown = err;
    }
    expect(globThrown).toBeInstanceOf(CommandError);
    expect(globThrown).toMatchObject({
      code: EXIT_STAGE,
      message: expect.stringMatching(/ancestor/),
    });
    expect(git(stagedNew, "rev-parse", "HEAD")).toBe(beforeGlobHead);
    expect(fs.readFileSync(stagedNewIndex)).toEqual(beforeGlobIndex);
    expect(git(stagedDeleted, "diff", "--cached", "--name-status")).toBe("D\tsub");
    expect(git(unstagedDeleted, "ls-files", "--", "sub")).toBe("sub");
    expect(git(trackedSymlink, "diff", "--cached", "--name-status")).toBe("D\tsub");
    expect(git(stagedNew, "diff", "--cached", "--name-status")).toBe("A\tliteral[ab]\nA\tsub");

    const validRoot = repo();
    put(validRoot, "deeper", "top-level blob\n");
    put(validRoot, "sub/deeper/leaf.md", "initial leaf\n");
    put(validRoot, ":(top)/file.md", "initial magic\n");
    git(
      validRoot,
      "--literal-pathspecs",
      "add",
      "--",
      "deeper",
      "sub/deeper/leaf.md",
      ":(top)/file.md",
    );
    git(validRoot, "commit", "-q", "-m", "valid nested");
    changes(validRoot);
    put(validRoot, "sub/deeper/leaf.md", "updated leaf\n");
    put(validRoot, ":(top)/file.md", "updated magic\n");
    expect(commitPath(path.join(validRoot, "sub/deeper"), "leaf.md").outcome).toBe("committed");
    expect(git(validRoot, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD")).toBe(
      "sub/deeper/leaf.md",
    );
    expect(commitPath(path.join(validRoot, ":(top)"), "file.md").outcome).toBe("committed");
    expect(git(validRoot, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD")).toBe(
      ":(top)/file.md",
    );
    expect(git(validRoot, "diff", "--cached", "--name-only")).toBe("staged.md");
  });
});
