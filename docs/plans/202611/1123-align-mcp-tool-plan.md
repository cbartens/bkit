<!-- bkit:anchor
baseSha: 883b307cb6565ab6fb93f071078d14de4f35181c
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Align MCP and Tool Templates Across Four Hosts Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Close the tools/templates and MCP configuration disparity across Claude Code, Codex, Antigravity, and OpenCode so every supported host has verified, accurate template snippets, detection/advisory checks, and repo-level configuration for Serena, GitHub/tracker MCPs, and other host-wired bkit templates.

### Success Criteria

- `.bkit/templates/scripts/serena/` and `.bkit/core/.bkit/templates.md` cover all four hosts (Claude, Codex, Antigravity, OpenCode) with verified, PATH-independent MCP configuration snippets and approval guidance.
- Engine MCP detection (`listMcpServers` / `missingMcpHosts` / `serena` / `mcp-scope` tips in `.bkit/core/engine/checks/tips/`) checks Antigravity's verified MCP config locations (`~/.gemini/config/mcp_config.json` and `.agents/plugins/<name>/mcp_config.json`) alongside Claude, Cursor, Codex, and OpenCode — reconciling with [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045).
- Audit all remaining bkit tool templates (graphify, launchd, secrets, slop, vale, oxlint, context-fetch) for Claude / Codex / Antigravity / OpenCode parity and close any host-specific template or wiring gaps found.
- This repository's own host configs (`.mcp.json`, `.codex/config.toml`, `.opencode/opencode.json`, and Antigravity MCP config) have Serena and required tool MCPs configured consistently with zero `bkit check` drift.

### Process Sketch

