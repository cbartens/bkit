// install/modules/antigravity.ts — the Google Antigravity host module. The host installs as
// a workspace PLUGIN at `.agents/plugins/bkit/`, with its hooks registered in the workspace
// file `.agents/hooks.json`.
import * as fs from "node:fs";
import * as path from "node:path";
import { ensureDir, removeHookRegistrations, writeTier2, writeTier2JsonContained, } from "../write.js";
import { ANTIGRAVITY_HOOKS_FILE } from "../hosts.js";
import { stampManagedVersion } from "../version-file.js";
import { ANTIGRAVITY_AGENTS_DIR, applyAntigravityPrompt, applyAntigravitySkill, rewritePromptFrontmatter, } from "../../render/hosts.js";
import { getCoreRoot, getSharedRoot, getWorkflowsRoot, getPromptsRoot, } from "../../shared/package-roots.js";
import { ANTIGRAVITY_CLOUD_RELPATH, cloudGuideLogNote, writeAntigravityCloudDoc, } from "../cloud-env.js";
import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
import { substituteWorkflow } from "../../render/trackers.js";
import { readInstallingVersion } from "../../shared/package-json.js";
import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
// ---------------------------------------------------------------------------
// runAntigravityModule — Google Antigravity IDE host (opt-in via --antigravity)
//
// Nullary flag, like --codex: Antigravity runs on one pinned gateway (`google`).
//
// The host installs as a workspace PLUGIN (`.agents/plugins/bkit/`) — Antigravity's own
// packaging surface (antigravity.google/docs/plugins). The plugin activates per project:
//   .agents/plugins/bkit/plugin.json              — plugin manifest (required)
//   .agents/plugins/bkit/skills/bkit-<wf>/SKILL.md — workflow entry points (skills)
//   .agents/plugins/bkit/agents/<name>.md         — subagent prompt definitions
//   .agents/plugins/bkit/hooks/                   — SessionStart + PreToolUse hook scripts
//   .agents/hooks.json                            — their registration, under the `bkit` key
//   .agents/plugins/bkit/bkit-cloud.md            — generated cloud setup guide (gitignored)
//   .agents/plugins/bkit/.env.bkit-cloud          — generated cloud keys (gitignored, 0600)
//
// The registration sits outside the plugin because `swarm` workers run the workspace file's
// hooks and not a plugin's. Registering in both files breaks ReadGuard: it runs twice per
// call and takes the first read for a repeat.
//
// Codex workflow skills live at `.agents/skills/bkit-<wf>/SKILL.md`, and this module never
// writes there.
//
// Workflow skills resolve one effective model and effort per subagent (role default from
// `.agents/plugins/bkit/agents/<name>.md`, with any explicit dispatch pin taking precedence):
// private `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`)
// applies only when the session matches both model and effort; otherwise `swarm`
// (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating
// `<model>-<effort>` in the brief) runs the subagent in a fresh context, leaving the role
// pending rather than silently falling back when `swarm` is unavailable.
//
// `.agents/plugins/` may hold consumer plugins, so every sweep here is scoped to the
// `bkit` plugin directory (and, within it, to `bkit-` prefixed entries).
// ---------------------------------------------------------------------------
/** The bkit Antigravity workspace plugin root. */
export const ANTIGRAVITY_PLUGIN_DIR = ".agents/plugins/bkit";
/** Workflow skills, one directory per workflow, each holding SKILL.md. */
export const ANTIGRAVITY_SKILLS_DIR = ".agents/plugins/bkit/skills";
/** Subagent prompt definitions. Sourced from the renderer's shared constant. */
export { ANTIGRAVITY_AGENTS_DIR };
/** Hook scripts referenced by the workspace hooks file (`ANTIGRAVITY_HOOKS_FILE`). */
export const ANTIGRAVITY_HOOKS_DIR = ".agents/plugins/bkit/hooks";
/** The plugin's own hooks file. bkit writes nothing to it and removes its own entries from it. */
export const ANTIGRAVITY_OLD_HOOKS_FILE = ".agents/plugins/bkit/hooks.json";
/** The hook scripts bkit registers. */
const ANTIGRAVITY_HOOK_SCRIPTS = [
    "bkit-gateguard.cjs",
    "bkit-guardrails.cjs",
    "bkit-readguard.cjs",
    "bkit-rules.cjs",
];
/** Take bkit's entries out of the plugin's own hooks file (`removeHookRegistrations`). */
export function removeOldAntigravityHooks(cwd, dryRun) {
    return removeHookRegistrations(path.join(cwd, ANTIGRAVITY_OLD_HOOKS_FILE), ANTIGRAVITY_HOOK_SCRIPTS, dryRun);
}
/**
 * Migration (`docs/migrations.md`): drop the registration an earlier release left in the
 * plugin's own hooks file. Runs after the workspace hooks file is written, so a run that
 * stops early leaves the guards registered.
 */
