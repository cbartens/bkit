// audits/repo/lint-staged.integration.test.ts — what the commit hook does with staged files here.
//
// `bkit:gate:format` runs `scripts/gate/bkit-check-staged.mjs`, then lint-staged with
// `.lintstagedrc.json`. Each case runs that package script, as this repo declares it, in a scratch
// git repo, never in this clone: no package manager installs there and it has no node_modules, so
// the tools resolve from the repo's .bin on PATH.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { localLimit } from "../../../../../vitest.timeout-budget";
import { getPkgRoot } from "../../shared/package-roots";

const repo = path.resolve(getPkgRoot());
const bin = path.join(repo, "node_modules", ".bin");

const CLEAN_TEST = 'it("asserts", () => {\n  expect(1).toBe(1);\n});\n';
// Formatted as prettier wants it, so only the lint rule `vitest/expect-expect` can refuse it.
const LINT_ERROR_TEST = 'it("asserts nothing", () => {});\n';
const BADLY_FORMATTED_JS = "const   a  =   { b:1,\n c:2 }\n";

let scratch: string;
/** Holds the stand-in tools of one case, outside the scratch repo. */
let stubs: string;

/**
 * A hook passes `GIT_*` variables on; with them, git would act on this clone. `pnpm -s` passes
 * `npm_config_reporter=silent` on; with it, the nested `pnpm` prints no script header.
 */
function env(): NodeJS.ProcessEnv {
  const clean = Object.fromEntries(
    Object.entries(process.env).filter(
      ([key]) => !key.startsWith("GIT_") && key !== "npm_config_reporter",
    ),
  );
  const dirs = [stubs, bin, process.env.PATH ?? ""];
  return { ...clean, PATH: dirs.join(path.delimiter) };
}

function runGit(...args: string[]): { status: number | null; stdout: string; output: string } {
  const run = spawnSync("git", args, {
    cwd: scratch,
    encoding: "utf-8",
    timeout: 90_000,
    env: env(),
  });
  return { status: run.status, stdout: run.stdout, output: `${run.stdout}\n${run.stderr}` };
}

function git(...args: string[]): string {
  const run = runGit(...args);
  expect(run.status, `git ${args.join(" ")}\n${run.output}`).toBe(0);
  return run.stdout;
}

/** The file names a `git diff --name-only` prints. */
function names(...args: string[]): string[] {
  return git("diff", "--name-only", ...args)
    .split("\n")
    .filter(Boolean);
}

function write(rel: string, content: string): void {
  const abs = path.join(scratch, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, "utf-8");
}

function read(rel: string): string {
  return fs.readFileSync(path.join(scratch, rel), "utf-8");
}

/** What the check left in the scratch repo's `tmp/`, where it makes its private copy. */
function leftovers(): string[] {
  const tmp = path.join(scratch, "tmp");
  return fs.existsSync(tmp) ? fs.readdirSync(tmp) : [];
}

function commitAll(message: string): void {
  git("add", "-A");
  git("commit", "-q", "-m", message);
}

/** Runs what the commit hook runs: the repo's own `bkit:gate:format`. */
function gate(): { status: number | null; output: string } {
  const run = spawnSync("pnpm", ["bkit:gate:format"], {
    cwd: scratch,
    encoding: "utf-8",
    timeout: 90_000,
    env: env(),
  });
  return { status: run.status, output: `${run.stdout}\n${run.stderr}` };
}

