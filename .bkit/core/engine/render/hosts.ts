// render/hosts.ts — workflow and prompt sources → host agent, command and skill copies
// (claude T1/T2, cursor T3, opencode, codex, antigravity) and the frontmatter parser they share.

import { type EffortMap, formatModelPin, lookupEffort } from "./models.js";
import { LOG_PREFIX } from "../shared/log-prefix.js";
import type { OpencodeProvider } from "../shared/egress.js";

/**
 * Convert a Claude `tools:` frontmatter block (a YAML array of capitalized tool names,
 * e.g. `- Read`/`- Write`) into opencode's `AgentConfig.tools` shape: an object map of
 * lowercase tool names → true (`tools:\n  read: true`). opencode REJECTS the array form
 * ("tools: Expected object | undefined, got [...]"), and its tool names are lowercase.
 * MCP tools are `<server>_<tool>` on opencode, so Claude's `mcp__<server>__<tool>` (or
 * `mcp__<server>__*`) is respelled rather than lowercased; the key may be a `*` pattern.
 * Returns "" when there are no tools (field omitted — also valid per the schema).
 */
export function opencodeToolsBlock(toolsBlock: string | null): string {
  if (!toolsBlock) return "";
  const names: string[] = [];
  for (const m of toolsBlock.matchAll(/^[ \t]*-[ \t]*([A-Za-z][\w*-]*)/gm)) names.push(m[1]);
  if (names.length === 0) {
    // Fallback: inline array form `tools: [Read, Write]`.
    const inline = toolsBlock.match(/\[([^\]]*)\]/);
    if (inline) {
      for (const t of inline[1].split(",")) {
        const n = t.trim().replace(/['"]/g, "");
        if (n) names.push(n);
      }
    }
  }
  if (names.length === 0) return "";
  let out = "tools:\n";
  for (const n of names) {
    const mcp = /^mcp__(.+?)__(.+)$/.exec(n);
    out += `  ${mcp ? `${mcp[1]}_${mcp[2]}` : n.toLowerCase()}: true\n`;
  }
  return out;
}

/**
 * Antigravity built-in tool names. Antigravity (`.agents/`) uses lower_snake_case tool
 * names that differ from Claude's capitalized set, so the declared `tools:` block must be
 * respelled — an unknown tool name is not guaranteed to resolve on that host. Unknown
 * Claude names are passed through unchanged (best effort); MCP tools keep their
 * `mcp__<server>__<tool>` spelling.
 */
const ANTIGRAVITY_TOOL_MAP: Record<string, string> = {
  read: "view_file",
  glob: "list_dir",
  grep: "grep_search",
  write: "write_to_file",
  edit: "replace_file_content",
  bash: "run_command",
  websearch: "search_web",
  webfetch: "read_url",
};

/**
 * Convert a Claude `tools:` frontmatter block into Antigravity's tool vocabulary
 * (`view_file`, `write_to_file`, `replace_file_content`, `run_command`, `grep_search`,
 * `list_dir`, …). Emits the same YAML list shape as the source so a consumer can read the
 * file. Returns "" when there are no tools (field omitted — also valid).
 */
export function antigravityToolsBlock(toolsBlock: string | null): string {
  if (!toolsBlock) return "";
  const names: string[] = [];
  for (const m of toolsBlock.matchAll(/^[ \t]*-[ \t]*([A-Za-z][\w*-]*)/gm)) names.push(m[1]);
  if (names.length === 0) {
    // Fallback: inline array form `tools: [Read, Write]`.
    const inline = toolsBlock.match(/\[([^\]]*)\]/);
    if (inline) {
      for (const t of inline[1].split(",")) {
        const n = t.trim().replace(/['"]/g, "");
        if (n) names.push(n);
      }
    }
  }
  if (names.length === 0) return "";
  let out = "tools:\n";
  for (const n of names) {
    if (n.startsWith("mcp__")) {
      out += `  - ${n}\n`;
      continue;
    }
    out += `  - ${ANTIGRAVITY_TOOL_MAP[n.toLowerCase()] ?? n}\n`;
  }
  return out;
}

/**
 * Thinking-effort values each model exposes on each variant-carrying opencode gateway
 * (`reasoning_options` effort values in models.dev, read 2026-10-28, and 2026-12-30 for the
 * direct vendors; models.dev provider `opencode` = bkit key `opencode-zen`). One model can differ per gateway — `deepseek-v4.1-flash`
 * has `none` on OpenRouter only — and OpenCode hard-errors on a `variant:` the model does not
 * expose there. An empty list = `toggle`-only or no reasoning options: no effort variant at all.
 * ollama has no entry: it carries no variant on any model (applyOpencodeAgent skips it). An
 * unlisted gateway or model passes the mapped value through unchanged.
 */
const OPENCODE_VARIANT_LEVELS: Record<
  Exclude<OpencodeProvider, "ollama">,
  Record<string, string[]>
> = {
  openrouter: {
    "deepseek-v4.1-flash": ["none", "low", "high", "max"],
    "minimax-m3.1-flash": ["low", "medium", "high", "xhigh", "max"],
    "glm-5.3-flash": ["low", "high", "max"],
    "gemini-4-argon": ["low", "medium", "high"],
    "gemini-4-carbon": ["low", "medium", "high"],
    "gemini-4-hydrogen": ["low", "medium", "high", "xhigh"],
    "gemini-4-neon": ["low", "medium", "high", "xhigh"],
    "gpt-6.2-sol": ["low", "medium", "high", "xhigh", "max"],
    "mimo-v2.6-pro": [],
    "kimi-k3": ["none", "low", "high", "max"],
  },
  "opencode-zen": {
    "deepseek-v4.1-flash": ["low", "high", "max"],
    "minimax-m3.1-flash": ["low", "medium", "high", "xhigh", "max"],
    "glm-5.3-flash": ["low", "high", "max"],
    "gemini-4-argon": ["low", "medium", "high"],
    "gemini-4-carbon": ["low", "medium", "high"],
    "gemini-4-hydrogen": ["low", "medium", "high", "xhigh"],
    "gemini-4-neon": ["low", "medium", "high", "xhigh"],
    "gpt-6.2-sol": ["low", "medium", "high", "xhigh", "max"],
    "kimi-k3": ["low", "high", "max"],
  },
  "opencode-go": {
    "deepseek-v4.1-flash": ["low", "high", "max"],
    "minimax-m3.1-flash": ["low", "medium", "high", "xhigh", "max"],
    "glm-5.3-flash": ["low", "high", "max"],
    "gemini-4-argon": ["low", "medium", "high"],
    "mimo-v2.6-pro": [],
    "kimi-k3": ["max"],
  },
  anthropic: {
    "claude-opus-5-6": ["low", "medium", "high", "xhigh", "max"],
    "claude-sonnet-5-6": ["low", "medium", "high", "xhigh", "max"],
    "claude-haiku-5-5": ["low", "medium", "high", "xhigh", "max"],
  },
  openai: {
    "gpt-6.3-astra": ["low", "medium", "high", "xhigh", "max"],
    "gpt-6.2-sol": ["low", "medium", "high", "xhigh", "max"],
    "gpt-6-luna": ["none", "low", "medium", "high", "xhigh", "max"],
  },
  google: {
    "gemini-4-argon": ["low", "medium", "high"],
    "gemini-4-carbon": ["low", "medium", "high"],
    "gemini-4-hydrogen": ["low", "medium", "high", "xhigh"],
    "gemini-4-neon": ["low", "medium", "high", "xhigh"],
  },
};

const VARIANT_RANK = ["none", "low", "medium", "high", "xhigh", "max"];

/**
 * Models at or above the sonnet bar on the LiveBench 2.0 board (`providers.md` § LiveBench 2.0
 * board), plus the Claude models bkit pins. They keep the agent's own Claude effort on opencode; every other model takes the
 * "OpenCode" ladder, which raises it to the top rung to close the gap to the bar.
 */
const OPENCODE_AT_BAR_MODELS = [
  "claude-fable-5.2",
  "claude-fable-5.1",
  "gemini-4-neon",
  "gpt-6-astra",
  "gpt-6.3-astra",
  "claude-opus-5.6",
  "claude-opus-5.5",
  "gemini-4-carbon",
  "gpt-6.2-sol",
  "claude-sonnet-5.6",
  "claude-sonnet-5.5",
];

/**
 * The effort ladder for `model` on opencode: the agent's own for an at-bar model, else "opencode".
 * Zen writes a Claude version with a hyphen (`claude-opus-5-6`), OpenRouter with a dot.
 */
export function opencodeEffortProgram(model: string): string {
  const slug = (model.split("/").pop() ?? model).replace(/^(claude-[a-z]+-\d+)-(\d+)$/, "$1.$2");
  return OPENCODE_AT_BAR_MODELS.includes(slug) ? "claude" : "opencode";
}

/**
 * The variant to emit for `model` on gateway `provider` at mapped `variant`: the value itself
 * when the model exposes it there, else the highest level it does expose at or under it, else
 * its lowest. A model with no effort control gets null, so no `variant:` line is written.
 */
export function clampOpencodeVariant(
  provider: string,
  model: string,
  variant: string | null,
): string | null {
  if (!variant) return null;
  const gatewayLevels = Object.entries(OPENCODE_VARIANT_LEVELS).find(
    ([gateway]) => gateway === provider,
  )?.[1];
  if (!gatewayLevels) return variant;
  const slug = Object.keys(gatewayLevels)
    .sort((a, b) => b.length - a.length)
    .find((key) => model.split("/").pop()?.includes(key) || model.includes(key));
  if (!slug) return variant;
  const levels = gatewayLevels[slug];
  if (levels.length === 0) return null;
  if (levels.includes(variant)) return variant;
  const wanted = VARIANT_RANK.indexOf(variant);
  const atOrUnder = levels
    .filter((l) => VARIANT_RANK.indexOf(l) <= wanted)
    .sort((a, b) => VARIANT_RANK.indexOf(b) - VARIANT_RANK.indexOf(a));
  return atOrUnder[0] ?? levels[0];
}

/**
 * OC1: opencode agent frontmatter rewrite.
 * Emits: mode, name, description, model, tools (Claude array → opencode object map),
 * variant (the effort table's value for this agent from the one shared "OpenCode" ladder, or
 * the agent's own Claude effort on an at-bar model, clamped by clampOpencodeVariant to what
 * the pinned model exposes on this gateway). The
 * variant is a SEPARATE field, not a `#`-suffix on the model: 1.x reads `variant:` natively,
 * 2.0 joins `model` + `variant` internally, and a variant joined to the model string with `#`
 * breaks 1.x (its model id lookup keeps the suffix). The ollama gateway is exempt from
 * `variant:` — its provider builds model entries with no variants, so any variant there is a
 * hard 2.0 error; omit it and let opencode use its own default. Drops: Claude-only fields
 * (permissionMode, maxTurns, is_background, readonly) and the original effort field.
 * Hard-fails with non-zero exit if model lookup missing for name.
 */
export function applyOpencodeAgent(
  content: string,
  opencodeModelLookup: Map<string, string>,
  effortMap?: EffortMap,
  provider?: string,
): string {
  const subagent = requireSubagentModel(content, opencodeModelLookup, "opencode");
  if (!subagent) return content;
  const { fmBlock, afterFm, parsed, name, model: opencodeModel } = subagent;

  const description = parsed.get("description") ?? "";
  const effort = parsed.get("effort");
  const toolsBlock = extractFrontmatterField(fmBlock, "tools");

  let newFm = "---\n";
  newFm += `mode: subagent\n`;
  newFm += `name: ${name}\n`;
  if (description.includes("\n")) {
    const indented = description.split("\n").join("\n  ");
    newFm += `description: |\n  ${indented}\n`;
  } else {
    newFm += `description: ${description}\n`;
  }
  // Thinking effort is a model variant in its own `variant:` field. Every opencode gateway
  // shares the one "OpenCode" ladder, except that an at-bar model keeps the agent's own
  // effort; the gateway decides only which rungs the pinned model exposes, and ollama
  // carries no variant at all (see the function docstring).
  const modelPin = formatModelPin("opencode", provider ?? "", opencodeModel);
  newFm += `model: ${modelPin}\n`;
  const variant =
    provider !== "ollama" && effort && effortMap
      ? clampOpencodeVariant(
          provider ?? "",
          opencodeModel,
          lookupEffort(effortMap, opencodeEffortProgram(opencodeModel), effort),
        )
      : null;
  if (variant) newFm += `variant: ${variant}\n`;
  newFm += opencodeToolsBlock(toolsBlock);
  newFm += "---\n";

  return newFm + afterFm;
}

function assertSafeFrontmatterValue(field: string, value: string): void {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || (code >= 0x7f && code <= 0x9f) || code === 0x2028 || code === 0x2029) {
      throw new Error(`Invalid frontmatter ${field}: control characters are not allowed`);
    }
  }
}

