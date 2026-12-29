/**
 * audits/workflows/prompt-notation.test.ts
 *
 * Notation rules for `.bkit/prompts/**` prose. Distinct from
 * `audits/workflows/verdict-vocabulary.test.ts` (which checks that the vocabularies AGREE
 * across files) and from `audits/workflows/block-locality-audit.test.ts` (shell scoping):
 * this one checks how a token is WRITTEN.
 *
 * The rule: a token from a closed vocabulary is backticked — names and values
 * alike. One question, answerable by lookup rather than judgment: "is this
 * string in the vocabulary?"
 *
 * THE IMPORTANT ONE is the third test. Fenced output templates are NOT prose:
 * they are the literal bytes the agent writes into its artifact, and the
 * orchestrator greps them —
 *
 *     Read `build-summary.md` until `<!-- verdict:end -->` → extract `Verdict`
 *
 * so a backtick added to `Verdict: PASS | CONCERNS | FAIL` inside a fence
 * changes what lands on disk and can break extraction. Fences are left alone by
 * every rule here, and the third test enforces that they stay that way.
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

const REPO_ROOT = path.resolve(__dirname, "../../../../..");
const PROMPT_DIR = ".bkit/core/prompts";

/**
 * Closed vocabulary: values that name a state, verdict, severity or mode.
 *
 * Emphasis words (NEVER, ALWAYS, MUST, ONLY) are absent — they are prose, written bare.
 */
const VOCABULARY = new Set([
  "PASS",
  "CONCERNS",
  "FAIL",
  "CRITICAL",
  "HIGH",
  "MEDIUM",
  "LOW",
  "DONE",
  "BLOCKED",
  "HANDOVER",
  "SETTLED",
  "DISPROVEN",
  "TRUE",
  "FALSE",
  "SOAK",
  "NORMAL",
  "PENDING",
  "TRIAGED",
  "DEGRADED",
  "HEALTHY",
  "BROKEN",
  "MERGED",
]);

interface Line {
  file: string;
  no: number;
  text: string;
  fenced: boolean;
}

