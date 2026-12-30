// audits/repo/agent-text-ceiling.test.ts — #1028 — repo-only word ceiling for the text agents read.
//
// Runs scripts/gate/bkit-text-ceiling.mjs as a real process against fixture folders under
// os.tmpdir(). The record holds one ceiling per counted source: { prompts: { ceiling, reason },
// rules: { ceiling, reason }, workflows: { ceiling, reason } }.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { pathToFileURL } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";

const SCRIPT = path.resolve("scripts/gate/bkit-text-ceiling.mjs");

const made: string[] = [];
afterEach(() => {
  for (const dir of made.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

const words = (n: number): string => Array.from({ length: n }, (_, i) => `w${i}`).join(" ") + "\n";

interface Fixture {
  root: string;
  record: string;
}

const RULES_FILE = ".bkit/core/.agents/rules.md";
/** Words in the fixture's rules file, and its ceiling unless a test names another. */
const RULES_WORDS = 7;

function makeFixture(
  workflowFiles: Record<string, number>,
  promptFiles: Record<string, number>,
  ceilings?: { workflows: number; prompts: number; rules?: number },
): Fixture {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-text-ceiling-"));
  made.push(root);
  const wf = path.join(root, ".bkit/core/workflows");
  const pr = path.join(root, ".bkit/core/prompts");
  fs.mkdirSync(wf, { recursive: true });
  fs.mkdirSync(pr, { recursive: true });
  for (const [name, n] of Object.entries(workflowFiles))
    fs.writeFileSync(path.join(wf, name), words(n));
  for (const [name, n] of Object.entries(promptFiles))
    fs.writeFileSync(path.join(pr, name), words(n));
  fs.mkdirSync(path.dirname(path.join(root, RULES_FILE)), { recursive: true });
  fs.writeFileSync(path.join(root, RULES_FILE), words(RULES_WORDS));
  const sum = (o: Record<string, number>): number => Object.values(o).reduce((a, b) => a + b, 0);
  const c = ceilings ?? { workflows: sum(workflowFiles), prompts: sum(promptFiles) };
  const record = path.join(root, "scripts/gate/bkit-text-ceiling.json");
  fs.mkdirSync(path.dirname(record), { recursive: true });
  fs.writeFileSync(
    record,
    JSON.stringify(
      {
        prompts: { ceiling: c.prompts, reason: "prompts reason" },
        rules: { ceiling: c.rules ?? RULES_WORDS, reason: "rules reason" },
        workflows: { ceiling: c.workflows, reason: "workflows reason" },
      },
      null,
      2,
    ) + "\n",
  );
  return { root, record };
}

/** Rewrites the fixture's record without a `rules` entry: the shape written before rules.md was counted. */
function dropRulesEntry(fx: Fixture): void {
  const rec = JSON.parse(fs.readFileSync(fx.record, "utf-8"));
  delete rec.rules;
  fs.writeFileSync(fx.record, JSON.stringify(rec, null, 2) + "\n");
}

/** process.env without the git variables a hook can leak, so git only sees the fixture repo. */
function cleanEnv(): NodeJS.ProcessEnv {
  const env = { ...process.env };
  delete env.GIT_DIR;
  delete env.GIT_WORK_TREE;
  delete env.GIT_INDEX_FILE;
  return env;
}

function run(args: string[], fx: Fixture, cwd?: string) {
  const r = spawnSync("node", [SCRIPT, ...args, "--root", fx.root, "--record", fx.record], {
    encoding: "utf-8",
    cwd: cwd ?? fx.root,
    env: cleanEnv(),
  });
  return { status: r.status, out: `${r.stdout}${r.stderr}` };
}

function gitIn(fx: Fixture) {
  return (...a: string[]) => {
    const r = spawnSync(
      "git",
      ["-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", ...a],
      { cwd: fx.root, encoding: "utf-8", env: cleanEnv() },
    );
    return { status: r.status, out: `${r.stdout}${r.stderr}` };
  };
}

const promptFile = (fx: Fixture, name: string): string =>
  path.join(fx.root, ".bkit/core/prompts", name);

/** `git add` of one prompt file in the fixture repo: lower and update count the staged text. */
const stagePrompt = (fx: Fixture, name: string): void => {
  expect(gitIn(fx)("add", "--", `.bkit/core/prompts/${name}`).status).toBe(0);
};

type Side = (fx: Fixture) => void | Promise<void>;

/** A git repo on branch main with prompts p1.md (5) + p2.md (5) at a committed record of 10. */
function repoFixture() {
  const fx = makeFixture({ "a.md": 10 }, { "p1.md": 5, "p2.md": 5 });
  const git = gitIn(fx);
  expect(git("init", "-q", "-b", "main").status).toBe(0);
  expect(git("add", "-A").status).toBe(0);
  expect(git("commit", "-q", "-m", "baseline").status).toBe(0);
  const commit = async (side: Side, message: string) => {
    await side(fx);
    expect(git("commit", "-q", "-am", message).status).toBe(0);
  };
  const unmergedNames = () =>
    git("diff", "--name-only", "--diff-filter=U").out.trim().split("\n").filter(Boolean);
  return { fx, git, commit, unmergedNames };
}

/**
 * repoFixture, branch `b` from it, `sideA` committed on main and `sideB` on `b`, then
 * `git merge b` on main, or with `rebase`, `git rebase main` on `b`.
 */
async function mergeFixture(sideA: Side, sideB: Side, mode: "merge" | "rebase" = "merge") {
  const { fx, git, commit, unmergedNames } = repoFixture();
  expect(git("branch", "b").status).toBe(0);
  await commit(sideA, "side a");
  expect(git("checkout", "-q", "b").status).toBe(0);
  await commit(sideB, "side b");
  const setup = mode === "merge" ? [["checkout", "-q", "main"]] : [];
  for (const args of setup) expect(git(...args).status).toBe(0);
  const merge =
    mode === "merge" ? git("merge", "-q", "--no-edit", "b") : git("rebase", "-q", "main");
  return { fx, git, merge, unmerged: unmergedNames() };
}

const shorten = (name: string, n: number) => (fx: Fixture) => {
  fs.writeFileSync(promptFile(fx, name), words(n));
  stagePrompt(fx, name);
  expect(run(["lower"], fx).status).toBe(0);
};

const raiseTo = (name: string, n: number, reason: string) => async (fx: Fixture) => {
  fs.writeFileSync(promptFile(fx, name), words(n));
  stagePrompt(fx, name);
  await callUpdate({ root: fx.root, record: fx.record, reason });
};

const RECORD = "scripts/gate/bkit-text-ceiling.json";

interface UpdateOptions {
  root: string;
  record: string;
  reason: string;
  approved?: string;
}

/**
 * The script's exported write path for `update`, run as an agent runs it: the first try is refused
 * with the counts, the second carries the approved counts the refusal printed.
 */
async function callUpdate(opts: UpdateOptions): Promise<string> {
  const mod: { updateCeilings?: (o: UpdateOptions) => unknown } = await import(
    pathToFileURL(SCRIPT).href
  );
  expect(typeof mod.updateCeilings).toBe("function");
  const attempt = async (o: UpdateOptions) => String(await mod.updateCeilings?.(o));
  return attempt(opts).catch((e: Error) => {
    const approved = /--approved (\S+)/.exec(e.message)?.[1];
    if (approved === undefined) throw e;
    return attempt({ ...opts, approved });
  });
}

function readRecord(fx: Fixture): {
  workflows: { ceiling: number; reason: string };
  prompts: { ceiling: number; reason: string };
  rules: { ceiling: number; reason: string };
} {
  return JSON.parse(fs.readFileSync(fx.record, "utf-8"));
}

describe("bkit-text-ceiling check", () => {
  it("fails above the ceiling and names total, ceiling, grown files and the update command", () => {
    const fx = makeFixture(
      { "a.md": 10, "b.md": 10 },
      { "p.md": 5 },
      { workflows: 12, prompts: 5 },
    );
    const r = run(["check"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toContain("20");
    expect(r.out).toContain("12");
    expect(r.out).toMatch(/\b8\b/);
    expect(r.out).toMatch(/a\.md|b\.md/);
    expect(r.out).toContain(".bkit/authoring.md");
    expect(r.out).not.toContain('update --reason "<why>"');
    expect(r.out).toContain("pnpm bkit:text:ceiling update --reason");
    expect(r.out).toContain("Only the owner approves a raise");
    expect(r.out).toContain("yes in chat");
  });

  it("a failed word check names the manager's share of a raise", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 }, { workflows: 8, prompts: 5 });
    const r = run(["check"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toContain("Only the owner approves a raise");
    expect(r.out).toMatch(/the manager may/);
    expect(r.out).toContain("250 words per issue");
  });

  it("passes when a total equals its ceiling", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 });
    const r = run(["check"], fx);
    expect(r.status).toBe(0);
  });

  it("fails below the ceiling and names the lower command", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 }, { workflows: 10, prompts: 9 });
    const r = run(["check"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toContain("pnpm bkit:text:ceiling lower");
    expect(r.out).toContain(".bkit/authoring.md");
  });

  it("names only the files that grew since the record's last commit", () => {
    const fx = makeFixture({ "grew.md": 10, "same.md": 10 }, { "p.md": 5 });
    const git = (...a: string[]) =>
      spawnSync("git", ["-c", "user.name=t", "-c", "user.email=t@t", ...a], {
        cwd: fx.root,
        encoding: "utf-8",
      });
    expect(git("init", "-q").status).toBe(0);
    expect(git("add", "-A").status).toBe(0);
    expect(git("commit", "-q", "-m", "baseline").status).toBe(0);
    fs.writeFileSync(path.join(fx.root, ".bkit/core/workflows/grew.md"), words(25));
    const r = run(["check"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toContain("grew.md");
    expect(r.out).not.toContain("same.md");
  });

  it("check in a shallow clone names the largest files when the record commit is the shallow boundary", () => {
    const fx = makeFixture({ "big.md": 10, "small.md": 5 }, { "p.md": 5 });
    const git = gitIn(fx);
    expect(git("init", "-q", "-b", "main").status).toBe(0);
    expect(git("add", "-A").status).toBe(0);
    expect(git("commit", "-q", "-m", "baseline").status).toBe(0);
    fs.writeFileSync(path.join(fx.root, ".bkit/core/workflows/big.md"), words(20));
    expect(git("commit", "-q", "-am", "grow workflow above ceiling").status).toBe(0);
    const parent = scratchDir();
    const clone = path.join(parent, "shallow");
    const cloned = spawnSync(
      "git",
      ["clone", "-q", "--depth", "1", pathToFileURL(fx.root).href, clone],
      {
        encoding: "utf-8",
        env: cleanEnv(),
      },
    );
    expect(cloned.status, `${cloned.stdout}${cloned.stderr}`).toBe(0);
    const r = spawnSync("node", [SCRIPT, "check", "--root", clone], {
      encoding: "utf-8",
      cwd: clone,
      env: cleanEnv(),
    });
    const out = `${r.stdout}${r.stderr}`;
    expect(r.status, out).toBe(1);
    expect(out).toMatch(/Files that grew most:\n\s+\.bkit\/core\//);
    expect(out).toContain(".bkit/core/workflows/big.md");
  });
});

describe("bkit-text-ceiling lower and update", () => {
  it("update without a reason refuses and leaves the record unchanged", async () => {
    const fx = makeFixture({ "a.md": 20 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    const before = fs.readFileSync(fx.record, "utf-8");
    await expect(callUpdate({ root: fx.root, record: fx.record, reason: "" })).rejects.toThrow(
      /reason/,
    );
    expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
    await expect(callUpdate({ root: fx.root, record: fx.record, reason: "  " })).rejects.toThrow(
      /reason/,
    );
    expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
  });

  it("update with a reason rewrites both ceilings and stores the reason on the folder that grew", async () => {
    const fx = makeFixture({ "a.md": 20 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    await callUpdate({
      root: fx.root,
      record: fx.record,
      reason: "needed for new step",
    });
    const rec = readRecord(fx);
    expect(rec.workflows.ceiling).toBe(20);
    expect(rec.prompts.ceiling).toBe(5);
    expect(rec.workflows.reason).toBe("needed for new step");
    expect(rec.prompts.reason).toBe("prompts reason");
    expect(run(["check"], fx).status).toBe(0);
  });

  it.each([
    { label: "every total at its ceiling", wf: 10, ceilings: { workflows: 10, prompts: 5 } },
    { label: "a total below its ceiling", wf: 8, ceilings: { workflows: 10, prompts: 5 } },
  ])(
    "update with nothing to raise ($label) refuses and leaves the record unchanged",
    async ({ wf, ceilings }) => {
      const fx = makeFixture({ "a.md": wf }, { "p.md": 5 }, ceilings);
      const before = fs.readFileSync(fx.record, "utf-8");
      await expect(callUpdate({ root: fx.root, record: fx.record, reason: "why" })).rejects.toThrow(
        /nothing to raise/,
      );
      expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
    },
  );

  it("update with a total below its ceiling and none above names the lower command", async () => {
    const fx = makeFixture({ "a.md": 8 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    await expect(callUpdate({ root: fx.root, record: fx.record, reason: "why" })).rejects.toThrow(
      /pnpm bkit:text:ceiling lower/,
    );
  });

  it("update with nothing to raise names the other worktree whose total is above its ceiling, with a cd command", async () => {
    const { fx, git } = repoFixture();
    const parent = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-text-ceiling-wt-"));
    made.push(parent);
    const wt = path.join(parent, "build");
    expect(git("worktree", "add", "-q", "-b", "build", wt).status).toBe(0);
    fs.writeFileSync(path.join(wt, ".bkit/core/prompts/p1.md"), words(8));
    const err = await callUpdate({ root: fx.root, record: fx.record, reason: "why" }).then(
      () => null,
      (e: Error) => e,
    );
    expect(err?.message).toMatch(/nothing to raise/);
    expect(err?.message).toContain(fs.realpathSync(wt));
    expect(err?.message).toContain("prompts +3");
    expect(err?.message).toContain(`cd '${fs.realpathSync(wt)}' && pnpm bkit:text:ceiling update`);
    expect(err?.message).not.toContain(`cd '${fs.realpathSync(fx.root)}'`);
  });

  it("the first update refuses with the counts for the owner, and the printed command then writes the record", () => {
    const fx = makeFixture({ "a.md": 20 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    const before = fs.readFileSync(fx.record, "utf-8");
    const first = run(["update", "--reason", "needed"], fx);
    expect(first.status).toBe(1);
    expect(first.out).toContain("workflows: ceiling 10 -> +10 -> 20");
    expect(first.out).toContain("prompts:   ceiling  5 ->  +0 ->  5");
    expect(first.out).toContain("yes in chat");
    expect(first.out).toContain(
      "pnpm bkit:text:ceiling update --reason 'needed' --approved workflows=20",
    );
    expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
    const r = run(["update", "--reason", "needed", "--approved", "workflows=20"], fx);
    expect(r.status, r.out).toBe(0);
    expect(r.out).toContain("workflows: ceiling 10 -> +10 -> 20");
    expect(readRecord(fx).workflows).toEqual({ ceiling: 20, reason: "needed" });
    expect(run(["check"], fx).status).toBe(0);
  });

  it("update refuses when the text changed after the approval, and prints the new counts", () => {
    const fx = makeFixture({ "a.md": 21 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    const before = fs.readFileSync(fx.record, "utf-8");
    const r = run(["update", "--reason", "needed", "--approved", "workflows=20"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toContain("approved workflows=20, now workflows=21");
    expect(r.out).toContain("--approved workflows=21");
    expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
  });

  it("update without a reason on the command line exits 1 and leaves the record unchanged", () => {
    const fx = makeFixture({ "a.md": 20 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    const before = fs.readFileSync(fx.record, "utf-8");
    const r = run(["update"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toContain("--reason is required");
    expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
  });

  it("check run through a symlinked script path still starts and exits 1 above the ceiling", () => {
    const fx = makeFixture({ "a.md": 20 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    const link = path.join(fx.root, "linked-script.mjs");
    fs.symlinkSync(SCRIPT, link);
    const r = spawnSync("node", [link, "check", "--root", fx.root, "--record", fx.record], {
      encoding: "utf-8",
      cwd: fx.root,
    });
    expect(r.status).toBe(1);
  });

  it("check run with --preserve-symlinks-main through a symlinked script path exits 1 above the ceiling", () => {
    const fx = makeFixture({ "a.md": 20 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    const link = path.join(fx.root, "linked-script.mjs");
    fs.symlinkSync(SCRIPT, link);
    const viaFlag = spawnSync(
      "node",
      ["--preserve-symlinks-main", link, "check", "--root", fx.root, "--record", fx.record],
      { encoding: "utf-8", cwd: fx.root, env: cleanEnv() },
    );
    expect(viaFlag.status).toBe(1);
    expect(`${viaFlag.stdout}${viaFlag.stderr}`).toContain("above the ceiling");
    const viaEnv = spawnSync("node", [link, "check", "--root", fx.root, "--record", fx.record], {
      encoding: "utf-8",
      cwd: fx.root,
      env: { ...cleanEnv(), NODE_OPTIONS: "--preserve-symlinks-main" },
    });
    expect(viaEnv.status).toBe(1);
    expect(`${viaEnv.stdout}${viaEnv.stderr}`).toContain("above the ceiling");
  });

  it("lower rewrites both ceilings and keeps each reason", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 }, { workflows: 30, prompts: 9 });
    const r = run(["lower"], fx);
    expect(r.status).toBe(0);
    const rec = readRecord(fx);
    expect(rec.workflows.ceiling).toBe(10);
    expect(rec.prompts.ceiling).toBe(5);
    expect(rec.workflows.reason).toBe("workflows reason");
    expect(rec.prompts.reason).toBe("prompts reason");
    expect(run(["check"], fx).status).toBe(0);
  });

  it("lower refuses when a total is above its ceiling", () => {
    const fx = makeFixture({ "a.md": 20 }, { "p.md": 5 }, { workflows: 10, prompts: 9 });
    const before = fs.readFileSync(fx.record, "utf-8");
    const r = run(["lower"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toContain("update --reason");
    expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
  });

  it("lower's refusal says the owner approves a raise and holds no ready-to-paste raise line", () => {
    const fx = makeFixture({ "a.md": 20 }, { "p.md": 5 }, { workflows: 10, prompts: 9 });
    const r = run(["lower"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toContain("Only the owner approves a raise");
    expect(r.out).toContain("pnpm bkit:text:ceiling update --reason");
    expect(r.out).not.toContain('"<why>"');
  });
});

describe("bkit-text-ceiling lower on the staged text", () => {
  const P = ".bkit/core/prompts";

  it("lower --worktree updates ceilings from unstaged prompt edits without git add", () => {
    const { fx, git } = repoFixture();
    fs.writeFileSync(promptFile(fx, "p1.md"), words(2));
    const index = git("write-tree").out;
    const result = run(["lower", "--worktree"], fx);
    expect(result.status, result.out).toBe(0);
    expect(readRecord(fx).prompts).toEqual({ ceiling: 7, reason: "prompts reason" });
    expect(readRecord(fx).workflows.ceiling).toBe(10);
    expect(readRecord(fx).rules.ceiling).toBe(RULES_WORDS);
    expect(git("write-tree").out).toBe(index);
    expect(git("show", `:${P}/p1.md`).out).toBe(words(5));
  });

  it("worktree lower preserves staged defaults and refuses increases", () => {
    const { fx, git } = repoFixture();
    fs.writeFileSync(promptFile(fx, "p1.md"), words(3));
    stagePrompt(fx, "p1.md");
    fs.writeFileSync(promptFile(fx, "p1.md"), words(1));
    expect(run(["lower"], fx).status).toBe(0);
    expect(readRecord(fx).prompts.ceiling).toBe(8);
    const index = git("write-tree").out;
    const lower = run(["lower", "--worktree"], fx);
    expect(lower.status, lower.out).toBe(0);
    expect(readRecord(fx).prompts.ceiling).toBe(6);
    const before = fs.readFileSync(fx.record, "utf-8");
    fs.writeFileSync(promptFile(fx, "p1.md"), words(4));
    const growth = run(["lower", "--worktree"], fx);
    expect(growth.status).toBe(1);
    expect(growth.out).toMatch(/above|increase|exceed/i);
    expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
    expect(git("write-tree").out).toBe(index);
  });

  it("lower with an unstaged edit in another prompt file never leaves a record the committed tree fails", () => {
    const { fx, git } = repoFixture();
    fs.writeFileSync(promptFile(fx, "p1.md"), words(1));
    expect(git("add", `${P}/p1.md`).status).toBe(0);
    fs.writeFileSync(promptFile(fx, "p2.md"), words(2));
    expect(run(["lower"], fx).status).toBe(0);
    expect(git("add", RECORD).status).toBe(0);
    expect(git("commit", "-q", "-m", "staged only").status).toBe(0);
    expect(git("checkout", "--", `${P}/p2.md`).status).toBe(0);
    const c = run(["check"], fx);
    expect(c.out).not.toContain("above the ceiling");
    expect(c.status).toBe(0);
  });

  it("lower counts a staged new prompt file and leaves out an unstaged one", () => {
    const { fx, git } = repoFixture();
    fs.writeFileSync(promptFile(fx, "p1.md"), words(1));
    fs.writeFileSync(promptFile(fx, "new1.md"), words(1));
    expect(git("add", `${P}/p1.md`, `${P}/new1.md`).status).toBe(0);
    fs.writeFileSync(promptFile(fx, "new2.md"), words(1));
    const r = run(["lower"], fx);
    expect(r.status).toBe(0);
    expect(readRecord(fx).prompts.ceiling).toBe(7);
    const notes = r.out.split("\n").filter((l) => l.includes("not counted"));
    expect(notes).toHaveLength(1);
    expect(notes[0]).toContain(`${P}/new2.md`);
    expect(notes[0]).not.toContain("new1.md");
  });

  it("lower counts a prompt file deleted on disk but still in the index and names it as not counted", () => {
    const { fx } = repoFixture();
    fs.rmSync(promptFile(fx, "p2.md"));
    const r = run(["lower"], fx);
    expect(r.status).toBe(0);
    expect(readRecord(fx).prompts.ceiling).toBe(10);
    const notes = r.out.split("\n").filter((l) => l.includes("not counted"));
    expect(notes).toHaveLength(1);
    expect(notes[0]).toContain(`${P}/p2.md`);
    expect(notes[0]).not.toContain("p1.md");
  });

  it("lower refuses a folder whose every prompt file is unstaged and names the folder", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p1.md": 5 });
    const git = gitIn(fx);
    expect(git("init", "-q", "-b", "main").status).toBe(0);
    expect(git("add", "--", ".bkit/core/workflows", RULES_FILE, RECORD).status).toBe(0);
    expect(git("commit", "-q", "-m", "workflows and rules only").status).toBe(0);
    const before = fs.readFileSync(fx.record);
    const r = run(["lower"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toContain(`${P} holds *.md files on disk but none staged`);
    expect(r.out).toContain("git add");
    expect(r.out).not.toContain("is missing or holds no *.md file");
    expect(fs.readFileSync(fx.record).equals(before)).toBe(true);
  });

  it("lower names every counted file whose staged change is not yet committed", () => {
    const { fx } = repoFixture();
    fs.writeFileSync(promptFile(fx, "p2.md"), words(2));
    stagePrompt(fx, "p2.md");
    fs.writeFileSync(promptFile(fx, "p1.md"), words(4));
    stagePrompt(fx, "p1.md");
    const r = run(["lower"], fx);
    expect(r.status).toBe(0);
    expect(readRecord(fx).prompts.ceiling).toBe(6);
    const notes = r.out.split("\n").filter((l) => l.includes("not yet committed"));
    expect(notes).toHaveLength(1);
    expect(notes[0]).toContain(`${P}/p1.md`);
    expect(notes[0]).toContain(`${P}/p2.md`);
    expect(notes[0]).toContain("carries them with the record");
  });

  it("lower prints no not-yet-committed note when the index equals HEAD for the counted files", () => {
    const { fx } = repoFixture();
    fs.writeFileSync(promptFile(fx, "p1.md"), words(1));
    const r = run(["lower"], fx);
    expect(r.status).toBe(0);
    expect(r.out).not.toContain("not yet committed");
  });

  it("lower prints no not-counted note when a line-ending rule makes disk differ from the index byte for byte", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p1.md": 5 });
    fs.writeFileSync(path.join(fx.root, ".gitattributes"), "*.md text eol=crlf\n");
    const git = gitIn(fx);
    expect(git("init", "-q", "-b", "main").status).toBe(0);
    expect(git("add", "-A").status).toBe(0);
    expect(git("commit", "-q", "-m", "baseline").status).toBe(0);
    fs.rmSync(promptFile(fx, "p1.md"));
    expect(git("checkout", "--", P).status).toBe(0);
    expect(fs.readFileSync(promptFile(fx, "p1.md"), "utf-8")).toContain("\r\n");
    const r = run(["lower"], fx);
    expect(r.status).toBe(0);
    expect(r.out).not.toContain("not counted");
  });

  it("lower counts this root's index when the caller's GIT_DIR names another repo", () => {
    const other = repoFixture();
    fs.writeFileSync(promptFile(other.fx, "p1.md"), words(1));
    stagePrompt(other.fx, "p1.md");
    const { fx } = repoFixture();
    fs.writeFileSync(promptFile(fx, "p1.md"), words(3));
    stagePrompt(fx, "p1.md");
    const r = spawnSync("node", [SCRIPT, "lower", "--root", fx.root, "--record", fx.record], {
      encoding: "utf-8",
      cwd: fx.root,
      env: { ...cleanEnv(), GIT_DIR: path.join(other.fx.root, ".git") },
    });
    expect(r.status).toBe(0);
    expect(readRecord(fx).prompts.ceiling).toBe(8);
  });

  it("update leaves out an unstaged edit and names it as not counted", async () => {
    const { fx } = repoFixture();
    fs.writeFileSync(promptFile(fx, "p1.md"), words(8));
    stagePrompt(fx, "p1.md");
    fs.writeFileSync(promptFile(fx, "p2.md"), words(9));
    const log = vi.spyOn(console, "log").mockImplementation(() => undefined);
    try {
      await callUpdate({
        root: fx.root,
        record: fx.record,
        reason: "why",
        approved: "prompts=13",
      });
      const notes = log.mock.calls
        .map((c) => String(c[0]))
        .filter((l) => l.includes("not counted"));
      expect(notes).toHaveLength(1);
      expect(notes[0]).toContain(`${P}/p2.md`);
    } finally {
      log.mockRestore();
    }
    expect(readRecord(fx).prompts.ceiling).toBe(13);
  });

  it("check inside a git repo counts the files on disk and fails below on an unstaged shrink", () => {
    const { fx } = repoFixture();
    fs.writeFileSync(promptFile(fx, "p1.md"), words(1));
    const c = run(["check"], fx);
    expect(c.status).toBe(1);
    expect(c.out).toContain("prompts: 6 words is below the ceiling of 10");
  });

  it("lower refuses before counting while a prompt file is unmerged and the record is not", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p1.md": 30 });
    const git = gitIn(fx);
    expect(git("init", "-q", "-b", "main").status).toBe(0);
    expect(git("add", "-A").status).toBe(0);
    expect(git("commit", "-q", "-m", "baseline").status).toBe(0);
    expect(git("branch", "b").status).toBe(0);
    fs.writeFileSync(promptFile(fx, "p1.md"), "alpha beta\n");
    expect(git("commit", "-q", "-am", "main side").status).toBe(0);
    expect(git("checkout", "-q", "b").status).toBe(0);
    fs.writeFileSync(promptFile(fx, "p1.md"), "gamma delta\n");
    expect(git("commit", "-q", "-am", "b side").status).toBe(0);
    expect(git("checkout", "-q", "main").status).toBe(0);
    expect(git("merge", "-q", "--no-edit", "b").status).not.toBe(0);
    const unmerged = git("diff", "--name-only", "--diff-filter=U").out.trim().split("\n");
    expect(unmerged).toEqual([`${P}/p1.md`]);
    const before = fs.readFileSync(fx.record);
    const r = run(["lower"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toContain("still unmerged");
    expect(fs.readFileSync(fx.record).equals(before)).toBe(true);
  });

  it("lower --worktree refuses before counting while a prompt file is unmerged", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p1.md": 30 });
    const git = gitIn(fx);
    expect(git("init", "-q", "-b", "main").status).toBe(0);
    expect(git("add", "-A").status).toBe(0);
    expect(git("commit", "-q", "-m", "baseline").status).toBe(0);
    expect(git("branch", "b").status).toBe(0);
    fs.writeFileSync(promptFile(fx, "p1.md"), "alpha beta\n");
    expect(git("commit", "-q", "-am", "main side").status).toBe(0);
    expect(git("checkout", "-q", "b").status).toBe(0);
    fs.writeFileSync(promptFile(fx, "p1.md"), "gamma delta\n");
    expect(git("commit", "-q", "-am", "b side").status).toBe(0);
    expect(git("checkout", "-q", "main").status).toBe(0);
    expect(git("merge", "-q", "--no-edit", "b").status).not.toBe(0);
    const unmerged = git("diff", "--name-only", "--diff-filter=U").out.trim().split("\n");
    expect(unmerged).toEqual([`${P}/p1.md`]);
    const before = fs.readFileSync(fx.record);
    const r = run(["lower", "--worktree"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toContain("still unmerged");
    expect(fs.readFileSync(fx.record).equals(before)).toBe(true);

    // Also refuse when both a prompt file and the ceiling record are in conflict.
    const fx2 = makeFixture({ "a.md": 10 }, { "p1.md": 30 });
    const git2 = gitIn(fx2);
    expect(git2("init", "-q", "-b", "main").status).toBe(0);
    expect(git2("add", "-A").status).toBe(0);
    expect(git2("commit", "-q", "-m", "baseline").status).toBe(0);
    expect(git2("branch", "b").status).toBe(0);
    fs.writeFileSync(promptFile(fx2, "p1.md"), "alpha beta\n");
    fs.writeFileSync(
      fx2.record,
      `${JSON.stringify({ workflows: { ceiling: 10, reason: "main" }, prompts: { ceiling: 30, reason: "main" } }, null, 2)}\n`,
    );
    expect(git2("commit", "-q", "-am", "main side").status).toBe(0);
    expect(git2("checkout", "-q", "b").status).toBe(0);
    fs.writeFileSync(promptFile(fx2, "p1.md"), "gamma delta\n");
    fs.writeFileSync(
      fx2.record,
      `${JSON.stringify({ workflows: { ceiling: 10, reason: "b" }, prompts: { ceiling: 30, reason: "b" } }, null, 2)}\n`,
    );
    expect(git2("commit", "-q", "-am", "b side").status).toBe(0);
    expect(git2("checkout", "-q", "main").status).toBe(0);
    expect(git2("merge", "-q", "--no-edit", "b").status).not.toBe(0);
    const before2 = fs.readFileSync(fx2.record);
    const r2 = run(["lower", "--worktree"], fx2);
    expect(r2.status).toBe(1);
    expect(r2.out).toContain("still unmerged");
    expect(fs.readFileSync(fx2.record).equals(before2)).toBe(true);
  });
});

describe("bkit-text-ceiling missing folders and a broken record", () => {
  it("check fails and lower refuses when a text folder is missing or empty", () => {
    for (const mode of ["missing", "empty"] as const) {
      const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 });
      const dir = path.join(fx.root, ".bkit/core/prompts");
      fs.rmSync(path.join(dir, "p.md"));
      const removed = { missing: dir, empty: path.join(dir, "none") };
      fs.rmSync(removed[mode], { recursive: true, force: true });
      const before = fs.readFileSync(fx.record, "utf-8");
      const c = run(["check"], fx);
      expect(c.status).toBe(1);
      expect(c.out).toContain(".bkit/core/prompts");
      for (const args of [["lower"], ["update", "--reason", "why"]]) {
        const r = run(args, fx);
        expect(r.status).not.toBe(0);
        expect(r.out).toContain(".bkit/core/prompts");
        expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
      }
    }
  });

  it("check, lower and update each fail with one line naming the record when it is not valid JSON", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 });
    fs.writeFileSync(
      fx.record,
      '{\n<<<<<<< HEAD\n  "prompts": { "ceiling": 5, "reason": "a" },\n=======\n  "prompts": { "ceiling": 4, "reason": "b" },\n>>>>>>> other\n}\n',
    );
    const before = fs.readFileSync(fx.record, "utf-8");
    for (const args of [["check"], ["lower"], ["update", "--reason", "why"]]) {
      const r = run(args, fx);
      expect(r.status).not.toBe(0);
      expect(r.status).not.toBeNull();
      const lines = r.out.split("\n").filter((l) => l.trim() !== "");
      expect(lines).toHaveLength(1);
      expect(r.out).toContain("scripts/gate/bkit-text-ceiling.json");
      expect(r.out).toContain("not valid JSON");
      expect(r.out).toContain("restore it from a commit where it is valid");
      expect(r.out).toContain("pnpm bkit:text:ceiling lower");
      expect(r.out).not.toContain("Take either side");
      expect(r.out).not.toContain("SyntaxError");
      expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
    }
  });

  it("the not-valid-JSON line names the --record path the script read", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 });
    const other = { root: fx.root, record: path.join(fx.root, "elsewhere/ceiling-record.json") };
    fs.mkdirSync(path.dirname(other.record), { recursive: true });
    fs.writeFileSync(other.record, "{ not json\n");
    const r = run(["check"], other);
    expect(r.status).toBe(1);
    expect(r.out).toContain("elsewhere/ceiling-record.json");
    expect(r.out).not.toContain("scripts/gate/bkit-text-ceiling.json");
  });
});

describe("bkit-text-ceiling on a record in a merge conflict", () => {
  it("merging two branches that each lowered the prompts ceiling leaves a record that check passes", async () => {
    const { fx, git, merge, unmerged } = await mergeFixture(
      shorten("p1.md", 3),
      shorten("p2.md", 4),
    );
    expect(merge.status).not.toBe(0);
    expect(unmerged).toEqual(["scripts/gate/bkit-text-ceiling.json"]);
    const r = run(["lower"], fx);
    expect(r.out).toContain("git add scripts/gate/bkit-text-ceiling.json");
    expect(r.status).toBe(0);
    expect(git("ls-files", "-u", "--", RECORD).out).toContain(RECORD);
    expect(git("add", "scripts/gate/bkit-text-ceiling.json").status).toBe(0);
    expect(run(["check"], fx).status).toBe(0);
    expect(readRecord(fx).prompts.ceiling).toBe(7);
    expect(readRecord(fx).prompts.reason).toBe("prompts reason");
  });

  it("lower settles a rebase conflict between two lowering branches to a record check passes", async () => {
    const { fx, git, merge, unmerged } = await mergeFixture(
      shorten("p1.md", 3),
      shorten("p2.md", 4),
      "rebase",
    );
    expect(merge.status).not.toBe(0);
    expect(unmerged).toEqual([RECORD]);
    expect(run(["lower"], fx).status).toBe(0);
    expect(git("add", RECORD).status).toBe(0);
    expect(run(["check"], fx).status).toBe(0);
    expect(readRecord(fx).prompts.ceiling).toBe(7);
  });

  it("lower applies the merge rule to a rebase that carries a raise above ours' ceiling", async () => {
    const { fx, merge, unmerged } = await mergeFixture(
      shorten("p1.md", 3),
      raiseTo("p2.md", 9, "rebased raise"),
      "rebase",
    );
    expect(merge.status).not.toBe(0);
    expect(unmerged).toEqual([RECORD]);
    const r = run(["lower"], fx);
    expect(r.status).toBe(0);
    expect(r.out).toContain("settled from both sides of the merge");
    expect(readRecord(fx).prompts.ceiling).toBe(12);
    expect(readRecord(fx).prompts.reason).toBe("rebased raise");
  });

  it("lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total", async () => {
    const { fx, merge, unmerged } = await mergeFixture(
      shorten("p1.md", 3),
      raiseTo("p2.md", 9, "theirs raise"),
    );
    expect(merge.status).not.toBe(0);
    expect(unmerged).toEqual([RECORD]);
    fs.writeFileSync(promptFile(fx, "p1.md"), words(2));
    stagePrompt(fx, "p1.md");
    expect(run(["lower"], fx).status).toBe(0);
    expect(readRecord(fx).prompts.ceiling).toBe(11);
    expect(readRecord(fx).prompts.reason).toBe("theirs raise");
  });

  it("lower keeps the reason of ours when both sides hold the same ceiling", async () => {
    const { fx, merge, unmerged } = await mergeFixture(
      raiseTo("p1.md", 7, "ours raise"),
      raiseTo("p2.md", 7, "theirs raise"),
    );
    expect(merge.status).not.toBe(0);
    expect(unmerged).toEqual([RECORD]);
    fs.writeFileSync(promptFile(fx, "p1.md"), words(5));
    stagePrompt(fx, "p1.md");
    expect(run(["lower"], fx).status).toBe(0);
    expect(readRecord(fx).prompts.ceiling).toBe(12);
    expect(readRecord(fx).prompts.reason).toBe("ours raise");
  });

  it("a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages", async () => {
    const { fx, git, merge, unmerged } = await mergeFixture(
      shorten("p1.md", 3),
      raiseTo("p2.md", 9, "theirs raise"),
    );
    expect(merge.status).not.toBe(0);
    expect(unmerged).toEqual([RECORD]);
    expect(git("checkout", "--theirs", "--", RECORD).status).toBe(0);
    expect(readRecord(fx).prompts.ceiling).toBe(14);
    const c = run(["check"], fx);
    expect(c.status).toBe(1);
    expect(c.out).toContain("is in a merge conflict");
    expect(c.out).toContain("pnpm bkit:text:ceiling lower");
    fs.writeFileSync(promptFile(fx, "p1.md"), words(4));
    stagePrompt(fx, "p1.md");
    const before = fs.readFileSync(fx.record);
    const r = run(["lower"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toContain("allowed 12");
    expect(fs.readFileSync(fx.record).equals(before)).toBe(true);
  });

  it("lower carries an owner raise on one side through a merge with a lowered other side", async () => {
    const { fx, git, merge, unmerged } = await mergeFixture(
      async (f) => {
        fs.writeFileSync(promptFile(f, "p1.md"), words(8));
        stagePrompt(f, "p1.md");
        await callUpdate({
          root: f.root,
          record: f.record,
          reason: "owner raise",
        });
      },
      shorten("p2.md", 4),
    );
    expect(merge.status).not.toBe(0);
    expect(unmerged).toEqual(["scripts/gate/bkit-text-ceiling.json"]);
    const r = run(["lower"], fx);
    expect(r.status).toBe(0);
    expect(git("add", "scripts/gate/bkit-text-ceiling.json").status).toBe(0);
    expect(run(["check"], fx).status).toBe(0);
    expect(readRecord(fx).prompts.ceiling).toBe(12);
    expect(readRecord(fx).prompts.reason).toBe("owner raise");
  });

  it("lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged", async () => {
    const { fx, merge } = await mergeFixture(shorten("p1.md", 3), shorten("p2.md", 4));
    expect(merge.status).not.toBe(0);
    fs.writeFileSync(promptFile(fx, "p1.md"), words(6));
    stagePrompt(fx, "p1.md");
    const before = fs.readFileSync(fx.record);
    const r = run(["lower"], fx);
    expect(r.status).toBe(1);
    expect(fs.readFileSync(fx.record).equals(before)).toBe(true);
    expect(r.out).toContain("10 words");
    expect(r.out).toContain("allowed 7");
    expect(r.out).toContain("ours 8 + theirs 9 - base 10 = 7");
    expect(r.out).toContain("Only the owner approves a raise");
    expect(r.out).not.toContain('--reason "<why>"');
  });

  it("lower refuses when both sides raised and the merged total is above the higher side", async () => {
    const grow = (name: string, n: number) => async (f: Fixture) => {
      fs.writeFileSync(promptFile(f, name), words(n));
      stagePrompt(f, name);
      await callUpdate({ root: f.root, record: f.record, reason: "raise" });
    };
    const { fx, merge, unmerged } = await mergeFixture(grow("p1.md", 8), grow("p2.md", 7));
    expect(merge.status).not.toBe(0);
    expect(unmerged).toEqual(["scripts/gate/bkit-text-ceiling.json"]);
    const before = fs.readFileSync(fx.record);
    const r = run(["lower"], fx);
    expect(r.status).toBe(1);
    expect(fs.readFileSync(fx.record).equals(before)).toBe(true);
    expect(r.out).toContain("15 words");
    expect(r.out).toContain("allowed 13");
    expect(r.out).toContain("ours 13 + theirs 12 - base 10 = 15");
    expect(r.out).toContain("higher side 13");
    expect(r.out).not.toContain('--reason "<why>"');
  });

  it("lower refuses while a text file is still unmerged", async () => {
    const { fx, merge, unmerged } = await mergeFixture(shorten("p1.md", 3), shorten("p1.md", 4));
    expect(merge.status).not.toBe(0);
    expect(unmerged).toContain(".bkit/core/prompts/p1.md");
    const before = fs.readFileSync(fx.record);
    const r = run(["lower"], fx);
    expect(r.status).toBe(1);
    expect(r.out.split("\n").filter((l) => l.trim() !== "")).toHaveLength(1);
    expect(r.out).toContain(".bkit/core/prompts/p1.md");
    expect(r.out).toContain("unmerged");
    expect(fs.readFileSync(fx.record).equals(before)).toBe(true);
  });

  it("check and update on a record in a merge conflict name the lower command", async () => {
    const { fx, merge } = await mergeFixture(shorten("p1.md", 3), shorten("p2.md", 4));
    expect(merge.status).not.toBe(0);
    const before = fs.readFileSync(fx.record);
    const c = run(["check"], fx);
    expect(c.status).toBe(1);
    expect(c.out.split("\n").filter((l) => l.trim() !== "")).toHaveLength(1);
    expect(c.out).toContain("is in a merge conflict");
    expect(c.out).toContain("resolve the text files");
    expect(c.out).toContain("pnpm bkit:text:ceiling lower");
    expect(c.out).not.toContain("Take either side");
    await expect(callUpdate({ root: fx.root, record: fx.record, reason: "why" })).rejects.toThrow(
      /is in a merge conflict.*pnpm bkit:text:ceiling lower/,
    );
    expect(fs.readFileSync(fx.record).equals(before)).toBe(true);
  });
});

describe("bkit-text-ceiling on a record conflict that is not a merge or a rebase", () => {
  const OURS_ONLY = "only a merge or a rebase carries a raise from the other side";

  /** main: A trims p1 to 1 (record 6), B trims p2 to 4 (record 5); `replay` then undoes A. */
  async function lowerUndone(
    replay: (repo: ReturnType<typeof repoFixture>) => { status: number | null },
  ) {
    const repo = repoFixture();
    await repo.commit(shorten("p1.md", 1), "A");
    await repo.commit(shorten("p2.md", 4), "B");
    expect(replay(repo).status).not.toBe(0);
    expect(repo.unmergedNames()).toEqual([RECORD]);
    return repo;
  }

  /** main: A grows p1 to 7 and raises (record 12), B trims p2 to 4 (record 11), then reverts A. */
  async function raiseReverted() {
    const repo = repoFixture();
    await repo.commit(raiseTo("p1.md", 7, "owner raise"), "A");
    await repo.commit(shorten("p2.md", 4), "B");
    expect(repo.git("revert", "--no-edit", "HEAD~1").status).not.toBe(0);
    expect(repo.unmergedNames()).toEqual([RECORD]);
    return repo;
  }

  /** main: R grows p1 to 7 and raises (record 12), C trims p1 to 5 and p2 to 4 (record 9). */
  async function raiseLanded() {
    const repo = repoFixture();
    await repo.commit(raiseTo("p1.md", 7, "owner raise"), "R");
    const sha = repo.git("rev-parse", "HEAD").out.trim();
    await repo.commit((f) => {
      fs.writeFileSync(promptFile(f, "p1.md"), words(5));
      stagePrompt(f, "p1.md");
      shorten("p2.md", 4)(f);
    }, "C");
    return { ...repo, sha };
  }

  function expectRefused(fx: Fixture, allowed: number) {
    const before = fs.readFileSync(fx.record);
    const r = run(["lower"], fx);
    expect(r.status).toBe(1);
    expect(fs.readFileSync(fx.record).equals(before)).toBe(true);
    expect(r.out).toContain(`allowed ${allowed}`);
    expect(r.out).toContain(OURS_ONLY);
    expect(r.out).toContain("Only the owner approves a raise");
    return r;
  }

  it("lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling", async () => {
    const { fx } = await lowerUndone((repo) => repo.git("revert", "--no-edit", "HEAD~1"));
    expect(expectRefused(fx, 5).out).toContain("9 words");
  });

  it("lower refuses a replay that leaves no state file above the ours-only allowance", async () => {
    const { fx } = await lowerUndone((repo) => {
      const patch = path.join(scratchDir(), "undo-a.patch");
      fs.writeFileSync(patch, repo.git("diff", "--binary", "HEAD~1", "HEAD~2").out);
      return repo.git("apply", "-3", patch);
    });
    expect(expectRefused(fx, 5).out).toContain("9 words");
  });

  it("lower settles a revert of a raise at ours' ceiling less the lowering theirs carries", async () => {
    const { fx } = await raiseReverted();
    const r = run(["lower"], fx);
    expect(r.status).toBe(0);
    expect(r.out).toContain("settled against this branch's own ceiling");
    expect(r.out).toContain(`git add ${RECORD}`);
    expect(readRecord(fx).prompts.ceiling).toBe(9);
  });

  it("lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling", async () => {
    const { fx } = await raiseReverted();
    fs.writeFileSync(promptFile(fx, "p1.md"), words(6));
    stagePrompt(fx, "p1.md");
    expect(expectRefused(fx, 9).out).toContain("ours 11 + theirs 10 - base 12 = 9");
  });

  it("lower refuses a cherry-pick of a raise that already landed", async () => {
    const { fx, git, sha, unmergedNames } = await raiseLanded();
    expect(git("cherry-pick", sha).status).not.toBe(0);
    expect(unmergedNames()).toEqual([RECORD]);
    expectRefused(fx, 9);
  });

  it("lower refuses a revert run while a rebase is paused", async () => {
    const { fx } = await lowerUndone((repo) => {
      expect(repo.git("rebase", "-q", "--exec", "false", "HEAD~1").status).not.toBe(0);
      return repo.git("revert", "--no-edit", "HEAD~1");
    });
    expect(expectRefused(fx, 5).out).toContain("9 words");
  });

  it("lower refuses a cherry-pick -n run while a rebase is paused", async () => {
    const { fx, git, sha, unmergedNames } = await raiseLanded();
    expect(git("rebase", "-q", "--exec", "false", "HEAD~1").status).not.toBe(0);
    expect(git("cherry-pick", "-n", sha).status).not.toBe(0);
    expect(unmergedNames()).toEqual([RECORD]);
    expectRefused(fx, 9);
  });

  it("lower refuses git am -3 of a raise patch that already landed", async () => {
    const { fx, git, sha, unmergedNames } = await raiseLanded();
    const patch = path.join(scratchDir(), "raise.patch");
    fs.writeFileSync(patch, git("format-patch", "-1", "--stdout", sha).out);
    expect(git("am", "-3", patch).status).not.toBe(0);
    expect(unmergedNames()).toEqual([RECORD]);
    expectRefused(fx, 9);
  });
});

/** A fresh scratch folder outside the fixture repo, removed after the test. */
function scratchDir(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-text-ceiling-patch-"));
  made.push(dir);
  return dir;
}

describe("bkit-text-ceiling on the rules file", () => {
  it("check fails above the rules ceiling and names the rules file", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 });
    fs.writeFileSync(path.join(fx.root, RULES_FILE), words(RULES_WORDS + 4));
    const r = run(["check"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toMatch(
      /^rules: 11 words is above the ceiling of 7, over the ceiling by 4 words/m,
    );
    expect(r.out).toContain(RULES_FILE);
    expect(r.out).toContain("pnpm bkit:text:ceiling update --reason");
  });

  it("check passes at the rules ceiling and reports the rules total", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 });
    const r = run(["check"], fx);
    expect(r.status, r.out).toBe(0);
    expect(r.out).toContain("rules 7");
  });

  it("check fails and lower refuses when the rules file is missing, naming it", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 });
    fs.rmSync(path.join(fx.root, RULES_FILE));
    const before = fs.readFileSync(fx.record, "utf-8");
    for (const args of [["check"], ["lower"]]) {
      const r = run(args, fx);
      expect(r.status).toBe(1);
      expect(r.out).toContain(RULES_FILE);
      expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
    }
  });

  it("check fails on a record without a rules ceiling, and update adds one at the current total", async () => {
    const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 });
    dropRulesEntry(fx);
    const c = run(["check"], fx);
    expect(c.status).toBe(1);
    expect(c.out).toContain("rules: no ceiling");
    const preview = await callUpdate({
      root: fx.root,
      record: fx.record,
      reason: "count rules.md",
    });
    expect(preview).toContain("rules:     ceiling none -> new ->  7");
    const at = (row: string) => preview.indexOf(`${row}:`);
    expect(at("rules")).toBeLessThan(at("prompts"));
    expect(at("prompts")).toBeLessThan(at("workflows"));
    const rec = readRecord(fx);
    expect(Object.keys(rec)).toEqual(["rules", "prompts", "workflows"]);
    expect(rec.rules).toEqual({ ceiling: RULES_WORDS, reason: "count rules.md" });
    expect(rec.prompts).toEqual({ ceiling: 5, reason: "prompts reason" });
    expect(run(["check"], fx).status).toBe(0);
  });

  it("lower counts a staged edit to the rules file", () => {
    const { fx, git } = repoFixture();
    fs.writeFileSync(path.join(fx.root, RULES_FILE), words(4));
    expect(git("add", "--", RULES_FILE).status).toBe(0);
    const r = run(["lower"], fx);
    expect(r.status, r.out).toBe(0);
    expect(readRecord(fx).rules).toEqual({ ceiling: 4, reason: "rules reason" });
  });

  it.each([
    { mode: "merge", flags: ["-q", "--no-edit"] },
    { mode: "rebase", flags: ["-q"] },
  ])(
    "lower settles a $mode between a record without a rules ceiling and one with it",
    ({ mode, flags }) => {
      const fx = makeFixture({ "a.md": 10 }, { "p1.md": 5, "p2.md": 5 });
      dropRulesEntry(fx);
      const git = gitIn(fx);
      expect(git("init", "-q", "-b", "main").status).toBe(0);
      expect(git("add", "-A").status).toBe(0);
      expect(git("commit", "-q", "-m", "baseline without a rules ceiling").status).toBe(0);
      expect(git("branch", "old").status).toBe(0);
      // main: rules gains its ceiling and p1 shrinks; old: p2 shrinks under the old record shape.
      fs.writeFileSync(promptFile(fx, "p1.md"), words(3));
      fs.writeFileSync(
        fx.record,
        JSON.stringify(
          {
            prompts: { ceiling: 8, reason: "prompts reason" },
            rules: { ceiling: RULES_WORDS, reason: "count rules.md" },
            workflows: { ceiling: 10, reason: "workflows reason" },
          },
          null,
          2,
        ) + "\n",
      );
      expect(git("commit", "-q", "-am", "count rules").status).toBe(0);
      expect(git("checkout", "-q", "old").status).toBe(0);
      fs.writeFileSync(promptFile(fx, "p2.md"), words(4));
      fs.writeFileSync(
        fx.record,
        JSON.stringify(
          {
            prompts: { ceiling: 9, reason: "prompts reason" },
            workflows: { ceiling: 10, reason: "workflows reason" },
          },
          null,
          2,
        ) + "\n",
      );
      expect(git("commit", "-q", "-am", "old shrink").status).toBe(0);
      const op = git(mode, ...flags, "main");
      expect(op.status).not.toBe(0);
      expect(git("diff", "--name-only", "--diff-filter=U").out.trim()).toBe(RECORD);
      const r = run(["lower"], fx);
      expect(r.status, r.out).toBe(0);
      const rec = readRecord(fx);
      expect(rec.rules).toEqual({ ceiling: RULES_WORDS, reason: "count rules.md" });
      expect(rec.prompts.ceiling).toBe(7);
      expect(rec.workflows.ceiling).toBe(10);
    },
  );
});

describe("bkit-text-ceiling on the real repo", () => {
  it("bkit's own workflow, prompt and rules text sits exactly at the committed ceilings", () => {
    const r = spawnSync("node", [SCRIPT, "check"], { encoding: "utf-8", cwd: path.resolve(".") });
    const out = `${r.stdout}${r.stderr}`;
    expect(out).not.toContain("update --reason");
    expect(out).not.toMatch(/^prompts: \d+ words is above the ceiling/m);
    expect(out).not.toMatch(/^rules: \d+ words is above the ceiling/m);
    expect(out).not.toMatch(/^workflows: \d+ words is above the ceiling/m);
    expect(r.status, out).toBe(0);
    expect(r.stdout).toContain("[bkit:text:ceiling] ok");
  });

  it("the update refusal names the owner, and the manager for wording that carries out a decision", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p.md": 8 }, { workflows: 10, prompts: 5 });
    const r = run(["update", "--reason", "carry out owner decision"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toMatch(/\bowner\b/i);
    expect(r.out).toMatch(/managed run/i);
    expect(r.out).toMatch(/\bmanager\b/i);
    expect(r.out).toMatch(/carries out|owner decision/i);
    expect(r.out).toContain("--reason");
    expect(r.out).toContain("--approved");
  });
});

describe("bkit-text-ceiling manager raises per issue", () => {
  const UPDATE_1376 = ["update", "--reason", "needed", "--manager-issue", "1376"];

  /** Runs the manager's update, then the same with the approved counts it printed. */
  const managerRaise = (fx: Fixture) => {
    const first = run(UPDATE_1376, fx);
    const approved = /--approved (\S+)/.exec(first.out)?.[1];
    expect(approved, first.out).toBeDefined();
    const r = run([...UPDATE_1376, "--approved", String(approved)], fx);
    expect(r.status, r.out).toBe(0);
  };
  const countsOf = (fx: Fixture): unknown =>
    JSON.parse(fs.readFileSync(fx.record, "utf-8")).managerRaises;
  const setCounts = (fx: Fixture, managerRaises: Record<string, number>) => {
    const rec = JSON.parse(fs.readFileSync(fx.record, "utf-8"));
    fs.writeFileSync(fx.record, `${JSON.stringify({ ...rec, managerRaises }, null, 2)}\n`);
  };

  it("a manager raise past 250 words on one issue is refused", () => {
    const atCap = makeFixture({ "a.md": 260 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    const allowed = run(UPDATE_1376, atCap);
    expect(allowed.out).toContain("--manager-issue 1376");
    expect(allowed.out).toContain("--approved workflows=260");
    expect(allowed.out).toMatch(/\b250\b/);

    const past = makeFixture({ "a.md": 261 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    const counted = makeFixture({ "a.md": 70 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    setCounts(counted, { "1376": 200 });
    for (const fx of [past, counted]) {
      const before = fs.readFileSync(fx.record, "utf-8");
      const r = run(UPDATE_1376, fx);
      expect(r.status).toBe(1);
      expect(r.out).toMatch(/\b250\b/);
      expect(r.out).not.toContain("--approved");
      expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
    }
  });

  it("raises on one issue add up through lower and a merge", () => {
    const fx = makeFixture({ "a.md": 10 }, { "p1.md": 5, "p2.md": 5 });
    const git = gitIn(fx);
    const ok = (...a: string[]) => expect(git(...a).status, a.join(" ")).toBe(0);
    const grow = (rel: string, n: number) => {
      fs.writeFileSync(path.join(fx.root, rel), words(n));
      ok("add", "--", rel);
    };
    const P1 = ".bkit/core/prompts/p1.md";
    ok("init", "-q", "-b", "main");
    ok("add", "-A");
    ok("commit", "-q", "-m", "baseline");

    grow(P1, 25);
    managerRaise(fx);
    ok("commit", "-q", "-am", "first raise");
    expect(countsOf(fx)).toEqual({ "1376": 20 });
    grow(P1, 35);
    managerRaise(fx);
    ok("commit", "-q", "-am", "second raise");
    expect(countsOf(fx)).toEqual({ "1376": 30 });

    grow(P1, 15);
    const lowered = run(["lower"], fx);
    expect(lowered.status, lowered.out).toBe(0);
    ok("commit", "-q", "-am", "lower");
    expect(countsOf(fx)).toEqual({ "1376": 30 });

    ok("branch", "b");
    grow(P1, 20);
    managerRaise(fx);
    ok("commit", "-q", "-am", "main side");
    ok("checkout", "-q", "b");
    grow(".bkit/core/workflows/a.md", 50);
    managerRaise(fx);
    ok("commit", "-q", "-am", "b side");
    ok("checkout", "-q", "main");
    expect(git("merge", "-q", "--no-edit", "b").status).not.toBe(0);
    const settled = run(["lower"], fx);
    expect(settled.status, settled.out).toBe(0);
    expect(countsOf(fx)).toEqual({ "1376": 75 });
  });

  it("the update refusal names the manager's cap per issue", () => {
    const fx = makeFixture({ "a.md": 20 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    const r = run(["update", "--reason", "needed"], fx);
    expect(r.status).toBe(1);
    expect(r.out).toMatch(/\b250\b/);
    expect(r.out).toMatch(/\bissue\b/i);
  });

  it("update refuses the manager-issue flag with an equals sign", () => {
    const fx = makeFixture({ "a.md": 20 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
    const asked = run(["update", "--reason", "needed"], fx);
    const approved = String(/--approved (\S+)/.exec(asked.out)?.[1]);
    expect(approved, asked.out).toBe("workflows=20");
    const before = fs.readFileSync(fx.record, "utf-8");
    const r = run(
      ["update", "--reason", "needed", "--manager-issue=1376", "--approved", approved],
      fx,
    );
    expect(r.status, r.out).toBe(1);
    expect(r.out).toMatch(/--manager-issue (?:<N>|1376)/);
    expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
  });
});
