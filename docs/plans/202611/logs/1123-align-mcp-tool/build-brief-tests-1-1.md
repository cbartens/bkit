# Brief: group 1 — Multi-host MCP and approval detection in `detect.ts` (tests)

Plan: Align MCP and Tool Templates Across Four Hosts Implementation Plan

## Why and what

### Context & Goals

bkit's copy-and-own tool templates, setup-tip detectors, reference docs and repository-level host configurations currently diverge across the four primary agent hosts (Claude Code, Codex, Antigravity and OpenCode, plus Cursor where already installed):

1. `.bkit/templates/scripts/serena/` ships only `bkit-serena.mcp.json` (Claude `.mcp.json` syntax), leaving Codex (`.codex/config.toml`), OpenCode (`.opencode/opencode.json`) and Antigravity (`~/.gemini/config/mcp_config.json` via `agy mcp add` or workspace plugin `.agents/plugins/<name>/mcp_config.json`) without verified, `PATH`-independent snippets.
2. `.bkit/core/engine/checks/tips/detect.ts` and `.bkit/core/engine/checks/tips/catalogue.ts` silence the `serena` tip as soon as any single host config declares `serena`, do not read Antigravity's verified MCP config locations (`~/.gemini/config/mcp_config.json` and enabled `.agents/plugins/<name>/mcp_config.json`), misparse Codex `[mcp_servers.<name>.tools.<tool>]` subtables as server names, lack a Codex `default_tools_approval_mode = "approve"` tip, and restrict the macOS `launchd` tip to Cursor, OpenCode and Antigravity.
3. Open [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) predates the Antigravity 2.0 customization check in [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) and points at `.agents/mcp_config.json`, a path Antigravity 2.0 does not load. This plan absorbs and supersedes [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) using the verified Antigravity 2.0 paths (`~/.gemini/config/mcp_config.json` and `.agents/plugins/<name>/mcp_config.json`) while keeping template files consumer-owned (`bkit install` advises and documents rather than overwriting consumer MCP configs).
4. Remaining tool templates (`.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5`, `bkit-launchd.env.example`, `bkit-serena.md`, `bkit-tavily.md`) and this repository's own host configs (`.codex/config.toml`, `.opencode/opencode.json`, `scripts/serena/`, `.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5`, `.agents/context.md`) have per-host ignore, fallback or approval gaps. Tracker MCP post-install detection (`hasGithubMcpServer` in `.bkit/core/engine/checks/after/auth.ts` and `gh-mcp` in `catalogue.ts`) remains separate from tool-template alignment, as previously scoped under [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041).

**Related Issues:**

- #1123 — Align MCP tool templates and host configs across all four hosts (OPEN) — https://github.com/cbartens/bkit/issues/1123
- #1116 — Feature: Antigravity parity for hooks, skills, and CLI (OPEN) — https://github.com/cbartens/bkit/issues/1116
- #1045 — Close per-host gaps in MCP template tips and docs (OPEN) — https://github.com/cbartens/bkit/issues/1045
- #1120 — Add bkit antigravity GUI launcher and document MCP config path (CLOSED) — https://github.com/cbartens/bkit/issues/1120
- #1041 — Host-neutral install and checks sit in the Claude and Cursor parts (CLOSED) — https://github.com/cbartens/bkit/issues/1041
- #752 — Area: Agent hosts and model providers (OPEN) — https://github.com/cbartens/bkit/issues/752

---

### Narrative

Close the tools/templates and MCP configuration disparity across Claude Code, Codex, Antigravity, and OpenCode so every supported host has verified, accurate template snippets, detection/advisory checks, and repo-level configuration for Serena, GitHub/tracker MCPs, and other host-wired bkit templates.

### Success Criteria

