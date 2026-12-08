// install/project-docs.test.ts — Unit tests for project-doc ownership migration and indexing.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getPkgRoot, getTemplatesRoot } from "../shared/package-roots";
import { stripManagedWrapper } from "./managed-block";
import * as projectDocsModule from "./project-docs";
import {
  LEGACY_STARTER_DIGESTS,
  LEGACY_STARTER_SOURCE_REVISION,
  PROJECT_DOC_TOPICS,
  adoptedProjectDocPath,
  legacyDigest,
  legacyStarterTopic,
  projectDocRow,
  syncProjectDocs,
  type AreaMapMigrationReport,
  type ProjectDocTopic,
} from "./project-docs";

const WRAPPED = [
  "<!-- bkit:start -->",
  "",
  "<!-- bkit:managed v6.1.1 — do not edit; run `bkit upgrade` to refresh -->",
  "",
  "# Noise",
  "",
  "Project text.",
  "",
  "<!-- bkit:end -->",
  "",
].join("\n");

describe("stripManagedWrapper", () => {
  it("removes the wrapper and keeps every other byte", () => {
    const r = stripManagedWrapper(WRAPPED);
    expect(r).toMatchObject({ status: "removed" });
    expect(r.content).toBe("# Noise\n\nProject text.\n");
  });

  it("keeps CRLF line endings", () => {
    const r = stripManagedWrapper(WRAPPED.replace(/\n/g, "\r\n"));
    expect(r.content).toBe("# Noise\r\n\r\nProject text.\r\n");
  });

  it("returns unmarked content as it is", () => {
    expect(stripManagedWrapper("# Noise\n")).toEqual({ status: "none", content: "# Noise\n" });
  });

  it("reports one lone marker, reversed markers and fenced markers as ambiguous", () => {
    expect(stripManagedWrapper("<!-- bkit:start -->\n# X\n")).toMatchObject({
      status: "ambiguous",
      problem: "missing-partner",
    });
    expect(stripManagedWrapper("<!-- bkit:end -->\n# X\n<!-- bkit:start -->\n")).toMatchObject({
      status: "ambiguous",
      problem: "inverted",
    });
    expect(stripManagedWrapper("```\n<!-- bkit:start -->\n```\n")).toMatchObject({
      status: "ambiguous",
      problem: "inside-fence",
    });
  });
});

describe("legacy starter digests", () => {
  it("has a digest for every topic", () => {
    for (const t of PROJECT_DOC_TOPICS) expect(LEGACY_STARTER_DIGESTS[t]).toMatch(/^[0-9a-f]{64}$/);
  });

  it("recognises the real legacy text of a topic at the recorded revision", () => {
    for (const t of ["noise", "architecture", "technology", "observability"] as const) {
      const text = fs.readFileSync(
        path.join(
          getPkgRoot(),
          "tests/fixtures/shipped-text",
          LEGACY_STARTER_SOURCE_REVISION,
          `docs/${t}.md`,
        ),
        "utf8",
      );
      expect(legacyDigest(text)).toBe(LEGACY_STARTER_DIGESTS[t]);
      expect(legacyStarterTopic(text)).toBe(t);
    }
  });
});

