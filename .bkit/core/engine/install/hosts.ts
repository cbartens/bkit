// install/hosts.ts — which host modules a consumer has installed.

import * as fs from "node:fs";
import * as path from "node:path";
import type { ModuleFlag } from "../cli.js";
import { parseJson } from "../shared/json.js";
import { getInstallManifest } from "./manifest.js";

/** Antigravity's workspace hooks file. The project may keep its own named hooks in it. */
export const ANTIGRAVITY_HOOKS_FILE = ".agents/hooks.json";

/** The named hook (top-level key) that holds bkit's entries in {@link ANTIGRAVITY_HOOKS_FILE}. */
export const ANTIGRAVITY_HOOKS_KEY = "bkit";

/** Whether the workspace hooks file holds bkit's named hook; null when it is absent or malformed. */
export function holdsAntigravityHooks(cwd: string): boolean | null {
  const file = path.join(cwd, ANTIGRAVITY_HOOKS_FILE);
  if (!fs.existsSync(file)) return null;
  const read = parseJson(fs.readFileSync(file, "utf-8"));
  if (!read.ok) return null;
  const doc: unknown = read.value;
  return typeof doc === "object" && doc !== null && Object.hasOwn(doc, ANTIGRAVITY_HOOKS_KEY);
}

/**
 * The Antigravity plugin's bkit-written paths (install/modules/antigravity.ts). Any one
 * present, or bkit's entry in the workspace hooks file, marks the host installed, so deleting
 * a single file (the manifest included) still leaves the host detected and its missing files
 * reported as drift.
 */
const ANTIGRAVITY_SENTINELS = ["plugin.json", "agents", "skills", "hooks"].map((p) =>
  path.join(".agents", "plugins", "bkit", p),
);

/**
 * Detect which host modules a consumer has installed: each host's source-rendered agents
 * directory, or for Antigravity any of its plugin files or its hook registration.
 * `bkit upgrade` re-renders only these hosts — never force-creating an opencode/cursor tree —
 * and setup tips key host-specific advice on them.
 */
export function detectInstalledHostModules(cwd: string): Set<ModuleFlag> {
  const mods = new Set<ModuleFlag>();
  if (fs.existsSync(path.join(cwd, ".claude", "agents"))) mods.add("claude");
  if (fs.existsSync(path.join(cwd, ".cursor", "agents"))) mods.add("cursor");
  if (fs.existsSync(path.join(cwd, ".opencode", "agents"))) mods.add("opencode");
  // A project's own Codex agents alone do not mark the module: a `bkit-` agent does, or an
  // empty folder.
  const codex = path.join(cwd, ".codex", "agents");
  const codexAgents =
    fs.existsSync(codex) && fs.statSync(codex).isDirectory() ? fs.readdirSync(codex) : null;
  if (codexAgents?.length === 0 || codexAgents?.some((f) => /^bkit-.*\.toml$/.test(f)))
    mods.add("codex");
  if (
    ANTIGRAVITY_SENTINELS.some((rel) => fs.existsSync(path.join(cwd, rel))) ||
    holdsAntigravityHooks(cwd) === true
  )
    mods.add("antigravity");
  return mods;
}

/**
 * Whether the manifest gives `relPath` to a host outside `installed`. Such a file is the
 * project's own: upgrade never writes it, and the drift and stale-marker checks skip it.
 */
export function isFileOfAbsentHost(relPath: string, installed: ReadonlySet<ModuleFlag>): boolean {
  const owner = getInstallManifest().find((e) => e.path === relPath)?.module;
  return owner !== undefined && owner !== "core" && !installed.has(owner);
}
