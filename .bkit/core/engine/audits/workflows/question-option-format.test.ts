/**
 * audits/workflows/question-option-format.test.ts
 *
 * One option layout for every question bkit asks its owner. The letters live in
 * prose spread over the five phase workflows, the plan / design open-question
 * rules and the plan template, so a site that invents its own list
 * (`Options: A — …`, `Options: Accept / Fix now`) reads differently from run to
 * run. The canonical layout is the `**Question layout**` bullet of
 * `.bkit/core/.bkit/workflows.md`:
 *
 *     **Q{n} — {title}:** {question}
 *     Options: A) {option} / B) {option}
 *     Recommended: A) {option} — {reason}
 *
 * Distinct from `audits/workflows/prompt-notation.test.ts` (prompt-scoped
 * notation) and from `audits/workflows/counter-prose-audit.test.ts`
 * (counter-wiring): this one scans workflows, prompts, templates and the
 * authoring docs for one question-option rule.
 */

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { describe, expect, it } from "vitest";

import { startRepo } from "../../../../../vitest.workflows-start-fixture";
import { git } from "../../../../../vitest.workflows-fixture";
import { runCommand } from "../../commands/lib";
import { COMMANDS } from "../../commands/registry";

const REPO_ROOT = path.resolve(__dirname, "../../../../..");

const WORKFLOWS = ".bkit/core/workflows";
const PROMPTS = ".bkit/core/prompts";
const TEMPLATES = ".bkit/core/docs/templates";
const AUTHORING = ".bkit/core/.bkit";
/** Every directory the option rule reaches. */
const SCAN_DIRS = [WORKFLOWS, PROMPTS, TEMPLATES, AUTHORING];

/** The canonical description of the layout, and the plan template's placeholder. */
const CANONICAL = ".bkit/core/.bkit/workflows.md";
const PLAN_TEMPLATE = ".bkit/core/docs/templates/bkit-plan.md";
/** The prompts index source, and the rendered mirror the dogfood install copies it into. */
const PROMPTS_INDEX = ".bkit/core/.bkit/prompts.md";
const PROMPTS_INDEX_MIRROR = ".bkit/prompts.md";

/** The two design prompts stating the open-question rule, and the review that checks it. */
const DESIGN_GENERATE = `${PROMPTS}/bkit-design-generate.md`;
const DESIGN_UPDATE = `${PROMPTS}/bkit-design-update.md`;
const DESIGN_REVIEW_2 = `${PROMPTS}/bkit-design-review-2.md`;
/** The rendered design review, one file per installed provider. */
const DESIGN_REVIEW_2_MIRRORS = [
  ".claude/agents/bkit-design-review-2.md",
  ".cursor/agents/bkit-design-review-2.md",
  ".opencode/agents/bkit-design-review-2.md",
  ".agents/plugins/bkit/agents/bkit-design-review-2.md",
  ".codex/agents/bkit-design-review-2.toml",
];
/**
 * The parts every open question must carry, as the design prompts name them:
 * lettered options, a lettered `Recommended`, and `Default if unanswered`.
 */
const OPEN_QUESTION_PARTS = ["A)", "Recommended", "Default if unanswered"];

/**
 * The label opening an option list. Global, so every list a line carries is read,
 * not just the first. The lookbehind keeps headers that merely end in `Options`
 * (`X-Content-Type-Options: nosniff`) out of the scan.
 */
const OPTIONS_LABEL = /(?<![-\w])Options:/g;
/** The label opening a recommendation. Global, like `OPTIONS_LABEL`. */
const RECOMMENDED_LABEL = /(?<![-\w])Recommended:/g;
/** Separators between the entries of one list: `A) … / B) …` and `A) … · B) …`. */
const ENTRY_SEPARATOR = /\s*(?:\/|·)\s*/;
/** A prompt line naming open questions and the options they carry. */
const OPEN_QUESTION = /open questions?/i;
const OPTIONS_WORD = /\boptions\b/i;
/** An option entry that carries its letter. */
const LETTER = /[A-Z]\)/;
/** A recommendation tail that opens on its letter, after an optional `{` or bold marker. */
const RECOMMENDED_LETTER = /^[*{\s]*(?:[A-Z]\)|none — )/;
/** One option on its own line: `A) {option} — {effect}`, optionally bulleted. */
const OPTION_LINE = /^\s*(?:[-*]\s+)?([A-Z])\) (.*)$/;
/**
 * The sentence every step routing on the owner's answer carries, so a reply by
 * letter reaches the option it labels instead of the `**Else**` branch.
 */
const LETTER_REPLY_CLAUSE =
  "A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.";
/** A branch routing on the owner's answer by option name. */
const ANSWER_BRANCH = /\*\*If\*\*[^→]*?(?:the answer is|answers|loop question =) `[^`]+`/;
/** The first line of a numbered step. */
const STEP_START = /^\s*\d+\. /;
/** The command writing the owner's confirm or reject of an assumed Accept. */
const OWNER_APPLY = "decisions apply --by=owner";

interface OptionList {
  /** 1-based line. */
  no: number;
  /** The entry list as written, up to the closing code span. */
  raw: string;
  entries: string[];
}

interface Hit {
  no: number;
  tail: string;
}

/** A file's text, read from the repo root. */
const read = (file: string) => fs.readFileSync(path.join(REPO_ROOT, file), "utf-8");

/** Every `.md` file of one directory, repo-relative path and content. */
function mdFiles(dir: string): Array<{ file: string; text: string }> {
  const abs = path.join(REPO_ROOT, dir);
  if (!fs.existsSync(abs)) return [];
  return fs
    .readdirSync(abs)
    .filter((n) => n.endsWith(".md"))
    .sort()
    .map((n) => ({ file: `${dir}/${n}`, text: fs.readFileSync(path.join(abs, n), "utf-8") }));
}

/** Character ranges covered by the inline code spans of one line. */
function codeSpans(line: string): Array<[number, number]> {
  return [...line.matchAll(/`[^`]*`/g)].map((m) => [m.index!, m.index! + m[0].length]);
}

/**
 * A list sits either inside a code span or at the end of the line. A line that
 * only names the label carries a bare `Options:` and no entries, so it is not a
 * list and the rule has nothing to letter. Every label on the line is read: a
 * list whose label sits inside a span runs to that span's own closing backtick,
 * one whose label sits outside runs to the next label (or the line's end). The
 * span backticks are dropped, so an entry wrapped in its own code span still
 * reads as one entry.
 */
function optionLists(text: string): OptionList[] {
  const out: OptionList[] = [];
  text.split("\n").forEach((line, i) => {
    const matches = [...line.matchAll(OPTIONS_LABEL)];
    const spans = codeSpans(line);
    matches.forEach((m, at) => {
      const after = m.index + m[0].length;
      const span = spans.find(([start, end]) => after >= start && after < end);
      const end = span ? span[1] : (matches[at + 1]?.index ?? line.length);
      const raw = line.slice(after, end).replace(/`/g, "").trim();
      if (raw === "") return;
      out.push({ no: i + 1, raw, entries: raw.split(ENTRY_SEPARATOR) });
    });
  });
  // A `**Options:**` label closes its bold right after the colon, so the first
  // entry of that list carries the closing marker.
  out.forEach((list) => {
    list.raw = list.raw.replace(/^\*+\s*/, "");
    list.entries[0] = list.entries[0]!.replace(/^\*+\s*/, "");
  });
  return out;
}

/**
 * The per-line option blocks of one text: each run of consecutive lines opening
 * on a letter and `)`, as the shared question shape writes them.
 */
function optionLineBlocks(text: string): Array<{ no: number; lines: string[] }> {
  const out: Array<{ no: number; lines: string[] }> = [];
  let open = false;
  text.split("\n").forEach((line, i) => {
    if (OPTION_LINE.test(line)) {
      if (!open) out.push({ no: i + 1, lines: [] });
      out.at(-1)!.lines.push(line.trim().replace(/^[-*]\s+/, ""));
      open = true;
    } else open = false;
  });
  return out;
}

/** Why a per-line option block misses its letter or its effect. */
function optionLineViolations(file: string, text: string, offset = 0): string[] {
  return optionLineBlocks(text).flatMap(({ no, lines }) =>
    lines.flatMap((entry, i) => {
      const want = String.fromCharCode("A".charCodeAt(0) + i);
      const at = no + i + offset;
      if (!entry.startsWith(`${want}) `))
        return [`${file}:${at}: \`${entry}\` — write \`${want}) {option} — {effect}\``];
      return /\S\s+—\s+\S/.test(entry)
        ? []
        : [`${file}:${at}: \`${entry}\` — say what happens if it is picked, after a \`—\``];
    }),
  );
}

