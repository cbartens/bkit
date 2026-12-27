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
            model: "gpt-6.2-sol",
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

  it("renderStatsMarkdown renders built without your review N of M trend and omits section when M is zero", () => {
    const withReviewPath = path.join(root, ".bkit", "stats.jsonl");
    fs.writeFileSync(
      withReviewPath,
      [
        row(1_700_000_000_001, "outcome", {
          run: { parentSha: "a".repeat(40) },
          build: { planReviewed: false },
        }),
        row(1_700_000_000_002, "outcome", {
          run: { parentSha: "b".repeat(40) },
          build: { planReviewed: false },
        }),
        row(1_700_000_000_003, "outcome", {
          run: { parentSha: "c".repeat(40) },
          build: { planReviewed: true },
        }),
        row(1_700_000_000_004, "outcome", {
          run: { parentSha: "d".repeat(40) },
        }),
      ].join("\n") + "\n",
    );

    const mdWith = renderStatsMarkdown(runAnalysis([withReviewPath]));
    expect(mdWith).toContain("### Plan review");
    expect(mdWith).toContain("built without your review: 2 of 3");

    fs.writeFileSync(
      withReviewPath,
      [
        row(1_700_000_000_005, "outcome", {
          run: { parentSha: "e".repeat(40) },
        }),
      ].join("\n") + "\n",
    );

    const mdWithout = renderStatsMarkdown(runAnalysis([withReviewPath]));
    expect(mdWithout).not.toContain("### Plan review");
    expect(mdWithout).not.toContain("built without your review:");
  });

  it("renders Failed runs rate and cause table in .bkit/stats.md", () => {
    fs.writeFileSync(
      path.join(root, ".bkit", "stats.jsonl"),
      [
        row(1_700_000_100_001, "outcome", {
          schema: 3,
          summary: "Workflow build close ended done.",
          run: { parentSha: "a".repeat(40) },
          time: { start: 1_700_000_000_000, end: 1_700_000_100_000, totalMinutes: 25 },
          ending: "done",
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
        }),
        row(1_700_000_200_001, "outcome", {
          schema: 3,
          summary: "Workflow build failed (max-attempts) #1.",
          run: { parentSha: "b".repeat(40) },
          time: { start: 1_700_000_150_000, end: 1_700_000_200_000, totalMinutes: 2 },
          ending: "failed",
          cause: "max-attempts",
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
        }),
        row(1_700_000_300_001, "outcome", {
          schema: 3,
          summary: "Workflow build failed (max-attempts) #2.",
          run: { parentSha: "b".repeat(40) },
          time: { start: 1_700_000_250_000, end: 1_700_000_300_000, totalMinutes: 3 },
          ending: "failed",
          cause: "max-attempts",
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
        }),
        row(1_700_000_400_001, "outcome", {
          schema: 3,
          summary: "Workflow ship failed (ci-failed).",
          by: { workflow: "ship", step: "ship-fail" },
          run: { parentSha: "c".repeat(40) },
          time: { start: 1_700_000_350_000, end: 1_700_000_400_000, totalMinutes: 4 },
          ending: "failed",
          cause: "ci-failed",
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
        }),
        row(1_700_000_500_001, "outcome", {
          schema: 3,
          summary: "Direct chat failed (step-error).",
          by: { workflow: "utility", step: "manual" },
          run: { parentSha: "d".repeat(40) },
          time: { start: 1_700_000_450_000, end: 1_700_000_500_000, totalMinutes: 1 },
          ending: "failed",
          cause: "step-error",
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
        }),
      ].join("\n") + "\n",
    );

    const md = buildRepoStats(root);
    const [, workflow, chats] = md.split(/^## (?:Workflow runs|Direct chats \(`utility`\))$/m);

    expect(workflow).toContain("### Failed runs");
    expect(workflow).toContain("75.0%");
    expect(workflow).toContain("| Cause | Failed runs |");
    expect(workflow).toContain("| max-attempts | 2 |");
    expect(workflow).toContain("| ci-failed | 1 |");
    expect(workflow!.indexOf("| max-attempts | 2 |")).toBeLessThan(
      workflow!.indexOf("| ci-failed | 1 |"),
    );
    expect(workflow).not.toContain("step-error");
    expect(workflow).toContain("| 1 | 25.0 | 25.0 | 25 | 25 |");

    expect(chats).toContain("### Failed runs");
    expect(chats).toContain("| Cause | Failed runs |");
    expect(chats).toContain("| step-error | 1 |");
  });

  it("renders Build time split medians/p90s and Tests lock concurrency advice in .bkit/stats.md", () => {
    const T0 = 1_700_000_000_000;
    const MIN = 60_000;
    fs.writeFileSync(
      path.join(root, ".bkit", "stats.jsonl"),
      [
        row(T0 + 20 * MIN, "outcome", {
          schema: 3,
          summary: "Build run #1 with five-way split.",
          run: { parentSha: "1".repeat(40) },
          time: {
            start: T0,
            end: T0 + 20 * MIN,
            totalMinutes: 20,
            split: { agentWork: 10, tests: 5, lockWait: 1, ownerWait: 2, idle: 2 },
            activeSpans: [[T0, T0 + 20 * MIN]],
          },
          ending: "done",
          testsLock: { slots: 2, heldMinutes: 5, waitMinutes: 1, giveUps: 0 },
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
        }),
        row(T0 + 50 * MIN, "outcome", {
          schema: 3,
          summary: "Build run #2 with unmeasured idle.",
          run: { parentSha: "2".repeat(40) },
          time: {
            start: T0 + 30 * MIN,
            end: T0 + 50 * MIN,
            totalMinutes: 20,
            split: { agentWork: 14, tests: 4, lockWait: 2, ownerWait: 0, idle: null },
            activeSpans: [[T0 + 30 * MIN, T0 + 50 * MIN]],
          },
          ending: "done",
          testsLock: { slots: 2, heldMinutes: 4, waitMinutes: 2, giveUps: 1 },
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
        }),
      ].join("\n") + "\n",
    );

    const md = buildRepoStats(root);
    const [, workflow] = md.split(/^## (?:Workflow runs|Direct chats \(`utility`\))$/m);

    expect(workflow).toContain("### Build time split");
    expect(workflow).toContain("| Kind | Median (min) | p90 (min) |");
    expect(workflow).toContain("Idle measured on 1 of 2 split build runs");
    expect(workflow).toContain("### Tests lock & concurrency");
    expect(workflow).toMatch(/queueing starts at about/i);
  });

  it("renderStatsMarkdown shows measured idle counts per host and overall", () => {
    const T0 = 1_700_000_000_000;
    const MIN = 60_000;
    const mainModel = (host: string) => [
      { role: "main", host, model: null, effort: null, source: "read" },
    ];
    const run = (idx: number, host: string, idle: number | null) =>
      row(T0 + idx * 30 * MIN, "outcome", {
        schema: 3,
        summary: `Build run #${idx}.`,
        run: { parentSha: `${idx}`.repeat(40) },
        models: mainModel(host),
        time: {
          start: T0 + idx * 30 * MIN - 20 * MIN,
          end: T0 + idx * 30 * MIN,
          totalMinutes: 20,
          split: { agentWork: 10, tests: 4, lockWait: 0, ownerWait: 0, idle },
          activeSpans: [[T0, T0 + 20 * MIN]],
        },
        ending: "done",
        ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
      });
    const file = path.join(root, ".bkit", "stats-idle-hosts.jsonl");
    fs.writeFileSync(
      file,
      [run(1, "codex", 3), run(2, "codex", 4), run(3, "claude-code", null)].join("\n") + "\n",
    );

    const md = renderStatsMarkdown(runAnalysis([file]), "bkit stats", "header");
    // The overall count stays, and the same line names each host with its measured and total runs.
    expect(md).toContain("Idle measured on 2 of 3 split build runs");
    const idleLine = md.split("\n").find((l) => l.startsWith("Idle measured on"));
    expect(idleLine).toBeDefined();
    expect(idleLine).toMatch(/codex[^0-9]*2 of 2/);
    expect(idleLine).toMatch(/claude-code[^0-9]*0 of 1/);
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

  it("renderStatsMarkdown renders Manager unsticks table with effort and model before and after and omits it when zero episodes recorded", () => {
    const emptyPath = path.join(root, ".bkit", "empty-stats.jsonl");
    fs.writeFileSync(
      emptyPath,
      row(1_700_000_000_001, "outcome", {
        run: { parentSha: "a".repeat(40) },
      }) + "\n",
    );
    const emptyMd = renderStatsMarkdown(runAnalysis([emptyPath]), "bkit stats", "header");
    expect(emptyMd).not.toContain("### Manager unsticks");

    const statsPath = path.join(root, ".bkit", "stats.jsonl");
    fs.writeFileSync(
      statsPath,
      [
        row(1_700_000_000_010, "outcome", {
          run: { parentSha: "b".repeat(40) },
          unsticks: {
            episodes: 2,
            rows: 3,
            list: [
              {
                episode: "ep-1",
                commits: 2,
                effortBefore: "medium",
                effortAfter: "high",
                modelBefore: "claude-opus-4-7",
                modelAfter: "claude-opus-4-7",
              },
              {
                episode: "ep-2",
                commits: 1,
                effortBefore: "high",
                effortAfter: "xhigh",
                modelBefore: "gpt-5.4",
                modelAfter: "gpt-5.4",
              },
            ],
          },
        }),
        row(1_700_000_000_020, "outcome", {
          run: { parentSha: "c".repeat(40) },
          unsticks: {
            episodes: 1,
            rows: 1,
            list: [
              {
                episode: "ep-3",
                commits: 1,
                effortBefore: "medium",
                effortAfter: "high",
                modelBefore: "claude-opus-4-7",
                modelAfter: "claude-opus-4-7",
              },
            ],
          },
        }),
      ].join("\n") + "\n",
    );

    const md = renderStatsMarkdown(runAnalysis([statsPath]), "bkit stats", "header");
    expect(md).toContain("### Manager unsticks");
    const section = md.split("### Manager unsticks")[1]!.split(/\n##/)[0]!;
    expect(section).toContain(
      "| Effort before | Effort after | Model before | Model after | Episodes |",
    );
    expect(section).toContain("| medium | high | claude-opus-4-7 | claude-opus-4-7 | 2 |");
    expect(section).toContain("| high | xhigh | gpt-5.4 | gpt-5.4 | 1 |");
  });

  it("renderStatsMarkdown renders Test proof table with all 12 counters and omits it when zero runs carry testProof", () => {
    const emptyPath = path.join(root, ".bkit", "empty-test-proof.jsonl");
    fs.writeFileSync(
      emptyPath,
      row(1_700_000_000_001, "outcome", {
        run: { parentSha: "a".repeat(40) },
      }) + "\n",
    );
    const emptyMd = renderStatsMarkdown(runAnalysis([emptyPath]), "bkit stats", "header");
    expect(emptyMd).not.toContain("### Test proof");

    const statsPath = path.join(root, ".bkit", "test-proof-stats.jsonl");
    fs.writeFileSync(
      statsPath,
      row(1_700_000_000_030, "outcome", {
        run: { parentSha: "d".repeat(40) },
        build: {
          testProof: {
            unprovenInput: 4,
            replayAttempted: 3,
            replayRed: 2,
            replayRejectedFloor: 1,
            replaySkippedByReason: { "shared-stack": 1 },
            verdictReplayProven: 2,
            verdictHistoryEquivalent: 1,
            verdictOwnerRequired: 1,
            reviewerErrors: 2,
            hashDriftRefusals: 3,
            managerVerifiedClosures: 1,
            ownerWaivers: 1,
          },
        },
      }) + "\n",
    );

    const md = renderStatsMarkdown(runAnalysis([statsPath]), "bkit stats", "header");
    expect(md).toContain("### Test proof");
    const section = md.split("### Test proof")[1]!.split(/\n##/)[0]!;
    expect(section).toContain(
      "| Runs | Unproven | Attempted | Red | Rejected floor | Replay proven | History equivalent | Owner required | Reviewer errors | Hash drift refusals | Manager verified | Owner waivers | Skipped by reason |",
    );
    expect(section).toContain("| 1 | 4 | 3 | 2 | 1 | 2 | 1 | 1 | 2 | 3 | 1 | 1 | shared-stack=1 |");
  });
});
