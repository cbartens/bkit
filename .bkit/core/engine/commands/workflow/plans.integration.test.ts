// `bkit plans prune` through the source CLI, against real temporary Git checkouts.
// The command deletes files, so every checkout here is a throwaway one under the temp folder.

import { spawn, spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { pathToFileURL } from "node:url";

import { afterEach, describe, expect, it } from "vitest";

import { localLimit } from "../../../../../vitest.timeout-budget";
import { requireTsx } from "../../../../../vitest.tsx-bin";

const CLI = path.resolve(".bkit/core/engine/cli.ts");
const MONTH = "202612";
const PLANS = `docs/plans/${MONTH}`;

/** Run files a prune deletes, relative to a feature's log folder. */
const RUN_FILES = [
  "build-plan-tests-1-log.md",
  "build-diff.patch",
  "build-brief-1-1.md",
  "build-run-1/test.log",
];
/** Files a prune keeps, relative to a feature's log folder. */
const KEPT_FILES = [
  "status.jsonl",
  "build-decision-1-1.md",
  "build-run-1/build-decision-1-1.md",
  "build-install-skills.md",
];

// Answers the one question a prune asks GitHub (is this issue closed?) and records every call.
const FAKE_GH = `#!/usr/bin/env node
const fs = require("node:fs");
const args = process.argv.slice(2);
fs.appendFileSync(process.env.FAKE_GH_LOG, JSON.stringify(args) + "\\n");
if (args[0] === "auth") process.exit(0);
if (args[0] === "repo") { console.log("o/r"); process.exit(0); }
const line = args.join(" ");
const n = /issues\\/(\\d+)/.exec(line)?.[1]
  ?? /(?:^| )(?:number|n|issue)=(\\d+)/.exec(line)?.[1]
  ?? (args[0] === "issue" && args[1] === "view" ? /(\\d+)$/.exec(args[2])?.[1] : undefined);
if (!n) { console.error("unexpected gh call: " + line); process.exit(1); }
// A test acts in the middle of a run by naming a shell script here: it runs at each issue read.
if (process.env.FAKE_GH_ON_READ)
  require("node:child_process").execFileSync("sh", [process.env.FAKE_GH_ON_READ, n], { stdio: "ignore" });
const listed = (key) => (process.env[key] ?? "").split(",").includes(n);
if (listed("FAKE_GH_BROKEN")) { console.error("HTTP 502: Bad Gateway"); process.exit(1); }
const state = listed("FAKE_GH_CLOSED") ? "closed" : "open";
const jqAt = args.findIndex((a) => a === "--jq" || a === "-q");
const shown = args[0] === "issue" || args[1] === "graphql" ? state.toUpperCase() : state;
if (jqAt >= 0 && args[jqAt + 1].endsWith(".state")) console.log(shown);
else if (args[1] === "graphql") console.log(JSON.stringify({ data: { repository: { issue: { state: shown } } } }));
else console.log(JSON.stringify({ number: Number(n), state: shown, labels: [] }));
`;

const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) fs.rmSync(root, { recursive: true, force: true });
});

function write(root: string, rel: string, body: string): void {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, body);
}

const exists = (root: string, rel: string) => fs.existsSync(path.join(root, rel));
const logRel = (fid: string, file: string) => `${PLANS}/logs/${fid}/${file}`;

function git(cwd: string, ...args: string[]): string {
  const result = spawnSync("git", args, { cwd, encoding: "utf8" });
  expect(result.status, result.stderr).toBe(0);
  return result.stdout.trim();
}

function consumer() {
  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prune-")));
  roots.push(base);
  const root = path.join(base, "repo");
  fs.mkdirSync(root);
  git(root, "init", "-q", "-b", "dev");
  git(root, "config", "user.name", "t");
  git(root, "config", "user.email", "t@example.com");
  git(root, "config", "commit.gpgsign", "false");
  git(root, "remote", "add", "origin", "https://github.com/o/r.git");
  write(root, "package.json", JSON.stringify({ bkit: { tracker: { default: "github" } } }));
  write(root, ".gitignore", ".lock\n");
  write(base, "bin/gh", FAKE_GH);
  fs.chmodSync(path.join(base, "bin/gh"), 0o755);
  return { base, root, ghLog: path.join(base, "gh.log") };
}

type Consumer = ReturnType<typeof consumer>;

function commitAll(root: string): void {
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "fixture");
}

/** A feature's plan, design, run files and kept files. */
function feature(root: string, fid: string): void {
  write(root, `${PLANS}/${fid}-plan.md`, `# ${fid} plan\n`);
  write(root, `${PLANS}/${fid}-design.md`, `# ${fid} design\n`);
  for (const file of [...RUN_FILES, ...KEPT_FILES]) write(root, logRel(fid, file), `${file}\n`);
}

/** The environment of a CLI run: the fake tools of `c` come first on `PATH`. */
const cliEnv = (c: Consumer, env: Record<string, string>) => ({
  ...process.env,
  PATH: `${path.join(c.base, "bin")}${path.delimiter}${process.env.PATH ?? ""}`,
  FAKE_GH_LOG: c.ghLog,
  ...env,
});

/** Runs the CLI; `wrapper` is a command that starts it, such as a capability drop. */
function cli(
  c: Consumer,
  args: string[],
  env: Record<string, string> = {},
  wrapper: string[] = [],
) {
  const [command, ...rest] = [...wrapper, requireTsx(), CLI, ...args, "--json"];
  const result = spawnSync(command!, rest, {
    cwd: c.root,
    encoding: "utf8",
    env: cliEnv(c, env),
  });
  return {
    code: result.status,
    stdout: result.stdout,
    stderr: result.stderr,
    text: `${result.stdout}${result.stderr}`,
  };
}

/** The run files of `fid` still on disk. */
const runFilesLeft = (root: string, fid: string) =>
  RUN_FILES.filter((file) => exists(root, logRel(fid, file)));

function expectKept(root: string, fid: string): void {
  for (const file of KEPT_FILES) expect(exists(root, logRel(fid, file)), file).toBe(true);
  expect(exists(root, `${PLANS}/${fid}-plan.md`)).toBe(true);
  expect(exists(root, `${PLANS}/${fid}-design.md`)).toBe(true);
}

