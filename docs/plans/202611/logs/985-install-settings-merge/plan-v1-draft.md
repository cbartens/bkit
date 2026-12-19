# Install: one retired-entry mechanism for every host settings file Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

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

Every host's merged JSON file goes through one of the two writers, and both writers call the one mechanism, so a future retired entry on any host is one list row plus one `docs/migrations.md` row. `.mcp.json` and `.cursor/mcp.json` go through `reconcileMcpJson` (per-entry ownership of the tracker key) and stay outside this mechanism.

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a release retires a shipped grant, `bkit upgrade` removes it from a project's settings, and leaves the person's own entries alone. A grant bkit cannot safely remove is named in the upgrade output with the line to delete.

### Success Criteria

- A test seeds a settings file holding a grant bkit shipped in an earlier release and that the current template drops; after upgrade it is gone, and a person-added entry beside it is untouched.
- The list of retired grants is registered in `docs/migrations.md` (§ Migrations), per its rules.
- `bkit check` reports a retired grant that is still present.
- **Unify existing retired-entry pruners + `bkit check` reporting:** consolidate the three retired-entry paths that already exist on `dev` — `RETIRED_SETTINGS_ENTRIES` (`.claude/settings.json`), `RETIRED_OPENCODE_BASH_ENTRIES` (`.opencode/opencode.json`), and Antigravity's `.agents/plugins/bkit/hooks.json` prune — into one clean, extensible mechanism with uniform `bkit check` reporting (`retired-settings-entry`), so retiring any future shipped entry on any host is a one-row addition.

### Process Sketch

- **WHEN** `bkit check` runs over a project whose Claude settings, OpenCode config or a host hooks file holds a retired entry **→ THEN** it exits 1 and lists one `retired-settings-entry` advisory per file, naming each retired entry.
- **WHEN** `bkit upgrade` runs over the same project **→ THEN** each retired entry is removed, one output line names each removed entry and its file, and the person's own entries stay byte for byte.
- **WHEN** `bkit check` runs again after the upgrade **→ THEN** no `retired-settings-entry` advisory appears and the files report no drift.
- **IF** a retired entry was edited by the person (a Claude look-alike, or an OpenCode key whose value changed) **→ THEN** it is kept, and only `bkit upgrade` warns about it, once per run.
- **IF** the rendered template still ships the retired member or key at that path **→ THEN** it is neither removed nor reported.
- **IF** `bkit upgrade --dry-run` reconciles `.opencode/opencode.json` for a second installed OpenCode provider **→ THEN** each retired key is still named once.

### Concrete Example

**Setup:** A developer upgrades a project that installed bkit `v6.2.0` with `--claude --opencode=openrouter --antigravity`. Before the upgrade:

- `.claude/settings.json` `permissions.ask` holds `Bash(sudo:*)` (shipped by `v6.2.0`, retired) and `Bash(my-deploy:*)` (their own).
- `.opencode/opencode.json` `permission.bash` holds `"curl *": "ask"` (shipped by `v6.2.0`, retired) and `"my-deploy *": "ask"` (their own).
- `.agents/plugins/bkit/hooks.json` `hooks.PreToolUse` holds the `bkit-rules.cjs` hook that the template now runs under `hooks.SessionStart`, plus their own `node scripts/consumer-audit.cjs` hook.

**Steps:**

1. Developer runs `bkit check` → it exits 1; the checklist holds three `retired-settings-entry` advisories, one each for `.claude/settings.json` (`"Bash(sudo:*)" (permissions.ask)`), `.opencode/opencode.json` (`"curl *": "ask" (permission.bash)`) and `.agents/plugins/bkit/hooks.json` (the `bkit-rules.cjs` command under `hooks.PreToolUse`).
2. Developer runs `bkit upgrade` → it prints one `removed` line per entry, naming the file, the path and the entry, then for `.claude/settings.json` once how to keep a removed grant.
3. Developer runs `bkit check` again → no `retired-settings-entry` advisory, and none of the three files is drift.

**Outcome:** The three retired entries are gone; `Bash(my-deploy:*)`, `"my-deploy *": "ask"` and the `consumer-audit.cjs` hook are unchanged.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The rendered template still ships the retired member or key at the same path | Not pruned and not reported; the merge sets the shipped value. |
| An OpenCode retired key whose value the person changed (`"curl *": "deny"`) | Kept; `bkit upgrade` warns once that it differs from the retired value; `bkit check` and `bkit install` say nothing about it. |
| A Claude entry that only starts like a retired entry | Kept; `bkit upgrade` warns once (unchanged behaviour). |
| The file already holds the whole template (contained) | The retired entry is still removed, and key and entry order stay as they are. |
| Dry run (`bkit check`, `bkit upgrade --dry-run`) | The same write is recorded and the file is untouched; `bkit check` gets one advisory per file, `upgrade --dry-run` prints `would remove` lines. |
| A second run after the upgrade | Writes nothing and reports nothing. |
| `bkit upgrade --dry-run` with two OpenCode providers installed | Each retired key is named once, not once per provider pass. |
| A value bkit derives into the file (a Claude `mcp-servers` wildcard) | Kept and not reported (unchanged behaviour). |
| A caller-supplied list names a path other than `permissions.allow` with an unregistered entry | Throws and removes nothing (unchanged guard). |
| A consumer hook in the same group as a moved `bkit-*` hook | The consumer hook stays and is not reported; an emptied group is dropped. |
| A retired OpenCode key holding an object or another non-matching value | Kept; only an exact value match is removed. |
| The destination file is malformed JSON | The existing refusal applies; nothing is written or reported. |
| The destination file is absent (first install) | The template is written as is; nothing is reported. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A retired OpenCode `permission.bash` key whose value matches is pruned, and the person's keys stay | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| A retired member or key the rendered template still ships is neither pruned nor reported | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| A retired OpenCode key whose value the person changed is reported as edited and kept | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| A caller-supplied list with an unregistered map-key row throws and removes nothing | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| The one retired list holds every OpenCode `bash`, `read` and `webfetch` key with its retired value | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| Every entry on the one list, the OpenCode keys included, has a `docs/migrations.md` row naming its file, its member or key, and a release tag | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| A dry run with an advisory list reports a retired OpenCode key as a `retired-settings-entry` advisory and records the file as drift | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| A clean `.opencode/opencode.json` records no `retired-settings-entry` advisory | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| A real run names each OpenCode key it removed, with the file and the map | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| A run without an advisory list warns once that a retired OpenCode key with a changed value is kept | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| `bkit upgrade --dry-run` with two OpenCode providers names each retired key once | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 2 |
| A dry run with an advisory list reports a moved `bkit-*` hook as a `retired-settings-entry` advisory | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| A real run names the moved `bkit-*` hook it removed, its old event and the event the template runs it under | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| A consumer hook beside a moved `bkit-*` hook is kept and not reported | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| `bkit check` over a project with all five hosts installed names the retired entry in `.claude/settings.json`, `.opencode/opencode.json` and `.agents/plugins/bkit/hooks.json` under `retired-settings-entry`, names neither `.cursor/hooks.json` nor `.codex/hooks.json`, and exits 1 | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 3 |
| `bkit upgrade` over the same project removes and names every seeded retired entry, keeps the person's entries in all five host files, and a second `bkit check` reports no `retired-settings-entry` | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 3 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Behaviour a project sees:**

