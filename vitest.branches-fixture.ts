// vitest.branches-fixture.ts — the temporary repos, stubs and runners that the `bkit branches`
// tests share. Importing it also removes each test's folders after it.
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach } from "vitest";
import { gatePackage } from "./vitest.gate-fixture";
import { localLimit } from "./vitest.timeout-budget";
import { runCommand } from "./.bkit/core/engine/commands/lib";
import { serializeBkitVersion } from "./.bkit/core/engine/install/version-file";
import {
  INSTALL_RECORD,
  REGISTERS,
  branchesCommand,
} from "./.bkit/core/engine/commands/workflow/branches";

export const REPO_ROOT = __dirname;
export const GITATTRIBUTES = path.join(REPO_ROOT, ".bkit/shared/.gitattributes");

export const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

export const tmp = (name: string) => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), `bkit-branches-${name}-`)));
  dirs.push(d);
  return d;
};

export const git = (cwd: string, ...args: string[]) => {
  const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
    cwd,
    encoding: "utf-8",
  });
  return { ok: r.status === 0, out: (r.stdout ?? "").trim(), err: r.stderr ?? "" };
};
export const sha = (cwd: string, rev = "HEAD") => git(cwd, "rev-parse", rev).out;
export const read = (cwd: string, rel: string) => fs.readFileSync(path.join(cwd, rel), "utf-8");
export const write = (cwd: string, rel: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
  fs.writeFileSync(path.join(cwd, rel), body);
};

/** Run with extra env (PATH prepends, other keys set) for the spawned tools. */
export async function run(cwd: string, argv: string[], env: Record<string, string> = {}) {
  const saved = { ...process.env };
  for (const [k, v] of Object.entries(env)) process.env[k] = v;
  const out: string[] = [];
  const err: string[] = [];
  try {
    const code = await runCommand(["branches", ...argv, "--json"], [branchesCommand], {
      classicVerbs: new Set(),
      cwd,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    });
    return {
      code,
      json: out.length ? (JSON.parse(out.join("")) as Record<string, unknown>) : undefined,
      err: err.join(""),
    };
  } finally {
    // Restore in place, never `process.env = saved`: from Node 24.23 a spawn with no `env`
    // reads the real environment, which a replaced `process.env` object no longer reaches.
    for (const k of Object.keys(process.env)) if (!Object.hasOwn(saved, k)) delete process.env[k];
    Object.assign(process.env, saved);
  }
}

/** A directory of fake executables, `name` → shell body. */
export function stubBin(scripts: Record<string, string>): string {
  const bin = tmp("bin");
  for (const [name, body] of Object.entries(scripts)) {
    fs.writeFileSync(path.join(bin, name), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
  }
  return bin;
}
export const withBin = (bin: string) => `${bin}${path.delimiter}${process.env.PATH ?? ""}`;
// Each case drives several real git processes; a busy machine needs more than the 5s default.
export const GIT_TIMEOUT = localLimit(60_000);
export const REAL_GIT = spawnSync("sh", ["-c", "command -v git"], {
  encoding: "utf-8",
}).stdout.trim();

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

/** A repo on `main` with a base commit (the rebase-resolve fixture). */
export function makeRepo(name: string): string {
  const dir = tmp(name);
  git(dir, "init", "-q", "-b", "main");
  git(dir, "config", "user.email", "t@t");
  git(dir, "config", "user.name", "t");
  write(dir, "docs/knowledge.jsonl", '{"key":"A","ts":1}\n');
  write(dir, "src.txt", "code v0\n");
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", "base");
  return dir;
}

/** Diverge main and feat; leave feat checked out (rebase NOT started). */
export function divergeOnly(
  dir: string,
  feat: Record<string, string>,
  main: Record<string, string>,
) {
  git(dir, "checkout", "-q", "-b", "feat");
  for (const [f, body] of Object.entries(feat)) {
    fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
    fs.appendFileSync(path.join(dir, f), body);
  }
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", "feat");
  git(dir, "checkout", "-q", "main");
  for (const [f, body] of Object.entries(main)) {
    fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
    fs.appendFileSync(path.join(dir, f), body);
  }
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", "main");
  git(dir, "checkout", "-q", "feat");
}

/** Diverge, then rebase feat onto main so it stops on the conflict. */
export function diverge(dir: string, feat: Record<string, string>, main: Record<string, string>) {
  divergeOnly(dir, feat, main);
  git(dir, "rebase", "main");
}

export const inRebase = (dir: string) =>
  fs.existsSync(path.join(dir, ".git/rebase-merge")) ||
  fs.existsSync(path.join(dir, ".git/rebase-apply"));

/** A bare `origin` with `dev`, and a clone of it on `dev`. */
export function withOrigin(name: string, gates = false): { origin: string; clone: string } {
  const origin = tmp(`${name}-origin`);
  git(origin, "init", "-q", "--bare", "-b", "dev");
  const seed = tmp(`${name}-seed`);
  git(seed, "init", "-q", "-b", "dev");
  write(seed, "docs/testing.md", "testing v0\n");
  write(seed, "docs/knowledge.jsonl", '{"key":"A","ts":1}\n');
  write(seed, "src.txt", "code v0\n");
  if (gates) write(seed, "package.json", JSON.stringify(gatePackage));
  git(seed, "add", "-A");
  git(seed, "commit", "-q", "-m", "base");
  git(seed, "push", "-q", origin, "dev");
  const clone = tmp(`${name}-clone`);
  git(clone, "clone", "-q", "-b", "dev", origin, ".");
  git(clone, "config", "user.email", "t@t");
  git(clone, "config", "user.name", "t");
  return { origin, clone };
}

/** Land a commit on origin's dev from a separate clone. */
export function landOnDev(origin: string, files: Record<string, string>, message = "dev change") {
  const other = tmp("other");
  git(other, "clone", "-q", "-b", "dev", origin, ".");
  for (const [f, body] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(other, f)), { recursive: true });
    fs.appendFileSync(path.join(other, f), body);
  }
  git(other, "add", "-A");
  git(other, "commit", "-q", "-m", message);
  git(other, "push", "-q", "origin", "dev");
}

