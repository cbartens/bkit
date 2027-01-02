import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterAll, afterEach, describe, expect, it } from "vitest";
import { useGateRunner } from "../../../../../vitest.gate-fixture";

import { runCommand } from "../lib";
import { COMMANDS } from "../registry";
import {
  checkNamespace,
  ciDispatchGate,
  mirrorPushRun,
  parseCiReference,
  pollOnce,
  repoScopedGh,
  runsCommand,
  scanBody,
  waitLoop,
  type GateResult,
  type Gh,
} from "./runs";
import type { GhResult } from "../lib";
import { issueRef } from "./tracker";
import { validate } from "../../ledgers/telemetry";
import {
  appendLedgerRows,
  appendRecordCommit,
  newRecord,
  readRecord,
  writeRecord,
} from "./ledgers";
import { localLimit } from "../../../../../vitest.timeout-budget";

const REPO_ROOT = path.resolve(__dirname, "../../../../..");
const FIXTURES = path.join(REPO_ROOT, "tests", "fixtures", "gh");
const FIXTURE_GH = path.join(FIXTURES, "bin", "gh");

useGateRunner();

const dirs: string[] = [];
const restoreEnv: Array<() => void> = [];
describe("Markdown CI references", () => {
  it.each([
    ["actions/runs/123", { kind: "run", repo: "example/repo", id: "123" }],
    ["actions/runs/123/attempts/2", { kind: "run", repo: "example/repo", id: "123", attempt: 2 }],
    ["pull/456", { kind: "pr", repo: "example/repo", id: "456" }],
  ])("preserves the identity of %s", (suffix, expected) => {
    const url = `https://github.com/example/repo/${suffix}`;
    for (const input of [url, `[run](${url})`, `[${url}](${url})`, `<${url}>`]) {
      expect(parseCiReference(input)).toEqual(expected);
    }
  });

  it("still rejects distinct run references in Markdown", () => {
    const first = "https://github.com/example/repo/actions/runs/123";
    const second = "https://github.com/example/repo/actions/runs/124";
    expect(() => parseCiReference(`[${first}](${first}) [${second}](${second})`)).toThrow(
      "multiple run references were supplied",
    );
  });

  it("still rejects malformed IDs and attempts inside links", () => {
    for (const suffix of ["abc", "123/attempts/nope"]) {
      const url = `https://github.com/example/repo/actions/runs/${suffix}`;
      expect(() => parseCiReference(`[${url}](${url})`)).toThrow(/invalid run/);
    }
  });
});

afterEach(() => {
  for (const r of restoreEnv.splice(0).reverse()) r();
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

/** Set env vars for this test only (undefined unsets). */
function env(vars: Record<string, string | undefined>) {
  for (const [k, v] of Object.entries(vars)) {
    const prior = process.env[k];
    restoreEnv.push(() => {
      if (prior === undefined) delete process.env[k];
      else process.env[k] = prior;
    });
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
}

const tmp = (prefix = "bkit-runs-") => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
  dirs.push(d);
  return d;
};

const gitIn = (cwd: string, ...args: string[]) =>
  spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
    cwd,
    encoding: "utf-8",
  }).stdout.trim();

/**
 * `git init` in `dir` with git's automatic maintenance off (docs/testing.md § Fixture git
 * repositories). Otherwise each commit, fetch or push leaves a detached `git maintenance run
 * --auto` holding `objects/maintenance.lock` after git returns, and a `repoTemplates` copy
 * taken then throws ENOENT when the lock goes mid-copy.
 */
function gitInit(dir: string, ...flags: string[]): void {
  fs.mkdirSync(dir, { recursive: true });
  gitIn(dir, "init", "-q", ...flags);
  gitIn(dir, "config", "maintenance.auto", "false");
}

/**
 * Link `link` to the stable fixture dispatcher and select the shell `body` for it
 * (docs/testing.md § Executable fixtures). A newly created executable pays a cold first
 * start that grows to seconds on a loaded machine; the dispatcher is already warm.
 */
function dispatchTo(link: string, body: string): void {
  const script = `${link}.body.sh`;
  fs.writeFileSync(script, body);
  fs.symlinkSync(FIXTURE_GH, link);
  env({ BKIT_FAKE_TOOL_SCRIPT: script });
}

/** A `gh` first on PATH that runs the node program `source` (argv as for `node gh.js`). */
function nodeGhBin(bin: string, source: string): void {
  fs.mkdirSync(bin, { recursive: true });
  const program = path.join(bin, "gh.js");
  fs.writeFileSync(program, source);
  dispatchTo(path.join(bin, "gh"), `exec "${process.execPath}" "${program}" "$@"\n`);
  env({ PATH: `${bin}${path.delimiter}${process.env.PATH ?? ""}` });
}

