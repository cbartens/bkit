import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { BKIT_GATE_CHANGED_SCRIPT } from "../../install/manifest";
import { runCommand } from "../lib";
import { PACKAGE_RUNNER } from "../../shared/package-manager";
import {
  changedBetween,
  changedFiles,
  deletedFiles,
  importersOf,
  snapshotTree,
} from "./tests-changed";
import { testsCommand } from "./tests";
import { newRecord, writeRecord } from "./ledgers";

const dirs: string[] = [];
const tmp = (prefix: string) => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
  dirs.push(d);
  return d;
};

const GIT_ENV = {
  ...process.env,
  GIT_AUTHOR_NAME: "t",
  GIT_AUTHOR_EMAIL: "t@t",
  GIT_COMMITTER_NAME: "t",
  GIT_COMMITTER_EMAIL: "t@t",
};
const STATIC = "bkit:gate:static";

/**
 * A committed checkout declaring `scripts`, with `src/a.ts` and `src/b.ts` tracked, and a
 * fake package runner on PATH that writes each argument it got, one per line, to
 * $FAKE_ARGS, then exits FAKE_EXIT. With FAKE_LOCK_GIVEUP it writes a tests-lock give-up to
 * $LOCAL_STACK_LOCK_STATUS_FILE and exits 75; with FAKE_LOCK_HELD it writes a hold-limit stop
 * there and exits 124.
 */
let cwd: string;
let argsFile: string;
const git = (...args: string[]) =>
  spawnSync("git", ["-C", cwd, ...args], { encoding: "utf-8", env: GIT_ENV }).stdout.trim();
