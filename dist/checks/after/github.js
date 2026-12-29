// checks/after/github.ts — GitHub repo settings and tracker setup: branch protection, Actions
// write permission, tracker choice, the projects toolset and project field ids, and the cloud
// auto-routing workflow.
import * as fs from "node:fs";
import * as path from "node:path";
import { execFileSync } from "node:child_process";
import { detectInstalledHostModules } from "../../install/hosts.js";
import { ISSUE_TRACKERS } from "../../install/manifest.js";
import { MCP_TOOLSETS_HEADER, parseToolsets } from "../../install/write.js";
import { parseJson } from "../../shared/json.js";
import { readBkitConfig } from "../../shared/settings.js";
import { listMcpServerHeaders, stripUnsafeTipPath } from "../tips/detect.js";
import { isCloudOrCi } from "../before/env.js";
/**
 * Detect whether branch protection is configured on `main`.
 * Returns "present" | "missing" | "unknown".
 * "unknown" if gh CLI is unavailable, unauthenticated, or not a GitHub repo;
 * "missing" if the API returns 404 (no protection rule); "present" otherwise.
 */
export function detectMainBranchProtection() {
    try {
        execFileSync("gh", ["api", "repos/{owner}/{repo}/branches/main/protection"], {
            stdio: ["ignore", "pipe", "pipe"],
            timeout: 5000,
        });
        return "present";
    }
    catch (err) {
        const stderr = err.stderr?.toString() ?? "";
        if (stderr.includes("Branch not protected") || stderr.includes("HTTP 404")) {
            return "missing";
        }
        return "unknown";
    }
}
/**
 * Detect whether the repo's default GitHub Actions workflow permissions let the
 * bkit-cloud.yml push status commits and open/merge PRs. Reads
 * `repos/{owner}/{repo}/actions/permissions/workflow`:
 *   - default_workflow_permissions: "read" | "write"
 *   - can_approve_pull_request_reviews: boolean
 * Returns "present" only when permissions are "write" AND PR creation/approval is
 * allowed; "missing" otherwise; "unknown" if gh CLI is unavailable / unauthed.
 * Repo-level only — org-level defaults are not reliably readable with a repo token
 * (an org policy can still override a correct-looking repo setting).
 */
export function detectActionsWritePermissions() {
    try {
        const out = execFileSync("gh", ["api", "repos/{owner}/{repo}/actions/permissions/workflow"], {
            encoding: "utf-8",
            stdio: ["ignore", "pipe", "pipe"],
            timeout: 5000,
        });
        const response = parseJson(out);
        if (!response.ok)
            return "unknown";
        const parsed = response.value;
        const canWrite = parsed.default_workflow_permissions === "write";
        const canApprovePrs = parsed.can_approve_pull_request_reviews === true;
        return canWrite && canApprovePrs ? "present" : "missing";
    }
    catch {
        return "unknown";
    }
}
/**
 * Emit a tracker-specific setup advisory.
 *
 * - `github`  → GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN`; `gh` uses `gh auth login`.
 * - `linear`  → existing Linear setup message (BKIT_LINEAR_API_KEY + LINEAR_ISSUE_ID).
 * - `jira`    → admin switch, BKIT_JIRA_API_KEY and `bkit.tracker.jira` in package.json.
 * - unknown   → blocker naming the value and the valid names (the tracker guard fails on it too).
 * - `none`    → prompt to run `bkit install --tracker=github`, `--tracker=linear` or `--tracker=jira`.
 *
 * Only fires when at least one host module is installed (`detectInstalledHostModules(cwd).size > 0`).
 */
