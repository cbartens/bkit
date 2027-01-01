/**
 * audits/workflows/ship-verdict.integration.test.ts
 *
 * Boundary: real bash + real fs + the built `bkit roadmap feature` (dist/, no
 * mocks for the happy path). Runs the EXACT Step 6 `roadmap feature --strict`
 * line shipped in `.bkit/core/workflows/bkit-ship.md` — the SHIPPED row append, and
 * the exit that stops the step when the row did not land.
 */

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { openRun } from "../../commands/workflow/workflows";

const REPO_ROOT = path.resolve(import.meta.dirname, "..", "..", "..", "..", "..");
const SHIP_MD = path.join(REPO_ROOT, ".bkit", "core", "workflows", "bkit-ship.md");
const BKIT_BIN = path.join(REPO_ROOT, "dist", "cli.js");
const FID = "412-export-csv";

/** The Step 6 `roadmap feature` line (the step's row writes need a status log and are not run). */
function extractStep6Line(): string {
  const content = fs.readFileSync(SHIP_MD, "utf-8");
  const start = content.search(/^## .*Step 6 —/m);
  expect(start, "bkit-ship.md Step 6 heading not found").toBeGreaterThan(-1);
  const step6 = content.slice(start, content.indexOf("### ", start));
  const line = step6
    .split("\n")
    .map((l) => l.trim())
    .find((l) => l.startsWith('"{BKIT}" roadmap feature '));
  expect(line, "Step 6 bkit roadmap feature line not found").toBeDefined();
  return line!;
}

/** The first line of `stepHeading`'s step in `file` that starts with `prefix`, trimmed. */
function extractStepLine(stepHeading: RegExp, prefix: string, file = SHIP_MD): string {
  const content = fs.readFileSync(file, "utf-8");
  const start = content.search(stepHeading);
  expect(start, `${stepHeading} heading not found`).toBeGreaterThan(-1);
  const end = content.indexOf("\n### ", start);
  const line = content
    .slice(start, end === -1 ? undefined : end)
    .split("\n")
    .map((l) => l.trim())
    .find((l) => l.startsWith(prefix));
  expect(line, `${stepHeading} line starting ${prefix} not found`).toBeDefined();
  return line!;
}

let tmpDir: string;
let worktree: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ship-verdict-test-"));
  worktree = path.join(tmpDir, "wt");
  fs.mkdirSync(path.join(worktree, "docs"), { recursive: true });
  fs.mkdirSync(path.join(worktree, ".bkit"), { recursive: true });
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

/** Run the shipped line with `{BKIT}` = `bkit` (a path to an executable), from an unrelated cwd; its exit code. */
function runStep6(bkit: string): number {
  const snippet = extractStep6Line()
    .replaceAll("{BKIT}", bkit)
    .replaceAll("{WORKTREE_PATH}", worktree)
    .replaceAll("{FID}", FID);
  const otherDir = fs.mkdtempSync(path.join(tmpDir, "cwd-"));
  const res = spawnSync("bash", ["-c", `cd "${otherDir}"\n${snippet}`], { encoding: "utf-8" });
  return res.status ?? -1;
}

/** An executable `bkit` stand-in that prints `stdout` and exits `code`. */
function stub(stdout: string, code = 0): string {
  const file = path.join(tmpDir, `bkit-stub-${Math.random().toString(36).slice(2)}`);
  fs.writeFileSync(file, `#!/bin/bash\ncat <<'EOF'\n${stdout}\nEOF\nexit ${code}\n`, {
    mode: 0o755,
  });
  return file;
}

function realBkit(): string {
  const file = path.join(tmpDir, "bkit");
  fs.writeFileSync(file, `#!/bin/bash\nexec node "${BKIT_BIN}" "$@"\n`, { mode: 0o755 });
  return file;
}

describe("Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10)", () => {
  it("exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd)", () => {
    expect(fs.existsSync(BKIT_BIN), "dist/cli.js missing — run the build").toBe(true);
    expect(runStep6(realBkit())).toBe(0);
    const rows = fs
      .readFileSync(path.join(worktree, ".bkit", "issues.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l));
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      schema: 3,
      kind: "feature",
      key: FID,
      by: { workflow: "ship", step: "ship-update-docs" },
      status: "SHIPPED",
    });
  });

  it("stops the step when the ledger could not be written (fail-open append, appended=false)", () => {
    fs.mkdirSync(path.join(worktree, ".bkit", "issues.jsonl"));
    expect(runStep6(realBkit())).not.toBe(0);
  });

  it("stops the step when the command crashed or was misused", () => {
    expect(runStep6(stub("", 2))).not.toBe(0);
    expect(runStep6(stub("not json", 1))).not.toBe(0);
  });
});

const GH_FIXTURE = path.join(REPO_ROOT, "tests", "fixtures", "gh");
const PR_NUMBER = 7;
const PR_URL = `https://github.com/example/example/pull/${PR_NUMBER}`;

/**
 * A `gh` on `tmpDir/bin` that records every argv to `tmpDir/gh-calls.jsonl`, answers `pr list` /
 * `pr create` / `pr view` / `pr merge` from a small state file and the bare origin's refs, and
 * hands every `gh api …` call (the CI gate's reads) to `tests/fixtures/gh/bin/gh`.
 */
function writeGhShim(): void {
  const bin = path.join(tmpDir, "bin");
  fs.mkdirSync(bin, { recursive: true });
  const script = `#!/usr/bin/env node
const fs = require("node:fs");
const cp = require("node:child_process");
const argv = process.argv.slice(2);
const dir = process.env.SHIM_DIR;
fs.appendFileSync(dir + "/gh-calls.jsonl", JSON.stringify({ argv }) + "\\n");
const stateFile = dir + "/pr-state.json";
const read = () => (fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, "utf-8")) : null);
const flag = (name) => { const i = argv.indexOf(name); return i === -1 ? undefined : argv[i + 1]; };
const headOid = () => cp.spawnSync("git", ["--git-dir=" + process.env.SHIM_BARE, "rev-parse", "refs/heads/" + process.env.SHIM_BRANCH], { encoding: "utf-8" }).stdout.trim();
const fields = (s) => ({
  number: ${PR_NUMBER}, url: "${PR_URL}", state: s.state, baseRefName: s.base,
  headRefName: process.env.SHIM_BRANCH, headRefOid: headOid(), title: s.title,
  mergeCommit: s.state === "MERGED" ? { oid: s.mergeOid } : null, mergeable: "MERGEABLE",
});
const [a, b] = argv;
if (a === "pr" && b === "list") { const s = read(); console.log(JSON.stringify(s ? [fields(s)] : [])); }
else if (a === "pr" && b === "create") {
  fs.writeFileSync(stateFile, JSON.stringify({ state: "OPEN", base: flag("--base"), title: flag("--title") }));
  console.log("${PR_URL}");
}
else if (a === "pr" && b === "view") { const s = read(); if (!s) { console.error("no pull requests found"); process.exit(1); } console.log(JSON.stringify(fields(s))); }
else if (a === "pr" && b === "merge") {
  const s = read(); s.state = "MERGED"; s.mergeOid = headOid();
  fs.writeFileSync(stateFile, JSON.stringify(s));
}
else if (a === "run" && b === "list") console.log("[]");
else if (a === "api" && b === "repos/example/example/commits/dev") {
  const dev = cp.spawnSync("git", ["--git-dir=" + process.env.SHIM_BARE, "rev-parse", "refs/heads/dev"], { encoding: "utf-8" });
  process.stdout.write(dev.stdout); process.exit(dev.status ?? 1);
}
else if (a === "api" && b.startsWith("repos/example/example/compare/")) {
  const [base, head] = b.split("/compare/")[1].split("...");
  const compared = cp.spawnSync("git", ["--git-dir=" + process.env.SHIM_BARE, "merge-base", "--is-ancestor", base, head]);
  if (compared.status !== 0 && compared.status !== 1) process.exit(compared.status ?? 1);
  console.log(compared.status === 0 ? (base === head ? "identical" : "ahead") : "diverged");
}
else if (a === "api") {
  const res = cp.spawnSync("${path.join(GH_FIXTURE, "bin", "gh")}", argv, { stdio: "inherit", env: { ...process.env, BKIT_FAKE_GH_FIXTURE_ROOT: process.env.SHIM_FIXTURES } });
  process.exit(res.status ?? 1);
}
else { console.error("gh shim: unhandled " + argv.join(" ")); process.exit(1); }
`;
  fs.writeFileSync(path.join(bin, "gh"), script, { mode: 0o755 });
}

/** The argv of each recorded `gh` call, in order. */
function ghCalls(): string[][] {
  const file = path.join(tmpDir, "gh-calls.jsonl");
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, "utf-8")
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((l) => (JSON.parse(l) as { argv: string[] }).argv);
}

