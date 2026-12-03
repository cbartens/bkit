# Brief: group 2 — Area migration and adopted audit behavior (tests)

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
- Group 2: Area migration and adopted audit behavior — this group
  - TASK 5: Rename area-map sources and maintain their existing assertions — open
  - TASK 6: Point map advisories and documentation tips at the canonical file — open
  - TASK 7: Migrate local area maps safely and preserve links — open
  - TASK 8: Exercise real install and upgrade preservation scenarios — open
  - TASK 9: Follow the local guide during audits and keep host rendering aligned — open
- Group 3: Provider checks and released acceptance — next
  - TASK 10: Apply six-role ranking and readiness rules in tracker reviews — open
  - TASK 11: Verify the provider walkthroughs and current adapter contracts — open
  - TASK 12: Build the package and verify the installed footprint — open
  - TASK 13: Prepare the released-version acceptance handoff and hold live execution for release — open

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Rename area-map sources and maintain their existing assertions
  - **READ:** `docs/architecture.md`: retain the distinction between responsibilities and modules.
  - **READ:** `docs/technology.md`: keep the current authoring toolchain.
  - **READ:** `docs/testing.md`: update detector and reference assertions.
  - **READ:** `.bkit/templates/docs/components.md`: read the current responsibility-map starter before renaming it.
  - **READ:** `docs/components.md`: read this repository's populated responsibility map and named anchors before renaming it.
  - **CREATE:** `.bkit/templates/docs/areas.md`: rename and adapt the existing responsibility starter, preserving journeys, constraints, evidence and completion checks.
  - **CREATE:** `docs/areas.md`: preserve this repository's populated map and meaningful anchors under the required name.
  - **DELETE:** `.bkit/templates/docs/components.md`: retire the old starter path.
  - **DELETE:** `docs/components.md`: retire after content and inbound links are verified at the new path.
  - **UPDATE:** `.bkit/templates/docs/architecture.md`: point responsibilities to the area map.
  - **UPDATE:** `.bkit/templates/docs/technology.md`: read area requirements from the canonical map.
  - **UPDATE:** `.bkit/templates/docs/design.md`: use the area map's ownership reference.
  - **UPDATE:** `.bkit/templates/docs/capabilities.md`: preserve its separate implementation register and update its map link.
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: update the map catalog, adoption order and population instructions.
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: name the area starter example.
  - **UPDATE:** `.bkit/core/.agents/docs.md`: describe the area-map entry and preserve project ownership.
  - **UPDATE:** `.agents/docs.md`: rename this repository's project-map row once.
  - **UPDATE:** `docs/architecture.md`: update the map path and file-placement boundary.
  - **UPDATE:** `docs/capabilities.md`: update the hand-authored map link outside generated sections.
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-documentation.md`: check the area map for all projects.
  - **UPDATE:** `.bkit/core/engine/audits/templates/template-path-refs.test.ts`: verify active source references and qualified area-map reads.
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: rename the map's registry and adopted-copy entry in the same task as its source.
  - **UPDATE:** `.bkit/core/engine/install/project-docs.test.ts`: update the existing capabilities starter completion assertion to require the canonical map.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The three named tests and affected adopted-copy assertions pass in this task. The canonical map and starter preserve responsibilities and meaningful anchors. Active source links resolve to `docs/areas.md`. Current-checkout links in historical Markdown resolve after bounded path migration, and revision-pinned citations retain their original targets.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/template-path-refs.test.ts` `active responsibility map references resolve to the canonical area map` fails on an active source directing an agent to the retired map.
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template` fails on the registry expecting the canonical area source while the inventory still contains the old map — TASK 2's test, taken over for the map rename.
    - `.bkit/core/engine/install/project-docs.test.ts` `capabilities starter has the Generated document opener, Fill these first, register row and completion checks` fails on its completion checks still pointing to the old responsibility-map path.

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Point map advisories and documentation tips at the canonical file
  - **READ:** `docs/testing.md`: preserve advisory severity and exercise fixture state.
  - **UPDATE:** `.bkit/core/engine/checks/after/tools.ts`: inspect the canonical area path for responsibility-map completeness.
  - **UPDATE:** `.bkit/core/engine/checks/after/tools.test.ts`: exercise missing, starter and populated canonical maps.
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: update the canonical area map in existing tip fixtures.
  - **DEPENDS ON:** 5
  - **DONE WHEN:** The three named tests pass. The map detector accepts a populated canonical map, reports missing/starter content at advisory severity and supplies the corresponding project-documentation tip.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/tools.test.ts` `reports the canonical area map when missing or unpopulated` fails on the detector inspecting the old path or treating starter text as complete.
    - `.bkit/core/engine/checks/after/tools.test.ts` `recognises a populated canonical area map` fails on a populated area map still producing a missing-map advisory.
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `project documentation tip follows canonical area map state` fails on the tip evaluating an obsolete component-map fixture.

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Migrate local area maps safely and preserve links
  - **READ:** `docs/architecture.md`: keep area migration in the project-document owner.
  - **READ:** `docs/security.md`: reject unsafe filesystem paths.
  - **READ:** `docs/observability.md`: distinguish completed, conflicted and partial operations.
  - **READ:** `docs/testing.md`: exercise real filesystem states and failure recovery.
  - **UPDATE:** `.bkit/core/engine/install/project-docs.ts`: implement the separate universal map migration, validated write set, preserved anchors and links, index row, dry run, conflicts and safe repeated execution.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.ts`: call the map operation on install regardless of tracker configuration.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.ts`: call the same operation on upgrade before reporting completed migration.
  - **UPDATE:** `.bkit/core/engine/install/template-copies.ts`: recognize the canonical adopted area starter in update notices.
  - **UPDATE:** `.bkit/core/engine/install/project-docs.test.ts`: verify each old/new combination, safety and recovery.
  - **UPDATE:** `docs/migrations.md`: register the explicitly requested migration and its supported source states.
  - **UPDATE:** `docs/architecture.md`: describe canonical map creation and preservation alongside optional project documents.
  - **UPDATE:** `docs/setup.md`: explain exact conflict recovery and rerun behavior.
  - **DEPENDS ON:** 5
  - **DONE WHEN:** The eight named tests pass. Completed migration leaves one canonical project-owned map, preserved authored content and resolving meaningful links. Conflicting or unsafe inputs remain recoverable with a precise report and no claim of completion.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.test.ts` `migrates an old-only map preserving authored text and meaningful anchors` fails on old-only content being lost or the canonical destination being absent.
    - `.bkit/core/engine/install/project-docs.test.ts` `preserves a new-only map and creates the canonical starter when neither exists` fails on existing canonical text being overwritten or fresh installation having no map.
    - `.bkit/core/engine/install/project-docs.test.ts` `deduplicates identical maps and reconciles compatible unique sections` fails on compatible both-map inputs losing unique content or remaining competing maps.
    - `.bkit/core/engine/install/project-docs.test.ts` `keeps conflicting boundaries and anchor collisions for owner resolution` fails on one conflicting definition being silently dropped or the old source being retired.
    - `.bkit/core/engine/install/project-docs.test.ts` `updates in-tree map links and registers one canonical index row` fails on local relative or current-revision repository links or meaningful fragments breaking, a revision-pinned citation changing, or the index gaining duplicate map rows.
    - `.bkit/core/engine/install/project-docs.test.ts` `area migration dry run and completed rerun write nothing` fails on a preview or repeated migration changing repository bytes.
    - `.bkit/core/engine/install/project-docs.test.ts` `rejects symlink escape unreadable and concurrently changed migration inputs` fails on an unsafe or changed input being overwritten.
    - `.bkit/core/engine/install/project-docs.test.ts` `retains recoverable originals after a partial write failure` fails on interruption after destination creation, after an inbound-link update or before old-path deletion losing readable originals or preventing a normal CLI rerun from converging.

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Exercise real install and upgrade preservation scenarios
  - **READ:** `docs/testing.md`: use real temporary consumer filesystems and customised shapes.
  - **READ:** `docs/security.md`: prevent remote writes in installation fixtures.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: spawn install/upgrade for old-only, new-only, both-map and fresh states across tracker none/connected configurations.
  - **UPDATE:** `.bkit/core/engine/install/template-copies.integration.test.ts`: preserve adopted forms while reporting renamed sources and canonical area copies.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: keep generated fixture references aligned with the canonical area path.
  - **DEPENDS ON:** 2, 3, 4, 6, 7
  - **DONE WHEN:** The five named tests pass against real filesystem state. Repeat installs/upgrades preserve custom guide pointers, local form fields, map evidence and index rows and make zero remote adoption writes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `install and upgrade converge old new both and fresh map shapes` fails on a normal CLI entry point skipping required migration or losing map content.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `area migration runs with no tracker and with adoption declined` fails on tracker configuration disabling canonical map migration.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `customised local guides forms and project rules survive upgrade` fails on upgrading replacing a team's local adoption choices.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `resolved migration repeats with identical repository bytes` fails on repeated upgrade duplicating map or index content.
    - `.bkit/core/engine/install/template-copies.integration.test.ts` `renamed form sources leave adopted chooser copies owner-controlled` fails on template sync silently rewriting adopted forms.

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Follow the local guide during audits and keep host rendering aligned
  - **READ:** `docs/security.md`: keep local guide text as evidence within existing authority.
  - **READ:** `docs/testing.md`: verify rendered instructions and positive/negative adoption cases.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: define how a local guide governs adopted roles and standing exceptions.
  - **UPDATE:** `.bkit/core/prompts/bkit-audit-generate.md`: follow the single project-owned pointer, resolve the standing template parent and keep adopted findings under delivery ownership with ordinary audit/report references.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: reconcile the drafting and audit-parent tables with adopted and non-adopted cases while preserving the tightened `next:build` default, `<= 10`-task tie-breaker, upfront 1-3 bounded-question handling, reserved `/bkit-plan` triggers and task-group packing rules in § Issue shapes.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: align phase handoffs, role exemptions, blockers and guide-selected filing while preserving § When to Run's tightened routing defaults and group packing.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update the audit prompt scope and index.
  - **UPDATE:** `.bkit/instructions.md`: change owning clauses and local entries, then review the instruction tool's dry report before synchronization.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: verify adoption signal and audit ownership contracts.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`: assert the supported host/tracker render matrix using existing transforms.
  - **DEPENDS ON:** 1, 7, 8
  - **DONE WHEN:** The five named tests pass. Adopted instructions use delivery parents and durable discovery links. Missing-pointer instructions retain existing audit behavior. Tightened `next:build` routing defaults and group packing remain intact, and all five host transforms and `github|linear|jira|none` renderings preserve those conditions.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `project-owned guide pointer is the only adoption signal` fails on an extra flag or managed-block example activating adoption.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `adopted audit findings have delivery parents and durable audit references` fails on a finding having to be owned by the audit or losing its report link.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `missing guide pointer retains existing audit filing behaviour` fails on an unadopted installation being forced into the new hierarchy.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `standing audit lookup includes adopted templates awaiting first run` fails on a selected template having no reusable audit-parent lookup.
    - `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` `all host and tracker renders preserve guide adoption conditions` fails on a transformed prompt dropping or broadening the adoption condition.