- `bkit check` now lists a `retired-settings-entry` advisory for `.opencode/opencode.json` and for any hooks file (`.agents/plugins/bkit/hooks.json`, `.cursor/hooks.json`, `.codex/hooks.json`, and the hooks in `.claude/settings.json`) that holds a moved `bkit-*` hook. Its exit code is unchanged: these files were already drift, so it already exited 1.
- `bkit install` and `bkit upgrade` now print one `removed` line per retired OpenCode key and per moved `bkit-*` hook they take out; before, they removed them silently.
- A retired OpenCode key the person changed (same key, other value) is kept, as before, and `bkit upgrade` now warns about it once.
- A retired Claude entry the rendered template ships again is now kept instead of being removed and re-added. No such entry exists today (pinned by `retired settings list — shipped settings`).

**Names (engine-internal; the npm package exports only `dist/cli.js`):**

<!-- prettier-ignore -->
| Name | Change |
| --- | --- |
| `RetiredSettingsEntry` | Gains optional `key`; with `key`, the row is a map key whose value must equal `value`. |
| `RetiredSettingsFinding` | Gains optional `key`. |
| `pruneRetiredSettingsEntries(rel, doc, list?, template?)` | Gains the fourth parameter; handles map-key rows. |
| `reportRetiredSettingsEntries` | Exported (was module-private); also reports moved-hook findings. |
| `reconcileOpencodeJson(renderedTemplate, relDst, dryRun, ws, options?)` | Gains `options: { advisories?, reportRetired? }`. |
| `RETIRED_OPENCODE_BASH_ENTRIES`, `RETIRED_OPENCODE_PERMISSION_ENTRIES` | Deleted; their rows move into `RETIRED_SETTINGS_ENTRIES`. |
| `pruneRetiredOpencodeBashEntries`, `pruneRetiredPermissionMap` | Deleted (module-private in `opencode.ts`). |
| Advisory id `retired-settings-entry` | Unchanged; now emitted for every host file. |

**Sensitive-file changes:**

- [ ] confirmed — `.bkit/core/engine/install/write.ts`: the retired list gains the 58 OpenCode map-key rows and loses the two OpenCode constants; prune and find handle map keys and skip what the template ships; the moved-hook rule reports what it strips; `reportRetiredSettingsEntries` is exported.
- [ ] confirmed — `.bkit/core/engine/install/modules/opencode.ts`: `reconcileOpencodeJson` prunes and reports through the one list and takes an options object; the two OpenCode prune helpers are deleted.
- [ ] confirmed — `.bkit/core/engine/commands/install/upgrade.ts`: the additional-provider `reconcileOpencodeJson` call passes `{ reportRetired: false }`.
- [ ] confirmed — `dist/install/write.js`, `dist/install/modules/opencode.js`, `dist/commands/install/upgrade.js`: rebuilt by `pnpm build` from the three sources above, no hand edit.
- No settings template, hook file, CI workflow or `.husky/*` file changes.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Does the moved-hook cleanup become list rows?** The Antigravity cleanup works by rule, not by list: when the template runs a bkit hook under a different event, bkit strips the old copy from the event it left. It needs no row when a hook moves, and it already covers every host's hooks file. The question is whether the one mechanism keeps that rule (and only shares its reporting with the list), or replaces it with one list row per moved hook.
  - A) Keep the rule inside the one mechanism, and report what it strips through the same `retired-settings-entry` advisory and output lines — no row to forget when a hook moves; the mechanism has two inputs (the list and the template), not one.
  - B) Replace the rule with list rows (`{ file, path: "hooks.PreToolUse", value: <command> }`) — one input only; every future hook move needs a row and a `docs/migrations.md` row, and a missed row leaves a stale hook that fires twice.
  - Recommended: A) — `Decision order` step 2: decision row `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted` (ACTIVE) names the moved-hook rule as a retirement mechanism of its own, and step 5: it has fewer moving parts once built (no row per hook move). Left open for the orchestrator.
  - Default if unanswered: the plan assumes A.
- **Q2 — What should the upgrade tell an OpenCode user who wants a removed rule back?** For Claude, the upgrade says once per file how to keep a removed grant (the personal `.claude/settings.local.json`, or the `mcp-servers` block for the whole team). OpenCode has no personal settings file that bkit is known to leave alone and that is known to beat the project's `"*": "allow"` row, so there is no verified route to name.
  - A) Print the `removed` lines only, with no keep route for OpenCode — every retired OpenCode key is a rule bkit retired because the guard plugin now covers it; a person who typed the exact text by hand still sees which line went, and can re-add it with any change, which bkit then keeps.
  - B) Name the user-level `~/.config/opencode/opencode.json` as the personal route — matches Claude's wording; first needs a live check on OpenCode that a user-level `permission.bash` key survives the project's `"*": "allow"` (last match wins), or the advice is wrong.
  - Recommended: A) — `Decision order` step 5: fewest moving parts and no unverified advice; step 1 drops B until a live check backs it (`Verify symbols first`). Left open for the orchestrator.
  - Default if unanswered: the plan assumes A.