/** Template trees `repoTemplates` built; removed once the file's tests are done. */
const templateDirs: string[] = [];
afterAll(() => {
  for (const d of templateDirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

/**
 * Fixture repositories built once per file for each distinct `options`, then copied: building
 * one per test spends up to a dozen git processes each time. The returned function hands a
 * test a fresh copy (`root`) plus the facts `build` returned (commit shas). A copied
 * checkout's `.git/config` names a local remote by the template's path, so that path is
 * rewritten to the copy's.
 */
function repoTemplates<T extends object, O = void>(
  build: (root: string, options: O) => T,
  prefix = "bkit-runs-",
): (options: O) => T & { root: string } {
  const built = new Map<string, { root: string; facts: T }>();
  return (options) => {
    const key = JSON.stringify(options) ?? "";
    let template = built.get(key);
    if (template === undefined) {
      const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-runs-template-")));
      templateDirs.push(root);
      template = { root, facts: build(root, options) };
      built.set(key, template);
    }
    const copy = tmp(prefix);
    fs.cpSync(template.root, copy, { recursive: true });
    const checkouts = [copy, ...fs.readdirSync(copy).map((name) => path.join(copy, name))];
    const from = template.root;
    for (const config of checkouts.map((dir) => path.join(dir, ".git", "config"))) {
      if (fs.existsSync(config))
        fs.writeFileSync(config, fs.readFileSync(config, "utf-8").replaceAll(from, copy));
    }
    return { ...template.facts, root: copy };
  };
}

async function cli(cwd: string, argv: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(["runs", ...argv, "--json"], [runsCommand], {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return {
    code,
    json: out.length ? JSON.parse(out.join("")) : undefined,
    out: out.join(""),
    err: err.join(""),
  };
}

// ---------------------------------------------------------------------------
// The fixture gh stub (tests/shell/bkit-gh-stub.bats) — the gate tests rest on it
// ---------------------------------------------------------------------------

function verificationProvenanceFixture() {
  const f = locateFixture();
  const candidate = (
    id: number,
    conclusion: string,
    extra: Record<string, unknown> = {},
  ): Record<string, unknown> => ({
    id,
    run_attempt: 1,
    workflow_id: 777,
    path: ".github/workflows/special-ci.yml",
    head_sha: f.head,
    head_branch: "fix/ci",
    repository: { full_name: "example/example" },
    head_repository: { full_name: "example/example" },
    event: "push",
    status: "completed",
    conclusion,
    created_at: `2026-11-01T00:00:${String(id - 300).padStart(2, "0")}Z`,
    updated_at: `2026-11-01T00:00:${String(id - 300).padStart(2, "0")}Z`,
    html_url: `https://github.com/example/example/actions/runs/${id}`,
    ...extra,
  });
  const state = {
    selected: [
      candidate(301, "failure"),
      candidate(302, "success", {
        event: "pull_request",
        head_repository: { full_name: "a-fork/example" },
      }),
    ],
  };
  const dataFile = path.join(f.cwd, "provenance.json");
  const callsFile = path.join(f.cwd, "provenance-calls.jsonl");
  const bin = path.join(f.cwd, "provenance-bin");
  fs.mkdirSync(bin);
  fs.writeFileSync(callsFile, "");
  nodeGhBin(
    bin,
    `const fs=require("node:fs"), args=process.argv.slice(2);
fs.appendFileSync(${JSON.stringify(callsFile)},JSON.stringify(args)+"\\n");
const data=JSON.parse(fs.readFileSync(${JSON.stringify(dataFile)},"utf8"));
const endpoint=args.find(value=>value.startsWith("/repos/")) || "";
const emit=value=>process.stdout.write(JSON.stringify(value));
if(args[0]!=="api" || !endpoint.startsWith("/repos/example/example/")) process.exit(3);
if(endpoint.includes("/201/jobs")) {
  emit({total_count:1,jobs:[{id:1,name:"bkit-tests-check",status:"completed",conclusion:"success"}]});
} else if(endpoint.includes("/workflows/777/")) {
  if(!endpoint.includes("head_sha=${f.head}")) process.exit(3);
  emit({total_count:data.selected.length,workflow_runs:data.selected});
} else if(endpoint.includes("/workflows/consumer-ci.yml/")) {
  emit({total_count:1,workflow_runs:[{id:201,workflow_id:456,head_sha:${JSON.stringify(f.head)},head_branch:"fix/ci",event:"push",status:"completed",conclusion:"success",repository:{full_name:"example/example"},head_repository:{full_name:"example/example"}}]});
} else {process.stderr.write("unexpected provenance fixture endpoint "+endpoint);process.exit(3)}
`,
  );
  fs.writeFileSync(
    f.selection,
    JSON.stringify({
      mode: "ci",
      provider: "github",
      repo: "example/example",
      runId: "123",
      runAttempt: 2,
      runUrl: "https://github.com/example/example/actions/runs/123/attempts/2",
      workflowId: "777",
      workflowPath: ".github/workflows/special-ci.yml",
      headBranch: "fix/ci",
      headSha: f.ancestor,
      conclusion: "failure",
      redTiers: ["integration"],
      via: "prompt-run",
    }),
  );
  const gate = async (...flags: string[]) => {
    fs.writeFileSync(dataFile, JSON.stringify(state));
    return cli(f.cwd, [
      "gate",
      "--repo=example/example",
      `--head=${f.head}`,
      "--branch=fix/ci",
      `--ci-selection-file=${f.selection}`,
      ...flags,
    ]);
  };
  return { state, candidate, gate };
}

it("rejects fork verification runs that shadow a red selected workflow at the same head", async () => {
  const f = verificationProvenanceFixture();
  const implicit = await f.gate();
  expect.soft(implicit.code).not.toBe(0);
  expect.soft(implicit.json).toMatchObject({ passed: false, verifyingRunId: 301 });
  const pushed = await f.gate("--event=push");
  expect.soft(pushed.code).not.toBe(0);
  expect.soft(pushed.json).toMatchObject({ passed: false, verifyingRunId: 301 });
  f.state.selected[1] = f.candidate(302, "success", { head_repository: undefined });
  const absent = await f.gate();
  expect.soft(absent.code).not.toBe(0);
  expect.soft(absent.json).toMatchObject({ passed: false, verifyingRunId: 301 });
  f.state.selected[1] = f.candidate(302, "success", {
    repository: { full_name: "a-fork/example" },
  });
  const wrongRepository = await f.gate();
  expect.soft(wrongRepository.code).not.toBe(0);
  expect.soft(wrongRepository.json).toMatchObject({ passed: false, verifyingRunId: 301 });
});

it("preserves the requested event for selected-workflow verification", async () => {
  const f = verificationProvenanceFixture();
  f.state.selected[1] = f.candidate(302, "success", { event: "pull_request" });
  const pushed = await f.gate("--event=push");
  expect.soft(pushed.code).not.toBe(0);
  expect.soft(pushed.json).toMatchObject({ passed: false, verifyingRunId: 301 });
  f.state.selected.push(f.candidate(303, "success"));
  const green = await f.gate("--event=push");
  expect(green.code).toBe(0);
  expect(green.json).toMatchObject({ passed: true, originalRunId: "123", verifyingRunId: 303 });
});

it("requires selected other-workflow success at the exact pushed head", async () => {
  const f = locateFixture();
  const state = { selected: "success", configured: "success", sha: f.head, absent: false };
  const stateFile = path.join(f.cwd, "gate-state.json");
  const callsFile = path.join(f.cwd, "gate-calls.jsonl");
  const bin = path.join(f.cwd, "gate-bin");
  fs.mkdirSync(bin);
  fs.writeFileSync(callsFile, "");
  nodeGhBin(
    bin,
    `const fs = require("node:fs");
const args = process.argv.slice(2);
fs.appendFileSync(${JSON.stringify(callsFile)}, JSON.stringify(args) + "\\n");
const state = JSON.parse(fs.readFileSync(${JSON.stringify(stateFile)}, "utf8"));
const endpoint = args.find(value => value.startsWith("/repos/")) || "";
const selected = endpoint.includes("workflows/777/") || endpoint.includes("workflows/special-ci.yml/");
const conclusion = selected ? state.selected : state.configured;
const emit = value => process.stdout.write(JSON.stringify(value));
if (endpoint.includes("/jobs")) {
  emit({total_count: 1, jobs: [{id: 1, name: "bkit-tests-check", status: "completed", conclusion: endpoint.includes("301") ? state.selected : state.configured}]});
} else if (endpoint.includes("/actions/workflows/")) {
  const sha = selected ? state.sha : ${JSON.stringify(f.head)};
  const runs = selected && state.absent ? [] : [{id: selected ? 301 : 201, run_attempt: 1, workflow_id: selected ? 777 : 456, head_sha: sha, head_branch: "fix/ci", repository: {full_name: "example/example"}, head_repository: {full_name: "example/example"}, event: "push", status: "completed", conclusion, html_url: "https://github.com/example/example/actions/runs/" + (selected ? 301 : 201)}];
  emit({total_count: runs.length, workflow_runs: runs});
} else { process.stderr.write("unhandled gate fixture " + endpoint); process.exit(1); }
`,
  );
  fs.writeFileSync(
    f.selection,
    JSON.stringify({
      mode: "ci",
      provider: "github",
      repo: "example/example",
      runId: "123",
      runAttempt: 2,
      runUrl: "https://github.com/example/example/actions/runs/123/attempts/2",
      workflowId: "777",
      workflowPath: ".github/workflows/special-ci.yml",
      headBranch: "fix/ci",
      headSha: f.ancestor,
      conclusion: "failure",
      redTiers: ["integration"],
      via: "prompt-run",
    }),
  );
  const gate = async () => {
    fs.writeFileSync(stateFile, JSON.stringify(state));
    return cli(f.cwd, [
      "gate",
      "--repo=example/example",
      `--head=${f.head}`,
      "--branch=fix/ci",
      `--ci-selection-file=${f.selection}`,
    ]);
  };
  expect((await gate()).code).toBe(0);
  const calls: string[][] = fs
    .readFileSync(callsFile, "utf8")
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
  expect(calls.flat().join("\n")).toContain(`head_sha=${f.head}`);
  expect(calls.flat().join("\n")).toMatch(/workflows\/(?:777|special-ci.yml)/);
  expect(calls.flat().join("\n")).toContain("consumer-ci.yml");
  for (const conclusion of ["failure", "cancelled", "skipped"]) {
    state.selected = conclusion;
    expect((await gate()).code).not.toBe(0);
  }
  state.selected = "success";
  state.absent = true;
  expect((await gate()).code).not.toBe(0);
  state.absent = false;
  state.sha = f.ancestor;
  expect((await gate()).code).not.toBe(0);
  state.sha = f.head;
  state.configured = "failure";
  expect((await gate()).code).not.toBe(0);
});

const stub = (args: string[], vars: Record<string, string> = {}) => {
  const res = spawnSync(FIXTURE_GH, args, { encoding: "utf-8", env: { ...process.env, ...vars } });
  return { status: res.status, stdout: res.stdout, output: res.stdout + res.stderr };
};
const RUNS_URL = (sha: string) =>
  `/repos/example/example/actions/workflows/bkit-ci.yml/runs?head_sha=${sha}`;

type LocateRun = {
  id: number;
  run_attempt: number;
  workflow_id: number;
  path: string;
  head_branch: string;
  head_sha: string;
  head_repository: { full_name: string };
  repository: { full_name: string };
  status: string;
  conclusion: string;
  html_url: string;
  created_at: string;
  updated_at: string;
};
type LocateData = {
  runs: LocateRun[];
  jobs: Array<{ id: number; name: string; status: string; conclusion: string }>;
  pr: { head: { ref: string; sha: string; repo: { full_name: string } } };
  error?: boolean;
  malformed?: boolean;
  failPage?: boolean;
  lookupCount?: number;
};

/** fix/ci: an ancestor commit, then the head; origin names example/example on GitHub. */
const locateRepo = repoTemplates((repo) => {
  gitInit(repo, "-b", "fix/ci");
  gitIn(repo, "commit", "-q", "--allow-empty", "-m", "before");
  const ancestor = gitIn(repo, "rev-parse", "HEAD");
  gitIn(repo, "commit", "-q", "--allow-empty", "-m", "current");
  gitIn(repo, "remote", "add", "origin", "https://github.com/example/example.git");
  return { ancestor, head: gitIn(repo, "rev-parse", "HEAD") };
}, "bkit-locate-");

/** Unit boundary: real temporary git repository and a fixture-only GitHub executable. */
function locateFixture() {
  const { root: cwd, ancestor, head } = locateRepo();
  fs.mkdirSync(path.join(cwd, ".github/workflows"), { recursive: true });
  fs.writeFileSync(path.join(cwd, ".github/workflows/consumer-ci.yml"), "name: CI\n");
  fs.writeFileSync(
    path.join(cwd, "package.json"),
    JSON.stringify({
      bkit: { testing: { ciWorkflow: "consumer-ci.yml" } },
    }),
  );
  const prompt = path.join(cwd, "prompt.md");
  const issue = path.join(cwd, "issue.md");
  const file = path.join(cwd, "status.jsonl");
  const selection = path.join(cwd, "selection.json");
  fs.writeFileSync(prompt, "bkit-debug #1\n");
  fs.writeFileSync(issue, "No run supplied.\n");
  fs.writeFileSync(
    file,
    JSON.stringify({ type: "workflow-started", workflow: "debug", at: "2026-11-01T00:00:00Z" }) +
      "\n",
  );
  const run: LocateRun = {
    id: 101,
    run_attempt: 2,
    workflow_id: 456,
    path: ".github/workflows/consumer-ci.yml",
    head_branch: "fix/ci",
    head_sha: head,
    head_repository: { full_name: "example/example" },
    repository: { full_name: "example/example" },
    status: "completed",
    conclusion: "failure",
    html_url: "https://github.com/example/example/actions/runs/101",
    created_at: "2026-11-01T00:00:00Z",
    updated_at: "2026-11-01T00:01:00Z",
  };
  const data: LocateData = {
    runs: [run],
    jobs: [
      { id: 1, name: "bkit-tests-integration", status: "completed", conclusion: "failure" },
      { id: 2, name: "bkit-tests-check", status: "completed", conclusion: "failure" },
    ],
    pr: { head: { ref: "fix/ci", sha: head, repo: { full_name: "example/example" } } },
  };
  const bin = path.join(cwd, "bin");
  fs.mkdirSync(bin);
  const dataFile = path.join(bin, "data.json");
  const callsFile = path.join(bin, "calls.jsonl");
  fs.writeFileSync(callsFile, "");
  nodeGhBin(
    bin,
    `const fs = require("node:fs");
const path = require("node:path");
const dir = __dirname;
const args = process.argv.slice(2);
fs.appendFileSync(path.join(dir, "calls.jsonl"), JSON.stringify(args) + "\\n");
const data = JSON.parse(fs.readFileSync(path.join(dir, "data.json"), "utf8"));
if (data.error) { process.stderr.write("HTTP 403 unavailable fixture\\n"); process.exit(4); }
if (data.malformed) { process.stdout.write("{"); process.exit(0); }
const emit = value => process.stdout.write(JSON.stringify(value));
const endpoint = args.find(value => value.startsWith("/repos/")) || "";
if (args[0] === "api" && /\\/pulls\\/\\d+/.test(endpoint)) { emit(data.pr); process.exit(0); }
if (args[0] === "pr" && args[1] === "view") {
  emit({headRefName: data.pr.head.ref, headRefOid: data.pr.head.sha,
    headRepository: {name: "example", nameWithOwner: data.pr.head.repo.full_name},
    headRepositoryOwner: {login: data.pr.head.repo.full_name.split("/")[0]}});
  process.exit(0);
}
if (args[0] !== "api") { process.stderr.write("unhandled fixture call"); process.exit(1); }
if (/\\/jobs(?:\\?|$)/.test(endpoint)) {
  const match = endpoint.match(/\\/attempts\\/(\\d+)/);
  if (!match || Number(match[1]) !== 2) { process.stderr.write("attempt must be pinned"); process.exit(1); }
  const page = Number(new URL("https://fixture.invalid" + endpoint).searchParams.get("page") ||
    (args.find(value => /^page=/.test(value)) || "page=1").split("=")[1]);
  if (data.failPage && (page > 1 || args.includes("--paginate"))) { process.stderr.write("page unavailable"); process.exit(1); }
  const pages = [];
  for (let offset = 0; offset < data.jobs.length; offset += 100) pages.push({total_count: data.jobs.length, jobs: data.jobs.slice(offset, offset + 100)});
  if (!pages.length) pages.push({total_count: 0, jobs: []});
  if (args.includes("--paginate")) {
    if (args.includes("--slurp")) emit(pages);
    else process.stdout.write(pages.map(value => JSON.stringify(value)).join("\\n"));
  } else emit(pages[page - 1] || {total_count: data.jobs.length, jobs: []});
  process.exit(0);
}
if (/\\/actions\\/workflows\\/[^/]+\\/runs/.test(endpoint)) {
  const query = new URL("https://fixture.invalid" + endpoint).searchParams;
  const runs = data.runs.filter(run => (!query.get("head_sha") || run.head_sha === query.get("head_sha")) &&
    (!query.get("branch") || run.head_branch === query.get("branch")) &&
    (endpoint.includes("consumer-ci.yml") || endpoint.includes("456")) &&
    (run.workflow_id === 456 || run.path === ".github/workflows/consumer-ci.yml"));
  emit({total_count: data.lookupCount ?? runs.length, workflow_runs: runs}); process.exit(0);
}
if (/\\/actions\\/runs\\/\\d+/.test(endpoint)) {
  const id = Number(endpoint.match(/\\/runs\\/(\\d+)/)[1]);
  const run = data.runs.find(value => value.id === id);
  if (!run) process.exit(1);
  const attempt = endpoint.match(/\\/attempts\\/(\\d+)(?:\\?|$)/);
  emit(attempt ? {...run, run_attempt: Number(attempt[1])} : run); process.exit(0);
}
if (/\\/actions\\/runs/.test(endpoint)) {
  emit({total_count: data.runs.length, workflow_runs: data.runs}); process.exit(0);
}
process.stderr.write("unhandled fixture endpoint " + endpoint); process.exit(1);
`,
  );
  const save = () => fs.writeFileSync(dataFile, JSON.stringify(data));
  save();
  return {
    cwd,
    prompt,
    issue,
    file,
    selection,
    head,
    ancestor,
    data,
    save,
    locate: (...extra: string[]) => {
      save();
      return cli(cwd, [
        "locate",
        `--prompt-file=${prompt}`,
        `--issue-text-file=${issue}`,
        "--branch=fix/ci",
        "--repo=example/example",
        `--file=${file}`,
        `--selection-out=${selection}`,
        ...extra,
      ]);
    },
    calls: () =>
      fs
        .readFileSync(callsFile, "utf-8")
        .trim()
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line) as string[]),
    selected: () => JSON.parse(fs.readFileSync(selection, "utf-8")),
    saved: (runId = "101") => {
      const ciSelection = {
        mode: "ci",
        provider: "github",
        repo: "example/example",
        runId,
        runAttempt: 2,
        runUrl: `https://github.com/example/example/actions/runs/${runId}/attempts/2`,
        workflowId: "456",
        workflowPath: ".github/workflows/consumer-ci.yml",
        headBranch: "fix/ci",
        headSha: head,
        conclusion: "failure",
        redTiers: ["integration"],
        via: "prompt-run",
      };
      fs.appendFileSync(
        file,
        JSON.stringify({
          type: "workflow-meta",
          workflow: "debug",
          at: "2026-11-01T00:00:01Z",
          ciSelection,
          ciGeneration: 1,
        }) + "\n",
      );
    },
  };
}

describe("bkit runs locate", () => {
  it("locates CI evidence using prompt saved issue and local precedence", async () => {
    const f = locateFixture();
    f.data.runs.push({ ...f.data.runs[0]!, id: 102 });
    fs.writeFileSync(f.issue, "https://github.com/example/example/actions/runs/102\n");
    f.saved("102");
    fs.writeFileSync(
      f.prompt,
      "bkit-debug https://github.com/example/example/actions/runs/101 https://github.com/example/example/pull/7\n",
    );
    const before = fs.readFileSync(f.file, "utf-8");
    const prompt = await f.locate();
    expect(prompt.code).toBe(0);
    expect(prompt.json).toMatchObject({ runId: "101", via: "prompt-run" });
    expect(f.selected()).toMatchObject({
      mode: "ci",
      runId: "101",
      runAttempt: 2,
      redTiers: ["integration"],
    });
    expect(fs.readFileSync(f.file, "utf-8")).toBe(before);
    fs.writeFileSync(f.prompt, "bkit-debug #1\n");
    expect((await f.locate()).json).toMatchObject({ runId: "102" });
    fs.writeFileSync(
      f.prompt,
      "bkit-debug [local] https://github.com/other/repo/actions/runs/999\n",
    );
    expect((await f.locate()).code).toBe(1);
    expect(f.selected()).toMatchObject({ mode: "local", reason: "explicit-local" });
    const issue = locateFixture();
    fs.writeFileSync(issue.issue, "https://github.com/example/example/actions/runs/101\n");
    expect((await issue.locate()).json).toMatchObject({ runId: "101", via: "issue-run" });
    fs.writeFileSync(
      issue.issue,
      "###### bkit:generated generated-id\nhttps://github.com/other/repo/actions/runs/999\n",
    );
    expect((await issue.locate()).code).toBe(0);
    expect(issue.selected()).toMatchObject({ runId: "101" });
  });

  it("saves the failed job count without the capstone job", async () => {
    const f = locateFixture();
    f.data.jobs = [
      { id: 1, name: "bkit-tests-integration", status: "completed", conclusion: "failure" },
      { id: 2, name: "bkit-tests-unit", status: "completed", conclusion: "failure" },
      { id: 3, name: "bkit-tests-static", status: "completed", conclusion: "success" },
      { id: 4, name: "bkit-tests-check", status: "completed", conclusion: "failure" },
    ];
    expect((await f.locate()).code).toBe(0);
    expect(f.selected()).toMatchObject({ mode: "ci", failedJobCount: 2 });
  });

  it("a CI selection keeps the failed job names, capstone left out", async () => {
    const f = locateFixture();
    f.data.jobs = [
      { id: 1, name: "bkit-tests-unit", status: "completed", conclusion: "failure" },
      { id: 2, name: "consumer-e2e", status: "completed", conclusion: "timed_out" },
      { id: 3, name: "bkit-tests-static", status: "completed", conclusion: "success" },
      { id: 4, name: "bkit-tests-check", status: "completed", conclusion: "failure" },
    ];
    expect((await f.locate()).code).toBe(0);
    expect(f.selected()).toMatchObject({
      mode: "ci",
      failedJobCount: 2,
      failedJobs: ["bkit-tests-unit", "consumer-e2e"],
    });
    const only = locateFixture();
    only.data.jobs = [
      { id: 1, name: "bkit-tests-unit", status: "completed", conclusion: "success" },
      { id: 2, name: "bkit-tests-check", status: "completed", conclusion: "failure" },
    ];
    expect((await only.locate()).code).toBe(0);
    expect(only.selected()).toMatchObject({ failedJobCount: 1, failedJobs: [] });
  });

  it("counts the capstone job when it is the only failed job", async () => {
    const f = locateFixture();
    f.data.jobs = [
      { id: 1, name: "bkit-tests-integration", status: "completed", conclusion: "success" },
      { id: 2, name: "bkit-tests-check", status: "completed", conclusion: "failure" },
    ];
    expect((await f.locate()).code).toBe(0);
    expect(f.selected()).toMatchObject({ mode: "ci", failedJobCount: 1 });
  });

  it("saves no failed job count when no job failed", async () => {
    const f = locateFixture();
    f.data.jobs = [
      { id: 1, name: "bkit-tests-integration", status: "completed", conclusion: "success" },
      { id: 2, name: "bkit-tests-check", status: "completed", conclusion: "success" },
    ];
    expect((await f.locate()).code).toBe(0);
    const selected = f.selected() as Record<string, unknown>;
    expect(selected.mode).toBe("ci");
    expect("failedJobCount" in selected).toBe(false);
  });

  it("counts fallback evidence jobs without the capstone job", async () => {
    const f = locateFixture();
    fs.writeFileSync(f.prompt, "https://github.com/example/example/actions/runs/101/attempts/2");
    const evidence = path.join(f.cwd, "evidence.json");
    fs.writeFileSync(
      evidence,
      JSON.stringify({
        request: {
          repo: "example/example",
          branch: "fix/ci",
          kind: "run",
          runId: "101",
          runAttempt: 2,
        },
        run: f.data.runs[0],
        jobs: [
          { id: 1, name: "bkit-tests-integration", status: "completed", conclusion: "failure" },
          { id: 2, name: "bkit-tests-check", status: "completed", conclusion: "failure" },
        ],
        complete: true,
      }),
    );
    f.data.error = true;
    expect((await f.locate(`--evidence-file=${evidence}`)).code).toBe(0);
    expect(f.selected()).toMatchObject({ mode: "ci", failedJobCount: 1 });
  });

  it("rejects ambiguous cross-repository and malformed attempt references", async () => {
    const f = locateFixture();
    fs.writeFileSync(
      f.prompt,
      "https://github.com/example/example/actions/runs/101 https://github.com/example/example/actions/runs/102",
    );
    expect((await f.locate()).code).toBe(8);
    fs.writeFileSync(f.prompt, "https://github.com/other/repo/actions/runs/101");
    expect((await f.locate()).code).toBe(82);
    fs.writeFileSync(f.prompt, "https://github.com/example/example/actions/runs/101/attempts/0");
    expect((await f.locate()).code).toBe(2);
    fs.writeFileSync(f.prompt, "https://github.com/example/example/actions/runs/101/attempts/nope");
    expect((await f.locate()).code).toBe(2);
    expect(fs.existsSync(f.selection)).toBe(false);
    expect(f.calls()).toEqual([]);
  });

  it("filters branch and PR discovery by configured workflow and exact head", async () => {
    const f = locateFixture();
    f.data.runs.push({
      ...f.data.runs[0]!,
      id: 202,
      workflow_id: 999,
      path: ".github/workflows/unrelated.yml",
      conclusion: "success",
      updated_at: "2026-11-02T00:00:00Z",
    });
    expect((await f.locate()).code).toBe(0);
    expect(f.selected()).toMatchObject({ runId: "101", workflowId: "456" });
    const branchCalls = f
      .calls()
      .map((call) => call.join(" "))
      .join("\n");
    expect(branchCalls).toMatch(/actions\/workflows\/(?:consumer-ci\.yml|456)\/runs/);
    expect(decodeURIComponent(branchCalls)).toContain("branch=fix/ci");
    fs.writeFileSync(f.prompt, "https://github.com/example/example/pull/7");
    const pr = await f.locate();
    expect(pr.code).toBe(0);
    expect(pr.json).toMatchObject({ runId: "101", via: "prompt-pr", headSha: f.head });
    expect(
      f
        .calls()
        .map((call) => call.join(" "))
        .join("\n"),
    ).toContain(`head_sha=${f.head}`);
  });

  it("freezes explicit workflow run attempt and all failed job pages", async () => {
    const f = locateFixture();
    f.data.runs[0]!.workflow_id = 777;
    f.data.runs[0]!.run_attempt = 3;
    f.data.runs[0]!.path = ".github/workflows/other-ci.yml";
    f.data.jobs = Array.from({ length: 100 }, (_, index) => ({
      id: index + 1,
      name: `success-${index}`,
      status: "completed",
      conclusion: "success",
    }));
    f.data.jobs.push(
      { id: 101, name: "bkit-tests-integration", status: "completed", conclusion: "failure" },
      { id: 102, name: "unknown-deploy", status: "completed", conclusion: "failure" },
    );
    fs.writeFileSync(f.prompt, "https://github.com/example/example/actions/runs/101/attempts/2");
    const result = await f.locate();
    expect(result.code).toBe(0);
    expect(result.json).toMatchObject({
      runId: "101",
      runAttempt: 2,
      workflowId: "777",
      workflowPath: ".github/workflows/other-ci.yml",
      tiers: [],
    });
    expect(JSON.stringify(result.json.failedJobs)).toContain("bkit-tests-integration");
    expect(JSON.stringify(result.json.failedJobs)).toContain("unknown-deploy");
    expect(f.selected()).toMatchObject({ runAttempt: 2, redTiers: [], workflowId: "777" });
    const calls = f.calls().filter((call) => call.join(" ").includes("/jobs"));
    expect(calls.length).toBeGreaterThan(0);
    expect(calls.every((call) => call.join(" ").includes("/attempts/2/jobs"))).toBe(true);
  });

  it("validates branch fork ancestor divergent and unavailable ancestry evidence", async () => {
    const f = locateFixture();
    fs.writeFileSync(f.prompt, "https://github.com/example/example/actions/runs/101");
    const current = await f.locate();
    expect(current.code).toBe(0);
    expect(current.json.headRelation).toBe("current");
    f.data.runs[0]!.head_sha = f.ancestor;
    const historical = await f.locate();
    expect(historical.code).toBe(0);
    expect(historical.json.headRelation).toBe("ancestor");
    f.data.runs[0]!.head_branch = "fix/other";
    expect((await f.locate()).code).toBe(82);
    f.data.runs[0]!.head_branch = "fix/ci";
    f.data.runs[0]!.head_repository = { full_name: "fork/example" };
    expect((await f.locate()).code).toBe(82);
    f.data.runs[0]!.head_repository = { full_name: "example/example" };
    gitIn(f.cwd, "switch", "-q", "-c", "fix/divergent", f.ancestor);
    gitIn(f.cwd, "commit", "-q", "--allow-empty", "-m", "divergent");
    const divergent = gitIn(f.cwd, "rev-parse", "HEAD");
    gitIn(f.cwd, "switch", "-q", "fix/ci");
    f.data.runs[0]!.head_sha = divergent;
    const rejected = await f.locate();
    expect(rejected.code).toBe(82);
    expect(`${rejected.err} ${rejected.out}`).toMatch(/diverg/i);
    f.data.runs[0]!.head_sha = "f".repeat(40);
    const unavailable = await f.locate();
    expect(unavailable.code).toBe(82);
    expect(`${unavailable.err} ${unavailable.out}`).toMatch(/unknown|unavailable|missing|ancestr/i);
  });

  it("distinguishes proven automatic no-red from explicit non-red and unavailable lookup", async () => {
    const f = locateFixture();
    f.data.runs[0]!.conclusion = "success";
    expect((await f.locate()).code).toBe(1);
    expect(f.selected()).toMatchObject({ mode: "local" });
    fs.writeFileSync(f.prompt, "https://github.com/example/example/actions/runs/101");
    expect((await f.locate()).code).toBe(82);
    f.data.runs[0]!.conclusion = "timed_out";
    expect((await f.locate()).code).toBe(0);
    f.data.runs[0]!.conclusion = "startup_failure";
    expect((await f.locate()).code).toBe(0);
    fs.writeFileSync(f.prompt, "bkit-debug #1");
    f.data.error = true;
    expect((await f.locate()).code).toBe(80);
    f.data.error = false;
    f.data.malformed = true;
    expect((await f.locate()).code).not.toBe(1);
    f.data.malformed = false;
    f.data.runs[0]!.conclusion = "failure";
    f.data.jobs = Array.from({ length: 101 }, (_, index) => ({
      id: index + 1,
      name: "bkit-tests-unit",
      status: "completed",
      conclusion: "failure",
    }));
    f.data.failPage = true;
    const partial = await f.locate();
    expect(partial.code).not.toBe(0);
    expect(partial.code).not.toBe(1);
    const absent = locateFixture();
    absent.data.runs = [];
    expect((await absent.locate()).code).toBe(1);
    expect(absent.selected()).toMatchObject({ mode: "local" });
  });

  it.each([-1, 0.5, 1])(
    "rejects malformed empty workflow result count %s without selecting local",
    async (count) => {
      const f = locateFixture();
      f.data.runs = [];
      f.data.lookupCount = count;
      expect((await f.locate()).code).toBe(82);
      expect(fs.existsSync(f.selection)).toBe(false);
    },
  );

  it("rejects a workflow result count smaller than its returned records", async () => {
    const f = locateFixture();
    f.data.lookupCount = 0;
    expect((await f.locate()).code).toBe(82);
    expect(fs.existsSync(f.selection)).toBe(false);
  });

  it("validates normalized fallback evidence against the requested identity", async () => {
    const f = locateFixture();
    fs.writeFileSync(f.prompt, "https://github.com/example/example/actions/runs/101/attempts/2");
    const evidence = path.join(f.cwd, "evidence.json");
    const response = {
      request: {
        repo: "example/example",
        branch: "fix/ci",
        kind: "run",
        runId: "101",
        runAttempt: 2,
      },
      run: f.data.runs[0],
      jobs: f.data.jobs,
      complete: true,
    };
    fs.writeFileSync(evidence, JSON.stringify(response));
    f.data.error = true;
    const accepted = await f.locate(`--evidence-file=${evidence}`);
    expect(accepted.code).toBe(0);
    expect(f.selected()).toMatchObject({ runId: "101", runAttempt: 2, headSha: f.head });
    fs.writeFileSync(
      evidence,
      JSON.stringify({ ...response, request: { ...response.request, runId: "999" } }),
    );
    expect((await f.locate(`--evidence-file=${evidence}`)).code).not.toBe(0);
    fs.writeFileSync(evidence, JSON.stringify({ ...response, complete: false }));
    expect((await f.locate(`--evidence-file=${evidence}`)).code).not.toBe(0);
    fs.writeFileSync(
      evidence,
      JSON.stringify({ ...response, run: { ...response.run, workflow_id: null } }),
    );
    expect((await f.locate(`--evidence-file=${evidence}`)).code).not.toBe(0);
  });
});

describe("fixture gh stub", () => {
  it("runs?head_sha=green-capstone returns the captured workflow_runs list", () => {
    const r = stub(["api", RUNS_URL("green-capstone")]);
    expect(r.status).toBe(0);
    const runs = JSON.parse(r.stdout).workflow_runs;
    expect(runs[0]).toMatchObject({ id: 1001, conclusion: "success" });
  });

  it("runs/<id>/jobs returns the captured jobs list, --paginate is accepted", () => {
    const r = stub(["api", "/repos/example/example/actions/runs/1001/jobs", "--paginate"]);
    expect(r.status).toBe(0);
    const jobs = JSON.parse(r.stdout).jobs as Array<{ name: string }>;
    expect(jobs.filter((j) => j.name === "bkit-tests-check")).toHaveLength(1);
  });

  it("runs?head_sha=<unknown> returns total_count 0 (no-run shape)", () => {
    const r = stub(["api", RUNS_URL("totally-unknown-sha")]);
    expect(r.status).toBe(0);
    expect(JSON.parse(r.stdout)).toEqual({ total_count: 0, workflow_runs: [] });
  });

  it("BKIT_FAKE_GH_API_ERROR=1: every api call exits 1 with stderr", () => {
    const r = stub(["api", RUNS_URL("green-capstone")], { BKIT_FAKE_GH_API_ERROR: "1" });
    expect(r.status).toBe(1);
    expect(r.output).toContain("fake API error");
  });

  it("rate_limit returns the requested fixture state", () => {
    const r = stub(["api", "rate_limit"], { BKIT_FAKE_RATELIMIT_STATE: "exhausted" });
    expect(r.status).toBe(0);
    expect(JSON.parse(r.stdout).rate.remaining).toBe(0);
  });

  it("non-api argv exits non-zero (loud on an unmocked boundary)", () => {
    expect(stub(["auth", "status"]).status).not.toBe(0);
  });

  it("BKIT_FAKE_RATELIMITED=1: the run list fails rate-limit-shaped, rate_limit still answers", () => {
    const r = stub(["api", RUNS_URL("green-capstone")], { BKIT_FAKE_RATELIMITED: "1" });
    expect(r.status).toBe(1);
    expect(r.output).toContain("HTTP 403 rate limit exceeded");
    const rl = stub(["api", "rate_limit"], {
      BKIT_FAKE_RATELIMITED: "1",
      BKIT_FAKE_RATELIMIT_STATE: "exhausted",
    });
    expect(rl.status).toBe(0);
    expect(JSON.parse(rl.stdout).rate.remaining).toBe(0);
  });

  it("--paginate emits one document per page; --slurp collapses them into an array", () => {
    const url = "/repos/example/example/actions/runs/1009/jobs";
    const pages = stub(["api", url, "--paginate"]).stdout.trim().split("\n");
    expect(pages).toHaveLength(2);
    const slurped = JSON.parse(stub(["api", url, "--paginate", "--slurp"]).stdout);
    expect(Array.isArray(slurped)).toBe(true);
    expect(slurped).toHaveLength(2);
    expect(slurped.flatMap((p: { jobs: unknown[] }) => p.jobs)).toHaveLength(3);
  });

  it("rejects a '../'-laden SHA (no path traversal out of the runs dir)", () => {
    const r = stub(["api", "/repos/o/r/actions/workflows/ci.yml/runs?head_sha=../../etc/passwd"]);
    expect(r.status).toBe(1);
    expect(r.output).toContain("unsanitized SHA");
    expect(r.output).toContain("rejected");
  });

  it("pr view is keyed by --repo; without it the checkout fixture is read", () => {
    const scoped = stub(["pr", "view", "2", "--json", "x", "--repo", "other/repo"]);
    expect(scoped.status).toBe(0);
    expect(JSON.parse(scoped.stdout).headRefOid).toBe("repo-scoped-head");
    const checkout = stub(["pr", "view", "2", "--json", "x"]);
    expect(checkout.status).toBe(0);
    expect(JSON.parse(checkout.stdout).headRefOid).toBe("checkout-head");
  });
});

// ---------------------------------------------------------------------------
// bkit runs gate (tests/ship-gate.bats)
// ---------------------------------------------------------------------------

const fixtureGh = () => env({ PATH: `${path.dirname(FIXTURE_GH)}:${process.env.PATH}` });
const gate = (cwd: string, ...args: string[]) =>
  cli(cwd, ["gate", "--repo=example/example", ...args]);

describe("bkit runs gate", () => {
  type Step = { name: string; conclusion: string | null };
  type Job = { name: string; status: string; conclusion: string | null; steps?: Step[] };
  /** A fixture root holding one run at `sha` with the given status / conclusion and jobs. */
  function fixtureRun(
    sha: string,
    run: { status: string; conclusion: string | null },
    jobs: Job[],
  ): void {
    const root = tmp();
    fs.cpSync(FIXTURES, root, { recursive: true });
    const id = 1900;
    fs.writeFileSync(
      path.join(root, "runs", `${sha}.json`),
      JSON.stringify({
        total_count: 1,
        workflow_runs: [
          {
            id,
            head_sha: sha,
            ...run,
            event: "push",
            html_url: `https://github.com/example/example/actions/runs/${id}`,
            updated_at: "2026-10-10T10:00:00Z",
          },
        ],
      }),
    );
    fs.writeFileSync(
      path.join(root, "jobs", `${id}.json`),
      JSON.stringify({ total_count: jobs.length, jobs }),
    );
    env({ BKIT_FAKE_GH_FIXTURE_ROOT: root });
  }
  const capstone = (status: string, conclusion: string | null): Job => ({
    name: "bkit-tests-check",
    status,
    conclusion,
  });
  const deployFailed: Job = { name: "deploy", status: "completed", conclusion: "failure" };

  /** A bare origin on dev, a local feature branch one commit past it, and a dev clone. */
  const freshBaseTemplate = repoTemplates((root) => {
    const origin = path.join(root, "origin");
    gitInit(origin, "--bare", "-b", "dev");
    const cwd = path.join(root, "local");
    gitInit(cwd, "-b", "dev");
    fs.mkdirSync(path.join(cwd, "docs"));
    fs.writeFileSync(path.join(cwd, "docs/architecture.md"), "base docs\n");
    gitIn(cwd, "add", "docs/architecture.md");
    gitIn(cwd, "commit", "-qm", "base");
    gitIn(cwd, "remote", "add", "origin", origin);
    gitIn(cwd, "push", "-q", "origin", "dev");
    gitIn(cwd, "switch", "-q", "-c", "feat/842-gate");
    fs.writeFileSync(path.join(cwd, "feature.ts"), "export const feature = true;\n");
    gitIn(cwd, "add", "feature.ts");
    gitIn(cwd, "commit", "-qm", "feat: validated code");
    gitIn(root, "clone", "-q", "-b", "dev", origin, path.join(root, "seed"));
    gitIn(path.join(root, "seed"), "config", "maintenance.auto", "false");
    return { head: gitIn(cwd, "rev-parse", "HEAD") };
  }, "bkit-fresh-base-");

  function freshBaseFixture() {
    const { root, head } = freshBaseTemplate();
    const origin = path.join(root, "origin");
    const cwd = path.join(root, "local");
    const seed = path.join(root, "seed");
    fixtureRun(head, { status: "completed", conclusion: "success" }, [
      capstone("completed", "success"),
    ]);
    const fixtureRoot = String(process.env.BKIT_FAKE_GH_FIXTURE_ROOT);
    const pr = (ownerRepo: string, tip = head) => ({
      number: 7,
      url: `https://github.com/${ownerRepo}/pull/7`,
      state: "OPEN",
      baseRefName: "dev",
      headRefName: "feat/842-gate",
      headRefOid: tip,
      title: "feat: validated feature",
      mergeCommit: { oid: head },
      mergeable: "MERGEABLE",
    });
    const configurePr = (ownerRepo = "example/example", tip = head) => {
      fs.writeFileSync(
        path.join(fixtureRoot, "prs", `${ownerRepo.replaceAll("/", "_")}__7.json`),
        JSON.stringify(pr(ownerRepo, tip)),
      );
    };
    configurePr();
    configurePr("foreign/repo");
    const bin = tmp("bkit-fresh-base-gh-");
    fs.symlinkSync(FIXTURE_GH, path.join(bin, "gh"));
    const calls = path.join(bin, "calls");
    const body = path.join(bin, "body.sh");
    fs.writeFileSync(
      body,
      [
        `printf '%s\\n' "$*" >> '${calls}'`,
        `[ ! -f '${bin}/unavailable' ] || exit 127`,
        `case "$1 $2" in`,
        `  'repo view') echo example/example; exit 0 ;;`,
        `esac`,
        `case "$2" in`,
        `  *'/commits/dev') [ ! -f '${bin}/missing-base' ] || exit 1; cat '${bin}/dev-sha'; exit 0 ;;`,
        `  *'/compare/'*) [ ! -f '${bin}/missing-base' ] || exit 1; cat '${bin}/comparison'; exit 0 ;;`,
        `esac`,
        `exec '${FIXTURE_GH}' "$@"`,
      ].join("\n"),
    );
    env({ PATH: `${bin}${path.delimiter}${process.env.PATH}`, BKIT_FAKE_TOOL_SCRIPT: body });
    const record = path.join(cwd, "gate-status.jsonl");
    const snapshot = path.join(cwd, "snapshot.jsonl");
    fs.writeFileSync(record, "");
    const advance = (file = "dev.ts") => {
      fs.writeFileSync(path.join(seed, file), "new dev work\n");
      gitIn(seed, "add", file);
      gitIn(seed, "commit", "-qm", "feat: dev advanced");
      gitIn(seed, "push", "-q", "origin", "dev");
      const tip = gitIn(seed, "rev-parse", "HEAD");
      fs.writeFileSync(path.join(bin, "dev-sha"), tip);
      fs.writeFileSync(path.join(bin, "comparison"), "diverged\n");
      return tip;
    };
    fs.writeFileSync(path.join(bin, "dev-sha"), gitIn(cwd, "rev-parse", "origin/dev"));
    fs.writeFileSync(path.join(bin, "comparison"), "ahead\n");
    const run = (...extra: string[]) =>
      gate(cwd, "--pr=7", `--validated=${head}`, "--month=202610", "--fid=842-gate", ...extra);
    return {
      cwd,
      origin,
      seed,
      head,
      bin,
      fixtureRoot,
      pr,
      configurePr,
      calls,
      record,
      snapshot,
      advance,
      run,
    };
  }

  it("refuses green CI when dev advanced beyond the validated code head", async () => {
    const f = freshBaseFixture();
    expect((await f.run()).code).toBe(0);
    const oldDev = gitIn(f.cwd, "rev-parse", "origin/dev");
    const dev = f.advance();
    expect(gitIn(f.cwd, "rev-parse", "origin/dev")).toBe(oldDev);
    const result = await f.run("--fresh-base", `--record=${f.record}`, `--snapshot=${f.snapshot}`);
    expect(result.code, result.err).toBe(19);
    expect(result.json).toMatchObject({ code: 19, passed: false, overridden: false });
    expect(result.json.reason).toMatch(/dev|base/i);
    expect(gitIn(f.cwd, "rev-parse", "origin/dev")).toBe(dev);
    const snapshot = fs
      .readFileSync(f.snapshot, "utf-8")
      .trim()
      .split("\n")
      .map((row) => JSON.parse(row));
    expect(snapshot.at(-1)).toMatchObject({
      gateHead: f.head,
      validatedHead: f.head,
      devSha: dev,
      ancestor: "false",
    });
    const rows = fs
      .readFileSync(f.record, "utf-8")
      .trim()
      .split("\n")
      .map((row) => JSON.parse(row));
    expect(rows.at(-1)).toMatchObject({ type: "ship-gate-refusal", exitCode: 19 });
  });

  it("does not let bookkeeping or a CI override waive stale dev ancestry", async () => {
    const f = freshBaseFixture();
    const dev = f.advance("docs/architecture.md");
    gitIn(f.cwd, "fetch", "-q", "origin", "dev");
    gitIn(f.cwd, "merge", "--no-edit", "-m", "docs: integrate documentation", "origin/dev");
    const bookkeepingHead = gitIn(f.cwd, "rev-parse", "HEAD");
    f.configurePr("example/example", bookkeepingHead);
    const carried = await f.run();
    expect(carried.code, carried.err).toBe(0);
    expect(carried.json).toMatchObject({ head: f.head, mergeHead: bookkeepingHead });
    env({ BKIT_SHIP_GATE_OVERRIDE: f.head });
    const result = await f.run("--fresh-base");
    expect(result.code, result.err).toBe(19);
    expect(result.json).toMatchObject({ passed: false, overridden: false });
    expect(result.json.reason).toMatch(/dev|base/i);
    expect(gitIn(f.cwd, "merge-base", dev, bookkeepingHead)).toBe(dev);
    env({ BKIT_SHIP_GATE_OVERRIDE: bookkeepingHead });
    expect((await f.run("--fresh-base")).code).toBe(19);
  });

  it("checks the named repository base and fails closed on missing evidence", async () => {
    const f = freshBaseFixture();
    const foreignDev = "d".repeat(40);
    fs.writeFileSync(path.join(f.bin, "dev-sha"), foreignDev);
    fs.writeFileSync(path.join(f.bin, "comparison"), "diverged\n");
    const result = await cli(f.cwd, [
      "gate",
      "--pr=7",
      "--repo=foreign/repo",
      "--fresh-base",
      `--snapshot=${f.snapshot}`,
    ]);
    expect(result.code, result.err).toBe(19);
    expect(result.json).toMatchObject({ passed: false, repo: "foreign/repo" });
    const calls = fs.readFileSync(f.calls, "utf-8");
    expect(calls).toMatch(/(?:\/)?repos\/foreign\/repo\/commits\/dev/);
    expect(calls).toMatch(/(?:\/)?repos\/foreign\/repo\/compare\//);
    expect(calls).not.toMatch(/repos\/example\/example\/(?:commits|compare)/);
    fs.writeFileSync(path.join(f.bin, "missing-base"), "");
    const missing = await cli(f.cwd, ["gate", "--pr=7", "--repo=foreign/repo", "--fresh-base"]);
    expect(missing.code, missing.err).toBe(20);
    expect(missing.json.passed).toBe(false);
    expect(missing.json.reason).toMatch(/base|dev|evidence/i);
  });

  it("refuses stale or missing MCP base evidence despite green CI without gh", async () => {
    const f = freshBaseFixture();
    const dev = f.advance();
    const facts = path.join(f.bin, "gate-facts.json");
    const ci = {
      workflowRuns: JSON.parse(
        fs.readFileSync(path.join(f.fixtureRoot, "runs", `${f.head}.json`), "utf-8"),
      ),
      jobs: JSON.parse(fs.readFileSync(path.join(f.fixtureRoot, "jobs", "1900.json"), "utf-8")),
    };
    const scope = {
      ownerRepo: "example/example",
      prNumber: 7,
      headRefName: "feat/842-gate",
      baseRefName: "dev",
      pr: f.pr("example/example"),
      ci,
    };
    fs.writeFileSync(
      facts,
      JSON.stringify({
        ...scope,
        base: { ref: "dev", sha: dev, comparedHead: f.head, status: "diverged" },
      }),
    );
    fs.writeFileSync(path.join(f.bin, "unavailable"), "");
    const stale = await f.run("--fresh-base", `--facts-file=${facts}`);
    expect(stale.code, stale.err).toBe(19);
    expect(stale.json).toMatchObject({ passed: false, overridden: false, repo: "example/example" });
    fs.writeFileSync(facts, JSON.stringify(scope));
    const missing = await f.run("--fresh-base", `--facts-file=${facts}`);
    expect(missing.code, missing.err).toBe(20);
    expect(missing.json.passed).toBe(false);
    fs.writeFileSync(
      facts,
      JSON.stringify({
        ...scope,
        ownerRepo: "foreign/repo",
        base: { ref: "dev", sha: dev, comparedHead: f.head, status: "ahead" },
      }),
    );
    const foreign = await f.run("--fresh-base", `--facts-file=${facts}`);
    expect(foreign.code).not.toBe(0);
    expect(foreign.json?.passed).not.toBe(true);
    expect(foreign.err).toMatch(/scope|repository|ownerRepo/i);
  });

  function scopedMcpCiFixture() {
    const f = freshBaseFixture();
    const run = {
      id: 1900,
      workflow_id: 456,
      path: ".github/workflows/bkit-ci.yml",
      repository: { full_name: "example/example" },
      head_repository: { full_name: "example/example" },
      head_sha: f.head,
      head_branch: "feat/842-gate",
      event: "push",
      status: "completed",
      conclusion: "success",
      html_url: "https://github.com/example/example/actions/runs/1900",
    };
    const job = {
      id: 19001,
      name: "bkit-tests-check",
      status: "completed",
      conclusion: "success",
      run_id: run.id,
      run_url: "https://api.github.com/repos/example/example/actions/runs/1900",
      head_sha: f.head,
    };
    const facts = path.join(f.bin, "ci-provenance-facts.json");
    const write = (runs: unknown[], jobs: unknown) =>
      fs.writeFileSync(
        facts,
        JSON.stringify({
          ownerRepo: "example/example",
          prNumber: 7,
          headRefName: "feat/842-gate",
          baseRefName: "dev",
          pr: f.pr("example/example"),
          ci: { workflowRuns: { total_count: runs.length, workflow_runs: runs }, jobs },
          base: {
            ref: "dev",
            sha: gitIn(f.cwd, "rev-parse", "origin/dev"),
            comparedHead: f.head,
            status: "ahead",
          },
        }),
      );
    fs.writeFileSync(path.join(f.bin, "unavailable"), "");
    return { run, job, write, gate: () => f.run("--fresh-base", `--facts-file=${facts}`) };
  }

  it("rejects MCP green runs from another workflow at the same head", async () => {
    const f = scopedMcpCiFixture();
    f.write([f.run], { total_count: 1, jobs: [f.job] });
    const control = await f.gate();
    expect(control.code, control.err).toBe(0);
    expect(control.json.passed).toBe(true);
    for (const run of [
      { ...f.run, path: ".github/workflows/unrelated.yml" },
      { ...f.run, path: undefined, workflow_id: undefined },
    ]) {
      f.write([run], { total_count: 1, jobs: [f.job] });
      const refused = await f.gate();
      expect(refused.code, JSON.stringify(run)).not.toBe(0);
      expect(refused.json).toMatchObject({ passed: false });
    }
  });

  it("rejects MCP capstone jobs belonging to another run", async () => {
    const f = scopedMcpCiFixture();
    // Actions --paginate --slurp yields page objects; the capstone can be on page two.
    const pages = (job: unknown) => [
      { total_count: 2, jobs: [{ ...f.job, id: 19002, name: "bkit-tests-unit" }] },
      { total_count: 2, jobs: [job] },
    ];
    f.write([f.run], pages(f.job));
    const control = await f.gate();
    expect(control.code, control.err).toBe(0);
    expect(control.json).toMatchObject({ passed: true, runId: 1900 });
    for (const job of [
      { ...f.job, run_id: 9999 },
      { ...f.job, head_sha: "a".repeat(40) },
      { ...f.job, run_id: undefined },
      { ...f.job, head_sha: undefined },
    ]) {
      f.write([f.run], pages(job));
      const refused = await f.gate();
      expect(refused.code, JSON.stringify(job)).not.toBe(0);
      expect(refused.json).toMatchObject({ passed: false });
    }
  });

  it("accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow", async () => {
    const f = scopedMcpCiFixture();
    const bareRun = {
      id: f.run.id,
      workflow_id: f.run.workflow_id,
      path: f.run.path,
      head_sha: f.run.head_sha,
      head_branch: f.run.head_branch,
      event: f.run.event,
      status: f.run.status,
      conclusion: f.run.conclusion,
    };
    const bareJob = {
      id: f.job.id,
      name: f.job.name,
      status: f.job.status,
      conclusion: f.job.conclusion,
      run_id: f.job.run_id,
      head_sha: f.job.head_sha,
    };
    f.write([bareRun], { total_count: 1, jobs: [bareJob] });
    const accepted = await f.gate();
    expect(accepted.code, accepted.err).toBe(0);
    expect(accepted.json).toMatchObject({ passed: true, runId: 1900 });
    for (const run of [
      { ...bareRun, head_sha: "a".repeat(40) },
      { ...bareRun, path: ".github/workflows/unrelated.yml" },
      { ...bareRun, path: undefined, workflow_id: undefined },
    ]) {
      f.write([run], { total_count: 1, jobs: [bareJob] });
      const refused = await f.gate();
      expect(refused.code, JSON.stringify(run)).not.toBe(0);
      expect(refused.json).toMatchObject({ passed: false });
    }
    for (const job of [
      { ...bareJob, run_id: 9999 },
      { ...bareJob, head_sha: "a".repeat(40) },
    ]) {
      f.write([bareRun], { total_count: 1, jobs: [job] });
      const refused = await f.gate();
      expect(refused.code, JSON.stringify(job)).not.toBe(0);
      expect(refused.json).toMatchObject({ passed: false });
    }
  });

  it("accepts a green capstone at the head (exit 0) and says so", async () => {
    fixtureGh();
    const r = await gate(tmp(), "--head=green-capstone");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      passed: true,
      code: 0,
      runId: 1001,
      capstone: "bkit-tests-check",
    });
    expect(r.err).toContain("capstone bkit-tests-check=success at head green-capstone");
  });

  it("rejects a failed run (12)", async () => {
    fixtureGh();
    const r = await gate(tmp(), "--head=failed");
    expect(r.code).toBe(12);
    expect(r.err).toContain("selected run concluded FAILURE");
    expect(r.err).toContain("required head:  failed");
    expect(r.json.passed).toBe(false);
  });

  it("rejects no run at the head (10)", async () => {
    fixtureGh();
    const r = await gate(tmp(), "--head=conflicting-no-run");
    expect(r.code).toBe(10);
    expect(r.err).toContain(
      "no run of bkit-ci.yml exists at head conflicting-no-run (total_count=0)",
    );
  });

  it("rejects runs that have not completed (11)", async () => {
    fixtureGh();
    const r = await gate(tmp(), "--head=in-progress");
    expect(r.code).toBe(11);
    expect(r.err).toContain("runs exist at head in-progress but none completed");
  });

  it("rejects a green run at a superseded head (14), given --branch", async () => {
    fixtureGh();
    const r = await gate(tmp(), "--head=superseded-green-target", "--branch=feat/superseded");
    expect(r.code).toBe(14);
    expect(r.err).toContain(
      "latest green on feat/superseded is at a SUPERSEDED head (older-sha-stale-green)",
    );
    expect(r.err).toContain("required head:  superseded-green-target");
    expect(r.err).toContain("SUPERSEDED");
    expect(r.json.testedHead).toBe("older-sha-stale-green");
  });

  it("--fetch refreshes origin/<branch> before gating", async () => {
    fixtureGh();
    const origin = tmp("bkit-runs-origin-");
    gitIn(origin, "init", "--bare", "-q", "-b", "dev");
    const seed = tmp("bkit-runs-seed-");
    gitIn(seed, "init", "-q", "-b", "feat/superseded");
    gitIn(seed, "commit", "--allow-empty", "-q", "-m", "seed");
    gitIn(seed, "remote", "add", "origin", origin);
    gitIn(seed, "push", "-q", "origin", "feat/superseded");
    const clone = tmp("bkit-runs-clone-");
    gitIn(clone, "init", "-q", "-b", "dev");
    gitIn(clone, "remote", "add", "origin", origin);
    const r = await gate(
      clone,
      "--head=superseded-green-target",
      "--branch=feat/superseded",
      "--fetch",
    );
    expect(r.code).toBe(14);
    expect(gitIn(clone, "rev-parse", "origin/feat/superseded")).toBe(
      gitIn(seed, "rev-parse", "HEAD"),
    );
  });

  it("--fetch needs --branch (2)", async () => {
    const r = await gate(tmp(), "--head=green-capstone", "--fetch");
    expect(r.code).toBe(2);
    expect(r.err).toContain("--fetch needs --branch");
  });

  it("without --branch a superseded head is 10, not 14 (no invented attribution)", async () => {
    fixtureGh();
    const r = await gate(tmp(), "--head=superseded-green-target");
    expect(r.code).toBe(10);
    expect(r.err).toContain("no run of bkit-ci.yml exists at head superseded-green-target");
  });

  it("rejects a run without the capstone job (13)", async () => {
    fixtureGh();
    const r = await gate(tmp(), "--head=no-capstone");
    expect(r.code).toBe(13);
    expect(r.err).toContain("capstone job 'bkit-tests-check' ABSENT");
  });

  it("rejects a cancelled run (15)", async () => {
    fixtureGh();
    const r = await gate(tmp(), "--head=cancelled");
    expect(r.code).toBe(15);
    expect(r.err).toContain("selected run was CANCELLED at head cancelled");
  });

  // A green run whose capstone is anything but `success` (e.g. the capstone's `if:` went false
  // and it was skipped) must still refuse; only the capstone check sees this combination.
  it.each([
    "cancelled",
    "skipped",
    "timed_out",
    "neutral",
    "action_required",
    "stale",
    "startup_failure",
  ])("rejects a green run whose capstone concluded '%s' (12)", async (conclusion) => {
    fixtureGh();
    fixtureRun("green-run-bad-capstone", { status: "completed", conclusion: "success" }, [
      capstone("completed", conclusion),
    ]);
    const r = await gate(tmp(), "--head=green-run-bad-capstone");
    expect(r.code).toBe(12);
    expect(r.json.passed).toBe(false);
    expect(r.err).toContain(`concluded '${conclusion}' (not success)`);
  });

  // #800: exit 12 names each failed step; regenerable only when bkit:generate fixes every one.
  describe("exit 12 failed steps", () => {
    const red = { status: "completed", conclusion: "failure" };
    const job = (name: string, conclusion: string, steps: Step[] = []): Job => ({
      name,
      status: "completed",
      conclusion,
      steps,
    });
    const step = (name: string, conclusion: string | null): Step => ({ name, conclusion });
    const staticJob = (...failed: string[]) =>
      job("bkit-tests-static", "failure", [
        step("Run Typecheck", "success"),
        ...failed.map((n) => step(n, "failure")),
        step("Check Dependency Audit", "skipped"),
      ]);

    it("a stale register alone is regenerable; the capstone is left out", async () => {
      fixtureGh();
      fixtureRun("stale-register", red, [
        staticJob("Check Capability Register"),
        job("bkit-tests-unit", "success", [step("Run Unit Tests", "success")]),
        capstone("completed", "failure"),
      ]);
      const r = await gate(tmp(), "--head=stale-register");
      expect(r.code).toBe(12);
      expect(r.json.failedSteps).toEqual(["bkit-tests-static/Check Capability Register"]);
      expect(r.json.regenerable).toBe(true);
      expect(r.err).toContain("failed step: bkit-tests-static/Check Capability Register");
    });

    it("both floor steps failing is regenerable", async () => {
      fixtureGh();
      fixtureRun("stale-both", red, [
        staticJob("Run bkit Check", "Check Capability Register"),
        capstone("completed", "failure"),
      ]);
      const r = await gate(tmp(), "--head=stale-both");
      expect(r.json.regenerable).toBe(true);
    });

    it("any failed step off the list makes the whole result unregenerable", async () => {
      fixtureGh();
      fixtureRun("stale-and-unit", red, [
        staticJob("Check Capability Register"),
        job("bkit-tests-unit", "failure", [step("Run Unit Tests", "failure")]),
        capstone("completed", "failure"),
      ]);
      const r = await gate(tmp(), "--head=stale-and-unit");
      expect(r.code).toBe(12);
      expect(r.json.failedSteps).toEqual([
        "bkit-tests-static/Check Capability Register",
        "bkit-tests-unit/Run Unit Tests",
      ]);
      expect(r.json.regenerable).toBe(false);
    });

    it.each(["failure", "timed_out", "cancelled"])(
      "a job that concluded '%s' with no failed step is {job}/ and unregenerable",
      async (conclusion) => {
        fixtureGh();
        fixtureRun("runner-lost", red, [
          staticJob("Check Capability Register"),
          job("bkit-tests-unit", conclusion, [step("Run Unit Tests", null)]),
          capstone("completed", "failure"),
        ]);
        const r = await gate(tmp(), "--head=runner-lost");
        expect(r.json.failedSteps).toContain("bkit-tests-unit/");
        expect(r.json.regenerable).toBe(false);
      },
    );

    it("a timed-out step counts as failed", async () => {
      fixtureGh();
      fixtureRun("step-timeout", red, [
        staticJob("Check Capability Register"),
        job("bkit-tests-unit", "failure", [step("Run Unit Tests", "cancelled")]),
        capstone("completed", "failure"),
      ]);
      const r = await gate(tmp(), "--head=step-timeout");
      expect(r.json.failedSteps).toContain("bkit-tests-unit/Run Unit Tests");
      expect(r.json.regenerable).toBe(false);
    });

    it("bkit.testing.ciGenerated adds steps to the floor", async () => {
      fixtureGh();
      fixtureRun("client-drift", red, [
        job("app", "failure", [step("Check Client Drift", "failure")]),
        capstone("completed", "failure"),
      ]);
      const cwd = tmp();
      expect((await gate(cwd, "--head=client-drift")).json.regenerable).toBe(false);
      fs.writeFileSync(
        path.join(cwd, "package.json"),
        JSON.stringify({ bkit: { testing: { ciGenerated: ["app/Check Client Drift"] } } }),
      );
      expect((await gate(cwd, "--head=client-drift")).json.regenerable).toBe(true);
    });

    it("a step name alone does not match a {job}/{step} entry in another job", async () => {
      fixtureGh();
      fixtureRun("other-job", red, [
        job("app", "failure", [step("Check Capability Register", "failure")]),
        capstone("completed", "failure"),
      ]);
      expect((await gate(tmp(), "--head=other-job")).json.regenerable).toBe(false);
    });

    it("refusals other than a failed run carry no failed steps", async () => {
      fixtureGh();
      const r = await gate(tmp(), "--head=cancelled");
      expect(r.code).toBe(15);
      expect(r.json.failedSteps).toEqual([]);
      expect(r.json.regenerable).toBe(false);
    });
  });

  // #533: `--repo` must resolve the PR, not the checkout's remote.
  describe("--repo scopes --pr resolution", () => {
    it("reads the head from the named repo, not the checkout's own PR", async () => {
      fixtureGh();
      // The stub keys `pr view` by --repo; without it the checkout fixture
      // (head `checkout-head`) is read, which has no run and fails the gate.
      const r = await cli(tmp(), ["gate", "--repo=other/repo", "--pr=2"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({
        passed: true,
        code: 0,
        head: "repo-scoped-head",
        repo: "other/repo",
      });
      expect(r.err).toContain("PR 2 resolved in other/repo");
    });

    it("logs the disagreement when the resolved repo differs from --repo", async () => {
      fixtureGh();
      const r = await cli(tmp(), ["gate", "--repo=other/repo", "--pr=3"]);
      expect(r.err).toContain("PR 3 resolved in example/example — --repo names other/repo");
    });
  });

  describe("skipped lanes (16 is opt-in)", () => {
    /** A checkout whose package.json declares `bkit.testing.ciRequired`. */
    const requiring = (lanes: string[]) => {
      const d = tmp();
      fs.writeFileSync(
        path.join(d, "package.json"),
        JSON.stringify({ name: "x", bkit: { testing: { ciRequired: lanes } } }),
      );
      return d;
    };

    it("a skipped lane alone does not refuse — the capstone's green settles it — but is reported", async () => {
      fixtureGh();
      const r = await gate(tmp(), "--head=skipped-lane");
      expect(r.code).toBe(0);
      expect(r.json.skippedLanes).toEqual(["test"]);
      expect(r.err).toContain("note: 1 lane(s) concluded 'skipped'");
      expect(r.err).toContain("owns the planned-vs-vacuous judgement");
    });

    it("refuses a skipped lane named in bkit.testing.ciRequired (16)", async () => {
      fixtureGh();
      const r = await gate(requiring(["test"]), "--head=skipped-lane");
      expect(r.code).toBe(16);
      expect(r.err).toContain("required lane(s) concluded 'skipped'");
      expect(r.err).toContain("vacuous green: test");
    });

    it("a required lane naming a different lane does not refuse", async () => {
      fixtureGh();
      expect((await gate(requiring(["some-other-lane"]), "--head=skipped-lane")).code).toBe(0);
    });

    it("refuses when any of several required lanes was skipped", async () => {
      fixtureGh();
      const r = await gate(requiring(["some-other-lane", "test"]), "--head=skipped-lane");
      expect(r.code).toBe(16);
      expect(r.err).toContain("vacuous green: test");
    });

    it("sees a skipped lane on page 2 of a paginated jobs list, and the capstone on page 1", async () => {
      fixtureGh();
      const r = await gate(requiring(["test"]), "--head=paginated-skipped-lane");
      expect(r.code).toBe(16);
      expect(r.err).toContain("vacuous green: test");
      expect(r.err).not.toContain("ABSENT from run");
    });
  });

  it("a newer in-flight re-dispatch does not mask a completed green at the head", async () => {
    fixtureGh();
    const r = await gate(tmp(), "--head=green-then-redispatch");
    expect(r.code).toBe(0);
    expect(r.json.runId).toBe(1001);
  });

  it("tells an API error (20) from no run (10)", async () => {
    fixtureGh();
    const cwd = tmp();
    env({ BKIT_FAKE_GH_API_ERROR: "1" });
    let r = await gate(cwd, "--head=green-capstone");
    expect(r.code).toBe(20);
    expect(r.err).toContain("workflow runs query failed");
    expect(r.err).toContain("API error");
    expect((await gate(cwd, "--head=totally-unknown")).code).toBe(20);
    env({ BKIT_FAKE_GH_API_ERROR: undefined });
    r = await gate(cwd, "--head=totally-unknown");
    expect(r.code).toBe(10);
  });

  it("shapes a rate-limit refusal from rate_limit (20)", async () => {
    fixtureGh();
    env({ BKIT_FAKE_RATELIMITED: "1", BKIT_FAKE_RATELIMIT_STATE: "exhausted" });
    const r = await gate(tmp(), "--head=green-capstone");
    expect(r.code).toBe(20);
    expect(r.err).toContain("rate limit exhausted (remaining=0");
  });

  it("stderr noise on a successful gh call does not corrupt the JSON read", async () => {
    fixtureGh();
    env({ BKIT_FAKE_GH_STDERR_NOISE: "1" });
    expect((await gate(tmp(), "--head=green-capstone")).code).toBe(0);
  });

  it("an unparseable jobs response is an API error (20), not a missing capstone (13)", async () => {
    fixtureGh();
    const root = tmp();
    fs.cpSync(FIXTURES, root, { recursive: true });
    fs.writeFileSync(path.join(root, "jobs", "1001.json"), "not json");
    env({ BKIT_FAKE_GH_FIXTURE_ROOT: root });
    const r = await gate(tmp(), "--head=green-capstone");
    expect(r.code).toBe(20);
    expect(r.err).toContain("not valid JSON");
  });

  it("gh missing from PATH exits 80 (use the MCP fallback), not an API error", async () => {
    env({ PATH: tmp() });
    const r = await cli(tmp(), ["gate", "--head=green-capstone", "--repo=example/example"]);
    expect(r.code).toBe(80);
  });

  describe("BKIT_SHIP_GATE_OVERRIDE", () => {
    it("pinned to the refused head turns the refusal into 0 and appends the audit row", async () => {
      fixtureGh();
      const cwd = tmp();
      const status = path.join(cwd, "status.jsonl");
      fs.writeFileSync(status, "");
      env({ BKIT_SHIP_GATE_OVERRIDE: "failed" });
      const r = await gate(cwd, "--head=failed", `--file=${status}`);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ passed: true, overridden: true });
      expect(r.err).toContain("override honoured for head failed");
      const row = JSON.parse(fs.readFileSync(status, "utf-8").trim());
      expect(row).toMatchObject({ type: "ship-gate-override", head: "failed" });
    });

    it("a different SHA is ignored — the refusal stands", async () => {
      fixtureGh();
      env({ BKIT_SHIP_GATE_OVERRIDE: "some-other-sha" });
      expect((await gate(tmp(), "--head=failed")).code).toBe(12);
    });

    it("honoured with no status file (no crash), the row goes to stderr", async () => {
      fixtureGh();
      env({ BKIT_SHIP_GATE_OVERRIDE: "failed" });
      const r = await gate(tmp(), "--head=failed");
      expect(r.code).toBe(0);
      expect(r.err).toContain("override honoured for head failed");
      expect(r.err).toContain("ship-gate-override");
    });

    it("an unwritable status file still exits 0 and emits the row to stderr (never invisible)", async () => {
      fixtureGh();
      env({ BKIT_SHIP_GATE_OVERRIDE: "failed" });
      const r = await gate(tmp(), "--head=failed", "--file=/nonexistent-bkit-dir-384/status.jsonl");
      expect(r.code).toBe(0);
      expect(r.err).toContain("ship-gate-override");
      expect(r.err).toContain("emitting to stderr");
    });
  });

  describe("config", () => {
    const pkg = (bkit: unknown) => {
      const d = tmp();
      fs.writeFileSync(path.join(d, "package.json"), JSON.stringify({ name: "x", bkit }));
      return d;
    };

    it("capstone and CI workflow resolve from package.json when not passed", async () => {
      fixtureGh();
      const r = await gate(
        pkg({ testing: { ciCapstone: "app-check", ciWorkflow: "build.yml" } }),
        "--head=green-capstone",
      );
      expect(r.json).toMatchObject({ capstone: "app-check", ciWorkflow: "build.yml" });
      // `app-check` is not a job in run 1001's fixture, so the configured name is the one checked.
      expect(r.code).toBe(13);
      expect((await gate(tmp(), "--head=green-capstone")).code).toBe(0);
    });

    it("bkit.testing.ciRequired resolves from package.json", async () => {
      fixtureGh();
      const r = await gate(pkg({ testing: { ciRequired: ["test"] } }), "--head=skipped-lane");
      expect(r.code).toBe(16);
      expect(r.err).toContain("vacuous green: test");
    });

    it("absent ciRequired means no refusal", async () => {
      fixtureGh();
      expect((await gate(pkg({}), "--head=skipped-lane")).code).toBe(0);
    });

    it("a malformed ciRequired falls back to none, never crashes", async () => {
      fixtureGh();
      expect(
        (await gate(pkg({ testing: { ciRequired: "test" } }), "--head=skipped-lane")).code,
      ).toBe(0);
    });

    it("a configured capstone that is a job in the run passes; one that is not is absent (13)", async () => {
      fixtureGh();
      const r = await gate(
        pkg({ testing: { ciCapstone: "lint", ciWorkflow: "other.yml" } }),
        "--head=green-capstone",
      );
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ capstone: "lint", ciWorkflow: "other.yml" });
      expect(r.err).toContain("capstone lint=success");
      const absent = await gate(pkg({ testing: { ciCapstone: "nope" } }), "--head=green-capstone");
      expect(absent.code).toBe(13);
      expect(absent.err).toContain("capstone job 'nope' ABSENT");
    });
  });

  it("missing --head is a usage error (2)", async () => {
    const r = await cli(tmp(), ["gate", "--repo=example/example"]);
    expect(r.code).toBe(2);
    expect(r.err).toContain("--head");
  });

  it("an empty --head= is a usage error (2), not a gate refusal", async () => {
    const r = await cli(tmp(), ["gate", "--head=", "--repo=example/example"]);
    expect(r.code).toBe(2);
    expect(r.err).toContain("--head needs a non-empty value");
  });

  describe("--event", () => {
    it("--event push ignores a pull_request run: no push run is 10, not 11", async () => {
      fixtureGh();
      const r = await gate(tmp(), "--head=release-pr-only", "--event=push");
      expect(r.code).toBe(10);
      expect(r.err).toContain("no run of bkit-ci.yml (event=push) exists at head release-pr-only");
    });

    it("without --event the in-flight pull_request run reads as in progress (11)", async () => {
      fixtureGh();
      expect((await gate(tmp(), "--head=release-pr-only")).code).toBe(11);
    });

    it("--event push selects the green push run beside an in-flight pull_request run", async () => {
      fixtureGh();
      const r = await gate(tmp(), "--head=release-push-green", "--event=push");
      expect(r.code).toBe(0);
      expect(r.err).toContain("run 1021");
    });

    it("--event push reds on a failed push run even when a newer pull_request run is green", async () => {
      fixtureGh();
      const r = await gate(tmp(), "--head=release-push-red-pr-green", "--event=push");
      expect(r.code).toBe(12);
      expect(r.err).toContain("selected run concluded FAILURE");
    });

    it("without --event the newer green pull_request run masks the failed push run", async () => {
      fixtureGh();
      expect((await gate(tmp(), "--head=release-push-red-pr-green")).code).toBe(0);
    });
  });

  describe("--capstone-only (ship post-merge)", () => {
    it("a failed run whose capstone passed passes: other jobs do not count", async () => {
      fixtureGh();
      fixtureRun("deploy-red", { status: "completed", conclusion: "failure" }, [
        capstone("completed", "success"),
        deployFailed,
      ]);
      const r = await gate(tmp(), "--head=deploy-red", "--capstone-only");
      expect(r.code).toBe(0);
      expect(r.json.passed).toBe(true);
      expect(r.err).toContain("capstone bkit-tests-check=success at head deploy-red");
      // Without the flag the same run refuses on its conclusion.
      expect((await gate(tmp(), "--head=deploy-red")).code).toBe(12);
    });

    it("a run still in progress whose capstone already passed passes", async () => {
      fixtureGh();
      fixtureRun("deploy-running", { status: "in_progress", conclusion: null }, [
        capstone("completed", "success"),
        { name: "deploy", status: "in_progress", conclusion: null },
      ]);
      expect((await gate(tmp(), "--head=deploy-running", "--capstone-only")).code).toBe(0);
      expect((await gate(tmp(), "--head=deploy-running")).code).toBe(11);
    });

    it("a capstone still running is in progress (11)", async () => {
      fixtureGh();
      fixtureRun("cap-running", { status: "in_progress", conclusion: null }, [
        capstone("in_progress", null),
      ]);
      const r = await gate(tmp(), "--head=cap-running", "--capstone-only");
      expect(r.code).toBe(11);
      expect(r.err).toContain("capstone 'bkit-tests-check' is in_progress");
    });

    it("a failed capstone fails (12) even when every other job passed", async () => {
      fixtureGh();
      fixtureRun("cap-red", { status: "completed", conclusion: "failure" }, [
        capstone("completed", "failure"),
        { name: "deploy", status: "completed", conclusion: "success" },
      ]);
      const r = await gate(tmp(), "--head=cap-red", "--capstone-only");
      expect(r.code).toBe(12);
      expect(r.err).toContain("concluded 'failure' (not success)");
    });

    it("a cancelled capstone is 15; a completed run without the capstone is 13", async () => {
      fixtureGh();
      fixtureRun("cap-cancel", { status: "completed", conclusion: "cancelled" }, [
        capstone("completed", "cancelled"),
      ]);
      expect((await gate(tmp(), "--head=cap-cancel", "--capstone-only")).code).toBe(15);
      fixtureRun("cap-absent", { status: "completed", conclusion: "success" }, [deployFailed]);
      expect((await gate(tmp(), "--head=cap-absent", "--capstone-only")).code).toBe(13);
    });

    it("a required lane that was skipped does not refuse: the capstone alone decides", async () => {
      fixtureGh();
      const d = tmp();
      fs.writeFileSync(
        path.join(d, "package.json"),
        JSON.stringify({ name: "x", bkit: { testing: { ciRequired: ["test"] } } }),
      );
      expect((await gate(d, "--head=skipped-lane", "--capstone-only")).code).toBe(0);
      expect((await gate(d, "--head=skipped-lane")).code).toBe(16);
    });
  });

  /** A ship status log: one run, `refusals` earlier refused arrivals, and its frozen limit. */
  function mergeLog(refusals = 0, limit?: { ask: boolean; max: number }): string {
    const file = path.join(tmp(), "status.jsonl");
    const rows = [
      {
        type: "workflow-started",
        workflow: "ship",
        at: "2026-10-01T00:00:00Z",
        // An undefined limit is dropped from the row: the run froze none.
        limits: { "ship.merge": limit },
      },
      ...Array.from({ length: refusals }, (_, i) => ({
        type: "ship-gate-refusal",
        workflow: "ship",
        at: `2026-10-01T00:0${i + 1}:00Z`,
        exitCode: 10,
      })),
    ];
    fs.writeFileSync(file, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
    return file;
  }
  /** `freshBaseFixture().run` passes its own `--fid`, so it takes `logged` alone. */
  const logged = (file: string) => [`--file=${file}`, `--record=${file}`];
  const recording = (file: string) => [...logged(file), "--fid=7-x"];

  /** Red CI whose only failed step `bkit:generate` fixes. */
  function regenerableRed(): string {
    fixtureRun("stale-register", { status: "completed", conclusion: "failure" }, [
      {
        name: "bkit-tests-static",
        status: "completed",
        conclusion: "failure",
        steps: [{ name: "Check Capability Register", conclusion: "failure" }],
      },
      capstone("completed", "failure"),
    ]);
    return "stale-register";
  }

  /** A PR head one source commit past the validated head, for exit 17. */
  function codePastValidated() {
    const f = freshBaseFixture();
    fs.writeFileSync(path.join(f.cwd, "late.ts"), "export const late = true;\n");
    gitIn(f.cwd, "add", "late.ts");
    gitIn(f.cwd, "commit", "-qm", "feat: late code");
    f.configurePr("example/example", gitIn(f.cwd, "rev-parse", "HEAD"));
    return f;
  }

  it("runs gate emits next, nextStep, and limitNext for merge, step-3, step-9, regenerate, ask, and failure across all exit codes", async () => {
    env({ BKIT_RUNTIME: "LOCAL" });
    fixtureGh();
    const routed = {
      mergeRounds: 1,
      mergeMax: 3,
      mergeAsk: false,
      limitNext: null,
      nextStep: null,
    };
    const terminal = { next: "failure", nextStep: null, limitNext: null };

    let r = await gate(tmp(), "--head=green-capstone", ...recording(mergeLog()));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ next: "merge", nextStep: null, limitNext: null });
    r = await gate(tmp(), "--head=green-capstone", `--file=${mergeLog()}`);
    expect(r.json).toMatchObject({ next: "merge" });

    for (const [code, args] of [
      [10, ["--head=conflicting-no-run"]],
      [11, ["--head=in-progress"]],
      [14, ["--head=superseded-green-target", "--branch=feat/superseded"]],
    ] as const) {
      r = await gate(tmp(), ...args, ...recording(mergeLog()));
      expect(r.code, String(code)).toBe(code);
      expect(r.json, String(code)).toMatchObject({
        next: "step-9",
        revalidateReason: "gate-refusal",
        ...routed,
      });
    }

    for (const [code, head, nextStep] of [
      [13, "no-capstone", null],
      [15, "cancelled", null],
      [12, "failed", "/bkit-debug 7-x"],
    ] as const) {
      r = await gate(tmp(), `--head=${head}`, ...recording(mergeLog()));
      expect(r.code, String(code)).toBe(code);
      expect(r.json, String(code)).toMatchObject({ ...terminal, nextStep });
    }

    const skipping = tmp();
    fs.writeFileSync(
      path.join(skipping, "package.json"),
      JSON.stringify({ bkit: { testing: { ciRequired: ["test"] } } }),
    );
    r = await gate(skipping, "--head=skipped-lane", ...recording(mergeLog()));
    expect(r.code).toBe(16);
    expect(r.json).toMatchObject(terminal);

    env({ BKIT_FAKE_GH_API_ERROR: "1" });
    r = await gate(tmp(), "--head=green-capstone", ...recording(mergeLog()));
    expect(r.code).toBe(20);
    expect(r.json).toMatchObject(terminal);
    env({ BKIT_FAKE_GH_API_ERROR: undefined });

    const head = regenerableRed();
    r = await gate(tmp(), `--head=${head}`, ...recording(mergeLog()));
    expect(r.code).toBe(12);
    expect(r.json).toMatchObject({ next: "regenerate", ...routed });
    // The arrival that reaches the limit is still within it; the next one is not.
    r = await gate(tmp(), `--head=${head}`, ...recording(mergeLog(2)));
    expect(r.json).toMatchObject({ next: "regenerate", mergeRounds: 3, mergeMax: 3 });
    r = await gate(tmp(), `--head=${head}`, ...recording(mergeLog(3)));
    expect(r.code).toBe(12);
    expect(r.json).toMatchObject({
      next: "ask",
      limitNext: "sub-step-1",
      nextStep: "/bkit-debug 7-x",
      mergeRounds: 4,
      mergeMax: 3,
    });

    for (const extra of [[], [`--record=${mergeLog()}`, "--capstone-only"]]) {
      r = await gate(tmp(), "--head=conflicting-no-run", ...extra);
      expect(r.code).toBe(10);
      expect(r.json).not.toHaveProperty("next");
      expect(r.json).not.toHaveProperty("mergeRounds");
    }

    const stale = freshBaseFixture();
    stale.advance();
    r = await stale.run("--fresh-base", ...logged(mergeLog()));
    expect(r.code, r.err).toBe(19);
    expect(r.json).toMatchObject({ next: "step-3", ...routed });

    const late = codePastValidated();
    r = await late.run(...logged(mergeLog()));
    expect(r.code, r.err).toBe(17);
    expect(r.json).toMatchObject({ next: "step-3", reconcileRequired: true, ...routed });

    prThenFixtureGh(openPr({ title: "feat(7-x): thing [skip ci]" }));
    r = await gate(tmp(), "--pr=7", ...recording(mergeLog()));
    expect(r.code).toBe(18);
    expect(r.json).toMatchObject(terminal);
  });

  const slow = { timeout: localLimit(30_000) };
  it(
    "runs gate prints next ask for every used-up limit with mergeAsk false when ask is off or headless",
    slow,
    async () => {
      for (const [runtime, ask, mergeAsk] of [
        ["LOCAL", true, true],
        ["LOCAL", false, false],
        ["GITHUB_ACTION", true, false],
      ] as const) {
        env({ BKIT_RUNTIME: runtime });
        const label = `${runtime} ask=${String(ask)}`;
        const used = () => recording(mergeLog(1, { ask, max: 1 }));
        const asked = { next: "ask", mergeRounds: 2, mergeMax: 1, mergeAsk };
        fixtureGh();
        for (const [code, args] of [
          [10, ["--head=conflicting-no-run"]],
          [11, ["--head=in-progress"]],
          [14, ["--head=superseded-green-target", "--branch=feat/superseded"]],
        ] as const) {
          const r = await gate(tmp(), ...args, ...used());
          expect(r.code, label).toBe(code);
          expect(r.json, `${label} ${code}`).toMatchObject({
            ...asked,
            limitNext: "step-9",
            revalidateReason: "gate-refusal",
            nextStep: null,
          });
        }
        const red = await gate(tmp(), `--head=${regenerableRed()}`, ...used());
        expect(red.code, label).toBe(12);
        expect(red.json, label).toMatchObject({
          ...asked,
          limitNext: "sub-step-1",
          nextStep: "/bkit-debug 7-x",
        });

        const stale = freshBaseFixture();
        stale.advance();
        const file = () => logged(mergeLog(1, { ask, max: 1 }));
        const behind = await stale.run("--fresh-base", ...file());
        expect(behind.code, label).toBe(19);
        expect(behind.json, label).toMatchObject({ ...asked, limitNext: "step-3", nextStep: null });

        const late = await codePastValidated().run(...file());
        expect(late.code, label).toBe(17);
        expect(late.json, label).toMatchObject({
          ...asked,
          limitNext: "step-3",
          reconcileRequired: true,
          nextStep: null,
        });
      }
    },
  );

  it("exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row", async () => {
    env({ BKIT_RUNTIME: "LOCAL" });
    const file = mergeLog();
    const before = fs.readFileSync(file, "utf-8");
    prThenFixtureGh(null);
    let r = await gate(tmp(), "--pr=7", ...recording(file));
    expect(r.code).toBe(20);
    expect(r.json).toMatchObject({ next: "failure", nextStep: null, limitNext: null });
    expect(fs.readFileSync(file, "utf-8")).toBe(before);

    const revalidate = () =>
      cli(tmp(), [
        "revalidate",
        "--pr=7",
        "--branch=feat/7-x",
        "--month=202610",
        "--fid=7-x",
        "--repo=example/example",
        "--entry-head=a",
        "--code-head=a",
        `--file=${file}`,
      ]);
    fakeGhBin({ "pr-view": "EXIT:4" });
    r = await revalidate();
    expect(r.code).toBe(80);
    expect(r.json).toMatchObject({ next: null });
    // A `gh` that answers the PR query once and is gone when the probe polls.
    const vanishing = tmp("bkit-vanishing-gh-");
    const script = path.join(vanishing, "response.sh");
    fs.writeFileSync(
      script,
      [
        "#!/bin/sh",
        '[ "$1 $2" = "pr view" ] || exit 1',
        `/bin/rm "${vanishing}/gh"`,
        `printf '%s' '${JSON.stringify(openPr({ headRefOid: "moved-head" }))}'`,
      ].join("\n"),
    );
    fs.symlinkSync(FIXTURE_GH, path.join(vanishing, "gh"));
    // The fixture `gh` starts through `env bash`.
    fs.symlinkSync("/bin/bash", path.join(vanishing, "bash"));
    env({ PATH: vanishing, BKIT_FAKE_TOOL_SCRIPT: script });
    r = await revalidate();
    expect(r.code).toBe(80);
    expect(r.json).toMatchObject({ next: null, revalidated: true });

    env({ PATH: tmp() });
    for (const args of [["--head=green-capstone"], ["--pr=7"]]) {
      r = await gate(tmp(), ...args, ...recording(file));
      expect(r.code, args[0]).toBe(80);
      expect(r.json, args[0]).toMatchObject({ next: null });
    }
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
  });

  describe("--validated carry-forward (17)", { timeout: localLimit(20_000) }, () => {
    /** Tags double as fixture SHAs: green-capstone / failed are the validated commit. */
    const carryTemplate = repoTemplates((repo) => {
      gitInit(repo);
      fs.mkdirSync(path.join(repo, "src"));
      fs.mkdirSync(path.join(repo, "docs/plans/202610/logs/452g"), { recursive: true });
      fs.writeFileSync(path.join(repo, "src/a.ts"), "a\n");
      fs.writeFileSync(path.join(repo, "docs/architecture.md"), "a\n");
      gitIn(repo, "add", "-A");
      gitIn(repo, "commit", "-q", "-m", "code");
      gitIn(repo, "tag", "green-capstone");
      gitIn(repo, "tag", "failed");
      fs.appendFileSync(path.join(repo, "docs/architecture.md"), "b\n");
      fs.writeFileSync(path.join(repo, "docs/plans/202610/logs/452g/ship-summary.md"), "s\n");
      gitIn(repo, "add", "-A");
      gitIn(repo, "commit", "-q", "-m", "docs [skip ci]");
      gitIn(repo, "tag", "book-head");
      fs.appendFileSync(path.join(repo, "src/a.ts"), "b\n");
      gitIn(repo, "add", "-A");
      gitIn(repo, "commit", "-q", "-m", "code2");
      gitIn(repo, "tag", "code-head");
      return {};
    });
    const carryRepo = () => carryTemplate().root;
    const FID = ["--month=202610", "--fid=452g"];

    it("bookkeeping-only commits on a green head pass without CI at the head", async () => {
      fixtureGh();
      const r = await gate(carryRepo(), "--head=book-head", "--validated=green-capstone", ...FID);
      expect(r.code).toBe(0);
      expect(r.err).toContain("bookkeeping only");
      expect(r.json).toMatchObject({ head: "green-capstone", mergeHead: "book-head" });
    });

    it("a source change past the validated head refuses (17) and names the path", async () => {
      fixtureGh();
      const r = await gate(carryRepo(), "--head=code-head", "--validated=green-capstone", ...FID);
      expect(r.code).toBe(17);
      expect(r.err).toContain("src/a.ts");
      expect(r.err).toContain("required head:  code-head");
      expect(r.json.nonBookkeepingPaths).toEqual(["src/a.ts"]);
    });

    it("the validated sha's own CI still has to be green (failed -> 12)", async () => {
      fixtureGh();
      const r = await gate(carryRepo(), "--head=book-head", "--validated=failed", ...FID);
      expect(r.code).toBe(12);
      expect(r.err).toContain("required head:  failed");
    });

    it("--validated equal to --head is the plain head check", async () => {
      fixtureGh();
      expect((await gate(tmp(), "--head=green-capstone", "--validated=green-capstone")).code).toBe(
        0,
      );
    });

    it("--validated without --month / --fid is a usage error (2)", async () => {
      fixtureGh();
      expect((await gate(carryRepo(), "--head=book-head", "--validated=green-capstone")).code).toBe(
        2,
      );
    });

    it("a validated sha that is not an ancestor refuses (17)", async () => {
      fixtureGh();
      const repo = carryRepo();
      const r = await gate(repo, "--head=green-capstone", "--validated=book-head", ...FID);
      expect(r.code).toBe(17);
      expect(r.err).toContain("not an ancestor");
    });
  });
});

