import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { actionHash } from "../../ledgers/status";
import { EXIT, runCommand } from "../lib";
import { sensitiveFileChanges } from "./context";
import { decisionsCommand } from "./decisions";
import {
  extractPlanSummary,
  parsePlans,
  parseWorkstreams,
  pendingPlanReviews,
  plansCommand,
} from "./plans";
import { issueClosed, stampMarker, trackerTarget } from "./tracker";

const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

async function run(argv: string[], file: string) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-")));
  dirs.push(dir);
  fs.writeFileSync(path.join(dir, "organised.md"), file);
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(
    ["plans", ...argv, "--artifact=organised.md", "--json"],
    [plansCommand],
    {
      classicVerbs: new Set(),
      cwd: dir,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    },
  );
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

/** The workstreams `@bkit-design-organise` writes (its prompt's Output format). */
const WORKSTREAMS = `Verdict: PASS

<!-- verdict:end -->

# Design

## Architecture

### WS-9: Not a workstream (design body, above the section)

## Suggested Workstreams

### WS-1: Data model

#### Scope

Tables and migrations. Requires: nothing from the UI.

#### Requires

[]

#### Rationale

Everything reads it.

### WS-2: API

#### Scope

Endpoints.

#### Requires

[WS-1]

#### Rationale

Needs the tables.

### WS-3: UI

#### Requires

[WS-1, WS-2]
`;

/** The plans section `@bkit-design-organise` appends after the workstreams. */
const PLANS = `
## Suggested Plans

### P-1: Storage and API

#### Deliverable

Items can be saved and read over the API.

#### Covers

[WS-1, WS-2]

#### Requires

[]

### P-2: UI

#### Deliverable

The item screen.

#### Covers

[WS-3]

#### Requires

[P-1]
`;

const ORGANISED = `${WORKSTREAMS}${PLANS}`;

/** The `questionHash` of a plan review's `Q1`: the text shown, up to its first option or meta line. */
function planReviewHash(decision: string): string {
  const lines = decision.split(/\r?\n/);
  const from = lines.findIndex((l) => l.startsWith("**Q1"));
  const end = lines.findIndex(
    (l, i) => i > from && /^(?:[A-Z]\)\s+|Recommended:|Default if unanswered:)/.test(l),
  );
  const shown = lines.slice(from, end < 0 ? undefined : end).map((l) => l.trimEnd());
  while (shown.at(-1) === "") shown.pop();
  return actionHash(shown.join("\n"));
}

describe("parseWorkstreams", () => {
  it("reads every WS block under the Suggested Workstreams heading, with its Requires", () => {
    expect(parseWorkstreams(ORGANISED)).toEqual([
      { id: "WS-1", n: 1, name: "Data model", requires: [], requiresText: "[]" },
      { id: "WS-2", n: 2, name: "API", requires: ["WS-1"], requiresText: "[WS-1]" },
      { id: "WS-3", n: 3, name: "UI", requires: ["WS-1", "WS-2"], requiresText: "[WS-1, WS-2]" },
    ]);
  });

  it("stops at the next level-2 heading", () => {
    const ws = parseWorkstreams(`${WORKSTREAMS}\n## Appendix\n\n### WS-7: After the section\n`);
    expect(ws.map((w) => w.id)).toEqual(["WS-1", "WS-2", "WS-3"]);
  });

  it("uses the last Suggested Workstreams section", () => {
    const md = `## Suggested Workstreams\n\n### WS-1: Old\n\n${WORKSTREAMS}`;
    expect(parseWorkstreams(md)[0]!.name).toBe("Data model");
  });

  it("reads an inline Requires line directly under the heading", () => {
    const md = "## Suggested Workstreams\n\n### WS-4: Jobs\n**Requires:** [WS-2]\n";
    expect(parseWorkstreams(md)).toEqual([
      { id: "WS-4", n: 4, name: "Jobs", requires: ["WS-2"], requiresText: "[WS-2]" },
    ]);
  });

  it("no section, or no blocks in it, is an empty list", () => {
    expect(parseWorkstreams("# Design\n")).toEqual([]);
    expect(parseWorkstreams("## Suggested Workstreams\n\nnone\n")).toEqual([]);
  });
});

describe("parsePlans", () => {
  it("reads Covers and Requires per plan", () => {
    expect(parsePlans(ORGANISED)).toEqual([
      {
        id: "P-1",
        n: 1,
        name: "Storage and API",
        covers: ["WS-1", "WS-2"],
        requires: [],
        requiresText: "[]",
      },
      { id: "P-2", n: 2, name: "UI", covers: ["WS-3"], requires: ["P-1"], requiresText: "[P-1]" },
    ]);
  });

  it("reads inline Covers and Requires lines directly under the heading", () => {
    const md = `${WORKSTREAMS}\n## Suggested Plans\n\n### P-1: All\n**Covers:** [WS-1, WS-2, WS-3]\n**Requires:** []\n`;
    expect(parsePlans(md)).toEqual([
      {
        id: "P-1",
        n: 1,
        name: "All",
        covers: ["WS-1", "WS-2", "WS-3"],
        requires: [],
        requiresText: "[]",
      },
    ]);
  });

  it("falls back to one plan per workstream", () => {
    expect(parsePlans(WORKSTREAMS)).toEqual([
      { id: "P-1", n: 1, name: "Data model", covers: ["WS-1"], requires: [], requiresText: "[]" },
      { id: "P-2", n: 2, name: "API", covers: ["WS-2"], requires: ["P-1"], requiresText: "[P-1]" },
      {
        id: "P-3",
        n: 3,
        name: "UI",
        covers: ["WS-3"],
        requires: ["P-1", "P-2"],
        requiresText: "[P-1, P-2]",
      },
    ]);
  });

  it("stops at the next level-2 heading", () => {
    const md = `${ORGANISED}\n## Appendix\n\n### P-7: After the section\n`;
    expect(parsePlans(md).map((p) => p.id)).toEqual(["P-1", "P-2"]);
  });
});

describe("bkit plans parse", () => {
  it("emits the plans and the workstreams", async () => {
    const r = await run(["parse"], ORGANISED);
    expect(r.code).toBe(0);
    expect(r.json.plans.map((p: { id: string }) => p.id)).toEqual(["P-1", "P-2"]);
    expect(r.json.workstreams).toHaveLength(3);
  });

  it("zero workstreams exits 3 (the workflow's Failure Path)", async () => {
    const r = await run(["parse"], "# Design\n");
    expect(r.code).toBe(3);
    expect(r.err).toContain("Suggested Workstreams");
  });
});

