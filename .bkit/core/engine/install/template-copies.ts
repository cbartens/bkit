// install/template-copies.ts — the consumer's `.bkit/templates/` copies: the sync that
// refreshes them, and the dotfile remap they share with the install/upgrade walk.

import * as fs from "node:fs";
import * as path from "node:path";
import {
  NPM_STRIP_REMAP,
  isBkitOwnRepo,
  getTemplatesRoot,
  TEMPLATE_COPIES_DIR,
} from "../shared/package-roots.js";
import { hasLintStagedConfig } from "../checks/tips/detect.js";
import { readDependencyNames, readPackageJson } from "../shared/package-json.js";
import {
  adoptedProjectDocPath,
  inspectRepoFile,
  PROJECT_DOC_TOPICS,
  type ProjectDocTopic,
} from "./project-docs.js";
import type { WriteSet } from "./write.js";

export function listFilesRecursive(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...listFilesRecursive(p));
    else if (ent.isFile()) out.push(p);
  }
  return out;
}

// The dotfile remap: the one table lives in shared/package-roots.ts (NPM_STRIP_REMAP); the
// module install pass (install/modules/index.ts) and the `bkit upgrade` template walk both
// call this, so they never disagree about how a payload basename maps to its dest.
export function remapTemplateDest(rel: string): string {
  const dir = path.dirname(rel);
  const base = path.basename(rel);
  const mapped = NPM_STRIP_REMAP[base];
  if (mapped === undefined) return rel;
  return dir === "." ? mapped : path.join(dir, mapped);
}

/** Template paths (relative to `.bkit/templates/`) a sync changed, added or removed. */
export interface TemplateCopyChanges {
  changed: string[];
  added: string[];
  removed: string[];
}

// Copy the whole templates root from the package into the consumer's
// `.bkit/templates/`, raw: no token substitution, so the copy is the package bytes and
// `git diff .bkit/templates` on an upgrade commit is the template changelog. Byte-compares
// first, keeps the source mode (hooks and scripts are executable), and prunes copies that
// left the set. Every change pushes a ws write in dry-run and live alike, so `bkit check`
// flags a stale copy. No-op in dogfood: there the folder IS the package's template source.
export function syncTemplateCopies(
  cwd: string,
  opts: { dryRun: boolean; ws: WriteSet },
): TemplateCopyChanges {
  const changes: TemplateCopyChanges = { changed: [], added: [], removed: [] };
  if (isBkitOwnRepo(cwd)) return changes;
  const srcRoot = getTemplatesRoot();
  const dstRoot = path.join(cwd, TEMPLATE_COPIES_DIR);

  const shipped = new Set<string>();
  for (const srcPath of listFilesRecursive(srcRoot)) {
    const rel = path.relative(srcRoot, srcPath);
    shipped.add(rel);
    const dstPath = path.join(dstRoot, rel);
    const exists = fs.existsSync(dstPath);
    if (exists && fs.readFileSync(srcPath).equals(fs.readFileSync(dstPath))) continue;
    (exists ? changes.changed : changes.added).push(rel);
    if (!opts.dryRun) {
      fs.mkdirSync(path.dirname(dstPath), { recursive: true });
      fs.copyFileSync(srcPath, dstPath);
      fs.chmodSync(dstPath, fs.statSync(srcPath).mode);
    }
    opts.ws.writes.push({
      path: path.join(TEMPLATE_COPIES_DIR, rel),
      action: exists ? "update" : "write",
    });
  }

  for (const dstPath of listFilesRecursive(dstRoot)) {
    const rel = path.relative(dstRoot, dstPath);
    if (shipped.has(rel)) continue;
    changes.removed.push(rel);
    if (!opts.dryRun) fs.rmSync(dstPath);
    opts.ws.writes.push({ path: path.join(TEMPLATE_COPIES_DIR, rel), action: "update" });
  }
  if (!opts.dryRun) pruneEmptyDirs(dstRoot);
  return changes;
}

