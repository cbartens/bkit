# Brief: group 6 — Challenge round 2 findings (tests)

Plan: Ship aligned smooth-run host settings across all five hosts Implementation Plan

## Why and what

### Context

[#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282), feature `1282-smooth-run-settings`. The field tests of 19-20 December 2026 set the winning settings per host and role; this change ships, checks or documents them.

### Narrative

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

### Success Criteria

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
| Consumer `[permissions.bkit.filesystem]` already holds package-cache keys (for example `"~/.npm" = "write"`) | Merger adds only the two missing bkit keys and keeps every consumer key and value; uninstall removes only bkit's two keys, and the table only when it is then empty |
| Consumer sets one of bkit's filesystem keys to `"read"` | Stricter consumer value wins; no drift is reported for it |
| A root dotted key such as `permissions.bkit.extends` sits beside a `[permissions.bkit.filesystem]` or `[permissions.bkit]` table | The nearest table header wins over the dotted key, so no table is defined twice and the file stays valid TOML |
| `.codex/config.toml` starts with a byte order mark (U+FEFF) | The mark stays at the very start through merge and strip; a merge that changes nothing returns the file byte for byte |
| `default_permissions` or `[permissions.bkit] extends` names a profile the consumer chose (a string that does not start with `:`) | Merge and strip keep it, because bkit cannot rank it, and `bkit check` reports nothing for it. Built-in names are handled as before: `":read-only"` stays, any other is replaced |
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
| `bkit uninstall --codex` on a file holding only bkit entries vs one with consumer entries | Deletes `.codex/config.toml` when nothing else remains; otherwise keeps the consumer entries intact |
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

### Out of Scope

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

## Where it fits

- Group 1: Ship `.codex/config.toml` and align smooth-run settings and checks across all five hosts — done
  - TASK 1: Build the non-destructive TOML helper for project `.codex/config.toml` — done
  - TASK 2: Wire `.codex/config.toml` into install, upgrade, check and uninstall, and align the Codex home advisories with it — done
  - TASK 3: Align the Claude and Antigravity advisories with the measured winners, add the Antigravity grants advisory, and extend the Codex tracker tip — done
  - TASK 4: Pre-approve the configured tracker for the Cursor CLI, and add the five-host smooth-run parity test and the user-level byte-identical test — gaps carried by TASK 6 — done
  - TASK 5: Update docs and ledgers, build `dist/`, refresh mirrors, and verify by dogfood and real Codex — done
- Group 2: Make the Cursor tracker test pass the type check — done
  - TASK 6: Replace `toSorted()` in the Cursor tracker test, so that `pnpm typecheck` passes — done
- Group 3: Keep a consumer's Codex config valid, stricter and unlinked — done
  - TASK 7: Close the landing review's findings in the Codex config merge, strip and write — done
- Group 4: Challenge round 1 findings — done
  - TASK 8: A repo that never installed the Codex module runs a bare `bkit uninstall`, and bkit deletes or edits the consumer's own `.codex/config.toml` — done
  - TASK 9: A project `.codex/config.toml` that still sets `sandbox_mode` gets the `bkit` profile written beside it, Codex silently ignores the profile, and `bkit check` reports nothing — done
  - TASK 10: A consumer makes every `codex_app` tool prompt with a server-wide `default_tools_approval_mode = "prompt"`, and `bkit upgrade` approves four of those tools without a word — done
  - TASK 11: `bkit uninstall --codex` removes `[permissions.bkit]` but keeps a line that still selects it, so the project config names a profile that no longer exists — done
  - TASK 12: `bkit upgrade` opens the network and writable `.git` and home folders in a profile the consumer had set to read-only, because the merge compares strictness only on the exact same key — gaps carried by TASK 13 — done
- Group 5: Make the Codex config merge and strip simpler — done
  - TASK 13: Close the last two gaps in the Codex config merge and strip by taking special cases out — done
- Group 6: Challenge round 2 findings — this group
  - TASK 14: A project that has its own Codex agents in `.codex/agents/` but no bkit Codex module gets its `.codex/config.toml` loosened by `bkit upgrade`, and a bare `bkit uninstall` still deletes or edits that file — open
  - TASK 15: `bkit check` and `providers.md` say that `sandbox_mode` overrides `default_permissions`, but Codex 0.179.0 does the opposite inside one file, so the advice can cost a consumer a stricter setting — open
  - TASK 16: A project keeps Codex read-only or offline with its older settings, and `bkit upgrade` switches them off by selecting the `bkit` profile, with no warning — open

### Skills to read

None.

## The work

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** A project that has its own Codex agents in `.codex/agents/` but no bkit Codex module gets its `.codex/config.toml` loosened by `bkit upgrade`, and a bare `bkit uninstall` still deletes or edits that file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/hosts.ts:27` · **Round:** 2
  - **DONE WHEN:** a `.codex/agents` folder that holds files, none of them named `bkit-*.toml`, does not count as an installed Codex module: `bkit upgrade` and `bkit check` leave `.codex/config.toml` byte-identical, and a bare uninstall decides `preserve`. A folder with a `bkit-*.toml` file still counts, and so does an empty one, as the TASK 8 test of the plan expects. Test fixtures that use `.codex/agents/x.toml` for an installed Codex use a `bkit-` name
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/uninstall.test.ts` `a bare uninstall preserves a Codex config beside the project's own Codex agents` fails on `buildDecisionTable` returning `delete` for a file holding only `approval_policy = "on-request"` beside `.codex/agents/reviewer.toml`
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrade leaves a Codex config alone when .codex/agents holds only the project's own agents` fails on the config holding `default_permissions = "bkit"` after `install --claude` and `upgrade`

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** `bkit check` and `providers.md` say that `sandbox_mode` overrides `default_permissions`, but Codex 0.179.0 does the opposite inside one file, so the advice can cost a consumer a stricter setting
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:259` · **Round:** 2
  - **APPROVED by the owner on 2026-12-30 ("Q69 A", https://github.com/cbartens/bkit/issues/1282#issuecomment-8216617295):** the change of `.bkit/core/engine/checks/after/host-permissions.ts` in the first two points of DONE WHEN, and no more.
  - **DONE WHEN:** (1) A project or home Codex file that holds both `sandbox_mode` and `default_permissions` gets one advisory. It says that Codex uses `default_permissions` and ignores `sandbox_mode`, how to keep either one, and that the `bkit` profile lets commands use the network and write to `.git`, `~/.cache/bkit` and `~/.local/share/direnv/allow`. (2) A project file that holds `sandbox_mode` or `[sandbox_workspace_write]` and no `default_permissions` gets one new advisory: bkit left these settings alone and added no profile, feature worktrees need write access to `.git`, and removing them and running `bkit upgrade` adds the `bkit` profile, with the same list of what it allows. (3) `.bkit/core/.bkit/providers.md` says the same: no sentence there claims that `sandbox_mode` overrides `default_permissions`. `dist/` and the mirrors are rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `says that Codex ignores sandbox_mode beside default_permissions and how to keep either` fails on the text "silently overrides default_permissions" for a project file and for a home file
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `says that bkit left a project's older Codex sandbox settings alone` fails on no finding for a project file with only `sandbox_mode = "read-only"`, and for one with only `[sandbox_workspace_write]`
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags a legacy sandbox_mode in the project Codex config` fails on no finding for a project file with only `sandbox_mode = "workspace-write"`, which Task 9 expected to stay quiet; every other assertion stays

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** A project keeps Codex read-only or offline with its older settings, and `bkit upgrade` switches them off by selecting the `bkit` profile, with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:48` · **Round:** 2
  - **Decided by the owner on 2026-12-30 ("Q69 A", https://github.com/cbartens/bkit/issues/1282#issuecomment-8216617295):** one more round on `codex-config.ts`, for this rule only. It replaces the limit of "Q66 B" for this task.
  - **DONE WHEN:** when the file uses `sandbox_mode` or `sandbox_workspace_write` at its root, in any TOML form, and sets no `default_permissions`, the merge adds neither `default_permissions` nor any entry under `[permissions.bkit]`. It still adds `approval_policy` and the four `codex_app` approvals. A file that sets `default_permissions`, or uses none of the older settings, merges as before. `sandbox_mode` inside another table, a comment or a string does not count
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no bkit profile while a project uses Codex's older sandbox settings` fails on `default_permissions = "bkit"` in the merged text of a file with `sandbox_mode = "read-only"`, of one with `sandbox_mode = "danger-full-access"` and of one with only `[sandbox_workspace_write]` and `network_access = false`

<!-- bkit:task 16 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `mergeCodexConfigToml` and `stripCodexConfigToml` place root keys above the first `[table]`, keep consumer root keys and `[mcp_servers.*]` tables, are idempotent, and strip cleanly on uninstall | unit | `.bkit/core/engine/install/codex-config.test.ts` | 1 |
| The merger keeps `approvals_reviewer` and consumer `codex_app` plugin entries (fresh, existing, stricter) verbatim, adds no `[mcp_servers.codex_app]`, and writes no absolute path or `workspace_roots` grant | unit | `.bkit/core/engine/install/codex-config.test.ts` | 1 |
| The merger writes the four `codex_app` per-tool approvals once, keeps a stricter consumer value, writes no server-wide approval, and strip removes only bkit's entries | unit | `.bkit/core/engine/install/codex-config.test.ts` | 1 |
| The merger writes the `~/.cache/bkit` and `~/.local/share/direnv/allow` filesystem grants, keeps consumer `[permissions.bkit.filesystem]` keys and stricter values per key, and strip removes only bkit's two keys | unit | `.bkit/core/engine/install/codex-config.test.ts` | 1 |
| `upgrade` adds `.codex/config.toml` to an existing Codex consumer without dropping `[mcp_servers.*]` | integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 2 |
| `detectUserHostSettings` flags a dangling home `default_permissions` selector, never recommends `"never"`, `"on-failure"` or home network and Git exceptions, and emits no reviewer advisory | unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 2 |
| Claude `"manual"` is flagged beside `"default"` and `"plan"`; Antigravity `AGENT_PERMISSION_PRESET_DEFAULT` is flagged and `_AUTO` / `_TURBO` are not | unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 3 |
| The Antigravity grants advisory lists only missing literal-prefix `Deny` grants, and stays silent when all are present or the project does not install Antigravity | unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 3 |
| merges beside root dotted keys and existing tables without defining a table twice | unit | `.bkit/core/engine/install/codex-config.test.ts` | 7 |
| keeps a leading byte order mark at the start through merge, second merge and strip | unit | `.bkit/core/engine/install/codex-config.test.ts` | 7 |
| keeps a profile name the consumer chose in default_permissions and extends through merge and strip | unit | `.bkit/core/engine/install/codex-config.test.ts` | 7 |
| leaves a linked config file or .codex folder unchanged with one warning | unit | `.bkit/core/engine/install/codex-config.test.ts` | 7 |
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

### Planned tests taken over from earlier tasks

- TASK 15 `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags a legacy sandbox_mode in the project Codex config` — taken over from TASK 9; rewrite that test case so it fails until this task's code exists

## Deviations

Run instructions from the manager of managed run #1147, for issue #1282. The owner accepted the plan and every protected edit it lists on 30 December 2026 ("Q32 A"), `listStampedFiles` in `.bkit/core/engine/install/modules/index.ts` included, and nothing beyond them.

Decided by the manager:

- **The OpenCode row:** you read it right. Add no tracker row for OpenCode, and keep the existing row in `.bkit/core/.bkit/providers.md`.
- **The seven rewritten tests in `host-permissions.test.ts`:** list each one in the build's report with every assertion that goes and the reason. No other assertion goes.
- **The first comment line of `.codex/config.toml`:** correct it if it no longer says what the file is after your change. "Q32 A" covers it.
- **Real Codex check of Task 5 and the check from the packed package:** they run on the owner's computer before the landing. Say in the report what I have to run there.
- **`docs/capabilities.md`:** it cannot be refreshed here, because `graphify` is missing. A gate that is red only at the stage `graph` is not your fault: report it.
- **Never take Claude Code's `rm` stand-in off `PATH`,** for no test and in no helper agent.

Limits:

- bkit never writes a host's user-level file: no test and no command of yours writes a file under the real home folder of a host (`~/.codex`, `~/.claude`, `~/.gemini`, `~/.cursor`, `~/.config/opencode`). Use the `BKIT_*_USER_CONFIG` variables, as the tasks say.
- bkit writes no `[mcp_servers.*]` table, no `approvals_reviewer` and no absolute path into `.codex/config.toml`. The `deny` rows of `.cursor/cli.json` stay as they are.
- No setting, advisory or doc says what a manager may decide (first success criterion).
- New wording in `.bkit/core/.bkit/providers.md` follows `.bkit/authoring.md`. If the word limit (`pnpm bkit:text:ceiling check`) refuses it, stop and report the exact old and new counts and the added sentences. Raise nothing yourself.
- Real Codex by hand (TASK 5): there is no trusted Codex checkout on this machine. Record "not run" with that reason. The scratch consumer run in TASK 5 is yours.
- `pnpm tsx .bkit/core/engine/cli.ts upgrade` may touch this repo's own tracked `.codex/config.toml`: say in your report whether it did.
- Overlap: #1395 changes one line of `.bkit/core/.bkit/providers.md` § Guardrails and lines in `docs/testing.md`. Change only the lines your tasks need.
- Do not change `.husky/pre-push`.

Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your report. Anything else: stop and report the file, the exact change and the reason.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`.

Never run: `git stash`, `git reset --hard`, `git clean`, `git rebase`, `git push`, `--no-verify`.

A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn. Start each test run once. If a check is red only from timeouts, rerun it once.

Report any refusal word for word, and never try the refused thing another way.

Manager's answer of 30 December 2026 to the Decision Pause on TASK 4 (`Q1 = B, Fix now`), for TASK 6:

- The tests step rewrites only the three lines in `.bkit/core/engine/install/cloud-env.test.ts` from `x.toSorted()` to `[...x].sort()`. Every test name and assertion stays. Run the type check and the lint on that file before you record it.
- Do not change `lib` or `target` in any `tsconfig` file for this.

Manager's answer of 30 December 2026 to the landing review of `b5d60c59e..959e43661`, for TASK 7 (a manager answer, never `by: owner`):

- Points 1 to 5 of the review are one task, tests first. All its files are on the owner's approved list, and nothing beyond that list may change.
- Tests for links use targets inside the test's own temp folder. Never touch the real home folder.
- Do not add a new `bkit check` finding for a consumer's own profile name.
- Inspect processes by name only (`ps -o pid,comm`), never `pgrep -fl`, `pgrep -lf`, `ps aux`, `ps -ef` or `ps` with `args` or `command`, because the full listing can print keys.

Manager's answers of 30 December 2026 to the Build Challenge round 1 questions, for TASKS 8 to 12 (manager answers, never `by: owner`):

- Fix TASKS 8, 9, 10, 11 and 12 now. TASK 13 is removed: only the owner can make the Antigravity `Deny` list longer.
- Keep TASKS 10 to 12 small. This is the second fix round on `codex-config.ts`, so look for few plain rules instead of one special case per setting:
  1. Skip, never weigh up: when a stricter consumer setting covers an entry (a profile that extends `":read-only"` or a profile name of the consumer's own, a closed parent folder, a server-wide approval mode other than `"approve"`), bkit does not add that entry. Any other value of `default_tools_approval_mode` than `"approve"` counts as stricter, so no list of values is needed.
  2. Strip only what the merge can add, and leave the profile in place while any remaining line names it.
  3. `bkit check` uses the merge itself to find drift, so it needs no second rule.
- If one of these rules does not fit a planned test, report it instead of adding a case.
- TASK 9: one read-only advisory. The merge leaves the consumer's key as written.
- `.bkit/core/engine/commands/install/uninstall.test.ts` is allowed for TASK 8.
- Install and uninstall keep changing bkit's other files through a linked `.codex` folder: leave that alone.
- Put the flaky `cloud-env.test.ts` case into no fix: its failure row stands.
- This is the last round on `codex-config.ts`. Report any further gap in the merge or the strip with a reproduction, and do not fix it.

Manager's answer of 30 December 2026 to decision 4, Q1 (TASK 12 = B, Fix now; a manager answer, never `by: owner`). Q2 (TASK 9) is with the owner as Q65: leave the code of `host-permissions.ts` as it is until that answer is there.

- Merge: on the nearest folder key, any value but `"write"` counts as closed. Drop the list of read-only values there if nothing else needs it.
- Strip: remove every entry that holds bkit's value. The exception for covered entries goes away completely.
- The three planned tests whose expectation changes go through the takeover route, each with its reason in the plan report. The plan's edge cases say that uninstall also removes a consumer's own line that equals bkit's, and that this only makes the config stricter.
- `codex-config.ts` must have fewer lines afterwards than at `574cbeba8`. If it does not, stop and report it.
- An absolute path, `"~/.cache/**"` and a string that contains the selector text are LOW: one deferral row together, no fix.
- If a check or review finds another gap in the merge or the strip, do not fix it: report it with a reproduction, and say whether it loosens something the consumer wrote or only leaves bkit's own entry out.

Owner's answers of 30 December 2026, recorded in `build-decision-1-4.md`: TASK 9 = Accept ("Q65 A"): the warning stays exactly as built in `30b516921`, so do not touch `host-permissions.ts`. TASK 12 = Fix now ("Q66 B"), built as TASK 13. The three LOW limits have their deferral row.

Answers of 30 December 2026 to decision 5, for TASKS 14 to 16. They replace the older limits on `codex-config.ts`, `host-permissions.ts` and `hosts.ts` for exactly these changes:

- Tested by the manager with the real Codex 0.179.0: inside one file, `default_permissions` WINS over `sandbox_mode` and `[sandbox_workspace_write]`. bkit's docs and warnings say the opposite. Between files, the project's file wins over the home file. Codex refuses to load a file that defines `[permissions]` and selects no profile. See the knowledge row `codex-default-permissions-wins-over-sandbox-mode-in-one-file`.
- TASK 14 (manager's answer): `hosts.ts` and the fixture names in `detect.test.ts` and `catalogue.test.ts` may change. In `detectInstalledHostModules` only the Codex line changes. The same weakness for the Claude, Cursor and OpenCode folders has its deferral row: leave it.
- TASK 15 (owner, "Q69 A"): the approval covers exactly points 1 and 2 of its DONE WHEN for `.bkit/core/engine/checks/after/host-permissions.ts`. Do not add it to the plan's list `Sensitive-file changes`, because a change of that list cancels the owner's earlier approvals.
- TASK 15, wording guide. Both settings: "sets both sandbox_mode and default_permissions. Codex uses default_permissions and ignores sandbox_mode." To keep `sandbox_mode`: remove `default_permissions` and the `[permissions]` tables it selects. To keep the profile: remove `sandbox_mode` and any `[sandbox_workspace_write]` table. Only the older settings, project file: a note, not a fault; if the settings are intended, nothing is to do.
- TASK 15: correct every sentence with the wrong claim in `.bkit/core/.bkit/providers.md` (search the whole file for `sandbox_mode`), and state there that bkit adds no profile while a project uses the older settings and selects no profile. If the word limit refuses the text, stop and report the counts.
- The advisory for a home file with only `sandbox_mode = "workspace-write"` is outside the approval: leave its code and its text as they are. It has its deferral row.
- Existing tests that expect the old claim change through the takeover route only. Every other assertion stays.
- TASK 16 (owner, "Q69 A"): this one rule in `codex-config.ts`, nothing else in that file. Guide, tried by the manager, in `isCovered` before the `CODEX_APP_TOOLS` case: `if (full[0] === "default_permissions" || startsWith(full, PROFILE)) { const roots = new Set(pathsOf(doc).map(([root]) => root)); if (!roots.has("default_permissions") && OLDER_SANDBOX.some((key) => roots.has(key))) return true; }`. `pathsOf(doc)` is the body of `tomlPaths` for a parsed document; `OLDER_SANDBOX` is `["sandbox_mode", "sandbox_workspace_write"]`. The file may grow by these lines.
- Another finding above LOW is reported with a reproduction, not fixed.