export function buildTrackerSetupAdvisory(cwd) {
    if (detectInstalledHostModules(cwd).size === 0)
        return null;
    const { issueTracker: tracker, issueTrackerExplicit, issueTrackerUnknown } = readBkitConfig(cwd);
    if (issueTrackerUnknown !== null) {
        return {
            id: "tracker-setup-unknown",
            severity: "blocker",
            detect: `\`bkit.tracker.default\` in package.json is "${issueTrackerUnknown}", which names no tracker bkit knows. bkit reads it as \`none\`, and the session-start tracker guard fails in every session it checks.`,
            action: `Set \`bkit.tracker.default\` to one of: ${ISSUE_TRACKERS.join(", ")} (lowercase), or run \`bkit install --tracker=<name>\`.`,
        };
    }
    if (tracker === "github") {
        return {
            id: "tracker-setup-github",
            severity: "advisory",
            detect: "bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.",
            action: 'GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host\'s MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, the Marketplace plugin account sign-in where offered; else run `agy mcp add --header "Authorization: Bearer ${BKIT_GH_TOKEN:?}" --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" github https://api.githubcopilot.com/mcp/`, then `chmod 600 ~/.gemini/config/mcp_config.json` (that file holds the token in plain text).',
        };
    }
    if (tracker === "linear") {
        return {
            id: "tracker-setup-linear",
            severity: "advisory",
            detect: "bkit tracker is configured as `linear`. Linear is the active tracker.",
            action: "Linear tracker: set `BKIT_LINEAR_API_KEY` in `.bkit/.env` (generate at https://linear.app/settings/api). `LINEAR_ISSUE_ID` is injected per-session by the Linear integration — do not hardcode. Run `direnv allow` after setting the key so MCP servers and the preflight hook can authenticate.",
        };
    }
    if (tracker === "jira") {
        return {
            id: "tracker-setup-jira",
            severity: "advisory",
            detect: "bkit tracker is configured as `jira`. Jira Cloud is the active tracker.",
            action: 'Jira tracker: (1) an org admin turns on API-token sign-in for the Rovo MCP server (admin.atlassian.com → Rovo → Rovo MCP server → Authentication → "Allow API token authentication"); (2) create an API token with scopes for the app "Atlassian MCP V2" at https://id.atlassian.com/manage-profile/security/api-tokens and set it as `BKIT_JIRA_API_KEY` in `.bkit/.env`, then `direnv allow`; (3) set `bkit.tracker.jira.site` (e.g. `https://acme.atlassian.net`) and `bkit.tracker.jira.project` (the project key) in package.json. Full steps: `.bkit/trackers.md` § jira.',
        };
    }
    // tracker === "none". Distinguish opt-out (explicit `bkit.tracker.default: "none"`)
    // from undecided (field absent). An explicit `none` silences the nudge, as with the
    // dep-updater advisory.
    if (issueTrackerExplicit)
        return null;
    return {
        id: "tracker-setup-none",
        severity: "advisory",
        detect: "bkit tracker is not configured (`bkit.tracker.default` absent). Workflows run but every tracker call is a no-op.",
        action: 'Optional post-install decision. Run `bkit install --tracker=github` (recommended), `--tracker=linear` or `--tracker=jira` to enable tracker integration. GitHub tracker requires `BKIT_GH_TOKEN` in `.bkit/.env` (fine-grained PAT for one owner, classic PAT across owners). Linear tracker requires `BKIT_LINEAR_API_KEY` in `.bkit/.env`. Jira tracker requires `BKIT_JIRA_API_KEY` in `.bkit/.env` and `bkit.tracker.jira` in package.json. To opt out and silence this advisory, set `bkit.tracker.default` to `"none"` in package.json.',
    };
}
/**
 * Classify the `bkit.tracker.github.project` board-sync config in package.json:
 *   - "configured" → a Projects v2 board URL
 *   - "opted-out"  → set to `false` ("no board sync" — stay quiet)
 *   - "invalid"    → a string that is not a board URL
 *   - "absent"     → missing, malformed, or unreadable
 */
function readGithubProjectConfig(cwd) {
    const { project, projectUrl } = readBkitConfig(cwd).github;
    if (project === false)
        return "opted-out";
    if (project !== null)
        return "configured";
    return projectUrl === null ? "absent" : "invalid";
}
/** Repo-local MCP configs whose `github` server lists, or omits, the `projects` toolset. */
function projectsToolsetFiles(cwd) {
    const listing = [];
    const omitting = [];
    for (const { file, value } of listMcpServerHeaders(cwd, "github", MCP_TOOLSETS_HEADER)) {
        (parseToolsets(value).includes("projects") ? listing : omitting).push(file);
    }
    return { listing, omitting };
}
/**
 * Inspect the `X-MCP-Toolsets` header of the `github` server in every repo-local host
 * MCP config for the `projects` toolset (required for Projects v2 board sync):
 *   - "present" → at least one header found and every one lists `projects`
 *   - "missing" → some header omits `projects`
 *   - "unknown" → no config sets the header (can't judge)
 *
 * The user-global Antigravity config is not read.
 */
