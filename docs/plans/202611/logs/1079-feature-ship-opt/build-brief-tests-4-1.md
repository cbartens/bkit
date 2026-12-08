# Brief: group 4 — Planned tests the build took over (tests)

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
  - TASK 10: Apply six-role ranking and readiness rules in tracker reviews — open
  - TASK 11: Verify the provider walkthroughs and current adapter contracts — open
  - TASK 12: Build the package and verify the installed footprint — open
  - TASK 13: Prepare the released-version acceptance handoff and hold live execution for release — open
- Group 4: Planned tests the build took over — this group
  - TASK 14: Take over `updates in-tree map links and registers one canonical index row` from TASK 7 — open
  - TASK 15: Take over `rejects symlink escape unreadable and concurrently changed migration inputs` from TASK 7 — open

## The work

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** Take over `updates in-tree map links and registers one canonical index row` from TASK 7
  - **DONE WHEN:** `.bkit/core/engine/install/project-docs.test.ts` `updates in-tree map links and registers one canonical index row` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.test.ts` `updates in-tree map links and registers one canonical index row` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 2 changed the recorded planned test from TASK 7 at blob 2b2d21c4d8c0916bdc2c320e93b8868832d15ad6

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** Take over `rejects symlink escape unreadable and concurrently changed migration inputs` from TASK 7
  - **DONE WHEN:** `.bkit/core/engine/install/project-docs.test.ts` `rejects symlink escape unreadable and concurrently changed migration inputs` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.test.ts` `rejects symlink escape unreadable and concurrently changed migration inputs` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 2 changed the recorded planned test from TASK 7 at blob 2b2d21c4d8c0916bdc2c320e93b8868832d15ad6

<!-- bkit:task 15 end -->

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

### Planned tests taken over from earlier tasks

- TASK 14 `.bkit/core/engine/install/project-docs.test.ts` `updates in-tree map links and registers one canonical index row` — taken over from TASK 7; rewrite that test case so it fails until this task's code exists
- TASK 15 `.bkit/core/engine/install/project-docs.test.ts` `rejects symlink escape unreadable and concurrently changed migration inputs` — taken over from TASK 7; rewrite that test case so it fails until this task's code exists
