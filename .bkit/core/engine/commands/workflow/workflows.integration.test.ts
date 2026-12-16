import * as fs from "node:fs";
import { spawnSync } from "node:child_process";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { requireTsx } from "../../../../../vitest.tsx-bin";
import { runCommand } from "../lib";
import { COMMANDS } from "../registry";

const CLI = path.resolve(".bkit/core/engine/cli.ts");

const FID = "864-doc-warnings";
const MONTH = "202611";
const LOG = `docs/plans/${MONTH}/logs/${FID}`;
const STATUS = `${LOG}/status.jsonl`;
const SUMMARY = `${LOG}/plan-summary.md`;
const dirs: string[] = [];
let tick = 0;
const at = () => new Date(Date.UTC(2026, 10, 1, 0, 0, tick++)).toISOString();
const jsonl = (rows: object[]) => rows.map((row) => `${JSON.stringify(row)}\n`).join("");

const write = (cwd: string, file: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
  fs.writeFileSync(path.join(cwd, file), body);
};
const read = (cwd: string, file: string) => fs.readFileSync(path.join(cwd, file), "utf8");

const stepDone = (step: string, artifacts: string[]) => ({
  type: "step-done",
  workflow: "plan",
  step,
  status: "DONE",
  verdict: "PASS",
  at: at(),
  artifacts,
});
const started = () => ({ type: "workflow-started", workflow: "plan", at: at(), limits: {} });

function repo() {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-docwarn-")));
  dirs.push(cwd);
  write(
    cwd,
    "package.json",
    JSON.stringify({
      name: "docwarn-fixture",
      private: true,
      bkit: { tracker: { default: "none" } },
    }),
  );
  return cwd;
}

async function summarize(cwd: string) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(
    ["workflows", "summary", "--workflow=plan", `--file=${STATUS}`, "--json"],
    COMMANDS,
    {
      cwd,
      classicVerbs: new Set(),
      io: { stdout: (text) => out.push(text), stderr: (text) => err.push(text) },
    },
  );
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

it("real failure command queues debug only for a debug next step and rejects auto workflow", async () => {
  const cwd = repo();
  expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd }).status).toBe(0);
  const invoke = async (args: string[]) => {
    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand([...args, "--json"], COMMANDS, {
      cwd,
      classicVerbs: new Set(),
      io: { stdout: (text) => out.push(text), stderr: (text) => err.push(text) },
    });
    return {
      code,
      err: err.join(""),
      json: parseFailureOutput(out.join("")),
    };
  };
  for (const [target, queued] of [
    ["/bkit-build 864", []],
    ["/bkit-debug 864", ["next:debug"]],
  ] as const) {
    const started = await invoke([
      "workflows",
      "start",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
    ]);
    expect(started.code, started.err).toBe(0);
    const lock = started.json?.lock as { token: string; path: string };
    const result = await invoke([
      "workflows",
      "fail",
      "--workflow=build",
      `--fid=${FID}`,
      `--month=${MONTH}`,
      `--token=${lock.token}`,
      `--next-step=${target}`,
      "--label=bkit:build",
      "--label=bkit:auto",
      "--label=customer",
      "--label=next:ship",
    ]);
    expect(result.code, result.err).toBe(0);
    expect(result.json?.labels).toEqual([
      "bkit:build",
      "bkit:auto",
      "customer",
      "bkit:failed",
      ...queued,
    ]);
    expect(JSON.parse(read(cwd, STATUS).trim().split("\n").at(-1)!)).toMatchObject({
      type: "workflow-failed",
      workflow: "build",
    });
    expect(fs.existsSync(lock.path)).toBe(false);
  }
  const before = read(cwd, STATUS);
  const invalid = await invoke([
    "workflows",
    "fail",
    "--workflow=auto",
    `--fid=${FID}`,
    `--month=${MONTH}`,
    "--next-step=/bkit-debug 864",
  ]);
  expect(invalid.code).toBe(2);
  expect(invalid.err).toMatch(/workflow/);
  expect(read(cwd, STATUS)).toBe(before);
});

function parseFailureOutput(output: string): Record<string, unknown> | null {
  return output ? (JSON.parse(output) as Record<string, unknown>) : null;
}

