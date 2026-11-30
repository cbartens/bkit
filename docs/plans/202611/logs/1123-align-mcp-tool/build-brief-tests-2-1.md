# Brief: group 2 — Multi-host Serena snippets, tool templates and repository host configs (tests)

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
- Group 2: Multi-host Serena snippets, tool templates and repository host configs — this group
  - TASK 3: Ship Codex, OpenCode and Antigravity Serena snippets, adopt them in `scripts/serena/`, and align `.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5` and `bkit-launchd.env.example` — open
  - TASK 4: Align `bkit-serena.md` and `bkit-tavily.md` context templates, `.agents/context.md`, `.codex/config.toml` and `.opencode/opencode.json` — open
- Group 3: Per-host MCP and launchd setup tips in `catalogue.ts` — next
  - TASK 5: Check every installed host in the `serena` setup tip and resolve missing-host and missing-`project.yml` `ask` instructions — open
  - TASK 6: Add `codex-mcp-approval` after `context-fetch` and widen `mcp-scope` and `launchd` tips across hosts in `catalogue.ts` — open
- Group 4: Five-host documentation, compiled `dist/` and rendered mirrors — later
  - TASK 7: Update canonical documentation in `.bkit/core/.bkit/`, `.bkit/core/.agents/`, `docs/setup.md` and `docs/testing.md` — open
  - TASK 8: Rebuild `dist/`, re-render installed mirrors and `.bkit/version`, and refresh the capability register — open

## The work

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Ship Codex, OpenCode and Antigravity Serena snippets, adopt them in `scripts/serena/`, and align `.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5` and `bkit-launchd.env.example`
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

- [ ] **TASK 4:** Align `bkit-serena.md` and `bkit-tavily.md` context templates, `.agents/context.md`, `.codex/config.toml` and `.opencode/opencode.json`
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

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Export `missingMcpHosts` and `mcp-servers`-scoped `codexUnapprovedMcpServers` in `detect.ts` — `.bkit/core/engine/checks/tips/detect.ts`, `.bkit/core/engine/checks/tips/detect.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `.bkit/templates/scripts/serena/` ships `PATH`-independent Serena snippets for Claude, Codex, OpenCode and Antigravity, executing `/bin/bash -c` against a stub `serena` binary under restricted `PATH` | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 3 |
| `.bkit/templates/.serena/project.yml`, `.graphifyignore`, `.vale.ini` and `.github/renovate.json5` exclude `.codex` and `.agents/plugins` harness paths | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 3 |
| `.bkit/templates/scripts/launchd/bkit-launchd.env.example` names all five macOS GUI hosts and `bkit-serena-mcp.sh` removes stale copy-paste header residue | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 3 |
| Adopted repository copies (`scripts/serena/bkit-serena.*`, `.serena/project.yml`, `.graphifyignore`, `.vale.ini`, `.github/renovate.json5`) stay in parity with `.bkit/templates/` | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 3 |
| `bkit-serena.md` provision block exits 1 with `serena unavailable: uv not installed` on stderr when `serena` and `uv` are both absent from `PATH` | Unit | `.bkit/core/engine/audits/templates/context-templates.test.ts` | 4 |
| `bkit-tavily.md` skip fallback names Claude, Codex, Antigravity, Cursor and OpenCode web tools | Unit | `.bkit/core/engine/audits/templates/context-templates.test.ts` | 4 |
| Live `.agents/context.md` consumer-section `serena` and `tavily` blocks carry the `uv` guard and 5-host web fallback matching the updated templates | Unit | `.bkit/core/engine/audits/templates/context-templates.test.ts` | 4 |
| Repository `.codex/config.toml` and shipped Serena snippets round-trip through `listMcpServers`, `missingMcpHosts` and `codexUnapprovedMcpServers` with zero missing or unapproved hosts | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 4 |
| Repository `.opencode/opencode.json` `mcp.serena` uses the `PATH`-independent `/bin/bash -c` fallback matching `bkit-serena.opencode.json` with 2-space expanded JSON formatting | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 4 |

## Deviations

Context for build:
- Starting local `dev` commit: `5a637ff83` (`docs/plans/202611/1123-align-mcp-tool-plan.md` is landed on `dev` and synced into `.worktrees/1123-align-mcp-tool`).
- Plan question `Q1` resolved: Option A is approved — add `[**/.agents/plugins/**/skills/**/*.md]` in `.vale.ini` and `.bkit/templates/.vale.ini` as planned in Group 2, Task 3.
- Optional polish in Task 7: when editing `.bkit/core/.bkit/templates.md`, also include `.agents/plugins/bkit/**` alongside `.bkit/templates/**, .agents/skills/**` in § Dependabot and Renovate (`templates.md:536`) if it fits cleanly.
- Stay strictly within the plan's scope.