// Remove empty folders under `root`, deepest first. `root` itself stays.
function pruneEmptyDirs(root: string): void {
  if (!fs.existsSync(root)) return;
  for (const ent of fs.readdirSync(root, { withFileTypes: true })) {
    if (!ent.isDirectory()) continue;
    const dir = path.join(root, ent.name);
    pruneEmptyDirs(dir);
    if (fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
  }
}

/** One-line pointer to the template docs, shared by the install and upgrade messages. */
export const TEMPLATES_POINTER =
  "Templates (adopt, do not skip): read .bkit/templates.md; bkit never applies templates, so adopt each copy in .bkit/templates/ unless adoption would break existing functionality — state which you did not adopt and why. (If your own gates scan the repo, ignore .bkit/templates/.)";

/** Exact opt-in prompt offered when installing or upgrading with a connected tracker. */
export const TRACKER_ADOPTION_PROMPT =
  'Follow `.bkit/trackers.md` § Set up the tracker to propose tracker adoption and, once I approve, create or reuse this project\'s "How to organise work in the tracker" issue and follow it.';

/** Console offer line pointing connected installations and upgrades to the opt-in tracker guide. */
export function formatTrackerAdoptionOffer(logPrefix: string): string {
  return `${logPrefix} Optional tracker guide (.bkit/trackers.md § Set up the tracker): ${TRACKER_ADOPTION_PROMPT}`;
}

/**
 * Changed templates whose ADOPTED copy also backs a gate: the consequence of leaving it
 * stale, keyed by template rel path. The upgrade line names it so the consequence reaches
 * the same run that changed the copy — a stale adopted copy can redden a gate that a
 * bkit-installed file trips, and the agent at that gate never sees this report.
 */
export const TEMPLATE_CHANGE_CONSEQUENCES: Readonly<Record<string, string>> = {
  "slop-scan.config.json":
    "your adopted copy's guardrails exemptions are now stale; your slop gate may go red",
};

/** Superseded template starters mapped to their renamed replacements (`/`-separated). */
const RENAMED_TEMPLATE_STARTERS: Readonly<Record<string, string>> = {
  ".github/ISSUE_TEMPLATE/bkit-idea.yml": ".github/ISSUE_TEMPLATE/bkit-feature.yml",
  ".github/ISSUE_TEMPLATE/bkit-change.yml": ".github/ISSUE_TEMPLATE/bkit-task.yml",
};

/** Where the project keeps its copy of a changed `docs/{topic}.md` starter, or null. */
function adoptedDocCopy(rel: string, cwd: string): string | null {
  const match = /^docs\/([^/]+)\.md$/.exec(rel);
  if (match === null) return null;
  const topic = match[1];
  if (topic === "areas") return inspectRepoFile(cwd, rel) === "regular" ? rel : null;
  return PROJECT_DOC_TOPICS.includes(topic as ProjectDocTopic)
    ? adoptedProjectDocPath(cwd, topic as ProjectDocTopic)
    : null;
}

/**
 * `  changed: <dest>`, plus the consequence when that template's adopted copy backs a gate, and
 * `adopted at <path>, review your copy` when the project keeps a copy of a changed doc starter.
 */
function formatChangedLine(rel: string, cwd: string): string {
  const line = `  changed: ${path.join(TEMPLATE_COPIES_DIR, rel)}`;
  const note = TEMPLATE_CHANGE_CONSEQUENCES[rel];
  const adopted = adoptedDocCopy(rel, cwd);
  const parts = [
    ...(note === undefined ? [] : [note]),
    ...(adopted === null ? [] : [`adopted at ${adopted}, review your copy`]),
  ];
  return parts.length === 0 ? line : `${line} \u2014 ${parts.join("; ")}`;
}

/**
 * `  removed: <dest>`, plus the renamed starter and where to migrate the project's copy when a
 * starter moved to a new filename.
 */
function formatRemovedLine(rel: string, cwd: string): string {
  const line = `  removed: ${path.join(TEMPLATE_COPIES_DIR, rel)}`;
  const posixRel = rel.split(path.sep).join("/");
  const successor = RENAMED_TEMPLATE_STARTERS[posixRel];
  if (successor === undefined) return line;
  const successorCopy = path.join(TEMPLATE_COPIES_DIR, ...successor.split("/"));
  const localNote =
    inspectRepoFile(cwd, rel) === "regular"
      ? `adopt it by migrating your copy at ${posixRel} to ${successor}`
      : `adopt it by migrating any local ${posixRel} copy to ${successor}`;
  return `${line} \u2014 superseded by ${successorCopy}; ${localNote}`;
}

/**
 * The upgrade report for a template sync: one line per changed, added or removed
 * template, then where to read about adopting them. Empty when nothing changed.
 */
export function formatTemplateChanges(changes: TemplateCopyChanges, cwd: string): string {
  const lines = [
    ...changes.changed.map((rel) => formatChangedLine(rel, cwd)),
    ...changes.added.map((p) => `  added:   ${path.join(TEMPLATE_COPIES_DIR, p)}`),
    ...changes.removed.map((rel) => formatRemovedLine(rel, cwd)),
  ];
  if (lines.length === 0) return "";
  return [
    `Templates updated (${lines.length}). bkit never applies these; diff them against your own copies and adopt what you want:`,
    ...lines,
    TEMPLATES_POINTER,
  ].join("\n");
}

/** The line install, check and upgrade print after their log prefix when a gating lint-staged has no config to read. */
export const MISSING_LINT_STAGED_CONFIG_LINE =
  "no root lint-staged config — commits will fail. Fix: cp .bkit/templates/lintstagedrc.example.json .lintstagedrc.json";

// True when `bkit:gate:format` runs `lint-staged` without a `--config` / `-c` path.
function formatGateRunsBareLintStaged(cwd: string): boolean {
  const pkg = readPackageJson(cwd);
  const scripts = pkg.ok ? (pkg.pkg.scripts as Record<string, unknown> | undefined) : undefined;
  const format = scripts?.["bkit:gate:format"];
  if (typeof format !== "string" || !/\blint-staged\b/.test(format)) return false;
  return !/(?:^|\s)(?:--config(?:[=\s]|$)|-c(?:[=\s]|$))/.test(format);
}

// bkit writes no lint-staged config into a consumer repo. When the format gate runs lint-staged
// bare, lint-staged is installed and no config exists, the commit hook fails: print the one-line
// fix after the calling command's `logPrefix`. Prints in a dry run too; writes nothing. Returns
// true when it printed. No-op in dogfood.
export function warnMissingLintStagedConfig(cwd: string, logPrefix: string): boolean {
  if (isBkitOwnRepo(cwd)) return false;
  if (!formatGateRunsBareLintStaged(cwd)) return false;
  if (!readDependencyNames(cwd).includes("lint-staged")) return false;
  if (hasLintStagedConfig(cwd)) return false;
  console.log(`${logPrefix} ${MISSING_LINT_STAGED_CONFIG_LINE}`);
  return true;
}