// ---------------------------------------------------------------------------
// bkit runs mirror
// ---------------------------------------------------------------------------

describe("bkit runs mirror", () => {
  const gateResult = (code: number): GateResult => ({
    code,
    passed: code === 0,
    overridden: false,
    head: "abc123",
    mergeHead: "abc123",
    testedHead: null,
    runId: null,
    runUrl: null,
    conclusion: null,
    capstone: "bkit-tests-check",
    ciWorkflow: "ci.yml",
    repo: "example/example",
    skippedLanes: [],
    nonBookkeepingPaths: [],
    failedSteps: [],
    regenerable: false,
    reason: `fake gate exit ${code}`,
  });

  /** Replays one gate code per poll; the clock advances one minute per poll. */
  async function mirror(
    codes: number[],
    opts: { absentMinutes?: number; maxMinutes?: number } = {},
  ) {
    const logs: string[] = [];
    let calls = 0;
    let minute = 0;
    const r = await mirrorPushRun(
      {
        head: "abc123",
        branch: "dev",
        absentMinutes: opts.absentMinutes ?? 10,
        maxMinutes: opts.maxMinutes ?? 170,
        intervalS: 0,
      },
      {
        gate: () => gateResult(codes[Math.min(calls++, codes.length - 1)]!),
        sleep: async () => {
          minute++;
          return 0;
        },
        now: () => minute * 60000,
        log: (m) => logs.push(m),
      },
    );
    return { ...r, calls, log: logs.join("\n") };
  }

  it("green push run capstone -> 0", async () => {
    const r = await mirror([0]);
    expect(r.code).toBe(0);
    expect(r.log).toContain("passed its capstone");
  });

  it("waits through in-progress polls, then mirrors green", async () => {
    const r = await mirror([11, 11, 11, 0]);
    expect(r.code).toBe(0);
    expect(r.calls).toBe(4);
  });

  it("waits through in-progress polls, then mirrors red (1)", async () => {
    const r = await mirror([11, 11, 12]);
    expect(r.code).toBe(1);
    expect(r.log).toContain("not green (gate exit 12)");
  });

  it.each([
    [12, "red"],
    [15, "cancelled"],
    [13, "capstone absent"],
    [16, "required lane skipped"],
    [7, "unknown gate exit (never a pass)"],
  ])("gate %i (%s) -> 1 with the gate's reason", async (code) => {
    const r = await mirror([code]);
    expect(r.code).toBe(1);
    expect(r.log).toContain(`fake gate exit ${code}`);
  });

  it("no push run past the absent window -> 3 naming [skip ci]; a superseded answer (14) counts as absent", async () => {
    const r = await mirror([10], { absentMinutes: 0 });
    expect(r.code).toBe(3);
    expect(r.log).toContain("[skip ci]");
    expect((await mirror([14], { absentMinutes: 0 })).code).toBe(3);
  });

  it("no push run yet inside the absent window keeps waiting", async () => {
    const r = await mirror([10, 10, 0], { absentMinutes: 10 });
    expect(r.code).toBe(0);
    expect(r.calls).toBe(3);
  });

  it("still in progress at --max-minutes -> 4", async () => {
    const r = await mirror([11], { maxMinutes: 0 });
    expect(r.code).toBe(4);
    expect(r.log).toContain("still not finished");
  });

  it("two API errors are retried; the third in a row -> 20", async () => {
    expect((await mirror([20, 20, 0])).code).toBe(0);
    expect((await mirror([20, 20, 20])).code).toBe(20);
  });

  /** A gh that records its argv, then answers from the fixture stub. */
  function recordingGh() {
    const bin = tmp();
    const calls = path.join(bin, "calls");
    dispatchTo(
      path.join(bin, "gh"),
      `printf '%s\\n' "$*" >> "${calls}"\nexec "${FIXTURE_GH}" "$@"\n`,
    );
    env({ PATH: `${bin}:${process.env.PATH}` });
    return () => (fs.existsSync(calls) ? fs.readFileSync(calls, "utf-8") : "");
  }

  it("asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate", async () => {
    const calls = recordingGh();
    env({ BKIT_SHIP_GATE_OVERRIDE: "release-push-red-pr-green" });
    const r = await cli(tmp(), [
      "mirror",
      "--head=release-push-red-pr-green",
      "--repo=example/example",
      "--interval-s=0",
    ]);
    expect(r.code).toBe(1);
    expect(r.json.passed).toBe(false);
    expect(calls()).toContain("runs?head_sha=release-push-red-pr-green&event=push");
  });

  it("asks the gate for the push run on dev at the PR head, in the named repo", async () => {
    const calls = recordingGh();
    const r = await cli(tmp(), [
      "mirror",
      "--head=release-pr-only",
      "--repo=example/example",
      "--interval-s=0",
      "--absent-minutes=0",
    ]);
    expect(r.code).toBe(3);
    const log = calls();
    // Head, event and repo reach the run query; no run at the head sends the
    // superseded-head probe to the default branch, dev.
    expect(log).toContain(
      "api /repos/example/example/actions/workflows/bkit-ci.yml/runs?head_sha=release-pr-only&event=push",
    );
    expect(log).toContain(
      "api /repos/example/example/actions/workflows/bkit-ci.yml/runs?branch=dev&status=success&per_page=1&event=push",
    );
    expect(log).not.toContain("repo view");
  });

  it("e2e: green push run beside the PR's own in-flight run -> 0", async () => {
    fixtureGh();
    const r = await cli(tmp(), [
      "mirror",
      "--head=release-push-green",
      "--repo=example/example",
      "--interval-s=0",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ passed: true, gateCode: 0, polls: 1 });
  });

  it("e2e: a red push run is not masked by a newer green PR run -> 1", async () => {
    fixtureGh();
    const r = await cli(tmp(), [
      "mirror",
      "--head=release-push-red-pr-green",
      "--repo=example/example",
      "--interval-s=0",
    ]);
    expect(r.code).toBe(1);
    expect(r.err).toContain("FAILURE");
  });

  it("e2e: only the PR's own run exists -> absent, not in progress (3)", async () => {
    fixtureGh();
    const r = await cli(tmp(), [
      "mirror",
      "--head=release-pr-only",
      "--repo=example/example",
      "--interval-s=0",
      "--absent-minutes=0",
    ]);
    expect(r.code).toBe(3);
  });

  it("usage: missing --head or a non-numeric minute value exits 2", async () => {
    expect((await cli(tmp(), ["mirror"])).code).toBe(2);
    expect((await cli(tmp(), ["mirror", "--head="])).code).toBe(2);
    expect((await cli(tmp(), ["mirror", "--head=abc123", "--max-minutes=soon"])).code).toBe(2);
  });
});

