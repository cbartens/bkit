// audits/workflows/ci-dispatch-gate-alignment.test.ts — workflow-side wiring of the
// CI-Dispatch Gate and of ship's own re-validate poll.
//
// The gate itself — poll, one clean re-trigger, the four outcomes, every
// unresolved sub-reason (retrigger-suppressed, ci-declared-no-run,
// gh-error), the agent turn-loop hand-off, the capstone namespace, the
// auto-route suffix from `--label`, the local verdict row, and "nothing is
// pushed after the verdict" — is `bkit runs dispatch`, covered in
// commands/workflow/runs.test.ts. Ship's probe-first re-validate is `bkit runs
// revalidate`, covered there too. What stays here is what the workflows must
// do around them:
//   - build and debug each run the gate after their last push, with labels
//     re-read from the tracker and the row's file and step named;
//   - nothing is committed or pushed after the gate in its block (KN-11);
//   - ship stays out of the gate, re-validates through `runs revalidate`, and
//     bounds a gate-refusal re-entry.

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";
import { getWorkflowsRoot } from "../../shared/package-roots";

const WORKFLOWS_DIR = getWorkflowsRoot();

function readWorkflow(name: string): string {
  return fs.readFileSync(path.join(WORKFLOWS_DIR, name), "utf-8");
}

const buildMd = readWorkflow("bkit-build.md");
const debugMd = readWorkflow("bkit-debug.md");
const shipMd = readWorkflow("bkit-ship.md");

/** Fenced bash bodies, `\`-continuations joined so one command is one line. */
function fences(content: string): string[] {
  return [...content.matchAll(/^[ \t]*```bash\n([\s\S]*?)^[ \t]*```/gm)].map((m) =>
    m[1]!.replace(/\\\n\s*/g, " "),
  );
}

const allDispatchFences = (md: string) =>
  fences(md).filter((f) => /"\{BKIT\}" runs dispatch\b/.test(f));
/** The PR-mode gate; debug's `--sha` gate for a run in place on `dev` is `devDispatchFences`. */
const dispatchFences = (md: string) => allDispatchFences(md).filter((f) => !/--sha[= ]/.test(f));
const devDispatchFences = (md: string) => allDispatchFences(md).filter((f) => /--sha[= ]/.test(f));

