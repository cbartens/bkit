// audits/templates/template-path-refs.test.ts — no workflow, prompt or shared clause names a template file.
//
// Templates are the consumer's once installed: they rename, delete or rewrite
// them (a CI workflow, a hook, a lint config, a helper script). A workflow step
// that reads or runs one by path breaks the day the consumer does, so the
// mechanics a workflow needs live in `bkit <noun> <verb>` commands instead, and
// settings come from `package.json` `bkit`. The forbidden names come from every
// file in the templates folder, so a new template is covered without editing this
// test. Names a written payload file also carries (settings.json, hooks.json) stay
// ordinary prose.

import * as fs from "node:fs";
import * as path from "node:path";

import { describe, expect, it } from "vitest";

import { listFilesRecursive, remapTemplateDest } from "../../install/template-copies";
import { getCoreRoot, getSharedRoot, getTemplatesRoot } from "../../shared/package-roots";
import { parseInstructions } from "../../tools/instructions";

const repo = path.resolve(__dirname, "../../../../..");

const listDir = (dir: string) => (fs.existsSync(dir) ? fs.readdirSync(dir) : []);

/** Every file the templates folder ships, at its consumer path, `/`-separated. */
function shippedPaths(): string[] {
  const root = getTemplatesRoot();
  return listFilesRecursive(root).map((abs) =>
    remapTemplateDest(path.relative(root, abs)).split(path.sep).join("/"),
  );
}

/** Package-only subtrees under `core/` that never land in a consumer repo. */
const CORE_PACKAGE_ONLY = new Set(["engine", "workflows", "prompts", ".bkit", "hooks"]);

/** Every payload file install can write, at its consumer path, `/`-separated. */
function payloadPaths(): string[] {
  const out: string[] = [];
  for (const [root, skipTop] of [
    [getSharedRoot(), new Set<string>()],
    [getCoreRoot(), CORE_PACKAGE_ONLY],
  ] as const) {
    if (!fs.existsSync(root)) continue;
    for (const abs of listFilesRecursive(root)) {
      const rel = path.relative(root, abs);
      const top = rel.split(path.sep)[0]!;
      if (rel.split(path.sep).length > 1 && skipTop.has(top)) continue;
      out.push(remapTemplateDest(rel).split(path.sep).join("/"));
    }
  }
  return out;
}

/**
 * The ten project documents ship as starters under `docs/`. They are the project's documents
 * once copied, so a prompt or rule may name them (and their file names) in a qualified read
 * (applicability, equivalents, warn and continue); `#864 — qualified project document reads`
 * below checks the qualification. Executable and configuration templates stay forbidden.
 */
const PROJECT_DOC_NAMES: ReadonlySet<string> = new Set(
  [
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
  ].flatMap((topic) => [`docs/${topic}.md`, `${topic}.md`]),
);

/**
 * Destinations of `.bkit/templates.md` § Contract rows that copy one sample file to a path
 * with another name (`prettierignore.example` → `.prettierignore`).
 */
