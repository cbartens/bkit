import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import * as prettier from "prettier";
import { afterEach, describe, expect, it, vi } from "vitest";
import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
import { localLimit } from "../../../../../vitest.timeout-budget";

import { runCommand } from "../lib";
import { LOCKFILE_REGENERATE, PACKAGE_RUNNER } from "../../shared/package-manager";
import { serializeBkitVersion } from "../../install/version-file";
import {
  EXIT_REFUSED,
  INSTALL_RECORD,
  LEDGERS,
  REGISTERS,
  branchesCommand,
  classifyConflict,
  disabledTestsIn,
  embedDocs,
  readAnchor,
  replayBuild,
  restoreBranchRows,
  stampAnchor,
} from "./branches";
import { appendRecordCommit, newRecord, writeRecord } from "./ledgers";
import { rebaseNoteFile } from "./worktrees";

useGateRunner();

// `branches land` retries without waiting, three tries in all.
vi.mock("../../shared/timeouts", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../shared/timeouts")>();
  return {
    TIMEOUTS: {
      ...actual.TIMEOUTS,
      LAND_ATTEMPTS: 3,
      LAND_BACKOFF_START_S: 0,
    },
  };
});

const REPO_ROOT = path.resolve(__dirname, "../../../../..");
const GITATTRIBUTES = path.join(REPO_ROOT, ".bkit/shared/.gitattributes");

const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

const tmp = (name: string) => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), `bkit-branches-${name}-`)));
  dirs.push(d);
  return d;
};

const git = (cwd: string, ...args: string[]) => {
  const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
    cwd,
    encoding: "utf-8",
  });
  return { ok: r.status === 0, out: (r.stdout ?? "").trim(), err: r.stderr ?? "" };
};
const sha = (cwd: string, rev = "HEAD") => git(cwd, "rev-parse", rev).out;
const read = (cwd: string, rel: string) => fs.readFileSync(path.join(cwd, rel), "utf-8");
const write = (cwd: string, rel: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
  fs.writeFileSync(path.join(cwd, rel), body);
};

/** Run with extra env (PATH prepends, other keys set) for the spawned tools. */
async function run(cwd: string, argv: string[], env: Record<string, string> = {}) {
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
function stubBin(scripts: Record<string, string>): string {
  const bin = tmp("bin");
  for (const [name, body] of Object.entries(scripts)) {
    fs.writeFileSync(path.join(bin, name), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
  }
  return bin;
}
const withBin = (bin: string) => `${bin}${path.delimiter}${process.env.PATH ?? ""}`;
// Each case drives several real git processes; a busy machine needs more than the 5s default.
const GIT_TIMEOUT = localLimit(60_000);
const REAL_GIT = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

/** A repo on `main` with a base commit (the rebase-resolve fixture). */
function makeRepo(name: string): string {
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
function divergeOnly(dir: string, feat: Record<string, string>, main: Record<string, string>) {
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
function diverge(dir: string, feat: Record<string, string>, main: Record<string, string>) {
  divergeOnly(dir, feat, main);
  git(dir, "rebase", "main");
}

const inRebase = (dir: string) =>
  fs.existsSync(path.join(dir, ".git/rebase-merge")) ||
  fs.existsSync(path.join(dir, ".git/rebase-apply"));

describe("bkit branches parse", () => {
  it("parses explicit and existing branch tokens without consuming URLs", async () => {
    const cwd = makeRepo("parse");
    git(cwd, "branch", "fix/ci");
    git(cwd, "update-ref", "refs/remotes/origin/fix/ci", sha(cwd));
    const prompt = path.join(cwd, "prompt.md");
    write(
      cwd,
      "prompt.md",
      "bkit-debug branch=fix/ci https://github.com/example/repo/actions/runs/123",
    );
    const explicit = await run(cwd, ["parse", `--prompt-file=${prompt}`]);
    expect(explicit.code).toBe(0);
    expect(explicit.json).toMatchObject({ branch: "fix/ci" });
    write(
      cwd,
      "prompt.md",
      "bkit-debug fix/ci https://github.com/example/repo/pull/4 docs/testing.md",
    );
    const token = await run(cwd, ["parse", `--prompt-file=${prompt}`]);
    expect(token.code).toBe(0);
    expect(token.json).toMatchObject({ branch: "fix/ci" });
    write(
      cwd,
      "prompt.md",
      "bkit-debug https://github.com/example/repo/actions/runs/123 docs/testing.md",
    );
    const noBranch = await run(cwd, ["parse", `--prompt-file=${prompt}`]);
    expect(noBranch.code).toBe(0);
    expect(noBranch.json).toMatchObject({ branch: null });
    git(cwd, "update-ref", "refs/remotes/origin/fix/remote", sha(cwd));
    write(cwd, "prompt.md", "bkit-debug fix/remote");
    const remoteOnly = await run(cwd, ["parse", `--prompt-file=${prompt}`]);
    expect(remoteOnly.code).toBe(0);
    expect(remoteOnly.json).toMatchObject({ branch: "fix/remote" });
  });

  it("rejects missing explicit and ambiguous existing branch selections", async () => {
    const cwd = makeRepo("parse-refusals");
    git(cwd, "branch", "fix/one");
    git(cwd, "branch", "fix/two");
    const prompt = path.join(cwd, "prompt.md");
    write(cwd, "prompt.md", "bkit-debug branch=fix/missing");
    expect((await run(cwd, ["parse", `--prompt-file=${prompt}`])).code).toBe(3);
    write(cwd, "prompt.md", "bkit-debug fix/one fix/two");
    expect((await run(cwd, ["parse", `--prompt-file=${prompt}`])).code).toBe(8);
    write(cwd, "prompt.md", "bkit-debug branch=fix/one branch=fix/two");
    expect((await run(cwd, ["parse", `--prompt-file=${prompt}`])).code).toBe(8);
    expect(git(cwd, "branch", "--show-current").out).toBe("main");
  });
});

/** A bare `origin` with `dev`, and a clone of it on `dev`. */
function withOrigin(name: string, gates = false): { origin: string; clone: string } {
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
function landOnDev(origin: string, files: Record<string, string>, message = "dev change") {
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

function commit(dir: string, files: Record<string, string>, message: string) {
  for (const [f, body] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
    fs.appendFileSync(path.join(dir, f), body);
  }
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", message);
}

/** The paths a .gitattributes file marks merge=union (comment lines skipped). */
function mergeUnionPaths(gitattributes: string): string[] {
  return gitattributes
    .split("\n")
    .filter((l) => !l.trim().startsWith("#") && /\bmerge=union\b/.test(l))
    .map((l) => l.trim().split(/\s+/)[0]!);
}

// ---------------------------------------------------------------------------
// rebase — classification
// ---------------------------------------------------------------------------

describe("branches rebase: classification", () => {
  it("ledger list does not drift from .gitattributes merge=union", () => {
    const union = mergeUnionPaths(fs.readFileSync(GITATTRIBUTES, "utf-8"));
    for (const p of union) expect(LEDGERS, `${p} carries merge=union`).toContain(p);
    // The one extra: friction ships unlisted but is resolved at rebase time.
    expect(LEDGERS.filter((l) => !union.includes(l))).toEqual([".bkit/friction.jsonl"]);
  });

  it.each([
    "docs/knowledge.jsonl",
    "docs/decisions.jsonl",
    "docs/deferrals.jsonl",
    "docs/failures.jsonl",
    ".bkit/issues.jsonl",
    "docs/roadmap.md",
    ".bkit/stats.jsonl",
    ".bkit/friction.jsonl",
    "docs/plans/202608/logs/234-x/status.jsonl",
  ])("classifies %s as an auto-resolvable ledger", (p) => {
    expect(classifyConflict(p)).toBe("ledger");
  });

  it("classifies every lockfile with a regenerate command as the lockfile shape", () => {
    const names = Object.keys(LOCKFILE_REGENERATE);
    expect(names.length).toBeGreaterThan(1);
    for (const name of names) expect(classifyConflict(name), name).toBe("lockfile");
  });

  it.each([
    "src.txt",
    "package.json",
    ".bkit/config.json",
    "docs/testing.md",
    "docs/plans/202608/234-plan.md",
    // A consumer's own .jsonl is not append-only by assumption.
    "apps/web/data.jsonl",
    "docs/plans/202608/logs/234-x/other.jsonl",
    // A lockfile below the root: the regenerate runs at the root, so refuse.
    "packages/a/Cargo.lock",
  ])("refuses %s", (p) => {
    expect(classifyConflict(p)).toBe("refuse");
  });

  it("classifies only the feature's own plan files as the plan-log shape", () => {
    const fid = "994-x";
    const none = new Map<string, string>();
    const own = `docs/plans/202611/logs/${fid}`;
    expect(classifyConflict(`${own}/plan-v2-reviewed.md`, none, fid)).toBe("planlog");
    expect(classifyConflict(`${own}/deep/er/notes.md`, none, fid)).toBe("planlog");
    expect(classifyConflict(`docs/plans/202611/${fid}-plan.md`, none, fid)).toBe("planlog");
    // The ledger check still wins inside the feature's own folder.
    expect(classifyConflict(`${own}/status.jsonl`, none, fid)).toBe("ledger");
    // Another feature, a prefix-sharing id, a sibling doc: no plan-log shape.
    expect(classifyConflict("docs/plans/202611/logs/995-y/plan-v2-reviewed.md", none, fid)).toBe(
      "refuse",
    );
    expect(classifyConflict(`docs/plans/202611/logs/${fid}-more/plan.md`, none, fid)).toBe(
      "refuse",
    );
    expect(classifyConflict(`docs/plans/202611/${fid}-more-plan.md`, none, fid)).toBe("refuse");
    expect(classifyConflict(`docs/plans/202611/${fid}-design.md`, none, fid)).toBe("refuse");
    // Without a feature id, nothing is a plan log.
    expect(classifyConflict(`${own}/plan-v2-reviewed.md`)).toBe("refuse");
    expect(classifyConflict(`${own}/plan-v2-reviewed.md`, none)).toBe("refuse");
    expect(classifyConflict(`docs/plans/202611/${fid}-plan.md`)).toBe("refuse");
  });

  it("matches ledger globs as whole paths: `**` spans any depth, `.` is literal, no prefix match", () => {
    expect(classifyConflict("docs/plans/a/b/c/status.jsonl")).toBe("ledger");
    expect(classifyConflict("docs/plans/status.jsonl")).toBe("refuse");
    expect(classifyConflict("docs/knowledgexjsonl")).toBe("refuse");
    expect(classifyConflict("xdocs/knowledge.jsonl")).toBe("refuse");
  });

  it.each([
    "pnpm-lock.yaml",
    "package-lock.json",
    "yarn.lock",
    "bun.lock",
    "Cargo.lock",
    "go.sum",
    "uv.lock",
  ])("classifies %s (every manager bkit recognises) as the lockfile shape", (p) => {
    expect(classifyConflict(p)).toBe("lockfile");
  });

  it("classifies every generated register as the register shape, and only at its exact path", () => {
    for (const p of Object.keys(REGISTERS)) expect(classifyConflict(p), p).toBe("register");
    expect(classifyConflict("docs/capabilities.md")).toBe("register");
    expect(classifyConflict("apps/web/docs/capabilities.md")).toBe("refuse");
  });

  it("classifies a doc as embedding a register only when the repo's script lists it", () => {
    const embeds = new Map([["README.md", "docs/capabilities.md"]]);
    expect(classifyConflict("README.md", embeds)).toBe("embed");
    expect(classifyConflict("README.md")).toBe("refuse");
    expect(classifyConflict("docs/README.md", embeds)).toBe("refuse");
  });

  it("classifies the install record, and only at its exact path", () => {
    expect(classifyConflict(INSTALL_RECORD)).toBe("record");
    expect(classifyConflict("apps/web/.bkit/version")).toBe("refuse");
  });

  it("reads the embedded docs from the script's assignment, and none when it is empty or absent", () => {
    const dir = makeRepo("embed-docs");
    expect(embedDocs(dir)).toEqual(new Map());
    write(dir, REGISTER_SCRIPT, `GRAPH_EMBED_DOCS=""\n`);
    expect(embedDocs(dir)).toEqual(new Map());
    write(dir, REGISTER_SCRIPT, `GRAPH_EMBED_DOCS="README.md docs/intro.md"\n`);
    expect(embedDocs(dir)).toEqual(
      new Map([
        ["README.md", REGISTER],
        ["docs/intro.md", REGISTER],
      ]),
    );
  });
});

// ---------------------------------------------------------------------------
// Generated-register fixtures
// ---------------------------------------------------------------------------

const REGISTER = "docs/capabilities.md";
const REGISTER_SCRIPT = REGISTERS[REGISTER]!.script;
const [OV_OPEN, OV_CLOSE] = REGISTERS[REGISTER]!.keep;
/** A register body: a generated line, the hand-written overrides region, a generated tail. */
const registerBody = (generated: string, overrides = "{}") =>
  `# Capabilities\n\n${generated}\n\n${OV_OPEN}\n${overrides}\n${OV_CLOSE}\n\ntail ${generated}\n`;
/** The stand-in rebuild: stamps the register so a test sees that it ran, or fails. */
const REBUILD_OK = `echo "rebuilt" >> ${REGISTER}\n`;
const REBUILD_FAILS = `echo "graphify: command not found" >&2\nexit 1\n`;

/**
 * A repo on `main` with a register (and, unless `script` is null, its rebuild script),
 * then feat and main each rewriting it; feat checked out and rebased onto main, stopped
 * on the register conflict.
 */
function divergeRegister(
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

const EMBED_DOC = "README.md";
const [BLOCK_OPEN, BLOCK_CLOSE] = REGISTERS[REGISTER]!.embed.block;
/** A doc embedding the register's generated block between two hand-written paragraphs. */
const embedBody = (block: string, intro = "intro", outro = "outro") =>
  `# Title\n\n${intro}\n\n${BLOCK_OPEN}\n${block}\n${BLOCK_CLOSE}\n\n${outro}\n`;
/** A rebuild script that embeds the register into README.md and stamps that doc. */
const EMBED_REBUILD = `GRAPH_EMBED_DOCS="${EMBED_DOC}"\necho "rebuilt" >> ${EMBED_DOC}\n`;

/**
 * A repo on `main` with README.md embedding the register's block and `script` as the
 * register's rebuild script, then feat and main each rewriting README.md; feat checked
 * out and rebased onto main, stopped on the README.md conflict.
 */
function divergeEmbed(name: string, feat: string, main: string, script = EMBED_REBUILD): string {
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
const record = (hashes: Record<string, string>, pinnedVersion = "6.0.0") =>
  serializeBkitVersion({ pinnedVersion, canonicalHashes: hashes, claudeAllowDerived: [] });
const BASE_HASHES = { "docs/deployments.md": "d0", "docs/testing.md": "t0", "docs/setup.md": "s0" };

/**
 * A repo on `main` with an install record, then feat and main each rewriting it
 * (null deletes it); feat checked out and rebased onto main, stopped on the conflict.
 */
function divergeRecord(name: string, feat: string | null, main: string): string {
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
// ---------------------------------------------------------------------------

describe("branches rebase: behaviour", { timeout: GIT_TIMEOUT }, () => {
  it("resolves a ledger conflict and completes the rebase, with no .gitattributes", async () => {
    const dir = makeRepo("ledger");
    diverge(
      dir,
      { "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' },
      { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' },
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "resolved",
      resolved: [{ path: "docs/knowledge.jsonl", how: "union" }],
      refused: null,
    });
    const rows = read(dir, "docs/knowledge.jsonl").split("\n").filter(Boolean);
    expect(rows).toHaveLength(3);
    for (const row of rows) expect(() => JSON.parse(row)).not.toThrow();
    expect(git(dir, "status", "--porcelain").out).toBe("");
    expect(inRebase(dir)).toBe(false);
    expect(r.err).toContain("RESOLVED docs/knowledge.jsonl — union (append-only ledger)");
    expect(r.err).toContain("COMPLETE");
  });

  it("--file records the completed rebase as an engine-action row, from the old tip to the new", async () => {
    const dir = makeRepo("ledger-record");
    git(dir, "checkout", "-q", "-b", "feat");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' }, "feat");
    const before = sha(dir);
    git(dir, "checkout", "-q", "main");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' }, "main");
    git(dir, "checkout", "-q", "feat");
    git(dir, "rebase", "main");
    const status = path.join(tmp("status"), "status.jsonl");
    const r = await run(dir, ["rebase", `--file=${status}`]);
    expect(r.code).toBe(0);
    const rows = read(path.dirname(status), "status.jsonl")
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(rows).toMatchObject([
      { type: "engine-action", action: "rebase", key: `rebase/${before}`, ref: sha(dir) },
    ]);
  });

  it("writes the note worktrees setup held during the pause ahead of its own lines, then drops it", async () => {
    const dir = makeRepo("held-note");
    diverge(dir, { "src.txt": "feat\n" }, { "src.txt": "main\n" });
    const note = rebaseNoteFile(dir)!;
    fs.writeFileSync(note, "[bkit-worktrees] rebase onto main stopped\n");
    const r = await run(dir, ["rebase", "--log-file=logs/rebase-resolve-log.md"]);
    expect(r.code).toBe(3);
    const log = read(dir, "logs/rebase-resolve-log.md");
    expect(
      log.startsWith("[bkit-worktrees] rebase onto main stopped\n[bkit-rebase] REFUSE src.txt"),
    ).toBe(true);
    expect(fs.existsSync(note)).toBe(false);
  });

  it("a refused --continue carries git's own reason", async () => {
    const dir = makeRepo("continue-refused");
    diverge(
      dir,
      { "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' },
      { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' },
    );
    // A tracked file edited during the pause: git will not continue past it.
    fs.appendFileSync(path.join(dir, "src.txt"), "edited mid-rebase\n");
    const r = await run(dir, ["rebase", "--log-file=logs/rebase-resolve-log.md"]);
    expect(r.code).toBe(3);
    expect(r.json?.reason).toMatch(/^git rebase --continue failed with no unmerged paths: .+/);
    expect(read(dir, "logs/rebase-resolve-log.md")).toContain(
      "REFUSE — git rebase --continue failed with no unmerged paths: ",
    );
  });

  it("--file records nothing for a refused rebase", async () => {
    const dir = makeRepo("code-record");
    diverge(dir, { "src.txt": "feat\n" }, { "src.txt": "main\n" });
    const status = path.join(tmp("status"), "status.jsonl");
    expect((await run(dir, ["rebase", `--file=${status}`])).code).toBe(3);
    expect(fs.existsSync(status)).toBe(false);
  });

  it("refuses a code conflict and aborts the rebase on the spot", async () => {
    const dir = makeRepo("code");
    diverge(dir, { "src.txt": "feat\n" }, { "src.txt": "main\n" });
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ outcome: "refused", refused: "src.txt", aborted: true });
    expect(r.err).toContain("REFUSE src.txt");
    expect(r.err).toContain("ABORTED");
    expect(inRebase(dir)).toBe(false);
    expect(git(dir, "status", "--porcelain").out).toBe("");
    expect(git(dir, "branch", "--show-current").out).toBe("feat");
    expect(read(dir, "src.txt")).toBe("code v0\nfeat\n");
  });

  it("a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log", async () => {
    const dir = makeRepo("abort-fails");
    diverge(dir, { "src.txt": "feat\n" }, { "src.txt": "main\n" });
    const bin = stubBin({
      git: `case "$*" in *"rebase --abort"*) echo "fatal: abort blocked" >&2; exit 1 ;; esac\nexec "${REAL_GIT}" "$@"`,
    });
    const r = await run(
      dir,
      ["rebase", "--sentinel=logs/.rebase-failed", "--log-file=logs/rebase-resolve-log.md"],
      { PATH: withBin(bin) },
    );
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ outcome: "refused", refused: "src.txt", aborted: false });
    expect(r.err).toContain("ABORT FAILED");
    expect(read(dir, "logs/rebase-resolve-log.md")).toContain(
      "[bkit-rebase] ABORT FAILED — git rebase --abort: fatal: abort blocked",
    );
    expect(read(dir, "logs/.rebase-failed")).toBe("");
    // Nothing aborted it, so the rebase is still in progress for a human.
    expect(inRebase(dir)).toBe(true);
  });

  it("refuses a mixed set without mutating the resolvable ledger in it", async () => {
    const dir = makeRepo("mixed");
    diverge(
      dir,
      { "src.txt": "feat\n", "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' },
      { "src.txt": "main\n", "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' },
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ refused: "src.txt", resolved: [], aborted: true });
    expect(read(dir, "docs/knowledge.jsonl")).toBe('{"key":"A","ts":1}\n{"key":"B","ts":2}\n');
  });

  it("produces byte-identical output to merge=union", async () => {
    const divergeKnowledge = (dir: string) =>
      diverge(
        dir,
        { "docs/knowledge.jsonl": '{"key":"B","ts":5}\n{"key":"B2","ts":6}\n' },
        { "docs/knowledge.jsonl": '{"key":"C","ts":7}\n' },
      );
    // The native git merge driver: .gitattributes names merge=union and git resolves it.
    const attrDir = makeRepo("attr");
    write(attrDir, ".gitattributes", "docs/knowledge.jsonl merge=union\n");
    git(attrDir, "add", "-A");
    git(attrDir, "commit", "-q", "-m", "attr");
    divergeKnowledge(attrDir);
    // bkit's own resolver: no .gitattributes, `bkit branches rebase` resolves the ledger.
    const cmdDir = makeRepo("cmd");
    divergeKnowledge(cmdDir);
    expect((await run(cmdDir, ["rebase"])).code).toBe(0);
    expect(read(cmdDir, "docs/knowledge.jsonl")).toBe(read(attrDir, "docs/knowledge.jsonl"));
  });

  it("restores a trailing newline so the next append starts on its own line", async () => {
    const dir = makeRepo("noeol");
    diverge(
      dir,
      { "docs/knowledge.jsonl": '{"key":"B","ts":2}' },
      { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' },
    );
    expect((await run(dir, ["rebase"])).code).toBe(0);
    const body = read(dir, "docs/knowledge.jsonl");
    expect(body.endsWith("\n")).toBe(true);
    for (const row of body.split("\n").filter(Boolean)) expect(() => JSON.parse(row)).not.toThrow();
  });

  it("skips a commit the resolution emptied instead of stalling the rebase", async () => {
    const dir = makeRepo("empty");
    diverge(
      dir,
      { "docs/knowledge.jsonl": '{"key":"SAME","ts":2}\n' },
      { "docs/knowledge.jsonl": '{"key":"SAME","ts":2}\n{"key":"D","ts":4}\n' },
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ outcome: "resolved", skippedCommits: 1 });
    expect(r.err).toContain("SKIPPED");
    expect(
      read(dir, "docs/knowledge.jsonl")
        .split("\n")
        .filter((l) => l.includes("SAME")),
    ).toHaveLength(1);
  });

  it("keeps going when the skip lands on a next commit that conflicts again", async () => {
    // Deviation from the shell, which refused here: `git rebase --skip` exits
    // non-zero when the commit after the skipped one conflicts, which is just
    // the next round, not a stuck rebase.
    const dir = makeRepo("skip-then-conflict");
    git(dir, "checkout", "-q", "-b", "feat");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"SAME","ts":2}\n' }, "feat 1");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"B","ts":5}\n' }, "feat 2");
    git(dir, "checkout", "-q", "main");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"SAME","ts":2}\n{"key":"D","ts":4}\n' }, "main");
    git(dir, "checkout", "-q", "feat");
    git(dir, "rebase", "main");
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ outcome: "resolved", skippedCommits: 1 });
    expect(inRebase(dir)).toBe(false);
    const rows = read(dir, "docs/knowledge.jsonl").split("\n").filter(Boolean);
    expect(rows.map((l) => (JSON.parse(l) as { key: string }).key).sort()).toEqual([
      "A",
      "B",
      "D",
      "SAME",
    ]);
  });

  it("refuses a union that leaves a line which is not JSON", async () => {
    const dir = makeRepo("torn");
    diverge(
      dir,
      { "docs/knowledge.jsonl": "not json\n" },
      { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' },
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ refused: "docs/knowledge.jsonl", reason: "resolution failed" });
    expect(inRebase(dir)).toBe(false);
  });

  it("unions docs/roadmap.md without de-duplicating its repeated lines", async () => {
    const dir = makeRepo("roadmap");
    write(dir, "docs/roadmap.md", "# Roadmap\n");
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "roadmap");
    diverge(dir, { "docs/roadmap.md": "## A\n## A\n" }, { "docs/roadmap.md": "## B\n" });
    expect((await run(dir, ["rebase"])).code).toBe(0);
    const body = read(dir, "docs/roadmap.md");
    expect(body.split("\n").filter((l) => l === "## A")).toHaveLength(2);
    expect(body).toContain("## B");
  });

  it("resolves a lockfile from the rebase target's copy, then regenerates it", async () => {
    // Deviation from the shell, whose `--theirs` took the feature branch's copy:
    // during a rebase `--theirs` is the commit being replayed.
    const lockfile = "uv.lock";
    const tool = LOCKFILE_REGENERATE[lockfile]![0]!;
    const bin = stubBin({ [tool]: `echo "# regenerated" >> ${lockfile}` });
    const dir = makeRepo("lockfile");
    write(dir, lockfile, "lock v0\n");
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "lock");
    diverge(dir, { [lockfile]: "feat pin\n" }, { [lockfile]: "dev pin\n" });
    const r = await run(dir, ["rebase"], { PATH: withBin(bin) });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ resolved: [{ path: lockfile, how: "lockfile" }] });
    expect(read(dir, lockfile)).toBe("lock v0\ndev pin\n# regenerated\n");
  });

  it("refuses a lockfile whose regenerate command fails", async () => {
    const lockfile = "uv.lock";
    const bin = stubBin({ [LOCKFILE_REGENERATE[lockfile]![0]!]: "exit 1" });
    const dir = makeRepo("lockfail");
    write(dir, lockfile, "lock v0\n");
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "lock");
    diverge(dir, { [lockfile]: "feat\n" }, { [lockfile]: "dev\n" });
    const r = await run(dir, ["rebase"], { PATH: withBin(bin) });
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ refused: lockfile, reason: "resolution failed" });
  });

  it("settles a generated register on the rebase target's copy, then rebuilds and commits it", async () => {
    const dir = divergeRegister("register", registerBody("feat"), registerBody("main"));
    const featTip = sha(dir, "feat@{1}");
    const r = await run(dir, ["rebase", "--log-file=logs/rebase-resolve-log.md"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "resolved",
      resolved: [{ path: REGISTER, how: "register" }],
      rebuilt: true,
    });
    expect(read(dir, REGISTER)).toBe(`${registerBody("main")}rebuilt\n`);
    expect(git(dir, "log", "-1", "--format=%s").out).toBe(
      `chore(feat): rebuild ${REGISTER} after the rebase`,
    );
    expect(git(dir, "status", "--porcelain", "--", REGISTER).out).toBe("");
    expect(sha(dir)).not.toBe(featTip);
    expect(read(dir, "logs/rebase-resolve-log.md")).toContain(`[bkit-rebase] REBUILT ${REGISTER}`);
  });

  it("carries the branch's edit to the hand-written region onto the target's copy", async () => {
    const dir = divergeRegister(
      "register-overrides",
      registerBody("feat", '{"hide_nodes": ["x"]}'),
      registerBody("main"),
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(read(dir, REGISTER)).toBe(`${registerBody("main", '{"hide_nodes": ["x"]}')}rebuilt\n`);
  });

  it("keeps the target's edit to the hand-written region when the branch left it alone", async () => {
    const dir = divergeRegister(
      "register-dev-overrides",
      registerBody("feat"),
      registerBody("main", '{"hide_nodes": ["y"]}'),
    );
    expect((await run(dir, ["rebase"])).code).toBe(0);
    expect(read(dir, REGISTER)).toBe(`${registerBody("main", '{"hide_nodes": ["y"]}')}rebuilt\n`);
  });

  it("refuses and aborts when both sides changed the hand-written region", async () => {
    const dir = divergeRegister(
      "register-both-overrides",
      registerBody("feat", '{"hide_nodes": ["x"]}'),
      registerBody("main", '{"hide_nodes": ["y"]}'),
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({
      outcome: "refused",
      refused: REGISTER,
      reason: "both sides changed the hand-written region",
      aborted: true,
      rebuilt: null,
    });
    expect(inRebase(dir)).toBe(false);
  });

  it("keeps the target's copy unrebuilt when the repo has no rebuild script", async () => {
    const dir = divergeRegister(
      "register-noscript",
      registerBody("feat"),
      registerBody("main"),
      null,
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      resolved: [{ path: REGISTER, how: "register" }],
      rebuilt: null,
    });
    expect(read(dir, REGISTER)).toBe(registerBody("main"));
    expect(r.err).toContain(`NOT REBUILT ${REGISTER} — ${REGISTER_SCRIPT} is absent`);
  });

  it("completes the rebase when the rebuild fails, keeping the target's copy and logging why", async () => {
    const dir = divergeRegister(
      "register-rebuild-fails",
      registerBody("feat"),
      registerBody("main"),
      REBUILD_FAILS,
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ outcome: "resolved", rebuilt: false });
    expect(inRebase(dir)).toBe(false);
    expect(read(dir, REGISTER)).toBe(registerBody("main"));
    expect(git(dir, "status", "--porcelain", "--", REGISTER).out).toBe("");
    expect(r.err).toContain("graphify: command not found");
    expect(r.err).toContain(`NOT REBUILT ${REGISTER} — it keeps dev's copy`);
  });

  it("settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds", async () => {
    const dir = divergeEmbed(
      "embed",
      embedBody("feat", "feat intro"),
      embedBody("main", "intro", "main outro"),
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "resolved",
      resolved: [{ path: EMBED_DOC, how: "embed" }],
      rebuilt: true,
    });
    expect(read(dir, EMBED_DOC)).toBe(`${embedBody("main", "feat intro", "main outro")}rebuilt\n`);
    expect(git(dir, "log", "-1", "--format=%s").out).toBe(
      `chore(feat): rebuild ${REGISTER} after the rebase`,
    );
    expect(git(dir, "status", "--porcelain").out).toBe("");
  });

  it("refuses and aborts when the doc also conflicts outside the generated block", async () => {
    const dir = divergeEmbed(
      "embed-outside",
      embedBody("feat", "feat intro"),
      embedBody("main", "main intro"),
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({
      outcome: "refused",
      refused: EMBED_DOC,
      reason: "it conflicts outside the generated block",
      aborted: true,
    });
    expect(inRebase(dir)).toBe(false);
  });

  it("merges the install record entry by entry, taking the target's value where both sides changed one", async () => {
    const dir = divergeRecord(
      "record",
      record({
        "docs/deployments.md": "d-feat",
        "docs/testing.md": "t-feat",
        "docs/setup.md": "s0",
        "docs/new.md": "n",
      }),
      record({ "docs/deployments.md": "d0", "docs/testing.md": "t-main" }, "6.0.1"),
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "resolved",
      resolved: [{ path: INSTALL_RECORD, how: "record" }],
      rebuilt: null,
    });
    // deployments: feat only. testing: both, so main's. setup: main removed it. new: feat added it.
    expect(read(dir, INSTALL_RECORD)).toBe(
      record(
        { "docs/deployments.md": "d-feat", "docs/testing.md": "t-main", "docs/new.md": "n" },
        "6.0.1",
      ),
    );
    expect(git(dir, "status", "--porcelain").out).toBe("");
    expect(inRebase(dir)).toBe(false);
  });

  it("refuses and aborts when a side deleted the install record", async () => {
    const dir = divergeRecord(
      "record-deleted",
      null,
      record({ ...BASE_HASHES, "docs/testing.md": "t-main" }),
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({
      outcome: "refused",
      refused: INSTALL_RECORD,
      reason: "one side deleted the install record",
      aborted: true,
    });
    expect(inRebase(dir)).toBe(false);
  });

  it("refuses a conflicted doc the repo's script does not list", async () => {
    const dir = divergeEmbed(
      "embed-unlisted",
      embedBody("feat"),
      embedBody("main"),
      `GRAPH_EMBED_DOCS=""\n`,
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ outcome: "refused", refused: EMBED_DOC, aborted: true });
    expect(r.json?.reason).toMatch(/^not an append-only ledger/);
  });

  it("--sentinel and --log-file record a refusal and survive the abort", async () => {
    const dir = makeRepo("sentinel-write");
    diverge(dir, { "src.txt": "feat\n" }, { "src.txt": "main\n" });
    write(dir, "logs/.rebase-failed", "stale");
    const r = await run(dir, [
      "rebase",
      "--sentinel=logs/.rebase-failed",
      "--log-file=logs/rebase-resolve-log.md",
    ]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ outcome: "refused", sentinel: "logs/.rebase-failed" });
    expect(inRebase(dir)).toBe(false);
    expect(read(dir, "logs/.rebase-failed")).toBe("");
    expect(read(dir, "logs/rebase-resolve-log.md")).toMatch(/^\[bkit-rebase\] REFUSE src\.txt/);
    expect(read(dir, "logs/rebase-resolve-log.md")).toContain("[bkit-rebase] ABORTED");
  });

  it("removes a stale sentinel when the rebase succeeds", async () => {
    const dir = makeRepo("sentinel-clear");
    diverge(
      dir,
      { "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' },
      { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' },
    );
    write(dir, "logs/.rebase-failed", "");
    const r = await run(dir, ["rebase", "--sentinel=logs/.rebase-failed"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ sentinel: null });
    expect(fs.existsSync(path.join(dir, "logs/.rebase-failed"))).toBe(false);
  });

  it("exits 4 when no rebase is in progress", async () => {
    const dir = makeRepo("none");
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(4);
    expect(r.json).toBeUndefined();
  });

  it("resolves two ledgers conflicting in the same commit in one pass", async () => {
    const dir = makeRepo("two-ledgers");
    write(dir, ".bkit/friction.jsonl", '{"key":"F","ts":1}\n');
    write(dir, "docs/plans/202610/logs/1-x/status.jsonl", '{"key":"S","ts":1}\n');
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "ledgers");
    diverge(
      dir,
      {
        ".bkit/friction.jsonl": '{"key":"F2","ts":2}\n',
        "docs/plans/202610/logs/1-x/status.jsonl": '{"key":"S2","ts":2}\n',
      },
      {
        ".bkit/friction.jsonl": '{"key":"F3","ts":3}\n',
        "docs/plans/202610/logs/1-x/status.jsonl": '{"key":"S3","ts":3}\n',
      },
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ outcome: "resolved", skippedCommits: 0 });
    expect((r.json?.resolved as Array<{ path: string }>).map((x) => x.path).sort()).toEqual([
      ".bkit/friction.jsonl",
      "docs/plans/202610/logs/1-x/status.jsonl",
    ]);
    expect(inRebase(dir)).toBe(false);
    for (const [f, keys] of [
      [".bkit/friction.jsonl", ["F", "F2", "F3"]],
      ["docs/plans/202610/logs/1-x/status.jsonl", ["S", "S2", "S3"]],
    ] as const) {
      const got = read(dir, f)
        .split("\n")
        .filter(Boolean)
        .map((l) => (JSON.parse(l) as { key: string }).key);
      expect(got.sort(), f).toEqual([...keys]);
    }
  });

  it("resolves a conflict in each of two replayed commits across rounds", async () => {
    const dir = makeRepo("two-commits");
    git(dir, "checkout", "-q", "-b", "feat");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' }, "feat 1");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"B3","ts":4}\n' }, "feat 2");
    git(dir, "checkout", "-q", "main");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' }, "main");
    git(dir, "checkout", "-q", "feat");
    git(dir, "rebase", "main");
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ outcome: "resolved", skippedCommits: 0 });
    expect(inRebase(dir)).toBe(false);
    expect(git(dir, "log", "--format=%s", "main..HEAD").out).toBe("feat 2\nfeat 1");
    const keys = read(dir, "docs/knowledge.jsonl")
      .split("\n")
      .filter(Boolean)
      .map((l) => (JSON.parse(l) as { key: string }).key);
    expect(keys.sort()).toEqual(["A", "B", "B3", "C"]);
  });
});

