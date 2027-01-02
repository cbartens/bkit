diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 87d7a3e44..11a4a1719 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -61,30 +61,35 @@ A host with a subscription has a pinned provider and a flag that takes no value
 
 #### Codex sandbox profile for worktrees
 
-Under `sandbox_mode = "workspace-write"`, Codex mounts `<repo>/.git` read-only, which blocks `git worktree add` during `bkit worktrees setup`. To allow feature worktrees while keeping `.codex` and `.agents` read-only, add this profile to `~/.codex/config.toml`:
+Under `sandbox_mode = "workspace-write"`, Codex mounts `<repo>/.git` read-only, which blocks `git worktree add` during `bkit worktrees setup`. `bkit install` and `bkit upgrade` write this profile into the project `.codex/config.toml`, which allows feature worktrees while `.codex` and `.agents` stay read-only:
 
 ```toml
 default_permissions = "bkit"
+approval_policy = "on-request"
 
 [permissions.bkit]
 extends = ":workspace"
 network.enabled = true
 
+[permissions.bkit.filesystem]
+"~/.cache/bkit" = "write"
+"~/.local/share/direnv/allow" = "write"
+
 [permissions.bkit.filesystem.":workspace_roots"]
 ".git" = "write"
 ".git/hooks" = "read"
 ```
 
+- The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
+- bkit merges only its own entries. It keeps your other keys and tables, and any stricter value you set on one of its keys.
+- Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
 - Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
-- Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones.
-- To opt in per repository, put the profile in that repository's `.codex/config.toml`.
-- To opt in per session, put `default_permissions = "bkit"` and `[permissions.bkit]` in `~/.codex/bkit.config.toml` and run `codex --profile bkit`, or keep `default_permissions = ":workspace"` with `[permissions.bkit]` in `~/.codex/config.toml` and run `codex -c default_permissions=bkit`.
-- Do not omit `default_permissions` in `~/.codex/config.toml` while defining `[permissions.bkit]`, because `codex-cli 0.166.0` requires `default_permissions` to load the profile.
+- Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones. Leave the home selector unset or `":workspace"`.
 - Keep `.git/config` writable so Git can record branch tracking config during worktree and push operations.
 - Setting `.git/hooks` read-only blocks direct hook edits, but it does not stop Git config directives inside `.git/config`.
 - `bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repositories, and it does not block direct `.git/config` edits or `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external`.
 - Use `[permissions.bkit]` only on trusted repositories.
-- `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`.
+- `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"`, sets both `sandbox_mode` and `default_permissions`, or names a `default_permissions` profile that the file does not define.
 - In Codex Desktop Worktree mode, `.git` inside a managed linked worktree (`~/.codex/worktrees/<id>/<repo>`) is a pointer file targeting `<main>/.git/worktrees/<id>`. Because `<main>/.git` sits outside the linked worktree root, `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repository root is also writable.
 
 ### Antigravity — installs as a workspace plugin
@@ -337,7 +342,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe

<!-- prettier-ignore -->
 | Host | Refused once, then the retry | Production ask | User-level permission file |
 | --- | --- | --- | --- |
 | Claude Code 2.1.353 | Proven in `acceptEdits`, `auto` and `bypassPermissions`, and in a subagent, which keeps its own hold: `git branch -D`, `git switch` and a feature push are refused once with the reason, and the identical retry runs. An untrusted workspace ignores the `permissions.allow` rules of `.claude/settings.json`, so the retry also needs an allow rule for the command (an `--allowedTools` flag or a trusted workspace); without one the permission system itself blocks the retry with "This command requires approval" | Proven: `git push origin main` and `gh pr merge` show Claude's own approval prompt, raised by the hook's `ask`, in `acceptEdits`, `auto` and `bypassPermissions` | `~/.claude/settings.json` |
-| Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id but carries its own `agent_id`, so its first refused-once call is held after the parent's | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml` |
+| Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id but carries its own `agent_id`, so its first refused-once call is held after the parent's | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml`, plus the project `.codex/config.toml` |
 | Cursor IDE 3.35.11 | With the shipped `.cursor/hooks.json`, all 7 hooks load: `cat .env` is refused once, and `--no-verify`, a force push and `bkit manage end` are hard-denied | `git push origin main` shows the hook's approval card, also under Run Mode `Run Everything (Unsandboxed)` | none: Run Mode and MCP enablement live in Cursor's app state; the IDE ignores `.cursor/cli.json` |
 | Grok Build 2.0.25 (Cursor CLI) | Not proven: no bkit hook sees a `Shell` call (gaps above). The `deny` rows of `.cursor/cli.json` and `.claude/settings.json` hold, and the default Auto-review classifier rejects a force push, `--no-verify` and `git stash drop` as retryable, not as policy denies | Not proven | `~/.grok/config.toml` (`[permission]`, `[features] cursor_hook_entries`); `~/.cursor/cli-config.json` is ignored |
 | OpenCode 2.6.5 | Proven with the shipped config, without `--auto`: `git switch`, a feature push, `git branch -D` and an off-list `curl` are refused once and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | None: `git push origin main` and `gh pr merge` are hard-denied with no prompt | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules). OpenCode Desktop keeps `Auto-accept permissions` in app state |
@@ -602,11 +607,20 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
-| Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | host defaults — bkit writes no `.codex/config.toml`. CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus an item for a defined `[permissions.<name>]` profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
-| MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes none) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none; Serena is the copy-in workspace plugin `.agents/plugins/bkit-serena/`) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
-| MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` | `permission` `"<s>_*": "allow"` |
+| Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | project `.codex/config.toml`, shipped with `default_permissions = "bkit"` and `approval_policy = "on-request"` (§ Codex sandbox profile for worktrees). CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus the **`bkit`** item for the shipped profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
+| MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes no `[mcp_servers.*]` table into the file) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none; Serena is the copy-in workspace plugin `.agents/plugins/bkit-serena/`) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
+| MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table, and on `[mcp_servers.<tracker>]`, in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` per listed server and for the configured tracker | `permission` `"<s>_*": "allow"` |
 | Local-only (not shipped) | `.claude/settings.local.json` (`additionalDirectories`, extra allows) | `~/.codex/config.toml` | `~/.gemini/config/mcp_config.json` + user-level settings / UI Permission Grants | Cursor project / user settings / MCP as needed | `~/.config/opencode/opencode.jsonc` or `opencode.json` → `permission.external_directory` |
 
+**User-setting advisories:** `bkit check` reads these user-level files and never writes them.
+
+- Claude `permissions.defaultMode` of `"manual"`, `"default"` or `"plan"`: set `"acceptEdits"` for chats, and pick **Bypass permissions** in a manager chat.
+- Antigravity **Request Review** preset (`AGENT_PERMISSION_PRESET_DEFAULT`): set **Auto** for chats, or **Turbo** for a manager chat.
+- Antigravity native `Deny` list lacking one of these grants, in a project that installs Antigravity: add each missing grant in **Tool Permissions → Terminal Commands**, which matches by literal command prefix.
+  - `command(git push --force)`, `command(git push -f)`, `command(git push origin main)`
+  - `command(git stash drop)`, `command(git stash clear)`, `command(sudo)`
+  - `command(bkit manage end)`, `command(./node_modules/.bin/bkit manage end)`
+
 **Install behaviour:** template drops, each a host-specific encoding of the same shared policy. No single canonical JSON exists. Each host's native form is kept in lockstep, and `.bkit/core/engine/install/modules/index.integration.test.ts` § permissions-parity asserts it. Machine-local paths stay out of templates.
 
 ### Network allowlist — one source, five hosts
@@ -636,12 +650,12 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg

<!-- prettier-ignore -->
 | Host | Where the allows live | Rule per server `<s>` |
 | --- | --- | --- |
 | **Claude** | `.claude/settings.json` `permissions.allow`, recorded in `.bkit/version` `claudeAllowDerived` so a server dropped from the block is pruned; `bkit uninstall` removes only the rows that record holds and lists other derived-looking rows for owner review | `mcp__<s>__*` (`.mcp.json` servers; claude.ai connectors in cloud sessions) + `mcp__claude_ai_<s>__*` (claude.ai connectors in the local CLI) |
