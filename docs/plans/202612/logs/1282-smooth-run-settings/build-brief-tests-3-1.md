# Brief: group 3 — Keep a consumer's Codex config valid, stricter and unlinked (tests)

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
| `.codex/config.toml` or the `.codex` folder is a symbolic link | Install, upgrade and uninstall leave the file and the link's target unchanged; install and upgrade print one warning, and uninstall lists the file as `preserve` |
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
- Group 3: Keep a consumer's Codex config valid, stricter and unlinked — this group
  - TASK 7: Close the landing review's findings in the Codex config merge, strip and write — open

### Skills to read

None.

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Close the landing review's findings in the Codex config merge, strip and write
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

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Build the non-destructive TOML helper for project `.codex/config.toml` — `.bkit/core/engine/install/codex-config.ts`, `.bkit/core/engine/install/codex-config.test.ts`
- TASK 2 (group 1, done): Wire `.codex/config.toml` into install, upgrade, check and uninstall, and align the Codex home advisories with it — `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/engine/commands/install/upgrade.ts`, `.bkit/core/engine/install/manifest.ts`, `.bkit/core/engine/commands/install/uninstall.ts`, `.bkit/core/engine/install/modules/index.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/checks/after/host-permissions.ts`, `.bkit/core/engine/checks/after/index.ts`, `.bkit/core/engine/checks/after/host-permissions.test.ts`
- TASK 5 (group 1, done): Update docs and ledgers, build `dist/`, refresh mirrors, and verify by dogfood and real Codex — `.bkit/core/.bkit/providers.md`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `mergeCodexConfigToml` and `stripCodexConfigToml` place root keys above the first `[table]`, keep consumer root keys and `[mcp_servers.*]` tables, are idempotent, and strip cleanly on uninstall | unit | `.bkit/core/engine/install/codex-config.test.ts` | 1 |
| The merger keeps `approvals_reviewer` and consumer `codex_app` plugin entries (fresh, existing, stricter) verbatim, adds no `[mcp_servers.codex_app]`, and writes no absolute path or `workspace_roots` grant | unit | `.bkit/core/engine/install/codex-config.test.ts` | 1 |
| The merger writes the four `codex_app` per-tool approvals once, keeps a stricter consumer value, writes no server-wide approval, and strip removes only bkit's entries | unit | `.bkit/core/engine/install/codex-config.test.ts` | 1 |
| The merger writes the `~/.cache/bkit` and `~/.local/share/direnv/allow` filesystem grants, keeps consumer `[permissions.bkit.filesystem]` keys and stricter values per key, and strip removes only bkit's two keys | unit | `.bkit/core/engine/install/codex-config.test.ts` | 1 |
| `install --codex`, `check`, and `uninstall --codex` create, drift-check, and strip `.codex/config.toml` while keeping consumer tables, and `check` reports no stale-marker finding for the file | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| A fresh `install --cursor --tracker=github` writes the tracker pre-approval on its first run | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| All five hosts ship matching hard-deny rules, the `.codex/config.toml` profile, and no `ask` row | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| Every host's user-level config fixture (`BKIT_CLAUDE_USER_CONFIG`, `BKIT_CODEX_USER_CONFIG`, `BKIT_OPENCODE_USER_CONFIG`, `BKIT_CURSOR_USER_CONFIG`, `BKIT_ANTIGRAVITY_USER_CONFIG`) stays byte-identical through `install`, `upgrade`, `check` and `uninstall` | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| merges beside root dotted keys and existing tables without defining a table twice | unit | `.bkit/core/engine/install/codex-config.test.ts` | 7 |
| keeps a leading byte order mark at the start through merge, second merge and strip | unit | `.bkit/core/engine/install/codex-config.test.ts` | 7 |
| keeps a profile name the consumer chose in default_permissions and extends through merge and strip | unit | `.bkit/core/engine/install/codex-config.test.ts` | 7 |
| leaves a linked config file or .codex folder unchanged with one warning | unit | `.bkit/core/engine/install/codex-config.test.ts` | 7 |
| install and uninstall leave a linked project Codex config and its target unchanged | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 7 |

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
