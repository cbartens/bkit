# Brief: group 1 — One retired-entry mechanism with uniform reporting (tests)

Plan: Install: one retired-entry mechanism for every host settings file Implementation Plan

## Why and what

### Context

**Workstreams:** `[]` (no parent design; the whole issue scope). No workstream dependencies.

`bkit install` and `bkit upgrade` merge bkit's settings files into the project's copy and keep every entry the project holds, so a grant or rule a release stops shipping stays unless something takes it back. The owner decided on 2026-11-17 (decision row `985-retired-settings-entries-fixed-list`) that a fixed list of exact retired entries, each with a `docs/migrations.md` row, takes them back; an edited entry is kept with a warning. That landed for `.claude/settings.json` only.

The owner's scope revision of 2026-12-19 (newest input, wins over earlier comments and the superseded plan `docs/plans/202611/985-install-settings-merge-plan.md`) narrows the reopened work to consolidating the three retired-entry paths that already exist on `dev` into one mechanism with uniform `bkit check` reporting. Speculative rows for `.cursor/hooks.json`, `.codex/hooks.json` and `.codex/config.toml` are dropped.

**The three paths today (code read on this branch, `02f19a8dd`):**

<!-- prettier-ignore -->
| Path | Where | Shape | Pruned by | Reported by `bkit check` |
| --- | --- | --- | --- | --- |
| Claude list | `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts:599` (61 rows: 12 `permissions.allow`, 41 `permissions.ask`, 8 `permissions.deny`) | `{ file, path, value }`: an exact string in an array | `pruneRetiredSettingsEntries`, `findRetiredSettingsEntries`, called by `writeTier2JsonContained` (`write.ts:850`) | Yes: `reportRetiredSettingsEntries` pushes `retired-settings-entry`; a real run prints one line per removed entry plus `keepRemovedGrantAdvice`; `bkit upgrade` warns on a look-alike |
| OpenCode maps | `RETIRED_OPENCODE_BASH_ENTRIES` (`write.ts:485`, 46 `"ask"` + 9 `"deny"` keys) and `RETIRED_OPENCODE_PERMISSION_ENTRIES` (`write.ts:547`, `read` `*.env` / `*.env.*`, `webfetch` `*`) | `{ key: value }` in `permission.<map>` | `pruneRetiredOpencodeBashEntries` / `pruneRetiredPermissionMap` in `.bkit/core/engine/install/modules/opencode.ts:472-510`, called by `reconcileOpencodeJson`; a key the rendered template still ships is kept | No: drift only, no advisory, no printed line, no edited-entry warning |
| Moved bkit hooks | `pruneMovedBkitHooks` (`write.ts:309`), added for Antigravity's `bkit-rules.cjs` moving from `PreToolUse` to `SessionStart` in `.agents/plugins/bkit/hooks.json` | A `bkit-*` hook command under an event the template no longer places it in | Template-derived rule, no list; runs in `writeTier2JsonContained` and `mergeManagedJson`, so every merged hooks file is covered | No: drift only |

**Five-host coverage after this plan:**

