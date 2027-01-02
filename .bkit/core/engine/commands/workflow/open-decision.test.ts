import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import {
  approvedPlanReviewSensitiveChanges,
  OWNER_ONLY_PROTECTED_PATH,
  PROVENANCE_VERSION,
  checkProblem,
  decisionHeader,
  decisionItems,
  gateRerun,
  hasOwnerPlanReview,
  isPauseSettled,
  itemProblem,
  loopAutoStopped,
  newPauseProblem,
  openDecision,
  openTakeoverGroups,
  optionAnswer,
  parseDecisionItems,
  parseUnprovenTitle,
  pauseStatus,
  pendingTakeoverGroups,
  planReviewSensitiveChanges,
  planUntickedSensitiveChanges,
  resolveGroupStartSha,
  settledPause,
  skipProblem,
  sourceChangedSinceVerify,
  statusOf,
  suppressedPlanReviewFiles,
  undecidedBesidesLoop,
  unprovenProofCheck,
  whoMayAnswer,
} from "./open-decision.js";
import { actionHash } from "../../ledgers/status.js";
import { extractSensitiveChanges } from "./plan-blocks.js";
import { blockHash } from "./test-identity.js";

const tmpDirs: string[] = [];

/** The `questionHash` of a plan review's `Q1`: the text shown, up to its first option or meta line at column 0. */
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
function countedTestPause(text: string) {
  const f = pauseDir(text.replace("Status: OPEN", "Question: CHALLENGE"));
  fs.writeFileSync(
    path.join(f.logDir, "status.jsonl"),
    `${JSON.stringify({ type: "decision-counts", workflow: "build", file: f.rel, at: "2026-11-01T00:00:00Z" })}\n`,
  );
  return f;
}
it("openDecision parses Holistic attempt from a holistic pause header for gateRerun resume", () => {
  const f = countedTestPause(
    `Status: OPEN\nFrom: holistic\nHolistic attempt: 3\n\n**Q1 — Gap:** accept?\nA) Accept — accept\nB) Fix now — repair\nRecommended: A) Accept — minor\n`,
  );
  expect(openDecision(f.logDir, f.tree, "build", 1)).toMatchObject({
    from: "holistic",
    holisticAttempt: 3,
  });
});