- **WHEN** a developer installs multiple hosts (for example Claude, Codex, Antigravity and OpenCode) and wires Serena only in `.mcp.json` **→ THEN** `bkit tips` still fires `serena` and its `ask` names only the installed hosts still missing `serena`, pointing each at its host snippet under `scripts/serena/` (or prompting only to copy `.serena/project.yml` when every installed host already configures `serena`).
- **WHEN** the developer wires `serena` in `.codex/config.toml`, `.opencode/opencode.json`, and either `~/.gemini/config/mcp_config.json` or an enabled `.agents/plugins/<name>/mcp_config.json` **→ THEN** `missingMcpHosts(cwd, "serena")` returns `[]` and the `serena` tip goes quiet.
- **WHEN** `.codex/config.toml` declares an enabled `[mcp_servers.<name>]` table listed in `.agents/context.md`'s `mcp-servers` block without `default_tools_approval_mode = "approve"` on a Codex install **→ THEN** `bkit tips` fires `codex-mcp-approval` naming the unapproved listed servers (ignoring unlisted servers), and goes quiet once every listed enabled server sets `default_tools_approval_mode = "approve"`.
- **WHEN** any repo-local host MCP config (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` or an enabled `.agents/plugins/<name>/mcp_config.json`) declares an account-wide Sentry, Supabase or Vercel MCP URL **→ THEN** `unlockedMcpServers` flags it and the `mcp-scope` tip fires, resolving `ask` to the exact repo-local file(s) while leaving machine-wide `~/.gemini/config/mcp_config.json` entries untouched.
- **IF** an MCP entry is disabled (`disabled: true` in Antigravity JSON or `enabled: false` in OpenCode / Codex), or an Antigravity workspace plugin lacks `plugin.json`, declares `"disabled": true` in `plugin.json` (or `"enabled": false`) or traverses a symlink **→ THEN** `listMcpServers` and `listAntigravityGlobalMcpServers` ignore that entry instead of counting it as active or following the link outside the checkout.
- **IF** `uv` is absent when the cloud `context-fetch:provision serena` block runs **→ THEN** the block prints `serena unavailable: uv not installed` to stderr and exits 1 so cloud setup records it in `.bkit/.unavailable` without aborting the session.

### Concrete Example

**Setup:** A developer on macOS maintains a multi-host repository with Claude, Codex, Antigravity and OpenCode installed (`detectInstalledHostModules` returns `claude`, `codex`, `antigravity`, `opencode`). `.serena/project.yml` and `.mcp.json` already configure `serena`, `.agents/context.md` lists `github` and `serena` in its `mcp-servers` block, `.codex/config.toml` configures `[mcp_servers.github]` without `default_tools_approval_mode`, and neither `.codex/config.toml`, `.opencode/opencode.json` nor Antigravity (`~/.gemini/config/mcp_config.json` or `.agents/plugins/*/mcp_config.json`) configures `serena`.

**Steps:**

1. User runs `pnpm bkit tips` → System fires `serena` (its resolved `ask` names Codex, Antigravity and OpenCode with their `scripts/serena/bkit-serena.*` snippets and `agy mcp add` command, omitting Claude because `.mcp.json` already has `serena`) and fires `codex-mcp-approval` (its resolved `ask` names `github` in `.codex/config.toml`).
2. User copies `.bkit/templates/scripts/serena/` to `scripts/serena/`, merges `scripts/serena/bkit-serena.codex.toml` (which includes `default_tools_approval_mode = "approve"`) and `default_tools_approval_mode = "approve"` on `[mcp_servers.github]` into `.codex/config.toml`, merges `scripts/serena/bkit-serena.opencode.json` into `.opencode/opencode.json`, and registers `serena` in `~/.gemini/config/mcp_config.json` via `agy mcp add` → System sees `serena` on every installed host and `default_tools_approval_mode = "approve"` on every `mcp-servers`-listed Codex MCP server.
3. User runs `pnpm bkit tips` and `pnpm bkit check` → System suppresses both `serena` and `codex-mcp-approval`, and reports `0 write(s) would occur`.

**Outcome:** Every installed host launches Serena through a `PATH`-independent command that works from both login shells and macOS Dock-launched GUI apps, Codex runs listed MCP tools unattended without approval stalls, and `.serena/project.yml`, `.graphifyignore`, `.vale.ini` and `.github/renovate.json5` skip `.codex/` and `.agents/plugins/` harness trees across all hosts.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Developer's real `~/.gemini/config/mcp_config.json` has `serena` or an account-wide remote MCP URL while Vitest runs or while checking a non-Antigravity repo | `vitest.setup.ts` points `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` at an empty per-worker temp path (`""` disables global reads, unset falls back to `~/.gemini/config/mcp_config.json`), and `listMcpServers` / `hasMcpServer` / `unlockedMcpServers` read repo-local files only while `missingMcpHosts` consults `listAntigravityGlobalMcpServers` only when Antigravity is installed |
| Antigravity MCP entry uses `"serverUrl"` instead of `"url"`, or sets `"disabled": true` | `listMcpServers` and `listAntigravityGlobalMcpServers` read `"url"` first and fall back to `"serverUrl"` for remote URLs, and skip entries with `"disabled": true` |
| OpenCode `mcp.<name>` sets `"enabled": false`, or Codex `[mcp_servers.<name>]` sets `enabled = false` (including after `url` or `default_tools_approval_mode` or with a trailing `#` comment) | `listMcpServers`, `missingMcpHosts` and `codexUnapprovedMcpServers` buffer each Codex table and skip disabled entries so a disabled server neither satisfies `serena` nor triggers `codex-mcp-approval` |
| Antigravity workspace plugin `.agents/plugins/<name>/` lacks `plugin.json`, sets `"disabled": true` (or `"enabled": false`) in `plugin.json`, or `.agents`, `.agents/plugins`, `<name>`, `plugin.json` or `mcp_config.json` is a symlink | `listMcpServers` checks `fs.lstatSync` on each segment, requires a valid `plugin.json`, and skips symlinked or disabled plugins without reading outside `cwd` |
| `.codex/config.toml` contains per-tool `[mcp_servers.serena.tools.find_symbol]` subtables, single-quoted strings (`'approve'`, `[mcp_servers.'my-server']`) or trailing `#` comments | `codexMcpServers` and `codexUnapprovedMcpServers` match only direct `[mcp_servers.<name>]` headers (bare, double-quoted or single-quoted), strip unquoted `#` comments, and ignore `.tools.` subtables |
| `.codex/config.toml` configures an enabled MCP server not listed in `.agents/context.md`'s `mcp-servers` block (for example a prompt-gated `stripe` server) | `codexUnapprovedMcpServers(cwd)` intersects with `extractMcpServers(cwd)` so unlisted servers keep Codex's default prompt behavior without firing `codex-mcp-approval` |
| No host module is installed yet (`detectInstalledHostModules(cwd)` is empty) | `missingMcpHosts(cwd, "serena")` returns `[]` when `hasMcpServer(cwd, "serena")` is already `true` in a repo-local MCP file, else `["claude"]` so the `serena` tip still fires on a bare checkout |
| Every installed host already declares `serena` (for example in `~/.gemini/config/mcp_config.json` via `agy mcp add`), while `.serena/project.yml` is still absent | `serena` tip fires and `resolve(cwd)` returns a copy-only `ask` for `.bkit/templates/.serena/project.yml` → `.serena/project.yml` instead of printing an empty missing-host list |
| GUI app launched from macOS Dock has no `~/.local/bin` on `PATH`, or cloud image installs `serena` in `/usr/local/bin/serena` | Every host's Serena snippet checks `$HOME/.local/bin/serena`, `/usr/local/bin/serena`, and `command -v serena` in order via `/bin/bash -c` (or `bkit-serena-mcp.sh` for Claude), succeeding in both environments |
| Cloud environment runs `context-fetch:provision serena` on an image without `uv` | The provision block checks `command -v uv` inside the `serena` guard, prints `serena unavailable: uv not installed` to stderr, and exits 1 so `.bkit/.unavailable` records the gap |
| Mac developer installs only Claude (`--claude`) or Codex (`--codex`) and opens the desktop app from the Dock | `launchd` tip fires on `darwin` whenever `hosts(cwd).size > 0` and `scripts/launchd` is absent, not only for Cursor, OpenCode or Antigravity |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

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
| `.bkit/templates/scripts/serena/` ships `PATH`-independent Serena snippets for Claude, Codex, OpenCode and Antigravity, executing `/bin/bash -c` against a stub `serena` binary under restricted `PATH` | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 3 |
| `.bkit/templates/.serena/project.yml`, `.graphifyignore`, `.vale.ini` and `.github/renovate.json5` exclude `.codex` and `.agents/plugins` harness paths | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 3 |
| `.bkit/templates/scripts/launchd/bkit-launchd.env.example` names all five macOS GUI hosts and `bkit-serena-mcp.sh` removes stale copy-paste header residue | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 3 |
| Adopted repository copies (`scripts/serena/bkit-serena.*`, `.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5`) stay in parity with `.bkit/templates/` | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 3 |
| `bkit-serena.md` provision block exits 1 with `serena unavailable: uv not installed` on stderr when `serena` and `uv` are both absent from `PATH` | Unit | `.bkit/core/engine/audits/templates/context-templates.test.ts` | 4 |
| `bkit-tavily.md` skip fallback names Claude, Codex, Antigravity, Cursor and OpenCode web tools | Unit | `.bkit/core/engine/audits/templates/context-templates.test.ts` | 4 |
| Live `.agents/context.md` consumer-section `serena` and `tavily` blocks carry the `uv` guard and 5-host web fallback matching the updated templates | Unit | `.bkit/core/engine/audits/templates/context-templates.test.ts` | 4 |
| Repository `.codex/config.toml` and shipped Serena snippets round-trip through `listMcpServers`, `missingMcpHosts` and `codexUnapprovedMcpServers` with zero missing or unapproved hosts | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 4 |
| Repository `.opencode/opencode.json` `mcp.serena` uses the `PATH`-independent `/bin/bash -c` fallback matching `bkit-serena.opencode.json` with 2-space expanded JSON formatting | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 4 |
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

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **Breaking changes:** None. `listMcpServers(cwd)`, `hasMcpServer(cwd, name)` and `unlockedMcpServers(cwd)` keep their signatures, `McpServerEntry` shape and strictly repo-local file scope, and `bkit-serena.mcp.json` and `bkit-serena-mcp.sh` remain unchanged for existing Claude adopters.
- **Proposed names:**
  - `.bkit/templates/scripts/serena/bkit-serena.codex.toml` and `scripts/serena/bkit-serena.codex.toml` — copy-and-own Codex `.codex/config.toml` Serena snippet (`bkit-` prefixed per `branding.test.ts`).
  - `.bkit/templates/scripts/serena/bkit-serena.opencode.json` and `scripts/serena/bkit-serena.opencode.json` — copy-and-own OpenCode `.opencode/opencode.json` Serena snippet.
  - `.bkit/templates/scripts/serena/bkit-serena.antigravity.json` and `scripts/serena/bkit-serena.antigravity.json` — copy-and-own Antigravity `mcp_config.json` Serena snippet.
  - `codex-mcp-approval` — `SetupTip.id` (and `bkit.advisories.ignore` key) in `.bkit/core/engine/checks/tips/catalogue.ts` for `mcp-servers`-listed Codex `[mcp_servers.<name>]` entries missing `default_tools_approval_mode = "approve"`.
  - `listAntigravityGlobalMcpServers()`, `missingMcpHosts(cwd, name)` and `codexUnapprovedMcpServers(cwd)` — exported helpers in `.bkit/core/engine/checks/tips/detect.ts`.
  - `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` — optional local environment variable overriding the `~/.gemini/config/mcp_config.json` read path (isolated per worker in `vitest.setup.ts`; `""` disables the global read).

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Prose-linter exemption for vendored Antigravity plugin skills:** Should the prose-linter configuration skip third-party skill files bundled inside Antigravity workspace plugins, matching how it already skips vendored skills for the other hosts? → The owner confirms whether to add this targeted prose-linter rule exemption (`[.vale.ini]`, `[**/.agents/plugins/**/skills/**/*.md]`).
  - A) Exempt vendored skill markdown inside Antigravity plugin skill folders from the prose style rules — keeps third-party Antigravity plugin skills from failing prose checks while continuing to lint agent prompt files, and updates the prose-linter config template and repo copy (`[**/.agents/plugins/**/skills/**/*.md]` in `.bkit/templates/.vale.ini` and `.vale.ini`)
  - B) Leave the prose-linter configuration unchanged — touches no gate configuration file, but consumer repositories that vendor third-party Antigravity plugin skills will fail prose checks unless they add the exemption by hand
  - Recommended: A) Exempt vendored skill markdown inside Antigravity plugin skill folders — the prose template already exempts the matching skill folders for Claude, Cursor and shared agent skills, so adding the Antigravity plugin skill folder brings all hosts to the same rule without exempting agent prompts
  - Default if unanswered: the plan assumes A
- **Assumption:** Antigravity's Serena registration for this repository remains in user-scoped `~/.gemini/config/mcp_config.json` (already registered on this machine via `agy mcp add`, while `scripts/serena/bkit-serena.antigravity.json` is shipped for consumers who prefer either `~/.gemini/config/mcp_config.json` or their own custom `.agents/plugins/<plugin>/mcp_config.json`), rather than adding `.agents/plugins/bkit/mcp_config.json` inside bkit's managed plugin folder → If `bkit` shipped `.agents/plugins/bkit/mcp_config.json` in its managed plugin, consumers without `serena` installed would inherit a failing MCP server on `bkit install --antigravity`, and machines with `serena` in `~/.gemini/config/mcp_config.json` would collide in Antigravity's shared MCP server namespace.
- **Assumption:** Antigravity's GitHub tracker integration keeps the security boundary in `.bkit/providers.md` § MCP config asymmetry — GitHub tracker (preferring Marketplace plugin account sign-in and `bkit` CLI via `gh` over persisting a plaintext `BKIT_GH_TOKEN` in `~/.gemini/config/mcp_config.json`), so per-host missing-server detection targets `serena` rather than requiring a `github` entry in `~/.gemini/config/mcp_config.json` → If `gh-mcp` required `github` in `~/.gemini/config/mcp_config.json`, Antigravity users relying on Marketplace sign-in or `gh` would receive a false-positive tip encouraging plaintext token storage across workspaces.
- **Assumption:** Codex CLI (`0.166.0+`) continues to accept `default_tools_approval_mode = "approve"` on `[mcp_servers.<name>]` in `.codex/config.toml` to run every tool on that server without interactive prompts → If a future Codex CLI release renames that key or changes its enum values, `.codex/config.toml` validation or `codex-mcp-approval` will fail or misclassify servers.
- **Assumption:** Antigravity 2.0 (`agy 1.5.19+`) discovers MCP servers only from `~/.gemini/config/mcp_config.json` and enabled `.agents/plugins/<name>/mcp_config.json` files (where shipped-disabled plugins declare `"disabled": true` in `plugin.json`) → If a later Antigravity release adds another workspace MCP file path, `listMcpServers` will miss servers configured only in that new path until updated.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Read `.agents/mcp_config.json` for Antigravity (rejected):** [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) proposed checking `.agents/mcp_config.json`. Verified against `agy 1.5.19` and Antigravity 2.0's built-in `agy-customizations` docs (`mcp_servers.md` and `plugins.md`), Antigravity ignores `.agents/mcp_config.json` and loads MCP servers only from `~/.gemini/config/mcp_config.json` and `.agents/plugins/<plugin_name>/mcp_config.json`. Checking a non-existent host path would silence `serena` on a file Antigravity never reads while missing real registrations via `agy mcp add`.
- **Read `os.homedir()` unconditionally into `listMcpServers` (rejected):** `vitest.setup.ts` isolates `XDG_CONFIG_HOME` and `XDG_CACHE_HOME`, not `HOME`, and `listMcpServers(cwd)` / `unlockedMcpServers(cwd)` / `hasMcpServer(cwd, name)` inspect repo-local files only. Including `~/.gemini/config/mcp_config.json` in `listMcpServers(cwd)` would both leak the developer's machine-wide config into tests and cause `mcp-scope` to fire across non-Antigravity repositories whenever a user has an account-wide server in `~/.gemini/config/mcp_config.json`. Reading `~/.gemini/config/mcp_config.json` via `listAntigravityGlobalMcpServers()` (overridden by `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` in `vitest.setup.ts`) and consulting it only from `missingMcpHosts(cwd, name)` when Antigravity is installed keeps `listMcpServers` repo-local and tests deterministic.
- **Flag every enabled Codex MCP server in `codexUnapprovedMcpServers` regardless of `.agents/context.md` (rejected):** Consumers may intentionally leave write-capable or sensitive MCP servers out of `.agents/context.md`'s `mcp-servers` block so Codex prompts before running them. Scoping `codexUnapprovedMcpServers(cwd)` to `extractMcpServers(cwd)` matches `.bkit/providers.md` § MCP servers ("An unlisted server keeps each host's default") and [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045).
- **Have `bkit install` write `serena` into consumer MCP configs or `.agents/plugins/bkit/mcp_config.json` (rejected):** Active decision `489-own-only-what-a-workflow-runs-four-file-groups` keeps optional tool templates consumer-owned, `bkit install` writes no `.codex/config.toml`, and shipping `serena` inside bkit's managed Antigravity plugin would break consumers who have not installed `serena-agent`. Separate copy-and-own host snippets under `.bkit/templates/scripts/serena/` plus per-host `serena` tip instructions preserve ownership while closing the setup gap.
- **Persist a static `BKIT_GH_TOKEN` header in Antigravity `mcp_config.json` (rejected):** Plugin `mcp_config.json` sends `${BKIT_GH_TOKEN}` literally unless declared in `variables` (which starts the plugin disabled), and `agy mcp add --header` writes plaintext tokens into `~/.gemini/config/mcp_config.json` across every workspace on the machine. Keeping Marketplace account sign-in and `bkit` CLI via `gh` as the default for Antigravity preserves `.bkit/providers.md` § MCP config asymmetry — GitHub tracker.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Extending `hasGithubMcpServer` (`.bkit/core/engine/checks/after/auth.ts`) and `gh-mcp` (`.bkit/core/engine/checks/tips/catalogue.ts`) to detect `github` in `.codex/config.toml` and `.opencode/opencode.json` | `Exempt` — tracker MCP post-install reconciliation across host modules is separate from copy-and-own tool templates, and Antigravity intentionally keeps Marketplace account sign-in over plaintext PATs in `~/.gemini/config/mcp_config.json` | Follow-up to [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041) (`docs/deferrals.jsonl`: `1123-has-github-mcp-server-codex-opencode-parity`) |
| Having `bkit install` automatically write `.codex/config.toml` or `.agents/plugins/bkit/mcp_config.json` | `Exempt` — optional tool templates stay consumer-owned per active decision `489-own-only-what-a-workflow-runs-four-file-groups`, `bkit install` writes no `.codex/config.toml`, and shipping `serena` in `.agents/plugins/bkit/mcp_config.json` would break installs without `serena-agent` | Excluded by `489-own-only-what-a-workflow-runs-four-file-groups` and `.bkit/providers.md` § MCP config asymmetry (`docs/deferrals.jsonl`: `1123-bkit-install-no-auto-write-codex-or-antigravity-mcp-config`) |
| Honouring Antigravity user-level `config.json` `"plugins": { "<dir>": { "enabled": false } }` overrides when scanning workspace plugins | `Exempt` — workspace plugin inspection checks repo-local `.agents/plugins/<name>/plugin.json` (`"disabled": true`); resolving OS-specific user `config.json` paths and bidirectional enablement overrides is a separate host-config feature | Follow-up under [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) (`docs/deferrals.jsonl`: `1123-antigravity-user-config-json-plugin-enabled-override`) |
| Updating the internal JSDoc on `extractMcpServers` in `.bkit/core/engine/install/cloud-env.ts` | `Exempt` — internal TypeScript comment in `cloud-env.ts` does not affect runtime behaviour, templates, tips or shipped agent-read docs, which are updated in `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/templates.md` and `.bkit/core/.agents/context.md` | Follow-up cleanup alongside [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041) (`docs/deferrals.jsonl`: `1123-extract-mcp-servers-jsdoc-host-wording`) |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Close [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) as superseded/completed once [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123) ships | [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) | `.bkit/core/engine/checks/tips/detect.ts`, `catalogue.ts`, `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.agents/context.md` | Close [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) at `/bkit-ship` time; this plan delivers all of its engine, tip and doc items with the verified Antigravity 2.0 MCP config paths and `extractMcpServers` scoping |
| Extend `hasGithubMcpServer` across OpenCode and Codex (`gh-mcp` tip) | [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) referencing [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041) | `.bkit/core/engine/checks/after/auth.ts` and `catalogue.ts` | Keep separate as a tracker-MCP follow-up rather than folding into [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123) |
| Add `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs` to the repo-only `structure.duplicate-function-signatures` override in `slop-scan.config.json` | Repo `slop-scan.config.json` audit (`slop-scan.config.json:113`) | `slop-scan.config.json` and `dogfood-templates.test.ts` | Keep separate unless the owner explicitly approves a gate-config edit per `.agents/rules.md` (`Fix code not gates`); `.bkit/templates/slop-scan.config.json` already covers all 5 hosts and `pnpm bkit:slop:delta` passes as-is |
| Mark `1125-dogfood-templates-missing-bkit-gate-changed-entry` `CLOSED` in `docs/failures.jsonl` | `docs/failures.jsonl` (`1125-dogfood-templates-missing-bkit-gate-changed-entry`) | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | Keep separate for `@bkit-utility-update-failures`; the missing entry is already present at `dogfood-templates.test.ts:395` on `dev` |
| Reject symlinks in `listRenderedOutputs` when recording `.bkit/version` canonical hashes | `docs/deferrals.jsonl` (`1053-upgrade-leaves-stale-challenge-low-bkit-core-engine-install-modules-index-ts-202`) | `.bkit/version` (refreshed in TASK 8) and symlink-safety checks | Keep separate as an install-module fix |
| Add retired legacy `mcp__*` and `WebFetch` entries to `RETIRED_SETTINGS_ENTRIES` | `docs/deferrals.jsonl` (`985-install-settings-merge-challenge-low-bkit-core-engine-install-write-ts-366`) | MCP permission grants in `.bkit/core/engine/install/write.ts` | Keep separate as an upgrade-migration task |
| Add allowlist fingerprint comparison to Cursor and Codex cloud setup scripts | `docs/deferrals.jsonl` (`803-cursor-codex-cloud-fingerprint-compare`) | `.codex/` cloud provisioning docs | Keep separate under its existing `TRIAGED` cloud follow-up scope |
| Add tracker MCP fallback on cloud runners (`bkit-cloud.yml`) | `docs/deferrals.jsonl` (`719-runner-tracker-mcp-fallback`) | Cloud MCP template surfaces | Keep separate until headless tracker MCP auth exists |
| Add an OpenCode guardrails plugin for shell-as-edit-channel parity | `docs/deferrals.jsonl` (`opencode-has-no-script-hook-so-two-gates-are-inexpressible-there`) | `.opencode/opencode.json` permission architecture | Keep separate as its own design-sized issue |

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [ ] **User Input** — validated against a schema in the handler (e.g., the schema library's parse call).
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

None — no new routes, DB writes, secrets, or user input. Local MCP config inspection uses `parseJson` without logging header values, rejects symlinks under `.agents/plugins/` via `fs.lstatSync` so no committed symlink reads outside `cwd`, and preserves the non-plaintext token posture for Antigravity `~/.gemini/config/mcp_config.json`.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** the packages are declared, and the manifest and lockfile are in sync (`package.json` and `pnpm-lock.yaml` verified; no new npm dependencies added).
- [x] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked (`node v24.16.0`, `pnpm 10.34.9`, `agy 1.5.19`, `codex-cli 0.166.0`, `opencode v2.1.4`, `vale 3.24.0`, `graphify 0.9.111`; `pnpm bkit:deps:outdated` reports routine devDependency patch/minor updates plus `@types/node` and `vite` majors, none blocking this plan).
- [x] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [x] **User Context:** access to the files is confirmed, and missing user information is listed in `Open Questions & Assumptions`.
- [x] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read (`489-own-only-what-a-workflow-runs-four-file-groups`, `1077-cut-plan-from-local-dev-without-pushing`, `bkit-generate-graph-refresh-reads-index-not-worktree`, `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit`).
- [x] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index (a missing or starter-only document never stops the plan), and the plan's strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [x] **Prerequisite Plans:** None — [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) is closed and already merged into local `dev`.

### Conditional

- [x] **Secrets & Env Vars:** the secret store and the service-account roles are checked (`docs/security.md` § Secrets; no new secret or service-account role; `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` is a local test-isolation path override, not a secret).
- [x] **Schema State:** the database state is confirmed against `docs/data-schema.md` (not applicable — bkit has no database and no JSONL ledger schema changes).
- [x] **Architecture & UI:** the topology is checked against `docs/architecture.md`, and any UI against `docs/design.md` (file placement verified in `docs/architecture.md` § File placement; no UI or SVG artwork changes).
- [x] **Observability:** logs, audit tables and traces follow `docs/observability.md` (setup tips surface through `bkit tips` and `.bkit/advisories.md`; no new telemetry pipeline or log format).
- [x] **Deployments & Setup:** release, CI and branch behaviour follows `docs/deployments.md`, and local-setup changes follow `docs/setup.md` (`docs/setup.md` § Troubleshooting updated to name `pnpm bkit opencode` and `pnpm bkit antigravity` alongside `pnpm bkit cursor`).
- [x] **Notifications:** the alert or toast tier follows the notifications doc (not applicable — CLI and markdown templates have no UI notifications).

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine check, template and host config placement | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § File placement | covered | None — new starter snippets go in `.bkit/templates/scripts/serena/` and adopted copies in `scripts/serena/`; detectors stay in `.bkit/core/engine/checks/tips/`. |
| technology | `docs/technology.md` | yes — host adaptation, test runners and naming conventions | `docs/technology.md` § Stack, § Execution Hosts, § Conventions | covered | None — consumer-facing template files start with `bkit-` (`branding.test.ts`). |
| security | `docs/security.md` | yes — MCP token handling, filesystem reads and PII | `docs/security.md` § Secrets, § Public repo content, § PII | covered | None — read `mcp_config.json` via `parseJson` without logging secret headers, skip symlinks under `.agents/plugins/`, and keep plaintext PATs out of committed or global Antigravity configs. |
| testing | `docs/testing.md` | yes — unit tier rules, `parseJson` invariant and test file tables | `docs/testing.md` § Tiers this project has, § Where tests live, § Key test files | partial | Update `catalogue.test.ts`, `templates-content.test.ts` and `mcp-toolsets.test.ts` scope rows and add `detect.test.ts` and `context-templates.test.ts` in `docs/testing.md` (TASK 7). |
| components | `docs/components.md` | yes — Core, Shared and Templates ownership split across five hosts | `docs/components.md` § Delivery and ownership, § Multiple hosts and model providers | covered | None — responsibilities do not change. |
| capabilities | `docs/capabilities.md` | yes — generated symbol and edge counts for `.bkit/core/engine/checks/tips/` | `docs/capabilities.md` § Reading the register, § Architecture — modules | partial | Adding exported helpers in `detect.ts` and changing `.graphifyignore` requires refreshing `docs/capabilities.md` and `DETAILS.md` in TASK 8 after Groups 1–3 are committed, followed by `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` per `bkit-generate-graph-refresh-reads-index-not-worktree`. |
| setup | `docs/setup.md` | yes — local macOS Dock GUI troubleshooting across hosts | `docs/setup.md` § Environment variables, § Everyday commands, § Troubleshooting | partial | `docs/setup.md` § Troubleshooting names only `pnpm bkit cursor`; update it in TASK 7 to name `pnpm bkit opencode` and `pnpm bkit antigravity` as well. |
| deployments | `docs/deployments.md` | no — no CI workflow, branch protection or release trigger changes | `docs/deployments.md` § Environments, § Secrets and env config | covered | None. |
| observability | `docs/observability.md` | no — no new log signals, correlation keys or alerts | `docs/observability.md` § Signals | covered | None. |
| data-schema | `docs/data-schema.md` | no — no persistent store or JSONL record schema changes | `docs/data-schema.md` § Overview, § Checkout records | covered | None. |
| design | `docs/design.md` | no — CLI, templates and docs only; no artwork or UI | `docs/design.md` § Purpose | covered | None. |
| noise | `docs/noise.md` | no — no signal downgrades or scan exceptions | `docs/noise.md` § Downgrades | covered | None. |
| host providers | `.bkit/providers.md` | yes — canonical five-host MCP config, approval and project-scope tables | `.bkit/core/.bkit/providers.md` § macOS GUI-isolation, § Permissions / auto-approve, § MCP servers — one source, three encodings, § MCP config asymmetry — GitHub tracker, § MCP project scope | partial | Update `.bkit/core/.bkit/providers.md` in TASK 7 to retitle `§ MCP servers — one source, five hosts` (preserving `### MCP servers`) and cover Codex `default_tools_approval_mode = "approve"` and Antigravity global/plugin `mcp_config.json` + UI Permission Grants. |
| template catalog | `.bkit/templates.md` | yes — canonical setup instructions for Serena, graphify, secrets, Prettier, Renovate, context-fetch and launchd | `.bkit/core/.bkit/templates.md` § Contract, § Context-fetch blocks, § Prettier, § Launchd GUI environment, § Dependabot and Renovate, § Serena — symbol lookup, § graphify — map, § Secrets sync | partial | Update `.bkit/core/.bkit/templates.md` in TASK 7 across `§ Contract` (`Serena`), `§ Context-fetch blocks`, `§ Prettier` (`.codex/` and `.agents/plugins/bkit/`), `§ Launchd GUI environment`, `§ Dependabot and Renovate` (`.agents/plugins/bkit/**` alongside `.bkit/templates/**` and `.agents/skills/**`), `§ Serena — symbol lookup`, `§ graphify — map` and `§ Secrets sync`. |
| prompt & context catalogs | `.bkit/prompts.md`, `.agents/context.md` | yes — subagent Serena lookup behavior and `mcp-servers` auto-approval scope | `.bkit/core/.bkit/prompts.md` § Subagent Tool Patterns (`Language-server lookups`); `.bkit/core/.agents/context.md` § Provision blocks, § Allowed MCP servers | partial | Add Antigravity subagent MCP inheritance bullet to `.bkit/core/.bkit/prompts.md` and align `.bkit/core/.agents/context.md` § Allowed MCP servers with Codex and Antigravity in TASK 7. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

