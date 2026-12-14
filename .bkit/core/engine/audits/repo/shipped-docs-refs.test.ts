/**
 * audits/repo/shipped-docs-refs.test.ts — shipped docs carry no internal identifiers.
 *
 * Every `.md` in the install manifest, plus the `docs/` payload templates and
 * the project-document starters, lands in a consumer repo. Those docs
 * describe the CURRENT setup and carry no tracker issue number, ledger key, or
 * review-finding id. Decisions belong in `docs/decisions.jsonl`, incidents in
 * `docs/knowledge.jsonl`.
 *
 * Legitimate `#` uses are NOT flagged: placeholders (`#{ISSUE_ID}`,
 * `(#{PR_NUMBER})`), markdown anchors (`](#section)`), `package.json#scripts`,
 * marker syntax (`bkit:issue=#N`), and single-digit ranks (`#1 overall`).
 */

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { describe, expect, it } from "vitest";
import {
  adoptedProjectDocPath,
  type ProjectDocTopic,
  projectDocRow,
  syncProjectDocs,
  topicOfPath,
} from "../../install/project-docs";

const REPO_ROOT = path.resolve(__dirname, "../../../../..");

/**
 * Manifest-listed `.md` files — the docs `bkit install` writes into a consumer repo.
 * A `.bkit/<doc>.md` consumer mirror is scanned at its package source,
 * `.bkit/core/.bkit/<doc>.md`.
 */
function manifestMarkdown(): string[] {
  const src = fs.readFileSync(
    path.join(REPO_ROOT, ".bkit/core/engine/install/manifest.ts"),
    "utf-8",
  );
  return Array.from(src.matchAll(/\{\s*path:\s*"([^"]+\.md)"/g)).map((m) =>
    m[1].startsWith(".bkit/")
      ? path.posix.join(".bkit/core/.bkit", m[1].slice(".bkit/".length))
      : m[1],
  );
}

/** Every `.md` under a directory, relative to the repo root. Nested templates ship too. */
function walkMarkdown(dir: string): string[] {
  const out: string[] = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walkMarkdown(abs));
    else if (ent.isFile() && ent.name.endsWith(".md")) {
      out.push(path.relative(REPO_ROOT, abs));
    }
  }
  return out;
}

/** The `docs/` payload: the project-document starters and the managed audit and plan templates. */
const PAYLOAD_DOCS = [
  ...walkMarkdown(path.join(REPO_ROOT, ".bkit/templates/docs")),
  ...walkMarkdown(path.join(REPO_ROOT, ".bkit/core/docs/templates")),
];

/**
 * A tracker issue reference: `#` + 2 or more digits, not preceded by a
 * backtick, `{`, or word character (which would make it a placeholder, an
 * anchor, or a `package.json#key` fragment).
 */
const ISSUE_REF = /(^|[^A-Za-z0-9`{])#[0-9]{2,}/;

/** Retired ledger-key and review-finding label schemes. */
const INTERNAL_LABEL = /\b(?:KN|DE|EC|SP)-[0-9]+\b/;

const FILES = [...new Set([...manifestMarkdown(), ...PAYLOAD_DOCS])]
  .filter((f) => fs.existsSync(path.join(REPO_ROOT, f)))
  .sort();

/** Unfenced lines (0-based index), respecting CommonMark nested fence character and length. */
function unfencedLines(raw: string): { index: number; line: string }[] {
  const out: { index: number; line: string }[] = [];
  let openChar = "";
  let openTicks = 0;
  raw.split("\n").forEach((line, index) => {
    if (openTicks === 0) {
      const m = /^\s*(`{3,}|~{3,})(.*)$/.exec(line);
      if (m && (m[1][0] !== "`" || !m[2].includes("`"))) {
        openChar = m[1][0];
        openTicks = m[1].length;
        return;
      }
      out.push({ index, line });
      return;
    }
    const m = /^\s*(`{3,}|~{3,})\s*$/.exec(line);
    if (m && m[1][0] === openChar && m[1].length >= openTicks) {
      openChar = "";
      openTicks = 0;
    }
  });
  return out;
}

/** Offending lines, with the fenced-code blocks stripped out first. */
function offenders(rel: string, re: RegExp): string[] {
  const raw = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
  return unfencedLines(raw)
    .filter(({ line }) => re.test(line))
    .map(({ index, line }) => `${rel}:${index + 1}: ${line.trim().slice(0, 120)}`);
}

describe("shipped docs carry no internal identifiers", () => {
  it("enumerates the shipped markdown corpus (not vacuous)", () => {
    expect(FILES.length).toBeGreaterThan(8);
    expect(FILES).toContain(".bkit/core/.bkit/workflows.md");
    expect(FILES).toContain(".bkit/core/.bkit/cloud.md");
  });

  it("strips nested shorter fences and resumes scanning after the matching outer fence", () => {
    const md = [
      "before #12",
      "````markdown",
      "```mermaid",
      "style delivery fill:#f0f3f7,stroke:#8491a3",
      "```",
      "inside outer #34",
      "````",
      "after #56",
    ].join("\n");
    expect(unfencedLines(md)).toEqual([
      { index: 0, line: "before #12" },
      { index: 7, line: "after #56" },
    ]);
  });

  for (const rel of FILES) {
    it(`${rel} cites no tracker issue number`, () => {
      expect(offenders(rel, ISSUE_REF)).toEqual([]);
    });

    it(`${rel} cites no ledger key or review-finding label`, () => {
      expect(offenders(rel, INTERNAL_LABEL)).toEqual([]);
    });
  }
});

