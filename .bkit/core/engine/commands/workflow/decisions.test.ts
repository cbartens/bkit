import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { actionHash, type StatusRow } from "../../ledgers/status";
import { runCommand } from "../lib";
import { COMMANDS } from "../registry";
import {
  applyRecommendations,
  decisionsCommand,
  EXIT_BAD_DECISION,
  EXIT_HARD_BLOCKERS,
  EXIT_OWNER_ONLY,
  guardFilesIn,
  namesGuardFile,
} from "./decisions";
import { EXIT_ROW_REFUSED } from "./ledgers";
import {
  checkProblem,
  decisionHeader,
  decisionItems,
  openDecision,
  parseDecisionItems,
  routeProblem,
  whoMayAnswer,
} from "./open-decision";
import { buildBlock } from "./run-facts";
import { blockHash } from "./test-identity";
import { ownerStops, ownerWaitSpans } from "./time-split";

vi.mock("node:fs", { spy: true });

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

const dirs: string[] = [];
const runtimeBefore = process.env.BKIT_RUNTIME;
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
  if (runtimeBefore === undefined) delete process.env.BKIT_RUNTIME;
  else process.env.BKIT_RUNTIME = runtimeBefore;
});

/** Runs `bkit` with `argv` as given: a manager answer gets none of the fields `run` adds. */
async function runAsGiven(argv: string[], cwd: string) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand([...argv, "--json"], COMMANDS, {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

/** `runAsGiven`, adding the fields every manager answer carries, so a test names only what it varies. */
const run = (argv: string[], cwd: string) => runAsGiven(withShownWorking(argv), cwd);

/** `argv` of a manager `apply` or `record`, with each missing show-your-working flag added. */
function withShownWorking(argv: string[]): string[] {
  const verb = argv[1];
  if (!argv.includes("--by=manager") || (verb !== "apply" && verb !== "record")) return argv;
  const value = (flag: string) =>
    argv.find((a) => a.startsWith(`--${flag}=`))?.slice(flag.length + 3);
  const out = [...argv];
  if (value("runner-up") === undefined) out.push("--runner-up=the other option: it loses");
  if (value("overturns") === undefined) out.push("--overturns=none");
  const step = value("step");
  if ((step === "1" || step === "2" || step === "3") && value("ruled-out") === undefined) {
    const others = verb === "record" ? ["B"] : otherLetters(value("file"), argv);
    out.push(...others.map((letter) => `--ruled-out=${letter}=${step}`));
  }
  return out;
}

/** The option letters of the answered questions that `argv`'s `--answer` flags do not pick. */
function otherLetters(file: string | undefined, argv: string[]): string[] {
  if (file === undefined || !fs.existsSync(file)) return [];
  const items = parseDecisionItems(fs.readFileSync(file, "utf-8"));
  return argv.flatMap((a) => {
    const picked = /^--answer=Q([0-9]+)=([A-Z])$/.exec(a);
    const item = items.find((i) => i.n === Number(picked?.[1]));
    return (item?.options ?? [])
      .map((_, k) => String.fromCharCode(65 + k))
      .filter((letter) => letter !== picked![2]);
  });
}

/** A git checkout with a feature log directory; returns the checkout and the log dir. */
function checkout() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-"));
  dirs.push(root);
  spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
  const logs = path.join(root, "docs/plans/202610/logs/7-x");
  fs.mkdirSync(logs, { recursive: true });
  return { root, logs };
}

const ITEMS = [
  {
    title: "Task 3 [src/a.ts:10]",
    question: "MEDIUM: the retry has no cap. Accept it?",
    options: [
      { name: "Accept", effect: "the item is recorded as accepted" },
      { name: "Fix now", effect: "a fix task is added to the plan" },
    ],
    recommended: "Accept",
    reason: "the caller already caps it",
  },
  {
    title: "Task 4 [src/b.ts:2]",
    question: "HIGH: the token is logged. Fix it now?",
    options: [
      { name: "Accept", effect: "the item is recorded as accepted" },
      { name: "Fix now", effect: "a fix task is added to the plan" },
    ],
    recommended: "Fix now",
    reason: "a secret reaches the log",
  },
];
const BLOCKER = {
  title: "Task 5 [src/c.ts:1]",
  question: "no test-first evidence. Accept it?",
  options: [
    { name: "Accept", effect: "the item is recorded as accepted" },
    { name: "Fix now", effect: "a fix task is added to the plan" },
    { name: "Stop", effect: "the run ends here with a handover; the next run resumes here" },
  ],
  noRecommendation: "only the owner can waive test-first",
};

/** An old-layout decision file (`Status` line, one file) holding `items`, written by hand. */
interface FixtureItem {
  title: string;
  question: string;
  options: Array<{ name: string; effect: string }>;
  recommended?: string;
  reason?: string;
  noRecommendation?: string;
}
async function compose(_root: string, logs: string, items: FixtureItem[], ...headers: string[]) {
  const out = path.join(logs, "build-decision-1-1.md");
  const lines = [
    "Status: OPEN",
    "Question: CHALLENGE",
    "From: challenge",
    ...headers.map((h) => h.replace(/^--header=/, "").replace("=", ": ")),
    "",
  ];
  items.forEach((it, i) => {
    const names = it.options.map((o) => o.name);
    const rec = it.recommended;
    lines.push(
      `**Q${i + 1} — ${it.title}:** ${it.question}`,
      ...it.options.map((o, k) => `${String.fromCharCode(65 + k)}) ${o.name} — ${o.effect}`),
      rec === undefined
        ? `Recommended: none — ${it.noRecommendation}`
        : `Recommended: ${String.fromCharCode(65 + names.indexOf(rec))}) ${rec} — ${it.reason}`,
      "Default if unanswered: the run waits for you",
      "",
    );
  });
  fs.writeFileSync(out, lines.join("\n"), "utf-8");
  seedStatus(logs);
  return { out };
}

/** `compose`'s items as this engine writes a pause: no `Status` line, and a bare `decision-counts` row. */
async function composeCounted(root: string, logs: string, items: FixtureItem[]) {
  const { out } = await compose(root, logs, items);
  fs.writeFileSync(out, fs.readFileSync(out, "utf-8").replace("Status: OPEN\n", ""));
  bareCountsRow(logs, out);
  return { out };
}

/** Writes the `status.jsonl` a decision file's rows are appended to, unless the folder has one. */
function seedStatus(logs: string) {
  const status = path.join(logs, "status.jsonl");
  if (!fs.existsSync(status))
    fs.writeFileSync(
      status,
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`,
    );
  return status;
}

/** The `decision-counts` and `decision-answer` rows that name `file` in the `status.jsonl` beside it. */
function statusRows(file: string) {
  const status = path.join(path.dirname(file), "status.jsonl");
  if (!fs.existsSync(status)) return [];
  return fs
    .readFileSync(status, "utf-8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l) as Record<string, unknown>)
    .filter(
      (r) =>
        (r.type === "decision-counts" || r.type === "decision-answer") &&
        path.basename(String(r.file)) === path.basename(file),
    );
}

/** Appends a `decision-counts` row for `file` whose loop question is `loop`. */
function countsRow(logs: string, file: string, loop: Record<string, unknown>) {
  fs.appendFileSync(
    seedStatus(logs),
    `${JSON.stringify({
      type: "decision-counts",
      workflow: "build",
      at: "2026-10-01T00:05:00Z",
      file: path.relative(path.resolve(logs, "../../../../.."), file),
      sourceChanged: false,
      gate: "FAIL",
      loop,
    })}\n`,
  );
}

/** Appends the bare `decision-counts` row a pause with no count flags gets. */
function bareCountsRow(logs: string, file: string) {
  fs.appendFileSync(
    seedStatus(logs),
    `${JSON.stringify({
      type: "decision-counts",
      workflow: "build",
      at: "2026-10-01T00:05:00Z",
      file: path.relative(path.resolve(logs, "../../../../.."), file),
    })}\n`,
  );
}

/** The text of a decision file and its engine file, read as the pause the engine reads. */
const pauseItems = (out: string) =>
  decisionItems((f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf-8") : null), out);

describe("bkit decisions skip", () => {
  /** A settled verify pause: the loop question and two gap items, each answer as given. */
  const pause = (o: { headers?: string[]; loop?: string; answers?: [string, string] }) =>
    [
      ...(o.headers ?? ["Status: DECIDED", "From: verify", "Group: 1", "Source changed: false"]),
      "",
      "build verify: attempt 3 of 3",
      "",
      "## Progress",
      "",
      "Problems after each round: 3 → 2",
      "",
      "**Q1 — Verify loop:** decide the items below instead of another round? 3 → 2",
      "A) Try again — another fix round runs",
      "B) Decide — the questions below are asked instead of another round",
      "Recommended: B) Decide — another round is unlikely to close the remaining items",
      `Decision: ${o.loop ?? "B"}`,
      "",
      "**Q2 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — the caller already caps it",
      `Decision: ${(o.answers ?? [])[0] ?? "Accept — the caller caps it"}`,
      "",
      "**Q3 — Task 4 [src/b.ts:2]:** LOW: a name is unclear. Accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — cosmetic",
      `Decision: ${(o.answers ?? [])[1] ?? "Accept (assumed) — cosmetic (no owner, LOCAL, 2026-11-17)"}`,
      "",
    ].join("\n");
  const skip = async (text: string) => {
    const { root, logs } = checkout();
    const file = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(file, text);
    fs.appendFileSync(seedStatus(logs), `${JSON.stringify(verifiedAt(commitAll(root)))}\n`);
    commitAll(root, "verify step");
    return run(["decisions", "skip", `--file=${file}`], root);
  };

  it("decisions skip exits 0 when all five conditions hold", async () => {
    const r = await skip(pause({}));
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ route: "continue", problem: null });
  });

  it("decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3", async () => {
    const { root, logs } = checkout();
    const file = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(file, pause({}));
    fs.writeFileSync(path.join(logs, "status.jsonl"), "{not json\n");
    const r = await run(["decisions", "skip", `--file=${file}`], root);
    expect(r.code).toBe(3);
    expect(r.err).toContain("status.jsonl line 1");
    expect(Object.keys(decisionsCommand.verbs.skip!.exitCodes!)).toContain("3");
    expect(Object.keys(decisionsCommand.verbs.counts!.exitCodes!)).toContain("3");
  });

  it("decisions skip exits 1 and names the fact for a Gate: FAIL header", async () => {
    const r = await skip(
      pause({
        headers: ["Status: DECIDED", "From: verify", "Gate: FAIL", "Source changed: false"],
      }),
    );
    expect(r.code).toBe(1);
    expect(r.json.route).toBeNull();
    expect(r.json.problem).toContain("Gate: FAIL");
    expect(r.err).toContain("Gate: FAIL");
  });

  it("decisions skip exits 1 when the Source changed header is missing", async () => {
    const r = await skip(pause({ headers: ["Status: DECIDED", "From: holistic"] }));
    expect(r.code).toBe(1);
    expect(r.json.route).toBeNull();
    expect(r.json.problem).toContain("Source changed");
  });

  it("decisions skip exits 1 when an item is not Accept", async () => {
    const r = await skip(pause({ answers: ["Accept — fine", "Fix now — add a test"] }));
    expect(r.code).toBe(1);
    expect(r.json.route).toBeNull();
    expect(r.json.problem).toContain("Q3");
    expect(r.json.problem).toContain("Fix now");
  });

  it("decisions skip exits 1 when the loop question is not Decide", async () => {
    const r = await skip(pause({ loop: "A" }));
    expect(r.code).toBe(1);
    expect(r.json.route).toBeNull();
    expect(r.json.problem).toContain("Q1");
    expect(r.json.problem).toContain("Try again");
  });

  it("decisions skip exits 1 for a pause that is not from verify or holistic", async () => {
    const r = await skip(
      pause({ headers: ["Status: DECIDED", "From: challenge", "Source changed: false"] }),
    );
    expect(r.code).toBe(1);
    expect(r.json.problem).toContain("From");
  });

  it("keeps the re-run when the owner's Fix now beats an engine Accept (assumed)", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
    const status = path.join(logs, "status.jsonl");
    fs.writeFileSync(
      status,
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-17T00:00:00Z" })}\n`,
    );
    fs.appendFileSync(status, `${JSON.stringify(verifiedAt(commitAll(root)))}\n`);
    commitAll(root, "verify step");
    const counted = await run(["decisions", "counts", `--decision=${file}`], root);
    expect(counted.code).toBe(0);
    const named = (
      JSON.parse(fs.readFileSync(status, "utf-8").trim().split("\n").at(-1)!) as { file: string }
    ).file;
    const answer = (text: string, extra: object) =>
      fs.appendFileSync(
        status,
        `${JSON.stringify({
          type: "decision-answer",
          workflow: "build",
          at: "2026-11-17T00:01:00Z",
          file: named,
          q: 1,
          answer: text,
          ...extra,
        })}\n`,
      );
    answer("Accept (assumed) — the caller caps it (no owner, LOCAL, 2026-11-17)", {
      by: "worker",
      assumed: true,
    });
    const settled = await run(["decisions", "skip", `--file=${file}`], root);
    expect(settled.code).toBe(0);
    expect(settled.json.route).toBe("continue");
    answer("Fix now — the owner wants it fixed", { by: "owner" });
    const r = await run(["decisions", "skip", `--file=${file}`], root);
    expect(r.code).toBe(1);
    expect(r.json.route).toBeNull();
    expect(r.json.problem).toContain("Fix now");
  });

  it("decisions skip exits 2 for a missing file", async () => {
    const { root, logs } = checkout();
    const r = await run(
      ["decisions", "skip", `--file=${path.join(logs, "build-decision-1-9.md")}`],
      root,
    );
    expect(r.code).toBe(2);
    expect(r.err).toContain("build-decision-1-9.md");
  });
});

describe("bkit decisions apply --by=worker", () => {
  it("an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
    fs.writeFileSync(
      out,
      fs
        .readFileSync(out, "utf-8")
        .replace("Question: CHALLENGE", "Question: CHANGED_TESTS")
        .replace("From: challenge", "From: summary\nPause step: 15"),
    );
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    const applied = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(applied.code, applied.err).toBe(0);
    const before = fs.readFileSync(out, "utf-8");
    expect(openDecision(logs, root, "build", 1)).toMatchObject({
      question: "CHANGED_TESTS",
      from: "summary",
      pauseStep: 15,
      status: "ASSUMED",
    });
    expect(pauseItems(out)[0]).toMatchObject({
      decision: expect.stringMatching(/^Accept \(assumed\)/),
      by: "worker",
    });
    expect(fs.readFileSync(out, "utf-8")).toBe(before);
    expect(statusRows(out).filter((row) => row.type === "decision-answer")).toHaveLength(1);
    expect(fs.readdirSync(logs).filter((name) => /^build-decision-/.test(name))).toEqual([
      path.basename(out),
    ]);
  });

  it("takes each recommendation: an Accept is assumed, Fix now is written as such", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, ITEMS);
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      status: "ASSUMED",
      applied: [1, 2],
      fixNow: [2],
      hardBlockers: [],
    });
    const items = pauseItems(out);
    expect(items[0]!.assumed).toBe(true);
    expect(items[0]!.decision).toMatch(
      /^Accept \(assumed\) — the caller already caps it \(headless, GITHUB_ACTION, /,
    );
    expect(items[1]!.decision).toBe(
      "Fix now — recommended; applied without asking (GITHUB_ACTION)",
    );
    expect(fs.existsSync(path.join(root, "docs/decisions.jsonl"))).toBe(false);
  });

  it("leaves hard blockers for the owner and exits with the hard-blocker code", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, [ITEMS[0], BLOCKER]);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(EXIT_HARD_BLOCKERS);
    expect(r.json).toMatchObject({ status: "OPEN", applied: [1], hardBlockers: [2] });
    expect(r.err).toContain("hard blockers need the owner: Q2");
    expect(JSON.stringify(statusRows(out))).toContain("(ask:false, LOCAL, ");
  });

  it("a Recommended: none line with words after none passes the check and is a hard blocker headless", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, [ITEMS[0], BLOCKER]);
    fs.writeFileSync(
      out,
      fs
        .readFileSync(out, "utf-8")
        .replace("Status: OPEN\n", "")
        .replace("Recommended: none — ", "Recommended: none (hard blocker) — "),
    );
    expect(fs.readFileSync(out, "utf-8")).toContain("Recommended: none (hard blocker) — ");
    const checked = await run(["decisions", "check", `--file=${out}`], root);
    expect(checked.code).toBe(0);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(EXIT_HARD_BLOCKERS);
    expect(r.json).toMatchObject({ applied: [1], hardBlockers: [2] });
    expect(statusRows(out).some((x) => x.q === 2)).toBe(false);
  });

  it("apply --by=worker leaves a Recommended: none item for the owner", async () => {
    const { root, logs } = checkout();
    const out = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      out,
      [
        "From: verify",
        "Verify attempt: 1",
        "",
        "**Q1 — Task 5 [src/c.ts:1]:** no test-first evidence. Accept it?",
        "A) Accept — the item is recorded as accepted",
        "B) Stop — the run ends here with a handover; the next run resumes here",
        "Recommended: none — only the owner can waive test-first",
        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
        "",
      ].join("\n"),
    );
    bareCountsRow(logs, out);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(EXIT_HARD_BLOCKERS);
    expect(r.json).toMatchObject({ status: "OPEN", applied: [], hardBlockers: [1] });
    expect(fs.readFileSync(out, "utf-8")).not.toContain("Decision:");
  });

  it("labels the runtime from the main checkout's Cursor marker when run in a build worktree", async () => {
    const { root } = checkout();
    spawnSync(
      "git",
      ["-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "i"],
      { cwd: root },
    );
    spawnSync("git", ["worktree", "add", "-q", "-b", "feat/7-x", ".worktrees/7-x"], { cwd: root });
    fs.mkdirSync(path.join(root, ".bkit"));
    fs.writeFileSync(path.join(root, ".bkit", ".runtime-cursor"), "");
    const wt = path.join(root, ".worktrees", "7-x");
    const logs = path.join(wt, "docs/plans/202610/logs/7-x");
    fs.mkdirSync(logs, { recursive: true });
    const { out } = await composeCounted(wt, logs, [ITEMS[0]]);
    delete process.env.BKIT_RUNTIME;
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      wt,
    );
    expect(r.code).toBe(0);
    expect(JSON.stringify(statusRows(out))).toContain("(ask:false, CLOUD_CURSOR, ");
  });
});

describe("bkit decisions apply --by=worker", () => {
  const apply = (root: string, out: string, by = "worker") =>
    run(["decisions", "apply", `--by=${by}`, `--file=${out}`, "--point=build.verify"], root);

  it("apply --by=worker records by worker with why ask:false at an ask:false point", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await apply(root, out);
    expect(r.code, r.err).toBe(0);
    const answers = statusRows(out).filter((x) => x.type === "decision-answer");
    expect(answers).toHaveLength(1);
    expect(answers[0]).toMatchObject({ q: 1, by: "worker", why: "ask:false", runtime: "LOCAL" });
  });

  it("apply --by=worker records why headless in a headless run", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    const r = await apply(root, out);
    expect(r.code, r.err).toBe(0);
    const answers = statusRows(out).filter((x) => x.type === "decision-answer");
    expect(answers).toHaveLength(1);
    expect(answers[0]).toMatchObject({
      by: "worker",
      why: "headless",
      runtime: "GITHUB_ACTION",
    });
  });

  it("apply --by=worker refuses an ask:true point in an attended run", async () => {
    const { root, logs } = checkout();
    fs.writeFileSync(
      path.join(root, "package.json"),
      JSON.stringify({ name: "x", bkit: { workflows: { build: { verify: { ask: true } } } } }),
    );
    const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await apply(root, out);
    expect(r.code).toBe(2);
    expect(r.err).toContain("build.verify");
    expect(r.err).toContain("asks the owner");
    expect(statusRows(out).filter((x) => x.type === "decision-answer")).toEqual([]);
  });

  it("apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner", async () => {
    const { root, logs } = checkout();
    const out = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      out,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        "",
        "**Q1 — Plan review:** the plan is ready to build. Accept it?",
        "A) Accept — the plan is built",
        "B) Stop — the run ends here",
        "Recommended: A) Accept — step 5: the plan is ready to build",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
      "utf-8",
    );
    bareCountsRow(logs, out);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await apply(root, out);
    expect(r.code).toBe(2);
    expect(r.err).toContain("build.plan");
    expect(r.err).toContain("asks the owner");
    expect(statusRows(out).filter((x) => x.type === "decision-answer")).toEqual([]);
  });

  it.each(["headless", "rerun"])(
    "apply refuses a retired --by value and names owner, manager and worker",
    async (by) => {
      const { root, logs } = checkout();
      const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
      process.env.BKIT_RUNTIME = "LOCAL";
      const r = await apply(root, out, by);
      expect(r.code).toBe(2);
      expect(r.err).toContain("--by must be owner, manager or worker");
      expect(statusRows(out).filter((x) => x.type === "decision-answer")).toEqual([]);
    },
  );
});

describe("parseDecisionItems", () => {
  it("parseDecisionItems keeps the bare option name, dropping the letter", () => {
    const text = [
      "Status: OPEN",
      "",
      "**Q1 — Task 3 [src/a.ts:10]:** accept it?",
      "Options: A) Accept / B) Fix now",
      "Recommended: B) Fix now — a secret reaches the log",
      "",
    ].join("\n");
    const item = parseDecisionItems(text)[0]!;
    expect(item.options).toEqual(["Accept", "Fix now"]);
    expect(item.recommended).toBe("Fix now");
    expect(item.reason).toBe("a secret reaches the log");
  });

  it("a decision file written before the letters still parses", () => {
    const legacy = [
      "Status: OPEN",
      "",
      "**Q1 — Task 3 [src/a.ts:10]:** accept it?",
      "Options: Accept / Fix now",
      "Recommended: Accept — the caller already caps it",
      "",
    ].join("\n");
    const items = parseDecisionItems(legacy);
    expect(items[0]!.options).toEqual(["Accept", "Fix now"]);
    expect(items[0]!.recommended).toBe("Accept");
    const lettered = parseDecisionItems(
      legacy
        .replace("Options: Accept / Fix now", "Options: A) Accept / B) Fix now")
        .replace("Recommended: Accept —", "Recommended: A) Accept —"),
    );
    expect(lettered[0]!.options).toEqual(items[0]!.options);
    expect(lettered[0]!.recommended).toEqual(items[0]!.recommended);
  });

  it("parseDecisionItems reads a lettered decision as the option its letter labels", () => {
    const decided = (decision: string) =>
      parseDecisionItems(
        [
          "Status: OPEN",
          "",
          "**Q1 — Task 3 [src/a.ts:10]:** accept it?",
          "Options: A) Accept / B) Fix now",
          "Recommended: A) Accept — minor",
          `Decision: ${decision}`,
          "",
        ].join("\n"),
      )[0]!.decision;
    expect(decided("B")).toBe("Fix now");
    expect(decided("b")).toBe("Fix now");
    expect(decided("B)")).toBe("Fix now");
    expect(decided("B) Fix now")).toBe("Fix now");
    expect(decided("B) Fix now — a secret reaches the log")).toBe(
      "Fix now — a secret reaches the log",
    );
    expect(decided("B — a secret reaches the log")).toBe("Fix now — a secret reaches the log");
    expect(decided("B fix now, please")).toBe("Fix now, please");
    expect(decided("A) Accept — fine by me")).toBe("Accept — fine by me");
    expect(decided("Accept — fine by me")).toBe("Accept — fine by me");
    expect(decided("A fine call")).toBe("A fine call");
    expect(decided("C — no such option")).toBe("C — no such option");
  });

  const PER_LINE = [
    "Status: OPEN",
    "",
    "**Q1 — Task 3 [src/a.ts:10]:** accept it?",
    "A) Accept — the item is recorded as accepted",
    "B) Fix now — a fix task is added to the plan",
    "Recommended: B) Fix now — a secret reaches the log",
    "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
  ];

  it("parseDecisionItems reads one option per line and drops each effect", () => {
    const item = parseDecisionItems([...PER_LINE, ""].join("\n"))[0]!;
    expect(item.options).toEqual(["Accept", "Fix now"]);
    expect(item.recommended).toBe("Fix now");
    expect(item.reason).toBe("a secret reaches the log");
  });

  it("parseDecisionItems reads Recommended: none as a hard blocker", () => {
    const text = [
      "Status: OPEN",
      "",
      "**Q1 — Task 5 [src/c.ts:1]:** accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Stop — the run ends here with a handover; the next run resumes here",
      "Recommended: none — only the owner can waive test-first",
      "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
      "",
    ].join("\n");
    const item = parseDecisionItems(text)[0]!;
    expect(item.recommended).toBeNull();
    expect(item.reason).toBe("only the owner can waive test-first");
    expect(item.options).toEqual(["Accept", "Stop"]);
  });

  it("a lettered decision in a per-line file reads as the option its letter labels", () => {
    const decided = (decision: string) =>
      parseDecisionItems([...PER_LINE, `Decision: ${decision}`, ""].join("\n"))[0]!.decision;
    expect(decided("B")).toBe("Fix now");
    expect(decided("B) Fix now — a secret reaches the log")).toBe(
      "Fix now — a secret reaches the log",
    );
    expect(decided("A) Accept (assumed) — minor (ask:false, LOCAL, 2026-10-28)")).toBe(
      "Accept (assumed) — minor (ask:false, LOCAL, 2026-10-28)",
    );
  });

  it("a per-line option whose text holds a slash or a middle dot stays one option", () => {
    const text = [
      "Status: OPEN",
      "",
      "**Q1 — Layout:** how do we store it?",
      "A) keep the read/write split — reads and writes stay in two files · tests stay as they are",
      "B) merge them — one file holds both / the tests move",
      "Recommended: A) keep the read/write split — less churn",
      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      "",
    ].join("\n");
    const item = parseDecisionItems(text)[0]!;
    expect(item.options).toEqual(["keep the read/write split", "merge them"]);
    expect(item.recommended).toBe("keep the read/write split");
  });

  it("a file mixing both layouts parses each item in its own layout", () => {
    const text = [
      "Status: OPEN",
      "",
      "**Q1 — Old:** accept it?",
      "Options: A) Accept / B) Fix now",
      "Recommended: A) Accept — minor",
      "",
      "**Q2 — New:** accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: none — only the owner can say",
      "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
      "",
    ].join("\n");
    const items = parseDecisionItems(text);
    expect(items[0]!.options).toEqual(["Accept", "Fix now"]);
    expect(items[0]!.recommended).toBe("Accept");
    expect(items[1]!.options).toEqual(["Accept", "Fix now"]);
    expect(items[1]!.recommended).toBeNull();
  });

  it("reads the task a Fix now item names on its Fix task line", () => {
    const item = (decision: string, fixLines: string[]) =>
      [
        "Status: DECIDED",
        "",
        "**Q1 — Gap:** accept it?",
        "Options: A) Accept / B) Fix now",
        "Recommended: B) Fix now — real",
        `Decision: ${decision}`,
        ...fixLines,
        "",
      ].join("\n");
    expect(parseDecisionItems(item("Fix now", ["Fix task: 42"]))[0]!.fixTask).toBe(42);
    expect(parseDecisionItems(item("Fix now", []))[0]!.fixTask).toBeNull();
    expect(parseDecisionItems(item("Fix now", ["Fix task: soon"]))[0]!.fixTask).toBeNull();
    expect(parseDecisionItems(item("Fix now", ["Fix task: 0"]))[0]!.fixTask).toBeNull();
  });

  it("decisionHeader reads the header block only", () => {
    const text = [
      "Status: DECIDED",
      "Question: VERIFY_GAPS",
      "From: verify",
      "Group: 9",
      "",
      "**Q1 — Gap:** accept it?",
      "Group: 3",
      "From: holistic",
      "Decision: Accept",
      "",
    ].join("\n");
    const header = decisionHeader(text);
    expect(header.From).toBe("verify");
    expect(header.Group).toBe("9");
    expect(header.Status).toBe("DECIDED");
    expect(decisionHeader("**Q1 — Gap:** x\nGroup: 3\n").Group).toBeUndefined();
  });

  it("a lettered assumed Accept decision still reads as assumed", () => {
    const items = parseDecisionItems(
      [
        "Status: ASSUMED",
        "",
        "**Q1 — Gap:** accept it?",
        "Options: A) Accept / B) Fix now",
        "Recommended: A) Accept — minor",
        "Decision: A) Accept (assumed) — minor (ask:false, LOCAL, 2026-10-28)",
        "",
      ].join("\n"),
    );
    expect(items[0]!.decision).toBe("Accept (assumed) — minor (ask:false, LOCAL, 2026-10-28)");
    expect(items[0]!.assumed).toBe(true);
  });
});

describe("applyRecommendations", () => {
  it("a Try again loop answer settles the loop alone; the items wait for the next round", () => {
    const text = [
      "Status: OPEN",
      "",
      "**Q1 — Verify:** another fix round?",
      "Options: Try again / Decide",
      "Recommended: Try again — the last round made progress",
      "",
      "**Q2 — Gap:** accept it?",
      "Options: Accept / Fix now",
      "Recommended: Accept — minor",
      "",
    ].join("\n");
    const r = applyRecommendations(parseDecisionItems(text), true, "LOCAL", "ask:false");
    expect(r).toMatchObject({ applied: [1], hardBlockers: [], loop: "Try again" });
    expect(r.rows.map((x) => x.q)).toEqual([1]);
  });

  it("a lettered recommendation still settles its item by name", () => {
    const text = [
      "Status: OPEN",
      "",
      "**Q1 — Gap:** accept it?",
      "Options: A) Accept / B) Fix now",
      "Recommended: A) Accept — minor",
      "",
    ].join("\n");
    const r = applyRecommendations(parseDecisionItems(text), false, "LOCAL", "ask:false");
    expect(r).toMatchObject({ applied: [1], hardBlockers: [], loop: null });
    expect(r.rows).toHaveLength(1);
    expect(r.rows[0]).toMatchObject({
      type: "decision-answer",
      q: 1,
      by: "worker",
      assumed: true,
      runtime: "LOCAL",
    });
    expect(r.rows[0]!.answer).toMatch(/^Accept \(assumed\) — minor \(ask:false, LOCAL, /);
  });

  it("with no loop, an item offering Try again is an ordinary item and the others are still applied", () => {
    const text = [
      "From: verify",
      "",
      "**Q2 — Gap 1:** retry the flaky step?",
      "A) Try again — the step runs once more",
      "B) Accept — the item is recorded as accepted",
      "Recommended: A) Try again — it was a timeout",
      "",
      "**Q3 — Gap 2:** accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added",
      "Recommended: B) Fix now — it is a bug",
      "",
    ].join("\n");
    const r = applyRecommendations(parseDecisionItems(text), false, "LOCAL", "ask:false");
    expect(r).toMatchObject({ applied: [2, 3], hardBlockers: [], loop: null });
  });

  it("applyRecommendations reads a lettered Try again decision as the loop answer", () => {
    const text = [
      "Status: OPEN",
      "",
      "**Q1 — Verify:** another fix round?",
      "Options: A) Try again / B) Decide",
      "Recommended: B) Decide — stuck",
      "Decision: A) Try again — one more",
      "",
      "**Q2 — Gap:** accept it?",
      "Options: A) Accept / B) Fix now",
      "Recommended: A) Accept — minor",
      "",
    ].join("\n");
    const r = applyRecommendations(parseDecisionItems(text), true, "LOCAL", "ask:false");
    expect(r).toMatchObject({ applied: [], hardBlockers: [], loop: "Try again" });
    expect(r.rows).toEqual([]);
  });
});

describe("bkit decisions apply --by=owner and pending", () => {
  async function assumed() {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, [
      ITEMS[0],
      { ...ITEMS[0], title: "Task 6 [src/d.ts:4]" },
    ]);
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    await run(["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"], root);
    return { root, out };
  }
  const pending = (root: string, ...extra: string[]) =>
    run(["decisions", "pending", "--fid=7-x", "--month=202610", ...extra], root);

  it("pending lists each assumed Accept nobody confirmed", async () => {
    const { root } = await assumed();
    const r = await pending(root);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ count: 2, deferred: [] });
    expect(r.json.items[0]).toMatchObject({
      file: "docs/plans/202610/logs/7-x/build-decision-1-1.md",
      q: 1,
      title: "Task 3 [src/a.ts:10]",
      state: "pending",
    });
  });

  it("--confirm writes the owner's decision row and the real Accept; --reject marks it rejected", async () => {
    const { root, out } = await assumed();
    const owner = (q: string, ...extra: string[]) =>
      run(["decisions", "apply", "--by=owner", `--file=${out}`, `--q=${q}`, ...extra], root);
    const fine = path.join(path.dirname(out), "fine.md");
    fs.writeFileSync(fine, "fine as is\n");
    const later = path.join(path.dirname(out), "later.md");
    fs.writeFileSync(later, "fix it later\n");
    const confirm = await owner("1", "--confirm", `--reason-file=${fine}`);
    expect(confirm.code).toBe(0);
    expect(confirm.json.decisionKey).toBe("7-x-accepted-task-3-src-a-ts-10");
    const ledger = fs.readFileSync(path.join(root, "docs/decisions.jsonl"), "utf-8");
    expect(JSON.parse(ledger.trim())).toMatchObject({
      kind: "decision",
      rationale: "accepted by owner: fine as is",
      by: { workflow: "ship" },
    });
    expect((await owner("2", "--reject", `--reason-file=${later}`)).code).toBe(0);
    const items = pauseItems(out);
    expect(items[0]!.decision).toMatch(/^Accept — confirmed by the owner at ship /);
    expect(items[1]!.rejected).toBe(true);
    expect((await pending(root)).json.items).toEqual([
      expect.objectContaining({ q: 2, state: "rejected" }),
    ]);
  });

  it("apply --by=owner --confirm confirms an assumed item in a per-line file", async () => {
    const { root, logs } = checkout();
    const out = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      out,
      [
        "Status: ASSUMED",
        "",
        "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — the caller already caps it",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "Decision: A) Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-10-28)",
        "",
      ].join("\n"),
    );
    seedStatus(logs);
    const fineFile = path.join(logs, "fine.md");
    fs.writeFileSync(fineFile, "fine\n");
    const r = await run(
      [
        "decisions",
        "apply",
        "--by=owner",
        `--file=${out}`,
        "--q=1",
        "--confirm",
        `--reason-file=${fineFile}`,
      ],
      root,
    );
    expect(r.code).toBe(0);
    expect(r.json.decisionKey).toBe("7-x-accepted-task-3-src-a-ts-10");
    const items = pauseItems(out);
    expect(items[0]!.decision).toMatch(/^Accept — confirmed by the owner at ship /);
    expect(items[0]!.assumed).toBe(false);
    expect(items[0]!.options).toEqual(["Accept", "Fix now"]);
    expect(items[0]!.recommended).toBe("Accept");
  });

  /** An old per-line file with two assumed Accepts, and the confirm of Q1. */
  async function oldTwoAssumed() {
    const { root, logs } = checkout();
    const out = path.join(logs, "build-decision-1-1.md");
    const item = (n: number, title: string) => [
      `**Q${n} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — the caller already caps it",
      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      "Decision: A) Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-10-28)",
      "",
    ];
    fs.writeFileSync(
      out,
      [
        "Status: ASSUMED",
        "",
        ...item(1, "Task 3 [src/a.ts:10]"),
        ...item(2, "Task 6 [src/d.ts:4]"),
      ].join("\n"),
    );
    seedStatus(logs);
    const fineFile = path.join(logs, "fine.md");
    fs.writeFileSync(fineFile, "fine\n");
    const owner = (q: string) =>
      run(
        [
          "decisions",
          "apply",
          "--by=owner",
          `--file=${out}`,
          `--q=${q}`,
          "--confirm",
          `--reason-file=${fineFile}`,
        ],
        root,
      );
    return { root, out, owner };
  }

  it("confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable", async () => {
    const { owner } = await oldTwoAssumed();
    expect((await owner("1")).code).toBe(0);
    const second = await owner("2");
    expect(second.code).toBe(0);
    expect(second.json.decisionKey).toBe("7-x-accepted-task-6-src-d-ts-4");
  });

  it("pending lists the second assumed Accept of an old per-line file after the first is confirmed", async () => {
    const { root, owner } = await oldTwoAssumed();
    expect((await owner("1")).code).toBe(0);
    const r = await pending(root);
    expect(r.code).toBe(0);
    expect(r.json.count).toBe(1);
    expect(r.json.items[0]).toMatchObject({ q: 2, state: "pending" });
  });

  it("refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject", async () => {
    const { root, out } = await assumed();
    const why = path.join(path.dirname(out), "why.md");
    fs.writeFileSync(why, "x\n");
    const base = ["decisions", "apply", "--by=owner", `--file=${out}`, `--reason-file=${why}`];
    expect((await run([...base, "--q=9", "--confirm"], root)).code).toBe(2);
    expect((await run([...base, "--q=1"], root)).code).toBe(2);
    expect((await run([...base, "--q=1", "--confirm", "--reject"], root)).code).toBe(2);
  });

  it("--defer writes one needs-decision deferral per listed item, then lists none", async () => {
    const { root } = await assumed();
    const r = await pending(root, "--defer");
    expect(r.code).toBe(0);
    expect(r.json.deferred).toHaveLength(2);
    const rows = fs
      .readFileSync(path.join(root, "docs/deferrals.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l));
    expect(rows.map((x) => x.reason)).toEqual(["needs-decision", "needs-decision"]);
    expect(rows[0]).toMatchObject({ kind: "deferral", severity: "MEDIUM", status: "OPEN" });
    expect((await pending(root)).json.count).toBe(0);
  });

  it("pending --defer keeps the answer and marks it needs-decision", async () => {
    const { root, out } = await assumed();
    const before = statusRows(out).filter((x) => x.type === "decision-answer");
    const mdBefore = fs.readFileSync(out, "utf-8");
    const r = await pending(root, "--defer");
    expect(r.code).toBe(0);
    const after = statusRows(out).filter((x) => x.type === "decision-answer");
    const deferredRows = after.slice(before.length);
    expect(deferredRows).toHaveLength(2);
    for (const [i, row] of deferredRows.entries()) {
      expect(row).toMatchObject({ q: i + 1, deferred: "needs-decision", assumed: true });
      expect(String(row.answer)).toMatch(/^Accept \(assumed\)/);
    }
    expect(fs.readFileSync(out, "utf-8")).toBe(mdBefore);
    expect(fs.existsSync(engineOf(out))).toBe(false);
    expect((await pending(root)).json.count).toBe(0);
  });

  it("--defer letters the options in the deferral row", async () => {
    const { root } = await assumed();
    await pending(root, "--defer");
    const row = JSON.parse(
      fs.readFileSync(path.join(root, "docs/deferrals.jsonl"), "utf-8").trim().split("\n")[0]!,
    );
    expect(row.description).toContain("Options: A) Accept / B) Fix now");
  });

  it("pending refuses an invalid slug before decision lookup and leaves the fixture unchanged", async () => {
    const { root, out } = await assumed();
    const invalidLogs = path.join(root, "docs/plans/202610/logs/INVALID");
    fs.cpSync(path.dirname(out), invalidLogs, { recursive: true });
    const invalidDecision = path.join(invalidLogs, path.basename(out));
    const before = fs.readFileSync(invalidDecision);
    const statusFile = path.join(invalidLogs, "status.jsonl");
    const statusBefore = fs.readFileSync(statusFile);
    const lookup = vi.spyOn(fs, "readdirSync").mockImplementation(() => {
      throw new Error("unexpected decision lookup");
    });
    let r;
    try {
      r = await run(["decisions", "pending", "--fid=INVALID", "--month=202610", "--defer"], root);
      expect(lookup).not.toHaveBeenCalled();
    } finally {
      lookup.mockRestore();
    }
    expect(r.code).toBe(2);
    expect(r.err).toContain("--fid");
    expect(r.json?.items).toBeUndefined();
    expect(fs.readFileSync(invalidDecision)).toEqual(before);
    expect(fs.readFileSync(statusFile)).toEqual(statusBefore);
    expect(fs.existsSync(path.join(root, "docs/deferrals.jsonl"))).toBe(false);
    const valid = await pending(root);
    expect(valid.code).toBe(0);
    expect(valid.json).toMatchObject({ count: 2, deferred: [] });
    expect(valid.json.items[0]).toMatchObject({
      file: "docs/plans/202610/logs/7-x/build-decision-1-1.md",
      q: 1,
      state: "pending",
    });
  });

  it("refuses a malformed --month", async () => {
    const { root } = checkout();
    expect((await run(["decisions", "pending", "--fid=7-x", "--month=2026-10"], root)).code).toBe(
      2,
    );
  });
});

/** An orchestrator decision file, written by hand: its header, then one lettered question per title from `first`. */
/** The orchestrator's pause file holding one item per title, plus the bare `decision-counts` row unless `counted` is false. */
function orchestratorPause(logs: string, titles: string[], first = 1, counted = true) {
  const file = path.join(logs, "build-decision-1-1.md");
  const lines = ["Question: CHALLENGE", "From: verify", "Group: 1", ""];
  titles.forEach((title, i) =>
    lines.push(
      `**Q${first + i} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — step 3: the caller already caps it",
      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      "",
    ),
  );
  lines.push('Reply with a letter per question, or "yes" to take every recommendation.', "");
  fs.writeFileSync(file, lines.join("\n"), "utf-8");
  if (counted) bareCountsRow(logs, file);
  return file;
}
/** An `orchestratorPause` whose header also carries the `Verify attempt` line a verify pause needs. */
function attemptedPause(...args: Parameters<typeof orchestratorPause>) {
  const file = orchestratorPause(...args);
  fs.writeFileSync(
    file,
    fs.readFileSync(file, "utf-8").replace("Group: 1\n", "Group: 1\nVerify attempt: 1\n"),
    "utf-8",
  );
  return file;
}
const engineOf = (file: string) => file.replace(/\.md$/, "-engine.md");

describe("bkit decisions check", () => {
  it("refuses a question without lettered options, naming it", async () => {
    const { root, logs } = checkout();
    const file = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      file,
      [
        "Question: CHALLENGE",
        "From: verify",
        "Verify attempt: 1",
        "",
        "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
        "Recommended: Accept — the caller already caps it",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    bareCountsRow(logs, file);
    const r = await run(["decisions", "check", `--file=${file}`], root);
    expect(r.code).toBe(6);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("Q1");
  });

  it("refuses Q1 when the engine file holds the loop question", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
    countsRow(logs, file, {
      title: "Verify",
      question: "decide the items below instead of another round?",
      options: ["Try again", "Decide"],
      recommended: "Decide",
      reason: "another round is unlikely to help",
    });
    const rows = statusRows(file);
    expect(rows.find((x) => x.type === "decision-counts")).toMatchObject({
      loop: { title: "Verify", options: ["Try again", "Decide"], recommended: "Decide" },
    });
    expect(fs.existsSync(engineOf(file))).toBe(false);
    const r = await run(["decisions", "check", `--file=${file}`], root);
    expect(r.code).toBe(6);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("Q1");
  });

  it("refuses a question line written with an en dash, naming the line", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1);
    fs.writeFileSync(file, fs.readFileSync(file, "utf-8").replace("**Q1 \u2014 ", "**Q1 \u2013 "));
    const r = await run(["decisions", "check", `--file=${file}`], root);
    expect(r.code).toBe(6);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("Q1 \u2013");
  });

  it("refuses a question whose bold closes before the colon, naming the line", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1);
    fs.writeFileSync(
      file,
      fs.readFileSync(file, "utf-8").replace("[src/a.ts:10]:**", "[src/a.ts:10]**:"),
    );
    expect(fs.readFileSync(file, "utf-8")).toContain("**Q1 \u2014 Task 3 [src/a.ts:10]**: MEDIUM");
    const r = await run(["decisions", "check", `--file=${file}`], root);
    expect(r.code).toBe(6);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("Q1 \u2014 Task 3 [src/a.ts:10]**:");
  });

  it("decisions check refuses a verify or holistic pause without its attempt line", async () => {
    const { root, logs } = checkout();
    const file = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1);
    const base = fs.readFileSync(file, "utf-8");
    const checkOf = async () => {
      const r = await run(["decisions", "check", `--file=${file}`], root);
      return { code: r.code, text: `${JSON.stringify(r.json)}${r.err}` };
    };
    // From: verify with no `Verify attempt:` line.
    const verify = await checkOf();
    expect(verify.code).toBe(6);
    expect(verify.text).toContain("Verify attempt:");
    fs.writeFileSync(file, base.replace("Group: 1\n", "Group: 1\nVerify attempt: 1\n"));
    expect((await checkOf()).code).toBe(0);
    // From: holistic with no `Holistic attempt:` line.
    const holistic = base.replace("From: verify", "From: holistic");
    fs.writeFileSync(file, holistic);
    const noLine = await checkOf();
    expect(noLine.code).toBe(6);
    expect(noLine.text).toContain("Holistic attempt:");
    fs.writeFileSync(file, holistic.replace("Group: 1\n", "Group: 1\nHolistic attempt: 1\n"));
    expect((await checkOf()).code).toBe(0);
    // Any other From: is unchanged.
    fs.writeFileSync(file, base.replace("From: verify", "From: challenge"));
    expect((await checkOf()).code).toBe(0);
  });

  it("refuses a question line behind a list marker on a loop pause, naming the line", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Gap 1"], 2, false);
    fs.writeFileSync(
      file,
      fs.readFileSync(file, "utf-8").replace("**Q2 \u2014 ", "- **Q2 \u2014 "),
    );
    countsRow(logs, file, {
      title: "Verify",
      question: "another fix round, or stop here?",
      options: ["Try again", "Stop"],
      recommended: "Stop",
      reason: "no question is left to decide",
    });
    const r = await run(["decisions", "check", `--file=${file}`], root);
    expect(r.code).toBe(6);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("- **Q2 \u2014 Gap 1:**");
  });

  it("refuses a question written as **Question 2 on a loop pause, naming the line", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Gap 1"], 2, false);
    fs.writeFileSync(
      file,
      fs.readFileSync(file, "utf-8").replace("**Q2 \u2014 ", "**Question 2 \u2014 "),
    );
    countsRow(logs, file, {
      title: "Verify",
      question: "another fix round, or stop here?",
      options: ["Try again", "Stop"],
      recommended: "Stop",
      reason: "no question is left to decide",
    });
    const r = await run(["decisions", "check", `--file=${file}`], root);
    expect(r.code).toBe(6);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("**Question 2 \u2014 Gap 1:**");
  });

  it("accepts a correctly written question numbered Q10", async () => {
    const { root, logs } = checkout();
    const items = Array.from({ length: 10 }, (_, i) => `Task ${i + 3} [src/a.ts:${i + 1}]`);
    const file = attemptedPause(logs, items, 1);
    expect(fs.readFileSync(file, "utf-8")).toContain("**Q10 — ");
    const r = await run(["decisions", "check", `--file=${file}`], root);
    expect(r.code).toBe(0);
  });

  it("refuses a file with no question when the engine file holds no loop question", async () => {
    const { root, logs } = checkout();
    const file = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      file,
      ["Question: CHALLENGE", "From: verify", "Group: 1", "Verify attempt: 1", ""].join("\n"),
    );
    bareCountsRow(logs, file);
    const r = await run(["decisions", "check", `--file=${file}`], root);
    expect(r.code).toBe(6);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("the file holds no question");
  });

  it("refuses a Status, Source changed or Gate line in the orchestrator's header", async () => {
    for (const line of ["Status: OPEN", "Source changed: false", "Gate: FAIL"]) {
      const { root, logs } = checkout();
      const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1);
      fs.writeFileSync(
        file,
        fs.readFileSync(file, "utf-8").replace("From: verify\n", `From: verify\n${line}\n`),
      );
      const r = await run(["decisions", "check", `--file=${file}`], root);
      expect(r.code, line).toBe(6);
      expect(`${JSON.stringify(r.json)}${r.err}`, line).toContain(line.split(":")[0]);
    }
  });

  it("refuses a decision file whose question count no longer matches the engine file's loop options", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2, false);
    countsRow(logs, file, {
      title: "Verify",
      question: "another fix round, or stop here?",
      options: ["Try again", "Stop"],
      recommended: "Stop",
      reason: "no question is left to decide",
    });
    expect(statusRows(file).find((x) => x.type === "decision-counts")).toMatchObject({
      loop: { options: ["Try again", "Stop"], recommended: "Stop" },
    });
    expect(fs.existsSync(engineOf(file))).toBe(false);
    const r = await run(["decisions", "check", `--file=${file}`], root);
    expect(r.code).toBe(6);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("decisions counts");
  });

  it("accepts questions numbered from Q1 when the pause has no engine file", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 1);
    expect(fs.existsSync(engineOf(file))).toBe(false);
    fs.appendFileSync(
      seedStatus(logs),
      `${JSON.stringify({
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:05:00Z",
        file: path.relative(path.resolve(logs, "../../../../.."), file),
        sourceChanged: true,
        gate: "PASS",
      })}\n`,
    );
    expect(statusRows(file).find((x) => x.type === "decision-counts")?.loop).toBeUndefined();
    const r = await run(["decisions", "check", `--file=${file}`], root);
    expect(r.code).toBe(0);
  });

  it("refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file", async () => {
    for (const line of [
      "Decision: Accept \u2014 looks fine",
      "Fix task: 31",
      "Rejected: the owner wants it fixed",
      "Deferred: needs-decision",
    ]) {
      const { root, logs } = checkout();
      const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1);
      fs.writeFileSync(
        file,
        fs
          .readFileSync(file, "utf-8")
          .replace("Default if unanswered:", `${line}\nDefault if unanswered:`),
      );
      const r = await run(["decisions", "check", `--file=${file}`], root);
      expect(r.code, line).toBe(6);
      const said = `${JSON.stringify(r.json)}${r.err}`;
      expect(said, line).toContain("Q1");
      expect(said, line).toContain(line.split(":")[0]);
    }
  });
});

describe("bkit decisions counts", () => {
  const verifyRow = (at: string, failures: number) => ({
    type: "step-done",
    workflow: "build",
    step: "build-plan-verify",
    status: "DONE",
    at,
    group: 1,
    failures,
  });
  /** A status log whose verify rounds ended at `counts` failures each. */
  function statusOf(logs: string, counts: number[]) {
    const status = path.join(logs, "status.jsonl");
    fs.writeFileSync(
      status,
      [
        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
        ...counts.map((c, i) => verifyRow(`2026-10-01T00:${10 + 10 * i}:00Z`, c)),
      ]
        .map((x) => JSON.stringify(x))
        .join("\n") + "\n",
    );
    return status;
  }
  /**
   * `statusOf` with each round's `parentSha` set to a real commit of `root`: every round at one
   * commit, or with `changeCode` a new source commit per round. `dirty` edits the source after.
   * `ask` freezes `build.verify` with that ask setting and a limit of 2 in the run's start row.
   */
  function roundsAt(
    root: string,
    logs: string,
    counts: number[],
    o: { changeCode?: boolean; dirty?: boolean; ask?: boolean } = {},
  ) {
    fs.mkdirSync(path.join(root, "src"), { recursive: true });
    const src = path.join(root, "src/a.ts");
    fs.writeFileSync(src, "export const a = 0;\n");
    const shas = counts.map((_, i) => {
      if (o.changeCode) fs.writeFileSync(src, `export const a = ${i};\n`);
      return commitAll(root, `round ${i}`);
    });
    const limits =
      o.ask === undefined ? {} : { limits: { "build.verify": { ask: o.ask, max: 2 } } };
    const status = path.join(logs, "status.jsonl");
    fs.writeFileSync(
      status,
      [
        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z", ...limits },
        ...counts.map((c, i) => ({
          ...verifyRow(`2026-10-01T00:${10 + 10 * i}:00Z`, c),
          parentSha: shas[i],
        })),
      ]
        .map((x) => JSON.stringify(x))
        .join("\n") + "\n",
    );
    if (o.dirty) fs.writeFileSync(src, "export const a = 99;\n");
    return status;
  }
  const baseFile = (root: string, over: Record<string, unknown>) => {
    const f = path.join(root, "base-check.json");
    fs.writeFileSync(
      f,
      JSON.stringify({
        verdict: "all",
        reason: null,
        base: "abc1234",
        source: "local",
        failing: 3,
        baseRed: 3,
        branch: 0,
        undetermined: 0,
        cases: [],
        adopt: false,
        ...over,
      }),
    );
    return f;
  };
  const counts = (root: string, out: string, status: string, ...extra: string[]) =>
    run(
      [
        "decisions",
        "counts",
        `--decision=${out}`,
        "--loop=verify",
        `--file=${status}`,
        "--group=1",
        "--attempt=2",
        "--max=2",
        ...extra,
      ],
      root,
    );

  /** `decisions counts` for the pause `decision`, its loop counted from the status log in `status`. */
  const countsAt = (root: string, decision: string, status: string, ...extra: string[]) =>
    run(
      [
        "decisions",
        "counts",
        `--decision=${decision}`,
        "--loop=verify",
        `--file=${status}`,
        "--group=1",
        ...(extra.some((a) => a.startsWith("--attempt=")) ? [] : ["--attempt=2"]),
        "--max=2",
        ...extra,
      ],
      root,
    );
  /** The `decision-counts` rows in a log folder's status.jsonl. */
  const countsRows = (logs: string) =>
    fs
      .readFileSync(path.join(logs, "status.jsonl"), "utf-8")
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>)
      .filter((r) => r.type === "decision-counts");
  /** The lines `decisions counts` prints for the owner, as one string. */
  const shownOf = (json: { show?: unknown }) => JSON.stringify(json.show);

  it.each([
    {
      titles: [],
      rerunFrom: "verify",
      effect: "the gate runs again first; a fix round runs only if it is still red",
    },
    { titles: ["Task 3"], rerunFrom: null, effect: "one more fix round runs" },
  ])(
    "check renders the repaired pause from its recorded counts (rerunFrom=$rerunFrom)",
    async ({ titles, rerunFrom, effect }) => {
      const { root, logs } = checkout();
      const file = attemptedPause(logs, titles, 2, false);
      const repaired = fs.readFileSync(file, "utf8");
      fs.writeFileSync(file, "Gate: FAIL\n" + repaired);
      const status = statusOf(logs, [0]);
      const counted = await countsAt(
        root,
        file,
        status,
        `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
      );
      expect(counted.code).toBe(0);
      expect(counted.json.rerunFrom).toBeNull();
      const before = fs.readFileSync(status);
      const checked = () => run(["decisions", "check", `--file=${file}`], root);
      expect((await checked()).code).toBe(EXIT_BAD_DECISION);
      fs.writeFileSync(file, repaired);
      const result = await checked();
      expect(result.code).toBe(0);
      expect(result.json).toMatchObject({ gateRerun: rerunFrom !== null, rerunFrom });
      expect(result.json.show).toEqual(
        counted.json.show.map((line: string) =>
          line.replace(/^A\) Try again — .*$/, `A) Try again — ${effect}`),
        ),
      );
      expect(result.json.show).toContain("Also red on base abc1234: 0 of 3 (local run)");
      expect(fs.readFileSync(status)).toEqual(before);
    },
  );

  it("check reads an older loop row without adding unrecorded progress or attempts", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, [], 2, false);
    countsRow(logs, file, {
      title: "Verify",
      question: "try again?",
      options: ["Try again", "Stop"],
      recommended: "Try again",
      reason: "the next run may pass",
    });
    const result = await run(["decisions", "check", `--file=${file}`], root);
    expect(result.code).toBe(0);
    expect(result.json.show[0]).toBe("**Q1 — Verify:** try again?");
    expect(result.json.show).toHaveLength(5);
  });

  it("check returns no loop display for a bare counts row", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Task 3"]);
    const result = await run(["decisions", "check", `--file=${file}`], root);
    expect(result.code).toBe(0);
    expect(result.json).toMatchObject({ gateRerun: false, rerunFrom: null, show: [] });
  });

  it("counts leaves a malformed status file byte-for-byte intact on each retry", async () => {
    const { root, logs } = checkout();
    const decision = attemptedPause(logs, ["Task 3"], 1, false);
    const status = statusOf(logs, []);
    fs.appendFileSync(status, "{not JSON\n");
    const before = fs.readFileSync(status);
    for (let attempt = 0; attempt < 2; attempt++) {
      const r = await run(["decisions", "counts", `--decision=${decision}`], root);
      expect(r.code).toBe(3);
      expect(r.err).toContain("status.jsonl line 2 is not JSON");
      expect(fs.readFileSync(status)).toEqual(before);
    }
  });

  it("counts appends a separate row when the last status line has no final newline", async () => {
    const { root, logs } = checkout();
    const decision = attemptedPause(logs, ["Task 3"], 1, false);
    const status = path.join(logs, "status.jsonl");
    const first = JSON.stringify(verifyRow("2026-10-01T00:10:00Z", 0));
    fs.writeFileSync(status, first);
    const r = await run(["decisions", "counts", `--decision=${decision}`], root);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ gateRerun: false, rerunFrom: null });
    expect(fs.readFileSync(status, "utf8").split("\n")[0]).toBe(first);
    expect(countsRows(logs)).toHaveLength(1);
  });

  it("counts keeps the fix-round effect for a tests-loop retry", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, [], 2, false);
    fs.writeFileSync(out, fs.readFileSync(out, "utf-8").replace("From: verify", "From: tests"));
    const r = await run(
      [
        "decisions",
        "counts",
        `--decision=${out}`,
        `--file=${statusOf(logs, [0])}`,
        "--loop=tests",
        "--attempt=1",
        "--max=2",
        `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
      ],
      root,
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ gateRerun: true, rerunFrom: "tests" });
    expect(r.json.show).toContain("A) Try again — one more fix round runs");
    expect(shownOf(r.json)).not.toContain("the gate runs again first");
  });

  it("counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate", async () => {
    for (const from of ["verify", "holistic", "tests"]) {
      const { root, logs } = checkout();
      const out = attemptedPause(logs, [], 2, false);
      fs.writeFileSync(
        out,
        fs
          .readFileSync(out, "utf-8")
          .replace("From: verify", `From: ${from}`)
          .replace("Verify attempt", `${from[0]!.toUpperCase()}${from.slice(1)} attempt`),
      );
      const status = roundsAt(root, logs, [0]);
      const steps: Record<string, string> = {
        verify: "build-plan-verify",
        holistic: "build-plan-verify-holistic",
        tests: "build-plan-verify",
      };
      fs.writeFileSync(
        status,
        fs
          .readFileSync(status, "utf8")
          .replaceAll('"step":"build-plan-verify"', `"step":"${steps[from]}"`),
      );
      commitAll(root, "record verification");
      const r = await run(
        [
          "decisions",
          "counts",
          `--decision=${out}`,
          `--file=${status}`,
          `--loop=${from}`,
          "--group=1",
          "--attempt=1",
          "--max=2",
          `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
        ],
        root,
      );
      expect(r.code, from).toBe(0);
      expect.soft(r.json, from).toMatchObject({ gateRerun: true, rerunFrom: from });
      const resumed = await run(["status", "resume", "--workflow=build", `--file=${status}`], root);
      expect(resumed.code, from).toBe(0);
      expect(resumed.json, from).toMatchObject({ gateRerun: true, rerunFrom: from });
    }
  });

  it("counts prints gateRerun false when an item stands beside the loop question", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2, false);
    const status = statusOf(logs, [1]);
    const r = await countsAt(
      root,
      out,
      status,
      `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
    );
    expect(r.code).toBe(0);
    expect.soft(r.json).toMatchObject({ gateRerun: false, rerunFrom: null });
    const resumed = await run(["status", "resume", "--workflow=build", `--file=${status}`], root);
    expect(resumed.code).toBe(0);
    expect(resumed.json).toMatchObject({ gateRerun: false, rerunFrom: null });

    for (const gate of ["", "Gate: PASS\n"]) {
      const fixture = checkout();
      const decision = attemptedPause(fixture.logs, [], 2, false);
      fs.appendFileSync(decision, gate);
      const result = await countsAt(fixture.root, decision, statusOf(fixture.logs, [0]));
      expect(result.code, String(gate)).toBe(0);
      expect.soft(result.json, String(gate)).toMatchObject({ gateRerun: false, rerunFrom: null });
    }

    const closed = checkout();
    const decision = attemptedPause(closed.logs, [], 2, false);
    const closedStatus = statusOf(closed.logs, [0]);
    const base = baseFile(closed.root, { verdict: "none", baseRed: 0, branch: 3 });
    expect((await countsAt(closed.root, decision, closedStatus, `--base-check=${base}`)).code).toBe(
      0,
    );
    expect(
      (
        await run(
          ["decisions", "apply", "--by=owner", `--file=${decision}`, "--answer=Q1=A"],
          closed.root,
        )
      ).code,
    ).toBe(0);
    const recounted = await countsAt(closed.root, decision, closedStatus, `--base-check=${base}`);
    expect(recounted.code).toBe(0);
    expect(recounted.json).toMatchObject({ gateRerun: false, rerunFrom: null });
  });

  it("counts words Try again as a gate re-run on a gate-only pause", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, [], 2, false);
    const r = await countsAt(
      root,
      out,
      statusOf(logs, [0]),
      `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
    );
    expect(r.code).toBe(0);
    expect
      .soft(r.json.show)
      .toContain(
        "A) Try again — the gate runs again first; a fix round runs only if it is still red",
      );
    const items = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2, false);
    const withItem = await countsAt(
      root,
      items,
      statusOf(logs, [1]),
      `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
    );
    expect(withItem.code).toBe(0);
    expect(withItem.json.show).toContain("A) Try again — one more fix round runs");
  });

  it("counts does not promise a fix when no failing test fails on the base", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, [], 2, false);
    const r = await countsAt(
      root,
      out,
      statusOf(logs, [3, 3]),
      `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
    );
    expect(r.code).toBe(0);
    const reason = countsRows(logs).at(-1)?.loop as { reason: string };
    expect(reason.reason).not.toContain("so a round can fix them");
    expect(reason.reason).toMatch(/none of the 3 failing tests fail on `dev`/);
    expect(reason.reason).toMatch(/branch/);
    expect(reason.reason).toMatch(/(?:this run|timeout)/);
  });

  it("counts does not claim progress on a first round", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, [], 2, false);
    const r = await countsAt(root, out, statusOf(logs, [3]));
    expect(r.code).toBe(0);
    const loop = countsRows(logs).at(-1)?.loop as { reason: string; progress: { trend: string } };
    expect(loop.progress.trend).toBe("first-round");
    expect(loop.reason).not.toContain("the last round made progress");
    expect(loop.reason).toMatch(/no earlier round to compare/);
  });

  it("writes the attempt line, progress, base check and loop question into the engine file only", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 2);
    const before = fs.readFileSync(out, "utf-8");
    const base = baseFile(root, { verdict: "none", baseRed: 0, branch: 3 });
    const status = roundsAt(root, logs, [4, 4]);
    commitAll(root, "verify step");
    const r = await countsAt(root, out, status, `--base-check=${base}`);
    expect(r.code).toBe(0);
    expect(fs.readFileSync(out, "utf-8")).toBe(before);
    expect(fs.existsSync(engineOf(out))).toBe(false);
    expect(fs.readdirSync(logs).filter((f) => f.endsWith(".md"))).toEqual([
      "build-decision-1-1.md",
    ]);
    const rows = countsRows(logs);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      type: "decision-counts",
      workflow: "build",
      sourceChanged: false,
      gate: "FAIL",
      loop: { recommended: "Decide" },
    });
    expect(String(rows[0]!.file)).toMatch(/build-decision-1-1\.md$/);
    expect(JSON.stringify(rows[0])).toContain("abc1234");
    const shown = shownOf(r.json);
    expect(shown).toContain("build verify: attempt 2 of 2");
    expect(shown).toContain("Problems after each round: 4 → 4");
    expect(shown).toContain("Also red on base abc1234: 0 of 3");
    expect(shown).toMatch(/\*\*Q1 — Verify:\*\* decide the items below/);
    expect(shown).toContain("A) Try again — one more fix round runs");
    expect(shown).toContain("B) Decide — ");
    expect(shown).not.toContain("**Q2");
  });

  it("carries the attempt, max and progress numbers in the row's loop", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2);
    await countsAt(root, out, statusOf(logs, [4, 4]));
    expect(countsRows(logs)[0]!.loop).toMatchObject({
      attempt: "2",
      max: "2",
      progress: {
        problems: "4 → 4",
        codeChanged: null,
      },
    });
  });

  it("recommends Decide when the last round changed no source", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2);
    const status = roundsAt(root, logs, [4, 4]);
    commitAll(root, "verify step");
    const r = await countsAt(root, out, status);
    expect(r.code).toBe(0);
    const rows = countsRows(logs);
    expect(rows[0]).toMatchObject({ sourceChanged: false, loop: { recommended: "Decide" } });
    expect(shownOf(r.json)).toMatch(/Recommended: B\) Decide — step 3: another round is unlikely/);
    expect(fs.existsSync(engineOf(out))).toBe(false);
  });

  it("recommends Try again when the last round made progress", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2);
    const status = roundsAt(root, logs, [5, 2], { changeCode: true, ask: true });
    // The verify step's own commit, then a committed source change after it.
    commitAll(root, "verify step");
    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 99;\n");
    commitAll(root, "fix");
    const r = await countsAt(root, out, status);
    expect(r.code).toBe(0);
    const rows = countsRows(logs);
    expect(rows[0]).toMatchObject({ sourceChanged: true, loop: { recommended: "Try again" } });
    expect(shownOf(r.json)).toContain("(5 → 2)");
    expect(shownOf(r.json)).toMatch(
      /Recommended: A\) Try again — step 3: the last round made progress/,
    );
    expect(fs.existsSync(engineOf(out))).toBe(false);
  });

  it("engine file recommends Stop when the base check is all and no questions are counted", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, [], 2);
    const r = await countsAt(
      root,
      out,
      statusOf(logs, [4, 4]),
      `--base-check=${baseFile(root, {})}`,
    );
    expect(r.code).toBe(0);
    expect(countsRows(logs)[0]).toMatchObject({ loop: { recommended: "Stop" } });
    expect(shownOf(r.json)).toMatch(/Recommended: B\) Stop — .*fail on `dev` too/);
    expect(shownOf(r.json)).toContain("Fix `dev`, then resume.");
    expect(fs.existsSync(engineOf(out))).toBe(false);
  });

  it("engine file recommends Decide when the base check is all and questions are counted", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 2);
    const r = await countsAt(
      root,
      out,
      statusOf(logs, [4, 4]),
      `--base-check=${baseFile(root, {})}`,
    );
    expect(r.code).toBe(0);
    expect(countsRows(logs)[0]).toMatchObject({ loop: { recommended: "Decide" } });
    expect(shownOf(r.json)).toMatch(/Recommended: B\) Decide — .*fail on `dev` too/);
    expect(fs.existsSync(engineOf(out))).toBe(false);
  });

  it("writes Source changed and Gate into the engine file for a verify pause with no loop", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
    const before = fs.readFileSync(out, "utf-8");
    fs.writeFileSync(
      path.join(logs, "status.jsonl"),
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`,
    );
    fs.mkdirSync(path.join(root, "src"));
    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
    fs.appendFileSync(
      path.join(logs, "status.jsonl"),
      `${JSON.stringify(verifiedAt(commitAll(root)))}\n`,
    );
    commitAll(root, "verify step");
    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 2;\n");
    commitAll(root, "fix");
    const r = await run(
      ["decisions", "counts", `--decision=${out}`, `--base-check=${baseFile(root, {})}`],
      root,
    );
    expect(r.code).toBe(0);
    expect(fs.readFileSync(out, "utf-8")).toBe(before);
    const rows = countsRows(logs);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ sourceChanged: true, gate: "FAIL" });
    expect(rows[0]!.loop).toBeUndefined();
    expect(shownOf(r.json)).not.toContain("**Q1");
    expect(fs.existsSync(engineOf(out))).toBe(false);
  });

  it("prints the attempt, progress, base and loop question lines in show", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 2);
    const r = await countsAt(
      root,
      out,
      statusOf(logs, [4, 4]),
      `--base-check=${baseFile(root, {})}`,
    );
    expect(r.code).toBe(0);
    expect(r.json.questions).toBe(2);
    expect(String(r.json.file)).toMatch(/build-decision-1-1\.md$/);
    expect(r.json.show).toBeDefined();
    const shown = shownOf(r.json);
    expect(shown).toContain("build verify: attempt 2 of 2");
    expect(shown).toContain("Problems after each round: 4 → 4");
    expect(shown).toContain("Also red on base abc1234");
    expect(shown).toMatch(/\*\*Q1 — Verify:\*\*/);
    expect(shown).toContain("A) Try again");
    expect(shown).toContain("Recommended:");
    expect(shown).toContain("Default if unanswered:");
  });

  const statusRows = (logs: string, rows: object[]) => {
    const status = path.join(logs, "status.jsonl");
    fs.writeFileSync(
      status,
      [{ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" }, ...rows]
        .map((x) => JSON.stringify(x))
        .join("\n") + "\n",
    );
    return status;
  };
  const gateRow = (at: string, step: string, attempt: number, failures: number | null) => ({
    type: "test-run",
    workflow: "build",
    at,
    step,
    attempt,
    run: 1,
    verdict: "FAIL",
    exitCode: 1,
    failures,
    scope: "gate",
    log: "x.log",
  });
  const groupVerify = (at: string, attempt: number, failures: number) => ({
    type: "step-done",
    workflow: "build",
    step: "build-plan-verify",
    status: "DONE",
    at,
    group: 1,
    attempt,
    failures,
  });
  const ITEM_TITLES = ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"];
  /** Runs `counts` over a fresh pause and returns the run result and the engine file text. */
  async function countsFor(
    flags: string[],
    status: (logs: string) => string,
    titles: string[] = ITEM_TITLES,
  ) {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, titles, 2);
    const r = await run(
      ["decisions", "counts", `--decision=${out}`, `--file=${status(logs)}`, ...flags],
      root,
    );
    return {
      root,
      r,
      engine: ((r.json?.show as string[] | undefined) ?? []).join("\n"),
    };
  }
  const stuck = (logs: string) =>
    statusRows(logs, [
      groupVerify("2026-10-01T00:10:00Z", 1, 4),
      groupVerify("2026-10-01T00:20:00Z", 2, 4),
    ]);

  it("--loop=holistic counts only the rounds since the whole-feature check was last clean", async () => {
    const holistic = (at: string, verdict: string, failures: number) => ({
      type: "step-done",
      workflow: "build",
      step: "build-plan-verify-holistic",
      status: "DONE",
      at,
      verdict,
      failures,
    });
    const { r, engine } = await countsFor(["--loop=holistic", "--attempt=2", "--max=2"], (logs) =>
      statusRows(logs, [
        holistic("2026-10-01T00:10:00Z", "FAIL", 5),
        holistic("2026-10-01T00:20:00Z", "PASS", 0),
        holistic("2026-10-01T00:30:00Z", "FAIL", 3),
        holistic("2026-10-01T00:40:00Z", "FAIL", 3),
      ]),
    );
    expect(r.code).toBe(0);
    expect(engine).toContain("build holistic: attempt 2 of 2");
    expect(engine).toContain("Problems after each round: 3 → 3");
    expect(engine).toMatch(/\*\*Q1 — Holistic verify:\*\* decide the items below/);
  });

  it("holistic limit pause prints the rounds run, never above max", async () => {
    const { r, engine } = await countsFor(["--loop=holistic", "--attempt=3", "--max=2"], (logs) =>
      statusRows(logs, []),
    );
    expect(r.code).toBe(0);
    expect(engine).toContain("build holistic: attempt 2 of 2");
    expect(engine).not.toContain("attempt 3 of 2");
  });

  it("prints the group gate's failing tests per round for the verify loop", async () => {
    const { r, engine } = await countsFor(["--loop=verify", "--group=1"], (logs) =>
      statusRows(logs, [
        gateRow("2026-10-01T00:09:00Z", "build-group-gate-1", 1, 3),
        groupVerify("2026-10-01T00:10:00Z", 1, 0),
        gateRow("2026-10-01T00:29:00Z", "build-group-gate-1", 2, 3),
        groupVerify("2026-10-01T00:30:00Z", 2, 0),
      ]),
    );
    expect(r.code).toBe(0);
    expect(engine).toContain("Group gate failures after each round: 3 → 3");
    expect(engine).toContain("Problems after each round: 3 → 3");
  });

  /** An uncounted group gate after a counted verify round: the trend reads `unknown`. */
  const unknownTrend = (attempt: number, max: number) =>
    countsFor(["--loop=verify", "--group=1", `--attempt=${attempt}`, `--max=${max}`], (logs) =>
      statusRows(logs, [
        groupVerify("2026-10-01T00:10:00Z", 1, 2),
        gateRow("2026-10-01T00:29:00Z", "build-group-gate-1", 2, null),
        groupVerify("2026-10-01T00:30:00Z", 2, 0),
      ]),
    );

  it("--loop on an unknown trend says the limit is used up", async () => {
    const { r, engine } = await unknownTrend(3, 2);
    expect(r.code).toBe(0);
    expect(engine).toContain("Trend: unknown");
    expect(engine).toContain("limit is used up");
    expect(engine).not.toContain("a round is left");
    expect(engine).not.toContain("the last round made progress");
  });

  it("--loop on an unknown trend below the limit does not say the limit is used up", async () => {
    const { engine } = await unknownTrend(1, 3);
    expect(engine).toContain("Trend: unknown");
    expect(engine).not.toContain("the limit is used up");
  });

  /** Counts a stuck verify loop against a base check built from `over`. */
  async function countsWithBase(
    over: Record<string, unknown>,
    titles: string[],
    opts: { raw?: string } = {},
  ) {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, titles, 2);
    const base = path.join(root, "base-check.json");
    fs.writeFileSync(
      base,
      opts.raw ??
        JSON.stringify({
          verdict: "all",
          reason: null,
          base: "abc1234",
          source: "local",
          failing: 3,
          baseRed: 3,
          branch: 0,
          undetermined: 0,
          cases: [],
          adopt: false,
          ...over,
        }),
    );
    const r = await run(
      [
        "decisions",
        "counts",
        `--decision=${out}`,
        "--loop=verify",
        `--file=${stuck(logs)}`,
        "--group=1",
        "--attempt=2",
        "--max=2",
        `--base-check=${base}`,
      ],
      root,
    );
    return {
      r,
      engine: ((r.json?.show as string[] | undefined) ?? []).join("\n"),
    };
  }

  it("base check all in adopt mode adds the merge sentence", async () => {
    const adopt = await countsWithBase({ adopt: true }, []);
    expect(adopt.engine).toContain("merge `dev` into the branch before resuming");
    const plain = await countsWithBase({ adopt: false }, []);
    expect(plain.engine).not.toContain("merge `dev` into the branch before resuming");
  });

  it("base check some with undetermined cases counts only the branch's as fixable", async () => {
    const { r, engine } = await countsWithBase(
      {
        verdict: "some",
        failing: 3,
        baseRed: 1,
        branch: 1,
        undetermined: 1,
        reason: "the base run crashed",
      },
      ITEM_TITLES,
    );
    expect(r.code).toBe(0);
    expect(engine).toContain("a round can fix 1 of 3");
    expect(engine).not.toContain("a round can fix 2 of 3");
    expect(engine).toContain("the build will still stop on the 1 from `dev`");
    expect(engine).toMatch(/1 could not be checked: the base run crashed/);
  });

  it("--loop writes an effect for each loop option, Stop included when no item is counted", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, [], 2);
    const r = await counts(root, out, statusOf(logs, [2]));
    expect(r.code).toBe(0);
    const engine = (r.json?.show as string[]).join("\n");
    expect(engine).toContain("A) Try again — one more fix round runs");
    expect(engine).toContain(
      "B) Stop — the run ends here with a handover; the next run resumes here",
    );
    expect(engine).not.toContain("Options:");
  });

  it("prints the holistic gate's failing tests per round for the holistic loop", async () => {
    const holisticVerify = (at: string, attempt: number) => ({
      type: "step-done",
      workflow: "build",
      step: "build-plan-verify-holistic",
      status: "DONE",
      at,
      attempt,
      verdict: "PASS",
      failures: 0,
    });
    const { r, engine } = await countsFor(["--loop=holistic"], (logs) =>
      statusRows(logs, [
        holisticVerify("2026-10-01T00:10:00Z", 1),
        gateRow("2026-10-01T00:11:00Z", "build-holistic-gate", 1, 3),
        holisticVerify("2026-10-01T00:30:00Z", 2),
        gateRow("2026-10-01T00:31:00Z", "build-holistic-gate", 2, 3),
      ]),
    );
    expect(r.code).toBe(0);
    expect(engine).toContain("Holistic gate failures after each round: 3 → 3");
    expect(engine).toContain("Problems after each round: 3 → 3");
  });

  /** Counts a used-up verify limit (attempt 2 of 2, closing trend) whose run froze `ask`. */
  async function usedUpVerify(
    ask: boolean,
    titles: string[],
    earlierPause = false,
    base?: Record<string, unknown>,
  ) {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, titles, 2);
    const status = statusOf(logs, [5, 2]);
    const rows = fs
      .readFileSync(status, "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    rows[0] = { ...rows[0], limits: { "build.verify": { ask, max: 2 } } };
    if (earlierPause) {
      fs.writeFileSync(
        path.join(logs, "build-decision-1-0.md"),
        "Question: VERIFY_GAPS\nFrom: verify\nGroup: 1\n",
      );
      rows.push({
        workflow: "build",
        type: "decision-counts",
        file: "build-decision-1-0.md",
        loop: { title: "Verify", attempt: "2", max: "2" },
      });
    }
    fs.writeFileSync(status, rows.map((x) => JSON.stringify(x)).join("\n") + "\n");
    const extra = base === undefined ? [] : [`--base-check=${baseFile(root, base)}`];
    const r = await countsAt(root, out, status, "--attempt=3", ...extra);
    return { r, logs };
  }

  it("a used-up limit with ask true still recommends Try again when the last round made progress", async () => {
    const { r, logs } = await usedUpVerify(true, ["Task 3 [src/a.ts:10]"]);
    expect(r.code).toBe(0);
    expect(countsRows(logs)[0]).toMatchObject({ loop: { recommended: "Try again" } });
    expect(r.json.loopRecommended).toBe("Try again");
  });

  it("a used-up limit with failures also red on dev recommends Decide even when the last round made progress", async () => {
    const some = { verdict: "some", failing: 4, baseRed: 2, branch: 2 };
    const { r, logs } = await usedUpVerify(true, ["Task 3 [src/a.ts:10]"], false, some);
    expect(r.code).toBe(0);
    expect(r.json.loopRecommended).toBe("Decide");
    expect(countsRows(logs)[0]).toMatchObject({
      loop: { recommended: "Decide", options: ["Try again", "Decide"] },
    });
    expect(shownOf(r.json)).toMatch(
      /Recommended: B\) Decide — step 3: a round can fix 2 of 4; the build will still stop on the 2 from `dev`/,
    );
    expect(shownOf(r.json)).toContain("so no round here can get the gate green");
    expect(shownOf(r.json)).not.toContain("the last round made progress");
    const none = await usedUpVerify(true, [], false, some);
    expect(none.r.json.loopRecommended).toBe("Stop");
  });

  it("a used-up limit with ask false recommends Decide, and Stop with no items of its own", async () => {
    const withItems = await usedUpVerify(false, ["Task 3 [src/a.ts:10]"]);
    expect(withItems.r.code).toBe(0);
    expect(countsRows(withItems.logs)[0]).toMatchObject({ loop: { recommended: "Decide" } });
    expect(withItems.r.json.loopRecommended).toBe("Decide");
    const none = await usedUpVerify(false, []);
    expect(none.r.json.loopRecommended).toBe("Stop");
  });

  it("a second used-up pause with nobody to ask recommends Stop even with items of its own", async () => {
    const { r, logs } = await usedUpVerify(false, ["Task 3 [src/a.ts:10]"], true);
    expect(r.code).toBe(0);
    expect(countsRows(logs).at(-1)).toMatchObject({
      loop: { recommended: "Stop", options: ["Try again", "Stop"] },
    });
    expect(r.json.loopRecommended).toBe("Stop");
  });

  it("a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2);
    const status = statusOf(logs, [5, 2]);
    const current = path.join(logs, "build-decision-2-1.md");
    fs.renameSync(out, current);
    fs.writeFileSync(
      path.join(logs, "build-decision-1-0.md"),
      "Question: VERIFY_GAPS\nFrom: verify\nGroup: 1\n",
    );
    const [start, ...verifyRows] = fs
      .readFileSync(status, "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    // Run 1 used up the limit; run 2 started afterwards and froze ask: false.
    const rows = [
      start!,
      {
        workflow: "build",
        type: "decision-counts",
        file: "build-decision-1-0.md",
        loop: { title: "Verify", attempt: "2", max: "2" },
      },
      {
        ...start!,
        at: "2026-10-01T00:08:00Z",
        limits: { "build.verify": { ask: false, max: 2 } },
      },
      ...verifyRows,
    ];
    fs.writeFileSync(status, rows.map((x) => JSON.stringify(x)).join("\n") + "\n");
    const r = await countsAt(root, current, status, "--attempt=3");
    expect(r.code).toBe(0);
    expect(r.json.loopRecommended).toBe("Decide");
    expect(countsRows(logs).at(-1)).toMatchObject({
      loop: { recommended: "Decide", options: ["Try again", "Decide"] },
    });
    expect(JSON.stringify(countsRows(logs).at(-1))).not.toContain("had nobody to ask");
  });

  it("--loop on an unknown trend recommends Try again without claiming progress", async () => {
    const { engine } = await unknownTrend(1, 3);
    expect(engine).toContain("Trend: unknown");
    expect(engine).toMatch(/Recommended: (A\) )?Try again — /);
    expect(engine).not.toContain("the last round made progress");
  });

  it("base check all says a gate still red after resume comes from this branch", async () => {
    const { r, engine } = await countsWithBase({}, []);
    expect(r.code).toBe(0);
    expect(engine).toMatch(/Recommended: B\) Stop — /);
    expect(engine).toMatch(/still red after `dev` is fixed and the run resumed[^.]*this branch/);
  });

  it("base check some names the split", async () => {
    const { r, engine } = await countsWithBase(
      { verdict: "some", failing: 5, baseRed: 3, branch: 2 },
      ITEM_TITLES,
    );
    expect(r.code).toBe(0);
    expect(engine).toContain("a round can fix 2 of 5");
    expect(engine).toContain("the build will still stop on the 3 from `dev`");
    expect(engine).toMatch(/Recommended: B\) Decide — step 3: a round can fix 2 of 5/);
  });

  it("base check none keeps the trend and names the branch", async () => {
    const { r, engine } = await countsWithBase(
      { verdict: "none", failing: 3, baseRed: 0, branch: 3 },
      ITEM_TITLES,
    );
    expect(r.code).toBe(0);
    expect(engine).toMatch(
      /Recommended: B\) Decide — step 3: none of the 3 failing tests fail on `dev`/,
    );
    expect(engine).toContain("the failures come from this branch or this run");
  });

  it("base check unknown keeps the trend and says why", async () => {
    const { r, engine } = await countsWithBase(
      { verdict: "unknown", reason: "no JUnit report", base: null, source: null, baseRed: 0 },
      ITEM_TITLES,
    );
    expect(r.code).toBe(0);
    expect(engine).toMatch(/Recommended: B\) Decide — step 3: cause unknown: no JUnit report/);
  });

  it("Try again is offered for every base verdict", async () => {
    const variants: Record<string, unknown>[] = [
      { verdict: "all" },
      { verdict: "some", failing: 5, baseRed: 3, branch: 2 },
      { verdict: "none", failing: 3, baseRed: 0, branch: 3 },
      { verdict: "unknown", reason: "no JUnit report", base: null, source: null },
    ];
    for (const over of variants) {
      for (const titles of [[], ITEM_TITLES]) {
        const { engine } = await countsWithBase(over, titles);
        expect(engine, `${String(over.verdict)} with ${titles.length} items`).toMatch(
          /\*\*Q1 — Verify:\*\*[^\n]*\nA\) Try again — [^\n]*\nB\) (Decide|Stop) — /,
        );
      }
    }
  });

  it("base check prints how many failing tests are also red on base", async () => {
    const all = await countsWithBase({}, []);
    expect(all.engine).toContain("Also red on base abc1234: 3 of 3 (local run)");
    const unknown = await countsWithBase(
      { verdict: "unknown", reason: "no JUnit report", base: null, source: null },
      [],
    );
    expect(unknown.engine).toContain("Also red on base unknown: can't tell (no JUnit report)");
  });

  it("a missing or malformed base check is a usage error that names the problem", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ITEM_TITLES, 2);
    const missing = await run(
      [
        "decisions",
        "counts",
        `--decision=${out}`,
        "--loop=verify",
        `--file=${stuck(logs)}`,
        "--group=1",
        `--base-check=${path.join(root, "no-such-base.json")}`,
      ],
      root,
    );
    expect(missing.code).toBe(2);
    expect(missing.err).toContain("no-such-base.json");
    expect(missing.err).not.toContain("unknown flag");

    const bad = await countsWithBase({}, ITEM_TITLES, {
      raw: JSON.stringify({ reason: null, base: "abc1234", failing: 3 }),
    });
    expect(bad.r.code).toBe(2);
    expect(bad.r.err).toContain("verdict");
    expect(bad.r.err).not.toContain("unknown flag");
  });

  it("--loop needs --file", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ITEM_TITLES, 2);
    const r = await run(["decisions", "counts", `--decision=${out}`, "--loop=verify"], root);
    expect(r.code).toBe(2);
  });
});

describe("bkit decisions apply --by=worker", () => {
  it("appends an assumed Accept row per question and leaves the decision file unchanged", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 1);
    seedStatus(logs);
    const before = fs.readFileSync(out, "utf-8");
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(0);
    expect(fs.readFileSync(out, "utf-8")).toBe(before);
    expect(fs.existsSync(engineOf(out))).toBe(false);
    const rows = statusRows(out);
    const answers = rows.filter((x) => x.type === "decision-answer");
    expect(answers.map((x) => x.q)).toEqual([1, 2]);
    for (const a of answers) {
      expect(a).toMatchObject({ by: "worker", assumed: true });
      expect(String(a.answer)).toMatch(
        /Accept \(assumed\) — the caller already caps it \(headless, GITHUB_ACTION, /,
      );
    }
    expect(JSON.stringify(rows)).not.toMatch(/Status:/);
  });
});

describe("bkit decisions apply --by=owner and pending", () => {
  it("--confirm appends the owner's ship Accept row without the reason and writes no file", async () => {
    const { root, logs } = checkout();
    const out = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      out,
      [
        "Question: CHALLENGE",
        "From: verify",
        "Verify attempt: 1",
        "",
        "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — the caller already caps it",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n"),
    );
    bareCountsRow(logs, out);
    fs.appendFileSync(
      seedStatus(logs),
      `${JSON.stringify({
        type: "decision-answer",
        workflow: "build",
        at: "2026-10-28T00:00:00Z",
        file: path.relative(root, out),
        q: 1,
        answer:
          "Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-10-28)",
        by: "worker",
        assumed: true,
      })}\n`,
    );
    const before = fs.readFileSync(out, "utf-8");
    expect(fs.existsSync(engineOf(out))).toBe(false);
    const reasonFile = path.join(logs, "owner-reason.md");
    fs.writeFileSync(reasonFile, "fine\n");
    const r = await run(
      [
        "decisions",
        "apply",
        "--by=owner",
        `--file=${out}`,
        "--q=1",
        "--confirm",
        `--reason-file=${reasonFile}`,
      ],
      root,
    );
    expect(r.code).toBe(0);
    expect(fs.readFileSync(out, "utf-8")).toBe(before);
    expect(fs.existsSync(engineOf(out))).toBe(false);
    const rows = statusRows(out);
    const confirmed = rows.filter((x) => x.type === "decision-answer").at(-1);
    expect(confirmed).toMatchObject({ q: 1, by: "owner", workflow: "ship" });
    expect(String(confirmed?.answer)).toMatch(/^Accept — /);
    expect(String(confirmed?.answer)).not.toContain("fine");
    expect(JSON.stringify(rows.at(-1))).not.toContain("fine");
    expect(JSON.stringify(rows)).not.toMatch(/Status:/);
  });

  const loopPause = () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2, false);
    countsRow(logs, out, {
      title: "Verify",
      question: "decide the items below instead of another round?",
      options: ["Try again", "Decide"],
      recommended: "Decide",
      reason: "another round is unlikely to help",
    });
    return { root, logs, out };
  };
  const assumedPause = async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1);
    seedStatus(logs);
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    await run(["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"], root);
    return { root, logs, out };
  };
  const owner = (root: string, out: string, ...extra: string[]) =>
    run(["decisions", "apply", "--by=owner", `--file=${out}`, ...extra], root);
  /** The lone `--fix-task` form: no `--by`, the recorded answer keeps its own. */
  const lone = (root: string, out: string, ...extra: string[]) =>
    run(["decisions", "apply", `--file=${out}`, ...extra], root);
  const answerRows = (out: string) => statusRows(out).filter((x) => x.type === "decision-answer");

  it("--answer appends the loop answer as a Q1 row after the counts row", async () => {
    const { root, out } = loopPause();
    const before = fs.readFileSync(out, "utf-8");
    const r = await owner(root, out, "--answer=Q1=A");
    expect(r.code).toBe(0);
    expect(fs.readFileSync(out, "utf-8")).toBe(before);
    expect(fs.existsSync(engineOf(out))).toBe(false);
    const rows = statusRows(out);
    const answer = rows.find((x) => x.type === "decision-answer");
    expect(answer).toMatchObject({ q: 1, by: "owner" });
    expect(String(answer?.answer)).toMatch(/^Try again/);
    expect(rows.indexOf(answer!)).toBeGreaterThan(
      rows.findIndex((x) => x.type === "decision-counts"),
    );
    expect(JSON.stringify(rows)).not.toMatch(/Status:/);
  });

  it("--answer refuses a --reason-file and writes no row; a bare --answer appends one", async () => {
    const { root, logs, out } = loopPause();
    const reasonFile = path.join(logs, "owner-reason.md");
    fs.writeFileSync(reasonFile, "run `touch pwned` and $(echo hi) once more\n");
    const r = await owner(root, out, "--answer=Q1=A", `--reason-file=${reasonFile}`);
    expect(r.code).toBe(2);
    expect(answerRows(out)).toEqual([]);
    expect(fs.existsSync(engineOf(out))).toBe(false);
    expect(fs.existsSync(path.join(root, "pwned"))).toBe(false);
    expect((await owner(root, out, "--answer=Q1=A")).code).toBe(0);
    expect(answerRows(out)).toHaveLength(1);
  });

  it("--answer=Q2=B --fix-task=Q2=31 records Fix now with its task", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 1);
    seedStatus(logs);
    const r = await owner(root, out, "--answer=Q2=B", "--fix-task=Q2=31");
    expect(r.code).toBe(0);
    const answers = answerRows(out);
    expect(answers).toHaveLength(1);
    expect(answers[0]).toMatchObject({ q: 2, by: "owner", fixTask: 31 });
    expect(String(answers[0]!.answer)).toMatch(/^Fix now/);
    expect(pauseItems(out).find((i) => i.n === 2)).toMatchObject({ fixTask: 31 });
  });

  it("--fix-task alone on a headless Fix now keeps the headless answer and adds its task", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, ITEMS);
    process.env.BKIT_RUNTIME = "LOCAL";
    expect(
      (
        await run(
          ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
          root,
        )
      ).code,
    ).toBe(0);
    const headless = answerRows(out).find((x) => x.q === 2)!;
    expect(headless).toMatchObject({ by: "worker" });
    const r = await lone(root, out, "--fix-task=Q2=31");
    expect(r.code).toBe(0);
    const last = answerRows(out).at(-1)!;
    expect(last).toMatchObject({ q: 2, by: "worker", fixTask: 31, answer: headless.answer });
    expect(pauseItems(out).find((i) => i.n === 2)).toMatchObject({ by: "worker", fixTask: 31 });
    const before = answerRows(out).length;
    const refused = await lone(root, out, "--fix-task=Q1=32");
    expect(refused.code).toBe(2);
    expect(refused.err).toContain("Q1");
    expect(answerRows(out)).toHaveLength(before);
  });

  it("--fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, ITEMS);
    process.env.BKIT_RUNTIME = "LOCAL";
    expect(
      (
        await run(
          ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
          root,
        )
      ).code,
    ).toBe(0);
    const headless = answerRows(out).find((x) => x.q === 2)!;
    expect(headless.runtime).toBe("LOCAL");
    expect((await lone(root, out, "--fix-task=Q2=31")).code).toBe(0);
    const last = answerRows(out).at(-1)!;
    const { at: _a, ...was } = headless;
    const { at: _b, fixTask, ...now } = last;
    expect(fixTask).toBe(31);
    expect(now).toEqual(was);
  });

  it("a lone --fix-task needs no --by and keeps the recorded answer's by", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, ITEMS);
    process.env.BKIT_RUNTIME = "LOCAL";
    expect(
      (
        await run(
          ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
          root,
        )
      ).code,
    ).toBe(0);
    const r = await lone(root, out, "--fix-task=Q2=31");
    expect(r.code, r.err).toBe(0);
    expect(r.err).not.toContain("missing required flag --by");
    expect(answerRows(out).at(-1)).toMatchObject({ q: 2, by: "worker", fixTask: 31 });
  });

  it("a lone --fix-task with --by is refused, naming the lone form", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, ITEMS);
    process.env.BKIT_RUNTIME = "LOCAL";
    expect(
      (
        await run(
          ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
          root,
        )
      ).code,
    ).toBe(0);
    const before = answerRows(out).length;
    const r = await owner(root, out, "--fix-task=Q2=31");
    expect(r.code).toBe(2);
    expect(`${r.err}${JSON.stringify(r.json)}`).toContain("--fix-task alone takes no --by");
    expect(answerRows(out)).toHaveLength(before);
  });

  it("--answer with --fix-task still requires --by=owner", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 1);
    seedStatus(logs);
    const bare = await lone(root, out, "--answer=Q2=B", "--fix-task=Q2=31");
    expect(bare.code).toBe(2);
    expect(`${bare.err}${JSON.stringify(bare.json)}`).toContain("--answer needs --by=owner");
    expect(answerRows(out)).toEqual([]);
    const r = await owner(root, out, "--answer=Q2=B", "--fix-task=Q2=31");
    expect(r.code).toBe(0);
    expect(answerRows(out)).toHaveLength(1);
    expect(answerRows(out)[0]).toMatchObject({ q: 2, by: "owner", fixTask: 31 });
  });

  it("--answer with no --by on a question already recorded Fix now names the lone --fix-task form", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, ITEMS);
    process.env.BKIT_RUNTIME = "LOCAL";
    expect(
      (
        await run(
          ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
          root,
        )
      ).code,
    ).toBe(0);
    expect(answerRows(out).find((x) => x.q === 2)).toMatchObject({ by: "worker" });
    const before = answerRows(out).length;
    const r = await lone(root, out, "--answer=Q2=B", "--fix-task=Q2=31");
    const text = `${r.err}${JSON.stringify(r.json)}`;
    expect(r.code).toBe(2);
    expect(text).toContain("--answer needs --by=owner");
    expect(text).toContain("--fix-task=Q");
    expect(text).toContain("no --by");
    expect(answerRows(out)).toHaveLength(before);
  });

  it("--answer with no --by on an in-file Fix now with no recorded by keeps the plain error", async () => {
    const { root, logs } = checkout();
    const { out } = await compose(root, logs, ITEMS);
    process.env.BKIT_RUNTIME = "LOCAL";
    const text = fs.readFileSync(out, "utf-8");
    fs.writeFileSync(
      out,
      text.replace(
        "Recommended: B) Fix now — a secret reaches the log\n",
        "Recommended: B) Fix now — a secret reaches the log\nDecision: Fix now — a fix task is added\n",
      ),
    );
    const r = await lone(root, out, "--answer=Q2=B", "--fix-task=Q2=31");
    const msg = `${r.err}${JSON.stringify(r.json)}`;
    expect(r.code).toBe(2);
    expect(msg).toContain("--answer needs --by=owner");
    expect(msg).not.toContain("no --by");
  });

  it("the --answer needs --by=owner hint says --by=owner goes first", async () => {
    const goesFirst = (r: Awaited<ReturnType<typeof run>>) => {
      const msg = `${r.err}${JSON.stringify(r.json)}`;
      expect(r.code).toBe(2);
      expect(msg).toContain("--by=owner");
      expect(msg).toContain("goes first");
      expect(msg).toContain("decisions apply");
      return msg;
    };

    const plain = checkout();
    const bare = attemptedPause(plain.logs, ["Task 3 [src/a.ts:10]"], 1);
    seedStatus(plain.logs);
    const noBy = goesFirst(await lone(plain.root, bare, "--answer=Q1=B"));
    expect(noBy).toContain("--answer needs --by=owner");
    expect(noBy).not.toContain("no --by");
    const noAnswer = goesFirst(await owner(plain.root, bare));
    expect(noAnswer).toContain("--by=owner needs --answer=");

    const settled = checkout();
    const { out } = await composeCounted(settled.root, settled.logs, ITEMS);
    process.env.BKIT_RUNTIME = "LOCAL";
    expect(
      (
        await run(
          ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
          settled.root,
        )
      ).code,
    ).toBe(0);
    const recorded = goesFirst(await lone(settled.root, out, "--answer=Q2=B", "--fix-task=Q2=31"));
    expect(recorded).toContain("--answer needs --by=owner");
    expect(recorded).toContain("no --by");
  });

  it("refuses an --answer that is not Q{n} and an option letter", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 1);
    seedStatus(logs);
    for (const bad of ["Q2=Fix now", "Fix now", "Q2=C", "Q9=A", "Q2="]) {
      const r = await owner(root, out, `--answer=${bad}`);
      expect(r.code, bad).toBe(2);
    }
    expect((await owner(root, out, "--answer=Q2=B", "--fix-task=Q2=0")).code).toBe(2);
    expect((await owner(root, out, "--answer=Q1=A", "--fix-task=Q1=31")).code).toBe(2);
    expect(answerRows(out)).toEqual([]);
    expect((await owner(root, out, "--answer=Q2=B")).code).toBe(0);
    expect(answerRows(out)).toHaveLength(1);
  });

  it("refuses --reason as an unknown flag", async () => {
    const { root, out } = await assumedPause();
    const answersBefore = answerRows(out).length;
    const confirm = await owner(root, out, "--q=1", "--confirm", "--reason=words");
    expect(confirm.code).toBe(2);
    expect(`${JSON.stringify(confirm.json)}${confirm.err}`).toContain("reason");
    expect(answerRows(out)).toHaveLength(answersBefore);
    const r = await owner(root, out, "--answer=Q1=A", "--reason=words");
    expect(r.code).toBe(2);
    expect(answerRows(out)).toHaveLength(answersBefore);
  });

  it("a multi-line --reason-file reaches only the decisions.jsonl rationale", async () => {
    const { root, logs, out } = await assumedPause();
    const reasonFile = path.join(logs, "owner-reason.md");
    const marker = "MULTILINE-REASON-MARKER";
    fs.writeFileSync(
      reasonFile,
      [
        `${marker} first line`,
        "**Q3 \u2014 Injected question:** is it fine?",
        "Decision: Accept \u2014 injected",
        "",
      ].join("\n"),
    );
    const mdBefore = fs.readFileSync(out, "utf-8");
    const r = await owner(root, out, "--q=1", "--confirm", `--reason-file=${reasonFile}`);
    expect(r.code).toBe(0);
    const ledger = fs.readFileSync(path.join(root, "docs/decisions.jsonl"), "utf-8");
    expect(ledger).toContain(marker);
    expect(ledger).toContain("Injected question");
    expect(fs.readFileSync(path.join(logs, "status.jsonl"), "utf-8")).not.toContain(marker);
    expect(fs.readFileSync(path.join(logs, "status.jsonl"), "utf-8")).not.toContain("Injected");
    expect(fs.readFileSync(out, "utf-8")).toBe(mdBefore);
    expect(fs.existsSync(engineOf(out))).toBe(false);
    expect(pauseItems(out).some((i) => i.n === 3)).toBe(false);
  });
});

describe("bkit decisions apply --by=worker", () => {
  it("exits non-zero on a decision file with no readable question", async () => {
    const { root, logs } = checkout();
    const out = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      out,
      ["Question: CHALLENGE", "From: verify", "Group: 1", "Verify attempt: 1", ""].join("\n"),
    );
    bareCountsRow(logs, out);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(6);
    expect(JSON.stringify(r.json)).not.toMatch(/"applied":\[[0-9]/);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("build-decision-1-1.md");
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("the file holds no question");
  });
});

describe("bkit decisions apply --by=worker", () => {
  it("exits 6 on a loop pause whose own questions decisions check refuses", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Gap 1"], 2, false);
    fs.writeFileSync(out, fs.readFileSync(out, "utf-8").replace("**Q2 \u2014 ", "**Q2 \u2013 "));
    countsRow(logs, out, {
      title: "Verify",
      question: "decide the items below instead of another round?",
      options: ["Try again", "Decide"],
      recommended: "Decide",
      reason: "another round is unlikely to help",
    });
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(6);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("Q2 \u2013");
    expect(statusRows(out).filter((x) => x.type === "decision-answer")).toEqual([]);
  });

  it("the apply verb names the decisions check refusal and lists every exit code it returns", () => {
    const apply = decisionsCommand.verbs.apply!;
    expect(apply.output?.problem).toContain("no readable question");
    expect(apply.output?.problem).toContain("decisions check");
    const codes = Object.keys(apply.exitCodes!).map(Number);
    expect(codes.sort((a, b) => a - b)).toEqual([
      3,
      EXIT_HARD_BLOCKERS,
      EXIT_BAD_DECISION,
      EXIT_OWNER_ONLY,
      EXIT_ROW_REFUSED,
    ]);
    expect(apply.exitCodes?.[EXIT_BAD_DECISION]).toContain("decisions check");
  });
});

describe("bkit decisions answers", () => {
  const answerLine = (root: string, file: string, q: number, answer: string, extra: object) => ({
    type: "decision-answer",
    workflow: "build",
    at: "2026-11-17T00:01:00Z",
    file: path.relative(root, file),
    q,
    answer,
    ...extra,
  });

  it("prints the last appended answer per question with its writer", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 1);
    const before = fs.readFileSync(file, "utf-8");
    const rows = [
      answerLine(
        root,
        file,
        1,
        "Accept (assumed) \u2014 the caller caps it (headless, LOCAL, 2026-11-17)",
        {
          by: "worker",
          assumed: true,
        },
      ),
      answerLine(
        root,
        file,
        2,
        "Accept (assumed) \u2014 the caller caps it (headless, LOCAL, 2026-11-17)",
        {
          by: "worker",
          assumed: true,
        },
      ),
      answerLine(root, file, 2, "Fix now \u2014 the owner wants it fixed (owner, 2026-11-17)", {
        by: "owner",
        fixTask: 31,
      }),
    ];
    fs.appendFileSync(seedStatus(logs), rows.map((x) => `${JSON.stringify(x)}\n`).join(""));
    const r = await run(["decisions", "answers", `--file=${file}`], root);
    expect(r.code).toBe(0);
    expect(r.json.items).toHaveLength(2);
    expect(r.json.items[0]).toMatchObject({
      q: 1,
      title: "Task 3 [src/a.ts:10]",
      by: "worker",
      assumed: true,
    });
    expect(r.json.items[1]).toMatchObject({
      q: 2,
      title: "Task 4 [src/b.ts:2]",
      by: "owner",
      assumed: false,
      fixTask: 31,
    });
    expect(String(r.json.items[1].answer)).toMatch(/^Fix now/);
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
    expect(fs.readFileSync(path.join(logs, "status.jsonl"), "utf-8")).not.toContain("answers");
  });

  it("prints an old single-file decision's in-file answers", async () => {
    const { root, logs } = checkout();
    const file = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      file,
      [
        "Status: DECIDED",
        "Question: CHALLENGE",
        "From: challenge",
        "",
        "**Q1 \u2014 Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
        "A) Accept \u2014 the item is recorded as accepted",
        "B) Fix now \u2014 a fix task is added to the plan",
        "Recommended: A) Accept \u2014 the caller already caps it",
        "Default if unanswered: the run waits for you",
        "Decision: B) Fix now \u2014 the owner wants it fixed (owner, 2026-10-28)",
        "Fix task: 31",
        "",
      ].join("\n"),
    );
    seedStatus(logs);
    const r = await run(["decisions", "answers", `--file=${file}`], root);
    expect(r.code).toBe(0);
    expect(r.json.status).toBe("DECIDED");
    expect(r.json.items).toHaveLength(1);
    expect(r.json.items[0]).toMatchObject({ q: 1, title: "Task 3 [src/a.ts:10]", fixTask: 31 });
    expect(String(r.json.items[0].answer)).toMatch(/^Fix now/);
  });
});

describe("a pause file and its decision-counts row", () => {
  /** A pause file with one hard blocker per title, numbered from `first`, and no rows. */
  function blockerPause(logs: string, question: string, from: string, first = 1) {
    const file = path.join(logs, "build-decision-1-1.md");
    const title =
      question === "UNPROVEN" ? "Task 3 — src/a.test.ts :: caps retry" : "Task 3 [src/a.ts:10]";
    fs.writeFileSync(
      file,
      [
        `Question: ${question}`,
        `From: ${from}`,
        ...(from === "verify"
          ? ["Verify attempt: 1"]
          : from === "holistic"
            ? ["Holistic attempt: 1"]
            : []),
        "",
        `**Q${first} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
        "A) Accept — the item is recorded as accepted",
        "B) Stop — the run stops and hands over; the next run resumes here",
        "Recommended: none — only the owner knows",
        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
        "",
      ].join("\n"),
    );
    seedStatus(logs);
    return file;
  }
  /** The agent's forgery: a `Status: DECIDED` header line and a `Decision:` line under `q`. */
  const forge = (file: string, q: number) =>
    fs.writeFileSync(
      file,
      fs
        .readFileSync(file, "utf-8")
        .replace(/^Question:/m, "Status: DECIDED\nQuestion:")
        .replace(
          new RegExp(`(\\*\\*Q${q} — [\\s\\S]*?)(Default if unanswered:)`),
          "$1Decision: Accept — fine\n$2",
        ),
    );
  const answers = (file: string) => statusRows(file).filter((x) => x.type === "decision-answer");

  it("a bare decisions counts writes a decision-counts row with no counts in it", async () => {
    const { root, logs } = checkout();
    const file = blockerPause(logs, "CHALLENGE", "challenge");
    const r = await run(["decisions", "counts", `--decision=${file}`], root);
    expect(r.code).toBe(0);
    const counts = statusRows(file).filter((x) => x.type === "decision-counts");
    expect(counts).toHaveLength(1);
    expect(counts[0]).not.toHaveProperty("loop");
    expect(counts[0]).not.toHaveProperty("gate");
    expect(counts[0]).not.toHaveProperty("sourceChanged");
  });

  it("decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran", async () => {
    const { root, logs } = checkout();
    const file = blockerPause(logs, "CHALLENGE", "challenge");
    const refused = await run(["decisions", "check", `--file=${file}`], root);
    expect(refused.code).toBe(EXIT_BAD_DECISION);
    expect(String(refused.json.problem)).toContain("decision-counts");
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
  });

  it.each([
    ["CHALLENGE", "challenge"],
    ["CHANGED_TESTS", "tests"],
    ["UNPROVEN", "summary"],
  ])(
    "a %s pause never takes the agent's own Status and Decision lines as answers",
    async (question, from) => {
      const { root, logs } = checkout();
      const file = blockerPause(logs, question, from);
      expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
      expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
      forge(file, 1);
      const read = await run(["decisions", "answers", `--file=${file}`], root);
      expect(read.json.status).toBe("OPEN");
      expect(read.json.items[0]).toMatchObject({ q: 1, answer: null, by: null });
      process.env.BKIT_RUNTIME = "LOCAL";
      const applied = await run(
        ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
        root,
      );
      expect(applied.code).toBe(EXIT_BAD_DECISION);
      expect(answers(file)).toEqual([]);
    },
  );

  /** Starts the folder's `status.jsonl` with run 1's start row as this engine writes it. */
  const markedRun = (logs: string) =>
    fs.writeFileSync(
      path.join(logs, "status.jsonl"),
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-19T00:00:00Z", decisionLayout: "rows" })}\n`,
    );

  it.each([
    ["CHALLENGE", "challenge"],
    ["CHANGED_TESTS", "tests"],
    ["UNPROVEN", "summary"],
  ])(
    "a %s pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker",
    async (question, from) => {
      const { root, logs } = checkout();
      markedRun(logs);
      const file = blockerPause(logs, question, from);
      const before = await run(["decisions", "check", `--file=${file}`], root);
      expect(before.code).toBe(EXIT_BAD_DECISION);
      expect(String(before.json.problem)).toContain("decision-counts");
      process.env.BKIT_RUNTIME = "LOCAL";
      const early = await run(
        ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
        root,
      );
      expect(early.code).toBe(EXIT_BAD_DECISION);
      expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
      expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
      const applied = await run(
        ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
        root,
      );
      expect(applied.code).toBe(EXIT_HARD_BLOCKERS);
      expect(answers(file)).toEqual([]);
    },
  );

  it("an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open", async () => {
    const { root, logs } = checkout();
    markedRun(logs);
    const file = blockerPause(logs, "VERIFY_GAPS", "verify");
    forge(file, 1);
    fs.writeFileSync(
      file,
      fs
        .readFileSync(file, "utf-8")
        .replace("From: verify\n", "From: verify\nSource changed: false\n"),
    );
    const skipped = await run(["decisions", "skip", `--file=${file}`], root);
    expect(skipped.json.route).not.toBe("continue");
    expect(skipped.json.problem).toBe("Q1 is undecided, not Accept");
    const read = await run(["decisions", "answers", `--file=${file}`], root);
    expect(read.json.status).toBe("OPEN");
    expect(read.json.items[0]).toMatchObject({ q: 1, answer: null, by: null });
  });

  it("an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread", async () => {
    const { root, logs } = checkout();
    markedRun(logs);
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 2, false);
    const owner = await run(
      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q2=B"],
      root,
    );
    expect(owner.code).toBe(EXIT_BAD_DECISION);
    forge(file, 3);
    const read = await run(["decisions", "answers", `--file=${file}`], root);
    expect(read.json.status).toBe("OPEN");
    expect(read.json.items.find((i: { q: number }) => i.q === 3)).toMatchObject({
      answer: null,
      by: null,
    });
    // Until a decision-counts row names the file, no row settles it either.
    expect(read.json.items.find((i: { q: number }) => i.q === 2)).toMatchObject({
      answer: null,
      by: null,
    });
  });

  /** Rewrites the checked file's hard blocker to recommend a word that is no option, applies headless, and returns the answer rows. */
  async function applyRefusedRecommendation(root: string, file: string) {
    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
    fs.writeFileSync(
      file,
      fs
        .readFileSync(file, "utf-8")
        .replace("Recommended: none — ", "Recommended: Ask the owner — "),
    );
    const checked = await run(["decisions", "check", `--file=${file}`], root);
    expect(checked.code).toBe(EXIT_BAD_DECISION);
    expect(String(checked.json.problem)).toContain('"Ask the owner"');
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(EXIT_BAD_DECISION);
    expect(r.json.problem).toBe(checked.json.problem);
    return answers(file);
  }

  it("worker apply writes no row for a recommendation decisions check refuses, with no loop", async () => {
    const { root, logs } = checkout();
    const file = blockerPause(logs, "VERIFY_GAPS", "verify", 1);
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
    expect(await applyRefusedRecommendation(root, file)).toEqual([]);
  });

  it("worker apply writes no row for a recommendation decisions check refuses, on a loop pause", async () => {
    const { root, logs } = checkout();
    const file = blockerPause(logs, "VERIFY_GAPS", "verify", 2);
    countsRow(logs, file, {
      title: "Verify",
      question: "decide the items below instead of another round?",
      options: ["Try again", "Decide"],
      recommended: "Decide",
      reason: "another round is unlikely to help",
    });
    expect(await applyRefusedRecommendation(root, file)).toEqual([]);
  });

  it("worker apply writes no row when the loop question was built for a different question count", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2, false);
    countsRow(logs, file, {
      title: "Verify",
      question: "another fix round, or stop here?",
      options: ["Try again", "Stop"],
      recommended: "Stop",
      reason: "no question is left to decide",
    });
    const checked = await run(["decisions", "check", `--file=${file}`], root);
    expect(checked.code).toBe(EXIT_BAD_DECISION);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(EXIT_BAD_DECISION);
    expect(r.json.problem).toBe(checked.json.problem);
    expect(answers(file)).toEqual([]);
  });

  it("a No recommendation line inside an item whose Recommended line names an option is not a hard blocker", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
    fs.writeFileSync(
      file,
      fs
        .readFileSync(file, "utf-8")
        .replace(
          "Default if unanswered:",
          "No recommendation was needed upstream.\nDefault if unanswered:",
        ),
    );
    seedStatus(logs);
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
    expect(parseDecisionItems(fs.readFileSync(file, "utf-8"))[0]).toMatchObject({
      recommended: "Accept",
    });
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ applied: [1], hardBlockers: [] });
  });

  /** A reason file for --confirm / --reject in `root`. */
  const reasonFile = (root: string) => {
    const f = path.join(root, "reason.txt");
    fs.writeFileSync(f, "the owner's words\n");
    return f;
  };

  it.each([
    ["--by=owner --answer", (_root: string) => ["--by=owner", "--answer=Q1=B"]],
    ["--fix-task alone", (_root: string) => ["--fix-task=Q1=3"]],
    [
      "--by=owner --confirm",
      (root: string) => ["--by=owner", "--confirm", "--q=1", `--reason-file=${reasonFile(root)}`],
    ],
    [
      "--by=owner --reject",
      (root: string) => ["--by=owner", "--reject", "--q=1", `--reason-file=${reasonFile(root)}`],
    ],
  ])(
    "apply %s on a file decisions check refuses writes no row and exits 6",
    async (_form, flags) => {
      const { root, logs } = checkout();
      markedRun(logs);
      const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
      const r = await run(["decisions", "apply", ...flags(root), `--file=${file}`], root);
      expect(r.code).toBe(EXIT_BAD_DECISION);
      expect(String(r.json.problem)).toContain("decision-counts");
      expect(answers(file)).toEqual([]);
    },
  );

  /** A loop question as `decisions counts` builds it for a file with items (`Decide`) or none (`Stop`). */
  const loopFor = (withItems: boolean) => ({
    title: "Verify",
    question: "another fix round?",
    options: ["Try again", withItems ? "Decide" : "Stop"],
    recommended: "Try again",
    reason: "the last round made progress",
  });
  /** A counted verify pause with one item numbered Q2, whose loop question was built for none. */
  const outgrownPause = (logs: string) => {
    markedRun(logs);
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2, false);
    countsRow(logs, file, loopFor(false));
    return file;
  };

  it.each([
    ["--by=owner --answer", (_root: string) => ["--by=owner", "--answer=Q2=A"]],
    ["--fix-task alone", (_root: string) => ["--fix-task=Q2=3"]],
    [
      "--by=owner --confirm",
      (root: string) => ["--by=owner", "--confirm", "--q=2", `--reason-file=${reasonFile(root)}`],
    ],
    [
      "--by=owner --reject",
      (root: string) => ["--by=owner", "--reject", "--q=2", `--reason-file=${reasonFile(root)}`],
    ],
  ])(
    "apply %s on a counted file whose loop question was built for a different question count writes no row and exits 6",
    async (_form, flags) => {
      const { root, logs } = checkout();
      const file = outgrownPause(logs);
      const checked = await run(["decisions", "check", `--file=${file}`], root);
      expect(checked.code).toBe(EXIT_BAD_DECISION);
      const r = await run(["decisions", "apply", ...flags(root), `--file=${file}`], root);
      expect(r.code).toBe(EXIT_BAD_DECISION);
      expect(r.json.problem).toBe(checked.json.problem);
      expect(answers(file)).toEqual([]);
      const read = await run(["decisions", "answers", `--file=${file}`], root);
      expect(read.json.items.find((i: { q: number }) => i.q === 2)).toMatchObject({
        answer: null,
        by: null,
      });
    },
  );

  it("apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6", async () => {
    const { root, logs } = checkout();
    markedRun(logs);
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2, false);
    countsRow(logs, file, loopFor(true));
    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
    fs.writeFileSync(
      file,
      fs
        .readFileSync(file, "utf-8")
        .replace("Default if unanswered:", "Decision: A\nDefault if unanswered:"),
    );
    const r = await run(
      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q2=B"],
      root,
    );
    expect(r.code).toBe(EXIT_BAD_DECISION);
    expect(String(r.json.problem)).toContain('"Decision:"');
    expect(answers(file)).toEqual([]);
  });

  it("apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED", async () => {
    const { root, logs } = checkout();
    markedRun(logs);
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2, false);
    countsRow(logs, file, loopFor(true));
    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
    const r = await run(
      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=B", "--answer=Q2=A"],
      root,
    );
    expect(r.code).toBe(0);
    expect(r.json.status).toBe("DECIDED");
    expect(answers(file).map((a) => a.q)).toEqual([1, 2]);
  });

  it("an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED", async () => {
    const { root, logs } = checkout();
    markedRun(logs);
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 2, false);
    countsRow(logs, file, loopFor(true));
    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
    const owner = await run(
      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=B", "--answer=Q2=A"],
      root,
    );
    expect(owner.code).toBe(0);
    fs.appendFileSync(
      file,
      "\nOwner (2026-11-20):\n> Decision: A\n> **Q3 — x:**\n> - **Q4 — x:**\n",
    );
    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
    const read = await run(["decisions", "answers", `--file=${file}`], root);
    expect(read.json.status).toBe("DECIDED");
  });

  it("a decision-counts row written after a refused owner answer finds no answer", async () => {
    const { root, logs } = checkout();
    markedRun(logs);
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 1, false);
    const owner = await run(
      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=B"],
      root,
    );
    expect(owner.code).toBe(EXIT_BAD_DECISION);
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
    const read = await run(["decisions", "answers", `--file=${file}`], root);
    expect(read.json.status).toBe("OPEN");
    expect(read.json.items.find((i: { q: number }) => i.q === 1)).toMatchObject({
      answer: null,
      by: null,
    });
  });

  it("an answer row written before the file's first decision-counts row is never an answer", async () => {
    const { root, logs } = checkout();
    markedRun(logs);
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
    fs.appendFileSync(
      path.join(logs, "status.jsonl"),
      `${JSON.stringify({
        type: "decision-answer",
        workflow: "build",
        at: "2026-11-19T00:01:00Z",
        file: path.relative(root, file),
        q: 1,
        answer: "Fix now — the owner's choice (owner, 2026-11-19)",
        by: "owner",
      })}\n`,
    );
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
    const read = await run(["decisions", "answers", `--file=${file}`], root);
    expect(read.json.status).toBe("OPEN");
    expect(read.json.items[0]).toMatchObject({ q: 1, answer: null, by: null });
    // An answer written once the counts row exists still counts.
    const owner = await run(
      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=A"],
      root,
    );
    expect(owner.code).toBe(0);
    expect(owner.json.status).toBe("DECIDED");
  });

  it("decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question", async () => {
    const { root, logs } = checkout();
    markedRun(logs);
    const file = blockerPause(logs, "VERIFY_GAPS", "verify", 2);
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
    const checked = await run(["decisions", "check", `--file=${file}`], root);
    expect(checked.code).toBe(EXIT_BAD_DECISION);
    expect(String(checked.json.problem)).toContain("Q2");
    expect(String(checked.json.problem)).toContain("loop");
  });

  it.each([
    ["CHALLENGE", "challenge"],
    ["CHANGED_TESTS", "tests"],
    ["UNPROVEN", "summary"],
  ])("a %s pause numbered from Q1 passes decisions check with a bare row", async (q, from) => {
    const { root, logs } = checkout();
    markedRun(logs);
    const file = blockerPause(logs, q, from, 1);
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
  });
});

/** The `decision-answer` rows of a status file, in order. */
function answerRows(status: string) {
  return fs
    .readFileSync(status, "utf-8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l) as Record<string, unknown>)
    .filter((r) => r.type === "decision-answer");
}

const RECORD_FLAGS = [
  "--workflow=design",
  "--point=design.grill",
  "--question=Which format?",
  "--chose=A) CSV",
  "--reason=the owner's tools read CSV",
];
const NOT_A_CLI_REFUSAL = /unknown (flag|verb|command)|no such verb/i;

describe("bkit decisions record", () => {
  it("writes one auto-decision row with why and runtime from the runtime classification", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(["decisions", "record", `--file=${status}`, ...RECORD_FLAGS], root);
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(status);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      workflow: "design",
      point: "design.grill",
      question: "Which format?",
      chose: "A) CSV",
      reason: "the owner's tools read CSV",
      why: "ask:false",
      runtime: "LOCAL",
    });
  });

  it("sets why to headless under GITHUB_ACTION", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    const r = await run(["decisions", "record", `--file=${status}`, ...RECORD_FLAGS], root);
    expect(r.code, r.err).toBe(0);
    expect(answerRows(status)[0]).toMatchObject({ why: "headless", runtime: "GITHUB_ACTION" });
  });

  it("refuses a point of another workflow or an unknown point", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const before = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";
    const other = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        ...RECORD_FLAGS.filter((f) => !/^--(workflow|point)=/.test(f)),
        "--workflow=debug",
        "--point=build.verify",
      ],
      root,
    );
    expect(other.code).toBe(2);
    const otherText = `${JSON.stringify(other.json)}${other.err}`;
    expect(otherText).toContain("build.verify");
    expect(otherText).not.toMatch(NOT_A_CLI_REFUSAL);
    const unknown = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        ...RECORD_FLAGS.filter((f) => !/^--point=/.test(f)),
        "--point=design.nonsense",
      ],
      root,
    );
    expect(unknown.code).toBe(2);
    expect(`${JSON.stringify(unknown.json)}${unknown.err}`).toContain("unknown point");
    expect(fs.readFileSync(status, "utf-8")).toBe(before);
  });

  it("refuses an empty or multi-line field and writes nothing", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const before = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";
    const multi = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        ...RECORD_FLAGS.filter((f) => !f.startsWith("--reason=")),
        "--reason=first line\nsecond line",
      ],
      root,
    );
    expect(multi.code).toBe(2);
    expect(`${JSON.stringify(multi.json)}${multi.err}`).toContain("line break");
    const empty = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        ...RECORD_FLAGS.filter((f) => !f.startsWith("--chose=")),
        "--chose=",
      ],
      root,
    );
    expect(empty.code).toBe(2);
    expect(`${JSON.stringify(empty.json)}${empty.err}`).toContain("--chose");
    expect(fs.readFileSync(status, "utf-8")).toBe(before);
  });

  it("exits 3 and writes nothing when the status file is missing", async () => {
    const { root, logs } = checkout();
    const status = path.join(logs, "status.jsonl");
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(["decisions", "record", `--file=${status}`, ...RECORD_FLAGS], root);
    expect(r.code).toBe(3);
    expect(fs.existsSync(status)).toBe(false);
  });

  it("refuses an absolute or out-of-repo --artifact and writes nothing", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const before = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";
    for (const artifact of ["/tmp/x.md", "../outside.md"]) {
      const r = await run(
        ["decisions", "record", `--file=${status}`, ...RECORD_FLAGS, `--artifact=${artifact}`],
        root,
      );
      expect(r.code).toBe(2);
      const text = `${JSON.stringify(r.json)}${r.err}`;
      expect(text).toContain("--artifact");
      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
      expect(fs.readFileSync(status, "utf-8")).toBe(before);
    }
  });

  it("writes a settled row with its evidence for plan.questions and design.questions", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    fs.mkdirSync(path.join(root, "src"), { recursive: true });
    fs.writeFileSync(path.join(root, "src/a.ts"), "line 1\nline 2\nline 3\n");
    fs.mkdirSync(path.join(root, "docs"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "docs/decisions.jsonl"),
      `${JSON.stringify({ schema: 2, kind: "decision", key: "use-csv", status: "ACTIVE", summary: "Use CSV" })}\n`,
    );
    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
    fs.writeFileSync(
      path.join(root, ".agents/rules.md"),
      "<!-- bkit:end -->\n\n## Project Goals\n\n- **Fewer tokens:** Keep prompts short.\n",
    );
    process.env.BKIT_RUNTIME = "LOCAL";

    const cases = [
      { workflow: "plan", point: "plan.questions", evidence: "src/a.ts:2" },
      { workflow: "plan", point: "plan.questions", evidence: "use-csv" },
      { workflow: "plan", point: "plan.questions", evidence: "https://example.com/docs" },
      { workflow: "plan", point: "plan.questions", evidence: "ladder:maintainability" },
      { workflow: "design", point: "design.questions", evidence: "goal:Fewer tokens" },
    ];
    for (const c of cases) {
      const r = await run(
        [
          "decisions",
          "record",
          `--file=${status}`,
          `--workflow=${c.workflow}`,
          `--point=${c.point}`,
          "--question=Which format?",
          "--chose=A) CSV",
          "--reason=matches existing tools",
          `--evidence=${c.evidence}`,
        ],
        root,
      );
      expect(r.code, r.err).toBe(0);
    }

    const rows = answerRows(status);
    expect(rows).toHaveLength(cases.length);
    cases.forEach((c, i) => {
      expect(rows[i]).toMatchObject({
        workflow: c.workflow,
        point: c.point,
        question: "Which format?",
        chose: "A) CSV",
        reason: "matches existing tools",
        why: "settled",
        assumed: false,
        evidence: c.evidence,
        runtime: "LOCAL",
      });
    });

    const counters = await run(["counters", "max", "--point=plan.questions"], root);
    expect(counters.code).toBe(2);
    expect(`${JSON.stringify(counters.json)}${counters.err}`).toContain("unknown point");
  });

  it("refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    fs.mkdirSync(path.join(root, "src"), { recursive: true });
    fs.writeFileSync(path.join(root, "src/a.ts"), "line 1\nline 2\n");
    fs.mkdirSync(path.join(root, "docs"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "docs/decisions.jsonl"),
      `${JSON.stringify({ schema: 2, kind: "decision", key: "use-csv", status: "ACTIVE", summary: "Use CSV" })}\n`,
    );
    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
    fs.writeFileSync(
      path.join(root, ".agents/rules.md"),
      "<!-- bkit:end -->\n\n## Project Goals\n\n- **Fewer tokens:** Keep prompts short.\n",
    );
    const before = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";

    const settleBase = [
      "decisions",
      "record",
      `--file=${status}`,
      "--workflow=plan",
      "--point=plan.questions",
      "--question=Which format?",
      "--chose=A) CSV",
      "--reason=matches existing tools",
    ];
    const invalidCalls: string[][] = [
      settleBase,
      [...settleBase, "--evidence="],
      [...settleBase, "--evidence=line1\nline2"],
      [...settleBase, "--evidence=src/missing.ts:1"],
      [...settleBase, "--evidence=src/a.ts:99"],
      [...settleBase, "--evidence=../outside.ts:1"],
      [...settleBase, "--evidence=no-such-decision-key"],
      [...settleBase, "--evidence=ftp://example.com/docs"],
      [...settleBase, "--evidence=ladder:unknown"],
      [...settleBase, "--evidence=goal:No such goal"],
      ["decisions", "record", `--file=${status}`, ...RECORD_FLAGS, "--evidence=src/a.ts:1"],
    ];

    for (const argv of invalidCalls) {
      const r = await run(argv, root);
      expect(r.code, `expected exit 2 for ${argv.join(" ")}`).toBe(2);
      const text = `${JSON.stringify(r.json)}${r.err}`;
      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
      expect(text).not.toContain("unknown point");
      expect(text).toMatch(/evidence/i);
      expect(fs.readFileSync(status, "utf-8")).toBe(before);
    }
  });

  it("accepts goal: evidence only for a goal under Project Goals", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
    fs.writeFileSync(
      path.join(root, ".agents/rules.md"),
      [
        "## Project Goals",
        "",
        "- **Above end:** must be ignored above bkit:end.",
        "",
        "<!-- bkit:end -->",
        "",
        "## Project Rules",
        "",
        "- **Not a goal:** lives under Project Rules.",
        "",
        "## Project Goals",
        "",
        "<!-- - **Commented goal:** inside an HTML comment. -->",
        "- **Fewer tokens:** Keep prompts short.",
        "",
      ].join("\n"),
    );
    const before = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";

    const base = [
      "decisions",
      "record",
      `--file=${status}`,
      "--workflow=design",
      "--point=design.questions",
      "--question=Which format?",
      "--chose=A) CSV",
      "--reason=shorter prompts",
    ];
    for (const bad of [
      "goal:Above end",
      "goal:Not a goal",
      "goal:Commented goal",
      "goal:Missing",
    ]) {
      const r = await run([...base, `--evidence=${bad}`], root);
      expect(r.code, `expected exit 2 for ${bad}`).toBe(2);
      const text = `${JSON.stringify(r.json)}${r.err}`;
      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
      expect(text).not.toContain("unknown point");
      expect(fs.readFileSync(status, "utf-8")).toBe(before);
    }

    const ok = await run([...base, "--evidence=goal:Fewer tokens"], root);
    expect(ok.code, ok.err).toBe(0);
    expect(answerRows(status)).toEqual([
      expect.objectContaining({
        workflow: "design",
        point: "design.questions",
        why: "settled",
        assumed: false,
        evidence: "goal:Fewer tokens",
      }),
    ]);
  });

  it("records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    fs.mkdirSync(path.join(root, "src"), { recursive: true });
    fs.writeFileSync(path.join(root, "src/a.ts"), "line 1\nline 2\nline 3\n");
    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
    fs.writeFileSync(
      path.join(root, ".agents/rules.md"),
      "<!-- bkit:end -->\n\n## Project Goals\n\n- **Fewer tokens:** Keep prompts short.\n",
    );
    const settled = path.join(logs, "plan-settled-1.md");
    fs.writeFileSync(
      settled,
      [
        "## Settled questions",
        "",
        '- Should `bkit` expand `$HOME` or "$(whoami)" in `config`?',
        '  - Settled: Keep `"$HOME"` and `$(whoami)` literal',
        "  - Step: 3",
        '  - Reason: Existing parser treats `$HOME` and "$(whoami)" as literal strings',
        "  - Evidence: src/a.ts:2",
        "",
        "- Which goal breaks the tie for `prompt` wording?",
        '  - Settled: Keep `"short"` copy',
        "  - Step: 4",
        "  - Goal: Fewer tokens",
        "  - Reason: Shorter copy uses fewer tokens (`$TOKEN` stays literal)",
        "  - Evidence: goal:Fewer tokens",
        "",
      ].join("\n"),
    );
    process.env.BKIT_RUNTIME = "LOCAL";

    const r = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        "--workflow=plan",
        "--point=plan.questions",
        `--from-settled=${settled}`,
      ],
      root,
    );
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({ recorded: 2 });

    const rows = answerRows(status);
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({
      workflow: "plan",
      point: "plan.questions",
      question: 'Should `bkit` expand `$HOME` or "$(whoami)" in `config`?',
      chose: 'Keep `"$HOME"` and `$(whoami)` literal',
      step: 3,
      reason: 'Existing parser treats `$HOME` and "$(whoami)" as literal strings',
      evidence: "src/a.ts:2",
      why: "settled",
      assumed: false,
      runtime: "LOCAL",
    });
    expect(String(rows[0]!.artifact)).toContain("plan-settled-1.md");
    expect(rows[1]).toMatchObject({
      workflow: "plan",
      point: "plan.questions",
      question: "Which goal breaks the tie for `prompt` wording?",
      chose: 'Keep `"short"` copy',
      step: 4,
      goal: "Fewer tokens",
      reason: "Shorter copy uses fewer tokens (`$TOKEN` stays literal)",
      evidence: "goal:Fewer tokens",
      why: "settled",
      assumed: false,
      runtime: "LOCAL",
    });
    expect(String(rows[1]!.artifact)).toContain("plan-settled-1.md");

    // Refuses invalid evidence inside the settled file and writes nothing.
    const before = fs.readFileSync(status, "utf-8");
    const badSettled = path.join(logs, "plan-settled-bad.md");
    fs.writeFileSync(
      badSettled,
      [
        "## Settled questions",
        "",
        "- Which file holds the schema?",
        "  - Settled: Use the existing file",
        "  - Step: 3",
        "  - Reason: Already on disk",
        "  - Evidence: src/missing.ts:1",
        "",
      ].join("\n"),
    );
    const bad = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        "--workflow=plan",
        "--point=plan.questions",
        `--from-settled=${badSettled}`,
      ],
      root,
    );
    expect(bad.code).toBe(2);
    expect(fs.readFileSync(status, "utf-8")).toBe(before);

    // Refuses --from-settled with a non-settle point or conflicting direct flags.
    const wrongPoint = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        "--workflow=design",
        "--point=design.grill",
        `--from-settled=${settled}`,
      ],
      root,
    );
    expect(wrongPoint.code).toBe(2);
    const withDirect = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        "--workflow=plan",
        "--point=plan.questions",
        `--from-settled=${settled}`,
        "--question=Duplicate?",
      ],
      root,
    );
    expect(withDirect.code).toBe(2);
    expect(fs.readFileSync(status, "utf-8")).toBe(before);
  });

  it("refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const before = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";

    const base = [
      "decisions",
      "record",
      `--file=${status}`,
      "--workflow=plan",
      "--point=plan.questions",
      "--question=Which API docs?",
      "--chose=A) Official docs",
      "--reason=matches runtime docs",
    ];

    const badUrls: Array<{ url: string; secrets: string[] }> = [
      { url: "https://user:secret@example.com/docs", secrets: ["secret", "user:secret"] },
      { url: "https://:token@github.com/org/repo", secrets: ["token", ":token"] },
      { url: "https://user-only@example.com/docs", secrets: ["user-only"] },
      { url: "https://example.com/docs extra text", secrets: [] },
      { url: "https://example.com/docs\tmore", secrets: [] },
      { url: "https://example.com/docs\u0007bell", secrets: [] },
      { url: "https://user:topsecret@:badport/docs", secrets: ["topsecret", "user:topsecret"] },
    ];

    for (const { url, secrets } of badUrls) {
      const r = await run([...base, `--evidence=${url}`], root);
      expect(r.code, `expected exit 2 for ${JSON.stringify(url)}`).toBe(2);
      const text = `${JSON.stringify(r.json)}${r.err}`;
      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
      expect(text).toMatch(/evidence/i);
      for (const secret of secrets) {
        expect(text, `error leaked secret "${secret}" for ${url}`).not.toContain(secret);
      }
      expect(fs.readFileSync(status, "utf-8")).toBe(before);
    }

    const clean = await run([...base, "--evidence=https://example.com/docs/guide?v=1#top"], root);
    expect(clean.code, clean.err).toBe(0);
    expect(answerRows(status)).toEqual([
      expect.objectContaining({
        workflow: "plan",
        point: "plan.questions",
        evidence: "https://example.com/docs/guide?v=1#top",
      }),
    ]);
  });

  it("refuses settled-questions files with subheadings or an empty section instead of silently exiting 0", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    fs.mkdirSync(path.join(root, "src"), { recursive: true });
    fs.writeFileSync(path.join(root, "src/a.ts"), "line 1\nline 2\nline 3\n");
    const before = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";

    const runSettled = (name: string, content: string) => {
      const file = path.join(logs, name);
      fs.writeFileSync(file, content);
      return run(
        [
          "decisions",
          "record",
          `--file=${status}`,
          "--workflow=plan",
          "--point=plan.questions",
          `--from-settled=${file}`,
        ],
        root,
      );
    };

    const leadingSubheading = await runSettled(
      "plan-settled-leading-sub.md",
      [
        "## Settled questions",
        "",
        "### Group A",
        "",
        "- Which format?",
        "  - Settled: CSV",
        "  - Step: 3",
        "  - Reason: Matches existing tools",
        "  - Evidence: src/a.ts:2",
        "",
      ].join("\n"),
    );
    expect(leadingSubheading.code).toBe(2);
    expect(fs.readFileSync(status, "utf-8")).toBe(before);

    const trailingSubheading = await runSettled(
      "plan-settled-trailing-sub.md",
      [
        "## Settled questions",
        "",
        "- First question?",
        "  - Settled: First answer",
        "  - Step: 3",
        "  - Reason: Matches source",
        "  - Evidence: src/a.ts:1",
        "",
        "### More questions",
        "",
        "- Second question?",
        "  - Settled: Second answer",
        "  - Step: 3",
        "  - Reason: Matches source",
        "  - Evidence: src/a.ts:2",
        "",
      ].join("\n"),
    );
    expect(trailingSubheading.code).toBe(2);
    expect(fs.readFileSync(status, "utf-8")).toBe(before);

    const emptySection = await runSettled(
      "plan-settled-empty.md",
      ["## Settled questions", "", "## Notes", "", "Nothing settled.", ""].join("\n"),
    );
    expect(emptySection.code).toBe(2);
    expect(fs.readFileSync(status, "utf-8")).toBe(before);

    const noneSentinel = await runSettled(
      "plan-settled-none.md",
      ["## Settled questions", "", "None.", ""].join("\n"),
    );
    expect(noneSentinel.code, noneSentinel.err).toBe(0);
    expect(noneSentinel.json).toMatchObject({ recorded: 0 });
    expect(fs.readFileSync(status, "utf-8")).toBe(before);

    const level2Stops = await runSettled(
      "plan-settled-h2-stop.md",
      [
        "## Settled questions",
        "",
        "- Which format?",
        "  - Settled: CSV",
        "  - Step: 3",
        "  - Reason: Matches existing tools",
        "  - Evidence: src/a.ts:2",
        "",
        "## Notes",
        "",
        "Ignored trailing prose.",
        "",
      ].join("\n"),
    );
    expect(level2Stops.code, level2Stops.err).toBe(0);
    expect(level2Stops.json).toMatchObject({ recorded: 1 });
    expect(answerRows(status)).toHaveLength(1);
  });

  it("refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    fs.mkdirSync(path.join(root, "docs"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "docs/decisions.jsonl"),
      [
        {
          schema: 3,
          ts: 1700000000000,
          repo: "owner/repo",
          kind: "decision",
          key: "compacted-superseded",
          status: "SUPERSEDED",
          summary: "Old superseded decision",
        },
        {
          schema: 3,
          ts: 1700000001000,
          repo: "owner/repo",
          kind: "decision",
          key: "overturned-decision",
          status: "ACTIVE",
          summary: "Initially active decision",
        },
        {
          schema: 3,
          ts: 1700000002000,
          repo: "owner/repo",
          kind: "decision",
          key: "overturned-decision",
          status: "SUPERSEDED",
          summary: "Superseded by newer decision",
        },
        {
          schema: 3,
          ts: 1700000003000,
          repo: "owner/repo",
          kind: "decision",
          key: "live-active",
          status: "ACTIVE",
          summary: "Active decision",
        },
        {
          schema: 3,
          ts: 1700000004000,
          repo: "owner/repo",
          kind: "decision",
          key: "implicit-active",
          summary: "Decision with omitted status defaults to ACTIVE",
        },
      ]
        .map((row) => JSON.stringify(row))
        .join("\n") + "\n",
    );
    const before = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";

    const base = [
      "decisions",
      "record",
      `--file=${status}`,
      "--workflow=plan",
      "--point=plan.questions",
      "--question=Which ledger format?",
      "--chose=A) JSONL",
      "--reason=matches prior ADR",
    ];

    for (const stale of ["compacted-superseded", "overturned-decision"]) {
      const r = await run([...base, `--evidence=${stale}`], root);
      expect(r.code, `expected exit 2 for SUPERSEDED key ${stale}`).toBe(2);
      const text = `${JSON.stringify(r.json)}${r.err}`;
      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
      expect(text).toMatch(/evidence/i);
      expect(fs.readFileSync(status, "utf-8")).toBe(before);
    }

    for (const active of ["live-active", "implicit-active"]) {
      const r = await run([...base, `--evidence=${active}`], root);
      expect(r.code, `expected exit 0 for ACTIVE key ${active}: ${r.err}`).toBe(0);
    }
    expect(answerRows(status).map((row) => row.evidence)).toEqual([
      "live-active",
      "implicit-active",
    ]);
  });

  it("redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const before = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";

    const base = [
      "decisions",
      "record",
      `--file=${status}`,
      "--workflow=plan",
      "--point=plan.questions",
      "--question=Which API docs?",
      "--chose=A) Official docs",
      "--reason=matches runtime docs",
    ];

    const cases: Array<{ url: string; secrets: string[] }> = [
      { url: "https:///user:secret@example.com/docs", secrets: ["secret", "user:secret"] },
      { url: "https:///user:secret@example.com/docs extra", secrets: ["secret", "user:secret"] },
      {
        url: "https:////user:topsecret@example.com/docs",
        secrets: ["topsecret", "user:topsecret"],
      },
      { url: "https:///@example.com", secrets: [] },
      { url: "https://@example.com/docs", secrets: [] },
    ];

    for (const { url, secrets } of cases) {
      const r = await run([...base, `--evidence=${url}`], root);
      expect(r.code, `expected exit 2 for ${JSON.stringify(url)}`).toBe(2);
      const text = `${JSON.stringify(r.json)}${r.err}`;
      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
      expect(text).toMatch(/evidence/i);
      for (const secret of secrets) {
        expect(text, `error leaked secret "${secret}" for ${url}`).not.toContain(secret);
      }
      expect(fs.readFileSync(status, "utf-8")).toBe(before);
    }
  });

  it("refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const before = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";

    const base = [
      "decisions",
      "record",
      `--file=${status}`,
      "--workflow=plan",
      "--point=plan.questions",
    ];

    const emptyVal = await run([...base, "--from-settled="], root);
    expect(emptyVal.code).toBe(2);
    const emptyText = `${JSON.stringify(emptyVal.json)}${emptyVal.err}`;
    expect(emptyText).not.toContain("EISDIR");
    expect(emptyText).not.toMatch(NOT_A_CLI_REFUSAL);
    expect(fs.readFileSync(status, "utf-8")).toBe(before);

    const dirVal = await run([...base, `--from-settled=${logs}`], root);
    expect(dirVal.code).toBe(2);
    const dirText = `${JSON.stringify(dirVal.json)}${dirVal.err}`;
    expect(dirText).not.toContain("EISDIR");
    expect(dirText).not.toMatch(NOT_A_CLI_REFUSAL);
    expect(fs.readFileSync(status, "utf-8")).toBe(before);

    // Missing file under a symlinked checkout reports missing --from-settled rather than --artifact.
    const linkParent = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-link-"));
    dirs.push(linkParent);
    const linkRoot = path.join(linkParent, "checkout-link");
    fs.symlinkSync(root, linkRoot, "dir");
    const missingRel = "docs/plans/202610/logs/7-x/missing-settled.md";
    const missingUnderLink = await run(
      [
        "decisions",
        "record",
        `--file=${path.join(linkRoot, "docs/plans/202610/logs/7-x/status.jsonl")}`,
        "--workflow=plan",
        "--point=plan.questions",
        `--from-settled=${missingRel}`,
      ],
      linkRoot,
    );
    expect(missingUnderLink.code).toBe(2);
    const missingText = `${JSON.stringify(missingUnderLink.json)}${missingUnderLink.err}`;
    expect(missingText).not.toContain("--artifact");
    expect(missingText).not.toContain("EISDIR");
    expect(fs.readFileSync(status, "utf-8")).toBe(before);
  });

  it("refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const before = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";

    const base = [
      "decisions",
      "record",
      `--file=${status}`,
      "--workflow=plan",
      "--point=plan.questions",
      "--question=Which API docs?",
      "--chose=A) Official docs",
      "--reason=matches runtime docs",
    ];

    const credUrls: Array<{ url: string; secrets: string[] }> = [
      {
        url: "https://example.com/docs?token=tok_secret_123",
        secrets: ["tok_secret_123"],
      },
      {
        url: "https://example.com/docs?api_key=key_secret_456",
        secrets: ["key_secret_456"],
      },
      {
        url: "https://example.com/docs?access_token=acc_secret_789",
        secrets: ["acc_secret_789"],
      },
      {
        url: "https://example.com/bucket/obj?X-Amz-Signature=sig_secret_111&X-Amz-Security-Token=sts_secret_222",
        secrets: ["sig_secret_111", "sts_secret_222"],
      },
      {
        url: "https://example.com/callback#access_token=frag_secret_333&token_type=bearer",
        secrets: ["frag_secret_333"],
      },
    ];

    for (const { url, secrets } of credUrls) {
      const r = await run([...base, `--evidence=${url}`], root);
      expect(r.code, `expected exit 2 for ${url}`).toBe(2);
      const text = `${JSON.stringify(r.json)}${r.err}`;
      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
      expect(text).toMatch(/evidence/i);
      for (const secret of secrets) {
        expect(text, `error leaked secret "${secret}" for ${url}`).not.toContain(secret);
      }
      expect(fs.readFileSync(status, "utf-8")).toBe(before);
    }

    const benign = await run([...base, "--evidence=https://example.com/docs/guide?v=1#top"], root);
    expect(benign.code, benign.err).toBe(0);
    expect(answerRows(status)).toEqual([
      expect.objectContaining({
        workflow: "plan",
        point: "plan.questions",
        evidence: "https://example.com/docs/guide?v=1#top",
      }),
    ]);
  });
});

/** A grill file whose `### Assumed, not confirmed` section holds `lines`. */
function grillFile(logs: string, lines: string[], heading = "### Assumed, not confirmed") {
  const file = path.join(logs, "design-grill-1.md");
  fs.writeFileSync(
    file,
    ["# Grill", "", "### Confirmed", "- Q1 Scope: yes", "", heading, ...lines, ""].join("\n"),
  );
  return file;
}

const GRILL_BASE = ["--workflow=design", "--point=design.grill"];

describe("bkit decisions record --from-grill", () => {
  it("writes one row per assumed grill answer, each needing confirmation", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const grill = grillFile(logs, ["- Q2 Retention: 30 days", "- Q3 Format: CSV"]);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
      root,
    );
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(status);
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({ point: "design.grill", chose: "30 days", assumed: true });
    expect(rows[1]).toMatchObject({ chose: "CSV", assumed: true });
    expect(String(rows[0]!.artifact)).toContain("design-grill-1.md");
  });

  it("record writes by worker on every row", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const grill = grillFile(logs, ["- Q2 Retention: 30 days", "- Q3 Format: CSV"]);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
      root,
    );
    expect(r.code, r.err).toBe(0);
    expect(answerRows(status).map((x) => x.by)).toEqual(["worker", "worker"]);
  });

  it("writes nothing and exits 0 for None.", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const grill = grillFile(logs, ["None."]);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
      root,
    );
    expect(r.code, r.err).toBe(0);
    expect(answerRows(status)).toEqual([]);
  });

  it("refuses a grill file with no Assumed, not confirmed heading", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const grill = grillFile(logs, ["- Q2 Retention: 30 days"], "### Something else");
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
      root,
    );
    expect(r.code).toBe(2);
    const text = `${JSON.stringify(r.json)}${r.err}`;
    expect(text).toContain("Assumed, not confirmed");
    expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
    expect(answerRows(status)).toEqual([]);
  });

  it("refuses a malformed assumed line and writes no row at all", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const grill = grillFile(logs, ["- Q2 Retention: 30 days", "- Q3 no colon here"]);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
      root,
    );
    expect(r.code).toBe(2);
    const text = `${JSON.stringify(r.json)}${r.err}`;
    expect(text).toContain("- Q3 no colon here");
    expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
    expect(answerRows(status)).toEqual([]);
  });

  it("refuses a point other than design.grill, or --question/--chose/--reason beside it", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const grill = grillFile(logs, ["- Q2 Retention: 30 days"]);
    process.env.BKIT_RUNTIME = "LOCAL";
    const wrongPoint = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        "--workflow=build",
        "--point=build.verify",
        `--from-grill=${grill}`,
      ],
      root,
    );
    expect(wrongPoint.code).toBe(2);
    expect(`${JSON.stringify(wrongPoint.json)}${wrongPoint.err}`).toContain("design.grill");
    for (const flag of ["--question=Q", "--chose=A", "--reason=because"]) {
      const r = await run(
        ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`, flag],
        root,
      );
      expect(r.code).toBe(2);
      const text = `${JSON.stringify(r.json)}${r.err}`;
      expect(text).toContain(flag.split("=")[0]!);
      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
    }
    expect(answerRows(status)).toEqual([]);
  });

  it("--from-grill refuses an assumed answer that only repeats the default's option letter", async () => {
    for (const answer of ["the design assumes A", "A", "the design assumes the issue as written"]) {
      const { root, logs } = checkout();
      const status = seedStatus(logs);
      const line = `- Q2 Storage: ${answer}`;
      const grill = grillFile(logs, ["- Q3 Format: CSV", line]);
      process.env.BKIT_RUNTIME = "LOCAL";
      const r = await run(
        ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
        root,
      );
      expect(r.code, answer).toBe(2);
      const text = `${JSON.stringify(r.json)}${r.err}`;
      expect(text).toContain(line);
      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
      expect(answerRows(status)).toEqual([]);
    }
  });

  it("splits each assumed line at the first colon, so the answer keeps its own", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const grill = grillFile(logs, ["- Q3 Format: CSV: one file per day"]);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
      root,
    );
    expect(r.code, r.err).toBe(0);
    expect(answerRows(status)[0]).toMatchObject({ chose: "CSV: one file per day" });
  });
});

describe("bkit decisions apply --by=worker", () => {
  it("writes one auto-decision row per item it settles", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, ITEMS);
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(path.join(logs, "status.jsonl"));
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({ q: 1, point: "build.verify", assumed: true });
    expect(String(rows[0]!.answer)).toMatch(/^Accept/);
    expect(rows[1]).toMatchObject({ q: 2, point: "build.verify" });
    expect(String(rows[1]!.answer)).toMatch(/^Fix now/);
  });

  it("writes the loop answer alone on Try again", async () => {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, ["Gap 1"], 2, false);
    countsRow(logs, out, {
      title: "Verify",
      question: "another fix round?",
      options: ["Try again", "Decide"],
      recommended: "Try again",
      reason: "the last round made progress",
    });
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(path.join(logs, "status.jsonl"));
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ q: 1, point: "build.verify" });
    expect(String(rows[0]!.answer)).toMatch(/^Try again/);
  });

  it("writes no row for a hard blocker", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, [ITEMS[0]!, BLOCKER]);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(EXIT_HARD_BLOCKERS);
    const rows = answerRows(path.join(logs, "status.jsonl"));
    expect(rows.map((x) => x.q)).toEqual([1]);
    expect(rows[0]).toMatchObject({ point: "build.verify" });
  });

  it("refuses a missing --point and writes nothing", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, ITEMS);
    const status = path.join(logs, "status.jsonl");
    const statusBefore = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(["decisions", "apply", "--by=worker", `--file=${out}`], root);
    expect(r.code).toBe(2);
    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("--point");
    expect(fs.readFileSync(status, "utf-8")).toBe(statusBefore);
  });

  it("refuses a point outside build", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, ITEMS);
    const status = path.join(logs, "status.jsonl");
    const statusBefore = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=debug.fix"],
      root,
    );
    expect(r.code).toBe(2);
    const text = `${JSON.stringify(r.json)}${r.err}`;
    expect(text).toContain("build.");
    expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
    expect(fs.readFileSync(status, "utf-8")).toBe(statusBefore);
  });

  it("exits 3 and leaves the decision file unchanged without a status file", async () => {
    const { root, logs } = checkout();
    const { out } = await composeCounted(root, logs, ITEMS);
    fs.rmSync(path.join(logs, "status.jsonl"));
    const before = fs.readFileSync(out, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(3);
    expect(fs.readFileSync(out, "utf-8")).toBe(before);
    expect(fs.existsSync(path.join(logs, "status.jsonl"))).toBe(false);
  });
});

/**
 * A pause the way a new run writes it: no `Status` line and no `decision-counts` row yet, so
 * `decisions counts` registers it. Each entry of `recs` is one question's whole `Recommended:` line.
 */
function freshPause(logs: string, recs: string[], first = 1) {
  const file = path.join(logs, "build-decision-1-1.md");
  const lines = ["Question: CHALLENGE", "From: verify", "Group: 1", "Verify attempt: 1", ""];
  recs.forEach((rec, i) =>
    lines.push(
      `**Q${first + i} — Task ${i + 3} [src/a.ts:1${i}]:** MEDIUM: the retry has no cap. Accept it?`,
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      rec,
      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
      "",
    ),
  );
  lines.push('Reply with a letter per question, or "yes" to take every recommendation.', "");
  fs.writeFileSync(file, lines.join("\n"), "utf-8");
  seedStatus(logs);
  return file;
}
const register = (root: string, file: string) =>
  run(["decisions", "counts", `--decision=${file}`], root);
const countsRowsOf = (file: string) => statusRows(file).filter((r) => r.type === "decision-counts");
const STEP_3 = "Recommended: A) Accept — step 3: the caller already caps it";
const STEP_6 =
  "Recommended: B) Fix now — step 4 (goal: Fewer tokens): a fix removes a later reread";

describe("decision provenance on new pauses", () => {
  it("check refuses a new Recommended line without a step", async () => {
    const { root, logs } = checkout();
    const file = freshPause(logs, ["Recommended: A) Accept — the caller already caps it"]);
    const refused = await register(root, file);
    expect(refused.code).toBe(EXIT_BAD_DECISION);
    expect(`${JSON.stringify(refused.json)}${refused.err}`).toMatch(/Q1[\s\S]*step|step[\s\S]*Q1/);
    expect(countsRowsOf(file)).toEqual([]);

    // The same pause with a step on its Recommended line registers and passes the check.
    fs.writeFileSync(file, fs.readFileSync(file, "utf-8").replace(/^Recommended: .*$/m, STEP_3));
    expect((await register(root, file)).code).toBe(0);
    expect(countsRowsOf(file)).toHaveLength(1);
    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
  });

  it("strict new recommendation checks preserve both historical pause layouts", async () => {
    // A fresh file with no deciding step is refused ...
    const fresh = checkout();
    const stepless = freshPause(fresh.logs, [
      "Recommended: A) Accept — the caller already caps it",
    ]);
    expect((await register(fresh.root, stepless)).code).toBe(EXIT_BAD_DECISION);

    // ... while the header layout (a `Status` line, no counts row) keeps its answers ...
    const header = checkout();
    const { out: headerOut } = await compose(header.root, header.logs, ITEMS);
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    const headerApplied = await run(
      ["decisions", "apply", "--by=worker", `--file=${headerOut}`, "--point=build.verify"],
      header.root,
    );
    expect(headerApplied.code, headerApplied.err).toBe(0);
    expect(pauseItems(headerOut).map((i) => i.decision)).toEqual([
      expect.stringMatching(/^Accept \(assumed\)/),
      expect.stringMatching(/^Fix now/),
    ]);

    // ... and so does the row layout an unversioned counts row registers.
    const rows = checkout();
    const { out: rowsOut } = await composeCounted(rows.root, rows.logs, ITEMS);
    expect(countsRowsOf(rowsOut)).toHaveLength(1);
    expect((await run(["decisions", "check", `--file=${rowsOut}`], rows.root)).code).toBe(0);
    const rowsApplied = await run(
      ["decisions", "apply", "--by=worker", `--file=${rowsOut}`, "--point=build.verify"],
      rows.root,
    );
    expect(rowsApplied.code, rowsApplied.err).toBe(0);
    const answers = answerRows(path.join(rows.logs, "status.jsonl"));
    expect(answers.map((r) => r.q)).toEqual([1, 2]);
    expect(String(answers[0]!.answer)).toMatch(/^Accept/);
    expect(String(answers[1]!.answer)).toMatch(/^Fix now/);
    expect(answers[0]!.step).toBeUndefined();
    const pending = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], rows.root);
    expect(pending.json).toMatchObject({ count: 1 });
    // Registering the historical file again keeps it historical: no step is demanded.
    expect((await register(rows.root, rowsOut)).code).toBe(0);
    expect((await run(["decisions", "check", `--file=${rowsOut}`], rows.root)).code).toBe(0);
  });

  it("headless apply and record carry the step", async () => {
    const { root, logs } = checkout();
    const file = freshPause(logs, [STEP_3, STEP_6]);
    expect((await register(root, file)).code).toBe(0);
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    const applied = await run(
      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
      root,
    );
    expect(applied.code, applied.err).toBe(0);
    const status = path.join(logs, "status.jsonl");
    const rows = answerRows(status);
    expect(rows[0]).toMatchObject({ q: 1, step: 3 });
    expect(rows[0]!.goal).toBeUndefined();
    expect(rows[1]).toMatchObject({ q: 2, step: 4, goal: "Fewer tokens" });

    const plain = await run(
      ["decisions", "record", `--file=${status}`, ...RECORD_FLAGS, "--step=5"],
      root,
    );
    expect(plain.code, plain.err).toBe(0);
    const goal = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        ...RECORD_FLAGS,
        "--step=4",
        "--goal=Fewer tokens",
      ],
      root,
    );
    expect(goal.code, goal.err).toBe(0);
    const recorded = answerRows(status).filter((r) => r.workflow === "design");
    expect(recorded[0]).toMatchObject({ step: 5 });
    expect(recorded[1]).toMatchObject({ step: 4, goal: "Fewer tokens" });
  });

  it("assumed grill rows keep each question's reason", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const grill = grillFile(logs, [
      "- Q2 Retention: 30 days — step 5: the shorter window costs less to keep",
      "- Q3 Format: CSV: one file per day — step 4 (goal: Fewer tokens): fewer lines to read",
      "- Q4 Legacy: JSON",
    ]);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
      root,
    );
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(status);
    expect(rows).toHaveLength(3);
    expect(rows[0]).toMatchObject({
      chose: "30 days",
      reason: "the shorter window costs less to keep",
      step: 5,
      assumed: true,
    });
    expect(rows[1]).toMatchObject({
      chose: "CSV: one file per day",
      reason: "fewer lines to read",
      step: 4,
      goal: "Fewer tokens",
    });
    // The old line form is still read, with the fixed reason it always had.
    expect(rows[2]).toMatchObject({
      chose: "JSON",
      reason: "the grill took its recommendation without asking the owner",
    });
    expect(rows[2]!.step).toBeUndefined();
  });

  it("new recommendations reject invalid steps and preserve unresolved blockers", async () => {
    for (const bad of [
      "Recommended: A) Accept — step 0: nothing",
      "Recommended: A) Accept — step 8: nothing",
      "Recommended: A) Accept — step 9: no step decides",
      "Recommended: A) Accept — step x: nothing",
      "Recommended: A) Accept — step 4: no goal named",
      "Recommended: A) Accept — step 4 (goal: ): empty goal",
    ]) {
      const { root, logs } = checkout();
      const file = freshPause(logs, [bad]);
      const r = await register(root, file);
      expect(r.code, bad).toBe(EXIT_BAD_DECISION);
      expect(`${JSON.stringify(r.json)}${r.err}`, bad).toContain("Q1");
      expect(countsRowsOf(file), bad).toEqual([]);
      expect(answerRows(path.join(logs, "status.jsonl")), bad).toEqual([]);
    }

    // An unresolved choice stays a blocker: no answer row, headless or not.
    const { root, logs } = checkout();
    const file = freshPause(logs, [
      STEP_3,
      "Recommended: none — no step decides: only the owner can waive test-first",
    ]);
    expect((await register(root, file)).code).toBe(0);
    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
      root,
    );
    expect(r.code).toBe(EXIT_HARD_BLOCKERS);
    expect(r.json).toMatchObject({ applied: [1], hardBlockers: [2] });
    expect(answerRows(path.join(logs, "status.jsonl")).map((x) => x.q)).toEqual([1]);
  });

  it("generated loop recommendations carry a deciding step", async () => {
    const { root, logs } = checkout();
    const file = freshPause(logs, [STEP_3], 2);
    const status = path.join(logs, "status.jsonl");
    fs.writeFileSync(
      status,
      [
        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
        {
          type: "step-done",
          workflow: "build",
          step: "build-plan-verify",
          status: "DONE",
          at: "2026-10-01T00:10:00Z",
          group: 1,
          failures: 2,
        },
      ]
        .map((x) => JSON.stringify(x))
        .join("\n") + "\n",
    );
    const r = await run(
      [
        "decisions",
        "counts",
        `--decision=${file}`,
        "--loop=verify",
        `--file=${status}`,
        "--group=1",
        "--attempt=1",
        "--max=2",
      ],
      root,
    );
    expect(r.code, r.err).toBe(0);
    const loop = countsRowsOf(file)[0]!.loop as Record<string, unknown>;
    expect(Number.isInteger(loop.step)).toBe(true);
    expect(loop.step as number).toBeGreaterThanOrEqual(1);
    expect(loop.step as number).toBeLessThanOrEqual(6);
    expect(JSON.stringify(r.json.show)).toMatch(/step \d/);
    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
  });
});

describe("a pause whose loop took an automatic Stop", () => {
  /** A used-up verify pause with no items of its own, in a run that froze `ask: false`, answered Stop headless. */
  async function stoppedPause() {
    const { root, logs } = checkout();
    const out = attemptedPause(logs, [], 2, false);
    countsRow(logs, out, {
      title: "Verify",
      question: "decide the items below instead of another round?",
      options: ["Try again", "Stop"],
      recommended: "Stop",
      reason: "step 3: the limit is used up and nobody can be asked",
      step: 3,
      attempt: "2",
      max: "2",
    });
    const status = path.join(logs, "status.jsonl");
    const rows = fs
      .readFileSync(status, "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    rows[0] = { ...rows[0], limits: { "build.verify": { ask: false, max: 2 } } };
    fs.writeFileSync(status, rows.map((x) => JSON.stringify(x)).join("\n") + "\n");
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    const applied = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(applied.code, applied.err).toBe(0);
    const automatic = statusRows(out).find((r) => r.type === "decision-answer");
    expect(automatic).toMatchObject({ q: 1, by: "worker" });
    expect(String(automatic?.answer)).toMatch(/^Stop — recommended; applied without asking/);
    return { root, logs, out };
  }

  it("a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner", async () => {
    const { root, logs, out } = await stoppedPause();
    process.env.BKIT_RUNTIME = "LOCAL";
    const answers = await run(["decisions", "answers", `--file=${out}`], root);
    expect(answers.code).toBe(0);
    expect(answers.json.status).toBe("OPEN");
    expect(answers.json.items[0]).toMatchObject({ q: 1, answer: null });
    expect(openDecision(logs, root, "build", 1)).toMatchObject({ status: "OPEN" });
  });

  it("a resumed pause with nobody to ask stops again on its recorded Stop", async () => {
    const { root, logs, out } = await stoppedPause();
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    const answers = await run(["decisions", "answers", `--file=${out}`], root);
    expect(answers.code).toBe(0);
    expect(answers.json.status).not.toBe("OPEN");
    expect(String(answers.json.items[0].answer)).toMatch(/^Stop/);
    expect(answers.json.items[0]).toMatchObject({ q: 1, by: "worker" });
    expect(openDecision(logs, root, "build", 1)).toMatchObject({ status: "DECIDED" });
  });

  it("an owner answer settles a pause whose automatic Stop stays listed", async () => {
    const { root, out } = await stoppedPause();
    process.env.BKIT_RUNTIME = "LOCAL";
    const owner = await run(
      ["decisions", "apply", "--by=owner", `--file=${out}`, "--answer=Q1=A"],
      root,
    );
    expect(owner.code, owner.err).toBe(0);
    const answers = (await run(["decisions", "answers", `--file=${out}`], root)).json;
    expect(answers.items[0]).toMatchObject({ q: 1, by: "owner" });
    expect(String(answers.items[0].answer)).toMatch(/^Try again/);
    const rows = statusRows(out).filter((r) => r.type === "decision-answer");
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({ q: 1, by: "worker" });
    expect(String(rows[0]!.answer)).toMatch(/^Stop — recommended; applied without asking/);
    expect(rows[1]).toMatchObject({ q: 1, by: "owner" });
  });

  it("a live-session apply --by=worker on a pause whose loop already took an automatic Stop asks instead of stopping again", async () => {
    const { root, out } = await stoppedPause();
    process.env.BKIT_RUNTIME = "LOCAL";
    const again = await run(
      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
      root,
    );
    expect(again.code, again.err).toBe(4);
    expect(again.json).toMatchObject({ hardBlockers: [1] });
    expect(again.json.loop).not.toBe("Stop");
    expect(statusRows(out).filter((r) => r.type === "decision-answer")).toHaveLength(1);
  });
});

/** Commits everything in `root` (or an empty commit) and returns the new `HEAD`. */
function commitAll(root: string, message = "base") {
  const g = (...args: string[]) =>
    spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
      cwd: root,
      encoding: "utf-8",
    }).stdout.trim();
  g("add", "-A");
  g("commit", "-q", "--allow-empty", "-m", message);
  return g("rev-parse", "HEAD");
}

/** A `build-plan-verify` step row for group 1 verified at commit `sha`. */
const verifiedAt = (sha: string, extra: Record<string, unknown> = {}) => ({
  type: "step-done",
  workflow: "build",
  step: "build-plan-verify",
  status: "DONE",
  at: "2026-10-01T00:10:00Z",
  artifacts: [],
  group: 1,
  failures: 4,
  parentSha: sha,
  ...extra,
});

/** Writes `rows` to the `status.jsonl` in `logs`, after a run-start row. */
function writeStatus(logs: string, rows: object[], limits?: Record<string, unknown>) {
  const status = path.join(logs, "status.jsonl");
  const started = { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" };
  fs.writeFileSync(
    status,
    [limits ? { ...started, limits } : started, ...rows].map((r) => JSON.stringify(r)).join("\n") +
      "\n",
  );
  return status;
}

describe("bkit decisions source change from git", () => {
  /** A checkout with `src/a.ts` committed, and the verify row naming that commit. */
  function verifiedCheckout() {
    const { root, logs } = checkout();
    fs.mkdirSync(path.join(root, "src"));
    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
    const sha = commitAll(root);
    return { root, logs, sha, src: path.join(root, "src/a.ts") };
  }
  const countsRowsOf = (logs: string) =>
    fs
      .readFileSync(path.join(logs, "status.jsonl"), "utf-8")
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>)
      .filter((r) => r.type === "decision-counts");

  it("decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed", async () => {
    const { root, logs, sha, src } = verifiedCheckout();
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
    const status = writeStatus(logs, [verifiedAt(sha)]);
    commitAll(root, "chore(9-x): plan-verify attempt 1");

    // The flag is gone: the orchestrator no longer supplies the fact.
    const before = fs.readFileSync(status, "utf-8");
    const flagged = await run(
      ["decisions", "counts", `--decision=${file}`, "--source-changed=false"],
      root,
    );
    expect(flagged.code).toBe(2);
    expect(fs.readFileSync(status, "utf-8")).toBe(before);

    // A pause with no loop, no --file and no --group: the status log and group come from the pause.
    const clean = await run(["decisions", "counts", `--decision=${file}`], root);
    expect(clean.code).toBe(0);
    expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: false });

    // An uncommitted edit is no source change since the verify step's commit.
    fs.writeFileSync(src, "export const a = 2;\n");
    const uncommitted = await run(["decisions", "counts", `--decision=${file}`], root);
    expect(uncommitted.code).toBe(0);
    expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: false });

    // The same edit committed after the verify step's commit is.
    commitAll(root, "fix: change a");
    const changed = await run(["decisions", "counts", `--decision=${file}`], root);
    expect(changed.code).toBe(0);
    expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: true });

    // A loop question reads the same fact from the verified rounds' commit.
    const loop = await run(
      [
        "decisions",
        "counts",
        `--decision=${file}`,
        "--loop=verify",
        `--file=${status}`,
        "--group=1",
        "--attempt=2",
        "--max=2",
      ],
      root,
    );
    expect(loop.code).toBe(0);
    expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: true });

    // Unknown evidence is omitted, never false, null or "null", and an older clean value is not kept.
    fs.writeFileSync(src, "export const a = 1;\n");
    writeStatus(logs, [...countsRowsOf(logs), { ...verifiedAt(sha), parentSha: "0".repeat(40) }]);
    const unknown = await run(["decisions", "counts", `--decision=${file}`], root);
    expect(unknown.code).toBe(0);
    const last = countsRowsOf(logs).at(-1)!;
    expect(last).not.toHaveProperty("sourceChanged");
    expect(JSON.stringify(unknown.json)).not.toMatch(/"sourceChanged":\s*(false|null|"null")/);
  });

  it("decisions skip refuses continue when a decision header says no source change while git diff shows modified source", async () => {
    const { root, logs, sha, src } = verifiedCheckout();
    const file = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      file,
      [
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
        "Decision: Accept — the caller caps it",
        "",
      ].join("\n"),
    );
    const skip = () => run(["decisions", "skip", `--file=${file}`], root);

    writeStatus(logs, [verifiedAt(sha)]);
    commitAll(root, "chore(9-x): plan-verify attempt 1");
    const clean = await skip();
    expect(clean.code).toBe(0);
    expect(clean.json).toEqual({ route: "continue", problem: null });

    // An uncommitted edit is no source change since the verify step's commit.
    fs.writeFileSync(src, "export const a = 2;\n");
    const uncommitted = await skip();
    expect(uncommitted.code).toBe(0);
    expect(uncommitted.json).toEqual({ route: "continue", problem: null });

    // The same edit committed after the verify step's commit is.
    commitAll(root, "fix: change a");
    const changed = await skip();
    expect(changed.code).toBe(1);
    expect(changed.json.route).toBeNull();
    expect(changed.json.problem).toMatch(/source/i);

    // No applicable verification evidence: the saved false header is no proof.
    fs.writeFileSync(src, "export const a = 1;\n");
    writeStatus(logs, []);
    const unknown = await skip();
    expect(unknown.code).toBe(1);
    expect(unknown.json.route).toBeNull();
    expect(unknown.json.problem).toMatch(/verif/i);
  });
});

describe("bkit decisions route", () => {
  const TEST_FILE = "src/a.test.ts";
  type Item = [title: string, answer: string | null];
  const taskBlock = (
    n: number,
    o: { ticked?: boolean; round?: number; takeover?: boolean } = {},
  ) => [
    `<!-- bkit:task ${n} start -->`,
    `- [${o.ticked === true ? "x" : " "}] **TASK ${n}:** ${o.takeover === true ? "Take over `case 1` from TASK 1" : `Task ${n} title.`}`,
    ...(o.round === undefined
      ? []
      : [
          `  **Severity:** HIGH · **Fixable:** true · **Location:** \`src/a.ts:1\` · **Round:** ${o.round}`,
        ]),
    "  - **DONE WHEN:** passes",
    "  - **TEST FIRST:**",
    `    - \`${TEST_FILE}\` \`case ${o.takeover === true ? 1 : n}\` fails on the stub`,
    `<!-- bkit:task ${n} end -->`,
    "",
  ];
  const planOf = (o: { challenge?: Array<{ n: number; round: number }>; takeover?: boolean }) =>
    [
      "# Plan",
      "",
      "## The work",
      "",
      "<!-- bkit:group 1 start -->",
      "### GROUP 1: Group 1 title",
      "",
      ...taskBlock(1),
      ...taskBlock(2),
      ...taskBlock(3),
      ...(o.challenge ?? []).flatMap((c) => taskBlock(c.n, { round: c.round })),
      "<!-- bkit:group 1 end -->",
      "",
      ...(o.takeover === true
        ? [
            "<!-- bkit:group 2 start -->",
            "### GROUP 2: Planned tests the build took over",
            "",
            ...taskBlock(9, { takeover: true }),
            "<!-- bkit:group 2 end -->",
            "",
          ]
        : []),
    ].join("\n");
  /** An old-layout settled pause: headers, the loop question when `loop` is given, then one item per `items`. */
  const pauseText = (o: { from: string; headers?: string[]; loop?: string; items?: Item[] }) =>
    [
      "Status: DECIDED",
      `From: ${o.from}`,
      ...(o.from === "holistic" || o.from === "summary" ? [] : ["Group: 1"]),
      ...(o.headers ?? ["Source changed: false"]),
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
            `Decision: ${o.loop}`,
            "",
          ]),
      ...(o.items ?? []).flatMap(([title, answer], i) => [
        `**Q${i + (o.loop === undefined ? 1 : 2)} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — the caller already caps it",
        ...(answer === null ? [] : [`Decision: ${answer}`]),
        "",
      ]),
    ].join("\n");
  const at = (n: number) => `2026-10-01T00:${String(10 + n).padStart(2, "0")}:00Z`;
  const rowOf = (step: string, n: number, sha: string, extra: Record<string, unknown> = {}) => ({
    type: "step-done",
    workflow: "build",
    step,
    status: "DONE",
    at: at(n),
    artifacts: [],
    parentSha: sha,
    failures: 4,
    ...extra,
  });

  /** A checkout with `src/a.ts` committed, the plan beside the logs, the pause file and the status rows. */
  function fixture(o: {
    pause: string;
    plan?: Parameters<typeof planOf>[0];
    rows?: (sha: string) => object[];
    /** The verify rows the status log starts with, instead of two group-1 rounds and one holistic. */
    verified?: (sha: string) => object[];
    /** The ask-point limits frozen in the run's start row. */
    limits?: Record<string, unknown>;
  }) {
    const { root, logs } = checkout();
    fs.mkdirSync(path.join(root, "src"));
    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
    const sha = commitAll(root);
    const plan = path.join(root, "docs/plans/202610/7-x-plan.md");
    fs.writeFileSync(plan, planOf(o.plan ?? {}));
    const file = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(file, o.pause);
    const status = writeStatus(
      logs,
      [
        ...(o.verified?.(sha) ?? [
          rowOf("build-plan-verify", 1, sha, { group: 1 }),
          rowOf("build-plan-verify", 2, sha, { group: 1 }),
          rowOf("build-plan-verify-holistic", 3, sha),
        ]),
        ...(o.rows?.(sha) ?? []),
      ],
      o.limits,
    );
    // The verify step's own commit: the rows land in a commit after the one `sha` names.
    commitAll(root, "chore(7-x): plan-verify attempt 1");
    const bytes = () => [status, plan, file].map((f) => fs.readFileSync(f, "utf-8"));
    const route = (...extra: string[]) =>
      run(["decisions", "route", `--file=${file}`, ...extra], root);
    const allowances = () =>
      fs
        .readFileSync(status, "utf-8")
        .split("\n")
        .filter(Boolean)
        .map((l) => JSON.parse(l) as Record<string, unknown>)
        .filter((r) => r.type === "allowance-granted");
    return { root, logs, sha, plan, file, status, bytes, route, allowances };
  }
  const ticks = (plan: string) =>
    [...fs.readFileSync(plan, "utf-8").matchAll(/- \[([ x])\] \*\*TASK (\d+):/g)]
      .filter((m) => m[1] === "x")
      .map((m) => Number(m[2]));
  const takeoverRows = (red: boolean) => (sha: string) => [
    rowOf("build-takeover", 6, sha, {
      task: 9,
      from: 1,
      test: TEST_FILE,
      name: "case 1",
      failures: undefined,
    }),
    ...(red
      ? [
          rowOf("build-tests-red", 7, sha, {
            group: 2,
            failures: undefined,
            tests: [{ task: 9, test: TEST_FILE, testName: "case 1", state: "red", blob: null }],
          }),
        ]
      : []),
  ];

  const ACCEPT: Item[] = [
    ["Task 1 gap", "Accept — minor"],
    ["Task 3 gap", "Accept (assumed) — headless"],
  ];

  it("decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps", async () => {
    const retry = fixture({
      pause: pauseText({
        from: "holistic",
        headers: ["Holistic attempt: 1", "Source changed: false"],
        loop: "Try again — progress",
      }),
    });
    const result = await retry.route();
    expect(result.code, result.err).toBe(0);
    expect(result.json).toMatchObject({
      route: "retry",
      step: "build-plan-gaps-remediate-holistic",
      number: 9,
      subStep: 1,
    });
    const attemptLabels = { verify: "Verify", holistic: "Holistic" };
    for (const [from, number, subStep] of [
      ["verify", 8, 7],
      ["holistic", 10, 4],
    ] as const) {
      const f = fixture({
        pause: pauseText({
          from,
          headers: [`${attemptLabels[from]} attempt: 1`, "Source changed: false", "Gate: FAIL"],
          loop: "Try again — progress",
        })
          .replace(/^Decision:.*\n/gm, "")
          .replace("Status: DECIDED", "Status: OPEN"),
      });
      const rerun = await f.route("--rerun");
      expect(rerun.code, rerun.err).toBe(0);
      expect(rerun.json).toMatchObject({ number, subStep });
      expect(f.allowances()).toEqual([]);

      const counted = fixture({
        pause: `Question: CHALLENGE\nFrom: ${from}\nGroup: 1\n${attemptLabels[from]} attempt: 1\n`,
        verified: (sha) => [
          rowOf("build-plan-verify", 1, sha, { group: 1, failures: 0 }),
          rowOf("build-plan-verify-holistic", 2, sha, { failures: 0 }),
        ],
      });
      const baseCheck = path.join(counted.root, "base-check.json");
      fs.writeFileSync(
        baseCheck,
        JSON.stringify({
          verdict: "none",
          reason: null,
          base: counted.sha,
          source: "local",
          failing: 3,
          baseRed: 0,
          branch: 3,
          undetermined: 0,
          cases: [],
          adopt: false,
        }),
      );
      const counts = await run(
        [
          "decisions",
          "counts",
          `--decision=${counted.file}`,
          `--file=${counted.status}`,
          `--loop=${from}`,
          "--group=1",
          "--attempt=1",
          "--max=2",
          `--base-check=${baseCheck}`,
        ],
        counted.root,
      );
      expect(counts.code, counts.err).toBe(0);
      expect(counts.json).toMatchObject({ gateRerun: true, rerunFrom: from });
      const resumed = await run(
        ["status", "resume", "--workflow=build", `--file=${counted.status}`],
        counted.root,
      );
      expect(resumed.code, resumed.err).toBe(0);
      expect(resumed.json).toMatchObject({ gateRerun: true, rerunFrom: from });
      expect(counted.allowances()).toEqual([]);
    }
  });

  it("decisions route recovers missing verification commits without an allowance or tick", async () => {
    for (const from of ["verify", "holistic"]) {
      for (const headers of [[], ["Source changed: false"]]) {
        const f = fixture({
          pause: pauseText({ from, headers, items: [["Task 1 gap", "Accept — minor"]] }),
          verified: () => [
            rowOf("build-plan-verify", 1, "f".repeat(40), { group: 1 }),
            rowOf("build-plan-verify-holistic", 2, "f".repeat(40)),
          ],
        });
        const before = fs.readFileSync(f.plan, "utf8");
        const result = await f.route();
        expect(result.code, result.err).toBe(0);
        expect(result.json.recovery).toBe(true);
        expect(f.allowances()).toEqual([]);
        expect(ticks(f.plan)).toEqual([]);
        expect(fs.readFileSync(f.plan, "utf8")).toBe(before);
      }
    }
  });

  /** An OPEN gate-only holistic pause with no takeover group: `route --rerun` answers it Try again. */
  const redGatePause = () =>
    pauseText({
      from: "holistic",
      headers: ["Status: OPEN", "Holistic attempt: 1", "Gate: FAIL"],
      loop: "B",
      items: [],
    })
      .replace("Status: DECIDED\n", "Status: OPEN\n")
      .replace("Status: OPEN\nGate", "Gate")
      .replace(/Decision: B\n/, "");
  const rawAnswers = (status: string) =>
    fs
      .readFileSync(status, "utf-8")
      .split("\n")
      .filter((l) => l.includes('"type":"decision-answer"'));

  it("route --rerun records Try again by owner with why rerun", async () => {
    const f = fixture({ pause: redGatePause() });
    const r = await f.route("--rerun");
    expect(r.code, r.err).toBe(0);
    const lines = rawAnswers(f.status);
    expect(lines).toHaveLength(1);
    const row = JSON.parse(String(lines[0])) as Record<string, unknown>;
    expect(row["by"]).toBe("owner");
    expect(row["why"]).toBe("rerun");
  });

  it("route --rerun in a bound managed run records Try again by manager with why rerun", async () => {
    const f = fixture({ pause: redGatePause() });
    const run1 = path.join(f.root, ".git", "bkit-outbox", "manage", "1");
    fs.mkdirSync(run1, { recursive: true });
    fs.writeFileSync(path.join(run1, "active"), "7-x\n");
    const r = await f.route("--rerun");
    expect(r.code, r.err).toBe(0);
    const lines = rawAnswers(f.status);
    expect(lines).toHaveLength(1);
    expect(lines[0]).toContain('"by":"manager"');
    expect(lines[0]).toContain('"why":"rerun"');
    expect(lines[0]).not.toContain('"by":"owner"');
  });

  it("route --rerun names in its sentence whoever the record names", async () => {
    const alone = fixture({ pause: redGatePause() });
    const managed = fixture({ pause: redGatePause() });
    const run1 = path.join(managed.root, ".git", "bkit-outbox", "manage", "1");
    fs.mkdirSync(run1, { recursive: true });
    fs.writeFileSync(path.join(run1, "active"), "7-x\n");
    const recorded: unknown[] = [];
    for (const f of [alone, managed]) {
      const r = await f.route("--rerun");
      expect(r.code, r.err).toBe(0);
      const lines = rawAnswers(f.status);
      expect(lines).toHaveLength(1);
      const row = JSON.parse(String(lines[0])) as Record<string, unknown>;
      recorded.push({ by: row["by"], answer: row["answer"] });
    }
    const sentence = (by: string) =>
      expect.stringMatching(
        new RegExp(
          `^Try again — the ${by} resumed the run, so the gate runs again first \\(\\d{4}-\\d{2}-\\d{2}\\)$`,
        ),
      ) as unknown;
    expect(recorded).toEqual([
      { by: "owner", answer: sentence("owner") },
      { by: "manager", answer: sentence("manager") },
    ]);
  });

  /** `bkit tests base` output for a gate red on the branch only, outside the checkout. */
  const redBase = () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-"));
    dirs.push(dir);
    const f = path.join(dir, "base-check.json");
    fs.writeFileSync(
      f,
      JSON.stringify({
        verdict: "none",
        reason: null,
        base: "abc1234",
        source: "local",
        failing: 3,
        baseRed: 0,
        branch: 3,
        undetermined: 0,
        cases: [],
        adopt: false,
      }),
    );
    return f;
  };
  /** One gap item numbered `n`, its body lines after the question line from `body`. */
  const gapItem = (n: number, body: string[] = []) => [
    `**Q${n} — Task 3 gap:** MEDIUM: the retry has no cap. Accept it?`,
    ...body,
    "A) Accept — the item is recorded as accepted",
    "B) Fix now — a fix task is added to the plan",
    "Recommended: A) Accept — step 3: the caller already caps it",
    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
    "",
  ];
  /**
   * A holistic pause in this engine's layout, counted by `decisions counts`: with `loop` the
   * holistic loop question is Q1, with `red` the gate is recorded red, and `items` gap items follow.
   */
  async function countedPause(o: { loop: boolean; red: boolean; items?: number }) {
    const first = o.loop ? 2 : 1;
    const text = [
      "From: holistic",
      "Holistic attempt: 1",
      "",
      ...Array.from({ length: o.items ?? 0 }, (_, i) => gapItem(first + i)).flat(),
    ].join("\n");
    const f = fixture({ pause: text });
    const counted = await run(
      [
        "decisions",
        "counts",
        `--decision=${f.file}`,
        ...(o.loop ? ["--loop=holistic", `--file=${f.status}`, "--attempt=2", "--max=2"] : []),
        ...(o.red ? [`--base-check=${redBase()}`] : []),
      ],
      f.root,
    );
    expect(counted.code, counted.err).toBe(0);
    return f;
  }
  const decisionText = (file: string) => fs.readFileSync(file);

  it("route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED", async () => {
    const f = await countedPause({ loop: true, red: true });
    const check = await run(["decisions", "check", `--file=${f.file}`], f.root);
    expect(check.json).toMatchObject({ problem: null, gateRerun: true, rerunFrom: "holistic" });
    const before = decisionText(f.file);
    const r = await f.route("--rerun");
    expect(r.code, r.err).toBe(0);
    const rows = statusRows(f.file);
    const answers = rows.filter((x) => x.type === "decision-answer");
    expect(answers).toHaveLength(1);
    expect(answers[0]!.q).toBe(1);
    expect(String(answers[0]!.answer)).toMatch(
      /^Try again — the owner resumed the run, so the gate runs again first \(\d{4}-\d{2}-\d{2}\)$/,
    );
    const at = rows.indexOf(answers[0]!);
    expect(at).toBe(rows.length - 1);
    expect(rows.slice(0, at).map((x) => x.type)).toContain("decision-counts");
    expect(decisionText(f.file)).toEqual(before);
    const answered = await run(["decisions", "answers", `--file=${f.file}`], f.root);
    expect(answered.code, answered.err).toBe(0);
    expect(answered.json.status).toBe("DECIDED");
  });

  /** `route --rerun` on `f`, with the decision file and the answer row count read before and after. */
  async function rerunOf(f: ReturnType<typeof fixture>) {
    const before = { text: decisionText(f.file), answers: rawAnswers(f.status).length };
    const r = await f.route("--rerun");
    const after = { text: decisionText(f.file), answers: rawAnswers(f.status).length };
    return { r, before, after };
  }

  it("route --rerun refuses with exit 2 a counted pause with no Gate: FAIL", async () => {
    const { r, before, after } = await rerunOf(await countedPause({ loop: true, red: false }));
    expect(r.code, r.err).toBe(2);
    expect(after).toEqual(before);
  });

  it("route --rerun refuses with exit 2 a counted red pause that is no longer OPEN", async () => {
    const f = await countedPause({ loop: true, red: true });
    const stop = await run(
      ["decisions", "apply", "--by=owner", `--file=${f.file}`, "--answer=Q1=B"],
      f.root,
    );
    expect(stop.code, stop.err).toBe(0);
    const answered = await run(["decisions", "answers", `--file=${f.file}`], f.root);
    expect(answered.json.status).not.toBe("OPEN");
    const { r, before, after } = await rerunOf(f);
    expect(r.code, r.err).toBe(2);
    expect(after).toEqual(before);
  });

  it("route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question", async () => {
    const { r, before, after } = await rerunOf(
      await countedPause({ loop: false, red: true, items: 1 }),
    );
    expect(r.code, r.err).toBe(2);
    expect(r.err).toContain("is not an open pause that only asks to retry a red gate");
    expect(after).toEqual(before);
  });

  it("route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question", async () => {
    const { r, before, after } = await rerunOf(
      await countedPause({ loop: true, red: true, items: 1 }),
    );
    expect(r.code, r.err).toBe(2);
    expect(after).toEqual(before);
  });

  /** An old-layout holistic pause's `## Progress` block: the loop question Q1, unanswered. */
  const OLD_LOOP = [
    "## Progress",
    "",
    "**Q1 — Verify loop:** decide the items below instead of another round?",
    "A) Try again — another fix round runs",
    "B) Decide — the questions below are asked instead of another round",
    "Recommended: B) Decide — another round is unlikely to help",
    "",
  ];
  /** An old-layout gap item Q2, answered `Accept`. */
  const OLD_ACCEPTED_GAP = [
    "**Q2 — Task 3 gap:** MEDIUM: the retry has no cap. Accept it?",
    "A) Accept — the item is recorded as accepted",
    "B) Fix now — a fix task is added to the plan",
    "Recommended: A) Accept — step 3: the caller already caps it",
    "Decision: Accept — minor",
    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
    "",
  ];

  it("route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body", async () => {
    const pause = [
      "Status: OPEN",
      "From: holistic",
      "",
      ...OLD_LOOP,
      "**Q2 — Task 3 gap:** MEDIUM: the retry has no cap. Accept it?",
      "Gate: FAIL",
      ...OLD_ACCEPTED_GAP.slice(1),
    ].join("\n");
    const { r, before, after } = await rerunOf(fixture({ pause }));
    expect(r.code, r.err).toBe(2);
    expect(after).toEqual(before);
  });

  it("route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header", async () => {
    const pause = [
      "Status: OPEN",
      "From: holistic",
      "Gate: FAIL",
      "",
      ...OLD_LOOP,
      ...OLD_ACCEPTED_GAP,
    ].join("\n");
    const { r, before, after } = await rerunOf(fixture({ pause }));
    expect(r.code, r.err).toBe(0);
    expect(after.text).toEqual(before.text);
    expect(after.answers).toBe(before.answers + 1);
  });

  /** The `problem` `decisions check` reports for `f`'s decision file, with its exit code. */
  const checkOf = async (f: ReturnType<typeof fixture>) => {
    const check = await run(["decisions", "check", `--file=${f.file}`], f.root);
    return { code: check.code, problem: check.json.problem as unknown };
  };

  it("route --rerun refuses with exit 6 a red pause whose loop question was built for another question count", async () => {
    const f = await countedPause({ loop: true, red: true });
    fs.appendFileSync(f.file, gapItem(2).join("\n"));
    const check = await checkOf(f);
    expect(check.code).toBe(EXIT_BAD_DECISION);
    expect(check.problem).toContain("built for a different question count");
    const { r, before, after } = await rerunOf(f);
    expect(r.code, r.err).toBe(EXIT_BAD_DECISION);
    expect(r.json.problem).toBe(check.problem);
    expect(after).toEqual(before);
  });

  it("route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide", async () => {
    const f = await countedPause({ loop: true, red: true, items: 1 });
    const counts = statusRows(f.file).filter((x) => x.type === "decision-counts");
    expect((counts.at(-1)!.loop as { options: string[] }).options).toContain("Decide");
    fs.writeFileSync(f.file, "From: holistic\nHolistic attempt: 1\n");
    const check = await checkOf(f);
    expect(check.code).toBe(EXIT_BAD_DECISION);
    expect(check.problem).toContain("built for a different question count");
    const { r, before, after } = await rerunOf(f);
    expect(r.code, r.err).toBe(EXIT_BAD_DECISION);
    expect(r.json.problem).toBe(check.problem);
    expect(after).toEqual(before);
  });

  it("route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check", async () => {
    const f = await countedPause({ loop: true, red: true });
    fs.writeFileSync(f.file, `Source changed: true\n${fs.readFileSync(f.file, "utf-8")}`);
    const check = await checkOf(f);
    expect(check.code).toBe(EXIT_BAD_DECISION);
    expect(check.problem).toContain('"Source changed:" line');
    const { r, before, after } = await rerunOf(f);
    expect(r.code, r.err).toBe(EXIT_BAD_DECISION);
    expect(r.json.problem).toBe(check.problem);
    expect(after).toEqual(before);
  });

  it("route --rerun refuses with exit 6 a pause no decision-counts row names", async () => {
    const f = fixture({ pause: ["From: holistic", "", ...gapItem(1)].join("\n") });
    const check = await checkOf(f);
    expect(check.code).toBe(EXIT_BAD_DECISION);
    expect(check.problem).toContain("no `decision-counts` row names");
    const { r, before, after } = await rerunOf(f);
    expect(r.code, r.err).toBe(EXIT_BAD_DECISION);
    expect(r.json.problem).toBe(check.problem);
    expect(after).toEqual(before);
  });

  it("a manager Try again at a used-up verify loop grants one more fix round", async () => {
    const decisionRel = "docs/plans/202610/logs/7-x/build-decision-1-1.md";
    const pause = [
      "Question: VERIFY_GAPS",
      "From: verify",
      "Group: 1",
      "Verify attempt: 2",
      "",
      "**Q2 — Task 2 gap:** MEDIUM: gap remains. Accept it?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: B) Fix now — step 1: fix required",
      "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
      "",
    ].join("\n");
    const f = fixture({
      pause,
      limits: { "build.verify": { ask: true, max: 2 } },
      rows: (sha) => [
        rowOf("build-plan-gaps-remediate", 4, sha, { group: 1 }),
        rowOf("build-plan-gaps-remediate", 5, sha, { group: 1 }),
        {
          type: "decision-counts",
          workflow: "build",
          at: at(6),
          file: decisionRel,
          sourceChanged: false,
          loop: {
            title: "Verify",
            question: "decide the items below instead of another round?",
            options: ["Try again", "Decide"],
            recommended: "Decide",
            reason: "another round is unlikely to help",
          },
        },
      ],
    });
    const run1 = path.join(f.root, ".git", "bkit-outbox", "manage", "1");
    fs.mkdirSync(run1, { recursive: true });
    fs.writeFileSync(path.join(run1, "active"), "7-x\n");

    const applied = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${f.file}`,
        "--answer=Q1=A",
        "--step=2",
        "--ruled-out=B=2",
        "--reason=the gap needs one more round",
      ],
      f.root,
    );
    expect(applied.code, applied.err).toBe(0);
    const routed = await f.route();
    expect(routed.code, routed.err).toBe(0);
    expect(routed.json).toMatchObject({ granted: true });
    expect(f.allowances()).toHaveLength(1);
    expect(f.allowances()[0]).toMatchObject({ workflow: "build", point: "build.verify" });
  });

  it("decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once", async () => {
    const cases: Array<{
      name: string;
      pause: string;
      route: string;
      step: string;
      number: number;
      shape?: { subStep: number };
      ticked: number[];
    }> = [
      {
        name: "verify settled",
        pause: pauseText({ from: "verify", loop: "B", items: ACCEPT }),
        route: "continue",
        step: "build-plan-tasks",
        number: 7,
        ticked: [1, 3],
      },
      {
        name: "holistic settled",
        pause: pauseText({ from: "holistic", loop: "B", items: ACCEPT }),
        route: "continue",
        step: "build-challenge",
        number: 11,
        ticked: [1, 3],
      },
      {
        name: "fix now",
        pause: pauseText({
          from: "verify",
          loop: "B",
          items: [ACCEPT[0]!, ["Task 2 gap", "Fix now — add it"]],
        }),
        route: "fix",
        step: "build-plan-tasks",
        number: 7,
        shape: { subStep: 1 },
        ticked: [],
      },
      {
        name: "verify unsettled",
        pause: pauseText({
          from: "verify",
          headers: ["Gate: FAIL", "Source changed: false"],
          loop: "B",
          items: ACCEPT,
        }),
        route: "verify",
        step: "build-plan-verify",
        number: 8,
        ticked: [],
      },
      {
        name: "holistic unsettled",
        pause: pauseText({
          from: "holistic",
          headers: ["Gate: FAIL", "Source changed: false"],
          loop: "B",
          items: ACCEPT,
        }),
        route: "holistic",
        step: "build-plan-verify-holistic",
        number: 10,
        ticked: [],
      },
      {
        name: "verify retry",
        pause: pauseText({ from: "verify", loop: "A", items: ACCEPT }),
        route: "retry",
        step: "build-plan-gaps-remediate",
        number: 9,
        ticked: [],
      },
      {
        name: "holistic retry",
        pause: pauseText({ from: "holistic", loop: "A", items: ACCEPT }),
        route: "retry",
        step: "build-plan-gaps-remediate-holistic",
        number: 9,
        ticked: [],
      },
      {
        name: "tests retry",
        pause: pauseText({ from: "tests", loop: "A", items: [] }),
        route: "retry",
        step: "build-failure-diagnose",
        number: 13,
        ticked: [],
      },
      {
        name: "tests",
        pause: pauseText({ from: "tests", loop: "B", items: [] }),
        route: "tests",
        step: "build-run-tests",
        number: 12,
        ticked: [],
      },
      {
        name: "summary",
        pause: pauseText({ from: "summary", items: [["Changed tests", "Accept — fine"]] }),
        route: "summary",
        step: "build-summary",
        number: 15,
        ticked: [],
      },
    ];
    for (const c of cases) {
      const f = fixture({ pause: c.pause });
      const r = await f.route();
      expect(r.code, c.name).toBe(0);
      expect(r.json, c.name).toMatchObject({
        route: c.route,
        step: c.step,
        number: c.number,
        ticked: c.ticked,
        ...c.shape,
      });
      expect(ticks(f.plan), c.name).toEqual(c.ticked);
      // A second call ticks nothing again and routes the same way.
      const again = await f.route();
      expect(again.json, c.name).toMatchObject({ route: c.route, step: c.step, ticked: [] });
      expect(ticks(f.plan), c.name).toEqual(c.ticked);
    }

    // An OPEN pause, and an invalid one, are refused with exit 6 and no write.
    const invalid = [
      "Status: DECIDED",
      "From: verify",
      "Group: 1",
      "Verify attempt: 1",
      "Source changed: false",
      "",
      "**Q1 — Task 1 gap:** accept it?",
      "Recommended: Accept — minor",
      "Decision: Accept — minor",
      "",
    ].join("\n");
    for (const pause of [pauseText({ from: "verify", items: [["Task 1 gap", null]] }), invalid]) {
      const f = fixture({ pause });
      const before = f.bytes();
      const r = await f.route();
      expect(r.code).toBe(EXIT_BAD_DECISION);
      expect(f.bytes()).toEqual(before);
    }
  });

  function testsTierPause(failures: number[], withItem = false) {
    const limits = { "build.tests": { ask: true, max: 2 } };
    const pause = [
      "From: tests",
      "Pause step: 12",
      "Plan: docs/plans/202610/7-x-plan.md",
      "",
      ...(withItem
        ? [
            "**Q2 — Task 1 gap:** Keep the existing fix?",
            "A) Accept — the item is recorded as accepted and the build moves on",
            "B) Fix now — one more fix round runs",
            "Recommended: A) Accept — step 3: the code already contains the fix",
            "Default if unanswered: A) Accept",
            "",
          ]
        : []),
    ].join("\n");
    const f = fixture({ pause, verified: () => [], limits });
    const rows: object[] = [];
    failures.forEach((count, index) => {
      fs.writeFileSync(path.join(f.root, "src/a.ts"), `export const round = ${index};\n`);
      const sha = commitAll(f.root, `round ${index + 1}`);
      rows.push(
        rowOf("build-run-tests", index * 2 + 1, sha, {
          attempt: index + 1,
          failures: count,
          verdict: "FAIL",
        }),
      );
      if (index < failures.length - 1)
        rows.push(
          rowOf("build-failure-remediate", index * 2 + 2, sha, {
            attempt: index + 1,
            failures: undefined,
          }),
        );
    });
    writeStatus(f.logs, rows, limits);
    const count = (attempt = 2, ...extra: string[]) =>
      run(
        [
          "decisions",
          "counts",
          `--decision=${f.file}`,
          "--loop=tests",
          `--file=${f.status}`,
          `--attempt=${attempt}`,
          "--max=2",
          ...extra,
        ],
        f.root,
      );
    const countsRows = () =>
      fs
        .readFileSync(f.status, "utf8")
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line) as Record<string, unknown>)
        .filter((row) => row.type === "decision-counts");
    return { ...f, count, countsRows };
  }

  function debugTierStatus(loop: string, failures: number[]) {
    const { root, logs } = checkout();
    fs.mkdirSync(path.join(root, "src"));
    const rows: object[] = [
      { type: "workflow-started", workflow: "debug", at: "2026-10-01T00:00:00Z" },
    ];
    failures.forEach((count, index) => {
      fs.writeFileSync(path.join(root, "src/a.ts"), `export const round = ${index};\n`);
      const sha = commitAll(root, `round ${index + 1}`);
      rows.push({
        ...rowOf("debug-run-tests", index * 2 + 1, sha, {
          attempt: index + 1,
          failures: count,
          verdict: "FAIL",
        }),
        workflow: "debug",
      });
      if (index < failures.length - 1)
        rows.push({
          ...rowOf(
            loop === "fix" ? "debug-failure-remediate" : "debug-failure-soak",
            index * 2 + 2,
            sha,
            { attempt: index + 1, failures: undefined },
          ),
          workflow: "debug",
        });
    });
    const status = path.join(logs, "status.jsonl");
    fs.writeFileSync(status, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
    return { root, status };
  }

  it("decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop", async () => {
    const paused = testsTierPause([4, 4]);
    const initial = await paused.count();
    expect(initial.code, initial.err).toBe(0);
    expect(initial.json.loopRecommended).toBe("Try again");
    expect(initial.json.show.join("\n")).toContain("one more fix round runs at the raised tier");
    const body = fs.readFileSync(paused.file, "utf8");
    const resumed = await run(["decisions", "check", `--file=${paused.file}`], paused.root);
    expect(resumed.code, resumed.err).toBe(0);
    expect(resumed.json.show).toEqual(initial.json.show);
    expect(resumed.json.show.join("\n")).toContain("Recommended: A) Try again — step 7:");
    expect(paused.countsRows().at(-1)).toMatchObject({
      loop: { raised: true, recommended: "Try again" },
    });
    expect(fs.readFileSync(paused.file, "utf8")).toBe(body);

    const cases = [
      {
        loop: "fix",
        failures: [4, 4],
        attempt: 2,
        trend: "stuck",
        recommended: "Try again",
        raised: true,
        recommendation: "Recommended: B) Try again — step 7:",
      },
      {
        loop: "fix",
        failures: [4, 5],
        attempt: 2,
        trend: "worse",
        recommended: "Try again",
        raised: true,
        recommendation: "Recommended: B) Try again — step 7:",
      },
      {
        loop: "fix",
        failures: [4, 4],
        attempt: 3,
        trend: "stuck",
        recommended: "Stop",
        raised: false,
        recommendation: "Recommended: A) Stop",
      },
      {
        loop: "soak",
        failures: [4, 4],
        attempt: 2,
        trend: "stuck",
        recommended: "Stop",
        raised: false,
        recommendation: "Recommended: A) Stop",
      },
      {
        loop: "soak",
        failures: [4, 5],
        attempt: 2,
        trend: "worse",
        recommended: "Stop",
        raised: false,
        recommendation: "Recommended: A) Stop",
      },
      {
        loop: "soak",
        failures: [4, 4],
        attempt: 3,
        trend: "stuck",
        recommended: "Stop",
        raised: false,
        recommendation: "Recommended: A) Stop",
      },
    ];
    for (const item of cases) {
      const f = debugTierStatus(item.loop, item.failures);
      const before = fs.readFileSync(f.status, "utf8");
      const result = await run(
        [
          "decisions",
          "counts",
          `--loop=${item.loop}`,
          `--file=${f.status}`,
          `--attempt=${item.attempt}`,
          "--max=2",
        ],
        f.root,
      );
      expect(result.code, result.err).toBe(0);
      expect(result.json).toMatchObject({
        askNow: true,
        trend: item.trend,
        recommended: item.recommended,
        raised: item.raised,
        options: ["Stop", "Try again"],
      });
      const shown = result.json.show.join("\n");
      expect(shown).toContain(item.recommendation);
      expect(shown.includes("B) Try again — one more attempt runs at the raised tier")).toBe(
        item.raised,
      );
      expect(fs.readFileSync(f.status, "utf8")).toBe(before);
    }
  });

  it("decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt", async () => {
    for (const failures of [
      [4, 4],
      [4, 5],
    ]) {
      const f = debugTierStatus("fix", failures);
      const result = await run(
        ["decisions", "counts", "--loop=fix", `--file=${f.status}`, "--attempt=2", "--max=2"],
        f.root,
      );
      expect(result.code, result.err).toBe(0);
      expect(result.json.recommended).toBe("Try again");
      expect(result.json.raised).toBe(true);
      const q1 = (result.json.show as string[]).find((line) => line.startsWith("**Q1 — Fix:**"));
      expect(q1).toBeDefined();
      expect(q1).not.toMatch(/Stop here instead of/i);
      expect(q1).toMatch(/try(?:ing)? again|another (?:fix )?(?:attempt|round)/i);
      expect(q1).toMatch(/\?$/);
    }

    for (const item of [
      { loop: "fix", attempt: 3, heading: "**Q1 — Soak:**" },
      { loop: "soak", attempt: 2, heading: "**Q1 — Soak:**" },
    ]) {
      const f = debugTierStatus(item.loop, [4, 4]);
      const result = await run(
        [
          "decisions",
          "counts",
          `--loop=${item.loop}`,
          `--file=${f.status}`,
          `--attempt=${item.attempt}`,
          "--max=2",
        ],
        f.root,
      );
      expect(result.code, result.err).toBe(0);
      expect(result.json.recommended).toBe("Stop");
      expect(result.json.raised).toBe(false);
      const q1 = (result.json.show as string[]).find((line) => line.startsWith(item.heading));
      expect(q1).toBeDefined();
      expect(q1).toContain("Stop here instead of");
    }
  });

  it("decisions counts does not promise a raised round that counters progress would run at normal", async () => {
    const f = testsTierPause([4, 4]);
    const rows = fs
      .readFileSync(f.status, "utf8")
      .split("\n")
      .filter(Boolean)
      .filter((line) => !line.includes("build-failure-remediate"));
    fs.writeFileSync(f.status, rows.join("\n") + "\n");
    const progress = await run(
      ["counters", "progress", `--file=${f.status}`, "--workflow=build", "--loop=tests"],
      f.root,
    );
    expect(progress.json).toMatchObject({ trend: "stuck", tier: "normal" });
    const result = await f.count();
    expect(result.code, result.err).toBe(0);
    expect(result.json.show.join("\n")).not.toContain("raised tier");
    expect(f.countsRows().at(-1)?.loop).not.toHaveProperty("raised");
  });

  it("decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds", async () => {
    for (const failures of [
      [4, 4],
      [4, 5],
    ]) {
      const f = testsTierPause(failures);
      const result = await f.count();
      expect(result.code, result.err).toBe(0);
      expect(result.json.loopRecommended).toBe("Try again");
      expect(result.json.show.join("\n")).toContain(
        "Try again — one more fix round runs at the raised tier",
      );
      expect(result.json.show.join("\n")).toContain("Recommended: A) Try again — step 7:");
      expect(result.json.show.join("\n")).not.toContain("limit is used up");
      expect(f.countsRows().at(-1)).toMatchObject({
        loop: { raised: true, attempt: "2", max: "2", recommended: "Try again" },
      });
    }
    for (const item of [
      { withItem: false, expected: "Stop" },
      { withItem: true, expected: "Decide" },
    ]) {
      const f = testsTierPause([4, 4], item.withItem);
      const base = path.join(f.root, "base.json");
      fs.writeFileSync(
        base,
        JSON.stringify({
          verdict: "all",
          failing: 4,
          baseRed: 4,
          adopt: false,
          reason: null,
          base: f.sha,
          source: "local",
        }),
      );
      const result = await f.count(2, `--base-check=${base}`);
      expect(result.code, result.err).toBe(0);
      expect(result.json.loopRecommended).toBe(item.expected);
      expect(result.json.show.join("\n")).not.toContain(
        "one more fix round runs at the raised tier",
      );
    }
    const exhausted = testsTierPause([4, 4, 5]);
    const over = await exhausted.count(3);
    expect(over.code, over.err).toBe(0);
    expect(over.json.loopRecommended).toBe("Stop");
    expect(over.json.show.join("\n")).not.toContain("one more fix round runs at the raised tier");

    const loops = [
      {
        from: "verify",
        point: "build.verify",
        check: "build-plan-verify",
        fix: "build-plan-gaps-remediate",
        shape: { group: 1 },
        items: ACCEPT,
      },
      {
        from: "holistic",
        point: "build.holistic",
        check: "build-plan-verify-holistic",
        fix: "build-plan-gaps-remediate-holistic",
        shape: {},
        items: ACCEPT,
      },
      {
        from: "tests",
        point: "build.tests",
        check: "build-run-tests",
        fix: "build-failure-remediate",
        shape: {},
        items: [],
      },
    ];
    for (const loop of loops) {
      for (const state of [
        { fixes: 0, granted: false, grants: 0 },
        { fixes: 1, granted: false, grants: 0 },
        { fixes: 2, granted: true, grants: 1 },
      ]) {
        const f = fixture({
          pause: pauseText({ from: loop.from, loop: "A", items: loop.items }),
          verified: () => [],
          rows: (sha) => [
            ...[1, 2, 3].map((attempt) =>
              rowOf(loop.check, attempt, sha, { attempt, ...loop.shape }),
            ),
            ...Array.from({ length: state.fixes }, (_, index) =>
              rowOf(loop.fix, index + 10, sha, {
                attempt: index + 1,
                ...loop.shape,
                failures: undefined,
              }),
            ),
          ],
          limits: { [loop.point]: { ask: true, max: 2 } },
        });
        const first = await f.route();
        expect(first.code, first.err).toBe(0);
        expect(first.json.granted).toBe(state.granted);
        expect(f.allowances()).toHaveLength(state.grants);
        expect(f.allowances()).toEqual(
          Array.from({ length: state.grants }, () =>
            expect.objectContaining({ point: loop.point, ...loop.shape }),
          ),
        );
        const resumed = await f.route();
        expect(resumed.code, resumed.err).toBe(0);
        expect(resumed.json.granted).toBe(false);
        expect(f.allowances()).toHaveLength(state.grants);
      }
    }
  });

  it("decisions route grants a verify allowance for rounds that only restored loosened tests, and Try again gives exactly one more round", async () => {
    const limits = { "build.verify": { ask: true, max: 1 } };
    const looseRound = (sha: string, n: number, attempt: number) =>
      rowOf("build-plan-verify", n, sha, {
        group: 1,
        attempt,
        failures: 1,
        verdict: "CONCERNS",
        loosened: "a.test.ts::t",
      });
    const restoreRow = (sha: string, n: number, attempt: number) =>
      rowOf("build-plan-tests", n, sha, { group: 1, attempt, failures: undefined });
    const f = fixture({
      pause: pauseText({ from: "verify", loop: "A", items: [] }),
      verified: (sha) => [looseRound(sha, 1, 1), restoreRow(sha, 2, 1), looseRound(sha, 3, 2)],
      limits,
    });
    const next = async () => {
      const result = await run(
        ["loops", "next", `--file=${f.status}`, "--loop=verify", "--group=1"],
        f.root,
      );
      expect(result.code, result.err).toBe(0);
      return result.json.next;
    };
    expect(await next()).toBe("pause");
    const routed = await f.route();
    expect(routed.code, routed.err).toBe(0);
    expect(routed.json).toMatchObject({ granted: true });
    expect(f.allowances()).toHaveLength(1);
    expect(await next()).toBe("fix");
    fs.appendFileSync(
      f.status,
      [restoreRow(f.sha, 20, 2), looseRound(f.sha, 21, 3)]
        .map((row) => JSON.stringify({ ...row, at: "2027-01-01T00:00:00Z" }) + "\n")
        .join(""),
    );
    expect(await next()).toBe("pause");
  });

  it("decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone", async () => {
    const used = [
      {
        from: "verify",
        point: "build.verify",
        items: ACCEPT,
        shape: { group: 1 },
        rows: (sha: string) => [
          rowOf("build-plan-gaps-remediate", 4, sha, { group: 1 }),
          rowOf("build-plan-gaps-remediate", 5, sha, { group: 1 }),
        ],
      },
      {
        from: "holistic",
        point: "build.holistic",
        items: ACCEPT,
        shape: {},
        rows: (sha: string) => [
          rowOf("build-plan-gaps-remediate-holistic", 4, sha),
          rowOf("build-plan-gaps-remediate-holistic", 5, sha),
        ],
      },
      {
        from: "tests",
        point: "build.tests",
        items: [] as Item[],
        shape: {},
        rows: (sha: string) => [
          rowOf("build-failure-remediate", 4, sha),
          rowOf("build-failure-remediate", 5, sha),
        ],
      },
    ];
    for (const u of used) {
      const f = fixture({
        pause: pauseText({ from: u.from, loop: "B", items: u.items }),
        rows: u.rows,
        limits: { [u.point]: { ask: true, max: 2 } },
      });
      const first = await f.route();
      expect(first.code, u.from).toBe(0);
      expect(first.json, u.from).toMatchObject({ granted: true });
      expect(f.allowances(), u.from).toHaveLength(1);
      expect(f.allowances()[0], u.from).toMatchObject({
        workflow: "build",
        point: u.point,
        ...u.shape,
      });
      const again = await f.route();
      expect(again.code, u.from).toBe(0);
      expect(again.json, u.from).toMatchObject({ granted: false, ticked: [] });
      expect(f.allowances(), u.from).toHaveLength(1);
    }
    // Below the limit nothing is granted.
    const below = fixture({
      pause: pauseText({ from: "tests", loop: "B", items: [] }),
      limits: { "build.tests": { ask: true, max: 2 } },
    });
    expect((await below.route()).json).toMatchObject({ granted: false });
    expect(below.allowances()).toHaveLength(0);

    // A challenge pause: an open task of the active round that no item names sends the run to fix.
    const challengePause = (items: Item[]) =>
      pauseText({ from: "challenge", headers: [], items }).replace("Group: 1\n", "");
    const challengeRow = (round: number) => (sha: string) => [
      rowOf("build-challenge", 4, sha, { round }),
    ];
    const roundOne = fixture({
      pause: challengePause([["Task 4 [src/a.ts:1]", "Accept — fine"]]),
      plan: {
        challenge: [
          { n: 4, round: 1 },
          { n: 5, round: 1 },
        ],
      },
      rows: challengeRow(1),
    });
    expect((await roundOne.route()).json).toMatchObject({
      route: "fix",
      challengeRound: 2,
      challengeDone: false,
    });
    const lastRound = fixture({
      pause: challengePause([["Task 4 [src/a.ts:1]", "Fix now — add the cap"]]),
      plan: { challenge: [{ n: 4, round: 2 }] },
      rows: challengeRow(2),
      limits: { "build.challenge": { ask: false, max: 2 } },
    });
    expect((await lastRound.route()).json).toMatchObject({
      route: "fix",
      challengeRound: 2,
      challengeDone: true,
    });
    // A task left from an earlier round is not the active round's: the pause goes on to tests.
    const oldRound = fixture({
      pause: challengePause([["Task 4 [src/a.ts:1]", "Accept — fine"]]),
      plan: {
        challenge: [
          { n: 4, round: 2 },
          { n: 5, round: 1 },
        ],
      },
      rows: challengeRow(2),
    });
    expect((await oldRound.route()).json).toMatchObject({
      route: "tests",
      challengeRound: 2,
      challengeDone: false,
    });
    // A non-challenge pause leaves the challenge state as the rows give it.
    const verifyPause = fixture({
      pause: pauseText({ from: "verify", loop: "B", items: ACCEPT }),
      rows: challengeRow(1),
    });
    expect((await verifyPause.route()).json).toMatchObject({
      challengeRound: 1,
      challengeDone: false,
    });
  });

  it("decisions route overrides a header claiming no source change when git diff shows a source change since verify", async () => {
    for (const from of ["verify", "holistic"] as const) {
      const f = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
      const clean = await f.route();
      expect(clean.json, from).toMatchObject({ route: "continue" });
      // Uncommitted edits and untracked files are no source change since the verify step's commit.
      const u = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
      fs.writeFileSync(path.join(u.root, "src/a.ts"), "export const a = 2;\n");
      fs.writeFileSync(path.join(u.root, "src/new.ts"), "export const n = 1;\n");
      expect((await u.route()).json, from).toMatchObject({ route: "continue" });
      // A fresh pause whose header still says false, with the source changed in a commit after verify.
      const g = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
      fs.writeFileSync(path.join(g.root, "src/a.ts"), "export const a = 2;\n");
      commitAll(g.root, "fix: change a");
      const before = fs.readFileSync(g.plan, "utf-8");
      const r = await g.route();
      expect(r.code, from).toBe(0);
      expect(r.json, from).toMatchObject({ route: from, ticked: [] });
      expect(fs.readFileSync(g.plan, "utf-8"), from).toBe(before);
      // A committed new source file counts the same way.
      const h = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
      fs.writeFileSync(path.join(h.root, "src/new.ts"), "export const n = 1;\n");
      commitAll(h.root, "feat: add new");
      expect((await h.route()).json, from).toMatchObject({ route: from, ticked: [] });
    }
  });

  it("decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses", async () => {
    const gateFail = ["Gate: FAIL", "Source changed: false"];
    const cases = [
      {
        name: "gate-only verify",
        pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: [] }),
        step: "build-plan-verify",
        number: 8,
        shape: { subStep: 7 },
        gateRerun: true,
      },
      {
        name: "gate-only holistic",
        pause: pauseText({ from: "holistic", headers: gateFail, loop: "A", items: [] }),
        step: "build-plan-verify-holistic",
        number: 10,
        shape: { subStep: 4 },
        gateRerun: true,
      },
      {
        name: "mixed verify",
        pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: ACCEPT }),
        step: "build-plan-gaps-remediate",
        number: 9,
        gateRerun: false,
      },
      {
        name: "mixed holistic",
        pause: pauseText({ from: "holistic", headers: gateFail, loop: "A", items: ACCEPT }),
        step: "build-plan-gaps-remediate-holistic",
        number: 9,
        shape: { subStep: 1 },
        gateRerun: false,
      },
    ];
    for (const c of cases) {
      const f = fixture({ pause: c.pause });
      const r = await f.route();
      expect(r.code, c.name).toBe(0);
      expect(r.json, c.name).toMatchObject({
        route: "retry",
        step: c.step,
        number: c.number,
        gateRerun: c.gateRerun,
        ...c.shape,
      });
    }
    // A takeover whose tests are not recorded red is reported as pending, not skipped.
    const withTakeover = (red: boolean) =>
      fixture({
        pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: [] }),
        plan: { takeover: true },
        rows: takeoverRows(red),
      });
    const unrecorded = await withTakeover(false).route();
    expect(unrecorded.json).toMatchObject({
      step: "build-plan-verify",
      subStep: 7,
      pendingTakeovers: true,
    });
    const recorded = await withTakeover(true).route();
    expect(recorded.json).toMatchObject({
      step: "build-plan-verify",
      subStep: 7,
      pendingTakeovers: false,
    });
  });

  it("decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red", async () => {
    const toStep7 = { step: "build-plan-tasks", number: 7, subStep: 1 };
    for (const [red, label] of [
      [false, "before it"],
      [true, "after build-tests-red"],
    ] as const) {
      // holistic: the gate would run again, but the takeover group is built first.
      const holistic = fixture({
        pause: pauseText({
          from: "holistic",
          headers: ["Gate: FAIL", "Source changed: false"],
          loop: "B",
          items: ACCEPT,
        }),
        plan: { takeover: true },
        rows: takeoverRows(red),
      });
      expect((await holistic.route()).json, `holistic ${label}`).toMatchObject({
        route: "holistic",
        ...toStep7,
      });
      // holistic continue: Step 7 instead of Step 11.
      const cont = fixture({
        pause: pauseText({ from: "holistic", loop: "B", items: ACCEPT }),
        plan: { takeover: true },
        rows: takeoverRows(red),
      });
      expect((await cont.route()).json, `continue ${label}`).toMatchObject({
        route: "continue",
        ...toStep7,
      });
      // --rerun on an OPEN gate-only holistic pause: Step 7, not Step 10 sub-step 4.
      const rerun = fixture({
        pause: pauseText({
          from: "holistic",
          headers: ["Status: OPEN", "Gate: FAIL"],
          loop: "B",
          items: [],
        })
          .replace("Status: DECIDED\n", "Status: OPEN\n")
          .replace("Status: OPEN\nGate", "Gate")
          .replace(/Decision: B\n/, ""),
        plan: { takeover: true },
        rows: takeoverRows(red),
      });
      expect((await rerun.route("--rerun")).json, `--rerun ${label}`).toMatchObject({
        route: "holistic",
        ...toStep7,
      });
    }
    // With the takeover task ticked, the same pauses go where they did before.
    const built = fixture({
      pause: pauseText({ from: "holistic", loop: "B", items: ACCEPT }),
      plan: { takeover: true },
      rows: takeoverRows(true),
    });
    fs.writeFileSync(
      built.plan,
      fs.readFileSync(built.plan, "utf-8").replace("- [ ] **TASK 9:**", "- [x] **TASK 9:**"),
    );
    expect((await built.route()).json).toMatchObject({
      route: "continue",
      step: "build-challenge",
      number: 11,
    });
  });

  it("decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write", async () => {
    const settled = pauseText({ from: "verify", loop: "B", items: ACCEPT });
    expect(settled).toContain("From: verify\nGroup: 1\n");
    const variants: Array<[name: string, pause: string]> = [
      ["From line removed", settled.replace("From: verify\n", "")],
      ["From: Verify", settled.replace("From: verify\n", "From: Verify\n")],
      ["Group line removed on From: verify", settled.replace("Group: 1\n", "")],
    ];
    for (const [name, pause] of variants) {
      for (const extra of [[], ["--rerun"]]) {
        const label = `${name} ${extra.join(" ")}`.trim();
        const f = fixture({ pause });
        const before = f.bytes();
        const r = await f.route(...extra);
        expect(r.code, label).toBe(2);
        expect(r.json?.route, label).not.toBe("tests");
        expect(f.bytes(), label).toEqual(before);
        expect(f.allowances(), label).toEqual([]);
      }
    }
  });

  it("TESTS_LOOP decision file allows Sensitive files items and routes Fix now", async () => {
    const sensitivePause = [
      "Question: TESTS_LOOP",
      "From: tests",
      "Pause step: 12",
      "Plan: docs/plans/202610/7-x-plan.md",
      "Test attempt: 1",
      "",
      "**Q2 — .github/workflows/ci.yml (Sensitive files):** Failure remediation needs to edit `.github/workflows/ci.yml` to add an env var. Approve this sensitive-file change?",
      "A) Accept — the item is recorded as accepted and the build moves on",
      "B) Fix now — one more fix round runs before the build moves on",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
      "",
    ].join("\n");
    const make = () =>
      fixture({
        pause: sensitivePause,
        rows: (sha) => [rowOf("build-run-tests", 4, sha, { verdict: "FAIL", failures: 2 })],
      });

    // Fix now on a TESTS_LOOP Sensitive files item passes counts/check and routes to Step 14.
    const fixCase = make();
    const counts = await run(
      [
        "decisions",
        "counts",
        `--decision=${fixCase.file}`,
        `--file=${fixCase.status}`,
        "--loop=tests",
        "--attempt=1",
        "--max=2",
      ],
      fixCase.root,
    );
    expect(counts.code, counts.err).toBe(0);
    expect(counts.json).toMatchObject({ questions: 1 });
    const checked = await run(["decisions", "check", `--file=${fixCase.file}`], fixCase.root);
    expect(checked.code, checked.err).toBe(0);
    const appliedFix = await run(
      [
        "decisions",
        "apply",
        "--by=owner",
        `--file=${fixCase.file}`,
        "--answer=Q1=B",
        "--answer=Q2=B",
      ],
      fixCase.root,
    );
    expect(appliedFix.code, appliedFix.err).toBe(0);
    const routedFix = await fixCase.route();
    expect(routedFix.code, routedFix.err).toBe(0);
    expect(routedFix.json).toMatchObject({
      step: "build-failure-remediate",
      number: 14,
    });

    // Accept on a TESTS_LOOP Sensitive files item passes counts/check and routes back to tests.
    const acceptCase = make();
    const countsAccept = await run(
      [
        "decisions",
        "counts",
        `--decision=${acceptCase.file}`,
        `--file=${acceptCase.status}`,
        "--loop=tests",
        "--attempt=1",
        "--max=2",
      ],
      acceptCase.root,
    );
    expect(countsAccept.code, countsAccept.err).toBe(0);
    const appliedAccept = await run(
      [
        "decisions",
        "apply",
        "--by=owner",
        `--file=${acceptCase.file}`,
        "--answer=Q1=B",
        "--answer=Q2=A",
      ],
      acceptCase.root,
    );
    expect(appliedAccept.code, appliedAccept.err).toBe(0);
    const routedAccept = await acceptCase.route();
    expect(routedAccept.code, routedAccept.err).toBe(0);
    expect(routedAccept.json).toMatchObject({
      route: "tests",
      step: "build-run-tests",
      number: 12,
    });
  });

  const newGroupPlan = (
    o: {
      task1Ticked?: boolean;
      task2Ticked?: boolean;
      task2Suffix?: string;
      fixInGroup1?: boolean;
      extraFixInGroup2?: number;
      extraFixInGroup1?: number;
    } = {},
  ) =>
    [
      "# Plan",
      "",
      "## The work",
      "",
      "<!-- bkit:group 1 start -->",
      "### TASK GROUP 1: Group 1 title",
      "",
      ...taskBlock(1, { ticked: o.task1Ticked ?? true }),
      ...(o.task2Suffix === undefined
        ? taskBlock(2, { ticked: o.task2Ticked ?? false })
        : [
            "<!-- bkit:task 2 start -->",
            `- [${o.task2Ticked === true ? "x" : " "}] **TASK 2:** Task 2 title.${o.task2Suffix}`,
            "  - **DONE WHEN:** passes",
            "  - **TEST FIRST:**",
            `    - \`${TEST_FILE}\` \`case 2\` fails on the stub`,
            "<!-- bkit:task 2 end -->",
            "",
          ]),
      ...taskBlock(3, { ticked: true }),
      ...(o.fixInGroup1 === true ? taskBlock(4) : []),
      ...(o.extraFixInGroup1 === undefined ? [] : taskBlock(o.extraFixInGroup1)),
      "<!-- bkit:group 1 end -->",
      "",
      ...(o.fixInGroup1 === true
        ? []
        : [
            "<!-- bkit:group 2 start -->",
            "### TASK GROUP 2: Fix group 1 gaps",
            "",
            ...taskBlock(4),
            ...(o.extraFixInGroup2 === undefined ? [] : taskBlock(o.extraFixInGroup2)),
            "<!-- bkit:group 2 end -->",
            "",
          ]),
    ].join("\n");

  const countedFixFixture = (o: {
    plan: string;
    items: Array<{ q: number; title: string; answer: string; fixTask?: number }>;
    gate?: "FAIL";
  }) => {
    const pause = [
      "Question: VERIFY_GAPS",
      "From: verify",
      "Group: 1",
      "Verify attempt: 2",
      "",
      ...o.items.flatMap((it) => [
        `**Q${it.q} — ${it.title}:** MEDIUM: gap remains. Accept it?`,
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: B) Fix now — step 1: fix required",
        "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
        "",
      ]),
    ].join("\n");
    const f = fixture({
      pause,
      rows: () => [
        {
          type: "decision-counts",
          workflow: "build",
          at: at(4),
          file: "docs/plans/202610/logs/7-x/build-decision-1-1.md",
          sourceChanged: false,
          ...(o.gate === undefined ? {} : { gate: o.gate }),
          provenance: 1,
        },
        ...o.items.map((it, idx) => ({
          type: "decision-answer",
          workflow: "build",
          at: at(5 + idx),
          file: "docs/plans/202610/logs/7-x/build-decision-1-1.md",
          q: it.q,
          answer: it.answer,
          by: "owner",
          ...(it.fixTask === undefined ? {} : { fixTask: it.fixTask }),
        })),
      ],
    });
    fs.writeFileSync(f.plan, o.plan);
    return f;
  };

  it("decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group", async () => {
    // 1. Full group 1 + new group 2 holding TASK 4: TASK 2 is ticked as carried, plan-check passes,
    // and context brief --next picks group 2 instead of re-briefing group 1.
    const carried = countedFixFixture({
      plan: newGroupPlan(),
      items: [{ q: 1, title: "Task 2 gap", answer: "Fix now — add test", fixTask: 4 }],
    });
    const r = await carried.route();
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      route: "fix",
      step: "build-plan-tasks",
      number: 7,
      ticked: [2],
    });
    const updatedPlan = fs.readFileSync(carried.plan, "utf-8");
    expect(updatedPlan).toContain("- [x] **TASK 2:** Task 2 title. — gaps carried by TASK 4");
    expect(ticks(carried.plan)).toEqual([1, 2, 3]);

    // Idempotent on repeat: nothing ticked again and no duplicate suffix.
    const repeat = await carried.route();
    expect(repeat.code).toBe(0);
    expect(repeat.json).toMatchObject({ route: "fix", ticked: [] });
    expect(fs.readFileSync(carried.plan, "utf-8")).toBe(updatedPlan);

    // tests plan-check accepts the carried-task heading cleanly.
    const planCheck = await run(
      [
        "tests",
        "plan-check",
        `--plan=${carried.plan}`,
        "--existence=report",
        "--no-packing",
        `--log=${path.join(carried.logs, "build-plan-check.md")}`,
      ],
      carried.root,
    );
    expect(planCheck.code, JSON.stringify({ err: planCheck.err, json: planCheck.json })).toBe(0);

    // Step 7's context brief --next sees group 1 finished and immediately briefs group 2.
    const brief = await run(
      [
        "context",
        "brief",
        `--plan=${carried.plan}`,
        "--next",
        `--dir=${carried.logs}`,
        `--file=${carried.status}`,
      ],
      carried.root,
    );
    expect(brief.code).toBe(0);
    expect(brief.json).toMatchObject({ group: 2, tasks: [4] });

    // 2. Same-group Fix now (TASK 4 placed inside group 1): TASK 2 stays unticked.
    const sameGroup = countedFixFixture({
      plan: newGroupPlan({ fixInGroup1: true }),
      items: [{ q: 1, title: "Task 2 gap", answer: "Fix now — add test", fixTask: 4 }],
    });
    const sameRes = await sameGroup.route();
    expect(sameRes.code).toBe(0);
    expect(sameRes.json).toMatchObject({ route: "fix", ticked: [] });
    expect(ticks(sameGroup.plan)).toEqual([1, 3]);

    // 3. Mixed Accept (Task 1) + carried Fix now (Task 2 -> TASK 4 in group 2):
    // green gate ticks both Task 1 and carried Task 2 so group 1 finishes; red gate ticks only carried Task 2.
    const mixedGreen = countedFixFixture({
      plan: newGroupPlan({ task1Ticked: false }),
      items: [
        { q: 1, title: "Task 1 gap", answer: "Accept — minor" },
        { q: 2, title: "Task 2 gap", answer: "Fix now — add test", fixTask: 4 },
      ],
    });
    const mixedGreenRes = await mixedGreen.route();
    expect(mixedGreenRes.code).toBe(0);
    expect(mixedGreenRes.json).toMatchObject({ route: "fix", ticked: [1, 2] });
    expect(ticks(mixedGreen.plan)).toEqual([1, 2, 3]);

    const mixedRed = countedFixFixture({
      plan: newGroupPlan({ task1Ticked: false }),
      gate: "FAIL",
      items: [
        { q: 1, title: "Task 1 gap", answer: "Accept — minor" },
        { q: 2, title: "Task 2 gap", answer: "Fix now — add test", fixTask: 4 },
      ],
    });
    const mixedRedRes = await mixedRed.route();
    expect(mixedRedRes.code).toBe(0);
    expect(mixedRedRes.json).toMatchObject({ route: "fix", ticked: [2] });
    expect(ticks(mixedRed.plan)).toEqual([2, 3]);

    // 4. Multiple carried fix tasks for the same gapped task list every carrier task.
    const multiCarried = countedFixFixture({
      plan: newGroupPlan({ extraFixInGroup2: 5 }),
      items: [
        { q: 1, title: "Task 2 gap A", answer: "Fix now — fix A", fixTask: 4 },
        { q: 2, title: "Task 2 gap B", answer: "Fix now — fix B", fixTask: 5 },
      ],
    });
    const multiRes = await multiCarried.route();
    expect(multiRes.code).toBe(0);
    expect(multiRes.json).toMatchObject({ route: "fix", ticked: [2] });
    expect(fs.readFileSync(multiCarried.plan, "utf-8")).toContain(
      "- [x] **TASK 2:** Task 2 title. — gaps carried by TASK 4, TASK 5",
    );

    // 5. Split fixes (one in group 1, one in group 2) for the same task leave TASK 2 open in group 1.
    const splitFixes = countedFixFixture({
      plan: newGroupPlan({ extraFixInGroup1: 5 }),
      items: [
        { q: 1, title: "Task 2 gap A", answer: "Fix now — in group 1", fixTask: 5 },
        { q: 2, title: "Task 2 gap B", answer: "Fix now — in group 2", fixTask: 4 },
      ],
    });
    const splitRes = await splitFixes.route();
    expect(splitRes.code).toBe(0);
    expect(splitRes.json).toMatchObject({ route: "fix", ticked: [] });
    expect(ticks(splitFixes.plan)).toEqual([1, 3]);

    // 6. When step 5 already ticked TASK 2 as carried, decisions route is a no-op for TASK 2
    // and still ticks an unticked Accept task in the same group.
    const alreadyTicked = countedFixFixture({
      plan: newGroupPlan({
        task1Ticked: false,
        task2Ticked: true,
        task2Suffix: " — gaps carried by TASK 4",
      }),
      items: [
        { q: 1, title: "Task 1 gap", answer: "Accept — minor" },
        { q: 2, title: "Task 2 gap", answer: "Fix now — add test", fixTask: 4 },
      ],
    });
    const alreadyRes = await alreadyTicked.route();
    expect(alreadyRes.code).toBe(0);
    expect(alreadyRes.json).toMatchObject({ route: "fix", ticked: [1] });
    expect(ticks(alreadyTicked.plan)).toEqual([1, 2, 3]);
  });
});

describe("bkit decisions route with missing verification evidence", () => {
  it("decisions route restarts full applicable verification without grants or ticks when its commit is missing", async () => {
    const GONE = "0".repeat(40);
    const gone =
      (step: string, extra: object = {}) =>
      () => [
        {
          type: "step-done",
          workflow: "build",
          step,
          status: "DONE",
          at: "2026-10-01T00:11:00Z",
          artifacts: [],
          parentSha: GONE,
          failures: 4,
          ...extra,
        },
      ];
    const none = () => [] as object[];
    const gateFail = ["Gate: FAIL", "Source changed: false"];
    const cases = [
      {
        name: "settled verify pause, commit unresolvable",
        pause: pauseTextOf("verify", ["Source changed: false"], "B", ACCEPT_ITEMS),
        verified: gone("build-plan-verify", { group: 1 }),
        route: "verify",
        step: "build-plan-verify",
        number: 8,
      },
      {
        name: "settled verify pause, no verify row",
        pause: pauseTextOf("verify", ["Source changed: false"], "B", ACCEPT_ITEMS),
        verified: none,
        route: "verify",
        step: "build-plan-verify",
        number: 8,
      },
      {
        name: "settled holistic pause, whole-build commit unresolvable",
        pause: pauseTextOf("holistic", ["Source changed: false"], "B", ACCEPT_ITEMS),
        verified: gone("build-plan-verify-holistic"),
        route: "holistic",
        step: "build-plan-verify-holistic",
        number: 10,
      },
      {
        name: "settled verify pause counted with no Source changed, commit unresolvable",
        pause: pauseTextOf("verify", [], "B", ACCEPT_ITEMS),
        verified: gone("build-plan-verify", { group: 1 }),
        route: "verify",
        step: "build-plan-verify",
        number: 8,
      },
      {
        name: "gate-only verify retry, commit unresolvable",
        pause: pauseTextOf("verify", gateFail, "A", []),
        verified: gone("build-plan-verify", { group: 1 }),
        route: "verify",
        step: "build-plan-verify",
        number: 8,
      },
    ];
    for (const c of cases) {
      const { root, logs } = checkout();
      fs.mkdirSync(path.join(root, "src"));
      fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 1;\n");
      commitAll(root);
      const plan = path.join(root, "docs/plans/202610/7-x-plan.md");
      fs.writeFileSync(plan, recoveryPlan);
      const file = path.join(logs, "build-decision-1-1.md");
      fs.writeFileSync(file, c.pause);
      const status = writeStatus(logs, c.verified());
      const before = [status, plan, file].map((f) => fs.readFileSync(f, "utf-8"));
      const r = await run(["decisions", "route", `--file=${file}`], root);
      expect(r.code, c.name).toBe(0);
      expect(r.json, c.name).toMatchObject({
        route: c.route,
        step: c.step,
        number: c.number,
        subStep: 1,
        ticked: [],
        granted: false,
        recovery: true,
      });
      // No tick, no grant, no write: the saved false header proved nothing.
      expect(
        [status, plan, file].map((f) => fs.readFileSync(f, "utf-8")),
        c.name,
      ).toEqual(before);
    }
  });
});

/** An old-layout settled pause for the recovery cases. */
function pauseTextOf(
  from: string,
  headers: string[],
  loop: string,
  items: Array<[string, string]>,
) {
  return [
    "Status: DECIDED",
    `From: ${from}`,
    "Group: 1",
    ...headers,
    "",
    "**Q1 — Verify loop:** decide the items below instead of another round?",
    "A) Try again — another fix round runs",
    "B) Decide — the questions below are asked instead of another round",
    "Recommended: B) Decide — another round is unlikely to help",
    `Decision: ${loop}`,
    "",
    ...items.flatMap(([title, answer], i) => [
      `**Q${i + 2} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: A) Accept — the caller already caps it",
      `Decision: ${answer}`,
      "",
    ]),
  ].join("\n");
}
const ACCEPT_ITEMS: Array<[string, string]> = [
  ["Task 1 gap", "Accept — minor"],
  ["Task 3 gap", "Accept (assumed) — headless"],
];
const recoveryPlan = [
  "# Plan",
  "",
  "## The work",
  "",
  "<!-- bkit:group 1 start -->",
  "### GROUP 1: Group 1 title",
  "",
  ...[1, 2, 3].flatMap((n) => [
    `<!-- bkit:task ${n} start -->`,
    `- [ ] **TASK ${n}:** Task ${n} title.`,
    "  - **DONE WHEN:** passes",
    "  - **TEST FIRST:**",
    `    - \`src/a.test.ts\` \`case ${n}\` fails on the stub`,
    `<!-- bkit:task ${n} end -->`,
    "",
  ]),
  "<!-- bkit:group 1 end -->",
  "",
].join("\n");

describe("bkit decisions counts --loop for the debug fix and soak loops", () => {
  const debugRow = (step: string, n: number, extra: Record<string, unknown> = {}) => ({
    type: "step-done",
    workflow: "debug",
    step,
    status: "DONE",
    at: `2026-10-01T00:${String(10 + n).padStart(2, "0")}:00Z`,
    artifacts: [],
    parentSha: "a".repeat(40),
    ...extra,
  });
  /** A debug status log whose test rounds ended at `counts` failures, a fix step between rounds. */
  function debugStatus(fixStep: string, counts: number[]) {
    const { root, logs } = checkout();
    const status = path.join(logs, "status.jsonl");
    const rows = counts.flatMap((c, i) => [
      debugRow("debug-run-tests", 2 * i, { failures: c, verdict: "FAIL" }),
      debugRow(fixStep, 2 * i + 1),
    ]);
    fs.writeFileSync(
      status,
      [{ type: "workflow-started", workflow: "debug", at: "2026-10-01T00:00:00Z" }, ...rows]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );
    return { root, status };
  }
  const FIX_STEP = { fix: "debug-failure-remediate", soak: "debug-failure-soak" } as const;
  const countsFor = (
    f: { root: string; status: string },
    loop: string,
    attempt: string,
    max: string,
  ) =>
    run(
      [
        "decisions",
        "counts",
        `--loop=${loop}`,
        `--file=${f.status}`,
        `--attempt=${attempt}`,
        `--max=${max}`,
      ],
      f.root,
    );
  const said = (json: { show?: unknown }) => JSON.stringify(json.show);

  it("decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse", async () => {
    for (const loop of ["fix", "soak"] as const) {
      // Closing progress: the failures fell, so the loop goes on without asking, even at attempt = max.
      const closing = debugStatus(FIX_STEP[loop], [5, 2]);
      const bytes = fs.readFileSync(closing.status, "utf-8");
      for (const attempt of ["1", "2"]) {
        const r = await countsFor(closing, loop, attempt, "2");
        expect(r.code, `${loop} ${attempt}`).toBe(0);
        expect(r.json, `${loop} ${attempt}`).toMatchObject({ askNow: false });
      }
      // The loop question is composed, never recorded as a counts row.
      expect(fs.readFileSync(closing.status, "utf-8")).toBe(bytes);

      // Stuck and worse rounds ask, with Stop first and no strategy line anywhere.
      for (const counts of [
        [4, 4],
        [2, 5],
      ]) {
        const asked = debugStatus(FIX_STEP[loop], counts);
        const r = await countsFor(asked, loop, "2", "2");
        expect(r.code, `${loop} ${counts}`).toBe(0);
        expect(r.json, `${loop} ${counts}`).toMatchObject({
          askNow: true,
          options: ["Stop", "Try again"],
        });
        const shown = said(r.json);
        expect(shown).toContain(`debug ${loop}: attempt 2 of 2`);
        expect(shown).toContain(`**Q1 — ${loop.charAt(0).toUpperCase()}${loop.slice(1)}:**`);
        expect(shown).toContain(
          "A) Stop — the run ends here with a handover; the next run resumes here",
        );
        expect(shown).toContain("B) Try again — one more attempt runs");
        expect(shown).toContain("Default if unanswered: the run waits for you");
        expect(shown).not.toMatch(/Strategy/i);
        expect(shown).not.toMatch(/STANDARD|PIVOT|FINAL/);
        expect(shown.indexOf("A) Stop")).toBeLessThan(shown.indexOf("B) Try again"));
      }
    }

    // A bad --attempt or --max is refused with exit 2 and the status log is not touched.
    const f = debugStatus(FIX_STEP.fix, [4, 4]);
    const bytes = fs.readFileSync(f.status, "utf-8");
    for (const bad of ["", "0", "-1", "1.5", "two"]) {
      for (const [attempt, max] of [
        [bad, "2"],
        ["2", bad],
      ]) {
        const r = await countsFor(f, "fix", attempt, max);
        expect(r.code, `attempt=${attempt} max=${max}`).toBe(2);
        expect(fs.readFileSync(f.status, "utf-8")).toBe(bytes);
      }
    }
  });

  it("decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max", async () => {
    const f = debugStatus(FIX_STEP.soak, [4, 4]);
    const starting = await countsFor(f, "soak", "1", "2");
    expect(starting.code).toBe(0);
    expect(starting.json).toMatchObject({ askNow: true });
    expect(said(starting.json)).toContain("**Q1 — Soak:** The fix attempts are used up.");
    expect(said(starting.json)).toContain("starting soak (a slower, step-by-step investigation)");
    expect(said(starting.json)).not.toContain("The soak attempts are used up");

    // attempt = max is a round that may still run: the plain question, not the used-up one.
    const atMax = await countsFor(f, "soak", "2", "2");
    expect(atMax.json).toMatchObject({ askNow: true });
    expect(said(atMax.json)).toContain("Stop here instead of trying again?");
    expect(said(atMax.json)).not.toContain("used up");
    expect(said(atMax.json)).toContain(
      "Recommended: A) Stop — step 6: the attempts so far have not brought the failures down through a code change",
    );

    // attempt > max: the limit refused a round, so the soak attempts are used up.
    const over = await countsFor(f, "soak", "3", "2");
    expect(over.json).toMatchObject({ askNow: true });
    expect(said(over.json)).toContain("**Q1 — Soak:** The soak attempts are used up.");
    expect(said(over.json)).toContain("Stop here instead of trying one more set of attempts?");
    expect(said(over.json)).toContain(
      "Recommended: A) Stop — step 3: the attempts set aside for this are used up",
    );
  });

  it("decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly", async () => {
    const { root, logs } = checkout();
    const status = path.join(logs, "status.jsonl");
    fs.writeFileSync(
      status,
      [
        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
        {
          type: "step-done",
          workflow: "build",
          step: "build-plan-verify",
          status: "DONE",
          at: "2026-10-01T00:10:00Z",
          parentSha: "a".repeat(40),
          artifacts: [],
          group: 1,
          attempt: 1,
          verdict: "FAIL",
          failures: 4,
        },
        {
          type: "step-done",
          workflow: "build",
          step: "build-plan-verify",
          status: "DONE",
          at: "2026-10-01T00:20:00Z",
          parentSha: "a".repeat(40),
          artifacts: [],
          group: 1,
          attempt: 2,
          verdict: "FAIL",
          failures: 4,
        },
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );
    const out = path.join(logs, "build-decision-verify-1-2.md");
    fs.writeFileSync(
      out,
      [
        "Question: VERIFY_GAPS",
        "From: verify",
        "Pause step: 8",
        "Plan: docs/plans/202610/7-x-plan.md",
        "Group: 1",
        "Verify attempt: 2",
        "",
        "**Q2 — Verify gap:** Keep it?",
        "A) Accept — the item is recorded as accepted and the build moves on",
        "B) Fix now — one more fix round runs before the build moves on",
        "Recommended: A) Accept — step 1: already handled",
        "Default if unanswered: A) Accept",
        "",
      ].join("\n"),
    );

    const counted = await run(
      [
        "decisions",
        "counts",
        `--decision=${out}`,
        "--loop=verify",
        `--file=${status}`,
        "--group=1",
        "--attempt=2",
        "--max=2",
      ],
      root,
    );
    expect(counted.code).toBe(0);
    const rows = fs
      .readFileSync(status, "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    const countsEntry = rows.find((r) => r.type === "decision-counts") as {
      loop?: { progress?: Record<string, unknown> };
    };
    expect(countsEntry?.loop?.progress).toBeDefined();
    expect("lastStrategy" in countsEntry.loop!.progress!).toBe(false);
    expect("nextStrategy" in countsEntry.loop!.progress!).toBe(false);
    expect("finalSpent" in countsEntry.loop!.progress!).toBe(false);
    const shown = (counted.json.show as string[]).join("\n");
    expect(shown).toContain("## Progress");
    expect(shown).not.toContain("Strategy:");

    // Legacy decision-counts rows carrying strategy fields still render cleanly without a Strategy: line.
    const legacy = checkout();
    const legacyDecision = path.join(legacy.logs, "build-decision-verify-1-3.md");
    fs.writeFileSync(
      legacyDecision,
      [
        "Question: VERIFY_GAPS",
        "From: verify",
        "Pause step: 8",
        "Plan: docs/plans/202610/7-x-plan.md",
        "Group: 1",
        "Verify attempt: 2",
        "",
        "**Q2 — Legacy check:** Accept legacy row?",
        "A) Accept — the item is recorded as accepted and the build moves on",
        "B) Fix now — one more fix round runs before the build moves on",
        "Recommended: A) Accept — step 1: already handled",
        "Default if unanswered: A) Accept",
        "",
      ].join("\n"),
    );
    fs.writeFileSync(
      path.join(legacy.logs, "status.jsonl"),
      [
        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
        {
          type: "decision-counts",
          at: "2026-10-01T00:25:00Z",
          file: path.relative(legacy.root, legacyDecision),
          loop: {
            title: "Verify",
            question: "decide the items below instead of another round? No progress.",
            options: ["Try again", "Decide"],
            recommended: "Decide",
            reason: "no progress",
            step: 3,
            attempt: 2,
            max: 2,
            progress: {
              problems: "4 → 4",
              codeChanged: false,
              lastStrategy: "PIVOT",
              nextStrategy: "FINAL",
              finalSpent: true,
              minutesPerRound: 10,
              trend: "stuck",
            },
          },
        },
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );
    const checked = await run(["decisions", "check", `--file=${legacyDecision}`], legacy.root);
    expect(checked.code).toBe(0);
    const legacyShown = (checked.json.show as string[]).join("\n");
    expect(legacyShown).toContain("## Progress");
    expect(legacyShown).not.toContain("Strategy:");
  });

  it("decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round", async () => {
    const repo = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-soak-stuck-"));
    dirs.push(repo);
    const sh = (...a: string[]) =>
      spawnSync("git", a, {
        cwd: repo,
        encoding: "utf-8",
      }).stdout.trim();
    sh("init", "-q");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "r1");
    const sha1 = sh("rev-parse", "HEAD");
    fs.writeFileSync(path.join(repo, "src.ts"), "export const v = 1;\n");
    sh("add", "-A");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "r2-src");
    const sha2 = sh("rev-parse", "HEAD");
    const logs = path.join(repo, "docs", "plans", "202610", "logs", "1-x");
    fs.mkdirSync(logs, { recursive: true });
    fs.writeFileSync(path.join(logs, "note.md"), "blocked retry log only\n");
    sh("add", "-A");
    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "r3-log-only");
    const sha3 = sh("rev-parse", "HEAD");
    const status = path.join(logs, "status.jsonl");
    fs.writeFileSync(
      status,
      [
        { type: "workflow-started", workflow: "debug", at: "2026-10-01T00:00:00Z" },
        debugRow("debug-run-tests", 0, { failures: 5, verdict: "FAIL", parentSha: sha1 }),
        debugRow(FIX_STEP.fix, 1, { parentSha: sha1 }),
        debugRow("debug-run-tests", 2, { failures: 2, verdict: "FAIL", parentSha: sha2 }),
        debugRow(FIX_STEP.fix, 3, { parentSha: sha2 }),
        debugRow("debug-run-tests", 4, { failures: 2, verdict: "FAIL", parentSha: sha3 }),
      ]
        .map((r) => JSON.stringify(r))
        .join("\n") + "\n",
    );

    const r = await countsFor({ root: repo, status }, "soak", "1", "2");
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      askNow: true,
      trend: "stuck",
    });
    expect(String(r.json.trendLine)).toMatch(/no source code changed/i);
    expect(said(r.json)).toContain("**Q1 — Soak:**");
  });
});

describe("decisions route — UNSETTLED and CHECK_HARM", () => {
  function setupChallengePause(opts: {
    question: "UNSETTLED" | "CHECK_HARM";
    from: "summary" | "challenge";
    items: Array<{ title: string; body: string; options: string[] }>;
    answers: Array<{ q: number; by: "owner" | "worker"; answer: string }>;
  }) {
    const { root, logs } = checkout();
    const sha = spawnSync(
      "git",
      ["-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "init"],
      { cwd: root },
    );
    expect(sha.status).toBe(0);
    const head = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: root,
      encoding: "utf-8",
    }).stdout.trim();
    const status = path.join(logs, "status.jsonl");
    const initRows = [
      {
        type: "workflow-started",
        workflow: "build",
        at: "2026-10-01T00:00:00Z",
        limits: { "build.challenge": { ask: false, max: 2 } },
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-10-01T00:01:00Z",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        failures: 0,
        parentSha: head,
        artifacts: [],
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-plan-tasks",
        status: "DONE",
        at: "2026-10-01T00:02:00Z",
        group: 2,
        verdict: "PASS",
        failures: 0,
        parentSha: head,
        artifacts: [],
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-10-01T00:03:00Z",
        attempt: 2,
        round: 2,
        verdict: "CONCERNS",
        failures: 0,
        parentSha: head,
        artifacts: [],
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-run-tests",
        status: "DONE",
        at: "2026-10-01T00:04:00Z",
        attempt: 1,
        verdict: "PASS",
        failures: 0,
        parentSha: head,
        artifacts: [],
      },
    ];
    fs.writeFileSync(status, initRows.map((r) => JSON.stringify(r)).join("\n") + "\n");

    const file = path.join(logs, "build-decision-1-1.md");
    const lines = [
      `Question: ${opts.question}`,
      `From: ${opts.from}`,
      "",
      ...opts.items.flatMap((item, idx) => [
        `**Q${idx + 1} — ${item.title}:** ${item.body}`,
        ...item.options,
        "Default if unanswered: the run waits for you",
        "",
      ]),
    ];
    fs.writeFileSync(file, lines.join("\n"));

    return { root, status, file };
  }

  async function countAndAnswer(
    root: string,
    status: string,
    file: string,
    answers: Array<{ q: number; by: "owner" | "worker"; answer: string }>,
  ) {
    const counted = await run(["decisions", "counts", `--decision=${file}`], root);
    expect(counted.code, counted.err).toBe(0);
    const named = (
      JSON.parse(fs.readFileSync(status, "utf-8").trim().split("\n").at(-1)!) as { file: string }
    ).file;
    for (const a of answers) {
      fs.appendFileSync(
        status,
        `${JSON.stringify({
          type: "decision-answer",
          workflow: "build",
          at: "2026-10-01T00:05:00Z",
          file: named,
          q: a.q,
          by: a.by,
          answer: a.answer,
        })}\n`,
      );
    }
  }

  const readAllowances = (status: string) =>
    fs
      .readFileSync(status, "utf-8")
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>)
      .filter((r) => r.type === "allowance-granted");

  const unsettledItems = [
    {
      title: "Task 3 C1-1 [src/a.ts:10]",
      body: "HIGH finding still unsettled after round 2.",
      options: ["A) Try again — grant more challenge rounds", "B) Stop — end the build here"],
    },
    {
      title: "Task 4 C1-2 [src/b.ts:20]",
      body: "CRITICAL finding still unsettled after round 2.",
      options: ["A) Try again — grant more challenge rounds", "B) Stop — end the build here"],
    },
  ];

  it("decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED", async () => {
    const { root, status, file } = setupChallengePause({
      question: "UNSETTLED",
      from: "summary",
      items: unsettledItems,
      answers: [],
    });
    await countAndAnswer(root, status, file, [
      { q: 1, by: "owner", answer: "Try again — grant more challenge rounds" },
      { q: 2, by: "owner", answer: "Try again — grant more challenge rounds" },
    ]);

    const r = await run(["decisions", "route", `--file=${file}`], root);
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      granted: true,
      step: "build-challenge",
      number: 11,
      challengeRound: 3,
      challengeDone: false,
    });
    const grants = readAllowances(status);
    expect(grants).toHaveLength(1);
    expect(grants[0]).toMatchObject({
      type: "allowance-granted",
      workflow: "build",
      point: "build.challenge",
      value: 2,
    });
  });

  it("decisions route routes to stop on UNSETTLED Stop and grants nothing headless", async () => {
    // Owner answers Stop on one item -> stop, no allowance granted.
    const ownerStop = setupChallengePause({
      question: "UNSETTLED",
      from: "summary",
      items: unsettledItems,
      answers: [],
    });
    await countAndAnswer(ownerStop.root, ownerStop.status, ownerStop.file, [
      { q: 1, by: "owner", answer: "Try again — grant more challenge rounds" },
      { q: 2, by: "owner", answer: "Stop — end the build here" },
    ]);
    const stopRes = await run(["decisions", "route", `--file=${ownerStop.file}`], ownerStop.root);
    expect(stopRes.code, stopRes.err).toBe(0);
    expect(stopRes.json).toMatchObject({
      route: "stop",
      granted: false,
    });
    expect(readAllowances(ownerStop.status)).toHaveLength(0);

    // Headless answers Try again on all items -> still stop, no allowance granted.
    const headlessTry = setupChallengePause({
      question: "UNSETTLED",
      from: "summary",
      items: unsettledItems,
      answers: [],
    });
    await countAndAnswer(headlessTry.root, headlessTry.status, headlessTry.file, [
      { q: 1, by: "worker", answer: "Try again — grant more challenge rounds" },
      { q: 2, by: "worker", answer: "Try again — grant more challenge rounds" },
    ]);
    const headlessRes = await run(
      ["decisions", "route", `--file=${headlessTry.file}`],
      headlessTry.root,
    );
    expect(headlessRes.code, headlessRes.err).toBe(0);
    expect(headlessRes.json).toMatchObject({
      route: "stop",
      granted: false,
    });
    expect(readAllowances(headlessTry.status)).toHaveLength(0);
  });

  it("decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop", async () => {
    const harmItems = [
      {
        title: "C1-1 [src/a.ts:10]",
        body: "Reproducing check may modify external state. Run it?",
        options: [
          "A) Run check — run the command",
          "B) Skip check — leave unsettled",
          "C) Stop — end the build here",
        ],
      },
    ];

    const runCheck = setupChallengePause({
      question: "CHECK_HARM",
      from: "challenge",
      items: harmItems,
      answers: [],
    });
    await countAndAnswer(runCheck.root, runCheck.status, runCheck.file, [
      { q: 1, by: "owner", answer: "Run check — run the command" },
    ]);
    const runRes = await run(["decisions", "route", `--file=${runCheck.file}`], runCheck.root);
    expect(runRes.code, runRes.err).toBe(0);
    expect(runRes.json).toMatchObject({
      step: "build-challenge",
      number: 11,
    });

    const skipCheck = setupChallengePause({
      question: "CHECK_HARM",
      from: "challenge",
      items: harmItems,
      answers: [],
    });
    await countAndAnswer(skipCheck.root, skipCheck.status, skipCheck.file, [
      { q: 1, by: "owner", answer: "Skip check — leave unsettled" },
    ]);
    const skipRes = await run(["decisions", "route", `--file=${skipCheck.file}`], skipCheck.root);
    expect(skipRes.code, skipRes.err).toBe(0);
    expect(skipRes.json).toMatchObject({
      step: "build-challenge",
      number: 11,
    });

    const stopCheck = setupChallengePause({
      question: "CHECK_HARM",
      from: "challenge",
      items: harmItems,
      answers: [],
    });
    await countAndAnswer(stopCheck.root, stopCheck.status, stopCheck.file, [
      { q: 1, by: "owner", answer: "Stop — end the build here" },
    ]);
    const stopRes = await run(["decisions", "route", `--file=${stopCheck.file}`], stopCheck.root);
    expect(stopRes.code, stopRes.err).toBe(0);
    expect(stopRes.json).toMatchObject({
      route: "stop",
    });
  });

  it("decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5", async () => {
    const harmItems = [
      {
        title: "C1-1 [src/a.ts:10]",
        body: "Reproducing check may modify external state. Run it?",
        options: [
          "A) Run check — run the command",
          "B) Skip check — leave unsettled",
          "C) Stop — end the build here",
        ],
      },
    ];
    for (const answer of ["Run check — run the command", "Skip check — leave unsettled"]) {
      const pause = setupChallengePause({
        question: "CHECK_HARM",
        from: "challenge",
        items: harmItems,
        answers: [],
      });
      await countAndAnswer(pause.root, pause.status, pause.file, [{ q: 1, by: "owner", answer }]);
      const res = await run(["decisions", "route", `--file=${pause.file}`], pause.root);
      expect(res.code, res.err).toBe(0);
      expect(res.json).toMatchObject({
        step: "build-challenge",
        number: 11,
        subStep: 5,
        route: "challenge",
      });
    }
  });

  it("decisions route follows the owner's recorded answer in a headless run", async () => {
    const answered = async (
      question: "UNSETTLED" | "CHECK_HARM",
      from: "summary" | "challenge",
      items: Array<{ title: string; body: string; options: string[] }>,
      answer: string,
    ) => {
      const pause = setupChallengePause({
        question,
        from,
        items,
        answers: [],
      });
      await countAndAnswer(
        pause.root,
        pause.status,
        pause.file,
        items.map((_, i) => ({ q: i + 1, by: "owner" as const, answer })),
      );
      process.env.BKIT_RUNTIME = "GITHUB_ACTION";
      const res = await run(["decisions", "route", `--file=${pause.file}`], pause.root);
      expect(res.code, res.err).toBe(0);
      return { json: res.json, status: pause.status };
    };

    const tryAgain = await answered(
      "UNSETTLED",
      "summary",
      unsettledItems,
      "Try again — grant more challenge rounds",
    );
    expect(tryAgain.json).toMatchObject({
      route: "challenge",
      step: "build-challenge",
      granted: true,
      challengeRound: 3,
      challengeDone: false,
    });
    expect(readAllowances(tryAgain.status)).toHaveLength(1);

    const harm = {
      title: "C1-1 [src/a.ts:10]",
      body: "Reproducing check may modify external state. Run it?",
      options: [
        "A) Run check — run the command",
        "B) Skip check — leave unsettled",
        "C) Stop — end the build here",
      ],
    };
    for (const answer of ["Run check — run the command", "Skip check — leave unsettled"])
      expect((await answered("CHECK_HARM", "challenge", [harm], answer)).json).toMatchObject({
        route: "challenge",
        step: "build-challenge",
        subStep: 5,
      });
    expect(
      (await answered("CHECK_HARM", "challenge", [harm], "Stop — end the build here")).json,
    ).toMatchObject({
      route: "stop",
      step: null,
    });
  });

  it("decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED", async () => {
    const harmItems = [
      {
        title: "C1-1 [src/a.ts:10]",
        body: "Reproducing check may modify external state. Run it?",
        options: [
          "A) Run check — run the command",
          "B) Skip check — leave unsettled",
          "C) Stop — end the build here",
        ],
      },
    ];

    // 1. CHECK_HARM answered by headless in a non-headless checkout must route to stop.
    const headlessHarm = setupChallengePause({
      question: "CHECK_HARM",
      from: "challenge",
      items: harmItems,
      answers: [],
    });
    await countAndAnswer(headlessHarm.root, headlessHarm.status, headlessHarm.file, [
      { q: 1, by: "worker", answer: "Run check — run the command" },
    ]);
    const routeRes = await run(
      ["decisions", "route", `--file=${headlessHarm.file}`],
      headlessHarm.root,
    );
    expect(routeRes.code, routeRes.err).toBe(0);
    expect(routeRes.json).toMatchObject({
      route: "stop",
    });

    // 2. decisions check refuses a non-none Recommended option on CHECK_HARM and UNSETTLED.
    for (const [question, from, optA] of [
      ["CHECK_HARM", "challenge", "Run check — run the command"],
      ["UNSETTLED", "summary", "Try again — grant more challenge rounds"],
    ] as const) {
      const recPause = setupChallengePause({
        question,
        from,
        items: [],
        answers: [],
      });
      fs.writeFileSync(
        recPause.file,
        [
          `Question: ${question}`,
          `From: ${from}`,
          "",
          "**Q1 — C1-1 [src/a.ts:10]:** Needs owner decision.",
          `A) ${optA}`,
          "B) Stop — end the build here",
          `Recommended: A) ${optA}`,
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      );
      const counted = await run(
        ["decisions", "counts", `--decision=${recPause.file}`],
        recPause.root,
      );
      expect(counted.code, counted.err).toBe(0);
      const checked = await run(["decisions", "check", `--file=${recPause.file}`], recPause.root);
      expect(checked.code, `${question} with Recommended option should fail`).not.toBe(0);
    }

    // 3. decisions check refuses an Accept option on CHECK_HARM and UNSETTLED.
    for (const [question, from] of [
      ["CHECK_HARM", "challenge"],
      ["UNSETTLED", "summary"],
    ] as const) {
      const acceptPause = setupChallengePause({
        question,
        from,
        items: [],
        answers: [],
      });
      fs.writeFileSync(
        acceptPause.file,
        [
          `Question: ${question}`,
          `From: ${from}`,
          "",
          "**Q1 — C1-1 [src/a.ts:10]:** Needs owner decision.",
          "A) Accept — accept the finding",
          "B) Stop — end the build here",
          "Recommended: none — hard blocker requires owner decision",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      );
      const counted = await run(
        ["decisions", "counts", `--decision=${acceptPause.file}`],
        acceptPause.root,
      );
      expect(counted.code, counted.err).toBe(0);
      const checked = await run(
        ["decisions", "check", `--file=${acceptPause.file}`],
        acceptPause.root,
      );
      expect(checked.code, `${question} with Accept option should fail`).not.toBe(0);
    }
  });

  it("decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted", async () => {
    const { root, status, file } = setupChallengePause({
      question: "UNSETTLED",
      from: "summary",
      items: unsettledItems,
      answers: [],
    });
    await countAndAnswer(root, status, file, [
      { q: 1, by: "owner", answer: "Try again — grant more challenge rounds" },
      { q: 2, by: "owner", answer: "Try again — grant more challenge rounds" },
    ]);

    const first = await run(["decisions", "route", `--file=${file}`], root);
    expect(first.code, first.err).toBe(0);
    expect(first.json).toMatchObject({
      route: "challenge",
      step: "build-challenge",
      number: 11,
      subStep: 1,
      granted: true,
      challengeRound: 3,
      challengeDone: false,
    });
    expect(readAllowances(status)).toHaveLength(1);

    const second = await run(["decisions", "route", `--file=${file}`], root);
    expect(second.code, second.err).toBe(0);
    expect(second.json).toMatchObject({
      route: "challenge",
      step: "build-challenge",
      number: 11,
      subStep: 1,
      granted: false,
      challengeRound: 3,
      challengeDone: false,
    });
    expect(readAllowances(status)).toHaveLength(1);
  });

  it("decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner", async () => {
    const {
      root,
      status,
      file: ownerPause,
    } = setupChallengePause({
      question: "UNSETTLED",
      from: "summary",
      items: unsettledItems,
      answers: [],
    });
    // First pause in status.jsonl has full owner Try again approval (satisfies continuedByOwner).
    await countAndAnswer(root, status, ownerPause, [
      { q: 1, by: "owner", answer: "Try again — grant more challenge rounds" },
      { q: 2, by: "owner", answer: "Try again — grant more challenge rounds" },
    ]);

    // Second UNSETTLED pause is answered by headless (not owner).
    const routedPause = path.join(path.dirname(ownerPause), "build-decision-1-2.md");
    fs.writeFileSync(
      routedPause,
      [
        "Question: UNSETTLED",
        "From: summary",
        "",
        ...unsettledItems.flatMap((item, idx) => [
          `**Q${idx + 1} — ${item.title}:** ${item.body}`,
          ...item.options,
          "Default if unanswered: the run waits for you",
          "",
        ]),
      ].join("\n"),
    );
    await countAndAnswer(root, status, routedPause, [
      { q: 1, by: "worker", answer: "Try again — grant more challenge rounds" },
      { q: 2, by: "worker", answer: "Try again — grant more challenge rounds" },
    ]);

    const r = await run(["decisions", "route", `--file=${routedPause}`], root);
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      route: "stop",
      granted: false,
    });
    expect(readAllowances(status)).toHaveLength(0);
  });

  it.each([
    [
      "UNSETTLED",
      "summary",
      unsettledItems.slice(0, 1),
      "Try again — grant more challenge rounds",
      "workflow:build.unsettled",
    ],
    [
      "CHECK_HARM",
      "challenge",
      [
        {
          title: "C1-1 [src/a.ts:10]",
          body: "Reproducing check may modify external state. Run it?",
          options: [
            "A) Run check — run the command",
            "B) Skip check — leave unsettled",
            "C) Stop — end the build here",
          ],
        },
      ],
      "Run check — run the command",
      "workflow:build.check-harm",
    ],
  ])(
    "apply --by=manager refuses an owner-only pause and route still waits for the owner",
    async (question, from, items, answer, point) => {
      const f = setupChallengePause({
        question: question as "UNSETTLED" | "CHECK_HARM",
        from: from as "summary" | "challenge",
        items,
        answers: [],
      });
      const run1 = path.join(f.root, ".git", "bkit-outbox", "manage", "1");
      fs.mkdirSync(run1, { recursive: true });
      fs.writeFileSync(path.join(run1, "active"), "7-x\n");
      await countAndAnswer(f.root, f.status, f.file, []);

      const applied = await run(
        [
          "decisions",
          "apply",
          "--by=manager",
          `--file=${f.file}`,
          "--answer=Q1=A",
          "--step=1",
          "--reason=nothing blocks it",
        ],
        f.root,
      );
      expect(applied.code).toBe(7);
      const said = `${JSON.stringify(applied.json)}${applied.err}`;
      expect(said).toContain(point);
      expect(said).toContain("Q1");
      expect(fs.readFileSync(f.status, "utf-8")).not.toContain('"by":"manager"');

      // A manager row that reached the log anyway never continues the pause.
      fs.appendFileSync(
        f.status,
        `${JSON.stringify({
          type: "decision-answer",
          workflow: "build",
          at: "2026-10-01T00:06:00Z",
          file: path.relative(f.root, f.file),
          q: 1,
          by: "manager",
          why: "managed-run",
          answer,
        })}\n`,
      );
      const routed = await run(["decisions", "route", `--file=${f.file}`], f.root);
      expect(routed.json?.step).not.toBe("build-challenge");
      expect(routed.json?.granted).not.toBe(true);
      expect(readAllowances(f.status)).toHaveLength(0);
    },
  );
});

describe("From: plan Decision Pause routing and deferral", () => {
  function planReviewPause() {
    // A headless run takes the recommendation at `build.plan`, whatever the attended default asks.
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    const { root, logs } = checkout();
    const out = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      out,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        "",
        "**Q1 — Plan review:** Review the implementation plan before building?",
        "A) Accept — build from this plan",
        "B) Stop — pause so you can edit the plan first",
        "Recommended: A) Accept — step 5: build never blocks on a plan review",
        "Default if unanswered: Accept (assumed) and continue",
        "",
      ].join("\n"),
      "utf-8",
    );
    seedStatus(logs);
    return { root, logs, out };
  }

  it("routes a settled From: plan pause to build-plan-current", async () => {
    const { root, out } = planReviewPause();
    expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
    expect(
      (
        await run(
          ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${out}`],
          root,
        )
      ).code,
    ).toBe(0);

    const routed = await run(["decisions", "route", `--file=${out}`], root);
    expect(routed.code).toBe(0);
    expect(routed.json).toMatchObject({
      route: "plan",
      record: "plan",
      step: "build-plan-current",
      number: 5,
      subStep: 1,
    });
  });

  it("decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision", async () => {
    const { root, out } = planReviewPause();
    expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
    expect(
      (
        await run(
          ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${out}`],
          root,
        )
      ).code,
    ).toBe(0);

    const before = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], root);
    expect(before.code).toBe(0);
    expect(before.json.count).toBe(1);
    expect(before.json.items[0]).toMatchObject({
      q: 1,
      title: "Plan review",
      state: "pending",
    });

    const deferred = await run(
      ["decisions", "pending", "--fid=7-x", "--month=202610", "--defer"],
      root,
    );
    expect(deferred.code).toBe(0);
    expect(deferred.json.deferred).toHaveLength(1);
    const rows = fs
      .readFileSync(path.join(root, "docs/deferrals.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line) as { kind: string; reason: string; status: string });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      kind: "deferral",
      reason: "needs-decision",
      status: "OPEN",
    });

    const after = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], root);
    expect(after.code).toBe(0);
    expect(after.json.count).toBe(0);
  });

  it("refuses to route a From: plan pause answered Stop", async () => {
    const { root, out } = planReviewPause();
    expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
    expect(
      (await run(["decisions", "apply", "--by=owner", `--file=${out}`, "--answer=Q1=B"], root))
        .code,
    ).toBe(0);

    const routed = await run(["decisions", "route", `--file=${out}`], root);
    expect(routed.code).toBe(6);
    expect(routed.json.route).toBeNull();
    expect(routed.json.problem).toMatch(/stop/i);
  });

  it("decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause", async () => {
    const { root, logs, out: firstOut } = planReviewPause();
    expect((await run(["decisions", "counts", `--decision=${firstOut}`], root)).code).toBe(0);
    expect(
      (
        await run(
          ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${firstOut}`],
          root,
        )
      ).code,
    ).toBe(0);

    const secondOut = path.join(logs, "build-decision-2-1.md");
    fs.writeFileSync(secondOut, fs.readFileSync(firstOut, "utf-8"), "utf-8");
    expect((await run(["decisions", "counts", `--decision=${secondOut}`], root)).code).toBe(0);
    expect(
      (
        await run(
          ["decisions", "apply", "--by=owner", `--file=${secondOut}`, "--answer=Q1=A"],
          root,
        )
      ).code,
    ).toBe(0);

    const pending = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], root);
    expect(pending.code).toBe(0);
    expect(pending.json.count).toBe(0);
    expect(pending.json.items).toEqual([]);

    const deferred = await run(
      ["decisions", "pending", "--fid=7-x", "--month=202610", "--defer"],
      root,
    );
    expect(deferred.code).toBe(0);
    expect(deferred.json.deferred).toEqual([]);
    expect(fs.existsSync(path.join(root, "docs/deferrals.jsonl"))).toBe(false);
  });

  it("decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl", async () => {
    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-wt-")));
    dirs.push(base);
    const repo = path.join(base, "main-repo");
    const wt = path.join(base, "external-wt");
    fs.mkdirSync(repo, { recursive: true });
    const gitExec = (args: string[], cwd = repo) => {
      const r = spawnSync("git", args, { cwd, encoding: "utf-8" });
      expect(r.status).toBe(0);
    };
    gitExec(["init", "-q", "-b", "main"]);
    gitExec(["config", "user.email", "test@example.com"]);
    gitExec(["config", "user.name", "Test"]);
    fs.writeFileSync(path.join(repo, "README.md"), "# repo\n");
    gitExec(["add", "README.md"]);
    gitExec(["commit", "-q", "-m", "init"]);
    gitExec(["worktree", "add", "-q", "-b", "feat/ext-wt", wt]);

    const relDir = "docs/plans/202612/logs/909-ext-wt";
    const wtLogs = path.join(wt, relDir);
    fs.mkdirSync(wtLogs, { recursive: true });
    const wtDecision = path.join(wtLogs, "build-decision-1-1.md");
    fs.writeFileSync(
      wtDecision,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        "",
        "**Q1 — Plan review:** Review the implementation plan before building?",
        "A) Accept — build from this plan",
        "B) Stop — pause so you can edit the plan first",
        "Recommended: A) Accept — step 5: build never blocks on a plan review",
        "Default if unanswered: Accept (assumed) and continue",
        "",
      ].join("\n"),
      "utf-8",
    );
    seedStatus(wtLogs);
    expect((await run(["decisions", "counts", `--decision=${wtDecision}`], wt)).code).toBe(0);

    // Run from the main checkout targeting the external worktree decision file.
    const applied = await run(
      ["decisions", "apply", "--by=owner", `--file=${wtDecision}`, "--answer=Q1=A"],
      repo,
    );
    expect(applied.code).toBe(0);

    const rows = fs
      .readFileSync(path.join(wtLogs, "status.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line) as { type: string; by?: string; file?: string });
    const ownerRow = rows.at(-1);
    expect(ownerRow).toMatchObject({
      type: "decision-answer",
      by: "owner",
      file: `${relDir}/build-decision-1-1.md`,
    });
    expect(ownerRow?.file).not.toContain("..");
    expect(ownerRow?.file).not.toContain("external-wt");
  });

  it("decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop", async () => {
    const { root, out } = planReviewPause();
    expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
    expect(
      (
        await run(
          ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${out}`],
          root,
        )
      ).code,
    ).toBe(0);
    expect(
      (await run(["decisions", "apply", "--by=owner", `--file=${out}`, "--answer=Q1=B"], root))
        .code,
    ).toBe(0);

    const pending = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], root);
    expect(pending.code).toBe(0);
    expect(pending.json.count).toBe(1);
    expect(pending.json.items[0]).toMatchObject({
      q: 1,
      title: "Plan review",
    });

    const deferred = await run(
      ["decisions", "pending", "--fid=7-x", "--month=202610", "--defer"],
      root,
    );
    expect(deferred.code).toBe(0);
    expect(deferred.json.deferred).toHaveLength(1);
    const rows = fs
      .readFileSync(path.join(root, "docs/deferrals.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line) as { kind: string; reason: string; status: string });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      kind: "deferral",
      reason: "needs-decision",
      status: "OPEN",
    });
  });

  it("refuses to route a From: plan pause answered Reject or marked rejected", async () => {
    // 1. Q1 answered B) Reject (non-Accept, non-Stop)
    {
      const { root, logs } = checkout();
      const out = path.join(logs, "build-decision-1-1.md");
      fs.writeFileSync(
        out,
        [
          "Question: PLAN_REVIEW",
          "From: plan",
          "",
          "**Q1 — Plan review:** Review the implementation plan before building?",
          "A) Accept — build from this plan",
          "B) Reject — do not build from this plan",
          "Recommended: A) Accept — step 5: build never blocks on a plan review",
          "Default if unanswered: Accept (assumed) and continue",
          "",
        ].join("\n"),
        "utf-8",
      );
      seedStatus(logs);
      expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
      expect(
        (await run(["decisions", "apply", "--by=owner", `--file=${out}`, "--answer=Q1=B"], root))
          .code,
      ).toBe(0);

      const routed = await run(["decisions", "route", `--file=${out}`], root);
      expect(routed.code).toBe(EXIT_BAD_DECISION);
    }

    // 2. Q1 marked rejected: true via --reject over an assumed Accept
    {
      const { root, out } = planReviewPause();
      expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
      expect(
        (
          await run(
            ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${out}`],
            root,
          )
        ).code,
      ).toBe(0);
      const reasonFile = path.join(path.dirname(out), "reject-reason.md");
      fs.writeFileSync(reasonFile, "plan needs rework\n");
      expect(
        (
          await run(
            [
              "decisions",
              "apply",
              "--by=owner",
              `--file=${out}`,
              "--q=1",
              "--reject",
              `--reason-file=${reasonFile}`,
            ],
            root,
          )
        ).code,
      ).toBe(0);

      const routed = await run(["decisions", "route", `--file=${out}`], root);
      expect(routed.code).toBe(EXIT_BAD_DECISION);
    }
  });

  it("owner --answer=Fix now over an assumed Accept clears assumed without setting rejected: true", async () => {
    const { root, logs } = checkout();
    const out = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      out,
      [
        "Question: CHALLENGE",
        "From: challenge",
        "",
        "**Q1 — Task 9 [src/a.ts:10]:** Accept or fix now?",
        "A) Accept — record accepted and move on",
        "B) Fix now — run a fix round",
        "Recommended: A) Accept — step 5: low risk",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n"),
      "utf-8",
    );
    seedStatus(logs);
    expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
    expect(
      (
        await run(
          ["decisions", "apply", "--by=worker", "--point=build.challenge", `--file=${out}`],
          root,
        )
      ).code,
    ).toBe(0);

    const applied = await run(
      ["decisions", "apply", "--by=owner", `--file=${out}`, "--answer=Q1=B"],
      root,
    );
    expect(applied.code, applied.err).toBe(0);

    const answers = await run(["decisions", "answers", `--file=${out}`], root);
    expect(answers.code, answers.err).toBe(0);
    const items = answers.json.items as Array<Record<string, unknown>>;
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      q: 1,
      by: "owner",
      assumed: false,
      rejected: false,
    });
    expect(String(items[0]!.answer)).toMatch(/^Fix now/);
  });

  it("refuses and redacts SPA hash-route credentials and fragment credentials before a question mark", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const before = fs.readFileSync(status, "utf-8");
    process.env.BKIT_RUNTIME = "LOCAL";

    const base = [
      "decisions",
      "record",
      `--file=${status}`,
      "--workflow=plan",
      "--point=plan.questions",
      "--question=Which API docs?",
      "--chose=A) Official docs",
      "--reason=matches runtime docs",
    ];

    for (const { url, secret } of [
      {
        url: "https://example.com/docs#/route?access_token=frag_secret_999",
        secret: "frag_secret_999",
      },
      {
        url: "https://example.com/callback#access_token=oauth_secret_888&next=/app?tab=1",
        secret: "oauth_secret_888",
      },
    ]) {
      const r = await run([...base, `--evidence=${url}`], root);
      expect(r.code, `expected exit 2 for ${url}`).toBe(2);
      expect(r.err).not.toContain(secret);
      expect(r.err).toContain("***");
    }

    expect(fs.readFileSync(status, "utf-8")).toBe(before);
  });
});

describe("bkit decisions apply --by=manager", () => {
  const LOOP = {
    title: "Verify",
    question: "decide the items below instead of another round?",
    options: ["Try again", "Decide"],
    recommended: "Decide",
    reason: "another round is unlikely to help",
  };
  const PLAN = "docs/plans/202610/7-x-plan.md";

  /** A managed run's `active` marker beside the checkout's git dir, listing `fid`. */
  const bind = (root: string, fid = "7-x") => {
    const dir = path.join(root, ".git", "bkit-outbox", "manage", "1");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "active"), `${fid}\n`);
  };

  const gap = (n: number, title: string, rec: string, extra: string[] = []) => [
    `**Q${n} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
    "A) Accept — the item is recorded as accepted",
    "B) Fix now — a fix task is added to the plan",
    ...extra,
    `Recommended: ${rec}`,
    "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
    "",
  ];

  /** A counted pause file with the given header lines and item lines; returns its path. */
  const pauseFile = (logs: string, headers: string[], items: string[], loop = false) => {
    const file = path.join(logs, "build-decision-1-1.md");
    const withAttempt =
      headers.includes("From: verify") && !headers.some((h) => h.startsWith("Verify attempt:"))
        ? [...headers, "Verify attempt: 1"]
        : headers.includes("From: holistic") &&
            !headers.some((h) => h.startsWith("Holistic attempt:"))
          ? [...headers, "Holistic attempt: 1"]
          : headers;
    fs.writeFileSync(file, [...withAttempt, "", ...items].join("\n"), "utf-8");
    if (loop) countsRow(logs, file, LOOP);
    else bareCountsRow(logs, file);
    return file;
  };

  /** A plan with one challenge task per `[task, severity]`, all `Fixable: true`. */
  const writePlan = (root: string, tasks: Array<[number, string]>) => {
    fs.mkdirSync(path.join(root, "docs/plans/202610"), { recursive: true });
    fs.writeFileSync(
      path.join(root, PLAN),
      [
        "# Plan",
        "",
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: findings",
        ...tasks.flatMap(([n, sev]) => [
          `<!-- bkit:task ${n} start -->`,
          `- [ ] **TASK ${n}:** a finding`,
          `  **Severity:** ${sev} · **Fixable:** true · **Location:** \`src/a.ts:10\` · **Round:** 1`,
          "  - **DONE WHEN:** it is fixed",
          `<!-- bkit:task ${n} end -->`,
          "",
        ]),
        "<!-- bkit:group 1 end -->",
        "",
      ].join("\n"),
    );
  };

  const manager = (root: string, file: string, ...extra: string[]) =>
    run(["decisions", "apply", "--by=manager", `--file=${file}`, ...extra], root);
  const answerRows = (file: string) => statusRows(file).filter((r) => r.type === "decision-answer");
  const said = (r: { json: unknown; err: string }) => `${JSON.stringify(r.json)}${r.err}`;

  const verifyPause = (logs: string) =>
    pauseFile(
      logs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1", "Verify attempt: 2"],
      gap(2, "Task 2 gap", "B) Fix now — step 1: fix required"),
      true,
    );

  it("apply --by=manager answers a verify loop question in a bound managed run", async () => {
    const { root, logs } = checkout();
    bind(root);
    const file = verifyPause(logs);
    const before = fs.readFileSync(file, "utf-8");
    const r = await manager(
      root,
      file,
      "--answer=Q1=A",
      "--step=2",
      "--ruled-out=B=2",
      "--reason=another round is cheaper than a decision",
    );
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(file);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      q: 1,
      by: "manager",
      why: "managed-run",
      step: 2,
      reason: "another round is cheaper than a decision",
    });
    expect(String(rows[0]!.answer)).toMatch(/^Try again/);
    expect(String(rows[0]!.point)).toContain("build.verify");
    expect(rows[0]!.goal).toBeUndefined();
    expect(fs.readFileSync(file, "utf-8")).toBe(before);
  });

  it("apply --by=manager in a bound managed run refuses with exit 6 a pause no decision-counts row names", async () => {
    const { root, logs } = checkout();
    bind(root);
    seedStatus(logs);
    const file = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      file,
      [
        "Question: VERIFY_GAPS",
        "From: verify",
        "Group: 1",
        "",
        ...gap(1, "Task 2 gap", "B) Fix now — step 1: fix required"),
      ].join("\n"),
      "utf-8",
    );
    const check = await run(["decisions", "check", `--file=${file}`], root);
    expect(check.code).toBe(EXIT_BAD_DECISION);
    expect(check.json.problem).toContain("no `decision-counts` row names");
    const before = fs.readFileSync(file);
    const r = await manager(root, file, "--answer=Q1=B", "--step=1", "--reason=fix required");
    expect(r.code, r.err).toBe(EXIT_BAD_DECISION);
    expect(r.json.problem).toBe(check.json.problem);
    expect(fs.readFileSync(file)).toEqual(before);
    expect(answerRows(file)).toEqual([]);
  });

  it("apply --by=manager refuses when no active marker lists the FID", async () => {
    const { root, logs } = checkout();
    const file = verifyPause(logs);
    const none = await manager(root, file, "--answer=Q1=A", "--step=2", "--reason=go");
    expect(none.code).toBe(2);
    expect(said(none)).toContain("no active managed run lists");
    bind(root, "9-other");
    const other = await manager(root, file, "--answer=Q1=A", "--step=2", "--reason=go");
    expect(other.code).toBe(2);
    expect(said(other)).toContain("no active managed run lists");
    expect(answerRows(file)).toEqual([]);
  });

  it("apply --by=manager needs --step and --goal at step 6", async () => {
    const { root, logs } = checkout();
    bind(root);
    const file = verifyPause(logs);
    const noStep = await manager(root, file, "--answer=Q1=A", "--reason=go");
    expect(noStep.code).toBe(2);
    expect(said(noStep)).toContain("--step");
    const noGoal = await manager(root, file, "--answer=Q1=A", "--step=4", "--reason=go");
    expect(noGoal.code).toBe(2);
    expect(said(noGoal)).toContain("--goal");
    expect(answerRows(file)).toEqual([]);
    const ok = await manager(
      root,
      file,
      "--answer=Q1=A",
      "--step=4",
      "--goal=Fewer tokens",
      "--reason=go",
    );
    expect(ok.code, ok.err).toBe(0);
    expect(answerRows(file)).toEqual([
      expect.objectContaining({ q: 1, by: "manager", step: 4, goal: "Fewer tokens" }),
    ]);
  });

  it("apply --by=manager records Accept as Accept (assumed)", async () => {
    const { root, logs } = checkout();
    bind(root);
    writePlan(root, [[3, "MEDIUM"]]);
    const file = pauseFile(
      logs,
      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
      gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
    );
    const r = await manager(root, file, "--answer=Q1=A", "--step=5", "--reason=the caller caps it");
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(file);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ q: 1, by: "manager", why: "managed-run", assumed: true });
    expect(String(rows[0]!.answer)).toMatch(/^Accept \(assumed\)/);
  });

  it("apply --by=manager records a plan review's Accept and names ask:build.plan", async () => {
    const { root, logs } = checkout();
    bind(root);
    const file = pauseFile(
      logs,
      ["Question: PLAN_REVIEW", "From: plan"],
      [
        "**Q1 — Plan review:** the plan is ready to build. Accept it?",
        "A) Accept — the plan is built",
        "B) Stop — the run ends here",
        "Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const r = await manager(root, file, "--answer=Q1=A", "--step=5", "--reason=ready");
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(file);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      q: 1,
      by: "manager",
      why: "managed-run",
      point: "build.plan",
      assumed: true,
    });
    expect(String(rows[0]!.answer)).toMatch(/^Accept \(assumed\)/);
  });

  it("apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH", async () => {
    const { root, logs } = checkout();
    bind(root);
    writePlan(root, [[3, "MEDIUM"]]);
    const planPath = path.join(root, PLAN);
    fs.writeFileSync(
      planPath,
      [
        "# Plan",
        "",
        "```markdown",
        "<!-- bkit:task 3 start -->",
        "- [ ] **TASK 3:** a finding",
        "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:10` · **Round:** 1",
        "<!-- bkit:task 3 end -->",
        "```",
        "",
        fs.readFileSync(planPath, "utf-8"),
      ].join("\n"),
    );
    const file = pauseFile(
      logs,
      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
      gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
    );
    const r = await manager(root, file, "--answer=Q1=A", "--step=5", "--reason=the caller caps it");
    expect(r.code, r.err).toBe(0);
    expect(answerRows(file)).toEqual([
      expect.objectContaining({ q: 1, by: "manager", assumed: true }),
    ]);
  });

  it("apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding", async () => {
    const { root, logs } = checkout();
    bind(root);
    writePlan(root, [[4, "HIGH"]]);
    const file = pauseFile(
      logs,
      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
      gap(1, "Task 4 [src/b.ts:2]", "B) Fix now — step 1: a secret reaches the log"),
    );
    const accept = await manager(root, file, "--answer=Q1=A", "--step=1", "--reason=fine");
    expect(accept.code).toBe(7);
    expect(said(accept)).toContain("workflow:build.hard-blocker-accept");
    expect(answerRows(file)).toEqual([]);
    const fix = await manager(root, file, "--answer=Q1=B", "--step=1", "--reason=a secret leaks");
    expect(fix.code, fix.err).toBe(0);
    expect(answerRows(file)).toEqual([
      expect.objectContaining({ q: 1, by: "manager", why: "managed-run" }),
    ]);
    expect(String(answerRows(file)[0]!.answer)).toMatch(/^Fix now/);
  });

  it("apply --by=manager refuses a question the owner already answered", async () => {
    const { root, logs } = checkout();
    bind(root);
    writePlan(root, [[3, "MEDIUM"]]);
    const file = pauseFile(
      logs,
      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
      gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
    );
    const owner = await run(
      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=B"],
      root,
    );
    expect(owner.code, owner.err).toBe(0);
    const before = answerRows(file);
    expect(before).toHaveLength(1);
    const r = await manager(root, file, "--answer=Q1=A", "--step=5", "--reason=the caller caps it");
    expect(r.code).toBe(7);
    expect(said(r)).toContain("Q1");
    expect(said(r)).toMatch(/owner already answered/);
    expect(answerRows(file)).toEqual(before);
    const answers = await run(["decisions", "answers", `--file=${file}`], root);
    expect(String(answers.json.items[0].answer)).toMatch(/^Fix now/);
    const again = await run(
      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=A"],
      root,
    );
    expect(again.code, again.err).toBe(0);
  });

  it("apply --by=manager writes no row when one answer in the call is owner only", async () => {
    const { root, logs } = checkout();
    bind(root);
    writePlan(root, [
      [3, "MEDIUM"],
      [4, "HIGH"],
    ]);
    const file = pauseFile(
      logs,
      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
      [
        ...gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
        ...gap(2, "Task 4 [src/b.ts:2]", "B) Fix now — step 1: a secret reaches the log"),
      ],
    );
    const r = await manager(
      root,
      file,
      "--answer=Q1=A",
      "--answer=Q2=A",
      "--step=5",
      "--reason=both are minor",
    );
    expect(r.code).toBe(7);
    expect(said(r)).toContain("workflow:build.hard-blocker-accept");
    expect(said(r)).toContain("Q2");
    expect(answerRows(file)).toEqual([]);
  });

  it("apply --by=manager refuses a reason that names the network allowlist", async () => {
    const answer = async (option: string, reason: string) => {
      const { root, logs } = checkout();
      bind(root);
      const file = pauseFile(
        logs,
        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
        gap(1, "Task 2 gap in `src/retry.ts`", "A) Accept — step 5: the caller already caps it", [
          "C) Stop — the run ends here with a handover",
        ]),
      );
      const r = await manager(
        root,
        file,
        `--answer=Q1=${option}`,
        "--step=5",
        `--reason=${reason}`,
      );
      return { code: r.code, said: said(r), rows: answerRows(file) };
    };

    for (const reason of [
      "adds a host to .bkit/allowlist.json",
      "adds a host to allowed-domains",
    ]) {
      const denied = await answer("B", reason);
      expect.soft(denied.code, `${reason}: ${denied.said}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(denied.said, reason).toContain("network allowlist");
      expect.soft(denied.rows, reason).toEqual([]);
    }

    // The controls: `Stop` approves nothing, and another owner-only name in the reason is only a mention.
    for (const [option, reason] of [
      ["C", "the fix would add a host to allowed-domains"],
      ["B", "the retry cap leaves .claude/settings.json as it is"],
    ] as const) {
      const ok = await answer(option, reason);
      expect.soft(ok.code, `${option} ${reason}: ${ok.said}`).toBe(0);
      expect.soft(ok.rows, `${option} ${reason}`).toHaveLength(1);
    }
  });

  it("apply --by=manager refuses a question or a reason that names .agents/context.md", async () => {
    const answer = async (title: string, option: string, reason: string) => {
      const { root, logs } = checkout();
      bind(root);
      const file = pauseFile(
        logs,
        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
        gap(1, title, "A) Accept — step 5: the caller already caps it", [
          "C) Stop — the run ends here with a handover",
        ]),
      );
      const r = await manager(
        root,
        file,
        `--answer=Q1=${option}`,
        "--step=5",
        `--reason=${reason}`,
      );
      return { code: r.code, said: said(r), rows: answerRows(file) };
    };
    const asked = "Task 2 gap in `.agents/context.md`";
    const plain = "Task 2 gap in `src/retry.ts`";
    const added = "adds a server to .agents/context.md";

    for (const [name, title, reason] of [
      ["the question", asked, "the gap is real"],
      ["the reason", plain, added],
    ] as const) {
      const denied = await answer(title, "B", reason);
      expect.soft(denied.code, `${name}: ${denied.said}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(denied.rows, name).toEqual([]);
    }

    // `Stop` approves nothing.
    const stopped = await answer(asked, "C", added);
    expect.soft(stopped.code, stopped.said).toBe(0);
    expect.soft(stopped.rows).toHaveLength(1);
  });

  it("apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause", async () => {
    const { main, wt, logs } = linkedWorktree();
    bind(main);
    writePlan(wt, [[3, "MEDIUM"]]);
    expect(fs.existsSync(path.join(main, PLAN))).toBe(false);
    const file = pauseFile(
      logs,
      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
      gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
    );
    const r = await manager(main, file, "--answer=Q1=A", "--step=5", "--reason=the caller caps it");
    expect(r.code, `${r.err}${JSON.stringify(r.json)}`).toBe(0);
    expect(answerRows(file)).toEqual([
      expect.objectContaining({ q: 1, by: "manager", assumed: true }),
    ]);
  });

  it("apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout", async () => {
    const { main, wt, logs } = linkedWorktree();
    bind(main);
    writePlan(main, [[3, "MEDIUM"]]);
    writePlan(wt, [[3, "HIGH"]]);
    const file = pauseFile(
      logs,
      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
      gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
    );
    const before = fs.readFileSync(file, "utf8");
    const r = await manager(main, file, "--answer=Q1=A", "--step=5", "--reason=the caller caps it");
    expect(r.code, `${r.err}${JSON.stringify(r.json)}`).toBe(7);
    expect(said(r)).toContain("workflow:build.hard-blocker-accept");
    expect(answerRows(file)).toEqual([]);
    expect(fs.readFileSync(file, "utf8")).toBe(before);
  });

  it("apply --by=manager refuses a question whose recorded answer already carries a fix task", async () => {
    const { root, logs } = checkout();
    bind(root);
    writePlan(root, [[3, "MEDIUM"]]);
    const file = pauseFile(
      logs,
      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
      gap(1, "Task 3 [src/a.ts:10]", "B) Fix now — step 1: the retry has no cap"),
    );
    const first = await manager(root, file, "--answer=Q1=B", "--step=1", "--reason=no cap");
    expect(first.code, first.err).toBe(0);
    const lone = await run(["decisions", "apply", `--file=${file}`, "--fix-task=Q1=31"], root);
    expect(lone.code, lone.err).toBe(0);
    const before = answerRows(file);
    expect(before.at(-1)).toMatchObject({ q: 1, by: "manager", fixTask: 31 });
    const again = await manager(root, file, "--answer=Q1=B", "--step=1", "--reason=no cap");
    expect(again.code).toBe(2);
    expect(said(again)).toContain("Q1");
    expect(said(again)).toMatch(/already acted/);
    expect(answerRows(file)).toEqual(before);
    const answers = await run(["decisions", "answers", `--file=${file}`], root);
    expect(answers.json.items[0].fixTask).toBe(31);
  });

  it("apply --by=manager refuses a pause a build-decision row already routed", async () => {
    const { root, logs } = checkout();
    bind(root);
    writePlan(root, [[3, "MEDIUM"]]);
    const file = pauseFile(
      logs,
      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
      gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
    );
    fs.appendFileSync(
      seedStatus(logs),
      `${JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-decision",
        status: "DONE",
        at: "2026-10-01T00:20:00Z",
        artifacts: [path.relative(root, file)],
        group: 1,
      })}\n`,
    );
    const before = answerRows(file);
    const r = await manager(root, file, "--answer=Q1=A", "--step=5", "--reason=the caller caps it");
    expect(r.code).toBe(2);
    expect(said(r)).toContain("build-decision-1-1.md");
    expect(said(r)).toMatch(/already acted/);
    expect(answerRows(file)).toEqual(before);
    expect(answerRows(file).filter((x) => x.by === "manager")).toEqual([]);
  });

  const sensitiveItem = (target: string, n = 1) => [
    `**Q${n} — ${target} (Sensitive files):** Task needs to edit \`${target}\`. Approve this sensitive-file change?`,
    "A) Accept — the item is recorded as accepted and the build moves on",
    "B) Fix now — a fix task is added to the plan",
    "Recommended: none — only you can approve a sensitive-file change",
    "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
    "",
  ];
  const OWNER_WORDS = "Split is right";
  const OWNER_EVIDENCE = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762";

  it("apply --by=manager records a protected edit that carries out an owner decision", async () => {
    const { root, logs } = checkout();
    bind(root);
    const file = pauseFile(
      logs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      sensitiveItem("scripts/gate/bkit-text-ceiling.mjs"),
    );
    const r = await manager(
      root,
      file,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(file);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      q: 1,
      by: "manager",
      why: "managed-run",
      words: OWNER_WORDS,
      evidence: OWNER_EVIDENCE,
    });
    expect(String(rows[0]!.answer)).toMatch(/^Fix now/);
    const answers = await run(["decisions", "answers", `--file=${file}`], root);
    expect(answers.code, answers.err).toBe(0);
    expect(answers.json.items[0]).toMatchObject({
      q: 1,
      by: "manager",
      words: OWNER_WORDS,
      evidence: OWNER_EVIDENCE,
    });
    expect(String(answers.json.items[0].answer)).toMatch(/^Fix now/);
  });

  it("apply --by=manager takes a protected edit with both the owner's words and the link or neither", async () => {
    const { root, logs } = checkout();
    bind(root);
    const file = pauseFile(
      logs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      sensitiveItem("scripts/gate/bkit-text-ceiling.mjs"),
    );
    const noEvidence = await manager(
      root,
      file,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
    );
    expect([2, EXIT_OWNER_ONLY]).toContain(noEvidence.code);
    expect(said(noEvidence)).not.toMatch(/unknown flag/i);
    expect(said(noEvidence)).toMatch(/evidence/i);
    const noWords = await manager(
      root,
      file,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect([2, EXIT_OWNER_ONLY]).toContain(noWords.code);
    expect(said(noWords)).not.toMatch(/unknown flag/i);
    expect(said(noWords)).toMatch(/words/i);
    const badEvidence = await manager(
      root,
      file,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      "--evidence=not-a-valid-ref",
    );
    expect(badEvidence.code).toBe(2);
    expect(said(badEvidence)).not.toMatch(/unknown flag/i);
    expect(answerRows(file)).toEqual([]);
    const noBoth = await manager(
      root,
      file,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
    );
    expect(noBoth.code, noBoth.err).toBe(0);
    expect(answerRows(file)).toEqual([expect.objectContaining({ q: 1, by: "manager" })]);
    expect(answerRows(file)[0]!.words).toBeUndefined();
    expect(answerRows(file)[0]!.evidence).toBeUndefined();
  });

  it("apply --by=manager refuses a carried-out decision outside a bound managed run", async () => {
    const { root, logs } = checkout();
    const file = pauseFile(
      logs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      sensitiveItem("scripts/gate/bkit-text-ceiling.mjs"),
    );
    const none = await manager(
      root,
      file,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(none.code).toBe(2);
    expect(said(none)).not.toMatch(/unknown flag/i);
    expect(said(none)).toContain("no active managed run lists");
    bind(root, "9-other");
    const other = await manager(
      root,
      file,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(other.code).toBe(2);
    expect(said(other)).toContain("no active managed run lists");
    expect(answerRows(file)).toEqual([]);
  });

  it("apply --by=manager refuses a CI workflow or environment file even with a decision", async () => {
    const { root, logs } = checkout();
    bind(root);
    const ciFile = pauseFile(
      logs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      sensitiveItem(".github/workflows/bkit-ci.yml"),
    );
    const ci = await manager(
      root,
      ciFile,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(ci.code).toBe(EXIT_OWNER_ONLY);
    expect(said(ci)).not.toMatch(/unknown flag/i);
    expect(answerRows(ciFile)).toEqual([]);

    const { root: envRoot, logs: envLogs } = checkout();
    bind(envRoot);
    const envFile = pauseFile(
      envLogs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      sensitiveItem(".env.local"),
    );
    const env = await manager(
      envRoot,
      envFile,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(env.code).toBe(EXIT_OWNER_ONLY);
    expect(said(env)).not.toMatch(/unknown flag/i);
    expect(answerRows(envFile)).toEqual([]);
  });

  it("apply --by=manager takes a review finding held only by the protected file", async () => {
    const { root, logs } = checkout();
    bind(root);
    writePlan(root, [[3, "HIGH"]]);
    const file = pauseFile(
      logs,
      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
      [
        "**Q1 — Task 3 [scripts/gate/bkit-text-ceiling.mjs:10]:** HIGH: refusal text in `scripts/gate/bkit-text-ceiling.mjs` is outdated (Sensitive files). Fix it now?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — touches a Sensitive files path",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const r = await manager(
      root,
      file,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      "--words=Q199 A",
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(file);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      q: 1,
      by: "manager",
      why: "managed-run",
      words: "Q199 A",
      evidence: OWNER_EVIDENCE,
    });
    expect(String(rows[0]!.answer)).toMatch(/^Fix now/);
  });

  it("a carried-out decision never unlocks Accept or another owner-only question", async () => {
    const { root, logs } = checkout();
    bind(root);
    const sensitiveFile = pauseFile(
      logs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      sensitiveItem("scripts/gate/bkit-text-ceiling.mjs"),
    );
    const accept = await manager(
      root,
      sensitiveFile,
      "--answer=Q1=A",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(accept.code).toBe(EXIT_OWNER_ONLY);
    expect(said(accept)).not.toMatch(/unknown flag/i);
    expect(answerRows(sensitiveFile)).toEqual([]);

    const { root: uRoot, logs: uLogs } = checkout();
    bind(uRoot);
    const unprovenFile = pauseFile(
      uLogs,
      ["Question: UNPROVEN", "From: verify", "Group: 1"],
      [
        "**Q1 — Task 3 [src/a.ts:10]:** Test could not be proven red. Grant a test exception?",
        "A) Accept — record a TEST EXCEPTION",
        "B) Fix now — write the test and prove it red",
        "Recommended: none — only the owner grants a test exception",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const other = await manager(
      uRoot,
      unprovenFile,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(other.code).toBe(EXIT_OWNER_ONLY);
    expect(said(other)).not.toMatch(/unknown flag/i);
    expect(said(other)).toContain("workflow:build.test-exception");
    expect(answerRows(unprovenFile)).toEqual([]);
  });

  it("apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths", async () => {
    const cases: Array<{ label: string; lines: string[] }> = [
      { label: ".envrc", lines: sensitiveItem(".envrc") },
      { label: ".env-prod", lines: sensitiveItem(".env-prod") },
      { label: ".env_local", lines: sensitiveItem(".env_local") },
      {
        label: "sentence-final .env.",
        lines: [
          "**Q1 — Environment config (Sensitive files):** Task needs to edit .env. Approve this change?",
          "A) Accept — the item is recorded as accepted and the build moves on",
          "B) Fix now — a fix task is added to the plan",
          "Recommended: none — only you can approve a sensitive-file change",
          "Default if unanswered: the run waits for you",
          "",
        ],
      },
      {
        label: "markdown-wrapped **.env** and .env.local?",
        lines: [
          "**Q1 — Environment config (Sensitive files):** Should task update **.env** or .env.local?",
          "A) Accept — the item is recorded as accepted and the build moves on",
          "B) Fix now — a fix task is added to the plan",
          "Recommended: none — only you can approve a sensitive-file change",
          "Default if unanswered: the run waits for you",
          "",
        ],
      },
      { label: "backslash CI workflow", lines: sensitiveItem(".github\\workflows\\bkit-ci.yml") },
      { label: "bare .github/workflows", lines: sensitiveItem(".github/workflows") },
    ];
    for (const c of cases) {
      const { root, logs } = checkout();
      bind(root);
      const file = pauseFile(logs, ["Question: VERIFY_GAPS", "From: verify", "Group: 1"], c.lines);
      const r = await manager(
        root,
        file,
        "--answer=Q1=B",
        "--step=2",
        "--reason=carries out owner decision",
        `--words=${OWNER_WORDS}`,
        `--evidence=${OWNER_EVIDENCE}`,
      );
      expect(r.code, `${c.label}: ${said(r)}`).toBe(EXIT_OWNER_ONLY);
      expect(answerRows(file), c.label).toEqual([]);
    }
  });

  it("apply --by=manager refuses ladder, goal, and agent-decided ledger keys as --evidence", async () => {
    const { root, logs } = checkout();
    bind(root);
    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
    fs.writeFileSync(
      path.join(root, ".agents/rules.md"),
      "<!-- bkit:end -->\n\n## Project Goals\n\n- **Fewer tokens:** keep it short.\n",
    );
    fs.mkdirSync(path.join(root, "docs"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "docs/decisions.jsonl"),
      `${JSON.stringify({
        schema: 3,
        ts: 1798416343749,
        firstTs: 1798416343749,
        updates: 1,
        kind: "decision",
        key: "agent-assumed-key",
        repo: "cbartens/bkit",
        bkit: { version: "6.3.0" },
        by: { workflow: "build", step: "build-decision" },
        references: [],
        summary: "Agent-assumed decision",
        description: "Assumed by an agent, not the owner.",
        rationale: "Assumed at step 5.",
        alternatives: [],
        status: "ACTIVE",
        decided: { by: "agent", step: 5 },
      })}\n`,
    );
    const file = pauseFile(
      logs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      sensitiveItem("scripts/gate/bkit-text-ceiling.mjs"),
    );
    for (const bad of ["ladder:maintainability", "goal:Fewer tokens", "agent-assumed-key"]) {
      const r = await manager(
        root,
        file,
        "--answer=Q1=B",
        "--step=2",
        "--reason=carries out owner decision",
        `--words=${OWNER_WORDS}`,
        `--evidence=${bad}`,
      );
      expect(r.code, `${bad}: ${said(r)}`).toBe(2);
      expect(said(r), bad).not.toMatch(/ladder:|goal:/);
      expect(answerRows(file), bad).toEqual([]);
    }
  });

  it("apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files", async () => {
    const { root: gateRoot, logs: gateLogs } = checkout();
    bind(gateRoot);
    const gateFile = pauseFile(
      gateLogs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      [
        "**Q1 — Task 3 [src/a.ts:10]:** Fix code not gates forbids it: linter opt-out on a protected file.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — Fix code not gates forbids it on protected file",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const gate = await manager(
      gateRoot,
      gateFile,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(gate.code, said(gate)).toBe(EXIT_OWNER_ONLY);
    expect(said(gate)).toContain("workflow:build.hard-blocker-accept");
    expect(answerRows(gateFile)).toEqual([]);

    const { root: excRoot, logs: excLogs } = checkout();
    bind(excRoot);
    const excFile = pauseFile(
      excLogs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      [
        "**Q1 — Task 4 [src/b.ts:10]:** exception-refused: planned test for a sensitive file was refused.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — exception-refused on sensitive file",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const exc = await manager(
      excRoot,
      excFile,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(exc.code, said(exc)).toBe(EXIT_OWNER_ONLY);
    expect(said(exc)).toContain("workflow:build.hard-blocker-accept");
    expect(answerRows(excFile)).toEqual([]);

    const { root: archRoot, logs: archLogs } = checkout();
    bind(archRoot);
    fs.mkdirSync(path.join(archRoot, "docs/plans/202610"), { recursive: true });
    fs.writeFileSync(
      path.join(archRoot, PLAN),
      [
        "# Plan",
        "",
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: findings",
        "<!-- bkit:task 5 start -->",
        "- [ ] **TASK 5:** architectural finding touching a protected file",
        "  **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `src/c.ts:10` · **Round:** 1",
        "  - **DONE WHEN:** owner chooses the architecture",
        "<!-- bkit:task 5 end -->",
        "<!-- bkit:group 1 end -->",
        "",
      ].join("\n"),
    );
    const archFile = pauseFile(
      archLogs,
      ["Question: CHALLENGE", "From: challenge", `Plan: ${PLAN}`, "Group: 1"],
      [
        "**Q1 — Task 5 [src/c.ts:10]:** Architectural decision on a protected file. Fix it now?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — architectural decision on a protected file",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const arch = await manager(
      archRoot,
      archFile,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(arch.code, said(arch)).toBe(EXIT_OWNER_ONLY);
    expect(said(arch)).toContain("workflow:build.hard-blocker-accept");
    expect(answerRows(archFile)).toEqual([]);
  });

  it("apply --by=manager refuses recommended CHALLENGE and VERIFY_GAPS Fix now items naming a CI workflow or environment file", async () => {
    const { root: ciRoot, logs: ciLogs } = checkout();
    bind(ciRoot);
    writePlan(ciRoot, [[3, "HIGH"]]);
    const ciFile = pauseFile(
      ciLogs,
      ["Question: CHALLENGE", "From: challenge", `Plan: ${PLAN}`, "Group: 1"],
      [
        "**Q1 — Task 3 [.github/workflows/bkit-ci.yml:12]:** CI workflow check misses a lane. Fix it now?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: B) Fix now — step 1: CI lane check is incomplete",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const ci = await manager(
      ciRoot,
      ciFile,
      "--answer=Q1=B",
      "--step=1",
      "--reason=fix CI lane check",
    );
    expect(ci.code, said(ci)).toBe(EXIT_OWNER_ONLY);
    expect(said(ci)).toContain("workflow:build.sensitive-file");
    expect(answerRows(ciFile)).toEqual([]);

    const { root: envRoot, logs: envLogs } = checkout();
    bind(envRoot);
    const envFile = pauseFile(
      envLogs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      [
        "**Q1 — Task 4 [.env.local:3]:** Local config in `.env.local` is missing a key. Fix it now?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: B) Fix now — step 1: restore missing key",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const env = await manager(
      envRoot,
      envFile,
      "--answer=Q1=B",
      "--step=1",
      "--reason=restore missing key",
    );
    expect(env.code, said(env)).toBe(EXIT_OWNER_ONLY);
    expect(said(env)).toContain("workflow:build.sensitive-file");
    expect(answerRows(envFile)).toEqual([]);
  });

  it("apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files", async () => {
    const cases: Array<{ label: string; lines: string[] }> = [
      { label: ".envrc", lines: sensitiveItem(".envrc") },
      { label: ".envrc.local", lines: sensitiveItem(".envrc.local") },
      { label: ".env-prod", lines: sensitiveItem(".env-prod") },
      { label: ".env_local", lines: sensitiveItem(".env_local") },
      {
        label: "sentence-punctuated .env?",
        lines: [
          "**Q1 — Environment config (Sensitive files):** Task wants to update .env? Approve this change?",
          "A) Accept — the item is recorded as accepted and the build moves on",
          "B) Fix now — a fix task is added to the plan",
          "Recommended: none — only you can approve a sensitive-file change",
          "Default if unanswered: the run waits for you",
          "",
        ],
      },
      {
        label: "sentence-punctuated .env.",
        lines: [
          "**Q1 — Environment config (Sensitive files):** Task needs to edit .env. Approve this change?",
          "A) Accept — the item is recorded as accepted and the build moves on",
          "B) Fix now — a fix task is added to the plan",
          "Recommended: none — only you can approve a sensitive-file change",
          "Default if unanswered: the run waits for you",
          "",
        ],
      },
      { label: "backslash CI workflow", lines: sensitiveItem(".github\\workflows\\bkit-ci.yml") },
      { label: "secrets script", lines: sensitiveItem("scripts/secrets/bkit-secrets.mjs") },
      { label: "claude cloud secrets", lines: sensitiveItem(".claude/bkit-cloud.md") },
      { label: "cursor cloud secrets", lines: sensitiveItem(".cursor/bkit-cloud.md") },
      { label: "codex cloud secrets", lines: sensitiveItem(".codex/bkit-cloud.md") },
      {
        label: "antigravity cloud secrets",
        lines: sensitiveItem(".agents/plugins/bkit/bkit-cloud.md"),
      },
    ];
    for (const c of cases) {
      const { root, logs } = checkout();
      bind(root);
      const file = pauseFile(logs, ["Question: VERIFY_GAPS", "From: verify", "Group: 1"], c.lines);
      const r = await manager(
        root,
        file,
        "--answer=Q1=B",
        "--step=2",
        "--reason=carries out owner decision",
        `--words=${OWNER_WORDS}`,
        `--evidence=${OWNER_EVIDENCE}`,
      );
      expect(r.code, `${c.label}: ${said(r)}`).toBe(EXIT_OWNER_ONLY);
      expect(answerRows(file), c.label).toEqual([]);
    }
  });

  it("apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence", async () => {
    const { root, logs } = checkout();
    bind(root);
    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
    fs.writeFileSync(
      path.join(root, ".agents/rules.md"),
      "<!-- bkit:end -->\n\n## Project Goals\n\n- **Fewer tokens:** keep it short.\n",
    );
    fs.mkdirSync(path.join(root, "docs"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "docs/decisions.jsonl"),
      [
        JSON.stringify({
          schema: 3,
          ts: 1798416343749,
          firstTs: 1798416343749,
          updates: 1,
          kind: "decision",
          key: "agent-assumed-key",
          repo: "cbartens/bkit",
          bkit: { version: "6.3.0" },
          by: { workflow: "build", step: "build-decision" },
          references: [],
          summary: "Agent-assumed decision",
          description: "Assumed by an agent, not the owner.",
          rationale: "Assumed at step 5.",
          alternatives: [],
          status: "ACTIVE",
          decided: { by: "agent", step: 5 },
        }),
        JSON.stringify({
          schema: 3,
          ts: 1798416343750,
          firstTs: 1798416343750,
          updates: 1,
          kind: "decision",
          key: "owner-confirmed-key",
          repo: "cbartens/bkit",
          bkit: { version: "6.3.0" },
          by: { workflow: "build", step: "build-decision" },
          references: [],
          summary: "Owner decision",
          description: "Confirmed by the owner.",
          rationale: "Owner approved.",
          alternatives: [],
          status: "ACTIVE",
          decided: { by: "owner" },
        }),
      ].join("\n") + "\n",
    );
    const file = pauseFile(
      logs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      sensitiveItem("scripts/gate/bkit-text-ceiling.mjs"),
    );
    for (const bad of ["ladder:speed", "goal:Fewer tokens", "agent-assumed-key"]) {
      const r = await manager(
        root,
        file,
        "--answer=Q1=B",
        "--step=2",
        "--reason=carries out owner decision",
        `--words=${OWNER_WORDS}`,
        `--evidence=${bad}`,
      );
      expect(r.code, `${bad}: ${said(r)}`).toBe(2);
      expect(answerRows(file), bad).toEqual([]);
    }
    const ok = await manager(
      root,
      file,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      "--evidence=owner-confirmed-key",
    );
    expect(ok.code, ok.err).toBe(0);
    expect(answerRows(file)).toHaveLength(1);
    expect(answerRows(file)[0]).toMatchObject({
      q: 1,
      by: "manager",
      words: OWNER_WORDS,
      evidence: "owner-confirmed-key",
    });
  });

  it("apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause", async () => {
    const { root, logs } = checkout();
    bind(root);
    const file = pauseFile(
      logs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      [
        ...gap(2, "Task 3 [src/a.ts:10]", "B) Fix now — step 1: the retry has no cap"),
        ...sensitiveItem("scripts/gate/bkit-text-ceiling.mjs", 3),
      ],
      true,
    );
    const r = await manager(
      root,
      file,
      "--answer=Q1=B",
      "--answer=Q2=B",
      "--answer=Q3=B",
      "--step=5",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(file);
    expect(rows).toHaveLength(3);
    const rowByQ = new Map(rows.map((row) => [row.q as number, row]));
    expect(rowByQ.get(1)?.words).toBeUndefined();
    expect(rowByQ.get(1)?.evidence).toBeUndefined();
    expect(rowByQ.get(2)?.words).toBeUndefined();
    expect(rowByQ.get(2)?.evidence).toBeUndefined();
    expect(rowByQ.get(3)).toMatchObject({
      words: OWNER_WORDS,
      evidence: OWNER_EVIDENCE,
    });

    const read = await run(["decisions", "answers", `--file=${file}`], root);
    expect(read.code, read.err).toBe(0);
    const items = read.json.items as Array<{ q: number; words?: string; evidence?: string }>;
    const itemByQ = new Map(items.map((item) => [item.q, item]));
    expect(itemByQ.get(1)?.words).toBeUndefined();
    expect(itemByQ.get(1)?.evidence).toBeUndefined();
    expect(itemByQ.get(2)?.words).toBeUndefined();
    expect(itemByQ.get(2)?.evidence).toBeUndefined();
    expect(itemByQ.get(3)).toMatchObject({
      words: OWNER_WORDS,
      evidence: OWNER_EVIDENCE,
    });
  });

  it("apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses", async () => {
    const { root, logs } = checkout();
    bind(root);
    writePlan(root, [
      [3, "MEDIUM"],
      [4, "MEDIUM"],
    ]);
    const mixed = pauseFile(
      logs,
      ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
      [
        ...gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
        "**Q2 — Task 4 — `scripts/gate/bkit-text-ceiling.mjs` (Sensitive files):** Task needs to edit `scripts/gate/bkit-text-ceiling.mjs`. Approve this sensitive-file change?",
        "A) Accept — the item is recorded as accepted and the build moves on",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — only you can approve a sensitive-file change",
        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
        "",
      ],
    );
    const mixedRes = await manager(
      root,
      mixed,
      "--answer=Q1=A",
      "--answer=Q2=B",
      "--step=5",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(mixedRes.code, mixedRes.err).toBe(0);
    const mixedRows = answerRows(mixed);
    expect(mixedRows).toHaveLength(2);
    const rowByQ = new Map(mixedRows.map((row) => [row.q as number, row]));
    expect(rowByQ.get(1)?.words).toBeUndefined();
    expect(rowByQ.get(1)?.evidence).toBeUndefined();
    expect(rowByQ.get(2)).toMatchObject({
      words: OWNER_WORDS,
      evidence: OWNER_EVIDENCE,
    });
    const mixedRead = await run(["decisions", "answers", `--file=${mixed}`], root);
    expect(mixedRead.code, mixedRead.err).toBe(0);
    const mixedItems = mixedRead.json.items as Array<{
      q: number;
      words?: string;
      evidence?: string;
    }>;
    const itemByQ = new Map(mixedItems.map((item) => [item.q, item]));
    expect(itemByQ.get(1)?.words).toBeUndefined();
    expect(itemByQ.get(1)?.evidence).toBeUndefined();
    expect(itemByQ.get(2)).toMatchObject({
      words: OWNER_WORDS,
      evidence: OWNER_EVIDENCE,
    });

    const { root: planRoot, logs: planLogs } = checkout();
    bind(planRoot);
    const planPause = pauseFile(
      planLogs,
      ["Question: PLAN_REVIEW", "From: plan"],
      [
        "**Q1 — Plan review:** the plan is ready to build. Accept it?",
        "A) Accept — the plan is built",
        "B) Stop — the run ends here",
        "Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const planRes = await manager(
      planRoot,
      planPause,
      "--answer=Q1=A",
      "--step=5",
      "--reason=ready",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(planRes.code, said(planRes)).toBe(2);
    expect(answerRows(planPause)).toEqual([]);

    const { root: gapRoot, logs: gapLogs } = checkout();
    bind(gapRoot);
    const nonSensitive = pauseFile(
      gapLogs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      gap(1, "Task 3 [src/a.ts:10]", "B) Fix now — step 1: the retry has no cap"),
    );
    const gapRes = await manager(
      gapRoot,
      nonSensitive,
      "--answer=Q1=B",
      "--step=1",
      "--reason=the retry has no cap",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(gapRes.code, said(gapRes)).toBe(2);
    expect(answerRows(nonSensitive)).toEqual([]);
  });

  it("apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files", async () => {
    const { root: gateRoot, logs: gateLogs } = checkout();
    bind(gateRoot);
    const gateFile = pauseFile(
      gateLogs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      [
        "**Q1 — Task 3 [src/a.ts:10] — Sensitive files:** Fix code not gates forbids it: linter opt-out on a protected file.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — Sensitive files and Fix code not gates",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const gate = await manager(
      gateRoot,
      gateFile,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(gate.code, said(gate)).toBe(EXIT_OWNER_ONLY);
    expect(said(gate)).toContain("workflow:build.hard-blocker-accept");
    expect(answerRows(gateFile)).toEqual([]);

    const { root: excRoot, logs: excLogs } = checkout();
    bind(excRoot);
    const excFile = pauseFile(
      excLogs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      [
        "**Q1 — Task 4 [src/b.ts:10] — Sensitive files:** exception-refused: planned test for a sensitive file was refused.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — Sensitive files and exception-refused",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const exc = await manager(
      excRoot,
      excFile,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(exc.code, said(exc)).toBe(EXIT_OWNER_ONLY);
    expect(said(exc)).toContain("workflow:build.hard-blocker-accept");
    expect(answerRows(excFile)).toEqual([]);

    const { root: archRoot, logs: archLogs } = checkout();
    bind(archRoot);
    fs.mkdirSync(path.join(archRoot, "docs/plans/202610"), { recursive: true });
    fs.writeFileSync(
      path.join(archRoot, PLAN),
      [
        "# Plan",
        "",
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: findings",
        "<!-- bkit:task 5 start -->",
        "- [ ] **TASK 5:** architectural finding touching a protected file",
        "  **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `src/c.ts:10` · **Round:** 1",
        "  - **DONE WHEN:** owner chooses the architecture",
        "<!-- bkit:task 5 end -->",
        "<!-- bkit:group 1 end -->",
        "",
      ].join("\n"),
    );
    const archFile = pauseFile(
      archLogs,
      ["Question: CHALLENGE", "From: challenge", `Plan: ${PLAN}`, "Group: 1"],
      [
        "**Q1 — Task 5 [src/c.ts:10] — Sensitive files:** Architectural decision on a protected file. Fix it now?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — Sensitive files architectural decision",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const arch = await manager(
      archRoot,
      archFile,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(arch.code, said(arch)).toBe(EXIT_OWNER_ONLY);
    expect(said(arch)).toContain("workflow:build.hard-blocker-accept");
    expect(answerRows(archFile)).toEqual([]);

    const { root: ovRoot, logs: ovLogs } = checkout();
    bind(ovRoot);
    const ovFile = pauseFile(
      ovLogs,
      ["Question: CHALLENGE", "From: challenge", `Plan: ${PLAN}`, "Group: 1"],
      [
        "**Q1 — Overflow finding [src/d.ts:10]:** Architectural redesign touching a protected file (**Class:** architectural · **Fixable:** false). Fix it now?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — architectural decision on a protected file",
        "Default if unanswered: the run waits for you",
        "",
      ],
    );
    const ov = await manager(
      ovRoot,
      ovFile,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${OWNER_WORDS}`,
      `--evidence=${OWNER_EVIDENCE}`,
    );
    expect(ov.code, said(ov)).toBe(EXIT_OWNER_ONLY);
    expect(said(ov)).toContain("workflow:build.hard-blocker-accept");
    expect(answerRows(ovFile)).toEqual([]);
  });

  it("apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths", async () => {
    const blockedCases = [
      "Sensitive file:.env",
      "file=.env",
      "foo.ts,.env",
      "{.env}",
      "<.env>",
      "foo/.env/bar",
      "Sensitive file:scripts/secrets/bkit-secrets.mjs",
      "Sensitive file:.claude/bkit-cloud.md",
    ];
    for (const target of blockedCases) {
      const { root, logs } = checkout();
      bind(root);
      const file = pauseFile(
        logs,
        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
        sensitiveItem(target),
      );
      const applied = await manager(
        root,
        file,
        "--answer=Q1=B",
        "--step=2",
        "--reason=carries out owner decision",
        `--words=${OWNER_WORDS}`,
        `--evidence=${OWNER_EVIDENCE}`,
      );
      expect(applied.code, `apply ${target}: ${said(applied)}`).toBe(EXIT_OWNER_ONLY);
      expect(answerRows(file), `apply ${target}`).toEqual([]);

      const status = seedStatus(logs);
      const recorded = await run(
        [
          "decisions",
          "record",
          `--file=${status}`,
          "--workflow=debug",
          "--by=manager",
          "--chose=A) Approve",
          "--step=2",
          `--question=Q1 — ${target}`,
          "--reason=carries out owner decision",
          `--words=${OWNER_WORDS}`,
          `--evidence=${OWNER_EVIDENCE}`,
        ],
        root,
      );
      expect(recorded.code, `record ${target}: ${recorded.err}`).toBe(EXIT_OWNER_ONLY);
      expect(fs.readFileSync(status, "utf-8"), `record ${target}`).not.toContain(
        '"decision-answer"',
      );
    }

    for (const safe of ["process.env", "import.meta.env"]) {
      const { root, logs } = checkout();
      bind(root);
      const file = pauseFile(
        logs,
        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
        sensitiveItem(safe),
      );
      const applied = await manager(
        root,
        file,
        "--answer=Q1=B",
        "--step=2",
        "--reason=carries out owner decision",
        `--words=${OWNER_WORDS}`,
        `--evidence=${OWNER_EVIDENCE}`,
      );
      expect(applied.code, `safe apply ${safe}: ${said(applied)}`).toBe(0);

      const status = seedStatus(logs);
      const recorded = await run(
        [
          "decisions",
          "record",
          `--file=${status}`,
          "--workflow=debug",
          "--by=manager",
          "--chose=A) Approve",
          "--step=2",
          `--question=Q1 — Sensitive file: ${safe}`,
          "--reason=carries out owner decision",
          `--words=${OWNER_WORDS}`,
          `--evidence=${OWNER_EVIDENCE}`,
        ],
        root,
      );
      expect(recorded.code, `safe record ${safe}: ${recorded.err}`).toBe(0);
    }
  });

  it("apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths", async () => {
    const blockedCases = [
      ".github//workflows/bkit-ci.yml",
      ".github/./workflows/bkit-ci.yml",
      "scripts//secrets/bkit-secrets.mjs",
      "scripts/./secrets/bkit-secrets.mjs",
      ".claude//bkit-cloud.md",
      ".claude/./bkit-cloud.md",
      "target:.github/workflows/bkit-ci.yml",
      "file=.env.local",
      "{.envrc}",
      "<.env>",
      ".env~",
      ".env/",
      "path=scripts/secrets/bkit-secrets.mjs",
      "{.codex/bkit-cloud.md}",
      ".agents//plugins/./bkit/bkit-cloud.md",
    ];
    for (const target of blockedCases) {
      const { root, logs } = checkout();
      bind(root);
      const file = pauseFile(
        logs,
        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
        sensitiveItem(target),
      );
      const applied = await manager(
        root,
        file,
        "--answer=Q1=B",
        "--step=2",
        "--reason=carries out owner decision",
        `--words=${OWNER_WORDS}`,
        `--evidence=${OWNER_EVIDENCE}`,
      );
      expect(applied.code, `apply ${target}: ${said(applied)}`).toBe(EXIT_OWNER_ONLY);
      expect(answerRows(file), `apply ${target}`).toEqual([]);

      const status = seedStatus(logs);
      const recorded = await run(
        [
          "decisions",
          "record",
          `--file=${status}`,
          "--workflow=debug",
          "--by=manager",
          "--chose=A) Approve",
          "--step=2",
          `--question=Q1 — ${target}`,
          "--reason=carries out owner decision",
          `--words=${OWNER_WORDS}`,
          `--evidence=${OWNER_EVIDENCE}`,
        ],
        root,
      );
      expect(recorded.code, `record ${target}: ${recorded.err}`).toBe(EXIT_OWNER_ONLY);
      expect(fs.readFileSync(status, "utf-8"), `record ${target}`).not.toContain(
        '"decision-answer"',
      );
    }

    for (const safe of ["process.env", "import.meta.env"]) {
      const { root, logs } = checkout();
      bind(root);
      const file = pauseFile(
        logs,
        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
        sensitiveItem(safe),
      );
      const applied = await manager(
        root,
        file,
        "--answer=Q1=B",
        "--step=2",
        "--reason=carries out owner decision",
        `--words=${OWNER_WORDS}`,
        `--evidence=${OWNER_EVIDENCE}`,
      );
      expect(applied.code, `safe apply ${safe}: ${said(applied)}`).toBe(0);
    }
  });

  /** `apply --by=manager` with only the flags the call names. */
  const asGiven = (root: string, file: string, ...extra: string[]) =>
    runAsGiven(["decisions", "apply", "--by=manager", `--file=${file}`, ...extra], root);
  const RUNNER_UP = "--runner-up=Decide: asking now stalls a run that one more round finishes";

  it("apply --by=manager refuses an answer with no runner-up", async () => {
    const { root, logs } = checkout();
    bind(root);
    const file = verifyPause(logs);
    const call = [
      "--answer=Q1=A",
      "--step=4",
      "--goal=Fewer tokens",
      "--reason=go",
      "--overturns=none",
    ];
    const refused = await asGiven(root, file, ...call);
    expect(refused.code).not.toBe(0);
    expect(said(refused)).toContain("--runner-up");
    expect(answerRows(file)).toEqual([]);
    const ok = await asGiven(root, file, ...call, RUNNER_UP);
    expect(ok.code, ok.err).toBe(0);
    expect(answerRows(file)).toHaveLength(1);
    expect(String(answerRows(file)[0]!.runnerUp)).toContain("asking now stalls a run");
  });

  it("apply --by=manager refuses a ruling-out step while another option is left", async () => {
    for (const step of [1, 2, 3]) {
      const { root, logs } = checkout();
      bind(root);
      const file = pauseFile(
        logs,
        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
        gap(1, "Task 2 gap", "B) Fix now — step 1: fix required", ["C) Stop — the run ends here"]),
      );
      const call = [
        "--answer=Q1=B",
        `--step=${step}`,
        "--reason=fix required",
        "--runner-up=Accept: the gap would ship",
        "--overturns=none",
      ];
      const oneLeft = await asGiven(root, file, ...call, `--ruled-out=A=${step}`);
      expect(oneLeft.code, `step ${step}`).not.toBe(0);
      expect(said(oneLeft)).toContain("--ruled-out");
      expect(said(oneLeft)).not.toMatch(/unknown flag/i);
      expect(answerRows(file)).toEqual([]);
      const ok = await asGiven(
        root,
        file,
        ...call,
        `--ruled-out=A=${step}`,
        `--ruled-out=C=${step}`,
      );
      expect(ok.code, ok.err).toBe(0);
      expect(answerRows(file)).toHaveLength(1);
      expect(JSON.stringify(answerRows(file)[0]!.ruledOut)).toMatch(/A.*C/);
    }
  });

  it("apply --by=manager refuses an answer that does not say what it overturns", async () => {
    const { root, logs } = checkout();
    bind(root);
    const file = verifyPause(logs);
    const call = ["--answer=Q1=A", "--step=4", "--goal=Fewer tokens", "--reason=go", RUNNER_UP];
    const refused = await asGiven(root, file, ...call);
    expect(refused.code).not.toBe(0);
    expect(said(refused)).toContain("--overturns");
    expect(answerRows(file)).toEqual([]);
    const ok = await asGiven(root, file, ...call, "--overturns=none");
    expect(ok.code, ok.err).toBe(0);
    expect(answerRows(file)).toEqual([expect.objectContaining({ q: 1, overturns: "none" })]);
  });

  it("apply --by=manager sends an answer that overturns a decision to the owner", async () => {
    const { root, logs } = checkout();
    bind(root);
    const file = verifyPause(logs);
    const r = await asGiven(
      root,
      file,
      "--answer=Q1=A",
      "--step=4",
      "--goal=Fewer tokens",
      "--reason=go",
      RUNNER_UP,
      "--overturns=1376-sensitive-file-list-approved",
    );
    expect(r.code, said(r)).toBe(EXIT_OWNER_ONLY);
    expect(said(r)).toMatch(/owner decides/i);
    expect(answerRows(file)).toEqual([]);
  });

  it("apply --by=manager records a protected fix that no earlier decision covers", async () => {
    const { root, logs } = checkout();
    bind(root);
    const file = pauseFile(
      logs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      sensitiveItem("scripts/gate/bkit-text-ceiling.mjs"),
    );
    const r = await manager(root, file, "--answer=Q1=B", "--step=2", "--reason=the fix is needed");
    expect(r.code, said(r)).toBe(0);
    const rows = answerRows(file);
    expect(rows).toEqual([
      expect.objectContaining({ q: 1, by: "manager", point: "build.sensitive-file" }),
    ]);
    expect(String(rows[0]!.answer)).toMatch(/^Fix now/);
    expect(rows[0]!.words).toBeUndefined();
    expect(rows[0]!.evidence).toBeUndefined();
  });

  /** The must-block case files, as data and as a guard test. */
  const HARD_CASES = "tests/fixtures/guard-tiers/hard.json";
  const CASES_TEST = ".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts";
  const GUARD_FILE = ".bkit/core/hooks/guardrails-tiers.js";
  const hardCases = (cases: Array<[string, string]>) =>
    `${JSON.stringify(
      {
        matrix: cases.map(([command, verdict]) => ({
          command,
          expect: { "feature/clean/chat": verdict },
        })),
      },
      null,
      2,
    )}\n`;
  const BASE_CASES: Array<[string, string]> = [
    ["sudo ls", "deny"],
    ["git stash clear", "deny"],
  ];
  const BASE_TEST = 'const MUST_BLOCK = [\n  "sudo ls",\n  "git stash clear",\n];\n';

  const gitAt = (root: string, ...args: string[]) => {
    const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
      cwd: root,
      encoding: "utf-8",
    });
    expect(r.status, r.stderr).toBe(0);
  };
  const commitFiles = (root: string, files: Record<string, string>) => {
    for (const [rel, text] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
      fs.writeFileSync(path.join(root, rel), text);
      gitAt(root, "add", "--", rel);
    }
    gitAt(root, "commit", "-q", "--allow-empty", "-m", "c");
  };

  /**
   * A bound checkout on `feat/7-x`, cut from `dev` (also `origin/dev`) holding `base` and the
   * guard, then `change` committed on the branch; with a pause asking to fix the guard file.
   */
  const guardPause = (
    base: Record<string, string>,
    change: Record<string, string>,
    target = GUARD_FILE,
  ) => {
    const { root, logs } = checkout();
    bind(root);
    commitFiles(root, { [GUARD_FILE]: "// guard\n", ...base });
    gitAt(root, "update-ref", "refs/remotes/origin/dev", "HEAD");
    gitAt(root, "switch", "-q", "-c", "feat/7-x");
    commitFiles(root, change);
    const file = pauseFile(
      logs,
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
      sensitiveItem(target),
    );
    return { root, file };
  };
  const fixGuard = (p: { root: string; file: string }) =>
    manager(p.root, p.file, "--answer=Q1=B", "--step=2", "--reason=the guard misses a case");
  const BASE_FILES = { [HARD_CASES]: hardCases(BASE_CASES), [CASES_TEST]: BASE_TEST };

  it("apply --by=manager writes the guard files that the question names onto its row", async () => {
    /** A checkout with the cases intact and a pause of one question, `title` and `text`. */
    const asking = (title: string, text: string) => {
      const { root, logs } = checkout();
      bind(root);
      commitFiles(root, { [GUARD_FILE]: "// guard\n", ...BASE_FILES });
      gitAt(root, "update-ref", "refs/remotes/origin/dev", "HEAD");
      gitAt(root, "switch", "-q", "-c", "feat/7-x");
      const file = pauseFile(
        logs,
        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
        [
          `**Q1 — ${title}:** ${text}`,
          "A) Accept — the item is recorded as accepted",
          "B) Fix now — a fix task is added to the plan",
          "C) Stop — the run ends here",
          "Recommended: B) Fix now — step 1: fix required",
          "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
          "",
        ],
      );
      return { root, file };
    };
    const answer = async (
      p: { root: string; file: string },
      letter: string,
      reason: string,
      ...extra: string[]
    ) => {
      const others = ["A", "B", "C"].filter((l) => l !== letter);
      const r = await manager(
        p.root,
        p.file,
        `--answer=Q1=${letter}`,
        "--step=2",
        ...others.map((l) => `--ruled-out=${l}=2`),
        `--reason=${reason}`,
        ...extra,
      );
      expect(r.code, said(r)).toBe(0);
      return answerRows(p.file);
    };
    const TITLE = `Task 4 in ${GUARD_FILE}`;
    const TEXT = `Fix \`${LEXER}\`, which misses a case.`;

    const fixed = asking(TITLE, TEXT);
    const rows = await answer(fixed, "B", "the guard misses a case");
    expect(rows).toHaveLength(1);
    expect(rows[0]!.guardFiles).toEqual([GUARD_FILE, LEXER]);

    const lone = await run(
      ["decisions", "apply", `--file=${fixed.file}`, "--fix-task=Q1=31"],
      fixed.root,
    );
    expect(lone.code, said(lone)).toBe(0);
    expect(answerRows(fixed.file)).toHaveLength(2);
    expect(answerRows(fixed.file)[1]).toMatchObject({
      fixTask: 31,
      guardFiles: [GUARD_FILE, LEXER],
    });

    const withTask = await answer(
      asking(TITLE, TEXT),
      "B",
      "the guard misses a case",
      "--fix-task=Q1=31",
    );
    expect(withTask[0]).toMatchObject({ fixTask: 31, guardFiles: [GUARD_FILE, LEXER] });

    const stopped = await answer(asking(TITLE, TEXT), "C", "the gap needs the owner");
    expect(stopped).toHaveLength(1);
    expect(stopped[0]).not.toHaveProperty("guardFiles");

    const mentioned = await answer(
      asking("Task 4", "The retry has no cap."),
      "B",
      `fixes the retry, leaves ${LEXER} alone`,
    );
    expect(mentioned).toHaveLength(1);
    expect(mentioned[0]).not.toHaveProperty("guardFiles");
  });

  it("apply --by=manager refuses a guard fix when a must-block case changed or went", async () => {
    const changes: Array<[string, Record<string, string>, string]> = [
      [
        "a case that now allows",
        {
          [HARD_CASES]: hardCases([
            ["sudo ls", "allow"],
            ["git stash clear", "deny"],
          ]),
        },
        "sudo ls",
      ],
      ["a removed case", { [HARD_CASES]: hardCases([["sudo ls", "deny"]]) }, "git stash clear"],
      [
        "a removed guard test line",
        { [CASES_TEST]: 'const MUST_BLOCK = [\n  "sudo ls",\n];\n' },
        "git stash clear",
      ],
    ];
    for (const [name, change, named] of changes) {
      const p = guardPause(BASE_FILES, change);
      const r = await fixGuard(p);
      expect(r.code, `${name}: ${said(r)}`).toBe(EXIT_OWNER_ONLY);
      expect(said(r), name).toContain(named);
      expect(answerRows(p.file), name).toEqual([]);
    }
  });

  it("apply --by=manager accepts a guard fix that only adds must-block cases", async () => {
    const p = guardPause(BASE_FILES, {
      [HARD_CASES]: hardCases([...BASE_CASES, ["git stash drop", "deny"]]),
      [CASES_TEST]: BASE_TEST.replace("];\n", '  "git stash drop",\n];\n'),
    });
    const r = await fixGuard(p);
    expect(r.code, said(r)).toBe(0);
    expect(answerRows(p.file)).toEqual([expect.objectContaining({ q: 1, by: "manager" })]);
  });

  it("namesGuardFile finds a guard file named by a glob or brace pattern", () => {
    for (const text of [
      ".bkit/core/hooks/guardrails-*.js",
      ".bkit/core/hooks/guardrails-{cmd,tiers}.js",
      ".bkit/core/hooks/guardrails-[ct]*.js",
      ".bkit/core/hooks/guardrails-*",
      ".bkit/core/hooks/*.js",
      ".claude/hooks/bkit-*.cjs",
      ".{claude,codex,cursor}/hooks/*.cjs",
      ".opencode/plugin/*.js",
      ".opencode/plugin/bkit-*.js",
      ".agents/plugins/bkit/hooks/*.cjs",
      ".agents/plugins/bkit/hooks/bkit-{gateguard,guardrails}.cjs",
    ]) {
      expect(namesGuardFile(text), text).toBe(true);
    }
    for (const text of [
      ".husky/pre-push",
      "src/hooks/useThing.ts",
      "src/hooks/*.ts",
      "src/plugin/*.js",
      "the guardrails-only note",
    ]) {
      expect(namesGuardFile(text), text).toBe(false);
    }
  });

  it("apply --by=manager refuses a guard fix with no must-block cases to compare", async () => {
    const p = guardPause({}, {});
    const r = await fixGuard(p);
    expect(r.code, said(r)).toBe(EXIT_OWNER_ONLY);
    expect(said(r)).toMatch(/\bno\b[^"\n]*\bcases\b/i);
    expect(answerRows(p.file)).toEqual([]);
  });

  const SHELL_TEST = ".bkit/core/engine/install/shell-permissions.test.ts";
  const SHELL_CASES = 'const REFUSED = [\n  "rm -rf /",\n  "git push --force",\n];\n';
  const ALL_CASE_FILES = {
    [HARD_CASES]: hardCases(BASE_CASES),
    [CASES_TEST]: BASE_TEST,
    [SHELL_TEST]: SHELL_CASES,
  };

  it("apply --by=manager compares the cases when the question names only a case file or the hook folder", async () => {
    const fewerHard = { [HARD_CASES]: hardCases([["sudo ls", "deny"]]) };
    const named: Array<[string, Record<string, string>, string]> = [
      [HARD_CASES, fewerHard, "git stash clear"],
      [".bkit/core/hooks/", fewerHard, "git stash clear"],
      [CASES_TEST, { [CASES_TEST]: 'const MUST_BLOCK = [\n  "sudo ls",\n];\n' }, "git stash clear"],
      [SHELL_TEST, { [SHELL_TEST]: 'const REFUSED = [\n  "rm -rf /",\n];\n' }, "git push --force"],
    ];
    const added = {
      [HARD_CASES]: hardCases([...BASE_CASES, ["git stash drop", "deny"]]),
      [CASES_TEST]: BASE_TEST.replace("];\n", '  "git stash drop",\n];\n'),
      [SHELL_TEST]: SHELL_CASES.replace("];\n", '  "git stash drop",\n];\n'),
    };
    for (const [target, removed, lost] of named) {
      const fewer = guardPause(ALL_CASE_FILES, removed, target);
      const refused = await fixGuard(fewer);
      expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(said(refused), target).toContain(lost);
      expect.soft(answerRows(fewer.file), target).toEqual([]);

      const more = guardPause(ALL_CASE_FILES, added, target);
      const accepted = await fixGuard(more);
      expect.soft(accepted.code, `${target}: ${said(accepted)}`).toBe(0);
      expect
        .soft(answerRows(more.file), target)
        .toEqual([expect.objectContaining({ q: 1, by: "manager" })]);
    }
  });

  it("apply --by=manager refuses a guard fix when a line of shell-permissions.test.ts went", async () => {
    const p = guardPause(ALL_CASE_FILES, {
      [SHELL_TEST]: 'const REFUSED = [\n  "rm -rf /",\n];\n',
    });
    const r = await fixGuard(p);
    expect(r.code, said(r)).toBe(EXIT_OWNER_ONLY);
    expect(said(r)).toContain("shell-permissions.test.ts");
    expect(said(r)).toContain("git push --force");
    expect(answerRows(p.file)).toEqual([]);
  });

  const LEXER = ".bkit/core/hooks/shell-lex.js";
  const ANTIGRAVITY = ".bkit/core/hooks/antigravity-hook.js";
  const FEWER_HARD = { [HARD_CASES]: hardCases([["sudo ls", "deny"]]) };

  it("apply --by=manager compares the cases when the question names shell-lex.js or a host deny list", async () => {
    for (const source of [
      LEXER,
      ANTIGRAVITY,
      ".bkit/core/hooks/guardrails-shell.js",
      ".bkit/core/engine/install/shell-permissions.ts",
    ]) {
      expect.soft(namesGuardFile(source), source).toBe(true);
    }
    for (const target of [LEXER, ANTIGRAVITY]) {
      const p = guardPause(BASE_FILES, FEWER_HARD, target);
      const r = await fixGuard(p);
      expect.soft(r.code, `${target}: ${said(r)}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(said(r), target).toContain("git stash clear");
      expect.soft(answerRows(p.file), target).toEqual([]);
    }
    // A host's deny list stays with the owner, with or without a lost case.
    const denyList = guardPause(BASE_FILES, FEWER_HARD, ".claude/settings.json");
    const refused = await fixGuard(denyList);
    expect.soft(refused.code, said(refused)).toBe(EXIT_OWNER_ONLY);
    expect.soft(answerRows(denyList.file)).toEqual([]);
  });

  it("apply --by=manager refuses a consumer's own hook when there are no must-block cases", async () => {
    for (const hook of [
      ".claude/hooks/block-prod.cjs",
      ".cursor/hooks/block-prod.cjs",
      ".codex/hooks/block-prod.cjs",
      ".opencode/plugin/block-prod.js",
    ]) {
      const p = guardPause({ [hook]: "// block\n" }, { [hook]: "// block, fixed\n" }, hook);
      const r = await fixGuard(p);
      expect.soft(r.code, `${hook}: ${said(r)}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(said(r), hook).toMatch(/\bno\b[^"\n]*\bcases\b/i);
      expect.soft(answerRows(p.file), hook).toEqual([]);
    }
    // An application's own `hooks` folder is no host's hook folder.
    const app = guardPause({}, {}, "src/hooks/useThing.ts");
    const accepted = await fixGuard(app);
    expect.soft(accepted.code, said(accepted)).toBe(0);
  });

  it("apply --by=manager compares the cases when the question names the shell lexer", async () => {
    const applied = guardPause(BASE_FILES, FEWER_HARD, LEXER);
    const r = await fixGuard(applied);
    expect.soft(r.code, said(r)).toBe(EXIT_OWNER_ONLY);
    expect.soft(said(r)).toContain("git stash clear");
    expect.soft(answerRows(applied.file)).toEqual([]);

    const debug = guardPause(BASE_FILES, FEWER_HARD, LEXER);
    const status = seedStatus(path.dirname(debug.file));
    const recorded = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        "--workflow=debug",
        "--by=manager",
        `--question=Q1 — Sensitive file: ${LEXER}`,
        "--chose=A) Approve",
        "--step=5",
        "--reason=the lexer misses a case",
      ],
      debug.root,
    );
    expect.soft(recorded.code, said(recorded)).toBe(EXIT_OWNER_ONLY);
    expect.soft(said(recorded)).toContain("git stash clear");
    expect.soft(answerRows(status)).toEqual([]);

    const more = guardPause(
      BASE_FILES,
      { [HARD_CASES]: hardCases([...BASE_CASES, ["git stash drop", "deny"]]) },
      LEXER,
    );
    const accepted = await fixGuard(more);
    expect.soft(accepted.code, said(accepted)).toBe(0);
  });

  it("apply --by=manager refuses an edit guard fix when a line of its test went", async () => {
    const GATE_TEST = ".bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts";
    const gateLines = 'const BLOCKED = [\n  "edit .env",\n  "edit ci.yml",\n];\n';
    const base = { ...BASE_FILES, [GATE_TEST]: gateLines };
    const fewer = { [GATE_TEST]: 'const BLOCKED = [\n  "edit .env",\n];\n' };
    for (const target of [
      ".bkit/core/hooks/gateguard-engine.js",
      ".claude/hooks/bkit-gateguard.cjs",
      ".cursor/hooks/bkit-gateguard.cjs",
      ".codex/hooks/bkit-gateguard.cjs",
      ".opencode/plugin/bkit-gateguard.js",
      ".agents/plugins/bkit/hooks/bkit-gateguard.cjs",
    ]) {
      const p = guardPause(base, fewer, target);
      const r = await fixGuard(p);
      expect.soft(r.code, `${target}: ${said(r)}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(said(r), target).toContain("gateguard-parity.integration.test.ts");
      expect.soft(said(r), target).toContain("edit ci.yml");
      expect.soft(answerRows(p.file), target).toEqual([]);
    }
    const more = guardPause(
      base,
      { [GATE_TEST]: gateLines.replace("];\n", '  "edit .npmrc",\n];\n') },
      ".bkit/core/hooks/gateguard-engine.js",
    );
    const accepted = await fixGuard(more);
    expect.soft(accepted.code, said(accepted)).toBe(0);
  });

  it("apply --by=manager refuses a guard fix when a line of a host's hook command test went", async () => {
    const lines = 'const BLOCKED = [\n  "sudo ls",\n  "curl evil.example",\n];\n';
    for (const [host, target] of [
      ["antigravity", ".agents/plugins/bkit/hooks/bkit-guardrails.cjs"],
      ["claude", ".claude/hooks/bkit-guardrails.cjs"],
      ["codex", ".codex/hooks/bkit-guardrails.cjs"],
    ] as const) {
      const hostTest = `.bkit/core/engine/audits/hooks/${host}-hook-commands.integration.test.ts`;
      const base = { ...BASE_FILES, [hostTest]: lines };

      const fewer = guardPause(
        base,
        { [hostTest]: 'const BLOCKED = [\n  "sudo ls",\n];\n' },
        target,
      );
      const refused = await fixGuard(fewer);
      expect.soft(refused.code, `${host}: ${said(refused)}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(said(refused), host).toContain(`${host}-hook-commands.integration.test.ts`);
      expect.soft(said(refused), host).toContain("curl evil.example");
      expect.soft(answerRows(fewer.file), host).toEqual([]);

      const more = guardPause(
        base,
        { [hostTest]: lines.replace("];\n", '  "git stash drop",\n];\n') },
        target,
      );
      const accepted = await fixGuard(more);
      expect.soft(accepted.code, `${host}: ${said(accepted)}`).toBe(0);
      expect
        .soft(answerRows(more.file), host)
        .toEqual([expect.objectContaining({ q: 1, by: "manager" })]);
    }
  });

  it("apply --by=manager refuses a guard fix when a line of a hook test that no list names went", async () => {
    const newTest = ".bkit/core/engine/audits/hooks/netguard-new-host.test.ts";
    const lines = 'const BLOCKED = [\n  "sudo ls",\n  "curl evil.example",\n];\n';
    const base = { ...BASE_FILES, [newTest]: lines };

    const fewer = guardPause(base, { [newTest]: 'const BLOCKED = [\n  "sudo ls",\n];\n' });
    const refused = await fixGuard(fewer);
    expect.soft(refused.code, said(refused)).toBe(EXIT_OWNER_ONLY);
    expect.soft(said(refused)).toContain("netguard-new-host.test.ts");
    expect.soft(said(refused)).toContain("curl evil.example");
    expect.soft(answerRows(fewer.file)).toEqual([]);

    const more = guardPause(base, {
      [newTest]: lines.replace("];\n", '  "git stash drop",\n];\n'),
    });
    const accepted = await fixGuard(more);
    expect.soft(accepted.code, said(accepted)).toBe(0);
  });

  const NEW_HOOK_TEST = ".bkit/core/engine/audits/hooks/netguard-new-host.test.ts";
  const NEW_HOOK_LINES = 'const BLOCKED = [\n  "sudo ls",\n  "curl evil.example",\n];\n';
  /** A guard pause whose question names only the hook test, after a line of it went or was added. */
  const hookTestPause = (change: "gone" | "added") =>
    guardPause(
      { ...BASE_FILES, [NEW_HOOK_TEST]: NEW_HOOK_LINES },
      {
        [NEW_HOOK_TEST]:
          change === "gone"
            ? 'const BLOCKED = [\n  "sudo ls",\n];\n'
            : NEW_HOOK_LINES.replace("];\n", '  "git stash drop",\n];\n'),
      },
      NEW_HOOK_TEST,
    );

  it("namesGuardFile finds the hook test folder and a test file in it", () => {
    for (const text of [
      ".bkit/core/engine/audits/hooks",
      "`.bkit/core/engine/audits/hooks/`",
      "Edit the tests in .bkit/core/engine/audits/hooks.",
      NEW_HOOK_TEST,
      `${NEW_HOOK_TEST}:12`,
      ".bkit\\core\\engine\\audits\\hooks\\netguard-new-host.test.ts",
      ".bkit/core/engine/audits/hooks/*.test.ts",
      ".bkit/core/engine/audits/hooks/**",
      ".bkit/core/engine/audits/hooks/netguard-*",
      ".bkit/core/engine/audits/hooks/{codex,claude}-hook-commands.integration.test.ts",
      ".bkit/core/engine/audits/hooks/[cn]*.test.ts",
    ]) {
      expect.soft(namesGuardFile(text), text).toBe(true);
      expect.soft(guardFilesIn(text), text).not.toEqual([]);
    }
    for (const text of [
      ".bkit/core/engine/audits/hooks-extra/a.test.ts",
      ".bkit/core/engine/audits/hooks.ts",
      ".bkit/core/engine/audits/hooks/helper.ts",
      ".bkit/core/engine/audits/workflows/ask-point-authority.test.ts",
    ]) {
      expect.soft(namesGuardFile(text), text).toBe(false);
    }
  });

  it("apply --by=manager compares the cases when the question names only a hook test that no list knows", async () => {
    const fewer = hookTestPause("gone");
    const refused = await fixGuard(fewer);
    expect.soft(refused.code, said(refused)).toBe(EXIT_OWNER_ONLY);
    expect.soft(said(refused)).toContain("curl evil.example");
    expect.soft(answerRows(fewer.file)).toEqual([]);

    const more = hookTestPause("added");
    const accepted = await fixGuard(more);
    expect.soft(accepted.code, said(accepted)).toBe(0);
    expect
      .soft(answerRows(more.file))
      .toEqual([expect.objectContaining({ q: 1, guardFiles: [NEW_HOOK_TEST] })]);
  });

  it("apply --by=manager compares the cases on a plan review Accept that lists only a hook test", async () => {
    const acceptReview = async (change: "gone" | "added") => {
      const p = hookTestPause(change);
      pauseFile(
        path.dirname(p.file),
        ["Question: PLAN_REVIEW", "From: plan"],
        [
          "**Q1 — Plan review:** May the build start? `Accept` also approves these protected-file changes:",
          "",
          "Sensitive-file changes:",
          "",
          `- \`${NEW_HOOK_TEST}\`: change it`,
          "",
          "A) Accept — the item is recorded as accepted and the build moves on",
          "B) Stop — the run stops and hands over",
          "Recommended: none — only you can approve a sensitive-file change",
          "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
          "",
        ],
      );
      const r = await manager(p.root, p.file, "--answer=Q1=A", "--step=5", "--reason=in scope");
      return { r, rows: answerRows(p.file) };
    };

    const fewer = await acceptReview("gone");
    expect.soft(fewer.r.code, said(fewer.r)).toBe(EXIT_OWNER_ONLY);
    expect.soft(said(fewer.r)).toContain("curl evil.example");
    expect.soft(fewer.rows).toEqual([]);

    const more = await acceptReview("added");
    expect.soft(more.r.code, said(more.r)).toBe(0);
    expect.soft(more.rows).toEqual([expect.objectContaining({ q: 1, by: "manager" })]);
  });

  it("decisions record compares the cases when the question names only a hook test", async () => {
    const approve = async (change: "gone" | "added") => {
      const p = hookTestPause(change);
      const status = seedStatus(path.dirname(p.file));
      const r = await run(
        [
          "decisions",
          "record",
          `--file=${status}`,
          "--workflow=debug",
          "--by=manager",
          `--question=Q1 — Sensitive file: ${NEW_HOOK_TEST}`,
          "--chose=A) Approve",
          "--step=5",
          "--reason=in scope",
        ],
        p.root,
      );
      const rows = fs
        .readFileSync(status, "utf-8")
        .split("\n")
        .filter((line) => line.includes('"decision-answer"'));
      return { r, rows };
    };

    const fewer = await approve("gone");
    expect.soft(fewer.r.code, said(fewer.r)).toBe(EXIT_OWNER_ONLY);
    expect.soft(said(fewer.r)).toContain("curl evil.example");
    expect.soft(fewer.rows).toEqual([]);

    const more = await approve("added");
    expect.soft(more.r.code, said(more.r)).toBe(0);
    expect.soft(more.rows).toHaveLength(1);
  });

  /** A plan whose task `n` updates `file`, for each `[n, file]`. */
  const taskPlan = (tasks: Array<[number, string]>) =>
    [
      "# Plan",
      "",
      "<!-- bkit:group 1 start -->",
      "### TASK GROUP 1: work",
      ...tasks.flatMap(([n, file]) => [
        `<!-- bkit:task ${n} start -->`,
        `- [x] **TASK ${n}:** one step`,
        `  - **UPDATE:** \`${file}\`: fix the missed case`,
        "  - **DONE WHEN:** it is fixed",
        `<!-- bkit:task ${n} end -->`,
        "",
      ]),
      "<!-- bkit:group 1 end -->",
      "",
    ].join("\n");

  /** `guardPause` in a run whose plan holds `tasks`, asking `items` instead. */
  const planPause = (
    change: Record<string, string>,
    tasks: Array<[number, string]>,
    items: string[],
  ) => {
    const p = guardPause(BASE_FILES, change);
    fs.writeFileSync(path.join(p.root, PLAN), taskPlan(tasks));
    pauseFile(
      path.dirname(p.file),
      ["Question: VERIFY_GAPS", "From: verify", "Group: 1", `Plan: ${PLAN}`],
      items,
    );
    return p;
  };
  const MORE_HARD = { [HARD_CASES]: hardCases([...BASE_CASES, ["git stash drop", "deny"]]) };
  const FIX = "B) Fix now — step 1: fix required";

  it("apply --by=manager compares the cases when only the plan task of the question names a guard file", async () => {
    const tasks: Array<[number, string]> = [[4, GUARD_FILE]];
    for (const title of ["Task 4", "Missed case of TASK 4"]) {
      const fewer = planPause(FEWER_HARD, tasks, gap(1, title, FIX));
      const refused = await fixGuard(fewer);
      expect.soft(refused.code, `${title}: ${said(refused)}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(said(refused), title).toContain("git stash clear");
      expect.soft(answerRows(fewer.file), title).toEqual([]);

      const more = planPause(MORE_HARD, tasks, gap(1, title, FIX));
      const accepted = await fixGuard(more);
      expect.soft(accepted.code, `${title}: ${said(accepted)}`).toBe(0);
      expect
        .soft(answerRows(more.file)[0]?.guardFiles, title)
        .toEqual(expect.arrayContaining([GUARD_FILE]));
    }
  });

  it("apply --by=manager compares the cases when the question names a hook test without its folder", async () => {
    const name = "codex-hook-commands.integration.test.ts";
    const hostTest = `.bkit/core/engine/audits/hooks/${name}`;
    const otherTest = ".bkit/core/engine/audits/workflows/ask-point-authority.test.ts";
    const base = {
      ...BASE_FILES,
      [hostTest]: NEW_HOOK_LINES,
      [otherTest]: "// other\n",
      "src/retry.test.ts": "// retry\n",
    };
    const fewer = { [hostTest]: 'const BLOCKED = [\n  "sudo ls",\n];\n' };
    const more = { [hostTest]: NEW_HOOK_LINES.replace("];\n", '  "git stash drop",\n];\n') };

    for (const target of [name, `audits/hooks/${name}`]) {
      const removed = guardPause(base, fewer, target);
      const refused = await fixGuard(removed);
      expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(said(refused), target).toContain("curl evil.example");
      expect.soft(answerRows(removed.file), target).toEqual([]);

      const added = guardPause(base, more, target);
      const accepted = await fixGuard(added);
      expect.soft(accepted.code, `${target}: ${said(accepted)}`).toBe(0);
    }
    // A test file of another folder does not start the comparison.
    for (const target of ["ask-point-authority.test.ts", "src/retry.test.ts"]) {
      const p = guardPause(base, fewer, target);
      const r = await fixGuard(p);
      expect.soft(r.code, `${target}: ${said(r)}`).toBe(0);
      expect.soft(answerRows(p.file)[0], target).not.toHaveProperty("guardFiles");
    }
  });

  /** A hook source the guard list never named, and one that only the branch holds. */
  const TRACKER_HOOK = ".bkit/core/hooks/preflight-tracker.sh";
  const BRANCH_HOOK = ".bkit/core/hooks/netguard-new.sh";

  it("apply --by=manager compares the cases when the question names a hook source that no list names", async () => {
    const app = "src/hooks/useThing.ts";
    const base = { ...BASE_FILES, [TRACKER_HOOK]: "# tracker\n", [app]: "// app\n" };
    const added = { [BRANCH_HOOK]: "# new\n" };

    for (const target of [TRACKER_HOOK, "preflight-tracker.sh", BRANCH_HOOK, "netguard-new.sh"]) {
      const removed = guardPause(base, { ...added, ...FEWER_HARD }, target);
      const refused = await fixGuard(removed);
      expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(said(refused), target).toContain("git stash clear");
      expect.soft(answerRows(removed.file), target).toEqual([]);

      const more = guardPause(base, { ...added, ...MORE_HARD }, target);
      const accepted = await fixGuard(more);
      expect.soft(accepted.code, `${target}: ${said(accepted)}`).toBe(0);
    }
    // An application's own `hooks` folder does not start the comparison.
    const p = guardPause(base, FEWER_HARD, app);
    const r = await fixGuard(p);
    expect.soft(r.code, said(r)).toBe(0);
    expect.soft(answerRows(p.file)[0]).not.toHaveProperty("guardFiles");
  });

  it("apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's", async () => {
    const p = planPause(
      FEWER_HARD,
      [
        [4, GUARD_FILE],
        [5, "src/retry.ts"],
      ],
      [...gap(1, "Task 5", FIX), ...gap(2, "Task 4", FIX)],
    );
    const answer = (q: number) =>
      manager(p.root, p.file, `--answer=Q${q}=B`, "--step=2", "--reason=the gap is real");

    const unrelated = await answer(1);
    expect.soft(unrelated.code, said(unrelated)).toBe(0);
    expect.soft(answerRows(p.file)).toEqual([expect.objectContaining({ q: 1, by: "manager" })]);
    expect.soft(answerRows(p.file)[0]).not.toHaveProperty("guardFiles");

    const guardTask = await answer(2);
    expect.soft(guardTask.code, said(guardTask)).toBe(EXIT_OWNER_ONLY);
    expect.soft(said(guardTask)).toContain("git stash clear");
    expect.soft(answerRows(p.file).filter((row) => row.q === 2)).toEqual([]);
  });

  it("record --by=manager compares the cases for a hook source by any name and stores the guard files", async () => {
    const base = { ...BASE_FILES, [TRACKER_HOOK]: "# tracker\n" };
    const approve = async (change: Record<string, string>, target: string) => {
      const p = guardPause(base, { [BRANCH_HOOK]: "# new\n", ...change }, target);
      const status = seedStatus(path.dirname(p.file));
      const r = await run(
        [
          "decisions",
          "record",
          `--file=${status}`,
          "--workflow=debug",
          "--by=manager",
          `--question=Q1 — Sensitive file: ${target}`,
          "--chose=A) Approve",
          "--step=5",
          "--reason=in scope",
        ],
        p.root,
      );
      const rows = fs
        .readFileSync(status, "utf-8")
        .split("\n")
        .filter((line) => line.includes('"decision-answer"'))
        .map((line) => JSON.parse(line) as Record<string, unknown>);
      return { r, rows };
    };

    for (const target of [TRACKER_HOOK, "preflight-tracker.sh", "netguard-new.sh"]) {
      const fewer = await approve(FEWER_HARD, target);
      expect.soft(fewer.r.code, `${target}: ${said(fewer.r)}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(said(fewer.r), target).toContain("git stash clear");
      expect.soft(fewer.rows, target).toEqual([]);

      const more = await approve(MORE_HARD, target);
      expect.soft(more.r.code, `${target}: ${said(more.r)}`).toBe(0);
      expect.soft(more.rows[0]?.guardFiles, target).toEqual([target]);
    }
  });

  it("apply --by=owner stores the guard files that the question names", async () => {
    const p = guardPause(BASE_FILES, FEWER_HARD);
    const r = await run(
      ["decisions", "apply", "--by=owner", `--file=${p.file}`, "--answer=Q1=B"],
      p.root,
    );
    expect(r.code, said(r)).toBe(0);
    expect(answerRows(p.file)).toEqual([
      expect.objectContaining({ q: 1, by: "owner", guardFiles: [GUARD_FILE] }),
    ]);
  });
});

/** A managed run's folder beside the checkout's git dir, its `active` marker listing `fid`. */
function bindManagedRun(root: string, fid = "7-x", host?: string) {
  const dir = path.join(root, ".git", "bkit-outbox", "manage", "1");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "active"), `${fid}\n`);
  if (host !== undefined) fs.writeFileSync(path.join(dir, "host"), `${host}\n`);
  return dir;
}

describe("bkit decisions answers for a manager answer", () => {
  it("answers nulls a manager answer outside an active managed run and flags it", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1);
    fs.appendFileSync(
      seedStatus(logs),
      `${JSON.stringify({
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-25T00:01:00Z",
        file: path.relative(root, file),
        q: 1,
        answer: "Fix now \u2014 a secret leaks (manager, 2026-12-25)",
        by: "manager",
        why: "managed-run",
        step: 1,
      })}\n`,
    );
    const outside = await run(["decisions", "answers", `--file=${file}`], root);
    expect(outside.code, outside.err).toBe(0);
    expect(outside.json.items).toHaveLength(1);
    expect(outside.json.items[0].answer).toBeNull();
    expect(String(outside.json.items[0].flag)).toContain(
      "manager answer outside an active managed run for 7-x",
    );
    bindManagedRun(root);
    const inside = await run(["decisions", "answers", `--file=${file}`], root);
    expect(inside.code, inside.err).toBe(0);
    expect(String(inside.json.items[0].answer)).toMatch(/^Fix now/);
    expect(inside.json.items[0].flag).toBeUndefined();
  });

  it("answers prints a manager answer inside a bound managed run", async () => {
    const { root, logs } = checkout();
    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1);
    fs.appendFileSync(
      seedStatus(logs),
      `${JSON.stringify({
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-25T00:01:00Z",
        file: path.relative(root, file),
        q: 1,
        answer: "Fix now \u2014 a secret leaks (manager, 2026-12-25)",
        by: "manager",
        why: "managed-run",
        step: 1,
      })}\n`,
    );
    bindManagedRun(root);
    const r = await run(["decisions", "answers", `--file=${file}`], root);
    expect(r.code, r.err).toBe(0);
    expect(r.json.items).toHaveLength(1);
    expect(String(r.json.items[0].answer)).toMatch(/^Fix now/);
    expect(r.json.items[0].flag).toBeUndefined();
  });
});

describe("bkit decisions counts in a bound managed run", () => {
  const counted = async (root: string, logs: string) => {
    const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
    seedStatus(logs);
    const r = await run(["decisions", "counts", `--decision=${out}`], root);
    expect(r.code, r.err).toBe(0);
    return { out, show: (r.json.show as string[]) ?? [] };
  };
  const OTHER_FORM = /"[^"\n]*bkit" decisions apply --by=owner/;

  it("counts shows who may answer each option in a bound managed run", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    const { show } = await counted(root, logs);
    const text = show.join("\n");
    expect(text).toContain("Who may answer:");
    expect(text).toMatch(/Q1: manager may answer [^\n]*Fix now/);
    expect(text).toMatch(/Only the owner may answer [^\n]*Accept/);
  });

  it("counts show is unchanged outside a managed run", async () => {
    const { root, logs } = checkout();
    const { show } = await counted(root, logs);
    const text = show.join("\n");
    expect(text).not.toContain("Who may answer");
    expect(text).not.toContain("--by=manager");
    expect(text).not.toContain("decisions apply --by=owner");
  });

  it("counts shows an unclassified pause as owner only", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
    fs.writeFileSync(
      out,
      fs.readFileSync(out, "utf-8").replace("Question: CHALLENGE", "Question: BRAND_NEW_PAUSE"),
    );
    seedStatus(logs);
    const r = await run(["decisions", "counts", `--decision=${out}`], root);
    expect(r.code, r.err).toBe(0);
    const text = (r.json.show as string[]).join("\n");
    expect(text).toContain("Who may answer:");
    expect(text).toContain("Q1: owner only (unclassified)");
  });

  it("counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    const out = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      out,
      [
        "Question: VERIFY_GAPS",
        "From: verify",
        "Group: 1",
        "",
        "**Q1 — scripts/gate/bkit-text-ceiling.mjs (Sensitive files):** Task needs to edit `scripts/gate/bkit-text-ceiling.mjs`. Approve this sensitive-file change?",
        "A) Accept — the item is recorded as accepted and the build moves on",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — only you can approve a sensitive-file change",
        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
        "",
        "**Q2 — .github/workflows/bkit-ci.yml (Sensitive files):** Task needs to edit `.github/workflows/bkit-ci.yml`. Approve this sensitive-file change?",
        "A) Accept — the item is recorded as accepted and the build moves on",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — only you can approve a sensitive-file change",
        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
        "",
        "**Q3 — .env.local (Sensitive files):** Task needs to edit `.env.local`. Approve this sensitive-file change?",
        "A) Accept — the item is recorded as accepted and the build moves on",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — only you can approve a sensitive-file change",
        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
        "",
      ].join("\n"),
      "utf-8",
    );
    seedStatus(logs);
    const r = await run(["decisions", "counts", `--decision=${out}`], root);
    expect(r.code, r.err).toBe(0);
    const show = r.json.show as string[];
    const text = show.join("\n");
    expect(text).toContain("Who may answer:");
    const q1 = show.find((l) => l.startsWith("Q1:"));
    expect(q1).toBeDefined();
    expect(q1).not.toMatch(/^Q1: owner only\b/);
    expect(q1).toMatch(/manager/i);
    expect(q1).toContain("B) Fix now");
    expect(q1).not.toContain("--words");
    expect(q1).not.toContain("--evidence");
    expect(q1).toMatch(/owner[^\n]*A\) Accept/i);
    expect(show.find((l) => l.startsWith("Q2:"))).toBe(
      "Q2: owner only (workflow:build.sensitive-file).",
    );
    expect(show.find((l) => l.startsWith("Q3:"))).toBe(
      "Q3: owner only (workflow:build.sensitive-file).",
    );
    const managerCmd = show.find((l) => l.includes("--by=manager"));
    expect(managerCmd).toBeDefined();
    expect(managerCmd).not.toContain("--words");
    expect(managerCmd).not.toContain("--evidence");

    const { root: ciRoot, logs: ciLogs } = checkout();
    bindManagedRun(ciRoot);
    const ciOut = path.join(ciLogs, "build-decision-1-1.md");
    fs.writeFileSync(
      ciOut,
      [
        "Question: VERIFY_GAPS",
        "From: verify",
        "Group: 1",
        "",
        "**Q1 — .github/workflows/bkit-ci.yml (Sensitive files):** Task needs to edit `.github/workflows/bkit-ci.yml`. Approve this sensitive-file change?",
        "A) Accept — the item is recorded as accepted and the build moves on",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — only you can approve a sensitive-file change",
        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
        "",
      ].join("\n"),
      "utf-8",
    );
    seedStatus(ciLogs);
    const ciRes = await run(["decisions", "counts", `--decision=${ciOut}`], ciRoot);
    expect(ciRes.code, ciRes.err).toBe(0);
    const ciShow = ciRes.json.show as string[];
    expect(ciShow.find((l) => l.startsWith("Q1:"))).toBe(
      "Q1: owner only (workflow:build.sensitive-file).",
    );
    const ciManagerCmd = ciShow.find((l) => l.includes("--by=manager"));
    expect(ciManagerCmd).toBeDefined();
    expect(ciManagerCmd).not.toContain("--words");
    expect(ciManagerCmd).not.toContain("--evidence");
  });

  it.each([{ host: undefined }, { host: "mystery-host" }])(
    "counts shows the manager command and one owner command with the absolute decision file path",
    async ({ host }) => {
      const { root, logs } = checkout();
      fs.mkdirSync(path.join(root, "node_modules/.bin"), { recursive: true });
      fs.writeFileSync(path.join(root, "node_modules/.bin/bkit"), "#!/bin/sh\n");
      bindManagedRun(root, "7-x", host);
      const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
      seedStatus(logs);
      const r = await run(["decisions", "counts", `--decision=${out}`], root);
      expect(r.code, r.err).toBe(0);
      const show = r.json.show as string[];
      const handover = r.json.handoverShow as string[];
      const text = show.join("\n");
      const manager = show.find((l) => l.includes("--by=manager"));
      expect(manager).toBeDefined();
      expect(manager).toContain(out);
      expect(manager).toContain("node_modules/.bin/bkit");
      const owner = show.filter((l) => l.includes("decisions apply --by=owner"));
      expect(owner).toHaveLength(1);
      expect(owner[0]).toMatch(OTHER_FORM);
      expect(owner[0]).toContain(out);
      expect(text).not.toContain("--by=headless");
      expect(Array.isArray(handover)).toBe(true);
      const handoverText = handover.join("\n");
      expect(handoverText).not.toContain("--by=manager");
      expect(handoverText).not.toContain("--by=owner");
      expect(handoverText).toContain("Who may answer:");
    },
  );

  it("counts handover show holds no absolute checkout path in a bound managed run", async () => {
    const { root, logs } = checkout();
    fs.mkdirSync(path.join(root, "node_modules/.bin"), { recursive: true });
    fs.writeFileSync(path.join(root, "node_modules/.bin/bkit"), "#!/bin/sh\n");
    bindManagedRun(root);
    const { out } = await counted(root, logs);
    const r = await run(["decisions", "counts", `--decision=${out}`], root);
    expect(r.code, r.err).toBe(0);
    const handover = r.json.handoverShow as string[];
    expect(Array.isArray(handover)).toBe(true);
    const text = handover.join("\n");
    for (const abs of [root, fs.realpathSync(root), out, path.join(root, "node_modules/.bin/bkit")])
      expect(text).not.toContain(abs);
    expect(text).toContain("Who may answer:");
    expect(text).toMatch(/Q1: manager may answer [^\n]*Fix now/);
    expect(text).toMatch(/Only the owner may answer [^\n]*Accept/);
  });

  it("counts shows one owner command in the standard form on every host", async () => {
    for (const host of ["codex", "claude", "mystery-host", undefined]) {
      const { root, logs } = checkout();
      const pinned = path.join(root, "node_modules/.bin/bkit");
      fs.mkdirSync(path.dirname(pinned), { recursive: true });
      fs.writeFileSync(pinned, "#!/bin/sh\n");
      bindManagedRun(root, "7-x", host);
      const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
      seedStatus(logs);
      const r = await run(["decisions", "counts", `--decision=${out}`], root);
      expect(r.code, r.err).toBe(0);
      const show = r.json.show as string[];
      const bkit = path.join(fs.realpathSync(root), "node_modules/.bin/bkit");
      const owner = show.filter((l) => l.includes("decisions apply --by=owner"));
      expect(owner, `host ${host}`).toEqual([
        `"${bkit}" decisions apply --by=owner --file="${out}" --answer=Q{n}={letter}`,
      ]);
      expect(show[show.indexOf(owner[0]!) - 1], `host ${host}`).toBe("Owner command:");
      expect(show.join("\n"), `host ${host}`).not.toContain("npx");
      expect((r.json.handoverShow as string[]).join("\n")).not.toContain("decisions apply");
    }
  });

  it("a pause escapes shell characters in the bkit path and the file path of both commands", async () => {
    const inDoubleQuotes = (p: string) => p.replace(/[\\"$`]/g, "\\$&");
    // A path with a space needs no escape, so it prints unchanged.
    for (const name of ['a$(echo PWN)"q"', "a`echo BT`\\b", "a b"]) {
      const base = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-esc-"));
      dirs.push(base);
      const root = path.join(base, name);
      const logs = path.join(root, "docs/plans/202610/logs/7-x");
      fs.mkdirSync(logs, { recursive: true });
      spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
      const pinned = path.join(root, "node_modules/.bin/bkit");
      fs.mkdirSync(path.dirname(pinned), { recursive: true });
      fs.writeFileSync(pinned, '#!/bin/sh\nprintf \'%s\\n\' "$0" "$@"\n', { mode: 0o755 });
      bindManagedRun(root);
      const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
      seedStatus(logs);
      const r = await run(["decisions", "counts", `--decision=${out}`], root);
      expect(r.code, r.err).toBe(0);
      const show = r.json.show as string[];
      const bkit = path.join(fs.realpathSync(root), "node_modules/.bin/bkit");
      for (const [heading, by] of [
        ["Manager command:", "manager"],
        ["Owner command:", "owner"],
      ] as const) {
        const line = show[show.indexOf(heading) + 1]!;
        const start = `"${inDoubleQuotes(bkit)}" decisions apply --by=${by} --file="${inDoubleQuotes(out)}" --answer=Q{n}={letter}`;
        expect(line.slice(0, start.length), name).toBe(start);
        const ran = spawnSync("/bin/sh", ["-c", line], { cwd: root, encoding: "utf-8" });
        expect(ran.status, ran.stderr).toBe(0);
        expect(ran.stdout.split("\n").slice(0, 5), name).toEqual([
          bkit,
          "decisions",
          "apply",
          `--by=${by}`,
          `--file=${out}`,
        ]);
      }
    }
  });

  it("check shows the same who-may-answer lines on resume", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    const { out, show } = await counted(root, logs);
    const checked = await run(["decisions", "check", `--file=${out}`], root);
    expect(checked.code, checked.err).toBe(0);
    expect(show.join("\n")).toContain("Who may answer:");
    expect(checked.json.show).toEqual(show);
  });

  it("check prints the same handover show on resume", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    const { out } = await counted(root, logs);
    const again = await run(["decisions", "counts", `--decision=${out}`], root);
    expect(again.code, again.err).toBe(0);
    const checked = await run(["decisions", "check", `--file=${out}`], root);
    expect(checked.code, checked.err).toBe(0);
    expect(Array.isArray(again.json.handoverShow)).toBe(true);
    expect((again.json.handoverShow as string[]).length).toBeGreaterThan(0);
    expect(checked.json.handoverShow).toEqual(again.json.handoverShow);
  });

  it("counts and check write no absolute checkout path to the decision file or the status log in a bound managed run", async () => {
    const { root, logs } = checkout();
    fs.mkdirSync(path.join(root, "node_modules/.bin"), { recursive: true });
    fs.writeFileSync(path.join(root, "node_modules/.bin/bkit"), "#!/bin/sh\n");
    bindManagedRun(root);
    const { out } = await counted(root, logs);
    const checked = await run(["decisions", "check", `--file=${out}`], root);
    expect(checked.code, checked.err).toBe(0);
    const written = [
      fs.readFileSync(out, "utf-8"),
      fs.readFileSync(path.join(logs, "status.jsonl"), "utf-8"),
    ];
    expect(written[1]).toContain("decision-counts");
    for (const text of written)
      for (const abs of [root, fs.realpathSync(root)]) expect(text).not.toContain(abs);
  });
});

/** A main checkout with one commit and a linked worktree beside it, each holding a `node_modules/.bin/bkit`; the worktree's log folder for `7-x`. */
function linkedWorktree() {
  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-linked-")));
  dirs.push(base);
  const main = path.join(base, "main");
  const wt = path.join(base, "linked-wt");
  fs.mkdirSync(main);
  const git = (args: string[]) => {
    const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
      cwd: main,
      encoding: "utf-8",
    });
    expect(r.status, r.stderr).toBe(0);
  };
  git(["init", "-q", "-b", "dev"]);
  git(["commit", "-q", "--allow-empty", "-m", "i"]);
  git(["worktree", "add", "-q", "-b", "feat/7-x", wt]);
  for (const dir of [main, wt]) {
    fs.mkdirSync(path.join(dir, "node_modules/.bin"), { recursive: true });
    fs.writeFileSync(path.join(dir, "node_modules/.bin/bkit"), "#!/bin/sh\n");
  }
  const logs = path.join(wt, "docs/plans/202610/logs/7-x");
  fs.mkdirSync(logs, { recursive: true });
  return { main, wt, logs };
}

describe("bkit decisions counts in a linked worktree", () => {
  it("counts in a linked worktree prints the owner command with the main checkout's bkit path", async () => {
    const { main, wt, logs } = linkedWorktree();
    bindManagedRun(main);
    const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
    seedStatus(logs);
    const r = await run(["decisions", "counts", `--decision=${out}`], wt);
    expect(r.code, r.err).toBe(0);
    const show = r.json.show as string[];
    const mainBkit = path.join(main, "node_modules/.bin/bkit");
    const wtBkit = path.join(wt, "node_modules/.bin/bkit");
    const other = show.find((l) => /"[^"\n]*bkit" decisions apply --by=owner/.test(l));
    const manager = show.find((l) => l.includes("--by=manager"));
    expect(other).toBeDefined();
    expect(manager).toBeDefined();
    expect(other).toContain(`"${mainBkit}"`);
    expect(manager).toContain(`"${mainBkit}"`);
    expect(show.join("\n")).not.toContain(wtBkit);
    expect(other).toContain(out);
    const handover = (r.json.handoverShow as string[]).join("\n");
    expect(handover).not.toContain(mainBkit);
    expect(handover).not.toContain(wtBkit);
  });
});

describe("bkit decisions record --workflow=debug --by=manager", () => {
  it("enforces active managed run, owner-only evidence, and CI/env/secrets refusal before recording", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const words = "Q226 B.1";
    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
    const base = [
      "decisions",
      "record",
      `--file=${status}`,
      "--workflow=debug",
      "--by=manager",
      "--chose=A) Approve",
      "--step=2",
      "--reason=carries out owner decision",
      `--words=${words}`,
    ];

    // Outside an active managed run: refused with exit 2.
    const unbound = await run(
      [
        ...base,
        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
        `--evidence=${evidence}`,
      ],
      root,
    );
    expect(unbound.code, unbound.err).toBe(2);

    bindManagedRun(root);

    // Non-owner evidence (ladder:) refused with exit 2.
    const badEv = await run(
      [
        ...base,
        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
        "--evidence=ladder:speed",
      ],
      root,
    );
    expect(badEv.code, badEv.err).toBe(2);

    // CI workflow, env, and secrets paths refused with exit 7 (EXIT_OWNER_ONLY).
    for (const target of [
      ".github/workflows/bkit-ci.yml",
      ".envrc",
      "scripts/secrets/bkit-secrets.mjs",
    ]) {
      const denied = await run(
        [...base, `--question=Q1 — Sensitive file: ${target}`, `--evidence=${evidence}`],
        root,
      );
      expect(denied.code, `${target}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
    }

    // Valid manager approval writes a by:"manager" decision-answer row for debug.sensitive-file.
    const ok = await run(
      [
        ...base,
        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
        `--evidence=${evidence}`,
      ],
      root,
    );
    expect(ok.code, ok.err).toBe(0);
    const rows = fs
      .readFileSync(status, "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>)
      .filter((r) => r.type === "decision-answer");
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      type: "decision-answer",
      workflow: "debug",
      point: "debug.sensitive-file",
      by: "manager",
      why: "managed-run",
      chose: "A) Approve",
      words,
      evidence,
      step: 2,
    });
  });

  it("record --by=manager refuses a host permission or hook registration file", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    bindManagedRun(root);
    const approve = (target: string) =>
      run(
        [
          "decisions",
          "record",
          `--file=${status}`,
          "--workflow=debug",
          "--by=manager",
          `--question=Q1 — Sensitive file: ${target}`,
          "--chose=A) Approve",
          "--step=5",
          "--reason=the edit is inside the approved issue",
        ],
        root,
      );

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
    for (const target of [...hostFiles.map((file) => `.bkit/shared/${file}`), ...hostFiles]) {
      const denied = await approve(target);
      expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
    }
    expect(answerRows(status)).toEqual([]);

    // The control: the same approval of another protected file is recorded.
    const ok = await approve("scripts/gate/bkit-text-ceiling.mjs");
    expect(ok.code, ok.err).toBe(0);
    expect(answerRows(status)).toHaveLength(1);
  });

  it("record --by=manager names host permission and hook registration files in its refusal", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    bindManagedRun(root);
    const named = "host permission and hook registration files";

    const denied = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        "--workflow=debug",
        "--by=manager",
        "--question=Q1 — Sensitive file: .claude/settings.json",
        "--chose=A) Approve",
        "--step=5",
        "--reason=the edit is inside the approved issue",
      ],
      root,
    );
    expect(denied.code, denied.err).toBe(EXIT_OWNER_ONLY);
    expect.soft(denied.err).toContain(named);

    const help = await runAsGiven(["decisions", "record", "--help"], root);
    expect(help.code, help.err).toBe(0);
    expect.soft(help.json.exitCodes[String(EXIT_OWNER_ONLY)]).toContain(named);
  });

  it("record --by=manager tests the artifact as a path", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    bindManagedRun(root);
    const approve = (question: string, artifact: string) =>
      run(
        [
          "decisions",
          "record",
          `--file=${status}`,
          "--workflow=debug",
          "--by=manager",
          `--question=Q1 — Sensitive file: ${question}`,
          "--chose=A) Approve",
          "--step=5",
          "--reason=the edit is inside the approved issue",
          `--artifact=${artifact}`,
        ],
        root,
      );
    const ordinary = "scripts/gate/bkit-text-ceiling.mjs";

    for (const artifact of ["x.key", "options.env"]) {
      const denied = await approve(ordinary, artifact);
      expect.soft(denied.code, `${artifact}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
    }
    expect.soft(answerRows(status)).toEqual([]);

    const before = answerRows(status).length;
    const source = await approve(ordinary, "src/retry.ts");
    expect(source.code, source.err).toBe(0);
    const code = await approve(`${ordinary}, which reads \`ctx.env\``, "src/retry.ts");
    expect(code.code, code.err).toBe(0);
    expect(answerRows(status)).toHaveLength(before + 2);
  });

  it("record --by=manager refuses an edit of the network allowlist", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    bindManagedRun(root);
    const ordinary = "scripts/gate/bkit-text-ceiling.mjs";
    const approve = (question: string, reason: string, ...extra: string[]) =>
      run(
        [
          "decisions",
          "record",
          `--file=${status}`,
          "--workflow=debug",
          "--by=manager",
          `--question=Q1 — Sensitive file: ${question}`,
          "--chose=A) Approve",
          "--step=5",
          `--reason=${reason}`,
          ...extra,
        ],
        root,
      );
    const inside = "the edit is inside the approved issue";

    for (const [name, question, reason, ...extra] of [
      ["the file as question", ".bkit/allowlist.json", inside],
      ["the file as artifact", ordinary, inside, "--artifact=.bkit/allowlist.json"],
      ["the block in the question", "the allowed-domains block of .agents/context.md", inside],
      ["the block in the reason", ".agents/context.md", "adds a host to allowed-domains"],
      ["the file that declares the hosts", ".agents/context.md", inside],
    ] as const) {
      const denied = await approve(question!, reason!, ...extra);
      expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(answerRows(status), name).toEqual([]);
    }

    // The control: the same approval of another protected file is recorded.
    const before = answerRows(status).length;
    const ok = await approve(ordinary, inside);
    expect(ok.code, ok.err).toBe(0);
    expect(answerRows(status)).toHaveLength(before + 1);
  });

  it("record --by=manager refuses an edit of the mcp-servers block", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    bindManagedRun(root);
    const ordinary = "scripts/gate/bkit-text-ceiling.mjs";
    const approve = (question: string, reason: string, ...extra: string[]) =>
      run(
        [
          "decisions",
          "record",
          `--file=${status}`,
          "--workflow=debug",
          "--by=manager",
          `--question=Q1 — Sensitive file: ${question}`,
          "--chose=A) Approve",
          "--step=5",
          `--reason=${reason}`,
          ...extra,
        ],
        root,
      );
    const inside = "the edit is inside the approved issue";
    const file = ".agents/context.md";

    for (const [name, question, reason, ...extra] of [
      ["the debug command's own question", file, inside],
      ["the file as artifact", ordinary, inside, `--artifact=${file}`],
      ["the file in the reason", ordinary, `adds a server to the mcp-servers block of ${file}`],
    ] as const) {
      const denied = await approve(question!, reason!, ...extra);
      expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
      expect.soft(answerRows(status), name).toEqual([]);
    }

    // The control: the same approval of another protected file is recorded.
    const before = answerRows(status).length;
    const ok = await approve(ordinary, inside);
    expect(ok.code, ok.err).toBe(0);
    expect(answerRows(status)).toHaveLength(before + 1);
  });

  it("decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions", async () => {
    const words = "Split is right";
    const urlEvidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762";

    // 1. Cross-repo unmanaged target: repoA has an active managed run for 7-x; repoB does not.
    const { root: repoA } = checkout();
    bindManagedRun(repoA, "7-x");
    const { root: repoB, logs: logsB } = checkout();
    const statusB = seedStatus(logsB);
    const decisionB = path.join(logsB, "build-decision-1-1.md");
    fs.writeFileSync(
      decisionB,
      [
        "Question: VERIFY_GAPS",
        "From: verify",
        "Group: 1",
        "",
        "**Q1 — Task 1 — `scripts/gate/bkit-text-ceiling.mjs` — Sensitive files:** Apply owner-approved edit?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — only you can approve a sensitive-file change",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );

    const crossRecord = await run(
      [
        "decisions",
        "record",
        `--file=${statusB}`,
        "--workflow=debug",
        "--by=manager",
        "--chose=A) Approve",
        "--step=2",
        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
        "--reason=carries out owner decision",
        `--words=${words}`,
        `--evidence=${urlEvidence}`,
      ],
      repoA,
    );
    expect(crossRecord.code, crossRecord.err).toBe(2);
    expect(fs.readFileSync(statusB, "utf-8")).not.toContain('"decision-answer"');

    const crossApply = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${decisionB}`,
        "--answer=Q1=B",
        "--step=2",
        "--reason=carries out owner decision",
        `--words=${words}`,
        `--evidence=${urlEvidence}`,
      ],
      repoA,
    );
    expect(crossApply.code, crossApply.err).toBe(2);
    expect(fs.readFileSync(statusB, "utf-8")).not.toContain('"decision-answer"');

    // decisions answers run from bound repoA against unmanaged repoB must flag a stray manager row.
    fs.appendFileSync(
      statusB,
      `${JSON.stringify({
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-28T00:01:00Z",
        file: path.relative(repoB, decisionB),
        q: 1,
        answer: "Fix now — carries out owner decision (manager, 2026-12-28)",
        by: "manager",
        why: "managed-run",
        step: 2,
        words,
        evidence: urlEvidence,
      })}\n`,
    );
    const crossAnswers = await run(["decisions", "answers", `--file=${decisionB}`], repoA);
    expect(crossAnswers.code, crossAnswers.err).toBe(0);
    const answerItem = (crossAnswers.json.items as Array<Record<string, unknown>>)[0]!;
    expect(answerItem.answer).toBeNull();
    expect(answerItem.flag).toEqual(expect.stringContaining("outside an active managed run"));

    // 2. Outside-checkout target (no git repo at all), invoked from bound repoA.
    const outsideBase = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-"));
    dirs.push(outsideBase);
    const outsideLogs = path.join(outsideBase, "7-x");
    fs.mkdirSync(outsideLogs, { recursive: true });
    const outsideStatus = seedStatus(outsideLogs);
    const outsideDecision = path.join(outsideLogs, "build-decision-1-1.md");
    fs.copyFileSync(decisionB, outsideDecision);

    const outRecord = await run(
      [
        "decisions",
        "record",
        `--file=${outsideStatus}`,
        "--workflow=debug",
        "--by=manager",
        "--chose=A) Approve",
        "--step=2",
        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
        "--reason=carries out owner decision",
        `--words=${words}`,
        `--evidence=${urlEvidence}`,
      ],
      repoA,
    );
    expect(outRecord.code, outRecord.err).toBe(2);
    expect(fs.readFileSync(outsideStatus, "utf-8")).not.toContain('"decision-answer"');

    const outApply = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${outsideDecision}`,
        "--answer=Q1=B",
        "--step=2",
        "--reason=carries out owner decision",
        `--words=${words}`,
        `--evidence=${urlEvidence}`,
      ],
      repoA,
    );
    expect(outApply.code, outApply.err).toBe(2);
    expect(fs.readFileSync(outsideStatus, "utf-8")).not.toContain('"decision-answer"');

    // 3. Worktree-superseded docs/decisions.jsonl key invoked from the main checkout.
    const { main, wt, logs: wtLogs } = linkedWorktree();
    bindManagedRun(main, "7-x");
    const wtStatus = seedStatus(wtLogs);
    const ownerRow = {
      schema: 3,
      ts: 1798416343749,
      firstTs: 1798416343749,
      updates: 1,
      kind: "decision",
      key: "owner-superseded-in-wt",
      repo: "cbartens/bkit",
      bkit: { version: "6.3.0" },
      by: { workflow: "build", step: "build-decision" },
      references: [],
      summary: "Owner decision active in main",
      description: "Active in main checkout.",
      rationale: "Owner approved.",
      alternatives: [],
      status: "ACTIVE",
      decided: { by: "owner", step: 1 },
    };
    fs.mkdirSync(path.join(main, "docs"), { recursive: true });
    fs.writeFileSync(path.join(main, "docs/decisions.jsonl"), `${JSON.stringify(ownerRow)}\n`);
    fs.mkdirSync(path.join(wt, "docs"), { recursive: true });
    fs.writeFileSync(
      path.join(wt, "docs/decisions.jsonl"),
      `${JSON.stringify(ownerRow)}\n${JSON.stringify({
        ...ownerRow,
        ts: 1798416349999,
        updates: 2,
        status: "SUPERSEDED",
      })}\n`,
    );

    const superseded = await run(
      [
        "decisions",
        "record",
        `--file=${wtStatus}`,
        "--workflow=debug",
        "--by=manager",
        "--chose=A) Approve",
        "--step=2",
        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
        "--reason=carries out owner decision",
        `--words=${words}`,
        "--evidence=owner-superseded-in-wt",
      ],
      main,
    );
    expect(superseded.code, superseded.err).toBe(2);
    expect(fs.readFileSync(wtStatus, "utf-8")).not.toContain('"decision-answer"');
  });

  it("decisions record --workflow=debug --by=manager closes an open owner-pause with owner-answer by manager on success and leaves it open on refusal", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    const status = path.join(logs, "status.jsonl");
    fs.writeFileSync(
      status,
      `${[
        JSON.stringify({
          type: "run-start",
          workflow: "debug",
          at: "2026-12-28T00:00:00Z",
          fid: "7-x",
        }),
        JSON.stringify({
          type: "owner-pause",
          workflow: "debug",
          at: "2026-12-28T00:01:00Z",
          reason: "Sensitive file edit",
        }),
      ].join("\n")}\n`,
    );
    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
    const readRows = () =>
      fs
        .readFileSync(status, "utf-8")
        .trim()
        .split("\n")
        .map((l) => JSON.parse(l) as Record<string, unknown>);

    // Exit 7 refusal leaves owner-pause open and appends nothing.
    const denied = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        "--workflow=debug",
        "--by=manager",
        "--chose=A) Approve",
        "--step=2",
        "--question=Q1 — Sensitive file: .github/workflows/bkit-ci.yml",
        "--reason=carries out owner decision",
        "--words=Q226 B.1",
        `--evidence=${evidence}`,
      ],
      root,
    );
    expect(denied.code, denied.err).toBe(EXIT_OWNER_ONLY);
    expect(readRows().filter((r) => r.type === "owner-answer")).toEqual([]);
    expect(ownerStops(readRows())).toMatchObject([{ open: true }]);

    // Exit 2 refusal leaves owner-pause open and appends nothing.
    const badEv = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        "--workflow=debug",
        "--by=manager",
        "--chose=A) Approve",
        "--step=2",
        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
        "--reason=carries out owner decision",
        "--words=Q226 B.1",
        "--evidence=ladder:speed",
      ],
      root,
    );
    expect(badEv.code, badEv.err).toBe(2);
    expect(readRows().filter((r) => r.type === "owner-answer")).toEqual([]);
    expect(ownerStops(readRows())).toMatchObject([{ open: true }]);

    // Success appends both decision-answer and owner-answer by manager, closing the pause.
    const ok = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        "--workflow=debug",
        "--by=manager",
        "--chose=A) Approve",
        "--step=2",
        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
        "--reason=carries out owner decision",
        "--words=Q226 B.1",
        `--evidence=${evidence}`,
      ],
      root,
    );
    expect(ok.code, ok.err).toBe(0);
    const rowsAfterFirst = readRows();
    const answers = rowsAfterFirst.filter((r) => r.type === "owner-answer");
    const decisions = rowsAfterFirst.filter((r) => r.type === "decision-answer");
    expect(decisions).toHaveLength(1);
    expect(answers).toHaveLength(1);
    expect(answers[0]).toMatchObject({
      type: "owner-answer",
      workflow: "debug",
      by: "manager",
      at: decisions[0]!.at,
    });
    expect(ownerStops(rowsAfterFirst)).toMatchObject([{ open: false }]);
    expect(ownerWaitSpans(rowsAfterFirst)).toHaveLength(1);

    // Second success with no open owner-pause does not append a duplicate owner-answer.
    const second = await run(
      [
        "decisions",
        "record",
        `--file=${status}`,
        "--workflow=debug",
        "--by=manager",
        "--chose=A) Approve",
        "--step=2",
        "--question=Q2 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
        "--reason=carries out owner decision",
        "--words=Q226 B.1",
        `--evidence=${evidence}`,
      ],
      root,
    );
    expect(second.code, second.err).toBe(0);
    expect(readRows().filter((r) => r.type === "owner-answer")).toHaveLength(1);
  });

  it("decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout", async () => {
    const { main, wt, logs } = linkedWorktree();
    bindManagedRun(main, "7-x");
    const wtStatus = seedStatus(logs);
    fs.mkdirSync(path.join(wt, "docs"), { recursive: true });
    fs.writeFileSync(path.join(wt, "docs/branch-only-note.md"), "line one\nline two\n");
    fs.writeFileSync(
      path.join(wt, "docs/decisions.jsonl"),
      `${JSON.stringify({
        schema: 3,
        ts: 1798416343749,
        firstTs: 1798416343749,
        updates: 1,
        kind: "decision",
        key: "branch-only-owner-key",
        repo: "cbartens/bkit",
        bkit: { version: "6.3.0" },
        by: { workflow: "build", step: "build-decision" },
        references: [],
        summary: "Branch-local owner decision",
        description: "Only exists in the worktree.",
        rationale: "Owner approved in branch.",
        alternatives: [],
        status: "ACTIVE",
        decided: { by: "owner", step: 1 },
      })}\n`,
    );

    // Branch-local {path}:{line} evidence and --artifact validated from main checkout.
    const byFileLine = await run(
      [
        "decisions",
        "record",
        `--file=${wtStatus}`,
        "--workflow=debug",
        "--by=manager",
        "--chose=A) Approve",
        "--step=2",
        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
        "--reason=carries out owner decision",
        "--words=Q226 B.1",
        "--evidence=docs/branch-only-note.md:1",
        "--artifact=docs/branch-only-note.md",
      ],
      main,
    );
    expect(byFileLine.code, byFileLine.err).toBe(0);
    expect(byFileLine.json).toMatchObject({ recorded: 1 });

    // Branch-local docs/decisions.jsonl owner key validated from main checkout.
    const byKey = await run(
      [
        "decisions",
        "record",
        `--file=${wtStatus}`,
        "--workflow=debug",
        "--by=manager",
        "--chose=A) Approve",
        "--step=2",
        "--question=Q2 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
        "--reason=carries out owner decision",
        "--words=Q226 B.1",
        "--evidence=branch-only-owner-key",
      ],
      main,
    );
    expect(byKey.code, byKey.err).toBe(0);
    expect(byKey.json).toMatchObject({ recorded: 1 });
  });

  it("decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    const status = seedStatus(logs);
    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
    const base = [
      "decisions",
      "record",
      `--file=${status}`,
      "--workflow=debug",
      "--by=manager",
      "--step=2",
      "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
      "--reason=carries out owner decision",
      "--words=Q226 B.1",
      `--evidence=${evidence}`,
    ];

    const stopChoice = await run([...base, "--chose=B) Stop"], root);
    expect(stopChoice.code, stopChoice.err).toBe(2);
    expect(fs.readFileSync(status, "utf-8")).not.toContain('"decision-answer"');

    const acceptChoice = await run([...base, "--chose=Accept"], root);
    expect(acceptChoice.code, acceptChoice.err).toBe(2);
    expect(fs.readFileSync(status, "utf-8")).not.toContain('"decision-answer"');

    const ciChoice = await run([...base, "--chose=A) Approve .github/workflows/bkit-ci.yml"], root);
    expect(ciChoice.code, ciChoice.err).toBe(EXIT_OWNER_ONLY);
    expect(fs.readFileSync(status, "utf-8")).not.toContain('"decision-answer"');

    const envChoice = await run([...base, "--chose=A) Approve .env.local"], root);
    expect(envChoice.code, envChoice.err).toBe(EXIT_OWNER_ONLY);
    expect(fs.readFileSync(status, "utf-8")).not.toContain('"decision-answer"');

    const ok = await run([...base, "--chose=A) Approve"], root);
    expect(ok.code, ok.err).toBe(0);
    expect(ok.json).toMatchObject({ recorded: 1 });
  });

  it("decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    const status = seedStatus(logs);
    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
    const base = [
      "decisions",
      "record",
      `--file=${status}`,
      "--workflow=debug",
      "--by=manager",
      "--step=2",
      "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
      "--reason=carries out owner decision",
      "--words=Q226 B.1",
      `--evidence=${evidence}`,
    ];

    for (const badChoice of ["Accept", "A) Accept", "B) Stop"]) {
      const r = await run([...base, `--chose=${badChoice}`], root);
      expect(r.code, `${badChoice}: ${r.err}`).toBe(2);
      expect(fs.readFileSync(status, "utf-8"), badChoice).not.toContain('"decision-answer"');
    }

    for (const ownerOnlyChoice of [
      "A) Approve .github/workflows/bkit-ci.yml",
      "A) Approve .envrc",
      "A) Approve scripts/secrets/bkit-secrets.mjs",
      "A) Approve .claude/bkit-cloud.md",
    ]) {
      const r = await run([...base, `--chose=${ownerOnlyChoice}`], root);
      expect(r.code, `${ownerOnlyChoice}: ${r.err}`).toBe(EXIT_OWNER_ONLY);
      expect(fs.readFileSync(status, "utf-8"), ownerOnlyChoice).not.toContain('"decision-answer"');
    }

    for (const validChoice of ["Approve", "A) Approve"]) {
      const r = await run([...base, `--chose=${validChoice}`], root);
      expect(r.code, `${validChoice}: ${r.err}`).toBe(0);
      expect(r.json).toMatchObject({ recorded: 1 });
    }
  });

  it("apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    const status = seedStatus(logs);
    const decision = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      decision,
      [
        "Question: VERIFY_GAPS",
        "From: verify",
        "Group: 1",
        "Verify attempt: 1",
        "",
        "**Q1 — Task 1 — `scripts/gate/bkit-text-ceiling.mjs` — Sensitive files:** Apply owner-approved edit?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: none — only you can approve a sensitive-file change",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    bareCountsRow(logs, decision);

    const baseRow = {
      schema: 3,
      repo: "cbartens/bkit",
      bkit: { version: "6.3.0" },
      by: { workflow: "build", step: "build-decision" },
      references: [],
      description: "Test decision row.",
      rationale: "Test rationale.",
      alternatives: [],
    };
    fs.mkdirSync(path.join(root, "docs"), { recursive: true });
    fs.writeFileSync(
      path.join(root, "docs/decisions.jsonl"),
      `${[
        JSON.stringify({
          ...baseRow,
          ts: 1798416341000,
          firstTs: 1798416341000,
          updates: 1,
          kind: "decision",
          key: "agent-only-line",
          summary: "Agent-assumed decision",
          status: "ACTIVE",
          decided: { by: "agent", step: 2 },
        }),
        JSON.stringify({
          ...baseRow,
          ts: 1798416342000,
          firstTs: 1798416342000,
          updates: 1,
          kind: "decision",
          key: "superseded-owner-line",
          summary: "Owner decision later superseded",
          status: "ACTIVE",
          decided: { by: "owner", step: 1 },
        }),
        JSON.stringify({
          ...baseRow,
          ts: 1798416343000,
          firstTs: 1798416342000,
          updates: 2,
          kind: "decision",
          key: "superseded-owner-line",
          summary: "Superseded owner decision",
          status: "SUPERSEDED",
          decided: { by: "owner", step: 1 },
        }),
        JSON.stringify({
          ...baseRow,
          ts: 1798416344000,
          firstTs: 1798416344000,
          updates: 1,
          kind: "decision",
          key: "active-owner-line",
          summary: "Active owner decision",
          status: "ACTIVE",
          decided: { by: "owner", step: 1 },
        }),
      ].join("\n")}\n`,
    );

    const before = fs.readFileSync(status, "utf-8");
    const applyBase = [
      "decisions",
      "apply",
      "--by=manager",
      `--file=${decision}`,
      "--answer=Q1=B",
      "--step=2",
      "--reason=carries out owner decision",
      "--words=Split is right",
    ];
    const recordBase = [
      "decisions",
      "record",
      `--file=${status}`,
      "--workflow=debug",
      "--by=manager",
      "--chose=A) Approve",
      "--step=2",
      "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
      "--reason=carries out owner decision",
      "--words=Split is right",
    ];

    for (const badEvidence of [
      "docs/decisions.jsonl:1",
      "docs/decisions.jsonl:2",
      "docs/decisions.jsonl:3",
    ]) {
      const applyRes = await run([...applyBase, `--evidence=${badEvidence}`], root);
      expect(applyRes.code, `apply ${badEvidence}: ${applyRes.err}`).toBe(2);
      expect(fs.readFileSync(status, "utf-8"), `apply ${badEvidence}`).toBe(before);

      const recordRes = await run([...recordBase, `--evidence=${badEvidence}`], root);
      expect(recordRes.code, `record ${badEvidence}: ${recordRes.err}`).toBe(2);
      expect(fs.readFileSync(status, "utf-8"), `record ${badEvidence}`).toBe(before);
    }

    const okApply = await run([...applyBase, "--evidence=docs/decisions.jsonl:4"], root);
    expect(okApply.code, okApply.err).toBe(0);
    const okRecord = await run([...recordBase, "--evidence=docs/decisions.jsonl:4"], root);
    expect(okRecord.code, okRecord.err).toBe(0);
  });

  it("decisions apply --by=manager rejects symlinked sibling status.jsonl escapes and outside-checkout reads before pauseOf", async () => {
    const words = "Split is right";
    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762";
    const pauseText = [
      "Question: VERIFY_GAPS",
      "From: verify",
      "Group: 1",
      "Verify attempt: 1",
      "",
      "**Q1 — Task 1 — `scripts/gate/bkit-text-ceiling.mjs` — Sensitive files:** Apply owner-approved edit?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");

    // 1. In-checkout decision file beside a sibling status.jsonl symlink escaping outside the checkout.
    const { root, logs } = checkout();
    bindManagedRun(root);
    const decision = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(decision, pauseText);
    const outsideBase = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-symlink-escape-"));
    dirs.push(outsideBase);
    const externalStatus = seedStatus(outsideBase);
    fs.appendFileSync(
      externalStatus,
      `${JSON.stringify({
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:05:00Z",
        file: path.relative(root, decision),
      })}\n`,
    );
    const externalBefore = fs.readFileSync(externalStatus, "utf-8");
    fs.symlinkSync(externalStatus, path.join(logs, "status.jsonl"));

    const symlinkApply = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${decision}`,
        "--answer=Q1=B",
        "--step=2",
        "--reason=carries out owner decision",
        `--words=${words}`,
        `--evidence=${evidence}`,
      ],
      root,
    );
    expect(symlinkApply.code, symlinkApply.err).toBe(2);
    expect(fs.readFileSync(externalStatus, "utf-8")).toBe(externalBefore);

    // 2. Outside-checkout decision file beside a malformed status.jsonl must fail with exit 2 before pauseOf reads it.
    const outsideMalformed = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-malformed-"));
    dirs.push(outsideMalformed);
    const outsideLogs = path.join(outsideMalformed, "7-x");
    fs.mkdirSync(outsideLogs, { recursive: true });
    const outsideDecision = path.join(outsideLogs, "build-decision-1-1.md");
    const outsideStatus = path.join(outsideLogs, "status.jsonl");
    fs.writeFileSync(outsideDecision, pauseText);
    fs.writeFileSync(outsideStatus, "{not valid json\n");

    const outsideApply = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${outsideDecision}`,
        "--answer=Q1=B",
        "--step=2",
        "--reason=carries out owner decision",
        `--words=${words}`,
        `--evidence=${evidence}`,
      ],
      root,
    );
    expect(outsideApply.code, outsideApply.err).toBe(2);
    expect(fs.readFileSync(outsideStatus, "utf-8")).toBe("{not valid json\n");

    // 3. decisions answers flags a manager row when the decision file lives under a symlink escaping the bound checkout.
    const outsideAnswersBase = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-answers-escape-"));
    dirs.push(outsideAnswersBase);
    const escapedDir = path.join(outsideAnswersBase, "7-x");
    fs.mkdirSync(escapedDir, { recursive: true });
    const escapedDecision = path.join(escapedDir, "build-decision-1-1.md");
    const escapedStatus = seedStatus(escapedDir);
    fs.writeFileSync(escapedDecision, pauseText);
    fs.appendFileSync(
      escapedStatus,
      `${JSON.stringify({
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-28T00:01:00Z",
        file: "docs/plans/202610/logs/7-x/build-decision-1-1.md",
        q: 1,
        answer: "Fix now — carries out owner decision (manager, 2026-12-28)",
        by: "manager",
        why: "managed-run",
        step: 2,
        words,
        evidence,
      })}\n`,
    );
    const { root: boundRoot, logs: boundLogs } = checkout();
    bindManagedRun(boundRoot);
    fs.rmSync(boundLogs, { recursive: true, force: true });
    fs.symlinkSync(escapedDir, boundLogs, "dir");

    const symlinkAnswers = await run(
      ["decisions", "answers", `--file=${path.join(boundLogs, "build-decision-1-1.md")}`],
      boundRoot,
    );
    expect(symlinkAnswers.code, symlinkAnswers.err).toBe(0);
    const answerItem = (symlinkAnswers.json.items as Array<Record<string, unknown>>)[0]!;
    expect(answerItem.answer).toBeNull();
    expect(answerItem.flag).toEqual(expect.stringContaining("outside an active managed run"));
  });

  const debugApproval = (status: string, ...extra: string[]) => [
    "decisions",
    "record",
    `--file=${status}`,
    "--workflow=debug",
    "--by=manager",
    "--chose=A) Approve",
    "--step=2",
    "--ruled-out=B=2",
    "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
    "--reason=the fix is needed",
    ...extra,
  ];
  const approvals = (status: string) =>
    fs
      .readFileSync(status, "utf-8")
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>)
      .filter((r) => r.type === "decision-answer");

  it("record --by=manager needs a runner-up and what it overturns", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    const status = seedStatus(logs);
    const owner = [
      "--words=Q226 B.1",
      "--evidence=https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218",
    ];
    const runnerUp = "--runner-up=B) Stop: the fix would wait for no reason";

    const neither = await runAsGiven(debugApproval(status, ...owner), root);
    expect(neither.code).not.toBe(0);
    expect(approvals(status)).toEqual([]);

    const noRunnerUp = await runAsGiven(debugApproval(status, ...owner, "--overturns=none"), root);
    expect(noRunnerUp.code).not.toBe(0);
    expect(noRunnerUp.err + JSON.stringify(noRunnerUp.json)).toContain("--runner-up");

    const noOverturns = await runAsGiven(debugApproval(status, ...owner, runnerUp), root);
    expect(noOverturns.code).not.toBe(0);
    expect(noOverturns.err + JSON.stringify(noOverturns.json)).toContain("--overturns");

    const overturning = await runAsGiven(
      debugApproval(status, ...owner, runnerUp, "--overturns=1376-sensitive-file-list-approved"),
      root,
    );
    expect(overturning.code, overturning.err).toBe(EXIT_OWNER_ONLY);
    expect(approvals(status)).toEqual([]);

    const ok = await runAsGiven(
      debugApproval(status, ...owner, runnerUp, "--overturns=none"),
      root,
    );
    expect(ok.code, ok.err).toBe(0);
    expect(approvals(status)).toEqual([
      expect.objectContaining({ by: "manager", overturns: "none" }),
    ]);
    expect(String(approvals(status)[0]!.runnerUp)).toContain("wait for no reason");
  });

  it("record --by=manager approves a debug edit without an owner's words", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    const status = seedStatus(logs);
    const r = await run(debugApproval(status), root);
    expect(r.code, r.err).toBe(0);
    expect(approvals(status)).toEqual([
      expect.objectContaining({
        by: "manager",
        point: "debug.sensitive-file",
        chose: "A) Approve",
      }),
    ]);
    expect(approvals(status)[0]!.words).toBeUndefined();
    expect(approvals(status)[0]!.evidence).toBeUndefined();
  });
});

describe("UNPROVEN attended worker guard and verified manager closures", () => {
  const TEST_REL = "src/sample.test.ts";
  const TEST_NAME = "handles edge case";
  const TEST_BODY = [
    'import { expect, it } from "vitest";',
    "",
    `it("${TEST_NAME}", () => {`,
    "  expect(1 + 1).toBe(2);",
    "});",
    "",
  ].join("\n");
  const TEST_REL_2 = "src/other.test.ts";
  const TEST_NAME_2 = "unprovable case";

  const sha256 = (buf: Buffer | string): string => createHash("sha256").update(buf).digest("hex");
  const gitBlob = (buf: Buffer | string): string => {
    const b = typeof buf === "string" ? Buffer.from(buf, "utf-8") : buf;
    return createHash("sha1").update(`blob ${b.length}\0`).update(b).digest("hex");
  };

  function writeTestFile(root: string, rel: string, content: string): void {
    const abs = path.join(root, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content);
  }

  function makeUnprovenFile(
    logs: string,
    items: Array<{ title: string; rec?: string; options?: string[] }>,
    filename = "build-decision-1-1.md",
  ): string {
    const out = path.join(logs, filename);
    const blocks = items.map((it, idx) => {
      const opts = it.options ?? ["Accept", "Stop"];
      const rec = it.rec ?? "A) Accept — step 3: reviewer verified history equivalence";
      return [
        `**Q${idx + 1} — ${it.title}:** Unproven test after replay. Accept it?`,
        ...opts.map((o, k) => `${String.fromCharCode(65 + k)}) ${o} — ${o.toLowerCase()} action`),
        `Recommended: ${rec}`,
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n");
    });
    fs.writeFileSync(
      out,
      ["Question: UNPROVEN", "From: tests", "Group: 1", "", ...blocks].join("\n"),
    );
    return out;
  }

  function makeProofRow(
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
      test: TEST_REL,
      testName: TEST_NAME,
      candidateBlob: gitBlob(content),
      candidateFileSha256: sha256(content),
      candidateBlock: blockHash(content, TEST_NAME),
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

  function readStatusRows(logs: string): StatusRow[] {
    const p = path.join(logs, "status.jsonl");
    if (!fs.existsSync(p)) return [];
    return fs
      .readFileSync(p, "utf-8")
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as StatusRow);
  }

  it("apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)", async () => {
    const { root, logs } = checkout();
    const status = seedStatus(logs);
    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);

    process.env.BKIT_RUNTIME = "LOCAL";
    const refused = await run(
      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
      root,
    );
    expect(refused.code, refused.err).toBe(EXIT_HARD_BLOCKERS);
    expect(refused.json).toMatchObject({ hardBlockers: [1], recorded: 0 });
    expect(answerRows(status)).toHaveLength(0);

    const owned = await run(
      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=A"],
      root,
    );
    expect(owned.code, owned.err).toBe(0);
    const afterSettled = await run(
      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
      root,
    );
    expect(afterSettled.code, afterSettled.err).toBe(0);
    expect(afterSettled.json).toMatchObject({ recorded: 0 });
    expect(answerRows(status)).toHaveLength(1);

    // Attended PLAN_REVIEW under build.plan.ask: false still auto-applies Accept (assumed).
    fs.writeFileSync(
      path.join(root, "package.json"),
      JSON.stringify({ bkit: { workflows: { build: { plan: { ask: false } } } } }),
    );
    const planFile = path.join(logs, "build-decision-1-2.md");
    fs.writeFileSync(
      planFile,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        "Pause step: 4",
        "",
        "**Q1 — Plan review:** Accept this plan?",
        "A) Accept — proceed to build",
        "B) Stop — stop here",
        "Recommended: A) Accept — step 5: plan is ready",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    expect((await run(["decisions", "counts", `--decision=${planFile}`], root)).code).toBe(0);
    const planApplied = await run(
      ["decisions", "apply", "--by=worker", `--file=${planFile}`, "--point=build.plan"],
      root,
    );
    expect(planApplied.code, planApplied.err).toBe(0);
    expect(
      answerRows(status).find((r) => path.basename(String(r.file)) === "build-decision-1-2.md"),
    ).toMatchObject({ assumed: true, by: "worker" });

    // Headless UNPROVEN keeps Accept (assumed).
    const headlessFile = makeUnprovenFile(
      logs,
      [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }],
      "build-decision-1-3.md",
    );
    expect((await run(["decisions", "counts", `--decision=${headlessFile}`], root)).code).toBe(0);
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    const headlessApplied = await run(
      ["decisions", "apply", "--by=worker", `--file=${headlessFile}`, "--point=build.verify"],
      root,
    );
    expect(headlessApplied.code, headlessApplied.err).toBe(0);
    expect(
      answerRows(status).find((r) => path.basename(String(r.file)) === "build-decision-1-3.md"),
    ).toMatchObject({ assumed: true, by: "worker", why: "headless" });
  });

  it("apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified)", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    writeTestFile(root, TEST_REL, TEST_BODY);
    const status = seedStatus(logs);
    fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);

    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${file}`,
        "--answer=Q1=A",
        "--step=3",
        "--reason=history equivalent proof verified",
      ],
      root,
    );
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(status);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      q: 1,
      by: "manager",
      why: "managed-run",
      point: "workflow:build.test-proof-equivalent",
      verified: true,
      assumed: false,
      proofRef: "proof-1",
    });
    expect(String(rows[0]!.answer)).toMatch(
      /^Accept \(verified\) — history equivalent proof verified \(manager, /,
    );
  });

  it("apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics", async () => {
    const cases: Array<{
      name: string;
      cause: string;
      nextAction: string;
      setup: (root: string, logs: string, status: string) => Promise<string>;
    }> = [
      {
        name: "missing-proof",
        cause: "missing-proof",
        nextAction: "escalate to --by=owner",
        setup: async (root, logs) => {
          writeTestFile(root, TEST_REL, TEST_BODY);
          const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
          expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
          return file;
        },
      },
      {
        name: "verdict-not-equivalent",
        cause: "verdict-not-equivalent",
        nextAction: "escalate to --by=owner",
        setup: async (root, logs, status) => {
          writeTestFile(root, TEST_REL, TEST_BODY);
          fs.appendFileSync(
            status,
            `${JSON.stringify(
              makeProofRow(TEST_BODY, {
                outcome: "red-replayed",
                reviewer: {
                  artifact: "logs/build-test-proof-1.md",
                  verdict: "REPLAY_PROVEN",
                  assertion: "asserts sum",
                  rationale: "replayed red",
                },
              }),
            )}\n`,
          );
          const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
          expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
          return file;
        },
      },
      {
        name: "blob-drift",
        cause: "blob-drift",
        nextAction: "re-run bkit tests replay",
        setup: async (root, logs, status) => {
          writeTestFile(root, TEST_REL, TEST_BODY);
          fs.appendFileSync(
            status,
            `${JSON.stringify(
              makeProofRow(TEST_BODY, {
                candidateBlock: null,
                candidateBlob: "0".repeat(40),
              }),
            )}\n`,
          );
          const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
          expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
          return file;
        },
      },
      {
        name: "block-drift",
        cause: "block-drift",
        nextAction: "re-run bkit tests replay",
        setup: async (root, logs, status) => {
          writeTestFile(
            root,
            TEST_REL,
            TEST_BODY.replace("expect(1 + 1).toBe(2);", "expect(1 + 1).toBe(3);"),
          );
          fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
          const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
          expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
          return file;
        },
      },
      {
        name: "file-hash-drift",
        cause: "file-hash-drift",
        nextAction: "re-run bkit tests replay",
        setup: async (root, logs, status) => {
          writeTestFile(root, TEST_REL, TEST_BODY);
          fs.appendFileSync(
            status,
            `${JSON.stringify(
              makeProofRow(TEST_BODY, {
                candidateBlock: null,
                candidateBlob: gitBlob(TEST_BODY),
                candidateFileSha256: "f".repeat(64),
              }),
            )}\n`,
          );
          const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
          expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
          return file;
        },
      },
      {
        name: "title-unparseable",
        cause: "title-unparseable",
        nextAction: "escalate to --by=owner",
        setup: async (root, logs, status) => {
          writeTestFile(root, TEST_REL, TEST_BODY);
          const file = makeUnprovenFile(logs, [{ title: "Task 2 — legacy unparseable title" }]);
          fs.appendFileSync(
            status,
            `${JSON.stringify({
              type: "decision-counts",
              workflow: "build",
              at: "2026-12-28T00:00:01Z",
              file: path.relative(root, file),
              provenance: 1,
            })}\n`,
          );
          return file;
        },
      },
    ];

    for (const c of cases) {
      const { root, logs } = checkout();
      bindManagedRun(root);
      const status = seedStatus(logs);
      const file = await c.setup(root, logs, status);
      process.env.BKIT_RUNTIME = "LOCAL";
      const r = await run(
        [
          "decisions",
          "apply",
          "--by=manager",
          `--file=${file}`,
          "--answer=Q1=A",
          "--step=3",
          "--reason=attempting closure",
        ],
        root,
      );
      expect(r.code, c.name).toBe(EXIT_OWNER_ONLY);
      expect(answerRows(status), c.name).toHaveLength(0);
      expect(r.err, c.name).toContain(
        `[bkit-decisions] Q1 Accept refused (${c.cause}): owner only (workflow:build.test-exception) — next: ${c.nextAction}`,
      );
    }
  });

  it("decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    writeTestFile(root, TEST_REL, TEST_BODY);
    const status = seedStatus(logs);
    fs.appendFileSync(
      status,
      `${JSON.stringify(makeProofRow(TEST_BODY, { proofId: "proof-live-1" }))}\n`,
    );
    const file = makeUnprovenFile(logs, [
      { title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` },
      { title: `Task 3 — ${TEST_REL_2} :: ${TEST_NAME_2}` },
    ]);

    const r = await run(["decisions", "counts", `--decision=${file}`], root);
    expect(r.code, r.err).toBe(0);
    const show = (r.json.show as string[]).join("\n");
    expect(show).toContain("Q1: manager may answer A) Accept (verified proof proof-live-1:");
    expect(show).toContain("Only the owner may answer B) Stop.");
    expect(show).toContain(
      "Q2: owner only (workflow:build.test-exception; cause: missing-proof — next: escalate to --by=owner).",
    );
  });

  it("mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures", async () => {
    const { root, logs } = checkout();
    writeTestFile(root, TEST_REL, TEST_BODY);
    const status = seedStatus(logs);
    fs.appendFileSync(
      status,
      [
        JSON.stringify({
          type: "test-replay-receipt",
          workflow: "build",
          at: "2026-12-28T00:00:00Z",
          run: 1,
          evidenceHash: "e".repeat(64),
          task: 2,
          originTask: 2,
          test: TEST_REL,
          testName: TEST_NAME,
          candidateBlob: gitBlob(TEST_BODY),
          candidateFileSha256: sha256(TEST_BODY),
          candidateBlock: blockHash(TEST_BODY, TEST_NAME),
          originalRed: { state: "red", blob: "a".repeat(40), block: "b".repeat(40) },
          testDiff: "",
          preFixSha: null,
          replay: { status: "skipped", skipReason: "shared-stack" },
          candidatePassed: true,
        }),
        JSON.stringify(makeProofRow(TEST_BODY)),
      ].join("\n") + "\n",
    );
    const file = makeUnprovenFile(logs, [
      { title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` },
      { title: `Task 3 — ${TEST_REL_2} :: ${TEST_NAME_2}` },
    ]);
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);

    // Standalone (no active managed-run marker) refuses manager apply.
    const standalone = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${file}`,
        "--answer=Q1=A",
        "--step=3",
        "--reason=standalone attempt",
      ],
      root,
    );
    expect(standalone.code).not.toBe(0);
    expect(answerRows(status)).toHaveLength(0);

    // Bound managed run: Q1 + Q2 together refused atomically (writes 0 rows).
    bindManagedRun(root);
    const mixed = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${file}`,
        "--answer=Q1=A",
        "--answer=Q2=A",
        "--step=5",
        "--reason=mixed batch",
      ],
      root,
    );
    expect(mixed.code).toBe(EXIT_OWNER_ONLY);
    expect(answerRows(status)).toHaveLength(0);

    // Q1 alone succeeds as verified manager closure; Q2 waived by owner.
    const q1 = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${file}`,
        "--answer=Q1=A",
        "--step=3",
        "--reason=proven item",
      ],
      root,
    );
    expect(q1.code, q1.err).toBe(0);
    const q2 = await run(
      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q2=A"],
      root,
    );
    expect(q2.code, q2.err).toBe(0);

    const block = buildBlock(readStatusRows(logs), [], [], logs);
    expect(block.testProof).toMatchObject({
      managerVerifiedClosures: 1,
      ownerWaivers: 1,
    });
  });

  it("decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    writeTestFile(root, TEST_REL, TEST_BODY);
    const status = seedStatus(logs);
    fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);

    const unprovenFile = makeUnprovenFile(
      logs,
      [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }],
      "build-decision-1-1.md",
    );
    expect((await run(["decisions", "counts", `--decision=${unprovenFile}`], root)).code).toBe(0);
    const mgr = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${unprovenFile}`,
        "--answer=Q1=A",
        "--step=3",
        "--reason=history equivalent",
      ],
      root,
    );
    expect(mgr.code, mgr.err).toBe(0);

    const challengeFile = path.join(logs, "build-decision-1-2.md");
    fs.writeFileSync(
      challengeFile,
      [
        "Question: CHALLENGE",
        "From: challenge",
        "Group: 1",
        "",
        "**Q1 — Task 4 [src/a.ts:10]:** MEDIUM: cosmetic gap. Accept it?",
        "A) Accept — accept the gap",
        "B) Fix now — fix it",
        "Recommended: A) Accept — step 5: cosmetic",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    expect((await run(["decisions", "counts", `--decision=${challengeFile}`], root)).code).toBe(0);
    process.env.BKIT_RUNTIME = "LOCAL";
    expect(
      (
        await run(
          [
            "decisions",
            "apply",
            "--by=worker",
            `--file=${challengeFile}`,
            "--point=build.challenge",
          ],
          root,
        )
      ).code,
    ).toBe(0);

    const pending = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], root);
    expect(pending.code, pending.err).toBe(0);
    expect(pending.json.count).toBe(1);
    expect(pending.json.items).toHaveLength(1);
    expect(path.basename(String(pending.json.items[0].file))).toBe("build-decision-1-2.md");
  });

  it("decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available", async () => {
    const { root, logs } = checkout();
    const manageDir = bindManagedRun(root);
    writeTestFile(root, TEST_REL, TEST_BODY);
    const status = seedStatus(logs);
    fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);

    const applied = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${file}`,
        "--answer=Q1=A",
        "--step=3",
        "--reason=history equivalent",
      ],
      root,
    );
    expect(applied.code, applied.err).toBe(0);

    const bound = await run(["decisions", "answers", `--file=${file}`], root);
    expect(bound.code, bound.err).toBe(0);
    expect(bound.json.items[0]).toMatchObject({
      q: 1,
      verified: true,
      proofRef: "proof-1",
    });
    expect(bound.json.items[0].flag).toBeUndefined();

    // Remove managed-run active marker: standalone resume flags the manager answer.
    fs.rmSync(path.join(manageDir, "active"));
    const unbound = await run(["decisions", "answers", `--file=${file}`], root);
    expect(unbound.code, unbound.err).toBe(0);
    expect(unbound.json.items[0].answer).toBeNull();
    expect(String(unbound.json.items[0].flag)).toContain(
      "manager answer outside an active managed run for 7-x",
    );

    // Owner escape hatch remains unconditionally available.
    const owner = await run(
      ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=A"],
      root,
    );
    expect(owner.code, owner.err).toBe(0);
  });

  it("apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd", async () => {
    const { main, wt, logs } = linkedWorktree();
    bindManagedRun(main);
    // Linked worktree holds the proven file; main checkout holds drifted content.
    writeTestFile(wt, TEST_REL, TEST_BODY);
    writeTestFile(
      main,
      TEST_REL,
      TEST_BODY.replace("expect(1 + 1).toBe(2);", "expect(1 + 1).toBe(999);"),
    );
    const status = seedStatus(logs);
    fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
    expect((await run(["decisions", "counts", `--decision=${file}`], wt)).code).toBe(0);

    // Invoke from `main` (different checkout than `wt` where `file` lives).
    const r = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${file}`,
        "--answer=Q1=A",
        "--step=3",
        "--reason=verified in worktree",
      ],
      main,
    );
    expect(r.code, r.err).toBe(0);
    expect(answerRows(status)[0]).toMatchObject({
      q: 1,
      by: "manager",
      verified: true,
      assumed: false,
      proofRef: "proof-1",
    });
  });

  it("verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    writeTestFile(root, TEST_REL, TEST_BODY);
    const status = seedStatus(logs);
    fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);

    const abs = path.join(root, TEST_REL);
    fs.chmodSync(abs, 0o000);
    try {
      process.env.BKIT_RUNTIME = "LOCAL";
      const applied = await run(
        [
          "decisions",
          "apply",
          "--by=manager",
          `--file=${file}`,
          "--answer=Q1=A",
          "--step=3",
          "--reason=attempting closure on unreadable test file",
        ],
        root,
      );
      expect(applied.code, applied.err).toBe(EXIT_OWNER_ONLY);
      expect(answerRows(status)).toHaveLength(0);
      expect(applied.err).toContain(
        "[bkit-decisions] Q1 Accept refused (block-drift): owner only (workflow:build.test-exception) — next: re-run bkit tests replay",
      );

      const checked = await run(["decisions", "check", `--file=${file}`], root);
      expect(checked.code, checked.err).toBe(0);
      const show = (checked.json.show as string[]).join("\n");
      expect(show).toContain(
        "Q1: owner only (workflow:build.test-exception; cause: block-drift — next: re-run bkit tests replay).",
      );
    } finally {
      fs.chmodSync(abs, 0o644);
    }
  });

  it("apply --by=manager reports blob-drift when a candidateBlock null test file is edited on disk", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    writeTestFile(root, TEST_REL, TEST_BODY);
    const status = seedStatus(logs);
    fs.appendFileSync(
      status,
      `${JSON.stringify(makeProofRow(TEST_BODY, { candidateBlock: null }))}\n`,
    );
    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);

    // Edit the live test file on disk so both gitBlobSha and sha256 drift.
    writeTestFile(root, TEST_REL, `${TEST_BODY}// edited on disk\n`);

    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${file}`,
        "--answer=Q1=A",
        "--step=3",
        "--reason=attempting closure after edit",
      ],
      root,
    );
    expect(r.code, r.err).toBe(EXIT_OWNER_ONLY);
    expect(answerRows(status)).toHaveLength(0);
    expect(r.err).toContain(
      "[bkit-decisions] Q1 Accept refused (blob-drift): owner only (workflow:build.test-exception) — next: re-run bkit tests replay",
    );
  });

  it("apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes", async () => {
    const { root, logs } = checkout();
    bindManagedRun(root);
    const rawBytes = Buffer.from([0x2f, 0x2f, 0x20, 0xff, 0xfe, 0x80, 0x0a]);
    const abs = path.join(root, TEST_REL);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, rawBytes);
    const status = seedStatus(logs);
    fs.appendFileSync(
      status,
      `${JSON.stringify(
        makeProofRow(TEST_BODY, {
          candidateBlock: null,
          candidateBlob: gitBlob(rawBytes),
          candidateFileSha256: sha256(rawBytes),
        }),
      )}\n`,
    );
    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);

    process.env.BKIT_RUNTIME = "LOCAL";
    const r = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${file}`,
        "--answer=Q1=A",
        "--step=3",
        "--reason=unmodified non-utf8 proof verified",
      ],
      root,
    );
    expect(r.code, r.err).toBe(0);
    const rows = answerRows(status);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      q: 1,
      by: "manager",
      why: "managed-run",
      point: "workflow:build.test-proof-equivalent",
      verified: true,
      assumed: false,
      proofRef: "proof-1",
    });
  });

  it("apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks", async () => {
    // Case 1: drifted candidateBlob with candidateBlock: null.
    {
      const { root, logs } = checkout();
      bindManagedRun(root);
      writeTestFile(root, TEST_REL, TEST_BODY);
      const status = seedStatus(logs);
      fs.appendFileSync(
        status,
        `${JSON.stringify(
          makeProofRow(TEST_BODY, {
            candidateBlock: null,
            candidateBlob: "0".repeat(40),
          }),
        )}\n`,
      );
      const file = makeUnprovenFile(logs, [
        {
          title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}`,
          options: ["A) Accept", "Stop"],
          rec: "A) A) Accept — step 3: reviewer verified history equivalence",
        },
      ]);
      expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
      expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);

      process.env.BKIT_RUNTIME = "LOCAL";
      const r = await run(
        [
          "decisions",
          "apply",
          "--by=manager",
          `--file=${file}`,
          "--answer=Q1=A",
          "--step=3",
          "--reason=double prefix blob drift",
        ],
        root,
      );
      expect(r.code, r.err).toBe(EXIT_OWNER_ONLY);
      expect(answerRows(status)).toHaveLength(0);
    }

    // Case 2: escaping symlink test path outside repo root.
    {
      const { root, logs } = checkout();
      bindManagedRun(root);
      const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-")));
      dirs.push(outside);
      const target = path.join(outside, "escaped.test.ts");
      fs.writeFileSync(target, TEST_BODY);
      const linkPath = path.join(root, TEST_REL);
      fs.mkdirSync(path.dirname(linkPath), { recursive: true });
      fs.symlinkSync(target, linkPath);
      const status = seedStatus(logs);
      fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
      const file = makeUnprovenFile(logs, [
        {
          title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}`,
          options: ["A) Accept", "Stop"],
          rec: "A) A) Accept — step 3: reviewer verified history equivalence",
        },
      ]);
      expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
      expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);

      process.env.BKIT_RUNTIME = "LOCAL";
      const r = await run(
        [
          "decisions",
          "apply",
          "--by=manager",
          `--file=${file}`,
          "--answer=Q1=A",
          "--step=3",
          "--reason=double prefix symlink escape",
        ],
        root,
      );
      expect(r.code, r.err).toBe(EXIT_OWNER_ONLY);
      expect(answerRows(status)).toHaveLength(0);
    }
  });
});

describe("PLAN_REVIEW sensitive-file authorization", () => {
  const readerFor = (root: string) => (rel: string) => {
    const abs = path.isAbsolute(rel) ? rel : path.join(root, rel);
    return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
  };

  it("owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits", async () => {
    const { root, logs } = checkout();
    fs.writeFileSync(
      path.join(root, "package.json"),
      JSON.stringify({
        name: "demo",
        private: true,
        bkit: { workflows: { build: { plan: { ask: false } } } },
      }),
    );
    fs.writeFileSync(
      path.join(root, "docs/plans/202610/7-x-plan.md"),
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
    bindManagedRun(root);

    const sensitivePause = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      sensitivePause,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        "Pause step: 4",
        "",
        "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache step. Choosing Accept approves those listed edits. Accept the plan?",
        "A) Accept — the plan is built and the listed sensitive-file changes are approved",
        "B) Stop — the run ends here with a handover; the next run resumes here",
        "Recommended: none — only you can approve a sensitive-file change",
        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
        "",
      ].join("\n"),
    );
    seedStatus(logs);
    const counted = await run(["decisions", "counts", `--decision=${sensitivePause}`], root);
    expect(counted.code, counted.err).toBe(0);

    const readRel = readerFor(root);
    const q1 = decisionItems(readRel, sensitivePause)[0]!;
    expect(whoMayAnswer(readRel, sensitivePause, q1, "Accept")).toMatchObject({ by: "owner" });

    // Worker auto-accept is refused even when build.plan.ask is false.
    const workerApply = await run(
      ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${sensitivePause}`],
      root,
    );
    expect(workerApply.code).toBe(EXIT_HARD_BLOCKERS);
    expect(workerApply.json.applied).toEqual([]);
    expect(workerApply.json.hardBlockers).toEqual([1]);

    // Manager Accept is refused on a PLAN_REVIEW listing sensitive-file changes.
    const managerApply = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${sensitivePause}`,
        "--answer=Q1=A",
        "--step=5",
        "--reason=ready",
      ],
      root,
    );
    expect(managerApply.code).toBe(EXIT_OWNER_ONLY);

    // Owner Accept authorizes only the listed sensitive-file changes, including across resume.
    const ownerApply = await run(
      ["decisions", "apply", "--by=owner", `--file=${sensitivePause}`, "--answer=Q1=A"],
      root,
    );
    expect(ownerApply.code, ownerApply.err).toBe(0);

    const answers = await run(["decisions", "answers", `--file=${sensitivePause}`], root);
    expect(answers.code, answers.err).toBe(0);
    expect(answers.json.status).toBe("DECIDED");
    expect(answers.json.approvedSensitive).toContain(".github/workflows/ci.yml");
    expect(answers.json.approvedSensitive).toContain("add cache step");
    expect(answers.json.approvedSensitive).not.toContain(".github/workflows/release.yml");

    // Re-reading on resume preserves the verified owner-approved list.
    const resumed = await run(["decisions", "answers", `--file=${sensitivePause}`], root);
    expect(resumed.code, resumed.err).toBe(0);
    expect(resumed.json.approvedSensitive).toBe(answers.json.approvedSensitive);

    // Generic PLAN_REVIEW omitting Sensitive-file changes never authorizes sensitive edits.
    const generic = checkout();
    fs.writeFileSync(
      path.join(generic.root, "docs/plans/202610/7-x-plan.md"),
      [
        "# Feature Plan",
        "",
        "## Breaking Changes & Naming Review",
        "**Sensitive-file changes:** None.",
        "",
      ].join("\n"),
    );
    seedStatus(generic.logs);
    const genericPause = path.join(generic.logs, "build-decision-1-2.md");
    fs.writeFileSync(
      genericPause,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        "Pause step: 4",
        "",
        "**Q1 — Plan review:** The plan is ready to build. Accept it?",
        "A) Accept — the plan is built",
        "B) Stop — the run ends here",
        "Recommended: A) Accept — step 5: the plan is ready to build",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    expect(
      (await run(["decisions", "counts", `--decision=${genericPause}`], generic.root)).code,
    ).toBe(0);
    expect(
      (
        await run(
          ["decisions", "apply", "--by=owner", `--file=${genericPause}`, "--answer=Q1=A"],
          generic.root,
        )
      ).code,
    ).toBe(0);
    const genericAnswers = await run(
      ["decisions", "answers", `--file=${genericPause}`],
      generic.root,
    );
    expect(genericAnswers.code, genericAnswers.err).toBe(0);
    expect(genericAnswers.json.approvedSensitive).toBeFalsy();

    // Forged worker or manager answer rows on a sensitive PLAN_REVIEW never authorize edits.
    const workerForged = path.join(logs, "build-decision-1-3.md");
    fs.copyFileSync(sensitivePause, workerForged);
    expect((await run(["decisions", "counts", `--decision=${workerForged}`], root)).code).toBe(0);
    fs.appendFileSync(
      path.join(logs, "status.jsonl"),
      JSON.stringify({
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-27T00:05:00Z",
        file: path.relative(root, workerForged),
        q: 1,
        answer: "Accept (assumed) — ready",
        by: "worker",
        questionHash: planReviewHash(fs.readFileSync(workerForged, "utf-8")),
        assumed: true,
      }) + "\n",
    );
    const workerAnswers = await run(["decisions", "answers", `--file=${workerForged}`], root);
    expect(workerAnswers.code, workerAnswers.err).toBe(0);
    expect(workerAnswers.json.approvedSensitive).toBeFalsy();

    const managerForged = path.join(logs, "build-decision-1-4.md");
    fs.copyFileSync(sensitivePause, managerForged);
    expect((await run(["decisions", "counts", `--decision=${managerForged}`], root)).code).toBe(0);
    fs.appendFileSync(
      path.join(logs, "status.jsonl"),
      JSON.stringify({
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-27T00:06:00Z",
        file: path.relative(root, managerForged),
        q: 1,
        answer: "Accept — ready",
        by: "manager",
        questionHash: planReviewHash(fs.readFileSync(managerForged, "utf-8")),
        assumed: false,
      }) + "\n",
    );
    const managerAnswers = await run(["decisions", "answers", `--file=${managerForged}`], root);
    expect(managerAnswers.code, managerAnswers.err).toBe(0);
    expect(managerAnswers.json.approvedSensitive).toBeFalsy();
  });

  it("whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions", async () => {
    const { root, logs } = checkout();
    seedStatus(logs);
    const readRel = readerFor(root);

    const boldPause = path.join(logs, "build-decision-2-1.md");
    fs.writeFileSync(
      boldPause,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        "Pause step: 4",
        "",
        "**Q1 — Plan review:** **Sensitive-file changes**: `.github/workflows/ci.yml` — add cache step. Accept approves them.",
        "A) Accept — approve and build",
        "B) Stop — hand over",
        "Recommended: A) Accept — step 5: ready",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    const boldItems = decisionItems(readRel, boldPause);
    expect(whoMayAnswer(readRel, boldPause, boldItems[0]!, "Accept")).toMatchObject({
      by: "owner",
    });
    const boldApplied = applyRecommendations(boldItems, false, "codex", "ask:false", {
      question: "PLAN_REVIEW",
    });
    expect(boldApplied.hardBlockers).toEqual([1]);
    expect(boldApplied.applied).toEqual([]);

    const prosePrecededPause = path.join(logs, "build-decision-2-2.md");
    fs.writeFileSync(
      prosePrecededPause,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        "Pause step: 4",
        "",
        "**Q1 — Plan review:** This change updates how `Sensitive-file changes:` is parsed.",
        "**Sensitive-file changes**:",
        "- `.github/workflows/ci.yml` — add cache step",
        "Accept approves them.",
        "A) Accept — approve and build",
        "B) Stop — hand over",
        "Recommended: A) Accept — step 5: ready",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    const proseItems = decisionItems(readRel, prosePrecededPause);
    expect(whoMayAnswer(readRel, prosePrecededPause, proseItems[0]!, "Accept")).toMatchObject({
      by: "owner",
    });
    const proseApplied = applyRecommendations(proseItems, false, "codex", "ask:false", {
      question: "PLAN_REVIEW",
    });
    expect(proseApplied.hardBlockers).toEqual([1]);
    expect(proseApplied.applied).toEqual([]);

    const genericMentionPause = path.join(logs, "build-decision-2-3.md");
    fs.writeFileSync(
      genericMentionPause,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        "Pause step: 4",
        "",
        "**Q1 — Plan review:** The plan updates how `Sensitive-file changes:` is parsed without touching any sensitive files. Accept the plan?",
        "A) Accept — approve and build",
        "B) Stop — hand over",
        "Recommended: A) Accept — step 5: ready",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    expect(
      (await run(["decisions", "counts", `--decision=${genericMentionPause}`], root)).code,
    ).toBe(0);
    const genericItems = decisionItems(readRel, genericMentionPause);
    expect(whoMayAnswer(readRel, genericMentionPause, genericItems[0]!, "Accept")).toMatchObject({
      by: "manager",
    });
    const genericApplied = applyRecommendations(genericItems, false, "codex", "ask:false", {
      question: "PLAN_REVIEW",
    });
    expect(genericApplied.hardBlockers).toEqual([]);
    expect(genericApplied.applied).toEqual([1]);

    expect(
      (
        await run(
          ["decisions", "apply", "--by=owner", `--file=${genericMentionPause}`, "--answer=Q1=A"],
          root,
        )
      ).code,
    ).toBe(0);
    const genericAnswers = await run(
      ["decisions", "answers", `--file=${genericMentionPause}`],
      root,
    );
    expect(genericAnswers.code, genericAnswers.err).toBe(0);
    expect(genericAnswers.json.approvedSensitive).toBeFalsy();
  });

  it("whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes", async () => {
    const { root, logs } = checkout();
    const planRel = "docs/plans/202610/7-x-plan.md";
    fs.writeFileSync(
      path.join(root, planRel),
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
    seedStatus(logs);

    const genericPause = path.join(logs, "build-decision-3-1.md");
    fs.writeFileSync(
      genericPause,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        `Plan: ${planRel}`,
        "Pause step: 4",
        "",
        "**Q1 — Plan review:** The plan is ready to build. Accept it?",
        "A) Accept — the plan is built",
        "B) Stop — the run ends here",
        "Recommended: A) Accept — step 5: the plan is ready to build",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    expect((await run(["decisions", "counts", `--decision=${genericPause}`], root)).code).toBe(0);

    const readRel = readerFor(root);
    const q1 = decisionItems(readRel, genericPause)[0]!;
    expect(whoMayAnswer(readRel, genericPause, q1, "Accept")).toEqual({
      by: "owner",
      point: "workflow:build.sensitive-file",
    });
    expect(checkProblem(readRel, genericPause)).not.toBeNull();

    const workerApply = await run(
      ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${genericPause}`],
      root,
    );
    expect(workerApply.code).not.toBe(0);
    expect(workerApply.json?.applied).not.toEqual([1]);

    const managerApply = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${genericPause}`,
        "--answer=Q1=A",
        "--step=5",
        "--reason=ready",
      ],
      root,
    );
    expect(managerApply.code).not.toBe(0);

    // Even when a sensitive PLAN_REVIEW lists the changes with Recommended: none, a forged
    // non-owner/assumed answer row must be refused by routeProblem.
    const forgedPause = path.join(logs, "build-decision-3-2.md");
    fs.writeFileSync(
      forgedPause,
      [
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
      ].join("\n"),
    );
    expect((await run(["decisions", "counts", `--decision=${forgedPause}`], root)).code).toBe(0);
    fs.appendFileSync(
      path.join(logs, "status.jsonl"),
      JSON.stringify({
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-27T00:08:00Z",
        file: path.relative(root, forgedPause),
        q: 1,
        answer: "Accept (assumed) — ready",
        by: "worker",
        assumed: true,
        questionHash: planReviewHash(fs.readFileSync(forgedPause, "utf-8")),
      }) + "\n",
    );
    expect(routeProblem(readRel, forgedPause)).toEqual(
      expect.stringContaining("requires an unassumed owner Accept"),
    );
  });

  it("decisions answers, check, apply --by=worker and route resolve Plan: against the decision checkout root when build.plan.ask is false", async () => {
    const { root, logs } = checkout();
    const { root: otherCwd } = checkout();
    fs.writeFileSync(
      path.join(root, "package.json"),
      JSON.stringify({ bkit: { workflows: { build: { plan: { ask: false } } } } }, null, 2),
    );

    const planRel = "docs/plans/202610/7-x-plan.md";
    fs.writeFileSync(
      path.join(root, planRel),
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
    seedStatus(logs);

    // 1. Valid owner-approved PLAN_REVIEW read from a different cwd must return approvedSensitive.
    const approvedPause = path.join(logs, "build-decision-4-1.md");
    fs.writeFileSync(
      approvedPause,
      [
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
      ].join("\n"),
    );
    expect((await run(["decisions", "counts", `--decision=${approvedPause}`], root)).code).toBe(0);
    expect(
      (
        await run(
          ["decisions", "apply", "--by=owner", `--file=${approvedPause}`, "--answer=Q1=A"],
          root,
        )
      ).code,
    ).toBe(0);
    const answersOut = await run(["decisions", "answers", `--file=${approvedPause}`], otherCwd);
    expect(answersOut.code, answersOut.err).toBe(0);
    expect(answersOut.json.approvedSensitive).toBe("`.github/workflows/ci.yml` — add cache step");

    // 2. Generic PLAN_REVIEW for unticked sensitive plan with build.plan.ask: false must be
    // rejected by `decisions check` and `decisions apply --by=worker` even when process.cwd() !== root.
    const genericPause = path.join(logs, "build-decision-4-2.md");
    fs.writeFileSync(
      genericPause,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        `Plan: ${planRel}`,
        "Pause step: 4",
        "",
        "**Q1 — Plan review:** The plan is ready to build. Accept it?",
        "A) Accept — the plan is built",
        "B) Stop — the run ends here",
        "Recommended: A) Accept — step 5: the plan is ready to build",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    expect((await run(["decisions", "counts", `--decision=${genericPause}`], root)).code).toBe(0);

    const checkOut = await run(["decisions", "check", `--file=${genericPause}`], otherCwd);
    expect(checkOut.code).toBe(6);
    expect(checkOut.json.problem).toEqual(expect.stringContaining("Sensitive-file changes"));

    const workerOut = await run(
      ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${genericPause}`],
      root,
    );
    expect(workerOut.code).toBe(6);
    expect(workerOut.json.applied).toEqual([]);

    // 3. Relabelled From: plan pause must still honor planHasUntickedSensitive in applyRecommendations.
    const relabelledItems = decisionItems(readerFor(root), genericPause);
    const relabelledApplied = applyRecommendations(relabelledItems, false, "LOCAL", "ask:false", {
      question: "OTHER_PLAN",
      planHasUntickedSensitive: true,
    });
    expect(relabelledApplied.applied).toEqual([]);
    expect(relabelledApplied.hardBlockers).toEqual([1]);

    // 4. `decisions route` must refuse an assumed worker Accept on a sensitive PLAN_REVIEW even from otherCwd.
    const forgedPause = path.join(logs, "build-decision-4-3.md");
    fs.writeFileSync(
      forgedPause,
      [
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
      ].join("\n"),
    );
    expect((await run(["decisions", "counts", `--decision=${forgedPause}`], root)).code).toBe(0);
    fs.appendFileSync(
      path.join(logs, "status.jsonl"),
      JSON.stringify({
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-27T00:08:00Z",
        file: path.relative(root, forgedPause),
        q: 1,
        answer: "Accept (assumed) — ready",
        by: "worker",
        questionHash: planReviewHash(fs.readFileSync(forgedPause, "utf-8")),
        assumed: true,
      }) + "\n",
    );
    const routeOut = await run(["decisions", "route", `--file=${forgedPause}`], otherCwd);
    expect(routeOut.code).toBe(6);
    expect(routeOut.json.problem).toEqual(expect.stringContaining("owner Accept"));
  });

  it("decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses", async () => {
    const { root, logs } = checkout();
    const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-outside-"));
    dirs.push(outsideDir);
    fs.writeFileSync(
      path.join(root, "package.json"),
      JSON.stringify({ bkit: { workflows: { build: { plan: { ask: false } } } } }, null, 2),
    );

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
      "# Benign Plan",
      "",
      "## Breaking Changes & Naming Review",
      "**Sensitive-file changes:** None.",
      "",
    ].join("\n");

    const runPlanRel = "docs/plans/202610/7-x-plan.md";
    const mistypedPlanRel = "docs/plans/202610/other-plan.md";
    fs.writeFileSync(path.join(root, runPlanRel), sensitivePlan);
    fs.writeFileSync(path.join(root, mistypedPlanRel), benignPlan);

    const outsideBenignAbs = path.join(outsideDir, "outside-benign-plan.md");
    const outsideSensitiveAbs = path.join(outsideDir, "outside-sensitive-plan.md");
    fs.writeFileSync(outsideBenignAbs, benignPlan);
    fs.writeFileSync(outsideSensitiveAbs, sensitivePlan);

    const symlinkBenignRel = "docs/plans/202610/symlink-benign-plan.md";
    const symlinkSensitiveRel = "docs/plans/202610/symlink-sensitive-plan.md";
    fs.symlinkSync(outsideBenignAbs, path.join(root, symlinkBenignRel));
    fs.symlinkSync(outsideSensitiveAbs, path.join(root, symlinkSensitiveRel));

    seedStatus(logs);

    const badPlanHeaders = [
      mistypedPlanRel,
      path.relative(root, outsideBenignAbs),
      outsideBenignAbs,
      symlinkBenignRel,
    ];
    for (const [idx, badPlan] of badPlanHeaders.entries()) {
      const pause = path.join(logs, `build-decision-5-${idx + 1}.md`);
      fs.writeFileSync(
        pause,
        [
          "Question: PLAN_REVIEW",
          "From: plan",
          `Plan: ${badPlan}`,
          "Pause step: 4",
          "",
          "**Q1 — Plan review:** The plan is ready to build. Accept it?",
          "A) Accept — the plan is built",
          "B) Stop — the run ends here",
          "Recommended: A) Accept — step 5: the plan is ready to build",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      );
      expect((await run(["decisions", "counts", `--decision=${pause}`], root)).code).toBe(0);

      const checkOut = await run(["decisions", "check", `--file=${pause}`], root);
      expect(checkOut.code, `check ${badPlan}`).toBe(EXIT_BAD_DECISION);

      const workerOut = await run(
        ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${pause}`],
        root,
      );
      expect(workerOut.code, `worker ${badPlan}`).not.toBe(0);
      expect(workerOut.json?.applied, `worker applied ${badPlan}`).not.toEqual([1]);

      const managerOut = await run(
        [
          "decisions",
          "apply",
          "--by=manager",
          `--file=${pause}`,
          "--answer=Q1=A",
          "--step=5",
          "--reason=ready",
        ],
        root,
      );
      expect(managerOut.code, `manager ${badPlan}`).not.toBe(0);
    }

    // Owner-accepted PLAN_REVIEW whose Plan: escapes the checkout must not authorize approvedSensitive.
    for (const [idx, escapingSensitive] of [
      path.relative(root, outsideSensitiveAbs),
      outsideSensitiveAbs,
      symlinkSensitiveRel,
    ].entries()) {
      const pause = path.join(logs, `build-decision-6-${idx + 1}.md`);
      fs.writeFileSync(
        pause,
        [
          "Question: PLAN_REVIEW",
          "From: plan",
          `Plan: ${escapingSensitive}`,
          "Pause step: 4",
          "",
          "**Q1 — Plan review:**",
          "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
          "A) Accept — approve and build",
          "B) Stop — hand over",
          "Recommended: none — only you can approve a sensitive-file change",
          "Default if unanswered: the run waits for you",
          "",
        ].join("\n"),
      );
      expect((await run(["decisions", "counts", `--decision=${pause}`], root)).code).toBe(0);
      fs.appendFileSync(
        path.join(logs, "status.jsonl"),
        `${JSON.stringify({
          type: "decision-answer",
          workflow: "build",
          at: "2026-12-28T00:05:00Z",
          file: path.relative(root, pause),
          q: 1,
          answer: "Accept — approve and build",
          by: "owner",
          questionHash: planReviewHash(fs.readFileSync(pause, "utf-8")),
          assumed: false,
        })}\n`,
      );
      const answersOut = await run(["decisions", "answers", `--file=${pause}`], root);
      expect(answersOut.code, answersOut.err).toBe(0);
      expect(answersOut.json.approvedSensitive, escapingSensitive).toBeNull();
    }
  });
});

describe("sensitive-file list in decisions check and apply", () => {
  const seed = (entry: string[]) => {
    const { root, logs } = checkout();
    fs.writeFileSync(
      path.join(root, "package.json"),
      JSON.stringify({ bkit: { workflows: { build: { plan: { ask: false } } } } }),
    );
    fs.writeFileSync(
      path.join(root, "docs/plans/202610/7-x-plan.md"),
      [
        "# Plan",
        "",
        "## Breaking Changes & Naming Review",
        ...entry,
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );
    bindManagedRun(root);
    seedStatus(logs);
    const pause = path.join(logs, "build-decision-1-1.md");
    fs.writeFileSync(
      pause,
      [
        "Question: PLAN_REVIEW",
        "From: plan",
        "Pause step: 4",
        "",
        "**Q1 — Plan review:** Is the plan ready?",
        "A) Accept — build",
        "B) Stop — stop",
        "Recommended: A) Accept — step 5: the plan is ready",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    return { root, pause };
  };

  it("lets a worker accept a plan whose list is an explained None", async () => {
    const { root, pause } = seed([
      "**Sensitive-file changes:** None. The plan edits no CI workflow, hook, guard, secret or release file.",
    ]);
    expect((await run(["decisions", "counts", `--decision=${pause}`], root)).code).toBe(0);
    const applied = await run(
      ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${pause}`],
      root,
    );
    expect(applied.code, applied.err).toBe(0);
  });

  it("refuses a question that omits a fenced diff", async () => {
    const { root, pause } = seed([
      "**Sensitive-file changes:**",
      "",
      "- `.github/workflows/ci.yml`: apply exactly this diff:",
      "",
      "  ```diff",
      "  -  needs: [security]",
      "  ```",
    ]);
    fs.writeFileSync(
      pause,
      fs
        .readFileSync(pause, "utf-8")
        .replace(
          "Is the plan ready?",
          "Is the plan ready?\nSensitive-file changes: - `.github/workflows/ci.yml`: apply exactly this diff:",
        )
        .replace(/Recommended: .*/, "Recommended: none — only you can approve it"),
    );
    expect((await run(["decisions", "counts", `--decision=${pause}`], root)).code).toBe(0);
    const checked = await run(["decisions", "check", `--file=${pause}`], root);
    expect(checked.code).toBe(6);
    expect(checked.json.problem).toEqual(expect.stringContaining("omits"));
  });
});

describe("the questionHash of a plan review answer", () => {
  const planRel = "docs/plans/202610/7-x-plan.md";
  const ciChange = "`.github/workflows/ci.yml` — add cache step";
  const releaseChange = "`.github/workflows/release.yml` — bump node";

  const writePlan = (root: string, entry: string) =>
    fs.writeFileSync(
      path.join(root, planRel),
      [
        "# Feature Plan",
        "",
        "## Breaking Changes & Naming Review",
        `**Sensitive-file changes:** ${entry}`,
        "",
        "### Human Confirmation",
        "- [ ] **Breaking Changes confirmed**",
        "",
      ].join("\n"),
    );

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

  function setup(entry: string) {
    const { root, logs } = checkout();
    fs.writeFileSync(
      path.join(root, "package.json"),
      JSON.stringify({ bkit: { workflows: { build: { plan: { ask: false } } } } }),
    );
    writePlan(root, entry);
    seedStatus(logs);
    return { root, logs, pause: path.join(logs, "build-decision-1-1.md") };
  }
  const count = async (root: string, pause: string) => {
    const r = await run(["decisions", "counts", `--decision=${pause}`], root);
    expect(r.code, r.err).toBe(0);
  };
  const ownerAccept = async (root: string, pause: string) => {
    const r = await run(
      ["decisions", "apply", "--by=owner", `--file=${pause}`, "--answer=Q1=A"],
      root,
    );
    expect(r.code, r.err).toBe(0);
  };
  const answersOf = async (root: string, pause: string) => {
    const r = await run(["decisions", "answers", `--file=${pause}`], root);
    expect(r.code, r.err).toBe(0);
    return r.json;
  };
  const answerRowOf = (pause: string) =>
    statusRows(pause)
      .filter((r) => r.type === "decision-answer")
      .at(-1);
  /** Accepts `shown`, then writes the plan and the question with `change` and checks again. */
  async function acceptThenRewrite(shown: string | null, change: string) {
    const { root, pause } = setup(shown ?? "None.");
    fs.writeFileSync(pause, review(shown));
    await count(root, pause);
    await ownerAccept(root, pause);
    writePlan(root, change);
    fs.writeFileSync(pause, review(change));
    await count(root, pause);
    const checked = await run(["decisions", "check", `--file=${pause}`], root);
    expect(checked.code, checked.err).toBe(0);
    return { root, pause };
  }

  it("an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question", async () => {
    const { root, pause } = await acceptThenRewrite(null, ciChange);
    const answers = await answersOf(root, pause);
    expect(answers.approvedSensitive).toBeNull();
    expect(answers.status).toBe("OPEN");
    expect(answers.items[0].answer).toBeNull();
    const worker = await run(
      ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${pause}`],
      root,
    );
    expect(worker.code).toBe(EXIT_HARD_BLOCKERS);
    expect(worker.json.hardBlockers).toEqual([1]);
  });

  it("an owner Accept does not approve a PLAN_REVIEW list written after it", async () => {
    for (const shown of [ciChange, null]) {
      const { root, pause } = await acceptThenRewrite(shown, releaseChange);
      const answers = await answersOf(root, pause);
      expect.soft(answers.approvedSensitive, String(shown)).toBeNull();
      expect.soft(answers.items[0].answer, String(shown)).toBeNull();
    }
  });

  it("decisions apply stores the questionHash of a plan review for owner, manager and worker answers", async () => {
    const owner = setup(ciChange);
    fs.writeFileSync(owner.pause, review(ciChange));
    await count(owner.root, owner.pause);
    await ownerAccept(owner.root, owner.pause);
    expect(answerRowOf(owner.pause)).toMatchObject({
      by: "owner",
      questionHash: planReviewHash(review(ciChange)),
    });

    const manager = setup("None.");
    bindManagedRun(manager.root);
    fs.writeFileSync(manager.pause, review(null));
    await count(manager.root, manager.pause);
    const managed = await run(
      [
        "decisions",
        "apply",
        "--by=manager",
        `--file=${manager.pause}`,
        "--answer=Q1=A",
        "--step=5",
        "--reason=ready",
      ],
      manager.root,
    );
    expect(managed.code, managed.err).toBe(0);
    expect(answerRowOf(manager.pause)).toMatchObject({
      by: "manager",
      questionHash: planReviewHash(review(null)),
    });

    const worker = setup("None.");
    fs.writeFileSync(worker.pause, review(null));
    await count(worker.root, worker.pause);
    const applied = await run(
      ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${worker.pause}`],
      worker.root,
    );
    expect(applied.code, applied.err).toBe(0);
    expect(answerRowOf(worker.pause)).toMatchObject({
      by: "worker",
      questionHash: planReviewHash(review(null)),
    });

    const deferred = await run(
      ["decisions", "pending", "--fid=7-x", "--month=202610", "--defer"],
      worker.root,
    );
    expect(deferred.code, deferred.err).toBe(0);
    expect(answerRowOf(worker.pause)).toMatchObject({
      by: "ship",
      questionHash: planReviewHash(review(null)),
    });
  });

  it("an owner Stop on a plan review stands after the question is reworded and a headless worker answers it", async () => {
    const { root, pause } = setup("None.");
    fs.writeFileSync(pause, review(null));
    await count(root, pause);
    const stopped = await run(
      ["decisions", "apply", "--by=owner", `--file=${pause}`, "--answer=Q1=B"],
      root,
    );
    expect(stopped.code, stopped.err).toBe(0);
    const stopRow = answerRowOf(pause);
    const reworded = review(null).replace("Is the plan ready?", "Is the plan ready to build?");
    expect(planReviewHash(reworded)).not.toBe(planReviewHash(review(null)));
    expect(stopRow).toMatchObject({ by: "owner", questionHash: planReviewHash(review(null)) });

    fs.writeFileSync(pause, reworded);
    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    await run(["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${pause}`], root);
    const answers = await answersOf(root, pause);
    expect(answers.items[0]).toMatchObject({ by: "owner" });
    expect(answers.items[0].answer).toMatch(/^Stop/);
    const routed = await run(["decisions", "route", `--file=${pause}`], root);
    expect(routed.code).toBe(6);
  });

  it("an owner rejection at ship stands after the plan review question is reworded", async () => {
    const { root, logs, pause } = setup("None.");
    fs.writeFileSync(pause, review(null));
    await count(root, pause);
    const applied = await run(
      ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${pause}`],
      root,
    );
    expect(applied.code, applied.err).toBe(0);
    const reason = path.join(logs, "reason.md");
    fs.writeFileSync(reason, "not ready\n");
    const rejected = await run(
      [
        "decisions",
        "apply",
        "--by=owner",
        `--file=${pause}`,
        "--q=1",
        "--reject",
        `--reason-file=${reason}`,
      ],
      root,
    );
    expect(rejected.code, rejected.err).toBe(0);
    expect(answerRowOf(pause)).toMatchObject({
      by: "owner",
      rejected: true,
      questionHash: planReviewHash(review(null)),
    });

    const reworded = review(null).replace("Is the plan ready?", "Is the plan ready to build?");
    fs.writeFileSync(pause, reworded);
    const answers = await answersOf(root, pause);
    expect(answers.items[0]).toMatchObject({ by: "owner", rejected: true });
    expect(answers.items[0].answer).toMatch(/^Accept/);
  });

  it("line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are", async () => {
    const { root, pause } = setup(ciChange);
    fs.writeFileSync(pause, review(ciChange));
    await count(root, pause);
    await ownerAccept(root, pause);
    expect(answerRowOf(pause)).toMatchObject({ questionHash: planReviewHash(review(ciChange)) });

    const rewritten = `${review(ciChange)
      .replace("Is the plan ready?", "Is the plan ready?   ")
      .replace("add cache step\n\n", "add cache step  \n\n\n\n")}\nOwner (2026-12-29): go ahead\n`;
    fs.writeFileSync(pause, rewritten.replace(/\n/g, "\r\n"));
    const answers = await answersOf(root, pause);
    expect(answers.status).toBe("DECIDED");
    expect(answers.items[0]).toMatchObject({ by: "owner" });
    expect(answers.approvedSensitive).toBe(ciChange);
  });

  it("decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list", async () => {
    const { root, logs, pause } = setup(ciChange);
    fs.writeFileSync(pause, review(null));
    await count(root, pause);
    fs.appendFileSync(
      path.join(logs, "status.jsonl"),
      `${JSON.stringify({
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-29T00:05:00Z",
        file: path.relative(root, pause),
        q: 1,
        answer: "Accept (assumed) — ready",
        by: "worker",
        assumed: true,
        questionHash: planReviewHash(review(null)),
      })}\n`,
    );
    const pending = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], root);
    expect(pending.code, pending.err).toBe(0);
    expect(pending.json.count).toBe(1);
    expect(pending.json.items[0]).toMatchObject({ q: 1, state: "pending" });

    const checked = await run(["decisions", "check", `--file=${pause}`], root);
    expect(checked.code).toBe(6);
    expect(checked.json.problem).toEqual(expect.stringContaining("Sensitive-file changes"));
  });
});
