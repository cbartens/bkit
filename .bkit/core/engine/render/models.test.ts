// render/models.test.ts — Unit tests for the § Models lookup, consumer overrides and the effort map.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { describe, expect, it, vi } from "vitest";
import {
  ANTIGRAVITY_AGENTS_DIR,
  applyCodexAgent,
  applyOpencodeAgent,
  parseFrontmatter,
} from "./hosts";
import {
  configuredModel,
  parseEffortMap,
  lookupEffort,
  effortColumnForProgram,
  formatModelPin,
  parseModelLookup,
  buildOpencodeModelLookup,
  parseModelOverrides,
  applyModelOverrides,
  unknownModelOverrides,
  parseModelLookupForColumn,
  opencodeProviderId,
  parseRaisedSubagents,
  readRaisedSubagents,
  extendLookupsWithRaised,
} from "./models";
import { OPENCODE_PROVIDERS } from "../shared/egress";
import { getBkitDocsRoot, getPromptsRoot } from "../shared/package-roots";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeSubagentsMd(
  rows: Array<{ name: string; cursorModel: string; opencodeModel?: string }>,
): string {
  const tableRows = rows
    .map(
      (r) =>
        `| \`${r.name}\` | ${r.cursorModel} | ${r.opencodeModel ?? "ollama/test:7b"} | medium | — | test role |`,
    )
    .join("\n");
  return `# Subagents\n\n## Models\n\n| Prompt | Cursor | Ollama (Local) | Effort | Cursor RO | Role |\n| --- | --- | --- | --- | --- | --- |\n${tableRows}\n`;
}

/** The frontmatter `name` of every non-empty-named prompt file in .bkit/prompts/. */
function promptAgentNames(): string[] {
  return fs
    .readdirSync(getPromptsRoot())
    .filter((f) => f.endsWith(".md"))
    .map((f) =>
      fs.readFileSync(path.join(getPromptsRoot(), f), "utf-8").match(/^---\r?\n([\s\S]*?)\r?\n---/),
    )
    .flatMap((fmMatch) => (fmMatch ? [parseFrontmatter(fmMatch[1]).get("name") ?? ""] : []))
    .filter((name) => name !== "");
}

/** A test-only prompt on the haiku tier: no shipped prompt pins `claude-haiku-5-5`. */
const HAIKU_FIXTURE = "bkit-fixture-haiku";

/**
 * The shipped prompts.md with one haiku-tier row added under the § Models header, so the
 * tier's per-provider pins stay pinned while no shipped agent uses them.
 */
const HAIKU_PROMPTS = (() => {
  const real = fs.readFileSync(path.join(getBkitDocsRoot(), "prompts.md"), "utf-8");
  const header = real.indexOf("| Prompt | Anthropic |");
  const afterSeparator = real.indexOf("\n", real.indexOf("\n", header) + 1) + 1;
  const row = `| \`${HAIKU_FIXTURE}\` | \`claude-haiku-5-5\` | \`gpt-6-luna\` | \`gemini-3.8-flash\` | \`composer-2.5\` | \`z-ai/glm-5.3-flash\` | \`deepseek-v4.1-flash:1214\` | \`glm-5.3-flash\` | \`deepseek-v4.1-flash\` | \`high\` | 50 | test fixture |\n`;
  const file = path.join(os.tmpdir(), `haiku-prompts-${process.pid}.md`);
  fs.writeFileSync(file, real.slice(0, afterSeparator) + row + real.slice(afterSeparator));
  return file;
})();

// ---------------------------------------------------------------------------
// parseModelLookup — one row per shipped agent
// ---------------------------------------------------------------------------

it("parseRaisedSubagents resolves gaps-remediate and diagnose raised pins from prompts.md and steps up effort when normal and raised pins would otherwise match", () => {
  const prompts = path.join(getBkitDocsRoot(), "prompts.md");
  const gaps = "bkit-build-plan-gaps-remediate";
  const diagnose = "bkit-debug-failure-diagnose";
  // Contract: specs identify the base, twin and independent model/effort sources.
  expect(parseRaisedSubagents(prompts)).toEqual([
    {
      base: gaps,
      raised: `${gaps}-raised`,
      modelFrom: "bkit-build-plan-verify",
      effortFrom: "bkit-plan-scope-check",
    },
    {
      base: diagnose,
      raised: `${diagnose}-raised`,
      modelFrom: diagnose,
      effortFrom: "bkit-debug-failure-soak",
    },
  ]);

  const sourceEfforts = parseModelLookupForColumn(prompts, "Effort");
  expect(sourceEfforts.get("bkit-plan-scope-check")).toBe("medium");
  expect(sourceEfforts.get("bkit-debug-failure-diagnose")).toBe("high");
  expect(sourceEfforts.get("bkit-debug-failure-soak")).toBe("xhigh");
  const unchangedModel = (model: string | undefined) => model;
  const cases = [
    {
      program: "claude",
      provider: "anthropic",
      column: "Anthropic",
      gapsEffort: "medium",
      diagnoseEffort: "xhigh",
    },
    {
      program: "codex",
      provider: "openai",
      column: "OpenAI",
      gapsEffort: "medium",
      diagnoseEffort: "xhigh",
    },
    {
      program: "cursor",
      provider: "cursor",
      column: "Cursor",
      gapsEffort: "medium",
      diagnoseEffort: "xhigh",
      gapsPin: (model: string | undefined) =>
        model?.replace(/-(low|medium|high|xhigh)$/, "-medium"),
      diagnosePin: (model: string | undefined) =>
        model?.replace(/-(low|medium|high|xhigh)$/, "-xhigh"),
    },
    {
      program: "antigravity",
      provider: "google",
      column: "Google",
      gapsEffort: "high",
      diagnoseEffort: "xhigh",
    },
    {
      program: "opencode",
      provider: "openrouter",
      column: "OpenRouter",
      gapsEffort: "medium",
      diagnoseEffort: "xhigh",
    },
    {
      program: "opencode",
      provider: "opencode-zen",
      column: "OpenCode Zen",
      gapsEffort: "medium",
      diagnoseEffort: "xhigh",
    },
    {
      program: "opencode",
      provider: "opencode-go",
      column: "OpenCode Go",
      gapsEffort: "high",
      diagnoseEffort: "high",
    },
    {
      program: "opencode",
      provider: "anthropic",
      column: "Anthropic",
      gapsEffort: "medium",
      diagnoseEffort: "xhigh",
    },
    {
      program: "opencode",
      provider: "openai",
      column: "OpenAI",
      gapsEffort: "medium",
      diagnoseEffort: "xhigh",
    },
    {
      program: "opencode",
      provider: "google",
      column: "Google",
      gapsEffort: "high",
      diagnoseEffort: "xhigh",
    },
  ].map((host) => ({ gapsPin: unchangedModel, diagnosePin: unchangedModel, ...host }));
  for (const host of cases) {
    const sourceModels = parseModelLookupForColumn(prompts, host.column);
    // Contract: extendLookupsWithRaised(path, options) returns extended modelLookup
    // and effortLookup maps. Efforts are resolved host settings, models are bare pins.
    const resolved = extendLookupsWithRaised(prompts, {
      program: host.program,
      provider: host.provider,
      modelLookup: new Map(sourceModels),
      effortLookup: new Map(sourceEfforts),
    });
    const gapsModel = sourceModels.get("bkit-build-plan-verify");
    const diagnoseModel = sourceModels.get(diagnose);
    expect(gapsModel).toBeTruthy();
    expect(diagnoseModel).toBeTruthy();
    expect(resolved.modelLookup.get(`${gaps}-raised`)).toBe(host.gapsPin(gapsModel));
    expect(resolved.modelLookup.get(`${diagnose}-raised`)).toBe(host.diagnosePin(diagnoseModel));
    expect(resolved.effortLookup.get(`${gaps}-raised`)).toBe(host.gapsEffort);
    expect(resolved.effortLookup.get(`${diagnose}-raised`)).toBe(host.diagnoseEffort);
    expect(resolved.modelLookup.get(gaps)).toBe(sourceModels.get(gaps));
    expect(resolved.modelLookup.get(diagnose)).toBe(sourceModels.get(diagnose));
    expect(resolved.effortLookup.get(gaps)).toBe("medium");
    expect(resolved.effortLookup.get(diagnose)).toBe("high");
  }
});