/** The first recorded `gh <a> <b> …` argv; fails the test when none was recorded. */
function ghCall(a: string, b: string): string[] {
  const call = ghCalls().find((c) => c[0] === a && c[1] === b);
  expect(call, `gh ${a} ${b} was not called`).toBeDefined();
  return call!;
}

/** The value after `flag` in a recorded argv. */
function flagValue(argv: string[], flag: string): string | undefined {
  const at = argv.indexOf(flag);
  expect(at, `${flag} missing from gh ${argv.join(" ")}`).toBeGreaterThan(-1);
  return argv[at + 1];
}

/** The URL argument of every recorded `gh api` call. */
function ghApiUrls(): string[] {
  return ghCalls()
    .filter((c) => c[0] === "api")
    .map((c) => c[1] ?? "");
}

describe("deferred landing of a held build (ship, matrix: held → landed)", () => {
  const DEFERRED_FID = "715-held-landing";
  const MONTH = "202610";
  const BRANCH = `feat/${DEFERRED_FID}`;
  let bare: string;
  let repo: string;
  let env: NodeJS.ProcessEnv;
  let bkit: string;

  const sh = (cwd: string, ...args: string[]): string => {
    const res = spawnSync("git", args, { cwd, encoding: "utf-8", env });
    if (res.status !== 0) throw new Error(`git ${args.join(" ")}: ${res.stderr}`);
    return res.stdout.trim();
  };
  const bareRefs = () =>
    spawnSync("git", [`--git-dir=${bare}`, "for-each-ref", "--format=%(refname) %(objectname)"], {
      encoding: "utf-8",
    }).stdout.trim();

  /** A held build's leftovers: `dev` on the bare origin, `feat/{FID}` local-only with a commit. */
  beforeEach(() => {
    bare = path.join(tmpDir, "origin.git");
    repo = path.join(tmpDir, "repo");
    spawnSync("git", ["init", "-q", "--bare", "-b", "dev", bare]);
    fs.mkdirSync(repo);
    env = {
      ...process.env,
      GIT_DIR: path.join(repo, ".git"),
      GIT_WORK_TREE: repo,
      BKIT_RUNTIME: "LOCAL",
      SHIM_DIR: tmpDir,
      SHIM_BARE: bare,
      SHIM_BRANCH: BRANCH,
      SHIM_FIXTURES: path.join(tmpDir, "gh-fixtures"),
      PATH: [path.join(tmpDir, "bin"), process.env.PATH].join(path.delimiter),
    };
    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: repo, env });
    sh(repo, "config", "user.email", "t@t.t");
    sh(repo, "config", "user.name", "t");
    sh(repo, "remote", "add", "origin", bare);
    fs.writeFileSync(path.join(repo, "app.ts"), "export {};\n");
    sh(repo, "add", "-A");
    sh(repo, "commit", "-q", "-m", "init");
    sh(repo, "push", "-q", "origin", "dev");
    sh(repo, "checkout", "-q", "-b", BRANCH);
    fs.mkdirSync(path.join(repo, "docs", "plans", MONTH, "logs", DEFERRED_FID), {
      recursive: true,
    });
    fs.writeFileSync(
      path.join(repo, "docs", "plans", MONTH, "logs", DEFERRED_FID, "status.jsonl"),
      "",
    );
    fs.writeFileSync(path.join(repo, "app.ts"), "export const built = 1;\n");
    sh(repo, "add", "-A");
    sh(repo, "commit", "-q", "-m", "feat: held build");
    sh(repo, "fetch", "-q", "origin");
    bkit = realBkit();
    writeGhShim();
    // CI fixtures keyed by the head the PR will carry once pushed.
    const head = sh(repo, "rev-parse", "HEAD");
    const root = path.join(tmpDir, "gh-fixtures");
    for (const d of ["runs", "jobs"]) fs.mkdirSync(path.join(root, d), { recursive: true });
    const runs = fs
      .readFileSync(path.join(GH_FIXTURE, "runs", "green-capstone.json"), "utf-8")
      .replaceAll("green-capstone", head);
    fs.writeFileSync(path.join(root, "runs", `${head}.json`), runs);
    fs.copyFileSync(
      path.join(GH_FIXTURE, "jobs", "1001.json"),
      path.join(root, "jobs", "1001.json"),
    );
  });

  const fill = (line: string, extra: Record<string, string> = {}): string => {
    const values: Record<string, string> = {
      BKIT: bkit,
      FID: DEFERRED_FID,
      YYYYMM: MONTH,
      ISSUE_ID: "715",
      STATUS: path.join(repo, "docs", "plans", MONTH, "logs", DEFERRED_FID, "status.jsonl"),
      SHIP_BRANCH: BRANCH,
      PR_NUMBER: String(PR_NUMBER),
      OWNER_REPO: "example/example",
      OUTBOX: path.join(tmpDir, "outbox"),
      SESSION_DIR: path.join(tmpDir, "session"),
      LABEL_FLAGS: "",
      ...extra,
    };
    const out = line.replace(/\{([A-Z_]+)\}/g, (m, k: string) => values[k] ?? m);
    expect(out).not.toMatch(/\{[A-Z_]+\}/);
    return out;
  };

  const run = (script: string) =>
    spawnSync("bash", ["-c", script], { cwd: repo, encoding: "utf-8", env });

  /** Step 2's no-PR route: the probe finds none, then the push and the PR open. */
  function openPr() {
    const step2 = /^## .*Step 2 —/m;
    const probe = extractStepLine(step2, '"{BKIT}" prs probe --head=');
    const push = extractStepLine(
      step2,
      'BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain --set-upstream',
    );
    const open = extractStepLine(step2, '"{BKIT}" prs open ');
    // The orchestrator writes the title with its file-write tool before the open.
    fs.mkdirSync(path.join(tmpDir, "session"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, "session", "pr-title.txt"), `feat(${DEFERRED_FID}): ship\n`);
    expect(run(fill(probe)).status, "no PR exists, so the probe exits 1").toBe(1);
    const res = run(`OPEN_EXIT=0\n${fill(push)}\n${fill(open)}`);
    expect(res.status, `${res.stdout}\n${res.stderr}`).toBe(0);
  }

  it("ship pushes the held branch and opens a dev PR", () => {
    expect(bareRefs()).not.toContain(BRANCH);
    const head = sh(repo, "rev-parse", "HEAD");

    openPr();

    expect(bareRefs()).toContain(`refs/heads/${BRANCH} ${head}`);
    const create = ghCall("pr", "create");
    expect(flagValue(create, "--base")).toBe("dev");
    expect(flagValue(create, "--head")).toBe(BRANCH);
  });

  it("ship gates on CI and merges the pinned head", () => {
    openPr();
    const head = sh(repo, "rev-parse", "HEAD");
    const step10 = /^## .*Step 10 —/m;
    const gate = extractStepLine(step10, '"{BKIT}" runs gate ');
    const merge = extractStepLine(step10, '"{BKIT}" prs merge ');
    const values = { VALIDATED_HEAD: head, GATE_HEAD: head };

    const gated = run(fill(gate, values));
    expect(gated.status, `${gated.stdout}\n${gated.stderr}`).toBe(0);
    const merged = run(fill(merge, values));
    expect(merged.status, `${merged.stdout}\n${merged.stderr}`).toBe(0);

    expect(ghApiUrls().some((u) => u.includes(`head_sha=${head}`))).toBe(true);
    const dev = sh(repo, "rev-parse", "origin/dev");
    expect(ghApiUrls()).toContain("repos/example/example/commits/dev");
    expect(ghApiUrls()).toContain(`repos/example/example/compare/${dev}...${head}`);
    const mergeCall = ghCall("pr", "merge");
    expect(flagValue(mergeCall, "--match-head-commit")).toBe(head);
    expect(mergeCall).toContain("--squash");
  });
});