describe("syncProjectDocs", () => {
  let root: string;
  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), "project-docs-"));
    fs.mkdirSync(path.join(root, "docs"));
    fs.mkdirSync(path.join(root, ".agents"));
    fs.writeFileSync(
      path.join(root, ".agents/docs.md"),
      "<!-- bkit:start -->\nmanaged\n<!-- bkit:end -->\n\n## Project Documents\n\n| Document | Scope |\n| --- | --- |\n",
    );
  });
  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  it("registers documents in the adoption table's order, including within each wave", () => {
    const guide = fs.readFileSync(path.join(getPkgRoot(), ".bkit/core/.bkit/templates.md"), "utf8");
    const section = guide.split(ADOPTION_HEADING + "\n")[1]!.split("\n## ")[0]!;
    const expected = Array.from(
      section.matchAll(/^\| \d+ \| `(docs\/[\w-]+\.md)`/gm),
      (m) => m[1]!,
    ).filter((doc) => PROJECT_DOC_TOPICS.some((topic) => doc === `docs/${topic}.md`));
    expect(expected).toHaveLength(PROJECT_DOC_TOPICS.length);
    for (const doc of expected) fs.writeFileSync(path.join(root, doc), "# Adopted\n");

    syncProjectDocs(root, { dryRun: false });
    const index = fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8");
    expect(Array.from(index.matchAll(/^\| `([^`]+)`/gm), (m) => m[1])).toEqual(expected);
  });

  it("inserts later adoptions around existing topics, equivalents and project-specific rows", () => {
    const indexPath = path.join(root, ".agents/docs.md");
    const header = fs.readFileSync(indexPath, "utf8").replaceAll("\n", "\r\n");
    const rows = [
      "| `docs/components.md` | Our components |",
      "| `docs/local.md` | Project notes |",
      "| [System](guide/system.md) | Equivalent to docs/architecture.md |",
      "| `docs/testing.md` | Project test strategy |",
      "| `docs/capabilities.md` | Generated |",
    ];
    fs.writeFileSync(indexPath, header + rows.join("\r\n"));
    for (const topic of ["noise", "design", "security", "technology"]) {
      fs.writeFileSync(path.join(root, `docs/${topic}.md`), "# Adopted\n");
    }
    const expected =
      header +
      [
        rows[0],
        rows[1],
        projectDocRow("technology"),
        projectDocRow("design"),
        rows[2],
        projectDocRow("security"),
        rows[3],
        projectDocRow("noise"),
        rows[4],
      ].join("\r\n");
    syncProjectDocs(root, { dryRun: false });
    expect(fs.readFileSync(indexPath, "utf8")).toBe(expected);
    syncProjectDocs(root, { dryRun: false });
    expect(fs.readFileSync(indexPath, "utf8")).toBe(expected);
  });

  it("migrates the wrapper and registers a row, then repeats as a no-op", () => {
    fs.writeFileSync(path.join(root, "docs/noise.md"), WRAPPED);
    const first = syncProjectDocs(root, { dryRun: false });
    expect(first.migrated).toEqual(["docs/noise.md"]);
    expect(fs.readFileSync(path.join(root, "docs/noise.md"), "utf8")).toBe(
      "# Noise\n\nProject text.\n",
    );
    const index = fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8");
    expect(index).toContain("docs/noise.md");
    const second = syncProjectDocs(root, { dryRun: false });
    expect(second.migrated).toEqual([]);
    expect(fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8")).toBe(index);
  });

  it("writes nothing on a dry run", () => {
    fs.writeFileSync(path.join(root, "docs/noise.md"), WRAPPED);
    const before = fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8");
    const r = syncProjectDocs(root, { dryRun: true });
    expect(r.migrated).toEqual(["docs/noise.md"]);
    expect(fs.readFileSync(path.join(root, "docs/noise.md"), "utf8")).toBe(WRAPPED);
    expect(fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8")).toBe(before);
  });

  it("keeps an ambiguous wrapper and reports it", () => {
    const text = "<!-- bkit:start -->\n# Noise\n";
    fs.writeFileSync(path.join(root, "docs/noise.md"), text);
    const r = syncProjectDocs(root, { dryRun: false });
    expect(r.ambiguous).toEqual([{ path: "docs/noise.md", problem: "missing-partner" }]);
    expect(fs.readFileSync(path.join(root, "docs/noise.md"), "utf8")).toBe(text);
  });

  it("adds no row when an indexed equivalent covers the topic", () => {
    fs.writeFileSync(path.join(root, "docs/noise.md"), "# Noise\n");
    fs.mkdirSync(path.join(root, "docs/other"));
    fs.writeFileSync(path.join(root, "docs/other/noise.md"), "# Our noise\n");
    fs.appendFileSync(
      path.join(root, ".agents/docs.md"),
      "| `docs/other/noise.md` | Equivalent to docs/noise.md |\n",
    );
    const r = syncProjectDocs(root, { dryRun: false });
    expect(r.registered).toEqual([]);
    expect(r.equivalent).toHaveLength(1);
  });
  it("reports instead of throwing when docs is a regular file", () => {
    fs.rmSync(path.join(root, "docs"), { recursive: true });
    fs.writeFileSync(path.join(root, "docs"), "not a directory\n");
    const before = fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8");
    let report: ReturnType<typeof syncProjectDocs> | undefined;
    expect(() => {
      report = syncProjectDocs(root, { dryRun: false });
    }).not.toThrow();
    expect(report!.migrated).toEqual([]);
    expect(report!.registered).toEqual([]);
    expect(report!.unsafe.length).toBeGreaterThan(0);
    for (const u of report!.unsafe) expect(u.path).toMatch(/^docs\/.+\.md$/);
    for (const u of report!.unsafe) expect(u.reason.length).toBeGreaterThan(0);
    expect(fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8")).toBe(before);
  });

  it("registers a present default doc when its only equivalent row points at a missing file", () => {
    fs.writeFileSync(path.join(root, "docs/security.md"), "# Security\n\nReal content.\n");
    fs.appendFileSync(
      path.join(root, ".agents/docs.md"),
      "| `engineering/security.md` | Equivalent to docs/security.md |\n",
    );
    const r = syncProjectDocs(root, { dryRun: false });
    expect(r.registered).toEqual(["docs/security.md"]);
    expect(fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8")).toContain(
      "`docs/security.md`",
    );
  });

  it("does not add a second row for a default doc indexed through a markdown link", () => {
    fs.writeFileSync(path.join(root, "docs/security.md"), "# Security\n\nReal content.\n");
    fs.appendFileSync(
      path.join(root, ".agents/docs.md"),
      "| [docs/security.md](docs/security.md) | Security rules |\n",
    );
    const before = fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8");
    const r = syncProjectDocs(root, { dryRun: false });
    expect(r.registered).toEqual([]);
    const after = fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8");
    expect(after).toBe(before);
    expect(after).not.toContain("`docs/security.md`");
  });

  it("syncProjectDocs registers a present docs/{topic}.md beside a Not equivalent row", () => {
    fs.writeFileSync(path.join(root, "docs/security.md"), "# Security\n\nReal content.\n");
    fs.mkdirSync(path.join(root, "engineering"));
    fs.writeFileSync(path.join(root, "engineering/security-notes.md"), "# Notes\n\nOther.\n");
    fs.appendFileSync(
      path.join(root, ".agents/docs.md"),
      "| `engineering/security-notes.md` | Not equivalent to `docs/security.md` |\n",
    );
    const r = syncProjectDocs(root, { dryRun: false });
    expect(r.registered).toEqual(["docs/security.md"]);
    expect(r.equivalent).toEqual([]);
    expect(fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8")).toContain(
      "`docs/security.md`",
    );
  });

  it("adds no row and reports a problem when the index has a row it cannot read", () => {
    fs.writeFileSync(path.join(root, "docs/noise.md"), "# Noise\n");
    fs.appendFileSync(path.join(root, ".agents/docs.md"), "| **docs/noise.md** | Noise |\n");
    const before = fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8");
    const r = syncProjectDocs(root, { dryRun: false });
    expect(r.registered).toEqual([]);
    expect(r.indexProblem).toContain("cannot read");
    expect(fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8")).toBe(before);
  });
});

describe("adoptedProjectDocPath", () => {
  let root: string;
  const writeIndexRows = (rows: string): void =>
    fs.writeFileSync(
      path.join(root, ".agents/docs.md"),
      "<!-- bkit:start -->\nmanaged\n<!-- bkit:end -->\n\n## Project Documents\n\n| Document | Scope |\n| --- | --- |\n" +
        rows,
    );
  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), "adopted-doc-"));
    fs.mkdirSync(path.join(root, "docs"));
    fs.mkdirSync(path.join(root, "handbook"));
    fs.mkdirSync(path.join(root, ".agents"));
  });
  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  it("adoptedProjectDocPath returns the recommended path, an indexed equivalent or null", () => {
    // No index at all: only the recommended path counts.
    fs.writeFileSync(path.join(root, "docs/security.md"), "# Security\n");
    expect(adoptedProjectDocPath(root, "security")).toBe("docs/security.md");
    expect(adoptedProjectDocPath(root, "testing")).toBeNull();

    // An indexed equivalent at another path counts; a negated or longer-suffix row does not.
    fs.writeFileSync(path.join(root, "handbook/ops-testing.md"), "# Testing\n");
    fs.writeFileSync(path.join(root, "handbook/ops-design.md"), "# Design\n");
    fs.writeFileSync(path.join(root, "handbook/ops-noise.md"), "# Noise\n");
    writeIndexRows(
      "| `handbook/ops-testing.md` | Equivalent to `docs/testing.md` |\n" +
        "| `handbook/ops-design.md` | Not equivalent to `docs/design.md` |\n" +
        "| `handbook/ops-noise.md` | Equivalent to `docs/noise.mdx` |\n",
    );
    expect(adoptedProjectDocPath(root, "testing")).toBe("handbook/ops-testing.md");
    expect(adoptedProjectDocPath(root, "design")).toBeNull();
    expect(adoptedProjectDocPath(root, "noise")).toBeNull();

    // The recommended path wins over an indexed equivalent.
    fs.writeFileSync(path.join(root, "docs/testing.md"), "# Testing\n");
    expect(adoptedProjectDocPath(root, "testing")).toBe("docs/testing.md");

    // A symlink or directory at the recommended path is not an adopted copy.
    fs.symlinkSync(path.join(root, "handbook/ops-design.md"), path.join(root, "docs/design.md"));
    fs.mkdirSync(path.join(root, "docs/setup.md"));
    expect(adoptedProjectDocPath(root, "design")).toBeNull();
    expect(adoptedProjectDocPath(root, "setup")).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// Starter shape: every project-doc starter carries the same fill-in introduction,
// rules box and skeleton.
// ---------------------------------------------------------------------------

const ADOPTION_HEADING = "## Project docs — adoption order";

/** The adoption-order chart text in `.bkit/templates.md`. */
function adoptionChart(): string {
  const text = fs.readFileSync(path.join(getPkgRoot(), ".bkit/core/.bkit/templates.md"), "utf8");
  const section = text.slice(text.indexOf(ADOPTION_HEADING));
  return /```mermaid\n([\s\S]*?)```/.exec(section)?.[1] ?? "";
}

/**
 * Arrow sources into each doc's node, read from the adoption-order chart.
 * Reads edge labels (`-->|x|`), chained edges (`A --> B --> C`) and `&` groups; throws on
 * an arrow line it cannot parse, so no edge is dropped silently.
 */
function adoptionArrows(chart: string = adoptionChart()): {
  solid: Map<string, string[]>;
  dotted: Map<string, string[]>;
} {
  const labels = new Map<string, string>();
  for (const m of chart.matchAll(/(\w+)\["([^"]*)"\]/g)) labels.set(m[1] ?? "", m[2] ?? "");
  const docOf = (id: string): string => {
    const label = labels.get(id) ?? id;
    return label.endsWith(".md") ? `docs/${label}` : `docs/${label}.md`;
  };
  const solid = new Map<string, string[]>();
  const dotted = new Map<string, string[]>();
  const nodeIds = (group: string, line: string): string[] =>
    group.split("&").map((part) => {
      const m = /^\s*(\w+)(?:\["[^"]*"\])?\s*$/.exec(part);
      if (!m) throw new Error(`Unparsable adoption chart edge: ${line.trim()}`);
      return m[1] ?? "";
    });
  for (const line of chart.split("\n")) {
    if (!/[-=.]{2,}[>ox]|---|-\.-|-\.\s/.test(line)) continue;
    const pieces = line.split(/(-->|-\.+->|-\.\s[^.]*?\s\.+->)(?:\|[^|]*\|)?/);
    if (pieces.length < 3 || pieces.length % 2 === 0) {
      throw new Error(`Unparsable adoption chart edge: ${line.trim()}`);
    }
    for (let i = 1; i < pieces.length; i += 2) {
      const into = pieces[i] === "-->" ? solid : dotted;
      const from = nodeIds(pieces[i - 1] ?? "", line);
      const to = nodeIds(pieces[i + 1] ?? "", line);
      for (const t of to) {
        for (const f of from) into.set(docOf(t), [...(into.get(docOf(t)) ?? []), docOf(f)]);
      }
    }
  }
  return { solid, dotted };
}

/** A starter's lines with the blockquote marker removed. */
function starterLines(topic: string): string[] {
  const file = path.join(getPkgRoot(), ".bkit/templates/docs", `${topic}.md`);
  return fs
    .readFileSync(file, "utf8")
    .split("\n")
    .map((l) => l.replace(/^\s*>\s?/, ""));
}

function docPaths(line: string): string[] {
  const found: string[] = [];
  for (const m of line.matchAll(/(?<![/\w])docs\/[a-z-]+\.md(?!\w|\.\w)/g)) found.push(m[0]);
  return found.sort();
}

function labelLine(lines: string[], label: string): string {
  return lines.find((l) => l.trimStart().startsWith(`**${label}:**`)) ?? "";
}

/** The starter's index row (the last pipe-delimited cell is its Scope), or "". */
function givenRow(lines: string[], topic: string): string {
  const line = lines.find((l) => l.includes(`| \`docs/${topic}.md\` |`)) ?? "";
  const from = line.indexOf(`| \`docs/${topic}.md\` |`);
  return from === -1 ? "" : line.slice(from, line.lastIndexOf("|") + 1).trim();
}

function rowScope(row: string): string {
  const cells = row.replace(/^\||\|$/g, "").split(" | ");
  return (cells[cells.length - 1] ?? "").trim();
}

function purposeText(lines: string[]): string {
  const line = lines.find((l) => l.startsWith("**Purpose:**")) ?? "";
  return line.replace("**Purpose:**", "").trim();
}

/** Lines of each `## ` section below the title, keyed by heading. */
function sections(lines: string[]): Map<string, string[]> {
  const out = new Map<string, string[]>();
  let current = "";
  for (const l of lines.slice(titleIndex(lines) + 1)) {
    if (l.startsWith("## ")) {
      current = l.trim();
      out.set(current, []);
    } else if (current !== "") out.get(current)?.push(l);
  }
  return out;
}

function titleIndex(lines: string[]): number {
  return lines.findIndex((l) => l.startsWith("# "));
}

/** Tables in a section as arrays of their body-row lines (header and separator excluded). */
function tableBodies(section: string[]): string[][] {
  const tables: string[][] = [];
  let run: string[] = [];
  for (const l of [...section, ""]) {
    if (l.trimStart().startsWith("|")) run.push(l);
    else if (run.length > 0) {
      tables.push(run.slice(2));
      run = [];
    }
  }
  return tables;
}