// ---------------------------------------------------------------------------
// Polling: bkit runs wait
// ---------------------------------------------------------------------------

const ok = (stdout: string): GhResult => ({ ok: true, stdout, stderr: "", missing: false });
const fail: GhResult = { ok: false, stdout: "", stderr: "HTTP 500", missing: false };
const rollup = (...checks: Array<string | Record<string, unknown>>) =>
  ok(
    JSON.stringify({
      statusCheckRollup: checks.map((c) =>
        typeof c === "string" ? { name: c, status: "QUEUED" } : c,
      ),
    }),
  );

/** A gh whose `pr view` answers come from `replies` in order (the last repeats). */
function sequenceGh(replies: GhResult[], others: Record<string, GhResult> = {}) {
  const calls: string[][] = [];
  let i = 0;
  const gh: Gh = (args) => {
    calls.push(args);
    const key = `${args[0]} ${args[1]}`;
    if (key === "pr view") return replies[Math.min(i++, replies.length - 1)]!;
    return others[key] ?? fail;
  };
  return { gh, calls };
}

/** A fake gh executable: per `<cmd> <sub>` key, replies `<key>.1`, `<key>.2`, ... then `<key>`; `EXIT:n` exits n. */
function fakeGhBin(replies: Record<string, string>) {
  const dir = tmp("bkit-fake-gh-");
  for (const [name, body] of Object.entries(replies)) fs.writeFileSync(path.join(dir, name), body);
  const script = path.join(dir, "response.sh");
  fs.writeFileSync(
    script,
    [
      "#!/bin/sh",
      `d="${dir}"; key="$1-$2"`,
      `printf '%s\\n' "$*" >> "$d/calls"`,
      `n=$(( $(cat "$d/$key.n" 2>/dev/null || echo 0) + 1 )); echo "$n" > "$d/$key.n"`,
      `f="$d/$key.$n"; [ -f "$f" ] || f="$d/$key"`,
      `[ -f "$f" ] || exit 1`,
      `case "$(head -n 1 "$f")" in EXIT:*) exit "$(head -n 1 "$f" | cut -d: -f2)" ;; esac`,
      `cat "$f"`,
    ].join("\n"),
  );
  fs.symlinkSync(FIXTURE_GH, path.join(dir, "gh"));
  env({ PATH: `${dir}:${process.env.PATH}`, BKIT_FAKE_TOOL_SCRIPT: script });
  return { calls: () => fs.readFileSync(path.join(dir, "calls"), "utf-8") };
}

