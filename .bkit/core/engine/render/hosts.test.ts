// render/hosts.test.ts — the Codex host's two renderers.
//
// Codex's agent format is TOML, not markdown-with-frontmatter: the TOML parses as intended,
// and each workflow skill carries the frontmatter Codex reads.

import { describe, expect, it, vi } from "vitest";
import {
  applyAntigravityPrompt,
  applyEffortRemap,
  applyCodexAgent,
  clampOpencodeVariant,
  escapeTomlMultiline,
  applyT1,
  applyT2,
  applyT3,
  applyOpencodeAgent,
  opencodeToolsBlock,
  applyOpencodeCommand,
  applyOpencodeToolRewrites,
  applyAntigravitySkill,
  applyAntigravityToolRewrites,
  antigravityToolsBlock,
  OPENCODE_SESSION_PROMPT_ANCHOR,
  parseFrontmatter,
  rewritePromptFrontmatter,
} from "./hosts";
import {
  buildAntigravityModelLookup,
  buildOpencodeModelLookup,
  formatModelPin,
  parseEffortMap,
  parseModelLookup,
  parseModelLookupForColumn,
} from "./models";
import { applyCodexSkill } from "../install/modules/codex";
import * as fs from "node:fs";
import * as path from "node:path";
import { DEFAULT_ISSUE_TRACKER } from "../install/manifest";
import { substituteWorkflow } from "./trackers";
import { stampManagedVersion } from "../install/version-file";
import { getBkitDocsRoot } from "../shared/package-roots";

const effortMap = parseEffortMap(path.join(getBkitDocsRoot(), "prompts.md"));

it("renders column-zero skill read examples and scoped read instructions for every build writer", () => {
  const writers = [
    "bkit-build-plan-tests",
    "bkit-build-plan-tasks",
    "bkit-build-plan-gaps-remediate",
  ];
  const models = new Map(writers.map((name) => [name, "gpt-6-astra"]));
  for (const name of writers) {
    const source = fs.readFileSync(path.resolve(__dirname, "../../prompts", `${name}.md`), "utf-8");
    const rendered = [
      applyEffortRemap(substituteWorkflow(source, "github").output, effortMap, "claude"),
      applyT3(source, models, effortMap),
      applyCodexAgent(source, models, effortMap),
      applyOpencodeAgent(source, models, effortMap),
      applyAntigravityPrompt(source, models, effortMap),
    ];
    for (const text of rendered) {
      const unescaped = text.replace(/\\"/g, '"');
      // The output example shows the literal line at column zero with a backticked path.
      expect(unescaped, `${name} column-zero example`).toMatch(/^SKILL — read: `[^`\n]+`/m);
      // Read scope: only open tasks' skills, read before edits, never run scripts, one linked file.
      expect(unescaped, `${name} open tasks`).toMatch(/open task/i);
      expect(unescaped, `${name} before edits`).toMatch(/before (?:any )?(?:edit|coding|writing)/i);
      expect(unescaped, `${name} no scripts`).toMatch(
        /(?:never|not) (?:execute|run)[^\n]*script|scripts?[^\n]*(?:never|not) (?:executed|run)/i,
      );
      expect(unescaped, `${name} one linked file`).toMatch(/at most one[^\n]*linked/i);
      // A fresh invocation re-reads every briefed skill, even one an earlier invocation logged.
      expect(unescaped, `${name} re-read in each invocation`).toMatch(
        /before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged/i,
      );
      expect(unescaped, `${name} one log line per path per invocation`).toMatch(
        /one line per path per invocation/i,
      );
      expect(unescaped, `${name} no skip-if-logged`).not.toMatch(
        /skip[^\n]*(?:already|earlier)[^\n]*(?:logged|read)/i,
      );
    }
  }
  const remediation = fs.readFileSync(
    path.resolve(__dirname, "../../prompts", "bkit-build-plan-gaps-remediate.md"),
    "utf-8",
  );
  const rendered = [
    applyEffortRemap(substituteWorkflow(remediation, "github").output, effortMap, "claude"),
    applyT3(remediation, models, effortMap),
    applyCodexAgent(remediation, models, effortMap),
    applyOpencodeAgent(remediation, models, effortMap),
    applyAntigravityPrompt(remediation, models, effortMap),
  ];
  for (const text of rendered) {
    expect(text).toMatch(/gap's group|group of the gap|the gap's `?group/i);
    expect(text).toMatch(/earlier remediation rounds?/i);
    expect(text).toMatch(/read those paths even when earlier remediation rounds logged them/i);
  }
});

it("renders build skill-mapping and SKILL — read instructions across all five hosts", () => {
  const names = [
    "bkit-build-install-skills",
    "bkit-build-plan-tests",
    "bkit-build-plan-tasks",
    "bkit-build-plan-gaps-remediate",
  ];
  const models = new Map(names.map((name) => [name, "gpt-6-astra"]));
  for (const name of names) {
    const source = fs.readFileSync(path.resolve(__dirname, "../../prompts", `${name}.md`), "utf-8");
    const rendered = [
      applyEffortRemap(substituteWorkflow(source, "github").output, effortMap, "claude"),
      applyT3(source, models, effortMap),
      applyCodexAgent(source, models, effortMap),
      applyOpencodeAgent(source, models, effortMap),
      applyAntigravityPrompt(source, models, effortMap),
    ];
    const required = new Map([
      ["bkit-build-install-skills", ["## Skills by Group"]],
      ...names
        .slice(1)
        .map((key): [string, string[]] => [key, ["Skills to read", "SKILL — read:"]]),
    ]);
    for (const text of rendered)
      for (const instruction of required.get(name)!) expect(text).toContain(instruction);
  }
});
const lookup = new Map([["a", "gpt-6.3-astra"]]);
const md = (fm: string, body = "Body.") => `---\n${fm}\n---\n${body}\n`;

function verifierModelPin(pin: string | undefined, host: string): string {
  if (pin === undefined) throw new Error(`Missing verifier model pin for ${host}`);
  return pin;
}

function disabledCandidateVerifiers() {
  const source = fs.readFileSync(
    path.resolve(__dirname, "../../prompts/bkit-build-plan-verify.md"),
    "utf-8",
  );
  const catalog = path.join(getBkitDocsRoot(), "prompts.md");
  const claude = parseModelLookupForColumn(catalog, "Anthropic");
  const cursor = parseModelLookup(catalog);
  const codex = buildOpencodeModelLookup(catalog, "openai");
  const opencode = buildOpencodeModelLookup(catalog, "openrouter");
  const antigravity = buildAntigravityModelLookup(catalog);
  return {
    source,
    rendered: [
      { host: "claude", text: source, pin: claude.get("bkit-build-plan-verify") },
      {
        host: "cursor",
        text: applyT3(source, cursor, effortMap),
        pin: cursor.get("bkit-build-plan-verify"),
      },
      {
        host: "codex",
        text: applyCodexAgent(source, codex, effortMap),
        pin: codex.get("bkit-build-plan-verify"),
      },
      {
        host: "opencode",
        text: applyOpencodeAgent(source, opencode, effortMap, "openrouter"),
        pin: opencode.get("bkit-build-plan-verify"),
      },
      {
        host: "antigravity",
        text: applyAntigravityPrompt(source, antigravity, effortMap),
        pin: antigravity.get("bkit-build-plan-verify"),
      },
    ].map((row) => ({
      ...row,
      body: row.host === "codex" ? readToml(row.text).developer_instructions : row.text,
    })),
  };
}

describe("disabled candidate verifier rendering", () => {
  it("production full contract remains in every rendered verifier", () => {
    const { source, rendered } = disabledCandidateVerifiers();
    expect(source).toContain("model: claude-opus-5-6");
    expect(source).toContain("effort: high");
    expect(source).toContain("maxTurns: 100");
    for (const { host, text, body, pin } of rendered) {
      expect(pin, host).toBeDefined();
      expect(text, host).toContain(verifierModelPin(pin, host));
      expect(body, host).toMatch(/production[^.\n]{0,180}full/i);
      expect(body, host).toMatch(/first[^.\n]{0,180}full/i);
      expect(body, host).toMatch(
        /candidate[^.\n]{0,180}(?:cannot|never|must not|does not)[^.\n]{0,180}(?:tick|complet)/i,
      );
      expect(body, host).toContain("Group");
      expect(body, host).toContain("Holistic");
      expect(body, host).toContain("Loosened");
      expect(body, host).toContain("## Identified Gaps Log");
    }
  });

  it("candidate instructions retain exact source-revision evidence", () => {
    for (const { host, body } of disabledCandidateVerifiers().rendered) {
      expect(body, host).toMatch(
        /retained[^.\n]{0,240}(?:actual|original|source)[^.\n]{0,120}revision/i,
      );
      expect(body, host).toMatch(/fresh[^.\n]{0,240}retained|retained[^.\n]{0,240}fresh/i);
      expect(body, host).toMatch(/(?:source|original)[^.\n]{0,120}report/i);
      expect(body, host).toMatch(/applicab[^.\n]{0,160}reason|reason[^.\n]{0,160}applicab/i);
      expect(body, host).toMatch(/(?:unchanged|wider|affected)[^.\n]{0,200}(?:contract|doc)/i);
    }
  });

  it("generated candidate instructions retain mandatory full recovery", () => {
    for (const { host, body } of disabledCandidateVerifiers().rendered) {
      expect(body, host).toMatch(/(?:uncertain|missing|contradict)[^.\n]{0,240}full/i);
      expect(body, host).toMatch(/pending[^.\n]{0,180}full/i);
      expect(body, host).toMatch(
        /(?:interrupt|resume)[^.\n]{0,240}full|full[^.\n]{0,240}(?:interrupt|resume)/i,
      );
      expect(body, host).toMatch(
        /(?:matching|applicable)[^.\n]{0,160}complet[^.\n]{0,160}full|complet[^.\n]{0,160}(?:matching|applicable)[^.\n]{0,160}full/i,
      );
      expect(body, host).toMatch(
        /(?:allowance|attempt)[^.\n]{0,180}(?:unchanged|existing|same)|(?:existing|same)[^.\n]{0,180}(?:allowance|attempt)/i,
      );
      expect(body, host).toMatch(/Decision Pause|owner[^.\n]{0,120}pause/i);
    }
  });
});

/** Minimal TOML reader for the flat key/value + one multi-line string this renderer emits. */
function readToml(src: string): Record<string, string> {
  const out: Record<string, string> = {};
  const ml = src.match(/^developer_instructions = """\n([\s\S]*)\n"""$/m);
  if (ml) out.developer_instructions = ml[1].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
  for (const line of src.split("\n")) {
    const m = /^([a-z_]+) = "((?:[^"\\]|\\.)*)"$/.exec(line);
    if (m) out[m[1]] = m[2].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
  }
  return out;
}

