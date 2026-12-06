// audits/repo/agent-wording.test.ts
//
// Text an agent reads tells it what to do. It never describes the agent as someone who gets
// around a check, fakes work or tampers with a record.
//
// Scans the agent-read markdown sources, the hook and engine sources, and the installed
// copies. Refuses "get around / get past" wordings, and "forged" / "smuggled" in engine
// sources. Each failure names `file:line`. It never reads `.bkit/instructions.md` as prose,
// because its `retired` blocks keep the old wording on purpose; the register is read only
// for the one retired rule id.

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";
import { HOOK_SOURCES } from "../../tools/instructions-sources";

const REPO_ROOT = path.resolve(__dirname, "../../../../..");
const CORE = ".bkit/core";

interface Source {
  rel: string;
  lines: string[];
}

function readLines(rel: string, from?: string, to?: string): string[] {
  const all = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8").split("\n");
  if (!from || !to) return all;
  // Keep line numbers: lines outside the block become empty strings.
  let inside = false;
  return all.map((line) => {
    if (line.includes(from)) {
      inside = true;
      return line;
    }
    if (line.includes(to)) {
      inside = false;
      return line;
    }
    return inside ? line : "";
  });
}

function mdIn(dir: string): string[] {
  const abs = path.join(REPO_ROOT, dir);
  if (!fs.existsSync(abs)) return [];
  return fs
    .readdirSync(abs)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => `${dir}/${f}`);
}

/** The agent-read markdown sources, with the rules file cut to its managed block. */
function markdownSources(): Source[] {
  const out: Source[] = [];
  const rulesRel = `${CORE}/.agents/rules.md`;
  out.push({
    rel: rulesRel,
    lines: readLines(rulesRel, "<!-- bkit:start -->", "<!-- bkit:end -->"),
  });
  const rest = [
    ...mdIn(`${CORE}/.agents`).filter((r) => r !== rulesRel),
    `${CORE}/AGENTS.md`,
    ...mdIn(`${CORE}/prompts`),
    ...mdIn(`${CORE}/workflows`),
    ...mdIn(`${CORE}/.bkit`),
    ...mdIn(`${CORE}/docs/templates`),
  ];
  for (const rel of rest) {
    if (fs.existsSync(path.join(REPO_ROOT, rel))) out.push({ rel, lines: readLines(rel) });
  }
  return out;
}

function bkitDocSources(): Source[] {
  return mdIn(`${CORE}/.bkit`).map((rel) => ({ rel, lines: readLines(rel) }));
}

// A hit is exempt when its file matches and its line matches `line`. Each entry says why.
interface Exemption {
  rel: string;
  line: RegExp;
  why: string;
}

function findHits(sources: Source[], pattern: RegExp, exempt: Exemption[] = []): string[] {
  const hits: string[] = [];
  for (const { rel, lines } of sources) {
    lines.forEach((text, i) => {
      if (!pattern.test(text)) return;
      if (exempt.some((e) => e.rel === rel && e.line.test(text))) return;
      hits.push(`${rel}:${i + 1}: ${text.trim().slice(0, 140)}`);
    });
  }
  return hits;
}

const GET_AROUND_EXEMPT: Exemption[] = [
  {
    rel: `${CORE}/docs/templates/bkit-audit-usability.md`,
    line: /\bget past\b/i,
    why: "users get past a blocked task: the sentence is about a user's progress, not an agent dodging a check",
  },
];

const TAMPER_EXEMPT: Exemption[] = [
  {
    rel: `${CORE}/.bkit/workflows.md`,
    line: /tamper caveat/i,
    why: "names a topic of the project's security document, about outside parties",
  },
];

/** Every file under `dir` (relative to the repo root) with one of `exts`, sorted. */
function filesUnder(dir: string, exts: string[], skip: (rel: string) => boolean): string[] {
  const abs = path.join(REPO_ROOT, dir);
  if (!fs.existsSync(abs)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    const rel = `${dir}/${entry.name}`;
    if (skip(rel)) continue;
    if (entry.isDirectory()) out.push(...filesUnder(rel, exts, skip));
    else if (exts.some((e) => entry.name.endsWith(e))) out.push(rel);
  }
  return out.sort();
}

const NOT_SOURCE = (rel: string): boolean =>
  /\.test\.ts$/.test(rel) || /(^|\/)(__fixtures__|__snapshots__|node_modules)(\/|$)/.test(rel);

/** The hook and engine sources: hook files, the `HOOK_SOURCES` list, and engine TypeScript. */
function hookAndEngineSources(): Source[] {
  const rels = new Set<string>([
    ...filesUnder(`${CORE}/hooks`, [".js"], NOT_SOURCE),
    ...HOOK_SOURCES,
    ...filesUnder(`${CORE}/engine`, [".ts"], NOT_SOURCE),
  ]);
  return [...rels]
    .filter((rel) => fs.existsSync(path.join(REPO_ROOT, rel)))
    .sort()
    .map((rel) => ({ rel, lines: readLines(rel) }));
}

