// audits/templates/cloud-ctx-step.integration.test.ts — bkit-cloud.yml's `context` job steps:
// the "Check runner credentials" (gate) step's per-job enablement, and the "Resolve phase +
// brief context" (ctx) step's FID recovery, cross-session loop-bound cap, stale-run guard,
// and marker-based gating for post-merge dev CI.
//
// Spawns the REAL extracted step bash (dedented straight out of the rendered YAML); the ctx
// step runs against a real git fixture + a stubbed `gh`.
//
// Extraction is text-based (indentation-driven), not a YAML parse: each step is a single
// `run: |` block scalar.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { requireTsx } from "../../../../../vitest.tsx-bin";

const REPO_ROOT = path.resolve(__dirname, "../../../../..");
const TEMPLATE_PATH = path.join(REPO_ROOT, ".bkit/templates/.github/workflows/bkit-cloud.yml");

const hasTools =
  spawnSync("git", ["--version"]).status === 0 &&
  spawnSync("jq", ["--version"]).status === 0 &&
  spawnSync("bash", ["--version"]).status === 0;

// ---------------------------------------------------------------------------
// Extraction — pull a named step's `run: |` block out of the raw template. Both
// extracted steps live once, in the shared `context` job.
// ---------------------------------------------------------------------------
function extractStepScript(yaml: string, stepName: string): string {
  const nameIdx = yaml.indexOf(`- name: ${stepName}`);
  if (nameIdx === -1) throw new Error(`step "${stepName}" not found`);
  const afterName = yaml.slice(nameIdx);
  const runToken = "run: |";
  const runIdx = afterName.indexOf(runToken);
  if (runIdx === -1) throw new Error(`run: | not found after step "${stepName}"`);
  const runLineStart = afterName.lastIndexOf("\n", runIdx) + 1;
  const runIndent = runIdx - runLineStart;
  const afterRun = afterName.slice(runIdx + runToken.length);
  const lines = afterRun.split("\n").slice(1); // drop remainder of the "run: |" line
  const collected: string[] = [];
  for (const line of lines) {
    if (line.trim() === "") {
      collected.push("");
      continue;
    }
    const indent = line.length - line.trimStart().length;
    if (indent <= runIndent) break; // next step / EOF
    collected.push(line);
  }
  const nonBlank = collected.filter((l) => l.trim() !== "");
  const minIndent = Math.min(...nonBlank.map((l) => l.length - l.trimStart().length));
  return collected.map((l) => (l.trim() === "" ? "" : l.slice(minIndent))).join("\n");
}

const rawTemplate = fs.readFileSync(TEMPLATE_PATH, "utf-8");
const CTX_SCRIPT = hasTools ? extractStepScript(rawTemplate, "Resolve phase + brief context") : "";
const GATE_SCRIPT = extractStepScript(rawTemplate, "Check runner credentials");
const SELECT_SCRIPT = extractStepScript(rawTemplate, "Select agent job");
const hasBash = spawnSync("bash", ["--version"]).status === 0;

// ---------------------------------------------------------------------------
// gh stub — a single script whose behaviour is driven entirely by env vars,
// so one binary serves every scenario below without per-test file churn.
// ---------------------------------------------------------------------------
const GH_STUB = `#!/usr/bin/env bash
[ -n "\${STUB_GH_LOG:-}" ] && printf '%s\\n' "$*" >> "$STUB_GH_LOG"
case "$*" in
  "run list "*"--json databaseId,headSha,status,conclusion"*)
    printf '%s' "\${STUB_RUN_LIST_JSON:-[]}"
    ;;
  "run list "*"--workflow bkit-ci.yml"*)
    printf '%s' "\${STUB_LATEST_CI_SHA:-}"
    ;;
  "issue view "*"--json labels"*)
    printf '%s\\n' "\${STUB_ISSUE_LABELS:-}"
    ;;
  "pr list "*"--base dev --state open"*)
    printf '%s' "\${STUB_PR_NUMBER:-}"
    ;;
  "pr view "*"--json headRefName,headRefOid,state,url,body"*)
    printf '%s' "\${STUB_PR_VIEW_JSON:-}"
    ;;
  "pr view "*"--json body"*)
    printf '%s' "\${STUB_PR_BODY:-}"
    ;;
  "api repos/"*"/pulls"*)
    printf '%s' "\${STUB_API_PR_BODY:-}"
    ;;
  "api --paginate "*"/comments"*)
    ;;
  "api repos/"*"/issues/"*)
    printf '%s' "\${STUB_ISSUE_LABELS:-}" | jq -Rn '{title:"t",state:(env.STUB_ISSUE_STATE // "open"),html_url:"u",body:"",labels:[inputs | select(. != "") | {name: .}]}'
    ;;
  *)
    echo "gh-stub: unhandled invocation: $*" >&2
    exit 1
    ;;
esac
`;

function git(cwd: string, ...args: string[]): void {
  const res = spawnSync("git", args, { cwd, encoding: "utf8" });
  if (res.status !== 0) {
    throw new Error(`git ${args.join(" ")} failed: ${res.stderr}`);
  }
}

interface Fixture {
  workspaceDir: string;
  originDir: string;
  stubBinDir: string;
}

function setupFixture(tmpRoot: string): Fixture {
  const workspaceDir = fs.mkdtempSync(path.join(tmpRoot, "ws-"));
  const originDir = fs.mkdtempSync(path.join(tmpRoot, "origin-"));

  git(originDir, "init", "-q", "--bare");

  git(workspaceDir, "init", "-q", "-b", "dev");
  git(workspaceDir, "config", "user.email", "t@t.co");
  git(workspaceDir, "config", "user.name", "t");
  git(workspaceDir, "remote", "add", "origin", originDir);

  fs.mkdirSync(path.join(workspaceDir, "docs/plans"), { recursive: true });
  fs.writeFileSync(path.join(workspaceDir, "README.md"), "fixture\n");
  fs.writeFileSync(
    path.join(workspaceDir, "package.json"),
    JSON.stringify({ name: "c", bkit: { tracker: { default: "github" } } }),
  );
  git(workspaceDir, "add", "-A");
  git(workspaceDir, "commit", "-qm", "base");
  git(workspaceDir, "push", "-u", "-q", "origin", "dev");

  const stubBinDir = fs.mkdtempSync(path.join(tmpRoot, "bin-"));
  const ghPath = path.join(stubBinDir, "gh");
  fs.writeFileSync(ghPath, GH_STUB, { mode: 0o755 });

  // The consumer's own bkit, as the runner's lockfile install leaves it. `issues fetch` answers
  // with a recorded reply when STUB_FETCH_EXIT is set, else runs the real CLI (against the
  // stub gh); every other verb is the real CLI.
  const bkitPath = path.join(workspaceDir, "node_modules/.bin/bkit");
  fs.mkdirSync(path.dirname(bkitPath), { recursive: true });
  fs.writeFileSync(
    bkitPath,
    `#!/usr/bin/env bash
if [ "$1" = "issues" ] && [ "$2" = "fetch" ] && [ -n "\${STUB_FETCH_EXIT+x}" ]; then
  printf '%s' "\${STUB_FETCH_OUT-}"
  exit "$STUB_FETCH_EXIT"
fi
exec "${requireTsx()}" "${path.join(REPO_ROOT, ".bkit/core/engine/cli.ts")}" "$@"
`,
    { mode: 0o755 },
  );

  return { workspaceDir, originDir, stubBinDir };
}

/** Installs a pre-receive hook on the bare origin that rejects every push. */
function rejectAllPushes(originDir: string): void {
  const hooksDir = path.join(originDir, "hooks");
  fs.mkdirSync(hooksDir, { recursive: true });
  fs.writeFileSync(path.join(hooksDir, "pre-receive"), "#!/bin/sh\nexit 1\n", { mode: 0o755 });
}

interface RunResult {
  status: number | null;
  stdout: string;
  stderr: string;
  outputs: Record<string, string>;
  summary: string;
}

/**
 * The dev arm names the FID through `bkit fids parse --prompt-file` (a `logs/{FID}/` folder) and
 * takes the issue from the FID's feature row in `.bkit/issues.jsonl`. A dev run whose subject
 * scopes a slug-shaped FID gets both, unless the test seeded its own `.bkit/issues.jsonl`.
 */
function seedDevFeature(workspaceDir: string, subject: string): void {
  const fid = /^\w+\(([a-z0-9][a-z0-9-]*)\):/.exec(subject.split("\n")[0] ?? "")?.[1];
  if (!fid) return;
  if (statusDirs(workspaceDir, fid).length === 0) {
    fs.mkdirSync(path.join(workspaceDir, "docs/plans/202611/logs", fid), { recursive: true });
  }
  const rows = path.join(workspaceDir, ".bkit/issues.jsonl");
  if (fs.existsSync(rows)) return;
  fs.mkdirSync(path.dirname(rows), { recursive: true });
  fs.writeFileSync(rows, JSON.stringify({ schema: 2, kind: "feature", key: fid }) + "\n");
}

function runCtxStep(fixture: Fixture, env: Record<string, string>): RunResult {
  if (env.BRANCH === "dev" && env.COMMIT_MSG !== undefined) {
    seedDevFeature(fixture.workspaceDir, env.COMMIT_MSG);
  }
  const outputFile = path.join(fixture.workspaceDir, `.gh-output-${Math.random()}`);
  const summaryFile = path.join(fixture.workspaceDir, `.gh-summary-${Math.random()}`);
  fs.writeFileSync(outputFile, "");
  fs.writeFileSync(summaryFile, "");
  const res = spawnSync("bash", ["-c", CTX_SCRIPT], {
    cwd: fixture.workspaceDir,
    encoding: "utf8",
    env: {
      ...process.env,
      PATH: `${fixture.stubBinDir}:${process.env.PATH}`,
      GITHUB_OUTPUT: outputFile,
      GITHUB_STEP_SUMMARY: summaryFile,
      GITHUB_WORKSPACE: fixture.workspaceDir,
      GITHUB_REPOSITORY: "owner/repo",
      GH_TOKEN: "dummy",
      ...env,
    },
  });
  const summary = fs.existsSync(summaryFile) ? fs.readFileSync(summaryFile, "utf8") : "";
  const raw = fs.existsSync(outputFile) ? fs.readFileSync(outputFile, "utf8") : "";
  const outputs: Record<string, string> = {};
  for (const line of raw.split("\n")) {
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    outputs[line.slice(0, eq)] = line.slice(eq + 1);
  }
  return {
    status: res.status,
    stdout: res.stdout ?? "",
    stderr: res.stderr ?? "",
    outputs,
    summary,
  };
}

function seedDevDispatchRows(workspaceDir: string, fid: string, headShas: string[]): void {
  const dir = path.join(workspaceDir, "docs/plans/202607/logs", fid);
  fs.mkdirSync(dir, { recursive: true });
  const rows = headShas
    .map((sha) =>
      JSON.stringify({
        type: "dev-dispatch",
        workflow: "auto",
        at: "2026-07-01T00:00:00Z",
        fid,
        headSha: sha,
        parentSha: "parent",
      }),
    )
    .join("\n");
  fs.writeFileSync(path.join(dir, "status.jsonl"), rows + "\n");
}

/**
 * Every `docs/plans/<YYYYMM>/logs/<fid>/` the ctx step could have used.
 *
 * NOT a hardcoded bucket: the step discovers an existing one and falls back to
 * `date -u +%Y%m` when the FID has no logs yet, so an unseeded fixture writes to
 * whatever month the suite runs in. A pinned month passes only while it is the
 * current month. Mirror the step's own discovery instead.
 */
function statusDirs(workspaceDir: string, fid: string): string[] {
  const plans = path.join(workspaceDir, "docs/plans");
  if (!fs.existsSync(plans)) return [];
  return fs
    .readdirSync(plans)
    .map((bucket) => path.join(plans, bucket, "logs", fid))
    .filter((dir) => fs.existsSync(dir));
}

function readStatusRows(workspaceDir: string, fid: string): unknown[] {
  return statusDirs(workspaceDir, fid).flatMap((dir) => {
    const file = path.join(dir, "status.jsonl");
    if (!fs.existsSync(file)) return [];
    return fs
      .readFileSync(file, "utf8")
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as unknown);
  });
}

