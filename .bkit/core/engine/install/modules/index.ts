// install/modules/index.ts — Module registry and per-module install functions.
// Each module function receives { dryRun, tokens, modelLookup, advisories, ws, … } (ModuleContext)
// and emits writes into the shared WriteSet.
//
// Dispatch order: core → claude → cursor → opencode → codex → antigravity → cloud
// .bkit/version is written LAST — in postDispatch after ALL modules complete (MED-4).

import * as fs from "node:fs";
import * as path from "node:path";
import type { WriteSet } from "../write.js";
import type { TokenMap } from "../placeholders.js";
import type { ModuleFlag, CloudVariant } from "../../cli.js";
import type { EffortMap, RaisedSubagentSpec } from "../../render/models.js";
import type { PreflightFinding } from "../../checks/before/index.js";
import { getCoreRoot, getSharedRoot } from "../../shared/package-roots.js";
import { getInstallManifest, type IssueTracker } from "../manifest.js";
import { CODEX_CONFIG_RELPATH } from "../codex-config.js";
import { detectInstalledHostModules, isFileOfAbsentHost } from "../hosts.js";
import { NETWORK_ALLOWLIST_RELPATH, writeNetworkAllowlist } from "../network-allowlist.js";
import {
  BKIT_CANONICAL_DOCS,
  BKIT_PREFIX,
  bkitDocWriteMode,
  listCoreTemplateFiles,
  listSharedTemplateFiles,
  runBkitDocs,
  runCoreModule,
  seedCorePackageJsonScripts,
} from "./core.js";
import { renderClaudeAgentsCommands, runClaudeModule } from "./claude.js";
import { renderCursorAgentsCommands, runCursorModule } from "./cursor.js";
import { renderOpencodeAgentsCommands, runOpencodeModule } from "./opencode.js";
import { CODEX_SKILLS_DIR, renderCodexAgentsSkills, runCodexModule } from "./codex.js";
import {
  ANTIGRAVITY_SKILLS_DIR,
  renderAntigravityAgentsSkills,
  runAntigravityModule,
} from "./antigravity.js";
import { runCloudModule } from "./cloud.js";

// ---------------------------------------------------------------------------
// Module context
// ---------------------------------------------------------------------------