it("rewrites both normal and raised agent tokens on a Subagent line across Cursor, OpenCode, and Antigravity", () => {
  const normal = "bkit-build-plan-gaps-remediate";
  const raised = `${normal}-raised`;
  const action = `   - **Subagent:** Invoke \`@${normal}\` or \`@${raised}\` using \`Agent\` tool.\n`;
  const untouched = `- [ ] Subagent invoked (\`@${normal}\`, \`@${raised}\`)\nBody mentions \`@${raised}\`.\n`;
  const hosts = [
    { render: applyT2, normal: `/${normal}`, raised: `/${raised}` },
    { render: applyOpencodeToolRewrites, normal: `/${normal}`, raised: `/${raised}` },
    {
      render: applyAntigravityToolRewrites,
      normal: `.agents/plugins/bkit/agents/${normal}.md`,
      raised: `.agents/plugins/bkit/agents/${raised}.md`,
    },
  ];
  for (const host of hosts) {
    const rendered = host.render(action + untouched);
    expect(rendered).toContain(`**Subagent:** Invoke \`${host.normal}\` or \`${host.raised}\``);
    expect(rendered).toContain(untouched);
  }
});

it("rewrites every normal and raised agent token on exit-11 re-ask invoke lines across Cursor, OpenCode, and Antigravity", () => {
  const normal = "bkit-debug-failure-diagnose";
  const raised = `${normal}-raised`;
  const action = `   **If** exit 11 → invoke \`@${normal}\` or \`@${raised}\` again with \`"<problem>"\` → wait for subagent and re-run the block.\n`;
  const untouched = `Gate checklist: \`@${normal}\`, \`@${raised}\`.\nBody mentions \`@${raised}\`.\n`;
  const hosts = [
    { render: applyT2, normal: `/${normal}`, raised: `/${raised}` },
    { render: applyOpencodeToolRewrites, normal: `/${normal}`, raised: `/${raised}` },
    {
      render: applyAntigravityToolRewrites,
      normal: `.agents/plugins/bkit/agents/${normal}.md`,
      raised: `.agents/plugins/bkit/agents/${raised}.md`,
    },
  ];
  for (const host of hosts) {
    const rendered = host.render(action + untouched);
    expect(rendered).toContain(`exit 11 → invoke \`${host.normal}\``);
    expect(rendered).toContain(`or \`${host.raised}\` again`);
    expect(rendered).toContain(untouched);
  }
});

it("rewritePromptFrontmatter rejects line breaks and treats dollar replacement tokens literally", () => {
  const basePrompt = "---\nname: bkit-base\nmodel: sonnet\neffort: medium\n---\nBody.\n";
  const barePrompt = "---\ndescription: bare\n---\nBody.\n";

  const badInputs: Array<{
    prompt: string;
    updates: { name: string; model?: string; effort?: string | null };
    label: string;
  }> = [
    { prompt: basePrompt, updates: { name: "bkit-a\ninjected: true" }, label: "LF in name" },
    { prompt: basePrompt, updates: { name: "bkit-a\rinjected: true" }, label: "CR in name" },
    { prompt: basePrompt, updates: { name: "bkit-a\u0000bad" }, label: "NUL in name" },
    {
      prompt: barePrompt,
      updates: { name: "bkit-a\ninjected: true" },
      label: "LF in inserted name",
    },
    {
      prompt: basePrompt,
      updates: { name: "bkit-a", model: "opus\neffort: low" },
      label: "LF in model",
    },
    {
      prompt: basePrompt,
      updates: { name: "bkit-a", model: "opus\rinjected: true" },
      label: "CR in model",
    },
    {
      prompt: basePrompt,
      updates: { name: "bkit-a", model: "opus\u001b[31m" },
      label: "ESC in model",
    },
    {
      prompt: barePrompt,
      updates: { name: "bkit-a", model: "opus\neffort: low" },
      label: "LF in inserted model",
    },
    {
      prompt: basePrompt,
      updates: { name: "bkit-a", effort: "high\npermissionMode: bypass" },
      label: "LF in effort",
    },
    {
      prompt: basePrompt,
      updates: { name: "bkit-a", effort: "high\rinjected: true" },
      label: "CR in effort",
    },
    {
      prompt: basePrompt,
      updates: { name: "bkit-a", effort: "high\u0000" },
      label: "NUL in effort",
    },
    {
      prompt: barePrompt,
      updates: { name: "bkit-a", effort: "high\ninjected: true" },
      label: "LF in inserted effort",
    },
  ];

  for (const { prompt, updates, label } of badInputs) {
    expect(() => rewritePromptFrontmatter(prompt, updates), label).toThrow();
  }

  const literal = rewritePromptFrontmatter(basePrompt, {
    name: "bkit-$&-$$-name",
    model: "vendor/$&-$$-$'-model",
    effort: "$&-$`-high",
  });
  expect(literal).toContain("name: bkit-$&-$$-name\n");
  expect(literal).toContain("model: vendor/$&-$$-$'-model\n");
  expect(literal).toContain("effort: $&-$`-high\n");
  expect(literal).not.toContain("bkit-base");
  expect(literal).not.toContain("sonnet");
  expect(literal).not.toContain("medium");
});

describe("applyCodexAgent", () => {
  it("emits every field Codex requires", () => {
    const t = readToml(
      applyCodexAgent(md("name: a\ndescription: d\neffort: high"), lookup, effortMap),
    );
    expect(t.name).toBe("a");
    expect(t.description).toBe("d");
    expect(t.model).toBe("gpt-6.3-astra");
    expect(t.developer_instructions).toBe("Body.");
  });

  it("maps effort through the Codex column — max ceilings out at xhigh", () => {
    const eff = (e: string) =>
      readToml(applyCodexAgent(md(`name: a\ndescription: d\neffort: ${e}`), lookup, effortMap))
        .model_reasoning_effort;
    expect(eff("low")).toBe("low");
    expect(eff("high")).toBe("high");
    // Codex accepts low|medium|high|xhigh only — bkit's `max` has no rung above xhigh.
    expect(eff("max")).toBe("xhigh");
  });

  it("does NOT emit tools — Codex has no per-agent allowlist (openai/codex#6049)", () => {
    // No tools key (Codex ignores it).
    const out = applyCodexAgent(md("name: a\ndescription: d\ntools:\n  - Read\n  - Bash"), lookup);
    expect(out).not.toMatch(/^tools/m);
    expect(out).not.toContain("sandbox_mode");
  });

  it("model pin is bare — Codex names its gateway in [model_providers], not the pin", () => {
    expect(formatModelPin("codex", "openai", "gpt-6.3-astra")).toBe("gpt-6.3-astra");
  });

  it("survives a body containing a triple-quote run without truncating", () => {
    // The failure this guards: an unescaped `"""` closes the value early, and the rest of
    // the prompt is reparsed as TOML keys — a file that still parses, meaning something else.
    const body = 'before """ after';
    const out = applyCodexAgent(md("name: a\ndescription: d", body), lookup);
    expect(out).not.toContain('""" after');
    expect(readToml(out).developer_instructions).toBe(body);
  });

  it("escapes backslashes before quote runs, not after", () => {
    // Backslashes are escaped before quotes.
    expect(escapeTomlMultiline("a\\b")).toBe("a\\\\b");
    expect(escapeTomlMultiline('"""')).toBe('\\"\\"\\"');
  });

  it("escapes quotes and backslashes in single-line values", () => {
    const t = readToml(
      applyCodexAgent(md('name: a\ndescription: has "quotes" and \\ slash'), lookup),
    );
    expect(t.description).toBe('has "quotes" and \\ slash');
  });
});

describe("applyCodexSkill", () => {
  const wf =
    '---\ndescription: "Design Feature — Autonomous design phase"\n---\n\n# Design\n\nSteps.\n';

  it("adds the name Codex requires and keeps the description", () => {
    const out = applyCodexSkill(wf, "bkit-design", "github");
    expect(out).toMatch(/^---\nname: bkit-design\n/);
    expect(out).toContain('description: "Design Feature — Autonomous design phase (Codex)"');
  });

  it("keeps a workflow body with no subagent calls verbatim", () => {
    expect(applyCodexSkill(wf, "bkit-design", "github")).toContain("# Design\n\nSteps.");
    expect(applyCodexSkill(wf, "bkit-design", "github")).not.toContain("**Subagent spawns:**");
  });

  it("supplies frontmatter when the workflow has none", () => {
    const out = applyCodexSkill("# Bare\n", "bkit-x", "github");
    expect(out).toMatch(/^---\nname: bkit-x\ndescription: .+\n---\n/);
  });

  it("rewrites `Agent` tool calls to `spawn_agent` with fork_turns none and adds protocol rule", () => {
    const input = [
      "---",
      'description: "Build Feature"',
      "---",
      "",
      "**Protocol:** Work through this file exactly as written.",
      "",
      "- **Rules file:** Read `.agents/rules.md` → follow all rules.",
      "- **Order:** Execute steps sequentially unless stated otherwise.",
      "- **No improv:** Skip no step.",
      "- **Bounded correction:** Keep identical.",
      "",
      "2. Launch these subagents in parallel using `Agent` tool:",
      "   - **Subagent:** Invoke `@bkit-build-challenge-1` using `Agent` tool:",
      "- [ ] Subagent invoked (`@bkit-build-challenge-1`, no inline work)",
      "",
    ].join("\n");
    const out = applyCodexSkill(input, "bkit-build", "github");
    expect(out).not.toContain("`Agent` tool");
    expect(out).toContain(
      '2. Launch these subagents in parallel using `spawn_agent` tool (`fork_turns: "none"`):',
    );
    expect(out).toContain(
      '   - **Subagent:** Invoke `@bkit-build-challenge-1` using `spawn_agent` tool (`fork_turns: "none"`):',
    );
    expect(out).toContain(
      '- **Subagent spawns:** Pass `fork_turns: "none"` on every `spawn_agent` call',
    );
    expect(out).toContain("`followup_task`");
    expect(out.indexOf("**Subagent spawns:**")).toBeLessThan(
      out.indexOf("**Bounded correction:**"),
    );
    expect(out).toContain("- [ ] Subagent invoked (`@bkit-build-challenge-1`, no inline work)");
  });

  it("rewrites every shipped phase workflow that spawns helpers", () => {
    const src = path.join(REPO_ROOT, ".bkit/core/workflows");
    const phaseFiles = fs
      .readdirSync(src)
      .filter((f) => /^bkit-(?!auto\.md$).+\.md$/.test(f))
      .sort();
    expect(phaseFiles).toHaveLength(5);
    for (const f of phaseFiles) {
      const name = f.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(src, f), "utf-8");
      const out = applyCodexSkill(raw, name, "github");
      expect(out, name).not.toContain("`Agent` tool");
      expect(out, name).toContain('`spawn_agent` tool (`fork_turns: "none"`)');
      expect(out, name).toContain("**Subagent spawns:**");
    }
  });

  it("leaves bkit-auto free of spawn_agent and Subagent spawns", () => {
    const raw = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/workflows/bkit-auto.md"), "utf-8");
    const out = applyCodexSkill(raw, "bkit-auto", "github");
    expect(out).not.toContain("spawn_agent");
    expect(out).not.toContain("**Subagent spawns:**");
  });
});

const REPO_ROOT = path.resolve(__dirname, "../../../..");

// ---------------------------------------------------------------------------
// T1 — strip command frontmatter
// ---------------------------------------------------------------------------

