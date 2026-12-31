// audits/templates/templates.test.ts — Task 22 (BAR-167 Phase 2)
//
// Marker presence enforcement for the markdown files bkit writes from .bkit/templates/
// (Group A), content checks for templates bkit never writes (Group B: no markers), and
// slop-scan.config.json required-rules enumeration (JSON deep-containment, no markers).
//
// Group A files must contain the bkit:start / bkit:end markers so that the install pass
// can extract and manage the bkit-owned block.

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";
import { extractManagedBlock } from "../../install/managed-block";

const TEMPLATES_ROOT = path.resolve(".bkit/templates");
const CORE_ROOT = path.resolve(".bkit/core");
const SHARED_ROOT = path.resolve(".bkit/shared");

/** The ten project-document starters under `.bkit/templates/docs/`. */
const PROJECT_DOC_TOPICS = [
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
];

function templatePath(...parts: string[]): string {
  return path.join(TEMPLATES_ROOT, ...parts);
}

/** The `rules` table of the shipped slop-scan config ({} when the key is absent). */
function slopTemplateRules(): Record<string, { enabled?: boolean }> {
  const data = JSON.parse(readTemplate("slop-scan.config.json")) as {
    rules?: Record<string, { enabled?: boolean }>;
  };
  return data.rules ?? {};
}

function readTemplate(...parts: string[]): string {
  return fs.readFileSync(templatePath(...parts), "utf-8");
}

// ---------------------------------------------------------------------------
// Helper: count occurrences of a pattern in a string
// ---------------------------------------------------------------------------

function countMatches(content: string, pattern: RegExp): number {
  return (content.match(pattern) ?? []).length;
}

// ---------------------------------------------------------------------------
// Group A — Full-ownership templates
// Each must contain exactly ONE bkit:start and ONE bkit:end marker.
// Audit templates are discovered from docs/templates/bkit-audit-*.md.
// ---------------------------------------------------------------------------

function listAuditTemplates(): string[] {
  return fs
    .readdirSync(path.join(CORE_ROOT, "docs", "templates"))
    .filter((name) => name.startsWith("bkit-audit-") && name.endsWith(".md"))
    .sort()
    .map((name) => path.posix.join("docs/templates", name));
}

/** Template names in the `.bkit/prompts.md` § Audit (Ad-hoc) catalogue table, sorted. */
function listAuditCatalogue(): string[] {
  const doc = fs.readFileSync(path.join(CORE_ROOT, ".bkit", "prompts.md"), "utf-8");
  const section = doc.indexOf("\n## Audit (Ad-hoc)\n");
  const start = doc.indexOf("Every template under `docs/templates/bkit-audit-*.md`", section);
  const end = doc.indexOf("\n## ", section + 1);
  return [...doc.slice(start, end).matchAll(/^\| `(bkit-audit-[a-z0-9-]+)` \|/gm)]
    .map((m) => m[1]!)
    .sort();
}

/**
 * Anchor refs in `- bkit block of `docs/<doc>` (…): <ref>; <ref>` lines that the shipped
 * starter `.bkit/templates/docs/<doc>` cannot satisfy. A ref is `§ <## or ### heading>`, `Rules`
 * (the doc's caution-block rules), or `every rule and section`.
 */
