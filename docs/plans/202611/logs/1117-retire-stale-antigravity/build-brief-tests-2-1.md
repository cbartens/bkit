# Brief: group 2 — Challenge round 1 findings (tests)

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

- Group 1: Retire stale Antigravity hook drivers and PreToolUse rules group — done
  - TASK 1: Add retired driver hashes and edited-driver warnings for Antigravity `bkit-readguard.cjs` and `bkit-rules.cjs` — done
  - TASK 2: Prune retired `PreToolUse` `bkit-rules.cjs` entry from `.agents/plugins/bkit/hooks.json` on upgrade — done
  - TASK 3: Record the migrations, rebuild `dist/`, and refresh this repo's Antigravity hooks — done
- Group 2: Challenge round 1 findings — this group
  - TASK 4: Crafted `hooks["__proto__"]` in `hooks.json` or `.claude/settings.json` pollutes `nextHooksMap` in `pruneMovedBkitHooks`, wiping all security hooks to `{}` on upgrade or promoting dormant hooks into live `PreToolUse` — open
  - TASK 5: `pruneMovedBkitHooks` deletes consumer hooks whose filenames embed a bkit hook name — open
  - TASK 6: Loose `\b` boundary in `bkitHookFile` lets `pruneMovedBkitHooks` silently strip consumer security hooks named `*-bkit-*.cjs`, `*.bkit-*.cjs`, or `bkit-*.cjs.*` across all hook events — open

## The work

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Crafted `hooks["__proto__"]` in `hooks.json` or `.claude/settings.json` pollutes `nextHooksMap` in `pruneMovedBkitHooks`, wiping all security hooks to `{}` on upgrade or promoting dormant hooks into live `PreToolUse`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/write.ts:315` · **Round:** 1
  - **DONE WHEN:** `pruneMovedBkitHooks` builds `nextHooksMap` without invoking `Object.prototype.__proto__` setters (for example via `Object.fromEntries` or `Object.defineProperty` on `{}`) and uses `Object.hasOwn(template.hooks, event)` instead of `event in template.hooks` at `.bkit/core/engine/install/write.ts:367`; `writeTier2JsonContained` restores template security hooks instead of writing `{"hooks":{}}` when `hooks["__proto__"]` mirrors `template.hooks`, `mergeManagedJson` never promotes dormant `hooks["__proto__"].PreToolUse` entries into live `PreToolUse`, emptied `Object.prototype`-named events (`toString`, `constructor`, `__proto__`) are dropped, `dist/install/write.js` is rebuilt via `pnpm build`, and `pnpm bkit:test:file .bkit/core/engine/install/write.test.ts` passes (cross-referenced against `docs/security.md` § Trust boundaries and § Input validation).
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained` fails on `writeTier2JsonContained` writing `{"hooks":{}}` when `hooks["__proto__"]` holds `template.hooks` alongside a moved `bkit-rules.cjs` entry
    - `.bkit/core/engine/install/write.test.ts` `does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson` fails on `mergeManagedJson` promoting `hooks["__proto__"].PreToolUse` into live `hooks.PreToolUse` and `writeTier2JsonContained` retaining emptied `toString` and `constructor` event keys
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** `pruneMovedBkitHooks` deletes consumer hooks whose filenames embed a bkit hook name
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/write.ts:228` · **Round:** 1
  - **DONE WHEN:** `bkitHookFile` in `.bkit/core/engine/install/write.ts` anchors against filename characters (`/(?<![A-Za-z0-9_.-])bkit-[a-z0-9-]+\.(?:cjs|js|sh)(?![A-Za-z0-9_./\\-])/`), `dist/install/write.js` is rebuilt, and `pruneMovedBkitHooks` / `mergeManagedJson` / `writeTier2JsonContained` preserve consumer hooks such as `node scripts/my-bkit-rules.cjs`, `node scripts/bkit-rules.cjs.local`, and `Stop` `node scripts/post-bkit-guardrails.cjs` while still pruning real moved `bkit-*` hook commands (per `docs/migrations.md` § Migrations and `docs/architecture.md` § Install Lifecycle).
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name` fails on `mergeManagedJson` and `writeTier2JsonContained` silently deleting `node scripts/my-bkit-rules.cjs`, `node scripts/bkit-rules.cjs.local`, and `Stop` `node scripts/post-bkit-guardrails.cjs`
<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Loose `\b` boundary in `bkitHookFile` lets `pruneMovedBkitHooks` silently strip consumer security hooks named `*-bkit-*.cjs`, `*.bkit-*.cjs`, or `bkit-*.cjs.*` across all hook events
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/write.ts:229` · **Round:** 1
  - **DONE WHEN:** `bkitHookFile` matches `bkit-[a-z0-9-]+\.(?:cjs|js|sh)` only as a whole basename bounded by start/end, whitespace, quotes, path separators, `=`, or shell delimiters (never preceded or followed by `-`, `.`, or word characters), so `pruneMovedBkitHooks` at `.bkit/core/engine/install/write.ts:323` keeps consumer-owned hooks such as `scripts/my-bkit-rules.cjs`, `scripts/audit-bkit-guardrails.cjs`, `scripts/custom.bkit-rules.cjs`, and `scripts/bkit-rules.cjs.local` across every event while still matching every shipped bkit hook command, `dist/install/write.js` is rebuilt via `pnpm build`, and `pnpm bkit:test:file .bkit/core/engine/install/write.test.ts` passes (cross-referenced against `docs/security.md` § Trust boundaries and `docs/migrations.md` § Migrations).
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks` fails on `mergeManagedJson` and `writeTier2JsonContained` silently deleting `node scripts/my-bkit-rules.cjs`, `node scripts/audit-bkit-guardrails.cjs`, and `node scripts/bkit-rules.cjs.local`
<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `writeTier2` replaces unedited retired `bkit-readguard.cjs` (`d85c627a…`) and `bkit-rules.cjs` (`6956bda1…`) drivers, keeps `5.2.0-6.2.0` `bkit-readguard.cjs` (`a8923b16…`), and warns on edited stale drivers while leaving updated custom drivers warning-free | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| `mergeManagedJson` removes `bkit-rules.cjs` from `PreToolUse` when the template moves it to `SessionStart` while keeping `SessionStart`, consumer groups, and consumer hooks inside the old group | Unit | `.bkit/core/engine/install/write.test.ts` | 2 |
| `writeTier2JsonContained` prunes leftover `PreToolUse` `bkit-rules.cjs` even when `deepContains` already passes on a half-upgraded `hooks.json` | Unit | `.bkit/core/engine/install/write.test.ts` | 2 |
| does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name | Unit | `.bkit/core/engine/install/write.test.ts` | 5 |
| keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks | Unit | `.bkit/core/engine/install/write.test.ts` | 6 |