describe("T1 — command frontmatter → description line", () => {
  it("replaces leading --- block with the description as a plain first line", () => {
    const input = `---\ndescription: "Build Feature"\n---\n# Body here\n`;
    expect(applyT1(input)).toBe("Build Feature\n\n# Body here\n");
  });

  it("replaces multi-line frontmatter with the description as a plain first line", () => {
    const input = `---\ndescription: "foo"\nmodel: bar\n---\n# Content\n`;
    expect(applyT1(input)).toBe("foo\n\n# Content\n");
  });

  it("leaves content without frontmatter unchanged", () => {
    const input = `# No frontmatter\n\nJust body.\n`;
    expect(applyT1(input)).toBe(input);
  });

  it("falls back to a plain strip when frontmatter has no description", () => {
    const input = `---\nmodel: bar\n---\nbody\n`;
    expect(applyT1(input)).toBe("body\n");
  });

  it("preserves trailing newline after replacing", () => {
    const input = `---\ndescription: "x"\n---\nbody\n`;
    const result = applyT1(input);
    expect(result).toBe("x\n\nbody\n");
  });
});

// ---------------------------------------------------------------------------
// T2 — command body rewrites
// ---------------------------------------------------------------------------

describe("T2 — command body rewrites", () => {
  it("rewrites `Agent` tool → `Task` tool", () => {
    const input = "Use the `Agent` tool to invoke subagents.\n";
    expect(applyT2(input)).toBe("Use the `Task` tool to invoke subagents.\n");
  });

  it("rewrites 'using `Agent` tool'", () => {
    const input = "**Subagent:** using `Agent` tool\n";
    expect(applyT2(input)).toBe("**Subagent:** using `Task` tool\n");
  });

  it("rewrites @name → /name ONLY on **Subagent:** lines", () => {
    const input = "**Subagent:** @build-plan\n";
    expect(applyT2(input)).toBe("**Subagent:** /build-plan\n");
  });

  it("rewrites Invoke `@name` on **Subagent:** lines (real workflow shape)", () => {
    const input = "1. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:\n";
    expect(applyT2(input)).toBe(
      "1. **Subagent:** Invoke `/bkit-build-plan-tasks` using `Task` tool:\n",
    );
  });

  it("rewrites indented list **Subagent:** Invoke `@name` lines", () => {
    const input = "   - **Subagent:** Invoke `@bkit-build-challenge-1`\n";
    expect(applyT2(input)).toBe("   - **Subagent:** Invoke `/bkit-build-challenge-1`\n");
  });

  it("rewrites caution placeholder Invoke using `@name` → `/name`", () => {
    const input = "> - **Subagents:** Invoke using `@name` with `Agent` tool.\n";
    expect(applyT2(input)).toBe("> - **Subagents:** Invoke using `/name` with `Task` tool.\n");
  });

  it("does NOT rewrite @name inside body text", () => {
    const input = "See @build-plan for details.\n";
    expect(applyT2(input)).toBe(input);
  });

  it("does NOT rewrite npm scopes like @cbartens/bkit", () => {
    const input = "Install via `@cbartens/bkit` package.\n";
    expect(applyT2(input)).toBe(input);
  });

  it("does NOT rewrite email addresses", () => {
    const input = "Contact user@example.com for help.\n";
    expect(applyT2(input)).toBe(input);
  });

  it("does NOT rewrite markdown anchors like [text](#section)", () => {
    const input = "See [section](#overview) for details.\n";
    expect(applyT2(input)).toBe(input);
  });

  it("does NOT rewrite gate-checklist `@agent` outside **Subagent:** lines", () => {
    const input = "- [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)\n";
    expect(applyT2(input)).toBe(input);
  });

  it("rewrites multiple Agent→Task and multiple Subagent lines", () => {
    const input =
      "Use the `Agent` tool here.\n**Subagent:** @foo-bar\nUse the `Agent` tool again.\n**Subagent:** @baz-qux\n";
    const result = applyT2(input);
    expect(result).toContain("`Task` tool here");
    expect(result).toContain("`Task` tool again");
    expect(result).toContain("**Subagent:** /foo-bar");
    expect(result).toContain("**Subagent:** /baz-qux");
  });
});

// ---------------------------------------------------------------------------
// T3 — subagent frontmatter rewrite
// ---------------------------------------------------------------------------

