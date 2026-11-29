# Retire stale Antigravity hook drivers and PreToolUse rules entry Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan for [#1117 — Retire stale Antigravity hook drivers and PreToolUse rules entry](https://github.com/cbartens/bkit/issues/1117): pre-flight checks, gates, the task-block runbook, verification and rollback.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when editing this file.
> - Keep every `<!-- bkit:group N start -->` and `<!-- bkit:task N start -->` marker and uppercase task field label exact.

## Context & Goals

Upgrading an existing Google Antigravity install leaves stale outer hook drivers in `.agents/plugins/bkit/hooks/bkit-readguard.cjs` (`d85c627a…`, emitting Claude-shaped `hookSpecificOutput`) and `.agents/plugins/bkit/hooks/bkit-rules.cjs` (`6956bda1…`, emitting `PreToolUse` `{ decision }` instead of `SessionStart` `{ injectSteps }`), and leaves the old `PreToolUse` `bkit-rules.cjs` hook group behind in `.agents/plugins/bkit/hooks.json` alongside `SessionStart`. This plan extends `RETIRED_DRIVER_HASHES` and `EDITED_DRIVER_FIXES` in `.bkit/core/engine/install/write.ts`, adds cross-event pruning of moved `bkit-*` hook entries in `mergeManagedJson` and `writeTier2JsonContained` (without touching `RETIRED_SETTINGS_ENTRIES`), records the migrations in `docs/migrations.md`, rebuilds `dist/`, and refreshes this repository's own `.agents/plugins/bkit/hooks/bkit-readguard.cjs` and `.bkit/version`.

**Related Issues:**