export function migrateAntigravityHooks(dryRun, ws, logPrefix) {
    const outcome = removeOldAntigravityHooks("", dryRun);
    if (outcome === null)
        return;
    const deleted = outcome === "deleted";
    ws.writes.push({ path: ANTIGRAVITY_OLD_HOOKS_FILE, action: deleted ? "write" : "update" });
    const verb = deleted
        ? `${dryRun ? "would delete" : "deleted"} ${ANTIGRAVITY_OLD_HOOKS_FILE}`
        : `${dryRun ? "would remove" : "removed"} bkit's entries from ${ANTIGRAVITY_OLD_HOOKS_FILE}`;
    console.log(`${logPrefix} ${dryRun ? "[dry-run] " : ""}antigravity: ${verb}, because bkit's hooks are in ${ANTIGRAVITY_HOOKS_FILE}`);
}
/**
 * Convert a workflow orchestrator into an Antigravity SKILL.md. Tracker-conditional
 * blocks are resolved first, exactly as for the other hosts' command mirrors.
 */
export function applyAntigravityWorkflowSkill(content, skillName, issueTracker) {
    return applyAntigravitySkill(substituteWorkflow(content, issueTracker).output, skillName);
}
/**
 * Render the plugin's subagent prompts and workflow skills. Extracted so `bkit upgrade`
 * re-renders them identically — bkit-owned output, force-overwritten.
 */