describe("T3 — subagent frontmatter rewrite", () => {
  const modelLookup = new Map([
    ["build-plan", "composer-2.5"],
    ["design-synthesize", "claude-opus-4-8-thinking-high"],
  ]);
  const effortMap = parseEffortMap(path.join(getBkitDocsRoot(), "prompts.md"));

  it("emits name, description, model, tools (passthrough) + effort from Cursor column", () => {
    const input = `---\nname: build-plan\ndescription: Execute plan tasks\neffort: medium\ntools:\n  - Read\n  - Edit\npermissionMode: default\nmaxTurns: 20\n---\nBody here.\n`;
    const result = applyT3(input, modelLookup, effortMap);
    expect(result).toContain("name: build-plan");
    expect(result).toContain("description: Execute plan tasks");
    expect(result).toContain("model: composer-2.5");
    expect(result).toContain("tools:");
    expect(result).toContain("- Read");
    expect(result).toContain("- Edit");
    expect(result).toContain("effort: medium");
    expect(result).not.toContain("permissionMode:");
    expect(result).not.toContain("maxTurns:");
  });

  it("drops Claude-only fields: permissionMode, maxTurns, is_background, readonly (keeps remapped effort)", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: high\npermissionMode: allowedTools\nmaxTurns: 10\nis_background: true\nreadonly: true\n---\nBody.\n`;
    const result = applyT3(input, modelLookup, effortMap);
    expect(result).toContain("effort: high");
    expect(result).not.toContain("permissionMode:");
    expect(result).not.toContain("maxTurns:");
    expect(result).not.toContain("is_background:");
    expect(result).not.toContain("readonly:");
  });

  it("preserves inline tools list `[Read, Grep]` verbatim", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: medium\ntools: [Read, Grep, Glob]\n---\nBody.\n`;
    const result = applyT3(input, modelLookup);
    expect(result).toContain("tools: [Read, Grep, Glob]");
  });

  it("omits tools field when canonical has none", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: medium\n---\nBody.\n`;
    const result = applyT3(input, modelLookup);
    expect(result).not.toContain("tools:");
  });

  it("does NOT emit readonly: in Phase A", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: medium\n---\nBody.\n`;
    const result = applyT3(input, modelLookup);
    expect(result).not.toContain("readonly:");
  });

  it("emits Cursor model from lookup", () => {
    const input = `---\nname: design-synthesize\ndescription: merge brainstorms\neffort: high\n---\nBody.\n`;
    const result = applyT3(input, modelLookup);
    expect(result).toContain("model: claude-opus-4-8-thinking-high");
  });

  it("preserves multi-line YAML description verbatim", () => {
    const input = `---\nname: build-plan\ndescription: |\n  Line one.\n  Line two.\neffort: medium\n---\nBody.\n`;
    const result = applyT3(input, modelLookup);
    expect(result).toContain("description: |");
    expect(result).toContain("Line one.");
    expect(result).toContain("Line two.");
  });

  it("preserves subagent body unchanged", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: medium\n---\nBody content here.\nMore body.\n`;
    const result = applyT3(input, modelLookup);
    expect(result).toContain("Body content here.\nMore body.\n");
  });

  it("exits non-zero when model lookup missing for name", () => {
    const input = `---\nname: unknown-agent\ndescription: desc\neffort: medium\n---\nBody.\n`;
    const exitSpy = vi.spyOn(process, "exit").mockImplementation(((code: number) => {
      throw new Error(`process.exit(${code})`);
    }) as never);
    expect(() => applyT3(input, modelLookup)).toThrow("process.exit(1)");
    exitSpy.mockRestore();
  });

  it("exits non-zero when frontmatter is missing the `name` field", () => {
    // Guards against a per-prompt file shipped in `.bkit/prompts/` losing its
    // `name:` field (manual edit / merge conflict / template skew). Without this
    // test the failure surfaces only on a consumer running install.
    const input = `---\ndescription: desc\neffort: medium\n---\nBody.\n`;
    const exitSpy = vi.spyOn(process, "exit").mockImplementation(((code: number) => {
      throw new Error(`process.exit(${code})`);
    }) as never);
    expect(() => applyT3(input, modelLookup)).toThrow("process.exit(1)");
    exitSpy.mockRestore();
  });
});

// ---------------------------------------------------------------------------
// parseFrontmatter
// ---------------------------------------------------------------------------

describe("parseFrontmatter", () => {
  it("parses simple key-value pairs", () => {
    const fm = "name: build-plan\ndescription: desc\neffort: medium\n";
    const result = parseFrontmatter(fm);
    expect(result.get("name")).toBe("build-plan");
    expect(result.get("effort")).toBe("medium");
  });

  it("parses multi-line block scalar", () => {
    const fm = "name: foo\ndescription: |\n  Line one.\n  Line two.\neffort: low\n";
    const result = parseFrontmatter(fm);
    expect(result.get("description")).toContain("Line one.");
    expect(result.get("description")).toContain("Line two.");
  });
});

// ---------------------------------------------------------------------------
// Passthrough byte-equality (CRLF/BOM/no trailing newline)
// ---------------------------------------------------------------------------

describe("Passthrough byte-equality", () => {
  it("T1 on content with CRLF line endings", () => {
    const input = "---\r\ndescription: foo\r\n---\r\nbody\r\n";
    const result = applyT1(input);
    expect(result).toBe("foo\r\n\r\nbody\r\n");
  });

  it("T1 preserves BOM if present after frontmatter (edge case)", () => {
    // BOM in body — T1 only strips frontmatter, body passes through
    const bom = "﻿";
    const input = `---\ndesc: x\n---\n${bom}body\n`;
    const result = applyT1(input);
    expect(result).toContain(bom);
  });
});

// ---------------------------------------------------------------------------
// applyOpencodeToolRewrites — OpenCode 2.0 splits subagent / skill
// ---------------------------------------------------------------------------

describe("applyOpencodeToolRewrites", () => {
  it("maps `Agent` → `subagent` and `Skill` → `skill` (not Cursor's single `Task`)", () => {
    const input = "Use the `Agent` tool, then the `Skill` tool.\n";
    const result = applyOpencodeToolRewrites(input);
    expect(result).toBe("Use the `subagent` tool, then the `skill` tool.\n");
    expect(result).not.toContain("`Task`");
  });

  it("maps the 'using `Agent` tool' / 'using `Skill` tool' spelled forms", () => {
    const input = "using `Agent` tool and using `Skill` tool\n";
    expect(applyOpencodeToolRewrites(input)).toBe("using `subagent` tool and using `skill` tool\n");
  });

  it("still respells @name → /name on **Subagent:** lines", () => {
    const input = "**Subagent:** @bkit-build-plan-tasks\n";
    expect(applyOpencodeToolRewrites(input)).toBe("**Subagent:** /bkit-build-plan-tasks\n");
  });
});

// ---------------------------------------------------------------------------
// applyOpencodeCommand — OC2: strip frontmatter + rewrite invocations
// ---------------------------------------------------------------------------

describe("applyOpencodeCommand", () => {
  it("strips leading YAML frontmatter block", () => {
    const input = `---\ndescription: "Build Feature"\n---\n# Body here\n`;
    expect(applyOpencodeCommand(input)).toBe(OPENCODE_SESSION_PROMPT_ANCHOR + "# Body here\n");
  });

  it("strips multi-line frontmatter", () => {
    const input = `---\ndescription: "foo"\nmodel: bar\n---\n# Content\n`;
    expect(applyOpencodeCommand(input)).toBe(OPENCODE_SESSION_PROMPT_ANCHOR + "# Content\n");
  });

  it("leaves body content without frontmatter unchanged (anchor prepended)", () => {
    const input = `# No frontmatter\n\nJust body.\n`;
    expect(applyOpencodeCommand(input)).toBe(OPENCODE_SESSION_PROMPT_ANCHOR + input);
  });

  it("rewrites `Agent` tool → `subagent` tool (OpenCode 2.0 name)", () => {
    const input = `---\ndescription: x\n---\nUse the \`Agent\` tool here.\n`;
    expect(applyOpencodeCommand(input)).toContain("`subagent` tool");
    expect(applyOpencodeCommand(input)).not.toContain("`Agent` tool");
    expect(applyOpencodeCommand(input)).not.toContain("`Task` tool");
  });

  it("rewrites `Skill` tool → `skill` tool (OpenCode 2.0 splits the surfaces)", () => {
    const input = `---\ndescription: x\n---\nUse the \`Skill\` tool here.\n`;
    expect(applyOpencodeCommand(input)).toContain("`skill` tool");
    expect(applyOpencodeCommand(input)).not.toContain("`Skill` tool");
    expect(applyOpencodeCommand(input)).not.toContain("`Task` tool");
  });

  it("rewrites @name → /name ONLY on **Subagent:** lines (anchored)", () => {
    const input = `---\ndescription: x\n---\n**Subagent:** @build-plan\nSee @build-plan for details.\n`;
    const result = applyOpencodeCommand(input);
    expect(result).toContain("**Subagent:** /build-plan");
    expect(result).toContain("See @build-plan for details.");
  });

  it("rewrites Invoke `@name` on **Subagent:** lines (real workflow shape)", () => {
    const input =
      "---\ndescription: x\n---\n1. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:\n";
    const result = applyOpencodeCommand(input);
    expect(result).toContain(
      "**Subagent:** Invoke `/bkit-build-plan-tasks` using `subagent` tool:",
    );
    expect(result).not.toContain("`@bkit-build-plan-tasks`");
  });

  it("rewrites indented list **Subagent:** Invoke `@name` lines", () => {
    const input = "---\ndescription: x\n---\n   - **Subagent:** Invoke `@bkit-build-challenge-1`\n";
    const result = applyOpencodeCommand(input);
    expect(result).toContain("   - **Subagent:** Invoke `/bkit-build-challenge-1`");
  });

  it("rewrites caution placeholder Invoke using `@name` → `/name`", () => {
    const input =
      "---\ndescription: x\n---\n> - **Subagents:** Invoke using `@name` with `Agent` tool.\n";
    const result = applyOpencodeCommand(input);
    expect(result).toContain("Invoke using `/name` with `subagent` tool.");
    expect(result).not.toContain("Invoke using `@name`");
  });

  it("does NOT rewrite @name inside body text (not on **Subagent:** line)", () => {
    const input = `---\ndescription: x\n---\nSee @build-plan for details.\n`;
    expect(applyOpencodeCommand(input)).toBe(
      OPENCODE_SESSION_PROMPT_ANCHOR + "See @build-plan for details.\n",
    );
  });

  it("rewrites using `Agent` tool form", () => {
    const input = `---\ndescription: x\n---\nInvoke using \`Agent\` tool.\n`;
    expect(applyOpencodeCommand(input)).toContain("using `subagent` tool");
  });

  it("prepends the session-prompt $ARGUMENTS anchor at the very top (issue #278)", () => {
    const input = `---\ndescription: x\n---\n# Build Feature\n`;
    const result = applyOpencodeCommand(input);
    expect(result.startsWith("**Session prompt:**\n\n$ARGUMENTS\n\n---\n\n")).toBe(true);
    expect(result).toBe(OPENCODE_SESSION_PROMPT_ANCHOR + "# Build Feature\n");
  });

  it("includes exactly one $ARGUMENTS token (single anchor, not per-reference)", () => {
    const input = `---\ndescription: x\n---\n**Else** scan session prompt for an issue ref.\n`;
    const result = applyOpencodeCommand(input);
    expect(result.match(/\$ARGUMENTS/g)).toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------
// applyOpencodeAgent — OC1: frontmatter → mode: subagent + model + reasoningEffort
// ---------------------------------------------------------------------------

it("opencodeToolsBlock emits false for omitted built-in tools and never emits true", () => {
  for (const declared of [
    "tools:\n  - Read\n  - Bash\n  - mcp__serena__*\n  - mcp__github__issue_read",
    "tools: [Read, Bash, mcp__serena__*, mcp__github__issue_read]",
    "tools: ['Read', 'Bash', 'mcp__serena__*', 'mcp__github__issue_read']",
  ]) {
    const result = opencodeToolsBlock(declared);
    expect(result, declared).toBe(
      "tools:\n  write: false\n  edit: false\n  grep: false\n  glob: false\n  webfetch: false\n  websearch: false\n",
    );
    expect(result).not.toMatch(/:\s*true\b/);
    expect(result).not.toMatch(/read:|bash:|serena|github|mcp__/);
  }
  expect(opencodeToolsBlock(null)).toBe("");
  expect(opencodeToolsBlock("")).toBe("");
});

it("opencodeToolsBlock disables write and edit only when both are omitted", () => {
  const others = ["Read", "Grep", "Glob", "Bash", "WebFetch", "WebSearch"];
  for (const [fileTools, expected] of [
    [["Write"], ""],
    [["Edit"], ""],
    [[], "tools:\n  write: false\n  edit: false\n"],
    [["Write", "Edit"], ""],
  ] as const) {
    const declared = `tools: [${[...others, ...fileTools].join(", ")}]`;
    expect(opencodeToolsBlock(declared), declared).toBe(expected);
  }
});

it("applyOpencodeAgent omits tools block when all built-in tools are declared", () => {
  const tools = ["Read", "Write", "Edit", "Grep", "Glob", "Bash", "WebFetch", "WebSearch"];
  for (const field of [
    `tools:\n${tools.map((tool) => `  - ${tool}`).join("\n")}`,
    `tools: [${tools.join(", ")}, mcp__serena__*]`,
    "",
  ]) {
    const result = applyOpencodeAgent(
      md(`name: a\ndescription: d\n${field}`, "Inherited permissions."),
      lookup,
      effortMap,
      "openrouter",
    );
    expect(result, field).not.toMatch(/^tools:/m);
    expect(result).not.toMatch(/:\s*(?:true|false)\b/);
    expect(result).toContain("mode: subagent\n");
    expect(result).toContain("Inherited permissions.");
  }
});

describe("applyOpencodeAgent", () => {
  // Bare, gateway-scoped ids — the § Models cell shape. The `ollama/` prefix is added
  // by the renderer via formatModelPin, so asserting it below proves that wiring.
  const opencodeModelLookup = new Map([
    ["build-plan", "qwen2.5:7b"],
    ["design-synthesize", "qwen2.5:14b"],
  ]);
  const effortMap = parseEffortMap(path.join(getBkitDocsRoot(), "prompts.md"));

  it("emits mode: subagent, name, description, model", () => {
    const input = `---\nname: build-plan\ndescription: Execute plan tasks\neffort: medium\nmodel: claude-sonnet-4-6\ntools:\n  - Read\n  - Edit\npermissionMode: acceptEdits\nmaxTurns: 100\n---\nBody here.\n`;
    const result = applyOpencodeAgent(input, opencodeModelLookup, effortMap, "openrouter");
    expect(result).toContain("mode: subagent");
    expect(result).toContain("name: build-plan");
    expect(result).toContain("description: Execute plan tasks");
    // effort: medium → a separate `variant:` field (never a `#`-suffix on the model).
    expect(result).toContain("model: openrouter/qwen2.5:7b\n");
    expect(result).toContain("variant: max\n");
    expect(result).toContain("tools:");
  });

  it("converts Claude tools array to omitted OpenCode built-ins with lowercase names", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: low\nmodel: claude-sonnet-4-6\ntools:\n  - Read\n  - Glob\n  - Write\n  - Edit\n  - WebFetch\n---\nBody.\n`;
    const result = applyOpencodeAgent(input, opencodeModelLookup, effortMap, "ollama");
    expect(result).toContain("tools:\n");
    expect(result).toContain("  grep: false\n  bash: false\n  websearch: false\n");
    expect(result).not.toMatch(/:\s*true\b/);
    expect(result).not.toMatch(/^\s+(?:read|glob|write|edit|webfetch):/m);
    expect(result).not.toMatch(/^\s*-\s*Read/m);
    expect(result).not.toContain("Read: true");
  });

  it("leaves declared MCP tools inherited without generated grants", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: low\nmodel: claude-sonnet-4-6\ntools:\n  - Read\n  - mcp__serena__*\n  - mcp__github__issue_read\n---\nBody.\n`;
    const result = applyOpencodeAgent(input, opencodeModelLookup, effortMap, "ollama");
    expect(result).toContain("  write: false\n");
    expect(result).not.toMatch(/serena|github|:\s*true\b/);
    expect(result).not.toContain("mcp__");
  });

  it("maps effort: medium → variant: max (OpenCode column ceilings out)", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: medium\nmodel: claude-sonnet-4-6\n---\nBody.\n`;
    const result = applyOpencodeAgent(input, opencodeModelLookup, effortMap, "openrouter");
    expect(result).toContain("model: openrouter/qwen2.5:7b\n");
    expect(result).toContain("variant: max\n");
    expect(result).not.toContain("qwen2.5:7b#");
    expect(result).not.toContain("effort:");
    expect(result).not.toContain("reasoningEffort:");
  });

  it("maps effort: high → variant: max", () => {
    const input = `---\nname: design-synthesize\ndescription: desc\neffort: high\nmodel: claude-opus-4-8\n---\nBody.\n`;
    const result = applyOpencodeAgent(input, opencodeModelLookup, effortMap, "openrouter");
    expect(result).toContain("model: openrouter/qwen2.5:14b\n");
    expect(result).toContain("variant: max\n");
  });

  it("maps effort: xhigh → variant: max", () => {
    const input = `---\nname: design-synthesize\ndescription: desc\neffort: xhigh\nmodel: claude-opus-4-8\n---\nBody.\n`;
    const result = applyOpencodeAgent(input, opencodeModelLookup, effortMap, "openrouter");
    expect(result).toContain("variant: max\n");
  });

  it("maps effort: low → variant: none", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: low\nmodel: claude-haiku-4-5-20251001\n---\nBody.\n`;
    const result = applyOpencodeAgent(input, opencodeModelLookup, effortMap, "openrouter");
    expect(result).toContain("variant: none\n");
  });

  it("maps effort: max → variant: max", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: max\nmodel: claude-opus-4-8\n---\nBody.\n`;
    const result = applyOpencodeAgent(input, opencodeModelLookup, effortMap, "openrouter");
    expect(result).toContain("variant: max\n");
  });

  it("omits the variant on the ollama gateway — its provider exposes no model variants", () => {
    // ollama builds its catalog with no `variants` at all, so any `variant:` is a hard
    // 2.0 error. The model runs at opencode's own default instead.
    const input = `---\nname: build-plan\ndescription: desc\neffort: high\nmodel: claude-opus-4-8\n---\nBody.\n`;
    const result = applyOpencodeAgent(input, opencodeModelLookup, effortMap, "ollama");
    expect(result).toContain("model: ollama/qwen2.5:7b\n");
    expect(result).not.toContain("variant:");
  });

  it("opencode provider column: medium/high/xhigh → variant max, low → none", () => {
    const zaiLookup = new Map([
      ["build-plan", "glm-5.1"],
      ["design-synthesize", "glm-5.2"],
    ]);
    expect(
      applyOpencodeAgent(
        `---\nname: build-plan\ndescription: desc\neffort: medium\nmodel: claude-sonnet-5\n---\nBody.\n`,
        zaiLookup,
        effortMap,
        "openrouter",
      ),
    ).toContain("model: openrouter/glm-5.1\nvariant: max\n");
    expect(
      applyOpencodeAgent(
        `---\nname: design-synthesize\ndescription: desc\neffort: high\nmodel: claude-opus-5\n---\nBody.\n`,
        zaiLookup,
        effortMap,
        "openrouter",
      ),
    ).toContain("model: openrouter/glm-5.2\nvariant: max\n");
    expect(
      applyOpencodeAgent(
        `---\nname: design-synthesize\ndescription: desc\neffort: xhigh\nmodel: claude-opus-5\n---\nBody.\n`,
        zaiLookup,
        effortMap,
        "openrouter",
      ),
    ).toContain("model: openrouter/glm-5.2\nvariant: max\n");
    expect(
      applyOpencodeAgent(
        `---\nname: build-plan\ndescription: desc\neffort: low\nmodel: claude-haiku-4-5-20251001\n---\nBody.\n`,
        zaiLookup,
        effortMap,
        "openrouter",
      ),
    ).toContain("model: openrouter/glm-5.1\nvariant: none\n");
  });

  it("drops Claude-only fields: permissionMode, maxTurns, is_background, readonly", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: high\npermissionMode: allowedTools\nmaxTurns: 10\nis_background: true\nreadonly: true\nmodel: claude-opus-4-8\n---\nBody.\n`;
    const result = applyOpencodeAgent(input, opencodeModelLookup, effortMap, "ollama");
    expect(result).not.toContain("permissionMode:");
    expect(result).not.toContain("maxTurns:");
    expect(result).not.toContain("is_background:");
    expect(result).not.toContain("readonly:");
    expect(result).not.toContain("effort:");
  });

  it("rewrites the tools block to opencode's object map (not the Claude array)", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: medium\nmodel: claude-sonnet-4-6\ntools:\n  - Read\n  - Edit\n  - Bash\n---\nBody.\n`;
    const result = applyOpencodeAgent(input, opencodeModelLookup, effortMap, "ollama");
    expect(result).toContain("tools:");
    expect(result).toContain("  grep: false\n  glob: false\n");
    expect(result).toContain("  webfetch: false\n  websearch: false\n");
    expect(result).not.toMatch(/^\s+(?:read|write|edit|bash):|:\s*true\b/m);
    expect(result).not.toContain("- Read");
  });

  it("preserves agent body unchanged", () => {
    const input = `---\nname: build-plan\ndescription: desc\neffort: medium\nmodel: claude-sonnet-4-6\n---\nBody content here.\nMore body.\n`;
    const result = applyOpencodeAgent(input, opencodeModelLookup, effortMap, "ollama");
    expect(result).toContain("Body content here.\nMore body.\n");
  });

  it("exits non-zero when model lookup missing for name", () => {
    const input = `---\nname: unknown-agent\ndescription: desc\neffort: medium\nmodel: claude-sonnet-4-6\n---\nBody.\n`;
    const exitSpy = vi.spyOn(process, "exit").mockImplementation(((code: number) => {
      throw new Error(`process.exit(${code})`);
    }) as never);
    expect(() => applyOpencodeAgent(input, opencodeModelLookup)).toThrow("process.exit(1)");
    exitSpy.mockRestore();
  });

  it("exits non-zero when frontmatter is missing the `name` field", () => {
    const input = `---\ndescription: desc\neffort: medium\nmodel: claude-sonnet-4-6\n---\nBody.\n`;
    const exitSpy = vi.spyOn(process, "exit").mockImplementation(((code: number) => {
      throw new Error(`process.exit(${code})`);
    }) as never);
    expect(() => applyOpencodeAgent(input, opencodeModelLookup)).toThrow("process.exit(1)");
    exitSpy.mockRestore();
  });

  it("returns content unchanged when there is no frontmatter", () => {
    const input = "# No frontmatter\nBody here.\n";
    const result = applyOpencodeAgent(input, opencodeModelLookup);
    expect(result).toBe(input);
  });
});

// ---------------------------------------------------------------------------
// Line 1 of a rendered command is a description, never the marker
// ---------------------------------------------------------------------------

describe("#386: line 1 of a rendered command is a description, never the marker", () => {
  const src = path.join(REPO_ROOT, ".bkit/core/workflows");
  const files = fs.readdirSync(src).filter((f) => f.startsWith("bkit-") && f.endsWith(".md"));

  it("covers the whole workflow corpus", () => {
    expect(files.length).toBeGreaterThan(5);
  });

  for (const f of files) {
    const raw = fs.readFileSync(path.join(src, f), "utf-8");
    // The description Claude Code renders into its frontmatter — Cursor must show the same string.
    const expected = raw.match(/^description:\s*"?(.+?)"?\s*$/m)?.[1];

    it(`cursor: ${f}`, () => {
      const out = stampManagedVersion(
        applyT2(applyT1(substituteWorkflow(raw, DEFAULT_ISSUE_TRACKER).output)),
        "9.9.9",
      );
      const lines = out.split("\n");
      expect(expected).toBeTruthy();
      expect(lines[0]).toBe(expected);
      expect(lines[0]).not.toContain("bkit:managed");
      expect([...out.matchAll(/bkit:managed/g)]).toHaveLength(1);
    });

    it(`opencode: ${f}`, () => {
      const out = stampManagedVersion(
        applyOpencodeCommand(substituteWorkflow(raw, DEFAULT_ISSUE_TRACKER).output),
        "9.9.9",
      );
      expect(out.split("\n")[0]).not.toContain("bkit:managed");
      expect([...out.matchAll(/bkit:managed/g)]).toHaveLength(1);
    });
  }
});

// ---------------------------------------------------------------------------
// Antigravity — tool map, prompt frontmatter, skill, invocation rewrite
// ---------------------------------------------------------------------------

describe("workflow progress narration", () => {
  const src = path.join(REPO_ROOT, ".bkit/core/workflows");
  const files = fs.readdirSync(src).filter((file) => /^bkit-.*\.md$/.test(file));

  for (const file of files) {
    const raw = fs.readFileSync(path.join(src, file), "utf8");
    const name = file.slice(0, -3);
    const narration = raw.match(/^- \*\*Narrate:\*\* (.+)$/m)?.[1];
    const tracked = substituteWorkflow(raw, DEFAULT_ISSUE_TRACKER).output;
    const renderedHosts = [
      tracked,
      applyT2(applyT1(tracked)),
      applyCodexSkill(raw, name, DEFAULT_ISSUE_TRACKER),
      applyAntigravitySkill(tracked, name),
      applyOpencodeCommand(tracked),
    ];
    const firstGates = renderedHosts.map((rendered) =>
      rendered.split("\n").find((line) => /steps gate.*-start-workflow/.test(line)),
    );
    it(`preserves the progress contract across hosts: ${file}`, () => {
      expect(narration).toContain("`progressLine`");
      expect(narration).toContain("word for word");
      expect(narration).toContain("plain text outside code blocks");
      expect(narration).toContain("Headless");
      for (const rendered of renderedHosts) {
        expect(rendered).toContain(narration);
        expect(rendered).not.toMatch(
          /(?:steps finish --workflow=ship --step=ship-update-docs|steps done[^\n]*--step=debug-close-workflow)[^\n]*>\/dev\/null/,
        );
      }
    });
    if (name !== "bkit-auto") {
      it(`retains explicit first-step gates: ${file}`, () => {
        for (const gate of firstGates) expect(gate).toContain("--progress-number=1");
      });
    }
    if (name === "bkit-ship") {
      it("retains explicit rowless ship gates", () => {
        for (const rendered of renderedHosts) {
          expect(rendered).toContain(
            'steps gate --workflow=ship --step=ship-regression-guard --file="{STATUS}" --progress-number=3',
          );
          expect(rendered).toContain(
            'steps gate --workflow=ship --step=ship-bookkeeping-push --file="{STATUS}" --progress-number=9',
          );
        }
      });
    }
  }
});

describe("antigravityToolsBlock", () => {
  it("maps Claude tool names to Antigravity's vocabulary, keeping list shape", () => {
    const out = antigravityToolsBlock("tools:\n  - Read\n  - Write\n  - Edit\n  - Bash");
    expect(out).toBe(
      "tools:\n  - view_file\n  - write_to_file\n  - replace_file_content\n  - run_command\n",
    );
  });

  it("maps Grep/Glob and the web tools", () => {
    expect(antigravityToolsBlock("tools:\n  - Grep\n  - Glob\n  - WebSearch\n  - WebFetch")).toBe(
      "tools:\n  - grep_search\n  - list_dir\n  - search_web\n  - read_url\n",
    );
  });

  it("keeps MCP tool spelling unchanged", () => {
    expect(antigravityToolsBlock("tools:\n  - mcp__serena__*\n  - Read")).toBe(
      "tools:\n  - mcp__serena__*\n  - view_file\n",
    );
  });

  it("supports the inline array form and returns '' for no tools", () => {
    expect(antigravityToolsBlock("tools: [Read, Grep]")).toBe(
      "tools:\n  - view_file\n  - grep_search\n",
    );
    expect(antigravityToolsBlock(null)).toBe("");
    expect(antigravityToolsBlock("tools:\n")).toBe("");
  });
});

describe("applyAntigravityPrompt", () => {
  const lookup = new Map([["build-plan", "gemini-3.8-pro"]]);
  const effortMap = parseEffortMap(path.join(getBkitDocsRoot(), "prompts.md"));

  it("emits name, description, bare Google model and mapped tools", () => {
    const input = `---\nname: build-plan\ndescription: Execute plan tasks\neffort: high\ntools:\n  - Read\n  - Edit\npermissionMode: acceptEdits\nmaxTurns: 150\n---\nBody.\n`;
    const result = applyAntigravityPrompt(input, lookup, effortMap);
    expect(result).toContain("name: build-plan");
    expect(result).toContain("description: Execute plan tasks");
    expect(result).toContain("model: gemini-3.8-pro\n");
    expect(result).toContain("  - view_file\n");
    expect(result).toContain("  - replace_file_content\n");
    expect(result).not.toContain("permissionMode:");
    expect(result).not.toContain("maxTurns:");
  });

  it("maps effort through the Antigravity column — xhigh and max ceiling at xhigh", () => {
    const eff = (e: string) =>
      applyAntigravityPrompt(
        `---\nname: build-plan\ndescription: d\neffort: ${e}\n---\nBody.\n`,
        lookup,
        effortMap,
      ).match(/^effort: (.+)$/m)?.[1];
    expect(eff("low")).toBe("low");
    expect(eff("medium")).toBe("medium");
    expect(eff("high")).toBe("high");
    expect(eff("xhigh")).toBe("xhigh");
    expect(eff("max")).toBe("xhigh");
  });

  it("exits non-zero when the Google model lookup is missing", () => {
    const exitSpy = vi.spyOn(process, "exit").mockImplementation(((code: number) => {
      throw new Error(`process.exit(${code})`);
    }) as never);
    expect(() =>
      applyAntigravityPrompt(`---\nname: nope\ndescription: d\n---\nBody.\n`, lookup),
    ).toThrow("process.exit(1)");
    exitSpy.mockRestore();
  });

  it("returns content unchanged when there is no frontmatter", () => {
    const input = "# No frontmatter\nBody.\n";
    expect(applyAntigravityPrompt(input, lookup)).toBe(input);
  });
});

describe("applyAntigravityToolRewrites", () => {
  it("respells `Agent` to the Subagent spawns route and `Skill` to reading the plugin skill", () => {
    const out = applyAntigravityToolRewrites("Use the `Agent` tool, then the `Skill` tool.\n");
    expect(out).toBe(
      "Use the `invoke_subagent` / `swarm` route (per **Subagent spawns**), then the `read_file` / `view_file` tool (`.agents/plugins/bkit/skills/<name>/SKILL.md`).\n",
    );
  });

  it("resolves **Subagent:** @name to the plugin prompt file via the Subagent spawns route", () => {
    const out = applyAntigravityToolRewrites(
      "1. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:\n",
    );
    expect(out).toContain(
      "**Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):",
    );
    expect(out).not.toContain("`@bkit-build-plan-tasks`");
    expect(out).not.toContain("`view_file`");
  });

  it("Antigravity dispatch preserves the effective role pin through fresh spawns and retries", () => {
    const input = [
      "- **No improv:** Skip no step.",
      "- **Narrate:** Emit lines.",
      "",
      "1. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:",
      '   **If** exit 11 → invoke `@bkit-build-plan-tasks` again with "<problem>" → wait for subagent.',
      "",
      "**Subagent:** @bkit-build-challenge-1",
      "> - **Subagents:** Invoke using `@name` with `Agent` tool.",
      "",
    ].join("\n");

    const out = applyAntigravityToolRewrites(input);
    const spawnsLine = out
      .split("\n")
      .filter((line) => line.startsWith("- **Subagent spawns:**"))
      .join("\n");

    // Effective-pin resolution: role default + explicit dispatch pin override.
    expect(spawnsLine).toContain("`.agents/plugins/bkit/agents/<name>.md`");
    expect(spawnsLine).toMatch(/explicit dispatch pin/i);
    expect(spawnsLine).toMatch(/both.*model and effort/i);

    // Private invoke_subagent applies only when session matches both model and effort.
    expect(spawnsLine).toMatch(/only when the session matches both model and effort/i);
    expect(spawnsLine).toContain('`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`');

    // Differing model or effort uses swarm with exact <model>-<effort> repeated in the brief.
    expect(spawnsLine).toContain(
      '`swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`)',
    );
    expect(spawnsLine).toMatch(/repeat.*`<model>-<effort>`.*`brief`/i);
    expect(spawnsLine).toContain("swarm_wait");
    expect(spawnsLine).toContain('action: "kill"');

    // No silent fallback when swarm is unavailable: report and leave pending.
    expect(spawnsLine).not.toMatch(/fallback if `swarm` is unavailable/i);
    expect(spawnsLine).toMatch(/unavailable/i);
    expect(spawnsLine).toMatch(/leave the role pending/i);
    expect(spawnsLine).toMatch(/never silently fall back/i);

    // Preserves fresh context, continuation, and pro-tier guard.
    expect(spawnsLine).toMatch(/fresh context/i);
    expect(spawnsLine).toContain("`send_message`");
    expect(spawnsLine).toContain("`@name`");
    expect(spawnsLine).toContain('NEVER pass `Model: "pro"` to `invoke_subagent`');

    // Individual directives (numbered, bare, retry, placeholder) all refer to **Subagent spawns**
    // and never prescribe unconditional private invoke_subagent independently of the pin.
    const bodyLines = out
      .split("\n")
      .filter((line) => !line.startsWith("- **Subagent spawns:**"))
      .join("\n");
    expect(bodyLines).toContain(
      "1. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):",
    );
    expect(bodyLines).toContain(
      "**Subagent:** `.agents/plugins/bkit/agents/bkit-build-challenge-1.md` via `invoke_subagent` / `swarm` route (per **Subagent spawns**)",
    );
    expect(bodyLines).toContain(
      'invoke `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md` (via `send_message` / `@name` to continue the active subagent, or a fresh `invoke_subagent` / `swarm` spawn per **Subagent spawns**) again with "<problem>"',
    );
    expect(bodyLines).toContain(
      "Invoke `.agents/plugins/bkit/agents/name.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**)",
    );
    expect(bodyLines).not.toContain('`TypeName: "self"`, `Workspace: "inherit"`');

    expect(applyAntigravityToolRewrites(out)).toBe(out);
  });

  it("injects Subagent spawns and Shell cwd protocol bullets into workflows that spawn subagents", () => {
    const input =
      "- **No improv:** Skip no step.\n- **Narrate:** Emit lines.\n\n1. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:\n";
    const out = applyAntigravityToolRewrites(input);
    expect(out).toContain("- **Subagent spawns:**");
    expect(out).toContain('`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`');
    expect(out).toContain(
      '`swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`)',
    );
    expect(out).toContain('NEVER pass `Model: "pro"` to `invoke_subagent`');
    expect(out).toContain("`send_message`");
    expect(out).toContain("- **Shell cwd:**");
    expect(out).toContain('cd "{WORKTREE_PATH}" && ...');
    // Idempotent when run twice.
    expect(applyAntigravityToolRewrites(out)).toBe(out);
  });

  it("rewrites the persistent-cwd Worktrees clause to match Antigravity fresh-shell run_command", () => {
    const input =
      "- **Worktrees:** `cd` into `{WORKTREE_PATH}`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.\n";
    const out = applyAntigravityToolRewrites(input);
    expect(out).not.toContain("cwd persists across subsequent Bash calls");
    expect(out).toContain("`run_command` runs each command in a fresh shell (no persistent `cd`)");
    expect(out).toContain('cd "{WORKTREE_PATH}" && ...');
  });

  it("leaves @name in body prose untouched and does not inject subagent protocol when no Agent tool exists", () => {
    const input = "- **No improv:** Skip no step.\nSee @build-plan for details.\n";
    expect(applyAntigravityToolRewrites(input)).toBe(input);
  });

  it("documents swarm 24-char name cap and reactive wait in ANTIGRAVITY_SUBAGENT_PROTOCOL", () => {
    const input =
      "- **No improv:** Skip no step.\n- **Narrate:** Emit lines.\n\n1. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:\n";
    const out = applyAntigravityToolRewrites(input);
    const spawnsLine = out
      .split("\n")
      .filter((line) => line.startsWith("- **Subagent spawns:**"))
      .join("\n");
    expect(spawnsLine).toMatch(/24/);
    expect(spawnsLine).toMatch(/lowercase/i);
    expect(spawnsLine).toContain("bkit-<phase>-");
    expect(spawnsLine).toContain("swarm_wait");
    expect(spawnsLine).toMatch(/board/i);
    expect(spawnsLine).toContain('action: "kill"');
    expect(applyAntigravityToolRewrites(out)).toBe(out);
  });

  /** The sentences of the rendered Antigravity **Subagent spawns** bullet. */
  const antigravitySpawnSentences = () =>
    applyAntigravityToolRewrites(
      "- **No improv:** Skip no step.\n- **Narrate:** Emit lines.\n\n1. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:\n",
    )
      .split("\n")
      .filter((line) => line.startsWith("- **Subagent spawns:**"))
      .join("\n")
      .split(/(?<=\.)\s+(?=[A-Z])/);

  it("the Antigravity instructions check the model list first", () => {
    const sentences = antigravitySpawnSentences();
    const check = sentences.find((s) => /action\b[^.]{0,10}\bmodels\b/.test(s));
    expect(check, "no check of the model list").toBeDefined();
    expect(check).toContain("`swarm`");
    expect(check).toMatch(/\bbefore\b/i);
    expect(check).toContain("<model>-<effort>");
    // A killed worker's name cannot be used again.
    expect(sentences.join(" ")).toMatch(/give a replacement a new `name`/i);
  });

  it("an Antigravity model that is not offered follows the recorded route", () => {
    const sentences = antigravitySpawnSentences();
    const text = sentences.join(" ");
    const route = sentences.findIndex((s) => s.includes("is not on the model list"));
    expect(route, "no route for a model that is not offered").toBeGreaterThanOrEqual(0);
    const following = sentences.slice(route).join(" ");
    expect(following).toContain("gemini-4-neon");
    expect(following).toContain("gemini-4-carbon");
    expect(following).toContain("bkit status row --type=model-fallback");
    expect(following).toMatch(/at most `?high\b/i);
    const both = sentences
      .filter((s) => /\b(?:too|either|also)\b/i.test(s))
      .filter((s) => /\bboth\b/i.test(s));
    expect(both.join(" "), "no stop naming both models when the fallback is missing too").toMatch(
      /pending|stop/i,
    );
    const other = sentences.filter((s) => /\b(?:any )?other model\b/i.test(s));
    expect(other.join(" "), "no stop for a missing model other than Neon").toMatch(/pending|stop/i);
    expect(text).toContain("never silently fall back");
  });

  it("an unreadable Antigravity model list starts the helper as today", () => {
    const unread = antigravitySpawnSentences().find((s) =>
      /the model list cannot be read/i.test(s),
    );
    expect(unread, "no sentence for a model list that cannot be read").toBeDefined();
    expect(unread).toMatch(/\bstart\b[^.]*\bhelper\b|\bhelper\b[^.]*\bstarts?\b/i);
    expect(unread).not.toMatch(/pending|\bstop\b/i);
  });

  it("rewrites subagent worktree cd, standalone ship cd, retry @bkit-* refs, and bkit-auto in-session execution", () => {
    const workflowsDir = path.join(REPO_ROOT, ".bkit/core/workflows");
    const files = fs
      .readdirSync(workflowsDir)
      .filter((f) => /^bkit-.*\.md$/.test(f))
      .sort();
    expect(files).toHaveLength(6);

    const rendered = new Map<string, string>();
    for (const f of files) {
      const raw = fs.readFileSync(path.join(workflowsDir, f), "utf-8");
      const out = applyAntigravityToolRewrites(
        substituteWorkflow(raw, DEFAULT_ISSUE_TRACKER).output,
      );
      expect(out, f).not.toContain("Switch into the working directory with");
      expect(out, f).not.toContain('cd "{WORKTREE_PATH}" || exit 1');
      expect(out, f).not.toMatch(/\binvoke `@bkit-[a-z0-9-]+`/);
      expect(applyAntigravityToolRewrites(out), f).toBe(out);
      rendered.set(f, out);
    }

    const buildOut = rendered.get("bkit-build.md")!;
    expect(buildOut).toMatch(/Your working directory is [`"]?\{WORKTREE_PATH\}[`"]?/);
    expect(buildOut).toContain('cd "{WORKTREE_PATH}" &&');
    expect(buildOut).toContain(".agents/plugins/bkit/agents/bkit-build-plan-tests.md");
    expect(buildOut).toContain(".agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md");
    expect(buildOut).toContain("send_message");
    expect(buildOut).toContain("- [ ] Subagent invoked (`@bkit-build-plan-tasks`, no inline work)");

    const designOut = rendered.get("bkit-design.md")!;
    expect(designOut).toMatch(/Your working directory is [`"]?\{REPO_ROOT\}[`"]?/);
    expect(designOut).toContain('cd "{REPO_ROOT}" &&');
    expect(designOut).toContain("`run_command`");

    const planOut = rendered.get("bkit-plan.md")!;
    expect(planOut).toContain(".agents/plugins/bkit/agents/bkit-plan-generate.md");
    expect(planOut).toContain(".agents/plugins/bkit/agents/bkit-plan-update.md");
    expect(planOut).toContain("- [ ] Subagent invoked (`@bkit-plan-generate`, no inline work)");

    const shipOut = rendered.get("bkit-ship.md")!;
    expect(shipOut).toContain(
      '   cd "{WORKTREE_PATH}" && "{BKIT}" status path --workflow=ship --fid="{FID}" --month="{YYYYMM}"',
    );
    expect(shipOut).toContain("- [ ] Subagent invoked (`@bkit-ship-update-docs`, no inline work)");

    const customRetry = applyAntigravityToolRewrites(
      '   - **If** exit 1 → invoke `@bkit-plan-update` again with Context "Fix".\n',
      "custom/agents",
    );
    expect(customRetry).toContain("custom/agents/bkit-plan-update.md");
    expect(customRetry).toContain("send_message");

    const autoOut = rendered.get("bkit-auto.md")!;
    expect(autoOut).toContain("`read_file`");
    expect(autoOut).toContain("`view_file`");
    expect(autoOut).toContain(".agents/plugins/bkit/skills/<name>/SKILL.md");
    expect(autoOut).not.toContain("then exit");
    expect(autoOut).not.toContain("Orchestrator exits and the dispatched skill owns the session");
    expect(autoOut).toMatch(/in[- ]session/i);
  });

  it("rewrites bkit-debug Step 2 stateful cd and prefixes worktree cd on workflows start", () => {
    const workflowsDir = path.join(REPO_ROOT, ".bkit/core/workflows");
    const rawDebug = fs.readFileSync(path.join(workflowsDir, "bkit-debug.md"), "utf-8");
    const debugOut = applyAntigravityToolRewrites(
      substituteWorkflow(rawDebug, DEFAULT_ISSUE_TRACKER).output,
    );

    const step2Parts = debugOut.split("## 🤖 Step 2 — Worktree Setup\n");
    expect(step2Parts).toHaveLength(2);
    const step2 = step2Parts[1].split("\n## 🤖 Step 3 — Run Tests")[0];

    expect(debugOut).not.toContain("verify with `pwd`");
    expect(debugOut).not.toContain("verify with pwd");
    const exit0Route = step2.split("Route:\n")[1].split("\n   - **If** exit 3 →")[0];
    expect(exit0Route).not.toContain('→ `cd "{WORKTREE_PATH}"` →');
    expect(exit0Route).toMatch(/run_command/);
    expect(exit0Route).toContain('cd "{WORKTREE_PATH}" &&');
    expect(exit0Route).toContain("sub-step 2");

    expect(step2).not.toMatch(/^[ \t]*mkdir -p "\{OUTBOX\}" \|\| exit 1$/m);
    expect(step2).toContain(
      '   cd "{WORKTREE_PATH}" && mkdir -p "{OUTBOX}" || exit 1\n   "{BKIT}" workflows start --workflow=debug',
    );
    expect(applyAntigravityToolRewrites(debugOut)).toBe(debugOut);

    for (const wf of ["bkit-build.md", "bkit-design.md", "bkit-plan.md"]) {
      const raw = fs.readFileSync(path.join(workflowsDir, wf), "utf-8");
      const out = applyAntigravityToolRewrites(
        substituteWorkflow(raw, DEFAULT_ISSUE_TRACKER).output,
      );
      expect(out, wf).toMatch(
        /cd "\{WORKTREE_PATH\}" && mkdir -p "\{OUTBOX\}" \|\| exit [12]\n[ \t]*"\{BKIT\}" workflows start/,
      );
      expect(out, wf).not.toContain('cd "{WORKTREE_PATH}" && cd "{WORKTREE_PATH}" &&');
      expect(applyAntigravityToolRewrites(out), wf).toBe(out);
    }
  });

  it("prefixes worktree cd onto bkit-ship workflows start block", () => {
    const workflowsDir = path.join(REPO_ROOT, ".bkit/core/workflows");
    const rawShip = fs.readFileSync(path.join(workflowsDir, "bkit-ship.md"), "utf-8");
    const substitutedShip = substituteWorkflow(rawShip, DEFAULT_ISSUE_TRACKER).output;
    const shipOut = applyAntigravityToolRewrites(substitutedShip);

    const step1Parts = shipOut.split("## 🤖 Step 1 — Start Workflow\n");
    expect(step1Parts).toHaveLength(2);
    const step1 = step1Parts[1].split("\n### 🔒 Gate 1 — Start Workflow")[0];

    expect(step1).toContain(
      '   cd "{WORKTREE_PATH}" && "{BKIT}" status path --workflow=ship --fid="{FID}" --month="{YYYYMM}"',
    );
    expect(shipOut).not.toMatch(/^[ \t]*"\{BKIT\}" workflows start --workflow=ship/m);
    expect(step1).toContain(
      [
        '   cd "{WORKTREE_PATH}" && "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1',
        '   "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1',
        '   "{BKIT}" runtime row --workflow=ship --file="{STATUS}" >/dev/null || exit 1',
        '   "{BKIT}" runtime assert --workflow=ship --file="{STATUS}" >/dev/null',
      ].join("\n"),
    );
    expect(shipOut).not.toContain('cd "{WORKTREE_PATH}" && cd "{WORKTREE_PATH}" &&');
    expect(applyAntigravityToolRewrites(shipOut)).toBe(shipOut);

    const skillOut = applyAntigravitySkill(substitutedShip, "bkit-ship");
    expect(skillOut).not.toMatch(/^[ \t]*"\{BKIT\}" workflows start --workflow=ship/m);
    expect(skillOut).toContain(
      '   cd "{WORKTREE_PATH}" && "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1',
    );
  });
});

