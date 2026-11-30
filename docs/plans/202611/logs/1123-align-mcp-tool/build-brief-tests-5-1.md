# Brief: group 5 — Challenge round 1 findings (tests)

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

- Group 1: Multi-host MCP and approval detection in `detect.ts` — done
  - TASK 1: Read Antigravity workspace-plugin and global MCP configs and harden Codex table parsing in `detect.ts`, with Vitest global-config isolation — done
  - TASK 2: Export `missingMcpHosts` and `mcp-servers`-scoped `codexUnapprovedMcpServers` in `detect.ts` — done
- Group 2: Multi-host Serena snippets, tool templates and repository host configs — done
  - TASK 3: Ship Codex, OpenCode and Antigravity Serena snippets, adopt them in `scripts/serena/`, and align `.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5` and `bkit-launchd.env.example` — done
  - TASK 4: Align `bkit-serena.md` and `bkit-tavily.md` context templates, `.agents/context.md`, `.codex/config.toml` and `.opencode/opencode.json` — done
- Group 3: Per-host MCP and launchd setup tips in `catalogue.ts` — done
  - TASK 5: Check every installed host in the `serena` setup tip and resolve missing-host and missing-`project.yml` `ask` instructions — done
  - TASK 6: Add `codex-mcp-approval` after `context-fetch` and widen `mcp-scope` and `launchd` tips across hosts in `catalogue.ts` — done
- Group 4: Five-host documentation, compiled `dist/` and rendered mirrors — done
  - TASK 7: Update canonical documentation in `.bkit/core/.bkit/`, `.bkit/core/.agents/`, `docs/setup.md` and `docs/testing.md` — done
  - TASK 8: Rebuild `dist/`, re-render installed mirrors and `.bkit/version`, and refresh the capability register — done
