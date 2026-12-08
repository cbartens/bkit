# Brief: group 6 — Challenge round 2 findings (tests)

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
- Group 5: Challenge round 1 findings — done
  - TASK 9: Unreadable or symlink-looped MCP configs and `.agents/plugins/` directories throw uncaught `EACCES`/`ELOOP`/`EISDIR` in `detect.ts`, aborting `bkit tips`, `bkit check`, `bkit install` and `bkit upgrade` — done
  - TASK 10: TOML multi-line and triple-quoted strings in `.codex/config.toml` corrupt `parseCodexMcpTables`, fabricating servers from `developer_instructions` and dropping `default_tools_approval_mode`, `url` and `enabled = false` after `[ ... ]` lines — done
  - TASK 11: Unsanitized Antigravity plugin directory names and quoted Codex server keys inject Markdown, quote breakouts, and ANSI control escapes into `.bkit/advisories.md` and `## bkit Tips` prompts — done
  - TASK 12: Repo-local MCP config probes follow committed symlinks outside `cwd` for `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, and `.codex/config.toml` — done
- Group 6: Challenge round 2 findings — this group
  - TASK 13: Unconditional `chmodSync(..., 0o000)` assertions in `detect.test.ts` fail under `uid === 0` (`CAP_DAC_OVERRIDE` in root/cloud containers), while `isSafePluginDirName` accepts whitespace, Markdown links, HTML tags, dotfiles, and Unicode bidi overrides in `.agents/plugins/<name>` — open
  - TASK 14: `parseCodexMcpTables` drops multi-line triple-quoted `url` / `default_tools_approval_mode` assignments and aborts `[mcp_servers.<name>]` parsing on nested `[...]` lines inside multi-line arrays — open
  - TASK 15: `stripUnsafeTipChars` passes Unicode bidirectional override and isolate characters from quoted Codex server names into unfenced `codex-mcp-approval` `.bkit/advisories.md` and `## bkit Tips` prompts — open
  - TASK 16: `parseCodexMcpTables` misses valid TOML 1.0 server definitions (quoted prefixes/keys, `[mcp_servers]` inline/dotted tables, multiline `url`, Unicode escapes, and nested array brackets), bypassing `unlockedMcpServers` (`mcp-scope`) and `codexUnapprovedMcpServers` — open

## The work

<!-- bkit:task 13 start -->
- [ ] **TASK 13:** Unconditional `chmodSync(..., 0o000)` assertions in `detect.test.ts` fail under `uid === 0` (`CAP_DAC_OVERRIDE` in root/cloud containers), while `isSafePluginDirName` accepts whitespace, Markdown links, HTML tags, dotfiles, and Unicode bidi overrides in `.agents/plugins/<name>`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:316` · **Round:** 2
  - **DONE WHEN:** `isSafePluginDirName` in `.bkit/core/engine/checks/tips/detect.ts` enforces a strict slug allowlist (`/^[A-Za-z0-9_-][A-Za-z0-9._-]*$/` — preserving standard plugin directory names and legacy negative numeric Marketplace IDs like `-1870732469773246571` while rejecting `.`, `..`, dotfiles, whitespace, Markdown/HTML syntax, quotes, backticks, backslashes, control characters, and Unicode bidi overrides per `docs/security.md` § Input validation and § Untrusted Content & Prompt Injection), and Task 9's two tests in `.bkit/core/engine/checks/tips/detect.test.ts` guard only their `chmodSync(..., 0o000)` blocks behind a top-level `process.getuid?.() === 0` helper (outside `it(...)` so `oxlint` `vitest/no-conditional-in-test` and `vitest/no-conditional-expect` pass, keeping `ELOOP`, `EISDIR`, and unsafe plugin-dir assertions unguarded so they execute under both root and non-root environments, matching `docs/testing.md` and `run-facts.test.ts:856`).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml` fails on `listMcpServers(cwd)` and `unlockedMcpServers(cwd)` returning a crafted `.agents/plugins/demo [click](mailto:a@b) **override**/mcp_config.json` entry (red pre-fix on non-root macOS because `isSafePluginDirName` allows whitespace and Markdown syntax) while guarding `chmodSync(..., 0o000)` assertions via a top-level `process.getuid?.() === 0` helper and keeping `ELOOP` and `EISDIR` unguarded
    - `.bkit/core/engine/checks/tips/detect.test.ts` `fails open when .agents/plugins or a plugin directory is unreadable` fails on `listMcpServers(cwd)` returning entries from `.agents/plugins/.hidden/mcp_config.json` and `.agents/plugins/evil \u202eok/mcp_config.json` (red pre-fix on non-root macOS because `isSafePluginDirName` allows dotfiles, spaces, and Unicode bidi overrides) while guarding `chmodSync(..., 0o000)` assertions via the top-level `process.getuid?.() === 0` helper
<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->
- [ ] **TASK 14:** `parseCodexMcpTables` drops multi-line triple-quoted `url` / `default_tools_approval_mode` assignments and aborts `[mcp_servers.<name>]` parsing on nested `[...]` lines inside multi-line arrays
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:253` · **Round:** 2
  - **DONE WHEN:** `parseCodexMcpTables` in `.bkit/core/engine/checks/tips/detect.ts` accumulates and decodes multi-line `"""..."""` and `'''...'''` string assignments for `url` and `default_tools_approval_mode` (trimming the single immediate leading newline after the opening delimiter per TOML 1.0) and tracks unquoted array bracket depth (`[` / `]`) so nested `[...]` lines inside an open multi-line array never close the active `[mcp_servers.<name>]` table or drop subsequent `url`, `enabled = false`, and `default_tools_approval_mode` keys (consistent with `.bkit/providers.md` § MCP servers and § MCP project scope).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml` fails on `listMcpServers(cwd)` and `unlockedMcpServers(cwd)` dropping `url = """\nhttps://mcp.sentry.dev/mcp"""` to `null` and `codexUnapprovedMcpServers(cwd)` falsely flagging servers with `default_tools_approval_mode = '''\napprove'''`
    - `.bkit/core/engine/checks/tips/detect.test.ts` `tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table` fails on `parseCodexMcpTables` treating a nested `["a", "b"]` line inside a multi-line array as a table header and dropping the following `url` and `default_tools_approval_mode = "approve"` keys