export function detectProjectsToolset(cwd) {
    const { listing, omitting } = projectsToolsetFiles(cwd);
    if (omitting.length > 0)
        return "missing";
    return listing.length > 0 ? "present" : "unknown";
}
/**
 * GitHub Projects v2 board-sync prerequisite advisory. Board status sync needs
 * THREE things, none of which install seeds or verifies end-to-end:
 * `bkit.tracker.github.project` (the board URL), the `projects` MCP toolset, and a PAT
 * with Projects R/W. Absent any of the first two (the detectable ones), board
 * sync silently no-ops — the URL alone is useless if the toolset lacks
 * `projects`, and vice versa. Emits one advisory naming what's missing.
 *
 * Gates: at least one host module installed (`detectInstalledHostModules(cwd).size > 0`) AND tracker === "github".
 * Stays quiet on explicit opt-out (`bkit.tracker.github.project: false`) or when both
 * detectable prerequisites are satisfied (`toolset === "unknown"`, no config sets the
 * header, satisfies the toolset check unless `claude` is installed; PAT scope can't be
 * checked locally). When `claude` is installed, the toolset counts as satisfied only if
 * `.mcp.json` exists and lists `projects`; otherwise the advisory names `.mcp.json`,
 * whatever another host's config lists.
 */
export function buildGithubProjectAdvisory(cwd) {
    const hosts = detectInstalledHostModules(cwd);
    if (hosts.size === 0)
        return null;
    if (readBkitConfig(cwd).issueTracker !== "github")
        return null;
    const configState = readGithubProjectConfig(cwd);
    if (configState === "opted-out")
        return null;
    const toolset = detectProjectsToolset(cwd);
    const { listing, omitting } = projectsToolsetFiles(cwd);
    const claudeLacksProjects = hosts.has("claude") && !listing.includes(".mcp.json");
    const lacking = claudeLacksProjects && !omitting.includes(".mcp.json") ? [".mcp.json", ...omitting] : omitting;
    const configOk = configState === "configured";
    const toolsetOk = toolset !== "missing" && !claudeLacksProjects;
    if (configOk && toolsetOk)
        return null;
    const missing = [];
    if (configState === "absent")
        missing.push("`bkit.tracker.github.project` is empty or absent in package.json");
    if (configState === "invalid")
        missing.push("`bkit.tracker.github.project` is not a GitHub Projects board URL");
    if (lacking.length > 0)
        missing.push(`the \`projects\` toolset is missing from \`X-MCP-Toolsets\` in ${lacking
            .map((f) => `\`${stripUnsafeTipPath(f)}\``)
            .join(", ")}`);
    const missingPhrase = missing.length > 0 ? `: ${missing.join("; ")}` : "";
    return {
        id: "github-project-board-sync-unconfigured",
        severity: "advisory",
        detect: `GitHub tracker is active but Projects v2 board status sync is not fully configured${missingPhrase}. ` +
            "Board sync silently no-ops — workflows never reflect phase on the project board.",
        action: "Board status sync is optional (workflows never gate on it) but invisible when half-configured. All three prerequisites are required:\n\n" +
            "1. Add the board's URL to package.json, as the browser shows it on the board (`/orgs/<org>/…` for an organization board, `/users/<login>/…` for a personal one; a trailing `/views/<n>` is fine):\n\n" +
            '       "bkit": {\n' +
            '         "tracker": {\n' +
            '           "github": { "project": "https://github.com/orgs/<org>/projects/<number>" }\n' +
            "         }\n" +
            "       }\n\n" +
            "   Workflows set the board's Status field by option name: `In progress` when a phase starts, `In review` at hand-off. " +
            'A board whose Status options are named differently sets `"progress"` and `"review"` beside `"project"` to its own names.\n\n' +
            "2. Ensure the `github` server in each host's MCP config enables the `projects` toolset (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, an Antigravity plugin `mcp_config.json`) by setting the header:\n\n" +
            '       "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions"\n\n' +
            '   In `.codex/config.toml` set it inline: `http_headers = { "X-MCP-Toolsets" = "context,issues,pull_requests,repos,users,projects,actions" }`.\n\n' +
            "3. The `BKIT_GH_TOKEN` PAT needs Projects read & write (repo scope is not enough): a fine-grained PAT gets it as an " +
            "organization permission, so it reaches organization boards only; a classic PAT with the `project` scope reaches " +
            "organization and personal boards.\n\n" +
            "To opt out and silence this advisory, set `bkit.tracker.github.project` to `false` in package.json.",
    };
}
/** `gh` run with the token the engine uses for tracker calls: BKIT_GH_TOKEN as GH_TOKEN when set. */
function ghAsEngine(args) {
    const token = process.env.BKIT_GH_TOKEN;
    return execFileSync("gh", args, {
        encoding: "utf-8",
        stdio: ["ignore", "pipe", "pipe"],
        timeout: 5000,
        env: token ? { ...process.env, GH_TOKEN: token } : process.env,
    });
}
const TRIVY_PROTECTION_ACTION = "Before landing a check rename, save the branch-protection and applicable ruleset settings. " +
    "Coordinate `trivy` → `bkit-trivy` with the workflow change; verify the new check on the candidate commit before requiring it. " +
    "Change only that context, preserving strict mode, app_id / integration_id bindings, bypass policies and unrelated checks. " +
    "Never disable protection to unblock the rename. Re-read the settings and run `bkit doctor` afterwards. This advisory changes no remote settings.";
/** Inspect existing protected branches without changing their checks or rulesets. */
export function buildTrivyProtectionAdvisory(cwd) {
    if (!fs.existsSync(path.join(cwd, ".github", "workflows", "bkit-trivy.yml")))
        return null;
    const stale = [];
    let incomplete = false;
    try {
        const response = parseJson(ghAsEngine(["api", "repos/{owner}/{repo}/branches?protected=true&per_page=11"]));
        if (!response.ok || !Array.isArray(response.value))
            throw new Error("Branch list unavailable");
        const branches = response.value;
        incomplete = branches.length > 10;
        for (const branch of branches.slice(0, 10)) {
            if (typeof branch.name !== "string") {
                incomplete = true;
                continue;
            }
            const contexts = branch.protection?.required_status_checks?.contexts ?? [];
            if (contexts.includes("trivy"))
                stale.push(branch.name);
            const rules = parseJson(ghAsEngine([
                "api",
                `repos/{owner}/{repo}/rules/branches/${encodeURIComponent(branch.name)}?per_page=100`,
            ]));
            if (!rules.ok || !Array.isArray(rules.value)) {
                incomplete = true;
                continue;
            }
            if (rules.value.length === 100)
                incomplete = true;
            for (const rule of rules.value) {
                if (rule?.type === "required_status_checks" &&
                    Array.isArray(rule.parameters?.required_status_checks) &&
                    rule.parameters.required_status_checks.some((check) => check.context === "trivy"))
                    stale.push(branch.name);
            }
        }
    }
    catch {
        incomplete = true;
    }
    if (stale.length > 0)
        return {
            id: "trivy-required-check-rename",
            severity: "advisory",
            detect: `Protected branches still require \`trivy\`: ${[...new Set(stale)].join(", ")}. The template emits \`bkit-trivy\`.${incomplete ? " Other protection was not fully checked." : ""}`,
            action: TRIVY_PROTECTION_ACTION,
        };
    if (incomplete)
        return {
            id: "trivy-required-check-unchecked",
            severity: "advisory",
            detect: "Trivy required checks are unchecked: a GitHub read failed or exceeded the scan limit (10 protected branches, 100 rules per branch).",
            action: "Inspect all affected branches and rulesets in GitHub Settings. " + TRIVY_PROTECTION_ACTION,
        };
    return null;
}
/**
 * Whether the engine's token can move cards on the configured board: "present",
 * "missing", or "unknown" (gh unavailable or unauthenticated). A classic token lists its
 * scopes in `X-OAuth-Scopes` and needs `project`; a fine-grained token lists none, so the
 * board itself is queried.
 */