None — this plan reads local host configuration files on disk and introduces no database tables, columns or JSONL ledger schema changes.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Multi-host MCP server discovery, per-host missing-server check and Codex approval-mode check | `.bkit/core/engine/checks/tips/detect.ts` | `git grep -n "listMcpServers\|hasMcpServer\|codexMcpServers\|extractMcpServers"` across `.bkit/core/engine/`, read `docs/capabilities.md` § Register and `.bkit/core/engine/checks/after/auth.ts` + `checks/before/mcp.ts` + `install/cloud-env.ts` | `.bkit/core/engine/checks/tips/detect.ts` (`listMcpServers`, `codexMcpServers`, `unlockedMcpServers`) and `install/cloud-env.ts` (`extractMcpServers`) — covers `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json` and basic `.codex/config.toml`, missing Antigravity paths, disabled-entry filtering, `.tools.` subtable filtering, `missingMcpHosts` and `extractMcpServers`-scoped `codexUnapprovedMcpServers` | EXTEND | Extend `detect.ts` in place using existing `parseJson`, `readJsonObject`, `detectInstalledHostModules` and `extractMcpServers` while keeping `listMcpServers` / `unlockedMcpServers` repo-local and exposing `listAntigravityGlobalMcpServers` for `missingMcpHosts` |
| Vitest isolation for user-global Antigravity MCP config | `vitest.setup.ts` | `git grep -n "ANTIGRAVITY_\|XDG_CONFIG_HOME"` in `vitest.setup.ts` and `.bkit/core/engine/` | `vitest.setup.ts` (lines 69-90) — already isolates `XDG_CONFIG_HOME`, `XDG_CACHE_HOME` and `ANTIGRAVITY_*` transcript env vars per worker | EXTEND | Set `process.env.BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` to `path.join(xdg, "gemini-mcp_config.json")` alongside `XDG_CONFIG_HOME` so tests never read the host machine's `~/.gemini/config/mcp_config.json` |
| Per-host `serena`, `codex-mcp-approval`, `mcp-scope` and `launchd` setup tips | `.bkit/core/engine/checks/tips/catalogue.ts` | `git grep -n "id: \"serena\"\|id: \"mcp-scope\"\|id: \"launchd\""` in `.bkit/core/engine/checks/tips/` | `.bkit/core/engine/checks/tips/catalogue.ts` (`SETUP_TIPS`) — owns every consumer setup tip and `resolve(cwd)` dynamic `ask` builder | EXTEND | Update `serena`, `mcp-scope` (adding dynamic per-file `resolve`) and `launchd` entries and add `codex-mcp-approval` after `context-fetch` under `cost` in `SETUP_TIPS` |
| Codex Serena MCP starter snippet (`.codex/config.toml` format) | `.bkit/templates/scripts/serena/bkit-serena.codex.toml` | `ls .bkit/templates/scripts/serena/`, `git grep -l "mcp_servers.serena"` across `.bkit/templates/` and `.bkit/shared/` | None — `.bkit/templates/scripts/serena/` holds only `bkit-serena-mcp.sh` and Claude's JSON `bkit-serena.mcp.json`; JSON cannot express TOML `[mcp_servers.serena]` | NEW | Reason (a): searches across `.bkit/templates/` and `.bkit/shared/` found no TOML Serena snippet for Codex |
| OpenCode Serena MCP starter snippet (`.opencode/opencode.json` format) | `.bkit/templates/scripts/serena/bkit-serena.opencode.json` | `ls .bkit/templates/scripts/serena/`, `git grep -l "\"serena\""` across `.bkit/templates/` and `.bkit/shared/` | None — `bkit-serena.mcp.json` uses Claude's `mcpServers` + `type: "stdio"` + `${CLAUDE_PROJECT_DIR}` schema, whereas OpenCode requires `mcp.serena` with `type: "local"` and a `command` array | NEW | Reason (a): searches across `.bkit/templates/` and `.bkit/shared/` found no OpenCode `mcp.serena` starter snippet |
| Antigravity Serena MCP starter snippet (`mcp_config.json` format) | `.bkit/templates/scripts/serena/bkit-serena.antigravity.json` | `ls .bkit/templates/scripts/serena/`, `git grep -l "mcp_config.json"` across `.bkit/templates/` and `.bkit/shared/` | None — `bkit-serena.mcp.json` uses `${CLAUDE_PROJECT_DIR:-.}` and `--context claude-code`, whereas Antigravity `mcp_config.json` does not expand `${CLAUDE_PROJECT_DIR:-.}` and uses `--context ide` | NEW | Reason (a): searches across `.bkit/templates/` and `.bkit/shared/` found no Antigravity `mcp_config.json` Serena starter snippet |
| Repo-adopted copy of Codex Serena snippet | `scripts/serena/bkit-serena.codex.toml` | `ls scripts/serena/`, read `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` lines 883-885 | None — `scripts/serena/` mirrors `.bkit/templates/scripts/serena/` (`bkit-serena-mcp.sh` and `bkit-serena.mcp.json` only) | NEW | Reason (a): `scripts/serena/` adopts every file in `.bkit/templates/scripts/serena/` (`dogfood-templates.test.ts`), and no Codex copy exists yet |
| Repo-adopted copy of OpenCode Serena snippet | `scripts/serena/bkit-serena.opencode.json` | `ls scripts/serena/`, read `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` lines 883-885 | None — `scripts/serena/` holds only `bkit-serena-mcp.sh` and `bkit-serena.mcp.json` | NEW | Reason (a): `scripts/serena/` adopts every file in `.bkit/templates/scripts/serena/` (`dogfood-templates.test.ts`), and no OpenCode copy exists yet |
| Repo-adopted copy of Antigravity Serena snippet | `scripts/serena/bkit-serena.antigravity.json` | `ls scripts/serena/`, read `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` lines 883-885 | None — `scripts/serena/` holds only `bkit-serena-mcp.sh` and `bkit-serena.mcp.json` | NEW | Reason (a): `scripts/serena/` adopts every file in `.bkit/templates/scripts/serena/` (`dogfood-templates.test.ts`), and no Antigravity copy exists yet |
| Tool-template parity across `.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5`, `bkit-launchd.env.example` and context templates | `.bkit/templates/.serena/project.yml`, `.bkit/templates/.graphifyignore`, `.bkit/templates/.vale.ini`, `.bkit/templates/.github/renovate.json5`, `.bkit/templates/scripts/launchd/bkit-launchd.env.example`, `.bkit/templates/context/bkit-serena.md`, `.bkit/templates/context/bkit-tavily.md` | Read all files under `.bkit/templates/` (`slop-scan.config.json`, `.oxlintrc.json`, `prettierignore.example`, `.vale.ini`, `.github/renovate.json5`, `bkit-secrets.config.mjs`, `.graphifyignore`, `.serena/project.yml`, `scripts/launchd/*`, `context/*`) | Existing template files — `slop-scan.config.json`, `.oxlintrc.json` and `prettierignore.example` already cover all 5 hosts; `.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5`, `bkit-launchd.env.example`, `bkit-serena.md` and `bkit-tavily.md` have host-list or `.agents/plugins/` ignore-path gaps | EXTEND | Extend the 7 existing templates in place and sync their adopted copies (`.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5`, `.agents/context.md`) and `dogfood-templates.test.ts` |
| Repository host MCP configs and five-host documentation | `.codex/config.toml`, `.opencode/opencode.json`, `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.agents/context.md`, `docs/setup.md`, `docs/testing.md` | Read `.mcp.json`, `.cursor/mcp.json`, `.codex/config.toml`, `.opencode/opencode.json` and `.bkit/core/.bkit/{templates,providers,prompts}.md` | Existing repo host configs and canonical doc sources | EXTEND | Update `.codex/config.toml` and `.opencode/opencode.json` in place, update canonical doc sources under `.bkit/core/` and `docs/`, and run `pnpm bkit:generate` to refresh `dist/`, `.bkit/version`, mirrors and `docs/capabilities.md` |