- Group 5: Challenge round 1 findings — this group
  - TASK 9: Unreadable or symlink-looped MCP configs and `.agents/plugins/` directories throw uncaught `EACCES`/`ELOOP`/`EISDIR` in `detect.ts`, aborting `bkit tips`, `bkit check`, `bkit install` and `bkit upgrade` — open
  - TASK 10: TOML multi-line and triple-quoted strings in `.codex/config.toml` corrupt `parseCodexMcpTables`, fabricating servers from `developer_instructions` and dropping `default_tools_approval_mode`, `url` and `enabled = false` after `[ ... ]` lines — open
  - TASK 11: Unsanitized Antigravity plugin directory names and quoted Codex server keys inject Markdown, quote breakouts, and ANSI control escapes into `.bkit/advisories.md` and `## bkit Tips` prompts — open
  - TASK 12: Repo-local MCP config probes follow committed symlinks outside `cwd` for `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, and `.codex/config.toml` — open

## The work

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** Unreadable or symlink-looped MCP configs and `.agents/plugins/` directories throw uncaught `EACCES`/`ELOOP`/`EISDIR` in `detect.ts`, aborting `bkit tips`, `bkit check`, `bkit install` and `bkit upgrade`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:24` · **Round:** 1
  - **DONE WHEN:** `readJsonObjectAt`, `readText` and `antigravityPluginMcpServers` in `.bkit/core/engine/checks/tips/detect.ts` fail open through `.bkit/core/engine/shared/json.ts` (`readJsonFile`, `readTextFile`, `readDirNames` plus a fail-open regular-file/directory `stat`/`lstat` guard that rejects symlinks, directories, FIFOs, `ELOOP` and `EACCES` without throwing), returning `null` / `""` / `[]` so `listMcpServers`, `listAntigravityGlobalMcpServers`, `missingMcpHosts`, `unlockedMcpServers` and `codexUnapprovedMcpServers` never throw on unreadable files/directories, circular symlinks or directory-shaped config paths (matching `shared/json.ts` and `docs/security.md`).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml` fails on `listAntigravityGlobalMcpServers` throwing `EACCES` on a mode-000 `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` file and `ELOOP` on a circular symlink, and `listMcpServers` throwing `EISDIR` when `.codex/config.toml` is a directory
    - `.bkit/core/engine/checks/tips/detect.test.ts` `fails open when .agents/plugins or a plugin directory is unreadable` fails on `listMcpServers` throwing `EACCES` from `fs.readdirSync` when `.agents/plugins` has mode 000 and from `fs.lstatSync` when `.agents/plugins/<name>` has mode 000
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** TOML multi-line and triple-quoted strings in `.codex/config.toml` corrupt `parseCodexMcpTables`, fabricating servers from `developer_instructions` and dropping `default_tools_approval_mode`, `url` and `enabled = false` after `[ ... ]` lines
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:105` · **Round:** 1
  - **DONE WHEN:** `parseCodexMcpTables` in `.bkit/core/engine/checks/tips/detect.ts` tracks open TOML multi-line strings (`"""` and `'''`, respecting escapes inside `"""` and literal text inside `'''`) so lines inside multi-line strings never start/close table headers or assign keys, and `parseTomlStringAssign` decodes single-line triple-quoted `"""..."""` and `'''...'''` values alongside single- and double-quoted strings (consistent with `.bkit/providers.md` § MCP servers and § MCP project scope).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers` fails on `codexUnapprovedMcpServers` falsely flagging `serena` after a multi-line `'''...'''` script containing `[ -x "$HOME/.local/bin/serena" ]`, and on `listMcpServers` / `missingMcpHosts` fabricating `serena` from a `[mcp_servers.serena]` block inside `developer_instructions = """..."""`
    - `.bkit/core/engine/checks/tips/detect.test.ts` `parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml` fails on `parseTomlStringAssign` returning `null` for `url = '''https://mcp.sentry.dev/mcp'''` and `default_tools_approval_mode = """approve"""`
<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** Unsanitized Antigravity plugin directory names and quoted Codex server keys inject Markdown, quote breakouts, and ANSI control escapes into `.bkit/advisories.md` and `## bkit Tips` prompts
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/catalogue.ts:148` · **Round:** 1
  - **DONE WHEN:** `antigravityPluginMcpServers` in `.bkit/core/engine/checks/tips/detect.ts` rejects or sanitizes unsafe `.agents/plugins/<name>` directory names containing ASCII control characters, newlines, quotes, or backticks, and `codexApprovalTipText` / `mcpScopeTipText` in `.bkit/core/engine/checks/tips/catalogue.ts` strip or escape control characters, newlines, backticks, and double quotes (and TOML-quote non-bare Codex server keys) before interpolating into unfenced first-party `ask` strings in `.bkit/advisories.md` and `## bkit Tips` (per `docs/security.md` § Trust boundaries and § Untrusted Content & Prompt Injection)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes` fails on `tip("mcp-scope").resolve!(cwd).ask` interpolating raw newline, double-quote, and `\x1b[31m` characters from `.agents/plugins/<crafted>/mcp_config.json` into the unfenced `ask` string
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes` fails on `tip("codex-mcp-approval").resolve!(cwd).ask` interpolating raw backtick, double-quote, and `\x1b[31m` characters from `[mcp_servers.'...']` into the inline code span and quoted `ask` string
<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->
- [ ] **TASK 12:** Repo-local MCP config probes follow committed symlinks outside `cwd` for `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, and `.codex/config.toml`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:32` · **Round:** 1
  - **DONE WHEN:** Repo-local reads in `listMcpServers(cwd)` and `codexUnapprovedMcpServers(cwd)` (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`) verify every relative path segment under `cwd` with `fs.lstatSync` (rejecting symlinks, directories, and non-regular files so committed symlinks cannot read `~/.gemini/config/mcp_config.json` or `~/.codex/config.toml` outside `cwd`), while `listAntigravityGlobalMcpServers()` keeps reading user-managed global configs via `readJsonObjectAt` (per `docs/security.md` § Trust boundaries)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd` fails on `listMcpServers(cwd)`, `unlockedMcpServers(cwd)`, and `codexUnapprovedMcpServers(cwd)` following symlinks at `.mcp.json`, `.cursor`, `.opencode/opencode.json`, and `.codex/config.toml` to read configs outside `cwd`
<!-- bkit:task 12 end -->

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
| `serena` tip fires when an installed secondary host (Codex, Antigravity, Cursor or OpenCode) lacks `serena` even when `.mcp.json` declares it, and stays quiet once every installed host configures `serena` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 5 |
| `serena` tip `resolve` names only the installed hosts still missing `serena` with valid per-host targets including Cursor and Antigravity | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 5 |
| `serena` tip on an Antigravity-only install resolves `agy mcp add` instructions and goes quiet once global `mcp_config.json` declares `serena` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 5 |
| `serena` tip `resolve` prompts only to copy `.serena/project.yml` when every installed host already configures `serena` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 5 |
| `codex-mcp-approval` tip fires on a Codex install with unapproved `mcp-servers` entries and stays quiet without Codex or for unlisted servers | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |
| `codex-mcp-approval` tip stays quiet when every listed enabled Codex MCP server sets `default_tools_approval_mode = "approve"` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |
| `codex-mcp-approval` tip `resolve` names the unapproved server names in `.codex/config.toml` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |
| `mcp-scope` tip fires on an unlocked remote URL in Antigravity workspace-plugin `mcp_config.json`, `ask` names all five repo-local MCP shapes, and `resolve` names only the offending file | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |
| `launchd` tip fires on `claude`-only and `codex`-only macOS installs when `scripts/launchd` is absent | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |
| fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 9 |
| fails open when .agents/plugins or a plugin directory is unreadable | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 9 |
| tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 10 |
| parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 10 |
| mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 11 |
| codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 11 |
| listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 12 |

## Deviations

Context for build:
- Starting local `dev` commit: `5a637ff83` (`docs/plans/202611/1123-align-mcp-tool-plan.md` is landed on `dev` and synced into `.worktrees/1123-align-mcp-tool`).
- Plan question `Q1` resolved: Option A is approved — add `[**/.agents/plugins/**/skills/**/*.md]` in `.vale.ini` and `.bkit/templates/.vale.ini` as planned in Group 2, Task 3.
- Optional polish in Task 7: when editing `.bkit/core/.bkit/templates.md`, also include `.agents/plugins/bkit/**` alongside `.bkit/templates/**, .agents/skills/**` in § Dependabot and Renovate (`templates.md:536`) if it fits cleanly.
- Stay strictly within the plan's scope.