// ---------------------------------------------------------------------------
// rebase — a plan-closed branch with a leftover push
// ---------------------------------------------------------------------------

describe(
  "branches rebase: plan-closed branch with a leftover push",
  { timeout: GIT_TIMEOUT },
  () => {
    const PC_FID = "994-x";
    const PC_LOG = `docs/plans/202611/logs/${PC_FID}/plan-v2-reviewed.md`;
    const PC_PLAN = `docs/plans/202611/${PC_FID}-plan.md`;
    const PC_RULE = "plan file of this feature";

    /** `branch` carries `featCommits` one by one; `main` holds the plan close's copy. Rebase stopped. */
    function planClosed(
      name: string,
      branch: string,
      featCommits: Record<string, string>[],
      main: Record<string, string>,
    ): string {
      const dir = makeRepo(name);
      git(dir, "checkout", "-q", "-b", branch);
      featCommits.forEach((files, i) => commit(dir, files, `feat ${i + 1}`));
      git(dir, "checkout", "-q", "main");
      commit(dir, main, "plan close");
      git(dir, "checkout", "-q", branch);
      git(dir, "rebase", "main");
      return dir;
    }

    it("takes the rebase target's copy of a plan log both sides added, and completes the rebase", async () => {
      const dir = planClosed("pc-add", `feat/${PC_FID}`, [{ [PC_LOG]: "branch copy\n" }], {
        [PC_LOG]: "dev copy\n",
      });
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({
        outcome: "resolved",
        resolved: [{ path: PC_LOG, how: "dev" }],
        refused: null,
      });
      expect(read(dir, PC_LOG)).toBe("dev copy\n");
      expect(inRebase(dir)).toBe(false);
      expect(r.err).toContain(`RESOLVED ${PC_LOG} — took the rebase target's copy`);
    });

    it("takes the target's copy in each round when the branch changed the plan log in a later commit", async () => {
      const dir = planClosed(
        "pc-later",
        `feat/${PC_FID}`,
        [{ [PC_LOG]: "v1\n" }, { [PC_LOG]: "v2\n" }],
        { [PC_LOG]: "dev copy\n" },
      );
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ outcome: "resolved", refused: null });
      expect(read(dir, PC_LOG)).toBe("dev copy\n");
      expect(inRebase(dir)).toBe(false);
      const kept = Array.from(
        r.err.matchAll(
          new RegExp(
            `RESOLVED ${PC_LOG.replace(/[.]/g, "\\.")} — .*the branch's differing copy is kept at (\\S+)`,
            "g",
          ),
        ),
        (m) => m[1]!,
      );
      expect(kept).toHaveLength(2);
      // `commit` appends, so the second commit's copy is both lines.
      expect(kept.map((k) => fs.readFileSync(path.resolve(dir, k), "utf-8"))).toEqual([
        "v1\n",
        "v1\nv2\n",
      ]);
    });

    it("completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit", async () => {
      const branch = `feat/${PC_FID}`;
      const dir = makeRepo("pc-same");
      git(dir, "checkout", "-q", "-b", branch);
      commit(dir, { [PC_LOG]: "v1\n" }, "feat 1");
      // Replace (not append) so the branch tip ends on the target's exact bytes.
      fs.writeFileSync(path.join(dir, PC_LOG), "dev copy\n");
      git(dir, "add", "-A");
      git(dir, "commit", "-q", "-m", "feat 2");
      git(dir, "checkout", "-q", "main");
      commit(dir, { [PC_LOG]: "dev copy\n" }, "plan close");
      expect(git(dir, "rev-parse", `${branch}:${PC_LOG}`).out).toBe(
        git(dir, "rev-parse", `main:${PC_LOG}`).out,
      );
      git(dir, "checkout", "-q", branch);
      git(dir, "rebase", "main");
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ outcome: "resolved", refused: null });
      expect(read(dir, PC_LOG)).toBe("dev copy\n");
      expect(inRebase(dir)).toBe(false);
    });

    it("settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass", async () => {
      const status = `docs/plans/202611/logs/${PC_FID}/status.jsonl`;
      const dir = planClosed(
        "pc-mixed",
        `feat/${PC_FID}`,
        [{ [PC_PLAN]: "branch plan\n", [status]: '{"key":"B","ts":2}\n' }],
        { [PC_PLAN]: "dev plan\n", [status]: '{"key":"C","ts":3}\n' },
      );
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ outcome: "resolved", refused: null });
      expect(r.json?.resolved).toEqual(
        expect.arrayContaining([
          { path: PC_PLAN, how: "dev" },
          { path: status, how: "union" },
        ]),
      );
      expect(read(dir, PC_PLAN)).toBe("dev plan\n");
      const keys = read(dir, status)
        .split("\n")
        .filter(Boolean)
        .map((l) => (JSON.parse(l) as { key: string }).key);
      expect(keys.sort()).toEqual(["B", "C"]);
      expect(inRebase(dir)).toBe(false);
    });

    it("refuses another feature's plan log and names the rule in the reason", async () => {
      const other = "docs/plans/202611/logs/995-y/plan-v2-reviewed.md";
      const dir = planClosed("pc-other", `feat/${PC_FID}`, [{ [other]: "branch copy\n" }], {
        [other]: "dev copy\n",
      });
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(3);
      expect(r.json).toMatchObject({ outcome: "refused", refused: other, aborted: true });
      expect(r.json?.reason).toContain(PC_RULE);
      expect(inRebase(dir)).toBe(false);
    });

    it("refuses a code conflict beside the plan logs, leaving the plan log unresolved", async () => {
      const dir = planClosed(
        "pc-code",
        `feat/${PC_FID}`,
        [{ [PC_LOG]: "branch copy\n", "src.txt": "feat\n" }],
        { [PC_LOG]: "dev copy\n", "src.txt": "main\n" },
      );
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(3);
      expect(r.json).toMatchObject({ outcome: "refused", refused: "src.txt", aborted: true });
      expect(r.json?.resolved).toEqual([]);
      expect(r.json?.reason).toContain(PC_RULE);
      expect(r.err).not.toContain(`RESOLVED ${PC_LOG}`);
      expect(inRebase(dir)).toBe(false);
    });

    it("keeps a differing branch copy larger than 1 MiB aside and names it", async () => {
      const big = `${"x".repeat(1024 * 1024 + 4096)}\nbranch edit\n`;
      const dir = planClosed("pc-big", `feat/${PC_FID}`, [{ [PC_LOG]: big }], {
        [PC_LOG]: "dev copy\n",
      });
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(read(dir, PC_LOG)).toBe("dev copy\n");
      const named = /the branch's differing copy is kept at (\S+)/.exec(r.err);
      expect(named).not.toBeNull();
      expect(fs.statSync(path.resolve(dir, named![1]!)).size).toBe(Buffer.byteLength(big));
    });

    it("names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one", async () => {
      const logFile = `docs/plans/202611/logs/${PC_FID}/rebase-resolve-log.md`;
      const dir = planClosed("pc-rel", `feat/${PC_FID}`, [{ [PC_LOG]: "branch copy\n" }], {
        [PC_LOG]: "dev copy\n",
      });
      const r = await run(dir, ["rebase", `--log-file=${logFile}`]);
      expect(r.code).toBe(0);
      const line = read(dir, logFile)
        .split("\n")
        .find((l) => l.includes(`RESOLVED ${PC_LOG}`));
      expect(line).toBeDefined();
      const named = /the branch's differing copy is kept at (\S+)/.exec(line!);
      expect(named).not.toBeNull();
      expect(path.isAbsolute(named![1]!)).toBe(false);
      expect(named![1]!).toMatch(
        new RegExp(
          `^\\.git/bkit-outbox/${PC_FID}/dropped-logs/.+/${PC_LOG.replace(/[.]/g, "\\.")}$`,
        ),
      );
      expect(fs.readFileSync(path.resolve(dir, named![1]!), "utf-8")).toBe("branch copy\n");
      expect(read(dir, logFile)).not.toContain(dir);
    });

    it("gives a branch not named feat/{fid} no plan-log rule", async () => {
      const dir = planClosed("pc-branch", "feat", [{ [PC_LOG]: "branch copy\n" }], {
        [PC_LOG]: "dev copy\n",
      });
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(3);
      expect(r.json).toMatchObject({ outcome: "refused", refused: PC_LOG, aborted: true });
      expect(r.json?.reason).toContain(PC_RULE);
      expect(inRebase(dir)).toBe(false);
    });

    it("does not silently drop a later branch edit to the plan file when dev changed an adjacent line", async () => {
      const gap = Array.from({ length: 8 }, (_, i) => `filler ${i}\n`).join("");
      const base = `- [ ] TASK 1\n  detail one\n${gap}- [ ] TASK 3\n  detail three\n`;
      const dir = makeRepo("pc-adjacent");
      commit(dir, { [PC_PLAN]: base }, "plan close base");
      git(dir, "checkout", "-q", "-b", `feat/${PC_FID}`);
      write(dir, PC_PLAN, `- [x] TASK 1\n  detail one\n${gap}- [x] TASK 3\n  detail three\n`);
      git(dir, "add", "-A");
      git(dir, "commit", "-q", "-m", "build ticks");
      git(dir, "checkout", "-q", "main");
      write(
        dir,
        PC_PLAN,
        `- [ ] TASK 1\n  detail one edited on dev\n${gap}- [ ] TASK 3\n  detail three\n`,
      );
      git(dir, "add", "-A");
      git(dir, "commit", "-q", "-m", "dev edit");
      git(dir, "checkout", "-q", `feat/${PC_FID}`);
      git(dir, "rebase", "main");
      const r = await run(dir, ["rebase"]);
      const tick = "[x] TASK 3";
      const keptPaths = Array.from(r.err.matchAll(/\S*dropped-logs\S*/g), (m) =>
        path.resolve(dir, m[0].replace(/^[`'"(]+|[`'",.)]+$/g, "")),
      )
        .filter((t) => fs.existsSync(t))
        .filter((t) => fs.statSync(t).isFile());
      const planKept = read(dir, PC_PLAN).includes(tick);
      const copyKept = keptPaths.some((t) => fs.readFileSync(t, "utf-8").includes(tick));
      // Refused (code 3), or the tick survives in the plan file or in a kept copy that r.err names.
      expect([r.code === 3, planKept, copyKept]).toContain(true);
    });

    it("refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside", async () => {
      const dir = planClosed("pc-blocked", `feat/${PC_FID}`, [{ [PC_LOG]: "branch copy\n" }], {
        [PC_LOG]: "dev copy\n",
      });
      // A regular file where the feature's outbox folder goes makes the save fail with ENOTDIR.
      write(dir, `.git/bkit-outbox/${PC_FID}`, "not a folder\n");
      write(dir, "logs/.rebase-failed", "stale");
      const r = await run(dir, [
        "rebase",
        "--sentinel=logs/.rebase-failed",
        "--log-file=logs/rebase-resolve-log.md",
      ]);
      expect(r.code).toBe(3);
      expect(r.json).toMatchObject({
        outcome: "refused",
        refused: PC_LOG,
        aborted: true,
        sentinel: "logs/.rebase-failed",
      });
      expect(r.json?.reason).toContain("the branch's differing copy could not be kept aside");
      expect(inRebase(dir)).toBe(false);
      expect(read(dir, "logs/.rebase-failed")).toBe("");
      const logged = read(dir, "logs/rebase-resolve-log.md");
      expect(logged).toContain(
        `[bkit-rebase] REFUSE ${PC_LOG} — the branch's differing copy could not be kept aside`,
      );
      expect(logged).toContain("[bkit-rebase] ABORTED");
    });

    it("removes only the glob-named plan log dev deleted and keeps the feature's other logs", async () => {
      const logs = `docs/plans/202611/logs/${PC_FID}`;
      const glob = `${logs}/n*.md`;
      const others = { [`${logs}/notes.md`]: "notes\n", [`${logs}/n1.md`]: "one\n" };
      const dir = makeRepo("pc-glob");
      commit(dir, { [glob]: "base\n", ...others }, "logs base");
      git(dir, "checkout", "-q", "-b", `feat/${PC_FID}`);
      commit(dir, { [glob]: "branch edit\n" }, "feat 1");
      git(dir, "checkout", "-q", "main");
      git(dir, "--literal-pathspecs", "rm", "-q", "--", glob);
      git(dir, "commit", "-q", "-m", "plan close");
      git(dir, "checkout", "-q", `feat/${PC_FID}`);
      git(dir, "rebase", "main");
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ outcome: "resolved", resolved: [{ path: glob, how: "dev" }] });
      const tracked = git(dir, "ls-tree", "-r", "--name-only", "HEAD").out.split("\n");
      expect(tracked).not.toContain(glob);
      for (const [f, body] of Object.entries(others)) {
        expect(tracked).toContain(f);
        expect(fs.existsSync(path.join(dir, f))).toBe(true);
        expect(read(dir, f)).toBe(body);
      }
    });

    it("gives a branch whose feat/ suffix is not a feature id no plan-log rule", async () => {
      const other = "docs/plans/202611/logs/995-y/x-plan.md";
      const dir = planClosed("pc-slug", "feat/logs/995-y/x", [{ [other]: "branch copy\n" }], {
        [other]: "dev copy\n",
      });
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(3);
      expect(r.json).toMatchObject({ outcome: "refused", refused: other, aborted: true });
      expect(r.json?.reason).toContain(PC_RULE);
      expect(read(dir, other)).not.toBe("dev copy\n");
      expect(inRebase(dir)).toBe(false);
    });

    it("names the plan log whose rebase-target copy emptied the commit on the SKIPPED line", async () => {
      const dir = planClosed("pc-skip", `feat/${PC_FID}`, [{ [PC_LOG]: "branch copy\n" }], {
        [PC_LOG]: "dev copy\n",
      });
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ outcome: "resolved", skippedCommits: 1 });
      expect(r.err).toContain(
        `SKIPPED a commit emptied by taking the rebase target's copy of ${PC_LOG}`,
      );
      expect(r.err).not.toContain("its changes were already on the target");
    });

    it("names a plan log the branch deleted and dev edited on the SKIPPED line", async () => {
      const dir = makeRepo("pc-deleted");
      commit(dir, { [PC_LOG]: "base\n" }, "log base");
      git(dir, "checkout", "-q", "-b", `feat/${PC_FID}`);
      git(dir, "rm", "-q", "--", PC_LOG);
      git(dir, "commit", "-q", "-m", "feat 1");
      git(dir, "checkout", "-q", "main");
      commit(dir, { [PC_LOG]: "dev edit\n" }, "plan close");
      git(dir, "checkout", "-q", `feat/${PC_FID}`);
      git(dir, "rebase", "main");
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({
        outcome: "resolved",
        skippedCommits: 1,
        resolved: [{ path: PC_LOG, how: "dev" }],
      });
      expect(read(dir, PC_LOG)).toBe("base\ndev edit\n");
      expect(r.err).toContain(
        `SKIPPED a commit emptied by taking the rebase target's copy of ${PC_LOG}`,
      );
      expect(r.err).not.toContain("its changes were already on the target");
    });

    it("takes dev's copy of only the glob-named plan log and still unions the ledger its name matches", async () => {
      const logs = `docs/plans/202611/logs/${PC_FID}`;
      const glob = `${logs}/s*.jsonl`;
      const status = `${logs}/status.jsonl`;
      const dir = planClosed(
        "pc-glob-keep",
        `feat/${PC_FID}`,
        [{ [glob]: "branch\n", [status]: '{"key":"B","ts":2}\n' }],
        { [glob]: "dev\n", [status]: '{"key":"C","ts":3}\n' },
      );
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      // `s*.jsonl` sorts first, so its checkout runs while status.jsonl is still conflicted.
      expect(r.json?.resolved).toEqual([
        { path: glob, how: "dev" },
        { path: status, how: "union" },
      ]);
      expect(read(dir, glob)).toBe("dev\n");
      const keys = read(dir, status)
        .split("\n")
        .filter(Boolean)
        .map((l) => (JSON.parse(l) as { key: string }).key);
      expect(keys.sort()).toEqual(["B", "C"]);
    });

    it("keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder", async () => {
      const dir = planClosed(
        "pc-one-dir",
        `feat/${PC_FID}`,
        [{ [PC_LOG]: "branch copy\n" }, { [PC_PLAN]: "branch plan\n" }],
        { [PC_LOG]: "dev copy\n", [PC_PLAN]: "dev plan\n" },
      );
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      const folders = Array.from(
        r.err.matchAll(/the branch's differing copy is kept at \S*\/dropped-logs\/([^/]+)\//g),
        (m) => m[1],
      );
      expect(folders).toHaveLength(2);
      expect(new Set(folders).size).toBe(1);
    });
  },
);

// ---------------------------------------------------------------------------
// anchor-stamp / anchor-read
// ---------------------------------------------------------------------------