/** The `dev-dispatch-dropped` row the step wrote to the run summary, or null when it wrote none. */
function devDispatchDroppedRow(
  summary: string,
): { type: string; fid: string; headSha: string; latestSha: string } | null {
  const line = /^\{"type":"dev-dispatch-dropped".*$/m.exec(summary)?.[0] ?? "null";
  return JSON.parse(line) as ReturnType<typeof devDispatchDroppedRow>;
}

/** The step's `arg` output; "" when the step did not set one. */
function outputArg(result: RunResult): string {
  return result.outputs.arg ?? "";
}

describe.skipIf(!hasTools)("bkit-cloud.yml ctx step — extracted bash (#363)", () => {
  let tmpRoot: string;
  let fixture: Fixture;

  beforeEach(() => {
    tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cloud-ctx-"));
    fixture = setupFixture(tmpRoot);
  });

  afterEach(() => {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  });

  // -------------------------------------------------------------------------
  // T3/T4 — dev-branch FID recovery + success/failure routing
  // -------------------------------------------------------------------------
  describe("dev path — FID recovery + success/failure routing (T3, T4)", () => {
    it("dev CI failure dispatches debug with FID recovered from the squash-merge commit scope", () => {
      const result = runCtxStep(fixture, {
        EVENT: "workflow_run",
        CONCLUSION: "failure",
        BRANCH: "dev",
        COMMIT_MSG: "feat(363-widen-bkit-cloud-trigger): widen trigger (#500) bkit [auto route]",
        HEAD_SHA: "abc1234",
        STUB_LATEST_CI_SHA: "abc1234", // not stale
        STUB_ISSUE_LABELS: "bkit:auto",
      });
      expect(result.outputs.skip).toBe("false");
      expect(result.outputs.phase).toBe("debug");
      expect(result.outputs.arg).toBe("363-widen-bkit-cloud-trigger");
    });

    it("dev CI success is a no-op — skip=true, no dispatch, no counter write", () => {
      const result = runCtxStep(fixture, {
        EVENT: "workflow_run",
        CONCLUSION: "success",
        BRANCH: "dev",
        COMMIT_MSG: "feat(363-widen-bkit-cloud-trigger): widen trigger (#500) bkit [auto route]",
        HEAD_SHA: "abc1234",
      });
      expect(result.outputs.skip).toBe("true");
      expect(result.outputs.phase).toBeUndefined();
      expect(readStatusRows(fixture.workspaceDir, "363-widen-bkit-cloud-trigger")).toEqual([]);
    });

    it("a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash", () => {
      const result = runCtxStep(fixture, {
        EVENT: "workflow_run",
        CONCLUSION: "failure",
        BRANCH: "dev",
        COMMIT_MSG: "Manual push straight to dev, no conventional scope",
        HEAD_SHA: "def5678",
        STUB_API_PR_BODY: "", // linked-PR fallback also yields nothing
      });
      expect(result.status).toBe(0);
      expect(result.outputs.skip).toBe("true");
      expect(result.outputs.phase).toBeUndefined();
    });
  });

  // -------------------------------------------------------------------------
  // T16 — dev-path FID recovery is shape-tolerant (GitHub + Linear slugs)
  // -------------------------------------------------------------------------
  it("T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches", () => {
    fs.writeFileSync(
      path.join(fixture.workspaceDir, "package.json"),
      JSON.stringify({ name: "c", bkit: { tracker: { default: "linear" } } }),
    );
    const result = runCtxStep(fixture, {
      EVENT: "workflow_run",
      CONCLUSION: "failure",
      BRANCH: "dev",
      COMMIT_MSG: "feat(bar-123-auth): add OAuth flow (#9) bkit [auto route]",
      HEAD_SHA: "sha-linear",
      STUB_LATEST_CI_SHA: "sha-linear",
      STUB_FETCH_EXIT: "0",
      STUB_FETCH_OUT: JSON.stringify({
        title: "t",
        url: "u",
        state: "In Progress",
        labels: ["bkit:auto"],
        terminal: false,
        files: {},
      }),
    });
    expect(result.outputs.skip).toBe("false");
    expect(result.outputs.arg).toBe("bar-123-auth");
  });

  // The tracker comes from package.json, never from the FID's shape: under the github tracker a
  // Jira-shaped key (ab1-123-slug) has no issue id, so the gate stops before any counter write.
  // Under jira the same shape dispatches (see the ab2-12 test below).
  it("T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch", () => {
    const result = runCtxStep(fixture, {
      EVENT: "workflow_run",
      CONCLUSION: "failure",
      BRANCH: "dev",
      COMMIT_MSG: "feat(ab1-123-auth): add OAuth flow (#9) bkit [auto route]",
      HEAD_SHA: "sha-jira",
      STUB_LATEST_CI_SHA: "sha-jira",
      STUB_ISSUE_LABELS: "bkit:auto",
      STUB_API_PR_BODY: "",
    });
    expect(result.status).toBe(0);
    expect(result.outputs.skip).toBe("true");
    expect(result.outputs.phase).toBeUndefined();
    expect(readStatusRows(fixture.workspaceDir, "ab1-123-auth")).toEqual([]);
  });

  // -------------------------------------------------------------------------
  // Tracker-agnostic gate — the label is read through the consumer's own bkit
  // (`issues fetch`); every outcome is a log line plus one summary row.
  // -------------------------------------------------------------------------
  describe("feat/** path — bkit_gate outcomes", () => {
    const FEAT_FID = "363-widen-bkit-cloud-trigger";
    const featRun = (
      env: Record<string, string>,
      marker: string = `<!-- bkit:issue=#363 bkit:fid=${FEAT_FID} -->`,
      branch: string = `feat/${FEAT_FID}`,
    ) =>
      runCtxStep(fixture, {
        EVENT: "workflow_run",
        CONCLUSION: "failure",
        BRANCH: branch,
        COMMIT_MSG: "chore: summary bkit [auto route]",
        HEAD_SHA: "gate-sha",
        STUB_PR_NUMBER: "77",
        STUB_PR_BODY: marker,
        ...env,
      });
    const setTracker = (tracker: string) =>
      fs.writeFileSync(
        path.join(fixture.workspaceDir, "package.json"),
        JSON.stringify({ name: "c", bkit: { tracker: { default: tracker } } }),
      );
    const verdictRow = (summary: string, verdict: string) =>
      new RegExp(`^\\|.*\\|\\s*${verdict}\\s*\\|`, "m").test(summary);
    const recorded = (labels: string[]) =>
      JSON.stringify({ title: "t", url: "u", state: "Todo", labels, terminal: false, files: {} });

    it("github feat run passes the gate through the real bkit and stub gh", () => {
      const ghLog = path.join(tmpRoot, "gh.log");
      const result = featRun({ STUB_ISSUE_LABELS: "bkit:auto", STUB_GH_LOG: ghLog });
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("false");
      expect(result.outputs.phase).toBe("debug");
      expect(result.outputs.arg).toBe("77");
      const calls = fs.readFileSync(ghLog, "utf8");
      expect(calls).toMatch(/api repos\/[^ ]*\/issues\/363/);
      expect(calls).not.toContain("issue view");
      expect(verdictRow(result.summary, "pass")).toBe(true);
    });

    it("label removed gives label-absent, skip and a summary row", () => {
      const result = featRun({ STUB_ISSUE_LABELS: "bkit:ship" });
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("true");
      expect(result.outputs.phase).toBeUndefined();
      expect(result.stdout).toContain("::notice::");
      expect(result.stdout).toContain("label-absent");
      expect(verdictRow(result.summary, "label-absent")).toBe(true);
    });

    it("%s recorded fetch reply carrying bkit:auto passes the gate", () => {
      const cases: Array<[string, string, string]> = [
        ["linear", "<!-- bkit:issue=BAR-123 bkit:fid=bar-123-auth -->", "feat/bar-123-auth"],
        [
          "jira",
          "<!-- bkit:issue=AB2-12 bkit:fid=ab2-12-login-retry -->",
          "feat/ab2-12-login-retry",
        ],
      ];
      for (const [tracker, marker, branch] of cases) {
        const ctx = `case ${tracker}`;
        setTracker(tracker);
        const result = featRun(
          { STUB_FETCH_EXIT: "0", STUB_FETCH_OUT: recorded(["bkit:auto"]) },
          marker,
          branch,
        );
        expect(result.status, `${ctx}: ${result.stderr}`).toBe(0);
        expect(result.outputs.skip, ctx).toBe("false");
        expect(result.outputs.phase, ctx).toBe("debug");
        expect(result.stdout, ctx).not.toContain("serves the GitHub tracker only");
      }
    });

    it("jira marker AB2-12 dispatches", () => {
      setTracker("jira");
      const result = featRun(
        { STUB_FETCH_EXIT: "0", STUB_FETCH_OUT: recorded(["bkit:auto", "other"]) },
        "<!-- bkit:issue=AB2-12 bkit:fid=ab2-12-login-retry -->",
        "feat/ab2-12-login-retry",
      );
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("false");
      expect(result.outputs.phase).toBe("debug");
      expect(result.outputs.arg).toBe("77");
    });

    it("exit 80 reason=auth with BKIT_JIRA_API_KEY empty warns naming the secret and exits green", () => {
      setTracker("jira");
      const result = featRun(
        {
          STUB_FETCH_EXIT: "80",
          STUB_FETCH_OUT: JSON.stringify({ reason: "auth" }),
          BKIT_JIRA_API_KEY: "",
        },
        "<!-- bkit:issue=AB2-12 bkit:fid=ab2-12-login-retry -->",
        "feat/ab2-12-login-retry",
      );
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("true");
      expect(result.outputs.phase).toBeUndefined();
      expect(result.stdout).toContain("::warning::");
      expect(result.stdout).toContain("BKIT_JIRA_API_KEY");
      expect(verdictRow(result.summary, "unreadable")).toBe(true);
    });

    it("exit 80 reason=auth with BKIT_JIRA_API_KEY set names the secret but never prints its value", () => {
      setTracker("jira");
      const result = featRun(
        {
          STUB_FETCH_EXIT: "80",
          STUB_FETCH_OUT: JSON.stringify({ reason: "auth" }),
          BKIT_JIRA_API_KEY: "jira-secret-value",
        },
        "<!-- bkit:issue=AB2-12 bkit:fid=ab2-12-login-retry -->",
        "feat/ab2-12-login-retry",
      );
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("true");
      expect(result.stdout).toContain("BKIT_JIRA_API_KEY");
      expect(result.stdout).toContain("set but rejected");
      expect(result.stdout).not.toContain("jira-secret-value");
      expect(result.stderr).not.toContain("jira-secret-value");
      expect(result.summary).not.toContain("jira-secret-value");
    });

    it("exit 80 reason=%s is unreadable with that reason and exits green", () => {
      for (const reason of ["network", "not-found"]) {
        const ctx = `reason ${reason}`;
        const result = featRun({
          STUB_FETCH_EXIT: "80",
          STUB_FETCH_OUT: JSON.stringify({ reason }),
        });
        expect(result.status, `${ctx}: ${result.stderr}`).toBe(0);
        expect(result.outputs.skip, ctx).toBe("true");
        expect(result.outputs.phase, ctx).toBeUndefined();
        expect(result.stdout, ctx).toContain("unreadable");
        expect(result.stdout, ctx).toContain(reason);
        expect(result.stdout, ctx).not.toContain("label-absent");
        expect(verdictRow(result.summary, "unreadable"), ctx).toBe(true);
        expect(result.summary, ctx).toContain(reason);
        expect(verdictRow(result.summary, "label-absent"), ctx).toBe(false);
      }
    });

    it("%s fetch output is unreadable reason=output-unparseable", () => {
      const cases: Array<[string, string]> = [
        ["empty", ""],
        ["non-array", JSON.stringify({ title: "t", labels: "bkit:auto" })],
      ];
      for (const [name, out] of cases) {
        const ctx = `case ${name}`;
        const result = featRun({ STUB_FETCH_EXIT: "0", STUB_FETCH_OUT: out });
        expect(result.status, `${ctx}: ${result.stderr}`).toBe(0);
        expect(result.outputs.skip, ctx).toBe("true");
        expect(result.outputs.phase, ctx).toBeUndefined();
        expect(result.stdout, ctx).toContain("output-unparseable");
        expect(verdictRow(result.summary, "unreadable"), ctx).toBe(true);
        expect(verdictRow(result.summary, "label-absent"), ctx).toBe(false);
        expect(verdictRow(result.summary, "pass"), ctx).toBe(false);
      }
    });

    it("absent node_modules/.bin/bkit warns bkit unavailable and exits green", () => {
      fs.rmSync(path.join(fixture.workspaceDir, "node_modules"), { recursive: true, force: true });
      const result = featRun({ STUB_ISSUE_LABELS: "bkit:auto" });
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("true");
      expect(result.outputs.phase).toBeUndefined();
      expect(result.stdout).toContain("::warning::");
      expect(result.stdout).toMatch(/bkit[ -]unavailable/);
    });

    it("feat branch with no marker and no feature row gives no-issue", () => {
      const ghLog = path.join(tmpRoot, "gh.log");
      fs.writeFileSync(ghLog, "");
      const result = featRun({ STUB_ISSUE_LABELS: "bkit:auto", STUB_GH_LOG: ghLog }, "");
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("true");
      expect(result.outputs.phase).toBeUndefined();
      expect(result.stdout).toContain("no-issue");
      expect(verdictRow(result.summary, "no-issue")).toBe(true);
      const calls = fs.readFileSync(ghLog, "utf8");
      expect(calls).not.toMatch(/\/issues\/363/);
    });
  });

  // -------------------------------------------------------------------------
  // Dev arm — FID through `bkit fids parse --prompt-file`, issue through the feature row.
  // -------------------------------------------------------------------------
  describe("dev path — engine parse of the squash subject and merged-PR body", () => {
    const seedFeature = (fid: string) => {
      fs.mkdirSync(path.join(fixture.workspaceDir, "docs/plans/202611/logs", fid), {
        recursive: true,
      });
      fs.mkdirSync(path.join(fixture.workspaceDir, ".bkit"), { recursive: true });
      fs.writeFileSync(
        path.join(fixture.workspaceDir, ".bkit/issues.jsonl"),
        JSON.stringify({ schema: 2, kind: "feature", key: fid }) + "\n",
      );
    };
    const setTracker = (tracker: string) =>
      fs.writeFileSync(
        path.join(fixture.workspaceDir, "package.json"),
        JSON.stringify({ name: "c", bkit: { tracker: { default: tracker } } }),
      );
    const spyBkit = (logFile: string) => {
      const bin = path.join(fixture.workspaceDir, "node_modules/.bin/bkit");
      fs.renameSync(bin, `${bin}-real`);
      fs.writeFileSync(
        bin,
        `#!/usr/bin/env bash\nprintf '%s\\n' "$*" >> "${logFile}"\nexec "${bin}-real" "$@"\n`,
        { mode: 0o755 },
      );
    };
    const devRun = (commitMsg: string, env: Record<string, string> = {}) =>
      runCtxStep(fixture, {
        EVENT: "workflow_run",
        CONCLUSION: "failure",
        BRANCH: "dev",
        COMMIT_MSG: commitMsg,
        HEAD_SHA: "dev-sha",
        STUB_LATEST_CI_SHA: "dev-sha",
        STUB_ISSUE_LABELS: "bkit:auto",
        ...env,
      });
    const recorded = (state: string, terminal: boolean) =>
      JSON.stringify({
        title: "t",
        url: "u",
        state,
        labels: ["bkit:auto"],
        terminal,
        files: {},
      });
    const FID = "363-widen-bkit-cloud-trigger";
    /** Every file and directory under the workspace, minus run scratch, .git and node_modules. */
    const tree = (): string[] => {
      const out: string[] = [];
      const walk = (dir: string) => {
        for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
          if (e.name === ".git" || e.name === "node_modules" || e.name.startsWith(".gh-")) continue;
          const p = path.join(dir, e.name);
          out.push(path.relative(fixture.workspaceDir, p));
          if (e.isDirectory()) walk(p);
        }
      };
      walk(fixture.workspaceDir);
      return out.sort();
    };

    it("dev subject feat(<fid>): resolves the FID via --prompt-file and the issue via the feature row", () => {
      seedFeature(FID);
      const bkitLog = path.join(tmpRoot, "bkit.log");
      const ghLog = path.join(tmpRoot, "gh.log");
      fs.writeFileSync(bkitLog, "");
      spyBkit(bkitLog);
      const result = devRun(`feat(${FID}): widen trigger (#500) bkit [auto route]`, {
        STUB_GH_LOG: ghLog,
      });
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("false");
      expect(result.outputs.phase).toBe("debug");
      expect(result.outputs.arg).toBe(FID);
      const bkitCalls = fs.readFileSync(bkitLog, "utf8");
      expect(bkitCalls).toMatch(/fids parse --prompt-file \S+ --json/);
      expect(bkitCalls).toContain(`--branch feat/${FID}`);
      const ghCalls = fs.readFileSync(ghLog, "utf8");
      expect(ghCalls).toMatch(/issues\/363/);
      expect(ghCalls).not.toMatch(/issues\/500/);
    });

    it("linear-shaped FID under the github tracker gives no-issue and no dispatch", () => {
      seedFeature("bar-123-auth");
      const ghLog = path.join(tmpRoot, "gh.log");
      fs.writeFileSync(ghLog, "");
      const result = devRun("feat(bar-123-auth): add OAuth flow (#9) bkit [auto route]", {
        STUB_GH_LOG: ghLog,
      });
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("true");
      expect(result.outputs.phase).toBeUndefined();
      expect(result.stdout).toContain("no-issue");
      expect(fs.readFileSync(ghLog, "utf8")).not.toMatch(/\/issues\//);
      expect(readStatusRows(fixture.workspaceDir, "bar-123-auth")).toEqual([]);
    });

    it("dev subject naming several issues is a no-FID no-op", () => {
      seedFeature(FID);
      const result = devRun(
        `feat(${FID}): handle issue #11 and issue #12 (#500) bkit [auto route]`,
        { STUB_API_PR_BODY: "" },
      );
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("true");
      expect(result.outputs.phase).toBeUndefined();
      expect(readStatusRows(fixture.workspaceDir, FID)).toEqual([]);
    });

    it("dev arm with absent node_modules/.bin/bkit warns bkit unavailable and exits green", () => {
      seedFeature(FID);
      fs.rmSync(path.join(fixture.workspaceDir, "node_modules"), { recursive: true, force: true });
      const result = devRun(`feat(${FID}): x bkit [auto route]`);
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("true");
      expect(result.outputs.phase).toBeUndefined();
      expect(result.stdout).toContain(
        "::warning::[bkit-cloud] gate: unreadable (bkit-unavailable)",
      );
      expect(result.stdout).not.toContain("Cannot derive FID");
      expect(result.summary).toMatch(/^\|.*\|\s*unreadable\s*\|\s*bkit-unavailable\s*\|/m);
      expect(JSON.stringify(readStatusRows(fixture.workspaceDir, FID))).not.toContain(
        "dev-dispatch",
      );
    });

    it("dev arm passes the gate for a closed issue that still carries bkit:auto", () => {
      seedFeature(FID);
      const result = devRun(`feat(${FID}): widen trigger (#500) bkit [auto route]`, {
        STUB_FETCH_EXIT: "0",
        STUB_FETCH_OUT: recorded("Done", true),
      });
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("false");
      expect(result.outputs.phase).toBe("debug");
      expect(result.outputs.arg).toBe(FID);
      expect(new RegExp(`^\\|.*\\|\\s*pass\\s*\\|`, "m").test(result.summary)).toBe(true);
      expect(readStatusRows(fixture.workspaceDir, FID)).toHaveLength(1);
    });

    it("dev subject feat(ab2-12-login-retry) under jira passes bkit_dev_dispatch_guard and dispatches", () => {
      const jiraFid = "ab2-12-login-retry";
      setTracker("jira");
      seedFeature(jiraFid);
      const result = devRun(`feat(${jiraFid}): retry login (#9) bkit [auto route]`, {
        STUB_FETCH_EXIT: "0",
        STUB_FETCH_OUT: recorded("In Progress", false),
      });
      expect(result.status, result.stderr).toBe(0);
      expect(result.outputs.skip).toBe("false");
      expect(result.outputs.phase).toBe("debug");
      expect(result.outputs.arg).toBe(jiraFid);
      expect(result.stdout).not.toContain("Invalid FID");
      expect(readStatusRows(fixture.workspaceDir, jiraFid)).toHaveLength(1);
    });

    it("traversal FID from the subject or the merged-PR body is a no-FID no-op that writes nothing outside docs/plans/", () => {
      seedFeature(FID);
      const before = tree();
      const cases: Array<[string, string, string]> = [
        ["subject", "feat(../x): sneaky (#9) bkit [auto route]", ""],
        [
          "merged-PR body",
          "Manual push straight to dev bkit [auto route]",
          "<!-- bkit:issue=363 bkit:fid=../x -->",
        ],
        [
          "merged-PR body slash path",
          "Manual push straight to dev bkit [auto route]",
          "<!-- bkit:issue=363 bkit:fid=a/../../x -->",
        ],
      ];
      for (const [name, subject, body] of cases) {
        const result = devRun(subject, { STUB_API_PR_BODY: body });
        expect(result.status, `${name}: ${result.stderr}`).toBe(0);
        expect(result.outputs.skip, name).toBe("true");
        expect(result.outputs.phase, name).toBeUndefined();
        expect(tree(), name).toEqual(before);
        expect(readStatusRows(fixture.workspaceDir, "x"), name).toEqual([]);
        expect(readStatusRows(fixture.workspaceDir, FID), name).toEqual([]);
      }
    });
  });

  it("a github tracker in package.json passes the tracker gate and dispatches", () => {
    fs.writeFileSync(
      path.join(fixture.workspaceDir, "package.json"),
      JSON.stringify({ name: "c", bkit: { tracker: { default: "github" } } }, null, 2),
    );
    const result = runCtxStep(fixture, {
      EVENT: "workflow_run",
      CONCLUSION: "failure",
      BRANCH: "dev",
      COMMIT_MSG: "feat(363-auth): add OAuth flow (#9) bkit [auto route]",
      HEAD_SHA: "sha-github",
      STUB_LATEST_CI_SHA: "sha-github",
      STUB_ISSUE_LABELS: "bkit:auto",
    });
    expect(result.outputs.skip).toBe("false");
    expect(result.outputs.arg).toBe("363-auth");
  });

  // -------------------------------------------------------------------------
  // T5 — debug dispatch cap: bkit.workflows.debug fix + soak maxAttempts
  // (distinct headSha count, not row count)
  // -------------------------------------------------------------------------
  describe("dev path — cross-session loop cap (T5)", () => {
    const devFailure = (headSha: string) =>
      runCtxStep(fixture, {
        EVENT: "workflow_run",
        CONCLUSION: "failure",
        BRANCH: "dev",
        COMMIT_MSG: "feat(363-widen-bkit-cloud-trigger): fix (#501) bkit [auto route]",
        HEAD_SHA: headSha,
        STUB_LATEST_CI_SHA: headSha,
        // The gate reads the label through bkit; a recorded reply keeps it independent of
        // the package.json each cap test writes.
        STUB_FETCH_EXIT: "0",
        STUB_FETCH_OUT: JSON.stringify({
          title: "t",
          url: "u",
          state: "Todo",
          labels: ["bkit:auto"],
          terminal: false,
          files: {},
        }),
      });
    const writePkg = (text: string) =>
      fs.writeFileSync(path.join(fixture.workspaceDir, "package.json"), text);

    it("refuses to dispatch uncounted when package.json cannot be read", () => {
      // The engine cannot read the wired tracker from a broken package.json either, so the run
      // stops before the cap read; either way nothing dispatches and no counter row is written.
      writePkg("{ broken");
      const result = devFailure("new-sha");
      expect(result.outputs.skip).toBe("true");
      expect(result.outputs.phase).toBeUndefined();
      expect(readStatusRows(fixture.workspaceDir, "363-widen-bkit-cloud-trigger")).toEqual([]);
    });

    it("4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped", () => {
      seedDevDispatchRows(fixture.workspaceDir, "363-widen-bkit-cloud-trigger", [
        "same-sha",
        "same-sha",
        "same-sha",
        "same-sha",
      ]);
      const result = devFailure("new-sha");
      expect(result.outputs.skip).toBe("false");
      expect(result.outputs.phase).toBe("debug");
    });

    it("4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice", () => {
      seedDevDispatchRows(fixture.workspaceDir, "363-widen-bkit-cloud-trigger", [
        "sha-1",
        "sha-2",
        "sha-3",
        "sha-4",
      ]);
      const result = devFailure("sha-5");
      expect(result.outputs.skip).toBe("true");
      expect(result.stdout).toContain("exhausted");
      expect(result.stdout).toContain("operator review required");
      // No new row written past the cap.
      expect(readStatusRows(fixture.workspaceDir, "363-widen-bkit-cloud-trigger")).toHaveLength(4);
    });

    it("the set debug limits size the cap; an invalid limit takes its default of 2", () => {
      const fid = "363-widen-bkit-cloud-trigger";
      writePkg(
        JSON.stringify({
          name: "c",
          bkit: {
            tracker: { default: "github" },
            workflows: { debug: { fix: { maxAttempts: 1 }, soak: { maxAttempts: 0 } } },
          },
        }),
      );
      seedDevDispatchRows(fixture.workspaceDir, fid, ["sha-1", "sha-2"]);
      expect(devFailure("sha-3").outputs.phase).toBe("debug");
      seedDevDispatchRows(fixture.workspaceDir, fid, ["sha-1", "sha-2", "sha-3"]);
      expect(devFailure("sha-4").outputs.skip).toBe("true");
    });
  });

  // -------------------------------------------------------------------------
  // `fix/**` is not a bkit surface. /bkit-debug creates no branch — it
  // adopts an existing feat/{FID} or works in place on the branch that went
  // red — so nothing mints fix/{FID}. The trigger filter drops it,
  // and a fix/ branch that reaches the ctx step anyway (a hand-named branch, a
  // consumer who re-widened the filter) must fail SAFE, not dispatch.
  // -------------------------------------------------------------------------
  describe("fix/** is not a routed surface", () => {
    it("the workflow_run trigger filter covers feat/** and dev only", () => {
      expect(rawTemplate).toContain("branches: ['feat/**', 'dev']");
      expect(rawTemplate).not.toContain("fix/");
    });

    it.each([["success"], ["failure"]])(
      "a fix/ branch reaching the ctx step (CI %s) no-ops — no dispatch, no counter row",
      (conclusion) => {
        const result = runCtxStep(fixture, {
          EVENT: "workflow_run",
          CONCLUSION: conclusion,
          BRANCH: "fix/363-widen-bkit-cloud-trigger",
          COMMIT_MSG: "fix(363-widen-bkit-cloud-trigger): repair regression bkit [auto route]",
          HEAD_SHA: `fix-sha-${conclusion}`,
          STUB_PR_NUMBER: "77",
          STUB_PR_BODY: "",
          STUB_ISSUE_LABELS: "bkit:auto",
        });
        expect(result.status, `step aborted: ${result.stderr}`).toBe(0);
        expect(result.outputs.skip).toBe("true");
        expect(result.outputs.phase).toBeUndefined();
        expect(readStatusRows(fixture.workspaceDir, "363-widen-bkit-cloud-trigger")).toEqual([]);
      },
    );
  });

  // -------------------------------------------------------------------------
  // The branch-fallback FID derivation keeps the FULL slug (one status.jsonl
  // directory and one dispatch budget per FID, shared with the dev path).
  // -------------------------------------------------------------------------
  describe("feat/** path — FID recovery + cap exemption (T13, H1 regression)", () => {
    it("T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363')", () => {
      // The branch's issue id counts only when a feature row for it is logged.
      fs.mkdirSync(path.join(fixture.workspaceDir, ".bkit"), { recursive: true });
      fs.writeFileSync(
        path.join(fixture.workspaceDir, ".bkit/issues.jsonl"),
        `${JSON.stringify({ kind: "feature", key: "363-widen-bkit-cloud-trigger" })}\n`,
      );
      const result = runCtxStep(fixture, {
        EVENT: "workflow_run",
        CONCLUSION: "failure",
        BRANCH: "feat/363-widen-bkit-cloud-trigger",
        COMMIT_MSG: "feat(363-widen-bkit-cloud-trigger): widen trigger bkit [auto route]",
        HEAD_SHA: "feat-sha-2",
        STUB_PR_NUMBER: "77",
        STUB_PR_BODY: "", // no bkit:fid= marker — forces the branch fallback
        STUB_ISSUE_LABELS: "bkit:auto",
      });
      expect(result.outputs.skip).toBe("false");
      expect(result.outputs.phase).toBe("debug");
      expect(result.outputs.arg).toBe("77");
      // feat/** is uncapped, so no counter row is written for EITHER the full
      // slug or the truncated id.
      expect(statusDirs(fixture.workspaceDir, "363")).toEqual([]);
    });

    // ISSUE is derived from FID BEFORE the slug allowlist runs, so a branch with no
    // numeric/alpha id (Renovate/hotfix/hand-named) yields no grep match; `|| true`
    // keeps `set -euo pipefail` from killing the step before the fail-safe no-op.
    it.each([["feat/add-oauth"], ["feat/hotfix-login"], ["feat/renovate-bump"]])(
      "F3: a non-FID-shaped branch (%s) no-ops cleanly instead of aborting the step",
      (branch) => {
        const result = runCtxStep(fixture, {
          EVENT: "workflow_run",
          CONCLUSION: "failure",
          BRANCH: branch,
          COMMIT_MSG: "chore: something unconventional",
          HEAD_SHA: "no-fid-sha",
          STUB_PR_NUMBER: "88",
          STUB_PR_BODY: "", // no bkit:issue= / bkit:fid= markers
          STUB_ISSUE_LABELS: "bkit:auto",
        });
        expect(result.status, `step aborted: ${result.stderr}`).toBe(0);
        expect(result.outputs.skip).toBe("true");
        expect(result.stdout).toContain("no-issue");
      },
    );

    it("an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only)", () => {
      const result = runCtxStep(fixture, {
        EVENT: "workflow_run",
        CONCLUSION: "failure",
        BRANCH: "feat/dev-ci-failures",
        COMMIT_MSG: "chore: something unconventional",
        HEAD_SHA: "issue-less-sha",
        STUB_PR_NUMBER: "89",
        STUB_PR_BODY: "<!-- bkit:fid=dev-ci-failures -->",
        STUB_ISSUE_LABELS: "bkit:auto",
      });
      expect(result.status, `step aborted: ${result.stderr}`).toBe(0);
      expect(result.outputs.skip).toBe("true");
      expect(result.outputs.phase).toBeUndefined();
      expect(statusDirs(fixture.workspaceDir, "dev-ci-failures")).toEqual([]);
    });

    it("feat/** failure dispatches debug and is NOT subject to the dispatch cap", () => {
      seedDevDispatchRows(fixture.workspaceDir, "363-widen-bkit-cloud-trigger", [
        "s1",
        "s2",
        "s3",
        "s4",
      ]); // would exhaust the cap if consulted
      const result = runCtxStep(fixture, {
        EVENT: "workflow_run",
        CONCLUSION: "failure",
        BRANCH: "feat/363-widen-bkit-cloud-trigger",
        COMMIT_MSG: "feat(363-widen-bkit-cloud-trigger): widen trigger bkit [auto route]",
        HEAD_SHA: "feat-sha-1",
        STUB_PR_NUMBER: "79",
        STUB_PR_BODY: "<!-- bkit:issue=#363 bkit:fid=363-widen-bkit-cloud-trigger -->",
        STUB_ISSUE_LABELS: "bkit:auto",
      });
      expect(result.outputs.skip).toBe("false");
      expect(result.outputs.phase).toBe("debug");
      expect(result.outputs.arg).toBe("79");
      // feat/** never writes a dev-dispatch row — the pre-seeded 4 rows are untouched.
      const rows = readStatusRows(fixture.workspaceDir, "363-widen-bkit-cloud-trigger");
      expect(rows).toHaveLength(4);
    });
  });

  // -------------------------------------------------------------------------
  // Build-still-running guard — a debug or ship dispatched while /bkit-build is
  // still writing the branch puts a second agent on it. The guard reads the
  // branch's own status.jsonl from origin: build started, not done/failed, and
  // the newest build row under 30 min old → no-op. Older = abandoned → dispatch.
  // -------------------------------------------------------------------------
  describe("feat/** path — build-still-running guard", () => {
    const FID = "457-subplan-boundary-gate";
    const BRANCH = `feat/${FID}`;
    const iso = (msAgo: number): string =>
      new Date(Date.now() - msAgo).toISOString().replace(/\.\d{3}Z$/, "Z");

    function pushBranchStatus(rows: object[]): void {
      const ws = fixture.workspaceDir;
      git(ws, "checkout", "-q", "-b", BRANCH);
      const dir = path.join(ws, "docs/plans/202610/logs", FID);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(
        path.join(dir, "status.jsonl"),
        rows.map((r) => JSON.stringify(r)).join("\n") + "\n",
      );
      git(ws, "add", "docs");
      git(ws, "commit", "-qm", "build rows");
      git(ws, "push", "-q", "origin", BRANCH);
      git(ws, "checkout", "-q", "dev");
      fs.rmSync(path.join(ws, "docs/plans/202610"), { recursive: true, force: true });
    }

    function run(conclusion: "success" | "failure"): RunResult {
      return runCtxStep(fixture, {
        EVENT: "workflow_run",
        CONCLUSION: conclusion,
        BRANCH,
        COMMIT_MSG: `chore(${FID}): summary bkit [auto route]`,
        HEAD_SHA: "feat-sha-457",
        STUB_PR_NUMBER: "91",
        STUB_PR_BODY: `<!-- bkit:issue=#457 bkit:fid=${FID} -->`,
        STUB_ISSUE_LABELS: "bkit:auto",
      });
    }

    it.each([["failure"], ["success"]] as const)(
      "a build started minutes ago with no workflow-done no-ops the %s dispatch",
      (conclusion) => {
        pushBranchStatus([
          { type: "workflow-started", workflow: "build", at: iso(20 * 60_000) },
          { type: "step-done", workflow: "build", step: "build-summary", at: iso(60_000) },
        ]);
        const result = run(conclusion);
        expect(result.status, result.stderr).toBe(0);
        expect(result.outputs.skip).toBe("true");
        expect(result.outputs.phase).toBeUndefined();
        expect(result.stdout).toContain(`Build for ${FID} still running`);
      },
    );

    it("a build whose newest row is over 30 min old is abandoned — dispatch proceeds", () => {
      pushBranchStatus([
        { type: "workflow-started", workflow: "build", at: iso(3 * 3_600_000) },
        { type: "step-done", workflow: "build", step: "build-summary", at: iso(2 * 3_600_000) },
      ]);
      const result = run("failure");
      expect(result.outputs.skip).toBe("false");
      expect(result.outputs.phase).toBe("debug");
    });

    it("a finished build (workflow-done after workflow-started) does not block dispatch", () => {
      pushBranchStatus([
        { type: "workflow-started", workflow: "build", at: iso(10 * 60_000) },
        { type: "workflow-done", workflow: "build", at: iso(60_000) },
      ]);
      const result = run("success");
      expect(result.outputs.skip).toBe("false");
      expect(result.outputs.phase).toBe("ship");
    });

    it("a branch with no status.jsonl dispatches as before", () => {
      const result = run("failure");
      expect(result.outputs.skip).toBe("false");
      expect(result.outputs.phase).toBe("debug");
    });
  });

  // -------------------------------------------------------------------------
  // An UNPARSEABLE status.jsonl fails closed (refuse to dispatch) on a jq parse error,
  // never counting as zero rows.
  // -------------------------------------------------------------------------
  it("M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open", () => {
    const dir = path.join(
      fixture.workspaceDir,
      "docs/plans/202607/logs/363-widen-bkit-cloud-trigger",
    );
    fs.mkdirSync(dir, { recursive: true });
    // A truncated / corrupt line — not valid NDJSON.
    fs.writeFileSync(path.join(dir, "status.jsonl"), '{"type":"dev-dispatch", BROKEN\n');
    const result = runCtxStep(fixture, {
      EVENT: "workflow_run",
      CONCLUSION: "failure",
      BRANCH: "dev",
      COMMIT_MSG: "feat(363-widen-bkit-cloud-trigger): fix (#502) bkit [auto route]",
      HEAD_SHA: "sha-x",
      STUB_LATEST_CI_SHA: "sha-x",
      STUB_ISSUE_LABELS: "bkit:auto",
    });
    expect(result.outputs.skip).toBe("true");
    expect(result.stdout).toContain("unparseable");
    expect(result.stdout).toContain("fail-closed");
  });

  // -------------------------------------------------------------------------
  // T17 — the dev-dispatch counter write must fail CLOSED, not open, when it
  // cannot be durably landed on origin/dev.
  // -------------------------------------------------------------------------
  it("T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted", () => {
    rejectAllPushes(fixture.originDir);
    const result = runCtxStep(fixture, {
      EVENT: "workflow_run",
      CONCLUSION: "failure",
      BRANCH: "dev",
      COMMIT_MSG: "feat(363-widen-bkit-cloud-trigger): fix (#503) bkit [auto route]",
      HEAD_SHA: "sha-reject",
      STUB_LATEST_CI_SHA: "sha-reject",
      STUB_ISSUE_LABELS: "bkit:auto",
    });
    expect(result.outputs.skip).toBe("true");
    expect(result.outputs.phase).toBeUndefined();
    expect(result.outputs.arg).toBeUndefined();
    expect(result.stdout).toContain("refusing to dispatch uncounted");
  });

  // -------------------------------------------------------------------------
  // Kill switch — live bkit:auto revocation halts dispatch even under the cap.
  // -------------------------------------------------------------------------
  it("kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining", () => {
    const result = runCtxStep(fixture, {
      EVENT: "workflow_run",
      CONCLUSION: "failure",
      BRANCH: "dev",
      COMMIT_MSG: "feat(363-widen-bkit-cloud-trigger): fix (#505) bkit [auto route]",
      HEAD_SHA: "sha-killed",
      STUB_LATEST_CI_SHA: "sha-killed",
      STUB_ISSUE_LABELS: "bkit:auto-paused", // L1: must NOT match via substring
    });
    expect(result.outputs.skip).toBe("true");
    expect(result.stdout).toContain("no longer carries bkit:auto");
    expect(readStatusRows(fixture.workspaceDir, "363-widen-bkit-cloud-trigger")).toEqual([]);
  });

  // -------------------------------------------------------------------------
  // Stale-run guard (Option A) — a completed dev CI run for an older SHA than
  // the most recent one is stale and no-ops (superseded by a later push).
  // -------------------------------------------------------------------------
  it("stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops", () => {
    const result = runCtxStep(fixture, {
      EVENT: "workflow_run",
      CONCLUSION: "failure",
      BRANCH: "dev",
      COMMIT_MSG: "feat(363-widen-bkit-cloud-trigger): fix (#506) bkit [auto route]",
      HEAD_SHA: "stale-sha",
      STUB_LATEST_CI_SHA: "newer-sha", // a later push already ran CI
      STUB_ISSUE_LABELS: "bkit:auto",
    });
    expect(result.outputs.skip).toBe("true");
    expect(result.stdout).toContain("Stale dev CI");
    // The dev-dispatch-dropped row goes to the RUN SUMMARY, not a committed
    // status.jsonl (this branch is reached only after dev advanced).
    const dropped = devDispatchDroppedRow(result.summary);
    expect(dropped, `no drop row in run summary:\n${result.summary}`).not.toBeNull();
    expect(dropped!.fid).toBe("363-widen-bkit-cloud-trigger");
    expect(dropped!.headSha).toBe("stale-sha");
    expect(dropped!.latestSha).toBe("newer-sha");
    // ...and nothing is written to the repo on this path.
    expect(readStatusRows(fixture.workspaceDir, "363-widen-bkit-cloud-trigger")).toEqual([]);
  });

  // -------------------------------------------------------------------------
  // The kill switch precedes the stale-run guard: revoking bkit:auto stops ALL side
  // effects, not just the dispatch.
  // -------------------------------------------------------------------------
  it("kill switch precedes the stale-run guard: a revoked FID writes no drop telemetry", () => {
    const result = runCtxStep(fixture, {
      EVENT: "workflow_run",
      CONCLUSION: "failure",
      BRANCH: "dev",
      COMMIT_MSG: "feat(363-widen-bkit-cloud-trigger): fix (#507) bkit [auto route]",
      HEAD_SHA: "stale-sha",
      STUB_LATEST_CI_SHA: "newer-sha", // would trip the stale-run guard...
      STUB_ISSUE_LABELS: "bkit:ship", // ...but bkit:auto is gone, so we never get there
    });
    expect(result.outputs.skip).toBe("true");
    expect(result.stdout).toContain("no longer carries bkit:auto");
    expect(result.stdout).not.toContain("Stale dev CI");
    expect(result.summary).not.toContain("dev-dispatch-dropped");
    expect(readStatusRows(fixture.workspaceDir, "363-widen-bkit-cloud-trigger")).toEqual([]);
  });

  // -------------------------------------------------------------------------
  // head_commit.message is subject+body; grep's `^` anchors per line, and a scoped line
  // in the squash body never wins over the subject.
  // -------------------------------------------------------------------------
  it("FID recovery reads the commit SUBJECT, not a scoped line in the body", () => {
    const result = runCtxStep(fixture, {
      EVENT: "workflow_run",
      CONCLUSION: "failure",
      BRANCH: "dev",
      // Subject carries no conventional scope; the body does (GitHub's default
      // squash body is the list of source commit subjects).
      COMMIT_MSG:
        "Merge pull request #99 from someone/branch bkit [auto route]\n\nfeat(999-unrelated-feature): some commit\n",
      HEAD_SHA: "sha-body-scope",
      STUB_LATEST_CI_SHA: "sha-body-scope",
      STUB_ISSUE_LABELS: "bkit:auto",
    });
    expect(result.outputs.skip).toBe("true");
    expect(result.stdout).toContain("Cannot derive FID");
    expect(outputArg(result)).not.toContain("999-unrelated-feature");
  });
});

describe.skipIf(!hasTools)(
  "bkit-cloud.yml summary row — jobs field from the Select hand-off",
  () => {
    let tmpRoot: string;
    let fixture: Fixture;

    beforeEach(() => {
      tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cloud-jobs-"));
      fixture = setupFixture(tmpRoot);
    });

    afterEach(() => {
      fs.rmSync(tmpRoot, { recursive: true, force: true });
    });

    /** Runs `Select agent job` for the recorded agent and secrets; returns its step outputs. */
    function runSelectStep(agent: string, secrets: Record<string, string>): Record<string, string> {
      const cwd = fs.mkdtempSync(path.join(tmpRoot, "select-"));
      fs.writeFileSync(
        path.join(cwd, "package.json"),
        JSON.stringify({ name: "c", bkit: { cloud: { agent } } }),
      );
      const outputFile = path.join(cwd, "github-output");
      fs.writeFileSync(outputFile, "");
      const res = spawnSync("bash", ["-c", SELECT_SCRIPT], {
        cwd,
        encoding: "utf8",
        env: { ...process.env, ...secrets, GITHUB_OUTPUT: outputFile },
      });
      expect(res.status, res.stderr).toBe(0);
      const outputs: Record<string, string> = {};
      for (const line of fs.readFileSync(outputFile, "utf8").split("\n")) {
        const eq = line.indexOf("=");
        if (eq !== -1) outputs[line.slice(0, eq)] = line.slice(eq + 1);
      }
      return outputs;
    }

    /** The env the ctx step maps from `steps.select.outputs.*`, filled from the Select outputs. */
    function handoffEnv(outputs: Record<string, string>): Record<string, string> {
      const start = rawTemplate.indexOf("- name: Resolve phase + brief context");
      const block = rawTemplate.slice(start, rawTemplate.indexOf("run: |", start));
      const env: Record<string, string> = {};
      for (const m of block.matchAll(
        /^\s+(\w+):\s*\$\{\{\s*steps\.select\.outputs\.(\w+)\s*\}\}/gm,
      )) {
        env[m[1]!] = outputs[m[2]!] ?? "";
      }
      expect(Object.keys(env), "ctx step maps no steps.select.outputs.* into its env").not.toEqual(
        [],
      );
      return env;
    }

    function runFeatCtx(selectOutputs: Record<string, string>): RunResult {
      return runCtxStep(fixture, {
        EVENT: "workflow_run",
        CONCLUSION: "failure",
        BRANCH: "feat/363-widen-bkit-cloud-trigger",
        COMMIT_MSG: "chore: summary bkit [auto route]",
        HEAD_SHA: "jobs-sha",
        STUB_PR_NUMBER: "77",
        STUB_PR_BODY: "<!-- bkit:issue=#363 bkit:fid=363-widen-bkit-cloud-trigger -->",
        STUB_ISSUE_LABELS: "bkit:auto",
        ...handoffEnv(selectOutputs),
      });
    }

    it("pass row's jobs field names codex:BKIT_OPENAI_API_KEY and the ignored claude job with its reason", () => {
      const selected = runSelectStep("codex", {
        BKIT_OPENAI_API_KEY: "k",
        BKIT_ANTHROPIC_API_KEY: "k",
      });
      const result = runFeatCtx(selected);
      expect(result.status, result.stderr).toBe(0);
      expect(result.summary).toMatch(/^\|.*\|\s*pass\s*\|/m);
      expect(result.summary).toContain("codex:BKIT_OPENAI_API_KEY");
      expect(result.summary).toContain("claude: not bkit.cloud.agent");
      expect(result.summary).not.toContain("codex:OPENAI_API_KEY");
      expect(result.summary).not.toMatch(/(?<!BKIT_)ANTHROPIC_API_KEY/);
    });

    it("no-agent row's jobs field names the recorded agent's missing BKIT_ secret and the ignored secrets", () => {
      const selected = runSelectStep("codex", { BKIT_ANTHROPIC_API_KEY: "k" });
      expect(selected.dispatched).toBe("");
      const result = runFeatCtx(selected);
      expect(result.status, result.stderr).toBe(0);
      expect(result.summary).toMatch(/^\|.*\|\s*no-agent\s*\|/m);
      expect(result.summary).not.toMatch(/^\|.*\|\s*pass\s*\|/m);
      expect(result.summary).toContain("BKIT_OPENAI_API_KEY");
      expect(result.summary).toContain("BKIT_ANTHROPIC_API_KEY");
    });
  },
);

describe.skipIf(!hasBash)("bkit-cloud.yml Select agent job — routing config source", () => {
  it("Select agent job dispatches the agent recorded on dev for a feat branch that predates the recording", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cloud-select-dev-"));
    try {
      const headDir = path.join(tmp, "pr-head");
      fs.mkdirSync(headDir);
      fs.writeFileSync(path.join(headDir, "package.json"), JSON.stringify({ name: "c" }));
      fs.writeFileSync(
        path.join(tmp, "package.json"),
        JSON.stringify({ name: "c", bkit: { cloud: { agent: "codex" } } }),
      );
      const outputFile = path.join(tmp, "github-output");
      fs.writeFileSync(outputFile, "");
      const res = spawnSync("bash", ["-c", SELECT_SCRIPT], {
        cwd: tmp,
        encoding: "utf8",
        env: {
          ...process.env,
          BKIT_ANTHROPIC_API_KEY: "",
          ANTHROPIC_FEDERATION_RULE_ID: "",
          ANTHROPIC_ORGANIZATION_ID: "",
          BKIT_OPENCODE_API_KEY: "",
          BKIT_OPENROUTER_API_KEY: "",
          BKIT_OLLAMA_API_KEY: "",
          BKIT_OPENAI_API_KEY: "k",
          HEAD_DIR: "pr-head",
          GITHUB_OUTPUT: outputFile,
        },
      });
      expect(res.status, res.stderr).toBe(0);
      const out = fs.readFileSync(outputFile, "utf8");
      expect(out).toMatch(/^codex=true$/m);
      expect(out).toMatch(/^dispatched=codex$/m);
      expect(res.stdout).not.toContain("Run bkit install --auto=");
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});

describe.skipIf(!hasBash)("bkit-cloud.yml gate step — per-job credential detection", () => {
  const CREDENTIAL_VARS = [
    "ANTHROPIC_API_KEY",
    "ANTHROPIC_FEDERATION_RULE_ID",
    "ANTHROPIC_ORGANIZATION_ID",
    "OPENCODE_PROVIDER_KEY",
    "OPENAI_API_KEY",
    "BKIT_ANTHROPIC_API_KEY",
    "BKIT_OPENCODE_API_KEY",
    "BKIT_OPENROUTER_API_KEY",
    "BKIT_OLLAMA_API_KEY",
    "BKIT_OPENAI_API_KEY",
    "BKIT_GOOGLE_API_KEY",
  ];
  let tmp: string;

  beforeEach(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cloud-gate-"));
  });

  afterEach(() => {
    fs.rmSync(tmp, { recursive: true, force: true });
  });

  function runScript(
    script: string,
    env: Record<string, string>,
    agent?: string | null,
    provider?: string,
  ): { stdout: string; outputs: Record<string, string> } {
    const outputFile = path.join(tmp, "github-output");
    fs.writeFileSync(outputFile, "");
    const cwd = path.join(tmp, "workspace");
    fs.mkdirSync(cwd, { recursive: true });
    const bkit: Record<string, unknown> = {};
    if (agent !== undefined && agent !== null) bkit.cloud = { agent };
    if (provider !== undefined) bkit.providers = { opencode: { default: provider } };
    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ name: "c", bkit }));
    const base = Object.fromEntries(
      Object.entries(process.env).filter(([k]) => !CREDENTIAL_VARS.includes(k)),
    );
    const res = spawnSync("bash", ["-c", script], {
      encoding: "utf8",
      cwd,
      env: { ...base, GITHUB_OUTPUT: outputFile, ...env },
    });
    expect(res.status).toBe(0);
    const outputs: Record<string, string> = {};
    for (const line of fs.readFileSync(outputFile, "utf8").split("\n")) {
      const eq = line.indexOf("=");
      if (eq !== -1) outputs[line.slice(0, eq)] = line.slice(eq + 1);
    }
    return { stdout: res.stdout ?? "", outputs };
  }

  function runGate(env: Record<string, string>) {
    return runScript(GATE_SCRIPT, env);
  }

  function runSelect(agent: string | null, env: Record<string, string>, provider?: string) {
    return runScript(SELECT_SCRIPT, env, agent, provider);
  }

  function selectedJobs(outputs: Record<string, string>): string[] {
    return ["claude", "opencode", "codex"].filter((j) => outputs[j] === "true");
  }

  it("BKIT_ANTHROPIC_API_KEY alone enables the run", () => {
    const { outputs } = runGate({ BKIT_ANTHROPIC_API_KEY: "k" });
    expect(outputs).toMatchObject({ enabled: "true" });
  });

  it("both federation variables, no key, enable the run", () => {
    const { outputs, stdout } = runGate({
      ANTHROPIC_FEDERATION_RULE_ID: "fdrl_x",
      ANTHROPIC_ORGANIZATION_ID: "00000000-0000-0000-0000-000000000000",
    });
    expect(outputs).toMatchObject({ enabled: "true" });
    expect(stdout).not.toContain("claude job no-op");
  });

  it.each([
    ["ANTHROPIC_FEDERATION_RULE_ID", "ANTHROPIC_ORGANIZATION_ID"],
    ["ANTHROPIC_ORGANIZATION_ID", "ANTHROPIC_FEDERATION_RULE_ID"],
  ])("only %s set: claude job no-ops with a notice naming %s", (set, missing) => {
    const { outputs, stdout } = runGate({ [set]: "x" });
    expect(outputs).toMatchObject({ enabled: "false" });
    expect(stdout).toMatch(new RegExp(`::notice::${missing} repo variable not set`));
  });

  it("no claude credential: notice names both the secret and the federation variables", () => {
    const { outputs, stdout } = runGate({ BKIT_OPENCODE_API_KEY: "k" });
    expect(outputs).toMatchObject({ enabled: "true" });
    expect(stdout).toContain("BKIT_ANTHROPIC_API_KEY");
    expect(stdout).toContain("ANTHROPIC_FEDERATION_RULE_ID");
  });

  it.each([
    ["BKIT_ANTHROPIC_API_KEY"],
    ["BKIT_OPENCODE_API_KEY"],
    ["BKIT_OPENROUTER_API_KEY"],
    ["BKIT_OLLAMA_API_KEY"],
    ["BKIT_OPENAI_API_KEY"],
    ["BKIT_GOOGLE_API_KEY"],
  ])("%s alone sets enabled true", (name) => {
    expect(runGate({ [name]: "k" }).outputs.enabled).toBe("true");
  });

  it("enabled is true when any agent BKIT_ secret is set and false when none is", () => {
    for (const legacy of ["ANTHROPIC_API_KEY", "OPENCODE_PROVIDER_KEY", "OPENAI_API_KEY"]) {
      expect(runGate({ [legacy]: "k" }).outputs.enabled).toBe("false");
      expect(runGate({ [legacy]: "k", BKIT_OPENAI_API_KEY: "k" }).outputs.enabled).toBe("true");
    }
    expect(runGate({}).outputs.enabled).toBe("false");
  });

  it("absent bkit.cloud.agent selects no job and the notice names bkit install --auto=", () => {
    const { outputs, stdout } = runSelect(null, {
      BKIT_ANTHROPIC_API_KEY: "k",
      BKIT_OPENAI_API_KEY: "k",
      BKIT_OPENROUTER_API_KEY: "k",
    });
    expect(selectedJobs(outputs)).toEqual([]);
    expect(stdout).toContain("bkit install --auto=");
  });

  it("recorded claude with BKIT_ANTHROPIC_API_KEY selects only the claude job", () => {
    const { outputs } = runSelect("claude", {
      BKIT_ANTHROPIC_API_KEY: "k",
      BKIT_OPENAI_API_KEY: "k",
      BKIT_OPENCODE_API_KEY: "k",
    });
    expect(selectedJobs(outputs)).toEqual(["claude"]);
    expect(outputs.agent).toBe("claude");
  });

  it("recorded claude with both federation variables and no API key selects the claude job", () => {
    const { outputs } = runSelect("claude", {
      ANTHROPIC_FEDERATION_RULE_ID: "fdrl_x",
      ANTHROPIC_ORGANIZATION_ID: "00000000-0000-0000-0000-000000000000",
    });
    expect(selectedJobs(outputs)).toEqual(["claude"]);
    expect(outputs.dispatched).toBe("claude");
  });

  it.each([["BKIT_OPENCODE_API_KEY"], ["BKIT_OPENROUTER_API_KEY"], ["BKIT_OLLAMA_API_KEY"]])(
    "recorded opencode with %s selects only the opencode job",
    (key) => {
      const { outputs } = runSelect("opencode", { [key]: "k", BKIT_ANTHROPIC_API_KEY: "k" });
      expect(selectedJobs(outputs)).toEqual(["opencode"]);
      expect(outputs.dispatched).toBe("opencode");
      expect(outputs.ignored).toContain("claude");
    },
  );

  it.each([
    ["anthropic", "BKIT_ANTHROPIC_API_KEY"],
    ["openai", "BKIT_OPENAI_API_KEY"],
    ["google", "BKIT_GOOGLE_API_KEY"],
  ])("recorded opencode on %s starts on %s and on no other key", (provider, key) => {
    const { outputs } = runSelect("opencode", { [key]: "k" }, provider);
    expect(selectedJobs(outputs)).toEqual(["opencode"]);

    const others = Object.fromEntries(
      CREDENTIAL_VARS.filter((name) => name !== key).map((name) => [name, "k"]),
    );
    const wrong = runSelect("opencode", others, provider);
    expect(selectedJobs(wrong.outputs)).toEqual([]);
    expect(wrong.stdout).toContain(`missing ${key}`);
  });

  it("recorded opencode on openrouter does not start on another vendor's key", () => {
    const { outputs } = runSelect(
      "opencode",
      { BKIT_ANTHROPIC_API_KEY: "k", BKIT_OPENAI_API_KEY: "k", BKIT_GOOGLE_API_KEY: "k" },
      "openrouter",
    );
    expect(selectedJobs(outputs)).toEqual([]);
  });

  it("recorded codex selects only codex while BKIT_ANTHROPIC_API_KEY is also set", () => {
    const { outputs } = runSelect("codex", {
      BKIT_ANTHROPIC_API_KEY: "k",
      BKIT_OPENAI_API_KEY: "k",
    });
    expect(selectedJobs(outputs)).toEqual(["codex"]);
    expect(outputs.agent).toBe("codex");
  });

  it("recorded agent without its secret selects no job and names the missing secret", () => {
    const { outputs, stdout } = runSelect("codex", {
      BKIT_ANTHROPIC_API_KEY: "k",
      BKIT_OPENCODE_API_KEY: "k",
    });
    expect(selectedJobs(outputs)).toEqual([]);
    expect(stdout).toContain("BKIT_OPENAI_API_KEY");
  });

  it.each([["cursor"], ["none"]])("recorded %s selects no router job", (agent) => {
    const { outputs } = runSelect(agent, {
      BKIT_ANTHROPIC_API_KEY: "k",
      BKIT_OPENAI_API_KEY: "k",
      BKIT_OPENCODE_API_KEY: "k",
    });
    expect(selectedJobs(outputs)).toEqual([]);
  });
});