/**
 * Rewrite `name`, and optionally `model` and `effort`, in a markdown prompt's YAML frontmatter
 * while preserving body, `tools`, `permissionMode`, `maxTurns`, `autoCompactWindow`, and other
 * keys verbatim. Passing `effort: null` removes any `effort:` line.
 */
export function rewritePromptFrontmatter(
  content: string,
  updates: { name: string; model?: string; effort?: string | null },
): string {
  assertSafeFrontmatterValue("name", updates.name);
  if (updates.model !== undefined) assertSafeFrontmatterValue("model", updates.model);
  if (updates.effort !== undefined && updates.effort !== null) {
    assertSafeFrontmatterValue("effort", updates.effort);
  }

  const fmMatch = content.match(/^(---\r?\n)([\s\S]*?)(\r?\n---\r?\n?)/);
  if (!fmMatch) return content;
  const open = fmMatch[1]!;
  let fmBlock = fmMatch[2]!;
  const close = fmMatch[3]!;
  const afterFm = content.slice(fmMatch[0].length);
  const eol = open.includes("\r\n") ? "\r\n" : "\n";

  fmBlock = /^name:\s*.*$/m.test(fmBlock)
    ? fmBlock.replace(/^name:\s*.*$/m, () => `name: ${updates.name}`)
    : `name: ${updates.name}${eol}${fmBlock}`;

  if (updates.model !== undefined) {
    const model = updates.model;
    fmBlock = /^model:\s*.*$/m.test(fmBlock)
      ? fmBlock.replace(/^model:\s*.*$/m, () => `model: ${model}`)
      : `${fmBlock}${eol}model: ${model}`;
  }

  if (updates.effort !== undefined) {
    if (updates.effort === null) {
      fmBlock = fmBlock.replace(/^effort:\s*.*\r?\n?/m, "").replace(/\r?\n$/, "");
    } else {
      const effort = updates.effort;
      fmBlock = /^effort:\s*.*$/m.test(fmBlock)
        ? fmBlock.replace(/^effort:\s*.*$/m, () => `effort: ${effort}`)
        : `${fmBlock}${eol}effort: ${effort}`;
    }
  }

  return `${open}${fmBlock}${close}${afterFm}`;
}