it("openDecision preserves same-attempt holistic pauses and same-second headerless pauses", () => {
  for (const attempt of [1, 2]) {
    const f = countedTestPause(
      `Status: OPEN\nFrom: holistic\nHolistic attempt: 2\n\n**Q1 — Gap:** accept?\nA) Accept — accept\nB) Fix now — repair\nRecommended: A) Accept — minor\n`,
    );
    fs.appendFileSync(
      path.join(f.logDir, "status.jsonl"),
      `${JSON.stringify({ type: "step-done", workflow: "build", step: "build-plan-verify-holistic", status: "DONE", at: "2026-11-01T00:01:00Z", parentSha: "a".repeat(40), artifacts: [], attempt })}\n`,
    );
    expect(openDecision(f.logDir, f.tree, "build", 1)).not.toBeNull();
    fs.appendFileSync(
      path.join(f.logDir, "status.jsonl"),
      `${JSON.stringify({ type: "step-done", workflow: "build", step: "build-plan-verify-holistic", status: "DONE", at: "2026-11-01T00:02:00Z", parentSha: "a".repeat(40), artifacts: [], attempt: 3 })}\n`,
    );
    expect(openDecision(f.logDir, f.tree, "build", 1)).toBeNull();
  }
  const f = countedTestPause(
    `Status: OPEN\nFrom: verify\nGroup: 1\n\n**Q1 — Gap:** accept?\nA) Accept — accept\nB) Fix now — repair\nRecommended: A) Accept — minor\n`,
  );
  const second = Math.floor(
    fs.statSync(path.join(f.logDir, "build-decision-1-1.md")).mtimeMs / 1000,
  );
  fs.writeFileSync(
    path.join(f.logDir, "status.jsonl"),
    `${JSON.stringify({ type: "decision-counts", workflow: "build", file: f.rel, at: new Date(second * 1000).toISOString() })}\n${JSON.stringify({ type: "step-done", workflow: "build", step: "build-plan-verify", status: "DONE", at: new Date(second * 1000).toISOString(), parentSha: "a".repeat(40), artifacts: [], group: 1 })}\n`,
  );
  expect(openDecision(f.logDir, f.tree, "build", 1)).not.toBeNull();
});
afterEach(() => {
  for (const d of tmpDirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

/** The orchestrator's decision file: its header, no `Status`, `Source changed` or `Gate`, and its questions from Q2. */
const orchestratorFile = (o: { answer?: string | null; from?: string } = {}) =>
  [
    "Question: CHALLENGE",
    `From: ${o.from ?? "verify"}`,
    "Group: 1",
    `${o.from === "holistic" ? "Holistic" : "Verify"} attempt: 1`,
    "",
    "**Q2 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
    "A) Accept — the item is recorded as accepted",
    "B) Fix now — a fix task is added to the plan",
    "Recommended: A) Accept — the caller already caps it",
    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
    ...(o.answer === null || o.answer === undefined ? [] : [`Decision: ${o.answer}`]),
    "",
  ].join("\n");

/** A log folder holding `build-decision-1-1.md`. */
function pauseDir(orchestrator: string) {
  const tree = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-open-decision-"));
  tmpDirs.push(tree);
  const logDir = path.join(tree, "logs");
  fs.mkdirSync(logDir);
  fs.writeFileSync(path.join(logDir, "build-decision-1-1.md"), orchestrator);
  const rel = "logs/build-decision-1-1.md";
  const read = (r: string) => {
    const f = path.join(tree, r);
    return fs.existsSync(f) ? fs.readFileSync(f, "utf-8") : null;
  };
  return { tree, logDir, rel, read };
}

const ROW_FILE = "logs/build-decision-1-1.md";
/** The loop question a `decision-counts` row holds. */
const LOOP_QUESTION = {
  title: "Verify",
  options: ["Try again", "Decide"],
  recommended: "Decide",
  reason: "another round is unlikely to help",
};
const statusRow = (type: string, o: Record<string, unknown>) => ({
  type,
  workflow: "build",
  at: "2026-11-01T00:00:00Z",
  file: ROW_FILE,
  ...o,
});
/** The `decision-counts` row `decisions counts` appends for the pause above. */
const countsRow = (o: Record<string, unknown> = {}) =>
  statusRow("decision-counts", { sourceChanged: false, gate: "FAIL", loop: LOOP_QUESTION, ...o });
/** A `decision-answer` row for question `q`. */
const answerRow = (q: number, answer: string, o: Record<string, unknown> = {}) =>
  statusRow("decision-answer", { q, answer, by: "owner", ...o });
/**
 * Run 1's `workflow-started` row. `marked` = it carries `decisionLayout: "rows"`, which this
 * engine writes; without it, the run started before the marker existed.
 */
const startRow = (marked: boolean) => ({
  type: "workflow-started",
  workflow: "build",
  at: "2026-10-31T00:00:00Z",
  ...(marked ? { decisionLayout: "rows" } : {}),
});
/** A log folder holding `build-decision-1-1.md` and the run's `status.jsonl` with `rows`. */
function rowDir(orchestrator: string, rows: object[]) {
  const dir = pauseDir(orchestrator);
  fs.writeFileSync(
    path.join(dir.logDir, "status.jsonl"),
    rows.map((r) => JSON.stringify(r)).join("\n") + "\n",
  );
  return dir;
}

/** A pause file: its header lines, the loop question when `loop` is given, then one gap item. */
const pause = (o: { headers: string[]; loop?: string | null; answer?: string | null }) =>
  [
    ...o.headers,
    "",
    ...(o.loop === undefined
      ? []
      : [
          "## Progress",
          "",
          "**Q1 — Verify loop:** decide the items below instead of another round?",
          "A) Try again — another fix round runs",
          "B) Decide — the questions below are asked instead of another round",
          "Recommended: B) Decide — another round is unlikely to help",
          ...(o.loop === null ? [] : [`Decision: ${o.loop}`]),
          "",
        ]),
    "**Q2 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
    "A) Accept — the item is recorded as accepted",
    "B) Fix now — a fix task is added to the plan",
    "Recommended: A) Accept — the caller already caps it",
    ...(o.answer === null ? [] : [`Decision: ${o.answer ?? "Accept — the caller caps it"}`]),
    "",
  ].join("\n");

const SETTLED = ["Status: DECIDED", "From: verify", "Group: 1", "Source changed: false"];

describe("decision file readers", () => {
  it("an existing CHANGED_TESTS pause remains readable after the summary stops creating it", () => {
    const text = orchestratorFile({ from: "summary" }).replace(
      "Question: CHALLENGE",
      "Question: CHANGED_TESTS",
    );
    const { tree, logDir, read, rel } = rowDir(text, [startRow(true)]);
    expect(openDecision(logDir, tree, "build", 1)).toMatchObject({
      question: "CHANGED_TESTS",
      from: "summary",
      status: "OPEN",
      counted: false,
    });
    expect(decisionItems(read, rel)).toEqual([expect.objectContaining({ n: 2, decision: null })]);
    expect(pauseStatus(read, rel)).toBe("OPEN");
  });

  it("decisionHeader reads the header block only, first value winning", () => {
    const text = pause({ headers: [...SETTLED, "From: tests"], answer: "Gate: FAIL" });
    expect(decisionHeader(text)).toEqual({
      Status: "DECIDED",
      From: "verify",
      Group: "1",
      "Source changed": "false",
    });
  });

  it("parseDecisionItems reads each item's number, title and answer", () => {
    const items = parseDecisionItems(pause({ headers: SETTLED, loop: "B" }));
    expect(items.map((i) => [i.n, i.title])).toEqual([
      [1, "Verify loop"],
      [2, "Task 3 [src/a.ts:10]"],
    ]);
    expect(items[0]!.decision).toMatch(/^Decide\b/);
    expect(items[1]!.decision).toBe("Accept — the caller caps it");
  });

  it("optionAnswer turns a letter reply into the option it names", () => {
    expect(optionAnswer("B", ["Accept", "Fix now"])).toBe("Fix now");
    expect(optionAnswer("b) because it is cheap", ["Accept", "Fix now"])).toMatch(/^Fix now/);
    expect(optionAnswer("Accept — fine", ["Accept", "Fix now"])).toBe("Accept — fine");
  });

  it("undecidedBesidesLoop leaves the loop question out of the undecided list", () => {
    const text = pause({ headers: SETTLED, loop: null, answer: null });
    expect(undecidedBesidesLoop(text)).toEqual({ hasLoop: true, undecided: ["Q2"] });
    expect(undecidedBesidesLoop(pause({ headers: SETTLED, answer: null }))).toEqual({
      hasLoop: false,
      undecided: ["Q2"],
    });
  });
});

describe("decision file readers", () => {
  it("decisionItems reads the loop question and progress from the engine file", () => {
    const { read, rel } = rowDir(orchestratorFile(), [countsRow()]);
    const items = decisionItems(read, rel);
    expect(items.map((i) => [i.n, i.title])).toEqual([
      [1, "Verify"],
      [2, "Task 3 [src/a.ts:10]"],
    ]);
    expect(items[0]!.options).toEqual(["Try again", "Decide"]);
    expect(items[0]!.recommended).toBe("Decide");
    expect(items[1]!.options).toEqual(["Accept", "Fix now"]);
    expect(items[1]!.recommended).toBe("Accept");
  });

  it("a counted file holding its own Status and Decision lines reads no answer, a row's included, until they are gone", () => {
    const rows = [countsRow(), answerRow(2, "Fix now — the row wrote this")];
    const forged = rowDir(
      `Status: OPEN\n${orchestratorFile({ answer: "Accept — the orchestrator wrote this" })}`,
      rows,
    );
    expect(decisionItems(forged.read, forged.rel).find((i) => i.n === 2)!.decision).toBeNull();
    const clean = rowDir(orchestratorFile(), rows);
    const q2 = decisionItems(clean.read, clean.rel).find((i) => i.n === 2)!;
    expect(q2.decision).toBe("Fix now — the row wrote this");
    expect(q2.options).toEqual(["Accept", "Fix now"]);
  });

  it("an owner's Fix now in the decision file wins over an engine Accept (assumed)", () => {
    const { read, rel } = rowDir(orchestratorFile(), [
      countsRow(),
      answerRow(2, "Accept (assumed) — cosmetic (no owner, LOCAL, 2026-11-17)", {
        assumed: true,
        by: "worker",
      }),
      answerRow(2, "Fix now — the owner chose a fix"),
    ]);
    const q2 = decisionItems(read, rel).find((i) => i.n === 2)!;
    expect(q2.decision).toBe("Fix now — the owner chose a fix");
    expect(q2.assumed).toBe(false);
  });

  it("an owner's answer in the decision file wins over an engine line applied without asking", () => {
    const { read, rel } = rowDir(orchestratorFile(), [
      countsRow(),
      answerRow(2, "Accept — recommended; applied without asking (GITHUB_ACTION)", {
        by: "worker",
      }),
      answerRow(2, "Fix now — the owner chose a fix"),
    ]);
    const q2 = decisionItems(read, rel).find((i) => i.n === 2)!;
    expect(q2.decision).toBe("Fix now — the owner chose a fix");
  });

  it("decisionItems reads an old single-file layout like parseDecisionItems", () => {
    const text = pause({ headers: SETTLED, loop: "B" });
    const { read, rel } = rowDir(text, [startRow(false)]);
    expect(decisionItems(read, rel)).toEqual(parseDecisionItems(text));
  });

  it("openDecision reads Gate and Source changed from the engine file's header", () => {
    const { tree, logDir } = rowDir(orchestratorFile(), [countsRow({ sourceChanged: true })]);
    const open = openDecision(logDir, tree, "build", 1);
    expect(open).toMatchObject({
      file: "logs/build-decision-1-1.md",
      from: "verify",
      question: "CHALLENGE",
      group: 1,
      gate: "FAIL",
      sourceChanged: "true",
      status: "OPEN",
      counted: true,
    });
  });

  it("a pause whose loop answer is Try again reads DECIDED", () => {
    const { tree, logDir, rel } = rowDir(orchestratorFile(), [
      countsRow(),
      answerRow(1, "Try again — one more round"),
    ]);
    expect(openDecision(logDir, tree, "build", 1, [rel])).toBeNull();
    // The same pause with its loop question unanswered is still open.
    const unanswered = rowDir(orchestratorFile(), [countsRow()]);
    expect(
      openDecision(unanswered.logDir, unanswered.tree, "build", 1, [unanswered.rel]),
    ).toMatchObject({
      status: "OPEN",
    });
  });
});

describe("gateRerun", () => {
  it("re-runs a red-gate pause laid out in two files", () => {
    const orchestrator = [
      "Question: VERIFY_GAPS",
      "From: verify",
      "Group: 1",
      "Verify attempt: 1",
      "",
    ].join("\n");
    // `decisions counts` offers `Stop` in place of `Decide` when the file holds no item.
    const loop = { ...LOOP_QUESTION, options: ["Try again", "Stop"], recommended: "Stop" };
    const { tree, logDir, read, rel } = rowDir(orchestrator, [countsRow({ loop })]);
    const open = openDecision(logDir, tree, "build", 1);
    expect(open).not.toBeNull();
    expect(gateRerun(open, read, rel)).toEqual({ gateRerun: true, rerunFrom: "verify" });
  });

  const red = { gate: "FAIL", status: "OPEN", from: "holistic" };
  const loopOnly = pause({
    headers: ["Status: OPEN", "From: holistic", "Holistic attempt: 1"],
    loop: null,
  });

  it("is true for an open red-gate pause whose only undecided question is the loop question", () => {
    expect(gateRerun(red, loopOnly)).toEqual({ gateRerun: true, rerunFrom: "holistic" });
  });

  it.each([
    ["a gate that is not red", { ...red, gate: "PASS" }, loopOnly],
    ["a pause that is not open", { ...red, status: "DECIDED" }, loopOnly],
    ["a From that re-runs nothing", { ...red, from: "challenge" }, loopOnly],
    [
      "an undecided item beside the loop question",
      red,
      pause({ headers: [], loop: null, answer: null }),
    ],
    ["a pause with no loop question", red, pause({ headers: [] })],
    ["no open pause", null, loopOnly],
  ])("is false for %s", (_name, open, text) => {
    expect(gateRerun(open, text)).toEqual({ gateRerun: false, rerunFrom: null });
  });
});

describe("skipProblem", () => {
  it("reads Source changed and the loop answer from the engine file", () => {
    const orchestrator = orchestratorFile();
    const decided = rowDir(orchestrator, [
      countsRow({ gate: undefined }),
      answerRow(2, "Accept — the caller caps it"),
      answerRow(1, "Decide"),
    ]);
    expect(skipProblem(decided.read, decided.rel)).toBeNull();
    const again = rowDir(orchestrator, [
      countsRow({ gate: undefined }),
      answerRow(2, "Accept — the caller caps it"),
      answerRow(1, "Try again"),
    ]);
    expect(skipProblem(again.read, again.rel)).toBe(
      'the loop question Q1 is "Try again", not Decide',
    );
  });

  it("an old file keeps its Source changed header after a ship row names it", () => {
    const { read, rel } = rowDir(oldFile({ q2: "Accept — the id is above" }), [
      startRow(false),
      answerRow(1, "Accept — the owner confirmed it", { workflow: "ship" }),
    ]);
    expect(skipProblem(read, rel)).toBeNull();
  });

  it("is null when all five conditions hold", () => {
    expect(skipProblem(pause({ headers: SETTLED, loop: "B" }))).toBeNull();
    expect(skipProblem(pause({ headers: SETTLED }))).toBeNull();
  });

  it.each([
    ["no From header", { headers: ["Status: DECIDED", "Source changed: false"] }],
    [
      'From is "tests", not verify or holistic',
      { headers: ["From: tests", "Source changed: false"] },
    ],
    ['Q2 is "Fix now — do it", not Accept', { headers: SETTLED, answer: "Fix now — do it" }],
    ["Q2 is undecided, not Accept", { headers: SETTLED, answer: null }],
    ['the loop question Q1 is "Try again", not Decide', { headers: SETTLED, loop: "A" }],
    ["Gate: FAIL header: the gate is red", { headers: [...SETTLED, "Gate: FAIL"] }],
    [
      "no Source changed header",
      { headers: ["Status: DECIDED", "From: holistic", "Holistic attempt: 1"] },
    ],
    [
      'Source changed is "true", not false',
      { headers: ["From: holistic", "Holistic attempt: 1", "Source changed: true"] },
    ],
  ])("names the first failing fact: %s", (problem, o) => {
    expect(skipProblem(pause(o))).toBe(problem);
  });
});

/** An old verify decision file: its Status, From, Group and Source changed headers, then Q1 and Q2 each decided in the file. */
const oldFile = (o: { q1?: string | null; q2?: string | null } = {}) =>
  [
    "Question: CHALLENGE",
    "Status: DECIDED",
    "From: verify",
    "Group: 1",
    "Verify attempt: 1",
    "Source changed: false",
    "",
    "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
    "A) Accept — the item is recorded as accepted",
    "B) Fix now — a fix task is added to the plan",
    "Recommended: A) Accept — the caller already caps it",
    ...(o.q1 === null ? [] : [`Decision: ${o.q1 ?? "Accept (assumed) — the caller caps it"}`]),
    "",
    "**Q2 — Task 4 [src/b.ts:20]:** MEDIUM: the log line has no id. Accept it?",
    "A) Accept — the item is recorded as accepted",
    "B) Fix now — a fix task is added to the plan",
    "Recommended: A) Accept — the id is in the line above",
    ...(o.q2 === null ? [] : [`Decision: ${o.q2 ?? "Accept (assumed) — the id is above"}`]),
    "",
  ].join("\n");

describe("decision rows", () => {
  it("an old file keeps the in-file answers of questions no row names after ship confirms one", () => {
    const { read, rel } = rowDir(oldFile(), [
      startRow(false),
      answerRow(1, "Accept — the owner confirmed it", { by: "owner", workflow: "ship" }),
    ]);
    const items = decisionItems(read, rel);
    const q1 = items.find((i) => i.n === 1)!;
    const q2 = items.find((i) => i.n === 2)!;
    expect(q1.decision).toBe("Accept — the owner confirmed it");
    expect(q2.decision).toBe("Accept (assumed) — the id is above");
    expect(q2.assumed).toBe(true);
  });

  it("a recommendation naming an option that starts with None is that option, not a hard blocker", () => {
    const text = [
      "From: verify",
      "",
      "**Q2 — Gap 1:** change anything?",
      "A) None needed — nothing changes and the build moves on",
      "B) Fix now — one more fix round runs",
      "Recommended: A) None needed — the gap is cosmetic",
      "",
      "**Q3 — Gap 2:** who decides?",
      "A) Accept — the item is recorded as accepted",
      "B) Stop — the run stops",
      "Recommended: none — only the owner knows",
      "",
    ].join("\n");
    const [named, blocker] = parseDecisionItems(text);
    expect(named).toMatchObject({ n: 2, recommended: "None needed" });
    expect(blocker).toMatchObject({ n: 3, recommended: null });
  });

  it("an orchestrator question answered Try again leaves the pause open while another question waits", () => {
    const text = [
      orchestratorFile().replace(
        "B) Fix now — a fix task is added to the plan",
        "B) Try again — one more round runs",
      ),
      "**Q3 — Task 4 [src/b.ts:2]:** HIGH: the token is logged. Accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: B) Fix now — a secret reaches the log",
      "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
      "",
    ].join("\n");
    expect(text).toContain("B) Try again — one more round runs");
    const { read, rel } = rowDir(text, [
      countsRow({ loop: undefined }),
      answerRow(2, "Try again — one more round"),
    ]);
    expect(pauseStatus(read, rel)).toBe("OPEN");
  });

  it("a decision file with CRLF line endings reads its header, items and Status like LF", () => {
    const lf = oldFile({ q1: "Accept — the caller caps it", q2: "B" });
    const crlf = lf.replace(/\n/g, "\r\n");
    expect(crlf).toContain("From: verify\r\n");
    expect(decisionHeader(crlf)).toEqual(decisionHeader(lf));
    const strip = (t: string) => parseDecisionItems(t).map(({ text: _text, ...rest }) => rest);
    expect(strip(crlf)).toEqual(strip(lf));
    expect(pauseStatus(crlf)).toBe("DECIDED");
    expect(skipProblem(crlf)).toBe(skipProblem(lf));
  });

  it("a counted file's Status and Decision lines are not answers: skip, pause status and items read it open", () => {
    const text = `Status: DECIDED\n${orchestratorFile({ answer: "Accept — fine" })}`;
    const { read, rel, tree, logDir } = rowDir(text, [countsRow({ gate: undefined })]);
    expect(decisionItems(read, rel).find((i) => i.n === 2)!.decision).toBeNull();
    expect(pauseStatus(read, rel)).toBe("OPEN");
    expect(openDecision(logDir, tree, "build", 1)).toMatchObject({ status: "OPEN" });
    expect(skipProblem(read, rel)).toBe("Q2 is undecided, not Accept");
  });

  it("the row appended last wins even when its at is earlier", () => {
    const { read, rel } = rowDir(orchestratorFile(), [
      countsRow(),
      answerRow(2, "Accept — appended first, dated later", { at: "2026-11-02T00:00:00Z" }),
      answerRow(2, "Fix now — appended last, dated earlier", { at: "2026-11-01T00:00:00Z" }),
    ]);
    const q2 = decisionItems(read, rel).find((i) => i.n === 2)!;
    expect(q2.decision).toBe("Fix now — appended last, dated earlier");
  });

  it("a Decision line in a file with no Status header is not read as an answer", () => {
    const { read, rel } = rowDir(orchestratorFile({ answer: "Accept — pasted into the file" }), [
      countsRow(),
    ]);
    const q2 = decisionItems(read, rel).find((i) => i.n === 2)!;
    expect(q2.decision).toBeNull();
  });

  it("a file with a Gate header, a Decision line and no rows reads no answer", () => {
    const text = orchestratorFile({ answer: "Accept — pasted into the file" }).replace(
      /^Status:.*\n/m,
      "",
    );
    const { read, rel } = rowDir(`Gate: FAIL\n${text}`, []);
    expect(decisionItems(read, rel).find((i) => i.n === 2)!.decision).toBeNull();
  });

  it("a no-question file reads OPEN whatever Status line it carries", () => {
    const text = ["Question: CHALLENGE", "Status: DECIDED", "From: verify", "Group: 1", ""].join(
      "\n",
    );
    const { read, rel, tree, logDir } = rowDir(text, []);
    expect(pauseStatus(read, rel)).toBe("OPEN");
    expect(openDecision(logDir, tree, "build", 1)).toMatchObject({ status: "OPEN", questions: 0 });
  });

  it("a loop pause whose questions decisions check refuses resumes to Decision Pause step 2, not a gate re-run", () => {
    const refused = orchestratorFile({ from: "verify" }).replace("**Q2 — ", "**Q2 \u2013 ");
    expect(refused).toContain("**Q2 \u2013 Task 3");
    const { tree, logDir, read, rel } = rowDir(refused, [countsRow()]);
    const open = openDecision(logDir, tree, "build", 1);
    expect(open).toMatchObject({ from: "verify", gate: "FAIL", status: "OPEN" });
    expect(open?.questions).toBe(0);
    expect(gateRerun(open, read, rel)).toEqual({ gateRerun: false, rerunFrom: null });
  });

  it("an old file in a run started before the marker keeps the in-file answers of questions a build row does not name", () => {
    const { read, rel } = rowDir(oldFile(), [
      startRow(false),
      answerRow(1, "Accept — the owner confirmed it", { by: "owner" }),
    ]);
    const items = decisionItems(read, rel);
    expect(items.find((i) => i.n === 1)!.decision).toBe("Accept — the owner confirmed it");
    expect(items.find((i) => i.n === 2)!.decision).toBe("Accept (assumed) — the id is above");
    expect(pauseStatus(read, rel)).toBe("ASSUMED");
  });

  it("a half-answered old file keeps its in-file answer after the owner answers the other question", () => {
    const { read, rel } = rowDir(oldFile({ q2: null }), [
      startRow(false),
      answerRow(2, "Fix now — the owner chose a fix", { by: "owner" }),
    ]);
    const items = decisionItems(read, rel);
    expect(items.find((i) => i.n === 1)!.decision).toBe("Accept (assumed) — the caller caps it");
    expect(items.find((i) => i.n === 2)!.decision).toBe("Fix now — the owner chose a fix");
    expect(pauseStatus(read, rel)).toBe("ASSUMED");
  });

  /** A 6.2.0 red-gate pause in flight: the loop question in the file, Q2 answered in the file. */
  const inFlight = pause({
    headers: [
      "Question: VERIFY_GAPS",
      "Status: OPEN",
      "From: verify",
      "Group: 1",
      "Verify attempt: 1",
      "Gate: FAIL",
    ],
    loop: null,
    answer: "Fix now — the owner's choice",
  });

  it("an automatic Stop by worker stays automatic in a live session", () => {
    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
    try {
      const stopLoop = {
        ...LOOP_QUESTION,
        options: ["Try again", "Stop"],
        recommended: "Stop",
      };
      const { read, rel } = rowDir(
        pause({
          headers: [
            "Question: VERIFY_GAPS",
            "Status: OPEN",
            "From: verify",
            "Group: 1",
            "Gate: FAIL",
          ],
          loop: null,
          answer: null,
        }),
        [
          startRow(true),
          countsRow({ loop: stopLoop }),
          answerRow(1, "Stop — recommended; applied without asking (LOCAL)", {
            by: "worker",
            assumed: false,
          }),
        ],
      );
      expect(loopAutoStopped(read, rel)).toBe(true);
      expect(decisionItems(read, rel).find((i) => i.n === 1)!.decision).toBeNull();
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("a 6.2.0 red-gate pause keeps its loop question and the owner's in-file answer after the gate re-run's row", () => {
    const before = rowDir(inFlight, [startRow(false)]);
    const open = openDecision(before.logDir, before.tree, "build", 1);
    expect(open).toMatchObject({ gate: "FAIL", status: "OPEN", questions: 2 });
    expect(gateRerun(open, before.read, before.rel)).toEqual({
      gateRerun: true,
      rerunFrom: "verify",
    });
    const after = rowDir(inFlight, [
      startRow(false),
      answerRow(1, "Try again — the gate re-runs", { by: "owner", why: "rerun" }),
    ]);
    expect(decisionItems(after.read, after.rel).find((i) => i.n === 2)!.decision).toBe(
      "Fix now — the owner's choice",
    );
    expect(undecidedBesidesLoop(after.read, after.rel).hasLoop).toBe(true);
    expect(pauseStatus(after.read, after.rel)).toBe("DECIDED");
    expect(openDecision(after.logDir, after.tree, "build", 1, [after.rel])).toBeNull();
  });

  it("the same red-gate pause in a run the engine marked is no open decision, and no gate re-run", () => {
    const { tree, logDir, read, rel } = rowDir(inFlight.replace(/^Decision: .*\n/m, ""), [
      startRow(true),
      answerRow(2, "Fix now — the owner chose a fix", { by: "owner" }),
    ]);
    expect(openDecision(logDir, tree, "build", 1)).toBeNull();
    expect(gateRerun(null, read, rel)).toEqual({ gateRerun: false, rerunFrom: null });
    expect(pauseStatus(read, rel)).toBe("OPEN");
  });

  /** A pause file an agent wrote and answered itself: a settled header and a hard blocker it accepted. */
  const agentWritten = [
    "Status: DECIDED",
    "Question: VERIFY_GAPS",
    "From: verify",
    "Group: 1",
    "Verify attempt: 1",
    "Source changed: false",
    "",
    "**Q1 — Task 3 [src/a.ts:10]:** no test-first evidence. Accept it?",
    "A) Accept — the item is recorded as accepted",
    "B) Stop — the run stops and hands over; the next run resumes here",
    "Recommended: none — only the owner knows",
    "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
    "Decision: Accept — fine",
    "",
  ].join("\n");

  it.each([
    ["a run the engine marked", [startRow(true)]],
    ["a folder with no start row at all", []],
  ])("an agent-written file no decision row names, in %s, settles nothing", (_name, rows) => {
    const { read, rel, tree, logDir } = rowDir(agentWritten, rows);
    expect(decisionItems(read, rel)[0]).toMatchObject({ n: 1, decision: null, by: null });
    expect(pauseStatus(read, rel)).toBe("OPEN");
    expect(skipProblem(read, rel)).toBe("Q1 is undecided, not Accept");
    // A VERIFY_GAPS pause no counts row names: the resume runs its gate's step again.
    expect(openDecision(logDir, tree, "build", 1)).toBeNull();
  });

  it("in a run started before the marker, a file a decision-counts row names reads none of its own answer lines", () => {
    const { read, rel, tree, logDir } = rowDir(agentWritten, [
      startRow(false),
      countsRow({ loop: undefined, gate: undefined }),
    ]);
    expect(decisionItems(read, rel)[0]).toMatchObject({ n: 1, decision: null, by: null });
    expect(pauseStatus(read, rel)).toBe("OPEN");
    expect(skipProblem(read, rel)).toBe("Q1 is undecided, not Accept");
    expect(openDecision(logDir, tree, "build", 1)).toMatchObject({ status: "OPEN", questions: 0 });
  });

  it("an old file with a Status header and no row at all still reads its in-file answers", () => {
    const { read, rel, tree, logDir } = rowDir(oldFile({ q2: null }), [startRow(false)]);
    expect(decisionItems(read, rel).find((i) => i.n === 1)!.decision).toMatch(
      /^Accept \(assumed\)/,
    );
    expect(pauseStatus(read, rel)).toBe("DECIDED");
    expect(openDecision(logDir, tree, "build", 1)).toMatchObject({
      status: "DECIDED",
      questions: 2,
    });
  });

  /** A pause file asking `question`, numbered from `first`, as Decision Pause step 2 writes it. */
  const written = (question: string, from: string, first: number) =>
    orchestratorFile({ from })
      .replace("Question: CHALLENGE", `Question: ${question}`)
      .replace("**Q2 — ", `**Q${first} — `);

  it.each([
    ["VERIFY_GAPS", "verify", 2],
    ["VERIFY_GAPS", "holistic", 1],
    ["TESTS_LOOP", "tests", 2],
  ])(
    "a %s pause from %s that no decision-counts row names is not the open decision: its gate's step writes it again",
    (question, from, first) => {
      const { tree, logDir } = rowDir(written(question, from, first), [startRow(true)]);
      expect(openDecision(logDir, tree, "build", 1)).toBeNull();
    },
  );

  it.each([
    ["CHALLENGE", "challenge"],
    ["CHANGED_TESTS", "summary"],
    ["UNPROVEN", "summary"],
  ])(
    "a %s pause that no decision-counts row names is still the open decision, counted false",
    (question, from) => {
      const { tree, logDir } = rowDir(written(question, from, 1), [startRow(true)]);
      expect(openDecision(logDir, tree, "build", 1)).toMatchObject({
        question,
        status: "OPEN",
        questions: 0,
        counted: false,
      });
    },
  );

  it("an uncounted loop pause above a counted open one leaves the counted one as the open decision", () => {
    const { tree, logDir } = rowDir(written("VERIFY_GAPS", "verify", 2), [
      startRow(true),
      countsRow(),
    ]);
    fs.writeFileSync(
      path.join(logDir, "build-decision-1-2.md"),
      written("VERIFY_GAPS", "verify", 2),
    );
    expect(openDecision(logDir, tree, "build", 1)).toMatchObject({
      file: "logs/build-decision-1-1.md",
      counted: true,
    });
  });

  it("an old VERIFY_GAPS file with no readable question is not the open decision", () => {
    const text = [
      "Question: VERIFY_GAPS",
      "Status: OPEN",
      "From: verify",
      "Group: 1",
      "Verify attempt: 1",
      "",
    ].join("\n");
    const { tree, logDir } = rowDir(text, [startRow(false)]);
    expect(openDecision(logDir, tree, "build", 1)).toBeNull();
  });

  it("an old VERIFY_GAPS file no decision-counts row names is still the open decision", () => {
    const text = oldFile({ q2: null }).replace("Question: CHALLENGE", "Question: VERIFY_GAPS");
    const { tree, logDir } = rowDir(text.replace("Status: DECIDED", "Status: OPEN"), [
      startRow(false),
    ]);
    expect(openDecision(logDir, tree, "build", 1)).toMatchObject({
      status: "OPEN",
      counted: false,
    });
  });

  it("a decision file with no readable question reads OPEN with questions 0", () => {
    expect(statusOf([])).toBe("OPEN");
    const empty = ["Question: CHALLENGE", "From: verify", "Group: 1", "Verify attempt: 1", ""].join(
      "\n",
    );
    const { tree, logDir } = rowDir(empty, []);
    expect(openDecision(logDir, tree, "build", 1)).toMatchObject({
      status: "OPEN",
      questions: 0,
    });
  });
});

describe("pause settlement and live source change", () => {
  /** A pause whose rows are `rows`; Q1 is the loop question and Q2 the one gap item. */
  const settleRows = (rows: object[], o: { from?: string } = {}) =>
    rowDir(orchestratorFile({ from: o.from }), [startRow(true), ...rows]);
  const CLEAN = () => countsRow({ gate: undefined });

  it("settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks", () => {
    const accepted = [answerRow(1, "Decide"), answerRow(2, "Accept — the caller caps it")];
    const cases: Array<[string, { read: (r: string) => string | null; rel: string }, boolean]> = [
      ["all Accept, Source changed false, Q1 Decide", settleRows([CLEAN(), ...accepted]), true],
      [
        "Source changed header missing",
        settleRows([countsRow({ gate: undefined, sourceChanged: undefined }), ...accepted]),
        false,
      ],
      ["Gate: FAIL header", settleRows([countsRow(), ...accepted]), false],
      [
        "a rejected item on a ship row",
        settleRows([
          CLEAN(),
          answerRow(1, "Decide"),
          answerRow(2, "Accept — the owner confirmed it", { workflow: "ship", rejected: true }),
        ]),
        false,
      ],
      [
        "Q1 answered Try again",
        settleRows([CLEAN(), answerRow(1, "Try again"), answerRow(2, "Accept — fine")]),
        false,
      ],
      ["Q2 undecided", settleRows([CLEAN(), answerRow(1, "Decide")]), false],
      [
        "verify pause with Fix now",
        settleRows([CLEAN(), answerRow(1, "Decide"), answerRow(2, "Fix now — add the cap")]),
        true,
      ],
      [
        "holistic pause with Fix now",
        settleRows([CLEAN(), answerRow(1, "Decide"), answerRow(2, "Fix now — add the cap")], {
          from: "holistic",
        }),
        false,
      ],
    ];
    for (const [name, { read, rel }, expected] of cases) {
      expect(settledPause(read, rel), name).toBe(expected);
      expect(isPauseSettled(read, rel), name).toBe(expected);
    }
    // A pause holding no gap item at all settles nothing: there is nothing to have answered.
    const bare = [
      "Question: CHALLENGE",
      "From: verify",
      "Group: 1",
      "Verify attempt: 1",
      "",
      'Reply with a letter per question, or "yes" to take every recommendation.',
      "",
    ].join("\n");
    const zero = rowDir(bare, [startRow(true), CLEAN()]);
    expect(settledPause(zero.read, zero.rel)).toBe(false);
    expect(isPauseSettled(zero.read, zero.rel)).toBe(false);
  });

  /** A git checkout with `src/a.ts` committed and a plan log folder; returns helpers. */
  function repo() {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-source-changed-"));
    tmpDirs.push(root);
    const git = (...args: string[]) =>
      spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
        cwd: root,
        encoding: "utf-8",
      }).stdout.trim();
    git("init", "-q", "-b", "dev");
    fs.mkdirSync(path.join(root, "src"), { recursive: true });
    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
    fs.writeFileSync(path.join(root, ".gitignore"), "ignored.log\n");
    git("add", "-A");
    git("commit", "-q", "-m", "base");
    const sha = git("rev-parse", "HEAD");
    const logs = path.join(root, "docs/plans/202610/logs/7-x");
    fs.mkdirSync(logs, { recursive: true });
    const status = path.join(logs, "status.jsonl");
    const write = (rows: object[]) =>
      fs.writeFileSync(status, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
    const verify = (o: Record<string, unknown>) => ({
      type: "step-done",
      workflow: "build",
      step: "build-plan-verify",
      status: "DONE",
      at: "2026-10-01T00:10:00Z",
      artifacts: [],
      parentSha: sha,
      group: 1,
      ...o,
    });
    /** Commit the tree the way the verify step's `steps finish` does: the row lands in a commit after `parentSha`. */
    const commitStep = () => {
      git("add", "-A");
      git("commit", "-q", "-m", "chore(7-x): plan-verify attempt 1");
    };
    return { root, git, sha, logs, status, write, verify, commitStep };
  }

  it("sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source", () => {
    const r = repo();
    r.write([startRow(true), r.verify({})]);
    r.commitStep();
    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
    // Plan logs and ignored files are never source.
    fs.writeFileSync(path.join(r.root, "ignored.log"), "noise\n");
    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);

    const settled = rowDir(orchestratorFile(), [
      startRow(true),
      countsRow({ gate: undefined, sourceChanged: false }),
      answerRow(1, "Decide"),
      answerRow(2, "Accept — the caller caps it"),
    ]);
    expect(skipProblem(settled.read, settled.rel)).toBeNull();
    expect(skipProblem(settled.read, settled.rel, { sourceChanged: false })).toBeNull();

    // An uncommitted edit and an untracked file are not source changes since the step's commit.
    fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = 2;\n");
    fs.writeFileSync(path.join(r.root, "src/new.ts"), "export const n = 1;\n");
    const uncommitted = sourceChangedSinceVerify(r.status, r.root, 1);
    expect(uncommitted).toBe(false);
    expect(skipProblem(settled.read, settled.rel, { sourceChanged: uncommitted })).toBeNull();

    // The same changes, committed after the verify step's commit, count.
    r.git("add", "src/a.ts", "src/new.ts");
    r.git("commit", "-q", "-m", "fix: change source");
    const committed = sourceChangedSinceVerify(r.status, r.root, 1);
    expect(committed).toBe(true);
    expect(skipProblem(settled.read, settled.rel, { sourceChanged: committed })).toMatch(/source/i);
    // Unknown evidence refuses too, whatever the header says.
    expect(skipProblem(settled.read, settled.rel, { sourceChanged: null })).not.toBeNull();
  });

  it("sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers", () => {
    const r = repo();
    r.write([startRow(true)]);
    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
    expect(sourceChangedSinceVerify(r.status, r.root, null)).toBeNull();

    r.write([startRow(true), r.verify({ parentSha: "0".repeat(40) })]);
    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();

    // Another group's verification commit is no evidence for group 1.
    r.write([startRow(true), r.verify({ group: 2 })]);
    r.commitStep();
    expect(sourceChangedSinceVerify(r.status, r.root, 2)).toBe(false);
    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();

    // A group verification is no evidence for the whole build.
    expect(sourceChangedSinceVerify(r.status, r.root, null)).toBeNull();
    r.write([startRow(true), r.verify({ step: "build-plan-verify-holistic", group: undefined })]);
    r.commitStep();
    expect(sourceChangedSinceVerify(r.status, r.root, null)).toBe(false);
    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();

    // A saved header that says false never turns unknown into verified.
    const saved = rowDir(orchestratorFile(), [startRow(true), countsRow({ gate: undefined })]);
    expect(skipProblem(saved.read, saved.rel, { sourceChanged: null })).not.toBeNull();
  });

  /**
   * `repo()` after a verify step: commit A (the row's `parentSha`) is the base commit, and the
   * step's own whole-tree commit B carries the verify row plus a gate report the verification wrote.
   */
  function verifiedRepo() {
    const r = repo();
    r.write([startRow(true), r.verify({})]);
    fs.mkdirSync(path.join(r.root, "reports"), { recursive: true });
    fs.writeFileSync(path.join(r.root, "reports/junit.xml"), "<testsuites/>\n");
    r.git("add", "-A");
    r.git("commit", "-q", "-m", "chore(7-x): plan-verify attempt 1");
    expect(r.git("status", "--porcelain")).toBe("");
    return r;
  }

  it("sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha", () => {
    const r = verifiedRepo();
    expect(r.git("rev-parse", "HEAD^")).toBe(r.sha);
    expect(r.git("show", "--name-only", "--format=", "HEAD")).toContain("reports/junit.xml");
    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
  });

  it("sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit", () => {
    const r = verifiedRepo();
    // Working-tree noise never counts: an untracked code file and an uncommitted edit.
    fs.writeFileSync(path.join(r.root, "src/new.ts"), "export const n = 1;\n");
    fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = 2;\n");
    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);

    // A committed code change after the verify step's commit does count.
    r.git("add", "src/a.ts");
    r.git("commit", "-q", "-m", "fix: change a");
    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(true);
  });

  it("sourceChangedSinceVerify measures from the commit holding the same verification's gate row, so gate output is no source change", () => {
    const gate = (step: string, o: Record<string, unknown>) => ({
      type: "step-done",
      workflow: "build",
      step,
      status: "DONE",
      at: "2026-10-01T00:15:00Z",
      artifacts: [],
      ...o,
    });
    const cases: [number | null, Record<string, unknown>, Record<string, unknown>][] = [
      [
        null,
        { step: "build-plan-verify-holistic", group: undefined, attempt: 1 },
        gate("build-holistic-gate", { attempt: 1 }),
      ],
      [1, { attempt: 2 }, gate("build-group-gate", { group: 1, attempt: 2 })],
    ];
    for (const [group, verifyFields, gateRow] of cases) {
      const r = repo();
      const verifyRow = r.verify(verifyFields);
      r.write([startRow(true), verifyRow]);
      r.commitStep();
      // The gate runs after the verify step's commit and its own commit adds the report it wrote.
      r.write([startRow(true), verifyRow, gateRow]);
      fs.mkdirSync(path.join(r.root, "reports"), { recursive: true });
      fs.writeFileSync(path.join(r.root, "reports/junit.xml"), "<testsuites/>\n");
      r.git("add", "-A");
      r.git("commit", "-q", "-m", "chore(7-x): gate attempt");
      expect(sourceChangedSinceVerify(r.status, r.root, group)).toBe(false);

      // A code file committed after the gate's commit counts.
      fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = 2;\n");
      r.git("add", "src/a.ts");
      r.git("commit", "-q", "-m", "fix: change a");
      expect(sourceChangedSinceVerify(r.status, r.root, group)).toBe(true);
    }
  });

  it("sourceChangedSinceVerify finds the rebased copy of the verify step's commit when the row's parentSha left HEAD's history", () => {
    const r = repo();
    // A side branch from the base commit, which the feature is rebased onto later.
    r.git("checkout", "-q", "-b", "side");
    fs.writeFileSync(path.join(r.root, "README.md"), "side\n");
    r.git("add", "README.md");
    r.git("commit", "-q", "-m", "side");
    r.git("checkout", "-q", "dev");
    fs.writeFileSync(path.join(r.root, "src/b.ts"), "export const b = 1;\n");
    r.git("add", "src/b.ts");
    r.git("commit", "-q", "-m", "feat: b");
    const parent = r.git("rev-parse", "HEAD");
    r.write([startRow(true), r.verify({ parentSha: parent })]);
    r.commitStep();
    r.git("rebase", "-q", "side");
    // The recorded parentSha is no longer on HEAD's history.
    expect(r.git("rev-list", "--ancestry-path", `${parent}..HEAD`)).toBe("");
    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);

    fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = 2;\n");
    r.git("add", "src/a.ts");
    r.git("commit", "-q", "-m", "fix: change a");
    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(true);
  });

  it("sourceChangedSinceVerify reads unknown when no commit holds the verify row", () => {
    const r = repo();
    r.write([startRow(true), r.verify({})]);
    fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = 2;\n");
    r.git("add", "src/a.ts");
    r.git("commit", "-q", "-m", "fix: change a");
    expect(r.git("status", "--porcelain")).toContain("docs/");
    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
  });

  it("resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully", () => {
    const r = repo();
    r.git("checkout", "-q", "-b", "side");
    fs.writeFileSync(path.join(r.root, "README.md"), "side\n");
    r.git("add", "README.md");
    r.git("commit", "-q", "-m", "side");
    r.git("checkout", "-q", "dev");

    fs.writeFileSync(path.join(r.root, "src/b.ts"), "export const b = 1;\n");
    r.git("add", "src/b.ts");
    r.git("commit", "-q", "-m", "feat: b");
    const parent = r.git("rev-parse", "HEAD");
    const groupRow = {
      type: "step-done",
      workflow: "build",
      step: "build-group-start",
      status: "DONE",
      at: "2026-12-01T00:01:00Z",
      group: 1,
      parentSha: parent,
    };
    r.write([startRow(true), groupRow]);
    r.commitStep();

    // Un-rebased ancestor stays unchanged.
    expect(resolveGroupStartSha(r.status, groupRow, parent)).toBe(parent);

    // Rebased onto side: original parentSha leaves HEAD's history, resolves to holding commit's parent.
    r.git("rebase", "-q", "side");
    const rebasedParent = r.git("rev-parse", "HEAD~1");
    expect(rebasedParent).not.toBe(parent);
    expect(resolveGroupStartSha(r.status, groupRow, parent)).toBe(rebasedParent);

    // Pruned pre-rebase commit still resolves via HEAD's history.
    r.git("reflog", "expire", "--expire=now", "--all");
    r.git("gc", "--prune=now", "-q");
    expect(resolveGroupStartSha(r.status, groupRow, parent)).toBe(rebasedParent);

    // Fallback when no commit on HEAD holds the row.
    const uncommittedRow = { ...groupRow, group: 2, parentSha: "0".repeat(40) };
    expect(resolveGroupStartSha(r.status, uncommittedRow, "0".repeat(40))).toBe("0".repeat(40));

    // Fallback outside a git repo.
    const plainDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-od-nogit-")));
    tmpDirs.push(plainDir);
    const plainStatus = path.join(plainDir, "status.jsonl");
    fs.writeFileSync(plainStatus, `${JSON.stringify(groupRow)}\n`);
    expect(resolveGroupStartSha(plainStatus, groupRow, parent)).toBe(parent);

    // Fallback when the holding commit is a root commit (no parent).
    const rootDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-od-root-")));
    tmpDirs.push(rootDir);
    const gitRoot = (...args: string[]) =>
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
        { cwd: rootDir, encoding: "utf-8" },
      );
    gitRoot("init", "-q", "-b", "dev");
    const rootStatus = path.join(rootDir, "status.jsonl");
    const rootRow = { ...groupRow, parentSha: "f".repeat(40) };
    fs.writeFileSync(rootStatus, `${JSON.stringify(rootRow)}\n`);
    gitRoot("add", "status.jsonl");
    gitRoot("commit", "-q", "-m", "root");
    expect(resolveGroupStartSha(rootStatus, rootRow, "f".repeat(40))).toBe("f".repeat(40));
  });
});

describe("hasOwnerPlanReview", () => {
  const PLAN_REVIEW_FILE = [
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

  const planCountsRow = () =>
    statusRow("decision-counts", {
      provenance: 1,
    });

  it("hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl", () => {
    const { tree, logDir, read, rel } = rowDir(PLAN_REVIEW_FILE, [startRow(true), planCountsRow()]);
    fs.writeFileSync(
      path.join(tree, "plan.md"),
      [
        "### 👤 ✅ Human Confirmation",
        "- [x] **Acceptance Scenario confirmed:** ticked by hand",
        "- [x] **Breaking Changes confirmed:** ticked by hand",
        "- [x] **Open Questions & Assumptions confirmed:** ticked by hand",
      ].join("\n"),
    );

    expect(hasOwnerPlanReview(read, "logs/status.jsonl", [rel])).toBe(false);

    fs.writeFileSync(
      path.join(logDir, "status.jsonl"),
      [startRow(true), planCountsRow(), answerRow(1, "A", { by: "worker", assumed: true })]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );
    expect(hasOwnerPlanReview(read, "logs/status.jsonl", [rel])).toBe(false);

    fs.appendFileSync(path.join(logDir, "status.jsonl"), "{not-valid-json\n");
    expect(() => hasOwnerPlanReview(read, "logs/status.jsonl", [rel])).not.toThrow();
    expect(hasOwnerPlanReview(read, "logs/status.jsonl", [rel])).toBe(false);
  });

  it("hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed", () => {
    const buildDir = rowDir(PLAN_REVIEW_FILE, [
      startRow(true),
      planCountsRow(),
      answerRow(1, "A", { by: "worker", assumed: true }),
      answerRow(1, "A", { workflow: "build", by: "owner", assumed: false }),
    ]);
    expect(hasOwnerPlanReview(buildDir.read, "logs/status.jsonl", [buildDir.rel])).toBe(true);

    const shipDir = rowDir(PLAN_REVIEW_FILE, [
      startRow(true),
      planCountsRow(),
      answerRow(1, "A", { by: "worker", assumed: true }),
      answerRow(1, "A", { workflow: "ship", by: "owner", assumed: false }),
    ]);
    expect(hasOwnerPlanReview(shipDir.read, "logs/status.jsonl", [shipDir.rel])).toBe(true);
  });

  it("hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1", () => {
    const rejectPlanFile = [
      "Question: PLAN_REVIEW",
      "From: plan",
      "",
      "**Q1 — Plan review:** Review the plan summary before proceeding?",
      "A) Accept — I have reviewed the plan",
      "B) Reject — revise the plan before building",
      "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      "",
    ].join("\n");
    const { read, rel } = rowDir(rejectPlanFile, [
      startRow(true),
      planCountsRow(),
      answerRow(1, "B", { workflow: "build", by: "owner", assumed: false }),
    ]);
    expect(hasOwnerPlanReview(read, "logs/status.jsonl", [rel])).toBe(false);
  });

  it("hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW", () => {
    const verifyMismatch = [
      "Question: PLAN_REVIEW",
      "From: verify",
      "",
      "**Q1 — Plan review:** Continue?",
      "A) Accept — proceed",
      "B) Stop — halt",
      "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const first = rowDir(verifyMismatch, [
      startRow(true),
      planCountsRow(),
      answerRow(1, "A", { workflow: "build", by: "owner", assumed: false }),
    ]);
    expect(hasOwnerPlanReview(first.read, "logs/status.jsonl", [first.rel])).toBe(false);

    const questionMismatch = [
      "Question: CHALLENGE",
      "From: plan",
      "",
      "**Q1 — Plan review:** Continue?",
      "A) Accept — proceed",
      "B) Stop — halt",
      "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const second = rowDir(questionMismatch, [
      startRow(true),
      planCountsRow(),
      answerRow(1, "A", { workflow: "build", by: "owner", assumed: false }),
    ]);
    expect(hasOwnerPlanReview(second.read, "logs/status.jsonl", [second.rel])).toBe(false);
  });

  const makeDiskReader =
    (tree: string, calls: string[]) =>
    (target: string): string | null => {
      calls.push(target);
      const abs = path.join(tree, target);
      return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
    };

  it("suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty", () => {
    const { tree, rel } = rowDir(PLAN_REVIEW_FILE, [
      startRow(true),
      planCountsRow(),
      answerRow(1, "A", { workflow: "build", by: "owner", assumed: false }),
    ]);
    const calls: string[] = [];
    const diskRead = makeDiskReader(tree, calls);

    expect(() => hasOwnerPlanReview(diskRead, "", [rel])).not.toThrow();
    expect(hasOwnerPlanReview(diskRead, "", [rel])).toBe(true);
    expect(() => suppressedPlanReviewFiles(diskRead, "", [rel])).not.toThrow();
    expect(suppressedPlanReviewFiles(diskRead, "", [rel])).toEqual(new Set([rel]));
    expect(calls).not.toContain("");
  });
});

