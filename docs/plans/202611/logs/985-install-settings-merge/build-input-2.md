## Session Prompt — this run's, newer than everything below

/bkit-build #985 publish=false

## Issue description — oldest

### Problem

`bkit install` and `bkit upgrade` merge bkit's settings files (for example the permission lists in `.claude/settings.json`) into the project's own copy. The merge keeps everything the project already has and adds what bkit ships. So when a bkit release stops shipping a permission (an allowed command, a network domain, a hook) because it was too broad or is no longer needed, upgrading does not remove it. Every project that installed the earlier release keeps the old grant for good, and neither the upgrade nor `bkit check` says so.

This is finding F4 of [#964 — Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964). The merge itself came from [#787 — Show authoring rules before every edit, including shell edits](https://github.com/cbartens/bkit/issues/787). I read the code on `dev` today and did not run an upgrade across two releases.

What I saw in `.bkit/core/engine/install/write.ts`:

- `mergeManagedList` (`:238-282`): for a list of plain values (such as permission strings) the result is the template's entries, then every entry from the project's copy that the template does not hold (`const extras = base.filter(...)`, `return [...override, ...extras]`). A string bkit used to ship and no longer does is indistinguishable from one the person added, so it stays.
- `mergeManagedJson` (`:285-297`) applies the same rule to objects: keys only the project has are kept.
- `:404` is where the merged text is written for the settings file.
- Nothing records which entries an earlier bkit release wrote, so the merge has no way to tell a retired grant from the person's own.

### Outcome

When a release retires a shipped grant, `bkit upgrade` removes it from a project's settings, and leaves the person's own entries alone. A grant bkit cannot safely remove is named in the upgrade output with the line to delete.

### Success criteria

- A test seeds a settings file holding a grant bkit shipped in an earlier release and that the current template drops; after upgrade it is gone, and a person-added entry beside it is untouched.
- The list of retired grants is registered in `docs/migrations.md` (§ Migrations), per its rules.
- `bkit check` reports a retired grant that is still present.

### Constraints and non-goals

- The person's own entries are never removed.
- Not in scope: widening any grant, or the hook-group merge rules, which already replace bkit's own groups.

### Decisions already made

None. Two designs are open: a fixed list of retired grants shipped with each release, or a record in `.bkit/version` of the entries bkit wrote (the file already records hashes of written files).

### Open questions

- Fixed retired list, or a record of what bkit wrote?
- A retired grant the person has since edited (a changed string): remove, keep, or warn?

### References

- `.bkit/core/engine/install/write.ts:201-297`, `:404`
- `docs/migrations.md` § Migrations
- [#787 — Show authoring rules before every edit, including shell edits](https://github.com/cbartens/bkit/issues/787)


**Audit provenance:** [#964 — Review: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964).

## Issue comment — posted 2026-11-16T11:06:09.000Z

One parked deferral belongs here: upgrade never removes a settings entry bkit shipped earlier, so a permission that was dropped from the shipped list stays in a consumer's settings file. Ledger key `787-show-authoring-rules-challenge-low-bkit-core-engine-install-write-ts-256` in `docs/deferrals.jsonl` (finding `deferrals-5` in `docs/audits/202611/deferrals-20261116T065554Z.md`). The row is tracked on this issue; the sweep in [#968 — Sweep the deferrals and failures parked since v6.1.1 before v6.2](https://github.com/cbartens/bkit/issues/968) opened no separate issue for it. Code read on `dev` on 2026-11-16: `.bkit/core/engine/install/write.ts` and the settings merge in `.bkit/core/engine/shared/settings.ts` (around `:382`); not re-run.

## Issue comment — posted 2026-11-17T11:36:56.000Z

Owner decisions for this issue, 2026-11-17 (v6.3 run):

- `bkit upgrade` learns which old settings entries were bkit's from a fixed retired list: each release ships the exact entries it retired, each with a row in `docs/migrations.md`.
- An entry the person edited no longer matches the list, so it is kept and the upgrade output warns about it. A person's own entries are never removed.
- bkit does not record in `.bkit/version` what it wrote.
- Building this migration is approved, with a test that seeds the old shape.

Two other v6.3 issues retire their stale rows through this list: [#1006 — Shell guard: the hook code is the only source of the deny, ask and secret rules](https://github.com/cbartens/bkit/issues/1006) and [#1019 — Git rules and the shell guard disagree: Codex, push, reset, stash](https://github.com/cbartens/bkit/issues/1019).

## Issue comment — posted 2026-11-19T16:51:57.000Z

Landed on local `dev` as `c92ba6ea1` (not pushed yet; it goes out with the next batch of landings).

**What is now true**

- `bkit install` and `bkit upgrade` remove from `permissions.allow` in `.claude/settings.json` each exact entry on a fixed retired list (`RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`, one row in `docs/migrations.md`), and the output names every entry removed.
- `bkit check` reports a retired entry it finds as the advisory `retired-settings-entry` and exits 1.
- The list holds 11 entries: the wildcard `mcp__claude_ai_Linear__*` (shipped `v3.0.0` through `v5.4.0`) and ten tool grants under the same prefix (last shipped `v2.2.3`).
- Kept: every entry that is not an exact match; an allow that bkit derives from the `mcp-servers` block in `.agents/context.md`, even when it equals a retired value; every `permissions.deny` and `permissions.ask` rule.
- An entry that only starts like a retired one is kept. `bkit upgrade` says so once per run; `bkit check` and `bkit install` do not mention it.
- When the file already holds everything the template ships, only the retired entries disappear: key order and entry order are kept.

**One thing to know**

An exact copy of a retired entry is removed even when a person added it by hand, because bkit cannot tell the two apart. After a removal the output says once per file how to keep the grant: the personal `.claude/settings.local.json`, or the `mcp-servers` block in `.agents/context.md` for the whole team.

**Removes:** nothing from bkit's own code. In a project, the 11 retired entries leave `permissions.allow` on the next install or upgrade.

**How it was checked**

- Built with `/bkit-build`, then two fix rounds, each read by an outside reviewer.
- A packed tarball installed into an empty project: `check` exits 1 and names the retired grants; `upgrade --dry-run` writes nothing; `upgrade --auto-apply` leaves the file equal to the input minus the retired lines, byte for byte; a second upgrade and a second install change nothing; a `permissions.deny` rule with a retired value is kept.
- Run by name after the landing: `write.test.ts`, `claude.integration.test.ts`, `upgrade.integration.test.ts` (unit and integration tiers).
- `bkit check`, the text ceiling check and the graph check pass on `dev`.

**Left open (low priority)**

- Deferral `985-install-settings-merge-challenge-low-bkit-core-engine-install-write-ts-366`.
- A list entry's `path` is enforced (`permissions.allow` only); its `file` is not.
- The pruned file is rewritten with 2-space indents and LF line ends, whatever it had before.
- Whether a release may take back a `deny` or `ask` rule it shipped is not settled here.

## Issue comment — posted 2026-11-24T07:44:37.000Z

2026-11-24 · Tracker organisation

Filed [#985 — Install: settings merge cannot take back a permission bkit shipped](https://github.com/cbartens/bkit/issues/985) as a **Bug** under [#751 — Area: Installation and upgrades](https://github.com/cbartens/bkit/issues/751) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Done · Priority: High · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-12-18T06:41:43.000Z

Reopening and moving to `v6.4` under [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283).

### Remaining five-host parity gaps on `dev`

- `RETIRED_SETTINGS_ENTRIES` and `bkit check`'s `retired-settings-entry` advisory in `.bkit/core/engine/install/write.ts:599` cover `.claude/settings.json` only (later [#1171 — Use each host's own hard deny, with bkit's guard filling the gaps](https://github.com/cbartens/bkit/issues/1171) added a separate OpenCode map `RETIRED_OPENCODE_BASH_ENTRIES`, and [#1117 — Retire stale Antigravity hook drivers and PreToolUse rules entry](https://github.com/cbartens/bkit/issues/1117) added a one-off Antigravity `hooks.json` prune).
- Extend retired-entry pruning and `bkit check` reporting consistently across all merged host settings/hook files (`.claude/settings.json`, `.opencode/opencode.json`, `.cursor/hooks.json`, `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json`, and the merged `.codex/config.toml` added by [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282)), so retiring a shipped grant or hook works uniformly on every host.

Routed to `next:plan` to bring retired-setting pruning to five-host parity.

## Issue comment — posted 2026-12-18T23:37:19.000Z

## Scope revision (owner, 2026-12-19)

Per the owner's re-check on [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283#issuecomment-7856284579), the reopen scope is narrowed to avoid speculative pruning:

### Changed items
- **Unify existing retired-entry pruners + `bkit check` reporting:** consolidate the three retired-entry paths that already exist on `dev` — `RETIRED_SETTINGS_ENTRIES` (`.claude/settings.json`), `RETIRED_OPENCODE_BASH_ENTRIES` (`.opencode/opencode.json`), and Antigravity's `.agents/plugins/bkit/hooks.json` prune — into one clean, extensible mechanism with uniform `bkit check` reporting (`retired-settings-entry`), so retiring any future shipped entry on any host is a one-row addition.

### Dropped
- **Speculative pruning for `.cursor/hooks.json`, `.codex/hooks.json`, and `.codex/config.toml`:** dropped (YAGNI). None of those files have ever had a retired bkit entry, and `.codex/config.toml` has not shipped yet ([#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) is on hold for field tests).

Please review this revision.

## Issue comment — posted 2026-12-19T09:50:40.000Z

## Plan revision — owner answers (2026-12-19)

The owner accepted the plan's recommendations ("985 as per your recommendations", relayed by the manager). The plan file is updated in place on `feat/985-install-settings-merge` (commit 362bf77ca): `docs/plans/202611/985-install-settings-merge-plan.md`.

### Changed

- **New Task 4: hook-command row (Q3 = A).** The one retired-entry list gains a third row shape. A row names the hooks file, the event and the exact command. On upgrade, bkit strips that command from its hook group, drops a group the removal empties and keeps a person's own hooks. A command the current template still runs under that event is never removed. It has 5 TEST FIRST tests in `.bkit/core/engine/install/write.test.ts` and 6 new test-matrix rows. This supersedes the earlier decision that each removed hook needs its own migration (decision `985-hook-command-retired-row-shape`).
- **Q1 = A:** the moved-hook cleanup keeps working from the template, with no list row, and reports what it strips through the shared `retired-settings-entry` advisory (decision `985-moved-hook-rule-kept-with-shared-reporting`). No task changed.
- **Sensitive files:** the owner approved the changes to `write.ts`, `install/modules/opencode.ts`, `commands/install/upgrade.ts` and their `dist/` rebuilds. Their four boxes are ticked. Task 4 touches only `write.ts`.
- **New assumptions** for Task 4, not yet seen by the owner:
  - A hook row passed in by a caller is accepted only if its command names a `bkit-*` hook file.
  - Hook commands match exactly, with no near-miss warning.
  - Task 4 proves the row shape with function-level tests; the first release that registers a real hook row adds an upgrade integration test.
- Context, Out of Scope, Alternatives and Verification now say a removed hook is retired by one list row, not a migration.

### Renumbered

- Task 4 (docs, mirrors and `dist/` rebuild) → **Task 5**. It now depends on Tasks 1-4 and also documents the hook-command rows in `install.md` and `docs/migrations.md`.

### Dropped

None.

Group 1 now has 5 tasks and 21 TEST FIRST tests (caps: 5 and 25). Plan check: 0 problems.

Please review. Three boxes are still unticked for you: **Acceptance Scenario**, **Breaking Changes** and **Open Questions & Assumptions**. The last one is left for the three new Task 4 assumptions.

## Issue comment — posted 2026-12-19T09:57:22.000Z

## Plan revision — Task 4 upgrade test and acceptance (2026-12-19)

Updated in place on `feat/985-install-settings-merge` (commit f7546770d).

### Changed

- **Task 4 gains one integration test** in `.bkit/core/engine/commands/install/upgrade.integration.test.ts`. It registers a stand-in hook-command row and runs a real upgrade on a temporary consumer. It checks four things: the retired `bkit-*` hook is stripped from its group, the emptied group is dropped, the person's own hook stays, and the upgrade output names the removed command. The group now has 22 tests.
- **Assumptions:** the owner accepted the first two Task 4 assumptions: a caller's hook row must name a `bkit-*` hook file, and hook commands match exactly. The third assumption, "the first release with a real hook row adds the upgrade test", is gone, because the test above replaces it.
- **Confirmation boxes:** the owner accepted the Acceptance Scenario and Breaking Changes. Those boxes and the Open Questions & Assumptions box are now ticked.

### Renumbered

None.

### Dropped

- The function-level-only assumption for Task 4. The new upgrade test replaces it.

## Plan — docs/plans/202611/985-install-settings-merge-plan.md — last committed 2026-12-19T10:37:31.000Z

<!-- bkit:anchor
baseSha: 8c8b7c1c9f057d416ecf2552f4323bc25c34d089
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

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

- **WHEN** `bkit check` runs over a project whose Claude settings, OpenCode config or a host hooks file holds a retired entry **→ THEN** it exits 1 and lists one `retired-settings-entry` advisory that names each file and each retired entry in it.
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

1. Developer runs `bkit check` → it exits 1; the checklist holds one `retired-settings-entry` advisory that names `.claude/settings.json` (`"Bash(sudo:*)" (permissions.ask)`), `.opencode/opencode.json` (`"curl *": "ask" (permission.bash)`) and `.agents/plugins/bkit/hooks.json` (the `bkit-rules.cjs` command under `hooks.PreToolUse`).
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
| Dry run (`bkit check`, `bkit upgrade --dry-run`) | The same write is recorded and the file is untouched; `bkit check` gets one `retired-settings-entry` advisory naming every file, `upgrade --dry-run` prints `would remove` lines. |
| Several retired OpenCode keys hold the same value (`"curl *": "ask"`, `"wget *": "ask"`) | Each key is removed and named in its own line and in the advisory; none is merged into another. |
| A moved `bkit-*` hook in `.claude/settings.json` | Removed and named with its old event; no advice about keeping a removed grant is printed. |
| A second run after the upgrade | Writes nothing and reports nothing. |
| `bkit upgrade --dry-run` with two OpenCode providers installed | Each retired key is named once, not once per provider pass. |
| A value bkit derives into the file (a Claude `mcp-servers` wildcard) | Kept and not reported (unchanged behaviour). |
| A caller-supplied list names a path other than `permissions.allow` with an unregistered entry | Throws and removes nothing (unchanged guard). |
| A consumer hook in the same group as a moved `bkit-*` hook | The consumer hook stays and is not reported; an emptied group is dropped. |
| A retired OpenCode key holding an object or another non-matching value | Kept; only an exact value match is removed. |
| A hook-command row names a `bkit-*` command that a group under that event holds beside the person's own hook | The retired command is stripped and named; the person's hook stays; a group the strip empties is dropped. |
| The rendered template still runs the hook-command row's command under that event | Not pruned and not reported. |
| A hook command that only starts like a hook-command row's command | Kept and not reported; only an exact command match is removed. |
| A caller-supplied hook-command row whose command names no `bkit-*` hook file | Throws and removes nothing. |
| The destination file is malformed JSON | The existing refusal applies; nothing is written or reported. |
| The destination file is absent (first install) | The template is written as is; nothing is reported. |

### Derived Test Matrix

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

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Behaviour a project sees:**

- `bkit check` now names `.opencode/opencode.json` and any hooks file (`.agents/plugins/bkit/hooks.json`, `.cursor/hooks.json`, `.codex/hooks.json`, and the hooks in `.claude/settings.json`) that holds a moved `bkit-*` hook in its `retired-settings-entry` advisory. The checklist holds one such advisory per run, naming every file, because `runPostInstallCheck` keeps the first advisory per id (decision row `985-retired-entries-share-one-check-advisory`). Its exit code is unchanged: these files were already drift, so it already exited 1.
- `bkit install` and `bkit upgrade` now print one `removed` line per retired OpenCode key and per moved `bkit-*` hook they take out; before, they removed them silently.
- A retired OpenCode key the person changed (same key, other value) is kept, as before, and `bkit upgrade` now warns about it once.
- A retired Claude entry the rendered template ships again is now kept instead of being removed and re-added. No such entry exists today (pinned by `retired settings list — shipped settings`).
- A `bkit-*` hook that a release removes outright is taken back by one hook-command row on the list. This plan registers no such row, so no project sees a change from it in this release.

**Names (engine-internal; the npm package exports only `dist/cli.js`):**

<!-- prettier-ignore -->
| Name | Change |
| --- | --- |
| `RetiredSettingsEntry` | Gains optional `key`; with `key`, the row is a map key whose value must equal `value`. Gains optional `hook: true`; with `hook`, `path` is `hooks.<event>` and `value` the exact hook command. |
| `RetiredSettingsFinding` | Gains optional `key` and `hook`. |
| `pruneRetiredSettingsEntries(rel, doc, list?, template?)` | Gains the fourth parameter; handles map-key and hook-command rows. |
| `findRetiredSettingsEntries(rel, doc, template?, list?)` | Signature unchanged; handles map-key and hook-command rows. |
| `reportRetiredSettingsEntries` | Exported (was module-private); also reports moved-hook findings; adds a file's entries to a `retired-settings-entry` advisory already in the list; names each finding once by file, path, key and value instead of by value alone. |
| `pruneMovedBkitHooks(doc, template, moved?)` | Gains an optional collector of moved-hook findings. |
| `reconcileOpencodeJson(renderedTemplate, relDst, dryRun, ws, options?)` | Gains `options: { advisories?, reportRetired? }`. |
| `RETIRED_OPENCODE_BASH_ENTRIES`, `RETIRED_OPENCODE_PERMISSION_ENTRIES` | Deleted; their rows move into `RETIRED_SETTINGS_ENTRIES`. |
| `pruneRetiredOpencodeBashEntries`, `pruneRetiredPermissionMap` | Deleted (module-private in `opencode.ts`). |
| Advisory id `retired-settings-entry` | Unchanged; now emitted for every host file. |

**Sensitive-file changes:**

- [x] confirmed — `.bkit/core/engine/install/write.ts`: the retired list gains the 58 OpenCode map-key rows and loses the two OpenCode constants; prune and find handle map keys and skip what the template ships, on both the `retired` and the `edited` branch; the moved-hook rule reports what it strips; `reportRetiredSettingsEntries` is exported, names each finding once by file, path, key and value, adds a file's entries to a `retired-settings-entry` advisory already in the list, and gives the grant-keeping advice to `.claude/settings.json` array-member findings only; `writeTier2JsonContained`'s `liveList` filters rows by file before it drops a derived value; the list gains the hook-command row shape (Task 4): its prune strips the command from its group through the group filter it now shares with the moved-hook rule, skips a command the rendered template runs under that event, and a caller-supplied hook-command row whose command names no `bkit-*` hook file throws.
- [x] confirmed — `.bkit/core/engine/install/modules/opencode.ts`: `reconcileOpencodeJson` prunes and reports through the one list and takes an options object; the two OpenCode prune helpers are deleted.
- [x] confirmed — `.bkit/core/engine/commands/install/upgrade.ts`: the additional-provider `reconcileOpencodeJson` call passes `{ reportRetired: false }`.
- [x] confirmed — `dist/install/write.js`, `dist/install/modules/opencode.js`, `dist/commands/install/upgrade.js`: rebuilt by `pnpm build` from the three sources above, no hand edit.
- Owner answer of 2026-12-19 (`docs/plans/202611/logs/985-install-settings-merge/plan-answers-1.md`): the owner approved the changes to `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/install/modules/opencode.ts`, `.bkit/core/engine/commands/install/upgrade.ts` and their `dist/` rebuilds. Task 4 changes only `write.ts` from this list and adds no other sensitive file.
- No settings template, hook file, `bkit check` code under `.bkit/core/engine/checks/**` (the first-per-id dedupe in `dedupeById` stays), CI workflow or `.husky/*` file changes.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Answered (owner, 2026-12-19) — Q1, the moved-hook cleanup: A).** The moved-hook rule stays inside the one mechanism, with no list row, and reports what it strips through the same `retired-settings-entry` advisory and output lines. Decision row `985-moved-hook-rule-kept-with-shared-reporting`. No task changes: Task 3 already builds A.
- **Q2 — What should the upgrade tell an OpenCode user who wants a removed rule back?** For Claude, the upgrade says once per file how to keep a removed grant (the personal `.claude/settings.local.json`, or the `mcp-servers` block for the whole team). OpenCode has no personal settings file that bkit is known to leave alone and that is known to beat the project's `"*": "allow"` row, so there is no verified route to name.
  - A) Print the `removed` lines only, with no keep route for OpenCode — every retired OpenCode key is a rule bkit retired because the guard plugin now covers it; a person who typed the exact text by hand still sees which line went, and can re-add it with any change, which bkit then keeps.
  - B) Name the person's own OpenCode settings file in their home folder (`~/.config/opencode/opencode.json`) as the personal route — matches Claude's wording; first needs a live check on OpenCode that a user-level `permission.bash` key survives the project's `"*": "allow"` (last match wins), or the advice is wrong.
  - Recommended: A) — it gives no advice that nobody has checked on OpenCode, and it has the fewest moving parts; B stays out until a live check backs it. `Decision order` step 1 (`Verify symbols first`) and step 5. Left open for the orchestrator.
  - Default if unanswered: the plan assumes A.
  - **Answered (manager, 2026-12-19, `Decision order` step 1, `Verify symbols first`): A)** — print the `removed` lines only, with no keep route for OpenCode, because option B names a route nobody has checked on OpenCode. Recorded as a `decision-answer` row in `docs/plans/202611/logs/985-install-settings-merge/status.jsonl`. No task changes: the runbook already assumes A.
- **Answered (owner, 2026-12-19) — Q3, a bkit hook a release removes outright: A).** The list gains a hook-command row shape: the row names the file, the event and the exact command, and the prune strips that hook from its group with the moved-hook rule's group filter (an emptied group is dropped, a person's hooks stay). Task 4 builds it. Decision row `985-hook-command-retired-row-shape`, which supersedes `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted`. The plan no longer stops at Gate 1 on this question.
- **Assumption (accepted by the owner, 2026-12-19):** A caller-supplied hook-command row is accepted only when its command names a `bkit-*` hook file, and a hook-command row is removed only when the rendered template is passed and does not run that command under that event; a registered row passes the guard as today. This lets the unit tests use an injected row, because this plan registers none, and it can never remove the person's own hook or a hook bkit still ships → if wrong (hook-command rows must be registered, like `ask` and `deny` rows), the Task 4 tests need a registered row or a test-only list, and the guard rule in `assertRetirableEntry` changes.
- **Assumption (accepted by the owner, 2026-12-19):** A hook-command row matches its command exactly and has no `edited` (look-alike) branch, because a hook command is a fixed string bkit wrote, not a glob a person extends → if wrong, an edited copy of a retired hook command would need an upgrade warning, like the Claude look-alike rule.
- **Assumption [check this first]:** `bkit check` reaches `reconcileOpencodeJson` only through `runOpencodeModule` in dry-run mode with `ctx.advisories` (`check.ts:22`, `opencode.ts:574`) → if wrong, the OpenCode advisory never reaches the `bkit check` checklist, and Task 2 also needs a wiring change in `.bkit/core/engine/commands/install/install.ts`.
- **Assumption [check this first]:** For a map entry, "the rendered template still ships it" means the template holds the same key with any value, exactly as `pruneRetiredPermissionMap` checks today (`opencode.ts:481`); for an array entry it means the same member → if wrong (value-level matching for keys), a retired `"ask"` key the template now generates with another value would be removed and re-added on every run, and `bkit check` would report drift forever.
- **Assumption:** Moving the 58 OpenCode keys into the one list changes no OpenCode pruning result: same keys, same values, same template-key skip → if wrong, the existing `reconcileOpencodeJson — retired permission.bash keys` tests in `.bkit/core/engine/install/modules/opencode.integration.test.ts` go red (Task 1 `DONE WHEN`).
- **Assumption:** The `Narrative` is the issue's `Outcome` word for word, because the issue body uses the idea headings and has no `Narrative` field; the `Success Criteria` are the issue's three criteria plus the owner's 2026-12-19 changed item, word for word → if the owner wants a different contract, the Acceptance Scenario confirmation corrects it before the build.
- **Assumption:** The two edited-entry rules stay per shape: an array member that only starts like a retired value (Claude, unchanged), and a map key held with another value (OpenCode, new) → if wrong, OpenCode look-alike keys (`"curl -s *"`) would also need a warning, which adds noise for glob keys.
- **Assumption:** `bkit check` shows one `retired-settings-entry` advisory per run that names every file, because `runPostInstallCheck` keeps the first advisory per id (`dedupeById`, `.bkit/core/engine/checks/before/index.ts:68-75`, called at `.bkit/core/engine/checks/after/index.ts:533`); `Decision order` step 5, decision row `985-retired-entries-share-one-check-advisory` → if the owner wants one advisory per file, `dedupeById` must change, which is a sensitive `bkit check` file change needing its own approved `Sensitive-file changes` entry and changes the first-wins rule for every other advisory id.
- **Assumption:** The injected map-key guard test `throws on an injected map-key row the list does not register` stays in Task 1 `DONE WHEN`, not `TEST FIRST`: `REGISTERED_RETIRED_ENTRIES` is a `Set` of row objects (`write.ts:640-642`), so an injected row already throws before any code change and the test cannot fail first; the scope check's request to move it into `TEST FIRST` was skipped (`Decision order` step 3) → if wrong (the set compares rows by value), the test belongs in `TEST FIRST`.
- **Assumption:** The legacy `.codex/hooks.json` commands that the `#1117` suite seeds are replaced by the hook-group merge, not stripped by the moved-hook rule: the Codex template still runs `bkit-rules.cjs` and `bkit-readguard.cjs` under `PreToolUse` (`.bkit/shared/.codex/hooks.json`), so the upgrade names no moved hook there; a review request to assert one was skipped (`Decision order` step 3) → if wrong, the `#1117` Codex case needs an assertion that the upgrade names the moved hook.
- **Assumption:** No open issue blocks #985 or must land first. The related-issue search ran through `gh` (the GitHub MCP returned HTTP 401) and found no blocker or prerequisite: `docs/plans/202611/logs/985-install-settings-merge/plan-related-issues.md` holds 9 hits in rank order (#1283, #1117, #1171, #1185, #1282, #1094, #787, #1190, #546); `bkit issues blocked-by --issue=985` reports `blockers: []`, `open: 0`; #1283 tracks #985 as one of its parity issues and does not block it; #1282 is on hold and names no work #985 depends on; #1094 is the milestone tracker; #787, #1190 and #546 touch nothing #985 changes → if wrong, an unseen blocker or prerequisite changes the build order.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach (not taken):** keep the two lists and the OpenCode prune helpers as they are, and only call `reportRetiredSettingsEntries` from `reconcileOpencodeJson` with a second finder for map keys. It gives `bkit check` an OpenCode advisory with the fewest lines changed. It leaves out the single list and the moved-hook reporting, and gives up the "one-row addition on any host" property: a retired OpenCode key still needs a row in a different structure with different rules. The owner's scope revision of 2026-12-19 settles this: it asks to "consolidate the three retired-entry paths ... into one clean, extensible mechanism with uniform `bkit check` reporting". `Decision order` step 1 (scope is the owner's).
2. **Rejected — per-host lists with a shared reporter:** keep `RETIRED_OPENCODE_BASH_ENTRIES` and `RETIRED_OPENCODE_PERMISSION_ENTRIES` beside `RETIRED_SETTINGS_ENTRIES` and share only the report. Two data shapes and two prune paths stay, so the next host with map-shaped settings adds a third. `Decision order` step 5 (maintainability: fewest moving parts once built); decision row `985-one-retired-entry-list-for-every-host-settings-file`.
3. **Rejected — move the mechanism into a new `.bkit/core/engine/install/retired-entries.ts`:** `write.ts` is 1295 lines, but extending it breaks no caller or contract, so a new file has no `Reuse Inventory` reason (`Improve over duplicate`). `Decision order` step 1 (rule).
4. **Rejected — record in `.bkit/version` what bkit wrote:** rejected by the owner, decision row `985-retired-settings-entries-fixed-list`. `Decision order` step 2.
5. **Rejected by the owner (Q1 option B) — list rows for moved hooks:** every hook move would need a row and a `docs/migrations.md` row, and a missed row leaves a stale hook that fires twice. `Decision order` step 2 (owner decision row `985-moved-hook-rule-kept-with-shared-reporting`).
6. **Taken (Q3 option A) — a hook-command row shape for hooks removed outright:** built in the runbook's hook-command task. `Decision order` step 2 (owner decision row `985-hook-command-retired-row-shape`). Rejected with it (Q3 option B): a dedicated migration per hook removed outright, which would keep the "one-row addition on any host" promise to settings strings and map keys only; decision row `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted` is SUPERSEDED.
7. **Rejected — change `dedupeById` so `bkit check` keeps one `retired-settings-entry` advisory per file:** it edits a sensitive `bkit check` file and changes the first-wins rule for every advisory id; one shared advisory naming every file gives the same information. `Decision order` step 5; decision row `985-retired-entries-share-one-check-advisory`.
8. **Future phase — a capability rule for retired-entry pruning:** a `scripts/graphify/bkit-graph-drift-rules.json` rule with owner `.bkit/core/engine/install/write.ts` and marker `RETIRED_SETTINGS_ENTRIES` would make a second retired list show up as `bypassed` in `docs/capabilities.md`. Goal `Checks over instructions`; listed under `Suggested Scope Expansion` for the owner, not built here (`Scope discipline`).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| **Speculative pruning for `.cursor/hooks.json`, `.codex/hooks.json`, and `.codex/config.toml`:** dropped (YAGNI). None of those files have ever had a retired bkit entry, and `.codex/config.toml` has not shipped yet ([#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) is on hold for field tests). | `Exempt`: no retired row exists to add. For the two `hooks.json` files the generic moved-hook rule keeps running as today, and a `bkit-*` hook a release removes outright is taken back by one hook-command row (Task 4 builds the row shape; decision row `985-hook-command-retired-row-shape`). Old command shapes in a legacy `.codex/hooks.json` are replaced by the hook-group merge, not by a retired row. Deferral row `985-install-settings-merge-speculative-host-pruning-dropped`. | The build that first retires a settings string, map key or `bkit-*` hook command in one of these files (one list row plus one `docs/migrations.md` row); `.codex/config.toml` with #1282. |
| Not in scope: widening any grant, or the hook-group merge rules, which already replace bkit's own groups. | `Exempt`: the plan only removes and reports retired entries. Deferral row `985-install-settings-merge-grant-widening-and-hook-group-merge-excluded`. | Issue #985 `Constraints and non-goals`. |
| Revoking the derived OpenCode `curl` / `wget` allow globs when an allowed domain is dropped. | `Exempt`: these keys are generated per domain, not a fixed list, so the one retired list cannot cover them; closing it needs a provenance record for `.opencode/opencode.json` (`own-cycle`). Deferral row `381-opencode-bash-grants-never-revoked` (TRIAGED). | Its own issue, per the deferral's remediation. |
| A test that pins no retired row against the rendered Claude and OpenCode templates, not only the raw `.bkit/shared/.claude/settings.json`. | `Exempt`: the plan's run-time template-shipped skip keeps such a row safe; the pin would only show earlier that a generator ships a retired row again. Deferral row `985-install-settings-merge-rendered-template-retired-row-pin`. | A follow-up test in `.bkit/core/engine/install/write.test.ts`. |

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
| Derived OpenCode `curl *<d>*` / `wget *<d>*` allow keys are never revoked | `docs/deferrals.jsonl` `381-opencode-bash-grants-never-revoked` (TRIAGED, MEDIUM, `own-cycle`) | Same `permission.bash` map and the prune path Task 1 rewrites; the keys are generated per domain, not a fixed list | Keep separate (also an `Exempt` row in `Out of Scope`); fold in only on an owner decision. |
| Generated deny rows miss `git push -uvf` (force flag after two short flags) | `docs/failures.jsonl` `claude-opencode-deny-misses-force-flag-after-two-short-flags` (OPEN, LOW) | Same files (`.claude/settings.json`, `.opencode/opencode.json`), different mechanism (row generation, not retirement) | Keep separate. |

## Security & Privacy

- [ ] **New API Route** — not applicable: no route.
- [ ] **New DB Table/Column** — not applicable: no database.
- [ ] **Role-Gated Mutation** — not applicable.
- [x] **User Input** — the consumer's settings files are untrusted input to the merge. Malformed JSON keeps the existing refusal (`writeTier2JsonContained`, `reconcileOpencodeJson`); a map value that is an object or array matches only by deep equality and is otherwise kept; `assertRetirableEntry` keeps an unregistered list from removing a `deny` or `ask` row, now for map-key rows too; a caller-supplied hook-command row is accepted only when its command names a `bkit-*` hook file, and a hook command the rendered template runs under that event is never removed, so neither the person's own hook nor a guard hook bkit still ships can be removed. Removing the 58 OpenCode keys and the 61 Claude rows is already shipped behaviour; this plan adds no new removal and no new grant, so no guard is loosened (`docs/security.md` § Trust boundaries).
- [ ] **PII** — not applicable: the output names settings entries only.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added or removed; `package.json` and `pnpm-lock.yaml` stay as they are.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` (2026-12-19) lists dev-only minor or patch lags (`vitest` 5.1.0 → 5.1.2, `@vitest/coverage-v8` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.97.0, `oxlint-tsgolint`, `prettier` 3.9.10 → 3.10.2, `lint-staged`, `@types/node`, `vite`) and `cross-spawn` 7.1.2 → 8.0.0 (runtime, major). None blocks this build: the work uses no new API of any of them. Toolchain: Node `v24.22.0` (`.nvmrc` `24`), pnpm `10.34.9`.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** the worktree files are readable and writable; no user detail is missing; Q1, Q2 and Q3 are answered.
- [ ] **Project Context:** read decision rows `985-retired-settings-entries-fixed-list` (ACTIVE), `985-hook-command-retired-row-shape` and `985-moved-hook-rule-kept-with-shared-reporting` (ACTIVE, owner answers of 2026-12-19) and `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted` (SUPERSEDED by `985-hook-command-retired-row-shape`), deferral rows `985-install-settings-merge-challenge-low-bkit-core-engine-install-write-ts-366` (OPEN), `-408` (CLOSED by a pin that no list value is shipped), `1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-528` (OPEN), `381-opencode-bash-grants-never-revoked` (TRIAGED), the open `docs/failures.jsonl` rows (`claude-opencode-deny-misses-force-flag-after-two-short-flags` touches the same files through a different mechanism), and the ACTIVE knowledge row `changed-generated-shell-permission-rows-linger-as-consumer-rows`, which names `RETIRED_OPENCODE_BASH_ENTRIES`.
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
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Test first, § Key test files (`write.test.ts`, `claude.integration.test.ts` rows) | covered | Action: update the § Key test files rows for `write.test.ts`, `claude.integration.test.ts` and `upgrade.test.ts` / `upgrade.integration.test.ts` (`docs/testing.md:929`), and the OpenCode host coverage row (Task 5). |
| data schema | `docs/data-schema.md` | no — no database | none | none | None. |
| observability | `docs/observability.md` | yes — new output lines and advisories | `docs/observability.md` § Log Format, § Advisory Checklist Output | covered | None: reuses the `[bkit]` install prefix and the existing advisory id. The section does not say that the checklist keeps the first advisory per id (`dedupeById`); the plan follows the code and reports every file in one shared advisory (Task 2). |
| deployments | `docs/deployments.md` | no — no CI, release or branch change | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| noise | `docs/noise.md` | no — no signal is downgraded | none | none | None. |
| setup | `docs/setup.md` | no — no local-setup change | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md` § Reading the register and the Install rows | partial | No capability rule owns retired-entry pruning. Proposed separately in `Suggested Scope Expansion`, not changed here. |
| migrations register | `docs/migrations.md` | yes — the list rows are registered there | `docs/migrations.md` rules box, § Migrations rows "Moved `bkit-*` hook entries pruned across events", "Retired settings entries removed", "Retired v6.2.0 shipped Claude asks removed", "Retired OpenCode permission asks removed" | covered | Action: list every OpenCode key in its row and point the three rows at the one mechanism, including the hook-command row shape (Tasks 1 and 5). |
| install contract | `.bkit/core/.bkit/install.md` (installed as `.bkit/install.md`) | yes — describes the merge rules | `.bkit/core/.bkit/install.md` § merge rules (`:229-237`) | partial | The text names `RETIRED_SETTINGS_ENTRIES` for Claude only and says "Only `permissions.allow` entries may be listed; any other path throws", which is stale (registered `ask` and `deny` rows exist). Action: rewrite that bullet for the one mechanism, its three row shapes and the five hosts (Task 5). |
| host differences | `.bkit/core/.bkit/providers.md` | yes — five-host parity | `.bkit/core/.bkit/providers.md` § Permissions / auto-approve, § Verified host limitations | covered | None: no host limitation is added; the per-host coverage lives in the install contract (one home per fact). |
| decisions and knowledge | `docs/decisions.jsonl`, `docs/knowledge.jsonl` | yes | `bkit ledgers query --ledger=decisions` (rows above); `docs/knowledge.jsonl` row `changed-generated-shell-permission-rows-linger-as-consumer-rows` | partial | The knowledge row's root cause names `RETIRED_OPENCODE_BASH_ENTRIES`, which Task 1 deletes. Action: a knowledge writer appends a superseding row naming `RETIRED_SETTINGS_ENTRIES` once the build lands (`Documentation Updates`); no runbook task writes it. |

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
| `bkit check` advisory, removed lines and edited warning for OpenCode | `.bkit/core/engine/install/modules/opencode.ts` | references to `reconcileOpencodeJson` (callers: `runOpencodeModule` `opencode.ts:574`, `upgrade.ts:366`, `upgrade.ts:827`, tests); `reportRetiredSettingsEntries` (`write.ts:729`, module-private) | `reportRetiredSettingsEntries` — Claude-only keep advice inside; `reconcileOpencodeJson` — prunes, reports nothing | EXTEND | `reconcileOpencodeJson` takes an options object with `advisories` and `reportRetired`, calls the one prune and find, and reports through the exported `reportRetiredSettingsEntries`, which adds to a `retired-settings-entry` advisory already in the list; the keep advice is printed only for `.claude/settings.json` list findings. |
| Reporting what the moved-hook rule strips | `.bkit/core/engine/install/write.ts` | references to `pruneMovedBkitHooks` (callers: `mergeManagedJson` `write.ts:397`, `writeTier2JsonContained` `write.ts:894`) | `pruneMovedBkitHooks` — strips, returns only the document | EXTEND | It collects each stripped command as a finding when given a collector; `writeTier2JsonContained` passes one and reports it with the list findings. |
| Hook-command rows: retire a `bkit-*` hook a release removes outright | `.bkit/core/engine/install/write.ts` | `rg -l "groupCommands\|bkitHookFile\|pruneMovedBkitHooks" .bkit/core/engine --type ts` (only `write.ts`); references to `pruneMovedBkitHooks` (`mergeManagedJson` `write.ts:397`, `writeTier2JsonContained` `write.ts:894`); `rg -n "function (bkitHookFile\|groupCommands)" .bkit/core/engine/install/write.ts` (`:225`, `:238`); callers of `writeTier2JsonContained` (`claude.ts:182`, `cursor.ts:106`, `codex.ts:192`, `antigravity.ts:175`/`:200`, `upgrade.ts:368`) | `pruneMovedBkitHooks` — its group filter strips commands from a group and drops an emptied group, but it decides by template events, not by a row; `RETIRED_SETTINGS_ENTRIES` and its prune, find and report — the one list every hooks-file writer already runs | EXTEND | `RetiredSettingsEntry` gains `hook: true`; the group filter of `pruneMovedBkitHooks` becomes one helper that both the moved-hook rule and the hook-command prune call; find and report handle the third shape. One case in `upgrade.integration.test.ts` proves the row through a real upgrade. No new file. |
| One report per retired entry when upgrade reconciles a second OpenCode provider | `.bkit/core/engine/commands/install/upgrade.ts` | `rg -n "reconcileOpencodeJson" .bkit/core/engine/commands/install/upgrade.ts` (`:366`, `:827`) | The additional-provider loop (`upgrade.ts:815-835`) | EXTEND | The loop passes `reportRetired: false`, so a dry run names each retired key once. |
| Five-host integration coverage | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | `rg -n "#985" .bkit/core/engine/commands/install/upgrade.integration.test.ts` (`describe` at `:2869` with a `runCli` helper) | The `#985 — upgrade takes back a retired settings grant` suite — Claude only | EXTEND | Two cases seed all five hosts in one consumer. |
| Merge-rule and register docs | `.bkit/core/.bkit/install.md`, `docs/migrations.md`, `docs/testing.md` | `rg -n "retired-settings-entry\|RETIRED_" .bkit/core/.bkit docs` | The merge-rules bullet (`install.md:233`), the four `docs/migrations.md` rows, the `docs/testing.md` key-test rows | EXTEND | Rewritten for the one mechanism and five hosts. |

## Architecture & Component Changes

Every change is an `EXTEND` row of `Reuse Inventory`; no file is created.

**Ledger rows:** `985-one-retired-entry-list-for-every-host-settings-file`, `985-retired-entry-shipped-by-template-is-kept`, `985-retired-map-key-with-changed-value-is-edited`, `985-retired-entries-share-one-check-advisory`, `985-install-settings-merge-speculative-host-pruning-dropped`, `985-install-settings-merge-grant-widening-and-hook-group-merge-excluded`, `381-opencode-bash-grants-never-revoked`, `985-install-settings-merge-rendered-template-retired-row-pin`, `985-hook-command-retired-row-shape`, `985-moved-hook-rule-kept-with-shared-reporting`

### Database Migrations

None — no database. The bkit upgrade migrations this plan touches are the existing `docs/migrations.md` rows; no new migration and no new retired row is added.

### Install engine

#### [MODIFY] `.bkit/core/engine/install/write.ts`

- **Existence Check:** exists (1295 lines); the retired-entry block is `:461-858`, `pruneMovedBkitHooks` is `:309-391`.
- `RetiredSettingsEntry` gains an optional `key: string`. Without `key`, the row is an array member: `value` is the exact string at `path`. With `key`, the row is a map key: `path` names an object, `key` the key and `value` the exact value it held (`"ask"` / `"deny"`).
- `RETIRED_SETTINGS_ENTRIES` gains the 58 OpenCode rows (`file: ".opencode/opencode.json"`, `path: "permission.bash"` / `"permission.read"` / `"permission.webfetch"`), each with a release comment as today. `RETIRED_OPENCODE_BASH_ENTRIES` and `RETIRED_OPENCODE_PERMISSION_ENTRIES` are deleted. `REGISTERED_RETIRED_ENTRIES` and `assertRetirableEntry` keep their rule: only a registered row may name a path other than `permissions.allow`. `REGISTERED_RETIRED_ENTRIES` stays a `Set` of the row objects themselves; it is not rewritten to compare rows by value, because a value comparison would let an injected copy of a registered `deny` row pass the guard.
- `pruneRetiredSettingsEntries(rel, doc, list?, template?)`: removes an array member or a map key whose value equals the row's `value` (deep JSON equality), and skips a member or key the rendered `template` holds at that path (decision row `985-retired-entry-shipped-by-template-is-kept`). A document holding none comes back as the same object.
- `findRetiredSettingsEntries(rel, doc, template?, list?)`: returns `retired` for both shapes and `edited` for an array look-alike (unchanged rule) or a map key held with another value (decision row `985-retired-map-key-with-changed-value-is-edited`). A member or key the rendered `template` holds at that path is skipped on both the `retired` and the `edited` branch, so the rendered OpenCode `"deny"` keys that share a retired `"ask"` key (`sudo *`, `doas *`, `git * --no-verify`, `git * --no-verify *`, `git commit -n*`, `git commit * -n`, `git commit * -n *`, `gh repo delete*`) give no finding. `RetiredSettingsFinding` gains an optional `key`.
- `pruneMovedBkitHooks(doc, template, moved?)`: when given a `moved` collector, pushes one finding per stripped `bkit-*` command (`file`, `path: "hooks.<old event>"`, `value: <command>`, `retired`: every `hooks.<event>` the template runs that hook file under). `mergeManagedJson` calls it without a collector, as today.
- `reportRetiredSettingsEntries` is exported and takes the moved-hook findings too. It names each finding once by file, path, key and value (today it merges findings by `value` alone, which would collapse every OpenCode `"ask"` key into one name); `a retired value held twice is named once` keeps passing. The `retired-settings-entry` advisory and the `removed` / `would remove` lines name map entries as `"<key>": "<value>"` and moved hooks by command, old event and target events. When `advisories` already holds a `retired-settings-entry` advisory, the file and its entries are added to that advisory's `detect` text instead of a second advisory being pushed (decision row `985-retired-entries-share-one-check-advisory`). The edited warning for a map key says the key holds another value than the retired one; the array look-alike wording stays. `keepRemovedGrantAdvice` runs only for list findings in a file matching `.claude/settings.json`, never for moved-hook findings (Q2 default A).
- Hook-command rows (Task 4, decision row `985-hook-command-retired-row-shape`): `RetiredSettingsEntry` gains an optional `hook: true`; with `hook`, `path` is `hooks.<event>` and `value` the exact hook command. The group filter inside `pruneMovedBkitHooks` (strip matching commands from `hooks[]` and a top-level `command`, drop an emptied group, keep every other hook) becomes one module-private helper that `pruneMovedBkitHooks` and the hook-command prune both call. `pruneRetiredSettingsEntries` strips a hook-command row's exact command from every group under that event, only when a rendered `template` is passed and does not run that command under that event. `findRetiredSettingsEntries` returns a `retired` finding (with `hook: true`) for each such command held, and no `edited` finding for a hook command. `assertRetirableEntry` accepts a caller-supplied hook-command row only when `bkitHookFile(value)` names a `bkit-*` hook file. `reportRetiredSettingsEntries` names a hook-command finding by command and event, and never passes it to `keepRemovedGrantAdvice`. This plan registers no hook-command row.
- `writeTier2JsonContained` passes the rendered template to the prune, collects moved-hook findings and reports both; its write logic and write set are unchanged. `liveList` filters rows by file before it drops a row whose `value` is a derived value, so a map row's `"ask"` / `"deny"` cannot match a derived Claude allow.
- Logging: `console.log` / `console.warn` with the existing `[bkit]` prefix, as the current report does (`docs/observability.md` § Log Format).

#### [MODIFY] `.bkit/core/engine/install/modules/opencode.ts`

- **Existence Check:** exists (645 lines); `reconcileOpencodeJson` at `:375`, the prune helpers at `:472-510`.
- `reconcileOpencodeJson(renderedTemplate, relDst, dryRun, ws, options?: { advisories?: PreflightFinding[]; reportRetired?: boolean })` replaces `pruneRetiredOpencodeBashEntries` with `pruneRetiredSettingsEntries(relDst, existing, RETIRED_SETTINGS_ENTRIES, template)` and, unless `reportRetired` is `false`, reports `findRetiredSettingsEntries(...)` through `reportRetiredSettingsEntries` with an empty `derivedKeep` (`[]`), since OpenCode has no derived values on the list. The "an emptied map takes the shipped value" rule and the provider and tracker merges are unchanged.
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

- New unit cases for map-key rows, the template-shipped skip on both find branches, edited map keys, non-matching map values, the shared advisory, and moved-hook reporting (Claude settings and a contained hooks file included), and hook-command rows (strip from a group, emptied group dropped, template-run skip, exact find, guard, naming). `retired settings list — docs/migrations.md` looks up a map-key row on the line that names both its key and `.opencode/opencode.json`. The list-count test `retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row` counts `.claude/settings.json` rows only. `retired settings list — shipped settings` reads each row's path for both shapes.

#### [MODIFY] `.bkit/core/engine/install/modules/opencode.integration.test.ts`

- New cases for the OpenCode advisory, removed lines (two keys with the same value), edited warning and a contained `.opencode/opencode.json`; the existing `reconcileOpencodeJson — retired permission.bash keys` cases stay as they are and must pass.

#### [MODIFY] `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

- The `#985` suite gains the two-provider dry-run case, the two five-host cases and the hook-command upgrade case (Task 4).

### Docs

#### [MODIFY] `docs/migrations.md`

- "Retired OpenCode permission asks removed": names every retired key with its value, and its `Where` cell names `RETIRED_SETTINGS_ENTRIES` and `pruneRetiredSettingsEntries`. "Retired settings entries removed" and "Moved `bkit-*` hook entries pruned across events": say that `bkit check` reports through `retired-settings-entry` on every host; "Retired settings entries removed" also says that a row may name a `bkit-*` hook command under `hooks.<event>`.

#### [MODIFY] `.bkit/core/.bkit/install.md`

- The merge-rules bullet describes the one list (array members, map keys and hook commands), the five hosts, the template-shipped skip, and the reporting; the stale "Only `permissions.allow` entries may be listed; any other path throws" sentence is replaced by the registered-row rule. Mirrored to `.bkit/install.md` by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.

#### [MODIFY] `docs/testing.md`

- § Key test files rows for `write.test.ts`, `claude.integration.test.ts` and `upgrade.test.ts` / `upgrade.integration.test.ts` (`docs/testing.md:929`: the two-provider dry run, the five-host check and upgrade cases, and the hook-command upgrade case), and the OpenCode host coverage table, name the new cases.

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
| `docs/migrations.md` | OpenCode row lists every retired key with its value and names the one list; the Claude and moved-hook rows say `bkit check` reports them through `retired-settings-entry`, and the "Retired settings entries removed" row says a row may name a `bkit-*` hook command under `hooks.<event>` (Tasks 1 and 5). |
| `.bkit/core/.bkit/install.md` (mirror `.bkit/install.md`) | Merge-rules bullet rewritten for the one mechanism, its three row shapes (array member, map key, hook command), the five hosts and the reporting; stale `permissions.allow`-only sentence replaced (Task 5). |
| `docs/testing.md` | § Key test files rows for `write.test.ts`, `claude.integration.test.ts` and `upgrade.test.ts` / `upgrade.integration.test.ts`, and § OpenCode host test coverage (Task 5). |
| `docs/decisions.jsonl` | Rows `985-one-retired-entry-list-for-every-host-settings-file` (narrowed after review), `985-retired-entry-shipped-by-template-is-kept`, `985-retired-map-key-with-changed-value-is-edited`, `985-retired-entries-share-one-check-advisory` (written by this plan); the owner-answer rows `985-hook-command-retired-row-shape` and `985-moved-hook-rule-kept-with-shared-reporting`, and `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted` marked SUPERSEDED (written by the plan orchestrator). |
| `docs/knowledge.jsonl` | The ACTIVE row `changed-generated-shell-permission-rows-linger-as-consumer-rows` names `RETIRED_OPENCODE_BASH_ENTRIES` in its root cause; once the build lands, a knowledge writer (`.bkit/jsonl.md` § Ledgers & Writers) appends a same-`key` row naming `RETIRED_SETTINGS_ENTRIES`. Not a runbook task. |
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

One group of five tasks, in build order: the one list and its prune (Task 1), OpenCode reporting (Task 2), moved-hook reporting and the five-host proof (Task 3), hook-command rows (Task 4), then docs, mirrors and the `dist/` rebuild (Task 5). Planned `TEST FIRST` tests: 22 (Task 1: 5, Task 2: 5, Task 3: 6, Task 4: 6; caps: 5 tasks and 25 tests per group; 10 tests across 3 files per task).

<!-- bkit:group 1 start -->

### TASK GROUP 1: One retired-entry mechanism with uniform reporting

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
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › prunes a retired map key whose value matches and keeps the person's keys` fails on the retired `curl *` key still being in `permission.bash` after the prune
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › keeps a retired member or key the rendered template still ships` fails on the shipped member being removed
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › finds a retired curl key and gives no finding for sudo, which the rendered OpenCode template ships as deny` fails on `retired` holding no `curl *` finding, and after the map-key find lands, on `"sudo *": "deny"` from the real `renderOpencodeJson` output showing up as `retired` or `edited`
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › reports a retired map key held with another value as edited and keeps it` fails on the `edited` findings being empty
    - `.bkit/core/engine/install/write.test.ts` `retired settings list — shipped settings › retired settings list holds the 55 OpenCode bash keys, 2 read keys and the webfetch wildcard` fails on the OpenCode bash row count "expected 0 to be 55"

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
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries › a second file's retired entries join the retired-settings-entry advisory already in the list` fails on the advisory list holding two advisories with id `retired-settings-entry`
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting › a dry run with an advisory list reports a retired key as a retired-settings-entry advisory` fails on no advisory with id `retired-settings-entry` being recorded, or on the advisory naming only one of `curl *` and `wget *`
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting › a real run names each key it removed` fails on the output holding no line that names the removed `curl *` key, or no separate line that names the removed `wget *` key
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting › a run without an advisory list warns once that a retired key with another value is kept` fails on no warning being printed for the edited key, or on the warning not saying that the key holds another value than the retired one
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant › upgrade dry run with two OpenCode providers names each retired key once` fails on the retired key's line count "expected 0 to be 1"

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
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries › a dry run reports a moved bkit hook as a retired-settings-entry advisory` fails on no advisory naming the moved hook command
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries › a real run names the moved bkit hook, its old event and every event the template runs it under` fails on the output holding no line that names `hooks.PreToolUse`
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries › a moved bkit hook in .claude/settings.json is named without the grant-keeping advice` fails on the output holding no `removed` line for the moved hook, or on a line that points to `settings.local.json`
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries › a contained hooks file still loses and reports a moved bkit hook` fails on no `retired-settings-entry` advisory naming the moved hook when the file already holds the whole template
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant › check over five installed hosts names each file holding a retired entry and exits 1` fails on `.agents/plugins/bkit/hooks.json` missing from the `retired-settings-entry` advisory, or on the checklist holding more than one `retired-settings-entry` advisory
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant › upgrade over five installed hosts removes and names each retired entry and a second check is clean` fails on the upgrade output not naming the moved Antigravity hook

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
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › prunes a retired hook command from its group and keeps the person's hook beside it` fails on the prune refusing the hook-command row, or on the retired command still being under `hooks.PreToolUse`
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › drops a hook group the retired hook command emptied` fails on an empty group being left under `hooks.PreToolUse`
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › keeps a retired hook command the rendered template still runs under that event` fails on the hook the template still runs being removed, or on the prune refusing the hook-command row
    - `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › finds a retired hook command under its event and gives no finding for a command that only starts like it` fails on `retired` holding no finding for the retired command
    - `.bkit/core/engine/install/write.test.ts` `reportRetiredSettingsEntries — hook-command rows › names a retired hook command by its event in the advisory and the removed line, with no grant-keeping advice` fails on the advisory or the `removed` line not naming the command under `hooks.PreToolUse`, or on a line that points to `settings.local.json`
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#985 — upgrade takes back a retired settings grant › upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook` fails on the upgrade refusing the stand-in hook-command row, on the stand-in command still being under `hooks.PreToolUse`, on the emptied group being left, on the person's `consumer-audit.cjs` hook being removed, or on the upgrade output holding no `removed` line that names the command and `hooks.PreToolUse`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Describe the one mechanism in the install contract and registers, then mirror and rebuild
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, § Docs, § Before You Save
  - **UPDATE:** `.bkit/core/.bkit/install.md`: the merge-rules bullet (`:233`) describes the one list (array members, map keys and hook commands), the files it covers on each of the five hosts, the template-shipped skip, the moved-hook rule and the `retired-settings-entry` reporting; the "Only `permissions.allow` entries may be listed; any other path throws" sentence becomes the registered-row rule, and says that a caller-supplied hook-command row must name a `bkit-*` hook file
  - **UPDATE:** `docs/migrations.md`: the "Retired settings entries removed" and "Moved `bkit-*` hook entries pruned across events" rows say that `bkit check` reports them through `retired-settings-entry` and `bkit upgrade` names each removal; the "Retired settings entries removed" row says that a row may name a `bkit-*` hook command under `hooks.<event>`
  - **UPDATE:** `docs/testing.md`: § Key test files rows for `write.test.ts`, `claude.integration.test.ts` and `upgrade.test.ts` / `upgrade.integration.test.ts` (`:929`: the two-provider dry run, the five-host check and upgrade cases, and the hook-command upgrade case), and § OpenCode host test coverage, name the new cases
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered `.bkit/install.md`; `pnpm build` has rebuilt `dist/install/write.js`, `dist/install/modules/opencode.js` and `dist/commands/install/upgrade.js`; `node dist/cli.js check` passes in this repo; `rg -n "Only \`permissions.allow\` entries may be listed" .bkit/core/.bkit/install.md` finds nothing.
  - **TEST FIRST:** n/a — docs, mirrors and a `dist/` rebuild; no behaviour change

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
- [ ] **Unit (`.bkit/core/engine/install/write.test.ts`):** map-key prune, template-shipped skip on both find branches, edited map key, non-matching map value, registered-row guard, list counts, per-key naming, the shared advisory, moved-hook reporting (Claude settings and a contained hooks file included) and hook-command rows (strip from a group, emptied group dropped, template-run skip, exact find, guard, naming); each case builds its own temporary directory.
- [ ] **Integration (`.bkit/core/engine/install/modules/opencode.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`):** OpenCode reporting, the two-provider dry run, the five-host check and upgrade, and the hook-command upgrade with a stand-in row, each against a fresh temporary consumer.
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** `pnpm build`, then in a fresh scratch directory run `node <repo>/dist/cli.js install --claude --cursor --codex --antigravity --opencode=openrouter`.
- [ ] **Step 2:** Add `"curl *": "ask"` and `"my-deploy *": "ask"` to `permission.bash` in `.opencode/opencode.json`, `Bash(sudo:*)` and `Bash(my-deploy:*)` to `permissions.ask` in `.claude/settings.json`, and a copy of the `bkit-rules.cjs` hook under `hooks.PreToolUse` in `.agents/plugins/bkit/hooks.json`.
- [ ] **Step 3:** `node <repo>/dist/cli.js check` exits 1 and lists one `retired-settings-entry` advisory that names those three files only.
- [ ] **Step 4:** `node <repo>/dist/cli.js upgrade` prints one `removed` line per seeded entry; the `my-deploy` entries stay; a second `check` shows no `retired-settings-entry`.
