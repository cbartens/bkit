## Session Prompt — this run's, newer than everything below

/bkit-build #1041 publish=false

## Issue description — oldest

### Failing test or CI run

- Item 1 (`.bkit/.env.example`) now has a test that failed before the fix: `.bkit/core/engine/install/modules/index.integration.test.ts` `module dispatch: .bkit/.env.example reaches every host install`. It is fixed, see **Fix landed** below.
- Items 2 to 8 have no failing tests yet.

### What happened

`bkit install` always runs the core part of the installer, plus one part for each AI host the user names (`--claude`, `--cursor`, `--opencode`, `--codex`, `--antigravity`). There is no default host, so `bkit install --cursor` runs only core and cursor.

Some work that every consumer needs, whatever host they use, sits in the Claude part (or in the Claude and Cursor parts) instead of in core. A consumer who installs without `--claude` silently misses it. An audit of all host parts and of the checks that read their files found these cases.

**Fixed in this issue's first change**

1. **`.bkit/.env.example` was written only by the Claude part.** The file holds the placeholders for every host's tokens (`BKIT_GH_TOKEN`, tracker keys). It was written in `runClaudeModule` (`.bkit/core/engine/install/modules/claude.ts`), and its manifest entry said `module: "claude"`. The comment there claimed that the Claude part "runs everywhere", which is not true. So an install with only Cursor, OpenCode, Codex or Antigravity got no `.env.example`. The warning that tells the user to copy it to `.bkit/.env` (`detectMissingDotenv`, `.bkit/core/engine/checks/before/env.ts:45-54`) never fired either, because that check only runs when `.env.example` exists.

**Still open: checks that only look at Claude or Cursor files**

2. **Tracker setup advisories run only when `.claude/` or `.cursor/` exists.** `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` (`.bkit/core/engine/checks/after/github.ts:82-84`, `:194-196`) return early otherwise. An install with only OpenCode, Codex or Antigravity gets no tracker setup advisory and no board-sync advisory. It also misses the blocker `tracker-setup-unknown` (`github.ts:88-95`), which exists to catch a misspelled `bkit.tracker.default`. The tracker is a host-neutral `package.json` setting.
3. **`hasGithubMcpServer` reads only `.mcp.json` and `.cursor/mcp.json`** (`.bkit/core/engine/checks/after/auth.ts:37-49`). OpenCode puts its GitHub server in `opencode.json` under `mcp` (`install/modules/opencode.ts:271-273`). With OpenCode only, the `BKIT_GH_TOKEN` advisory never fires. `listMcpServers` in `.bkit/core/engine/checks/tips/detect.ts:66-79` already reads every host's MCP config and could be reused.
4. **`detectProjectsToolset` reads only the root `.mcp.json`** (`checks/after/github.ts:167-179`). It ignores `.cursor/mcp.json` and OpenCode's `X-MCP-Toolsets` header. A Cursor-only install always gets `unknown`, so the check can never confirm the `projects` toolset is there.
5. **The JSON drift check covers only `.claude/settings.json` and `.cursor/hooks.json`** (`.bkit/core/engine/checks/before/index.ts:120`). It skips `.codex/hooks.json` and Antigravity's `.agents/plugins/bkit/hooks.json` and `plugin.json`. Not yet checked: whether `bkit check`'s dry-run write list already covers them.
6. **The managed-block drift list has `CLAUDE.md` but not `GEMINI.md`** (`MARKERED_TEXT_DRIFT_PATHS`, `.bkit/core/engine/checks/before/files.ts:259-263`). Both are the same kind of root redirect file, one per host.

**Still open: one host has it, others don't**

7. **Session-start tracker guard ships only for Claude and Cursor.** `bkit-preflight.sh` is in the Claude and Cursor manifests only (`install/manifest.ts`). OpenCode and Antigravity have no session-start guard, and neither does Codex: `.bkit/shared/.codex/hooks.json` has no SessionStart entry. Codex has a recorded deferral, `docs/deferrals.jsonl` key `` `719-codex-cloud-session-start-guard` ``. No deferral or decision is recorded for OpenCode or Antigravity, so it is not written down whether this is on purpose.
8. **Codex and Antigravity get no tracker MCP server.** Neither part writes any MCP config (`install/modules/codex.ts`, `install/modules/antigravity.ts`). A Codex-only consumer with `--tracker=github` has no tracker MCP server. It is not recorded whether this is by design.

**Not defects, worth tidying (lower priority)**

- The shared tracker-MCP helpers `reconcileMcpJson` and `buildMcpJson` live in `claude.ts:297-358`, and both cursor and upgrade import them from there. They work, but they are shared logic inside a host part.
- `cloud.ts:28-55` (`setConsumerBkitField`) repeats the `package.json` read-modify-write from `commands/install/install.ts:422-466`, and does not record the write in the write list.

**Checked and correctly host-owned:** `CLAUDE.md` and `GEMINI.md` (each host's root redirect). `.mcp.json`, `.cursor/mcp.json` and the `mcp` block in `opencode.json` (each host's MCP config format). `.claude/settings.json` and `.cursor/cli.json` (host permission formats). Each host's `bkit-cloud.md`. The gateguard, readguard and guardrails hooks, which every host gets in its own format. All migrations, the `package.json` scripts, `.bkit/allowlist.json`, `.gitignore`, `.gitattributes`, `.bkit/*.md` and `.bkit/version` are already in core.

### What should happen

Anything a consumer needs whatever host they use gets installed, migrated and checked by core, or by every host that can use it. A check that reads host files reads them for every installed host, not just Claude and Cursor.

### Steps to reproduce

Item 1, before the fix:

```bash
mkdir consumer && cd consumer && git init && npm init -y
npm install @cbartens/bkit
npx bkit install --cursor
ls .bkit/.env.example   # missing
```

Items 2 to 8: install with only `--opencode`, `--codex` or `--antigravity`, then read the advisories from `bkit check`. Each item names the check that stays silent.

### Affected area

- `.bkit/core/engine/install/modules/`
- `.bkit/core/engine/install/manifest.ts`
- `.bkit/core/engine/checks/after/{github,auth}.ts`
- `.bkit/core/engine/checks/before/{index,files}.ts`

### Fix landed (item 1)

- `.bkit/.env.example` is now one of core's shared files: `CORE_SHARED_FILES` in `.bkit/core/engine/install/modules/core.ts`, written whole like the other files core owns outright. The copy step is removed from `runClaudeModule`.
- The manifest entry moved from the Claude manifest to the core manifest. The result:
  - `bkit uninstall --claude` (or any other single host) now leaves the file in place.
  - A full `bkit uninstall` removes it, as long as it still matches the recorded hash.
  - Upgrade refreshes it for every host.
- Tests:
  - New: `index.integration.test.ts` checks that core alone, and each of the five hosts, writes the file. It also checks that a re-install overwrites a consumer's edit, in both dry-run and live mode. That test moved there from `claude.integration.test.ts`.
  - `uninstall.test.ts`: the hash-guard tests now uninstall through `core`. A new test checks that a `--claude` or `--cursor` uninstall leaves the file alone.
- Docs: the `bkit help` text and the file table in `.bkit/core/.bkit/README.md` now list the file under core.
- Live check, on a packed tarball in an empty project:
  - `bkit install --cursor` writes `.bkit/.env.example` and records its hash.
  - The copy-to-`.env` warning now fires.
  - `bkit upgrade` passes.
  - `bkit uninstall --cursor --dry-run` keeps the file, and a full `bkit uninstall --dry-run` would delete it.
- No migration is needed. Existing Claude installs already have the file, and their next upgrade records it under core. Installs without Claude get it on their next install or upgrade.

### References

- `.bkit/core/.bkit/README.md` § file ownership table
- `.bkit/core/engine/cli.ts` `resolveModules` (core is always run, hosts only when named)
- `docs/deferrals.jsonl` key `` `719-codex-cloud-session-start-guard` ``