export interface ModuleContext {
  dryRun: boolean;
  /**
   * Set by runClaudeModule to what enrichClaudeSettingsAllows actually recorded, so
   * core's postDispatch can persist it into `.bkit/version`. `null` or absent means
   * "not determined this run" — the prior record is carried forward, never cleared.
   * Enrich itself never writes `.bkit/version`; there is one writer.
   */
  claudeAllowRecorded?: readonly string[] | null;
  tokens: TokenMap;
  modelLookup: Map<string, string>;
  /**
   * opencode model lookup for the opencode module, separate from modelLookup (consumed by
   * runCursorModule). Populated only when --opencode is in the module set. Empty map when
   * absent.
   */
  opencodeModelLookup: Map<string, string>;
  /**
   * name -> BARE § Models `OpenAI` cell, for `.codex/agents/*.toml`. Separate from
   * opencodeModelLookup because they read different gateway columns.
   */
  codexModelLookup?: Map<string, string>;
  /**
   * name -> BARE § Models `Google` cell, for `.agents/plugins/bkit/agents/*.md`. Separate
   * from the other lookups because it reads the Google gateway column.
   */
  antigravityModelLookup?: Map<string, string>;
  /**
   * Effort → provider thinking map from prompts.md (Default | Claude | Cursor | …).
   * Shared by Claude / Cursor / opencode transforms. Empty map when prompts.md absent.
   */
  effortMap: EffortMap;
  /**
   * Raised subagent twin definitions parsed from `.bkit/prompts.md` `### Raised subagent pins`.
   * Optional so isolated unit-test harnesses can omit them; production install, upgrade, and
   * uninstall always populate them.
   */
  raisedSubagents?: readonly RaisedSubagentSpec[];
  /** Anthropic (Claude) model lookup including raised twins, from `.bkit/prompts.md` § Models. */
  anthropicModelLookup?: Map<string, string>;
  /** Default/Claude raised effort lookup (`name -> effort | null`). */
  raisedEffortLookup?: Map<string, string | null>;
  /** Per-host resolved raised effort lookups (`host -> (name -> effort | null)`). */
  raisedEffortByHost?: Partial<
    Record<"claude" | "codex" | "cursor" | "opencode" | "antigravity", Map<string, string | null>>
  >;
  /**
   * opencode provider chosen via `--opencode=<provider>`. null = not specified.
   * Used by runOpencodeModule to seed the provider block in opencode.json.
   */
  opencodeProvider?: string | null;
  /** Structured advisory accumulator. */
  advisories: PreflightFinding[];
  ws: WriteSet;
  logPrefix: string;
  /**
   * Deferred callbacks executed by dispatchModules AFTER all modules complete.
   * Use for finalisation work that must run only when the full dispatch succeeds
   * (e.g. writing .bkit/version after all modules return cleanly).
   */
  postDispatch: Array<() => void>;
  /** Issue tracker for workflow mirror substitution. Default: "none". */
  issueTracker: IssueTracker;
  /**
   * Cloud variant chosen via `--auto=claude|cursor`. null = not specified (cloud module
   * not being installed). Used by `runCloudModule` to dispatch the correct variant.
   */
  cloudVariant?: CloudVariant | null;
  /**
   * Installing bkit version (package.json `version`) stamped into every rendered agent +
   * command as a managed-version marker. Optional: when absent the render functions fall
   * back to reading the package root directly (readInstallingVersion); production
   * install/upgrade set it explicitly.
   */
  version?: string;
  /**
   * Consumer-relative paths of every file bkit force-renders (`listRenderedOutputs`), set
   * by `dispatchModules` after the modules ran and before the `postDispatch` callbacks.
   * Absent in isolated unit tests.
   */
  renderedOutputs?: readonly string[];
  /**
   * The full set of host modules present for this run — the dispatched set UNION the hosts
   * already on disk. Read by the Antigravity module to warn when Codex is also installed
   * (both hosts' `bkit-*` workflow skills then surface in Antigravity's skill selector).
   *
   * Optional: absent in isolated unit tests. Production install
   * (commands/install/install.ts) and upgrade (commands/install/upgrade.ts) set it.
   */
  installedModules?: ReadonlySet<ModuleFlag>;
  /**
   * Configured compaction window (`bkit.providers.autoCompactWindow`) for Claude subagent rendering.
   * Optional: defaults to `CONFIG_DEFAULTS.autoCompactWindow` (400000) when absent in isolated tests.
   */
  autoCompactWindow?: number;
  /**
   * Count of existing `.claude/agents/bkit-*.md` writes that differed solely on their
   * `autoCompactWindow:` frontmatter line. Incremented by `renderClaudeAgentsCommands`.
   */
  autoCompactWindowOnlyWrites?: number;
  /**
   * Set by core's `postDispatch` when `.bkit/version` has a drift cause independent of
   * `wroteEntries > 0` (version change, stale rendered hash, pruned entry, or derived allows change).
   */
  versionPinIndependentDrift?: boolean;
}

export type ModuleFn = (ctx: ModuleContext) => void;

// ---------------------------------------------------------------------------
// renderManagedOutputs — re-render the bkit-managed OUTPUT files that the
// `bkit upgrade` payload walk does NOT cover:
// host agents/commands (source-rendered), the `.bkit/*.md` canonical docs
// (runBkitDocs), `.bkit/allowlist.json` (writeNetworkAllowlist) and core's
// package.json scripts (seedCorePackageJsonScripts).
// `.bkit/prompts.md` is markered → runBkitDocs block-merges it (managed block
// refreshed, consumer `## Model Overrides` below bkit:end preserved).
//
// CRITICAL: docs stay single-source PACKAGE-side and are mirrored from
// getBkitDocsRoot() — they are NEVER relocated into the payload folders.
//
// Doc writes land in ctx.ws (runBkitDocs uses the tier writers) so the caller can
// refresh their canonicalHashes. Agent/command mirrors also push to ws.writes on
// would-write so `bkit check` exits 1 on content drift (not only managed-version
// marker stale). They are still re-rendered from source (not the template walk).
// `modules` should contain only hosts the consumer actually has installed.
// Returns every consumer-relative path written (for the upgrade summary).
// ---------------------------------------------------------------------------

