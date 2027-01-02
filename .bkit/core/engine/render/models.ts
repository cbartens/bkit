// render/models.ts — the `.bkit/prompts.md` § Models lookup: per-host model pins, consumer
// overrides, and the effort map.

import * as fs from "node:fs";
import * as path from "node:path";
import { findLineAnchoredMarkers, selectMarkers } from "../install/managed-block.js";
import { readTextFile } from "../shared/json.js";
import { LOG_PREFIX } from "../shared/log-prefix.js";
import {
  OPENCODE_PROVIDERS,
  OPENCODE_PROVIDER_DEFAULTS,
  type OpencodeProvider,
} from "../shared/egress.js";
import {
  ANTIGRAVITY_AGENTS_DIR,
  clampAntigravityEffort,
  clampOpencodeVariant,
  opencodeEffortProgram,
  parseFrontmatter,
} from "./hosts.js";

/**
 * Parse .bkit/prompts.md § Models table → Map<name, columnValue>.
 * columnHeader is the column header label to extract (e.g. "Cursor model", "opencode model").
 * The function is header-addressed: it finds the column by name, never by position.
 * Hard-fails (process.exit(1)) if the section or column header is not found.
 */
export function parseModelLookupForColumn(
  subagentsMdPath: string,
  columnHeader: string,
): Map<string, string> {
  const content = fs.readFileSync(subagentsMdPath, "utf-8");
  const map = new Map<string, string>();

  const modelsIdx = content.indexOf("## Models");
  if (modelsIdx === -1) {
    console.error(`${LOG_PREFIX} Could not find ## Models section in ${subagentsMdPath}`);
    process.exit(1);
  }

  const lines = content.slice(modelsIdx).split("\n");
  let inTable = false;
  let columnIndex = -1;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("|")) {
      if (inTable) break;
      continue;
    }
    inTable = true;

    const cols = trimmed
      .split("|")
      .map((c) => c.trim())
      .filter(Boolean);

    // Header row: find the column index for our target header
    if (columnIndex === -1) {
      // Check if this is the header row by looking for the target column
      const lowerCols = cols.map((c) => c.toLowerCase().replace(/`/g, ""));
      const targetLower = columnHeader.toLowerCase().replace(/`/g, "");
      const idx = lowerCols.findIndex((c) => c === targetLower);
      if (idx !== -1) {
        columnIndex = idx;
      }
      // Also skip separator rows (all --- cells)
      if (trimmed.includes("---")) continue;
      continue;
    }

    // Separator row
    if (trimmed.includes("---")) continue;

    if (cols.length <= columnIndex) continue;

    const nameMatch = cols[0].match(/^`([^`]+)`$/);
    if (!nameMatch) continue;
    // Strip optional backtick wrapping from model value (table cells may use `model-name`)
    const modelRaw = cols[columnIndex];
    const modelClean = modelRaw.replace(/^`|`$/g, "");
    map.set(nameMatch[1], modelClean);
  }

  if (columnIndex === -1) {
    console.error(
      `${LOG_PREFIX} Could not find column "${columnHeader}" in ## Models table in ${subagentsMdPath}`,
    );
    process.exit(1);
  }

  return map;
}

/**
 * Parse .bkit/prompts.md § Models table → Map<name, cursorModel>.
 * Header-addressed: finds the "Cursor model" column by header name. Delegates to
 * parseModelLookupForColumn.
 */
export function parseModelLookup(subagentsMdPath: string): Map<string, string> {
  return parseModelLookupForColumn(subagentsMdPath, GATEWAY_COLUMN.cursor);
}

/**
 * Gateway key → its prompts.md § Models column header.
 *
 * § Models is keyed on GATEWAY, never on program — a gateway shared by two programs is one
 * column, not two. `anthropic`, `openai`, `google` and `cursor` are the pinned gateways of the
 * claude, codex, antigravity and cursor programs; opencode can also run on the first three.
 *
 * Cells hold the BARE, gateway-scoped model id. Any prefix a program's config format needs
 * is added at render time by formatModelPin — never stored in the table.
 *
 * Every allowlisted opencode provider MUST have an entry; the `satisfies Record<OpencodeProvider | …>`
 * check fails tsc when one is missing.
 */