export function commit(dir: string, files: Record<string, string>, message: string) {
  for (const [f, body] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
    fs.appendFileSync(path.join(dir, f), body);
  }
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", message);
}

export const REGISTER = "docs/capabilities.md";
export const REGISTER_SCRIPT = REGISTERS[REGISTER]!.script;
export const [OV_OPEN, OV_CLOSE] = REGISTERS[REGISTER]!.keep;
/** A register body: a generated line, the hand-written overrides region, a generated tail. */
export const registerBody = (generated: string, overrides = "{}") =>
  `# Capabilities\n\n${generated}\n\n${OV_OPEN}\n${overrides}\n${OV_CLOSE}\n\ntail ${generated}\n`;
/** The stand-in rebuild: stamps the register so a test sees that it ran, or fails. */
export const REBUILD_OK = `echo "rebuilt" >> ${REGISTER}\n`;
export const REBUILD_FAILS = `echo "graphify: command not found" >&2\nexit 1\n`;

/**
 * A repo on `main` with a register (and, unless `script` is null, its rebuild script),
 * then feat and main each rewriting it; feat checked out and rebased onto main, stopped
 * on the register conflict.
 */
export function divergeRegister(
  name: string,
  feat: string,
  main: string,
  script: string | null = REBUILD_OK,
): string {
  const dir = makeRepo(name);
  write(dir, REGISTER, registerBody("v0"));
  if (script !== null) write(dir, REGISTER_SCRIPT, script);
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", "register");
  git(dir, "checkout", "-q", "-b", "feat");
  write(dir, REGISTER, feat);
  git(dir, "commit", "-q", "-am", "feat register");
  git(dir, "checkout", "-q", "main");
  write(dir, REGISTER, main);
  git(dir, "commit", "-q", "-am", "main register");
  git(dir, "checkout", "-q", "feat");
  git(dir, "rebase", "main");
  return dir;
}

export const EMBED_DOC = "README.md";
export const [BLOCK_OPEN, BLOCK_CLOSE] = REGISTERS[REGISTER]!.embed.block;
/** A doc embedding the register's generated block between two hand-written paragraphs. */
export const embedBody = (block: string, intro = "intro", outro = "outro") =>
  `# Title\n\n${intro}\n\n${BLOCK_OPEN}\n${block}\n${BLOCK_CLOSE}\n\n${outro}\n`;
/** A rebuild script that embeds the register into README.md and stamps that doc. */
export const EMBED_REBUILD = `GRAPH_EMBED_DOCS="${EMBED_DOC}"\necho "rebuilt" >> ${EMBED_DOC}\n`;

/**
 * A repo on `main` with README.md embedding the register's block and `script` as the
 * register's rebuild script, then feat and main each rewriting README.md; feat checked
 * out and rebased onto main, stopped on the README.md conflict.
 */
export function divergeEmbed(
  name: string,
  feat: string,
  main: string,
  script = EMBED_REBUILD,
): string {
  const dir = makeRepo(name);
  write(dir, EMBED_DOC, embedBody("v0"));
  write(dir, REGISTER_SCRIPT, script);
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", "readme");
  git(dir, "checkout", "-q", "-b", "feat");
  write(dir, EMBED_DOC, feat);
  git(dir, "commit", "-q", "-am", "feat readme");
  git(dir, "checkout", "-q", "main");
  write(dir, EMBED_DOC, main);
  git(dir, "commit", "-q", "-am", "main readme");
  git(dir, "checkout", "-q", "feat");
  git(dir, "rebase", "main");
  return dir;
}

/** An install record with these fingerprints, as bkit's own writer lays it out. */
export const record = (hashes: Record<string, string>, pinnedVersion = "6.0.0") =>
  serializeBkitVersion({ pinnedVersion, canonicalHashes: hashes, claudeAllowDerived: [] });
export const BASE_HASHES = {
  "docs/deployments.md": "d0",
  "docs/testing.md": "t0",
  "docs/setup.md": "s0",
};

/**
 * A repo on `main` with an install record, then feat and main each rewriting it
 * (null deletes it); feat checked out and rebased onto main, stopped on the conflict.
 */
export function divergeRecord(name: string, feat: string | null, main: string): string {
  const dir = makeRepo(name);
  write(dir, INSTALL_RECORD, record(BASE_HASHES));
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", "record");
  git(dir, "checkout", "-q", "-b", "feat");
  if (feat === null) git(dir, "rm", "-q", INSTALL_RECORD);
  else write(dir, INSTALL_RECORD, feat);
  git(dir, "commit", "-q", "-am", "feat record");
  git(dir, "checkout", "-q", "main");
  write(dir, INSTALL_RECORD, main);
  git(dir, "commit", "-q", "-am", "main record");
  git(dir, "checkout", "-q", "feat");
  git(dir, "rebase", "main");
  return dir;
}

// ---------------------------------------------------------------------------
// rebase — behaviour against real git