/**
 * Task 8 (#902): the exact workflow lines that record and list the choices taken without the
 * owner, run through the built CLI (`dist/cli.js`) under `BKIT_RUNTIME=GITHUB_ACTION` in a real
 * temp git repo. A `gh` shim on PATH records every comment body the engine posts.
 */
describe("choices taken without the owner reach the summary (headless, built CLI)", () => {
  const WF_FID = "412-export-csv";
  const WF_MONTH = "202611";
  const LOG_REL = `docs/plans/${WF_MONTH}/logs/${WF_FID}`;
  const STATUS_REL = `${LOG_REL}/status.jsonl`;
  const SECTION = "## Decisions Taken Without You";
  let repo: string;
  let bkitBin: string;
  let env: NodeJS.ProcessEnv;

  const WF_DIR = path.join(REPO_ROOT, ".bkit", "core", "workflows");
  const wfFile = (name: string) => path.join(WF_DIR, name);

  /** The first line of `file` (trimmed) that starts with `prefix`. */
  function lineStarting(file: string, prefix: string): string {
    const line = fs
      .readFileSync(file, "utf-8")
      .split("\n")
      .map((l) => l.trim())
      .find((l) => l.startsWith(prefix));
    expect(line, `${path.basename(file)}: no line starting ${prefix}`).toBeDefined();
    return line!;
  }

  /** The lines of `file` from the first one starting `from` through the next starting `to`, de-indented. */
  function blockBetween(file: string, from: string, to: string): string {
    const lines = fs.readFileSync(file, "utf-8").split("\n");
    const start = lines.findIndex((l) => l.trim().startsWith(from));
    expect(start, `${path.basename(file)}: no line starting ${from}`).toBeGreaterThan(-1);
    const end = lines.findIndex((l, i) => i >= start && l.trim().startsWith(to));
    expect(end, `${path.basename(file)}: no line starting ${to} after ${from}`).toBeGreaterThan(-1);
    return lines
      .slice(start, end + 1)
      .map((l) => l.trim())
      .join("\n");
  }

  function fillLine(line: string, extra: Record<string, string> = {}): string {
    const values: Record<string, string> = {
      BKIT: bkitBin,
      FID: WF_FID,
      YYYYMM: WF_MONTH,
      STATUS: STATUS_REL,
      RUN: "1",
      DECISION: "1",
      PAUSE_POINT: "build.challenge",
      LOOP_POINT: "fix",
      LOOP_ARTIFACT: `${LOG_REL}/debug-loop-1.md`,
      LOOP_TREND: "progress is stuck: the same two tests keep failing",
      LOOP_TREND_LINE: "progress is stuck: the same two tests keep failing",
      LOOP_CHOSE: "A) Stop",
      LOOP_STEP: "5",
      PUBLISH: "false",
      BRANCH: `feat/${WF_FID}`,
      PR_NUMBER: "7",
      WORKTREE_PATH: repo,
      OUTBOX: path.join(tmpDir, "outbox"),
      SESSION_DIR: path.join(tmpDir, "session"),
      LABEL_FLAGS: "",
      SUMMARY_VERDICT: "PASS",
      SUMMARY_FAILURES: "0",
      ...extra,
    };
    const out = line.replace(/\{([A-Z_]+)\}/g, (m, k: string) => values[k] ?? m);
    expect(out).not.toMatch(/\{[A-Z_]+\}/);
    return out;
  }

  function sh(script: string) {
    return spawnSync("bash", ["-c", script], { cwd: repo, encoding: "utf-8", env });
  }

  /** Runs one filled workflow line; fails the test with its output on a non-zero exit. */
  function runLine(line: string, extra: Record<string, string> = {}): string {
    const res = sh(fillLine(line, extra));
    expect(res.status, `${line}\n${res.stdout}\n${res.stderr}`).toBe(0);
    return res.stdout;
  }

  function git(...args: string[]): string {
    const res = spawnSync("git", args, { cwd: repo, encoding: "utf-8", env });
    if (res.status !== 0) throw new Error(`git ${args.join(" ")}: ${res.stderr}`);
    return res.stdout.trim();
  }

  const write = (rel: string, text: string) => {
    fs.mkdirSync(path.dirname(path.join(repo, rel)), { recursive: true });
    fs.writeFileSync(path.join(repo, rel), text);
  };

  const summaryOf = (workflow: string) =>
    fs.readFileSync(path.join(repo, LOG_REL, `${workflow}-summary.md`), "utf-8");
  const sectionOf = (md: string) => md.split(`${SECTION}\n`)[1]?.split("\n## ")[0]?.trim() ?? "";
  const startRun = (workflow: string) =>
    openRun({ cwd: repo, workflow, fid: WF_FID, month: WF_MONTH, log: () => undefined });

  /** The body of every comment the `gh` shim was asked to post or patch. */
  function postedBodies(): string[] {
    const file = path.join(tmpDir, "posted.jsonl");
    if (!fs.existsSync(file)) return [];
    return fs
      .readFileSync(file, "utf-8")
      .split("\n")
      .filter(Boolean)
      .map((l) => (JSON.parse(l) as { body: string }).body);
  }

  const GRILL_MD = [
    "# Grill",
    "",
    "### Confirmed",
    "- Q1 Scope: yes",
    "",
    "### Assumed, not confirmed",
    "- Q2 Retention: keep exports for 30 days",
    "",
  ].join("\n");

  const DECISION_MD = [
    "Question: CHALLENGE",
    "From: verify",
    "Group: 1",
    "Verify attempt: 1",
    "",
    "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
    "A) Accept — the item is recorded as accepted",
    "B) Fix now — a fix task is added to the plan",
    "Recommended: A) Accept — step 3: the caller already caps it",
    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
    "",
    'Reply with a letter per question, or "yes" to take every recommendation.',
    "",
  ].join("\n");

  /** Design's grill record line, then build's counts row and headless apply line. */
  function recordDesignAndBuild() {
    startRun("design");
    write(`${LOG_REL}/design-grill-1.md`, GRILL_MD);
    runLine(lineStarting(wfFile("bkit-design.md"), '"{BKIT}" decisions record --file='));
    startRun("build");
    write(`${LOG_REL}/build-decision-1-1.md`, DECISION_MD);
    runLine(`"{BKIT}" decisions counts --decision=${LOG_REL}/build-decision-1-1.md`);
    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=worker'));
  }

  beforeEach(() => {
    repo = path.join(tmpDir, "consumer");
    fs.mkdirSync(repo, { recursive: true });
    bkitBin = realBkit();
    const bin = path.join(tmpDir, "bin");
    fs.mkdirSync(bin, { recursive: true });
    fs.writeFileSync(
      path.join(bin, "gh"),
      `#!/usr/bin/env node
const fs = require("node:fs");
const args = process.argv.slice(2);
const dir = process.env.SHIM_DIR;
if (args[0] === "repo") { console.log("o/r"); process.exit(0); }
if (args[0] === "auth") process.exit(0);
if (args[0] === "pr") { console.log("[]"); process.exit(0); }
if (args[1] === "graphql") {
  console.log(JSON.stringify({ data: { repository: { issue: { comments: { nodes: [], pageInfo: { hasPreviousPage: false, hasNextPage: false, startCursor: "first" } } } } } }));
  process.exit(0);
}
const method = args.includes("--method") ? args[args.indexOf("--method") + 1] : "GET";
if (method === "POST" || method === "PATCH") {
  const input = args.includes("--input") ? JSON.parse(fs.readFileSync(0, "utf8")) : {};
  fs.appendFileSync(dir + "/posted.jsonl", JSON.stringify({ body: input.body }) + "\\n");
  console.log(JSON.stringify({ id: 101, node_id: "IC_101", body: input.body, html_url: "https://github.com/o/r/issues/412#issuecomment-101", user: { id: 7, node_id: "U_7" }, created_at: "2026-11-01T01:00:00Z", updated_at: "2026-11-01T01:00:00Z" }));
  process.exit(0);
}
console.error("gh shim: unhandled " + args.join(" "));
process.exit(1);
`,
      { mode: 0o755 },
    );
    env = {
      ...process.env,
      BKIT_RUNTIME: "GITHUB_ACTION",
      BKIT_ENGINE_JOURNAL: "off",
      BKIT_NO_UPDATE_CHECK: "1",
      BKIT_GH_TOKEN: "disposable-fixture-token",
      SHIM_DIR: tmpDir,
      PATH: [bin, process.env.PATH].join(path.delimiter),
    };
    for (const key of Object.keys(env)) if (key.startsWith("GIT_")) delete env[key];
    git("init", "-q", "-b", `feat/${WF_FID}`);
    git("config", "user.name", "Fixture");
    git("config", "user.email", "fixture@example.invalid");
    git("config", "commit.gpgsign", "false");
    git("remote", "add", "origin", "https://github.com/o/r.git");
    write(
      "package.json",
      JSON.stringify({
        name: "fixture",
        version: "1.0.0",
        bkit: { tracker: { default: "github" } },
      }),
    );
    write(".bkit/version", JSON.stringify({ pinnedVersion: "6.1.1" }));
    write(".gitignore", "tmp/\n.worktrees/\n");
    git("add", "-A");
    git("commit", "-qm", "fixture");
  });

  it("the build, debug and design lines end in summaries listing every choice", () => {
    recordDesignAndBuild();
    startRun("debug");
    runLine(
      blockBetween(
        wfFile("bkit-debug.md"),
        "set -- --point=debug.soak",
        '"{BKIT}" decisions record',
      ),
    );

    runLine(lineStarting(wfFile("bkit-design.md"), '"{BKIT}" workflows summary'));
    const design = sectionOf(summaryOf("design"));
    expect(design).toContain("design.grill");
    expect(design).toContain("keep exports for 30 days");
    expect(design).toContain("the design assumes");

    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" workflows summary'));
    const build = sectionOf(summaryOf("build"));
    expect(build).toContain("build.challenge");
    expect(build).toContain("Task 3 [src/a.ts:10]");
    expect(build).toContain("taken as A) Accept");
    expect(build).toContain("(worker, headless, GITHUB_ACTION)");
    expect(summaryOf("build")).not.toContain("- Assumed, not confirmed:");

    runLine(lineStarting(wfFile("bkit-debug.md"), '"{BKIT}" workflows summary'));
    const debug = sectionOf(summaryOf("debug"));
    expect(debug).toContain("debug.fix");
    expect(debug).toContain("progress is stuck: the same two tests keep failing");
    for (const wf of ["design", "build", "debug"]) {
      expect(summaryOf(wf).indexOf(SECTION), wf).toBeGreaterThan(
        summaryOf(wf).indexOf("## Verdict"),
      );
    }
  });

  it("the comment body and the final message carry the same section", () => {
    startRun("design");
    write(`${LOG_REL}/design-grill-1.md`, GRILL_MD);
    runLine(lineStarting(wfFile("bkit-design.md"), '"{BKIT}" decisions record --file='));
    runLine(lineStarting(wfFile("bkit-design.md"), '"{BKIT}" workflows summary'));
    const verdict = /^Verdict: (\S+)/m.exec(summaryOf("design"))![1]!;
    const failures = /^Failures: (\d+)/m.exec(summaryOf("design"))![1]!;
    git("add", "-A");
    git("commit", "-qm", "design rows");

    runLine(
      lineStarting(
        wfFile("bkit-design.md"),
        '"{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-summary',
      ),
      {
        SUMMARY_VERDICT: verdict,
        SUMMARY_FAILURES: failures,
      },
    );
    const posted = postedBodies();
    expect(posted.length, "the fake gh received no comment").toBeGreaterThan(0);
    const commentSection = sectionOf(posted.join("\n"));
    expect(commentSection).toContain("the design assumes");

    const closed = runLine(
      lineStarting(wfFile("bkit-design.md"), '"{BKIT}" workflows close --workflow=design'),
    );
    const finalSection = sectionOf(closed.replace(/\\n/g, "\n"));
    expect(finalSection).toContain("the design assumes");
    expect(commentSection).toBe(finalSection);
  });

  it("ship rolls up a design grill assumption and a build assumed accept", () => {
    recordDesignAndBuild();
    // Rows carry second-precision times and ship rolls up only rows older than its own start.
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1100);
    startRun("ship");
    runLine(
      lineStarting(
        wfFile("bkit-ship.md"),
        '"{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer',
      ),
    );
    runLine(lineStarting(wfFile("bkit-ship.md"), '"{BKIT}" workflows summary --workflow=ship'));
    const md = summaryOf("ship");
    const section = sectionOf(md);
    expect(section).toContain("the design assumes");
    expect(section).toContain("keep exports for 30 days");
    expect(section).toContain("Task 3 [src/a.ts:10]");
    expect(section).toContain("needs-decision");
    expect(md).not.toContain("## Ship Completed with Assumed Items");
  });

  const PLAN_REVIEW_MD = [
    "Question: PLAN_REVIEW",
    "From: plan",
    "",
    "**Q1 — Plan review:** Accept the plan and build from it?",
    "A) Accept — build from this plan",
    "B) Stop — pause so you can edit the plan first",
    "Recommended: A) Accept — step 5: the plan is ready to build",
    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
    "",
  ].join("\n");

  /** The ship step that lists and defers assumed items: its text and every bash line in order. */
  function assumedItemsStep(): { text: string; lines: string[] } {
    const content = fs.readFileSync(wfFile("bkit-ship.md"), "utf-8");
    const start = content.search(/^## .*Assumed Items/m);
    expect(start, "bkit-ship.md has no assumed-items step").toBeGreaterThan(-1);
    const end = content.indexOf("\n---", start);
    const text = content.slice(start, end === -1 ? undefined : end);
    const lines = [...text.matchAll(/```bash\n([\s\S]*?)```/g)].flatMap((m) =>
      m[1]!
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l !== "" && !l.startsWith("#") && !l.includes(" runtime assert ")),
    );
    return { text, lines };
  }

  /** Build pauses with one assumed accept, then a ship run in a session (a person can be asked). */
  function buildThenSessionShip(decisionMd: string, point: string) {
    startRun("build");
    write(`${LOG_REL}/build-decision-1-1.md`, decisionMd);
    runLine(`"{BKIT}" decisions counts --decision=${LOG_REL}/build-decision-1-1.md`);
    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=worker'), {
      PAUSE_POINT: point,
    });
    // Rows carry second-precision times and ship rolls up only rows older than its own start.
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1100);
    env = { ...env, BKIT_RUNTIME: "LOCAL" };
    startRun("ship");
  }

  const jsonlRows = (file: string): Record<string, unknown>[] => {
    if (!fs.existsSync(file)) return [];
    return fs
      .readFileSync(file, "utf-8")
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>);
  };
  const statusRowsOf = () => jsonlRows(path.join(repo, STATUS_REL));
  const deferralRowsOf = () => jsonlRows(path.join(repo, "docs", "deferrals.jsonl"));
  const needsDecision = () => deferralRowsOf().filter((r) => r.reason === "needs-decision");
  const assumedPauses = () =>
    statusRowsOf().filter((r) => r.type === "owner-pause" && r.reason === "assumed");

  it("session ship lists and defers an unreviewed plan without owner pause", () => {
    buildThenSessionShip(PLAN_REVIEW_MD, "build.plan");
    const step = assumedItemsStep();
    expect(step.text).not.toMatch(/owner-pause|owner-answer|decisions apply --by=owner/);
    for (const line of step.lines) runLine(line);

    expect(assumedPauses()).toEqual([]);
    expect(statusRowsOf().filter((r) => r.type === "owner-answer")).toEqual([]);
    const deferred = needsDecision();
    expect(deferred).toHaveLength(1);
    expect(JSON.stringify(deferred[0]!.references)).toContain("build-decision-1-1.md");
    expect(String(deferred[0]!.summary)).toContain("Plan review");
    // The plan is still listed by the shipped listing command afterwards.
    const listing = lineStarting(wfFile("bkit-ship.md"), '"{BKIT}" decisions pending --fid=');
    expect(listing).not.toContain("--defer");
  });

  it("non-plan assumed items defer without owner acceptance and replay with stable keys", () => {
    buildThenSessionShip(DECISION_MD, "build.challenge");
    const step = assumedItemsStep();
    expect(step.text).not.toMatch(/owner-pause|decisions apply --by=owner|--confirm|--reject/);
    for (const line of step.lines) runLine(line);
    const first = needsDecision();
    expect(first).toHaveLength(1);
    expect(String(first[0]!.key)).toMatch(/^412-export-csv-assumed-/);
    expect(JSON.stringify(first[0])).not.toMatch(/TEST EXCEPTION/i);

    // Listing again reuses the key and writes no second row.
    for (const line of step.lines) runLine(line);
    expect(needsDecision().map((r) => r.key)).toEqual(first.map((r) => r.key));
    expect(assumedPauses()).toEqual([]);
    expect(statusRowsOf().filter((r) => r.by === "owner")).toEqual([]);
  });

  it("empty pending items skip writes and deferral errors retain the failure route", () => {
    env = { ...env, BKIT_RUNTIME: "LOCAL" };
    startRun("ship");
    const step = assumedItemsStep();
    for (const line of step.lines) runLine(line);
    expect(deferralRowsOf()).toEqual([]);
    expect(assumedPauses()).toEqual([]);

    // A deferral the ledger cannot take stops the step instead of reading as success.
    expect(step.text).toMatch(/non-zero[\s\S]*Failure Path/);
    fs.mkdirSync(path.join(repo, "docs", "deferrals.jsonl"), { recursive: true });
    write(`${LOG_REL}/build-decision-1-1.md`, DECISION_MD);
    runLine(`"{BKIT}" decisions counts --decision=${LOG_REL}/build-decision-1-1.md`);
    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=worker'));
    const defer = step.lines.find((l) => l.endsWith("--defer"));
    expect(defer, "no --defer line in the assumed-items step").toBeDefined();
    const failed = sh(fillLine(defer!));
    expect(failed.status, `${failed.stdout}\n${failed.stderr}`).not.toBe(0);
  });

  it("a failed deferral keeps every item listed for the retry", () => {
    buildThenSessionShip(DECISION_MD, "build.challenge");
    const step = assumedItemsStep();
    const defer = step.lines.find((l) => l.endsWith("--defer"));
    expect(defer, "no --defer line in the assumed-items step").toBeDefined();
    const listing = `${defer!.replace(/\s+--defer$/, "")} --json`;
    const countOf = (out: string) => (JSON.parse(out) as { count: number }).count;

    // The ledger cannot take the deferral, so the first --defer fails.
    const ledger = path.join(repo, "docs", "deferrals.jsonl");
    fs.mkdirSync(ledger, { recursive: true });
    const failed = sh(fillLine(defer!));
    expect(failed.status, `${failed.stdout}\n${failed.stderr}`).not.toBe(0);
    expect(statusRowsOf().filter((r) => "deferred" in r)).toEqual([]);

    // The ledger is writable again: the retry still lists the item and defers it.
    fs.rmSync(ledger, { recursive: true, force: true });
    expect(countOf(runLine(listing))).toBe(1);
    runLine(defer!);
    expect(needsDecision()).toHaveLength(1);
    expect(String(needsDecision()[0]!.key)).toMatch(/^412-export-csv-assumed-/);
  });

  it("the local landing deferral command runs as documented", () => {
    buildThenSessionShip(DECISION_MD, "build.challenge");
    const doc = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit", "core", ".bkit", "workflows.md"),
      "utf-8",
    );
    const sentence = doc.split("\n").find((l) => l.startsWith("Local landing follows"));
    expect(sentence, "workflows.md has no local-landing line").toBeDefined();
    const span = [...sentence!.matchAll(/`([^`]+)`/g)]
      .map((m) => m[1]!)
      .find((s) => s.startsWith("bkit decisions pending --defer"));
    expect(span, "the local-landing line names no deferral command").toBeDefined();

    const command = span!
      .replace(/^bkit /, `"${bkitBin}" `)
      .replaceAll("<worktree>", repo)
      .replaceAll("<FID>", WF_FID)
      .replaceAll("<YYYYMM>", WF_MONTH);
    expect(command).not.toMatch(/<[A-Za-z]+>/);
    const res = sh(command);
    expect(res.status, `${command}\n${res.stdout}\n${res.stderr}`).toBe(0);
    const deferred = needsDecision();
    expect(deferred).toHaveLength(1);
    expect(String(deferred[0]!.key)).toMatch(/^412-export-csv-assumed-/);
  });

  it("CLI decision provenance survives persistence and resume", () => {
    const rel = (name: string) => `${LOG_REL}/${name}`;
    const statusRows = () =>
      fs
        .readFileSync(path.join(repo, STATUS_REL), "utf-8")
        .split("\n")
        .filter(Boolean)
        .map((l) => JSON.parse(l) as Record<string, unknown>);
    const answers = () => statusRows().filter((r) => r.type === "decision-answer");
    const appendRows = (rows: Array<Record<string, unknown>>) =>
      fs.appendFileSync(
        path.join(repo, STATUS_REL),
        rows.map((r) => `${JSON.stringify(r)}\n`).join(""),
      );
    const decisionOf = (steps: string[]) =>
      [
        "Question: CHALLENGE",
        "From: verify",
        "Group: 1",
        "Verify attempt: 1",
        "",
        ...steps.flatMap((rec, i) => [
          `**Q${i + 1} — Task ${i + 3} [src/${"ab"[i]}.ts:10]:** MEDIUM: the retry has no cap. Accept it?`,
          "A) Accept — the item is recorded as accepted",
          "B) Fix now — a fix task is added to the plan",
          rec,
          "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
          "",
        ]),
        'Reply with a letter per question, or "yes" to take every recommendation.',
        "",
      ].join("\n");

    // New artifacts: a step on every recommendation, registered, applied and recorded by the real CLI.
    startRun("design");
    startRun("build");
    write(
      rel("build-decision-1-1.md"),
      decisionOf([
        "Recommended: A) Accept — step 3: the caller already caps it",
        "Recommended: B) Fix now — step 4 (goal: Fewer tokens): a fix removes a later reread",
      ]),
    );
    runLine(`"{BKIT}" decisions counts --decision=${rel("build-decision-1-1.md")}`);
    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=worker'));
    write(
      rel("design-grill-1.md"),
      [
        "# Grill",
        "",
        "### Assumed, not confirmed",
        "- Q2 Retention: keep exports for 30 days — step 5: the shorter window costs less to keep",
        "- Q3 Format: CSV — step 4 (goal: Fewer tokens): fewer lines to read",
        "",
      ].join("\n"),
    );
    runLine(lineStarting(wfFile("bkit-design.md"), '"{BKIT}" decisions record --file='));
    const fresh = answers();
    expect(fresh.find((r) => r.q === 1)).toMatchObject({ step: 3 });
    expect(fresh.find((r) => r.q === 2)).toMatchObject({ step: 4, goal: "Fewer tokens" });
    expect(fresh.find((r) => r.question === "Q2 Retention")).toMatchObject({
      step: 5,
      reason: "the shorter window costs less to keep",
    });
    expect(fresh.find((r) => r.question === "Q3 Format")).toMatchObject({
      step: 4,
      goal: "Fewer tokens",
      reason: "fewer lines to read",
    });

    // A new pause with no deciding step is refused before any counts row is written.
    write(
      rel("build-decision-1-2.md"),
      decisionOf(["Recommended: A) Accept — the caller already caps it"]),
    );
    const before = fs.readFileSync(path.join(repo, STATUS_REL), "utf-8");
    const refused = sh(
      fillLine(`"{BKIT}" decisions counts --decision=${rel("build-decision-1-2.md")}`),
    );
    expect(refused.status).not.toBe(0);
    expect(`${refused.stdout}${refused.stderr}`).toMatch(/step/i);
    expect(fs.readFileSync(path.join(repo, STATUS_REL), "utf-8")).toBe(before);

    // Pre-change pauses: a row-layout file with an unversioned counts row and an Accept answer,
    // and a header-layout file whose Decision line holds its answer.
    const rowFile = rel("build-decision-2-1.md");
    write(rowFile, decisionOf(["Recommended: A) Accept — the caller already caps it"]));
    const headerFile = rel("build-decision-3-1.md");
    write(
      headerFile,
      [
        "Status: ASSUMED",
        "Question: CHALLENGE",
        "From: verify",
        "",
        "**Q1 — Task 9 [src/h.ts:1]:** MEDIUM: the retry has no cap. Accept it?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — the header layout predates steps",
        "Default if unanswered: the run waits for you",
        "Decision: A) Accept (assumed) — the header layout predates steps (headless, GITHUB_ACTION, 2026-11-30)",
        "",
      ].join("\n"),
    );
    appendRows([
      { type: "decision-counts", workflow: "build", at: "2026-11-30T01:00:00Z", file: rowFile },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-11-30T01:01:00Z",
        file: rowFile,
        q: 1,
        answer:
          "Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-11-30)",
        by: "worker",
        assumed: true,
        runtime: "GITHUB_ACTION",
        point: "build.challenge",
        why: "headless",
        question: "Task 3 [src/a.ts:10]",
        chose: "A) Accept",
        reason: "the caller already caps it",
      },
    ]);
    const historical = [rowFile, headerFile].map((f) =>
      fs.readFileSync(path.join(repo, f), "utf-8"),
    );

    // Summaries regenerate (twice, as on a resume) and keep every answer, new and old.
    for (const workflow of ["design", "build"]) {
      runLine(lineStarting(wfFile(`bkit-${workflow}.md`), '"{BKIT}" workflows summary'));
      runLine(lineStarting(wfFile(`bkit-${workflow}.md`), '"{BKIT}" workflows summary'));
    }
    const build = sectionOf(summaryOf("build"));
    expect(build).toMatch(/step 3\b/);
    expect(build).toMatch(/step 4\b/);
    expect(build).toContain("Fewer tokens");
    expect(build).toContain("Task 3 [src/a.ts:10]");
    const design = sectionOf(summaryOf("design"));
    expect(design).toContain("the shorter window costs less to keep");
    expect(design).toContain("fewer lines to read");
    expect(design).toMatch(/step 5\b/);

    // The historical files still read: answers, pending state and bytes.
    for (const f of [rowFile, headerFile]) {
      const res = sh(fillLine(`"{BKIT}" decisions answers --file=${f} --json`));
      expect(res.status, res.stderr).toBe(0);
      expect(res.stdout).toContain("Accept");
    }
    const pending = sh(
      fillLine(`"{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --json`),
    );
    expect(pending.status, pending.stderr).toBe(0);
    expect(pending.stdout).toContain("Task 9 [src/h.ts:1]");
    expect([rowFile, headerFile].map((f) => fs.readFileSync(path.join(repo, f), "utf-8"))).toEqual(
      historical,
    );
  });

  it("an agent decision row is attributed by the built CLI and listed in its own run summary", () => {
    startRun("build");
    const invocation = (
      JSON.parse(
        runLine(
          `"{BKIT}" status invocation --workflow=build --step=build-plan-tests --file={STATUS} --agent=bkit-plan-generate --observed-model=m --host=claude --configured-model=sonnet --json`,
        ),
      ) as { invocation: string }
    ).invocation;
    const rows = path.join(tmpDir, "agent-rows.json");
    fs.writeFileSync(
      rows,
      JSON.stringify([
        { kind: "decision", key: "csv-over-json", summary: "csv-over-json was chosen" },
      ]),
    );
    runLine(
      `"{BKIT}" ledgers append --ledger=decisions --rows=${rows} --invocation=${invocation} --step=4 --goal="Fewer tokens"`,
    );
    const ledger = fs
      .readFileSync(path.join(repo, "docs", "decisions.jsonl"), "utf-8")
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as { key: string; decided?: Record<string, unknown> });
    expect(ledger.find((r) => r.key === "csv-over-json")?.decided).toEqual({
      by: "agent",
      step: 4,
      goal: "Fewer tokens",
    });

    const queried = runLine(`"{BKIT}" ledgers query --ledger=decisions --key=csv-over-json`);
    expect(queried).toContain("csv-over-json");
    expect(queried).toMatch(/decided:\s*\n\s*by: agent\s*\n\s*step: 4\s*\n\s*goal: Fewer tokens/);

    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" workflows summary'));
    const section = sectionOf(summaryOf("build"));
    expect(section).toMatch(/csv-over-json[^\n]*step 4\b/);
    expect(section).toContain("Fewer tokens");
  });

  it("a status file written before the change still produces a summary", () => {
    write(
      STATUS_REL,
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`,
    );
    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" workflows summary'));
    const md = summaryOf("build");
    expect(md).toContain(SECTION);
    expect(sectionOf(md)).toContain("Built from a plan you haven't reviewed");
  });
});

/**
 * The shipped ledger searches, run through the built CLI in a scratch checkout: the pending-items
 * line of `bkit-ship.md` Step 6 and the Step 4 block of `bkit-plan.md`.
 */
describe("shipped ledger search lines (built CLI)", () => {
  const PLAN_MD = path.join(REPO_ROOT, ".bkit", "core", "workflows", "bkit-plan.md");
  const LOGDIR = `docs/plans/202612/logs/${FID}`;

  const ledgerRow = (kind: string, key: string, ts: number, fields: Record<string, unknown> = {}) =>
    JSON.stringify({
      schema: 3,
      ts,
      kind,
      key,
      repo: "o/r",
      bkit: { version: "6.0.0" },
      by: { workflow: "build", step: "manual" },
      summary: `Summary of ${key}.`,
      ...fields,
    });

  const put = (rel: string, lines: string[]) => {
    const file = path.join(worktree, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, `${lines.join("\n")}\n`);
  };

  /** Run `script` in the checkout with the placeholders filled. */
  function runShipped(script: string) {
    expect(fs.existsSync(BKIT_BIN), "dist/cli.js missing — run the build").toBe(true);
    expect(spawnSync("git", ["init", "-q", worktree]).status).toBe(0);
    const filled = script
      .replaceAll("{BKIT}", realBkit())
      .replaceAll("{WORKTREE_PATH}", worktree)
      .replaceAll("{OUTBOX}", path.join(tmpDir, "outbox"))
      .replaceAll("{QUERY}", "zebra walrus")
      .replaceAll("{YYYYMM}", "202612")
      .replaceAll("{FID}", FID);
    const res = spawnSync("bash", ["-c", filled], { cwd: worktree, encoding: "utf-8" });
    expect(res.status, res.stderr).toBe(0);
  }

  it("the shipped pending-items line writes each deferral of the feature once, as its current row", () => {
    const deferral = (key: string, ts: number, fields: Record<string, unknown>) =>
      ledgerRow("deferral", key, ts, fields);
    const current = deferral("twice-written", 1003, { references: [FID], status: "TRIAGED" });
    const single = deferral("once-written", 1002, { references: [FID], status: "OPEN" });
    put("docs/deferrals.jsonl", [
      deferral("twice-written", 1001, { references: [FID], status: "OPEN" }),
      single,
      current,
      deferral("another-feature", 1004, { references: ["999-other"], status: "OPEN" }),
    ]);

    runShipped(extractStepLine(/^## .*Step 6 —/m, 'cd "{WORKTREE_PATH}" && "{BKIT}" context '));

    const written = fs
      .readFileSync(path.join(tmpDir, "outbox", "ship-pending-items.md"), "utf-8")
      .split("\n")
      .filter(Boolean);
    expect(written.sort()).toEqual([current, single].sort());
  });

  it("the shipped plan Step 4 searches write the four related files with only matching rows", () => {
    const hit = { summary: "zebra walrus" };
    put("docs/deferrals.jsonl", [
      ledgerRow("deferral", "deferral-word-hit", 1001, hit),
      ledgerRow("deferral", "deferral-names-issue", 1002, { references: ["#412"] }),
      ledgerRow("deferral", "deferral-miss", 1003),
    ]);
    put("docs/failures.jsonl", [
      ledgerRow("failure", "failure-word-hit", 1001, hit),
      ledgerRow("failure", "failure-miss", 1002),
    ]);
    put("docs/knowledge.jsonl", [
      ledgerRow("knowledge", "lesson-word-hit", 1001, hit),
      ledgerRow("knowledge", "lesson-names-changed-file", 1002, { references: ["src/export.ts"] }),
      ledgerRow("knowledge", "lesson-retired", 1003, hit),
      ledgerRow("knowledge", "lesson-miss", 1004),
      ledgerRow("knowledge", "lesson-retired", 1005, { status: "SUPERSEDED" }),
    ]);
    put("docs/decisions.jsonl", [
      ledgerRow("decision", "decision-word-hit", 1001, hit),
      ledgerRow("decision", "decision-retired", 1002, hit),
      ledgerRow("decision", "decision-miss", 1003),
      ledgerRow("decision", "decision-retired", 1004, { status: "SUPERSEDED" }),
    ]);
    put(`${LOGDIR}/plan-v1-draft.md`, [
      "# Plan",
      "",
      "<!-- bkit:group 1 start -->",
      "### TASK GROUP 1: Export",
      "",
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** Export the rows",
      "  - **UPDATE:** `src/export.ts`: the export",
      "<!-- bkit:task 1 end -->",
      "",
      "<!-- bkit:group 1 end -->",
    ]);

    const content = fs.readFileSync(PLAN_MD, "utf-8");
    const step4 = content.slice(content.search(/^## .*Step 4 —/m));
    const block = [...step4.slice(0, step4.indexOf("\n### ")).matchAll(/```bash\n([\s\S]*?)```/g)]
      .map((m) => m[1]!)
      .find((b) => b.includes("context ledger-scan"));
    expect(block, "Step 4 ledger search block not found").toBeDefined();
    runShipped(block!);

    const expected = {
      "related-knowledge.md": ["lesson-word-hit", "lesson-names-changed-file"],
      "related-decisions.md": ["decision-word-hit"],
      "related-deferrals.md": ["deferral-word-hit", "deferral-names-issue"],
      "related-failures.md": ["failure-word-hit"],
    };
    for (const [name, keys] of Object.entries(expected)) {
      const file = path.join(worktree, LOGDIR, name);
      expect(fs.existsSync(file), `Step 4 writes ${name}`).toBe(true);
      const text = fs.readFileSync(file, "utf-8");
      for (const key of keys) expect(text, name).toContain(key);
      expect(text, name).not.toMatch(/(?:deferral|failure|lesson|decision)-(?:miss|retired)/);
    }
  });
});