function starterProblems(topic: string, headings: string[]): string[] {
  const lines = starterLines(topic);
  const title = titleIndex(lines);
  const intro = lines.slice(0, title);
  const rulesBox = lines.slice(
    title + 1,
    lines.findIndex((l, i) => i > title && l.startsWith("## ")),
  );
  const body = sections(lines);
  const problems: string[] = [];
  const need = (ok: boolean, what: string): number => (ok ? 0 : problems.push(what));

  need(
    intro.some((l) => l.startsWith("Starter document.")),
    "opener line 'Starter document.'",
  );
  for (const label of [
    "Fill these first",
    "Finish against",
    "Where the facts come from",
    "If it does not apply",
    "Completion checks",
  ])
    need(
      intro.some((l) => l.trimStart().startsWith(`**${label}:**`)),
      `intro label ${label}`,
    );
  need(
    intro.some((l) => /^\d+\.\s/.test(l)),
    "numbered fill steps",
  );
  need(!intro.some((l) => l.startsWith("#")), "no heading in the introduction");
  for (const label of ["Purpose", "Not here", "Update when"])
    need(
      rulesBox.some((l) => l.startsWith(`**${label}:**`)),
      `rules box ${label}`,
    );
  const purpose = purposeText(lines);
  need(purpose !== "", "Purpose line has text");
  need(!/Read before|Read when/.test(purpose), "Purpose line holds no Read before / Read when");
  const hasPractice = lines.some((l) => l.startsWith("**bkit practice:**"));
  const boxPractice = rulesBox.some((l) => l.startsWith("**bkit practice:**"));
  need(
    hasPractice === boxPractice,
    "bkit practice marker in the rules box iff the starter holds one",
  );
  need(body.has("## Open questions"), "## Open questions");
  for (const h of headings) need(body.has(h), `heading ${h}`);
  need(!body.has("## Project facts to record"), "no ## Project facts to record");
  const skeleton = [...body.values()].flat().join("\n");
  need(/\[[^\]]+\](?!\()/.test(skeleton), "bracketed fields in the skeleton");
  for (const [heading, sectionLines] of body) {
    if (sectionLines.some((l) => l.startsWith("**bkit practice:**"))) continue;
    for (const rows of tableBodies(sectionLines)) {
      if (topic === "noise") need(rows.length === 0, `${heading}: header-only table`);
      else
        need(
          rows.some((r) => r.includes("[e.g.,")),
          `${heading}: a [e.g., row in every table`,
        );
    }
  }
  return problems;
}

/** Problems with the Fill these first / Finish against lines against the adoption chart. */
function adoptionProblems(topic: string): string[] {
  const lines = starterLines(topic);
  const { solid, dotted } = adoptionArrows();
  const target = `docs/${topic}.md`;
  const problems: string[] = [];
  const pairs: [string, string[]][] = [
    ["Fill these first", [...(solid.get(target) ?? [])].sort()],
    ["Finish against", [...(dotted.get(target) ?? [])].sort()],
  ];
  for (const [label, want] of pairs) {
    const line = labelLine(lines, label);
    const got = docPaths(line);
    if (JSON.stringify(got) !== JSON.stringify(want))
      problems.push(`${label}: got ${got.join(", ")}, want ${want.join(", ")}`);
    if (want.length === 0 && !/none/i.test(line)) problems.push(`${label}: says none`);
  }
  return problems;
}

/** Every mismatch of a starter against the shared shape; empty when it conforms. */
function starterShape(topic: string, headings: string[]): Record<string, string[]> {
  const lines = starterLines(topic);
  const row = givenRow(lines, topic);
  const rowProblems: string[] = [];
  if (topic !== "areas" && row !== projectDocRow(topic as ProjectDocTopic))
    rowProblems.push(`register row is not projectDocRow(${topic}): ${row}`);
  if (rowScope(row) !== purposeText(lines))
    rowProblems.push("register row Scope differs from the Purpose line");
  return {
    shape: starterProblems(topic, headings),
    adoption: adoptionProblems(topic),
    row: rowProblems,
  };
}

const CONFORMS = { shape: [], adoption: [], row: [] };

/** How each `## ` section of a starter is marked: a project slot, bkit practice or neither. */
function sectionMarks(text: string): Map<string, "slot" | "practice" | "none"> {
  const marks = new Map<string, "slot" | "practice" | "none">();
  for (const [heading, lines] of sections(text.split("\n").map((l) => l.replace(/^\s*>\s?/, "")))) {
    if (lines.some((l) => l.startsWith("**bkit practice:**"))) marks.set(heading, "practice");
    else if (lines.some((l) => l.startsWith("**Project slot:**"))) marks.set(heading, "slot");
    else marks.set(heading, "none");
  }
  return marks;
}

/** Fenced-code lines that hold a box-drawing character (the same set Task 14 checks). */
function boxDrawingLines(text: string): string[] {
  const hits: string[] = [];
  let fenced = false;
  for (const l of text.split("\n")) {
    if (l.trimStart().startsWith("```")) fenced = !fenced;
    else if (fenced && /[▼▲┌┐]/.test(l)) hits.push(l);
  }
  return hits;
}

function starterText(topic: string): string {
  return fs.readFileSync(path.join(getPkgRoot(), ".bkit/templates/docs", `${topic}.md`), "utf8");
}

function unmarkedSections(topic: string): string[] {
  return [...sectionMarks(starterText(topic))]
    .filter(([heading, mark]) => mark === "none" && heading !== "## Open questions")
    .map(([heading]) => heading);
}

describe("starter docs", () => {
  it("starter shape: areas", () => {
    expect(
      starterShape("areas", ["## Repository purpose", "## Constraints", "## Open questions"]),
    ).toEqual(CONFORMS);
  });

  it("areas register row Scope equals its Purpose line", () => {
    const lines = starterLines("areas");
    const row = givenRow(lines, "areas");
    expect(row).not.toBe("");
    expect(rowScope(row)).toBe(purposeText(lines));
    expect(purposeText(lines)).not.toBe("");
  });

  it("areas Fill these first matches the adoption order", () => {
    expect(docPaths(labelLine(starterLines("areas"), "Fill these first"))).toEqual([
      "docs/idea.md",
    ]);
    expect(adoptionProblems("areas")).toEqual([]);
  });

  it("starter shape: technology", () => {
    expect(
      starterShape("technology", [
        "## Stack",
        "## Conventions",
        "## Not used",
        "## Open questions",
      ]),
    ).toEqual(CONFORMS);
  });

  it("starter shape: design", () => {
    expect(
      starterShape("design", [
        "## Tokens",
        "## Typography",
        "## Spacing and layout",
        "## Components",
        "## Accessibility",
        "## Open questions",
      ]),
    ).toEqual(CONFORMS);
  });

  it("starter shape: architecture", () => {
    expect(
      starterShape("architecture", [
        "## System context",
        "## Containers",
        "## Package boundaries",
        "## File placement",
        "## Environments",
        "## Open questions",
      ]),
    ).toEqual(CONFORMS);
  });

  it("starter shape: setup", () => {
    expect(
      starterShape("setup", [
        "## Prerequisites",
        "## First-time setup",
        "## Environment variables",
        "## Local services",
        "## Everyday commands",
        "## Troubleshooting",
        "## Open questions",
      ]),
    ).toEqual(CONFORMS);
  });

  it("setup index row marks Build and Debug as read when relevant", () => {
    const row = projectDocRow("setup");
    expect(row).toContain("| — | — | ○ | ○ | — |");
    expect(row).not.toContain("Humans only");
  });

  it("starter shape: security", () => {
    expect(
      starterShape("security", [
        "## Trust boundaries",
        "## Authentication",
        "## Authorization",
        "## Input validation",
        "## Rate limiting",
        "## Secrets",
        "## PII",
        "## Open questions",
      ]),
    ).toEqual(CONFORMS);
  });

  it("starter shape: observability", () => {
    expect(
      starterShape("observability", [
        "## Signal pipeline",
        "## Log format",
        "## Signals",
        "## Correlation",
        "## Error tracking",
        "## Alerts",
        "## Where to look",
        "## Open questions",
      ]),
    ).toEqual(CONFORMS);
  });

  it("starter shape: testing", () => {
    expect(
      starterShape("testing", [
        "## Stack",
        "## Tiers this project has",
        "## Where tests live",
        "## Test data",
        "## CI lanes",
        "## Test reports",
        "## Running locally",
        "## Open questions",
      ]),
    ).toEqual(CONFORMS);
  });

  it("testing marks every section slot or practice and has no box-drawing diagram", () => {
    expect(unmarkedSections("testing")).toEqual([]);
    expect(boxDrawingLines(starterText("testing"))).toEqual([]);
    expect([...sectionMarks(starterText("testing")).values()]).toContain("practice");
    expect(sectionMarks(starterText("testing")).get("## Test first")).toBe("practice");
  });

  it("starter shape: data-schema", () => {
    expect(
      starterShape("data-schema", ["## Overview", "## Functions", "## Open questions"]),
    ).toEqual(CONFORMS);
  });

  it("starter shape: deployments", () => {
    expect(
      starterShape("deployments", [
        "## Environments",
        "## Release path",
        "## Secrets and env config",
        "## Branch protection",
        "## Open questions",
      ]),
    ).toEqual(CONFORMS);
  });

  it("deployments marks every section slot or practice", () => {
    expect(unmarkedSections("deployments")).toEqual([]);
    expect(sectionMarks(starterText("deployments")).get("## Production rollback runbook")).toBe(
      "slot",
    );
    expect(sectionMarks(starterText("deployments")).get("## Dev rollback runbook")).toBe("slot");
  });

  it("starter shape: noise", () => {
    expect(starterShape("noise", ["## Open questions"])).toEqual(CONFORMS);
    expect(starterText("noise")).toContain(
      "| Date | Signal | Where | Change | Trigger | Why it is safe | Recheck when |",
    );
  });

  it("capabilities names rollup and refresh and when to run each", () => {
    const intro = starterLines("capabilities").slice(0, titleIndex(starterLines("capabilities")));
    const rollup = intro.filter((l) => l.includes("pnpm bkit:graph:rollup")).join(" ");
    const refresh = intro.filter((l) => l.includes("pnpm bkit:graph:refresh")).join(" ");
    expect(rollup).toMatch(/working tree/);
    expect(refresh).toMatch(/staged/);
    expect(refresh).toMatch(/throwaway checkout/);
    expect(intro.join("\n")).toMatch(/\bwhen\b/i);
  });

  it("capabilities starter has the Generated document opener, Fill these first, register row and completion checks", () => {
    const lines = starterLines("capabilities");
    const intro = lines.slice(0, titleIndex(lines));
    expect(intro.some((l) => l.startsWith("Generated document."))).toBe(true);
    expect(intro.some((l) => l.startsWith("Example output."))).toBe(false);
    expect(adoptionArrows().solid.get("docs/capabilities.md")).toEqual(["docs/deployments.md"]);
    expect(docPaths(labelLine(intro, "Fill these first"))).toEqual(["docs/deployments.md"]);
    const row = givenRow(lines, "capabilities");
    expect(row).not.toBe("");
    expect(rowScope(row)).toBe(purposeText(lines));
    expect(purposeText(lines)).not.toBe("");
    expect(labelLine(intro, "Completion checks")).toContain("docs/areas.md");
    expect(labelLine(intro, "Completion checks")).not.toContain("docs/components.md");
    expect(intro.join("\n")).toContain("bkit-graph-drift-rules.json");
  });

  it("capabilities starter has the four rules-box labels, one graphify marker pair and Open questions last", () => {
    const lines = starterLines("capabilities");
    const body = lines.slice(titleIndex(lines));
    for (const label of ["Purpose", "Rules", "Not here", "Update when"]) {
      expect(body.filter((l) => l.startsWith(`**${label}:**`))).toHaveLength(1);
    }
    // The generator matches a marker as a whole line, and the starter holds one of each.
    const start = lines.indexOf("<!-- graphify:start -->");
    const end = lines.indexOf("<!-- graphify:end -->");
    expect(lines.filter((l) => l.trim() === "<!-- graphify:start -->")).toHaveLength(1);
    expect(lines.filter((l) => l.trim() === "<!-- graphify:end -->")).toHaveLength(1);
    expect(start).toBeGreaterThan(titleIndex(lines));
    expect(end).toBeGreaterThan(start);
    // Text the project maintains sits outside the generated region.
    expect(lines.indexOf("<!-- overrides:start -->")).toBeGreaterThan(end);
    expect(body.filter((l) => l.startsWith("## ")).at(-1)).toBe("## Open questions");
  });
});