beforeEach(() => {
  scratch = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lint-staged-")));
  stubs = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lint-stubs-")));
  const { packageManager, scripts } = JSON.parse(
    fs.readFileSync(path.join(repo, "package.json"), "utf-8"),
  ) as { packageManager: string; scripts: Record<string, string> };
  // Without the repo's `packageManager`, a Corepack `pnpm` shim picks its own default version and
  // tries to download it, which test workers refuse.
  write(
    "package.json",
    `${JSON.stringify({
      name: "c",
      private: true,
      packageManager,
      scripts: {
        "bkit:gate:format": scripts["bkit:gate:format"],
        "bkit:lint:file": scripts["bkit:lint:file"],
      },
    })}\n`,
  );
  // With `.gitignore`, the check's copy under `tmp/` is git-ignored, as in this clone.
  for (const rel of [
    ".gitignore",
    ".lintstagedrc.json",
    ".oxlintrc.json",
    ".prettierrc.json",
    "scripts/ci/bkit-test-awake.mjs",
    "scripts/gate/bkit-check-staged.mjs",
  ]) {
    fs.mkdirSync(path.dirname(path.join(scratch, rel)), { recursive: true });
    fs.copyFileSync(path.join(repo, rel), path.join(scratch, rel));
  }
  // The repo's tsconfig names type packages that need node_modules.
  write(
    "tsconfig.test.json",
    `${JSON.stringify({
      compilerOptions: { noEmit: true, module: "ESNext", moduleResolution: "Bundler" },
      include: [".bkit/core/engine/**/*.ts"],
    })}\n`,
  );
  git("init", "-q");
  git("config", "user.name", "t");
  git("config", "user.email", "t@example.com");
  git("config", "commit.gpgsign", "false");
  git("config", "core.hooksPath", ".git/hooks");
  commitAll("init");
});

afterEach(() => {
  fs.rmSync(scratch, { recursive: true, force: true });
  fs.rmSync(stubs, { recursive: true, force: true });
});