/**
 * The `Recommended:` tails, empty where the line only names the label. Every
 * label on the line is read; a tail runs to the next backtick or the next label.
 */
function recommendationTails(text: string): Hit[] {
  const out: Hit[] = [];
  text.split("\n").forEach((line, i) => {
    const matches = [...line.matchAll(RECOMMENDED_LABEL)];
    matches.forEach((m, at) => {
      const tail = line
        .slice(m.index + m[0].length, matches[at + 1]?.index ?? line.length)
        .split("`")[0]!
        .trim();
      if (tail !== "") out.push({ no: i + 1, tail });
    });
  });
  return out;
}

/** Why one file's `Options:` lines do not letter every entry, in line order. */
function optionViolations(file: string, text: string, offset = 0): string[] {
  return [
    ...optionLists(text).flatMap(({ no, entries }) =>
      entries.flatMap((entry, i) => {
        const want = String.fromCharCode("A".charCodeAt(0) + i);
        return new RegExp(`^${want}\\)`).test(entry)
          ? []
          : [`${file}:${no + offset}: \`${entry}\` — write \`${want}) {option}\``];
      }),
    ),
    ...optionLineViolations(file, text, offset),
  ];
}

/** Why one file's `Recommended:` lines do not name the letter they recommend. */
function recommendationViolations(file: string, text: string): string[] {
  return recommendationTails(text)
    .filter(({ tail }) => !RECOMMENDED_LETTER.test(tail))
    .map(({ no, tail }) => `${file}:${no}: \`Recommended: ${tail}\` — name the recommended letter`);
}

/** Each numbered step of one text, up to the next step or heading: first line and lines. */
function steps(text: string): Array<{ no: number; lines: string[] }> {
  const out: Array<{ no: number; lines: string[] }> = [];
  let open = false;
  text.split("\n").forEach((line, i) => {
    if (/^#{2,6} /.test(line)) open = false;
    if (STEP_START.test(line)) {
      out.push({ no: i + 1, lines: [] });
      open = true;
    }
    if (open) out.at(-1)!.lines.push(line);
  });
  return out;
}

/** Why one file's answer branches can miss a reply given by letter, in line order. */
function answerRoutingViolations(file: string, text: string): string[] {
  return steps(text).flatMap(({ no, lines }) =>
    lines.flatMap((line, i) =>
      ANSWER_BRANCH.test(line) && !lines.slice(0, i).join("\n").includes(LETTER_REPLY_CLAUSE)
        ? [`${file}:${no + i}: routes on an option name; state \`${LETTER_REPLY_CLAUSE}\` first`]
        : [],
    ),
  );
}

/**
 * Why one file's owner-confirm steps can write an answer the owner did not give:
 * each runs `--confirm` only on `Confirm`, `--reject` only on `Reject`, and asks
 * again on any other reply.
 */
function ownerConfirmViolations(file: string, text: string): string[] {
  const want = [
    LETTER_REPLY_CLAUSE,
    "**If** the answer is `Confirm`",
    "**If** the answer is `Reject`",
    "**Else** → ask again",
  ];
  return steps(text)
    .filter(({ lines }) => lines.some((l) => l.includes(OWNER_APPLY) && !l.includes("--answer=")))
    .flatMap(({ no, lines }) =>
      want
        .filter((part) => !lines.join("\n").includes(part))
        .map((part) => `${file}:${no}: the owner-confirm step lacks \`${part}\``),
    );
}

/** Every option-list violation of the given directories. */
function optionViolationsIn(dirs: string[]): string[] {
  return dirs.flatMap((dir) => mdFiles(dir).flatMap((f) => optionViolations(f.file, f.text)));
}

/** Every recommendation violation of the given directories. */
function recommendationViolationsIn(dirs: string[]): string[] {
  return dirs.flatMap((dir) =>
    mdFiles(dir).flatMap((f) => recommendationViolations(f.file, f.text)),
  );
}

/** Per scanned directory: the markdown it holds and the option lines they carry. */
function scanCounts(): Array<{ dir: string; files: number; optionLines: number }> {
  return SCAN_DIRS.map((dir) => {
    const files = mdFiles(dir);
    return {
      dir,
      files: files.length,
      optionLines: files.reduce(
        (n, f) => n + optionLists(f.text).length + optionLineBlocks(f.text).length,
        0,
      ),
    };
  });
}

/** A section of one file: its `## ` heading line through the line before the next. */
function section(text: string, heading: RegExp): string {
  const lines = text.split("\n");
  const start = lines.findIndex((l) => l.startsWith("## ") && heading.test(l));
  if (start < 0) return "";
  const end = lines.findIndex((l, i) => i > start && l.startsWith("## "));
  return lines.slice(start, end === -1 ? undefined : end).join("\n");
}

/** The `**Question layout**` bullet of the canonical description. */
function layoutBullet(): string {
  return (
    read(CANONICAL)
      .split("\n")
      .find((l) => l.includes("**Question layout**")) ?? ""
  );
}

/** Every prompt line naming open questions and the options they carry. */
function openQuestionRules(): Array<{ file: string; no: number; text: string }> {
  return mdFiles(PROMPTS).flatMap((f) =>
    f.text
      .split("\n")
      .flatMap((text, i) =>
        OPEN_QUESTION.test(text) && OPTIONS_WORD.test(text)
          ? [{ file: f.file, no: i + 1, text }]
          : [],
      ),
  );
}

/** The open-question rule lines of one file, joined in line order. */
function openQuestionRuleLines(file: string): string {
  return read(file)
    .split("\n")
    .filter((line) => OPEN_QUESTION.test(line) && OPTIONS_WORD.test(line))
    .join("\n");
}

/** Every row of a prompts index that names open questions and the options they carry. */
function indexOpenQuestionRules(file: string): Array<{ no: number; text: string }> {
  return read(file)
    .split("\n")
    .flatMap((text, i) =>
      OPEN_QUESTION.test(text) && OPTIONS_WORD.test(text) ? [{ no: i + 1, text }] : [],
    );
}

/** The `Open Questions` placeholder of the plan template, and how many lines precede it. */
function planTemplateOpenQuestions(): { text: string; offset: number } {
  const doc = read(PLAN_TEMPLATE);
  const at = doc.split("\n").findIndex((l) => l.startsWith("## ") && /Open Questions/.test(l));
  return { text: section(doc, /Open Questions/), offset: at < 0 ? 0 : at };
}

describe("question option format: one layout across the corpus", () => {
  it("counts the option lines found per directory", () => {
    const counts = scanCounts();
    expect(counts.map((c) => c.dir)).toEqual(SCAN_DIRS);
    expect(counts.filter((c) => c.files === 0)).toEqual([]);
    expect(counts.filter((c) => c.optionLines === 0).length).toBeLessThanOrEqual(1);
    expect(counts.reduce((n, c) => n + c.optionLines, 0)).toBeGreaterThanOrEqual(5);
    expect(scanCounts().find((c) => c.dir === WORKFLOWS)!.optionLines).toBeGreaterThanOrEqual(3);
    expect(scanCounts().find((c) => c.dir === TEMPLATES)!.optionLines).toBeGreaterThanOrEqual(1);
    expect(scanCounts().find((c) => c.dir === AUTHORING)!.optionLines).toBeGreaterThanOrEqual(1);
  });

  it("the canonical layout letters every option and recommendation", () => {
    expect(humanQuestions(), `no lettered option line in ${AUTHORING_DOC}`).toMatch(/^\s*A\) /m);
    expect(humanQuestions(), `no \`Recommended: A) X — {reason}\` in ${AUTHORING_DOC}`).toContain(
      "Recommended: A)",
    );
  });

  it("every option line in the workflows letters every entry", () => {
    expect(optionViolationsIn([WORKFLOWS])).toEqual([]);
  });

  it("every option line in the prompts, the templates and the authoring docs letters every entry", () => {
    expect(optionViolationsIn([PROMPTS, TEMPLATES, AUTHORING])).toEqual([]);
  });

  it("every recommendation line in the workflows names a letter", () => {
    expect(recommendationViolationsIn([WORKFLOWS])).toEqual([]);
  });

  it("every recommendation line in the templates and the prompts names a letter", () => {
    expect(recommendationViolationsIn([PROMPTS, TEMPLATES, AUTHORING])).toEqual([]);
  });

  it("every answer branch after a lettered question accepts the option letter", () => {
    const files = mdFiles(WORKFLOWS);
    const branches = files.flatMap((f) => f.text.split("\n").filter((l) => ANSWER_BRANCH.test(l)));
    expect(branches.length, "the workflows route on no answer").toBeGreaterThanOrEqual(6);
    expect(files.flatMap((f) => answerRoutingViolations(f.file, f.text))).toEqual([]);
  });

  it("every answer-routing step maps a lettered reply to its option name", () => {
    const files = mdFiles(WORKFLOWS);
    expect(
      files.filter((f) => f.text.includes(OWNER_APPLY)).length,
      `no workflow runs \`${OWNER_APPLY}\``,
    ).toBeGreaterThan(0);
    expect(files.flatMap((f) => ownerConfirmViolations(f.file, f.text))).toEqual([]);
  });

  it("every open-question rule in the prompts names the lettered option form", () => {
    expect(
      openQuestionRules().length,
      "the prompts state no open-question rule",
    ).toBeGreaterThanOrEqual(6);
    const bad = openQuestionRules()
      .filter((r) => !LETTER.test(r.text))
      .map((r) => `${r.file}:${r.no}: ${r.text.trim()}`);
    expect(bad).toEqual([]);
  });

  it("every open-question rule in the prompts index names the lettered option form", () => {
    const rules = indexOpenQuestionRules(PROMPTS_INDEX);
    expect(rules.length, "the prompts index states no open-question rule").toBeGreaterThanOrEqual(
      5,
    );
    const bad = rules
      .filter((rule) => !LETTER.test(rule.text))
      .map((rule) => `${PROMPTS_INDEX}:${rule.no}: ${rule.text.trim()}`);
    expect(bad).toEqual([]);
    expect(
      indexOpenQuestionRules(PROMPTS_INDEX_MIRROR).map((rule) => rule.text),
      `${PROMPTS_INDEX_MIRROR} is stale — run the dogfood install`,
    ).toEqual(rules.map((rule) => rule.text));
  });

  it("the design review names every part the design prompts require", () => {
    // The two design prompts demand the same parts of an open question, so the
    // review that flags a malformed one cannot check a shorter list.
    for (const file of [DESIGN_GENERATE, DESIGN_UPDATE]) {
      const rule = openQuestionRuleLines(file);
      expect(rule, `${file} states no open-question rule`).not.toBe("");
      for (const part of OPEN_QUESTION_PARTS) {
        expect(rule, `${file} does not require \`${part}\``).toContain(part);
      }
    }
    // The review, its rendered mirrors and the index row describing it.
    for (const file of [DESIGN_REVIEW_2, ...DESIGN_REVIEW_2_MIRRORS]) {
      const rule = openQuestionRuleLines(file);
      expect(rule, `${file} states no open-question rule`).not.toBe("");
      for (const part of OPEN_QUESTION_PARTS) {
        expect(rule, `${file} does not name \`${part}\``).toContain(part);
      }
    }
    const row = indexOpenQuestionRules(PROMPTS_INDEX).find((r) =>
      r.text.includes("bkit-design-review-2"),
    );
    expect(row, `${PROMPTS_INDEX} has no bkit-design-review-2 row`).toBeDefined();
    for (const part of OPEN_QUESTION_PARTS) {
      expect(row!.text, `${PROMPTS_INDEX}:${row!.no} does not name \`${part}\``).toContain(part);
    }
  });

  it("the plan template letters every option of its Open Questions placeholder", () => {
    const open = planTemplateOpenQuestions();
    expect(
      optionLineBlocks(open.text).length,
      `no per-line option block in the ${PLAN_TEMPLATE} placeholder`,
    ).toBeGreaterThan(0);
    expect(optionViolations(PLAN_TEMPLATE, open.text, open.offset)).toEqual([]);
    expect(optionLineViolations(PLAN_TEMPLATE, open.text, open.offset)).toEqual([]);
  });
});