it("parseRaisedSubagents fails loudly when raised section or source agent pin is missing", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "raised-pins-invalid-"));
  const source = fs.readFileSync(path.join(getBkitDocsRoot(), "prompts.md"), "utf-8");
  const withoutRaised = source.replace(
    /^### Raised subagent pins\b[\s\S]*?(?=^#{1,3} |$(?![\s\S]))/m,
    "",
  );
  const header =
    "### Raised subagent pins\n\n| Base agent | Raised agent | Model pins from | Effort from |\n| --- | --- | --- | --- |\n";
  const gapsRow =
    "| `bkit-build-plan-gaps-remediate` | `bkit-build-plan-gaps-remediate-raised` | `bkit-build-plan-verify` | `bkit-plan-scope-check` |\n";
  const diagnoseRow =
    "| `bkit-debug-failure-diagnose` | `bkit-debug-failure-diagnose-raised` | `bkit-debug-failure-diagnose` | `bkit-debug-failure-soak` |\n";
  const valid = withoutRaised + "\n" + header + gapsRow + diagnoseRow;
  const write = (name: string, content: string) => {
    const file = path.join(dir, `${name}.md`);
    fs.writeFileSync(file, content);
    return file;
  };
  expect(parseRaisedSubagents(write("valid", valid))).toHaveLength(2);
  const invalid = [
    withoutRaised,
    withoutRaised + "\n" + header,
    withoutRaised + "\n" + header + "| missing cells |\n",
    valid + gapsRow,
    valid.replace(
      "| `bkit-build-plan-verify` | `bkit-plan-scope-check` |",
      "| `bkit-missing-model-source` | `bkit-plan-scope-check` |",
    ),
    valid.replace("| `bkit-plan-scope-check` |\n", "| `bkit-missing-effort-source` |\n"),
    valid.replace(/^\| `bkit-build-plan-verify` \|.*\n/m, ""),
    valid.replace(/^\| `bkit-debug-failure-soak` \|.*\n/m, ""),
  ];
  for (const [index, content] of invalid.entries()) {
    expect(() => parseRaisedSubagents(write(`invalid-${index}`, content))).toThrow();
  }
});