**Audit provenance:** [#843 — Friction triage](https://github.com/cbartens/bkit/issues/843).

## Issue comment — posted 2026-11-18T01:53:22.000Z

Item 1 is fixed in commit 13169d1c8 on local `dev`. It is not pushed yet, so the commit link will not resolve until it is.

- **Changed:** `.bkit/.env.example` is now written by core (`CORE_SHARED_FILES` in `install/modules/core.ts`) and owned by the core manifest. The copy step is gone from `claude.ts`. The `bkit help` text and the file table in `.bkit/core/.bkit/README.md` now list the file under core.
- **Tests (integration and unit):**
  - New in `index.integration.test.ts`: core alone and each of the five hosts write the file, and a re-install overwrites a consumer's edit in dry-run and live mode.
  - `uninstall.test.ts`: a `--claude` or `--cursor` uninstall now leaves the file alone.
  - All 10 affected test files pass, 782 tests.
- **Live check on a packed tarball:**
  - `bkit install --cursor` writes the file, and the copy-to-`.env` warning fires.
  - `bkit upgrade` puts a deleted copy back.
  - `uninstall --cursor` keeps the file, and a full uninstall removes it.

Items 2 to 8 are still open.

## Issue comment — posted 2026-11-18T02:22:36.000Z

Items 2 to 7 are fixed in commit b6cd640a3 on the local branch `feat/1041-host-neutral-core` (not pushed). Item 1 landed earlier in 13169d1c8 on local `dev`.

**What changed**

- **Items 2–3:** the tracker setup and board-sync advisories (and the `tracker-setup-unknown` blocker) now run when any host is installed, not only when `.claude/` or `.cursor/` exists. `hasGithubMcpServer` reads every host's MCP config.
- **Item 4:** the `projects` toolset check reads `.mcp.json`, `.cursor/mcp.json` and `.opencode/opencode.json`. The advisory names the file that lacks the toolset.
- **Items 5–6:** `bkit check` now explains drift in `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json`, `.agents/plugins/bkit/plugin.json` and the `GEMINI.md` managed block. Before this, `check` still failed on that drift, because it counts the repair install would make, but it did not say which keys were missing.
- **Item 7:** by design, and now documented in `.bkit/cloud.md` § Session guard per tracker. The guard only acts in cloud sessions. On the GitHub-runner path (OpenCode, Codex), `bkit-cloud.yml` reads the `bkit:auto` label before any agent starts. Antigravity has no cloud agent.

**Checked**

- Unit and integration tests: 364 passed across the 8 affected test files.
- Live run from a packed tarball:
  - OpenCode-only, Codex-only and Antigravity-only installs each get `.bkit/.env.example`, `tracker-setup-github` and the board-sync advisory.
  - A broken `.codex/hooks.json`, Antigravity `hooks.json` and `GEMINI.md` each fail `bkit check` with the file named.
  - On OpenCode, a board URL plus the `projects` toolset in `opencode.json` silences the board-sync advisory.
- `bkit check` on the repo is clean.

**Still open: item 8 (owner decision)**

Both hosts can read project-level MCP config:

- **Codex:** `.codex/config.toml` `[mcp_servers.github]`, with `bearer_token_env_var`. It loads only in trusted projects.
- **Antigravity:** `.agents/mcp_config.json`, keyed `serverUrl`. It is not verified that Antigravity expands an env var in a header.

Writing them is new install surface for two hosts. That means a TOML managed-block writer, tracker-switch cleanup, uninstall and drift handling, and a live check on each host. It is not built here.

Sources: https://developers.openai.com/codex/mcp , https://antigravity.google/docs/mcp

## Issue comment — posted 2026-11-18T08:40:46.000Z

Item 8 (Codex and Antigravity have no tracker MCP server) is built in e321fe5c6 on `feat/1041-host-neutral-core`. It is not pushed yet.

**What install writes now**

- **Codex:** a bkit block at the end of `.codex/config.toml` holding `[mcp_servers.<tracker>]`. bkit builds the block from the same `.bkit/shared/.mcp.json` entry Claude uses, so the server definitions live in one place. The GitHub token is written as `bearer_token_env_var = "BKIT_GH_TOKEN"`, so the file holds no secret.
  - A tracker switch re-renders the block, and tracker `none` removes it.
  - If you already have your own `[mcp_servers.github]` table, bkit leaves the file alone and warns, because a second table with the same name breaks the TOML.
  - The block carries the `bkit:managed` version line, so `bkit check` sees when it is stale.
- **Antigravity:** a new plugin file, `.agents/plugins/bkit/mcp_config.json`. bkit owns one entry in it, the same way it does in `.mcp.json`. The token is declared as a plugin variable, so Antigravity asks for it in the plugin setup dialog and the file holds no secret. Antigravity shows the server as `bkit_github`.

Both files are wired into upgrade, uninstall, the tracker switch, the MCP preflight checks and the board-sync check for the `projects` toolset. bkit's own `.codex/config.toml` now gets its github server from bkit's block instead of a hand-written table.

**Verified**

- Unit tests: 14 new ones for the Codex block, plus new Antigravity and header-reading tests. The install, upgrade, check, preflight and cloud-env integration suites pass.
- Install from a packed tarball in a clean folder, Codex only:
  - The real `codex mcp list`, run with a throwaway Codex home that trusts the folder, shows the github server reading its token from `BKIT_GH_TOKEN`.
  - After a switch to linear it shows linear, and a line I added above the block was kept.
  - An edited block makes `bkit check` exit 1.
  - Tracker `none` and uninstall both leave only my own line.
- The same, Antigravity only: `agy plugin validate` passes the plugin, including "mcpServers: 1 processed". Switch, drift, `none` and uninstall behave like `.mcp.json`.

**Not verified**

- Whether declaring a plugin variable keeps the whole bkit plugin (hooks and skills too) switched off until someone enters the token in the setup dialog. That needs a real Antigravity session. If it does, the hooks would not run until the token is in.
- Codex needs a trusted project and a shell where direnv has loaded `.bkit/.env`. The setup advisory says so; I did not check a live call against GitHub.

**Differences left on purpose**

- On a tracker switch, the JSON files keep an unedited github entry, because the workflows fall back to the github server for PRs and CI under every tracker. The Codex block is rendered whole for the current tracker, so on Codex the github server goes away on a switch.
- The "What install writes" table in `.bkit/README.md` has no rows for any Codex or Antigravity file. That gap was already there; this change does not add them.

## Issue comment — posted 2026-11-24T07:47:43.000Z

2026-11-24 · Tracker organisation

Filed [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041) as a **Bug** under [#751 — Area: Installation and upgrades](https://github.com/cbartens/bkit/issues/751) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#843](https://github.com/cbartens/bkit/issues/843).

Former parent: [#843](https://github.com/cbartens/bkit/issues/843).

Status: Done · Priority: High · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-12-18T06:41:13.000Z

Reopening and moving to `v6.4` under [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283).

### Remaining five-host parity gaps on `dev`

Only item 1 (`.bkit/.env.example`) landed on `dev` (`13169d1c8`), and item 2 (`buildTrackerSetupAdvisory` / `buildGithubProjectAdvisory`) was later fixed by [#1121 — Enable tracker advisories and diagnostics for Antigravity](https://github.com/cbartens/bkit/issues/1121). Items 3–8 from the local branch `feat/1041-host-neutral-core` never landed on `dev`:

- **Item 3:** `hasGithubMcpServer` (`.bkit/core/engine/checks/after/auth.ts:37-48`) still reads only `.mcp.json` and `.cursor/mcp.json` (misses OpenCode, Codex, and Antigravity).
- **Item 4:** `detectProjectsToolset` (`.bkit/core/engine/checks/after/github.ts:166-178`) still reads only `.mcp.json` (misses Cursor, OpenCode, Codex, and Antigravity).
- **Item 5:** JSON containment drift checks (`.bkit/core/engine/checks/before/index.ts:121-125`) still check only `.claude/settings.json` and `.cursor/hooks.json` (miss `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json`, and `.agents/plugins/bkit/plugin.json`).
- **Item 6:** `MARKERED_TEXT_DRIFT_PATHS` (`.bkit/core/engine/checks/before/files.ts:268-272`) still covers `AGENTS.md`, `CLAUDE.md`, and `.gitignore` (misses `GEMINI.md`).
- **Item 7:** Session-start tracker guard (`bkit-preflight.sh`) still ships only for Claude and Cursor (`.bkit/core/engine/install/manifest.ts:169`, `:374`) — close parity or record a verified host limitation for Codex, OpenCode, and Antigravity.
- **Item 8:** Codex and Antigravity still get no tracker MCP server written on install (coordinate `.codex/config.toml` with [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282)).

Please review the reopened scope; routed to `next:plan` so all remaining items land with five-host parity.

## Issue comment — posted 2026-12-18T12:36:08.000Z

## Owner answer, 2026-12-18: split the remaining items

The owner's exact words: "all as recommended", given in the [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) manager chat on 2026-12-18 and relayed by the #1094 manager. The question was: split this issue so items 3-6 land now as a change, and items 7-8 are planned after [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282). Answer: **yes**.

- **Items 3-6 land now as one change:** `hasGithubMcpServer` and `detectProjectsToolset` read every host's MCP config, the JSON drift checks cover the Codex and Antigravity hook files, and `MARKERED_TEXT_DRIFT_PATHS` covers `GEMINI.md`. These four are check-side fixes with no dependency on other open work.
- **Items 7-8 are planned after #1282:** the session-start tracker guard for Codex, OpenCode and Antigravity, and writing a tracker MCP server for Codex and Antigravity on install. Item 8 writes into `.codex/config.toml`, which #1282 is the first change to ship, so these wait for it to land.

Parent: [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283).

## Issue comment — posted 2026-12-18T23:37:18.000Z

## Scope revision (owner, 2026-12-19)

Per the owner's re-check on [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283#issuecomment-7856284579):

### Changed items
- **Items 3–6 (unchanged, land now):** `hasGithubMcpServer` (`.bkit/core/engine/checks/after/auth.ts`), `detectProjectsToolset` (`.bkit/core/engine/checks/after/github.ts`), JSON containment drift checks for `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json`, and `.agents/plugins/bkit/plugin.json` (`.bkit/core/engine/checks/before/index.ts`), and `GEMINI.md` in `MARKERED_TEXT_DRIFT_PATHS` (`.bkit/core/engine/checks/before/files.ts`).
- **Item 8 (narrowed, waits on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282)):** write the tracker MCP server on install for **Codex** (`.codex/config.toml`). For **Antigravity**, verify whether `.agents/plugins/bkit/mcp_config.json` expands `${BKIT_GH_TOKEN}` in Streamable HTTP headers before writing an entry; if not, keep Antigravity tracker MCP documented as manual `agy mcp add` rather than writing a broken plugin entry.

### Dropped
- **Item 7 (shipping `bkit-preflight.sh` to Codex, OpenCode, and Antigravity):** dropped as a verified cloud/hook boundary. All three hosts already ship their own rules-read hooks (`bkit-rules.cjs` / `bkit-rules.js`). `bkit-preflight.sh`'s tracker opt-in guard only applies to cloud background sessions that inject `LINEAR_ISSUE_ID` / `GITHUB_ISSUE_ID` at session start (Claude on the web and Cursor Cloud Agents). OpenCode has no `SessionStart` event; `bkit-cloud.yml` jobs (Codex and OpenCode) are already gated by the workflow's `context` job; Codex Cloud hooks are unproven and Antigravity Remote Agents have no bkit dispatch. Documented in `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/cloud.md`.

Please review this revision.

## Issue comment — posted 2026-12-19T09:50:29.000Z

## Plan revision (owner answers, 2026-12-19)

The owner's answer, relayed by the #1094 manager: "1041 as per your recommendations". The plan `docs/plans/202612/1041-host-neutral-install-plan.md` is updated in place on `feat/1041-host-neutral-install` (commit `c25cf29ad`, not yet landed). This text supersedes earlier comments that describe the old plan.

### Changed

- **Acceptance Scenario (Q1 A):** the drafted Narrative and Success Criteria are now the plan's contract. Criterion 1 names only `.opencode/opencode.json` and `.codex/config.toml` (see Q4).
- **Task 1, the token warning (Q4 B):** `hasGithubMcpServer` counts a `github` server in `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json` and `.codex/config.toml`, and skips Antigravity plugin configs. Antigravity plugin config does not expand shell variables, so the `.bkit/.env` fix would not work there. Antigravity is still counted for the board-sync toolset check (Tasks 2 and 3).
- **Task 1 test:** `returns true for a github server only in an enabled Antigravity plugin` became `returns false for a github server only in an Antigravity plugin`. It moved from `TEST FIRST` to a `DONE WHEN` guard, because it already passes against today's code and could never be recorded failing first.
- **Task 3 (Q5 A):** also fixes the `tracker-setup-github` advisory's last sentence so it names each host's MCP config, not only `.mcp.json` and `.cursor/mcp.json`. One new `TEST FIRST` test: `buildTrackerSetupAdvisory > tracker-setup-github action names every host's MCP config`.
- **Text:** Process Sketch line 1, the Antigravity edge case, the Breaking Changes behaviour row, the `gh-mcp` tip and the `install.md` row no longer offer Antigravity users the token fix.
- **Confirmation boxes:** Acceptance Scenario, Breaking Changes (including the four sensitive check detector files) and Open Questions & Assumptions are ticked.
- **Ledgers:** decision `1041-mcp-checks-read-every-host-config` revised, decision `1041-tracker-setup-github-action-names-every-host` added, deferral `1041-tracker-setup-github-action-names-claude-cursor-only` closed.
- **Size:** still one group, 5 tasks and 25 `TEST FIRST` tests. No task was renumbered.

### Unchanged

- **Q2 A:** #1041 stays open after this change ships; item 8 is planned here again once #1282 lands. Deferral `1041-codex-antigravity-tracker-mcp-install` is still blocked on #1282.
- **Q3 A:** both tidy-up refactors stay out, recorded by their two deferral rows.

### Dropped

- `Out of Scope` row for the `tracker-setup-github` action text: now in Task 3 (Q5 A).

Please review the revision.

## Plan — docs/plans/202612/1041-host-neutral-install-plan.md — last committed 2026-12-19T10:35:06.000Z

<!-- bkit:anchor
baseSha: 8c8b7c1c9f057d416ecf2552f4323bc25c34d089
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A consumer who installed bkit for any host (Claude, Cursor, OpenCode, Codex or Antigravity) runs `bkit check` or `bkit doctor` and gets the same GitHub-token, board-sync and drift findings a Claude user gets, each naming the host file at fault.

### Success Criteria

1. With a `github` MCP server only in `.opencode/opencode.json` or `.codex/config.toml`, an unset `BKIT_GH_TOKEN` raises `gh-mcp-token-unset-shell`.
2. With a board URL set, a `github` server whose `X-MCP-Toolsets` lacks `projects` in any host's MCP config raises `github-project-board-sync-unconfigured`, naming that file.
3. Bkit content missing from `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json` or `.agents/plugins/bkit/plugin.json` raises `tier2-json-drift`, naming the file and the missing keys.
4. A `GEMINI.md` managed block missing a template line raises `tier2-text-drift`, naming `GEMINI.md`.
5. A clean install for any host raises no `tier2-json-drift` or `tier2-text-drift` finding, and `bkit check` exits 0.

### Process Sketch

- **WHEN** a consumer installed with only `--opencode` or `--codex` has a `github` MCP server in that host's config and `BKIT_GH_TOKEN` unset **→ THEN** `bkit doctor` reports `gh-mcp-token-unset-shell`.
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
| Antigravity-only install with `github` in an enabled `.agents/plugins/<name>/mcp_config.json` | Counts for the toolset check only. The token advisory does not count it, because Antigravity plugin config does not expand `${BKIT_GH_TOKEN}` (`.bkit/core/.bkit/providers.md:637`). A plugin whose `plugin.json` has `disabled: true` or `enabled: false` does not count. |
| A `github` entry with `enabled: false` (JSON or TOML) or `disabled: true` | Not counted, so the token advisory stays silent and its header is not read. |
| `github` only in the user-global `~/.gemini/config/mcp_config.json` | Not counted: these checks stay repo-local (decision `1123-antigravity-mcp-detection-and-env-isolated-global-path`). |
| `.mcp.json` lists `projects`, `.cursor/mcp.json` does not | The toolset reads `missing`, and the advisory names `.cursor/mcp.json` only. |
| No host config sets the toolset header, and Claude is not installed | The toolset reads `unknown`, and the toolset part stays silent (the #1121 rule, unchanged). |
| Claude installed and `.mcp.json` absent | The toolset reads `unknown`, and the advisory still fires (unchanged). |
| A malformed `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` or `mcp_config.json` | Skipped with no throw. A malformed file is reported by other checks. |
| A Codex `http_headers` table that also carries an `Authorization` value | Only the `X-MCP-Toolsets` value is read. No other header value reaches a finding or the output. |
| A Codex `[mcp_servers.x.http_headers]` sub-table with no `[mcp_servers.x]` table | Creates no server entry: `listMcpServers` and `codexUnapprovedMcpServers` return what they return today. |
| Clean `bkit install --codex --antigravity` | No `tier2-json-drift` or `tier2-text-drift` for the newly checked files, and `bkit check` exits 0. |
| The consumer adds their own event group to `.codex/hooks.json` or a key to `plugin.json` | No drift: containment allows extra keys and groups. |
| A consumer-owned `.codex/hooks.json` in a repo where bkit never installed Codex | `tier2-json-drift` names it, as it already does for `.claude/settings.json` and `.cursor/hooks.json` (the loop has no installed-host gate). Advisory only: the exit code is unchanged. Gating the JSON drift paths on the installed host is `Out of Scope`. |
| `GEMINI.md` with no bkit markers | Consumer-owned: no `tier2-text-drift` advisory. The install dry-run still counts the block append as a write, so `bkit check` exits 1 before and after this change. |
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
| `dist/` matches its sources, and after `pnpm tsx .bkit/core/engine/cli.ts upgrade` `node dist/cli.js check` exits 0 with no `DRIFT DETECTED` | Static | `scripts/gate/bkit-check-dist.mjs` (`pnpm bkit:check:dist`) and `node dist/cli.js check` | 5 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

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
| Behaviour | `hasGithubMcpServer` counts OpenCode and Codex servers, never counts an Antigravity plugin server, and stops counting disabled entries | Consumers on OpenCode or Codex start seeing `gh-mcp-token-unset-shell` / `-empty-shell` when the token is unset. An Antigravity-only consumer sees no token advisory, as today, because plugin config does not expand `${BKIT_GH_TOKEN}` (`.bkit/core/.bkit/providers.md:637`). A consumer with a disabled `github` entry stops seeing it. |
| Behaviour | `detectProjectsToolset` reads every host's header | A consumer with a board whose Cursor, OpenCode, Codex or Antigravity header lacks `projects` starts seeing `github-project-board-sync-unconfigured`. |
| Behaviour | `bkit check` explains JSON drift in three more files and text drift in `GEMINI.md` | Drift in the three JSON files and in the `GEMINI.md` managed block already made `bkit check` exit 1, because the install dry-run counts the repair as a write (`install/write.ts:1207-1214`, `commands/install/check.ts:55-73`). The exit code does not change; the `Detect:` line naming the file and the missing keys or line count is new. A consumer-owned `.codex/hooks.json` without bkit's groups now gets a `tier2-json-drift` advisory, as `.claude/settings.json` and `.cursor/hooks.json` already do. |
| Text | `github-project-board-sync-unconfigured` detect and action text | They name every host's MCP config instead of root `.mcp.json`. |
| Text | The `gh-mcp` tip text | It names the Claude, Cursor, OpenCode and Codex MCP configs instead of `.mcp.json` / `.cursor/mcp.json`, and leaves out the Antigravity plugin config, which the token check does not count. |
| Text | The `tracker-setup-github` action text | Its last sentence names each host's MCP config instead of `.mcp.json` and `.cursor/mcp.json`. |

**Sensitive-file changes:** Under `Sensitive files` ("files controlling checks … when unsure, treat the file as sensitive"), the plan treats the four `bkit check` / `bkit doctor` detector files as sensitive. The owner approved these four changes on 2026-12-19. Each change widens what the check reads or corrects its text; none skips, softens or removes a finding.

- `.bkit/core/engine/checks/before/index.ts`: the JSON drift loop (lines 123-126) iterates `JSON_DRIFT_PATHS` (five files instead of two).
- `.bkit/core/engine/checks/before/files.ts`: adds `JSON_DRIFT_PATHS`, and adds `GEMINI.md` to `MARKERED_TEXT_DRIFT_PATHS`.
- `.bkit/core/engine/checks/after/auth.ts`: `hasGithubMcpServer` reads `listMcpServers` and skips Antigravity plugin entries.
- `.bkit/core/engine/checks/after/github.ts`: `detectProjectsToolset` reads every host's header; the board-sync advisory text names the files; the `tracker-setup-github` action names each host's MCP config.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Narrative and Success Criteria:** #1041 is filed as a bug, so it has no Narrative or Success Criteria fields, and there is no design. The plan cannot write the testable contract itself, so you need to supply it. A draft built only from the issue's `What should happen` and your 2026-12-19 scope revision was offered. → Resolved by the owner on 2026-12-19: A) accept the draft as written, with criterion 1 dropping the Antigravity plugin config (Q4 B).
  - A) Accept the draft as written — the contract matches the issue's own words and the four in-scope items, and every line maps to rows in the `Derived Test Matrix`.
  - B) Write your own Narrative and Success Criteria — fits a different emphasis, but needs a re-check of the matrix against it.
  - Recommended: A) — it restates your own 2026-12-18 and 2026-12-19 answers (`Decision order` step 2), and adds nothing beyond them.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
  - The accepted text is in `### Narrative` and `### Success Criteria`.
  - Each criterion maps to `Derived Test Matrix` rows: 1 → Task 1 rows; 2 → Task 3 rows; 3 and 4 → Task 4 `runPreflight` and drift integration rows; 5 → the clean `--codex --antigravity` integration row. Criterion 5 excludes the token and board-sync findings, because a clean GitHub-tracker install still raises `github-project-board-sync-unconfigured` with no board URL (`checks/after/github.ts:181-213`), and criterion 1 requires `gh-mcp-token-unset-shell` when the token is unset.
- **Q2 — Where item 8 lives once items 3 to 6 land:** Item 8 (a tracker MCP server written on install for Codex, and a verified Antigravity entry) cannot start until #1282 lands. Something has to keep it visible after this change ships. → Resolved by the owner on 2026-12-19: A) keep #1041 open after this change ships, and run `/bkit-plan #1041` again for item 8 once #1282 lands.
  - A) Keep #1041 open after this change ships, and run `/bkit-plan #1041` again for item 8 once #1282 lands — no new issue, but the ship step must leave #1041 open.
  - B) You file a new issue for item 8 under #1283, and #1041 closes when this change ships — one issue per change, but it needs an owner action.
  - Recommended: A) — your 2026-12-18 answer split this issue so that items 7 and 8 "are planned after #1282" inside it (`Decision order` step 2). The deferral row `1041-codex-antigravity-tracker-mcp-install` records it either way.
  - Default if unanswered: the plan assumes A.