/** Every value of the JSON report that names `fid`: the objects, keys and strings about it. */
function reportAbout(stdout: string, fid: string): unknown[] {
  const found: unknown[] = [];
  const walk = (value: unknown): void => {
    if (typeof value === "string") {
      if (value.includes(fid)) found.push(value);
      return;
    }
    if (value === null || typeof value !== "object") return;
    for (const [key, child] of Object.entries(value)) {
      if (key === fid) found.push(child);
      if (child === fid) found.push(value);
      walk(child);
    }
  };
  walk(JSON.parse(stdout));
  return found;
}

/** Every number in `value`, list lengths included: a file count may be either. */
function numbersIn(value: unknown): number[] {
  if (typeof value === "number") return [value];
  if (value === null || typeof value !== "object") return [];
  const own = Array.isArray(value) ? [value.length] : [];
  return [...own, ...Object.values(value).flatMap(numbersIn)];
}

describe("bkit plans prune --fid", () => {
  it("prune --fid deletes the run files of one feature in one commit", () => {
    const c = consumer();
    feature(c.root, "11-done");
    feature(c.root, "12-other");
    commitAll(c.root);
    write(c.root, "src/staged.txt", "staged by someone else\n");
    git(c.root, "add", "src/staged.txt");
    const before = git(c.root, "rev-parse", "HEAD");

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);

    expect(result.code, result.text).toBe(0);
    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
    expectKept(c.root, "11-done");
    expect(runFilesLeft(c.root, "12-other")).toEqual(RUN_FILES);
    expect(git(c.root, "rev-list", "--count", `${before}..HEAD`)).toBe("1");
    expect(git(c.root, "show", "--name-status", "--format=", "HEAD").split("\n").sort()).toEqual(
      RUN_FILES.map((file) => `D\t${logRel("11-done", file)}`).sort(),
    );
    expect(git(c.root, "log", "-1", "--format=%s")).toMatch(/^docs\(plans\): /);
    expect(git(c.root, "log", "-1", "--format=%B")).toContain("[skip ci]");
    expect(git(c.root, "status", "--porcelain")).toBe("A  src/staged.txt");

    const again = cli(c, ["plans", "prune", "--fid=11-done"]);

    expect(again.code, again.text).toBe(0);
    expect(git(c.root, "rev-list", "--count", `${before}..HEAD`)).toBe("1");
  });

  it("prune --dry-run lists files and sizes and changes nothing", () => {
    const c = consumer();
    feature(c.root, "11-done");
    const sizes = [1111, 2222, 3333, 5555];
    for (const [i, file] of RUN_FILES.entries())
      write(c.root, logRel("11-done", file), "x".repeat(Number(sizes[i])));
    commitAll(c.root);
    const before = git(c.root, "rev-parse", "HEAD");

    const result = cli(c, ["plans", "prune", "--fid=11-done", "--dry-run"]);

    expect(result.code, result.text).toBe(0);
    const numbers = numbersIn(reportAbout(result.stdout, "11-done"));
    expect(numbers, result.stdout).toContain(RUN_FILES.length);
    expect(numbers, result.stdout).toContain(12221);
    expect(runFilesLeft(c.root, "11-done")).toEqual(RUN_FILES);
    expectKept(c.root, "11-done");
    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
    expect(git(c.root, "status", "--porcelain")).toBe("");
  });

  it("prune never deletes an untracked or changed file", () => {
    const c = consumer();
    feature(c.root, "11-done");
    write(c.root, logRel("11-done", "edited.log"), "committed\n");
    write(c.root, logRel("11-done", "staged-edit.log"), "committed\n");
    commitAll(c.root);
    write(c.root, logRel("11-done", "edited.log"), "edited\n");
    write(c.root, logRel("11-done", "staged-edit.log"), "staged edit\n");
    write(c.root, logRel("11-done", "staged-new.log"), "staged new\n");
    git(c.root, "add", logRel("11-done", "staged-edit.log"), logRel("11-done", "staged-new.log"));
    write(c.root, logRel("11-done", "untracked.log"), "untracked\n");

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);

    expect(result.code, result.text).toBe(0);
    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
    const read = (file: string) =>
      fs.readFileSync(path.join(c.root, logRel("11-done", file)), "utf8");
    expect(read("edited.log")).toBe("edited\n");
    expect(read("staged-edit.log")).toBe("staged edit\n");
    expect(read("staged-new.log")).toBe("staged new\n");
    expect(read("untracked.log")).toBe("untracked\n");
  });

  it("prune never follows a symbolic link out of the log folder", () => {
    const c = consumer();
    const outside = path.join(c.base, "outside");
    write(outside, "inner.log", "same bytes\n");
    write(c.root, "src/keep.txt", "source\n");
    write(c.root, "docs/notes/note.log", "note\n");
    feature(c.root, "11-done");
    write(c.root, logRel("11-done", "sub/inner.log"), "same bytes\n");
    const folder = path.join(c.root, PLANS, "logs", "11-done");
    fs.symlinkSync("../../../../../src", path.join(folder, "linked-dir"));
    fs.symlinkSync("../../../../../src/keep.txt", path.join(folder, "linked-file.log"));
    fs.symlinkSync(outside, path.join(folder, "outside-dir"));
    // A log folder that is itself a link to a committed folder elsewhere.
    fs.symlinkSync("../../../notes", path.join(c.root, PLANS, "logs", "12-linked"));
    commitAll(c.root);
    // A committed subfolder swapped for a link out of the repository.
    fs.rmSync(path.join(folder, "sub"), { recursive: true });
    fs.symlinkSync(outside, path.join(folder, "sub"));

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
    cli(c, ["plans", "prune", "--fid=12-linked"]);

    expect(result.code, result.text).toBe(0);
    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
    expect(exists(outside, "inner.log")).toBe(true);
    expect(exists(c.root, "src/keep.txt")).toBe(true);
    expect(exists(c.root, "docs/notes/note.log")).toBe(true);
  });

  it("prune skips a feature with an open worktree or a held lock", () => {
    const c = consumer();
    feature(c.root, "11-alpha");
    feature(c.root, "12-beta");
    feature(c.root, "13-gamma");
    commitAll(c.root);
    write(
      c.root,
      logRel("11-alpha", ".lock"),
      `${new Date().toISOString()} build 11-alpha deadbeef\n`,
    );
    git(c.root, "worktree", "add", "-q", "-b", "feat/12-beta", path.join(c.base, "wt"));

    const locked = cli(c, ["plans", "prune", "--fid=11-alpha"]);
    const open = cli(c, ["plans", "prune", "--fid=12-beta"]);
    const free = cli(c, ["plans", "prune", "--fid=13-gamma"]);

    expect(free.code, free.text).toBe(0);
    expect(runFilesLeft(c.root, "13-gamma")).toEqual([]);
    expect(runFilesLeft(c.root, "11-alpha")).toEqual(RUN_FILES);
    expect(runFilesLeft(c.root, "12-beta")).toEqual(RUN_FILES);
    expect(JSON.stringify(reportAbout(locked.stdout, "11-alpha")), locked.text).toMatch(/lock/i);
    expect(JSON.stringify(reportAbout(open.stdout, "12-beta")), open.text).toMatch(/worktree/i);
  });

  it("fids find, skills recommend and plans unreviewed answer the same after a prune", () => {
    const c = consumer();
    const fid = "11-done";
    const decision = logRel(fid, "build-decision-1-1.md");
    feature(c.root, fid);
    write(
      c.root,
      decision,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        "",
        "**Q1 — Plan review:** Review the plan summary before proceeding?",
        "A) Accept — I have reviewed the plan",
        "B) Stop — pause and adjust the plan",
        "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n"),
    );
    write(
      c.root,
      logRel(fid, "status.jsonl"),
      [
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-15T00:00:00Z",
          decisionLayout: "rows",
        },
        {
          type: "decision-counts",
          workflow: "build",
          at: "2026-12-15T00:01:00Z",
          file: decision,
          provenance: 1,
        },
      ]
        .map((row) => `${JSON.stringify(row)}\n`)
        .join(""),
    );
    write(
      c.root,
      logRel(fid, "build-install-skills.md"),
      "## Newly Installed\n- `.agents/skills/extra/` — `owner/repo@extra`\n",
    );
    write(c.root, ".agents/skills.md", "# Skills\n");
    write(c.root, ".agents/skills/extra/SKILL.md", "# extra\n");
    commitAll(c.root);
    const answers = () =>
      [
        ["fids", "find", "--issue=11"],
        ["skills", "recommend", "--fid=12-next", `--month=${MONTH}`],
        ["plans", "unreviewed"],
      ].map((args) => {
        const result = cli(c, args);
        expect(result.code, result.text).toBe(0);
        return JSON.parse(result.stdout) as unknown;
      });
    const before = answers();
    expect(before).toMatchObject([
      { fid },
      { recommendations: [{ skill: "extra", priorBuilds: [fid] }] },
      { count: 1 },
    ]);

    const pruned = cli(c, ["plans", "prune", `--fid=${fid}`]);

    expect(pruned.code, pruned.text).toBe(0);
    expect(runFilesLeft(c.root, fid)).toEqual([]);
    expect(answers()).toEqual(before);
  });
});

