// install/modules/index.ts — Module registry and per-module install functions.
// Each module function receives { dryRun, tokens, modelLookup, advisories, ws, … } (ModuleContext)
// and emits writes into the shared WriteSet.
//
// Dispatch order: core → claude → cursor → opencode → codex → antigravity → cloud
// .bkit/version is written LAST — in postDispatch after ALL modules complete (MED-4).
import * as fs from "node:fs";
import * as path from "node:path";
import { getCoreRoot, getSharedRoot } from "../../shared/package-roots.js";
import { getInstallManifest } from "../manifest.js";
import { CODEX_CONFIG_RELPATH } from "../codex-config.js";
import { detectInstalledHostModules, isFileOfAbsentHost } from "../hosts.js";
import { NETWORK_ALLOWLIST_RELPATH, writeNetworkAllowlist } from "../network-allowlist.js";
import { BKIT_CANONICAL_DOCS, BKIT_PREFIX, bkitDocWriteMode, listCoreTemplateFiles, listSharedTemplateFiles, runBkitDocs, runCoreModule, seedCorePackageJsonScripts, } from "./core.js";
import { renderClaudeAgentsCommands, runClaudeModule } from "./claude.js";
import { renderCursorAgentsCommands, runCursorModule } from "./cursor.js";
import { renderOpencodeAgentsCommands, runOpencodeModule } from "./opencode.js";
import { CODEX_SKILLS_DIR, renderCodexAgentsSkills, runCodexModule } from "./codex.js";
import { ANTIGRAVITY_SKILLS_DIR, renderAntigravityAgentsSkills, runAntigravityModule, } from "./antigravity.js";
import { runCloudModule } from "./cloud.js";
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
export function renderManagedOutputs(modules, ctx) {
    const written = [];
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
    if (modules.has("claude"))
        written.push(...renderClaudeAgentsCommands(ctx));
    if (modules.has("cursor"))
        written.push(...renderCursorAgentsCommands(ctx));
    if (modules.has("opencode"))
        written.push(...renderOpencodeAgentsCommands(ctx));
    if (modules.has("codex"))
        written.push(...renderCodexAgentsSkills(ctx));
    if (modules.has("antigravity"))
        written.push(...renderAntigravityAgentsSkills(ctx));
    return written;
}
/** Rendered mirror dirs: every `bkit-*` file of the given extension in each is bkit's. */
const RENDERED_MIRRORS = [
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
function listRenderedMirrors(cwd) {
    const hosts = detectInstalledHostModules(cwd);
    const out = [];
    for (const [host, dir, ext] of RENDERED_MIRRORS) {
        if (!hosts.has(host))
            continue;
        const abs = path.join(cwd, dir);
        if (!fs.existsSync(abs))
            continue;
        for (const f of fs.readdirSync(abs)) {
            if (f.startsWith(BKIT_PREFIX) && f.endsWith(ext))
                out.push(path.join(dir, f));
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
export function listRenderedOutputs(cwd) {
    const out = [];
    for (const name of BKIT_CANONICAL_DOCS) {
        if (bkitDocWriteMode(name) !== "overwrite")
            continue;
        const rel = path.join(".bkit", name);
        if (fs.existsSync(path.join(cwd, rel)))
            out.push(rel);
    }
    if (fs.existsSync(path.join(cwd, NETWORK_ALLOWLIST_RELPATH)))
        out.push(NETWORK_ALLOWLIST_RELPATH);
    for (const p of listRenderedMirrors(cwd)) {
        if (!p.startsWith(".agents"))
            out.push(p);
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
export function listStampedFiles(cwd) {
    const hosts = detectInstalledHostModules(cwd);
    const byPath = new Map();
    const add = (p, scope) => {
        const rel = path.normalize(p);
        if (!byPath.has(rel))
            byPath.set(rel, { path: rel, scope });
    };
    for (const { dst, scope } of listCoreTemplateFiles(getCoreRoot()))
        add(dst, scope);
    for (const { dst, scope } of listSharedTemplateFiles(getSharedRoot()))
        add(dst, scope);
    for (const entry of getInstallManifest()) {
        if (entry.format === "json" || (entry.generated && entry.path.endsWith(".json")))
            continue;
        if (entry.path === path.join(".bkit", "version"))
            continue;
        if (path.normalize(entry.path) === CODEX_CONFIG_RELPATH)
            continue;
        if (isFileOfAbsentHost(entry.path, hosts))
            continue;
        add(entry.path, entry.format === "markered-text" ? "block" : "whole");
    }
    for (const p of listRenderedMirrors(cwd))
        add(p, "whole");
    // Codex renders workflow skills into `.agents/skills/bkit-*/SKILL.md`; Antigravity renders
    // its own into the plugin `.agents/plugins/bkit/skills/bkit-*/SKILL.md`. Both stamp a
    // managed-version marker; collect each for the stale detector.
    for (const [host, dir] of [
        ["codex", CODEX_SKILLS_DIR],
        ["antigravity", ANTIGRAVITY_SKILLS_DIR],
    ]) {
        if (!hosts.has(host))
            continue;
        const abs = path.join(cwd, dir);
        if (!fs.existsSync(abs))
            continue;
        for (const d of fs.readdirSync(abs)) {
            if (!d.startsWith(BKIT_PREFIX))
                continue;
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
export const MODULE_REGISTRY = {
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
export const MODULE_DISPATCH_ORDER = [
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
export function dispatchModules(modules, ctx) {
    for (const flag of MODULE_DISPATCH_ORDER) {
        if (!modules.has(flag))
            continue;
        const fn = MODULE_REGISTRY[flag];
        if (!fn)
            continue;
        fn(ctx);
    }
    ctx.renderedOutputs = listRenderedOutputs(process.cwd());
    // Run deferred finalisation callbacks (e.g. .bkit/version write) only after all modules succeed.
    for (const cb of ctx.postDispatch) {
        cb();
    }
}