describe.skipIf(!hasTools)("bkit-cloud.yml waiting-question gate and build resume", () => {
  const ISSUE = "1211";
  const PR_NUMBER = "4821";
  const FID = "1211-waiting-build";
  const BRANCH = `feat/${FID}`;
  const MONTH = "202612";
  const REL = `docs/plans/${MONTH}/logs/${FID}`;
  const DECISION_REL = `${REL}/build-decision-1-1.md`;
  const HANDOVER_REL = `${REL}/build-handover.md`;
  const WAIT_QUESTION = "Continue build after verify limit?";

  let tmpRoot: string;
  let fixture: Fixture;

  interface PauseSeed {
    baseMs?: number;
    released?: boolean;
    extraRows?: object[];
    extraFiles?: Record<string, string>;
  }

  function isoAt(baseMs: number, offsetSeconds: number): string {
    return new Date(baseMs + offsetSeconds * 1000).toISOString().replace(/\.\d{3}Z$/, "Z");
  }

  function writeText(root: string, rel: string, content: string): void {
    const full = path.join(root, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content);
  }

  function decisionText(): string {
    return [
      "Question: VERIFY_GAPS",
      "From: verify",
      "Pause step: 7",
      "Group: 1",
      "Verify attempt: 2",
      "",
    ].join("\n");
  }

  function handoverText(): string {
    return [
      "# Handover",
      "",
      `**Q1 — Verify:** ${WAIT_QUESTION}`,
      "A) Stop — wait here",
      "B) Try again — run another round",
      "",
      `Stopped by the recommendation; run stays IN_PROGRESS. /bkit-build #${ISSUE} resumes at Step 7.`,
      "",
    ].join("\n");
  }

  function runBkitCli(
    cwd: string,
    args: string[],
    extraEnv: Record<string, string> = {},
  ): { status: number | null; stdout: string; stderr: string } {
    const res = spawnSync(path.join(fixture.workspaceDir, "node_modules/.bin/bkit"), args, {
      cwd,
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: `${fixture.stubBinDir}:${process.env.PATH}`,
        GITHUB_REPOSITORY: "owner/repo",
        GH_TOKEN: "dummy",
        STUB_ISSUE_LABELS: "bkit:auto\nbkit:question",
        ...extraEnv,
      },
    });
    return { status: res.status, stdout: res.stdout ?? "", stderr: res.stderr ?? "" };
  }

  function setupWaitingBuild(seed: PauseSeed = {}): {
    prHeadDir: string;
    worktreeDir: string;
    headSha: string;
  } {
    const baseMs = seed.baseMs ?? Date.parse("2026-07-01T00:00:00Z");
    const released = seed.released ?? true;

    // Seed dev with tracker/cloud config, feature row, and a STALE owner answer.
    writeText(
      fixture.workspaceDir,
      "package.json",
      JSON.stringify({
        name: "c",
        bkit: { tracker: { default: "github" }, cloud: { agent: "claude" } },
      }),
    );
    writeText(
      fixture.workspaceDir,
      ".bkit/issues.jsonl",
      JSON.stringify({ schema: 2, kind: "feature", key: FID }) + "\n",
    );
    const devHead = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: fixture.workspaceDir,
      encoding: "utf8",
    }).stdout.trim();
    const staleBase = Date.parse("2026-06-01T00:00:00Z");
    writeText(fixture.workspaceDir, DECISION_REL, decisionText());
    writeText(fixture.workspaceDir, HANDOVER_REL, handoverText());
    writeText(
      fixture.workspaceDir,
      `${REL}/status.jsonl`,
      [
        {
          type: "workflow-started",
          workflow: "build",
          at: isoAt(staleBase, 0),
          decisionLayout: "rows",
        },
        {
          type: "step-done",
          workflow: "build",
          at: isoAt(staleBase, 1),
          step: "build-start-workflow",
          status: "DONE",
          artifacts: [],
          parentSha: devHead,
        },
        {
          type: "decision-counts",
          workflow: "build",
          at: isoAt(staleBase, 2),
          file: DECISION_REL,
          gate: "FAIL",
          sourceChanged: false,
          loop: {
            title: "Verify",
            question: WAIT_QUESTION,
            options: ["Try again", "Stop"],
            recommended: "Stop",
            reason: "the limit is used up",
            step: 3,
            attempt: "2",
            max: "2",
          },
        },
        { type: "owner-pause", workflow: "build", at: isoAt(staleBase, 3), reason: "decision" },
        {
          type: "question-handover",
          workflow: "build",
          at: isoAt(staleBase, 3),
          handover: HANDOVER_REL,
        },
        {
          type: "decision-answer",
          workflow: "build",
          at: isoAt(staleBase, 4),
          file: DECISION_REL,
          q: 1,
          answer: "Try again",
          by: "owner",
          assumed: false,
        },
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );
    git(fixture.workspaceDir, "add", "-A");
    git(fixture.workspaceDir, "commit", "-qm", "seed stale dev answer");
    git(fixture.workspaceDir, "push", "-q", "origin", "dev");

    // Independent pr-head checkout on feat/{FID} (mirrors actions/checkout path: pr-head).
    const prHeadDir = path.join(fixture.workspaceDir, "pr-head");
    git(fixture.workspaceDir, "clone", "-q", "-b", "dev", fixture.originDir, prHeadDir);
    git(prHeadDir, "config", "user.email", "t@t.co");
    git(prHeadDir, "config", "user.name", "t");
    git(prHeadDir, "checkout", "-q", "-b", BRANCH);
    const featParentSha = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: prHeadDir,
      encoding: "utf8",
    }).stdout.trim();

    const rows: object[] = [
      { type: "workflow-started", workflow: "build", at: isoAt(baseMs, 0), decisionLayout: "rows" },
      {
        type: "step-done",
        workflow: "build",
        at: isoAt(baseMs, 1),
        step: "build-start-workflow",
        status: "DONE",
        artifacts: [],
        parentSha: featParentSha,
      },
      {
        type: "step-done",
        workflow: "build",
        at: isoAt(baseMs, 2),
        step: "build-plan-tasks",
        status: "DONE",
        group: 1,
        artifacts: [],
        parentSha: featParentSha,
      },
    ];
    if (released) {
      writeText(prHeadDir, DECISION_REL, decisionText());
      writeText(prHeadDir, HANDOVER_REL, handoverText());
      rows.push(
        {
          type: "decision-counts",
          workflow: "build",
          at: isoAt(baseMs, 3),
          file: DECISION_REL,
          gate: "FAIL",
          sourceChanged: false,
          loop: {
            title: "Verify",
            question: WAIT_QUESTION,
            options: ["Try again", "Stop"],
            recommended: "Stop",
            reason: "the limit is used up",
            step: 3,
            attempt: "2",
            max: "2",
          },
        },
        { type: "owner-pause", workflow: "build", at: isoAt(baseMs, 4), reason: "decision" },
        {
          type: "question-handover",
          workflow: "build",
          at: isoAt(baseMs, 4),
          handover: HANDOVER_REL,
        },
      );
    } else {
      fs.rmSync(path.join(prHeadDir, DECISION_REL), { force: true });
      fs.rmSync(path.join(prHeadDir, HANDOVER_REL), { force: true });
    }
    if (seed.extraRows) rows.push(...seed.extraRows);
    writeText(
      prHeadDir,
      `${REL}/status.jsonl`,
      rows.map((r) => JSON.stringify(r)).join("\n") + "\n",
    );
    if (seed.extraFiles) {
      for (const [rel, content] of Object.entries(seed.extraFiles)) {
        writeText(prHeadDir, rel, content);
      }
    }
    git(prHeadDir, "add", "-A");
    git(prHeadDir, "commit", "-qm", `chore(${FID}): pause state bkit [auto route]`);
    git(prHeadDir, "push", "-u", "-q", "origin", BRANCH);
    const headSha = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: prHeadDir,
      encoding: "utf8",
    }).stdout.trim();

    // Matching feature worktree off the dev workspace (as the runner's worktree model holds).
    git(fixture.workspaceDir, "fetch", "-q", "origin", BRANCH);
    const worktreeDir = path.join(fixture.workspaceDir, ".worktrees", FID);
    git(
      fixture.workspaceDir,
      "worktree",
      "add",
      "-q",
      "-B",
      BRANCH,
      worktreeDir,
      `origin/${BRANCH}`,
    );

    return { prHeadDir, worktreeDir, headSha };
  }

  function runWaitingCtx(conclusion: "success" | "failure", headSha: string): RunResult {
    return runCtxStep(fixture, {
      EVENT: "workflow_run",
      CONCLUSION: conclusion,
      BRANCH,
      COMMIT_MSG: `chore(${FID}): pause state bkit [auto route]`,
      HEAD_SHA: headSha,
      HEAD_DIR: "pr-head",
      STUB_PR_NUMBER: PR_NUMBER,
      STUB_PR_BODY: `<!-- bkit:issue=#${ISSUE} bkit:fid=${FID} -->`,
      STUB_ISSUE_LABELS: "bkit:auto\nbkit:question",
      SEL_AGENT: "claude",
      SEL_DISPATCHED: "claude",
    });
  }

  function verdictMatches(summary: string, verdict: string): boolean {
    const pattern = new RegExp(`^\\|.*\\|\\s*${verdict}\\s*\\|`, "m");
    return pattern.test(summary);
  }

  function pushActiveBuildStep(prHeadDir: string): string {
    const statusPath = path.join(prHeadDir, `${REL}/status.jsonl`);
    const nowIso = isoAt(Date.now() - 10_000, 0);
    const parentSha = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: prHeadDir,
      encoding: "utf8",
    }).stdout.trim();
    fs.appendFileSync(
      statusPath,
      JSON.stringify({
        type: "step-done",
        workflow: "build",
        at: nowIso,
        step: "build-decision",
        status: "DONE",
        artifacts: [DECISION_REL],
        parentSha,
      }) + "\n",
    );
    git(prHeadDir, "add", "-A");
    git(prHeadDir, "commit", "-qm", `chore(${FID}): resumed build active bkit [auto route]`);
    git(prHeadDir, "push", "-q", "origin", BRANCH);
    return spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: prHeadDir,
      encoding: "utf8",
    }).stdout.trim();
  }

  function assertAnsweredBuildResumesOnce(conclusion: "success" | "failure"): string {
    const baseMs = Date.parse("2026-07-01T00:00:00Z");
    const { prHeadDir, worktreeDir, headSha } = setupWaitingBuild({
      baseMs,
      extraRows: [
        {
          type: "decision-answer",
          workflow: "build",
          at: isoAt(baseMs, 5),
          file: DECISION_REL,
          q: 1,
          answer: "Try again",
          by: "owner",
          assumed: false,
        },
      ],
    });
    const handoverBefore = fs.readFileSync(path.join(worktreeDir, HANDOVER_REL), "utf8");

    const ctxResult = runWaitingCtx(conclusion, headSha);
    expect(ctxResult.status, ctxResult.stderr).toBe(0);
    expect(ctxResult.outputs.skip).toBe("false");
    expect(ctxResult.outputs.phase).toBe("build");
    expect(ctxResult.outputs.arg).toBe(ISSUE);
    expect(ctxResult.outputs.issue).toBe(ISSUE);
    expect(ctxResult.outputs.fid).toBe(FID);

    const autoCtx = runBkitCli(fixture.workspaceDir, [
      "runs",
      "context",
      `--phase=${ctxResult.outputs.phase}`,
      `--arg=${ctxResult.outputs.arg}`,
      "--json",
    ]);
    expect(autoCtx.status, autoCtx.stderr).toBe(0);
    const parsedAuto = JSON.parse(autoCtx.stdout) as {
      phase: string;
      mode: string;
      issueId: string;
    };
    expect(parsedAuto.phase).toBe("build");
    expect(parsedAuto.mode).toBe("BRIEF");
    expect(parsedAuto.issueId).toBe(ISSUE);

    const startRes = runBkitCli(worktreeDir, [
      "workflows",
      "start",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
      "--json",
    ]);
    expect(startRes.status, startRes.stderr).toBe(0);
    const started = JSON.parse(startRes.stdout) as {
      file: string;
      resumed: boolean;
      run: number;
      openDecision: { file: string } | null;
    };
    expect(started.resumed).toBe(true);
    expect(started.run).toBe(1);
    expect(fs.realpathSync(started.file)).toBe(
      fs.realpathSync(path.join(worktreeDir, `${REL}/status.jsonl`)),
    );
    expect(started.openDecision?.file).toBe(DECISION_REL);

    const resumeRes = runBkitCli(worktreeDir, [
      "status",
      "resume",
      "--workflow=build",
      `--file=${started.file}`,
      "--json",
    ]);
    expect(resumeRes.status, resumeRes.stderr).toBe(0);
    const resumed = JSON.parse(resumeRes.stdout) as {
      active: boolean;
      after: string | null;
      number: number;
    };
    expect(resumed.active).toBe(true);
    expect(resumed.after).toBe("build-plan-tasks");
    expect(resumed.number).toBeGreaterThan(1);

    const answersRes = runBkitCli(worktreeDir, [
      "decisions",
      "answers",
      `--file=${DECISION_REL}`,
      "--json",
    ]);
    expect(answersRes.status, answersRes.stderr).toBe(0);
    const answers = JSON.parse(answersRes.stdout) as {
      items: Array<{ q: number; answer: string; by: string }>;
    };
    expect(answers.items).toHaveLength(1);
    expect(answers.items[0]).toMatchObject({ q: 1, answer: "Try again", by: "owner" });

    const rows = fs
      .readFileSync(started.file, "utf8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as { type: string; workflow: string });
    expect(rows.filter((r) => r.type === "workflow-started")).toHaveLength(1);
    expect(rows.filter((r) => r.workflow === "ship" || r.workflow === "debug")).toEqual([]);
    expect(fs.readFileSync(path.join(worktreeDir, HANDOVER_REL), "utf8")).toBe(handoverBefore);

    // Replay the trigger while the resumed build owns the branch: no second dispatch.
    const activeSha = pushActiveBuildStep(prHeadDir);
    const replay = runWaitingCtx(conclusion, activeSha);
    expect(replay.status, replay.stderr).toBe(0);
    expect(replay.outputs.skip).toBe("true");
    expect(replay.outputs.phase).toBeUndefined();
    return ctxResult.outputs.phase ?? "";
  }

  beforeEach(() => {
    tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cloud-wait-"));
    fixture = setupFixture(tmpRoot);
  });

  afterEach(() => {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  });

  it("both CI triggers skip an unanswered build and report waiting", () => {
    const { prHeadDir, headSha } = setupWaitingBuild();
    const handoverBefore = fs.readFileSync(path.join(prHeadDir, HANDOVER_REL), "utf8");
    const statusBefore = fs.readFileSync(path.join(prHeadDir, `${REL}/status.jsonl`), "utf8");

    for (const conclusion of ["success", "failure"] as const) {
      const result = runWaitingCtx(conclusion, headSha);
      expect(result.status, `${conclusion}: ${result.stderr}`).toBe(0);
      expect(result.outputs.skip, conclusion).toBe("true");
      expect(result.outputs.phase, conclusion).toBeUndefined();
      expect(result.outputs.arg, conclusion).toBeUndefined();
      expect(verdictMatches(result.summary, "waiting"), `${conclusion}: ${result.summary}`).toBe(
        true,
      );
      expect(fs.readFileSync(path.join(prHeadDir, HANDOVER_REL), "utf8"), conclusion).toBe(
        handoverBefore,
      );
      expect(fs.readFileSync(path.join(prHeadDir, `${REL}/status.jsonl`), "utf8"), conclusion).toBe(
        statusBefore,
      );
    }
  });

  it("CI success routes ship to the answered build", () => {
    expect(assertAnsweredBuildResumesOnce("success")).toBe("build");
  });

  it("CI failure routes debug to the answered build", () => {
    expect(assertAnsweredBuildResumesOnce("failure")).toBe("build");
  });

  const refusedBaseMs = Date.parse("2026-07-01T00:00:00Z");
  const refusedAnswers: Array<{ name: string; extraRows: object[] }> = [
    { name: "stale answer only on dev", extraRows: [] },
    {
      name: "automatic Stop answer",
      extraRows: [
        {
          type: "decision-answer",
          workflow: "build",
          at: isoAt(refusedBaseMs, 5),
          file: DECISION_REL,
          q: 1,
          answer: "Stop",
          by: "worker",
          assumed: true,
        },
      ],
    },
    {
      name: "answer for another decision file",
      extraRows: [
        {
          type: "decision-answer",
          workflow: "build",
          at: isoAt(refusedBaseMs, 5),
          file: `${REL}/build-decision-1-9.md`,
          q: 1,
          answer: "Try again",
          by: "owner",
          assumed: false,
        },
      ],
    },
    {
      name: "rerun answer",
      extraRows: [
        {
          type: "decision-answer",
          workflow: "build",
          at: isoAt(refusedBaseMs, 5),
          file: DECISION_REL,
          q: 1,
          answer: "Try again",
          by: "owner",
          assumed: false,
          why: "rerun",
        },
      ],
    },
    {
      name: "manager answer in CI",
      extraRows: [
        {
          type: "decision-answer",
          workflow: "build",
          at: isoAt(refusedBaseMs, 5),
          file: DECISION_REL,
          q: 1,
          answer: "Try again",
          by: "manager",
          assumed: true,
          step: 3,
        },
      ],
    },
  ];

  it.each(refusedAnswers)(
    "neither trigger accepts a stale, unrelated or unauthorized answer: $name",
    ({ extraRows }) => {
      const { prHeadDir, headSha } = setupWaitingBuild({ baseMs: refusedBaseMs, extraRows });
      const statusBefore = fs.readFileSync(path.join(prHeadDir, `${REL}/status.jsonl`), "utf8");

      for (const conclusion of ["success", "failure"] as const) {
        const result = runWaitingCtx(conclusion, headSha);
        expect(result.status, `${conclusion}: ${result.stderr}`).toBe(0);
        expect(result.outputs.skip, conclusion).toBe("true");
        expect(result.outputs.phase, conclusion).toBeUndefined();
        expect(verdictMatches(result.summary, "waiting"), `${conclusion}: ${result.summary}`).toBe(
          true,
        );
        expect(
          fs.readFileSync(path.join(prHeadDir, `${REL}/status.jsonl`), "utf8"),
          conclusion,
        ).toBe(statusBefore);
      }
    },
  );

  it("recent activity permits only a released and answered build to resume", () => {
    // Part 1: released + answered build within the 30-minute window resumes on both triggers.
    const recentBase = Date.now() - 60_000;
    const released = setupWaitingBuild({
      baseMs: recentBase,
      released: true,
      extraRows: [
        {
          type: "decision-answer",
          workflow: "build",
          at: isoAt(recentBase, 5),
          file: DECISION_REL,
          q: 1,
          answer: "Try again",
          by: "owner",
          assumed: false,
        },
      ],
    });
    for (const conclusion of ["success", "failure"] as const) {
      const res = runWaitingCtx(conclusion, released.headSha);
      expect(res.status, `released ${conclusion}: ${res.stderr}`).toBe(0);
      expect(res.outputs.skip, `released ${conclusion}`).toBe("false");
      expect(res.outputs.phase, `released ${conclusion}`).toBe("build");
      expect(res.outputs.arg, `released ${conclusion}`).toBe(ISSUE);
    }

    // Part 2: active build still owning the branch within the same 30-minute window blocks both triggers.
    fs.rmSync(tmpRoot, { recursive: true, force: true });
    tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cloud-wait-active-"));
    fixture = setupFixture(tmpRoot);
    const active = setupWaitingBuild({
      baseMs: Date.now() - 30_000,
      released: false,
    });
    for (const conclusion of ["success", "failure"] as const) {
      const res = runWaitingCtx(conclusion, active.headSha);
      expect(res.status, `active ${conclusion}: ${res.stderr}`).toBe(0);
      expect(res.outputs.skip, `active ${conclusion}`).toBe("true");
      expect(res.outputs.phase, `active ${conclusion}`).toBeUndefined();
    }
  });

  it("bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer", () => {
    const baseMs = Date.parse("2026-07-01T00:00:00Z");
    const { headSha } = setupWaitingBuild({
      baseMs,
      released: false,
      extraRows: [{ type: "workflow-done", workflow: "build", at: isoAt(baseMs, 5) }],
    });

    for (const conclusion of ["success", "failure"] as const) {
      const result = runWaitingCtx(conclusion, headSha);
      expect(result.status, `${conclusion}: ${result.stderr}`).toBe(0);
      expect(result.outputs.skip, conclusion).toBe("true");
      expect(result.outputs.phase, conclusion).toBeUndefined();
      expect(result.outputs.arg, conclusion).toBeUndefined();
      expect(verdictMatches(result.summary, "waiting"), `${conclusion}: ${result.summary}`).toBe(
        true,
      );
    }
  });

  it("active build with a recent decision answer but no handover still blocks dispatch within 30 minutes", () => {
    const recentBase = Date.now() - 30_000;
    const { headSha } = setupWaitingBuild({
      baseMs: recentBase,
      released: false,
      extraFiles: { [DECISION_REL]: decisionText() },
      extraRows: [
        {
          type: "decision-counts",
          workflow: "build",
          at: isoAt(recentBase, 3),
          file: DECISION_REL,
          gate: "FAIL",
          sourceChanged: false,
          loop: {
            title: "Verify",
            question: WAIT_QUESTION,
            options: ["Try again", "Stop"],
            recommended: "Stop",
            reason: "the limit is used up",
            step: 3,
            attempt: "2",
            max: "2",
          },
        },
        {
          type: "decision-answer",
          workflow: "build",
          at: isoAt(recentBase, 4),
          file: DECISION_REL,
          q: 1,
          answer: "Try again",
          by: "owner",
          assumed: false,
        },
      ],
    });

    for (const conclusion of ["success", "failure"] as const) {
      const result = runWaitingCtx(conclusion, headSha);
      expect(result.status, `${conclusion}: ${result.stderr}`).toBe(0);
      expect(result.outputs.skip, conclusion).toBe("true");
      expect(result.outputs.phase, conclusion).toBeUndefined();
    }
  });

  it("bkit_gate fails closed on bkit:question when pr-head has no pushed pause record", () => {
    const baseMs = Date.parse("2026-07-01T00:00:00Z");
    const { headSha } = setupWaitingBuild({
      baseMs,
      released: false,
      extraRows: [{ type: "workflow-done", workflow: "build", at: isoAt(baseMs, 5) }],
    });

    for (const conclusion of ["success", "failure"] as const) {
      const result = runWaitingCtx(conclusion, headSha);
      expect(result.status, `${conclusion}: ${result.stderr}`).toBe(0);
      expect(result.outputs.skip, conclusion).toBe("true");
      expect(result.outputs.phase, conclusion).toBeUndefined();
      expect(result.outputs.arg, conclusion).toBeUndefined();
      expect(verdictMatches(result.summary, "waiting"), `${conclusion}: ${result.summary}`).toBe(
        true,
      );
    }
  });

  it("bkit_gate routes an answered debug wait on green CI to debug instead of ship", () => {
    const baseMs = Date.parse("2026-07-01T00:00:00Z");
    const debugHandoverRel = `${REL}/debug-handover.md`;
    const { headSha } = setupWaitingBuild({
      baseMs,
      released: false,
      extraFiles: {
        [debugHandoverRel]: `# Handover\n\n**Q1 — Debug loop:** ${WAIT_QUESTION}\n\nStopped headless; run stays IN_PROGRESS.\n`,
      },
      extraRows: [
        { type: "workflow-done", workflow: "build", at: isoAt(baseMs, 3) },
        { type: "workflow-started", workflow: "debug", at: isoAt(baseMs, 4) },
        {
          type: "step-done",
          workflow: "debug",
          at: isoAt(baseMs, 5),
          step: "debug-start-workflow",
          status: "DONE",
          artifacts: [],
        },
        { type: "owner-pause", workflow: "debug", at: isoAt(baseMs, 6), reason: "loop" },
        {
          type: "owner-answer",
          workflow: "debug",
          at: isoAt(baseMs, 7),
          by: "owner",
          answer: "Try again",
        },
      ],
    });

    const result = runWaitingCtx("success", headSha);
    expect(result.status, result.stderr).toBe(0);
    expect(result.outputs.skip).toBe("false");
    expect(result.outputs.phase).toBe("debug");
    expect(result.outputs.arg).toBe(PR_NUMBER);
  });

  it("answered debug wait dispatched on green CI succeeds through runs context without exit 8", () => {
    const baseMs = Date.parse("2026-07-01T00:00:00Z");
    const debugHandoverRel = `${REL}/debug-handover.md`;
    const { headSha } = setupWaitingBuild({
      baseMs,
      released: false,
      extraFiles: {
        [debugHandoverRel]: `# Handover\n\n**Q1 — Debug loop:** ${WAIT_QUESTION}\n\nStopped headless; run stays IN_PROGRESS.\n`,
      },
      extraRows: [
        { type: "workflow-done", workflow: "build", at: isoAt(baseMs, 3) },
        { type: "workflow-started", workflow: "debug", at: isoAt(baseMs, 4) },
        {
          type: "step-done",
          workflow: "debug",
          at: isoAt(baseMs, 5),
          step: "debug-start-workflow",
          status: "DONE",
          artifacts: [],
        },
        { type: "owner-pause", workflow: "debug", at: isoAt(baseMs, 6), reason: "loop" },
        {
          type: "question-handover",
          workflow: "debug",
          at: isoAt(baseMs, 7),
          handover: debugHandoverRel,
        },
        {
          type: "owner-answer",
          workflow: "debug",
          at: isoAt(baseMs, 8),
          by: "owner",
          answer: "Try again",
        },
      ],
    });

    const gateResult = runWaitingCtx("success", headSha);
    expect(gateResult.status, gateResult.stderr).toBe(0);
    expect(gateResult.outputs.skip).toBe("false");
    expect(gateResult.outputs.phase).toBe("debug");
    expect(gateResult.outputs.arg).toBe(PR_NUMBER);

    const prViewJson = JSON.stringify({
      headRefName: BRANCH,
      headRefOid: headSha,
      state: "OPEN",
      url: `https://github.com/owner/repo/pull/${PR_NUMBER}`,
      body: `<!-- bkit:issue=#${ISSUE} bkit:fid=${FID} -->`,
    });
    const greenRunsJson = JSON.stringify([
      {
        databaseId: 5001,
        headSha,
        status: "completed",
        conclusion: "success",
      },
    ]);

    const autoCtx = runBkitCli(
      fixture.workspaceDir,
      [
        "runs",
        "context",
        `--phase=${gateResult.outputs.phase}`,
        `--arg=${gateResult.outputs.arg}`,
        "--json",
      ],
      {
        STUB_PR_VIEW_JSON: prViewJson,
        STUB_RUN_LIST_JSON: greenRunsJson,
      },
    );
    expect(autoCtx.status, autoCtx.stderr).toBe(0);
    const parsedAuto = JSON.parse(autoCtx.stdout) as {
      phase: string;
      mode: string;
      prNumber: string;
      branch: string;
      headSha: string;
      fid: string;
      issueId: string;
      ref: string;
    };
    expect(parsedAuto).toMatchObject({
      phase: "debug",
      mode: "CI",
      prNumber: PR_NUMBER,
      branch: BRANCH,
      headSha,
      fid: FID,
      issueId: ISSUE,
      ref: `#${ISSUE}`,
    });
  });
});
