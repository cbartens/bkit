diff --git a/.agents/context.md b/.agents/context.md
index f00e2f6fc..95cde06a0 100644
--- a/.agents/context.md
+++ b/.agents/context.md
@@ -133,16 +133,18 @@ Declare apex domains only, one bare domain per line, with no `#` group headers a
 
 ## Allowed MCP servers
 
-These are the MCP servers whose every tool, reads and writes alike, agents run without a prompt on every host. Declare them in `<!-- mcp-servers:start --> … <!-- mcp-servers:end -->` after `<!-- bkit:end -->`, one server name per line. `#` comments are allowed. `bkit install` / `bkit upgrade` render each name `<s>` into:
+Declare the MCP servers whose tools (reads and writes alike) agents may run without interactive prompts in `<!-- mcp-servers:start --> … <!-- mcp-servers:end -->` after `<!-- bkit:end -->`, one server name per line. `#` comments are allowed. `bkit install` / `bkit upgrade` render each name `<s>` into Claude, Cursor CLI and OpenCode rules, while Codex and Antigravity configure approval in their own host settings:
 
 <!-- prettier-ignore -->
 | Host | File | Rule |
 | --- | --- | --- |
 | Claude | `.claude/settings.json` `permissions.allow` | `mcp__<s>__*` + `mcp__claude_ai_<s>__*` |
+| Codex | `.codex/config.toml` `[mcp_servers.<s>]` (consumer-owned) | `default_tools_approval_mode = "approve"` (checked against `mcp-servers` by `codex-mcp-approval`) |
+| Antigravity | UI Permission Grants (user-level) | Grant tool permissions per server in the Antigravity UI |
 | Cursor CLI / cloud agents | `.cursor/cli.json` (generated — do not hand-edit) | `Mcp(<s>:*)` |
 | OpenCode | `.opencode/opencode.json` `permission` | `"<s>_*": "allow"` |
 
-- Spell each name exactly as the host's tool ids do, and list every spelling in use: `.mcp.json` / `.cursor/mcp.json` / `opencode.json` keys (`sentry`) and claude.ai connector names (`Sentry`).
+- Spell each name exactly as its host config or tool ids do, and list every spelling in use: `.mcp.json` / `.codex/config.toml` / `.cursor/mcp.json` / `opencode.json` keys (`sentry`) and claude.ai connector names (`Sentry`).
 - A name dropped from the block is pruned from Claude on the next install.
 - Personal connectors (mail, calendar, drive) belong in user settings, NEVER here.
 - **If** you declare no server → add `<!-- mcp-servers:none intentional -->` after `<!-- bkit:end -->`.
diff --git a/.bkit/core/.agents/context.md b/.bkit/core/.agents/context.md
index 289f239d3..7f6cfda34 100644
--- a/.bkit/core/.agents/context.md
+++ b/.bkit/core/.agents/context.md
@@ -133,16 +133,18 @@ Declare apex domains only, one bare domain per line, with no `#` group headers a
 
 ## Allowed MCP servers
 
-These are the MCP servers whose every tool, reads and writes alike, agents run without a prompt on every host. Declare them in `<!-- mcp-servers:start --> … <!-- mcp-servers:end -->` after `<!-- bkit:end -->`, one server name per line. `#` comments are allowed. `bkit install` / `bkit upgrade` render each name `<s>` into:
+Declare the MCP servers whose tools (reads and writes alike) agents may run without interactive prompts in `<!-- mcp-servers:start --> … <!-- mcp-servers:end -->` after `<!-- bkit:end -->`, one server name per line. `#` comments are allowed. `bkit install` / `bkit upgrade` render each name `<s>` into Claude, Cursor CLI and OpenCode rules, while Codex and Antigravity configure approval in their own host settings:
 
 <!-- prettier-ignore -->
 | Host | File | Rule |
 | --- | --- | --- |
 | Claude | `.claude/settings.json` `permissions.allow` | `mcp__<s>__*` + `mcp__claude_ai_<s>__*` |
+| Codex | `.codex/config.toml` `[mcp_servers.<s>]` (consumer-owned) | `default_tools_approval_mode = "approve"` (checked against `mcp-servers` by `codex-mcp-approval`) |
+| Antigravity | UI Permission Grants (user-level) | Grant tool permissions per server in the Antigravity UI |
 | Cursor CLI / cloud agents | `.cursor/cli.json` (generated — do not hand-edit) | `Mcp(<s>:*)` |
 | OpenCode | `.opencode/opencode.json` `permission` | `"<s>_*": "allow"` |
 
-- Spell each name exactly as the host's tool ids do, and list every spelling in use: `.mcp.json` / `.cursor/mcp.json` / `opencode.json` keys (`sentry`) and claude.ai connector names (`Sentry`).
+- Spell each name exactly as its host config or tool ids do, and list every spelling in use: `.mcp.json` / `.codex/config.toml` / `.cursor/mcp.json` / `opencode.json` keys (`sentry`) and claude.ai connector names (`Sentry`).
 - A name dropped from the block is pruned from Claude on the next install.
 - Personal connectors (mail, calendar, drive) belong in user settings, NEVER here.
 - **If** you declare no server → add `<!-- mcp-servers:none intentional -->` after `<!-- bkit:end -->`.
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index f4320ac0c..9df138454 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -130,6 +130,7 @@ Subscription hosts keep the eager mapping, because on a plan you already paid fo
 - The wildcard grants every tool Serena advertises, so the template `.serena/project.yml` `excluded_tools` list is what keeps Serena lookup-only. That matters because Serena edits bypass GateGuard (`Edit|Write|MultiEdit` matcher). Measured with that template, the `claude-code` and `ide` contexts advertise lookups only, and `codex` advertises the excluded tools but refuses each call.
 - Serena is named by product only here, because the template ships with bkit (`.bkit/templates.md` § Serena). Prompt bodies and the `.agents/rules.md` `Language server first` / `Code reads` rules stay capability-worded.
 - Codex ignores `tools:`, so a wired server is reachable regardless.
+- Antigravity keeps `mcp__serena__*` in the read-by-path prompt frontmatter, and each subagent spawned via `invoke_subagent` or `swarm` inherits the active workspace and user MCP servers (`~/.gemini/config/mcp_config.json` and enabled `.agents/plugins/<name>/mcp_config.json`; with `--context ide`, `.serena/project.yml` offers lookups only).
 - Cursor passes the entry through verbatim and ignores `tools:`, so a wired server is reachable regardless (probed Cursor CLI 2026.10.01; with the template `.serena/project.yml`, `--context ide` offers lookups only).
 - OpenCode respells `mcp__<server>__<tool>` as `<server>_<tool>` (its MCP tool ids) in its `tools` map → `serena_*`.
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index ad7f08949..216f3ab11 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -526,9 +526,9 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → advisory `additionalContext`, command runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` ask unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` allow; `webfetch` URL map (`"*": ask` → `*{domain}*: allow`) for the fetch tool, from the same allowlist (baked into `opencode.json`); shell `curl *`/`wget *` ask with no derived allow |
 | Granularity | Per-tool glob, plus a fail-open hook script for the shell deny tier | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission`, plus a fail-open plugin for the shell deny tier |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
-| MCP server config | `.mcp.json` at repo root (`mcpServers.<name>.url`) | none written | none written | `.cursor/mcp.json` (same `mcpServers.<name>.url` shape) | `.opencode/opencode.json` → `mcp` |
-| MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | none — no project-level MCP approval file | none written | Generated `.cursor/cli.json` `Mcp(<s>:*)` | `permission` `"<s>_*": "allow"` |
-| Local-only (not shipped) | `.claude/settings.local.json` (`additionalDirectories`, extra allows) | `~/.codex/config.toml` | user-level settings | Cursor project / user settings / MCP as needed | `~/.config/opencode/opencode.json` → `permission.external_directory` |
+| MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes none) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
+| MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` | `permission` `"<s>_*": "allow"` |
+| Local-only (not shipped) | `.claude/settings.local.json` (`additionalDirectories`, extra allows) | `~/.codex/config.toml` | `~/.gemini/config/mcp_config.json` + user-level settings / UI Permission Grants | Cursor project / user settings / MCP as needed | `~/.config/opencode/opencode.json` → `permission.external_directory` |
 
 **Install behaviour:** template drops, each a host-specific encoding of the same shared policy. No single canonical JSON exists. Each host's native form is kept in lockstep, and `.bkit/core/engine/install/modules/index.integration.test.ts` § permissions-parity asserts it. Machine-local paths stay out of templates.
 
@@ -551,18 +551,20 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 
 **Cloud egress (separate):** the derived registry, unioned with the same `allowed-domains`, feeds the paste instructions in `.claude/bkit-cloud.md` / `.codex/bkit-cloud.md` / `.cursor/bkit-cloud.md` for dashboard network Custom allowlists. That is proxy egress, not local agent permission files. See `.agents/context.md` § Allowed domains and `.bkit/cloud.md`.
 
-### MCP servers — one source, three encodings
+### MCP servers — one source, five hosts
 
