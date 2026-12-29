# Brief: group 2 — Challenge round 1 findings (tests)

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

- Group 1: Host-neutral MCP and drift checks — done
  - TASK 1: Count a `github` MCP server from the Claude, Cursor, OpenCode and Codex repo-local configs for the token advisory and the `gh-mcp` tip (item 3) — done
  - TASK 2: Read one named request header from every host's MCP config — done
  - TASK 3: Judge the `projects` toolset across every host and name the file at fault (item 4), and name each host's MCP config in the `tracker-setup-github` action (Q5) — done
  - TASK 4: Explain drift in the Codex and Antigravity hook files, `plugin.json` and `GEMINI.md` (items 5 and 6) — done
  - TASK 5: Rebuild `dist/`, re-render the doc mirror and dogfood on a fresh consumer — done
- Group 2: Challenge round 1 findings — this group
  - TASK 6: A PR adds `.agents/plugins/<name>/` whose folder name holds a line break and a forged `**Action:**` line; `bkit check` / `doctor` / `install` / `upgrade` print it unsanitised in the board-sync advisory and in `.bkit/advisories.md`, which is addressed to AI agents — open
  - TASK 7: A Codex user writes `[mcp_servers.github.http_headers]` (or a dotted `github.http_headers` key) before the server's `url`, drops `projects`, and the board-sync advisory stays silent — open

## The work

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** A PR adds `.agents/plugins/<name>/` whose folder name holds a line break and a forged `**Action:**` line; `bkit check` / `doctor` / `install` / `upgrade` print it unsanitised in the board-sync advisory and in `.bkit/advisories.md`, which is addressed to AI agents
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/github.ts:216` · **Round:** 1
  - **DONE WHEN:** every file path that `buildGithubProjectAdvisory` puts into `detect` passes through the same control-character, backtick and whitespace stripping that `stripUnsafeTipPath` applies (shared rather than copied), so no line break, ANSI escape or backtick from a plugin folder name reaches `bkit check` output or `.bkit/advisories.md`.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory > strips control characters and backticks from a plugin folder name it names` fails on `detect` containing a newline and the forged `**Action:**` text from an `.agents/plugins/<name with newline>/mcp_config.json` whose header omits `projects`
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** A Codex user writes `[mcp_servers.github.http_headers]` (or a dotted `github.http_headers` key) before the server's `url`, drops `projects`, and the board-sync advisory stays silent
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:422` · **Round:** 1
  - **DONE WHEN:** `parseCodexMcpTables` collects `http_headers` values per server name for the whole file and attaches them after the parse, only to names that end up in `tables`. A header-only sub-table still creates no server entry, and the four layouts above read `missing`.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads a Codex http_headers sub-table written before its server table` fails on `[]` instead of `[{ file: ".codex/config.toml", value: "context,issues" }]`
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads a dotted Codex http_headers key written before the server url` fails on `[]` for `[mcp_servers]` + `github.http_headers = { "X-MCP-Toolsets" = "context,issues" }` + `github.url = "https://g"`
<!-- bkit:task 7 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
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
| buildGithubProjectAdvisory > strips control characters and backticks from a plugin folder name it names | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 6 |
| listMcpServerHeaders > reads a Codex http_headers sub-table written before its server table | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 7 |
| listMcpServerHeaders > reads a dotted Codex http_headers key written before the server url | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 7 |