describe("applyAntigravitySkill", () => {
  const wf =
    '---\ndescription: "Build Feature — Autonomous implementation"\n---\n\n# Build\n\n**Subagent:** @bkit-build-challenge-1\n';

  it("adds name, keeps the description and rewrites invocations in the body", () => {
    const out = applyAntigravitySkill(wf, "bkit-build");
    expect(out).toMatch(/^---\nname: bkit-build\n/);
    expect(out).toContain('description: "Build Feature — Autonomous implementation (Antigravity)"');
    expect(out).toContain(
      "**Subagent:** `.agents/plugins/bkit/agents/bkit-build-challenge-1.md` via `invoke_subagent` / `swarm` route (per **Subagent spawns**)",
    );
  });

  it("supplies frontmatter when the workflow has none", () => {
    const out = applyAntigravitySkill("# Bare\n", "bkit-x");
    expect(out).toMatch(/^---\nname: bkit-x\ndescription: .+\n---\n/);
  });

  it("opens a skill over the loader limit with a read-in-full line naming its last section", () => {
    const steps = "Step text.\n".repeat(2_500);
    const out = applyAntigravitySkill(
      `---\ndescription: "Build"\n---\n\n# Build\n\n## Step 1\n\n${steps}\n### Gate 9 — Close\n\n- [ ] Done\n`,
      "bkit-build",
    );
    expect(out).toContain(
      '(Antigravity)"\n---\n\n**Whole prompt:** Read this file in full with `read_file` / `view_file` (`.agents/plugins/bkit/skills/bkit-build/SKILL.md`) before you do anything else, because the skill loader passes on only its first 24,000 bytes. The last section is § Gate 9 — Close.\n\n# Build\n',
    );
    expect(out.match(/\*\*Whole prompt:\*\*/g)).toHaveLength(1);
  });

  it("measures the loader limit in bytes and leaves a shorter skill unchanged", () => {
    const skill = (text: string) => applyAntigravitySkill(`# Bare\n\n${text}\n`, "bkit-x");
    expect(skill("a".repeat(12_000))).not.toContain("**Whole prompt:**");
    // Same character count, three bytes per character.
    expect(skill("→".repeat(12_000))).toContain("**Whole prompt:**");
  });

  it("gives a rendered skill of 24,001 bytes the read-in-full line, and one of 24,000 bytes none", () => {
    const skill = (length: number) => applyAntigravitySkill("a".repeat(length), "bkit-x");
    const rest = Buffer.byteLength(skill(0));
    const atLimit = skill(24_000 - rest);
    expect(Buffer.byteLength(atLimit)).toBe(24_000);
    expect(atLimit).not.toContain("**Whole prompt:**");
    expect(skill(24_001 - rest)).toContain("**Whole prompt:**");
  });
});