- **Assumption [check this first]:** `bkit check` reaches `reconcileOpencodeJson` only through `runOpencodeModule` in dry-run mode with `ctx.advisories` (`check.ts:22`, `opencode.ts:574`) → if wrong, the OpenCode advisory never reaches the `bkit check` checklist, and Task 2 also needs a wiring change in `.bkit/core/engine/commands/install/install.ts`.
- **Assumption [check this first]:** For a map entry, "the rendered template still ships it" means the template holds the same key with any value, exactly as `pruneRetiredPermissionMap` checks today (`opencode.ts:481`); for an array entry it means the same member → if wrong (value-level matching for keys), a retired `"ask"` key the template now generates with another value would be removed and re-added on every run, and `bkit check` would report drift forever.
- **Assumption:** Moving the 58 OpenCode keys into the one list changes no OpenCode pruning result: same keys, same values, same template-key skip → if wrong, the existing `reconcileOpencodeJson — retired permission.bash keys` tests in `.bkit/core/engine/install/modules/opencode.integration.test.ts` go red (Task 1 `DONE WHEN`).
- **Assumption:** The `Narrative` is the issue's `Outcome` word for word, because the issue body uses the idea headings and has no `Narrative` field; the `Success Criteria` are the issue's three criteria plus the owner's 2026-12-19 changed item, word for word → if the owner wants a different contract, the Acceptance Scenario confirmation corrects it before the build.
- **Assumption:** The two edited-entry rules stay per shape: an array member that only starts like a retired value (Claude, unchanged), and a map key held with another value (OpenCode, new) → if wrong, OpenCode look-alike keys (`"curl -s *"`) would also need a warning, which adds noise for glob keys.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach (not taken):** keep the two lists and the OpenCode prune helpers as they are, and only call `reportRetiredSettingsEntries` from `reconcileOpencodeJson` with a second finder for map keys. It gives `bkit check` an OpenCode advisory with the fewest lines changed. It leaves out the single list and the moved-hook reporting, and gives up the "one-row addition on any host" property: a retired OpenCode key still needs a row in a different structure with different rules. The owner's scope revision of 2026-12-19 settles this: it asks to "consolidate the three retired-entry paths ... into one clean, extensible mechanism with uniform `bkit check` reporting". `Decision order` step 1 (scope is the owner's).
2. **Rejected — per-host lists with a shared reporter:** keep `RETIRED_OPENCODE_BASH_ENTRIES` and `RETIRED_OPENCODE_PERMISSION_ENTRIES` beside `RETIRED_SETTINGS_ENTRIES` and share only the report. Two data shapes and two prune paths stay, so the next host with map-shaped settings adds a third. `Decision order` step 5 (maintainability: fewest moving parts once built); decision row `985-one-retired-entry-list-for-every-host-settings-file`.
3. **Rejected — move the mechanism into a new `.bkit/core/engine/install/retired-entries.ts`:** `write.ts` is 1295 lines, but extending it breaks no caller or contract, so a new file has no `Reuse Inventory` reason (`Improve over duplicate`). `Decision order` step 1 (rule).
4. **Rejected — record in `.bkit/version` what bkit wrote:** rejected by the owner, decision row `985-retired-settings-entries-fixed-list`. `Decision order` step 2.
5. **Rejected (Q1 option B) — list rows for moved hooks:** see Q1; recommended A. `Decision order` step 2 (decision row `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted`) and step 5.
6. **Future phase — a capability rule for retired-entry pruning:** a `scripts/graphify/bkit-graph-drift-rules.json` rule with owner `.bkit/core/engine/install/write.ts` and marker `RETIRED_SETTINGS_ENTRIES` would make a second retired list show up as `bypassed` in `docs/capabilities.md`. Goal `Checks over instructions`; listed under `Suggested Scope Expansion` for the owner, not built here (`Scope discipline`).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| **Speculative pruning for `.cursor/hooks.json`, `.codex/hooks.json`, and `.codex/config.toml`:** dropped (YAGNI). None of those files have ever had a retired bkit entry, and `.codex/config.toml` has not shipped yet ([#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) is on hold for field tests). | `Exempt`: no retired row exists to add; the one list already serves these files, and the generic moved-hook rule keeps running on the two `hooks.json` files as today. Deferral row `985-install-settings-merge-speculative-host-pruning-dropped`. | The build that first retires an entry in one of these files (one list row plus one `docs/migrations.md` row); `.codex/config.toml` with #1282. |
| Not in scope: widening any grant, or the hook-group merge rules, which already replace bkit's own groups. | `Exempt`: the plan only removes and reports retired entries. Deferral row `985-install-settings-merge-grant-widening-and-hook-group-merge-excluded`. | Issue #985 `Constraints and non-goals`. |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlap | Recommendation |
| --- | --- | --- | --- |
| `retiredStem` leaves `)` on `Bash(git push --force-with-lease:*)`, so an edited look-alike of that row is not warned about | `docs/deferrals.jsonl` `1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-528` (OPEN, LOW) | Same function, `findRetiredSettingsEntries`, that Task 1 extends | Fold in only on an owner decision: one stem fix plus one unit test in Task 1. |
| Old grants from bkit `v0.2.0`-`v0.3.0` and `v4.1.5`-`v4.10.0` that no list row names | `docs/deferrals.jsonl` `985-install-settings-merge-challenge-low-bkit-core-engine-install-write-ts-366` (OPEN, LOW) | Adds rows to the list this plan reshapes | Keep deferred: it needs a release-history survey, not a mechanism change. |
| Edited Codex driver warning only matches `"hold"` | `docs/deferrals.jsonl` `1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-895` (OPEN, LOW) | Same file (`write.ts` driver fixes), different mechanism | Keep separate. |
| Edited `bkit-rules.cjs` driver warning silenced by a comment | `docs/deferrals.jsonl` `1117-retire-stale-antigravity-challenge-low-bkit-core-engine-install-write-ts-860` (OPEN, LOW) | Same file, Antigravity driver retirement, different mechanism | Keep separate. |
| Capability rule that flags a second retired list | `docs/capabilities.md` (no retired-entry rule); `scripts/graphify/bkit-graph-drift-rules.json` | Would guard the one-list shape this plan builds | Propose as a follow-up for the owner (goal `Checks over instructions`). |
| Migrations review | [#1185](https://github.com/cbartens/bkit/issues/1185) | Reviews the `docs/migrations.md` rows this plan edits | Keep separate. |

## Security & Privacy

- [ ] **New API Route** — not applicable: no route.
- [ ] **New DB Table/Column** — not applicable: no database.
- [ ] **Role-Gated Mutation** — not applicable.
- [x] **User Input** — the consumer's settings files are untrusted input to the merge. Malformed JSON keeps the existing refusal (`writeTier2JsonContained`, `reconcileOpencodeJson`); a map value that is an object or array matches only by deep equality and is otherwise kept; `assertRetirableEntry` keeps an unregistered list from removing a `deny` or `ask` row, now for map-key rows too. Removing the 58 OpenCode keys and the 61 Claude rows is already shipped behaviour; this plan adds no new removal and no new grant, so no guard is loosened (`docs/security.md` § Trust boundaries).
- [ ] **PII** — not applicable: the output names settings entries only.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added or removed; `package.json` and `pnpm-lock.yaml` stay as they are.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` (2026-12-19) lists dev-only minor or patch lags (`vitest` 5.1.0 → 5.1.2, `@vitest/coverage-v8` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.97.0, `oxlint-tsgolint`, `prettier` 3.9.10 → 3.10.2, `lint-staged`, `@types/node`, `vite`) and `cross-spawn` 7.1.2 → 8.0.0 (runtime, major). None blocks this build: the work uses no new API of any of them. Toolchain: Node `v24.22.0` (`.nvmrc` `24`), pnpm `10.34.9`.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** the worktree files are readable and writable; no user detail is missing beyond Q1 and Q2.
- [ ] **Project Context:** read decision rows `985-retired-settings-entries-fixed-list` and `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted` (ACTIVE), deferral rows `985-install-settings-merge-challenge-low-bkit-core-engine-install-write-ts-366` (OPEN), `-408` (CLOSED by a pin that no list value is shipped), `1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-528` (OPEN), and the open `docs/failures.jsonl` rows (none touch these files).
- [ ] **Project Documents:** assessed through `.agents/docs.md`; see `Documentation Consultation`. The testing strategy follows `docs/testing.md` § Which tier does a behaviour need? (Unit for single-module logic, Integration for a full CLI run against a temporary consumer).
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered — no credential is added or read.
- [ ] **Schema State:** not triggered — no database; `docs/data-schema.md` does not exist in this repo.
- [ ] **Architecture & UI:** no new component or package boundary; the change stays inside `.bkit/core/engine/install/` and `commands/install/` (`docs/architecture.md` § Package boundaries, § Install Lifecycle). No UI.
- [ ] **Observability:** the new output lines use the install-side `[bkit]` prefix and the existing `PreflightFinding` advisory (`docs/observability.md` § Log Format, § Advisory Checklist Output); no new log name.
- [ ] **Deployments & Setup:** not triggered — no CI, release or setup change.
- [ ] **Notifications:** not triggered — no alert or toast.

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
| architecture | `docs/architecture.md` | yes — engine change inside the install lifecycle | `docs/architecture.md` § Package boundaries, § Install Lifecycle (Three Phases), § File placement | covered | None: no new file kind; every change sits in existing files under `.bkit/core/engine/install/` and `commands/install/`. |
| technology | `docs/technology.md` | yes — assessed | `docs/technology.md` § Stack | covered | None: TypeScript and Vitest only, no new dependency. |
| security | `docs/security.md` | yes — the change removes permission rows from host settings | `docs/security.md` § Trust boundaries, § Input validation | partial | The doc does not describe retired-row removal. Alternative evidence: the existing `assertRetirableEntry` guard (`write.ts:649`) keeps an unregistered list from removing a `deny` or `ask` row. Action: keep that guard over map-key rows too (Task 1); no doc change. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Test first, § Key test files (`write.test.ts`, `claude.integration.test.ts` rows) | covered | Action: update the § Key test files rows for `write.test.ts`, `claude.integration.test.ts` and the OpenCode host coverage row (Task 4). |
| data schema | `docs/data-schema.md` | no — no database | none | none | None. |
| observability | `docs/observability.md` | yes — new output lines and advisories | `docs/observability.md` § Log Format, § Advisory Checklist Output | covered | None: reuses the `[bkit]` install prefix and the existing advisory id. |
| deployments | `docs/deployments.md` | no — no CI, release or branch change | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| noise | `docs/noise.md` | no — no signal is downgraded | none | none | None. |
| setup | `docs/setup.md` | no — no local-setup change | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md` § Reading the register and the Install rows | partial | No capability rule owns retired-entry pruning. Proposed separately in `Suggested Scope Expansion`, not changed here. |
| migrations register | `docs/migrations.md` | yes — the list rows are registered there | `docs/migrations.md` rules box, § Migrations rows "Moved `bkit-*` hook entries pruned across events", "Retired settings entries removed", "Retired v6.2.0 shipped Claude asks removed", "Retired OpenCode permission asks removed" | covered | Action: list every OpenCode key in its row and point the three rows at the one mechanism (Tasks 1 and 4). |
| install contract | `.bkit/core/.bkit/install.md` (installed as `.bkit/install.md`) | yes — describes the merge rules | `.bkit/core/.bkit/install.md` § merge rules (`:229-237`) | partial | The text names `RETIRED_SETTINGS_ENTRIES` for Claude only and says "Only `permissions.allow` entries may be listed; any other path throws", which is stale (registered `ask` and `deny` rows exist). Action: rewrite that bullet for the one mechanism and the five hosts (Task 4). |
| host differences | `.bkit/core/.bkit/providers.md` | yes — five-host parity | `.bkit/core/.bkit/providers.md` § Permissions / auto-approve, § Verified host limitations | covered | None: no host limitation is added; the per-host coverage lives in the install contract (one home per fact). |
| decisions and knowledge | `docs/decisions.jsonl`, `docs/knowledge.jsonl` | yes | `bkit ledgers query --ledger=decisions` (rows above); `docs/knowledge.jsonl` row on changed generated shell permission rows | covered | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

None — bkit has no database. The files read and written are consumer JSON settings files on disk, listed in `Context`.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| One retired list holding array members and map keys for every host file | `.bkit/core/engine/install/write.ts` | `rg -n "RETIRED_\|pruneRetired\|findRetired" .bkit/core/engine --type ts`; `rg -l "RETIRED_OPENCODE_BASH_ENTRIES\|RETIRED_OPENCODE_PERMISSION_ENTRIES"` (hits: `write.ts`, `opencode.ts`, `docs/migrations.md`, `docs/knowledge.jsonl`); `rg -l -i retired docs/capabilities.md scripts/graphify/bkit-graph-drift-rules.json` (none; known hit `RETIRED_SETTINGS_ENTRIES` in `write.ts` found 6 times); package deps (`package.json`: no JSON-merge library) | `RETIRED_SETTINGS_ENTRIES` + `RetiredSettingsEntry` — covers array members for any file, missing map keys; `RETIRED_OPENCODE_BASH_ENTRIES` / `RETIRED_OPENCODE_PERMISSION_ENTRIES` — map keys for OpenCode only | EXTEND | `RetiredSettingsEntry` gains an optional `key`; the 58 OpenCode keys become rows of `RETIRED_SETTINGS_ENTRIES`; the two OpenCode constants are deleted (`Supersession Inventory`). |
| Prune and find for map-key rows, with the template-shipped skip | `.bkit/core/engine/install/write.ts` | references to `pruneRetiredSettingsEntries`, `findRetiredSettingsEntries` (callers: `writeTier2JsonContained`, `write.test.ts`, `claude.integration.test.ts`); `pruneRetiredPermissionMap` / `pruneRetiredOpencodeBashEntries` in `opencode.ts:472-510` | `pruneRetiredSettingsEntries` — arrays only, no template skip; `findRetiredSettingsEntries` — arrays only, already takes the template; `pruneRetiredPermissionMap` — map keys with template skip, no findings | EXTEND | Both functions handle map-key rows and skip a member or key the rendered template ships; the OpenCode helpers are deleted. |
| `bkit check` advisory, removed lines and edited warning for OpenCode | `.bkit/core/engine/install/modules/opencode.ts` | references to `reconcileOpencodeJson` (callers: `runOpencodeModule` `opencode.ts:574`, `upgrade.ts:366`, `upgrade.ts:827`, tests); `reportRetiredSettingsEntries` (`write.ts:729`, module-private) | `reportRetiredSettingsEntries` — Claude-only keep advice inside; `reconcileOpencodeJson` — prunes, reports nothing | EXTEND | `reconcileOpencodeJson` takes an options object with `advisories` and `reportRetired`, calls the one prune and find, and reports through the exported `reportRetiredSettingsEntries`; the keep advice is printed only for `.claude/settings.json`. |
| Reporting what the moved-hook rule strips | `.bkit/core/engine/install/write.ts` | references to `pruneMovedBkitHooks` (callers: `mergeManagedJson` `write.ts:397`, `writeTier2JsonContained` `write.ts:894`) | `pruneMovedBkitHooks` — strips, returns only the document | EXTEND | It collects each stripped command as a finding when given a collector; `writeTier2JsonContained` passes one and reports it with the list findings. |
| One report per retired entry when upgrade reconciles a second OpenCode provider | `.bkit/core/engine/commands/install/upgrade.ts` | `rg -n "reconcileOpencodeJson" .bkit/core/engine/commands/install/upgrade.ts` (`:366`, `:827`) | The additional-provider loop (`upgrade.ts:815-835`) | EXTEND | The loop passes `reportRetired: false`, so a dry run names each retired key once. |
| Five-host integration coverage | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | `rg -n "#985" .bkit/core/engine/commands/install/upgrade.integration.test.ts` (`describe` at `:2869` with a `runCli` helper) | The `#985 — upgrade takes back a retired settings grant` suite — Claude only | EXTEND | Two cases seed all five hosts in one consumer. |
| Merge-rule and register docs | `.bkit/core/.bkit/install.md`, `docs/migrations.md`, `docs/testing.md` | `rg -n "retired-settings-entry\|RETIRED_" .bkit/core/.bkit docs` | The merge-rules bullet (`install.md:233`), the four `docs/migrations.md` rows, the `docs/testing.md` key-test rows | EXTEND | Rewritten for the one mechanism and five hosts. |

## Architecture & Component Changes

Every change is an `EXTEND` row of `Reuse Inventory`; no file is created.

**Ledger rows:** `985-one-retired-entry-list-for-every-host-settings-file`, `985-retired-entry-shipped-by-template-is-kept`, `985-retired-map-key-with-changed-value-is-edited`, `985-install-settings-merge-speculative-host-pruning-dropped`, `985-install-settings-merge-grant-widening-and-hook-group-merge-excluded`

### Database Migrations

None — no database. The bkit upgrade migrations this plan touches are the existing `docs/migrations.md` rows; no new migration and no new retired row is added.

### Install engine

#### [MODIFY] `.bkit/core/engine/install/write.ts`

- **Existence Check:** exists (1295 lines); the retired-entry block is `:461-858`, `pruneMovedBkitHooks` is `:309-391`.
- `RetiredSettingsEntry` gains an optional `key: string`. Without `key`, the row is an array member: `value` is the exact string at `path`. With `key`, the row is a map key: `path` names an object, `key` the key and `value` the exact value it held (`"ask"` / `"deny"`).
- `RETIRED_SETTINGS_ENTRIES` gains the 58 OpenCode rows (`file: ".opencode/opencode.json"`, `path: "permission.bash"` / `"permission.read"` / `"permission.webfetch"`), each with a release comment as today. `RETIRED_OPENCODE_BASH_ENTRIES` and `RETIRED_OPENCODE_PERMISSION_ENTRIES` are deleted. `REGISTERED_RETIRED_ENTRIES` and `assertRetirableEntry` keep their rule: only a registered row may name a path other than `permissions.allow`.
- `pruneRetiredSettingsEntries(rel, doc, list?, template?)`: removes an array member or a map key whose value equals the row's `value` (deep JSON equality), and skips a member or key the rendered `template` holds at that path (decision row `985-retired-entry-shipped-by-template-is-kept`). A document holding none comes back as the same object.
- `findRetiredSettingsEntries(rel, doc, template?, list?)`: returns `retired` for both shapes and `edited` for an array look-alike (unchanged rule) or a map key held with another value (decision row `985-retired-map-key-with-changed-value-is-edited`). `RetiredSettingsFinding` gains an optional `key`.
- `pruneMovedBkitHooks(doc, template, moved?)`: when given a `moved` collector, pushes one finding per stripped `bkit-*` command (`file`, `path: "hooks.<old event>"`, `value: <command>`, `retired: "hooks.<event the template runs it under>"`). `mergeManagedJson` calls it without a collector, as today.
- `reportRetiredSettingsEntries` is exported and takes the moved-hook findings too. The `retired-settings-entry` advisory and the `removed` / `would remove` lines name map entries as `"<key>": "<value>"` and moved hooks by command, event and target event. `keepRemovedGrantAdvice` runs only for a file matching `.claude/settings.json` (Q2 default A).
- `writeTier2JsonContained` passes the rendered template to the prune, collects moved-hook findings and reports both; its write logic and write set are unchanged.
- Logging: `console.log` / `console.warn` with the existing `[bkit]` prefix, as the current report does (`docs/observability.md` § Log Format).

#### [MODIFY] `.bkit/core/engine/install/modules/opencode.ts`

- **Existence Check:** exists (645 lines); `reconcileOpencodeJson` at `:375`, the prune helpers at `:472-510`.
- `reconcileOpencodeJson(renderedTemplate, relDst, dryRun, ws, options?: { advisories?: PreflightFinding[]; reportRetired?: boolean })` replaces `pruneRetiredOpencodeBashEntries` with `pruneRetiredSettingsEntries(relDst, existing, RETIRED_SETTINGS_ENTRIES, template)` and, unless `reportRetired` is `false`, reports `findRetiredSettingsEntries(...)` through `reportRetiredSettingsEntries`. The "an emptied map takes the shipped value" rule and the provider and tracker merges are unchanged.
- `runOpencodeModule` passes `{ advisories: ctx.advisories }`.
- `pruneRetiredOpencodeBashEntries` and `pruneRetiredPermissionMap` are deleted, and so are the imports of the two OpenCode constants.

#### [MODIFY] `.bkit/core/engine/commands/install/upgrade.ts`

- **Existence Check:** exists; `reconcileOpencodeJson` calls at `:366` and `:827`.
- `:366` passes no options (upgrade output: `removed` lines plus the edited warning).
- The additional-provider loop at `:827` passes `{ reportRetired: false }`, so `bkit upgrade --dry-run` names each retired key once.

#### [MODIFY] `dist/install/write.js`, `dist/install/modules/opencode.js`, `dist/commands/install/upgrade.js`

- Rebuilt by `pnpm build` (`.agents/rules.md` § Repo Authoring, **Engine builds**).

### Tests

#### [MODIFY] `.bkit/core/engine/install/write.test.ts`

- New unit cases for map-key rows, the template-shipped skip, edited map keys and moved-hook reporting. The list-count test `retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row` counts `.claude/settings.json` rows only. `retired settings list — shipped settings` reads each row's path for both shapes.

#### [MODIFY] `.bkit/core/engine/install/modules/opencode.integration.test.ts`

- New cases for the OpenCode advisory, removed lines and edited warning; the existing `reconcileOpencodeJson — retired permission.bash keys` cases stay as they are and must pass.

#### [MODIFY] `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

- The `#985` suite gains the two-provider dry-run case and the two five-host cases.

### Docs

#### [MODIFY] `docs/migrations.md`

- "Retired OpenCode permission asks removed": names every retired key with its value, and its `Where` cell names `RETIRED_SETTINGS_ENTRIES` and `pruneRetiredSettingsEntries`. "Retired settings entries removed" and "Moved `bkit-*` hook entries pruned across events": say that `bkit check` reports through `retired-settings-entry` on every host.

#### [MODIFY] `.bkit/core/.bkit/install.md`

- The merge-rules bullet describes the one list (array members and map keys), the five hosts, the template-shipped skip, and the reporting; the stale "Only `permissions.allow` entries may be listed; any other path throws" sentence is replaced by the registered-row rule. Mirrored to `.bkit/install.md` by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.

#### [MODIFY] `docs/testing.md`

- § Key test files rows for `write.test.ts` and `claude.integration.test.ts`, and the OpenCode host coverage table, name the new cases.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `RETIRED_OPENCODE_BASH_ENTRIES` in `.bkit/core/engine/install/write.ts` | Map-key rows of `RETIRED_SETTINGS_ENTRIES` | DELETE | Same keys and values in the one list; only `opencode.ts` imports it. |
| `RETIRED_OPENCODE_PERMISSION_ENTRIES` in `.bkit/core/engine/install/write.ts` | Map-key rows of `RETIRED_SETTINGS_ENTRIES` | DELETE | Same; only `opencode.ts` imports it. |
| `pruneRetiredOpencodeBashEntries` in `.bkit/core/engine/install/modules/opencode.ts` | `pruneRetiredSettingsEntries` with the rendered template | DELETE | Same exact-value and template-key rules, now shared. |
| `pruneRetiredPermissionMap` in `.bkit/core/engine/install/modules/opencode.ts` | `pruneRetiredSettingsEntries` | DELETE | Its only caller is deleted. |
| `retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row` in `.bkit/core/engine/install/write.test.ts` | The same test, counting `.claude/settings.json` rows only | UPDATE | The total grows by the 58 OpenCode rows; the Claude counts it pins stay. |
| `retired settings list — shipped settings` › `no retired value is in the shipped .bkit/shared/.claude/settings.json at its path` in `.bkit/core/engine/install/write.test.ts` | The same test, limited to `.claude/settings.json` array rows | UPDATE | OpenCode keys are rendered, not shipped as text; their skip is covered at run time by the template-shipped test. |

No obsolete test file is removed: the `reconcileOpencodeJson — retired permission.bash keys` cases still describe current behaviour.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/migrations.md` | OpenCode row lists every retired key with its value and names the one list; the Claude and moved-hook rows say `bkit check` reports them through `retired-settings-entry` (Tasks 1 and 4). |
| `.bkit/core/.bkit/install.md` (mirror `.bkit/install.md`) | Merge-rules bullet rewritten for the one mechanism, the five hosts and the reporting; stale `permissions.allow`-only sentence replaced (Task 4). |
| `docs/testing.md` | § Key test files rows for `write.test.ts` and `claude.integration.test.ts`, and § OpenCode host test coverage (Task 4). |
| `docs/decisions.jsonl` | Rows `985-one-retired-entry-list-for-every-host-settings-file`, `985-retired-entry-shipped-by-template-is-kept`, `985-retired-map-key-with-changed-value-is-edited` (written by this plan). |
| `docs/knowledge.jsonl` | None. |
| `docs/architecture.md` | None: no topology or boundary change. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | None: not present, no database. |
| `docs/design.md` | None. |
| `docs/observability.md` | None: existing prefix and advisory id. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None. | No database. |
| **Code** | `git revert {COMMIT}` of the build commit, then `pnpm build`. | Code-only — `git revert` sufficient. A project that upgraded in between has already lost only entries that today's release also removes; nothing to restore. |
| **Risk window** | None. | No deploy step; a release carries the change. |

## Agent Execution Runbook

One group of four tasks, in build order: the one list and its prune (Task 1), OpenCode reporting (Task 2), moved-hook reporting and the five-host proof (Task 3), then docs, mirrors and the `dist/` rebuild (Task 4). Planned `TEST FIRST` tests: 12 (caps: 5 tasks and 25 tests per group; 10 tests across 3 files per task).

<!-- bkit:group 1 start -->

### TASK GROUP 1: One retired-entry mechanism with uniform reporting

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Move the OpenCode retired keys into the one list and prune both shapes through it
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `docs/security.md`: § Trust boundaries (the registered-row guard stays)
  - **READ:** `pruneRetiredOpencodeBashEntries` in `.bkit/core/engine/install/modules/opencode.ts`: the exact-value and template-key rules being moved
  - **UPDATE:** `RetiredSettingsEntry` in `.bkit/core/engine/install/write.ts`: optional `key` (map-key row)
  - **UPDATE:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: gains the 55 `permission.bash` keys (46 `ask`, 9 `deny`), the 2 `permission.read` keys and the `permission.webfetch` `*` key for `.opencode/opencode.json`, each with its release comment
  - **UPDATE:** `REGISTERED_RETIRED_ENTRIES` in `.bkit/core/engine/install/write.ts`: a row's identity includes its `key`
  - **UPDATE:** `assertRetirableEntry` in `.bkit/core/engine/install/write.ts`: an injected row with a registered path and value but another key still throws
  - **UPDATE:** `pruneRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: removes a map key whose value deep-equals the row's, takes the rendered template and skips a member or key it ships at that path
  - **UPDATE:** `findRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: map-key rows; a key held with another value is `edited`
  - **UPDATE:** `RetiredSettingsFinding` in `.bkit/core/engine/install/write.ts`: optional `key`
  - **UPDATE:** `writeTier2JsonContained` in `.bkit/core/engine/install/write.ts`: passes the rendered template to the prune
  - **UPDATE:** `reconcileOpencodeJson` in `.bkit/core/engine/install/modules/opencode.ts`: calls `pruneRetiredSettingsEntries(relDst, existing, RETIRED_SETTINGS_ENTRIES, template)` in place of `pruneRetiredOpencodeBashEntries`
  - **DELETE:** `RETIRED_OPENCODE_BASH_ENTRIES` in `.bkit/core/engine/install/write.ts`: rows moved into the one list
  - **DELETE:** `RETIRED_OPENCODE_PERMISSION_ENTRIES` in `.bkit/core/engine/install/write.ts`: rows moved into the one list
  - **DELETE:** `pruneRetiredOpencodeBashEntries` in `.bkit/core/engine/install/modules/opencode.ts`: replaced by the shared prune, with the two constants' imports
  - **DELETE:** `pruneRetiredPermissionMap` in `.bkit/core/engine/install/modules/opencode.ts`: its only caller is deleted
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: new cases below; `retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row` counts `.claude/settings.json` rows only; `retired settings list — shipped settings` checks `.claude/settings.json` array rows only; `retired settings list — docs/migrations.md` looks up a map-key row by its `key`
  - **UPDATE:** `docs/migrations.md`: the "Retired OpenCode permission asks removed" row lists every retired key with its value and release tag, and its `Where` cell names `RETIRED_SETTINGS_ENTRIES` and `pruneRetiredSettingsEntries`
  - **DONE WHEN:** `rg -n "RETIRED_OPENCODE_|pruneRetiredPermissionMap|pruneRetiredOpencodeBashEntries" .bkit/core/engine` finds nothing; the new `write.test.ts` cases pass, including `throws on an injected map-key row the list does not register`; `retired settings list — docs/migrations.md` passes with the OpenCode rows; every case in `reconcileOpencodeJson — retired permission.bash keys` in `.bkit/core/engine/install/modules/opencode.integration.test.ts` passes unchanged; `pnpm typecheck` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › prunes a retired map key whose value matches and keeps the person's keys` fails on the retired `curl *` key still being in `permission.bash` after the prune
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › keeps a retired member or key the rendered template still ships` fails on the shipped member being removed
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › reports a retired map key held with another value as edited and keeps it` fails on the `edited` findings being empty
    - `.bkit/core/engine/install/write.test.ts` `retired settings list — shipped settings › retired settings list holds the 55 OpenCode bash keys, 2 read keys and the webfetch wildcard` fails on the OpenCode bash row count "expected 0 to be 55"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Report retired OpenCode keys through `retired-settings-entry`
  - **READ:** `docs/observability.md`: § Log Format, § Advisory Checklist Output
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **UPDATE:** `reportRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: exported; names a map-key finding as `"<key>": "<value>" (<path>)`; `keepRemovedGrantAdvice` runs only for `.claude/settings.json`
  - **UPDATE:** `reconcileOpencodeJson` in `.bkit/core/engine/install/modules/opencode.ts`: takes `options?: { advisories?: PreflightFinding[]; reportRetired?: boolean }`; unless `reportRetired` is `false`, reports `findRetiredSettingsEntries` through `reportRetiredSettingsEntries`
  - **UPDATE:** `runOpencodeModule` in `.bkit/core/engine/install/modules/opencode.ts`: passes `{ advisories: ctx.advisories }`
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.ts`: the additional-provider `reconcileOpencodeJson` call (`:827`) passes `{ reportRetired: false }`
  - **UPDATE:** `.bkit/core/engine/install/modules/opencode.integration.test.ts`: a `reconcileOpencodeJson — retired entries reporting` describe with the cases below and `a clean opencode.json records no retired-settings-entry advisory`
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: the two-provider case in `#985 — upgrade takes back a retired settings grant` (installs `--opencode=openrouter`, then `--opencode=ollama`)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a `bkit check` dry run over a seeded `.opencode/opencode.json` records one `retired-settings-entry` advisory naming the file; a clean file records none; the cases below pass; the existing `claude.integration.test.ts` case `runClaudeModule dry run reports retired settings entries` still passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting › a dry run with an advisory list reports a retired key as a retired-settings-entry advisory` fails on no advisory with id `retired-settings-entry` being recorded
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting › a real run names each key it removed` fails on the output holding no line that names the removed `curl *` key
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting › a run without an advisory list warns once that a retired key with another value is kept` fails on no warning being printed for the edited key
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant › upgrade dry run with two OpenCode providers names each retired key once` fails on the retired key's line count "expected 0 to be 1"

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Report moved `bkit-*` hooks through the same channel, and prove the five hosts end to end
  - **READ:** `pruneMovedBkitHooks` in `.bkit/core/engine/install/write.ts`: the strip rule that gains a collector
  - **READ:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: the `#1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group` seed for the Antigravity moved hook
  - **READ:** `docs/observability.md`: § Advisory Checklist Output
  - **UPDATE:** `pruneMovedBkitHooks` in `.bkit/core/engine/install/write.ts`: optional `moved` collector, one finding per stripped command with its old event and the event the template runs it under; `mergeManagedJson` passes none
  - **UPDATE:** `writeTier2JsonContained` in `.bkit/core/engine/install/write.ts`: collects moved-hook findings and reports them with the list findings
  - **UPDATE:** `reportRetiredSettingsEntries` in `.bkit/core/engine/install/write.ts`: names a moved hook by command, old event and target event
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: the cases below and `a consumer hook beside a moved bkit hook is kept and not reported` in `writeTier2JsonContained — retired settings entries`
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: two five-host cases in `#985 — upgrade takes back a retired settings grant` (install `--claude --cursor --codex --antigravity --opencode=openrouter`; seed the Claude retired row, the OpenCode retired key, the Antigravity `PreToolUse` `bkit-rules.cjs` hook, and a person's own hook in `.cursor/hooks.json` and `.codex/hooks.json`)
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** a dry run over a hooks file holding a moved `bkit-*` hook records a `retired-settings-entry` advisory naming the command; the consumer-hook case and the cases below pass; the `#1117` suite passes unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries › a dry run reports a moved bkit hook as a retired-settings-entry advisory` fails on no advisory naming the moved hook command
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries › a real run names the moved bkit hook, its old event and the event the template runs it under` fails on the output holding no line that names `hooks.PreToolUse`
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant › check over five installed hosts names each file holding a retired entry and exits 1` fails on `.agents/plugins/bkit/hooks.json` missing from the `retired-settings-entry` advisory
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant › upgrade over five installed hosts removes and names each retired entry and a second check is clean` fails on the upgrade output not naming the moved Antigravity hook

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Describe the one mechanism in the install contract and registers, then mirror and rebuild
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, § Docs, § Before You Save
  - **UPDATE:** `.bkit/core/.bkit/install.md`: the merge-rules bullet (`:233`) describes the one list (array members and map keys), the files it covers on each of the five hosts, the template-shipped skip, the moved-hook rule and the `retired-settings-entry` reporting; the "Only `permissions.allow` entries may be listed; any other path throws" sentence becomes the registered-row rule
  - **UPDATE:** `docs/migrations.md`: the "Retired settings entries removed" and "Moved `bkit-*` hook entries pruned across events" rows say that `bkit check` reports them through `retired-settings-entry` and `bkit upgrade` names each removal
  - **UPDATE:** `docs/testing.md`: § Key test files rows for `write.test.ts` and `claude.integration.test.ts`, and § OpenCode host test coverage, name the new cases
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered `.bkit/install.md`; `pnpm build` has rebuilt `dist/install/write.js`, `dist/install/modules/opencode.js` and `dist/commands/install/upgrade.js`; `node dist/cli.js check` passes in this repo; `rg -n "Only \`permissions.allow\` entries may be listed" .bkit/core/.bkit/install.md` finds nothing.
  - **TEST FIRST:** n/a — docs, mirrors and a `dist/` rebuild; no behaviour change

<!-- bkit:task 4 end -->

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
- [ ] **Verify observability:** the new `removed` / `would remove` lines carry the `[bkit]` prefix, and the advisory uses the existing `retired-settings-entry` id (`docs/observability.md` § Log Format, § Advisory Checklist Output).
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass.
- [ ] **Test Synchronization:** the existing `reconcileOpencodeJson — retired permission.bash keys`, `#985 — upgrade takes back a retired settings grant` and `#1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group` suites pass unchanged; the three `write.test.ts` list tests named in `Supersession Inventory` are updated, not removed.
- [ ] **Build Configuration:** `tsconfig.json` keeps `*.test.ts` out of `dist/` (`pnpm build` output holds no test file).
- [ ] **Unit (`.bkit/core/engine/install/write.test.ts`):** map-key prune, template-shipped skip, edited map key, registered-row guard, list counts and moved-hook reporting; each case builds its own temporary directory.
- [ ] **Integration (`.bkit/core/engine/install/modules/opencode.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`):** OpenCode reporting, the two-provider dry run and the five-host check and upgrade, each against a fresh temporary consumer.
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** `pnpm build`, then in a fresh scratch directory run `node <repo>/dist/cli.js install --claude --cursor --codex --antigravity --opencode=openrouter`.
- [ ] **Step 2:** Add `"curl *": "ask"` and `"my-deploy *": "ask"` to `permission.bash` in `.opencode/opencode.json`, `Bash(sudo:*)` and `Bash(my-deploy:*)` to `permissions.ask` in `.claude/settings.json`, and a copy of the `bkit-rules.cjs` hook under `hooks.PreToolUse` in `.agents/plugins/bkit/hooks.json`.
- [ ] **Step 3:** `node <repo>/dist/cli.js check` exits 1 and lists `retired-settings-entry` for those three files only.
- [ ] **Step 4:** `node <repo>/dist/cli.js upgrade` prints one `removed` line per seeded entry; the `my-deploy` entries stay; a second `check` shows no `retired-settings-entry`.
