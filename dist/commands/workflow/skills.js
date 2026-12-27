// bkit skills prune — ship's skill prune: uninstall every skill `.agents/skills.md` does not list.
//
// Build's install-skills step adds feature-specific skills with the skills CLI;
// ship removes them again before merge so they never reach dev. The candidates
// are the union of `.agents/skills/` folders and `skills-lock.json` keys: a skill
// whose folder is already gone still has a lock entry, and looping over folders
// alone leaves it installed. bkit's own `bkit-*` skills are never touched.
// Pruning is housekeeping: a missing registry skips it with a warning, and a
// failed uninstall is reported; neither stops the ship.
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { COULD_NOT_RUN_EXIT_CODES } from "../../shared/package-manager.js";
import { EXIT, git, parseJson } from "../lib.js";
/** The skills.sh CLI, as `.agents/skills.md` documents it. */
export const SKILLS_CLI = ["npx", "skills"];
const REGISTRY = path.join(".agents", "skills.md");
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Listed = named in the registry as a whole word, where `-` counts as part of a name. */
export const listedIn = (registry, skill) => new RegExp(`(^|[^A-Za-z0-9-])${escapeRegExp(skill)}([^A-Za-z0-9-]|$)`, "m").test(registry);
/** Installed skills: `.agents/skills/` folders plus `skills-lock.json` keys, sorted and unique. */
export function installedSkills(top, log) {
    const names = new Set();
    const dir = path.join(top, ".agents", "skills");
    if (fs.existsSync(dir)) {
        for (const e of fs.readdirSync(dir, { withFileTypes: true }))
            if (e.isDirectory())
                names.add(e.name);
    }
    const lock = path.join(top, "skills-lock.json");
    if (fs.existsSync(lock)) {
        const skills = parseLock(fs.readFileSync(lock, "utf-8"), log).skills;
        if (skills && typeof skills === "object")
            for (const k of Object.keys(skills))
                names.add(k);
    }
    return [...names].sort();
}
function parseLock(raw, log) {
    const parsed = parseJson(raw);
    if (parsed.ok && parsed.value !== null && typeof parsed.value === "object")
        return parsed.value;
    // An unreadable lock still leaves the folders to prune; say so rather than stop the ship.
    log("skills-lock.json is not valid JSON — pruning by .agents/skills/ folders only");
    return {};
}
const PINNED_INSTALL = /^- `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/` — `[^`\s]+@[^`]+`/;
/** The pinned `- `.agents/skills/<name>/` — `owner/repo@skill`` bullets under `## Newly Installed`. */
export function pinnedInstallBullets(text) {
    const section = text.split(/^## Newly Installed\s*$/m)[1]?.split(/^## /m)[0] ?? "";
    return section.split("\n").filter((line) => PINNED_INSTALL.test(line));
}
/** `current` with every pinned bullet of `committed` that it lacks, kept under `## Newly Installed`. */
export function keepPinnedInstalls(current, committed) {
    const have = new Set(pinnedInstallBullets(current));
    const missing = pinnedInstallBullets(committed).filter((b) => !have.has(b));
    if (missing.length === 0 || !/^## Newly Installed\s*$/m.test(current))
        return current;
    return current.replace(/^## Newly Installed\s*\n([\s\S]*?)(?=^## |(?![\s\S]))/m, (_all, body) => {
        const kept = body.split("\n").filter((l) => l.trim() !== "" && !/^none\.?$/i.test(l.trim()));
        return `## Newly Installed\n\n${[...kept, ...missing].join("\n")}\n\n`;
    });
}
/** Skill slugs explicitly recorded by an earlier install step. */
export function priorBuildInstalls(text) {
    const names = new Set();
    for (const line of pinnedInstallBullets(text))
        names.add(PINNED_INSTALL.exec(line)[1]);
    return names;
}
export function readSkillsInBuild(text) {
    return new Set([
        ...text.matchAll(/^SKILL — read: `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/(?![^`]*\.{2}(?:\/|`))(?:[A-Za-z0-9._-]+\/)*[A-Za-z0-9._-]+\.md`/gm),
    ].map((m) => m[1]));
}
export function evaluateUnlistedSkills(skills, prior, read) {
    return skills.map((skill) => {
        const priorBuilds = [...(prior.get(skill) ?? [])].sort();
        const readLogs = [...(read.get(skill) ?? [])].sort();
        const reasons = [];
        if (priorBuilds.length)
            reasons.push(`installed in earlier build(s) ${priorBuilds.join(", ")}`);
        if (readLogs.length)
            reasons.push(`read in this build (${readLogs.join(", ")})`);
        return {
            skill,
            status: "installed",
            priorBuilds,
            readLogs,
            recommendation: reasons.length ? "recommend permanent" : "don't promote",
            reason: reasons.join(" and ") || "No prior installation or current build read",
        };
    });
}
function reportRows(file) {
    if (!fs.existsSync(file))
        return [];
    return fs
        .readFileSync(file, "utf-8")
        .split("\n")
        .flatMap((line) => {
        const m = /^\| *`?([A-Za-z0-9._-]+)`? *\| *(installed|pruned|failed \(still installed\)) *\| *([^|]+?) *\| *([^|]+?) *\|$/.exec(line);
        return m
            ? [
                {
                    skill: m[1],
                    status: m[2],
                    recommendation: m[3].trim(),
                    reason: m[4].trim(),
                    priorBuilds: /installed in earlier build\(s\) (.*?)(?: and read|$)/
                        .exec(m[4].trim())?.[1]
                        ?.split(", ") ?? [],
                    readLogs: /read in this build \(([^)]+)\)/.exec(m[4])?.[1]?.split(", ") ?? [],
                },
            ]
            : [];
    });
}
function writeReport(file, rows) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, [
        "## Pruned Skills",
        "",
        "<!-- prettier-ignore -->",
        "| Skill | Status | Recommendation | Reason |",
        "| --- | --- | --- | --- |",
        ...rows.map((r) => `| ${r.skill} | ${r.status} | ${r.recommendation} | ${r.reason} |`),
        ...(rows.length ? [] : ["", "None."]),
        "",
    ].join("\n"));
}
const ARTIFACT_FLAG = {
    name: "artifact",
    type: "string",
    help: "recommendation and prune outcome report",
};
export const skillsCommand = {
    noun: "skills",
    summary: "Recommend permanent skills and prune feature-specific skills before ship merges.",
    verbs: {
        recommend: {
            summary: "Record promotion recommendations for unlisted skills before pruning.",
            use: "workflow",
            flags: [
                { name: "fid", type: "string", required: true, help: "feature identifier" },
                { name: "month", type: "string", required: true, help: "plan month" },
                ARTIFACT_FLAG,
            ],
            output: {
                recommendations: "skill recommendations with priorBuilds, readLogs and reason",
                skipped: "no-registry when the registry is missing; null otherwise",
            },
            run: (ctx) => {
                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                const fid = String(ctx.flags.fid);
                const month = String(ctx.flags.month);
                const artifact = typeof ctx.flags.artifact === "string"
                    ? path.resolve(ctx.cwd, ctx.flags.artifact)
                    : undefined;
                if (!/^[A-Za-z0-9_-]+$/.test(fid) || !/^\d{6}$/.test(month)) {
                    ctx.log("Invalid feature identifier or plan month");
                    return EXIT.USAGE;
                }
                const registryFile = path.join(top, REGISTRY);
                if (!fs.existsSync(registryFile)) {
                    ctx.log(`WARNING ${REGISTRY} missing — skill prune skipped, nothing uninstalled`);
                    if (artifact !== undefined) {
                        fs.mkdirSync(path.dirname(artifact), { recursive: true });
                        fs.writeFileSync(artifact, "Skipped: .agents/skills.md missing — skill prune skipped.\n");
                    }
                    ctx.emit({ recommendations: [], skipped: "no-registry" });
                    return EXIT.OK;
                }
                const priorBuilds = new Map();
                const readLogs = new Map();
                const record = (map, skill, source) => {
                    const sources = map.get(skill) ?? new Set();
                    sources.add(source);
                    map.set(skill, sources);
                };
                const plans = path.join(top, "docs/plans");
                if (fs.existsSync(plans))
                    for (const m of fs.readdirSync(plans, { withFileTypes: true })) {
                        if (!m.isDirectory())
                            continue;
                        const logs = path.join(plans, m.name, "logs");
                        if (!fs.existsSync(logs))
                            continue;
                        for (const f of fs.readdirSync(logs, { withFileTypes: true })) {
                            if (!f.isDirectory())
                                continue;
                            const dir = path.join(logs, f.name);
                            if (f.name !== fid) {
                                const install = path.join(dir, "build-install-skills.md");
                                if (fs.existsSync(install))
                                    for (const s of priorBuildInstalls(fs.readFileSync(install, "utf-8"))) {
                                        record(priorBuilds, s, f.name);
                                    }
                            }
                            else if (m.name === month) {
                                for (const file of fs.readdirSync(dir))
                                    if (/^build-plan-.*-log\.md$/.test(file))
                                        for (const s of readSkillsInBuild(fs.readFileSync(path.join(dir, file), "utf-8"))) {
                                            record(readLogs, s, file);
                                        }
                            }
                        }
                    }
                const registry = fs.readFileSync(registryFile, "utf-8");
                const rows = new Map((artifact === undefined ? [] : reportRows(artifact)).map((r) => [r.skill, r]));
                const recommendations = evaluateUnlistedSkills(installedSkills(top, ctx.log).filter((s) => !s.startsWith("bkit-") && !listedIn(registry, s)), priorBuilds, readLogs);
                for (const r of recommendations) {
                    const old = rows.get(r.skill);
                    rows.set(r.skill, old?.status === "pruned" ? old : r);
                }
                if (artifact !== undefined)
                    writeReport(artifact, [...rows.values()]);
                ctx.emit({ recommendations, skipped: null });
                return EXIT.OK;
            },
        },
        prune: {
            summary: "Uninstall every non-bkit skill .agents/skills.md does not list (ship Step 7).",
            use: "workflow",
            flags: [ARTIFACT_FLAG],
            output: {
                removed: "skills uninstalled",
                kept: "skills left installed: listed in .agents/skills.md, or bkit's own",
                failed: "unlisted skills still installed: the CLI failed, or could not run (warned, exit 0)",
                skipped: "no-registry when .agents/skills.md is missing and nothing was pruned (warned, exit 0); null otherwise",
            },
            run: (ctx) => {
                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                const registryFile = path.join(top, REGISTRY);
                // Without the registry every skill reads as unlisted and would be uninstalled.
                if (!fs.existsSync(registryFile)) {
                    ctx.log(`WARNING ${REGISTRY} missing — skill prune skipped, nothing uninstalled`);
                    ctx.emit({ removed: [], kept: [], failed: [], skipped: "no-registry" });
                    return EXIT.OK;
                }
                const registry = fs.readFileSync(registryFile, "utf-8");
                const removed = [];
                const kept = [];
                const failed = [];
                let couldNotRun = false;
                for (const skill of installedSkills(top, ctx.log)) {
                    if (skill.startsWith("bkit-") || listedIn(registry, skill)) {
                        kept.push(skill);
                        continue;
                    }
                    if (couldNotRun) {
                        failed.push(skill);
                        continue;
                    }
                    const [cmd, ...args] = SKILLS_CLI;
                    const res = spawnSync(cmd, [...args, "remove", skill, "-y"], {
                        cwd: top,
                        encoding: "utf-8",
                        stdio: ["ignore", "pipe", "pipe"],
                    });
                    const status = res.error ? 127 : (res.status ?? 1);
                    if (status === 0) {
                        removed.push(skill);
                        continue;
                    }
                    ctx.log(`could not uninstall ${skill} (exit ${status}): ${(res.stderr ?? "").trim()}`);
                    if (COULD_NOT_RUN_EXIT_CODES.has(status))
                        couldNotRun = true;
                    failed.push(skill);
                }
                if (typeof ctx.flags.artifact === "string") {
                    const artifact = path.resolve(ctx.cwd, ctx.flags.artifact);
                    const rows = new Map(reportRows(artifact).map((r) => [r.skill, r]));
                    for (const skill of [...removed, ...failed]) {
                        const row = rows.get(skill) ?? {
                            skill,
                            status: "installed",
                            recommendation: "not evaluated",
                            reason: "no recommendation was recorded; run skills recommend before prune",
                            priorBuilds: [],
                            readLogs: [],
                        };
                        rows.set(skill, {
                            ...row,
                            status: removed.includes(skill) ? "pruned" : "failed (still installed)",
                        });
                    }
                    writeReport(artifact, [...rows.values()]);
                }
                ctx.emit({ removed, kept, failed, skipped: null });
                if (couldNotRun) {
                    ctx.log(`WARNING ${SKILLS_CLI.join(" ")} could not run — the skills in "failed" are still installed`);
                }
                else if (failed.length > 0) {
                    ctx.log(`WARNING could not uninstall ${failed.join(", ")} — still installed`);
                }
                return EXIT.OK;
            },
        },
    },
};