describe("bkit plans prune --all", () => {
  const row = (workflow: string) =>
    `${JSON.stringify({ type: "workflow-done", workflow, at: "2026-12-15T00:00:00Z" })}\n`;

  it("prune --all prunes closed issues only, and an issue-less feature only after a finished ship run", () => {
    const c = consumer();
    for (const fid of ["11-closed", "12-open", "14-named", "tidy-notes", "draft-notes"])
      feature(c.root, fid);
    write(c.root, logRel("tidy-notes", "status.jsonl"), row("ship"));
    write(c.root, logRel("draft-notes", "status.jsonl"), row("build"));
    for (const file of KEPT_FILES) write(c.root, logRel("13-bare", file), `${file}\n`);
    commitAll(c.root);

    const result = cli(c, ["plans", "prune", "--all", "--fid=14-named"], {
      FAKE_GH_CLOSED: "11,13",
    });

    expect(result.code, result.text).toBe(0);
    for (const fid of ["11-closed", "14-named", "tidy-notes"]) {
      expect(runFilesLeft(c.root, fid), fid).toEqual([]);
      expectKept(c.root, fid);
    }
    for (const fid of ["12-open", "draft-notes"]) {
      expect(runFilesLeft(c.root, fid), fid).toEqual(RUN_FILES);
      expect(reportAbout(result.stdout, fid), result.stdout).not.toEqual([]);
    }
    expect(git(c.root, "status", "--porcelain")).toBe("");
    const calls = fs.readFileSync(c.ghLog, "utf8");
    expect(calls).toMatch(/issues\/11\b|"11"|=11\b/);
    expect(calls).not.toMatch(/issues\/13\b|"13"|=13\b/);
  });

  it("prune --all skips what it could not check and exits 80", () => {
    const c = consumer();
    feature(c.root, "11-closed");
    feature(c.root, "15-unreadable");
    commitAll(c.root);

    const result = cli(c, ["plans", "prune", "--all"], {
      FAKE_GH_CLOSED: "11,15",
      FAKE_GH_BROKEN: "15",
    });

    expect(result.code, result.text).toBe(80);
    expect(runFilesLeft(c.root, "11-closed")).toEqual([]);
    expect(runFilesLeft(c.root, "15-unreadable")).toEqual(RUN_FILES);
    expect(reportAbout(result.stdout, "15-unreadable"), result.text).not.toEqual([]);
  });
});

/** The `git status` lines of files that are deleted and not committed, staged or not. */
function uncommittedDeletions(root: string): string[] {
  const result = spawnSync("git", ["status", "--porcelain"], { cwd: root, encoding: "utf8" });
  expect(result.status, result.stderr).toBe(0);
  return result.stdout.split("\n").filter((line) => /^( D|D )/.test(line));
}

/** The folders that prunes hold, or left behind, in the checkout's Git folder. */
const pruneFolders = (root: string) =>
  fs.readdirSync(path.join(root, ".git")).filter((name) => name.startsWith("bkit-prune-"));

/**
 * The environment that makes the CLI run `body` before each `fs.renameSync(from, to)`.
 * `held` matches a path inside a prune's folder in the Git folder.
 */