const GATEWAY_COLUMN = {
  anthropic: "Anthropic",
  cursor: "Cursor",
  openrouter: "OpenRouter",
  ollama: "Ollama",
  "opencode-zen": "OpenCode Zen",
  "opencode-go": "OpenCode Go",
  openai: "OpenAI",
  google: "Google",
} satisfies Record<OpencodeProvider | "cursor", string>;

type GatewayKey = keyof typeof GATEWAY_COLUMN;

function isGatewayKey(value: string): value is GatewayKey {
  return Object.hasOwn(GATEWAY_COLUMN, value);
}

/**
 * Spell a model pin the way a program's config file expects it.
 *
 * The § Models cell is the bare, gateway-scoped model id (`kimi-k2.7-code`). Claude and
 * Cursor write it unchanged; opencode requires `<providerId>/<model>`, where providerId is
 * the opencode-side id and is NOT always the bkit gateway key — the `opencode-zen` gateway
 * is `opencode` on the opencode side. Route through opencodeProviderId, never the raw key.
 */
export function formatModelPin(program: string, gateway: string, bareModel: string): string {
  if (program === "opencode") return `${opencodeProviderId(gateway)}/${bareModel}`;
  // claude / cursor / codex all take the bare id: Claude's and Cursor's gateway is implicit,
  // Codex names its gateway in `[model_providers.<id>]`.
  return bareModel;
}

/**
 * Build the per-agent model lookup for one gateway: an opencode provider, or the Codex
 * "openai" column. Source of truth = prompts.md § Models, which carries one curated column per
 * gateway ("OpenRouter", "Ollama", "OpenAI"). Header-addressed. Every key of GATEWAY_COLUMN
 * ships a column; any other key throws.
 */
export function buildOpencodeModelLookup(
  subagentsMdPath: string,
  provider: string,
): Map<string, string> {
  if (!isGatewayKey(provider)) {
    throw new Error(
      `buildOpencodeModelLookup: no prompts.md § Models column for provider ${JSON.stringify(provider)}`,
    );
  }
  return parseModelLookupForColumn(subagentsMdPath, GATEWAY_COLUMN[provider]);
}

/**
 * Build the per-agent Antigravity model lookup for Google models.
 * Source of truth = prompts.md § Models, "Google" column.
 */
export function buildAntigravityModelLookup(subagentsMdPath: string): Map<string, string> {
  return parseModelLookupForColumn(subagentsMdPath, GATEWAY_COLUMN.google);
}

/**
 * Parse .bkit/prompts.md § Models "Anthropic" column → Map<name, claudeModel>.
 */
export function parseAnthropicModelLookup(subagentsMdPath: string): Map<string, string> {
  return parseModelLookupForColumn(subagentsMdPath, GATEWAY_COLUMN.anthropic);
}

/**
 * Parse .bkit/prompts.md § Models "Effort" column → Map<name, effort>.
 */
export function parseAgentEffortLookup(subagentsMdPath: string): Map<string, string> {
  return parseModelLookupForColumn(subagentsMdPath, "Effort");
}

export type RaisedSubagentSpec = {
  base: string;
  raised: string;
  modelFrom: string;
  effortFrom: string;
};

const EFFORT_LADDER = ["low", "medium", "high", "xhigh"] as const;
const RAISED_AGENT_NAME_RE = /^bkit-[a-z0-9-]+$/;

export type RaisedSubagentsRead =
  { ok: true; specs: RaisedSubagentSpec[] } | { ok: false; error: string };

/**
 * Read and validate `### Raised subagent pins` in `prompts.md` without throwing.
 * Returns `{ ok: false, error }` when the file, section, table, required columns,
 * or referenced `§ Models` / `Effort` rows are missing, or when rows are malformed or duplicate.
 */
