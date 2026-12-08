# Brief: group 3 — Provider checks and released acceptance (tests)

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
- Group 3: Provider checks and released acceptance — this group
  - TASK 10: Apply six-role ranking and readiness rules in tracker reviews — done
  - TASK 11: Verify the provider walkthroughs and current adapter contracts — done
  - TASK 12: Build the package and verify the installed footprint — done
  - TASK 13: Prepare the released-version acceptance handoff and hold live execution for release — done
  - TASK 16: Correct the guide to the checked provider documentation and record the check — open
- Group 4: Planned tests the build took over — next
  - TASK 14: Take over `updates in-tree map links and registers one canonical index row` from TASK 7 — open
  - TASK 15: Take over `rejects symlink escape unreadable and concurrently changed migration inputs` from TASK 7 — open

## The work

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Correct the guide to the checked provider documentation and record the check
  - **READ:** `docs/plans/202611/logs/1079-feature-ship-opt/build-task11-docs-check.md`: the owner-authorised live check of the guide's provider mappings and links, with its verbatim source quotes.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: (1) reword the Jira walkthrough's hierarchy fallback in terms of the project's hierarchy levels, without the claim that a Task cannot parent a Task; (2) use "work type" wherever the Jira text names the type concept; (3) replace `https://linear.app/docs/issue-properties-home` with `https://linear.app/docs/issue-property`. Edit the source only, keep `pnpm bkit:text:ceiling check` passing, then refresh the rendered mirrors with `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: add the two tests below.
  - **UPDATE:** `docs/plans/202611/logs/1079-feature-ship-opt/build-task11-docs-check.md`: the record holds the evidence copy plus a short "Recorded differences" section: GitHub issue types also work in user-owned repositories (the guide does not claim they are organisation-only, so no edit); the Jira `Blocks` inward/outward direction, `fixVersions` needing an existing version and Linear having no type field hold as adapter behaviour covered by `.bkit/core/engine/commands/workflow/tracker.test.ts` and `tracker.integration.test.ts`; `tracker.ts` is unchanged because no mapping gap was demonstrated.
  - **DEPENDS ON:** 11
  - **DONE WHEN:** The two named tests pass, the evidence record exists in the logs folder, the 28 checked links are recorded as returning HTTP 200 with the Linear link replaced, and `pnpm bkit:text:ceiling check` and `pnpm bkit check` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Jira walkthrough hierarchy fallback names hierarchy levels not a Task-cannot-parent-Task rule` fails on the copied guide still stating that a Task cannot parent a Task.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `guide uses work type for Jira and links the Linear issue-property page` fails on the guide naming Jira's type concept as an issue type or still linking `issue-properties-home`.

<!-- bkit:task 16 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The copied guide contains the full approved content, six-role metadata and approval-first procedure in one body. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| Its task, references and blocker examples parse with the released parsers and retain literal machine fields. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| The approved styled diagram and its text hierarchy retain the required nodes, grouping and arrows under one narrow authoring exception. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| Exactly Feature, Task and Bug starters set native types and matching role labels while preserving workflow-input headings and references. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |
| A plan-ready Feature retains its role and can select planning without a forced design label. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |
| Adopted audit instructions use delivery ownership and audit/report cross-links. A missing project-owned pointer retains the current audit-child route. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 9 |
| Tracker review ranks and sizes six roles according to the local guide and preserves later feature phases and child-only evidence. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 10 |
| **Linear and Jira.** Produce one documented filing-to-closure walkthrough per provider, starting without preinstalled filing templates. Verify each mapping against official provider documentation and the adapter tests. Walk through the same feature, blocked child and finding, including hierarchy, dependency direction, fields, transitions, closure and fallbacks. Live tenant execution is optional for these two providers. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 11 |
| Newly written walkthroughs name the installed blocker command's emitted open count, the build refusal route, and verbatim fallback payload and marker handling. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 11 |
| The Jira walkthrough's hierarchy fallback is stated in terms of the project's hierarchy levels and makes no claim that a Task cannot parent a Task. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 16 |
| The guide's Jira text names the type concept "work type" and the Linear property link targets the page that holds the property list. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 16 |