export function detectProjectTokenScope(owner, number) {
    let head;
    try {
        head = ghAsEngine(["api", "-i", "user"]).split(/\r?\n\r?\n/)[0] ?? "";
    }
    catch {
        return "unknown";
    }
    const scopes = /^x-oauth-scopes:(.*)$/im.exec(head);
    if (scopes) {
        const list = scopes[1].split(",").map((x) => x.trim());
        return list.includes("project") ? "present" : "missing";
    }
    const field = "projectV2(number: $n) { id }";
    try {
        const out = ghAsEngine([
            "api",
            "graphql",
            "-f",
            `query=query($login: String!, $n: Int!) { repositoryOwner(login: $login) { ... on User { ${field} } ... on Organization { ${field} } } }`,
            "-f",
            `login=${owner}`,
            "-F",
            `n=${number}`,
        ]);
        const parsed = parseJson(out);
        const data = (parsed.ok ? parsed.value : null);
        return data?.data?.repositoryOwner?.projectV2?.id ? "present" : "missing";
    }
    catch {
        return "missing";
    }
}
/**
 * The engine moves board cards with `BKIT_GH_TOKEN`; a token that cannot reach the board
 * makes every move fall back to the MCP. Checked live, so it runs only when a board is
 * configured, the tracker is GitHub, and not on cloud / CI (no interactive owner to fix it).
 */
