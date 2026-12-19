# Host-neutral MCP and drift checks (#1041) Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

**Workstreams:** `[]`. #1041 has no parent design, so this plan has no workstream dependencies.

#1041 is a bug: checks that every consumer needs, whatever host they install, read only Claude and Cursor files. Items 1 and 2 have landed: item 1 (`.bkit/.env.example` in core) in `13169d1c8`, and item 2 (tracker advisories gated on any installed host) through #1121. The owner split the rest on 2026-12-18 and revised it on 2026-12-19. This plan covers items 3 to 6, which are check-side fixes with no dependency on other open work:

<!-- prettier-ignore -->
| Item | Where (on `775c9453e`) | What is wrong now |
| --- | --- | --- |
| 3 | `hasGithubMcpServer` in `.bkit/core/engine/checks/after/auth.ts:37-49` | Reads only `.mcp.json` and `.cursor/mcp.json`. With OpenCode, Codex or Antigravity only, the `BKIT_GH_TOKEN` advisory never fires, and the `gh-mcp` tip (`.bkit/core/engine/checks/tips/catalogue.ts:377-391`) reports "no github server" even when the host has one. |
| 4 | `detectProjectsToolset` in `.bkit/core/engine/checks/after/github.ts:166-179` | Reads only root `.mcp.json`, so the board-sync check can never see a missing `projects` toolset in Cursor, OpenCode, Codex or Antigravity config. |
| 5 | The JSON drift loop in `runPreflight`, `.bkit/core/engine/checks/before/index.ts:121-125` | Covers only `.claude/settings.json` and `.cursor/hooks.json`. `bkit check` already exits 1 on drift in `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json` and `.agents/plugins/bkit/plugin.json` (it counts the repair write), but never says which keys are missing. |
| 6 | `MARKERED_TEXT_DRIFT_PATHS` in `.bkit/core/engine/checks/before/files.ts:268-272` | Lists `AGENTS.md`, `CLAUDE.md` and `.gitignore`, not `GEMINI.md`, the Antigravity twin of `CLAUDE.md`. |

- Item 7 (the session-start tracker guard for Codex, OpenCode and Antigravity) was dropped by the owner on 2026-12-19 as a verified host boundary. `.bkit/core/.bkit/cloud.md` § Session guard per tracker already documents it, so nothing is built.
- Item 8 (writing a tracker MCP server on install for Codex, and a verified Antigravity entry) waits on #1282, which is still open. See `Out of Scope`.
- Commit `b6cd640a3` on the unlanded local branch `feat/1041-host-neutral-core` holds an earlier fix for items 2 to 7. It is reference only: `dev` has since gained Codex and Antigravity parsing in `listMcpServers` and the #1121 gating, so this plan rebuilds on `dev`.
- Task 1 also covers the detection half of the open deferral `1123-has-github-mcp-server-codex-opencode-parity`.

**Related Issues:**

- #843 — Friction triage (OPEN) — https://github.com/cbartens/bkit/issues/843
- #751 — Area: Installation and upgrades (OPEN) — https://github.com/cbartens/bkit/issues/751
- #1094 — Manage: v6.4 milestone (OPEN) — https://github.com/cbartens/bkit/issues/1094
- #1121 — Enable tracker advisories and diagnostics for Antigravity (CLOSED) — https://github.com/cbartens/bkit/issues/1121
- #1282 — Ship aligned smooth-run host settings across all five hosts (OPEN) — https://github.com/cbartens/bkit/issues/1282
- #1283 — Feature: Close host parity gaps and gate them pre-release (OPEN) — https://github.com/cbartens/bkit/issues/1283

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Success Criteria

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Process Sketch

- **WHEN** a consumer installed with only `--opencode`, `--codex` or `--antigravity` has a `github` MCP server in that host's config and `BKIT_GH_TOKEN` unset **→ THEN** `bkit doctor` reports `gh-mcp-token-unset-shell`.
- **WHEN** a board URL is set and any host's `github` server lists `X-MCP-Toolsets` without `projects` **→ THEN** `github-project-board-sync-unconfigured` fires and names each file that lacks it.
- **WHEN** bkit content is missing from `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json`, `.agents/plugins/bkit/plugin.json` or the `GEMINI.md` managed block **→ THEN** `bkit check` exits 1 and its advisory names the file and the missing keys or line count.
- **WHEN** the install is clean, or the consumer only added their own keys or groups **→ THEN** none of these drift advisories fire.
- **WHEN** the only `github` entry is disabled, or sits only in the user-global `~/.gemini/config/mcp_config.json` **→ THEN** it does not count as a configured server.
- **WHEN** no host config sets a toolset header and Claude is not installed **→ THEN** the toolset part of the board-sync check stays silent, as it does today.

### Concrete Example

**Setup:** A developer installed bkit with `bkit install --opencode=openrouter --tracker=github` and set `bkit.tracker.github.project` to a board URL in `package.json`. `BKIT_GH_TOKEN` is not set in the shell. They hand-edited the `github` server in `.opencode/opencode.json` to `"X-MCP-Toolsets": "context,issues,pull_requests"`.

**Steps:**

1. The developer runs `bkit doctor` → the output lists `gh-mcp-token-unset-shell`. Today it is silent, because only `.mcp.json` and `.cursor/mcp.json` are read.
2. The same output lists `github-project-board-sync-unconfigured`, saying the `projects` toolset is missing from `X-MCP-Toolsets` in `.opencode/opencode.json`. Today it is silent.
3. The developer adds `projects` back, sets `BKIT_GH_TOKEN` in `.bkit/.env`, runs `direnv allow` and reruns `bkit doctor` → neither finding appears.

