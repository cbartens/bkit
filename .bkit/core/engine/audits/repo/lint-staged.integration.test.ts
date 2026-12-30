// audits/repo/lint-staged.integration.test.ts — what the commit hook does with staged files here.
//
// `bkit:gate:format` runs lint-staged with `.lintstagedrc.json`. Each case runs the repo's own
// lint-staged with that config in a scratch git repo, never in this clone: no package manager
// installs there and it has no node_modules, so the tools resolve from the repo's .bin on PATH.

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

let scratch: string;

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
  return { ...clean, PATH: `${bin}${path.delimiter}${process.env.PATH ?? ""}` };
}

function git(...args: string[]): string {
  const run = spawnSync("git", args, { cwd: scratch, encoding: "utf-8", env: env() });
  expect(run.status, `git ${args.join(" ")}\n${run.stderr}`).toBe(0);
  return run.stdout;
}

function write(rel: string, content: string): void {
  const abs = path.join(scratch, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, "utf-8");
}

function read(rel: string): string {
  return fs.readFileSync(path.join(scratch, rel), "utf-8");
}

function commitAll(message: string): void {
  git("add", "-A");
  git("commit", "-q", "-m", message);
}

function lintStaged(): { status: number | null; output: string } {
  const run = spawnSync(path.join(bin, "lint-staged"), ["--verbose"], {
    cwd: scratch,
    encoding: "utf-8",
    timeout: 90_000,
    env: env(),
  });
  return { status: run.status, output: `${run.stdout}\n${run.stderr}` };
}

beforeEach(() => {
  scratch = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lint-staged-")));
  const { packageManager, scripts } = JSON.parse(
    fs.readFileSync(path.join(repo, "package.json"), "utf-8"),
  ) as { packageManager: string; scripts: Record<string, string> };
  // Without the repo's `packageManager`, a Corepack `pnpm` shim picks its own default version and
  // tries to download it, which test workers refuse.
  write(
    "package.json",
    `${JSON.stringify({ name: "c", private: true, packageManager, scripts: { "bkit:lint:file": scripts["bkit:lint:file"] } })}\n`,
  );
  for (const rel of [".lintstagedrc.json", ".oxlintrc.json", ".prettierrc.json"]) {
    fs.copyFileSync(path.join(repo, rel), path.join(scratch, rel));
  }
  // The repo's tsconfig names type packages that need node_modules.
  write(
    "tsconfig.test.json",
    `${JSON.stringify({ compilerOptions: { noEmit: true }, include: [".bkit/core/engine/**/*.ts"] })}\n`,
  );
  git("init", "-q");
  git("config", "user.name", "t");
  git("config", "user.email", "t@example.com");
  git("config", "commit.gpgsign", "false");
  commitAll("init");
});

afterEach(() => {
  fs.rmSync(scratch, { recursive: true, force: true });
});

describe("the commit checks of this repo's lint-staged config", () => {
  it("refuses a staged engine file with a lint error", { timeout: localLimit(120_000) }, () => {
    const rel = ".bkit/core/engine/lint-error.test.ts";
    write(rel, LINT_ERROR_TEST);
    git("add", rel);

    const run = lintStaged();

    expect(run.status, run.output).not.toBe(0);
    expect(run.output).toContain("expect-expect");
    expect(run.output).toContain("lint-error.test.ts");
    expect(fs.existsSync(path.join(scratch, "node_modules"))).toBe(false);
  });

  it(
    "refuses a badly formatted hook source and leaves it unchanged",
    { timeout: localLimit(120_000) },
    () => {
      const rel = ".bkit/core/hooks/badly-formatted.js";
      const bytes = "const   a  =   { b:1,\n c:2 }\n";
      write(rel, bytes);
      git("add", rel);

      const run = lintStaged();

      expect(read(rel), run.output).toBe(bytes);
      expect(git("show", `:${rel}`)).toBe(bytes);
      expect(run.status, run.output).not.toBe(0);
      expect(run.output).toContain("badly-formatted.js");
    },
  );

  it("ignores a lint error in an unstaged file", { timeout: localLimit(120_000) }, () => {
    const unstaged = ".bkit/core/engine/unstaged.test.ts";
    const staged = ".bkit/core/engine/staged.test.ts";
    write(unstaged, CLEAN_TEST);
    commitAll("a clean engine test");
    write(unstaged, LINT_ERROR_TEST);
    write(staged, CLEAN_TEST);
    git("add", staged);

    const run = lintStaged();

    expect(run.status, run.output).toBe(0);
    // The lint command ran, and its file list holds the staged file only.
    expect(run.output).toMatch(/bkit:lint:file[\s\S]*oxlint .*\/staged\.test\.ts/);
    expect(run.output).not.toContain("unstaged.test.ts");
    expect(read(unstaged)).toBe(LINT_ERROR_TEST);
  });
});