describe("question option format: the rules fire on a synthetic list", () => {
  it("RED-PROOF: a synthetic `Options: A / B` line fires the option rule", () => {
    const line =
      "per question `**Q1 — Fix:** another attempt?`, `Options: A / B`, then `Recommended: A) Try again`.";
    expect(optionViolations("synthetic.md", line).length).toBeGreaterThan(0);
  });

  it("RED-PROOF: a synthetic `Options: Accept / Fix now` line fires the option rule", () => {
    const line =
      "`**Q1 — Fix:** accepted without you during build. Confirm it?`, `Options: Accept / Fix now`, then `No recommendation — only you can accept it`.";
    expect(optionViolations("synthetic.md", line).length).toBeGreaterThan(0);
  });

  it("RED-PROOF: a synthetic letterless `Recommended:` line fires the recommendation rule", () => {
    const line =
      "`Options: A) Try again / B) Stop`, then `Recommended: {Try again|Stop} — {reason}`.";
    expect(recommendationViolations("synthetic.md", line).length).toBeGreaterThan(0);
  });

  it("RED-PROOF: a letter only inside a trailing parenthesis does not satisfy the recommendation rule", () => {
    expect(
      recommendationViolations("synthetic.md", "`Recommended: Fix now (see TASK B)`").length,
    ).toBeGreaterThan(0);
  });

  it("RED-PROOF: a second letterless Recommended: on one line fires", () => {
    const line = "`Recommended: A) Accept — {reason}` or `Recommended: Fix now — {reason}`.";
    expect(recommendationViolations("synthetic.md", line)).toEqual([
      "synthetic.md:1: `Recommended: Fix now — {reason}` — name the recommended letter",
    ]);
  });

  it("RED-PROOF: an answer branch with no lettered-reply clause in its step fires", () => {
    const step = [
      "3. Record the reply before anything else.",
      "   - **If** the answer is `Try again` → return to the calling step.",
      "   - **If** the answer is `Stop` → step 4.",
      "   - **Else** → discuss → record the wait (step 2) → end turn.",
    ].join("\n");
    expect(answerRoutingViolations("synthetic.md", step).length).toBe(2);
    const fixed = step.replace("anything else.", `anything else. ${LETTER_REPLY_CLAUSE}`);
    expect(answerRoutingViolations("synthetic.md", fixed)).toEqual([]);
  });

  it("RED-PROOF: an owner-confirm step defaulting to --confirm fires", () => {
    const step = [
      "3. Record each reply before anything else, then write each answer:",
      "   ```bash",
      `   "{BKIT}" ${OWNER_APPLY} --file="{FILE}" --q={Q} --confirm --reason="{human's words}"`,
      "   ```",
      "   `--reject` in place of `--confirm` for a `Reject`. **If** an entry has no answer → ask again.",
    ].join("\n");
    expect(ownerConfirmViolations("synthetic.md", step).length).toBeGreaterThan(0);
  });

  it("RED-PROOF: a second Options: list on one line still fires the option rule", () => {
    const line =
      "the lettered option list `Options: A) {option} / B) {option}`, a named option included (`Options: Accept / Fix now`).";
    expect(optionViolations("synthetic.md", line).length).toBeGreaterThan(0);
  });

  it("an option list whose entries span code spans letters every entry", () => {
    const line = "Options: `A) yes` / `no`";
    expect(optionLists(line).map((list) => list.entries)).toEqual([["A) yes", "no"]]);
    expect(optionViolations("synthetic.md", line)).toEqual([
      "synthetic.md:1: `no` — write `B) {option}`",
    ]);
  });

  it("a lettered list of named options passes both rules", () => {
    const line =
      "`Options: A) Accept / B) Fix now`, then `Recommended: A) Accept — {reason}` and `No recommendation — {why}`.";
    expect(optionViolations("synthetic.md", line)).toEqual([]);
    expect(recommendationViolations("synthetic.md", line)).toEqual([]);
  });
});

const AUTHORING_DOC = ".bkit/core/.bkit/authoring.md";
const PHASE_WORKFLOWS = ["bkit-design", "bkit-plan", "bkit-build", "bkit-debug", "bkit-ship"];
const DEFAULT_SET = [
  "the run waits for you",
  "taken as A when nobody can be asked",
  "the run stops when nobody can be asked",
  "the plan assumes A",
  "the plan stops at Gate 1 until you answer",
  "the design assumes A",
  "written as a needs-decision deferral",
];

/** The `Human questions` bullet of the authoring doc, with its sub-bullets and code block. */
function humanQuestions(): string {
  const lines = read(AUTHORING_DOC).split("\n");
  const start = lines.findIndex((l) => l.startsWith("- **Human questions:**"));
  if (start < 0) return "";
  const end = lines.findIndex((l, i) => i > start && /^- \*\*/.test(l));
  return lines.slice(start, end === -1 ? undefined : end).join("\n");
}