- **Q3 — The two tidy-up items in the issue:** The issue lists two clean-ups that change no behaviour, as "not defects, worth tidying (lower priority)": moving the shared tracker setup helpers out of the Claude part of the installer, and making the cloud part of the installer reuse the shared `package.json` writer. Neither changes what a consumer sees. The helpers are `reconcileMcpJson` and `buildMcpJson` in `install/modules/claude.ts`, and the writer call is `setConsumerBkitField` in `install/modules/cloud.ts`. → Resolved by the owner on 2026-12-19: A) leave both out of this change; the two deferral rows stay open.
  - A) Leave both out of this change. The deferral rows `1041-tracker-mcp-helpers-live-in-claude-module` and `1041-cloud-consumer-bkit-field-write-duplicated` record them — keeps this change to the four check fixes.
  - B) Add them as a second task group — closes the issue text in full, but adds install-module refactors with no failing test to a check-only change.
  - Recommended: A) — `Scope discipline`, and your 2026-12-18 answer defines this change as "items 3-6" (`Decision order` steps 1 and 2).
  - Default if unanswered: the plan assumes A.
- **Q4 — Should an Antigravity plugin's GitHub server trigger the token warning?** Your 2026-12-18 wording says the token check misses Antigravity, so the plan counts a GitHub server in a repo-local Antigravity plugin config. But the warning's fix is "set the token in `.bkit/.env` and run `direnv allow`", and Antigravity plugin config does not read shell variables: a `${BKIT_GH_TOKEN}` in its headers is sent as literal text unless declared in `variables` (`.bkit/core/.bkit/providers.md:637`). For an Antigravity-only user, the warning would give a fix that cannot work. The toolset check (Tasks 2 and 3) reads a fixed header with no variable in it, so it works on Antigravity either way. → Resolved by the owner on 2026-12-19: B) count Antigravity plugin servers only for the toolset check, and leave them out of the token warning (decision `1041-mcp-checks-read-every-host-config`).
  - A) Count Antigravity plugin servers for the token warning too, as your wording says — matches the issue text, but an Antigravity-only user is told to apply a fix that has no effect.
  - B) Count Antigravity plugin servers only for the toolset check, and leave them out of the token warning until item 8 checks how Antigravity handles the token — the warning never gives a fix that cannot work; an Antigravity-only user gets no token warning, as today.
  - Recommended: B) — `Decision order` step 3: `.bkit/core/.bkit/providers.md:637` states that Antigravity plugin config does not expand environment variables, and `Out of Scope` row 1 already leaves that verification to item 8. It departs from your 2026-12-18 wording, so the choice is yours.
  - Default if unanswered: the plan stops at Gate 1 until you answer. A ships a fix instruction that cannot work, and B departs from your wording.
  - The plan follows B: criterion 1 and Process Sketch line 1 leave out Antigravity; the Antigravity Edge Cases row says the plugin server counts for the toolset check only; `hasGithubMcpServer` skips Antigravity plugin entries instead of calling plain `hasMcpServer(cwd, "github")`; the `Breaking Changes` behaviour row and the `gh-mcp` tip and `install.md` text leave out Antigravity.
  - The Task 1 test `returns true for a github server only in an enabled Antigravity plugin` became `returns false for a github server only in an Antigravity plugin`. It sits in Task 1's `DONE WHEN` as a guard, not in `TEST FIRST`: today's `hasGithubMcpServer` already returns false there, so the test cannot fail before the change.
