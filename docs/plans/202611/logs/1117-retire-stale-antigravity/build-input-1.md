## Session Prompt — this run's, newer than everything below

/bkit-build #1117 publish=false

Constraints and verified facts:
- Retired driver hashes verified from git history: `d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9` (`bkit-readguard.cjs` stale `hookSpecificOutput` driver; do NOT retire `a8923b16...` which already emits `{ decision, reason }`) and `6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f` (`bkit-rules.cjs` pre-1114 driver).
- Do NOT add non-`permissions.allow` entries to `RETIRED_SETTINGS_ENTRIES` (`assertRetirableEntry` throws and `write.test.ts:928` asserts length 11). Implement cross-event pruning of moved `bkit-*.cjs` hook entries in `mergeManagedJson` / `writeTier2JsonContained` AND ensure pruning runs even when `deepContains(template, pruned).ok` is `true` (so half-upgraded `hooks.json` files drop leftover `PreToolUse` `bkit-rules.cjs`).
- Allowed files: `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/install/write.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `docs/migrations.md`, regenerated `dist/**`, `.agents/plugins/bkit/hooks/bkit-readguard.cjs`, `.bkit/version`, and this build's `docs/plans/` artifacts & ledgers.
- Off-limits: `.bkit/core/hooks/*`, `.bkit/core/engine/render/hosts.ts`, `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, `.github/workflows/*`.
- Removes: Stale `hookSpecificOutput` readguard outer driver (`d85c627a...`), pre-1114 rules outer driver (`6956bda1...`), and leftover `PreToolUse` `bkit-rules.cjs` hook group on upgrade.

## Issue description — oldest

### Narrative

Upgrading an existing Google Antigravity install leaves two hook files silently broken and keeps a duplicate `PreToolUse` entry in `.agents/plugins/bkit/hooks.json`:

1. `RETIRED_DRIVER_HASHES` and `EDITED_DRIVER_FIXES` in `.bkit/core/engine/install/write.ts` cover `bkit-gateguard.cjs` and `bkit-guardrails.cjs`, but omit both `bkit-readguard.cjs` and `bkit-rules.cjs`. Because everything outside `// bkit:start`…`// bkit:end` is consumer-owned, `bkit upgrade` leaves the old Claude-format outer driver (`hookSpecificOutput`, sha256 `d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9`) in `.agents/plugins/bkit/hooks/bkit-readguard.cjs` (live in this repo right now, making ReadGuard a silent no-op) and leaves the pre-#1114 `PreToolUse`-only outer driver (`6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f`) in `bkit-rules.cjs`, which emits `{ decision: "deny" }` instead of `{ injectSteps }` on `SessionStart`.
2. `mergeManagedList` in `.bkit/core/engine/install/write.ts` replaces hook groups only within the same event array. Because `bkit-rules.cjs` moved from `PreToolUse` to `SessionStart` in #1114, upgrading an older `.agents/plugins/bkit/hooks.json` leaves the retired `PreToolUse` `bkit-rules.cjs` group behind alongside the new `SessionStart` entry.

### Success Criteria

- Running `bkit upgrade` on a repo with the 5.1.0/6.2.0 `bkit-readguard.cjs` or pre-#1114 `bkit-rules.cjs` unedited outer driver replaces the whole hook file with the current Antigravity driver.
- Running `bkit upgrade` on a repo where the consumer edited a stale `bkit-readguard.cjs` or `bkit-rules.cjs` driver preserves consumer code and prints an actionable driver-fix warning.
- Running `bkit upgrade` on a repo whose `.agents/plugins/bkit/hooks.json` still has `bkit-rules.cjs` under `PreToolUse` prunes that retired `PreToolUse` group while preserving consumer-added `PreToolUse` groups and keeping `SessionStart`.
- This repository's own `.agents/plugins/bkit/hooks/bkit-readguard.cjs` runs `bkitAntigravityReadguard` and emits `{ decision, reason }`, and `bkit check` passes with 0 drift.
- `docs/migrations.md` records the retired driver hashes and retired `PreToolUse` `bkit-rules.cjs` hook group migration.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Consumer customised the outer driver of `bkit-readguard.cjs` or `bkit-rules.cjs` without updating its output contract | `writeTier2` preserves the file, updates the managed block, and prints the `EDITED_DRIVER_FIXES` warning |
| Consumer customised the outer driver of `bkit-readguard.cjs` or `bkit-rules.cjs` and already calls `bkitAntigravityReadguard` / `bkitAntigravityRules` | `writeTier2` updates only the managed block with no warning |
| Consumer added a custom hook inside the old `PreToolUse` `bkit-rules.cjs` group in `.agents/plugins/bkit/hooks.json` | Only the retired `bkit-rules.cjs` hook entry is pruned; consumer-added hook entries survive |
| Fresh `bkit install --antigravity` | Writes current drivers and `hooks.json` cleanly with no warnings and no retired-hash self-match |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `writeTier2` replaces unedited retired `bkit-readguard.cjs` and `bkit-rules.cjs` drivers and warns on edited stale drivers | Unit | `.bkit/core/engine/install/write.test.ts` |
| `mergeManagedJson` / `pruneRetiredSettingsEntries` removes the retired `PreToolUse` `bkit-rules.cjs` group while keeping consumer groups and `SessionStart` | Unit | `.bkit/core/engine/install/write.test.ts` |
| `bkit upgrade` migrates a pre-#1114 Antigravity install (`bkit-readguard.cjs`, `bkit-rules.cjs`, and `hooks.json`) cleanly and `bkit check` exits 0 | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Retire stale Antigravity hook drivers and PreToolUse rules group
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Add retired driver hashes and edited-driver warnings for Antigravity `bkit-readguard.cjs` and `bkit-rules.cjs`
  - **READ:** `RETIRED_DRIVER_HASHES` and `EDITED_DRIVER_FIXES` in `.bkit/core/engine/install/write.ts`: existing Antigravity retired driver mechanism
  - **UPDATE:** `RETIRED_DRIVER_HASHES` and `EDITED_DRIVER_FIXES` in `.bkit/core/engine/install/write.ts`: add `.agents/plugins/bkit/hooks/bkit-readguard.cjs` (sha256 `d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9`, plus `ANTIGRAVITY_DRIVER_FIX`) and `.agents/plugins/bkit/hooks/bkit-rules.cjs` (sha256 `6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f`, plus an edited-driver check flagging drivers that do not call `bkitAntigravityRules`)
  - **DONE WHEN:** `writeTier2` replaces unedited retired drivers for both files, warns on edited stale drivers, and leaves updated custom drivers untouched
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `replaces unedited retired antigravity readguard and rules drivers` fails on stale drivers being kept unchanged
    - `.bkit/core/engine/install/write.test.ts` `warns on edited stale antigravity readguard and rules drivers` fails on no warning emitted for edited stale drivers
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Prune retired `PreToolUse` `bkit-rules.cjs` entry from `.agents/plugins/bkit/hooks.json` on upgrade
  - **READ:** `mergeManagedList` and `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: how managed hook lists and retired settings entries are reconciled
  - **READ:** `.bkit/shared/.agents/plugins/bkit/hooks.json`: current `SessionStart` + `PreToolUse` layout
  - **UPDATE:** `.bkit/core/engine/install/write.ts`: when merging a managed `hooks` object (or pruning retired hook entries), drop a bkit hook file from an event array (such as `PreToolUse` `bkit-rules.cjs`) when the template moves that exact `bkit-*.cjs` file to another event (such as `SessionStart`), preserving any consumer-added hooks in the same or sibling groups
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Upgrading an old `.agents/plugins/bkit/hooks.json` removes the old `PreToolUse` `bkit-rules.cjs` group, keeps `SessionStart` `bkit-rules.cjs`, and preserves consumer-added `PreToolUse` entries
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart` fails on the old PreToolUse bkit-rules.cjs group surviving merge
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers` fails on upgraded consumer keeping stale readguard/rules drivers or PreToolUse rules group
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Record the migrations, rebuild `dist/`, and re-render this repo's Antigravity hooks
  - **UPDATE:** `docs/migrations.md`: add rows for the retired `bkit-readguard.cjs` / `bkit-rules.cjs` drivers and the `PreToolUse` → `SessionStart` `bkit-rules.cjs` `hooks.json` migration
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-readguard.cjs` and `dist/`: regenerate via `pnpm build && pnpm bkit upgrade`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `docs/migrations.md` lists the migrations, `.agents/plugins/bkit/hooks/bkit-readguard.cjs` calls `bkitAntigravityReadguard`, `pnpm bkit check` exits 0, and `dist/` is in sync
  - **TEST FIRST:** n/a — docs and generated build/mirror refresh verified by `bkit check` and `bkit:check:dist`
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Assumption:** Check git history of `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs` and `bkit-rules.cjs` across earlier release tags (`v5.1.0`..`v6.2.0`) during Task 1 in case another historical driver hash exists and should join `RETIRED_DRIVER_HASHES`.

### Breaking Changes & Naming

- None. Unedited bkit-shipped stale drivers are replaced automatically; consumer-edited drivers are preserved with a warning.

### Out of Scope

- ReadGuard pagination and `adviseOnce` parallel retry fixes (handled in sibling child issue).

### References

- Parent feature: [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116)
- [#1114 — Antigravity plugin: native subagents, App 2.0 hooks, and shell cwd](https://github.com/cbartens/bkit/issues/1114)
- `docs/knowledge.jsonl` key `hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it`
- `docs/migrations.md`
