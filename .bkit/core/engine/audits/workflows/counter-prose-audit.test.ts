/**
 * audits/workflows/counter-prose-audit.test.ts
 *
 * Attempt counters are derived from status.jsonl by `bkit counters derive|run|rows`,
 * by `bkit steps finish --attempt=next|--attempt-of=<step>:<pos>|--count-field=`, and
 * by `bkit counters route --of=<step>:<pos>`, which also compares them to their cap; what those commands
 * compute (positions, de-dupe, run boundaries, a resume keeping its run number,
 * the ask points' limits) is pinned in commands/workflow/counters.test.ts. This audit
 * pins the WIRING the commands cannot see — every rule below is a way a
 * workflow could hand a model-authored number to a router or a status row:
 *
 *   1. No bare `*_ATTEMPT` token and no counter arithmetic in prose: a prose
 *      "increment X" or "X + 1" is the model computing the counter.
 *   2. Every ask point is live (read by `--point=` in a routing block), and
 *      every point a workflow names exists — an unknown point exits 2.
 *   3. Commit cadence: a counted step's row-writing block commits in-block (so
 *      its `parentSha` advances and the next attempt counts as distinct), or is
 *      on an explicit exemption list.
 *   4. Completeness: every fenced block that reads `$COUNTER` (to route on it
 *      or write it) derives it in the same block through a command (or lets
 *      the routing / writing command derive it with `--of` / `--attempt-of`) — shell
 *      state does not survive between orchestrator Bash calls, so a variable
 *      used without being set in-block is model-authored. No counter is
 *      derived by raw jq over status.jsonl. Routing and writing
 *      flags never take a held `{COUNTER}` placeholder; display-only uses
 *      (filenames, comment headers) may, since a command printed that value
 *      earlier in the same step.
 *   5. No shell arithmetic on a counter: positions (next / current / count) are
 *      the command's job.
 *   6. Mapping: each block derives the RIGHT counter for the row it writes.
 *   7. No raw status.jsonl field feeds `$(( ))` (arithmetic-injection sink).
 *   8. A block routing on `$DEBUG_MODE` / `$PUSH_MODE` reads it from `bkit status route`
 *      in-block.
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

import { ASK_POINTS, SETTLE_POINTS } from "../../shared/settings";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const REPO_ROOT = path.resolve(__dirname, "../../../../..");

it("bkit-build routes verify, holistic, and tests via loops next with zero counters route calls while keeping ask points, exhausted-limit pauses, and attempt counters live", () => {
  const text = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"), "utf8");
  expect(text).not.toContain("counters route");
  for (const loop of ["verify", "holistic", "tests"]) {
    expect(text).toMatch(new RegExp(`loops next[^\\n]*--loop=${loop}`));
    expect(text).toContain(`build.${loop}`);
  }
  for (const counter of ["VERIFY_ATTEMPT", "HOLISTIC_ATTEMPT", "TEST_ATTEMPT"])
    expect(text).toContain(counter);
  expect(text).not.toMatch(/(?:limit|allowance)[^\n]*(?:used up|exhausted)[^\n]*Failure Path/i);
  expect(text).toContain("Decision Pause");
});

/**
 * Strip all fenced code blocks (``` ... ``` or wider). The backreference
 * requires the SAME backtick count on open and close, so a 4-backtick outer
 * fence closes only on another 4-backtick line, skipping nested 3-backtick
 * markers in between.
 */
function stripFencedBlocks(content: string): string {
  return content.replace(/^([ \t]*)(`{3,})[\w]*\n[\s\S]*?^[ \t]*\2[ \t]*$/gm, "");
}

/** Every fenced block body, with its offset in the file. */
function fencedBlocks(content: string): Array<{ start: number; block: string }> {
  const out: Array<{ start: number; block: string }> = [];
  for (const m of content.matchAll(/^[ \t]*(`{3,})[\w]*\n([\s\S]*?)^[ \t]*\1[ \t]*$/gm)) {
    out.push({ start: m.index ?? 0, block: m[2]! });
  }
  return out;
}

/** Read a file relative to REPO_ROOT; empty string if missing. */
function readRepo(rel: string): string {
  const p = path.join(REPO_ROOT, rel);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : "";
}

const WORKFLOW_FILES = [
  ".bkit/core/workflows/bkit-build.md",
  ".bkit/core/workflows/bkit-debug.md",
  ".bkit/core/workflows/bkit-plan.md",
  ".bkit/core/workflows/bkit-design.md",
  ".bkit/core/workflows/bkit-ship.md",
];

const realFiles = () =>
  WORKFLOW_FILES.map((p) => ({ path: p, content: readRepo(p) })).filter((f) => f.content !== "");

type Corpus = Array<{ path: string; content: string }>;

/** `NAME=$("{BKIT}" counters derive|run|rows ...)` — the in-block derive of NAME. */
const deriveAssign = (name: string) =>
  new RegExp(`\\b${name}=\\$\\(\\s*"\\{BKIT\\}" counters (?:derive|run|rows)\\b`);

/**
 * Step names whose attempts a call counts, in a block or file: `counters derive --step=`,
 * `--attempt-of=<step>:`, `--of=<step>[,<step>...]:`, `--count-field=<key>=<step>:`, and the row
 * step itself on a `steps done|finish` line with `--attempt=next`.
 */
function derivedSteps(text: string): string[] {
  const out: string[] = [];
  for (const line of text.split("\n")) {
    for (const m of line.matchAll(/\bcounters derive\b[^\n]*?--step="?([\w-]+)"?/g))
      out.push(m[1]!);
    for (const m of line.matchAll(/--(?:attempt-of|of|count-field=\w+)=([\w,-]+):/g))
      out.push(...m[1]!.split(","));
    if (/\bsteps (?:done|finish)\b/.test(line) && /--attempt=next\b/.test(line)) {
      const m = /--step="?([\w-]+)"?/.exec(line);
      if (m) out.push(m[1]!);
    }
  }
  return out;
}

/** The `bkit steps done|finish` call lines in a block, each with the step it writes. */
function stepDoneLines(block: string): Array<{ step: string; line: string }> {
  return block.split("\n").flatMap((line) => {
    // `bkit tests red` writes the build-tests-red row itself, with no `steps finish`.
    if (/"\{BKIT\}" tests red\b/.test(line)) return [{ step: "build-tests-red", line }];
    if (!/\bsteps (?:done|finish)\b/.test(line)) return [];
    const m = /--step="?([\w-]+)"?/.exec(line);
    return m ? [{ step: m[1]!, line }] : [];
  });
}