-**Source of truth:** consumer `.agents/context.md` → `<!-- mcp-servers:start -->` after `<!-- bkit:end -->`, one server name per line. Every tool on a listed server (reads and writes) runs without a prompt on every host. An unlisted server keeps each host's default. bkit ships no server names, only what the consumer lists.
+**Source of truth:** consumer `.agents/context.md` → `<!-- mcp-servers:start -->` after `<!-- bkit:end -->`, one server name per line. `bkit install` / `bkit upgrade` render allow rules for Claude, Cursor CLI and OpenCode from that list, while Codex and Antigravity approve MCP tools in their own host settings. Every tool on a listed server (reads and writes) runs without a prompt once configured, and an unlisted server keeps each host's default. bkit ships no server names, only what the consumer lists.
 
 <!-- prettier-ignore -->
 | Host | Where the allows live | Rule per server `<s>` |
 | --- | --- | --- |
 | **Claude** | `.claude/settings.json` `permissions.allow`, recorded in `.bkit/version` `claudeAllowDerived` so a server dropped from the block is pruned; `bkit uninstall` removes only the rows that record holds and lists other derived-looking rows for owner review | `mcp__<s>__*` (`.mcp.json` servers; claude.ai connectors in cloud sessions) + `mcp__claude_ai_<s>__*` (claude.ai connectors in the local CLI) |