describe("subagent renderers — shared opening (name required, model looked up, exit 1)", () => {
  const renderers: ReadonlyArray<
    readonly [host: string, render: (c: string) => string, missingModel: string]
  > = [
    ["cursor", (c) => applyT3(c, lookup), "Missing model lookup for nope"],
    ["opencode", (c) => applyOpencodeAgent(c, lookup), "Missing opencode model lookup for nope"],
    ["codex", (c) => applyCodexAgent(c, lookup), "Missing codex model lookup for nope"],
    [
      "antigravity",
      (c) => applyAntigravityPrompt(c, lookup),
      "Missing antigravity model lookup for nope",
    ],
  ];

  function loggedBeforeExit(render: () => string): string[] {
    const exitSpy = vi.spyOn(process, "exit").mockImplementation(((code: number) => {
      throw new Error(`process.exit(${code})`);
    }) as never);
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    try {
      expect(render).toThrow("process.exit(1)");
      return errorSpy.mock.calls.map((c) => String(c[0]));
    } finally {
      errorSpy.mockRestore();
      exitSpy.mockRestore();
    }
  }

  it.each(renderers)("%s: a missing `name` exits 1 with the name message", (_host, render) => {
    const logged = loggedBeforeExit(() => render(md("description: d")));
    expect(logged).toHaveLength(1);
    expect(logged[0]).toMatch(/ Subagent frontmatter missing 'name' field$/);
  });

  it.each(renderers)("%s: a missing model exits 1 with the lookup message", (_h, render, msg) => {
    const logged = loggedBeforeExit(() => render(md("name: nope\ndescription: d")));
    expect(logged).toHaveLength(1);
    expect(logged[0].endsWith(` ${msg}`)).toBe(true);
  });

  it.each(renderers)("%s: content without frontmatter passes through", (_host, render) => {
    const bare = "# No frontmatter\nBody.\n";
    expect(render(bare)).toBe(bare);
  });
});