const WHO_PLAN = "docs/plans/202612/x-plan.md";

/** A plan with one challenge task block per `[task, severity, fixable]`. */
const whoPlan = (tasks: Array<[number, string, boolean]>) =>
  [
    "<!-- bkit:group 1 start -->",
    "### TASK GROUP 1: findings",
    ...tasks.map(([n, sev, fix]) =>
      [
        `<!-- bkit:task ${n} start -->`,
        `- [ ] **TASK ${n}:** a finding`,
        `  **Severity:** ${sev} · **Fixable:** ${fix} · **Location:** \`src/a.ts:10\` · **Round:** 1`,
        "  - **DONE WHEN:** it is fixed",
        `<!-- bkit:task ${n} end -->`,
      ].join("\n"),
    ),
    "<!-- bkit:group 1 end -->",
  ].join("\n");

const whoItem = (n: number, title: string, rec: string, opts = ["Accept", "Fix now"]) =>
  [
    `**Q${n} — ${title}:** something to decide. Accept it?`,
    ...opts.map((o, k) => `${String.fromCharCode(65 + k)}) ${o} — what it does`),
    `Recommended: ${rec}`,
    "Default if unanswered: the run waits for you",
    "",
  ].join("\n");

/** A pause file under a tree: header, items, an optional loop `decision-counts` row, an optional plan. */
function whoPause(o: {
  question: string;
  from: string;
  items: string[];
  loop?: boolean;
  plan?: string;
}) {
  const dir = pauseDir(
    [
      `Question: ${o.question}`,
      `From: ${o.from}`,
      `Plan: ${WHO_PLAN}`,
      "Group: 1",
      "",
      ...o.items,
    ].join("\n"),
  );
  fs.writeFileSync(
    path.join(dir.logDir, "status.jsonl"),
    [startRow(true), ...(o.loop === true ? [countsRow()] : [])]
      .map((r) => JSON.stringify(r))
      .join("\n") + "\n",
  );
  if (o.plan !== undefined) {
    fs.mkdirSync(path.join(dir.tree, path.dirname(WHO_PLAN)), { recursive: true });
    fs.writeFileSync(path.join(dir.tree, WHO_PLAN), o.plan);
  }
  const items = decisionItems(dir.read, dir.rel);
  const item = (n: number) => items.find((i) => i.n === n)!;
  return { ...dir, item };
}