describe("adoption chart helpers", () => {
  it("adoptionArrows reads labelled, chained and grouped edges", () => {
    const chart = [
      "flowchart TD",
      '  DATA["data-schema"] -->|schema| DEP["deployments"]',
      '  A["architecture"] --> B["security"] --> C["testing"]',
      '  X["technology"] & Y["design"] --> Z["setup"]',
    ].join("\n");
    // Pass the chart text as an argument; the helper must read every edge form.
    const { solid } = (adoptionArrows as (chart: string) => ReturnType<typeof adoptionArrows>)(
      chart,
    );
    expect(solid.get("docs/deployments.md")).toEqual(["docs/data-schema.md"]);
    expect(solid.get("docs/security.md")).toEqual(["docs/architecture.md"]);
    expect(solid.get("docs/testing.md")).toEqual(["docs/security.md"]);
    expect([...solid.get("docs/setup.md")!].sort()).toEqual([
      "docs/design.md",
      "docs/technology.md",
    ]);
  });

  it("adoptionArrows reads dotted-label and longer dotted edges", () => {
    const chart = [
      "flowchart TD",
      '  P["product"] -. why .-> Q["roadmap"]',
      '  R["rules"] -..-> S["skills"]',
    ].join("\n");
    const { dotted } = adoptionArrows(chart);
    expect(dotted.get("docs/roadmap.md")).toEqual(["docs/product.md"]);
    expect(dotted.get("docs/skills.md")).toEqual(["docs/rules.md"]);
  });

  it("docPaths ignores template paths and longer suffixes", () => {
    expect(docPaths("see .bkit/templates/docs/technology.md and docs/noise.mdx")).toEqual([]);
    expect(docPaths("read docs/technology.md, then (docs/noise.md).")).toEqual([
      "docs/noise.md",
      "docs/technology.md",
    ]);
  });
});

interface AreaMapMigrationOptions {
  dryRun: boolean;
  onAfterRead?: () => void;
  failAtStep?: "after-dest" | "after-link" | "before-delete";
}

type SyncAreaMapFn = (root: string, opts: AreaMapMigrationOptions) => AreaMapMigrationReport;

const projectDocsExports: Record<string, unknown> = projectDocsModule;

function isSyncAreaMap(value: unknown): value is SyncAreaMapFn {
  return typeof value === "function";
}

function runAreaMigration(root: string, opts: AreaMapMigrationOptions): AreaMapMigrationReport {
  const candidate = projectDocsExports.syncAreaMap;
  if (!isSyncAreaMap(candidate)) {
    throw new Error("syncAreaMap is not exported from ./project-docs yet");
  }
  return candidate(root, opts);
}

const AREA_INDEX_HEADER =
  "<!-- bkit:start -->\nmanaged\n<!-- bkit:end -->\n\n## Project Documents\n\n" +
  "| Doc | Design | Plan | Build | Debug | Ship | Scope |\n" +
  "| --- | --- | --- | --- | --- | --- | --- |\n";

function makeTempAreaRepo(prefix: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  fs.mkdirSync(path.join(dir, "docs"), { recursive: true });
  fs.mkdirSync(path.join(dir, ".agents"), { recursive: true });
  fs.writeFileSync(path.join(dir, ".agents/docs.md"), AREA_INDEX_HEADER, "utf8");
  return dir;
}

function writeRepoFile(dir: string, rel: string, content: string): void {
  const abs = path.join(dir, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, "utf8");
}

function markdownAnchors(markdown: string): Set<string> {
  const slugs = new Set<string>();
  for (const line of markdown.split("\n")) {
    const heading = /^#{1,6}\s+(.+?)\s*$/.exec(line);
    if (heading) {
      const slug = heading[1]!
        .toLowerCase()
        .replace(/<[^>]+>/g, "")
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
      if (slug) slugs.add(slug);
    }
    for (const attr of line.matchAll(/\b(?:id|name)=["']([^"']+)["']/g)) {
      if (attr[1]) slugs.add(attr[1]);
    }
  }
  return slugs;
}

function runGitIn(cwd: string, args: string[]): void {
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_")),
  );
  const res = spawnSync("git", args, { cwd, env, encoding: "utf8" });
  expect(res.status, `git ${args.join(" ")}: ${res.stderr}`).toBe(0);
}

function readIfPresent(abs: string): string {
  return fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : "";
}

function countSubstring(text: string, needle: string): number {
  return needle === "" ? 0 : text.split(needle).length - 1;
}

function snapshotTree(dir: string): Record<string, string> {
  const out: Record<string, string> = {};
  const walk = (sub: string): void => {
    for (const ent of fs.readdirSync(path.join(dir, sub), { withFileTypes: true })) {
      const rel = sub === "" ? ent.name : `${sub}/${ent.name}`;
      if (ent.isDirectory()) walk(rel);
      else if (ent.isSymbolicLink()) out[rel] = `symlink:${fs.readlinkSync(path.join(dir, rel))}`;
      else if (ent.isFile()) out[rel] = fs.readFileSync(path.join(dir, rel), "utf8");
    }
  };
  walk("");
  return out;
}