## Deviations

Constraints and verified facts:
- Retired driver hashes verified from git history: `d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9` (`bkit-readguard.cjs` stale `hookSpecificOutput` driver; do NOT retire `a8923b16...` which already emits `{ decision, reason }`) and `6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f` (`bkit-rules.cjs` pre-1114 driver).
- Do NOT add non-`permissions.allow` entries to `RETIRED_SETTINGS_ENTRIES` (`assertRetirableEntry` throws and `write.test.ts:928` asserts length 11). Implement cross-event pruning of moved `bkit-*.cjs` hook entries in `mergeManagedJson` / `writeTier2JsonContained` AND ensure pruning runs even when `deepContains(template, pruned).ok` is `true` (so half-upgraded `hooks.json` files drop leftover `PreToolUse` `bkit-rules.cjs`).
- Allowed files: `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/install/write.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `docs/migrations.md`, regenerated `dist/**`, `.agents/plugins/bkit/hooks/bkit-readguard.cjs`, `.bkit/version`, and this build's `docs/plans/` artifacts & ledgers.
- Off-limits: `.bkit/core/hooks/*`, `.bkit/core/engine/render/hosts.ts`, `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, `.github/workflows/*`.
- Removes: Stale `hookSpecificOutput` readguard outer driver (`d85c627a...`), pre-1114 rules outer driver (`6956bda1...`), and leftover `PreToolUse` `bkit-rules.cjs` hook group on upgrade.