export function renderManagedOutputs(modules: Set<ModuleFlag>, ctx: ModuleContext): string[] {
  const written: string[] = [];

  // Canonical .bkit/*.md docs — always (core is always present once installed).
  const docsBefore = ctx.ws.writes.length;
  runBkitDocs(ctx.dryRun, ctx.tokens, ctx.ws, ctx.logPrefix);
  for (let i = docsBefore; i < ctx.ws.writes.length; i++) {
    written.push(String(ctx.ws.writes[i].path));
  }

  // `.bkit/allowlist.json` — the same pass install's core module runs (writeNetworkAllowlist
  // records into ctx.ws, so the caller refreshes its canonicalHashes).
  written.push(...writeNetworkAllowlist(process.cwd(), ctx.dryRun, ctx.ws, ctx.logPrefix));

  // Core package.json scripts — the same pass install runs, so `bkit check` after a
  // clean upgrade finds no missing gate name and no superseded script value.
  written.push(...seedCorePackageJsonScripts(ctx));

  // Host agents/commands — only for hosts the consumer has installed.
  if (modules.has("claude")) written.push(...renderClaudeAgentsCommands(ctx));
  if (modules.has("cursor")) written.push(...renderCursorAgentsCommands(ctx));
  if (modules.has("opencode")) written.push(...renderOpencodeAgentsCommands(ctx));
  if (modules.has("codex")) written.push(...renderCodexAgentsSkills(ctx));
  if (modules.has("antigravity")) written.push(...renderAntigravityAgentsSkills(ctx));

  return written;
}

// ---------------------------------------------------------------------------
// listStampedFiles — every file bkit writes that carries the managed-version marker
// ---------------------------------------------------------------------------

/** A file bkit writes into the consumer repo carrying the managed-version marker. */
export interface StampedFile {
  /** Consumer-relative path. */
  path: string;
  /** `block`: the marker is the first line of the file's bkit block. `whole`: bkit owns the file. */
  scope: "block" | "whole";
}

/** Rendered mirror dirs: every `bkit-*` file of the given extension in each is bkit's. */
const RENDERED_MIRRORS: ReadonlyArray<[host: ModuleFlag, dir: string, ext: string]> = [
  ["claude", ".claude/agents", ".md"],
  ["claude", ".claude/commands", ".md"],
  ["cursor", ".cursor/agents", ".md"],
  ["cursor", ".cursor/commands", ".md"],
  ["opencode", ".opencode/agents", ".md"],
  ["opencode", ".opencode/commands", ".md"],
  ["codex", ".codex/agents", ".toml"],
  ["antigravity", ".agents/plugins/bkit/agents", ".md"],
];

/** The `bkit-*` mirror files present on disk in each installed host's rendered mirror dirs. */
function listRenderedMirrors(cwd: string): string[] {
  const hosts = detectInstalledHostModules(cwd);
  const out: string[] = [];
  for (const [host, dir, ext] of RENDERED_MIRRORS) {
    if (!hosts.has(host)) continue;
    const abs = path.join(cwd, dir);
    if (!fs.existsSync(abs)) continue;
    for (const f of fs.readdirSync(abs)) {
      if (f.startsWith(BKIT_PREFIX) && f.endsWith(ext)) out.push(path.join(dir, f));
    }
  }
  return out;
}

/**
 * Every file bkit force-renders whole into `cwd` that exists on disk: the non-markered
 * `.bkit/*.md` docs, `.bkit/allowlist.json` and the installed hosts' agent/command mirrors.
 * Never an `.agents/` path, `package.json`, `.mcp.json` or a block-merged doc: the owner
 * shares those files, so their recorded hash may differ from the file. Consumer-relative.
 */
export function listRenderedOutputs(cwd: string): string[] {
  const out: string[] = [];
  for (const name of BKIT_CANONICAL_DOCS) {
    if (bkitDocWriteMode(name) !== "overwrite") continue;
    const rel = path.join(".bkit", name);
    if (fs.existsSync(path.join(cwd, rel))) out.push(rel);
  }
  if (fs.existsSync(path.join(cwd, NETWORK_ALLOWLIST_RELPATH))) out.push(NETWORK_ALLOWLIST_RELPATH);
  for (const p of listRenderedMirrors(cwd)) {
    if (!p.startsWith(".agents")) out.push(p);
  }
  return out;
}