<!-- bkit:task 9 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Write the complete guide and its narrowly permitted hierarchy — `.bkit/core/.bkit/trackers.md`, `.bkit/core/.bkit/authoring.md`, `.bkit/core/engine/audits/templates/templates-content.test.ts`
- TASK 2 (group 1, done): Rename the shipped forms and preserve role-independent evidence — `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml`, `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml`, `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml`, `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/trackers.md`, `.bkit/core/engine/audits/templates/templates-content.test.ts`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml`, `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml`
- TASK 3 (group 1, done): Keep Task-form cap advisories through consumer migration — `.bkit/core/engine/checks/before/repo.ts`, `.bkit/core/engine/checks/before/repo.test.ts`, `.bkit/core/engine/checks/before/index.test.ts`, `.bkit/core/.bkit/workflows.md`
- TASK 4 (group 1, done): Offer adoption and report guide/template updates through install and upgrade — `.bkit/core/engine/install/modules/core.ts`, `.bkit/core/engine/commands/install/upgrade.ts`, `.bkit/core/engine/install/template-copies.ts`, `.bkit/core/.bkit/README.md`, `.bkit/core/.bkit/install.md`, `.bkit/core/engine/install/template-copies.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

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
| Area starters, indexes and source references name one canonical map and keep capability ownership separate. | Unit | `.bkit/core/engine/audits/templates/template-path-refs.test.ts` | 5 |
| The template adoption registry names the renamed forms and accurately records their owner-controlled migration state. | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 2 |
| The template adoption registry and capabilities completion checks use the canonical area map in the same task that renames its sources. | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, `.bkit/core/engine/install/project-docs.test.ts` | 5 |
| The map detector reports a missing or starter-only canonical map and accepts a populated one. | Unit | `.bkit/core/engine/checks/after/tools.test.ts` | 6 |
| The project-documentation tip follows the canonical area-map state. | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |
| Old-only, new-only and fresh maps preserve authored content and meaningful anchors, and a repeat migration writes nothing. | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 7 |
| Both-map reconciliation preserves unique sections, reports conflicting boundaries and retires the old path only after resolution. | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 7 |
| Dry runs, unsafe paths, a changed input and write failure preserve recoverable source data and report incomplete migration. | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 7 |
| With tracker none or adoption declined, install and upgrade preserve a usable canonical map and make zero remote adoption calls. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 8 |
| Empty, partial and customised repository fixtures converge old-only, new-only, both-map and fresh states while preserving local guide text, forms and index rows. Repeating resolved migration changes no bytes. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 8 |
| Renamed starter notices preserve owner-controlled adopted chooser copies. | Integration | `.bkit/core/engine/install/template-copies.integration.test.ts` | 8 |
| The ordinary update report advertises changed guide and form sources while keeping guide refresh and form migration as independent owner choices. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 8 |
| Adopted audit instructions use delivery ownership and audit/report cross-links. A missing project-owned pointer retains the current audit-child route. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 9 |
| All five hosts and four tracker renderings preserve adoption conditions and standing-role routing exceptions. | Unit | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | 9 |
| Tracker review ranks and sizes six roles according to the local guide and preserves later feature phases and child-only evidence. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 10 |
| **Linear and Jira.** Produce one documented filing-to-closure walkthrough per provider, starting without preinstalled filing templates. Verify each mapping against official provider documentation and the adapter tests. Walk through the same feature, blocked child and finding, including hierarchy, dependency direction, fields, transitions, closure and fallbacks. Live tenant execution is optional for these two providers. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 11 |
| Newly written walkthroughs name the installed blocker command's emitted open count, the build refusal route, and verbatim fallback payload and marker handling. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 11 |

### Planned tests that already exist

- TASK 5 `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template` — exists at `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1000`; update that test in place: add expectations, never remove or loosen one
- TASK 5 `.bkit/core/engine/install/project-docs.test.ts` `capabilities starter has the Generated document opener, Fill these first, register row and completion checks` — exists at `.bkit/core/engine/install/project-docs.test.ts:740`; update that test in place: add expectations, never remove or loosen one