/** Every line of every prompt, tagged with whether it sits inside a fence. */
function promptLines(): Line[] {
  const out: Line[] = [];
  const abs = path.join(REPO_ROOT, PROMPT_DIR);
  if (!fs.existsSync(abs)) return out;
  for (const name of fs.readdirSync(abs).sort()) {
    if (!name.endsWith(".md")) continue;
    const file = `${PROMPT_DIR}/${name}`;
    let fenced = false;
    let ticks = 0;
    fs.readFileSync(path.join(abs, name), "utf-8")
      .split("\n")
      .forEach((text, i) => {
        const m = /^\s*(`{3,})/.exec(text);
        if (m) {
          if (!fenced) {
            fenced = true;
            ticks = m[1].length;
          } else if (m[1].length >= ticks) {
            fenced = false;
          }
          return; // the fence marker itself is neither prose nor body
        }
        out.push({ file, no: i + 1, text, fenced });
      });
  }
  return out;
}

/** Character ranges covered by inline code spans; a span closes with as many backticks as opened it. */
function codeSpans(text: string): Array<[number, number]> {
  return [...text.matchAll(/(`+)(?:(?!\1)[\s\S])+?\1(?!`)/g)].map((m) => [
    m.index!,
    m.index! + m[0].length,
  ]);
}

function outsideCode(text: string, at: number): boolean {
  return !codeSpans(text).some(([a, b]) => at >= a && at < b);
}

/**
 * `A` / `B` — two separately backticked vocabulary values joined by a spaced
 * separator. The whitespace between the backticks keeps this form past the
 * bare/backticked-union regexes, so it gets its own check: the union must be
 * one tight backticked unit (`A|B`).
 */
function splitBacktickedEnums(text: string): string[] {
  const bad: string[] = [];
  for (const m of text.matchAll(/`([A-Z][A-Z0-9_]+)`\s*[/|]\s*`([A-Z][A-Z0-9_]+)`/g)) {
    const [, a, b] = m;
    if (!VOCABULARY.has(a!) || !VOCABULARY.has(b!)) continue;
    bad.push(`${m[0]} — write \`${a}|${b}\``);
  }
  return bad;
}

describe("prompt notation: the scan reaches real prose", () => {
  it("finds prompt files with both prose and fenced lines", () => {
    const lines = promptLines();
    expect(lines.filter((l) => !l.fenced).length).toBeGreaterThan(1000);
    expect(lines.filter((l) => l.fenced).length).toBeGreaterThan(200);
    expect(new Set(lines.map((l) => l.file)).size).toBeGreaterThanOrEqual(38);
  });
});

/** A contract line is grepped by the orchestrator and stays 100% literal. */
function isContractLine(text: string): boolean {
  return /^(Verdict|Failures|Spike):/.test(text.trim());
}

/** Vocabulary literals written bare (not inside a code span) in `text`. */
function bareVocabulary(text: string): string[] {
  return [...text.matchAll(/\b([A-Z][A-Z0-9_]{1,})\b/g)]
    .filter((m) => VOCABULARY.has(m[1]) && outsideCode(text, m.index!))
    .map((m) => m[1]);
}

/** Untouched-by-backticks enum sets in `text` whose every member is vocabulary. */
function untightEnumSets(text: string): Array<{ raw: string; parts: string[] }> {
  return [...text.matchAll(/\b[A-Z][A-Z0-9_]{1,}(?:\s*[/|]\s*[A-Z][A-Z0-9_]{1,})+\b/g)]
    .map((m) => ({ raw: m[0], parts: m[0].split(/[/|]/).map((p) => p.trim()), at: m.index! }))
    .filter(({ parts, at }) => parts.every((p) => VOCABULARY.has(p)) && outsideCode(text, at))
    .map(({ raw, parts }) => ({ raw, parts }));
}

/** Bracketed `[...]` instruction spans on fenced, non-contract lines. */
function instructionSpans(): Array<{ line: Line; span: string }> {
  return promptLines()
    .filter((line) => line.fenced && !isContractLine(line.text))
    .flatMap((line) => [...line.text.matchAll(/\[[^\]]*\]/g)].map((s) => ({ line, span: s[0] })));
}

describe("prompt notation: bracketed instructions inside a template are prose", () => {
  /**
   * A fenced output template holds two different kinds of content:
   *
   *   Verdict: PASS | CONCERNS | FAIL        <- literal bytes the agent writes
   *   ## Findings Log                        <- literal
   *   [**If** `Verdict` = `FAIL` → …]        <- an INSTRUCTION to the agent
   *
   * The bracketed spans are prose that happens to live inside a fence — they
   * already carry bold and backticks — so the prose notation rules apply to
   * them.
   *
   * Contract lines are excluded: `Verdict:` / `Failures:` / `Spike:` are what
   * the orchestrator greps, and their trailing `[Initially set to PENDING.]`
   * is a note rather than markup the agent must reproduce. Backtick-free is
   * the safer invariant there, enforced by the template test below.
   */
  it("no bare vocabulary literal inside a bracketed instruction span", () => {
    const bad = instructionSpans().flatMap(({ line, span }) =>
      bareVocabulary(span).map((v) => `${line.file}:${line.no}: bare ${v} in template instruction`),
    );
    expect(bad.slice(0, 20)).toEqual([]);
  });

  it("enum sets inside a bracketed instruction use the tight union form", () => {
    const bad = instructionSpans().flatMap(({ line, span }) => [
      ...untightEnumSets(span).map(
        ({ raw, parts }) => `${line.file}:${line.no}: ${raw} — write \`${parts.join("|")}\``,
      ),
      ...splitBacktickedEnums(span).map((hit) => `${line.file}:${line.no}: ${hit}`),
    ]);
    expect(bad).toEqual([]);
  });
});

describe("prompt notation: closed-vocabulary tokens are backticked in prose", () => {
  const proseLines = () => promptLines().filter((line) => !line.fenced);

  it("no bare vocabulary literal outside a fence", () => {
    const bad = proseLines().flatMap((line) =>
      bareVocabulary(line.text).map((v) => `${line.file}:${line.no}: bare ${v} — write \`${v}\``),
    );
    expect(bad.slice(0, 20)).toEqual([]);
  });

  it("enum sets use one tight backticked union, not spaced slashes or pipes", () => {
    const bad = proseLines().flatMap((line) => [
      ...untightEnumSets(line.text).map(
        ({ raw, parts }) => `${line.file}:${line.no}: ${raw} — write \`${parts.join("|")}\``,
      ),
      ...splitBacktickedEnums(line.text).map((hit) => `${line.file}:${line.no}: ${hit}`),
    ]);
    expect(bad).toEqual([]);
  });
});

/** Fenced template lines matching `re`, with their regex match. */
function fencedMatches(re: RegExp): Array<{ line: Line; match: RegExpExecArray }> {
  return promptLines()
    .filter((line) => line.fenced)
    .flatMap((line) => {
      const match = re.exec(line.text.trim());
      return match ? [{ line, match }] : [];
    });
}

/** Verdict values named in a template `Verdict:` line, minus the PENDING placeholder. */
function verdictValues(declaration: string): string[] {
  const found: string[] = declaration.match(/\b[A-Z][A-Z_]{2,}\b/g) ?? [];
  return found.filter((v) => v !== "PENDING");
}

describe("prompt notation: fenced output templates stay literal", () => {
  /**
   * The template is what the agent writes to disk. `Verdict:`, `Failures:` and
   * `Spike:` are grepped by the orchestrator, so a backtick here would change
   * the artifact's bytes, not just its appearance.
   */
  it("no backtick in a template's Verdict / Failures / Spike line", () => {
    const bad = fencedMatches(/^(Verdict|Failures|Spike):/)
      .filter(({ line }) => line.text.includes("`"))
      .map(({ line }) => `${line.file}:${line.no}: ${line.text.trim()}`);
    expect(bad).toEqual([]);
  });

  it("every template Verdict line still parses to a vocabulary set", () => {
    const seen: string[] = [];
    for (const { line, match } of fencedMatches(/^Verdict:\s*(.+)$/)) {
      const vals = verdictValues(match[1]);
      expect(vals.length, `${line.file}:${line.no} declares no verdict values`).toBeGreaterThan(1);
      expect(
        vals.filter((v) => !VOCABULARY.has(v)),
        `${line.file}:${line.no} uses values outside the vocabulary`,
      ).toEqual([]);
      seen.push(line.file);
    }
    expect(seen.length).toBeGreaterThanOrEqual(21);
  });
});

// ---------------------------------------------------------------------------
// Managed-version marker — never in a SOURCE prompt.
//
// `bkit install` / `upgrade` stamps `<!-- bkit:managed vX.Y.Z … -->` into the
// RENDERED agent under `.claude/agents/` etc. A source prompt that carries one
// ships a stale version string into every render and makes `bkit check` report
// drift that no edit can fix. The corpus actively misleads here: every rendered
// agent has the line, so copying a render back into a source reintroduces it.
// ---------------------------------------------------------------------------

describe("managed-version marker: sources carry none", () => {
  const sources = () => {
    const abs = path.join(REPO_ROOT, PROMPT_DIR);
    return fs
      .readdirSync(abs)
      .filter((n) => n.endsWith(".md"))
      .sort()
      .map((n) => ({
        file: `${PROMPT_DIR}/${n}`,
        text: fs.readFileSync(path.join(abs, n), "utf-8"),
      }));
  };

  it("enumerates prompt sources (not vacuous)", () => {
    expect(sources().length).toBeGreaterThan(10);
  });

  it("no .bkit/prompts/*.md source contains a bkit:managed marker", () => {
    const offenders = sources().filter(({ text }) => text.includes("bkit:managed"));
    expect(offenders.map((o) => o.file)).toEqual([]);
  });
});

describe("prompt notation: retired fix-loop strategy tokens", () => {
  it("prompt notation excludes retired STANDARD, PIVOT and FINAL tokens", () => {
    for (const token of ["STANDARD", "PIVOT", "FINAL"]) {
      expect(VOCABULARY.has(token), `${token} removed from VOCABULARY`).toBe(false);
    }
    const hits = promptLines()
      .filter((line) => /\b(STANDARD|PIVOT|FINAL)\b/.test(line.text))
      .map((line) => `${line.file}:${line.no}: ${line.text.trim()}`);
    expect(hits).toEqual([]);
  });
});