export function renderAntigravityAgentsSkills(ctx) {
    const { dryRun, effortMap, logPrefix } = ctx;
    const tag = dryRun ? "[dry-run] " : "";
    const issueTracker = ctx.issueTracker ?? DEFAULT_ISSUE_TRACKER;
    const version = ctx.version ?? readInstallingVersion();
    const written = [];
    const modelLookup = ctx.antigravityModelLookup;
    if (!modelLookup) {
        throw new Error("renderAntigravityAgentsSkills: ctx.antigravityModelLookup is required");
    }
    // --- Prompts: markdown+frontmatter -> .agents/plugins/bkit/agents/<name>.md ---
    {
        const src = getPromptsRoot();
        const dest = ANTIGRAVITY_AGENTS_DIR;
        if (!dryRun)
            ensureDir(dest);
        const files = listMdFiles(src, BKIT_PREFIX);
        const sourceSet = new Set(files);
        for (const f of files) {
            const transform = (c) => stampManagedVersion(applyAntigravityPrompt(substituteWorkflow(c, issueTracker).output, modelLookup, effortMap), version);
            if (installFile(path.join(src, f), path.join(dest, f), transform, dryRun)) {
                const rel = path.join(dest, f);
                console.log(`${logPrefix} ${tag}write: ${rel}`);
                trackMirrorWrite(ctx, rel, written);
            }
        }
        if (ctx.raisedSubagents?.length) {
            const raisedEfforts = ctx.raisedEffortByHost?.antigravity ?? ctx.raisedEffortLookup;
            for (const spec of ctx.raisedSubagents) {
                const baseFile = `${spec.base}.md`;
                const raisedFile = `${spec.raised}.md`;
                sourceSet.add(raisedFile);
                const raisedEffort = raisedEfforts?.get(spec.raised);
                const transform = (c) => {
                    const resolved = substituteWorkflow(c, issueTracker).output;
                    const rewritten = rewritePromptFrontmatter(resolved, {
                        name: spec.raised,
                        ...(raisedEffort !== undefined ? { effort: raisedEffort } : {}),
                    });
                    return stampManagedVersion(applyAntigravityPrompt(rewritten, modelLookup, effortMap), version);
                };
                if (installFile(path.join(src, baseFile), path.join(dest, raisedFile), transform, dryRun)) {
                    const rel = path.join(dest, raisedFile);
                    console.log(`${logPrefix} ${tag}write: ${rel}`);
                    trackMirrorWrite(ctx, rel, written);
                }
            }
        }
        // Orphan sweep is bkit-prefix scoped — the plugin's agents/ is bkit-owned, so every
        // bkit-* entry counts, whatever its extension.
        for (const f of removeOrphans(dest, sourceSet, dryRun, BKIT_PREFIX, { extension: "" })) {
            const rel = path.join(dest, f);
            console.log(`${logPrefix} ${tag}delete orphan: ${rel}`);
            trackMirrorWrite(ctx, rel, written);
        }
    }
    // --- Workflow skills: one directory per workflow, each holding SKILL.md ---
    {
        const src = getWorkflowsRoot();
        const files = listMdFiles(src, BKIT_PREFIX);
        const sourceStems = new Set(files.map((f) => f.replace(/\.md$/, "")));
        if (!dryRun && files.length > 0)
            ensureDir(ANTIGRAVITY_SKILLS_DIR);
        for (const f of files) {
            const stem = f.replace(/\.md$/, "");
            const dest = path.join(ANTIGRAVITY_SKILLS_DIR, stem, "SKILL.md");
            if (!dryRun)
                ensureDir(path.dirname(dest));
            const transform = (c) => stampManagedVersion(applyAntigravityWorkflowSkill(c, stem, issueTracker), version);
            if (installFile(path.join(src, f), dest, transform, dryRun)) {
                console.log(`${logPrefix} ${tag}write: ${dest}`);
                trackMirrorWrite(ctx, dest, written);
            }
        }
        // Prefix-scoped sweep inside the bkit plugin's skills/.
        const orphans = removeOrphans(ANTIGRAVITY_SKILLS_DIR, sourceStems, dryRun, BKIT_PREFIX, {
            wholeFolders: true,
        });
        for (const d of orphans) {
            const rel = path.join(ANTIGRAVITY_SKILLS_DIR, d);
            console.log(`${logPrefix} ${tag}delete orphan: ${rel}`);
            trackMirrorWrite(ctx, rel, written);
        }
    }
    return written;
}
export function runAntigravityModule(ctx) {
    const { dryRun, advisories, ws, logPrefix } = ctx;
    const tag = dryRun ? "[dry-run] " : "";
    renderAntigravityAgentsSkills(ctx);
    const pluginShared = path.join(getSharedRoot(), ".agents", "plugins", "bkit");
    const pluginHooksSrc = path.join(getCoreRoot(), ".agents", "plugins", "bkit", "hooks");
    // --- plugin.json — Tier-2 json (deep-contained), the required plugin manifest ---
    {
        const jsonSrc = path.join(pluginShared, "plugin.json");
        const jsonDst = path.join(ANTIGRAVITY_PLUGIN_DIR, "plugin.json");
        if (fs.existsSync(jsonSrc)) {
            if (!dryRun)
                ensureDir(path.dirname(jsonDst));
            const prevLen = ws.writes.length;
            writeTier2JsonContained(jsonSrc, jsonDst, dryRun, ws, advisories);
            if (ws.writes.length > prevLen)
                console.log(`${logPrefix} ${tag}antigravity: ${jsonDst}`);
        }
    }
    // Root GEMINI.md — Antigravity workspace-rule redirect to .agents/rules.md. A ROOT file
    // (not under .agents/), so the plugin walk does not cover it. Tier-2 markered-text
    // (writeTier2 html-comment), exact twin of the claude module's CLAUDE.md.
    {
        const src = path.join(getSharedRoot(), "GEMINI.md");
        const dst = "GEMINI.md";
        if (fs.existsSync(src)) {
            const prevLen = ws.writes.length;
            writeTier2(src, dst, ctx.tokens, "html-comment", dryRun, ws);
            if (ws.writes.length > prevLen)
                console.log(`${logPrefix} ${tag}antigravity: ${dst}`);
        }
    }
    // --- workspace hooks.json — Tier-2 deep-contained (the project may add its own named hooks) ---
    {
        const jsonSrc = path.join(getSharedRoot(), ANTIGRAVITY_HOOKS_FILE);
        const jsonDst = ANTIGRAVITY_HOOKS_FILE;
        if (fs.existsSync(jsonSrc)) {
            if (!dryRun)
                ensureDir(path.dirname(jsonDst));
            const prevLen = ws.writes.length;
            writeTier2JsonContained(jsonSrc, jsonDst, dryRun, ws, advisories);
            if (ws.writes.length > prevLen)
                console.log(`${logPrefix} ${tag}antigravity: ${jsonDst}`);
        }
    }
    migrateAntigravityHooks(dryRun, ws, logPrefix);
    // --- bkit-gateguard.cjs / bkit-readguard.cjs / bkit-rules.cjs — Tier-2 markered-text,
    // twins of the Claude/Codex hooks ---
    for (const hook of ["bkit-gateguard.cjs", "bkit-readguard.cjs", "bkit-rules.cjs"]) {
        const hookSrc = path.join(pluginHooksSrc, hook);
        const hookDst = path.join(ANTIGRAVITY_HOOKS_DIR, hook);
        if (fs.existsSync(hookSrc)) {
            if (!dryRun)
                ensureDir(path.dirname(hookDst));
            const prevLen = ws.writes.length;
            writeTier2(hookSrc, hookDst, ctx.tokens, "slash-comment", dryRun, ws);
            if (ws.writes.length > prevLen)
                console.log(`${logPrefix} ${tag}antigravity: ${hookDst}`);
        }
    }
    // --- bkit-guardrails.cjs — Tier-2 markered-text, twin of the Cursor/Codex hook ---
    // Registered on matcher `view_file|read_file|run_command` in hooks.json above. Same decision
    // engine as the other hosts (shell tiers; read tiers shared with Cursor); the deny tier blocks
    // for real.
    {
        const railSrc = path.join(pluginHooksSrc, "bkit-guardrails.cjs");
        const railDst = path.join(ANTIGRAVITY_HOOKS_DIR, "bkit-guardrails.cjs");
        if (fs.existsSync(railSrc)) {
            if (!dryRun)
                ensureDir(path.dirname(railDst));
            const prevLen = ws.writes.length;
            writeTier2(railSrc, railDst, ctx.tokens, "slash-comment", dryRun, ws);
            if (ws.writes.length > prevLen)
                console.log(`${logPrefix} ${tag}antigravity: ${railDst}`);
        }
    }
    // Generated Remote Agents setup guide and its keys file: twins of the Claude pair
    // (runClaudeModule), under the same rules.
    if (!dryRun && writeAntigravityCloudDoc(process.cwd(), ctx.tokens)) {
        console.log(`${logPrefix} ${tag}antigravity: ${ANTIGRAVITY_CLOUD_RELPATH} (generated — ${cloudGuideLogNote("antigravity")})`);
    }
    advisories.push({
        id: "antigravity-setup",
        severity: "advisory",
        detect: "antigravity host installed as a workspace plugin (.agents/plugins/bkit/: plugin.json + skills/bkit-* + agents/ + hooks/), with its hooks registered in .agents/hooks.json.",
        action: "Three things that differ from the other hosts:\n" +
            "1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).\n" +
            '2. Workflow skills resolve one effective `model` and `effort` per subagent (reading `.agents/plugins/bkit/agents/<name>.md` and honoring any explicit dispatch pin) and spawn in fresh contexts: `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief) whenever model or effort differs (leaving the role pending if `swarm` is unavailable, never silently falling back).\n' +
            "3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from the `bkit` entry of `.agents/hooks.json`; your own named hooks in that file stay. See .bkit/providers.md.",
    });
    // Both hosts installed: Antigravity's skill selector lists TWO sets of bkit-* skills.
    // Codex does not merge same-named skills; Antigravity lists both. Warn which to pick.
    const codexPresent = ctx.installedModules?.has("codex") ??
        fs.existsSync(path.join(process.cwd(), ".codex", "agents"));
    if (codexPresent) {
        advisories.push({
            id: "antigravity-codex-skill-overlap",
            severity: "advisory",
            detect: "Codex and Antigravity are both installed — Antigravity's skill selector now lists BOTH the Codex workflow skills (`.agents/skills/bkit-<wf>/SKILL.md`) and the Antigravity plugin skills (`.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md`).",
            action: "In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, `swarm`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.",
        });
    }
}
