// guard.integration.test.ts — `bkit guard retries` over a real temp git repository with a
// linked worktree. The retry log is written where the guard hooks write it
// (`<git common dir>/bkit-outbox/guard/retries.jsonl`); no ledger or filesystem is mocked.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";
import { localLimit } from "../../../../../vitest.timeout-budget";

import { runCommand } from "../lib";
import { COMMANDS } from "../registry";

vi.setConfig({ testTimeout: localLimit(60_000) });

const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

const git = (cwd: string, ...args: string[]) =>
  spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
    cwd,
    encoding: "utf-8",
  }).stdout.trim();

interface Fixture {
  main: string;
  worktree: string;
  retriesFile: string;
  rollupFile: string;
  frictionFile: string;
}

function fixture(): Fixture {
  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-guard-")));
  dirs.push(base);
  const main = path.join(base, "main");
  fs.mkdirSync(main);
  git(main, "init", "-q", "-b", "dev");
  fs.writeFileSync(path.join(main, "a.txt"), "a\n");
  git(main, "add", "-A");
  git(main, "commit", "-q", "-m", "base");
  const worktree = path.join(base, "wt");
  git(main, "worktree", "add", "-q", "-b", "feat/guard-x", worktree);
  const outbox = path.join(main, ".git", "bkit-outbox", "guard");
  fs.mkdirSync(outbox, { recursive: true });
  return {
    main,
    worktree,
    retriesFile: path.join(outbox, "retries.jsonl"),
    rollupFile: path.join(outbox, "rollup.json"),
    frictionFile: path.join(main, ".bkit", "friction.jsonl"),
  };
}

function retry(f: Fixture, at: string, rule: string, command: string): void {
  const row = {
    at,
    host: "claude",
    session: "s1",
    agent: "worker",
    cwd: f.worktree,
    fid: "1143-guard-refuse-instead",
    rule,
    command,
  };
  fs.appendFileSync(f.retriesFile, `${JSON.stringify(row)}\n`);
}

async function guard(cwd: string, ...argv: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(["guard", ...argv, "--json"], COMMANDS, {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, out: out.join(""), err: err.join("") };
}

function frictionRows(f: Fixture): Record<string, unknown>[] {
  if (!fs.existsSync(f.frictionFile)) return [];
  return fs
    .readFileSync(f.frictionFile, "utf-8")
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line) => JSON.parse(line) as Record<string, unknown>);
}

const rowsFor = (f: Fixture, rule: string) =>
  frictionRows(f).filter((r) => r["key"] === `guard-retry-${rule}`);

const latestCount = (f: Fixture, rule: string): number | undefined => {
  const rows = rowsFor(f, rule);
  return rows.length === 0 ? undefined : (rows[rows.length - 1]!["recurrenceCount"] as number);
};

const SINCE = "2026-12-01T00:00:00.000Z";