describe("whoMayAnswer", () => {
  it("a verify loop question is the manager's for every option", () => {
    for (const [question, from, point] of [
      ["VERIFY_GAPS", "verify", "build.verify"],
      ["VERIFY_GAPS", "holistic", "build.holistic"],
      ["TESTS_LOOP", "tests", "build.tests"],
    ] as const) {
      const d = whoPause({
        question,
        from,
        loop: true,
        items: [whoItem(2, "Task 3", "B) Fix now — step 1: it is broken")],
      });
      const q1 = d.item(1);
      expect(q1.options.length).toBeGreaterThan(0);
      for (const option of q1.options) {
        const who = whoMayAnswer(d.read, d.rel, q1, option);
        expect(who.by, `${from} ${option}`).toBe("manager");
        expect(who.point).toContain(point);
      }
    }
  });

  it("a verify gap is the manager's to fix and the owner's to accept", () => {
    const d = whoPause({
      question: "VERIFY_GAPS",
      from: "verify",
      loop: true,
      items: [whoItem(2, "Task 3", "B) Fix now — step 1: it is broken")],
    });
    const q2 = d.item(2);
    const fix = whoMayAnswer(d.read, d.rel, q2, "Fix now");
    expect(fix.by).toBe("manager");
    expect(fix.point).toContain("build.verify");
    expect(whoMayAnswer(d.read, d.rel, q2, "Accept")).toEqual({
      by: "owner",
      point: "workflow:build.hard-blocker-accept",
    });
  });

  it("a challenge Accept is the manager's for MEDIUM and the owner's for HIGH", () => {
    const d = whoPause({
      question: "CHALLENGE",
      from: "verify",
      plan: whoPlan([
        [3, "MEDIUM", true],
        [4, "HIGH", true],
        [5, "LOW", true],
        [6, "MEDIUM", false],
      ]),
      items: [
        whoItem(2, "Task 3 [src/a.ts:10]", "A) Accept — step 5: capped"),
        whoItem(3, "Task 4 [src/a.ts:10]", "B) Fix now — step 1: unsafe"),
        whoItem(4, "Task 5 [src/a.ts:10]", "A) Accept — step 5: minor"),
        whoItem(5, "Task 6 [src/a.ts:10]", "A) Accept — step 5: minor"),
      ],
    });
    const accept = (n: number) => whoMayAnswer(d.read, d.rel, d.item(n), "Accept");
    expect(accept(2).by).toBe("manager");
    expect(accept(2).point).toContain("build.challenge");
    expect(accept(3)).toEqual({ by: "owner", point: "workflow:build.hard-blocker-accept" });
    expect(accept(4).by).toBe("manager");
    expect(accept(5).by).toBe("owner");
    const fix = whoMayAnswer(d.read, d.rel, d.item(3), "Fix now");
    expect(fix.by).toBe("manager");
    expect(fix.point).toContain("build.challenge");
  });

  it("whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example", () => {
    const fenced = [
      "# Plan",
      "",
      "An example block:",
      "",
      "```markdown",
      "<!-- bkit:task 3 start -->",
      "- [ ] **TASK 3:** a finding",
      "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:10` · **Round:** 1",
      "<!-- bkit:task 3 end -->",
      "```",
      "",
      whoPlan([[3, "MEDIUM", true]]),
      "",
    ].join("\n");
    const d = whoPause({
      question: "CHALLENGE",
      from: "verify",
      plan: fenced,
      items: [whoItem(2, "Task 3 [src/a.ts:10]", "A) Accept — step 5: capped")],
    });
    const accept = whoMayAnswer(d.read, d.rel, d.item(2), "Accept");
    expect(accept.by).toBe("manager");
    expect(accept.point).toContain("build.challenge");
  });

  it("a challenge finding with no readable severity is the owner's to accept", () => {
    const items = [whoItem(2, "Task 3 [src/a.ts:10]", "A) Accept — step 5: capped")];
    const missingPlan = whoPause({ question: "CHALLENGE", from: "verify", items });
    expect(whoMayAnswer(missingPlan.read, missingPlan.rel, missingPlan.item(2), "Accept").by).toBe(
      "owner",
    );
    const noTask = whoPause({
      question: "CHALLENGE",
      from: "verify",
      plan: whoPlan([[9, "MEDIUM", true]]),
      items,
    });
    expect(whoMayAnswer(noTask.read, noTask.rel, noTask.item(2), "Accept").by).toBe("owner");
    const noSeverity = whoPause({
      question: "CHALLENGE",
      from: "verify",
      plan: "<!-- bkit:task 3 start -->\n- [ ] **TASK 3:** a finding\n<!-- bkit:task 3 end -->\n",
      items,
    });
    expect(whoMayAnswer(noSeverity.read, noSeverity.rel, noSeverity.item(2), "Accept").by).toBe(
      "owner",
    );
  });

  it("an item with no recommended option is the owner's for every option", () => {
    const d = whoPause({
      question: "VERIFY_GAPS",
      from: "verify",
      items: [
        whoItem(2, "Task 3", "none — only the owner may decide this", [
          "Accept",
          "Fix now",
          "Stop",
        ]),
      ],
    });
    const q2 = d.item(2);
    expect(q2.recommended).toBeNull();
    for (const option of q2.options) {
      expect(whoMayAnswer(d.read, d.rel, q2, option)).toEqual({
        by: "owner",
        point: "workflow:build.hard-blocker-accept",
      });
    }
  });

  it("a Sensitive files item is the owner's for every option", () => {
    const d = whoPause({
      question: "VERIFY_GAPS",
      from: "verify",
      items: [
        whoItem(2, "Task 3 — .github/workflows/ci.yml — Sensitive files", "B) Fix now — step 1: x"),
      ],
    });
    const q2 = d.item(2);
    for (const option of q2.options) {
      expect(whoMayAnswer(d.read, d.rel, q2, option)).toEqual({
        by: "owner",
        point: "workflow:build.sensitive-file",
      });
    }
  });

  it("a plan review's Accept is the manager's and names ask:build.plan", () => {
    const d = whoPause({
      question: "PLAN_REVIEW",
      from: "plan",
      items: [
        whoItem(1, "Plan review", "A) Accept — step 5: the plan is ready", ["Accept", "Stop"]),
      ],
    });
    for (const option of ["Accept", "Stop"]) {
      expect(whoMayAnswer(d.read, d.rel, d.item(1), option)).toEqual({
        by: "manager",
        point: "ask:build.plan",
      });
    }
  });

  /** A Sensitive files gap item for `file`, which carries out no earlier decision. */
  const protectedItem = (n: number, file: string) =>
    whoItem(
      n,
      `Task 3 — ${file} — Sensitive files`,
      "none — only you can approve a sensitive-file change",
    );

  /** A plan review listing `change` as its sensitive-file change, over a plan that declares it. */
  const listingReview = (change: string) =>
    whoPause({
      question: "PLAN_REVIEW",
      from: "plan",
      plan: [
        "# Plan",
        "",
        "## Breaking Changes & Naming Review",
        `**Sensitive-file changes:** ${change}`,
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
      items: [
        [
          "**Q1 — Plan review:** Is the plan ready?",
          "",
          `Sensitive-file changes: ${change}`,
          "",
          "A) Accept — the plan is built",
          "B) Stop — the run ends here",
          "Recommended: none — only you can approve a sensitive-file change",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      ],
    });
  const GATE_CHANGE = "`scripts/gate/bkit-text-ceiling.mjs` — count words per issue";
  const CI_CHANGE = "`.github/workflows/ci.yml` — add cache step";

  it("a protected-file fix that no earlier decision covers goes to the manager", () => {
    const d = whoPause({
      question: "VERIFY_GAPS",
      from: "verify",
      items: [protectedItem(2, "scripts/gate/bkit-text-ceiling.mjs")],
    });
    const q2 = d.item(2);
    expect(q2.recommended).toBeNull();
    expect(whoMayAnswer(d.read, d.rel, q2, "Fix now")).toEqual({
      by: "manager",
      point: "workflow:build.sensitive-file",
    });
    expect(whoMayAnswer(d.read, d.rel, q2, "Accept")).toEqual({
      by: "owner",
      point: "workflow:build.sensitive-file",
    });
  });

  it("a plan review that lists protected changes goes to the manager", () => {
    const d = listingReview(GATE_CHANGE);
    expect(whoMayAnswer(d.read, d.rel, d.item(1), "Accept").by).toBe("manager");

    const statusPath = path.join(d.logDir, "status.jsonl");
    const acceptedBy = (answer: string, row: { by: string; assumed: boolean }) => {
      fs.writeFileSync(
        statusPath,
        [
          startRow(true),
          statusRow("decision-counts", { sourceChanged: false, gate: "PASS" }),
          answerRow(1, answer, { ...row, questionHash: planReviewHash(d.read(d.rel)!) }),
        ]
          .map((r) => JSON.stringify(r))
          .join("\n") + "\n",
      );
      return approvedPlanReviewSensitiveChanges(d.read, d.rel);
    };
    expect(acceptedBy("Accept — ready", { by: "owner", assumed: false })).toBe(GATE_CHANGE);
    expect(acceptedBy("Accept (assumed) — ready", { by: "manager", assumed: true })).toBe(
      GATE_CHANGE,
    );

    const ci = listingReview(CI_CHANGE);
    expect(whoMayAnswer(ci.read, ci.rel, ci.item(1), "Accept")).toEqual({
      by: "owner",
      point: "workflow:build.sensitive-file",
    });
  });

  it("CI, environment, serious findings and verify gaps stay with the owner", () => {
    const gaps = whoPause({
      question: "VERIFY_GAPS",
      from: "verify",
      items: [
        protectedItem(2, "scripts/gate/bkit-text-ceiling.mjs"),
        protectedItem(3, ".github/workflows/ci.yml"),
        protectedItem(4, ".env.local"),
        whoItem(5, "Task 4", "B) Fix now — step 1: it is broken"),
      ],
    });
    const who = (n: number, option: string) =>
      whoMayAnswer(gaps.read, gaps.rel, gaps.item(n), option);
    expect(who(2, "Fix now").by, "the control: a plain protected fix").toBe("manager");
    for (const [n, option] of [
      [2, "Accept"],
      [3, "Fix now"],
      [3, "Accept"],
      [4, "Fix now"],
      [4, "Accept"],
      [5, "Accept"],
    ] as const) {
      expect(who(n, option).by, `Q${n} ${option}`).toBe("owner");
    }
    const serious = whoPause({
      question: "CHALLENGE",
      from: "verify",
      plan: whoPlan([[3, "HIGH", true]]),
      items: [whoItem(2, "Task 3 [src/a.ts:10]", "B) Fix now — step 1: unsafe")],
    });
    expect(whoMayAnswer(serious.read, serious.rel, serious.item(2), "Accept")).toEqual({
      by: "owner",
      point: "workflow:build.hard-blocker-accept",
    });
  });

  it("release, deployment, infrastructure and repository-access files stay with the owner", () => {
    const outside = [
      ".github/release.yml",
      ".releaserc.json",
      ".npmrc",
      "scripts/deploy.sh",
      "scripts/deploy/run.sh",
      "scripts/release/publish.mjs",
      "scripts/release-tools/tag.mjs",
      "scripts/publish.sh",
      "scripts/publish*",
      "deploy/prod.yaml",
      "./deployment/prod.yaml",
      "tools/release/",
      "infra/main.tf",
      "vercel.json",
      "Dockerfile",
      ".github/CODEOWNERS",
      ".github/rulesets/main.json",
    ];
    for (const file of outside) {
      const d = whoPause({
        question: "VERIFY_GAPS",
        from: "verify",
        items: [protectedItem(2, file)],
      });
      expect(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by, file).toBe("owner");
      const review = listingReview(`\`${file}\` — change it`);
      expect(whoMayAnswer(review.read, review.rel, review.item(1), "Accept").by, file).toBe(
        "owner",
      );
    }
    for (const file of [
      "scripts/gate/bkit-text-ceiling.mjs",
      ".bkit/core/engine/audits/repo/release-workflow.test.ts",
      "docs/deployments.md",
      "src/publish.ts",
      "https://github.com/a/b/releases/tag/v1.0.0",
    ]) {
      expect(OWNER_ONLY_PROTECTED_PATH.test(file), file).toBe(false);
    }
  });

  it("the owner keeps every release, deployment, infrastructure, CI and secret file the landing review listed", () => {
    const listed = [
      "deployments/prod.yaml",
      "releases/v1.yml",
      "kubernetes/x.yaml",
      "infra/",
      "terraform/",
      ".github/",
      ".github/*",
      ".github/**",
      "scripts/bkit-release.mjs",
      "scripts/prod-deploy.sh",
      "scripts/npm-publish.mjs",
      ".gitlab-ci.yml",
      ".circleci/config.yml",
      "Jenkinsfile",
      "azure-pipelines.yml",
      "config/secrets.yml",
      "credentials.json",
      ".dev.vars",
      "fly.production.toml",
      "serverless.yml",
      ".github/release-please.yml",
      "release-please-config.json",
    ];
    for (const file of listed) {
      const d = whoPause({
        question: "VERIFY_GAPS",
        from: "verify",
        items: [protectedItem(2, file)],
      });
      expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by, file).toBe("owner");
      const review = listingReview(`\`${file}\` — change it`);
      expect
        .soft(whoMayAnswer(review.read, review.rel, review.item(1), "Accept").by, file)
        .toBe("owner");
    }
    for (const file of [
      ".github/ISSUE_TEMPLATE/bug.md",
      "docs/releases.md",
      "docs/deployments.md",
      "docs/security.md",
      ".bkit/core/engine/commands/workflow/decisions.ts",
    ]) {
      expect.soft(OWNER_ONLY_PROTECTED_PATH.test(file), file).toBe(false);
      const d = whoPause({
        question: "VERIFY_GAPS",
        from: "verify",
        items: [protectedItem(2, file)],
      });
      expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by, file).toBe("manager");
    }
  });

  /** Expects the owner for each file, both as a `Fix now` and as a plan review's `Accept`. */
  const expectOwnerOnly = (files: readonly string[]) => {
    for (const file of files) {
      const d = whoPause({
        question: "VERIFY_GAPS",
        from: "verify",
        items: [protectedItem(2, file)],
      });
      expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by, file).toBe("owner");
      const review = listingReview(`\`${file}\` — change it`);
      expect
        .soft(whoMayAnswer(review.read, review.rel, review.item(1), "Accept").by, file)
        .toBe("owner");
    }
  };

  it("the owner keeps named env files, key files and the other CI and deployment files", () => {
    expectOwnerOnly([
      "config/prod.env",
      ".aws/credentials",
      ".travis.yml",
      "bitbucket-pipelines.yml",
      "deploy.sh",
      ".buildkite/pipeline.yml",
      "cloudbuild.yaml",
      "config/master.key",
      "certs/server.pem",
      "id_rsa",
      "service-account.json",
      "bin/deploy",
      "Procfile",
      "render.yaml",
      "Pulumi.yaml",
    ]);
    for (const file of ["process.env", "import.meta.env", "docs/deployments.md"]) {
      expect.soft(OWNER_ONLY_PROTECTED_PATH.test(file), file).toBe(false);
    }
  });

  it("host permission and hook registration files stay with the owner", () => {
    const hostFiles = [
      ".claude/settings.json",
      ".cursor/hooks.json",
      ".cursor/cli.json",
      ".codex/hooks.json",
      ".codex/rules/bkit.rules",
      ".opencode/opencode.json",
      ".agents/hooks.json",
      ".agents/plugins/bkit/hooks.json",
    ];
    expectOwnerOnly([...hostFiles.map((file) => `.bkit/shared/${file}`), ...hostFiles]);
    expect(OWNER_ONLY_PROTECTED_PATH.test("scripts/gate/bkit-text-ceiling.mjs")).toBe(false);
  });

  it("CI, deployment and secret files of other common hosts stay with the owner", () => {
    expectOwnerOnly([
      "bitbucket-pipelines.yml",
      ".drone.yml",
      "buildspec.yml",
      "railway.json",
      "firebase.json",
      "cdk.json",
      "charts/app/values.yaml",
      "config/deploy.yml",
      "tools/deploy.sh",
      "config/secret.json",
      ".sops.yaml",
    ]);
    for (const file of [
      "process.env",
      "import.meta.env",
      ".github/ISSUE_TEMPLATE/bug.md",
      "docs/releases.md",
      "docs/deployments.md",
      "docs/security.md",
      ".bkit/core/engine/commands/workflow/decisions.ts",
    ]) {
      expect.soft(OWNER_ONLY_PROTECTED_PATH.test(file), file).toBe(false);
    }
  });

  it("the owner keeps the CI, secret and script files that the landing review of group 2 listed", () => {
    expectOwnerOnly([
      ".travis.yml",
      "bitbucket-pipelines.yml",
      ".buildkite/",
      ".drone.yml",
      "secret.json",
      "config/secret.yml",
      ".secrets",
      "certs/server.pem",
      "config/master.key",
      "id_rsa",
      "id_ed25519",
      "deploy.sh",
      "bin/deploy.sh",
      "release.sh",
      "bin/release.sh",
    ]);
    for (const file of [
      "src/publish.ts",
      "docs/releases.md",
      "docs/deployments.md",
      "docs/security.md",
      ".bkit/core/engine/audits/repo/release-workflow.test.ts",
      "scripts/gate/bkit-text-ceiling.mjs",
    ]) {
      expect.soft(OWNER_ONLY_PROTECTED_PATH.test(file), file).toBe(false);
    }
  });

  it("code expressions such as ctx.env and row.key do not send a question to the owner", () => {
    for (const expression of [
      "Deno.env.get",
      "Bun.env",
      "ctx.env",
      "options.env",
      "event.key",
      "row.key",
      "x.key ===",
    ]) {
      const sentence = `Should the handler still read ${expression} before the call returns?`;
      expect.soft(OWNER_ONLY_PROTECTED_PATH.test(expression), expression).toBe(false);
      expect.soft(OWNER_ONLY_PROTECTED_PATH.test(sentence), sentence).toBe(false);
      const d = whoPause({
        question: "VERIFY_GAPS",
        from: "verify",
        items: [
          protectedItem(2, "scripts/gate/bkit-text-ceiling.mjs").replace(
            "something to decide. Accept it?",
            sentence,
          ),
        ],
      });
      expect.soft(d.item(2).text, expression).toContain(sentence);
      expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by, sentence).toBe("manager");
    }

    expectOwnerOnly([
      // Environment and key files, on both slash styles where they have a folder.
      "config/prod.env",
      "config\\prod.env",
      "prod.env",
      "master.key",
      "server.key",
      "certs/x.key",
      "certs\\x.key",
      "*.key",
      "*.pem",
      // One backslash path for each folder pattern.
      ".aws\\credentials",
      ".claude\\settings.json",
      ".cursor\\hooks.json",
      ".codex\\hooks.json",
      ".opencode\\opencode.json",
      ".agents\\plugins\\bkit\\hooks.json",
      ".buildkite\\pipeline.yml",
      "bin\\deploy",
      "charts\\app\\values.yaml",
      "config\\deploy.yml",
    ]);
  });

  it("an edit of the network allowlist stays with the owner", () => {
    expectOwnerOnly([
      ".bkit/allowlist.json",
      ".bkit\\allowlist.json",
      "the allowed-domains block in .agents/context.md",
      // The file that declares the hosts, named without its block.
      ".agents/context.md",
    ]);
    // Only that file: its neighbours stay with the manager.
    expect.soft(OWNER_ONLY_PROTECTED_PATH.test(".agents/rules.md")).toBe(false);
  });

  it("an edit of the mcp-servers block stays with the owner", () => {
    expectOwnerOnly(["the mcp-servers block in .agents/context.md", ".agents/context.md"]);
    expect.soft(OWNER_ONLY_PROTECTED_PATH.test(".agents/skills.md")).toBe(false);
  });

  it("an unknown pause question is the owner's and reads unclassified", () => {
    const d = whoPause({
      question: "SOMETHING_NEW",
      from: "verify",
      items: [whoItem(2, "Task 3", "B) Fix now — step 1: x")],
    });
    for (const option of d.item(2).options) {
      expect(whoMayAnswer(d.read, d.rel, d.item(2), option)).toEqual({
        by: "owner",
        point: "unclassified",
      });
    }
  });

  it("each owner-only pause question names its table point", () => {
    const cases: Array<[string, string, string[], string]> = [
      ["CHECK_HARM", "verify", ["Run check", "Skip check", "Stop"], "workflow:build.check-harm"],
      ["UNSETTLED", "verify", ["Try again", "Stop"], "workflow:build.unsettled"],
      ["UNPROVEN", "tests", ["Accept", "Stop"], "workflow:build.test-exception"],
      ["CHANGED_TESTS", "summary", ["Accept", "Stop"], "workflow:build.test-exception"],
    ];
    for (const [question, from, opts, point] of cases) {
      const d = whoPause({
        question,
        from,
        items: [whoItem(2, "Task 3", `A) ${opts[0]} — step 5: fine`, opts)],
      });
      for (const option of opts) {
        expect(whoMayAnswer(d.read, d.rel, d.item(2), option), `${question} ${option}`).toEqual({
          by: "owner",
          point,
        });
      }
    }
  });

  it("whoMayAnswer keeps Fixable: false architectural findings and forbids-it or test-loosened hard blockers owner-only even when item text mentions protected files", () => {
    const carriedOut = {
      words: "Split is right",
      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762",
    };
    const challenge = whoPause({
      question: "CHALLENGE",
      from: "challenge",
      plan: whoPlan([[3, "HIGH", false]]),
      items: [
        [
          "**Q2 — Task 3 [src/a.ts:10]:** Architectural gap in a protected file flow. Fix it now?",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — architectural decision on a protected file",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      ],
    });
    expect(
      whoMayAnswer(challenge.read, challenge.rel, challenge.item(2), "Fix now", carriedOut),
    ).toEqual({
      by: "owner",
      point: "workflow:build.hard-blocker-accept",
    });

    const blockers = whoPause({
      question: "VERIFY_GAPS",
      from: "verify",
      items: [
        [
          "**Q2 — Task 4 [src/b.ts:10]:** No downgrades / Fix code not gates forbids it for a sensitive file.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — Fix code not gates forbids it",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
        [
          "**Q3 — Task 5 [src/c.ts:10]:** test-loosened on a protected file test.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — test-loosened on protected file coverage",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
        [
          "**Q4 — Task 6 [src/d.ts:10]:** exception-refused for a sensitive file test.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — exception-refused on sensitive file test",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
        [
          "**Q5 — Task 7 [src/e.ts:10]:** no-test-first for a protected file change.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — no-test-first for protected file edit",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      ],
    });
    for (const q of [2, 3, 4, 5]) {
      expect(
        whoMayAnswer(blockers.read, blockers.rel, blockers.item(q), "Fix now", carriedOut),
        `Q${q}`,
      ).toEqual({
        by: "owner",
        point: "workflow:build.hard-blocker-accept",
      });
    }
  });

  it("whoMayAnswer keeps a test-wrong hard blocker owner-only when its text mentions a protected file", () => {
    const d = whoPause({
      question: "VERIFY_GAPS",
      from: "verify",
      items: [
        [
          "**Q2 — Task 4 [src/b.ts:10]:** test-wrong on a protected file test.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — test-wrong on protected file coverage",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      ],
    });
    expect(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now")).toEqual({
      by: "owner",
      point: "workflow:build.hard-blocker-accept",
    });
  });

  it("whoMayAnswer keeps Sensitive files-titled Fixable: false or Fix code not gates items and bold Fixable: false overflow items owner-only", () => {
    const carriedOut = {
      words: "Split is right",
      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762",
    };
    const sensitiveChallenge = whoPause({
      question: "CHALLENGE",
      from: "challenge",
      plan: whoPlan([[3, "HIGH", false]]),
      items: [
        [
          "**Q2 — Task 3 [src/a.ts:10] — Sensitive files:** Architectural redesign touching a protected file. Fix it now?",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — architectural decision on a sensitive file",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      ],
    });
    expect(
      whoMayAnswer(
        sensitiveChallenge.read,
        sensitiveChallenge.rel,
        sensitiveChallenge.item(2),
        "Fix now",
        carriedOut,
      ),
    ).toEqual({
      by: "owner",
      point: "workflow:build.hard-blocker-accept",
    });

    const sensitiveBlockers = whoPause({
      question: "VERIFY_GAPS",
      from: "verify",
      items: [
        [
          "**Q2 — Task 4 [src/b.ts:10] — Sensitive files:** Fix code not gates forbids it for a protected file.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — Fix code not gates forbids it",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
        [
          "**Q3 — Task 5 [src/c.ts:10] — Sensitive files:** No downgrades forbids it on a sensitive file.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — No downgrades forbids it",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
        [
          "**Q4 — Task 6 [src/d.ts:10] — Sensitive files:** test-loosened on a protected file test.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — test-loosened",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
        [
          "**Q5 — Task 7 [src/e.ts:10] — Sensitive files:** exception-refused on a sensitive file test.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — exception-refused",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      ],
    });
    for (const q of [2, 3, 4, 5]) {
      expect(
        whoMayAnswer(
          sensitiveBlockers.read,
          sensitiveBlockers.rel,
          sensitiveBlockers.item(q),
          "Fix now",
          carriedOut,
        ),
        `Sensitive files Q${q}`,
      ).toEqual({
        by: "owner",
        point: "workflow:build.hard-blocker-accept",
      });
    }

    const boldOverflow = whoPause({
      question: "CHALLENGE",
      from: "challenge",
      plan: whoPlan([[1, "MEDIUM", true]]),
      items: [
        [
          "**Q2 — Overflow finding [src/f.ts:10]:** **Class:** architectural · **Fixable:** false — protected file redesign.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — sensitive file architectural finding",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
        [
          "**Q3 — Overflow finding [src/g.ts:20] — Sensitive files:** **Fixable:** false on a sensitive file.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — Sensitive files",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      ],
    });
    for (const q of [2, 3]) {
      expect(
        whoMayAnswer(
          boldOverflow.read,
          boldOverflow.rel,
          boldOverflow.item(q),
          "Fix now",
          carriedOut,
        ),
        `Bold overflow Q${q}`,
      ).toEqual({
        by: "owner",
        point: "workflow:build.hard-blocker-accept",
      });
    }
  });

  it("whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan block owner-only", () => {
    const carriedOut = {
      words: "Split is right",
      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762",
    };
    const overflowItems = [
      [
        "**Q2 — Overflow finding [src/a.ts:10] — Sensitive files:** Protected-file finding outside any plan task block.",
        "A) Accept — what it does",
        "B) Fix now — what it does",
        "Recommended: none — Sensitive files",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    ];

    const withPlan = whoPause({
      question: "CHALLENGE",
      from: "challenge",
      plan: whoPlan([[1, "MEDIUM", true]]),
      items: overflowItems,
    });
    expect(
      whoMayAnswer(withPlan.read, withPlan.rel, withPlan.item(2), "Fix now", carriedOut),
      "with plan file",
    ).toEqual({
      by: "owner",
      point: "workflow:build.hard-blocker-accept",
    });

    const missingPlan = whoPause({
      question: "CHALLENGE",
      from: "challenge",
      items: overflowItems,
    });
    expect(
      whoMayAnswer(missingPlan.read, missingPlan.rel, missingPlan.item(2), "Fix now", carriedOut),
      "with missing plan file",
    ).toEqual({
      by: "owner",
      point: "workflow:build.hard-blocker-accept",
    });
  });

  it("whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan task and alternate markdown Fixable false markers owner-only", () => {
    const carriedOut = {
      words: "Split is right",
      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762",
    };

    const untaskedOverflow = whoPause({
      question: "CHALLENGE",
      from: "challenge",
      plan: whoPlan([[1, "MEDIUM", true]]),
      items: [
        [
          "**Q2 — Untasked overflow [src/b.ts:12] — Sensitive files:** Protected-file challenge item with no plan task.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — Sensitive files",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      ],
    });
    expect(
      whoMayAnswer(
        untaskedOverflow.read,
        untaskedOverflow.rel,
        untaskedOverflow.item(2),
        "Fix now",
        carriedOut,
      ),
      "untasked CHALLENGE overflow",
    ).toEqual({
      by: "owner",
      point: "workflow:build.hard-blocker-accept",
    });

    const altMarkers = whoPause({
      question: "VERIFY_GAPS",
      from: "verify",
      items: [
        [
          "**Q2 — Task 4 [src/c.ts:10] — Sensitive files:** **Fixable**: false on a protected file.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — Sensitive files",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
        [
          "**Q3 — Task 5 [src/d.ts:10] — Sensitive files:** **Class**: architectural on a protected file.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — Sensitive files",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
        [
          "**Q4 — Task 6 [src/e.ts:10] — Sensitive files:** **Fixable:** `false` on a protected file.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — Sensitive files",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
        [
          "**Q5 — Task 7 [src/f.ts:10] — Sensitive files:** **Class:** `architectural` on a protected file.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — Sensitive files",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
        [
          "**Q6 — Task 8 [src/g.ts:10] — Sensitive files:** `Fixable`: `false` on a protected file.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — Sensitive files",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
        [
          "**Q7 — Task 9 [src/h.ts:10] — Sensitive files:** `Class`: `architectural` on a protected file.",
          "A) Accept — what it does",
          "B) Fix now — what it does",
          "Recommended: none — Sensitive files",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      ],
    });
    for (const q of [2, 3, 4, 5, 6, 7]) {
      expect(
        whoMayAnswer(altMarkers.read, altMarkers.rel, altMarkers.item(q), "Fix now", carriedOut),
        `alternate markdown marker Q${q}`,
      ).toEqual({
        by: "owner",
        point: "workflow:build.hard-blocker-accept",
      });
    }
  });
});

describe("UNPROVEN canonical titles and history-equivalent test proofs", () => {
  const SAMPLE_TEST = "src/sample.test.ts";
  const SAMPLE_TEST_NAME = "handles edge case";
  const SAMPLE_TEST_BODY = [
    'import { expect, it } from "vitest";',
    "",
    `it("${SAMPLE_TEST_NAME}", () => {`,
    "  expect(1 + 1).toBe(2);",
    "});",
    "",
    'it("sibling test", () => {',
    "  expect(true).toBe(true);",
    "});",
    "",
  ].join("\n");

  const sha256 = (text: string): string => createHash("sha256").update(text, "utf-8").digest("hex");
  const gitBlob = (text: string): string => {
    const buf = Buffer.from(text, "utf-8");
    return createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
  };

  function unprovenPauseText(
    title: string,
    opts: { rec?: string; options?: string[]; q?: number } = {},
  ): string {
    const q = opts.q ?? 1;
    const options = opts.options ?? ["Accept", "Stop"];
    const rec = opts.rec ?? "A) Accept — step 3: reviewer verified history equivalence";
    return [
      "Question: UNPROVEN",
      "From: tests",
      "Group: 1",
      "",
      whoItem(q, title, rec, options),
    ].join("\n");
  }

  function proofRow(
    content: string,
    overrides: Record<string, unknown> = {},
  ): Record<string, unknown> {
    return {
      type: "test-proof",
      workflow: "build",
      at: "2026-12-28T00:00:00Z",
      run: 1,
      proofId: "proof-1",
      evidenceHash: "e".repeat(64),
      task: 2,
      test: SAMPLE_TEST,
      testName: SAMPLE_TEST_NAME,
      candidateBlob: gitBlob(content),
      candidateFileSha256: sha256(content),
      candidateBlock: blockHash(content, SAMPLE_TEST_NAME),
      outcome: "history-equivalent",
      originalRed: { state: "red", blob: "a".repeat(40), block: "b".repeat(40) },
      testDiff: "",
      preFixSha: null,
      replayFailure: null,
      candidatePassed: true,
      reviewer: {
        artifact: "logs/build-test-proof-1.md",
        verdict: "HISTORY_EQUIVALENT",
        assertion: "asserts sum",
        rationale: "original red proved the same contract",
      },
      ...overrides,
    };
  }

  function unprovenDir(opts: {
    title?: string;
    rec?: string;
    options?: string[];
    fileContent?: string | null;
    rows?: object[];
    provenance?: number;
  }) {
    const title = opts.title ?? `Task 2 — ${SAMPLE_TEST} :: ${SAMPLE_TEST_NAME}`;
    const text = unprovenPauseText(title, { rec: opts.rec, options: opts.options });
    const rows = opts.rows ?? [
      startRow(true),
      countsRow({
        loop: undefined,
        gate: undefined,
        provenance: opts.provenance ?? PROVENANCE_VERSION,
      }),
    ];
    const dir = rowDir(text, rows);
    if (opts.fileContent !== null) {
      const content = opts.fileContent ?? SAMPLE_TEST_BODY;
      const abs = path.join(dir.tree, SAMPLE_TEST);
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(abs, content);
    }
    const items = decisionItems(dir.read, dir.rel);
    const q1 = items.find((i) => i.n === 1)!;
    return { ...dir, text, item: q1 };
  }

  it("newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName", () => {
    const canonical = unprovenPauseText(`Task 2 — ${SAMPLE_TEST} :: ${SAMPLE_TEST_NAME}`);
    const missingTestName = unprovenPauseText("Task 2 — src/sample.test.ts");
    const escapingPath = unprovenPauseText("Task 2 — ../outside.test.ts :: escapes");

    expect(parseUnprovenTitle(`Task 2 — ${SAMPLE_TEST} :: ${SAMPLE_TEST_NAME}`)).toEqual({
      task: 2,
      test: SAMPLE_TEST,
      testName: SAMPLE_TEST_NAME,
    });
    expect(parseUnprovenTitle("Task 2 — src/sample.test.ts")).toBeNull();
    expect(parseUnprovenTitle("Task 2 — ../outside.test.ts :: escapes")).toBeNull();

    expect(newPauseProblem(canonical)).toBeNull();
    expect(newPauseProblem(missingTestName)).not.toBeNull();
    expect(newPauseProblem(escapingPath)).not.toBeNull();

    expect(itemProblem(canonical, null, 2)).toBeNull();
    expect(itemProblem(missingTestName, null, 2)).not.toBeNull();
    expect(itemProblem(escapingPath, null, 2)).not.toBeNull();
  });

  it("checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers", () => {
    expect(PROVENANCE_VERSION).toBe(2);
    const legacyText = unprovenPauseText("Task 2 — legacy unproven summary");
    const v1 = rowDir(legacyText, [
      startRow(true),
      countsRow({ loop: undefined, gate: undefined, provenance: 1 }),
      answerRow(1, "Accept — owner waived", { by: "owner" }),
    ]);
    expect(checkProblem(v1.read, v1.rel)).toBeNull();
    expect(decisionItems(v1.read, v1.rel).find((i) => i.n === 1)?.decision).toBe(
      "Accept — owner waived",
    );

    const v2 = rowDir(legacyText, [
      startRow(true),
      countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      answerRow(1, "Accept — owner waived", { by: "owner" }),
    ]);
    expect(checkProblem(v2.read, v2.rel)).not.toBeNull();
  });

  it("whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof", () => {
    const d = unprovenDir({
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY),
        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      ],
    });
    expect(unprovenProofCheck(d.read, d.rel, d.item)).toMatchObject({
      eligible: true,
      proofId: "proof-1",
    });
    expect(whoMayAnswer(d.read, d.rel, d.item, "Accept")).toEqual({
      by: "manager",
      point: "workflow:build.test-proof-equivalent",
    });
  });

  it("whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits", () => {
    const nullBlock = unprovenDir({
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY, { candidateBlock: null }),
        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      ],
    });
    expect(unprovenProofCheck(nullBlock.read, nullBlock.rel, nullBlock.item)).toMatchObject({
      eligible: true,
      proofId: "proof-1",
    });
    expect(whoMayAnswer(nullBlock.read, nullBlock.rel, nullBlock.item, "Accept")).toEqual({
      by: "manager",
      point: "workflow:build.test-proof-equivalent",
    });

    const siblingEdited = SAMPLE_TEST_BODY.replace(
      "expect(true).toBe(true);",
      "expect(true).toBe(true); // sibling edit",
    );
    const preserved = unprovenDir({
      fileContent: siblingEdited,
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY),
        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      ],
    });
    expect(unprovenProofCheck(preserved.read, preserved.rel, preserved.item)).toMatchObject({
      eligible: true,
      proofId: "proof-1",
    });
    expect(whoMayAnswer(preserved.read, preserved.rel, preserved.item, "Accept")).toEqual({
      by: "manager",
      point: "workflow:build.test-proof-equivalent",
    });
  });

  it("whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none", () => {
    const owner = { by: "owner", point: "workflow:build.test-exception" };

    const driftedBlock = unprovenDir({
      fileContent: SAMPLE_TEST_BODY.replace("expect(1 + 1).toBe(2);", "expect(1 + 1).toBe(3);"),
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY),
        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      ],
    });
    expect(
      unprovenProofCheck(driftedBlock.read, driftedBlock.rel, driftedBlock.item),
    ).toMatchObject({
      eligible: false,
      cause: "block-drift",
      nextAction: "re-run bkit tests replay",
    });
    expect(whoMayAnswer(driftedBlock.read, driftedBlock.rel, driftedBlock.item, "Accept")).toEqual(
      owner,
    );

    const driftedFile = unprovenDir({
      fileContent: `${SAMPLE_TEST_BODY}// trailing edit\n`,
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY, { candidateBlock: null }),
        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      ],
    });
    expect(unprovenProofCheck(driftedFile.read, driftedFile.rel, driftedFile.item)).toMatchObject({
      eligible: false,
      cause: "file-hash-drift",
      nextAction: "re-run bkit tests replay",
    });
    expect(whoMayAnswer(driftedFile.read, driftedFile.rel, driftedFile.item, "Accept")).toEqual(
      owner,
    );

    const missingProof = unprovenDir({
      rows: [startRow(true), countsRow({ loop: undefined, gate: undefined, provenance: 2 })],
    });
    expect(
      unprovenProofCheck(missingProof.read, missingProof.rel, missingProof.item),
    ).toMatchObject({
      eligible: false,
      cause: "missing-proof",
      nextAction: "escalate to --by=owner",
    });
    expect(whoMayAnswer(missingProof.read, missingProof.rel, missingProof.item, "Accept")).toEqual(
      owner,
    );

    const redReplayedOnly = unprovenDir({
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY, {
          outcome: "red-replayed",
          reviewer: {
            artifact: "logs/build-test-proof-1.md",
            verdict: "REPLAY_PROVEN",
            assertion: "asserts sum",
            rationale: "replayed red",
          },
        }),
        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      ],
    });
    expect(
      unprovenProofCheck(redReplayedOnly.read, redReplayedOnly.rel, redReplayedOnly.item),
    ).toMatchObject({
      eligible: false,
      cause: "verdict-not-equivalent",
      nextAction: "escalate to --by=owner",
    });
    expect(
      whoMayAnswer(redReplayedOnly.read, redReplayedOnly.rel, redReplayedOnly.item, "Accept"),
    ).toEqual(owner);

    const missingBlockFile = unprovenDir({
      fileContent: null,
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY),
        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      ],
    });
    expect(
      unprovenProofCheck(missingBlockFile.read, missingBlockFile.rel, missingBlockFile.item),
    ).toMatchObject({
      eligible: false,
      cause: "block-drift",
      nextAction: "re-run bkit tests replay",
    });
    expect(
      whoMayAnswer(missingBlockFile.read, missingBlockFile.rel, missingBlockFile.item, "Accept"),
    ).toEqual(owner);

    const missingNullBlockFile = unprovenDir({
      fileContent: null,
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY, { candidateBlock: null }),
        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      ],
    });
    expect(
      unprovenProofCheck(
        missingNullBlockFile.read,
        missingNullBlockFile.rel,
        missingNullBlockFile.item,
      ),
    ).toMatchObject({
      eligible: false,
      cause: "file-hash-drift",
      nextAction: "re-run bkit tests replay",
    });
    expect(
      whoMayAnswer(
        missingNullBlockFile.read,
        missingNullBlockFile.rel,
        missingNullBlockFile.item,
        "Accept",
      ),
    ).toEqual(owner);

    const recNone = unprovenDir({
      rec: "none — only the owner may waive",
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY),
        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      ],
    });
    expect(whoMayAnswer(recNone.read, recNone.rel, recNone.item, "Accept")).toEqual(owner);
  });

  it("whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only", () => {
    const d = unprovenDir({
      options: ["Accept", "Stop", "Fix now"],
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY),
        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      ],
    });
    expect(whoMayAnswer(d.read, d.rel, d.item, "Accept")).toEqual({
      by: "manager",
      point: "workflow:build.test-proof-equivalent",
    });
    expect(whoMayAnswer(d.read, d.rel, d.item, "Stop")).toEqual({
      by: "owner",
      point: "workflow:build.test-exception",
    });
    expect(whoMayAnswer(d.read, d.rel, d.item, "Fix now")).toEqual({
      by: "owner",
      point: "workflow:build.test-exception",
    });
  });

  it("unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal", () => {
    const priorRun = unprovenDir({
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY),
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-28T01:00:00Z",
          decisionLayout: "rows",
        },
        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      ],
    });
    expect(unprovenProofCheck(priorRun.read, priorRun.rel, priorRun.item)).toMatchObject({
      eligible: false,
      cause: "missing-proof",
      nextAction: "escalate to --by=owner",
    });
    expect(whoMayAnswer(priorRun.read, priorRun.rel, priorRun.item, "Accept")).toEqual({
      by: "owner",
      point: "workflow:build.test-exception",
    });

    const traversal = unprovenDir({
      title: "Task 2 — ../outside.test.ts :: escapes",
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY, { test: "../outside.test.ts", testName: "escapes" }),
        countsRow({ loop: undefined, gate: undefined, provenance: 1 }),
      ],
    });
    expect(unprovenProofCheck(traversal.read, traversal.rel, traversal.item)).toMatchObject({
      eligible: false,
      cause: "title-unparseable",
      nextAction: "escalate to --by=owner",
    });
    expect(whoMayAnswer(traversal.read, traversal.rel, traversal.item, "Accept")).toEqual({
      by: "owner",
      point: "workflow:build.test-exception",
    });
  });

  it("whoMayAnswer keeps double-prefixed UNPROVEN Accept option owner-only", () => {
    const d = unprovenDir({
      options: ["A) Accept", "Stop"],
      rec: "A) A) Accept — step 3: reviewer verified history equivalence",
      rows: [
        startRow(true),
        proofRow(SAMPLE_TEST_BODY),
        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
      ],
    });
    expect(whoMayAnswer(d.read, d.rel, d.item, "A) Accept")).toEqual({
      by: "owner",
      point: "workflow:build.test-exception",
    });
  });
});