export function readRaisedSubagents(promptsMdPath: string): RaisedSubagentsRead {
  if (!fs.existsSync(promptsMdPath)) {
    return {
      ok: false,
      error: `${LOG_PREFIX} Raised subagent pins: file not found: ${promptsMdPath}`,
    };
  }
  const read = readTextFile(promptsMdPath);
  if (!read.ok) {
    return {
      ok: false,
      error: `${LOG_PREFIX} Raised subagent pins: could not read ${promptsMdPath}`,
    };
  }
  const content = read.text;
  const sectionMatch = /^### Raised subagent pins\b/m.exec(content);
  if (!sectionMatch) {
    return {
      ok: false,
      error: `${LOG_PREFIX} Could not find ### Raised subagent pins section in ${promptsMdPath}`,
    };
  }
  const rest = content.slice(sectionMatch.index + sectionMatch[0].length);
  const nextHeading = rest.search(/^#{1,3} /m);
  const sectionBody = nextHeading === -1 ? rest : rest.slice(0, nextHeading);

  const lines = sectionBody.split("\n");
  let inTable = false;
  let colBase = -1;
  let colRaised = -1;
  let colModelFrom = -1;
  let colEffortFrom = -1;
  const specs: RaisedSubagentSpec[] = [];
  const seenBase = new Set<string>();
  const seenRaised = new Set<string>();

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("|")) {
      if (inTable) break;
      continue;
    }
    inTable = true;
    const cells = trimmed
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((c) => c.trim().replace(/^`|`$/g, ""));

    if (colBase === -1) {
      if (/^[|\s:-]+$/.test(trimmed)) continue;
      const lower = cells.map((c) => c.toLowerCase());
      colBase = lower.indexOf("base agent");
      colRaised = lower.indexOf("raised agent");
      colModelFrom = lower.indexOf("model pins from");
      colEffortFrom = lower.indexOf("effort from");
      if (colBase === -1 || colRaised === -1 || colModelFrom === -1 || colEffortFrom === -1) {
        return {
          ok: false,
          error: `${LOG_PREFIX} Malformed ### Raised subagent pins header in ${promptsMdPath}`,
        };
      }
      continue;
    }
    if (/^[|\s:-]+$/.test(trimmed)) continue;
    if (cells.length < 4) {
      return {
        ok: false,
        error: `${LOG_PREFIX} Malformed row in ### Raised subagent pins in ${promptsMdPath}: ${trimmed}`,
      };
    }
    const base = cells[colBase] ?? "";
    const raised = cells[colRaised] ?? "";
    const modelFrom = cells[colModelFrom] ?? "";
    const effortFrom = cells[colEffortFrom] ?? "";
    if (!base || !raised || !modelFrom || !effortFrom) {
      return {
        ok: false,
        error: `${LOG_PREFIX} Empty cell in ### Raised subagent pins in ${promptsMdPath}: ${trimmed}`,
      };
    }
    if (!RAISED_AGENT_NAME_RE.test(raised)) {
      return {
        ok: false,
        error: `${LOG_PREFIX} Invalid raised agent name "${raised}" in ### Raised subagent pins in ${promptsMdPath}`,
      };
    }
    if (seenBase.has(base) || seenRaised.has(raised)) {
      return {
        ok: false,
        error: `${LOG_PREFIX} Duplicate raised subagent entry "${base}" / "${raised}" in ${promptsMdPath}`,
      };
    }
    seenBase.add(base);
    seenRaised.add(raised);
    specs.push({ base, raised, modelFrom, effortFrom });
  }

  if (specs.length === 0) {
    return {
      ok: false,
      error: `${LOG_PREFIX} ### Raised subagent pins table is empty in ${promptsMdPath}`,
    };
  }

  const models = parseAnthropicModelLookup(promptsMdPath);
  const efforts = parseAgentEffortLookup(promptsMdPath);
  for (const spec of specs) {
    if (models.has(spec.raised) || efforts.has(spec.raised)) {
      return {
        ok: false,
        error: `${LOG_PREFIX} ### Raised subagent pins raised agent "${spec.raised}" collides with existing § Models entry in ${promptsMdPath}`,
      };
    }
    for (const ref of [spec.base, spec.modelFrom, spec.effortFrom]) {
      if (!models.has(ref) || !efforts.has(ref)) {
        return {
          ok: false,
          error: `${LOG_PREFIX} ### Raised subagent pins references unknown agent "${ref}" in ${promptsMdPath}`,
        };
      }
    }
  }

  return { ok: true, specs };
}

/**
 * Parse `### Raised subagent pins` in `prompts.md` strictly.
 * Throws when the section, table, required columns, or referenced `§ Models` / `Effort` rows are missing,
 * or when rows are malformed or duplicate.
 */
export function parseRaisedSubagents(promptsMdPath: string): RaisedSubagentSpec[] {
  const result = readRaisedSubagents(promptsMdPath);
  if (!result.ok) throw new Error(result.error);
  return result.specs;
}