- `.bkit/templates/scripts/serena/` and `.bkit/core/.bkit/templates.md` cover all four hosts (Claude, Codex, Antigravity, OpenCode) with verified, PATH-independent MCP configuration snippets and approval guidance.
- Engine MCP detection (`listMcpServers` / `missingMcpHosts` / `serena` / `mcp-scope` tips in `.bkit/core/engine/checks/tips/`) checks Antigravity's verified MCP config locations (`~/.gemini/config/mcp_config.json` and `.agents/plugins/<name>/mcp_config.json`) alongside Claude, Cursor, Codex, and OpenCode — reconciling with [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045).
- Audit all remaining bkit tool templates (graphify, launchd, secrets, slop, vale, oxlint, context-fetch) for Claude / Codex / Antigravity / OpenCode parity and close any host-specific template or wiring gaps found.
- This repository's own host configs (`.mcp.json`, `.codex/config.toml`, `.opencode/opencode.json`, and Antigravity MCP config) have Serena and required tool MCPs configured consistently with zero `bkit check` drift.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Extending `hasGithubMcpServer` (`.bkit/core/engine/checks/after/auth.ts`) and `gh-mcp` (`.bkit/core/engine/checks/tips/catalogue.ts`) to detect `github` in `.codex/config.toml` and `.opencode/opencode.json` | `Exempt` — tracker MCP post-install reconciliation across host modules is separate from copy-and-own tool templates, and Antigravity intentionally keeps Marketplace account sign-in over plaintext PATs in `~/.gemini/config/mcp_config.json` | Follow-up to [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041) (`docs/deferrals.jsonl`: `1123-has-github-mcp-server-codex-opencode-parity`) |
| Having `bkit install` automatically write `.codex/config.toml` or `.agents/plugins/bkit/mcp_config.json` | `Exempt` — optional tool templates stay consumer-owned per active decision `489-own-only-what-a-workflow-runs-four-file-groups`, `bkit install` writes no `.codex/config.toml`, and shipping `serena` in `.agents/plugins/bkit/mcp_config.json` would break installs without `serena-agent` | Excluded by `489-own-only-what-a-workflow-runs-four-file-groups` and `.bkit/providers.md` § MCP config asymmetry (`docs/deferrals.jsonl`: `1123-bkit-install-no-auto-write-codex-or-antigravity-mcp-config`) |
| Honouring Antigravity user-level `config.json` `"plugins": { "<dir>": { "enabled": false } }` overrides when scanning workspace plugins | `Exempt` — workspace plugin inspection checks repo-local `.agents/plugins/<name>/plugin.json` (`"disabled": true`); resolving OS-specific user `config.json` paths and bidirectional enablement overrides is a separate host-config feature | Follow-up under [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) (`docs/deferrals.jsonl`: `1123-antigravity-user-config-json-plugin-enabled-override`) |
| Updating the internal JSDoc on `extractMcpServers` in `.bkit/core/engine/install/cloud-env.ts` | `Exempt` — internal TypeScript comment in `cloud-env.ts` does not affect runtime behaviour, templates, tips or shipped agent-read docs, which are updated in `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/templates.md` and `.bkit/core/.agents/context.md` | Follow-up cleanup alongside [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041) (`docs/deferrals.jsonl`: `1123-extract-mcp-servers-jsdoc-host-wording`) |

## Where it fits

- Group 1: Multi-host MCP and approval detection in `detect.ts` — this group
  - TASK 1: Read Antigravity workspace-plugin and global MCP configs and harden Codex table parsing in `detect.ts`, with Vitest global-config isolation — open
  - TASK 2: Export `missingMcpHosts` and `mcp-servers`-scoped `codexUnapprovedMcpServers` in `detect.ts` — open
- Group 2: Multi-host Serena snippets, tool templates and repository host configs — next
  - TASK 3: Ship Codex, OpenCode and Antigravity Serena snippets, adopt them in `scripts/serena/`, and align `.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5` and `bkit-launchd.env.example` — open
  - TASK 4: Align `bkit-serena.md` and `bkit-tavily.md` context templates, `.agents/context.md`, `.codex/config.toml` and `.opencode/opencode.json` — open
- Group 3: Per-host MCP and launchd setup tips in `catalogue.ts` — later
  - TASK 5: Check every installed host in the `serena` setup tip and resolve missing-host and missing-`project.yml` `ask` instructions — open
  - TASK 6: Add `codex-mcp-approval` after `context-fetch` and widen `mcp-scope` and `launchd` tips across hosts in `catalogue.ts` — open