describe("branches anchor-stamp", () => {
  it("prepends a well-formed block to an unstamped file", async () => {
    const dir = tmp("anchor");
    write(dir, "design.md", "# Some Design\n\nBody.\n");
    const r = await run(dir, ["anchor-stamp", "--file=design.md", "--base-sha=abc123def"]);
    expect(r.code).toBe(0);
    expect(read(dir, "design.md")).toBe(
      "<!-- bkit:anchor\nbaseSha: abc123def\nbaseRef: origin/dev\n-->\n# Some Design\n\nBody.\n",
    );
    expect(r.json).toEqual({
      file: "design.md",
      baseSha: "abc123def",
      baseRef: "origin/dev",
      designPath: null,
      designBaseSha: null,
      bkitVersion: null,
      bkitLatest: null,
      bkitOutdated: null,
      bkitAdvisory: null,
      changed: true,
    });
  });

  it("records the bkit release, and warns visibly under the block when it is outdated", async () => {
    const dir = tmp("anchor");
    git(dir, "init", "-q");
    write(dir, ".bkit/version", JSON.stringify({ pinnedVersion: "5.0.0", canonicalHashes: {} }));
    const cache = path.join(dir, ".git", "bkit-latest-version.json");
    fs.writeFileSync(cache, JSON.stringify({ latest: "5.1.0", checkedAt: Date.now() }));
    write(dir, "report.md", "<!-- Note: report -->\n# Audit\n");
    const r = await run(
      dir,
      ["anchor-stamp", "--file=report.md", "--base-sha=abc", "--base-ref=dev"],
      { BKIT_NO_UPDATE_CHECK: "" },
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ bkitVersion: "5.0.0", bkitLatest: "5.1.0", bkitOutdated: true });
    expect(r.err).toContain("running bkit 5.0.0; 5.1.0 is out");
    const stamped = read(dir, "report.md");
    expect(stamped).toMatch(
      /^<!-- bkit:anchor\nbaseSha: abc\nbaseRef: dev\nbkitVersion: 5\.0\.0\nbkitLatest: 5\.1\.0\n-->\n\n> \*\*Outdated bkit:\*\* generated with bkit 5\.0\.0 while 5\.1\.0 was out.*<!-- bkit:outdated -->\n\n<!-- Note: report -->\n# Audit\n$/,
    );
    const back = await run(dir, ["anchor-read", "--file=report.md", "--field=bkitVersion"], {
      BKIT_NO_UPDATE_CHECK: "",
    });
    expect(back.json).toMatchObject({ value: "5.0.0", bkitLatest: "5.1.0" });

    // After an upgrade the next stamp drops the warning instead of stacking a second.
    write(dir, ".bkit/version", JSON.stringify({ pinnedVersion: "5.1.0", canonicalHashes: {} }));
    const again = await run(
      dir,
      ["anchor-stamp", "--file=report.md", "--base-sha=abc", "--base-ref=dev"],
      { BKIT_NO_UPDATE_CHECK: "" },
    );
    expect(again.json).toMatchObject({ bkitOutdated: false, bkitAdvisory: null });
    expect(read(dir, "report.md")).toBe(
      "<!-- bkit:anchor\nbaseSha: abc\nbaseRef: dev\nbkitVersion: 5.1.0\nbkitLatest: 5.1.0\n-->\n\n<!-- Note: report -->\n# Audit\n",
    );
  });

  it("writes the outdated warning the way prettier formats it, and re-stamps it stably", async () => {
    const outdated = { version: "5.0.0", latest: "5.1.0", outdated: true, advisory: "x" };
    const current = { version: "5.1.0", latest: "5.1.0", outdated: false, advisory: null };
    const options = {
      ...(await prettier.resolveConfig(path.join(REPO_ROOT, "README.md"))),
      parser: "markdown",
    };
    for (const body of ["# Title\n\nBody.\n", "\n# Title\n\nBody.\n"]) {
      const once = stampAnchor(body, "abc", undefined, "dev", outdated);
      expect(await prettier.check(once, options)).toBe(true);
      expect(stampAnchor(once, "abc", undefined, "dev", outdated)).toBe(once);
      expect(
        await prettier.check(stampAnchor(once, "abc", undefined, "dev", current), options),
      ).toBe(true);
    }
  });

  it("stamps an empty bkitLatest and no warning when the newest release is unknown", async () => {
    const dir = tmp("anchor");
    write(dir, ".bkit/version", JSON.stringify({ pinnedVersion: "5.0.0", canonicalHashes: {} }));
    write(dir, "design.md", "# D\n");
    const r = await run(dir, ["anchor-stamp", "--file=design.md", "--base-sha=abc"], {
      BKIT_NO_UPDATE_CHECK: "1",
    });
    expect(r.json).toMatchObject({ bkitVersion: "5.0.0", bkitLatest: null, bkitOutdated: null });
    expect(read(dir, "design.md")).toBe(
      "<!-- bkit:anchor\nbaseSha: abc\nbaseRef: origin/dev\nbkitVersion: 5.0.0\nbkitLatest: \n-->\n# D\n",
    );
  });

  it("--base-ref stamps the given ref instead of origin/dev (audit reports)", async () => {
    const dir = tmp("anchor");
    write(dir, "report.md", "<!-- Note: report -->\n# Audit\n");
    const r = await run(dir, [
      "anchor-stamp",
      "--file=report.md",
      "--base-sha=abc123def",
      "--base-ref=feat/x",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ baseSha: "abc123def", baseRef: "feat/x" });
    expect(read(dir, "report.md")).toBe(
      "<!-- bkit:anchor\nbaseSha: abc123def\nbaseRef: feat/x\n-->\n<!-- Note: report -->\n# Audit\n",
    );
    const back = await run(dir, ["anchor-read", "--file=report.md", "--field=baseRef"]);
    expect(back.json).toMatchObject({ value: "feat/x" });
  });

  it("is idempotent: stamping twice with the same args is byte-identical", async () => {
    const dir = tmp("anchor");
    write(dir, "design.md", "# Some Design\n\nBody.\n");
    await run(dir, ["anchor-stamp", "--file=design.md", "--base-sha=abc123def"]);
    const once = read(dir, "design.md");
    const r = await run(dir, ["anchor-stamp", "--file=design.md", "--base-sha=abc123def"]);
    expect(r.code).toBe(0);
    expect(read(dir, "design.md")).toBe(once);
    expect(r.json?.changed).toBe(false);
  });

  it("re-stamping with a different base replaces the block instead of adding a second", async () => {
    const dir = tmp("anchor");
    write(dir, "design.md", "# Some Design\n");
    await run(dir, ["anchor-stamp", "--file=design.md", "--base-sha=abc123"]);
    await run(dir, ["anchor-stamp", "--file=design.md", "--base-sha=zzz999"]);
    const body = read(dir, "design.md");
    expect(body.split("\n").filter((l) => l === "<!-- bkit:anchor")).toHaveLength(1);
    expect(body).toContain("baseSha: zzz999\n");
    expect(body).not.toContain("baseSha: abc123\n");
  });

  it("plan form (--design names an existing design) stamps designPath + its baseSha; design form stamps neither", async () => {
    const dir = tmp("anchor");
    write(dir, "docs/plans/202608/x-design.md", "# Design\n");
    write(dir, "plan.md", "# Plan\n");
    await run(dir, ["anchor-stamp", "--file=docs/plans/202608/x-design.md", "--base-sha=def456"]);
    const r = await run(dir, [
      "anchor-stamp",
      "--file=plan.md",
      "--base-sha=abc123",
      "--design=docs/plans/202608/x-design.md",
    ]);
    expect(r.json).toMatchObject({
      designPath: "docs/plans/202608/x-design.md",
      designBaseSha: "def456",
    });
    expect(read(dir, "plan.md")).toContain(
      "designPath: docs/plans/202608/x-design.md\ndesignBaseSha: def456\n-->\n",
    );
    const design = read(dir, "docs/plans/202608/x-design.md");
    expect(design).not.toContain("designPath:");
    expect(design).not.toContain("designBaseSha:");
  });

  it("--design naming a missing file stamps no design lines; a design with no anchor stamps an empty designBaseSha", async () => {
    const dir = tmp("anchor");
    write(dir, "plan.md", "# Plan\n");
    await run(dir, ["anchor-stamp", "--file=plan.md", "--base-sha=abc", "--design=nope.md"]);
    expect(read(dir, "plan.md")).not.toContain("designPath:");
    write(dir, "old-design.md", "# Old design, no anchor\n");
    const r = await run(dir, [
      "anchor-stamp",
      "--file=plan.md",
      "--base-sha=abc",
      "--design=old-design.md",
    ]);
    expect(r.json).toMatchObject({ designPath: "old-design.md", designBaseSha: "" });
    expect(read(dir, "plan.md")).toContain("designBaseSha: \n");
  });

  it("fails closed on an empty --base-sha and writes nothing", async () => {
    const dir = tmp("anchor");
    write(dir, "plan.md", "# Plan\n");
    const r = await run(dir, ["anchor-stamp", "--file=plan.md", "--base-sha="]);
    expect(r.code).toBe(2);
    expect(read(dir, "plan.md")).toBe("# Plan\n");
  });

  it("fails closed on a missing file", async () => {
    const dir = tmp("anchor");
    const r = await run(dir, ["anchor-stamp", "--file=does-not-exist.md", "--base-sha=abc123"]);
    expect(r.code).toBe(13);
    expect(fs.existsSync(path.join(dir, "does-not-exist.md"))).toBe(false);
  });

  it("two identical-content files stamped with the same base stay equal (Close Workflow cmp -s guard)", async () => {
    const dir = tmp("anchor");
    write(dir, "a.md", "# Same content\n\nBody.\n");
    write(dir, "b.md", "# Same content\n\nBody.\n");
    await run(dir, ["anchor-stamp", "--file=a.md", "--base-sha=abc123"]);
    await run(dir, ["anchor-stamp", "--file=b.md", "--base-sha=abc123"]);
    expect(read(dir, "a.md")).toBe(read(dir, "b.md"));
  });

  it("strips an unterminated block to the end of the file, as sed's range does", () => {
    expect(stampAnchor("# T\n<!-- bkit:anchor\nbaseSha: x\nrest\n", "n")).toBe(
      "<!-- bkit:anchor\nbaseSha: n\nbaseRef: origin/dev\n-->\n# T\n",
    );
  });

  const STAMPED = "<!-- bkit:anchor\nbaseSha: n\nbaseRef: origin/dev\n-->\n";
  it.each([
    ["empty file", "", STAMPED],
    ["no trailing newline (kept as-is)", "# Title\nlast line", `${STAMPED}# Title\nlast line`],
    [
      "two blocks (both removed)",
      "<!-- bkit:anchor\nbaseSha: one\n-->\n# Doc\n<!-- bkit:anchor\nbaseSha: two\n-->\ntail\n",
      `${STAMPED}# Doc\ntail\n`,
    ],
    [
      "close on the line after open (body line kept)",
      "<!-- bkit:anchor\n-->\nbaseSha: outside\n",
      `${STAMPED}baseSha: outside\n`,
    ],
    [
      "inline lookalike marker is not a block",
      "# Plan\n\nbaseSha: x\n<!-- bkit:anchor -->\n",
      `${STAMPED}# Plan\n\nbaseSha: x\n<!-- bkit:anchor -->\n`,
    ],
    ["empty field block", "<!-- bkit:anchor\nbaseSha: \n-->\n", STAMPED],
  ])("stampAnchor: %s", (_, input, expected) => {
    expect(stampAnchor(input, "n")).toBe(expected);
  });
});

describe("branches anchor-read", { timeout: GIT_TIMEOUT }, () => {
  it("round-trips every field", async () => {
    const dir = tmp("anchor");
    write(dir, "d.md", "# D\n");
    await run(dir, ["anchor-stamp", "--file=d.md", "--base-sha=def456"]);
    write(dir, "plan.md", "# Plan\n");
    await run(dir, ["anchor-stamp", "--file=plan.md", "--base-sha=abc123", "--design=d.md"]);
    const r = await run(dir, ["anchor-read", "--file=plan.md", "--field=baseRef"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      baseSha: "abc123",
      baseRef: "origin/dev",
      designPath: "d.md",
      designBaseSha: "def456",
      bkitVersion: null,
      bkitLatest: null,
      value: "origin/dev",
      skip: null,
      landed: null,
      against: null,
    });
  });

  it("is silent on an unstamped file: a baseSha-shaped body line is not the anchor", async () => {
    const dir = tmp("anchor");
    write(dir, "plan.md", "# Plan\n\nbaseSha: not-really-an-anchor\n");
    const r = await run(dir, ["anchor-read", "--file=plan.md", "--field=baseSha"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ baseSha: null, value: null });
  });

  it("matches only inside the block, and the first occurrence wins", () => {
    expect(
      readAnchor("baseSha: body\n<!-- bkit:anchor\nbaseSha: one\nbaseSha: two\n-->\n"),
    ).toEqual({
      baseSha: "one",
    });
  });

  it("exits 13 on a missing file and 2 on an unknown field", async () => {
    const dir = tmp("anchor");
    expect((await run(dir, ["anchor-read", "--file=nope.md"])).code).toBe(13);
    write(dir, "p.md", "# P\n");
    expect((await run(dir, ["anchor-read", "--file=p.md", "--field=bogus"])).code).toBe(2);
  });

  describe("--against (build's Plan Current trigger)", () => {
    async function planRepo() {
      const { origin, clone } = withOrigin("against");
      const base = sha(clone);
      write(clone, "docs/plans/202610/1-x-plan.md", "# Plan\n");
      await run(clone, [
        "anchor-stamp",
        "--file=docs/plans/202610/1-x-plan.md",
        `--base-sha=${base}`,
      ]);
      return { origin, clone, base, plan: "docs/plans/202610/1-x-plan.md" };
    }

    it("skips (12) with no plan file", async () => {
      const { clone } = await planRepo();
      const r = await run(clone, ["anchor-read", "--file=missing-plan.md", "--against=origin/dev"]);
      expect(r.code).toBe(12);
      expect(r.json).toMatchObject({ skip: "no-file" });
    });

    it("skips (12) with no anchor", async () => {
      const { clone } = await planRepo();
      write(clone, "bare-plan.md", "# Plan\n");
      const r = await run(clone, ["anchor-read", "--file=bare-plan.md", "--against=origin/dev"]);
      expect(r.code).toBe(12);
      expect(r.json).toMatchObject({ skip: "no-anchor" });
    });

    it("skips (12) when the base is unreachable in this clone", async () => {
      const { clone } = await planRepo();
      write(clone, "p.md", "# P\n");
      await run(clone, ["anchor-stamp", "--file=p.md", `--base-sha=${"f".repeat(40)}`]);
      const r = await run(clone, ["anchor-read", "--file=p.md", "--against=origin/dev"]);
      expect(r.code).toBe(12);
      expect(r.json).toMatchObject({ skip: "unreachable" });
    });

    it("skips (12) when nothing landed since the base", async () => {
      const { clone, plan } = await planRepo();
      const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against=origin/dev"]);
      expect(r.code).toBe(12);
      expect(r.json).toMatchObject({ skip: "nothing-landed" });
    });

    it("runs (0) with the landed path count once dev moved", async () => {
      const { origin, clone, plan, base } = await planRepo();
      landOnDev(origin, { "src.txt": "moved\n", "new.txt": "n\n" });
      git(clone, "fetch", "-q", "origin", "dev");
      const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against=origin/dev"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ baseSha: base, skip: null, landed: 2 });
    });

    it("errors (2) when the --against ref does not exist, instead of skipping", async () => {
      const { clone, plan } = await planRepo();
      const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against=origin/nope"]);
      expect(r.code).toBe(2);
    });

    describe("--against-dev-base (the dev a feature branch is based on)", () => {
      it("sees a landing on local dev that is not pushed yet (#1220)", async () => {
        const { clone, plan, base } = await planRepo();
        // Commits the plan file too: two paths landed on local dev only.
        commit(clone, { "src.txt": "local only\n" }, "local landing");
        const pushedOnly = await run(clone, [
          "anchor-read",
          `--file=${plan}`,
          "--against=origin/dev",
        ]);
        expect(pushedOnly.json).toMatchObject({ skip: "nothing-landed" });
        const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against-dev-base"]);
        expect(r.code).toBe(0);
        expect(r.json).toMatchObject({ baseSha: base, skip: null, landed: 2, against: "dev" });
      });

      it("compares with origin/dev when local dev is behind it", async () => {
        const { origin, clone, plan } = await planRepo();
        landOnDev(origin, { "new.txt": "n\n" });
        git(clone, "fetch", "-q", "origin", "dev");
        const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against-dev-base"]);
        expect(r.code).toBe(0);
        expect(r.json).toMatchObject({ skip: null, landed: 1, against: "origin/dev" });
      });

      it("names the ref it skipped on when local dev and origin/dev match", async () => {
        const { clone, plan } = await planRepo();
        const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against-dev-base"]);
        expect(r.code).toBe(12);
        expect(r.json).toMatchObject({ skip: "nothing-landed", against: "origin/dev" });
      });

      it("errors (2) when --against is given as well", async () => {
        const { clone, plan } = await planRepo();
        const r = await run(clone, [
          "anchor-read",
          `--file=${plan}`,
          "--against=origin/dev",
          "--against-dev-base",
        ]);
        expect(r.code).toBe(2);
      });
    });
  });

  it.each([
    [
      "two blocks: the first block's value wins",
      "<!-- bkit:anchor\nbaseSha: one\n-->\n# Doc\n<!-- bkit:anchor\nbaseSha: two\n-->\ntail\n",
      { baseSha: "one" },
    ],
    [
      "an unterminated block runs to the end of the file",
      "# Doc\n<!-- bkit:anchor\nbaseSha: x\nbody after\n",
      { baseSha: "x" },
    ],
    [
      "a field after the close line is outside the block",
      "<!-- bkit:anchor\n-->\nbaseSha: outside\n",
      {},
    ],
    [
      "an empty field reads as the empty string",
      "<!-- bkit:anchor\nbaseSha: \n-->\n",
      { baseSha: "" },
    ],
    ["an empty file has no fields", "", {}],
  ])("readAnchor: %s", (_, input, expected) => {
    expect(readAnchor(input)).toEqual(expected);
  });
});

// ---------------------------------------------------------------------------
// push
// ---------------------------------------------------------------------------

describe("branches push", { timeout: GIT_TIMEOUT }, () => {
  const ghStub = () =>
    stubBin({
      gh: 'echo "$@" >> "$GH_STUB_LOG"\nprintf \'%s\' "$GH_STUB_OUT"\nexit "${GH_STUB_EXIT:-0}"',
    });

  function feature(name: string) {
    const { origin, clone } = withOrigin(name);
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { "a.txt": "a\n" }, "feat(1-x): work");
    return { origin, clone };
  }
  const remoteSha = (origin: string, ref: string) => git(origin, "rev-parse", ref).out;

  it("pushes a feature branch with --force-with-lease and reports the ref pushed", async () => {
    const { origin, clone } = feature("push-feat");
    const r = await run(clone, ["push", "--mode=feature"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      pushed: true,
      ref: "feat/1-x",
      sha: sha(clone),
      lockHolder: null,
      forced: true,
      skipped: null,
      prNumber: null,
      replayed: false,
      mergedDev: false,
    });
    expect(remoteSha(origin, "feat/1-x")).toBe(sha(clone));
    // A rebased (rewritten) branch still pushes: that is what the lease is for.
    git(clone, "commit", "-q", "--amend", "-m", "feat(1-x): reworded");
    expect((await run(clone, ["push", "--mode=feature"])).code).toBe(0);
    expect(remoteSha(origin, "feat/1-x")).toBe(sha(clone));
  });

  it("refuses a dev push with no shared-checkout record (exit 20) and pushes nothing", async () => {
    const { origin, clone } = withOrigin("push-dev-norecord");
    const before = sha(origin, "dev");
    commit(clone, { "a.txt": "a\n" }, "docs: x");
    const r = await run(clone, ["push", "--mode=dev"]);
    expect(r.code).toBe(20);
    expect(r.json).toMatchObject({ pushed: false, ref: null });
    expect(sha(origin, "dev")).toBe(before);
    const named = await run(clone, ["push", "--mode=dev", "--fid=gone"]);
    expect(named.code).toBe(20);
    expect(sha(origin, "dev")).toBe(before);
  });

  it("a feature-mode push of an amended dev is refused rather than forced", async () => {
    const { origin, clone } = withOrigin("push-dev-amended");
    commit(clone, { "a.txt": "a\n" }, "docs: x");
    git(clone, "push", "-q", "origin", "dev");
    git(clone, "commit", "-q", "--amend", "-m", "docs: rewritten");
    const again = await run(clone, ["push", "--mode=feature"]);
    expect(again.code).toBe(8);
    expect(again.json).toMatchObject({ pushed: false, ref: null });
    expect(sha(origin, "dev")).not.toBe(sha(clone));
  });

  it("pushes when the pre-push hook prints more than Node's 1MB default", async () => {
    const { origin, clone } = feature("push-chatty-hook");
    const hook = path.join(clone, ".git", "hooks", "pre-push");
    fs.writeFileSync(hook, "#!/bin/sh\nhead -c 2097152 /dev/zero | tr '\\0' x\necho\nexit 0\n");
    fs.chmodSync(hook, 0o755);
    const r = await run(clone, ["push", "--mode=feature"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushed: true, ref: "feat/1-x" });
    expect(remoteSha(origin, "feat/1-x")).toBe(sha(clone));
  });

  it("pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs", async () => {
    const installLockHook = (repoDir: string) => {
      const hook = path.join(repoDir, ".git", "hooks", "pre-push");
      fs.writeFileSync(
        hook,
        [
          "#!/bin/sh",
          'if [ -n "$LOCAL_STACK_LOCK_STATUS_FILE" ]; then',
          "  printf 'lock=tests\\noutcome=acquired\\nholder=\\nwait_ms=120\\nheld_ms=480\\nslots=2\\n' > \"$LOCAL_STACK_LOCK_STATUS_FILE\"",
          "fi",
          "exit 0",
          "",
        ].join("\n"),
      );
      fs.chmodSync(hook, 0o755);
    };
    const readStatusRows = (file: string) =>
      fs
        .readFileSync(file, "utf-8")
        .trim()
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line) as Record<string, unknown>);

    // 1. Subdirectory invocation on a feature branch still records branches-push test-span.
    const { clone: featClone } = feature("push-subdir-span");
    installLockHook(featClone);
    const featStatus = path.join(
      featClone,
      "docs",
      "plans",
      "202612",
      "logs",
      "1-x",
      "status.jsonl",
    );
    fs.mkdirSync(path.dirname(featStatus), { recursive: true });
    fs.writeFileSync(
      featStatus,
      `${JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-15T10:00:00.000Z",
      })}\n`,
    );
    const sub = path.join(featClone, "packages", "sub");
    fs.mkdirSync(sub, { recursive: true });

    const featRes = await run(sub, ["push", "--mode=feature"]);
    expect(featRes.code).toBe(0);
    expect(readStatusRows(featStatus).find((row) => row.type === "test-span")).toMatchObject({
      type: "test-span",
      workflow: "build",
      step: "branches-push",
      testMs: 480,
      lockWaitMs: 120,
      outcome: "acquired",
      slots: 2,
    });

    // 2. Shared dev fast-forward push passes rec.fid so multiple active status logs disambiguate.
    const { clone: devClone } = withOrigin("push-shared-dev-span", true);
    installLockHook(devClone);
    const targetFid = "650-own-push";
    writeRecord(devClone, newRecord(devClone, targetFid, "dev"));
    commit(devClone, { "own.txt": "own\n" }, "feat(650-own-push): own commit");
    appendRecordCommit(devClone, targetFid, sha(devClone));

    const ownStatus = path.join(
      devClone,
      "docs",
      "plans",
      "202612",
      "logs",
      targetFid,
      "status.jsonl",
    );
    const otherStatus = path.join(
      devClone,
      "docs",
      "plans",
      "202612",
      "logs",
      "999-other",
      "status.jsonl",
    );
    for (const file of [ownStatus, otherStatus]) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(
        file,
        `${JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-15T10:00:00.000Z",
        })}\n`,
      );
    }

    const devRes = await run(devClone, ["push", "--mode=dev", `--fid=${targetFid}`]);
    expect(devRes.code).toBe(0);
    expect(readStatusRows(ownStatus).find((row) => row.type === "test-span")).toMatchObject({
      type: "test-span",
      workflow: "build",
      step: "branches-push",
      testMs: 480,
      lockWaitMs: 120,
      outcome: "acquired",
      slots: 2,
    });
    expect(readStatusRows(otherStatus).some((row) => row.type === "test-span")).toBe(false);
  });

  it("runs exactly one git push", async () => {
    const { clone } = feature("push-once");
    const log = path.join(tmp("log"), "calls");
    const bin = stubBin({
      git: `[ "$1" = push ] && echo push >> "${log}"\nexec "${REAL_GIT}" "$@"`,
    });
    expect(
      (await run(clone, ["push", "--mode=feature", "--set-upstream"], { PATH: withBin(bin) })).code,
    ).toBe(0);
    expect(fs.readFileSync(log, "utf-8")).toBe("push\n");
  });

  it("--set-upstream records the upstream", async () => {
    const { clone } = feature("push-u");
    await run(clone, ["push", "--mode=feature", "--set-upstream"]);
    expect(git(clone, "config", "branch.feat/1-x.remote").out).toBe("origin");
  });

  it("refuses with no branch checked out", async () => {
    const { clone } = feature("push-detached");
    git(clone, "checkout", "-q", "--detach");
    const r = await run(clone, ["push", "--mode=feature"]);
    expect(r.code).toBe(5);
  });

  it("--mode=dev refuses a feature checkout", async () => {
    const { clone } = feature("push-notdev");
    expect((await run(clone, ["push", "--mode=dev"])).code).toBe(9);
  });

  it("--require-ci refuses a HEAD carrying a skip-CI token, in any spelling", async () => {
    const { origin, clone } = feature("push-skipci");
    for (const token of ["[skip ci]", "[CI SKIP]", "[no ci]", "[skip actions]", "[actions skip]"]) {
      git(clone, "commit", "-q", "--allow-empty", "-m", `chore(1-x): close bkit ${token}`);
      const r = await run(clone, ["push", "--mode=feature", "--require-ci"]);
      expect(r.code, token).toBe(6);
      expect(r.json).toMatchObject({ pushed: false, skipped: "skip-ci" });
    }
    expect(git(origin, "rev-parse", "--verify", "--quiet", "feat/1-x").ok).toBe(false);
    git(clone, "commit", "-q", "--allow-empty", "-m", "chore(1-x): close-workflow");
    expect((await run(clone, ["push", "--mode=feature", "--require-ci"])).code).toBe(0);
  });

  /** A feature branch and dev that both appended a row to a ledger outside docs/. */
  function ledgerDiverged(name: string) {
    const { origin, clone } = withOrigin(name);
    landOnDev(origin, { ".bkit/issues.jsonl": '{"key":"A"}\n' });
    git(clone, "pull", "-q", "origin", "dev");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { ".bkit/issues.jsonl": '{"key":"B"}\n' }, "feat(1-x): work");
    landOnDev(origin, { ".bkit/issues.jsonl": '{"key":"C"}\n' }, "docs: dev row bkit [skip ci]");
    return { origin, clone };
  }

  it("--require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict", async () => {
    const { origin, clone } = ledgerDiverged("push-ledger-merge");
    const r = await run(clone, ["push", "--mode=feature", "--require-ci"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushed: true, mergedDev: true, sha: sha(clone) });
    expect(remoteSha(origin, "feat/1-x")).toBe(sha(clone));
    expect(git(clone, "merge-base", "--is-ancestor", "origin/dev", "HEAD").ok).toBe(true);
    const keys = read(clone, ".bkit/issues.jsonl")
      .split("\n")
      .filter(Boolean)
      .map((l) => (JSON.parse(l) as { key: string }).key);
    expect(keys.sort()).toEqual(["A", "B", "C"]);
  });

  it("--require-ci pushes as-is when dev has not moved", async () => {
    const { clone } = feature("push-dev-still");
    const before = sha(clone);
    const r = await run(clone, ["push", "--mode=feature", "--require-ci"]);
    expect(r.json).toMatchObject({ pushed: true, mergedDev: false, sha: before });
  });

  it("--mode=feature without --require-ci never merges dev (ship's force-push)", async () => {
    const { clone } = ledgerDiverged("push-no-ci");
    const before = sha(clone);
    const r = await run(clone, ["push", "--mode=feature"]);
    expect(r.json).toMatchObject({ pushed: true, mergedDev: false, sha: before });
  });

  it("--require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers", async () => {
    const { origin, clone } = ledgerDiverged("push-code-conflict");
    commit(clone, { "src.txt": "branch\n" }, "feat(1-x): code");
    landOnDev(origin, { "src.txt": "dev\n" });
    const before = sha(clone);
    const r = await run(clone, ["push", "--mode=feature", "--require-ci"]);
    expect(r.code).toBe(11);
    expect(r.json).toMatchObject({ pushed: false });
    expect(sha(clone)).toBe(before);
    expect(fs.existsSync(path.join(clone, ".git/MERGE_HEAD"))).toBe(false);
    expect(git(origin, "rev-parse", "--verify", "-q", "refs/heads/feat/1-x").ok).toBe(false);
  });

  it("--require-ci also reads the message body, as the HEAD-Subject Assertion did", async () => {
    const { clone } = feature("push-body");
    git(clone, "commit", "-q", "--allow-empty", "-m", "chore(1-x): close", "-m", "body [skip ci]");
    expect((await run(clone, ["push", "--mode=feature", "--require-ci"])).code).toBe(6);
  });

  it("--mode=abort never pushes into an open PR, and says what was not pushed", async () => {
    const { origin, clone } = feature("abort-open");
    const log = path.join(tmp("log"), "gh");
    const r = await run(clone, ["push", "--mode=abort"], {
      PATH: withBin(ghStub()),
      GH_STUB_LOG: log,
      GH_STUB_OUT: '[{"number":12,"state":"OPEN"}]',
    });
    expect(r.code).toBe(7);
    expect(r.json).toEqual({
      pushed: false,
      ref: null,
      sha: null,
      forced: false,
      skipped: "open-pr",
      lockHolder: null,
      prNumber: 12,
      replayed: false,
      mergedDev: false,
    });
    expect(fs.readFileSync(log, "utf-8")).toContain(
      "pr list --head feat/1-x --state open --json number,state",
    );
    expect(git(origin, "rev-parse", "--verify", "--quiet", "feat/1-x").ok).toBe(false);
  });

  it("--mode=abort pushes when the branch has no open PR", async () => {
    const { clone } = feature("abort-none");
    const r = await run(clone, ["push", "--mode=abort"], {
      PATH: withBin(ghStub()),
      GH_STUB_LOG: path.join(tmp("log"), "gh"),
      GH_STUB_OUT: "[]",
    });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushed: true, ref: "feat/1-x", forced: true });
  });

  it("--mode=abort hands the probe to MCP (80) when gh fails", async () => {
    const { origin, clone } = feature("abort-ghfail");
    const r = await run(clone, ["push", "--mode=abort"], {
      PATH: withBin(ghStub()),
      GH_STUB_LOG: path.join(tmp("log"), "gh"),
      GH_STUB_OUT: "",
      GH_STUB_EXIT: "1",
    });
    expect(r.code).toBe(80);
    expect(r.err).toContain("--open-pr");
    expect(git(origin, "rev-parse", "--verify", "--quiet", "feat/1-x").ok).toBe(false);
  });

  it("--mode=abort hands the probe to MCP (80) when gh is not installed", async () => {
    const { clone } = feature("abort-nogh");
    const bin = tmp("only-git");
    fs.symlinkSync(REAL_GIT, path.join(bin, "git"));
    const r = await run(clone, ["push", "--mode=abort"], { PATH: bin });
    expect(r.code).toBe(80);
    expect(r.err).toContain("gh is not available");
  });

  it("--open-pr carries the MCP answer and skips gh", async () => {
    const { clone } = feature("abort-mcp");
    const log = path.join(tmp("log"), "gh");
    const env = { PATH: withBin(ghStub()), GH_STUB_LOG: log, GH_STUB_OUT: "garbage" };
    const open = await run(clone, ["push", "--mode=abort", "--open-pr=5"], env);
    expect(open.code).toBe(7);
    expect(open.json).toMatchObject({ prNumber: 5 });
    expect((await run(clone, ["push", "--mode=abort", "--open-pr=none"], env)).code).toBe(0);
    expect(fs.existsSync(log)).toBe(false);
    expect((await run(clone, ["push", "--mode=abort", "--open-pr=abc"], env)).code).toBe(2);
  });

  it("--mode=abort on dev pushes plainly without probing", async () => {
    const { clone } = withOrigin("abort-dev");
    commit(clone, { "a.txt": "a\n" }, "docs: x");
    const log = path.join(tmp("log"), "gh");
    const r = await run(clone, ["push", "--mode=abort"], {
      PATH: withBin(ghStub()),
      GH_STUB_LOG: log,
      GH_STUB_OUT: "[]",
    });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ ref: "dev", forced: false });
    expect(fs.existsSync(log)).toBe(false);
  });

  it("rejects an unknown mode", async () => {
    const { clone } = feature("push-mode");
    expect((await run(clone, ["push", "--mode=sideways"])).code).toBe(2);
  });
});