describe("#1079 — syncAreaMap migration, reconciliation and recovery", () => {
  let root: string;
  beforeEach(() => {
    root = makeTempAreaRepo("area-map-unit-");
  });
  afterEach(() => {
    fs.rmSync(root, { recursive: true, force: true });
  });

  it("migrates an old-only map preserving authored text and meaningful anchors", () => {
    const oldMap = [
      "# Components",
      "",
      "A purpose-based view of what the repository does, its responsibilities and how they work together.",
      "",
      "## Repository purpose",
      "",
      "Coordinates sign-in, billing and audit reporting across services.",
      "",
      "## Identity and sessions",
      "",
      "The auth service signs JWTs and rotates refresh cookies.",
      "",
      "### Token rotation",
      "",
      "Refresh tokens rotate on every exchange.",
      "",
      "## Billing ledger",
      "",
      "Stripe webhooks settle daily into the ledger.",
      "",
    ].join("\n");
    writeRepoFile(root, "docs/components.md", oldMap);
    writeRepoFile(
      root,
      "docs/architecture.md",
      "See [identity](components.md#identity-and-sessions) and [rotation](components.md#token-rotation).\n",
    );
    writeRepoFile(
      root,
      ".agents/docs.md",
      AREA_INDEX_HEADER +
        "| `docs/components.md` | ○ | ● | ○ | ○ | ○ | Purpose-based responsibilities. |\n",
    );

    const report = runAreaMigration(root, { dryRun: false });
    expect(report.outcome).toBe("migrated");
    expect(report.written).toContain("docs/areas.md");
    expect(report.deleted).toEqual(["docs/components.md"]);
    expect(report.conflicts).toEqual([]);
    expect(report.errors).toEqual([]);
    expect(fs.existsSync(path.join(root, "docs/areas.md"))).toBe(true);
    expect(fs.existsSync(path.join(root, "docs/components.md"))).toBe(false);

    const areasText = fs.readFileSync(path.join(root, "docs/areas.md"), "utf8");
    expect(areasText).toContain("The auth service signs JWTs and rotates refresh cookies.");
    expect(areasText).toContain("Stripe webhooks settle daily into the ledger.");
    const anchors = markdownAnchors(areasText);
    expect(anchors.has("repository-purpose")).toBe(true);
    expect(anchors.has("identity-and-sessions")).toBe(true);
    expect(anchors.has("token-rotation")).toBe(true);
    expect(anchors.has("billing-ledger")).toBe(true);
  });

  function runNewOnlyAndFreshScenarios() {
    const customAreas =
      "# Areas\n\n## Repository purpose\n\nConsumer-owned canonical area map.\n\n## Payments\n\nOwns settlement.\n";
    const newOnlyDir = makeTempAreaRepo("area-new-only-");
    const freshDir = makeTempAreaRepo("area-fresh-");
    try {
      writeRepoFile(newOnlyDir, "docs/areas.md", customAreas);
      const newReport = runAreaMigration(newOnlyDir, { dryRun: false });
      const newContent = fs.readFileSync(path.join(newOnlyDir, "docs/areas.md"), "utf8");
      const newIndex = fs.readFileSync(path.join(newOnlyDir, ".agents/docs.md"), "utf8");

      const freshReport = runAreaMigration(freshDir, { dryRun: false });
      const freshExists = fs.existsSync(path.join(freshDir, "docs/areas.md"));
      const freshContent = freshExists
        ? fs.readFileSync(path.join(freshDir, "docs/areas.md"), "utf8")
        : "";
      const freshIndex = fs.readFileSync(path.join(freshDir, ".agents/docs.md"), "utf8");
      return {
        customAreas,
        newReport,
        newContent,
        newIndex,
        freshReport,
        freshExists,
        freshContent,
        freshIndex,
      };
    } finally {
      fs.rmSync(newOnlyDir, { recursive: true, force: true });
      fs.rmSync(freshDir, { recursive: true, force: true });
    }
  }

  it("preserves a new-only map and creates the canonical starter when neither exists", () => {
    const res = runNewOnlyAndFreshScenarios();
    expect(res.newReport.outcome).toBe("preserved");
    expect(res.newReport.deleted).toEqual([]);
    expect(res.newContent).toBe(res.customAreas);
    expect(countSubstring(res.newIndex, "| `docs/areas.md` |")).toBe(1);

    expect(res.freshReport.outcome).toBe("starter-created");
    expect(res.freshReport.written).toContain("docs/areas.md");
    expect(res.freshExists).toBe(true);
    expect(res.freshContent).toContain("# Areas");
    expect(res.freshContent).toContain("## Repository purpose");
    expect(countSubstring(res.freshIndex, "| `docs/areas.md` |")).toBe(1);
  });

  function runBothMapReconciliationScenarios() {
    const identicalDir = makeTempAreaRepo("area-identical-");
    const compatibleDir = makeTempAreaRepo("area-compatible-");
    try {
      writeRepoFile(
        identicalDir,
        "docs/components.md",
        "# Components\n\nA purpose-based view of what the repository does\n\n## Repository purpose\n\nShared purpose.\n\n## Identity\n\nOwns sign-in.\n",
      );
      writeRepoFile(
        identicalDir,
        "docs/areas.md",
        "# Areas\n\n## Repository purpose\n\nShared purpose.\n\n## Identity\n\nOwns sign-in.\n",
      );
      const identicalReport = runAreaMigration(identicalDir, { dryRun: false });
      const identicalOldExists = fs.existsSync(path.join(identicalDir, "docs/components.md"));
      const identicalAreas = fs.readFileSync(path.join(identicalDir, "docs/areas.md"), "utf8");

      writeRepoFile(
        compatibleDir,
        "docs/areas.md",
        "# Areas\n\n## Repository purpose\n\nShared purpose.\n\n## Identity\n\nOwns sign-in and tokens.\n",
      );
      writeRepoFile(
        compatibleDir,
        "docs/components.md",
        "# Components\n\nA purpose-based view of what the repository does\n\n## Repository purpose\n\nShared purpose.\n\n## Billing\n\nOwns invoices and payouts.\n",
      );
      const compatibleReport = runAreaMigration(compatibleDir, { dryRun: false });
      const compatibleOldExists = fs.existsSync(path.join(compatibleDir, "docs/components.md"));
      const compatibleAreas = fs.readFileSync(path.join(compatibleDir, "docs/areas.md"), "utf8");

      return {
        identicalReport,
        identicalOldExists,
        identicalAreas,
        compatibleReport,
        compatibleOldExists,
        compatibleAreas,
      };
    } finally {
      fs.rmSync(identicalDir, { recursive: true, force: true });
      fs.rmSync(compatibleDir, { recursive: true, force: true });
    }
  }

  it("deduplicates identical maps and reconciles compatible unique sections", () => {
    const res = runBothMapReconciliationScenarios();
    expect(res.identicalReport.outcome).toBe("migrated");
    expect(res.identicalOldExists).toBe(false);
    expect(countSubstring(res.identicalAreas, "Owns sign-in.")).toBe(1);

    expect(res.compatibleReport.outcome).toBe("migrated");
    expect(res.compatibleReport.conflicts).toEqual([]);
    expect(res.compatibleOldExists).toBe(false);
    expect(res.compatibleAreas).toContain("Owns sign-in and tokens.");
    expect(res.compatibleAreas).toContain("Owns invoices and payouts.");
    expect(countSubstring(res.compatibleAreas, "Shared purpose.")).toBe(1);
  });

  it("keeps conflicting boundaries and anchor collisions for owner resolution", () => {
    const oldConflicting =
      "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Billing\n\nBilling owns tax calculation and Stripe webhooks.\n\n### Checkout flow\n\nLegacy checkout boundary.\n";
    const newConflicting =
      "# Areas\n\n## Billing\n\nBilling owns ledger exports only; tax lives in Finance.\n\n### Checkout flow\n\nCanonical checkout boundary.\n";
    writeRepoFile(root, "docs/components.md", oldConflicting);
    writeRepoFile(root, "docs/areas.md", newConflicting);

    const report = runAreaMigration(root, { dryRun: false });
    expect(report.outcome).toBe("conflict");
    expect(report.conflicts.length).toBeGreaterThan(0);
    expect(report.deleted).toEqual([]);
    expect(fs.existsSync(path.join(root, "docs/components.md"))).toBe(true);
    expect(fs.existsSync(path.join(root, "docs/areas.md"))).toBe(true);

    const oldAfter = fs.readFileSync(path.join(root, "docs/components.md"), "utf8");
    const newAfter = fs.readFileSync(path.join(root, "docs/areas.md"), "utf8");
    expect(oldAfter).toContain("Billing owns tax calculation and Stripe webhooks.");
    expect(oldAfter).toContain("Legacy checkout boundary.");
    expect(newAfter).toContain("Billing owns ledger exports only; tax lives in Finance.");
    expect(newAfter).toContain("Canonical checkout boundary.");
  });

  it("updates in-tree map links and registers one canonical index row", () => {
    writeRepoFile(root, ".git/config", '[remote "origin"]\n\turl = git@github.com:acme/app.git\n');
    const foreignLink = "https://github.com/other/repo/blob/main/docs/components.md#x";
    writeRepoFile(root, "docs/foreign.md", `See [theirs](${foreignLink}).\n`);
    writeRepoFile(
      root,
      "docs/components.md",
      "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Repository purpose\n\nService map.\n\n## Identity and sessions\n\nHandles auth.\n",
    );
    writeRepoFile(
      root,
      "docs/architecture.md",
      "See [identity](components.md#identity-and-sessions) and [overview](./components.md).\n",
    );
    writeRepoFile(
      root,
      "README.md",
      "Read [Areas](docs/components.md#identity-and-sessions) and [Repo map](https://github.com/acme/app/blob/main/docs/components.md#identity-and-sessions).\n",
    );
    const shaLink =
      "https://github.com/acme/app/blob/45f4254bd1234567890abcdef1234567890abcde/docs/components.md#identity-and-sessions";
    const tagLink = "https://github.com/acme/app/blob/v6.1.0/docs/components.md";
    writeRepoFile(
      root,
      "docs/plans/202610/history.md",
      `Current: [map](../../components.md#identity-and-sessions)\nCommit: [sha](${shaLink})\nTag: [tag](${tagLink})\n`,
    );
    writeRepoFile(
      root,
      ".agents/docs.md",
      AREA_INDEX_HEADER +
        "| `docs/components.md` | ○ | ● | ○ | ○ | ○ | Custom responsibility map scope. |\n",
    );

    const report = runAreaMigration(root, { dryRun: false });
    expect(report.outcome).toBe("migrated");
    expect(report.linksUpdated).toEqual(
      expect.arrayContaining(["docs/architecture.md", "README.md", "docs/plans/202610/history.md"]),
    );

    const archAfter = fs.readFileSync(path.join(root, "docs/architecture.md"), "utf8");
    expect(archAfter).toContain("areas.md#identity-and-sessions");
    expect(archAfter).not.toContain("components.md");

    expect(fs.readFileSync(path.join(root, "docs/foreign.md"), "utf8")).toContain(foreignLink);
    expect(report.linksUpdated).not.toContain("docs/foreign.md");

    const readmeAfter = fs.readFileSync(path.join(root, "README.md"), "utf8");
    expect(readmeAfter).toContain("(docs/areas.md#identity-and-sessions)");
    expect(readmeAfter).toContain("blob/main/docs/areas.md#identity-and-sessions");
    expect(readmeAfter).not.toContain("components.md");

    const historyAfter = fs.readFileSync(path.join(root, "docs/plans/202610/history.md"), "utf8");
    expect(historyAfter).toContain("(../../areas.md#identity-and-sessions)");
    expect(historyAfter).toContain(shaLink);
    expect(historyAfter).toContain(tagLink);

    const areasAfter = fs.readFileSync(path.join(root, "docs/areas.md"), "utf8");
    expect(markdownAnchors(areasAfter).has("identity-and-sessions")).toBe(true);

    const indexAfter = fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8");
    expect(indexAfter).not.toContain("docs/components.md");
    expect(countSubstring(indexAfter, "| `docs/areas.md` |")).toBe(1);
  });

  it("area migration dry run and completed rerun write nothing", () => {
    writeRepoFile(
      root,
      "docs/components.md",
      "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Repository purpose\n\nAuthored map.\n",
    );
    writeRepoFile(root, "docs/architecture.md", "Responsibilities live in [map](components.md).\n");
    writeRepoFile(
      root,
      ".agents/docs.md",
      AREA_INDEX_HEADER + "| `docs/components.md` | ○ | ● | ○ | ○ | ○ | Map. |\n",
    );

    const beforeDry = snapshotTree(root);
    const dry = runAreaMigration(root, { dryRun: true });
    expect(dry.outcome).toBe("migrated");
    expect(snapshotTree(root)).toEqual(beforeDry);

    const live = runAreaMigration(root, { dryRun: false });
    expect(live.outcome).toBe("migrated");
    const afterLive = snapshotTree(root);

    const rerun = runAreaMigration(root, { dryRun: false });
    expect(rerun.outcome).toBe("preserved");
    expect(rerun.written).toEqual([]);
    expect(rerun.deleted).toEqual([]);
    expect(rerun.linksUpdated).toEqual([]);
    expect(snapshotTree(root)).toEqual(afterLive);
  });

  function runUnsafeAndConcurrentScenarios() {
    const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), "area-outside-secret-"));
    const symDir = makeTempAreaRepo("area-symlink-");
    const dirInputRoot = makeTempAreaRepo("area-dir-input-");
    const raceDir = makeTempAreaRepo("area-race-");
    const skipDir = makeTempAreaRepo("area-skip-");
    try {
      const secretFile = path.join(outsideDir, "secret.md");
      fs.writeFileSync(secretFile, "TOP-SECRET-OUTSIDE-MAP\n", "utf8");
      fs.symlinkSync(secretFile, path.join(symDir, "docs/components.md"));
      const symReport = runAreaMigration(symDir, { dryRun: false });
      const secretAfter = fs.readFileSync(secretFile, "utf8");
      const symAreasExists = fs.existsSync(path.join(symDir, "docs/areas.md"));

      fs.mkdirSync(path.join(dirInputRoot, "docs/components.md"));
      const nonRegularReport = runAreaMigration(dirInputRoot, { dryRun: false });

      writeRepoFile(
        raceDir,
        "docs/components.md",
        "# Components\n\nA purpose-based view of what the repository does\n\n## Repository purpose\n\nInitial content.\n",
      );
      const raceReport = runAreaMigration(raceDir, {
        dryRun: false,
        onAfterRead: () => {
          fs.appendFileSync(
            path.join(raceDir, "docs/components.md"),
            "\n## Concurrent section\n\nEdited mid-flight.\n",
            "utf8",
          );
        },
      });
      const raceOldText = fs.readFileSync(path.join(raceDir, "docs/components.md"), "utf8");

      writeRepoFile(
        skipDir,
        "docs/components.md",
        "# Components\n\nA purpose-based view of what the repository does\n\n## Repository purpose\n\nX.\n",
      );
      fs.writeFileSync(path.join(outsideDir, "linker.md"), "[map](docs/components.md)\n", "utf8");
      fs.symlinkSync(path.join(outsideDir, "linker.md"), path.join(skipDir, "docs/linked.md"));
      const skipReport = runAreaMigration(skipDir, { dryRun: false });
      return {
        skipReport,
        symReport,
        secretAfter,
        symAreasExists,
        nonRegularReport,
        raceReport,
        raceOldText,
      };
    } finally {
      fs.rmSync(outsideDir, { recursive: true, force: true });
      fs.rmSync(symDir, { recursive: true, force: true });
      fs.rmSync(dirInputRoot, { recursive: true, force: true });
      fs.rmSync(raceDir, { recursive: true, force: true });
      fs.rmSync(skipDir, { recursive: true, force: true });
    }
  }

  it("rejects symlink escape unreadable and concurrently changed migration inputs", () => {
    const res = runUnsafeAndConcurrentScenarios();
    expect(res.symReport.outcome).toBe("unsafe");
    expect(res.symReport.errors.length).toBeGreaterThan(0);
    expect(res.secretAfter).toBe("TOP-SECRET-OUTSIDE-MAP\n");
    expect(res.symAreasExists).toBe(false);

    expect(res.nonRegularReport.outcome).toBe("unsafe");
    expect(res.nonRegularReport.errors.length).toBeGreaterThan(0);
    expect(res.nonRegularReport.deleted).toEqual([]);

    expect(["unsafe", "incomplete", "conflict"]).toContain(res.raceReport.outcome);
    expect(res.raceReport.errors.length + res.raceReport.conflicts.length).toBeGreaterThan(0);
    expect(res.raceReport.deleted).toEqual([]);
    expect(res.raceOldText).toContain("Edited mid-flight.");

    expect(res.skipReport.outcome).toBe("migrated");
    expect(res.skipReport.skipped).toEqual(["docs/linked.md"]);
  });

  function runPartialFailureRecovery(step: "after-dest" | "after-link" | "before-delete") {
    const dir = makeTempAreaRepo(`area-partial-${step}-`);
    try {
      writeRepoFile(
        dir,
        "docs/components.md",
        "# Components\n\nA purpose-based view of what the repository does, its responsibilities and how they work together.\n\n## Repository purpose\n\nRecoverable authored responsibility.\n",
      );
      writeRepoFile(dir, "docs/architecture.md", "See [map](components.md).\n");
      writeRepoFile(
        dir,
        ".agents/docs.md",
        AREA_INDEX_HEADER + "| `docs/components.md` | ○ | ● | ○ | ○ | ○ | Map. |\n",
      );

      const interrupted = runAreaMigration(dir, { dryRun: false, failAtStep: step });
      const oldStillReadable =
        fs.existsSync(path.join(dir, "docs/components.md")) &&
        fs
          .readFileSync(path.join(dir, "docs/components.md"), "utf8")
          .includes("Recoverable authored responsibility.");

      const recovered = runAreaMigration(dir, { dryRun: false });
      const oldGoneAfterRecovery = !fs.existsSync(path.join(dir, "docs/components.md"));
      const areasAfter = fs.existsSync(path.join(dir, "docs/areas.md"))
        ? fs.readFileSync(path.join(dir, "docs/areas.md"), "utf8")
        : "";
      const archAfter = fs.readFileSync(path.join(dir, "docs/architecture.md"), "utf8");
      const indexAfter = fs.readFileSync(path.join(dir, ".agents/docs.md"), "utf8");
      return {
        interrupted,
        oldStillReadable,
        recovered,
        oldGoneAfterRecovery,
        areasAfter,
        archAfter,
        indexAfter,
      };
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }

  it("retains recoverable originals after a partial write failure", () => {
    const afterDest = runPartialFailureRecovery("after-dest");
    expect(afterDest.interrupted.outcome).toBe("incomplete");
    expect(afterDest.interrupted.errors.length).toBeGreaterThan(0);
    expect(afterDest.oldStillReadable).toBe(true);
    expect(afterDest.recovered.outcome).toBe("migrated");
    expect(afterDest.oldGoneAfterRecovery).toBe(true);
    expect(afterDest.areasAfter).toContain("Recoverable authored responsibility.");
    expect(afterDest.archAfter).toContain("areas.md");
    expect(afterDest.archAfter).not.toContain("components.md");
    expect(countSubstring(afterDest.indexAfter, "| `docs/areas.md` |")).toBe(1);

    const afterLink = runPartialFailureRecovery("after-link");
    expect(afterLink.interrupted.outcome).toBe("incomplete");
    expect(afterLink.oldStillReadable).toBe(true);
    expect(afterLink.recovered.outcome).toBe("migrated");
    expect(afterLink.oldGoneAfterRecovery).toBe(true);
    expect(afterLink.areasAfter).toContain("Recoverable authored responsibility.");

    const beforeDelete = runPartialFailureRecovery("before-delete");
    expect(beforeDelete.interrupted.outcome).toBe("incomplete");
    expect(beforeDelete.oldStillReadable).toBe(true);
    expect(beforeDelete.recovered.outcome).toBe("migrated");
    expect(beforeDelete.oldGoneAfterRecovery).toBe(true);
    expect(beforeDelete.areasAfter).toContain("Recoverable authored responsibility.");
  });

  const LEGACY_PURPOSE_LINE =
    "A purpose-based view of what the repository does, grouped by responsibility.";

  it("keeps old-map intro prose that the canonical map lacks", () => {
    writeRepoFile(
      root,
      "docs/components.md",
      `# Components\n\n${LEGACY_PURPOSE_LINE}\n\n## Billing\n\nOwns invoices.\n`,
    );
    writeRepoFile(root, "docs/areas.md", "# Areas\n\n## Identity\n\nOwns sign-in.\n");

    const report = runAreaMigration(root, { dryRun: false });
    expect(report.errors).toEqual([]);

    const areasText = fs.readFileSync(path.join(root, "docs/areas.md"), "utf8");
    expect(report.outcome).toBe("migrated");
    expect(areasText).toContain(LEGACY_PURPOSE_LINE);
    expect(areasText).toContain("Owns invoices.");
    expect(areasText).toContain("Owns sign-in.");
  });

  it("does not delete the old map while its intro prose is missing from the canonical map", () => {
    writeRepoFile(
      root,
      "docs/components.md",
      `# Components\n\n${LEGACY_PURPOSE_LINE}\n\n## Billing\n\nOwns invoices.\n`,
    );
    writeRepoFile(root, "docs/areas.md", "# Areas\n\n## Identity\n\nOwns sign-in.\n");

    runAreaMigration(root, { dryRun: false });
    const survivingText =
      readIfPresent(path.join(root, "docs/areas.md")) +
      readIfPresent(path.join(root, "docs/components.md"));
    expect(survivingText).toContain(LEGACY_PURPOSE_LINE);
  });

  it("rerun after interrupted migration with #components anchor and intro prose converges", () => {
    writeRepoFile(
      root,
      "docs/components.md",
      `# Components\n\n${LEGACY_PURPOSE_LINE}\n\n## Billing\n\nOwns invoices.\n`,
    );
    writeRepoFile(root, "docs/architecture.md", "See [map](components.md#components).\n");
    writeRepoFile(
      root,
      ".agents/docs.md",
      AREA_INDEX_HEADER + "| `docs/components.md` | ○ | ● | ○ | ○ | ○ | Map. |\n",
    );

    const interrupted = runAreaMigration(root, { dryRun: false, failAtStep: "after-dest" });
    expect(interrupted.outcome).toBe("incomplete");
    expect(fs.existsSync(path.join(root, "docs/components.md"))).toBe(true);

    const rerun = runAreaMigration(root, { dryRun: false });
    expect(rerun.conflicts).toEqual([]);
    expect(rerun.outcome).toBe("migrated");
    expect(fs.existsSync(path.join(root, "docs/components.md"))).toBe(false);
    const areasText = fs.readFileSync(path.join(root, "docs/areas.md"), "utf8");
    expect(areasText).toContain(LEGACY_PURPOSE_LINE);
    expect(areasText).toContain("Owns invoices.");

    const afterRerun = snapshotTree(root);
    const third = runAreaMigration(root, { dryRun: false });
    expect(third.written).toEqual([]);
    expect(third.deleted).toEqual([]);
    expect(third.linksUpdated).toEqual([]);
    expect(snapshotTree(root)).toEqual(afterRerun);
  });

  it("keeps blob links pinned to non-semver tags", () => {
    const sha = "45f4254bd1234567890abcdef1234567890abcde";
    writeRepoFile(root, ".git/config", '[remote "origin"]\n\turl = git@github.com:acme/app.git\n');
    writeRepoFile(root, ".git/refs/tags/v6", `${sha}\n`);
    writeRepoFile(root, ".git/refs/tags/release-3", `${sha}\n`);
    writeRepoFile(
      root,
      ".git/packed-refs",
      `# pack-refs with: peeled fully-peeled sorted\n${sha} refs/tags/2026-11-01\n`,
    );
    writeRepoFile(
      root,
      "docs/components.md",
      `# Components\n\n${LEGACY_PURPOSE_LINE}\n\n## Billing\n\nOwns invoices.\n`,
    );
    const base = "https://github.com/acme/app/blob";
    const pinned = [
      `${base}/v6/docs/components.md`,
      `${base}/release-3/docs/components.md`,
      `${base}/2026-11-01/docs/components.md`,
    ];
    const movable = `${base}/main/docs/components.md`;
    writeRepoFile(
      root,
      "docs/plans/202610/history.md",
      `${pinned.map((u, i) => `Tag ${i}: [t](${u})`).join("\n")}\nBranch: [b](${movable})\n`,
    );

    const report = runAreaMigration(root, { dryRun: false });
    expect(report.outcome).toBe("migrated");

    const historyAfter = fs.readFileSync(path.join(root, "docs/plans/202610/history.md"), "utf8");
    for (const url of pinned) expect(historyAfter).toContain(url);
    expect(historyAfter).toContain(`${base}/main/docs/areas.md`);
    expect(historyAfter).not.toContain(movable);
  });

  it("keeps non-semver tag citations when run from a linked worktree", () => {
    const git = runGitIn;
    const main = fs.mkdtempSync(path.join(os.tmpdir(), "area-map-worktree-main-"));
    const linked = path.join(
      fs.mkdtempSync(path.join(os.tmpdir(), "area-map-worktree-link-")),
      "wt",
    );
    try {
      git(main, ["init", "-q"]);
      git(main, ["remote", "add", "origin", "git@github.com:acme/app.git"]);
      const base = "https://github.com/acme/app/blob";
      const pinnedUrl = `${base}/release-3/docs/components.md`;
      writeRepoFile(
        main,
        "docs/components.md",
        `# Components\n\n${LEGACY_PURPOSE_LINE}\n\n## Billing\n\nOwns invoices.\n`,
      );
      writeRepoFile(main, ".agents/docs.md", AREA_INDEX_HEADER);
      writeRepoFile(main, "docs/plans/202610/history.md", `Tag: [t](${pinnedUrl})\n`);
      git(main, ["add", "-A"]);
      git(main, [
        "-c",
        "user.name=Test",
        "-c",
        "user.email=test@example.com",
        "commit",
        "-q",
        "-m",
        "init",
      ]);
      git(main, ["tag", "release-3"]);
      git(main, ["worktree", "add", "-q", linked]);
      expect(fs.statSync(path.join(linked, ".git")).isFile()).toBe(true);

      const report = runAreaMigration(linked, { dryRun: false });
      expect(report.outcome).toBe("migrated");

      const historyAfter = fs.readFileSync(
        path.join(linked, "docs/plans/202610/history.md"),
        "utf8",
      );
      expect(historyAfter).toContain(pinnedUrl);
      expect(historyAfter).not.toContain(`${base}/release-3/docs/areas.md`);
    } finally {
      fs.rmSync(main, { recursive: true, force: true });
      fs.rmSync(path.dirname(linked), { recursive: true, force: true });
    }
  });

  it("migrations row and changelog state when the unreadable-row warning appears", () => {
    const pkgRoot = getPkgRoot();
    const migrationsRow = fs
      .readFileSync(path.join(pkgRoot, "docs/migrations.md"), "utf8")
      .split("\n")
      .find((line) => line.startsWith("| Responsibility map moved to `docs/areas.md`"));
    const changelogLine = fs
      .readFileSync(path.join(pkgRoot, "CHANGELOG.md"), "utf8")
      .split("\n")
      .find((line) => line.includes("It moves `docs/components.md` to `docs/areas.md`"));
    expect(migrationsRow).toBeDefined();
    expect(changelogLine).toBeDefined();

    const sentenceAbout = (text: string, anchor: string): string => {
      const start = text.indexOf(anchor);
      expect(start).toBeGreaterThanOrEqual(0);
      return text.slice(start).split(". ").slice(0, 1).join("");
    };
    const sentences = [
      sentenceAbout(migrationsRow as string, "A row in `.agents/docs.md` that bkit cannot parse"),
      sentenceAbout(changelogLine as string, "An unreadable `.agents/docs.md` row"),
    ];
    for (const sentence of sentences) {
      expect(sentence).toContain("`.agents/docs.md`");
      expect(sentence).toContain("first");
      expect(sentence).toMatch(/only when/i);
      expect(sentence).toMatch(/leaves the index unedited/i);
      expect(sentence).toMatch(/no `docs\/areas\.md` row/);
    }
    for (const text of [migrationsRow as string, changelogLine as string]) {
      expect(text).toMatch(
        /failed map, link or index write keeps (the target's|the) original bytes/,
      );
    }
  });

  it("never leaves the index listing a deleted docs/components.md when another row is unreadable", () => {
    writeRepoFile(
      root,
      "docs/components.md",
      `# Components\n\n${LEGACY_PURPOSE_LINE}\n\n## Billing\n\nOwns invoices.\n`,
    );
    writeRepoFile(
      root,
      ".agents/docs.md",
      AREA_INDEX_HEADER +
        "| `docs/components.md` | ○ | ● | ○ | ○ | ○ | Map. |\n" +
        "| Runbook (wiki) | ○ | ○ | ○ | ○ | ○ | Ops. |\n",
    );
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    try {
      runAreaMigration(root, { dryRun: false });
      const warned = warnSpy.mock.calls.map((call) => call.map(String).join(" "));
      const oldGone = !fs.existsSync(path.join(root, "docs/components.md"));
      const index = fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8");
      const listsOldPath = index.includes("docs/components.md");
      expect([oldGone, listsOldPath]).not.toEqual([true, true]);
      const hasAreasRow = index.includes("`docs/areas.md`");
      const warnedAboutIndex = warned.some((line) => line.includes(".agents/docs.md"));
      expect([hasAreasRow, warnedAboutIndex]).not.toEqual([false, false]);
    } finally {
      warnSpy.mockRestore();
    }
  });

  function captureAreaMigrationOutput(dir: string): {
    report: AreaMapMigrationReport;
    notes: string[];
  } {
    const lines: string[] = [];
    const record = (...args: unknown[]): void => {
      lines.push(args.map(String).join(" "));
    };
    const logSpy = vi.spyOn(console, "log").mockImplementation(record);
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(record);
    try {
      const report = runAreaMigration(dir, { dryRun: false });
      return { report, notes: lines };
    } finally {
      logSpy.mockRestore();
      warnSpy.mockRestore();
    }
  }

  it("lists an unreadable directory as skipped and names it in the unreadable warning", () => {
    writeRepoFile(
      root,
      "docs/components.md",
      "# Components\n\nA purpose-based view of what the repository does\n\n## Repository purpose\n\nX.\n",
    );
    const lockedDir = path.join(root, "docs/locked");
    fs.mkdirSync(lockedDir);
    fs.chmodSync(lockedDir, 0o000);
    try {
      const { report, notes } = captureAreaMigrationOutput(root);

      expect(report.skipped).toEqual(["docs/locked"]);
      expect(notes.join("\n")).toContain("(symlink, non-regular or unreadable)");
      expect(notes.join("\n")).toContain("docs/locked");
    } finally {
      fs.chmodSync(lockedDir, 0o755);
    }
  });

  const UI_CATALOGUE = "# UI Components\n\n## Button\n\nA reusable button with three sizes.\n";

  it("leaves a docs/components.md that is not a responsibility map in place", () => {
    writeRepoFile(root, "docs/components.md", UI_CATALOGUE);
    writeRepoFile(root, "docs/architecture.md", "See [buttons](components.md#button).\n");

    const report = runAreaMigration(root, { dryRun: false });

    expect(fs.readFileSync(path.join(root, "docs/components.md"), "utf8")).toBe(UI_CATALOGUE);
    expect(fs.readFileSync(path.join(root, "docs/architecture.md"), "utf8")).toBe(
      "See [buttons](components.md#button).\n",
    );
    expect(report.deleted).toEqual([]);
    expect(report.linksUpdated).toEqual([]);
    expect(report.outcome).not.toBe("migrated");
    expect(readIfPresent(path.join(root, "docs/areas.md"))).not.toContain("A reusable button");
    expect(fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8")).not.toContain(
      "docs/components.md",
    );
  });

  it("names a docs/components.md that was left alone in the install note", () => {
    writeRepoFile(root, "docs/components.md", UI_CATALOGUE);

    const { notes } = captureAreaMigrationOutput(root);

    const leftAloneNotes = notes.filter((line) => /docs\/components\.md.*left alone/i.test(line));
    expect(leftAloneNotes).toHaveLength(1);
    expect(fs.existsSync(path.join(root, "docs/components.md"))).toBe(true);
  });

  it("migrates a docs/components.md that carries the legacy title and purpose line", () => {
    writeRepoFile(
      root,
      "docs/components.md",
      `# Components\n\n${LEGACY_PURPOSE_LINE}\n\n## Billing\n\nOwns invoices.\n`,
    );

    const { report, notes } = captureAreaMigrationOutput(root);

    expect(report.outcome).toBe("migrated");
    expect(report.deleted).toEqual(["docs/components.md"]);
    expect(fs.existsSync(path.join(root, "docs/components.md"))).toBe(false);
    const areasText = fs.readFileSync(path.join(root, "docs/areas.md"), "utf8");
    expect(areasText).toContain("Owns invoices.");
    expect(notes.filter((line) => /left alone/i.test(line))).toEqual([]);
  });

  describe("an indexed docs/components.md that is not a legacy map", () => {
    const INDEX_HEAD =
      "<!-- bkit:start -->\nmanaged\n<!-- bkit:end -->\n\n## Project Documents\n\n" +
      "| Doc | Design | Plan | Build | Debug | Ship | Scope |\n" +
      "| --- | --- | --- | --- | --- | --- | --- |\n";
    const COMPONENTS_ROW =
      "| `docs/components.md` | ○ | ○ | ● | ○ | ○ | UI component catalogue. |\n";

    it("keeps its index row and the file when docs/areas.md does not exist", () => {
      writeRepoFile(root, "docs/components.md", UI_CATALOGUE);
      writeRepoFile(root, ".agents/docs.md", INDEX_HEAD + COMPONENTS_ROW);

      const report = runAreaMigration(root, { dryRun: false });

      expect(report.leftAlone).toEqual(["docs/components.md"]);
      expect(report.deleted).toEqual([]);
      expect(fs.readFileSync(path.join(root, "docs/components.md"), "utf8")).toBe(UI_CATALOGUE);
      const index = fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8");
      expect(index).toContain(COMPONENTS_ROW);
    });

    it("keeps its index row untouched when docs/areas.md is already indexed", () => {
      const areasRow = "| `docs/areas.md` | ○ | ● | ○ | ○ | ○ | Area map. |\n";
      const indexText = INDEX_HEAD + areasRow + COMPONENTS_ROW;
      writeRepoFile(root, "docs/components.md", UI_CATALOGUE);
      writeRepoFile(root, "docs/areas.md", "# Areas\n\n## Identity\n\nOwns sign-in.\n");
      writeRepoFile(root, ".agents/docs.md", indexText);

      const report = runAreaMigration(root, { dryRun: false });

      expect(report.leftAlone).toEqual(["docs/components.md"]);
      expect(fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8")).toBe(indexText);
    });
  });
});

describe("syncAreaMap — legacy map recognised by bkit's shipped headings", () => {
  let root: string;
  beforeEach(() => {
    root = makeTempAreaRepo("area-map-shape-");
  });
  afterEach(() => {
    fs.rmSync(root, { recursive: true, force: true });
  });

  /** A filled bkit map whose project rewrote the purpose sentence but kept bkit's title and sections. */
  const REWRITTEN_PURPOSE_MAP = [
    "# Components",
    "",
    "> [!CAUTION]",
    "> **Purpose:** Which product or engineering area owns an outcome, where to file its work, and how the areas serve families together.",
    "",
    "## Repository purpose",
    "",
    "Helps families plan their week together.",
    "",
    "## Constraints",
    "",
    "Runs on phones first.",
    "",
    "## Primary workflows",
    "",
    "Plan, share, remind.",
    "",
    "## Delivery and ownership",
    "",
    "Not applicable: one app.",
    "",
    "## Component map",
    "",
    "Planner feeds Reminders.",
    "",
    "## Component breakdown",
    "",
    "Planner owns the shared calendar.",
    "",
    "## Main journeys",
    "",
    "### Plan a week",
    "",
    "A parent adds events; everyone sees them.",
    "",
    "## Shared foundations",
    "",
    "Accounts and sync.",
    "",
    "## Scope",
    "",
    "Families only.",
    "",
    "## Related views",
    "",
    "See docs/architecture.md.",
    "",
  ].join("\n");
  const PROJECT_COMPONENTS_ROW =
    "| `docs/components.md` | ○ | ● | ○ | ○ | ○ | Which area owns an outcome. |\n";
  const BKIT_AREAS_ROW =
    "| `docs/areas.md` | ○ | ● | ○ | ○ | ○ | A purpose-based view of what the repository does, its major responsibilities and how they work together, readable without inspecting the code. |\n";

  function areaStarter(): string {
    return fs.readFileSync(path.join(getTemplatesRoot(), "docs", "areas.md"), "utf8");
  }

  function areaRows(index: string): string[] {
    return index.split("\n").filter((l) => l.startsWith("| `docs/areas.md` |"));
  }

  it("migrates a bkit map whose purpose line the project rewrote when docs/areas.md is absent", () => {
    writeRepoFile(root, "docs/components.md", REWRITTEN_PURPOSE_MAP);
    writeRepoFile(root, ".agents/docs.md", AREA_INDEX_HEADER + PROJECT_COMPONENTS_ROW);
    expect(fs.existsSync(path.join(root, "docs/areas.md"))).toBe(false);

    const report = runAreaMigration(root, { dryRun: false });

    expect(report.outcome).toBe("migrated");
    expect(report.leftAlone).toEqual([]);
    expect(report.deleted).toEqual(["docs/components.md"]);
    expect(fs.existsSync(path.join(root, "docs/components.md"))).toBe(false);
    const areasText = fs.readFileSync(path.join(root, "docs/areas.md"), "utf8");
    expect(areasText).toContain("Planner owns the shared calendar.");
    expect(areasText).toContain("# Areas");
    const index = fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8");
    expect(index).not.toContain("docs/components.md");
    expect(areaRows(index)).toEqual([
      "| `docs/areas.md` | ○ | ● | ○ | ○ | ○ | Which area owns an outcome. |",
    ]);
  });

  it.each([
    [
      "a UI catalogue",
      "# Components\n\n## Button\n\nA reusable button.\n\n## Modal\n\nA dialog.\n",
    ],
    [
      "a doc with only some of bkit's headings",
      "# Components\n\n## Repository purpose\n\nA design system.\n\n## Component map\n\nButton, Modal.\n",
    ],
  ])("leaves %s titled # Components alone", (_label, text) => {
    writeRepoFile(root, "docs/components.md", text);

    const report = runAreaMigration(root, { dryRun: false });

    expect(report.leftAlone).toEqual(["docs/components.md"]);
    expect(report.deleted).toEqual([]);
    expect(fs.readFileSync(path.join(root, "docs/components.md"), "utf8")).toBe(text);
  });

  it("treats an edited docs/areas.md beside the legacy map as before", () => {
    const edited = areaStarter().replace(
      "[The intended users, problem, result and main limits of the repository.]",
      "Families plan together.",
    );
    expect(edited).not.toBe(areaStarter());
    const indexText = AREA_INDEX_HEADER + PROJECT_COMPONENTS_ROW + BKIT_AREAS_ROW;
    writeRepoFile(root, "docs/components.md", REWRITTEN_PURPOSE_MAP);
    writeRepoFile(root, "docs/areas.md", edited);
    writeRepoFile(root, ".agents/docs.md", indexText);

    const report = runAreaMigration(root, { dryRun: false });

    expect(report.outcome).toBe("conflict");
    expect(report.conflicts.length).toBeGreaterThan(0);
    expect(report.deleted).toEqual([]);
    expect(fs.readFileSync(path.join(root, "docs/components.md"), "utf8")).toBe(
      REWRITTEN_PURPOSE_MAP,
    );
    expect(fs.readFileSync(path.join(root, "docs/areas.md"), "utf8")).toBe(edited);
    expect(fs.readFileSync(path.join(root, ".agents/docs.md"), "utf8")).toBe(indexText);
  });

  it("rerun after migrating a rewritten-purpose map is a no-op", () => {
    writeRepoFile(root, "docs/components.md", REWRITTEN_PURPOSE_MAP);
    writeRepoFile(root, ".agents/docs.md", AREA_INDEX_HEADER + PROJECT_COMPONENTS_ROW);
    expect(runAreaMigration(root, { dryRun: false }).outcome).toBe("migrated");
    const afterLive = snapshotTree(root);

    const rerun = runAreaMigration(root, { dryRun: false });

    expect(rerun.outcome).toBe("preserved");
    expect(rerun.written).toEqual([]);
    expect(rerun.deleted).toEqual([]);
    expect(rerun.linksUpdated).toEqual([]);
    expect(snapshotTree(root)).toEqual(afterLive);
  });
});