describe("question option format: the shared shape in § Human questions", () => {
  it("the canonical shape puts each option on its own line with its effect", () => {
    const doc = humanQuestions();
    expect(doc, "§ Human questions still shows the inline Options line").not.toMatch(
      /^\s*Options: A\)/m,
    );
    expect(doc).toMatch(/^\s*A\) \{option\} — \{what happens if you pick it\}$/m);
    expect(doc).toMatch(/^\s*B\) \{option\} — \{what happens if you pick it\}$/m);
  });

  it("the canonical shape carries a Default if unanswered line from the fixed set", () => {
    const doc = humanQuestions();
    expect(doc).toContain("Default if unanswered:");
    expect(DEFAULT_SET.filter((phrase) => !doc.includes(phrase))).toEqual([]);
  });

  it("the canonical shape gives a hard blocker Recommended: none", () => {
    const doc = humanQuestions();
    expect(doc).toContain("Recommended: none — ");
  });

  it("the canonical shape ends a message with the reply line and the one-by-one offer", () => {
    const doc = humanQuestions();
    expect(doc).toContain(
      'Reply with a letter per question, or "yes" to take every recommendation.',
    );
    expect(doc).toContain('Or say "one by one" and I\'ll ask them one at a time.');
  });

  it("the canonical shape keeps the plain-English rule for the question, each option and the recommendation's reason", () => {
    expect(humanQuestions()).toMatch(/^ {2}- \*\*Plain English:\*\* /m);
  });

  it("the Question layout bullet points to § Human questions", () => {
    const bullet = layoutBullet();
    expect(bullet).toContain("Human questions");
    expect(bullet).not.toContain("Options: A)");
  });

  it("RED-PROOF: an option line with no effect fires the option-line rule", () => {
    expect(
      optionViolations("synthetic.md", "A) Accept\nB) Fix now — the fix runs again").length,
    ).toBeGreaterThan(0);
    expect(
      optionViolations(
        "synthetic.md",
        "A) Accept — the item stays\nB) Fix now — the fix runs again",
      ),
    ).toEqual([]);
  });
});

describe("question option format: the reply-line clauses reach the workflows", () => {
  it("no workflow carries the retired reply wording", () => {
    const hits = mdFiles(WORKFLOWS).flatMap((f) =>
      ['"stop" writes a handover', 'Reply per question. "yes" takes every recommendation.']
        .filter((wording) => f.text.includes(wording))
        .map((wording) => `${f.file}: ${wording}`),
    );
    expect(hits).toEqual([]);
  });

  it("bkit-build: the Decision Pause yes line uses the shared reply wording", () => {
    const text = read(`${WORKFLOWS}/bkit-build.md`);
    expect(text).toContain(
      'Reply with a letter per question, or "yes" to take every recommendation.',
    );
    expect(text).not.toContain('"yes" takes every recommendation; it never answers');
  });

  it("every workflow that asks the owner states the question, each option and the recommendation's reason in plain English", () => {
    const sentence =
      "State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.";
    const missing = PHASE_WORKFLOWS.filter(
      (name) => read(`${WORKFLOWS}/${name}.md`).split(sentence).length - 1 < 1,
    );
    expect(missing).toEqual([]);
  });
});

/** A workflow's text, read from the workflows directory. */
const workflow = (name: string) => read(`${WORKFLOWS}/${name}.md`);

/** One numbered step of a section: its first line to the line before the next top-level number. */
function numberedStep(sectionText: string, n: number): string {
  const lines = sectionText.split("\n");
  const start = lines.findIndex((l) => l.startsWith(`${n}. `));
  if (start < 0) return "";
  const end = lines.findIndex((l, i) => i > start && /^\d+\. /.test(l));
  return lines.slice(start, end === -1 ? undefined : end).join("\n");
}

/** A bullet at one indent: from its first line to the line before the next sibling bullet. */
function bulletFrom(text: string, start: RegExp, indent: number): string {
  const lines = text.split("\n");
  const at = lines.findIndex((l) => start.test(l));
  if (at < 0) return "";
  const sibling = new RegExp(`^ {${indent}}- `);
  const end = lines.findIndex((l, i) => i > at && sibling.test(l));
  return lines.slice(at, end === -1 ? undefined : end).join("\n");
}

const countOf = (text: string, needle: string) => text.split(needle).length - 1;
const STOP_EFFECT = "Stop — the run ends here with a handover; the next run resumes here";

describe("question option format: the build Decision Pause in the shared shape", () => {
  const pause = () => section(workflow("bkit-build"), /Decision Pause/);

  it("bkit-build: every decision item option carries an effect", () => {
    const step = numberedStep(pause(), 2);
    expect(step).toContain("A) {name} — {what happens if the owner picks it}");
    expect(step).toContain("`Stop` = `the run stops and hands over; the next run resumes here`");
    expect(step, "a bare-string option list is still named").not.toMatch(/\["Accept", "Fix now"/);
  });

  it("bkit-build: the pause message shows the default line and Recommended: none", () => {
    const step = numberedStep(pause(), 4);
    expect(step).toContain("Default if unanswered:");
    expect(step).toContain("Recommended:");
    expect(step).toContain("Recommended: none");
  });

  it("bkit-build: a one-by-one reply asks the questions one at a time", () => {
    const step = numberedStep(pause(), 4);
    expect(step).toContain("one by one");
    expect(step).toMatch(/one by one[^\n]*(?:its own message|one at a time)/);
  });

  it("bkit-build: the one-by-one offer follows the asked count", () => {
    const step = numberedStep(pause(), 4);
    expect(step).toMatch(/one by one[^\n]*3 or more questions|3 or more questions[^\n]*one by one/);
  });
});

/** The question `workflows start` asks for `prompt` in a fresh repo. */
async function startAsks(
  phase: string,
  prompt: string,
  kind: string,
  prepare: (repo: ReturnType<typeof startRepo>) => void = () => {},
): Promise<string> {
  const repo = startRepo();
  prepare(repo);
  const result = await repo.session(phase, prompt).start();
  expect(result.code, result.err).toBe(0);
  expect(result.json).toMatchObject({ route: "ask", askKind: kind });
  return String(result.json.question);
}

const branchAsk = () =>
  startAsks("debug", "/bkit-debug #101 feat/101-one feat/101-two", "branch-select", (repo) => {
    repo.branch("feat/101-one");
    repo.branch("feat/101-two");
  });

describe("question option format: the debug questions in the shared shape", () => {
  const loop = () => numberedStep(section(workflow("bkit-debug"), /Loop Question/), 3);
  const step2 = () => section(workflow("bkit-debug"), /Step 2 — Prepare Input/);

  /** The `show` lines `decisions counts --loop=` prints for a soak loop with the given attempt. */
  const loopShow = async (attempt: number) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-loop-q-"));
    try {
      fs.writeFileSync(path.join(dir, "status.jsonl"), "");
      const out: string[] = [];
      const code = await runCommand(
        [
          "decisions",
          "counts",
          "--loop=soak",
          `--file=${path.join(dir, "status.jsonl")}`,
          `--attempt=${attempt}`,
          "--max=2",
          "--json",
        ],
        COMMANDS,
        { classicVerbs: new Set(), cwd: dir, io: { stdout: (t) => out.push(t), stderr: () => {} } },
      );
      expect(code).toBe(0);
      return (JSON.parse(out.join("")) as { show: string[] }).show.join("\n");
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  };

  it("bkit-debug: the loop question gives each option its effect and the recommendation a reason", async () => {
    expect(loop()).toMatch(/`LOOP_SHOW` word for word/);
    const shown = await loopShow(3);
    expect(shown).toMatch(/A\) Stop — \S/);
    expect(shown).toMatch(/B\) Try again — \S/);
    expect(shown).toMatch(/Recommended: A\) Stop — \S/);
    expect(shown).toContain("Default if unanswered:");
  });

  it("bkit-debug: the loop question's recommendation reason matches its trigger", async () => {
    const limit = await loopShow(3);
    expect(limit).toContain(
      "Recommended: A) Stop — step 3: the attempts set aside for this are used up",
    );
    const stuck = await loopShow(1);
    expect(stuck).toContain("**Q1 — Soak:** The fix attempts are used up.");
  });

  it("bkit-debug: the branch check asks a formatted question", async () => {
    const text = await branchAsk();
    expect(text).toContain("**Q1 — Branch:**");
    expect(text, "the branch route is still a bare STOP").not.toMatch(
      /Exit 3 or 8 → \*\*STOP\*\* with the missing or ambiguous branch/,
    );
  });

  it("bkit-debug: the CI-run stop asks a formatted question", () => {
    const text = step2();
    expect(text).toContain("**Q1 — CI run:**");
    expect(text).toContain(
      "Use local discovery — debug runs the tests itself instead of reading CI",
    );
    expect(text).toContain(STOP_EFFECT);
    expect(text).toContain("owner-pause --field=reason=decision");
  });

  it("bkit-debug: the branch check and CI-run question show a Default if unanswered line", async () => {
    const fallback =
      "Default if unanswered: the run waits for you; the run stops when nobody can be asked";
    expect(await branchAsk()).toContain(fallback);
    expect(step2()).toContain(fallback);
  });

  it("bkit-debug: the CI-run question releases the lock only on Stop", () => {
    const route = bulletFrom(step2(), /\*\*If\*\* exit 8 or 82/, 3);
    expect(route, "no exit 8 or 82 route found").not.toBe("");
    const [beforeStop, afterStop] = route.split(/answer is `Stop`/);
    expect(afterStop, "the route has no Stop answer").toBeDefined();
    expect(beforeStop).not.toMatch(/release the workflow lock|locks release/);
    expect(afterStop).toMatch(/\*\*Loop Question\*\* steps 5-6|locks release/);
    expect(numberedStep(section(workflow("bkit-debug"), /Loop Question/), 6)).toMatch(
      /locks release/,
    );
  });

  it("bkit-debug: the foreign-path stop shows the Action needed line", () => {
    expect(workflow("bkit-debug")).toContain(
      '**Action needed — Foreign path:** commit or revert {file}. Then say "continue".',
    );
  });

  it("bkit-debug: every question message ends with the reply line its point uses", async () => {
    const branchQuestion = await branchAsk();
    expect(branchQuestion).toContain(
      'Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.',
    );
    expect(step2()).toContain(
      'Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.',
    );
    expect(branchQuestion).not.toContain('or "yes" to take every recommendation');
    expect(step2()).not.toContain('or "yes" to take every recommendation');
    expect(loop()).toContain(
      'Reply with a letter per question, or "yes" to take every recommendation.',
    );
  });
});