function renamedDestinations(): string[] {
  const doc = fs.readFileSync(path.join(getCoreRoot(), ".bkit", "templates.md"), "utf-8");
  const section = doc.slice(doc.indexOf("## Contract"));
  const start = section.indexOf("\n| ");
  const table = section.slice(start, section.indexOf("\n\n", start));
  const single = (cell: string) => {
    const paths = [...cell.matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
    return paths.length === 1 ? paths[0]! : null;
  };
  return table
    .split("\n")
    .slice(3)
    .map((row) => row.split("|").map((cell) => cell.trim()))
    .flatMap(([, , copyFrom = "", to = ""]) => {
      const from = single(copyFrom);
      const dest = single(to);
      if (!from?.startsWith(".bkit/templates/") || from.endsWith("/") || !dest) return [];
      return path.posix.basename(from) === path.posix.basename(dest) ? [] : [dest];
    });
}

/**
 * Literal strings that name a template path:
 * - every template's full path (`.github/workflows/bkit-ci.yml`, `docs/capabilities.md`);
 * - every Contract destination whose name differs from its sample's (`.prettierignore`);
 * - every top-level folder holding only templates, with its slash (`.husky/`, `scripts/`);
 * - every template file name with an extension that no owned file shares (`bkit-ci.yml`);
 *   a bare word like `pre-commit` is ordinary prose, and `settings.json` is also an owned file.
 */
function forbiddenNames(): string[] {
  const templates = shippedPaths();
  const owned = payloadPaths();
  const topFolders = [
    ...new Set(templates.filter((rel) => rel.includes("/")).map((rel) => rel.split("/")[0]!)),
  ].filter((top) => !owned.some((rel) => rel.startsWith(`${top}/`)));
  const ownedNames = new Set(owned.map((rel) => path.posix.basename(rel)));
  const fileNames = templates
    .map((rel) => path.posix.basename(rel))
    .filter((name) => name.slice(1).includes(".") && !ownedNames.has(name));
  return [
    ...new Set([
      ...templates,
      ...renamedDestinations(),
      ...topFolders.map((top) => `${top}/`),
      ...fileNames,
    ]),
  ].filter((name) => !PROJECT_DOC_NAMES.has(name));
}

/**
 * Lines allowed to name a template path, per file. Each needs a reason, and stays narrow:
 * `text` is an excerpt of the line, and it clears only the template names inside `text`.
 */
const ALLOWED: Array<{ file: string; text: string; why: string }> = [
  {
    file: ".bkit/core/prompts/bkit-design-review-1.md",
    text: "through the language server when one is configured, and `docs/capabilities.md` when present",
    why: "an optional read: the prior-art search uses the capability map only when the consumer adopted the graphify template, and treats an empty result as inconclusive",
  },
  ...[
    "bkit-build-challenge-1",
    "bkit-build-challenge-2",
    "bkit-build-plan-gaps-remediate",
    "bkit-build-plan-tasks",
    "bkit-build-plan-tests",
    "bkit-build-plan-verify",
    "bkit-debug-failure-diagnose",
    "bkit-debug-failure-remediate",
    "bkit-debug-failure-reproduce",
    "bkit-debug-failure-soak",
    "bkit-design-review-1",
    "bkit-design-spike",
    "bkit-plan-generate",
    "bkit-plan-review-2",
  ].map((name) => ({
    file: `.bkit/core/prompts/${name}.md`,
    text: "For capability lookups, also check `docs/capabilities.md` when present.",
    why: "the `**Rules:**` block copy of the Language server first rule: an optional read, used only when the consumer adopted the graphify template",
  })),
];

/** True when `line` is covered by an allowed text that itself names `name`. */
function isAllowedLine(allowed: string[], name: string, line: string): boolean {
  return allowed.some((a) => a.includes(name) && line.includes(a));
}

function corpus(): Array<{ file: string; text: string }> {
  const dirs = [
    path.join(repo, ".bkit", "core", "workflows"),
    path.join(repo, ".bkit", "core", "prompts"),
  ];
  const files = dirs.flatMap((d) =>
    listDir(d)
      .filter((f) => f.endsWith(".md"))
      .map((f) => path.join(d, f)),
  );
  const store = path.join(".bkit", "instructions.md");
  const clauses = parseInstructions(fs.readFileSync(path.join(repo, store), "utf-8")).clauses;
  return [
    ...files.map((f) => ({ file: path.relative(repo, f), text: fs.readFileSync(f, "utf-8") })),
    { file: store, text: clauses.flatMap((c) => c.texts).join("\n") },
  ];
}

describe("no workflow or prompt names a template path", () => {
  it("derives the forbidden list from every template file", () => {
    const names = forbiddenNames();
    const templates = shippedPaths();
    expect(templates.length).toBeGreaterThan(0);
    for (const rel of templates.filter((t) => !PROJECT_DOC_NAMES.has(t))) {
      expect(names, rel).toContain(rel);
    }
    for (const rel of [
      "prettierignore.example",
      "lintstagedrc.example.json",
      ".cursor/Dockerfile",
      ".serena/project.yml",
      ".graphifyignore",
      "docs/capabilities.md",
      ".github/renovate.json5",
      ".github/dependabot.yml",
      "context/bkit-vercel.md",
      "scripts/slop/bkit-slop-type-suppression.mjs",
    ]) {
      expect(names, rel).toContain(rel);
    }
    expect(names).toContain(".prettierignore");
    expect(names).toContain(".lintstagedrc.json");
    expect(names).toContain("bkit-ci.yml");
    expect(names).toContain("bkit-renovate.yml");
    expect(names).toContain(".husky/");
    expect(names).toContain("scripts/");
    expect(names).not.toContain("settings.json");
    expect(names).not.toContain("pre-commit");
  });

  it("every allowance still matches a line in its file", () => {
    for (const { file, text } of ALLOWED) {
      expect(fs.readFileSync(path.join(repo, file), "utf-8"), file).toContain(text);
    }
  });

  it("reads every workflow and prompt", () => {
    const files = corpus().map((c) => c.file);
    expect(
      files.filter((f) => f.startsWith(path.join(".bkit", "core", "workflows"))).length,
    ).toBeGreaterThanOrEqual(6);
    expect(
      files.filter((f) => f.startsWith(path.join(".bkit", "core", "prompts"))).length,
    ).toBeGreaterThan(10);
  });

  it.each(corpus())("$file names no template path", ({ file, text }) => {
    const allowed = ALLOWED.filter((a) => a.file === file).map((a) => a.text);
    const hits = forbiddenNames().flatMap((name) =>
      text
        .split("\n")
        .map((line, i) => ({ line, n: i + 1 }))
        .filter(({ line }) => line.includes(name))
        .filter(({ line }) => !isAllowedLine(allowed, name, line))
        .map(({ line, n }) => `${n}: ${name} — ${line.trim().slice(0, 120)}`),
    );
    expect(hits).toEqual([]);
  });
});

describe("#864 — qualified project document reads", () => {
  const DOC_TOPICS = [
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
  const docPaths = DOC_TOPICS.map((t) => `docs/${t}.md`);

  /** True when the paragraph around a doc mention states applicability and warn-and-continue. */
  const qualified = (paragraph: string): boolean =>
    /\b(when|if)\b[^.]*\b(present|exists|adopted|applies|applicable|relevant|touch)/i.test(
      paragraph,
    ) && /warn/i.test(paragraph);

  function unqualifiedMentions(): string[] {
    return corpus().flatMap(({ file, text }) =>
      text
        .split(/\n\s*\n/)
        .filter((paragraph) => docPaths.some((doc) => paragraph.includes(doc)))
        .filter((paragraph) => !qualified(paragraph))
        .map((paragraph) => `${file}: ${paragraph.trim().slice(0, 100)}`),
    );
  }

  it("allows qualified project document reads and rejects mandatory template dependencies", () => {
    const names = forbiddenNames();
    // The ten starters are project documents now: a named, qualified read is allowed.
    for (const doc of docPaths) expect(names, doc).not.toContain(doc);
    // Executable and configuration templates stay forbidden dependencies.
    for (const rel of [".husky/", "scripts/", "bkit-ci.yml", ".graphifyignore"]) {
      expect(names, rel).toContain(rel);
    }

    // The qualification rule itself.
    expect(
      qualified(
        "Read `docs/testing.md` when present and the step touches tests; warn and continue if it is missing.",
      ),
    ).toBe(true);
    expect(qualified("Read `docs/testing.md` first.")).toBe(false);

    const unqualified = unqualifiedMentions();
    expect(unqualified).toEqual([]);
  });
});