const instant = async (ms: number) => ms;
const noLog = () => undefined;

/** Where a run's status log lives: the only place `status invocation` binds a run to. */
const RUN_STATUS = "docs/plans/202611/logs/1-x/status.jsonl";

/** Seed a build run's status log in `cwd` and issue an engine invocation bound to it. */
async function issueInvocation(cwd: string) {
  const status = path.join(cwd, RUN_STATUS);
  fs.mkdirSync(path.dirname(status), { recursive: true });
  fs.writeFileSync(
    status,
    `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" })}\n`,
  );
  const out: string[] = [];
  const code = await runCommand(
    [
      "status",
      "invocation",
      "--workflow=build",
      "--step=build-close-workflow",
      `--file=${RUN_STATUS}`,
      "--host=claude",
      "--configured-model=sonnet",
      "--json",
    ],
    COMMANDS,
    {
      classicVerbs: new Set(["status"]),
      cwd,
      io: { stdout: (t) => out.push(t), stderr: () => {} },
    },
  );
  expect(code).toBe(0);
  const id = (JSON.parse(out.join("")) as { invocation: string }).invocation;
  return { status, id };
}

/** The saved-state options a dispatch gate resumes from. */
const handoffAt = (status: string) => ({
  statusPath: status,
  operation: "ci-retrigger:test",
  workflow: "build",
});

/** A fake sleep: the first `onTime` calls return on time, every later one overshoots by 6 s. */
function sleepBlockedAfter(onTime: number) {
  let sleeps = 0;
  return async (ms: number) => (++sleeps > onTime ? ms + 6000 : ms);
}

describe("bkit runs wait", () => {
  const prTarget = {
    kind: "pr-present" as const,
    pr: "7",
    ciWorkflow: "ci.yml",
    namespace: "bkit-tests",
  };

  it("the dispatch probe matches the capstone's lane namespace, case-insensitive, by name or context", () => {
    expect(checkNamespace("bkit-tests-check")).toBe("bkit-tests");
    expect(checkNamespace("gate")).toBe("gate");
    const { gh } = sequenceGh([rollup("Vercel", "renovate")]);
    expect(pollOnce(prTarget, gh).state).toBe("none");
    expect(pollOnce(prTarget, sequenceGh([rollup("BKIT-TESTS-unit")]).gh).state).toBe("found");
    expect(pollOnce(prTarget, sequenceGh([rollup({ context: "bkit-tests-check" })]).gh).state).toBe(
      "found",
    );
    // A custom capstone moves the namespace: bkit's own lanes no longer count.
    const custom = { ...prTarget, namespace: checkNamespace("app-tests-check") };
    expect(pollOnce(custom, sequenceGh([rollup("bkit-tests-unit")]).gh).state).toBe("none");
    expect(pollOnce(custom, sequenceGh([rollup("app-tests-unit")]).gh).state).toBe("found");
  });

  it("is bounded: ceil(budget / interval) attempts, no sleep after the last", async () => {
    const { gh, calls } = sequenceGh([rollup()]);
    const slept: number[] = [];
    const w = await waitLoop(
      { budgetS: 60, intervalS: 10, once: false },
      () => pollOnce(prTarget, gh),
      async (ms) => (slept.push(ms), ms),
      noLog,
    );
    expect(w).toMatchObject({ result: "none", attempts: 6, elapsedS: 50, allErrored: false });
    expect(calls).toHaveLength(6);
    expect(slept).toHaveLength(5);
  });

  it("found stops polling; every poll erroring is err with allErrored", async () => {
    const second = sequenceGh([rollup(), rollup("bkit-tests-unit")]).gh;
    const found = await waitLoop(
      { budgetS: 60, intervalS: 10, once: false },
      () => pollOnce(prTarget, second),
      instant,
      noLog,
    );
    expect(found.result).toBe("found");
    const errs = await waitLoop(
      { budgetS: 30, intervalS: 10, once: false },
      () => pollOnce(prTarget, sequenceGh([fail]).gh),
      instant,
      noLog,
    );
    expect(errs).toMatchObject({ result: "err", attempts: 3, allErrored: true });
  });

  it("a sleep that overruns its window is blocked: hand the poll to the agent", async () => {
    const w = await waitLoop(
      { budgetS: 60, intervalS: 10, once: false },
      () => pollOnce(prTarget, sequenceGh([rollup()]).gh),
      async (ms) => ms + 6000,
      noLog,
    );
    expect(w).toMatchObject({ result: "err", blocked: true, attempts: 1 });
  });

  it("PR completed = no open checks; run targets are head-anchored", () => {
    const done = { ...prTarget, kind: "pr-completed" as const };
    expect(
      pollOnce(done, sequenceGh([rollup({ name: "a", status: "IN_PROGRESS" })]).gh).state,
    ).toBe("none");
    expect(pollOnce(done, sequenceGh([rollup({ context: "x", state: "PENDING" })]).gh).state).toBe(
      "none",
    );
    expect(
      pollOnce(
        done,
        sequenceGh([rollup({ name: "a", status: "COMPLETED" }, { state: "SUCCESS" })]).gh,
      ),
    ).toEqual({ state: "found", checks: 2 });
    const runs = ok(
      JSON.stringify([
        { headSha: "new", status: "in_progress", conclusion: "" },
        { headSha: "old", status: "completed", conclusion: "success" },
      ]),
    );
    const runGh: Gh = () => runs;
    const run = {
      kind: "run-completed" as const,
      head: "new",
      branch: "feat/x",
      ciWorkflow: "ci.yml",
      namespace: "",
    };
    // A completed run at a superseded head must not pass the completion poll.
    expect(pollOnce(run, runGh).state).toBe("none");
    expect(pollOnce({ ...run, head: "old" }, runGh)).toEqual({
      state: "found",
      conclusion: "success",
    });
    expect(pollOnce({ ...run, kind: "run-present" }, runGh).state).toBe("found");
  });

  const ROLLUP = (...names: string[]) =>
    JSON.stringify({ statusCheckRollup: names.map((name) => ({ name, status: "QUEUED" })) });

  it("CLI: found exits 0; --once not found exits 81 (end the turn, call again)", async () => {
    fakeGhBin({ "pr-view": ROLLUP("bkit-tests-static") });
    const r = await cli(tmp(), ["wait", "--pr=7"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ result: "found", target: "pr-present", attempts: 1 });
    fakeGhBin({ "pr-view": ROLLUP("vercel") });
    const once = await cli(tmp(), ["wait", "--pr=7", "--once"]);
    expect(once.code).toBe(81);
    expect(once.json).toMatchObject({ result: "none", attempts: 1 });
  });

  it("CLI: the run probe reads the configured CI workflow, and --dispatch-if-absent triggers it", async () => {
    const gh = fakeGhBin({ "run-list": "[]", "workflow-run": "" });
    const cwd = tmp();
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({ bkit: { testing: { ciWorkflow: "build.yml" } } }),
    );
    const r = await cli(cwd, [
      "wait",
      "--head=abc",
      "--branch=feat/x",
      "--budget-s=1",
      "--interval-s=1",
      "--dispatch-if-absent",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ result: "none", dispatched: true });
    expect(gh.calls()).toContain("run list --branch feat/x --workflow build.yml");
    expect(gh.calls()).toContain("workflow run build.yml --ref feat/x");
    expect(gh.calls()).not.toContain("ci.yml");
  });

  it("CLI: a failed gh workflow run exits 5", async () => {
    fakeGhBin({ "run-list": "[]", "workflow-run": "EXIT:1" });
    const r = await cli(tmp(), [
      "wait",
      "--head=abc",
      "--branch=feat/x",
      "--budget-s=1",
      "--interval-s=1",
      "--dispatch-if-absent",
    ]);
    expect(r.code).toBe(5);
  });

  it("CLI: gh not on PATH exits 80; budget exhausted exits 1", async () => {
    const original = process.env.PATH;
    env({ PATH: tmp() });
    expect((await cli(tmp(), ["wait", "--pr=7"])).code).toBe(80);
    env({ PATH: original });
    fakeGhBin({ "pr-view": ROLLUP() });
    const r = await cli(tmp(), ["wait", "--pr=7", "--budget-s=2", "--interval-s=1"]);
    expect(r.code).toBe(1);
    // Two polls, one real sleep between them: the last poll is not followed by a wasted sleep.
    expect(r.json).toMatchObject({ result: "none", attempts: 2, elapsedS: 1, allErrored: false });
  });

  it("CLI: usage errors exit 2", async () => {
    const cwd = tmp();
    expect((await cli(cwd, ["wait"])).code).toBe(2);
    // An empty PR number fails closed before any poll.
    expect((await cli(cwd, ["wait", "--pr="])).code).toBe(2);
    expect((await cli(cwd, ["wait", "--pr=1", "--head=a"])).code).toBe(2);
    expect((await cli(cwd, ["wait", "--head=a"])).code).toBe(2);
    expect((await cli(cwd, ["wait", "--pr=1", "--until=soon"])).code).toBe(2);
    expect((await cli(cwd, ["wait", "--pr=1", "--interval-s=0"])).code).toBe(2);
    expect((await cli(cwd, ["wait", "--pr=1", "--dispatch-if-absent"])).code).toBe(2);
    const probeOnce = ["wait", "--head=a", "--branch=b", "--once", "--dispatch-if-absent"];
    expect((await cli(cwd, probeOnce)).code).toBe(2);
  });
});

// ---------------------------------------------------------------------------
// CI-Dispatch Gate: bkit runs dispatch
// ---------------------------------------------------------------------------