describe("planReviewSensitiveChanges", () => {
  it("keeps continuation lines when Sensitive-file changes starts inline on the label line", () => {
    const itemText = [
      "**Q1 — Plan review:** Sensitive-file changes: - `.github/workflows/ci.yml` — add unit shard",
      "- `.husky/pre-push` — enforce gate order",
      "Choosing `Accept` approves these listed edits. Accept the plan and start building?",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
    ].join("\n");
    expect(planReviewSensitiveChanges(itemText)).toBe(
      "- `.github/workflows/ci.yml` — add unit shard\n- `.husky/pre-push` — enforce gate order",
    );
  });

  it("stops before inline closing notes, Accept approves notes, and blank lines, and returns null for None", () => {
    const inlineClosing = [
      "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache. Choosing `Accept` approves them.",
      "Extra unrelated line.",
      "A) Accept — approve",
    ].join("\n");
    expect(planReviewSensitiveChanges(inlineClosing)).toBe(
      "`.github/workflows/ci.yml` — add cache",
    );

    const trailingAcceptApproves = [
      "**Q1 — Plan review:** Sensitive-file changes: - `.github/workflows/ci.yml` — add cache",
      "- `.husky/pre-push` — run checks",
      "Accept approves them.",
      "A) Accept — approve",
    ].join("\n");
    expect(planReviewSensitiveChanges(trailingAcceptApproves)).toBe(
      "- `.github/workflows/ci.yml` — add cache\n- `.husky/pre-push` — run checks",
    );

    const noneInline = [
      "**Q1 — Plan review:** Sensitive-file changes: None.",
      "Accept the plan and start building?",
      "A) Accept — approve",
    ].join("\n");
    expect(planReviewSensitiveChanges(noneInline)).toBeNull();
  });

  it("planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes", () => {
    const boldBeforeColon = [
      "**Q1 — Plan review:** **Sensitive-file changes**: `.github/workflows/ci.yml` — add cache step",
      "Accept the plan and start building?",
      "A) Accept — approve",
    ].join("\n");
    expect(planReviewSensitiveChanges(boldBeforeColon)).toBe(
      "`.github/workflows/ci.yml` — add cache step",
    );

    const genericInlineCode = [
      "**Q1 — Plan review:** The plan updates how `Sensitive-file changes:` is parsed without modifying any sensitive files. Accept the plan?",
      "A) Accept — approve",
    ].join("\n");
    expect(planReviewSensitiveChanges(genericInlineCode)).toBeNull();

    const prosePreceded = [
      "**Q1 — Plan review:** The plan updates how `Sensitive-file changes:` is parsed.",
      "**Sensitive-file changes**:",
      "- `.github/workflows/ci.yml` — add cache step",
      "Accept approves them.",
      "A) Accept — approve",
    ].join("\n");
    expect(planReviewSensitiveChanges(prosePreceded)).toBe(
      "- `.github/workflows/ci.yml` — add cache step",
    );

    const looseList = [
      "**Q1 — Plan review:** Sensitive-file changes:",
      "- `.github/workflows/ci.yml` — add unit shard",
      "",
      "- `.husky/pre-push` — enforce gate order",
      "",
      "Accept the plan and start building?",
      "A) Accept — approve",
    ].join("\n");
    const extractedLoose = planReviewSensitiveChanges(looseList);
    expect(extractedLoose).not.toBeNull();
    expect(extractedLoose).toContain("`.github/workflows/ci.yml` — add unit shard");
    expect(extractedLoose).toContain("`.husky/pre-push` — enforce gate order");
    expect(extractedLoose).not.toContain("Accept the plan");

    const inlineAcceptApproves = [
      "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache. Accept approves them.",
      "A) Accept — approve",
    ].join("\n");
    expect(planReviewSensitiveChanges(inlineAcceptApproves)).toBe(
      "`.github/workflows/ci.yml` — add cache",
    );

    const inlineBacktickAcceptApproves = [
      "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache. `Accept` approves those listed edits.",
      "A) Accept — approve",
    ].join("\n");
    expect(planReviewSensitiveChanges(inlineBacktickAcceptApproves)).toBe(
      "`.github/workflows/ci.yml` — add cache",
    );

    const inlineAcceptPlan = [
      "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache. Accept the plan and start building?",
      "A) Accept — approve",
    ].join("\n");
    expect(planReviewSensitiveChanges(inlineAcceptPlan)).toBe(
      "`.github/workflows/ci.yml` — add cache",
    );
  });

  const makePlanReviewRead = (files: Record<string, string>) => (rel: string) => files[rel] ?? null;

  it("approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions", () => {
    const planRel = "docs/plans/202612/1155-demo-plan.md";
    const decRel = "docs/plans/202612/logs/1155-demo/build-decision-1-1.md";
    const statusRel = "docs/plans/202612/logs/1155-demo/status.jsonl";
    const statusText = (decision: string) =>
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
      ].join("\n");

    const makeRead = (planText: string, decisionText: string) =>
      makePlanReviewRead({
        [planRel]: planText,
        [decRel]: decisionText,
        [statusRel]: `${statusText(decisionText)}\n`,
      });

    const nonePlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:** None.",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");

    const proseInjectedDecision = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** Check first: note that Sensitive-file changes: `.github/workflows/ci.yml` — add cache step appears in narrative prose.",
      "Accept the plan and start building?",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: A) Accept — step 5: ready",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");

    expect(planReviewSensitiveChanges(proseInjectedDecision)).toBeNull();
    expect(
      approvedPlanReviewSensitiveChanges(makeRead(nonePlan, proseInjectedDecision), decRel),
    ).toBeNull();

    const standaloneUnlistedDecision = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:**",
      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step. Accept approves them.",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    expect(
      approvedPlanReviewSensitiveChanges(makeRead(nonePlan, standaloneUnlistedDecision), decRel),
    ).toBeNull();

    const sensitivePlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:**",
      "- `.github/workflows/ci.yml` — add cache step",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");

    const earlierNoneBeforeRealList = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** Prior draft said Sensitive-file changes: None.",
      "**Sensitive-file changes:**",
      "- `.github/workflows/ci.yml` — add cache step. Accept approves them.",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");

    expect(planReviewSensitiveChanges(earlierNoneBeforeRealList)).toBe(
      "- `.github/workflows/ci.yml` — add cache step",
    );
    expect(
      approvedPlanReviewSensitiveChanges(
        makeRead(sensitivePlan, earlierNoneBeforeRealList),
        decRel,
      ),
    ).toBe("- `.github/workflows/ci.yml` — add cache step");
  });

  it("approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line", () => {
    const planRel = "docs/plans/202612/1155-torn-plan.md";
    const decRel = "docs/plans/202612/logs/1155-torn/build-decision-1-1.md";
    const statusRel = "docs/plans/202612/logs/1155-torn/status.jsonl";
    const planText = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const decisionText = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** **Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step. Choosing Accept approves those listed edits.",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const validStatusLines = [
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
        questionHash: planReviewHash(decisionText),
        assumed: false,
        at: "2026-12-27T00:02:00Z",
      }),
    ];
    const cleanRead = makePlanReviewRead({
      [planRel]: planText,
      [decRel]: decisionText,
      [statusRel]: `${validStatusLines.join("\n")}\n`,
    });
    expect(approvedPlanReviewSensitiveChanges(cleanRead, decRel)).toBe(
      "`.github/workflows/ci.yml` — add cache step",
    );

    const tornStatus = `${validStatusLines.join("\n")}\n{"type":"decision-answer","workflow":"build","file":"${decRel}","q":1,"answer":"Stop`;
    const tornRead = makePlanReviewRead({
      [planRel]: planText,
      [decRel]: decisionText,
      [statusRel]: tornStatus,
    });
    expect(approvedPlanReviewSensitiveChanges(tornRead, decRel)).toBeNull();
  });

  const readRawIf = (p: string): string | null =>
    fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null;

  it("approvedPlanReviewSensitiveChanges and planUntickedSensitiveChanges resolve Plan: against the decision checkout root and fall back to flat plan.md", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-open-dec-checkout-"));
    tmpDirs.push(tmp);
    const planRel = "docs/plans/202612/1155-wt-plan.md";
    const decAbs = path.join(tmp, "docs/plans/202612/logs/1155-wt/build-decision-1-1.md");
    const statusAbs = path.join(tmp, "docs/plans/202612/logs/1155-wt/status.jsonl");
    fs.mkdirSync(path.dirname(decAbs), { recursive: true });
    fs.writeFileSync(
      path.join(tmp, planRel),
      [
        "# Feature Plan",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    const decText = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** **Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step. Choosing Accept approves those listed edits.",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    fs.writeFileSync(decAbs, decText);
    fs.writeFileSync(
      statusAbs,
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
          file: "docs/plans/202612/logs/1155-wt/build-decision-1-1.md",
          at: "2026-12-27T00:01:00Z",
        }),
        JSON.stringify({
          type: "decision-answer",
          workflow: "build",
          file: "docs/plans/202612/logs/1155-wt/build-decision-1-1.md",
          q: 1,
          answer: "Accept — owner approved",
          by: "owner",
          questionHash: planReviewHash(decText),
          assumed: false,
          at: "2026-12-27T00:02:00Z",
        }),
      ].join("\n") + "\n",
    );

    // Raw filesystem reader relative to process.cwd() (not `tmp`), matching `decisions.ts` readIf.
    expect(approvedPlanReviewSensitiveChanges(readRawIf, decAbs)).toBe(
      "`.github/workflows/ci.yml` — add cache step",
    );
    expect(planUntickedSensitiveChanges(readRawIf, decAbs, decisionHeader(decText))).toBe(
      "`.github/workflows/ci.yml` — add cache step",
    );

    // Flat plan.md fallback when Plan: header and workflow-started.plan are absent.
    const flatRoot = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-open-dec-flat-"));
    tmpDirs.push(flatRoot);
    const flatLogDir = path.join(flatRoot, "logs");
    fs.mkdirSync(flatLogDir, { recursive: true });
    fs.writeFileSync(
      path.join(flatRoot, "plan.md"),
      [
        "# Feature Plan",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:** `.github/workflows/release.yml` — bump node",
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    const flatDec = path.join(flatLogDir, "build-decision-1-1.md");
    const flatDecText = "Question: PLAN_REVIEW\nFrom: plan\nPause step: 4\n";
    fs.writeFileSync(flatDec, flatDecText);
    expect(planUntickedSensitiveChanges(readRawIf, flatDec, decisionHeader(flatDecText))).toBe(
      "`.github/workflows/release.yml` — bump node",
    );
  });

  it("checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels", () => {
    const planRel = "docs/plans/202612/1155-t19-plan.md";
    const decRel = "docs/plans/202612/logs/1155-t19/build-decision-1-1.md";
    const statusRel = "docs/plans/202612/logs/1155-t19/status.jsonl";
    const ownerStatus = (decision: string) =>
      `${[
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
      ].join("\n")}\n`;

    // 1. Period-terminated plan entry paired with ". Choosing Accept approves them."
    const periodPlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step.",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const periodDecision = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** **Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step. Choosing Accept approves them.",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const periodRead = makePlanReviewRead({
      [planRel]: periodPlan,
      [decRel]: periodDecision,
      [statusRel]: ownerStatus(periodDecision),
    });
    expect(checkProblem(periodRead, decRel)).toBeNull();
    expect(approvedPlanReviewSensitiveChanges(periodRead, decRel)).toContain(
      "`.github/workflows/ci.yml` — add cache step",
    );

    // 2a. Non-hardcoded closing prose after a bullet list stops cleanly before the prose.
    const bulletPlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:**",
      "- `.github/workflows/ci.yml` — add cache step",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const closingProseDecision = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:**",
      "**Sensitive-file changes:**",
      "- `.github/workflows/ci.yml` — add cache step",
      "Review this diff before approving the build.",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const closingProseRead = makePlanReviewRead({
      [planRel]: bulletPlan,
      [decRel]: closingProseDecision,
      [statusRel]: ownerStatus(closingProseDecision),
    });
    expect(checkProblem(closingProseRead, decRel)).toBeNull();
    expect(approvedPlanReviewSensitiveChanges(closingProseRead, decRel)).toBe(
      "- `.github/workflows/ci.yml` — add cache step",
    );

    // 2b. Extra unlisted sensitive-file line is rejected symmetrically by both checkProblem and approvedPlanReviewSensitiveChanges.
    const extraLineDecision = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:**",
      "**Sensitive-file changes:**",
      "- `.github/workflows/ci.yml` — add cache step",
      "- `.github/workflows/release.yml` — bump node",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const extraLineRead = makePlanReviewRead({
      [planRel]: bulletPlan,
      [decRel]: extraLineDecision,
      [statusRel]: ownerStatus(extraLineDecision),
    });
    expect(checkProblem(extraLineRead, decRel)).not.toBeNull();
    expect(approvedPlanReviewSensitiveChanges(extraLineRead, decRel)).toBeNull();

    // 3. Multi-block standalone Sensitive-file changes: labels in Q1's stem.
    const multiBlockPlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:**",
      "- `.github/workflows/ci.yml` — add cache step",
      "",
      "**Sensitive-file changes:**",
      "- `.github/workflows/release.yml` — bump node",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const multiBlockQ1 = [
      "**Q1 — Plan review:**",
      "**Sensitive-file changes:**",
      "- `.github/workflows/ci.yml` — add cache step",
      "",
      "**Sensitive-file changes:**",
      "- `.github/workflows/release.yml` — bump node",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
    ].join("\n");
    const extractedMulti = planReviewSensitiveChanges(multiBlockQ1);
    expect(extractedMulti).toContain("`.github/workflows/ci.yml` — add cache step");
    expect(extractedMulti).toContain("`.github/workflows/release.yml` — bump node");

    const multiBlockDecision = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      multiBlockQ1,
      "",
    ].join("\n");
    const multiBlockRead = makePlanReviewRead({
      [planRel]: multiBlockPlan,
      [decRel]: multiBlockDecision,
      [statusRel]: ownerStatus(multiBlockDecision),
    });
    expect(checkProblem(multiBlockRead, decRel)).toBeNull();
    expect(approvedPlanReviewSensitiveChanges(multiBlockRead, decRel)).toContain(
      "`.github/workflows/release.yml` — bump node",
    );
  });

  it("planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative", () => {
    const planText = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");

    // 1. Stale/missing Plan: header falls back to workflow-started.plan for planUntickedSensitiveChanges and whoMayAnswer,
    //    while approvedPlanReviewSensitiveChanges still refuses an unreadable Plan: header.
    const realPlanRel = "docs/plans/202612/1155-t21-plan.md";
    const missingPlanRel = "docs/plans/202612/1155-typo-plan.md";
    const decRel = "docs/plans/202612/logs/1155-t21/build-decision-1-1.md";
    const statusRel = "docs/plans/202612/logs/1155-t21/status.jsonl";
    const staleDecText = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${missingPlanRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** The plan is ready to build. Accept it?",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: A) Accept — looks ready",
      "Default if unanswered: A) Accept",
      "",
    ].join("\n");
    const staleStatus = `${[
      JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-27T00:00:00Z",
        plan: realPlanRel,
      }),
      JSON.stringify({
        type: "decision-counts",
        workflow: "build",
        file: decRel,
        at: "2026-12-27T00:01:00Z",
      }),
    ].join("\n")}\n`;
    const staleRead = makePlanReviewRead({
      [realPlanRel]: planText,
      [decRel]: staleDecText,
      [statusRel]: staleStatus,
    });
    expect(planUntickedSensitiveChanges(staleRead, decRel, decisionHeader(staleDecText))).toBe(
      "`.github/workflows/ci.yml` — add cache step",
    );
    const staleQ1 = parseDecisionItems(staleDecText)[0]!;
    expect(whoMayAnswer(staleRead, decRel, staleQ1, "A) Accept — approve and build")).toEqual({
      by: "owner",
      point: "workflow:build.sensitive-file",
    });

    // 2. Relative worktree decision path resolves Plan: against the worktree prefix before /docs/plans/.
    const wtRel = ".worktrees/1155-wt";
    const wtPlanHeader = "docs/plans/202612/1155-wt-plan.md";
    const wtPlanKey = `${wtRel}/${wtPlanHeader}`;
    const wtDecRel = `${wtRel}/docs/plans/202612/logs/1155-wt/build-decision-1-1.md`;
    const wtStatusRel = `${wtRel}/docs/plans/202612/logs/1155-wt/status.jsonl`;
    const wtDecText = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${wtPlanHeader}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** The plan is ready to build. Accept it?",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: A) Accept — looks ready",
      "Default if unanswered: A) Accept",
      "",
    ].join("\n");
    const wtRead = makePlanReviewRead({
      [wtPlanKey]: planText,
      [wtDecRel]: wtDecText,
      [wtStatusRel]: `${JSON.stringify({
        type: "decision-counts",
        workflow: "build",
        file: wtDecRel,
        at: "2026-12-27T00:01:00Z",
      })}\n`,
    });
    expect(planUntickedSensitiveChanges(wtRead, wtDecRel, decisionHeader(wtDecText))).toBe(
      "`.github/workflows/ci.yml` — add cache step",
    );
    const wtQ1 = parseDecisionItems(wtDecText)[0]!;
    expect(whoMayAnswer(wtRead, wtDecRel, wtQ1, "A) Accept — approve and build")).toEqual({
      by: "owner",
      point: "workflow:build.sensitive-file",
    });
  });

  it("PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references", () => {
    const sensitivePlan = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const benignPlan = [
      "# Other Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:** None.",
      "",
    ].join("\n");
    const runPlanRel = "docs/plans/202612/1155-t24-plan.md";
    const decRel = "docs/plans/202612/logs/1155-t24/build-decision-1-1.md";
    const statusRel = "docs/plans/202612/logs/1155-t24/status.jsonl";
    const countsStatus = `${JSON.stringify({
      type: "decision-counts",
      workflow: "build",
      file: decRel,
      at: "2026-12-28T00:01:00Z",
    })}\n`;

    // 1. Mistyped/redirected Plan: header pointing to another benign plan while runPlanPath has unticked sensitive changes.
    const mistypedPlanRel = "docs/plans/202612/1155-other-plan.md";
    const mistypedDec = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${mistypedPlanRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** The plan is ready to build. Accept it?",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: A) Accept — looks ready",
      "Default if unanswered: A) Accept",
      "",
    ].join("\n");
    const mistypedRead = makePlanReviewRead({
      [runPlanRel]: sensitivePlan,
      [mistypedPlanRel]: benignPlan,
      [decRel]: mistypedDec,
      [statusRel]: countsStatus,
    });
    expect(checkProblem(mistypedRead, decRel)).not.toBeNull();
    const mistypedQ1 = parseDecisionItems(mistypedDec)[0]!;
    expect(whoMayAnswer(mistypedRead, decRel, mistypedQ1, "A) Accept — approve and build")).toEqual(
      {
        by: "owner",
        point: "workflow:build.sensitive-file",
      },
    );

    // 2. Escaping Plan: headers (parent-directory traversal and external absolute path) beside an unticked sensitive runPlanPath.
    for (const escapingPlan of ["../../outside-benign-plan.md", "/outside/benign-plan.md"]) {
      const escapingDec = [
        "Question: PLAN_REVIEW",
        "From: plan",
        `Plan: ${escapingPlan}`,
        "Pause step: 4",
        "",
        "**Q1 — Plan review:** The plan is ready to build. Accept it?",
        "A) Accept — approve and build",
        "B) Stop — hand over",
        "Recommended: A) Accept — looks ready",
        "Default if unanswered: A) Accept",
        "",
      ].join("\n");
      const escapingRead = makePlanReviewRead({
        [runPlanRel]: sensitivePlan,
        [escapingPlan]: benignPlan,
        [decRel]: escapingDec,
        [statusRel]: countsStatus,
      });
      expect(checkProblem(escapingRead, decRel), escapingPlan).not.toBeNull();
      const escapingQ1 = parseDecisionItems(escapingDec)[0]!;
      expect(
        whoMayAnswer(escapingRead, decRel, escapingQ1, "A) Accept — approve and build"),
        escapingPlan,
      ).toEqual({
        by: "owner",
        point: "workflow:build.sensitive-file",
      });
    }

    // 3. approvedPlanReviewSensitiveChanges fails closed when Plan: is omitted and no plan file exists,
    //    or when Plan: escapes the checkout even if an outside file matches.
    const ownerStatus = (decision: string) =>
      `${[
        JSON.stringify({
          type: "decision-counts",
          workflow: "build",
          file: decRel,
          at: "2026-12-28T00:01:00Z",
        }),
        JSON.stringify({
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-28T00:02:00Z",
          file: decRel,
          q: 1,
          answer: "Accept — approve and build",
          by: "owner",
          assumed: false,
          questionHash: planReviewHash(decision),
        }),
      ].join("\n")}\n`;
    const noPlanDec = [
      "Question: PLAN_REVIEW",
      "From: plan",
      "Pause step: 4",
      "",
      "**Q1 — Plan review:**",
      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const noPlanRead = makePlanReviewRead({
      [decRel]: noPlanDec,
      [statusRel]: ownerStatus(noPlanDec),
    });
    expect(approvedPlanReviewSensitiveChanges(noPlanRead, decRel)).toBeNull();

    const escapingApprovedDec = [
      "Question: PLAN_REVIEW",
      "From: plan",
      "Plan: ../../outside-sensitive-plan.md",
      "Pause step: 4",
      "",
      "**Q1 — Plan review:**",
      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const escapingApprovedRead = makePlanReviewRead({
      "../../outside-sensitive-plan.md": sensitivePlan,
      [decRel]: escapingApprovedDec,
      [statusRel]: ownerStatus(escapingApprovedDec),
    });
    expect(approvedPlanReviewSensitiveChanges(escapingApprovedRead, decRel)).toBeNull();
  });

  it("checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative", () => {
    const planRel = "docs/plans/202612/1155-t25-plan.md";
    const decRel = "docs/plans/202612/logs/1155-t25/build-decision-1-1.md";
    const statusRel = "docs/plans/202612/logs/1155-t25/status.jsonl";
    const planText = [
      "# Feature Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");
    const inlineAfterNarrativeDec = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** Check the rollout notes first. Sensitive-file changes: `.github/workflows/ci.yml` — add cache step. Choosing Accept approves those listed edits.",
      "A) Accept — approve and build",
      "B) Stop — hand over",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const read = makePlanReviewRead({
      [planRel]: planText,
      [decRel]: inlineAfterNarrativeDec,
      [statusRel]: `${JSON.stringify({
        type: "decision-counts",
        workflow: "build",
        file: decRel,
        at: "2026-12-28T00:01:00Z",
      })}\n`,
    });
    const problem = checkProblem(read, decRel);
    expect(problem).not.toBeNull();
    expect(problem).toMatch(/Sensitive-file changes:/);
    expect(problem).toMatch(/own line/i);
  });
});