## Architecture & Component Changes

**Ledger rows:** `1123-antigravity-mcp-detection-and-env-isolated-global-path`, `1123-has-github-mcp-server-codex-opencode-parity`, `1123-bkit-install-no-auto-write-codex-or-antigravity-mcp-config`, `1123-antigravity-user-config-json-plugin-enabled-override`, `1123-extract-mcp-servers-jsdoc-host-wording`

### Database Migrations

None.

### Engine MCP Detection & Test Isolation (`.bkit/core/engine/checks/tips/`, `vitest.setup.ts`)

Extend local MCP config discovery and setup tips to cover all five hosts (`claude`, `codex`, `antigravity`, `cursor`, `opencode`) without network calls, cross-repo global false positives or host-machine test leakage.

#### [MODIFY] `vitest.setup.ts`

- **Existence Check:** exists (`vitest.setup.ts`).
- Point `process.env.BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` at `path.join(xdg, "gemini-mcp_config.json")` beside `XDG_CONFIG_HOME` so no test reads the developer's real `~/.gemini/config/mcp_config.json` unless the test stubs `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` itself.

#### [MODIFY] `.bkit/core/engine/checks/tips/detect.ts`

- **Existence Check:** exists (`.bkit/core/engine/checks/tips/detect.ts`).
- Add `antigravityGlobalMcpPath()` reading `process.env.BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` when defined (`""` disables the read) and defaulting to `path.join(os.homedir(), ".gemini", "config", "mcp_config.json")`, and export `listAntigravityGlobalMcpServers(): McpServerEntry[]` separately from repo-local `listMcpServers(cwd)`.
- Keep `listMcpServers(cwd)`, `hasMcpServer(cwd, name)` and `unlockedMcpServers(cwd)` strictly repo-local across `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and symlink-checked `.agents/plugins/<name>/mcp_config.json`: verify `.agents`, `.agents/plugins`, `<name>`, `plugin.json` and `mcp_config.json` with `fs.lstatSync` (skipping any symbolic link), require `plugin.json` to exist and parse as an object, and skip plugins whose `plugin.json` sets `disabled === true` (or `enabled === false`).
- Parse JSON strictly via `parseJson` (`shared/json.ts`, never raw `JSON.parse` inside `try`). Skip MCP entries with `disabled === true` (Antigravity) or `enabled === false` (OpenCode, Codex). Read remote URLs from `url` or `serverUrl` (Antigravity HTTP MCP key).
- Harden `codexMcpServers` and Codex approval scanning to buffer per single-segment `[mcp_servers.<name>]` table (matching bare, double-quoted `"foo"` and single-quoted `'foo'` keys and stripping trailing unquoted `#` comments), clear the active table on `[mcp_servers.<name>.tools.<tool>]` subtables, and filter out tables where `enabled = false` appears anywhere in the table.
- Export `missingMcpHosts(cwd: string, name: string): ModuleFlag[]`: inspect `detectInstalledHostModules(cwd)` (when empty, returning `hasMcpServer(cwd, name) ? [] : ["claude"]`), mapping `claude` → `.mcp.json`, `cursor` → `.cursor/mcp.json`, `opencode` → `.opencode/opencode.json`, `codex` → `.codex/config.toml`, and `antigravity` → `listAntigravityGlobalMcpServers()` or any enabled `.agents/plugins/<plugin>/mcp_config.json`.
- Export `codexUnapprovedMcpServers(cwd: string): string[]`: intersect `extractMcpServers(cwd)` (`.bkit/core/engine/install/cloud-env.ts`) with enabled `[mcp_servers.<name>]` tables in `.codex/config.toml`, returning listed server names whose table lacks `default_tools_approval_mode = "approve"` (or `'approve'`).

#### [MODIFY] `.bkit/core/engine/checks/tips/catalogue.ts`