- Group 4: Five-host documentation, compiled `dist/` and rendered mirrors — later
  - TASK 7: Update canonical documentation in `.bkit/core/.bkit/`, `.bkit/core/.agents/`, `docs/setup.md` and `docs/testing.md` — open
  - TASK 8: Rebuild `dist/`, re-render installed mirrors and `.bkit/version`, and refresh the capability register — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Read Antigravity workspace-plugin and global MCP configs and harden Codex table parsing in `detect.ts`, with Vitest global-config isolation
  - **UPDATE:** `vitest.setup.ts`: sets `process.env.BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` to `path.join(xdg, "gemini-mcp_config.json")` beside `XDG_CONFIG_HOME` so tests never read the host machine's `~/.gemini/config/mcp_config.json`
  - **UPDATE:** `codexMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: buffers per single-segment `[mcp_servers.<name>]` table (matching bare, double-quoted and single-quoted keys and stripping trailing unquoted `#` comments), clears the active table on `[mcp_servers.<name>.tools.<tool>]` subtables, and filters out tables where `enabled = false` appears anywhere in the table
  - **UPDATE:** `listMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: keeps `listMcpServers(cwd)`, `hasMcpServer(cwd, name)` and `unlockedMcpServers(cwd)` strictly repo-local across `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and symlink-checked (`fs.lstatSync`) `.agents/plugins/<name>/mcp_config.json` (requiring a non-symlinked `plugin.json` without `disabled: true` or `enabled: false`), parses JSON via `parseJson`, extracts remote URLs from `url` or `serverUrl`, skips `disabled: true` (Antigravity) and `enabled: false` (OpenCode), and exports `listAntigravityGlobalMcpServers()` reading `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` (explicit path, `""` disabled, else `~/.gemini/config/mcp_config.json`)
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.test.ts`: adds unit cases for repo-local workspace-plugin and `listAntigravityGlobalMcpServers` discovery (including all three `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` modes), disabled entries, `plugin.json` `disabled: true` and symlinked workspace plugins, Codex `.tools.` subtables / comments / single quotes / trailing `enabled = false`, and repo-local `unlockedMcpServers`
  - **READ:** `docs/architecture.md`: package boundaries and `.bkit/core/engine/checks/` file placement
  - **READ:** `docs/security.md`: non-logging `parseJson` reads and symlink rejection
  - **READ:** `docs/testing.md`: unit tier isolation and `parseJson` invariant (`json-parse-owner.test.ts`)
  - **DONE WHEN:** `listMcpServers(cwd)` returns active repo-local entries across `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and enabled `.agents/plugins/<name>/mcp_config.json` (excluding user-global `~/.gemini/config/mcp_config.json`), `listAntigravityGlobalMcpServers()` honours `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` (explicit path, `""` disabled, unset `~/.gemini/config/mcp_config.json`), disabled entries, `plugin.json` `disabled: true`, symlinked plugin paths and Codex `.tools.` subtables / `#` comments / single quotes are handled, `unlockedMcpServers(cwd)` flags account-wide remote URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs, `vitest.setup.ts` isolates `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG`, and all 6 new `detect.test.ts` cases pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers` fails on `listMcpServers` ignoring `.agents/plugins/<name>/mcp_config.json` and `listAntigravityGlobalMcpServers` not being exported
    - `.bkit/core/engine/checks/tips/detect.test.ts` `honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers` fails on `listAntigravityGlobalMcpServers` not being exported
    - `.bkit/core/engine/checks/tips/detect.test.ts` `skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments` fails on `listMcpServers` including entries marked `disabled: true` or `enabled: false`
    - `.bkit/core/engine/checks/tips/detect.test.ts` `skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink` fails on `listMcpServers` not reading enabled `.agents/plugins/<name>/mcp_config.json` or failing to skip `disabled: true` and symlinks
    - `.bkit/core/engine/checks/tips/detect.test.ts` `ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments` fails on `listMcpServers` returning a fake server name containing `.tools.` or missing single-quoted / commented headers
    - `.bkit/core/engine/checks/tips/detect.test.ts` `flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs` fails on `unlockedMcpServers` missing the repo-local Antigravity plugin `serverUrl` / `url` entry

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Export `missingMcpHosts` and `mcp-servers`-scoped `codexUnapprovedMcpServers` in `detect.ts`
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.ts`: exports `missingMcpHosts(cwd, name)` (checking `detectInstalledHostModules(cwd)` against `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, and Antigravity `listAntigravityGlobalMcpServers()` or enabled plugin `mcp_config.json`, and when no host module is installed returning `hasMcpServer(cwd, name) ? [] : ["claude"]`) and `codexUnapprovedMcpServers(cwd)` (returning enabled `[mcp_servers.<name>]` names in `.codex/config.toml` that appear in `extractMcpServers(cwd)` and lack `default_tools_approval_mode = "approve"` / `'approve'`)
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.test.ts`: adds `missingMcpHosts` and `codexUnapprovedMcpServers` describe blocks
  - **READ:** `detectInstalledHostModules` in `.bkit/core/engine/install/hosts.ts`: host sentinel detection for `claude`, `cursor`, `opencode`, `codex` and `antigravity`
  - **READ:** `extractMcpServers` in `.bkit/core/engine/install/cloud-env.ts`: consumer `mcp-servers` allowlist extraction from `.agents/context.md`
  - **READ:** `docs/testing.md`: unit test conventions
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `missingMcpHosts(cwd, "serena")` returns only installed hosts missing `serena` (satisfying Antigravity from either `listAntigravityGlobalMcpServers()` or enabled plugin `mcp_config.json`, and when no host module is installed returning `[]` if `hasMcpServer(cwd, "serena")` is true else `["claude"]`), `codexUnapprovedMcpServers(cwd)` returns enabled `mcp-servers`-listed Codex servers without `default_tools_approval_mode = "approve"` while ignoring unlisted servers, `.tools.` subtables and `enabled = false` servers, and all 6 new unit tests in `detect.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `missingMcpHosts reports only installed hosts that lack the server` fails on `missingMcpHosts` not being exported or not returning the missing installed hosts
    - `.bkit/core/engine/checks/tips/detect.test.ts` `missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json` fails on `missingMcpHosts` failing to clear `"antigravity"` when global or plugin `mcp_config.json` has the server
    - `.bkit/core/engine/checks/tips/detect.test.ts` `missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server` fails on `missingMcpHosts` not returning `["claude"]` for an empty hostless directory and `[]` when `.codex/config.toml` or `.cursor/mcp.json` already declares the server
    - `.bkit/core/engine/checks/tips/detect.test.ts` `codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve"` fails on `codexUnapprovedMcpServers` not returning listed servers that omit or set another approval mode
    - `.bkit/core/engine/checks/tips/detect.test.ts` `codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it` fails on `codexUnapprovedMcpServers` not returning `[]` for approved or unlisted servers
    - `.bkit/core/engine/checks/tips/detect.test.ts` `codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers` fails on `codexUnapprovedMcpServers` misreading tool subtables, comments or disabled servers

<!-- bkit:task 2 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `listMcpServers` reads enabled `.agents/plugins/<name>/mcp_config.json` entries and `listAntigravityGlobalMcpServers` reads global `mcp_config.json`, supporting both `url` and `serverUrl` | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 1 |
| `listAntigravityGlobalMcpServers` honours `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` explicit path, `""` disable and `os.homedir()` fallback without leaking into repo-local `listMcpServers` or `hasMcpServer` | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 1 |
| `listMcpServers` and `listAntigravityGlobalMcpServers` skip disabled MCP entries across Antigravity (`disabled: true`), OpenCode (`enabled: false`) and Codex (trailing `enabled = false` and inline `#` comments) | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 1 |
| `listMcpServers` skips Antigravity workspace plugins missing `plugin.json`, setting `disabled: true` in `plugin.json` or traversing a symlink | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 1 |
| `listMcpServers` ignores Codex `[mcp_servers.<name>.tools.<tool>]` subtables and supports single-quoted headers and trailing `#` comments | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 1 |
| `unlockedMcpServers` flags account-wide Sentry, Supabase and Vercel URLs in repo-local `.codex/config.toml` and `.agents/plugins/<name>/mcp_config.json` while excluding global `~/.gemini/config/mcp_config.json` | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 1 |
| `missingMcpHosts` returns only the installed hosts whose own MCP config lacks the named server | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `missingMcpHosts` treats Antigravity as satisfied when either `listAntigravityGlobalMcpServers` or an enabled `.agents/plugins/<name>/mcp_config.json` declares the server | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `missingMcpHosts` falls back to `["claude"]` on a bare hostless directory and returns `[]` when a hostless directory already declares the server in a repo-local MCP file | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `codexUnapprovedMcpServers` flags `mcp-servers`-listed enabled Codex MCP servers that omit `default_tools_approval_mode` or set another mode (`"auto"`, `"prompt"`, `"writes"`) | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `codexUnapprovedMcpServers` returns `[]` when listed Codex MCP servers set `default_tools_approval_mode = "approve"` (double- or single-quoted) or when unlisted servers omit it | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `codexUnapprovedMcpServers` ignores `[mcp_servers.<name>.tools.<tool>]` subtable keys, inline `#` comments and `enabled = false` servers | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |

## Deviations

Context for build:
- Starting local `dev` commit: `5a637ff83` (`docs/plans/202611/1123-align-mcp-tool-plan.md` is landed on `dev` and synced into `.worktrees/1123-align-mcp-tool`).
- Plan question `Q1` resolved: Option A is approved — add `[**/.agents/plugins/**/skills/**/*.md]` in `.vale.ini` and `.bkit/templates/.vale.ini` as planned in Group 2, Task 3.
- Optional polish in Task 7: when editing `.bkit/core/.bkit/templates.md`, also include `.agents/plugins/bkit/**` alongside `.bkit/templates/**, .agents/skills/**` in § Dependabot and Renovate (`templates.md:536`) if it fits cleanly.
- Stay strictly within the plan's scope.