<!-- prettier-ignore -->
| Host | Merged JSON files (writer) | Retired rows after this plan | Generated whole, so no retired rows needed |
| --- | --- | --- | --- |
| Claude Code | `.claude/settings.json` (`writeTier2JsonContained`) | The 61 existing rows | None |
| OpenCode | `.opencode/opencode.json` (`reconcileOpencodeJson`) | The 58 existing OpenCode keys, moved into the one list | None |
| Antigravity | `.agents/plugins/bkit/hooks.json`, `plugin.json` (`writeTier2JsonContained`) | None; the moved-hook rule covers the retired `PreToolUse` `bkit-rules.cjs` entry | None |
| Cursor | `.cursor/hooks.json` (`writeTier2JsonContained`) | None (scope revision: no retired entry has ever existed) | `.cursor/cli.json` (`byte-equal-text`, `manifest.ts:404`) |
| Codex | `.codex/hooks.json` (`writeTier2JsonContained`) | None (same) | `.codex/rules/bkit.rules` (`byte-equal-text`, `manifest.ts:493`); `.codex/config.toml` is not shipped (#1282 on hold) |

Every host's merged JSON file goes through one of the two writers, and both writers call the one mechanism, so a future retired settings string (an array member), map key or `bkit-*` hook command on any host is one list row plus one `docs/migrations.md` row. A hook sits inside a hook group (an object), so the list gains a third row shape, the hook-command row: it names the file, the event (`hooks.<event>`) and the exact command, and the prune strips that command from its group with the moved-hook rule's group filter, dropping an emptied group and keeping the person's hooks (owner answer to Q3, decision row `985-hook-command-retired-row-shape`, which supersedes `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted`). A `bkit-*` hook the template moves to another event is still stripped by the moved-hook rule, with no row (owner answer to Q1, decision row `985-moved-hook-rule-kept-with-shared-reporting`). No hook-command row is registered by this plan, because no release has removed a `bkit-*` hook outright that a project still holds. `.mcp.json` and `.cursor/mcp.json` go through `reconcileMcpJson` (per-entry ownership of the tracker key) and stay outside this mechanism. `enrichClaudeSettingsAllows` (`.bkit/core/engine/install/modules/claude.ts:305-349`) removes derived Claude grants by provenance (`.bkit/version` `claudeAllowDerived`) and reports `derived-grants-pruned`; derived grants are not shipped entries, so that path also stays outside this mechanism and is neither folded in nor reported twice.

**Constraints and non-goals (issue body):** The person's own entries are never removed. Not in scope: widening any grant, or the hook-group merge rules, which already replace bkit's own groups.

**Related Issues:**

- #985 — Install: settings merge cannot take back a permission bkit shipped (OPEN) — https://github.com/cbartens/bkit/issues/985
- #964 — Tech debt review (OPEN) — https://github.com/cbartens/bkit/issues/964
- #787 — Feature: Show authoring rules before every edit, including shell edits (OPEN) — https://github.com/cbartens/bkit/issues/787
- #968 — Sweep the deferrals and failures parked since v6.1.1 before v6.2 (CLOSED) — https://github.com/cbartens/bkit/issues/968
- #1006 — Make shell hooks own the deny, ask and secret rules (CLOSED) — https://github.com/cbartens/bkit/issues/1006
- #1019 — Git rules and the shell guard disagree: Codex, push, reset, stash (CLOSED) — https://github.com/cbartens/bkit/issues/1019
- #751 — Area: Installation and upgrades (OPEN) — https://github.com/cbartens/bkit/issues/751
- #1283 — Feature: Close host parity gaps and gate them pre-release (OPEN) — https://github.com/cbartens/bkit/issues/1283
- #1171 — Use each host's own hard deny, with bkit's guard filling the gaps (CLOSED) — https://github.com/cbartens/bkit/issues/1171
- #1117 — Retire stale Antigravity hook drivers and PreToolUse rules entry (CLOSED) — https://github.com/cbartens/bkit/issues/1117
- #1282 — Ship aligned smooth-run host settings across all five hosts (OPEN) — https://github.com/cbartens/bkit/issues/1282
- #1080 — How to organise work in the tracker (OPEN) — https://github.com/cbartens/bkit/issues/1080

---

### Narrative

When a release retires a shipped grant, `bkit upgrade` removes it from a project's settings, and leaves the person's own entries alone. A grant bkit cannot safely remove is named in the upgrade output with the line to delete.

### Success Criteria

- A test seeds a settings file holding a grant bkit shipped in an earlier release and that the current template drops; after upgrade it is gone, and a person-added entry beside it is untouched.
- The list of retired grants is registered in `docs/migrations.md` (§ Migrations), per its rules.
- `bkit check` reports a retired grant that is still present.
- **Unify existing retired-entry pruners + `bkit check` reporting:** consolidate the three retired-entry paths that already exist on `dev` — `RETIRED_SETTINGS_ENTRIES` (`.claude/settings.json`), `RETIRED_OPENCODE_BASH_ENTRIES` (`.opencode/opencode.json`), and Antigravity's `.agents/plugins/bkit/hooks.json` prune — into one clean, extensible mechanism with uniform `bkit check` reporting (`retired-settings-entry`), so retiring any future shipped entry on any host is a one-row addition.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| **Speculative pruning for `.cursor/hooks.json`, `.codex/hooks.json`, and `.codex/config.toml`:** dropped (YAGNI). None of those files have ever had a retired bkit entry, and `.codex/config.toml` has not shipped yet ([#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) is on hold for field tests). | `Exempt`: no retired row exists to add. For the two `hooks.json` files the generic moved-hook rule keeps running as today, and a `bkit-*` hook a release removes outright is taken back by one hook-command row (Task 4 builds the row shape; decision row `985-hook-command-retired-row-shape`). Old command shapes in a legacy `.codex/hooks.json` are replaced by the hook-group merge, not by a retired row. Deferral row `985-install-settings-merge-speculative-host-pruning-dropped`. | The build that first retires a settings string, map key or `bkit-*` hook command in one of these files (one list row plus one `docs/migrations.md` row); `.codex/config.toml` with #1282. |
| Not in scope: widening any grant, or the hook-group merge rules, which already replace bkit's own groups. | `Exempt`: the plan only removes and reports retired entries. Deferral row `985-install-settings-merge-grant-widening-and-hook-group-merge-excluded`. | Issue #985 `Constraints and non-goals`. |
| Revoking the derived OpenCode `curl` / `wget` allow globs when an allowed domain is dropped. | `Exempt`: these keys are generated per domain, not a fixed list, so the one retired list cannot cover them; closing it needs a provenance record for `.opencode/opencode.json` (`own-cycle`). Deferral row `381-opencode-bash-grants-never-revoked` (TRIAGED). | Its own issue, per the deferral's remediation. |
| A test that pins no retired row against the rendered Claude and OpenCode templates, not only the raw `.bkit/shared/.claude/settings.json`. | `Exempt`: the plan's run-time template-shipped skip keeps such a row safe; the pin would only show earlier that a generator ships a retired row again. Deferral row `985-install-settings-merge-rendered-template-retired-row-pin`. | A follow-up test in `.bkit/core/engine/install/write.test.ts`. |

### Sensitive-file changes

**Sensitive-file changes:**
- [x] confirmed — `.bkit/core/engine/install/write.ts`: the retired list gains the 58 OpenCode map-key rows and loses the two OpenCode constants; prune and find handle map keys and skip what the template ships, on both the `retired` and the `edited` branch; the moved-hook rule reports what it strips; `reportRetiredSettingsEntries` is exported, names each finding once by file, path, key and value, adds a file's entries to a `retired-settings-entry` advisory already in the list, and gives the grant-keeping advice to `.claude/settings.json` array-member findings only; `writeTier2JsonContained`'s `liveList` filters rows by file before it drops a derived value; the list gains the hook-command row shape (Task 4): its prune strips the command from its group through the group filter it now shares with the moved-hook rule, skips a command the rendered template runs under that event, and a caller-supplied hook-command row whose command names no `bkit-*` hook file throws.
- [x] confirmed — `.bkit/core/engine/install/modules/opencode.ts`: `reconcileOpencodeJson` prunes and reports through the one list and takes an options object; the two OpenCode prune helpers are deleted.
- [x] confirmed — `.bkit/core/engine/commands/install/upgrade.ts`: the additional-provider `reconcileOpencodeJson` call passes `{ reportRetired: false }`.
- [x] confirmed — `dist/install/write.js`, `dist/install/modules/opencode.js`, `dist/commands/install/upgrade.js`: rebuilt by `pnpm build` from the three sources above, no hand edit.
- Owner answer of 2026-12-19 (`docs/plans/202611/logs/985-install-settings-merge/plan-answers-1.md`): the owner approved the changes to `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/install/modules/opencode.ts`, `.bkit/core/engine/commands/install/upgrade.ts` and their `dist/` rebuilds. Task 4 changes only `write.ts` from this list and adds no other sensitive file.
- No settings template, hook file, `bkit check` code under `.bkit/core/engine/checks/**` (the first-per-id dedupe in `dedupeById` stays), CI workflow or `.husky/*` file changes.

## Where it fits

- Group 1: One retired-entry mechanism with uniform reporting — this group
  - TASK 1: Move the OpenCode retired keys into the one list and prune both shapes through it — open
  - TASK 2: Report retired OpenCode keys through `retired-settings-entry` — open
  - TASK 3: Report moved `bkit-*` hooks through the same channel, and prove the five hosts end to end — open
  - TASK 4: Add the hook-command row shape, so one list row takes back a `bkit-*` hook a release removes outright — open
  - TASK 5: Describe the one mechanism in the install contract and registers, then mirror and rebuild — no tests to write (code step still open)

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Move the OpenCode retired keys into the one list and prune both shapes through it
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `docs/security.md`: § Trust boundaries (the registered-row guard stays)
  - **READ:** `pruneRetiredOpencodeBashEntries` in `.bkit/core/engine/install/modules/opencode.ts`: the exact-value and template-key rules being moved
  - **UPDATE:** `RetiredSettingsEntry` in `.bkit/core/engine/install/write.ts`: optional `key` (map-key row)
  - **UPDATE:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: gains the 55 `permission.bash` keys (46 `ask`, 9 `deny`), the 2 `permission.read` keys and the `permission.webfetch` `*` key for `.opencode/opencode.json`, each with its release comment
  - **READ:** `REGISTERED_RETIRED_ENTRIES` in `.bkit/core/engine/install/write.ts`: it stays a `Set` of the row objects themselves; do not rewrite it to compare rows by value, because an injected copy of a registered `deny` row would then pass the guard
  - **UPDATE:** `assertRetirableEntry` in `.bkit/core/engine/install/write.ts`: an injected row with a registered path and value but another key still throws
  - **UPDATE:** `pruneRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: removes a map key whose value deep-equals the row's, keeps a key holding an object or another non-matching value, takes the rendered template and skips a member or key it ships at that path
  - **UPDATE:** `findRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: map-key rows; a key held with another value is `edited`; a member or key the rendered template holds at that path gives no `retired` and no `edited` finding (the rendered OpenCode `"deny"` keys `sudo *`, `doas *`, `git * --no-verify`, `git * --no-verify *`, `git commit -n*`, `git commit * -n`, `git commit * -n *` and `gh repo delete*` share a retired `"ask"` key)
  - **UPDATE:** `RetiredSettingsFinding` in `.bkit/core/engine/install/write.ts`: optional `key`
  - **UPDATE:** `writeTier2JsonContained` in `.bkit/core/engine/install/write.ts`: passes the rendered template to the prune; `liveList` filters rows by file before it drops a row whose `value` is a derived value
  - **UPDATE:** `reconcileOpencodeJson` in `.bkit/core/engine/install/modules/opencode.ts`: calls `pruneRetiredSettingsEntries(relDst, existing, RETIRED_SETTINGS_ENTRIES, template)` in place of `pruneRetiredOpencodeBashEntries`
  - **DELETE:** `RETIRED_OPENCODE_BASH_ENTRIES` in `.bkit/core/engine/install/write.ts`: rows moved into the one list
  - **DELETE:** `RETIRED_OPENCODE_PERMISSION_ENTRIES` in `.bkit/core/engine/install/write.ts`: rows moved into the one list
  - **DELETE:** `pruneRetiredOpencodeBashEntries` in `.bkit/core/engine/install/modules/opencode.ts`: replaced by the shared prune, with the two constants' imports
  - **DELETE:** `pruneRetiredPermissionMap` in `.bkit/core/engine/install/modules/opencode.ts`: its only caller is deleted
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: new cases below; `retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row` counts `.claude/settings.json` rows only; `retired settings list — shipped settings` checks `.claude/settings.json` array rows only; `retired settings list — docs/migrations.md` looks up a map-key row on the line that names both its `key` and `.opencode/opencode.json` (a bare key such as `*` or `sudo *` first hits the purpose box or a Claude row); the `retired settings entries — find and prune` cases `keeps a retired map key holding an object or another non-matching value` and `throws on an injected map-key row the list does not register`
  - **UPDATE:** `.bkit/core/engine/install/modules/opencode.integration.test.ts`: `a contained opencode.json still loses its retired key and keeps key order` in `reconcileOpencodeJson — retired permission.bash keys`
  - **UPDATE:** `docs/migrations.md`: the "Retired OpenCode permission asks removed" row lists every retired key with its value and release tag, and its `Where` cell names `RETIRED_SETTINGS_ENTRIES` and `pruneRetiredSettingsEntries`
  - **DONE WHEN:** `rg -n "RETIRED_OPENCODE_|pruneRetiredPermissionMap|pruneRetiredOpencodeBashEntries" .bkit/core/engine` finds nothing; the new `write.test.ts` cases pass, including `throws on an injected map-key row the list does not register` and `keeps a retired map key holding an object or another non-matching value`; `does not remove a deny rule named by an injected retired list` passes unchanged; `retired settings list — docs/migrations.md` passes with the OpenCode rows; every case in `reconcileOpencodeJson — retired permission.bash keys` in `.bkit/core/engine/install/modules/opencode.integration.test.ts` passes unchanged, and `a contained opencode.json still loses its retired key and keeps key order` passes; the whole of `.bkit/core/engine/install/write.test.ts` and `.bkit/core/engine/install/modules/claude.integration.test.ts` passes, since `writeTier2JsonContained` serves Claude, Cursor, Codex, Antigravity and upgrade; `pnpm typecheck` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > prunes a retired map key whose value matches and keeps the person's keys` fails on the retired `curl *` key still being in `permission.bash` after the prune
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > keeps a retired member or key the rendered template still ships` fails on the shipped member being removed
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > finds a retired curl key and gives no finding for sudo, which the rendered OpenCode template ships as deny` fails on `retired` holding no `curl *` finding, and after the map-key find lands, on `"sudo *": "deny"` from the real `renderOpencodeJson` output showing up as `retired` or `edited`
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > reports a retired map key held with another value as edited and keeps it` fails on the `edited` findings being empty
    - `.bkit/core/engine/install/write.test.ts` `retired settings list — shipped settings > retired settings list holds the 55 OpenCode bash keys, 2 read keys and the webfetch wildcard` fails on the OpenCode bash row count "expected 0 to be 55"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Report retired OpenCode keys through `retired-settings-entry`
  - **READ:** `docs/observability.md`: § Log Format, § Advisory Checklist Output
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **READ:** `dedupeById` in `.bkit/core/engine/checks/before/index.ts`: keeps the first advisory per id, so the report adds to one shared advisory; this file does not change
  - **READ:** `runPostInstallCheck` in `.bkit/core/engine/checks/after/index.ts`: calls `dedupeById` on the module advisories (`:533`); this file does not change
  - **UPDATE:** `reportRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: exported; names each finding once by file, path, key and value instead of by `value` alone (`a retired value held twice is named once, in the printed lines and in the advisory` keeps passing); names a map-key finding as `"<key>": "<value>" (<path>)`; when `advisories` already holds a `retired-settings-entry` advisory, adds the file and its entries to that advisory's `detect` text instead of pushing a second one; the edited warning for a map key says the key holds another value than the retired one, and the array look-alike wording stays; `keepRemovedGrantAdvice` runs only for list findings in `.claude/settings.json`
  - **UPDATE:** `reconcileOpencodeJson` in `.bkit/core/engine/install/modules/opencode.ts`: takes `options?: { advisories?: PreflightFinding[]; reportRetired?: boolean }`; unless `reportRetired` is `false`, reports `findRetiredSettingsEntries` through `reportRetiredSettingsEntries` with an empty `derivedKeep` (`[]`)
  - **UPDATE:** `runOpencodeModule` in `.bkit/core/engine/install/modules/opencode.ts`: passes `{ advisories: ctx.advisories }`
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.ts`: the additional-provider `reconcileOpencodeJson` call (`:827`) passes `{ reportRetired: false }`
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: the `writeTier2JsonContained — retired settings entries` case below
  - **UPDATE:** `.bkit/core/engine/install/modules/opencode.integration.test.ts`: a `reconcileOpencodeJson — retired entries reporting` describe with the cases below and `a clean opencode.json records no retired-settings-entry advisory`; the advisory and real-run cases seed `"curl *": "ask"` and `"wget *": "ask"` together
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: the two-provider case in `#985 — upgrade takes back a retired settings grant` (installs `--opencode=openrouter`, then `--opencode=ollama`)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a `bkit check` dry run over a seeded `.opencode/opencode.json` records one `retired-settings-entry` advisory naming the file and each of `curl *` and `wget *`; with a `.claude/settings.json` advisory already in the list, the list still holds one `retired-settings-entry` advisory, naming both files; a clean file records none; the cases below pass; `a retired value held twice is named once, in the printed lines and in the advisory` and the existing `claude.integration.test.ts` case `runClaudeModule dry run reports retired settings entries` still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a second file's retired entries join the retired-settings-entry advisory already in the list` fails on the advisory list holding two advisories with id `retired-settings-entry`
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting > a dry run with an advisory list reports a retired key as a retired-settings-entry advisory` fails on no advisory with id `retired-settings-entry` being recorded, or on the advisory naming only one of `curl *` and `wget *`
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting > a real run names each key it removed` fails on the output holding no line that names the removed `curl *` key, or no separate line that names the removed `wget *` key
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting > a run without an advisory list warns once that a retired key with another value is kept` fails on no warning being printed for the edited key, or on the warning not saying that the key holds another value than the retired one
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant > upgrade dry run with two OpenCode providers names each retired key once` fails on the retired key's line count "expected 0 to be 1"

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Report moved `bkit-*` hooks through the same channel, and prove the five hosts end to end
  - **READ:** `pruneMovedBkitHooks` in `.bkit/core/engine/install/write.ts`: the strip rule that gains a collector
  - **READ:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: the `#1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group` seed for the Antigravity moved hook
  - **READ:** `docs/observability.md`: § Advisory Checklist Output
  - **UPDATE:** `pruneMovedBkitHooks` in `.bkit/core/engine/install/write.ts`: optional `moved` collector, one finding per stripped command with its old event and every event the template runs that hook file under; `mergeManagedJson` passes none
  - **UPDATE:** `writeTier2JsonContained` in `.bkit/core/engine/install/write.ts`: collects moved-hook findings and reports them with the list findings; the grant-keeping advice and its `derivedKeep` apply to the list findings only, never to moved-hook findings
  - **UPDATE:** `reportRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: names a moved hook by command, old event and target events; passes only list findings to `keepRemovedGrantAdvice`
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: the cases below and `a consumer hook beside a moved bkit hook is kept and not reported` in `writeTier2JsonContained — retired settings entries`
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: two five-host cases in `#985 — upgrade takes back a retired settings grant` (install `--claude --cursor --codex --antigravity --opencode=openrouter`; seed the Claude retired row, the OpenCode retired key, the Antigravity `PreToolUse` `bkit-rules.cjs` hook, and a person's own hook in `.cursor/hooks.json` and `.codex/hooks.json`)
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** a dry run over a hooks file holding a moved `bkit-*` hook records a `retired-settings-entry` advisory naming the command; the consumer-hook case and the cases below pass; the `#1117` suite passes unchanged; the whole of `.bkit/core/engine/install/write.test.ts` and `.bkit/core/engine/install/modules/claude.integration.test.ts` passes, since `writeTier2JsonContained` serves Claude, Cursor, Codex, Antigravity and upgrade.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a dry run reports a moved bkit hook as a retired-settings-entry advisory` fails on no advisory naming the moved hook command
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a real run names the moved bkit hook, its old event and every event the template runs it under` fails on the output holding no line that names `hooks.PreToolUse`
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a moved bkit hook in .claude/settings.json is named without the grant-keeping advice` fails on the output holding no `removed` line for the moved hook, or on a line that points to `settings.local.json`
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a contained hooks file still loses and reports a moved bkit hook` fails on no `retired-settings-entry` advisory naming the moved hook when the file already holds the whole template
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant > check over five installed hosts names each file holding a retired entry and exits 1` fails on `.agents/plugins/bkit/hooks.json` missing from the `retired-settings-entry` advisory, or on the checklist holding more than one `retired-settings-entry` advisory
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant > upgrade over five installed hosts removes and names each retired entry and a second check is clean` fails on the upgrade output not naming the moved Antigravity hook

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Add the hook-command row shape, so one list row takes back a `bkit-*` hook a release removes outright
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `docs/security.md`: § Trust boundaries (a hook-command row never removes the person's hook or a hook the template still runs)
  - **READ:** `groupCommands` in `.bkit/core/engine/install/write.ts`: how a group's commands are read
  - **READ:** `bkitHookFile` in `.bkit/core/engine/install/write.ts`: how a `bkit-*` hook file is recognised
  - **UPDATE:** `pruneMovedBkitHooks` in `.bkit/core/engine/install/write.ts`: its group filter (strip matching commands from `hooks[]` and a top-level `command`, drop an emptied group, keep every other hook) moves into one module-private helper that it calls; its behaviour is unchanged
  - **UPDATE:** `RetiredSettingsEntry` in `.bkit/core/engine/install/write.ts`: optional `hook: true`; with `hook`, `path` is `hooks.<event>` and `value` the exact hook command
  - **UPDATE:** `RetiredSettingsFinding` in `.bkit/core/engine/install/write.ts`: optional `hook`
  - **UPDATE:** `assertRetirableEntry` in `.bkit/core/engine/install/write.ts`: accepts a caller-supplied hook-command row only when `bkitHookFile(value)` names a `bkit-*` hook file; a registered row passes as today
  - **UPDATE:** `pruneRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: for a hook-command row, strips the exact command from every group under that event through the shared group filter, only when a rendered `template` is passed and does not run that command under that event
  - **UPDATE:** `findRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: a hook-command row's command held under its event is a `retired` finding with `hook: true`; no `edited` finding for a hook command; skipped when the rendered template runs that command under that event
  - **UPDATE:** `reportRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: names a hook-command finding by command and event in the `retired-settings-entry` advisory and the `removed` / `would remove` lines; never passes it to `keepRemovedGrantAdvice`
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: the cases below, and `throws on an injected hook-command row whose command names no bkit hook file` in `retired settings entries — find and prune`; each case uses an injected row such as `{ file: ".claude/settings.json", path: "hooks.PreToolUse", value: "<a bkit-* hook command>", hook: true }`, because this plan registers none
  - **READ:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: `seedOldShapeSettings` in `#985 — upgrade takes back a retired settings grant` (a real `install --claude --tracker=github` through the CLI into the temporary consumer) and the in-process `runUpgrade` call in `upgrade-preservation`
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: the hook-command case below in `#985 — upgrade takes back a retired settings grant`. It seeds the consumer as `seedOldShapeSettings` does, then puts the stand-in command (a `bkit-*` hook file the rendered template does not run, such as `node .claude/hooks/bkit-retired-stand-in.cjs`) under `hooks.PreToolUse` in `.claude/settings.json` twice: in one group beside the person's own hook (`node scripts/consumer-audit.cjs`), and alone in a second group. It registers the stand-in row `{ file: ".claude/settings.json", path: "hooks.PreToolUse", value: <the command>, hook: true }` by appending it to the exported `RETIRED_SETTINGS_ENTRIES` array in-process and removing it in `finally`, because `writeTier2JsonContained` reads that module-level list and a CLI child process never sees a row the test adds. It then runs the upgrade in-process with `runUpgrade` (the `.claude/settings.json` `json` candidate, `dryRun: false`, `cwd: tmpDir`) and captures the output with `vi.spyOn(console, "log")` and `vi.spyOn(console, "warn")`
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** the cases below pass, the `upgrade.integration.test.ts` hook-command case included; `throws on an injected hook-command row whose command names no bkit hook file` passes (it cannot fail first: today an injected row with a path other than `permissions.allow` already throws); the Task 3 moved-hook cases and the `#1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group` suite pass unchanged, since the moved-hook rule now calls the shared group filter; `retired settings list — docs/migrations.md` passes unchanged; the whole of `.bkit/core/engine/install/write.test.ts` and `.bkit/core/engine/install/modules/claude.integration.test.ts` passes; `pnpm typecheck` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > prunes a retired hook command from its group and keeps the person's hook beside it` fails on the prune refusing the hook-command row, or on the retired command still being under `hooks.PreToolUse`
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > drops a hook group the retired hook command emptied` fails on an empty group being left under `hooks.PreToolUse`
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > keeps a retired hook command the rendered template still runs under that event` fails on the hook the template still runs being removed, or on the prune refusing the hook-command row
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > finds a retired hook command under its event and gives no finding for a command that only starts like it` fails on `retired` holding no finding for the retired command
    - `.bkit/core/engine/install/write.test.ts` `reportRetiredSettingsEntries — hook-command rows > names a retired hook command by its event in the advisory and the removed line, with no grant-keeping advice` fails on the advisory or the `removed` line not naming the command under `hooks.PreToolUse`, or on a line that points to `settings.local.json`
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant > upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook` fails on the upgrade refusing the stand-in hook-command row, on the stand-in command still being under `hooks.PreToolUse`, on the emptied group being left, on the person's `consumer-audit.cjs` hook being removed, or on the upgrade output holding no `removed` line that names the command and `hooks.PreToolUse`

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A retired OpenCode `permission.bash` key whose value matches is pruned, and the person's keys stay | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| A retired member or key the rendered template still ships is neither pruned nor reported | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| A retired OpenCode key the rendered OpenCode template ships with another value (`"sudo *": "deny"`) gives no `retired` and no `edited` finding | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| A retired OpenCode key whose value the person changed is reported as edited and kept | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| A retired OpenCode key holding an object or another non-matching value is kept; only an exact value match is removed | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| A contained `.opencode/opencode.json` (it already holds the whole template) still loses its retired key, and key order stays as it is | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 1 |
| A caller-supplied list with an unregistered map-key row throws and removes nothing | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| The one retired list holds every OpenCode `bash`, `read` and `webfetch` key with its retired value | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| Every entry on the one list, the OpenCode keys included, has a `docs/migrations.md` row naming its file, its member or key, and a release tag | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| A second file's retired entries join the `retired-settings-entry` advisory already in the list instead of adding a second advisory with that id | Unit | `.bkit/core/engine/install/write.test.ts` | 2 |
| A dry run with an advisory list reports two retired OpenCode keys with the same value (`curl *`, `wget *`) in a `retired-settings-entry` advisory that names each key, and records the file as drift | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| A clean `.opencode/opencode.json` records no `retired-settings-entry` advisory | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| A real run names each OpenCode key it removed, with the file and the map, in its own line, including two keys with the same value | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| A run without an advisory list warns once that a retired OpenCode key with a changed value is kept, saying the key holds another value than the retired one | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| `bkit upgrade --dry-run` with two OpenCode providers names each retired key once | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 2 |
| A dry run with an advisory list reports a moved `bkit-*` hook as a `retired-settings-entry` advisory | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| A real run names the moved `bkit-*` hook it removed, its old event and every event the template runs it under | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| A moved `bkit-*` hook in `.claude/settings.json` is named in a `removed` line, and no advice about keeping a removed grant (`settings.local.json`) is printed | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| A moved `bkit-*` hook in a contained hooks file (it already holds the whole template) is still stripped and reported | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| A consumer hook beside a moved `bkit-*` hook is kept and not reported | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| `bkit check` over a project with all five hosts installed names the retired entry in `.claude/settings.json`, `.opencode/opencode.json` and `.agents/plugins/bkit/hooks.json` under `retired-settings-entry`, names neither `.cursor/hooks.json` nor `.codex/hooks.json`, and exits 1 | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 3 |
| `bkit upgrade` over the same project removes and names every seeded retired entry, keeps the person's entries in all five host files, and a second `bkit check` reports no `retired-settings-entry` | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 3 |
| A hook-command row strips its command from the group under the named event, and the person's hook in the same group stays | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| A group the hook-command row's command empties is dropped | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| A hook-command row's command the rendered template still runs under that event is neither pruned nor reported | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| A hook-command row's command held under its event is found as `retired`, and a command that only starts like it gives no finding | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| A caller-supplied hook-command row whose command names no `bkit-*` hook file throws and removes nothing | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| A hook-command finding is named by its command and event in the `retired-settings-entry` advisory and the `removed` line, with no grant-keeping advice | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| A real upgrade over a temporary consumer, with a stand-in hook-command row registered, strips the retired `bkit-*` hook from its group, drops a group the removal empties, keeps the person's own hook, and its `retired-settings-entry` output (the `removed` line) names the command and its event | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 4 |

### Planned tests that already exist

- TASK 1 `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > prunes a retired map key whose value matches and keeps the person's keys` — exists at `.bkit/core/engine/install/write.test.ts:1795`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > keeps a retired member or key the rendered template still ships` — exists at `.bkit/core/engine/install/write.test.ts:1808`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > finds a retired curl key and gives no finding for sudo, which the rendered OpenCode template ships as deny` — exists at `.bkit/core/engine/install/write.test.ts:1832`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > reports a retired map key held with another value as edited and keeps it` — exists at `.bkit/core/engine/install/write.test.ts:1851`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/install/write.test.ts` `retired settings list — shipped settings > retired settings list holds the 55 OpenCode bash keys, 2 read keys and the webfetch wildcard` — exists at `.bkit/core/engine/install/write.test.ts:2305`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a second file's retired entries join the retired-settings-entry advisory already in the list` — exists at `.bkit/core/engine/install/write.test.ts:2138`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting > a dry run with an advisory list reports a retired key as a retired-settings-entry advisory` — exists at `.bkit/core/engine/install/modules/opencode.integration.test.ts:1237`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting > a real run names each key it removed` — exists at `.bkit/core/engine/install/modules/opencode.integration.test.ts:1252`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting > a run without an advisory list warns once that a retired key with another value is kept` — exists at `.bkit/core/engine/install/modules/opencode.integration.test.ts:1274`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant > upgrade dry run with two OpenCode providers names each retired key once` — exists at `.bkit/core/engine/commands/install/upgrade.integration.test.ts:2997`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a dry run reports a moved bkit hook as a retired-settings-entry advisory` — exists at `.bkit/core/engine/install/write.test.ts:2192`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a real run names the moved bkit hook, its old event and every event the template runs it under` — exists at `.bkit/core/engine/install/write.test.ts:2201`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a moved bkit hook in .claude/settings.json is named without the grant-keeping advice` — exists at `.bkit/core/engine/install/write.test.ts:2217`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a contained hooks file still loses and reports a moved bkit hook` — exists at `.bkit/core/engine/install/write.test.ts:2232`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant > check over five installed hosts names each file holding a retired entry and exits 1` — exists at `.bkit/core/engine/commands/install/upgrade.integration.test.ts:3089`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant > upgrade over five installed hosts removes and names each retired entry and a second check is clean` — exists at `.bkit/core/engine/commands/install/upgrade.integration.test.ts:3106`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > prunes a retired hook command from its group and keeps the person's hook beside it` — exists at `.bkit/core/engine/install/write.test.ts:1859`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > drops a hook group the retired hook command emptied` — exists at `.bkit/core/engine/install/write.test.ts:1874`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > keeps a retired hook command the rendered template still runs under that event` — exists at `.bkit/core/engine/install/write.test.ts:1886`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune > finds a retired hook command under its event and gives no finding for a command that only starts like it` — exists at `.bkit/core/engine/install/write.test.ts:1905`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/install/write.test.ts` `reportRetiredSettingsEntries — hook-command rows > names a retired hook command by its event in the advisory and the removed line, with no grant-keeping advice` — exists at `.bkit/core/engine/install/write.test.ts:2268`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant > upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook` — exists at `.bkit/core/engine/commands/install/upgrade.integration.test.ts:3142`; update that test in place: add expectations, never remove or loosen one
