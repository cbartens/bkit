# Brief: group 4 — Five-host documentation, compiled `dist/` and rendered mirrors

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
- Group 4: Five-host documentation, compiled `dist/` and rendered mirrors — this group
  - TASK 7: Update canonical documentation in `.bkit/core/.bkit/`, `.bkit/core/.agents/`, `docs/setup.md` and `docs/testing.md` — open
  - TASK 8: Rebuild `dist/`, re-render installed mirrors and `.bkit/version`, and refresh the capability register — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Update canonical documentation in `.bkit/core/.bkit/`, `.bkit/core/.agents/`, `docs/setup.md` and `docs/testing.md`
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

- [ ] **TASK 8:** Rebuild `dist/`, re-render installed mirrors and `.bkit/version`, and refresh the capability register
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

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Export `missingMcpHosts` and `mcp-servers`-scoped `codexUnapprovedMcpServers` in `detect.ts` — `.bkit/core/engine/checks/tips/detect.ts`, `.bkit/core/engine/checks/tips/detect.test.ts`
- TASK 4 (group 2, done): Align `bkit-serena.md` and `bkit-tavily.md` context templates, `.agents/context.md`, `.codex/config.toml` and `.opencode/opencode.json` — `.bkit/templates/context/bkit-serena.md`, `.bkit/templates/context/bkit-tavily.md`, `.agents/context.md`, `.codex/config.toml`, `.opencode/opencode.json`, `.bkit/core/engine/audits/templates/context-templates.test.ts`, `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`
- TASK 6 (group 3, done): Add `codex-mcp-approval` after `context-fetch` and widen `mcp-scope` and `launchd` tips across hosts in `catalogue.ts` — `.bkit/core/engine/checks/tips/catalogue.ts`, `.bkit/core/engine/checks/tips/catalogue.test.ts`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Repository host MCP configs and five-host documentation | `.codex/config.toml`, `.opencode/opencode.json`, `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.agents/context.md`, `docs/setup.md`, `docs/testing.md` | Read `.mcp.json`, `.cursor/mcp.json`, `.codex/config.toml`, `.opencode/opencode.json` and `.bkit/core/.bkit/{templates,providers,prompts}.md` | Existing repo host configs and canonical doc sources | EXTEND | Update `.codex/config.toml` and `.opencode/opencode.json` in place, update canonical doc sources under `.bkit/core/` and `docs/`, and run `pnpm bkit:generate` to refresh `dist/`, `.bkit/version`, mirrors and `docs/capabilities.md` |

Reuse Inventory rows left out: 0; Architecture entries left out: 4 — read them in docs/plans/202611/1123-align-mcp-tool-plan.md § Reuse Inventory and § Architecture & Component Changes.

## Deviations

Context for build:
- Starting local `dev` commit: `5a637ff83` (`docs/plans/202611/1123-align-mcp-tool-plan.md` is landed on `dev` and synced into `.worktrees/1123-align-mcp-tool`).
- Plan question `Q1` resolved: Option A is approved — add `[**/.agents/plugins/**/skills/**/*.md]` in `.vale.ini` and `.bkit/templates/.vale.ini` as planned in Group 2, Task 3.
- Optional polish in Task 7: when editing `.bkit/core/.bkit/templates.md`, also include `.agents/plugins/bkit/**` alongside `.bkit/templates/**, .agents/skills/**` in § Dependabot and Renovate (`templates.md:536`) if it fits cleanly.
- Stay strictly within the plan's scope.