describe("the commit checks of this repo's lint-staged config", () => {
  it("refuses a staged engine file with a lint error", { timeout: localLimit(120_000) }, () => {
    const rel = ".bkit/core/engine/lint-error.test.ts";
    write(rel, LINT_ERROR_TEST);
    git("add", rel);

    const run = gate();

    expect(run.status, run.output).not.toBe(0);
    expect(run.output).toContain("expect-expect");
    expect(run.output).toContain("lint-error.test.ts");
    expect(fs.existsSync(path.join(scratch, "node_modules"))).toBe(false);
    expect(git("show", `:${rel}`)).toBe(LINT_ERROR_TEST);
    expect(leftovers()).toEqual([]);
  });

  it(
    "refuses a badly formatted hook source and leaves it unchanged",
    { timeout: localLimit(120_000) },
    () => {
      const rel = ".bkit/core/hooks/badly-formatted.js";
      write(rel, BADLY_FORMATTED_JS);
      git("add", rel);

      const run = gate();

      expect(read(rel), run.output).toBe(BADLY_FORMATTED_JS);
      expect(git("show", `:${rel}`)).toBe(BADLY_FORMATTED_JS);
      expect(run.status, run.output).not.toBe(0);
      expect(run.output).toContain("badly-formatted.js");
      expect(leftovers()).toEqual([]);
    },
  );

  it("ignores a lint error in an unstaged file", { timeout: localLimit(120_000) }, () => {
    const unstaged = ".bkit/core/engine/unstaged.test.ts";
    const staged = ".bkit/core/engine/staged.test.ts";
    const partly = ".bkit/core/engine/partly.test.ts";
    write(unstaged, CLEAN_TEST);
    commitAll("a clean engine test");
    write(unstaged, LINT_ERROR_TEST);
    write(staged, CLEAN_TEST);
    write(partly, CLEAN_TEST);
    git("add", staged, partly);
    // The staged version of this one is good; the checkout holds a bad one.
    write(partly, LINT_ERROR_TEST);

    const run = gate();

    expect(run.status, run.output).toBe(0);
    // The lint command ran, and its file list holds the staged file only.
    expect(run.output).toMatch(/bkit:lint:file[\s\S]*oxlint .*\/staged\.test\.ts/);
    expect(run.output).not.toContain("unstaged.test.ts");
    expect(read(unstaged)).toBe(LINT_ERROR_TEST);
    expect(git("show", `:${partly}`)).toBe(CLEAN_TEST);
    expect(read(partly)).toBe(LINT_ERROR_TEST);
    expect(names("--cached")).toEqual([partly, staged]);
    expect(leftovers()).toEqual([]);
  });

  it(
    "keeps an edit made to another tracked file while it refuses a commit",
    { timeout: localLimit(120_000) },
    () => {
      const other = "notes.txt";
      const staged = ".bkit/core/engine/lint-error.test.ts";
      const ownUnstaged = `${LINT_ERROR_TEST}// not staged yet\n`;
      write(other, "before the check\n");
      commitAll("another agent's file");
      write(staged, LINT_ERROR_TEST);
      git("add", staged);
      write(staged, ownUnstaged);
      // The lint stands for the moment another agent saves: it writes the file, then refuses.
      fs.writeFileSync(
        path.join(stubs, "oxlint"),
        `#!/bin/sh\necho "saved during the check" > '${path.join(scratch, other)}'\nexit 1\n`,
        { mode: 0o755 },
      );

      const run = gate();

      expect(run.status, run.output).not.toBe(0);
      expect(read(other), run.output).toBe("saved during the check\n");
      expect(git("show", `:${other}`)).toBe("before the check\n");
      expect(names("--cached")).toEqual([staged]);
      expect(git("show", `:${staged}`)).toBe(LINT_ERROR_TEST);
      expect(read(staged)).toBe(ownUnstaged);
      expect(leftovers()).toEqual([]);
    },
  );

  it(
    "checks only the content of a commit that names its files",
    { timeout: localLimit(120_000) },
    () => {
      const clean = ".bkit/core/engine/clean.test.ts";
      const gone = ".bkit/core/engine/gone.test.ts";
      const othersTest = ".bkit/core/engine/others.test.ts";
      const othersHook = ".bkit/core/hooks/others.js";
      write(gone, CLEAN_TEST);
      commitAll("an engine test");
      // A real hook: git hands it the index of the commit it is making, in `GIT_INDEX_FILE`.
      fs.writeFileSync(
        path.join(scratch, ".git", "hooks", "pre-commit"),
        "#!/bin/sh\nexec pnpm bkit:gate:format\n",
        { mode: 0o755 },
      );
      write(othersTest, LINT_ERROR_TEST);
      write(othersHook, BADLY_FORMATTED_JS);
      write(clean, CLEAN_TEST);
      git("add", othersTest, othersHook, clean);

      const accepted = runGit("commit", "-m", "clean", "--", clean);

      expect(accepted.status, accepted.output).toBe(0);
      expect(names("HEAD~1", "HEAD")).toEqual([clean]);
      expect(names("--cached")).toEqual([othersTest, othersHook]);
      expect(git("show", `:${othersTest}`)).toBe(LINT_ERROR_TEST);
      expect(read(othersHook)).toBe(BADLY_FORMATTED_JS);
      expect(leftovers()).toEqual([]);

      // The shared index holds a clean version; the commit takes the bad one from the checkout.
      write(clean, `${CLEAN_TEST}\n${LINT_ERROR_TEST}`);
      const head = git("rev-parse", "HEAD");

      const refused = runGit("commit", "-m", "bad", "--", clean);

      expect(refused.status, refused.output).not.toBe(0);
      expect(refused.output).toContain("expect-expect");
      expect(refused.output).toContain("clean.test.ts");
      expect(refused.output).not.toContain("others");
      expect(git("rev-parse", "HEAD")).toBe(head);
      expect(read(clean)).toBe(`${CLEAN_TEST}\n${LINT_ERROR_TEST}`);
      expect(leftovers()).toEqual([]);

      git("rm", "-q", gone);

      const deletion = runGit("commit", "-m", "delete", "--", gone);

      expect(deletion.status, deletion.output).toBe(0);
      expect(names("HEAD~1", "HEAD")).toEqual([gone]);
      expect(names("--cached")).toEqual([othersTest, othersHook]);
      expect(leftovers()).toEqual([]);
    },
  );

  it(
    "refuses a bad engine file and a bad hook source in a commit made with literal pathspecs",
    { timeout: localLimit(120_000) },
    () => {
      const engine = ".bkit/core/engine/lint-error.test.ts";
      const hook = ".bkit/core/hooks/badly-formatted.js";
      fs.writeFileSync(
        path.join(scratch, ".git", "hooks", "pre-commit"),
        "#!/bin/sh\nexec pnpm bkit:gate:format\n",
        { mode: 0o755 },
      );
      write(engine, LINT_ERROR_TEST);
      git("add", engine);
      const head = git("rev-parse", "HEAD");

      const lintRefused = runGit("--literal-pathspecs", "commit", "-m", "lint");

      expect(lintRefused.status, lintRefused.output).not.toBe(0);
      expect(lintRefused.output).toContain("expect-expect");
      expect(lintRefused.output).toContain("lint-error.test.ts");
      expect(git("rev-parse", "HEAD")).toBe(head);
      expect(git("show", `:${engine}`)).toBe(LINT_ERROR_TEST);
      expect(leftovers()).toEqual([]);

      // Only the hook source stays staged, so it alone can refuse the next commit.
      git("rm", "-q", "--cached", engine);
      write(hook, BADLY_FORMATTED_JS);
      git("add", hook);

      const formatRefused = runGit("--literal-pathspecs", "commit", "-m", "format");

      expect(formatRefused.status, formatRefused.output).not.toBe(0);
      expect(formatRefused.output).toContain("badly-formatted.js");
      expect(git("rev-parse", "HEAD")).toBe(head);
      expect(git("show", `:${hook}`)).toBe(BADLY_FORMATTED_JS);
      expect(read(hook)).toBe(BADLY_FORMATTED_JS);
      expect(leftovers()).toEqual([]);
    },
  );

  it(
    "refuses a badly formatted host hook driver and leaves it unchanged",
    { timeout: localLimit(120_000) },
    () => {
      const opencode = ".bkit/core/.opencode/plugin/bad-opencode.js";
      const antigravity = ".bkit/core/.agents/plugins/bkit/hooks/bad-antigravity.cjs";
      write(opencode, BADLY_FORMATTED_JS);
      write(antigravity, BADLY_FORMATTED_JS);
      git("add", opencode, antigravity);

      const run = gate();

      for (const rel of [opencode, antigravity]) {
        expect(read(rel), run.output).toBe(BADLY_FORMATTED_JS);
        expect(git("show", `:${rel}`)).toBe(BADLY_FORMATTED_JS);
      }
      expect(run.status, run.output).not.toBe(0);
      expect(run.output).toContain("bad-opencode.js");
      expect(run.output).toContain("bad-antigravity.cjs");
      expect(leftovers()).toEqual([]);
    },
  );

  it(
    "passes a clean staged test while an unstaged engine file makes its import async",
    { timeout: localLimit(120_000) },
    () => {
      const imported = ".bkit/core/engine/load.ts";
      const staged = ".bkit/core/engine/load.test.ts";
      const asyncSource = "export async function load(): Promise<number> {\n  return 1;\n}\n";
      write(imported, "export function load(): number {\n  return 1;\n}\n");
      commitAll("a synchronous engine function");
      write(imported, asyncSource);
      write(
        staged,
        'import { load } from "./load";\n\nit("loads", () => {\n  load();\n  expect(1).toBe(1);\n});\n',
      );
      git("add", staged);

      const clean = gate();

      expect(clean.status, clean.output).toBe(0);
      expect(read(imported)).toBe(asyncSource);
      expect(names("--cached")).toEqual([staged]);
      expect(leftovers()).toEqual([]);

      // The same change, staged, is part of the commit and refuses it.
      git("add", imported);

      const refused = gate();

      expect(refused.status, refused.output).not.toBe(0);
      expect(refused.output).toContain("no-floating-promises");
      expect(refused.output).toContain("load.test.ts");
      expect(leftovers()).toEqual([]);
    },
  );

  it(
    "refuses the commit when the staged files cannot be exported",
    { timeout: localLimit(120_000) },
    () => {
      const rel = ".bkit/core/engine/clean.test.ts";
      write(rel, CLEAN_TEST);
      git("add", rel);
      // Without the staged blob, `git checkout-index` cannot write the file into the copy.
      const blob = git("rev-parse", `:${rel}`).trim();
      fs.rmSync(path.join(scratch, ".git", "objects", blob.slice(0, 2), blob.slice(2)), {
        force: true,
      });

      // The script alone: lint-staged would fail on the missing blob too.
      const run = spawnSync("node", ["scripts/gate/bkit-check-staged.mjs"], {
        cwd: scratch,
        encoding: "utf-8",
        timeout: 90_000,
        env: env(),
      });

      expect(run.status, run.stderr).toBe(1);
      expect(run.stderr).toContain("[bkit] git checkout-index:");
      expect(leftovers()).toEqual([]);
    },
  );
});