**Outcome:** The OpenCode-only developer gets the same token and board-sync guidance a Claude user gets, pointing at their own host's file.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Codex-only install whose `.codex/config.toml` has a `[mcp_servers.github]` table | Counts as a configured `github` server. Its toolset header is read from `http_headers`, written either as an inline table or as a `[mcp_servers.github.http_headers]` sub-table. |
| Antigravity-only install with `github` in an enabled `.agents/plugins/<name>/mcp_config.json` | Counts. A plugin whose `plugin.json` has `disabled: true` or `enabled: false` does not count. |
| A `github` entry with `enabled: false` (JSON or TOML) or `disabled: true` | Not counted, so the token advisory stays silent and its header is not read. |
| `github` only in the user-global `~/.gemini/config/mcp_config.json` | Not counted: these checks stay repo-local (decision `1123-antigravity-mcp-detection-and-env-isolated-global-path`). |
| `.mcp.json` lists `projects`, `.cursor/mcp.json` does not | The toolset reads `missing`, and the advisory names `.cursor/mcp.json` only. |
| No host config sets the toolset header, and Claude is not installed | The toolset reads `unknown`, and the toolset part stays silent (the #1121 rule, unchanged). |
| Claude installed and `.mcp.json` absent | The toolset reads `unknown`, and the advisory still fires (unchanged). |
| A malformed `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` or `mcp_config.json` | Skipped with no throw. A malformed file is reported by other checks. |
| A Codex `http_headers` table that also carries an `Authorization` value | Only the `X-MCP-Toolsets` value is read. No other header value reaches a finding or the output. |
| Clean `bkit install --codex --antigravity` | No `tier2-json-drift` or `tier2-text-drift` for the newly checked files, and `bkit check` exits 0. |
| The consumer adds their own event group to `.codex/hooks.json` or a key to `plugin.json` | No drift: containment allows extra keys and groups. |
| `GEMINI.md` with no bkit markers | Consumer-owned, never flagged. |
| The `GEMINI.md` managed block lost its rules line | `tier2-text-drift` names `GEMINI.md` and the number of missing lines. |
| `.agents/plugins/bkit/plugin.json` lost its `name` key | `tier2-json-drift` names `.agents/plugins/bkit/plugin.json` with `missing: name`. |
| Two JSON files drift at once (for example `.codex/hooks.json` and `.cursor/hooks.json`) | `runPreflight` keeps the first `tier2-json-drift` finding by `id` (existing `dedupeById`), so `bkit check` names the first file in `JSON_DRIFT_PATHS` order and still exits 1. The next file is named once the first is repaired. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md` § Tiers this project has: Static, Unit or Integration. This repo has no @live, E2E, fresh-DB replay or Smoke tier.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `hasGithubMcpServer` is true when only `.opencode/opencode.json` `mcp.github` exists | Unit | `.bkit/core/engine/checks/after/auth.test.ts` | 1 |
| `hasGithubMcpServer` is true when only `.codex/config.toml` has `[mcp_servers.github]` | Unit | `.bkit/core/engine/checks/after/auth.test.ts` | 1 |
| `hasGithubMcpServer` is true when only an enabled `.agents/plugins/<name>/mcp_config.json` has `github` | Unit | `.bkit/core/engine/checks/after/auth.test.ts` | 1 |
| `hasGithubMcpServer` is false when the only `github` entry is disabled | Unit | `.bkit/core/engine/checks/after/auth.test.ts` | 1 |
| `hasGithubMcpServer` is false when `github` is only in the user-global Antigravity config | Unit | `.bkit/core/engine/checks/after/auth.test.ts` | 1 |
| The `gh-mcp` tip stays quiet for an OpenCode-only `github` server with the token set | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 1 |
| A real `--opencode=openrouter --tracker=github` install with `BKIT_GH_TOKEN` unset yields `gh-mcp-token-unset-shell` | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` | 1 |
| `listMcpServerHeaders` reads the header from `.cursor/mcp.json` | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` reads the header from `.opencode/opencode.json` `mcp.github.headers` | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` reads a Codex inline `http_headers` table | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` reads a Codex `[mcp_servers.github.http_headers]` sub-table | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` reads an enabled Antigravity plugin's headers and skips a disabled plugin | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` skips disabled entries in JSON and TOML | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `listMcpServerHeaders` returns only the named header, never an `Authorization` value | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `detectProjectsToolset` is `missing` when only `.cursor/mcp.json` omits `projects` | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| `detectProjectsToolset` is `present` when only `.opencode/opencode.json` lists `projects` | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| `detectProjectsToolset` is `missing` when `.mcp.json` lists `projects` and `.cursor/mcp.json` does not | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| `detectProjectsToolset` is `missing` when Codex `http_headers` omit `projects` | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| The board-sync advisory names `.cursor/mcp.json` on a Cursor-only install with a board whose header lacks `projects` | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| The board-sync advisory's action names every host's MCP config, not only root `.mcp.json` | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 3 |
| A real `--cursor --tracker=github` install with a board: clean gives no advisory, and dropping `projects` from `.cursor/mcp.json` names that file | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` | 3 |
| `runPreflight` reports `tier2-json-drift` naming `.codex/hooks.json` | Unit | `.bkit/core/engine/checks/before/files.test.ts` | 4 |
| `runPreflight` reports `tier2-json-drift` naming `.agents/plugins/bkit/hooks.json` | Unit | `.bkit/core/engine/checks/before/files.test.ts` | 4 |
| `runPreflight` reports `tier2-json-drift` naming `.agents/plugins/bkit/plugin.json` | Unit | `.bkit/core/engine/checks/before/files.test.ts` | 4 |
| `runPreflight` reports `tier2-text-drift` naming `GEMINI.md` | Unit | `.bkit/core/engine/checks/before/files.test.ts` | 4 |
| `JSON_DRIFT_PATHS` holds no template path, and each entry resolves to a shipped source | Unit | `.bkit/core/engine/checks/before/files.test.ts` | 4 |
| A clean `--codex --antigravity` install checks with exit 0 and no drift explanation | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` | 4 |
| After a real `--codex` install, removing bkit's `SessionStart` group makes `bkit check` exit 1 and name `.codex/hooks.json` | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` | 4 |
| After a real `--antigravity` install, drift in the plugin `hooks.json` and `GEMINI.md` is named in `bkit check` output | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` | 4 |
| `dist/` and the installed doc mirrors match their sources | Static | `scripts/gate/bkit-check-dist.mjs` (`pnpm bkit:check:dist`) and `node dist/cli.js check` | 5 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No breaking change. No CLI flag, command, file the consumer owns, or exported signature changes. New names and visible behaviour changes:

<!-- prettier-ignore -->
| Kind | Name or change | Notes |
| --- | --- | --- |
| New export | `listMcpServerHeaders(cwd, name, header)` in `.bkit/core/engine/checks/tips/detect.ts` | Sits beside `listMcpServers` and `hasMcpServer`, the same verb-first naming. |
| New export | `JSON_DRIFT_PATHS` in `.bkit/core/engine/checks/before/files.ts` | Sits beside and mirrors `MARKERED_TEXT_DRIFT_PATHS`. |
| Changed list | `MARKERED_TEXT_DRIFT_PATHS` gains `"GEMINI.md"` | Callers loop over it; the existing `files.test.ts` guard on template paths still applies. |
| Behaviour | `hasGithubMcpServer` counts OpenCode, Codex and enabled Antigravity plugin servers, and stops counting disabled entries | Consumers on those hosts start seeing `gh-mcp-token-unset-shell` / `-empty-shell` when the token is unset. A consumer with a disabled `github` entry stops seeing it. |
| Behaviour | `detectProjectsToolset` reads every host's header | A consumer with a board whose Cursor, OpenCode, Codex or Antigravity header lacks `projects` starts seeing `github-project-board-sync-unconfigured`. |
| Behaviour | `bkit check` explains JSON drift in three more files and text drift in `GEMINI.md` | Drift in the three JSON files already made `bkit check` exit 1 without naming the keys; drift in the `GEMINI.md` block was invisible and now makes it exit 1. |
| Text | `github-project-board-sync-unconfigured` detect and action text, and the `gh-mcp` tip text | They name every host's MCP config instead of root `.mcp.json` or `.mcp.json` / `.cursor/mcp.json`. |

**Sensitive-file changes:** Under `Sensitive files` ("files controlling checks … when unsure, treat the file as sensitive"), the plan treats the four `bkit check` / `bkit doctor` detector files as sensitive. Each change only widens what the check reads; none skips, softens or removes a finding.

- `.bkit/core/engine/checks/before/index.ts`: the JSON drift loop iterates `JSON_DRIFT_PATHS` (five files instead of two).
- `.bkit/core/engine/checks/before/files.ts`: adds `JSON_DRIFT_PATHS`, and adds `GEMINI.md` to `MARKERED_TEXT_DRIFT_PATHS`.
- `.bkit/core/engine/checks/after/auth.ts`: `hasGithubMcpServer` delegates to `hasMcpServer(cwd, "github")`.
- `.bkit/core/engine/checks/after/github.ts`: `detectProjectsToolset` reads every host's header; the advisory text names the files.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Narrative and Success Criteria:** #1041 is filed as a bug, so it has no Narrative or Success Criteria fields, and there is no design. The plan cannot write the testable contract itself, so you need to supply it. A draft built only from the issue's `What should happen` and your 2026-12-19 scope revision is below. → Resolved by the owner, by accepting the draft or writing their own.
  - A) Accept the draft as written — the contract matches the issue's own words and the four in-scope items, and every line maps to rows in the `Derived Test Matrix`.
  - B) Write your own Narrative and Success Criteria — fits a different emphasis, but needs a re-check of the matrix against it.
  - Recommended: A) — it restates your own 2026-12-18 and 2026-12-19 answers (`Decision order` step 2), and adds nothing beyond them.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
  - Draft **Narrative:** "A consumer who installed bkit for any host (Claude, Cursor, OpenCode, Codex or Antigravity) runs `bkit check` or `bkit doctor` and gets the same GitHub-token, board-sync and drift findings a Claude user gets, each naming the host file at fault."
  - Draft **Success Criteria:**
    1. With a `github` MCP server only in `.opencode/opencode.json`, `.codex/config.toml` or an enabled `.agents/plugins/<name>/mcp_config.json`, an unset `BKIT_GH_TOKEN` raises `gh-mcp-token-unset-shell`.
    2. With a board URL set, a `github` server whose `X-MCP-Toolsets` lacks `projects` in any host's MCP config raises `github-project-board-sync-unconfigured`, naming that file.
    3. Bkit content missing from `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json` or `.agents/plugins/bkit/plugin.json` raises `tier2-json-drift`, naming the file and the missing keys.
    4. A `GEMINI.md` managed block missing a template line raises `tier2-text-drift`, naming `GEMINI.md`.
    5. A clean install for any host raises none of these findings.
- **Q2 — Where item 8 lives once items 3 to 6 land:** Item 8 (a tracker MCP server written on install for Codex, and a verified Antigravity entry) cannot start until #1282 lands. Something has to keep it visible after this change ships. → Resolved by the owner.
  - A) Keep #1041 open after this change ships, and run `/bkit-plan #1041` again for item 8 once #1282 lands — no new issue, but the ship step must leave #1041 open.
  - B) You file a new issue for item 8 under #1283, and #1041 closes when this change ships — one issue per change, but it needs an owner action.
  - Recommended: A) — your 2026-12-18 answer split this issue so that items 7 and 8 "are planned after #1282" inside it (`Decision order` step 2). The deferral row `1041-codex-antigravity-tracker-mcp-install` records it either way.
  - Default if unanswered: the plan assumes A.
