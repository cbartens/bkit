# Brief: group 2 — Challenge round 1 findings (tests)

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

- Group 1: One retired-entry mechanism with uniform reporting — done
  - TASK 1: Move the OpenCode retired keys into the one list and prune both shapes through it — done
  - TASK 2: Report retired OpenCode keys through `retired-settings-entry` — done
  - TASK 3: Report moved `bkit-*` hooks through the same channel, and prove the five hosts end to end — done
  - TASK 4: Add the hook-command row shape, so one list row takes back a `bkit-*` hook a release removes outright — done
  - TASK 5: Describe the one mechanism in the install contract and registers, then mirror and rebuild — done
- Group 2: Challenge round 1 findings — this group
  - TASK 6: A contributor plants a `bkit-*` hook command holding line breaks under an event the template does not run it in, and `bkit check` copies it raw into the agent checklist and `.bkit/advisories.md`, forging an `**Action:**` that an agent applies — open
  - TASK 7: The OpenCode retired-entry report tells the person something the run did not do: it prints `removed` before a write that then fails, and warns that an edited `permission.webfetch` map "is kept" when the same run replaces it with the shipped value — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A contributor plants a `bkit-*` hook command holding line breaks under an event the template does not run it in, and `bkit check` copies it raw into the agent checklist and `.bkit/advisories.md`, forging an `**Action:**` that an agent applies
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/write.ts:1077` · **Round:** 1
  - **DONE WHEN:** every consumer-held string the retired-entry report names (a moved-hook command, an edited key's held value) passes through `oneLine` or an equal control-character fold before it reaches the `retired-settings-entry` `detect` text, a `removed` / `would remove` line or the edited-key warning; a command with no control characters is named byte for byte as today.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a line break is named on one line in the advisory and the removed line` fails on the dry run's `retired-settings-entry` `detect` holding the raw line break and the forged `**Action:**` text, and on the real run's `removed` line holding it too

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** The OpenCode retired-entry report tells the person something the run did not do: it prints `removed` before a write that then fails, and warns that an edited `permission.webfetch` map "is kept" when the same run replaces it with the shipped value
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/modules/opencode.ts:423`, `.bkit/core/engine/install/write.ts:898` · **Round:** 1
  - **DONE WHEN:** `reconcileOpencodeJson` and its caller print each `removed` line only after `.opencode/opencode.json` is written, so a failed write prints no `removed` line and the file keeps the key; a retired key whose held value the same run replaces with the shipped value (`permission.webfetch` held as a map) gets no "is kept" warning; the deferral rows `985-install-settings-merge-challenge-low-bkit-core-engine-install-modules-opencode-ts-423-1ece930e` and `985-install-settings-merge-challenge-low-bkit-core-engine-install-write-ts-898-32d8e1ef` are closed.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting > a failed opencode.json write prints no removed line and leaves the retired key in the file` fails on the run printing `removed "curl *": "ask" from permission.bash` before the write throws
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting > a permission.webfetch map the run replaces with the shipped value gets no is-kept warning` fails on the run warning that `permission.webfetch` "is kept" while the written file holds the shipped `"allow"`

<!-- bkit:task 7 end -->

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
| A dry run with an advisory list reports a moved `bkit-*` hook as a `retired-settings-entry` advisory | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| A real run names the moved `bkit-*` hook it removed, its old event and every event the template runs it under | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| A moved `bkit-*` hook in `.claude/settings.json` is named in a `removed` line, and no advice about keeping a removed grant (`settings.local.json`) is printed | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| A moved `bkit-*` hook in a contained hooks file (it already holds the whole template) is still stripped and reported | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| A consumer hook beside a moved `bkit-*` hook is kept and not reported | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| A hook-command row strips its command from the group under the named event, and the person's hook in the same group stays | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| A group the hook-command row's command empties is dropped | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| A hook-command row's command the rendered template still runs under that event is neither pruned nor reported | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| A hook-command row's command held under its event is found as `retired`, and a command that only starts like it gives no finding | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| A caller-supplied hook-command row whose command names no `bkit-*` hook file throws and removes nothing | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| A hook-command finding is named by its command and event in the `retired-settings-entry` advisory and the `removed` line, with no grant-keeping advice | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a line break is named on one line in the advisory and the removed line | Unit | `.bkit/core/engine/install/write.test.ts` | 6 |
| reconcileOpencodeJson — retired entries reporting > a failed opencode.json write prints no removed line and leaves the retired key in the file | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 7 |
| reconcileOpencodeJson — retired entries reporting > a permission.webfetch map the run replaces with the shipped value gets no is-kept warning | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 7 |

### Planned tests that already exist

- TASK 6 `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a line break is named on one line in the advisory and the removed line` — exists at `.bkit/core/engine/install/write.test.ts:2331`; update that test in place: add expectations, never remove or loosen one