const write = (rel: string, body = "x\n") => {
  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
  fs.writeFileSync(path.join(cwd, rel), body);
};
const commit = (message: string) => {
  git("add", "-A");
  git("commit", "-q", "-m", message);
  return git("rev-parse", "HEAD");
};
function checkout(scripts: Record<string, string>) {
  cwd = tmp("bkit-tests-changed-");
  git("init", "-q");
  fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ scripts }));
  fs.writeFileSync(path.join(cwd, ".gitignore"), "ignored/\n");
  write("src/a.ts");
  write("src/b.ts");
  return commit("base");
}
beforeEach(() => {
  const bin = tmp("bkit-tests-changed-bin-");
  argsFile = path.join(bin, "args");
  fs.writeFileSync(
    path.join(bin, PACKAGE_RUNNER),
    '#!/bin/sh\nfor a in "$@"; do echo "$a" >> "$FAKE_ARGS"; done\necho "ran $1"\n' +
      'if [ -n "$SLOP_BASE_REF" ]; then echo "slop-base=$SLOP_BASE_REF"; fi\n' +
      'if [ -n "$FAKE_LOCK_GIVEUP" ]; then echo "[machine-lock] a reworded line the engine never reads"; printf "lock=tests\\noutcome=gave-up\\nholder=another agent — /tmp/holder (pid 123, since 12:00:00)\\n" > "$LOCAL_STACK_LOCK_STATUS_FILE"; exit 75; fi\n' +
      'if [ -n "$FAKE_LOCK_HELD" ]; then printf "lock=tests\\noutcome=held-too-long\\nholder=this gate — /tmp/here (pid 9, since 12:00:00)\\n" > "$LOCAL_STACK_LOCK_STATUS_FILE"; exit 124; fi\n' +
      'exit "${FAKE_EXIT:-0}"\n',
    { mode: 0o755 },
  );
  vi.stubEnv("FAKE_ARGS", argsFile);
  vi.stubEnv("FAKE_EXIT", "0");
  vi.stubEnv("SLOP_BASE_REF", undefined);
  vi.stubEnv("PATH", `${bin}:${process.env.PATH}`);
});
afterEach(() => {
  vi.unstubAllEnvs();
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

/** The arguments the fake runner got, or null when it never ran. */
const ranWith = () =>
  fs.existsSync(argsFile) ? fs.readFileSync(argsFile, "utf-8").trim().split("\n") : null;

async function changed(argv: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(["tests", "changed", ...argv, "--json"], [testsCommand], {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return {
    code,
    json: out.length ? (JSON.parse(out.join("")) as Record<string, unknown>) : undefined,
    err: err.join(""),
  };
}

describe("changedFiles", () => {
  it("lists modified, staged and untracked files, and leaves out ignored and deleted ones", () => {
    const base = checkout({});
    write("src/a.ts", "changed\n");
    write("src/new.ts");
    write("ignored/out.ts");
    fs.rmSync(path.join(cwd, "src/b.ts"));
    write("src/staged.ts");
    git("add", "src/staged.ts");
    expect(changedFiles(cwd, base)).toEqual(["src/a.ts", "src/new.ts", "src/staged.ts"]);
  });

  it("adds files changed in commits since the base, and drops one a later commit deleted", () => {
    const base = checkout({});
    write("src/a.ts", "committed\n");
    write("src/gone.ts");
    commit("step work");
    fs.rmSync(path.join(cwd, "src/gone.ts"));
    commit("drop gone");
    write("src/later.ts");
    expect(changedFiles(cwd, base)).toEqual(["src/a.ts", "src/later.ts"]);
    expect(changedFiles(cwd, git("rev-parse", "HEAD"))).toEqual(["src/later.ts"]);
  });

  it("leaves out bkit bookkeeping records while keeping source and non-bookkeeping docs", () => {
    const base = checkout({});
    write("docs/plans/202611/1-x-plan.md");
    write("docs/plans/202611/logs/1-x/build-brief-1-1.md");
    write("docs/plans/202611/logs/1-x/status.jsonl");
    write("docs/audits/202611/security.md");
    write("docs/decisions.jsonl");
    write("docs/deferrals.jsonl");
    write("docs/failures.jsonl");
    write("docs/knowledge.jsonl");
    write("docs/roadmap.md");
    write(".bkit/friction.jsonl");
    write(".bkit/issues.jsonl");
    write(".bkit/stats.jsonl");
    write("docs/decisions.jsonl.bkit-lock");
    write("src/a.ts", "edited\n");
    write("docs/architecture.md", "updated\n");
    write(".bkit/core/workflows/bkit-build.md", "updated\n");
    expect(changedFiles(cwd, base)).toEqual([
      ".bkit/core/workflows/bkit-build.md",
      "docs/architecture.md",
      "src/a.ts",
    ]);
  });
});

describe("snapshotTree / changedBetween", () => {
  it("the tested snapshot holds uncommitted and untracked files", () => {
    checkout({});
    const head = git("rev-parse", "HEAD");
    write("src/a.ts", "changed\n");
    write("src/new.ts", "new\n");
    write("ignored/out.ts");
    fs.rmSync(path.join(cwd, "src/b.ts"));
    const sha = snapshotTree(cwd);
    expect(sha).toMatch(/^[0-9a-f]{40}$/);
    expect(git("cat-file", "-t", sha!)).toBe("commit");
    expect(git("rev-parse", `${sha!}^`)).toBe(head);
    expect(git("ls-tree", "-r", "--name-only", sha!).split("\n")).toEqual([
      ".gitignore",
      "package.json",
      "src/a.ts",
      "src/new.ts",
    ]);
    expect(git("show", `${sha!}:src/a.ts`)).toBe("changed");
  });

  it("snapshotting leaves the index and working tree as they were", () => {
    checkout({});
    write("src/a.ts", "changed\n");
    write("src/staged.ts");
    git("add", "src/staged.ts");
    write("src/new.ts");
    const before = {
      status: git("status", "--porcelain=v1", "-uall"),
      cached: git("diff", "--cached", "--name-status"),
      refs: git("for-each-ref"),
      head: git("rev-parse", "HEAD"),
      stash: git("stash", "list"),
    };
    expect(snapshotTree(cwd)).toMatch(/^[0-9a-f]{40}$/);
    expect({
      status: git("status", "--porcelain=v1", "-uall"),
      cached: git("diff", "--cached", "--name-status"),
      refs: git("for-each-ref"),
      head: git("rev-parse", "HEAD"),
      stash: git("stash", "list"),
    }).toEqual(before);
  });

  it("a checkout with no commit yet snapshots with no parent", () => {
    cwd = tmp("bkit-tests-changed-empty-");
    git("init", "-q");
    write("src/a.ts");
    const sha = snapshotTree(cwd);
    expect(git("cat-file", "-t", sha!)).toBe("commit");
    expect(git("rev-list", "--parents", "-n", "1", sha!)).toBe(sha);
  });

  it("changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart", () => {
    checkout({});
    write("src/a.ts", "changed\n");
    const snap = snapshotTree(cwd)!;
    expect(changedBetween(cwd, snap)).toEqual({ files: [], deleted: [] });
    write("src/a.ts", "changed again\n");
    write("src/new.ts");
    fs.rmSync(path.join(cwd, "src/b.ts"));
    expect(changedBetween(cwd, snap)).toEqual({
      files: ["src/a.ts", "src/new.ts"],
      deleted: ["src/b.ts"],
    });
  });

  it("changedBetween is null when the snapshot is gone", () => {
    checkout({});
    expect(changedBetween(cwd, "f".repeat(40))).toBeNull();
  });

  it("changedBetween leaves out bkit bookkeeping records from both files and deleted", () => {
    checkout({});
    write("docs/plans/202611/logs/1-x/old-log.md", "old\n");
    write("docs/roadmap.md", "old\n");
    const snap = snapshotTree(cwd)!;
    fs.rmSync(path.join(cwd, "docs/plans/202611/logs/1-x/old-log.md"));
    write("docs/plans/202611/logs/1-x/status.jsonl", "{}\n");
    write("docs/plans/202611/1-x-plan.md", "plan\n");
    write("docs/audits/202611/gates.md", "audit\n");
    write("docs/decisions.jsonl", "{}\n");
    write("docs/roadmap.md", "new\n");
    write(".bkit/friction.jsonl", "{}\n");
    write(".bkit/stats.jsonl", "{}\n");
    write(".bkit/friction.jsonl.bkit-lock", "");
    expect(changedBetween(cwd, snap)).toEqual({ files: [], deleted: [] });
    write("src/a.ts", "code\n");
    fs.rmSync(path.join(cwd, "src/b.ts"));
    expect(changedBetween(cwd, snap)).toEqual({
      files: ["src/a.ts"],
      deleted: ["src/b.ts"],
    });
  });
});

describe("deletedFiles", () => {
  it("deletedFiles lists a file removed since the base", () => {
    const base = checkout({});
    write("src/gone.ts");
    write("src/back.ts");
    commit("more");
    const start = git("rev-parse", "HEAD");
    fs.rmSync(path.join(cwd, "src/a.ts"));
    fs.rmSync(path.join(cwd, "src/back.ts"));
    commit("drop a and back");
    write("src/back.ts", "restored\n");
    fs.rmSync(path.join(cwd, "src/b.ts"));
    expect(deletedFiles(cwd, start)).toEqual(["src/a.ts", "src/b.ts"]);
    expect(deletedFiles(cwd, base)).toEqual(["src/a.ts", "src/b.ts"]);
  });

  it("deletedFiles leaves out deleted bkit bookkeeping records", () => {
    checkout({});
    write("docs/plans/202611/logs/1-x/build-brief-1-1.md");
    write("docs/decisions.jsonl");
    write(".bkit/friction.jsonl");
    const start = commit("bookkeeping");
    fs.rmSync(path.join(cwd, "docs/plans/202611/logs/1-x/build-brief-1-1.md"));
    fs.rmSync(path.join(cwd, "docs/decisions.jsonl"));
    fs.rmSync(path.join(cwd, ".bkit/friction.jsonl"));
    expect(deletedFiles(cwd, start)).toEqual([]);
  });
});

describe("importersOf", () => {
  it("importersOf lists the unchanged files that import or reference a deleted file's path", () => {
    checkout({});
    write("src/widget.ts", "export const w = 1;\n");
    write("src/user.ts", 'import { w } from "./widget";\n');
    write("docs/notes.md", "see src/widget.ts for details\n");
    write("docs/prose.md", "see widget for details\n");
    write("src/other.ts", "export const o = 2;\n");
    const base = commit("widget");
    fs.rmSync(path.join(cwd, "src/widget.ts"));
    fs.rmSync(path.join(cwd, "src/a.ts"));
    expect(importersOf(cwd, base, ["src/widget.ts", "src/lonely.ts"])).toEqual(
      new Map([
        ["src/widget.ts", ["docs/notes.md", "src/user.ts"]],
        ["src/lonely.ts", []],
      ]),
    );
  });

  it("importersOf leaves out a file that no longer exists", () => {
    checkout({});
    write("src/widget.ts", "export const w = 1;\n");
    write("src/user.ts", 'import { w } from "./widget";\n');
    const base = commit("widget");
    fs.rmSync(path.join(cwd, "src/widget.ts"));
    fs.rmSync(path.join(cwd, "src/user.ts"));
    expect(importersOf(cwd, base, ["src/widget.ts"])).toEqual(new Map([["src/widget.ts", []]]));
  });

  it("importersOf returns null when the base tree cannot be searched", () => {
    checkout({});
    write("src/widget.ts", "export const w = 1;\n");
    write("src/user.ts", 'import { w } from "./widget";\n');
    const base = commit("widget");
    const blob = git("rev-parse", `${base}:src/user.ts`);
    fs.rmSync(path.join(cwd, ".git/objects", blob.slice(0, 2), blob.slice(2)));
    fs.rmSync(path.join(cwd, "src/widget.ts"));
    expect(importersOf(cwd, base, ["src/widget.ts"])).toBeNull();
    expect(importersOf(cwd, "0".repeat(40), ["src/widget.ts"])).toBeNull();
  });

  it("importersOf returns null when a blob is unreadable even though another file matched", () => {
    checkout({});
    write("src/widget.ts", "export const w = 1;\n");
    write("src/user.ts", 'import { w } from "./widget";\n');
    const base = commit("widget");
    const blob = git("rev-parse", `${base}:src/widget.ts`);
    fs.rmSync(path.join(cwd, ".git/objects", blob.slice(0, 2), blob.slice(2)));
    fs.rmSync(path.join(cwd, "src/widget.ts"));
    expect(importersOf(cwd, base, ["src/widget.ts"])).toBeNull();
  });

  it("importersOf leaves out bkit bookkeeping records that mention a deleted file", () => {
    checkout({});
    write("src/widget.ts", "export const w = 1;\n");
    write("src/user.ts", 'import { w } from "./widget";\n');
    write("docs/plans/202611/1-widget-plan.md", "delete src/widget.ts\n");
    write("docs/decisions.jsonl", '{"summary":"src/widget.ts"}\n');
    write(".bkit/friction.jsonl", '{"summary":"src/widget.ts"}\n');
    const base = commit("widget");
    fs.rmSync(path.join(cwd, "src/widget.ts"));
    expect(importersOf(cwd, base, ["src/widget.ts"])).toEqual(
      new Map([["src/widget.ts", ["src/user.ts"]]]),
    );
  });

  it("importersOf ignores bare common stems like config or user while finding real importers", () => {
    checkout({});
    write("packages/ai/src/prompts/error-analysis/config.ts", "export const cfg = 1;\n");
    write("packages/ai/src/prompts/error-analysis/user.ts", "export const usr = 1;\n");
    write(
      "packages/ai/src/prompts/error-analysis/runner.ts",
      'import { cfg } from "./config.js";\nimport { usr } from "./user";\n',
    );
    write(
      "packages/ai/src/prompts/error-analysis/sub/helper.ts",
      'import { cfg } from "../config";\n',
    );
    write("packages/ai/src/prompts/index.ts", 'import { cfg } from "./error-analysis/config";\n');
    write("packages/ai/src/app.ts", 'import { usr } from "@/prompts/error-analysis/user";\n');
    write("packages/web/src/app.ts", 'export const config = { user: "alice" };\n');
    write("packages/web/src/other.ts", 'import { c } from "./config";\n');
    write(
      "packages/ai/src/prompts/error-analysis/other.ts",
      'import { s } from "./config-schema";\n',
    );
    write("packages/ai/src/prompts/error-analysis/sub/local.ts", 'import { c } from "./config";\n');
    const base = commit("prompts");
    fs.rmSync(path.join(cwd, "packages/ai/src/prompts/error-analysis/config.ts"));
    fs.rmSync(path.join(cwd, "packages/ai/src/prompts/error-analysis/user.ts"));
    expect(
      importersOf(cwd, base, [
        "packages/ai/src/prompts/error-analysis/config.ts",
        "packages/ai/src/prompts/error-analysis/user.ts",
      ]),
    ).toEqual(
      new Map([
        [
          "packages/ai/src/prompts/error-analysis/config.ts",
          [
            "packages/ai/src/prompts/error-analysis/runner.ts",
            "packages/ai/src/prompts/error-analysis/sub/helper.ts",
            "packages/ai/src/prompts/index.ts",
          ],
        ],
        [
          "packages/ai/src/prompts/error-analysis/user.ts",
          ["packages/ai/src/app.ts", "packages/ai/src/prompts/error-analysis/runner.ts"],
        ],
      ]),
    );
  });

  it("importersOf matches relative and filename references for root-level deleted files without matching bare words", () => {
    checkout({});
    write("config.ts", "export const rootCfg = 1;\n");
    write("index.ts", 'import { rootCfg } from "./config";\n');
    write("src/app.ts", 'import { rootCfg } from "../config.js";\n');
    write("scripts/run.sh", "tsx config.ts\n");
    write("src/other.ts", 'import { localCfg } from "./config";\n');
    write("src/prose.ts", "export const config = 1;\n");
    write("docs/nested.md", "see packages/a/config.ts\n");
    const base = commit("root-config");
    fs.rmSync(path.join(cwd, "config.ts"));
    expect(importersOf(cwd, base, ["config.ts"])).toEqual(
      new Map([["config.ts", ["index.ts", "scripts/run.sh", "src/app.ts"]]]),
    );
  });
});

describe("tests changed", () => {
  it("tests changed with a --lock-wait-s that is not a whole number exits 2 and runs no gate", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x", [STATIC]: "y" });
    write("src/a.ts", "changed\n");
    const results = await Promise.all(
      ["-1", "1.5", "bad"].map((value) =>
        changed([`--lock-wait-s=${value}`, `--fallback=${STATIC}`]),
      ),
    );
    expect(results.map((result) => result.code)).toEqual([2, 2, 2]);
    expect(results.map((result) => result.err)).toEqual([
      expect.stringContaining("--lock-wait-s takes a whole number >= 0"),
      expect.stringContaining("--lock-wait-s takes a whole number >= 0"),
      expect.stringContaining("--lock-wait-s takes a whole number >= 0"),
    ]);
    expect(ranWith()).toBeNull();
  });

  it("runs bkit:gate:changed with the changed files as its arguments", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x", [STATIC]: "y" });
    write("src/a.ts", "changed\n");
    write("src/new.ts");
    const r = await changed([`--fallback=${STATIC}`]);
    expect(r.code).toBe(0);
    expect(ranWith()).toEqual([BKIT_GATE_CHANGED_SCRIPT, "src/a.ts", "src/new.ts"]);
    expect(r.json).toMatchObject({
      files: ["src/a.ts", "src/new.ts"],
      gate: BKIT_GATE_CHANGED_SCRIPT,
      verdict: "PASS",
      exitCode: 0,
    });
    expect(r.err).toContain(`ran ${BKIT_GATE_CHANGED_SCRIPT}`);
  });

  it("counts files committed since --base", async () => {
    const base = checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    write("src/b.ts", "committed\n");
    commit("step work");
    const r = await changed([`--base=${base}`]);
    expect(r.code).toBe(0);
    expect(ranWith()).toEqual([BKIT_GATE_CHANGED_SCRIPT, "src/b.ts"]);
  });

  it("returns FAIL with exit 1 when bkit:gate:changed fails", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    write("src/a.ts", "changed\n");
    vi.stubEnv("FAKE_EXIT", "2");
    const r = await changed([]);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ verdict: "FAIL", exitCode: 2 });
  });

  it("runs nothing and exits 0 when no file changed", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x", [STATIC]: "y" });
    const r = await changed([`--fallback=${STATIC}`]);
    expect(r.code).toBe(0);
    expect(ranWith()).toBeNull();
    expect(r.json).toMatchObject({ files: [], gate: null, verdict: null, exitCode: null });
  });

  it("runs nothing and exits 0 when only bkit bookkeeping records changed", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x", [STATIC]: "y" });
    write("docs/plans/202611/logs/1-x/build-brief-1-1.md", "brief\n");
    write("docs/decisions.jsonl", "{}\n");
    write(".bkit/friction.jsonl", "{}\n");
    const r = await changed([`--fallback=${STATIC}`]);
    expect(r.code).toBe(0);
    expect(ranWith()).toBeNull();
    expect(r.json).toMatchObject({ files: [], gate: null, verdict: null, exitCode: null });
  });

  it("runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: " ", [STATIC]: "y" });
    write("src/a.ts", "changed\n");
    const r = await changed([`--fallback=${STATIC}`]);
    expect(r.code).toBe(0);
    expect(ranWith()).toEqual([STATIC]);
    expect(r.json).toMatchObject({ files: ["src/a.ts"], gate: STATIC, verdict: "PASS" });
  });

  it("runs the --fallback gate even when no file changed, as it did before", async () => {
    checkout({ [STATIC]: "y" });
    const r = await changed([`--fallback=${STATIC}`]);
    expect(r.code).toBe(0);
    expect(ranWith()).toEqual([STATIC]);
  });

  it("exits 3 when neither bkit:gate:changed nor the --fallback gate is declared", async () => {
    checkout({});
    write("src/a.ts", "changed\n");
    const r = await changed([`--fallback=${STATIC}`]);
    expect(r.code).toBe(3);
    expect(ranWith()).toBeNull();
    expect(r.err).toContain(BKIT_GATE_CHANGED_SCRIPT);
  });

  it("exits 4 when the gate could not run", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    write("src/a.ts", "changed\n");
    vi.stubEnv("FAKE_EXIT", "127");
    const r = await changed([]);
    expect(r.code).toBe(4);
    expect(r.json).toMatchObject({ verdict: null, exitCode: 127 });
  });

  it("changed-since exits 81 with the holder read from the status file", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    write("src/a.ts", "changed\n");
    const temp = tmp("bkit-tests-changed-temp-");
    vi.stubEnv("TMPDIR", temp);
    vi.stubEnv("FAKE_LOCK_GIVEUP", "1");
    const r = await changed(["--lock-wait-s=0"]);
    expect(r.code).toBe(81);
    expect(r.json).toMatchObject({
      verdict: null,
      exitCode: 75,
      lockHolder: "another agent — /tmp/holder (pid 123, since 12:00:00)",
    });
    expect(fs.readdirSync(temp)).toEqual([]);
  });

  it("exits 4 with no verdict when the status file says the hold limit stopped the gate", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    write("src/a.ts", "changed\n");
    vi.stubEnv("FAKE_LOCK_HELD", "1");
    const r = await changed([]);
    expect(r.code).toBe(4);
    expect(r.json).toMatchObject({ verdict: null, exitCode: 124 });
  });

  it("exits 1 when the gate exits 75 and writes no status file", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    write("src/a.ts", "changed\n");
    vi.stubEnv("FAKE_EXIT", "75");
    const r = await changed([]);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ verdict: "FAIL", exitCode: 75, lockHolder: null });
  });

  it("refuses a --base that names no commit", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    const r = await changed(["--base=no-such-ref"]);
    expect(r.code).toBe(2);
    expect(ranWith()).toBeNull();
  });

  it("tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        scripts: { [BKIT_GATE_CHANGED_SCRIPT]: "x" },
        bkit: { workflows: { maxLoadPerCore: 0.000001 } },
      }),
    );
    commit("set low load limit");
    write("src/a.ts", "changed\n");
    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
    vi.stubEnv("CI", undefined);
    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
    const r = await changed(["--lock-wait-s=0"]);
    expect(r.code).toBe(81);
    expect(ranWith()).toBeNull();
    expect(r.json).toMatchObject({
      verdict: null,
      exitCode: 75,
      lockHolder: expect.stringContaining("1-minute load"),
    });
  });

  it("tests changed prints the waiting-for-room note while it waits", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        scripts: { [BKIT_GATE_CHANGED_SCRIPT]: "x" },
        bkit: { workflows: { maxLoadPerCore: 0.000001 } },
      }),
    );
    commit("set low load limit");
    write("src/a.ts", "changed\n");
    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
    vi.stubEnv("CI", undefined);
    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
    const r = await changed(["--lock-wait-s=0"]);
    expect(r.code).toBe(81);
    expect(r.err).toContain("waiting for room");
    expect(ranWith()).toBeNull();
  });
});