it("parseRaisedSubagents rejects path-traversing, non-bkit, or base-colliding raised agent names", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "raised-pins-names-"));
  try {
    const source = fs.readFileSync(path.join(getBkitDocsRoot(), "prompts.md"), "utf-8");
    const withoutRaised = source.replace(
      /^### Raised subagent pins\b[\s\S]*?(?=^#{1,3} |$(?![\s\S]))/m,
      "",
    );
    const header =
      "### Raised subagent pins\n\n| Base agent | Raised agent | Model pins from | Effort from |\n| --- | --- | --- | --- |\n";
    const writeWithRaised = (tag: string, raisedName: string) => {
      const row = `| \`bkit-build-plan-gaps-remediate\` | \`${raisedName}\` | \`bkit-build-plan-verify\` | \`bkit-plan-scope-check\` |\n`;
      const file = path.join(dir, `${tag}.md`);
      fs.writeFileSync(file, `${withoutRaised}\n${header}${row}`, "utf-8");
      return file;
    };

    expect(
      parseRaisedSubagents(writeWithRaised("valid", "bkit-build-plan-gaps-remediate-raised")),
    ).toHaveLength(1);

    const invalidRaisedNames = [
      "../escape",
      "bkit-../escape",
      "bkit-dir/nested",
      "bkit-dir\\nested",
      "gaps-remediate-raised",
      "Bkit-Upper-Raised",
      "bkit-bad_underscore",
      "bkit-has space",
      "bkit-build-plan-verify",
      "bkit-build-plan-gaps-remediate",
    ];
    for (const [index, raisedName] of invalidRaisedNames.entries()) {
      expect(
        () => parseRaisedSubagents(writeWithRaised(`bad-${index}`, raisedName)),
        `expected rejection for raised agent name "${raisedName}"`,
      ).toThrow();
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

it("extendLookupsWithRaised writes no variant for ollama raised twins", () => {
  const prompts = path.join(getBkitDocsRoot(), "prompts.md");
  const models = buildOpencodeModelLookup(prompts, "ollama");
  const resolved = extendLookupsWithRaised(prompts, {
    program: "opencode",
    provider: "ollama",
    modelLookup: new Map(models),
    effortLookup: parseModelLookupForColumn(prompts, "Effort"),
  });
  for (const base of ["bkit-build-plan-gaps-remediate", "bkit-debug-failure-diagnose"]) {
    const raised = `${base}-raised`;
    expect(resolved.modelLookup.get(raised)).toBe(models.get(base));
    expect(resolved.effortLookup.get(raised)).toBeNull();
    const prompt = fs.readFileSync(path.join(getPromptsRoot(), `${base}.md`), "utf-8");
    const content = prompt.replace(`name: ${base}\n`, `name: ${raised}\n`);
    const rendered = applyOpencodeAgent(
      content,
      resolved.modelLookup,
      parseEffortMap(prompts),
      "ollama",
    );
    expect(rendered).toContain(`name: ${raised}\n`);
    expect(rendered).toContain(`model: ollama/${models.get(base)}\n`);
    expect(rendered).not.toMatch(/^variant:/m);
    expect(rendered).not.toMatch(/^effort:/m);
    expect(rendered.split("---\n").slice(2).join("---\n")).toBe(
      prompt.split("---\n").slice(2).join("---\n"),
    );
  }
});

it("extendLookupsWithRaised resolves effort and clamping against direct raised Model Overrides", () => {
  const prompts = path.join(getBkitDocsRoot(), "prompts.md");
  const sourceEfforts = parseModelLookupForColumn(prompts, "Effort");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "raised-overrides-"));
  try {
    const overridesPath = path.join(dir, "prompts.md");
    fs.writeFileSync(
      overridesPath,
      [
        "<!-- bkit:start -->",
        "<!-- bkit:end -->",
        "",
        "## Model Overrides",
        "",
        "| Prompt | Provider | Model |",
        "| --- | --- | --- |",
        "| `bkit-debug-failure-diagnose-raised` | Google | `gemini-4-neon` |",
        "| `bkit-build-plan-gaps-remediate-raised` | OpenRouter | `openai/gpt-6.2-sol` |",
        "| `bkit-debug-failure-diagnose-raised` | OpenRouter | `openai/gpt-6.2-sol` |",
        "| `bkit-debug-failure-diagnose-raised` | anthropic | `claude-sonnet-5-6` |",
        "",
      ].join("\n"),
      "utf-8",
    );

    // 1. Google/Antigravity: normal diagnose overridden to high-cap gemini-4-carbon,
    // raised twin overridden to xhigh-cap gemini-4-neon -> must resolve xhigh, not high.
    const googleModels = parseModelLookupForColumn(prompts, "Google");
    googleModels.set("bkit-debug-failure-diagnose", "gemini-4-carbon");
    const googleResolved = extendLookupsWithRaised(prompts, {
      program: "antigravity",
      provider: "google",
      modelLookup: googleModels,
      effortLookup: new Map(sourceEfforts),
      overridesPath,
    });
    expect(googleResolved.modelLookup.get("bkit-debug-failure-diagnose-raised")).toBe(
      "gemini-4-neon",
    );
    expect(googleResolved.effortLookup.get("bkit-debug-failure-diagnose-raised")).toBe("xhigh");

    // 2. OpenRouter: verify overridden to off-bar deepseek (max ladder) and diagnose to
    // variant-less mimo-v2.6-pro (null), while both raised twins override to at-bar gpt-6.2-sol.
    const openrouterModels = parseModelLookupForColumn(prompts, "OpenRouter");
    openrouterModels.set("bkit-build-plan-gaps-remediate", "deepseek/deepseek-v4.1-flash-1214");
    openrouterModels.set("bkit-build-plan-verify", "deepseek/deepseek-v4.1-flash-1214");
    openrouterModels.set("bkit-debug-failure-diagnose", "xiaomi/mimo-v2.6-pro");
    const openrouterResolved = extendLookupsWithRaised(prompts, {
      program: "opencode",
      provider: "openrouter",
      modelLookup: openrouterModels,
      effortLookup: new Map(sourceEfforts),
      overridesPath,
    });
    expect(openrouterResolved.modelLookup.get("bkit-build-plan-gaps-remediate-raised")).toBe(
      "openai/gpt-6.2-sol",
    );
    expect(openrouterResolved.effortLookup.get("bkit-build-plan-gaps-remediate-raised")).toBe(
      "medium",
    );
    expect(openrouterResolved.modelLookup.get("bkit-debug-failure-diagnose-raised")).toBe(
      "openai/gpt-6.2-sol",
    );
    expect(openrouterResolved.effortLookup.get("bkit-debug-failure-diagnose-raised")).toBe("xhigh");

    // 3. An `anthropic` row reaches OpenCode on the direct provider, and never the Claude host,
    // whose pins are prompt frontmatter.
    const anthropicRaised = (program: string) =>
      extendLookupsWithRaised(prompts, {
        program,
        provider: "anthropic",
        modelLookup: parseModelLookupForColumn(prompts, "Anthropic"),
        effortLookup: new Map(sourceEfforts),
        overridesPath,
      }).modelLookup.get("bkit-debug-failure-diagnose-raised");
    expect(anthropicRaised("opencode")).toBe("claude-sonnet-5-6");
    expect(anthropicRaised("claude")).toBe("claude-opus-5-6");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe("parseModelLookup", () => {
  it("pairs all 28 Opus roles with Astra and all 13 Sonnet roles with Sol", () => {
    const file = path.join(getBkitDocsRoot(), "prompts.md");
    const claude = parseModelLookupForColumn(file, "Anthropic");
    const codex = parseModelLookupForColumn(file, "OpenAI");
    const tiers = new Map([
      ["claude-opus-5-6", "gpt-6.3-astra"],
      ["claude-sonnet-5-6", "gpt-6.2-sol"],
    ]);
    expect(codex.size).toBe(claude.size);
    for (const [name, model] of claude) {
      expect(tiers.has(model), name).toBe(true);
      expect(codex.get(name), name).toBe(tiers.get(model));
    }
    const pins = [...codex.values()];
    expect(pins.filter((pin) => pin === "gpt-6.3-astra")).toHaveLength(28);
    expect(pins.filter((pin) => pin === "gpt-6.2-sol")).toHaveLength(13);
  });

  it("parses one row per agent file in .bkit/prompts/", () => {
    const lookup = parseModelLookup(path.join(getBkitDocsRoot(), "prompts.md"));
    const agentFiles = fs.readdirSync(getPromptsRoot()).filter((f) => f.endsWith(".md"));
    expect(lookup.size).toBe(agentFiles.length);
    for (const [name, model] of lookup) {
      expect(name).toBeTruthy();
      expect(model).toBeTruthy();
    }
  });

  it("all .bkit/prompts/ files have a lookup row", () => {
    const lookup = parseModelLookup(path.join(getBkitDocsRoot(), "prompts.md"));
    const names = promptAgentNames();
    expect(names.length).toBeGreaterThan(0);
    expect(names.filter((name) => !lookup.has(name))).toEqual([]);
  });

  it("parses model lookup from inline table string", () => {
    const tmp = path.join(os.tmpdir(), "test-subagents.md");
    fs.writeFileSync(tmp, makeSubagentsMd([{ name: "test-agent", cursorModel: "composer-2.5" }]));
    const lookup = parseModelLookup(tmp);
    expect(lookup.get("test-agent")).toBe("composer-2.5");
    fs.rmSync(tmp);
  });

  it("strips backticks from model values (table cells use backtick-wrapped values)", () => {
    const content = `# S\n\n## Models\n\n| Prompt | Cursor | Effort | Cursor RO | Role |\n| --- | --- | --- | --- | --- |\n| \`build-plan\` | \`composer-2.5\` | \`medium\` | — | task exec |\n`;
    const tmp = path.join(os.tmpdir(), "test-backtick.md");
    fs.writeFileSync(tmp, content);
    const lookup = parseModelLookup(tmp);
    expect(lookup.get("build-plan")).toBe("composer-2.5");
    expect(lookup.get("build-plan")).not.toContain("`");
    fs.rmSync(tmp);
  });

  it("all parsed model values have no backticks", () => {
    const lookup = parseModelLookup(path.join(getBkitDocsRoot(), "prompts.md"));
    for (const [, model] of lookup) {
      expect(model).not.toMatch(/`/);
    }
  });
});

// ---------------------------------------------------------------------------
// parseEffortMap — prompts.md Effort → provider thinking table
// ---------------------------------------------------------------------------

describe("parseEffortMap", () => {
  const effortMap = parseEffortMap(path.join(getBkitDocsRoot(), "prompts.md"));

  it("parses Default | Claude | Cursor | OpenCode", () => {
    for (const col of ["Default", "Claude", "Cursor", "OpenCode"]) {
      expect(effortMap.has(col)).toBe(true);
    }
    expect(effortMap.get("Default")?.size).toBe(5);
  });

  // The effort table is keyed on PROGRAM: every opencode gateway shares one ladder.
  it("effort columns are keyed on program, not gateway", () => {
    expect(effortColumnForProgram("claude")).toBe("Claude");
    expect(effortColumnForProgram("cursor")).toBe("Cursor");
    expect(effortColumnForProgram("opencode")).toBe("OpenCode");
    expect(lookupEffort(effortMap, "opencode", "xhigh")).toBe("max");
    expect(lookupEffort(effortMap, "opencode", "medium")).toBe("max");
  });

  // A gateway key reaching this function throws; no fallback ladder.
  it("a gateway key is rejected — the axes must not be mixed", () => {
    for (const gateway of OPENCODE_PROVIDERS) {
      expect(() => effortColumnForProgram(gateway)).toThrow(/no prompts.md effort column/);
      expect(() => lookupEffort(effortMap, gateway, "high")).toThrow();
    }
  });

  // Below-target providers ceiling out, never downshift: a provider that scores under the
  // Claude tier target spends MORE thinking, not less.
  it("opencode columns ceiling out above low (never below the Default rung)", () => {
    const RANK: Record<string, number> = { none: 0, low: 1, medium: 2, high: 3, xhigh: 4, max: 5 };
    expect(lookupEffort(effortMap, "opencode", "low")).toBe("none");
    for (const e of ["medium", "high", "xhigh", "max"]) {
      expect(RANK[lookupEffort(effortMap, "opencode", e)]).toBeGreaterThanOrEqual(RANK[e]);
    }
    expect(lookupEffort(effortMap, "opencode", "high")).toBe("max");
  });

  it("Claude / Cursor columns are identity with Default", () => {
    for (const e of ["low", "medium", "high", "xhigh", "max"]) {
      expect(lookupEffort(effortMap, "claude", e)).toBe(e);
      expect(lookupEffort(effortMap, "cursor", e)).toBe(e);
    }
  });
});

// ---------------------------------------------------------------------------
// parseOpencodeModelLookup — header-addressed column reader
// ---------------------------------------------------------------------------

describe("buildOpencodeModelLookup — default column reader", () => {
  it("parses one row per agent file in .bkit/prompts/", () => {
    const lookup = buildOpencodeModelLookup(
      path.join(getBkitDocsRoot(), "prompts.md"),
      "opencode-zen",
    );
    const agentFiles = fs.readdirSync(getPromptsRoot()).filter((f) => f.endsWith(".md"));
    expect(lookup.size).toBe(agentFiles.length);
    for (const [name, model] of lookup) {
      expect(name).toBeTruthy();
      expect(model).toBeTruthy();
    }
  });

  it("all .bkit/prompts/ files have an opencode model entry", () => {
    const lookup = buildOpencodeModelLookup(
      path.join(getBkitDocsRoot(), "prompts.md"),
      "opencode-zen",
    );
    const names = promptAgentNames();
    expect(names.length).toBeGreaterThan(0);
    expect(names.filter((name) => !lookup.has(name))).toEqual([]);
  });

  it("count matches parseModelLookup count (same catalog)", () => {
    const cursorLookup = parseModelLookup(path.join(getBkitDocsRoot(), "prompts.md"));
    const opencodeLookup = buildOpencodeModelLookup(
      path.join(getBkitDocsRoot(), "prompts.md"),
      "opencode-zen",
    );
    expect(opencodeLookup.size).toBe(cursorLookup.size);
  });

  it("parses the provider model column from inline table string", () => {
    const content = `# S\n\n## Models\n\n| Prompt | Cursor | OpenCode Zen | Effort | Role |\n| --- | --- | --- | --- | --- |\n| \`test-agent\` | \`composer-2.5\` | \`opencode/deepseek-v4-pro\` | \`medium\` | task exec |\n`;
    const tmp = path.join(os.tmpdir(), "test-opencode-lookup.md");
    fs.writeFileSync(tmp, content);
    const lookup = buildOpencodeModelLookup(tmp, "opencode-zen");
    expect(lookup.get("test-agent")).toBe("opencode/deepseek-v4-pro");
    fs.rmSync(tmp);
  });

  it("all parsed opencode model values have no backticks", () => {
    const lookup = buildOpencodeModelLookup(
      path.join(getBkitDocsRoot(), "prompts.md"),
      "opencode-zen",
    );
    for (const [, model] of lookup) {
      expect(model).not.toMatch(/`/);
    }
  });
});

// ---------------------------------------------------------------------------
// buildOpencodeModelLookup — per-provider central table resolution
// ---------------------------------------------------------------------------

describe("buildOpencodeModelLookup — per-provider model resolution", () => {
  // The four OpenAI-compatible providers ship curated columns.
  // Tier anchors: ideate-1 = opus, ideate-2 = sonnet, HAIKU_FIXTURE = haiku,
  // build-challenge-2 / debug-failure-diagnose = key gates (the strongest model the cap carries).
  // OpenRouter opus+sonnet collapse onto V4.1 Flash; haiku stays on the cheapest sufficient pin.
  it("openrouter: v4.1-flash-1214 opus+sonnet, glm-5.3-flash haiku, gpt-6.2-sol key gates", () => {
    const lookup = buildOpencodeModelLookup(HAIKU_PROMPTS, "openrouter");
    expect(lookup.get("bkit-design-brainstorm-ideate-1")).toBe("deepseek/deepseek-v4.1-flash-1214");
    expect(lookup.get("bkit-design-brainstorm-ideate-2")).toBe("deepseek/deepseek-v4.1-flash-1214");
    expect(lookup.get(HAIKU_FIXTURE)).toBe("z-ai/glm-5.3-flash");
    expect(lookup.get("bkit-build-challenge-2")).toBe("openai/gpt-6.2-sol");
    expect(lookup.get("bkit-debug-failure-diagnose")).toBe("openai/gpt-6.2-sol");
    // The gateway prefix belongs to the renderer, not the table.
    expect(formatModelPin("opencode", "openrouter", lookup.get(HAIKU_FIXTURE)!)).toBe(
      "openrouter/z-ai/glm-5.3-flash",
    );
  });

  // Key gates run gpt-6.2-sol; kimi-k3 and the frozen slugs stay off the column.
  it("openrouter: key gates are gpt-6.2-sol; kimi-k3 and frozen v4-pro slugs stay off the column", () => {
    const lookup = buildOpencodeModelLookup(HAIKU_PROMPTS, "openrouter");
    const pins = [...lookup.values()];
    expect(pins).not.toContain("deepseek/deepseek-v4-pro");
    expect(pins).not.toContain("deepseek/deepseek-v4-pro-0813");
    expect(pins).not.toContain("moonshotai/kimi-k3");
    expect(pins.filter((m) => m === "openai/gpt-6.2-sol")).toHaveLength(4);
    expect(pins.some((m) => m === "deepseek/deepseek-v4.1-flash-1214")).toBe(true);
    expect(pins.some((m) => m === "z-ai/glm-5.3-flash")).toBe(true);
  });

  // Every Claude model bills past the column's weekly cap (providers.md § Budget band).
  it("openrouter: no Claude model is pinned in the column", () => {
    const lookup = buildOpencodeModelLookup(
      path.join(getBkitDocsRoot(), "prompts.md"),
      "openrouter",
    );
    for (const model of lookup.values()) {
      expect(model).not.toMatch(/anthropic|claude/i);
    }
  });

  it("ollama (cloud): deepseek-v4.1-flash:1214 on every tier and the key gates", () => {
    const lookup = buildOpencodeModelLookup(HAIKU_PROMPTS, "ollama");
    expect(lookup.get("bkit-design-brainstorm-ideate-1")).toBe("deepseek-v4.1-flash:1214");
    expect(lookup.get("bkit-design-brainstorm-ideate-2")).toBe("deepseek-v4.1-flash:1214");
    expect(lookup.get(HAIKU_FIXTURE)).toBe("deepseek-v4.1-flash:1214");
    expect(lookup.get("bkit-build-challenge-2")).toBe("deepseek-v4.1-flash:1214");
    expect(lookup.get("bkit-debug-failure-diagnose")).toBe("deepseek-v4.1-flash:1214");
    expect(formatModelPin("opencode", "ollama", lookup.get(HAIKU_FIXTURE)!)).toBe(
      "ollama/deepseek-v4.1-flash:1214",
    );
  });

  it("every allowlisted provider ships a curated column", () => {
    for (const provider of OPENCODE_PROVIDERS) {
      const lookup = buildOpencodeModelLookup(path.join(getBkitDocsRoot(), "prompts.md"), provider);
      expect(lookup.size).toBeGreaterThan(0);
    }
  });

  it("anthropic, openai and google are allowlisted and pin their own vendor's models", () => {
    for (const [provider, family] of [
      ["anthropic", /^claude-/],
      ["openai", /^gpt-/],
      ["google", /^gemini-/],
    ] as const) {
      expect(OPENCODE_PROVIDERS).toContain(provider);
      const lookup = buildOpencodeModelLookup(path.join(getBkitDocsRoot(), "prompts.md"), provider);
      for (const model of lookup.values()) {
        expect(model).toMatch(family);
        expect(formatModelPin("opencode", provider, model)).toBe(`${provider}/${model}`);
      }
    }
  });

  it("unknown provider throws — no column, no substitute", () => {
    expect(() =>
      buildOpencodeModelLookup(path.join(getBkitDocsRoot(), "prompts.md"), "acme"),
    ).toThrow(/no prompts.md . Models column/);
  });

  it("opencode-zen: curated OpenCode Zen column (opencode/<id> — models.dev built-in id)", () => {
    // CLI key is opencode-zen; agent pins use the OpenCode built-in provider id `opencode`.
    const lookup = buildOpencodeModelLookup(HAIKU_PROMPTS, "opencode-zen");
    expect(lookup.size).toBeGreaterThan(0);
    // Cells are bare; the pin is built by formatModelPin, which maps the bkit gateway key
    // `opencode-zen` onto the OpenCode-side provider id `opencode` — NOT a pass-through.
    for (const [, model] of lookup) {
      expect(model).not.toMatch(/^opencode(-zen)?\//);
      expect(formatModelPin("opencode", "opencode-zen", model)).toMatch(/^opencode\//);
      expect(formatModelPin("opencode", "opencode-zen", model)).not.toMatch(/^opencode-zen\//);
    }
    // opus + sonnet pin deepseek-v4.1-flash — kimi-k2.7-code exposes no model variants, so a
    // `variant:` pin there hard-errors on OpenCode 2.0 (V4.1 Flash exposes them).
    expect(lookup.get("bkit-design-brainstorm-ideate-1")).toBe("deepseek-v4.1-flash"); // opus
    expect(lookup.get("bkit-design-brainstorm-ideate-2")).toBe("deepseek-v4.1-flash"); // sonnet
    expect(lookup.get(HAIKU_FIXTURE)).toBe("glm-5.3-flash"); // haiku
    expect(lookup.get("bkit-build-challenge-2")).toBe("gpt-6.2-sol"); // key gates
  });

  it("opencode-go: curated OpenCode Go column (deepseek-v4.1-flash / gemini-4-argon)", () => {
    // opencode-go = the budget open-weight-only plan (https://opencode.ai/zen/go/v1). Go catalog is
    // invisible to /zen/v1/models — sourced via models.dev.
    const lookup = buildOpencodeModelLookup(HAIKU_PROMPTS, "opencode-go");
    expect(lookup.size).toBeGreaterThan(0);
    for (const [, model] of lookup) {
      expect(model).not.toMatch(/^opencode-go\//);
      expect(formatModelPin("opencode", "opencode-go", model)).toMatch(/^opencode-go\//);
    }
    expect(lookup.get("bkit-design-brainstorm-ideate-1")).toBe("deepseek-v4.1-flash"); // opus
    expect(lookup.get("bkit-design-brainstorm-ideate-2")).toBe("deepseek-v4.1-flash"); // sonnet
    expect(lookup.get(HAIKU_FIXTURE)).toBe("deepseek-v4.1-flash"); // haiku
    expect(lookup.get("bkit-build-challenge-2")).toBe("gemini-4-argon"); // key gates — Go serves no gpt-6.2-sol
  });
});

// ---------------------------------------------------------------------------
// parseModelOverrides / applyModelOverrides — consumer overrides below bkit:end
// ---------------------------------------------------------------------------

describe("model overrides (consumer-owned, below bkit:end)", () => {
  function writeOverrides(rows: string): string {
    const tmp = path.join(os.tmpdir(), `ov-${Math.random().toString(36).slice(2)}.md`);
    fs.writeFileSync(
      tmp,
      `<!-- bkit:start -->\n# managed\n\n## Models\n\n| Prompt | OpenRouter |\n| --- | --- |\n| a | openrouter/managed |\n\n<!-- bkit:end -->\n\n## Model Overrides\n\n| Prompt | Provider | Model |\n| --- | --- | --- |\n${rows}`,
    );
    return tmp;
  }

  it("parses override rows; ignores header + separator", () => {
    const f = writeOverrides(
      "| bkit-design-generate | openrouter | openrouter/x |\n| bkit-build-plan-verify | ollama | ollama/y |\n",
    );
    const rows = parseModelOverrides(f);
    expect(rows).toEqual([
      { prompt: "bkit-design-generate", provider: "openrouter", model: "openrouter/x" },
      { prompt: "bkit-build-plan-verify", provider: "ollama", model: "ollama/y" },
    ]);
    fs.rmSync(f);
  });

  it("ignores override rows inside the managed block (only below bkit:end counts)", () => {
    const tmp = path.join(os.tmpdir(), `ovm-${Math.random().toString(36).slice(2)}.md`);
    // A `## Model Overrides` table ABOVE bkit:end must be ignored.
    fs.writeFileSync(
      tmp,
      `<!-- bkit:start -->\n## Model Overrides\n\n| Prompt | Provider | Model |\n| --- | --- | --- |\n| evil | openrouter | openrouter/inject |\n\n<!-- bkit:end -->\n`,
    );
    expect(parseModelOverrides(tmp)).toEqual([]);
    fs.rmSync(tmp);
  });

  it("a bkit:end quoted in prose inside the managed block does not open the override region", () => {
    const tmp = path.join(os.tmpdir(), `ovq-${Math.random().toString(36).slice(2)}.md`);
    fs.writeFileSync(
      tmp,
      `<!-- bkit:start -->\nAdd overrides below \`<!-- bkit:end -->\`.\n\n## Model Overrides\n\n| Prompt | Provider | Model |\n| --- | --- | --- |\n| evil | openrouter | openrouter/inject |\n\n<!-- bkit:end -->\n`,
    );
    expect(parseModelOverrides(tmp)).toEqual([]);
    fs.rmSync(tmp);
  });

  it("parseModelOverrides rejects control characters in model overrides and stops at the next heading", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ov-sec-"));
    try {
      // 1. Bare CR, whitespace, or control chars in Model cell must be rejected, while valid rows parse.
      const crPath = path.join(dir, "cr.md");
      fs.writeFileSync(
        crPath,
        [
          "<!-- bkit:start -->",
          "<!-- bkit:end -->",
          "",
          "## Model Overrides",
          "",
          "| Prompt | Provider | Model |",
          "| --- | --- | --- |",
          "| `bkit-debug-failure-diagnose-raised` | Google | `gemini-4-neon\reval: evil` |",
          "| `bkit-build-plan-verify` | Google | `gemini-4-neon bad-space` |",
          "| `bkit-build-plan-tasks` | Google | `gemini-4-carbon` |",
          "",
        ].join("\n"),
        "utf-8",
      );
      expect(parseModelOverrides(crPath)).toEqual([
        { prompt: "bkit-build-plan-tasks", provider: "Google", model: "gemini-4-carbon" },
      ]);

      const prompts = path.join(getBkitDocsRoot(), "prompts.md");
      const googleModels = parseModelLookupForColumn(prompts, "Google");
      const sourceEfforts = parseModelLookupForColumn(prompts, "Effort");
      const resolved = extendLookupsWithRaised(prompts, {
        program: "antigravity",
        provider: "google",
        modelLookup: googleModels,
        effortLookup: new Map(sourceEfforts),
        overridesPath: crPath,
      });
      const raisedModel = resolved.modelLookup.get("bkit-debug-failure-diagnose-raised");
      expect(raisedModel).toBeDefined();
      expect(raisedModel).not.toContain("\r");
      expect(raisedModel).not.toContain("eval:");

      // 2. Empty ## Model Overrides section followed by another heading with a table must not bleed.
      const bleedPath = path.join(dir, "bleed.md");
      fs.writeFileSync(
        bleedPath,
        [
          "<!-- bkit:start -->",
          "<!-- bkit:end -->",
          "",
          "## Model Overrides",
          "",
          "No overrides configured yet.",
          "",
          "## Local Notes",
          "",
          "| Prompt | Provider | Model |",
          "| --- | --- | --- |",
          "| `bkit-debug-failure-diagnose-raised` | Google | `gemini-4-carbon` |",
          "",
        ].join("\n"),
        "utf-8",
      );
      expect(parseModelOverrides(bleedPath)).toEqual([]);

      // 3. tomlString escapes bare CR alongside LF in Codex TOML agent output.
      const promptMd = [
        "---",
        "name: bkit-test-cr",
        "description: desc\rwith-cr",
        "effort: medium",
        "---",
        "",
        "Body.",
      ].join("\n");
      const codexOut = applyCodexAgent(promptMd, new Map([["bkit-test-cr", "gpt-6.2-sol"]]));
      const descLine = codexOut.split("\n").find((l) => l.startsWith("description = "));
      expect(descLine).toBeDefined();
      expect(descLine).not.toContain("\r");
      expect(descLine).toContain("\\r");
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it("returns [] when file/section absent", () => {
    expect(parseModelOverrides("/no/such/file.md")).toEqual([]);
  });

  it("applies only matching-provider rows to known agents (in place)", () => {
    const f = writeOverrides(
      "| keep-me | openrouter | openrouter/override |\n| keep-me | ollama | ollama/other |\n| unknown-agent | openrouter | openrouter/z |\n",
    );
    const lookup = new Map([
      ["keep-me", "openrouter/base"],
      ["leave-me", "openrouter/base2"],
    ]);
    applyModelOverrides(lookup, "openrouter", f);
    expect(lookup.get("keep-me")).toBe("openrouter/override"); // provider match → overridden
    expect(lookup.get("leave-me")).toBe("openrouter/base2"); // not in override table → unchanged
    expect(lookup.has("unknown-agent")).toBe(false); // not a known agent → not added
    fs.rmSync(f);
  });

  it("unknown agent override reported", () => {
    const f = writeOverrides(
      "| gone-agent | openrouter | openrouter/z |\n| keep-me | openrouter | openrouter/x |\n| gone-agent | ollama | ollama/y |\n",
    );
    expect(unknownModelOverrides(f, new Set(["keep-me"]))).toEqual(["gone-agent"]);
    expect(unknownModelOverrides(f, new Set(["keep-me", "gone-agent"]))).toEqual([]);
    fs.rmSync(f);
  });

  it("provider key is matched case-insensitively and does not cross providers", () => {
    const f = writeOverrides("| a | ollama | ollama/q |\n");
    const lookup = new Map([["a", "openrouter/managed"]]);
    applyModelOverrides(lookup, "openrouter", f); // ollama row must NOT touch openrouter lookup
    expect(lookup.get("a")).toBe("openrouter/managed");
    fs.rmSync(f);
  });
});

// ---------------------------------------------------------------------------
// parseModelLookupForColumn — header-addressed, not positional
// ---------------------------------------------------------------------------

describe("parseModelLookupForColumn regression — header-addressed", () => {
  it("cursor column resolves to the same values as parseModelLookup (no positional shift)", () => {
    const cursorViaOld = parseModelLookup(path.join(getBkitDocsRoot(), "prompts.md"));
    const cursorViaNew = parseModelLookupForColumn(
      path.join(getBkitDocsRoot(), "prompts.md"),
      "Cursor",
    );
    expect(cursorViaNew.size).toBe(cursorViaOld.size);
    for (const [name, model] of cursorViaOld) {
      expect(cursorViaNew.get(name)).toBe(model);
    }
  });

  it("returns a different set of values for 'opencode model' vs 'Cursor model'", () => {
    // This guards against the column parser accidentally reading the same column for both hosts.
    const cursorLookup = parseModelLookup(path.join(getBkitDocsRoot(), "prompts.md"));
    const opencodeLookup = buildOpencodeModelLookup(
      path.join(getBkitDocsRoot(), "prompts.md"),
      "opencode-zen",
    );
    // At least some values must differ (opencode uses ollama/*, cursor uses various)
    const differing = [...cursorLookup.keys()].filter(
      (name) => cursorLookup.get(name) !== opencodeLookup.get(name),
    );
    expect(differing.length).toBeGreaterThan(0);
  });
});

// ---------------------------------------------------------------------------
// renderOpencodeJson — provider block must match opencode's custom-provider schema
// (a stray `"api": "openai"` field makes opencode reject the whole config; env keys use
// {env:VAR}, never shell ${VAR}.)
// ---------------------------------------------------------------------------
describe("opencodeProviderId — bkit key → opencode-side provider id", () => {
  it("passes through custom providers (key === opencode id)", () => {
    for (const key of [
      "ollama",
      "openrouter",
      "openrouter",
      "openrouter",
      "openrouter",
      "ollama",
      "openrouter",
      "openrouter",
    ]) {
      expect(opencodeProviderId(key)).toBe(key);
    }
  });

  it("opencode-zen CLI key maps to built-in gateway id 'opencode' (models.dev)", () => {
    expect(opencodeProviderId("opencode-zen")).toBe("opencode");
  });

  it("opencode-go CLI key maps to built-in gateway id 'opencode-go'", () => {
    expect(opencodeProviderId("opencode-go")).toBe("opencode-go");
  });

  it("passes through an unknown key unchanged (defensive)", () => {
    expect(opencodeProviderId("acme")).toBe("acme");
  });
});

// ---------------------------------------------------------------------------
// configuredModel — the model and effort in the agent file bkit installed for a host
// ---------------------------------------------------------------------------
describe("configuredModel — the installed agent file's model and effort", () => {
  /** A checkout holding `files` (path relative to the root → content); returns the root. */
  function checkout(files: Record<string, string>): string {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-configured-model-"));
    for (const [rel, body] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
      fs.writeFileSync(path.join(root, rel), body);
    }
    return root;
  }
  const AGENT = "bkit-build-plan-tests";
  const md = (fields: string) =>
    `---\nname: ${AGENT}\ndescription: Writes planned tests.\n${fields}tools:\n  - Read\n---\n\nBody.\n`;
  /** Fails the test instead of ending the worker when the code under test calls process.exit. */
  function noExit<T>(fn: () => T): T {
    const exit = vi.spyOn(process, "exit").mockImplementation((code) => {
      throw new Error(`process.exit(${String(code)}) called`);
    });
    try {
      return fn();
    } finally {
      expect(exit).not.toHaveBeenCalled();
      exit.mockRestore();
    }
  }

  it("configuredModel reads each host's installed agent model and effort, and returns null for a missing or unreadable file without exiting, logging only the unreadable one", () => {
    const root = checkout({
      [`.claude/agents/${AGENT}.md`]: md("effort: medium\nmodel: claude-sonnet-5-5\n"),
      [`.cursor/agents/${AGENT}.md`]: md("model: composer-2.5\neffort: high\n"),
      [`${ANTIGRAVITY_AGENTS_DIR}/${AGENT}.md`]: md("model: gemini-4-carbon\neffort: low\n"),
      // No effort line: the model is read and the effort stays empty.
      [".claude/agents/bkit-build-plan-verify.md"]: md("model: claude-opus-5-5\n"),
    });
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      noExit(() => {
        expect(configuredModel(root, "claude-code", AGENT)).toEqual({
          model: "claude-sonnet-5-5",
          effort: "medium",
        });
        expect(configuredModel(root, "cursor", AGENT)).toEqual({
          model: "composer-2.5",
          effort: "high",
        });
        expect(configuredModel(root, "antigravity", AGENT)).toEqual({
          model: "gemini-4-carbon",
          effort: "low",
        });
        expect(configuredModel(root, "claude-code", "bkit-build-plan-verify")).toEqual({
          model: "claude-opus-5-5",
          effort: null,
        });
        // A host with no file for the agent, an agent with no file, and an unknown host.
        expect(configuredModel(root, "codex", AGENT)).toBeNull();
        expect(configuredModel(root, "opencode", AGENT)).toBeNull();
        expect(configuredModel(root, "claude-code", "bkit-not-installed")).toBeNull();
        expect(configuredModel(root, "unknown", AGENT)).toBeNull();
        // A checkout that does not exist at all.
        expect(configuredModel(path.join(root, "missing"), "claude-code", AGENT)).toBeNull();
      });
      // A missing file is no agent file: nothing is logged.
      expect(warn).not.toHaveBeenCalled();
      // Unreadable: the agent path is a folder, not a file.
      fs.rmSync(path.join(root, ".cursor", "agents", `${AGENT}.md`));
      fs.mkdirSync(path.join(root, ".cursor", "agents", `${AGENT}.md`));
      noExit(() => expect(configuredModel(root, "cursor", AGENT)).toBeNull());
      expect(warn.mock.calls.map((c) => String(c[0]))).toEqual([
        expect.stringMatching(
          /^\[bkit-telemetry\] agent file \.cursor\/agents\/bkit-build-plan-tests\.md not read: .*EISDIR/,
        ),
      ]);
    } finally {
      warn.mockRestore();
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it("configuredModel reads OpenCode variant and Codex model_reasoning_effort as the effort", () => {
    const root = checkout({
      [`.opencode/agents/${AGENT}.md`]: `---\nmode: subagent\nname: ${AGENT}\ndescription: Writes planned tests.\nmodel: openrouter/deepseek/deepseek-v4.1-flash-1214\nvariant: max\ntools:\n  read: true\n---\n\nBody.\n`,
      [`.codex/agents/${AGENT}.toml`]: [
        "# <!-- bkit:managed v6.3.0 — do not edit; run `bkit upgrade` to refresh -->",
        `name = "${AGENT}"`,
        'description = "Writes planned tests."',
        'model = "gpt-6.2-sol"',
        'model_reasoning_effort = "medium"',
        'developer_instructions = """',
        'model = "not-this-one"',
        "effort: not-this-either",
        '"""',
        "",
      ].join("\n"),
      // An `effort` key is not OpenCode's effort field, and `effort` is not Codex's.
      [".opencode/agents/bkit-build-plan-verify.md"]: `---\nmode: subagent\nname: bkit-build-plan-verify\nmodel: opencode/kimi-k3\neffort: high\n---\n`,
      [".codex/agents/bkit-build-plan-verify.toml"]:
        'name = "bkit-build-plan-verify"\nmodel = "gpt-6.2-sol"\neffort = "high"\n',
    });
    try {
      noExit(() => {
        expect(configuredModel(root, "opencode", AGENT)).toEqual({
          model: "openrouter/deepseek/deepseek-v4.1-flash-1214",
          effort: "max",
        });
        expect(configuredModel(root, "codex", AGENT)).toEqual({
          model: "gpt-6.2-sol",
          effort: "medium",
        });
        expect(configuredModel(root, "opencode", "bkit-build-plan-verify")).toEqual({
          model: "opencode/kimi-k3",
          effort: null,
        });
        expect(configuredModel(root, "codex", "bkit-build-plan-verify")).toEqual({
          model: "gpt-6.2-sol",
          effort: null,
        });
      });
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });
});

function unwrapRaisedError(result: ReturnType<typeof readRaisedSubagents>): string {
  if (result.ok) {
    throw new Error(`Expected readRaisedSubagents error, got ${result.specs.length} specs`);
  }
  return result.error;
}

describe("readRaisedSubagents", () => {
  it("returns ok with specs on valid prompts.md and ok: false with matching error on missing, unreadable, or invalid files", () => {
    const prompts = path.join(getBkitDocsRoot(), "prompts.md");
    expect(readRaisedSubagents(prompts)).toEqual({
      ok: true,
      specs: parseRaisedSubagents(prompts),
    });

    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "read-raised-pins-"));
    try {
      const missingPath = path.join(dir, "missing.md");
      const missingError = unwrapRaisedError(readRaisedSubagents(missingPath));
      expect(missingError).toContain(`file not found: ${missingPath}`);
      expect(() => parseRaisedSubagents(missingPath)).toThrow(missingError);

      const dirError = unwrapRaisedError(readRaisedSubagents(dir));
      expect(dirError).toContain(`could not read ${dir}`);
      expect(() => parseRaisedSubagents(dir)).toThrow(dirError);

      const source = fs.readFileSync(prompts, "utf-8");
      const withoutRaised = source.replace(
        /^### Raised subagent pins\b[\s\S]*?(?=^#{1,3} |$(?![\s\S]))/m,
        "",
      );
      const header =
        "### Raised subagent pins\n\n| Base agent | Raised agent | Model pins from | Effort from |\n| --- | --- | --- | --- |\n";
      const write = (name: string, content: string) => {
        const file = path.join(dir, `${name}.md`);
        fs.writeFileSync(file, content, "utf-8");
        return file;
      };

      const invalidFiles = [
        write("no-section", withoutRaised),
        write(
          "bad-header",
          `${withoutRaised}\n### Raised subagent pins\n\n| Wrong | Columns |\n| --- | --- |\n`,
        ),
        write("malformed-row", `${withoutRaised}\n${header}| only-one-cell |\n`),
        write(
          "unknown-ref",
          `${withoutRaised}\n${header}| \`bkit-build-plan-gaps-remediate\` | \`bkit-build-plan-gaps-remediate-raised\` | \`bkit-unknown-agent\` | \`bkit-plan-scope-check\` |\n`,
        ),
      ];
      for (const file of invalidFiles) {
        const err = unwrapRaisedError(readRaisedSubagents(file));
        expect(() => parseRaisedSubagents(file)).toThrow(err);
      }
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});
