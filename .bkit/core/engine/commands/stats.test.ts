// commands/stats.test.ts — `bkit stats` reads this repo's ledgers only and writes `.bkit/stats.md`.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { runAnalysis } from "./analysis";
import { STATS_REPORT, buildRepoStats, renderStatsMarkdown, runStatsCommand } from "./stats";

let root: string;
let cwd: string;

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-stats-"));
  fs.mkdirSync(path.join(root, ".bkit"));
  cwd = process.cwd();
});

afterEach(() => {
  process.chdir(cwd);
  fs.rmSync(root, { recursive: true, force: true });
});

const row = (ts: number, kind: string, extra: Record<string, unknown> = {}): string =>
  JSON.stringify({
    schema: 2,
    ts,
    kind,
    repo: "acme/app",
    bkit: { version: "4.1.4" },
    by: { workflow: "build", step: "build-close-workflow" },
    ...extra,
  });

describe("bkit stats", () => {
  it("reports close-time rows and leaves chat / run rows out", () => {
    fs.writeFileSync(
      path.join(root, ".bkit", "stats.jsonl"),
      [
        row(1_700_000_000_001, "outcome", {
          run: { parentSha: "a".repeat(40) },
          time: { totalMinutes: 12 },
        }),
        row(1_700_000_000_002, "chat", { key: "claude-code:s1", repo: "fp:0123456789ab" }),
        row(1_700_000_000_003, "run", { key: "fp:x:build:1", repo: "fp:0123456789ab" }),
      ].join("\n") + "\n",
    );

    const md = buildRepoStats(root);

    expect(md).toContain("| outcome | 1 | 0 |");
    expect(md).not.toContain("| chat |");
    expect(md).not.toContain("| run |");
    expect(md).toContain("### Run durations");
  });

  it("counts a held outcome row in its kind total", () => {
    fs.writeFileSync(
      path.join(root, ".bkit", "stats.jsonl"),
      [
        row(1_700_000_000_001, "outcome", {
          run: { parentSha: "a".repeat(40) },
          ending: "held",
          publish: false,
        }),
        row(1_700_000_000_002, "outcome", { run: { parentSha: "b".repeat(40) }, ending: "done" }),
      ].join("\n") + "\n",
    );

    const md = buildRepoStats(root);

    expect(md).toContain("| outcome | 2 |");
    expect(md).not.toContain("| held |");
  });

  it("prints each table unpadded under a prettier-ignore marker", () => {
    fs.writeFileSync(
      path.join(root, ".bkit", "stats.jsonl"),
      [row(1_700_000_000_001, "outcome"), row(1_700_000_000_002, "outcome")].join("\n") + "\n",
    );

    const md = buildRepoStats(root);

    expect(md).toContain(
      [
        "## Rows",
        "",
        "<!-- prettier-ignore -->",
        "| Kind | Workflow rows | Direct-chat rows |",
        "| --- | --- | --- |",
        "| outcome | 2 | 0 |",
        "",
        "<!-- prettier-ignore -->",
        "| Workflow | Rows |",
        "| --- | --- |",
        "| build | 2 |",
        "",
        "## Workflow runs",
      ].join("\n"),
    );
  });

  it("counts build challenges by size, small ones having skipped challenge-1", () => {
    const gate = (ts: number, size: string) =>
      row(ts, "outcome", {
        run: { parentSha: String(ts).padStart(40, "0") },
        build: {
          challenge: {
            verdict: "PASS",
            findings: null,
            gate: { size, linesChanged: 1, filesChanged: 1, skipped: size === "small" },
          },
        },
      });
    fs.writeFileSync(
      path.join(root, ".bkit", "stats.jsonl"),
      [gate(1_700_000_000_001, "small"), gate(1_700_000_000_002, "large")].join("\n") + "\n",
    );
    const md = buildRepoStats(root);
    expect(md).toContain("### Build challenge size");
    expect(md).toContain("| 2 | 1 | 1 |");
  });

  it("shows each agent type's context peak against the 160000-token cap", () => {
    const withCtx = (ts: number, byAgent: Record<string, { peak: number; runs: number }>) =>
      row(ts, "outcome", {
        run: { parentSha: String(ts).padStart(40, "0") },
        context: { host: "claude-code", byAgent },
      });
    fs.writeFileSync(
      path.join(root, ".bkit", "stats.jsonl"),
      [
        withCtx(1_700_000_000_001, {
          "bkit-build-plan-tasks": { peak: 120_000, runs: 2 },
          "bkit-build-plan-verify": { peak: 40_000, runs: 1 },
        }),
        withCtx(1_700_000_000_002, { "bkit-build-plan-tasks": { peak: 171_000, runs: 3 } }),
        row(1_700_000_000_003, "outcome", { run: { parentSha: "c".repeat(40) } }),
      ].join("\n") + "\n",
    );
    const md = buildRepoStats(root);
    expect(md).toContain("### Agent context peaks");
    expect(md).toContain("Cap: 160000 tokens per agent. 2 of 3 runs recorded context.");
    expect(md).toContain("| bkit-build-plan-tasks | 5 | 2 | 171000 | 1 |");
    expect(md).toContain("| bkit-build-plan-verify | 1 | 1 | 40000 | 0 |");
  });

  it("renderStatsMarkdown shows host, model and effort per run", () => {
    const shaA = "a".repeat(40);
    const shaB = "b".repeat(40);
    const withModels = (ts: number, sha: string, workflow: string, models: unknown[]) =>
      row(ts, "outcome", {
        by: { workflow, step: `${workflow}-close-workflow` },
        run: { parentSha: sha },
        models,
      });
    const stats = path.join(root, ".bkit", "stats.jsonl");
    fs.writeFileSync(
      stats,
      [
        withModels(1_700_000_000_001, shaA, "build", [
          {
            role: "main",
            host: "codex",
            model: "gpt-6.1",
            effort: "high",
            agent: null,
            source: "read",
          },
          {
            role: "subagent",
            host: "codex",
            model: "gpt-6.1-sol",
            effort: "medium",
            agent: "bkit-build-plan-tests",
            source: "read",
          },
        ]),
        withModels(1_700_000_000_002, shaB, "plan", [
          {
            role: "main",
            host: "antigravity",
            model: null,
            effort: null,
            agent: null,
            source: "matched",
          },
        ]),
      ].join("\n") + "\n",
    );
    const md = renderStatsMarkdown(runAnalysis([stats]), "bkit stats", "header");
    const lines = md.split("\n");
    const heading = lines.indexOf("### Hosts and models per run");
    expect(heading, md).toBeGreaterThanOrEqual(0);
    // The hosts table is the lines from its heading up to the next heading; the row-count
    // table printed earlier also has a `| build |` line, so the search starts at the heading.
    const after = lines.slice(heading + 1);
    const nextHeading = after.findIndex((l) => l.startsWith("#"));
    expect(nextHeading, md).toBeGreaterThan(0);
    const section = after.slice(0, nextHeading);
    expect(section, md).toContain("| Workflow | Run | Host | Model | Effort | Source |");
    const buildRow = section.find((l) => l.startsWith("| build |"));
    expect(buildRow, md).toBeDefined();
    expect(buildRow).toMatch(
      /^\| build \| [^|]*aaaaaaa[^|]* \| codex \| gpt-6\.1 \| high \| read \|$/,
    );
    const planRow = section.find((l) => l.startsWith("| plan |"));
    expect(planRow, md).toBeDefined();
    expect(planRow).toMatch(
      /^\| plan \| [^|]*bbbbbbb[^|]* \| antigravity \| [^|]* \| [^|]* \| matched \|$/,
    );
    expect(planRow).not.toContain("null");

    // Older rows with no models: no hosts table, so the report over them is unchanged.
    fs.writeFileSync(stats, row(1_700_000_000_003, "outcome", { run: { parentSha: shaA } }) + "\n");
    const older = renderStatsMarkdown(runAnalysis([stats]), "bkit stats", "header");
    expect(
      older.split("\n").some((l) => /^### .*host/i.test(l)),
      older,
    ).toBe(false);
  });

  it("says there is no context data when no outcome row records any", () => {
    fs.writeFileSync(
      path.join(root, ".bkit", "stats.jsonl"),
      row(1_700_000_000_001, "outcome", { run: { parentSha: "a".repeat(40) } }) + "\n",
    );
    const md = buildRepoStats(root);
    expect(md).toContain("### Agent context peaks");
    expect(md).toContain("No context data.");
    expect(md).toContain("### Post-compaction rules re-reads");
    expect(md).toContain("No compactions recorded (0/0, n/a).");
  });

  it("renders post-compaction rules re-reads counts and rate when compactions are recorded", () => {
    fs.writeFileSync(
      path.join(root, ".bkit", "stats.jsonl"),
      [
        row(1_700_000_000_001, "outcome", {
          run: { parentSha: "a".repeat(40) },
          compactions: 2,
          compactionRulesRereads: 1,
        }),
        row(1_700_000_000_002, "outcome", {
          run: { parentSha: "b".repeat(40) },
          context: { host: "claude-code", byAgent: {}, compactions: 1, compactionRulesRereads: 1 },
        }),
      ].join("\n") + "\n",
    );
    const md = buildRepoStats(root);
    expect(md).toContain("### Post-compaction rules re-reads");
    expect(md).toContain("| Compactions | Rules re-reads | Re-read rate |");
    expect(md).toContain("| 3 | 2 | 66.7% |");
  });

  it("reports a direct chat's outcome rows in their own section, never in the workflow figures", () => {
    const utility = { by: { workflow: "utility", step: "manual" } };
    fs.writeFileSync(
      path.join(root, ".bkit", "stats.jsonl"),
      [
        row(1_700_000_000_001, "outcome", {
          run: { parentSha: "a".repeat(40) },
          time: { totalMinutes: 300 },
        }),
        row(1_700_000_000_002, "outcome", { ...utility, time: { totalMinutes: 2 } }),
      ].join("\n") + "\n",
    );

    const md = buildRepoStats(root);
    const [rows, workflow, chats] = md.split(/^## (?:Workflow runs|Direct chats \(`utility`\))$/m);

    expect(rows).toContain("| outcome | 1 | 1 |");
    expect(workflow).toContain("| 1 | 300.0 | 300.0 | 300 | 300 |");
    expect(workflow).not.toContain("| 2 |");
    expect(chats).toContain("never added to the workflow figures");
    expect(chats).toContain("| 1 | 2.0 | 2.0 | 2 | 2 |");
    expect(chats).not.toContain("300");
  });

  it("says a direct chat wrote no run rows when none exist", () => {
    fs.writeFileSync(
      path.join(root, ".bkit", "stats.jsonl"),
      row(1_700_000_000_001, "outcome") + "\n",
    );
    expect(buildRepoStats(root)).toContain(
      "## Direct chats (`utility`)\n\nRows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.\n\nNo outcome or compliance rows from direct chats.",
    );
  });

  it("says there are no rows yet when the ledger is missing", () => {
    expect(buildRepoStats(root)).toContain("No rows yet.");
  });

  it("never reads harvest/", () => {
    fs.mkdirSync(path.join(root, "harvest"));
    fs.writeFileSync(
      path.join(root, "harvest", "stats.jsonl"),
      row(1_700_000_000_001, "outcome") + "\n",
    );

    expect(buildRepoStats(root)).toContain("No rows yet.");
  });

  it("writes .bkit/stats.md, and the same ledgers give the same file", () => {
    fs.writeFileSync(
      path.join(root, ".bkit", "stats.jsonl"),
      row(1_700_000_000_001, "outcome") + "\n",
    );
    process.chdir(root);

    runStatsCommand();
    const first = fs.readFileSync(path.join(root, STATS_REPORT), "utf-8");
    runStatsCommand();

    expect(fs.readFileSync(path.join(root, STATS_REPORT), "utf-8")).toBe(first);
    expect(first.startsWith("# bkit stats\n")).toBe(true);
  });

  it("opens with a rules box that marks the file generated", () => {
    const md = buildRepoStats(root);

    expect(md.startsWith("# bkit stats\n\n> [!CAUTION]\n> **Purpose:** ")).toBe(true);
    expect(md).toContain("> - Generated — do not edit. `bkit stats` rewrites this file.");
  });

  it("renderStatsMarkdown prints advised, unadvised, and unreadable compaction counts together and omits section when runs is zero", () => {
    const emptyFile = path.join(root, ".bkit", "stats-empty.jsonl");
    fs.writeFileSync(
      emptyFile,
      row(1_700_000_000_001, "outcome", {
        run: { parentSha: "a".repeat(40) },
        context: { host: "claude-code", byAgent: { planner: { peak: 50_000, runs: 1 } } },
      }) + "\n",
    );
    const mdEmpty = renderStatsMarkdown(runAnalysis([emptyFile]), "bkit stats", "header");
    expect(mdEmpty).not.toContain("### Compaction recommendations");

    const adviceFile = path.join(root, ".bkit", "stats-advice.jsonl");
    fs.writeFileSync(
      adviceFile,
      [
        row(1_700_000_000_002, "outcome", {
          run: { parentSha: "b".repeat(40) },
          context: {
            host: "antigravity",
            byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
            windowCrossedAdvised: 2,
            windowCrossedUnadvised: 0,
            sizeUnreadable: 1,
          },
        }),
        row(1_700_000_000_003, "outcome", {
          run: { parentSha: "c".repeat(40) },
          context: {
            host: "opencode",
            byAgent: {},
            windowCrossedAdvised: 1,
            windowCrossedUnadvised: 0,
            sizeUnreadable: 2,
          },
        }),
      ].join("\n") + "\n",
    );
    const mdAdvice = renderStatsMarkdown(runAnalysis([adviceFile]), "bkit stats", "header");
    expect(mdAdvice).toContain("### Compaction recommendations");
    expect(mdAdvice).toContain("| Runs | Advised | Unadvised | Unreadable |");
    expect(mdAdvice).toContain("| 2 | 3 | 0 | 3 |");
  });

  it("renderStatsMarkdown prints the mid-step decision flag when more than 1 in 5 crossing chats went unadvised", () => {
    const flagFile = path.join(root, ".bkit", "stats-flag.jsonl");
    fs.writeFileSync(
      flagFile,
      row(1_700_000_000_004, "outcome", {
        run: { parentSha: "d".repeat(40) },
        context: {
          host: "antigravity",
          byAgent: { orchestrator: { peak: 360_000, runs: 3 } },
          windowCrossedAdvised: 1,
          windowCrossedUnadvised: 2,
          sizeUnreadable: 0,
        },
      }) + "\n",
    );
    const md = renderStatsMarkdown(runAnalysis([flagFile]), "bkit stats", "header");
    expect(md).toContain("### Compaction recommendations");
    expect(md).toContain("| 1 | 1 | 2 | 0 |");
    expect(md).toMatch(/mid-step/i);
  });
});