describe("bkit runs dispatch", { timeout: localLimit(20_000) }, () => {
  type CloseOptions = { headMessage?: string; ciFile?: boolean; capstone?: string };
  const closeTemplate = repoTemplates((root, opts: CloseOptions) => {
    const remote = path.join(root, "remote.git");
    const cwd = path.join(root, "work");
    gitInit(remote, "--bare");
    gitInit(cwd, "-b", "feat/1-x");
    gitIn(cwd, "config", "user.email", "t@t");
    gitIn(cwd, "config", "user.name", "t");
    if (opts.ciFile) {
      fs.mkdirSync(path.join(cwd, ".github/workflows"), { recursive: true });
      fs.writeFileSync(path.join(cwd, ".github/workflows/bkit-ci.yml"), "name: bkit-ci\n");
    }
    if (opts.capstone) {
      fs.writeFileSync(
        path.join(cwd, "package.json"),
        JSON.stringify({ bkit: { testing: { ciCapstone: opts.capstone } } }),
      );
    }
    gitIn(cwd, "add", "-A");
    gitIn(
      cwd,
      "commit",
      "-q",
      "--allow-empty",
      "-m",
      opts.headMessage ?? "chore(1-x): close-workflow",
    );
    gitIn(cwd, "remote", "add", "origin", remote);
    gitIn(cwd, "push", "-q", "-u", "origin", "feat/1-x");
    return {};
  });
  /** A feature branch pushed to a bare remote, its head the close-workflow commit. */
  function closeRepo(opts: CloseOptions = {}) {
    const { root } = closeTemplate(opts);
    const remote = path.join(root, "remote.git");
    const cwd = path.join(root, "work");
    const remoteHead = () => gitIn(remote, "rev-parse", "feat/1-x");
    return { cwd, remoteHead };
  }

  /** A pre-push hook that refuses every push — the mandated-gate-failed shape. */
  function failingPushHook(cwd: string) {
    const hook = path.join(cwd, ".git", "hooks", "pre-push");
    fs.mkdirSync(path.dirname(hook), { recursive: true });
    dispatchTo(hook, "echo 'pre-push gate refused' >&2\nexit 1\n");
  }

  /** The gate's options; its saved state lives beside the checkout, one file per repo. */
  const base = (cwd: string, status = path.join(path.dirname(cwd), "status.jsonl")) => ({
    cwd,
    pr: "7",
    fid: "1-x",
    autoRouteSuffix: "",
    budgetS: 60,
    intervalS: 10,
    handoff: handoffAt(status),
  });
  /** The owner/repo the gate saved its target under (here derived from the local origin path). */
  const savedRepo = (status: string) =>
    fs
      .readFileSync(status, "utf-8")
      .split("\n")
      .filter((l) => l.includes('"ci-handoff"'))
      .map((l) => JSON.parse(l) as { target: { repo: string } })[0]?.target.repo;
  /** What a turn loop records after a hand-off, through the real `runs handoff` command. */
  const turnLoop = (
    r: { cwd: string; status: string; id: string },
    head: string,
    result: string,
    polls: number,
  ) =>
    cli(r.cwd, [
      "handoff",
      `--invocation=${r.id}`,
      `--repo=${savedRepo(r.status)}`,
      "--pr=7",
      `--head=${head}`,
      "--branch=feat/1-x",
      `--result=${result}`,
      `--polls=${polls}`,
    ]);
  const quiet = { sleep: instant, log: noLog };
  const NONE = rollup("vercel");
  const FOUND = rollup("bkit-tests-unit");

  it("dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger", async () => {
    const { cwd } = closeRepo();
    const head = gitIn(cwd, "rev-parse", "HEAD");
    const r = await ciDispatchGate(base(cwd), { gh: sequenceGh([NONE, FOUND]).gh, ...quiet });
    expect(r.ciDispatch).toEqual({ outcome: "dispatched", head, attempts: 2, retrigger: false });
    expect(gitIn(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("self-healed: one clean re-trigger commit is pushed, the re-poll finds the run", async () => {
    const { cwd, remoteHead } = closeRepo();
    const before = gitIn(cwd, "rev-parse", "HEAD");
    const { gh } = sequenceGh([NONE, NONE, NONE, NONE, NONE, NONE, FOUND]);
    const r = await ciDispatchGate(
      {
        ...base(cwd),
        autoRouteSuffix: " bkit [auto route]",
      },
      { gh, ...quiet },
    );
    const head = gitIn(cwd, "rev-parse", "HEAD");
    expect(head).not.toBe(before);
    expect(gitIn(cwd, "log", "-1", "--format=%s")).toBe("chore(1-x): re-trigger bkit [auto route]");
    expect(remoteHead()).toBe(head);
    expect(r.ciDispatch).toEqual({ outcome: "self-healed", head, attempts: 7, retrigger: true });
  });

  it("a failed re-trigger push names the cause in the log", async () => {
    const { cwd } = closeRepo();
    failingPushHook(cwd);
    const logs: string[] = [];
    const r = await ciDispatchGate(base(cwd), {
      gh: sequenceGh([NONE, NONE, NONE, NONE, NONE, NONE, FOUND]).gh,
      sleep: instant,
      log: (m) => logs.push(m),
    });
    expect(r).toMatchObject({ phase: "repoll", handoff: 6, ciDispatch: null });
    expect(logs.join("\n")).toContain("pre-push gate refused");
  });

  it("a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit", async () => {
    const { cwd, remoteHead } = closeRepo();
    failingPushHook(cwd);
    const before = gitIn(cwd, "rev-list", "--count", "HEAD");
    const tip = remoteHead();
    const r = await ciDispatchGate(base(cwd), {
      gh: sequenceGh([NONE, NONE, NONE, NONE, NONE, NONE, FOUND]).gh,
      ...quiet,
    });
    expect(r).toMatchObject({ phase: "repoll", handoff: 6, ciDispatch: null });
    expect(remoteHead()).toBe(tip);
    const made = gitIn(cwd, "rev-parse", "HEAD");
    // The saved checkpoint names the commit already made: the re-run pushes it, it makes no other.
    fs.rmSync(path.join(cwd, ".git", "hooks", "pre-push"));
    const again = await ciDispatchGate(base(cwd), { gh: sequenceGh([FOUND]).gh, ...quiet });
    expect(again.ciDispatch).toMatchObject({ outcome: "self-healed", head: made, retrigger: true });
    expect(Number(gitIn(cwd, "rev-list", "--count", "HEAD"))).toBe(Number(before) + 1);
    expect(remoteHead()).toBe(made);
  });

  it("no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run", async () => {
    const bare = closeRepo();
    const r = await ciDispatchGate(base(bare.cwd), { gh: sequenceGh([NONE]).gh, ...quiet });
    expect(r.ciDispatch).toMatchObject({ outcome: "no-ci", retrigger: true, attempts: 12 });
    expect(r.ciDispatch?.reason).toBeUndefined();

    const declared = closeRepo({ ciFile: true });
    const d = await ciDispatchGate(base(declared.cwd), { gh: sequenceGh([NONE]).gh, ...quiet });
    expect(d.ciDispatch).toMatchObject({ outcome: "unresolved", reason: "ci-declared-no-run" });
  });

  it("self-heal is capped at one re-trigger, and nothing is pushed after the verdict", async () => {
    const { cwd, remoteHead } = closeRepo({ ciFile: true });
    const start = gitIn(cwd, "rev-list", "--count", "HEAD");
    const r = await ciDispatchGate(base(cwd), { gh: sequenceGh([NONE]).gh, ...quiet });
    expect(r.ciDispatch?.outcome).toBe("unresolved");
    expect(Number(gitIn(cwd, "rev-list", "--count", "HEAD"))).toBe(Number(start) + 1);
    expect(remoteHead()).toBe(r.head);
  });

  it("timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head", async () => {
    const { cwd } = closeRepo({ headMessage: "chore(1-x): close-workflow bkit [skip ci]" });
    const before = gitIn(cwd, "rev-parse", "HEAD");
    const r = await ciDispatchGate(base(cwd), { gh: sequenceGh([NONE]).gh, ...quiet });
    expect(r.ciDispatch).toMatchObject({
      outcome: "unresolved",
      reason: "timeout-dirty",
      retrigger: false,
    });
    expect(gitIn(cwd, "rev-parse", "HEAD")).toBe(before);
  });

  it("gh-error: every poll errored", async () => {
    const { cwd } = closeRepo();
    const r = await ciDispatchGate(base(cwd), { gh: sequenceGh([fail]).gh, ...quiet });
    expect(r.ciDispatch).toMatchObject({ outcome: "unresolved", reason: "gh-error", attempts: 6 });
  });

  it("retrigger-suppressed maps to unresolved only, never no-ci", async () => {
    const { cwd } = closeRepo();
    const r = await ciDispatchGate(
      { ...base(cwd), autoRouteSuffix: " [skip ci]" },
      { gh: sequenceGh([NONE]).gh, ...quiet },
    );
    expect(r.ciDispatch).toMatchObject({ outcome: "unresolved", reason: "retrigger-suppressed" });
  });

  it("a re-poll that only errored is gh-error, not a no-ci pass", async () => {
    const { cwd } = closeRepo();
    const replies = [NONE, NONE, NONE, NONE, NONE, NONE, fail];
    const r = await ciDispatchGate(base(cwd), { gh: sequenceGh(replies).gh, ...quiet });
    expect(r.ciDispatch).toMatchObject({
      outcome: "unresolved",
      reason: "gh-error",
      retrigger: true,
    });
  });

  /** A blocked first poll: the gate hands the poll to the agent (81) after one attempt. */
  async function blockedFirstPoll() {
    const { cwd } = closeRepo();
    const { status, id } = await issueInvocation(cwd);
    const blocked = await ciDispatchGate(base(cwd, status), {
      gh: sequenceGh([NONE]).gh,
      sleep: async (ms) => ms + 6000,
      log: noLog,
    });
    expect(blocked).toMatchObject({ phase: "poll", handoff: 81, ciDispatch: null, attempts: 1 });
    return { cwd, status, id, head: blocked.head };
  }

  it("a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched", async () => {
    const { cwd, status, id, head } = await blockedFirstPoll();
    expect((await turnLoop({ cwd, status, id }, head, "pending", 1)).json).toMatchObject({
      nextAction: "verdict",
      outcome: "dispatched",
    });
    // gh only errors now: the verdict comes from the saved find, not from a new poll.
    const found = await ciDispatchGate(base(cwd, status), { gh: sequenceGh([fail]).gh, ...quiet });
    expect(found.ciDispatch).toMatchObject({ outcome: "dispatched", attempts: 2 });
  });

  it("a turn loop that saw no run goes on to the same self-heal, not straight to unresolved", async () => {
    const { cwd, status, id, head } = await blockedFirstPoll();
    expect((await turnLoop({ cwd, status, id }, head, "none", 5)).json).toMatchObject({
      attempts: 6,
      nextAction: "retrigger",
    });
    const none = await ciDispatchGate(base(cwd, status), { gh: sequenceGh([FOUND]).gh, ...quiet });
    expect(none.ciDispatch).toMatchObject({ outcome: "self-healed", retrigger: true, attempts: 7 });
  });

  it("a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit", async () => {
    const { cwd } = closeRepo();
    const { status, id } = await issueInvocation(cwd);
    const r = await ciDispatchGate(base(cwd, status), {
      gh: sequenceGh([NONE]).gh,
      // The first poll's five sleeps return on time; the re-poll's first sleep is blocked.
      sleep: sleepBlockedAfter(5),
      log: noLog,
    });
    expect(r).toMatchObject({ phase: "repoll", handoff: 81, retrigger: true, attempts: 7 });
    const count = gitIn(cwd, "rev-list", "--count", "HEAD");
    expect((await turnLoop({ cwd, status, id }, r.head, "pending", 1)).json).toMatchObject({
      phase: "repoll",
      outcome: "self-healed",
    });
    const again = await ciDispatchGate(base(cwd, status), { gh: sequenceGh([fail]).gh, ...quiet });
    expect(again.ciDispatch).toMatchObject({
      outcome: "self-healed",
      attempts: 8,
      retrigger: true,
    });
    expect(gitIn(cwd, "rev-list", "--count", "HEAD")).toBe(count);
  });

  it("the probe namespace follows bkit.testing.ciCapstone", async () => {
    const { cwd } = closeRepo({ capstone: "app-tests-check" });
    const r = await ciDispatchGate(base(cwd), {
      gh: sequenceGh([rollup("app-tests-unit")]).gh,
      ...quiet,
    });
    expect(r.ciDispatch?.outcome).toBe("dispatched");
  });

  it("CLI: verdict JSON, body scan, exit codes", async () => {
    const { cwd } = closeRepo();
    const { id } = await issueInvocation(cwd);
    fakeGhBin({ "pr-view": ROLLUP_FOUND, "pr-list": '[{"number":7}]' });
    const r = await cli(cwd, ["dispatch", "--fid=1-x", `--invocation=${id}`]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      ciDispatch: { outcome: "dispatched", attempts: 1, retrigger: false },
      phase: "done",
      pr: "7",
      scanResult: "clean",
    });

    gitIn(cwd, "commit", "-q", "--allow-empty", "-m", "squash subject\n\n* wip bkit [skip ci]");
    const dirty = await cli(cwd, ["dispatch", "--fid=1-x", "--pr=7", `--invocation=${id}`]);
    expect(dirty.code).toBe(4);
    expect(dirty.json.scanResult).toBe("skip-token-found");
  });

  it("CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80", async () => {
    const { cwd } = closeRepo();
    const { id } = await issueInvocation(cwd);
    fakeGhBin({ "pr-view": "EXIT:1" });
    const r = await cli(cwd, [
      "dispatch",
      "--fid=1-x",
      "--pr=7",
      "--budget-s=1",
      "--interval-s=1",
      `--invocation=${id}`,
    ]);
    expect(r.code).toBe(1);
    expect(r.json.ciDispatch).toMatchObject({ outcome: "unresolved", reason: "gh-error" });
    expect(r.json.scanResult).toBeNull();
    // git stays reachable; only gh is gone.
    const bin = tmp();
    const realGit = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
    fs.symlinkSync(realGit, path.join(bin, "git"));
    env({ PATH: bin });
    expect((await cli(cwd, ["dispatch", "--fid=1-x", `--invocation=${id}`])).code).toBe(80);
  });

  it("CLI: dispatch without a run's invocation is refused, and nothing is polled or committed", async () => {
    const { cwd } = closeRepo();
    const fake = fakeGhBin({ "pr-view": ROLLUP_FOUND });
    const head = gitIn(cwd, "rev-parse", "HEAD");
    const r = await cli(cwd, ["dispatch", "--fid=1-x", "--pr=7"]);
    expect(r.code).toBe(2);
    expect(r.err).toContain("--invocation");
    // No gh call at all: the calls log is never created.
    expect(() => fake.calls()).toThrow();
    expect(gitIn(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it.each(["--poll-result=found", "--attempts=3", "--all-errored", "--retriggered"])(
    "CLI: %s is not a dispatch flag: a turn loop records what it saw with runs handoff",
    async (flag) => {
      const { cwd } = closeRepo();
      const { status, id } = await issueInvocation(cwd);
      const before = fs.readFileSync(status, "utf-8");
      const r = await cli(cwd, ["dispatch", "--fid=1-x", "--pr=7", `--invocation=${id}`, flag]);
      expect(r.code).toBe(2);
      expect(fs.readFileSync(status, "utf-8")).toBe(before);
    },
  );
});

describe(
  "bkit runs dispatch on dev (a debug run in place)",
  { timeout: localLimit(30_000) },
  () => {
    const FID = "1-x";

    /**
     * A clone on `dev` of a bare origin: one pushed base commit, a foreign local commit,
     * then (with `record`) a shared-checkout record and one commit the run made.
     */
    const devTemplate = repoTemplates((root, o: { record: boolean }) => {
      const remote = path.join(root, "remote.git");
      const cwd = path.join(root, "work");
      gitInit(remote, "--bare", "-b", "dev");
      gitInit(cwd, "-b", "dev");
      gitIn(cwd, "config", "user.email", "t@t");
      gitIn(cwd, "config", "user.name", "t");
      fs.writeFileSync(
        path.join(cwd, "package.json"),
        JSON.stringify({
          private: true,
          scripts: {
            "bkit:gate:min":
              "node -e \"process.exit(process.env.BKIT_TEST_GATE_RUNNER === '1' ? 0 : 9)\"",
          },
          bkit: { workflows: { worktrees: { install: false } } },
        }),
      );
      gitIn(cwd, "add", "package.json");
      gitIn(cwd, "commit", "-q", "--allow-empty", "-m", "base");
      gitIn(cwd, "remote", "add", "origin", remote);
      gitIn(cwd, "push", "-q", "-u", "origin", "dev");
      gitIn(cwd, "commit", "-q", "--allow-empty", "-m", "foreign local commit");
      if (o.record) writeRecord(cwd, newRecord(cwd, FID, "dev"));
      gitIn(cwd, "commit", "-q", "--allow-empty", "-m", `chore(${FID}): run commit`);
      if (o.record) appendRecordCommit(cwd, FID, gitIn(cwd, "rev-parse", "HEAD"));
      return {};
    });

    function devRepo(o: { record: boolean }) {
      const { root } = devTemplate(o);
      const remote = path.join(root, "remote.git");
      const cwd = path.join(root, "work");
      const remoteTip = () => gitIn(remote, "rev-parse", "dev");
      const remoteLog = () => gitIn(remote, "log", "--format=%s", "dev").split("\n");
      return { root, remote, cwd, remoteTip, remoteLog };
    }

    const gateBase = (cwd: string) => ({
      cwd,
      pr: "7",
      fid: FID,
      autoRouteSuffix: "",
      budgetS: 60,
      intervalS: 10,
      handoff: handoffAt(path.join(path.dirname(cwd), "status.jsonl")),
    });
    const quiet = { sleep: instant, log: noLog };
    const NONE = rollup("vercel");
    const FOUND = rollup("bkit-tests-unit");

    /** A gh whose `run list` is empty for `emptyFor` calls, then shows a run at origin's dev tip. */
    const runAtRemoteTip = (remote: string, emptyFor: number): Gh => {
      let n = 0;
      return (args) => {
        if (args[0] !== "run" || args[1] !== "list") return fail;
        if (++n <= emptyFor) return ok("[]");
        const headSha = gitIn(remote, "rev-parse", "dev");
        return ok(JSON.stringify([{ status: "queued", conclusion: "", headSha }]));
      };
    };

    it("dispatch on dev with a pushed sha and no pr proves the run started", async () => {
      const { cwd, root, remote } = devRepo({ record: true });
      // The pushed sha is a copy the push made on origin; the clone does not have it yet.
      const other = path.join(root, "other");
      gitIn(root, "clone", "-q", "-b", "dev", remote, other);
      gitIn(other, "config", "maintenance.auto", "false");
      gitIn(other, "commit", "-q", "--allow-empty", "-m", `chore(${FID}): landed copy`);
      gitIn(other, "push", "-q", "origin", "dev");
      const sha = gitIn(other, "rev-parse", "HEAD");
      fakeGhBin({
        "pr-list": "[]",
        "run-list": JSON.stringify([{ status: "queued", conclusion: "", headSha: sha }]),
      });
      const { id } = await issueInvocation(cwd);
      const r = await cli(cwd, ["dispatch", `--fid=${FID}`, `--sha=${sha}`, `--invocation=${id}`]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({
        ciDispatch: { outcome: "dispatched", head: sha, retrigger: false },
        phase: "done",
        pr: null,
        head: sha,
        scanResult: "clean",
      });
    });

    /** `runs dispatch` on a gh that never shows a run, so the gate re-triggers once. */
    async function dispatchWithRetrigger(cwd: string) {
      fakeGhBin({ "pr-list": "[]", "run-list": "[]" });
      const { id } = await issueInvocation(cwd);
      return cli(cwd, [
        "dispatch",
        `--fid=${FID}`,
        `--invocation=${id}`,
        "--budget-s=1",
        "--interval-s=1",
      ]);
    }

    it("empty re-trigger via landEmptyOwnCommits emits localDev", async () => {
      const { cwd, remoteTip } = devRepo({ record: true });
      const r = await dispatchWithRetrigger(cwd);
      expect(r.code, r.err).toBe(0);
      // Local dev keeps its foreign commit and both originals; origin holds the two copies.
      expect(r.json.localDev).toMatchObject({ state: "divergent", ahead: 3, behind: 2 });
      expect(r.json.localDev.line).toContain(remoteTip().slice(0, 7));
    });

    it("non-empty re-trigger via pushBranch emits localDev", async () => {
      const { cwd, remote, remoteTip } = devRepo({ record: true });
      fs.writeFileSync(path.join(cwd, "fix.txt"), "fix\n");
      // A landing with content needs a declared full gate.
      const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf-8")) as {
        scripts: Record<string, string>;
      };
      pkg.scripts["bkit:gate:static-unit"] = pkg.scripts["bkit:gate:min"]!;
      fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(pkg));
      gitIn(cwd, "add", "fix.txt", "package.json");
      gitIn(cwd, "commit", "-q", "-m", `fix(${FID}): content`);
      appendRecordCommit(cwd, FID, gitIn(cwd, "rev-parse", "HEAD"));
      const r = await dispatchWithRetrigger(cwd);
      expect(r.code, r.err).toBe(0);
      expect(gitIn(remote, "show", "dev:fix.txt")).toBe("fix");
      expect(r.json.localDev).toMatchObject({ state: "divergent", ahead: 4, behind: 3 });
      expect(r.json.localDev.line).toContain(remoteTip().slice(0, 7));
    });

    it("re-trigger on dev with a record pushes through the own-commit push", async () => {
      const { cwd, remote, remoteTip, remoteLog } = devRepo({ record: true });
      const r = await ciDispatchGate(gateBase(cwd), {
        gh: sequenceGh([NONE, NONE, NONE, NONE, NONE, NONE, FOUND]).gh,
        ...quiet,
      });
      // The foreign local commit never reaches origin; the run's commits do.
      expect(remoteLog()).not.toContain("foreign local commit");
      expect(remoteLog()).toContain(`chore(${FID}): run commit`);
      expect(remoteLog()[0]).toBe(`chore(${FID}): re-trigger`);
      // The gate follows the landed copy, not the local commit it was made as.
      expect(r.ciDispatch).toMatchObject({ outcome: "self-healed", head: remoteTip() });
      expect(r.head).toBe(remoteTip());
      expect(gitIn(remote, "rev-list", "--count", "dev")).toBe("3");
      expect(readRecord(cwd, FID)?.commits).toHaveLength(2);
    });

    it("re-trigger on dev with a record never commits a foreign staged path", async () => {
      const { cwd, remoteLog } = devRepo({ record: true });
      fs.writeFileSync(path.join(cwd, "foreign.txt"), "user work\n");
      gitIn(cwd, "add", "foreign.txt");
      await ciDispatchGate(gateBase(cwd), {
        gh: sequenceGh([NONE, NONE, NONE, NONE, NONE, NONE, FOUND]).gh,
        ...quiet,
      });
      const retrigger = gitIn(cwd, "log", "-1", "--format=%H", "--grep=re-trigger");
      expect(gitIn(cwd, "show", "--name-only", "--format=", retrigger)).toBe("");
      expect(gitIn(cwd, "diff", "--cached", "--name-only")).toBe("foreign.txt");
      expect(remoteLog()).not.toContain("foreign local commit");
    });

    it("dispatch on dev with no pr and a record follows the landed sha through the re-trigger", async () => {
      const { cwd, remote, remoteTip } = devRepo({ record: true });
      const r = await ciDispatchGate(
        { ...gateBase(cwd), pr: null },
        { gh: runAtRemoteTip(remote, 6), ...quiet },
      );
      expect(r.ciDispatch).toMatchObject({
        outcome: "self-healed",
        retrigger: true,
        head: remoteTip(),
      });
      expect(gitIn(remote, "log", "-1", "--format=%s", "dev")).toBe(`chore(${FID}): re-trigger`);
    });

    it("re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path", async () => {
      const { cwd, remoteTip, remoteLog } = devRepo({ record: false });
      const headBefore = gitIn(cwd, "rev-parse", "HEAD");
      const tipBefore = remoteTip();
      const r = await ciDispatchGate(gateBase(cwd), {
        gh: sequenceGh([NONE, NONE, NONE, NONE, NONE, NONE, FOUND]).gh,
        ...quiet,
      });
      expect(r).toMatchObject({ phase: "repoll", handoff: 6 });
      expect(r.ciDispatch).not.toMatchObject({ outcome: "self-healed" });
      expect(gitIn(cwd, "rev-parse", "HEAD")).toBe(headBefore);
      expect(remoteTip()).toBe(tipBefore);
      expect(remoteLog()).not.toContain("foreign local commit");
    });

    it("re-trigger on dev only uses the record of its own FID", async () => {
      const { cwd, remoteTip, remoteLog } = devRepo({ record: true });
      const tipBefore = remoteTip();
      const r = await ciDispatchGate(
        { ...gateBase(cwd), fid: "some-other-run" },
        { gh: sequenceGh([NONE, NONE, NONE, NONE, NONE, NONE, FOUND]).gh, ...quiet },
      );
      expect(r).toMatchObject({ handoff: 6 });
      expect(remoteTip()).toBe(tipBefore);
      expect(remoteLog()).not.toContain("some-other-run");
    });

    it.each(["abc1234", "0123456789abcdef0123456789abcdef0123456"])(
      "dispatch --sha=%s is refused: the CI run is matched on the full 40-hex sha",
      async (sha) => {
        const { cwd } = devRepo({ record: true });
        const { id } = await issueInvocation(cwd);
        const r = await cli(cwd, [
          "dispatch",
          `--fid=${FID}`,
          `--sha=${sha}`,
          `--invocation=${id}`,
        ]);
        expect(r.code).toBe(2);
        expect(r.err).toContain("--sha must be the full 40-hex-digit commit sha");
      },
    );
  },
);

const ROLLUP_FOUND = JSON.stringify({
  statusCheckRollup: [{ name: "bkit-tests-unit", status: "QUEUED" }],
});

// ---------------------------------------------------------------------------
// declared + body scan
// ---------------------------------------------------------------------------

describe("bkit runs declared", () => {
  it("exit 0 when .github/workflows/<bkit.testing.ciWorkflow> exists, 1 when not", async () => {
    const cwd = tmp();
    let r = await cli(cwd, ["declared"]);
    expect(r.code).toBe(1);
    expect(r.json).toEqual({
      declared: false,
      ciWorkflow: "bkit-ci.yml",
      path: ".github/workflows/bkit-ci.yml",
    });
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({ bkit: { testing: { ciWorkflow: "build.yml" } } }),
    );
    fs.mkdirSync(path.join(cwd, ".github/workflows"), { recursive: true });
    // The default file does not count once another name is configured.
    fs.writeFileSync(path.join(cwd, ".github/workflows/bkit-ci.yml"), "");
    r = await cli(cwd, ["declared"]);
    expect(r.code).toBe(1);
    expect(r.json.ciWorkflow).toBe("build.yml");
    fs.writeFileSync(path.join(cwd, ".github/workflows/build.yml"), "");
    r = await cli(cwd, ["declared"]);
    expect(r.code).toBe(0);
  });

  it("the default bkit-ci.yml counts when no bkit.testing.ciWorkflow is configured", async () => {
    const cwd = tmp();
    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ name: "x" }));
    fs.mkdirSync(path.join(cwd, ".github/workflows"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".github/workflows/bkit-ci.yml"), "");
    const r = await cli(cwd, ["declared"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      declared: true,
      ciWorkflow: "bkit-ci.yml",
      path: ".github/workflows/bkit-ci.yml",
    });
  });
});

describe("scanBody", () => {
  const landed = (...messages: string[]) => {
    const cwd = tmp();
    gitIn(cwd, "init", "-q");
    gitIn(cwd, "commit", "-q", "--allow-empty", ...messages.flatMap((m) => ["-m", m]));
    return cwd;
  };

  it.each(["[skip ci]", "[ci skip]", "[no ci]", "[skip actions]", "[actions skip]", "[SKIP CI]"])(
    "flags %s inherited into the landed commit body",
    (token) => {
      const cwd = landed("docs(x): close", `* chore(y): worktree-setup bkit ${token}`);
      expect(scanBody(cwd, "HEAD")).toBe("skip-token-found");
    },
  );

  it("passes a clean body, and a deliberate token in the SUBJECT (docs-only close)", () => {
    expect(scanBody(landed("docs(x): close DONE"), "HEAD")).toBe("clean");
    expect(scanBody(landed("docs(x): design DONE bkit [skip ci]"), "HEAD")).toBe("clean");
  });

  it("an empty or unreadable sha is an error, not a clean result", () => {
    const cwd = landed("docs(x): close");
    expect(scanBody(cwd, "")).toBe("error");
    expect(scanBody(cwd, "no-such-ref")).toBe("error");
  });
});

// ---------------------------------------------------------------------------
// bkit runs gate --pr / --squash-of / --snapshot / --record
// ---------------------------------------------------------------------------

/** `gh pr view` answers `pr` (or fails when null); every other call goes to the fixture stub. */
function prThenFixtureGh(pr: Record<string, unknown> | null) {
  const dir = tmp("bkit-pr-gh-");
  if (pr) fs.writeFileSync(path.join(dir, "pr.json"), JSON.stringify(pr));
  const script = path.join(dir, "response.sh");
  fs.writeFileSync(
    script,
    [
      "#!/bin/sh",
      'if [ "$1 $2" = "pr view" ]; then',
      `  [ -f "${dir}/pr.json" ] || exit 1`,
      `  cat "${dir}/pr.json"; exit 0`,
      "fi",
      `exec "${FIXTURE_GH}" "$@"`,
    ].join("\n"),
  );
  fs.symlinkSync(FIXTURE_GH, path.join(dir, "gh"));
  env({ PATH: `${dir}:${process.env.PATH}`, BKIT_FAKE_TOOL_SCRIPT: script });
}

const openPr = (extra: Record<string, unknown> = {}) => ({
  number: 7,
  url: "https://github.com/example/example/pull/7",
  state: "OPEN",
  baseRefName: "dev",
  headRefName: "feat/7-x",
  headRefOid: "green-capstone",
  title: "feat(7-x): thing",
  mergeCommit: null,
  mergeable: "MERGEABLE",
  ...extra,
});

describe("bkit runs gate — PR heads, snapshot and audit rows", () => {
  const statusFile = () => {
    const file = path.join(tmp(), "status.jsonl");
    fs.writeFileSync(file, "");
    return file;
  };
  const rowsOf = (file: string) =>
    fs
      .readFileSync(file, "utf-8")
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>);

  it("--pr gates the PR's current head", async () => {
    prThenFixtureGh(openPr());
    const r = await gate(tmp(), "--pr=7");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ passed: true, head: "green-capstone" });
  });

  it("--pr refuses a title carrying a skip token (18) and --record writes the refusal row", async () => {
    prThenFixtureGh(openPr({ title: "feat(7-x): thing [skip ci]" }));
    const file = statusFile();
    const r = await gate(tmp(), "--pr=7", `--record=${file}`);
    expect(r.code).toBe(18);
    expect(r.json.reason).toContain("CI-suppressing token");
    expect(rowsOf(file)).toEqual([
      expect.objectContaining({
        type: "ship-gate-refusal",
        workflow: "ship",
        exitCode: 18,
        head: "green-capstone",
      }),
    ]);
  });

  it("--snapshot appends the pre-merge snapshot before the gate decides", async () => {
    prThenFixtureGh(openPr({ headRefOid: "failed" }));
    const snap = path.join(tmp(), "outbox", "pre-merge-snapshot.jsonl");
    const r = await gate(tmp(), "--pr=7", `--snapshot=${snap}`);
    expect(r.code).toBe(12);
    expect(rowsOf(snap)).toEqual([
      expect.objectContaining({
        type: "ship-pre-merge-snapshot",
        gateHead: "failed",
        validatedHead: "",
        mergeable: "MERGEABLE",
      }),
    ]);
  });

  it("--snapshot scopes its run list and dev lookups to --repo", async () => {
    const fake = fakeGhBin({
      "pr-view": JSON.stringify(openPr()),
      "run-list": "[]",
      "repo-view": "example/example",
    });
    const snap = path.join(tmp(), "snapshot.jsonl");
    await cli(tmp(), ["gate", "--repo=other/repo", "--pr=7", `--snapshot=${snap}`]);
    const calls = fake.calls().split("\n");
    const runList = calls.find((c) => c.startsWith("run list"));
    expect(runList).toMatch(/--repo other\/repo$/);
    expect(calls).toContain("api repos/other/repo/commits/dev --jq .sha");
    expect(calls.some((c) => c.startsWith("api repos/other/repo/compare/dev..."))).toBe(true);
  });

  it("--snapshot without --repo leaves its run list unscoped", async () => {
    const fake = fakeGhBin({
      "pr-view": JSON.stringify(openPr()),
      "run-list": "[]",
    });
    const snap = path.join(tmp(), "snapshot.jsonl");
    await cli(tmp(), ["gate", "--pr=7", `--snapshot=${snap}`]);
    const runList = fake
      .calls()
      .split("\n")
      .find((c) => c.startsWith("run list"));
    expect(runList).toBeDefined();
    expect(runList).not.toContain("--repo");
  });

  it("--squash-of gates the PR's squash commit; --capstone-only --record writes ship-merge-ci", async () => {
    prThenFixtureGh(openPr({ state: "MERGED", mergeCommit: { oid: "green-capstone" } }));
    const file = statusFile();
    const r = await gate(tmp(), "--squash-of=7", "--capstone-only", `--record=${file}`);
    expect(r.code).toBe(0);
    expect(r.json.head).toBe("green-capstone");
    expect(rowsOf(file)).toEqual([
      expect.objectContaining({
        type: "ship-merge-ci",
        sha: "green-capstone",
        run: "1001",
        verdict: "PASS",
        reason: "",
      }),
    ]);
  });

  it("a refused capstone records FAIL with its reason", async () => {
    prThenFixtureGh(openPr({ state: "MERGED", mergeCommit: { oid: "no-capstone" } }));
    const file = statusFile();
    const r = await gate(tmp(), "--squash-of=7", "--capstone-only", `--record=${file}`);
    expect(r.code).not.toBe(0);
    const row = rowsOf(file)[0]!;
    expect(row).toMatchObject({ type: "ship-merge-ci", verdict: "FAIL" });
    expect(String(row.reason)).not.toBe("");
  });

  it.each([
    ["CI still running", "in-progress", 11],
    ["no run yet", "no-run-at-this-head", 10],
  ])(
    "--capstone-only --record writes no ship-merge-ci row while %s: exit %s is not a verdict",
    async (_why, sha, code) => {
      prThenFixtureGh(openPr({ state: "MERGED", mergeCommit: { oid: sha } }));
      const file = statusFile();
      const r = await gate(tmp(), "--squash-of=7", "--capstone-only", `--record=${file}`);
      expect(r.code).toBe(code);
      expect(fs.readFileSync(file, "utf-8")).toBe("");
    },
  );

  describe("--wait", () => {
    /**
     * `pr view` answers the merged PR; `gh run list` answers `listings[n]` on its nth call (the
     * last one repeats), and records each call; every other call goes to the fixture stub.
     */
    function waitingGh(sha: string, listings: string[]) {
      const dir = tmp("bkit-wait-gh-");
      const pr = openPr({ state: "MERGED", mergeCommit: { oid: sha } });
      fs.writeFileSync(path.join(dir, "pr.json"), JSON.stringify(pr));
      listings.forEach((status, i) =>
        fs.writeFileSync(
          path.join(dir, `list.${i}.json`),
          JSON.stringify([
            { status, conclusion: status === "completed" ? "success" : "", headSha: sha },
          ]),
        ),
      );
      const last = listings.length - 1;
      const script = path.join(dir, "response.sh");
      fs.writeFileSync(
        script,
        [
          "#!/bin/sh",
          'if [ "$1 $2" = "pr view" ]; then',
          `  cat "${dir}/pr.json"; exit 0`,
          "fi",
          'if [ "$1 $2" = "run list" ]; then',
          `  echo "$*" >> "${dir}/calls"`,
          `  n=$(wc -l < "${dir}/calls" | tr -d ' ')`,
          "  i=$((n - 1))",
          `  [ "$i" -le ${last} ] || i=${last}`,
          `  cat "${dir}/list.$i.json"; exit 0`,
          "fi",
          `exec "${FIXTURE_GH}" "$@"`,
        ].join("\n"),
      );
      fs.symlinkSync(FIXTURE_GH, path.join(dir, "gh"));
      env({ PATH: `${dir}:${process.env.PATH}`, BKIT_FAKE_TOOL_SCRIPT: script });
      return () => fs.readFileSync(path.join(dir, "calls"), "utf-8").trim().split("\n");
    }

    it("waits for a run still going at the squash commit, then judges and records it", async () => {
      const calls = waitingGh("green-capstone", ["in_progress", "completed"]);
      const file = statusFile();
      const r = await gate(
        tmp(),
        "--squash-of=7",
        "--capstone-only",
        `--record=${file}`,
        "--wait",
        "--budget-s=2",
        "--interval-s=1",
      );
      expect(r.code).toBe(0);
      expect(r.json.head).toBe("green-capstone");
      expect(calls()).toHaveLength(2);
      expect(calls()[0]).toContain("--branch dev");
      expect(rowsOf(file)).toEqual([
        expect.objectContaining({ type: "ship-merge-ci", sha: "green-capstone", verdict: "PASS" }),
      ]);
    });

    it("a wait that runs out exits 11 and writes no ship-merge-ci row", async () => {
      const calls = waitingGh("in-progress", ["in_progress"]);
      const file = statusFile();
      const r = await gate(
        tmp(),
        "--squash-of=7",
        "--capstone-only",
        `--record=${file}`,
        "--wait",
        "--budget-s=1",
        "--interval-s=1",
      );
      expect(r.code).toBe(11);
      expect(calls()).toHaveLength(1);
      expect(fs.readFileSync(file, "utf-8")).toBe("");
    });

    it("an unreadable squash commit is an API error (20) before any wait", async () => {
      prThenFixtureGh(openPr({ state: "MERGED", mergeCommit: null }));
      const file = statusFile();
      const r = await gate(tmp(), "--squash-of=7", "--capstone-only", `--record=${file}`, "--wait");
      expect(r.code).toBe(20);
      expect(r.json).toMatchObject({ passed: false, head: null, reason: "PR unreadable" });
      expect(fs.readFileSync(file, "utf-8")).toBe("");
    });

    it("needs --squash-of", async () => {
      expect((await gate(tmp(), "--head=x", "--wait")).code).toBe(2);
    });
  });

  it("an unreadable PR is an API error (20) with no head", async () => {
    prThenFixtureGh(null);
    const r = await gate(tmp(), "--pr=7");
    expect(r.code).toBe(20);
    expect(r.json).toMatchObject({ passed: false, head: null });
  });

  it("takes exactly one of --head, --pr, --squash-of", async () => {
    expect((await gate(tmp())).code).toBe(2);
    expect((await gate(tmp(), "--head=x", "--pr=7")).code).toBe(2);
    expect((await gate(tmp(), "--pr=x")).code).toBe(2);
  });
});