function unresolvedBkitDocAnchors(content: string): string[] {
  const unresolved: string[] = [];
  for (const [, doc, refs] of content.matchAll(
    /^- bkit block of `docs\/([a-z-]+\.md)` \([^)]*\): (.+)$/gm,
  )) {
    const docPath = path.join(TEMPLATES_ROOT, "docs", doc!);
    if (!fs.existsSync(docPath)) {
      unresolved.push(`docs/${doc}`);
      continue;
    }
    const shipped = fs.readFileSync(docPath, "utf-8");
    const headings = new Set([...shipped.matchAll(/^#{2,3} (.+)$/gm)].map((m) => m[1]!.trim()));
    for (const ref of refs!.split("; ")) {
      const ok =
        ref === "every rule and section" ||
        (ref === "Rules" && shipped.includes("> **Rules:**")) ||
        (ref.startsWith("§ ") && headings.has(ref.slice(2)));
      if (!ok) unresolved.push(`docs/${doc} ${ref}`);
    }
  }
  return unresolved;
}

/** Starter sections no audit can check, keyed `<doc> § <heading>`, each with its reason. */
const UNAUDITED_REASON =
  "prompts for the project's own facts; the project's content is checked by the documentation audit";
const UNAUDITED_DOC_SECTIONS: Record<string, string> = Object.fromEntries(
  [
    ...[
      "Containers",
      "Environments",
      "File placement",
      "Open questions",
      "Package boundaries",
      "System context",
    ].map((h) => `architecture.md § ${h}`),
    ...[
      "Environment variables",
      "Everyday commands",
      "First-time setup",
      "Local services",
      "Open questions",
      "Troubleshooting",
    ].map((h) => `setup.md § ${h}`),
    ...["Conventions", "Not used", "Open questions", "Stack"].map((h) => `technology.md § ${h}`),
    ...["Functions", "Open questions", "Overview", "[Table name]"].map(
      (h) => `data-schema.md § ${h}`,
    ),
    ...["Branch protection", "Open questions", "Release path", "Secrets and env config"].map(
      (h) => `deployments.md § ${h}`,
    ),
    ...[
      "CI lanes",
      "Open questions",
      "Running locally",
      "Stack",
      "Test data",
      "Test reports",
      "Tiers this project has",
      "Where tests live",
    ].map((h) => `testing.md § ${h}`),
  ].map((key) => [key, UNAUDITED_REASON]),
);

/**
 * `<doc> § <heading>` for each `##` / `###` section of the ten starters in `.bkit/templates/docs/` that no audit
 * template names: by doc path plus section title, by its parent `##` section, or by an
 * `every rule and section` anchor.
 */
function uncoveredBkitDocSections(audits: string[]): string[] {
  const uncovered: string[] = [];
  const docsDir = path.join(TEMPLATES_ROOT, "docs");
  for (const doc of PROJECT_DOC_TOPICS.map((topic) => `${topic}.md`)) {
    const citing = audits.filter((content) => content.includes(`docs/${doc}`));
    const whole = citing.some((content) =>
      [...content.matchAll(/^- bkit block of `docs\/([a-z-]+\.md)` \([^)]*\): (.+)$/gm)].some(
        ([, anchored, refs]) =>
          anchored === doc && refs!.split("; ").includes("every rule and section"),
      ),
    );
    if (whole) continue;
    const named = (title: string) => citing.some((content) => content.includes(title));
    let parent: string | undefined;
    const shipped = fs.readFileSync(path.join(docsDir, doc), "utf-8");
    for (const [, level, raw] of shipped.matchAll(/^(#{2,3}) (.+)$/gm)) {
      const title = raw!.trim();
      if (level === "##") parent = title;
      if (named(title) || (level === "###" && parent !== undefined && named(parent))) continue;
      uncovered.push(`${doc} § ${title}`);
    }
  }
  return uncovered.sort();
}

/**
 * Tool names of `.bkit/templates.md` § Contract rows that no audit template names by copy-from
 * path, unless an audit walks the Contract row by row (`.bkit/templates.md` § Contract).
 */
function uncoveredContractRows(audits: string[]): string[] {
  if (audits.some((content) => content.includes("`.bkit/templates.md` § Contract"))) return [];
  const doc = fs.readFileSync(path.join(CORE_ROOT, ".bkit", "templates.md"), "utf-8");
  const section = doc.slice(doc.indexOf("## Contract"));
  const table = section.slice(
    section.indexOf("\n| "),
    section.indexOf("\n\n", section.indexOf("\n| ")),
  );
  return table
    .split("\n")
    .slice(3)
    .map((row) => row.split("|").map((cell) => cell.trim()))
    .filter(([, , copyFrom]) => {
      const paths = [...copyFrom!.matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
      return !paths.some((p) => audits.some((content) => content.includes(p)));
    })
    .map(([, tool]) => tool!);
}

const GROUP_A_MD_FILES: Array<[root: string, rel: string]> = [
  [CORE_ROOT, "AGENTS.md"],
  [SHARED_ROOT, "CLAUDE.md"],
  [CORE_ROOT, ".agents/rules.md"],
  [CORE_ROOT, ".agents/docs.md"],
  [CORE_ROOT, ".agents/skills.md"],
  [CORE_ROOT, "docs/templates/bkit-plan.md"],
  ...listAuditTemplates().map((rel): [string, string] => [CORE_ROOT, rel]),
];

const GROUP_A_MDC_FILES: Array<[root: string, rel: string]> = [
  [SHARED_ROOT, ".cursor/rules/bkit-rules.mdc"],
];

describe("audit templates — managed block plus consumer stub", () => {
  const audits = listAuditTemplates();

  it("ships the finished audit set", () => {
    expect(audits.length).toBeGreaterThan(0);
    expect(audits).toContain("docs/templates/bkit-audit-repo.md");
    expect(audits).toContain("docs/templates/bkit-audit-security.md");
  });

  it("the .bkit/prompts.md § Audit (Ad-hoc) catalogue lists exactly the shipped audit templates", () => {
    const listed = listAuditCatalogue();
    expect(listed.length).toBeGreaterThan(0);
    expect(listed).toEqual(audits.map((rel) => path.basename(rel, ".md")));
  });

  it.each(audits)("%s keeps project instructions outside the managed block", (relPath) => {
    const content = fs.readFileSync(path.join(CORE_ROOT, relPath), "utf-8");
    expect(content).toContain("{{BKIT_MANAGED_MARKER}}");
    expect(content).not.toContain("bkit:managed v");
    const end = content.indexOf("<!-- bkit:end -->");
    expect(content.slice(end + "<!-- bkit:end -->".length)).toBe("\n\n## Project Instructions\n");
  });

  it.each(audits)("%s bkit doc anchors resolve to shipped headings", (relPath) => {
    const content = fs.readFileSync(path.join(CORE_ROOT, relPath), "utf-8");
    expect(unresolvedBkitDocAnchors(content)).toEqual([]);
  });

  it("every shipped doc section is named by an audit, or listed with a reason", () => {
    const contents = audits.map((rel) => fs.readFileSync(path.join(CORE_ROOT, rel), "utf-8"));
    expect(uncoveredBkitDocSections(contents)).toEqual(Object.keys(UNAUDITED_DOC_SECTIONS).sort());
  });

  it("every templates.md Contract row is covered by an audit", () => {
    const contents = audits.map((rel) => fs.readFileSync(path.join(CORE_ROOT, rel), "utf-8"));
    expect(uncoveredContractRows(contents)).toEqual([]);
  });

  // Below `bkit:end` is consumer-owned, and bkit is a consumer of its own templates:
  // its copy may carry Project Instructions (bkit-audit-generate also refines them each
  // run), so only the managed part has to match.
  it.each(audits)(
    "%s dogfood managed block differs only by the managed-version stamp",
    (relPath) => {
      const template = fs.readFileSync(path.join(CORE_ROOT, relPath), "utf-8");
      const dogfood = fs.readFileSync(path.resolve(relPath), "utf-8");
      const stamp = dogfood.match(
        /^<!-- bkit:managed v\S+ — do not edit; run `bkit upgrade` to refresh -->$/m,
      )?.[0];
      expect(stamp, relPath).toBeTruthy();
      const upToEnd = (s: string) => s.slice(0, s.indexOf("<!-- bkit:end -->"));
      expect(upToEnd(dogfood), relPath).toBe(
        upToEnd(template.replace("{{BKIT_MANAGED_MARKER}}", stamp!)),
      );
      expect(dogfood.slice(dogfood.indexOf("<!-- bkit:end -->")), relPath).toMatch(
        /^<!-- bkit:end -->\n\n## Project Instructions\n/,
      );
    },
  );

  // The plan template has no Project Instructions: its copy ends at `bkit:end`.
  it("docs/templates/bkit-plan.md dogfood matches the template but for the managed-version stamp", () => {
    const relPath = "docs/templates/bkit-plan.md";
    const template = fs.readFileSync(path.join(CORE_ROOT, relPath), "utf-8");
    const dogfood = fs.readFileSync(path.resolve(relPath), "utf-8");
    const stamp = dogfood.match(
      /^<!-- bkit:managed v\S+ — do not edit; run `bkit upgrade` to refresh -->$/m,
    )?.[0];
    expect(stamp, relPath).toBeTruthy();
    expect(dogfood).toBe(template.replace("{{BKIT_MANAGED_MARKER}}", stamp!));
  });
});

describe("#864 — documentation references resolve against their ownership source", () => {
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
  ];

  function unresolvedAuditAnchors(): string[] {
    const unresolved: string[] = [];
    for (const rel of listAuditTemplates()) {
      const content = fs.readFileSync(path.join(CORE_ROOT, rel), "utf-8");
      for (const [, doc, refs] of content.matchAll(
        /^- bkit block of `docs\/([a-z-]+\.md)` \([^)]*\): (.+)$/gm,
      )) {
        const starter = templatePath("docs", doc!);
        if (!fs.existsSync(starter)) {
          unresolved.push(`${rel}: docs/${doc}`);
          continue;
        }
        const headings = new Set(
          [...fs.readFileSync(starter, "utf-8").matchAll(/^#{2,3} (.+)$/gm)].map((m) =>
            m[1]!.trim(),
          ),
        );
        for (const ref of refs!.split("; ")) {
          if (ref.startsWith("§ ") && !headings.has(ref.slice(2))) {
            unresolved.push(`${rel}: docs/${doc} ${ref}`);
          }
        }
      }
    }
    return unresolved;
  }

  function guidesLinkingRetiredDocs(): string[] {
    const dangling: string[] = [];
    const walk = (dir: string): void => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const abs = path.join(dir, entry.name);
        const skip = entry.name === "engine" || entry.name === "node_modules";
        const retired =
          entry.name.endsWith(".md") && fs.readFileSync(abs, "utf-8").includes("shared/docs/");
        dangling.push(...(retired ? [path.relative(CORE_ROOT, abs)] : []));
        const next = entry.isDirectory() && !skip ? [abs] : [];
        next.forEach(walk);
      }
    };
    walk(CORE_ROOT);
    return dangling;
  }

  function startersStillManaged(): string[] {
    return TOPICS.flatMap((topic) => {
      const starter = templatePath("docs", `${topic}.md`);
      const text = fs.existsSync(starter) ? fs.readFileSync(starter, "utf-8") : "<missing>";
      const bad =
        text === "<missing>" ||
        text.includes("{{BKIT_MANAGED_MARKER}}") ||
        text.includes("<!-- bkit:start -->");
      const shared = fs.existsSync(path.join(SHARED_ROOT, "docs", `${topic}.md`));
      return bad || shared ? [topic] : [];
    });
  }

  it("resolves documentation references against the correct ownership sources", () => {
    expect(startersStillManaged()).toEqual([]);
    expect(unresolvedAuditAnchors()).toEqual([]);
    expect(guidesLinkingRetiredDocs()).toEqual([]);
  });
});

describe("Group A templates — html-comment markers (md/mdc files)", () => {
  for (const [root, relPath] of [...GROUP_A_MD_FILES, ...GROUP_A_MDC_FILES]) {
    const read = () => fs.readFileSync(path.join(root, relPath), "utf-8");
    it(`${relPath}: has exactly one <!-- bkit:start --> and one <!-- bkit:end -->`, () => {
      const content = read();
      expect(countMatches(content, /^<!-- bkit:start -->$/m)).toBe(1);
      expect(countMatches(content, /^<!-- bkit:end -->$/m)).toBe(1);
    });

    it(`${relPath}: bkit:start appears before bkit:end`, () => {
      const content = read();
      const startIdx = content.indexOf("<!-- bkit:start -->");
      const endIdx = content.indexOf("<!-- bkit:end -->");
      expect(startIdx).toBeGreaterThanOrEqual(0);
      expect(endIdx).toBeGreaterThan(startIdx);
    });

    it(`${relPath}: extractManagedBlock returns non-null non-empty content`, () => {
      const content = read();
      const block = extractManagedBlock(content, "html-comment");
      expect(block).not.toBeNull();
      expect(block!.length).toBeGreaterThan(0);
    });
  }
});

// ---------------------------------------------------------------------------
// Group B — templates bkit never writes (no markers; see audits/templates/templates-content.test.ts)
// ---------------------------------------------------------------------------

describe("Group B templates — bkit-ci.yml", () => {
  it("bkit-ci.yml bkit-tests-static job-level env carries the verbose-CI wiring", () => {
    const content = readTemplate(".github/workflows/bkit-ci.yml");
    const env = content.match(
      /^ {2}bkit-tests-static:\n[\s\S]*?^ {4}env:\n([\s\S]*?)^ {4}steps:/m,
    )?.[1];
    expect(env).toBeDefined();
    expect(env!).toContain("VERBOSE_CI");
    expect(env!).toContain("TURBO_LOG_LEVEL");
    expect(env!).not.toContain("BKIT_GH_TOKEN_INSTALL");
  });

  it("bkit-ci.yml install step runs a plain pnpm install (no GH Packages auth)", () => {
    const content = readTemplate(".github/workflows/bkit-ci.yml");
    expect(content).toContain("pnpm install --frozen-lockfile");
    expect(content).not.toMatch(/npm\.pkg\.github\.com/);
    expect(content).not.toContain("BKIT_GH_TOKEN_INSTALL");
  });
});

describe("Group B templates — .vale.ini", () => {
  it(".vale.ini sets StylesPath, Packages and MinAlertLevel and enables Bkit on .agents/**", () => {
    const content = readTemplate(".vale.ini");
    expect(content).toContain("StylesPath");
    expect(content).toContain("Packages");
    expect(content).toContain("MinAlertLevel");
    expect(content).toMatch(/\[\.agents\/\*\*\]\nBasedOnStyles = Bkit/);
  });

  it("Vale template ships the Bkit style and .vale.ini names it", () => {
    const content = readTemplate(".vale.ini");
    expect(content).not.toMatch(/\bHouse\b/);
    expect(content).toMatch(/\[\.agents\/\*\*\]\nBasedOnStyles = Bkit/);
    expect(content).toMatch(/BasedOnStyles = .*\bBkit\b/);
    const styles = path.resolve(".bkit/templates/.vale/styles");
    expect(fs.readdirSync(styles)).toEqual(["Bkit"]);
    expect(fs.readdirSync(path.join(styles, "Bkit")).sort()).toEqual([
      "Filler.yml",
      "Hedging.yml",
      "LLMSlop.yml",
      "Verbose.yml",
    ]);
  });
});

// ---------------------------------------------------------------------------
// slop-scan.config.json — JSON deep-containment, NOT markers
// Eleven required rules must be present with enabled: true — the ten core
// built-ins plus the boundary/type-suppression plugin rule.
// ---------------------------------------------------------------------------

describe("slop-scan.config.json — required core rules (JSON deep-containment)", () => {
  const REQUIRED_RULES = [
    "comments.placeholder-comments",
    "structure.over-fragmentation",
    "structure.directory-fanout-hotspot",
    "structure.duplicate-function-signatures",
    "structure.barrel-density",
    "structure.pass-through-wrappers",
    "defensive.empty-catch",
    "defensive.error-swallowing",
    "defensive.error-obscuring",
    "defensive.async-noise",
    // Plugin rules (loaded via the `plugins.boundary` ref) — type-suppression flags
    // unsafe boundary casts + ts-suppression directives; gate-suppression flags skipped/
    // focused tests + blanket lint disables. Wiring asserted below.
    "boundary/type-suppression",
    "boundary/gate-suppression",
  ];

  it("template contains all 12 required rule keys", () => {
    const rules = slopTemplateRules();
    for (const key of REQUIRED_RULES) {
      expect(rules[key]).toBeDefined();
    }
  });

  it("all required rules have enabled: true", () => {
    const rules = slopTemplateRules();
    for (const key of REQUIRED_RULES) {
      expect(rules[key]?.enabled).toBe(true);
    }
  });

  it("comments.placeholder-comments has weight: 1.5", () => {
    const content = readTemplate("slop-scan.config.json");
    const data = JSON.parse(content) as {
      rules?: Record<string, { enabled?: boolean; weight?: number }>;
    };
    expect(data.rules?.["comments.placeholder-comments"]?.weight).toBe(1.5);
  });

  it("template has exactly 12 required rules (no extra bkit-mandated rules beyond the twelve)", () => {
    // This test documents the expected scope — if bkit adds a new required rule,
    // this test must be updated with the new rule's key.
    const templateRuleKeys = Object.keys(slopTemplateRules());
    expect(templateRuleKeys.length).toBe(REQUIRED_RULES.length);
  });

  it("wires the boundary plugin so boundary/type-suppression can load (#263)", () => {
    // The rule is plugin-provided: without the plugins ref slop-scan throws on
    // load ("plugin not loaded"), wedging lint:slop. Guard rule+plugin together.
    const content = readTemplate("slop-scan.config.json");
    const data = JSON.parse(content) as { plugins?: Record<string, string> };
    expect(data.plugins?.boundary).toBe("./scripts/slop/bkit-slop-type-suppression.mjs");
  });

  it("ignores git's own folder, which the base checkout of the slop delta never holds", () => {
    const data = JSON.parse(readTemplate("slop-scan.config.json")) as { ignores?: string[] };
    expect(data.ignores).toContain("**/.git/**");
  });
});

// ---------------------------------------------------------------------------
// .husky/pre-push and pre-commit are templates — no markers expected. They are
// full-file shell scripts the consumer owns.
// ---------------------------------------------------------------------------

describe("husky templates — no bkit markers in template content", () => {
  it(".husky/pre-push contains NO bkit:start/bkit:end markers", () => {
    const content = readTemplate(".husky/pre-push");
    expect(countMatches(content, /^# bkit:start$/m)).toBe(0);
    expect(countMatches(content, /^# bkit:end$/m)).toBe(0);
  });

  it(".husky/pre-commit contains NO bkit:start/bkit:end markers", () => {
    const content = readTemplate(".husky/pre-commit");
    expect(countMatches(content, /^# bkit:start$/m)).toBe(0);
    expect(countMatches(content, /^# bkit:end$/m)).toBe(0);
  });

  it(".husky/pre-push template still invokes pnpm at the script level", () => {
    const content = readTemplate(".husky/pre-push");
    expect(content).toContain("pnpm");
  });

  it(".husky/pre-commit template still invokes pnpm at the script level", () => {
    const content = readTemplate(".husky/pre-commit");
    expect(content).toContain("pnpm");
  });
});

// ---------------------------------------------------------------------------
// Root DETAILS workflow guidance
// ---------------------------------------------------------------------------

describe("DETAILS workflow guidance", () => {
  const REPO_ROOT = path.resolve(".");
  const readRepo = (rel: string) => fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
  const DETAILS = readRepo("DETAILS.md");

  it("the root DETAILS points small changes at /bkit-build", () => {
    expect(DETAILS).toContain("/bkit-build #N publish=false");
  });

  it("the root DETAILS carries the held handoff", () => {
    expect(DETAILS).toContain("Publish: held");
    expect(DETAILS).toContain("Docs: not synced");
    expect(DETAILS).toContain("/bkit-ship");
  });

  it("the root DETAILS carries the manual batch recipe with both limitations", () => {
    expect(DETAILS).toMatch(/batch recipe/i);
    expect(DETAILS).toMatch(/only the last (FID|feature)/i);
    expect(DETAILS).toMatch(/never batch migrations/i);
    expect(DETAILS).toMatch(/you own the push, the PR, the CI gate, the sweep and the docs sync/i);
  });
});
