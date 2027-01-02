// checks/after/auth.ts — credentials: the GitHub-MCP token, GitHub repo secrets (incl.
// the cloud router's), and the cloud-dashboard secrets checklist.
import * as fs from "node:fs";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import { listMcpServers } from "../tips/detect.js";
import { readBkitConfig } from "../../shared/settings.js";
import { OPENCODE_PROVIDER_DEFAULTS } from "../../shared/egress.js";
/**
 * Detect whether BKIT_GH_TOKEN is set in the shell environment. Distinguishes
 * empty from unset so action text can guide the user precisely. Never reads the
 * token value beyond truthiness. BKIT_GH_TOKEN authenticates the GitHub MCP
 * server (`Authorization: Bearer ${BKIT_GH_TOKEN}` in .mcp.json), which powers
 * the entire tracker + PR + Projects MCP surface.
 */
export function detectShellGhMcpToken() {
    if (process.env.BKIT_GH_TOKEN === undefined)
        return "missing";
    if (process.env.BKIT_GH_TOKEN === "")
        return "empty";
    return "present";
}
/**
 * True when an enabled `github` MCP server is configured in a Claude (`.mcp.json`),
 * Cursor (`.cursor/mcp.json`), OpenCode (`.opencode/opencode.json`) or Codex
 * (`.codex/config.toml`) repo-local config — i.e. BKIT_GH_TOKEN is actually consumed
 * for MCP auth. A disabled entry does not count, and an Antigravity plugin server is
 * skipped because plugin config does not expand `${BKIT_GH_TOKEN}`. Used to gate the
 * BKIT_GH_TOKEN shell advisory so it never fires in repos that use bkit for CI only
 * (no agent workflows / MCP servers).
 */
export function hasGithubMcpServer(cwd) {
    return listMcpServers(cwd).some((s) => s.name === "github" && !s.file.startsWith(".agents/plugins/"));
}
/**
 * BKIT_GH_TOKEN unset or empty in the shell while a `github` MCP server is configured.
 * Never in CI. The GitHub MCP server authenticates with `Authorization: Bearer
 * ${BKIT_GH_TOKEN}` in .mcp.json, which powers the entire tracker + PR + Projects MCP
 * surface.
 */
export function detectGhMcpToken(cwd) {
    if (!hasGithubMcpServer(cwd) || process.env.CI)
        return null;
    const status = detectShellGhMcpToken();
    if (status === "missing") {
        return {
            id: "gh-mcp-token-unset-shell",
            severity: "advisory",
            detect: "BKIT_GH_TOKEN is not set in the shell environment (undefined). The GitHub MCP server authenticates with `Authorization: Bearer ${BKIT_GH_TOKEN}` — without it, every tracker, PR, and board MCP call fails to connect.",
            action: "Set BKIT_GH_TOKEN in .bkit/.env (canonical local-secrets file, gitignored), then `direnv allow` and restart your editor so MCP servers pick it up:\n\n    cp .bkit/.env.example .bkit/.env       # if not already done\n    # edit .bkit/.env — set BKIT_GH_TOKEN=<PAT>\n    direnv allow\n\nUse a fine-grained PAT when every target repo sits under one owner (Contents, Pull requests, Issues, and Actions read & write, plus organization-scoped Projects read & write if you use board sync); use a classic PAT when one token must span owners (scopes repo / workflow / read:org / project / security_events). Generate at: https://github.com/settings/personal-access-tokens (fine-grained) or https://github.com/settings/tokens (classic). In cloud sessions (Claude Code web / Cursor Cloud Agents / Codex Cloud) set BKIT_GH_TOKEN in the dashboard env vars instead — repo files are not read for secrets there.",
        };
    }
    if (status === "empty") {
        return {
            id: "gh-mcp-token-empty-shell",
            severity: "advisory",
            detect: 'BKIT_GH_TOKEN is set to an empty string (BKIT_GH_TOKEN=""). The GitHub MCP server sends an empty bearer token and fails to authenticate — distinct from unset, same effect.',
            action: "Set a non-empty BKIT_GH_TOKEN in .bkit/.env (fine-grained PAT for one owner, or classic across owners; Contents / Pull requests / Issues / Actions read & write), then `direnv allow` and restart your editor so MCP servers reload.",
        };
    }
    return null;
}
/**
 * Names of the consumer repo's GitHub Actions secrets or variables (repo level only).
 * `null` if gh CLI unavailable, unauthenticated, or not a GitHub repo.
 */
