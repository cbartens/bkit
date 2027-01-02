# Ship aligned smooth-run host settings across all five hosts Implementation Plan

## Context

[#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282), feature `1282-smooth-run-settings`. The field tests of 19-20 December 2026 set the winning settings per host and role; this change ships, checks or documents them.

## Narrative

The field tests ran every host and role (plain chat, subagent, manager, managed worker) against the protocol's winner rule: the run finishes unattended, guards and gates still work, nothing is loosened beyond that (the stricter setting wins a tie), and host features come first. They left four gaps between what bkit ships and what each host needs for a smooth `bkit-manage` run:

1. **Codex writes no `.codex/config.toml`** (`.bkit/core/engine/install/modules/codex.ts`; the comment above `CODEX_MANIFEST` in `.bkit/core/engine/install/manifest.ts` says so). Consumers hand-copy `[permissions.bkit]` ([#1257 — Feature: Unblock bkit worktrees in Codex CLI and Desktop](https://github.com/cbartens/bkit/issues/1257)) and `approval_policy = "on-request"`. Two more gaps showed up in the field: Codex's `:workspace` sandbox refuses writes to bkit's own runtime folders, so every build worker stalled on `bkit-machine-lock.sh` (lock files under `${XDG_CACHE_HOME:-$HOME/.cache}/bkit/`) and on `direnv allow` (allow hashes under `~/.local/share/direnv/allow/`); and the Codex Desktop picker item that loads the project profile is **`bkit`**, not **`Custom (config.toml)`**, which fell back to read-only.
2. **`bkit check` advisories disagree with the measured winners.**
   - Codex: the `approval-policy` advisory in `alignmentFindings` (`.bkit/core/engine/checks/after/host-permissions.ts`) recommends `"never"` or `"on-failure"`. `never` stops the manager's worker dispatches, and Codex CLI 0.179.0 rejects `on-failure`.
   - Claude: the `permission-mode` advisory in the same function flags `"default"` and `"plan"` but misses `"manual"`, which Claude Code 2.1.353 accepts and names as its prompting mode.
   - Antigravity: the `permission-preset` advisory in the same function matches `/ask|review|manual|strict|secure/i`, which misses `AGENT_PERMISSION_PRESET_DEFAULT`, the stored value of the **Request Review** preset that blocks `git worktree add`. Its action names Turbo only.
   - Antigravity: nothing reports missing native `Deny` grants. `/swarm` workers do not run the workspace plugin's hooks, so those grants are the only hard stop on a worker's `git push --force`.
3. **Codex tracker writes can stall.** With `approvals_reviewer = "auto_review"` and no project `[mcp_servers.<tracker>]` table with `default_tools_approval_mode = "approve"`, Codex used a host-bundled tracker connector and its automatic reviewer rejected a tracker comment as "publication". The `codex-mcp-approval` tip (`.bkit/core/engine/checks/tips/catalogue.ts`, `codexUnapprovedMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`) only checks servers listed under `mcp-servers` whose table exists, so it misses a missing tracker table.
4. **`.bkit/core/.bkit/providers.md` § Smooth managed runs is wrong on four hosts**: it recommends `Custom (config.toml)` and `approval_policy = "never"` or `"on-failure"` for Codex, says Claude Desktop `Auto` refuses `set_remote_control` (not true on 19.39161.1), says to run OpenCode with `--auto` (which approves every `ask` row without asking; bkit ships none, so this concerns the consumer's own rows), and lacks the Cursor and Antigravity settings that worked.

The winning settings per host and role, which this change ships, checks or documents:

<!-- prettier-ignore -->
| Host | Plain chat and subagent | Manager and managed worker | Where it lives |
| --- | --- | --- | --- |
| Claude (CLI 2.1.353, Desktop 19.39161.1) | `acceptEdits` (shipped `defaultMode`) | **Bypass permissions** (`bypassPermissions`), after enabling **Allow bypass permissions mode** once in Settings > Code; workers inherit it; hooks, `deny` and `ask` stay enforced | App state; bkit ships `acceptEdits` already |
| Codex (CLI 0.179.0, Desktop 26.1215.40051) | `default_permissions = "bkit"`, `approval_policy = "on-request"`, reviewer `user` (strictest) or `auto_review`; Desktop picker item **`bkit`** | Same, plus the four `codex_app` per-tool approvals; picker item **`bkit`**. Reviewer `user` or `auto_review`, in the manager chat and in worker chats: an owner answer needs no prompt | Project `.codex/config.toml` (this change writes it); `approvals_reviewer` stays consumer-owned |
| Antigravity (App 2.41.3, CLI 1.6.1) | App preset **Auto** (`AGENT_PERMISSION_PRESET_AUTO`, strictest unattended) or **Turbo**; CLI `agy --mode auto` | **Turbo** (`AGENT_PERMISSION_PRESET_TURBO`) plus literal-prefix `Deny` grants | `~/.gemini/config/config.json`; bkit only reads it |
| Cursor (IDE 3.35.11, CLI 2026.12.23) | IDE Run Mode **Run Everything (Unsandboxed)** and the `github` MCP enabled in Customize → MCPs; CLI `--force --approve-mcps` | Same | IDE app state and a CLI flag; the CLI reads `.cursor/cli.json`, which carries the tracker pre-approval (this change writes it), and the IDE ignores that file |
| OpenCode (CLI and Desktop 2.6.5) | Shipped `.opencode/opencode.json` without `--auto`; Desktop **Auto-accept permissions** OFF | Same | Shipped project file |

## Success Criteria

- No setting, advisory or doc in this change says what a manager may decide. That lives only in `.bkit/workflows.md` § Managed-run ask-point authority and `Decision order` (`.agents/rules.md`), and it is the same on every host. The manager settles everything those rules allow. Anything else goes to the owner, who answers in the manager chat. No host's automatic reviewer or auto-approve setting answers for the owner: the agent records only what the owner said in a chat (`Owner's answers`, `.agents/rules.md` § Manager Rules).
- `bkit install --codex` and `bkit upgrade` write or non-destructively merge the project `.codex/config.toml`: root keys `default_permissions = "bkit"` and `approval_policy = "on-request"` above the first `[table]` header; `[permissions.bkit]` (`extends = ":workspace"`, `network.enabled = true`); `[permissions.bkit.filesystem.":workspace_roots"]` (`".git" = "write"`, `".git/hooks" = "read"`); `[permissions.bkit.filesystem]` (`"~/.cache/bkit" = "write"`, `"~/.local/share/direnv/allow" = "write"`), merged per key; and the four `codex_app` per-tool approvals. Consumer root keys, `approvals_reviewer`, `[mcp_servers.*]`, other `[plugins.*]` entries, consumer `[permissions.bkit.filesystem]` keys and stricter consumer values survive install, upgrade and `bkit uninstall --codex` verbatim. `bkit check` reports drift on a missing or changed managed entry, `approval_policy = "never"` included.
- `bkit check` advisories match the measured winners, and reads only:
  - Codex: a dangling home `default_permissions` selector is flagged, and no advisory recommends `"never"`, `"on-failure"` or home network and Git exceptions;
  - Claude: `"manual"` is flagged beside `"default"` and `"plan"`;
  - Antigravity: `AGENT_PERMISSION_PRESET_DEFAULT` is flagged with Auto / Turbo named, and missing literal-prefix `Deny` grants are flagged when the project installs Antigravity;
  - the `codex-mcp-approval` tip names the configured tracker when its `[mcp_servers.<tracker>]` table is missing or not approved.
- `bkit install`, `bkit upgrade`, `bkit check` and `bkit uninstall` leave every host's user-level config file byte-identical on all five hosts. A five-host parity test asserts the shipped hard-deny rules match and that no `ask` row ships.
- With Cursor installed and a tracker configured, `bkit install` and `bkit upgrade` write `Mcp(<tracker>:*)` into `permissions.allow` of `.cursor/cli.json`, beside the servers listed under `mcp-servers`, so a Cursor CLI started without `--force` runs tracker tools.
- `.bkit/core/.bkit/providers.md` documents the winners in the table above (Codex picker item `bkit`, `on-request`, the filesystem grants and tracker table guidance; Claude Bypass permissions; Antigravity preset names, grants and the `/swarm` hook limit; Cursor Run Everything (Unsandboxed) and the CLI flags `--force --approve-mcps`; OpenCode without `--auto`), and § Long-running shell commands records that an Antigravity background `run_command` wakes the agent.
- `pnpm build` updates `dist/`, `bkit upgrade` refreshes the mirrors, a fresh scratch consumer passes `install`, `check`, `upgrade` and `uninstall --codex`, and the real Codex binary confirms the shipped file in a Codex-trusted checkout.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Existing `.codex/config.toml` starts with `[mcp_servers.github]` (no root keys yet) | Merger inserts the two root keys above the first `[table]` header so Codex reads them at root scope, and adds the `[permissions.bkit*]` tables without disturbing `[mcp_servers.github]` |
| Consumer root key `model_auto_compact_token_limit = 300000` sits above `[mcp_servers.github]` | Stays above the first `[table]` header, untouched across install, upgrade and uninstall |
| Consumer `[permissions.bkit.filesystem]` already holds package-cache keys (for example `"~/.npm" = "write"`) | Merger adds only the two missing bkit keys and keeps every consumer key and value; uninstall removes the whole `bkit` profile, these keys included, unless a remaining line names the profile (Task 18) |
| Consumer sets one of bkit's filesystem keys to `"read"` | Stricter consumer value wins; no drift is reported for it |
| A root dotted key such as `permissions.bkit.extends` sits beside a `[permissions.bkit.filesystem]` or `[permissions.bkit]` table | The nearest table header wins over the dotted key, so no table is defined twice and the file stays valid TOML |
| `.codex/config.toml` starts with a byte order mark (U+FEFF) | The mark stays at the very start through merge and strip; a merge that changes nothing returns the file byte for byte |
| `default_permissions` or `[permissions.bkit] extends` names a profile the consumer chose (a string that does not start with `:`) | The merge keeps it, because bkit cannot rank it, and `bkit check` reports nothing for it. The strip keeps such a `default_permissions`, and removes `extends` with the rest of the `bkit` profile (Task 18). Built-in names: `":read-only"` stays in both keys, and `":workspace"` stays in `default_permissions`, also when an earlier uninstall left it there; the `bkit` profile is still added, but applies only when the project selects it ([owner, Q98 B](https://github.com/cbartens/bkit/issues/1282#issuecomment-8261696831), Task 20). Any other built-in name is replaced |
| Project writes `permissions` as an inline table (`permissions = { mine = { ... } }`) | The merge adds no `bkit` profile, because the name would be defined twice, and neither adds nor changes `default_permissions` (Task 19) |
| `[permissions.bkit]` extends `":read-only"` or a profile name of the consumer's own | Merger adds no other entry of that profile, and `bkit check` reports nothing for it |
| The nearest consumer filesystem key above a bkit path holds any value but `"write"`, in either TOML form (for example `"~/.cache" = "deny"` or `"~/.cache" = { "." = "deny" }`) | Merger adds no key below it |
| A consumer tightens a setting after bkit's install, or wrote a line that equals bkit's | Uninstall removes every entry that holds bkit's value, the consumer's own identical line included, which only makes the config stricter |
| The `codex_app` server sets `default_tools_approval_mode` to anything but `"approve"` | Merger adds no per-tool approval |
| A remaining line still selects or extends `bkit` after the strip | The `[permissions.bkit]` tables stay whole |
| Bare `bkit uninstall` in a repo without the Codex module | `.codex/config.toml` is `preserve` |
| Project `.codex/config.toml` sets both `sandbox_mode` and `default_permissions` | Codex uses `default_permissions`. One advisory names the project file and says how to keep either; the merge leaves `sandbox_mode` as written |
| Project `.codex/config.toml` uses `sandbox_mode` or `[sandbox_workspace_write]` and sets no `default_permissions` | The merge adds no `bkit` profile, so the project's own setting stays in force; one advisory says so |
| `.codex/config.toml` or the `.codex` folder is a symbolic link | Install, upgrade and uninstall leave `config.toml` unchanged, in the project and at the link's target; bkit's other `.codex` files still go through a linked folder; install and upgrade print one warning, and uninstall lists the file as `preserve` |
| `XDG_CACHE_HOME` is set, so bkit's cache lives outside `~/.cache/bkit` | bkit writes only `~/.cache/bkit`; `providers.md` tells the consumer to add a key for their cache folder, which the merger then keeps |
| `bkit uninstall --codex` on a file holding only bkit entries vs one with consumer entries | Deletes `.codex/config.toml` when nothing else remains; otherwise keeps every consumer entry outside the `bkit` profile intact (Task 18) |
| Project config sets `approval_policy = "never"` | `bkit check` reports drift. Install and upgrade set `"on-request"` and keep the profile, consumer settings and MCP tables. A second run changes nothing |
| Consumer `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]` already holds the four entries, a stricter value such as `"prompt"`, or other tools | Merger adds each missing entry of the four once, keeps stricter values and unrelated tools verbatim, treats the header as a table so no root key lands below it, and adds no `[mcp_servers.codex_app]`; uninstall removes only bkit-owned entries |
| Project `.codex/config.toml` sets `approvals_reviewer` | Merger keeps it through install, upgrade and uninstall |
| Home `~/.codex/config.toml` still sets legacy `sandbox_mode` | The `sandbox-mode` / `sandbox-override` advisory fires with the shorter action; bkit never edits the home file |
| Home `~/.codex/config.toml` writes a value as a single-quoted TOML literal string (`sandbox_mode = 'workspace-write'`, `default_permissions = 'bkit'`) | Read the same as the double-quoted form, so the same advisories fire (deferral `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9`) |
| Home `default_permissions` names a profile the home file never defines, or `"bkit"` with no `[permissions]` table | Selector advisory names the home file and says to set `default_permissions = ":workspace"` there |
| No home selector, or the layered recovery (home `":workspace"` plus a home `[permissions.bkit]` at `extends = ":workspace"`) | No selector advisory |
| Home `approval_policy = "on-request"` | No advisory: the home `approval-policy` advisory is removed |
| Claude `permissions.defaultMode` is `"manual"`, `"default"` or `"plan"` | One `permission-mode` advisory: `acceptEdits` for chats, **Bypass permissions** for a manager chat |
| Claude `defaultMode` is `"acceptEdits"`, `"bypassPermissions"` or `"auto"` | No `permission-mode` advisory |
| Antigravity `userSettings.permissionPreset` is `AGENT_PERMISSION_PRESET_DEFAULT` | One `permission-preset` advisory naming **Request Review** and the fix (**Auto** for chats, **Turbo** for a manager) |
| Antigravity preset is `AGENT_PERMISSION_PRESET_AUTO` or `_TURBO` | No `permission-preset` advisory |
| Project installs Antigravity and `userSettings.globalPermissionGrants` lacks one or more of the listed `Deny` grants | One grants advisory listing only the missing grants |
| Project does not install Antigravity, or every listed grant is present | No grants advisory |
| The grants sit in the per-project file `~/.gemini/config/projects/<uuid>.json` instead of `config.json` | The grants advisory still fires, and its action says per-project grants count; bkit reads only `~/.gemini/config/config.json` |
| Configured tracker is `none` | The `codex-mcp-approval` tip ignores trackers |
| Cursor installed and the configured tracker is `none` | `.cursor/cli.json` gets no tracker entry; servers listed under `mcp-servers` still do |
| The configured tracker is also listed under `mcp-servers` | `.cursor/cli.json` holds its `Mcp(<tracker>:*)` entry once |
| Codex installed, tracker `github`, and `.codex/config.toml` has no `[mcp_servers.github]` table, or one without `default_tools_approval_mode = "approve"` | The `codex-mcp-approval` tip fires and names `github`; bkit writes no `[mcp_servers.*]` table |
| Codex binary absent, or no Codex-trusted checkout on the dogfood machine | The real Codex checks are recorded as not run with the reason (`1143-codex-live-check-untrusted-layer`); the test suite does not depend on the binary |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `mergeCodexConfigToml` and `stripCodexConfigToml` place root keys above the first `[table]`, keep consumer root keys and `[mcp_servers.*]` tables, are idempotent, and strip cleanly on uninstall | unit | `.bkit/core/engine/install/codex-config.test.ts` | 1 |
| The merger keeps `approvals_reviewer` and consumer `codex_app` plugin entries (fresh, existing, stricter) verbatim, adds no `[mcp_servers.codex_app]`, and writes no absolute path or `workspace_roots` grant | unit | `.bkit/core/engine/install/codex-config.test.ts` | 1 |
| The merger writes the four `codex_app` per-tool approvals once, keeps a stricter consumer value, writes no server-wide approval, and strip removes only bkit's entries | unit | `.bkit/core/engine/install/codex-config.test.ts` | 1 |
| The merger writes the `~/.cache/bkit` and `~/.local/share/direnv/allow` filesystem grants, keeps consumer `[permissions.bkit.filesystem]` keys and stricter values per key, and strip removes only bkit's two keys | unit | `.bkit/core/engine/install/codex-config.test.ts` | 1 |
| `install --codex`, `check`, and `uninstall --codex` create, drift-check, and strip `.codex/config.toml` while keeping consumer tables, and `check` reports no stale-marker finding for the file | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| `upgrade` adds `.codex/config.toml` to an existing Codex consumer without dropping `[mcp_servers.*]` | integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 2 |
| `detectUserHostSettings` flags a dangling home `default_permissions` selector, never recommends `"never"`, `"on-failure"` or home network and Git exceptions, and emits no reviewer advisory | unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 2 |
| Claude `"manual"` is flagged beside `"default"` and `"plan"`; Antigravity `AGENT_PERMISSION_PRESET_DEFAULT` is flagged and `_AUTO` / `_TURBO` are not | unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 3 |
| The Antigravity grants advisory lists only missing literal-prefix `Deny` grants, and stays silent when all are present or the project does not install Antigravity | unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 3 |
| `codexUnapprovedMcpServers` names the configured tracker when its table is missing or not approved, and ignores tracker `none` | unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 3 |
| The `codex-mcp-approval` tip fires on a Codex install whose tracker table is missing and stays quiet once it is approved | unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 3 |
| `.cursor/cli.json` pre-approves the configured tracker once, beside listed servers, and nothing for tracker `none` | unit | `.bkit/core/engine/install/cloud-env.test.ts` | 4 |
| A fresh `install --cursor --tracker=github` writes the tracker pre-approval on its first run | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| All five hosts ship matching hard-deny rules, the `.codex/config.toml` profile, and no `ask` row | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| Every host's user-level config fixture (`BKIT_CLAUDE_USER_CONFIG`, `BKIT_CODEX_USER_CONFIG`, `BKIT_OPENCODE_USER_CONFIG`, `BKIT_CURSOR_USER_CONFIG`, `BKIT_ANTIGRAVITY_USER_CONFIG`) stays byte-identical through `install`, `upgrade`, `check` and `uninstall` | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| cursor cli.json pre-approves the configured tracker once and skips tracker none | unit | `.bkit/core/engine/install/cloud-env.test.ts` | 6 |
| merges beside root dotted keys and existing tables without defining a table twice | unit | `.bkit/core/engine/install/codex-config.test.ts` | 7 |
| keeps a leading byte order mark at the start through merge, second merge and strip | unit | `.bkit/core/engine/install/codex-config.test.ts` | 7 |
| keeps a profile name the consumer chose in default_permissions and extends through merge and strip | unit | `.bkit/core/engine/install/codex-config.test.ts` | 7 |
| leaves a linked config file or .codex folder unchanged with one warning | unit | `.bkit/core/engine/install/codex-config.test.ts` | 7 |
| install and uninstall leave a linked project Codex config and its target unchanged | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 7 |
| a bare uninstall preserves a Codex config when the Codex module was never installed | Unit | `.bkit/core/engine/commands/install/uninstall.test.ts` | 8 |
| flags a legacy sandbox_mode in the project Codex config | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 9 |
| adds no codex_app tool approval under a stricter server-wide approval mode | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 10 |
| strips a single-quoted bkit selector together with the profile it names | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 11 |
| keeps the bkit profile while a consumer profile extends it | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 11 |
| adds no network or write grant to a bkit profile that extends read-only | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 12 |
| adds no write grant below a folder the consumer denied or made read-only | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 12 |
| strips every entry that holds bkit's value after the consumer tightened a setting | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 13 |
| adds no write grant below a folder closed in an inline table or by an unknown value | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 13 |
| adds no codex_app tool approval under a stricter server-wide approval mode | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 13 |
| adds no network or write grant to a bkit profile that extends read-only | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 13 |
| adds no write grant below a folder the consumer denied or made read-only | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 13 |
| a bare uninstall preserves a Codex config beside the project's own Codex agents | Unit | `.bkit/core/engine/commands/install/uninstall.test.ts` | 14 |
| upgrade leaves a Codex config alone when .codex/agents holds only the project's own agents | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 14 |
| says that Codex ignores sandbox_mode beside default_permissions and how to keep either | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 15 |
| says that bkit left a project's older Codex sandbox settings alone | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 15 |
| flags a legacy sandbox_mode in the project Codex config | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 15 |
| adds no bkit profile while a project uses Codex's older sandbox settings | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 16 |
| Take over codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved from TASK 3 | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 17 |
| removes the whole bkit profile unless a remaining line names it | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 18 |
| writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 18 |
| keeps a profile name the consumer chose in default_permissions and extends through merge and strip | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 18 |
| adds no network or write grant to a bkit profile that extends read-only | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 18 |
| adds no write grant below a folder the consumer denied or made read-only | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 18 |
| strips every entry that holds bkit's value after the consumer tightened a setting | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 18 |
| adds no write grant below a folder closed in an inline table or by an unknown value | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 18 |
| selects no bkit profile while the project writes permissions as an inline table | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 19 |
| keeps a project's own :workspace selection through merge and strip | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 20 |
| selects :workspace again when the strip leaves a profile that bkit's selector covered | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 20 |
| strips only bkit keys and tables on uninstall and returns null when empty | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 20 |
| keeps the bkit profile while a consumer profile extends it | Unit | `.bkit/core/engine/install/codex-config.test.ts` | 20 |

## Out of Scope

<!-- prettier-ignore -->
| Item | Where it belongs |
| --- | --- |
| Cursor `.cursor/hooks.json` uses the invalid event name `"sessionStop"`, so Cursor IDE 3.35.11 and CLI grok 2.0.25 reject the whole file and run none of its hooks | [#1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop](https://github.com/cbartens/bkit/issues/1289) |
| Three guard-hook bugs from the field tests: `bkit-readguard.cjs` marks `.env` as read after `bkit-guardrails.cjs` refused it once, so the identical retry is blocked (Claude CLI, Antigravity); `bkit-gateguard.cjs` holds a host's own out-of-repo plan file (`~/.claude/plans/*.md`, Antigravity `plan.json`); a Codex `spawn_agent` subagent shares its parent's session ID in the refused-once retry cache | [#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290) |
| OpenCode subagent `tools:` frontmatter and `opencode api` self-approval | [#1287 — OpenCode subagents override rules and opencode api self-approves](https://github.com/cbartens/bkit/issues/1287) |
| OpenCode plugin path, working directory and compaction behaviour | [#1288 — OpenCode v2 plugins miss read path, repo cwd and compaction](https://github.com/cbartens/bkit/issues/1288) |
| Pre-release parity gate and Grok Build compatibility (`cursor_hook_entries`, `Shell` vs `Bash` matcher, `.cursor/agents/` loading), and reading the Cursor CLI's `~/.grok/config.toml` (deferral `1143-cursor-grok-config-permission-mode-check`) | [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283) |
| Showing these checks as tips at manage start | [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279), v7 |
| Manager docs and prompt: tracker-action authorization in the Codex opening block, live thread settings, linked checkouts under `~/.codex/worktrees/` that cannot write `<git-common>/bkit-outbox`, OpenCode native session tools | [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260) |
| Editing any user-level home file or app setting | Never written by bkit; checked by the advisories above |
| Package-cache filesystem grants (`~/.npm`, pnpm store, `~/.cache/uv`) | Consumer-owned, because they depend on the stack; the merger keeps them |
| Moving `.pnpm-store/` (`.bkit/shared/gitignore:3`) inside the managed `bkit:start` / `bkit:end` block | Suggested new issue, if the owner wants it |

## Breaking Changes & Naming Review

Additive for consumers on `bkit install` / `bkit upgrade`: Codex installs now create or merge `.codex/config.toml`, including two home-folder write grants for bkit's own cache and direnv folders. Cursor installs with a tracker gain one pre-approval for that tracker in `.cursor/cli.json`. `bkit check` drops the home `approval-policy` and `approvals-reviewer` advisories and gains the selector advisory, the Claude `"manual"` and Antigravity `_DEFAULT` cases and the Antigravity grants advisory; all are advisories, never blockers. New finding ids follow the existing `host-user-{key}-{file slug}` shape: `host-user-permissions-selector-…` and `host-user-permission-grants-…`. A consumer on Codex with a tracker and no approved tracker table sees the `codex-mcp-approval` tip.

**Sensitive-file changes:**

The owner approved, on 18 December 2026 ([approval comment](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840872782)), exactly these items, which stand as written: the Codex root keys, `[permissions.bkit]` and `[permissions.bkit.filesystem.":workspace_roots"]` in the project `.codex/config.toml`; `codex-config.ts` merging and stripping them; writing the file from `codex.ts` and `upgrade.ts`; registering it in `manifest.ts` and stripping it in `uninstall.ts`; and `bkit check` drift on a managed `approval_policy = "never"`. The owner approved every item below on the date it names.

- **APPROVED by the owner on 2026-12-20 ("ok"):** project `.codex/config.toml` as written by `.bkit/core/engine/install/codex-config.ts`: `[permissions.bkit.filesystem]` with `"~/.cache/bkit" = "write"` and `"~/.local/share/direnv/allow" = "write"`, merged per key so consumer keys and stricter values are kept (Task 1).
- **APPROVED by the owner on 2026-12-20 ("ok"):** project `.codex/config.toml` as written by `.bkit/core/engine/install/codex-config.ts`: the four `codex_app` per-tool approvals (`create_thread`, `send_message_to_thread`, `attach_worktree`, `set_thread_archived`, each `approval_mode = "approve"`) under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`. The owner chose this route on 18 December 2026; the exact change still needs approval (Task 1).
- **APPROVED by the owner on 2026-12-20 ("ok"):** `.bkit/core/engine/install/codex-config.ts`: keeps consumer `approvals_reviewer`, other `[plugins.*]` entries and consumer filesystem keys verbatim, never writes `[mcp_servers.*]`, and writes no absolute path or `workspace_roots` grant (Task 1).
- **APPROVED by the owner on 2026-12-20 ("ok"):** `.bkit/core/engine/checks/after/host-permissions.ts` and its caller `.bkit/core/engine/checks/after/index.ts` (`bkit check` code), Task 2: `cwd` passed to `detectUserHostSettings`; new dangling-selector advisory; shorter `sandbox-mode` / `sandbox-override` actions; removal of the `approval-policy` advisory.
- **APPROVED by the owner on 2026-12-24 ("Approve all three"):** `.bkit/core/engine/checks/after/host-permissions.ts`, Task 2: remove the `approvals-reviewer` advisory; Task 3: the Antigravity `Ask` grants. **Dropped on 2026-12-26:** the advisory lists no `Ask` grant, because #1358 removed the owner-answer prompt.
- **APPROVED by the owner on 2026-12-20 ("ok"):** `.bkit/core/engine/checks/after/host-permissions.ts` (`bkit check` code), Task 3: Claude `"manual"` flagged with the new action; Antigravity `AGENT_PERMISSION_PRESET_DEFAULT` matched with the new action; new read-only Antigravity grants advisory.
- **APPROVED by the owner on 2026-12-20 ("ok"):** `.bkit/core/engine/checks/tips/detect.ts` and `.bkit/core/engine/checks/tips/catalogue.ts` (`bkit check` / `bkit tips` code), Task 3: the `codex-mcp-approval` tip also reports the configured tracker's missing or unapproved table.
- **APPROVED by the owner on 2026-12-20 ("ok"):** `dist/**` (compiled check and install code), Task 5: regenerated by `pnpm build`, with no hand edit.
- **APPROVED by the owner on 2026-12-20 ("ok"):** `.bkit/version` (hashes `bkit check` drift detection compares), Task 5: re-pinned by `pnpm tsx .bkit/core/engine/cli.ts upgrade` for the re-rendered `.bkit/providers.md`, with no hand edit.

Added on 2026-12-21:

- **APPROVED by the owner on 2026-12-24 ("Approve all three"):** `.bkit/core/engine/checks/after/host-permissions.ts` (`bkit check` code), Task 2: `codexValue` also reads single-quoted TOML literal strings (deferral `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9`).

Added on 2026-12-29:

- **APPROVED by the owner on 2026-12-29 ("yes to the 1282 changes"):** `.cursor/cli.json` as written by `writeCursorCliPermissionsArtifact` in `.bkit/core/engine/install/cloud-env.ts`: one `Mcp(<tracker>:*)` entry in `permissions.allow` for the configured tracker (Task 4). The `deny` rows do not change.

Found while planning:

- **Approved by the owner (Q32 A, 2026-12-30):** `.bkit/core/engine/install/modules/index.ts` (`listStampedFiles`, which decides what the `bkit-managed-stale` check of `bkit check` scans), Task 2: leave the co-owned `.codex/config.toml` out of the stamped files. Without it, registering the file in `CODEX_MANIFEST` makes `bkit check` report every `.codex/config.toml` with no bkit marker as stale, a blocker on `main` and `dev`, a consumer's own file included.

- [ ] **Breaking Changes confirmed:** I accept the breaking changes and the sensitive-file changes above.

## Open Questions & Assumptions

- **Q1 — Drop the Cursor and OpenCode tracker pre-approvals? (decided by the owner, 2026-12-20: drop, owner's words: "ok"; for Cursor replaced on 2026-12-29: keep, owner's words: "yes to the 1282 changes"):** the owner approved writing `Mcp(github:*)`, `Mcp(linear:*)`, `Mcp(jira:*)` into `.cursor/cli.json` and `"github_*"`, `"linear_*"`, `"jira_*"` into `.opencode/opencode.json` ([approval comment](https://github.com/cbartens/bkit/issues/1282#issuecomment-7840872782)). The field tests then ran the GitHub MCP with 0 prompts without them on Grok Build, then recorded as the Cursor CLI (`"allow": []`, both modes), Cursor IDE (which ignores `.cursor/cli.json` entirely) and OpenCode CLI and Desktop 2.6.5.
  - Decided for OpenCode: A) drop them, because they change nothing there (`Decision order` step 3).
  - Decided for Cursor: B) write the entry for the configured tracker. The separate Cursor CLI rejected a tool call without it and ran the call with it, when started without `--force` or `--auto-review` ([comment 8179546489](https://github.com/cbartens/bkit/issues/1282#issuecomment-8179546489)). The reason for dropping it was wrong for this program (`Decision order` step 3).
- **Settled defaults:**
  - Codex `approval_policy` is `"on-request"` (owner decision, [comment 7839610694](https://github.com/cbartens/bkit/issues/1282#issuecomment-7839610694)); the field tests confirmed `never` stops worker dispatches.
  - Codex `approvals_reviewer` stays consumer-owned: bkit preserves it and never writes it. The manager chat and worker chats may each use `user` or `auto_review`. An owner answer needs no prompt, so the manager chat does not need `user`.
  - `model_auto_compact_token_limit` stays a consumer tip (`549-compaction-threshold-is-a-tip-not-shipped`) and is preserved.
  - Consumer `[mcp_servers.*]` tables stay consumer-owned; the tracker case is a tip, not a write.
  - bkit writes the four `codex_app` per-tool approvals (owner answer, [comment 7841405793](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841405793)); the exact change is approved above.
  - bkit writes only bkit's own runtime folders into `[permissions.bkit.filesystem]`. Package-cache folders depend on the consumer's stack, so they stay consumer-owned; bkit keeps them per key.
  - `~/.config/bkit` (owner-managed `launchd.env`, `disk-prune.mjs`) stays read-only.
  - bkit never writes a host's user-level file or app state; it checks the readable ones with `bkit check` advisories, which [#1279 — Check ideal host settings at manage start via bkit tips](https://github.com/cbartens/bkit/issues/1279) reuses at manage start.
  - The real Codex checks run by hand at dogfood time, not in the test suite: CI has no Codex binary, and `docs/testing.md` forbids a test that skips when a tool is missing.
- **Assumption [check in Task 5]:** Codex 0.179.0 expands `~/` in `[permissions.bkit.filesystem]` keys and does not fail on a path that does not exist yet. Source: the field report ([comment 7858854360](https://github.com/cbartens/bkit/issues/1282#issuecomment-7858854360)) only. → If wrong, the real Codex check in Task 5 fails, and the grants need another form before release.
- **Q103 and Q134, answered A by the owner on 24 December 2026:** both answers ([Q103](https://github.com/cbartens/bkit/issues/1282#issuecomment-8029741129), [Q134](https://github.com/cbartens/bkit/issues/1282#issuecomment-8048891077)) are written into the docs and ledger steps of Task 5.
- **Existing tests the approved edits break (found while planning):** seven cases in `host-permissions.test.ts` assert the home-file advice that the shorter `sandbox-mode` / `sandbox-override` actions remove, so not every one of their assertions can stay. Task 2 names them; the build reports each one it changes.

## Alternative Approaches & Recommendations

- **Smallest fix (taken):** Add `codex-config.ts` (TOML merge and strip) wired into Codex install, upgrade and uninstall; correct the read-only advisories in `host-permissions.ts` and the `codex-mcp-approval` tip to the measured winners; pre-approve the configured tracker for the Cursor CLI; lock all five hosts with one parity test; and rewrite the `providers.md` rows the field tests proved wrong. It leaves out every home-file write and every host setting that lives in app state, and gives up automatic checks for the ones no file holds (Claude Bypass permissions, Cursor Run Mode, Antigravity per-chat presets).
- **How it was found:** A code audit of all five host install modules on `dev` (18 December 2026), then the field tests run under [the protocol](https://github.com/cbartens/bkit/issues/1282#issuecomment-7841703560) on every host, surface and role (19-20 December 2026).
- **If the `listStampedFiles` edit is refused:** register `.codex/config.toml` in `CODEX_MANIFEST` with `format: "json"`, which the stamp scan already skips. It needs only approved files, but it labels a TOML file as JSON, so `uninstall.ts` must handle the path before its JSON branch. Not recommended.
- **Rejected:** a bkit version marker in `.codex/config.toml`. The file is co-owned, and a consumer's own file without Codex installed would still be reported stale.
- **Rejected:** parsing and reserialising the file with a TOML library. It drops consumer comments and layout and adds a runtime dependency.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` § Package boundaries, § Install Lifecycle (Three Phases) | Install modules merge owned configuration keys and record managed hashes | No gap: the merger follows the described owned-key merge. Read in Task 2; no edit |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` § Build & Output, § Execution Hosts | `dist/` is committed; runtime packages belong in `dependencies` | No TOML package is a dependency, and none is added. Read in Task 5; no edit |
| Security | `docs/security.md` | Yes | `docs/security.md` § Trust boundaries, § Authorization | Local host access comes from filesystem permissions and host tool policy | It does not describe the Codex profile or its two home write grants. The evidence is the owner-approved list above. Read in Task 1; no task asks for an edit |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` § Unit, § Integration, § Test first, § Key test files | Tier rules, red-first proof and the existing coverage rows | No row for `codex-config.test.ts`, and no task asks for one. Read in Tasks 1 and 4; no edit |
| Database, design, observability, deployments | `docs/data-schema.md`, `docs/design.md`, `docs/observability.md`, `docs/deployments.md` | No | n/a | n/a | No database, user interface, live signal or deployment changes |
| Decision and deferral ledgers | `docs/decisions.jsonl`, `docs/deferrals.jsonl` | Yes | Rows `modules-dispatch-render-and-reconcile-mechanics`, `1280-managed-run-host-access-advice-kept`, `1143-claude-default-mode-manual-not-flagged`, `1257-...-d18dfde9` | The rows this change supersedes, updates or closes | Task 5 writes them with `bkit ledgers append` |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Non-destructive merge and strip of the project Codex config | `.bkit/core/engine/install/codex-config.ts` | Text search for TOML handling across `.bkit/core/engine`; `package.json` dependencies; Node built-ins; current practice (parse and reserialise with a TOML library) | `splitTomlStatements`, `parseTomlDottedKey` in `checks/tips/detect.ts` (private, read-only, lose layout); `tomlString` in `render/hosts.ts` (writes single values); the managed-block merge (one marked region) | NEW | (a) no candidate rewrites a TOML file in place: bkit's keys sit at root and in several tables, so no marked block holds them, and a library round trip drops consumer comments and layout |
| Unit coverage for the merger | `.bkit/core/engine/install/codex-config.test.ts` | Text search for `config.toml` in engine tests | Tests that read `.codex/config.toml` for tips and doctor; none merges or strips it | NEW | (a) no test covers a module that does not exist yet |
| Write, check and uninstall the file | `.bkit/core/engine/install/modules/codex.ts` | Text search for `writeCodexRulesArtifact`, `CODEX_MANIFEST` and `.format` readers | `runCodexModule`, the upgrade artifact block, the uninstall decision table | EXTEND | Call the new writer beside the rules writer; also `upgrade.ts`, `manifest.ts`, `uninstall.ts`, `install/modules/index.ts` |
| Codex, Claude and Antigravity advisories, and the Antigravity grants advisory | `.bkit/core/engine/checks/after/host-permissions.ts` | Text search for `alignmentFindings`, `detectUserHostSettings` and `globalPermissionGrants` (no hit for the last) | `alignmentFindings`, `codexValue`, `detectInstalledHostModules` | EXTEND | Same reader of the same home files, same finding shape |
| Missing tracker table tip | `.bkit/core/engine/checks/tips/detect.ts` | Text search for `codexUnapprovedMcpServers` and `codex-mcp-approval` | `codexUnapprovedMcpServers`, the tip in `catalogue.ts` | EXTEND | One more name in the same list, read with `readBkitConfig` |
| Cursor CLI tracker pre-approval | `.bkit/core/engine/install/cloud-env.ts` | Text search for `writeCursorCliPermissionsArtifact` and `extractMcpServers` | `writeCursorCliPermissionsArtifact`, `extractMcpServers` | EXTEND | One more `allow` entry in the same writer |
| Five-host parity and user-level byte-identical tests | `.bkit/core/engine/install/modules/index.integration.test.ts` | Text search for `permissions-parity`, the MCP parity suite and the `ask` row tests | `permissions-parity`, `cross-host gate parity — MCP servers`, `codex rules`, `shell-permissions.test.ts` | EXTEND | The suite already installs hosts and compares their rules |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Ship `.codex/config.toml` and align smooth-run settings and checks across all five hosts

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Build the non-destructive TOML helper for project `.codex/config.toml`
  - **CREATE:** `.bkit/core/engine/install/codex-config.ts`: pure `mergeCodexConfigToml(existing: string | null): string`, `stripCodexConfigToml(existing: string): string | null`, and `writeCodexConfigToml(cwd: string, dryRun: boolean): { path: string; wrote: boolean }`. They manage root keys `default_permissions = "bkit"` and `approval_policy = "on-request"`, always above the first `[table]` header; `[permissions.bkit]` (`extends = ":workspace"`, `network.enabled = true`); `[permissions.bkit.filesystem.":workspace_roots"]` (`".git" = "write"`, `".git/hooks" = "read"`); `[permissions.bkit.filesystem]` (`"~/.cache/bkit" = "write"`, `"~/.local/share/direnv/allow" = "write"`), merged per key so a consumer key or a stricter consumer value wins; the four `codex_app` per-tool approvals under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]` (`create_thread`, `send_message_to_thread`, `attach_worktree`, `set_thread_archived`, each `approval_mode = "approve"`), per tool and never server-wide, a stricter consumer value winning; every consumer root key and `[table]` section kept verbatim
  - **CREATE:** `.bkit/core/engine/install/codex-config.test.ts`: unit tests for fresh create, merge with `[mcp_servers.*]` at line 1, consumer root keys (`model_auto_compact_token_limit`), idempotency, drift correction (`approval_policy = "never"` → `"on-request"`), strip returning `null` vs the consumer remainder, consumer `approvals_reviewer` and plugin tables, the quoted dotted plugin header counted as a table, the four `codex_app` entries, and the per-key filesystem merge
  - **READ:** `.codex/config.toml`: this repo's file writes managed entries as dotted keys and holds a multi-line array
  - **READ:** `splitTomlStatements` in `.bkit/core/engine/checks/tips/detect.ts`: how multi-line values and headers split
  - **READ:** `docs/security.md`: § Trust boundaries and § Authorization
  - **READ:** `docs/testing.md`: § Unit and § Test first
  - **DONE WHEN:** `codex-config.test.ts` passes; every root key stays above the first `[table]` header; and a file that already holds every managed entry comes back byte-identical, including the dotted-key forms (`network.enabled = true`, `create_thread.approval_mode = "approve"`) and a multi-line array, as in this repo's `.codex/config.toml`
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `merges bkit root keys above existing tables and preserves consumer keys and mcp_servers` fails on a merger that puts a root key below a table header or alters a consumer key or mcp_servers table
    - `.bkit/core/engine/install/codex-config.test.ts` `strips only bkit keys and tables on uninstall and returns null when empty` fails on a strip that removes a consumer entry, or returns text for a file holding only bkit entries
    - `.bkit/core/engine/install/codex-config.test.ts` `keeps approvals_reviewer and codex_app plugin tool approvals verbatim and writes no absolute path` fails on a merge that rewrites the reviewer or a consumer plugin entry, or writes an absolute path
    - `.bkit/core/engine/install/codex-config.test.ts` `writes the four codex_app tool approvals once, keeps a stricter consumer value, and strips only bkit entries` fails on an approval missing, written twice or loosened from a stricter consumer value
    - `.bkit/core/engine/install/codex-config.test.ts` `writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key` fails on a grant missing, or a consumer filesystem key or stricter value being replaced

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [x] **TASK 2:** Wire `.codex/config.toml` into install, upgrade, check and uninstall, and align the Codex home advisories with it
  - **READ:** `runCodexModule` in `.bkit/core/engine/install/modules/codex.ts`: calls `writeCodexRulesArtifact`
  - **READ:** `CODEX_MANIFEST` in `.bkit/core/engine/install/manifest.ts`: the entry list and the comment above it
  - **READ:** `.bkit/core/engine/commands/install/upgrade.ts`: the `writeCodexRulesArtifact` call
  - **READ:** `.bkit/core/engine/commands/install/uninstall.ts`: the decision table by `format`
  - **READ:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: called through `detectUserHostSettings` from `.bkit/core/engine/checks/after/index.ts`
  - **READ:** `docs/architecture.md`: § Install Lifecycle (Three Phases)
  - **UPDATE:** `runCodexModule` in `.bkit/core/engine/install/modules/codex.ts`: call `writeCodexConfigToml(process.cwd(), dryRun)`, record `ws.writes`, and correct the comment that says there is no `.codex/config.toml`
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.ts`: call `writeCodexConfigToml(cwd, upgradeFlags.dryRun)` beside `writeCodexRulesArtifact`, so `bkit upgrade` and `bkit check` reconverge the file
  - **UPDATE:** `CODEX_MANIFEST` in `.bkit/core/engine/install/manifest.ts`: register `.codex/config.toml` and correct the comment above it
  - **UPDATE:** `.bkit/core/engine/commands/install/uninstall.ts`: strip only bkit entries through `stripCodexConfigToml` on `bkit uninstall --codex`, deleting the file only when empty
  - **UPDATE:** `listStampedFiles` in `.bkit/core/engine/install/modules/index.ts`: leave the co-owned `.codex/config.toml` out of the stamped files; edit only once the owner has approved the `NOT YET APPROVED` entry under Sensitive-file changes, else record a block
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: the `writtenFiles` helper used by `every written file carries a marker at the installing version, and check derives the same set` leaves out `.codex/config.toml`; every assertion stays
  - **UPDATE:** `detectUserHostSettings` in `.bkit/core/engine/checks/after/host-permissions.ts`: take `cwd`; the module still only reads and never writes a home file
  - **UPDATE:** `.bkit/core/engine/checks/after/index.ts`: pass `cwd` to `detectUserHostSettings`
  - **UPDATE:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: add an advisory when the home `default_permissions` names a profile (not starting with `:`) with no `[permissions.<name>]` table in the same file, where a sub-table such as `[permissions.<name>.network]` counts as defining it; it names the file and says to set `default_permissions = ":workspace"` there
  - **UPDATE:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: shorten the `sandbox-mode` / `sandbox-override` actions to: remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from the home file, let the project `.codex/config.toml` that bkit writes supply the `bkit` profile, and pick the **`bkit`** item in the Codex Desktop picker; drop the advice to put network and Git exceptions in the home file
  - **UPDATE:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: remove the home `approval-policy` advisory, which recommends `"never"` or `"on-failure"`
  - **UPDATE:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: remove the `approvals-reviewer` advisory, because it steers people away from `user` and the reviewer is the consumer's own choice
  - **UPDATE:** `codexValue` in `.bkit/core/engine/checks/after/host-permissions.ts`: accept single-quoted TOML literal strings (`'...'`) as well as double-quoted ones, as `codexPromptCalls` in the same file already does, so the `sandbox-mode` and `sandbox-override` advisories fire whatever the quote style (deferral `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9`)
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.test.ts`: isolated home fixtures through `BKIT_CODEX_USER_CONFIG` for the legacy override, missing home table, undefined profile, project-only setup and layered recovery; replace the `approval_policy = "untrusted"` alignment case (`reports alignment-breaking user settings with the fix`) with one that expects no reviewer advisory
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.test.ts`: rewrite, for the shorter action, the seven cases that assert the removed home-file advice (the two `advises when Codex config sets ...` cases and the five `advisory for Codex ...` cases); name each changed case and dropped assertion in the build's report
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the install, upgrade, check and uninstall integration tests in `index.integration.test.ts` and `upgrade.integration.test.ts` pass, and `host-permissions.test.ts` passes; `bkit check` reports drift for a managed `approval_policy = "never"` without writing, and reports no `bkit-managed-stale` entry for `.codex/config.toml`, with or without Codex installed; no comment in `codex.ts` or `manifest.ts` still says there is no `.codex/config.toml`
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `install --codex writes .codex/config.toml, check detects drift, and uninstall strips only bkit entries` fails on the project Codex config never being written, so there is no drift to report and nothing to strip
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrade merges bkit keys into existing .codex/config.toml without dropping consumer mcp_servers` fails on upgrade leaving the existing file without the bkit root keys and profile
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags a home default_permissions profile the home file never defines and names the file` fails on a selector of an undefined profile yielding no advisory
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `never recommends approval_policy never or on-failure or home network and Git exceptions` fails on the current approval-policy, approvals-reviewer and sandbox-mode advisories still giving that advice

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [x] **TASK 3:** Align the Claude and Antigravity advisories with the measured winners, add the Antigravity grants advisory, and extend the Codex tracker tip
  - **READ:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: the Claude and Antigravity branches
  - **READ:** `detectInstalledHostModules` in `.bkit/core/engine/install/hosts.ts`: whether the project installs Antigravity
  - **READ:** `codexUnapprovedMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: its early returns and table filter
  - **READ:** `codexApprovalTipText` in `.bkit/core/engine/checks/tips/catalogue.ts`: and the `codex-mcp-approval` tip
  - **READ:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: its `issueTracker`
  - **UPDATE:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: Claude branch flags `"manual"` beside `"default"` and `"plan"`; the action says `"acceptEdits"` for chats and **Bypass permissions** (Settings > Code, then the chat's Permission mode) for a manager chat
  - **UPDATE:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: Antigravity preset branch also matches `AGENT_PERMISSION_PRESET_DEFAULT`; the detect text names the **Request Review** preset, and the action names **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) for chats and **Turbo** (`AGENT_PERMISSION_PRESET_TURBO`) for a manager
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.ts`: new read-only Antigravity grants advisory, only when `detectInstalledHostModules(cwd)` has `antigravity`: read `userSettings.globalPermissionGrants.deny` from `~/.gemini/config/config.json` and list each missing grant. List no `Ask` grant. The `Deny` grants are `command(git push --force)`, `command(git push -f)`, `command(git push origin main)`, `command(git stash drop)`, `command(git stash clear)`, `command(sudo)` (owner: "Q109 A", 2027-01-01). The action says to add them in **Tool Permissions → Terminal Commands**, that matching is by literal command prefix (no `*`), that per-project grants in `~/.gemini/config/projects/<uuid>.json` also count, and that bkit does not write the file
  - **UPDATE:** `codexUnapprovedMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: also return the configured tracker (`readBkitConfig(cwd).issueTracker`, unless `none`) when `.codex/config.toml` has no enabled `[mcp_servers.<tracker>]` table with `default_tools_approval_mode = "approve"`, an empty `mcp-servers` list included
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.ts`: the `codex-mcp-approval` tip text names the tracker table and says Codex otherwise falls back to a host-bundled connector whose writes its reviewer can reject; bkit still writes no `[mcp_servers.*]` table
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.test.ts`: the tests below, with home fixtures through `BKIT_CLAUDE_USER_CONFIG` and `BKIT_ANTIGRAVITY_USER_CONFIG`
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.test.ts`: the test below
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: the test below
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the five tests below pass, every existing test in the three files still passes, and no test writes a home file
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags Claude defaultMode manual beside default and plan` fails on the manual mode yielding no advisory
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags the Antigravity Request Review preset AGENT_PERMISSION_PRESET_DEFAULT and not Auto or Turbo` fails on the Request Review preset yielding no advisory
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `lists missing Antigravity Deny grants only when the project installs Antigravity` fails on no grants advisory being raised
    - `.bkit/core/engine/checks/tips/detect.test.ts` `names the configured tracker when its Codex mcp_servers table is missing or not approved` fails on only servers listed under mcp-servers being checked
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved` fails on the tip staying quiet when the tracker has no mcp-servers entry
  - **TEST EXCEPTION:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `lists missing Antigravity Deny grants only when the project installs Antigravity` fails on no grants advisory being raised — because the command does not exist, so the test must not ask for it (owner, 2027-01-01)

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [x] **TASK 4:** Pre-approve the configured tracker for the Cursor CLI, and add the five-host smooth-run parity test and the user-level byte-identical test — gaps carried by TASK 6
  - **READ:** `extractMcpServers` in `.bkit/core/engine/install/cloud-env.ts`: the servers a project lists under `mcp-servers`
  - **READ:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: its `issueTracker` names the configured tracker
  - **READ:** `.bkit/core/engine/commands/install/install.ts`: `--tracker` is written to `package.json` before the modules run
  - **READ:** `.bkit/core/engine/install/shell-permissions.test.ts`: the two tests that already check that the shipped Claude and OpenCode files carry no `ask` row
  - **READ:** `docs/testing.md`: § Integration
  - **UPDATE:** `writeCursorCliPermissionsArtifact` in `.bkit/core/engine/install/cloud-env.ts`: `permissions.allow` also holds `Mcp(<tracker>:*)` for the configured tracker, unless it is `none`, with no duplicate of a listed server. The `deny` rows stay as they are. A fresh install must see the tracker chosen by `--tracker` on its first run
  - **UPDATE:** `.bkit/core/engine/install/cloud-env.test.ts`: the test below, and any existing case that expects an empty `allow` list while a tracker is configured
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: read the MCP parity and Claude tracker pre-approval tests, then add a five-host smooth-run test checking Claude, Codex (`.codex/config.toml` profile and filesystem grants, `bkit.rules`, `hooks.json`), OpenCode, Cursor and Antigravity for hard-deny parity, and for zero `ask` rows on Codex, Cursor and Antigravity
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: in the same suite, seed a user-level config fixture for each host through its `BKIT_*_USER_CONFIG` variable and assert each stays byte-identical through `install`, `upgrade`, `check` and `uninstall`
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `cloud-env.test.ts` passes; `index.integration.test.ts` passes across all five hosts; the `deny` rows written to `.cursor/cli.json` are unchanged; and the byte-identical guard has been seen red once by touching one seeded fixture inside the test, and the touch is removed
  - **TEST FIRST:**
    - `.bkit/core/engine/install/cloud-env.test.ts` `cursor cli.json pre-approves the configured tracker once and skips tracker none` fails on only servers listed under mcp-servers being written
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `fresh install --cursor --tracker=github writes the tracker pre-approval into .cursor/cli.json` fails on the allow list holding no github tracker entry
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `all five hosts ship aligned smooth-run settings with matching hard denies and no stray ask rules` fails on the missing Codex config
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `install, upgrade, check and uninstall leave every host's user-level config byte-identical` fails on the install writing no project Codex config, which the test also asserts so that a run that wrote nothing cannot pass, or on any writer changing a seeded user-level file

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** Update docs and ledgers, build `dist/`, refresh mirrors, and verify by dogfood and real Codex
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs and § Before You Save
  - **READ:** `docs/technology.md`: § Build & Output
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Codex sandbox profile for worktrees says bkit writes the profile into the project `.codex/config.toml`, adds the `[permissions.bkit.filesystem]` grants (`~/.cache/bkit`, `~/.local/share/direnv/allow`, the pnpm store), says a consumer adds package-cache or `XDG_CACHE_HOME` keys there, which bkit keeps, and removes the `codex-cli 0.166.0` note on `default_permissions` loading. The host facts measured in the field tests are already on `dev` since 2026-12-20; this task adds only what becomes true once this issue's code ships
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Permissions / auto-approve, Modes row: the Codex cell names the shipped project file and the **`bkit`** picker item; the OpenCode cell does not advise `opencode --auto` (the row already says it approves every `ask` row)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Permissions / auto-approve MCP line and § MCP servers Codex row: bkit now writes `.codex/config.toml`, while `[mcp_servers.*]` stays consumer-owned; add the tracker table guidance (`default_tools_approval_mode = "approve"` on `[mcp_servers.<tracker>]`); drop the OpenCode `"<server>_*": "allow"` row, and say that the Cursor `Mcp(<server>:*)` row also covers the configured tracker (Q1). Read "drop" as dropping that row from this doc work: add no OpenCode tracker row, and keep the existing § MCP servers row that documents what bkit renders for `mcp-servers` entries [check this first]
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Smooth managed runs: add the per-host, per-role recommendations from the winners table to the rows that already state the host facts. Claude: Bypass permissions for the manager, `acceptEdits` for chats. Codex: picker item **`bkit`**, `approval_policy = "on-request"`, reviewer `user` or `auto_review` for the manager chat and for workers, the four `codex_app` approvals, existing chats keep their old settings; replace the row's advice to keep `approvals_reviewer` off `"user"`, which contradicts this. Antigravity: Auto for chats, Turbo plus `Deny` grants for a manager. OpenCode: keep `--auto` and Desktop **Auto-accept permissions** off, and give the true reason: both silently approve every `ask` row. bkit ships none, so this protects the rows a consumer added (Q103 A). Cursor: **Run Everything (Unsandboxed)**, enable the tracker MCP in Customize → MCPs, CLI `--force --approve-mcps` (the Cursor CLI has no `--always-approve`; that flag belongs to Grok Build)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Smooth managed runs, bullet **Matching manager and worker modes**: limit "must share the same permission class" to Claude Desktop's permission mode, where dropped messages were seen. Say that on Codex the profile and `approval_policy` must match, while `approvals_reviewer` may differ by chat (Q134 A)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails live checks, user-file column: add the project `.codex/config.toml`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Permissions / auto-approve: name the Claude `manual`-mode advisory and the Antigravity `_DEFAULT` and grants advisory that Task 3 adds, with the fix each one states
  - **UPDATE:** `docs/decisions.jsonl`: via `bkit ledgers append`, one row superseding the "Codex writes no `.codex/config.toml`" clause of `modules-dispatch-render-and-reconcile-mechanics`, one row recording the per-host, per-role winners with the field-test comments as sources, and one update of `1280-managed-run-host-access-advice-kept`: the recommended Codex picker item becomes **`bkit`**, and the Full access and Antigravity access advice stays (Q103 A)
  - **UPDATE:** `docs/deferrals.jsonl`: via `bkit ledgers append`, close `1143-claude-default-mode-manual-not-flagged`, which Task 3 fixes, and `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9`, which Task 2 fixes
  - **DEPENDS ON:** 4
  - **DONE WHEN:** (1) `providers.md` states every item of the sixth success criterion, the facts already on `dev` included (Antigravity preset names, grants and the `/swarm` hook limit; in § Long-running shell commands, the background `run_command` wake). (2) `pnpm build` updates `dist/`; `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshes the mirrors and re-pins `.bkit/version`, and the build's report says whether it changed this repo's tracked `.codex/config.toml` (expected: unchanged). (3) `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check` pass (if the word limit refuses, stop and report the old and new counts and the added sentences, and raise nothing), `pnpm bkit:graph:refresh` has run on the staged files, and `bkit check` exits 0. (4) A fresh scratch consumer run (`node dist/cli.js install --claude --codex --antigravity --cursor --opencode=openrouter --tracker=github` → `check` → `upgrade` → `uninstall --codex`) shows every expected file on disk and the tracker tip in `.bkit/advisories.md`. (5) Real Codex, by hand: in a Codex-trusted checkout carrying the new `.codex/config.toml`, `codex app-server --print-startup-config` exits 0 from the checkout and from the home directory; `codex sandbox` with the project default and with `-P bkit` allows a temporary write in `.git`, `~/.cache/bkit` and `~/.local/share/direnv/allow`, and denies writes in `.git/hooks`, `.codex` and `.agents`. Record the Codex version, or "not run" with the reason when the binary or a trusted checkout is missing; the owner runs this and the packed package check of `.agents/rules.md` § Repo Authoring on their computer
  - **TEST FIRST:** n/a — docs, ledgers, build output and dogfood verification

<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Make the Cursor tracker test pass the type check

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Replace `toSorted()` in the Cursor tracker test, so that `pnpm typecheck` passes
  - **UPDATE:** `.bkit/core/engine/install/cloud-env.test.ts`: in the test below, the three `<list>.toSorted()` calls become `[...<list>].sort()`; every assertion and expected value stays
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `pnpm typecheck` exits 0, and `.bkit/core/engine/install/cloud-env.test.ts` passes with the test's assertions unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/install/cloud-env.test.ts` `cursor cli.json pre-approves the configured tracker once and skips tracker none` fails on `pnpm typecheck` (TS2550: `toSorted` needs a newer `lib` than the ES2022 target); it already passes at runtime

<!-- bkit:task 6 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Keep a consumer's Codex config valid, stricter and unlinked

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Close the landing review's findings in the Codex config merge, strip and write
  - **UPDATE:** `.bkit/core/engine/install/codex-config.ts`: in the depth loop of `addEntry`, right after `const table = parent.slice(0, depth);`, add `if (hasHeader(table)) break;`, so that a header on the path beats a dotted key further up
  - **UPDATE:** `.bkit/core/engine/install/codex-config.ts`: take a leading U+FEFF off before the merge and before the strip, and put it back at the very start; a merge that changes nothing still returns the file byte for byte, and a strip that leaves nothing still returns `null`
  - **UPDATE:** `.bkit/core/engine/install/codex-config.ts`: for `default_permissions` and `[permissions.bkit] extends` only, keep every string value that does not start with `:`. Built-in names are handled as today. Add no `bkit check` finding for it
  - **UPDATE:** `.bkit/core/engine/install/codex-config.ts`: `writeCodexConfigToml` leaves a linked `.codex/config.toml` (a link whose target is missing included) or a linked `.codex` folder unchanged and returns `wrote: false`, with one warning in the style of the existing "left unchanged" one
  - **UPDATE:** `.bkit/core/engine/commands/install/uninstall.ts`: a linked `.codex/config.toml`, or one inside a linked `.codex` folder, gets the decision `preserve`, `--nuke` included, through the same link check
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Codex sandbox profile for worktrees: extend the bullet "bkit merges only its own entries": bkit also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it. Change no other line
  - **UPDATE:** `dist/cli.js`: rebuild `dist/` with `pnpm build`, then refresh the mirrors with `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 1, 2, 5
  - **DONE WHEN:** (1) every test below and every earlier test of both files passes, with no assertion of an earlier test changed. (2) With the stricter list of `approval_policy` emptied, and separately with the `if (!taken)` guard in `applyEntry` removed, at least one test of `codex-config.test.ts` fails; both trial edits are undone, and the log records each failing test. (3) `pnpm typecheck`, `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check` exit 0. (4) `dist/` matches a fresh build, the mirrors are refreshed, this repo's tracked `.codex/config.toml` is unchanged, and `bkit check` exits 0
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `merges beside root dotted keys and existing tables without defining a table twice` fails on `permissions.bkit.extends = ":workspace"` at the root with `[permissions.bkit.filesystem]`, and on `permissions.mine.extends = ":workspace"` at the root with `[permissions.bkit]`, each compared with the exact expected text. It also holds one case for the `if (!taken)` guard: a table bkit needs that is already written as a value (`network = { enabled = false }` under `[permissions.bkit]`) gets no second definition
    - `.bkit/core/engine/install/codex-config.test.ts` `keeps a leading byte order mark at the start through merge, second merge and strip` fails on a file that starts with U+FEFF and has a `[table]` on its first line: the root keys land in front of the mark
    - `.bkit/core/engine/install/codex-config.test.ts` `keeps a profile name the consumer chose in default_permissions and extends through merge and strip` fails on `default_permissions = "locked"` and on `[permissions.bkit] extends = "locked"` being replaced. It also holds one case for the stricter list of `approval_policy`: `"untrusted"` stays through merge and strip
    - `.bkit/core/engine/install/codex-config.test.ts` `leaves a linked config file or .codex folder unchanged with one warning` fails on `writeCodexConfigToml` writing through a linked file, a linked folder or a link whose target is missing, with every target inside the test's own temp folder
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `install and uninstall leave a linked project Codex config and its target unchanged` fails on the real CLI's install or uninstall changing the target of a linked file or a linked folder, with every target inside the test's own temp folder

<!-- bkit:task 7 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 8 start -->

- [x] **TASK 8:** A repo that never installed the Codex module runs a bare `bkit uninstall`, and bkit deletes or edits the consumer's own `.codex/config.toml`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/install/uninstall.ts:468` · **Round:** 1
  - **DONE WHEN:** when `detectInstalledHostModules(cwd)` has no `codex`, the decision for `.codex/config.toml` is `preserve` and its bytes stay the same, while an installed Codex module is still stripped as today and `--nuke` still deletes the file as today
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/uninstall.test.ts` `a bare uninstall preserves a Codex config when the Codex module was never installed` fails on `buildDecisionTable` returning `delete` for a file holding only `approval_policy = "on-request"` in a project with no `.codex/agents`

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** A project `.codex/config.toml` that still sets `sandbox_mode` gets the `bkit` profile written beside it, Codex silently ignores the profile, and `bkit check` reports nothing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:301` · **Round:** 1
  - **Approval:** the owner approved this change to `.bkit/core/engine/checks/after/host-permissions.ts` as built in `30b516921`, on 2026-12-30 ("Q65 A", [Q65](https://github.com/cbartens/bkit/issues/1282#issuecomment-8214619905); recorded in `build-decision-1-4.md` Q2)
  - **DONE WHEN:** `bkit check` raises one read-only advisory that names the project `.codex/config.toml` when it sets both `sandbox_mode`, in either quote style, and `default_permissions`, and says to remove `sandbox_mode` with any `[sandbox_workspace_write]` table; the merge still leaves the consumer's key as written
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags a legacy sandbox_mode in the project Codex config` fails on no finding being raised for a project file that holds both `sandbox_mode` and `default_permissions = "bkit"`

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** A consumer makes every `codex_app` tool prompt with a server-wide `default_tools_approval_mode = "prompt"`, and `bkit upgrade` approves four of those tools without a word
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:55` · **Round:** 1
  - **DONE WHEN:** when the consumer's `codex_app` table sets `default_tools_approval_mode` to any value other than `"approve"`, the merge adds no per-tool approval, and `bkit check` reports no drift for it, because it finds drift with the merge itself
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no codex_app tool approval under a stricter server-wide approval mode` fails on the merged text holding `create_thread.approval_mode = "approve"`

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** `bkit uninstall --codex` removes `[permissions.bkit]` but keeps a line that still selects it, so the project config names a profile that no longer exists
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:131` · **Round:** 1
  - **DONE WHEN:** after a strip, no remaining `default_permissions` or `extends` value names `bkit` unless `[permissions.bkit]` is still defined: a single-quoted `'bkit'` selector is removed as bkit's own, because the quote style does not change the value, and the `bkit` profile tables stay while any remaining line names them. Otherwise the strip removes every entry that holds bkit's value (TASK 13)
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `strips a single-quoted bkit selector together with the profile it names` fails on the strip returning `default_permissions = 'bkit'` instead of `null`
    - `.bkit/core/engine/install/codex-config.test.ts` `keeps the bkit profile while a consumer profile extends it` fails on the stripped text holding `extends = "bkit"` and no `[permissions.bkit]` table

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** `bkit upgrade` opens the network and writable `.git` and home folders in a profile the consumer had set to read-only, because the merge compares strictness only on the exact same key — gaps carried by TASK 13
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:209` · **Round:** 1
  - **DONE WHEN:** one rule, skip and never weigh up, decides for every entry: the merge does not add an entry that a stricter consumer setting covers. A `[permissions.bkit]` that extends `":read-only"` or a profile name of the consumer's own covers every other entry of that profile; the nearest consumer filesystem key above a path covers it when that key, in either TOML form, holds any value but `"write"`. TASK 10's server-wide mode uses the same rule. A second merge changes nothing, `bkit check` reports no drift for these files, and `dist/` is rebuilt
  - **Changed by the owner on 2026-12-30 ("Q66 B", [Q66](https://github.com/cbartens/bkit/issues/1282#issuecomment-8214710872)):** uninstall removes every entry that holds bkit's value, with no exception for covered entries, a consumer's own identical line included. `codex-config.ts` ends with fewer than its 366 lines at `574cbeba8`. A further gap found in this file is reported, not fixed
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no network or write grant to a bkit profile that extends read-only` fails on `network.enabled = true` and the three `"write"` entries being added beside `extends = ":read-only"`
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no write grant below a folder the consumer denied or made read-only` fails on `"~/.cache/bkit" = "write"` being added beside `"~/.cache" = "deny"`

<!-- bkit:task 12 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Make the Codex config merge and strip simpler

<!-- bkit:task 13 start -->

- [x] **TASK 13:** Close the last two gaps in the Codex config merge and strip by taking special cases out
  - **Approval:** the owner chose this round on 2026-12-30 ("Q66 B", [Q66](https://github.com/cbartens/bkit/issues/1282#issuecomment-8214710872); recorded in `build-decision-1-4.md` Q1)
  - **UPDATE:** `.bkit/core/engine/install/codex-config.ts`: in `isCovered`, any value but `"write"` on the nearest folder key counts as closed, so an inline table counts too; drop the list of read-only values there when nothing else needs it
  - **UPDATE:** `.bkit/core/engine/install/codex-config.ts`: `stripCodexConfigToml` removes every entry that holds bkit's value, with no exception for covered entries; the `bkit` profile still stays while a remaining line names it
  - **DONE WHEN:** the merge adds no key below a folder whose nearest key holds anything but `"write"`, in either TOML form; the strip leaves no entry that holds bkit's value, unless a remaining line names the `bkit` profile; comments match the code; `codex-config.ts` has fewer than 366 lines; and `dist/` is rebuilt. A further gap in the merge or the strip is reported with a reproduction, not fixed
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `strips every entry that holds bkit's value after the consumer tightened a setting` fails on the four tool approvals, the write grants and the network entry staying after a server-wide `"prompt"`, `"~/.cache" = "deny"` or `extends = ":read-only"` is added to a merged file
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no write grant below a folder closed in an inline table or by an unknown value` fails on `"~/.cache/bkit" = "write"` being added beside `"~/.cache" = { "." = "deny" }`
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no codex_app tool approval under a stricter server-wide approval mode` fails on the strip keeping the consumer's own `create_thread.approval_mode = "approve"`, which equals bkit's entry; every merge assertion stays
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no network or write grant to a bkit profile that extends read-only` fails on the strip keeping the consumer's own `network.enabled = true` and `"~/.cache/bkit" = "write"`, which equal bkit's entries; every merge assertion stays
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no write grant below a folder the consumer denied or made read-only` fails on the strip keeping the consumer's own `"~/.cache/bkit" = "write"` below `"~/.cache" = "deny"`; every merge assertion stays

<!-- bkit:task 13 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 2 findings

<!-- bkit:task 14 start -->

- [x] **TASK 14:** A project that has its own Codex agents in `.codex/agents/` but no bkit Codex module gets its `.codex/config.toml` loosened by `bkit upgrade`, and a bare `bkit uninstall` still deletes or edits that file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/hosts.ts:27` · **Round:** 2
  - **DONE WHEN:** a `.codex/agents` folder that holds files, none of them named `bkit-*.toml`, does not count as an installed Codex module: `bkit upgrade` and `bkit check` leave `.codex/config.toml` byte-identical, and a bare uninstall decides `preserve`. A folder with a `bkit-*.toml` file still counts, and so does an empty one, as the TASK 8 test of the plan expects. Test fixtures that use `.codex/agents/x.toml` for an installed Codex use a `bkit-` name
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/uninstall.test.ts` `a bare uninstall preserves a Codex config beside the project's own Codex agents` fails on `buildDecisionTable` returning `delete` for a file holding only `approval_policy = "on-request"` beside `.codex/agents/reviewer.toml`
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrade leaves a Codex config alone when .codex/agents holds only the project's own agents` fails on the config holding `default_permissions = "bkit"` after `install --claude` and `upgrade`

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** `bkit check` and `providers.md` say that `sandbox_mode` overrides `default_permissions`, but Codex 0.179.0 does the opposite inside one file, so the advice can cost a consumer a stricter setting
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:259` · **Round:** 2
  - **APPROVED by the owner on 2026-12-30 ("Q69 A", https://github.com/cbartens/bkit/issues/1282#issuecomment-8216617295):** the change of `.bkit/core/engine/checks/after/host-permissions.ts` in the first two points of DONE WHEN, and no more.
  - **DONE WHEN:** (1) A project or home Codex file that holds both `sandbox_mode` and `default_permissions` gets one advisory. It says that Codex uses `default_permissions` and ignores `sandbox_mode`, how to keep either one, and that the `bkit` profile lets commands use the network and write to `.git`, `~/.cache/bkit` and `~/.local/share/direnv/allow`. (2) A project file that holds `sandbox_mode` or `[sandbox_workspace_write]` and no `default_permissions` gets one new advisory: bkit left these settings alone and added no profile, feature worktrees need write access to `.git`, and removing them and running `bkit upgrade` adds the `bkit` profile, with the same list of what it allows. (3) `.bkit/core/.bkit/providers.md` says the same: no sentence there claims that `sandbox_mode` overrides `default_permissions`. `dist/` and the mirrors are rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `says that Codex ignores sandbox_mode beside default_permissions and how to keep either` fails on the text "silently overrides default_permissions" for a project file and for a home file
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `says that bkit left a project's older Codex sandbox settings alone` fails on no finding for a project file with only `sandbox_mode = "read-only"`, and for one with only `[sandbox_workspace_write]`
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags a legacy sandbox_mode in the project Codex config` fails on no finding for a project file with only `sandbox_mode = "workspace-write"`, which Task 9 expected to stay quiet; every other assertion stays

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** A project keeps Codex read-only or offline with its older settings, and `bkit upgrade` switches them off by selecting the `bkit` profile, with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:48` · **Round:** 2
  - **Decided by the owner on 2026-12-30 ("Q69 A", https://github.com/cbartens/bkit/issues/1282#issuecomment-8216617295):** one more round on `codex-config.ts`, for this rule only. It replaces the limit of "Q66 B" for this task.
  - **DONE WHEN:** when the file uses `sandbox_mode` or `sandbox_workspace_write` at its root, in any TOML form, and sets no `default_permissions`, the merge adds neither `default_permissions` nor any entry under `[permissions.bkit]`. It still adds `approval_policy` and the four `codex_app` approvals. A file that sets `default_permissions`, or uses none of the older settings, merges as before. `sandbox_mode` inside another table, a comment or a string does not count
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no bkit profile while a project uses Codex's older sandbox settings` fails on `default_permissions = "bkit"` in the merged text of a file with `sandbox_mode = "read-only"`, of one with `sandbox_mode = "danger-full-access"` and of one with only `[sandbox_workspace_write]` and `network_access = false`

<!-- bkit:task 16 end -->
<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Planned tests the build took over

<!-- bkit:task 17 start -->

- [x] **TASK 17:** Take over `codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved` from TASK 3
  - **DEPENDS ON:** 16
  - **DONE WHEN:** `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved` fails until TASK 16's code exists: build-plan-tasks in group 6 changed the recorded planned test from TASK 3 at blob 76233725442a9f8a4cbfe2935ac00500c81fbc4a

<!-- bkit:task 17 end -->

<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Uninstall leaves a file that Codex loads

<!-- bkit:task 18 start -->

- [x] **TASK 18:** After `bkit uninstall --codex`, a project's own line can stay below `[permissions.bkit]` with nothing selecting a profile, and Codex 0.179.0 refuses to start in that project
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:291` · **Round:** 3
  - **Decided by the owner on 2026-12-30 ("Q71 B", https://github.com/cbartens/bkit/issues/1282#issuecomment-8219897365):** uninstall removes the whole `bkit` profile, the project's own lines in it included, unless something in the file still selects or extends that profile. One more round on `codex-config.ts`, for this rule only. It replaces the limit of "Q66 B" for this task.
  - **UPDATE:** `.bkit/core/engine/install/codex-config.ts`: `stripCodexConfigToml` counts every assignment and header of the `bkit` profile as bkit's when no remaining line names the profile
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: one sentence in § Codex says that uninstall removes the whole `bkit` profile, own lines included, unless the file still selects or extends it
  - **DEPENDS ON:** 17
  - **DONE WHEN:** after the strip, no line under `[permissions.bkit]` or its sub-tables is left, an empty header included, when no remaining line selects or extends `bkit`. When one does, the profile stays whole. Every line of the project outside the profile stays. A file with neither a `bkit` profile nor an entry that holds bkit's value stays byte-identical. The failure row `codex-config-uninstall-leaves-permissions-without-selector` is closed, `dist/` and the mirrors are rebuilt. In the six existing tests below, only the expectation of what the strip leaves inside the `bkit` profile changes, and every merge assertion stays
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `removes the whole bkit profile unless a remaining line names it` fails on `[permissions.bkit.filesystem]` left in the stripped text after the project added `"~/.npm" = "write"`, set `.git` to `"read"`, or set `network.enabled = false`. Control: with `default_permissions = "mine"` and a `[permissions.mine]` that extends `bkit`, the profile stays whole
    - `.bkit/core/engine/install/codex-config.test.ts` `writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key` fails on the project's keys left in the profile after the strip
    - `.bkit/core/engine/install/codex-config.test.ts` `keeps a profile name the consumer chose in default_permissions and extends through merge and strip` fails on the project's `extends` left in the `bkit` profile after the strip
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no network or write grant to a bkit profile that extends read-only` fails on `extends` left in the `bkit` profile after the strip
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no write grant below a folder the consumer denied or made read-only` fails on the project's folder key left in the profile after the strip
    - `.bkit/core/engine/install/codex-config.test.ts` `strips every entry that holds bkit's value after the consumer tightened a setting` fails on the tightened key left in the profile after the strip
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no write grant below a folder closed in an inline table or by an unknown value` fails on the project's folder key left in the profile after the strip

<!-- bkit:task 18 end -->

<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Challenge round 3 findings

<!-- bkit:task 19 start -->

- [x] **TASK 19:** A project writes its Codex profiles as one inline table (`permissions = { mine = { ... } }`) and selects `":workspace"`; `bkit upgrade` changes the selection to `"bkit"` without being able to add that profile, and Codex then refuses to start in the project
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:254` · **Round:** 3
  - **DONE WHEN:** while `permissions` is an inline table at the root of the file, the merge neither adds nor changes `default_permissions`, so it never selects a profile that the file does not define. It still adds `approval_policy` and the four `codex_app` approvals, a second merge changes nothing, and `dist/` is rebuilt. `providers.md` says so. The fix changes `codex-config.ts` for this rule only
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `selects no bkit profile while the project writes permissions as an inline table` fails on `default_permissions = "bkit"` in the merged text of `default_permissions = ":workspace"` plus `permissions = { mine = { extends = ":workspace" } }`, which holds no `bkit` profile

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** A project keeps Codex offline with its own `default_permissions = ":workspace"`, and `bkit upgrade` replaces that line with the `bkit` profile, which opens the network and `.git` writes, without a word
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/codex-config.ts:47` · **Round:** 3
  - **DONE WHEN:** a project's own `default_permissions = ":workspace"` stays through install, upgrade and uninstall, as `":read-only"` does today, also when an earlier `bkit uninstall --codex` left it there. The merge still adds the `bkit` profile, which applies only when the project selects it, a second merge changes nothing, and `bkit check` reports no drift. A project without `default_permissions` still gets `"bkit"`, and every other built-in name is handled as before. `providers.md` says so, `dist/` is rebuilt, and `codex-config.ts` changes for this rule only ([owner, Q98 B](https://github.com/cbartens/bkit/issues/1282#issuecomment-8261696831))
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `keeps a project's own :workspace selection through merge and strip` fails on `default_permissions = "bkit"` in the merged text of a file that holds `default_permissions = ":workspace"`, and on the strip dropping that line
    - `.bkit/core/engine/install/codex-config.test.ts` `selects :workspace again when the strip leaves a profile that bkit's selector covered` fails on the merge after an uninstall changing the `":workspace"` that the strip wrote back to `"bkit"`; the assertions that expected the replacement now expect the line to stay
    - `.bkit/core/engine/install/codex-config.test.ts` `strips only bkit keys and tables on uninstall and returns null when empty` fails on the strip leaving `[permissions.mine]` without a selector, which commit f4379cfaf (the fix the manager directed after TASK 18) already repaired: this task only takes over the changed expectation
    - `.bkit/core/engine/install/codex-config.test.ts` `keeps the bkit profile while a consumer profile extends it` fails on the strip leaving the `bkit` profile without a selector, repaired by the same commit: this task only takes over the changed expectation

<!-- bkit:task 20 end -->
<!-- bkit:group 9 end -->