describe("question option format: the ship questions in the shared shape", () => {
  const assumed = () => section(workflow("bkit-ship"), /Assumed Items/);
  const merge = () => section(workflow("bkit-ship"), /Merge Question/);

  it("ship reports and defers assumed items without confirm reject or reply instructions", () => {
    const text = assumed();
    expect(text, "bkit-ship.md has no assumed-items section").not.toBe("");
    expect(text).toContain("decisions pending");
    expect(text).toMatch(/decisions pending [^\n]*--defer/);
    expect(text).toMatch(/non-zero[\s\S]*Failure Path/);
    expect(text).not.toMatch(/A\) Confirm/);
    expect(text).not.toMatch(/B\) Reject/);
    expect(text).not.toMatch(/Reply with a letter/);
    expect(text).not.toMatch(/\*\*Owner only:\*\*/);
    expect(text).not.toMatch(/owner-pause|owner-answer|end turn|wait for answers/);
    expect(text).not.toMatch(/decisions apply --by=owner|--confirm|--reject/);
    expect(text).not.toMatch(/Confirm it\?|Ask the owner/);
  });

  it("bkit-ship: the merge question gives each option its effect", () => {
    const text = merge();
    expect(text).toMatch(/B\) Try again — \S/);
  });

  it("bkit-ship: every question message ends with the reply line its point uses", () => {
    expect(merge()).toContain(
      'Reply with a letter per question, or "yes" to take every recommendation.',
    );
  });
});

describe("question option format: the design questions in the shared shape", () => {
  const grill = () => section(workflow("bkit-design"), /Step 3 — Grill/);
  const oneByOneLine = (name: string) =>
    workflow(name)
      .split("\n")
      .find((l) => /^7\. \*\*If\*\* user requests the open questions one by one/.test(l)) ?? "";

  it("bkit-design: the grill question gives each option its effect", () => {
    const text = grill();
    expect(text).toMatch(/A\) \{[^}]*\} — \{[^}]*\}/);
  });

  it("the Grill's smaller-change question defaults to the issue as written", () => {
    const text = grill();
    const start = text.indexOf("a smaller change than the issue as written");
    expect(start, "no smaller-change bullet in Step 3").toBeGreaterThanOrEqual(0);
    const end = text.indexOf("For each question:", start);
    const bullet = text.slice(start, end);
    expect(bullet).toMatch(/Default if unanswered:[^\n]*issue as written/);
  });

  it("the Grill's smaller-change question never offers a cut of a safeguard, test or observability part", () => {
    const text = grill();
    const start = text.indexOf("a smaller change than the issue as written");
    expect(start, "no smaller-change bullet in Step 3").toBeGreaterThanOrEqual(0);
    const end = text.indexOf("For each question:", start);
    const bullet = text.slice(start, end);
    expect(bullet).toMatch(/safeguard/i);
    expect(bullet).toMatch(/\btest\b/i);
    expect(bullet).toMatch(/observability/i);
  });

  it("the Grill records an unanswered question with its Default if unanswered", () => {
    const lines = grill().split("\n");
    const stop = lines.find((l) => /Unanswered at stop/.test(l));
    expect(stop, "no Unanswered at stop line in Step 3").toBeDefined();
    expect(stop!).toMatch(/Assumed, not confirmed/);
    expect(stop!).toMatch(/Default if unanswered/);
    expect(stop!).not.toMatch(/recommended answer/i);
    const walk = lines.find((l) => /Map the tree and frontier per step 2 without asking/.test(l));
    expect(walk, "no headless walk line in Step 3").toBeDefined();
    expect(walk!).toMatch(/Default if unanswered/);
    expect(walk!).not.toMatch(/recommended answer as given/i);
  });

  it("bkit-design: the draft-scenario question gives each option its effect", () => {
    const text = grill();
    expect(text).toMatch(/Recommended: A\) Yes — \S/);
  });

  it("bkit-design: every question shows a Default if unanswered line", () => {
    expect(countOf(grill(), "Default if unanswered: the design assumes A")).toBeGreaterThanOrEqual(
      2,
    );
  });

  it("bkit-design: the grill message ends with the reply line and the one-by-one offer", () => {
    const text = grill();
    expect(text).toMatch(/Reply with a letter per question[^\n]*"stop"/);
    expect(text).toContain("one by one");
  });

  it("bkit-design: a one-by-one grill round counts as one grill turn", () => {
    expect(grill()).toMatch(/one by one[^\n]*GRILL_TURNS|GRILL_TURNS[^\n]*one by one/);
  });

  it("one-by-one owner questions preserve the options recommendation default and wait on either surface", () => {
    for (const name of ["bkit-design", "bkit-plan"]) {
      const line = oneByOneLine(name);
      expect(line, `${name}: no one-by-one step found`).not.toBe("");
      expect(line, `${name} still forbids the host question tool`).not.toContain(
        "not through a host question tool",
      );
      expect(line, `${name} still asks the item verbatim`).not.toContain("verbatim");
      expect(line, `${name} does not use the available host question tool`).toMatch(
        /host question tool[^\n]*available[^\n]*permitted|available[^\n]*host question tool[^\n]*permitted/i,
      );
      expect(line, `${name} does not preserve the intact plain-text fallback`).toMatch(
        /intact in plain text/i,
      );
      expect(line).toContain(
        "keeping its options, `Recommended` and `Default if unanswered` as written",
      );
      expect(line, `${name} lost the one-by-one wait rule`).toContain(
        "wait for the answer before asking the next",
      );
    }
  });
});