- **Q3 — The two tidy-up items in the issue:** The issue lists two refactors as "not defects, worth tidying (lower priority)": moving `reconcileMcpJson` and `buildMcpJson` out of the Claude install module, and routing `setConsumerBkitField` in the cloud module through the shared `package.json` writer. Neither changes what a consumer sees. → Resolved by the owner.
  - A) Leave both out of this change. The deferral rows `1041-tracker-mcp-helpers-live-in-claude-module` and `1041-cloud-consumer-bkit-field-write-duplicated` record them — keeps this change to the four check fixes.
  - B) Add them as a second task group — closes the issue text in full, but adds install-module refactors with no failing test to a check-only change.
  - Recommended: A) — `Scope discipline`, and your 2026-12-18 answer defines this change as "items 3-6" (`Decision order` steps 1 and 2).
  - Default if unanswered: the plan assumes A.
- **Assumption [check this first]:** A clean `--codex` or `--antigravity` install leaves `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json` and `.agents/plugins/bkit/plugin.json` fully containing their raw `.bkit/shared` templates: `install/modules/codex.ts:185-195` and `install/modules/antigravity.ts:168-203` write them with `writeTier2JsonContained` from the raw template, the same writer `.cursor/hooks.json` uses. → If wrong, every Codex or Antigravity consumer gets a false `tier2-json-drift`. Task 4's clean-install guard test catches it before merge.
- **Assumption [check this first]:** Codex keeps request headers in `[mcp_servers.<name>] http_headers` (bkit's own `.codex/config.toml:48`; https://developers.openai.com/codex/mcp), and Antigravity plugin MCP config keeps them in `mcpServers.<name>.headers` (the shape commit `e321fe5c6` passed `agy plugin validate` with). → If wrong for a host, its toolset reads `unknown`, and the toolset part stays silent for that host. It never fires falsely.
- **Assumption:** The #1121 rule stays: an `unknown` toolset fires only when Claude is installed (`buildGithubProjectAdvisory`, `github.ts:203`, and its tests in `github.test.ts` § installed-host gating). → If wrong, a Cursor or OpenCode install whose MCP config lost its header stays silent on the toolset part. A lost `github` server is still reported by `detectMissingMcpServers` for `.cursor/mcp.json` and by drift for `.opencode/opencode.json`.
- **Assumption:** A disabled `github` entry (`enabled: false`, `disabled: true`, or inside a disabled Antigravity plugin) no longer counts as configured, following `listMcpServers`. → If wrong, a consumer who disabled the server on purpose loses the token advisory; today any `github` key counts.
- **Assumption:** `bkit check` prints each advisory's `Detect:` text through `formatChecklist` (`checks/after/index.ts:117-160`, called from `commands/install/install.ts:559-573`), and `runPreflight` keeps only the first finding per `id` (`dedupeById`, `checks/before/index.ts:68-75`). → The Task 4 integration tests drift one file per `id` at a time, so they never depend on a second same-`id` finding surviving. If the output shape changes, those tests fail and name the gap.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach (taken).** Source: the owner's 2026-12-18 answer on #1041 ("Items 3-6 land now as one change") and the 2026-12-19 revision. The smallest change that gives the outcome is four edits on `dev`: `hasGithubMcpServer` delegates to the existing `hasMcpServer`; one header reader in `checks/tips/detect.ts` feeds `detectProjectsToolset`; one `JSON_DRIFT_PATHS` list drives the JSON drift loop; `GEMINI.md` joins `MARKERED_TEXT_DRIFT_PATHS`. It leaves out item 8 (bkit-written tracker MCP for Codex and Antigravity) and the two tidy-up refactors. It gives up a working tracker MCP fallback on Codex-only and Antigravity-only installs until item 8 lands. It drops no safeguard, test or observability part. `Decision order` step 2.
2. **Cherry-pick `b6cd640a3` (rejected).** It rewrote the host gating that #1121 has since replaced in `github.ts`, its `dist/` no longer matches, and its header reader covers only the three JSON configs, while the 2026-12-18 comment names Codex and Antigravity for item 4. `Decision order` steps 1 and 3.
3. **Add a `headers` field to `McpServerEntry` (rejected).** It breaks exact `toEqual` assertions on `listMcpServers` (`checks/tips/detect.test.ts:56`, `:97`; `audits/templates/mcp-toolsets.test.ts:208`), and it would carry header values such as `Authorization` through a structure the tips catalogue and audits read. A separate reader that returns one named header keeps secrets out. `Decision order` steps 1 and 5 (maintainability).
4. **Separate per-check file lists in `auth.ts` and `github.ts` (rejected).** This is what is wrong now: a second set of MCP readers drifts from `listMcpServers`. Goal: `One home per fact`. `Decision order` step 5 (maintainability).
5. **Derive `JSON_DRIFT_PATHS` from the manifest's `format: "json"` entries (rejected).** The manifest also marks `.mcp.json`, `.cursor/mcp.json` and `.opencode/opencode.json` as `json`, and those are rendered per tracker or provider, so the raw-template comparison would fire falsely. An exclusion list costs as many moving parts as the five-entry list. `Decision order` step 5 (maintainability).
6. **Fire on an `unknown` toolset for every host that bkit writes a `github` server for (future phase).** It is not taken now, because it overturns the #1121 rule and its tests (`Decision order` step 2). Recommended for the item 8 plan: once Codex and Antigravity get bkit-written servers, decide the `unknown` rule once for all five hosts. Goal: `Build on the host`.

## Out of Scope

#1041 has no `Out of Scope` section of its own. The rows below come from the owner's 2026-12-18 split and 2026-12-19 revision on #1041, and from the issue's "Not defects, worth tidying (lower priority)" list.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Item 8: write the tracker MCP server on install for Codex (`.codex/config.toml`), and verify whether Antigravity's `mcp_config.json` expands `${BKIT_GH_TOKEN}` in Streamable HTTP headers before writing an entry | `Exempt`: the owner's 2026-12-18 answer places it after #1282, which first ships `.codex/config.toml`; items 3 to 6 work without it | Deferral `1041-codex-antigravity-tracker-mcp-install` (`hard-blocked` on #1282); re-plan under #1041 after #1282 lands (Q2) |
| Item 7: ship `bkit-preflight.sh` to Codex, OpenCode and Antigravity | `Exempt`: dropped by the owner on 2026-12-19 as a verified cloud and hook boundary; nothing is built | Documented in `.bkit/core/.bkit/cloud.md` § Session guard per tracker and `.bkit/core/.bkit/providers.md`; the Codex Cloud part stays on deferral `719-codex-cloud-session-start-guard` |
| Move `reconcileMcpJson` / `buildMcpJson` out of `install/modules/claude.ts` into a host-neutral module | `Exempt`: a refactor with no consumer-visible change, listed by the issue as lower-priority tidying; the owner defined this change as items 3 to 6 (Q3) | Deferral `1041-tracker-mcp-helpers-live-in-claude-module`; fits the item 8 plan, which writes MCP config for more hosts |
| Route `setConsumerBkitField` in `install/modules/cloud.ts` through the shared `package.json` writer | `Exempt`: a refactor with no consumer-visible change, listed by the issue as lower-priority tidying (Q3) | Deferral `1041-cloud-consumer-bkit-field-write-duplicated` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| The `tracker-setup-github` action text still says "Ensure the `github` MCP server is configured in `.mcp.json` and `.cursor/mcp.json`" | `buildTrackerSetupAdvisory` in `.bkit/core/engine/checks/after/github.ts` (found while planning) | Same file and wording as Task 3 | Needs your decision: fold into Task 3 as a one-line text change, or keep for item 8, when Codex and Antigravity get a bkit-written server. |
| `.bkit/core/.bkit/trackers.md:260` names `~/.gemini/config/mcp_config.json` as where the Antigravity board-sync header lives, while the checks read only repo-local plugin config | `.bkit/core/.bkit/trackers.md` (found while planning) | The board-sync check in Task 3 | Keep for item 8, which decides where bkit writes the Antigravity entry. |
| JSDoc of `extractMcpServers` (`install/cloud-env.ts:503`) names only some hosts | `docs/deferrals.jsonl` `1123-extract-mcp-servers-jsdoc-host-wording` | MCP config readers near Task 2 | Keep deferred: a different function from the ones this plan touches. |
| Install does not write Codex or Antigravity MCP config for optional tool servers | `docs/deferrals.jsonl` `1123-bkit-install-no-auto-write-codex-or-antigravity-mcp-config` | The item 8 surface | Keep deferred, and plan it with item 8. |
| `hasGithubMcpServer` and the `gh-mcp` tip miss Codex and OpenCode servers | `docs/deferrals.jsonl` `1123-has-github-mcp-server-codex-opencode-parity` | Task 1 | Already in scope: Task 1 covers it. Close the row when this change ships. |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input.

- The checks read consumer config files bkit already reads (`listMcpServers` sources). `listMcpServerHeaders` returns only the one header it is asked for, so an `Authorization` or bearer value in the same `headers` / `http_headers` table never reaches a finding, a log or the advisories artifact (Task 2 guard test).
- `BKIT_GH_TOKEN` is still read only for presence (`docs/security.md` § Secrets → § Credential surfaces).
- Config files are local, consumer-owned input. Malformed JSON or TOML is skipped without a throw, as `listMcpServers` does today.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and the manifest and lockfile are in sync. No dependency is added or removed; every touched module imports only Node built-ins and in-repo modules already present.
- [ ] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked. `pnpm bkit:deps:outdated` on 2026-12-19 lists only dev-dependency drift (`vitest` 5.1.0 → 5.1.2, `@vitest/coverage-v8` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.97.0, `oxlint-tsgolint`, `lint-staged`, `prettier` 3.9.10 → 3.10.2, `@types/node` 24 → 26, `vite` 6 → 8) and `cross-spawn` 7.1.2 → 8.0.0; none blocks this change. Node `v24.22.0`, pnpm `10.34.9`. No Codex or Antigravity CLI is needed, because item 8 is out of scope.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed, and missing user information is listed in `Open Questions & Assumptions`. Every touched file was opened in this worktree. The missing Narrative and Success Criteria are Q1.
- [ ] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read: `kn-17-deep-containment-is-canonical-for-ownership-mixed-json`, `kn-8-tier-2-deep-merge-via-bkit-envelope-is-canonical-for-o`, `489-mcp-config-bkit-owns-only-tracker-entry`, `1123-antigravity-mcp-detection-and-env-isolated-global-path`, and the deferrals `1123-has-github-mcp-server-codex-opencode-parity` and `719-codex-cloud-session-start-guard`.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index (a missing or starter-only document never stops the plan), and the plan's strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None for items 3 to 6. Item 1 (`13169d1c8`) and #1121 have landed on the base. #1282 is a prerequisite only for the deferred item 8.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered. No credential is added. `BKIT_GH_TOKEN` is still read only for presence (`detectShellGhMcpToken`), and the new header reader returns only the `X-MCP-Toolsets` value.
- [ ] **Schema State:** not triggered. No database.
- [ ] **Architecture & UI:** the topology is checked against `docs/architecture.md` § Install Lifecycle (Three Phases): the changes stay inside `checks/before/` and `checks/after/` plus `checks/tips/detect.ts`, and `checks/before/` still imports nothing from `install/modules/`. No UI.
- [ ] **Observability:** not triggered. The checks emit advisories on `bkit check` / `bkit doctor` output; no log, span or audit row is added.
- [ ] **Deployments & Setup:** not triggered. No CI workflow, release or local-setup change.
- [ ] **Notifications:** not triggered.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine check modules change | `docs/architecture.md` § Package boundaries, § Install Lifecycle (Three Phases), § File placement | covered | None. No new file; every change sits in existing `checks/` modules. |
| technology | `docs/technology.md` | yes — test naming and conventions | `docs/technology.md` § Conventions | covered | None. Unit tests stay `*.test.ts`, integration tests `*.integration.test.ts`. |
| security | `docs/security.md` | yes — the checks read files that can hold tokens | `docs/security.md` § Trust boundaries, § Secrets → § Credential surfaces | covered | None. Action: the header reader returns only the named header (Task 2 guard test), and no token value reaches a finding. |
| testing | `docs/testing.md` | yes — tier choice and test-first | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Test first, § Consumer-runtime parity rule | covered | None. Per-function checks over a temp folder are Unit (existing `auth.test.ts` / `github.test.ts` pattern). A spawned real install plus `bkit check` is Integration (`check.integration.test.ts`). |
| data schema | `docs/data-schema.md` | no — bkit has no database (`docs/testing.md` § Tiers: fresh-DB replay not applicable) | none | none | None. |
| observability | `docs/observability.md` | no — no log, span or audit row added; findings go to CLI output | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI, release or branch change | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — `Improve over duplicate` search | `docs/capabilities.md` header and `scripts/graphify/bkit-graph-drift-rules.json` (three rules, none on MCP config or drift) | covered | None. No capability rule changes, so no register refresh. |
| install guide | `.bkit/install.md` (source `.bkit/core/.bkit/install.md`) | yes — documents the advisories this plan changes | `.bkit/core/.bkit/install.md` § deep-containment (line 205), advisory table rows `gh-mcp-token-*` and `github-project-board-sync-unconfigured` (lines 265, 267) | partial | Gap: the board-sync row says "`.mcp.json` lacks the `projects` toolset when Claude is installed". Action: Task 5 rewrites both rows to name every host's MCP config. |
| host providers and cloud | `.bkit/providers.md`, `.bkit/cloud.md` (sources under `.bkit/core/.bkit/`) | yes — item 7 and the MCP config shapes | `.bkit/core/.bkit/cloud.md` § Session guard per tracker (line 414); `.bkit/core/.bkit/providers.md` MCP config section (lines 635-655) | covered | None. Item 7's boundary is already documented. |
| trackers | `.bkit/trackers.md` | yes — board sync prerequisites | `.bkit/core/.bkit/trackers.md` line 260 | partial | Gap: it names `~/.gemini/config/mcp_config.json` for Antigravity, while the check reads only repo-local plugin config. Action: none here; listed in `Suggested Scope Expansion` with item 8. |

## Data Schema Integration

None. bkit has no database; the checks read consumer config files only.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Detect a `github` MCP server in any host's repo-local config | `.bkit/core/engine/checks/after/auth.ts` | `git grep -n 'listMcpServers\|McpServerEntry\|hasMcpServer\b' -- .bkit/core/engine`; `grep -n 'export function' .bkit/core/engine/checks/tips/detect.ts`; `docs/capabilities.md` (no MCP rule); `docs/decisions.jsonl` key `1123-antigravity-mcp-detection-and-env-isolated-global-path` | `hasMcpServer` / `listMcpServers` in `.bkit/core/engine/checks/tips/detect.ts:544-565` — covers all five hosts repo-local, with disabled entries and plugins skipped; missing nothing | EXTEND | `hasGithubMcpServer` returns `hasMcpServer(cwd, "github")`, and its two-file loop is removed. |
| Read one named request header from every host's `github` entry | `.bkit/core/engine/checks/tips/detect.ts` | `git grep -n 'MCP_TOOLSETS_HEADER\|X-MCP-Toolsets\|http_headers'`; `grep -n 'parseCodexMcpTables\|applyMcpAssignment\|mcpEntriesFromMap\|antigravityPluginMcpServers' .bkit/core/engine/checks/tips/detect.ts`; `readMcpServerMap` in `.bkit/core/engine/checks/before/mcp.ts` | `listMcpServers` and `parseCodexMcpTables` in `detect.ts` read all five sources but drop headers; `readMcpServerMap` in `checks/before/mcp.ts` reads JSON maps only; `parseToolsets` in `install/write.ts:424` splits the toolset list | EXTEND | Add `listMcpServerHeaders` beside `listMcpServers`, reusing its source list, and let `applyMcpAssignment` capture `mcp_servers.<name>.http_headers.<header>`. `McpServerEntry` stays unchanged (`Alternative Approaches` entry 3). |
| Judge the `projects` toolset across hosts and name the file at fault | `.bkit/core/engine/checks/after/github.ts` | `git grep -n 'detectProjectsToolset\|buildGithubProjectAdvisory' -- .bkit/core/engine` | `detectProjectsToolset` and `buildGithubProjectAdvisory` in `github.ts:166-238` — root `.mcp.json` only | EXTEND | Read through `listMcpServerHeaders`, keep the `TokenPresence` return and the #1121 `unknown` rule, and name each lacking file in `detect`. |
| Explain JSON drift in every raw-template contained host file | `.bkit/core/engine/checks/before/files.ts` | `git grep -n 'writeTier2JsonContained(' -- .bkit/core/engine/install`; `git grep -n 'detectTier2JsonDrift\|MARKERED_TEXT_DRIFT_PATHS' -- .bkit/core/engine`; `grep -n 'format: "json"' .bkit/core/engine/install/manifest.ts` | `detectTier2JsonDrift` in `files.ts:177-207` works for any path; the five `writeTier2JsonContained` callers are exactly the five target files; `MARKERED_TEXT_DRIFT_PATHS` is the pattern for an exported list | EXTEND | Add exported `JSON_DRIFT_PATHS` beside `MARKERED_TEXT_DRIFT_PATHS`; `runPreflight` in `checks/before/index.ts` loops over it. |
| Explain `GEMINI.md` managed-block drift | `.bkit/core/engine/checks/before/files.ts` | `git grep -n 'GEMINI.md' -- .bkit/core/engine/install .bkit/shared`; `grep -n '"GEMINI.md"' .bkit/core/engine/install/manifest.ts` | `detectTier2TextDrift` and `MARKERED_TEXT_DRIFT_PATHS` in `files.ts:217-272`; `GEMINI.md` is written with `writeTier2` html-comment (`install/modules/antigravity.ts:180-191`) like `CLAUDE.md` | EXTEND | Add `"GEMINI.md"` to `MARKERED_TEXT_DRIFT_PATHS`. |

## Architecture & Component Changes

All changes sit in the engine's check modules (`docs/architecture.md` § Install Lifecycle (Three Phases), phases 1 and 3), their tests, `dist/`, and one installed doc.
**Ledger rows:** `1041-mcp-checks-read-every-host-config`, `1041-drift-checks-cover-every-host-file`, `1041-codex-antigravity-tracker-mcp-install`, `1041-tracker-mcp-helpers-live-in-claude-module`, `1041-cloud-consumer-bkit-field-write-duplicated`

### Database Migrations

None.

### Backend — post-install checks (`checks/after/`, `checks/tips/`)

The `BKIT_GH_TOKEN` gate and the board-sync toolset check read every host's repo-local MCP config through `checks/tips/detect.ts`.

#### [MODIFY] `.bkit/core/engine/checks/tips/detect.ts`

- **Existence Check:** the file exists (851 lines); `listMcpServers` is at line 544, `parseCodexMcpTables` at line 436, and `applyMcpAssignment` at line 395.
- `CodexMcpTable` gains `headers: Record<string, string>`. `applyMcpAssignment` stores a string literal assigned at `["mcp_servers", <name>, "http_headers", <header>]`, which covers both the inline `http_headers = { … }` table and the `[mcp_servers.<name>.http_headers]` sub-table. `codexMcpServers` still returns only `name` and `url`.
- New export `listMcpServerHeaders(cwd: string, name: string, header: string): Array<{ file: string; value: string }>`: one entry per host config whose active server `name` sets `header` to a string. It reads the same sources as `listMcpServers` — `.mcp.json`, `.cursor/mcp.json` (`mcpServers.<name>.headers`), `.opencode/opencode.json` (`mcp.<name>.headers`), `.codex/config.toml` (`http_headers`) and enabled `.agents/plugins/<plugin>/mcp_config.json` (`mcpServers.<name>.headers`) — with the source list named once. It skips disabled entries and disabled plugins, never reads the user-global Antigravity config, and returns no header other than the one named.
- `McpServerEntry`, `listMcpServers` and `hasMcpServer` keep their signatures and output.

#### [MODIFY] `.bkit/core/engine/checks/after/auth.ts`

- **Existence Check:** the file exists; `hasGithubMcpServer` is at lines 37-49.
- `hasGithubMcpServer(cwd)` returns `hasMcpServer(cwd, "github")`. The signature is unchanged; the JSDoc names every host. The `readJsonFile` import goes if nothing else uses it.

#### [MODIFY] `.bkit/core/engine/checks/after/github.ts`

- **Existence Check:** the file exists; `detectProjectsToolset` is at lines 166-179 and `buildGithubProjectAdvisory` at lines 194-238.
- `detectProjectsToolset(cwd): TokenPresence` reads `listMcpServerHeaders(cwd, "github", MCP_TOOLSETS_HEADER)`: `missing` when any header omits `projects`, `present` when at least one header is found and all list it, `unknown` when none is found.
- `buildGithubProjectAdvisory` keeps the gating and the `toolsetOk` rule (`present`, or `unknown` with Claude not installed). The `detect` text names each file whose header omits `projects`. Action step 2 names every host's MCP config (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` `http_headers`, `.agents/plugins/<name>/mcp_config.json`). The JSDoc lines "Scoped to root `.mcp.json` only" and "only `--claude` writes root `.mcp.json`" are rewritten.

#### [MODIFY] `.bkit/core/engine/checks/tips/catalogue.ts`

- **Existence Check:** the file exists; the `gh-mcp` tip is at lines 376-391.
- `fires` is unchanged (it calls `hasGithubMcpServer`). The `ask` and `steps` text name each host's MCP config instead of only `.mcp.json` / `.cursor/mcp.json`.

### Backend — preflight drift checks (`checks/before/`)

#### [MODIFY] `.bkit/core/engine/checks/before/files.ts`

- **Existence Check:** the file exists; `MARKERED_TEXT_DRIFT_PATHS` is at lines 268-272.
- `MARKERED_TEXT_DRIFT_PATHS` gains `"GEMINI.md"`.
- New export `JSON_DRIFT_PATHS: readonly string[]` = `.claude/settings.json`, `.cursor/hooks.json`, `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json`, `.agents/plugins/bkit/plugin.json`, with a comment that it lists the files install writes as a deep-contained merge of the shipped template, and that files rendered per tracker or provider stay off it.

#### [MODIFY] `.bkit/core/engine/checks/before/index.ts`

- **Existence Check:** the file exists; the JSON drift loop is at lines 121-125.
- The loop iterates `JSON_DRIFT_PATHS`, imported from `./files.js`. No new import from `install/modules/`.

### Build output and docs

#### [MODIFY] `dist/checks/**`, `dist/checks/tips/detect.js`

- Regenerated by `pnpm build` in the same commit (`.agents/rules.md` § Engine builds).

#### [MODIFY] `.bkit/core/.bkit/install.md` (mirror `.bkit/install.md`)

- The advisory-table rows `gh-mcp-token-unset-shell` / `gh-mcp-token-empty-shell` (Task 1) and `github-project-board-sync-unconfigured` (Task 3) name every host's MCP config. The mirror is re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade` (Task 5).

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| The two-file loop inside `hasGithubMcpServer` (`.bkit/core/engine/checks/after/auth.ts:38-48`) | `hasMcpServer(cwd, "github")` in `.bkit/core/engine/checks/tips/detect.ts` | DELETE | A second MCP reader that misses three hosts. It is removed in Task 1; the exported function stays as a one-line wrapper, because `detectGhMcpToken` (`auth.ts:58`), the `gh-mcp` tip (`checks/tips/catalogue.ts:388`) and the tests call it by name. |
| The root-`.mcp.json` read inside `detectProjectsToolset` (`.bkit/core/engine/checks/after/github.ts:167-178`) | `listMcpServerHeaders` in `.bkit/core/engine/checks/tips/detect.ts` | DELETE | Removed in Task 3; the function keeps its name and `TokenPresence` return. |
| The inline path array in `runPreflight` (`.bkit/core/engine/checks/before/index.ts:121`) | `JSON_DRIFT_PATHS` in `.bkit/core/engine/checks/before/files.ts` | DELETE | Removed in Task 4. |

No test file becomes obsolete. In-file cases that change: the `detectProjectsToolset` cases in `github.test.ts` that write only `.mcp.json` stay valid, and Task 3 adds cases. No `hasGithubMcpServer` case in `auth.test.ts` relies on a disabled entry counting (checked at lines 91-125).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None. No new gotcha beyond rows `kn-17` and `kn-8`, which already describe deep containment. |
| `docs/decisions.jsonl` | Written during planning: `1041-mcp-checks-read-every-host-config` and `1041-drift-checks-cover-every-host-file`. No build-time row. |
| `docs/architecture.md` | None. No new component or dependency direction; `checks/after/` already imports from `checks/tips/detect.ts`. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | Not applicable: no database. |
| `docs/design.md` | Not applicable: no UI. |
| `docs/testing.md` | None. The new tests follow the existing `auth.test.ts`, `github.test.ts`, `files.test.ts` and `check.integration.test.ts` patterns. |
| `docs/observability.md` | Not applicable: no logs or spans. |
| `.bkit/core/.bkit/install.md` (mirror `.bkit/install.md`) | Task 1: the `gh-mcp-token-unset-shell` / `gh-mcp-token-empty-shell` row (line 265) says the server may sit in any host's repo-local MCP config and that a disabled entry does not count. Task 3: the `github-project-board-sync-unconfigured` row (line 267) names every host's MCP config and says the advisory names the file at fault. Task 5 re-renders the mirror. Line 205 already lists the Codex and Antigravity JSON files under deep containment. |
| `CHANGELOG.md` | None in this change. The release step writes release notes. |

## Rollback Strategy

Code-only — `git revert` sufficient.

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None. | No database. |
| **Code** | `git revert {COMMIT}` of the change's commit(s), then `pnpm build` so `dist/` matches. | Consumers pick the fix up only through a bkit release; rolling back is a patch release. |
| **Risk window** | None. | Read-only checks; no state is written that a revert must undo. |

## Agent Execution Runbook

One group of five tasks, 25 `TEST FIRST` tests (the group cap). Tasks 1, 2 and 4 are independent; Task 3 needs Task 2; Task 5 rebuilds and dogfoods after all four. A single PR for the group is fine.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Host-neutral MCP and drift checks

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Count a `github` MCP server from every host's repo-local config for the token advisory and the `gh-mcp` tip (item 3)
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `hasMcpServer` in `.bkit/core/engine/checks/tips/detect.ts`: the five repo-local sources, disabled entries and plugins skipped
  - **READ:** `.bkit/core/engine/commands/install/check.integration.test.ts`: `runBkit`, `combinedOutput` and the temp-consumer setup to reuse
  - **UPDATE:** `hasGithubMcpServer` in `.bkit/core/engine/checks/after/auth.ts`: returns `hasMcpServer(cwd, "github")`; the JSDoc names every host and says disabled entries do not count; drop the `readJsonFile` import if nothing else uses it
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.ts`: the `gh-mcp` tip's `ask` and `steps` name each host's MCP config (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, `.agents/plugins/<name>/mcp_config.json`) instead of `.mcp.json` / `.cursor/mcp.json`
  - **UPDATE:** `.bkit/core/engine/checks/after/auth.test.ts`: new cases in `describe("hasGithubMcpServer")`
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: a new `gh-mcp` tip case
  - **UPDATE:** `.bkit/core/engine/commands/install/check.integration.test.ts`: a new `describe("#1041 — host-neutral MCP and drift checks")`; its token case spawns `bkit check` with `CI` and `BKIT_GH_TOKEN` removed from the child env, because `detectGhMcpToken` stays silent when `CI` is set
  - **UPDATE:** `.bkit/core/.bkit/install.md`: the `gh-mcp-token-unset-shell` / `gh-mcp-token-empty-shell` row says the `github` server may sit in any host's repo-local MCP config, and that a disabled entry does not count
  - **DONE WHEN:** the six tests below pass; `auth.test.ts` `hasGithubMcpServer > returns false when github is only in the user-global Antigravity config` (with `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` pointing at a temp file holding `github`) passes; the existing `auth.test.ts`, `catalogue.test.ts` and `checks/after/index.test.ts` cases pass unchanged; `pnpm typecheck` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/auth.test.ts` `hasGithubMcpServer > returns true for a github server only in .opencode/opencode.json` fails on an OpenCode-only server reading as not configured
    - `.bkit/core/engine/checks/after/auth.test.ts` `hasGithubMcpServer > returns true for a github server only in .codex/config.toml` fails on a Codex-only `[mcp_servers.github]` table reading as not configured
    - `.bkit/core/engine/checks/after/auth.test.ts` `hasGithubMcpServer > returns true for a github server only in an enabled Antigravity plugin` fails on an enabled `.agents/plugins/<name>/mcp_config.json` server reading as not configured
    - `.bkit/core/engine/checks/after/auth.test.ts` `hasGithubMcpServer > returns false when the only github entry is disabled` fails on a `.mcp.json` `github` entry with `disabled: true` still counting
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `gh-mcp tip stays quiet for an OpenCode-only github server with the token set` fails on the tip firing because the OpenCode server is not seen
    - `.bkit/core/engine/commands/install/check.integration.test.ts` `#1041 — host-neutral MCP and drift checks > opencode-only github install with BKIT_GH_TOKEN unset reports gh-mcp-token-unset-shell` fails on the `bkit check` output lacking "gh-mcp-token-unset-shell"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Read one named request header from every host's MCP config
  - **READ:** `docs/security.md`: § Secrets → § Credential surfaces (header tables can hold bearer tokens)
  - **READ:** `docs/architecture.md`: § Install Lifecycle (Three Phases) (where `checks/tips/detect.ts` sits)
  - **READ:** `listMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: the source list the new reader shares
  - **READ:** `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`: the exact `listMcpServers` assertion that must not change
  - **UPDATE:** `CodexMcpTable` in `.bkit/core/engine/checks/tips/detect.ts`: gains `headers: Record<string, string>`
  - **UPDATE:** `applyMcpAssignment` in `.bkit/core/engine/checks/tips/detect.ts`: keeps string values assigned at `mcp_servers.<name>.http_headers.<header>`, from the inline `http_headers = { "X-MCP-Toolsets" = "…" }` form
  - **UPDATE:** `parseCodexMcpTables` in `.bkit/core/engine/checks/tips/detect.ts`: routes a `[mcp_servers.<name>.http_headers]` sub-table with a quoted key to the same `headers` map
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.ts`: adds the export `listMcpServerHeaders(cwd: string, name: string, header: string): Array<{ file: string; value: string }>` beside `listMcpServers`, one entry per host config whose active `name` server sets `header` to a string, over the same sources as `listMcpServers` (the source list named once and shared), skipping disabled entries, disabled plugins and the user-global Antigravity config, and returning no other header
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.test.ts`: a new `describe("listMcpServerHeaders")`
  - **DONE WHEN:** the six tests below pass; `detect.test.ts` `listMcpServerHeaders > returns only the named header, never an Authorization value` passes; the existing `detect.test.ts` `listMcpServers` cases and `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` pass with no assertion edited; `McpServerEntry` is unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads the header from .cursor/mcp.json` fails on the Cursor header not being returned
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads the header from .opencode/opencode.json` fails on the OpenCode `mcp.github.headers` value not being returned
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads an inline Codex http_headers table` fails on the Codex inline header not being returned
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads a Codex http_headers sub-table` fails on the `[mcp_servers.github.http_headers]` value not being returned
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > reads an enabled Antigravity plugin and skips a disabled one` fails on the enabled plugin's header missing, or the disabled plugin's header being returned
    - `.bkit/core/engine/checks/tips/detect.test.ts` `listMcpServerHeaders > skips disabled JSON and TOML entries` fails on a header from an `enabled: false` or `disabled: true` entry being returned

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Judge the `projects` toolset across every host and name the file at fault (item 4)
  - **READ:** `docs/testing.md`: § Test first
  - **READ:** `parseToolsets` in `.bkit/core/engine/install/write.ts`: the toolset split
  - **READ:** `MCP_TOOLSETS_HEADER` in `.bkit/core/engine/install/write.ts`: the header name
  - **READ:** `.bkit/core/engine/checks/after/github.test.ts`: `describe("detectProjectsToolset")` and `describe("installed-host gating for Antigravity, Codex, and OpenCode")`, which stay valid
  - **UPDATE:** `detectProjectsToolset` in `.bkit/core/engine/checks/after/github.ts`: reads `listMcpServerHeaders(cwd, "github", MCP_TOOLSETS_HEADER)`; `missing` when any header omits `projects`, `present` when one or more headers are found and all list it, `unknown` when none is found; the JSDoc drops "Scoped to root `.mcp.json` only"
  - **UPDATE:** `buildGithubProjectAdvisory` in `.bkit/core/engine/checks/after/github.ts`: keeps the `toolsetOk` rule; the missing phrase names each file whose `X-MCP-Toolsets` omits `projects`; action step 2 names every host's MCP config with the Codex `http_headers` form inline (`Advisories self-contained`); the JSDoc's "only `--claude` writes root `.mcp.json`" line is rewritten to the current rule
  - **UPDATE:** `.bkit/core/engine/checks/after/github.test.ts`: new `detectProjectsToolset` and advisory cases
  - **UPDATE:** `.bkit/core/engine/commands/install/check.integration.test.ts`: a board-sync case in `describe("#1041 — host-neutral MCP and drift checks")`
  - **UPDATE:** `.bkit/core/.bkit/install.md`: the `github-project-board-sync-unconfigured` row replaces "`.mcp.json` lacks the `projects` toolset when Claude is installed" with any host's MCP config lacking it, named in the advisory, and keeps the Claude-only rule for a config with no header
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the seven tests below pass; the existing `github.test.ts` cases, including `buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json`, pass unchanged; the clean half of the integration case (no advisory on a fresh `--cursor --tracker=github` install with a board URL) passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `detectProjectsToolset > is missing when only .cursor/mcp.json omits projects` fails on the toolset reading `unknown`
    - `.bkit/core/engine/checks/after/github.test.ts` `detectProjectsToolset > is present when only .opencode/opencode.json lists projects` fails on the toolset reading `unknown`
    - `.bkit/core/engine/checks/after/github.test.ts` `detectProjectsToolset > is missing when .mcp.json lists projects and .cursor/mcp.json does not` fails on the toolset reading `present`
    - `.bkit/core/engine/checks/after/github.test.ts` `detectProjectsToolset > is missing when Codex http_headers omit projects` fails on the toolset reading `unknown`
    - `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory > names .cursor/mcp.json on a cursor-only install whose header lacks projects` fails on no advisory being returned
    - `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory > action names every host's MCP config` fails on the action naming only the root `.mcp.json`
    - `.bkit/core/engine/commands/install/check.integration.test.ts` `#1041 — host-neutral MCP and drift checks > cursor-only board install without the projects toolset names .cursor/mcp.json` fails on the `bkit check` output lacking "github-project-board-sync-unconfigured"

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Explain drift in the Codex and Antigravity hook files, `plugin.json` and `GEMINI.md` (items 5 and 6)
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **READ:** `detectTier2JsonDrift` in `.bkit/core/engine/checks/before/files.ts`: deep containment against the raw template
  - **READ:** `detectTier2TextDrift` in `.bkit/core/engine/checks/before/files.ts`: managed-block comparison, `{{TOKEN}}` lines skipped
  - **READ:** `findTemplateSource` in `.bkit/core/engine/checks/before/files.ts`: the `.bkit/shared/` lookup for each new path
  - **READ:** `.bkit/core/engine/install/modules/codex.ts`: the `writeTier2JsonContained` call for `.codex/hooks.json`
  - **READ:** `.bkit/core/engine/install/modules/antigravity.ts`: the `writeTier2JsonContained` calls for the plugin JSON files and the `writeTier2` call for `GEMINI.md`
  - **UPDATE:** `.bkit/core/engine/checks/before/files.ts`: export `JSON_DRIFT_PATHS` (`.claude/settings.json`, `.cursor/hooks.json`, `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json`, `.agents/plugins/bkit/plugin.json`) with a comment that it lists the deep-contained raw-template files and that per-tracker or per-provider renders stay off it; add `"GEMINI.md"` to `MARKERED_TEXT_DRIFT_PATHS`
  - **UPDATE:** `runPreflight` in `.bkit/core/engine/checks/before/index.ts`: the JSON drift loop iterates `JSON_DRIFT_PATHS`
  - **UPDATE:** `.bkit/core/engine/checks/before/files.test.ts`: new `runPreflight` drift cases and a `JSON_DRIFT_PATHS` guard beside "MARKERED_TEXT_DRIFT_PATHS holds no template path"
  - **UPDATE:** `.bkit/core/engine/commands/install/check.integration.test.ts`: drift cases in `describe("#1041 — host-neutral MCP and drift checks")`, one drifted file per finding id
  - **DONE WHEN:** the six tests below pass; `files.test.ts` `JSON_DRIFT_PATHS holds no template path and each entry resolves to a shipped source` passes; `check.integration.test.ts` `clean --codex --antigravity install checks with exit 0 and no drift explanation` passes; the existing `files.test.ts`, `files.integration.test.ts`, `doctor.integration.test.ts` and `check.integration.test.ts` `bkit check — antigravity detected from any plugin file` cases pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-json-drift for .codex/hooks.json` fails on no finding naming ".codex/hooks.json is missing bkit-owned content"
    - `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-json-drift for the Antigravity plugin hooks.json` fails on no finding naming ".agents/plugins/bkit/hooks.json is missing bkit-owned content"
    - `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-json-drift for the Antigravity plugin.json` fails on no finding naming ".agents/plugins/bkit/plugin.json is missing bkit-owned content"
    - `.bkit/core/engine/checks/before/files.test.ts` `runPreflight reports tier2-text-drift for GEMINI.md` fails on no finding naming "GEMINI.md has a bkit-managed block missing"
    - `.bkit/core/engine/commands/install/check.integration.test.ts` `#1041 — host-neutral MCP and drift checks > codex hooks.json drift names the file and missing keys` fails on the `bkit check` output lacking ".codex/hooks.json is missing bkit-owned content"
    - `.bkit/core/engine/commands/install/check.integration.test.ts` `#1041 — host-neutral MCP and drift checks > antigravity hooks.json and GEMINI.md drift are both explained` fails on the `bkit check` output lacking "GEMINI.md has a bkit-managed block missing"

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Rebuild `dist/`, re-render the doc mirror and dogfood on a fresh consumer
  - **READ:** `.agents/rules.md`: § Engine builds, § Install to mirror, § Verify before complete
  - **UPDATE:** `dist/checks/after/auth.js`: regenerated by `pnpm build`
  - **UPDATE:** `dist/checks/after/github.js`: regenerated by `pnpm build`
  - **UPDATE:** `dist/checks/tips/detect.js`: regenerated by `pnpm build`
  - **UPDATE:** `dist/checks/tips/catalogue.js`: regenerated by `pnpm build`
  - **UPDATE:** `dist/checks/before/files.js`: regenerated by `pnpm build`
  - **UPDATE:** `dist/checks/before/index.js`: regenerated by `pnpm build`
  - **UPDATE:** `.bkit/install.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** `pnpm build` succeeds and `pnpm bkit:check:dist` passes; `pnpm tsx .bkit/core/engine/cli.ts upgrade` leaves `.bkit/install.md` matching its source; `node dist/cli.js check` in this repo exits 0 with no `tier2-json-drift` or `tier2-text-drift`; a packed tarball (`pnpm pack`) installed with `--opencode=openrouter --tracker=github`, `--codex` and `--antigravity` into fresh scratch consumers shows the Concrete Example's two findings when `BKIT_GH_TOKEN` is unset and `projects` is removed, and a clean `--codex --antigravity` scratch install checks with exit 0.
  - **TEST FIRST:** n/a — rebuild, doc-mirror render and dogfood only; no behaviour change of its own

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** not applicable — no logs or spans; findings surface in `bkit check` / `bkit doctor` output.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` (typecheck, lint, format, prose and slop checks, unit coverage, integration) and `node dist/cli.js check` pass.
- [ ] **Test Synchronization:** no E2E tier exists here. Existing tests run alongside unchanged: `checks/after/github.test.ts` § installed-host gating, `checks/tips/detect.test.ts` § `listMcpServers`, `audits/templates/mcp-toolsets.test.ts`, `checks/before/files.integration.test.ts`, `commands/install/doctor.integration.test.ts`, and `checks/after/index.test.ts` (its `vi.hoisted` `child_process` mock gains entries only if the new code calls a function it does not mock).
- [ ] **Build Configuration:** `tsconfig.json` `exclude` holds `**/*.test.ts`, so no test file reaches `dist/`; `pnpm bkit:check:dist` confirms `dist/` matches the sources.
- [ ] **Unit (`checks/after/auth.test.ts`, `checks/tips/catalogue.test.ts`, `checks/tips/detect.test.ts`, `checks/after/github.test.ts`, `checks/before/files.test.ts`):** temp-folder fixtures per host config; no shared state between cases; `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` points at a temp file so the user's real `~/.gemini` config is never read.
- [ ] **Integration (`commands/install/check.integration.test.ts`):** spawned real `install` and `check` against a temp consumer with `package.json` and `.git`; the token case strips `CI` and `BKIT_GH_TOKEN` from the child env; each case uses `localLimit(180_000)` like the existing Antigravity case.
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a fresh scratch folder (`git init`, a minimal `package.json`), install the packed tarball with `bkit install --opencode=openrouter --tracker=github`, set `bkit.tracker.github.project` to a board URL, remove `projects` from `X-MCP-Toolsets` in `.opencode/opencode.json`, and run `env -u BKIT_GH_TOKEN -u CI bkit doctor`: both `gh-mcp-token-unset-shell` and `github-project-board-sync-unconfigured` appear, and the second names `.opencode/opencode.json`.
- [ ] **Step 2:** In a second scratch folder, run `bkit install --codex --antigravity`, then `bkit check` (exit 0). Delete one bkit group from `.codex/hooks.json` and the rules line from the `GEMINI.md` managed block, rerun `bkit check`: it exits 1 and its `Detect:` lines name `.codex/hooks.json` with the missing keys and `GEMINI.md` with the missing line count.