function resolveHostEffort(
  program: string,
  provider: string,
  model: string,
  sourceEffort: string,
  effortMap: EffortMap,
): string | null {
  if (program === "opencode") {
    if (provider === "ollama") return null;
    return clampOpencodeVariant(
      provider,
      model,
      lookupEffort(effortMap, opencodeEffortProgram(model), sourceEffort),
    );
  }
  const mapped = lookupEffort(effortMap, program, sourceEffort);
  if (program === "antigravity") return clampAntigravityEffort(model, mapped);
  return mapped;
}

function clampSteppedEffort(
  program: string,
  provider: string,
  model: string,
  effort: string,
): string | null {
  if (program === "opencode") {
    if (provider === "ollama") return null;
    return clampOpencodeVariant(provider, model, effort);
  }
  if (program === "antigravity") return clampAntigravityEffort(model, effort);
  return effort;
}

/**
 * Extend base model and effort lookups with synthesized raised subagent twin entries from
 * `### Raised subagent pins` in `prompts.md`.
 *
 * When a provider's resolved raised `(model, effort)` equals its normal `(model, effort)`,
 * effort steps up one rung (`low` → `medium` → `high` → `xhigh`, clamped to the model's cap).
 * Providers that write no effort setting (`ollama`) skip the step-up and record `null`.
 * § Model Overrides rows for a raised twin apply to every program but `claude`, whose pins are
 * prompt frontmatter.
 */
export function extendLookupsWithRaised(
  promptsMdPath: string,
  options: {
    program: string;
    provider: string;
    modelLookup: Map<string, string>;
    effortLookup: Map<string, string>;
    overridesPath?: string;
  },
): {
  specs: RaisedSubagentSpec[];
  modelLookup: Map<string, string>;
  effortLookup: Map<string, string | null>;
} {
  const specs = parseRaisedSubagents(promptsMdPath);
  const effortMap = parseEffortMap(promptsMdPath);
  const modelLookup = new Map(options.modelLookup);
  const effortLookup = new Map<string, string | null>(options.effortLookup);

  const directRaisedOverrides = new Map<string, string>();
  if (options.overridesPath && options.program !== "claude") {
    const raisedSet = new Set(specs.map((s) => s.raised));
    for (const o of parseModelOverrides(options.overridesPath)) {
      if (o.provider.toLowerCase() === options.provider.toLowerCase() && raisedSet.has(o.prompt)) {
        directRaisedOverrides.set(o.prompt, o.model);
      }
    }
  }

  for (const spec of specs) {
    const baseModel = modelLookup.get(spec.base);
    const baseSourceEffort = options.effortLookup.get(spec.base);
    const directOverride = directRaisedOverrides.get(spec.raised);
    const raisedModelRaw = directOverride ?? modelLookup.get(spec.modelFrom);
    const raisedSourceEffort = options.effortLookup.get(spec.effortFrom);
    if (!baseModel || !baseSourceEffort || !raisedModelRaw || !raisedSourceEffort) {
      throw new Error(
        `${LOG_PREFIX} Missing base/source pin for raised subagent "${spec.raised}" (${spec.base})`,
      );
    }

    if (options.program === "opencode" && options.provider === "ollama") {
      modelLookup.set(spec.raised, raisedModelRaw);
      effortLookup.set(spec.raised, null);
      continue;
    }

    const normalEffort = resolveHostEffort(
      options.program,
      options.provider,
      baseModel,
      baseSourceEffort,
      effortMap,
    );
    let raisedEffort = resolveHostEffort(
      options.program,
      options.provider,
      raisedModelRaw,
      raisedSourceEffort,
      effortMap,
    );
    let raisedModel =
      options.program === "cursor" && directOverride === undefined && raisedEffort
        ? raisedModelRaw.replace(/-(low|medium|high|xhigh)$/, `-${raisedEffort}`)
        : raisedModelRaw;

    if (raisedModel === baseModel && raisedEffort !== null && raisedEffort === normalEffort) {
      const idx = EFFORT_LADDER.indexOf(raisedEffort as (typeof EFFORT_LADDER)[number]);
      if (idx !== -1 && idx < EFFORT_LADDER.length - 1) {
        raisedEffort = clampSteppedEffort(
          options.program,
          options.provider,
          raisedModel,
          EFFORT_LADDER[idx + 1]!,
        );
        if (options.program === "cursor" && directOverride === undefined && raisedEffort) {
          raisedModel = raisedModel.replace(/-(low|medium|high|xhigh)$/, `-${raisedEffort}`);
        }
      }
    }

    modelLookup.set(spec.raised, raisedModel);
    effortLookup.set(spec.raised, raisedEffort);
  }

  return { specs, modelLookup, effortLookup };
}