describe(
  "branches push — in place on dev with a shared-checkout record",
  { timeout: GIT_TIMEOUT },
  () => {
    const FID = "650-own-push";
    const remoteLog = (origin: string) => git(origin, "log", "--format=%s", "dev").out.split("\n");

    /** A clone on dev with one foreign commit already ahead; the run starts after it. */
    function started(name: string) {
      const { origin, clone } = withOrigin(name, true);
      commit(clone, { "foreign-before.txt": "f\n" }, "foreign: made before the run");
      writeRecord(clone, newRecord(clone, FID, "dev"));
      return { origin, clone };
    }
    /** A commit the run made: recorded the way the engine records it. */
    function runCommit(clone: string, files: Record<string, string>, message: string) {
      commit(clone, files, message);
      appendRecordCommit(clone, FID, sha(clone));
      return sha(clone);
    }

    it("push after a replay reports the pushToDev sha not HEAD", async () => {
      const { origin, clone } = started("replay-sha");
      runCommit(clone, { "run.txt": "r\n" }, "fix: the run's commit");
      const r = await run(clone, ["push", "--mode=dev"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ pushed: true, ref: "dev", forced: false, replayed: true });
      expect(r.json?.sha).toBe(sha(origin, "dev"));
      expect(r.json?.sha).not.toBe(sha(clone));
      expect(remoteLog(origin)).toContain("fix: the run's commit");
      expect(remoteLog(origin)).not.toContain("foreign: made before the run");
      expect(r.err).toContain("git pull --rebase origin dev");
    });

    it("replay build callback cherry-picks exactly the recorded SHAs", () => {
      const { origin, clone } = started("replay-build");
      const first = runCommit(clone, { "one.txt": "1\n" }, "run one");
      commit(clone, { "foreign-mid.txt": "m\n" }, "foreign: mid-run");
      const second = runCommit(clone, { "two.txt": "2\n" }, "run two");
      git(clone, "fetch", "-q", "origin", "dev");
      const dir = path.join(tmp("replay-dir"), "wt");
      git(clone, "worktree", "add", "--detach", dir, "origin/dev");
      replayBuild([first, second])(dir);
      expect(git(dir, "log", "--format=%s", "origin/dev..HEAD").out).toBe("run two\nrun one");
      expect(fs.existsSync(path.join(dir, "foreign-mid.txt"))).toBe(false);
      expect(fs.existsSync(path.join(dir, "two.txt"))).toBe(true);
      expect(sha(origin, "dev")).toBe(sha(dir, "origin/dev"));
    });

    it("replay conflict exits non-zero naming the paths and removes the throwaway checkout", async () => {
      const { origin, clone } = withOrigin("replay-conflict");
      commit(clone, { "src.txt": "foreign line\n" }, "foreign: touches src.txt");
      writeRecord(clone, newRecord(clone, FID, "dev"));
      // The run's commit rewrites the foreign line, so it cannot apply without it.
      fs.writeFileSync(path.join(clone, "src.txt"), "code v0\nrun rewrote it\n");
      git(clone, "add", "-A");
      git(clone, "commit", "-q", "-m", "fix: depends on the foreign commit");
      appendRecordCommit(clone, FID, sha(clone));
      const before = sha(origin, "dev");
      const r = await run(clone, ["push", "--mode=dev"]);
      expect(r.code).toBe(11);
      expect(r.err).toContain("src.txt");
      expect(sha(origin, "dev")).toBe(before);
      expect(fs.existsSync(path.join(clone, ".worktrees", `_land-${FID}`))).toBe(false);
      expect(git(clone, "worktree", "list", "--porcelain").out).not.toContain("_land-");
    });

    it("a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal", async () => {
      const { origin, clone } = started("replay-refused");
      runCommit(clone, { "run.txt": "r\n" }, "fix: refused");
      fs.writeFileSync(
        path.join(origin, "hooks", "pre-receive"),
        '#!/bin/sh\necho "dev is protected" >&2\nexit 1\n',
        { mode: 0o755 },
      );
      const calls = path.join(tmp("calls"), "git");
      const bin = stubBin({
        git: `[ "$1" = push ] && echo "$*" >> "${calls}"\nexec "${REAL_GIT}" "$@"`,
      });
      const r = await run(clone, ["push", "--mode=dev"], { PATH: withBin(bin) });
      expect(r.code).toBe(8);
      expect(r.err).toContain("dev is protected");
      // The one push went out of the throwaway checkout as HEAD:dev, not from the main checkout.
      expect(fs.readFileSync(calls, "utf-8")).toBe("push origin HEAD:dev\n");
      expect(r.json).toMatchObject({ pushed: false, ref: null, sha: null });
      expect(fs.existsSync(path.join(clone, ".worktrees", `_land-${FID}`))).toBe(false);
    });

    it("skip-ci HEAD on the replay is refused", async () => {
      const { origin, clone } = started("replay-skipci");
      runCommit(clone, { "run.txt": "r\n" }, "chore(650): close bkit [skip ci]");
      commit(clone, { "foreign-top.txt": "t\n" }, "foreign: top commit, no token");
      const refused = await run(clone, ["push", "--mode=dev", "--require-ci"]);
      expect(refused.code).toBe(6);
      expect(refused.json).toMatchObject({ pushed: false, skipped: "skip-ci" });
      expect(remoteLog(origin)).not.toContain("chore(650): close bkit [skip ci]");
    });

    it("a skip-ci foreign HEAD does not block a replay whose last run commit is clean", async () => {
      const { origin, clone } = started("replay-skipci-foreign");
      runCommit(clone, { "run.txt": "r\n" }, "fix: the run's last commit");
      commit(clone, { "foreign-top.txt": "t\n" }, "foreign: wip [skip ci]");
      const r = await run(clone, ["push", "--mode=dev", "--require-ci"]);
      expect(r.code).toBe(0);
      expect(remoteLog(origin)).toContain("fix: the run's last commit");
    });

    it("abort mode on dev with a record pushes only recorded SHAs", async () => {
      const { origin, clone } = started("replay-abort");
      runCommit(clone, { "run.txt": "r\n" }, "fix: recorded");
      commit(clone, { "foreign-mid.txt": "m\n" }, "foreign: mid-run");
      const calls = path.join(tmp("calls"), "git");
      const bin = stubBin({
        git: `[ "$1" = push ] && echo "$*" >> "${calls}"\nexec "${REAL_GIT}" "$@"`,
      });
      const r = await run(clone, ["push", "--mode=abort"], { PATH: withBin(bin) });
      expect(r.code).toBe(0);
      expect(remoteLog(origin)).toContain("fix: recorded");
      expect(remoteLog(origin)).not.toContain("foreign: mid-run");
      expect(fs.readFileSync(calls, "utf-8")).not.toContain("push origin dev");
    });

    it("a level local dev is a plain push, recording nothing extra", async () => {
      const { origin, clone } = withOrigin("replay-level");
      writeRecord(clone, newRecord(clone, FID, "dev"));
      runCommit(clone, { "run.txt": "r\n" }, "fix: only the run");
      const r = await run(clone, ["push", "--mode=dev"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ pushed: true, replayed: false, sha: sha(clone) });
      expect(sha(origin, "dev")).toBe(sha(clone));
    });

    it("a record with no commits pushes nothing", async () => {
      const { origin, clone } = started("replay-empty");
      const before = sha(origin, "dev");
      const r = await run(clone, ["push", "--mode=dev"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ pushed: false, skipped: "no-run-commits" });
      expect(sha(origin, "dev")).toBe(before);
    });

    it("without a record the dev push is refused (exit 20), pushing nothing", async () => {
      const { origin, clone } = withOrigin("replay-none");
      const before = sha(origin, "dev");
      commit(clone, { "a.txt": "a\n" }, "docs: x");
      const r = await run(clone, ["push", "--mode=dev"]);
      expect(r.code).toBe(20);
      expect(r.json).toMatchObject({ pushed: false });
      expect(sha(origin, "dev")).toBe(before);
    });
  },
);

// ---------------------------------------------------------------------------
// sync
// ---------------------------------------------------------------------------

/** A feature branch `feat/1-x` one commit ahead of origin/dev. */
function featureBranch(name: string) {
  const { origin, clone } = withOrigin(name);
  git(clone, "checkout", "-q", "-b", "feat/1-x");
  commit(clone, { "a.txt": "a\n" }, "feat(1-x): work");
  return { origin, clone };
}

/** A status.jsonl outside the clone, so `git add -A` never sweeps it into a commit. */
const statusOutside = () => path.join(tmp("status"), "status.jsonl");
const actionRows = (file: string) =>
  fs.existsSync(file)
    ? fs
        .readFileSync(file, "utf-8")
        .split("\n")
        .filter(Boolean)
        .map((l) => JSON.parse(l) as Record<string, unknown>)
        .filter((r) => r.type === "engine-action")
    : [];

describe("branches push --mode=plain", { timeout: GIT_TIMEOUT }, () => {
  it("pushes the branch without a force flag and records the upstream", async () => {
    const { origin, clone } = featureBranch("plain-push");
    const log = path.join(tmp("log"), "calls");
    const bin = stubBin({
      git: `[ "$1" = push ] && echo "$@" >> "${log}"\nexec "${REAL_GIT}" "$@"`,
    });
    const r = await run(clone, ["push", "--mode=plain", "--set-upstream"], { PATH: withBin(bin) });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushed: true, ref: "feat/1-x", sha: sha(clone), forced: false });
    expect(fs.readFileSync(log, "utf-8")).toBe("push -u origin feat/1-x\n");
    expect(git(origin, "rev-parse", "feat/1-x").out).toBe(sha(clone));
    expect(git(clone, "config", "branch.feat/1-x.remote").out).toBe("origin");
  });

  it("a rewritten branch is refused, never forced", async () => {
    const { origin, clone } = featureBranch("plain-rewritten");
    expect((await run(clone, ["push", "--mode=plain"])).code).toBe(0);
    git(clone, "commit", "-q", "--amend", "-m", "feat(1-x): reworded");
    const r = await run(clone, ["push", "--mode=plain"]);
    expect(r.code).toBe(8);
    expect(git(origin, "rev-parse", "feat/1-x").out).not.toBe(sha(clone));
  });

  it("refuses dev and main with exit 21 and pushes nothing", async () => {
    const { origin, clone } = withOrigin("plain-dev");
    const before = sha(origin, "dev");
    commit(clone, { "a.txt": "a\n" }, "docs: x");
    const r = await run(clone, ["push", "--mode=plain"]);
    expect(r.code).toBe(21);
    expect(r.err).toContain("Nothing to ship");
    expect(sha(origin, "dev")).toBe(before);
  });

  it("--ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21)", async () => {
    const { origin, clone } = withOrigin("plain-ahead");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    const none = await run(clone, ["push", "--mode=plain", "--ahead-of=origin/dev"]);
    expect(none.code).toBe(21);
    expect(none.err).toContain("no commits ahead of origin/dev");
    expect(git(origin, "rev-parse", "--verify", "--quiet", "feat/1-x").ok).toBe(false);

    commit(clone, { "a.txt": "a\n" }, "feat(1-x): work");
    landOnDev(origin, { "b.txt": "b\n" });
    const r = await run(clone, ["push", "--mode=plain", "--ahead-of=origin/dev"]);
    expect(r.code).toBe(0);
    // The fetch brought origin/dev up to the remote's dev.
    expect(sha(clone, "origin/dev")).toBe(git(origin, "rev-parse", "dev").out);
  });

  it("refuses a detached HEAD (exit 5)", async () => {
    const { clone } = featureBranch("plain-detached");
    git(clone, "checkout", "-q", "--detach");
    expect((await run(clone, ["push", "--mode=plain"])).code).toBe(5);
  });
});

describe("branches push --commit", { timeout: GIT_TIMEOUT }, () => {
  const args = (file: string, ...more: string[]) => [
    "push",
    "--mode=feature",
    "--require-ci",
    "--commit=chore(1-x): create-pr bkit [verbose ci]",
    `--file=${file}`,
    "--workflow=debug",
    ...more,
  ];

  it("stages everything, makes the marker commit with the auto-route suffix, and pushes it", async () => {
    const { origin, clone } = featureBranch("commit-push");
    write(clone, "new.txt", "n\n");
    const file = statusOutside();
    const r = await run(clone, args(file, "--label=bkit:auto", "--label=bug"));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushed: true, ref: "feat/1-x", sha: sha(clone) });
    expect(git(clone, "log", "-1", "--pretty=%s").out).toBe(
      "chore(1-x): create-pr bkit [verbose ci] bkit [auto route]",
    );
    expect(git(clone, "show", "--name-only", "--format=", "HEAD").out).toBe("new.txt");
    expect(git(origin, "rev-parse", "feat/1-x").out).toBe(sha(clone));
    expect(actionRows(file)).toEqual([
      expect.objectContaining({ action: "commit", ref: sha(clone) }),
    ]);
  });

  it("the marker commit leaves out a copied-in worktree.copy entry (.env)", async () => {
    const { origin, clone } = featureBranch("commit-copy");
    write(clone, ".env", "SECRET=1\n");
    const r = await run(clone, args(statusOutside()));
    expect(r.code).toBe(0);
    expect(git(clone, "show", "--name-only", "--format=", "HEAD").out).not.toContain(".env");
    expect(git(origin, "show", "--name-only", "--format=", "feat/1-x").out).not.toContain(".env");
    expect(git(clone, "status", "--porcelain").out).toBe("?? .env");
  });

  it("an empty tree still gets the marker commit, without the suffix when bkit:auto is absent", async () => {
    const { clone } = featureBranch("commit-empty");
    const before = sha(clone);
    const r = await run(clone, args(statusOutside()));
    expect(r.code).toBe(0);
    expect(sha(clone, "HEAD~1")).toBe(before);
    expect(git(clone, "log", "-1", "--pretty=%s").out).toBe(
      "chore(1-x): create-pr bkit [verbose ci]",
    );
  });

  it("a re-run after the commit landed pushes again without a second marker commit", async () => {
    const { origin, clone } = featureBranch("commit-rerun");
    const file = statusOutside();
    expect((await run(clone, args(file))).code).toBe(0);
    const first = sha(clone);
    const again = await run(clone, args(file));
    expect(again.code).toBe(0);
    expect(again.json).toMatchObject({ deduped: true });
    expect(sha(clone)).toBe(first);
    expect(git(origin, "rev-parse", "feat/1-x").out).toBe(first);
    expect(actionRows(file)).toHaveLength(1);
  });

  it("--commit needs --file and --workflow, and refuses a skip-CI token in the message", async () => {
    const { clone } = featureBranch("commit-usage");
    expect(
      (await run(clone, ["push", "--mode=feature", "--commit=chore: x", "--workflow=debug"])).code,
    ).toBe(2);
    const before = sha(clone);
    const r = await run(clone, [
      "push",
      "--mode=feature",
      "--require-ci",
      "--commit=chore(1-x): x [skip ci]",
      `--file=${statusOutside()}`,
      "--workflow=debug",
    ]);
    expect(r.code).toBe(6);
    expect(sha(clone)).toBe(before);
  });
});

describe("branches fast-forward", { timeout: GIT_TIMEOUT }, () => {
  it("fetches and fast-forwards onto the remote branch", async () => {
    const { origin, clone } = featureBranch("ff-ok");
    git(clone, "push", "-q", "origin", "feat/1-x");
    const other = tmp("ff-other");
    git(other, "clone", "-q", "-b", "feat/1-x", origin, ".");
    commit(other, { "b.txt": "b\n" }, "feat(1-x): more");
    git(other, "push", "-q", "origin", "feat/1-x");
    const r = await run(clone, ["fast-forward", "--onto=origin/feat/1-x"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ moved: true, head: sha(other) });
    expect(sha(clone)).toBe(sha(other));
  });

  it("an up-to-date branch is a no-op", async () => {
    const { clone } = featureBranch("ff-same");
    git(clone, "push", "-q", "origin", "feat/1-x");
    const r = await run(clone, ["fast-forward", "--onto=origin/feat/1-x"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ moved: false });
  });

  it("refuses a diverged branch with exit 22 and leaves HEAD where it was", async () => {
    const { origin, clone } = featureBranch("ff-diverged");
    git(clone, "push", "-q", "origin", "feat/1-x");
    const other = tmp("ff-div-other");
    git(other, "clone", "-q", "-b", "feat/1-x", origin, ".");
    commit(other, { "b.txt": "b\n" }, "feat(1-x): theirs");
    git(other, "push", "-q", "origin", "feat/1-x");
    commit(clone, { "c.txt": "c\n" }, "feat(1-x): mine");
    const before = sha(clone);
    const r = await run(clone, ["fast-forward", "--onto=origin/feat/1-x"]);
    expect(r.code).toBe(22);
    expect(r.err).toContain("diverged");
    expect(sha(clone)).toBe(before);
  });

  it("a fetch that fails exits 10", async () => {
    const { clone } = featureBranch("ff-nofetch");
    const r = await run(clone, ["fast-forward", "--onto=origin/feat/never-pushed"]);
    expect(r.code).toBe(10);
  });
});

describe("branches scan-diff", { timeout: GIT_TIMEOUT }, () => {
  it.each<{
    name: string;
    before: Record<string, string>;
    after: Record<string, string>;
    hits: Array<{ file: string; line: number; test: string }>;
  }>([
    {
      name: "does not treat an existing skip in a renamed file as newly disabled",
      before: {
        "old.test.ts": "it.skip('existing skip', () => {\n  expect(value).toBe(1);\n});\n",
      },
      after: { "new.test.ts": "it.skip('existing skip', () => {\n  expect(value).toBe(1);\n});\n" },
      hits: [],
    },
    {
      name: "still reports a new skip when its test moves files",
      before: { "old.test.ts": "it('moved', () => {\n  expect(value).toBe(1);\n});\n" },
      after: { "new.test.ts": "it.skip('moved', () => {\n  expect(value).toBe(1);\n});\n" },
      hits: [{ file: "new.test.ts", line: 1, test: "moved" }],
    },
    {
      name: "reports a skip moved onto a different test in the same file",
      before: {
        "a.test.ts":
          "it('enabled', () => {\n  test.skip();\n});\nit('disabled', () => {\n  work();\n});\n",
      },
      after: {
        "a.test.ts":
          "it('enabled', () => {\n  work();\n});\nit('disabled', () => {\n  test.skip();\n});\n",
      },
      hits: [{ file: "a.test.ts", line: 5, test: "disabled" }],
    },
    {
      name: "does not cancel a skip moved between ambiguous same-named tests",
      before: {
        "a.test.ts":
          "describe('A', () => {\n  it('works', () => {\n    test.skip();\n  });\n});\ndescribe('B', () => {\n  it('works', () => {\n    work();\n  });\n});\n",
      },
      after: {
        "a.test.ts":
          "describe('A', () => {\n  it('works', () => {\n    work();\n  });\n});\ndescribe('B', () => {\n  it('works', () => {\n    test.skip();\n  });\n});\n",
      },
      hits: [{ file: "a.test.ts", line: 8, test: "works" }],
    },
    {
      name: "does not spend an unchanged duplicate to conceal deletion",
      before: {
        "old.test.ts": "it('lost', () => {\n  expect(value).toBe(1);\n});\n",
        "kept.test.ts": "it('lost', () => {\n  expect(value).toBe(1);\n});\n",
      },
      after: { "kept.test.ts": "it('lost', () => {\n  expect(value).toBe(1);\n});\n" },
      hits: [{ file: "old.test.ts", line: 2, test: "lost" }],
    },
    {
      name: "recognizes a renamed test file",
      before: { "old.test.ts": "it('keeps coverage', () => {\n  expect(value).toBe(1);\n});\n" },
      after: { "new.test.ts": "it('keeps coverage', () => {\n  expect(value).toBe(1);\n});\n" },
      hits: [],
    },
    {
      name: "recognizes a suite moved into a different test file",
      before: { "old.test.ts": "it('moved', () => {\n  expect(value).toBe(1);\n});\n" },
      after: {
        "new.test.mjs": "// extracted suite\nit('moved', () => {\n  expect(value).toBe(1);\n});\n",
      },
      hits: [],
    },
    {
      name: "does not let unrelated additions hide a deleted assertion",
      before: { "a.test.ts": "it('lost', () => {\n  expect(value).toBe(1);\n});\n" },
      after: { "a.test.ts": "it('unrelated', () => {\n  expect(other).toBe(2);\n});\n" },
      hits: [{ file: "a.test.ts", line: 1, test: "lost" }],
    },
    {
      name: "attributes deletion to its old test instead of the following test",
      before: {
        "a.test.ts":
          "it('lost', () => {\n  expect(value).toBe(1);\n});\nit('kept', () => {\n  expect(other).toBe(2);\n});\n",
      },
      after: { "a.test.ts": "it('kept', () => {\n  expect(other).toBe(2);\n});\n" },
      hits: [{ file: "a.test.ts", line: 1, test: "lost" }],
    },
    {
      name: "consumes each moved assertion once and identifies the missing occurrence",
      before: {
        "old.test.ts":
          "it('moved', () => {\n  expect(value).toBe(1);\n  expect(value).toBe(1);\n  expect(other).toBe(2);\n});\n",
      },
      after: {
        "new.test.ts":
          "it('moved', () => {\n  expect(value).toBe(1);\n  expect(other).toBe(2);\n});\n",
      },
      hits: [{ file: "old.test.ts", line: 3, test: "moved" }],
    },
    {
      name: "does not match identical assertions from unrelated tests across files",
      before: { "old.test.ts": "it('lost', () => {\n  expect(value).toBe(1);\n});\n" },
      after: { "new.test.ts": "it('unrelated', () => {\n  expect(value).toBe(1);\n});\n" },
      hits: [{ file: "old.test.ts", line: 2, test: "lost" }],
    },
    {
      name: "does not match the same leaf test name in a different suite",
      before: {
        "old.test.ts":
          "describe('parser A', () => {\n  it('rejects invalid input', () => {\n    expect(result).toBe(false);\n  });\n});\n",
      },
      after: {
        "new.test.ts":
          "describe('parser B', () => {\n  it('rejects invalid input', () => {\n    expect(result).toBe(false);\n  });\n});\n",
      },
      hits: [{ file: "old.test.ts", line: 3, test: "rejects invalid input" }],
    },
    {
      name: "does not match a same-named test with different setup",
      before: {
        "old.test.ts":
          "it('rejects invalid input', () => {\n  const result = parseA('bad');\n  expect(result).toBe(false);\n});\n",
      },
      after: {
        "new.test.ts":
          "it('rejects invalid input', () => {\n  const result = parseB('bad');\n  expect(result).toBe(false);\n});\n",
      },
      hits: [{ file: "old.test.ts", line: 3, test: "rejects invalid input" }],
    },
    {
      name: "does not match a same-named test with changed shared setup",
      before: {
        "old.test.ts":
          "beforeEach(() => {\n  result = parseA('bad');\n});\nit('rejects invalid input', () => {\n  expect(result).toBe(false);\n});\n",
      },
      after: {
        "new.test.ts":
          "beforeEach(() => {\n  result = parseB('bad');\n});\nit('rejects invalid input', () => {\n  expect(result).toBe(false);\n});\n",
      },
      hits: [{ file: "old.test.ts", line: 5, test: "rejects invalid input" }],
    },
  ])("scan-diff $name", async ({ before, after, hits }) => {
    const { clone } = featureBranch("scan-moves");
    commit(clone, before, "original coverage");
    for (const file of Object.keys(before).filter((file) => !(file in after)))
      git(clone, "rm", file);
    for (const [file, text] of Object.entries(after)) write(clone, file, text);
    commit(clone, {}, "reorganize coverage");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.json?.disabled).toEqual(hits);
    expect(r.code).toBe(Number(hits.length > 0));
  });

  it("--paths finds a changed path matching the pattern (exit 0) and names it", async () => {
    const { clone } = featureBranch("scan-paths");
    commit(clone, { "db/migrations/001.sql": "create\n" }, "feat(1-x): migrate");
    const r = await run(clone, [
      "scan-diff",
      "--base=origin/dev",
      "--paths=(^|/)(migrations|migrate)/",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["db/migrations/001.sql"] });
  });

  it("--paths with no match exits 1", async () => {
    const { clone } = featureBranch("scan-nopaths");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--paths=(^|/)migrations/"]);
    expect(r.code).toBe(1);
    expect(r.json).toEqual({ found: false, paths: [] });
  });

  it("--paths that is not a valid pattern is a usage error (exit 2)", async () => {
    const { clone } = featureBranch("scan-badpaths");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--paths=(unclosed"]);
    expect(r.code).toBe(2);
  });

  it("--marker finds an added line carrying the marker outside docs/plans", async () => {
    const { clone } = featureBranch("scan-marker");
    commit(clone, { "docs/plans/p.md": "[DEBUG-OBSERVE] note\n" }, "docs");
    const clean = await run(clone, ["scan-diff", "--base=origin/dev", "--marker=[DEBUG-OBSERVE]"]);
    expect(clean.code).toBe(1);
    commit(clone, { "src/x.ts": "log('[DEBUG-OBSERVE] x')\n" }, "probe");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--marker=[DEBUG-OBSERVE]"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/x.ts"] });
  });

  it("scan-diff without --base ignores a match that only an unpushed local dev commit adds", async () => {
    const { clone } = withOrigin("scan-nobase");
    commit(clone, { "src/dev.ts": "log('[DEBUG-OBSERVE] dev')\n" }, "unpushed dev");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { "a.txt": "a\n" }, "feat(1-x): work");
    const clean = await run(clone, ["scan-diff", "--marker=[DEBUG-OBSERVE]"]);
    expect(clean.code).toBe(1);
    expect(clean.json).toEqual({ found: false, paths: [] });
    commit(clone, { "src/x.ts": "log('[DEBUG-OBSERVE] x')\n" }, "probe");
    const r = await run(clone, ["scan-diff", "--marker=[DEBUG-OBSERVE]"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/x.ts"] });
  });

  it("scan-diff without --base finds a marker the branch added when local dev already contains the branch", async () => {
    const { clone } = withOrigin("scan-contained");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { "src/x.ts": "log('[DEBUG-OBSERVE] x')\n" }, "probe");
    git(clone, "branch", "-f", "dev", "HEAD");
    const r = await run(clone, ["scan-diff", "--marker=[DEBUG-OBSERVE]", "--expect-none"]);
    expect(r.code).toBe(1);
    expect(r.json).toEqual({ found: true, paths: ["src/x.ts"] });
  });

  it("--marker reads a diff over 1 MiB", async () => {
    const { clone } = featureBranch("scan-bigdiff");
    const big = `${"x".repeat(99)}\n`.repeat(12_000);
    commit(clone, { "pnpm-lock.yaml": big, "src/x.ts": "log('[DEBUG-OBSERVE] x')\n" }, "big");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--marker=[DEBUG-OBSERVE]"]);
    expect(r.err).toBe("");
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/x.ts"] });
  });

  it("--expect-none turns the answer round: 0 when nothing matched, 1 naming the hits", async () => {
    const { clone } = featureBranch("scan-expect-none");
    const args = ["scan-diff", "--base=origin/dev", "--marker=[DEBUG-OBSERVE]", "--expect-none"];
    const clean = await run(clone, args);
    expect(clean.code).toBe(0);
    expect(clean.json).toEqual({ found: false, paths: [] });
    commit(clone, { "src/x.ts": "log('[DEBUG-OBSERVE] x')\n" }, "probe");
    const r = await run(clone, args);
    expect(r.code).toBe(1);
    expect(r.json).toEqual({ found: true, paths: ["src/x.ts"] });
    expect(r.err).toContain("src/x.ts");
  });

  it("--code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed", async () => {
    const { clone } = featureBranch("scan-code");
    commit(clone, { "docs/plans/202610/logs/1-x/log.md": "x\n", "docs/k.jsonl": "{}\n" }, "logs");
    expect((await run(clone, ["scan-diff", "--base=HEAD~1", "--code"])).code).toBe(1);
    commit(clone, { "src/y.ts": "y\n" }, "code");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--code"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/y.ts"] });
  });

  // The fixture's skip marker is spelled in two pieces, as the slop plugin spells its own
  // patterns: this file then carries no skip marker of its own for the scanner to find.
  const SKIP = `${"it"}.${"skip"}`;
  /** A test file: one passing test, then `extra` lines after it. */
  const testFile = (...extra: string[]) =>
    ["it('keeps a', () => {", "  expect(1).toBe(1);", "});", ...extra, ""].join("\n");

  it("scan-diff finds an added skip", async () => {
    const { clone } = featureBranch("scan-disabled");
    write(clone, "src/a.test.ts", testFile());
    commit(clone, {}, "test");
    write(clone, "src/a.test.ts", testFile(`${SKIP}('keeps a', () => {});`));
    commit(clone, {}, "skip");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--disabled-tests"]);
    expect(r.code).toBe(1);
  });

  it("scan-diff ignores a skip predating the base", async () => {
    const { clone } = featureBranch("scan-disabled-old");
    write(clone, "src/a.test.ts", testFile(`${SKIP}('keeps a', () => {});`));
    commit(clone, {}, "skip");
    write(clone, "src/b.ts", "b\n");
    commit(clone, {}, "other");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(0);
  });

  it("scan-diff reports a disabled test with its line", async () => {
    const { clone } = featureBranch("scan-disabled-line");
    write(clone, "src/a.test.ts", testFile());
    commit(clone, {}, "test");
    write(clone, "src/a.test.ts", testFile(`${SKIP}('drops b', () => {});`));
    commit(clone, {}, "skip");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "src/a.test.ts", line: 4, test: "drops b" }]);
  });

  it("scan-diff exits 0 on a diff that adds no disabled test", async () => {
    const { clone } = featureBranch("scan-disabled-none");
    write(clone, "src/a.test.ts", testFile());
    commit(clone, {}, "test");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff ignores a removed comment in a test file", async () => {
    const { clone } = featureBranch("scan-disabled-comment");
    write(clone, "src/a.test.ts", testFile("// should not be reached"));
    commit(clone, {}, "test");
    write(clone, "src/a.test.ts", testFile());
    commit(clone, {}, "comment gone");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff ignores an assertion moved within the file", async () => {
    const { clone } = featureBranch("scan-disabled-move");
    write(
      clone,
      "src/a.test.ts",
      [
        "it('keeps a', () => {",
        "  expect(1).toBe(1);",
        "});",
        "",
        "it('keeps b', () => {",
        "  expect(2).toBe(2);",
        "});",
        "",
      ].join("\n"),
    );
    commit(clone, {}, "test");
    write(
      clone,
      "src/a.test.ts",
      [
        "it('keeps a', () => {",
        "  expect(1).toBe(1);",
        "  expect(2).toBe(2);",
        "});",
        "",
        "it('keeps b', () => {",
        "  doSomething();",
        "});",
        "",
      ].join("\n"),
    );
    commit(clone, {}, "move");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff still reports a removed assertion", async () => {
    const { clone } = featureBranch("scan-disabled-drop");
    write(
      clone,
      "src/a.test.ts",
      ["it('keeps a', () => {", "  expect(1).toBe(1);", "  expect(2).toBe(2);", "});", ""].join(
        "\n",
      ),
    );
    commit(clone, {}, "test");
    write(
      clone,
      "src/a.test.ts",
      ["it('keeps a', () => {", "  expect(1).toBe(1);", "});", ""].join("\n"),
    );
    commit(clone, {}, "drop");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "src/a.test.ts", line: 3, test: "keeps a" }]);
  });

  it("scan-diff reports an assertion re-added only outside the test file", async () => {
    const { clone } = featureBranch("scan-disabled-cross-file");
    write(
      clone,
      "src/a.test.ts",
      ["it('keeps a', () => {", "  expect(1).toBe(1);", "  expect(2).toBe(2);", "});", ""].join(
        "\n",
      ),
    );
    commit(clone, {}, "test");
    write(
      clone,
      "src/a.test.ts",
      ["it('keeps a', () => {", "  expect(1).toBe(1);", "});", ""].join("\n"),
    );
    write(clone, "src/notes.md", ["# Notes", "", "  expect(2).toBe(2);", ""].join("\n"));
    commit(clone, {}, "drop");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "src/a.test.ts", line: 3, test: "keeps a" }]);
  });

  it("scan-diff finds an added pytest mark skip", async () => {
    const { clone } = featureBranch("scan-disabled-pytest");
    write(clone, "tests/test_a.py", "def test_a():\n    assert 1 == 1\n");
    commit(clone, {}, "test");
    write(
      clone,
      "tests/test_a.py",
      ['@pytest.mark.skip(reason="flaky")', "def test_a():", "    assert 1 == 1", ""].join("\n"),
    );
    commit(clone, {}, "skip");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "tests/test_a.py", line: 1, test: "test_a" }]);
  });

  it("scan-diff finds an added unittest skip", async () => {
    const { clone } = featureBranch("scan-disabled-unittest");
    const body = (decorator: string[]) =>
      [
        "import unittest",
        "",
        "class A(unittest.TestCase):",
        ...decorator,
        "    def test_a(self):",
        "        self.assertEqual(1, 1)",
        "",
      ].join("\n");
    write(clone, "tests/test_a.py", body([]));
    commit(clone, {}, "test");
    write(clone, "tests/test_a.py", body(['    @unittest.skip("flaky")']));
    commit(clone, {}, "skip");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "tests/test_a.py", line: 4, test: "test_a" }]);
  });

  it("scan-diff finds an added bare skip call", async () => {
    const { clone } = featureBranch("scan-disabled-pyskip");
    write(clone, "tests/test_a.py", "def test_a():\n    assert 1 == 1\n");
    commit(clone, {}, "test");
    write(
      clone,
      "tests/test_a.py",
      ["def test_a():", '    pytest.skip("flaky")', "    assert 1 == 1", ""].join("\n"),
    );
    commit(clone, {}, "skip");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "tests/test_a.py", line: 2, test: "test_a" }]);
  });

  it("scan-diff ignores a quoted skip in a documentation file", async () => {
    const { clone } = featureBranch("scan-disabled-doc");
    // Spelled in pieces, as the slop plugin spells its own patterns: this file then carries
    // no skip marker of its own for either scanner to find.
    const quoted = `${"test"}.${"skip"}`;
    const nested = `${"describe"}.${"skip"}`;
    write(
      clone,
      "docs/guide.md",
      [
        "# Testing",
        "",
        `Never call \`${quoted}\` in a spec; a \`${nested}\` hides regressions`,
        "",
      ].join("\n"),
    );
    commit(clone, {}, "docs");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff ignores a marker literal in a non-test source file", async () => {
    const { clone } = featureBranch("scan-disabled-literal");
    write(clone, "src/markers.ts", "const MARKERS = [/@Disabled\\b/];\n");
    commit(clone, {}, "markers");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff ignores an assertion whose expectation changed", async () => {
    const { clone } = featureBranch("scan-disabled-expect");
    write(
      clone,
      "src/a.test.ts",
      ["it('a', () => {", "  expect(1).toBe(1);", "});", ""].join("\n"),
    );
    commit(clone, {}, "test");
    write(
      clone,
      "src/a.test.ts",
      ["it('a', () => {", "  expect(1).toBe(2);", "});", ""].join("\n"),
    );
    commit(clone, {}, "tighten");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff ignores an assertion replaced by another in the same test", async () => {
    const { clone } = featureBranch("scan-disabled-replace");
    write(
      clone,
      "src/a.test.ts",
      ["it('a', () => {", "  expect(a).toEqual([]);", "});", ""].join("\n"),
    );
    commit(clone, {}, "test");
    write(
      clone,
      "src/a.test.ts",
      ["it('a', () => {", "  expect(a).toEqual([expect.objectContaining({})]);", "});", ""].join(
        "\n",
      ),
    );
    commit(clone, {}, "replace");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff reports a deleted test file", async () => {
    const { clone } = featureBranch("scan-disabled-deleted");
    write(
      clone,
      "src/a.test.ts",
      ["it('keeps a', () => {", "  expect(1).toBe(1);", "});", ""].join("\n"),
    );
    commit(clone, {}, "test");
    git(clone, "rm", "-q", "src/a.test.ts");
    commit(clone, {}, "rm");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "src/a.test.ts", line: 2, test: "keeps a" }]);
  });

  it("scan-diff never opens a symlinked test file's outside target", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-scan-link-"));
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-scan-outside-"));
    const skip = `${"test"}.${"skip"};`;
    try {
      fs.writeFileSync(path.join(outside, "secret"), "it('leaked secret line', () => {\n\n");
      fs.mkdirSync(path.join(root, "src"));
      fs.symlinkSync(path.join(outside, "secret"), path.join(root, "src", "a.test.ts"));
      fs.writeFileSync(path.join(root, "src", "b.test.ts"), "it('in repo', () => {\n  x;\n");
      const diff = (file: string) =>
        [
          `diff --git a/${file} b/${file}`,
          `--- a/${file}`,
          `+++ b/${file}`,
          "@@ -1,0 +2,1 @@",
          `+  ${skip}`,
        ].join("\n");
      const found = disabledTestsIn(
        [diff("src/a.test.ts"), diff("src/b.test.ts"), ""].join("\n"),
        root,
      );
      expect(found.map((d) => d.test)).toEqual([skip, "in repo"]);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });

  it("needs exactly one of --paths, --marker, --code; an unknown base exits 23", async () => {
    const { clone } = featureBranch("scan-usage");
    expect((await run(clone, ["scan-diff", "--base=origin/dev"])).code).toBe(2);
    expect(
      (await run(clone, ["scan-diff", "--base=origin/dev", "--code", "--marker=x"])).code,
    ).toBe(2);
    expect((await run(clone, ["scan-diff", "--base=nope", "--code"])).code).toBe(23);
  });
});

