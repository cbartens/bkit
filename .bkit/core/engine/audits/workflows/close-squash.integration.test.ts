// Executes the local (runtime pushes dev) close of bkit-design.md and
// bkit-plan.md against a real repo, remote and worktree. The `branches land`
// line is extracted from the workflow's Close Workflow block and run as
// written, with its placeholders filled — the test does not keep a second copy
// of the squash / commit / cleanup logic. `bkit branches land` (squash in a
// throwaway origin/dev worktree, roadmap row, ledgers commit, dev push, local dev
// fast-forward, worktree removal) runs from the repo's built dist/, linked into
// the fixture at the path Step 1 resolves.

import { execFileSync, spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
import { localLimit } from "../../../../../vitest.timeout-budget";
import { parseText } from "../../shared/text";

useGateRunner();

const DEFAULT_FID = "999-close-squash";
const FID = DEFAULT_FID;
const MONTH = "202610";
const BKIT_BIN = path.resolve("dist/cli.js");

const temps: string[] = [];

afterEach(() => {
  for (const dir of temps.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

function git(cwd: string, ...args: string[]): string {
  const res = spawnSync("git", ["-C", cwd, ...args], { encoding: "utf-8" });
  if (res.status !== 0) {
    throw new Error(`git ${args.join(" ")} failed: ${res.stderr}`);
  }
  return res.stdout.trim();
}

function write(file: string, content: string): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function landLine(workflow: "design" | "plan"): string {
  const md = fs.readFileSync(path.resolve(`.bkit/core/workflows/bkit-${workflow}.md`), "utf-8");
  const line = md
    .split("\n")
    .map((l) => l.trim())
    .find((l) => l.startsWith('cd "{REPO_ROOT}" && "{BKIT}" branches land '));
  expect(line, `${workflow} close branches land line not found`).toBeTruthy();
  return line!;
}

interface Fixture {
  repo: string;
  docPath: string;
  devBefore: string;
}

// A main checkout on dev, a remote, and feat/{FID} checked out in
// .worktrees/{FID} carrying this run's design or plan doc.
function initFixture(
  workflow: "design" | "plan" | "build",
  opts: { docOnDev?: string; fid?: string; tracker?: string; pushFeature?: boolean } = {},
): Fixture {
  const FID = opts.fid ?? DEFAULT_FID;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-close-squash-"));
  temps.push(tmp);
  const remote = path.join(tmp, "remote.git");
  const repo = path.join(tmp, "repo");
  execFileSync("git", ["init", "-q", "--bare", "-b", "dev", remote]);
  execFileSync("git", ["init", "-q", "-b", "dev", repo]);
  git(repo, "config", "user.email", "t@t.t");
  git(repo, "config", "user.name", "t");
  git(repo, "remote", "add", "origin", remote);
  fs.mkdirSync(path.join(repo, "node_modules/.bin"), { recursive: true });
  fs.symlinkSync(BKIT_BIN, path.join(repo, "node_modules/.bin/bkit"));
  write(path.join(repo, ".gitignore"), ".worktrees/\nnode_modules/\ndocs/plans/*/logs/**/.lock\n");
  write(path.join(repo, "docs/roadmap.md"), "# Roadmap\n");
  write(path.join(repo, "src/app.ts"), "export {};\n");
  write(
    path.join(repo, "package.json"),
    JSON.stringify({ ...gatePackage, bkit: { tracker: { default: opts.tracker } } }),
  );
  const docPath = `docs/plans/${MONTH}/${FID}-${workflow}.md`;
  if (opts.docOnDev !== undefined) write(path.join(repo, docPath), opts.docOnDev);
  git(repo, "add", "-A");
  git(repo, "commit", "-q", "-m", "init");
  git(repo, "push", "-q", "origin", "dev");

  const wt = path.join(repo, ".worktrees", FID);
  git(repo, "worktree", "add", "-q", "-b", `feat/${FID}`, wt, "dev");
  write(path.join(wt, docPath), `# ${FID} ${workflow} from this run\n`);
  write(path.join(wt, "docs/roadmap.md"), `# Roadmap\n- ${FID}\n`);
  write(
    path.join(wt, `docs/plans/${MONTH}/logs/${FID}/status.jsonl`),
    '{"type":"workflow-started"}\n',
  );
  git(wt, "add", "-A");
  git(wt, "commit", "-q", "-m", "feature work");
  if (opts.pushFeature !== false) git(wt, "push", "-q", "origin", `feat/${FID}`);
  // `bkit worktrees setup` marks the worktrees it creates; close removes only those.
  const common = git(repo, "rev-parse", "--path-format=absolute", "--git-common-dir");
  write(path.join(common, "bkit-outbox", FID, ".worktree-owned"), "");
  return { repo, docPath, devBefore: git(repo, "rev-parse", "origin/dev") };
}

function runClose(
  workflow: "design" | "plan",
  repo: string,
  opts: {
    fid?: string;
    issue?: string;
    env?: Record<string, string>;
    json?: boolean;
    cwd?: string;
    /** Flags appended to the line, as a PR close re-entry does. */
    args?: string;
  } = {},
): { status: number | null; stdout: string; stderr: string } {
  const FID = opts.fid ?? DEFAULT_FID;
  const script = landLine(workflow)
    .replaceAll("{REPO_ROOT}", repo)
    .replaceAll("{BKIT}", path.join(repo, "node_modules/.bin/bkit"))
    .replaceAll("{FID}", FID)
    .replaceAll("{YYYYMM}", MONTH)
    .replaceAll("{LOCK_TOKEN}", "no-lock-held")
    .replaceAll("{ISSUE_ID}", opts.issue ?? "999")
    .replaceAll("{BRANCH}", `feat/${FID}`);
  expect(script).not.toMatch(/\{[A-Z_]+\}/);
  // The worktree is the cwd the orchestrator runs the close from; the line cds to the main checkout.
  const line = [script, opts.args, opts.json ? "--json" : ""].filter(Boolean).join(" ");
  const res = spawnSync("bash", ["-c", line], {
    cwd: opts.cwd ?? path.join(repo, ".worktrees", FID),
    encoding: "utf-8",
    env: { ...process.env, BKIT_RUNTIME: "LOCAL", ...opts.env },
  });
  return { status: res.status, stdout: res.stdout, stderr: res.stderr };
}

function remoteDev(repo: string): string {
  git(repo, "fetch", "-q", "origin");
  return git(repo, "rev-parse", "origin/dev");
}

/** The lines the gate fixture's package runner appended to `.git/{name}`; none when absent. */
function gateLog(repo: string, name: string): string[] {
  const file = path.join(repo, ".git", name);
  return fs.existsSync(file) ? fs.readFileSync(file, "utf-8").trim().split("\n") : [];
}

function expectBranchKept(fx: Fixture): void {
  expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
  expect(git(fx.repo, "ls-remote", "origin", `refs/heads/feat/${FID}`)).not.toBe("");
  expect(fs.existsSync(path.join(fx.repo, ".worktrees", FID))).toBe(true);
  expect(remoteDev(fx.repo)).toBe(fx.devBefore);
}

describe.each(["design", "plan"] as const)("bkit-%s.md local close squash", (workflow) => {
  it("lands past another session's uncommitted edit to a file the close changes, and keeps the edit", () => {
    const fx = initFixture(workflow);
    write(path.join(fx.repo, "docs/roadmap.md"), "# Roadmap\n- edited by another session\n");

    const res = runClose(workflow, fx.repo);

    expect(res.status, res.stderr).toBe(0);
    expect(git(fx.repo, "rev-parse", `origin/dev:${fx.docPath}`)).not.toBe("");
    // The fast-forward would overwrite the edit, so git refuses it and local dev stays put.
    expect(git(fx.repo, "rev-parse", "dev")).toBe(fx.devBefore);
    expect(fs.readFileSync(path.join(fx.repo, "docs/roadmap.md"), "utf-8")).toContain(
      "another session",
    );
  });

  it("the close JSON reports localDev blocked: edited-files and exits 0", () => {
    const fx = initFixture(workflow);
    write(path.join(fx.repo, "docs/roadmap.md"), "# Roadmap\n- edited by another session\n");

    const res = runClose(workflow, fx.repo, { json: true });

    expect(res.status, res.stderr).toBe(0);
    expect(JSON.parse(res.stdout)).toMatchObject({
      localDev: { state: "blocked", reason: "edited-files" },
    });
    expect(git(fx.repo, "rev-parse", "dev")).toBe(fx.devBefore);
    expect(fs.readFileSync(path.join(fx.repo, "docs/roadmap.md"), "utf-8")).toContain(
      "another session",
    );
  });

  it("a close that moves local dev under the main checkout runs one frozen install", () => {
    const fx = initFixture(workflow);

    const res = runClose(workflow, fx.repo);

    expect(res.status, res.stderr).toBe(0);
    expect(git(fx.repo, "rev-parse", "dev")).toBe(remoteDev(fx.repo));
    // The throwaway landing checkout logs its own install there too: count the main checkout's.
    const main = fs.realpathSync(fx.repo);
    const runs = gateLog(fx.repo, "fixture-install-runs");
    expect(runs.filter((cwd) => cwd === main)).toEqual([main]);
    // The main checkout's install follows the landing, so its args are the last line.
    expect(runs.at(-1)).toBe(main);
    expect(gateLog(fx.repo, "fixture-install-args").at(-1)).toContain("--frozen-lockfile");
  });

  it("lands without pushing local dev's own commits, and leaves local dev where it was", () => {
    const fx = initFixture(workflow);
    write(path.join(fx.repo, "src/app.ts"), "export const local = 1;\n");
    git(fx.repo, "commit", "-q", "-am", "local only");
    const localDev = git(fx.repo, "rev-parse", "dev");

    const res = runClose(workflow, fx.repo);

    expect(res.status, res.stderr).toBe(0);
    expect(git(fx.repo, "rev-parse", "dev")).toBe(localDev);
    expect(git(fx.repo, "log", "--format=%s", "origin/dev")).not.toContain("local only");
    expect(git(fx.repo, "rev-parse", `origin/dev:${fx.docPath}`)).not.toBe("");
  });

  it("leaves the main checkout on its branch and moves only the dev pointer", () => {
    const fx = initFixture(workflow);
    git(fx.repo, "checkout", "-q", "-b", "elsewhere");

    const res = runClose(workflow, fx.repo);

    expect(res.status, res.stderr).toBe(0);
    expect(git(fx.repo, "branch", "--show-current")).toBe("elsewhere");
    expect(git(fx.repo, "rev-parse", "dev")).toBe(remoteDev(fx.repo));
  });

  it("keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc", () => {
    const fx = initFixture(workflow, { docOnDev: "# older copy\n" });
    // dev edits the same doc after the branch point; `-X ours` keeps dev's
    // side of the conflict, so the squash succeeds without this run's doc.
    const other = path.join(path.dirname(fx.repo), "other");
    execFileSync("git", [
      "clone",
      "-q",
      "-b",
      "dev",
      path.join(path.dirname(fx.repo), "remote.git"),
      other,
    ]);
    git(other, "config", "user.email", "t@t.t");
    git(other, "config", "user.name", "t");
    write(path.join(other, fx.docPath), "# concurrent edit on dev\n");
    git(other, "commit", "-q", "-am", "concurrent doc edit");
    git(other, "push", "-q", "origin", "dev");
    fx.devBefore = git(other, "rev-parse", "HEAD");

    const res = runClose(workflow, fx.repo);

    expect(res.status).not.toBe(0);
    expect(res.stderr).toContain(`squash did not stage the feat/${FID} copy of`);
    expectBranchKept(fx);
  });

  it("commits only the squash and bookkeeping, never another session's staged doc", () => {
    const fx = initFixture(workflow);
    const foreign = `docs/plans/${MONTH}/OTHER-plan.md`;
    write(path.join(fx.repo, foreign), "# another session's plan\n");
    git(fx.repo, "add", foreign);

    const res = runClose(workflow, fx.repo);

    expect(res.status, res.stderr).toBe(0);
    const landed = git(fx.repo, "show", "--name-only", "--format=", "origin/dev").split("\n");
    expect(landed).toContain(fx.docPath);
    expect(landed).not.toContain(foreign);
    expect(git(fx.repo, "diff", "--cached", "--name-only")).toBe(foreign);
  });

  it("lands this run's doc and then removes the branch, leaving unrelated edits alone", () => {
    const fx = initFixture(workflow);
    write(path.join(fx.repo, "src/app.ts"), "export const wip = 1;\n");
    const branchDoc = git(fx.repo, "rev-parse", `feat/${FID}:${fx.docPath}`);

    const res = runClose(workflow, fx.repo);

    expect(res.status, res.stderr).toBe(0);
    expect(git(fx.repo, "rev-parse", `origin/dev:${fx.docPath}`)).toBe(branchDoc);
    expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toBe("");
    expect(git(fx.repo, "ls-remote", "origin", `refs/heads/feat/${FID}`)).toBe("");
    expect(fs.existsSync(path.join(fx.repo, ".worktrees", FID))).toBe(false);
    expect(git(fx.repo, "status", "--porcelain", "--", "src/app.ts")).toBe("M src/app.ts");
  });

  it("a second run of the land line after its landing reports the landing and exits 0", () => {
    const fx = initFixture(workflow);
    const first = runClose(workflow, fx.repo, { json: true });
    expect(first.status, first.stderr).toBe(0);
    const { landedSha } = JSON.parse(first.stdout) as { landedSha: string };
    // A command stopped during the local dev sync leaves this: landed, branch and worktree gone.
    expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toBe("");
    expect(fs.existsSync(path.join(fx.repo, ".worktrees", FID))).toBe(false);
    // Another landing follows, so the dev tip is no longer the commit this run has to report.
    const other = path.join(path.dirname(fx.repo), "other");
    const remote = path.join(path.dirname(fx.repo), "remote.git");
    execFileSync("git", ["clone", "-q", "-b", "dev", remote, other]);
    git(other, "config", "user.email", "t@t.t");
    git(other, "config", "user.name", "t");
    write(path.join(other, "src/later.ts"), "export {};\n");
    git(other, "add", "-A");
    git(other, "commit", "-q", "-m", "a later landing");
    git(other, "push", "-q", "origin", "dev");
    const devAfter = remoteDev(fx.repo);
    expect(devAfter).not.toBe(landedSha);

    const res = runClose(workflow, fx.repo, { json: true, cwd: fx.repo });

    expect(`${res.stdout}\n${res.stderr}`).not.toContain("nothing landed");
    expect(res.status, res.stderr).toBe(0);
    expect(JSON.parse(res.stdout)).toMatchObject({ canonicalRef: "origin/dev", landedSha });
    expect(remoteDev(fx.repo)).toBe(devAfter);

    // A feature with no branch and no landing on origin/dev is still stopped.
    const never = runClose(workflow, fx.repo, {
      fid: "998-never-landed",
      issue: "998",
      cwd: fx.repo,
    });

    expect(never.status, never.stderr).toBe(17);
    expect(remoteDev(fx.repo)).toBe(devAfter);
  });
});

describe("bkit-plan.md close run again after its landing", () => {
  const wtOf = (fx: Fixture) => path.join(fx.repo, ".worktrees", FID);
  const statusRows = `docs/plans/${MONTH}/logs/${FID}/status.jsonl`;

  function rerun(
    fx: Fixture,
    opts: { args?: string; env?: Record<string, string> } = {},
  ): { status: number | null; stdout: string; stderr: string } {
    return runClose("plan", fx.repo, { json: true, cwd: fx.repo, ...opts });
  }

  const landedShaOf = (stdout: string) => (JSON.parse(stdout) as { landedSha: string }).landedSha;

  /** A first close that keeps the branch and worktree, as the worktree holds an uncommitted file. */
  function landKept(fx: Fixture): string {
    write(path.join(wtOf(fx), "wip.txt"), "wip\n");
    const first = rerun(fx);
    expect(first.status, first.stderr).toBe(0);
    expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
    return landedShaOf(first.stdout);
  }

  function commitInWorktree(fx: Fixture, file: string, content: string): void {
    write(path.join(wtOf(fx), file), content);
    git(wtOf(fx), "add", "--", file);
    git(wtOf(fx), "commit", "-q", "-m", "new work");
  }

  it("lands a kept branch with nothing new again, and keeps it and its uncommitted file", () => {
    const fx = initFixture("plan");
    const firstSha = landKept(fx);
    const tip = git(fx.repo, "rev-parse", `feat/${FID}`);

    const res = rerun(fx);

    expect(res.status, res.stderr).toBe(0);
    expect(JSON.parse(res.stdout)).toMatchObject({
      canonicalRef: "origin/dev",
      worktree: { removed: false, reason: "uncommitted" },
    });
    // One bookkeeping commit follows the first landing.
    expect(remoteDev(fx.repo)).toBe(landedShaOf(res.stdout));
    expect(git(fx.repo, "rev-parse", "origin/dev~1")).toBe(firstSha);
    expect(git(fx.repo, "diff", "--name-only", firstSha, "origin/dev").split("\n").sort()).toEqual([
      ".bkit/issues.jsonl",
      "docs/roadmap.md",
    ]);
    expect(git(fx.repo, "rev-parse", `feat/${FID}`)).toBe(tip);
    expect(fs.readFileSync(path.join(wtOf(fx), "wip.txt"), "utf8")).toBe("wip\n");
  });

  it("still lands a kept branch that gained a row, a doc or a hand-written line since its landing", () => {
    const ledger = ".bkit/notes.jsonl";
    const changes: Array<[string, (fx: Fixture) => void, (fx: Fixture) => void]> = [
      [
        "a new status row",
        (fx) => commitInWorktree(fx, statusRows, '{"type":"workflow-started"}\n{"type":"again"}\n'),
        (fx) => expect(git(fx.repo, "show", `origin/dev:${statusRows}`)).toContain('"again"'),
      ],
      [
        "a new doc",
        (fx) => commitInWorktree(fx, `docs/plans/${MONTH}/logs/${FID}/more.md`, "more\n"),
        (fx) =>
          expect(git(fx.repo, "show", `origin/dev:docs/plans/${MONTH}/logs/${FID}/more.md`)).toBe(
            "more",
          ),
      ],
      [
        "a new roadmap line",
        (fx) => commitInWorktree(fx, "docs/roadmap.md", `# Roadmap\n- ${FID}\n- by hand\n`),
        (fx) =>
          expect(git(fx.repo, "log", "--format=%s", "origin/dev", "-n", "1")).toBe(
            `docs(${FID}): plan DONE bkit [skip ci]`,
          ),
      ],
      [
        "a removed ledger row",
        (fx) => commitInWorktree(fx, ledger, ""),
        (fx) =>
          expect(git(fx.repo, "log", "--format=%s", "origin/dev", "-n", "1")).toBe(
            `docs(${FID}): plan DONE bkit [skip ci]`,
          ),
      ],
    ];
    for (const [name, change, landed] of changes) {
      const fx = initFixture("plan");
      // A ledger row dev and the branch both held before the landing.
      write(path.join(fx.repo, ledger), '{"row":1}\n');
      git(fx.repo, "add", "--", ledger);
      git(fx.repo, "commit", "-q", "-m", "ledger");
      git(fx.repo, "push", "-q", "origin", "dev");
      git(wtOf(fx), "merge", "-q", "--no-edit", "dev");
      landKept(fx);
      const devAfter = remoteDev(fx.repo);
      change(fx);

      const res = rerun(fx);

      expect(res.status, `${name}: ${res.stderr}`).toBe(0);
      expect(remoteDev(fx.repo), name).not.toBe(devAfter);
      landed(fx);
    }
  });

  it("reports the given merge commit on a --pr re-run only when the branch is gone", () => {
    const fx = initFixture("plan");
    const bin = path.join(path.dirname(fx.repo), "stub-bin");
    write(path.join(bin, "gh"), "#!/bin/sh\nexit 4\n");
    fs.chmodSync(path.join(bin, "gh"), 0o755);
    const env = { PATH: `${bin}${path.delimiter}${process.env.PATH}` };
    const branchTip = git(fx.repo, "rev-parse", `feat/${FID}`);
    const first = rerun(fx);
    expect(first.status, first.stderr).toBe(0);
    const landedSha = landedShaOf(first.stdout);
    const devAfter = remoteDev(fx.repo);

    const res = rerun(fx, { args: `--pr=7 --merged-sha=${landedSha}`, env });

    expect(res.status, res.stderr).toBe(0);
    expect(JSON.parse(res.stdout)).toMatchObject({
      landedSha,
      canonicalRef: "origin/dev",
      prNumber: 7,
    });
    // A commit that is not on origin/dev, or does not hold the doc, proves no landing.
    // 17: the commit is not on origin/dev. 3: the commit is on origin/dev, and holds no
    // status file to audit.
    for (const [sha, status] of [
      [branchTip, 17],
      [fx.devBefore, 3],
    ] as const) {
      const wrong = rerun(fx, { args: `--pr=7 --merged-sha=${sha}`, env });
      expect(wrong.status, wrong.stderr).toBe(status);
    }
    expect(remoteDev(fx.repo)).toBe(devAfter);

    // With the branch present, its new work is compared and kept.
    git(fx.repo, "branch", `feat/${FID}`, branchTip);
    git(fx.repo, "worktree", "add", "-q", wtOf(fx), `feat/${FID}`);
    commitInWorktree(fx, `docs/plans/${MONTH}/logs/${FID}/more.md`, "more\n");
    const kept = rerun(fx, { args: `--pr=7 --merged-sha=${landedSha}`, env });

    expect(kept.status, kept.stderr).toBe(18);
    expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
  });

  /** Squash feat/{FID} onto origin/dev under `subject`, as a PR merge does, and drop the branch. */
  function mergeAs(fx: Fixture, subject: string): string {
    const other = path.join(path.dirname(fx.repo), "other");
    const remote = path.join(path.dirname(fx.repo), "remote.git");
    execFileSync("git", ["clone", "-q", "-b", "dev", remote, other]);
    git(other, "config", "user.email", "t@t.t");
    git(other, "config", "user.name", "t");
    git(other, "merge", "--squash", "-q", `origin/feat/${FID}`);
    git(other, "commit", "-q", "-m", subject);
    git(other, "push", "-q", "origin", "dev");
    git(fx.repo, "worktree", "remove", "--force", wtOf(fx));
    git(fx.repo, "branch", "-q", "-D", `feat/${FID}`);
    return git(other, "rev-parse", "HEAD");
  }

  it("recognises a landing under the PR title, with or without GitHub's number suffix", () => {
    for (const subject of [
      `docs(${FID}): plan DONE`,
      `docs(${FID}): plan DONE (#7)`,
      `docs(${FID}): plan DONE bkit [skip ci] (#7)`,
    ]) {
      const fx = initFixture("plan");
      const merged = mergeAs(fx, subject);

      const res = rerun(fx);

      expect(res.status, `${subject}: ${res.stderr}`).toBe(0);
      expect(landedShaOf(res.stdout), subject).toBe(merged);
      expect(remoteDev(fx.repo), subject).toBe(merged);
    }
  });

  it("takes no other title for this workflow's landing", () => {
    for (const subject of [
      "docs(998-other): plan DONE (#7)",
      `docs(${FID}): design DONE (#7)`,
      `docs(${FID}): plan DONE (#7) again`,
      `revert docs(${FID}): plan DONE`,
    ]) {
      const fx = initFixture("plan");
      const merged = mergeAs(fx, subject);

      const res = rerun(fx);

      expect(res.status, `${subject}: ${res.stderr}`).toBe(17);
      expect(remoteDev(fx.repo), subject).toBe(merged);
    }
  });
});

describe("bkit-design.md close with no issue", () => {
  it("lands an issue-less run with a FID-only marker", () => {
    const fid = "dev-close-squash";
    const fx = initFixture("design", { fid, tracker: "github" });
    // dev refuses the direct push, so the close goes through a PR; with gh unavailable the
    // command prints the PR body for the MCP tool to create.
    const remote = path.join(path.dirname(fx.repo), "remote.git");
    write(
      path.join(remote, "hooks/pre-receive"),
      '#!/bin/sh\nwhile read o n ref; do [ "$ref" = refs/heads/dev ] && { echo "dev is protected" >&2; exit 1; }; done\nexit 0\n',
    );
    fs.chmodSync(path.join(remote, "hooks/pre-receive"), 0o755);
    const bin = path.join(path.dirname(fx.repo), "bin");
    write(path.join(bin, "gh"), "#!/bin/sh\nexit 4\n");
    fs.chmodSync(path.join(bin, "gh"), 0o755);

    const res = runClose("design", fx.repo, {
      fid,
      issue: "",
      env: { PATH: [bin, process.env.PATH].join(path.delimiter) },
    });

    expect(res.status, res.stderr).toBe(80);
    const printed = parseText(res.stdout) as { stage: string; body: string };
    expect(printed.stage).toBe("open");
    expect(printed.body).toContain(`<!-- bkit:fid=${fid} -->`);
    expect(printed.body).not.toContain("bkit:issue=");
  });
});

// ---------------------------------------------------------------------------
// bkit-build.md held close (publish=false): Step 15's summary line, then Step 16's held fence,
// run as written against a real repo, bare origin and worktree.
// ---------------------------------------------------------------------------

const BUILD_MD = path.resolve(".bkit/core/workflows/bkit-build.md");

/** The trimmed lines of every `bash` fence in `text` that contains `needle`, in order. */
function fenceLines(text: string, needle: string): string[] {
  const out: string[] = [];
  for (const m of text.matchAll(/```bash\n([\s\S]*?)```/g)) {
    if (m[1]!.includes(needle))
      out.push(
        ...m[1]!
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean),
      );
  }
  return out;
}

/** Step 15's `workflows summary` line and Step 16's held close fence, placeholders unfilled. */
function heldScript(): string[] {
  const md = fs.readFileSync(BUILD_MD, "utf-8");
  const step15 = md.slice(md.indexOf("## 🧠 Step 15 — Summary"), md.indexOf("### 🔒 Gate 15"));
  const step16 = md.slice(md.indexOf("## 🤖 Step 16 — Close Workflow"));
  const held = step16.slice(
    step16.indexOf("**Held close:**"),
    step16.indexOf("**Publish close:**"),
  );
  const summary = fenceLines(step15, '"{BKIT}" workflows summary');
  const close = fenceLines(held, '"{BKIT}" workflows close');
  expect(summary, "Step 15 summary line not found").toHaveLength(1);
  expect(close.length, "held close fence not found").toBeGreaterThan(0);
  return [...summary, ...close];
}

const refs = (bare: string) => git(bare, "for-each-ref", "--format=%(refname) %(objectname)");

describe("bkit-build.md held close", () => {
  const BUILD_FID = "999-held-build";

  /** A build run opened the way Steps 1-2 open it: a lock, a `workflow-started` row. */
  function startBuild(fx: Fixture, sessionDir: string, bin: string) {
    const wt = path.join(fx.repo, ".worktrees", BUILD_FID);
    const status = path.join(wt, `docs/plans/${MONTH}/logs/${BUILD_FID}/status.jsonl`);
    fs.writeFileSync(status, "");
    git(wt, "add", "-A");
    git(wt, "commit", "-q", "-m", "reset status");
    const env = {
      ...process.env,
      BKIT_RUNTIME: "LOCAL",
      GIT_DIR: git(wt, "rev-parse", "--absolute-git-dir"),
      GIT_WORK_TREE: wt,
    };
    const run = (args: string[], cwd: string) =>
      spawnSync(bin, args, { cwd, encoding: "utf-8", env });
    const lock = run(
      [
        "locks",
        "acquire",
        "--kind=workflow",
        "--workflow=build",
        `--fid=${BUILD_FID}`,
        `--month=${MONTH}`,
      ],
      fx.repo,
    );
    expect(lock.status, lock.stderr).toBe(0);
    const token = /token: "?([^"\s]+)"?/.exec(lock.stdout)?.[1];
    expect(token, lock.stdout).toBeTruthy();
    const start = run(
      [
        "workflows",
        "start",
        "--workflow=build",
        `--fid=${BUILD_FID}`,
        `--month=${MONTH}`,
        "--lock-held",
        `--token=${token}`,
      ],
      wt,
    );
    expect(start.status, start.stderr).toBe(0);
    fs.mkdirSync(sessionDir, { recursive: true });
    fs.writeFileSync(path.join(sessionDir, "prompt.md"), "build it publish=false\n");
    return { wt, status, token: token!, env };
  }

  function runHeld(fx: Fixture) {
    const bin = path.join(fx.repo, "node_modules/.bin/bkit");
    const sessionDir = path.join(path.dirname(fx.repo), "session");
    const run = startBuild(fx, sessionDir, bin);
    const script = heldScript()
      .join("\n")
      .replaceAll("{BKIT}", bin)
      .replaceAll("{STATUS}", run.status)
      .replaceAll("{WORKTREE_PATH}", run.wt)
      .replaceAll("{FID}", BUILD_FID)
      .replaceAll("{YYYYMM}", MONTH)
      .replaceAll("{OWNER_REPO}", "example/example")
      .replaceAll("{OUTBOX}", path.join(path.dirname(fx.repo), "outbox"))
      .replaceAll("{BRANCH}", `feat/${BUILD_FID}`)
      .replaceAll("{SESSION_DIR}", sessionDir)
      .replaceAll("{LOCK_TOKEN}", run.token)
      .replaceAll("{PUBLISH}", "false")
      .replaceAll("{REF}", BUILD_FID);
    expect(script).not.toMatch(/\{[A-Z_]+\}/);
    const res = spawnSync("bash", ["-c", script], { cwd: run.wt, encoding: "utf-8", env: run.env });
    return { ...run, res };
  }

  const bareOf = (fx: Fixture) => path.join(path.dirname(fx.repo), "remote.git");

  it("held close leaves origin refs unchanged, keeps the branch and worktree, releases the lock", () => {
    const fx = initFixture("build", { fid: BUILD_FID, pushFeature: false });
    const before = refs(bareOf(fx));
    expect(before).not.toContain(`feat/${BUILD_FID}`);

    const { res } = runHeld(fx);

    expect(res.status, `${res.stdout}\n${res.stderr}`).toBe(0);
    expect(refs(bareOf(fx))).toBe(before);
    expect(git(fx.repo, "branch", "--list", `feat/${BUILD_FID}`)).toContain(`feat/${BUILD_FID}`);
    expect(fs.existsSync(path.join(fx.repo, ".worktrees", BUILD_FID))).toBe(true);
    expect(fs.existsSync(path.join(fx.repo, `docs/plans/${MONTH}/logs/${BUILD_FID}/.lock`))).toBe(
      false,
    );
    expect(remoteDev(fx.repo)).toBe(fx.devBefore);
  });

  it("held close records the rows, summary and worktree-only roadmap row", () => {
    const fx = initFixture("build", { fid: BUILD_FID, pushFeature: false });

    const { res, wt, status } = runHeld(fx);

    expect(res.status, `${res.stdout}\n${res.stderr}`).toBe(0);
    const rows = fs
      .readFileSync(status, "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(rows.find((r) => r.type === "workflow-done")).toMatchObject({
      workflow: "build",
      ending: "held",
      publish: false,
    });
    const stats = fs
      .readFileSync(path.join(wt, ".bkit/stats.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(stats.find((r) => r.kind === "outcome")).toMatchObject({
      ending: "held",
      publish: false,
    });
    const summary = fs.readFileSync(
      path.join(wt, `docs/plans/${MONTH}/logs/${BUILD_FID}/build-summary.md`),
      "utf-8",
    );
    expect(summary).toContain("Publish: held");
    expect(summary).toContain("Docs: not synced");
    expect(res.stdout).toContain("Docs: not synced");
    const roadmap = fs
      .readFileSync(path.join(wt, ".bkit/issues.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(roadmap.find((r) => r.kind === "feature")).toMatchObject({ key: BUILD_FID });
    // dev carries no row: the held close never mirrors.
    expect(git(fx.repo, "show", "origin/dev:docs/roadmap.md")).not.toContain(BUILD_FID);
    expect(fs.existsSync(path.join(fx.repo, ".bkit/issues.jsonl"))).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Ship's close, run from dist/ as its own process and stopped while the local dev
// install runs.
// ---------------------------------------------------------------------------

describe("ship close stopped during the local dev install", () => {
  it(
    "a ship close stopped during the local dev install is run again and finishes",
    async () => {
      const fx = initFixture("build");
      const wt = path.join(fx.repo, ".worktrees", FID);
      const logs = `docs/plans/${MONTH}/logs/${FID}`;
      const status = path.join(wt, logs, "status.jsonl");
      const lockFile = path.join(fx.repo, logs, ".lock");
      // The feature PR is merged: dev holds the branch's work.
      git(fx.repo, "merge", "-q", "--ff-only", `feat/${FID}`);
      git(fx.repo, "push", "-q", "origin", "dev");
      write(status, '{"type":"workflow-started","workflow":"ship","at":"2020-01-01T00:00:00Z"}\n');

      const tmp = path.dirname(fx.repo);
      const bin = path.join(tmp, "install-bin");
      const started = path.join(tmp, "install-started");
      const release = path.join(tmp, "install-release");
      const ended = path.join(tmp, "install-ended");
      const gateRunner = path.resolve("tests/fixtures/gates/pnpm.cjs");
      const main = fs.realpathSync(fx.repo);
      /** A `pnpm` whose install in the main checkout runs `body`; every other call runs as usual. */
      const standIn = (body: string) => {
        write(
          path.join(bin, "pnpm"),
          `#!/bin/sh\nif [ "$1" = install ] && [ "$(pwd -P)" = "${main}" ]; then\n${body}\nfi\nexec "${gateRunner}" "$@"\n`,
        );
        fs.chmodSync(path.join(bin, "pnpm"), 0o755);
      };
      // Waits until released, and at most 30 seconds.
      standIn(
        [
          `: > "${started}"`,
          "i=0",
          `while [ ! -f "${release}" ] && [ "$i" -lt 300 ]; do sleep 0.1; i=$((i+1)); done`,
          `: > "${ended}"`,
          "exit 1",
        ].join("\n"),
      );
      const env = {
        ...process.env,
        BKIT_RUNTIME: "LOCAL",
        PATH: `${bin}${path.delimiter}${process.env.PATH}`,
      };

      const lock = spawnSync(
        process.execPath,
        [
          BKIT_BIN,
          "locks",
          "acquire",
          "--kind=workflow",
          "--workflow=ship",
          `--fid=${FID}`,
          `--month=${MONTH}`,
          "--json",
        ],
        { cwd: fx.repo, encoding: "utf-8", env },
      );
      expect(lock.status, lock.stderr).toBe(0);
      const { token } = JSON.parse(lock.stdout) as { token: string };
      const close = [
        BKIT_BIN,
        "workflows",
        "close",
        "--workflow=ship",
        `--fid=${FID}`,
        `--month=${MONTH}`,
        `--file=${status}`,
        "--pr-number=42",
        `--squash-sha=${git(wt, "rev-parse", "HEAD")}`,
        `--outbox=${path.join(fx.repo, ".git", "bkit-outbox", FID)}`,
        "--flush",
        `--branch=feat/${FID}`,
        `--token=${token}`,
        "--json",
      ];

      const first = spawn(process.execPath, close, { cwd: wt, env, stdio: "ignore" });
      const firstExit = once(first, "exit");
      try {
        await vi.waitFor(
          () => {
            expect(first.exitCode, "the close ended before its install started").toBeNull();
            expect(fs.existsSync(started)).toBe(true);
          },
          { timeout: localLimit(20_000), interval: 50 },
        );
      } finally {
        first.kill("SIGKILL");
        await firstExit;
        fs.writeFileSync(release, "");
      }
      await vi.waitFor(() => expect(fs.existsSync(ended)).toBe(true), {
        timeout: localLimit(10_000),
        interval: 50,
      });

      const left = () => ({
        worktree: fs.existsSync(wt),
        branch: git(fx.repo, "branch", "--list", `feat/${FID}`) !== "",
        status: fs.existsSync(status),
        lock: fs.existsSync(lockFile),
      });
      expect.soft(left()).toEqual({ worktree: true, branch: true, status: true, lock: true });

      standIn("exit 0");
      const second = spawnSync(process.execPath, close, {
        // A removed worktree leaves only the main checkout to run from.
        cwd: [wt, fx.repo].find((dir) => fs.existsSync(dir)),
        encoding: "utf-8",
        env,
      });

      expect(second.status, `${second.stdout}\n${second.stderr}`).toBe(0);
      expect(JSON.parse(second.stdout)).toMatchObject({ landed: { ref: "dev" } });
      expect(left()).toEqual({ worktree: false, branch: false, status: false, lock: false });
    },
    localLimit(60_000),
  );
});