describe("autoCompactWindow — Claude-only per-agent compaction window", () => {
  const withWindow = md("name: a\ndescription: d\neffort: high\nautoCompactWindow: 300000");

  it("opencode agent drops autoCompactWindow", () => {
    const out = applyOpencodeAgent(withWindow, lookup, effortMap, "openrouter");
    expect(out).toContain("name: a\n");
    expect(out).not.toContain("autoCompactWindow");
  });

  it("codex agent drops autoCompactWindow", () => {
    const out = applyCodexAgent(withWindow, lookup, effortMap);
    expect(readToml(out).name).toBe("a");
    expect(out).not.toContain("autoCompactWindow");
    expect(out).not.toContain("model_auto_compact_token_limit");
  });

  it("cursor and antigravity agents drop autoCompactWindow", () => {
    for (const out of [
      applyT3(withWindow, lookup, effortMap),
      applyAntigravityPrompt(withWindow, lookup, effortMap),
    ]) {
      expect(out).toContain("name: a\n");
      expect(out).not.toContain("autoCompactWindow");
    }
  });

  const src = path.join(REPO_ROOT, ".bkit/core/prompts");
  const files = fs.readdirSync(src).filter((f) => f.startsWith("bkit-") && f.endsWith(".md"));

  it("no shipped bkit prompt source contains autoCompactWindow", () => {
    expect(files).toHaveLength(41);
    const withKey = files.filter((f) =>
      /\bautoCompactWindow\b/.test(fs.readFileSync(path.join(src, f), "utf-8")),
    );
    expect(withKey).toEqual([]);
  });
});