describe("branches force-build", { timeout: GIT_TIMEOUT }, () => {
  /** gh stub: `pr list` prints GH_STUB_LIST, `pr view` prints GH_STUB_VIEW, every call is logged. */
  const ghPr = () =>
    stubBin({
      gh: [
        'echo "$@" >> "$GH_STUB_LOG"',
        'case "$1 $2" in',
        '  "pr list") printf \'%s\' "$GH_STUB_LIST" ;;',
        '  "pr view") printf \'%s\' "$GH_STUB_VIEW" ;;',
        '  "pr edit") exit "${GH_STUB_EDIT_EXIT:-0}" ;;',
        "esac",
      ].join("\n"),
    });
  const pr = (title: string) =>
    JSON.stringify({ number: 9, title, url: "u", state: "OPEN", headRefOid: "x" });
  const args = (file: string, ...more: string[]) => [
    "force-build",
    "--fid=1-x",
    `--file=${file}`,
    "--workflow=build",
    ...more,
  ];

  it("with an open PR: adds the marker to the title, then pushes the empty marker commit", async () => {
    const { origin, clone } = featureBranch("fb-pr");
    git(clone, "push", "-q", "origin", "feat/1-x");
    const log = path.join(tmp("log"), "gh");
    const file = statusOutside();
    const r = await run(clone, args(file, "--label=bkit:auto"), {
      PATH: withBin(ghPr()),
      GH_STUB_LOG: log,
      GH_STUB_LIST: `[${pr("feat(1-x): thing")}]`,
    });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      prNumber: 9,
      titleChanged: true,
      pushed: true,
      deduped: false,
      commit: sha(clone),
    });
    expect(fs.readFileSync(log, "utf-8")).toContain(
      "pr edit 9 --title feat(1-x): thing bkit [force build]",
    );
    expect(git(clone, "log", "-1", "--pretty=%s").out).toBe(
      "chore(1-x): force build bkit [force build] bkit [auto route]",
    );
    expect(git(clone, "diff", "--name-only", "HEAD~1", "HEAD").out).toBe("");
    expect(git(origin, "rev-parse", "feat/1-x").out).toBe(sha(clone));
    expect(actionRows(file)).toHaveLength(1);
  });

  it("a title that already carries the marker is left alone", async () => {
    const { clone } = featureBranch("fb-titled");
    const log = path.join(tmp("log"), "gh");
    const r = await run(clone, args(statusOutside()), {
      PATH: withBin(ghPr()),
      GH_STUB_LOG: log,
      GH_STUB_LIST: `[${pr("feat(1-x): thing bkit [force build]")}]`,
    });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ titleChanged: false, pushed: true });
    expect(fs.readFileSync(log, "utf-8")).not.toContain("pr edit");
  });

  it("with no open PR: pushes the marker commit and edits no title", async () => {
    const { origin, clone } = featureBranch("fb-nopr");
    const log = path.join(tmp("log"), "gh");
    const r = await run(clone, args(statusOutside()), {
      PATH: withBin(ghPr()),
      GH_STUB_LOG: log,
      GH_STUB_LIST: "[]",
    });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ prNumber: null, titleChanged: false, pushed: true });
    expect(git(clone, "log", "-1", "--pretty=%s").out).toBe(
      "chore(1-x): force build bkit [force build]",
    );
    expect(git(origin, "rev-parse", "feat/1-x").out).toBe(sha(clone));
  });

  it("a re-run is deduped: no second marker commit", async () => {
    const { clone } = featureBranch("fb-rerun");
    const file = statusOutside();
    const env = {
      PATH: withBin(ghPr()),
      GH_STUB_LOG: path.join(tmp("log"), "gh"),
      GH_STUB_LIST: "[]",
    };
    expect((await run(clone, args(file), env)).code).toBe(0);
    const first = sha(clone);
    const again = await run(clone, args(file), env);
    expect(again.code).toBe(0);
    expect(again.json).toMatchObject({ deduped: true, commit: first });
    expect(sha(clone)).toBe(first);
    expect(actionRows(file)).toHaveLength(1);
  });

  it("keys the row on the run that just closed, so the next run makes its own commit", async () => {
    const { clone } = featureBranch("fb-runkey");
    const file = statusOutside();
    const started = '{"type":"workflow-started","workflow":"build","at":"2026-10-01T00:00:00Z"}\n';
    const done = '{"type":"workflow-done","workflow":"build","at":"2026-10-01T01:00:00Z"}\n';
    fs.writeFileSync(file, started + done);
    const env = {
      PATH: withBin(ghPr()),
      GH_STUB_LOG: path.join(tmp("log"), "gh"),
      GH_STUB_LIST: "[]",
    };
    expect((await run(clone, args(file), env)).code).toBe(0);
    expect(actionRows(file).map((r) => r.key)).toEqual(["build/1/force-build"]);
    const first = sha(clone);
    fs.appendFileSync(file, started.replace("00:00:00", "02:00:00"));
    const second = await run(clone, args(file), env);
    expect(second.code).toBe(0);
    expect(second.json).toMatchObject({ deduped: false });
    expect(sha(clone)).not.toBe(first);
    expect(actionRows(file).map((r) => r.key)).toEqual([
      "build/1/force-build",
      "build/2/force-build",
    ]);
  });

  it("gh unavailable hands the PR to MCP (80) before committing anything", async () => {
    const { clone } = featureBranch("fb-nogh");
    const bin = tmp("only-git");
    fs.symlinkSync(REAL_GIT, path.join(bin, "git"));
    const before = sha(clone);
    const r = await run(clone, args(statusOutside()), { PATH: bin });
    expect(r.code).toBe(80);
    expect(r.err).toContain("--title-set");
    expect(sha(clone)).toBe(before);
  });

  it("--title-set skips gh entirely", async () => {
    const { clone } = featureBranch("fb-titleset");
    const bin = tmp("only-git");
    fs.symlinkSync(REAL_GIT, path.join(bin, "git"));
    const r = await run(clone, args(statusOutside(), "--title-set"), { PATH: bin });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ prNumber: null, titleChanged: false, pushed: true });
  });

  it("refuses dev and main (exit 21)", async () => {
    const { clone } = withOrigin("fb-dev");
    expect((await run(clone, args(statusOutside(), "--title-set"))).code).toBe(21);
  });
});

describe("branches sync feature coverage", { timeout: GIT_TIMEOUT }, () => {
  const coverage = async (cwd: string) => {
    const result = await run(cwd, ["sync", "--feature-state", "--month=202611", "--fid=1-x"]);
    expect(result.code, result.err).toBe(0);
    expect(typeof result.json?.featureCodeState).toBe("string");
    return result.json?.featureCodeState;
  };

  it("invalidates coverage when only an imported merge result changes", async () => {
    const { clone } = withOrigin("coverage-imported-merge");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { "feature.txt": "feature\n" }, "feature");
    git(clone, "switch", "-q", "-c", "side", "origin/dev");
    commit(clone, { "side.txt": "side\n" }, "side");
    git(clone, "switch", "-q", "feat/1-x");
    expect(git(clone, "merge", "-q", "--no-ff", "-m", "feature merge", "side").ok).toBe(true);
    const ancestors = git(clone, "rev-list", "--no-merges", "origin/dev..HEAD").out;
    const before = await coverage(clone);
    write(clone, "merge-only.txt", "feature semantics introduced only by the merge\n");
    expect(git(clone, "add", "merge-only.txt").ok).toBe(true);
    expect(git(clone, "commit", "-q", "--amend", "--no-edit").ok).toBe(true);
    expect(git(clone, "rev-list", "--no-merges", "origin/dev..HEAD").out).toBe(ancestors);
    expect(await coverage(clone)).not.toBe(before);
  });

  it("retains coverage across proven automatic dev integration and bookkeeping", async () => {
    const { origin, clone } = withOrigin("coverage-base-only");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { "feature.txt": "feature\n" }, "feature");
    const before = await coverage(clone);
    commit(clone, { "docs/plans/202611/logs/1-x/status.jsonl": "{}\n" }, "bookkeeping");
    expect(await coverage(clone)).toBe(before);
    landOnDev(origin, { "base-only.txt": "new base content\n" });
    expect(git(clone, "fetch", "-q", "origin", "dev").ok).toBe(true);
    expect(git(clone, "merge", "-q", "--no-ff", "-m", "integrate dev", "origin/dev").ok).toBe(true);
    expect(await coverage(clone)).toBe(before);
    git(clone, "switch", "-q", "-c", "imported", "origin/dev");
    commit(clone, { "imported-feature.txt": "new feature\n" }, "imported feature");
    git(clone, "switch", "-q", "feat/1-x");
    expect(git(clone, "merge", "-q", "--no-ff", "-m", "import feature", "imported").ok).toBe(true);
    expect(await coverage(clone)).not.toBe(before);
  });

  it("invalidates coverage for feature content resolved inside a dev merge", async () => {
    const { origin, clone } = withOrigin("coverage-resolved-dev");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    write(clone, "src.txt", "feature version\n");
    git(clone, "add", "src.txt");
    git(clone, "commit", "-q", "-m", "feature");
    const before = await coverage(clone);
    landOnDev(origin, { "src.txt": "dev version\n" });
    git(clone, "fetch", "-q", "origin", "dev");
    expect(git(clone, "merge", "--no-ff", "-m", "integrate dev", "origin/dev").ok).toBe(false);
    write(clone, "src.txt", "resolved feature semantics\n");
    git(clone, "add", "src.txt");
    expect(git(clone, "commit", "-q", "--no-edit").ok).toBe(true);
    expect(await coverage(clone)).not.toBe(before);
  });
});