function onRename(c: Consumer, body: string): Record<string, string> {
  const file = path.join(c.base, "on-rename.mjs");
  fs.writeFileSync(
    file,
    [
      'import fs from "node:fs";',
      'import { syncBuiltinESMExports } from "node:module";',
      "const rename = fs.renameSync;",
      "const held = /[/][.]git[/]bkit-prune-/;",
      "fs.renameSync = (from, to) => {",
      body,
      "  return rename(from, to);",
      "};",
      "syncBuiltinESMExports();",
    ].join("\n"),
  );
  return { NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ""} --import=${pathToFileURL(file).href}` };
}

/** Writes `taken` just before the CLI first moves another file back out of its prune folder. */
function fillOnMoveBack(c: Consumer, taken: string): Record<string, string> {
  const file = JSON.stringify(path.join(c.root, taken));
  return onRename(
    c,
    [
      `  if (held.test(String(from)) && String(to) !== ${file} && !globalThis.filled) {`,
      "    globalThis.filled = true;",
      `    fs.writeFileSync(${file}, "written by another run\\n");`,
      "  }",
    ].join("\n"),
  );
}

/**
 * `body` is shell that moves the log folder of `fid` aside and puts a file where it was, so no
 * file can go back there; `undo` puts the folder back.
 */
function blockLogFolder(c: Consumer, fid: string) {
  const folder = path.join(c.root, PLANS, "logs", fid);
  const aside = path.join(c.base, "aside");
  return {
    body: `mv '${folder}' '${aside}'; : > '${folder}'`,
    undo: () => {
      fs.rmSync(folder);
      fs.renameSync(aside, folder);
    },
  };
}

/** Every run file of `fid` is on disk with the content it was committed with. */
function expectRunFiles(root: string, fid: string): void {
  expect(runFilesLeft(root, fid), fid).toEqual(RUN_FILES);
  for (const file of RUN_FILES)
    expect(fs.readFileSync(path.join(root, logRel(fid, file)), "utf8")).toBe(`${file}\n`);
}

/** Writes an executable shell script. */
function script(file: string, body: string): string {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `#!/bin/sh\n${body}\n`);
  fs.chmodSync(file, 0o755);
  return file;
}

const hook = (root: string, name: string, body: string) =>
  script(path.join(root, ".git/hooks", name), body);

/**
 * Puts a `git` first on the CLI's `PATH` that runs `body` for the subcommands in `pattern`
 * (a shell `case` pattern) and hands every other call to the real Git.
 */
function fakeGit(c: Consumer, pattern: string, body: string): void {
  const found = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf8" });
  expect(found.status, found.stderr).toBe(0);
  script(
    path.join(c.base, "bin/git"),
    [
      "sub=",
      "skip=",
      'for a in "$@"; do',
      '  if [ -n "$skip" ]; then skip=; continue; fi',
      '  case "$a" in -C|-c) skip=1 ;; -*) ;; *) sub=$a; break ;; esac',
      "done",
      'case "$sub" in',
      `  ${pattern}) ${body} ;;`,
      "esac",
      `exec '${found.stdout.trim()}' "$@"`,
    ].join("\n"),
  );
}

/**
 * The wrapper the CLI needs so the read-only mode of `dir` holds for it. Root ignores the mode
 * while it holds these two capabilities, so the CLI then starts without them.
 */
function enforcingModes(dir: string): string[] {
  if (spawnSync("sh", ["-c", 'test -w "$1"', "sh", dir]).status !== 0) return [];
  const drop = "-dac_override,-dac_read_search";
  return ["setpriv", `--inh-caps=${drop}`, `--bounding-set=${drop}`];
}

/** Every line a run printed,with the strings of its JSON report unescaped. */
function printedLines(result: { stdout: string; stderr: string }): string[] {
  const strings = (value: unknown): string[] => {
    if (typeof value === "string") return [value];
    if (value === null || typeof value !== "object") return [];
    return Object.values(value).flatMap(strings);
  };
  const out = result.stdout.trim();
  const report = out.startsWith("{") ? strings(JSON.parse(out)) : [out];
  return [...report, result.stderr].flatMap((text) => text.split("\n"));
}

/** The Git commands a run printed for bringing files back, each to the end of its line. */
function restoreCommands(result: { stdout: string; stderr: string }): string[] {
  return printedLines(result).flatMap((line) => {
    const start = line.search(/\bgit (?:-C |--|ls-files |checkout|restore )/);
    if (start < 0) return [];
    const command = line
      .slice(start)
      .split("`")[0]!
      .trim()
      .replace(/(?<=\S)\.$/, "");
    return /\b(checkout|checkout-index|restore)\b/.test(command) ? [command] : [];
  });
}

/** Runs the printed commands in a shell, with the real Git. */
function runPrinted(root: string, commands: string[]): void {
  for (const command of commands) spawnSync("sh", ["-c", command], { cwd: root });
}

describe("bkit plans prune that cannot finish", () => {
  it("prune deletes nothing or restores everything while the index lock is held", () => {
    const c = consumer();
    feature(c.root, "11-closed");
    feature(c.root, "12-closed");
    commitAll(c.root);
    const before = git(c.root, "rev-parse", "HEAD");
    write(c.root, ".git/index.lock", "");

    const result = cli(c, ["plans", "prune", "--all"], { FAKE_GH_CLOSED: "11,12" });

    fs.rmSync(path.join(c.root, ".git/index.lock"), { force: true });
    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
    expectRunFiles(c.root, "11-closed");
    expectRunFiles(c.root, "12-closed");
  });

  it("a failing commit restores the files even when the index lock is left behind", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const before = git(c.root, "rev-parse", "HEAD");
    fakeGit(c, "commit", `: > '${c.root}/.git/index.lock'; exit 1`);

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);

    expect(result.code, result.text).not.toBe(0);
    fs.rmSync(path.join(c.root, ".git/index.lock"), { force: true });
    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
    expectRunFiles(c.root, "11-done");
  });

  it("prune prints the command that brings the files back when it cannot restore them", () => {
    const c = consumer();
    feature(c.root, "11-done");
    write(c.root, logRel("11-done", "edited.log"), "committed\n");
    commitAll(c.root);
    write(c.root, logRel("11-done", "edited.log"), "edited\n");
    write(c.root, logRel("11-done", "status.jsonl"), "edited\n");
    const block = blockLogFolder(c, "11-done");
    fakeGit(c, "commit", `${block.body}; echo "refused by the fake" >&2; exit 1`);

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
    block.undo();

    expect(result.code, result.text).not.toBe(0);
    expect(runFilesLeft(c.root, "11-done"), result.text).toEqual([]);
    const commands = restoreCommands(result);
    expect(commands, result.text).not.toEqual([]);
    // `HEAD` moves before anyone gets to run the command.
    write(c.root, "src/later.txt", "later\n");
    git(c.root, "add", "src/later.txt");
    git(c.root, "commit", "-q", "-m", "later");
    runPrinted(c.root, commands);
    expectRunFiles(c.root, "11-done");
    expect(uncommittedDeletions(c.root)).toEqual([]);
    for (const file of ["edited.log", "status.jsonl"])
      expect(fs.readFileSync(path.join(c.root, logRel("11-done", file)), "utf8"), file).toBe(
        "edited\n",
      );
  });

  it("a folder that cannot be removed leaves no uncommitted deletion", () => {
    const c = consumer();
    feature(c.root, "11-done");
    const nested = logRel("11-done", "nested/inner/test.log");
    write(c.root, nested, "nested\n");
    commitAll(c.root);
    // `inner` stays writable, so its file can be deleted, but the read-only `nested` holds it.
    const parent = path.join(c.root, logRel("11-done", "nested"));
    fs.chmodSync(parent, 0o555);
    const wrapper = enforcingModes(parent);

    let result: ReturnType<typeof cli>;
    try {
      result = cli(c, ["plans", "prune", "--fid=11-done"], {}, wrapper);
    } finally {
      fs.chmodSync(parent, 0o755);
    }

    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
    expect(result.code, result.text).toBe(0);
    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
    expect(exists(c.root, nested)).toBe(false);
    expect(git(c.root, "show", "--name-status", "--format=", "HEAD")).toContain(`D\t${nested}`);
  });

  it("prune reports a commit that landed although git ended with an error", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const before = git(c.root, "rev-parse", "HEAD");
    // The hook's parent is the `git commit` of the prune; the commit is already written.
    hook(c.root, "post-commit", 'kill -KILL "$PPID"');

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);

    expect(result.code, result.text).toBe(0);
    expect(result.text).not.toContain("could not restore");
    const head = git(c.root, "rev-parse", "HEAD");
    expect(head).not.toBe(before);
    expect(JSON.parse(result.stdout)).toMatchObject({ commit: head });
    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
    expect(uncommittedDeletions(c.root)).toEqual([]);
  });

  it("a failed prune commit does not overwrite a file written after the deletion", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const taken = logRel("11-done", "build-diff.patch");
    hook(c.root, "pre-commit", `echo 'written by another run' > '${c.root}/${taken}'\nexit 1`);

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);

    expect(result.code, result.text).not.toBe(0);
    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
    expect(result.text).toContain(taken);
    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
    expect(runFilesLeft(c.root, "11-done")).toEqual(RUN_FILES);
  });

  it("prune leaves every file in place while the index lock is held", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const before = git(c.root, "rev-parse", "HEAD");
    write(c.root, ".git/index.lock", "");

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);

    expect(runFilesLeft(c.root, "11-done"), result.text).toEqual(RUN_FILES);
    fs.rmSync(path.join(c.root, ".git/index.lock"), { force: true });
    expectRunFiles(c.root, "11-done");
    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
    expect(git(c.root, "status", "--porcelain")).toBe("");
  });
});