// ---------------------------------------------------------------------------
// bkit runs revalidate
// ---------------------------------------------------------------------------

describe("bkit runs revalidate", () => {
  const shipTemplate = repoTemplates((repo) => {
    gitInit(repo, "-b", "feat/7-x");
    gitIn(repo, "commit", "-q", "--allow-empty", "-m", "code");
    return { code: gitIn(repo, "rev-parse", "HEAD") };
  });
  function shipRepo() {
    const { root: cwd, code } = shipTemplate();
    const file = path.join(cwd, "status.jsonl");
    fs.writeFileSync(file, "");
    return { cwd, code, file };
  }
  const revalidate = (cwd: string, ...extra: string[]) =>
    cli(cwd, [
      "revalidate",
      "--pr=7",
      "--branch=feat/7-x",
      "--month=202610",
      "--fid=7-x",
      "--repo=example/example",
      ...extra,
    ]);

  describe("--repo scopes every gh call", () => {
    const headReply = JSON.stringify([
      { status: "completed", conclusion: "success", headSha: "moved-head" },
    ]);

    it("pr view, run list and the dev-protection lookups name the foreign repo", async () => {
      const { cwd, code, file } = shipRepo();
      const fake = fakeGhBin({
        "pr-view": JSON.stringify(openPr({ headRefOid: "moved-head" })),
        "run-list": headReply,
        "repo-view": "example/example",
      });
      const r = await cli(cwd, [
        "revalidate",
        "--pr=7",
        "--branch=feat/7-x",
        "--month=202610",
        "--fid=7-x",
        "--repo=other/repo",
        `--entry-head=${code}`,
        `--code-head=${code}`,
        `--file=${file}`,
      ]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ validatedHead: "moved-head", revalidated: true });
      const calls = fake.calls().split("\n").filter(Boolean);
      for (const sub of ["pr view", "run list"]) {
        const call = calls.find((c) => c.startsWith(sub));
        expect(call, sub).toMatch(/--repo other\/repo$/);
      }
      expect(calls).toContain("api repos/other/repo/rules/branches/dev");
      expect(r.err).toContain("bookkeeping diff skipped");
    });

    it("without --repo no call gains a --repo flag", async () => {
      const { cwd, code, file } = shipRepo();
      const fake = fakeGhBin({
        "pr-view": JSON.stringify(openPr({ headRefOid: "moved-head" })),
        "run-list": headReply,
        "repo-view": "example/example",
      });
      await cli(cwd, [
        "revalidate",
        "--pr=7",
        "--branch=feat/7-x",
        "--month=202610",
        "--fid=7-x",
        `--entry-head=${code}`,
        `--code-head=${code}`,
        `--file=${file}`,
      ]);
      const calls = fake
        .calls()
        .split("\n")
        .filter((c) => /^(pr view|run list)/.test(c));
      expect(calls.length).toBeGreaterThan(0);
      for (const c of calls) expect(c).not.toContain("--repo");
    });

    it("repoScopedGh appends --repo to workflow run, leaves gh api alone, and is a no-op without a repo", () => {
      const seen: string[][] = [];
      const gh: Gh = (args) => {
        seen.push(args);
        return { ok: true, stdout: "", stderr: "", status: 0, missing: false } as GhResult;
      };
      const scoped = repoScopedGh(gh, "other/repo");
      scoped(["workflow", "run", "ci.yml", "--ref", "feat/7-x"]);
      scoped(["api", "repos/other/repo/rules/branches/dev"]);
      repoScopedGh(gh, undefined)(["workflow", "run", "ci.yml"]);
      expect(seen).toEqual([
        ["workflow", "run", "ci.yml", "--ref", "feat/7-x", "--repo", "other/repo"],
        ["api", "repos/other/repo/rules/branches/dev"],
        ["workflow", "run", "ci.yml"],
      ]);
    });
  });

  it("requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse", async () => {
    const { cwd, code, file } = shipRepo();
    const origin = tmp("bkit-revalidate-origin-");
    gitIn(origin, "init", "-q", "--bare");
    gitIn(cwd, "remote", "add", "origin", origin);
    fs.mkdirSync(path.join(cwd, "docs"));
    fs.writeFileSync(path.join(cwd, "docs/architecture.md"), "ship bookkeeping\n");
    gitIn(cwd, "add", "docs/architecture.md");
    gitIn(cwd, "commit", "-qm", "docs: ship bookkeeping");
    const bookkeeping = gitIn(cwd, "rev-parse", "HEAD");
    gitIn(cwd, "push", "-qu", "origin", "feat/7-x");
    const collaborator = tmp("bkit-revalidate-collaborator-");
    gitIn(collaborator, "clone", "-q", "-b", "feat/7-x", origin, ".");
    fs.writeFileSync(
      path.join(collaborator, "late-feature.ts"),
      "export const lateFeature = true;\n",
    );
    gitIn(collaborator, "add", "late-feature.ts");
    gitIn(collaborator, "commit", "-qm", "feat: late remote feature");
    gitIn(collaborator, "push", "-q", "origin", "feat/7-x");
    const remote = gitIn(collaborator, "rev-parse", "HEAD");
    expect(gitIn(cwd, "rev-parse", "origin/feat/7-x")).toBe(bookkeeping);
    const replies = {
      "repo-view": "example/example",
      "pr-view": JSON.stringify(openPr({ headRefOid: remote })),
      "run-list": JSON.stringify([{ status: "completed", conclusion: "success", headSha: remote }]),
    };
    fakeGhBin(replies);
    const generic = await revalidate(
      cwd,
      `--entry-head=${code}`,
      `--code-head=${code}`,
      `--file=${file}`,
    );
    expect(generic.code, generic.err).toBe(0);
    expect(generic.json).toMatchObject({ validatedHead: remote, revalidated: true });
    const fake = fakeGhBin(replies);
    const late = await revalidate(
      cwd,
      `--entry-head=${code}`,
      `--code-head=${code}`,
      `--file=${file}`,
      "--require-reconciled",
    );
    expect(late.code, late.err).toBe(21);
    expect(late.json).toMatchObject({
      reconcileRequired: true,
      currentHead: remote,
      validatedHead: null,
      revalidated: false,
      dispatched: false,
      probe: null,
      wait: null,
    });
    expect(gitIn(cwd, "rev-parse", "origin/feat/7-x")).toBe(remote);
    expect(gitIn(cwd, "rev-parse", "HEAD")).toBe(bookkeeping);
    expect(fake.calls()).not.toMatch(/run list|workflow run/);

    fakeGhBin({
      "repo-view": "example/example",
      "pr-view": JSON.stringify(openPr({ headRefOid: bookkeeping })),
    });
    const control = await revalidate(
      cwd,
      `--entry-head=${code}`,
      `--code-head=${code}`,
      `--file=${file}`,
      "--require-reconciled",
    );
    expect(control.code, control.err).toBe(0);
    expect(control.json).toMatchObject({
      validatedHead: code,
      currentHead: bookkeeping,
      reconcileRequired: false,
      revalidated: false,
      dispatched: false,
    });
  });

  it("an unmoved head needs no CI wait: validated at the code head, nothing dispatched", async () => {
    const { cwd, code, file } = shipRepo();
    prThenFixtureGh(openPr({ headRefOid: code }));
    const r = await revalidate(
      cwd,
      `--entry-head=${code}`,
      `--code-head=${code}`,
      `--file=${file}`,
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      validatedHead: code,
      currentHead: code,
      revalidated: false,
      dispatched: false,
      probe: null,
    });
    expect(fs.readFileSync(file, "utf-8")).toBe("");
  });

  it("runs revalidate exit 21 emits next and limitNext against ship.merge limit", async () => {
    const limit = { ask: true, max: 1 };
    for (const [runtime, refusals, frozen, expected] of [
      ["LOCAL", 0, undefined, { next: "step-3", limitNext: null, mergeRounds: 1, mergeMax: 3 }],
      ["LOCAL", 0, limit, { next: "step-3", limitNext: null, mergeRounds: 1, mergeAsk: true }],
      ["LOCAL", 1, limit, { next: "ask", limitNext: "step-3", mergeRounds: 2, mergeAsk: true }],
      [
        "GITHUB_ACTION",
        1,
        limit,
        { next: "ask", limitNext: "step-3", mergeRounds: 2, mergeAsk: false },
      ],
    ] as const) {
      env({ BKIT_RUNTIME: runtime });
      const { cwd, code, file } = shipRepo();
      const rows = [
        {
          type: "workflow-started",
          workflow: "ship",
          at: "2026-10-01T00:00:00Z",
          // An undefined limit is dropped from the row: the run froze none.
          limits: { "ship.merge": frozen },
        },
        ...Array.from({ length: refusals }, () => ({
          type: "ship-gate-refusal",
          workflow: "ship",
          at: "2026-10-01T00:01:00Z",
          exitCode: 21,
        })),
      ];
      fs.writeFileSync(file, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
      prThenFixtureGh(openPr({ headRefOid: "moved-head" }));
      const r = await revalidate(
        cwd,
        `--entry-head=${code}`,
        `--code-head=${code}`,
        `--file=${file}`,
        "--require-reconciled",
      );
      expect(r.code, r.err).toBe(21);
      expect(r.json).toMatchObject({ reconcileRequired: true, nextStep: null, ...expected });
    }
  });

  it("exits 1 when the PR head cannot be read, 80 when gh needs auth", async () => {
    const { cwd, code, file } = shipRepo();
    prThenFixtureGh(null);
    expect(
      (await revalidate(cwd, `--entry-head=${code}`, `--code-head=${code}`, `--file=${file}`)).code,
    ).toBe(1);
    fakeGhBin({ "pr-view": "EXIT:4" });
    expect(
      (await revalidate(cwd, `--entry-head=${code}`, `--code-head=${code}`, `--file=${file}`)).code,
    ).toBe(80);
  });

  it("refuses an unknown --reason", async () => {
    const { cwd, code, file } = shipRepo();
    expect(
      (
        await revalidate(
          cwd,
          `--entry-head=${code}`,
          `--code-head=${code}`,
          `--file=${file}`,
          "--reason=because",
        )
      ).code,
    ).toBe(2);
  });
});

// ---------------------------------------------------------------------------
// bkit runs context (/bkit-auto Step 1)
// ---------------------------------------------------------------------------

describe("bkit runs context", () => {
  const autoTemplate = repoTemplates((repo) => {
    gitInit(repo, "-b", "dev");
    gitIn(repo, "commit", "-q", "--allow-empty", "-m", "base");
    gitIn(repo, "remote", "add", "origin", "https://github.com/o/r.git");
    gitIn(repo, "update-ref", "refs/remotes/origin/dev", "HEAD");
    return {};
  });
  function autoRepo() {
    const { root: cwd } = autoTemplate();
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({ bkit: { tracker: { default: "github" } } }),
    );
    // No real gh: owner/repo comes from the origin remote, never the network.
    fakeGhBin({});
    return cwd;
  }
  const context = (cwd: string, phase: string, arg: string) =>
    cli(cwd, ["context", `--phase=${phase}`, `--arg=${arg}`]);
  const prJson = (extra: Record<string, unknown> = {}) =>
    JSON.stringify({
      headRefName: "feat/12-x",
      headRefOid: "sha12",
      state: "OPEN",
      url: "https://github.com/o/r/pull/42",
      body: "<!-- bkit:issue=#12 bkit:fid=12-x -->\n",
      ...extra,
    });

  it("BRIEF phases take the argument as the issue", async () => {
    const r = await context(autoRepo(), "Design", "12");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      phase: "design",
      mode: "BRIEF",
      issueId: "12",
      ownerRepo: "o/r",
      owner: "o",
      repo: "r",
    });
  });

  it("prints ref (#N on GitHub) and the labels the engine reads; a failed read is null", async () => {
    const cwd = autoRepo();
    const unread = await context(cwd, "Design", "12");
    expect(unread.json).toMatchObject({ ref: "#12", labels: null });
    fakeGhBin({});
    const dir = process.env.PATH!.split(":")[0]!;
    fs.mkdirSync(path.join(dir, "api-repos/o/r/issues"), { recursive: true });
    fs.writeFileSync(path.join(dir, "api-repos/o/r/issues/12"), '["bkit:auto","bkit:plan"]');
    const r = await context(cwd, "Design", "12");
    expect(r.json).toMatchObject({ ref: "#12", labels: ["bkit:auto", "bkit:plan"] });
  });

  it("ref uppercases a Linear or Jira key", () => {
    expect(issueRef("eng-4", "linear")).toBe("ENG-4");
    expect(issueRef("#12", "github")).toBe("#12");
    expect(issueRef(null, "jira")).toBe("");
    expect(issueRef("x", "none")).toBe("x");
  });

  it("CI_DEV: a slug argument is the FID, on dev at origin/dev", async () => {
    const cwd = autoRepo();
    const r = await context(cwd, "failure", "12-export-csv");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      phase: "debug",
      mode: "CI_DEV",
      fid: "12-export-csv",
      issueId: "12",
      branch: "dev",
      headSha: gitIn(cwd, "rev-parse", "HEAD"),
    });
  });

  it.each([["../../etc"], ["12;rm -rf"], ["a/b"]])(
    "CI_DEV refuses the slug %j (exit 9)",
    async (arg) => {
      expect((await context(autoRepo(), "ship", arg)).code).toBe(9);
    },
  );

  it("CI: the open PR, the CI run at its head, and the FID from the PR-body marker", async () => {
    const cwd = autoRepo();
    fakeGhBin({
      "pr-view": prJson(),
      "run-list": JSON.stringify([{ databaseId: 99, headSha: "sha12" }]),
    });
    const r = await context(cwd, "success", "42");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      phase: "ship",
      mode: "CI",
      prNumber: "42",
      branch: "feat/12-x",
      headSha: "sha12",
      prUrl: "https://github.com/o/r/pull/42",
      runId: "99",
      fid: "12-x",
      issueId: "12",
    });
  });

  it("CI falls back to the feat/{FID} branch when the body has no marker", async () => {
    const cwd = autoRepo();
    fakeGhBin({
      "pr-view": prJson({ body: "" }),
      "run-list": JSON.stringify([{ databaseId: 1, headSha: "sha12" }]),
    });
    expect((await context(cwd, "ship", "42")).json.fid).toBe("12-x");
  });

  it("CI refuses a PR that is not open (7) and a head with no CI run (8)", async () => {
    const cwd = autoRepo();
    fakeGhBin({ "pr-view": prJson({ state: "MERGED" }) });
    expect((await context(cwd, "ship", "42")).code).toBe(7);
    fakeGhBin({
      "pr-view": prJson(),
      "run-list": JSON.stringify([{ databaseId: 1, headSha: "other" }]),
    });
    expect((await context(cwd, "ship", "42")).code).toBe(8);
  });

  type FakeRun = {
    databaseId: number;
    headSha: string;
    status: string;
    conclusion: string;
    workflowName: string;
    workflowFile: string;
  };
  const fakeRun = (over: Partial<FakeRun> & { databaseId: number }): FakeRun => ({
    headSha: "sha12",
    status: "completed",
    conclusion: "success",
    workflowName: "Tests",
    workflowFile: "bkit-ci.yml",
    ...over,
  });

  /**
   * A `gh` whose `run list` applies the filters the real one applies (--branch, --commit,
   * --workflow by file name or display name, --limit) and prints only the --json fields asked for.
   */
  function fakeCiGh(runs: FakeRun[]) {
    const dir = tmp("bkit-fake-ci-gh-");
    fs.writeFileSync(path.join(dir, "runs.json"), JSON.stringify(runs));
    fs.writeFileSync(path.join(dir, "pr.json"), prJson());
    fs.writeFileSync(
      path.join(dir, "filter.js"),
      [
        'const fs = require("node:fs");',
        "const argv = process.argv.slice(2);",
        "const flag = (name) => { const i = argv.indexOf(name); return i < 0 ? undefined : argv[i + 1]; };",
        `let runs = JSON.parse(fs.readFileSync(${JSON.stringify(path.join(dir, "runs.json"))}, "utf8"));`,
        'const commit = flag("--commit");',
        'const workflow = flag("--workflow");',
        "if (commit) runs = runs.filter((r) => r.headSha === commit);",
        "if (workflow) runs = runs.filter((r) => r.workflowFile === workflow || r.workflowName === workflow);",
        'const limit = Number(flag("--limit") ?? 20);',
        'const fields = (flag("--json") ?? "").split(",");',
        "const out = runs.slice(0, limit).map((r) => Object.fromEntries(fields.map((f) => [f, r[f]])));",
        "process.stdout.write(JSON.stringify(out));",
      ].join("\n"),
    );
    dispatchTo(
      path.join(dir, "gh"),
      [
        `printf '%s\\n' "$*" >> "${dir}/calls"`,
        `case "$1 $2" in`,
        `  "pr view") cat "${dir}/pr.json" ;;`,
        `  "run list") exec node "${dir}/filter.js" "$@" ;;`,
        "  *) exit 1 ;;",
        "esac",
      ].join("\n"),
    );
    env({ PATH: `${dir}:${process.env.PATH}` });
    return {
      runListArgs: () =>
        fs
          .readFileSync(path.join(dir, "calls"), "utf-8")
          .split("\n")
          .filter((l) => l.startsWith("run list")),
    };
  }
  const declareCi = (cwd: string, file = "bkit-ci.yml") => {
    fs.mkdirSync(path.join(cwd, ".github", "workflows"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".github", "workflows", file), "name: Tests\n");
  };
  const scan = fakeRun({
    databaseId: 300,
    conclusion: "failure",
    workflowName: "Security scan",
    workflowFile: "scan.yml",
  });

  it("debug: a green test run beside a failed run of another workflow yields no run (8)", async () => {
    const cwd = autoRepo();
    declareCi(cwd);
    fakeCiGh([scan, fakeRun({ databaseId: 200, conclusion: "success" })]);
    const r = await context(cwd, "failure", "42");
    expect(r.code).toBe(8);
    expect(r.json.runId).toBeNull();
    expect(r.err).toContain("bkit-ci.yml");
    expect(r.err).toContain("sha12");
  });

  it("debug: the failed test run behind a newer run of another workflow is returned", async () => {
    const cwd = autoRepo();
    declareCi(cwd);
    const gh = fakeCiGh([
      fakeRun({
        databaseId: 400,
        conclusion: "success",
        workflowName: "Docs",
        workflowFile: "docs.yml",
      }),
      fakeRun({ databaseId: 200, conclusion: "failure" }),
      fakeRun({ databaseId: 100, conclusion: "success" }),
    ]);
    const r = await context(cwd, "failure", "42");
    expect(r.code).toBe(0);
    expect(r.json.runId).toBe("200");
    expect(gh.runListArgs()[0]).toContain("--workflow bkit-ci.yml");
  });

  it.each(["failure", "timed_out", "startup_failure"])(
    "debug: a %s test run is a failed run",
    async (conclusion) => {
      const cwd = autoRepo();
      declareCi(cwd);
      fakeCiGh([fakeRun({ databaseId: 7, conclusion })]);
      expect((await context(cwd, "debug", "42")).json.runId).toBe("7");
    },
  );

  it("debug: a test run still in progress or cancelled is not returned", async () => {
    const cwd = autoRepo();
    declareCi(cwd);
    fakeCiGh([
      fakeRun({ databaseId: 9, status: "in_progress", conclusion: "" }),
      fakeRun({ databaseId: 8, conclusion: "cancelled" }),
    ]);
    expect((await context(cwd, "debug", "42")).code).toBe(8);
  });

  it("ship: the test workflow's run is returned, not an unrelated workflow's run listed first", async () => {
    const cwd = autoRepo();
    declareCi(cwd);
    const gh = fakeCiGh([scan, fakeRun({ databaseId: 200, conclusion: "success" })]);
    const r = await context(cwd, "success", "42");
    expect(r.code).toBe(0);
    expect(r.json.runId).toBe("200");
    expect(gh.runListArgs()[0]).toContain("--workflow bkit-ci.yml");
    expect(gh.runListArgs()[0]).toContain("--commit sha12");
  });

  it("ship: no run of the test workflow at the head exits 8 and names the workflow and commit", async () => {
    const cwd = autoRepo();
    declareCi(cwd);
    fakeCiGh([scan]);
    const r = await context(cwd, "ship", "42");
    expect(r.code).toBe(8);
    expect(r.err).toContain("bkit-ci.yml");
    expect(r.err).toContain("sha12");
  });

  it("debug with no declared test workflow: a green run is not returned, a failed one is", async () => {
    const cwd = autoRepo();
    fakeCiGh([fakeRun({ databaseId: 200, conclusion: "success" })]);
    expect((await context(cwd, "failure", "42")).code).toBe(8);
    fakeCiGh([scan, fakeRun({ databaseId: 200, conclusion: "success" })]);
    const r = await context(cwd, "failure", "42");
    expect(r.code).toBe(0);
    expect(r.json.runId).toBe("300");
  });

  it("an unknown phase exits 3; gh needing auth exits 80", async () => {
    const cwd = autoRepo();
    expect((await context(cwd, "deploy", "1")).code).toBe(3);
    fakeGhBin({ "pr-view": "EXIT:4" });
    expect((await context(cwd, "ship", "42")).code).toBe(80);
  });

  it("runs context refuses an issue-less marker and branch naming the missing issue", async () => {
    const cwd = autoRepo();
    const runs = JSON.stringify([{ databaseId: 5, headSha: "sha12" }]);
    const cases = [
      { headRefName: "feat/other", body: "<!-- bkit:fid=dev-ci-failures -->\n" },
      { headRefName: "feat/dev-ci-failures", body: "" },
    ];
    for (const pr of cases) {
      fakeGhBin({ "pr-view": prJson(pr), "run-list": runs });
      const r = await context(cwd, "ship", "42");
      expect(r.err).toContain("dev-ci-failures names no issue");
      expect(r.code).toBe(9);
      expect(r.json.fid).toBeNull();
    }
  });
});