export function buildGithubProjectTokenScopeAdvisory(cwd) {
    const config = readBkitConfig(cwd);
    const board = config.github.project;
    if (config.issueTracker !== "github" || !board || isCloudOrCi())
        return null;
    if (detectProjectTokenScope(board.owner, board.number) !== "missing")
        return null;
    return {
        id: "github-project-token-scope",
        severity: "advisory",
        detect: `The GitHub token cannot reach the board \`${config.github.projectUrl}\`: a classic token lacks the \`project\` scope, ` +
            "or a fine-grained token's board query returned nothing. Board moves fall back to the MCP.",
        action: "Give `BKIT_GH_TOKEN` Projects read & write: a classic PAT needs the `project` scope (reaches organization and personal boards); " +
            "a fine-grained PAT needs the organization permission Projects: Read and write (organization boards only). " +
            "Then re-run `bkit check`.",
    };
}
/**
 * Emit a cloud-agents setup advisory (parity with the tracker / dep-updater
 * advisories). Post-CI auto-routing (`bkit-cloud.yml`) is opt-in via
 * `bkit install --auto=<claude|opencode|codex|cursor>`; it does NOT ship with a default
 * install. This nudges consumers to make the choice post-install.
 *
 * Resolution order (file presence is authoritative, package.json field is the opt-out):
 *   - router present, claude without `id-token: write`        → `cloud-claude-missing-id-token` (blocker)
 *   - router present, linear / jira, copy says it serves GitHub only → `cloud-router-tracker-stale`
 *   - router present, `cloud.agent` codex, no `openai/codex-action`   → `cloud-router-codex-missing`
 *   - router present, `cloud.agent` absent                            → `cloud-router-agent-unset`
 *   - router present, `cloud.agent` none / cursor                     → `cloud-router` (router starts nothing)
 *   - router present otherwise                                        → `cloud-router` (informational)
 *   - `bkit.cloud.agent === "none"` (explicit)                        → null (opt-out — stay quiet)
 *   - otherwise (undecided)                                           → `cloud-router-none` (nudge)
 *
 * Only nudges when there is a `.github/workflows/` dir (the router wakes on a CI
 * completion event).
 */