describe("question option format: tool-first presentation, fallback and overflow rules", () => {
  const BAN_PATTERNS = [
    /not through a host question tool/i,
    /no host question tool/i,
    /never through a subagent or a host question tool/i,
  ];
  const TOOL_FIRST =
    /(?:use|using) the (?:available )?host question tool when (?:available and )?permitted/i;
  const PLAIN_FALLBACK = /plain text/i;
  const ROUND_SPLIT =
    /splitting rounds across calls by whole questions|split[^\n]*rounds?[^\n]*calls?[^\n]*whole questions/i;
  const OVERSIZED_INTACT = /oversized[^\n]*intact in plain text/i;
  const debugStep1Branch = () => {
    const step1 = section(workflow("bkit-debug"), /Step 1/);
    return bulletFrom(step1, /NAMED_BRANCH/, 0) || step1;
  };
  const clauseActiveText = (name: string) => {
    const instructions = read(".bkit/instructions.md");
    const start = instructions.indexOf(`### ${name}`);
    if (start < 0) return "";
    const end = instructions.indexOf("\n### ", start + 1);
    const block = instructions.slice(start, end === -1 ? undefined : end);
    return block.match(/```text\n([\s\S]*?)```/)?.[1] ?? "";
  };

  it("all owner question points use the available host tool and preserve the plain-text fallback", () => {
    for (const file of [
      ...PHASE_WORKFLOWS.map((name) => `${WORKFLOWS}/${name}.md`),
      AUTHORING_DOC,
      CANONICAL,
    ]) {
      const text = read(file);
      for (const ban of BAN_PATTERNS) {
        expect(text, `${file} still carries a host question-tool ban (${ban})`).not.toMatch(ban);
      }
    }

    const questionPoints: Array<{ label: string; text: string }> = [
      {
        label: "bkit-build Decision Pause",
        text: numberedStep(section(workflow("bkit-build"), /Decision Pause/), 4),
      },
      {
        label: "bkit-build Step 1 ambiguous issue",
        text: section(workflow("bkit-build"), /Step 1/),
      },
      {
        label: "bkit-debug Loop Question",
        text: numberedStep(section(workflow("bkit-debug"), /Loop Question/), 3),
      },
      {
        label: "bkit-debug Step 1 ambiguous issue",
        text: section(workflow("bkit-debug"), /Step 1/),
      },
      { label: "bkit-debug Step 1 branch", text: debugStep1Branch() },
      {
        label: "bkit-debug Step 2 CI run",
        text: bulletFrom(
          section(workflow("bkit-debug"), /Step 2 — Prepare Input/),
          /\*\*If\*\* exit 8 or 82/,
          3,
        ),
      },
      {
        label: "bkit-design Step 1 ambiguous issue",
        text: section(workflow("bkit-design"), /Step 1/),
      },
      {
        label: "bkit-design Step 3 Grill",
        text: section(workflow("bkit-design"), /Step 3 — Grill/),
      },
      {
        label: "bkit-design Step 12 one-by-one",
        text: section(workflow("bkit-design"), /Step 12/),
      },
      { label: "bkit-plan Step 1 ambiguous issue", text: section(workflow("bkit-plan"), /Step 1/) },
      { label: "bkit-plan Step 8 one-by-one", text: section(workflow("bkit-plan"), /Step 8/) },
      { label: "bkit-ship Step 1 ambiguous issue", text: section(workflow("bkit-ship"), /Step 1/) },
      {
        label: "bkit-ship Merge Question",
        text: numberedStep(section(workflow("bkit-ship"), /Merge Question/), 2),
      },
    ];

    for (const point of questionPoints) {
      expect(point.text, `${point.label}: section not found`).not.toBe("");
      expect(point.text, `${point.label}: does not use the available host question tool`).toMatch(
        TOOL_FIRST,
      );
      expect(point.text, `${point.label}: does not preserve the plain-text fallback`).toMatch(
        PLAIN_FALLBACK,
      );
    }

    const doc = humanQuestions();
    expect(doc, "§ Human questions must keep orchestrator-only responsibility").toMatch(
      /Only the orchestrator asks the owner[^\n]*never through a subagent/i,
    );
    expect(doc, "§ Human questions must require current-session tool availability").toMatch(
      /host(?:'s)? question tool[^\n]*available[^\n]*permitted/i,
    );
    expect(doc, "§ Human questions must preserve plain-text fallback").toMatch(
      /fall back to plain text|plain text/i,
    );
  });

  it("question rounds split between whole questions and an oversized question keeps all options in text", () => {
    const activeBlock = clauseActiveText("workflow-plain-text-questions");
    expect(activeBlock, "workflow-plain-text-questions clause missing").not.toBe("");
    expect(activeBlock, "shared question clause drops round splitting").toMatch(ROUND_SPLIT);
    expect(activeBlock, "shared question clause drops oversized intact plain-text rule").toMatch(
      OVERSIZED_INTACT,
    );

    const doc = humanQuestions();
    expect(doc, "§ Human questions drops round splitting").toMatch(ROUND_SPLIT);
    expect(doc, "§ Human questions drops oversized intact plain-text rule").toMatch(
      OVERSIZED_INTACT,
    );
    expect(
      doc,
      "§ Human questions must preserve single-choice and picker-dismissal semantics",
    ).toMatch(/dismissed|preselected/i);

    for (const [label, text] of [
      [
        "bkit-build Decision Pause",
        numberedStep(section(workflow("bkit-build"), /Decision Pause/), 4),
      ],
      ["bkit-design Step 3 Grill", section(workflow("bkit-design"), /Step 3 — Grill/)],
    ] as const) {
      expect(text, `${label}: drops round splitting`).toMatch(ROUND_SPLIT);
      expect(text, `${label}: drops oversized intact plain-text rule`).toMatch(OVERSIZED_INTACT);
    }
  });
});

describe("question option format: the Step 1 issue-and-branch stops in the shared shape", () => {
  const SLUG_WORKFLOWS = ["bkit-design", "bkit-plan", "bkit-build", "bkit-ship"];
  const BARE_NUMBER_WORKFLOWS = ["bkit-build", "bkit-ship"];
  const phaseOf = (name: string) => name.replace(/^bkit-/, "");
  const issueAsk = (name: string) =>
    startAsks(phaseOf(name), `/${name} #101 #102`, "issue-ambiguous");

  it("every workflow's Step 1 ambiguous-issue stop asks a formatted question", async () => {
    for (const name of PHASE_WORKFLOWS) {
      const text = await issueAsk(name);
      expect(text, `${name}: no Q1 — Issue question`).toContain("**Q1 — Issue:**");
      expect(text, `${name}: no Use {issue} option`).toContain("Use #101 — the run works on #101");
      expect(text, `${name}: no Stop option`).toContain(
        "Stop — nothing changes; the run can be started again",
      );
    }
  }, 300_000);

  it("every workflow's Step 1 issue question shows Recommended: none and a Default if unanswered line", async () => {
    for (const name of PHASE_WORKFLOWS) {
      const text = await issueAsk(name);
      expect(text, `${name}: no Recommended: none`).toContain(
        "Recommended: none — only you know which issue you meant",
      );
      expect(text, `${name}: no Default if unanswered line`).toContain(
        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
      );
    }
  }, 300_000);

  it("every workflow's Step 1 slug and bare-number stops show the Action needed line", async () => {
    for (const name of SLUG_WORKFLOWS) {
      const text = await startAsks(phaseOf(name), `/${name}`, "branch-rename", (repo) => {
        git(repo.cwd, "checkout", "-q", "-b", "feat/Bad_Slug");
      });
      expect(text, `${name}: no slug Action needed line`).toBe(
        '**Action needed — Branch name:** rename feat/Bad_Slug to feat/{lowercase-slug}, or name an issue. Then say "continue".',
      );
    }
    for (const name of BARE_NUMBER_WORKFLOWS) {
      const text = await startAsks(phaseOf(name), `/${name} 101`, "issue-reference");
      expect(text, `${name}: no bare-number Action needed line`).toBe(
        '**Action needed — Issue reference:** name the issue as #N, its key or its URL. Then say "continue".',
      );
    }
  }, 300_000);

  it("the Step 1 issue question re-runs workflows start on the owner's answer file", () => {
    for (const name of PHASE_WORKFLOWS) {
      const text = section(workflow(name), /Step 1/);
      expect(text, `${name}: no owner-answer.md write`).toContain("{SESSION_DIR}/owner-answer.md");
      expect(text, `${name}: the reply is not passed back`).toContain(
        '--answer-file="{SESSION_DIR}/owner-answer.md"',
      );
    }
  });
});

describe("question option format: open questions one option per line, in plain English", () => {
  const INLINE_OPTIONS = "`Options: A) {option} — {trade-off} · B) …`";
  const INDEX_INLINE = "the lettered `Options: A) …`";

  it("the plan template puts each open-question option on its own line", () => {
    const open = planTemplateOpenQuestions().text;
    expect(open, "the placeholder still shows the inline · B) list").not.toMatch(/· B\)/);
    expect(open).toMatch(/^\s*(?:[-*]\s+)?A\) \[option\] — \[trade-off\]$/m);
    expect(open).toMatch(/^\s*(?:[-*]\s+)?B\) /m);
  });

  it("every open-question rule in the prompts asks for one option per line", () => {
    const rules = openQuestionRules();
    expect(rules.length, "the prompts state no open-question rule").toBeGreaterThanOrEqual(6);
    const inline = rules.filter((r) => r.text.includes(INLINE_OPTIONS));
    const notPerLine = rules.filter((r) => !/one (?:lettered )?option per line/.test(r.text));
    const bad = [...inline, ...notPerLine].map((r) => `${r.file}:${r.no}: ${r.text.trim()}`);
    expect(bad).toEqual([]);
  });

  it("the design review flags an open question whose options share one line", () => {
    const rule = read(DESIGN_REVIEW_2);
    expect(rule, `${DESIGN_REVIEW_2} names no one-per-line check`).toMatch(
      /options? (?:that )?share (?:one|a) line|one option per line/,
    );
  });

  it("the prompts index describes one option per line", () => {
    const rows = indexOpenQuestionRules(PROMPTS_INDEX);
    expect(rows.length, "the prompts index states no open-question rule").toBeGreaterThanOrEqual(5);
    const bad = rows
      .filter((row) => row.text.includes(INDEX_INLINE))
      .map((row) => `${PROMPTS_INDEX}:${row.no}: ${row.text.trim()}`);
    expect(bad).toEqual([]);
    expect(rows.filter((row) => !/one (?:lettered )?option per line/.test(row.text))).toEqual([]);
  });

  it("no workflow, prompt, template or authoring doc carries an inline Options: list", () => {
    const files = SCAN_DIRS.flatMap(mdFiles);
    expect(files.length).toBeGreaterThan(0);
    const bad = files.flatMap((f) =>
      f.text
        .split("\n")
        .map((line, i) => ({ line, at: `${f.file}:${i + 1}` }))
        .filter(({ line }) => /(?<![-\w])Options: A\)/.test(line))
        .map(({ line, at }) => `${at}: ${line.trim().slice(0, 120)}`),
    );
    expect(bad).toEqual([]);
  });

  it("every open-question writer asks for plain English", () => {
    for (const name of [
      "bkit-plan-generate",
      "bkit-plan-update",
      "bkit-design-generate",
      "bkit-design-update",
    ]) {
      const text = read(`${PROMPTS}/${name}.md`);
      expect(text, `${name} names no plain-English rule for open questions`).toMatch(
        /open question[^\n]*in plain English|in plain English[^\n]*open question/i,
      );
    }
  });
});