it("planReviewSensitiveChanges lists a None that names an exception", () => {
  const listed = "None — except `ci.yml`: drop a job";
  const question = ["**Q1 — Plan review:** Is it ready?", `Sensitive-file changes: ${listed}`].join(
    "\n",
  );
  expect(planReviewSensitiveChanges(question)).toBe(listed);
});

it("planReviewSensitiveChanges lists a None that goes on to limit itself", () => {
  for (const listed of [
    "None — only ci.yml: drop the job",
    "None. Only ci.yml changes: drop the job.",
    "None — but ci.yml drops a job",
    "None. HOWEVER, Task 2 edits ci.yml",
    "None — save for ci.yml",
    "None — with the exception of ci.yml",
  ]) {
    const question = `**Q1 — Plan review:** Is it ready?\nSensitive-file changes: ${listed}`;
    expect(planReviewSensitiveChanges(question)).toBe(listed);
  }
});

it("planReviewSensitiveChanges reads only and but later in an explanation as none", () => {
  for (const listed of [
    "None — docs only (no CI)",
    "None (docs-only change)",
    "None. The plan edits only prompts and docs.",
    "None — the plan reads `ci.yml` but does not edit it.",
  ]) {
    const question = `**Q1 — Plan review:** Is it ready?\nSensitive-file changes: ${listed}`;
    expect.soft(planReviewSensitiveChanges(question), listed).toBeNull();
  }
});

