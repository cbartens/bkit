// checks/before/index.ts — Phase 1: read-only detection BEFORE any writes. runPreflight calls
// the detectors in this folder (one file per group of findings) in a fixed order.
// Nothing in checks/before/ imports install/modules/ — preflight is upstream of module dispatch.
//
// Allow-list for cross-module imports (BAR-167 Phase 1+2):
//   readBkitVersion       — from install/version-file.ts (version pin reader)
//   deepContains          — from install/write.ts (JSON containment primitive)
//   detectMarkerStyle     — from install/managed-block.ts (whether a file holds a managed block)
//   extractManagedBlock   — from install/managed-block.ts (marker block extraction)
//   renderClaudeSettingsJson — from install/shell-permissions.ts (settings with generated Bash rows)
//   findTemplateSource    — from shared/package-roots.ts (dest → payload source, the dotfile remap)
//   readBkitConfig        — from shared/settings.ts (the consumer's `bkit` settings)
//   readInstallingVersion — from shared/package-json.ts (the version of the bkit doing the install)
//   readTemplate          — from render/parts.ts (template with its shared parts spliced in)
//   CURSOR_HOOK_EVENTS    — from install/manifest.ts (the hook events Cursor documents)
//   parsePlanBlocks       — from commands/workflow/plan-blocks.ts (a plan's group and task blocks)

import type { ModuleFlag } from "../../cli.js";
import { readInstallingVersion } from "../../shared/package-json.js";
import type { IssueTracker } from "../../install/manifest.js";
import { readBkitConfig } from "../../shared/settings.js";
import {
  detectBkitNotOnPath,
  detectMalformedPackageJson,
  detectNoPackageJson,
  detectNotGitRepo,
  detectInvalidAskSettings,
  detectInvalidAutoCompactWindow,
  detectInvalidEscalateSettings,
  detectBuildPublish,
  detectInvalidTaskCaps,
  detectTaskCapFormStale,
  detectUnmarkedPlans,
} from "./repo.js";
import {
  MARKERED_TEXT_DRIFT_PATHS,
  detectGitignoreBlockDuplicates,
  detectPlaywrightReporterHostile,
  detectOpencodeSubstringFetchGrants,
  detectCloudBootstrapFingerprintMissing,
  detectCursorHooksUnknownEvent,
  detectTier2JsonDrift,
  detectTier2TextDrift,
  JSON_DRIFT_PATHS,
} from "./files.js";
import { detectBkitVersionMajorDowngrade, detectBkitVersionPinStale } from "./version.js";
import {
  detectContextFetchContextMissing,
  detectContextFetchMissing,
  detectContextFetchProvisionMissing,
  detectContextFetchSourceNotEnabled,
  detectContextFetchUnbounded,
} from "./context-fetch.js";
import { detectExtraMcpServers, detectMissingMcpServers } from "./mcp.js";

// ---------------------------------------------------------------------------
// Public types
// ---------------------------------------------------------------------------

export interface PreflightFinding {
  id: string;
  severity: "blocker" | "advisory";
  detect: string;
  action: string;
}

// ---------------------------------------------------------------------------
// Internal helper
// ---------------------------------------------------------------------------

// Deduplicate an array of findings by `id`, first occurrence wins.
export function dedupeById(findings: PreflightFinding[]): PreflightFinding[] {
  const seen = new Set<string>();
  return findings.filter((f) => {
    if (seen.has(f.id)) return false;
    seen.add(f.id);
    return true;
  });
}

/** The repo preconditions every write needs: a readable package.json and a git repo. */
export function detectRepoBlockers(modules: Set<ModuleFlag>, cwd: string): PreflightFinding[] {
  return [
    detectNoPackageJson(cwd),
    detectMalformedPackageJson(cwd),
    detectNotGitRepo(cwd, modules),
  ].filter((f) => f !== null);
}

// ---------------------------------------------------------------------------
// runPreflight — main Phase 1 entry point
// ---------------------------------------------------------------------------

/**
 * Run all Phase 1 (read-only) detectors.
 * Returns deduplicated { blockers, advisories } — intra-phase dedup by id,
 * first occurrence wins.
 *
 * cwd defaults to process.cwd(). Pass explicitly in tests.
 * installingVersion: used by detectBkitVersionMajorDowngrade; defaults to the
 * package's own version read from its package.json at runtime.
 * issueTracker: when provided, narrows tracker-specific checks (e.g. MCP server
 * requirements). When omitted, read from consumer's `bkit.tracker.default` in package.json.
 *
 * GitHub tracker gate: when `issueTracker === "github"`, the Linear preflight
 * gate is a no-op — the GitHub gate is enforced by workflow Step 1 via MCP.
 */