afterEach(() => {
  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

describe("workflows summary documentation warnings", () => {
  it("workflows summary lists unfilled project docs from disk and respects bkit.advisories.ignore", async () => {
    const cwd = repo();
    write(cwd, "docs/areas.md", "");
    write(
      cwd,
      "docs/architecture.md",
      "# Architecture\n\nSingle-package CLI with local file storage.\n",
    );
    write(
      cwd,
      "docs/technology.md",
      "> Starter document. Replace with project facts.\n\n# Technology\n",
    );
    write(
      cwd,
      STATUS,
      jsonl([started(), stepDone("plan-generate", [`${LOG}/plan-generate-1.md`])]),
    );

    // Default: missing, empty, and starter docs all appear, while filled docs are omitted.
    const first = await summarize(cwd);
    expect(first.err).toBe("");
    expect(first.code).toBe(0);
    expect(first.json.verdict).toBe("PASS");
    expect(first.json.failures).toBe(0);

    const markdown = read(cwd, SUMMARY);
    expect(markdown.split("\n").slice(0, 3)).toEqual([
      "Verdict: PASS",
      "Failures: 0",
      "<!-- verdict:end -->",
    ]);
    expect(markdown).toContain("## Documentation Warnings");
    expect(markdown).toContain("- `docs/areas.md` — empty");
    expect(markdown).toContain("- `docs/technology.md` — starter");
    expect(markdown).toContain("- `docs/security.md` — missing");
    expect(markdown).toContain("`.bkit/templates.md` § Project docs — adoption order");
    expect(markdown).not.toContain("`docs/architecture.md`");

    // Ignoring project-docs-missing drops missing docs but keeps empty and starter docs.
    write(
      cwd,
      "package.json",
      JSON.stringify({
        name: "docwarn-fixture",
        private: true,
        bkit: {
          tracker: { default: "none" },
          advisories: { ignore: ["project-docs-missing"] },
        },
      }),
    );
    const ignoreMissing = await summarize(cwd);
    expect(ignoreMissing.code).toBe(0);
    const onlyUnpopulated = read(cwd, SUMMARY);
    expect(onlyUnpopulated).toContain("## Documentation Warnings");
    expect(onlyUnpopulated).toContain("- `docs/areas.md` — empty");
    expect(onlyUnpopulated).toContain("- `docs/technology.md` — starter");
    expect(onlyUnpopulated).not.toContain("`docs/security.md`");

    // Ignoring project-docs-unpopulated drops empty and starter docs but keeps missing docs.
    write(
      cwd,
      "package.json",
      JSON.stringify({
        name: "docwarn-fixture",
        private: true,
        bkit: {
          tracker: { default: "none" },
          advisories: { ignore: ["project-docs-unpopulated"] },
        },
      }),
    );
    const ignoreUnpopulated = await summarize(cwd);
    expect(ignoreUnpopulated.code).toBe(0);
    const onlyMissing = read(cwd, SUMMARY);
    expect(onlyMissing).toContain("## Documentation Warnings");
    expect(onlyMissing).not.toContain("`docs/areas.md`");
    expect(onlyMissing).not.toContain("`docs/technology.md`");
    expect(onlyMissing).toContain("- `docs/security.md` — missing");

    // Ignoring both omits ## Documentation Warnings altogether.
    write(
      cwd,
      "package.json",
      JSON.stringify({
        name: "docwarn-fixture",
        private: true,
        bkit: {
          tracker: { default: "none" },
          advisories: { ignore: ["project-docs-missing", "project-docs-unpopulated"] },
        },
      }),
    );
    const ignoreBoth = await summarize(cwd);
    expect(ignoreBoth.code).toBe(0);
    expect(read(cwd, SUMMARY)).not.toContain("## Documentation Warnings");
  });
});

function cliEnv(home: string): NodeJS.ProcessEnv {
  return {
    ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_"))),
    HOME: home,
    BKIT_ENGINE_JOURNAL: "off",
  };
}

function runCli(cwd: string, home: string, args: string[]) {
  const res = spawnSync(requireTsx(), [CLI, ...args], {
    cwd,
    env: cliEnv(home),
    encoding: "utf-8",
  });
  return {
    code: res.status ?? -1,
    stdout: res.stdout,
    stderr: res.stderr,
  };
}

function runCliJson(cwd: string, home: string, args: string[]) {
  const res = runCli(cwd, home, [...args, "--json"]);
  return {
    ...res,
    json: res.stdout.trim() ? (JSON.parse(res.stdout) as Record<string, unknown>) : null,
  };
}

function gitRepo(prefix: string) {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), `${prefix}home-`)));
  dirs.push(cwd, home);
  const env = cliEnv(home);
  const git = (...args: string[]) => {
    const res = spawnSync(
      "git",
      ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", ...args],
      { cwd, env, encoding: "utf-8" },
    );
    if (res.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${res.stderr}`);
  };
  git("init", "-q", "-b", "dev");
  write(
    cwd,
    "package.json",
    JSON.stringify({
      name: "plan-review-fixture",
      private: true,
      bkit: { tracker: { default: "none" } },
    }),
  );
  git("add", "package.json");
  git("-c", "commit.gpgsign=false", "commit", "-q", "-m", "init");
  return { cwd, home, git };
}

function planReviewPauseMarkdown(): string {
  return [
    "Question: PLAN_REVIEW",
    "From: plan",
    "",
    "**Q1 — Plan review:** Review the implementation plan before building?",
    "A) Accept — build from this plan",
    "B) Stop — pause so you can edit the plan first",
    "Recommended: A) Accept — step 5: build never blocks on a plan review",
    "Default if unanswered: Accept (assumed) and continue",
    "",
  ].join("\n");
}

describe("plan review reminders real-CLI integration", () => {
  it("bkit plans summary on a converted plan with missing sections emits not in this plan and review command", () => {
    const { cwd, home } = gitRepo("bkit-plans-summary-");
    const fid = "909-converted";
    const month = "202612";
    const planFile = `docs/plans/${month}/${fid}-plan.md`;
    const logDir = `docs/plans/${month}/logs/${fid}`;
    const statusFile = `${logDir}/status.jsonl`;
    const decisionFile = `${logDir}/build-decision-1-1.md`;

    write(
      cwd,
      planFile,
      [
        "# Converted Feature Plan",
        "",
        "### Narrative",
        "Adds a small helper for converted plans.",
        "- [check this first] Assumes converted plans omit review sections.",
        "",
        "## Agent Execution Runbook",
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: Core",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** Add helper",
        "<!-- bkit:task 1 end -->",
        "<!-- bkit:group 1 end -->",
        "",
      ].join("\n"),
    );
    write(
      cwd,
      statusFile,
      jsonl([{ type: "workflow-started", workflow: "build", at: at(), limits: {} }]),
    );
    write(cwd, decisionFile, planReviewPauseMarkdown());

    const res = runCliJson(cwd, home, [
      "plans",
      "summary",
      `--plan=${planFile}`,
      `--status=${statusFile}`,
      `--decision-file=${decisionFile}`,
    ]);
    expect(res.code, res.stderr).toBe(0);
    expect(res.json?.reviewed).toBe(false);
    expect(res.json?.checkFirst).toEqual(["Assumes converted plans omit review sections."]);
    expect(res.json?.comment).toContain("not in this plan");
    expect(res.json?.comment).toContain(`bkit decisions apply --by=owner --file="${decisionFile}"`);
  });

  it("headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply", () => {
    const { cwd, home } = gitRepo("bkit-plans-headless-");
    const fid = "909-headless";
    const month = "202612";
    const logDir = `docs/plans/${month}/logs/${fid}`;
    const statusFile = `${logDir}/status.jsonl`;
    const decisionFile = `${logDir}/build-decision-1-1.md`;
    const reasonFile = `${logDir}/owner-reason.md`;

    write(
      cwd,
      statusFile,
      jsonl([{ type: "workflow-started", workflow: "build", at: at(), limits: {} }]),
    );
    write(cwd, decisionFile, planReviewPauseMarkdown());

    const counted = runCliJson(cwd, home, ["decisions", "counts", `--decision=${decisionFile}`]);
    expect(counted.code, counted.stderr).toBe(0);

    const applied = runCliJson(cwd, home, [
      "decisions",
      "apply",
      "--by=headless",
      "--point=build.plan",
      `--file=${decisionFile}`,
    ]);
    expect(applied.code, applied.stderr).toBe(0);
    expect(applied.json?.status).toBe("ASSUMED");

    const pendingBefore = runCliJson(cwd, home, [
      "decisions",
      "pending",
      `--fid=${fid}`,
      `--month=${month}`,
    ]);
    expect(pendingBefore.code, pendingBefore.stderr).toBe(0);
    expect(pendingBefore.json?.count).toBe(1);

    const tipsBefore = runCli(cwd, home, ["tips"]);
    expect(tipsBefore.code, tipsBefore.stderr).toBe(0);
    expect(tipsBefore.stdout).toContain("Plans waiting for your review: 1");
    expect(tipsBefore.stdout).toContain("bkit plans unreviewed");

    write(cwd, reasonFile, "Reviewed and confirmed by owner.\n");
    const confirmed = runCliJson(cwd, home, [
      "decisions",
      "apply",
      "--by=owner",
      `--file=${decisionFile}`,
      "--q=1",
      "--confirm",
      `--reason-file=${reasonFile}`,
    ]);
    expect(confirmed.code, confirmed.stderr).toBe(0);

    const pendingAfter = runCliJson(cwd, home, [
      "decisions",
      "pending",
      `--fid=${fid}`,
      `--month=${month}`,
    ]);
    expect(pendingAfter.code, pendingAfter.stderr).toBe(0);
    expect(pendingAfter.json?.count).toBe(0);

    const tipsAfter = runCli(cwd, home, ["tips"]);
    expect(tipsAfter.code, tipsAfter.stderr).toBe(0);
    expect(tipsAfter.stdout).not.toContain("Plans waiting for your review:");
  });

  it("workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row", () => {
    const { cwd, home } = gitRepo("bkit-plans-handtick-");
    const fid = "909-handtick";
    const month = "202612";
    const planFile = `docs/plans/${month}/${fid}-plan.md`;
    const logDir = `docs/plans/${month}/logs/${fid}`;
    const statusFile = `${logDir}/status.jsonl`;
    const summaryFile = `${logDir}/build-summary.md`;

    write(
      cwd,
      planFile,
      [
        "# Hand-Ticked Plan",
        "",
        "## 👤 ⚠️ Acceptance Scenario",
        "### 👤 ✅ Human Confirmation",
        "- [x] **Acceptance Scenario confirmed**",
        "",
        "## 👤 ⚠️ Breaking Changes & Naming Review",
        "### 👤 ✅ Human Confirmation",
        "- [x] **Breaking Changes confirmed**",
        "",
        "## 👤 ⚠️ Open Questions & Assumptions",
        "### 👤 ✅ Human Confirmation",
        "- [x] **Open Questions confirmed**",
        "",
      ].join("\n"),
    );
    write(
      cwd,
      statusFile,
      jsonl([
        { type: "workflow-started", workflow: "build", at: at(), limits: {} },
        {
          type: "step-done",
          workflow: "build",
          step: "build-plan-convert",
          status: "DONE",
          verdict: "PASS",
          at: at(),
          artifacts: [planFile],
        },
        {
          type: "step-done",
          workflow: "build",
          step: "build-run-tests",
          status: "DONE",
          verdict: "PASS",
          at: at(),
          artifacts: [],
        },
      ]),
    );

    const summarized = runCliJson(cwd, home, [
      "workflows",
      "summary",
      "--workflow=build",
      `--file=${statusFile}`,
    ]);
    expect(summarized.code, summarized.stderr).toBe(0);
    expect(summarized.json?.verdict).toBe("CONCERNS");

    const markdown = read(cwd, summaryFile);
    expect(markdown).toContain("Verdict: CONCERNS");
    expect(markdown).toContain("Built from a plan you haven't reviewed");
    expect(markdown).toContain("## Decisions Taken Without You");
  });

  it("worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply", () => {
    const { cwd, home, git } = gitRepo("bkit-plans-wt-");
    const wtRel = ".worktrees/909-wt";
    const wtAbs = path.join(cwd, wtRel);
    git("worktree", "add", "-q", "-b", "feat/909-wt", wtRel);

    const fid = "909-wt";
    const month = "202612";
    const logDir = `docs/plans/${month}/logs/${fid}`;
    const statusFile = `${logDir}/status.jsonl`;
    const decisionFile = `${logDir}/build-decision-1-1.md`;
    const reasonFile = `${logDir}/owner-reason.md`;

    write(
      wtAbs,
      statusFile,
      jsonl([{ type: "workflow-started", workflow: "build", at: at(), limits: {} }]),
    );
    write(wtAbs, decisionFile, planReviewPauseMarkdown());

    const counted = runCliJson(wtAbs, home, ["decisions", "counts", `--decision=${decisionFile}`]);
    expect(counted.code, counted.stderr).toBe(0);

    const applied = runCliJson(wtAbs, home, [
      "decisions",
      "apply",
      "--by=headless",
      "--point=build.plan",
      `--file=${decisionFile}`,
    ]);
    expect(applied.code, applied.stderr).toBe(0);

    const unreviewedBefore = runCliJson(cwd, home, ["plans", "unreviewed"]);
    expect(unreviewedBefore.code, unreviewedBefore.stderr).toBe(0);
    expect(unreviewedBefore.json?.count).toBe(1);
    const listed = unreviewedBefore.json?.plans as Array<{ fid: string; worktree: string | null }>;
    expect(listed[0]?.fid).toBe(fid);

    const tipsBefore = runCli(cwd, home, ["tips"]);
    expect(tipsBefore.code, tipsBefore.stderr).toBe(0);
    expect(tipsBefore.stdout).toContain("Plans waiting for your review: 1");

    write(wtAbs, reasonFile, "Owner reviewed in worktree.\n");
    const confirmed = runCliJson(wtAbs, home, [
      "decisions",
      "apply",
      "--by=owner",
      `--file=${decisionFile}`,
      "--q=1",
      "--confirm",
      `--reason-file=${reasonFile}`,
    ]);
    expect(confirmed.code, confirmed.stderr).toBe(0);

    const unreviewedAfter = runCliJson(cwd, home, ["plans", "unreviewed"]);
    expect(unreviewedAfter.code, unreviewedAfter.stderr).toBe(0);
    expect(unreviewedAfter.json?.count).toBe(0);

    const tipsAfter = runCli(cwd, home, ["tips"]);
    expect(tipsAfter.code, tipsAfter.stderr).toBe(0);
    expect(tipsAfter.stdout).not.toContain("Plans waiting for your review:");
  });

  it("running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl", () => {
    const { cwd, home, git } = gitRepo("bkit-plans-wt-rel-");
    const wtRel = ".worktrees/909-wt";
    const wtAbs = path.join(cwd, wtRel);
    git("worktree", "add", "-q", "-b", "feat/909-wt-rel", wtRel);

    const fid = "909-wt";
    const month = "202612";
    const logDir = `docs/plans/${month}/logs/${fid}`;
    const statusFile = `${logDir}/status.jsonl`;
    const decisionFile = `${logDir}/build-decision-1-1.md`;

    write(
      wtAbs,
      statusFile,
      jsonl([{ type: "workflow-started", workflow: "build", at: at(), limits: {} }]),
    );
    write(wtAbs, decisionFile, planReviewPauseMarkdown());

    const counted = runCliJson(wtAbs, home, ["decisions", "counts", `--decision=${decisionFile}`]);
    expect(counted.code, counted.stderr).toBe(0);

    const applied = runCliJson(wtAbs, home, [
      "decisions",
      "apply",
      "--by=headless",
      "--point=build.plan",
      `--file=${decisionFile}`,
    ]);
    expect(applied.code, applied.stderr).toBe(0);

    const unreviewed = runCliJson(cwd, home, ["plans", "unreviewed"]);
    expect(unreviewed.code, unreviewed.stderr).toBe(0);
    const listed = unreviewed.json?.plans as Array<{ fid: string; command: string }>;
    expect(listed).toHaveLength(1);

    const parsed = spawnSync("sh", ["-c", `set -- ${listed[0]!.command}; printf '%s\\n' "$@"`], {
      encoding: "utf-8",
    });
    expect(parsed.status).toBe(0);
    const argv = parsed.stdout.trimEnd().split("\n");
    expect(argv[0]).toBe("bkit");

    const confirmed = runCliJson(cwd, home, argv.slice(1));
    expect(confirmed.code, confirmed.stderr).toBe(0);

    const rows = read(wtAbs, statusFile)
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line) as { type?: string; by?: string; file?: string });
    expect(rows.at(-1)).toMatchObject({
      type: "decision-answer",
      by: "owner",
      file: decisionFile,
    });
  });
});