describe("sensitive-file list shown whole", () => {
  const planRel = "docs/plans/202612/1155-whole-plan.md";
  const decRel = "docs/plans/202612/logs/1155-whole/build-decision-1-1.md";
  const statusRel = "docs/plans/202612/logs/1155-whole/status.jsonl";
  const at = "2026-12-29T00:00:00Z";
  const status = (decision: string) =>
    `${[
      { type: "workflow-started", workflow: "build", at, plan: planRel },
      { type: "decision-counts", workflow: "build", file: decRel, at },
      {
        type: "decision-answer",
        workflow: "build",
        file: decRel,
        q: 1,
        answer: "Accept — owner approved",
        by: "owner",
        questionHash: planReviewHash(decision),
        assumed: false,
        at,
      },
    ]
      .map((row) => JSON.stringify(row))
      .join("\n")}\n`;

  const shown = (list: string[], question: string) => {
    const decision = [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** Is the plan ready?",
      "",
      `Sensitive-file changes: ${question}`,
      "",
      "Choosing Accept approves them.",
      "A) Accept — build",
      "B) Stop — stop",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const files: Record<string, string> = {
      [planRel]: [
        "# Plan",
        "",
        "## Breaking Changes & Naming Review",
        "",
        ...list,
        "",
        "### Human Confirmation",
        "",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
      [decRel]: decision,
      [statusRel]: status(decision),
    };
    const read = (rel: string) => files[rel] ?? null;
    return {
      problem: checkProblem(read, decRel),
      approved: approvedPlanReviewSensitiveChanges(read, decRel),
    };
  };

  const cases: [string, string[], string[]][] = [
    [
      "a fenced diff",
      [
        "**Sensitive-file changes:**",
        "",
        "- `.github/workflows/ci.yml`: apply exactly this diff:",
        "",
        "  ```diff",
        "  -  needs: [security]",
        "  ```",
      ],
      ["ci.yml", "needs: [security]"],
    ],
    [
      "a bold subheading",
      [
        "**Sensitive-file changes:** The owner must approve only these edits.",
        "",
        "**Source edits**",
        "",
        "- `.github/workflows/ci.yml`: delete the security job.",
      ],
      ["**Source edits**", "delete the security job"],
    ],
    [
      "an explained None followed by a comment",
      ["**Sensitive-file changes:** None. See below.", "", "<!-- drop the lint gate -->"],
      ["drop the lint gate"],
    ],
  ];

  it.each(cases)("shows and approves %s, and refuses a cut question", (_name, list, parts) => {
    const whole = extractSensitiveChanges(
      ["## Breaking Changes", ...list, "", "### Human Confirmation"].join("\n"),
    );
    const full = shown(list, whole);
    for (const part of parts) {
      expect(whole).toContain(part);
      expect(full.approved).toContain(part);
    }
    expect(full.problem).toBeNull();

    const cut = shown(list, whole.split("\n")[0]!);
    expect(cut.problem).not.toBeNull();
    expect(cut.approved).toBeNull();
  });
});

describe("the questionHash of a plan review answer", () => {
  const planRel = "docs/plans/202612/1155-hash-plan.md";
  const decRel = "docs/plans/202612/logs/1155-hash/build-decision-1-1.md";
  const statusRel = "docs/plans/202612/logs/1155-hash/status.jsonl";
  const at = "2026-12-29T00:00:00Z";
  const ciChange = "`.github/workflows/ci.yml` — add cache step";

  const planWith = (entry: string) =>
    [
      "# Plan",
      "",
      "## Breaking Changes & Naming Review",
      `**Sensitive-file changes:** ${entry}`,
      "",
      "### Human Confirmation",
      "- [ ] **Breaking Changes confirmed**",
      "",
    ].join("\n");

  const review = (stem: string[], tail: string[] = [], recommended = "none — only you can") =>
    [
      "Question: PLAN_REVIEW",
      "From: plan",
      `Plan: ${planRel}`,
      "Pause step: 4",
      "",
      "**Q1 — Plan review:** Is the plan ready?",
      ...stem,
      "A) Accept — build",
      "B) Stop — stop",
      `Recommended: ${recommended}`,
      "Default if unanswered: the run waits for you",
      ...tail,
      "",
    ].join("\n");
  const generic = review([], [], "A) Accept — step 5: the plan is ready");
  const listing = review(["", `Sensitive-file changes: ${ciChange}`]);

  const writers = [
    { by: "owner", answer: "Accept — owner approved", assumed: false },
    { by: "manager", answer: "Accept — ready", assumed: false },
    { by: "worker", answer: "Accept (assumed) — ready", assumed: true },
  ];

  /** The reader over a plan (null = no plan file), a question and its answer rows, oldest first. */
  const readerOf = (
    plan: string | null,
    decision: string,
    ...answers: Record<string, unknown>[]
  ) => {
    const files: Record<string, string> = {
      [decRel]: decision,
      [statusRel]: `${[
        { type: "workflow-started", workflow: "build", at, plan: planRel, decisionLayout: "rows" },
        { type: "decision-counts", workflow: "build", file: decRel, at },
        ...(answers.length > 0 ? answers : [writers[0]!]).map((answer) => ({
          type: "decision-answer",
          workflow: "build",
          file: decRel,
          q: 1,
          at,
          ...answer,
        })),
      ]
        .map((row) => JSON.stringify(row))
        .join("\n")}\n`,
    };
    if (plan !== null) files[planRel] = plan;
    return (rel: string) => files[rel] ?? null;
  };
  const answerOf = (read: (rel: string) => string | null) => decisionItems(read, decRel)[0]!;

  it("openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list", () => {
    const releaseChange = "`.github/workflows/release.yml` — bump node";
    const decisionWith = (change: string) =>
      review(["", `Sensitive-file changes: ${change}`]).replace(
        `Plan: ${planRel}`,
        "Plan: plan.md",
      );
    const f = rowDir(decisionWith(ciChange), [
      { ...startRow(true), plan: "plan.md" },
      statusRow("decision-counts", { sourceChanged: false, gate: "PASS" }),
      answerRow(1, "Accept — owner approved", {
        questionHash: planReviewHash(decisionWith(ciChange)),
      }),
    ]);
    fs.writeFileSync(path.join(f.tree, "plan.md"), planWith(ciChange));
    // The unchanged question keeps its answer across a resume.
    expect(openDecision(f.logDir, f.tree, "build", 1, [f.rel])).toBeNull();

    fs.writeFileSync(path.join(f.tree, "plan.md"), planWith(releaseChange));
    fs.writeFileSync(path.join(f.logDir, "build-decision-1-1.md"), decisionWith(releaseChange));
    expect(openDecision(f.logDir, f.tree, "build", 1, [f.rel])).toMatchObject({
      file: f.rel,
      status: "OPEN",
      questions: 1,
    });
  });

  it("a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows", () => {
    const widened = review([
      "",
      `Sensitive-file changes: ${ciChange}`,
      "",
      "Also change `.github/workflows/release.yml` to bump node.",
    ]);
    for (const writer of writers) {
      const row = { ...writer, questionHash: planReviewHash(listing) };
      expect(
        answerOf(readerOf(planWith(ciChange), listing, row)).decision,
        writer.by,
      ).not.toBeNull();
      const read = readerOf(planWith(ciChange), widened, row);
      expect.soft(answerOf(read).decision, writer.by).toBeNull();
      expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), writer.by).toBeNull();
    }

    // An indented option-like line ends neither the question nor the hashed text.
    const noted = (after: string) =>
      review(["", `Sensitive-file changes: ${ciChange}`, "", "  A) note", after]);
    const shown = noted("The release job stays.");
    const changed = noted("The release job is removed too.");
    for (const writer of writers) {
      const row = { ...writer, questionHash: planReviewHash(shown) };
      expect(answerOf(readerOf(planWith(ciChange), shown, row)).decision, writer.by).not.toBeNull();
      const read = readerOf(planWith(ciChange), changed, row);
      expect.soft(answerOf(read).decision, `${writer.by} indented`).toBeNull();
      expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), writer.by).toBeNull();
    }
  });

  it("the newest plan review answer decides when the question returns to an earlier accepted list", () => {
    const widerChange = "`.github/workflows/release.yml` — bump node";
    const first = listing;
    const second = review(["", `Sensitive-file changes: ${widerChange}`]);
    const accepted = { ...writers[0]!, questionHash: planReviewHash(first) };
    const stopped = {
      by: "owner",
      answer: "Stop — stop",
      assumed: false,
      questionHash: planReviewHash(second),
    };
    expect(answerOf(readerOf(planWith(ciChange), first, accepted)).decision).toMatch(/^Accept/);

    const rewritten = readerOf(planWith(widerChange), second, accepted);
    expect.soft(answerOf(rewritten).decision).toBeNull();

    const reverted = readerOf(planWith(ciChange), first, accepted, stopped);
    expect.soft(answerOf(reverted).decision).toMatch(/^Stop/);
    expect.soft(approvedPlanReviewSensitiveChanges(reverted, decRel)).toBeNull();
  });

  it("a question returning to the first of two accepted lists reads as unanswered", () => {
    const second = review([
      "",
      "Sensitive-file changes: `.github/workflows/release.yml` — bump node",
    ]);
    const [onFirst, onSecond] = [listing, second].map((decision) => ({
      ...writers[0]!,
      questionHash: planReviewHash(decision),
    }));
    expect(
      approvedPlanReviewSensitiveChanges(readerOf(planWith(ciChange), listing, onFirst!), decRel),
    ).toBe(ciChange);

    const reverted = readerOf(planWith(ciChange), listing, onFirst!, onSecond!);
    expect.soft(answerOf(reverted).decision).toBeNull();
    expect.soft(approvedPlanReviewSensitiveChanges(reverted, decRel)).toBeNull();
  });

  it("an answer without a questionHash counts only for a plan review with no Sensitive-file changes label", () => {
    for (const writer of writers) {
      const plain = readerOf(planWith("None."), generic, writer);
      expect(answerOf(plain).decision, writer.by).toMatch(/^Accept/);

      // The reader finds no entry under this label; the label alone decides.
      const explainedNone = review(["", "Sensitive-file changes: None."]);
      expect(planReviewSensitiveChanges(explainedNone)).toBeNull();
      const none = readerOf(planWith("None."), explainedNone, writer);
      expect.soft(answerOf(none).decision, `${writer.by} None`).toBeNull();

      const listed = readerOf(planWith(ciChange), listing, writer);
      expect.soft(answerOf(listed).decision, `${writer.by} list`).toBeNull();
      expect.soft(approvedPlanReviewSensitiveChanges(listed, decRel), writer.by).toBeNull();
    }
  });

  it("a Sensitive-file changes label after the first option line is refused and never approved", () => {
    const below = ["", `Sensitive-file changes: ${ciChange}`];
    const cases: [string, string, string][] = [
      ["a list below the options only", ciChange, review([], below)],
      ["a second label below the options", ciChange, review(below, below)],
      ["a label below a plan with no change", "None.", review([], below)],
    ];
    for (const [name, entry, decision] of cases) {
      const row = { ...writers[0]!, questionHash: planReviewHash(decision) };
      const read = readerOf(planWith(entry), decision, row);
      expect.soft(checkProblem(read, decRel), name).toMatch(/Sensitive-file changes/);
      expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), name).toBeNull();
    }
    // The owner's reply appended to the end of the file stays allowed.
    const replied = review(below, ["", "Owner (2026-12-29): go ahead"]);
    expect(checkProblem(readerOf(planWith(ciChange), replied), decRel)).toBeNull();
  });

  it("an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone", () => {
    const row = { ...writers[0]!, questionHash: planReviewHash(generic) };
    expect(answerOf(readerOf(planWith("None."), generic, row)).decision).toMatch(/^Accept/);

    const gained = readerOf(planWith(ciChange), generic, row);
    expect.soft(answerOf(gained).decision).toMatch(/^Accept/);
    expect.soft(hasOwnerPlanReview(gained, statusRel, [decRel])).toBe(true);
    // The live plan is still compared where the question is checked and where it approves edits.
    expect.soft(checkProblem(gained, decRel)).toMatch(/Sensitive-file changes/);
    expect.soft(approvedPlanReviewSensitiveChanges(gained, decRel)).toBeNull();

    const gone = readerOf(null, generic, row);
    expect.soft(answerOf(gone).decision).toMatch(/^Accept/);
    expect.soft(hasOwnerPlanReview(gone, statusRel, [decRel])).toBe(true);
  });

  it("checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list", () => {
    const hookChange = "`.husky/pre-push` — enforce gate order";
    const oneLine = [`Sensitive-file changes: ${ciChange}`];
    const twoEntries = ["Sensitive-file changes:", `- ${ciChange}`, `- ${hookChange}`];
    const oneLinePlan = planWith(ciChange);
    const twoEntryPlan = planWith(`\n- ${ciChange}\n- ${hookChange}`);
    const problemOf = (plan: string, stem: string[]) =>
      checkProblem(readerOf(plan, review(["", ...stem])), decRel);

    // [wording, plan, refused question, the line at fault, the same question as advised]
    const cases: [string, string, string[], string, string[]][] = [
      [
        "a Note: line",
        oneLinePlan,
        [...oneLine, "Note: Accept approves them."],
        "Note: Accept approves them.",
        [...oneLine, "", "Note: Accept approves them."],
      ],
      [
        "an Accepting line",
        oneLinePlan,
        [...oneLine, "Accepting approves these edits."],
        "Accepting approves these edits.",
        [...oneLine, "", "Accepting approves these edits."],
      ],
      [
        "a bracketed note on a one-line list",
        oneLinePlan,
        [`${oneLine[0]} (Accept approves them)`],
        `${ciChange} (Accept approves them)`,
        [...oneLine, "", "(Accept approves them)"],
      ],
      [
        "a bracketed note on the last of several entries",
        twoEntryPlan,
        [...twoEntries.slice(0, 2), `${twoEntries[2]} (Accept approves them)`],
        `${hookChange} (Accept approves them)`,
        [...twoEntries, "", "(Accept approves them)"],
      ],
    ];
    for (const [name, plan, refused, atFault, advised] of cases) {
      const problem = problemOf(plan, refused);
      expect.soft(problem, name).not.toBeNull();
      expect.soft(problem, name).toContain(atFault);
      expect.soft(problem, name).toMatch(/own paragraph/i);
      expect.soft(problem, name).toMatch(/blank line/i);
      expect.soft(problemOf(plan, advised), name).toBeNull();
    }
    expect(problemOf(oneLinePlan, [...oneLine, "Choosing Accept approves them."])).toBeNull();
  });
});

