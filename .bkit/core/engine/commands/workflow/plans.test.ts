import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { EXIT, runCommand } from "../lib";
import {
  extractPlanSummary,
  parsePlans,
  parseWorkstreams,
  pendingPlanReviews,
  plansCommand,
} from "./plans";
import { stampMarker } from "./tracker";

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
    expect(summary.comment).toContain(
      `bkit decisions apply --by=owner --file="${decisionFile}" --answer=Q1=A`,
    );
    expect(summary.comment.split("\n").length).toBeLessThanOrEqual(20);

    const reviewedSummary = extractPlanSummary(planText, { decisionFile, reviewed: true });
    expect(reviewedSummary.comment).not.toContain("bkit decisions apply --by=owner");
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
          by: "headless",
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
          by: "headless",
          assumed: true,
        },
      ]),
    );

    const pending = pendingPlanReviews(repo);
    expect(pending.map((p) => p.fid).sort()).toEqual(["101-unreviewed", "104-wt-unreviewed"]);
    for (const item of pending) {
      expect(item.command).toContain("bkit decisions apply --by=owner");
      expect(item.command).toContain("--answer=Q1=A");
    }
  });

  it("bkit plans unreviewed prints count and per-plan owner-runnable review commands", async () => {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-unrev-")));
    dirs.push(dir);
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
          by: "headless",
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
    expect(json.plans[0].command).toContain("bkit decisions apply --by=owner");
    expect(json.plans[0].command).toContain("--answer=Q1=A");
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
          by: "headless",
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
          by: "headless",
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
          by: "headless",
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
    expect(argv.slice(0, 4)).toEqual(["bkit", "decisions", "apply", "--by=owner"]);
    expect(argv[5]).toBe("--answer=Q1=A");
    expect(argv[4]).toContain('wt-$(echo PWN)-"q"');
    expect(argv[4]).not.toContain("wt-PWN-");
  });

  it("extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile", () => {
    const decisionFile = 'docs/plans/202612/logs/909-x/a-$(echo PWN)-`echo BT`-"q".md';
    const summary = extractPlanSummary("## Narrative\n\nShort summary.\n", {
      decisionFile,
      reviewed: false,
    });

    const recordLine = summary.comment
      .split("\n")
      .find((line) => line.startsWith("**Record your review:**"));
    expect(recordLine).toBeDefined();

    const fenceMatch = /^\*\*Record your review:\*\* (`{2,})(.+)\1$/.exec(recordLine!);
    expect(fenceMatch).not.toBeNull();
    const cmd = fenceMatch![2]!.trim();

    const parsed = spawnSync("sh", ["-c", `set -- ${cmd}; printf '%s\\n' "$@"`], {
      encoding: "utf-8",
    });
    expect(parsed.status).toBe(0);
    const argv = parsed.stdout.trimEnd().split("\n");
    expect(argv).toEqual([
      "bkit",
      "decisions",
      "apply",
      "--by=owner",
      `--file=${decisionFile}`,
      "--answer=Q1=A",
    ]);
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

  it("bkit plans summary normalizes an absolute --decision-file path to repo-relative in the summary comment", async () => {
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
    expect(json.comment).toContain(`--file="${relDecision}"`);
    expect(json.comment).not.toContain(dir);
  });

  it("plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative", async () => {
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
    expect(extRes.comment).toContain(`--file="${wtRelDecision}"`);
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
    expect(symRes.comment).toContain(`--file="${uncreatedRel}"`);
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
    expect(subRes.comment).toContain(`--file="${subRelDecision}"`);
    expect(subRes.comment).not.toContain(`../${subRelDecision}`);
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
          by: "headless",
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
        by: "headless",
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

  it("bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths", async () => {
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

    // 3. Uncreated-parent symlinked path inside repoRoot normalizes to repo-relative POSIX path.
    const uncreatedRel = "docs/plans/202612/logs/909-uncreated-parent/nested/build-decision-1-1.md";
    const uncreatedSymAbs = path.join(symRepo, uncreatedRel);
    const symRes = await runSummary(repo, [
      `--plan=${planRel}`,
      `--status=${statusRel}`,
      `--decision-file=${uncreatedSymAbs}`,
    ]);
    expect(symRes.code, symRes.stderr).toBe(EXIT.OK);
    const parsed = JSON.parse(symRes.stdout) as { comment: string };
    expect(parsed.comment).toContain(`--file="${uncreatedRel}"`);
    expect(parsed.comment).not.toContain(symRepo);
    expect(parsed.comment).not.toContain(base);
  });
});