// ---------------------------------------------------------------------------
// 1. Prose — no bare counter token, no counter arithmetic
// ---------------------------------------------------------------------------

/**
 * Bans ANY bare `*_ATTEMPT` token in prose — assignment, increment, reset,
 * comparison all name the counter bare — exempting only:
 *   (a) `{X_ATTEMPT}` brace placeholders NOT preceded by `$` (a substitution
 *       token holding a value a command printed, never a computation),
 *   (b) bare `MAX_*_ATTEMPT` threshold NAMES,
 *   (c) a hold target, ``as `X_ATTEMPT` `` (the name a command's printed field is
 *       held under; held names carry no braces), and
 *   (d) a held check, `` `X_ATTEMPT` is held `` or `` `X_ATTEMPT` is not held ``.
 * `${X_ATTEMPT}` is a `$`-prefixed VALUE reference and is NOT exempt; the
 * negative lookbehind on `$` is what keeps the two apart.
 */
function findBareAttemptTokenViolations(content: string): Array<{ line: number; text: string }> {
  const lines = stripFencedBlocks(content).split("\n");
  const hits: Array<{ line: number; text: string }> = [];
  const placeholderExempt = /(?<!\$)\{[A-Z][A-Z0-9_]*_ATTEMPT\}/g;
  const maxNameExempt = /\bMAX_[A-Z0-9_]*_ATTEMPT\b/g;
  const holdExempt = /\bas `[A-Z][A-Z0-9_]*_ATTEMPT`(?!\s*[-+=<>])/g;
  const heldCheckExempt = /`[A-Z][A-Z0-9_]*_ATTEMPT` is (?:not )?held\b/g;
  const bareToken = /\b[A-Z][A-Z0-9_]*_ATTEMPT\b/;
  lines.forEach((l, i) => {
    const masked = l
      .replace(placeholderExempt, "")
      .replace(maxNameExempt, "")
      .replace(holdExempt, "")
      .replace(heldCheckExempt, "");
    if (bareToken.test(masked)) hits.push({ line: i + 1, text: l.trim() });
  });
  return hits;
}

/** A prose line doing arithmetic on a held counter placeholder. */
function findProseCounterArithmetic(content: string): string[] {
  return stripFencedBlocks(content)
    .split("\n")
    .filter((l) => /\{[A-Z][A-Z0-9_]*_ATTEMPT\}/.test(l))
    .filter((l) => /\{[A-Z][A-Z0-9_]*_ATTEMPT\}`?\s*[-+]\s*\d|\bincrement|\breset\b/i.test(l))
    .map((l) => l.trim());
}

/** The first capture group of a regex match that is set. */
function firstCapture(m: RegExpMatchArray): string | undefined {
  return m[1] ?? m[2] ?? m[3];
}

describe("1. no bare *_ATTEMPT token and no counter arithmetic in workflow prose", () => {
  for (const wfFile of WORKFLOW_FILES) {
    it(`${wfFile}: no bare *_ATTEMPT token in non-fenced prose`, () => {
      const hits = findBareAttemptTokenViolations(readRepo(wfFile));
      expect(
        hits.map((h) => `line ~${h.line}: ${h.text.slice(0, 120)}`),
        "derive the counter with bkit counters derive|run in a fenced block; prose may only name it as {X_ATTEMPT}, a hold target or a held check",
      ).toEqual([]);
    });

    it(`${wfFile}: no arithmetic on a {X_ATTEMPT} placeholder in prose`, () => {
      expect(findProseCounterArithmetic(readRepo(wfFile))).toEqual([]);
    });
  }

  describe("negative control — the rules fire on known-bad lines and exempt only true placeholders", () => {
    const knownBad = [
      "Init counters: `VERIFY_ATTEMPT` = 0",
      "Increment `TEST_ATTEMPT` + 1",
      "`GAPS_REMEDIATE_ATTEMPT` < 1",
      "`NORMAL_ATTEMPT` > 1",
      "`SOAK_ATTEMPT` reset to 0",
      "cost `${TEST_ATTEMPT}` in prose",
      "Hold `value` as `VERIFY_ATTEMPT` + 1",
      "**If** `TEST_ATTEMPT` is held **and** `TEST_ATTEMPT` = 2",
    ];
    for (const line of knownBad) {
      it(`bare-token rule fires on: ${line}`, () => {
        expect(findBareAttemptTokenViolations(line).length).toBeGreaterThan(0);
      });
    }

    for (const line of ["Next attempt is `{TEST_ATTEMPT}` + 1", "Increment {VERIFY_ATTEMPT}"]) {
      it(`arithmetic rule fires on: ${line}`, () => {
        expect(findProseCounterArithmetic(line).length).toBeGreaterThan(0);
      });
    }

    it("does NOT fire on a bare {VERIFY_ATTEMPT} placeholder or a MAX_TEST_ATTEMPT name", () => {
      expect(findBareAttemptTokenViolations("Attempt: {VERIFY_ATTEMPT}").length).toBe(0);
      expect(findBareAttemptTokenViolations("Bounded by MAX_TEST_ATTEMPT.").length).toBe(0);
      expect(findProseCounterArithmetic("Attempt: {VERIFY_ATTEMPT}").length).toBe(0);
    });

    it("does NOT fire on a hold target or a held check", () => {
      expect(findBareAttemptTokenViolations("Hold `value` as `VERIFY_ATTEMPT`.").length).toBe(0);
      expect(
        findBareAttemptTokenViolations(
          "`verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT`",
        ).length,
      ).toBe(0);
      expect(
        findBareAttemptTokenViolations("**If** `TEST_ATTEMPT` is not held → read it back").length,
      ).toBe(0);
    });
  });
});

// ---------------------------------------------------------------------------
// 2. Ask points — every point is live, every named one exists
// ---------------------------------------------------------------------------

describe("2. ask points: none dead, none unknown", () => {
  /** Drop comment-only lines — a point named solely in a comment enforces nothing. */
  const executable = (text: string) =>
    text
      .split("\n")
      .filter((l) => !/^\s*#/.test(l))
      .join("\n");

  /** Points passed to `--point=` in executable fenced lines, direct or via `--point={VAR}` assignments. */
  const pointsIn = (content: string): string[] => {
    const execBlocks = fencedBlocks(content).map((b) => executable(b.block));
    const capture = (m: RegExpMatchArray): string[] => {
      const value = firstCapture(m);
      return value === undefined ? [] : [value];
    };
    const direct = execBlocks.flatMap((block) => [
      ...[...block.matchAll(/--point=([\w.]+)/g)].flatMap(capture),
      ...[...block.matchAll(/\bloops next\b[^\n]*--workflow=(\w+)[^\n]*--loop=(\w+)/g)].map(
        (m) => `${m[1]}.${m[2]}`,
      ),
    ]);
    const vars = new Set(
      execBlocks.flatMap((block) => [...block.matchAll(/--point=\{([A-Z_]+)\}/g)].flatMap(capture)),
    );
    const prose = stripFencedBlocks(content);
    const indirect = [...vars].flatMap((v) =>
      [...prose.matchAll(new RegExp("`" + v + "`\\s*=\\s*`([\\w.]+)`", "g"))].flatMap(capture),
    );
    return [...direct, ...indirect];
  };

  const named = () => realFiles().flatMap((f) => pointsIn(f.content));

  const knownPoints: readonly string[] = [...ASK_POINTS, ...SETTLE_POINTS];

  for (const point of knownPoints) {
    it(`${point} is read by --point= in a workflow fence`, () => {
      expect(named()).toContain(point);
    });
  }

  it("every point a workflow passes by --point= exists", () => {
    const points = named();
    expect(points.length).toBeGreaterThan(0);
    for (const n of points) expect(knownPoints, `unknown point ${n} exits 2`).toContain(n);
  });

  it("resolves --point={VAR} assignments only when an executable fence passes --point={VAR}", () => {
    const commented = [
      "- `PAUSE_POINT` = `build.plan`",
      "```bash",
      '# "{BKIT}" counters max --point={PAUSE_POINT}',
      "```",
    ].join("\n");
    expect(pointsIn(commented)).toEqual([]);

    const active = [
      "- `PAUSE_POINT` = `build.plan`",
      "- `PAUSE_POINT` = `build.typo`",
      "```bash",
      '"{BKIT}" counters max --point={PAUSE_POINT}',
      "```",
    ].join("\n");
    expect(pointsIn(active)).toEqual(["build.plan", "build.typo"]);
  });

  it("the cloud router reads both debug limits from bkit.workflows", () => {
    for (const f of [
      ".github/workflows/bkit-cloud.yml",
      ".bkit/templates/.github/workflows/bkit-cloud.yml",
    ]) {
      const yml = executable(readRepo(f));
      expect(yml, f).toContain(".bkit.workflows.debug");
      expect(yml, f).toMatch(/lim\(\$d\.fix[^)]*\) \+ lim\(\$d\.soak/);
    }
  });
});