function listGhNames(kind) {
    const res = spawnSync("gh", [kind, "list", "--json", "name", "-q", ".[].name"], {
        encoding: "utf-8",
        stdio: ["ignore", "pipe", "ignore"],
        timeout: 5000,
    });
    if (res.status !== 0 || typeof res.stdout !== "string")
        return null;
    return res.stdout
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
}
/**
 * Detect whether a named secret is set on the consumer's GitHub repo.
 * Returns "present" | "missing" | "unknown".
 * "unknown" if gh CLI unavailable, unauthenticated, or not a GitHub repo.
 */
export function detectGhSecret(secretName) {
    const names = listGhNames("secret");
    if (names === null)
        return "unknown";
    return names.includes(secretName) ? "present" : "missing";
}
/**
 * Build the consolidated cloud-secrets checklist advisory. Fires when the consumer's
 * repo has bkit-cloud.yml installed OR a `.claude/`, `.cursor/`, `.codex/` or Antigravity
 * plugin install present — each indicates cloud-side agent use. Lists one location per trigger
 * present: GitHub Actions for the router, plus each installed host's cloud dashboard with its
 * generated guide and keys file. With a host present, the agent route comes first. Never
 * depends on the issue tracker: every host gets the same keys (install/cloud-env.ts).
 *
 * Returns null when none of the trigger paths exist.
 */
export function buildCloudDashboardsAdvisory(cwd) {
    const hasRouter = fs.existsSync(path.join(cwd, ".github", "workflows", "bkit-cloud.yml"));
    const hosts = [
        [
            ".cursor",
            "**Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → **Secrets** → **New secret**. Add each line under `# Needed` in `.cursor/.env.bkit-cloud` as a **Runtime secret**, which programs read as an env var and the agent's transcript hides. The network setting is in `.cursor/bkit-cloud.md`. The tools come from `.cursor/Dockerfile` and `.cursor/environment.json` in the repo; secrets come from this dashboard only.",
        ],
        [
            ".claude",
            "**Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the lines under `# Needed` in `.claude/.env.bkit-cloud`. The setup script and the network access to choose are in `.claude/bkit-cloud.md`. Claude reads all three from the environment, NOT from the repo, so changes here do not require a commit.",
        ],
        [
            ".codex",
            "**Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the lines under `# Needed` in `.codex/.env.bkit-cloud`. The install script, the `NODE_USE_ENV_PROXY` variable and the network access to choose are in `.codex/bkit-cloud.md`.",
        ],
        [
            ".agents/plugins/bkit",
            "**Antigravity Remote Agents**: open `https://antigravity.google.com` → your project → **Project Settings > Environment** → **+ Add variable**. Paste the lines under `# Needed` in `.agents/plugins/bkit/.env.bkit-cloud`. The setup script is in `.agents/plugins/bkit/bkit-cloud.md`.",
        ],
    ];
    const present = hosts.filter(([dir]) => fs.existsSync(path.join(cwd, dir)));
    if (!hasRouter && present.length === 0)
        return null;
    const sections = [];
    if (hasRouter) {
        const config = readBkitConfig(cwd);
        const agent = config.cloudAgents === "none" ? "claude" : config.cloudAgents;
        let secret = "BKIT_ANTHROPIC_API_KEY";
        if (agent === "codex")
            secret = "BKIT_OPENAI_API_KEY";
        else if (agent === "opencode")
            secret = config.opencodeProvider
                ? OPENCODE_PROVIDER_DEFAULTS[config.opencodeProvider].envVar
                : "BKIT_<PROVIDER>_API_KEY";
        let text = "**GitHub Actions** (used by bkit-cloud.yml and your own workflows):\n" +
            `       gh secret set ${secret} --body='<value>'\n\n` +
            `       Verify: \`gh secret list | grep -E '${secret}'\`\n\n`;
        if (agent === "claude")
            text +=
                "       Keyless alternative for bkit-cloud.yml (workload identity federation): leave the secret unset and set the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (`gh variable set`) from a Claude Console federation rule.\n\n" +
                    "       BKIT_ANTHROPIC_API_KEY is read from the Anthropic dashboard (https://console.anthropic.com/settings/keys); `.bkit/.env` holds the same value. The Claude GitHub App (`/install-github-app`) is also required for `cloud=claude`.";
        else
            text += `       \`.bkit/.env\` holds the same value as ${secret}.`;
        sections.push(text);
    }
    for (const [, text] of present)
        sections.push(text);
    return {
        id: "cloud-secrets-three-locations",
        severity: "advisory",
        detect: "The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.",
        action: (present.length === 0
            ? ""
            : "An agent on this machine that can control a browser where you are signed in can do the dashboard setup. Ask it to follow the `bkit-cloud.md` named below for your host, never to open the `.env.bkit-cloud` beside it, and to stop where the keys go: paste the keys yourself. Both files are gitignored.\n\n") +
            "Set each secret in the required locations:\n\n" +
            sections.map((s, i) => `${i + 1}. ${s}\n\n`).join("") +
            "**Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.\n\n" +
            "Same VALUE in all places.",
    };
}
/** Repo variables that, both set, switch bkit-cloud.yml's claude job to workload identity federation. */
const FEDERATION_VARIABLES = ["ANTHROPIC_FEDERATION_RULE_ID", "ANTHROPIC_ORGANIZATION_ID"];
const LEGACY_ANTHROPIC = "ANTHROPIC_API_KEY";
const BKIT_ANTHROPIC = "BKIT_ANTHROPIC_API_KEY";
/**
 * Secret findings for the adopted `bkit-cloud.yml`, per recorded variant and tracker.
 * Only fires when `.github/workflows/bkit-cloud.yml` exists. Every finding is keyed on the
 * secret names the adopted copy reads (`secrets.BKIT_` sniff): a legacy copy keeps its
 * legacy names and gets no rename finding; a current copy gets `BKIT_` names plus
 * `cloud-router-secret-renamed` when only the legacy twin is set. Claude: the key secret or
 * workload identity federation (both `FEDERATION_VARIABLES` repo variables). Codex:
 * `BKIT_OPENAI_API_KEY`. Linear / Jira: the tracker key (current copies only). Silent when
 * gh cannot list secrets; when only the variables are unlistable, a missing key still
 * raises the missing-credential finding.
 */