describe("branches sync feature reconciliation", { timeout: GIT_TIMEOUT }, () => {
  function published(name: string) {
    const { origin, clone } = withOrigin(name);
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { "feature.txt": "shared\n" }, "feat: shared work");
    expect(git(clone, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
    const other = tmp(`${name}-cloud`);
    expect(git(other, "clone", "-q", "-b", "feat/1-x", origin, ".").ok).toBe(true);
    return { origin, clone, other };
  }

  function cloudCommit(other: string, files: Record<string, string>) {
    commit(other, files, "feat: cloud work");
    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
    return sha(other);
  }

  const reconcile = (cwd: string, ...flags: string[]) =>
    run(cwd, ["sync", "--reconcile-feature", "--fid=1-x", ...flags]);

  it("reconciles with tracked workflow bookkeeping but refuses unrelated dirty code", async () => {
    const status = "docs/plans/202611/logs/1-x/status.jsonl";
    const clean = published("feature-run-bookkeeping");
    commit(clean.clone, { [status]: '{"type":"workflow-started"}\n' }, "docs: run");
    const cloud = cloudCommit(clean.other, { "cloud.txt": "cloud work\n" });
    fs.appendFileSync(path.join(clean.clone, status), '{"type":"runtime-resolved"}\n');
    const result = await reconcile(clean.clone, `--file=${status}`);
    expect(result.code, result.err).toBe(0);
    expect(git(clean.clone, "merge-base", "--is-ancestor", cloud, "HEAD").ok).toBe(true);
    expect(read(clean.clone, status)).toContain('"runtime-resolved"');
    expect(git(clean.clone, "status", "--porcelain").out).toBe(`M ${status}`);
    expect(git(clean.clone, "show", `HEAD:${status}`).out).toContain('"runtime-resolved"');
    expect(git(clean.clone, "log", "-2", "--format=%s").out).not.toMatch(/\[skip ci\]/i);

    const dirty = published("feature-run-dirty-code");
    commit(dirty.clone, { [status]: '{"type":"workflow-started"}\n' }, "docs: run");
    fs.appendFileSync(path.join(dirty.clone, status), '{"type":"runtime-resolved"}\n');
    write(dirty.clone, "src.txt", "uncommitted code\n");
    expect(git(dirty.clone, "add", "src.txt").ok).toBe(true);
    const before = sha(dirty.clone);
    const index = git(dirty.clone, "diff", "--cached", "--binary").out;
    const refused = await reconcile(dirty.clone, `--file=${status}`);
    expect(refused.code).not.toBe(0);
    expect(sha(dirty.clone)).toBe(before);
    expect(read(dirty.clone, status)).toContain('"runtime-resolved"');
    expect(git(dirty.clone, "diff", "--cached", "--binary").out).toBe(index);
    expect(read(dirty.clone, "src.txt")).toBe("uncommitted code\n");
  });

  it("continues only the explicitly recorded target through the public merge command", async () => {
    const { clone, other } = published("feature-public-target");
    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop");
    const remote = cloudCommit(other, { "src.txt": "cloud\n" });
    expect((await reconcile(clone)).code).toBe(24);
    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
    const wrong = await run(clone, ["sync", "--merge", "--target=origin/dev"]);
    expect(wrong.code).not.toBe(0);
    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
    write(clone, "src.txt", "laptop\ncloud\n");
    expect(git(clone, "add", "src.txt").ok).toBe(true);
    const result = await run(clone, ["sync", "--merge", `--target=${remote}`, "--fid=1-x"]);
    expect(result.code, result.err).toBe(0);
    expect(result.json).toMatchObject({ target: remote, outcome: "merged" });
    expect(sha(clone, "HEAD^2")).toBe(remote);
    expect(git(clone, "rev-parse", "--verify", "MERGE_HEAD").ok).toBe(false);
    expect(read(clone, "src.txt")).toBe("laptop\ncloud\n");
  });

  it("fetches the unseen feature head before classifying the base", async () => {
    const { clone, other } = published("feature-unseen");
    git(clone, "config", "remote.origin.fetch", "+refs/heads/dev:refs/remotes/origin/dev");
    const remote = cloudCommit(other, { "cloud.txt": "remote only\n" });
    expect(git(clone, "cat-file", "-e", remote).ok).toBe(false);
    const result = await reconcile(clone, `--head=${remote}`);
    expect(result.code, result.err).toBe(0);
    expect(result.json).toMatchObject({ head: remote, basePath: "A" });
    expect(sha(clone)).toBe(remote);
    expect(read(clone, "cloud.txt")).toBe("remote only\n");
  });

  it("fast forwards the feature before either base path is chosen", async () => {
    const a = published("feature-path-a");
    const aTip = cloudCommit(a.other, { "cloud.txt": "cloud A\n" });
    const pathA = await reconcile(a.clone);
    expect(pathA.code, pathA.err).toBe(0);
    expect(pathA.json).toMatchObject({ basePath: "A", head: aTip });
    expect(sha(a.clone)).toBe(aTip);

    const b = published("feature-path-b");
    const bTip = cloudCommit(b.other, { "cloud.txt": "cloud B\n" });
    landOnDev(b.origin, { "dev.txt": "dev advanced\n" });
    const pathB = await reconcile(b.clone);
    expect(pathB.code, pathB.err).toBe(0);
    expect(pathB.json).toMatchObject({ basePath: "B", head: bTip });
    expect(sha(b.clone)).toBe(bTip);
    expect(read(b.clone, "cloud.txt")).toBe("cloud B\n");
  });

  it("merges divergent feature tips without rebasing either side", async () => {
    const { clone, other } = published("feature-diverged");
    commit(clone, { "laptop.txt": "local only\n" }, "feat: laptop work");
    const local = sha(clone);
    git(other, "switch", "-q", "-c", "cloud-side");
    commit(other, { "cloud.txt": "cloud side\n" }, "feat: cloud side");
    const side = sha(other);
    git(other, "switch", "-q", "feat/1-x");
    expect(git(other, "merge", "--no-ff", "-m", "feat: retain cloud merge", "cloud-side").ok).toBe(
      true,
    );
    const remote = sha(other);
    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
    const result = await reconcile(clone);
    expect(result.code, result.err).toBe(0);
    expect(git(clone, "merge-base", "--is-ancestor", local, "HEAD").ok).toBe(true);
    expect(git(clone, "merge-base", "--is-ancestor", remote, "HEAD").ok).toBe(true);
    expect(git(clone, "merge-base", "--is-ancestor", side, "HEAD").ok).toBe(true);
    expect(git(clone, "rev-list", "--parents", "-1", "HEAD").out.split(" ")).toHaveLength(3);
    expect(read(clone, "laptop.txt")).toBe("local only\n");
    expect(read(clone, "cloud.txt")).toBe("cloud side\n");
    expect(result.json?.head).toBe(sha(clone));
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("continues the feature merge before starting a dev merge", async () => {
    const { origin, clone, other } = published("feature-continue");
    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop edit");
    const local = sha(clone);
    const remote = cloudCommit(other, { "src.txt": "cloud\n" });
    landOnDev(origin, { "dev.txt": "new base\n" });
    const first = await reconcile(clone);
    expect(first.code).toBe(24);
    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
    expect(git(clone, "merge-base", "--is-ancestor", "origin/dev", "HEAD").ok).toBe(false);
    write(clone, "src.txt", "code v0\nlaptop\ncloud\n");
    expect(git(clone, "add", "src.txt").ok).toBe(true);
    const continued = await reconcile(clone);
    expect(continued.code, continued.err).toBe(0);
    expect(git(clone, "rev-parse", "HEAD^1").out).toBe(local);
    expect(git(clone, "rev-parse", "HEAD^2").out).toBe(remote);
    expect(fs.existsSync(path.join(clone, ".git/MERGE_HEAD"))).toBe(false);
    expect(continued.json).toMatchObject({ basePath: "B", head: sha(clone) });
    const integrated = await run(clone, ["sync", "--merge", "--fid=1-x"]);
    expect(integrated.code, integrated.err).toBe(0);
    expect(git(clone, "merge-base", "--is-ancestor", "origin/dev", "HEAD").ok).toBe(true);
    expect(read(clone, "src.txt")).toBe("code v0\nlaptop\ncloud\n");
    expect(read(clone, "dev.txt")).toBe("new base\n");
  });

  it("publishes local code with a CI running head before bookkeeping", async () => {
    const a = published("feature-publish-a");
    commit(a.clone, { "local.ts": "export const local = true;\n" }, "feat: laptop code");
    commit(a.clone, { "docs/testing.md": "notes\n" }, "docs: notes [skip ci]");
    const pathA = await reconcile(a.clone);
    expect(pathA.code, pathA.err).toBe(0);
    expect(git(a.clone, "log", "-1", "--format=%s").out).not.toMatch(/\[(?:skip ci|ci skip)\]/i);
    expect((await run(a.clone, ["push", "--mode=plain"])).code).toBe(0);
    expect(sha(a.origin, "refs/heads/feat/1-x")).toBe(sha(a.clone));
    expect(git(a.origin, "show", "refs/heads/feat/1-x:local.ts").out).toBe(
      "export const local = true;",
    );

    const b = published("feature-publish-b");
    commit(b.clone, { "local.ts": "export const local = true;\n" }, "feat: laptop code");
    commit(b.clone, { "docs/testing.md": "notes\n" }, "docs: notes [skip ci]");
    landOnDev(b.origin, { "dev.txt": "advanced\n" });
    const pathB = await reconcile(b.clone);
    expect(pathB.code, pathB.err).toBe(0);
    expect(pathB.json?.basePath).toBe("B");
    expect(git(b.clone, "log", "-1", "--format=%s").out).not.toMatch(/\[(?:skip ci|ci skip)\]/i);
    expect((await run(b.clone, ["push", "--mode=plain"])).code).toBe(0);
    expect(sha(b.origin, "refs/heads/feat/1-x")).toBe(sha(b.clone));
  });

  it("refuses feature reconciliation without losing work when fetch or merge fails", async () => {
    const unavailable = published("feature-fetch-failed");
    const original = sha(unavailable.clone);
    git(
      unavailable.clone,
      "remote",
      "set-url",
      "origin",
      path.join(unavailable.clone, "absent.git"),
    );
    const fetchFailed = await reconcile(unavailable.clone);
    expect(fetchFailed.code).not.toBe(0);
    expect(fetchFailed.err).toMatch(/fetch.*failed|cannot fetch/i);
    expect(sha(unavailable.clone)).toBe(original);
    expect(git(unavailable.clone, "status", "--porcelain").out).toBe("");

    const unknown = published("feature-unknown-head");
    const unknownBefore = sha(unknown.clone);
    const unreadHead = await reconcile(
      unknown.clone,
      "--head=0000000000000000000000000000000000000000",
    );
    expect(unreadHead.code).not.toBe(0);
    expect(unreadHead.err).toMatch(/commit|head|resolve|ref/i);
    expect(sha(unknown.clone)).toBe(unknownBefore);

    const dirty = published("feature-dirty");
    const dirtyBefore = sha(dirty.clone);
    const cloud = cloudCommit(dirty.other, { "cloud.txt": "new cloud work\n" });
    write(dirty.clone, "src.txt", "uncommitted work\n");
    const dirtyResult = await reconcile(dirty.clone);
    expect(dirtyResult.code).not.toBe(0);
    expect(dirtyResult.err).toMatch(/dirty|uncommitted|commit.*work/i);
    expect(sha(dirty.clone)).toBe(dirtyBefore);
    expect(read(dirty.clone, "src.txt")).toBe("uncommitted work\n");
    expect(sha(dirty.origin, "refs/heads/feat/1-x")).toBe(cloud);

    const conflicted = published("feature-conflict");
    commit(conflicted.clone, { "src.txt": "laptop\n" }, "feat: local edit");
    const local = sha(conflicted.clone);
    const remote = cloudCommit(conflicted.other, { "src.txt": "cloud\n" });
    const pending = await reconcile(conflicted.clone);
    expect(pending.code).toBe(24);
    expect(sha(conflicted.clone)).toBe(local);
    expect(git(conflicted.clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
    expect(read(conflicted.clone, "src.txt")).toContain("<<<<<<<");
    expect(sha(conflicted.origin, "refs/heads/feat/1-x")).toBe(remote);
  });

  function unpublishedDev(name: string, diverged = false) {
    const f = published(name);
    git(f.clone, "switch", "-q", "dev");
    commit(f.clone, { "unpublished.txt": "belongs to dev\n" }, "feat: unpublished dev work");
    const inherited = sha(f.clone);
    git(f.clone, "switch", "-q", "feat/1-x");
    if (diverged) commit(f.clone, { "laptop.txt": "independent laptop work\n" }, "feat: laptop");
    const local = sha(f.clone);
    const importDev = () => {
      expect(git(f.other, "fetch", "-q", f.clone, "dev").ok).toBe(true);
      expect(git(f.other, "merge", "--no-edit", "FETCH_HEAD").ok).toBe(true);
      expect(git(f.other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
      return sha(f.other);
    };
    return { ...f, inherited, local, importDev };
  }

  it("refuses remote feature work that imports unpublished local dev ancestry", async () => {
    const ahead = unpublishedDev("remote-inherited-ahead");
    const aheadRemote = ahead.importDev();
    const aheadResult = await reconcile(ahead.clone);
    expect(aheadResult.code).not.toBe(0);
    expect(aheadResult.err).toContain(ahead.inherited.slice(0, 7));
    expect(aheadResult.err).toMatch(/unpublished|unpushed/);
    expect(sha(ahead.clone)).toBe(ahead.local);
    expect(sha(ahead.origin, "refs/heads/feat/1-x")).toBe(aheadRemote);
    expect(fs.existsSync(path.join(ahead.clone, "unpublished.txt"))).toBe(false);

    const diverged = unpublishedDev("remote-inherited-diverged", true);
    const divergedRemote = diverged.importDev();
    const divergedResult = await reconcile(diverged.clone);
    expect(divergedResult.code).not.toBe(0);
    expect(divergedResult.err).toContain(diverged.inherited.slice(0, 7));
    expect(divergedResult.err).toMatch(/unpublished|unpushed/);
    expect(sha(diverged.clone)).toBe(diverged.local);
    expect(sha(diverged.origin, "refs/heads/feat/1-x")).toBe(divergedRemote);
    expect(read(diverged.clone, "laptop.txt")).toBe("independent laptop work\n");
  });

  it("rechecks inherited dev work when a retry observes a new feature candidate", async () => {
    const f = unpublishedDev("remote-inherited-retry");
    const eligible = await reconcile(f.clone);
    expect(eligible.code, eligible.err).toBe(0);
    expect(sha(f.clone)).toBe(f.local);
    const remote = f.importDev();
    const retry = await reconcile(f.clone);
    expect(retry.code).not.toBe(0);
    expect(retry.err).toContain(f.inherited.slice(0, 7));
    expect(retry.err).toMatch(/unpublished|unpushed/);
    expect(sha(f.clone)).toBe(f.local);
    expect(sha(f.origin, "refs/heads/feat/1-x")).toBe(remote);
    expect(fs.existsSync(path.join(f.clone, "unpublished.txt"))).toBe(false);
  });

  const FEATURE_SENTINEL = "docs/plans/202611/logs/1-x/.rebase-failed";

  it("--reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24)", async () => {
    const { clone, other } = published("feature-sentinel-pending");
    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop edit");
    const local = sha(clone);
    const remote = cloudCommit(other, { "src.txt": "cloud\n" });
    const pending = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
    expect(pending.code).toBe(24);
    expect(pending.json).toMatchObject({
      outcome: "pending",
      merged: false,
      pending: ["src.txt"],
      target: remote,
      remoteHead: remote,
      head: local,
      sentinel: FEATURE_SENTINEL,
    });
    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
    expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(true);
  });

  it("--reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused", async () => {
    const lockfile = "uv.lock";
    const tool = LOCKFILE_REGENERATE[lockfile]![0]!;
    const bin = stubBin({ [tool]: "exit 1" });
    const diverged = published("feature-sentinel-refused-merge");
    commit(diverged.clone, { [lockfile]: "laptop pin\n" }, "feat: laptop pin");
    const local = sha(diverged.clone);
    const remote = cloudCommit(diverged.other, { [lockfile]: "cloud pin\n" });
    const refusedMerge = await run(
      diverged.clone,
      ["sync", "--reconcile-feature", "--fid=1-x", `--sentinel=${FEATURE_SENTINEL}`],
      { PATH: withBin(bin) },
    );
    expect(refusedMerge.code).toBe(11);
    expect(refusedMerge.json).toMatchObject({
      outcome: "refused",
      merged: false,
      aborted: true,
      head: local,
      remoteHead: remote,
      target: remote,
      sentinel: FEATURE_SENTINEL,
    });
    expect(fs.existsSync(path.join(diverged.clone, ".git/MERGE_HEAD"))).toBe(false);
    expect(fs.existsSync(path.join(diverged.clone, FEATURE_SENTINEL))).toBe(true);

    const dirty = published("feature-sentinel-refused-precheck");
    const dirtyBefore = sha(dirty.clone);
    write(dirty.clone, "src.txt", "uncommitted work\n");
    const precheck = await reconcile(dirty.clone, `--sentinel=${FEATURE_SENTINEL}`);
    expect(precheck.code).toBe(EXIT_REFUSED);
    expect(sha(dirty.clone)).toBe(dirtyBefore);
    expect(read(dirty.clone, "src.txt")).toBe("uncommitted work\n");
    expect(fs.existsSync(path.join(dirty.clone, FEATURE_SENTINEL))).toBe(true);
  });

  it("--reconcile-feature clears a stale --sentinel and emits sentinel null when clean", async () => {
    const { clone, other } = published("feature-sentinel-clean");
    const remote = cloudCommit(other, { "cloud.txt": "cloud clean\n" });
    write(clone, FEATURE_SENTINEL, "");
    const result = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
    expect(result.code, result.err).toBe(0);
    expect(result.json).toMatchObject({
      head: remote,
      reconciledHead: remote,
      remoteHead: remote,
      basePath: "A",
      sentinel: null,
    });
    expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(false);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25)", async () => {
    const { clone, other } = published("feature-sentinel-generate-fail");
    commit(
      clone,
      {
        "package.json": JSON.stringify({
          name: "x",
          scripts: { "bkit:generate": 'node -e "process.exit(1)"' },
        }),
      },
      "chore: failing generate script",
    );
    const remote = cloudCommit(other, { "cloud.txt": "cloud work\n" });
    const r = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
    expect(r.code).toBe(25);
    expect(r.json).toMatchObject({
      outcome: "merged",
      merged: true,
      generated: false,
      remoteHead: remote,
      target: remote,
      sentinel: FEATURE_SENTINEL,
    });
    expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(true);
  });

  it("--reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry", async () => {
    const remoteCase = unpublishedDev("remote-inherited-sentinel");
    const remoteHead = remoteCase.importDev();
    const remoteRefused = await reconcile(remoteCase.clone, `--sentinel=${FEATURE_SENTINEL}`);
    expect(remoteRefused.code).toBe(7);
    expect(remoteRefused.err).toContain(remoteCase.inherited.slice(0, 7));
    expect(remoteRefused.err).toMatch(/unpublished|unpushed/);
    expect(sha(remoteCase.clone)).toBe(remoteCase.local);
    expect(sha(remoteCase.origin, "refs/heads/feat/1-x")).toBe(remoteHead);
    expect(fs.existsSync(path.join(remoteCase.clone, FEATURE_SENTINEL))).toBe(true);

    const localCase = unpublishedDev("local-inherited-sentinel");
    expect(git(localCase.clone, "merge", "--no-edit", "dev").ok).toBe(true);
    const localHead = sha(localCase.clone);
    const localRefused = await reconcile(localCase.clone, `--sentinel=${FEATURE_SENTINEL}`);
    expect(localRefused.code).toBe(7);
    expect(localRefused.err).toContain(localCase.inherited.slice(0, 7));
    expect(localRefused.err).toMatch(/unpublished|unpushed/);
    expect(sha(localCase.clone)).toBe(localHead);
    expect(fs.existsSync(path.join(localCase.clone, FEATURE_SENTINEL))).toBe(true);
  });

  it("--reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out", async () => {
    const { clone, other } = published("feature-sentinel-leaf-link");
    const outside = tmp("feature-sentinel-leaf-outside");
    const victim = path.join(outside, "victim.txt");
    fs.writeFileSync(victim, "precious content\n");
    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop edit");
    // The remote feature commit conflicts on src.txt and adds the marker path as a link out of the repository.
    fs.appendFileSync(path.join(other, "src.txt"), "cloud\n");
    fs.mkdirSync(path.dirname(path.join(other, FEATURE_SENTINEL)), { recursive: true });
    fs.symlinkSync(victim, path.join(other, FEATURE_SENTINEL));
    git(other, "add", "-A");
    expect(git(other, "commit", "-q", "-m", "feat: cloud work with link").ok).toBe(true);
    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);

    const pending = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);

    expect(pending.code, pending.err).toBe(24);
    expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n");
  });

  it("--reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel", async () => {
    const { clone, other } = published("feature-sentinel-leaf-link-inside");
    commit(clone, { "src.txt": "laptop\n", ".gitignore": "local.env\n" }, "feat: laptop edit");
    fs.writeFileSync(path.join(clone, "local.env"), "precious content\n");
    // The remote feature commit conflicts on src.txt and adds the marker path as a link to local.env.
    fs.appendFileSync(path.join(other, "src.txt"), "cloud\n");
    fs.mkdirSync(path.dirname(path.join(other, FEATURE_SENTINEL)), { recursive: true });
    fs.symlinkSync(
      path.relative(path.dirname(FEATURE_SENTINEL), "local.env"),
      path.join(other, FEATURE_SENTINEL),
    );
    git(other, "add", "-A");
    expect(git(other, "commit", "-q", "-m", "feat: cloud work with inside link").ok).toBe(true);
    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);

    const pending = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);

    expect(pending.code, pending.err).toBe(24);
    expect(fs.readFileSync(path.join(clone, "local.env"), "utf-8")).toBe("precious content\n");
  });

  /** A folder mode does not stop root from writing, so the read-only fixture needs a non-root user. */
  const unlessRoot = async (fn: () => Promise<void>): Promise<void> => {
    if (process.getuid?.() === 0) return;
    await fn();
  };

  it("sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation", async () => {
    await unlessRoot(async () => {
      const { clone } = published("feature-sentinel-error-dirty");
      const readOnly = path.join(clone, "read-only-logs");
      fs.mkdirSync(readOnly, { recursive: true });
      fs.chmodSync(readOnly, 0o555);
      write(clone, "src.txt", "uncommitted work\n");
      try {
        const refused = await reconcile(clone, "--sentinel=read-only-logs/.rebase-failed");
        expect(refused.code, refused.err).toBe(EXIT_REFUSED);
        expect(typeof refused.json?.sentinelError).toBe("string");
        expect(String(refused.json?.sentinelError)).not.toBe("");
        expect(refused.json?.sentinel).toBeNull();
        expect(fs.existsSync(path.join(readOnly, ".rebase-failed"))).toBe(false);
      } finally {
        fs.chmodSync(readOnly, 0o755);
      }
    });
  });

  it("sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work", async () => {
    await unlessRoot(async () => {
      const f = unpublishedDev("feature-sentinel-error-unpublished");
      expect(git(f.clone, "merge", "--no-edit", "dev").ok).toBe(true);
      const readOnly = path.join(f.clone, "read-only-logs");
      fs.mkdirSync(readOnly, { recursive: true });
      fs.chmodSync(readOnly, 0o555);
      try {
        const refused = await reconcile(f.clone, "--sentinel=read-only-logs/.rebase-failed");
        expect(refused.code, refused.err).not.toBe(0);
        expect(refused.err).toMatch(/unpublished|unpushed/);
        expect(typeof refused.json?.sentinelError).toBe("string");
        expect(String(refused.json?.sentinelError)).not.toBe("");
        expect(refused.json?.sentinel).toBeNull();
        expect(fs.existsSync(path.join(readOnly, ".rebase-failed"))).toBe(false);
      } finally {
        fs.chmodSync(readOnly, 0o755);
      }
    });
  });
});

describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
  function feature(name: string) {
    const { origin, clone } = withOrigin(name);
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { "a.txt": "a\n" }, "feat: work");
    return { origin, clone };
  }

  it("Path A when origin/dev is an ancestor of HEAD", async () => {
    const { clone } = feature("sync-a");
    const r = await run(clone, ["sync"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      branch: "feat/1-x",
      basePath: "A",
      behind: 0,
      docsBehind: 0,
      merged: false,
    });
  });

  it("Path B once dev moved; --head checks a given commit", async () => {
    const { origin, clone } = feature("sync-b");
    const entry = sha(clone);
    landOnDev(origin, { "src.txt": "moved\n" });
    const r = await run(clone, ["sync", `--head=${entry}`]);
    expect(r.json).toMatchObject({ head: entry, basePath: "B", behind: 1, docsBehind: 0 });
  });

  it("Path B once dev moved, from a clone whose fetch refspec omits dev", async () => {
    const { origin, clone } = feature("sync-narrow");
    git(clone, "config", "remote.origin.fetch", "+refs/heads/main:refs/remotes/origin/main");
    landOnDev(origin, { "src.txt": "moved\n" });
    const r = await run(clone, ["sync"]);
    expect(r.json).toMatchObject({ basePath: "B", behind: 1 });
  });

  it("--merge-docs merges dev when docs/ is behind", async () => {
    const { origin, clone } = feature("sync-merge");
    landOnDev(origin, { "docs/testing.md": "dev docs\n" });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ docsBehind: 1, merged: true, resolved: [] });
    expect(read(clone, "docs/testing.md")).toBe("testing v0\ndev docs\n");
    expect(r.json?.head).toBe(sha(clone));
    // A docs merge may carry dev's code, so its commit is a plain code commit: no [skip ci].
    expect(subject(clone)).toBe("chore(1-x): merge dev");
  });

  it("--merge-docs merges dev when only a ledger outside docs/ moved on dev", async () => {
    const { origin, clone } = feature("sync-ledger-only");
    landOnDev(origin, { ".bkit/issues.jsonl": '{"key":"I1"}\n' });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ behind: 1, docsBehind: 1, merged: true });
    expect(read(clone, ".bkit/issues.jsonl")).toBe('{"key":"I1"}\n');
  });

  /** A feature branch declaring bkit:generate as `body`, with dev's docs/ one commit ahead. */
  function withGenerate(name: string, body: string) {
    const { origin, clone } = feature(name);
    commit(
      clone,
      { "package.json": JSON.stringify({ name: "x", scripts: { "bkit:generate": body } }) },
      "chore: generate script",
    );
    landOnDev(origin, { "docs/testing.md": "dev docs\n" });
    return clone;
  }

  it("--merge-docs runs a declared bkit:generate after the merge and commits its output", async () => {
    const clone = withGenerate(
      "sync-generate",
      "node -e \"require('fs').writeFileSync('docs/gen.md','gen\\\\n')\"",
    );
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ merged: true, generated: true, head: sha(clone) });
    expect(read(clone, "docs/gen.md")).toBe("gen\n");
    expect(git(clone, "log", "-1", "--format=%s").out).toBe(
      "chore(1-x): regenerate after merging dev",
    );
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge-docs commits only what bkit:generate changed; other uncommitted work stays out", async () => {
    const clone = withGenerate(
      "sync-generate-dirty",
      "node -e \"require('fs').writeFileSync('docs/gen.md','gen\\\\n')\"",
    );
    write(clone, "notes.txt", "wip\n");
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ merged: true, generated: true, head: sha(clone) });
    expect(git(clone, "show", "--name-only", "--format=", "HEAD").out).toBe("docs/gen.md");
    expect(git(clone, "status", "--porcelain").out).toBe("?? notes.txt");
  });

  it("--merge-docs exits 25 when bkit:generate fails after the merge, logging its output", async () => {
    const clone = withGenerate("sync-generate-fail", "echo 'snapshot gen.md is stale' >&2; exit 3");
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(25);
    expect(r.json).toMatchObject({ merged: true, generated: false });
    expect(r.err).toContain("exited 3 after the merge");
    expect(r.err).toContain("snapshot gen.md is stale");
  });

  it("--merge-docs skips an empty bkit:generate script", async () => {
    const clone = withGenerate("sync-generate-empty", "");
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ merged: true, generated: null });
  });

  it("--merge-docs leaves the branch alone when only code moved on dev", async () => {
    const { origin, clone } = feature("sync-codeonly");
    const before = sha(clone);
    landOnDev(origin, { "src.txt": "moved\n" });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.json).toMatchObject({ behind: 1, docsBehind: 0, merged: false });
    expect(sha(clone)).toBe(before);
  });

  it("--merge-docs never merges on dev itself", async () => {
    const { origin, clone } = withOrigin("sync-ondev");
    landOnDev(origin, { "docs/testing.md": "dev docs\n" });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.json).toMatchObject({ branch: "dev", docsBehind: 1, merged: false });
  });

  it("--merge-docs takes dev's side for a conflicted docs/ file", async () => {
    const { origin, clone } = feature("sync-docs-conflict");
    commit(clone, { "docs/testing.md": "branch docs\n" }, "docs: branch");
    landOnDev(origin, { "docs/testing.md": "dev docs\n" });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      merged: true,
      resolved: [{ path: "docs/testing.md", how: "dev" }],
    });
    expect(read(clone, "docs/testing.md")).toBe("testing v0\ndev docs\n");
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge-docs unions a conflicted ledger instead of dropping the branch's rows", async () => {
    // Ledgers union, unlike "prefer dev for docs/": every row this branch appended survives.
    const { origin, clone } = feature("sync-ledger");
    commit(clone, { "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' }, "docs: branch row");
    landOnDev(origin, { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ resolved: [{ path: "docs/knowledge.jsonl", how: "union" }] });
    const keys = read(clone, "docs/knowledge.jsonl")
      .split("\n")
      .filter(Boolean)
      .map((l) => (JSON.parse(l) as { key: string }).key);
    expect(keys.sort()).toEqual(["A", "B", "C"]);
  });

  it("--merge-docs aborts (11) on a conflict outside docs/", async () => {
    const { origin, clone } = feature("sync-code-conflict");
    commit(clone, { "src.txt": "branch\n" }, "feat: code");
    const before = sha(clone);
    landOnDev(origin, { "src.txt": "dev\n", "docs/testing.md": "dev docs\n" });
    const r = await run(clone, ["sync", "--merge-docs"]);
    expect(r.code).toBe(11);
    expect(sha(clone)).toBe(before);
    expect(fs.existsSync(path.join(clone, ".git/MERGE_HEAD"))).toBe(false);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  // --- --merge: ship Step 4 ---

  const MERGE_MSG = "chore(1-x): merge dev";
  const SENTINEL = "docs/plans/202610/logs/1-x/.rebase-failed";
  const subject = (cwd: string, rev = "HEAD") => git(cwd, "log", "-1", "--format=%s", rev).out;
  const inMerge = (cwd: string) => fs.existsSync(path.join(cwd, ".git/MERGE_HEAD"));
  const ledgerKeys = (cwd: string, rel: string) =>
    read(cwd, rel)
      .split("\n")
      .filter(Boolean)
      .map((l) => (JSON.parse(l) as { key: string }).key)
      .sort();

  it("--merge merges dev into the feature branch with a merge commit, never a rebase", async () => {
    const { origin, clone } = feature("merge-clean");
    const own = sha(clone);
    landOnDev(origin, { "src.txt": "moved\n" });
    const r = await run(clone, ["sync", "--merge"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      basePath: "B",
      behind: 1,
      merged: true,
      outcome: "merged",
      carried: null,
      resolved: [],
      pending: [],
      aborted: false,
      sentinel: null,
      generated: null,
      head: sha(clone),
    });
    expect(subject(clone)).toBe(MERGE_MSG);
    // The merge carries dev's code, and the pre-push hook refuses a skip-token head that
    // carries code while the PR is open.
    expect(git(clone, "log", "-1", "--format=%B").out).not.toMatch(/\[skip ci\]/i);
    // A merge keeps the branch's own commit as first parent; a rebase would rewrite it.
    expect(sha(clone, "HEAD^1")).toBe(own);
    expect(git(clone, "merge-base", "--is-ancestor", "origin/dev", "HEAD").ok).toBe(true);
    expect(read(clone, "src.txt")).toBe("code v0\nmoved\n");
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel", async () => {
    const { clone } = feature("merge-current");
    const before = sha(clone);
    write(clone, SENTINEL, "");
    const r = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      basePath: "A",
      merged: false,
      outcome: "current",
      head: before,
      sentinel: null,
    });
    expect(sha(clone)).toBe(before);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(false);
  });

  it("--merge commits the run's uncommitted work first, so a ledger dev also appended to can merge", async () => {
    // Ship keeps status.jsonl uncommitted until Step 8; a merge refuses to overwrite it.
    const { origin, clone } = feature("merge-carry");
    const status = "docs/plans/202610/logs/1-x/status.jsonl";
    commit(
      clone,
      { [status]: '{"type":"workflow-started","workflow":"build"}\n' },
      "build: status",
    );
    landOnDev(origin, { [status]: '{"type":"workflow-failed","workflow":"ship"}\n' });
    fs.appendFileSync(path.join(clone, status), '{"type":"workflow-started","workflow":"ship"}\n');
    write(clone, "docs/plans/202610/logs/1-x/ship-output.md", "log\n");
    const r = await run(clone, ["sync", "--merge", "--fid=1-x"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      merged: true,
      outcome: "merged",
      resolved: [{ path: status, how: "union" }],
      carried: sha(clone, "HEAD^1"),
    });
    expect(subject(clone)).toBe(MERGE_MSG);
    expect(subject(clone, "HEAD^1")).toBe("chore(1-x): carry uncommitted work before merging dev");
    expect(read(clone, status).split("\n").filter(Boolean)).toHaveLength(3);
    expect(read(clone, "docs/plans/202610/logs/1-x/ship-output.md")).toBe("log\n");
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge regenerates a conflicted lockfile from dev's copy", async () => {
    const lockfile = "uv.lock";
    const tool = LOCKFILE_REGENERATE[lockfile]![0]!;
    const bin = stubBin({ [tool]: `echo "# regenerated" >> ${lockfile}` });
    const { origin, clone } = feature("merge-lockfile");
    commit(clone, { [lockfile]: "feat pin\n" }, "feat: pin");
    landOnDev(origin, { [lockfile]: "dev pin\n" });
    const r = await run(clone, ["sync", "--merge"], { PATH: withBin(bin) });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "merged",
      resolved: [{ path: lockfile, how: "lockfile" }],
    });
    expect(read(clone, lockfile)).toBe("dev pin\n# regenerated\n");
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge leaves a code conflict for a hand resolution (24) and completes once it is staged", async () => {
    const { origin, clone } = feature("merge-pending");
    commit(
      clone,
      { "src.txt": "branch\n", "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' },
      "feat: code + row",
    );
    landOnDev(origin, { "src.txt": "dev\n", "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' });
    const first = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(first.code).toBe(24);
    expect(first.json).toMatchObject({
      outcome: "pending",
      merged: false,
      pending: ["src.txt"],
      resolved: [{ path: "docs/knowledge.jsonl", how: "union" }],
      aborted: false,
      sentinel: SENTINEL,
    });
    expect(inMerge(clone)).toBe(true);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
    expect(first.err).toContain("PENDING src.txt");
    // Run again with nothing resolved: still pending, merge still in progress.
    const again = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(again.code).toBe(24);
    expect(again.json).toMatchObject({
      outcome: "pending",
      pending: ["src.txt"],
      sentinel: SENTINEL,
    });
    expect(inMerge(clone)).toBe(true);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
    // The hand resolution: fix the file, stage it, run again.
    write(clone, "src.txt", "code v0\nbranch\ndev\n");
    git(clone, "add", "src.txt");
    const done = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(done.code).toBe(0);
    expect(done.json).toMatchObject({
      outcome: "merged",
      merged: true,
      pending: [],
      sentinel: null,
      head: sha(clone),
    });
    expect(inMerge(clone)).toBe(false);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(false);
    expect(subject(clone)).toBe(MERGE_MSG);
    expect(read(clone, "src.txt")).toBe("code v0\nbranch\ndev\n");
    expect(ledgerKeys(clone, "docs/knowledge.jsonl")).toEqual(["A", "B", "C"]);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails", async () => {
    const lockfile = "uv.lock";
    const tool = LOCKFILE_REGENERATE[lockfile]![0]!;
    const bin = stubBin({ [tool]: "exit 1" });
    const { origin, clone } = feature("merge-refuse");
    commit(clone, { [lockfile]: "feat pin\n" }, "feat: pin");
    const before = sha(clone);
    landOnDev(origin, { [lockfile]: "dev pin\n" });
    const r = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`], {
      PATH: withBin(bin),
    });
    expect(r.code).toBe(11);
    expect(r.json).toMatchObject({
      outcome: "refused",
      merged: false,
      aborted: true,
      sentinel: SENTINEL,
      head: before,
    });
    expect(sha(clone)).toBe(before);
    expect(inMerge(clone)).toBe(false);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
    expect(git(clone, "status", "--porcelain", "--", ".", ":(exclude)docs/plans").out).toBe("");
  });

  it("--merge runs a declared bkit:generate after the merge and commits its output", async () => {
    const { origin, clone } = feature("merge-generate");
    commit(
      clone,
      {
        "package.json": JSON.stringify({
          name: "x",
          scripts: {
            "bkit:generate": "node -e \"require('fs').writeFileSync('docs/gen.md','gen\\\\n')\"",
          },
        }),
      },
      "chore: generate script",
    );
    landOnDev(origin, { "src.txt": "moved\n" });
    const r = await run(clone, ["sync", "--merge"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ outcome: "merged", generated: true, head: sha(clone) });
    expect(read(clone, "docs/gen.md")).toBe("gen\n");
    expect(subject(clone)).toBe("chore(1-x): regenerate after merging dev");
    expect(subject(clone, "HEAD^")).toBe(MERGE_MSG);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution", async () => {
    const { origin, clone } = withOrigin("merge-register");
    landOnDev(origin, { [REGISTER]: registerBody("v0"), [REGISTER_SCRIPT]: REBUILD_OK });
    git(clone, "pull", "-q", "origin", "dev");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { [REGISTER]: "feat line\n" }, "feat: register");
    landOnDev(origin, { [REGISTER]: "dev line\n" });
    const r = await run(clone, ["sync", "--merge"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "merged",
      resolved: [{ path: REGISTER, how: "register" }],
      pending: [],
      rebuilt: true,
    });
    expect(read(clone, REGISTER)).toBe(`${registerBody("v0")}dev line\nrebuilt\n`);
    expect(subject(clone)).toBe(`chore(1-x): rebuild ${REGISTER} after merging dev`);
    expect(subject(clone, "HEAD^")).toBe(MERGE_MSG);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge merges the install record entry by entry, taking dev's value where both sides changed one", async () => {
    const { origin, clone } = withOrigin("merge-record-file");
    write(clone, INSTALL_RECORD, record(BASE_HASHES));
    git(clone, "add", "-A");
    git(clone, "commit", "-q", "-m", "record");
    git(clone, "push", "-q", "origin", "dev");
    const other = tmp("merge-record-file-other");
    git(other, "clone", "-q", "-b", "dev", origin, ".");
    write(other, INSTALL_RECORD, record({ ...BASE_HASHES, "docs/testing.md": "t-dev" }));
    git(other, "commit", "-q", "-am", "dev record");
    git(other, "push", "-q", "origin", "dev");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    write(
      clone,
      INSTALL_RECORD,
      record({ ...BASE_HASHES, "docs/deployments.md": "d-feat", "docs/testing.md": "t-feat" }),
    );
    git(clone, "commit", "-q", "-am", "feat record");
    const r = await run(clone, ["sync", "--merge"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "merged",
      resolved: [{ path: INSTALL_RECORD, how: "record" }],
      pending: [],
    });
    expect(read(clone, INSTALL_RECORD)).toBe(
      record({ ...BASE_HASHES, "docs/deployments.md": "d-feat", "docs/testing.md": "t-dev" }),
    );
    expect(subject(clone)).toBe(MERGE_MSG);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge settles a doc's generated block on dev's copy and rebuilds its register", async () => {
    const { origin, clone } = withOrigin("merge-embed");
    write(clone, EMBED_DOC, embedBody("v0"));
    write(clone, REGISTER_SCRIPT, EMBED_REBUILD);
    git(clone, "add", "-A");
    git(clone, "commit", "-q", "-m", "readme");
    git(clone, "push", "-q", "origin", "dev");
    const other = tmp("merge-embed-other");
    git(other, "clone", "-q", "-b", "dev", origin, ".");
    write(other, EMBED_DOC, embedBody("dev", "intro", "dev outro"));
    git(other, "commit", "-q", "-am", "dev readme");
    git(other, "push", "-q", "origin", "dev");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    write(clone, EMBED_DOC, embedBody("feat", "feat intro"));
    git(clone, "commit", "-q", "-am", "feat readme");
    const r = await run(clone, ["sync", "--merge"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "merged",
      resolved: [{ path: EMBED_DOC, how: "embed" }],
      pending: [],
      rebuilt: true,
    });
    expect(read(clone, EMBED_DOC)).toBe(`${embedBody("dev", "feat intro", "dev outro")}rebuilt\n`);
    expect(subject(clone)).toBe(`chore(1-x): rebuild ${REGISTER} after merging dev`);
    expect(git(clone, "status", "--porcelain").out).toBe("");
  });

  it("--merge --file records an engine-action row keyed on the tip it merged from", async () => {
    const { origin, clone } = feature("merge-record");
    const before = sha(clone);
    landOnDev(origin, { "src.txt": "moved\n" });
    const status = "docs/plans/202610/logs/1-x/status.jsonl";
    const r = await run(clone, ["sync", "--merge", `--file=${status}`]);
    expect(r.code).toBe(0);
    const rows = read(clone, status)
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      type: "engine-action",
      action: "merge",
      key: `merge/${before}`,
      ref: sha(clone),
    });
  });

  it("refuses --merge with --head or --merge-docs, on dev, and detached (5)", async () => {
    const { clone } = feature("merge-usage");
    expect((await run(clone, ["sync", "--merge", "--head=HEAD"])).code).toBe(2);
    expect((await run(clone, ["sync", "--merge", "--merge-docs"])).code).toBe(2);
    git(clone, "checkout", "-q", "dev");
    expect((await run(clone, ["sync", "--merge"])).code).toBe(2);
    git(clone, "checkout", "-q", "--detach");
    expect((await run(clone, ["sync", "--merge"])).code).toBe(5);
  });

  it("exits 10 when the fetch fails", async () => {
    const { clone } = feature("sync-nofetch");
    git(clone, "remote", "set-url", "origin", path.join(tmp("gone"), "missing"));
    expect((await run(clone, ["sync"])).code).toBe(10);
  });

  it("refuses --merge-docs with --head, and an unknown --head", async () => {
    const { clone } = feature("sync-usage");
    expect((await run(clone, ["sync", "--merge-docs", "--head=HEAD"])).code).toBe(2);
    expect((await run(clone, ["sync", "--head=nope"])).code).toBe(2);
  });

  it("--merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25)", async () => {
    const { origin, clone } = feature("merge-generate-fail");
    commit(
      clone,
      {
        "package.json": JSON.stringify({
          name: "x",
          scripts: { "bkit:generate": 'node -e "process.exit(1)"' },
        }),
      },
      "chore: failing generate script",
    );
    landOnDev(origin, { "src.txt": "moved\n" });
    const r = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(r.code).toBe(25);
    expect(r.json).toMatchObject({
      outcome: "merged",
      merged: true,
      generated: false,
      sentinel: SENTINEL,
    });
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
  });

  it("--merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge", async () => {
    const { origin, clone } = feature("merge-preserve-sentinel");
    commit(clone, { "src.txt": "branch\n" }, "feat: code");
    landOnDev(origin, { "src.txt": "dev\n" });
    const first = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(first.code).toBe(24);
    expect(inMerge(clone)).toBe(true);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);

    const badTarget = await run(clone, [
      "sync",
      "--merge",
      "--target=not-a-commit",
      `--sentinel=${SENTINEL}`,
    ]);
    expect(badTarget.code).toBe(2);
    expect(inMerge(clone)).toBe(true);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);

    const emptyTarget = await run(clone, [
      "sync",
      "--merge",
      "--target=",
      `--sentinel=${SENTINEL}`,
    ]);
    expect(emptyTarget.code).toBe(2);
    expect(inMerge(clone)).toBe(true);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);

    git(clone, "remote", "set-url", "origin", path.join(tmp("gone"), "missing"));
    const fetchFailed = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(fetchFailed.code).toBe(10);
    expect(inMerge(clone)).toBe(true);
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
  });

  it("sync writes --sentinel under a linked folder inside the repository", async () => {
    const { origin, clone } = feature("sync-sentinel-linked-folder");
    fs.mkdirSync(path.join(clone, "real-logs"), { recursive: true });
    fs.symlinkSync(path.join(clone, "real-logs"), path.join(clone, "linked-logs"));
    const linkedSentinel = "linked-logs/.rebase-failed";

    commit(clone, { "src.txt": "branch\n" }, "feat: code");
    landOnDev(origin, { "src.txt": "dev\n" });

    const pending = await run(clone, ["sync", "--merge", `--sentinel=${linkedSentinel}`]);
    expect(pending.err).not.toContain("must not traverse a symlink or non-file target");
    expect(pending.code, pending.err).toBe(24);
    expect(pending.json).toMatchObject({ outcome: "pending", sentinel: linkedSentinel });
    expect(fs.existsSync(path.join(clone, "real-logs/.rebase-failed"))).toBe(true);
  });

  /** A folder mode does not stop root from writing, so the read-only fixture needs a non-root user. */
  const whenNonRoot = async (fn: () => Promise<void>): Promise<void> => {
    if (process.getuid?.() === 0) return;
    await fn();
  };

  it("sync reports a failed --sentinel write as sentinelError and keeps its exit code", async () => {
    await whenNonRoot(async () => {
      const { origin, clone } = feature("sync-sentinel-write-fails");
      const readOnly = path.join(clone, "read-only-logs");
      fs.mkdirSync(readOnly, { recursive: true });
      fs.chmodSync(readOnly, 0o555);
      const roSentinel = "read-only-logs/.rebase-failed";

      commit(clone, { "src.txt": "branch\n" }, "feat: code");
      landOnDev(origin, { "src.txt": "dev\n" });

      try {
        const pending = await run(clone, ["sync", "--merge", `--sentinel=${roSentinel}`]);
        expect(pending.code, pending.err).toBe(24);
        expect(pending.json).toMatchObject({ outcome: "pending", sentinel: null });
        expect(typeof pending.json?.sentinelError).toBe("string");
        expect(String(pending.json?.sentinelError)).not.toBe("");
        expect(fs.existsSync(path.join(readOnly, ".rebase-failed"))).toBe(false);
      } finally {
        fs.chmodSync(readOnly, 0o755);
      }
    });
  });

  it("--merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out", async () => {
    const { origin, clone } = feature("sync-sentinel-leaf-link-merge");
    const outside = tmp("sentinel-leaf-outside");
    const victim = path.join(outside, "victim.txt");
    fs.writeFileSync(victim, "precious content\n");
    commit(clone, { "src.txt": "branch\n" }, "feat: code");

    // origin/dev conflicts on src.txt and carries a link at the --sentinel path.
    const devClone = tmp("sentinel-leaf-dev");
    expect(git(devClone, "clone", "-q", "-b", "dev", origin, ".").ok).toBe(true);
    fs.appendFileSync(path.join(devClone, "src.txt"), "dev\n");
    fs.mkdirSync(path.dirname(path.join(devClone, SENTINEL)), { recursive: true });
    fs.symlinkSync(victim, path.join(devClone, SENTINEL));
    git(devClone, "add", "-A");
    expect(git(devClone, "commit", "-q", "-m", "dev change with link").ok).toBe(true);
    expect(git(devClone, "push", "-q", "origin", "dev").ok).toBe(true);

    const pending = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);

    expect(pending.code, pending.err).toBe(24);
    expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n");
  });

  it("--merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel", async () => {
    const { origin, clone } = feature("sync-sentinel-leaf-link-inside-merge");
    commit(clone, { "src.txt": "branch\n", ".gitignore": "local.env\n" }, "feat: code");
    fs.writeFileSync(path.join(clone, "local.env"), "precious content\n");

    // origin/dev conflicts on src.txt and carries a link at the --sentinel path to local.env.
    const devClone = tmp("sentinel-leaf-inside-dev");
    expect(git(devClone, "clone", "-q", "-b", "dev", origin, ".").ok).toBe(true);
    fs.appendFileSync(path.join(devClone, "src.txt"), "dev\n");
    fs.mkdirSync(path.dirname(path.join(devClone, SENTINEL)), { recursive: true });
    fs.symlinkSync(
      path.relative(path.dirname(SENTINEL), "local.env"),
      path.join(devClone, SENTINEL),
    );
    git(devClone, "add", "-A");
    expect(git(devClone, "commit", "-q", "-m", "dev change with inside link").ok).toBe(true);
    expect(git(devClone, "push", "-q", "origin", "dev").ok).toBe(true);

    const pending = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);

    expect(pending.code, pending.err).toBe(24);
    expect(fs.readFileSync(path.join(clone, "local.env"), "utf-8")).toBe("precious content\n");
  });

  it("sync rejects --sentinel resolving outside the repository root before deleting or writing", async () => {
    const { clone } = feature("sync-sentinel-outside");
    const outsideDir = tmp("sentinel-outside");
    const externalFile = path.join(outsideDir, "keep.txt");
    fs.writeFileSync(externalFile, "must survive\n");
    const relOutside = path.relative(clone, externalFile);
    fs.mkdirSync(path.join(clone, "docs/plans"), { recursive: true });
    fs.symlinkSync(outsideDir, path.join(clone, "docs/plans/escape"));
    fs.symlinkSync(externalFile, path.join(clone, "docs/plans/leaf-link"));

    for (const bad of [
      externalFile,
      relOutside,
      "",
      ".",
      clone,
      "docs/plans/escape/keep.txt",
      "docs/plans/leaf-link",
    ]) {
      const mergeAttempt = await run(clone, ["sync", "--merge", `--sentinel=${bad}`]);
      expect(mergeAttempt.code, `merge sentinel=${bad}`).toBe(2);
      expect(fs.existsSync(externalFile)).toBe(true);
      expect(fs.readFileSync(externalFile, "utf-8")).toBe("must survive\n");

      const reconcileAttempt = await run(clone, [
        "sync",
        "--reconcile-feature",
        "--fid=1-x",
        `--sentinel=${bad}`,
      ]);
      expect(reconcileAttempt.code, `reconcile sentinel=${bad}`).toBe(2);
      expect(fs.existsSync(externalFile)).toBe(true);
      expect(fs.readFileSync(externalFile, "utf-8")).toBe("must survive\n");
    }
    expect(fs.lstatSync(path.join(clone, "docs/plans/leaf-link")).isSymbolicLink()).toBe(true);
  });

  it("sync rejects --sentinel traversing a regular-file ancestor with usage exit 2", async () => {
    const { clone } = feature("sync-sentinel-enotdir-eloop");
    fs.mkdirSync(path.join(clone, "docs/plans"), { recursive: true });
    fs.symlinkSync(path.join(clone, "src.txt"), path.join(clone, "docs/plans/file-link"));

    for (const bad of [
      "src.txt/.rebase-failed",
      "src.txt/nested/.rebase-failed",
      path.join(clone, "src.txt/.rebase-failed"),
      "docs/plans/file-link/.rebase-failed",
    ]) {
      const mergeAttempt = await run(clone, ["sync", "--merge", `--sentinel=${bad}`]);
      expect(mergeAttempt.code, `merge sentinel=${bad}`).toBe(2);
      expect(mergeAttempt.err).toContain("--sentinel");

      const reconcileAttempt = await run(clone, [
        "sync",
        "--reconcile-feature",
        "--fid=1-x",
        `--sentinel=${bad}`,
      ]);
      expect(reconcileAttempt.code, `reconcile sentinel=${bad}`).toBe(2);
      expect(reconcileAttempt.err).toContain("--sentinel");
    }
    expect(read(clone, "src.txt")).toBe("code v0\n");
  });

  it("sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root", async () => {
    const { origin, clone } = feature("sync-sentinel-symlink-root");
    const alias = path.join(tmp("sync-symlink-holder"), "checkout");
    fs.symlinkSync(clone, alias);
    fs.mkdirSync(path.join(clone, "sub"), { recursive: true });
    const subAlias = path.join(alias, "sub");
    const subSentinel = `../${SENTINEL}`;

    commit(clone, { "src.txt": "branch\n" }, "feat: code");
    landOnDev(origin, { "src.txt": "dev\n" });

    const pending = await run(alias, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
    expect(pending.code, pending.err).toBe(24);
    expect(pending.json).toMatchObject({ outcome: "pending", sentinel: SENTINEL });
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);

    write(clone, "src.txt", "code v0\nbranch\ndev\n");
    git(clone, "add", "src.txt");
    const merged = await run(subAlias, ["sync", "--merge", `--sentinel=${subSentinel}`]);
    expect(merged.code, merged.err).toBe(0);
    expect(merged.json).toMatchObject({ outcome: "merged", sentinel: null });
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(false);

    expect(git(clone, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
    const other = tmp("sync-symlink-cloud");
    expect(git(other, "clone", "-q", "-b", "feat/1-x", origin, ".").ok).toBe(true);
    commit(other, { "src.txt": "cloud\n" }, "feat: cloud");
    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
    commit(clone, { "src.txt": "local\n" }, "feat: local");

    const recPending = await run(alias, [
      "sync",
      "--reconcile-feature",
      "--fid=1-x",
      `--sentinel=${SENTINEL}`,
    ]);
    expect(recPending.code, recPending.err).toBe(24);
    expect(recPending.json).toMatchObject({ outcome: "pending", sentinel: SENTINEL });
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);

    write(clone, "src.txt", "code v0\nbranch\ndev\nlocal\ncloud\n");
    git(clone, "add", "src.txt");
    const recClean = await run(subAlias, [
      "sync",
      "--reconcile-feature",
      "--fid=1-x",
      `--sentinel=${subSentinel}`,
    ]);
    expect(recClean.code, recClean.err).toBe(0);
    expect(recClean.json).toMatchObject({ sentinel: null });
    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// sync-dev
// ---------------------------------------------------------------------------

describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
  /** A clone on feat/1-x whose local dev is one squash-merge behind origin/dev. */
  function shipped(name: string) {
    const { origin, clone } = withOrigin(name);
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { "a.txt": "a\n" }, "feat: work");
    landOnDev(origin, { "a.txt": "a\n" }, "feat(1-x): squash-merged");
    return { origin, clone };
  }

  it("fast-forwards local dev without checking it out", async () => {
    const { origin, clone } = shipped("sync-ff");
    const r = await run(clone, ["sync-dev"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ devLocal: "fast-forwarded", branch: "feat/1-x", installed: null });
    expect(sha(clone, "dev")).toBe(git(origin, "rev-parse", "dev").out);
    expect(currentBranchOf(clone)).toBe("feat/1-x");
  });

  it("schedules a detached disk prune sweep when step files exist without blocking sync-dev", async () => {
    const { clone } = shipped("sync-disk-prune");
    write(clone, "scripts/cleanup/bkit-disk-prune.mjs", "export default [];\n");
    const cacheDir = tmp("sync-disk-cache");
    const configDir = tmp("sync-disk-config");
    const r = await run(clone, ["sync-dev"], {
      CI: "",
      CLAUDE_CODE_REMOTE: "",
      CURSOR_REMOTE_AGENT: "",
      XDG_CACHE_HOME: cacheDir,
      XDG_CONFIG_HOME: configDir,
    });
    expect(r.code).toBe(0);
    const stamps = fs
      .readdirSync(path.join(cacheDir, "bkit"))
      .filter((n) => /^disk-prune-min-.*\.stamp$/.test(n));
    expect(stamps.length).toBeGreaterThanOrEqual(1);
    expect(r.err).toContain("disk prune");
  });

  it("on dev: moves the checkout too, and installs only because dev moved", async () => {
    const { origin, clone } = shipped("sync-on-dev");
    git(clone, "checkout", "-q", "dev");
    write(clone, "package.json", "{}\n");
    const env = { PATH: withBin(stubBin({ [PACKAGE_RUNNER]: "exit 0" })) };
    const r = await run(clone, ["sync-dev"], env);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ devLocal: "fast-forwarded", branch: "dev", installed: true });
    expect(sha(clone)).toBe(git(origin, "rev-parse", "dev").out);
    const again = await run(clone, ["sync-dev"], env);
    expect(again.json).toEqual({ devLocal: "current", branch: "dev", installed: null });
  });

  it("a failed install stops ship (16)", async () => {
    const { clone } = shipped("sync-install-fail");
    git(clone, "checkout", "-q", "dev");
    write(clone, "package.json", "{}\n");
    const r = await run(clone, ["sync-dev"], {
      PATH: withBin(stubBin({ [PACKAGE_RUNNER]: "exit 1" })),
    });
    expect(r.code).toBe(16);
    expect(r.json).toMatchObject({ devLocal: "fast-forwarded", installed: false });
    expect(r.err).toContain("dependency install failed");
  });

  it("lists local-only dev commits with the command to publish them, and pushes nothing", async () => {
    const { origin, clone } = shipped("sync-ahead");
    git(clone, "checkout", "-q", "dev");
    commit(clone, { "src.txt": "local code\n" }, "feat: local code");
    git(clone, "checkout", "-q", "feat/1-x");
    const local = sha(clone, "dev");
    const remoteBefore = git(origin, "rev-parse", "dev").out;
    const r = await run(clone, ["sync-dev"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ devLocal: "skipped" });
    expect(r.err).toContain("feat: local code");
    expect(r.err).toContain("git pull --rebase origin dev && git push origin dev");
    expect(git(origin, "rev-parse", "dev").out).toBe(remoteBefore);
    expect(sha(clone, "dev")).toBe(local);
  });

  it("fast-forwards local dev from a clone whose fetch refspec omits dev", async () => {
    const { origin, clone } = shipped("sync-narrow");
    git(clone, "config", "remote.origin.fetch", "+refs/heads/main:refs/remotes/origin/main");
    const r = await run(clone, ["sync-dev"]);
    expect(r.json).toMatchObject({ devLocal: "fast-forwarded" });
    expect(sha(clone, "dev")).toBe(git(origin, "rev-parse", "dev").out);
  });

  it("exits 10 when the fetch fails", async () => {
    const { clone } = shipped("sync-nofetch");
    git(clone, "remote", "set-url", "origin", path.join(tmp("gone"), "missing"));
    expect((await run(clone, ["sync-dev"])).code).toBe(10);
  });
});

const currentBranchOf = (cwd: string) => git(cwd, "branch", "--show-current").out;

describe("shared landed comparison", { timeout: GIT_TIMEOUT }, () => {
  it("preserves unlanded executable bit changes in the shared landed comparison", async () => {
    const { clone } = withOrigin("land-executable");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    fs.chmodSync(path.join(clone, "src.txt"), 0o755);
    expect(git(clone, "add", "src.txt").ok).toBe(true);
    expect(git(clone, "commit", "-qm", "feat: executable mode").ok).toBe(true);
    expect(sha(clone, "HEAD:src.txt")).toBe(sha(clone, "origin/dev:src.txt"));
    expect(git(clone, "ls-tree", "HEAD", "src.txt").out).toMatch(/^100755 /);
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toContain("src.txt");
  });

  it("preserves unlanded file type changes in the shared landed comparison", async () => {
    const { clone } = withOrigin("land-symlink");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    fs.rmSync(path.join(clone, "src.txt"));
    fs.symlinkSync("code v0\n", path.join(clone, "src.txt"));
    expect(git(clone, "add", "src.txt").ok).toBe(true);
    expect(git(clone, "commit", "-qm", "feat: symlink mode").ok).toBe(true);
    expect(sha(clone, "HEAD:src.txt")).toBe(sha(clone, "origin/dev:src.txt"));
    expect(git(clone, "ls-tree", "HEAD", "src.txt").out).toMatch(/^120000 /);
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toContain("src.txt");
  });

  it("a later dev commit on the same file does not turn a landed branch back into unlanded", async () => {
    const { origin, clone } = withOrigin("land-later");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { "src.txt": "code v1\n" }, "feat: change src");
    landOnDev(origin, { "src.txt": "code v1\n" }, "dev carries the branch change");
    landOnDev(origin, { "src.txt": "later dev edit\n" }, "later dev edit");
    expect(git(clone, "fetch", "-q", "origin").ok).toBe(true);
    expect(sha(clone, "HEAD:src.txt")).not.toBe(sha(clone, "origin/dev:src.txt"));
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toEqual([]);
  });

  it("names only the file whose branch version never reached dev", async () => {
    const { origin, clone } = withOrigin("land-partial");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { "a.txt": "a one\n", "src.txt": "branch only\n" }, "feat: two files");
    landOnDev(origin, { "a.txt": "a one\n" }, "dev carries a.txt");
    landOnDev(origin, { "a.txt": "a later\n" }, "later dev edit of a.txt");
    expect(git(clone, "fetch", "-q", "origin").ok).toBe(true);
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toEqual(["src.txt"]);
  });

  it("a deleted file that dev deleted and a later commit re-added counts as landed", async () => {
    const { origin, clone } = withOrigin("land-deleted");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    expect(git(clone, "rm", "-q", "src.txt").ok).toBe(true);
    expect(git(clone, "commit", "-qm", "feat: delete src").ok).toBe(true);
    const other = tmp("other-del");
    git(other, "clone", "-q", "-b", "dev", origin, ".");
    expect(git(other, "rm", "-q", "src.txt").ok).toBe(true);
    expect(git(other, "commit", "-qm", "dev deletes src").ok).toBe(true);
    expect(git(other, "push", "-q", "origin", "dev").ok).toBe(true);
    landOnDev(origin, { "src.txt": "re-added\n" }, "later re-add");
    expect(git(clone, "fetch", "-q", "origin").ok).toBe(true);
    expect(git(clone, "ls-tree", "origin/dev", "src.txt").out).not.toBe("");
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toEqual([]);
  });

  it("names a path under a directory named : when dev deleted, re-added and later edited the top-level file", async () => {
    const { origin, clone } = withOrigin("land-colon-readded");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { ":/src.txt": "branch colon file\n" }, "feat: add file under colon dir");
    const other = tmp("other-colon-del");
    git(other, "clone", "-q", "-b", "dev", origin, ".");
    expect(git(other, "rm", "-q", "src.txt").ok).toBe(true);
    expect(git(other, "commit", "-qm", "dev deletes src").ok).toBe(true);
    expect(git(other, "push", "-q", "origin", "dev").ok).toBe(true);
    landOnDev(origin, { "src.txt": "code v0\n" }, "dev re-adds src with its original content");
    landOnDev(origin, { "src.txt": "later dev edit\n" }, "later dev edit of src");
    expect(git(clone, "fetch", "-q", "origin").ok).toBe(true);
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toEqual([":/src.txt"]);
  });

  it("a path under a directory named : that dev never touched is not reported landed", async () => {
    const { clone } = withOrigin("land-colon-untouched");
    git(clone, "switch", "-q", "-c", "feat/1-x");
    commit(clone, { ":/src.txt": "branch colon file\n" }, "feat: add file under colon dir");
    expect(git(clone, "fetch", "-q", "origin").ok).toBe(true);
    const comparison = await import("./worktrees");
    expect(comparison.notOnDev(clone, "feat/1-x")).toEqual([":/src.txt"]);
  });
});

describe("branches land", { timeout: GIT_TIMEOUT }, () => {
  const FID = "12-x";
  const M = "202610";
  /** A main checkout on dev with a bare remote, feat/12-x carrying this run's design. */
  function fixture() {
    const remote = tmp("land-remote");
    const repo = tmp("land-repo");
    git(remote, "init", "-q", "--bare", "-b", "dev");
    git(repo, "init", "-q", "-b", "dev");
    git(repo, "config", "user.email", "t@t");
    git(repo, "config", "user.name", "t");
    write(repo, ".gitignore", "docs/plans/*/logs/**/.lock\n");
    write(repo, "docs/roadmap.md", "# Roadmap\n");
    write(repo, "package.json", JSON.stringify(gatePackage));
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "init");
    git(repo, "remote", "add", "origin", remote);
    git(repo, "push", "-q", "origin", "dev");
    git(repo, "checkout", "-q", "-b", `feat/${FID}`);
    write(repo, `docs/plans/${M}/${FID}-design.md`, "# design\n");
    write(
      repo,
      `docs/plans/${M}/logs/${FID}/status.jsonl`,
      '{"type":"workflow-started","workflow":"design"}\n',
    );
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "design");
    return { repo, remote };
  }
  const land = (cwd: string, env: Record<string, string>, ...extra: string[]) =>
    run(cwd, ["land", "--workflow=design", `--fid=${FID}`, `--month=${M}`, ...extra], env);

  it("refuses a workflow other than design or plan", async () => {
    const { repo } = fixture();
    expect(
      (await run(repo, ["land", "--workflow=build", `--fid=${FID}`, `--month=${M}`])).code,
    ).toBe(2);
  });

  it("local: stops (17) when this run's artifacts were written to the main checkout, untracked", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    write(repo, `docs/plans/${M}/logs/${FID}/stray.md`, "oops\n");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(17);
    expect(r.err).toContain("written to the main checkout instead of the worktree");
  });

  /** The bare remote refuses every push to dev, the way a protected branch does. */
  const protectDev = (remote: string) =>
    fs.writeFileSync(
      path.join(remote, "hooks", "pre-receive"),
      '#!/bin/sh\nwhile read o n ref; do [ "$ref" = refs/heads/dev ] && { echo "dev is protected" >&2; exit 1; }; done\nexit 0\n',
      { mode: 0o755 },
    );
  /** A git that lands a foreign commit on the remote's dev right before each dev push (`once`: the first only). */
  const racingGit = (remote: string, once: boolean) => {
    const base = tmp("race");
    return stubBin({
      git: [
        `case "$*" in *"push origin HEAD:dev"*)`,
        once ? `  if [ ! -f "${base}/raced" ]; then` : `  if true; then`,
        `    : > "${base}/raced"; d="${base}/c$$"`,
        `    "${REAL_GIT}" clone -q "${remote}" "$d" && (cd "$d" && "${REAL_GIT}" -c user.email=t@t -c user.name=t commit -q --allow-empty -m foreign && "${REAL_GIT}" push -q origin HEAD:dev)`,
        `  fi ;;`,
        `esac`,
        `exec "${REAL_GIT}" "$@"`,
      ].join("\n"),
    });
  };
  const DONE = `docs(${FID}): design DONE bkit [skip ci]`;

  it("local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      shape: "local",
      transport: "git",
      canonicalRef: "origin/dev",
      scanResult: "clean",
      pushAttempts: 1,
      localDev: "fast-forwarded",
    });
    expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
    expect(git(remote, "show", `dev:docs/plans/${M}/${FID}-design.md`).out).toBe("# design");
    expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
    // The main checkout is never written to: the transport row is logged instead.
    expect(read(repo, `docs/plans/${M}/logs/${FID}/status.jsonl`)).not.toContain(
      '"type":"close-transport"',
    );
    expect(r.err).toContain("close-transport row not written");
    expect(fs.existsSync(path.join(repo, ".worktrees", `_land-${FID}`))).toBe(false);
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(false);
  });

  it("local: lands with files staged in the main checkout and leaves them staged", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    write(repo, "notes.txt", "mine\n");
    git(repo, "add", "notes.txt");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
    expect(git(remote, "show", "dev:notes.txt").ok).toBe(false);
    expect(git(repo, "diff", "--cached", "--name-only").out).toBe("notes.txt");
  });

  it("local: dev with commits of its own is left alone; only the close is pushed", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    git(repo, "commit", "-q", "--allow-empty", "-m", "wip");
    const wip = sha(repo, "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ localDev: "skipped" });
    expect(sha(repo, "dev")).toBe(wip);
    expect(git(remote, "log", "--format=%s", "dev").out).not.toContain("wip");
    expect(r.err).toContain("close-transport row not written");
  });

  it("local: the main checkout on another branch stays there; only the dev pointer moves", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "-b", "other", "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ localDev: "fast-forwarded" });
    expect(git(repo, "branch", "--show-current").out).toBe("other");
    expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
  });

  it("dev moved during the push: rebuilds on the new dev and pushes again", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(racingGit(remote, true)) });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushAttempts: 2 });
    expect(git(remote, "log", "-2", "--format=%s", "dev").out).toBe(`${DONE}\nforeign`);
    expect(r.err).toContain("dev moved before push 1 of 3");
  });

  it("dev moved before every push: stops (8) with nothing landed and the branch kept", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(racingGit(remote, false)) });
    expect(r.code).toBe(8);
    expect(r.err).toContain("dev moved before each of 3 pushes");
    expect(git(remote, "log", "--format=%s", "dev").out).not.toContain(DONE);
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
    expect(fs.existsSync(path.join(repo, ".worktrees", `_land-${FID}`))).toBe(false);
  });

  it("local: stops (17) when the squash would bring non-doc files to dev", async () => {
    const { repo } = fixture();
    write(repo, "src/app.ts", "export {};\n");
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "code on a design branch");
    git(repo, "checkout", "-q", "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(17);
    expect(r.err).toContain("close staged non-doc files");
  });

  it("local: names unpushed dev as the cause when the branch carries it", async () => {
    const { repo } = fixture();
    // The branch's own base is an unpushed dev commit: the squash carries its paths.
    git(repo, "checkout", "-q", "dev");
    write(repo, "src/app.ts", "export {};\n");
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "unpushed dev work");
    git(repo, "checkout", "-q", `feat/${FID}`);
    git(repo, "rebase", "-q", "dev");

    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(17);
    expect(r.err).toContain("close staged non-doc files");
    expect(r.err).toContain("src/app.ts");
    expect(r.err).toContain("all of them are local dev's content");
    expect(r.err).toContain("1 commit(s) ahead of origin/dev");
    expect(r.err).toContain("publish dev (git push origin dev)");
    expect(git(repo, "log", "--format=%s", "origin/dev")).not.toContain(DONE);
  });

  it("local: separates this run's own non-doc file from the unpushed dev work it inherited", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    write(repo, "src/app.ts", "export {};\n");
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "unpushed dev work");
    git(repo, "checkout", "-q", `feat/${FID}`);
    write(repo, "src/mine.ts", "export const mine = 1;\n");
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "code this run made");
    git(repo, "rebase", "-q", "dev");

    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(17);
    expect(r.err).toContain("src/app.ts");
    expect(r.err).toContain("src/mine.ts");
    expect(r.err).toContain("1 of them are local dev's content");
  });

  it("PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh", async () => {
    const { repo, remote } = fixture();
    protectDev(remote);
    const bin = stubBin({ gh: "exit 4" });
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(bin) },
      "--issue=12",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(80);
    expect(r.json).toMatchObject({ stage: "open" });
    expect(r.err).toContain("refused the dev push — closing through a PR instead");
    expect(git(remote, "log", "-1", "--format=%s", `feat/${FID}`).out).toBe(
      `docs(${FID}): design roadmap update bkit [skip ci]`,
    );
  });

  it("PR shape on a laptop: commits the roadmap row in the worktree holding the branch", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    git(repo, "worktree", "add", "-q", `.worktrees/${FID}`, `feat/${FID}`);
    protectDev(remote);
    const r = await land(
      repo,
      { BKIT_RUNTIME: "LOCAL", PATH: withBin(stubBin({ gh: "exit 4" })) },
      "--issue=12",
    );
    expect(r.code).toBe(80);
    expect(r.json).toMatchObject({ stage: "open" });
    expect(git(remote, "log", "-1", "--format=%s", `feat/${FID}`).out).toBe(
      `docs(${FID}): design roadmap update bkit [skip ci]`,
    );
    expect(git(repo, "branch", "--show-current").out).toBe("dev");
  });

  /** gh for PR 5: the first merge refuses, the second lands `merged`; every update-branch is logged. */
  const ghMergingOnRetry = (merged: string, state = "OPEN", prBase = "dev") => {
    const base = tmp("gh");
    return {
      base,
      bin: stubBin({
        gh: [
          `case "$1 $2" in`,
          `  "pr merge") n=$(cat "${base}/n" 2>/dev/null || echo 0); n=$((n+1)); echo $n > "${base}/n"`,
          `    [ $n -ge 2 ] && { : > "${base}/merged"; exit 0; }; echo "not mergeable" >&2; exit 1 ;;`,
          `  "pr update-branch") echo update >> "${base}/updates"; exit 0 ;;`,
          `  "pr view") if [ -f "${base}/merged" ]; then echo '{"number":5,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"${merged}"}}'; elif [ "${state}" = UNREAD ] && [ ! -f "${base}/read" ]; then : > "${base}/read"; echo "HTTP 502" >&2; exit 1; elif [ "${state}" = UNREAD ]; then echo '{"number":5,"state":"OPEN","baseRefName":"${prBase}"}'; else echo '{"number":5,"state":"${state}","baseRefName":"${prBase}"}'; fi ;;`,
          `esac`,
        ].join("\n"),
      }),
    };
  };
  /** What GitHub's squash-merge of feat/{fid} would put on the remote's dev. */
  const squashOnRemote = (repo: string) => {
    git(repo, "checkout", "-q", "dev");
    git(repo, "merge", "-q", "--squash", `feat/${FID}`);
    git(repo, "commit", "-qm", `docs(${FID}): design DONE`);
    git(repo, "push", "-q", "origin", "dev");
    const merged = sha(repo, "dev");
    git(repo, "checkout", "-q", `feat/${FID}`);
    return merged;
  };

  it("PR merge refused: updates the PR branch from dev and merges on the next try", async () => {
    const { repo } = fixture();
    const merged = squashOnRemote(repo);
    const gh = ghMergingOnRetry(merged);
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      shape: "pr",
      transport: "gh",
      prNumber: 5,
      landedSha: merged,
      pushAttempts: 0,
    });
    // The retry merged dev in locally and pushed; GitHub was never asked to update the branch.
    expect(fs.existsSync(path.join(gh.base, "updates"))).toBe(false);
    expect(git(repo, "merge-base", "--is-ancestor", "origin/dev", `origin/feat/${FID}`).ok).toBe(
      true,
    );
  });

  /** `.worktrees/12-x` holding feat/12-x, owned by a workflow (so the close would remove it). */
  const ownedWorktree = (repo: string) => {
    git(repo, "worktree", "add", "-q", `.worktrees/${FID}`, `feat/${FID}`);
    const common = git(repo, "rev-parse", "--path-format=absolute", "--git-common-dir").out;
    write(common, `bkit-outbox/${FID}/.worktree-owned`, "");
    return path.join(repo, ".worktrees", FID);
  };

  async function landEntryShape(workflow: "design" | "plan", executable: boolean) {
    const { repo } = fixture();
    const artifact = `docs/plans/${M}/${FID}-${workflow}.md`;
    write(repo, artifact, `# ${workflow}\n`);
    git(repo, "add", artifact);
    git(repo, "commit", "-qm", `docs: ${workflow} artifact`);
    const merged = squashOnRemote(repo);
    if (executable) {
      fs.chmodSync(path.join(repo, artifact), 0o755);
      git(repo, "add", artifact);
      git(repo, "commit", "-qm", "docs: executable artifact after squash");
    }
    expect(sha(repo, `HEAD:${artifact}`)).toBe(sha(repo, `origin/dev:${artifact}`));
    git(repo, "checkout", "-q", "dev");
    const wt = ownedWorktree(repo);
    const gh = ghMergingOnRetry(merged);
    write(gh.base, "merged", "");
    const result = await run(
      repo,
      [
        "land",
        `--workflow=${workflow}`,
        `--fid=${FID}`,
        `--month=${M}`,
        "--pr=5",
        `--branch=feat/${FID}`,
      ],
      { BKIT_RUNTIME: "LOCAL", PATH: withBin(gh.bin) },
    );
    return {
      code: result.code,
      err: result.err,
      branchRetained: git(repo, "rev-parse", "--verify", "--quiet", `refs/heads/feat/${FID}`).ok,
      worktreeRetained: fs.existsSync(wt),
    };
  }

  it("uses tree entry equivalence for design and plan land cleanup", async () => {
    const designMode = await landEntryShape("design", true);
    const planMode = await landEntryShape("plan", true);
    expect(designMode.code, designMode.err).toBe(18);
    expect(planMode.code, planMode.err).toBe(18);
    expect(designMode).toMatchObject({ branchRetained: true, worktreeRetained: true });
    expect(planMode).toMatchObject({ branchRetained: true, worktreeRetained: true });
    const designEquivalent = await landEntryShape("design", false);
    const planEquivalent = await landEntryShape("plan", false);
    expect(designEquivalent.code, designEquivalent.err).toBe(0);
    expect(planEquivalent.code, planEquivalent.err).toBe(0);
    expect(designEquivalent).toMatchObject({ branchRetained: false, worktreeRetained: false });
    expect(planEquivalent).toMatchObject({ branchRetained: false, worktreeRetained: false });
  });

  it("local: uncommitted work in the feature worktree keeps the worktree and the branch", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    const wt = ownedWorktree(repo);
    write(wt, `docs/plans/${M}/logs/${FID}/notes.md`, "never committed\n");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ worktree: { removed: false, reason: "uncommitted" } });
    expect(r.err).toContain("holds work that was never committed");
    expect(read(wt, `docs/plans/${M}/logs/${FID}/notes.md`)).toBe("never committed\n");
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
  });

  it("land detects uncommitted work in a registered linked worktree outside .worktrees", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    const wt = path.join(tmp("host-wt"), FID);
    git(repo, "worktree", "add", "-q", wt, `feat/${FID}`);
    const realWt = fs.realpathSync(wt);
    write(realWt, `docs/plans/${M}/logs/${FID}/notes.md`, "never committed\n");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ worktree: { removed: false, reason: "uncommitted" } });
    expect(r.err).toContain("holds work that was never committed");
    expect(r.err).toContain(realWt);
    expect(read(realWt, `docs/plans/${M}/logs/${FID}/notes.md`)).toBe("never committed\n");
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
  });

  it("branch work missing from dev: stops (18) and keeps the branch and its worktree", async () => {
    const { repo } = fixture();
    const merged = squashOnRemote(repo);
    write(repo, `docs/plans/${M}/logs/${FID}/late.md`, "committed after the merge\n");
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "late");
    git(repo, "checkout", "-q", "dev");
    const wt = ownedWorktree(repo);
    const gh = ghMergingOnRetry(merged);
    const r = await land(
      repo,
      { BKIT_RUNTIME: "LOCAL", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(18);
    expect(r.err).toContain("carries work origin/dev does not");
    expect(r.err).toContain(`docs/plans/${M}/logs/${FID}/late.md`);
    expect(read(wt, `docs/plans/${M}/logs/${FID}/late.md`)).toBe("committed after the merge\n");
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
  });

  it("PR state unread (one gh view failed): retried like an open PR, then merges", async () => {
    const { repo } = fixture();
    const merged = squashOnRemote(repo);
    const gh = ghMergingOnRetry(merged, "UNREAD");
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ shape: "pr", landedSha: merged });
    // Try 1 lost to the failed read, try 2 to the refused merge, try 3 merges.
    expect(fs.existsSync(path.join(gh.base, "updates"))).toBe(false);
  });

  it("PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open", async () => {
    const { repo } = fixture();
    const base = tmp("gh-never");
    const bin = stubBin({
      gh: [
        `case "$1 $2" in`,
        `  "pr merge") echo "not mergeable" >&2; exit 1 ;;`,
        `  "pr update-branch") echo update >> "${base}/updates"; exit 0 ;;`,
        `  "pr view") echo '{"number":5,"state":"OPEN","baseRefName":"dev"}' ;;`,
        `esac`,
      ].join("\n"),
    });
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(17);
    expect(r.err).toContain("PR 5 still not merged after 3 tries — left open");
    expect(fs.existsSync(path.join(base, "updates"))).toBe(false);
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
  });

  it("local: a squash that drops the branch's ledger rows puts them back (no merge=union)", async () => {
    const { repo, remote } = fixture();
    const LEDGER = ".bkit/friction.jsonl";
    // The ledger exists on dev with one row; dev and the branch each append one.
    git(repo, "checkout", "-q", "dev");
    write(repo, LEDGER, '{"id":"a"}\n');
    git(repo, "add", "-A");
    git(repo, "commit", "-qm", "ledger");
    git(repo, "push", "-q", "origin", "dev");
    write(repo, LEDGER, '{"id":"a"}\n{"id":"dev"}\n');
    git(repo, "commit", "-qam", "dev row");
    git(repo, "push", "-q", "origin", "dev");
    git(repo, "checkout", "-q", `feat/${FID}`);
    git(repo, "merge", "-q", "dev~1");
    write(repo, LEDGER, '{"id":"a"}\n{"id":"branch"}\n');
    git(repo, "commit", "-qam", "branch row");
    git(repo, "checkout", "-q", "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(git(remote, "show", `dev:${LEDGER}`).out.split("\n")).toEqual([
      '{"id":"a"}',
      '{"id":"dev"}',
      '{"id":"branch"}',
    ]);
  });

  it("land removes the worktree when only the copied .env is untracked", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    const wt = ownedWorktree(repo);
    write(wt, ".env", "TOKEN=x\n");
    write(wt, ".bkit/.env", "BKIT_TOKEN=x\n");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ worktree: { removed: true } });
    expect(fs.existsSync(wt)).toBe(false);
    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(false);
  });

  it("land keeps the worktree for real leftovers and names only them, not the copied .env", async () => {
    const { repo } = fixture();
    git(repo, "checkout", "-q", "dev");
    const wt = ownedWorktree(repo);
    write(wt, ".env", "TOKEN=x\n");
    write(wt, `docs/plans/${M}/logs/${FID}/notes.md`, "never committed\n");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      worktree: {
        removed: false,
        reason: "uncommitted",
        files: [`?? docs/plans/${M}/logs/${FID}/notes.md`],
      },
    });
  });

  it("local: lands and audits from a clone whose fetch refspec omits dev", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    git(repo, "config", "remote.origin.fetch", "+refs/heads/main:refs/remotes/origin/main");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
    expect(sha(repo, "origin/dev")).toBe(sha(remote, "dev"));
    expect(r.json).toMatchObject({ localDev: "fast-forwarded" });
  });

  it("a concurrent landing already moved local dev past this close: localDev is current, no publish advice", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    // Right after this close's push lands, a second close lands on top of it and
    // fast-forwards the main checkout's dev, before this close's own fast-forward.
    const base = tmp("race-after");
    const bin = stubBin({
      git: [
        `case "$*" in *"push origin HEAD:dev"*)`,
        `  "${REAL_GIT}" "$@"; rc=$?`,
        `  if [ $rc -eq 0 ] && [ ! -f "${base}/raced" ]; then`,
        `    : > "${base}/raced"; d="${base}/c$$"`,
        `    "${REAL_GIT}" clone -q "${remote}" "$d" && (cd "$d" && "${REAL_GIT}" -c user.email=t@t -c user.name=t commit -q --allow-empty -m "second close" && "${REAL_GIT}" push -q origin HEAD:dev)`,
        `    "${REAL_GIT}" -C "${repo}" fetch -q origin +refs/heads/dev:refs/remotes/origin/dev`,
        `    "${REAL_GIT}" -C "${repo}" merge -q --ff-only origin/dev`,
        `  fi`,
        `  exit $rc ;;`,
        `esac`,
        `exec "${REAL_GIT}" "$@"`,
      ].join("\n"),
    });
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
    expect(r.code).toBe(0);
    expect(git(remote, "log", "-2", "--format=%s", "dev").out).toBe(`second close\n${DONE}`);
    expect(r.json).toMatchObject({ localDev: "current" });
    expect(r.err).not.toContain("git pull --rebase origin dev && git push origin dev");
    expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
  });

  it("local: a locked throwaway checkout left by a killed close is removed, then the close lands", async () => {
    const { repo, remote } = fixture();
    git(repo, "checkout", "-q", "dev");
    const left = path.join(repo, ".worktrees", `_land-${FID}`);
    git(repo, "worktree", "add", "-q", "--lock", "--detach", left, "dev");
    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    expect(r.code).toBe(0);
    expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
    expect(fs.existsSync(left)).toBe(false);
  });

  /** gh for PR 5 that logs every call; `pr view` prints `view` (JSON), `pr merge` always succeeds. */
  const ghLogging = (view: string) => {
    const base = tmp("gh-log");
    return {
      base,
      bin: stubBin({
        gh: [
          `echo "$*" >> "${base}/calls"`,
          `case "$1 $2" in`,
          `  "pr merge") : > "${base}/merged"; exit 0 ;;`,
          `  "pr update-branch") exit 0 ;;`,
          `  "pr view") echo '${view}' ;;`,
          `esac`,
        ].join("\n"),
      }),
    };
  };
  const callsOf = (base: string) =>
    fs.existsSync(path.join(base, "calls")) ? read(base, "calls").trim().split("\n") : [];

  it("landPr refuses a main-based PR without retrying", async () => {
    const { repo } = fixture();
    const gh = ghLogging('{"number":5,"state":"OPEN","baseRefName":"main"}');
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(17);
    expect(r.err).toContain("releases stay manual");
    expect(callsOf(gh.base).filter((c) => c.startsWith("pr merge"))).toEqual([]);
    expect(callsOf(gh.base).filter((c) => c.startsWith("pr update-branch"))).toEqual([]);
  });

  it("landPr refuses when the PR base is unknown", async () => {
    const { repo } = fixture();
    const gh = ghLogging('{"number":5,"state":"OPEN"}');
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(17);
    expect(callsOf(gh.base).filter((c) => c.startsWith("pr merge"))).toEqual([]);
    expect(callsOf(gh.base).filter((c) => c.startsWith("pr update-branch"))).toEqual([]);
  });

  it("PR not open (closed): stops (17) at once, no retry", async () => {
    const { repo } = fixture();
    const gh = ghMergingOnRetry(squashOnRemote(repo), "CLOSED");
    const r = await land(
      repo,
      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
      "--pr=5",
      `--branch=feat/${FID}`,
    );
    expect(r.code).toBe(17);
    expect(r.err).toContain("did not reach MERGED (state=CLOSED)");
    expect(fs.existsSync(path.join(gh.base, "updates"))).toBe(false);
  });
});