// ---------------------------------------------------------------------------
// 3. Commit cadence — row-counting depends on parentSha advancing
// ---------------------------------------------------------------------------

interface ExemptionEntry {
  step: string;
  reason: string;
}

const TRANSITIVE_EXEMPTIONS: ExemptionEntry[] = [
  {
    step: "debug-run-tests",
    reason:
      "KN-26: debug-run-tests deliberately has no in-block commit so a chore(...) HEAD does not make the Vercel-ignore regex skip the preview; parentSha advances transitively via Steps 4/5/6.",
  },
  {
    step: "ship-merge-pr",
    reason:
      "#384: ship-merge-pr integrates via `bkit prs merge` (server-side squash); the squash commit IS the integration. No local `git commit` — the PR merge is the advancement.",
  },
  {
    step: "build-tests-red",
    reason:
      "#796: `bkit tests red` writes the build-tests-red row itself and commits nothing; the reds are evidence inside the group's execute attempt, which `steps finish --step=build-plan-tasks` commits later in Step 7.",
  },
];

/** Steps whose attempts are counted (see `derivedSteps`). */
function countedSteps(files: Corpus): Set<string> {
  const steps = new Set<string>();
  for (const f of files) {
    for (const { block } of fencedBlocks(f.content)) {
      for (const s of derivedSteps(block)) steps.add(s);
    }
  }
  return steps;
}

/**
 * For a step, whether its row-writing block commits: the `steps done|finish` call
 * commits by default unless `--commit=none`, or the block runs `git commit`.
 * null when no row-writing block for the step exists.
 */
function stepCommitsInBlock(content: string, step: string): boolean | null {
  for (const { block } of fencedBlocks(content)) {
    const row = stepDoneLines(block).find((s) => s.step === step);
    if (!row) continue;
    // `bkit tests red` has no commit of its own; only a `git commit` in the block counts.
    if (/"\{BKIT\}" tests red\b/.test(row.line)) return /\bgit commit\b/.test(block);
    return !/--commit=none\b/.test(row.line) || /\bgit commit\b/.test(block);
  }
  return null;
}

interface Violation {
  step: string;
  reason: string;
}

function auditCountedSteps(files: Corpus, exemptions: ExemptionEntry[]): Violation[] {
  const violations: Violation[] = [];
  const exempt = new Set(exemptions.map((e) => e.step));
  for (const step of countedSteps(files)) {
    let commits: boolean | null = null;
    for (const f of files) {
      commits = stepCommitsInBlock(f.content, step);
      if (commits !== null) break;
    }
    if (commits === null) {
      violations.push({ step, reason: "no row-writing block found for counted step" });
    } else if (!commits && !exempt.has(step)) {
      violations.push({
        step,
        reason: "row-writing block does not commit and is not on the transitive-exemption list",
      });
    }
  }
  return violations;
}

