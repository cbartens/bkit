## Session Prompt — this run's, newer than everything below

/bkit-plan #1041 publish=false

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
