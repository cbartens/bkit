// shared/settings.ts — the consumer's `package.json` `bkit` settings.
//
// One reader, one set of defaults, so no command hard-codes a CI workflow name,
// a check name, or an app folder.
import { DEFAULT_CLOUD_AGENTS, DEFAULT_ISSUE_TRACKER, parseCloudAgents, parseIssueTracker, } from "../install/manifest.js";
import { isOpencodeProvider } from "../render/models.js";
import { DEP_UPDATERS } from "./dep-updater.js";
import { readPackageJson } from "./package-json.js";
const BOARD_URL = /^https:\/\/github\.com\/(orgs|users)\/([^/?#\s]+)\/projects\/([1-9][0-9]*)(?:[/?#].*)?$/;
/** The board a `https://github.com/{orgs|users}/<login>/projects/<n>[/views/…]` URL names; null otherwise. */
export function parseGithubBoardUrl(url) {
    const m = BOARD_URL.exec(url.trim());
    if (!m)
        return null;
    return { ownerType: m[1] === "orgs" ? "org" : "user", owner: m[2], number: Number(m[3]) };
}
/** Every point a workflow can stop and ask the owner at, as `<workflow>.<point>`. */
export const ASK_POINTS = [
    "design.grill",
    "build.plan",
    "build.verify",
    "build.holistic",
    "build.challenge",
    "build.tests",
    "debug.fix",
    "debug.soak",
    "ship.merge",
];
/**
 * The build pause questions a manager may answer, by `From`, as the `ask:` points they sit under
 * in the managed-run authority table (Group 2). A bare string holds for every `From`.
 */
export const MANAGER_ANSWER_POINTS = {
    PLAN_REVIEW: "build.plan",
    VERIFY_GAPS: { verify: "build.verify", holistic: "build.holistic" },
    TESTS_LOOP: "build.tests",
    CHALLENGE: "build.challenge",
};
/** The build pause questions only the owner may answer, with the authority table row (Group 4) each sits under. */
export const OWNER_ONLY_QUESTIONS = {
    CHECK_HARM: "workflow:build.check-harm",
    UNSETTLED: "workflow:build.unsettled",
    UNPROVEN: "workflow:build.test-exception",
    CHANGED_TESTS: "workflow:build.test-exception",
};
/** Conditional Group 2 build pause authority points unlocked only when live engine proof checks pass. */
export const MANAGER_CONDITIONAL_POINTS = {
    UNPROVEN: "workflow:build.test-proof-equivalent",
};
/** Points where an orchestrator settles open questions by `Decision order` before close. */
export const SETTLE_POINTS = ["design.questions", "plan.questions"];
/** Workflows that carry a `bkit.workflows.<workflow>.escalate` manager-unstick cap. */
export const ESCALATE_WORKFLOWS = ["design", "plan", "build", "debug", "ship"];
/** Seeded install/upgrade values for `bkit.workflows.<workflow>.escalate` (never a runtime fallback). */
export const SEEDED_ESCALATE_DEFAULTS = {
    design: { ask: true, maxEscalate: 3 },
    plan: { ask: true, maxEscalate: 3 },
    build: { ask: true, maxEscalate: 3 },
    debug: { ask: true, maxEscalate: 3 },
    ship: { ask: true, maxEscalate: 3 },
};
/** Whether `point` is the ask-only plan-review point. */
export const isPlanAskPoint = (point) => point === "build.plan";
/** The limit key a loop point's block holds. */
export const limitKey = (point) => point === "design.grill" ? "maxTurns" : "maxAttempts";
/** Minimum accepted `bkit.providers.autoCompactWindow` token count. */
export const AUTO_COMPACT_WINDOW_MIN = 100_000;
/** Maximum accepted `bkit.providers.autoCompactWindow` token count. */
export const AUTO_COMPACT_WINDOW_MAX = 1_000_000;
/**
 * The `{job}/{step}` CI steps of bkit's `bkit-ci.yml` template whose failure a
 * `bkit:generate` fixes: the capability register and the mirror drift check. Always
 * counted; `bkit.testing.ciGenerated` adds to it and cannot remove it.
 */
export const CI_GENERATED_FLOOR = [
    "bkit-tests-static/Check Capability Register",
    "bkit-tests-static/Run bkit Check",
];
/** The CI steps ship regenerates for: the floor plus the repo's `bkit.testing.ciGenerated`. */
export const ciGeneratedSteps = (cfg) => [
    ...new Set([...CI_GENERATED_FLOOR, ...cfg.ciGenerated]),
];
export const CONFIG_DEFAULTS = {
    ciWorkflow: "bkit-ci.yml",
    capstoneJob: "bkit-tests-check",
    worktreeCopy: [".env", ".env.local"],
    worktreeInstall: true,
    diskMinFreeGb: 40,
    maxLoadPerCore: 3,
    issueTracker: DEFAULT_ISSUE_TRACKER,
    // The Status options of GitHub's Kanban and Team planning board templates.
    github: { project: null, projectUrl: null, progress: "In progress", review: "In review" },
    // `started` is a state type every Linear team has; In Review is a name a default team lacks.
    linear: { team: null, project: null, progress: "started", review: "In Review" },
    jira: { site: null, project: null, progress: "In Progress", review: "In Review" },
    ciRequired: [],
    // Nothing beyond what bkit writes. Never seed `docs/**`: a project doc can be a test's
    // input, so a docs edit can red a test; a repo that knows its tests opts in.
    minPushPaths: [],
    ciSkipPaths: [],
    ciGenerated: [],
    opencodeProvider: null,
    opencodeProviders: [],
    cloudAgents: DEFAULT_CLOUD_AGENTS,
    // `.bkit/workflows.md` § Ask points.
    asks: {
        "design.grill": { ask: true, max: 6 },
        "build.plan": { ask: true },
        "build.verify": { ask: false, max: 3 },
        "build.holistic": { ask: false, max: 3 },
        "build.challenge": { ask: false, max: 3 },
        "build.tests": { ask: false, max: 3 },
        "debug.fix": { ask: false, max: 3 },
        "debug.soak": { ask: false, max: 3 },
        "ship.merge": { ask: false, max: 3 },
    },
    // Plan caps, `.bkit/workflows.md` § Test-first.
    tasks: { maxPerGroup: 5, maxTestsPerGroup: 25, maxTestsPerTask: 10, maxTestFilesPerTask: 3 },
    buildPublish: { remote: true, local: true },
    depUpdater: null,
    issueTrackerExplicit: false,
    issueTrackerUnknown: null,
    cloudAgentsExplicit: false,
    autoCompactWindow: 400000,
};
const nonEmptyString = (v) => typeof v === "string" && v.trim() !== "";
const record = (v) => v !== null && typeof v === "object" && !Array.isArray(v) ? v : {};
const optionalString = (v) => (nonEmptyString(v) ? v.trim() : null);
/** Each moment's state from `raw`, else the default for that moment. */
function trackerStates(raw, defaults) {
    return {
        progress: nonEmptyString(raw.progress) ? raw.progress.trim() : defaults.progress,
        review: nonEmptyString(raw.review) ? raw.review.trim() : defaults.review,
    };
}
const parseDepUpdater = (v) => v === "none" || DEP_UPDATERS.includes(v) ? v : null;
const TASK_CAP_KEYS = Object.keys(CONFIG_DEFAULTS.tasks);
const validCap = (v) => Number.isInteger(v) && v >= 1;
const validMaxEscalate = (v) => Number.isInteger(v) && v >= 0;
const validAutoCompactWindow = (v) => Number.isInteger(v) &&
    v >= AUTO_COMPACT_WINDOW_MIN &&
    v <= AUTO_COMPACT_WINDOW_MAX;
/** True when `bkit.providers.autoCompactWindow` is set to a value outside the integer range 100,000-1,000,000. */
export function invalidAutoCompactWindow(raw) {
    return raw !== undefined && !validAutoCompactWindow(raw);
}
/**
 * The keys of a `bkit.workflows.plan.tasks` value that fall back to their default: each set key
 * that is not an integer >= 1, or `["tasks"]` when the value is set but not an object.
 */
export function invalidTaskCaps(raw) {
    if (raw === undefined)
        return [];
    if (raw === null || typeof raw !== "object" || Array.isArray(raw))
        return ["tasks"];
    const set = raw;
    return TASK_CAP_KEYS.filter((k) => set[k] !== undefined && !validCap(set[k]));
}
/**
 * The dotted keys of a `bkit.workflows.build` value that fall back to their default:
 * `build` when set but not an object, `build.publish` when set but not an object,
 * `build.publish.local` when set but not a boolean. `remote` is never listed: the
 * preflight advisory `bkit-build-publish-remote` owns it.
 */
export function invalidBuildPublish(raw) {
    if (raw === undefined)
        return [];
    if (raw === null || typeof raw !== "object" || Array.isArray(raw))
        return ["build"];
    const publish = raw.publish;
    if (publish === undefined)
        return [];
    if (publish === null || typeof publish !== "object" || Array.isArray(publish))
        return ["build.publish"];
    const local = publish.local;
    return local !== undefined && typeof local !== "boolean" ? ["build.publish.local"] : [];
}
/** `bkit.workflows.build.publish`; `remote` always resolves `true`. */
function buildPublish(raw) {
    const { local } = record(raw);
    return {
        remote: true,
        local: typeof local === "boolean" ? local : CONFIG_DEFAULTS.buildPublish.local,
    };
}
/** `bkit.testing.maxLoadPerCore` of a raw `bkit.testing` value; a missing or invalid one takes its default. */
export function loadPerCoreLimit(testing) {
    const { maxLoadPerCore: v } = record(testing);
    return typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : CONFIG_DEFAULTS.maxLoadPerCore;
}
/** `bkit.workflows.plan.tasks` read key by key; a missing or invalid key takes its default. */
export function taskCaps(raw) {
    const set = record(raw);
    const caps = { ...CONFIG_DEFAULTS.tasks };
    for (const k of TASK_CAP_KEYS)
        if (validCap(set[k]))
            caps[k] = set[k];
    return caps;
}
/** The `bkit.workflows.<workflow>.<point>` block `workflows` holds for `point`. */
const askBlock = (workflows, point) => {
    const [workflow, name] = point.split(".");
    const block = workflows[workflow];
    return block !== null && typeof block === "object" && !Array.isArray(block)
        ? block[name]
        : undefined;
};
/**
 * The dotted keys under `bkit.workflows` that fall back to their default: each set `ask`
 * that is not a boolean, each set limit that is not an integer >= 1, or the point itself
 * when it is set but not an object.
 */
export function invalidAskSettings(workflows) {
    const set = record(workflows);
    const bad = [];
    for (const point of ASK_POINTS) {
        const raw = askBlock(set, point);
        if (raw === undefined)
            continue;
        if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
            bad.push(point);
            continue;
        }
        const block = raw;
        if (block.ask !== undefined && typeof block.ask !== "boolean")
            bad.push(`${point}.ask`);
        if (isPlanAskPoint(point))
            continue;
        const key = limitKey(point);
        if (block[key] !== undefined && !validCap(block[key]))
            bad.push(`${point}.${key}`);
    }
    return bad;
}
/**
 * The dotted keys under `bkit.workflows` where a set `<workflow>.escalate` block is invalid:
 * non-object block, non-boolean `ask`, or `maxEscalate` not an integer >= 0.
 */
export function invalidEscalateSettings(workflows) {
    const set = record(workflows);
    const bad = [];
    for (const workflow of ESCALATE_WORKFLOWS) {
        const wfBlock = set[workflow];
        if (wfBlock === null || typeof wfBlock !== "object" || Array.isArray(wfBlock))
            continue;
        const raw = wfBlock.escalate;
        if (raw === undefined)
            continue;
        const point = `${workflow}.escalate`;
        if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
            bad.push(point);
            continue;
        }
        const block = raw;
        if (typeof block.ask !== "boolean")
            bad.push(`${point}.ask`);
        if (!validMaxEscalate(block.maxEscalate))
            bad.push(`${point}.maxEscalate`);
    }
    return bad;
}
/**
 * Strict reader for `bkit.workflows.<workflow>.escalate` from `root`'s `package.json`.
 * Never substitutes a fallback default; missing or invalid values return `{ ok: false, reason }`.
 */
