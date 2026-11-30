# Brief: group 3 — Per-host MCP and launchd setup tips in `catalogue.ts` (tests)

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
- Group 3: Per-host MCP and launchd setup tips in `catalogue.ts` — this group
  - TASK 5: Check every installed host in the `serena` setup tip and resolve missing-host and missing-`project.yml` `ask` instructions — open
  - TASK 6: Add `codex-mcp-approval` after `context-fetch` and widen `mcp-scope` and `launchd` tips across hosts in `catalogue.ts` — open
- Group 4: Five-host documentation, compiled `dist/` and rendered mirrors — next
  - TASK 7: Update canonical documentation in `.bkit/core/.bkit/`, `.bkit/core/.agents/`, `docs/setup.md` and `docs/testing.md` — open
  - TASK 8: Rebuild `dist/`, re-render installed mirrors and `.bkit/version`, and refresh the capability register — open

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Check every installed host in the `serena` setup tip and resolve missing-host and missing-`project.yml` `ask` instructions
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

- [ ] **TASK 6:** Add `codex-mcp-approval` after `context-fetch` and widen `mcp-scope` and `launchd` tips across hosts in `catalogue.ts`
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

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Export `missingMcpHosts` and `mcp-servers`-scoped `codexUnapprovedMcpServers` in `detect.ts` — `.bkit/core/engine/checks/tips/detect.ts`, `.bkit/core/engine/checks/tips/detect.test.ts`
- TASK 3 (group 2, done): Ship Codex, OpenCode and Antigravity Serena snippets, adopt them in `scripts/serena/`, and align `.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5` and `bkit-launchd.env.example` — `.bkit/templates/scripts/serena/bkit-serena.codex.toml`, `.bkit/templates/scripts/serena/bkit-serena.opencode.json`, `.bkit/templates/scripts/serena/bkit-serena.antigravity.json`, `scripts/serena/bkit-serena.codex.toml`, `scripts/serena/bkit-serena.opencode.json`, `scripts/serena/bkit-serena.antigravity.json`, `.bkit/templates/scripts/serena/bkit-serena-mcp.sh`, `scripts/serena/bkit-serena-mcp.sh`, `.bkit/templates/.serena/project.yml`, `.serena/project.yml`, `.bkit/templates/.graphifyignore`, `.graphifyignore`, `.bkit/templates/.vale.ini`, `.vale.ini`, `.bkit/templates/.github/renovate.json5`, `.github/renovate.json5`, `.bkit/templates/scripts/launchd/bkit-launchd.env.example`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, `.bkit/core/engine/audits/templates/templates-content.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `serena` tip fires when an installed secondary host (Codex, Antigravity, Cursor or OpenCode) lacks `serena` even when `.mcp.json` declares it, and stays quiet once every installed host configures `serena` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 5 |
| `serena` tip `resolve` names only the installed hosts still missing `serena` with valid per-host targets including Cursor and Antigravity | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 5 |
| `serena` tip on an Antigravity-only install resolves `agy mcp add` instructions and goes quiet once global `mcp_config.json` declares `serena` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 5 |
| `serena` tip `resolve` prompts only to copy `.serena/project.yml` when every installed host already configures `serena` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 5 |
| `codex-mcp-approval` tip fires on a Codex install with unapproved `mcp-servers` entries and stays quiet without Codex or for unlisted servers | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |
| `codex-mcp-approval` tip stays quiet when every listed enabled Codex MCP server sets `default_tools_approval_mode = "approve"` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |
| `codex-mcp-approval` tip `resolve` names the unapproved server names in `.codex/config.toml` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |
| `mcp-scope` tip fires on an unlocked remote URL in Antigravity workspace-plugin `mcp_config.json`, `ask` names all five repo-local MCP shapes, and `resolve` names only the offending file | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |
| `launchd` tip fires on `claude`-only and `codex`-only macOS installs when `scripts/launchd` is absent | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |

## Deviations

Context for build:
- Starting local `dev` commit: `5a637ff83` (`docs/plans/202611/1123-align-mcp-tool-plan.md` is landed on `dev` and synced into `.worktrees/1123-align-mcp-tool`).
- Plan question `Q1` resolved: Option A is approved — add `[**/.agents/plugins/**/skills/**/*.md]` in `.vale.ini` and `.bkit/templates/.vale.ini` as planned in Group 2, Task 3.
- Optional polish in Task 7: when editing `.bkit/core/.bkit/templates.md`, also include `.agents/plugins/bkit/**` alongside `.bkit/templates/**, .agents/skills/**` in § Dependabot and Renovate (`templates.md:536`) if it fits cleanly.
- Stay strictly within the plan's scope.
