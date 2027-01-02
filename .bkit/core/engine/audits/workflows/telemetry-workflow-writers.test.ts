/**
 * Workflow telemetry writers — the wiring half.
 *
 * Telemetry rows (`counter`, `outcome`) and `compliance` rows are written by
 * `bkit workflows close` (which grades the run through `bkit comply`'s grader
 * before its report). Those commands stamp the A2-mandatory
 * envelope (ts/kind/repo/bkitVersion/step), validate each row against the stats
 * schema, compute ship's size fields, and fail open with
 * `[bkit-telemetry] append failed` — all pinned in
 * commands/workflow/workflows-close.test.ts (`bkit workflows close`) and
 * commands/comply.test.ts.
 *
 * What stays here is the invariant that keeps those commands the ONLY writers:
 * a workflow that appends to `.bkit/stats.jsonl` itself bypasses the schema
 * check and the fail-open guard, and its rows drift from the command's the
 * moment either changes. Shell-side millisecond timestamps are banned for the
 * same reason they were before: `date +%s%3N` is GNU-only and prints a literal
 * `3N` on BSD/macOS.
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

const REPO_ROOT = path.resolve(__dirname, "../../../../..");
const WORKFLOWS_DIR = path.join(REPO_ROOT, ".bkit/core/workflows");

const WORKFLOW_FILES = fs
  .readdirSync(WORKFLOWS_DIR)
  .filter((f) => f.endsWith(".md"))
  .sort();

/** Every ```bash block body in a workflow. */
const bashBlocks = (content: string) =>
  [...content.matchAll(/```bash\n([\s\S]*?)```/g)].map((m) => m[1]!);

describe("workflows never write telemetry rows themselves", () => {
  it("enumerates the workflows (not vacuous)", () => {
    expect(WORKFLOW_FILES.length).toBeGreaterThanOrEqual(6);
  });

  for (const name of WORKFLOW_FILES) {
    const content = fs.readFileSync(path.join(WORKFLOWS_DIR, name), "utf-8");

    it(`${name}: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close`, () => {
      const writers = bashBlocks(content)
        .flatMap((b) => b.split("\n"))
        .filter((l) => /stats\.jsonl|>>\s*"?\$STATS\b/.test(l));
      expect(writers).toEqual([]);
    });

    it(`${name}: does NOT use the GNU-only date +%s%3N`, () => {
      expect(content).not.toContain("%3N");
    });
  }
});

/**
 * An invocation id handed to a subagent names that subagent: `status invocation
 * --agent=<name>` stamps `by.subagent` on the rows written with it, so the
 * ledger writer check reads them as the subagent's, not the orchestrator's.
 */
describe("an invocation id handed to a subagent names that subagent", () => {
  const handed: { name: string; line: string; agent: string }[] = [];
  for (const name of WORKFLOW_FILES) {
    const lines = fs.readFileSync(path.join(WORKFLOWS_DIR, name), "utf-8").split("\n");
    lines.forEach((line, i) => {
      if (!line.includes('"{BKIT}" status invocation')) return;
      const after = lines.slice(i + 1, i + 12);
      const invoke = after.findIndex((l) => /\*\*Subagent:\*\* Invoke `@[\w-]+`/.test(l));
      if (invoke === -1 || !(after[invoke + 1] ?? "").includes("{INVOCATION}")) return;
      const agent = /`@([\w-]+)`/.exec(after[invoke]!)![1]!;
      handed.push({ name, line, agent });
    });
  }

  it("finds the handed invocations (not vacuous)", () => {
    expect(handed.map((h) => h.agent)).toContain("bkit-plan-generate");
  });

  it.each(handed)("$name: the invocation for @$agent carries --agent=$agent", ({ line, agent }) => {
    expect(line).toContain(`--agent=${agent}`);
  });
});

/** Numbered sub-steps (`1. ...`, `2. ...`) inside the `## ` section matching `heading`. */
function sectionSubSteps(content: string, heading: RegExp): string[][] {
  const lines = content.split("\n");
  const start = lines.findIndex((l) => /^## /.test(l) && heading.test(l));
  if (start < 0) return [];
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => /^## /.test(l));
  const body = end < 0 ? rest : rest.slice(0, end);
  const subSteps: string[][] = [];
  for (const line of body) {
    if (/^\d+\.\s/.test(line)) subSteps.push([line]);
    else if (subSteps.length > 0) subSteps.at(-1)!.push(line);
  }
  return subSteps;
}

/** Whether `targetLine` is nested inside a `**If** \`TEST_ATTEMPT\`` guard in `subStepLines`. */
function isNestedUnderTestAttemptGuard(
  subStepLines: string[],
  targetPredicate: (l: string) => boolean,
): boolean {
  const header = subStepLines[0] ?? "";
  if (/^\d+\.\s+\*\*If\*\*\s+`TEST_ATTEMPT`/i.test(header)) return true;
  const guardLine = subStepLines.find((l) => /\*\*If\*\*\s+`TEST_ATTEMPT`/i.test(l));
  const targetLine = subStepLines.find(targetPredicate);
  if (guardLine === undefined || targetLine === undefined) return false;
  return targetLine.search(/\S/) > guardLine.search(/\S/);
}

/**
 * `ledgers append` refuses a decision row without `--invocation`, so every
 * dispatch of a subagent that writes decision rows must hand it an Invocation id.
 */
describe("a decision-writing subagent is handed an Invocation id", () => {
  it("every dispatch of a decision-writing subagent hands it an Invocation id", () => {
    const dispatch =
      /invoke `@(bkit-plan-generate|bkit-plan-update|bkit-debug-failure-remediate)`/i;
    const idRef = /invocation( id)?: `?\{[A-Z_]*INVOCATION\}/i;
    const dispatches = WORKFLOW_FILES.flatMap((name) => {
      const lines = fs.readFileSync(path.join(WORKFLOWS_DIR, name), "utf-8").split("\n");
      return lines
        .map((line, i) => ({
          at: `${name}:${i + 1}`,
          line,
          next: lines.slice(i + 1, i + 2).join(""),
        }))
        .filter((l) => dispatch.test(l.line));
    });
    const missing = dispatches
      .filter((d) => ![d.line, d.next].some((l) => idRef.test(l)))
      .map((d) => d.at);
    const seen = dispatches.length;
    expect(seen).toBeGreaterThan(0);
    expect(missing).toEqual([]);
  });

  it("build Step 14 mints the subagent invocation unconditionally outside the resume-only TEST_ATTEMPT guard", () => {
    const build = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf-8");
    const subSteps = sectionSubSteps(build, /Step 14 — Failure Remediate/);
    const isStep14Invocation = (l: string) =>
      /status invocation\b[^\n]*--step=build-failure-remediate[^\n]*--agent=bkit-debug-failure-remediate/.test(
        l,
      );
    const invIdx = subSteps.findIndex((s) => s.some(isStep14Invocation));
    const dispatchIdx = subSteps.findIndex((s) =>
      s.some((l) => l.includes("Invoke `@bkit-debug-failure-remediate`")),
    );
    expect(
      invIdx,
      "Step 14 mints status invocation for bkit-debug-failure-remediate",
    ).toBeGreaterThanOrEqual(0);
    expect(dispatchIdx, "Step 14 invokes @bkit-debug-failure-remediate").toBeGreaterThan(invIdx);
    expect(
      isNestedUnderTestAttemptGuard(subSteps[invIdx]!, isStep14Invocation),
      "status invocation must run unconditionally outside the resume-only TEST_ATTEMPT guard",
    ).toBe(false);
  });
});