/**
 * The execution surfaces — `.bkit/core/workflows/*.md` and `.bkit/core/prompts/*.md` — are
 * rendered into every consumer's host directories, so the same rule applies (neither is
 * manifest-listed).
 *
 * Scanned WITHOUT stripping fenced blocks: a shell comment inside one ships verbatim.
 * No exemptions.
 */
const EXECUTION_SURFACES = ["workflows", "prompts"].flatMap((dir) =>
  fs
    .readdirSync(path.join(REPO_ROOT, ".bkit", "core", dir))
    .filter((f) => f.endsWith(".md"))
    .map((f) => `.bkit/core/${dir}/${f}`),
);

/**
 * A cross-reference to another step BY NUMBER. Name the step instead (`Close Workflow`,
 * `**Failure Path**`).
 *
 * Narrow: only the parenthetical cross-ref form. In-list flow routing (`→ step 5`) is
 * allowed.
 */
const STEP_CROSSREF = /\(Step [0-9]+\)/;

/** Every line, fences included. */
function allLines(rel: string, re: RegExp): string[] {
  return fs
    .readFileSync(path.join(REPO_ROOT, rel), "utf-8")
    .split("\n")
    .map((line, i) => ({ line, n: i + 1 }))
    .filter(({ line }) => re.test(line))
    .map(({ line, n }) => `${rel}:${n}: ${line.trim().slice(0, 120)}`);
}

describe("execution surfaces carry no internal identifiers or step cross-refs", () => {
  it("enumerates workflows and prompts (not vacuous)", () => {
    expect(EXECUTION_SURFACES).toContain(".bkit/core/workflows/bkit-ship.md");
    expect(EXECUTION_SURFACES).toContain(".bkit/core/prompts/bkit-plan-generate.md");
    expect(EXECUTION_SURFACES.length).toBeGreaterThan(20);
  });

  for (const rel of EXECUTION_SURFACES) {
    it(`${rel} cites no tracker issue number, ledger key or finding label`, () => {
      expect([...allLines(rel, ISSUE_REF), ...allLines(rel, INTERNAL_LABEL)]).toEqual([]);
    });

    it(`${rel} references no step by number`, () => {
      expect(allLines(rel, STEP_CROSSREF)).toEqual([]);
    });
  }
});

/**
 * The seeded CONFIG templates — workflows, renovate, dependabot, Vale styles, slop-scan
 * (not markdown, so outside both corpora above).
 *
 * Scanned WITHOUT stripping fences: these files are configuration.
 */
const SEEDED_CONFIG = fs
  .readdirSync(path.join(REPO_ROOT, ".bkit/templates"), { recursive: true, encoding: "utf-8" })
  .filter((f) => /\.(ya?ml|json5?|toml)$/.test(f))
  .map((f) => `.bkit/templates/${f}`)
  .filter((f) => fs.statSync(path.join(REPO_ROOT, f)).isFile())
  .sort();

/**
 * Narrative about what the file USED to be. A shipped config describes the current setup.
 */
const HISTORY_PROSE =
  /\b(?:used to (?:say|be|commit|live|run)|the OLD wiring|CORRECTED|RETRACTED)\b/;