export function buildCloudSetupAdvisory(cwd) {
    const routerPath = path.join(cwd, ".github", "workflows", "bkit-cloud.yml");
    if (fs.existsSync(routerPath)) {
        const { cloudAgents, cloudAgentsExplicit, issueTracker } = readBkitConfig(cwd);
        const content = fs.readFileSync(routerPath, "utf-8");
        const recopy = "Re-copy the template: `cp .bkit/templates/.github/workflows/bkit-cloud.yml .github/workflows/bkit-cloud.yml`, then re-apply your own edits (the `runs-on` runner and the `{{NODE_VERSION}}` value).";
        if (cloudAgents === "claude" && !content.includes("id-token: write")) {
            return {
                id: "cloud-claude-missing-id-token",
                severity: "blocker",
                detect: "`bkit.cloud.agent` is `claude` but `.github/workflows/bkit-cloud.yml` lacks `id-token: write`. `claude-code-action@v1` will fail at boot with an OIDC error.",
                action: `${recopy} Also verify the Claude GitHub App is installed (\`/install-github-app\`). See bkit's \`cloud.md\` § Post-CI auto-routing.`,
            };
        }
        if ((issueTracker === "linear" || issueTracker === "jira") &&
            content.includes("serves the GitHub tracker only")) {
            return {
                id: "cloud-router-tracker-stale",
                severity: "advisory",
                detect: `\`bkit.tracker.default\` is \`${issueTracker}\` but the adopted \`.github/workflows/bkit-cloud.yml\` serves the GitHub tracker only: it never dispatches an agent for ${issueTracker} issues.`,
                action: recopy,
            };
        }
        if (cloudAgents === "codex" && !content.includes("openai/codex-action")) {
            return {
                id: "cloud-router-codex-missing",
                severity: "advisory",
                detect: "`bkit.cloud.agent` is `codex` but the adopted `.github/workflows/bkit-cloud.yml` has no `openai/codex-action` job, so no Codex run starts.",
                action: recopy,
            };
        }
        if (!cloudAgentsExplicit) {
            return {
                id: "cloud-router-agent-unset",
                severity: "advisory",
                detect: "`.github/workflows/bkit-cloud.yml` is present but `bkit.cloud.agent` is not recorded, so the router cannot tell which agent job to start.",
                action: "Record the variant: `pnpm bkit install --auto=claude`, `--auto=opencode` or `--auto=codex` (the agent whose credential you set).",
            };
        }
        if (cloudAgents === "none" || cloudAgents === "cursor") {
            return {
                id: "cloud-router",
                severity: "advisory",
                detect: `\`.github/workflows/bkit-cloud.yml\` is present but \`bkit.cloud.agent\` is \`${cloudAgents}\`: the router starts no agent job for \`${cloudAgents}\`, so CI results dispatch nothing.`,
                action: "Record the agent whose credential you set: `pnpm bkit install --auto=claude`, `--auto=opencode` or `--auto=codex`.",
            };
        }
        const claude = cloudAgents === "claude";
        const secret = cloudAgents === "codex"
            ? "`BKIT_OPENAI_API_KEY` repo secret"
            : cloudAgents === "opencode"
                ? "opencode provider's `BKIT_` repo secret"
                : "`BKIT_ANTHROPIC_API_KEY` repo secret OR the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (keyless workload identity federation)";
        return {
            id: "cloud-router",
            severity: "advisory",
            detect: `Cloud agents: post-CI auto-routing is configured for \`${cloudAgents}\` (\`.github/workflows/bkit-cloud.yml\` present).${claude ? " The Claude GitHub App is required — run `/install-github-app` (Claude Code CLI) once if not already done." : ""}`,
            action: `The workflow requires: the ${secret}${claude ? ", the Claude GitHub App (`/install-github-app`)" : ""}, and GitHub Actions write permissions (org AND repo). See the \`bkit-auto-setup\` advisory (emitted by \`bkit install --auto=${cloudAgents}\`) and bkit's \`cloud.md\` § Post-CI auto-routing for the full checklist.\n\nbkit's agents comment as you, so every workflow those comments trigger notifies you, even ones that skip. To see only failures: GitHub → Settings → Notifications → System → Actions → "Only notify for failed workflows".`,
        };
    }
    // No router present — distinguish opt-out from undecided.
    const { cloudAgents, cloudAgentsExplicit } = readBkitConfig(cwd);
    if (cloudAgents === "none" && cloudAgentsExplicit) {
        return null; // consumer explicitly chose `none` — stay quiet
    }
    // Only nudge if there's a workflows dir for the router to wake on.
    if (!fs.existsSync(path.join(cwd, ".github", "workflows")))
        return null;
    return {
        id: "cloud-router-none",
        severity: "advisory",
        detect: "Cloud agents: post-CI auto-routing is not configured. `.github/workflows/` exists but no `bkit-cloud.yml` — CI pass/fail does not auto-dispatch bkit-ship / bkit-debug.",
        action: "Optional post-install decision: `pnpm bkit install --auto=<claude|opencode|codex|cursor>` (any variant works with your wired tracker; `codex` also needs `--codex`).\n\n" +
            "Prerequisites: the variant's `BKIT_` repo secret (`BKIT_ANTHROPIC_API_KEY`, `BKIT_OPENAI_API_KEY` or the opencode provider's key; claude may use the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables instead), the tracker key under Linear / Jira, the Claude GitHub App (`/install-github-app`) for claude, and GitHub Actions write permissions.\n\n" +
            'To opt out and silence this advisory, set `bkit.cloud.agent` to `"none"` in package.json.',
    };
}