describe("branches regenerate", { timeout: GIT_TIMEOUT }, () => {
  const STATUS = "docs/plans/202611/logs/1-x/status.jsonl";
  /** A feature branch declaring bkit:generate as `body`, with the run's status.jsonl left uncommitted. */
  function withGenerate(
    name: string,
    body: string | undefined,
    files: Record<string, string> = {},
  ) {
    const { clone } = featureBranch(name);
    const scripts = body === undefined ? {} : { "bkit:generate": body };
    commit(
      clone,
      { "package.json": JSON.stringify({ name: "x", scripts }), [STATUS]: "", ...files },
      "chore: generate script",
    );
    write(clone, STATUS, '{"type":"step-done"}\n');
    return clone;
  }
  const node = (js: string) => `node -e "${js}"`;
  const subject = (cwd: string) => git(cwd, "log", "-1", "--format=%s").out;
  const committedFiles = (clone: string) =>
    git(clone, "show", "--name-only", "--format=", "HEAD").out.split("\n").filter(Boolean);

  it("commits only what bkit:generate changed; the run's status.jsonl stays uncommitted", async () => {
    const clone = withGenerate(
      "regen-commit",
      node("require('fs').writeFileSync('docs/capabilities.md','fresh\\\\n')"),
    );
    const before = sha(clone);
    const r = await run(clone, ["regenerate", "--fid=1-x", `--file=${STATUS}`]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      outcome: "committed",
      head: sha(clone),
      paths: ["docs/capabilities.md"],
    });
    expect(subject(clone)).toBe("chore(1-x): regenerate before re-validating");
    expect(committedFiles(clone)).toEqual(["docs/capabilities.md"]);
    expect(git(clone, "status", "--porcelain").out).toBe(`M ${STATUS}`);
    const rows = read(clone, STATUS)
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l));
    expect(rows.at(-1)).toMatchObject({
      type: "engine-action",
      action: "regenerate",
      key: `regenerate/${before}`,
      ref: sha(clone),
    });
  });

  it("--attempt names the merge round in a fix commit", async () => {
    const clone = withGenerate(
      "regen-attempt",
      node("require('fs').writeFileSync('docs/capabilities.md','fresh\\\\n')"),
    );
    const r = await run(clone, ["regenerate", "--attempt=2"]);
    expect(r.code).toBe(0);
    expect(subject(clone)).toBe("fix(1-x): regenerate attempt 2");
  });

  it("commits a rewritten and a deleted tracked file", async () => {
    const clone = withGenerate(
      "regen-tracked",
      node(
        "const fs=require('fs');fs.writeFileSync('dist/a.js','new\\\\n');fs.rmSync('dist/old.js')",
      ),
      { "dist/a.js": "old\n", "dist/old.js": "gone\n" },
    );
    const r = await run(clone, ["regenerate"]);
    expect(r.code).toBe(0);
    expect(r.json?.paths).toEqual(["dist/a.js", "dist/old.js"]);
    expect(committedFiles(clone)).toEqual(["dist/a.js", "dist/old.js"]);
    expect(git(clone, "status", "--porcelain").out).toBe(`M ${STATUS}`);
  });

  it("reports unchanged and commits nothing when bkit:generate changed nothing", async () => {
    const clone = withGenerate("regen-unchanged", "true");
    const before = sha(clone);
    const r = await run(clone, ["regenerate"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ outcome: "unchanged", head: before, paths: [] });
    expect(sha(clone)).toBe(before);
  });

  it.each([
    ["no scripts", undefined],
    ["an empty script", ""],
  ])("reports undeclared and runs nothing with %s", async (_label, body) => {
    const clone = withGenerate("regen-undeclared", body);
    const before = sha(clone);
    const r = await run(clone, ["regenerate"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ outcome: "undeclared", head: before, paths: [] });
    expect(sha(clone)).toBe(before);
  });

  it("exits 25 when bkit:generate fails, logging its output, and commits nothing", async () => {
    const clone = withGenerate("regen-fail", "echo 'graph build broke' >&2; exit 3");
    const before = sha(clone);
    const r = await run(clone, ["regenerate"]);
    expect(r.code).toBe(25);
    expect(r.err).toContain("exited 3 on the branch");
    expect(r.err).toContain("graph build broke");
    expect(sha(clone)).toBe(before);
  });

  it("exits 25 and commits nothing when bkit:generate rewrites a path that was already changed", async () => {
    const clone = withGenerate(
      "regen-dirty",
      node(`require('fs').appendFileSync('${STATUS}','{}\\\\n')`),
    );
    const before = sha(clone);
    const r = await run(clone, ["regenerate"]);
    expect(r.code).toBe(25);
    expect(r.err).toContain(STATUS);
    expect(r.err).toContain("already held uncommitted changes");
    expect(sha(clone)).toBe(before);
  });

  it("refuses dev, and an --attempt that is not a whole number >= 1", async () => {
    const clone = withGenerate("regen-usage", "true");
    expect((await run(clone, ["regenerate", "--attempt=0"])).code).toBe(2);
    git(clone, "checkout", "-q", "-B", "dev");
    expect((await run(clone, ["regenerate"])).code).toBe(2);
  });
});