export function readEscalateSetting(root, workflow) {
    const key = `bkit.workflows.${workflow}.escalate`;
    const read = readPackageJson(root);
    if (!read.ok) {
        return { ok: false, reason: `${key}: package.json is missing or unreadable` };
    }
    const bkit = record(read.pkg.bkit);
    const workflows = record(bkit.workflows);
    const wf = workflows[workflow];
    if (wf === null || typeof wf !== "object" || Array.isArray(wf)) {
        return { ok: false, reason: `${key}: missing from package.json` };
    }
    const raw = wf.escalate;
    if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
        return { ok: false, reason: `${key}: missing or not an object` };
    }
    const block = raw;
    if (typeof block.ask !== "boolean") {
        return { ok: false, reason: `${key}.ask: must be a boolean` };
    }
    if (!validMaxEscalate(block.maxEscalate)) {
        return { ok: false, reason: `${key}.maxEscalate: must be an integer >= 0` };
    }
    return { ok: true, ask: block.ask, maxEscalate: block.maxEscalate };
}
/** Every ask point read from `bkit.workflows`; a missing or invalid key takes its default. */
function askSettings(workflows) {
    const out = { ...CONFIG_DEFAULTS.asks };
    for (const point of ASK_POINTS) {
        const block = record(askBlock(workflows, point));
        const ask = typeof block.ask === "boolean" ? block.ask : CONFIG_DEFAULTS.asks[point].ask;
        if (isPlanAskPoint(point)) {
            out[point] = { ask };
            continue;
        }
        const limit = block[limitKey(point)];
        out[point] = { ask, max: validCap(limit) ? limit : CONFIG_DEFAULTS.asks[point].max };
    }
    return out;
}
/**
 * Read `package.json` `bkit` from `root` (the main checkout). A missing file,
 * missing key, or wrongly typed value falls back to the default for that key.
 */
