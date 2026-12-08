# Brief: group 1 — Retire stale Antigravity hook drivers and PreToolUse rules group

Plan: Retire stale Antigravity hook drivers and PreToolUse rules entry Implementation Plan

## Why and what

### Context & Goals

Upgrading an existing Google Antigravity install leaves stale outer hook drivers in `.agents/plugins/bkit/hooks/bkit-readguard.cjs` (`d85c627a…`, emitting Claude-shaped `hookSpecificOutput`) and `.agents/plugins/bkit/hooks/bkit-rules.cjs` (`6956bda1…`, emitting `PreToolUse` `{ decision }` instead of `SessionStart` `{ injectSteps }`), and leaves the old `PreToolUse` `bkit-rules.cjs` hook group behind in `.agents/plugins/bkit/hooks.json` alongside `SessionStart`. This plan extends `RETIRED_DRIVER_HASHES` and `EDITED_DRIVER_FIXES` in `.bkit/core/engine/install/write.ts`, adds cross-event pruning of moved `bkit-*` hook entries in `mergeManagedJson` and `writeTier2JsonContained` (without touching `RETIRED_SETTINGS_ENTRIES`), records the migrations in `docs/migrations.md`, rebuilds `dist/`, and refreshes this repository's own `.agents/plugins/bkit/hooks/bkit-readguard.cjs` and `.bkit/version`.

**Related Issues:**

