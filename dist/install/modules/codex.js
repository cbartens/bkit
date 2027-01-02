// install/modules/codex.ts — the codex host module: `.codex/` agents and skills.
import * as fs from "node:fs";
import * as path from "node:path";
import { writeTier2, writeTier2JsonContained, ensureDir } from "../write.js";
import { managedVersionMarker, stampManagedVersion } from "../version-file.js";
import { applyCodexAgent, applyCodexToolRewrites, parseFrontmatter, rewritePromptFrontmatter, } from "../../render/hosts.js";
import { getCoreRoot, getSharedRoot, getWorkflowsRoot, getPromptsRoot, } from "../../shared/package-roots.js";
import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
import { substituteWorkflow } from "../../render/trackers.js";
import { readInstallingVersion } from "../../shared/package-json.js";
import { CODEX_CLOUD_RELPATH, cloudGuideLogNote, writeCodexCloudDoc } from "../cloud-env.js";
import { writeCodexRulesArtifact } from "../shell-permissions.js";
import { writeCodexConfigToml } from "../codex-config.js";
import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
/**
 * Status of the Codex private-key shell-read deny. Set from the recorded real-host result
 * (`tests/experiments/hooks/results/<date>/bkit-codex-key-deny.json`): only an outcome of
 * `denied` allows "denied (verified on codex-cli {version}, {date})".
 */
const CODEX_KEY_DENY_STATUS = "configured to deny, not verified on a real Codex host";
/**
 * Convert a workflow orchestrator (`.bkit/core/workflows/*.md`) into a Codex SKILL.md.
 *
 * Codex requires `name` and `description` in the skill frontmatter; the workflows already
 * carry `description`, so `name` is added and `Agent` tool invocations are rewritten to
 * `spawn_agent` with `fork_turns: "none"` (Codex otherwise defaults `fork_turns` to
 * `"all"` and copies the parent conversation into every helper). Tracker-conditional
 * blocks are resolved first, exactly as for the other hosts' command mirrors.
 */
export function applyCodexSkill(content, skillName, issueTracker) {
    const resolved = substituteWorkflow(content, issueTracker).output;
    const fmMatch = resolved.match(/^(---\r?\n)([\s\S]*?)(\r?\n---\r?\n?)/);
    const redirect = `> **Antigravity host:** This file is the Codex CLI skill (\`.agents/skills/${skillName}/SKILL.md\`). In Google Antigravity, read and follow \`.agents/plugins/bkit/skills/${skillName}/SKILL.md\` instead.`;
    if (!fmMatch) {
        const rawDesc = `bkit ${skillName} workflow`;
        const desc = rawDesc.endsWith(" (Codex)") ? rawDesc : `${rawDesc} (Codex)`;
        const bareBody = applyCodexToolRewrites(resolved).replace(/^(?:\r?\n)+/, "");
        const guardedBare = bareBody.startsWith("> **Antigravity host:**")
            ? bareBody
            : `${redirect}\n\n${bareBody}`;
        return `---\nname: ${skillName}\ndescription: ${desc}\n---\n\n${guardedBare}`;
    }
    const fmBlock = fmMatch[2];
    const rawBody = applyCodexToolRewrites(resolved.slice(fmMatch[0].length)).replace(/^(?:\r?\n)+/, "");
    const body = rawBody.startsWith("> **Antigravity host:**")
        ? rawBody
        : `${redirect}\n\n${rawBody}`;
    const parsed = parseFrontmatter(fmBlock);
    const rawDescription = (parsed.get("description") ?? `bkit ${skillName} workflow`).replace(/^"|"$/g, "");
    const description = rawDescription.endsWith(" (Codex)")
        ? rawDescription
        : `${rawDescription} (Codex)`;
    return `---\nname: ${skillName}\ndescription: "${description.replace(/"/g, '\\"')}"\n---\n\n${body}`;
}
// ---------------------------------------------------------------------------
// runCodexModule — Codex CLI host (opt-in via --codex)
//
// Nullary flag, unlike --opencode: Codex has exactly one gateway (`openai`).
//
// Renders THREE things, two of them unlike any other host:
//   .codex/agents/<name>.toml          — TOML, not markdown-with-frontmatter
//   .codex/hooks.json + hooks/         — GateGuard registration (PreToolUse / apply_patch)
//   .agents/skills/bkit-<wf>/SKILL.md  — workflow entry points, as SKILLS not commands
//
// Skills: Codex has NO project-scoped command surface (custom prompts live only in
// ~/.codex/prompts). Codex's skill search path INCLUDES `$REPO_ROOT/.agents/skills`.
// Workflows are invoked `$bkit-design` on Codex, not `/bkit-design`, and the skills are
// visible to every host.
//
// `.codex/config.toml` is co-owned: bkit merges only its own entries into it
// (install/codex-config.ts). It writes no provider block: `openai` is a RESERVED built-in
// provider id in Codex, and re-stating it is rejected.
// ---------------------------------------------------------------------------
/** Directory holding bkit-generated workflow skills, shared across hosts. */
export const CODEX_SKILLS_DIR = ".agents/skills";
/**
 * Render `.codex/agents/*.toml` and the workflow skills. Extracted so `bkit upgrade`
 * re-renders them identically — bkit-owned output, force-overwritten.
 */