-| **Codex** | `.codex/config.toml` `[mcp_servers.<s>]` (consumer-owned — bkit writes no `.codex/config.toml`) | `default_tools_approval_mode = "approve"` on each enabled listed server table (`codex-mcp-approval` setup tip fires when missing; unlisted servers keep Codex's default prompt) |
+| **Codex** | `.codex/config.toml` `[mcp_servers.<s>]` (consumer-owned — bkit writes the file's own entries, never an `[mcp_servers.*]` table) | `default_tools_approval_mode = "approve"` on each enabled listed server table and on `[mcp_servers.<tracker>]` (`codex-mcp-approval` setup tip fires when missing; unlisted servers keep Codex's default prompt) |
 | **Antigravity** | Antigravity UI Permission Grants (user-level — bkit writes none) | Grant tool permissions per MCP server in the Antigravity UI (neither `plugin.json` nor `mcp_config.json` has an auto-approve field) |
-| **Cursor** | Generated `.cursor/cli.json` `permissions.allow` — Cursor CLI + cloud agents. Grok Build 2.0.25 runs MCP tools with no prompt even with an empty `allow` list. Cursor IDE 3.35.11 ignores `.cursor/cli.json`: it lists a `.cursor/mcp.json` server as Disabled until it is turned on in `Customize → MCPs`, then runs its tools with no prompt except under the two `Allowlist` Run Modes | `Mcp(<s>:*)` |
+| **Cursor** | Generated `.cursor/cli.json` `permissions.allow` — Cursor CLI + cloud agents. Grok Build 2.0.25 runs MCP tools with no prompt even with an empty `allow` list. Cursor IDE 3.35.11 ignores `.cursor/cli.json`: it lists a `.cursor/mcp.json` server as Disabled until it is turned on in `Customize → MCPs`, then runs its tools with no prompt except under the two `Allowlist` Run Modes | `Mcp(<s>:*)`, for each listed server and the configured tracker |
 | **OpenCode** | Baked into `.opencode/opencode.json` → `permission` | `"<s>_*": "allow"`. OpenCode 2.6.5 reports an MCP tool as `tools.<s>.<tool>` (`tools.github.issue_read`) and runs it with no prompt without this row |
 
-**Spelling is per host:** a name matches a host config key or tool id verbatim, so list each spelling a host uses (`sentry` for a `.mcp.json` / `.codex/config.toml` / `.cursor/mcp.json` / `opencode.json` server, `Sentry` for the claude.ai connector). Do not hand-edit `.cursor/cli.json`, because it is regenerated whole on install/upgrade. On Codex, `codex-mcp-approval` compares enabled `[mcp_servers.<s>]` tables in `.codex/config.toml` against `mcp-servers`.
+**Spelling is per host:** a name matches a host config key or tool id verbatim, so list each spelling a host uses (`sentry` for a `.mcp.json` / `.codex/config.toml` / `.cursor/mcp.json` / `opencode.json` server, `Sentry` for the claude.ai connector). Do not hand-edit `.cursor/cli.json`, because it is regenerated whole on install/upgrade. On Codex, `codex-mcp-approval` compares enabled `[mcp_servers.<s>]` tables in `.codex/config.toml` against `mcp-servers` and the configured tracker. Without an approved `[mcp_servers.<tracker>]` table, Codex can use a host-bundled tracker connector, whose automatic reviewer can reject a tracker write.
 
 ### Serena worktree isolation
 
@@ -715,16 +729,16 @@ Unattended multi-issue managed runs depend as much on each host's execution sett
 <!-- prettier-ignore -->
 | Host | Ideal smooth-run settings | Worker and messaging behaviour | Status |
 | --- | --- | --- | --- |
-| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `bkit decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `bkit decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
-| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose the item for the `[permissions.bkit]` profile once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees) and `approval_policy = "on-request"`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
-| **Antigravity Desktop** | Run under the **Turbo** preset (`userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`; terminal sandbox off). **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (production stays hard-denied) |
-| **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and approves every `"ask"` row (§ Hooks). `--auto` covers only the chat open in the terminal and its child sessions. Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so the manager's `--auto` does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
-| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
+| **Claude Desktop** | Chats and subagents: `acceptEdits`. Manager and managed workers: **Bypass permissions**. Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `bkit decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `bkit decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
+| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose **`bkit`**, for chats, a manager and managed workers alike. The shipped `.codex/config.toml` defines that profile with `approval_policy = "on-request"` and the four `codex_app` approvals (§ Codex sandbox profile for worktrees). Set `approvals_reviewer` to `"user"` (strictest) or `"auto_review"` in your own config, in the manager chat and in worker chats: an owner answer needs no prompt under either. Existing chats keep their old settings, so start new chats after changing them. Remove legacy `sandbox_mode` / `[sandbox_workspace_write]` from every loaded Codex config file, because they mount `.git` read-only and silently override `default_permissions`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`, the `[mcp_servers.<tracker>]` table included. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
+| **Antigravity Desktop** | Chats and subagents: **Auto**. Manager and managed workers: **Turbo** plus the native `Deny` grants of § Permissions / auto-approve, which are the only hard stop for a `/swarm` worker. **Turbo** is `userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`, with the terminal sandbox off. **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (production stays hard-denied) |
+| **OpenCode** | Run the shipped `.opencode/opencode.json` without `--auto`, and keep Desktop **Auto-accept permissions** off. Both silently approve every `ask` row; bkit ships none, so keeping them off protects the rows you added. `--auto` keeps `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and covers only the chat open in the terminal and its child sessions (§ Hooks). Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so `--auto` on the manager does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
+| **Cursor** | For chats, managers and workers alike: in the IDE, pick Run Mode **Run Everything (Unsandboxed)** and enable the tracker MCP server in `Customize → MCPs`; on the CLI, pass `--force --approve-mcps`. `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows, the configured tracker included, for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
 
 **Cross-host levers that apply on every host:**
 
 - **Stray ask rules:** User-level and `.local` `permissions.ask` or prompt rules still pause a run even in permissive modes (`Bypass permissions` included). Keep only intentional owner-consent gates there and check `bkit check` advisories before starting a run.
-- **Matching manager and worker modes:** Manager and workers must share the same permission class so cross-session messages and wakes are not held or dropped. Verify the first spawned worker's mode before dispatching a full wave.
+- **Matching manager and worker modes:** On Claude Desktop, the manager and workers must share the same class of permission mode, so cross-session messages and wakes are not held or dropped. On Codex, the profile and `approval_policy` must match, while `approvals_reviewer` may differ by chat. Verify the first spawned worker's mode before dispatching a full wave.
 - **Worker checkout:** Verify the intended branch and absolute checkout path when a worker or reviewer starts, resumes or takes over. Use § Serena worktree isolation when inspecting another checkout. Parallel workers can use scoped text search.
 - **Workflow defaults and authority:** Keep non-grill workflow ask points at `ask: false`, settle fact- and goal-decided open questions by `Decision order`, and apply `.bkit/workflows.md` § Managed-run ask-point authority so routine pauses resolve without interrupting the owner.
 - **Local environment hygiene:** Run from the main checkout on `dev`, keep feature worktrees under `.worktrees/{FID}`, respect the machine load limit (`bkit.testing.maxLoadPerCore`) and shared test or database locks, and maintain at least 40 GB of free disk space before creating new worktrees.
diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index 412150e6c..841f8e688 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -308,19 +308,10 @@ describe("host-permissions", () => {
     expect(all).not.toContain("bkit upgrade");
   });
 
-  it("detectUserHostSettings › reports alignment-breaking user settings with the fix", () => {
-    writeUser(
-      "BKIT_CODEX_USER_CONFIG",
-      'approval_policy = "untrusted"\napprovals_reviewer = "user"\n',
-    );
+  it("detectUserHostSettings › raises no advisory for a Codex approvals_reviewer of user", () => {
+    writeUser("BKIT_CODEX_USER_CONFIG", 'approvals_reviewer = "user"\n');
 
-    const findings = detectUserHostSettings();
-
-    const policy = findings.find((f) => f.detect.includes("approval_policy"));
-    expect(policy).toBeDefined();
-    expect(policy?.detect).toContain(process.env["BKIT_CODEX_USER_CONFIG"]);
-    expect(policy?.action.trim().length).toBeGreaterThan(0);
-    expect(policy?.action).toContain("approval_policy");
+    expect(detectUserHostSettings()).toEqual([]);
   });
 
   it("detectUserHostSettings › user-level findings are advisories, never blockers", () => {
@@ -383,11 +374,6 @@ describe("host-permissions", () => {
     expect(finding?.severity).toBe("advisory");
     expect(finding?.detect).toContain(file);
     expect(finding?.detect).toContain("workspace-write");
-    expect(finding?.action).toContain('default_permissions = "bkit"');
-    expect(finding?.action).toContain('extends = ":workspace"');
-    expect(finding?.action).toContain('".git" = "write"');
-    expect(finding?.action).toContain('".git/hooks" = "read"');
-    expect(finding?.action).toContain("network.enabled = true");
     expect(finding?.action).toContain("sandbox_mode");
   });
 
@@ -418,7 +404,6 @@ describe("host-permissions", () => {
     expect(finding?.detect).toContain(file);
     expect(finding?.detect).toContain("sandbox_mode");
     expect(finding?.action).toContain("sandbox_mode");
-    expect(finding?.action).toContain("[permissions.bkit]");
   });
 
   it('emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode', () => {
@@ -451,57 +436,43 @@ describe("host-permissions", () => {
     expect(detectUserHostSettings()).toEqual([]);
   });
 
-  it("advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat", () => {
-    writeUser(
-      "BKIT_CODEX_USER_CONFIG",
-      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
-    );
+  it("advisory for Codex workspace-write names no Git exception for the home file", () => {
+    writeUser("BKIT_CODEX_USER_CONFIG", 'sandbox_mode = "workspace-write"\n');
 
     const findings = detectUserHostSettings();
     const finding = findings.find((f) => f.detect.includes("sandbox_mode"));
 
     expect(finding).toBeDefined();
-    expect(finding?.action).toContain('".git" = "write"');
     expect(finding?.action).not.toContain('".git/config" = "read"');
-    expect(finding?.action).toContain(".git/config");
   });
 
-  it("advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in", () => {
-    writeUser(
-      "BKIT_CODEX_USER_CONFIG",
-      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
-    );
+  it("advisory for Codex sandbox points at the project .codex/config.toml", () => {
+    writeUser("BKIT_CODEX_USER_CONFIG", 'sandbox_mode = "workspace-write"\n');
 
     const findings = detectUserHostSettings();
     const finding = findings.find((f) => f.detect.includes("sandbox_mode"));
 
     expect(finding).toBeDefined();
-    expect(finding?.action).toContain("network.enabled = true");
-    expect(finding?.action).toMatch(/all.*repos|every.*repo|workstation-wide|across all/i);
     expect(finding?.action).toContain(".codex/config.toml");
-    expect(finding?.action).toContain("--profile");
   });
 
-  it("advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in", () => {
+  it("advisory for Codex sandbox fires with and without a home default_permissions", () => {
     for (const content of [
-      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
-      'approval_policy = "never"\nsandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
+      'sandbox_mode = "workspace-write"\n',
+      'sandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
     ]) {
       writeUser("BKIT_CODEX_USER_CONFIG", content);
       const findings = detectUserHostSettings();
       const finding = findings.find((f) => f.detect.includes("sandbox_mode"));
 
       expect(finding).toBeDefined();
-      expect(finding?.action).toMatch(
-        /~\/\.codex\/bkit\.config\.toml|-c\s+default_permissions=bkit/,
-      );
     }
   });
 
-  it("advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it", () => {
+  it("advisory for Codex sandbox claims no protection from bkit guardrails", () => {
     for (const content of [
-      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
-      'approval_policy = "never"\nsandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
+      'sandbox_mode = "workspace-write"\n',
+      'sandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
     ]) {
       writeUser("BKIT_CODEX_USER_CONFIG", content);
       const findings = detectUserHostSettings();
@@ -509,31 +480,186 @@ describe("host-permissions", () => {
 
       expect(finding).toBeDefined();
       expect(finding?.action).not.toMatch(/rely on bkit(?:-guardrails| guardrails)/i);
-      expect(finding?.action).toMatch(/trusted repo/i);
-      expect(finding?.action).toMatch(/(?:does not|do not|cannot|won't)\s+block/i);
-      expect(finding?.action).toMatch(
-        /direct\s+`?\.git\/config`?|core\.fsmonitor|core\.sshCommand|credential\.helper|diff\.external/i,
-      );
     }
   });
 
-  it("advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in", () => {
+  it("advisory for Codex sandbox gives the same project-file fix for both home selectors", () => {
     for (const content of [
-      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
-      'approval_policy = "never"\nsandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
+      'sandbox_mode = "workspace-write"\n',
+      'sandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
     ]) {
       writeUser("BKIT_CODEX_USER_CONFIG", content);
       const findings = detectUserHostSettings();
       const finding = findings.find((f) => f.detect.includes("sandbox_mode"));
 
       expect(finding).toBeDefined();
-      expect(finding?.action).toContain("network.enabled = true");
       expect(finding?.action).toContain(".codex/config.toml");
-      expect(finding?.action).toContain("~/.codex/bkit.config.toml");
-      expect(finding?.action).toContain("codex --profile bkit");
-      expect(finding?.action).toMatch(/~\/\.codex\/bkit\.config\.toml.*codex --profile bkit/);
     }
   });
+
+  it("flags a home default_permissions profile the home file never defines and names the file", () => {
+    for (const content of [
+      'default_permissions = "bkit"\n',
+      "default_permissions = 'work'\n",
+      'default_permissions = "bkit"\n\n[permissions.other]\nextends = ":workspace"\n',
+    ]) {
+      const file = writeUser("BKIT_CODEX_USER_CONFIG", content);
+
+      const findings = detectUserHostSettings(tmpDir);
+
+      expect(findings, content).toHaveLength(1);
+      expect(findings[0]?.severity).toBe("advisory");
+      expect(findings[0]?.detect).toContain(file);
+      expect(findings[0]?.detect).toContain("default_permissions");
+      expect(findings[0]?.action).toContain(file);
+      expect(findings[0]?.action).toContain('default_permissions = ":workspace"');
+      expect(fs.readFileSync(file, "utf-8")).toBe(content);
+    }
+
+    // A selector the home file does define, a built-in one, or none at all is quiet.
+    for (const content of [
+      'model = "x"\n',
+      'default_permissions = ":workspace"\n\n[permissions.bkit]\nextends = ":workspace"\n',
+      'default_permissions = "bkit"\n\n[permissions.bkit]\nextends = ":workspace"\n',
+      'default_permissions = "bkit"\n\n[permissions.bkit.network]\nenabled = true\n',
+    ]) {
+      writeUser("BKIT_CODEX_USER_CONFIG", content);
+      expect(detectUserHostSettings(tmpDir), content).toEqual([]);
+    }
+
+    // The selector in the project file alone says nothing about the home file.
+    fs.mkdirSync(path.join(tmpDir, ".codex"), { recursive: true });
+    fs.writeFileSync(path.join(tmpDir, ".codex", "config.toml"), 'default_permissions = "bkit"\n');
+    writeUser("BKIT_CODEX_USER_CONFIG", "");
+    expect(detectUserHostSettings(tmpDir)).toEqual([]);
+  });
+
+  it("never recommends approval_policy never or on-failure or home network and Git exceptions", () => {
+    for (const content of [
+      'approval_policy = "untrusted"\napprovals_reviewer = "user"\n',
+      'approval_policy = "on-request"\napprovals_reviewer = "user"\n',
+    ]) {
+      writeUser("BKIT_CODEX_USER_CONFIG", content);
+      expect(detectUserHostSettings(tmpDir), content).toEqual([]);
+    }
+
+    for (const content of [
+      'sandbox_mode = "workspace-write"\n',
+      "sandbox_mode = 'workspace-write'\n",
+      'sandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
+      "sandbox_mode = 'workspace-write'\ndefault_permissions = 'bkit'\n",
+    ]) {
+      writeUser("BKIT_CODEX_USER_CONFIG", content);
+
+      const findings = detectUserHostSettings(tmpDir);
+      const sandbox = findings.find((f) => f.detect.includes("sandbox_mode"));
+
+      expect(sandbox, content).toBeDefined();
+      expect(sandbox?.action).toContain("sandbox_mode");
+      expect(sandbox?.action).toContain("[sandbox_workspace_write]");
+      expect(sandbox?.action).toContain(".codex/config.toml");
+      expect(sandbox?.action).toContain("**`bkit`**");
+      for (const finding of findings) {
+        expect(finding.action).not.toMatch(/"never"|"on-failure"/);
+        expect(finding.action).not.toMatch(/network\.enabled|"\.git"|\.git\/hooks/);
+      }
+    }
+  });
+
+  it("flags Claude defaultMode manual beside default and plan", () => {
+    for (const mode of ["manual", "default", "plan"]) {
+      const file = writeUser(
+        "BKIT_CLAUDE_USER_CONFIG",
+        JSON.stringify({ permissions: { defaultMode: mode } }),
+      );
+
+      const findings = detectUserHostSettings(tmpDir);
+
+      expect(findings, mode).toHaveLength(1);
+      expect(findings[0]?.id).toMatch(/^host-user-permission-mode-/);
+      expect(findings[0]?.severity).toBe("advisory");
+      expect(findings[0]?.detect).toContain(file);
+      expect(findings[0]?.detect).toContain(`"${mode}"`);
+      expect(findings[0]?.action).toContain("acceptEdits");
+      expect(findings[0]?.action).toContain("Bypass permissions");
+    }
+    for (const mode of ["acceptEdits", "bypassPermissions", "auto"]) {
+      writeUser("BKIT_CLAUDE_USER_CONFIG", JSON.stringify({ permissions: { defaultMode: mode } }));
+      expect(detectUserHostSettings(tmpDir), mode).toEqual([]);
+    }
+  });
+
+  it("flags the Antigravity Request Review preset AGENT_PERMISSION_PRESET_DEFAULT and not Auto or Turbo", () => {
+    const preset = (value: string): string =>
+      JSON.stringify({ userSettings: { permissionPreset: value } });
+    const file = writeUser(
+      "BKIT_ANTIGRAVITY_USER_CONFIG",
+      preset("AGENT_PERMISSION_PRESET_DEFAULT"),
+    );
+
+    const findings = detectUserHostSettings(tmpDir);
+
+    expect(findings).toHaveLength(1);
+    expect(findings[0]?.id).toMatch(/^host-user-permission-preset-/);
+    expect(findings[0]?.detect).toContain(file);
+    expect(findings[0]?.detect).toContain("Request Review");
+    expect(findings[0]?.action).toContain("AGENT_PERMISSION_PRESET_AUTO");
+    expect(findings[0]?.action).toContain("AGENT_PERMISSION_PRESET_TURBO");
+
+    for (const value of ["AGENT_PERMISSION_PRESET_AUTO", "AGENT_PERMISSION_PRESET_TURBO"]) {
+      writeUser("BKIT_ANTIGRAVITY_USER_CONFIG", preset(value));
+      expect(detectUserHostSettings(tmpDir), value).toEqual([]);
+    }
+  });
+
+  it("lists missing Antigravity Deny grants only when the project installs Antigravity", () => {
+    const grants = [
+      "command(git push --force)",
+      "command(git push -f)",
+      "command(git push origin main)",
+      "command(git stash drop)",
+      "command(git stash clear)",
+      "command(bkit manage end)",
+      "command(./node_modules/.bin/bkit manage end)",
+      "command(sudo)",
+    ];
+    const config = (deny: string[]): string =>
+      JSON.stringify({
+        userSettings: {
+          permissionPreset: "AGENT_PERMISSION_PRESET_TURBO",
+          globalPermissionGrants: { deny },
+        },
+      });
+    writeUser("BKIT_ANTIGRAVITY_USER_CONFIG", config([]));
+    expect(detectUserHostSettings(tmpDir)).toEqual([]);
+
+    fs.mkdirSync(path.join(tmpDir, ".agents", "plugins", "bkit"), { recursive: true });
+    fs.writeFileSync(path.join(tmpDir, ".agents", "plugins", "bkit", "plugin.json"), "{}\n");
+
+    const file = writeUser("BKIT_ANTIGRAVITY_USER_CONFIG", config([]));
+    const none = detectUserHostSettings(tmpDir);
+
+    expect(none).toHaveLength(1);
+    expect(none[0]?.severity).toBe("advisory");
+    for (const grant of grants) expect(text(none)).toContain(grant);
+    expect(none[0]?.action).toContain("Tool Permissions");
+    expect(none[0]?.action).toContain("~/.gemini/config/projects/");
+    expect(none[0]?.action).toMatch(/bkit does not write/);
+    expect(text(none)).not.toMatch(/\bAsk\b|command\([^)]*\*/);
+    expect(fs.readFileSync(file, "utf-8")).toBe(config([]));
+
+    const present = grants.filter((_, i) => i % 2 === 0);
+    const missing = grants.filter((_, i) => i % 2 === 1);
+    writeUser("BKIT_ANTIGRAVITY_USER_CONFIG", config(present));
+    const some = detectUserHostSettings(tmpDir);
+
+    expect(some).toHaveLength(1);
+    for (const grant of missing) expect(text(some)).toContain(grant);
+    for (const grant of present) expect(text(some)).not.toContain(grant);
+
+    writeUser("BKIT_ANTIGRAVITY_USER_CONFIG", config(grants));
+    expect(detectUserHostSettings(tmpDir)).toEqual([]);
+  });
 });
 
 it("a missing Grok owner-answer row raises no advisory", () => {
diff --git a/.bkit/core/engine/checks/after/host-permissions.ts b/.bkit/core/engine/checks/after/host-permissions.ts
index 9560d77b6..11bd6bb90 100644
--- a/.bkit/core/engine/checks/after/host-permissions.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.ts
@@ -8,6 +8,8 @@ import * as path from "node:path";
 import type { PreflightFinding } from "../before/index.js";
 import { parseJson, readTextFile } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
+import { tomlPaths } from "../../install/codex-config.js";
+import { detectInstalledHostModules } from "../../install/hosts.js";
 
 /** Longest an ask rule may be when shown in a finding, in characters. */
 const ASK_ENTRY_MAX = 200;
@@ -256,13 +258,36 @@ function codexTopLevel(text: string): string {
   return text.split(/^\s*\[/m)[0] ?? "";
 }
 
+/** A root string value, written in either TOML quote style. */
 function codexValue(top: string, key: string): string | null {
-  const hit = new RegExp(`^\\s*${key}\\s*=\\s*"([^"]*)"`, "m").exec(top);
-  return hit?.[1] ?? null;
+  const hit = new RegExp(`^\\s*${key}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "m").exec(top);
+  return hit?.[1] ?? hit?.[2] ?? null;
 }
 
+/** Whether the TOML text defines `[permissions.<name>]`, itself or through a sub-table or key. */
+function definesCodexProfile(text: string, name: string): boolean {
+  return tomlPaths(text).some(([table, profile]) => table === "permissions" && profile === name);
+}
+
+/** The literal command prefixes Antigravity's native `Deny` list needs. */
+const ANTIGRAVITY_DENY_GRANTS = [
+  "command(git push --force)",
+  "command(git push -f)",
+  "command(git push origin main)",
+  "command(git stash drop)",
+  "command(git stash clear)",
+  "command(bkit manage end)",
+  "command(./node_modules/.bin/bkit manage end)",
+  "command(sudo)",
+];
+
 // OpenCode has no separate global permission-mode preset; jsonAsks checks its permission rules.
-function alignmentFindings(host: Host, file: string, text: string): PreflightFinding[] {
+function alignmentFindings(
+  host: Host,
+  file: string,
+  text: string,
+  cwd: string,
+): PreflightFinding[] {
   const out: PreflightFinding[] = [];
   const push = (key: string, detect: string, action: string): void =>
     void out.push({
@@ -273,35 +298,31 @@ function alignmentFindings(host: Host, file: string, text: string): PreflightFin
     });
   if (host === "codex") {
     const top = codexTopLevel(text);
-    const policy = codexValue(top, "approval_policy");
-    if (policy !== null && policy !== "never" && policy !== "on-failure") {
-      push(
-        "approval-policy",
-        `approval_policy = "${policy}" makes Codex prompt for commands the guard refuses once.`,
-        `Set approval_policy to "never" or "on-failure" in ${file}, or run Codex with that setting per project. bkit does not write this file.`,
-      );
-    }
-    const reviewer = codexValue(top, "approvals_reviewer");
-    if (reviewer === "user") {
-      push(
-        "approvals-reviewer",
-        `approvals_reviewer = "user" routes every approval to a person.`,
-        `Remove approvals_reviewer or set it to "auto_review" in ${file}. bkit does not write this file.`,
-      );
-    }
     const sandboxMode = codexValue(top, "sandbox_mode");
     const defaultPermissions = codexValue(top, "default_permissions");
+    const sandboxFix = `Remove legacy sandbox_mode and any [sandbox_workspace_write] table from ${file}. Let the project .codex/config.toml that bkit writes supply the \`bkit\` profile, and pick the **\`bkit\`** item in the Codex Desktop picker. bkit does not write ${file}.`;
     if (sandboxMode !== null && defaultPermissions !== null) {
       push(
         "sandbox-override",
         `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`,
-        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories. To opt in per repository, configure .codex/config.toml. To opt in per session, put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit, or keep default_permissions = ":workspace" with [permissions.bkit] in ~/.codex/config.toml and run codex -c default_permissions=bkit (never omit default_permissions in ~/.codex/config.toml when defining [permissions.bkit]). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives. bkit-guardrails.cjs catches git config core.hooksPath only in trusted .codex/ repos and does not block direct .git/config edits or core.fsmonitor, core.sshCommand, credential.helper, or diff.external. Use [permissions.bkit] only on trusted repositories. bkit does not write this file.`,
+        sandboxFix,
       );
     } else if (sandboxMode === "workspace-write") {
       push(
         "sandbox-mode",
         `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`,
-        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories. To opt in per repository, configure .codex/config.toml. To opt in per session, put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit, or keep default_permissions = ":workspace" with [permissions.bkit] in ~/.codex/config.toml and run codex -c default_permissions=bkit (never omit default_permissions in ~/.codex/config.toml when defining [permissions.bkit]). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives. bkit-guardrails.cjs catches git config core.hooksPath only in trusted .codex/ repos and does not block direct .git/config edits or core.fsmonitor, core.sshCommand, credential.helper, or diff.external. Use [permissions.bkit] only on trusted repositories. bkit does not write this file.`,
+        sandboxFix,
+      );
+    }
+    if (
+      defaultPermissions !== null &&
+      !defaultPermissions.startsWith(":") &&
+      !definesCodexProfile(text, defaultPermissions)
+    ) {
+      push(
+        "permissions-selector",
+        `default_permissions = "${oneLine(defaultPermissions)}" names a profile this file never defines, so projects without that profile cannot load it.`,
+        `Set default_permissions = ":workspace" in ${file}. A project that needs a profile selects it in its own .codex/config.toml. bkit does not write ${file}.`,
       );
     }
     return out;
@@ -310,32 +331,52 @@ function alignmentFindings(host: Host, file: string, text: string): PreflightFin
   if (doc === null) return out;
   if (host === "claude") {
     const mode = asObject(doc["permissions"])?.["defaultMode"];
-    if (mode === "default" || mode === "plan") {
+    if (mode === "manual" || mode === "default" || mode === "plan") {
       push(
         "permission-mode",
-        `permissions.defaultMode = "${String(mode)}" prompts for edits and commands in every session.`,
-        `Set permissions.defaultMode to "acceptEdits" in ${file}. bkit does not write this file.`,
+        `permissions.defaultMode = "${mode}" prompts for edits and commands in every session.`,
+        `For chats, set permissions.defaultMode to "acceptEdits" in ${file}. For a manager chat, enable **Allow bypass permissions mode** in Settings > Code, then pick **Bypass permissions** in the chat's Permission mode. bkit does not write this file.`,
       );
     }
   }
   if (host === "antigravity") {
+    const userSettings = asObject(doc["userSettings"]);
     const preset =
-      asObject(doc["userSettings"])?.["permissionPreset"] ??
+      userSettings?.["permissionPreset"] ??
       doc["permissionPreset"] ??
       asObject(doc["permissions"])?.["preset"];
-    if (typeof preset === "string" && /ask|review|manual|strict|secure/i.test(preset)) {
+    const requestReview = preset === "AGENT_PERMISSION_PRESET_DEFAULT";
+    if (
+      typeof preset === "string" &&
+      (requestReview || /ask|review|manual|strict|secure/i.test(preset))
+    ) {
       push(
         "permission-preset",
-        `the permission preset "${preset}" prompts for commands the guard refuses once.`,
-        `Switch the Antigravity permission preset to Turbo in ${file} or the app settings. bkit does not write this file.`,
+        `${requestReview ? `the **Request Review** permission preset (${preset})` : `the permission preset "${preset}"`} prompts for commands the guard refuses once.`,
+        `Set the Antigravity permission preset to **Auto** (AGENT_PERMISSION_PRESET_AUTO) for chats, or **Turbo** (AGENT_PERMISSION_PRESET_TURBO) for a manager chat, in ${file} or the app settings. bkit does not write this file.`,
       );
     }
+    if (detectInstalledHostModules(cwd).has("antigravity")) {
+      const deny = asObject(userSettings?.["globalPermissionGrants"])?.["deny"];
+      const granted = new Set<unknown>(Array.isArray(deny) ? deny : []);
+      const missing = ANTIGRAVITY_DENY_GRANTS.filter((grant) => !granted.has(grant));
+      if (missing.length > 0) {
+        push(
+          "permission-grants",
+          `the native Deny list lacks ${missing.join(", ")}.`,
+          `Add each missing Deny grant in **Tool Permissions → Terminal Commands**. Matching is by literal command prefix (no \`*\`). Grants in a per-project file, ~/.gemini/config/projects/<uuid>.json, also count, though this check reads only ${file}. bkit does not write this file.`,
+        );
+      }
+    }
   }
   return out;
 }
 
-/** Ask rules and alignment-breaking settings in the user-level host files. Reads only. */
-export function detectUserHostSettings(): PreflightFinding[] {
+/**
+ * Ask rules and alignment-breaking settings in the user-level host files; `cwd` decides which
+ * hosts the project installs. Reads only.
+ */
+export function detectUserHostSettings(cwd: string = process.cwd()): PreflightFinding[] {
   const out: PreflightFinding[] = [];
   for (const spec of USER_FILES) {
     for (const file of userPaths(spec)) {
@@ -349,7 +390,7 @@ export function detectUserHostSettings(): PreflightFinding[] {
         asks = doc === null ? [] : jsonAsks(doc);
       }
       if (asks.length > 0) out.push(askFinding(idFor("host-user-ask", file), file, asks, false));
-      out.push(...alignmentFindings(spec.host, file, text));
+      out.push(...alignmentFindings(spec.host, file, text, cwd));
     }
   }
   return out;
diff --git a/.bkit/core/engine/checks/after/index.ts b/.bkit/core/engine/checks/after/index.ts
index 8b97ef3bb..881ca49dd 100644
--- a/.bkit/core/engine/checks/after/index.ts
+++ b/.bkit/core/engine/checks/after/index.ts
@@ -418,7 +418,7 @@ export function runPostInstallCheck(
   for (const f of detectCiRouterSecrets(cwd)) phase3.push(f);
 
   for (const f of detectHostPermissionAsks(cwd)) phase3.push(f);
-  for (const f of detectUserHostSettings()) phase3.push(f);
+  for (const f of detectUserHostSettings(cwd)) phase3.push(f);
 
   // bkit-cloud.yml also needs repo Actions write permissions + PR-creation
   // allowance, else `actions/checkout` and `gh pr create` 403. Detectable at the
diff --git a/.bkit/core/engine/checks/tips/catalogue.test.ts b/.bkit/core/engine/checks/tips/catalogue.test.ts
index b8d0e5435..762337254 100644
--- a/.bkit/core/engine/checks/tips/catalogue.test.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.test.ts
@@ -967,6 +967,31 @@ describe("SETUP_TIPS — detection", () => {
     expect(approvalTip!.fires(cwd)).toBe(false);
   });
 
+  it("codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved", () => {
+    const approvalTip = tip("codex-mcp-approval");
+    pkg({ tracker: { default: "github" } });
+    write(".codex/agents/x.toml");
+    write(
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\n<!-- mcp-servers:end -->\n",
+    );
+    write(".codex/config.toml", 'model = "x"\n');
+
+    expect(approvalTip.fires(cwd)).toBe(true);
+    expect(approvalTip.resolve!(cwd).ask).toContain("[mcp_servers.github]");
+
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.github]",
+        'url = "https://api.githubcopilot.com/mcp/"',
+        'default_tools_approval_mode = "approve"',
+        "",
+      ].join("\n"),
+    );
+    expect(approvalTip.fires(cwd)).toBe(false);
+  });
+
   it('codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve"', () => {
     const approvalTip = SETUP_TIPS.find((t) => t.id === "codex-mcp-approval");
     expect(approvalTip, "codex-mcp-approval tip is in the catalogue").toBeDefined();
diff --git a/.bkit/core/engine/checks/tips/catalogue.ts b/.bkit/core/engine/checks/tips/catalogue.ts
index 1e67e088a..d497d0cf2 100644
--- a/.bkit/core/engine/checks/tips/catalogue.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.ts
@@ -102,7 +102,7 @@ export const EVERY_CONTEXT: readonly TipsContext[] = [...ALL_WORKFLOWS, "audit",
 const CLOUD_STEPS = "`.bkit/cloud.md`; `.bkit/templates.md` § Cloud-agent workflow and § Cursor.";
 const SERENA_STEPS = "`.bkit/templates.md` § Serena.";
 const CODEX_APPROVAL_STEPS =
-  '`.bkit/providers.md` § MCP servers. Set `default_tools_approval_mode = "approve"` on each enabled `[mcp_servers.<name>]` table in `.codex/config.toml` that `.agents/context.md` lists in `<!-- mcp-servers:start -->`.';
+  '`.bkit/providers.md` § MCP servers. Set `default_tools_approval_mode = "approve"` on each enabled `[mcp_servers.<name>]` table in `.codex/config.toml` that `.agents/context.md` lists in `<!-- mcp-servers:start -->`, and on the issue tracker\'s `[mcp_servers.<tracker>]` table. Without the tracker table, Codex falls back to a host-bundled connector whose writes its reviewer can reject.';
 const MCP_SCOPE_STEPS =
   "`.bkit/providers.md` § MCP project scope. Lock the server URL to one account and project in every repo-local host MCP file (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, `.agents/plugins/<name>/mcp_config.json`; move project-locked Antigravity servers from `~/.gemini/config/mcp_config.json` into `.agents/plugins/<name>/mcp_config.json`), e.g. `https://mcp.sentry.dev/mcp/<org>/<project>`, `https://mcp.supabase.com/mcp?project_ref=<ref>&read_only=true`, `https://mcp.vercel.com/<team>/<project>`.";
 
@@ -297,7 +297,7 @@ function compactionWindowTipText(cwd: string): {
   };
 }
 
-/** The `codex-mcp-approval` tip's `ask` / `steps` naming unapproved listed Codex MCP servers. */
+/** The `codex-mcp-approval` tip's `ask` / `steps` naming the unapproved Codex MCP server tables. */
 function codexApprovalTipText(cwd: string): { ask: string; steps: string } {
   const servers = codexUnapprovedMcpServers(cwd)
     .map(formatCodexMcpTableRef)
@@ -307,7 +307,7 @@ function codexApprovalTipText(cwd: string): { ask: string; steps: string } {
       ? joinAnd(servers)
       : "each `mcp-servers`-listed `[mcp_servers.<name>]` table";
   return {
-    ask: `Add \`default_tools_approval_mode = "approve"\` to ${target} in .codex/config.toml (details: .bkit/providers.md § MCP servers).`,
+    ask: `Add \`default_tools_approval_mode = "approve"\` to ${target} in .codex/config.toml, adding a table that is missing (details: .bkit/providers.md § MCP servers).`,
     steps: CODEX_APPROVAL_STEPS,
   };
 }
@@ -573,9 +573,9 @@ export const SETUP_TIPS: readonly SetupTip[] = [
     id: "codex-mcp-approval",
     workflows: ALL_WORKFLOWS,
     title: "Let Codex run listed MCP tools without stopping",
-    line: "Codex stops to ask before calling tools on your allowed MCP servers, stalling unattended runs. Approve those servers in .codex/config.toml.",
-    why: 'Listing an MCP server in .agents/context.md approves it for Claude, Cursor and OpenCode, whereas Codex reads .codex/config.toml instead. Adding `default_tools_approval_mode = "approve"` to each listed `[mcp_servers.<name>]` table lets Codex call those tools without pausing while leaving unlisted servers prompt-gated.',
-    ask: 'Add `default_tools_approval_mode = "approve"` to each `[mcp_servers.<name>]` table in .codex/config.toml whose server is listed under `mcp-servers` in .agents/context.md (details: .bkit/providers.md § MCP servers).',
+    line: "Codex stops to ask before calling tools on your issue tracker and allowed MCP servers, stalling unattended runs. Approve those servers in .codex/config.toml.",
+    why: 'Listing an MCP server in .agents/context.md approves it for Claude, Cursor and OpenCode, whereas Codex reads .codex/config.toml instead. Adding `default_tools_approval_mode = "approve"` to the tracker table and each listed `[mcp_servers.<name>]` table lets Codex call those tools without pausing while leaving unlisted servers prompt-gated. Without the tracker table, Codex falls back to a host-bundled connector whose writes its reviewer can reject.',
+    ask: 'Add `default_tools_approval_mode = "approve"` to the issue tracker\'s `[mcp_servers.<tracker>]` table and to each table in .codex/config.toml whose server is listed under `mcp-servers` in .agents/context.md (details: .bkit/providers.md § MCP servers).',
     steps: CODEX_APPROVAL_STEPS,
     resolve: codexApprovalTipText,
     fires: (cwd) => hosts(cwd).has("codex") && codexUnapprovedMcpServers(cwd).length > 0,
diff --git a/.bkit/core/engine/checks/tips/detect.test.ts b/.bkit/core/engine/checks/tips/detect.test.ts
index 6e8437b1d..a9b6fe06a 100644
--- a/.bkit/core/engine/checks/tips/detect.test.ts
+++ b/.bkit/core/engine/checks/tips/detect.test.ts
@@ -710,6 +710,41 @@ describe("codexUnapprovedMcpServers", () => {
     expect(codexUnapprovedMcpServers(noContextDir)).toEqual([]);
   });
 
+  it("names the configured tracker when its Codex mcp_servers table is missing or not approved", () => {
+    const tracker = (name: string) =>
+      write("package.json", JSON.stringify({ bkit: { tracker: { default: name } } }));
+    const table = (name: string, ...lines: string[]) =>
+      write(
+        ".codex/config.toml",
+        [`[mcp_servers.${name}]`, 'url = "https://example.com/mcp"', ...lines, ""].join("\n"),
+      );
+    const approved = 'default_tools_approval_mode = "approve"';
+    writeMcpServersBlock([]);
+    tracker("github");
+
+    table("stripe", approved);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual(["github"]);
+    table("github");
+    expect(codexUnapprovedMcpServers(cwd)).toEqual(["github"]);
+    table("github", 'default_tools_approval_mode = "prompt"');
+    expect(codexUnapprovedMcpServers(cwd)).toEqual(["github"]);
+    table("github", "enabled = false", approved);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual(["github"]);
+    table("github", approved);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
+
+    // Listed under mcp-servers as well, the tracker is named once.
+    writeMcpServersBlock(["github"]);
+    table("github");
+    expect(codexUnapprovedMcpServers(cwd)).toEqual(["github"]);
+
+    writeMcpServersBlock([]);
+    tracker("linear");
+    expect(codexUnapprovedMcpServers(cwd)).toEqual(["linear"]);
+    tracker("none");
+    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
+  });
+
   it("codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers", () => {
     writeMcpServersBlock([
       "subtable_only",
diff --git a/.bkit/core/engine/checks/tips/detect.ts b/.bkit/core/engine/checks/tips/detect.ts
index 5fb8f180a..bb7a4f663 100644
--- a/.bkit/core/engine/checks/tips/detect.ts
+++ b/.bkit/core/engine/checks/tips/detect.ts
@@ -13,6 +13,7 @@ import { defaultStatus, fold, parse } from "../../ledgers/telemetry.js";
 import { BKIT_PACKAGE, cachedBkitOutdated } from "../../shared/bkit-latest.js";
 import { readDirNames, readJsonFile, readTextFile, statPath } from "../../shared/json.js";
 import { readDependencyNames, readPackageJson } from "../../shared/package-json.js";
+import { readBkitConfig } from "../../shared/settings.js";
 
 /** True when `rel` exists under `cwd`. */
 export const exists = (cwd: string, rel: string): boolean => fs.existsSync(path.join(cwd, rel));
@@ -195,29 +196,51 @@ function scanTomlLine(line: string, prev: TomlScanState): { text: string; state:
   return { text: out, state: { multiline, arrayDepth, braceDepth } };
 }
 
-function splitTomlStatements(toml: string): string[] {
-  const statements: string[] = [];
+/** One TOML statement: its comment-free text and the first and last line it spans. */
+export interface TomlStatement {
+  text: string;
+  start: number;
+  end: number;
+}
+
+/**
+ * Split `lines` into statements, joining multi-line strings, arrays and inline tables. `open` is
+ * true when a string or bracket never closes.
+ */
+export function scanTomlStatements(lines: readonly string[]): {
+  statements: TomlStatement[];
+  open: boolean;
+} {
+  const statements: TomlStatement[] = [];
   let state: TomlScanState = { multiline: null, arrayDepth: 0, braceDepth: 0 };
   let buffer = "";
-  for (const rawLine of toml.split(/\r?\n/)) {
+  let start = 0;
+  let pending = false;
+  for (const [index, rawLine] of lines.entries()) {
     const wasOpen = state.multiline !== null || state.arrayDepth > 0 || state.braceDepth > 0;
     const scanned = scanTomlLine(rawLine, state);
     state = scanned.state;
     if (!wasOpen && scanned.text.trim() === "" && state.multiline === null) continue;
     buffer = wasOpen ? `${buffer}\n${scanned.text}` : scanned.text;
+    if (!wasOpen) start = index;
     if (!wasOpen && buffer.trimStart().startsWith("[") && state.multiline === null) {
       state = { multiline: null, arrayDepth: 0, braceDepth: 0 };
     }
-    if (state.multiline === null && state.arrayDepth === 0 && state.braceDepth === 0) {
+    pending = state.multiline !== null || state.arrayDepth > 0 || state.braceDepth > 0;
+    if (!pending) {
       const trimmed = buffer.trim();
-      if (trimmed) statements.push(trimmed);
+      if (trimmed) statements.push({ text: trimmed, start, end: index });
       buffer = "";
     }
   }
-  return statements;
+  return { statements, open: pending };
 }
 
-function parseTomlStringLiteral(input: string): { value: string; rest: string } | null {
+function splitTomlStatements(toml: string): string[] {
+  return scanTomlStatements(toml.split(/\r?\n/)).statements.map((s) => s.text);
+}
+
+export function parseTomlStringLiteral(input: string): { value: string; rest: string } | null {
   const s = input.trimStart();
   if (s.startsWith('"""')) {
     let i = 3;
@@ -286,7 +309,7 @@ function parseTomlSimpleKey(input: string): { key: string; rest: string } | null
   return bare ? { key: bare[1]!, rest: bare[2]! } : null;
 }
 
-function parseTomlDottedKey(input: string): { keys: string[]; rest: string } | null {
+export function parseTomlDottedKey(input: string): { keys: string[]; rest: string } | null {
   const first = parseTomlSimpleKey(input);
   if (!first) return null;
   const keys = [first.key];
@@ -679,19 +702,20 @@ export function missingMcpHosts(cwd: string, name: string): ModuleFlag[] {
 /**
  * Enabled `[mcp_servers.<name>]` names in `.codex/config.toml` that appear in
  * `.agents/context.md`'s `mcp-servers` allowlist and lack
- * `default_tools_approval_mode = "approve"`.
+ * `default_tools_approval_mode = "approve"`, plus the configured tracker when the file has no
+ * enabled table for it that sets that mode.
  */
 export function codexUnapprovedMcpServers(cwd: string): string[] {
   const toml = readText(cwd, ".codex/config.toml");
-  if (!toml || !readText(cwd, ".agents/context.md")) return [];
-  const allowed = new Set(extractMcpServers(cwd));
-  if (allowed.size === 0) return [];
+  const allowed = new Set(readText(cwd, ".agents/context.md") ? extractMcpServers(cwd) : []);
   const tables = parseCodexMcpTables(toml);
-  return [
-    ...new Set(
-      tables.filter((t) => allowed.has(t.name) && t.approvalMode !== "approve").map((t) => t.name),
-    ),
-  ];
+  const unapproved = tables
+    .filter((t) => allowed.has(t.name) && t.approvalMode !== "approve")
+    .map((t) => t.name);
+  const tracker = readBkitConfig(cwd).issueTracker;
+  if (tracker !== "none" && !tables.some((t) => t.name === tracker && t.approvalMode === "approve"))
+    unapproved.push(tracker);
+  return [...new Set(unapproved)];
 }
 
 /**
diff --git a/.bkit/core/engine/commands/install/uninstall.ts b/.bkit/core/engine/commands/install/uninstall.ts
index f3be3cbb3..02c9ea7e2 100644
--- a/.bkit/core/engine/commands/install/uninstall.ts
+++ b/.bkit/core/engine/commands/install/uninstall.ts
@@ -37,6 +37,7 @@ import {
 } from "../../install/manifest.js";
 import { OPENCODE_PROVIDERS } from "../../shared/egress.js";
 import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
+import { CODEX_CONFIG_RELPATH, stripCodexConfigToml } from "../../install/codex-config.js";
 import { parseJson } from "../../shared/json.js";
 import {
   hashFile,
@@ -448,6 +449,24 @@ export function buildDecisionTable(
       continue;
     }
 
+    // Co-owned with the consumer: only bkit's entries leave, whatever the file's hash says.
+    if (entry.path === CODEX_CONFIG_RELPATH) {
+      const content = fs.readFileSync(absPath, "utf-8");
+      const stripped = stripCodexConfigToml(content);
+      table.push({
+        file: entry.path,
+        decision: stripped === null ? "delete" : stripped === content ? "preserve" : "strip-block",
+        reason:
+          stripped === null
+            ? "codex config — holds only bkit entries"
+            : stripped === content
+              ? "codex config — no bkit entry to strip"
+              : "codex config — strip bkit entries, preserve consumer lines",
+        format: entry.format,
+      });
+      continue;
+    }
+
     // Single dispatch on entry.format
     switch (entry.format) {
       case "json": {
@@ -736,7 +755,12 @@ export async function runUninstall(
       case "strip-block": {
         if (!ctx.dryRun) {
           try {
-            if (summary.format === "json") {
+            if (summary.file === CODEX_CONFIG_RELPATH) {
+              const stripped = stripCodexConfigToml(fs.readFileSync(absPath, "utf-8"));
+              if (stripped !== null) fs.writeFileSync(absPath, stripped, "utf-8");
+              result.stripped.push(summary.file);
+              console.log(`${ctx.logPrefix} strip-codex-entries: ${summary.file}`);
+            } else if (summary.format === "json") {
               // JSON deep-containment: strip bkit-owned scope, preserve consumer keys
               const templatePath = findTemplateSource(summary.file);
               if (templatePath === null || !fs.existsSync(templatePath)) {
diff --git a/.bkit/core/engine/commands/install/upgrade.integration.test.ts b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
index 98203c7b9..d55bfb484 100644
--- a/.bkit/core/engine/commands/install/upgrade.integration.test.ts
+++ b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
@@ -692,7 +692,8 @@ describe("#489 — managed-version marker on every file bkit writes", () => {
   // JSON (an object or array document) has no comment syntax, so it carries no marker.
   const isJson = (text: string): boolean => /^\s*[{[]/.test(text);
 
-  // Every non-JSON, non-template file the install left for git to track.
+  // Every non-JSON, non-template file the install left for git to track, without the co-owned
+  // `.codex/config.toml`, which carries no marker.
   function writtenFiles(): string[] {
     const r = spawnSync("git", ["ls-files", "--others", "--exclude-standard"], {
       cwd: tmpDir,
@@ -704,6 +705,7 @@ describe("#489 — managed-version marker on every file bkit writes", () => {
       .map((rel) => path.normalize(rel))
       .filter((rel) => !rel.startsWith(path.join(".bkit", "templates") + path.sep))
       .filter((rel) => rel !== path.join("docs", "areas.md"))
+      .filter((rel) => rel !== path.join(".codex", "config.toml"))
       .filter((rel) => !isJson(fs.readFileSync(path.join(tmpDir, rel), "utf-8")))
       .sort();
   }
@@ -896,6 +898,39 @@ describe("generated cloud setup docs through install, upgrade, check and uninsta
     expect(combinedOutput(install) + combinedOutput(upgrade)).not.toContain("known-secret");
   });
 
+  it(
+    "upgrade merges bkit keys into existing .codex/config.toml without dropping consumer mcp_servers",
+    () => {
+      expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
+      fs.writeFileSync(
+        path.join(tmpDir, "package.json"),
+        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
+        "utf-8",
+      );
+      expect(runCli(["install", "--codex"]).status).toBe(0);
+      const servers = [
+        "[mcp_servers.github]",
+        'url = "https://api.githubcopilot.com/mcp/"',
+        'bearer_token_env_var = "BKIT_GH_TOKEN"',
+        "",
+      ].join("\n");
+      const config = path.join(tmpDir, ".codex", "config.toml");
+      fs.writeFileSync(config, servers, "utf-8");
+
+      const upgrade = runCli(["upgrade", "--auto-apply"]);
+
+      expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
+      const merged = fs.readFileSync(config, "utf-8");
+      expect(merged).toContain(servers);
+      const root = merged.slice(0, merged.indexOf("\n["));
+      expect(root).toContain('default_permissions = "bkit"');
+      expect(root).toContain('approval_policy = "on-request"');
+      expect(merged).toContain("[permissions.bkit]");
+      expect(merged).toContain('extends = ":workspace"');
+    },
+    localLimit(180_000),
+  );
+
   it("a repo without the Antigravity host gets no Antigravity doc from install or upgrade", () => {
     expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
     const pkgPath = path.join(tmpDir, "package.json");
diff --git a/.bkit/core/engine/commands/install/upgrade.ts b/.bkit/core/engine/commands/install/upgrade.ts
index 9f8c0e495..e08fa2c2d 100644
--- a/.bkit/core/engine/commands/install/upgrade.ts
+++ b/.bkit/core/engine/commands/install/upgrade.ts
@@ -75,6 +75,7 @@ import {
   resolveClaudeDerivedAllows,
 } from "../../install/cloud-env.js";
 import { writeCodexRulesArtifact } from "../../install/shell-permissions.js";
+import { writeCodexConfigToml } from "../../install/codex-config.js";
 import {
   formatTrackerAdoptionOffer,
   syncTemplateCopies,
@@ -1085,6 +1086,13 @@ export async function runUpgradeCommand(upgradeFlags: UpgradeFlags): Promise<voi
         artifactWrites.push(art.path);
         console.log(`${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${art.path}`);
       }
+      // Co-owned with the consumer, so it gets no canonical hash.
+      const config = writeCodexConfigToml(cwd, upgradeFlags.dryRun);
+      if (config.wrote) {
+        console.log(
+          `${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${config.path}`,
+        );
+      }
     }
     if (renderModules.has("claude") && fs.existsSync(path.join(cwd, ".claude", "settings.json"))) {
       const enrichWs: WriteSet = { writes: [] };
diff --git a/.bkit/core/engine/install/cloud-env.test.ts b/.bkit/core/engine/install/cloud-env.test.ts
index a2d1ce337..59929bcae 100644
--- a/.bkit/core/engine/install/cloud-env.test.ts
+++ b/.bkit/core/engine/install/cloud-env.test.ts
@@ -1916,6 +1916,36 @@ describe("writeCursorCliPermissionsArtifact — .cursor/cli.json writer", () =>
     expect(writeCursorCliPermissionsArtifact(tmpDir, true).wrote).toBe(true);
     expect(fs.existsSync(path.join(tmpDir, rel))).toBe(false);
   });
+
+  it("cursor cli.json pre-approves the configured tracker once and skips tracker none", () => {
+    const permissions = (tracker: string) => {
+      write("package.json", JSON.stringify({ bkit: { tracker: { default: tracker } } }));
+      writeCursorCliPermissionsArtifact(tmpDir, false);
+      return JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8")).permissions as {
+        allow: string[];
+        deny: string[];
+      };
+    };
+
+    expect(permissions("github")).toEqual({
+      allow: ["Mcp(github:*)"],
+      deny: buildCursorShellDeny(),
+    });
+    expect(permissions("linear").allow).toEqual(["Mcp(linear:*)"]);
+    expect(permissions("none").allow).toEqual([]);
+
+    write(
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ngithub\nsentry\n<!-- mcp-servers:end -->\n",
+    );
+    expect(permissions("github").allow.toSorted()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
+    expect(permissions("jira").allow.toSorted()).toEqual([
+      "Mcp(github:*)",
+      "Mcp(jira:*)",
+      "Mcp(sentry:*)",
+    ]);
+    expect(permissions("none").allow.toSorted()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
+  });
 });
 
 describe("egress registry — completeness, invariants and the anti-widening gate", () => {
diff --git a/.bkit/core/engine/install/cloud-env.ts b/.bkit/core/engine/install/cloud-env.ts
index 9f9c0b4dd..8e823cbff 100644
--- a/.bkit/core/engine/install/cloud-env.ts
+++ b/.bkit/core/engine/install/cloud-env.ts
@@ -823,16 +823,19 @@ export const CURSOR_CLI_PERMISSIONS_RELPATH = path.join(".cursor", "cli.json");
 
 /**
  * Write `.cursor/cli.json` — the project-level Cursor CLI / cloud-agent permissions —
- * with one `Mcp(<server>:*)` allow per {@link extractMcpServers} entry and the `Shell(...)`
- * deny list from {@link buildCursorShellDeny}. bkit-owned and regenerated whole, like
- * `.bkit/allowlist.json`: hand edits do not survive, the `mcp-servers` block and the
- * hard-deny table are the sources. Call only when the cursor module is installed.
+ * with one `Mcp(<server>:*)` allow per {@link extractMcpServers} entry and for the configured
+ * issue tracker (unless `none`), and the `Shell(...)` deny list from
+ * {@link buildCursorShellDeny}. bkit-owned and regenerated whole, like `.bkit/allowlist.json`:
+ * hand edits do not survive; the `mcp-servers` block, `bkit.tracker` and the hard-deny table are
+ * the sources. Call only when the cursor module is installed.
  */
 export function writeCursorCliPermissionsArtifact(
   cwd: string,
   dryRun: boolean,
 ): { path: string; wrote: boolean } {
-  const allow = extractMcpServers(cwd).map((s) => `Mcp(${s}:*)`);
+  const tracker = readBkitConfig(cwd).issueTracker;
+  const servers = new Set([...extractMcpServers(cwd), ...(tracker === "none" ? [] : [tracker])]);
+  const allow = [...servers].map((s) => `Mcp(${s}:*)`);
   const rel = CURSOR_CLI_PERMISSIONS_RELPATH;
   const doc = { permissions: { allow, deny: buildCursorShellDeny() } };
   return { path: rel, wrote: writeGeneratedJson(cwd, rel, doc, dryRun) };
diff --git a/.bkit/core/engine/install/codex-config.test.ts b/.bkit/core/engine/install/codex-config.test.ts
new file mode 100644
index 000000000..70c67e885
--- /dev/null
+++ b/.bkit/core/engine/install/codex-config.test.ts
@@ -0,0 +1,277 @@
+// install/codex-config.test.ts — the non-destructive merge and strip of the project
+// `.codex/config.toml`.
+
+import { describe, expect, it } from "vitest";
+import { mergeCodexConfigToml, stripCodexConfigToml } from "./codex-config";
+
+const PLUGIN = "codex-app-tools@openai-bundled";
+const PLUGIN_HEADER = `[plugins."${PLUGIN}".mcp_servers.codex_app.tools]`;
+const TOOLS = [
+  "create_thread",
+  "send_message_to_thread",
+  "attach_worktree",
+  "set_thread_archived",
+] as const;
+
+/** The key of one entry: its full table and key path. */
+const at = (...segments: string[]): string => JSON.stringify(segments);
+
+const toolMode = (tool: string): string =>
+  at("plugins", PLUGIN, "mcp_servers", "codex_app", "tools", tool, "approval_mode");
+
+const CACHE_GRANT = at("permissions", "bkit", "filesystem", "~/.cache/bkit");
+const DIRENV_GRANT = at("permissions", "bkit", "filesystem", "~/.local/share/direnv/allow");
+
+/** Every entry bkit manages, with the value it writes. */
+const MANAGED: Record<string, string> = {
+  [at("default_permissions")]: "bkit",
+  [at("approval_policy")]: "on-request",
+  [at("permissions", "bkit", "extends")]: ":workspace",
+  [at("permissions", "bkit", "network", "enabled")]: "true",
+  [at("permissions", "bkit", "filesystem", ":workspace_roots", ".git")]: "write",
+  [at("permissions", "bkit", "filesystem", ":workspace_roots", ".git/hooks")]: "read",
+  [CACHE_GRANT]: "write",
+  [DIRENV_GRANT]: "write",
+  ...Object.fromEntries(TOOLS.map((tool) => [toolMode(tool), "approve"])),
+};
+
+/** A line without its comment; a `#` inside a quoted string is not one. */
+function uncomment(line: string): string {
+  const code = /^(?:"(?:[^"\\]|\\.)*"|'[^']*'|[^#"'])*/.exec(line)?.[0] ?? "";
+  return code.trim();
+}
+
+function keySegments(key: string): string[] {
+  return [...key.matchAll(/"((?:[^"\\]|\\.)*)"|'([^']*)'|([A-Za-z0-9_-]+)/g)].map(
+    (m) => m[1] ?? m[2] ?? m[3] ?? "",
+  );
+}
+
+/**
+ * Every `key = value` of a TOML text by full path, whether it is written under a table header
+ * or as a dotted key. Throws when a table or key is defined twice, which TOML rejects.
+ */
+function entries(toml: string): Record<string, string> {
+  const out: Record<string, string> = {};
+  const headers = new Set<string>();
+  let table: string[] = [];
+  const lines = toml.split(/\r?\n/);
+  for (let i = 0; i < lines.length; i += 1) {
+    const line = uncomment(lines[i] ?? "");
+    if (line === "") continue;
+    const header = /^\[(.+)\]$/.exec(line);
+    if (header) {
+      table = keySegments(header[1] ?? "");
+      if (headers.has(at(...table))) throw new Error(`table defined twice: ${line}`);
+      headers.add(at(...table));
+      continue;
+    }
+    const pair = /^((?:"(?:[^"\\]|\\.)*"|'[^']*'|[^="'])+)=(.*)$/.exec(line);
+    if (!pair) throw new Error(`not a TOML line: ${line}`);
+    let value = (pair[2] ?? "").trim();
+    while (value.startsWith("[") && !value.endsWith("]") && i + 1 < lines.length) {
+      i += 1;
+      value += uncomment(lines[i] ?? "");
+    }
+    const key = at(...table, ...keySegments(pair[1] ?? ""));
+    if (key in out) throw new Error(`key defined twice: ${key}`);
+    out[key] = /^(["']).*\1$/.test(value) ? value.slice(1, -1) : value;
+  }
+  return out;
+}
+
+/** The entries a consumer file holds; none when there is no file. */
+const entriesHeld = (toml: string | null): Record<string, string> => entries(toml ?? "");
+
+const text = (...lines: string[]): string => `${lines.join("\n")}\n`;
+
+const GITHUB_SERVER = [
+  "[mcp_servers.github]",
+  'url = "https://api.githubcopilot.com/mcp/"',
+  'bearer_token_env_var = "BKIT_GH_TOKEN"',
+  'http_headers = { "X-MCP-Toolsets" = "context,issues" }',
+].join("\n");
+
+const SERENA_SERVER = [
+  "[mcp_servers.serena]",
+  'command = "/bin/bash"',
+  "args = [",
+  '  "-c",',
+  "  'exec serena',",
+  "]",
+  'default_tools_approval_mode = "approve"',
+].join("\n");
+
+describe("codex config merge", () => {
+  it("merges bkit root keys above existing tables and preserves consumer keys and mcp_servers", () => {
+    expect(entries(mergeCodexConfigToml(null))).toEqual(MANAGED);
+
+    const tableFirst = text(GITHUB_SERVER, "", SERENA_SERVER);
+    const rootKeyFirst = text(
+      "# Summarise sessions at 300k tokens.",
+      "model_auto_compact_token_limit = 300000",
+      "",
+      GITHUB_SERVER,
+    );
+    for (const consumer of [tableFirst, rootKeyFirst]) {
+      const merged = mergeCodexConfigToml(consumer);
+      expect(entries(merged)).toEqual({ ...entries(consumer), ...MANAGED });
+      expect(merged).toContain(GITHUB_SERVER);
+      expect(mergeCodexConfigToml(merged)).toBe(merged);
+    }
+    expect(mergeCodexConfigToml(tableFirst)).toContain(SERENA_SERVER);
+    expect(mergeCodexConfigToml(rootKeyFirst)).toContain(
+      "# Summarise sessions at 300k tokens.\nmodel_auto_compact_token_limit = 300000\n",
+    );
+
+    const drifted = mergeCodexConfigToml(text('approval_policy = "never"', "", GITHUB_SERVER));
+    expect(entries(drifted)[at("approval_policy")]).toBe("on-request");
+
+    // A file that already holds every entry, in the dotted forms and with a multi-line array,
+    // comes back byte-identical.
+    const complete = text(
+      "# The consumer's own comment.",
+      "model_auto_compact_token_limit = 300000",
+      'default_permissions = "bkit"',
+      'approval_policy = "on-request"',
+      'approvals_reviewer = "auto_review"',
+      "",
+      "[permissions.bkit]",
+      'extends = ":workspace"',
+      "network.enabled = true",
+      "",
+      "[permissions.bkit.filesystem]",
+      '"~/.cache/bkit" = "write"',
+      '"~/.local/share/direnv/allow" = "write"',
+      "",
+      '[permissions.bkit.filesystem.":workspace_roots"]',
+      '".git" = "write"',
+      '".git/hooks" = "read"',
+      "",
+      SERENA_SERVER,
+      "",
+      PLUGIN_HEADER,
+      ...TOOLS.map((tool) => `${tool}.approval_mode = "approve"`),
+    );
+    expect(mergeCodexConfigToml(complete)).toBe(complete);
+  });
+
+  it("strips only bkit keys and tables on uninstall and returns null when empty", () => {
+    expect(stripCodexConfigToml(mergeCodexConfigToml(null))).toBeNull();
+
+    const consumer = text(
+      "model_auto_compact_token_limit = 300000",
+      'approvals_reviewer = "user"',
+      "",
+      GITHUB_SERVER,
+      "",
+      SERENA_SERVER,
+      "",
+      "[permissions.mine]",
+      'extends = ":workspace"',
+      "network.enabled = false",
+    );
+    const stripped = stripCodexConfigToml(mergeCodexConfigToml(consumer));
+
+    expect(stripped).not.toBeNull();
+    expect(entries(String(stripped))).toEqual(entries(consumer));
+    expect(stripped).toContain(GITHUB_SERVER);
+    expect(stripped).toContain(SERENA_SERVER);
+    expect(stripped).not.toContain("[permissions.bkit");
+    expect(stripped).not.toContain(PLUGIN);
+  });
+
+  it("keeps approvals_reviewer and codex_app plugin tool approvals verbatim and writes no absolute path", () => {
+    const otherPlugin = ['[plugins."mine@local"]', "enabled = true"].join("\n");
+    const existing = [
+      PLUGIN_HEADER,
+      'create_thread.approval_mode = "approve"',
+      'list_threads.approval_mode = "prompt"',
+    ];
+    const stricter = [PLUGIN_HEADER, 'create_thread.approval_mode = "prompt"'];
+    const cases = [
+      { consumer: null, kept: [] as string[] },
+      {
+        consumer: text(...existing, "", otherPlugin),
+        kept: [...existing, otherPlugin],
+      },
+      {
+        consumer: text('approvals_reviewer = "user"', "", ...stricter),
+        kept: ['approvals_reviewer = "user"', ...stricter],
+      },
+    ];
+
+    for (const { consumer, kept } of cases) {
+      const merged = mergeCodexConfigToml(consumer);
+      const found = entries(merged);
+
+      for (const line of kept) expect(merged).toContain(line);
+      const held = entriesHeld(consumer);
+      expect(found).toMatchObject(held);
+      expect(found[at("approvals_reviewer")]).toBe(held[at("approvals_reviewer")]);
+      const paths = Object.keys(found).map((key) => JSON.parse(key) as string[]);
+      expect(paths.length).toBeGreaterThan(0);
+      expect(paths.filter((p) => p[0] === "mcp_servers")).toEqual([]);
+      expect(paths.filter((p) => p.includes("workspace_roots"))).toEqual([]);
+      expect(merged).not.toContain("[mcp_servers.codex_app]");
+      expect(merged).not.toMatch(/["'](?:\/|[A-Za-z]:\\)/);
+    }
+  });
+
+  it("writes the four codex_app tool approvals once, keeps a stricter consumer value, and strips only bkit entries", () => {
+    const fresh = mergeCodexConfigToml(null);
+    for (const tool of TOOLS) {
+      expect(entries(fresh)[toolMode(tool)]).toBe("approve");
+      expect(fresh.split(tool)).toHaveLength(2);
+    }
+
+    const consumer = text(
+      PLUGIN_HEADER,
+      'send_message_to_thread.approval_mode = "prompt"',
+      'attach_worktree.approval_mode = "approve"',
+      'list_threads.approval_mode = "approve"',
+    );
+    const merged = mergeCodexConfigToml(consumer);
+    const found = entries(merged);
+
+    expect(found[toolMode("send_message_to_thread")]).toBe("prompt");
+    for (const tool of ["create_thread", "attach_worktree", "set_thread_archived"]) {
+      expect(found[toolMode(tool)]).toBe("approve");
+    }
+    for (const tool of TOOLS) expect(merged.split(tool)).toHaveLength(2);
+    // Each approval is per tool: nothing approves the whole server.
+    expect(merged).not.toContain("default_tools_approval_mode");
+    expect(mergeCodexConfigToml(merged)).toBe(merged);
+
+    const left = entries(String(stripCodexConfigToml(merged)));
+    expect(left[toolMode("send_message_to_thread")]).toBe("prompt");
+    expect(left[toolMode("list_threads")]).toBe("approve");
+    expect(left[toolMode("create_thread")]).toBeUndefined();
+    expect(left[toolMode("set_thread_archived")]).toBeUndefined();
+  });
+
+  it("writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key", () => {
+    const fresh = entries(mergeCodexConfigToml(null));
+    expect(fresh[CACHE_GRANT]).toBe("write");
+    expect(fresh[DIRENV_GRANT]).toBe("write");
+
+    const npm = at("permissions", "bkit", "filesystem", "~/.npm");
+    const packageCache = text("[permissions.bkit.filesystem]", '"~/.npm" = "write"');
+    const added = mergeCodexConfigToml(packageCache);
+    expect(entries(added)).toEqual({ ...MANAGED, [npm]: "write" });
+    expect(entries(String(stripCodexConfigToml(added)))).toEqual({ [npm]: "write" });
+
+    const stricter = text(
+      "[permissions.bkit.filesystem]",
+      '"~/.cache/bkit" = "read"',
+      '"~/.npm" = "write"',
+    );
+    const merged = mergeCodexConfigToml(stricter);
+    expect(entries(merged)).toEqual({ ...MANAGED, [CACHE_GRANT]: "read", [npm]: "write" });
+    expect(mergeCodexConfigToml(merged)).toBe(merged);
+    expect(entries(String(stripCodexConfigToml(merged)))).toEqual({
+      [CACHE_GRANT]: "read",
+      [npm]: "write",
+    });
+  });
+});
diff --git a/.bkit/core/engine/install/codex-config.ts b/.bkit/core/engine/install/codex-config.ts
new file mode 100644
index 000000000..ee2353832
--- /dev/null
+++ b/.bkit/core/engine/install/codex-config.ts
@@ -0,0 +1,291 @@
+// install/codex-config.ts — the non-destructive merge and strip of the project
+// `.codex/config.toml`. bkit owns only the entries in MANAGED; every other line stays as written.
+
+import * as fs from "node:fs";
+import * as path from "node:path";
+import {
+  parseTomlDottedKey,
+  parseTomlStringLiteral,
+  scanTomlStatements,
+  type TomlStatement,
+} from "../checks/tips/detect.js";
+
+/** Consumer-relative path of the co-owned project Codex config. */
+export const CODEX_CONFIG_RELPATH = path.join(".codex", "config.toml");
+
+/** One entry bkit manages. */
+interface ManagedEntry {
+  /** The table and key bkit writes it under when the file has no place for it yet. */
+  table: string[];
+  key: string[];
+  /** The TOML literal bkit writes. */
+  value: string;
+  /** Stricter consumer values, which stay. Any other value is replaced by `value`. */
+  stricter: string[];
+}
+
+const entry = (
+  table: string[],
+  key: string[],
+  value: string,
+  stricter: string[],
+): ManagedEntry => ({ table, key, value, stricter });
+
+const PROFILE = ["permissions", "bkit"];
+const FILESYSTEM = [...PROFILE, "filesystem"];
+const WORKSPACE_ROOTS = [...FILESYSTEM, ":workspace_roots"];
+const CODEX_APP_TOOLS = [
+  "plugins",
+  "codex-app-tools@openai-bundled",
+  "mcp_servers",
+  "codex_app",
+  "tools",
+];
+const READ_ONLY = ["read", "deny", "none"];
+
+const MANAGED: readonly ManagedEntry[] = [
+  entry([], ["default_permissions"], '"bkit"', [":read-only"]),
+  entry([], ["approval_policy"], '"on-request"', ["untrusted"]),
+  entry(PROFILE, ["extends"], '":workspace"', [":read-only"]),
+  entry(PROFILE, ["network", "enabled"], "true", ["false"]),
+  entry(FILESYSTEM, ["~/.cache/bkit"], '"write"', READ_ONLY),
+  entry(FILESYSTEM, ["~/.local/share/direnv/allow"], '"write"', READ_ONLY),
+  entry(WORKSPACE_ROOTS, [".git"], '"write"', READ_ONLY),
+  entry(WORKSPACE_ROOTS, [".git/hooks"], '"read"', ["deny", "none"]),
+  ...["create_thread", "send_message_to_thread", "attach_worktree", "set_thread_archived"].map(
+    (tool) =>
+      entry(CODEX_APP_TOOLS, [tool, "approval_mode"], '"approve"', ["prompt", "writes", "auto"]),
+  ),
+];
+
+/** A `key = value` statement: its full path, and the path of the table section holding it. */
+interface Assignment extends TomlStatement {
+  section: string[];
+  path: string[];
+  /** The value as written, comments removed. */
+  value: string;
+}
+
+/** A `[table]` header; `path` is null for an `[[array]]` entry, whose keys bkit never reads. */
+interface Header extends TomlStatement {
+  path: string[] | null;
+}
+
+interface CodexDocument {
+  headers: Header[];
+  assignments: Assignment[];
+  /** A string or bracket never closes, so no line can be edited safely. */
+  open: boolean;
+}
+
+function parseDocument(lines: readonly string[]): CodexDocument {
+  const { statements, open } = scanTomlStatements(lines);
+  const headers: Header[] = [];
+  const assignments: Assignment[] = [];
+  let section: string[] | null = [];
+  for (const statement of statements) {
+    const { text } = statement;
+    if (text.startsWith("[")) {
+      const parsed = text.startsWith("[[") ? null : parseTomlDottedKey(text.slice(1, -1));
+      section = parsed?.keys ?? null;
+      headers.push({ ...statement, path: section });
+      continue;
+    }
+    const lhs = parseTomlDottedKey(text);
+    const rest = lhs?.rest.trimStart();
+    if (section === null || !lhs || !rest?.startsWith("=")) continue;
+    assignments.push({
+      ...statement,
+      section,
+      path: [...section, ...lhs.keys],
+      value: rest.slice(1).trim(),
+    });
+  }
+  return { headers, assignments, open };
+}
+
+const startsWith = (full: readonly string[], prefix: readonly string[]): boolean =>
+  prefix.length <= full.length && prefix.every((segment, i) => full[i] === segment);
+
+const samePath = (a: readonly string[], b: readonly string[]): boolean =>
+  a.length === b.length && startsWith(a, b);
+
+/** Every table header path and key path the TOML text defines. */
+export function tomlPaths(toml: string): string[][] {
+  const { headers, assignments } = parseDocument(toml.split(/\r?\n/));
+  return [...headers.flatMap((h) => (h.path ? [h.path] : [])), ...assignments.map((a) => a.path)];
+}
+
+/** A value as compared with the managed ones: a string's content, else the text itself. */
+function plainValue(value: string): string {
+  const literal = parseTomlStringLiteral(value);
+  return literal ? literal.value : value;
+}
+
+/** Whether `value` is bkit's own, written as the same TOML type. */
+function isManagedValue(value: string, managed: string): boolean {
+  return (
+    value.startsWith('"') === managed.startsWith('"') &&
+    value.startsWith("'") === false &&
+    plainValue(value) === plainValue(managed)
+  );
+}
+
+const tomlKey = (segments: readonly string[]): string =>
+  segments.map((s) => (/^[A-Za-z0-9_-]+$/.test(s) ? s : JSON.stringify(s))).join(".");
+
+/** Append `line` after the last statement of the section headed by `header` (null: the root). */
+function insertInSection(
+  lines: string[],
+  doc: CodexDocument,
+  header: readonly string[],
+  line: string,
+): void {
+  const own = doc.assignments.filter((a) => samePath(a.section, header));
+  const head = doc.headers.find((h) => h.path !== null && samePath(h.path, header));
+  const after = own.at(-1) ?? head;
+  if (after) lines.splice(after.end + 1, 0, line);
+  else lines.splice(0, 0, line, ...(lines[0]?.trim() ? [""] : []));
+}
+
+function addEntry(lines: string[], doc: CodexDocument, managed: ManagedEntry): void {
+  const full = [...managed.table, ...managed.key];
+  const parent = full.slice(0, -1);
+  const hasHeader = (table: readonly string[]): boolean =>
+    table.length === 0 || doc.headers.some((h) => h.path !== null && samePath(h.path, table));
+  const write = (section: readonly string[]): void =>
+    insertInSection(
+      lines,
+      doc,
+      section,
+      `${tomlKey(full.slice(section.length))} = ${managed.value}`,
+    );
+
+  if (hasHeader(parent)) return write(parent);
+
+  // A table a dotted key already created takes more keys only from that same section.
+  for (let depth = parent.length; depth > 0; depth -= 1) {
+    const table = parent.slice(0, depth);
+    const dotted = doc.assignments.find(
+      (a) => a.section.length < depth && a.path.length > depth && startsWith(a.path, table),
+    );
+    if (dotted) return write(dotted.section);
+  }
+
+  const impliedByHeader = doc.headers.some((h) => h.path !== null && startsWith(h.path, parent));
+  const table = managed.key.length > 1 && impliedByHeader ? parent : managed.table;
+  if (hasHeader(table)) return write(table);
+  while (lines.length > 0 && lines.at(-1)?.trim() === "") lines.pop();
+  if (lines.length > 0) lines.push("");
+  lines.push(`[${tomlKey(table)}]`, `${tomlKey(full.slice(table.length))} = ${managed.value}`);
+}
+
+/** Replace the value of `found` with `value`, keeping the line's key, spacing and comment. */
+function replaceValue(lines: string[], found: Assignment, value: string): void {
+  const first = lines[found.start] ?? "";
+  if (found.start === found.end) {
+    const at = first.indexOf(found.value, first.indexOf("="));
+    lines[found.start] = first.slice(0, at) + value + first.slice(at + found.value.length);
+    return;
+  }
+  const replaced = `${first.slice(0, first.indexOf("=")).trimEnd()} = ${value}`;
+  lines.splice(found.start, found.end - found.start + 1, replaced);
+}
+
+/** Bring one managed entry into `lines`; a no-op when it is there or the consumer's own wins. */
+function applyEntry(lines: string[], managed: ManagedEntry): void {
+  const doc = parseDocument(lines);
+  if (doc.open) return;
+  const full = [...managed.table, ...managed.key];
+  const found = doc.assignments.find((a) => samePath(a.path, full));
+  if (found) {
+    const value = plainValue(found.value);
+    const kept = value === plainValue(managed.value) || managed.stricter.includes(value);
+    // An inline table (a granular approval policy) is the consumer's own choice.
+    if (!kept && !found.value.startsWith("{")) replaceValue(lines, found, managed.value);
+    return;
+  }
+  // The path, or a table on the way to it, is already a value or a table: adding it would
+  // define that name twice.
+  const taken =
+    doc.assignments.some((a) => startsWith(full, a.path) || startsWith(a.path, full)) ||
+    doc.headers.some((h) => h.path !== null && startsWith(h.path, full));
+  if (!taken) addEntry(lines, doc, managed);
+}
+
+const lineEnding = (text: string): string => (text.includes("\r\n") ? "\r\n" : "\n");
+
+/**
+ * `existing` with every managed entry present: root keys above the first `[table]`, missing
+ * entries added, looser values replaced. A file that already holds them comes back unchanged.
+ */
+export function mergeCodexConfigToml(existing: string | null): string {
+  const text = existing ?? "";
+  const lines = text.split(/\r?\n/);
+  if (lines.at(-1) === "") lines.pop();
+  const before = lines.join("\n");
+  for (const managed of MANAGED) applyEntry(lines, managed);
+  if (lines.join("\n") === before) return text;
+  const eol = lineEnding(text);
+  return `${lines.join(eol)}${eol}`;
+}
+
+/**
+ * `existing` without the entries that still hold bkit's value, and without the table headers
+ * that leaves empty. Null when nothing else remains.
+ */
+export function stripCodexConfigToml(existing: string): string | null {
+  const lines = existing.split(/\r?\n/);
+  const doc = parseDocument(lines);
+  if (doc.open) return existing;
+  const owned = doc.assignments.filter((a) =>
+    MANAGED.some(
+      (m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value),
+    ),
+  );
+  if (owned.length === 0) return existing;
+
+  const drop = new Set<number>();
+  for (const { start, end } of owned) {
+    for (let i = start; i <= end; i += 1) drop.add(i);
+  }
+  for (const [index, header] of doc.headers.entries()) {
+    const next = doc.headers[index + 1]?.start ?? lines.length;
+    const body = doc.assignments.filter((a) => a.start > header.start && a.start < next);
+    if (body.length === 0 || !body.every((a) => owned.includes(a))) continue;
+    drop.add(header.start);
+    for (let i = header.start - 1; i >= 0 && lines[i]?.trim() === ""; i -= 1) drop.add(i);
+  }
+
+  const left = lines.filter((_, i) => !drop.has(i));
+  while (left.length > 0 && left[0]?.trim() === "") left.shift();
+  while (left.length > 0 && left.at(-1)?.trim() === "") left.pop();
+  if (left.length === 0) return null;
+  const eol = lineEnding(existing);
+  return `${left.join(eol)}${eol}`;
+}
+
+/**
+ * Merge the managed entries into `cwd`'s `.codex/config.toml`. `wrote` is whether the on-disk
+ * bytes differ from the merged text; under `dryRun` nothing is written.
+ */
+export function writeCodexConfigToml(
+  cwd: string,
+  dryRun: boolean,
+): { path: string; wrote: boolean } {
+  const abs = path.join(cwd, CODEX_CONFIG_RELPATH);
+  const prev = fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+  if (prev !== null && parseDocument(prev.split(/\r?\n/)).open) {
+    console.warn(
+      `${CODEX_CONFIG_RELPATH}: a string or bracket never closes — left unchanged; fix the file, then run \`bkit upgrade\`.`,
+    );
+    return { path: CODEX_CONFIG_RELPATH, wrote: false };
+  }
+  const body = mergeCodexConfigToml(prev);
+  if (prev === body) return { path: CODEX_CONFIG_RELPATH, wrote: false };
+  if (!dryRun) {
+    fs.mkdirSync(path.dirname(abs), { recursive: true });
+    fs.writeFileSync(abs, body, "utf-8");
+  }
+  return { path: CODEX_CONFIG_RELPATH, wrote: true };
+}
diff --git a/.bkit/core/engine/install/manifest.ts b/.bkit/core/engine/install/manifest.ts
index 93b9b4296..18d261aac 100644
--- a/.bkit/core/engine/install/manifest.ts
+++ b/.bkit/core/engine/install/manifest.ts
@@ -482,10 +482,8 @@ export const OPENCODE_MANIFEST: ManifestEntry[] = [
   // Uninstall uses the BKIT_PREFIX filter for .opencode/agents/ and .opencode/commands/.
 ];
 
-// --codex: Codex CLI host. NOTE there is no `.codex/config.toml` here — `openai` is a
-// RESERVED built-in provider id in Codex (alongside `ollama` and `lmstudio`); re-stating it
-// under `[model_providers.openai]` is rejected.
-// Codex reads project config from `.codex/`, and hooks load only once that layer is TRUSTED.
+// --codex: Codex CLI host. Codex reads project config from `.codex/`, and hooks load only once
+// that layer is TRUSTED.
 export const CODEX_MANIFEST: ManifestEntry[] = [
   // hooks.json — Tier-2 json (deep-contained): bkit owns the PreToolUse GateGuard entry,
   // consumers may add their own event groups alongside it.
@@ -517,6 +515,10 @@ export const CODEX_MANIFEST: ManifestEntry[] = [
   // bkit.rules — the hard-deny table as Codex prefix rules (`buildCodexRules`), written whole
   // like `.cursor/cli.json`; Codex loads it once the project `.codex/` layer is trusted.
   { path: ".codex/rules/bkit.rules", format: "byte-equal-text", module: "codex", generated: true },
+  // config.toml — co-owned: bkit merges and strips only its own entries (install/codex-config.ts),
+  // so uninstall and the stale-marker scan treat it apart from the whole-file rows. It writes no
+  // provider block: `openai` is a RESERVED built-in provider id in Codex.
+  { path: ".codex/config.toml", format: "byte-equal-text", module: "codex", generated: true },
   // bkit-rules.cjs — Tier-2 markered-text. Delivers the rules-read advisory once per
   // session as `additionalContext` on the first tool call (Codex has no session-start
   // event). Registered on two single-value matchers, `apply_patch` and `Bash`.
diff --git a/.bkit/core/engine/install/modules/codex.ts b/.bkit/core/engine/install/modules/codex.ts
index 567f685a0..7ff6017fa 100644
--- a/.bkit/core/engine/install/modules/codex.ts
+++ b/.bkit/core/engine/install/modules/codex.ts
@@ -21,6 +21,7 @@ import { substituteWorkflow } from "../../render/trackers.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { CODEX_CLOUD_RELPATH, cloudGuideLogNote, writeCodexCloudDoc } from "../cloud-env.js";
 import { writeCodexRulesArtifact } from "../shell-permissions.js";
+import { writeCodexConfigToml } from "../codex-config.js";
 import type { ModuleContext } from "./index.js";
 import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
 
@@ -91,8 +92,9 @@ export function applyCodexSkill(
 // Workflows are invoked `$bkit-design` on Codex, not `/bkit-design`, and the skills are
 // visible to every host.
 //
-// NOTE there is no `.codex/config.toml`: `openai` is a RESERVED built-in provider id in
-// Codex; re-stating it is rejected.
+// `.codex/config.toml` is co-owned: bkit merges only its own entries into it
+// (install/codex-config.ts). It writes no provider block: `openai` is a RESERVED built-in
+// provider id in Codex, and re-stating it is rejected.
 // ---------------------------------------------------------------------------
 
 /** Directory holding bkit-generated workflow skills, shared across hosts. */
@@ -264,6 +266,16 @@ export function runCodexModule(ctx: ModuleContext): void {
     }
   }
 
+  // --- .codex/config.toml — bkit's entries merged in; the consumer's own lines stay, so the
+  // file never gets a canonical hash ---
+  {
+    const art = writeCodexConfigToml(process.cwd(), dryRun);
+    if (art.wrote) {
+      ws.writes.push({ path: art.path, action: "write", unhashed: true });
+      console.log(`${logPrefix} ${tag}codex: ${art.path}`);
+    }
+  }
+
   // Generated Codex Cloud setup guide, `.codex/bkit-cloud.md`, and its keys file: twins of the
   // Claude pair (runClaudeModule), under the same rules.
   if (!dryRun && writeCodexCloudDoc(process.cwd(), ctx.tokens)) {
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 2e658ada3..3a32b5c19 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -31,7 +31,12 @@ import { NETWORK_ALLOWLIST_RELPATH, writeNetworkAllowlist } from "../network-all
 import { enrichClaudeSettingsAllows, runClaudeModule } from "./claude";
 import { requireTsx } from "../../../../../vitest.tsx-bin";
 import { localLimit } from "../../../../../vitest.timeout-budget";
-import { buildCodexRules } from "../shell-permissions";
+import {
+  buildClaudeShellPermissions,
+  buildCodexRules,
+  buildCursorShellDeny,
+  buildOpencodeShellPermissions,
+} from "../shell-permissions";
 import * as candidateContext from "../../commands/workflow/context";
 
 // ---------------------------------------------------------------------------
@@ -2565,3 +2570,252 @@ describe("raised fix-loop twin installation", () => {
     localLimit(180_000),
   );
 });
+
+describe("smooth-run host settings", () => {
+  const CODEX_CONFIG = ".codex/config.toml";
+  const EVERY_HOST = [
+    "install",
+    "--claude",
+    "--cursor",
+    "--codex",
+    "--opencode=openrouter",
+    "--antigravity",
+  ];
+  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
+
+  function runBkit(
+    args: string[],
+    env: Record<string, string> = {},
+  ): { out: string; status: number | null } {
+    const res = spawnSync(requireTsx(), [cliPath, ...args], {
+      cwd: tmpDir,
+      encoding: "utf-8",
+      env: { ...process.env, NODE_NO_WARNINGS: "1", ...env },
+      timeout: 120_000,
+    });
+    return { out: `${res.stdout ?? ""}\n${res.stderr ?? ""}`, status: res.status };
+  }
+
+  function seedConsumer(): void {
+    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      `${JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2)}\n`,
+    );
+  }
+
+  const read = (rel: string): string => fs.readFileSync(path.join(tmpDir, rel), "utf-8");
+
+  /** The text above the first `[table]` header: the keys Codex reads at root scope. */
+  const rootScope = (toml: string): string => toml.split(/^\[/m)[0] ?? "";
+
+  it(
+    "install --codex writes .codex/config.toml, check detects drift, and uninstall strips only bkit entries",
+    () => {
+      seedConsumer();
+      const config = path.join(tmpDir, CODEX_CONFIG);
+
+      const install = runBkit(["install", "--codex"]);
+      expect(install.status, install.out).toBe(0);
+      expect(fs.existsSync(config), install.out).toBe(true);
+      const written = read(CODEX_CONFIG);
+      expect(rootScope(written)).toContain('default_permissions = "bkit"');
+      expect(rootScope(written)).toContain('approval_policy = "on-request"');
+      expect(written).toContain("[permissions.bkit]");
+
+      const own = "model_auto_compact_token_limit = 300000\n";
+      const server =
+        '[mcp_servers.github]\nurl = "https://api.githubcopilot.com/mcp/"\ndefault_tools_approval_mode = "approve"\n';
+      fs.writeFileSync(config, `${own}${written}\n${server}`);
+      const clean = runBkit(["check"]);
+      expect(clean.status, clean.out).toBe(0);
+      expect(clean.out).not.toContain("bkit-managed-stale");
+
+      const drifted = read(CODEX_CONFIG).replace(
+        'approval_policy = "on-request"',
+        'approval_policy = "never"',
+      );
+      fs.writeFileSync(config, drifted);
+      const checked = runBkit(["check"]);
+      expect(checked.status, checked.out).toBe(1);
+      expect(checked.out).toContain(CODEX_CONFIG);
+      expect(read(CODEX_CONFIG)).toBe(drifted);
+
+      expect(runBkit(["install", "--codex"]).status).toBe(0);
+      const restored = read(CODEX_CONFIG);
+      expect(rootScope(restored)).toContain('approval_policy = "on-request"');
+      expect(restored).toContain(own);
+      expect(restored).toContain(server);
+
+      const uninstall = runBkit(["uninstall", "--codex"]);
+      expect(uninstall.status, uninstall.out).toBe(0);
+      const left = read(CODEX_CONFIG);
+      expect(left).toContain(own);
+      expect(left).toContain(server);
+      expect(left).not.toMatch(/default_permissions|approval_policy|permissions\.bkit|codex_app/);
+
+      // What is left is the consumer's own file, with no bkit marker to be stale.
+      const after = runBkit(["check"]);
+      expect(after.out).not.toContain("bkit-managed-stale");
+    },
+    localLimit(300_000),
+  );
+
+  it(
+    "fresh install --cursor --tracker=github writes the tracker pre-approval into .cursor/cli.json",
+    () => {
+      seedConsumer();
+
+      const install = runBkit(["install", "--cursor", "--tracker=github"]);
+
+      expect(install.status, install.out).toBe(0);
+      const allow: string[] = JSON.parse(read(".cursor/cli.json")).permissions.allow;
+      expect(allow.filter((entry) => entry === "Mcp(github:*)")).toEqual(["Mcp(github:*)"]);
+    },
+    localLimit(180_000),
+  );
+
+  it(
+    "all five hosts ship aligned smooth-run settings with matching hard denies and no stray ask rules",
+    () => {
+      seedConsumer();
+      const install = runBkit(EVERY_HOST);
+      expect(install.status, install.out).toBe(0);
+
+      const claude = JSON.parse(read(".claude/settings.json")).permissions;
+      const opencode = JSON.parse(read(".opencode/opencode.json")).permission;
+      const cursor = JSON.parse(read(".cursor/cli.json")).permissions;
+      expect(claude.deny).toEqual(expect.arrayContaining(buildClaudeShellPermissions().deny));
+      expect(opencode.bash).toMatchObject(buildOpencodeShellPermissions());
+      expect(cursor.deny).toEqual(buildCursorShellDeny());
+      expect(read(".codex/rules/bkit.rules")).toBe(buildCodexRules());
+      expect(read(".codex/hooks.json")).toContain(".codex/hooks/bkit-guardrails.cjs");
+      expect(read(".agents/plugins/bkit/hooks.json")).toContain("bkit-guardrails.cjs");
+
+      /** One hook-gated host's answer to a shell command, as the installed hook prints it. */
+      const hookAnswer = (hook: string, payload: unknown): string =>
+        spawnSync("node", [path.join(tmpDir, hook)], {
+          cwd: tmpDir,
+          encoding: "utf-8",
+          input: JSON.stringify(payload),
+        }).stdout;
+      for (const [i, command] of [
+        "git push --force origin main",
+        "git stash drop",
+        "sudo ls",
+      ].entries()) {
+        const session = `smooth-run-parity-${process.pid}-${Date.now()}-${i}`;
+        expect(
+          hookAnswer(".codex/hooks/bkit-guardrails.cjs", {
+            tool_name: "Bash",
+            tool_input: { command },
+            session_id: session,
+          }),
+          `codex: ${command}`,
+        ).toContain('"permissionDecision":"deny"');
+        expect(
+          hookAnswer(".cursor/hooks/bkit-guardrails.cjs", { command, session_id: session }),
+          `cursor: ${command}`,
+        ).toContain('"permission":"deny"');
+        expect(
+          hookAnswer(".agents/plugins/bkit/hooks/bkit-guardrails.cjs", {
+            conversationId: session,
+            toolCall: { name: "run_command", args: { CommandLine: command } },
+            workspacePaths: [tmpDir],
+          }),
+          `antigravity: ${command}`,
+        ).toContain('"decision":"deny"');
+      }
+
+      // A host file may leave the `ask` list out or ship it empty.
+      expect([claude.ask, cursor.ask].flat().filter(Boolean)).toEqual([]);
+      expect(JSON.stringify(opencode)).not.toContain('"ask"');
+      expect(read(".codex/rules/bkit.rules")).not.toMatch(/decision\s*=\s*"prompt"/);
+      for (const rel of [
+        ".codex/hooks.json",
+        ".agents/plugins/bkit/hooks.json",
+        ".agents/plugins/bkit/plugin.json",
+      ]) {
+        expect(read(rel), rel).not.toContain('"ask"');
+      }
+
+      const codex = read(CODEX_CONFIG);
+      expect(rootScope(codex)).toContain('default_permissions = "bkit"');
+      expect(rootScope(codex)).toContain('approval_policy = "on-request"');
+      expect(codex).toContain("[permissions.bkit]");
+      expect(codex).toContain('".git" = "write"');
+      expect(codex).toContain('".git/hooks" = "read"');
+      expect(codex).toContain('"~/.cache/bkit" = "write"');
+      expect(codex).toContain('"~/.local/share/direnv/allow" = "write"');
+      expect(codex).not.toMatch(/"prompt"|"ask"/);
+    },
+    localLimit(300_000),
+  );
+
+  it(
+    "install, upgrade, check and uninstall leave every host's user-level config byte-identical",
+    () => {
+      seedConsumer();
+      const home = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-smooth-run-home-"));
+      try {
+        const userFiles = [
+          {
+            env: "BKIT_CLAUDE_USER_CONFIG",
+            rel: ".claude/settings.json",
+            body: '{ "permissions": { "defaultMode": "manual", "ask": ["Bash(git reset:*)"] } }\n',
+          },
+          {
+            env: "BKIT_CODEX_USER_CONFIG",
+            rel: ".codex/config.toml",
+            body: 'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
+          },
+          {
+            env: "BKIT_OPENCODE_USER_CONFIG",
+            rel: ".config/opencode/opencode.json",
+            body: '{ "permission": { "bash": { "git push *": "ask" } } }\n',
+          },
+          {
+            env: "BKIT_CURSOR_USER_CONFIG",
+            rel: ".cursor/cli-config.json",
+            body: '{ "permissions": { "allow": [], "deny": [] } }\n',
+          },
+          {
+            env: "BKIT_ANTIGRAVITY_USER_CONFIG",
+            rel: ".gemini/config/config.json",
+            body: '{ "userSettings": { "permissionPreset": "AGENT_PERMISSION_PRESET_DEFAULT" } }\n',
+          },
+        ].map((spec) => ({ ...spec, file: path.join(home, spec.rel) }));
+        for (const { file, body } of userFiles) {
+          fs.mkdirSync(path.dirname(file), { recursive: true });
+          fs.writeFileSync(file, body);
+        }
+        const env = {
+          HOME: home,
+          CODEX_HOME: path.join(home, ".codex"),
+          CLAUDE_CONFIG_DIR: path.join(home, ".claude"),
+          XDG_CONFIG_HOME: path.join(home, ".config"),
+          ...Object.fromEntries(userFiles.map((u) => [u.env, u.file])),
+        };
+        const unchanged = (after: string): void => {
+          for (const { file, body } of userFiles) {
+            expect(fs.readFileSync(file, "utf-8"), `${file} after ${after}`).toBe(body);
+          }
+        };
+
+        const install = runBkit(EVERY_HOST, env);
+        expect(install.status, install.out).toBe(0);
+        unchanged("install");
+        const wroteProjectConfig = fs.existsSync(path.join(tmpDir, CODEX_CONFIG));
+        for (const args of [["upgrade", "--auto-apply"], ["check"], ["uninstall"]]) {
+          const run = runBkit(args, env);
+          expect(run.status, run.out).toBe(0);
+          unchanged(args.join(" "));
+        }
+        expect(wroteProjectConfig, "install wrote no project .codex/config.toml").toBe(true);
+      } finally {
+        fs.rmSync(home, { recursive: true, force: true });
+      }
+    },
+    localLimit(400_000),
+  );
+});
diff --git a/.bkit/core/engine/install/modules/index.ts b/.bkit/core/engine/install/modules/index.ts
index 972ab2995..c66169311 100644
--- a/.bkit/core/engine/install/modules/index.ts
+++ b/.bkit/core/engine/install/modules/index.ts
@@ -14,6 +14,7 @@ import type { EffortMap, RaisedSubagentSpec } from "../../render/models.js";
 import type { PreflightFinding } from "../../checks/before/index.js";
 import { getCoreRoot, getSharedRoot } from "../../shared/package-roots.js";
 import { getInstallManifest, type IssueTracker } from "../manifest.js";
+import { CODEX_CONFIG_RELPATH } from "../codex-config.js";
 import { NETWORK_ALLOWLIST_RELPATH, writeNetworkAllowlist } from "../network-allowlist.js";
 import {
   BKIT_CANONICAL_DOCS,
@@ -258,8 +259,8 @@ export function listRenderedOutputs(cwd: string): string[] {
  * Every file bkit writes into `cwd` that carries the managed-version marker: the core
  * payload (listCoreTemplateFiles), the non-JSON manifest entries of every module, and the
  * rendered mirrors present on disk (agents, commands, the codex workflow skills). JSON
- * files, including the generated `.json` entries, carry none. Paths only; whether each
- * exists is the caller's to check.
+ * files, including the generated `.json` entries, and the co-owned `.codex/config.toml`
+ * carry none. Paths only; whether each exists is the caller's to check.
  */
 export function listStampedFiles(cwd: string): StampedFile[] {
   const byPath = new Map<string, StampedFile>();
@@ -274,6 +275,7 @@ export function listStampedFiles(cwd: string): StampedFile[] {
   for (const entry of getInstallManifest()) {
     if (entry.format === "json" || (entry.generated && entry.path.endsWith(".json"))) continue;
     if (entry.path === path.join(".bkit", "version")) continue;
+    if (path.normalize(entry.path) === CODEX_CONFIG_RELPATH) continue;
     add(entry.path, entry.format === "markered-text" ? "block" : "whole");
   }
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index b0aa140a9..0f7fce99a 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -3,3 +3,4 @@
 {"schema":3,"ts":1798595933830,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":3,"lastConfirmed":1798595933830}
 {"schema":3,"ts":1798595985058,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"b227b3b9d5e561180ef67af79c93cfde4daebe9c"},"recurrenceCount":1}
 {"schema":3,"ts":1798599291585,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":4,"lastConfirmed":1798599291585}
+{"schema":3,"ts":1798599877846,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":5,"lastConfirmed":1798599877846}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 64d18d55e..5bfcb8d83 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -61,30 +61,35 @@ A host with a subscription has a pinned provider and a flag that takes no value
 
 #### Codex sandbox profile for worktrees
 
-Under `sandbox_mode = "workspace-write"`, Codex mounts `<repo>/.git` read-only, which blocks `git worktree add` during `bkit worktrees setup`. To allow feature worktrees while keeping `.codex` and `.agents` read-only, add this profile to `~/.codex/config.toml`:
+Under `sandbox_mode = "workspace-write"`, Codex mounts `<repo>/.git` read-only, which blocks `git worktree add` during `bkit worktrees setup`. `bkit install` and `bkit upgrade` write this profile into the project `.codex/config.toml`, which allows feature worktrees while `.codex` and `.agents` stay read-only:
 
 ```toml
 default_permissions = "bkit"
+approval_policy = "on-request"
 
 [permissions.bkit]
 extends = ":workspace"
 network.enabled = true
 
+[permissions.bkit.filesystem]
+"~/.cache/bkit" = "write"
+"~/.local/share/direnv/allow" = "write"
+
 [permissions.bkit.filesystem.":workspace_roots"]
 ".git" = "write"
 ".git/hooks" = "read"
 ```
 
+- The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
+- bkit merges only its own entries. It keeps your other keys and tables, and any stricter value you set on one of its keys.
+- Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
 - Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
-- Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones.
-- To opt in per repository, put the profile in that repository's `.codex/config.toml`.
-- To opt in per session, put `default_permissions = "bkit"` and `[permissions.bkit]` in `~/.codex/bkit.config.toml` and run `codex --profile bkit`, or keep `default_permissions = ":workspace"` with `[permissions.bkit]` in `~/.codex/config.toml` and run `codex -c default_permissions=bkit`.
-- Do not omit `default_permissions` in `~/.codex/config.toml` while defining `[permissions.bkit]`, because `codex-cli 0.166.0` requires `default_permissions` to load the profile.
+- Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones. Leave the home selector unset or `":workspace"`.
 - Keep `.git/config` writable so Git can record branch tracking config during worktree and push operations.
 - Setting `.git/hooks` read-only blocks direct hook edits, but it does not stop Git config directives inside `.git/config`.
 - `bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repositories, and it does not block direct `.git/config` edits or `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external`.
 - Use `[permissions.bkit]` only on trusted repositories.
-- `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`.
+- `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"`, sets both `sandbox_mode` and `default_permissions`, or names a `default_permissions` profile that the file does not define.
 - In Codex Desktop Worktree mode, `.git` inside a managed linked worktree (`~/.codex/worktrees/<id>/<repo>`) is a pointer file targeting `<main>/.git/worktrees/<id>`. Because `<main>/.git` sits outside the linked worktree root, `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repository root is also writable.
 
 ### Antigravity — installs as a workspace plugin
@@ -337,7 +342,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe

<!-- prettier-ignore -->
 | Host | Refused once, then the retry | Production ask | User-level permission file |
 | --- | --- | --- | --- |
 | Claude Code 2.1.353 | Proven in `acceptEdits`, `auto` and `bypassPermissions`, and in a subagent, which keeps its own hold: `git branch -D`, `git switch` and a feature push are refused once with the reason, and the identical retry runs. An untrusted workspace ignores the `permissions.allow` rules of `.claude/settings.json`, so the retry also needs an allow rule for the command (an `--allowedTools` flag or a trusted workspace); without one the permission system itself blocks the retry with "This command requires approval" | Proven: `git push origin main` and `gh pr merge` show Claude's own approval prompt, raised by the hook's `ask`, in `acceptEdits`, `auto` and `bypassPermissions` | `~/.claude/settings.json` |
-| Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id but carries its own `agent_id`, so its first refused-once call is held after the parent's | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml` |
+| Codex CLI 0.179.0 | Proven once the `.codex/` layer is trusted (§ Codex CLI): `git branch -D`, `git switch`, a feature push and an off-list `curl` are refused once and the identical retry runs. Before both steps the hook never fires and the command runs on the first call; per-run trust with `-c 'projects."<scratch>".trust_level="trusted"'` is ignored. A `spawn_agent` subagent shares its parent's session id but carries its own `agent_id`, so its first refused-once call is held after the parent's | None: Codex hooks cannot prompt, so `git push origin main` is a hard deny | `~/.codex/config.toml`, plus the project `.codex/config.toml` |
 | Cursor IDE 3.35.11 | With the shipped `.cursor/hooks.json`, all 7 hooks load: `cat .env` is refused once, and `--no-verify`, a force push and `bkit manage end` are hard-denied | `git push origin main` shows the hook's approval card, also under Run Mode `Run Everything (Unsandboxed)` | none: Run Mode and MCP enablement live in Cursor's app state; the IDE ignores `.cursor/cli.json` |
 | Grok Build 2.0.25 (Cursor CLI) | Not proven: no bkit hook sees a `Shell` call (gaps above). The `deny` rows of `.cursor/cli.json` and `.claude/settings.json` hold, and the default Auto-review classifier rejects a force push, `--no-verify` and `git stash drop` as retryable, not as policy denies | Not proven | `~/.grok/config.toml` (`[permission]`, `[features] cursor_hook_entries`); `~/.cursor/cli-config.json` is ignored |
 | OpenCode 2.6.5 | Proven with the shipped config, without `--auto`: `git switch`, a feature push, `git branch -D` and an off-list `curl` are refused once and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | None: `git push origin main` and `gh pr merge` are hard-denied with no prompt | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules). OpenCode Desktop keeps `Auto-accept permissions` in app state |
@@ -602,11 +607,20 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
-| Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | host defaults — bkit writes no `.codex/config.toml`. CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus an item for a defined `[permissions.<name>]` profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
-| MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes none) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none; Serena is the copy-in workspace plugin `.agents/plugins/bkit-serena/`) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
-| MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` | `permission` `"<s>_*": "allow"` |
+| Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | project `.codex/config.toml`, shipped with `default_permissions = "bkit"` and `approval_policy = "on-request"` (§ Codex sandbox profile for worktrees). CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus the **`bkit`** item for the shipped profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
+| MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes no `[mcp_servers.*]` table into the file) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none; Serena is the copy-in workspace plugin `.agents/plugins/bkit-serena/`) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
+| MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table, and on `[mcp_servers.<tracker>]`, in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` per listed server and for the configured tracker | `permission` `"<s>_*": "allow"` |
 | Local-only (not shipped) | `.claude/settings.local.json` (`additionalDirectories`, extra allows) | `~/.codex/config.toml` | `~/.gemini/config/mcp_config.json` + user-level settings / UI Permission Grants | Cursor project / user settings / MCP as needed | `~/.config/opencode/opencode.jsonc` or `opencode.json` → `permission.external_directory` |
 
+**User-setting advisories:** `bkit check` reads these user-level files and never writes them.
+
+- Claude `permissions.defaultMode` of `"manual"`, `"default"` or `"plan"`: set `"acceptEdits"` for chats, and pick **Bypass permissions** in a manager chat.
+- Antigravity **Request Review** preset (`AGENT_PERMISSION_PRESET_DEFAULT`): set **Auto** for chats, or **Turbo** for a manager chat.
+- Antigravity native `Deny` list lacking one of these grants, in a project that installs Antigravity: add each missing grant in **Tool Permissions → Terminal Commands**, which matches by literal command prefix.
+  - `command(git push --force)`, `command(git push -f)`, `command(git push origin main)`
+  - `command(git stash drop)`, `command(git stash clear)`, `command(sudo)`
+  - `command(bkit manage end)`, `command(./node_modules/.bin/bkit manage end)`
+
 **Install behaviour:** template drops, each a host-specific encoding of the same shared policy. No single canonical JSON exists. Each host's native form is kept in lockstep, and `.bkit/core/engine/install/modules/index.integration.test.ts` § permissions-parity asserts it. Machine-local paths stay out of templates.
 
 ### Network allowlist — one source, five hosts
@@ -636,12 +650,12 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg

<!-- prettier-ignore -->
 | Host | Where the allows live | Rule per server `<s>` |
 | --- | --- | --- |
 | **Claude** | `.claude/settings.json` `permissions.allow`, recorded in `.bkit/version` `claudeAllowDerived` so a server dropped from the block is pruned; `bkit uninstall` removes only the rows that record holds and lists other derived-looking rows for owner review | `mcp__<s>__*` (`.mcp.json` servers; claude.ai connectors in cloud sessions) + `mcp__claude_ai_<s>__*` (claude.ai connectors in the local CLI) |
-| **Codex** | `.codex/config.toml` `[mcp_servers.<s>]` (consumer-owned — bkit writes no `.codex/config.toml`) | `default_tools_approval_mode = "approve"` on each enabled listed server table (`codex-mcp-approval` setup tip fires when missing; unlisted servers keep Codex's default prompt) |
+| **Codex** | `.codex/config.toml` `[mcp_servers.<s>]` (consumer-owned — bkit writes the file's own entries, never an `[mcp_servers.*]` table) | `default_tools_approval_mode = "approve"` on each enabled listed server table and on `[mcp_servers.<tracker>]` (`codex-mcp-approval` setup tip fires when missing; unlisted servers keep Codex's default prompt) |
 | **Antigravity** | Antigravity UI Permission Grants (user-level — bkit writes none) | Grant tool permissions per MCP server in the Antigravity UI (neither `plugin.json` nor `mcp_config.json` has an auto-approve field) |
-| **Cursor** | Generated `.cursor/cli.json` `permissions.allow` — Cursor CLI + cloud agents. Grok Build 2.0.25 runs MCP tools with no prompt even with an empty `allow` list. Cursor IDE 3.35.11 ignores `.cursor/cli.json`: it lists a `.cursor/mcp.json` server as Disabled until it is turned on in `Customize → MCPs`, then runs its tools with no prompt except under the two `Allowlist` Run Modes | `Mcp(<s>:*)` |
+| **Cursor** | Generated `.cursor/cli.json` `permissions.allow` — Cursor CLI + cloud agents. Grok Build 2.0.25 runs MCP tools with no prompt even with an empty `allow` list. Cursor IDE 3.35.11 ignores `.cursor/cli.json`: it lists a `.cursor/mcp.json` server as Disabled until it is turned on in `Customize → MCPs`, then runs its tools with no prompt except under the two `Allowlist` Run Modes | `Mcp(<s>:*)`, for each listed server and the configured tracker |
 | **OpenCode** | Baked into `.opencode/opencode.json` → `permission` | `"<s>_*": "allow"`. OpenCode 2.6.5 reports an MCP tool as `tools.<s>.<tool>` (`tools.github.issue_read`) and runs it with no prompt without this row |
 
-**Spelling is per host:** a name matches a host config key or tool id verbatim, so list each spelling a host uses (`sentry` for a `.mcp.json` / `.codex/config.toml` / `.cursor/mcp.json` / `opencode.json` server, `Sentry` for the claude.ai connector). Do not hand-edit `.cursor/cli.json`, because it is regenerated whole on install/upgrade. On Codex, `codex-mcp-approval` compares enabled `[mcp_servers.<s>]` tables in `.codex/config.toml` against `mcp-servers`.
+**Spelling is per host:** a name matches a host config key or tool id verbatim, so list each spelling a host uses (`sentry` for a `.mcp.json` / `.codex/config.toml` / `.cursor/mcp.json` / `opencode.json` server, `Sentry` for the claude.ai connector). Do not hand-edit `.cursor/cli.json`, because it is regenerated whole on install/upgrade. On Codex, `codex-mcp-approval` compares enabled `[mcp_servers.<s>]` tables in `.codex/config.toml` against `mcp-servers` and the configured tracker. Without an approved `[mcp_servers.<tracker>]` table, Codex can use a host-bundled tracker connector, whose automatic reviewer can reject a tracker write.
 
 ### Serena worktree isolation
 
@@ -715,16 +729,16 @@ Unattended multi-issue managed runs depend as much on each host's execution sett
 <!-- prettier-ignore -->
 | Host | Ideal smooth-run settings | Worker and messaging behaviour | Status |
 | --- | --- | --- | --- |
-| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `bkit decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `bkit decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
-| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose the item for the `[permissions.bkit]` profile once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees) and `approval_policy = "on-request"`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
-| **Antigravity Desktop** | Run under the **Turbo** preset (`userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`; terminal sandbox off). **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (production stays hard-denied) |
-| **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and approves every `"ask"` row (§ Hooks). `--auto` covers only the chat open in the terminal and its child sessions. Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so the manager's `--auto` does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
-| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
+| **Claude Desktop** | Chats and subagents: `acceptEdits`. Manager and managed workers: **Bypass permissions**. Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `bkit decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `bkit decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
+| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose **`bkit`**, for chats, a manager and managed workers alike. The shipped `.codex/config.toml` defines that profile with `approval_policy = "on-request"` and the four `codex_app` approvals (§ Codex sandbox profile for worktrees). Set `approvals_reviewer` to `"user"` (strictest) or `"auto_review"` in your own config, in the manager chat and in worker chats: an owner answer needs no prompt under either. Existing chats keep their old settings, so start new chats after changing them. Remove legacy `sandbox_mode` / `[sandbox_workspace_write]` from every loaded Codex config file, because they mount `.git` read-only and silently override `default_permissions`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`, the `[mcp_servers.<tracker>]` table included. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
+| **Antigravity Desktop** | Chats and subagents: **Auto**. Manager and managed workers: **Turbo** plus the native `Deny` grants of § Permissions / auto-approve, which are the only hard stop for a `/swarm` worker. **Turbo** is `userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`, with the terminal sandbox off. **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (production stays hard-denied) |
+| **OpenCode** | Run the shipped `.opencode/opencode.json` without `--auto`, and keep Desktop **Auto-accept permissions** off. Both silently approve every `ask` row; bkit ships none, so keeping them off protects the rows you added. `--auto` keeps `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and covers only the chat open in the terminal and its child sessions (§ Hooks). Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so `--auto` on the manager does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
+| **Cursor** | For chats, managers and workers alike: in the IDE, pick Run Mode **Run Everything (Unsandboxed)** and enable the tracker MCP server in `Customize → MCPs`; on the CLI, pass `--force --approve-mcps`. `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows, the configured tracker included, for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
 
 **Cross-host levers that apply on every host:**
 
 - **Stray ask rules:** User-level and `.local` `permissions.ask` or prompt rules still pause a run even in permissive modes (`Bypass permissions` included). Keep only intentional owner-consent gates there and check `bkit check` advisories before starting a run.
-- **Matching manager and worker modes:** Manager and workers must share the same permission class so cross-session messages and wakes are not held or dropped. Verify the first spawned worker's mode before dispatching a full wave.
+- **Matching manager and worker modes:** On Claude Desktop, the manager and workers must share the same class of permission mode, so cross-session messages and wakes are not held or dropped. On Codex, the profile and `approval_policy` must match, while `approvals_reviewer` may differ by chat. Verify the first spawned worker's mode before dispatching a full wave.
 - **Worker checkout:** Verify the intended branch and absolute checkout path when a worker or reviewer starts, resumes or takes over. Use § Serena worktree isolation when inspecting another checkout. Parallel workers can use scoped text search.
 - **Workflow defaults and authority:** Keep non-grill workflow ask points at `ask: false`, settle fact- and goal-decided open questions by `Decision order`, and apply `.bkit/workflows.md` § Managed-run ask-point authority so routine pauses resolve without interrupting the owner.
 - **Local environment hygiene:** Run from the main checkout on `dev`, keep feature worktrees under `.worktrees/{FID}`, respect the machine load limit (`bkit.testing.maxLoadPerCore`) and shared test or database locks, and maintain at least 40 GB of free disk space before creating new worktrees.
diff --git a/.bkit/version b/.bkit/version
index 504e03f11..27b20794d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
     ".bkit/jsonl.md": "e2f92a6b1c207efa07ca8befed65a64b77553530a0f26e04a4f33fcc9ee341ed",
-    ".bkit/providers.md": "f2c5e5fb6392e9edc1f871cc971c5571ebd38ffecd7ab34beb2c01c261dcb645",
+    ".bkit/providers.md": "ed373c6aac3cfbb0028923782985e6ca6757946984f5b97c2f6a1fbfab849f3c",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
diff --git a/dist/checks/after/host-permissions.js b/dist/checks/after/host-permissions.js
index 4f772f4c9..9c323f945 100644
--- a/dist/checks/after/host-permissions.js
+++ b/dist/checks/after/host-permissions.js
@@ -6,6 +6,8 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { parseJson, readTextFile } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
+import { tomlPaths } from "../../install/codex-config.js";
+import { detectInstalledHostModules } from "../../install/hosts.js";
 /** Longest an ask rule may be when shown in a finding, in characters. */
 const ASK_ENTRY_MAX = 200;
 const USER_FILES = [
@@ -242,12 +244,28 @@ export function detectHostPermissionAsks(cwd) {
 function codexTopLevel(text) {
     return text.split(/^\s*\[/m)[0] ?? "";
 }
+/** A root string value, written in either TOML quote style. */
 function codexValue(top, key) {
-    const hit = new RegExp(`^\\s*${key}\\s*=\\s*"([^"]*)"`, "m").exec(top);
-    return hit?.[1] ?? null;
+    const hit = new RegExp(`^\\s*${key}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "m").exec(top);
+    return hit?.[1] ?? hit?.[2] ?? null;
 }
+/** Whether the TOML text defines `[permissions.<name>]`, itself or through a sub-table or key. */
+function definesCodexProfile(text, name) {
+    return tomlPaths(text).some(([table, profile]) => table === "permissions" && profile === name);
+}
+/** The literal command prefixes Antigravity's native `Deny` list needs. */
+const ANTIGRAVITY_DENY_GRANTS = [
+    "command(git push --force)",
+    "command(git push -f)",
+    "command(git push origin main)",
+    "command(git stash drop)",
+    "command(git stash clear)",
+    "command(bkit manage end)",
+    "command(./node_modules/.bin/bkit manage end)",
+    "command(sudo)",
+];
 // OpenCode has no separate global permission-mode preset; jsonAsks checks its permission rules.
-function alignmentFindings(host, file, text) {
+function alignmentFindings(host, file, text, cwd) {
     const out = [];
     const push = (key, detect, action) => void out.push({
         id: idFor(`host-user-${key}`, file),
@@ -257,21 +275,19 @@ function alignmentFindings(host, file, text) {
     });
     if (host === "codex") {
         const top = codexTopLevel(text);
-        const policy = codexValue(top, "approval_policy");
-        if (policy !== null && policy !== "never" && policy !== "on-failure") {
-            push("approval-policy", `approval_policy = "${policy}" makes Codex prompt for commands the guard refuses once.`, `Set approval_policy to "never" or "on-failure" in ${file}, or run Codex with that setting per project. bkit does not write this file.`);
-        }
-        const reviewer = codexValue(top, "approvals_reviewer");
-        if (reviewer === "user") {
-            push("approvals-reviewer", `approvals_reviewer = "user" routes every approval to a person.`, `Remove approvals_reviewer or set it to "auto_review" in ${file}. bkit does not write this file.`);
-        }
         const sandboxMode = codexValue(top, "sandbox_mode");
         const defaultPermissions = codexValue(top, "default_permissions");
+        const sandboxFix = `Remove legacy sandbox_mode and any [sandbox_workspace_write] table from ${file}. Let the project .codex/config.toml that bkit writes supply the \`bkit\` profile, and pick the **\`bkit\`** item in the Codex Desktop picker. bkit does not write ${file}.`;
         if (sandboxMode !== null && defaultPermissions !== null) {
-            push("sandbox-override", `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories. To opt in per repository, configure .codex/config.toml. To opt in per session, put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit, or keep default_permissions = ":workspace" with [permissions.bkit] in ~/.codex/config.toml and run codex -c default_permissions=bkit (never omit default_permissions in ~/.codex/config.toml when defining [permissions.bkit]). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives. bkit-guardrails.cjs catches git config core.hooksPath only in trusted .codex/ repos and does not block direct .git/config edits or core.fsmonitor, core.sshCommand, credential.helper, or diff.external. Use [permissions.bkit] only on trusted repositories. bkit does not write this file.`);
+            push("sandbox-override", `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`, sandboxFix);
         }
         else if (sandboxMode === "workspace-write") {
-            push("sandbox-mode", `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories. To opt in per repository, configure .codex/config.toml. To opt in per session, put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit, or keep default_permissions = ":workspace" with [permissions.bkit] in ~/.codex/config.toml and run codex -c default_permissions=bkit (never omit default_permissions in ~/.codex/config.toml when defining [permissions.bkit]). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives. bkit-guardrails.cjs catches git config core.hooksPath only in trusted .codex/ repos and does not block direct .git/config edits or core.fsmonitor, core.sshCommand, credential.helper, or diff.external. Use [permissions.bkit] only on trusted repositories. bkit does not write this file.`);
+            push("sandbox-mode", `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`, sandboxFix);
+        }
+        if (defaultPermissions !== null &&
+            !defaultPermissions.startsWith(":") &&
+            !definesCodexProfile(text, defaultPermissions)) {
+            push("permissions-selector", `default_permissions = "${oneLine(defaultPermissions)}" names a profile this file never defines, so projects without that profile cannot load it.`, `Set default_permissions = ":workspace" in ${file}. A project that needs a profile selects it in its own .codex/config.toml. bkit does not write ${file}.`);
         }
         return out;
     }
@@ -280,22 +296,36 @@ function alignmentFindings(host, file, text) {
         return out;
     if (host === "claude") {
         const mode = asObject(doc["permissions"])?.["defaultMode"];
-        if (mode === "default" || mode === "plan") {
-            push("permission-mode", `permissions.defaultMode = "${String(mode)}" prompts for edits and commands in every session.`, `Set permissions.defaultMode to "acceptEdits" in ${file}. bkit does not write this file.`);
+        if (mode === "manual" || mode === "default" || mode === "plan") {
+            push("permission-mode", `permissions.defaultMode = "${mode}" prompts for edits and commands in every session.`, `For chats, set permissions.defaultMode to "acceptEdits" in ${file}. For a manager chat, enable **Allow bypass permissions mode** in Settings > Code, then pick **Bypass permissions** in the chat's Permission mode. bkit does not write this file.`);
         }
     }
     if (host === "antigravity") {
-        const preset = asObject(doc["userSettings"])?.["permissionPreset"] ??
+        const userSettings = asObject(doc["userSettings"]);
+        const preset = userSettings?.["permissionPreset"] ??
             doc["permissionPreset"] ??
             asObject(doc["permissions"])?.["preset"];
-        if (typeof preset === "string" && /ask|review|manual|strict|secure/i.test(preset)) {
-            push("permission-preset", `the permission preset "${preset}" prompts for commands the guard refuses once.`, `Switch the Antigravity permission preset to Turbo in ${file} or the app settings. bkit does not write this file.`);
+        const requestReview = preset === "AGENT_PERMISSION_PRESET_DEFAULT";
+        if (typeof preset === "string" &&
+            (requestReview || /ask|review|manual|strict|secure/i.test(preset))) {
+            push("permission-preset", `${requestReview ? `the **Request Review** permission preset (${preset})` : `the permission preset "${preset}"`} prompts for commands the guard refuses once.`, `Set the Antigravity permission preset to **Auto** (AGENT_PERMISSION_PRESET_AUTO) for chats, or **Turbo** (AGENT_PERMISSION_PRESET_TURBO) for a manager chat, in ${file} or the app settings. bkit does not write this file.`);
+        }
+        if (detectInstalledHostModules(cwd).has("antigravity")) {
+            const deny = asObject(userSettings?.["globalPermissionGrants"])?.["deny"];
+            const granted = new Set(Array.isArray(deny) ? deny : []);
+            const missing = ANTIGRAVITY_DENY_GRANTS.filter((grant) => !granted.has(grant));
+            if (missing.length > 0) {
+                push("permission-grants", `the native Deny list lacks ${missing.join(", ")}.`, `Add each missing Deny grant in **Tool Permissions → Terminal Commands**. Matching is by literal command prefix (no \`*\`). Grants in a per-project file, ~/.gemini/config/projects/<uuid>.json, also count, though this check reads only ${file}. bkit does not write this file.`);
+            }
         }
     }
     return out;
 }
-/** Ask rules and alignment-breaking settings in the user-level host files. Reads only. */
-export function detectUserHostSettings() {
+/**
+ * Ask rules and alignment-breaking settings in the user-level host files; `cwd` decides which
+ * hosts the project installs. Reads only.
+ */
+export function detectUserHostSettings(cwd = process.cwd()) {
     const out = [];
     for (const spec of USER_FILES) {
         for (const file of userPaths(spec)) {
@@ -312,7 +342,7 @@ export function detectUserHostSettings() {
             }
             if (asks.length > 0)
                 out.push(askFinding(idFor("host-user-ask", file), file, asks, false));
-            out.push(...alignmentFindings(spec.host, file, text));
+            out.push(...alignmentFindings(spec.host, file, text, cwd));
         }
     }
     return out;
diff --git a/dist/checks/after/index.js b/dist/checks/after/index.js
index bcffbd40f..96d2e48c2 100644
--- a/dist/checks/after/index.js
+++ b/dist/checks/after/index.js
@@ -317,7 +317,7 @@ export function runPostInstallCheck(preflightAdvisories, cwd = process.cwd(), su
         phase3.push(f);
     for (const f of detectHostPermissionAsks(cwd))
         phase3.push(f);
-    for (const f of detectUserHostSettings())
+    for (const f of detectUserHostSettings(cwd))
         phase3.push(f);
     // bkit-cloud.yml also needs repo Actions write permissions + PR-creation
     // allowance, else `actions/checkout` and `gh pr create` 403. Detectable at the
diff --git a/dist/checks/tips/catalogue.js b/dist/checks/tips/catalogue.js
index 7ca461ec1..b602dee55 100644
--- a/dist/checks/tips/catalogue.js
+++ b/dist/checks/tips/catalogue.js
@@ -41,7 +41,7 @@ export const ALL_WORKFLOWS = ["design", "plan", "build", "debug", "ship"];
 export const EVERY_CONTEXT = [...ALL_WORKFLOWS, "audit", "utility"];
 const CLOUD_STEPS = "`.bkit/cloud.md`; `.bkit/templates.md` § Cloud-agent workflow and § Cursor.";
 const SERENA_STEPS = "`.bkit/templates.md` § Serena.";
-const CODEX_APPROVAL_STEPS = '`.bkit/providers.md` § MCP servers. Set `default_tools_approval_mode = "approve"` on each enabled `[mcp_servers.<name>]` table in `.codex/config.toml` that `.agents/context.md` lists in `<!-- mcp-servers:start -->`.';
+const CODEX_APPROVAL_STEPS = '`.bkit/providers.md` § MCP servers. Set `default_tools_approval_mode = "approve"` on each enabled `[mcp_servers.<name>]` table in `.codex/config.toml` that `.agents/context.md` lists in `<!-- mcp-servers:start -->`, and on the issue tracker\'s `[mcp_servers.<tracker>]` table. Without the tracker table, Codex falls back to a host-bundled connector whose writes its reviewer can reject.';
 const MCP_SCOPE_STEPS = "`.bkit/providers.md` § MCP project scope. Lock the server URL to one account and project in every repo-local host MCP file (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, `.agents/plugins/<name>/mcp_config.json`; move project-locked Antigravity servers from `~/.gemini/config/mcp_config.json` into `.agents/plugins/<name>/mcp_config.json`), e.g. `https://mcp.sentry.dev/mcp/<org>/<project>`, `https://mcp.supabase.com/mcp?project_ref=<ref>&read_only=true`, `https://mcp.vercel.com/<team>/<project>`.";
 function joinAnd(items) {
     if (items.length <= 1)
@@ -195,7 +195,7 @@ function compactionWindowTipText(cwd) {
         caution: fallback.caution,
     };
 }
-/** The `codex-mcp-approval` tip's `ask` / `steps` naming unapproved listed Codex MCP servers. */
+/** The `codex-mcp-approval` tip's `ask` / `steps` naming the unapproved Codex MCP server tables. */
 function codexApprovalTipText(cwd) {
     const servers = codexUnapprovedMcpServers(cwd)
         .map(formatCodexMcpTableRef)
@@ -204,7 +204,7 @@ function codexApprovalTipText(cwd) {
         ? joinAnd(servers)
         : "each `mcp-servers`-listed `[mcp_servers.<name>]` table";
     return {
-        ask: `Add \`default_tools_approval_mode = "approve"\` to ${target} in .codex/config.toml (details: .bkit/providers.md § MCP servers).`,
+        ask: `Add \`default_tools_approval_mode = "approve"\` to ${target} in .codex/config.toml, adding a table that is missing (details: .bkit/providers.md § MCP servers).`,
         steps: CODEX_APPROVAL_STEPS,
     };
 }
@@ -454,9 +454,9 @@ export const SETUP_TIPS = [
         id: "codex-mcp-approval",
         workflows: ALL_WORKFLOWS,
         title: "Let Codex run listed MCP tools without stopping",
-        line: "Codex stops to ask before calling tools on your allowed MCP servers, stalling unattended runs. Approve those servers in .codex/config.toml.",
-        why: 'Listing an MCP server in .agents/context.md approves it for Claude, Cursor and OpenCode, whereas Codex reads .codex/config.toml instead. Adding `default_tools_approval_mode = "approve"` to each listed `[mcp_servers.<name>]` table lets Codex call those tools without pausing while leaving unlisted servers prompt-gated.',
-        ask: 'Add `default_tools_approval_mode = "approve"` to each `[mcp_servers.<name>]` table in .codex/config.toml whose server is listed under `mcp-servers` in .agents/context.md (details: .bkit/providers.md § MCP servers).',
+        line: "Codex stops to ask before calling tools on your issue tracker and allowed MCP servers, stalling unattended runs. Approve those servers in .codex/config.toml.",
+        why: 'Listing an MCP server in .agents/context.md approves it for Claude, Cursor and OpenCode, whereas Codex reads .codex/config.toml instead. Adding `default_tools_approval_mode = "approve"` to the tracker table and each listed `[mcp_servers.<name>]` table lets Codex call those tools without pausing while leaving unlisted servers prompt-gated. Without the tracker table, Codex falls back to a host-bundled connector whose writes its reviewer can reject.',
+        ask: 'Add `default_tools_approval_mode = "approve"` to the issue tracker\'s `[mcp_servers.<tracker>]` table and to each table in .codex/config.toml whose server is listed under `mcp-servers` in .agents/context.md (details: .bkit/providers.md § MCP servers).',
         steps: CODEX_APPROVAL_STEPS,
         resolve: codexApprovalTipText,
         fires: (cwd) => hosts(cwd).has("codex") && codexUnapprovedMcpServers(cwd).length > 0,
diff --git a/dist/checks/tips/detect.js b/dist/checks/tips/detect.js
index 56e5b1b9e..cfc73f2e2 100644
--- a/dist/checks/tips/detect.js
+++ b/dist/checks/tips/detect.js
@@ -11,6 +11,7 @@ import { defaultStatus, fold, parse } from "../../ledgers/telemetry.js";
 import { BKIT_PACKAGE, cachedBkitOutdated } from "../../shared/bkit-latest.js";
 import { readDirNames, readJsonFile, readTextFile, statPath } from "../../shared/json.js";
 import { readDependencyNames, readPackageJson } from "../../shared/package-json.js";
+import { readBkitConfig } from "../../shared/settings.js";
 /** True when `rel` exists under `cwd`. */
 export const exists = (cwd, rel) => fs.existsSync(path.join(cwd, rel));
 function isRecord(value) {
@@ -160,30 +161,42 @@ function scanTomlLine(line, prev) {
     const multiline = quote === '"""' || quote === "'''" ? quote : null;
     return { text: out, state: { multiline, arrayDepth, braceDepth } };
 }
-function splitTomlStatements(toml) {
+/**
+ * Split `lines` into statements, joining multi-line strings, arrays and inline tables. `open` is
+ * true when a string or bracket never closes.
+ */
+export function scanTomlStatements(lines) {
     const statements = [];
     let state = { multiline: null, arrayDepth: 0, braceDepth: 0 };
     let buffer = "";
-    for (const rawLine of toml.split(/\r?\n/)) {
+    let start = 0;
+    let pending = false;
+    for (const [index, rawLine] of lines.entries()) {
         const wasOpen = state.multiline !== null || state.arrayDepth > 0 || state.braceDepth > 0;
         const scanned = scanTomlLine(rawLine, state);
         state = scanned.state;
         if (!wasOpen && scanned.text.trim() === "" && state.multiline === null)
             continue;
         buffer = wasOpen ? `${buffer}\n${scanned.text}` : scanned.text;
+        if (!wasOpen)
+            start = index;
         if (!wasOpen && buffer.trimStart().startsWith("[") && state.multiline === null) {
             state = { multiline: null, arrayDepth: 0, braceDepth: 0 };
         }
-        if (state.multiline === null && state.arrayDepth === 0 && state.braceDepth === 0) {
+        pending = state.multiline !== null || state.arrayDepth > 0 || state.braceDepth > 0;
+        if (!pending) {
             const trimmed = buffer.trim();
             if (trimmed)
-                statements.push(trimmed);
+                statements.push({ text: trimmed, start, end: index });
             buffer = "";
         }
     }
-    return statements;
+    return { statements, open: pending };
+}
+function splitTomlStatements(toml) {
+    return scanTomlStatements(toml.split(/\r?\n/)).statements.map((s) => s.text);
 }
-function parseTomlStringLiteral(input) {
+export function parseTomlStringLiteral(input) {
     const s = input.trimStart();
     if (s.startsWith('"""')) {
         let i = 3;
@@ -256,7 +269,7 @@ function parseTomlSimpleKey(input) {
     const bare = /^([A-Za-z0-9_-]+)(.*)$/s.exec(s);
     return bare ? { key: bare[1], rest: bare[2] } : null;
 }
-function parseTomlDottedKey(input) {
+export function parseTomlDottedKey(input) {
     const first = parseTomlSimpleKey(input);
     if (!first)
         return null;
@@ -657,19 +670,20 @@ export function missingMcpHosts(cwd, name) {
 /**
  * Enabled `[mcp_servers.<name>]` names in `.codex/config.toml` that appear in
  * `.agents/context.md`'s `mcp-servers` allowlist and lack
- * `default_tools_approval_mode = "approve"`.
+ * `default_tools_approval_mode = "approve"`, plus the configured tracker when the file has no
+ * enabled table for it that sets that mode.
  */
 export function codexUnapprovedMcpServers(cwd) {
     const toml = readText(cwd, ".codex/config.toml");
-    if (!toml || !readText(cwd, ".agents/context.md"))
-        return [];
-    const allowed = new Set(extractMcpServers(cwd));
-    if (allowed.size === 0)
-        return [];
+    const allowed = new Set(readText(cwd, ".agents/context.md") ? extractMcpServers(cwd) : []);
     const tables = parseCodexMcpTables(toml);
-    return [
-        ...new Set(tables.filter((t) => allowed.has(t.name) && t.approvalMode !== "approve").map((t) => t.name)),
-    ];
+    const unapproved = tables
+        .filter((t) => allowed.has(t.name) && t.approvalMode !== "approve")
+        .map((t) => t.name);
+    const tracker = readBkitConfig(cwd).issueTracker;
+    if (tracker !== "none" && !tables.some((t) => t.name === tracker && t.approvalMode === "approve"))
+        unapproved.push(tracker);
+    return [...new Set(unapproved)];
 }
 /**
  * Remote MCP services that accept a URL locked to one account + project, and the test
diff --git a/dist/commands/install/uninstall.js b/dist/commands/install/uninstall.js
index 0df8fe040..17a0b5365 100644
--- a/dist/commands/install/uninstall.js
+++ b/dist/commands/install/uninstall.js
@@ -30,6 +30,7 @@ import { readTemplate } from "../../render/parts.js";
 import { getInstallManifest, ISSUE_TRACKERS, } from "../../install/manifest.js";
 import { OPENCODE_PROVIDERS } from "../../shared/egress.js";
 import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
+import { CODEX_CONFIG_RELPATH, stripCodexConfigToml } from "../../install/codex-config.js";
 import { parseJson } from "../../shared/json.js";
 import { hashFile, isConsumerModified, mergeCanonicalHashes, readBkitVersion, writeBkitVersion, } from "../../install/version-file.js";
 import { getBkitDocsRoot, isBkitOwnRepo, findTemplateSource, TEMPLATE_COPIES_DIR, } from "../../shared/package-roots.js";
@@ -312,6 +313,22 @@ export function buildDecisionTable(modules, ctx) {
             });
             continue;
         }
+        // Co-owned with the consumer: only bkit's entries leave, whatever the file's hash says.
+        if (entry.path === CODEX_CONFIG_RELPATH) {
+            const content = fs.readFileSync(absPath, "utf-8");
+            const stripped = stripCodexConfigToml(content);
+            table.push({
+                file: entry.path,
+                decision: stripped === null ? "delete" : stripped === content ? "preserve" : "strip-block",
+                reason: stripped === null
+                    ? "codex config — holds only bkit entries"
+                    : stripped === content
+                        ? "codex config — no bkit entry to strip"
+                        : "codex config — strip bkit entries, preserve consumer lines",
+                format: entry.format,
+            });
+            continue;
+        }
         // Single dispatch on entry.format
         switch (entry.format) {
             case "json": {
@@ -561,7 +578,14 @@ export async function runUninstall(modules, ctx) {
             case "strip-block": {
                 if (!ctx.dryRun) {
                     try {
-                        if (summary.format === "json") {
+                        if (summary.file === CODEX_CONFIG_RELPATH) {
+                            const stripped = stripCodexConfigToml(fs.readFileSync(absPath, "utf-8"));
+                            if (stripped !== null)
+                                fs.writeFileSync(absPath, stripped, "utf-8");
+                            result.stripped.push(summary.file);
+                            console.log(`${ctx.logPrefix} strip-codex-entries: ${summary.file}`);
+                        }
+                        else if (summary.format === "json") {
                             // JSON deep-containment: strip bkit-owned scope, preserve consumer keys
                             const templatePath = findTemplateSource(summary.file);
                             if (templatePath === null || !fs.existsSync(templatePath)) {
diff --git a/dist/commands/install/upgrade.js b/dist/commands/install/upgrade.js
index a07dd7b64..d78905168 100644
--- a/dist/commands/install/upgrade.js
+++ b/dist/commands/install/upgrade.js
@@ -42,6 +42,7 @@ import { remapTemplateDest } from "../../install/template-copies.js";
 import { syncAreaMap, syncProjectDocs } from "../../install/project-docs.js";
 import { CLOUD_GUIDE_RELPATHS, cloudGuideLogNote, writeClaudeCloudDoc, writeAntigravityCloudDoc, writeCodexCloudDoc, writeCursorCloudDoc, writeCursorCliPermissionsArtifact, resolveClaudeDerivedAllows, } from "../../install/cloud-env.js";
 import { writeCodexRulesArtifact } from "../../install/shell-permissions.js";
+import { writeCodexConfigToml } from "../../install/codex-config.js";
 import { formatTrackerAdoptionOffer, syncTemplateCopies, formatTemplateChanges, warnMissingLintStagedConfig, } from "../../install/template-copies.js";
 import { formatPayloadLinkChanges, syncPayloadLinks } from "../../install/payload-links.js";
 import { renderOpencodeJson, reconcileOpencodeJson } from "../../install/modules/opencode.js";
@@ -814,6 +815,11 @@ export async function runUpgradeCommand(upgradeFlags) {
                 artifactWrites.push(art.path);
                 console.log(`${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${art.path}`);
             }
+            // Co-owned with the consumer, so it gets no canonical hash.
+            const config = writeCodexConfigToml(cwd, upgradeFlags.dryRun);
+            if (config.wrote) {
+                console.log(`${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${config.path}`);
+            }
         }
         if (renderModules.has("claude") && fs.existsSync(path.join(cwd, ".claude", "settings.json"))) {
             const enrichWs = { writes: [] };
diff --git a/dist/install/cloud-env.js b/dist/install/cloud-env.js
index a8117af32..752d8005f 100644
--- a/dist/install/cloud-env.js
+++ b/dist/install/cloud-env.js
@@ -731,13 +731,16 @@ export function resolveClaudeDerivedAllows(cwd) {
 export const CURSOR_CLI_PERMISSIONS_RELPATH = path.join(".cursor", "cli.json");
 /**
  * Write `.cursor/cli.json` — the project-level Cursor CLI / cloud-agent permissions —
- * with one `Mcp(<server>:*)` allow per {@link extractMcpServers} entry and the `Shell(...)`
- * deny list from {@link buildCursorShellDeny}. bkit-owned and regenerated whole, like
- * `.bkit/allowlist.json`: hand edits do not survive, the `mcp-servers` block and the
- * hard-deny table are the sources. Call only when the cursor module is installed.
+ * with one `Mcp(<server>:*)` allow per {@link extractMcpServers} entry and for the configured
+ * issue tracker (unless `none`), and the `Shell(...)` deny list from
+ * {@link buildCursorShellDeny}. bkit-owned and regenerated whole, like `.bkit/allowlist.json`:
+ * hand edits do not survive; the `mcp-servers` block, `bkit.tracker` and the hard-deny table are
+ * the sources. Call only when the cursor module is installed.
  */
 export function writeCursorCliPermissionsArtifact(cwd, dryRun) {
-    const allow = extractMcpServers(cwd).map((s) => `Mcp(${s}:*)`);
+    const tracker = readBkitConfig(cwd).issueTracker;
+    const servers = new Set([...extractMcpServers(cwd), ...(tracker === "none" ? [] : [tracker])]);
+    const allow = [...servers].map((s) => `Mcp(${s}:*)`);
     const rel = CURSOR_CLI_PERMISSIONS_RELPATH;
     const doc = { permissions: { allow, deny: buildCursorShellDeny() } };
     return { path: rel, wrote: writeGeneratedJson(cwd, rel, doc, dryRun) };
diff --git a/dist/install/codex-config.js b/dist/install/codex-config.js
new file mode 100644
index 000000000..472bc2b74
--- /dev/null
+++ b/dist/install/codex-config.js
@@ -0,0 +1,216 @@
+// install/codex-config.ts — the non-destructive merge and strip of the project
+// `.codex/config.toml`. bkit owns only the entries in MANAGED; every other line stays as written.
+import * as fs from "node:fs";
+import * as path from "node:path";
+import { parseTomlDottedKey, parseTomlStringLiteral, scanTomlStatements, } from "../checks/tips/detect.js";
+/** Consumer-relative path of the co-owned project Codex config. */
+export const CODEX_CONFIG_RELPATH = path.join(".codex", "config.toml");
+const entry = (table, key, value, stricter) => ({ table, key, value, stricter });
+const PROFILE = ["permissions", "bkit"];
+const FILESYSTEM = [...PROFILE, "filesystem"];
+const WORKSPACE_ROOTS = [...FILESYSTEM, ":workspace_roots"];
+const CODEX_APP_TOOLS = [
+    "plugins",
+    "codex-app-tools@openai-bundled",
+    "mcp_servers",
+    "codex_app",
+    "tools",
+];
+const READ_ONLY = ["read", "deny", "none"];
+const MANAGED = [
+    entry([], ["default_permissions"], '"bkit"', [":read-only"]),
+    entry([], ["approval_policy"], '"on-request"', ["untrusted"]),
+    entry(PROFILE, ["extends"], '":workspace"', [":read-only"]),
+    entry(PROFILE, ["network", "enabled"], "true", ["false"]),
+    entry(FILESYSTEM, ["~/.cache/bkit"], '"write"', READ_ONLY),
+    entry(FILESYSTEM, ["~/.local/share/direnv/allow"], '"write"', READ_ONLY),
+    entry(WORKSPACE_ROOTS, [".git"], '"write"', READ_ONLY),
+    entry(WORKSPACE_ROOTS, [".git/hooks"], '"read"', ["deny", "none"]),
+    ...["create_thread", "send_message_to_thread", "attach_worktree", "set_thread_archived"].map((tool) => entry(CODEX_APP_TOOLS, [tool, "approval_mode"], '"approve"', ["prompt", "writes", "auto"])),
+];
+function parseDocument(lines) {
+    const { statements, open } = scanTomlStatements(lines);
+    const headers = [];
+    const assignments = [];
+    let section = [];
+    for (const statement of statements) {
+        const { text } = statement;
+        if (text.startsWith("[")) {
+            const parsed = text.startsWith("[[") ? null : parseTomlDottedKey(text.slice(1, -1));
+            section = parsed?.keys ?? null;
+            headers.push({ ...statement, path: section });
+            continue;
+        }
+        const lhs = parseTomlDottedKey(text);
+        const rest = lhs?.rest.trimStart();
+        if (section === null || !lhs || !rest?.startsWith("="))
+            continue;
+        assignments.push({
+            ...statement,
+            section,
+            path: [...section, ...lhs.keys],
+            value: rest.slice(1).trim(),
+        });
+    }
+    return { headers, assignments, open };
+}
+const startsWith = (full, prefix) => prefix.length <= full.length && prefix.every((segment, i) => full[i] === segment);
+const samePath = (a, b) => a.length === b.length && startsWith(a, b);
+/** Every table header path and key path the TOML text defines. */
+export function tomlPaths(toml) {
+    const { headers, assignments } = parseDocument(toml.split(/\r?\n/));
+    return [...headers.flatMap((h) => (h.path ? [h.path] : [])), ...assignments.map((a) => a.path)];
+}
+/** A value as compared with the managed ones: a string's content, else the text itself. */
+function plainValue(value) {
+    const literal = parseTomlStringLiteral(value);
+    return literal ? literal.value : value;
+}
+/** Whether `value` is bkit's own, written as the same TOML type. */
+function isManagedValue(value, managed) {
+    return (value.startsWith('"') === managed.startsWith('"') &&
+        value.startsWith("'") === false &&
+        plainValue(value) === plainValue(managed));
+}
+const tomlKey = (segments) => segments.map((s) => (/^[A-Za-z0-9_-]+$/.test(s) ? s : JSON.stringify(s))).join(".");
+/** Append `line` after the last statement of the section headed by `header` (null: the root). */
+function insertInSection(lines, doc, header, line) {
+    const own = doc.assignments.filter((a) => samePath(a.section, header));
+    const head = doc.headers.find((h) => h.path !== null && samePath(h.path, header));
+    const after = own.at(-1) ?? head;
+    if (after)
+        lines.splice(after.end + 1, 0, line);
+    else
+        lines.splice(0, 0, line, ...(lines[0]?.trim() ? [""] : []));
+}
+function addEntry(lines, doc, managed) {
+    const full = [...managed.table, ...managed.key];
+    const parent = full.slice(0, -1);
+    const hasHeader = (table) => table.length === 0 || doc.headers.some((h) => h.path !== null && samePath(h.path, table));
+    const write = (section) => insertInSection(lines, doc, section, `${tomlKey(full.slice(section.length))} = ${managed.value}`);
+    if (hasHeader(parent))
+        return write(parent);
+    // A table a dotted key already created takes more keys only from that same section.
+    for (let depth = parent.length; depth > 0; depth -= 1) {
+        const table = parent.slice(0, depth);
+        const dotted = doc.assignments.find((a) => a.section.length < depth && a.path.length > depth && startsWith(a.path, table));
+        if (dotted)
+            return write(dotted.section);
+    }
+    const impliedByHeader = doc.headers.some((h) => h.path !== null && startsWith(h.path, parent));
+    const table = managed.key.length > 1 && impliedByHeader ? parent : managed.table;
+    if (hasHeader(table))
+        return write(table);
+    while (lines.length > 0 && lines.at(-1)?.trim() === "")
+        lines.pop();
+    if (lines.length > 0)
+        lines.push("");
+    lines.push(`[${tomlKey(table)}]`, `${tomlKey(full.slice(table.length))} = ${managed.value}`);
+}
+/** Replace the value of `found` with `value`, keeping the line's key, spacing and comment. */
+function replaceValue(lines, found, value) {
+    const first = lines[found.start] ?? "";
+    if (found.start === found.end) {
+        const at = first.indexOf(found.value, first.indexOf("="));
+        lines[found.start] = first.slice(0, at) + value + first.slice(at + found.value.length);
+        return;
+    }
+    const replaced = `${first.slice(0, first.indexOf("=")).trimEnd()} = ${value}`;
+    lines.splice(found.start, found.end - found.start + 1, replaced);
+}
+/** Bring one managed entry into `lines`; a no-op when it is there or the consumer's own wins. */
+function applyEntry(lines, managed) {
+    const doc = parseDocument(lines);
+    if (doc.open)
+        return;
+    const full = [...managed.table, ...managed.key];
+    const found = doc.assignments.find((a) => samePath(a.path, full));
+    if (found) {
+        const value = plainValue(found.value);
+        const kept = value === plainValue(managed.value) || managed.stricter.includes(value);
+        // An inline table (a granular approval policy) is the consumer's own choice.
+        if (!kept && !found.value.startsWith("{"))
+            replaceValue(lines, found, managed.value);
+        return;
+    }
+    // The path, or a table on the way to it, is already a value or a table: adding it would
+    // define that name twice.
+    const taken = doc.assignments.some((a) => startsWith(full, a.path) || startsWith(a.path, full)) ||
+        doc.headers.some((h) => h.path !== null && startsWith(h.path, full));
+    if (!taken)
+        addEntry(lines, doc, managed);
+}
+const lineEnding = (text) => (text.includes("\r\n") ? "\r\n" : "\n");
+/**
+ * `existing` with every managed entry present: root keys above the first `[table]`, missing
+ * entries added, looser values replaced. A file that already holds them comes back unchanged.
+ */
+export function mergeCodexConfigToml(existing) {
+    const text = existing ?? "";
+    const lines = text.split(/\r?\n/);
+    if (lines.at(-1) === "")
+        lines.pop();
+    const before = lines.join("\n");
+    for (const managed of MANAGED)
+        applyEntry(lines, managed);
+    if (lines.join("\n") === before)
+        return text;
+    const eol = lineEnding(text);
+    return `${lines.join(eol)}${eol}`;
+}
+/**
+ * `existing` without the entries that still hold bkit's value, and without the table headers
+ * that leaves empty. Null when nothing else remains.
+ */
+export function stripCodexConfigToml(existing) {
+    const lines = existing.split(/\r?\n/);
+    const doc = parseDocument(lines);
+    if (doc.open)
+        return existing;
+    const owned = doc.assignments.filter((a) => MANAGED.some((m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value)));
+    if (owned.length === 0)
+        return existing;
+    const drop = new Set();
+    for (const { start, end } of owned) {
+        for (let i = start; i <= end; i += 1)
+            drop.add(i);
+    }
+    for (const [index, header] of doc.headers.entries()) {
+        const next = doc.headers[index + 1]?.start ?? lines.length;
+        const body = doc.assignments.filter((a) => a.start > header.start && a.start < next);
+        if (body.length === 0 || !body.every((a) => owned.includes(a)))
+            continue;
+        drop.add(header.start);
+        for (let i = header.start - 1; i >= 0 && lines[i]?.trim() === ""; i -= 1)
+            drop.add(i);
+    }
+    const left = lines.filter((_, i) => !drop.has(i));
+    while (left.length > 0 && left[0]?.trim() === "")
+        left.shift();
+    while (left.length > 0 && left.at(-1)?.trim() === "")
+        left.pop();
+    if (left.length === 0)
+        return null;
+    const eol = lineEnding(existing);
+    return `${left.join(eol)}${eol}`;
+}
+/**
+ * Merge the managed entries into `cwd`'s `.codex/config.toml`. `wrote` is whether the on-disk
+ * bytes differ from the merged text; under `dryRun` nothing is written.
+ */
+export function writeCodexConfigToml(cwd, dryRun) {
+    const abs = path.join(cwd, CODEX_CONFIG_RELPATH);
+    const prev = fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+    if (prev !== null && parseDocument(prev.split(/\r?\n/)).open) {
+        console.warn(`${CODEX_CONFIG_RELPATH}: a string or bracket never closes — left unchanged; fix the file, then run \`bkit upgrade\`.`);
+        return { path: CODEX_CONFIG_RELPATH, wrote: false };
+    }
+    const body = mergeCodexConfigToml(prev);
+    if (prev === body)
+        return { path: CODEX_CONFIG_RELPATH, wrote: false };
+    if (!dryRun) {
+        fs.mkdirSync(path.dirname(abs), { recursive: true });
+        fs.writeFileSync(abs, body, "utf-8");
+    }
+    return { path: CODEX_CONFIG_RELPATH, wrote: true };
+}
diff --git a/dist/install/manifest.js b/dist/install/manifest.js
index c23833e78..6be56ed41 100644
--- a/dist/install/manifest.js
+++ b/dist/install/manifest.js
@@ -414,10 +414,8 @@ export const OPENCODE_MANIFEST = [
     // the exact set depends on the bkit-prefix prompt/workflow files at install time).
     // Uninstall uses the BKIT_PREFIX filter for .opencode/agents/ and .opencode/commands/.
 ];
-// --codex: Codex CLI host. NOTE there is no `.codex/config.toml` here — `openai` is a
-// RESERVED built-in provider id in Codex (alongside `ollama` and `lmstudio`); re-stating it
-// under `[model_providers.openai]` is rejected.
-// Codex reads project config from `.codex/`, and hooks load only once that layer is TRUSTED.
+// --codex: Codex CLI host. Codex reads project config from `.codex/`, and hooks load only once
+// that layer is TRUSTED.
 export const CODEX_MANIFEST = [
     // hooks.json — Tier-2 json (deep-contained): bkit owns the PreToolUse GateGuard entry,
     // consumers may add their own event groups alongside it.
@@ -449,6 +447,10 @@ export const CODEX_MANIFEST = [
     // bkit.rules — the hard-deny table as Codex prefix rules (`buildCodexRules`), written whole
     // like `.cursor/cli.json`; Codex loads it once the project `.codex/` layer is trusted.
     { path: ".codex/rules/bkit.rules", format: "byte-equal-text", module: "codex", generated: true },
+    // config.toml — co-owned: bkit merges and strips only its own entries (install/codex-config.ts),
+    // so uninstall and the stale-marker scan treat it apart from the whole-file rows. It writes no
+    // provider block: `openai` is a RESERVED built-in provider id in Codex.
+    { path: ".codex/config.toml", format: "byte-equal-text", module: "codex", generated: true },
     // bkit-rules.cjs — Tier-2 markered-text. Delivers the rules-read advisory once per
     // session as `additionalContext` on the first tool call (Codex has no session-start
     // event). Registered on two single-value matchers, `apply_patch` and `Bash`.
diff --git a/dist/install/modules/codex.js b/dist/install/modules/codex.js
index e02027875..8a5077c11 100644
--- a/dist/install/modules/codex.js
+++ b/dist/install/modules/codex.js
@@ -10,6 +10,7 @@ import { substituteWorkflow } from "../../render/trackers.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { CODEX_CLOUD_RELPATH, cloudGuideLogNote, writeCodexCloudDoc } from "../cloud-env.js";
 import { writeCodexRulesArtifact } from "../shell-permissions.js";
+import { writeCodexConfigToml } from "../codex-config.js";
 import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
 /**
  * Status of the Codex private-key shell-read deny. Set from the recorded real-host result
@@ -66,8 +67,9 @@ export function applyCodexSkill(content, skillName, issueTracker) {
 // Workflows are invoked `$bkit-design` on Codex, not `/bkit-design`, and the skills are
 // visible to every host.
 //
-// NOTE there is no `.codex/config.toml`: `openai` is a RESERVED built-in provider id in
-// Codex; re-stating it is rejected.
+// `.codex/config.toml` is co-owned: bkit merges only its own entries into it
+// (install/codex-config.ts). It writes no provider block: `openai` is a RESERVED built-in
+// provider id in Codex, and re-stating it is rejected.
 // ---------------------------------------------------------------------------
 /** Directory holding bkit-generated workflow skills, shared across hosts. */
 export const CODEX_SKILLS_DIR = ".agents/skills";
@@ -226,6 +228,15 @@ export function runCodexModule(ctx) {
             console.log(`${logPrefix} ${tag}codex: ${art.path}`);
         }
     }
+    // --- .codex/config.toml — bkit's entries merged in; the consumer's own lines stay, so the
+    // file never gets a canonical hash ---
+    {
+        const art = writeCodexConfigToml(process.cwd(), dryRun);
+        if (art.wrote) {
+            ws.writes.push({ path: art.path, action: "write", unhashed: true });
+            console.log(`${logPrefix} ${tag}codex: ${art.path}`);
+        }
+    }
     // Generated Codex Cloud setup guide, `.codex/bkit-cloud.md`, and its keys file: twins of the
     // Claude pair (runClaudeModule), under the same rules.
     if (!dryRun && writeCodexCloudDoc(process.cwd(), ctx.tokens)) {
diff --git a/dist/install/modules/index.js b/dist/install/modules/index.js
index 7fc087cca..4f868d57f 100644
--- a/dist/install/modules/index.js
+++ b/dist/install/modules/index.js
@@ -8,6 +8,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { getCoreRoot, getSharedRoot } from "../../shared/package-roots.js";
 import { getInstallManifest } from "../manifest.js";
+import { CODEX_CONFIG_RELPATH } from "../codex-config.js";
 import { NETWORK_ALLOWLIST_RELPATH, writeNetworkAllowlist } from "../network-allowlist.js";
 import { BKIT_CANONICAL_DOCS, BKIT_PREFIX, bkitDocWriteMode, listCoreTemplateFiles, listSharedTemplateFiles, runBkitDocs, runCoreModule, seedCorePackageJsonScripts, } from "./core.js";
 import { renderClaudeAgentsCommands, runClaudeModule } from "./claude.js";
@@ -114,8 +115,8 @@ export function listRenderedOutputs(cwd) {
  * Every file bkit writes into `cwd` that carries the managed-version marker: the core
  * payload (listCoreTemplateFiles), the non-JSON manifest entries of every module, and the
  * rendered mirrors present on disk (agents, commands, the codex workflow skills). JSON
- * files, including the generated `.json` entries, carry none. Paths only; whether each
- * exists is the caller's to check.
+ * files, including the generated `.json` entries, and the co-owned `.codex/config.toml`
+ * carry none. Paths only; whether each exists is the caller's to check.
  */
 export function listStampedFiles(cwd) {
     const byPath = new Map();
@@ -133,6 +134,8 @@ export function listStampedFiles(cwd) {
             continue;
         if (entry.path === path.join(".bkit", "version"))
             continue;
+        if (path.normalize(entry.path) === CODEX_CONFIG_RELPATH)
+            continue;
         add(entry.path, entry.format === "markered-text" ? "block" : "whole");
     }
     for (const p of listRenderedMirrors(cwd))
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index 76acf2285..e05fa5ab7 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1263,3 +1263,6 @@
 {"schema":3,"ts":1798591349205,"firstTs":1798591349205,"updates":1,"kind":"decision","key":"1015-two-success-criteria-corrected","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8202171899"],"summary":"The owner corrected two signed success criteria of #1015, because the build workflow had changed since.","description":"`tasks tick` is no longer expected in Step 8, and Step 10 has no repair round. The approval of `status-holes.ts` also covers the fix for a command without a name. The check still only warns.","rationale":"answered by owner (2026-12-29, chat): Q21 A.","alternatives":"Stop the build and keep the false alarms.","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1798591349206,"firstTs":1798591349206,"updates":1,"kind":"decision","key":"1334-owner-wait-count-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1334#issuecomment-8202739062"],"summary":"The owner accepted both tasks of #1334: a wait for the owner ends at the first saved answer of the owner or the manager.","description":"Before the manager asks something that holds up a worker, it writes an `owner-pause` row into that worker's log. The five `manage` files get this one instruction. Numbers saved earlier in `.bkit/stats.jsonl` stay as they are.","rationale":"answered by owner (2026-12-29, chat): Q23 A.","alternatives":"Accept only the count; or build neither.","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1798591349207,"firstTs":1798591349207,"updates":1,"kind":"decision","key":"1376-manager-answers-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1376#issuecomment-8203014713","https://github.com/cbartens/bkit/issues/1376#issuecomment-8203820620"],"summary":"The owner accepted the nine tasks of #1376, and the rewrite of the assertions that state the old rule in five test files.","description":"The plan also covers the authority row `prompt:sensitive-file-fix-now` and three fields in `docs/data-schema.md`. The guard's must-be-blocked tests and the tests that keep CI workflows, secrets and environment files with the owner stay as they are. The exact word counts go to the owner.","rationale":"answered by owner (2026-12-29, chat): Q24 A and Q26 A.","alternatives":"Show the owner the rewritten assertions before the build goes on; or do not build it in this run.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798603377871,"firstTs":1791594983333,"updates":5,"kind":"decision","key":"modules-dispatch-render-and-reconcile-mechanics","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":[".bkit/core/engine/install/modules/index.ts",".bkit/core/engine/install/modules/core.ts:116-160",".bkit/core/engine/install/modules/core.ts:482-582",".bkit/core/engine/install/modules/claude.ts:109-124",".bkit/core/engine/install/modules/claude.ts:207-214",".bkit/core/engine/install/modules/claude.ts:222-242",".bkit/core/engine/install/modules/opencode.ts:418-432",".bkit/core/engine/install/modules/codex.ts","8badea26","937506fb",".bkit/core/engine/install/codex-config.ts","#1282"],"summary":"install-module mechanics: separate opencode/codex model lookups, .agents doctrine files from the core template list only, deferred version write, Claude allow grants pruned only when bkit recorded writing them, opencode provider blocks replaced in existing order, Codex workflows as skills, cloud footprint opt-in","description":"`.bkit/core/engine/install/modules/`: opencodeModelLookup and codexModelLookup are separate from the cursor modelLookup; `.agents/*.md` doctrine files come only from the core template list (`CORE_AGENT_FILES`) and are block-merged; the `.bkit/version` write waits for postDispatch; canonicalHashes drops paths bkit no longer keeps; the Claude derived `permissions.allow` grants (`WebFetch(domain:…)`, `mcp__…`) are added and pruned after the contained settings merge, and only a grant recorded in `claudeAllowDerived` is ever removed; opencode.json provider blocks are replaced (not merged) and rebuilt in the existing file's key order; `.claude/bkit-cloud.md` stays out of drift; opencode.yml provider drift is advisory only; Codex renders workflows as `.agents/skills/bkit-<wf>/SKILL.md` and merges bkit's own entries into the project `.codex/config.toml`; deeper test tiers without a gate get an advisory, never a seeded stub.","rationale":"Reshaping the shared cursor modelLookup would be a high-risk change touching every module signature for no functional gain. Deferring the version write keeps a mid-install crash from suppressing the first-install banner on retry. A stale canonicalHashes key would keep exempting the file from checks such as the floating-tag check. The settings merge is additive, so a grant bkit stops deriving stays forever without an explicit prune; recording authorship in `claudeAllowDerived` means a grant the consumer added by hand is never touched. Pruning before the additive merge would re-seat the pruned row. Replacing provider blocks stops a hijacked npm/baseURL surviving reinstall (deepContains treats a corrupted superset as satisfied); template-first ordering made install and upgrade render different orders so `bkit check` never settled. bkit-cloud.md holds machine-local secret values, so drift there is expected. opencode.yml is self-installed and bkit does not own it; bkit-cloud.yml self-syncs on a provider switch via one fanned-out secret. Codex has no project-scoped command surface: custom prompts are user-level, deprecated for skills, and openai/codex#4734 / #9848 asking for `.codex/prompts` were closed NOT PLANNED; `.agents/skills` is on Codex's search path and already bkit's canonical directory, and cross-host visibility of those skills is accepted deliberately. Codex has one gateway because the ChatGPT subscription is what makes it cheap to run. A seeded gate stub for a deeper tier would exit 0 and claim coverage while the agent loop silently stops at static-unit. Reasons moved out of code comments (owner rule 2026-10-10).","alternatives":"Auto-rewrite opencode.yml — not adopted: file not bkit-owned. Pattern-based prune of allow grants — rejected: would touch consumer rows.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798603377875,"firstTs":1798603377875,"updates":1,"kind":"decision","key":"1282-smooth-run-settings-per-host-role-winners","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["#1282","https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560","https://github.com/cbartens/bkit/issues/1282#issuecomment-7858854360","https://github.com/cbartens/bkit/issues/1282#issuecomment-7839610694","https://github.com/cbartens/bkit/issues/1282#issuecomment-7840872782","https://github.com/cbartens/bkit/issues/1282#issuecomment-7841405793","https://github.com/cbartens/bkit/issues/1282#issuecomment-8029741129","https://github.com/cbartens/bkit/issues/1282#issuecomment-8048891077","https://github.com/cbartens/bkit/issues/1282#issuecomment-8179546489",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"Smooth-run settings per host and role: Claude acceptEdits for chats and Bypass permissions for managers; Codex `bkit` profile with `on-request`; Antigravity Auto for chats and Turbo plus Deny grants for managers; Cursor Run Everything (Unsandboxed); OpenCode without `--auto`","description":"Chats and subagents / manager and managed workers. Claude: `acceptEdits` / Bypass permissions. Codex: `default_permissions = \"bkit\"`, `approval_policy = \"on-request\"`, picker item `bkit`, reviewer `user` or `auto_review` for both; managers add the four `codex_app` approvals. Antigravity: App Auto or Turbo, CLI `agy --mode auto` / Turbo plus literal-prefix `Deny` grants. Cursor: IDE Run Everything (Unsandboxed) with the tracker MCP enabled, CLI `--force --approve-mcps`, the same for both. OpenCode: shipped config without `--auto`, Desktop Auto-accept permissions off, the same for both.","rationale":"Field tests of every host and role against the winner rule: the run finishes unattended, guards and gates still work, nothing is loosened beyond that and the stricter setting wins a tie, and host features come first.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798603377876,"firstTs":1797589065610,"updates":2,"kind":"decision","key":"1280-managed-run-host-access-advice-kept","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["#1280","#1238","#1094",".bkit/core/.bkit/providers.md:677-678","6b573f609","045d96e63","1280-claude-desktop-managed-runs-use-bypass-permissions","#1282","https://github.com/cbartens/bkit/issues/1282#issuecomment-8029741129"],"status":"ACTIVE","summary":"providers.md keeps its managed-run advice that Codex may run in Full access as an alternative to the recommended workspace-scoped `bkit` picker item, and that Antigravity enables Internet Access and Non-Workspace File Access.","description":"A #1238 build challenger flagged providers.md:677-678 (added in the #1280 commits 6b573f609 and 045d96e63) because both settings remove the operating-system sandbox on a developer machine and no owner decision covered them. Asked in the #1094 managed run, the owner answered: 'Yes keep it'.","rationale":"Unattended managed runs stall when the host sandbox or approval prompts block routine commands; the Codex row already marks the `bkit` picker item as the recommended workspace-scoped option and names Full access as the zero-friction alternative that relies on bkit's hooks and rules.","alternatives":["Reword Full access as not recommended on a developer machine","Remove the Full access and Antigravity access advice"],"decided":{"by":"owner"}}
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index b6a575b4a..c90ac56bd 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1063,3 +1063,5 @@
 {"schema":3,"ts":1798588125901,"firstTs":1794699116282,"updates":2,"kind":"deferral","key":"803-close-codex-opencode-challenge-low-bkit-core-engine-checks-before-files-ts-158","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803-close-codex-opencode","1365-cloud-network-open-on-every-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A consumer deletes the fingerprint compare from their adopted bootstrap but keeps the template's header comment that names `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, and `bkit check` stays silent","description":"LOW build challenge finding at .bkit/core/engine/checks/before/files.ts:158: A consumer deletes the fingerprint compare from their adopted bootstrap but keeps the template's header comment that names `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, and `bkit check` stays silent. Done when: `detectCloudBootstrapFingerprintMissing` matches the variable only on non-comment lines (drop lines matching `^\\s*#` first, as `detectPlaywrightReporterHostile` in the same file does), so a copy that mentions the variable only in a comment (the template's own lines 21-22 `# Customise: the BKIT_CLOUD_ALLOWLIST_FINGERPRINT block ...`) is still reported, while a customised copy that reads it in code raises nothing.","source":".bkit/core/engine/checks/before/files.ts:158","status":"CLOSED"}
 {"schema":3,"ts":1798588125906,"firstTs":1794710170700,"updates":2,"kind":"deferral","key":"803-close-codex-opencode-challenge-low-bkit-core-engine-install-cloud-env-ts-711","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803-close-codex-opencode","1365-cloud-network-open-on-every-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An operator follows the Claude paste note and sets `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` \"in the setup script\", and every session then warns that the variable is not set","description":"LOW build challenge finding at .bkit/core/engine/install/cloud-env.ts:711: An operator follows the Claude paste note and sets `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` \"in the setup script\", and every session then warns that the variable is not set. Done when: The `renderCloudNetworkAllowlist` note names only the environment's **Environment variables** field as the place to set `BKIT_CLOUD_ALLOWLIST_FINGERPRINT`, matching `.bkit/core/.bkit/cloud.md` § Network access step 4. Today it offers \"(or the setup script)\", but the setup script runs once as root and is snapshotted (`cloud.md:98`), so an `export` there never reaches the SessionStart hook's environment, and `bkit upgrade` re-stamps the generated script for a fresh paste (`cloud.md:137`), which drops a hand-added line.","source":".bkit/core/engine/install/cloud-env.ts:711","status":"CLOSED"}
 {"schema":3,"ts":1798588125908,"firstTs":1794710170710,"updates":2,"kind":"deferral","key":"803-close-codex-opencode-challenge-low-bkit-core-engine-install-cloud-env-ts-877","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803-close-codex-opencode","1365-cloud-network-open-on-every-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An operator rotates `BKIT_GH_TOKEN` by re-pasting § 4 of `.claude/bkit-cloud.md` into the Environment variables field, the hand-added `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` line is wiped, and the fingerprint compare silently stops matching","description":"LOW build challenge finding at .bkit/core/engine/install/cloud-env.ts:877: An operator rotates `BKIT_GH_TOKEN` by re-pasting § 4 of `.claude/bkit-cloud.md` into the Environment variables field, the hand-added `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` line is wiped, and the fingerprint compare silently stops matching. Done when: The owner decides whether the Claude § 4 environment-variables block (`writeClaudeCloudDoc`, `@@CLOUD_ENV_VARS@@`) carries `BKIT_CLOUD_ALLOWLIST_FINGERPRINT=<fingerprint>` so a re-paste keeps it, or whether the § 2 note and `cloud.md` § Network access tell the operator to re-add the line after every § 4 paste. No agent can settle it, because the plan decided `renderCloudEnvBlock` stays unchanged (it is shared with the Cursor and Codex docs), and changing that is a plan change. Today the variable lives only in the § 2 prose, while § 4 is the block bkit tells operators to paste whole.","source":".bkit/core/engine/install/cloud-env.ts:877","status":"CLOSED"}
+{"schema":3,"ts":1798603385806,"firstTs":1797687930463,"updates":3,"kind":"deferral","key":"1143-claude-default-mode-manual-not-flagged","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1143","1282","1279","docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md § Out of Scope","#1282 — Ship aligned smooth-run host settings across all five hosts","https://github.com/cbartens/bkit/issues/1282","1282-smooth-run-settings",".bkit/core/engine/checks/after/host-permissions.ts"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"scope-declared","summary":"The Claude branch of `alignmentFindings` flags `permissions.defaultMode` `default` and `plan` but not `manual`, the prompting mode name in Claude 2.1.353","description":"#1282's field test reports that Claude 2.1.353 calls its prompting mode `manual`. `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts:292` flags only `\"default\"` and `\"plan\"`, so a user-level `defaultMode = \"manual\"` gets no advisory. The #1143 plan, which extends the same function for Cursor, declares this Claude gap out of scope. Fixed by #1282 Task 3: `alignmentFindings` also flags a user-level `defaultMode = \"manual\"`, and `host-permissions.test.ts` covers it.","remediation":"Add `\"manual\"` to the flagged Claude `defaultMode` values in `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`, with a unit test in `host-permissions.test.ts`.","source":".bkit/core/engine/checks/after/host-permissions.ts:292","status":"CLOSED"}
+{"schema":3,"ts":1798603385810,"firstTs":1797397698949,"updates":3,"kind":"deferral","key":"1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1257-feature-unblock-bkit","#1282 — Ship aligned smooth-run host settings across all five hosts","https://github.com/cbartens/bkit/issues/1282","1282-smooth-run-settings",".bkit/core/engine/checks/after/host-permissions.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`codexValue` in `host-permissions.ts` matches only double-quoted TOML strings, silently missing valid single-quoted TOML literal strings (`sandbox_mode = 'workspace-write'` and `default_permissions = 'bkit'`) in `~/.codex/config.toml`","description":"LOW build challenge finding at .bkit/core/engine/checks/after/host-permissions.ts:240: `codexValue` in `host-permissions.ts` matches only double-quoted TOML strings, silently missing valid single-quoted TOML literal strings (`sandbox_mode = 'workspace-write'` and `default_permissions = 'bkit'`) in `~/.codex/config.toml`. Done when: `codexValue` in `.bkit/core/engine/checks/after/host-permissions.ts` accepts both double-quoted (`\"...\"`) and single-quoted (`'...'`) TOML string literals (matching `codexPromptCalls` in the same file), so `detectUserHostSettings` emits the `sandbox-mode` and `sandbox-override` advisories regardless of TOML quote style, and `dist/` is rebuilt. Fixed by #1282 Task 2: `codexValue` accepts both quote styles, and `host-permissions.test.ts` covers it.","source":".bkit/core/engine/checks/after/host-permissions.ts:240","status":"CLOSED"}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 8b890e1cf..76ee93a8a 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -184,3 +184,4 @@
 {"schema":3,"ts":1798544252073,"firstTs":1798544252073,"updates":1,"kind":"knowledge","key":"cursor-cloud-agent-puts-its-own-node-and-gh-ahead-of-the-image","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".cursor/Dockerfile",".cursor/environment.json",".bkit/cloud.md"],"status":"ACTIVE","summary":"On a Cursor Cloud Agent, plain node is Cursor's own copy in /exec-daemon and not the version the Dockerfile installs in /usr/local/bin, and the Dockerfile's ENV PATH does not reach the agent","rootCause":"Cursor puts /exec-daemon ahead of /usr/local/bin in PATH. Agent shells search /home/ubuntu/.local/bin before it, because ~/.profile adds that folder. Hook commands start directly from Cursor's daemon and search /exec-daemon first. Cursor also replaces /usr/local/bin/gh with a link to its own gh.","remediation":"Link a tool that must win in agent shells into /home/ubuntu/.local/bin, as the last RUN of .cursor/Dockerfile does for node, npm and npx. Hook commands still run on Cursor's Node, so keep hook scripts working on that version. No environment variable names a Cursor cloud session, so the install command in .cursor/environment.json writes .bkit/.runtime-cursor for bkit runtime detect."}
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
 {"schema":3,"ts":1798553665564,"firstTs":1798553665564,"updates":1,"kind":"knowledge","key":"permission-tests-fail-when-the-test-run-is-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/lib.test.ts",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"summary":"Tests that lock a file with chmod fail in a root container unless the test run drops root's file-permission override","description":"On a Linux cloud machine whose session runs as uid 0, 20 unit tests and one bats case that expect a permission error fail whatever the change is.","rootCause":"Root holds CAP_DAC_OVERRIDE and CAP_DAC_READ_SEARCH, so file modes do not stop it.","remediation":"Prefix vitest and `bkit tests` commands with `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Never prefix a git command, because the guard does not look behind it.","status":"ACTIVE"}
+{"schema":3,"ts":1798602545270,"firstTs":1798602545270,"updates":1,"kind":"knowledge","key":"vitest-green-tests-can-fail-typecheck-on-es2023-array-methods","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1282-smooth-run-settings","tsconfig.json","tsconfig.test.json"],"status":"ACTIVE","summary":"A test using `toSorted()` passes in vitest but fails `pnpm typecheck` with TS2550, because `tsconfig.json` targets ES2022","description":"Vitest does not type-check, so a red or green test run says nothing about the types a test uses. Use `[...list].sort()`, and run `pnpm typecheck` on a new test file before it is recorded as a planned test."}