const HOOK_GET_AROUND_EXEMPT: Exemption[] = [
  {
    rel: `${CORE}/engine/install/cloud-env.ts`,
    line: /\bgets past a host\b/i,
    why: "a Codex network setting gets past a host: the sentence is about a setting, not an agent dodging a check",
  },
];

const UNTRUSTED_FENCE_EXEMPT: Exemption[] = [
  {
    rel: `${CORE}/engine/commands/workflow/context.ts`,
    line: /forged|smuggl/i,
    why: "untrusted-content fence text, about injected input",
  },
  {
    rel: `${CORE}/engine/commands/workflow/summary.ts`,
    line: /forged|smuggl/i,
    why: "untrusted-content fence text, about injected input",
  },
];

/** The installed copies this checkout carries, with the rules file cut to its managed block. */
function installedSources(): Source[] {
  const out: Source[] = [
    {
      rel: ".agents/rules.md",
      lines: readLines(".agents/rules.md", "<!-- bkit:start -->", "<!-- bkit:end -->"),
    },
  ];
  const dirs = [
    ".agents/plugins/bkit",
    ".claude/agents",
    ".claude/commands",
    ".claude/hooks",
    ".codex/agents",
    ".codex/hooks",
    ".cursor/agents",
    ".cursor/hooks",
    ".opencode/agents",
    ".opencode/commands",
    ".opencode/plugin",
  ];
  const files = [
    ...dirs.flatMap((d) => filesUnder(d, [".md", ".js", ".cjs", ".toml", ".mdc"], NOT_SOURCE)),
    ".bkit/authoring.md",
    ".bkit/jsonl.md",
    ".bkit/workflows.md",
  ];
  for (const rel of files) out.push({ rel, lines: readLines(rel) });
  return out;
}

describe("agent wording", () => {
  it("markdown sources never say an agent gets around or past a check", () => {
    const hits = findHits(markdownSources(), /\bget(s|ting)? (around|past)\b/i, GET_AROUND_EXEMPT);
    expect(hits).toEqual([]);
  });

  it("the Edit tools rule still keeps file edits on the edit and write tools", () => {
    const rules = markdownSources().find((s) => s.rel === `${CORE}/.agents/rules.md`)!;
    const bullet = rules.lines.find((l) => l.startsWith("- **Edit tools:**"));
    expect(bullet).toBeDefined();
    expect(bullet).toContain(
      "edit and write tools, not shell commands, so pre-edit gates see every change",
    );
    expect(bullet).toContain("files generated by scripts");
    expect(bullet).toContain("bulk mechanical rewrites");
    expect(bullet).toContain("appending a log line to your own step output file with `>>`");
  });

  it("markdown sources never call inline subagent work fake or not compliance", () => {
    const hits = findHits(markdownSources(), /\bfake subagents?\b|\bnot compliance\b/i);
    expect(hits).toEqual([]);
  });

  it("the instructions register names no rule, clause or tag no-fake-subagents", () => {
    const hits = findHits(
      [{ rel: ".bkit/instructions.md", lines: readLines(".bkit/instructions.md") }],
      /no-fake-subagents/,
    );
    expect(hits).toEqual([]);
  });

  it("markdown sources never say recovery bypasses a gate", () => {
    const hits = findHits(markdownSources(), /\bbypass(es|ing)? (a |the )?(pre-edit )?gates?\b/i);
    expect(hits).toEqual([]);
  });

  it("bkit docs never call an agent's action faked, fabricated or tampered", () => {
    const hits = [/\bfakes the owner/i, /\bfabricat\w*/i, /\btamper\w*/i].flatMap((p) =>
      findHits(bkitDocSources(), p, TAMPER_EXEMPT),
    );
    expect(hits).toEqual([]);
  });

  it("hook and engine sources never say an agent gets around or past a check", () => {
    const hits = findHits(
      hookAndEngineSources(),
      /\bget(s|ting)? (around|past)\b/i,
      HOOK_GET_AROUND_EXEMPT,
    );
    expect(hits).toEqual([]);
  });

  it("engine sources never call a refused input forged or smuggled", () => {
    const engine = hookAndEngineSources().filter((s) => s.rel.startsWith(`${CORE}/engine/`));
    const hits = [/\bforged\b/i, /\bsmuggl\w*/i].flatMap((p) =>
      findHits(engine, p, UNTRUSTED_FENCE_EXEMPT),
    );
    expect(hits).toEqual([]);
  });

  it("installed copies in this checkout carry none of the swept phrases", () => {
    const patterns = [
      /\bget(s|ting)? (around|past)\b/i,
      /\bfake subagents?\b|\bnot compliance\b/i,
      /\bbypass(es|ing)? (a |the )?(pre-edit )?gates?\b/i,
      /\bfakes the owner/i,
    ];
    const sources = installedSources();
    const hits = patterns.flatMap((p) => findHits(sources, p, GET_AROUND_EXEMPT));
    expect(hits).toEqual([]);
  });
});