describe("clampOpencodeVariant — the variant a model actually exposes on its gateway", () => {
  it("clamps max down to the model's top rung", () => {
    expect(clampOpencodeVariant("openrouter", "google/gemini-4-argon", "max")).toBe("high");
    expect(clampOpencodeVariant("openrouter", "google/gemini-4-carbon", "max")).toBe("high");
    expect(clampOpencodeVariant("openrouter", "google/gemini-4-neon", "max")).toBe("xhigh");
    expect(clampOpencodeVariant("opencode-zen", "gemini-4-hydrogen", "max")).toBe("xhigh");
    expect(clampOpencodeVariant("google", "gemini-4-neon", "max")).toBe("xhigh");
    expect(clampOpencodeVariant("google", "gemini-4-carbon", "max")).toBe("high");
    expect(clampOpencodeVariant("anthropic", "claude-opus-5-6", "max")).toBe("max");
    expect(clampOpencodeVariant("openrouter", "z-ai/glm-5.3-flash", "max")).toBe("max");
    expect(clampOpencodeVariant("openrouter", "xiaomi/mimo-v2.6-pro-ultraspeed", "max")).toBeNull();
  });

  it("keeps a supported value and passes unknown models and gateways through", () => {
    expect(clampOpencodeVariant("openrouter", "deepseek/deepseek-v4.1-flash-1214", "max")).toBe(
      "max",
    );
    expect(clampOpencodeVariant("openrouter", "vendor/unlisted-model", "max")).toBe("max");
    expect(clampOpencodeVariant("custom-gateway", "deepseek-v4.1-flash", "none")).toBe("none");
    expect(clampOpencodeVariant("openrouter", "x/anything", null)).toBeNull();
  });

  it("raises a rung the model cannot express to its lowest", () => {
    expect(clampOpencodeVariant("openrouter", "minimax/minimax-m3.1-flash", "none")).toBe("low");
  });

  it("clamps none to low for deepseek-v4.1-flash on opencode-zen and opencode-go", () => {
    expect(clampOpencodeVariant("opencode-zen", "deepseek-v4.1-flash", "none")).toBe("low");
    expect(clampOpencodeVariant("opencode-go", "deepseek-v4.1-flash", "none")).toBe("low");
    expect(clampOpencodeVariant("openrouter", "deepseek/deepseek-v4.1-flash-1214", "none")).toBe(
      "none",
    );
  });

  it("reads kimi-k3's effort levels per gateway — none of them is toggle-only", () => {
    expect(clampOpencodeVariant("openrouter", "moonshotai/kimi-k3", "none")).toBe("none");
    expect(clampOpencodeVariant("opencode-zen", "kimi-k3", "none")).toBe("low");
    expect(clampOpencodeVariant("opencode-go", "kimi-k3", "none")).toBe("max");
  });

  it("writes no variant for mimo-v2.6-pro on opencode-go", () => {
    expect(clampOpencodeVariant("opencode-go", "mimo-v2.6-pro", "max")).toBeNull();
  });
});

describe("applyOpencodeAgent — the clamp follows the gateway", () => {
  const lowAgent = `---\nname: build-plan\ndescription: desc\neffort: low\nmodel: claude-sonnet-5-5\n---\nBody.\n`;

  it("renders low effort on deepseek-v4.1-flash as variant: low on Zen and Go, none on OpenRouter", () => {
    const gatewayLookup = new Map([["build-plan", "deepseek-v4.1-flash"]]);
    for (const provider of ["opencode-zen", "opencode-go"]) {
      expect(applyOpencodeAgent(lowAgent, gatewayLookup, effortMap, provider)).toContain(
        "variant: low\n",
      );
    }
    const openrouterLookup = new Map([["build-plan", "deepseek/deepseek-v4.1-flash-1214"]]);
    expect(applyOpencodeAgent(lowAgent, openrouterLookup, effortMap, "openrouter")).toContain(
      "variant: none\n",
    );
  });

  const agentAt = (effort: string) =>
    `---\nname: judge\ndescription: desc\neffort: ${effort}\nmodel: claude-opus-5-5\n---\nBody.\n`;

  it("keeps the agent's own effort on a model at or above the sonnet bar", () => {
    for (const [provider, model] of [
      ["openrouter", "openai/gpt-6.2-sol"],
      ["opencode-zen", "gpt-6.2-sol"],
      ["openrouter", "anthropic/claude-opus-5.6"],
      ["openrouter", "anthropic/claude-sonnet-5.6"],
      ["opencode-zen", "claude-opus-5-6"],
      ["opencode-zen", "claude-sonnet-5-6"],
      ["anthropic", "claude-opus-5-6"],
      ["anthropic", "claude-sonnet-5-6"],
      ["openai", "gpt-6.3-astra"],
      ["openai", "gpt-6.2-sol"],
      ["google", "gemini-4-neon"],
    ]) {
      const lookup = new Map([["judge", model]]);
      expect(applyOpencodeAgent(agentAt("high"), lookup, effortMap, provider)).toContain(
        "variant: high\n",
      );
      expect(applyOpencodeAgent(agentAt("medium"), lookup, effortMap, provider)).toContain(
        "variant: medium\n",
      );
    }
  });

  it("raises a model under the sonnet bar to its top rung", () => {
    const lookup = new Map([["judge", "deepseek/deepseek-v4.1-flash-1214"]]);
    expect(applyOpencodeAgent(agentAt("medium"), lookup, effortMap, "openrouter")).toContain(
      "variant: max\n",
    );
  });
});

describe("applyAntigravityPrompt — effort beyond the model's ceiling", () => {
  it("clamps each Gemini model to its top effort rung and leaves unlisted models alone", () => {
    const map = new Map([
      ["medium", "medium"],
      ["high", "high"],
      ["xhigh", "xhigh"],
      ["max", "max"],
    ]);
    const effortMap = new Map([["Antigravity", map]]);
    const lookup = new Map([
      ["argon", "gemini-4-argon"],
      ["carbon", "gemini-4-carbon"],
      ["neon", "gemini-4-neon"],
      ["hydrogen", "gemini-4-hydrogen"],
      ["other", "some-other-model"],
    ]);
    const prompt = (name: string, eff: string) =>
      `---\nname: ${name}\ndescription: x\neffort: ${eff}\ntools: Read\n---\n\nBody.\n`;
    expect(applyAntigravityPrompt(prompt("argon", "xhigh"), lookup, effortMap)).toContain(
      "effort: high\n",
    );
    expect(applyAntigravityPrompt(prompt("carbon", "xhigh"), lookup, effortMap)).toContain(
      "effort: high\n",
    );
    expect(applyAntigravityPrompt(prompt("carbon", "max"), lookup, effortMap)).toContain(
      "effort: high\n",
    );
    expect(applyAntigravityPrompt(prompt("neon", "xhigh"), lookup, effortMap)).toContain(
      "effort: xhigh\n",
    );
    expect(applyAntigravityPrompt(prompt("neon", "max"), lookup, effortMap)).toContain(
      "effort: xhigh\n",
    );
    expect(applyAntigravityPrompt(prompt("hydrogen", "max"), lookup, effortMap)).toContain(
      "effort: xhigh\n",
    );
    expect(applyAntigravityPrompt(prompt("other", "max"), lookup, effortMap)).toContain(
      "effort: max\n",
    );
  });
});

describe("Workflows / commands orchestrator rule", () => {
  it("keeps Workflows / commands rule host-neutral across rules template and instructions store", () => {
    const rulesTemplate = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit/core/.agents/rules.md"),
      "utf-8",
    );
    const bullet = rulesTemplate
      .split("\n")
      .filter((line) => line.startsWith("- **Workflows / commands:**"))
      .join("\n");
    expect(bullet.length).toBeGreaterThan(0);

    const oldClaudeOnly =
      "**Workflows / commands:** Invoke subagents with the `Agent` tool and `@name`, and skills with the `skill` tool and `/name`, never by a prose request the host may or may not act on. The orchestrator provides context; the subagent executes and writes directly.";
    expect(bullet).not.toContain(
      "Invoke subagents with the `Agent` tool and `@name`, and skills with the `skill` tool and `/name`",
    );
    expect(bullet).toMatch(/native/i);
    expect(bullet).toContain("invoke_subagent");
    expect(bullet).toContain("spawn_agent");
    expect(bullet).toContain(
      "The orchestrator provides context; the subagent executes and writes directly.",
    );

    const store = fs.readFileSync(path.join(REPO_ROOT, ".bkit/instructions.md"), "utf-8");
    const afterHeading = store.split("### workflows-commands\n");
    expect(afterHeading.length).toBeGreaterThan(1);
    const section = afterHeading[1].split("\n### ")[0];
    const textParts = section.split("```text\n");
    expect(textParts.length).toBeGreaterThan(1);
    const storeText = textParts[1].split("\n```")[0];
    const retiredParts = section.split("```retired\n");
    expect(retiredParts.length).toBeGreaterThan(1);
    const retiredText = retiredParts[1].split("\n```")[0];

    expect(storeText).toBe(bullet.replace(/^- /, ""));
    expect(retiredText).toContain(oldClaudeOnly);
  });
});

function agentToolsBlock(host: string, name: string): string {
  const file = path.join(REPO_ROOT, host, "agents", `${name}.md`);
  const fmBlock = fs.readFileSync(file, "utf-8").split(/^---$/m)[1] ?? "";
  return fmBlock.match(/^tools:.*\n(?:[ \t]+.*\n)*/m)?.[0] ?? "";
}

it("the hand-written OpenCode release agents disable what their Claude masters omit", () => {
  for (const name of ["utility-new-release", "utility-pre-release-check"]) {
    const expected = opencodeToolsBlock(agentToolsBlock(".claude", name));
    expect(expected, `${name} master omits built-ins`).toContain(": false\n");
    expect(agentToolsBlock(".opencode", name), name).toBe(expected);
  }
});