describe("takeover groups that a Fix now task adds", () => {
  /** One task in its own group, or several sharing one; each names one test per `[file, name]`. */
  const takeoverPlan = (groups: Array<Array<[task: number, tests: Array<[string, string]>]>>) =>
    groups
      .map((tasks, g) =>
        [
          `<!-- bkit:group ${g + 1} start -->`,
          `### TASK GROUP ${g + 1}: group`,
          ...tasks.map(([n, tests]) =>
            [
              `<!-- bkit:task ${n} start -->`,
              `- [ ] **TASK ${n}:** a task`,
              "  - **DONE WHEN:** passes",
              "  - **TEST FIRST:**",
              ...tests.map(([file, name]) => `    - \`${file}\` \`${name}\` fails`),
              `<!-- bkit:task ${n} end -->`,
            ].join("\n"),
          ),
          `<!-- bkit:group ${g + 1} end -->`,
        ].join("\n"),
      )
      .join("\n\n");
  /** The row `decisions apply --fix-task` writes for a `Fix now` answer. */
  const fixNow = (fixTask: number) => answerRow(1, "Fix now", { fixTask });
  const redRow = (group: number, task: number, test: string, testName: string) =>
    statusRow("step-done", {
      step: "build-tests-red",
      status: "DONE",
      group,
      tests: [{ task, test, testName }],
    });
  const statusOfRows = (rows: object[]) => path.join(rowDir("", rows).logDir, "status.jsonl");
  const A: [string, string] = ["src/a.test.ts", "adds a row"];
  const B: [string, string] = ["src/b.test.ts", "counts rows"];

  it("a Fix now takeover group with no build-takeover row is pending until its red is recorded", () => {
    const plan = takeoverPlan([[[1, [A]]], [[2, [A]]]]);
    const pending = statusOfRows([fixNow(2)]);
    expect(pendingTakeoverGroups(plan, pending)).toEqual([{ group: 2, tasks: [2] }]);
    expect(openTakeoverGroups(plan, pending)).toEqual(new Set([2]));

    const recorded = statusOfRows([fixNow(2), redRow(2, 2, ...A)]);
    expect(pendingTakeoverGroups(plan, recorded)).toEqual([]);

    // The answer names one task of the group; another task of that group takes the test over.
    const sibling = takeoverPlan([
      [[1, [A]]],
      [
        [2, [B]],
        [3, [A]],
      ],
    ]);
    expect(pendingTakeoverGroups(sibling, pending)).toEqual([{ group: 2, tasks: [3] }]);
  });

  it("only the Fix now takeover is pending when a later group plans its own takeover", () => {
    const plan = takeoverPlan([
      [
        [1, [A]],
        [4, [B]],
      ],
      [[2, [A]]],
      [[3, [B]]],
    ]);
    const status = statusOfRows([fixNow(2)]);
    expect(pendingTakeoverGroups(plan, status)).toEqual([{ group: 2, tasks: [2] }]);
    expect(openTakeoverGroups(plan, status)).toEqual(new Set([2]));
  });
});
