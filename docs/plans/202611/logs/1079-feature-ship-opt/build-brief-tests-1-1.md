# Brief: group 1 — Guide, forms and install offer (tests)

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

- Group 1: Guide, forms and install offer — this group
  - TASK 1: Write the complete guide and its narrowly permitted hierarchy — open
  - TASK 2: Rename the shipped forms and preserve role-independent evidence — open
  - TASK 3: Keep Task-form cap advisories through consumer migration — open
  - TASK 4: Offer adoption and report guide/template updates through install and upgrade — open
- Group 2: Area migration and adopted audit behavior — next
  - TASK 5: Rename area-map sources and maintain their existing assertions — open
  - TASK 6: Point map advisories and documentation tips at the canonical file — open
  - TASK 7: Migrate local area maps safely and preserve links — open
  - TASK 8: Exercise real install and upgrade preservation scenarios — open
  - TASK 9: Follow the local guide during audits and keep host rendering aligned — open
- Group 3: Provider checks and released acceptance — later
  - TASK 10: Apply six-role ranking and readiness rules in tracker reviews — open
  - TASK 11: Verify the provider walkthroughs and current adapter contracts — open
  - TASK 12: Build the package and verify the installed footprint — open
  - TASK 13: Prepare the released-version acceptance handoff and hold live execution for release — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Write the complete guide and its narrowly permitted hierarchy
  - **READ:** `docs/architecture.md`: follow source placement and project ownership.
  - **READ:** `docs/security.md`: apply approval and untrusted-input boundaries.
  - **READ:** `docs/testing.md`: parse examples with real local parsers.
  - **READ:** `docs/plans/202611/logs/1079-feature-ship-opt/plan-input-1.md`: retain the approved baseline content and exact diagram.
  - **READ:** `docs/plans/202611/logs/1079-feature-ship-opt/build-input-1.md`: apply the newer routing, group-packing and label-description updates over the baseline seed.
  - **READ:** `.bkit/core/.bkit/workflows.md`: align routing triggers, upfront bounded-question defaults and task-group packing with § When to Run.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: add Set up the tracker, the exact adoption sentence and the complete copyable guide (`How to organise work in the tracker`). Include all outcome-1 content rows, all six-role fields, the approval-first procedure, tracker alignment, management-thread and milestone/label description starters, ordinary local reruns and independently chosen refresh. Carry the tightened routing and packing rules into **Write the body**, **Route and hand off work**, **Put task groups in the issue or run planning first?** and the `next:design`, `next:plan` and `next:build` label-description starters (`next:build` default and `<= 10`-task tie-breaker for settled single-PR work with `### Tasks` groups packed within `bkit.workflows.tasks` caps without splitting off a 0-test docs or rebuild tail group when the preceding group has room; settle 1-3 bounded questions or obvious defaults upfront; reserve `next:plan` for multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review; reserve `next:design` for open-ended exploration needing deep research or multi-PR splits needing `Suggested Plans`).
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: permit only this approved styled `block-beta` hierarchy in the tracker guide and retain the readable text alternative.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: add structured content, tightened routing/label-starter and example checks.
  - **DONE WHEN:** The six named tests pass. The copied issue alone contains every required section and instruction, including a closed unassigned guide, zero writes before approval, durable delivery/audit links, the tightened `next:build`-default routing, upfront 1-3 bounded-question rule, reserved `next:plan` triggers, task-group packing, matching `next:design`, `next:plan` and `next:build` label-description starters, the exact diagram and complete examples.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide retains every required baseline section and role field` fails on the copied issue lacking setup, six-role fields, tightened `next:build`-default routing and `next:*` label-description starters, or group-packing rules needed to act independently.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker adoption requires a complete approved proposal before writes` fails on guide creation or repository edits preceding explicit approval.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide preserves local reruns and separate refresh choices` fails on a routine rerun replacing the local issue text.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide examples parse with installed plan and blocker readers` fails on the copied task, reference or blocker example changing its parsed meaning.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker hierarchy matches the approved diagram and text ownership` fails on the milestone grouping or discovery edge changing ownership.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker diagram exception remains confined to the guide hierarchy` fails on the authoring exception permitting arbitrary styled diagrams.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Rename the shipped forms and preserve role-independent evidence
  - **READ:** `docs/testing.md`: use YAML and workflow-input assertions.
  - **READ:** `.bkit/core/.bkit/trackers.md`: align literal body headings, role mappings and tightened routing rules.
  - **READ:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml`: read the current idea starter before replacing it.
  - **READ:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml`: read the current change starter, including its `/bkit-build`-first default, reserved `/bkit-plan` triggers and task-group packing rules, before replacing it.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-idea.yml`: inspect this repository's existing adopted Feature predecessor for `dogfood-templates.test.ts` mapping.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-change.yml`: inspect this repository's existing adopted Task predecessor for `dogfood-templates.test.ts` mapping.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-bug.yml`: inspect this repository's existing adopted Bug copy for `dogfood-templates.test.ts` mapping.
  - **CREATE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml`: rename the idea starter to Feature with native `type: Feature`, matching `labels: ["feature"]`, an opening local-guide link placeholder and readiness-based next actions (`/bkit-design` for open-ended exploration or multi-PR splits; `/bkit-build` default for settled single-PR work `<= 10` tasks after settling 1-3 bounded questions upfront; `/bkit-plan` when a planning trigger applies).
  - **CREATE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml`: rename the change starter to Task with native `type: Task`, matching `labels: ["task"]`, an opening local-guide link placeholder, `/bkit-build` first as the default for settled single-PR work, reserved `/bkit-plan` triggers, task-group packing within `bkit.workflows.tasks` caps without splitting off a 0-test docs or rebuild tail group when the preceding group has room, and all executable change fields.
  - **DELETE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml`: retire the renamed starter.
  - **DELETE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml`: retire the renamed starter.
  - **UPDATE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml`: set native `type: Bug` and an opening local-guide link placeholder while retaining `labels: ["bug"]` and debug evidence.
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: update § Issue forms chooser names, `bkit-feature.yml` and `bkit-task.yml` paths, `/bkit-build`-first default after settling 1-3 bounded questions upfront, reserved `/bkit-plan` triggers, task-group packing, migration choices, customised fields, superseded entries and default-branch/plain-issue behavior.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: use the renamed `bkit-feature.yml` and `bkit-task.yml` form paths while retaining idea/change/bug evidence shapes and `/bkit-build`-first routing.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: assert parsed types, labels, headings, `/bkit-build`-first Task routing, group packing and role/readiness independence.
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: rename the form registry entries to `bkit-feature.yml` and `bkit-task.yml` and preserve explicit owner-controlled adopted-copy status (`copyAs` to `.github/ISSUE_TEMPLATE/bkit-{idea,change}.yml`) until approved release adoption.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The four named tests and affected adopted-copy assertions pass before the group ends. Exactly three shipped forms remain with Feature, Task and Bug chooser names, native `type` values and matching lowercase labels. `bkit-task.yml` and `.bkit/core/.bkit/templates.md` § Issue forms keep `/bkit-build` first as the default for settled single-PR work, list reserved `/bkit-plan` triggers and state task-group packing within `bkit.workflows.tasks` caps, and all three forms can point to one actual local guide before the first input after adoption.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `filing starters expose exactly Feature Task and Bug types and labels` fails on renamed forms being absent or old chooser entries remaining.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `filing starters preserve all consumed headings and reference fields` fails on renaming dropping required workflow inputs, literal markers, `/bkit-build`-first Task routing or group-packing guidance.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `a settled Feature can use change evidence and enter planning` fails on the form forcing design on settled or plan-ready work or changing Feature into Task.
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template` fails on the registry expecting renamed Feature and Task source entries while the source inventory still contains their predecessors.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Keep Task-form cap advisories through consumer migration
  - **READ:** `docs/testing.md`: preserve the existing preflight and assertion contracts.
  - **READ:** `.bkit/core/engine/checks/before/index.ts`: verify the existing `runPreflight` caller and one-finding advisory shape.
  - **UPDATE:** `detectTaskCapFormStale` in `.bkit/core/engine/checks/before/repo.ts`: inspect both the new Task form and the retained legacy change form, reporting actual stale paths and configured caps.
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.test.ts`: cover new-only, legacy-only and both-path adopted copies while preserving no-form and matching-cap cases.
  - **UPDATE:** `.bkit/core/engine/checks/before/index.test.ts`: verify the normal preflight exposes the renamed form advisory.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update § Test-first's form-cap documentation and owner-selected transition while preserving § When to Run's tightened routing rules.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** The three named tests pass. New, legacy and mixed adopted copies retain stale-cap diagnostics, including each affected filename and configured value. Existing no-form, matching-cap and legacy-only checks pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/repo.test.ts` `checks renamed Task form caps and reports its actual path` fails on a stale new-only Task form producing no advisory.
    - `.bkit/core/engine/checks/before/repo.test.ts` `checks both Task and legacy change form caps during transition` fails on a stale Task copy being omitted when both files exist, or its reported cap/path being replaced by the legacy file's value.
    - `.bkit/core/engine/checks/before/index.test.ts` `reports the renamed Task form cap advisory through normal preflight` fails on preflight silently omitting a stale new-only Task form.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Offer adoption and report guide/template updates through install and upgrade
  - **READ:** `docs/architecture.md`: preserve source payload and adopted-copy boundaries.
  - **READ:** `docs/setup.md`: use the existing connected-tracker configuration.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.ts`: offer the exact sentence beside the installed guide when connecting a tracker.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.ts`: offer the sentence for a connected tracker and detect changes to the embedded guide template before replacing the managed reference.
  - **UPDATE:** `.bkit/core/engine/install/template-copies.ts`: extend existing change-report formatting to name guide-template changes and renamed starter paths without claiming ownership of adopted copies.
  - **UPDATE:** `.bkit/core/.bkit/README.md`: link tracker setup to Set up the tracker and keep the issue-start summary aligned with `/bkit-build`-first settled single-PR routing.
  - **UPDATE:** `.bkit/core/.bkit/install.md`: describe optional adoption, explicit refresh and independent form migration.
  - **UPDATE:** `.bkit/core/engine/install/template-copies.test.ts`: verify meaningful change reporting.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: verify connected and disconnected normal entry points.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** The four named tests pass. Connected install and upgrade display the exact prompt. No-tracker runs offer no remote setup. Local guide text, project rules and adopted forms remain byte-identical until approved adoption.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `connected install and upgrade offer the exact tracker adoption sentence` fails on connected setup hiding the prompt or starting adoption writes.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `disconnected install and upgrade expose the self-contained guide without tracker setup calls` fails on the installed reference lacking the new copyable guide or making remote setup or guide-creation calls.
    - `.bkit/core/engine/install/template-copies.test.ts` `guide template updates name the changed embedded source` fails on a changed guide being absent from the normal template update report.
    - `.bkit/core/engine/install/template-copies.test.ts` `renamed forms report added and removed starters without applying copies` fails on the report silently migrating or overwriting a local form.

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The copied guide contains the full approved content, six-role metadata and approval-first procedure in one body. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| Its task, references and blocker examples parse with the released parsers and retain literal machine fields. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| The approved styled diagram and its text hierarchy retain the required nodes, grouping and arrows under one narrow authoring exception. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| Exactly Feature, Task and Bug starters set native types and matching role labels while preserving workflow-input headings and references. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |
| A plan-ready Feature retains its role and can select planning without a forced design label. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |
| Connected installation and upgrade offer the exact prompt and preserve local guide and form choices. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 4 |
| Embedded guide-template changes use the existing update report and ordinary guide reruns preserve local text. | Unit | `.bkit/core/engine/install/template-copies.test.ts` | 4 |
| The template adoption registry names the renamed forms and accurately records their owner-controlled migration state. | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 2 |
| Task-cap advisories inspect the new Task form, retain legacy-only coverage and inspect both files during transition, reporting each stale path and configured value. | Unit | `.bkit/core/engine/checks/before/repo.test.ts` | 3 |
| Normal preflight surfaces the Task-form cap advisory. | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 3 |
| The template adoption registry and capabilities completion checks use the canonical area map in the same task that renames its sources. | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, `.bkit/core/engine/install/project-docs.test.ts` | 5 |
| With tracker none or adoption declined, install and upgrade preserve a usable canonical map and make zero remote adoption calls. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 8 |
| Empty, partial and customised repository fixtures converge old-only, new-only, both-map and fresh states while preserving local guide text, forms and index rows. Repeating resolved migration changes no bytes. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 8 |
| The ordinary update report advertises changed guide and form sources while keeping guide refresh and form migration as independent owner choices. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 8 |
| Adopted audit instructions use delivery ownership and audit/report cross-links. A missing project-owned pointer retains the current audit-child route. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 9 |
| Tracker review ranks and sizes six roles according to the local guide and preserves later feature phases and child-only evidence. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 10 |
| **Linear and Jira.** Produce one documented filing-to-closure walkthrough per provider, starting without preinstalled filing templates. Verify each mapping against official provider documentation and the adapter tests. Walk through the same feature, blocked child and finding, including hierarchy, dependency direction, fields, transitions, closure and fallbacks. Live tenant execution is optional for these two providers. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 11 |
| Newly written walkthroughs name the installed blocker command's emitted open count, the build refusal route, and verbatim fallback payload and marker handling. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 11 |

### Planned tests that already exist

- TASK 2 `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template` — exists at `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:978`; update that test in place: add expectations, never remove or loosen one
