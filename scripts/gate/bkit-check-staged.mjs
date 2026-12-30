#!/usr/bin/env node
// Checks the staged engine and hook sources in a private copy of the index, never in the working
// tree: lints `.bkit/core/engine/**/*.ts` with `pnpm bkit:lint:file` and runs `prettier --check`
// on the hook sources. Exports them into `tmp/check-staged-*` with the files they import and the
// tool configs, so module and type packages resolve from the repo's `node_modules` above it.
// Git commands inherit `GIT_INDEX_FILE`, so `git commit -- <path>` checks that commit's content.
// Writes neither the index nor a checked-out file, and exits 0 only when every check passed.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";

const ENGINE = ":(glob).bkit/core/engine/**/*.ts";
const HOOKS = [
  ":(glob).bkit/core/hooks/*.js",
  ":(glob).bkit/core/.opencode/plugin/*.js",
  ":(glob).bkit/core/.agents/plugins/bkit/hooks/*.cjs",
];
/** What the copy holds: the checked sources, what they import and every root file. */
const EXPORTED = [".bkit/core", "scripts", "tests", ":(glob)*"];

function git(cwd, args, options = {}) {
  // `git --literal-pathspecs commit` hands this to the hook, and it turns `:(glob)` literal.
  const env = { ...process.env };
  delete env.GIT_LITERAL_PATHSPECS;
  const result = spawnSync("git", args, {
    cwd,
    env,
    encoding: "utf-8",
    maxBuffer: 256 * 1024 * 1024,
    ...options,
  });
  if (result.status !== 0) {
    throw new Error(`[bkit] git ${args[0]}: ${result.error?.message ?? result.stderr}`);
  }
  return result.stdout;
}

/** The staged paths under `pathspecs`, deletions excluded. */
function staged(repo, pathspecs) {
  const args = ["diff", "--cached", "--name-only", "--no-renames", "--diff-filter=d", "-z"];
  return git(repo, [...args, "--", ...pathspecs])
    .split("\0")
    .filter(Boolean);
}

/** True when the tool ran in `cwd` and exited 0. */
function passes(cwd, command, args) {
  const result = spawnSync(command, args, { cwd, stdio: "inherit" });
  if (result.error) console.error(`[bkit] ${command} could not run: ${result.error.message}`);
  return result.status === 0;
}

function run() {
  const repo = git(process.cwd(), ["rev-parse", "--show-toplevel"]).trim();
  const engine = staged(repo, [ENGINE]);
  const hooks = staged(repo, HOOKS);
  if (engine.length === 0 && hooks.length === 0) return 0;

  const tmpRoot = path.join(repo, "tmp");
  fs.mkdirSync(tmpRoot, { recursive: true });
  const copy = fs.mkdtempSync(path.join(tmpRoot, "check-staged-"));
  try {
    const input = git(repo, ["ls-files", "-z", "--", ...EXPORTED]);
    git(repo, ["checkout-index", "-z", "--stdin", `--prefix=${copy}/`], { input });

    let code = 0;
    if (engine.length > 0 && !passes(copy, "pnpm", ["bkit:lint:file", ...engine])) code = 1;
    if (hooks.length > 0 && !passes(copy, "prettier", ["--check", ...hooks])) code = 1;
    return code;
  } finally {
    fs.rmSync(copy, { recursive: true, force: true });
  }
}

try {
  process.exitCode = run();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