/** The first `Read:` line within five lines after the start of `text`, or an empty string. */
function firstReadLine(text: string): string {
  const found = text
    .split("\n")
    .slice(1, 6)
    .filter((l) => /^\s*Read:/.test(l));
  return found.length > 0 ? found[0]! : "";
}

/** Task 6, 8: every `Recommended:` line names the Decision order step that decided it. */
describe("question option format: recommendations name their deciding step", () => {
  const src = (rel: string): string => fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");

  /** Lines that write a recommendation for a choice (the `none` form needs no step). */
  const recommendationLines = (text: string): string[] =>
    text.split("\n").filter((l) => /Recommended: (?!none\b)[A-Z]\)/.test(l));

  /** `— step 3: why`, `— step {n}: why` or `— step {n} (goal: …): why` after the option; engine code fills the number in. */
  const STEP_FORM =
    /Recommended: [A-Z]\)[^\n]*? — step (?:\d|\{n\}|\$\{DECISION_STEP\.\w+\})(?: \(goal: [^)]+\))?:/;

  it("build pause Recommended lines name a step", () => {
    const build = src(`${WORKFLOWS}/bkit-build.md`);
    const lines = recommendationLines(build);
    expect(lines.length, "the build pause writes recommendations").toBeGreaterThan(0);
    for (const line of lines) expect(line, line).toMatch(STEP_FORM);
    expect(build).toContain("Recommended: A) {name} — step {n}: {reason}");
    expect(build, "a pick a goal decided names it").toMatch(/step \{n\} \(goal: \{goal\}\)/);
    // The unresolved form stays, and says an item that no step decides is written as `none`.
    expect(build).toMatch(/`Recommended: none — \{why\}`[^\n]*\bno step\b/);
  });

  it("build design and debug Recommended lines name a step", () => {
    // Debug's loop question is written by the engine (`decisions counts --loop`), not the workflow.
    for (const file of [
      `${WORKFLOWS}/bkit-build.md`,
      `${WORKFLOWS}/bkit-design.md`,
      ".bkit/core/engine/commands/workflow/decisions.ts",
    ]) {
      const text = src(file);
      const lines = recommendationLines(text);
      expect(lines.length, `${file} writes recommendations`).toBeGreaterThan(0);
      for (const line of lines) expect(line, `${file}: ${line}`).toMatch(STEP_FORM);
    }
    const design = src(`${WORKFLOWS}/bkit-design.md`);
    expect(design, "design's grill recommendation can name a goal").toMatch(
      /step \{n\} \(goal: \{goal\}\)/,
    );
    expect(design, "design no longer asks for a free-text why").not.toMatch(
      /Recommended: A\) \{answer\} — \{why\}/,
    );
    const debug = src(`${WORKFLOWS}/bkit-debug.md`);
    expect(debug, "debug shows the engine's loop question word for word").toMatch(
      /`LOOP_SHOW` word for word/,
    );
  });

  it("decision context reaches design and plan readers on every dispatch", () => {
    const design = src(`${WORKFLOWS}/bkit-design.md`);
    const plan = src(`${WORKFLOWS}/bkit-plan.md`);
    const RELATED = "related-decisions.md";
    const readLineAfter = (text: string, invoke: string): string => {
      const at = text.indexOf(invoke);
      expect(at, `${invoke} is dispatched`).toBeGreaterThan(-1);
      return firstReadLine(text.slice(at));
    };
    for (const agent of [
      "bkit-design-brainstorm-ideate-1",
      "bkit-design-brainstorm-ideate-2",
      "bkit-design-brainstorm-ideate-3",
      "bkit-design-generate",
    ]) {
      expect(readLineAfter(design, `Invoke \`@${agent}\``), `${agent} reads it`).toContain(RELATED);
    }
    // One review step serves both rounds (REVIEW_PLAN), so the one Read line reaches both.
    expect(readLineAfter(plan, "Invoke `@bkit-plan-review-1`")).toContain(RELATED);
    // Design saves the file from the decisions ledger and holds every row, never a truncated page.
    expect(design, "design saves the file").toMatch(
      /ledgers query --ledger=decisions[^\n]*> "docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/related-decisions\.md"/,
    );
    expect(design, "design follows pagination").toMatch(/nextCursor[^\n]*null/);
    expect(design, "design handles unreadable evidence").toMatch(
      /(?:unreadable|incomplete)[^\n]*related-decisions\.md|related-decisions\.md[^\n]*(?:unreadable|incomplete)/,
    );
    // Plan writes the file in Step 4 from a search for the active decisions that match the plan.
    const fetchStep = section(plan, /Step 4 —/);
    const reviewStep = section(plan, /Step 5 —/);
    const decisionSearch = fetchStep
      .split("\n")
      .filter((l) => l.includes("context ledger-scan"))
      .filter((l) => l.includes("--source=docs/decisions.jsonl"))
      .join("\n");
    expect(decisionSearch, "plan searches the decisions ledger").toContain("--status=ACTIVE");
    expect(decisionSearch, "plan writes the file").toContain(
      `--artifact=docs/plans/{YYYYMM}/logs/{FID}/${RELATED}`,
    );
    expect(fetchStep, "Step 4 requires the file").toMatch(
      /steps finish[^\n]*--required-derived-artifact=docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/related-decisions\.md/,
    );
    expect(reviewStep, "Step 5 is found").not.toBe("");
    expect(reviewStep, "Step 5 saves no ledger").not.toContain("ledgers query");
    for (const file of [RELATED, "related-knowledge.md"]) {
      const name = file.replace(".", "\\.");
      expect(reviewStep, `Step 5 names an unreadable ${file}`).toMatch(
        new RegExp(
          `(?:unreadable|incomplete)[^\\n]*${name}|${name}[^\\n]*(?:unreadable|incomplete)`,
        ),
      );
    }
    // A reviewer never reads a whole ledger, and may search one for a row the files miss.
    for (const prompt of ["bkit-plan-review-1", "bkit-plan-review-2"]) {
      expect(src(`${PROMPTS}/${prompt}.md`), `${prompt} allows a search`).toMatch(
        /never a whole ledger;[^\n]*search it for a key or word/,
      );
    }
    // A settled owner answer that new evidence contradicts is asked again.
    expect(design).toMatch(/contradict[^\n]*(?:asked again|ask (?:it|the question) again|reopen)/i);
  });
});

const PROVIDERS_DOC = ".bkit/core/.bkit/providers.md";
const QUESTION_TOOL_HOSTS = ["Claude", "Codex", "Antigravity", "Cursor", "OpenCode"] as const;

/**
 * Check that a provider guide's `## Owner question tools` section documents all five hosts'
 * tool surfaces, documented limits or explicit unknowns, interactive/unattended availability,
 * and source links without hard-coding mutable vendor limits.
 */
