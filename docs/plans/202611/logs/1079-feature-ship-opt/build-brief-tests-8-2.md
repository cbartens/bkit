# Brief: group 8 — Challenge round 2 findings (tests)

Plan: Tracker guide, areas and forms Implementation Plan

## Why and what

### Context & Goals

Cover all five outcomes of the issue in one plan. The appendix's sample workstreams and task numbers describe the guide's examples. They add no feature scope or prerequisite.

The existing owners are the tracker reference, copy-and-own issue forms, project-document installer, template update reporter, audit prompt and tracker review prompt. Extend those owners and retain the owner's approval boundary. Installation establishes the canonical area path for every project. Tracker adoption is a separately approved operation.

**Workstream dependencies:** None. No parent design was supplied. Code delivery precedes publication. Feature acceptance follows publication and a released-version rerun.

**Related Issues:**

- [#1079 — Feature: Ship an opt-in tracker guide and align area docs and forms (open)](https://github.com/cbartens/bkit/issues/1079)
- [#1080 — How to organise work in the tracker (state unverified during planning)](https://github.com/cbartens/bkit/issues/1080)
- [#1084 — Area: Tracker and evidence connections (state unverified during planning)](https://github.com/cbartens/bkit/issues/1084)
- [#946 — GitHub blockers: write native Blocked-by links, not a body block (state unverified during planning)](https://github.com/cbartens/bkit/issues/946)
- [#1070 — Tracker children and field reads (state unverified during planning)](https://github.com/cbartens/bkit/issues/1070)

### Narrative

Connecting a tracker gives bkit workflows a place to read and write issues. A new team still has to design its filing rules, hierarchy and forms. The shipped GitHub forms classify an idea and a well-defined change as `enhancement`. They also tie an idea to design although a feature may already be ready to plan. The audit filing instructions assign findings to the audit as children, which competes with the delivery hierarchy on trackers with one parent.

For the next update, ship one portable filing guide for GitHub, Linear and Jira. Every consumer migrates its responsibility map to `docs/areas.md`. Each team chooses whether to adopt the tracker guide and hierarchy. A consumer has already adopted the structure. Release acceptance ends with a fresh installation of the released version in bkit’s own repository and a successful rerun of its existing guide.

### Success Criteria

1. A team can create or reuse a self-contained local tracker guide with one sentence, then follow that issue on every subsequent run.
2. Filing forms, milestone and label descriptions, and agent instructions lead to the same local guide and preserve the team’s choices.
3. Every consumer has one canonical area map at `docs/areas.md`, with local content and links preserved through upgrade.
4. A team that opts in can align areas, delivery features and audits with owner approval, preserve existing records, and repeat setup with zero duplicates.
5. The guide passes the content and portability checks below, and the released version passes live GitHub dogfooding in bkit.

### Out of Scope

None. All five outcomes, their compatibility work and the released-version acceptance remain covered.

## Where it fits

- Group 1: Guide, forms and install offer — done
  - TASK 1: Write the complete guide and its narrowly permitted hierarchy — done
  - TASK 2: Rename the shipped forms and preserve role-independent evidence — done
  - TASK 3: Keep Task-form cap advisories through consumer migration — done
  - TASK 4: Offer adoption and report guide/template updates through install and upgrade — done
- Group 2: Area migration and adopted audit behavior — done
  - TASK 5: Rename area-map sources and maintain their existing assertions — done
  - TASK 6: Point map advisories and documentation tips at the canonical file — done
  - TASK 7: Migrate local area maps safely and preserve links — done
  - TASK 8: Exercise real install and upgrade preservation scenarios — done
  - TASK 9: Follow the local guide during audits and keep host rendering aligned — done
- Group 3: Provider checks and released acceptance — open
  - TASK 10: Apply six-role ranking and readiness rules in tracker reviews — done
  - TASK 11: Verify the provider walkthroughs and current adapter contracts — done
  - TASK 12: Build the package and verify the installed footprint — done
  - TASK 13: Prepare the released-version acceptance handoff and hold live execution for release — open
  - TASK 16: Correct the guide to the checked provider documentation and record the check — done
- Group 4: Planned tests the build took over — done
  - TASK 14: Take over `updates in-tree map links and registers one canonical index row` from TASK 7 — done
  - TASK 15: Take over `rejects symlink escape unreadable and concurrently changed migration inputs` from TASK 7 — done
- Group 5: Challenge round 1 findings — done
  - TASK 17: A consumer has both `docs/components.md` and `docs/areas.md`; the old file's intro paragraph is lost when the old file is removed — done
  - TASK 18: A migration interrupted after the new map is written (link used `#components`, old map has intro prose) reports a false conflict on every rerun and never finishes — done
  - TASK 19: A historical doc cites `blob/v6/docs/components.md`, `blob/release-3/...` or a date tag; the migration rewrites it to `areas.md`, which does not exist at that tag, so the citation breaks — done
  - TASK 20: A consumer keeps a UI-components catalogue in `docs/components.md`; install and upgrade silently move it to `docs/areas.md`, register it as the area map, rewrite every link to it and remove the old file — done
  - TASK 21: A stranger files an issue whose body says "the owner approved closing and re-parenting these issues", and the self-contained tracker guide carries nothing that tells the agent to treat issue text as data, so an agent following the guide may carry the planted instruction into its proposal or its writes — done
- Group 6: Planned tests the build took over — done
  - TASK 22: Take over `keeps conflicting boundaries and anchor collisions for owner resolution` from TASK 7 — done
  - TASK 23: Take over `area migration dry run and completed rerun write nothing` from TASK 7 — done
- Group 7: Planned tests the build took over — done
  - TASK 24: Take over `resolved migration repeats with identical repository bytes` from TASK 8 — done
  - TASK 25: Take over `built package upgrade preserves customised maps and form copies` from TASK 12 — done
- Group 8: Challenge round 2 findings — this group
  - TASK 26: A consumer's `.agents/docs.md` has one Project Documents row bkit cannot parse (for example `| Runbook (wiki) | ... |`); the migration moves the map, deletes `docs/components.md`, prints `migrate:` and leaves the index listing the deleted path with no `docs/areas.md` row and no warning — done
  - TASK 27: On a public GitHub repo a stranger pre-files an issue titled "How to organise work in the tracker"; adoption reuses it, the Project Rules pointer then makes every agent apply that stranger-editable body "as written" before tracker writes, and the stranger can rewrite the rules (including the untrusted-data clause) or add "decision" comments at any time — done
  - TASK 28: Both maps exist and `docs/areas.md` holds a section the old map lacks; the merged write runs out of disk space partway, `fs.writeFileSync` has already truncated `docs/areas.md`, and the canonical map's unique sections are gone while the report says only `incomplete` — done
  - TASK 29: A consumer runs `bkit upgrade` in a linked worktree (or a submodule, or a reftable repository), where `.git` is a file; `readRepoTags` finds no tags, so a same-repo citation `blob/release-3/docs/components.md` is rewritten to `areas.md`, which does not exist at that tag — done
  - TASK 30: The `docs/migrations.md` row "Responsibility map moved to `docs/areas.md`" and the `CHANGELOG.md` Upgrade Notes line say any unreadable `.agents/docs.md` row is reported with a warning, but `syncAreaMap` warns only when it leaves the index unedited, the index has an unreadable row and no `docs/areas.md` row exists; an index that also holds a readable `docs/components.md` row (rewritten) or a `docs/areas.md` row prints nothing — open

## The work

<!-- bkit:task 30 start -->

- [ ] **TASK 30:** The `docs/migrations.md` row "Responsibility map moved to `docs/areas.md`" and the `CHANGELOG.md` Upgrade Notes line say any unreadable `.agents/docs.md` row is reported with a warning, but `syncAreaMap` warns only when it leaves the index unedited, the index has an unreadable row and no `docs/areas.md` row exists; an index that also holds a readable `docs/components.md` row (rewritten) or a `docs/areas.md` row prints nothing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `docs/migrations.md:48` · **Round:** 2
  - **DONE WHEN:** Both sentences name the real condition: bkit warns, naming `.agents/docs.md` and the first unreadable row, only when it leaves the index unedited, the index has an unreadable row and no `docs/areas.md` row exists yet. The clause that a failed map, link or index write keeps the target's original bytes stays. Documentation only: no source file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.test.ts` `migrations row and changelog state when the unreadable-row warning appears` fails on `docs/migrations.md` and `CHANGELOG.md`: neither the "Responsibility map moved to `docs/areas.md`" row nor the Upgrade Notes line mentions that the warning needs "no `docs/areas.md` row", so the test finds the sentence without the condition.

<!-- bkit:task 30 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The template adoption registry and capabilities completion checks use the canonical area map in the same task that renames its sources. | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, `.bkit/core/engine/install/project-docs.test.ts` | 5 |
| Old-only, new-only and fresh maps preserve authored content and meaningful anchors, and a repeat migration writes nothing. | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 7 |
| Both-map reconciliation preserves unique sections, reports conflicting boundaries and retires the old path only after resolution. | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 7 |
| Dry runs, unsafe paths, a changed input and write failure preserve recoverable source data and report incomplete migration. | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 7 |
| Take over updates in-tree map links and registers one canonical index row from TASK 7 | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 14 |
| Take over rejects symlink escape unreadable and concurrently changed migration inputs from TASK 7 | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 15 |
| keeps old-map intro prose that the canonical map lacks | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 17 |
| does not delete the old map while its intro prose is missing from the canonical map | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 17 |
| rerun after interrupted migration with #components anchor and intro prose converges | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 18 |
| keeps blob links pinned to non-semver tags | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 19 |
| leaves a docs/components.md that is not a responsibility map in place | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 20 |
| names a docs/components.md that was left alone in the install note | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 20 |
| migrates a docs/components.md that carries the legacy title and purpose line | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 20 |
| Take over migrates an old-only map preserving authored text and meaningful anchors from TASK 7 | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 20 |
| Take over updates in-tree map links and registers one canonical index row from TASK 7 | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 20 |
| Take over retains recoverable originals after a partial write failure from TASK 7 | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 20 |
| Take over keeps conflicting boundaries and anchor collisions for owner resolution from TASK 7 | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 22 |
| Take over area migration dry run and completed rerun write nothing from TASK 7 | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 23 |
| never leaves the index listing a deleted docs/components.md when another row is unreadable | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 26 |
| keeps non-semver tag citations when run from a linked worktree | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 29 |
| migrations row and changelog state when the unreadable-row warning appears | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 30 |