function debugStep(number: number): string {
  const headings = [...debugMd.matchAll(/^## .*Step (\d+) —[^\n]*$/gm)];
  const index = headings.findIndex((match) => Number(match[1]) === number);
  const start = headings[index]?.index;
  if (start === undefined) throw new Error(`Missing debug step ${number}`);
  return debugMd.slice(start, headings[index + 1]?.index ?? debugMd.length);
}

describe("selected CI evidence routing", () => {
  it("requires main branch selected CI proof at the held pushed commit before success", () => {
    const close = debugStep(11);
    expect(close).toMatch(/`BRANCH` = `dev` \*\*or\*\* `main`[^\n]*`\{PR_OPEN\}` = 0/);
    expect(close).toMatch(/`BRANCH` = `dev` \*\*or\*\* `main`[^\n]*`TRIGGER_PR` = 0/);
    const guard = close.match(/^7\. \*\*Run only if\*\*[^\n]+/m)?.[0];
    expect(guard).toMatch(/\*\*or\*\* CI is selected/);
    const push = fences(close).find((body) =>
      /branches push --mode=feature --require-ci\s*\n/.test(body),
    );
    expect(push).toBeDefined();
    expect(close.slice(0, close.indexOf("7. **Run only if**"))).toMatch(
      /hold `sha` as `VERIFY_HEAD`/,
    );
    const proof = close.slice(close.indexOf("With a saved CI selection, require fail-then-pass"));
    expect(proof).toMatch(
      /`VERIFY_HEAD`[^\n]*(?:empty|not held|missing)[^\n]*\*\*Failure Path\*\*/,
    );
    expect(proof).toMatch(/runs wait --head="\{VERIFY_HEAD\}"/);
    expect(proof).toMatch(/runs gate --head="\{VERIFY_HEAD\}"[^\n]*--ci-selection-file=/);
    expect(proof.indexOf('runs gate --head="{VERIFY_HEAD}"')).toBeLessThan(proof.indexOf("10."));
  });

  it("routes selected evidence through context diagnosis and generation-scoped fixes", () => {
    const setup = debugStep(1) + debugStep(2);
    expect(setup).toMatch(/workflows start[^\n]*--workflow=debug/);
    expect(setup).toMatch(/runs locate\b/);
    expect(setup).toMatch(/status meta[^\n]*--ci-selection-file=/);
    expect(debugMd.slice(0, debugMd.indexOf("## "))).toMatch(/(?:selection|evidence)[\s\S]*resum/i);
    expect(debugStep(4)).toMatch(/context fetch[^\n]*--ci-selection-file=/);
    expect(debugStep(3)).toContain("--ci-run");
    expect(debugStep(3)).toContain("--ci-url");
    expect(debugStep(3)).toMatch(/source[\s\S]*local[\s\S]*clamp|clamp[\s\S]*source[\s\S]*local/i);
    for (const step of [6, 7, 8]) {
      expect(debugStep(step)).toMatch(/steps finish[^\n]*--field=ciGeneration=/);
    }
    const gate3 = debugStep(3).split("### 🔒 Gate 3")[1];
    expect(gate3).not.toMatch(/fail-then-pass/i);
    expect(debugStep(11)).toMatch(/fail-then-pass/i);
  });

  it("honors CI reproduction before remediation and blocks unreproduced failures", () => {
    expect(debugStep(4)).toMatch(/ciReproduced|CI_REPRODUCED/);
    expect(debugStep(4)).toMatch(/REPRO[\s\S]*Step 5/);
    expect(debugStep(5)).toMatch(/steps finish[^\n]*--field=ciGeneration=/);
    // The CI YES branch routes in the sub-bullets right under it.
    expect(debugStep(5)).toMatch(
      /YES[^\n]*(?:CI|ci)[^\n]*:\n(?: {5,}- [^\n]*\n)*? {5,}- [^\n]*`DEBUG_MODE` = SOAK → Step 8/,
    );
    expect(debugStep(5)).toMatch(
      /YES[^\n]*(?:CI|ci)[^\n]*:\n(?: {5,}- [^\n]*\n)*? {5,}- \*\*Else\*\* → Step 6/,
    );
    expect(debugStep(5)).toMatch(/NO[^\n]*(?:CI|ci)[^\n]*(?:Failure Path|STOP|blocker)/);
    expect(debugStep(5)).toMatch(/`REPRODUCED` = YES → Step 3/);
    expect(debugStep(4)).not.toMatch(/(?:CI|ci)[^\n]*REPRO[^\n]*(?:false|FALSE)/);
  });

  it("retains original and verifying run identities through close and auto handoff", () => {
    const auto = readWorkflow("bkit-auto.md");
    const invocation = auto.split("\n").find((line) => /\/bkit-debug\s/.test(line));
    expect(invocation).toMatch(/\{RUN_URL\}|actions\/runs\/\{RUN_ID\}/);
    const close = debugStep(11);
    expect(close).toContain("VERIFY_RUN_ID");
    expect(close).toContain("VERIFY_RUN_URL");
    expect(close).toMatch(/CI_RUN_ID|CI_RUN_URL|ciRun/);
    expect(close).toMatch(/runs gate[^\n]*--ci-selection-file=/);
    expect(close).toMatch(/runs gate[^\n]*--head=/);
    expect(debugMd.slice(debugMd.indexOf("## 🤖 Step 11"))).toMatch(/original[\s\S]*verif/i);
  });
});

// ---------------------------------------------------------------------------
// 1. Build and debug run the gate, once each, and record its verdict locally
// ---------------------------------------------------------------------------
describe.each([
  ["bkit-build.md", buildMd],
  ["bkit-debug.md", debugMd],
] as const)("%s — CI-Dispatch gate wiring", (name, md) => {
  it("runs bkit runs dispatch in exactly one PR-mode block", () => {
    // Debug's PR-mode close and its created-PR path share one block; its run in place
    // on dev has its own `--sha` block, pinned in the dev section below.
    expect(dispatchFences(md)).toHaveLength(1);
  });

  it("passes the re-read labels, so the re-trigger subject carries the auto-route suffix", () => {
    const f = dispatchFences(md)[0]!;
    expect(f, name).toMatch(/"\{BKIT\}" runs dispatch [^\n]*\{LABEL_FLAGS\}/);
    expect(f).not.toContain("--auto-route-suffix");
  });

  it("passes the held PR number, so a runtime without gh never needs it to find the PR", () => {
    // Without --pr, runs dispatch asks gh for the PR and exits 80 before it
    // resumes from the turn loop's saved polls, so every re-entry exits 80 again.
    const f = dispatchFences(md)[0]!;
    expect(f).toMatch(/"\{BKIT\}" runs dispatch [^\n]*--pr="?\{PR_NUMBER\}"?/);
  });

  it("passes the run's invocation, without which runs dispatch refuses to start", () => {
    const f = dispatchFences(md)[0]!;
    expect(f).toMatch(/"\{BKIT\}" runs dispatch [^\n]*--invocation="\{INVOCATION\}"/);
  });

  it("names the status file and the step whose row records the ciDispatch verdict", () => {
    const f = dispatchFences(md)[0]!;
    expect(f).toMatch(/"\{BKIT\}" runs dispatch [^\n]*--file="\{STATUS\}"/);
    expect(f).toMatch(/"\{BKIT\}" runs dispatch [^\n]*(--step=[a-z-]+|\{DISPATCH_ROW\})/);
    expect(f).not.toMatch(/steps done [^\n]*ciDispatch/);
  });

  it("never commits or pushes after the gate — the verdict stays local (KN-11)", () => {
    const f = dispatchFences(md)[0]!;
    const after = f.slice(f.indexOf('"{BKIT}" runs dispatch'));
    expect(after).not.toMatch(/\bgit\s+(-C\s+"[^"]+"\s+)?(push|commit)\b/);
    expect(after).not.toMatch(/"\{BKIT\}" (branches push|ledgers commit)\b/);
    expect(after).not.toMatch(/--commit=(?!none)/);
  });

  it("the push the gate polls refuses a skip-CI HEAD (--require-ci)", () => {
    // A `[skip ci]` HEAD would fire no run, so the gate would only ever see
    // its own suppression.
    expect(
      fences(md).some((f) => /"\{BKIT\}" branches push --mode=feature [^\n]*--require-ci/.test(f)),
    ).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// 2. Ship has NO CI-Dispatch gate
// ---------------------------------------------------------------------------
describe("bkit-ship.md — no CI-Dispatch gate", () => {
  it("never calls bkit runs dispatch", () => {
    expect(shipMd).not.toMatch(/"\{BKIT\}" runs dispatch\b/);
  });
});

// ---------------------------------------------------------------------------
// 3. Ship Step 9 re-validates through `bkit runs revalidate`
//
// Step 9 can FOLLOW a head move (Path B's local merge of origin/dev, pushed
// plain) whose `[skip ci]` commits fired no run, so the command probes first and
// dispatches only when none is present; it probes at VALIDATED_HEAD, not the PR head (ship's own
// `[skip ci]` bookkeeping commit never gets a run). All of that is pinned in
// commands/workflow/runs.test.ts; here: the workflow hands it what it needs.
// ---------------------------------------------------------------------------
describe("bkit-ship.md — Step 9 re-validates through runs revalidate", () => {
  const step9 = fences(shipMd).find((f) => /"\{BKIT\}" runs revalidate\b/.test(f));

  it("runs it once, with the entry head, the code head, the branch and the status file", () => {
    expect(step9, "Step 9 runs revalidate block not found").toBeDefined();
    for (const flag of [
      '--pr="{PR_NUMBER}"',
      '--entry-head="{ENTRY_HEAD}"',
      '--code-head="{CODE_HEAD}"',
      '--branch="{SHIP_BRANCH}"',
      '--file="{STATUS}"',
      '--reason="{REVALIDATE_REASON}"',
    ]) {
      expect(step9!).toContain(flag);
    }
    expect(fences(shipMd).filter((f) => /"\{BKIT\}" runs revalidate\b/.test(f))).toHaveLength(1);
  });

  it("dispatches only through the command — no hand-rolled gh workflow run anywhere", () => {
    expect(shipMd).not.toMatch(/gh workflow run\b/);
  });

  it("never names a hard-coded ci.yml (the CI file comes from bkit.testing.ciWorkflow)", () => {
    expect(shipMd).not.toMatch(/\bci\.yml\b/);
  });

  it("keeps ship free of the gate's outcome vocabulary (probe is never a pass condition)", () => {
    expect(shipMd).not.toContain('"self-healed"');
    expect(shipMd).not.toContain('"no-ci"');
  });
});

// ---------------------------------------------------------------------------
// 4. Step 10 gate refusal re-enters Step 9 as a POLL, and is bounded.
//
// Codes 10/11/14/17 route back to Step 9 with REVALIDATE_REASON = gate-refusal,
// which makes `runs revalidate` poll even at an unchanged head — for code 10 an
// unbounded loop otherwise, with nothing in it able to change the gate's answer.
// ---------------------------------------------------------------------------
describe("bkit-ship.md — Step 10 gate-refusal re-entry is a bounded poll", () => {
  const step10 = shipMd.split(/^## .*Step 10 —/m)[1]!.split(/^## /m)[0]!;
  /** The line of each `**If**` arm that routes on the printed `next` = `value`. */
  const armsOn = (value: string) =>
    step10
      .split("\n")
      .filter((line) =>
        new RegExp(`\\*\\*If\\*\\*.*\`(?:next|MERGE_NEXT)\`.*(?<![\\w-])${value}(?![\\w-])`).test(
          line,
        ),
      );

  it("a refusal re-enters Step 9 as gate-refusal", () => {
    // `runs gate` prints the reason (runs.test.ts); ship holds it and follows the route.
    expect(step10).toMatch(/`revalidateReason`[^\n]*REVALIDATE_REASON/);
    expect(armsOn("step-9").length).toBeGreaterThan(0);
  });

  it("re-validate sits after the deferred sweep and the bookkeeping commit, before the merge gate", () => {
    // The refusal route jumps straight to Step 9, so the sweep and the
    // bookkeeping commit stay first-pass-only.
    const order = [
      /^## .*Step \d+ — Deferred Sweep$/m,
      /^## .*Step \d+ — Commit \+ Push Bookkeeping$/m,
      /^## .*Step \d+ — Re-validate$/m,
      /^## .*Step \d+ — Merge Gate/m,
    ];
    const idx = order.map((h) => shipMd.search(h));
    expect(
      idx.every((i) => i > -1),
      `missing heading in ${JSON.stringify(idx)}`,
    ).toBe(true);
    expect([...idx].sort((a, b) => a - b)).toEqual(idx);
  });

  it("bounds the re-entry by bkit.workflows.ship.merge through the printed next route, never a local value", () => {
    expect(shipMd).toContain("bkit.workflows.ship.merge");
    expect(armsOn("step-9").length).toBeGreaterThan(0);
    expect(armsOn("ask").length).toBeGreaterThan(0);
    expect(shipMd).not.toMatch(/counters route --name=MERGE_ATTEMPT/);
    expect(shipMd).not.toMatch(/^\s*MERGE_ATTEMPT=/m);
  });

  it("one count covers refusals and failed merges: the workflow holds no routing block of its own", () => {
    // Both row types are counted by `routeShipMergeAttempt` (counters.test.ts).
    const blocks = fences(shipMd).filter((f) =>
      /"\{BKIT\}" counters route --name=MERGE_ATTEMPT\b/.test(f),
    );
    expect(blocks, "MERGE_ATTEMPT routing blocks").toEqual([]);
    // Every call that can refuse hands the engine the log it counts from.
    const gate = /"\{BKIT\}" runs gate\b/;
    for (const [source, command, flag, count] of [
      [shipMd, /"\{BKIT\}" runs revalidate\b/, '--file="{STATUS}"', 1],
      [step10, gate, '--record="{STATUS}"', 2],
      [shipMd, /"\{BKIT\}" prs merge\b/, '--file="{STATUS}"', 2],
    ] as const) {
      const calls = fences(source).filter((f) => command.test(f));
      expect(calls, String(command)).toHaveLength(count);
      for (const call of calls) expect(call).toContain(flag);
    }
    // The one gate call outside Step 10 reads the squash commit's CI after the merge.
    const outside = fences(shipMd)
      .filter((f) => gate.test(f))
      .filter((f) => !fences(step10).includes(f));
    expect(outside, "runs gate outside Step 10").toHaveLength(1);
    expect(outside[0]).toContain("--capstone-only");
    expect(outside[0]).toContain('--record="{STATUS}"');
    expect(shipMd).not.toMatch(/MERGE_ATTEMPT=\$|\bjq\b[^\n]*ship-gate-refusal/);
  });
});

// ---------------------------------------------------------------------------
// 5. Debug's close decides PR-creation from LIVE PR state, not Step-1 PUSH_MODE
//
// `PUSH_MODE` is written once at Step 1: it cannot see a PR opened mid-run and
// drifts under context compaction. The close probes `bkit prs probe` and sets
// `TRIGGER_PR` from the answer, adopts a PR that appeared with
// `bkit prs open --existing=reuse`, and runs the gate on every feature-branch
// close so a missing run trips the Failure Path instead of passing silently.
// ---------------------------------------------------------------------------
/** True for a fence that runs `bkit prs probe` against the close branch. */
function isBranchProbe(fence: string): boolean {
  return /"\{BKIT\}" prs probe\b/.test(fence) && /--head="?\{BRANCH\}"?/.test(fence);
}

describe("bkit-debug.md — close decides from live PR state", () => {
  it("probes the live PR for the close branch on any base, before the close commit", () => {
    const blocks = fences(debugMd);
    const probeAt = blocks.findIndex(isBranchProbe);
    expect(probeAt, "close `bkit prs probe` block not found").toBeGreaterThan(-1);
    // A PR into another base must read as open, or `prs open --existing=reuse` opens a second.
    expect(blocks[probeAt]!).not.toContain("--base");
    const closeAt = blocks.findIndex((f) => /"\{BKIT\}" workflows close\b/.test(f));
    expect(closeAt).toBeGreaterThan(probeAt);
  });

  it("adopts a PR opened mid-run instead of blind-creating", () => {
    const open = fences(debugMd).find((f) => /"\{BKIT\}" prs open\b/.test(f));
    expect(open, "close `bkit prs open` block not found").toBeDefined();
    expect(open!).toContain("--existing=reuse");
  });

  it("sets TRIGGER_PR from {PR_OPEN}, never from the Step-1 PUSH_MODE", () => {
    const start = debugMd.indexOf("Set `TRIGGER_PR`");
    expect(start, "TRIGGER_PR decision block not found").toBeGreaterThan(-1);
    const block = debugMd.slice(start, start + 400);
    expect(block).toContain("`{PR_OPEN}` = 1");
    expect(block).not.toContain("`PUSH_MODE` = PR");
    expect(block).not.toContain("`PUSH_MODE` = LOCAL");
  });

  it("runs the CI-Dispatch gate on every feature-branch close", () => {
    expect(debugMd).toMatch(/\*\*Run only if\*\* `\{PR_OPEN\}` = 1 \*\*or\*\* `TRIGGER_PR` = 1/);
  });
});

// ---------------------------------------------------------------------------
// 6. Debug Step 11 on `dev`: a run in place pushes its own commits, then dispatches,
//    waits for and gates the dev CI run at the pushed sha before it releases the lock.
//
// The commands behind each call are covered in commands/workflow/runs.test.ts and
// branches.test.ts; here: the close wires them in the order the record depends on.
// ---------------------------------------------------------------------------
describe("bkit-debug.md — Step 11 on dev", () => {
  const start = debugMd.indexOf("## 🤖 Step 11 — Close Workflow");
  const step11 = debugMd.slice(start, debugMd.indexOf("### 🔒 Gate 11", start));
  const step11Fences = fences(step11);
  const at = (re: RegExp) => step11Fences.findIndex((f) => re.test(f));
  const releaseFences = step11Fences.flatMap((f, i) =>
    /"\{BKIT\}" locks release\b/.test(f) ? [i] : [],
  );
  const refusalRoute = step11
    .split("\n")
    .find((l) => l.includes("exit 8") && l.includes("exit 11"));

  it("debug Step 11 on dev waits for and gates the dev CI run", () => {
    const wait = at(/"\{BKIT\}" runs wait --head="?\{DEV_SHA\}"? --branch=dev --until=completed/);
    const gate = at(/"\{BKIT\}" runs gate --head="?\{DEV_SHA\}"?[^\n]*--capstone-only/);
    expect(wait, "no runs wait --head --until=completed block").toBeGreaterThan(-1);
    expect(gate, "no runs gate --capstone-only block").toBeGreaterThan(wait);
  });

  it("debug Step 11 on dev dispatches by pushed sha", () => {
    const dev = devDispatchFences(step11);
    expect(dev, "no runs dispatch --sha block").toHaveLength(1);
    expect(dev[0]!).toMatch(/"\{BKIT\}" runs dispatch [^\n]*--sha="?\{DEV_SHA\}"?/);
    expect(dev[0]!).not.toMatch(/--pr[= ]/);
    // The sha is the push's own `sha`, never a local HEAD (an own-commit push lands copies).
    expect(step11).toContain("hold `sha` as `DEV_SHA`");
    expect(step11).not.toContain("git rev-parse HEAD");
    expect(at(/"\{BKIT\}" branches push --mode=dev\b/)).toBeGreaterThan(-1);
  });

  it("debug Step 11 on dev pushes its own record and re-holds the dispatched head", () => {
    // The push selects the run's record by FID, not by the branch (two runs can share `dev`).
    expect(at(/"\{BKIT\}" branches push --mode=dev --require-ci --fid=\{FID\}/)).toBeGreaterThan(
      -1,
    );
    expect(step11).toMatch(/exit 20 \(the run's record is gone, nothing pushed\)/);
    // A re-trigger commit lands a new sha: the wait and gate follow the dispatch's printed head.
    expect(step11).toContain('`--sha="{DEV_SHA}"` re-held from each printed `head`');
  });

  it("debug Step 11 on dev releases the lock after the CI wait", () => {
    const push = at(/"\{BKIT\}" branches push --mode=dev\b/);
    const wait = at(/"\{BKIT\}" runs wait --head=/);
    expect(push).toBeGreaterThan(-1);
    expect(wait).toBeGreaterThan(push);
    // The dev push block holds no release; one release follows the wait.
    expect(step11Fences[push]!).not.toContain("locks release");
    expect(
      releaseFences.some((i) => i > wait),
      "no locks release after runs wait",
    ).toBe(true);
  });

  it("debug Step 11 on dev records the close against the pushed sha", () => {
    expect(step11).toMatch(/`BRANCH` = `dev` → `\{CLOSE_PARENT\}` = `\{DEV_SHA\}`/);
    const record = at(/"\{BKIT\}" steps done [^\n]*--parent-sha=\{CLOSE_PARENT\}/);
    const audit = at(/"\{BKIT\}" prs transport-row [^\n]*--sha=\{CLOSE_PARENT\}/);
    expect(record).toBeGreaterThan(-1);
    expect(audit).toBeGreaterThan(-1);
  });

  it("debug Step 11 on dev routes a red run to the Failure Path", () => {
    const after = step11.slice(step11.indexOf('"{BKIT}" runs wait --head='));
    const route = after.split("\n").find((l) => l.includes("`conclusion` != `success`"));
    expect(route, "no red-conclusion route after runs wait").toBeDefined();
    expect(route).toContain("**Failure Path**");
  });

  it("debug Step 11 on dev sends a refused push or a replay conflict to the Failure Path", () => {
    expect(refusalRoute, "no push-refusal route").toBeDefined();
    expect(refusalRoute).toContain("**Failure Path**");
  });
});