function providerQuestionToolViolations(text: string): string[] {
  const sec = section(text, /^## Owner question tools\b/);
  if (!sec) return ["missing `## Owner question tools` section"];
  const violations: string[] = [];
  const rows = sec
    .split("\n")
    .filter((l) => l.startsWith("|"))
    .slice(2)
    .map((l) =>
      l
        .split("|")
        .slice(1, -1)
        .map((c) => c.trim()),
    );
  for (const host of QUESTION_TOOL_HOSTS) {
    const row = rows.find((cells) => cells[0] === host);
    if (!row || row.length < 4) {
      violations.push(`${host}: missing row with host, tool, limits and availability columns`);
      continue;
    }
    const [, tool, limits, availability] = row;
    if (!tool || !/`[^`]+`/.test(tool)) {
      violations.push(`${host}: tool cell does not name a backticked tool surface`);
    }
    if (!limits || !/(?:\d+-\d+|\bunknown\b|not specified|no documented)/i.test(limits)) {
      violations.push(
        `${host}: limits cell names neither a documented range nor an explicit unknown`,
      );
    }
    if (
      !availability ||
      !/unattended|headless/i.test(availability) ||
      !/interactive|client|handler|session|permission/i.test(availability)
    ) {
      violations.push(
        `${host}: availability cell must cover both interactive and unattended/headless conditions`,
      );
    }
  }
  if (!/schema/i.test(sec) || !/infer/i.test(sec)) {
    violations.push(
      "section must tell agents to follow the live tool schema and never infer limits from examples",
    );
  }
  if (!/\*\*Sources:\*\*/.test(sec) || (sec.match(/https?:\/\/\S+/g)?.length ?? 0) < 5) {
    violations.push("section must cite primary source URLs for all five hosts");
  }
  return violations;
}

describe("question option format: host question-tool matrix in providers.md", () => {
  it("the provider guide describes question-tool availability and limits on all five hosts", () => {
    expect(providerQuestionToolViolations(read(PROVIDERS_DOC))).toEqual([]);
  });

  it("RED-PROOF: a host row missing its limits or unattended behavior fails the provider check", () => {
    const missingUnattended = [
      "## Owner question tools",
      "",
      "| Host | Question tool | Question and option limits | Interactive and unattended availability |",
      "| --- | --- | --- | --- |",
      "| Claude | `AskUserQuestion` | 1-4 questions | interactive sessions only |",
      "| Codex | `request_user_input` | 1-3 questions | interactive client; unattended unavailable |",
      "| Antigravity | `ask_question` | unknown | interactive IDE; headless opt-in |",
      "| Cursor | `AskQuestion` | unknown | interactive clients; headless declines |",
      "| OpenCode | `question` | unknown | interactive with permission; unattended lacks form |",
      "",
      "Follow the live tool schema and never infer limits from examples.",
      "**Sources:** https://a.test https://b.test https://c.test https://d.test https://e.test",
    ].join("\n");
    expect(providerQuestionToolViolations(missingUnattended)).toEqual([
      "Claude: availability cell must cover both interactive and unattended/headless conditions",
    ]);

    const missingLimits = missingUnattended
      .replace("interactive sessions only", "interactive sessions; unattended requires handler")
      .replace("| unknown | interactive IDE", "| varies | interactive IDE");
    expect(providerQuestionToolViolations(missingLimits)).toEqual([
      "Antigravity: limits cell names neither a documented range nor an explicit unknown",
    ]);
  });
});

describe("question option format: Decision order and settled questions in writer prompts", () => {
  const WRITER_PROMPTS = [
    DESIGN_GENERATE,
    DESIGN_UPDATE,
    `${PROMPTS}/bkit-plan-generate.md`,
    `${PROMPTS}/bkit-plan-update.md`,
  ] as const;

  it("the shared shape runs open questions through Decision order, and the four writer prompts carry the rule", () => {
    const authoring = read(AUTHORING_DOC);
    const humanQuestionsMatch = /- \*\*Human questions:\*\*[\s\S]*?(?=\n- \*\*|\n## |$)/.exec(
      authoring,
    );
    expect(humanQuestionsMatch, `${AUTHORING_DOC} missing Human questions bullet`).not.toBeNull();
    const humanQuestions = humanQuestionsMatch![0];
    expect(humanQuestions).toContain("Decision order");
    expect(humanQuestions).toMatch(/fact|step 3/i);
    expect(humanQuestions).toMatch(/source/i);
    expect(humanQuestions).toContain("Recommended");
    expect(humanQuestions).toMatch(/orchestrator/i);

    const instructions = read(".bkit/instructions.md");
    expect(instructions).toContain("open-questions-decision-order");

    for (const file of WRITER_PROMPTS) {
      const text = read(file);
      expect(text, `${file} names Decision order for open questions`).toContain("Decision order");
      expect(text, `${file} tells writers to answer fact-settled questions with source`).toMatch(
        /fact[\s\S]{0,120}source|step 3[\s\S]{0,120}source/i,
      );
      expect(
        text,
        `${file} leaves non-fact questions open with Recommended for the orchestrator`,
      ).toMatch(/Recommended[\s\S]{0,200}orchestrator/i);
    }
  });

  it("the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it", () => {
    const targets = [
      { file: DESIGN_UPDATE, name: "bkit-design-update", section: "Risks & Open Questions" },
      {
        file: `${PROMPTS}/bkit-plan-update.md`,
        name: "bkit-plan-update",
        section: "Open Questions & Assumptions",
      },
    ] as const;

    const scopeTableLines = read(PROMPTS_INDEX)
      .split("\n\n")
      .filter((block) => block.includes("| Agent | Scope |"))
      .flatMap((block) => block.split("\n"));
    for (const { file, name, section: heading } of targets) {
      const text = read(file);
      const fileSteps = steps(text);
      const settledStep = fileSteps
        .find((s) => s.lines.some((l) => l.includes("## Settled questions")))
        ?.lines.join("\n");
      expect(settledStep, `${file} missing Process step for ## Settled questions`).toBeDefined();
      expect(settledStep).toContain("CRITICAL");
      expect(settledStep).toContain(heading);
      expect(settledStep).toMatch(/assumption/i);
      expect(settledStep).toContain("Step:");
      expect(settledStep).toContain("Evidence:");
      expect(settledStep).toMatch(/owner answer overrides it/i);

      const ownerStep = fileSteps
        .find((s) => s.lines.some((l) => l.includes("## Owner answers")))
        ?.lines.join("\n");
      expect(ownerStep, `${file} missing Process step for ## Owner answers`).toBeDefined();
      expect(ownerStep).toMatch(/settled[\s\S]{0,120}assumption|assumption[\s\S]{0,120}settled/i);

      const scopeRow = scopeTableLines.find((l) => l.startsWith(`| \`${name}\` |`));
      expect(scopeRow, `${PROMPTS_INDEX} missing Scope row for ${name}`).toBeDefined();
      expect(scopeRow).toContain("## Settled questions");
      expect(scopeRow).toMatch(/override/i);
    }
  });
});

describe("question option format: the Step 1 questions workflows start prints", () => {
  type Session = ReturnType<ReturnType<typeof startRepo>["session"]>;

  /** The `question` of a first `workflows start` call, which must stop to ask. */
  async function asked(session: Session, kind: string): Promise<string> {
    const result = await session.start();
    expect(result.code, result.err).toBe(0);
    expect(result.json).toMatchObject({ route: "ask", askKind: kind });
    return String(result.json.question);
  }

  /** The shared `Q1` layout: title, lettered options with effects, recommendation, default. */
  function layoutProblems(question: string, title: string): string[] {
    const wanted = [
      new RegExp(`^\\*\\*Q1 — ${title}:\\*\\* \\S`, "m"),
      /^A\) /m,
      /^B\) /m,
      /^Recommended: none — \S/m,
      /^Default if unanswered: \S/m,
      /^Reply with a letter per question/m,
    ];
    return [
      ...wanted.filter((form) => !form.test(question)).map((form) => `${title}: no ${form}`),
      ...optionLineViolations(title, question),
    ];
  }

  it("workflows start formats every Step 1 ask question and Action needed prompt in the shared shape", async () => {
    const named = startRepo();
    const issue = await asked(named.session("design", "/bkit-design #101 #102"), "issue-ambiguous");
    expect(layoutProblems(issue, "Issue")).toEqual([]);

    const branches = startRepo();
    branches.branch("feat/101-one");
    branches.branch("feat/101-two");
    const branch = await asked(
      branches.session("debug", "/bkit-debug #101 feat/101-one feat/101-two"),
      "branch-select",
    );
    expect(layoutProblems(branch, "Branch")).toEqual([]);

    const bare = startRepo();
    const reference = await asked(bare.session("plan", "/bkit-plan 101"), "issue-reference");
    expect(reference).toMatch(/^\*\*Action needed — Issue reference:\*\* \S/m);
    expect(optionLineBlocks(reference)).toEqual([]);

    const slug = startRepo();
    git(slug.cwd, "checkout", "-q", "-b", "feat/Bad_Slug");
    const rename = await asked(slug.session("build", "/bkit-build"), "branch-rename");
    expect(rename).toMatch(/^\*\*Action needed — Branch name:\*\* \S/m);
    expect(optionLineBlocks(rename)).toEqual([]);

    for (const name of PHASE_WORKFLOWS) {
      const text = section(workflow(name), /Step 1/);
      expect(text, `${name}: no workflows start`).toContain('"{BKIT}" workflows start');
      expect(text, `${name}: the reply is not passed back`).toContain(
        '--answer-file="{SESSION_DIR}/owner-answer.md"',
      );
    }
  });
});