/**
 * Every file bkit writes into `cwd` that carries the managed-version marker: the core
 * payload (listCoreTemplateFiles), the non-JSON manifest entries of core and the installed
 * hosts, and those hosts' rendered mirrors present on disk (agents, commands, workflow
 * skills). JSON files, including the generated `.json` entries, and the co-owned
 * `.codex/config.toml` carry none. Paths only; whether each exists is the caller's to check.
 */
export function listStampedFiles(cwd: string): StampedFile[] {
  const hosts = detectInstalledHostModules(cwd);
  const byPath = new Map<string, StampedFile>();
  const add = (p: string, scope: StampedFile["scope"]): void => {
    const rel = path.normalize(p);
    if (!byPath.has(rel)) byPath.set(rel, { path: rel, scope });
  };

  for (const { dst, scope } of listCoreTemplateFiles(getCoreRoot())) add(dst, scope);
  for (const { dst, scope } of listSharedTemplateFiles(getSharedRoot())) add(dst, scope);

  for (const entry of getInstallManifest()) {
    if (entry.format === "json" || (entry.generated && entry.path.endsWith(".json"))) continue;
    if (entry.path === path.join(".bkit", "version")) continue;
    if (path.normalize(entry.path) === CODEX_CONFIG_RELPATH) continue;
    if (isFileOfAbsentHost(entry.path, hosts)) continue;
    add(entry.path, entry.format === "markered-text" ? "block" : "whole");
  }

  for (const p of listRenderedMirrors(cwd)) add(p, "whole");
  // Codex renders workflow skills into `.agents/skills/bkit-*/SKILL.md`; Antigravity renders
  // its own into the plugin `.agents/plugins/bkit/skills/bkit-*/SKILL.md`. Both stamp a
  // managed-version marker; collect each for the stale detector.
  for (const [host, dir] of [
    ["codex", CODEX_SKILLS_DIR],
    ["antigravity", ANTIGRAVITY_SKILLS_DIR],
  ] as const) {
    if (!hosts.has(host)) continue;
    const abs = path.join(cwd, dir);
    if (!fs.existsSync(abs)) continue;
    for (const d of fs.readdirSync(abs)) {
      if (!d.startsWith(BKIT_PREFIX)) continue;
      if (fs.existsSync(path.join(abs, d, "SKILL.md"))) {
        add(path.join(dir, d, "SKILL.md"), "whole");
      }
    }
  }
  return [...byPath.values()];
}

// ---------------------------------------------------------------------------
// MODULE_REGISTRY — maps ModuleFlag → ModuleFn
// ---------------------------------------------------------------------------

export const MODULE_REGISTRY: Partial<Record<ModuleFlag, ModuleFn>> = {
  core: runCoreModule,
  claude: runClaudeModule,
  cursor: runCursorModule,
  opencode: runOpencodeModule,
  codex: runCodexModule,
  antigravity: runAntigravityModule,
  cloud: runCloudModule,
  // "full" is never directly in the registry — resolveModules expands it to all modules
};

// Canonical dispatch order
export const MODULE_DISPATCH_ORDER: ModuleFlag[] = [
  "core",
  "claude",
  "cursor",
  "opencode",
  "codex",
  "antigravity",
  "cloud",
];

/**
 * Dispatch modules in canonical order.
 * ctx.ws is populated by each module fn; ctx.advisories accumulates findings flushed by caller.
 * After all modules complete, ctx.postDispatch callbacks are run in order.
 */
export function dispatchModules(modules: Set<ModuleFlag>, ctx: ModuleContext): void {
  for (const flag of MODULE_DISPATCH_ORDER) {
    if (!modules.has(flag)) continue;
    const fn = MODULE_REGISTRY[flag];
    if (!fn) continue;
    fn(ctx);
  }
  ctx.renderedOutputs = listRenderedOutputs(process.cwd());
  // Run deferred finalisation callbacks (e.g. .bkit/version write) only after all modules succeed.
  for (const cb of ctx.postDispatch) {
    cb();
  }
}