describe("bkit guard retries", () => {
  it("bkit guard retries › lists the retry lines since the given time", async () => {
    const f = fixture();
    retry(f, "2026-11-30T10:00:00.000Z", "git-stash-push", "git stash push -m marker-old");
    retry(f, "2026-12-02T10:00:00.000Z", "git-stash-push", "git stash push -m marker-new-one");
    retry(f, "2026-12-03T10:00:00.000Z", "git-reset", "git reset --hard marker-new-two");
    const res = await guard(f.main, "retries", `--since=${SINCE}`);
    expect(res.code).toBe(0);
    expect(res.out).toContain("marker-new-one");
    expect(res.out).toContain("marker-new-two");
    expect(res.out).not.toContain("marker-old");
  });

  it("bkit guard retries › appends one friction row per rule with the count of new retries", async () => {
    const f = fixture();
    retry(f, "2026-12-02T10:00:00.000Z", "git-stash-push", "git stash push -m one");
    retry(f, "2026-12-02T11:00:00.000Z", "git-stash-push", "git stash push -m two");
    retry(f, "2026-12-02T12:00:00.000Z", "git-reset", "git reset --hard HEAD~1");
    const res = await guard(f.main, "retries", `--since=${SINCE}`);
    expect(res.code).toBe(0);
    expect(rowsFor(f, "git-stash-push")).toHaveLength(1);
    expect(latestCount(f, "git-stash-push")).toBe(2);
    expect(rowsFor(f, "git-reset")).toHaveLength(1);
    expect(latestCount(f, "git-reset")).toBe(1);
    const stash = rowsFor(f, "git-stash-push")[0]!;
    expect((stash["by"] as Record<string, unknown>)["step"]).toBe("guard-retries");
  });

  it("bkit guard retries › a second roll-up over the same retries raises no count", async () => {
    const f = fixture();
    retry(f, "2026-12-02T10:00:00.000Z", "git-stash-push", "git stash push -m one");
    retry(f, "2026-12-02T11:00:00.000Z", "git-stash-push", "git stash push -m two");
    await guard(f.main, "retries", `--since=${SINCE}`);
    const before = fs.readFileSync(f.frictionFile, "utf-8");
    const again = await guard(f.main, "retries", `--since=${SINCE}`);
    expect(again.code).toBe(0);
    expect(latestCount(f, "git-stash-push")).toBe(2);
    expect(fs.readFileSync(f.frictionFile, "utf-8")).toBe(before);

    retry(f, "2026-12-03T09:00:00.000Z", "git-stash-push", "git stash push -m three");
    await guard(f.main, "retries", `--since=${SINCE}`);
    expect(latestCount(f, "git-stash-push")).toBe(3);
  });

  it("bkit guard retries › two roll-ups at once count each retry once", async () => {
    const f = fixture();
    for (let i = 0; i < 3; i += 1) {
      retry(f, `2026-12-02T10:0${i}:00.000Z`, "git-stash-push", `git stash push -m s${i}`);
    }
    for (let i = 0; i < 2; i += 1) {
      retry(f, `2026-12-02T11:0${i}:00.000Z`, "git-reset", `git reset --hard HEAD~${i + 1}`);
    }
    const [a, b] = await Promise.all([
      guard(f.main, "retries", `--since=${SINCE}`),
      guard(f.main, "retries", `--since=${SINCE}`),
    ]);
    expect(a.code).toBe(0);
    expect(b.code).toBe(0);
    expect(latestCount(f, "git-stash-push")).toBe(3);
    expect(latestCount(f, "git-reset")).toBe(2);
  });

  it("bkit guard retries › a retry before --since is counted by a later run with an earlier --since", async () => {
    const f = fixture();
    retry(f, "2026-11-20T10:00:00.000Z", "git-stash-push", "git stash push -m earlier");
    retry(f, "2026-12-02T10:00:00.000Z", "git-stash-push", "git stash push -m later");
    const first = await guard(f.main, "retries", `--since=${SINCE}`);
    expect(first.code).toBe(0);
    expect(latestCount(f, "git-stash-push")).toBe(1);
    const second = await guard(f.main, "retries", "--since=2026-11-01T00:00:00.000Z");
    expect(second.code).toBe(0);
    expect(latestCount(f, "git-stash-push")).toBe(2);
  });

  it("bkit guard retries › a bad --since exits 2 and rolls nothing up", async () => {
    const f = fixture();
    retry(f, "2026-12-02T10:00:00.000Z", "git-stash-push", "git stash push -m one");
    const res = await guard(f.main, "retries", "--since=not-a-time");
    expect(res.code).toBe(2);
    expect(frictionRows(f)).toEqual([]);
    expect(fs.existsSync(f.rollupFile)).toBe(false);
  });

  it("bkit guard retries › never writes command text into .bkit/friction.jsonl", async () => {
    const f = fixture();
    retry(f, "2026-12-02T10:00:00.000Z", "git-reset", "git reset --hard SECRET_MARKER_91");
    const res = await guard(f.main, "retries", `--since=${SINCE}`);
    expect(res.code).toBe(0);
    const text = fs.readFileSync(f.frictionFile, "utf-8");
    expect(text).toContain("guard-retry-git-reset");
    expect(text).not.toContain("SECRET_MARKER_91");
    expect(text).not.toContain("reset --hard");
  });
});