/** Waits until `ready` holds, at most `ms`. */
async function until(ready: () => boolean, ms: number, what: string): Promise<void> {
  const deadline = Date.now() + ms;
  while (!ready()) {
    if (Date.now() > deadline) throw new Error(`timed out waiting for ${what}`);
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}

/**
 * Starts the CLI, sends SIGINT to its process group once `marker` exists, and returns what it
 * printed. It runs as one Node process with the `tsx` loader, because the `tsx` command would
 * put its own signal relay between the test and the CLI. The group is the CLI's own, so the
 * signal reaches the CLI, Git and the hook as a terminal's Ctrl-C does.
 */
async function interrupt(
  c: Consumer,
  args: string[],
  marker: string,
  then: () => boolean = () => true,
): Promise<string> {
  requireTsx();
  const loader = pathToFileURL(path.resolve("node_modules/tsx/dist/loader.mjs")).href;
  const child = spawn(process.execPath, ["--import", loader, CLI, ...args, "--json"], {
    cwd: c.root,
    env: cliEnv(c, {}),
    detached: true,
  });
  let output = "";
  child.stdout.on("data", (chunk) => (output += String(chunk)));
  child.stderr.on("data", (chunk) => (output += String(chunk)));
  let closed = false;
  child.on("close", () => (closed = true));
  try {
    await until(() => fs.existsSync(marker) || closed, 30_000, "the pre-commit hook");
    expect(fs.existsSync(marker), output).toBe(true);
    // No timer between the checks: the signal has to follow what `then` waits for at once.
    const deadline = Date.now() + 30_000;
    while (!then()) if (Date.now() > deadline) throw new Error("timed out before the signal");
    process.kill(-child.pid!, "SIGINT");
    await until(() => closed, 30_000, "the CLI to end");
  } finally {
    if (!closed) process.kill(-child.pid!, "SIGKILL");
  }
  return output;
}

/** The run files are committed as deleted or all back, and `output` says which. */
function expectCommittedOrRestored(root: string, fid: string, before: string, output: string) {
  const committed = git(root, "rev-parse", "HEAD") !== before;
  expect(runFilesLeft(root, fid)).toEqual(committed ? [] : RUN_FILES);
  expect(git(root, "status", "--porcelain")).toBe("");
  expect(output).toMatch(committed ? /commit/i : /restor/i);
}

describe("bkit plans prune while the run goes on", () => {
  it("prune --all deletes no file before the last issue state is read", () => {
    const c = consumer();
    feature(c.root, "11-closed");
    feature(c.root, "12-closed");
    commitAll(c.root);
    const seen = path.join(c.base, "seen.log");
    const onRead = script(
      path.join(c.base, "on-read.sh"),
      `echo "read $1" >> '${seen}'\ngit -C '${c.root}' status --porcelain >> '${seen}'`,
    );

    const result = cli(c, ["plans", "prune", "--all"], {
      FAKE_GH_CLOSED: "11,12",
      FAKE_GH_ON_READ: onRead,
    });

    expect(result.code, result.text).toBe(0);
    const recorded = fs.readFileSync(seen, "utf8").split("\n");
    expect(recorded.filter((line) => line.startsWith("read ")).length).toBeGreaterThanOrEqual(2);
    expect(recorded.filter((line) => /^( D|D )/.test(line))).toEqual([]);
    expect(runFilesLeft(c.root, "11-closed")).toEqual([]);
    expect(runFilesLeft(c.root, "12-closed")).toEqual([]);
  });

  it(
    "a stop during the commit hook leaves no uncommitted deletion",
    async () => {
      const c = consumer();
      feature(c.root, "11-done");
      commitAll(c.root);
      const before = git(c.root, "rev-parse", "HEAD");
      const marker = path.join(c.base, "hook-started");
      hook(c.root, "pre-commit", `: > '${marker}'\nsleep 5`);

      const output = await interrupt(c, ["plans", "prune", "--fid=11-done"], marker);

      expect(uncommittedDeletions(c.root), output).toEqual([]);
      expectCommittedOrRestored(c.root, "11-done", before, output);
    },
    localLimit(90_000),
  );

  it("prune --all skips a feature whose lock is taken while the issues are read", () => {
    const c = consumer();
    feature(c.root, "11-alpha");
    feature(c.root, "12-beta");
    commitAll(c.root);
    const lock = path.join(c.root, logRel("11-alpha", ".lock"));
    const onRead = script(
      path.join(c.base, "on-read.sh"),
      `if [ "$1" = 11 ]; then echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) build 11-alpha deadbeef" > '${lock}'; fi`,
    );

    const result = cli(c, ["plans", "prune", "--all"], {
      FAKE_GH_CLOSED: "11,12",
      FAKE_GH_ON_READ: onRead,
    });

    expect(fs.existsSync(lock), result.text).toBe(true);
    expectRunFiles(c.root, "11-alpha");
    expect(result.code, result.text).toBe(0);
    expect(runFilesLeft(c.root, "12-beta")).toEqual([]);
    const { skipped } = JSON.parse(result.stdout) as { skipped: unknown[] };
    expect(skipped).toContainEqual(
      expect.objectContaining({ fid: "11-alpha", reason: expect.stringMatching(/lock/i) }),
    );
  });

  it("the prune commit holds deletions only", () => {
    const c = consumer();
    feature(c.root, "11-closed");
    feature(c.root, "12-closed");
    commitAll(c.root);
    const before = git(c.root, "rev-parse", "HEAD");
    const taken = logRel("11-closed", "build-diff.patch");
    const onRead = script(
      path.join(c.base, "on-read.sh"),
      `if [ "$1" = 12 ]; then echo 'written by another run' > '${c.root}/${taken}'; fi`,
    );

    const result = cli(c, ["plans", "prune", "--all"], {
      FAKE_GH_CLOSED: "11,12",
      FAKE_GH_ON_READ: onRead,
    });

    expect(result.code, result.text).toBe(0);
    expect(git(c.root, "rev-parse", "HEAD")).not.toBe(before);
    const changes = git(c.root, "log", "--name-status", "--format=", `${before}..HEAD`)
      .split("\n")
      .filter((line) => line !== "");
    expect(changes.filter((line) => !line.startsWith("D\t"))).toEqual([]);
    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
  });
});

describe("bkit plans prune after a stopped run", () => {
  it("prune --fid names leftover uncommitted deletions and does not commit them", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const unstaged = logRel("11-done", "build-diff.patch");
    const staged = logRel("11-done", "build-brief-1-1.md");
    fs.unlinkSync(path.join(c.root, unstaged));
    git(c.root, "rm", "-q", staged);

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);

    expect(result.stdout).toContain(unstaged);
    expect(result.stdout).toContain(staged);
    const committed = git(c.root, "log", "--name-status", "--format=", "-1");
    expect(committed).not.toContain(unstaged);
    expect(committed).not.toContain(staged);
    expect(uncommittedDeletions(c.root).sort()).toEqual([` D ${unstaged}`, `D  ${staged}`]);
    runPrinted(c.root, restoreCommands(result));
    expect(exists(c.root, unstaged), result.text).toBe(true);
    expect(exists(c.root, staged), result.text).toBe(true);
  });

  it("prune --all names leftover uncommitted deletions of a feature with nothing else to delete", () => {
    const c = consumer();
    feature(c.root, "11-closed");
    commitAll(c.root);
    const before = git(c.root, "rev-parse", "HEAD");
    for (const file of RUN_FILES) fs.unlinkSync(path.join(c.root, logRel("11-closed", file)));
    const left = uncommittedDeletions(c.root);

    const result = cli(c, ["plans", "prune", "--all"], { FAKE_GH_CLOSED: "11" });

    for (const file of RUN_FILES)
      expect(result.stdout, result.text).toContain(logRel("11-closed", file));
    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
    expect(uncommittedDeletions(c.root)).toEqual(left);
    expect(runFilesLeft(c.root, "11-closed")).toEqual([]);
  });

  it("prune names leftover uncommitted deletions", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const left = logRel("11-done", "build-diff.patch");
    fs.unlinkSync(path.join(c.root, left));

    for (const args of [["--fid=11-done", "--dry-run"], ["--all"], ["--fid=11-done"]]) {
      const run = args.join(" ");
      const result = cli(c, ["plans", "prune", ...args], { FAKE_GH_CLOSED: "11" });
      expect(result.stdout, run).toContain(left);
      expect(restoreCommands(result), `${run}\n${result.text}`).not.toEqual([]);
      expect(exists(c.root, left), run).toBe(false);
    }

    const last = cli(c, ["plans", "prune", "--fid=11-done"]);
    runPrinted(c.root, restoreCommands(last));
    expect(fs.readFileSync(path.join(c.root, left), "utf8")).toBe("build-diff.patch\n");
    expect(uncommittedDeletions(c.root)).toEqual([]);
  });
});