describe("branches scan-diff --since-step", { timeout: GIT_TIMEOUT }, () => {
  const STEP = "build-plan-gaps-remediate";
  const REL = "docs/plans/202611/logs/1-x/status.jsonl";
  const row = (r: Record<string, unknown>) => `${JSON.stringify(r)}\n`;
  /** A feature branch whose run has started and finished one earlier step; returns the run file. */
  function runWithEarlierStep(name: string) {
    const { clone } = featureBranch(name);
    commit(
      clone,
      { [REL]: row({ type: "workflow-started", workflow: "build", at: "2026-11-01T10:00:00Z" }) },
      "run start",
    );
    commit(
      clone,
      {
        [REL]: row({
          type: "step-done",
          workflow: "build",
          step: "build-plan-gaps",
          status: "DONE",
          at: "2026-11-01T10:05:00Z",
          parentSha: sha(clone),
          artifacts: [],
        }),
      },
      "earlier step",
    );
    return { clone, file: path.join(clone, REL) };
  }
  /** What `steps finish` does: append the step's row, then commit it with whatever is in the tree. */
  const finish = (clone: string) =>
    commit(
      clone,
      {
        [REL]: row({
          type: "step-done",
          workflow: "build",
          step: STEP,
          status: "DONE",
          at: "2026-11-01T10:10:00Z",
          parentSha: sha(clone),
          artifacts: [],
        }),
      },
      "step finish",
    );
  const scan = (clone: string, file: string) =>
    run(clone, ["scan-diff", `--since-step=${STEP}`, "--code", `--file=${file}`]);

  it("scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish", async () => {
    const { clone, file } = runWithEarlierStep("since-committed");
    commit(clone, { "src/fix.ts": "fix\n" }, "subagent fix");
    finish(clone);
    const r = await scan(clone, file);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/fix.ts"] });
  });

  it("scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it", async () => {
    const { clone, file } = runWithEarlierStep("since-uncommitted");
    write(clone, "src/fix.ts", "fix\n");
    finish(clone);
    const r = await scan(clone, file);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/fix.ts"] });
  });

  it("scan-diff --since-step --code exits 1 when the step changed only logs", async () => {
    const { clone, file } = runWithEarlierStep("since-logs");
    commit(clone, { "docs/plans/202611/logs/1-x/note.md": "note\n" }, "subagent logs");
    finish(clone);
    const r = await scan(clone, file);
    expect(r.code).toBe(1);
    expect(r.json).toEqual({ found: false, paths: [] });
  });

  it("scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix", async () => {
    const { clone, file } = runWithEarlierStep("since-takeover");
    commit(clone, { "src/fix.ts": "fix\n" }, "subagent fix");
    fs.appendFileSync(
      file,
      row({
        type: "step-done",
        workflow: "build",
        step: "build-takeover",
        status: "DONE",
        at: "2026-11-01T10:08:00Z",
        parentSha: sha(clone),
        uncommitted: true,
        artifacts: [],
      }),
    );
    finish(clone);
    const r = await scan(clone, file);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/fix.ts"] });
  });

  it("scan-diff --since-step with --paths on the plan file finds a plan-only change", async () => {
    const planPath = "docs/plans/202611/1-x-plan.md";
    const planPattern = "^docs/plans/202611/1-x-plan\\.md$";

    const planOnly = runWithEarlierStep("since-plan-only");
    commit(planOnly.clone, { [planPath]: "# Plan\n" }, "plan fix");
    finish(planOnly.clone);
    const codeScan = await scan(planOnly.clone, planOnly.file);
    expect(codeScan.code).toBe(1);
    expect(codeScan.json).toEqual({ found: false, paths: [] });
    const planScan = await run(planOnly.clone, [
      "scan-diff",
      `--since-step=${STEP}`,
      `--paths=${planPattern}`,
      `--file=${planOnly.file}`,
    ]);
    expect(planScan.code).toBe(0);
    expect(planScan.json).toEqual({ found: true, paths: [planPath] });

    const logsOnly = runWithEarlierStep("since-plan-logs-only");
    commit(logsOnly.clone, { "docs/plans/202611/logs/1-x/note.md": "note\n" }, "subagent logs");
    finish(logsOnly.clone);
    const logScan = await run(logsOnly.clone, [
      "scan-diff",
      `--since-step=${STEP}`,
      `--paths=${planPattern}`,
      `--file=${logsOnly.file}`,
    ]);
    expect(logScan.code).toBe(1);
    expect(logScan.json).toEqual({ found: false, paths: [] });
  });
});

describe("restoreBranchRows", { timeout: GIT_TIMEOUT }, () => {
  it("restoreBranchRows writes nothing through a symlinked ledger", () => {
    const dir = makeRepo("restore-symlink");
    const outside = tmp("restore-symlink-outside");
    const planted = path.join(outside, "planted");
    git(dir, "checkout", "-q", "-b", "feat");
    fs.mkdirSync(path.join(dir, "docs"), { recursive: true });
    fs.symlinkSync(planted, path.join(dir, "docs/evil.jsonl"));
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "feat: a symlinked ledger");
    git(dir, "checkout", "-q", "main");
    write(dir, "src.txt", "code v1\n");
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "main: moves on");
    const merge = git(dir, "merge", "--no-ff", "--no-commit", "-X", "ours", "feat");
    expect(merge.ok, merge.err).toBe(true);
    expect(fs.lstatSync(path.join(dir, "docs/evil.jsonl")).isSymbolicLink()).toBe(true);
    restoreBranchRows(dir, "feat");
    expect(fs.existsSync(planted)).toBe(false);
  });

  it("restoreBranchRows puts back a row in a ledger whose name git quotes", () => {
    const dir = makeRepo("restore-quoted");
    const quoted = 'docs/q"x.jsonl';
    write(dir, quoted, '{"key":"r0"}\n');
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "base: a quoted ledger");
    git(dir, "checkout", "-q", "-b", "feat");
    fs.appendFileSync(path.join(dir, quoted), '{"key":"r1"}\n');
    git(dir, "commit", "-q", "-am", "feat: a row");
    git(dir, "checkout", "-q", "main");
    fs.appendFileSync(path.join(dir, quoted), '{"key":"r2"}\n');
    git(dir, "commit", "-q", "-am", "main: another row");
    const merge = git(dir, "merge", "--no-ff", "--no-commit", "-X", "ours", "feat");
    expect(merge.ok, merge.err).toBe(true);
    expect(read(dir, quoted)).not.toContain('"r1"');
    restoreBranchRows(dir, "feat");
    expect(read(dir, quoted)).toContain('"r1"');
    expect(git(dir, "diff", "--cached", "--name-only", "-z").out).toContain(quoted);
  });
});
