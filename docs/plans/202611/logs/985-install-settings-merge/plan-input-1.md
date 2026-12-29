## Session Prompt — this run's, newer than everything below

/bkit-plan #985 publish=false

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