/**
 * Remap frontmatter `effort:` through the prompts.md effort table for a host column
 * (Claude / Cursor). Used by Claude (native `effort:`) and Cursor (emits `effort:` from
 * the Cursor column so thinking intent survives the T3 rewrite).
 */
export function applyEffortRemap(content: string, effortMap: EffortMap, host: string): string {
  const fmMatch = content.match(/^(---\r?\n)([\s\S]*?)(\r?\n---\r?\n?)/);
  if (!fmMatch) return content;
  const fmBlock = fmMatch[2];
  const afterFm = content.slice(fmMatch[0].length);
  const parsed = parseFrontmatter(fmBlock);
  const effort = parsed.get("effort");
  if (!effort) return content;
  const mapped = lookupEffort(effortMap, host, effort);
  if (mapped === effort) return content;
  const newFm = fmBlock.replace(/^effort:\s*\S+\s*$/m, `effort: ${mapped}`);
  return `---\n${newFm}\n---\n${afterFm}`;
}

/**
 * Escape a body for a TOML basic multi-line string (`"""` … `"""`).
 *
 * The body is emitted as a basic multi-line string with every sequence that would terminate
 * or corrupt it (backslashes, a triple-quote run) neutralised.
 */
export function escapeTomlMultiline(body: string): string {
  return body
    .replace(/\\/g, "\\\\") // backslash first, or the escapes below get double-escaped
    .replace(/"""/g, '\\"\\"\\"')
    .replace(/\r\n/g, "\n");
}

/** Emit a TOML `key = "value"` line, escaping the basic-string metacharacters. */
function tomlString(key: string, value: string): string {
  const escaped = value
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\r/g, "\\r")
    .replace(/\n/g, "\\n");
  return `${key} = "${escaped}"\n`;
}

/**
 * Convert a Claude-format prompt (`.bkit/prompts/*.md`) into a Codex agent definition
 * (`.codex/agents/<name>.toml`).
 *
 * Field mapping — `name`, `description` and `developer_instructions` are REQUIRED by Codex:
 *   name                    <- frontmatter `name`
 *   description             <- frontmatter `description`
 *   developer_instructions  <- the markdown body
 *   model                   <- § Models `OpenAI` column (bare id; Codex names its gateway
 *                              in `[model_providers.<id>]`, not in the pin)
 *   model_reasoning_effort  <- § Effort `Codex` column
 *
 * NOT emitted — `tools:`. Codex has no per-agent tool allowlist (openai/codex#6049 is open);
 * `sandbox_mode` is not emitted either. The declared `tools:` block is NOT enforced on this
 * host (documented in providers.md).
 */
export function applyCodexAgent(
  content: string,
  codexModelLookup: Map<string, string>,
  effortMap?: EffortMap,
): string {
  const subagent = requireSubagentModel(content, codexModelLookup, "codex");
  if (!subagent) return content;
  const { afterFm, parsed, name, model } = subagent;
  const body = afterFm.trim();

  const effort = parsed.get("effort");
  let out = "";
  out += tomlString("name", name);
  out += tomlString("description", parsed.get("description") ?? "");
  out += tomlString("model", formatModelPin("codex", "openai", model));
  if (effort && effortMap) {
    out += tomlString("model_reasoning_effort", lookupEffort(effortMap, "codex", effort));
  }
  out += `developer_instructions = """\n${escapeTomlMultiline(body)}\n"""\n`;
  return out;
}

/**
 * Protocol rule injected into Codex workflow skills that spawn subagents. Codex's
 * `spawn_agent` tool defaults `fork_turns` to `"all"`, copying the full parent
 * conversation into every helper and locking the parent's model and reasoning effort.
 */
const CODEX_SUBAGENT_PROTOCOL =
  '- **Subagent spawns:** Pass `fork_turns: "none"` on every `spawn_agent` call, including retries and re-asks. Each subagent gets its inputs from its prompt and the named files, so it needs no parent conversation history. Use `followup_task` when continuing an already-spawned subagent.\n';

/**
 * Codex workflow skill invocation rewrite. Codex spawns subagents with `spawn_agent`,
 * whose `fork_turns` argument defaults to `"all"` (inheriting the full parent conversation
 * and locking the parent's model and reasoning effort). Rewrite every `` `Agent` tool ``
 * invocation to name `spawn_agent` with `fork_turns: "none"`, and insert the matching
 * protocol rule into workflows that spawn subagents so retries and re-asks pass it too.
 * Workflows with no `` `Agent` tool `` calls (e.g. `bkit-auto`) stay untouched.
 */
export function applyCodexToolRewrites(content: string): string {
  if (!/`Agent` tool/.test(content)) return content;
  let result = content.replace(/`Agent` tool/g, '`spawn_agent` tool (`fork_turns: "none"`)');
  if (!result.includes("- **Subagent spawns:**")) {
    result = result.replace(
      /^(- \*\*No improv:\*\*[^\r\n]*\r?\n)/m,
      `$1${CODEX_SUBAGENT_PROTOCOL}`,
    );
  }
  return result;
}

/**
 * Session-prompt anchor prepended to every opencode command body. OpenCode
 * substitutes `$ARGUMENTS` with everything typed after the slash command before
 * the template is sent to the model; this anchor carries the user's input into the
 * command. One top anchor, at the head where the workflows' Step 1 issue-extraction
 * ("scan session prompt") reads it. The managed-version stamp is prepended afterwards,
 * so this renders just below it.
 */
export const OPENCODE_SESSION_PROMPT_ANCHOR = "**Session prompt:**\n\n$ARGUMENTS\n\n---\n\n";

/**
 * Command invocation rewrite, parameterised by the host's tool names. The rest of the
 * rewrite (the `@name` → `/name` respelling on **Subagent:** lines) is host-agnostic.
 * - `Agent` tool → the host's subagent tool (delegating to a child agent)
 * - `Skill` tool → the host's skill tool (loading a slash-command skill)
 * - @name → /name on **Subagent:** lines:
 *   - bare `**Subagent:** @name` (exact line)
 *   - real workflow shape `**Subagent:** Invoke \`@name\`…` (incl. indented lists)
 * - Caution placeholder `Invoke using \`@name\`` → `\`/name\``
 * Does NOT rewrite body prose, npm scopes, emails, or gate-checklist `@agent` refs.
 */
function rewriteInvocations(content: string, tools: { agent: string; skill: string }): string {
  let result = content.replace(/`Agent` tool/g, `\`${tools.agent}\` tool`);
  result = result.replace(/using `Agent` tool/g, `using \`${tools.agent}\` tool`);
  result = result.replace(/`Skill` tool/g, `\`${tools.skill}\` tool`);
  result = result.replace(/using `Skill` tool/g, `using \`${tools.skill}\` tool`);
  // Backticked `@agent` on any **Subagent:** line (numbered, list-indented, or bare) — every token.
  result = result.replace(/^([^\n]*?\*\*Subagent:\*\*[^\n]*)$/gm, (line) =>
    line.replace(/`@([a-z][a-z0-9-]*)`/g, "`/$1`"),
  );
  // Bare `@agent` immediately after **Subagent:** (exact-line form).
  result = result.replace(/^([^\n]*?\*\*Subagent:\*\* )@([a-z][a-z0-9-]*)\b/gm, "$1/$2");
  // Actionable retry / re-ask `invoke \`@bkit-...\`` lines — every `@bkit-*` token on the line.
  result = result.replace(/^([^\n]*\binvoke `@bkit-[a-z0-9-]+`[^\n]*)$/gm, (line) =>
    line.replace(/`@(bkit-[a-z0-9-]+)`/g, "`/$1`"),
  );
  result = result.replace(/Invoke using `@name`/g, "Invoke using `/name`");
  return result;
}

/**
 * Cursor command invocation rewrite. Cursor's one `Task` tool covers BOTH the subagent
 * and the skill surface, so both Claude tools rewrite to `Task`. Paired with applyT1 in
 * the Cursor render pipeline.
 */
export function applyT2(content: string): string {
  return rewriteInvocations(content, { agent: "Task", skill: "Task" });
}

/**
 * OpenCode command invocation rewrite. OpenCode 2.0 splits the surfaces: delegating to a
 * child agent uses the `subagent` tool, and loading a skill uses the dedicated `skill`
 * tool. (OpenCode 1.x had a single `task` tool; 2.0 renamed it and added `skill`.)
 */
export function applyOpencodeToolRewrites(content: string): string {
  return rewriteInvocations(content, { agent: "subagent", skill: "skill" });
}

/**
 * OC2: opencode command rewrite.
 * - Strips leading YAML frontmatter block (same as T1).
 * - Rewrites invocation spelling for opencode (see `applyOpencodeToolRewrites` — the
 *   `subagent` / `skill` tools, NOT Cursor's single `Task`).
 * - Prepends the session-prompt `$ARGUMENTS` anchor.
 */
export function applyOpencodeCommand(content: string): string {
  // Step 1: strip frontmatter (same as T1)
  const stripped = content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "").replace(/^\n+/, "");
  // Step 2: rewrite invocations to opencode's tool names.
  const result = applyOpencodeToolRewrites(stripped);
  // Step 3: prepend the session-prompt anchor so the slash-command args survive.
  return OPENCODE_SESSION_PROMPT_ANCHOR + result;
}

// T1: Replace the leading YAML frontmatter block with its `description:` value as a
// plain first line, for Cursor commands. Cursor prints a command file's literal first
// line as the description in the picker and hover, and it does not read frontmatter.
// Derived from the frontmatter at render time. No frontmatter, or frontmatter without
// `description`, falls back to a plain strip.
export function applyT1(content: string): string {
  const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!fm) return content;
  const body = content.slice(fm[0].length).replace(/^\n+/, "");
  const eol = fm[0].includes("\r\n") ? "\r\n" : "\n";
  const raw = parseFrontmatter(fm[1]).get("description")?.trim() ?? "";
  const description = raw.replace(/^(['"])([\s\S]*)\1$/, "$2").trim();
  return description ? `${description}${eol}${eol}${body}` : body;
}

// Parse simple YAML frontmatter block (key: value, or key: | multiline)
export function parseFrontmatter(fmBlock: string): Map<string, string> {
  const map = new Map<string, string>();
  const lines = fmBlock.split(/\r?\n/);
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const keyMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_-]*):[ \t]*([^\n]*)/);
    if (!keyMatch) {
      i++;
      continue;
    }

    const key = keyMatch[1];
    const valueOnLine = keyMatch[2].trim();

    if (valueOnLine === "|") {
      const blockLines: string[] = [];
      i++;
      while (i < lines.length) {
        const nextLine = lines[i];
        if (/^[a-zA-Z_][a-zA-Z0-9_-]*:/.test(nextLine)) break;
        blockLines.push(nextLine.replace(/^ {2}/, ""));
        i++;
      }
      map.set(key, blockLines.join("\n").trim());
    } else {
      map.set(key, valueOnLine);
      i++;
    }
  }

  return map;
}

// Extract a YAML field's raw block (including continuation lines) from a frontmatter string.
// Handles both inline (`field: [a, b]`) and multi-line list (`field:\n  - a\n  - b`) formats.
// Returns null if field absent.
function extractFrontmatterField(fmBlock: string, field: string): string | null {
  const re = new RegExp(`^(${field}:[ \\t]*[^\\n]*(?:\\n[ \\t]+[^\\n]*)*)`, "m");
  const m = fmBlock.match(re);
  return m ? m[1] : null;
}

interface SubagentModel {
  fmBlock: string;
  /** Everything after the closing `---`. */
  afterFm: string;
  parsed: Map<string, string>;
  name: string;
  model: string;
}

// Shared opening of the subagent renderers: split off the frontmatter, require `name`, look
// the model up. Returns null when `content` has no frontmatter (the renderer passes it
// through); exits 1 when `name` or the model is missing. `host` qualifies the model-lookup
// message ("" for the unqualified Cursor message).
function requireSubagentModel(
  content: string,
  lookup: Map<string, string>,
  host: "opencode" | "codex" | "antigravity" | "",
): SubagentModel | null {
  const fmMatch = content.match(/^(---\r?\n)([\s\S]*?)(\r?\n---\r?\n?)/);
  if (!fmMatch) return null;

  const fmBlock = fmMatch[2];
  const parsed = parseFrontmatter(fmBlock);

  const name = parsed.get("name") ?? "";
  if (!name) {
    console.error(`${LOG_PREFIX} Subagent frontmatter missing 'name' field`);
    process.exit(1);
  }

  const model = lookup.get(name);
  if (!model) {
    console.error(`${LOG_PREFIX} Missing ${host ? `${host} ` : ""}model lookup for ${name}`);
    process.exit(1);
  }

  return { fmBlock, afterFm: content.slice(fmMatch[0].length), parsed, name, model };
}

// T3: Cursor subagent frontmatter rewrite.
// Emits: name, description, model, tools (passthrough — Cursor 2.4+ accepts identical tool names per BAR-113),
// effort (from prompts.md Cursor column). Drops: permissionMode, maxTurns, readonly, is_background.
// Hard-fails with non-zero exit if model lookup missing for name.
export function applyT3(
  content: string,
  modelLookup: Map<string, string>,
  effortMap?: EffortMap,
): string {
  const subagent = requireSubagentModel(content, modelLookup, "");
  if (!subagent) return content;
  const { fmBlock, afterFm, parsed, name, model: cursorModel } = subagent;

  const description = parsed.get("description") ?? "";
  const effort = parsed.get("effort");
  const toolsBlock = extractFrontmatterField(fmBlock, "tools");

  let newFm = "---\n";
  newFm += `name: ${name}\n`;
  if (description.includes("\n")) {
    const indented = description.split("\n").join("\n  ");
    newFm += `description: |\n  ${indented}\n`;
  } else {
    newFm += `description: ${description}\n`;
  }
  newFm += `model: ${formatModelPin("cursor", "cursor", cursorModel)}\n`;
  if (effort && effortMap) {
    newFm += `effort: ${lookupEffort(effortMap, "cursor", effort)}\n`;
  }
  if (toolsBlock) newFm += `${toolsBlock}\n`;
  newFm += "---\n";

  return newFm + afterFm;
}

/**
 * Antigravity subagent-definition directory — the `agents/` folder of the bkit workspace
 * plugin (`.agents/plugins/bkit/`). The host install lives entirely inside the plugin so
 * `.agents/` root stays Codex's.
 */
export const ANTIGRAVITY_AGENTS_DIR = ".agents/plugins/bkit/agents";

/**
 * Protocol rules injected into Antigravity workflow skills that spawn subagents.
 * Antigravity's native `invoke_subagent` always starts fresh (no parent history) and
 * `run_command` runs every command in a fresh shell with no persistent `cd`.
 */
const ANTIGRAVITY_SUBAGENT_PROTOCOL =
  '- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). Before a `swarm` start, call `swarm` with `action: "models"` and check that the list holds `<model>-<effort>`. If the model list cannot be read, start the helper without this check. When `<model>-<effort>` is not on the model list, `gemini-4-carbon` replaces only a missing `gemini-4-neon`: use its ID at the same effort but at most `high` in the call and the `brief`, and record both IDs with `bkit status row --type=model-fallback` (the run\'s `--file` and `--workflow`, and `--field=from=<missing ID> --field=to=<fallback ID>`). When that fallback ID is missing from the list too, report both IDs and leave the role pending. For any other model that is not on the list, report its ID and leave the role pending. When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step\'s `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule; give a replacement a new `name`.\n' +
  '- **Shell cwd:** `run_command` runs each command in a fresh shell (no persistent `cd`). Prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**.\n';

/**
 * Antigravity command/skill invocation rewrite.
 * - Rewrites `` `Agent` tool `` to `` `invoke_subagent` / `swarm` route (per **Subagent spawns**) ``
 *   so every dispatch resolves one effective model and effort before choosing private
 *   `invoke_subagent` vs `swarm`.
 * - Rewrites `` `Skill` tool `` (and `bkit-auto` Step 2 / Gate 2 exit wording) to reading and
 *   executing the target plugin skill file (`.agents/plugins/bkit/skills/<name>/SKILL.md`)
 *   in-session via `read_file` / `view_file`.
 * - Resolves `**Subagent:** @name` and actionable retry `invoke \`@bkit-...\`` references to
 *   `<agentsDir>/<name>.md` using the same **Subagent spawns** rule. Does NOT rewrite body prose
 *   or gate-checklist `@agent` refs.
 * - Rewrites stateful `cd` instructions in `- **Worktrees:**`, subagent `Context:` lines,
 *   `bkit-debug` Step 2, and `bkit-ship` Step 1 sub-step 8 to fresh-shell `run_command`
 *   guidance.
 * - Injects `ANTIGRAVITY_SUBAGENT_PROTOCOL` into workflows that spawn subagents.
 */
export function applyAntigravityToolRewrites(
  content: string,
  agentsDir: string = ANTIGRAVITY_AGENTS_DIR,
): string {
  const hasAgentTool = /`Agent` tool/.test(content);
  let result = content.replace(
    /`Agent` tool/g,
    "`invoke_subagent` / `swarm` route (per **Subagent spawns**)",
  );
  result = result.replace(
    /Invoke the matching phase skill with the `Skill` tool, then exit\./g,
    "Read and execute the matching phase skill in-session with the `Skill` tool using the arguments in `Route:` below.",
  );
  result = result.replace(
    /`Skill` tool/g,
    "`read_file` / `view_file` tool (`.agents/plugins/bkit/skills/<name>/SKILL.md`)",
  );
  result = result.replace(
    /^(- \[ \] )Orchestrator exits and the dispatched skill owns the session$/gm,
    "$1Phase skill read and executed in-session (`.agents/plugins/bkit/skills/<name>/SKILL.md`)",
  );
  // Backticked `@agent` on any **Subagent:** line (numbered, list-indented, or bare) — every token.
  result = result.replace(/^([^\n]*?\*\*Subagent:\*\*[^\n]*)$/gm, (line) =>
    line.replace(/`@([a-z][a-z0-9-]*)`/g, `\`${agentsDir}/$1.md\``),
  );
  // Bare `@agent` immediately after **Subagent:** (exact-line form).
  result = result.replace(
    /^([^\n]*?\*\*Subagent:\*\* )@([a-z][a-z0-9-]*)\b/gm,
    `$1\`${agentsDir}/$2.md\` via \`invoke_subagent\` / \`swarm\` route (per **Subagent spawns**)`,
  );
  // Actionable retry / re-ask `invoke \`@bkit-...\`` directives outside **Subagent:** lines and gate checklists — every `@bkit-*` token on the line.
  result = result.replace(/^([^\n]*\binvoke `@bkit-[a-z0-9-]+`[^\n]*)$/gm, (line) =>
    line
      .replace(
        /\binvoke `@(bkit-[a-z0-9-]+)`/g,
        `invoke \`${agentsDir}/$1.md\` (via \`send_message\` / \`@name\` to continue the active subagent, or a fresh \`invoke_subagent\` / \`swarm\` spawn per **Subagent spawns**)`,
      )
      .replace(/`@(bkit-[a-z0-9-]+)`/g, `\`${agentsDir}/$1.md\``),
  );
  result = result.replace(
    /Invoke using `@name`/g,
    `Invoke \`${agentsDir}/name.md\` using \`invoke_subagent\` / \`swarm\` route (per **Subagent spawns**)`,
  );
  result = result.replace(
    /cwd persists across subsequent Bash calls\. \*\*If\*\* steps ever find `pwd` != `\{WORKTREE_PATH\}` → \*\*Failure Path\*\*/g,
    '`run_command` runs each command in a fresh shell (no persistent `cd`); prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**',
  );
  result = result.replace(
    /Switch into the working directory with `cd "(\{[A-Z_]+\})"`, check it with `pwd`, and use it for every file operation that follows\./g,
    'Your working directory is `$1`: resolve every file path against `$1`, and prefix every `run_command` call with `cd "$1" && ...` (`run_command` does not persist `cd` across calls).',
  );
  result = result.replace(
    /→ `cd "\{WORKTREE_PATH\}"` → verify with `pwd` → sub-step 2\./g,
    '→ prefix worktree `run_command` calls with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls) → sub-step 2.',
  );
  result = result.replace(
    /^([ \t]*)(mkdir -p "\{OUTBOX\}" \|\| exit [12]\r?\n[ \t]*"\{BKIT\}" workflows start)/gm,
    '$1cd "{WORKTREE_PATH}" && $2',
  );
  result = result.replace(
    /^([ \t]*)cd "\{WORKTREE_PATH\}" \|\| exit 1\r?\n[ \t]*("\{BKIT\}")/gm,
    '$1cd "{WORKTREE_PATH}" && $2',
  );
  result = result.replace(
    /^([ \t]*)("\{BKIT\}" workflows start --workflow=ship\b)/gm,
    '$1cd "{WORKTREE_PATH}" && $2',
  );
  if (hasAgentTool && !result.includes("- **Subagent spawns:**")) {
    result = result.replace(
      /^(- \*\*No improv:\*\*[^\r\n]*\r?\n)/m,
      `$1${ANTIGRAVITY_SUBAGENT_PROTOCOL}`,
    );
  }
  return result;
}

/** Antigravity Google models whose top effort rung is `high` (no `xhigh` or `max`). */
const ANTIGRAVITY_HIGH_CAP_MODELS = ["gemini-4-argon", "gemini-4-carbon", "gemini-3.8-flash"];

/** Antigravity Google models whose top effort rung is `xhigh` (no `max`). */
const ANTIGRAVITY_XHIGH_CAP_MODELS = ["gemini-4-neon", "gemini-4-hydrogen"];

/** Clamp a mapped Antigravity effort rung to the pinned Google model's ceiling. */
export function clampAntigravityEffort(model: string, mapped: string): string {
  if (
    (mapped === "xhigh" || mapped === "max") &&
    ANTIGRAVITY_HIGH_CAP_MODELS.some((m) => model.includes(m))
  ) {
    return "high";
  }
  if (mapped === "max" && ANTIGRAVITY_XHIGH_CAP_MODELS.some((m) => model.includes(m))) {
    return "xhigh";
  }
  return mapped;
}

/**
 * Convert a Claude-format subagent prompt (`.bkit/core/prompts/*.md`) into an Antigravity
 * prompt (`.agents/plugins/bkit/agents/<name>.md`).
 *
 * Antigravity workflow skills spawn each subagent via the **Subagent spawns** rule
 * (`invoke_subagent` when the session matches both effective model and effort, or `swarm`
 * with exact `<model>-<effort>` otherwise) and instruct it to read and follow its
 * `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation. The frontmatter
 * keeps the Google model pin from `.bkit/prompts.md` § Models (`gemini-4-*`), the thinking
 * `effort` remapped through the `Antigravity` column and clamped to the model's top rung, and
 * the `tools:` block respelled to Antigravity tool names. Claude-only fields (permissionMode,
 * maxTurns, is_background, readonly) are dropped. Hard-fails with non-zero exit if the model
 * lookup is missing.
 */
export function applyAntigravityPrompt(
  content: string,
  modelLookup: Map<string, string>,
  effortMap?: EffortMap,
): string {
  const subagent = requireSubagentModel(content, modelLookup, "antigravity");
  if (!subagent) return content;
  const { fmBlock, afterFm, parsed, name, model } = subagent;

  const description = parsed.get("description") ?? "";
  const effort = parsed.get("effort");
  const toolsBlock = extractFrontmatterField(fmBlock, "tools");

  let newFm = "---\n";
  newFm += `name: ${name}\n`;
  if (description.includes("\n")) {
    const indented = description.split("\n").join("\n  ");
    newFm += `description: |\n  ${indented}\n`;
  } else {
    newFm += `description: ${description}\n`;
  }
  newFm += `model: ${formatModelPin("antigravity", "google", model)}\n`;
  if (effort && effortMap) {
    // Per-model ceiling: carbon/argon/3.8-flash stop at `high`, and neon/hydrogen stop at
    // `xhigh`, so an agent never asks Antigravity for a rung the pinned model does not expose.
    const mapped = lookupEffort(effortMap, "antigravity", effort);
    newFm += `effort: ${clampAntigravityEffort(model, mapped)}\n`;
  }
  newFm += antigravityToolsBlock(toolsBlock);
  newFm += "---\n";

  return newFm + afterFm;
}

/** Bytes of a skill body that an interactive Antigravity CLI chat loads for `/<skill>`. */
const ANTIGRAVITY_SKILL_LOAD_BYTES = 24_000;

/**
 * The line that tells the agent to read a skill the CLI loader would cut, or `""` for a skill
 * that fits. `skill` is the whole rendered file: its frontmatter outweighs the version marker
 * that install adds to the body afterwards, so a skill that fits here still fits once stamped.
 */
function antigravityReadInFullLine(skill: string, skillName: string): string {
  if (Buffer.byteLength(skill) <= ANTIGRAVITY_SKILL_LOAD_BYTES) return "";
  const lastSection = [...skill.matchAll(/^#{2,6} (.+)$/gm)].at(-1)?.[1];
  const last = lastSection ? ` The last section is § ${lastSection.trim()}.` : "";
  return `\n**Whole prompt:** Read this file in full with \`read_file\` / \`view_file\` (\`.agents/plugins/bkit/skills/${skillName}/SKILL.md\`) before you do anything else, because the skill loader passes on only its first 24,000 bytes.${last}\n`;
}

/**
 * Convert a workflow orchestrator (`.bkit/core/workflows/*.md`) into an Antigravity
 * SKILL.md (`.agents/plugins/bkit/skills/<name>/SKILL.md`). Antigravity auto-discovers
 * skills under a workspace plugin's `skills/`; `name` and `description` are frontmatter
 * keys, and the body is the workflow steps with subagent calls rewritten to the
 * `invoke_subagent` / `swarm` effective-pin route and fresh-shell `run_command` cwd guidance
 * (see applyAntigravityToolRewrites). A skill over the CLI's loader limit opens with a line
 * that tells the agent to read the whole file first.
 */
export function applyAntigravitySkill(
  content: string,
  skillName: string,
  agentsDir: string = ANTIGRAVITY_AGENTS_DIR,
): string {
  const fmMatch = content.match(/^(---\r?\n)([\s\S]*?)(\r?\n---\r?\n?)/);
  let body: string;
  let description = `bkit ${skillName} workflow`;
  if (fmMatch) {
    const parsed = parseFrontmatter(fmMatch[2]);
    description = (parsed.get("description") ?? description).replace(/^"|"$/g, "");
    body = content.slice(fmMatch[0].length);
  } else {
    body = content;
  }
  if (!description.endsWith(" (Antigravity)")) {
    description = `${description} (Antigravity)`;
  }
  const rewritten = applyAntigravityToolRewrites(body, agentsDir);
  const frontmatter = `---\nname: ${skillName}\ndescription: "${description.replace(/"/g, '\\"')}"\n---\n`;
  const readInFull = antigravityReadInFullLine(frontmatter + rewritten, skillName);
  const gap = readInFull && !/^\r?\n/.test(rewritten) ? "\n" : "";
  return `${frontmatter}${readInFull}${gap}${rewritten}`;
}