/** Strict single-line model-identifier charset for consumer `## Model Overrides` cells. */
const MODEL_OVERRIDE_ID_RE = /^[A-Za-z0-9][A-Za-z0-9._:/@-]*$/;

/**
 * Every filled row of the consumer-owned `## Model Overrides` table (below the `bkit:end`
 * marker) in an installed prompts.md. Rows are `| Prompt | Provider | Model |`. Best-effort:
 * returns [] when the file, the marker, the section, or the rows are absent.
 * Only the region after the line-anchored `bkit:end` is read — the bkit-managed block is
 * never an override, even when its prose quotes the marker.
 */
function modelOverrideRows(
  promptsMdPath: string,
): Array<{ prompt: string; provider: string; model: string }> {
  if (!fs.existsSync(promptsMdPath)) return [];
  const content = fs.readFileSync(promptsMdPath, "utf-8");
  const endIdx = findLineAnchoredMarkers(content, selectMarkers("html-comment")[1])[0];
  const region = endIdx === undefined ? "" : content.slice(endIdx);
  const out: Array<{ prompt: string; provider: string; model: string }> = [];
  const headingRe = /^## Model Overrides\b/gm;
  let match: RegExpExecArray | null;
  while ((match = headingRe.exec(region)) !== null) {
    let inTable = false;
    const lines = region.slice(match.index).split(/\r?\n/);
    for (let i = 1; i < lines.length; i++) {
      const t = lines[i]!.trim();
      if (!t.startsWith("|")) {
        if (inTable) break;
        if (/^#{1,6}(?:\s|$)/.test(t)) break;
        continue;
      }
      inTable = true;
      const cells = t
        .replace(/^\||\|$/g, "")
        .split("|")
        .map((s) => s.trim().replace(/^`|`$/g, ""));
      if (cells.length < 3) continue;
      const [prompt, provider, model] = cells;
      if (!prompt || !provider || !model) continue;
      if (prompt.toLowerCase() === "prompt") continue; // header row
      if (/^-+$/.test(prompt)) continue; // separator row
      out.push({ prompt, provider, model });
    }
  }
  return out;
}

/** The `## Model Overrides` rows whose model ID is a single-line model identifier. */
export function parseModelOverrides(
  promptsMdPath: string,
): Array<{ prompt: string; provider: string; model: string }> {
  return modelOverrideRows(promptsMdPath).filter((o) => MODEL_OVERRIDE_ID_RE.test(o.model));
}

/**
 * Override rows whose model ID is not accepted, as `prompt (provider)` in file order.
 * `parseModelOverrides` drops such rows, so they are reported, not applied.
 */
export function rejectedModelOverrides(overridesPath: string): string[] {
  return modelOverrideRows(overridesPath)
    .filter((o) => !MODEL_OVERRIDE_ID_RE.test(o.model))
    .map((o) => `${o.prompt} (${o.provider})`);
}

/**
 * Merge consumer overrides (from `overridesPath`, an installed prompts.md) into a
 * per-agent model `lookup` for one host/provider key. Mutates `lookup` in place;
 * only rows whose Provider matches `providerKey` and whose Prompt is a known agent win.
 */
export function applyModelOverrides(
  lookup: Map<string, string>,
  providerKey: string,
  overridesPath: string,
): void {
  for (const o of parseModelOverrides(overridesPath)) {
    if (o.provider.toLowerCase() === providerKey.toLowerCase() && lookup.has(o.prompt)) {
      lookup.set(o.prompt, o.model);
    }
  }
}

/**
 * Override rows (from `overridesPath`) naming no agent in `known`, deduplicated in file
 * order. `applyModelOverrides` skips such rows, so they are reported, not applied.
 */
export function unknownModelOverrides(overridesPath: string, known: ReadonlySet<string>): string[] {
  const out: string[] = [];
  for (const o of parseModelOverrides(overridesPath)) {
    if (!known.has(o.prompt) && !out.includes(o.prompt)) out.push(o.prompt);
  }
  return out;
}

/**
 * Effort → provider thinking map from prompts.md.
 * Row key = Default column (canonical prompt `effort:`).
 * Other columns = value emitted per host/provider at install.
 */
export type EffortMap = Map<string, Map<string, string>>;

// column → (sourceEffort → target)

/**
 * Program → prompts.md effort-table column header.
 *
 * The effort table is keyed on PROGRAM, never on gateway — how hard to think is a property
 * of the program's config format (`effort:` on Claude and Cursor, `reasoningEffort:` on
 * opencode, on a different ladder), not of the model. Every opencode gateway therefore
 * shares one column. That is the opposite axis to GATEWAY_COLUMN, and keeping the two apart
 * is what stops either table growing as programs x gateways.
 */
const EFFORT_COLUMN_FOR_PROGRAM: Record<string, string> = {
  claude: "Claude",
  cursor: "Cursor",
  opencode: "OpenCode",
  codex: "Codex",
  antigravity: "Antigravity",
};

/**
 * Parse prompts.md effort→provider table (header starts with Default | Claude | …).
 * Returns column → (sourceEffort → target). Hard-fails if the table is absent/malformed.
 */
export function parseEffortMap(promptsMdPath: string): EffortMap {
  if (!fs.existsSync(promptsMdPath)) {
    throw new Error(`${LOG_PREFIX} Effort map: file not found: ${promptsMdPath}`);
  }
  const content = fs.readFileSync(promptsMdPath, "utf-8");
  const lines = content.split("\n");
  let headerIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t.startsWith("|")) continue;
    const headers = t
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((c) => c.trim().replace(/`/g, ""));
    if (
      headers[0]?.toLowerCase() === "default" &&
      headers.some((h) => h.toLowerCase() === "claude") &&
      headers.some((h) => /opencode/i.test(h))
    ) {
      headerIdx = i;
      break;
    }
  }
  if (headerIdx === -1) {
    throw new Error(
      `${LOG_PREFIX} Could not find Effort → provider thinking table (Default | Claude | …) in ${promptsMdPath}`,
    );
  }
  const headerCells = lines[headerIdx]
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim().replace(/`/g, ""));
  // Skip separator row
  let rowStart = headerIdx + 1;
  if (rowStart < lines.length && /^[|\s:-]+$/.test(lines[rowStart].trim())) rowStart++;

  const out: EffortMap = new Map();
  for (const h of headerCells) out.set(h, new Map());

  for (let i = rowStart; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t.startsWith("|")) break;
    const cells = t
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((c) => c.trim().replace(/`/g, ""));
    if (cells.length < headerCells.length) continue;
    const sourceEffort = cells[0];
    if (!sourceEffort || /^-+$/.test(sourceEffort)) continue;
    for (let c = 0; c < headerCells.length; c++) {
      const target = cells[c];
      if (!target) continue;
      out.get(headerCells[c])!.set(sourceEffort, target);
    }
  }
  const defaultCol = out.get("Default");
  if (!defaultCol || defaultCol.size === 0) {
    throw new Error(`${LOG_PREFIX} Effort map Default column empty in ${promptsMdPath}`);
  }
  return out;
}

/**
 * Resolve the prompts.md effort-table column for a program.
 * Throws on an unknown program; never falls back. Callers pass a program ("claude" /
 * "cursor" / "opencode"), not a gateway.
 */
export function effortColumnForProgram(program: string): string {
  const col = EFFORT_COLUMN_FOR_PROGRAM[program];
  if (!col) {
    throw new Error(
      `effortColumnForProgram: no prompts.md effort column for program ${JSON.stringify(program)}`,
    );
  }
  return col;
}

/**
 * Look up the emitted thinking value for a program + source prompt effort.
 * Column resolution: program → named column → identity when the row is absent.
 */
export function lookupEffort(effortMap: EffortMap, program: string, sourceEffort: string): string {
  return effortMap.get(effortColumnForProgram(program))?.get(sourceEffort) ?? sourceEffort;
}

/**
 * The opencode-side provider id for a bkit provider key. Equal to the key for all providers
 * (opencode → opencode, openrouter → openrouter, etc.). Model ids are `<providerId>/<model>`. Unknown
 * keys pass through unchanged.
 */
export function opencodeProviderId(providerKey: string): string {
  if (!isOpencodeProvider(providerKey)) return providerKey;
  return OPENCODE_PROVIDER_DEFAULTS[providerKey].providerId ?? providerKey;
}

/** Narrow a raw string to the opencode provider allowlist. */
export function isOpencodeProvider(value: string): value is OpencodeProvider {
  return OPENCODE_PROVIDERS.some((provider) => provider === value);
}

/**
 * Per host: the agent file install renders from the § Models pins and the effort map, relative
 * to the checkout, and the keys holding the model and the effort.
 */
const CONFIGURED_AGENT_FILES: Record<
  string,
  { file: (agent: string) => string; model: string; effort: string; toml?: true }
> = {
  "claude-code": { file: (a) => `.claude/agents/${a}.md`, model: "model", effort: "effort" },
  cursor: { file: (a) => `.cursor/agents/${a}.md`, model: "model", effort: "effort" },
  opencode: { file: (a) => `.opencode/agents/${a}.md`, model: "model", effort: "variant" },
  codex: {
    file: (a) => `.codex/agents/${a}.toml`,
    model: "model",
    effort: "model_reasoning_effort",
    toml: true,
  },
  antigravity: {
    file: (a) => `${ANTIGRAVITY_AGENTS_DIR}/${a}.md`,
    model: "model",
    effort: "effort",
  },
};

/** The top-level `key = "value"` strings of a TOML file, skipping `"""` multi-line strings. */
function tomlTopStrings(text: string): Map<string, string> {
  const out = new Map<string, string>();
  let inBlock = false;
  for (const line of text.split("\n")) {
    if (inBlock) {
      if (line.includes('"""')) inBlock = false;
      continue;
    }
    if (/=\s*"""/.test(line)) {
      inBlock = !/=\s*""".*"""/.test(line);
      continue;
    }
    const m = /^([A-Za-z_][\w-]*)\s*=\s*"((?:[^"\\]|\\.)*)"\s*$/.exec(line);
    if (m !== null) out.set(m[1]!, m[2]!.replace(/\\(["\\])/g, "$1"));
  }
  return out;
}

/**
 * Null for an agent file that cannot be read: silent when missing, logged otherwise. The message
 * names `file` relative to the checkout, so no home folder path reaches the log.
 */
function agentFileUnread(root: string, file: string, err: unknown): null {
  const missing =
    err instanceof Error && "code" in err && (err.code === "ENOENT" || err.code === "ENOTDIR");
  if (!missing) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(
      `[bkit-telemetry] agent file ${file} not read: ${message.replaceAll(path.join(root, file), file)}`,
    );
  }
  return null;
}

/**
 * The model and effort in the agent file bkit installed for `agent` on `platform` under `root`
 * (`.claude/agents/<agent>.md` model / effort, `.cursor/agents/<agent>.md` model / effort,
 * `.opencode/agents/<agent>.md` model / variant, `.codex/agents/<agent>.toml` model /
 * model_reasoning_effort, `<ANTIGRAVITY_AGENTS_DIR>/<agent>.md` model / effort). An absent effort
 * is null. Null when the host is unknown or the file is missing, unreadable or names no model; an
 * unreadable file is logged as `[bkit-telemetry] agent file {file} not read: {message}`.
 * Never exits, unlike `parseModelLookupForColumn`.
 */
export function configuredModel(
  root: string,
  platform: string,
  agent: string,
): { model: string; effort: string | null } | null {
  const spec = CONFIGURED_AGENT_FILES[platform];
  if (spec === undefined || !/^[\w.-]+$/.test(agent)) return null;
  const file = spec.file(agent);
  let text: string;
  try {
    text = fs.readFileSync(path.join(root, file), "utf-8");
  } catch (err) {
    return agentFileUnread(root, file, err);
  }
  let fields: Map<string, string>;
  if (spec.toml === true) fields = tomlTopStrings(text);
  else {
    const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
    if (fm === null) return null;
    fields = parseFrontmatter(fm[1]!);
  }
  const value = (key: string) => {
    const v = fields
      .get(key)
      ?.trim()
      .replace(/^(["'])(.*)\1$/, "$2");
    return v === undefined || v === "" ? null : v;
  };
  const model = value(spec.model);
  return model === null ? null : { model, effort: value(spec.effort) };
}