describe("bkit plans prune that hits a second failure", () => {
  it("prune deletes nothing when the temporary folder cannot be made", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const before = git(c.root, "rev-parse", "HEAD");
    // The prune makes its folder in the Git folder.
    const gitDir = path.join(c.root, ".git");
    fs.chmodSync(gitDir, 0o555);
    const wrapper = enforcingModes(gitDir);

    let result: ReturnType<typeof cli>;
    try {
      result = cli(c, ["plans", "prune", "--fid=11-done"], {}, wrapper);
    } finally {
      fs.chmodSync(gitDir, 0o755);
    }

    expect(result.code, result.text).not.toBe(0);
    expect(result.text).toContain("mkdtemp");
    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
    expectRunFiles(c.root, "11-done");
    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
  });

  it("prune --all names the files of both failures when the commit fails after a later deletion", () => {
    const c = consumer();
    feature(c.root, "11-closed");
    feature(c.root, "12-closed");
    commitAll(c.root);
    const before = git(c.root, "rev-parse", "HEAD");
    const block = blockLogFolder(c, "11-closed");
    // The log folder of 11-closed is blocked as the move in 12-closed that fails starts.
    const env = onRename(
      c,
      [
        '  if (String(from).endsWith("12-closed/build-run-1/test.log") && held.test(String(to)))',
        `    process.getBuiltinModule("node:child_process").execSync(${JSON.stringify(block.body)});`,
      ].join("\n"),
    );
    const locked = path.join(c.root, logRel("12-closed", "build-run-1"));
    fs.chmodSync(locked, 0o555);
    const wrapper = enforcingModes(locked);

    let result: ReturnType<typeof cli>;
    try {
      const args = ["plans", "prune", "--all"];
      result = cli(c, args, { ...env, FAKE_GH_CLOSED: "11,12" }, wrapper);
    } finally {
      fs.chmodSync(locked, 0o755);
    }
    block.undo();

    expect(result.code, result.text).not.toBe(0);
    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
    runPrinted(c.root, restoreCommands(result));
    expectRunFiles(c.root, "11-closed");
    expectRunFiles(c.root, "12-closed");
  });

  it("prune names a path that is filled while the files are restored", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const taken = logRel("11-done", "build-diff.patch");
    fakeGit(c, "commit", "exit 1");

    const result = cli(c, ["plans", "prune", "--fid=11-done"], fillOnMoveBack(c, taken));

    expect(result.code, result.text).not.toBe(0);
    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
    expect(result.text).toContain(taken);
    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
  });

  it("prune names a path left alone after a failed deletion", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const taken = logRel("11-done", "build-diff.patch");
    const env = fillOnMoveBack(c, taken);
    const locked = path.join(c.root, logRel("11-done", "build-run-1"));
    fs.chmodSync(locked, 0o555);
    const wrapper = enforcingModes(locked);

    let result: ReturnType<typeof cli>;
    try {
      result = cli(c, ["plans", "prune", "--fid=11-done"], env, wrapper);
    } finally {
      fs.chmodSync(locked, 0o755);
    }

    expect(result.code, result.text).not.toBe(0);
    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
    expect(result.text).toContain(taken);
    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
  });

  it("prune --all restores each feature from its own listing when HEAD moves between two", () => {
    const c = consumer();
    feature(c.root, "11-closed");
    feature(c.root, "12-closed");
    commitAll(c.root);
    const real = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf8" }).stdout.trim();
    const newer = logRel("12-closed", "build-diff.patch");
    const first = path.join(c.root, logRel("11-closed", "build-diff.patch"));
    // Another run commits once the first feature is deleted, before the second is listed.
    fakeGit(
      c,
      "status|commit",
      [
        'if [ "$sub" = commit ]; then exit 1; fi',
        `case "$*" in *logs/12-closed) if [ ! -e '${first}' ]; then`,
        `  echo newer > '${c.root}/${newer}'`,
        `  '${real}' -C '${c.root}' commit -q -m other -- '${newer}'`,
        "fi ;; esac",
      ].join("\n"),
    );

    const result = cli(c, ["plans", "prune", "--all"], { FAKE_GH_CLOSED: "11,12" });

    expect(result.code, result.text).not.toBe(0);
    expect(git(c.root, "log", "-1", "--format=%s"), result.text).toBe("other");
    expect(fs.readFileSync(path.join(c.root, newer), "utf8"), result.text).toBe("newer\n");
    expectRunFiles(c.root, "11-closed");
    expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
  });

  it("the printed command leaves the index alone when no deletion is staged", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    fs.unlinkSync(path.join(c.root, logRel("11-done", "build-diff.patch")));
    write(c.root, "src/staged.txt", "staged by someone else\n");
    git(c.root, "add", "src/staged.txt");

    const result = cli(c, ["plans", "prune", "--fid=11-done", "--dry-run"]);
    runPrinted(c.root, restoreCommands(result));

    expect(git(c.root, "status", "--porcelain"), result.text).toBe("A  src/staged.txt");
  });
});