export function readBkitConfig(root) {
    // A missing or unparseable package.json takes every default; `bkit check` reports the file.
    const read = readPackageJson(root);
    const bkit = record(read.ok ? read.pkg.bkit : undefined);
    const tracker = record(bkit.tracker);
    const cloud = record(bkit.cloud);
    const agentHosts = record(bkit.providers);
    const opencode = record(agentHosts.opencode);
    const testing = record(bkit.testing);
    const workflows = record(bkit.workflows);
    const worktrees = record(workflows.worktrees);
    const ciSkip = testing.ciSkipPaths;
    const generated = testing.ciGenerated;
    const copy = worktrees.copy;
    const minFreeGb = worktrees.minFreeGb;
    const lanes = testing.ciRequired;
    const book = testing.minPushPaths;
    const provider = opencode.default;
    const providers = opencode.installed;
    const github = record(tracker.github);
    const linear = record(tracker.linear);
    const jira = record(tracker.jira);
    const projectUrl = optionalString(github.project);
    return {
        ciWorkflow: nonEmptyString(testing.ciWorkflow)
            ? testing.ciWorkflow
            : CONFIG_DEFAULTS.ciWorkflow,
        capstoneJob: nonEmptyString(testing.ciCapstone)
            ? testing.ciCapstone
            : CONFIG_DEFAULTS.capstoneJob,
        worktreeCopy: Array.isArray(copy) && copy.every(nonEmptyString)
            ? [...copy]
            : [...CONFIG_DEFAULTS.worktreeCopy],
        worktreeInstall: typeof worktrees.install === "boolean" ? worktrees.install : CONFIG_DEFAULTS.worktreeInstall,
        diskMinFreeGb: typeof minFreeGb === "number" && Number.isFinite(minFreeGb) && minFreeGb >= 0
            ? minFreeGb
            : CONFIG_DEFAULTS.diskMinFreeGb,
        maxLoadPerCore: loadPerCoreLimit(testing),
        issueTracker: parseIssueTracker(tracker.default) ?? CONFIG_DEFAULTS.issueTracker,
        github: {
            project: github.project === false ? false : projectUrl ? parseGithubBoardUrl(projectUrl) : null,
            projectUrl,
            ...trackerStates(github, CONFIG_DEFAULTS.github),
        },
        linear: {
            team: optionalString(linear.team),
            project: optionalString(linear.project),
            ...trackerStates(linear, CONFIG_DEFAULTS.linear),
        },
        jira: {
            site: nonEmptyString(jira.site) ? jira.site.trim().replace(/\/+$/, "") : null,
            project: optionalString(jira.project),
            ...trackerStates(jira, CONFIG_DEFAULTS.jira),
        },
        ciRequired: Array.isArray(lanes) ? lanes.filter(nonEmptyString) : [],
        minPushPaths: Array.isArray(book)
            ? book.filter(nonEmptyString)
            : [...CONFIG_DEFAULTS.minPushPaths],
        ciSkipPaths: Array.isArray(ciSkip) ? ciSkip.filter(nonEmptyString) : [],
        ciGenerated: Array.isArray(generated) ? generated.filter(nonEmptyString) : [],
        opencodeProvider: typeof provider === "string" && isOpencodeProvider(provider) ? provider : null,
        opencodeProviders: Array.isArray(providers)
            ? providers.filter((v) => typeof v === "string" && isOpencodeProvider(v))
            : [],
        cloudAgents: parseCloudAgents(cloud.agent) ?? CONFIG_DEFAULTS.cloudAgents,
        asks: askSettings(workflows),
        tasks: taskCaps(record(workflows.plan).tasks),
        buildPublish: buildPublish(record(workflows.build).publish),
        depUpdater: parseDepUpdater(record(bkit.dependencies).updater),
        issueTrackerExplicit: tracker.default !== undefined && tracker.default !== "",
        issueTrackerUnknown: tracker.default !== undefined &&
            tracker.default !== "" &&
            parseIssueTracker(tracker.default) === null
            ? String(tracker.default)
            : null,
        cloudAgentsExplicit: cloud.agent !== undefined && cloud.agent !== "",
        autoCompactWindow: validAutoCompactWindow(agentHosts.autoCompactWindow)
            ? agentHosts.autoCompactWindow
            : CONFIG_DEFAULTS.autoCompactWindow,
    };
}
/** The CI workflow file `bkit.testing.ciWorkflow` names, as `.github/workflows/<file>` relative to `root`. */
export function ciWorkflowPath(root) {
    return `.github/workflows/${readBkitConfig(root).ciWorkflow}`;
}
export function trackerScope(cfg) {
    const none = { trackerTeam: null, trackerProject: null, trackerSite: null, trackerBoard: null };
    if (cfg.issueTracker === "github")
        return { ...none, trackerBoard: cfg.github.project || null };
    if (cfg.issueTracker === "linear")
        return { ...none, trackerTeam: cfg.linear.team, trackerProject: cfg.linear.project };
    if (cfg.issueTracker === "jira")
        return { ...none, trackerProject: cfg.jira.project, trackerSite: cfg.jira.site };
    return none;
}