- **Q5 — Should the general GitHub setup advice name every host's file?** Every GitHub-tracker user sees a setup advisory that ends "Ensure the `github` MCP server is configured in `.mcp.json` and `.cursor/mcp.json`". OpenCode, Codex and Antigravity users see it too (#1121), so it points them at files their host does not read. It is the `tracker-setup-github` action in `buildTrackerSetupAdvisory`, `.bkit/core/engine/checks/after/github.ts:103`, the file Task 3 edits. → Resolved by the owner on 2026-12-19: A) fix the sentence inside Task 3 so it names each host's MCP config, with a `TEST FIRST` case; deferral row `1041-tracker-setup-github-action-names-claude-cursor-only` is closed (decision `1041-tracker-setup-github-action-names-every-host`).
  - A) Fix the sentence in this change, inside Task 3 — one line in a file Task 3 already edits, but it widens the change past items 3 to 6.
  - B) Leave it out, with the deferral row `1041-tracker-setup-github-action-names-claude-cursor-only`, and fix it with item 8, when Codex and Antigravity get a bkit-written server — keeps the agreed scope; those users keep seeing the wrong file names until then.
  - Recommended: B) — `Decision order` step 2: your 2026-12-18 answer defines this change as items 3 to 6, and no repo fact (step 3) or best practice (step 4) overturns it. A scope change is yours to make (step 1).
  - Default if unanswered: the plan assumes B. If that is wrong, nothing breaks in code; the advisory keeps naming only the Claude and Cursor files until item 8.