- [#1117 — Retire stale Antigravity hook drivers and PreToolUse rules entry](https://github.com/cbartens/bkit/issues/1117) (open)
- [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) (open, parent feature)
- [#1114 — Antigravity plugin: native subagents, App 2.0 hooks, and shell cwd](https://github.com/cbartens/bkit/issues/1114) (moved `bkit-rules.cjs` from `PreToolUse` to `SessionStart`)

---

### Narrative

A developer runs `bkit upgrade` in a project with an older Antigravity plugin install. Unedited stale `bkit-readguard.cjs` (`d85c627a…`) and `bkit-rules.cjs` (`6956bda1…`) outer drivers are replaced with the current Antigravity drivers, edited stale drivers are kept with an actionable warning, and the leftover `PreToolUse` `bkit-rules.cjs` entry in `.agents/plugins/bkit/hooks.json` is pruned while `SessionStart` and consumer-owned hooks stay intact.

### Success Criteria

- Running `bkit upgrade` on a repo with the unedited stale `hookSpecificOutput` `bkit-readguard.cjs` outer driver (`d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9`) or pre-`SessionStart` `bkit-rules.cjs` outer driver (`6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f`) replaces the whole hook file with the current Antigravity driver, while leaving the `5.2.0-6.2.0` `bkit-readguard.cjs` outer driver (`a8923b16…`, which already emits `{ decision, reason }`) unretired.
- Running `bkit upgrade` on a repo where a consumer edited a stale `bkit-readguard.cjs` or `bkit-rules.cjs` driver preserves the consumer code, updates the managed block, and prints an actionable driver-fix warning.
- Running `bkit upgrade` on a repo whose `.agents/plugins/bkit/hooks.json` still has `bkit-rules.cjs` under `PreToolUse` (including a half-upgraded file that already satisfies `deepContains`) prunes that moved `PreToolUse` `bkit-rules.cjs` entry while preserving consumer-added `PreToolUse` groups and custom hooks and keeping `SessionStart`.
- This repository's own `.agents/plugins/bkit/hooks/bkit-readguard.cjs` runs `bkitAntigravityReadguard` and emits `{ decision, reason }`, `dist/` is rebuilt in sync, and `bkit check` passes with 0 drift.
- `docs/migrations.md` records the retired `bkit-readguard.cjs` and `bkit-rules.cjs` driver hashes and the `PreToolUse` → `SessionStart` `bkit-rules.cjs` `hooks.json` migration.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| ReadGuard pagination, `adviseOnce` parallel retry array, and `fromAntigravityPayload` `cwd` fixes | `Exempt`: separate runtime hook-engine changes outside `.bkit/core/engine/install/write.ts` | Sibling issue under [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |
| Changes to `.bkit/core/hooks/*`, `.bkit/core/engine/render/hosts.ts`, `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, or `.github/workflows/*` | `Exempt`: owned by sibling worktrees or unrelated to install/upgrade migration | Sibling issues under [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |

## Where it fits

- Group 1: Retire stale Antigravity hook drivers and PreToolUse rules group — this group
  - TASK 1: Add retired driver hashes and edited-driver warnings for Antigravity `bkit-readguard.cjs` and `bkit-rules.cjs` — open
  - TASK 2: Prune retired `PreToolUse` `bkit-rules.cjs` entry from `.agents/plugins/bkit/hooks.json` on upgrade — open
  - TASK 3: Record the migrations, rebuild `dist/`, and refresh this repo's Antigravity hooks — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add retired driver hashes and edited-driver warnings for Antigravity `bkit-readguard.cjs` and `bkit-rules.cjs`
  - **READ:** `RETIRED_DRIVER_HASHES` in `.bkit/core/engine/install/write.ts`: existing retired hook driver sha256 table
  - **READ:** `ANTIGRAVITY_DRIVER_FIX` in `.bkit/core/engine/install/write.ts`: existing stale `hookSpecificOutput` detector and fix message
  - **READ:** `EDITED_DRIVER_FIXES` in `.bkit/core/engine/install/write.ts`: per-path edited-driver detector and warning map
  - **READ:** `bkitAntigravityReadguard` in `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`: current Antigravity ReadGuard entry point
  - **READ:** `bkitAntigravityRules` in `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs`: current Antigravity `SessionStart` / `PreToolUse` rules entry point
  - **READ:** `docs/testing.md`: unit test placement and discrimination rules
  - **UPDATE:** `RETIRED_DRIVER_HASHES` in `.bkit/core/engine/install/write.ts`: add `.agents/plugins/bkit/hooks/bkit-readguard.cjs` (`d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9` only; do not retire `a8923b16f703…` which already emits `{ decision, reason }`) and `.agents/plugins/bkit/hooks/bkit-rules.cjs` (`6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f`)
  - **UPDATE:** `EDITED_DRIVER_FIXES` in `.bkit/core/engine/install/write.ts`: map `.agents/plugins/bkit/hooks/bkit-readguard.cjs` to `ANTIGRAVITY_DRIVER_FIX` and add `.agents/plugins/bkit/hooks/bkit-rules.cjs` flagging drivers that do not call `bkitAntigravityRules` with an actionable `SessionStart` `{ injectSteps }` fix message
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: add unit tests covering unedited replacement for both retired drivers, preservation of `5.2.0-6.2.0` `a8923b16…` `bkit-readguard.cjs`, warnings on edited stale drivers, and silent block-only updates when customised drivers already call `bkitAntigravityReadguard` / `bkitAntigravityRules`
  - **DONE WHEN:** `writeTier2` replaces unedited retired drivers for `bkit-readguard.cjs` (`d85c627a…`) and `bkit-rules.cjs` (`6956bda1…`), leaves `a8923b16…` unretired, warns on edited stale drivers, leaves updated custom drivers warning-free, and `pnpm bkit:test:file .bkit/core/engine/install/write.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `replaces unedited retired antigravity readguard and rules drivers` fails on stale drivers being kept unchanged
    - `.bkit/core/engine/install/write.test.ts` `warns on edited stale antigravity readguard and rules drivers` fails on no warning emitted for edited stale drivers

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Prune retired `PreToolUse` `bkit-rules.cjs` entry from `.agents/plugins/bkit/hooks.json` on upgrade
  - **READ:** `mergeManagedList` in `.bkit/core/engine/install/write.ts`: same-event hook-group reconciliation and `bkitHookFile` matching
  - **READ:** `mergeManagedJson` in `.bkit/core/engine/install/write.ts`: recursive managed JSON merge
  - **READ:** `writeTier2JsonContained` in `.bkit/core/engine/install/write.ts`: pre-`deepContains` pruning and `WriteSet` recording
  - **READ:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: `permissions.allow`-only retired list (`assertRetirableEntry`; do not add `hooks.json` entries here)
  - **READ:** `.bkit/shared/.agents/plugins/bkit/hooks.json`: current `SessionStart` and `PreToolUse` hook layout
  - **READ:** `docs/architecture.md`: install lifecycle and Tier-2 JSON merge boundary
  - **UPDATE:** `mergeManagedJson` in `.bkit/core/engine/install/write.ts`: prune moved `bkit-*` hook entries from a `hooks` event array when the template places that exact `bkitHookFile` under another event and not under the old event, dropping emptied groups while preserving consumer-added hooks in the same or sibling groups (leaving `RETIRED_SETTINGS_ENTRIES` unchanged)
  - **UPDATE:** `writeTier2JsonContained` in `.bkit/core/engine/install/write.ts`: run the cross-event moved-hook prune before `deepContains(template, pruned)` so half-upgraded `hooks.json` files where `deepContains` already passes still drop leftover `PreToolUse` `bkit-rules.cjs` and record an `update` in real and dry runs
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: add unit tests for `mergeManagedJson` cross-event pruning (preserving consumer groups and custom hooks inside the old `PreToolUse` `bkit-rules.cjs` group) and `writeTier2JsonContained` pruning when `deepContains` already passes
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: add an integration test upgrading a seeded pre-`SessionStart` Antigravity install (`bkit-readguard.cjs`, `bkit-rules.cjs`, and `hooks.json`) and verifying `bkit check` exits 0
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `mergeManagedJson`, `writeTier2JsonContained` (including when `deepContains` already passes), and `bkit upgrade` prune `PreToolUse` `bkit-rules.cjs`, keep `SessionStart` `bkit-rules.cjs`, preserve consumer-added hooks in the same or sibling groups, keep `RETIRED_SETTINGS_ENTRIES` at length 11, and `pnpm bkit:test:file .bkit/core/engine/install/write.test.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart` fails on the old PreToolUse bkit-rules.cjs group surviving merge
    - `.bkit/core/engine/install/write.test.ts` `prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained` fails on a half-upgraded hooks.json keeping the leftover PreToolUse bkit-rules.cjs group without recording an update
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers` fails on upgraded consumer keeping stale readguard/rules drivers or PreToolUse rules group

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Record the migrations, rebuild `dist/`, and refresh this repo's Antigravity hooks
  - **READ:** § Migrations in `docs/migrations.md`: migration register rules and existing `Retired Antigravity hook drivers` row
  - **READ:** `docs/technology.md`: `dist/` build freshness and canonical source conventions
  - **UPDATE:** § Migrations in `docs/migrations.md`: document the retired `bkit-readguard.cjs` (`d85c627a…`) and `bkit-rules.cjs` (`6956bda1…`, `6.1.0-6.2.0`) outer drivers and the `PreToolUse` → `SessionStart` `bkit-rules.cjs` cross-event `hooks.json` migration (`6.1.0-6.2.0`)
  - **UPDATE:** `dist/install/write.js`: rebuild `dist/` via `pnpm build` so compiled output matches `.bkit/core/engine/install/write.ts`
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-readguard.cjs`: refresh this checkout's stale `d85c627a…` driver via `node dist/cli.js upgrade` so it calls `bkitAntigravityReadguard` and emits `{ decision, reason }`
  - **UPDATE:** `.bkit/version`: refresh recorded hashes via `node dist/cli.js upgrade`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `docs/migrations.md` lists both the retired `bkit-readguard.cjs` / `bkit-rules.cjs` drivers and the cross-event `hooks.json` migration, `.agents/plugins/bkit/hooks/bkit-readguard.cjs` calls `bkitAntigravityReadguard` with no `hookSpecificOutput`, `pnpm bkit:check:dist` exits 0, and `node dist/cli.js check` exits 0 with 0 drift
  - **TEST FIRST:** n/a — docs and generated build/mirror refresh verified by `bkit check` and `bkit:check:dist`

<!-- bkit:task 3 end -->

Reuse Inventory rows left out: 5; Architecture entries left out: 4 — read them in docs/plans/202611/1117-retire-stale-antigravity-plan.md § Reuse Inventory and § Architecture & Component Changes.

## Deviations

Constraints and verified facts:
- Retired driver hashes verified from git history: `d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9` (`bkit-readguard.cjs` stale `hookSpecificOutput` driver; do NOT retire `a8923b16...` which already emits `{ decision, reason }`) and `6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f` (`bkit-rules.cjs` pre-1114 driver).
- Do NOT add non-`permissions.allow` entries to `RETIRED_SETTINGS_ENTRIES` (`assertRetirableEntry` throws and `write.test.ts:928` asserts length 11). Implement cross-event pruning of moved `bkit-*.cjs` hook entries in `mergeManagedJson` / `writeTier2JsonContained` AND ensure pruning runs even when `deepContains(template, pruned).ok` is `true` (so half-upgraded `hooks.json` files drop leftover `PreToolUse` `bkit-rules.cjs`).
- Allowed files: `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/install/write.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `docs/migrations.md`, regenerated `dist/**`, `.agents/plugins/bkit/hooks/bkit-readguard.cjs`, `.bkit/version`, and this build's `docs/plans/` artifacts & ledgers.
- Off-limits: `.bkit/core/hooks/*`, `.bkit/core/engine/render/hosts.ts`, `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, `.github/workflows/*`.
- Removes: Stale `hookSpecificOutput` readguard outer driver (`d85c627a...`), pre-1114 rules outer driver (`6956bda1...`), and leftover `PreToolUse` `bkit-rules.cjs` hook group on upgrade.