- [#1117 — Retire stale Antigravity hook drivers and PreToolUse rules entry](https://github.com/cbartens/bkit/issues/1117) (open)
- [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) (open, parent feature)
- [#1114 — Antigravity plugin: native subagents, App 2.0 hooks, and shell cwd](https://github.com/cbartens/bkit/issues/1114) (moved `bkit-rules.cjs` from `PreToolUse` to `SessionStart`)

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A developer runs `bkit upgrade` in a project with an older Antigravity plugin install. Unedited stale `bkit-readguard.cjs` (`d85c627a…`) and `bkit-rules.cjs` (`6956bda1…`) outer drivers are replaced with the current Antigravity drivers, edited stale drivers are kept with an actionable warning, and the leftover `PreToolUse` `bkit-rules.cjs` entry in `.agents/plugins/bkit/hooks.json` is pruned while `SessionStart` and consumer-owned hooks stay intact.

### Success Criteria

- Running `bkit upgrade` on a repo with the unedited stale `hookSpecificOutput` `bkit-readguard.cjs` outer driver (`d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9`) or pre-`SessionStart` `bkit-rules.cjs` outer driver (`6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f`) replaces the whole hook file with the current Antigravity driver, while leaving the `5.2.0-6.2.0` `bkit-readguard.cjs` outer driver (`a8923b16…`, which already emits `{ decision, reason }`) unretired.
- Running `bkit upgrade` on a repo where a consumer edited a stale `bkit-readguard.cjs` or `bkit-rules.cjs` driver preserves the consumer code, updates the managed block, and prints an actionable driver-fix warning.
- Running `bkit upgrade` on a repo whose `.agents/plugins/bkit/hooks.json` still has `bkit-rules.cjs` under `PreToolUse` (including a half-upgraded file that already satisfies `deepContains`) prunes that moved `PreToolUse` `bkit-rules.cjs` entry while preserving consumer-added `PreToolUse` groups and custom hooks and keeping `SessionStart`.
- This repository's own `.agents/plugins/bkit/hooks/bkit-readguard.cjs` runs `bkitAntigravityReadguard` and emits `{ decision, reason }`, `dist/` is rebuilt in sync, and `bkit check` passes with 0 drift.
- `docs/migrations.md` records the retired `bkit-readguard.cjs` and `bkit-rules.cjs` driver hashes and the `PreToolUse` → `SessionStart` `bkit-rules.cjs` `hooks.json` migration.

### Process Sketch

- **WHEN** `writeTier2` runs on `.agents/plugins/bkit/hooks/bkit-readguard.cjs` or `bkit-rules.cjs` whose out-of-block driver matches its retired sha256 **→ THEN** `writeTier2` replaces the whole file with the current template and records a `write`.
- **WHEN** `writeTier2JsonContained` or `mergeManagedJson` reconciles a `hooks` map whose template places a `bkit-*` hook file under another event (`SessionStart`) and not under an old event (`PreToolUse`) **→ THEN** that `bkit-*` hook entry is pruned from the old event before and during containment/merge, dropping an emptied group and recording an `update` in real and dry runs.
- **IF** a consumer edited the outer driver of `bkit-readguard.cjs` (still emitting `hookSpecificOutput`) or `bkit-rules.cjs` (without calling `bkitAntigravityRules`) **→ THEN** `writeTier2` keeps the consumer's outer driver, updates the managed block, and prints the `EDITED_DRIVER_FIXES` warning.

### Concrete Example

**Setup:** A consumer repo has `.agents/plugins/bkit/hooks/bkit-readguard.cjs` on the stale `d85c627a…` driver, `bkit-rules.cjs` on the `6.1.0-6.2.0` `6956bda1…` driver, and `.agents/plugins/bkit/hooks.json` holding `bkit-rules.cjs` under `PreToolUse` alongside a consumer-added `PreToolUse` group.

**Steps:**

1. Developer runs `bkit upgrade` → `writeTier2` replaces both unedited stale hook files with the current Antigravity templates, and `writeTier2JsonContained` writes `hooks.json` with `bkit-rules.cjs` under `SessionStart` only and the consumer's `PreToolUse` group preserved.
2. Developer runs `bkit check` → exits 0 with 0 drift.

**Outcome:** Both Antigravity hooks run the current `bkitAntigravityReadguard` and `bkitAntigravityRules` contracts, `hooks.json` has no duplicate `PreToolUse` `bkit-rules.cjs` group, and consumer hooks remain intact.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Consumer customised the outer driver of `bkit-readguard.cjs` or `bkit-rules.cjs` without updating its output contract | `writeTier2` preserves the file, updates the managed block, and prints the `EDITED_DRIVER_FIXES` warning |
| Consumer customised the outer driver of `bkit-readguard.cjs` or `bkit-rules.cjs` and already calls `bkitAntigravityReadguard` / `bkitAntigravityRules` (including `5.2.0-6.2.0` `bkit-readguard.cjs` `a8923b16…`) | `writeTier2` updates only the managed block with no warning |
| Consumer added a custom hook inside the old `PreToolUse` `bkit-rules.cjs` group in `.agents/plugins/bkit/hooks.json` | Only the moved `bkit-rules.cjs` hook entry is pruned; consumer-added hook entries in that group survive |
| Half-upgraded `.agents/plugins/bkit/hooks.json` already contains `SessionStart` and current `PreToolUse` matchers (`deepContains` passes) plus leftover `PreToolUse` `bkit-rules.cjs` | Pre-containment pruning drops the leftover `PreToolUse` `bkit-rules.cjs` group and records an `update` in real and dry runs |
| Fresh `bkit install --antigravity` | Writes current drivers and `hooks.json` cleanly with no warnings and no retired-hash self-match |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `writeTier2` replaces unedited retired `bkit-readguard.cjs` (`d85c627a…`) and `bkit-rules.cjs` (`6956bda1…`) drivers, keeps `5.2.0-6.2.0` `bkit-readguard.cjs` (`a8923b16…`), and warns on edited stale drivers while leaving updated custom drivers warning-free | Unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| `mergeManagedJson` removes `bkit-rules.cjs` from `PreToolUse` when the template moves it to `SessionStart` while keeping `SessionStart`, consumer groups, and consumer hooks inside the old group | Unit | `.bkit/core/engine/install/write.test.ts` | 2 |
| `writeTier2JsonContained` prunes leftover `PreToolUse` `bkit-rules.cjs` even when `deepContains` already passes on a half-upgraded `hooks.json` | Unit | `.bkit/core/engine/install/write.test.ts` | 2 |
| `bkit upgrade` migrates a pre-`SessionStart` Antigravity install (`bkit-readguard.cjs`, `bkit-rules.cjs`, and `hooks.json`) cleanly and `bkit check` exits 0 | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 2 |
| does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson | Unit | `.bkit/core/engine/install/write.test.ts` | 4 |
| preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name | Unit | `.bkit/core/engine/install/write.test.ts` | 5 |
| keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks | Unit | `.bkit/core/engine/install/write.test.ts` | 6 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

None. Unedited bkit-shipped stale drivers and the moved `PreToolUse` `bkit-rules.cjs` hook entry are migrated automatically; consumer-edited drivers and consumer-added hooks are preserved.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Git tag inspection across `v5.1.0..v6.2.0` confirms `a8923b16f703…` (`v5.2.0..v6.2.0` `bkit-readguard.cjs`) already calls `bkitAntigravityReadguard` and emits `{ decision, reason }`, so retiring only `d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9` (`bkit-readguard.cjs` stale `hookSpecificOutput` driver) and `6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f` (`v6.1.0..v6.2.0` `bkit-rules.cjs` driver) covers all broken Antigravity hook drivers → retiring `a8923b16…` would unnecessarily overwrite working drivers.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- Adding `.agents/plugins/bkit/hooks.json` entries to `RETIRED_SETTINGS_ENTRIES` was rejected because `assertRetirableEntry` restricts that table to plain string grants at `permissions.allow` (`.bkit/core/engine/install/write.test.ts` line 928 asserts length 11), whereas `hooks.json` entries are structured hook-group objects reconciled by `mergeManagedJson` and `writeTier2JsonContained`.
- Pruning moved `bkit-*` hooks only inside `mergeManagedJson` was rejected because `writeTier2JsonContained` skips `mergeManagedJson` when `deepContains(template, pruned).ok` is `true`, which would leave `PreToolUse` `bkit-rules.cjs` behind in half-upgraded `hooks.json` files.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| ReadGuard pagination, `adviseOnce` parallel retry array, and `fromAntigravityPayload` `cwd` fixes | `Exempt`: separate runtime hook-engine changes outside `.bkit/core/engine/install/write.ts` | Sibling issue under [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |
| Changes to `.bkit/core/hooks/*`, `.bkit/core/engine/render/hosts.ts`, `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, or `.github/workflows/*` | `Exempt`: owned by sibling worktrees or unrelated to install/upgrade migration | Sibling issues under [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |

## Suggested Scope Expansion

None

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. Replacing broken outer hook drivers restores ReadGuard and `SessionStart` rules delivery on upgraded Antigravity installs without weakening any guardrail.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and the manifest and lockfile are in sync.
- [ ] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed, and missing user information is requested.
- [ ] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read (`hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it`).
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Architecture & UI:** the topology is checked against `docs/architecture.md`.
- [ ] **Deployments & Setup:** release, CI and branch behaviour follows `docs/deployments.md`.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — install lifecycle and `.bkit/core/engine/install/` boundary | `docs/architecture.md` § Consumer Integration Model and § Install Lifecycle (Three Phases) | covered | None; carried into TASK 2 `READ`. |
| technology | `docs/technology.md` | yes — TypeScript build (`dist/`), canonical sources, and test naming | `docs/technology.md` § Build & Output and § Conventions | covered | None; carried into TASK 3 `READ`. |
| security | `docs/security.md` | yes — CLI and project hooks trust boundary | `docs/security.md` § Trust boundaries and § Shell-Edit Inspection (GateGuard hooks) | covered | None — hook engines stay untouched; only stale outer drivers and a moved `hooks.json` entry are reconciled. |
| testing | `docs/testing.md` | yes — Unit (`*.test.ts`) and Integration (`*.integration.test.ts`) tier boundaries | `docs/testing.md` § Stack, § Tiers this project has, and § Where tests live | covered | None; carried into TASK 1 `READ`. |
| migrations | `docs/migrations.md` | yes — engine upgrade migration register | `docs/migrations.md` § Migrations | partial | Existing `Retired Antigravity hook drivers` row names `bkit-gateguard.cjs` and `bkit-guardrails.cjs` only; TASK 3 updates `docs/migrations.md` for `bkit-readguard.cjs`, `bkit-rules.cjs`, and the `hooks.json` `PreToolUse` → `SessionStart` prune. |
| providers | `.bkit/providers.md` | yes — Antigravity `SessionStart` and `PreToolUse` hook contract | `.bkit/providers.md` § Supported hosts and § Antigravity — installs as a workspace plugin | covered | None — already documents `SessionStart` `bkit-rules.cjs` and `{ decision, reason }` `PreToolUse` hooks. |
| data-schema | `docs/data-schema.md` | no — no database or ledger schema change | `none` | none | None. |
| design | `docs/design.md` | no — no UI change | `none` | none | None. |
| observability | `docs/observability.md` | no — reuses existing `[bkit]` `console.warn` driver-fix channel | `docs/observability.md` § Log Format | covered | None. |
| deployments | `docs/deployments.md` | no — no CI workflow or release path change | `docs/deployments.md` § Environments | covered | None. |

## Data Schema Integration

None — no database. `.bkit/version` keeps its existing shape (`pinnedVersion`, `canonicalHashes`, `claudeAllowDerived`).

### Data Schema Usage

None

### Data Schema Changes

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Retire unedited stale Antigravity `bkit-readguard.cjs` and `bkit-rules.cjs` outer drivers and warn on edited stale drivers | `.bkit/core/engine/install/write.ts` | Read `RETIRED_DRIVER_HASHES`, `ANTIGRAVITY_DRIVER_FIX`, `EDITED_DRIVER_FIXES`, `hasRetiredDriver`, and `writeTier2` in `.bkit/core/engine/install/write.ts`; checked `docs/capabilities.md` and git tag history `v5.1.0..v6.2.0` | `RETIRED_DRIVER_HASHES`, `ANTIGRAVITY_DRIVER_FIX`, and `EDITED_DRIVER_FIXES` in `.bkit/core/engine/install/write.ts` — already handle `bkit-gateguard.cjs` and `bkit-guardrails.cjs`, missing `bkit-readguard.cjs` and `bkit-rules.cjs` | EXTEND | Add the two Antigravity hook paths to `RETIRED_DRIVER_HASHES` and `EDITED_DRIVER_FIXES` so `writeTier2` handles all four Antigravity hooks through one mechanism. |
| Prune moved `bkit-*` hook entries across `hooks` event arrays during merge and pre-containment checks | `.bkit/core/engine/install/write.ts` | Read `bkitHookFile`, `groupCommands`, `mergeManagedList`, `mergeManagedJson`, `RETIRED_SETTINGS_ENTRIES`, and `writeTier2JsonContained` in `.bkit/core/engine/install/write.ts` | `bkitHookFile`, `mergeManagedJson`, and `writeTier2JsonContained` in `.bkit/core/engine/install/write.ts` — reconcile same-event hook groups, missing cross-event moves | EXTEND | Prune a `bkit-*` hook entry from a `hooks.<event>` array whenever `template.hooks` places that `bkit-*` file in another event and not in `<event>`, running before `deepContains` in `writeTier2JsonContained` and inside `mergeManagedJson`. |
| Unit tests for retired Antigravity drivers and cross-event hook pruning | `.bkit/core/engine/install/write.test.ts` | Read `writeTier2 — retired Antigravity drivers`, `writeTier2JsonContained`, and `mergeManagedJson` blocks in `.bkit/core/engine/install/write.test.ts` | `.bkit/core/engine/install/write.test.ts` — already tests `bkit-gateguard.cjs` / `bkit-guardrails.cjs` retired drivers and `mergeManagedJson` | EXTEND | Add unit test cases beside the existing retired-driver and `mergeManagedJson` / `writeTier2JsonContained` blocks. |
| Integration test for upgrading a pre-`SessionStart` Antigravity install | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | `git grep -n "antigravity" .bkit/core/engine/commands/install/upgrade.integration.test.ts`; read lines 935-991 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` — already exercises `install --antigravity`, `upgrade --auto-apply`, and `check` in `tmpDir` | EXTEND | Add an integration test alongside the existing Antigravity `hooks.json` upgrade test. |
| Register the hook driver and `hooks.json` migrations | `docs/migrations.md` | Read `docs/migrations.md` § Migrations | `docs/migrations.md` — single register of engine upgrade migrations | EXTEND | Update the retired Antigravity drivers coverage and add a row for cross-event `hooks.json` pruning. |

## Architecture & Component Changes

**Ledger rows:** None

### Install & Upgrade Engine

#### [MODIFY] `.bkit/core/engine/install/write.ts`

- **Existence Check:** the file exists with `RETIRED_DRIVER_HASHES`, `ANTIGRAVITY_DRIVER_FIX`, `EDITED_DRIVER_FIXES`, `bkitHookFile`, `mergeManagedJson`, and `writeTier2JsonContained`.
- Add `.agents/plugins/bkit/hooks/bkit-readguard.cjs` (`d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9`) and `.agents/plugins/bkit/hooks/bkit-rules.cjs` (`6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f`) to `RETIRED_DRIVER_HASHES`, and add corresponding entries in `EDITED_DRIVER_FIXES` (`ANTIGRAVITY_DRIVER_FIX` for `bkit-readguard.cjs`; `!driver.includes("bkitAntigravityRules")` check and `SessionStart` `{ injectSteps }` fix text for `bkit-rules.cjs`).
- Add cross-event moved-hook pruning (using `bkitHookFile`) so any `bkit-*` hook command present in an event array of `hooks` where `template.hooks` no longer places that `bkit-*` file — while `template.hooks` places that `bkit-*` file in at least one other event — is stripped from the old event's groups (removing groups left with zero hooks while keeping consumer hooks in the same or sibling groups). Run this prune in `mergeManagedJson` and before `deepContains(template, pruned)` in `writeTier2JsonContained` so half-upgraded `hooks.json` files are pruned and recorded in `ws.writes`. Leave `RETIRED_SETTINGS_ENTRIES` untouched.

#### [MODIFY] `.bkit/core/engine/install/write.test.ts`

- **Existence Check:** the file exists.
- Add unit tests for `bkit-readguard.cjs` and `bkit-rules.cjs` retired drivers, `a8923b16…` non-retirement, edited-driver warnings, `mergeManagedJson` cross-event hook pruning (with consumer hooks preserved), and `writeTier2JsonContained` pruning when `deepContains` already passes.

#### [MODIFY] `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

- **Existence Check:** the file exists.
- Add an integration test seeding a pre-`SessionStart` Antigravity consumer (`d85c627a…` `bkit-readguard.cjs`, `6956bda1…` `bkit-rules.cjs`, and `PreToolUse` `bkit-rules.cjs` + consumer group in `hooks.json`), running `bkit upgrade --auto-apply`, and asserting migrated files and `bkit check` exit 0.

### Build Output, Installed Hook & Documentation

#### [MODIFY] `docs/migrations.md`, `dist/install/write.js`, `.agents/plugins/bkit/hooks/bkit-readguard.cjs`, `.bkit/version`

- **Existence Check:** all four files exist.
- Record the retired driver hashes and cross-event `hooks.json` migration in `docs/migrations.md`, compile `dist/` with `pnpm build`, and run `node dist/cli.js upgrade` so `.agents/plugins/bkit/hooks/bkit-readguard.cjs` and `.bkit/version` are current.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/migrations.md` | Record the retired `bkit-readguard.cjs` (`d85c627a…`) and `bkit-rules.cjs` (`6956bda1…`) outer drivers and the `PreToolUse` → `SessionStart` `bkit-rules.cjs` cross-event `hooks.json` prune migration. |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Retire stale Antigravity hook drivers and PreToolUse rules group

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add retired driver hashes and edited-driver warnings for Antigravity `bkit-readguard.cjs` and `bkit-rules.cjs`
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

- [x] **TASK 2:** Prune retired `PreToolUse` `bkit-rules.cjs` entry from `.agents/plugins/bkit/hooks.json` on upgrade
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

- [x] **TASK 3:** Record the migrations, rebuild `dist/`, and refresh this repo's Antigravity hooks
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Crafted `hooks["__proto__"]` in `hooks.json` or `.claude/settings.json` pollutes `nextHooksMap` in `pruneMovedBkitHooks`, wiping all security hooks to `{}` on upgrade or promoting dormant hooks into live `PreToolUse`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/write.ts:315` · **Round:** 1
  - **DONE WHEN:** `pruneMovedBkitHooks` builds `nextHooksMap` without invoking `Object.prototype.__proto__` setters (for example via `Object.fromEntries` or `Object.defineProperty` on `{}`) and uses `Object.hasOwn(template.hooks, event)` instead of `event in template.hooks` at `.bkit/core/engine/install/write.ts:367`; `writeTier2JsonContained` restores template security hooks instead of writing `{"hooks":{}}` when `hooks["__proto__"]` mirrors `template.hooks`, `mergeManagedJson` never promotes dormant `hooks["__proto__"].PreToolUse` entries into live `PreToolUse`, emptied `Object.prototype`-named events (`toString`, `constructor`, `__proto__`) are dropped, `dist/install/write.js` is rebuilt via `pnpm build`, and `pnpm bkit:test:file .bkit/core/engine/install/write.test.ts` passes (cross-referenced against `docs/security.md` § Trust boundaries and § Input validation).
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained` fails on `writeTier2JsonContained` writing `{"hooks":{}}` when `hooks["__proto__"]` holds `template.hooks` alongside a moved `bkit-rules.cjs` entry
    - `.bkit/core/engine/install/write.test.ts` `does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson` fails on `mergeManagedJson` promoting `hooks["__proto__"].PreToolUse` into live `hooks.PreToolUse` and `writeTier2JsonContained` retaining emptied `toString` and `constructor` event keys

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** `pruneMovedBkitHooks` deletes consumer hooks whose filenames embed a bkit hook name
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/write.ts:228` · **Round:** 1
  - **DONE WHEN:** `bkitHookFile` in `.bkit/core/engine/install/write.ts` anchors against filename characters (`/(?<![A-Za-z0-9_.-])bkit-[a-z0-9-]+\.(?:cjs|js|sh)(?![A-Za-z0-9_./\\-])/`), `dist/install/write.js` is rebuilt, and `pruneMovedBkitHooks` / `mergeManagedJson` / `writeTier2JsonContained` preserve consumer hooks such as `node scripts/my-bkit-rules.cjs`, `node scripts/bkit-rules.cjs.local`, and `Stop` `node scripts/post-bkit-guardrails.cjs` while still pruning real moved `bkit-*` hook commands (per `docs/migrations.md` § Migrations and `docs/architecture.md` § Install Lifecycle).
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name` fails on `mergeManagedJson` and `writeTier2JsonContained` silently deleting `node scripts/my-bkit-rules.cjs`, `node scripts/bkit-rules.cjs.local`, and `Stop` `node scripts/post-bkit-guardrails.cjs`

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** Loose `\b` boundary in `bkitHookFile` lets `pruneMovedBkitHooks` silently strip consumer security hooks named `*-bkit-*.cjs`, `*.bkit-*.cjs`, or `bkit-*.cjs.*` across all hook events
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/write.ts:229` · **Round:** 1
  - **DONE WHEN:** `bkitHookFile` matches `bkit-[a-z0-9-]+\.(?:cjs|js|sh)` only as a whole basename bounded by start/end, whitespace, quotes, path separators, `=`, or shell delimiters (never preceded or followed by `-`, `.`, or word characters), so `pruneMovedBkitHooks` at `.bkit/core/engine/install/write.ts:323` keeps consumer-owned hooks such as `scripts/my-bkit-rules.cjs`, `scripts/audit-bkit-guardrails.cjs`, `scripts/custom.bkit-rules.cjs`, and `scripts/bkit-rules.cjs.local` across every event while still matching every shipped bkit hook command, `dist/install/write.js` is rebuilt via `pnpm build`, and `pnpm bkit:test:file .bkit/core/engine/install/write.test.ts` passes (cross-referenced against `docs/security.md` § Trust boundaries and `docs/migrations.md` § Migrations).
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks` fails on `mergeManagedJson` and `writeTier2JsonContained` silently deleting `node scripts/my-bkit-rules.cjs`, `node scripts/audit-bkit-guardrails.cjs`, and `node scripts/bkit-rules.cjs.local`

<!-- bkit:task 6 end -->
<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Unit (`.bkit/core/engine/install/write.test.ts`):** retired driver replacement, `a8923b16…` preservation, edited-driver warnings, `mergeManagedJson` cross-event hook pruning, and `writeTier2JsonContained` half-upgraded pruning pass.
- [ ] **Integration (`.bkit/core/engine/commands/install/upgrade.integration.test.ts`):** full `bkit upgrade` migration from a seeded pre-`SessionStart` Antigravity consumer followed by `bkit check` passes.
- [ ] **Build Configuration:** `pnpm bkit:check:dist` confirms `dist/` matches `.bkit/core/engine/**/*.ts`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Seed a scratch directory with an Antigravity 6.2.0 install (`hooks.json` with `PreToolUse` `bkit-rules.cjs` and stale `bkit-readguard.cjs` / `bkit-rules.cjs` drivers), run `node dist/cli.js upgrade`, and confirm `node dist/cli.js check` exits 0 with `bkit-rules.cjs` registered only under `SessionStart`.