describe("seeded config templates carry no internal identifiers or history prose", () => {
  it("enumerates the seeded config corpus (not vacuous)", () => {
    expect(SEEDED_CONFIG).toContain(".bkit/templates/.github/workflows/bkit-ci.yml");
    expect(SEEDED_CONFIG).toContain(".bkit/templates/.github/workflows/bkit-cloud.yml");
    expect(SEEDED_CONFIG).toContain(".bkit/templates/.github/renovate.json5");
    expect(SEEDED_CONFIG.length).toBeGreaterThan(5);
  });

  for (const rel of SEEDED_CONFIG) {
    it(`${rel} cites no tracker issue number, ledger key or finding label`, () => {
      expect([...allLines(rel, ISSUE_REF), ...allLines(rel, INTERNAL_LABEL)]).toEqual([]);
    });

    it(`${rel} carries no narrative about what it used to be`, () => {
      expect(allLines(rel, HISTORY_PROSE)).toEqual([]);
    });
  }
});

// ---------------------------------------------------------------------------
// Documentation responsibility coverage and warning contracts
// ---------------------------------------------------------------------------

const TOPICS = [
  "architecture",
  "technology",
  "security",
  "data-schema",
  "testing",
  "deployments",
  "observability",
  "design",
  "noise",
  "setup",
] as const;
const TOPIC_PATH = new RegExp(`docs/(?:${TOPICS.join("|")}|areas)\\.md`);
const OUTCOMES = ["added", "retained", "corrected", "not-applicable"] as const;
const COVERAGE_HEADING = "## Documentation Consultation Coverage";

const readRepo = (rel: string): string => fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");

const mdIn = (dir: string, prefix: string): string[] =>
  fs
    .readdirSync(path.join(REPO_ROOT, dir))
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => `${prefix}${f}`);