/** The paths of `files` that are missing under `root` or hold other bytes than given. */
function incomplete(root: string, files: Map<string, string>): string[] {
  return [...files]
    .filter(([f, body]) => !exists(root, f) || fs.readFileSync(path.join(root, f), "utf8") !== body)
    .map(([f]) => f);
}

const holdsFiles = (dir: string) => fs.existsSync(dir) && fs.readdirSync(dir).length > 0;

describe("bkit plans prune that moves files aside", () => {
  it(
    "a stop while the files are put back leaves every file complete",
    async () => {
      const c = consumer();
      feature(c.root, "11-done");
      const big = new Map<string, string>();
      for (let i = 0; i < 400; i++)
        big.set(logRel("11-done", `big/${i}.log`), randomBytes(45_000).toString("base64"));
      for (const [file, body] of big) write(c.root, file, body);
      commitAll(c.root);
      const before = git(c.root, "rev-parse", "HEAD");
      const marker = path.join(c.base, "hook-started");
      // The sleep lets the test start to watch before any file comes back.
      hook(c.root, "pre-commit", `: > '${marker}'\nsleep 1\nexit 1`);
      const folder = path.join(c.root, logRel("11-done", "big"));

      const args = ["plans", "prune", "--fid=11-done"];
      const output = await interrupt(c, args, marker, () => holdsFiles(folder));

      expect(incomplete(c.root, big), output).toEqual([]);
      expectRunFiles(c.root, "11-done");
      expect(git(c.root, "status", "--porcelain"), output).toBe("");
      expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
    },
    localLimit(90_000),
  );

  it("a failed prune brings back a file with a tab in its name", () => {
    const c = consumer();
    feature(c.root, "11-done");
    const tabbed = logRel("11-done", "with\ttab.log");
    write(c.root, tabbed, "tabbed\n");
    commitAll(c.root);
    hook(c.root, "pre-commit", "exit 1");

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);

    expect(result.code, result.text).not.toBe(0);
    expect(fs.readFileSync(path.join(c.root, tabbed), "utf8"), result.text).toBe("tabbed\n");
    expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
    expect(printedLines(result).join("\n")).not.toMatch(/left alone|something else|tab\.log/i);
  });

  it("a failed prune leaves the status clean under core.autocrlf", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    git(c.root, "config", "core.autocrlf", "true");
    hook(c.root, "pre-commit", "exit 1");

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);

    expect(result.code, result.text).not.toBe(0);
    expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
    expectRunFiles(c.root, "11-done");
  });

  it("prune changes nothing and says so when the first file cannot be moved", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const before = git(c.root, "rev-parse", "HEAD");
    // As when the Git folder is on another disk than the checkout.
    const env = onRename(
      c,
      '  if (held.test(String(to))) throw Object.assign(new Error("EXDEV: cross-device link not permitted, rename"), { code: "EXDEV" });',
    );

    const result = cli(c, ["plans", "prune", "--fid=11-done"], env);

    expect(result.code, result.text).not.toBe(0);
    expect(result.text).toMatch(/nothing\b[^.\n]*\bchanged/i);
    expectRunFiles(c.root, "11-done");
    expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
  });

  it("a file that cannot go back stays in the prune folder and is named with it", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const taken = logRel("11-done", "build-diff.patch");
    hook(c.root, "pre-commit", `echo 'written by another run' > '${c.root}/${taken}'\nexit 1`);

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);

    expect(result.code, result.text).not.toBe(0);
    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
    const [folder, ...others] = pruneFolders(c.root);
    expect(folder, result.text).toBeDefined();
    expect(others).toEqual([]);
    expect(result.text).toContain(taken);
    expect(result.text).toContain(folder);
    const held = path.join(c.root, ".git", folder!);
    const bodies = fs
      .readdirSync(held, { recursive: true, encoding: "utf8" })
      .map((name) => path.join(held, name))
      .filter((file) => fs.statSync(file).isFile())
      .map((file) => fs.readFileSync(file, "utf8"));
    expect(bodies).toContain("build-diff.patch\n");
    expect(restoreCommands(result), result.text).not.toEqual([]);
  });

  it("prune names the folder of an earlier killed run and leaves it", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const left = `.git/bkit-prune-killed/${logRel("11-done", "build-diff.patch")}`;
    write(c.root, left, "held by a killed run\n");

    const result = cli(c, ["plans", "prune", "--fid=11-done"]);

    expect(result.code, result.text).toBe(0);
    expect(printedLines(result).join("\n")).toContain("bkit-prune-killed");
    expect(fs.readFileSync(path.join(c.root, left), "utf8")).toBe("held by a killed run\n");
    // The folder of this run is gone once its commit has landed.
    expect(pruneFolders(c.root)).toEqual(["bkit-prune-killed"]);
  });
});

