import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { runCommand } from "../lib";
import { COMMANDS } from "../registry";

const FID = "701-engine-work-build";
const MONTH = "202612";
const PLAN = `docs/plans/${MONTH}/${FID}-plan.md`;
const LOG = `docs/plans/${MONTH}/logs/${FID}`;
const REPORT = `${LOG}/build-challenge-1.md`;
const LOCATION = "src/a.ts:10";

const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

const git = (cwd: string, ...args: string[]) => {
  const result = spawnSync("git", args, { cwd, encoding: "utf8" });
  if (result.error || result.status !== 0) throw new Error(result.error?.message ?? result.stderr);
  return result.stdout.trim();
};
const write = (cwd: string, file: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
  fs.writeFileSync(path.join(cwd, file), body);
};

/** A checkout holding the plan, the source file the finding names and one challenge report. */
function repo() {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-challenge-int-")));
  dirs.push(cwd);
  git(cwd, "init", "-q", "-b", `feat/${FID}`);
  git(cwd, "config", "user.email", "test@example.invalid");
  git(cwd, "config", "user.name", "test");
  write(
    cwd,
    "package.json",
    JSON.stringify({ bkit: { workflows: { plan: { tasks: { maxPerGroup: 3 } } } } }),
  );
  write(cwd, "src/a.ts", "export const guard = 1;\n");
  write(
    cwd,
    PLAN,
    [
      "# Plan",
      "",
      "## Out of Scope",
      "",
      "| Excluded item | Why `Exempt` | Where it belongs |",
      "| --- | --- | --- |",
      "| Something else entirely | declared before work | `docs/elsewhere.md` |",
      "",
      "## Agent Execution Runbook",
      "",
      "<!-- bkit:group 1 start -->",
      "### TASK GROUP 1: The group",
      "",
      "<!-- bkit:task 1 start -->",
      "- [x] **TASK 1:** Guard the call.",
      "  - **UPDATE:** `guard` in `src/a.ts`: add the check",
      "  - **DONE WHEN:** the guard runs",
      "  - **TEST FIRST:**",
      "    - `src/a.test.ts` `guards the call` fails on the unguarded call",
      "<!-- bkit:task 1 end -->",
      "<!-- bkit:group 1 end -->",
      "",
    ].join("\n"),
  );
  write(
    cwd,
    REPORT,
    [
      "Verdict: CONCERNS",
      "Failures: 0",
      "",
      "<!-- verdict:end -->",
      "",
      "## Findings Log",
      "",
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** Odd retry path",
      `  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** \`${LOCATION}\` · **Goal:** out`,
      "  - **DONE WHEN:** the retry in `src/a.ts` stops after three tries",
      "  - **TEST FIRST:**",
      "    - `src/a.test.ts` `stops retrying` fails on the endless retry",
      "<!-- bkit:task 1 end -->",
      "",
    ].join("\n"),
  );
  git(cwd, "add", "-A");
  git(cwd, "commit", "-q", "-m", "init");
  return cwd;
}