- **Assumption [check this first]:** A clean `--codex` or `--antigravity` install leaves `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json` and `.agents/plugins/bkit/plugin.json` fully containing their raw `.bkit/shared` templates: `install/modules/codex.ts:185-195` and `install/modules/antigravity.ts:168-203` write them with `writeTier2JsonContained` from the raw template, the same writer `.cursor/hooks.json` uses. → If wrong, every Codex or Antigravity consumer gets a false `tier2-json-drift`. Task 4's clean-install guard test catches it before merge.
- **Assumption [check this first]:** Codex keeps request headers in `[mcp_servers.<name>] http_headers` (bkit's own `.codex/config.toml:48`; https://developers.openai.com/codex/mcp), and Antigravity plugin MCP config keeps them in `mcpServers.<name>.headers` (the shape commit `e321fe5c6` passed `agy plugin validate` with). → If wrong for a host, its toolset reads `unknown`, and the toolset part stays silent for that host. It never fires falsely.
- **Assumption:** The #1121 rule stays: an `unknown` toolset fires only when Claude is installed (`buildGithubProjectAdvisory`, `github.ts:203`, and its tests in `github.test.ts` § installed-host gating). → If wrong, a Cursor or OpenCode install whose MCP config lost its header stays silent on the toolset part. A lost `github` server is still reported by `detectMissingMcpServers` for `.cursor/mcp.json` and by drift for `.opencode/opencode.json`.
- **Assumption:** A disabled `github` entry (`enabled: false` or `disabled: true`) no longer counts as configured, and for the toolset check neither does an entry inside a disabled Antigravity plugin, following `listMcpServers`. → If wrong, a consumer who disabled the server on purpose loses the token advisory; today any `github` key counts.
- **Assumption:** `bkit check` prints each advisory's `Detect:` text through `formatChecklist` (`checks/after/index.ts:117-160`, called from `commands/install/install.ts:559-573`), and `runPreflight` keeps only the first finding per `id` (`dedupeById`, `checks/before/index.ts:68-75`). → The Task 4 integration tests drift one file per `id` at a time, so they never depend on a second same-`id` finding surviving. If the output shape changes, those tests fail and name the gap.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach (taken).** Source: the owner's 2026-12-18 answer on #1041 ("Items 3-6 land now as one change") and the 2026-12-19 revision. The smallest change that gives the outcome is four edits on `dev`: `hasGithubMcpServer` reads the existing `listMcpServers`, skipping Antigravity plugin entries (Q4 B); one header reader in `checks/tips/detect.ts` feeds `detectProjectsToolset`; one `JSON_DRIFT_PATHS` list drives the JSON drift loop; `GEMINI.md` joins `MARKERED_TEXT_DRIFT_PATHS`. It leaves out item 8 (bkit-written tracker MCP for Codex and Antigravity) and the two tidy-up refactors. It gives up a working tracker MCP fallback on Codex-only and Antigravity-only installs until item 8 lands. It drops no safeguard, test or observability part. `Decision order` step 2.
2. **Cherry-pick `b6cd640a3` (rejected).** It rewrote the host gating that #1121 has since replaced in `github.ts`, its `dist/` no longer matches, and its header reader covers only the three JSON configs, while the 2026-12-18 comment names Codex and Antigravity for item 4. `Decision order` steps 1 and 3.
3. **Add a `headers` field to `McpServerEntry` (rejected).** It breaks exact `toEqual` assertions on `listMcpServers` (`checks/tips/detect.test.ts:56`, `:97`; `audits/templates/mcp-toolsets.test.ts:208`), and it would carry header values such as `Authorization` through a structure the tips catalogue and audits read. A separate reader that returns one named header keeps secrets out. `Decision order` steps 1 and 5 (maintainability).
4. **Separate per-check file lists in `auth.ts` and `github.ts` (rejected).** This is what is wrong now: a second set of MCP readers drifts from `listMcpServers`. Goal: `One home per fact`. `Decision order` step 5 (maintainability).
5. **Derive `JSON_DRIFT_PATHS` from the manifest's `format: "json"` entries (rejected).** The manifest also marks `.mcp.json`, `.cursor/mcp.json` and `.opencode/opencode.json` as `json`, and those are rendered per tracker or provider, so the raw-template comparison would fire falsely. An exclusion list costs as many moving parts as the five-entry list. `Decision order` step 5 (maintainability).
6. **Fire on an `unknown` toolset for every host that bkit writes a `github` server for (future phase).** It is not taken now, because it overturns the #1121 rule and its tests (`Decision order` step 2). Recommended for the item 8 plan: once Codex and Antigravity get bkit-written servers, decide the `unknown` rule once for all five hosts. Goal: `Build on the host`.

## Out of Scope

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

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| JSDoc of `extractMcpServers` (`install/cloud-env.ts:503`) names only some hosts | `docs/deferrals.jsonl` `1123-extract-mcp-servers-jsdoc-host-wording` | MCP config readers near Task 2 | Keep deferred: a different function from the ones this plan touches. |
| Install does not write Codex or Antigravity MCP config for optional tool servers | `docs/deferrals.jsonl` `1123-bkit-install-no-auto-write-codex-or-antigravity-mcp-config` | The item 8 surface | Keep deferred, and plan it with item 8. |
| bkit install writes no tracker MCP server for Codex or Antigravity | `docs/deferrals.jsonl` `1041-codex-antigravity-tracker-mcp-install` | `Out of Scope` row 1 and Q4 | Keep deferred, hard-blocked on #1282. |

Coverage: `related-failures.md` was truncated by the engine ("kept 1 of 3 lines"), so `docs/failures.jsonl` was searched directly for the plan's surfaces (`hasGithubMcpServer`, `detectProjectsToolset`, `tier2-json-drift`, `tier2-text-drift`, `GEMINI.md`, `X-MCP-Toolsets`, `hooks.json`); every matching row is `CLOSED`. The related-issue search ran through `gh search issues` after the GitHub MCP failed and found 10 issues; the 7 that bear on the plan's surfaces are listed under `Related Issues`, and none of them changes a task, an `Out of Scope` row or an open question. The only open one besides #1283, #543, owns the `gh-mcp` tip that reuses `gh-mcp-token-unset-shell`, so Task 1's wider `hasGithubMcpServer` reaches that tip with no extra work. The closed ones (#1045, #613, #1170, #534, #137) landed what this plan builds on: the Antigravity MCP config reads, the rule that extra `X-MCP-Toolsets` entries are not drift, the `GEMINI.md` managed block, and the `projects` toolset header.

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
- [ ] **User Context:** access to the files is confirmed, and missing user information is listed in `Open Questions & Assumptions`. Every touched file was opened in this worktree. The owner supplied the Narrative and Success Criteria through Q1.
- [ ] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read: `kn-17-deep-containment-is-canonical-for-ownership-mixed-json`, `kn-8-tier-2-deep-merge-via-bkit-envelope-is-canonical-for-o`, `489-mcp-config-bkit-owns-only-tracker-entry`, `1123-antigravity-mcp-detection-and-env-isolated-global-path`, and the deferrals `1123-has-github-mcp-server-codex-opencode-parity` and `719-codex-cloud-session-start-guard`. For Task 5's mirror re-render: `rendered-mirror-diff-nonempty-by-construction-tracker-resolution` (word a mirror check as `bkit check` exiting 0, never as byte identity with the source), `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit` and `managed-block-doc-edits-must-sync-template-or-bkit-check-drifts` (the upgrade re-pins `.bkit/version`, which is committed too).
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index (a missing or starter-only document never stops the plan), and the plan's strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None for items 3 to 6. Item 1 (`13169d1c8`) and #1121 have landed on the base. #1282 is a prerequisite only for the deferred item 8.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered. No credential is added. `BKIT_GH_TOKEN` is still read only for presence (`detectShellGhMcpToken`), and the new header reader returns only the `X-MCP-Toolsets` value.
- [ ] **Schema State:** not triggered. No database.
- [ ] **Architecture & UI:** the topology is checked against `docs/architecture.md` § Install Lifecycle (Three Phases): the changes stay inside `checks/before/` and `checks/after/` plus `checks/tips/detect.ts`, and `checks/before/` still imports nothing from `install/modules/`. Tasks 1 and 3 add the first direct imports of `checks/tips/detect.ts` into `checks/after/auth.ts` and `checks/after/github.ts`. `checks/tips/catalogue.ts:40-41` already imports `auth.js` and `github.js`, so the two folders come to import each other; there is no module cycle, because `detect.ts` imports nothing from `checks/after/`. No UI.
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
| architecture | `docs/architecture.md` | yes — engine check modules change | `docs/architecture.md` § Package boundaries, § Install Lifecycle (Three Phases), § File placement | covered | None. No new file; every change sits in existing `checks/` modules. The new `checks/after/{auth,github}.ts` → `checks/tips/detect.ts` imports add no cycle, and `docs/architecture.md` documents no module edges at that level (it names `checks/after/` only at line 91), so it needs no change. |
| technology | `docs/technology.md` | yes — test naming and conventions | `docs/technology.md` § Conventions | covered | None. Unit tests stay `*.test.ts`, integration tests `*.integration.test.ts`. |
| security | `docs/security.md` | yes — the checks read files that can hold tokens | `docs/security.md` § Trust boundaries, § Secrets → § Credential surfaces | covered | None. Action: the header reader returns only the named header (Task 2 guard test), and no token value reaches a finding. |
| testing | `docs/testing.md` | yes — tier choice and test-first | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Test first, § Consumer-runtime parity rule | covered | None. Per-function checks over a temp folder are Unit (existing `auth.test.ts` / `github.test.ts` pattern). A spawned real install plus `bkit check` is Integration (`check.integration.test.ts`). |
| data schema | `docs/data-schema.md` | no — bkit has no database (`docs/testing.md` § Tiers: fresh-DB replay not applicable) | none | none | None. |
| observability | `docs/observability.md` | no — no log, span or audit row added; findings go to CLI output | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI, release or branch change | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — `Improve over duplicate` search | `docs/capabilities.md` header and `scripts/graphify/bkit-graph-drift-rules.json` (three rules, none on MCP config or drift) | covered | None. No capability rule changes, so no register refresh. |
| install guide | `.bkit/install.md` (source `.bkit/core/.bkit/install.md`) | yes — documents the advisories this plan changes | `.bkit/core/.bkit/install.md` § deep-containment (line 205), advisory table rows `gh-mcp-token-*` and `github-project-board-sync-unconfigured` (lines 265, 267) | partial | Gap: the board-sync row says "`.mcp.json` lacks the `projects` toolset when Claude is installed". Action: Task 1 rewrites the token row to name the Claude, Cursor, OpenCode and Codex MCP configs and to say an Antigravity plugin server does not count; Task 3 rewrites the board-sync row to name every host's MCP config and to say the check reads repo-local configs only; Task 5 re-renders the mirror. |
| authoring | `.bkit/authoring.md` | yes — Tasks 1 and 3 rewrite advisory, tip and `install.md` text that agents act on | `.bkit/authoring.md` § Which Sections Apply, § All Agent-Read Files, § Docs, § Before You Save | covered | None. Action: Tasks 1 and 3 `READ` those sections. |
| host providers and cloud | `.bkit/providers.md`, `.bkit/cloud.md` (sources under `.bkit/core/.bkit/`) | yes — item 7 and the MCP config shapes | `.bkit/core/.bkit/cloud.md` § Session guard per tracker (line 414); `.bkit/core/.bkit/providers.md` MCP config section (lines 635-655) | covered | None. Item 7's boundary is already documented. |
| trackers | `.bkit/trackers.md` | yes — board sync prerequisites | `.bkit/core/.bkit/trackers.md` line 260 | partial | Gap: it names `~/.gemini/config/mcp_config.json` for Antigravity, while the check reads only repo-local plugin config. Action: Task 3's `install.md` row says which configs the check reads; the `trackers.md` line is an `Out of Scope` row for item 8. |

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
| Detect a `github` MCP server in any host's repo-local config | `.bkit/core/engine/checks/after/auth.ts` | `git grep -n 'listMcpServers\|McpServerEntry\|hasMcpServer\b' -- .bkit/core/engine`; `grep -n 'export function' .bkit/core/engine/checks/tips/detect.ts`; `docs/capabilities.md` (no MCP rule); `docs/decisions.jsonl` key `1123-antigravity-mcp-detection-and-env-isolated-global-path` | `hasMcpServer` / `listMcpServers` in `.bkit/core/engine/checks/tips/detect.ts:544-565` — covers all five hosts repo-local, with disabled entries and plugins skipped; each entry carries its `file` | EXTEND | `hasGithubMcpServer` returns true when `listMcpServers(cwd)` holds a `github` entry whose `file` is not under `.agents/plugins/` (Q4 B), and its two-file loop is removed. |
| Read one named request header from every host's `github` entry | `.bkit/core/engine/checks/tips/detect.ts` | `git grep -n 'MCP_TOOLSETS_HEADER\|X-MCP-Toolsets\|http_headers'`; `grep -n 'parseCodexMcpTables\|applyMcpAssignment\|mcpEntriesFromMap\|antigravityPluginMcpServers' .bkit/core/engine/checks/tips/detect.ts`; `readMcpServerMap` in `.bkit/core/engine/checks/before/mcp.ts`; dependency search `grep -n toml package.json` and a `node_modules` listing for `toml` (2026-12-19: no TOML parser declared or installed); framework built-ins: Node 24 ships no TOML parser | `listMcpServers` and `parseCodexMcpTables` in `detect.ts` read all five sources but drop headers; `readMcpServerMap` in `checks/before/mcp.ts` reads JSON maps only; `parseToolsets` in `install/write.ts:424` splits the toolset list | EXTEND | Add `listMcpServerHeaders` beside `listMcpServers`, reusing its source list, and let `applyMcpAssignment` capture `mcp_servers.<name>.http_headers.<header>`. `McpServerEntry` stays unchanged (`Alternative Approaches` entry 3). |
| Judge the `projects` toolset across hosts and name the file at fault | `.bkit/core/engine/checks/after/github.ts` | `git grep -n 'detectProjectsToolset\|buildGithubProjectAdvisory' -- .bkit/core/engine` | `detectProjectsToolset` and `buildGithubProjectAdvisory` in `github.ts:166-238` — root `.mcp.json` only | EXTEND | Read through `listMcpServerHeaders`, keep the `TokenPresence` return and the #1121 `unknown` rule, and name each lacking file in `detect`. |
| Explain JSON drift in every raw-template contained host file | `.bkit/core/engine/checks/before/files.ts` | `git grep -n 'writeTier2JsonContained(' -- .bkit/core/engine/install`; `git grep -n 'detectTier2JsonDrift\|MARKERED_TEXT_DRIFT_PATHS' -- .bkit/core/engine`; `grep -n 'format: "json"' .bkit/core/engine/install/manifest.ts` | `detectTier2JsonDrift` in `files.ts:177-207` works for any path; the five `writeTier2JsonContained` callers are exactly the five target files; `MARKERED_TEXT_DRIFT_PATHS` is the pattern for an exported list | EXTEND | Add exported `JSON_DRIFT_PATHS` beside `MARKERED_TEXT_DRIFT_PATHS`; `runPreflight` in `checks/before/index.ts` loops over it. |
| Explain `GEMINI.md` managed-block drift | `.bkit/core/engine/checks/before/files.ts` | `git grep -n 'GEMINI.md' -- .bkit/core/engine/install .bkit/shared`; `grep -n '"GEMINI.md"' .bkit/core/engine/install/manifest.ts` | `detectTier2TextDrift` and `MARKERED_TEXT_DRIFT_PATHS` in `files.ts:217-272`; `GEMINI.md` is written with `writeTier2` html-comment (`install/modules/antigravity.ts:180-191`) like `CLAUDE.md` | EXTEND | Add `"GEMINI.md"` to `MARKERED_TEXT_DRIFT_PATHS`. |

## Architecture & Component Changes

All changes sit in the engine's check modules (`docs/architecture.md` § Install Lifecycle (Three Phases), phases 1 and 3), their tests, `dist/`, and one installed doc.
**Ledger rows:** `1041-mcp-checks-read-every-host-config`, `1041-drift-checks-cover-every-host-file`, `1041-codex-antigravity-tracker-mcp-install`, `1041-tracker-mcp-helpers-live-in-claude-module`, `1041-cloud-consumer-bkit-field-write-duplicated`, `1041-tracker-setup-github-action-names-claude-cursor-only`, `1041-tracker-setup-github-action-names-every-host`, `1041-board-sync-toolset-reads-no-antigravity-global-config`, `1041-trackers-md-antigravity-board-sync-header-global-path`, `1041-json-drift-paths-not-gated-on-installed-host`

### Database Migrations

None.

### Backend — post-install checks (`checks/after/`, `checks/tips/`)

The `BKIT_GH_TOKEN` gate reads the Claude, Cursor, OpenCode and Codex repo-local MCP configs, and the board-sync toolset check reads every host's repo-local MCP config, both through `checks/tips/detect.ts`.

#### [MODIFY] `.bkit/core/engine/checks/tips/detect.ts`

- **Existence Check:** the file exists (851 lines); `listMcpServers` is at line 544, `parseCodexMcpTables` at line 436, and `applyMcpAssignment` at line 395.
- `CodexMcpTable` gains `headers: Record<string, string>`. `applyMcpAssignment` stores a string literal assigned at `["mcp_servers", <name>, "http_headers", <header>]`, which covers both the inline `http_headers = { … }` table and the `[mcp_servers.<name>.http_headers]` sub-table. `codexMcpServers` still returns only `name` and `url`.
- A header path never calls `getOrCreateMcpTable`: headers are held per name and attached only to a name that has its own `[mcp_servers.<name>]` table, so a header-only sub-table creates no server entry, and `codexUnapprovedMcpServers` and `missingMcpHosts` return what they return today.
- New export `listMcpServerHeaders(cwd: string, name: string, header: string): Array<{ file: string; value: string }>`: one entry per host config whose active server `name` sets `header` to a string. It reads the same sources as `listMcpServers` — `.mcp.json`, `.cursor/mcp.json` (`mcpServers.<name>.headers`), `.opencode/opencode.json` (`mcp.<name>.headers`), `.codex/config.toml` (`http_headers`) and enabled `.agents/plugins/<plugin>/mcp_config.json` (`mcpServers.<name>.headers`) — with the source list named once. It skips disabled entries and disabled plugins, never reads the user-global Antigravity config, and returns no header other than the one named.
- `McpServerEntry`, `listMcpServers` and `hasMcpServer` keep their signatures and output.

#### [MODIFY] `.bkit/core/engine/checks/after/auth.ts`

- **Existence Check:** the file exists; `hasGithubMcpServer` is at lines 37-49.
- `hasGithubMcpServer(cwd)` returns true when `listMcpServers(cwd)` holds a `github` entry whose `file` is not under `.agents/plugins/`. An Antigravity plugin server is skipped, because plugin config does not expand `${BKIT_GH_TOKEN}` (`.bkit/core/.bkit/providers.md:637`), so the advisory's `.bkit/.env` fix cannot work there. The signature is unchanged; the JSDoc names the hosts it counts and says why Antigravity plugin entries are skipped. The `readJsonFile` import goes if nothing else uses it.

#### [MODIFY] `.bkit/core/engine/checks/after/github.ts`

- **Existence Check:** the file exists; `detectProjectsToolset` is at lines 166-179 and `buildGithubProjectAdvisory` at lines 194-238.
- `detectProjectsToolset(cwd): TokenPresence` reads `listMcpServerHeaders(cwd, "github", MCP_TOOLSETS_HEADER)`: `missing` when any header omits `projects`, `present` when at least one header is found and all list it, `unknown` when none is found.
- `buildGithubProjectAdvisory` keeps the gating and the `toolsetOk` rule (`present`, or `unknown` with Claude not installed). The `detect` text names each file whose header omits `projects`. Action step 2 names every host's MCP config (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` `http_headers`, `.agents/plugins/<name>/mcp_config.json`). The JSDoc lines "Scoped to root `.mcp.json` only" and "only `--claude` writes root `.mcp.json`" are rewritten.
- `buildTrackerSetupAdvisory`: the last sentence of the `tracker-setup-github` action (line 103) names each host's MCP config — `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) and, for Antigravity, `agy mcp add` writing `~/.gemini/config/mcp_config.json`, the setup `.bkit/core/.bkit/providers.md` documents (lines 630-645) — instead of only `.mcp.json` and `.cursor/mcp.json`.

#### [MODIFY] `.bkit/core/engine/checks/tips/catalogue.ts`

- **Existence Check:** the file exists; the `gh-mcp` tip is at lines 376-391.
- `fires` is unchanged (it calls `hasGithubMcpServer`). The `ask` and `steps` text name the Claude, Cursor, OpenCode and Codex MCP configs instead of only `.mcp.json` / `.cursor/mcp.json`, and leave out the Antigravity plugin config, which the token check does not count.

### Backend — preflight drift checks (`checks/before/`)

#### [MODIFY] `.bkit/core/engine/checks/before/files.ts`

- **Existence Check:** the file exists; `MARKERED_TEXT_DRIFT_PATHS` is at lines 268-272.
- `MARKERED_TEXT_DRIFT_PATHS` gains `"GEMINI.md"`.
- New export `JSON_DRIFT_PATHS: readonly string[]` = `.claude/settings.json`, `.cursor/hooks.json`, `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json`, `.agents/plugins/bkit/plugin.json`, with a comment that it lists the files install writes as a deep-contained merge of the shipped template, and that files rendered per tracker or provider stay off it.

#### [MODIFY] `.bkit/core/engine/checks/before/index.ts`

- **Existence Check:** the file exists; the JSON drift loop is at lines 123-126.
- The loop iterates `JSON_DRIFT_PATHS`, imported from `./files.js`. No new import from `install/modules/`.

### Build output and docs

#### [MODIFY] `dist/checks/**`, `dist/checks/tips/detect.js`

- Regenerated by `pnpm build` in the same commit (`.agents/rules.md` § Engine builds).

#### [MODIFY] `.bkit/core/.bkit/install.md` (mirror `.bkit/install.md`)

- The advisory-table rows `gh-mcp-token-unset-shell` / `gh-mcp-token-empty-shell` (Task 1) name the Claude, Cursor, OpenCode and Codex MCP configs, and `github-project-board-sync-unconfigured` (Task 3) names every host's MCP config. The mirror is re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade` (Task 5).

#### [MODIFY] `.bkit/version`

- The upgrade re-pins the canonical hash of the re-rendered `.bkit/install.md` (line 209). Committed with Task 5.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| The two-file loop inside `hasGithubMcpServer` (`.bkit/core/engine/checks/after/auth.ts:38-48`) | `listMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`, with Antigravity plugin entries skipped | DELETE | A second MCP reader that misses three hosts. It is removed in Task 1; the exported function stays as a one-line wrapper, because `detectGhMcpToken` (`auth.ts:58`), the `gh-mcp` tip (`checks/tips/catalogue.ts:388`) and the tests call it by name. |
| The root-`.mcp.json` read inside `detectProjectsToolset` (`.bkit/core/engine/checks/after/github.ts:167-178`) | `listMcpServerHeaders` in `.bkit/core/engine/checks/tips/detect.ts` | DELETE | Removed in Task 3; the function keeps its name and `TokenPresence` return. |
| The inline path array in `runPreflight` (`.bkit/core/engine/checks/before/index.ts:123`) | `JSON_DRIFT_PATHS` in `.bkit/core/engine/checks/before/files.ts` | DELETE | Removed in Task 4. |

No test file becomes obsolete. In-file cases that change: the `detectProjectsToolset` cases in `github.test.ts` that write only `.mcp.json` stay valid, and Task 3 adds cases. No `hasGithubMcpServer` case in `auth.test.ts` relies on a disabled entry counting (checked at lines 91-125).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None. No new gotcha beyond rows `kn-17` and `kn-8`, which already describe deep containment. |
| `docs/decisions.jsonl` | Written during planning: `1041-mcp-checks-read-every-host-config`, `1041-drift-checks-cover-every-host-file` and `1041-tracker-setup-github-action-names-every-host`. No build-time row. |
| `docs/architecture.md` | None. No new component. Tasks 1 and 3 add the first `checks/after/` → `checks/tips/detect.ts` imports (no cycle; `detect.ts` imports nothing from `checks/after/`), and the doc records no edges at that level. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | Not applicable: no database. |
| `docs/design.md` | Not applicable: no UI. |
| `docs/testing.md` | None. The new tests follow the existing `auth.test.ts`, `github.test.ts`, `files.test.ts` and `check.integration.test.ts` patterns. |
| `docs/observability.md` | Not applicable: no logs or spans. |
| `.bkit/core/.bkit/install.md` (mirror `.bkit/install.md`) | Task 1: the `gh-mcp-token-unset-shell` / `gh-mcp-token-empty-shell` row (line 265) says the server may sit in the Claude, Cursor, OpenCode or Codex repo-local MCP config, that an Antigravity plugin server does not count, and that a disabled entry does not count. Task 3: the `github-project-board-sync-unconfigured` row (line 267) names every host's MCP config, says the advisory names the file at fault, and says the check reads repo-local configs only (not `~/.gemini/config/mcp_config.json`). Task 5 re-renders the mirror and commits the re-pinned `.bkit/version`. Line 205 already lists the Codex and Antigravity JSON files under deep containment. |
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

One group of five tasks, 25 `TEST FIRST` tests (the group cap). Tasks 1 and 2 are independent. Task 3 needs Task 2's header reader and Task 1's `describe("#1041 — host-neutral MCP and drift checks")` in `check.integration.test.ts`; Task 4 needs that `describe` too. Task 5 rebuilds and dogfoods after all four. Guard tests that cannot fail before the change sit in `DONE WHEN`. A single PR for the group is fine.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Host-neutral MCP and drift checks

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
  - **UPDATE:** `.bkit/version`: the canonical hash of `.bkit/install.md` re-pinned by the upgrade, committed with the mirror
  - **READ:** `docs/knowledge.jsonl`: rows `rendered-mirror-diff-nonempty-by-construction-tracker-resolution` and `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit`
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** `pnpm build` succeeds and `pnpm bkit:check:dist` passes; after `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `node dist/cli.js check` in this repo exits 0 with no `DRIFT DETECTED` and no `tier2-json-drift` or `tier2-text-drift`; `git diff --name-only` lists `.bkit/version` beside `.bkit/install.md`; a packed tarball (`pnpm pack`) installed with `--opencode=openrouter --tracker=github`, `--codex` and `--antigravity` into fresh scratch consumers shows the Concrete Example's two findings when `BKIT_GH_TOKEN` is unset and `projects` is removed, and a clean `--codex --antigravity` scratch install checks with exit 0.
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