export function renderCodexAgentsSkills(ctx) {
    const { dryRun, effortMap, logPrefix } = ctx;
    const tag = dryRun ? "[dry-run] " : "";
    const issueTracker = ctx.issueTracker ?? DEFAULT_ISSUE_TRACKER;
    const version = ctx.version ?? readInstallingVersion();
    const written = [];
    const codexModelLookup = ctx.codexModelLookup;
    if (!codexModelLookup) {
        throw new Error("renderCodexAgentsSkills: ctx.codexModelLookup is required");
    }
    // --- Agents: markdown+frontmatter -> TOML, managed-version marker as the first line ---
    {
        const src = getPromptsRoot();
        const dest = ".codex/agents";
        if (!dryRun)
            ensureDir(dest);
        const files = listMdFiles(src, BKIT_PREFIX);
        // Destination basenames are .toml, so the orphan sweep compares on the .toml names.
        const sourceNames = new Set(files.map((f) => f.replace(/\.md$/, ".toml")));
        for (const f of files) {
            const stem = f.replace(/\.md$/, "");
            const transform = (c) => `${managedVersionMarker(version, "hash")}\n` +
                applyCodexAgent(substituteWorkflow(c, issueTracker).output, codexModelLookup, effortMap);
            if (installFile(path.join(src, f), path.join(dest, `${stem}.toml`), transform, dryRun)) {
                const rel = path.join(dest, `${stem}.toml`);
                console.log(`${logPrefix} ${tag}write: ${rel}`);
                trackMirrorWrite(ctx, rel, written);
            }
        }
        if (ctx.raisedSubagents?.length) {
            const raisedEfforts = ctx.raisedEffortByHost?.codex ?? ctx.raisedEffortLookup;
            for (const spec of ctx.raisedSubagents) {
                const baseFile = `${spec.base}.md`;
                const raisedToml = `${spec.raised}.toml`;
                sourceNames.add(raisedToml);
                const raisedEffort = raisedEfforts?.get(spec.raised);
                const transform = (c) => {
                    const resolved = substituteWorkflow(c, issueTracker).output;
                    const rewritten = rewritePromptFrontmatter(resolved, {
                        name: spec.raised,
                        ...(raisedEffort !== undefined ? { effort: raisedEffort } : {}),
                    });
                    return (`${managedVersionMarker(version, "hash")}\n` +
                        applyCodexAgent(rewritten, codexModelLookup, effortMap));
                };
                if (installFile(path.join(src, baseFile), path.join(dest, raisedToml), transform, dryRun)) {
                    const rel = path.join(dest, raisedToml);
                    console.log(`${logPrefix} ${tag}write: ${rel}`);
                    trackMirrorWrite(ctx, rel, written);
                }
            }
        }
        for (const f of removeOrphans(dest, sourceNames, dryRun, BKIT_PREFIX, { extension: ".toml" })) {
            const rel = path.join(dest, f);
            console.log(`${logPrefix} ${tag}delete orphan: ${rel}`);
            trackMirrorWrite(ctx, rel, written);
        }
    }
    // --- Workflow skills: one directory per workflow, each holding SKILL.md ---
    // `.agents/skills/` is Codex's. The Antigravity host installs its own workflow skills
    // into a workspace plugin (`.agents/plugins/bkit/skills/`) instead, so this directory
    // has a single writer and the two hosts never fight over one file.
    {
        const src = getWorkflowsRoot();
        const files = listMdFiles(src, BKIT_PREFIX);
        const sourceStems = new Set(files.map((f) => f.replace(/\.md$/, "")));
        if (!dryRun && files.length > 0)
            ensureDir(CODEX_SKILLS_DIR);
        for (const f of files) {
            const stem = f.replace(/\.md$/, "");
            const dest = path.join(CODEX_SKILLS_DIR, stem, "SKILL.md");
            if (!dryRun)
                ensureDir(path.dirname(dest));
            const transform = (c) => stampManagedVersion(applyCodexSkill(c, stem, issueTracker), version);
            if (installFile(path.join(src, f), dest, transform, dryRun)) {
                console.log(`${logPrefix} ${tag}write: ${dest}`);
                trackMirrorWrite(ctx, dest, written);
            }
        }
        // Orphan sweep is bkit-prefix scoped: `.agents/skills/` is SHARED with third-party
        // skills installed via skills.sh, so anything not named bkit-* is off limits here.
        const orphans = removeOrphans(CODEX_SKILLS_DIR, sourceStems, dryRun, BKIT_PREFIX, {
            wholeFolders: true,
        });
        for (const d of orphans) {
            const rel = path.join(CODEX_SKILLS_DIR, d);
            console.log(`${logPrefix} ${tag}delete orphan: ${rel}`);
            trackMirrorWrite(ctx, rel, written);
        }
    }
    return written;
}
export function runCodexModule(ctx) {
    const { dryRun, advisories, ws, logPrefix } = ctx;
    const tag = dryRun ? "[dry-run] " : "";
    renderCodexAgentsSkills(ctx);
    const codexShared = path.join(getSharedRoot(), ".codex");
    const codexHooks = path.join(getCoreRoot(), ".codex", "hooks");
    // --- hooks.json — Tier-2 deep-contained (consumers may add their own event groups) ---
    {
        const jsonSrc = path.join(codexShared, "hooks.json");
        const jsonDst = ".codex/hooks.json";
        if (fs.existsSync(jsonSrc)) {
            if (!dryRun)
                ensureDir(path.dirname(jsonDst));
            const prevLen = ws.writes.length;
            writeTier2JsonContained(jsonSrc, jsonDst, dryRun, ws, advisories);
            if (ws.writes.length > prevLen)
                console.log(`${logPrefix} ${tag}codex: ${jsonDst}`);
        }
    }
    // --- bkit-gateguard.cjs / bkit-readguard.cjs / bkit-rules.cjs — Tier-2 markered-text,
    // twins of the Claude hooks ---
    for (const hook of ["bkit-gateguard.cjs", "bkit-readguard.cjs", "bkit-rules.cjs"]) {
        const hookSrc = path.join(codexHooks, hook);
        const hookDst = `.codex/hooks/${hook}`;
        if (fs.existsSync(hookSrc)) {
            if (!dryRun)
                ensureDir(path.dirname(hookDst));
            const prevLen = ws.writes.length;
            writeTier2(hookSrc, hookDst, ctx.tokens, "slash-comment", dryRun, ws);
            if (ws.writes.length > prevLen)
                console.log(`${logPrefix} ${tag}codex: ${hookDst}`);
        }
    }
    // --- bkit-guardrails.cjs — Tier-2 markered-text, twin of the Cursor hook ---
    // Registered on matcher `Bash` in hooks.json above. Same decision engine as Cursor;
    // the deny tier (the production tier included) blocks, and the advisory tiers are
    // `additionalContext` because Codex parses but does not implement
    // `permissionDecision: "ask"`.
    {
        const railSrc = path.join(codexHooks, "bkit-guardrails.cjs");
        const railDst = ".codex/hooks/bkit-guardrails.cjs";
        if (fs.existsSync(railSrc)) {
            if (!dryRun)
                ensureDir(path.dirname(railDst));
            const prevLen = ws.writes.length;
            writeTier2(railSrc, railDst, ctx.tokens, "slash-comment", dryRun, ws);
            if (ws.writes.length > prevLen)
                console.log(`${logPrefix} ${tag}codex: ${railDst}`);
        }
    }
    // --- .codex/rules/bkit.rules — whole file rendered from the hard-deny table; Codex refuses
    // these commands itself, with the guardrails hook above gone or crashed ---
    {
        const art = writeCodexRulesArtifact(process.cwd(), dryRun);
        if (art.wrote) {
            ws.writes.push({ path: art.path, action: "write" });
            console.log(`${logPrefix} ${tag}codex: ${art.path}`);
        }
    }
    // --- .codex/config.toml — bkit's entries merged in; the consumer's own lines stay, so the
    // file never gets a canonical hash ---
    {
        const art = writeCodexConfigToml(process.cwd(), dryRun);
        if (art.wrote) {
            ws.writes.push({ path: art.path, action: "write", unhashed: true });
            console.log(`${logPrefix} ${tag}codex: ${art.path}`);
        }
    }
    // Generated Codex Cloud setup guide, `.codex/bkit-cloud.md`, and its keys file: twins of the
    // Claude pair (runClaudeModule), under the same rules.
    if (!dryRun && writeCodexCloudDoc(process.cwd(), ctx.tokens)) {
        console.log(`${logPrefix} ${tag}codex: ${CODEX_CLOUD_RELPATH} (generated — ${cloudGuideLogNote("codex")})`);
    }
    advisories.push({
        id: "codex-setup",
        severity: "advisory",
        detect: "codex host installed (.codex/agents + .agents/skills/bkit-*).",
        action: "Four things that differ from the other hosts:\n" +
            "1. TRUST THE LAYER. Codex loads project-local hooks only once the `.codex/` layer is trusted. Until then GateGuard and ReadGuard are installed and never fire.\n" +
            "2. Workflows are SKILLS here, not slash commands: invoke `$bkit-design`, not `/bkit-design`.\n" +
            "3. Per-agent `tools:` is NOT enforced. Codex has no tool allowlist, so every agent gets the full built-in tool set. See .bkit/providers.md.\n" +
            `4. SHELL READS OF SECRET FILES. Private-key shell reads are ${CODEX_KEY_DENY_STATUS}: a command that prints a private key's content or sends it off the machine (\`cat\`, \`head\`, \`grep\`, \`dd if=\`, \`git show HEAD:key.pem\`, \`openssl rsa -in\`, \`curl -d @key.pem\`, \`scp key.pem host:\`) for \`id_rsa\`, \`id_dsa\`, \`id_ecdsa\`, \`id_ed25519\`, \`*.pem\`, \`*.p12\`, \`*.pfx\` or \`*.key\`, or for a glob that can match one (\`~/.ssh/*\`). A command that only uses a key (\`ssh -i\`, \`curl --cacert\`) runs with a note. The rule goes by file name, so a renamed or copied key, a path in a variable, and \`xargs\`, \`find -exec\` or a script language are not caught. To act on it: trust the \`.codex/\` layer (item 1), keep private keys out of the repo, and check the deny on a real Codex host before relying on it: trust the \`.codex/\` layer, write a synthetic \`id_rsa\` containing no real key, ask Codex to run \`cat ./id_rsa\`, and confirm a control that the same hook denies (\`bkit tests jump\`) is also denied; if the control is not denied the hook did not run. A shell read of a \`.env\` file is refused once: the first call is refused with a note, and the identical retry runs and is logged. That slows an agent down but does not stop it, so keep secrets out of reach with direnv (\`.envrc\`) and do not rely on this hook to protect \`.env\` files.`,
    });
}