/**
 * The commit of `11-done` landed with all its run files, and `target`, which got `added` during
 * the run, stays with that text in the one prune folder; the output names the file and the folder.
 */
function expectChangedFileKept(
  c: Consumer,
  before: string,
  result: ReturnType<typeof cli>,
  target: string,
  added: string,
): void {
  expect(git(c.root, "rev-list", "--count", `${before}..HEAD`), result.text).toBe("1");
  expect(git(c.root, "show", "--name-status", "--format=", "HEAD").split("\n").sort()).toEqual(
    RUN_FILES.map((file) => `D\t${logRel("11-done", file)}`).sort(),
  );
  const [folder, ...others] = pruneFolders(c.root);
  expect(folder, result.text).toBeDefined();
  expect(others).toEqual([]);
  expect(fs.readFileSync(path.join(c.root, ".git", folder!, target), "utf8")).toBe(
    `build-diff.patch\n${added}`,
  );
  const printed = printedLines(result).join("\n");
  expect(printed).toContain(target);
  expect(printed).toContain(folder);
}

describe("bkit plans prune of a file that changes during the run", () => {
  it("prune keeps and names a file that gets new text between the listing and the move", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const before = git(c.root, "rev-parse", "HEAD");
    const target = logRel("11-done", "build-diff.patch");
    // The listing is over by the first move, and the file has not moved yet.
    const env = onRename(
      c,
      [
        `  if (held.test(String(to)) && String(from) === ${JSON.stringify(path.join(c.root, target))})`,
        '    fs.appendFileSync(from, "added before the move\\n");',
      ].join("\n"),
    );

    const result = cli(c, ["plans", "prune", "--fid=11-done"], env);

    expect(result.code, result.text).toBe(0);
    expectChangedFileKept(c, before, result, target, "added before the move\n");
  });

  it("prune keeps and names a file written through an open handle after the move", () => {
    const c = consumer();
    feature(c.root, "11-done");
    commitAll(c.root);
    const before = git(c.root, "rev-parse", "HEAD");
    const target = logRel("11-done", "build-diff.patch");
    // The handle is opened before the file moves, and written as the commit starts.
    const env = onRename(
      c,
      [
        `  if (held.test(String(to)) && String(from) === ${JSON.stringify(path.join(c.root, target))}) {`,
        '    const handle = fs.openSync(from, "a");',
        '    const children = process.getBuiltinModule("node:child_process");',
        "    const spawnSync = children.spawnSync;",
        "    children.spawnSync = (command, args, options) => {",
        '      if (command === "git" && args.includes("commit"))',
        '        fs.writeSync(handle, "added after the move\\n");',
        "      return spawnSync(command, args, options);",
        "    };",
        "    syncBuiltinESMExports();",
        "  }",
      ].join("\n"),
    );

    const result = cli(c, ["plans", "prune", "--fid=11-done"], env);

    expect(result.code, result.text).toBe(0);
    expectChangedFileKept(c, before, result, target, "added after the move\n");
  });
});