<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->
- [ ] **TASK 15:** `stripUnsafeTipChars` passes Unicode bidirectional override and isolate characters from quoted Codex server names into unfenced `codex-mcp-approval` `.bkit/advisories.md` and `## bkit Tips` prompts
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/catalogue.ts:153` · **Round:** 2
  - **DONE WHEN:** `stripUnsafeTipChars` in `.bkit/core/engine/checks/tips/catalogue.ts` strips Unicode bidirectional formatting characters (`U+061C`, `U+200E`–`U+200F`, `U+202A`–`U+202E`, `U+2066`–`U+2069`) alongside ANSI escapes, C0/C1 controls, U+2028/U+2029, backticks, and quotes, so `codex-mcp-approval` and `mcp-scope` cannot emit Trojan Source bidi overrides into `.bkit/advisories.md` or `## bkit Tips` (per `docs/security.md` § Trust boundaries and § Untrusted Content & Prompt Injection).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names` fails on `tip("codex-mcp-approval").resolve!(cwd).ask` preserving raw `\u202e` and `\u2066` characters from `[mcp_servers.'foo\u202ebar\u2066']`
<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->
- [ ] **TASK 16:** `parseCodexMcpTables` misses valid TOML 1.0 server definitions (quoted prefixes/keys, `[mcp_servers]` inline/dotted tables, multiline `url`, Unicode escapes, and nested array brackets), bypassing `unlockedMcpServers` (`mcp-scope`) and `codexUnapprovedMcpServers`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:211` · **Round:** 2
  - **DONE WHEN:** `parseCodexMcpTables` and its TOML helpers (`unescapeTomlBasic`, `parseCodexMcpHeader`, `parseTomlStringAssign`, `scanTomlLine`) in `.bkit/core/engine/checks/tips/detect.ts` recognize quoted `mcp_servers` table prefixes (`["mcp_servers".<name>]` / `['mcp_servers'.<name>]`), quoted property keys (`"url"`, `'url'`, `"enabled"`, `'enabled'`, `"default_tools_approval_mode"`, `'default_tools_approval_mode'`), `[mcp_servers]` inline-table and dotted-key server declarations (including top-level `mcp_servers.<name>.<key>`), multi-line triple-quoted `url` and `default_tools_approval_mode` values (trimming the TOML-spec immediate newline after opening `"""` / `'''`), `\uXXXX` / `\UXXXXXXXX` Unicode escapes in basic strings, and multi-line array nesting so bracketed elements like `["nested"]` inside an array do not clear `current`, matching Codex TOML 1.0 parsing for `listMcpServers`, `unlockedMcpServers`, and `codexUnapprovedMcpServers` (per `docs/security.md` § Input validation and `.bkit/providers.md` § MCP project scope and § MCP servers)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions` fails on `unlockedMcpServers(cwd)` and `codexUnapprovedMcpServers(cwd)` missing account-wide URLs and unapproved servers declared via `["mcp_servers".qprefix]`, `[mcp_servers.qkey]` with `"url" = "..."`, and `[mcp_servers]` inline-table or dotted-key syntax
    - `.bkit/core/engine/checks/tips/detect.test.ts` `parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets` fails on `unlockedMcpServers(cwd)` returning `[]` for `url = """\nhttps://mcp.sentry.dev/mcp"""`, `url = "https://\u006dcp.sentry.dev/mcp"`, and a `url` or `default_tools_approval_mode = "approve"` following a multi-line `extra = [\n  ["nested"]\n]` array
<!-- bkit:task 16 end -->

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
| fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 13 |
| fails open when .agents/plugins or a plugin directory is unreadable | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 13 |
| decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 14 |
| tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 14 |
| codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 15 |
| parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 16 |
| parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 16 |

### Planned tests taken over from earlier tasks

- TASK 13 `.bkit/core/engine/checks/tips/detect.test.ts` `fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml` — taken over from TASK 9; rewrite that test case so it fails until this task's code exists
- TASK 13 `.bkit/core/engine/checks/tips/detect.test.ts` `fails open when .agents/plugins or a plugin directory is unreadable` — taken over from TASK 9; rewrite that test case so it fails until this task's code exists

## Deviations

Context for build:
- Starting local `dev` commit: `5a637ff83` (`docs/plans/202611/1123-align-mcp-tool-plan.md` is landed on `dev` and synced into `.worktrees/1123-align-mcp-tool`).
- Plan question `Q1` resolved: Option A is approved — add `[**/.agents/plugins/**/skills/**/*.md]` in `.vale.ini` and `.bkit/templates/.vale.ini` as planned in Group 2, Task 3.
- Optional polish in Task 7: when editing `.bkit/core/.bkit/templates.md`, also include `.agents/plugins/bkit/**` alongside `.bkit/templates/**, .agents/skills/**` in § Dependabot and Renovate (`templates.md:536`) if it fits cleanly.
- Stay strictly within the plan's scope.
