// audits/repo/agent-wording.test.ts
//
// Text an agent reads tells it what to do. It never describes the agent as someone who gets
// around a check, fakes work or tampers with a record.
//
// Scans the agent-read markdown sources, the hook and engine sources, and the installed
// copies. Refuses "get around / get past" wordings, and "forged" / "smuggled" in engine
// sources. Each failure names `file:line`. It never reads `.bkit/instructions.md` as prose,
// because its `retired` blocks keep the old wording on purpose; the register is read only
// for the one retired rule id. It also refuses agent prompts that ask for a running record of
// reasoning.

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
    rel: `${CORE}/engine/commands/workflow/scrub-secrets.ts`,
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

/** True when the line matches every pattern. */
function matchesAll(line: string, ...patterns: RegExp[]): boolean {
  return patterns.every((p) => p.test(line));
}

/** The lines from the heading that matches `start` up to the next `## ` heading. */
function sectionText(lines: string[], start: RegExp): string {
  const at = lines.findIndex((l) => start.test(l));
  const rest = at < 0 ? [] : lines.slice(at + 1);
  const end = rest.findIndex((l) => /^## /.test(l));
  return (end < 0 ? rest : rest.slice(0, end)).join("\n");
}

/** Wording that asks an agent for a running record of its reasoning. */
const REASONING_RECORD: RegExp[] = [
  /\bReAct\b/,
  /^#{1,6} Reason\s*$/,
  /\b(record|keep|log)\b.*\b(every|each|all) hypothes[ie]s\b/i,
  /\brunning record\b/i,
];

function reasoningRecordHits(sources: Source[]): string[] {
  return REASONING_RECORD.flatMap((p) => findHits(sources, p));
}

describe("agent prompts ask for evidence, not reasoning", () => {
  const PR = `${CORE}/prompts`;
  const DIAGNOSE = `${PR}/bkit-debug-failure-diagnose.md`;

  it("agent prompts ask for checks and evidence, not a running record of reasoning", () => {
    const refused = [
      "[Append-only ReAct blocks, one per hypothesis.]",
      "#### Reason",
      "11. Record every hypothesis in **Create**, dismissed ones included:",
      "Keep a running record as you go.",
    ];
    expect(reasoningRecordHits([{ rel: "refused.md", lines: refused }])).toHaveLength(
      refused.length,
    );
    const prompts = mdIn(PR).map((rel) => ({ rel, lines: readLines(rel) }));
    expect(prompts.map((s) => s.rel)).toContain(DIAGNOSE);
    expect(reasoningRecordHits(prompts)).toEqual([]);

    const diagnose = readLines(DIAGNOSE);
    expect(diagnose.filter((l) => /^## /.test(l)).at(-1)).toBe("## Causes Checked");
    const report = sectionText(diagnose, /^## Causes Checked$/);
    expect(report).toMatch(/^### Cause \{N\}/m);
    for (const heading of ["Check", "Evidence", "Result"]) {
      expect(report).toMatch(new RegExp(`^#### ${heading}$`, "m"));
    }
    const process = diagnose.slice(
      diagnose.indexOf("**Process:**"),
      diagnose.indexOf("**Output format:**"),
    );
    expect(process.join("\n")).toMatch(/inconclusive/i);
    expect(diagnose.join("\n")).not.toContain("`Hypotheses`");
  });

  it("a short explanation of a verdict is allowed", () => {
    const allowed = [
      "## Mode Reasoning",
      "## Verdict Reasoning",
      "Record a one-line reason in `Mode Reasoning`.",
      "Refuted hypotheses must remain. Do not delete them.",
    ];
    expect(reasoningRecordHits([{ rel: "allowed.md", lines: allowed }])).toEqual([]);
    const diagnose = readLines(DIAGNOSE);
    expect(diagnose).toContain("## Mode Reasoning");
    expect(reasoningRecordHits([{ rel: DIAGNOSE, lines: diagnose }])).toEqual([]);
  });
});

describe("design and plan sources follow the Decision order", () => {
  const WF = `${CORE}/workflows`;
  const PR = `${CORE}/prompts`;
  const read = (rel: string): string[] => readLines(rel);
  /** Process and template lines: the carried `**Rules:**` bullets (`- **Label:**`) are left out. */
  const own = (rel: string): string[] => read(rel).filter((l) => !l.startsWith("- **"));
  const both = (l: string, ...p: RegExp[]): boolean => matchesAll(l, ...p);

  it("design prompts name the Decision order step and goal", () => {
    for (const name of [
      "bkit-design-brainstorm-ideate-1",
      "bkit-design-brainstorm-ideate-2",
      "bkit-design-brainstorm-ideate-3",
      "bkit-design-generate",
    ]) {
      const lines = own(`${PR}/${name}.md`);
      expect(
        lines.some((l) => both(l, /recommend/i, /\bstep\b/i, /\bgoal\b/i)),
        `${name}: a recommendation line names the deciding step and goal`,
      ).toBe(true);
    }
    for (const name of [
      "bkit-design-brainstorm-ideate-1",
      "bkit-design-brainstorm-ideate-3",
      "bkit-design-generate",
    ]) {
      expect(read(`${PR}/${name}.md`).join("\n"), `${name} reads related decisions`).toContain(
        "related-decisions.md",
      );
    }
    const generate = own(`${PR}/bkit-design-generate.md`);
    expect(
      generate.some((l) => both(l, /`Decisions`/, /\bstep\b/i)),
      "design-generate names the step in Decisions",
    ).toBe(true);
    expect(
      generate.some((l) => both(l, /Risks & Open Questions/, /contrary|against/i, /\bgoal/i)),
      "a pick against a goal goes to Risks & Open Questions",
    ).toBe(true);
    expect(
      generate.some((l) => both(l, /Risks & Open Questions/, /assumed/i, /overrid/i)),
      "an overridden assumed answer goes to Risks & Open Questions",
    ).toBe(true);
    expect(
      own(`${PR}/bkit-design-review-1.md`).some((l) => both(l, /prior[- ]art/i, /\bgoals?\b/i)),
      "prior-art preference stays inside the order and never decides against a goal",
    ).toBe(true);
  });

  it("plan prompts and template name the Decision order step and goal", () => {
    const template = read(`${CORE}/docs/templates/bkit-plan.md`);
    const alternatives = sectionText(template, /^## Alternative Approaches & Recommendations/);
    expect(alternatives.length, "the template has the alternatives section").toBeGreaterThan(0);
    expect(alternatives, "the alternatives placeholder names the deciding step and goal").toMatch(
      /step[\s\S]*goal|goal[\s\S]*step/i,
    );
    expect(
      own(`${PR}/bkit-plan-generate.md`).some((l) =>
        both(l, /alternative|recommend/i, /\bstep\b/i),
      ),
      "plan-generate recommendations name the step",
    ).toBe(true);
    expect(
      own(`${PR}/bkit-plan-generate.md`).some((l) =>
        both(l, /\bgoal/i, /(?:stay|stays|leave|left)[^\n]*open|open question/i),
      ),
      "a choice against a goal stays open",
    ).toBe(true);
    expect(
      own(`${PR}/bkit-plan-update.md`).some((l) => /Decision order/.test(l)),
      "plan-update settles optional and conflicting choices by the order",
    ).toBe(true);
    const review = own(`${PR}/bkit-plan-review-1.md`);
    expect(review.join("\n")).toContain("related-decisions.md");
    const departures = review.filter((l) => /depart/i.test(l));
    expect(departures.some((l) => both(l, /\bkey\b/i, /not itself a finding|not a finding/i))).toBe(
      true,
    );
    expect(departures.some((l) => both(l, /CRITICAL/, /\bkey\b/i))).toBe(true);
    expect(
      departures.some((l) => both(l, /open question/i, /owner/i, /recorded-decision/i)),
      "an owner or recorded-decision departure needs an open question",
    ).toBe(true);
  });

  it("no source keeps a competing tie-break", () => {
    const rels = [
      ...mdIn(WF),
      ...mdIn(PR),
      ...mdIn(`${CORE}/docs/templates`),
      ...mdIn(`${CORE}/.bkit`),
    ];
    const sources: Source[] = rels.map((rel) => ({ rel, lines: read(rel) }));
    // The register keeps earlier wordings in `retired` blocks on purpose; every other line counts.
    const register = fs
      .readFileSync(path.join(REPO_ROOT, ".bkit/instructions.md"), "utf-8")
      .replace(/^```retired\n[\s\S]*?^```$/gm, (block) => block.replace(/[^\n]/g, ""));
    sources.push({ rel: ".bkit/instructions.md", lines: register.split("\n") });
    const hits = findHits(sources, /\bpicking the stronger side\b|\bon (?:its )?merits?\b/i);
    expect(hits).toEqual([]);
    // Design and plan sources are in the scan.
    for (const name of ["bkit-design-generate", "bkit-design-update", "bkit-plan-update"]) {
      expect(rels).toContain(`${PR}/${name}.md`);
    }
  });
});

describe("debug readers and the ledger corrector respect owner decisions", () => {
  const PR = `${CORE}/prompts`;
  const read = (rel: string): string[] => readLines(rel);
  /** Process and template lines: the carried `**Rules:**` bullets (`- **Label:**`) are left out. */
  const own = (rel: string): string[] => read(rel).filter((l) => !l.startsWith("- **"));
  const both = (l: string, ...p: RegExp[]): boolean => matchesAll(l, ...p);

  it("the decisions corrector leaves owner rows to the owner", () => {
    const lines = own(`${PR}/bkit-utility-update-decisions.md`);
    expect(
      lines.some((l) => both(l, /\bowner\b/i, /\bLeft\b/, /evidence/i)),
      "a contradicted owner row goes under Left with its evidence",
    ).toBe(true);
    expect(
      lines.some((l) => both(l, /legacy|accepted[- ]by[- ]owner/i, /\bowner\b/i)),
      "a legacy owner rationale counts as an owner row",
    ).toBe(true);
    expect(
      lines.some((l) =>
        both(l, /\bowner\b/i, /never|no |not |leave|without/i, /rewrit|correct|append/i),
      ),
      "no status, summary or locator correction rewrites an owner row",
    ).toBe(true);
    expect(
      lines.some((l) => both(l, /--agent=bkit-utility-update-decisions/, /\bAdd\b/)),
      "the corrector's invocation names its agent, so its rows are stamped decided.by agent",
    ).toBe(true);
  });

  it("the decisions corrector reports a stale owner decision as a finding and writes nothing", () => {
    const lines = own(`${PR}/bkit-utility-update-decisions.md`);
    expect(
      lines.some((l) => both(l, /\bowner\b/i, /looks stale/i, /finding/i)),
      "an owner row that looks stale is reported as a finding for the owner, with nothing written",
    ).toBe(true);
  });

  it("debug diagnosis reads decisions and remediation names decision provenance", () => {
    const diagnose = own(`${PR}/bkit-debug-failure-diagnose.md`);
    expect(
      diagnose.some((l) => both(l, /ledgers query --ledger=decisions/)),
      "diagnosis queries the decisions ledger beside knowledge",
    ).toBe(true);
    expect(
      diagnose.some((l) => both(l, /decision/i, /pointer/i)),
      "decision rows are strong pointers",
    ).toBe(true);
    expect(
      diagnose.some((l) => both(l, /decision/i, /depart|overturn|contradict/i, /evidence/i)),
      "a departure from a decision row names its evidence",
    ).toBe(true);
    const remediate = own(`${PR}/bkit-debug-failure-remediate.md`);
    expect(
      remediate.some((l) => both(l, /docs\/decisions\.jsonl/, /--step/, /--goal/)),
      "the decision append carries the deciding step and goal",
    ).toBe(true);
    expect(
      remediate.some((l) => both(l, /depart\w* from a recorded decision/i, /open/i)),
      "a departure from a recorded decision stays open",
    ).toBe(true);
  });
});