describe("3. commit cadence — every counted step commits in-block or is explicitly exempted", () => {
  it("non-vacuity: the counted steps are enumerated from the corpus, and there are several", () => {
    const steps = countedSteps(realFiles());
    expect(steps.size).toBeGreaterThanOrEqual(5);
    for (const s of ["build-plan-verify", "build-run-tests", "debug-run-tests", "ship-merge-pr"]) {
      expect(steps).toContain(s);
    }
  });

  it("real corpus: every counted step commits in-block or is exempted", () => {
    const violations = auditCountedSteps(realFiles(), TRANSITIVE_EXEMPTIONS);
    expect(violations.map((v) => `${v.step}: ${v.reason}`)).toEqual([]);
  });

  it("the exemption list is current: each entry is a counted step whose row block really does not commit", () => {
    const files = realFiles();
    const counted = countedSteps(files);
    for (const { step } of TRANSITIVE_EXEMPTIONS) {
      expect(counted, `stale exemption ${step}`).toContain(step);
      const commits = files.map((f) => stepCommitsInBlock(f.content, step)).find((c) => c !== null);
      expect(commits, `${step} now commits in-block — drop its exemption`).toBe(false);
    }
  });

  it("RED-PROOF: removing debug-run-tests from the exemption list reds the audit (real corpus)", () => {
    const withoutExemption = auditCountedSteps(
      realFiles(),
      TRANSITIVE_EXEMPTIONS.filter((e) => e.step !== "debug-run-tests"),
    );
    expect(withoutExemption.some((v) => v.step === "debug-run-tests")).toBe(true);
  });

  it("RED-PROOF: a fake counted step with --commit=none and no exemption reds the audit", () => {
    const fakeBlock = [
      "```bash",
      '"{BKIT}" steps finish --file="{STATUS}" --workflow=build --step=fake-counted-step --attempt=next --commit=none',
      "```",
    ].join("\n");
    const violations = auditCountedSteps(
      [{ path: "synthetic.md", content: fakeBlock }],
      TRANSITIVE_EXEMPTIONS,
    );
    expect(violations.some((v) => v.step === "fake-counted-step")).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// 4. Completeness — a block that routes on or writes a counter derives it
// ---------------------------------------------------------------------------

/** Every counter the corpus routes on, grants or derives. */
function counterNames(files: Corpus): string[] {
  const names = new Set<string>();
  for (const f of files) {
    for (const m of f.content.matchAll(/\bcounters (?:route|grant) --name=([A-Z][A-Z0-9_]*)/g))
      names.add(m[1]!);
    for (const m of f.content.matchAll(
      /\b([A-Z][A-Z0-9_]*)=\$\(\s*"\{BKIT\}" counters (?:derive|run|rows)\b/g,
    ))
      names.add(m[1]!);
  }
  return [...names].sort();
}

interface CompletenessViolation {
  file: string;
  counter: string;
  why: string;
  snippet: string;
}

function findIncompleteBlocks(files: Corpus, names: string[]): CompletenessViolation[] {
  const violations: CompletenessViolation[] = [];
  for (const f of files) {
    for (const { block } of fencedBlocks(f.content)) {
      for (const name of names) {
        // Any `$`-prefixed reference — `$NAME`, `${NAME}`, quoted or not. The
        // `$` must be adjacent to the name, so `$MAX_NAME` never matches.
        if (!new RegExp(`\\$\\{?${name}\\b`).test(block)) continue;
        if (!deriveAssign(name).test(block)) {
          violations.push({
            file: f.path,
            counter: name,
            why: "reads the counter without deriving it in-block",
            snippet: block.slice(0, 160),
          });
        }
      }
      // A routing or row-writing flag fed a held placeholder: the model
      // transcribed the value instead of a command deriving it here.
      for (const line of block.split("\n")) {
        if (!/\bcounters route\b|\bsteps (?:done|finish|gate)\b|\bworkflows fail\b/.test(line))
          continue;
        const held = /--(?:value|attempt)="?\{([A-Z][A-Z0-9_]*)\}/.exec(line);
        if (held) {
          violations.push({
            file: f.path,
            counter: held[1]!,
            why: "routes on or writes a held {placeholder}",
            snippet: line.trim().slice(0, 160),
          });
        }
      }
    }
  }
  return violations;
}

describe("4. completeness — every block that routes on or writes a counter derives it in-block", () => {
  const files = realFiles();
  // The build loops derive their attempts inside `bkit loops next`, so the corpus names them no more; they stay guarded.
  const names = [
    ...new Set([...counterNames(files), "VERIFY_ATTEMPT", "HOLISTIC_ATTEMPT", "TEST_ATTEMPT"]),
  ].sort();

  it("non-vacuity: counters are discovered from the corpus (route names and derive targets)", () => {
    const discovered = counterNames(files);
    for (const n of ["FIX_ATTEMPT", "SOAK_ATTEMPT", "MERGE_ATTEMPT"]) {
      expect(discovered).toContain(n);
    }
  });

  it("real corpus: no block reads a counter it does not derive, or routes/writes a held placeholder", () => {
    const violations = findIncompleteBlocks(files, names);
    expect(violations.map((v) => `${v.file} [${v.counter}] ${v.why}:\n    ${v.snippet}`)).toEqual(
      [],
    );
  });

  it("MERGE_ATTEMPT is granted via counters grant and routed by the engine", () => {
    const blocks = files.flatMap((f) =>
      fencedBlocks(f.content).map((b) => b.block.replace(/\\\n\s*/g, " ")),
    );
    expect(
      blocks.some((b) =>
        /"\{BKIT\}" counters grant --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --point=ship\.merge --file="\{STATUS\}" --workflow=ship\b/.test(
          b,
        ),
      ),
    ).toBe(true);
    expect(blocks.filter((b) => /counters route --name=MERGE_ATTEMPT\b/.test(b))).toEqual([]);
    // The engine routes the counter from the log ship's three calls name.
    const ship = fencedBlocks(readRepo(".bkit/core/workflows/bkit-ship.md")).map((b) =>
      b.block.replace(/\\\n\s*/g, " "),
    );
    for (const [command, flag] of [
      [/"\{BKIT\}" runs gate\b/, '--record="{STATUS}"'],
      [/"\{BKIT\}" runs revalidate\b/, '--file="{STATUS}"'],
      [/"\{BKIT\}" prs merge\b/, '--file="{STATUS}"'],
    ] as const) {
      const calls = ship.filter((b) => command.test(b));
      expect(calls.length, String(command)).toBeGreaterThan(0);
      for (const call of calls) expect(call).toContain(flag);
    }
  });

  it("real corpus: no counter is derived by raw jq over status.jsonl", () => {
    const hits = files.flatMap((f) =>
      fencedBlocks(f.content).flatMap(({ block }) =>
        names
          .filter((n) => new RegExp(`\\b${n}=\\$\\(\\s*jq\\b`).test(block))
          .map((n) => `${f.path} [${n}]`),
      ),
    );
    expect(hits).toEqual([]);
  });

  it("RED-PROOF: a counter derived by a raw jq length count reds the completeness rule", () => {
    const injected = [
      "```bash",
      `MERGE_ATTEMPT=$(jq -s '[.[] | select(.type=="ship-gate-refusal")] | length + 1' "$STATUS" 2>/dev/null)`,
      '"{BKIT}" counters route --name=MERGE_ATTEMPT --value="$MERGE_ATTEMPT" --point=ship.merge',
      "```",
    ].join("\n");
    const v = findIncompleteBlocks([{ path: "synthetic.md", content: injected }], names);
    expect(v.some((x) => x.counter === "MERGE_ATTEMPT")).toBe(true);
  });

  const injectionShapes = [
    'echo "$TEST_ATTEMPT"',
    "echo $TEST_ATTEMPT",
    'echo "${TEST_ATTEMPT}"',
    '"{BKIT}" steps finish --step=build-run-tests --attempt="${TEST_ATTEMPT}"',
    '"{BKIT}" counters route --name=TEST_ATTEMPT --value=$TEST_ATTEMPT --point=build.tests',
  ];
  for (const line of injectionShapes) {
    it(`RED-PROOF (shape): ${line} reds the rule in a non-deriving block`, () => {
      const injected = ["```bash", line, "```"].join("\n");
      const v = findIncompleteBlocks([{ path: "synthetic.md", content: injected }], names);
      expect(v.some((x) => x.counter === "TEST_ATTEMPT")).toBe(true);
    });
  }

  it("RED-PROOF: a held placeholder on a routing or row-writing flag reds the rule", () => {
    for (const line of [
      '"{BKIT}" counters route --name=TEST_ATTEMPT --value="{TEST_ATTEMPT}" --point=build.tests',
      '"{BKIT}" steps finish --step=build-run-tests --attempt={TEST_ATTEMPT} --commit=none',
      '"{BKIT}" steps gate --step=context-fetch --attempt={DEBUG_ATTEMPT}',
    ]) {
      const injected = ["```bash", line, "```"].join("\n");
      const v = findIncompleteBlocks([{ path: "synthetic.md", content: injected }], names);
      expect(v.some((x) => x.why.includes("held"))).toBe(true);
    }
  });

  it("RED-PROOF: deriving a DIFFERENT counter does not excuse a bare read", () => {
    const injected = [
      "```bash",
      'VERIFY_ATTEMPT=$("{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify --position=next | jq -er .value) || exit 2',
      '"{BKIT}" steps finish --step=build-run-tests --attempt="$TEST_ATTEMPT"',
      "```",
    ].join("\n");
    const v = findIncompleteBlocks([{ path: "synthetic.md", content: injected }], names);
    expect(v.some((x) => x.counter === "TEST_ATTEMPT")).toBe(true);
    expect(v.some((x) => x.counter === "VERIFY_ATTEMPT")).toBe(false);
  });

  it("does not flag a block deriving THEN reading its own counter, nor a $MAX_ reference", () => {
    const ok = [
      "```bash",
      'TEST_ATTEMPT=$("{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current | jq -er .value) || exit 2',
      '"{BKIT}" counters route --name=TEST_ATTEMPT --value="$TEST_ATTEMPT" --max="$MAX_TEST_ATTEMPT"',
      "```",
    ].join("\n");
    expect(findIncompleteBlocks([{ path: "synthetic.md", content: ok }], names)).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// 5. No shell arithmetic on a counter
// ---------------------------------------------------------------------------

function findCounterArithmetic(files: Corpus, names: string[]): string[] {
  const hits: string[] = [];
  for (const f of files) {
    for (const { block } of fencedBlocks(f.content)) {
      for (const m of block.matchAll(/\$\(\(([^)]*)\)\)/g)) {
        for (const name of names) {
          if (new RegExp(`\\b${name}\\b`).test(m[1]!)) hits.push(`${f.path}: ${m[0]}`);
        }
      }
    }
  }
  return hits;
}

describe("5. no $(( )) arithmetic on a counter — positions are the command's job", () => {
  it("real corpus: no counter appears inside $(( ))", () => {
    const files = realFiles();
    expect(findCounterArithmetic(files, counterNames(files))).toEqual([]);
  });

  it("RED-PROOF: the #58 off-by-one shape reds; arithmetic on a MAX_ threshold does not", () => {
    const bad = ["```bash", "DEBUG_ATTEMPT=$((DEBUG_ATTEMPT + 1))", "```"].join("\n");
    const ok = ["```bash", 'X="$((MAX_DEBUG_ATTEMPT - 1))"', "```"].join("\n");
    expect(findCounterArithmetic([{ path: "s.md", content: bad }], ["DEBUG_ATTEMPT"])).toHaveLength(
      1,
    );
    expect(findCounterArithmetic([{ path: "s.md", content: ok }], ["DEBUG_ATTEMPT"])).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// 6. Mapping — each block derives the RIGHT counter for its row
//
// For every step-done row written with a derived counter, the derived step
// must be within COUNTER_STEP_MAP[row's step]. A deriving row whose step is
// absent from the map reds. It PINS the mapping; the derived NUMBER
// is pinned per position in counters.test.ts.
// ---------------------------------------------------------------------------

const COUNTER_STEP_MAP: Record<string, string[]> = {
  "build-plan-tests": ["build-plan-tests"],
  "build-plan-tasks": ["build-plan-tasks"],
  "build-plan-verify": ["build-plan-verify"],
  "build-plan-gaps-remediate": ["build-plan-verify"],
  "build-group-gate": ["build-plan-verify"],
  "build-plan-verify-holistic": ["build-plan-verify-holistic"],
  "build-plan-gaps-remediate-holistic": ["build-plan-verify-holistic"],
  "build-holistic-gate": ["build-plan-verify-holistic"],
  "build-plan-convert": ["build-plan-convert"],
  "build-challenge": ["build-challenge"],
  "build-decision": ["build-decision"],
  "build-run-tests": ["build-run-tests"],
  "build-failure-diagnose": ["build-run-tests"],
  "build-failure-remediate": ["build-run-tests"],
  "build-test-proof": ["build-test-proof"],
  "debug-run-tests": ["debug-run-tests"],
  "debug-failure-reproduce": ["debug-run-tests"],
  "debug-failure-diagnose": ["debug-run-tests"],
  "debug-failure-remediate": ["debug-run-tests"],
  "debug-failure-soak": ["debug-run-tests", "debug-failure-soak"],
  "debug-push-remediation": ["debug-run-tests"],
  "plan-review": ["plan-review"],
  "plan-apply-review": ["plan-apply-review"],
  "ship-merge-pr": ["ship-merge-pr"],
};

interface MappingViolation {
  file: string;
  rowStep: string;
  reason: string;
}

/**
 * Rows written with a derived counter: [row step, derived steps]. A row line's own
 * `--attempt=next` / `--attempt-of` / `--count-field` count, and so does a
 * `counters derive` elsewhere in its block.
 */
function derivingRowBlocks(files: Corpus) {
  const out: Array<{ file: string; rowStep: string; derived: string[] }> = [];
  for (const f of files) {
    for (const { block } of fencedBlocks(f.content)) {
      const inBlock = [...block.matchAll(/\bcounters derive\b[^\n]*?--step="?([\w-]+)"?/g)].map(
        (m) => m[1]!,
      );
      for (const { step, line } of stepDoneLines(block)) {
        const derived = [...new Set([...derivedSteps(line), ...inBlock])];
        if (derived.length > 0) out.push({ file: f.path, rowStep: step, derived });
      }
    }
  }
  return out;
}

function findMappingViolations(files: Corpus, map: Record<string, string[]>): MappingViolation[] {
  const violations: MappingViolation[] = [];
  for (const { file, rowStep, derived } of derivingRowBlocks(files)) {
    const allowed = map[rowStep];
    if (!allowed) {
      violations.push({ file, rowStep, reason: "row-step absent from COUNTER_STEP_MAP" });
      continue;
    }
    for (const d of derived) {
      if (!allowed.includes(d)) {
        violations.push({
          file,
          rowStep,
          reason: `derived step "${d}" not in COUNTER_STEP_MAP["${rowStep}"] = [${allowed.join(", ")}]`,
        });
      }
    }
  }
  return violations;
}

describe("6. mapping — each block derives the RIGHT counter, not merely a counter", () => {
  it("real corpus: every deriving + row-writing block maps correctly", () => {
    const violations = findMappingViolations(realFiles(), COUNTER_STEP_MAP);
    expect(violations.map((v) => `${v.file} step="${v.rowStep}": ${v.reason}`)).toEqual([]);
  });

  it("the map is current: every entry is a deriving row block in the corpus", () => {
    const live = new Set(derivingRowBlocks(realFiles()).map((b) => b.rowStep));
    for (const key of Object.keys(COUNTER_STEP_MAP)) {
      expect(live, `stale COUNTER_STEP_MAP entry ${key}`).toContain(key);
    }
  });

  it("RED-PROOF: a derive pointed at the wrong step reds the rule", () => {
    const misMapped = [
      "```bash",
      '"{BKIT}" steps finish --file="{STATUS}" --workflow=build --step=build-run-tests --attempt-of=build-plan-verify:next --message=x',
      "```",
    ].join("\n");
    expect(
      findMappingViolations([{ path: "s.md", content: misMapped }], COUNTER_STEP_MAP).length,
    ).toBeGreaterThan(0);
  });

  it("RED-PROOF: a deriving block whose row-step is absent from the map reds the rule", () => {
    const block = [
      "```bash",
      '"{BKIT}" steps finish --file="{STATUS}" --workflow=build --step=some-new-row --attempt-of=some-new-step:next --message=x',
      "```",
    ].join("\n");
    const v = findMappingViolations([{ path: "s.md", content: block }], COUNTER_STEP_MAP);
    expect(v[0]?.reason).toMatch(/absent from COUNTER_STEP_MAP/);
  });
});

// ---------------------------------------------------------------------------
// 7. Arithmetic-injection sink — no raw status.jsonl field feeds $(( ))
//
// POSIX arithmetic re-evaluates a non-numeric operand as an expression, so a
// raw `jq -r` field read from status.jsonl (attacker-plantable, e.g.
// `"x[$(cmd)]"`) that reaches `$(( ))` EXECUTES `cmd`. `| length` counts are
// non-negative integers by construction; `tonumber?` coercion neutralises a
// raw read. Values printed by `bkit` commands are validated numbers and are
// not `$(jq` assignments, so they are out of scope here.
// ---------------------------------------------------------------------------

function findUnguardedJqIntoArithmetic(
  content: string,
): Array<{ variable: string; assignLine: string; arithSnippet: string }> {
  const ASSIGN_RE = /^\s*([A-Za-z_][A-Za-z0-9_]*)=\$\(jq\b.*\)\s*$/gm;
  const hits: Array<{ variable: string; assignLine: string; arithSnippet: string }> = [];
  for (const m of content.matchAll(ASSIGN_RE)) {
    const varName = m[1]!;
    const line = m[0];
    if (/\|\s*length\b/.test(line) || /tonumber\?/.test(line)) continue;
    const arithMatch = new RegExp(`\\$\\(\\([^)]*\\b${varName}\\b[^)]*\\)\\)`).exec(content);
    if (arithMatch) hits.push({ variable: varName, assignLine: line, arithSnippet: arithMatch[0] });
  }
  return hits;
}

describe("7. arithmetic-injection sink — no raw jq field reaches $(( ))", () => {
  it("real corpus: no raw (non-length, non-tonumber-coerced) jq extraction feeds $(( ))", () => {
    const findings = realFiles().flatMap((f) =>
      findUnguardedJqIntoArithmetic(f.content).map(
        (h) => `${f.path}: ${h.variable}\n  assign: ${h.assignLine}\n  arith:  ${h.arithSnippet}`,
      ),
    );
    expect(findings).toEqual([]);
  });

  it("RED-PROOF: fires on a raw jq -r field feeding $(( ))", () => {
    const synthetic = [
      "```bash",
      'PRIOR_X=$(jq -s -r \'[.[] | select(.workflow=="x")] | last.evil // 0\' "$SRC" 2>/dev/null || echo 0)',
      "X=$((PRIOR_X + 1))",
      "```",
    ].join("\n");
    const hits = findUnguardedJqIntoArithmetic(synthetic);
    expect(hits.map((h) => h.variable)).toEqual(["PRIOR_X"]);
  });

  it("negative controls: a `| length` count and a `(tonumber? // 0)` coercion are not flagged", () => {
    const length = [
      "```bash",
      'N=$(jq -s \'[.[] | select(.type=="workflow-started")] | length\' "$STATUS" 2>/dev/null)',
      "M=$((N + 1))",
      "```",
    ].join("\n");
    const coerced = [
      "```bash",
      "P=$(jq -s -r '(last.debugAttempt // 0) | (tonumber? // 0)' \"$SRC\" 2>/dev/null || echo 0)",
      "Q=$((P + 1))",
      "```",
    ].join("\n");
    expect(findUnguardedJqIntoArithmetic(length)).toEqual([]);
    expect(findUnguardedJqIntoArithmetic(coerced)).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// 8. Routing state — $DEBUG_MODE / $PUSH_MODE are read from bkit status route in-block
// ---------------------------------------------------------------------------

describe.each([
  ["DEBUG_MODE", "debugMode"],
  ["PUSH_MODE", "pushMode"],
])("8. every bash block routing on $%s reads it from bkit status route in-block", (name, field) => {
  for (const file of WORKFLOW_FILES) {
    it(`${file}: every fence expanding $${name} assigns it from status route`, () => {
      const uses = new RegExp(`\\$${name}\\b`);
      const assigned = new RegExp(
        `\\b${name}=\\$\\((?:"\\{BKIT\\}" status route|printf '%s' "\\$ROUTE")`,
      );
      const required = new RegExp(`"\\{BKIT\\}" status route\\b[^\\n]*--require=${field}`);
      for (const { block } of fencedBlocks(readRepo(file)).filter((b) => uses.test(b.block))) {
        expect(
          [assigned.test(block), required.test(block)],
          `fence uses $${name} without reading it from status route:\n${block.slice(0, 200)}`,
        ).toEqual([true, true]);
      }
    });
  }
});

describe("9. holistic loop wiring (build Step 10)", () => {
  const build = () => readRepo(".bkit/core/workflows/bkit-build.md");

  it("holistic rounds route through loops next and grant on build.holistic within the run", () => {
    const text = build();
    expect(text).toMatch(/loops next[^\n]*--loop=holistic/);
    expect(text).not.toMatch(/counters route\b.*HOLISTIC_ATTEMPT/);
    expect(text).not.toMatch(/counters grant\b.*HOLISTIC_ATTEMPT/);
    expect(text).not.toContain("--since-clean");
    expect(text).not.toContain("--all-runs");
    // The engine owns the allowance: `loops next` reads it and `decisions route` grants it.
    expect(readRepo(".bkit/core/engine/commands/workflow/loop-defs.ts")).toMatch(
      /point: "holistic",\s+sinceClean: true/,
    );
    const engine = readRepo(".bkit/core/engine/commands/workflow/decisions.ts");
    expect(engine).toContain("grantLoopAllowance");
    expect(engine).toContain('point: "build.holistic"');
  });

  it("holistic report and fix log names carry the run number", () => {
    const text = build();
    expect(text).not.toMatch(/build-plan-verify-holistic-\{HOLISTIC_ATTEMPT\}/);
    expect(text).not.toMatch(/build-plan-gaps-remediate-holistic-\{HOLISTIC_ATTEMPT\}/);
    expect(text).not.toMatch(/build-plan-verify-holistic-<attempt>/);
    expect(text).not.toMatch(/build-plan-gaps-remediate-holistic-<attempt>/);
    expect(text).toContain("build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md");
    expect(text).toContain("build-plan-verify-holistic-{RUN}-<attempt>.md");
    expect(text).toContain("build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md");
    expect(text).toContain("build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md");
    expect(text).toContain("build-plan-gaps-remediate-holistic-{RUN}-*-log.md");
    expect(text).not.toMatch(/build-plan-gaps-remediate-holistic-\*-log\.md/);
  });
});

/** True when the line matches every pattern. */
function matchesAll(line: string, ...patterns: RegExp[]): boolean {
  return patterns.every((p) => p.test(line));
}

describe("10. unattended loops and used-up limits take their recommendation (Decision order)", () => {
  const wf = (name: string) => readRepo(`.bkit/core/workflows/bkit-${name}.md`);
  const lines = (text: string) => text.split("\n");
  /** The fenced blocks of a workflow text, bodies only. */
  const fenceBodies = (text: string): string[] => fencedBlocks(text).map((b) => b.block);

  /** The Decision Pause section of the build workflow. */
  const pause = () => {
    const text = wf("build");
    const start = text.search(/^## .*Decision Pause$/m);
    expect(start, "build has a Decision Pause section").toBeGreaterThan(-1);
    const rest = text.slice(start + 1);
    const next = rest.search(/^## /m);
    return text.slice(start, next < 0 ? undefined : start + 1 + next);
  };

  it("a headless tests-loop Stop reaches the handover", () => {
    const text = pause();
    const take = text.slice(
      text.indexOf("decisions apply --by=worker"),
      text.indexOf("4. Ask the owner in this session"),
    );
    expect(take.length, "step 3 takes the recommendations").toBeGreaterThan(0);
    const arm = lines(take).find((l) => matchesAll(l, /`TESTS_LOOP`/, /\bStop\b/, /step 7/));
    expect(
      arm,
      "a recommended Stop on TESTS_LOOP goes to step 7, not another test round",
    ).toBeDefined();
    // Ahead of the plain exit 0 route, so it is not shadowed.
    const exit0 = lines(take).findIndex((l) => /\*\*If\*\* exit 0 → narrate/.test(l));
    expect(lines(take).indexOf(arm!)).toBeLessThan(exit0);
  });

  it("build exhausted limits take their recommendation without asking", () => {
    const text = wf("build");
    expect(text, "no unattended Failure Path for a used-up limit").not.toMatch(
      /used up, so no round is left/,
    );
    const loopPauses = lines(text).filter((l) =>
      /`LOOP_NEXT` = pause → \*\*Decision Pause\*\*/.test(l),
    );
    expect(
      loopPauses.length,
      "each loop's pause reaches the Decision Pause",
    ).toBeGreaterThanOrEqual(3);
    for (const l of loopPauses) {
      expect(l, "a used-up limit reaches the pause whether or not ask is true").not.toMatch(
        /`LIMIT_ASK` = true/,
      );
    }
    expect(text).toMatch(/Exhausted fix-loop allowances enter \*\*Decision Pause\*\*/);
  });

  it("build and debug unattended loops and used-up limits take their recommendation", () => {
    const build = wf("build");
    // Build (Task 6): the used-up limits no longer fall to the Failure Path.
    expect(build).not.toMatch(/used up, so no round is left/);
    const debug = wf("debug");
    // Debug: no hard-coded Try again, no unattended Failure Path on a used-up limit.
    expect(debug).not.toMatch(/--chose="B\) Try again"/);
    expect(debug).not.toMatch(/max-retry exhaustion/);
    const record = fenceBodies(debug).find((b) =>
      matchesAll(b, /decisions record[^\n]*--workflow=debug/, /LOOP_POINT/),
    );
    expect(record, "the loop choice is recorded").toBeDefined();
    expect(record!, "the loop record carries the deciding step").toMatch(/--step=/);
    expect(record!, "the chosen answer is the recommended one").toMatch(/--chose="?\{[A-Z_]+\}/);
    // One recommendation feeds both routes: the engine writes the loop question's line, naming a step.
    const engine = readRepo(".bkit/core/engine/commands/workflow/decisions.ts");
    expect(engine).toMatch(
      /Recommended: A\) Stop — step (?:\d|\{n\}|\$\{DECISION_STEP\.\w+\})[^\n]*:/,
    );
    // A used-up soak limit with ask false goes to the Loop Question, not the Failure Path.
    expect(lines(debug).filter((l) => matchesAll(l, /\bexit 1\b/, /`LOOP_ASK` = true/))).toEqual(
      [],
    );
  });

  it("build Decision Pause routes a decisions counts exit 6 to fix its problem and retry", () => {
    const text = wf("build");
    const exit6 = (l: string) => matchesAll(l, /exit 6/i, /fix/i, /retry/i);
    const names = (l: string) => /`?decisions counts`?/.test(l);
    // Step 2: the line after the counts and check blocks names counts as well as check.
    const step2 = pause();
    const afterBlocks = step2.slice(step2.indexOf("decisions check --file="));
    const stepLine = lines(afterBlocks.slice(0, afterBlocks.indexOf("3. Read the runtime"))).find(
      (l) => exit6(l),
    );
    expect(stepLine, "step 2 routes an exit 6 to fix and retry").toBeDefined();
    expect(names(stepLine!), "step 2's exit 6 route names `decisions counts`").toBe(true);
    // The resume rewrite: the exit 6 line sits under the sub-step that runs counts too.
    const resume = text.slice(
      text.indexOf("rewrite using **Decision Pause** step 2's question form"),
    );
    const resumeBlock = resume.slice(0, resume.indexOf("**If** `gateRerun` = true"));
    const resumeLine = lines(resumeBlock).find((l) => exit6(l));
    expect(resumeLine, "the resume rewrite routes an exit 6 to fix and retry").toBeDefined();
    expect(names(resumeLine!), "the resume rewrite's exit 6 route names `decisions counts`").toBe(
      true,
    );
  });

  it("build, debug and ship ask the stopped question on a live-session resume with ask false", () => {
    const live = /live session|not headless|not a headless|interactive session/i;
    const asks =
      /ask(?:s|ed)? (?:the |it |that )?(?:stopped |recorded )?(?:question|owner|again)|ask the owner/i;
    const resumeAsk = (text: string, askVar: RegExp) =>
      lines(text).filter((l) => matchesAll(l, /resum/i, live, asks, askVar));
    const build = resumeAsk(wf("build"), /`?ask`? = false|ask: false|`PAUSE_ASK` = false/i);
    expect(build, "build asks the stopped question on a live-session resume").not.toEqual([]);
    const debug = resumeAsk(wf("debug"), /`LOOP_ASK` = false/);
    expect(debug, "debug asks the Loop Question on a live-session resume").not.toEqual([]);
    const ship = resumeAsk(wf("ship"), /`MERGE_ASK` = false/);
    expect(ship, "ship asks the Merge Question on a live-session resume").not.toEqual([]);
    // A resume with nobody to ask (headless) stops again at the same pause.
    for (const name of ["build", "debug", "ship"]) {
      expect(
        lines(wf(name)).some((l) => matchesAll(l, /resum/i, /headless/i, /stops? again/i)),
        `${name} stops again on a headless resume`,
      ).toBe(true);
    }
  });

  it("the soak switch is recorded as a decision", () => {
    const debug = wf("debug");
    const switches = fenceBodies(debug).filter((b) => /--debug-mode=SOAK/.test(b));
    expect(switches.length, "debug switches to SOAK in two places").toBeGreaterThanOrEqual(2);
    for (const b of switches) {
      const rec = b.search(/decisions record[^\n]*--point=debug\.fix/);
      const meta = b.search(/status meta[^\n]*--debug-mode=SOAK/);
      expect(rec, "the switch is recorded under debug.fix").toBeGreaterThan(-1);
      expect(rec, "the record comes before the mode changes").toBeLessThan(meta);
      expect(b).toMatch(/decisions record[^\n]*--step=/);
    }
  });
});

describe("11. debug per-run counters and Step 1 budget", () => {
  const debug = () => readRepo(".bkit/core/workflows/bkit-debug.md");

  it("debug fix and soak counters stay within the active run", () => {
    const text = debug();
    expect(text).not.toContain("--all-runs");
    const fixRoutes = text
      .split("\n")
      .filter((l) => /counters route\b.*--name=FIX_ATTEMPT\b.*--point=debug\.fix\b/.test(l));
    expect(fixRoutes).toHaveLength(1);
    expect(fixRoutes[0]).toContain("--of=debug-failure-remediate:next");
    expect(fixRoutes[0]).not.toContain("--all-runs");

    const soakRoutes = text
      .split("\n")
      .filter((l) => /counters route\b.*--name=SOAK_ATTEMPT\b.*--point=debug\.soak\b/.test(l));
    expect(soakRoutes).toHaveLength(1);
    expect(soakRoutes[0]).toContain("--of=debug-failure-soak:next");
    expect(soakRoutes[0]).not.toContain("--all-runs");

    const soakGrants = text
      .split("\n")
      .filter((l) => /counters grant\b.*--name=SOAK_ATTEMPT\b.*--point=debug\.soak\b/.test(l));
    expect(soakGrants).toHaveLength(1);
    expect(soakGrants[0]).toContain("--of=debug-failure-soak:next");
    expect(soakGrants[0]).not.toContain("--all-runs");

    const soakFinish = text
      .split("\n")
      .filter((l) => /steps finish\b.*--step=debug-failure-soak\b/.test(l));
    expect(soakFinish).toHaveLength(1);
    expect(soakFinish[0]).toMatch(/--count-field=soakAttempt=debug-failure-soak:next(?:\s|$)/);
    expect(soakFinish[0]).not.toContain("debug-failure-soak:next:all");
  });

  it("debug Step 1 holds budget and posts it on the first comment", () => {
    const text = debug();
    const start = text.indexOf("## 🤖 Step 1 — Start Workflow");
    const end = text.indexOf("## 🤖 Step 2 — Prepare Input");
    expect(start).toBeGreaterThan(-1);
    expect(end).toBeGreaterThan(start);
    // `workflows start --post` holds the budget and posts it on the Step 1 comment.
    expect(text.slice(start, end)).toMatch(/workflows start --workflow=debug[^\n]*--post/);
    const engine = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit/core/engine/commands/workflow/workflows.ts"),
      "utf8",
    );
    expect(engine).toContain("budget = route.budget;");
    expect(engine).toContain('["Budget", budget]');
  });
});
