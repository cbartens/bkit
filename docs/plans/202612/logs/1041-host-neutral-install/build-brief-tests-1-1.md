# Brief: group 1 — Host-neutral MCP and drift checks (tests)

Plan: Host-neutral MCP and drift checks (#1041) Implementation Plan

## Why and what

### Context

**Workstreams:** `[]`. #1041 has no parent design, so this plan has no workstream dependencies.

#1041 is a bug: checks that every consumer needs, whatever host they install, read only Claude and Cursor files. Items 1 and 2 have landed: item 1 (`.bkit/.env.example` in core) in `13169d1c8`, and item 2 (tracker advisories gated on any installed host) through #1121. The owner split the rest on 2026-12-18 and revised it on 2026-12-19. This plan covers items 3 to 6, which are check-side fixes with no dependency on other open work:

<!-- prettier-ignore -->
| Item | Where (on `775c9453e`) | What is wrong now |
| --- | --- | --- |
| 3 | `hasGithubMcpServer` in `.bkit/core/engine/checks/after/auth.ts:37-49` | Reads only `.mcp.json` and `.cursor/mcp.json`. With OpenCode, Codex or Antigravity only, the `BKIT_GH_TOKEN` advisory never fires, and the `gh-mcp` tip (`.bkit/core/engine/checks/tips/catalogue.ts:377-391`) reports "no github server" even when the host has one. |
| 4 | `detectProjectsToolset` in `.bkit/core/engine/checks/after/github.ts:166-179` | Reads only root `.mcp.json`, so the board-sync check can never see a missing `projects` toolset in Cursor, OpenCode, Codex or Antigravity config. |
| 5 | The JSON drift loop in `runPreflight`, `.bkit/core/engine/checks/before/index.ts:123-126` | Covers only `.claude/settings.json` and `.cursor/hooks.json`. `bkit check` already exits 1 on drift in `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json` and `.agents/plugins/bkit/plugin.json` (it counts the repair write), but never says which keys are missing. |
| 6 | `MARKERED_TEXT_DRIFT_PATHS` in `.bkit/core/engine/checks/before/files.ts:268-272` | Lists `AGENTS.md`, `CLAUDE.md` and `.gitignore`, not `GEMINI.md`, the Antigravity twin of `CLAUDE.md`. |

- Item 7 (the session-start tracker guard for Codex, OpenCode and Antigravity) was dropped by the owner on 2026-12-19 as a verified host boundary. `.bkit/core/.bkit/cloud.md` § Session guard per tracker already documents it, so nothing is built.
- Item 8 (writing a tracker MCP server on install for Codex, and a verified Antigravity entry) waits on #1282, which is still open. See `Out of Scope`.
- Commit `b6cd640a3` on the unlanded local branch `feat/1041-host-neutral-core` holds an earlier fix for items 2 to 7. It is reference only: `dev` has since gained Codex and Antigravity parsing in `listMcpServers` and the #1121 gating, so this plan rebuilds on `dev`.
- Task 1 also covers the detection half of the open deferral `1123-has-github-mcp-server-codex-opencode-parity`.
- Task 3 also fixes the `tracker-setup-github` action text, which names only `.mcp.json` and `.cursor/mcp.json` (owner answer to Q5, 2026-12-19).

**Related Issues:**

- #843 — Friction triage (OPEN) — https://github.com/cbartens/bkit/issues/843
- #751 — Area: Installation and upgrades (OPEN) — https://github.com/cbartens/bkit/issues/751
- #1094 — Manage: v6.4 milestone (OPEN) — https://github.com/cbartens/bkit/issues/1094
- #1121 — Enable tracker advisories and diagnostics for Antigravity (CLOSED) — https://github.com/cbartens/bkit/issues/1121
- #1282 — Ship aligned smooth-run host settings across all five hosts (OPEN) — https://github.com/cbartens/bkit/issues/1282
- #1283 — Feature: Close host parity gaps and gate them pre-release (OPEN) — https://github.com/cbartens/bkit/issues/1283
- #543 — Show unconfigured setup and adoption tips at workflow close (OPEN) — https://github.com/cbartens/bkit/issues/543
- #1045 — Close per-host gaps in MCP template tips and docs (CLOSED) — https://github.com/cbartens/bkit/issues/1045
- #613 — Drift check should accept extra toolsets in the tracker entry (CLOSED) — https://github.com/cbartens/bkit/issues/613
- #1170 — Load the rules file through each host instead of a read reminder (CLOSED) — https://github.com/cbartens/bkit/issues/1170
- #534 — Support for Google Antigravity (CLOSED) — https://github.com/cbartens/bkit/issues/534
- #137 — GitHub project transitions in workflows not working (CLOSED) — https://github.com/cbartens/bkit/issues/137

---

### Narrative

A consumer who installed bkit for any host (Claude, Cursor, OpenCode, Codex or Antigravity) runs `bkit check` or `bkit doctor` and gets the same GitHub-token, board-sync and drift findings a Claude user gets, each naming the host file at fault.

### Success Criteria

1. With a `github` MCP server only in `.opencode/opencode.json` or `.codex/config.toml`, an unset `BKIT_GH_TOKEN` raises `gh-mcp-token-unset-shell`.
2. With a board URL set, a `github` server whose `X-MCP-Toolsets` lacks `projects` in any host's MCP config raises `github-project-board-sync-unconfigured`, naming that file.
3. Bkit content missing from `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json` or `.agents/plugins/bkit/plugin.json` raises `tier2-json-drift`, naming the file and the missing keys.
4. A `GEMINI.md` managed block missing a template line raises `tier2-text-drift`, naming `GEMINI.md`.
5. A clean install for any host raises no `tier2-json-drift` or `tier2-text-drift` finding, and `bkit check` exits 0.

### Out of Scope

#1041 has no `Out of Scope` section of its own. The first four rows come from the owner's 2026-12-18 split and 2026-12-19 revision on #1041, and from the issue's "Not defects, worth tidying (lower priority)" list. The last three come from the plan reviews.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Item 8: write the tracker MCP server on install for Codex (`.codex/config.toml`), and verify whether Antigravity's `mcp_config.json` expands `${BKIT_GH_TOKEN}` in Streamable HTTP headers before writing an entry | `Exempt`: the owner's 2026-12-18 answer places it after #1282, which first ships `.codex/config.toml`; items 3 to 6 work without it | Deferral `1041-codex-antigravity-tracker-mcp-install` (`hard-blocked` on #1282); re-plan under #1041 after #1282 lands (Q2) |
| Item 7: ship `bkit-preflight.sh` to Codex, OpenCode and Antigravity | `Exempt`: dropped by the owner on 2026-12-19 as a verified cloud and hook boundary; nothing is built | Documented in `.bkit/core/.bkit/cloud.md` § Session guard per tracker and `.bkit/core/.bkit/providers.md`; the Codex Cloud part stays on deferral `719-codex-cloud-session-start-guard` |
| Move `reconcileMcpJson` / `buildMcpJson` out of `install/modules/claude.ts` into a host-neutral module | `Exempt`: a refactor with no consumer-visible change, listed by the issue as lower-priority tidying; the owner defined this change as items 3 to 6 (Q3) | Deferral `1041-tracker-mcp-helpers-live-in-claude-module`; fits the item 8 plan, which writes MCP config for more hosts |
| Route `setConsumerBkitField` in `install/modules/cloud.ts` through the shared `package.json` writer | `Exempt`: a refactor with no consumer-visible change, listed by the issue as lower-priority tidying (Q3) | Deferral `1041-cloud-consumer-bkit-field-write-duplicated` |
| Read the user-global `~/.gemini/config/mcp_config.json` for the board-sync toolset check when Antigravity is installed, as `missingMcpHosts` already does | `Exempt`: the documented Antigravity setup (`agy mcp add`, `.bkit/core/.bkit/providers.md:633-645`) writes the header there, but which Antigravity config bkit reads and writes is the item 8 decision | Deferral `1041-board-sync-toolset-reads-no-antigravity-global-config`; the item 8 re-plan |
| `.bkit/core/.bkit/trackers.md:260` names `~/.gemini/config/mcp_config.json` as where the Antigravity board-sync header lives, while the checks read only repo-local plugin config | `Exempt`: item 8 decides where bkit writes the Antigravity entry, and this line follows that decision | Deferral `1041-trackers-md-antigravity-board-sync-header-global-path`; the item 8 plan |
| Gate every JSON drift path (`.claude/settings.json`, `.cursor/hooks.json`, `.codex/hooks.json`) on the host bkit installed, so a consumer-owned hook file gets no `tier2-json-drift` | `Exempt`: the two existing paths are ungated today, and gating all of them changes a check #1041 does not name | Deferral `1041-json-drift-paths-not-gated-on-installed-host`; a separate drift-check change |

The regression review also listed "the `CLAUDE.md` text-drift check is a no-op, because `.bkit/shared/CLAUDE.md` has no `bkit:start` markers". The plan does not carry it: `.bkit/shared/CLAUDE.md:3` and `:15` hold `<!-- bkit:start -->` and `<!-- bkit:end -->`, and `findTemplateSource` (`shared/package-roots.ts:150`) resolves `CLAUDE.md` to that file, so the check runs. No deferral row is written.

### Sensitive-file changes

**Sensitive-file changes:** Under `Sensitive files` ("files controlling checks … when unsure, treat the file as sensitive"), the plan treats the four `bkit check` / `bkit doctor` detector files as sensitive. The owner approved these four changes on 2026-12-19. Each change widens what the check reads or corrects its text; none skips, softens or removes a finding.

## Where it fits

- Group 1: Host-neutral MCP and drift checks — this group
  - TASK 1: Count a `github` MCP server from the Claude, Cursor, OpenCode and Codex repo-local configs for the token advisory and the `gh-mcp` tip (item 3) — open
  - TASK 2: Read one named request header from every host's MCP config — open
  - TASK 3: Judge the `projects` toolset across every host and name the file at fault (item 4), and name each host's MCP config in the `tracker-setup-github` action (Q5) — open
  - TASK 4: Explain drift in the Codex and Antigravity hook files, `plugin.json` and `GEMINI.md` (items 5 and 6) — open
  - TASK 5: Rebuild `dist/`, re-render the doc mirror and dogfood on a fresh consumer — no tests to write (code step still open)

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Count a `github` MCP server from the Claude, Cursor, OpenCode and Codex repo-local configs for the token advisory and the `gh-mcp` tip (item 3)
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs and § Before You Save, before rewriting the tip text and the `install.md` row
  - **READ:** `listMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: the five repo-local sources, disabled entries and plugins skipped, each entry's `file`
  - **READ:** `.bkit/core/.bkit/providers.md`: the Antigravity MCP paragraph (line 637), why plugin config does not expand `${BKIT_GH_TOKEN}`
  - **READ:** `.bkit/core/engine/commands/install/check.integration.test.ts`: `runBkit`, `combinedOutput` and the temp-consumer setup to reuse
  - **UPDATE:** `hasGithubMcpServer` in `.bkit/core/engine/checks/after/auth.ts`: returns true when `listMcpServers(cwd)` holds a `github` entry whose `file` is not under `.agents/plugins/`; the JSDoc names the hosts it counts, says an Antigravity plugin server is skipped because plugin config does not expand `${BKIT_GH_TOKEN}`, and says disabled entries do not count; drop the `readJsonFile` import if nothing else uses it
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.ts`: the `gh-mcp` tip's `ask` and `steps` name the Claude, Cursor, OpenCode and Codex MCP configs (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`) instead of `.mcp.json` / `.cursor/mcp.json`
  - **UPDATE:** `.bkit/core/engine/checks/after/auth.test.ts`: new cases in `describe("hasGithubMcpServer")`
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: a new `gh-mcp` tip case that asserts both `fires` and the `steps` text
  - **UPDATE:** `.bkit/core/engine/commands/install/check.integration.test.ts`: a new `describe("#1041 — host-neutral MCP and drift checks")`; its token case spawns `bkit check` with `CI` and `BKIT_GH_TOKEN` removed from the child env, because `detectGhMcpToken` stays silent when `CI` is set
  - **UPDATE:** `.bkit/core/.bkit/install.md`: the `gh-mcp-token-unset-shell` / `gh-mcp-token-empty-shell` row says the `github` server may sit in the Claude, Cursor, OpenCode or Codex repo-local MCP config, that an Antigravity plugin server does not count, and that a disabled entry does not count
  - **DONE WHEN:** the five tests below pass; `auth.test.ts` `hasGithubMcpServer > returns false for a github server only in an Antigravity plugin` (an enabled `.agents/plugins/<name>/mcp_config.json` holding `github`) passes; `auth.test.ts` `hasGithubMcpServer > returns false when github is only in the user-global Antigravity config` (with `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` pointing at a temp file holding `github`) passes; the existing `auth.test.ts`, `catalogue.test.ts` and `checks/after/index.test.ts` cases pass unchanged; the `gh-mcp-token-unset-shell` row of `.bkit/core/.bkit/install.md` names `.opencode/opencode.json` and `.codex/config.toml` (`grep -n 'gh-mcp-token-unset-shell' .bkit/core/.bkit/install.md`); `pnpm typecheck` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/auth.test.ts` `hasGithubMcpServer > returns true for a github server only in .opencode/opencode.json` fails on an OpenCode-only server reading as not configured
    - `.bkit/core/engine/checks/after/auth.test.ts` `hasGithubMcpServer > returns true for a github server only in .codex/config.toml` fails on a Codex-only `[mcp_servers.github]` table reading as not configured
    - `.bkit/core/engine/checks/after/auth.test.ts` `hasGithubMcpServer > returns false when the only github entry is disabled` fails on a `.mcp.json` `github` entry with `disabled: true` still counting
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `gh-mcp tip stays quiet for an OpenCode-only github server with the token set` fails on the tip firing because the OpenCode server is not seen, or on its `steps` text naming only `.mcp.json` / `.cursor/mcp.json` instead of `.opencode/opencode.json` and `.codex/config.toml`
    - `.bkit/core/engine/commands/install/check.integration.test.ts` `#1041 — host-neutral MCP and drift checks > opencode-only github install with BKIT_GH_TOKEN unset reports gh-mcp-token-unset-shell` fails on the `bkit check` output lacking "gh-mcp-token-unset-shell"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Read one named request header from every host's MCP config
  - **READ:** `docs/security.md`: § Secrets → § Credential surfaces (header tables can hold bearer tokens)
  - **READ:** `docs/architecture.md`: § Install Lifecycle (Three Phases) (where `checks/tips/detect.ts` sits)
  - **READ:** `listMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: the source list the new reader shares
  - **READ:** `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`: the exact `listMcpServers` assertion that must not change
  - **UPDATE:** `CodexMcpTable` in `.bkit/core/engine/checks/tips/detect.ts`: gains `headers: Record<string, string>`
  - **UPDATE:** `applyMcpAssignment` in `.bkit/core/engine/checks/tips/detect.ts`: keeps string values assigned at `mcp_servers.<name>.http_headers.<header>`, from the inline `http_headers = { "X-MCP-Toolsets" = "…" }` form, without calling `getOrCreateMcpTable` for a header path
  - **UPDATE:** `parseCodexMcpTables` in `.bkit/core/engine/checks/tips/detect.ts`: routes a `[mcp_servers.<name>.http_headers]` sub-table with a quoted key to the same `headers` map, and attaches headers only to a name that has its own `[mcp_servers.<name>]` table, so a header-only sub-table creates no server entry
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.ts`: adds the export `listMcpServerHeaders(cwd: string, name: string, header: string): Array<{ file: string; value: string }>` beside `listMcpServers`, one entry per host config whose active `name` server sets `header` to a string, over the same sources as `listMcpServers` (the source list named once and shared), skipping disabled entries, disabled plugins and the user-global Antigravity config, and returning no other header
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.test.ts`: a new `describe("listMcpServerHeaders")`
  - **DONE WHEN:** the six tests below pass; `detect.test.ts` `listMcpServerHeaders > returns only the named header, never an Authorization value` passes; `detect.test.ts` `listMcpServerHeaders > skips a malformed JSON or TOML config without throwing` passes; `detect.test.ts` `listMcpServerHeaders > a Codex http_headers table adds no server and leaves codexUnapprovedMcpServers and missingMcpHosts unchanged` passes, covering both a `[mcp_servers.github]` table that gains `http_headers` and a header-only `[mcp_servers.x.http_headers]` sub-table; the existing `detect.test.ts` `listMcpServers` cases and `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` pass with no assertion edited; `McpServerEntry` is unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads the header from .cursor/mcp.json` fails on the Cursor header not being returned
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads the header from .opencode/opencode.json` fails on the OpenCode `mcp.github.headers` value not being returned
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads an inline Codex http_headers table` fails on the Codex inline header not being returned
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads a Codex http_headers sub-table` fails on the `[mcp_servers.github.http_headers]` value not being returned
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads an enabled Antigravity plugin and skips a disabled one` fails on the enabled plugin's header missing, or the disabled plugin's header being returned
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > skips disabled JSON and TOML entries` fails on a header from an `enabled: false` or `disabled: true` entry being returned

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Judge the `projects` toolset across every host and name the file at fault (item 4), and name each host's MCP config in the `tracker-setup-github` action (Q5)
  - **READ:** `docs/testing.md`: § Test first
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs and § Before You Save, before rewriting the advisory text and the `install.md` row
  - **READ:** `parseToolsets` in `.bkit/core/engine/install/write.ts`: the toolset split
  - **READ:** `MCP_TOOLSETS_HEADER` in `.bkit/core/engine/install/write.ts`: the header name
  - **READ:** `.bkit/core/engine/checks/after/github.test.ts`: `describe("detectProjectsToolset")` and `describe("installed-host gating for Antigravity, Codex, and OpenCode")`, which stay valid
  - **READ:** `.bkit/core/.bkit/providers.md`: the GitHub MCP config table and the Antigravity paragraph (lines 630-645), the per-host files the `tracker-setup-github` action names
  - **UPDATE:** `detectProjectsToolset` in `.bkit/core/engine/checks/after/github.ts`: reads `listMcpServerHeaders(cwd, "github", MCP_TOOLSETS_HEADER)`; `missing` when any header omits `projects`, `present` when one or more headers are found and all list it, `unknown` when none is found; the JSDoc drops "Scoped to root `.mcp.json` only"
  - **UPDATE:** `buildGithubProjectAdvisory` in `.bkit/core/engine/checks/after/github.ts`: keeps the `toolsetOk` rule; the missing phrase names each file whose `X-MCP-Toolsets` omits `projects` and keeps the substring "`projects` toolset is missing" that `github.test.ts:771` and `:844` assert; action step 2 names every host's MCP config with the Codex `http_headers` form inline (`Advisories self-contained`); the JSDoc's "only `--claude` writes root `.mcp.json`" line is rewritten to the current rule
  - **UPDATE:** `buildTrackerSetupAdvisory` in `.bkit/core/engine/checks/after/github.ts`: the last sentence of the `tracker-setup-github` action names `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) and, for Antigravity, `agy mcp add` writing `~/.gemini/config/mcp_config.json`, instead of "`.mcp.json` and `.cursor/mcp.json`"
  - **UPDATE:** `.bkit/core/engine/checks/after/github.test.ts`: new `detectProjectsToolset` and advisory cases, and a new `describe("buildTrackerSetupAdvisory")` case for the `tracker-setup-github` action
  - **UPDATE:** `.bkit/core/engine/commands/install/check.integration.test.ts`: a board-sync case in `describe("#1041 — host-neutral MCP and drift checks")`
  - **UPDATE:** `.bkit/core/.bkit/install.md`: the `github-project-board-sync-unconfigured` row replaces "`.mcp.json` lacks the `projects` toolset when Claude is installed" with any host's MCP config lacking it, named in the advisory, keeps the Claude-only rule for a config with no header, and says the check reads repo-local configs only, not `~/.gemini/config/mcp_config.json`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** the eight tests below pass; the existing `github.test.ts` cases, including `buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json` and `installed-host gating for Antigravity, Codex, and OpenCode > buildTrackerSetupAdvisory fires for antigravity-only install`, pass unchanged; the `tracker-setup-github` action in `.bkit/core/engine/checks/after/github.ts` no longer contains "configured in `.mcp.json` and `.cursor/mcp.json`" (`grep -n 'configured in .\.mcp\.json. and' .bkit/core/engine/checks/after/github.ts` prints nothing); the clean half of the integration case (no advisory on a fresh `--cursor --tracker=github` install with a board URL) passes; the `github-project-board-sync-unconfigured` row of `.bkit/core/.bkit/install.md` names `.opencode/opencode.json` and `.codex/config.toml` (`grep -n 'github-project-board-sync-unconfigured' .bkit/core/.bkit/install.md`).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `detectProjectsToolset > is missing when only .cursor/mcp.json omits projects` fails on the toolset reading `unknown`
    - `.bkit/core/engine/checks/after/github.test.ts` `detectProjectsToolset > is present when only .opencode/opencode.json lists projects` fails on the toolset reading `unknown`
    - `.bkit/core/engine/checks/after/github.test.ts` `detectProjectsToolset > is missing when .mcp.json lists projects and .cursor/mcp.json does not` fails on the toolset reading `present`
    - `.bkit/core/engine/checks/after/github.test.ts` `detectProjectsToolset > is missing when Codex http_headers omit projects` fails on the toolset reading `unknown`
    - `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory > names .cursor/mcp.json on a cursor-only install whose header lacks projects` fails on no advisory being returned
    - `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory > action names every host's MCP config` fails on the action naming only the root `.mcp.json`
    - `.bkit/core/engine/checks/after/github.test.ts` `buildTrackerSetupAdvisory > tracker-setup-github action names every host's MCP config` fails on the action naming only `.mcp.json` and `.cursor/mcp.json`, lacking ".opencode/opencode.json"
    - `.bkit/core/engine/commands/install/check.integration.test.ts` `#1041 — host-neutral MCP and drift checks > cursor-only board install without the projects toolset names .cursor/mcp.json` fails on the `bkit check` output lacking "github-project-board-sync-unconfigured"

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Explain drift in the Codex and Antigravity hook files, `plugin.json` and `GEMINI.md` (items 5 and 6)
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **READ:** `detectTier2JsonDrift` in `.bkit/core/engine/checks/before/files.ts`: deep containment against the raw template
  - **READ:** `detectTier2TextDrift` in `.bkit/core/engine/checks/before/files.ts`: managed-block comparison, `{{TOKEN}}` lines skipped
  - **READ:** `findTemplateSource` in `.bkit/core/engine/shared/package-roots.ts`: the `.bkit/shared/` lookup for each new path (imported by `checks/before/files.ts`)
  - **READ:** `.bkit/core/engine/install/modules/codex.ts`: the `writeTier2JsonContained` call for `.codex/hooks.json`
  - **READ:** `.bkit/core/engine/install/modules/antigravity.ts`: the `writeTier2JsonContained` calls for the plugin JSON files and the `writeTier2` call for `GEMINI.md`
  - **UPDATE:** `.bkit/core/engine/checks/before/files.ts`: export `JSON_DRIFT_PATHS` (`.claude/settings.json`, `.cursor/hooks.json`, `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json`, `.agents/plugins/bkit/plugin.json`) with a comment that it lists the deep-contained raw-template files and that per-tracker or per-provider renders stay off it; add `"GEMINI.md"` to `MARKERED_TEXT_DRIFT_PATHS`
  - **UPDATE:** `runPreflight` in `.bkit/core/engine/checks/before/index.ts`: the JSON drift loop iterates `JSON_DRIFT_PATHS`
  - **UPDATE:** `.bkit/core/engine/checks/before/files.test.ts`: new `runPreflight` drift cases, no-drift guards for a consumer-added `.codex/hooks.json` group and an unmarked `GEMINI.md`, and a `JSON_DRIFT_PATHS` guard beside "MARKERED_TEXT_DRIFT_PATHS holds no template path"; the `.codex/hooks.json` drift case's fixture has no bkit Codex install
  - **UPDATE:** `.bkit/core/engine/commands/install/check.integration.test.ts`: drift cases in `describe("#1041 — host-neutral MCP and drift checks")`, one drifted file per finding id
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the six tests below pass; `files.test.ts` `JSON_DRIFT_PATHS holds no template path and each entry resolves to a shipped source` passes; `files.test.ts` `runPreflight reports no tier2-json-drift when the consumer adds their own group to .codex/hooks.json` passes; `files.test.ts` `runPreflight reports no tier2-text-drift for a GEMINI.md with no bkit markers` passes; `check.integration.test.ts` `clean --codex --antigravity install checks with exit 0 and no drift explanation` passes; the existing `files.test.ts`, `files.integration.test.ts`, `doctor.integration.test.ts` and `check.integration.test.ts` `bkit check — antigravity detected from any plugin file` cases pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-json-drift for .codex/hooks.json` fails on no finding naming ".codex/hooks.json is missing bkit-owned content"
    - `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-json-drift for the Antigravity plugin hooks.json` fails on no finding naming ".agents/plugins/bkit/hooks.json is missing bkit-owned content"
    - `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-json-drift for the Antigravity plugin.json` fails on no finding naming ".agents/plugins/bkit/plugin.json is missing bkit-owned content"
    - `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-text-drift for GEMINI.md` fails on no finding naming "GEMINI.md has a bkit-managed block missing"
    - `.bkit/core/engine/commands/install/check.integration.test.ts` `#1041 — host-neutral MCP and drift checks > codex hooks.json drift names the file and missing keys` fails on the `bkit check` output lacking ".codex/hooks.json is missing bkit-owned content"
    - `.bkit/core/engine/commands/install/check.integration.test.ts` `#1041 — host-neutral MCP and drift checks > antigravity hooks.json and GEMINI.md drift are both explained` fails on the `bkit check` output lacking "GEMINI.md has a bkit-managed block missing"

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `hasGithubMcpServer` is true when only `.opencode/opencode.json` `mcp.github` exists | Unit | `.bkit/core/engine/checks/after/auth.test.ts` | 1 |
| `hasGithubMcpServer` is true when only `.codex/config.toml` has `[mcp_servers.github]` | Unit | `.bkit/core/engine/checks/after/auth.test.ts` | 1 |
| `hasGithubMcpServer` is false when `github` is only in an Antigravity plugin's `.agents/plugins/<name>/mcp_config.json` | Unit | `.bkit/core/engine/checks/after/auth.test.ts` | 1 |
| `hasGithubMcpServer` is false when the only `github` entry is disabled | Unit | `.bkit/core/engine/checks/after/auth.test.ts` | 1 |
| `hasGithubMcpServer` is false when `github` is only in the user-global Antigravity config | Unit | `.bkit/core/engine/checks/after/auth.test.ts` | 1 |
| The `gh-mcp` tip stays quiet for an OpenCode-only `github` server with the token set, and its `steps` text names `.opencode/opencode.json` and `.codex/config.toml` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 1 |
| A real `--opencode=openrouter --tracker=github` install with `BKIT_GH_TOKEN` unset yields `gh-mcp-token-unset-shell` | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` | 1 |
| `listMcpServerHeaders` reads the header from `.cursor/mcp.json` | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` reads the header from `.opencode/opencode.json` `mcp.github.headers` | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` reads a Codex inline `http_headers` table | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` reads a Codex `[mcp_servers.github.http_headers]` sub-table | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` reads an enabled Antigravity plugin's headers and skips a disabled plugin | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` skips disabled entries in JSON and TOML | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` returns only the named header, never an `Authorization` value | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` skips a malformed JSON or TOML config without throwing | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| A Codex `http_headers` table creates no server entry and leaves `codexUnapprovedMcpServers` and `missingMcpHosts` unchanged | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `detectProjectsToolset` is `missing` when only `.cursor/mcp.json` omits `projects` | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| `detectProjectsToolset` is `present` when only `.opencode/opencode.json` lists `projects` | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| `detectProjectsToolset` is `missing` when `.mcp.json` lists `projects` and `.cursor/mcp.json` does not | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| `detectProjectsToolset` is `missing` when Codex `http_headers` omit `projects` | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| The board-sync advisory names `.cursor/mcp.json` on a Cursor-only install with a board whose header lacks `projects` | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| The board-sync advisory's action names every host's MCP config, not only root `.mcp.json` | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| The `tracker-setup-github` action names each host's MCP config (`.opencode/opencode.json`, `.codex/config.toml` and the Antigravity `agy mcp add` setup), not only `.mcp.json` and `.cursor/mcp.json` | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| A real `--cursor --tracker=github` install with a board: clean gives no advisory, and dropping `projects` from `.cursor/mcp.json` names that file | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` | 3 |
| `runPreflight` reports `tier2-json-drift` naming `.codex/hooks.json`, with or without a bkit Codex install (no installed-host gate, as for `.claude/settings.json`) | Unit | `.bkit/core/engine/checks/before/files.test.ts` | 4 |
| `runPreflight` reports no `tier2-json-drift` when the consumer adds their own event group to `.codex/hooks.json` | Unit | `.bkit/core/engine/checks/before/files.test.ts` | 4 |
| `runPreflight` reports no `tier2-text-drift` for a `GEMINI.md` with no bkit markers | Unit | `.bkit/core/engine/checks/before/files.test.ts` | 4 |
| `runPreflight` reports `tier2-json-drift` naming `.agents/plugins/bkit/hooks.json` | Unit | `.bkit/core/engine/checks/before/files.test.ts` | 4 |
| `runPreflight` reports `tier2-json-drift` naming `.agents/plugins/bkit/plugin.json` | Unit | `.bkit/core/engine/checks/before/files.test.ts` | 4 |
| `runPreflight` reports `tier2-text-drift` naming `GEMINI.md` | Unit | `.bkit/core/engine/checks/before/files.test.ts` | 4 |
| `JSON_DRIFT_PATHS` holds no template path, and each entry resolves to a shipped source | Unit | `.bkit/core/engine/checks/before/files.test.ts` | 4 |
| A clean `--codex --antigravity` install checks with exit 0 and no drift explanation | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` | 4 |
| After a real `--codex` install, removing bkit's `SessionStart` group makes `bkit check` exit 1 and name `.codex/hooks.json` | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` | 4 |
| After a real `--antigravity` install, drift in the plugin `hooks.json` and `GEMINI.md` is named in `bkit check` output | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` | 4 |