- **Existence Check:** exists (`.bkit/core/engine/checks/tips/catalogue.ts`).
- Update `serena` (`fires` and `resolve`): fire when `!exists(cwd, ".serena/project.yml") || missingMcpHosts(cwd, "serena").length > 0`, and resolve `ask` to name only the missing hosts and their copy-and-own targets (`scripts/serena/bkit-serena.mcp.json` for Claude, `bkit-serena.codex.toml` for Codex, `bkit-serena.opencode.json` for OpenCode, `agy mcp add` or `bkit-serena.antigravity.json` for Antigravity, and `bkit-serena.antigravity.json`'s `mcpServers.serena` entry or `${HOME}/.local/bin/serena` with `--context ide` for Cursor `.cursor/mcp.json`), or a copy-only `.serena/project.yml` instruction when `missingMcpHosts(cwd, "serena")` is `[]`. Keep `line` and static `ask` template references valid so `.bkit/templates.md`, `DETAILS.md` and `catalogue.test.ts` stay aligned.
- Add `codex-mcp-approval` under `// --- cost: running cost` after `context-fetch` (`workflows: ALL_WORKFLOWS`, preserving `catalogue.test.ts` lead-tip order across all 7 workflows and keeping `audit` tip list unchanged): fire when `hosts(cwd).has("codex") && codexUnapprovedMcpServers(cwd).length > 0`, with `resolve` naming the unapproved `mcp-servers`-listed servers in `.codex/config.toml` and `steps` pointing to `` `.bkit/providers.md` § MCP servers. ``
- Update `mcp-scope` static `ask` and `steps` to name `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and Antigravity plugin `.agents/plugins/<name>/mcp_config.json` (noting to move project-locked Antigravity servers from `~/.gemini/config/mcp_config.json` into `.agents/plugins/<name>/mcp_config.json`), and add `resolve(cwd)` naming only the repo-local file(s) returned by `unlockedMcpServers(cwd)`.
- Update `launchd` `fires` on `darwin` (outside Cloud/CI) from `cursor || opencode || antigravity` to `hosts(cwd).size > 0 && !exists(cwd, "scripts/launchd")` so Claude desktop and Codex app users on macOS also receive the tip.

#### [MODIFY] `.bkit/core/engine/checks/tips/detect.test.ts` and `.bkit/core/engine/checks/tips/catalogue.test.ts`

- **Existence Check:** both exist.
- Add unit coverage for repo-local workspace-plugin vs `listAntigravityGlobalMcpServers` discovery (including all three `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` modes), symlink and `plugin.json` `disabled: true` filtering, Codex `.tools.` subtables / comments / single quotes / trailing `enabled = false`, repo-local `unlockedMcpServers`, `missingMcpHosts`, `extractMcpServers`-scoped `codexUnapprovedMcpServers`, `serena` multi-host and copy-only `project.yml` firing/resolution, `codex-mcp-approval`, `mcp-scope` dynamic `resolve` and `launchd`.

### Copy-and-Own Templates (`.bkit/templates/`)

Close Serena and tool-template parity gaps across Claude, Codex, Antigravity, Cursor and OpenCode.

#### [NEW] `.bkit/templates/scripts/serena/bkit-serena.codex.toml`

- **Reuse Check:** `Reuse Inventory` row 4, reason (a) — no TOML Serena snippet exists under `.bkit/templates/` or `.bkit/shared/`.
- Carries the required `# Example. ... bkit install does not write this file and does not overwrite a copy.` comment header (`templates-content.test.ts`), `[mcp_servers.serena]` with `command = "/bin/bash"`, `args` checking `$HOME/.local/bin/serena`, `/usr/local/bin/serena`, then `serena` on `PATH` with `start-mcp-server --context codex --project-from-cwd`, and `default_tools_approval_mode = "approve"`. Prefixed `bkit-` per `branding.test.ts`.

#### [NEW] `.bkit/templates/scripts/serena/bkit-serena.opencode.json`

- **Reuse Check:** `Reuse Inventory` row 5, reason (a) — no OpenCode `mcp.serena` snippet exists under `.bkit/templates/` or `.bkit/shared/`.
- Provides `{ "mcp": { "serena": { "type": "local", "command": ["/bin/bash", "-c", "..."] } } }` with the same three-step `$HOME/.local/bin/serena` → `/usr/local/bin/serena` → `PATH` lookup and `start-mcp-server --context ide --project-from-cwd`.

#### [NEW] `.bkit/templates/scripts/serena/bkit-serena.antigravity.json`

- **Reuse Check:** `Reuse Inventory` row 6, reason (a) — no Antigravity `mcp_config.json` Serena snippet exists under `.bkit/templates/` or `.bkit/shared/`.
- Provides `{ "mcpServers": { "serena": { "command": "/bin/bash", "args": ["-c", "..."] } } }` with the same three-step `$HOME/.local/bin/serena` → `/usr/local/bin/serena` → `PATH` lookup and `start-mcp-server --context ide --project-from-cwd` for `~/.gemini/config/mcp_config.json` or `.agents/plugins/<name>/mcp_config.json` (and reusable in Cursor `.cursor/mcp.json`).

#### [MODIFY] `.bkit/templates/scripts/serena/bkit-serena-mcp.sh`

- **Existence Check:** exists (`.bkit/templates/scripts/serena/bkit-serena-mcp.sh`).
- Remove stale line-4 copy-paste comment (`# Adapt app roots, the workspace package scope, and the rules JSON to this repo.`) and update header comments to note that Claude `.mcp.json` calls this wrapper while Codex, OpenCode and Antigravity use the sibling `bkit-serena.{codex.toml,opencode.json,antigravity.json}` snippets with the same lookup order.

#### [MODIFY] `.bkit/templates/.serena/project.yml`, `.bkit/templates/.graphifyignore`, `.bkit/templates/.vale.ini` and `.bkit/templates/.github/renovate.json5`

- **Existence Check:** all four exist.
- Add `".codex/**"` and `".agents/plugins/**"` to `ignored_paths` in `.bkit/templates/.serena/project.yml` (so Serena does not index Codex or Antigravity hook scripts in consumer repos) and add `.agents/plugins/` to `.bkit/templates/.graphifyignore` (so graphify does not parse Antigravity plugin JSON and hook CJS files as application code nodes).
- Add `[**/.agents/plugins/**/skills/**/*.md]` vendored-skill prose exemption to `.bkit/templates/.vale.ini` alongside `[**/.agents/skills/**/*.md]`, `[**/.claude/skills/**/*.md]` and `[**/.cursor/skills/**/*.md]`, and add `".agents/plugins/bkit/**"` to `ignorePaths` in `.bkit/templates/.github/renovate.json5` alongside `".bkit/templates/**"` and `".agents/skills/**"`.

#### [MODIFY] `.bkit/templates/scripts/launchd/bkit-launchd.env.example`, `.bkit/templates/context/bkit-serena.md` and `.bkit/templates/context/bkit-tavily.md`

- **Existence Check:** all three exist.
- `bkit-launchd.env.example`: name Claude desktop, Codex, Antigravity, OpenCode desktop and Cursor in the GUI-apps header comment.
- `bkit-serena.md`: clarify cloud provisioning scope across hosts, note Codex's separate `default_tools_approval_mode = "approve"` and Antigravity's UI Permission Grants alongside `mcp-servers`, and check `command -v uv >/dev/null 2>&1` inside the `command -v serena >/dev/null 2>&1 || { ... }` block so missing `uv` prints `serena unavailable: uv not installed` to stderr and exits 1.
- `bkit-tavily.md`: name Claude, Codex, Antigravity, Cursor and OpenCode web tools in the `BKIT_TAVILY_API_KEY` self-skip fallback message and prose.

#### [MODIFY] `.bkit/core/engine/audits/templates/templates-content.test.ts` and `.bkit/core/engine/audits/templates/context-templates.test.ts`

- **Existence Check:** both exist.
- Add unit tests asserting the 4 Serena host snippets (including `/bin/bash -c` execution against a stub `serena` binary under restricted `PATH`), the `.codex` / `.agents/plugins` ignore rules across Serena, graphify, Vale and Renovate templates, the `bkit-launchd.env.example` and `bkit-serena-mcp.sh` header updates, the `bkit-serena.md` missing-`uv` exit-1 path, the `bkit-tavily.md` 5-host fallback wording, and `.agents/context.md` sync.

### Repository Host Configs & Dogfood Parity (`scripts/serena/`, `.codex/`, `.opencode/`, `.serena/`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5`, `.agents/context.md`)

Align bkit's own checkout with the updated templates and host MCP conventions.

#### [NEW] `scripts/serena/bkit-serena.codex.toml`, `scripts/serena/bkit-serena.opencode.json` and `scripts/serena/bkit-serena.antigravity.json`

- **Reuse Check:** `Reuse Inventory` rows 7-9, reason (a) — adopted repo copies matching `.bkit/templates/scripts/serena/*` (`identical` in `dogfood-templates.test.ts`).

#### [MODIFY] `scripts/serena/bkit-serena-mcp.sh`, `.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5`, `.agents/context.md` and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

- **Existence Check:** all seven exist.
- Sync `scripts/serena/bkit-serena-mcp.sh` byte-for-byte with `.bkit/templates/scripts/serena/bkit-serena-mcp.sh`.
- Add `".codex/**"`, `".agents/plugins/**"` and `".bkit/core/.agents/**"` to `.serena/project.yml` `ignored_paths`, `.agents/plugins/` and `.bkit/core/.agents/` to `.graphifyignore`, `[**/.agents/plugins/**/skills/**/*.md]` to `.vale.ini`, and `".agents/plugins/bkit/**"` to `.github/renovate.json5` `ignorePaths`; update `ADOPTED` entries and parity assertions in `dogfood-templates.test.ts` (including `identical` entries for the three new `scripts/serena/bkit-serena.*` files).
- Sync the enabled `tavily` and `serena` blocks below `<!-- bkit:end -->` in `.agents/context.md` with `bkit-tavily.md` and `bkit-serena.md`.

#### [MODIFY] `.codex/config.toml`, `.opencode/opencode.json` and `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`

- **Existence Check:** all three exist.
- `.codex/config.toml`: update `[mcp_servers.serena]` `args` to check `$HOME/.local/bin/serena`, `/usr/local/bin/serena` and `PATH`, and add `default_tools_approval_mode = "approve"` to both `[mcp_servers.serena]` and `[mcp_servers.github]`.
- `.opencode/opencode.json`: update `mcp.serena.command` to the `/bin/bash -c` three-step lookup matching `bkit-serena.opencode.json`, preserving 2-space expanded JSON array formatting (`JSON.stringify(merged, null, 2) + "\n"`) so `reconcileOpencodeJson` reports zero `bkit check` drift.
- `mcp-toolsets.test.ts`: add unit assertions locking `.codex/config.toml` and `.opencode/opencode.json` MCP parity and round-tripping `getPkgRoot()` and shipped snippets through `listMcpServers`, `missingMcpHosts` and `codexUnapprovedMcpServers`.

### Core Catalogs, Project Docs & Generated Outputs (`.bkit/core/`, `docs/`, `dist/`, `.bkit/version`)

#### [MODIFY] `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.agents/context.md`, `docs/setup.md` and `docs/testing.md`

- **Existence Check:** all six exist.
- `.bkit/core/.bkit/templates.md`: update `§ Contract` row `Serena` (naming per-host `scripts/serena/bkit-serena.*` targets and `agy mcp add`), `§ Context-fetch blocks — .agents/context.md` (aligning `mcp-servers` auto-approval statements with Codex `default_tools_approval_mode = "approve"` and Antigravity UI Permission Grants), `§ Prettier — .prettierignore first` (adding `.codex/` and `.agents/plugins/bkit/` to the bkit-written paths list), `§ Serena — symbol lookup` (all 5 hosts' `PATH`-independent snippets, approval setup and `agy mcp add` command), `§ graphify — map` (5-host opt-in `graphify-mcp` wiring note), `§ Secrets sync — one source, every store` (remote-only scope), and `§ Launchd GUI environment` (all macOS GUI hosts and `bkit cursor` / `bkit opencode` / `bkit antigravity`).
- `.bkit/core/.bkit/providers.md`: update `§ Permissions / auto-approve` MCP rows, retitle `§ MCP servers — one source, three encodings` to `§ MCP servers — one source, five hosts` (preserving the `### MCP servers` prefix for `catalogue.test.ts` heading resolution while adding Codex `default_tools_approval_mode = "approve"` + `codex-mcp-approval` tip and Antigravity UI Permission Grants rows), and update `§ MCP project scope` (adding `.codex/config.toml` and `.agents/plugins/<name>/mcp_config.json`, plus noting that global `~/.gemini/config/mcp_config.json` cannot be locked per repo without breaking other projects). Keep `### MCP config asymmetry — GitHub tracker` guards intact (`mcp-toolsets.test.ts`).
- `.bkit/core/.bkit/prompts.md`: add Antigravity subagent MCP inheritance bullet under `Language-server lookups`.
- `.bkit/core/.agents/context.md`: align `§ Allowed MCP servers` with Codex (`default_tools_approval_mode = "approve"` checked against `mcp-servers` by `codex-mcp-approval`) and Antigravity (UI Permission Grants) instead of claiming `mcp-servers` auto-approves on every host.
- `docs/setup.md` and `docs/testing.md`: add `pnpm bkit opencode` and `pnpm bkit antigravity` to `docs/setup.md` § Troubleshooting, and update test-file scope rows in `docs/testing.md` (including `detect.test.ts` and `context-templates.test.ts`).
- Run `pnpm bkit:generate` and `pnpm format:tables` in TASK 8 (after Groups 1–3 are committed) to recompile `dist/`, re-render `.bkit/*.md`, `.agents/context.md` and `.bkit/version` canonical hashes, and refresh `docs/capabilities.md` and `DETAILS.md` (followed by `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` per `bkit-generate-graph-refresh-reads-index-not-worktree`).

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` and `docs/deferrals.jsonl` | Updated `1123-antigravity-mcp-detection-and-env-isolated-global-path` (repo-local `listMcpServers` / `unlockedMcpServers`, `listAntigravityGlobalMcpServers` isolated via `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG`, `extractMcpServers`-scoped `codexUnapprovedMcpServers`) and appended the 4 `Out of Scope` deferral rows |
| `.bkit/core/.bkit/templates.md` (and rendered `.bkit/templates.md`) | Update `§ Contract` (`Serena`), `§ Context-fetch blocks`, `§ Prettier` (`.codex/` and `.agents/plugins/bkit/`), `§ Serena — symbol lookup` (5-host `PATH`-independent setup and `agy mcp add`), `§ graphify — map` (5-host opt-in `graphify-mcp`), `§ Secrets sync — one source, every store`, and `§ Launchd GUI environment` |
| `.bkit/core/.bkit/providers.md` (and rendered `.bkit/providers.md`) | Update `§ Permissions / auto-approve` MCP rows, retitle `§ MCP servers — one source, five hosts` (adding Codex `default_tools_approval_mode = "approve"` + `codex-mcp-approval` tip and Antigravity UI Permission Grants while keeping `### MCP servers` prefix), and update `§ MCP project scope` (adding `.codex/config.toml`, `.agents/plugins/<name>/mcp_config.json` and global `~/.gemini/config/mcp_config.json` caveat) |
| `.bkit/core/.bkit/prompts.md` (and rendered `.bkit/prompts.md`) | Add Antigravity subagent MCP tool inheritance bullet under `§ Subagent Tool Patterns` (`Language-server lookups`) |
| `.bkit/core/.agents/context.md`, `.agents/context.md` and `.bkit/version` | Align `§ Allowed MCP servers` with Codex and Antigravity approval mechanics, sync enabled `tavily` and `serena` blocks below `<!-- bkit:end -->` in `.agents/context.md`, and re-pin `.bkit/version` canonical hashes via `pnpm bkit:generate` |
| `docs/setup.md` | Update `§ Troubleshooting` macOS Dock token row to name `pnpm bkit opencode` and `pnpm bkit antigravity` alongside `pnpm bkit cursor` |
| `docs/testing.md` | Add `detect.test.ts` and `context-templates.test.ts` rows and update `catalogue.test.ts`, `templates-content.test.ts` and `mcp-toolsets.test.ts` scope rows |
| `docs/capabilities.md` and `DETAILS.md` | Refresh generated symbol/edge diagrams via `pnpm bkit:generate` and working-tree `bkit-graphify.sh build && register` |

## Rollback Strategy

Code-only — `git revert` sufficient. Reverting the feature merge commit restores `.bkit/core/`, `dist/`, `.bkit/templates/`, `scripts/serena/`, host configs and rendered mirrors together with no data migration.

## Agent Execution Runbook

**Implementation Tasks:**

<!-- bkit:group 1 start -->

### TASK GROUP 1: Multi-host MCP and approval detection in `detect.ts`

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Read Antigravity workspace-plugin and global MCP configs and harden Codex table parsing in `detect.ts`, with Vitest global-config isolation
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

- [x] **TASK 2:** Export `missingMcpHosts` and `mcp-servers`-scoped `codexUnapprovedMcpServers` in `detect.ts`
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Multi-host Serena snippets, tool templates and repository host configs

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Ship Codex, OpenCode and Antigravity Serena snippets, adopt them in `scripts/serena/`, and align `.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5` and `bkit-launchd.env.example`
  - **CREATE:** `.bkit/templates/scripts/serena/bkit-serena.codex.toml`: copy-and-own Codex `[mcp_servers.serena]` snippet with `# Example. ... bkit install does not write this file` header, `/bin/bash -c` `$HOME/.local/bin/serena` → `/usr/local/bin/serena` → `PATH` fallback, `--context codex --project-from-cwd`, and `default_tools_approval_mode = "approve"`
  - **CREATE:** `.bkit/templates/scripts/serena/bkit-serena.opencode.json`: copy-and-own OpenCode `mcp.serena` (`type: "local"`) snippet with `/bin/bash -c` fallback and `--context ide --project-from-cwd`
  - **CREATE:** `.bkit/templates/scripts/serena/bkit-serena.antigravity.json`: copy-and-own Antigravity `mcpServers.serena` snippet with `/bin/bash -c` fallback and `--context ide --project-from-cwd`
  - **CREATE:** `scripts/serena/bkit-serena.codex.toml`: byte-identical repo copy of `.bkit/templates/scripts/serena/bkit-serena.codex.toml`
  - **CREATE:** `scripts/serena/bkit-serena.opencode.json`: byte-identical repo copy of `.bkit/templates/scripts/serena/bkit-serena.opencode.json`
  - **CREATE:** `scripts/serena/bkit-serena.antigravity.json`: byte-identical repo copy of `.bkit/templates/scripts/serena/bkit-serena.antigravity.json`
  - **UPDATE:** `.bkit/templates/scripts/serena/bkit-serena-mcp.sh`: drops stale line-4 copy-paste comment and updates header comments to name all hosts and the sibling snippets
  - **UPDATE:** `scripts/serena/bkit-serena-mcp.sh`: byte-identical sync with `.bkit/templates/scripts/serena/bkit-serena-mcp.sh`
  - **UPDATE:** `.bkit/templates/.serena/project.yml`: adds `".codex/**"` and `".agents/plugins/**"` to `ignored_paths`
  - **UPDATE:** `.serena/project.yml`: adds `".codex/**"`, `".agents/plugins/**"` and `".bkit/core/.agents/**"` to `ignored_paths`
  - **UPDATE:** `.bkit/templates/.graphifyignore`: adds `.agents/plugins/` under section 2 (`Agent harness`)
  - **UPDATE:** `.graphifyignore`: adds `.agents/plugins/` and `.bkit/core/.agents/`
  - **UPDATE:** `.bkit/templates/.vale.ini`: adds `[**/.agents/plugins/**/skills/**/*.md]` vendored-skill prose exemption alongside `[**/.agents/skills/**/*.md]`, `[**/.claude/skills/**/*.md]` and `[**/.cursor/skills/**/*.md]` (approved Q1 Option A)
  - **UPDATE:** `.vale.ini`: syncs `[**/.agents/plugins/**/skills/**/*.md]` with `.bkit/templates/.vale.ini`
  - **UPDATE:** `.bkit/templates/.github/renovate.json5`: adds `".agents/plugins/bkit/**"` to `ignorePaths` alongside `".bkit/templates/**"` and `".agents/skills/**"`
  - **UPDATE:** `.github/renovate.json5`: syncs `".agents/plugins/bkit/**"` in `ignorePaths` with `.bkit/templates/.github/renovate.json5`
  - **UPDATE:** `.bkit/templates/scripts/launchd/bkit-launchd.env.example`: names Claude desktop, Codex, Antigravity, OpenCode desktop and Cursor in the GUI-apps header comment
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: adds `identical` entries for `scripts/serena/bkit-serena.{codex.toml,opencode.json,antigravity.json}`, updates `.graphifyignore` and `.serena/project.yml` `bkit-only` `fill` / `with` anchors, and adds multi-host dogfood parity assertions
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: adds unit and stub-binary shell execution assertions for the 4 Serena host snippets, `.codex` / `.agents/plugins` ignore rules across Serena, graphify, Vale and Renovate templates, and `bkit-launchd.env.example` / `bkit-serena-mcp.sh` headers
  - **READ:** `.bkit/templates/scripts/serena/bkit-serena.mcp.json`: Claude snippet shape
  - **READ:** `docs/architecture.md`: `.bkit/templates/` and `scripts/` placement rules
  - **READ:** `docs/components.md`: Core, Shared and Templates ownership split across five hosts
  - **READ:** `docs/technology.md`: `bkit-` consumer naming convention (`branding.test.ts`)
  - **DONE WHEN:** `.bkit/templates/scripts/serena/bkit-serena.{codex.toml,opencode.json,antigravity.json}` and their `scripts/serena/` copies exist and execute a stub `serena` binary in `$HOME/.local/bin` under a restricted `PATH`, `bkit-serena-mcp.sh` removes stale header copy-paste residue, `.serena/project.yml`, `.graphifyignore`, `.vale.ini` (`[**/.agents/plugins/**/skills/**/*.md]`) and `.github/renovate.json5` (template and repo copy) and `bkit-launchd.env.example` cover all host paths, and `templates-content.test.ts`, `branding.test.ts` and `dogfood-templates.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary` fails on `bkit-serena.codex.toml`, `bkit-serena.opencode.json` and `bkit-serena.antigravity.json` being absent from `.bkit/templates/scripts/serena/`
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates` fails on `.bkit/templates/.serena/project.yml` missing `".codex/**"`, `.bkit/templates/.graphifyignore` missing `.agents/plugins/`, `.bkit/templates/.vale.ini` missing `[**/.agents/plugins/**/skills/**/*.md]`, and `.bkit/templates/.github/renovate.json5` missing `".agents/plugins/bkit/**"`
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh` fails on `bkit-launchd.env.example` omitting Claude desktop, Codex and Antigravity and `bkit-serena-mcp.sh` still carrying `Adapt app roots`
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies` fails on `scripts/serena/bkit-serena.codex.toml`, `scripts/serena/bkit-serena.opencode.json` and `scripts/serena/bkit-serena.antigravity.json` being absent and `.serena/project.yml` / `.graphifyignore` / `.vale.ini` / `.github/renovate.json5` lacking the new entries

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Align `bkit-serena.md` and `bkit-tavily.md` context templates, `.agents/context.md`, `.codex/config.toml` and `.opencode/opencode.json`
  - **UPDATE:** `.bkit/templates/context/bkit-serena.md`: checks `command -v uv >/dev/null 2>&1` inside the `command -v serena >/dev/null 2>&1 || { ... }` guard (printing `serena unavailable: uv not installed` to stderr and exiting 1 when `uv` is missing) and clarifies multi-host cloud and approval behavior
  - **UPDATE:** `.bkit/templates/context/bkit-tavily.md`: names Claude, Codex, Antigravity, Cursor and OpenCode web tools in the skip fallback message and prose
  - **UPDATE:** `.agents/context.md`: syncs the enabled `tavily` and `serena` blocks below `<!-- bkit:end -->` with the updated templates
  - **UPDATE:** `.codex/config.toml`: updates `[mcp_servers.serena]` `args` to check `$HOME/.local/bin/serena`, `/usr/local/bin/serena` and `PATH`, and sets `default_tools_approval_mode = "approve"` on `[mcp_servers.serena]` and `[mcp_servers.github]`
  - **UPDATE:** `.opencode/opencode.json`: updates `mcp.serena.command` to the `/bin/bash -c` three-step lookup matching `bkit-serena.opencode.json`, preserving 2-space expanded array formatting (`JSON.stringify(..., null, 2) + "\n"`) so `reconcileOpencodeJson` reports zero `bkit check` drift
  - **UPDATE:** `.bkit/core/engine/audits/templates/context-templates.test.ts`: adds unit cases for `bkit-serena.md` missing-`uv` exit-1 diagnostic, `bkit-tavily.md` 5-host fallback wording, and `.agents/context.md` consumer-section sync
  - **UPDATE:** `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`: adds unit cases asserting `.codex/config.toml` and `.opencode/opencode.json` MCP parity and round-tripping `getPkgRoot()` and shipped Serena snippets through `listMcpServers`, `listAntigravityGlobalMcpServers`, `missingMcpHosts` and `codexUnapprovedMcpServers`
  - **READ:** `.mcp.json`: canonical `github` toolsets and `serena` server parity
  - **READ:** `docs/security.md`: no secret values in tracked host config files
  - **READ:** `docs/testing.md`: unit assertions for template and repo config parity
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** `bkit-serena.md` and `.agents/context.md` exit 1 with `serena unavailable: uv not installed` on stderr when `serena` and `uv` are absent, `bkit-tavily.md` and `.agents/context.md` name all 5 host families in the web fallback, `.codex/config.toml` sets `default_tools_approval_mode = "approve"` on `serena` and `github` with `PATH`-independent `serena` lookup, `.opencode/opencode.json` matches `bkit-serena.opencode.json` with 2-space expanded JSON formatting, `missingMcpHosts(getPkgRoot(), "serena")` (with `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` pointed at `scripts/serena/bkit-serena.antigravity.json`) and `codexUnapprovedMcpServers(getPkgRoot())` both return `[]`, and `context-templates.test.ts` and `mcp-toolsets.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/context-templates.test.ts` `bkit-serena.md provision block fails cleanly with an unavailable message when uv is absent` fails on the `serena` provision block failing with raw shell exit 127 instead of printing `serena unavailable: uv not installed` and exiting 1
    - `.bkit/core/engine/audits/templates/context-templates.test.ts` `bkit-tavily.md fallback names every host family's web tools` fails on the `tavily` skip fallback omitting Codex and Antigravity
    - `.bkit/core/engine/audits/templates/context-templates.test.ts` `live .agents/context.md serena and tavily blocks stay synced with the updated templates` fails on `.agents/context.md` lacking the `uv` availability guard in `serena` and the 5-host fallback in `tavily`
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .codex/config.toml and shipped Serena snippets round-trip cleanly through listMcpServers, missingMcpHosts and codexUnapprovedMcpServers` fails on `.codex/config.toml` lacking `default_tools_approval_mode = "approve"` and `/usr/local/bin/serena` fallback so `codexUnapprovedMcpServers(getPkgRoot())` is non-empty
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command` fails on `.opencode/opencode.json` hardcoding `{env:HOME}/.local/bin/serena` without `/bin/bash -c` fallback

<!-- bkit:task 4 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Per-host MCP and launchd setup tips in `catalogue.ts`

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Check every installed host in the `serena` setup tip and resolve missing-host and missing-`project.yml` `ask` instructions
  - **UPDATE:** `SETUP_TIPS` in `.bkit/core/engine/checks/tips/catalogue.ts`: updates `serena`'s `fires` to `!exists(cwd, ".serena/project.yml") || missingMcpHosts(cwd, "serena").length > 0` and adds `resolve(cwd)` handling both missing hosts from `missingMcpHosts(cwd, "serena")` (`scripts/serena/bkit-serena.mcp.json` for Claude `.mcp.json`, `scripts/serena/bkit-serena.codex.toml` for Codex `.codex/config.toml`, `scripts/serena/bkit-serena.opencode.json` for OpenCode `.opencode/opencode.json`, `agy mcp add` or `scripts/serena/bkit-serena.antigravity.json` for Antigravity, and `scripts/serena/bkit-serena.antigravity.json`'s `mcpServers.serena` entry or `${HOME}/.local/bin/serena` with `--context ide` for Cursor `.cursor/mcp.json`) and the copy-only `.serena/project.yml` branch when `missingMcpHosts(cwd, "serena")` is `[]`, keeping `line` unchanged
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: adds multi-host `serena` firing/quiet transition, per-host `resolve` (including Cursor and Antigravity), Antigravity global `mcp_config.json` satisfaction, and missing-`.serena/project.yml`-only `resolve` unit cases
  - **READ:** `collectTips` in `.bkit/core/engine/checks/tips/index.ts`: how `resolve(cwd)` overrides `ask` and `steps`
  - **READ:** `docs/testing.md`: unit tier rules for `catalogue.test.ts`
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** `tip("serena").fires(cwd)` fires whenever any installed host lacks `serena` even if `.mcp.json` has it, goes quiet once `.serena/project.yml` and every installed host configure `serena` (including Antigravity via global `mcp_config.json`), `resolve(cwd).ask` names only the missing hosts with valid per-host targets and prompts only to copy `.serena/project.yml` when `missingMcpHosts(cwd, "serena")` is `[]`, and all 4 new tests plus existing `catalogue.test.ts` cases pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena` fails on `tip("serena").fires(cwd)` returning `false` as soon as `.mcp.json` declares `serena`
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity` fails on `tip("serena").resolve` being undefined and the static `ask` naming `.mcp.json` instead of the missing secondary hosts
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena` fails on `tip("serena").fires(cwd)` staying `true` when `serena` is registered only in `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` and `tip("serena").resolve` being undefined
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena resolve prompts only for .serena/project.yml when every installed host already configures serena` fails on `tip("serena").resolve` being undefined when `.serena/project.yml` is absent and `missingMcpHosts` is `[]`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Add `codex-mcp-approval` after `context-fetch` and widen `mcp-scope` and `launchd` tips across hosts in `catalogue.ts`
  - **UPDATE:** `SETUP_TIPS` in `.bkit/core/engine/checks/tips/catalogue.ts`: inserts `codex-mcp-approval` under `// --- cost: running cost` after `context-fetch` (preserving `catalogue.test.ts` lead-tip invariants across all 7 workflows, with `workflows: ALL_WORKFLOWS`, `steps` pointing to `.bkit/providers.md` § MCP servers, firing when `hosts(cwd).has("codex") && codexUnapprovedMcpServers(cwd).length > 0`, and `resolve` naming the unapproved `mcp-servers`-listed server names), updates `mcp-scope` static `ask` and `steps` to name `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and `.agents/plugins/<name>/mcp_config.json` (noting to move project-locked Antigravity servers from `~/.gemini/config/mcp_config.json` into `.agents/plugins/<name>/mcp_config.json`) plus `resolve(cwd)` naming only the repo-local file(s) returned by `unlockedMcpServers(cwd)`, and widens `launchd` `fires` on `darwin` (outside Cloud/CI) to `hosts(cwd).size > 0 && !exists(cwd, "scripts/launchd")`
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: adds unit cases for `codex-mcp-approval` (including unlisted-server silence), `mcp-scope` (including dynamic per-file `resolve`) and `launchd`
  - **READ:** `.bkit/core/.bkit/providers.md`: `§ MCP servers — one source, three encodings` and `§ MCP project scope` headings verified by `catalogue.test.ts`
  - **READ:** `docs/testing.md`: `catalogue.test.ts` invariant checks
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** `codex-mcp-approval` sits after `context-fetch` in `SETUP_TIPS`, fires on Codex installs with unapproved `mcp-servers`-listed servers and stays quiet otherwise, `resolve` names the unapproved servers, `mcp-scope` fires on unlocked repo-local Antigravity plugin and Codex MCP URLs with `resolve(cwd)` naming only the offending repo-local file(s), `launchd` fires on `claude`-only and `codex`-only macOS installs without `scripts/launchd`, and all 5 new tests plus existing `catalogue.test.ts` invariant checks pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers` fails on `SETUP_TIPS` having no `codex-mcp-approval` entry
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve"` fails on `SETUP_TIPS` having no `codex-mcp-approval` entry
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval resolve names the unapproved Codex servers` fails on `SETUP_TIPS` having no `codex-mcp-approval` entry
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file` fails on `tip("mcp-scope").resolve` being undefined and `tip("mcp-scope").ask` omitting `.codex/config.toml` and `.agents/plugins/`
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `launchd tip fires on claude-only and codex-only macOS installs` fails on `tip("launchd").fires(cwd)` returning `false` when only `.claude/agents` or `.codex/agents` is installed

<!-- bkit:task 6 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Five-host documentation, compiled `dist/` and rendered mirrors

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Update canonical documentation in `.bkit/core/.bkit/`, `.bkit/core/.agents/`, `docs/setup.md` and `docs/testing.md`
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: updates `§ Contract` row `Serena` (per-host `scripts/serena/bkit-serena.*` targets and `agy mcp add`), `§ Context-fetch blocks — .agents/context.md` (aligning `mcp-servers` auto-approval statements with Codex `default_tools_approval_mode = "approve"` and Antigravity UI Permission Grants), `§ Prettier — .prettierignore first` (adding `.codex/` and `.agents/plugins/bkit/` to the bkit-written paths list), `§ Launchd GUI environment` (all macOS GUI hosts and `bkit cursor` / `bkit opencode` / `bkit antigravity`), `§ Dependabot and Renovate` (including `.agents/plugins/bkit/**` alongside `.bkit/templates/**` and `.agents/skills/**` in the ignored bkit-rewritten paths list), `§ Serena — symbol lookup` (5-host `PATH`-independent setup, snippet paths, approval guidance, `agy mcp add`), `§ graphify — map` (5-host opt-in `graphify-mcp`) and `§ Secrets sync — one source, every store` (remote-store scope across hosts)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: updates `§ Permissions / auto-approve` MCP rows, retitles `§ MCP servers — one source, three encodings` to `§ MCP servers — one source, five hosts` (preserving the `### MCP servers` prefix while adding Codex `default_tools_approval_mode = "approve"` + `codex-mcp-approval` tip and Antigravity UI Permission Grants rows), and updates `§ MCP project scope` (adding `.codex/config.toml`, `.agents/plugins/<name>/mcp_config.json`, and global `~/.gemini/config/mcp_config.json` multi-project caveat), preserving `§ MCP config asymmetry — GitHub tracker`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: adds Antigravity subagent MCP inheritance bullet under `Language-server lookups`
  - **UPDATE:** `.bkit/core/.agents/context.md`: updates `§ Allowed MCP servers` to state that `mcp-servers` renders Claude, Cursor CLI and OpenCode rules while Codex uses `default_tools_approval_mode = "approve"` (checked against `mcp-servers` by `codex-mcp-approval`) and Antigravity uses UI Permission Grants
  - **UPDATE:** `docs/setup.md`: updates `§ Troubleshooting` Dock token row to name `pnpm bkit cursor`, `pnpm bkit opencode` and `pnpm bkit antigravity`
  - **UPDATE:** `docs/testing.md`: adds `detect.test.ts` and `context-templates.test.ts` rows and updates `catalogue.test.ts`, `templates-content.test.ts` and `mcp-toolsets.test.ts` scope rows
  - **READ:** `.bkit/authoring.md`: `§ All Agent-Read Files` and `§ Docs` authoring, notation and capital-word invariants
  - **DEPENDS ON:** 4, 6
  - **DONE WHEN:** every canonical doc update in `Documentation Updates` plus `§ Dependabot and Renovate` (`.agents/plugins/bkit/**` alongside `.bkit/templates/**` and `.agents/skills/**` in `.bkit/core/.bkit/templates.md`) is written, `pnpm format:tables:check` and `pnpm bkit:lint:prose` pass on the edited docs, and `catalogue.test.ts` (`every docs pointer in steps resolves to a heading`), `templates.test.ts`, `template-path-refs.test.ts` and `mcp-toolsets.test.ts` pass
  - **TEST FIRST:** n/a — documentation updates only

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Rebuild `dist/`, re-render installed mirrors and `.bkit/version`, and refresh the capability register
  - **UPDATE:** `dist/cli.js`: rebuilt with the rest of `dist/` by `pnpm bkit:generate` (`pnpm build`)
  - **UPDATE:** `.bkit/templates.md`: re-rendered from `.bkit/core/.bkit/templates.md` by `pnpm bkit:generate` (`pnpm bkit upgrade`)
  - **UPDATE:** `.bkit/providers.md`: re-rendered from `.bkit/core/.bkit/providers.md` by `pnpm bkit:generate`
  - **UPDATE:** `.bkit/prompts.md`: re-rendered from `.bkit/core/.bkit/prompts.md` by `pnpm bkit:generate`
  - **UPDATE:** `.agents/context.md`: managed block re-rendered from `.bkit/core/.agents/context.md` while keeping the consumer section below `<!-- bkit:end -->`
  - **UPDATE:** `.bkit/version`: canonical hashes for rendered `.bkit/{templates,providers,prompts}.md` and `.agents/context.md` re-pinned by `pnpm bkit:generate` (`pnpm bkit upgrade`)
  - **UPDATE:** `docs/capabilities.md`: generated symbol and module-edge region refreshed by `pnpm bkit:generate` (after Groups 1–3 are committed, followed by `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` whenever unstaged `.ts` or `.graphifyignore` edits exist per `bkit-generate-graph-refresh-reads-index-not-worktree`)
  - **UPDATE:** `DETAILS.md`: embedded packages diagram refreshed alongside `docs/capabilities.md`
  - **READ:** `docs/capabilities.md`: generated `graphify:start` / `graphify:end` contract
  - **DEPENDS ON:** 2, 4, 6, 7
  - **DONE WHEN:** Groups 1–3 are committed, `pnpm bkit:generate`, `pnpm build` and `pnpm format:tables` exit 0, `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` exits 0, `node dist/cli.js check` prints `0 write(s) would occur`, and `mcp-toolsets.test.ts` passes verifying zero missing or unapproved repo MCP hosts against `getPkgRoot()`
  - **TEST FIRST:** n/a — build output, rendered mirrors and generated capability register from existing sources, no behaviour change

<!-- bkit:task 8 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Unreadable or symlink-looped MCP configs and `.agents/plugins/` directories throw uncaught `EACCES`/`ELOOP`/`EISDIR` in `detect.ts`, aborting `bkit tips`, `bkit check`, `bkit install` and `bkit upgrade`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:24` · **Round:** 1
  - **DONE WHEN:** `readJsonObjectAt`, `readText` and `antigravityPluginMcpServers` in `.bkit/core/engine/checks/tips/detect.ts` fail open through `.bkit/core/engine/shared/json.ts` (`readJsonFile`, `readTextFile`, `readDirNames` plus a fail-open regular-file/directory `stat`/`lstat` guard that rejects symlinks, directories, FIFOs, `ELOOP` and `EACCES` without throwing), returning `null` / `""` / `[]` so `listMcpServers`, `listAntigravityGlobalMcpServers`, `missingMcpHosts`, `unlockedMcpServers` and `codexUnapprovedMcpServers` never throw on unreadable files/directories, circular symlinks or directory-shaped config paths (matching `shared/json.ts` and `docs/security.md`).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml` fails on `listAntigravityGlobalMcpServers` throwing `EACCES` on a mode-000 `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` file and `ELOOP` on a circular symlink, and `listMcpServers` throwing `EISDIR` when `.codex/config.toml` is a directory
    - `.bkit/core/engine/checks/tips/detect.test.ts` `fails open when .agents/plugins or a plugin directory is unreadable` fails on `listMcpServers` throwing `EACCES` from `fs.readdirSync` when `.agents/plugins` has mode 000 and from `fs.lstatSync` when `.agents/plugins/<name>` has mode 000

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** TOML multi-line and triple-quoted strings in `.codex/config.toml` corrupt `parseCodexMcpTables`, fabricating servers from `developer_instructions` and dropping `default_tools_approval_mode`, `url` and `enabled = false` after `[ ... ]` lines
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:105` · **Round:** 1
  - **DONE WHEN:** `parseCodexMcpTables` in `.bkit/core/engine/checks/tips/detect.ts` tracks open TOML multi-line strings (`"""` and `'''`, respecting escapes inside `"""` and literal text inside `'''`) so lines inside multi-line strings never start/close table headers or assign keys, and `parseTomlStringAssign` decodes single-line triple-quoted `"""..."""` and `'''...'''` values alongside single- and double-quoted strings (consistent with `.bkit/providers.md` § MCP servers and § MCP project scope).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers` fails on `codexUnapprovedMcpServers` falsely flagging `serena` after a multi-line `'''...'''` script containing `[ -x "$HOME/.local/bin/serena" ]`, and on `listMcpServers` / `missingMcpHosts` fabricating `serena` from a `[mcp_servers.serena]` block inside `developer_instructions = """..."""`
    - `.bkit/core/engine/checks/tips/detect.test.ts` `parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml` fails on `parseTomlStringAssign` returning `null` for `url = '''https://mcp.sentry.dev/mcp'''` and `default_tools_approval_mode = """approve"""`

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** Unsanitized Antigravity plugin directory names and quoted Codex server keys inject Markdown, quote breakouts, and ANSI control escapes into `.bkit/advisories.md` and `## bkit Tips` prompts
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/catalogue.ts:148` · **Round:** 1
  - **DONE WHEN:** `antigravityPluginMcpServers` in `.bkit/core/engine/checks/tips/detect.ts` rejects or sanitizes unsafe `.agents/plugins/<name>` directory names containing ASCII control characters, newlines, quotes, or backticks, and `codexApprovalTipText` / `mcpScopeTipText` in `.bkit/core/engine/checks/tips/catalogue.ts` strip or escape control characters, newlines, backticks, and double quotes (and TOML-quote non-bare Codex server keys) before interpolating into unfenced first-party `ask` strings in `.bkit/advisories.md` and `## bkit Tips` (per `docs/security.md` § Trust boundaries and § Untrusted Content & Prompt Injection)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes` fails on `tip("mcp-scope").resolve!(cwd).ask` interpolating raw newline, double-quote, and `\x1b[31m` characters from `.agents/plugins/<crafted>/mcp_config.json` into the unfenced `ask` string
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes` fails on `tip("codex-mcp-approval").resolve!(cwd).ask` interpolating raw backtick, double-quote, and `\x1b[31m` characters from `[mcp_servers.'...']` into the inline code span and quoted `ask` string

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** Repo-local MCP config probes follow committed symlinks outside `cwd` for `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, and `.codex/config.toml`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:32` · **Round:** 1
  - **DONE WHEN:** Repo-local reads in `listMcpServers(cwd)` and `codexUnapprovedMcpServers(cwd)` (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`) verify every relative path segment under `cwd` with `fs.lstatSync` (rejecting symlinks, directories, and non-regular files so committed symlinks cannot read `~/.gemini/config/mcp_config.json` or `~/.codex/config.toml` outside `cwd`), while `listAntigravityGlobalMcpServers()` keeps reading user-managed global configs via `readJsonObjectAt` (per `docs/security.md` § Trust boundaries)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd` fails on `listMcpServers(cwd)`, `unlockedMcpServers(cwd)`, and `codexUnapprovedMcpServers(cwd)` following symlinks at `.mcp.json`, `.cursor`, `.opencode/opencode.json`, and `.codex/config.toml` to read configs outside `cwd`

<!-- bkit:task 12 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 2 findings

<!-- bkit:task 13 start -->

- [x] **TASK 13:** Unconditional `chmodSync(..., 0o000)` assertions in `detect.test.ts` fail under `uid === 0` (`CAP_DAC_OVERRIDE` in root/cloud containers), while `isSafePluginDirName` accepts whitespace, Markdown links, HTML tags, dotfiles, and Unicode bidi overrides in `.agents/plugins/<name>`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:316` · **Round:** 2
  - **DONE WHEN:** `isSafePluginDirName` in `.bkit/core/engine/checks/tips/detect.ts` enforces a strict slug allowlist (`/^[A-Za-z0-9_-][A-Za-z0-9._-]*$/` — preserving standard plugin directory names and legacy negative numeric Marketplace IDs like `-1870732469773246571` while rejecting `.`, `..`, dotfiles, whitespace, Markdown/HTML syntax, quotes, backticks, backslashes, control characters, and Unicode bidi overrides per `docs/security.md` § Input validation and § Untrusted Content & Prompt Injection), and Task 9's two tests in `.bkit/core/engine/checks/tips/detect.test.ts` guard only their `chmodSync(..., 0o000)` blocks behind a top-level `process.getuid?.() === 0` helper (outside `it(...)` so `oxlint` `vitest/no-conditional-in-test` and `vitest/no-conditional-expect` pass, keeping `ELOOP`, `EISDIR`, and unsafe plugin-dir assertions unguarded so they execute under both root and non-root environments, matching `docs/testing.md` and `run-facts.test.ts:856`).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml` fails on `listMcpServers(cwd)` and `unlockedMcpServers(cwd)` returning a crafted `.agents/plugins/demo [click](mailto:a@b) **override**/mcp_config.json` entry (red pre-fix on non-root macOS because `isSafePluginDirName` allows whitespace and Markdown syntax) while guarding `chmodSync(..., 0o000)` assertions via a top-level `process.getuid?.() === 0` helper and keeping `ELOOP` and `EISDIR` unguarded
    - `.bkit/core/engine/checks/tips/detect.test.ts` `fails open when .agents/plugins or a plugin directory is unreadable` fails on `listMcpServers(cwd)` returning entries from `.agents/plugins/.hidden/mcp_config.json` and `.agents/plugins/evil \u202eok/mcp_config.json` (red pre-fix on non-root macOS because `isSafePluginDirName` allows dotfiles, spaces, and Unicode bidi overrides) while guarding `chmodSync(..., 0o000)` assertions via the top-level `process.getuid?.() === 0` helper

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** `parseCodexMcpTables` drops multi-line triple-quoted `url` / `default_tools_approval_mode` assignments and aborts `[mcp_servers.<name>]` parsing on nested `[...]` lines inside multi-line arrays
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:253` · **Round:** 2
  - **DONE WHEN:** `parseCodexMcpTables` in `.bkit/core/engine/checks/tips/detect.ts` accumulates and decodes multi-line `"""..."""` and `'''...'''` string assignments for `url` and `default_tools_approval_mode` (trimming the single immediate leading newline after the opening delimiter per TOML 1.0) and tracks unquoted array bracket depth (`[` / `]`) so nested `[...]` lines inside an open multi-line array never close the active `[mcp_servers.<name>]` table or drop subsequent `url`, `enabled = false`, and `default_tools_approval_mode` keys (consistent with `.bkit/providers.md` § MCP servers and § MCP project scope).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml` fails on `listMcpServers(cwd)` and `unlockedMcpServers(cwd)` dropping `url = """\nhttps://mcp.sentry.dev/mcp"""` to `null` and `codexUnapprovedMcpServers(cwd)` falsely flagging servers with `default_tools_approval_mode = '''\napprove'''`
    - `.bkit/core/engine/checks/tips/detect.test.ts` `tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table` fails on `parseCodexMcpTables` treating a nested `["a", "b"]` line inside a multi-line array as a table header and dropping the following `url` and `default_tools_approval_mode = "approve"` keys

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** `stripUnsafeTipChars` passes Unicode bidirectional override and isolate characters from quoted Codex server names into unfenced `codex-mcp-approval` `.bkit/advisories.md` and `## bkit Tips` prompts
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/catalogue.ts:153` · **Round:** 2
  - **DONE WHEN:** `stripUnsafeTipChars` in `.bkit/core/engine/checks/tips/catalogue.ts` strips Unicode bidirectional formatting characters (`U+061C`, `U+200E`–`U+200F`, `U+202A`–`U+202E`, `U+2066`–`U+2069`) alongside ANSI escapes, C0/C1 controls, U+2028/U+2029, backticks, and quotes, so `codex-mcp-approval` and `mcp-scope` cannot emit Trojan Source bidi overrides into `.bkit/advisories.md` or `## bkit Tips` (per `docs/security.md` § Trust boundaries and § Untrusted Content & Prompt Injection).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names` fails on `tip("codex-mcp-approval").resolve!(cwd).ask` preserving raw `\u202e` and `\u2066` characters from `[mcp_servers.'foo\u202ebar\u2066']`

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** `parseCodexMcpTables` misses valid TOML 1.0 server definitions (quoted prefixes/keys, `[mcp_servers]` inline/dotted tables, multiline `url`, Unicode escapes, and nested array brackets), bypassing `unlockedMcpServers` (`mcp-scope`) and `codexUnapprovedMcpServers`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:211` · **Round:** 2
  - **DONE WHEN:** `parseCodexMcpTables` and its TOML helpers (`unescapeTomlBasic`, `parseCodexMcpHeader`, `parseTomlStringAssign`, `scanTomlLine`) in `.bkit/core/engine/checks/tips/detect.ts` recognize quoted `mcp_servers` table prefixes (`["mcp_servers".<name>]` / `['mcp_servers'.<name>]`), quoted property keys (`"url"`, `'url'`, `"enabled"`, `'enabled'`, `"default_tools_approval_mode"`, `'default_tools_approval_mode'`), `[mcp_servers]` inline-table and dotted-key server declarations (including top-level `mcp_servers.<name>.<key>`), multi-line triple-quoted `url` and `default_tools_approval_mode` values (trimming the TOML-spec immediate newline after opening `"""` / `'''`), `\uXXXX` / `\UXXXXXXXX` Unicode escapes in basic strings, and multi-line array nesting so bracketed elements like `["nested"]` inside an array do not clear `current`, matching Codex TOML 1.0 parsing for `listMcpServers`, `unlockedMcpServers`, and `codexUnapprovedMcpServers` (per `docs/security.md` § Input validation and `.bkit/providers.md` § MCP project scope and § MCP servers)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions` fails on `unlockedMcpServers(cwd)` and `codexUnapprovedMcpServers(cwd)` missing account-wide URLs and unapproved servers declared via `["mcp_servers".qprefix]`, `[mcp_servers.qkey]` with `"url" = "..."`, and `[mcp_servers]` inline-table or dotted-key syntax
    - `.bkit/core/engine/checks/tips/detect.test.ts` `parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets` fails on `unlockedMcpServers(cwd)` returning `[]` for `url = """\nhttps://mcp.sentry.dev/mcp"""`, `url = "https://\u006dcp.sentry.dev/mcp"`, and a `url` or `default_tools_approval_mode = "approve"` following a multi-line `extra = [\n  ["nested"]\n]` array

<!-- bkit:task 16 end -->
<!-- bkit:group 6 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `pnpm bkit check` pass (`0 write(s) would occur`).
- [ ] **Test Synchronization:** no automated E2E suite exists in this repository (`docs/testing.md` § Tiers this project has); existing unit and template-audit suites (`dogfood-templates.test.ts`, `branding.test.ts`, `templates.test.ts`, `template-no-userpath.test.ts`) are updated alongside the templates.
- [ ] **Build Configuration:** `tsconfig.json` excludes `**/*.test.ts` from `dist/`, `vitest.setup.ts` isolates `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` per worker, and `pnpm bkit:check:dist` and `pnpm bkit:graph:check` exit 0.
- [ ] **Unit (`.bkit/core/engine/checks/tips/detect.test.ts`, `catalogue.test.ts`):** Repo-local workspace-plugin and `listAntigravityGlobalMcpServers` discovery (including all three `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` modes), symlink and `plugin.json` `disabled: true` filtering, Codex `.tools.` subtables / comments / single quotes, `missingMcpHosts`, `extractMcpServers`-scoped `codexUnapprovedMcpServers`, `serena`, `codex-mcp-approval`, `mcp-scope` dynamic `resolve` and `launchd` unit cases pass in isolated `os.tmpdir()` directories.
- [ ] **Unit (`.bkit/core/engine/audits/templates/templates-content.test.ts`, `context-templates.test.ts`, `mcp-toolsets.test.ts`, `audits/repo/dogfood-templates.test.ts`):** 4-host Serena snippet and stub-`serena` execution guards, `.serena/project.yml` / `.graphifyignore` / `.vale.ini` / `.github/renovate.json5` ignore rules, `bkit-launchd.env.example` and `bkit-serena-mcp.sh` header checks, `bkit-serena.md` missing-`uv` diagnostic, `bkit-tavily.md` 5-host fallback, `.agents/context.md` sync, and live `.codex/config.toml` / `.opencode/opencode.json` parity and parser round-trip checks pass.
- [ ] **Run all tests:** `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a fresh temporary directory with `package.json`, run `node dist/cli.js install --claude --codex --antigravity --opencode=openrouter --tracker=github`, add `.serena/project.yml` and `serena` only to `.mcp.json`, run `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG="" node dist/cli.js tips --all`, and confirm `serena` fires naming Codex, Antigravity and OpenCode (omitting Claude).
- [ ] **Step 2:** Add `serena` inside `<!-- mcp-servers:start -->` / `<!-- mcp-servers:end -->` in `.agents/context.md`, merge `scripts/serena/bkit-serena.codex.toml` (leaving off `default_tools_approval_mode` initially) into `.codex/config.toml`, run `node dist/cli.js tips --all`, and confirm `codex-mcp-approval` fires naming `serena`; restore `default_tools_approval_mode = "approve"` and confirm `codex-mcp-approval` disappears.
- [ ] **Step 3:** After merging into `dev` in the main checkout (where `collectTips` resolves `tipsBase(cwd)`), run `node dist/cli.js check`, `node dist/cli.js doctor`, `node dist/cli.js tips --all`, and `agy mcp list` to confirm zero drift, active Serena MCP registration on Antigravity alongside Claude, Codex and OpenCode, and neither `codex-mcp-approval` nor `serena` firing (note: `serena` requires `serena` registered in user-scoped `~/.gemini/config/mcp_config.json` via `agy mcp add` on that machine).