/** The table rows (cells) under a `## ` heading of `text`, header and divider rows dropped. */
function tableRowsUnder(text: string, heading: string): string[][] {
  const lines = text.split("\n");
  const start = lines.findIndex((l) => l.trim() === heading);
  if (start < 0) return [];
  const rows: string[][] = [];
  for (const line of lines.slice(start + 1)) {
    if (/^## /.test(line)) break;
    if (!line.trim().startsWith("|")) continue;
    const cells = line
      .trim()
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((c) => c.trim());
    if (cells.every((c) => /^:?-{3,}:?$/.test(c))) continue;
    rows.push(cells);
  }
  return rows.slice(1); // header row
}

/** Responsibility sources and the catalog that records their coverage. */
const WORKFLOW_SOURCES = [
  ".bkit/core/.agents/rules.md",
  ".bkit/core/docs/templates/bkit-plan.md",
  ...mdIn(".bkit/core/workflows", ".bkit/core/workflows/"),
];
const PROMPT_SOURCES = [
  ...mdIn(".bkit/core/prompts", ".bkit/core/prompts/"),
  ...mdIn(".bkit/core/docs/templates", ".bkit/core/docs/templates/").filter((f) =>
    path.posix.basename(f).startsWith("bkit-audit-"),
  ),
];

/** Problems with the coverage records of `sources` in `catalog`. */
function coverageProblems(catalog: string, sources: string[]): string[] {
  const rows = tableRowsUnder(readRepo(catalog), COVERAGE_HEADING);
  const problems: string[] = [];
  if (rows.length === 0) return [`${catalog}: no table under "${COVERAGE_HEADING}"`];
  for (const source of sources) {
    const mine = rows.filter((r) => (r[0] ?? "").includes(path.posix.basename(source)));
    if (mine.length === 0) {
      problems.push(`${catalog}: no coverage record for ${source}`);
      continue;
    }
    for (const r of mine) {
      const [, docs = "", outcome = "", reason = ""] = r;
      if (!(OUTCOMES as readonly string[]).includes(outcome.toLowerCase()))
        problems.push(
          `${catalog}: ${source}: outcome "${outcome}" is not one of ${OUTCOMES.join("|")}`,
        );
      if (reason.length < 10)
        problems.push(`${catalog}: ${source}: reason or applicability missing`);
      if (outcome.toLowerCase() !== "not-applicable" && !TOPIC_PATH.test(docs))
        problems.push(
          `${catalog}: ${source}: ${outcome} record names no recommended project doc path`,
        );
    }
  }
  return problems;
}

/** Sources that must cite these named docs in their own text. */
const REQUIRED_NAMED: Record<string, string[]> = {
  ".bkit/core/prompts/bkit-plan-generate.md": [
    "docs/architecture.md",
    "docs/technology.md",
    "docs/security.md",
    "docs/testing.md",
  ],
  ".bkit/core/prompts/bkit-build-plan-convert.md": [
    "docs/architecture.md",
    "docs/technology.md",
    "docs/security.md",
    "docs/testing.md",
  ],
  ".bkit/core/docs/templates/bkit-plan.md": [
    "docs/architecture.md",
    "docs/technology.md",
    "docs/security.md",
    "docs/testing.md",
    "docs/data-schema.md",
    "docs/design.md",
    "docs/observability.md",
    "docs/deployments.md",
  ],
  ".bkit/core/prompts/bkit-debug-failure-diagnose.md": ["docs/noise.md"],
  ".bkit/core/prompts/bkit-design-review-2.md": ["docs/observability.md", "docs/deployments.md"],
};

function missingNamedRefs(): string[] {
  return Object.entries(REQUIRED_NAMED).flatMap(([rel, refs]) => {
    const text = readRepo(rel);
    return refs.filter((r) => !text.includes(r)).map((r) => `${rel}: no reference to ${r}`);
  });
}

/** Index phase columns, in the order `projectDocRow` writes them. */
const PHASES = ["Design", "Plan", "Build", "Debug", "Ship"] as const;

/** Default marks for newly registered project documents. */
const INDEX_ALWAYS_READ: Record<(typeof PHASES)[number], ProjectDocTopic[]> = {
  Design: ["architecture", "technology", "security"],
  Plan: ["architecture", "technology", "security", "testing"],
  Build: ["architecture", "security", "testing"],
  Debug: ["testing"],
  Ship: [],
};

function indexMarkProblems(): string[] {
  return PHASES.flatMap((phase, i) =>
    INDEX_ALWAYS_READ[phase]
      .filter((topic) => projectDocRow(topic).split("|")[i + 2].trim() !== "●")
      .map((topic) => `docs/${topic}.md is not always-read in ${phase}`),
  );
}

describe("documentation responsibility inventory", () => {
  it("covers the full documentation responsibility inventory", () => {
    // The inventory itself is not vacuous.
    expect(WORKFLOW_SOURCES).toContain(".bkit/core/workflows/bkit-debug.md");
    expect(PROMPT_SOURCES).toContain(".bkit/core/prompts/bkit-plan-generate.md");
    expect(PROMPT_SOURCES).toContain(".bkit/core/docs/templates/bkit-audit-adoption.md");
    expect(PROMPT_SOURCES.length).toBeGreaterThan(40);

    // Every starter the records point at ships from the relocated location.
    const starters = fs.readdirSync(path.join(REPO_ROOT, ".bkit/templates/docs"));
    expect(TOPICS.filter((t) => !starters.includes(`${t}.md`))).toEqual([]);

    expect(coverageProblems(".bkit/core/.bkit/workflows.md", WORKFLOW_SOURCES)).toEqual([]);
    expect(coverageProblems(".bkit/core/.bkit/prompts.md", PROMPT_SOURCES)).toEqual([]);
    expect(missingNamedRefs()).toEqual([]);
  });

  it("newly registered project documents have the expected phase marks", () => {
    expect(projectDocRow("noise").split("|")[5].trim()).toBe("●");
    expect(indexMarkProblems()).toEqual([]);
  });

  const requiredTopics = tableRowsUnder(readRepo(".bkit/core/.bkit/prompts.md"), COVERAGE_HEADING)
    .filter(
      ([source, , outcome]) =>
        /\/prompts\/bkit-(?:design|debug)-/.test(source) && outcome !== "not-applicable",
    )
    .map(([source, topics]) => [source.replaceAll("`", ""), pathsIn(topics)] as const);
  it.each(requiredTopics)(
    "%s includes its task topics in the reading instruction",
    (file, topics) => {
      expect(topics.length).toBeGreaterThan(0);
      const instruction = docStep(file).split("\n")[0]!;
      expect(pathsIn(instruction)).toEqual(expect.arrayContaining(topics));
      expect(instruction).toMatch(/\.md` when (?:they are )?present\./);
    },
  );

  it("design checks a missing topic, a differently marked document and an indexed equivalent", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-doc-topics-"));
    try {
      const index = path.join(root, ".agents/docs.md");
      fs.mkdirSync(path.dirname(index));
      fs.mkdirSync(path.join(root, "docs"));
      const text =
        readRepo(".bkit/core/.agents/docs.md").trimEnd() +
        "\n" +
        [
          "| `docs/technology.md` | — | — | — | — | — | Runtime choices. |",
          "| `docs/threats.md` | — | — | — | — | — | Equivalent to docs/security.md. |",
        ].join("\n") +
        "\n";
      expect(text).toContain(
        "Assess every topic the step names, regardless of its row or phase mark. Read the recommended document or its indexed equivalent when present.",
      );
      fs.writeFileSync(index, text);
      fs.writeFileSync(
        path.join(root, "docs/technology.md"),
        "# Runtime\n\nThe server uses Node.\n",
      );
      fs.writeFileSync(
        path.join(root, "docs/threats.md"),
        "# Trust boundaries\n\nRequests cross the API gateway.\n",
      );
      expect(syncProjectDocs(root, { dryRun: false }).registered).toEqual([]);
      expect(fs.readFileSync(index, "utf8")).toBe(text);

      const instruction = docStep(".bkit/core/prompts/bkit-design-generate.md").split("\n")[0]!;
      const resolved = pathsIn(instruction).map((rel) => {
        const topic = topicOfPath(rel);
        expect(topic, rel).not.toBeNull();
        return [rel, adoptedProjectDocPath(root, topic!)];
      });
      expect(resolved).toEqual([
        ["docs/architecture.md", null],
        ["docs/technology.md", "docs/technology.md"],
        ["docs/security.md", "docs/threats.md"],
      ]);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it.each([
    ["bkit-design-generate", ["data-schema", "design", "observability", "deployments"]],
    ["bkit-debug-failure-diagnose", ["observability", "architecture"]],
  ] as const)("%s also checks the topics relevant to its surface", (prompt, topics) => {
    const condition = docStep(`.bkit/core/prompts/${prompt}.md`)
      .split("\n")
      .find((line) => line.startsWith("   - When "));
    expect(condition).toBeDefined();
    expect(pathsIn(condition!)).toEqual(topics.map((topic) => `docs/${topic}.md`));
  });

  it("the standalone audit's reading step assesses all four core topics without a phase", () => {
    const [core, surface] = docStep(".bkit/core/prompts/bkit-audit-generate.md").split("\n");
    expect(core).toContain("**Always assess:**");
    expect(pathsIn(core!)).toEqual([
      "docs/architecture.md",
      "docs/technology.md",
      "docs/security.md",
      "docs/testing.md",
    ]);
    expect(surface).toMatch(/applicable/i);
    expect(pathsIn(surface!)).toEqual([
      "docs/data-schema.md",
      "docs/design.md",
      "docs/observability.md",
      "docs/deployments.md",
      "docs/noise.md",
      "docs/setup.md",
    ]);
  });
});

function docStep(file: string): string {
  const steps = readRepo(file)
    .split(/^(?=\d+\. )/m)
    .filter((step) => /^\d+\. Read `\.agents\/docs\.md`/.test(step));
  expect(steps, file).toHaveLength(1);
  return steps[0]!;
}

function pathsIn(text: string): string[] {
  return [...text.matchAll(/`(docs\/[^\s`]+\.md)`/g)].map((m) => m[1]!);
}

/** The index rule for a recommended project document that is missing, empty or still the starter. */
const MISSING_DOC_RULE =
  "- **If** a recommended project document is missing, empty or still the starter (it opens with `> Starter document.`) → work from what the repository shows. Outside `/bkit-*` workflows, also tell the user which document it is.";

/** Workflows that carry the producers' warnings through their summary or return. */
const WARNING_CARRIERS = [
  "bkit-design",
  "bkit-plan",
  "bkit-build",
  "bkit-debug",
  "bkit-ship",
  "bkit-auto",
].map((n) => `.bkit/core/workflows/${n}.md`);

/** Maintenance and audit sources that must check presence, the index and project content. */
const MAINTENANCE = [
  ".bkit/core/prompts/bkit-utility-update-documentation.md",
  ".bkit/core/prompts/bkit-ship-update-docs.md",
  ".bkit/core/docs/templates/bkit-audit-documentation.md",
  ".bkit/core/docs/templates/bkit-audit-adoption.md",
];

function contractProblems(): string[] {
  const problems: string[] = [];
  if (!readRepo(".bkit/core/.agents/docs.md").includes(`> ${MISSING_DOC_RULE}`))
    problems.push(".agents/docs.md: no rule for a missing or starter-only project document");
  const plan = readRepo(".bkit/core/docs/templates/bkit-plan.md");
  if (!plan.includes("## Documentation Consultation"))
    problems.push('bkit-plan.md template: no "## Documentation Consultation"');
  for (const rel of WARNING_CARRIERS)
    if (!readRepo(rel).includes("Documentation Warnings"))
      problems.push(`${rel}: does not carry Documentation Warnings`);
  for (const rel of MAINTENANCE) {
    const text = readRepo(rel);
    if (/\.bkit\/shared\/docs/.test(text)) problems.push(`${rel}: probes the old shared docs`);
    for (const [label, re] of [
      ["presence (absent or missing documents)", /\b(absent|missing)\b/i],
      ["index accuracy", /\bindex\b/i],
      ["starter-only content", /starter/i],
      ["a topic that does not apply", /not[- ]applicable|irrelevant/i],
    ] as const)
      if (!re.test(text)) problems.push(`${rel}: does not check ${label}`);
  }
  return problems;
}

/** Project documents that bkit must not manage: any managed starter, row or manifest entry. */
function managedStarterProblems(): string[] {
  const problems: string[] = [];
  if (fs.existsSync(path.join(REPO_ROOT, ".bkit/shared/docs")))
    problems.push(".bkit/shared/docs still exists");
  const manifest = readRepo(".bkit/core/engine/install/manifest.ts");
  for (const t of TOPICS)
    if (manifest.includes(`"docs/${t}.md"`) || manifest.includes(`.bkit/shared/docs/${t}.md`))
      problems.push(`manifest.ts manages docs/${t}.md`);
  const index = readRepo(".bkit/core/.agents/docs.md");
  const managed = index.slice(0, index.indexOf("<!-- bkit:end -->"));
  for (const t of TOPICS)
    if (managed.includes(`| \`docs/${t}.md\``))
      problems.push(`.agents/docs.md managed block has a row for docs/${t}.md`);
  return problems;
}

function summaryDocWarningProblems(): string[] {
  const phaseWorkflows = ["bkit-design", "bkit-plan", "bkit-build", "bkit-debug", "bkit-ship"].map(
    (n) => `.bkit/core/workflows/${n}.md`,
  );
  const problems: string[] = [];
  for (const rel of phaseWorkflows) {
    const text = readRepo(rel);
    if (!text.includes("## Documentation Warnings"))
      problems.push(`${rel}: missing ## Documentation Warnings reference`);
    if (!/\bunfilled\b/i.test(text))
      problems.push(`${rel}: does not describe unfilled project documents`);
    for (const state of ["missing", "empty", "starter"]) {
      if (!new RegExp(`\\b${state}\\b`).test(text))
        problems.push(`${rel}: does not name state "${state}"`);
    }
    if (
      /attributed documentation gaps|each agent gave|`## Documentation Warnings` records/.test(text)
    )
      problems.push(`${rel}: still references agent-attributed documentation warning records`);
  }
  const catalog = readRepo(".bkit/core/.bkit/workflows.md");
  if (/attributed warnings once per topic and gap|warnings from the applicable tasks/.test(catalog))
    problems.push(".bkit/core/.bkit/workflows.md: still references agent-attributed doc warnings");
  if (!/unfilled project document/i.test(catalog))
    problems.push(".bkit/core/.bkit/workflows.md: does not describe unfilled project documents");
  return problems;
}

describe("documentation warning contracts", () => {
  it("ships documentation warning contracts for plan and no-plan paths", () => {
    expect(contractProblems()).toEqual([]);
    expect(managedStarterProblems()).toEqual([]);
  });

  it("phase workflow summaries describe the engine-listed unfilled project docs, not agent-attributed gaps", () => {
    expect(summaryDocWarningProblems()).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// Section citations of the project-document starters
// ---------------------------------------------------------------------------

const STARTER_TOPICS = [...TOPICS, "areas", "capabilities"];
const CITATION_SKIP_DIRS = new Set(["__fixtures__", "dist", "node_modules"]);

/** Every shipped file under `.bkit/core/` and `.bkit/templates/`, relative to the repo root. */
function shippedFiles(dir: string): string[] {
  const out: string[] = [];
  for (const ent of fs.readdirSync(path.join(REPO_ROOT, dir), { withFileTypes: true })) {
    const rel = path.posix.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (!CITATION_SKIP_DIRS.has(ent.name)) out.push(...shippedFiles(rel));
    } else if (ent.isFile() && !ent.name.endsWith(".test.ts")) out.push(rel);
  }
  return out;
}

/** The `##`, `###` and `####` headings of a starter, outside fenced blocks. */
function starterHeadings(topic: string): string[] {
  const out: string[] = [];
  for (const { line } of unfencedLines(readRepo(`.bkit/templates/docs/${topic}.md`))) {
    const m = /^#{2,4}\s+(.+?)\s*$/.exec(line);
    if (m) {
      out.push(normaliseCitation(m[1]));
      const bare = normaliseCitation(m[1].replace(/\s*[([].*$/, ""));
      if (bare) out.push(bare);
    }
  }
  return out;
}

/** Quotes and backticks removed, lower case. */
function normaliseCitation(text: string): string {
  const unquoted = text.replace(/["'`‘’“”]/g, "");
  return unquoted.trim().toLowerCase();
}

/** A citation resolves when a heading starts the cited text, or the cited text's first clause starts a heading. */
function resolvesToHeading(cited: string, headings: string[]): boolean {
  const full = normaliseCitation(cited);
  const clause = full.split(/[\]),;:.]/)[0].trim();
  return headings.some((h) => full.startsWith(h) || (clause.length > 0 && h.startsWith(clause)));
}

const CITATION = new RegExp(
  `(?<![\\w-])(?:docs/)?(${STARTER_TOPICS.join("|")})\\.md[\`\\]]?\\s*§\\s*([^\\n]+)`,
  "g",
);

/** `file:line` of every citation that matches no starter heading. */
function unresolvedCitations(): string[] {
  const headingsByTopic = new Map(STARTER_TOPICS.map((t) => [t, starterHeadings(t)]));
  const problems: string[] = [];
  const files = [...shippedFiles(".bkit/core"), ...shippedFiles(".bkit/templates")];
  for (const rel of files) {
    const raw = fs.readFileSync(path.join(REPO_ROOT, rel));
    if (raw.includes(0)) continue;
    raw
      .toString("utf-8")
      .split("\n")
      .forEach((line, i) => {
        for (const m of line.matchAll(CITATION)) {
          const cited = m[2].trim();
          if (cited.startsWith("{")) continue;
          if (!resolvesToHeading(cited, headingsByTopic.get(m[1]) ?? []))
            problems.push(`${rel}:${i + 1}: ${m[1]}.md § ${cited.slice(0, 80)}`);
        }
      });
  }
  return problems;
}

describe("starter section citations", () => {
  it("every shipped docs/{topic}.md § citation resolves to a starter heading", () => {
    expect(shippedFiles(".bkit/templates").length).toBeGreaterThan(20);
    expect(starterHeadings("testing").length).toBeGreaterThan(3);
    expect(unresolvedCitations()).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// Shipped docs and execution surfaces name no bkit-repo-only command
// ---------------------------------------------------------------------------

/** Commands and files that exist only in the bkit repo, never in a consumer repo. */
const BKIT_ONLY_COMMANDS =
  /instructions\.ts|instructions:sync|instructions:show|instructions(?:-coverage)?\.test\.ts/;

describe("shipped repo-only references", () => {
  it("no shipped doc or execution surface names a command that exists only in the bkit repo", () => {
    expect(fs.existsSync(path.join(REPO_ROOT, ".bkit/core/.bkit/authoring.md"))).toBe(true);
    const hits = [...FILES, ...EXECUTION_SURFACES].flatMap((rel) =>
      allLines(rel, BKIT_ONLY_COMMANDS),
    );
    expect(hits).toEqual([]);
  });

  it("the shipped authoring.md names no bkit engine test file", () => {
    const rel = ".bkit/core/.bkit/authoring.md";
    expect(fs.existsSync(path.join(REPO_ROOT, rel))).toBe(true);
    expect(allLines(rel, /\.bkit\/core\/engine\/\S*\.test\.ts/)).toEqual([]);
  });
});