export function detectCiRouterSecrets(cwd) {
    const routerPath = path.join(cwd, ".github", "workflows", "bkit-cloud.yml");
    if (!fs.existsSync(routerPath))
        return [];
    const names = listGhNames("secret");
    if (names === null)
        return [];
    const content = fs.readFileSync(routerPath, "utf-8");
    const legacy = !content.includes("secrets.BKIT_");
    const config = readBkitConfig(cwd);
    const agent = config.cloudAgents === "none" ? "claude" : config.cloudAgents;
    const findings = [];
    if (!legacy && (config.issueTracker === "linear" || config.issueTracker === "jira")) {
        const tk = config.issueTracker === "linear" ? "BKIT_LINEAR_API_KEY" : "BKIT_JIRA_API_KEY";
        if (!names.includes(tk))
            findings.push({
                id: "cloud-router-tracker-secret-missing",
                severity: "advisory",
                detect: `The \`${tk}\` repo secret is not set. The router reads the \`bkit:auto\` label from ${config.issueTracker} with it; without it the router starts no agent.`,
                action: `\`gh secret set ${tk} --body='<paste-value-here>'\`, then verify with \`gh secret list\`.`,
            });
    }
    if (agent === "codex") {
        if (!legacy && !names.includes("BKIT_OPENAI_API_KEY"))
            findings.push({
                id: "codex-api-key-secret-missing",
                severity: "advisory",
                detect: "`bkit.cloud.agent` is `codex` but the `BKIT_OPENAI_API_KEY` repo secret is not set; the codex job exits no-op.",
                action: "`gh secret set BKIT_OPENAI_API_KEY --body='<paste-value-here>'`, then verify with `gh secret list`.",
            });
        return findings;
    }
    if (agent === "opencode") {
        const envVar = config.opencodeProvider
            ? OPENCODE_PROVIDER_DEFAULTS[config.opencodeProvider].envVar
            : null;
        if (!legacy && envVar && names.includes("OPENCODE_PROVIDER_KEY") && !names.includes(envVar))
            findings.push({
                id: "cloud-router-secret-renamed",
                severity: "advisory",
                detect: `The legacy \`OPENCODE_PROVIDER_KEY\` repo secret is set but \`${envVar}\`, the name the router now reads, is not.`,
                action: `\`gh secret set ${envVar} --body='<same-value>'\`, then \`gh secret delete OPENCODE_PROVIDER_KEY\`.`,
            });
        return findings;
    }
    if (agent !== "claude")
        return findings;
    const keyName = legacy ? LEGACY_ANTHROPIC : BKIT_ANTHROPIC;
    if (!legacy && names.includes(LEGACY_ANTHROPIC) && !names.includes(BKIT_ANTHROPIC)) {
        findings.push({
            id: "cloud-router-secret-renamed",
            severity: "advisory",
            detect: `The legacy \`${LEGACY_ANTHROPIC}\` repo secret is set but \`${BKIT_ANTHROPIC}\`, the name the router now reads, is not.`,
            action: `\`gh secret set ${BKIT_ANTHROPIC} --body='<same-value>'\`, then \`gh secret delete ${LEGACY_ANTHROPIC}\`.`,
        });
        return findings;
    }
    const keyPresent = names.includes(keyName);
    const variables = listGhNames("variable");
    const federated = variables !== null && FEDERATION_VARIABLES.every((v) => variables.includes(v));
    if (keyPresent && federated) {
        findings.push({
            id: "anthropic-api-key-shadows-federation",
            severity: "advisory",
            detect: `The \`${keyName}\` repo secret and the \`ANTHROPIC_FEDERATION_RULE_ID\` + \`ANTHROPIC_ORGANIZATION_ID\` repo variables are all set. claude-code-action uses the key and skips workload identity federation.`,
            action: `To run keyless, delete the secret: \`gh secret delete ${keyName}\`. To stay on the key, delete the variables: \`gh variable delete ANTHROPIC_FEDERATION_RULE_ID\` and \`gh variable delete ANTHROPIC_ORGANIZATION_ID\`.`,
        });
        return findings;
    }
    if (keyPresent)
        return findings;
    if (federated) {
        if (!content.includes("anthropic_federation_rule_id:"))
            findings.push({
                id: "anthropic-federation-template-stale",
                severity: "advisory",
                detect: "The `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables are set, but `.github/workflows/bkit-cloud.yml` does not pass `anthropic_federation_rule_id` to claude-code-action — the claude job exits no-op.",
                action: "Re-copy the template: `cp .bkit/templates/.github/workflows/bkit-cloud.yml .github/workflows/bkit-cloud.yml`, then re-apply your own edits (the `runs-on` runner at minimum).",
            });
        return findings;
    }
    findings.push({
        id: "anthropic-api-key-secret-missing",
        severity: "advisory",
        detect: variables === null
            ? `gh confirms the \`${keyName}\` repo secret is not set on this GitHub repo, and could not list repo variables to check for the \`ANTHROPIC_FEDERATION_RULE_ID\` + \`ANTHROPIC_ORGANIZATION_ID\` federation variables.`
            : `gh confirms neither the \`${keyName}\` repo secret nor both \`ANTHROPIC_FEDERATION_RULE_ID\` + \`ANTHROPIC_ORGANIZATION_ID\` repo variables are set on this GitHub repo.`,
        action: "`.github/workflows/bkit-cloud.yml`'s claude job needs one claude credential; without it, the job exits no-op. Set ONE of:\n\n" +
            `- API key:\n\n    gh secret set ${keyName} --body='<paste-value-here>'\n\n` +
            "- Workload identity federation (keyless): Claude Console → Settings → Workload identity → Connect workload → GitHub Actions creates the issuer, service account and federation rule. Then:\n\n" +
            "    gh variable set ANTHROPIC_FEDERATION_RULE_ID --body='fdrl_...'\n" +
            "    gh variable set ANTHROPIC_ORGANIZATION_ID --body='<organization-uuid>'\n\n" +
            "  Optional: `ANTHROPIC_SERVICE_ACCOUNT_ID` (`svac_...`) and `ANTHROPIC_WORKSPACE_ID` (`wrkspc_...`, needed when the rule covers more than one workspace).\n\n" +
            "Then verify: `gh secret list` / `gh variable list`. The workflow itself does not need redeploying — both are read at run time.",
    });
    return findings;
}