async function run(cwd: string, argv: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand([...argv, "--json"], COMMANDS, {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

const deferralRows = (cwd: string): Record<string, unknown>[] =>
  fs
    .readFileSync(path.join(cwd, "docs/deferrals.jsonl"), "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line) as Record<string, unknown>);

describe("bkit challenge merge with the real ledger commands", () => {
  it("an out-of-goal row passes the ledger check and triage keeps it Exempt", async () => {
    const cwd = repo();
    const planBefore = fs.readFileSync(path.join(cwd, PLAN), "utf8");

    const merged = await run(cwd, [
      "challenge",
      "merge",
      `--report=${REPORT}`,
      `--plan=${PLAN}`,
      `--log=${LOG}`,
      "--round=1",
    ]);
    expect(merged.code).toBe(0);
    expect(merged.json).toMatchObject({ route: "none", appended: 0, outOfGoal: 1 });
    expect(fs.readFileSync(path.join(cwd, PLAN), "utf8")).toBe(planBefore);

    // The real merge appended the row to the ledger file.
    const rows = deferralRows(cwd);
    expect(rows).toHaveLength(1);
    const key = `${FID}-challenge-out-of-goal-src-a-ts-10-${createHash("sha256").update("Odd retry path").digest("hex").slice(0, 8)}`;
    expect(rows[0]).toMatchObject({
      kind: "deferral",
      key,
      reason: "out-of-goal",
      severity: "MEDIUM",
      by: { workflow: "build", step: "build-challenge" },
    });

    // The real ledger check finds the key on disk.
    write(
      cwd,
      "check-plan.md",
      `# Plan\n\n## Architecture & Component Changes\n\n**Ledger rows:** \`${key}\`\n`,
    );
    const checked = await run(cwd, ["ledgers", "check", `--root=${cwd}`, "--plan=check-plan.md"]);
    expect(checked.code).toBe(0);
    expect(checked.json).toEqual({ plan: "check-plan.md", keys: [key], missing: [] });

    // The row names an existing in-scope path and no Out of Scope declaration, so the four
    // tests would all hold: only the writer step keeps it Exempt.
    const triaged = await run(cwd, [
      "ledgers",
      "triage",
      `--root=${cwd}`,
      `--fid=${FID}`,
      `--plan=${PLAN}`,
    ]);
    expect(triaged.code).toBe(0);
    expect(triaged.json).toMatchObject({ total: 1, written: 0 });
    expect(
      triaged.json.rows.map((x: { key: string; bucket: string }) => [x.key, x.bucket]),
    ).toEqual([[key, "Exempt"]]);
    expect(deferralRows(cwd)).toHaveLength(1);
  });

  it("steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend", async () => {
    const cwd = repo();
    const STATUS = `${LOG}/status.jsonl`;
    write(
      cwd,
      STATUS,
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
    );
    /** A report with one in-goal HIGH finding at each location, as the reviewer writes it. */
    const reportOf = (locations: string[]) =>
      [
        "Verdict: CONCERNS",
        "Failures: 0",
        "",
        "<!-- verdict:end -->",
        "",
        "## Findings Log",
        "",
        ...locations.flatMap((location, i) => [
          `<!-- bkit:task ${i + 1} start -->`,
          `- [ ] **TASK ${i + 1}:** Defect at ${location}`,
          `  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** \`${location}\` · **Goal:** in`,
          `  - **DONE WHEN:** the defect at ${location} is gone`,
          "  - **TEST FIRST:**",
          `    - \`src/a.test.ts\` \`guards ${location}\` fails on the defect`,
          `<!-- bkit:task ${i + 1} end -->`,
          "",
        ]),
      ].join("\n");
    const finish = (round: number) =>
      run(cwd, [
        "steps",
        "finish",
        `--file=${STATUS}`,
        "--workflow=build",
        "--step=build-challenge",
        "--attempt=1",
        `--field=round=${round}`,
        "--agent=bkit-build-challenge-1",
        `--artifact=${REPORT}`,
        "--commit=none",
      ]);

    // Round 1 reports two in-goal findings; round 2 overwrites the report with two others.
    write(cwd, REPORT, reportOf(["src/a.ts:10", "src/a.ts:20"]));
    const first = await finish(1);
    expect(first.code).toBe(0);
    expect(first.json.row.challengeFindings).toHaveLength(2);
    write(cwd, REPORT, reportOf(["src/b.ts:10", "src/b.ts:20"]));
    const second = await finish(2);
    expect(second.code).toBe(0);

    const merged = await run(cwd, [
      "challenge",
      "merge",
      `--report=${REPORT}`,
      `--plan=${PLAN}`,
      `--log=${LOG}`,
      "--round=2",
    ]);
    expect(merged.code).toBe(0);
    expect(merged.json).toMatchObject({
      route: "pause",
      trend: "stuck",
      inGoalCounts: "2->2",
      appended: 2,
    });
  });
});