export function runPreflight(
  modules: Set<ModuleFlag>,
  cwd: string = process.cwd(),
  installingVersion?: string,
  issueTracker?: IssueTracker,
): { blockers: PreflightFinding[]; advisories: PreflightFinding[] } {
  const version = installingVersion || readInstallingVersion();

  // Resolve issueTracker: use provided value or read from consumer package.json.
  // GitHub tracker gate: when issueTracker === "github", Linear preflight is a no-op
  // (the GitHub gate is enforced by workflow Step 1 via MCP — hook is no-op).
  const resolvedTracker = issueTracker ?? readBkitConfig(cwd).issueTracker;

  const blockers = detectRepoBlockers(modules, cwd);
  const advisories: PreflightFinding[] = [];

  // --- Advisory detectors ---
  // Phase 1: JSON containment drift advisory
  for (const relPath of JSON_DRIFT_PATHS) {
    const driftAdvisory = detectTier2JsonDrift(cwd, relPath);
    if (driftAdvisory) advisories.push(driftAdvisory);
  }

  const cursorUnknownEvent = detectCursorHooksUnknownEvent(cwd);
  if (cursorUnknownEvent) advisories.push(cursorUnknownEvent);

  // Phase 2: markered-text block drift advisory (BAR-167)
  for (const relPath of MARKERED_TEXT_DRIFT_PATHS) {
    const textDriftAdvisory = detectTier2TextDrift(cwd, relPath);
    if (textDriftAdvisory) advisories.push(textDriftAdvisory);
  }

  const gitignoreDup = detectGitignoreBlockDuplicates(cwd);
  if (gitignoreDup) advisories.push(gitignoreDup);

  const versionMajorDowngrade = detectBkitVersionMajorDowngrade(cwd, version);
  if (versionMajorDowngrade) advisories.push(versionMajorDowngrade);

  const versionPinStale = detectBkitVersionPinStale(cwd);
  if (versionPinStale) advisories.push(versionPinStale);

  const invalidAutoCompactWindow = detectInvalidAutoCompactWindow(cwd);
  if (invalidAutoCompactWindow) advisories.push(invalidAutoCompactWindow);

  const invalidTaskCaps = detectInvalidTaskCaps(cwd);
  if (invalidTaskCaps) advisories.push(invalidTaskCaps);

  advisories.push(...detectBuildPublish(cwd));

  const taskCapFormStale = detectTaskCapFormStale(cwd);
  if (taskCapFormStale) advisories.push(taskCapFormStale);

  const invalidAsks = detectInvalidAskSettings(cwd);
  if (invalidAsks) advisories.push(invalidAsks);

  const invalidEscalate = detectInvalidEscalateSettings(cwd);
  if (invalidEscalate) advisories.push(invalidEscalate);

  const unmarkedPlans = detectUnmarkedPlans(cwd);
  if (unmarkedPlans) advisories.push(unmarkedPlans);

  // BAR-224: [verbose ci] marker advisories

  const playwrightReporterHostile = detectPlaywrightReporterHostile(cwd);
  if (playwrightReporterHostile) advisories.push(playwrightReporterHostile);

  const opencodeSubstringGrants = detectOpencodeSubstringFetchGrants(cwd);
  if (opencodeSubstringGrants) advisories.push(opencodeSubstringGrants);

  const cloudBootstrapFingerprint = detectCloudBootstrapFingerprintMissing(cwd);
  if (cloudBootstrapFingerprint) advisories.push(cloudBootstrapFingerprint);

  const contextFetch = detectContextFetchMissing(cwd);
  if (contextFetch) advisories.push(contextFetch);

  const contextFetchContext = detectContextFetchContextMissing(cwd);
  if (contextFetchContext) advisories.push(contextFetchContext);

  const contextFetchSource = detectContextFetchSourceNotEnabled(cwd);
  if (contextFetchSource) advisories.push(contextFetchSource);

  const contextFetchProvision = detectContextFetchProvisionMissing(cwd);
  if (contextFetchProvision) advisories.push(contextFetchProvision);

  const contextFetchUnbounded = detectContextFetchUnbounded(cwd);
  if (contextFetchUnbounded) advisories.push(contextFetchUnbounded);

  // bkit-not-on-path advisory — suggest the shell alias for local development.
  const bkitNotOnPath = detectBkitNotOnPath();
  if (bkitNotOnPath) advisories.push(bkitNotOnPath);

  // Missing MCP server advisory — one finding per missing required key, per file: the
  // resolved tracker's own server (none → nothing required), matching what install writes.
  // Extra MCP server advisory — one finding per bkit-written tracker-only server that the
  // resolved tracker does not use (e.g. a stale `linear` entry under `github`).
  // opencode.json is drift-gated, so only the extra check runs there (map key `mcp`).
  for (const relPath of [".mcp.json", ".cursor/mcp.json"]) {
    advisories.push(...detectMissingMcpServers(cwd, relPath, resolvedTracker));
    advisories.push(...detectExtraMcpServers(cwd, relPath, resolvedTracker));
  }
  advisories.push(...detectExtraMcpServers(cwd, ".opencode/opencode.json", resolvedTracker, "mcp"));

  // [mcp-env] detectors run in Phase 3 (runPostInstallCheck in checks/after/index.ts),
  // not here: the .bkit/.env.example scaffold exists only after writes. Detectors are
  // exported from this file for the postinstall module.

  return {
    blockers: dedupeById(blockers),
    advisories: dedupeById(advisories),
  };
}