+| **Codex** | `.codex/config.toml` `[mcp_servers.<s>]` (consumer-owned — bkit writes no `.codex/config.toml`) | `default_tools_approval_mode = "approve"` on each enabled listed server table (`codex-mcp-approval` setup tip fires when missing; unlisted servers keep Codex's default prompt) |
+| **Antigravity** | Antigravity UI Permission Grants (user-level — bkit writes none) | Grant tool permissions per MCP server in the Antigravity UI (neither `plugin.json` nor `mcp_config.json` has an auto-approve field) |
 | **Cursor** | Generated `.cursor/cli.json` `permissions.allow` — Cursor CLI + cloud agents. The IDE agent's MCP auto-run list is user-level only | `Mcp(<s>:*)` |
 | **OpenCode** | Baked into `.opencode/opencode.json` → `permission` | `"<s>_*": "allow"` — OpenCode names MCP tools `<s>_<tool>` |
 
-**Spelling is per host:** a name matches a tool id verbatim, so list each spelling a host uses (`sentry` for a `.mcp.json` server, `Sentry` for the claude.ai connector). Do not hand-edit `.cursor/cli.json`, because it is regenerated whole on install/upgrade. Codex has no project-level MCP approval file, so it is out of scope.
+**Spelling is per host:** a name matches a host config key or tool id verbatim, so list each spelling a host uses (`sentry` for a `.mcp.json` / `.codex/config.toml` / `.cursor/mcp.json` / `opencode.json` server, `Sentry` for the claude.ai connector). Do not hand-edit `.cursor/cli.json`, because it is regenerated whole on install/upgrade. On Codex, `codex-mcp-approval` compares enabled `[mcp_servers.<s>]` tables in `.codex/config.toml` against `mcp-servers`.
 
 ### MCP config asymmetry — GitHub tracker
 
@@ -628,7 +630,7 @@ bkit ships `autoCompactWindow: 300000` in the frontmatter of every `bkit-*` Clau
 
 ## MCP project scope
 
-A remote MCP server that can see a whole account makes agents look up account and project IDs before every task. Lock its URL to one project and those lookup tools disappear; calls default to that project. Lock it in every host file that declares the server (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`).
+A remote MCP server that can see a whole account makes agents look up account and project IDs before every task. Lock its URL to one project and those lookup tools disappear; calls default to that project. Lock it in every repo-local host file that declares the server (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, and enabled custom `.agents/plugins/<name>/mcp_config.json`).
 
 <!-- prettier-ignore -->
 | Service | Locked URL | Effect |
@@ -637,7 +639,7 @@ A remote MCP server that can see a whole account makes agents look up account an
 | Supabase | `https://mcp.supabase.com/mcp?project_ref=<ref>&read_only=true` | `list_projects` hidden; `read_only` runs SQL as a read-only database user |
 | Vercel | `https://mcp.vercel.com/<team>/<project>` | calls default to that team and project |
 
-Only servers in the repo's own files lock this way; claude.ai connectors cannot be locked per repo (§ claude.ai connectors). The `mcp-scope` setup tip fires on an unlocked URL for a service in this table.
+Only servers in the repo's own files lock this way; claude.ai connectors (§ claude.ai connectors) and user-global `~/.gemini/config/mcp_config.json` entries are shared across every workspace on the account or machine and cannot be locked to one project without breaking others (move project-locked Antigravity servers out of `~/.gemini/config/mcp_config.json` into a workspace plugin `.agents/plugins/<name>/mcp_config.json`). The `mcp-scope` setup tip inspects repo-local MCP files only and fires on an unlocked URL for a service in this table.
 
 ## claude.ai connectors
 
diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index 76eccd0b2..47dd1a08b 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -66,7 +66,7 @@ The adoption order of the tool templates is the `bkit tips` order; for the proje
 | Renovate self-hosted runner | `.bkit/templates/.github/workflows/bkit-renovate.yml` | `.github/workflows/bkit-renovate.yml` | that file |
 | Dependabot | `.bkit/templates/.github/dependabot.yml` | `.github/dependabot.yml` | that file |
 | Trivy | `.bkit/templates/.github/workflows/bkit-trivy.yml` | `.github/workflows/bkit-trivy.yml` | that file; `.trivyignore.yaml` once you accept a finding |
-| Serena | `.bkit/templates/scripts/serena/`, `.bkit/templates/.serena/project.yml` | `scripts/serena/`, `.serena/project.yml`, merge `bkit-serena.mcp.json` into `.mcp.json` | `project.yml` only |
+| Serena | `.bkit/templates/scripts/serena/`, `.bkit/templates/.serena/project.yml` | `scripts/serena/`, `.serena/project.yml`; wire per host from `scripts/serena/bkit-serena.{mcp.json,codex.toml,opencode.json,antigravity.json}` or `agy mcp add` (§ Serena) | `project.yml` (plus `scripts/serena/` when referenced from `.mcp.json`) |
 | Issue forms | `.bkit/templates/.github/ISSUE_TEMPLATE/` | `.github/ISSUE_TEMPLATE/` | the forms you use |
 | graphify | `.bkit/templates/scripts/graphify/`, `.bkit/templates/.graphifyignore`, `.bkit/templates/docs/capabilities.md` | same paths at the repo root | `docs/capabilities.md` |
 | Component map | `.bkit/templates/docs/components.md` | `docs/components.md` | the populated document |
@@ -129,7 +129,7 @@ For selected CI, `context fetch --ci-selection-file` supplies the four `BKIT_CI_
 | `bkit-expo.md` | Expo EAS Build + EAS Workflows (Maestro) | `runtime`, `e2e` | `runtime`: newest 50 builds' status + errored-build log lines (capped per build); `e2e`: recent and FAILURE run lists, failed jobs' per-flow exceptions, JUnit (capped), screenshots, Maestro commands, hierarchy dumps, XCUITest + JS console | `EXPO_TOKEN` / `EXPO_APP_DIR`, `EAS_PLATFORM`, `EAS_PROFILE`, `EAS_N`, `EAS_LOG_N` (`runtime`); `EAS_WF_FILE`, `EAS_WF_N`, `EAS_WF_FAIL_N`, `EAS_JUNIT_N` (`e2e`) | `expo.dev`, `googleapis.com` (`runtime`), `eascdn.net` (`e2e`) | `eas` (yes) |
 | `bkit-serena.md` | Serena MCP server | — | nothing: provision only, installs `serena` in cloud | — | — | `uv` (yes) |
 
-The MCP names these files list are `sentry` / `Sentry`, `vercel` / `Vercel`, `supabase` / `Supabase`, `inngest` and `serena`. Every tool on a listed server runs without a prompt, writes included, so list only servers you trust with that.
+The MCP names these files list are `sentry` / `Sentry`, `vercel` / `Vercel`, `supabase` / `Supabase`, `inngest` and `serena`. Every tool on a listed server runs without a prompt, writes included, on Claude, Cursor CLI and OpenCode (pair each listed server with `default_tools_approval_mode = "approve"` in `.codex/config.toml` on Codex and UI Permission Grants on Antigravity), so list only servers you trust with that.
 
 Placeholders: each one sits on a commented assignment line or an env default in the block. Replace it in your copy:
 
@@ -152,7 +152,7 @@ Adopt:
 1. Copy the file's blocks below `<!-- bkit:end -->` in `.agents/context.md`: each fetch block you want, its provision block, and its `allowed-domains` and `mcp-servers` blocks. Several blocks of each kind merge.
 2. Replace the placeholders. Commit non-secret selectors inline so cloud agents inherit them.
 3. Set the secret env vars locally (app env via `.envrc`, not `.bkit/.env`) and in each cloud dashboard (`.bkit/cloud.md`).
-4. Run `bkit install`. The provision recipes reach `.claude/bkit-cloud.md`'s setup script and `.codex/bkit-cloud.md`'s install script (`.cursor/environment.json` `install` and the Claude session hook run them through `bkit context provision`). The domains reach the cloud allowlist and the local fetch permissions, and the MCP names reach every host's allow rules.
+4. Run `bkit install`. The provision recipes reach `.claude/bkit-cloud.md`'s setup script and `.codex/bkit-cloud.md`'s install script (`.cursor/environment.json` `install` and the Claude session hook run them through `bkit context provision`). The domains reach the cloud allowlist and the local fetch permissions, and the MCP names reach Claude, Cursor CLI and OpenCode allow rules (and drive the `codex-mcp-approval` check on `.codex/config.toml`; Antigravity uses UI Permission Grants).
 
 - **If** credentials are missing, or the block hits an API / auth error → it self-skips with `exit 0` and `[context-fetch:<name>] skipped — …` on stderr. `/bkit-debug` narrates that as not checked, never as clean.
 - `TRUNCATED` on stdout means the page cap or a failed later page stopped the read. Raise the block's `*_MAX_PAGES` knob.
@@ -351,7 +351,7 @@ chmod +x .husky/pre-commit .husky/pre-push
 pnpm add -D prettier@^3.5.3
 ```
 
-1. Copy `.bkit/templates/prettierignore.example` to `.prettierignore` before the first `prettier --write`. bkit writes `.claude/`, `.cursor/`, `.opencode/`, `.mcp.json`, `.bkit/.env.example` and `docs/roadmap.md` in its own layout, so prettier reformatting them fights the next `bkit install` (`bkit check` drift).
+1. Copy `.bkit/templates/prettierignore.example` to `.prettierignore` before the first `prettier --write`. bkit writes `.claude/`, `.codex/`, `.agents/plugins/bkit/`, `.cursor/`, `.opencode/`, `.mcp.json`, `.bkit/.env.example` and `docs/roadmap.md` in its own layout, so prettier reformatting them fights the next `bkit install` (`bkit check` drift).
 2. Add `format:check` (§ Gate tool scripts). Reference: https://prettier.io/docs/install.
 
 - Keep the `.bkit/templates/` line.
@@ -461,7 +461,7 @@ direnv allow
 
 ## Launchd GUI environment — tokens for Dock-launched apps
 
-Dock / Spotlight launches start under `launchd`, which never runs the login shell or direnv, so GUI apps (OpenCode desktop, Cursor) start without `BKIT_*`, and provider calls fail on authentication. The template set pairs a loader script with a machine-local env file. The LaunchAgent runs the loader at login, and again on every write to that file.
+Dock / Spotlight launches start under `launchd`, which never runs the login shell or direnv, so macOS GUI hosts (Claude desktop, Codex, Antigravity, OpenCode desktop, Cursor) start without `BKIT_*`, and provider or MCP calls fail on authentication. The template set pairs a loader script with a machine-local env file. The LaunchAgent runs the loader at login, and again on every write to that file.
 
 <!-- prettier-ignore -->
 | File | Copy from | To | Commit |
@@ -500,7 +500,7 @@ launchctl getenv BKIT_OPENROUTER_API_KEY    # bootstrap proof
   - A key must match `[A-Za-z0-9_]`.
   - Matching surrounding quotes are stripped from the value.
 - `launchctl setenv` reaches apps launched after the load. A running app keeps its environment until relaunch, for set and unset alike.
-- **Exposure:** `launchctl setenv` makes every loaded token visible to every app started in the login session, not only the app that needs it. Load only tokens you accept that for. Prefer `bkit cursor` / `bkit opencode` (per-process env) where possible.
+- **Exposure:** `launchctl setenv` makes every loaded token visible to every app started in the login session, not only the app that needs it. Load only tokens you accept that for. Prefer `bkit cursor` / `bkit opencode` / `bkit antigravity` (per-process env) where possible.
 - Remove: `launchctl bootout gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist`.
 
 ## Cursor — `settings.json`, `environment.json`, `Dockerfile`
@@ -533,7 +533,7 @@ Renovate (self-hosted): also copy `bkit-renovate.yml`, then set its platform tok
 gh secret set BKIT_GH_TOKEN
 ```
 
-- The examples ignore `.bkit/templates/**`, `.agents/skills/**` (bkit rewrites them), `docs/plans/**` and the `tests` / `__fixtures__` trees. Your copied workflows (`bkit-ci.yml`, `bkit-cloud.yml`) stay in scope so their pins refresh.
+- The examples ignore `.bkit/templates/**`, `.agents/skills/**` and `.agents/plugins/bkit/**` (bkit rewrites them), `docs/plans/**` and the `tests` / `__fixtures__` trees. Your copied workflows (`bkit-ci.yml`, `bkit-cloud.yml`) stay in scope so their pins refresh.
 - The examples extend `config:best-practices`:
   - Major bumps wait for a tick on the Dependency Dashboard (`dependencyDashboardApproval`).
   - `lockFileMaintenance` runs monthly.
@@ -621,11 +621,16 @@ The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an un
 - Trust the project: add its path to `trusted_project_path_patterns` in `~/.serena/serena_config.yml`.
   - **If** the project is untrusted → Serena ignores all of `ls_specific_settings` (`typescript_version`, indexing waits), with only a log `WARNING`. Lookups still answer on the bundled defaults.
 - Adapt `ignored_paths` to the repo. Index the code a change touches. Skip committed build output and byte-copied payloads, because each indexed copy answers every reference twice.
-- `.mcp.json` (Claude) calls `scripts/serena/bkit-serena-mcp.sh`, which finds the binary when a GUI app has no login-shell `PATH`.
-- Codex: in `.codex/config.toml`, add `[mcp_servers.serena]` with `command` set to the absolute path to `serena` and `args = ["start-mcp-server", "--context", "codex", "--project-from-cwd"]`. bkit writes no `.codex/config.toml`.
-- Cursor's `.cursor/mcp.json` cannot use that wrapper. Point `command` at `${HOME}/.local/bin/serena`, and pass `--context ide`.
-- OpenCode: in `.opencode/opencode.json`, set `mcp.serena` to `{ "type": "local", "command": ["<absolute path to serena>", "start-mcp-server", "--context", "ide", "--project-from-cwd"] }`. `bkit upgrade` keeps custom `mcp` entries.
-- List `serena` in the `.agents/context.md` `mcp-servers` block, so every host runs its tools without a prompt, because workflow subagents cannot answer one.
+- Copy `.bkit/templates/scripts/serena/` to `scripts/serena/` and `.bkit/templates/.serena/project.yml` to `.serena/project.yml`. Every snippet checks `$HOME/.local/bin/serena`, `/usr/local/bin/serena` and `PATH` in order via `/bin/bash -c` (or `bkit-serena-mcp.sh`), so macOS Dock-launched GUI apps and cloud sessions find `serena` without a login-shell `PATH`:
+  - Claude: merge `scripts/serena/bkit-serena.mcp.json` into `.mcp.json` (calls `${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena-mcp.sh` with `start-mcp-server --context claude-code --project-from-cwd`).
+  - Codex: merge `[mcp_servers.serena]` from `scripts/serena/bkit-serena.codex.toml` into `.codex/config.toml` (`--context codex --project-from-cwd` and `default_tools_approval_mode = "approve"`). bkit writes no `.codex/config.toml`.
+  - Antigravity: register in `~/.gemini/config/mcp_config.json` with `agy mcp add`, or merge `scripts/serena/bkit-serena.antigravity.json` into `~/.gemini/config/mcp_config.json` or an enabled custom `.agents/plugins/<name>/mcp_config.json` (`--context ide --project-from-cwd`; `bkit install --antigravity` writes no `mcp_config.json`):
+    ```bash
+    agy mcp add serena -- /bin/bash -c 'for candidate in "$HOME/.local/bin/serena" /usr/local/bin/serena; do if [ -x "$candidate" ]; then exec "$candidate" "$@"; fi; done; if command -v serena >/dev/null 2>&1; then exec serena "$@"; fi; echo "serena not found in \$HOME/.local/bin, /usr/local/bin, or PATH" >&2; exit 127' bkit-serena start-mcp-server --context ide --project-from-cwd
+    ```
+  - Cursor: merge `mcpServers.serena` from `scripts/serena/bkit-serena.antigravity.json` (`--context ide --project-from-cwd`) into `.cursor/mcp.json`.
+  - OpenCode: merge `mcp.serena` from `scripts/serena/bkit-serena.opencode.json` into `.opencode/opencode.json` (`type: "local"`, `--context ide --project-from-cwd`). `bkit upgrade` keeps custom `mcp` entries.
+- List `serena` in the `.agents/context.md` `mcp-servers` block so Claude, Cursor CLI and OpenCode run its tools without a prompt, keep `default_tools_approval_mode = "approve"` on `[mcp_servers.serena]` in `.codex/config.toml` (`codex-mcp-approval` checks it), and grant tool permissions in Antigravity's UI Permission Grants, because workflow subagents cannot answer interactive prompts.
 - bkit code-reading subagents carry `mcp__serena__*` in `tools:`.
   - **If** Serena is not wired → Claude drops the entry, and the agent runs on text search.
 
@@ -794,7 +799,7 @@ graphify-out/
   - It reads `PUSH_DEV_SHA`, `BRANCH` and `PUSH_BRANCH_SHA` from the bkit pre-push template's stdin loop. **If** your hook copy is older → re-copy that loop and the `Capability register` call from `.bkit/templates/.husky/pre-push`. Until you do, the script checks the checked-out branch at `HEAD`.
 - `.github/workflows/bkit-ci.yml` ships `Check Capability Register`. It installs the `spec` release and runs the pinned `check-at HEAD`, and a stale register fails CI. It self-skips without `scripts/graphify/bkit-graphify.sh`.
   - It runs on every push and pull request, on the checked-out commit. On a PR, that is GitHub's test merge into the base, so a branch behind its base syncs, refreshes and commits to clear a red.
-- graphify's MCP server is opt-in. Install `graphifyy[mcp]` (`mcp` + `starlette`; the HTTP transport also needs `uvicorn`), and pass the graph path explicitly, because `graphify-mcp` defaults to `graphify-out/graph.json`, not the pinned `docs/graphify-out/graph.json`. Snapshot-dated answers suit audit / orientation, never build or debug.
+- graphify's MCP server is opt-in across all five hosts (`.mcp.json`, `.codex/config.toml`, `~/.gemini/config/mcp_config.json` or `.agents/plugins/<name>/mcp_config.json`, `.cursor/mcp.json`, `.opencode/opencode.json`). Install `graphifyy[mcp]` (`mcp` + `starlette`; the HTTP transport also needs `uvicorn`), and pass the graph path explicitly, because `graphify-mcp` defaults to `graphify-out/graph.json`, not the pinned `docs/graphify-out/graph.json`. Snapshot-dated answers suit audit / orientation, never build or debug.
 - `.graphifyignore` merges `.gitignore`.
 - Keep `package.json` in the corpus. Excluding it drops the workspace `name` fields that graphify resolves package imports with, and the graph still looks complete.
 - Keep `tsconfig.json` out, because graphify reads `paths` regardless.
@@ -884,6 +889,7 @@ The local gitignored env files are the source of truth. `bkit-secrets.mjs sync`
 - Delete unused entries under `stores`. A store that no row names is skipped.
 - `.gitignore`: `scripts/secrets/bkit-secrets-state.json`.
 - The `.bkit/.env` overlay holds agent / bkit tooling secrets only. App and stack credentials stay in the app env files.
+- Scope is remote deployment and cloud-agent stores only: `github` Actions secrets feed the Claude, Codex and OpenCode `bkit-cloud.yml` runner jobs, `cursor` feeds Cursor Cloud Agents, and Claude on the web or Codex Cloud interactive environment secrets go in `manual` (no public write API). Local hosts read `.bkit/.env` directly via `direnv`, `bkit cursor` / `bkit opencode` / `bkit antigravity` or `launchd`, never through `bkit-secrets.mjs`.
 - Cursor store:
   - The option `environment` (name) or `environmentId` picks the Cloud Agents environment (ids from `GET /v1/environments`).
   - The token is `CURSOR_API_KEY` (or `BKIT_CURSOR_API_KEY`).
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 1323084a1..cccfcd503 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -130,6 +130,7 @@ Subscription hosts keep the eager mapping, because on a plan you already paid fo
 - The wildcard grants every tool Serena advertises, so the template `.serena/project.yml` `excluded_tools` list is what keeps Serena lookup-only. That matters because Serena edits bypass GateGuard (`Edit|Write|MultiEdit` matcher). Measured with that template, the `claude-code` and `ide` contexts advertise lookups only, and `codex` advertises the excluded tools but refuses each call.
 - Serena is named by product only here, because the template ships with bkit (`.bkit/templates.md` § Serena). Prompt bodies and the `.agents/rules.md` `Language server first` / `Code reads` rules stay capability-worded.
 - Codex ignores `tools:`, so a wired server is reachable regardless.
+- Antigravity keeps `mcp__serena__*` in the read-by-path prompt frontmatter, and each subagent spawned via `invoke_subagent` or `swarm` inherits the active workspace and user MCP servers (`~/.gemini/config/mcp_config.json` and enabled `.agents/plugins/<name>/mcp_config.json`; with `--context ide`, `.serena/project.yml` offers lookups only).
 - Cursor passes the entry through verbatim and ignores `tools:`, so a wired server is reachable regardless (probed Cursor CLI 2026.10.01; with the template `.serena/project.yml`, `--context ide` offers lookups only).
 - OpenCode respells `mcp__<server>__<tool>` as `<server>_<tool>` (its MCP tool ids) in its `tools` map → `serena_*`.
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index c72bd04ac..a457d5bab 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -526,9 +526,9 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → advisory `additionalContext`, command runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` ask unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` allow; `webfetch` URL map (`"*": ask` → `*{domain}*: allow`) for the fetch tool, from the same allowlist (baked into `opencode.json`); shell `curl *`/`wget *` ask with no derived allow |
 | Granularity | Per-tool glob, plus a fail-open hook script for the shell deny tier | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission`, plus a fail-open plugin for the shell deny tier |
 | Modes | `defaultMode: default \| acceptEdits \| plan \| bypassPermissions` | host defaults — bkit writes no `.codex/config.toml` | host defaults — bkit ships none | Implicit per-mode (Composer / Agent / Background) | `opencode --auto` + permission defaults |
-| MCP server config | `.mcp.json` at repo root (`mcpServers.<name>.url`) | none written | none written | `.cursor/mcp.json` (same `mcpServers.<name>.url` shape) | `.opencode/opencode.json` → `mcp` |
-| MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | none — no project-level MCP approval file | none written | Generated `.cursor/cli.json` `Mcp(<s>:*)` | `permission` `"<s>_*": "allow"` |
-| Local-only (not shipped) | `.claude/settings.local.json` (`additionalDirectories`, extra allows) | `~/.codex/config.toml` | user-level settings | Cursor project / user settings / MCP as needed | `~/.config/opencode/opencode.json` → `permission.external_directory` |
+| MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes none) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
+| MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` | `permission` `"<s>_*": "allow"` |
+| Local-only (not shipped) | `.claude/settings.local.json` (`additionalDirectories`, extra allows) | `~/.codex/config.toml` | `~/.gemini/config/mcp_config.json` + user-level settings / UI Permission Grants | Cursor project / user settings / MCP as needed | `~/.config/opencode/opencode.json` → `permission.external_directory` |
 
 **Install behaviour:** template drops, each a host-specific encoding of the same shared policy. No single canonical JSON exists. Each host's native form is kept in lockstep, and `.bkit/core/engine/install/modules/index.integration.test.ts` § permissions-parity asserts it. Machine-local paths stay out of templates.
 
@@ -551,18 +551,20 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 
 **Cloud egress (separate):** the derived registry, unioned with the same `allowed-domains`, feeds the paste instructions in `.claude/bkit-cloud.md` / `.codex/bkit-cloud.md` / `.cursor/bkit-cloud.md` for dashboard network Custom allowlists. That is proxy egress, not local agent permission files. See `.agents/context.md` § Allowed domains and `.bkit/cloud.md`.
 
-### MCP servers — one source, three encodings
+### MCP servers — one source, five hosts
 
-**Source of truth:** consumer `.agents/context.md` → `<!-- mcp-servers:start -->` after `<!-- bkit:end -->`, one server name per line. Every tool on a listed server (reads and writes) runs without a prompt on every host. An unlisted server keeps each host's default. bkit ships no server names, only what the consumer lists.
+**Source of truth:** consumer `.agents/context.md` → `<!-- mcp-servers:start -->` after `<!-- bkit:end -->`, one server name per line. `bkit install` / `bkit upgrade` render allow rules for Claude, Cursor CLI and OpenCode from that list, while Codex and Antigravity approve MCP tools in their own host settings. Every tool on a listed server (reads and writes) runs without a prompt once configured, and an unlisted server keeps each host's default. bkit ships no server names, only what the consumer lists.
 
 <!-- prettier-ignore -->
 | Host | Where the allows live | Rule per server `<s>` |
 | --- | --- | --- |
 | **Claude** | `.claude/settings.json` `permissions.allow`, recorded in `.bkit/version` `claudeAllowDerived` so a server dropped from the block is pruned; `bkit uninstall` removes only the rows that record holds and lists other derived-looking rows for owner review | `mcp__<s>__*` (`.mcp.json` servers; claude.ai connectors in cloud sessions) + `mcp__claude_ai_<s>__*` (claude.ai connectors in the local CLI) |
+| **Codex** | `.codex/config.toml` `[mcp_servers.<s>]` (consumer-owned — bkit writes no `.codex/config.toml`) | `default_tools_approval_mode = "approve"` on each enabled listed server table (`codex-mcp-approval` setup tip fires when missing; unlisted servers keep Codex's default prompt) |
+| **Antigravity** | Antigravity UI Permission Grants (user-level — bkit writes none) | Grant tool permissions per MCP server in the Antigravity UI (neither `plugin.json` nor `mcp_config.json` has an auto-approve field) |
 | **Cursor** | Generated `.cursor/cli.json` `permissions.allow` — Cursor CLI + cloud agents. The IDE agent's MCP auto-run list is user-level only | `Mcp(<s>:*)` |
 | **OpenCode** | Baked into `.opencode/opencode.json` → `permission` | `"<s>_*": "allow"` — OpenCode names MCP tools `<s>_<tool>` |
 
-**Spelling is per host:** a name matches a tool id verbatim, so list each spelling a host uses (`sentry` for a `.mcp.json` server, `Sentry` for the claude.ai connector). Do not hand-edit `.cursor/cli.json`, because it is regenerated whole on install/upgrade. Codex has no project-level MCP approval file, so it is out of scope.
+**Spelling is per host:** a name matches a host config key or tool id verbatim, so list each spelling a host uses (`sentry` for a `.mcp.json` / `.codex/config.toml` / `.cursor/mcp.json` / `opencode.json` server, `Sentry` for the claude.ai connector). Do not hand-edit `.cursor/cli.json`, because it is regenerated whole on install/upgrade. On Codex, `codex-mcp-approval` compares enabled `[mcp_servers.<s>]` tables in `.codex/config.toml` against `mcp-servers`.
 
 ### MCP config asymmetry — GitHub tracker
 
@@ -628,7 +630,7 @@ bkit ships `autoCompactWindow: 300000` in the frontmatter of every `bkit-*` Clau
 
 ## MCP project scope
 
-A remote MCP server that can see a whole account makes agents look up account and project IDs before every task. Lock its URL to one project and those lookup tools disappear; calls default to that project. Lock it in every host file that declares the server (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`).
+A remote MCP server that can see a whole account makes agents look up account and project IDs before every task. Lock its URL to one project and those lookup tools disappear; calls default to that project. Lock it in every repo-local host file that declares the server (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, and enabled custom `.agents/plugins/<name>/mcp_config.json`).
 
 <!-- prettier-ignore -->
 | Service | Locked URL | Effect |
@@ -637,7 +639,7 @@ A remote MCP server that can see a whole account makes agents look up account an
 | Supabase | `https://mcp.supabase.com/mcp?project_ref=<ref>&read_only=true` | `list_projects` hidden; `read_only` runs SQL as a read-only database user |
 | Vercel | `https://mcp.vercel.com/<team>/<project>` | calls default to that team and project |
 
-Only servers in the repo's own files lock this way; claude.ai connectors cannot be locked per repo (§ claude.ai connectors). The `mcp-scope` setup tip fires on an unlocked URL for a service in this table.
+Only servers in the repo's own files lock this way; claude.ai connectors (§ claude.ai connectors) and user-global `~/.gemini/config/mcp_config.json` entries are shared across every workspace on the account or machine and cannot be locked to one project without breaking others (move project-locked Antigravity servers out of `~/.gemini/config/mcp_config.json` into a workspace plugin `.agents/plugins/<name>/mcp_config.json`). The `mcp-scope` setup tip inspects repo-local MCP files only and fires on an unlocked URL for a service in this table.
 
 ## claude.ai connectors
 
diff --git a/.bkit/templates.md b/.bkit/templates.md
index 9ce6c3e05..e9922bc5f 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -66,7 +66,7 @@ The adoption order of the tool templates is the `bkit tips` order; for the proje
 | Renovate self-hosted runner | `.bkit/templates/.github/workflows/bkit-renovate.yml` | `.github/workflows/bkit-renovate.yml` | that file |
 | Dependabot | `.bkit/templates/.github/dependabot.yml` | `.github/dependabot.yml` | that file |
 | Trivy | `.bkit/templates/.github/workflows/bkit-trivy.yml` | `.github/workflows/bkit-trivy.yml` | that file; `.trivyignore.yaml` once you accept a finding |
-| Serena | `.bkit/templates/scripts/serena/`, `.bkit/templates/.serena/project.yml` | `scripts/serena/`, `.serena/project.yml`, merge `bkit-serena.mcp.json` into `.mcp.json` | `project.yml` only |
+| Serena | `.bkit/templates/scripts/serena/`, `.bkit/templates/.serena/project.yml` | `scripts/serena/`, `.serena/project.yml`; wire per host from `scripts/serena/bkit-serena.{mcp.json,codex.toml,opencode.json,antigravity.json}` or `agy mcp add` (§ Serena) | `project.yml` (plus `scripts/serena/` when referenced from `.mcp.json`) |
 | Issue forms | `.bkit/templates/.github/ISSUE_TEMPLATE/` | `.github/ISSUE_TEMPLATE/` | the forms you use |
 | graphify | `.bkit/templates/scripts/graphify/`, `.bkit/templates/.graphifyignore`, `.bkit/templates/docs/capabilities.md` | same paths at the repo root | `docs/capabilities.md` |
 | Component map | `.bkit/templates/docs/components.md` | `docs/components.md` | the populated document |
@@ -129,7 +129,7 @@ For selected CI, `context fetch --ci-selection-file` supplies the four `BKIT_CI_
 | `bkit-expo.md` | Expo EAS Build + EAS Workflows (Maestro) | `runtime`, `e2e` | `runtime`: newest 50 builds' status + errored-build log lines (capped per build); `e2e`: recent and FAILURE run lists, failed jobs' per-flow exceptions, JUnit (capped), screenshots, Maestro commands, hierarchy dumps, XCUITest + JS console | `EXPO_TOKEN` / `EXPO_APP_DIR`, `EAS_PLATFORM`, `EAS_PROFILE`, `EAS_N`, `EAS_LOG_N` (`runtime`); `EAS_WF_FILE`, `EAS_WF_N`, `EAS_WF_FAIL_N`, `EAS_JUNIT_N` (`e2e`) | `expo.dev`, `googleapis.com` (`runtime`), `eascdn.net` (`e2e`) | `eas` (yes) |
 | `bkit-serena.md` | Serena MCP server | — | nothing: provision only, installs `serena` in cloud | — | — | `uv` (yes) |
 
-The MCP names these files list are `sentry` / `Sentry`, `vercel` / `Vercel`, `supabase` / `Supabase`, `inngest` and `serena`. Every tool on a listed server runs without a prompt, writes included, so list only servers you trust with that.
+The MCP names these files list are `sentry` / `Sentry`, `vercel` / `Vercel`, `supabase` / `Supabase`, `inngest` and `serena`. Every tool on a listed server runs without a prompt, writes included, on Claude, Cursor CLI and OpenCode (pair each listed server with `default_tools_approval_mode = "approve"` in `.codex/config.toml` on Codex and UI Permission Grants on Antigravity), so list only servers you trust with that.
 
 Placeholders: each one sits on a commented assignment line or an env default in the block. Replace it in your copy:
 
@@ -152,7 +152,7 @@ Adopt:
 1. Copy the file's blocks below `<!-- bkit:end -->` in `.agents/context.md`: each fetch block you want, its provision block, and its `allowed-domains` and `mcp-servers` blocks. Several blocks of each kind merge.
 2. Replace the placeholders. Commit non-secret selectors inline so cloud agents inherit them.
 3. Set the secret env vars locally (app env via `.envrc`, not `.bkit/.env`) and in each cloud dashboard (`.bkit/cloud.md`).
-4. Run `bkit install`. The provision recipes reach `.claude/bkit-cloud.md`'s setup script and `.codex/bkit-cloud.md`'s install script (`.cursor/environment.json` `install` and the Claude session hook run them through `bkit context provision`). The domains reach the cloud allowlist and the local fetch permissions, and the MCP names reach every host's allow rules.
+4. Run `bkit install`. The provision recipes reach `.claude/bkit-cloud.md`'s setup script and `.codex/bkit-cloud.md`'s install script (`.cursor/environment.json` `install` and the Claude session hook run them through `bkit context provision`). The domains reach the cloud allowlist and the local fetch permissions, and the MCP names reach Claude, Cursor CLI and OpenCode allow rules (and drive the `codex-mcp-approval` check on `.codex/config.toml`; Antigravity uses UI Permission Grants).
 
 - **If** credentials are missing, or the block hits an API / auth error → it self-skips with `exit 0` and `[context-fetch:<name>] skipped — …` on stderr. `/bkit-debug` narrates that as not checked, never as clean.
 - `TRUNCATED` on stdout means the page cap or a failed later page stopped the read. Raise the block's `*_MAX_PAGES` knob.
@@ -351,7 +351,7 @@ chmod +x .husky/pre-commit .husky/pre-push
 pnpm add -D prettier@^3.5.3
 ```
 
-1. Copy `.bkit/templates/prettierignore.example` to `.prettierignore` before the first `prettier --write`. bkit writes `.claude/`, `.cursor/`, `.opencode/`, `.mcp.json`, `.bkit/.env.example` and `docs/roadmap.md` in its own layout, so prettier reformatting them fights the next `bkit install` (`bkit check` drift).
+1. Copy `.bkit/templates/prettierignore.example` to `.prettierignore` before the first `prettier --write`. bkit writes `.claude/`, `.codex/`, `.agents/plugins/bkit/`, `.cursor/`, `.opencode/`, `.mcp.json`, `.bkit/.env.example` and `docs/roadmap.md` in its own layout, so prettier reformatting them fights the next `bkit install` (`bkit check` drift).
 2. Add `format:check` (§ Gate tool scripts). Reference: https://prettier.io/docs/install.
 
 - Keep the `.bkit/templates/` line.
@@ -461,7 +461,7 @@ direnv allow
 
 ## Launchd GUI environment — tokens for Dock-launched apps
 
-Dock / Spotlight launches start under `launchd`, which never runs the login shell or direnv, so GUI apps (OpenCode desktop, Cursor) start without `BKIT_*`, and provider calls fail on authentication. The template set pairs a loader script with a machine-local env file. The LaunchAgent runs the loader at login, and again on every write to that file.
+Dock / Spotlight launches start under `launchd`, which never runs the login shell or direnv, so macOS GUI hosts (Claude desktop, Codex, Antigravity, OpenCode desktop, Cursor) start without `BKIT_*`, and provider or MCP calls fail on authentication. The template set pairs a loader script with a machine-local env file. The LaunchAgent runs the loader at login, and again on every write to that file.
 
 <!-- prettier-ignore -->
 | File | Copy from | To | Commit |
@@ -500,7 +500,7 @@ launchctl getenv BKIT_OPENROUTER_API_KEY    # bootstrap proof
   - A key must match `[A-Za-z0-9_]`.
   - Matching surrounding quotes are stripped from the value.
 - `launchctl setenv` reaches apps launched after the load. A running app keeps its environment until relaunch, for set and unset alike.
-- **Exposure:** `launchctl setenv` makes every loaded token visible to every app started in the login session, not only the app that needs it. Load only tokens you accept that for. Prefer `bkit cursor` / `bkit opencode` (per-process env) where possible.
+- **Exposure:** `launchctl setenv` makes every loaded token visible to every app started in the login session, not only the app that needs it. Load only tokens you accept that for. Prefer `bkit cursor` / `bkit opencode` / `bkit antigravity` (per-process env) where possible.
 - Remove: `launchctl bootout gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist`.
 
 ## Cursor — `settings.json`, `environment.json`, `Dockerfile`
@@ -533,7 +533,7 @@ Renovate (self-hosted): also copy `bkit-renovate.yml`, then set its platform tok
 gh secret set BKIT_GH_TOKEN
 ```
 
-- The examples ignore `.bkit/templates/**`, `.agents/skills/**` (bkit rewrites them), `docs/plans/**` and the `tests` / `__fixtures__` trees. Your copied workflows (`bkit-ci.yml`, `bkit-cloud.yml`) stay in scope so their pins refresh.
+- The examples ignore `.bkit/templates/**`, `.agents/skills/**` and `.agents/plugins/bkit/**` (bkit rewrites them), `docs/plans/**` and the `tests` / `__fixtures__` trees. Your copied workflows (`bkit-ci.yml`, `bkit-cloud.yml`) stay in scope so their pins refresh.
 - The examples extend `config:best-practices`:
   - Major bumps wait for a tick on the Dependency Dashboard (`dependencyDashboardApproval`).
   - `lockFileMaintenance` runs monthly.
@@ -621,11 +621,16 @@ The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an un
 - Trust the project: add its path to `trusted_project_path_patterns` in `~/.serena/serena_config.yml`.
   - **If** the project is untrusted → Serena ignores all of `ls_specific_settings` (`typescript_version`, indexing waits), with only a log `WARNING`. Lookups still answer on the bundled defaults.
 - Adapt `ignored_paths` to the repo. Index the code a change touches. Skip committed build output and byte-copied payloads, because each indexed copy answers every reference twice.
-- `.mcp.json` (Claude) calls `scripts/serena/bkit-serena-mcp.sh`, which finds the binary when a GUI app has no login-shell `PATH`.
-- Codex: in `.codex/config.toml`, add `[mcp_servers.serena]` with `command` set to the absolute path to `serena` and `args = ["start-mcp-server", "--context", "codex", "--project-from-cwd"]`. bkit writes no `.codex/config.toml`.
-- Cursor's `.cursor/mcp.json` cannot use that wrapper. Point `command` at `${HOME}/.local/bin/serena`, and pass `--context ide`.
-- OpenCode: in `.opencode/opencode.json`, set `mcp.serena` to `{ "type": "local", "command": ["<absolute path to serena>", "start-mcp-server", "--context", "ide", "--project-from-cwd"] }`. `bkit upgrade` keeps custom `mcp` entries.
-- List `serena` in the `.agents/context.md` `mcp-servers` block, so every host runs its tools without a prompt, because workflow subagents cannot answer one.
+- Copy `.bkit/templates/scripts/serena/` to `scripts/serena/` and `.bkit/templates/.serena/project.yml` to `.serena/project.yml`. Every snippet checks `$HOME/.local/bin/serena`, `/usr/local/bin/serena` and `PATH` in order via `/bin/bash -c` (or `bkit-serena-mcp.sh`), so macOS Dock-launched GUI apps and cloud sessions find `serena` without a login-shell `PATH`:
+  - Claude: merge `scripts/serena/bkit-serena.mcp.json` into `.mcp.json` (calls `${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena-mcp.sh` with `start-mcp-server --context claude-code --project-from-cwd`).
+  - Codex: merge `[mcp_servers.serena]` from `scripts/serena/bkit-serena.codex.toml` into `.codex/config.toml` (`--context codex --project-from-cwd` and `default_tools_approval_mode = "approve"`). bkit writes no `.codex/config.toml`.
+  - Antigravity: register in `~/.gemini/config/mcp_config.json` with `agy mcp add`, or merge `scripts/serena/bkit-serena.antigravity.json` into `~/.gemini/config/mcp_config.json` or an enabled custom `.agents/plugins/<name>/mcp_config.json` (`--context ide --project-from-cwd`; `bkit install --antigravity` writes no `mcp_config.json`):
+    ```bash
+    agy mcp add serena -- /bin/bash -c 'for candidate in "$HOME/.local/bin/serena" /usr/local/bin/serena; do if [ -x "$candidate" ]; then exec "$candidate" "$@"; fi; done; if command -v serena >/dev/null 2>&1; then exec serena "$@"; fi; echo "serena not found in \$HOME/.local/bin, /usr/local/bin, or PATH" >&2; exit 127' bkit-serena start-mcp-server --context ide --project-from-cwd
+    ```
+  - Cursor: merge `mcpServers.serena` from `scripts/serena/bkit-serena.antigravity.json` (`--context ide --project-from-cwd`) into `.cursor/mcp.json`.
+  - OpenCode: merge `mcp.serena` from `scripts/serena/bkit-serena.opencode.json` into `.opencode/opencode.json` (`type: "local"`, `--context ide --project-from-cwd`). `bkit upgrade` keeps custom `mcp` entries.
+- List `serena` in the `.agents/context.md` `mcp-servers` block so Claude, Cursor CLI and OpenCode run its tools without a prompt, keep `default_tools_approval_mode = "approve"` on `[mcp_servers.serena]` in `.codex/config.toml` (`codex-mcp-approval` checks it), and grant tool permissions in Antigravity's UI Permission Grants, because workflow subagents cannot answer interactive prompts.
 - bkit code-reading subagents carry `mcp__serena__*` in `tools:`.
   - **If** Serena is not wired → Claude drops the entry, and the agent runs on text search.
 
@@ -794,7 +799,7 @@ graphify-out/
   - It reads `PUSH_DEV_SHA`, `BRANCH` and `PUSH_BRANCH_SHA` from the bkit pre-push template's stdin loop. **If** your hook copy is older → re-copy that loop and the `Capability register` call from `.bkit/templates/.husky/pre-push`. Until you do, the script checks the checked-out branch at `HEAD`.
 - `.github/workflows/bkit-ci.yml` ships `Check Capability Register`. It installs the `spec` release and runs the pinned `check-at HEAD`, and a stale register fails CI. It self-skips without `scripts/graphify/bkit-graphify.sh`.
   - It runs on every push and pull request, on the checked-out commit. On a PR, that is GitHub's test merge into the base, so a branch behind its base syncs, refreshes and commits to clear a red.
-- graphify's MCP server is opt-in. Install `graphifyy[mcp]` (`mcp` + `starlette`; the HTTP transport also needs `uvicorn`), and pass the graph path explicitly, because `graphify-mcp` defaults to `graphify-out/graph.json`, not the pinned `docs/graphify-out/graph.json`. Snapshot-dated answers suit audit / orientation, never build or debug.
+- graphify's MCP server is opt-in across all five hosts (`.mcp.json`, `.codex/config.toml`, `~/.gemini/config/mcp_config.json` or `.agents/plugins/<name>/mcp_config.json`, `.cursor/mcp.json`, `.opencode/opencode.json`). Install `graphifyy[mcp]` (`mcp` + `starlette`; the HTTP transport also needs `uvicorn`), and pass the graph path explicitly, because `graphify-mcp` defaults to `graphify-out/graph.json`, not the pinned `docs/graphify-out/graph.json`. Snapshot-dated answers suit audit / orientation, never build or debug.
 - `.graphifyignore` merges `.gitignore`.
 - Keep `package.json` in the corpus. Excluding it drops the workspace `name` fields that graphify resolves package imports with, and the graph still looks complete.
 - Keep `tsconfig.json` out, because graphify reads `paths` regardless.
@@ -884,6 +889,7 @@ The local gitignored env files are the source of truth. `bkit-secrets.mjs sync`
 - Delete unused entries under `stores`. A store that no row names is skipped.
 - `.gitignore`: `scripts/secrets/bkit-secrets-state.json`.
 - The `.bkit/.env` overlay holds agent / bkit tooling secrets only. App and stack credentials stay in the app env files.
+- Scope is remote deployment and cloud-agent stores only: `github` Actions secrets feed the Claude, Codex and OpenCode `bkit-cloud.yml` runner jobs, `cursor` feeds Cursor Cloud Agents, and Claude on the web or Codex Cloud interactive environment secrets go in `manual` (no public write API). Local hosts read `.bkit/.env` directly via `direnv`, `bkit cursor` / `bkit opencode` / `bkit antigravity` or `launchd`, never through `bkit-secrets.mjs`.
 - Cursor store:
   - The option `environment` (name) or `environmentId` picks the Cloud Agents environment (ids from `GET /v1/environments`).
   - The token is `CURSOR_API_KEY` (or `BKIT_CURSOR_API_KEY`).
diff --git a/.bkit/version b/.bkit/version
index 74e8c5047..ebff0c095 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -202,14 +202,14 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "29f6127fe98d9a82849a389dd8a8259c57751aabcfa9b825381eb30ac6c87a28",
     "docs/templates/bkit-audit-agents.md": "eb66920753b43e14310fc1793744a8aa435fa5beaed31ee126a9efb015f6d206",
     "docs/templates/bkit-audit-prompts.md": "a6159c957cd22b8d167a0a873a3cedaeba4feb2e9e3e49068c7ba68da43ccbbd",
-    ".bkit/templates.md": "f8d4a7d96ecc560e6cc4fac516b94307e622a84ae1a0225de6825e432f1303c4",
+    ".bkit/templates.md": "e54a7f239e4ec1b8e2e321f34b6a5f492482f035bcc67df1184fb06ea6859f14",
     "docs/templates/bkit-audit-adoption.md": "2d3da1e6206ebc69376e42470d26946683b125bcc548b7b5497c47472258e09b",
     ".bkit/cloud.md": "945c4abe584a15aeca979d5e13b2ea5f8915c5198dc8dd9226b1d020118c4c7d",
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "13157854cc2de92f31b1f535113b6ef563ea5e86536f547f8515540e3e58b8f5",
     ".bkit/jsonl.md": "77325221a83e5ce9602c0458aceb23e231497e985ee72cfd4133d1b54fd2e56d",
-    ".bkit/providers.md": "e89f80eca993e181e7fb12f3d63c00e91c47f5c2ae492143fefa333a4e22a2f7",
-    ".bkit/prompts.md": "48956eff443931ef287a8dd69f2b1ca2745cc5188362d9767e5c6068b6be7450",
+    ".bkit/providers.md": "8d66b8e909f69f007e69d2e4560ede9b29df42c0ac15f32e39b115acce4b64c8",
+    ".bkit/prompts.md": "61543356bdfbdd1d588e532a7170563e3e2405e4efa0c69f2db3645f05e18b6a",
     ".bkit/trackers.md": "b147dc95a590d918d76f94f001d3fc75795a5a0039be634c214ee2d94799111d",
     ".bkit/workflows.md": "4fa596e29f096c0a7e8d57ececfea3440ef11c74fb6d5aa240a2dbefe9f26e2a",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
diff --git a/DETAILS.md b/DETAILS.md
index 84fdf690e..8860512e4 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -345,7 +345,7 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>279 symbols · 18 files"]
+    n_bkit_core_engine_checks["checks<br/>284 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2073 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
@@ -368,9 +368,9 @@ flowchart LR
   n_bkit_core_engine_install -->|19| n_bkit_core_engine_checks
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
+  n_bkit_core_engine_checks -->|15| n_bkit_core_engine_cli
   n_bkit_core_engine_commands -->|15| n_bkit_core_engine_cli
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_checks -->|14| n_bkit_core_engine_cli
   n_bkit_core_engine_checks -->|13| n_bkit_core_engine_ledgers
   n_bkit_core_engine_render -->|12| n_bkit_core_engine_shared
   n_bkit_core_engine_install -->|11| n_bkit_core_engine_ledgers
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 9a04a4402..8586599dc 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -124,7 +124,7 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>279 symbols · 18 files"]
+    n_bkit_core_engine_checks["checks<br/>284 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2073 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
@@ -147,9 +147,9 @@ flowchart LR
   n_bkit_core_engine_install -->|19| n_bkit_core_engine_checks
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
+  n_bkit_core_engine_checks -->|15| n_bkit_core_engine_cli
   n_bkit_core_engine_commands -->|15| n_bkit_core_engine_cli
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_checks -->|14| n_bkit_core_engine_cli
   n_bkit_core_engine_checks -->|13| n_bkit_core_engine_ledgers
   n_bkit_core_engine_render -->|12| n_bkit_core_engine_shared
   n_bkit_core_engine_install -->|11| n_bkit_core_engine_ledgers
@@ -253,7 +253,7 @@ flowchart LR
       end
       n_bkit_core_engine_checks_status_holes["status-holes<br/>46 symbols · 1 files"]
       subgraph gn_bkit_core_engine_checks_tips[".bkit/core/engine/checks/tips"]
-        n_bkit_core_engine_checks_tips_catalogue["catalogue<br/>7 symbols · 1 files"]
+        n_bkit_core_engine_checks_tips_catalogue["catalogue<br/>12 symbols · 1 files"]
         n_bkit_core_engine_checks_tips_detect["detect<br/>42 symbols · 1 files"]
         n_bkit_core_engine_checks_tips_index["index<br/>28 symbols · 1 files"]
       end
@@ -374,6 +374,7 @@ flowchart LR
   n_bkit_core_engine_checks_after_tools -->|22| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
+  n_bkit_core_engine_checks_tips_catalogue -->|20| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_locks -->|20| n_bkit_core_engine_commands_lib
@@ -409,7 +410,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_install_modules_opencode -->|15| n_bkit_core_engine_install_write
-  n_bkit_core_engine_checks_tips_catalogue -->|15| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_checks_after_managed -->|14| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_checks_before_repo -->|14| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_install_install -->|14| n_bkit_core_engine_render_models
diff --git a/docs/setup.md b/docs/setup.md
index c02c65a90..4251b3800 100644
--- a/docs/setup.md
+++ b/docs/setup.md
@@ -89,7 +89,7 @@ Not applicable: bkit runs as a CLI. Its integration tests create disposable loca

<!-- prettier-ignore -->
 | Symptom | Cause | Fix |
 | --- | --- | --- |
 | The pre-push hook reports an untrusted `.envrc`. | direnv authorizes each checkout separately. | Review the file and run `direnv allow .` in the folder you push from. `bkit worktrees setup` can authorize a linked worktree when both copies match. |
-| GitHub works in a terminal but the host cannot see its token. | A macOS app started from the Dock can miss the shell environment. | Launch the host from the direnv-loaded shell. For Cursor, quit it first and run `pnpm bkit cursor`. |
+| GitHub works in a terminal but the host cannot see its token. | A macOS app started from the Dock can miss the shell environment. | Launch the host from the direnv-loaded shell, or quit the app first and run `pnpm bkit cursor`, `pnpm bkit opencode` or `pnpm bkit antigravity`. |
 | A clean checkout reports missing Vale styles. | The downloaded `write-good` directory is ignored by Git. | Run `vale sync` with access to the style package, then `pnpm bkit:lint:prose`. |
 | `bkit check` reports drift after a package update. | The managed files still reflect the previous install. | Review and refresh them with `pnpm bkit upgrade`, then rerun `pnpm bkit check`. |
 | A bare `bkit install` exits with a usage error. | A new installation needs a host or tracker selection. | Select the desired host from [the installation guide](../.bkit/install.md). Use `pnpm bkit upgrade` to refresh the hosts already installed. |
diff --git a/docs/testing.md b/docs/testing.md
index d48034685..64378b35c 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -834,7 +834,7 @@ The same file's `fingerprint:` cases cover the allowlist-fingerprint compare: a
 | --- | --- | --- |
 | `commands/workflow/runtime.test.ts` | Unit (fake `gh` on `PATH`) | `runtime`/capability table mapping incl. `UNKNOWN` + `CLOUD_CURSOR` (marker read from the main checkout inside a worktree), `runtimeHeadless` per runtime and re-derived by `assert`; explicit-falsy vs unset; `gh` probe and exit 127; `worktreePath` mint-vs-adopt; `runtime row` round-trip and NDJSON append; `runtime assert` exits |
 | `tests/shell/bkit-cloud-bootstrap-preflight.bats` | Shell (cross-process, fake `gh`, built `bkit`) | `GH_TOKEN`/`GITHUB_TOKEN` precedence over `--with-token`; loud `RUNTIME_GITHUBCLI` record; non-blocking dual-lane WARNING gating; loud skip without bkit; provision recipes via `bkit context provision`, a failed one on stdout and in `.bkit/.unavailable`; the allowlist fingerprint compare (unset, malformed, mismatched, unavailable, match), every warning also on stdout with stderr discarded, and a malformed value never printed |
-| `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | Unit | `.mcp.json`/template `X-MCP-Toolsets` include `actions`; live == real `buildMcpJson("github")` render of the template |
+| `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | Unit | `.mcp.json`/template `X-MCP-Toolsets` include `actions`; live == real `buildMcpJson("github")` render of the template; tracker-filtered Claude and Cursor renders; `providers.md` § MCP config asymmetry — GitHub tracker token-exposure guards; live `.codex/config.toml`, `.opencode/opencode.json` (2-space expanded JSON and `/bin/bash -c` Serena lookup) and shipped `scripts/serena/bkit-serena.*` snippets round-tripping through `listMcpServers`, `listAntigravityGlobalMcpServers`, `missingMcpHosts` and `codexUnapprovedMcpServers` with zero missing or unapproved hosts |
 | `.bkit/core/engine/audits/templates/template-no-userpath.test.ts` | Unit | No leaked `/Users/<name>`\|`/home/<name>` absolute path in the shipped plan and audit templates or their repo copies. bkit's own `bkit:gate:min` runs it, because a min push can edit an audit template's `Project Instructions` section. |
 | `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` | Unit | Every runtime capability key a workflow acts on (`runtimeWorktrees` / `runtimeGithubCli` / `runtimeHeadless`; `runtimeDevPushes` is read by `bkit branches land`, not prose) has >=1 reader in `.bkit/core/workflows/`; `CAN_SLEEP` absent; one identical `gh MCP fallback` header line whose `transport-row` passes `--file`; no raw call-site CI-wait `sleep` — presence, not behaviour |
 
@@ -936,7 +936,8 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` (`.husky/pre-push PR conflict`) | Integration (real git repos, stub `gh`, both hook copies) | The PR conflict check: a conflicting base blocks before `bkit check` (also on a min push) and names the files; a clean merge, no open PR, a `dev` push, a fork PR with the same head name, a missing `gh`, a failed fetch, a shallow clone and a full `gh` page run the gates, warning where the answer is unknown; a union-ledger-only conflict blocks; a single-branch fetch refspec does not false-block; `BKIT_PR_CONFLICT_CHECK=false` skips the check with one line. |
 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` (`.husky/pre-push direnv`) | Integration (stub `direnv` and `pnpm`, both hook copies) | The inner run goes through `direnv exec .` and the gate sees the `.envrc` variables; an untrusted `.envrc` blocks before `bkit check` with direnv's message and the `direnv allow .` fix; a trusted `.envrc` that fails to load blocks with direnv's own output and no `direnv allow .` advice; no `.envrc`, no `direnv` on `PATH` or `CI` set skip direnv. |
 | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` (`.husky/pre-push min push`) | Integration (real temp git repos, stub `pnpm` and `gh`, the built CLI, both hook copies) | The min push: a push that changes only plan logs and ledgers runs `bkit check` and `bkit:gate:min`, not the full gate, and a code file in the push runs the full gate; once a code head has passed the full gate in an earlier push, a bookkeeping commit or an empty commit on top of it runs only `bkit:gate:min`, while a remote code head with no passed run, or code on another ref in the same push, runs the full gate; under a `[skip ci]` head, code to `dev` or `main` blocks before any gate naming the CI-suppressing token, a plan-and-ledger-only push to `dev` or `main` runs the light gate, and an audit report or an audit-template project section is allowed to `dev` with the light gate and blocked before any gate on `main` naming the file, also when one push updates both `dev` and `main`; the dev-only audit sentence prints once for an audit report pushed to `main`, and not for code to `main` or for a push to `main` with no `origin/main`, which blocks as not proven a min push; a code push to `dev` under a clean head runs the full gate. On `.husky/pre-push` only, a min push skips `bkit:check:dist` and `bkit:lint:workflows`, a code push runs both with `bkit:check:dist --ref=` set to the pushed commit, the commit pushed to `dev` wins over the branch commit, and a push with neither runs `bkit:check:dist` with no argument. |
-| `.bkit/core/engine/checks/tips/catalogue.test.ts` | Unit | The `pre-push-pr-conflict` tip fires for a `.husky/pre-push` without `merge-tree` or `PUSH_BRANCH_SHA=`, and not for one with both or for no hook. The `project-goals` tip fires for a rules file with no `## Project Goals` heading or only commented examples, and stays quiet for one goal bullet (`-`, `*` or numbered), a goal in a second section, or no rules file; its ask says to fill an existing section instead of adding a second. |
+| `.bkit/core/engine/checks/tips/detect.test.ts` | Unit | `listMcpServers` across `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and symlink-checked enabled `.agents/plugins/<name>/mcp_config.json` (`url` and `serverUrl`, disabled entries skipped, Codex `.tools.` subtables / comments / single quotes / trailing `enabled = false` handled); `listAntigravityGlobalMcpServers` across `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` explicit path, `""` disable and `~/.gemini/config/mcp_config.json` fallback without leaking into repo-local `listMcpServers` or `unlockedMcpServers`; `missingMcpHosts` per installed host (global or plugin Antigravity `mcp_config.json`, hostless fallback); `extractMcpServers`-scoped `codexUnapprovedMcpServers`; `claudeSettingsHas`, `codexTopLevelHas`, `hasLintStagedConfig`, `hasJsTestRunner`, `hasTestLinter`, `readsBkitText` and `hasUnsharedFriction`. |
+| `.bkit/core/engine/checks/tips/catalogue.test.ts` | Unit | Catalogue invariants (unique ids, valid `.bkit/templates/` paths in `ask`, `.bkit/*.md` `§` headings in `steps`, per-workflow lead tips); `serena` firing until every installed host and `.serena/project.yml` are configured, resolving per-host targets (`agy mcp add` and `scripts/serena/bkit-serena.*`) or copy-only `project.yml`; `codex-mcp-approval` firing on `mcp-servers`-listed Codex tables missing `default_tools_approval_mode = "approve"` and resolving unapproved server names; `mcp-scope` firing across all five repo-local MCP files (including Antigravity plugin `mcp_config.json`) and resolving only offending files; `launchd` firing on `darwin` whenever any host is installed; `pre-push-pr-conflict`, `project-docs`, `bkit-upgrade`, `project-goals` and `share-friction`. |
 | `.bkit/core/engine/audits/repo/rules-sync.test.ts` (`Project Goals`) | Unit | The shipped `.bkit/core/.agents/rules.md` holds `## Project Rules`, `## Project Goals` and `## Project Settings` in that order below `bkit:end`, with no goal bullet and no project rule outside an HTML comment. |
 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | Unit | `scripts/gate/bkit-text-ceiling.mjs check` fails above the ceiling (naming total, ceiling, grown files and the raise command), passes at it, fails below it (naming `lower`); `raise` without a reason, `raise` from a non-terminal caller (no flag or variable skips this) and `lower` when above refuse and leave the record unchanged; `raise` at a terminal shows old and new ceilings and writes only after the typed confirmation; a missing or empty folder and an invalid-JSON record outside a merge fail with one line naming the record path read; in real temp git repos, `lower` settles a merge or rebase record conflict to the current total with the higher side's reason (ours on a tie) and leaves the record unstaged, applies the merge rule to a rebase that carries a raise above ours' ceiling, refuses (record bytes unchanged) a total above the merge rule, above the higher side when both sides raised, or above the smaller of ours and ours + theirs - base in a revert, cherry-pick, `git apply -3` or `git am -3`, and in a revert or `cherry-pick -n` while a rebase is paused, and refuses while a prompt file is unmerged, record in conflict or not; `lower` and `raise` count the staged text (a staged new file and a file deleted on disk but still in the index count, an unstaged edit or new file does not and is named as not counted, a line-ending rule alone names nothing, a folder with files on disk and none staged is refused with the `git add` hint, a leaked `GIT_DIR` does not change which index is counted), `lower` names every counted staged change not yet committed and prints no such note when the index equals `HEAD`, so a record it writes passes `check` on a commit that carries those changes; `check` inside a git repo counts disk and fails below on an unstaged shrink; a record checked out from one side but still unmerged counts as a conflict; `check` and `raise` on a conflicted record name `lower`; growth names only files that grew since the record's last commit; bkit's own folders sit at the committed ceilings. |
 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | Integration | The rules-read advisory on the hosts with no session-start event: the OpenCode plugin driven through both the 1.x `server()` and 2.0 `setup()` shapes, and the rendered Codex and Antigravity `bkit-rules.cjs` hooks spawned as their host runs them — advisory once per session (also when the state dir cannot be written: per-user state dir, in-process memory for OpenCode), fail-open, no `AGENTS.md`; the shell and JS parts hold the byte-identical advisory string. |
@@ -989,7 +990,8 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/templates/template-ci-yml.test.ts` | Unit (YAML via the `yaml` devDependency; `tests/fixtures/gh/` stub) | The template `bkit-ci.yml`, placeholders filled, parses as YAML with the capstone needing every other job, passes actionlint (skipped when absent); `bkit runs gate` finds the capstone among the template's job names and refuses when it fails; in both the repo and the template workflow, `Check Capability Register` runs on `pull_request` (no event filter on its step or job `if:`, `pull_request` in `on:`). |
 | `.bkit/templates/scripts/ci/bkit-check-capstone.test.mjs` | Standalone `node` (also `scripts/ci/`) | The capstone verdict, one environment per case: a lane that failed / skipped / was cancelled, a lane that ran under `run_level=none`, a lane that succeeded with 0 tests or a non-numeric count (`0`, `00`, `abc`, `-3`), a plan that is not JSON / not an object / has no `run_level`, a failed scope job, no `LANES`; exemptions (`EMPTY_COUNT=warn`, `run_level=none` with every lane skipped); exit code and `::error::` lines through the command line. |
 | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | Unit | Runs each copy-and-own `.test.mjs` (`bkit-check-capstone`, `bkit-check-dependency-audit`, `bkit-check-accepted-divergences`, `lanes/bkit-resolve-push-base`) as a child process; dependency-audit gate unit cases; both workflows' capstone steps call `bkit-check-capstone.mjs` with every lane in `needs` wired in, behind an ungated `actions/checkout`; the template step run in a temp dir reds with no script, passes with it, reds on a 0-test lane. |
-| `.bkit/core/engine/audits/templates/templates-content.test.ts` | Unit | Template `bkit-ci.yml` content guards (no private-repo auth, `[verbose ci]` knob, promotion-lag step, injection-safe PR title) and the parsed capstone `if: ${{ !cancelled() }}` and the concurrency group / default-branch queueing. No whole-file snapshot. |
+| `.bkit/core/engine/audits/templates/templates-content.test.ts` | Unit | Template `bkit-ci.yml` content guards (no private-repo auth, `[verbose ci]` knob, promotion-lag step, injection-safe PR title), parsed capstone `if: ${{ !cancelled() }}` and concurrency group / default-branch queueing; multi-host Serena snippets (`bkit-serena.{mcp.json,codex.toml,opencode.json,antigravity.json}` and `bkit-serena-mcp.sh` executed under restricted `PATH` against a stub `serena` binary); `.codex` and `.agents/plugins` exclusions across `.serena/project.yml`, `.graphifyignore`, `.vale.ini` and `.github/renovate.json5`; five-host macOS GUI list in `bkit-launchd.env.example`. No whole-file snapshot. |
+| `.bkit/core/engine/audits/templates/context-templates.test.ts` | Unit | `.bkit/templates/context/*.md` fetch and provision block structure, credential-less self-skip, source-side output bounds, `# Customise:` footer and CI workflow scoping; `bkit-serena.md` provision block exiting 1 with `serena unavailable: uv not installed` when `serena` and `uv` are absent; `bkit-tavily.md` skip fallback naming Claude, Codex, Antigravity, Cursor and OpenCode web tools; live `.agents/context.md` consumer `serena` and `tavily` block parity. |
 | `.bkit/core/engine/audits/templates/template-path-refs.test.ts` | Unit | No workflow, prompt or `.bkit/instructions.md` clause text names a template path. The forbidden names come from `.bkit/templates/` itself (its CI workflow files, `scripts/` folders) plus `.husky/`, `.vale*`, `lintstagedrc.example.json`, `prettierignore.example`, `slop-scan.config.json` and `.envrc`, so a new template is covered without editing the test. |
 | `.bkit/core/engine/audits/templates/template-shape.test.ts` | Unit | Every doc template opens with `<!-- bkit:start -->`, the managed marker, then its `<!-- Note: … -->`; the plan template holds no agent instruction (no `CRITICAL`, `**Agent:**`, `**Rules:**` or standing `NEVER` / `ALWAYS` / `MUST` / `ONLY` outside that note) and keeps its headings in order plus the lines `ledgers.ts` and `tests.ts` parse; no audit template keeps a rule `bkit-audit-generate` now carries, and each keeps `Step 1 — Previous Run` with its `Done when`; only `bkit-build-plan-tasks` says not to stop for permission at gates; no plan prompt defers a rule to the template; each audit template's Findings table carries Title and Key columns. |
 | `.bkit/core/engine/commands/workflow/audit-report.test.ts` | Unit | `parseAuditReport` reads IDs, severities, titles and keys from an audit report's Findings table; a row with an unknown key or an empty severity is refused, naming its ID; an `Evidence` cell with a backslash is read, a lone short `None` row means no finding, and a `Location` that is not `path:line` is refused, naming its ID. |