describe("bkit plans comment", () => {
  const LINK =
    "[docs/plans/202610/12-csv-design.md](https://github.com/acme/app/blob/dev/docs/plans/202610/12-csv-design.md)";
  const body = (comment: string) =>
    comment.replace(/^(###### bkit:generated) [0-9a-f]{12}\n/, "$1\n");

  it("comment lists plans and their covered workstreams", async () => {
    const r = await run(
      ["comment", "--fid=12-csv", "--month=202610", "--owner-repo=acme/app"],
      ORGANISED,
    );
    expect(r.code).toBe(0);
    expect(fs.readFileSync(r.json.commentFile, "utf-8")).toBe(r.json.comment);
    expect(stampMarker(r.json.comment)).toBe(r.json.comment);
    expect(body(r.json.comment)).toBe(
      [
        "###### bkit:generated",
        "### Step 11 — Suggested Plans",
        "Advisory only. NEVER auto-trigger.",
        "- P-1: Storage and API. Covers: WS-1 (Data model), WS-2 (API). Requires: []",
        "- P-2: UI. Covers: WS-3 (UI). Requires: [P-1]",
        "Filing one issue per plan: put `**Parent design:** [12-csv-design.md](https://github.com/acme/app/blob/dev/docs/plans/202610/12-csv-design.md)` and `**Workstreams:** {its Covers ids}` in its body, and list the plan issues it requires in a blocked-by block (.bkit/trackers.md § Issue shapes).",
        LINK,
      ].join("\n"),
    );
    expect(r.json.comment).not.toContain("one issue per workstream");
  });

  it("one plan is planned on this issue, with no filing line", async () => {
    const md = `${WORKSTREAMS}\n## Suggested Plans\n\n### P-1: All\n\n#### Covers\n\n[WS-1, WS-2, WS-3]\n\n#### Requires\n\n[]\n`;
    const r = await run(["comment", "--fid=12-csv", "--month=202610", "--owner-repo=acme/app"], md);
    expect(r.code).toBe(0);
    expect(body(r.json.comment)).toBe(
      [
        "###### bkit:generated",
        "### Step 11 — Suggested Plans",
        "Advisory only. NEVER auto-trigger.",
        "- P-1: All. Covers: WS-1 (Data model), WS-2 (API), WS-3 (UI). Requires: []",
        "One plan covers every workstream: plan it on this issue, no new issue.",
        LINK,
      ].join("\n"),
    );
  });

  it("needs --owner-repo", async () => {
    expect((await run(["comment", "--fid=1-x", "--month=202610"], ORGANISED)).code).toBe(2);
  });
});

describe("plan review summary and unreviewed listing", () => {
  const PLAN_REVIEW_DECISION = [
    "Question: PLAN_REVIEW",
    "From: plan",
    "",
    "**Q1 — Plan review:** Review the plan summary before proceeding?",
    "A) Accept — I have reviewed the plan",
    "B) Stop — pause and adjust the plan",
    "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
    "",
  ].join("\n");

  const REVIEW_LINE = "**Record your review:** run `bkit plans unreviewed` for the ready command";

  /** A pinned bkit in `root` that prints the words it was run with. */
  function pinBkit(root: string): string {
    const bin = path.join(root, "node_modules", ".bin", "bkit");
    fs.mkdirSync(path.dirname(bin), { recursive: true });
    fs.writeFileSync(bin, '#!/bin/sh\nprintf \'%s\\n\' "$0" "$@"\n', { mode: 0o755 });
    return bin;
  }

  function writePlanReviewLog(
    root: string,
    month: string,
    fid: string,
    rows: object[],
    rawAppend = "",
  ) {
    const logDir = path.join(root, "docs", "plans", month, "logs", fid);
    fs.mkdirSync(logDir, { recursive: true });
    fs.writeFileSync(path.join(logDir, "build-decision-1-1.md"), PLAN_REVIEW_DECISION);
    fs.writeFileSync(
      path.join(logDir, "status.jsonl"),
      rows.map((r) => JSON.stringify(r)).join("\n") + "\n" + rawAppend,
    );
  }

  function reviewRows(month: string, fid: string, extra: object[] = []): object[] {
    const file = `docs/plans/${month}/logs/${fid}/build-decision-1-1.md`;
    return [
      {
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-15T00:00:00Z",
        decisionLayout: "rows",
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-12-15T00:01:00Z",
        file,
        provenance: 1,
      },
      ...extra.map((r) => ({ file, ...r })),
    ];
  }

  it("extractPlanSummary renders narrative, criteria, breaking changes, assumptions, up to two check-this-first markers, and review command", () => {
    const planText = [
      "# Feature Implementation Plan",
      "",
      "### Narrative",
      "Surface non-blocking plan review reminders across build, ship, tips, and stats.",
      "",
      "### Success Criteria",
      "1. Post a concise plan summary before code is written.",
      "2. Hold unreviewed builds at CONCERNS.",
      "",
      "## Breaking Changes & Naming Review",
      "- Renames `oldFlag` to `newFlag` in CLI output. [check this first]",
      "",
      "## Open Questions & Assumptions",
      "- Assumes `build.plan` defaults to `ask: true` as a carve-out. [check this first]",
      "",
      "## Runbook",
      "- Task 1 touches `plans.ts` directly. [check this first]",
    ].join("\n");

    const decisionFile = "docs/plans/202612/logs/909-demo/build-decision-1-1.md";
    const summary = extractPlanSummary(planText, { decisionFile, reviewed: false });

    expect(summary.checkFirst).toHaveLength(2);
    expect(summary.checkFirst[0]).toContain("oldFlag");
    expect(summary.checkFirst[1]).toContain("build.plan");
    expect(summary.comment).toContain("Surface non-blocking plan review reminders");
    expect(summary.comment).toContain("Post a concise plan summary");
    expect(summary.comment).toContain("oldFlag");
    expect(summary.comment).toContain("build.plan");
    expect(summary.comment).not.toContain("touches `plans.ts` directly");
    expect(summary.comment).toContain(REVIEW_LINE);
    expect(summary.comment.split("\n").length).toBeLessThanOrEqual(20);

    const reviewedSummary = extractPlanSummary(planText, { decisionFile, reviewed: true });
    expect(reviewedSummary.comment).not.toContain("Record your review");
  });

  it("extractPlanSummary prints not in this plan for missing sections and notes when no risky assumptions are marked", () => {
    const convertedPlan = [
      "# Converted Plan",
      "",
      "### Narrative",
      "Quick fix converted from an issue body.",
    ].join("\n");

    const summary = extractPlanSummary(convertedPlan, {
      decisionFile: "docs/plans/202612/logs/910-converted/build-decision-1-1.md",
      reviewed: false,
    });

    expect(summary.checkFirst).toEqual([]);
    expect(summary.comment).toContain("not in this plan");
    expect(summary.comment).toMatch(/none marked|no risky assumptions|no \[check this first\]/i);
  });

  it("pendingPlanReviews counts built plans without an owner decision-answer row across worktrees and ignores hand-ticked boxes and legacy logs", () => {
    const repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-wt-main-")));
    const wt = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-wt-child-")));
    dirs.push(repo, wt);
    fs.rmSync(wt, { recursive: true, force: true });

    const git = (...args: string[]) =>
      spawnSync(
        "git",
        [
          "-c",
          "user.name=t",
          "-c",
          "user.email=t@example.invalid",
          "-c",
          "commit.gpgsign=false",
          ...args,
        ],
        { cwd: repo, encoding: "utf-8" },
      );
    expect(git("init", "-q", "-b", "dev").status).toBe(0);
    fs.writeFileSync(path.join(repo, "README.md"), "# demo\n");
    expect(git("add", "README.md").status).toBe(0);
    expect(git("commit", "-q", "-m", "init").status).toBe(0);
    expect(git("worktree", "add", "-q", "-b", "feat/104", wt).status).toBe(0);
    const bkit = pinBkit(repo);

    // 1. Unreviewed plan in main checkout with hand-ticked [x] boxes and headless assumed row
    fs.mkdirSync(path.join(repo, "docs", "plans", "202612"), { recursive: true });
    fs.writeFileSync(
      path.join(repo, "docs", "plans", "202612", "101-unreviewed-plan.md"),
      "- [x] **Acceptance Scenario confirmed:** hand-ticked\n",
    );
    writePlanReviewLog(
      repo,
      "202612",
      "101-unreviewed",
      reviewRows("202612", "101-unreviewed", [
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:02:00Z",
          q: 1,
          answer: "A",
          by: "worker",
          assumed: true,
        },
      ]),
    );

    // 2. Owner-reviewed plan in main checkout — must not be counted
    writePlanReviewLog(
      repo,
      "202612",
      "102-reviewed",
      reviewRows("202612", "102-reviewed", [
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:02:00Z",
          q: 1,
          answer: "A",
          by: "owner",
          assumed: false,
        },
      ]),
    );

    // 3. Legacy pre-#909 log without a PLAN_REVIEW decision file — must not be counted
    const legacyDir = path.join(repo, "docs", "plans", "202612", "logs", "103-legacy");
    fs.mkdirSync(legacyDir, { recursive: true });
    fs.writeFileSync(
      path.join(legacyDir, "status.jsonl"),
      JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-11-01T00:00:00Z",
      }) + "\n",
    );

    // 4. Unreviewed plan living only in the active git worktree — must be counted
    writePlanReviewLog(
      wt,
      "202612",
      "104-wt-unreviewed",
      reviewRows("202612", "104-wt-unreviewed", [
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:03:00Z",
          q: 1,
          answer: "A",
          by: "worker",
          assumed: true,
        },
      ]),
    );

    const pending = pendingPlanReviews(repo);
    expect(pending.map((p) => p.fid).sort()).toEqual(["101-unreviewed", "104-wt-unreviewed"]);
    for (const item of pending) {
      expect(item.command.startsWith(`"${bkit}" decisions apply --by=owner `), item.command).toBe(
        true,
      );
      expect(item.command).toContain("--answer=Q1=A");
    }
  });

  it("plans unreviewed prints the owner-answer command with the quoted absolute bkit path and --by=owner first", async () => {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit plans unrev-")));
    dirs.push(dir);
    const bkit = pinBkit(dir);
    writePlanReviewLog(
      dir,
      "202612",
      "201-pending",
      reviewRows("202612", "201-pending", [
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:02:00Z",
          q: 1,
          answer: "A",
          by: "worker",
          assumed: true,
        },
      ]),
    );

    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand(["plans", "unreviewed", "--json"], [plansCommand], {
      classicVerbs: new Set(),
      cwd: dir,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    });
    expect(code).toBe(0);
    const json = JSON.parse(out.join(""));
    expect(json.count).toBe(1);
    expect(json.plans).toHaveLength(1);
    expect(json.plans[0].fid).toBe("201-pending");
    const command = json.plans[0].command as string;
    expect(command.startsWith(`"${bkit}" decisions apply --by=owner `), command).toBe(true);

    const ran = spawnSync("/bin/sh", ["-c", command], {
      cwd: dir,
      encoding: "utf-8",
      env: { PATH: "/usr/bin:/bin" },
    });
    expect(ran.status, ran.stderr).toBe(0);
    expect(ran.stdout.trimEnd().split("\n")).toEqual([
      bkit,
      "decisions",
      "apply",
      "--by=owner",
      "--file=docs/plans/202612/logs/201-pending/build-decision-1-1.md",
      "--answer=Q1=A",
    ]);
  });

  it("pendingPlanReviews tolerates malformed status.jsonl lines without throwing", () => {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-malformed-")));
    dirs.push(dir);

    writePlanReviewLog(dir, "202612", "301-broken", [], "{not-valid-json\n");
    writePlanReviewLog(
      dir,
      "202612",
      "302-valid",
      reviewRows("202612", "302-valid", [
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:02:00Z",
          q: 1,
          answer: "A",
          by: "worker",
          assumed: true,
        },
      ]),
    );

    expect(() => pendingPlanReviews(dir)).not.toThrow();
    const pending = pendingPlanReviews(dir);
    expect(pending.some((p) => p.fid === "302-valid")).toBe(true);
  });

  it("pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths", () => {
    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-sec-")));
    dirs.push(base);
    const repo = path.join(base, "repo");
    const wt = path.join(base, 'wt-$(echo PWN)-"q"');
    fs.mkdirSync(repo, { recursive: true });
    const git = (args: string[], cwd = repo) => {
      const r = spawnSync("git", args, { cwd, encoding: "utf-8" });
      expect(r.status).toBe(0);
    };
    git(["init", "-q", "-b", "main"]);
    git(["config", "user.email", "test@example.com"]);
    git(["config", "user.name", "Test"]);
    fs.writeFileSync(path.join(repo, "README.md"), "# repo\n");
    git(["add", "README.md"]);
    git(["commit", "-q", "-m", "init"]);
    git(["worktree", "add", "-q", "-b", "feat/sec-wt", wt]);
    const bkit = pinBkit(repo);

    writePlanReviewLog(
      repo,
      "202612",
      "909-$(echo PWN)",
      reviewRows("202612", "909-$(echo PWN)", [
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:02:00Z",
          q: 1,
          answer: "A",
          by: "worker",
          assumed: true,
        },
      ]),
    );

    writePlanReviewLog(
      wt,
      "202612",
      "909-valid-wt",
      reviewRows("202612", "909-valid-wt", [
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:02:00Z",
          q: 1,
          answer: "A",
          by: "worker",
          assumed: true,
        },
      ]),
    );

    const pending = pendingPlanReviews(repo);
    expect(pending.map((p) => p.fid)).toEqual(["909-valid-wt"]);

    const parsed = spawnSync("sh", ["-c", `set -- ${pending[0]!.command}; printf '%s\\n' "$@"`], {
      encoding: "utf-8",
    });
    expect(parsed.status).toBe(0);
    const argv = parsed.stdout.trimEnd().split("\n");
    expect(argv.slice(0, 4)).toEqual([bkit, "decisions", "apply", "--by=owner"]);
    expect(argv[5]).toBe("--answer=Q1=A");
    expect(argv[4]).toContain('wt-$(echo PWN)-"q"');
    expect(argv[4]).not.toContain("wt-PWN-");
  });

  it("plans summary points the review line to plans unreviewed", () => {
    const decisionFile = 'docs/plans/202612/logs/909-x/a-$(echo PWN)-`echo BT`-"q".md';
    const summary = extractPlanSummary("## Narrative\n\nShort summary.\n", {
      decisionFile,
      reviewed: false,
    });

    const recordLine = summary.comment
      .split("\n")
      .find((line) => line.startsWith("**Record your review:**"));
    expect(recordLine).toBe(REVIEW_LINE);
    expect(summary.comment).not.toContain("decisions apply");
    expect(summary.comment).not.toContain(decisionFile);
  });

  const CI_CHANGE = "- `.github/workflows/ci.yml` — add unit shard";
  const HOOK_CHANGE = "- `.husky/pre-push` — enforce gate order";

  const sensitivePlan = (changes: string[], ticked = false) =>
    [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:**",
      ...changes,
      "",
      "### Human Confirmation",
      `- [${ticked ? "x" : " "}] **Breaking Changes confirmed**`,
      "",
    ].join("\n");

  const planRelOf = (fid: string) => `docs/plans/202612/${fid}-plan.md`;
  const logRelOf = (fid: string) => `docs/plans/202612/logs/${fid}`;
  const decisionRelOf = (fid: string, n: number, workflow = "build") =>
    `${logRelOf(fid)}/${workflow}-decision-${n}-1.md`;

  /** A `PLAN_REVIEW` pause number `n` of `fid` listing `changes`, owner-accepted or unanswered. */
  function addPause(
    root: string,
    fid: string,
    n: number,
    changes: string[],
    opts: { accepted?: boolean; counted?: boolean; workflow?: string; ask?: string } = {},
  ) {
    const workflow = opts.workflow ?? "build";
    const file = decisionRelOf(fid, n, workflow);
    const at = `2026-12-27T00:0${n}:00Z`;
    const decision = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRelOf(fid)}`,
      "Pause step: 4",
      "",
      `**Q1 — Plan review:** ${opts.ask ?? "The plan is ready to build. Accept it?"}`,
      ...(changes.length === 0 ? [] : ["**Sensitive-file changes:**", ...changes]),
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const logDir = path.join(root, logRelOf(fid));
    fs.mkdirSync(logDir, { recursive: true });
    fs.writeFileSync(path.join(root, file), decision);
    const rows: object[] =
      opts.counted === false ? [] : [{ type: "decision-counts", workflow, file, at }];
    if (n === 1) rows.unshift({ type: "workflow-started", workflow, at, plan: planRelOf(fid) });
    if (opts.accepted)
      rows.push({
        type: "decision-answer",
        workflow,
        file,
        q: 1,
        answer: "Accept — owner approved",
        by: "owner",
        questionHash: planReviewHash(decision),
        assumed: false,
        at,
      });
    fs.appendFileSync(
      path.join(logDir, "status.jsonl"),
      rows.map((row) => `${JSON.stringify(row)}\n`).join(""),
    );
  }

  function reviewRepo(prefix: string): string {
    const repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
    dirs.push(repo);
    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: repo }).status).toBe(0);
    pinBkit(repo);
    fs.mkdirSync(path.join(repo, "docs", "plans", "202612"), { recursive: true });
    return repo;
  }

  async function plansJson(repo: string, argv: string[]) {
    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand(["plans", ...argv, "--json"], [plansCommand], {
      classicVerbs: new Set(),
      cwd: repo,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    });
    expect(code, err.join("")).toBe(EXIT.OK);
    return JSON.parse(out.join("")) as {
      count: number;
      plans: { fid: string; decisionFile: string; worktree: string | null; command: string }[];
      reviewed: boolean;
    };
  }

  const unreviewed = (repo: string) => plansJson(repo, ["unreviewed"]);

  const summaryReviewed = async (repo: string, fid: string) =>
    (
      await plansJson(repo, [
        "summary",
        `--plan=${planRelOf(fid)}`,
        `--status=${logRelOf(fid)}/status.jsonl`,
      ])
    ).reviewed;

  it("plans unreviewed lists a plan whose newer sensitive-file changes the owner has not approved", async () => {
    const repo = reviewRepo("bkit-plans-newer-");
    const fid = "501-wider";
    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan([CI_CHANGE]));
    addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
    expect((await unreviewed(repo)).count).toBe(0);

    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan([CI_CHANGE, HOOK_CHANGE]));
    addPause(repo, fid, 2, [CI_CHANGE, HOOK_CHANGE]);
    const listed = await unreviewed(repo);
    expect(listed.count).toBe(1);
    expect(listed.plans[0]!.decisionFile).toBe(decisionRelOf(fid, 2));
    expect(listed.plans[0]!.command).toContain(`--file="${decisionRelOf(fid, 2)}"`);

    const printed = spawnSync("/bin/sh", ["-c", listed.plans[0]!.command], {
      cwd: repo,
      encoding: "utf-8",
    });
    expect(printed.status, printed.stderr).toBe(0);
    const err: string[] = [];
    const recorded = await runCommand(
      printed.stdout.trimEnd().split("\n").slice(1),
      [decisionsCommand],
      { classicVerbs: new Set(), cwd: repo, io: { stdout: () => {}, stderr: (t) => err.push(t) } },
    );
    expect(recorded, err.join("")).toBe(EXIT.OK);
    expect((await unreviewed(repo)).count).toBe(0);
  });

  it("plans unreviewed keeps a waiting plan on the list when its plan file is missing or unreadable", async () => {
    const repo = reviewRepo("bkit-plans-noplan-");
    // 501: no plan file at all. 502: a folder stands where the plan file should be.
    fs.mkdirSync(path.join(repo, planRelOf("502-unreadable")));
    for (const fid of ["501-missing", "502-unreadable"]) {
      addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
      addPause(repo, fid, 2, [CI_CHANGE, HOOK_CHANGE]);
    }
    const listed = await unreviewed(repo);
    expect(listed.count).toBe(2);
    expect(listed.plans.map((p) => p.decisionFile)).toEqual([
      decisionRelOf("501-missing", 2),
      decisionRelOf("502-unreadable", 2),
    ]);
  });

  it("plans unreviewed counts a confirmed box in the plan as plans summary does", async () => {
    const repo = reviewRepo("bkit-plans-box-");
    const fid = "501-box";
    const changes = [CI_CHANGE, HOOK_CHANGE];
    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan(changes));
    addPause(repo, fid, 1, [], { accepted: true });
    addPause(repo, fid, 2, changes);

    expect(await summaryReviewed(repo, fid)).toBe(false);
    expect((await unreviewed(repo)).count).toBe(1);

    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan(changes, true));
    expect(await summaryReviewed(repo, fid)).toBe(true);
    expect((await unreviewed(repo)).count).toBe(0);
  });

  it("an owner Accept in one checkout does not hide the wider plan that waits in another", async () => {
    const repo = reviewRepo("bkit-plans-two-");
    const wt = path.join(
      fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-two-wt-"))),
      "wt",
    );
    dirs.push(path.dirname(wt));
    const commit = spawnSync(
      "git",
      [
        ...["-c", "user.name=t", "-c", "user.email=t@example.invalid"],
        ...["-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init"],
      ],
      { cwd: repo },
    );
    expect(commit.status).toBe(0);
    const added = spawnSync("git", ["worktree", "add", "-q", "-b", "feat/501", wt], { cwd: repo });
    expect(added.status).toBe(0);
    const fid = "501-two";
    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan([CI_CHANGE]));
    addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
    fs.mkdirSync(path.join(wt, "docs", "plans", "202612"), { recursive: true });
    fs.writeFileSync(path.join(wt, planRelOf(fid)), sensitivePlan([CI_CHANGE, HOOK_CHANGE]));
    addPause(wt, fid, 1, [CI_CHANGE, HOOK_CHANGE]);

    const listed = await unreviewed(repo);
    expect(listed.count).toBe(1);
    expect(listed.plans[0]!.worktree).toBe(wt);
    expect(listed.plans[0]!.command).toContain(path.join(wt, decisionRelOf(fid, 1)));
  });

  it("plans unreviewed leaves out a pause that the owner accepted in another checkout with the same question", async () => {
    const repo = reviewRepo("bkit-plans-same-");
    const wt = path.join(
      fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-same-wt-"))),
      "wt",
    );
    dirs.push(path.dirname(wt));
    const commit = spawnSync(
      "git",
      [
        ...["-c", "user.name=t", "-c", "user.email=t@example.invalid"],
        ...["-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init"],
      ],
      { cwd: repo },
    );
    expect(commit.status).toBe(0);
    const added = spawnSync("git", ["worktree", "add", "-q", "-b", "feat/501", wt], { cwd: repo });
    expect(added.status).toBe(0);
    const fid = "501-same";
    const changes = [CI_CHANGE, HOOK_CHANGE];
    // Main checkout: the box is ticked and the owner accepted a question that lists one file.
    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan(changes, true));
    addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
    // Worktree: the same question waits beside the unticked plan.
    fs.mkdirSync(path.join(wt, "docs", "plans", "202612"), { recursive: true });
    fs.writeFileSync(path.join(wt, planRelOf(fid)), sensitivePlan(changes));
    addPause(wt, fid, 1, [CI_CHANGE]);

    expect((await unreviewed(repo)).count).toBe(0);

    // Same file name, another question text: it still waits for the owner.
    addPause(wt, fid, 1, changes);
    const listed = await unreviewed(repo);
    expect(listed.count).toBe(1);
    expect(listed.plans[0]!.worktree).toBe(wt);
    expect(listed.plans[0]!.command).toContain(path.join(wt, decisionRelOf(fid, 1)));
  });

  /** One linked worktree of `repo` for each name, in the order `git worktree list` prints them. */
  function linkedWorktrees(repo: string, prefix: string, names: string[]): string[] {
    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
    dirs.push(base);
    const git = (...args: string[]) => {
      const res = spawnSync("git", args, { cwd: repo, encoding: "utf-8" });
      expect(res.status, res.stderr).toBe(0);
    };
    git(
      ...["-c", "user.name=t", "-c", "user.email=t@example.invalid"],
      ...["-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init"],
    );
    return names.map((name) => {
      const wt = path.join(base, name);
      git("worktree", "add", "-q", "-b", `feat/${name}`, wt);
      fs.mkdirSync(path.join(wt, "docs", "plans", "202612"), { recursive: true });
      return wt;
    });
  }

  it("plans unreviewed lists a newer pause that waits in a worktree when the other checkout accepted only an older one", async () => {
    const repo = reviewRepo("bkit-plans-later-");
    const [wt] = linkedWorktrees(repo, "bkit-plans-later-wt-", ["wt"]) as [string];
    const fid = "501-later";
    for (const root of [repo, wt])
      fs.writeFileSync(path.join(root, planRelOf(fid)), sensitivePlan([CI_CHANGE]));
    addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
    addPause(wt, fid, 1, [CI_CHANGE]);
    addPause(wt, fid, 2, [CI_CHANGE]);

    const listed = await unreviewed(repo);
    expect(listed.count).toBe(1);
    expect(listed.plans[0]!.worktree).toBe(wt);
    expect(listed.plans[0]!.decisionFile).toBe(decisionRelOf(fid, 2));
    expect(listed.plans[0]!.command).toContain(path.join(wt, decisionRelOf(fid, 2)));
  });

  it("plans unreviewed leaves out an older pause when another checkout holds a newer one that the owner accepted", async () => {
    const repo = reviewRepo("bkit-plans-older-");
    const [wt] = linkedWorktrees(repo, "bkit-plans-older-wt-", ["wt"]) as [string];
    const fid = "501-older";
    const reworded = "- `.github/workflows/ci.yml` — add two unit shards";
    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan([reworded]));
    addPause(repo, fid, 1, [CI_CHANGE]);
    addPause(repo, fid, 2, [reworded], { accepted: true });
    fs.writeFileSync(path.join(wt, planRelOf(fid)), sensitivePlan([CI_CHANGE]));
    addPause(wt, fid, 1, [CI_CHANGE]);

    expect((await unreviewed(repo)).count).toBe(0);
  });

  type RuleRow = [
    age: "older" | "same" | "newer" | "tied",
    text: "same" | "other",
    held: "accepted" | "open" | "none",
    plan: "covered" | "uncovered" | "unreadable",
    accepter: "reviewed" | "unreviewed",
    expected: "listed" | "off",
  ];
  const RELEASE_CHANGE = "- `.github/workflows/release.yml` — tag the build";
  /** One feature of the shared setup, and what the list must show for the waiting checkout. */
  interface RuleCase {
    fid: string;
    name: string;
    expected: "listed" | "off";
    /** The number of the pause that waits. */
    n: number;
    /** The checkouts whose walk is compared. */
    from: string[];
  }

  const writeRulePlan = (root: string, fid: string, changes: string[], ticked = false) =>
    fs.writeFileSync(path.join(root, planRelOf(fid)), sensitivePlan(changes, ticked));

  /** Writes feature `fid` of `row` into both checkouts; `counted` is for the held copy. */
  function arrangeRuleRow(
    accepting: string,
    waiting: string,
    fid: string,
    row: RuleRow,
    counted: boolean,
  ) {
    const [age, text, held, plan, accepter] = row;
    const newest = {
      older: { n: 1, workflow: "build" },
      same: { n: 2, workflow: "build" },
      newer: { n: 3, workflow: "build" },
      tied: { n: 2, workflow: "plan" },
    }[age];
    const ask = { same: undefined, other: "The plan changed. Accept it?" }[text];
    addPause(accepting, fid, newest.n, [CI_CHANGE], {
      accepted: true,
      workflow: newest.workflow,
      ask,
    });
    // For `same` age, the held question is the accepted file itself.
    if (age !== "same" && held !== "none")
      addPause(accepting, fid, 2, [CI_CHANGE], { accepted: held === "accepted", counted });
    const reviewed = accepter === "reviewed";
    writeRulePlan(accepting, fid, reviewed ? [CI_CHANGE] : [CI_CHANGE, HOOK_CHANGE]);
    if (plan === "unreadable") fs.mkdirSync(path.join(waiting, planRelOf(fid)));
    else if (plan === "uncovered") writeRulePlan(waiting, fid, [CI_CHANGE, HOOK_CHANGE]);
    // A plan that grew past its approved question leaves the `Accept` there covering no listed
    // file, so beside an unreviewed plan the covered waiting plan is one with its box ticked.
    else writeRulePlan(waiting, fid, [CI_CHANGE], !reviewed);
    addPause(waiting, fid, 2, [CI_CHANGE]);
  }

  /** One feature for each row, plus a second one where the walk order changes the held copy. */
  function arrangeRuleTable(accepting: string, waiting: string, rows: RuleRow[]) {
    const cases: (RuleCase & { row: RuleRow })[] = [];
    const add = (row: RuleRow, suffix: string, counted: boolean, from: string[]) => {
      const [age, text, held, plan, accepter, expected] = row;
      const fid = `${600 + cases.length}-rule`;
      const name = `${age} · ${text} text · held ${held} · plan ${plan} · accepter ${accepter}`;
      arrangeRuleRow(accepting, waiting, fid, row, counted);
      cases.push({ fid, name: `${name}${suffix}`, expected, n: 2, from, row });
    };
    for (const row of rows) {
      const [age, , held, , accepter] = row;
      // An older accepted pause leaves an open copy as the newest one there, which the list shows
      // for that checkout itself and which would stand for the waiting one. Walked from there, the
      // copy is left uncounted, so that only the waiting checkout can be listed.
      const ownEntry = age === "older" && held === "open" && accepter === "unreviewed";
      add(row, "", !ownEntry, [accepting, waiting]);
      if (ownEntry) add(row, " · held copy counted", true, [waiting]);
    }
    return cases;
  }

  /** The named rows, each its own feature in the same checkouts. */
  function arrangeNamedRows(accepting: string, waiting: string, third: string): RuleCase[] {
    const both = [accepting, waiting];
    const grown = [CI_CHANGE, RELEASE_CHANGE, HOOK_CHANGE];
    const widened = [CI_CHANGE, HOOK_CHANGE];
    const released = [CI_CHANGE, RELEASE_CHANGE];

    // Case A: 1-1 accepted and an open 2-1 with the same list, and a copy of 2-1 waits elsewhere.
    const caseA = "901-case-a";
    writeRulePlan(accepting, caseA, [CI_CHANGE]);
    addPause(accepting, caseA, 1, [CI_CHANGE], { accepted: true });
    addPause(accepting, caseA, 2, [CI_CHANGE]);
    writeRulePlan(waiting, caseA, [CI_CHANGE]);
    addPause(waiting, caseA, 2, [CI_CHANGE]);

    // Case B: 1-1 and a later 2-1 accepted, then the plan grew, and a copy of 1-1 waits elsewhere.
    const caseB = "902-case-b";
    writeRulePlan(accepting, caseB, grown);
    addPause(accepting, caseB, 1, [CI_CHANGE], { accepted: true });
    addPause(accepting, caseB, 2, released, { accepted: true });
    writeRulePlan(waiting, caseB, [CI_CHANGE]);
    addPause(waiting, caseB, 1, [CI_CHANGE]);

    // Two other checkouts: one accepted only an older pause, the third one a newer one.
    const two = "903-two-others";
    writeRulePlan(accepting, two, [CI_CHANGE]);
    addPause(accepting, two, 1, [CI_CHANGE], { accepted: true });
    writeRulePlan(waiting, two, widened);
    addPause(waiting, two, 2, widened);
    writeRulePlan(third, two, released);
    addPause(third, two, 3, released, { accepted: true });

    // The age is that of the newest accepted pause, not of an earlier one.
    const newest = "904-newest";
    writeRulePlan(accepting, newest, released);
    addPause(accepting, newest, 1, [CI_CHANGE], { accepted: true });
    addPause(accepting, newest, 3, released, { accepted: true });
    writeRulePlan(waiting, newest, widened);
    addPause(waiting, newest, 2, widened);

    // The `Accept` covers nothing once the plan there grew past the question it answered.
    const outgrown = "905-outgrown";
    writeRulePlan(accepting, outgrown, widened);
    addPause(accepting, outgrown, 2, [CI_CHANGE], {
      accepted: true,
      ask: "The plan changed. Accept it?",
    });
    writeRulePlan(waiting, outgrown, [CI_CHANGE]);
    addPause(waiting, outgrown, 2, [CI_CHANGE]);

    return [
      { fid: caseA, name: "case A", expected: "off", n: 2, from: both },
      { fid: caseB, name: "case B", expected: "off", n: 1, from: both },
      {
        fid: two,
        name: "two other checkouts, one takes it off",
        expected: "off",
        n: 2,
        from: [...both, third],
      },
      {
        fid: newest,
        name: "newest of two accepted pauses is newer",
        expected: "off",
        n: 2,
        from: both,
      },
      {
        fid: outgrown,
        name: "same age, other text, accepting plan grew past its question",
        expected: "listed",
        n: 2,
        from: both,
      },
    ];
  }

  /** The list walked from `first`, by feature. */
  const walkFrom = (first: string) => ({
    first,
    entries: new Map(pendingPlanReviews(first).map((p) => [p.fid, p])),
  });

  /** The mismatch, if any, of what `walk` shows for the feature of `c` in the checkout `waits`. */
  function wrongRow(c: RuleCase, walk: ReturnType<typeof walkFrom>, waits: string): string[] {
    const entry = walk.entries.get(c.fid);
    let actual = "off";
    if (entry !== undefined) {
      const checkout = entry.worktree ?? walk.first;
      if (checkout !== waits) actual = `the entry of ${path.basename(checkout)}`;
      else if (entry.decisionFile !== decisionRelOf(c.fid, c.n)) actual = entry.decisionFile;
      else actual = "listed";
    }
    if (actual === c.expected) return [];
    const from = path.basename(walk.first);
    return [`${c.name} · walked from ${from}: expected ${c.expected}, got ${actual}`];
  }

  /** The mismatch, if any, of whether `plans summary` counts the accepting plan as reviewed. */
  async function wrongSetup(accepting: string, fid: string, row: RuleRow, checked: Set<string>) {
    const [age, text, held, , accepter] = row;
    const setup = [age, text, held, accepter].join(" · ");
    if (checked.has(setup)) return [];
    checked.add(setup);
    const reviewed = await summaryReviewed(accepting, fid);
    if (reviewed === (accepter === "reviewed")) return [];
    return [`setup ${setup}: plans summary says reviewed ${reviewed}`];
  }

  it("an owner Accept in another checkout takes a waiting pause off the list by the same question, then by age", async () => {
    // One checkout waits on `build-decision-2-1.md`, whose question lists the CI file. The other,
    // the accepting checkout, holds an owner `Accept`. Columns:
    // - age of the newest pause accepted there: older (1-1), same (2-1), newer (3-1), or tied
    //   (`plan-decision-2-1.md`: the same age under another file name)
    // - its question text against the waiting one: same or other
    // - whether that checkout holds the waiting question itself (same name, same text)
    // - the waiting plan: its protected files covered or not covered by that `Accept`, or unreadable.
    //   Beside an unreviewed plan, covered means a ticked box (see `arrangeRuleRow`)
    // - whether the accepting checkout counts its own plan as reviewed
    // - what the list must show for the waiting checkout
    // Combinations that cannot exist:
    // - older, held accepted: the newest accepted pause would be at least as new as the waiting one
    // - same, same text, held open or none: the accepted file is the waiting question itself
    // - same, other text, held open or accepted: one file per name, and it holds the other text
    // - tied, held accepted: 2-1 is then accepted there, which the `same` rows hold
    // prettier-ignore
    const rows: RuleRow[] = [
      ["older", "same", "open", "covered", "reviewed", "off"],
      ["older", "same", "open", "covered", "unreviewed", "listed"],
      ["older", "same", "open", "uncovered", "reviewed", "off"],
      ["older", "same", "open", "uncovered", "unreviewed", "listed"],
      ["older", "same", "open", "unreadable", "reviewed", "off"],
      ["older", "same", "open", "unreadable", "unreviewed", "listed"],
      ["older", "same", "none", "covered", "reviewed", "listed"],
      ["older", "same", "none", "covered", "unreviewed", "listed"],
      ["older", "same", "none", "uncovered", "reviewed", "listed"],
      ["older", "same", "none", "uncovered", "unreviewed", "listed"],
      ["older", "same", "none", "unreadable", "reviewed", "listed"],
      ["older", "same", "none", "unreadable", "unreviewed", "listed"],
      ["older", "other", "open", "covered", "reviewed", "off"],
      ["older", "other", "open", "covered", "unreviewed", "listed"],
      ["older", "other", "open", "uncovered", "reviewed", "off"],
      ["older", "other", "open", "uncovered", "unreviewed", "listed"],
      ["older", "other", "open", "unreadable", "reviewed", "off"],
      ["older", "other", "open", "unreadable", "unreviewed", "listed"],
      ["older", "other", "none", "covered", "reviewed", "listed"],
      ["older", "other", "none", "covered", "unreviewed", "listed"],
      ["older", "other", "none", "uncovered", "reviewed", "listed"],
      ["older", "other", "none", "uncovered", "unreviewed", "listed"],
      ["older", "other", "none", "unreadable", "reviewed", "listed"],
      ["older", "other", "none", "unreadable", "unreviewed", "listed"],

      ["same", "same", "accepted", "covered", "reviewed", "off"],
      ["same", "same", "accepted", "covered", "unreviewed", "off"],
      ["same", "same", "accepted", "uncovered", "reviewed", "off"],
      ["same", "same", "accepted", "uncovered", "unreviewed", "off"],
      ["same", "same", "accepted", "unreadable", "reviewed", "off"],
      ["same", "same", "accepted", "unreadable", "unreviewed", "off"],
      ["same", "other", "none", "covered", "reviewed", "off"],
      ["same", "other", "none", "covered", "unreviewed", "off"],
      ["same", "other", "none", "uncovered", "reviewed", "listed"],
      ["same", "other", "none", "uncovered", "unreviewed", "listed"],
      ["same", "other", "none", "unreadable", "reviewed", "listed"],
      ["same", "other", "none", "unreadable", "unreviewed", "listed"],

      ["newer", "same", "accepted", "covered", "reviewed", "off"],
      ["newer", "same", "accepted", "covered", "unreviewed", "off"],
      ["newer", "same", "accepted", "uncovered", "reviewed", "off"],
      ["newer", "same", "accepted", "uncovered", "unreviewed", "off"],
      ["newer", "same", "accepted", "unreadable", "reviewed", "off"],
      ["newer", "same", "accepted", "unreadable", "unreviewed", "off"],
      ["newer", "same", "open", "covered", "reviewed", "off"],
      ["newer", "same", "open", "covered", "unreviewed", "listed"],
      ["newer", "same", "open", "uncovered", "reviewed", "off"],
      ["newer", "same", "open", "uncovered", "unreviewed", "listed"],
      ["newer", "same", "open", "unreadable", "reviewed", "off"],
      ["newer", "same", "open", "unreadable", "unreviewed", "listed"],
      ["newer", "same", "none", "covered", "reviewed", "off"],
      ["newer", "same", "none", "covered", "unreviewed", "listed"],
      ["newer", "same", "none", "uncovered", "reviewed", "off"],
      ["newer", "same", "none", "uncovered", "unreviewed", "listed"],
      ["newer", "same", "none", "unreadable", "reviewed", "off"],
      ["newer", "same", "none", "unreadable", "unreviewed", "listed"],
      ["newer", "other", "accepted", "covered", "reviewed", "off"],
      ["newer", "other", "accepted", "covered", "unreviewed", "off"],
      ["newer", "other", "accepted", "uncovered", "reviewed", "off"],
      ["newer", "other", "accepted", "uncovered", "unreviewed", "off"],
      ["newer", "other", "accepted", "unreadable", "reviewed", "off"],
      ["newer", "other", "accepted", "unreadable", "unreviewed", "off"],
      ["newer", "other", "open", "covered", "reviewed", "off"],
      ["newer", "other", "open", "covered", "unreviewed", "listed"],
      ["newer", "other", "open", "uncovered", "reviewed", "off"],
      ["newer", "other", "open", "uncovered", "unreviewed", "listed"],
      ["newer", "other", "open", "unreadable", "reviewed", "off"],
      ["newer", "other", "open", "unreadable", "unreviewed", "listed"],
      ["newer", "other", "none", "covered", "reviewed", "off"],
      ["newer", "other", "none", "covered", "unreviewed", "listed"],
      ["newer", "other", "none", "uncovered", "reviewed", "off"],
      ["newer", "other", "none", "uncovered", "unreviewed", "listed"],
      ["newer", "other", "none", "unreadable", "reviewed", "off"],
      ["newer", "other", "none", "unreadable", "unreviewed", "listed"],

      ["tied", "same", "open", "covered", "reviewed", "off"],
      ["tied", "same", "open", "covered", "unreviewed", "off"],
      ["tied", "same", "open", "uncovered", "reviewed", "off"],
      ["tied", "same", "open", "uncovered", "unreviewed", "listed"],
      ["tied", "same", "open", "unreadable", "reviewed", "off"],
      ["tied", "same", "open", "unreadable", "unreviewed", "listed"],
      ["tied", "same", "none", "covered", "reviewed", "off"],
      ["tied", "same", "none", "covered", "unreviewed", "off"],
      ["tied", "same", "none", "uncovered", "reviewed", "listed"],
      ["tied", "same", "none", "uncovered", "unreviewed", "listed"],
      ["tied", "same", "none", "unreadable", "reviewed", "listed"],
      ["tied", "same", "none", "unreadable", "unreviewed", "listed"],
      ["tied", "other", "open", "covered", "reviewed", "off"],
      ["tied", "other", "open", "covered", "unreviewed", "off"],
      ["tied", "other", "open", "uncovered", "reviewed", "off"],
      ["tied", "other", "open", "uncovered", "unreviewed", "listed"],
      ["tied", "other", "open", "unreadable", "reviewed", "off"],
      ["tied", "other", "open", "unreadable", "unreviewed", "listed"],
      ["tied", "other", "none", "covered", "reviewed", "off"],
      ["tied", "other", "none", "covered", "unreviewed", "off"],
      ["tied", "other", "none", "uncovered", "reviewed", "listed"],
      ["tied", "other", "none", "uncovered", "unreviewed", "listed"],
      ["tied", "other", "none", "unreadable", "reviewed", "listed"],
      ["tied", "other", "none", "unreadable", "unreviewed", "listed"],
    ];

    const repo = reviewRepo("bkit-plans-rule-");
    const [wt, third] = linkedWorktrees(repo, "bkit-plans-rule-wt-", ["wt", "wt2"]) as [
      string,
      string,
    ];
    // The main checkout accepts and `wt` waits. Every row is its own feature in one setup, and
    // the list is walked once from each checkout.
    const table = arrangeRuleTable(repo, wt, rows);
    const cases = [...table, ...arrangeNamedRows(repo, wt, third)];
    const mismatches: string[] = [];
    const checked = new Set<string>();
    for (const { fid, row } of table)
      mismatches.push(...(await wrongSetup(repo, fid, row, checked)));
    for (const walk of [repo, wt, third].map(walkFrom))
      for (const c of cases.filter((each) => each.from.includes(walk.first)))
        mismatches.push(...wrongRow(c, walk, wt));

    expect(mismatches).toEqual([]);
  });

  it("plans unreviewed escapes shell characters in the bkit path", async () => {
    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-esc-")));
    dirs.push(base);
    const repo = path.join(base, 'a$(echo PWN)"q"');
    const wt = path.join(base, "wt");
    fs.mkdirSync(repo);
    const git = (...args: string[]) =>
      spawnSync(
        "git",
        [
          ...["-c", "user.name=t", "-c", "user.email=t@example.invalid"],
          ...["-c", "commit.gpgsign=false", ...args],
        ],
        { cwd: repo, encoding: "utf-8" },
      );
    expect(git("init", "-q", "-b", "dev").status).toBe(0);
    expect(git("commit", "-q", "--allow-empty", "-m", "init").status).toBe(0);
    expect(git("worktree", "add", "-q", "-b", "feat/501", wt).status).toBe(0);
    const bkit = pinBkit(repo);
    writePlanReviewLog(repo, "202612", "501-esc", reviewRows("202612", "501-esc"));

    for (const from of [repo, wt]) {
      const listed = await unreviewed(from);
      expect(listed.count, from).toBe(1);
      const ran = spawnSync("/bin/sh", ["-c", listed.plans[0]!.command], {
        cwd: from,
        encoding: "utf-8",
        env: { PATH: "/usr/bin:/bin" },
      });
      expect(ran.status, ran.stderr).toBe(0);
      expect(ran.stdout.split("\n").slice(0, 4), from).toEqual([
        bkit,
        "decisions",
        "apply",
        "--by=owner",
      ]);
    }
  });

  it("extractPlanSummary ignores headings and check-this-first tags inside fenced code blocks, HTML comments, and inline code spans, and skips nested subheadings", () => {
    const plan = [
      "# Feature Plan",
      "",
      "```markdown",
      "## Narrative",
      "Fake fenced narrative.",
      "- Fake fenced item [check this first]",
      "```",
      "",
      "~~~",
      "- Fake tilde fenced item [check this first]",
      "~~~",
      "",
      "<!--",
      "## Success Criteria",
      "Fake commented criteria.",
      "- Fake commented item [check this first]",
      "-->",
      "",
      "## Narrative",
      "### Implementation Details",
      "Real narrative summary.",
      "",
      "## Success Criteria",
      "Real success criterion.",
      "",
      "## Open Questions & Assumptions",
      "- Authors tag items with `[check this first]` in markdown.",
      "- First real assumption [check this first]",
      "- Second real assumption [check this first]",
    ].join("\n");

    const summary = extractPlanSummary(plan);

    expect(summary.comment).toContain("- **What it does:** Real narrative summary.");
    expect(summary.comment).not.toContain("Fake fenced narrative.");
    expect(summary.comment).not.toContain("### Implementation Details");
    expect(summary.comment).toContain("- **Done means:** Real success criterion.");
    expect(summary.comment).not.toContain("Fake commented criteria.");
    expect(summary.checkFirst).toEqual(["First real assumption", "Second real assumption"]);
  });

  it("bkit plans summary accepts an absolute in-repo --decision-file path and keeps paths out of the comment", async () => {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-abs-")));
    dirs.push(dir);
    const planRel = "docs/plans/202612/909-abs-plan.md";
    const planAbs = path.join(dir, planRel);
    fs.mkdirSync(path.dirname(planAbs), { recursive: true });
    fs.writeFileSync(planAbs, "## Narrative\n\nNormalize absolute decision file paths.\n");

    const relDecision = "docs/plans/202612/logs/909-abs/build-decision-1-1.md";
    const absDecision = path.join(dir, relDecision);
    writePlanReviewLog(dir, "202612", "909-abs", reviewRows("202612", "909-abs"));
    const statusRel = "docs/plans/202612/logs/909-abs/status.jsonl";

    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand(
      [
        "plans",
        "summary",
        `--plan=${planRel}`,
        `--status=${statusRel}`,
        `--decision-file=${absDecision}`,
        "--json",
      ],
      [plansCommand],
      {
        classicVerbs: new Set(),
        cwd: dir,
        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
      },
    );
    expect(code).toBe(0);
    const json = JSON.parse(out.join("")) as { comment: string; reviewed: boolean };
    expect(json.reviewed).toBe(false);
    expect(json.comment).toContain(REVIEW_LINE);
    expect(json.comment).not.toContain(relDecision);
    expect(json.comment).not.toContain(dir);
  });

  it("plans summary accepts external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths", async () => {
    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-norm-")));
    dirs.push(base);
    const repo = path.join(base, "repo");
    const wt = path.join(base, "ext-wt");
    const symRepo = path.join(base, "sym-repo");
    fs.mkdirSync(repo, { recursive: true });
    const git = (args: string[], cwd = repo) => {
      const r = spawnSync("git", args, { cwd, encoding: "utf-8" });
      expect(r.status).toBe(0);
    };
    git(["init", "-q", "-b", "main"]);
    git(["config", "user.email", "test@example.com"]);
    git(["config", "user.name", "Test"]);
    fs.writeFileSync(path.join(repo, "README.md"), "# repo\n");
    git(["add", "README.md"]);
    git(["commit", "-q", "-m", "init"]);
    git(["worktree", "add", "-q", "-b", "feat/ext-sum", wt]);
    fs.symlinkSync(repo, symRepo);

    const planRel = "docs/plans/202612/909-norm-plan.md";
    const planAbs = path.join(repo, planRel);
    fs.mkdirSync(path.dirname(planAbs), { recursive: true });
    fs.writeFileSync(planAbs, "## Narrative\n\nNormalize decision file paths.\n");

    const runSummary = async (cwd: string, args: string[]) => {
      const out: string[] = [];
      const err: string[] = [];
      const code = await runCommand(["plans", "summary", ...args, "--json"], [plansCommand], {
        classicVerbs: new Set(),
        cwd,
        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
      });
      expect(code, err.join("")).toBe(0);
      return JSON.parse(out.join("")) as { comment: string; reviewed: boolean };
    };

    // 1. External git worktree absolute --decision-file
    const wtRelDecision = "docs/plans/202612/logs/909-ext/build-decision-1-1.md";
    const wtAbsDecision = path.join(wt, wtRelDecision);
    writePlanReviewLog(wt, "202612", "909-ext", reviewRows("202612", "909-ext"));
    const extRes = await runSummary(repo, [
      `--plan=${planRel}`,
      `--status=${path.join(wt, "docs/plans/202612/logs/909-ext/status.jsonl")}`,
      `--decision-file=${wtAbsDecision}`,
    ]);
    expect(extRes.comment).toContain(REVIEW_LINE);
    expect(extRes.comment).not.toContain(wt);
    expect(extRes.comment).not.toContain(base);

    // 2. Symlinked checkout with an uncreated logDir
    const uncreatedRel = "docs/plans/202612/logs/909-uncreated/build-decision-1-1.md";
    const uncreatedSymAbs = path.join(symRepo, uncreatedRel);
    const symRes = await runSummary(repo, [
      `--plan=${planRel}`,
      "--status=docs/plans/202612/logs/909-uncreated/status.jsonl",
      `--decision-file=${uncreatedSymAbs}`,
    ]);
    expect(symRes.comment).toContain(REVIEW_LINE);
    expect(symRes.comment).not.toContain(symRepo);
    expect(symRes.comment).not.toContain(base);

    // 3. Subdirectory-relative (..) --decision-file
    const subRelDecision = "docs/plans/202612/logs/909-sub/build-decision-1-1.md";
    writePlanReviewLog(repo, "202612", "909-sub", reviewRows("202612", "909-sub"));
    const subDir = path.join(repo, "sub");
    fs.mkdirSync(subDir, { recursive: true });
    const subRes = await runSummary(subDir, [
      `--plan=../${planRel}`,
      "--status=../docs/plans/202612/logs/909-sub/status.jsonl",
      `--decision-file=../${subRelDecision}`,
    ]);
    expect(subRes.comment).toContain(REVIEW_LINE);
    expect(subRes.comment).not.toContain(subRelDecision);
  });

  it("pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout", () => {
    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-newer-")));
    dirs.push(base);
    const repo = path.join(base, "repo");
    const wt = path.join(base, "wt-newer");
    fs.mkdirSync(repo, { recursive: true });
    const git = (args: string[], cwd = repo) => {
      const r = spawnSync("git", args, { cwd, encoding: "utf-8" });
      expect(r.status).toBe(0);
    };
    git(["init", "-q", "-b", "main"]);
    git(["config", "user.email", "test@example.com"]);
    git(["config", "user.name", "Test"]);
    fs.writeFileSync(path.join(repo, "README.md"), "# repo\n");
    git(["add", "README.md"]);
    git(["commit", "-q", "-m", "init"]);
    git(["worktree", "add", "-q", "-b", "feat/909-newer", wt]);

    // Older unreviewed pause in main checkout (build-decision-1-1.md)
    writePlanReviewLog(
      repo,
      "202612",
      "909-shared",
      reviewRows("202612", "909-shared", [
        {
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-15T00:02:00Z",
          q: 1,
          answer: "A",
          by: "worker",
          assumed: true,
        },
      ]),
    );

    // Newer unreviewed pause in active worktree (build-decision-2-1.md)
    const wtLogDir = path.join(wt, "docs", "plans", "202612", "logs", "909-shared");
    fs.mkdirSync(wtLogDir, { recursive: true });
    const newerRel = "docs/plans/202612/logs/909-shared/build-decision-2-1.md";
    fs.writeFileSync(path.join(wtLogDir, "build-decision-2-1.md"), PLAN_REVIEW_DECISION);
    const newerRows = [
      {
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-16T00:00:00Z",
        decisionLayout: "rows",
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-12-16T00:01:00Z",
        file: newerRel,
        provenance: 1,
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-16T00:02:00Z",
        file: newerRel,
        q: 1,
        answer: "A",
        by: "worker",
        assumed: true,
      },
    ];
    fs.writeFileSync(
      path.join(wtLogDir, "status.jsonl"),
      newerRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
    );

    const pending = pendingPlanReviews(repo);
    expect(pending).toHaveLength(1);
    expect(pending[0]).toMatchObject({
      month: "202612",
      fid: "909-shared",
      decisionFile: newerRel,
      worktree: wt,
    });
    expect(pending[0]!.command).toContain(path.join(wt, newerRel));
  });

  it("bkit plans summary rejects out-of-repo or traversal --decision-file paths and accepts uncreated-parent symlinked paths", async () => {
    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-oob-")));
    dirs.push(base);
    const repo = path.join(base, "repo");
    const outside = path.join(base, "outside");
    const symRepo = path.join(base, "sym-repo");
    fs.mkdirSync(repo, { recursive: true });
    fs.mkdirSync(outside, { recursive: true });

    const git = (args: string[], cwd = repo) => {
      const r = spawnSync("git", args, { cwd, encoding: "utf-8" });
      expect(r.status).toBe(0);
    };
    git(["init", "-q", "-b", "main"]);
    git(["config", "user.email", "test@example.com"]);
    git(["config", "user.name", "Test"]);
    fs.writeFileSync(path.join(repo, "README.md"), "# repo\n");
    git(["add", "README.md"]);
    git(["commit", "-q", "-m", "init"]);
    fs.symlinkSync(repo, symRepo);

    const planRel = "docs/plans/202612/909-oob-plan.md";
    const planAbs = path.join(repo, planRel);
    fs.mkdirSync(path.dirname(planAbs), { recursive: true });
    fs.writeFileSync(planAbs, "## Narrative\n\nReject out-of-repo decision file paths.\n");
    const statusRel = "docs/plans/202612/logs/909-oob/status.jsonl";

    const runSummary = async (cwd: string, args: string[]) => {
      const out: string[] = [];
      const err: string[] = [];
      const code = await runCommand(["plans", "summary", ...args, "--json"], [plansCommand], {
        classicVerbs: new Set(),
        cwd,
        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
      });
      return {
        code,
        stdout: out.join(""),
        stderr: err.join(""),
      };
    };

    // 1. Absolute out-of-repo --decision-file must be rejected with EXIT.USAGE.
    const outsideAbs = path.join(outside, "build-decision-1-1.md");
    const absRes = await runSummary(repo, [
      `--plan=${planRel}`,
      `--status=${statusRel}`,
      `--decision-file=${outsideAbs}`,
    ]);
    expect(absRes.code).toBe(EXIT.USAGE);
    expect(absRes.stdout).not.toContain(outsideAbs);

    // 2. Relative ../ traversal escaping repoRoot must be rejected with EXIT.USAGE.
    const traversalRel = "../outside/build-decision-1-1.md";
    const travRes = await runSummary(repo, [
      `--plan=${planRel}`,
      `--status=${statusRel}`,
      `--decision-file=${traversalRel}`,
    ]);
    expect(travRes.code).toBe(EXIT.USAGE);
    expect(travRes.stdout).not.toContain(traversalRel);

    // 3. Uncreated-parent symlinked path inside repoRoot is accepted.
    const uncreatedRel = "docs/plans/202612/logs/909-uncreated-parent/nested/build-decision-1-1.md";
    const uncreatedSymAbs = path.join(symRepo, uncreatedRel);
    const symRes = await runSummary(repo, [
      `--plan=${planRel}`,
      `--status=${statusRel}`,
      `--decision-file=${uncreatedSymAbs}`,
    ]);
    expect(symRes.code, symRes.stderr).toBe(EXIT.OK);
    const parsed = JSON.parse(symRes.stdout) as { comment: string };
    expect(parsed.comment).toContain(REVIEW_LINE);
    expect(parsed.comment).not.toContain(symRepo);
    expect(parsed.comment).not.toContain(base);
  });

  it("plans summary extracts non-empty Sensitive-file changes and confirmed state", async () => {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-sensitive-")));
    dirs.push(dir);
    const statusRel = "docs/plans/202612/logs/1155-demo/status.jsonl";
    fs.mkdirSync(path.join(dir, path.dirname(statusRel)), { recursive: true });
    fs.writeFileSync(
      path.join(dir, statusRel),
      JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-27T00:00:00Z" }) +
        "\n",
    );

    const runSummary = async (name: string, planText: string) => {
      const planRel = `docs/plans/202612/${name}-plan.md`;
      fs.mkdirSync(path.join(dir, path.dirname(planRel)), { recursive: true });
      fs.writeFileSync(path.join(dir, planRel), planText);
      const out: string[] = [];
      const err: string[] = [];
      const code = await runCommand(
        ["plans", "summary", `--plan=${planRel}`, `--status=${statusRel}`, "--json"],
        [plansCommand],
        {
          classicVerbs: new Set(),
          cwd: dir,
          io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
        },
      );
      expect(code, err.join("")).toBe(EXIT.OK);
      return JSON.parse(out.join("")) as {
        comment: string;
        sensitiveChanges?: string | null;
        sensitiveConfirmed?: boolean;
      };
    };

    // 1. Single-line non-None Sensitive-file changes with unticked Breaking Changes confirmed
    const singleUnticked = await runSummary(
      "single-unticked",
      [
        "# Feature Plan",
        "",
        "### Narrative",
        "Update CI workflow caching.",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    expect(singleUnticked.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(singleUnticked.sensitiveChanges).toContain("add cache step");
    expect(singleUnticked.sensitiveConfirmed).toBe(false);

    // 2. Multi-line non-None Sensitive-file changes with ticked Breaking Changes confirmed
    const multiTicked = await runSummary(
      "multi-ticked",
      [
        "# Feature Plan",
        "",
        "### Narrative",
        "Update CI and pre-push hooks.",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:**",
        "- `.github/workflows/ci.yml` — add unit shard",
        "- `.husky/pre-push` — enforce gate order",
        "",
        "### Human Confirmation",
        "- [x] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    expect(multiTicked.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(multiTicked.sensitiveChanges).toContain(".husky/pre-push");
    expect(multiTicked.sensitiveConfirmed).toBe(true);

    // 3. Explicit None is treated as empty
    const explicitNone = await runSummary(
      "explicit-none",
      [
        "# Feature Plan",
        "",
        "### Narrative",
        "No sensitive files.",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:** None.",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    expect(explicitNone.sensitiveChanges).toBeFalsy();
    expect(explicitNone.sensitiveConfirmed).toBe(false);

    // 4. Absent section is treated as empty and unconfirmed
    const absent = await runSummary(
      "absent",
      ["# Feature Plan", "", "### Narrative", "Converted plan without review sections.", ""].join(
        "\n",
      ),
    );
    expect(absent.sensitiveChanges).toBeFalsy();
    expect(absent.sensitiveConfirmed).toBe(false);
  });

  it("plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels", () => {
    const headingAndBoldVariant = extractPlanSummary(
      [
        "# Feature Plan",
        "",
        "## Breaking Changes",
        "**sensitive-file changes**: `.github/workflows/ci.yml` — add cache step",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    expect(headingAndBoldVariant.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(headingAndBoldVariant.sensitiveChanges).toContain("add cache step");
    expect(headingAndBoldVariant.sensitiveConfirmed).toBe(false);

    const introPlusBullets = extractPlanSummary(
      [
        "# Feature Plan",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:** The following CI files change:",
        "- `.github/workflows/ci.yml` — add cache step",
        "- `.husky/pre-push` — enforce gate order",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    expect(introPlusBullets.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(introPlusBullets.sensitiveChanges).toContain(".husky/pre-push");
    expect(introPlusBullets.sensitiveChanges).not.toContain("Breaking Changes confirmed");

    const looseList = extractPlanSummary(
      [
        "# Feature Plan",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:**",
        "- `.github/workflows/ci.yml` — add unit shard",
        "",
        "- `.husky/pre-push` — enforce gate order",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    expect(looseList.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(looseList.sensitiveChanges).toContain(".husky/pre-push");
    expect(looseList.sensitiveChanges).not.toContain("Breaking Changes confirmed");

    const subsectionBeforeConfirmation = extractPlanSummary(
      [
        "# Feature Plan",
        "",
        "## Breaking Changes & Naming Review",
        "",
        "### CI and Hooks",
        "**Sensitive-file changes:**",
        "- `.github/workflows/ci.yml` — add unit shard",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    expect(subsectionBeforeConfirmation.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(subsectionBeforeConfirmation.sensitiveChanges).not.toContain(
      "Breaking Changes confirmed",
    );

    const ignoresCommentAndFence = extractPlanSummary(
      [
        "# Feature Plan",
        "",
        "## Breaking Changes & Naming Review",
        "<!-- **Sensitive-file changes:** fake.yml -->",
        "```markdown",
        "**Sensitive-file changes:** fenced.yml",
        "```",
        "**Sensitive-file changes**: `.github/workflows/ci.yml` — real change",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    expect(ignoresCommentAndFence.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(ignoresCommentAndFence.sensitiveChanges).not.toContain("fake.yml");
    expect(ignoresCommentAndFence.sensitiveChanges).not.toContain("fenced.yml");
  });

  it("plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes", async () => {
    const planText = [
      "# Feature Plan",
      "",
      "### Narrative",
      "Update CI workflow and pre-push hook.",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:**",
      "- `.github/workflows/ci.yml` — add unit shard",
      "- `.husky/pre-push` — enforce gate order",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");

    const runCase = async (name: string, decisionBody: string) => {
      const dir = fs.realpathSync(
        fs.mkdtempSync(path.join(os.tmpdir(), `bkit-plans-reviewed-${name}-`)),
      );
      dirs.push(dir);
      const planRel = "docs/plans/202612/1155-demo-plan.md";
      const logDirRel = "docs/plans/202612/logs/1155-demo";
      const statusRel = `${logDirRel}/status.jsonl`;
      const decRel = `${logDirRel}/build-decision-1-1.md`;
      fs.mkdirSync(path.join(dir, logDirRel), { recursive: true });
      fs.writeFileSync(path.join(dir, planRel), planText);
      const decision = [
        "Question: PLAN_REVIEW",
        "From: plan",
        `Plan: ${planRel}`,
        "Pause step: 4",
        "",
        decisionBody,
        "A) Accept — approve and build",
        "B) Stop — hand over",
        "Recommended: none — only you can approve a sensitive-file change",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n");
      fs.writeFileSync(path.join(dir, decRel), decision);
      fs.writeFileSync(
        path.join(dir, statusRel),
        [
          JSON.stringify({
            type: "workflow-started",
            workflow: "build",
            at: "2026-12-27T00:00:00Z",
            plan: planRel,
          }),
          JSON.stringify({
            type: "decision-counts",
            workflow: "build",
            file: decRel,
            at: "2026-12-27T00:01:00Z",
          }),
          JSON.stringify({
            type: "decision-answer",
            workflow: "build",
            file: decRel,
            q: 1,
            answer: "Accept — owner approved",
            by: "owner",
            questionHash: planReviewHash(decision),
            assumed: false,
            at: "2026-12-27T00:02:00Z",
          }),
        ].join("\n") + "\n",
      );
      const out: string[] = [];
      const err: string[] = [];
      const code = await runCommand(
        ["plans", "summary", `--plan=${planRel}`, `--status=${statusRel}`, "--json"],
        [plansCommand],
        {
          classicVerbs: new Set(),
          cwd: dir,
          io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
        },
      );
      expect(code, err.join("")).toBe(EXIT.OK);
      return JSON.parse(out.join("")) as {
        reviewed: boolean;
        sensitiveChanges: string | null;
        sensitiveConfirmed: boolean;
      };
    };

    const generic = await runCase(
      "generic",
      "**Q1 — Plan review:** The plan is ready to build. Accept it?",
    );
    expect(generic.sensitiveConfirmed).toBe(false);
    expect(generic.reviewed).toBe(false);

    const narrower = await runCase(
      "narrower",
      [
        "**Q1 — Plan review:** **Sensitive-file changes:**",
        "- `.github/workflows/ci.yml` — add unit shard",
        "Choosing Accept approves those listed edits.",
      ].join("\n"),
    );
    expect(narrower.sensitiveConfirmed).toBe(false);
    expect(narrower.reviewed).toBe(false);

    const matching = await runCase(
      "matching",
      [
        "**Q1 — Plan review:** **Sensitive-file changes:**",
        "- `.github/workflows/ci.yml` — add unit shard",
        "- `.husky/pre-push` — enforce gate order",
        "Choosing Accept approves those listed edits.",
      ].join("\n"),
    );
    expect(matching.sensitiveConfirmed).toBe(false);
    expect(matching.reviewed).toBe(true);
  });

  it("plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW", async () => {
    const planText = [
      "# Feature Plan",
      "",
      "### Narrative",
      "Update CI workflow and pre-push hook.",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:**",
      "- `.github/workflows/ci.yml` — add unit shard",
      "- `.husky/pre-push` — enforce gate order",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");

    const runCase = async (name: string, decisionBody: string) => {
      const dir = fs.realpathSync(
        fs.mkdtempSync(path.join(os.tmpdir(), `bkit-plans-t15-${name}-`)),
      );
      dirs.push(dir);
      const planRel = "docs/plans/202612/1155-t15-plan.md";
      const logDirRel = "docs/plans/202612/logs/1155-t15";
      const statusRel = `${logDirRel}/status.jsonl`;
      const decRel = `${logDirRel}/build-decision-1-1.md`;
      fs.mkdirSync(path.join(dir, logDirRel), { recursive: true });
      fs.writeFileSync(path.join(dir, planRel), planText);
      const decision = [
        "Question: PLAN_REVIEW",
        "From: plan",
        `Plan: ${planRel}`,
        "Pause step: 4",
        "",
        decisionBody,
        "A) Accept — approve and build",
        "B) Stop — hand over",
        "Recommended: none — only you can approve a sensitive-file change",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n");
      fs.writeFileSync(path.join(dir, decRel), decision);
      fs.writeFileSync(
        path.join(dir, statusRel),
        [
          JSON.stringify({
            type: "workflow-started",
            workflow: "build",
            at: "2026-12-27T00:00:00Z",
            plan: planRel,
          }),
          JSON.stringify({
            type: "decision-counts",
            workflow: "build",
            file: decRel,
            at: "2026-12-27T00:01:00Z",
          }),
          JSON.stringify({
            type: "decision-answer",
            workflow: "build",
            file: decRel,
            q: 1,
            answer: "Accept — owner approved",
            by: "owner",
            questionHash: planReviewHash(decision),
            assumed: false,
            at: "2026-12-27T00:02:00Z",
          }),
        ].join("\n") + "\n",
      );
      const out: string[] = [];
      const err: string[] = [];
      const code = await runCommand(
        ["plans", "summary", `--plan=${planRel}`, `--status=${statusRel}`, "--json"],
        [plansCommand],
        {
          classicVerbs: new Set(),
          cwd: dir,
          io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
        },
      );
      expect(code, err.join("")).toBe(EXIT.OK);
      return JSON.parse(out.join("")) as {
        reviewed: boolean;
        sensitiveChanges: string;
        sensitiveConfirmed: boolean;
      };
    };

    const generic = await runCase(
      "generic",
      "**Q1 — Plan review:** The plan is ready to build. Accept it?",
    );
    expect(generic.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(generic.sensitiveConfirmed).toBe(false);
    expect(generic.reviewed).toBe(false);

    const narrower = await runCase(
      "narrower",
      [
        "**Q1 — Plan review:** **Sensitive-file changes:**",
        "- `.github/workflows/ci.yml` — add unit shard",
        "Choosing Accept approves those listed edits.",
      ].join("\n"),
    );
    expect(narrower.sensitiveConfirmed).toBe(false);
    expect(narrower.reviewed).toBe(false);

    const covered = await runCase(
      "covered",
      [
        "**Q1 — Plan review:** **Sensitive-file changes:**",
        "- `.github/workflows/ci.yml` — add unit shard",
        "- `.husky/pre-push` — enforce gate order",
        "Choosing Accept approves those listed edits.",
      ].join("\n"),
    );
    expect(covered.sensitiveConfirmed).toBe(false);
    expect(covered.reviewed).toBe(true);
  });

  it("plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants", () => {
    const headingAndCasingPlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes",
      "<!-- **Sensitive-file changes:** `.github/workflows/commented.yml` — ignored -->",
      "**Sensitive-File Changes:** `.github/workflows/ci.yml` — add cache step",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const headingSummary = extractPlanSummary(headingAndCasingPlan);
    expect(headingSummary.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(headingSummary.sensitiveChanges).not.toContain("commented.yml");
    expect(headingSummary.sensitiveConfirmed).toBe(false);
    expect(sensitiveFileChanges(headingAndCasingPlan.split(/\r?\n/))).toContain(
      ".github/workflows/ci.yml",
    );

    const inlineDashBulletPlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes",
      "- **Sensitive-File Changes:** `.github/workflows/ci.yml` — add cache step",
      "  - `.husky/pre-push` — enforce gate order",
      "- Unrelated section bullet that must not be captured",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const dashSummary = extractPlanSummary(inlineDashBulletPlan);
    expect(dashSummary.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(dashSummary.sensitiveChanges).toContain(".husky/pre-push");
    expect(dashSummary.sensitiveChanges).not.toContain("Unrelated section bullet");
    expect(dashSummary.sensitiveChanges).not.toContain("Breaking Changes confirmed");
    expect(dashSummary.sensitiveConfirmed).toBe(false);
    const dashRaw = sensitiveFileChanges(inlineDashBulletPlan.split(/\r?\n/));
    expect(dashRaw).toContain(".github/workflows/ci.yml");
    expect(dashRaw).toContain(".husky/pre-push");
    expect(dashRaw).not.toContain("Unrelated section bullet");

    const inlineStarBulletPlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes",
      "* **Sensitive-File Changes:** `.github/workflows/ci.yml` — add unit shard",
      "  * `.husky/pre-push` — enforce gate order",
      "* Unrelated star bullet that must not be captured",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const starSummary = extractPlanSummary(inlineStarBulletPlan);
    expect(starSummary.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(starSummary.sensitiveChanges).toContain(".husky/pre-push");
    expect(starSummary.sensitiveChanges).not.toContain("Unrelated star bullet");
    expect(starSummary.sensitiveChanges).not.toContain("Breaking Changes confirmed");
  });

  it("plans summary preserves Sensitive-file changes across checklist bullets, nested fences, inline HTML comment spans, loose numbered lists, and multi-block None", () => {
    // 1. Checklist bullets (- [ ] and - [x] confirmed —) inside Sensitive-file changes, stopping only at confirmation checkboxes.
    const checklistPlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:**",
      "- [ ] `.github/workflows/ci.yml` — add unit shard",
      "- [x] confirmed — `.husky/pre-push` — enforce gate order",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const checklistSummary = extractPlanSummary(checklistPlan);
    expect(checklistSummary.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(checklistSummary.sensitiveChanges).toContain(".husky/pre-push");
    expect(checklistSummary.sensitiveChanges).not.toContain("Breaking Changes confirmed");
    expect(checklistSummary.sensitiveConfirmed).toBe(false);

    // 2. 4-backtick fence wrapping 3-backtick code earlier in the plan.
    const nestedFencePlan = [
      "# Feature Plan",
      "",
      "## Context",
      "````markdown",
      "```markdown",
      "## Breaking Changes",
      "**Sensitive-file changes:** None.",
      "```",
      "````",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const nestedFenceSummary = extractPlanSummary(nestedFencePlan);
    expect(nestedFenceSummary.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(nestedFenceSummary.sensitiveConfirmed).toBe(false);

    // 3. Unclosed HTML comment delimiter inside an inline backtick code span earlier in the plan,
    //    plus an inline-code `<!-- bkit:end -->` HTML comment inside a sensitive-file bullet.
    const inlineCommentPlan = [
      "# Feature Plan",
      "",
      "## Context",
      "Document the `<!-- bkit:start` marker prefix in prose.",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:**",
      "- `.agents/rules.md` — preserve `<!-- bkit:end -->` anchor",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const inlineCommentSummary = extractPlanSummary(inlineCommentPlan);
    expect(inlineCommentSummary.sensitiveChanges).toContain(".agents/rules.md");
    expect(inlineCommentSummary.sensitiveChanges).toContain("`<!-- bkit:end -->`");
    expect(inlineCommentSummary.sensitiveConfirmed).toBe(false);

    // 4. Loose numbered list across blank lines.
    const looseNumberedPlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:**",
      "1. `.github/workflows/ci.yml` — add unit shard",
      "",
      "2. `.husky/pre-push` — enforce gate order",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const looseNumberedSummary = extractPlanSummary(looseNumberedPlan);
    expect(looseNumberedSummary.sensitiveChanges).toContain("1. `.github/workflows/ci.yml`");
    expect(looseNumberedSummary.sensitiveChanges).toContain("2. `.husky/pre-push`");
    expect(looseNumberedSummary.sensitiveConfirmed).toBe(false);

    // 5. Multi-block None. filtering: mixed None. + real block drops None., and multiple None. blocks yield "".
    const mixedNonePlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:** None.",
      "",
      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const mixedNoneSummary = extractPlanSummary(mixedNonePlan);
    expect(mixedNoneSummary.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(mixedNoneSummary.sensitiveChanges).not.toMatch(/\bNone\.?\b/i);

    const doubleNonePlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:** None.",
      "",
      "**Sensitive-file changes:** None.",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const doubleNoneSummary = extractPlanSummary(doubleNonePlan);
    expect(doubleNoneSummary.sensitiveChanges).toBe("");
  });

  it("plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd", async () => {
    const mainDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-t21-main-")));
    dirs.push(mainDir);
    const wtRel = ".worktrees/1155-wt";
    const planInWt = "docs/plans/202612/1155-wt-plan.md";
    const logDirInWt = "docs/plans/202612/logs/1155-wt";
    const decInWt = `${logDirInWt}/build-decision-1-1.md`;
    const statusInWt = `${logDirInWt}/status.jsonl`;

    const wtRoot = path.join(mainDir, wtRel);
    fs.mkdirSync(path.join(wtRoot, logDirInWt), { recursive: true });
    fs.writeFileSync(
      path.join(wtRoot, planInWt),
      [
        "# Feature Plan",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:** `.github/workflows/ci.yml` — add unit shard",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    const decision = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planInWt}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** **Sensitive-file changes:** `.github/workflows/ci.yml` — add unit shard. Choosing Accept approves those listed edits.",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    fs.writeFileSync(path.join(wtRoot, decInWt), decision);
    fs.writeFileSync(
      path.join(wtRoot, statusInWt),
      `${[
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-27T00:00:00Z",
          plan: planInWt,
        }),
        JSON.stringify({
          type: "decision-counts",
          workflow: "build",
          file: decInWt,
          at: "2026-12-27T00:01:00Z",
        }),
        JSON.stringify({
          type: "decision-answer",
          workflow: "build",
          file: decInWt,
          q: 1,
          answer: "Accept — owner approved",
          by: "owner",
          questionHash: planReviewHash(decision),
          assumed: false,
          at: "2026-12-27T00:02:00Z",
        }),
      ].join("\n")}\n`,
    );

    const out: string[] = [];
    const err: string[] = [];
    const code = await runCommand(
      [
        "plans",
        "summary",
        `--plan=${wtRel}/${planInWt}`,
        `--status=${wtRel}/${statusInWt}`,
        "--json",
      ],
      [plansCommand],
      {
        classicVerbs: new Set(),
        cwd: mainDir,
        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
      },
    );
    expect(code, err.join("")).toBe(EXIT.OK);
    const parsed = JSON.parse(out.join("")) as {
      reviewed: boolean;
      sensitiveChanges: string;
      sensitiveConfirmed: boolean;
    };
    expect(parsed.sensitiveChanges).toContain(".github/workflows/ci.yml");
    expect(parsed.sensitiveConfirmed).toBe(false);
    expect(parsed.reviewed).toBe(true);
  });

  it("plans summary resolves Plan headers against the target worktree checkout rather than cwd", async () => {
    const mainDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-t26-main-")));
    dirs.push(mainDir);

    const planInWt = "docs/plans/202612/1155-t26-plan.md";
    const logDirInWt = "docs/plans/202612/logs/1155-t26";
    const decInWt = `${logDirInWt}/build-decision-1-1.md`;
    const statusInWt = `${logDirInWt}/status.jsonl`;

    // Stale main-checkout plan at the same relative path inside cwd (mainDir).
    fs.mkdirSync(path.join(mainDir, "docs/plans/202612"), { recursive: true });
    fs.writeFileSync(
      path.join(mainDir, planInWt),
      [
        "# Stale Main Plan",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:**",
        "- `.github/workflows/ci.yml` — add unit shard",
        "- `.github/workflows/stale.yml` — stale main change",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );

    // 1. Valid worktree PLAN_REVIEW matching the worktree plan (which differs from mainDir's stale plan).
    const validWtRel = ".worktrees/1155-t26-valid";
    const validWtRoot = path.join(mainDir, validWtRel);
    fs.mkdirSync(path.join(validWtRoot, logDirInWt), { recursive: true });
    fs.writeFileSync(
      path.join(validWtRoot, planInWt),
      [
        "# Worktree Plan",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:** `.github/workflows/worktree.yml` — worktree-only change",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    const validDecision = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planInWt}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:**",
      "**Sensitive-file changes:** `.github/workflows/worktree.yml` — worktree-only change",
      "Choosing Accept approves those listed edits.",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    fs.writeFileSync(path.join(validWtRoot, decInWt), validDecision);
    fs.writeFileSync(
      path.join(validWtRoot, statusInWt),
      `${[
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-28T00:00:00Z",
          plan: planInWt,
        }),
        JSON.stringify({
          type: "decision-counts",
          workflow: "build",
          file: decInWt,
          at: "2026-12-28T00:01:00Z",
        }),
        JSON.stringify({
          type: "decision-answer",
          workflow: "build",
          file: decInWt,
          q: 1,
          answer: "Accept — owner approved",
          by: "owner",
          questionHash: planReviewHash(validDecision),
          assumed: false,
          at: "2026-12-28T00:02:00Z",
        }),
      ].join("\n")}\n`,
    );

    const validOut: string[] = [];
    const validErr: string[] = [];
    const validCode = await runCommand(
      [
        "plans",
        "summary",
        `--plan=${validWtRel}/${planInWt}`,
        `--status=${validWtRel}/${statusInWt}`,
        "--json",
      ],
      [plansCommand],
      {
        classicVerbs: new Set(),
        cwd: mainDir,
        io: { stdout: (t) => validOut.push(t), stderr: (t) => validErr.push(t) },
      },
    );
    expect(validCode, validErr.join("")).toBe(EXIT.OK);
    const validParsed = JSON.parse(validOut.join("")) as { reviewed: boolean };
    expect(validParsed.reviewed).toBe(true);

    // 2. Invalid worktree PLAN_REVIEW that includes an extra line present only in mainDir's stale plan
    //    must be rejected against the worktree's --plan (reviewed: false), not validated against cwd.
    const invalidWtRel = ".worktrees/1155-t26-invalid";
    const invalidWtRoot = path.join(mainDir, invalidWtRel);
    fs.mkdirSync(path.join(invalidWtRoot, logDirInWt), { recursive: true });
    fs.writeFileSync(
      path.join(invalidWtRoot, planInWt),
      [
        "# Worktree Plan",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:** `.github/workflows/ci.yml` — add unit shard",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    const invalidDecision = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planInWt}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:**",
      "**Sensitive-file changes:**",
      "- `.github/workflows/ci.yml` — add unit shard",
      "- `.github/workflows/stale.yml` — stale main change",
      "Choosing Accept approves those listed edits.",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    fs.writeFileSync(path.join(invalidWtRoot, decInWt), invalidDecision);
    fs.writeFileSync(
      path.join(invalidWtRoot, statusInWt),
      `${[
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-28T00:00:00Z",
          plan: planInWt,
        }),
        JSON.stringify({
          type: "decision-counts",
          workflow: "build",
          file: decInWt,
          at: "2026-12-28T00:01:00Z",
        }),
        JSON.stringify({
          type: "decision-answer",
          workflow: "build",
          file: decInWt,
          q: 1,
          answer: "Accept — owner approved",
          by: "owner",
          questionHash: planReviewHash(invalidDecision),
          assumed: false,
          at: "2026-12-28T00:02:00Z",
        }),
      ].join("\n")}\n`,
    );

    const invalidOut: string[] = [];
    const invalidErr: string[] = [];
    const invalidCode = await runCommand(
      [
        "plans",
        "summary",
        `--plan=${invalidWtRel}/${planInWt}`,
        `--status=${invalidWtRel}/${statusInWt}`,
        "--json",
      ],
      [plansCommand],
      {
        classicVerbs: new Set(),
        cwd: mainDir,
        io: { stdout: (t) => invalidOut.push(t), stderr: (t) => invalidErr.push(t) },
      },
    );
    expect(invalidCode, invalidErr.join("")).toBe(EXIT.OK);
    const invalidParsed = JSON.parse(invalidOut.join("")) as { reviewed: boolean };
    expect(invalidParsed.reviewed).toBe(false);
  });
});

describe("plan review answers and the question they were given to", () => {
  const planRel = "docs/plans/202612/1155-hash-plan.md";
  const ciChange = "`.github/workflows/ci.yml` — add cache step";
  const planText = [
    "# Feature Plan",
    "",
    "## Breaking Changes & Naming Review",
    `**Sensitive-file changes:** ${ciChange}`,
    "",
    "### Human Confirmation",
    "- [ ] **Breaking Changes confirmed**",
    "",
  ].join("\n");

  const review = (change: string | null) =>
    [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** Is the plan ready?",
      ...(change === null ? [] : ["", `Sensitive-file changes: ${change}`, ""]),
      "A) Accept — build",
      "B) Stop — stop",
      change === null
        ? "Recommended: A) Accept — step 5: the plan is ready"
        : "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");

  /** A log folder of `fid` holding `decision` and one `Q1` answer row. */
  function seedReview(
    root: string,
    fid: string,
    decision: string,
    answer: Record<string, unknown>,
  ) {
    const logDirRel = `docs/plans/202612/logs/${fid}`;
    const statusRel = `${logDirRel}/status.jsonl`;
    const file = `${logDirRel}/build-decision-1-1.md`;
    const at = "2026-12-29T00:00:00Z";
    fs.mkdirSync(path.join(root, logDirRel), { recursive: true });
    fs.writeFileSync(path.join(root, planRel), planText);
    fs.writeFileSync(path.join(root, file), decision);
    fs.writeFileSync(
      path.join(root, statusRel),
      `${[
        { type: "workflow-started", workflow: "build", at, plan: planRel, decisionLayout: "rows" },
        { type: "decision-counts", workflow: "build", file, at },
        { type: "decision-answer", workflow: "build", file, q: 1, at, ...answer },
      ]
        .map((row) => JSON.stringify(row))
        .join("\n")}\n`,
    );
    return { statusRel, file };
  }
  const tmp = (prefix: string) => {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
    dirs.push(dir);
    return dir;
  };
  const ownerAnswer = { answer: "Accept — owner approved", by: "owner", assumed: false };

  it("plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes", async () => {
    // The old answer was given to the question without the list; the file now shows the list.
    const rows: [string, Record<string, unknown>][] = [
      ["the earlier question's hash", { questionHash: planReviewHash(review(null)) }],
      ["no hash", {}],
    ];
    for (const [name, hash] of rows) {
      const dir = tmp("bkit-plans-t29-");
      const { statusRel } = seedReview(dir, "1155-t29", review(ciChange), {
        ...ownerAnswer,
        ...hash,
      });
      const out: string[] = [];
      const err: string[] = [];
      const code = await runCommand(
        ["plans", "summary", `--plan=${planRel}`, `--status=${statusRel}`, "--json"],
        [plansCommand],
        {
          classicVerbs: new Set(),
          cwd: dir,
          io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
        },
      );
      expect(code, err.join("")).toBe(EXIT.OK);
      expect.soft(JSON.parse(out.join("")), name).toMatchObject({ reviewed: false });
    }
  });

  it("plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked", () => {
    const repo = tmp("bkit-plans-t30-");
    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: repo }).status).toBe(0);
    const questionHash = planReviewHash(review(null));
    seedReview(repo, "1155-accepted", review(null), { ...ownerAnswer, questionHash });
    seedReview(repo, "1155-waiting", review(null), {
      answer: "Accept (assumed) — ready",
      by: "worker",
      assumed: true,
      questionHash,
    });
    expect(pendingPlanReviews(repo).map((p) => p.fid)).toEqual(["1155-waiting"]);
  });
});

describe("bkit plans prune keep list", () => {
  it("the keep list holds the plan, design, step log, decision files and installed skills only", async () => {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-keep-")));
    dirs.push(root);
    const git = (...args: string[]) => {
      const result = spawnSync("git", args, { cwd: root, encoding: "utf8" });
      expect(result.status, result.stderr).toBe(0);
    };
    const month = "docs/plans/202612";
    const logs = `${month}/logs/11-done`;
    const kept = [
      `${month}/11-done-plan.md`,
      `${month}/11-done-design.md`,
      `${logs}/status.jsonl`,
      `${logs}/build-decision-1-1.md`,
      `${logs}/ship-decision-2-3.md`,
      `${logs}/build-install-skills.md`,
      `${logs}/build-run-1/status.jsonl`,
      `${logs}/build-run-1/plan-decision-1-1.md`,
      `${logs}/build-run-1/build-install-skills.md`,
    ];
    const deleted = [
      `${logs}/build-plan-tests-1-log.md`,
      `${logs}/build-diff.patch`,
      `${logs}/build-brief-1-1.md`,
      `${logs}/build-decision-notes.md`,
      `${logs}/build-install-skills-log.md`,
      `${logs}/status.jsonl.bak`,
      `${logs}/old-status.jsonl`,
      `${logs}/build-run-1/test.log`,
    ];
    git("init", "-q", "-b", "dev");
    git("config", "user.name", "t");
    git("config", "user.email", "t@example.com");
    git("config", "commit.gpgsign", "false");
    for (const rel of [...kept, ...deleted]) {
      fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
      fs.writeFileSync(path.join(root, rel), `${rel}\n`);
    }
    git("add", "-A");
    git("commit", "-q", "-m", "fixture");
    const out: string[] = [];
    const err: string[] = [];

    const code = await runCommand(["plans", "prune", "--fid=11-done", "--json"], [plansCommand], {
      classicVerbs: new Set(),
      cwd: root,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    });

    expect(code, err.join("")).toBe(0);
    const left = [...kept, ...deleted].filter((rel) => fs.existsSync(path.join(root, rel)));
    expect(left).toEqual(kept);
  });
});

/** Linear answers every query with the one issue in `state`. */
const linearIssue = (state: { name: string; type: string }) =>
  vi.fn(async () => Response.json({ data: { issue: { identifier: "ENG-12", state } } }));

/** The Jira MCP handshake, then every tool call answers with an issue holding `fields`. */
const jiraIssue = (fields: object) =>
  vi.fn(async (_url: string | URL, init: RequestInit = {}) => {
    const request = JSON.parse(String(init.body)) as { id?: number; method: string };
    if (request.id === undefined) return new Response(null, { status: 202 });
    const result =
      request.method === "initialize"
        ? {}
        : { content: [{ type: "text", text: JSON.stringify({ fields }) }] };
    return Response.json(
      { jsonrpc: "2.0", id: request.id, result },
      { headers: { "mcp-session-id": "sess-1" } },
    );
  });

describe("issueClosed", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  function target(tracker: object, issue: string) {
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-closed-"));
    dirs.push(cwd);
    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ bkit: { tracker } }));
    return trackerTarget(cwd, { issue });
  }

  it("issueClosed tells an open issue from a closed one on Linear and Jira", async () => {
    vi.stubEnv("BKIT_LINEAR_API_KEY", "linear-test-key");
    vi.stubEnv("BKIT_JIRA_API_KEY", "jira-test-key");
    const linear = target({ default: "linear", linear: { team: "ENG" } }, "ENG-12");
    const jira = target(
      { default: "jira", jira: { site: "https://acme.atlassian.net", project: "PROJ" } },
      "PROJ-12",
    );

    // The state's name never decides: each name here says the opposite of its category.
    for (const [name, type, closed] of [
      ["Done", "unstarted", false],
      ["Done", "started", false],
      ["Open", "completed", true],
      ["Open", "canceled", true],
    ] as const) {
      vi.stubGlobal("fetch", linearIssue({ name, type }));
      expect(await issueClosed(linear), `linear ${type}`).toBe(closed);
    }

    for (const [name, key, closed] of [
      ["Done", "new", false],
      ["Done", "indeterminate", false],
      ["Open", "done", true],
    ] as const) {
      vi.stubGlobal("fetch", jiraIssue({ status: { name, statusCategory: { key } } }));
      expect(await issueClosed(jira), `jira ${key}`).toBe(closed);
    }
  });
});