// ---------------------------------------------------------------------------
// bkit runs dispatch --file / --step / --label
// ---------------------------------------------------------------------------

describe(
  "bkit runs dispatch — the verdict row and the close transport",
  { timeout: localLimit(20_000) },
  () => {
    const pushedTemplate = repoTemplates((root) => {
      const remote = path.join(root, "remote.git");
      const cwd = path.join(root, "work");
      gitInit(remote, "--bare");
      gitInit(cwd, "-b", "feat/1-x");
      gitIn(cwd, "config", "user.email", "t@t");
      gitIn(cwd, "config", "user.name", "t");
      gitIn(cwd, "commit", "-q", "--allow-empty", "-m", "chore(1-x): close-workflow");
      gitIn(cwd, "remote", "add", "origin", remote);
      gitIn(cwd, "push", "-q", "-u", "origin", "feat/1-x");
      return {};
    });
    /** A pushed feature branch whose run's status log holds the run's invocation. */
    async function pushedRepo() {
      const cwd = path.join(pushedTemplate().root, "work");
      const { status: file, id } = await issueInvocation(cwd);
      return { cwd, file, id };
    }
    const rowsOf = (file: string) =>
      fs
        .readFileSync(file, "utf-8")
        .trim()
        .split("\n")
        .filter(Boolean)
        .map((l) => JSON.parse(l) as Record<string, unknown>);
    /** The run's own rows, without the poll checkpoints the gate saves beside them. */
    const stepRowsOf = (file: string) =>
      rowsOf(file).filter((row) => ["step-done", "close-transport"].includes(String(row["type"])));

    it("writes the step's row with its ciDispatch verdict, then the close-transport row", async () => {
      const { cwd, file, id } = await pushedRepo();
      fakeGhBin({ "pr-view": ROLLUP_FOUND, "pr-list": '[{"number":7}]' });
      const r = await cli(cwd, [
        "dispatch",
        "--fid=1-x",
        "--pr=7",
        `--file=${file}`,
        "--workflow=build",
        "--step=build-close-workflow",
        "--label=bkit:auto",
        `--invocation=${id}`,
      ]);
      expect(r.code).toBe(0);
      const rows = stepRowsOf(file);
      expect(rows).toHaveLength(2);
      expect(rows[0]).toMatchObject({
        type: "step-done",
        workflow: "build",
        step: "build-close-workflow",
        ciDispatch: { outcome: "dispatched" },
      });
      expect(rows[1]).toMatchObject({
        type: "close-transport",
        shape: "push",
        scanResult: "clean",
      });
      expect(r.json.row).toEqual(rows[0]);
    });

    /** The close's workflow-done row and its outcome row, as `bkit workflows close` leaves them. */
    function closedRun(cwd: string, file: string) {
      const sha = gitIn(cwd, "rev-parse", "HEAD");
      fs.appendFileSync(
        file,
        `${JSON.stringify({ type: "workflow-done", workflow: "build", at: new Date().toISOString(), parentSha: sha })}\n`,
      );
      appendLedgerRows(cwd, "stats", [
        {
          kind: "outcome",
          by: { workflow: "build", step: "build-close-workflow" },
          summary: `Workflow build close ended done at ${sha}.`,
          run: { parentSha: sha },
          time: null,
          ending: "done",
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
        },
      ]);
      return { sha, stats: path.join(cwd, ".bkit", "stats.jsonl") };
    }
    const dispatchClose = (repo: { cwd: string; file: string; id: string }, ...extra: string[]) =>
      cli(repo.cwd, [
        "dispatch",
        "--fid=1-x",
        "--pr=7",
        `--file=${repo.file}`,
        "--workflow=build",
        "--step=build-close-workflow",
        `--invocation=${repo.id}`,
        ...extra,
      ]);

    it("--step=build-close-workflow appends a newer outcome row with the dispatch added to ci", async () => {
      const repo = await pushedRepo();
      const { sha, stats } = closedRun(repo.cwd, repo.file);
      fakeGhBin({ "pr-view": ROLLUP_FOUND, "pr-list": '[{"number":7}]' });
      expect((await dispatchClose(repo)).code).toBe(0);
      const [close, restated] = rowsOf(stats);
      expect(restated).toMatchObject({
        kind: "outcome",
        by: { workflow: "build", step: "build-close-workflow" },
        run: { parentSha: sha },
        ending: "done",
        ci: [{ status: "dispatched", reason: null, attempts: 1 }],
      });
      expect(restated!.ts as number).toBeGreaterThan(close!.ts as number);
      expect(validate(restated)).toEqual({ ok: true });
    });

    it("--step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed", async () => {
      const repo = await pushedRepo();
      const { stats } = closedRun(repo.cwd, repo.file);
      fakeGhBin({ "pr-view": "EXIT:1" });
      expect((await dispatchClose(repo, "--budget-s=1", "--interval-s=1")).code).toBe(1);
      expect(rowsOf(stats).at(-1)).toMatchObject({
        ending: "close-failed",
        ci: [{ status: "unresolved", reason: "gh-error" }],
      });
    });

    it("--file and --step go together", async () => {
      const { cwd, file, id } = await pushedRepo();
      fakeGhBin({ "pr-view": ROLLUP_FOUND });
      const r = await cli(cwd, [
        "dispatch",
        "--fid=1-x",
        "--pr=7",
        `--file=${file}`,
        `--invocation=${id}`,
      ]);
      expect(r.code).toBe(2);
      expect(r.err).toContain("--file and --step go together");
    });
  },
);

describe("bkit runs handoff", { timeout: localLimit(30_000) }, () => {
  const HEAD = "a".repeat(40);
  const OTHER_HEAD = "c".repeat(40);
  const NEW_HEAD = "b".repeat(40);
  const TARGET = {
    provider: "github",
    repo: "example/example",
    pr: "7",
    head: HEAD,
    branch: "feat/1-x",
  };

  /** feat/1-x with one commit (and with `ciFile`, a declared bkit-ci.yml). */
  const handoffTemplate = repoTemplates((repo, o: { ciFile?: boolean }) => {
    gitInit(repo, "-b", "feat/1-x");
    if (o.ciFile) {
      fs.mkdirSync(path.join(repo, ".github/workflows"), { recursive: true });
      fs.writeFileSync(path.join(repo, ".github/workflows/bkit-ci.yml"), "name: bkit-ci\n");
    }
    gitIn(repo, "add", "-A");
    gitIn(repo, "commit", "-q", "--allow-empty", "-m", "init");
    return {};
  }, "bkit-handoff-");

  /** A real repo with a run's status log and an engine-issued invocation bound to it. */
  async function handoffRepo(o: { ciFile?: boolean } = {}) {
    const { root: cwd } = handoffTemplate(o);
    const { status, id } = await issueInvocation(cwd);
    return { cwd, status, id };
  }

  type Repo = Awaited<ReturnType<typeof handoffRepo>>;
  const observe = (r: Repo, flags: string[], target: Record<string, string> = {}) =>
    cli(r.cwd, [
      "handoff",
      `--invocation=${r.id}`,
      `--repo=${target.repo ?? TARGET.repo}`,
      `--pr=${target.pr ?? TARGET.pr}`,
      `--head=${target.head ?? TARGET.head}`,
      `--branch=${TARGET.branch}`,
      "--budget-s=60",
      "--interval-s=10",
      ...flags,
    ]);
  const handoffRows = (r: Repo) =>
    fs
      .readFileSync(r.status, "utf-8")
      .split("\n")
      .filter((l) => l !== "")
      .map((l) => JSON.parse(l) as Record<string, any>)
      .filter((row) => row["type"] === "ci-handoff");
  /** What a dispatcher already persisted before this process started. */
  const persist = (r: Repo, rows: Array<Record<string, unknown>>) =>
    fs.appendFileSync(r.status, rows.map((row) => `${JSON.stringify(row)}\n`).join(""));
  const persisted = (at: string, over: Record<string, unknown>) => ({
    type: "ci-handoff",
    workflow: "build",
    at,
    phase: "poll",
    target: TARGET,
    observation: { result: "none", attempts: 6, errors: 0 },
    ...over,
  });
  const RETRIGGER = { original: HEAD, commit: NEW_HEAD, ref: "refs/heads/feat/1-x" };

  it("derives handoff decisions from persisted poll observations and target identity", async () => {
    // Fresh polls accumulate: engine-derived totals, the next action, one persisted row per observation.
    const fresh = await handoffRepo();
    const first = await observe(fresh, ["--result=none", "--polls=3"]);
    expect(first.code).toBe(0);
    expect(first.json).toMatchObject({
      phase: "poll",
      attempts: 3,
      errors: 0,
      nextAction: "poll-again",
      stale: 0,
    });
    const second = await observe(fresh, ["--result=none", "--polls=3"]);
    expect(second.json).toMatchObject({ phase: "poll", attempts: 6, nextAction: "retrigger" });
    expect(handoffRows(fresh)).toHaveLength(2);
    expect(handoffRows(fresh).at(-1)).toMatchObject({
      phase: "poll",
      target: TARGET,
      observation: { result: "none", attempts: 6, errors: 0 },
    });

    // Every kind of observation that proves a run exists ends the poll with a dispatched verdict.
    for (const result of ["pending", "success", "failure"]) {
      const repo = await handoffRepo();
      const found = await observe(repo, [`--result=${result}`, "--polls=1"]);
      expect(found.json).toMatchObject({
        nextAction: "verdict",
        outcome: "dispatched",
        attempts: 1,
        ciResult: result,
      });
    }

    // A provider that only errors is unresolved, never a clean absence of CI.
    const broken = await handoffRepo();
    const errored = await observe(broken, ["--result=provider-error", "--polls=6"]);
    expect(errored.json).toMatchObject({
      attempts: 6,
      errors: 6,
      nextAction: "verdict",
      outcome: "unresolved",
      reason: "gh-error",
    });

    // Supplied counters and a supplied success are not evidence: the flags do not exist.
    const forged = await handoffRepo();
    const before = fs.readFileSync(forged.status, "utf-8");
    for (const flag of ["--attempts=99", "--errors=0", "--success", "--poll-result=found"]) {
      expect((await observe(forged, ["--result=none", "--polls=1", flag])).code).toBe(2);
    }
    expect((await observe(forged, ["--result=maybe", "--polls=1"])).code).toBe(2);
    expect((await observe(forged, ["--polls=1"])).code).toBe(2);
    expect(fs.readFileSync(forged.status, "utf-8")).toBe(before);

    // Without an engine-issued invocation there is no run to persist into: refused, nothing written.
    const bare = await handoffRepo();
    const noInvocation = await cli(bare.cwd, [
      "handoff",
      "--repo=example/example",
      "--pr=7",
      `--head=${HEAD}`,
      "--result=none",
      "--polls=1",
    ]);
    expect(noInvocation.code).toBe(2);
    expect(handoffRows(bare)).toEqual([]);

    // An unresolved retrigger intent is not a completed retrigger: the poll cannot reach a verdict.
    for (const retrigger of [
      { state: "intended", original: HEAD },
      { state: "commit-created", ...RETRIGGER },
    ]) {
      const pending = await handoffRepo();
      persist(pending, [persisted("2026-11-01T00:01:00Z", { retrigger })]);
      const silent = await observe(pending, ["--result=none", "--polls=6"]);
      expect(silent.json).toMatchObject({ nextAction: "reconcile-retrigger", attempts: 12 });
      expect(silent.json).not.toHaveProperty("outcome");
      expect(handoffRows(pending).at(-1)).toMatchObject({ retrigger: { state: retrigger.state } });
    }

    // After a completed retrigger the second poll carries the running total and decides.
    const completed = {
      state: "receipt-completed",
      ...RETRIGGER,
      remote: NEW_HEAD,
      receipt: "retrigger-1",
    };
    const afterRetrigger = (over: Record<string, unknown>) =>
      persisted("2026-11-01T00:02:00Z", { phase: "repoll", retrigger: completed, ...over });
    const quietNoCi = await handoffRepo();
    persist(quietNoCi, [afterRetrigger({})]);
    expect(await observe(quietNoCi, ["--result=none", "--polls=6"])).toMatchObject({
      json: { phase: "repoll", attempts: 12, nextAction: "verdict", outcome: "no-ci" },
    });
    const declared = await handoffRepo({ ciFile: true });
    persist(declared, [afterRetrigger({})]);
    expect((await observe(declared, ["--result=none", "--polls=6"])).json).toMatchObject({
      outcome: "unresolved",
      reason: "ci-declared-no-run",
    });
    const healed = await handoffRepo();
    persist(healed, [afterRetrigger({})]);
    expect((await observe(healed, ["--result=pending", "--polls=1"])).json).toMatchObject({
      phase: "repoll",
      nextAction: "verdict",
      outcome: "self-healed",
      attempts: 7,
    });

    // Evidence for another head, PR or repository is stale: it adds nothing and decides nothing.
    const moved = await handoffRepo();
    persist(moved, [
      persisted("2026-11-01T00:03:00Z", {
        target: { ...TARGET, head: OTHER_HEAD },
        observation: { result: "success", attempts: 9, errors: 0 },
      }),
      persisted("2026-11-01T00:03:30Z", {
        target: { ...TARGET, pr: "8" },
        observation: { result: "failure", attempts: 9, errors: 0 },
      }),
      persisted("2026-11-01T00:04:00Z", {
        target: { ...TARGET, repo: "other/example" },
        observation: { result: "success", attempts: 9, errors: 0 },
      }),
    ]);
    const current = await observe(moved, ["--result=none", "--polls=1"]);
    expect(current.json).toMatchObject({
      phase: "poll",
      attempts: 1,
      nextAction: "poll-again",
      stale: 3,
    });
    expect(current.json).not.toHaveProperty("outcome");
    // The same state asked for the other head answers from that head's own evidence only.
    const other = await observe(moved, ["--result=pending", "--polls=1"], { head: OTHER_HEAD });
    expect(other.json).toMatchObject({ attempts: 10, outcome: "dispatched", stale: 3 });

    // A target that does not name its head, PR and repository cannot ask for a decision.
    for (const missing of ["--head=", "--repo=", "--pr="]) {
      const bad = await cli(moved.cwd, [
        "handoff",
        `--invocation=${moved.id}`,
        "--repo=example/example",
        "--pr=7",
        `--head=${HEAD}`,
        `--branch=${TARGET.branch}`,
        missing,
        "--result=none",
        "--polls=1",
      ]);
      expect(bad.code).toBe(2);
    }
  });

  /**
   * One poll per phase on both sides, so the gate and the turn loop see the same evidence.
   * `repoll` puts HEAD on a re-trigger commit whose receipt is already persisted.
   */
  async function parityRepo(o: { phase: "poll" | "repoll"; message: string; ciFile?: boolean }) {
    const repo = await handoffRepo({ ciFile: o.ciFile });
    const firstMessage = { poll: o.message, repoll: "chore(1-x): close-workflow" }[o.phase];
    gitIn(repo.cwd, "commit", "-q", "--allow-empty", "-m", firstMessage);
    const original = gitIn(repo.cwd, "rev-parse", "HEAD");
    const extra = { poll: [], repoll: [o.message] }[o.phase];
    for (const m of extra) gitIn(repo.cwd, "commit", "-q", "--allow-empty", "-m", m);
    const head = gitIn(repo.cwd, "rev-parse", "HEAD");
    const target = { ...TARGET, repo: "local/origin", head: original };
    const receipt = {
      state: "receipt-completed",
      original,
      commit: head,
      ref: "refs/heads/feat/1-x",
      remote: head,
      receipt: "retrigger-1",
    };
    const seed = {
      poll: [],
      repoll: [
        persisted("2026-11-01T00:01:00Z", {
          phase: "repoll",
          target,
          observation: { result: "none", attempts: 1, errors: 0 },
          retrigger: receipt,
        }),
      ],
    }[o.phase];
    persist(repo, seed);
    return { ...repo, head };
  }
  const verdictOf = (v: { outcome?: unknown; reason?: unknown } | null | undefined) => ({
    outcome: v?.outcome,
    reason: v?.reason,
  });

  const CLEAN_RETRIGGER = "chore(1-x): re-trigger";
  const SUPPRESSED_RETRIGGER = "chore(1-x): re-trigger [skip ci]";
  it.each([
    ["poll", "a run found", "chore(1-x): close-workflow", false, "found", "dispatched", undefined],
    [
      "poll",
      "every poll errored",
      "chore(1-x): close-workflow",
      false,
      "err",
      "unresolved",
      "gh-error",
    ],
    [
      "poll",
      "no run on a suppressed head",
      "chore(1-x): close-workflow bkit [skip ci]",
      false,
      "none",
      "unresolved",
      "timeout-dirty",
    ],
    ["repoll", "a run found", CLEAN_RETRIGGER, false, "found", "self-healed", undefined],
    ["repoll", "every re-poll errored", CLEAN_RETRIGGER, false, "err", "unresolved", "gh-error"],
    ["repoll", "no run and no CI declared", CLEAN_RETRIGGER, false, "none", "no-ci", undefined],
    [
      "repoll",
      "no run and CI declared",
      CLEAN_RETRIGGER,
      true,
      "none",
      "unresolved",
      "ci-declared-no-run",
    ],
    [
      "repoll",
      "no run on a suppressed re-trigger",
      SUPPRESSED_RETRIGGER,
      false,
      "none",
      "unresolved",
      "retrigger-suppressed",
    ],
    [
      "repoll",
      "a run found on a suppressed re-trigger",
      SUPPRESSED_RETRIGGER,
      false,
      "found",
      "unresolved",
      "retrigger-suppressed",
    ],
  ] as const)(
    "the gate and runs handoff reach the same verdict: %s, %s",
    async (phase, _why, message, ciFile, seen, outcome, reason) => {
      const replies = { found: rollup("bkit-tests-unit"), none: rollup("vercel"), err: fail };
      const results = { found: "pending", none: "none", err: "provider-error" } as const;
      const gateRepo = await parityRepo({ phase, message, ciFile });
      const gate = await ciDispatchGate(
        {
          cwd: gateRepo.cwd,
          pr: "7",
          fid: "1-x",
          autoRouteSuffix: "",
          budgetS: 10,
          intervalS: 10,
          handoff: handoffAt(gateRepo.status),
        },
        { gh: sequenceGh([replies[seen]]).gh, sleep: instant, log: noLog },
      );
      const loopRepo = await parityRepo({ phase, message, ciFile });
      const loop = await cli(loopRepo.cwd, [
        "handoff",
        `--invocation=${loopRepo.id}`,
        "--repo=local/origin",
        "--pr=7",
        `--head=${loopRepo.head}`,
        `--branch=${TARGET.branch}`,
        "--budget-s=10",
        "--interval-s=10",
        `--result=${results[seen]}`,
        "--polls=1",
      ]);
      expect(loop.code).toBe(0);
      expect(verdictOf(gate.ciDispatch)).toEqual({ outcome, reason });
      expect(verdictOf(loop.json)).toEqual({ outcome, reason });
    },
  );
});