describe("tests changed default base", () => {
  const STATUS_REL = "docs/plans/202611/logs/1-x/status.jsonl";
  const appendRow = (row: Record<string, unknown>) => {
    const file = path.join(cwd, STATUS_REL);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.appendFileSync(file, `${JSON.stringify(row)}\n`);
  };

  it("a feature without an active run does not inherit the sole foreign run slop base", async () => {
    const a = checkout({ [STATIC]: "x" });
    write("src/b.ts", "local dev\n");
    const b = commit("local dev start");
    git("checkout", "-qb", "feat/current");
    expect(git("branch", "--show-current")).toBe("feat/current");
    expect(spawnSync("git", ["merge-base", "--is-ancestor", a, b], { cwd }).status).toBe(0);
    vi.stubEnv("SLOP_BASE_REF", undefined);
    vi.stubEnv("BKIT_SLOP_RUN_START_BASE", undefined);
    const current = "docs/plans/202612/logs/current/status.jsonl";
    const foreign = "docs/plans/202612/logs/foreign/status.jsonl";
    const started = (parentSha: string) => ({
      type: "workflow-started",
      workflow: "build",
      parentSha,
      at: "2026-12-01T00:00:00Z",
    });
    write(foreign, JSON.stringify(started(a)) + "\n");
    write(
      current,
      [started(b), { type: "workflow-done", workflow: "build", at: "2026-12-01T00:01:00Z" }]
        .map((row) => JSON.stringify(row))
        .join("\n") + "\n",
    );
    write("src/a.ts", "feature edit\n");

    const closed = await changed([`--fallback=${STATIC}`]);
    expect(closed.code).toBe(0);
    expect(closed.json).toMatchObject({ files: ["src/a.ts"], gate: STATIC, verdict: "PASS" });
    expect(closed.err).toContain(`ran ${STATIC}`);
    expect.soft(closed.err, "completed current run").not.toContain("slop-base=");
    fs.rmSync(path.join(cwd, current));
    const absent = await changed([`--fallback=${STATIC}`]);
    expect(absent.code).toBe(0);
    expect(absent.json).toMatchObject({ files: ["src/a.ts"], gate: STATIC, verdict: "PASS" });
    expect(absent.err).toContain(`ran ${STATIC}`);
    expect.soft(absent.err, "absent current journal").not.toContain("slop-base=");

    write(current, JSON.stringify(started(b)) + "\n");
    const active = await changed([`--fallback=${STATIC}`]);
    expect(active.code).toBe(0);
    expect(active.json).toMatchObject({ files: ["src/a.ts"], gate: STATIC, verdict: "PASS" });
    expect(active.err).toContain(`slop-base=${b}`);
    expect(active.err).not.toContain(`slop-base=${a}`);
  });

  it("tests changed passes the active run's start commit to the gate as SLOP_BASE_REF", async () => {
    const start = checkout({ [STATIC]: "x" });
    git("checkout", "-qb", "feat/1-x");
    appendRow({
      type: "workflow-started",
      workflow: "build",
      parentSha: start,
      at: "2026-12-01T00:00:00Z",
    });
    write("src/a.ts", "feature edit\n");
    const head = commit("feature changes after run start");
    expect(spawnSync("git", ["merge-base", "--is-ancestor", start, "HEAD"], { cwd }).status).toBe(
      0,
    );
    const first = await changed([`--fallback=${STATIC}`]);
    expect(first.code).toBe(0);
    expect(first.json).toMatchObject({ gate: STATIC, verdict: "PASS", exitCode: 0 });
    expect(first.err).toContain(`slop-base=${start}`);
    expect(first.err.split(`slop base: ${start} — the run's start commit`)).toHaveLength(2);

    // --base remains the changed-file selector, independently of the scanner's base.
    const selection = await changed([`--fallback=${STATIC}`, `--base=${head}`]);
    expect(selection.code).toBe(0);
    expect(selection.err).toContain(`slop-base=${start}`);
    vi.stubEnv("SLOP_BASE_REF", head);
    const override = await changed([`--fallback=${STATIC}`]);
    expect(override.code).toBe(0);
    expect(override.err).toContain(`slop-base=${head}`);
    expect(override.err).not.toContain("slop base:");
    vi.stubEnv("SLOP_BASE_REF", "");
    expect((await changed([`--fallback=${STATIC}`])).err).toContain(`slop-base=${start}`);
    vi.stubEnv("SLOP_BASE_REF", undefined);
    fs.rmSync(path.join(cwd, STATUS_REL));
    const noRun = await changed([`--fallback=${STATIC}`]);
    expect(noRun.code).toBe(0);
    expect(noRun.json).toMatchObject({ gate: STATIC, verdict: "PASS" });
    expect(noRun.err).not.toContain("slop-base=");
    expect(noRun.err).not.toContain("slop base:");
  });
  /**
   * A run in flight: its start row in one commit, then a previous step that committed
   * `src/prev.ts` together with its `step-done` row. Returns nothing; HEAD is that commit.
   */
  function runWithPreviousStep() {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    appendRow({ type: "workflow-started", workflow: "build", at: "2026-11-01T10:00:00Z" });
    const start = commit("run start");
    write("src/prev.ts", "prev\n");
    appendRow({
      type: "step-done",
      workflow: "build",
      step: "build-plan-prev",
      status: "DONE",
      at: "2026-11-01T10:05:00Z",
      parentSha: start,
      artifacts: [],
    });
    commit("previous step");
  }

  it("lists a file the subagent committed after the last step-done commit", async () => {
    runWithPreviousStep();
    write("src/a.ts", "subagent edit\n");
    commit("subagent commit");
    const r = await changed([]);
    expect(r.json?.files).toEqual(["src/a.ts"]);
  });

  it("lists the same file when it is left uncommitted", async () => {
    runWithPreviousStep();
    write("src/a.ts", "subagent edit\n");
    const r = await changed([]);
    expect(r.json?.files).toEqual(["src/a.ts"]);
  });

  it("leaves out a file only the previous step's own commit touched", async () => {
    runWithPreviousStep();
    write("src/a.ts", "subagent edit\n");
    commit("subagent commit");
    const r = await changed([]);
    expect(r.json?.files).not.toContain("src/prev.ts");
    expect(r.json?.files).toEqual(["src/a.ts"]);
  });

  it("lists the subagent's file when a later commit sweeps in an uncommitted step-done row", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    appendRow({ type: "workflow-started", workflow: "build", at: "2026-11-01T10:00:00Z" });
    commit("run start");
    write("src/prev.ts", "prev\n");
    const prevHead = commit("previous step work");
    appendRow({
      type: "step-done",
      workflow: "build",
      step: "build-plan-prev",
      status: "DONE",
      at: "2026-11-01T10:05:00Z",
      parentSha: prevHead,
      uncommitted: true,
      artifacts: [],
    });
    write("src/a.ts", "subagent edit\n");
    commit("subagent commit sweeps the row");
    const r = await changed([]);
    expect(r.json?.files).toContain("src/a.ts");
    expect(r.json?.files).not.toContain("src/prev.ts");
  });

  it("lists the subagent's committed file when another feature's run is also in progress", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    git("checkout", "-q", "-B", "feat/1-x");
    appendRow({ type: "workflow-started", workflow: "build", at: "2026-11-01T10:00:00Z" });
    const start = commit("run start");
    appendRow({
      type: "step-done",
      workflow: "build",
      step: "build-plan-prev",
      status: "DONE",
      at: "2026-11-01T10:05:00Z",
      parentSha: start,
      artifacts: [],
    });
    commit("previous step");
    write(
      "docs/plans/202611/logs/2-y/status.jsonl",
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T11:00:00Z" })}\n`,
    );
    commit("another feature's run start");
    write("src/a.ts", "subagent edit\n");
    commit("subagent commit");
    const r = await changed([]);
    expect(r.json?.files).toEqual(["src/a.ts"]);
  });

  it("on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    git("checkout", "-q", "-B", "dev");
    appendRow({ type: "workflow-started", workflow: "build", at: "2026-11-01T10:00:00Z" });
    const start = commit("run start");
    appendRow({
      type: "step-done",
      workflow: "build",
      step: "build-plan-prev",
      status: "DONE",
      at: "2026-11-01T10:05:00Z",
      parentSha: start,
      artifacts: [],
    });
    commit("previous step");
    writeRecord(cwd, newRecord(cwd, "1-x", "dev"));
    write("src/foreign.ts", "foreign\n");
    commit("another agent's commit");
    write("src/a.ts", "debug edit\n");
    const r = await changed([]);
    expect(r.json?.files).toContain("src/a.ts");
    expect(r.json?.files).not.toContain("src/foreign.ts");
  });

  it("on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    git("checkout", "-q", "-B", "dev");
    appendRow({ type: "workflow-started", workflow: "build", at: "2026-11-01T10:00:00Z" });
    const start = commit("run start");
    appendRow({
      type: "step-done",
      workflow: "build",
      step: "build-plan-prev",
      status: "DONE",
      at: "2026-11-01T10:05:00Z",
      parentSha: start,
      artifacts: [],
    });
    commit("previous step");
    writeRecord(cwd, newRecord(cwd, "1-x", "dev"));
    write(
      "docs/plans/202611/logs/2-y/status.jsonl",
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T11:00:00Z" })}\n`,
    );
    commit("another feature's run start");
    write("src/foreign.ts", "foreign\n");
    commit("another agent's commit");
    appendRow({ type: "engine-call", workflow: "build", at: "2026-11-01T12:00:00Z" });
    write("src/a.ts", "debug edit\n");
    const r = await changed([]);
    expect(r.json?.files).toContain("src/a.ts");
    expect(r.json?.files).not.toContain("src/foreign.ts");
  });

  it("lists the subagent's committed file on an adopted branch when another feature's run is also in progress", async () => {
    checkout({ [BKIT_GATE_CHANGED_SCRIPT]: "x" });
    git("checkout", "-q", "-B", "dev");
    write(
      "docs/plans/202611/logs/2-y/status.jsonl",
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T09:00:00Z" })}\n`,
    );
    commit("another feature's run start");
    git("checkout", "-q", "-B", "claude/session");
    appendRow({ type: "workflow-started", workflow: "build", at: "2026-11-01T10:00:00Z" });
    const start = commit("run start");
    appendRow({
      type: "step-done",
      workflow: "build",
      step: "build-plan-prev",
      status: "DONE",
      at: "2026-11-01T10:05:00Z",
      parentSha: start,
      artifacts: [],
    });
    commit("previous step");
    write("src/a.ts", "subagent edit\n");
    commit("subagent commit");
    const r = await changed([]);
    expect(r.json?.files).toEqual(["src/a.ts"]);
  });
});
