# Brief: group 3 — Provider checks and released acceptance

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
  - TASK 10: Apply six-role ranking and readiness rules in tracker reviews — open
  - TASK 11: Verify the provider walkthroughs and current adapter contracts — open
  - TASK 12: Build the package and verify the installed footprint — open
  - TASK 13: Prepare the released-version acceptance handoff and hold live execution for release — open
- Group 4: Planned tests the build took over — next
  - TASK 14: Take over `updates in-tree map links and registers one canonical index row` from TASK 7 — open
  - TASK 15: Take over `rejects symlink escape unreadable and concurrently changed migration inputs` from TASK 7 — open

## The work

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Apply six-role ranking and readiness rules in tracker reviews
  - **READ:** `docs/testing.md`: verify substantive role and evidence decisions.
  - **READ:** `.bkit/core/.bkit/trackers.md`: follow local guide priority, role and tightened readiness conventions.
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-tracker.md`: consult the local guide pointer, preserve limited mutation authority, handle standing roles and leaf-only estimates, use feature-wide completion evidence, preserve later active phases, and retain `[tracker-next-labels]`'s `next:build` default for `change` with `Tasks` or settled single-PR work meeting no `/bkit-plan` trigger.
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-issues.md`: align six-role ranking, leaf-only size, parent/milestone checks, closure judgments, guide discovery and `next:build`-default readiness checks.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: keep tracker-review and audit scopes indexed.
  - **UPDATE:** `.bkit/instructions.md`: synchronize changed role, phase and readiness clauses and local coverage while retaining `[tracker-next-labels]`'s `/bkit-build`-first default.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: cover role, phase and utility-scope decisions.
  - **DEPENDS ON:** 9
  - **DONE WHEN:** The four named tests pass. Audits and tracker review use one local guide, exempt standing `area|audit|manage` and guide records from `next:*` readiness labels, keep `next:build` as the default for settled single-PR changes without a `/bkit-plan` trigger, estimate only Tasks/Bugs, and distinguish feature-wide from child-only evidence while retaining the utility's existing write limits.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `standing area audit manage and guide records have readiness exemptions` fails on standing records requiring executable routing labels.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `only Task and Bug roles receive executable size estimates` fails on an area, audit, management thread or feature receiving a leaf estimate.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `feature phase selection preserves later phases and child-only evidence` fails on a child artifact changing the whole feature or a completed plan downgrading a later phase.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `guide consultation preserves tracker utility mutation limits` fails on the guide implicitly authorizing utility issue creation, closure or parent removal.

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Verify the provider walkthroughs and current adapter contracts
  - **READ:** `docs/security.md`: preserve provider permission and comment boundaries.
  - **READ:** `docs/testing.md`: keep offline transport fixtures separate from live evidence.
  - **READ:** `.bkit/core/engine/commands/workflow/issues.ts`: preserve `blockedByVerb`'s successful emission of the open count and the build workflow's separate refusal route.
  - **READ:** `.bkit/core/engine/commands/workflow/tracker.test.ts`: record the current passing Linear/Jira blocker, state and exact-fallback tests before changes, and rerun them as preservation checks.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: provide one complete Linear and one Jira filing-to-closure walkthrough starting without installed filing templates, aligned with the tightened `next:build`-default and reserved `next:plan` routing rules. Verify all 25 baseline links and record intentional released differences. Keep shared actions first and provider-specific fields/fallbacks beside them.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: add the four missing walkthrough contract checks named below against the complete copied guide and installed commands.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.test.ts`: add a new runtime assertion only for a specifically demonstrated required mapping gap, then record it failing before changing its owner; preserve existing passing adapter checks, credential isolation, Jira response-envelope validation and Linear creation-order safeguards, recording any comment-budget timing flake separately.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`: retain real CLI fixtures for dependency direction, emitted open counts, build refusal, phase transitions and supplied fallback bytes, rerunning them as preservation checks and adding a discriminating fixture only for a demonstrated required gap.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.ts`: close only a demonstrated required mapping gap after its named failing test, reusing existing adapter functions; if the mappings already satisfy the walkthrough, retain the runtime source.
  - **DEPENDS ON:** 1, 2, 9, 10
  - **DONE WHEN:** The four new content-contract tests pass and existing Unit/Integration adapter preservation checks in `tracker.test.ts` and `tracker.integration.test.ts` pass with their baseline recorded. Both walkthroughs cover the same feature, blocked child and audit finding through closure, with hierarchy limits, field names, status automation and supported fallbacks verified against official provider documentation and existing adapter behavior. The real CLI emits an open count and the workflow refuses build while it is positive. Any runtime correction has a specific failing test followed by passing boundary evidence.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Linear walkthrough uses the required blocker direction and workflow states` fails on the new self-contained walkthrough being absent or omitting its native parent, project/milestone, blocker and active/review/closure mappings.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Jira walkthrough preserves hierarchy limits fields and workflow states` fails on the new self-contained walkthrough being absent or omitting its permitted parent/type fallback, release field, dependency direction or transition mapping.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `provider walkthrough CLI rejects build while a prerequisite is open` fails on the copied guide omitting the installed command's successful open-count result or the workflow refusal while that count is positive.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker fallback preserves supplied Markdown and machine markers` fails on the copied guide lacking exit-80 or `tracker.done` fallback instructions, byte-for-byte payload handling or the literal generated and context-cut markers.

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Build the package and verify the installed footprint
  - **READ:** `docs/testing.md`: follow consumer-runtime parity and packed-consumer shapes.
  - **READ:** `docs/deployments.md`: keep generated output and release boundaries consistent.
  - **UPDATE:** `.bkit/core/engine/commands/install/install.integration.test.ts`: add built-CLI footprint and reinstall cases for the canonical area map, guide and starter forms.
  - **UPDATE:** `docs/testing.md`: document the new fixture cases and manual external acceptance evidence.
  - **UPDATE:** `CHANGELOG.md`: add the feature and explicit upgrade notes under Unreleased.
  - **DEPENDS ON:** 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
  - **DONE WHEN:** The three named integration tests pass. After `pnpm build`, the built CLI installs and upgrades a fresh scratch consumer from packed package inputs. Inspection confirms canonical paths, source payload, expected forms, project ownership and host/tracker mirrors. Instruction checks and `bkit check` pass after source-to-mirror upgrade.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/install.integration.test.ts` `built package installs the guide canonical map and three renamed form starters` fails on the packed runtime omitting required payload or retaining duplicate starter filenames.
    - `.bkit/core/engine/commands/install/install.integration.test.ts` `built package upgrade preserves customised maps and form copies` fails on the built entry point differing from source tests or losing custom content.
    - `.bkit/core/engine/commands/install/install.integration.test.ts` `built package reinstall preserves host tracker and guide choices` fails on reinstall rewriting project choices or duplicating the canonical map.

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Prepare the released-version acceptance handoff and hold live execution for release
  - **READ:** `docs/decisions.jsonl`: follow `1079-gate1-human-confirmations-approved` (Gate 1 confirmed; local `publish=false` build completes repository preparation and holds post-publication `@live (golden)` GitHub execution for owner-led release).
  - **READ:** `docs/deployments.md`: use the existing owner-controlled publication process.
  - **READ:** `docs/security.md`: require explicit approval of the concrete live change list before any tracker or adopted-form write.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-idea.yml`: include the existing adopted Feature predecessor in the post-release preview.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-change.yml`: include the existing adopted Task predecessor (carrying its `/bkit-build`-first default and group-packing text) in the post-release preview.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-bug.yml`: preserve its existing local adaptations in the preview.
  - **UPDATE:** `docs/deployments.md`: record the exact staged acceptance procedure below (`Released acceptance procedure` steps 1-10), including the pre-publication `PENDING` release-acceptance record on the feature issue (with release owner, required checks and guide/procedure links), the post-publication reinstall and explicitly approved live `#1080` refresh/rerun (preserving `#1080`'s history, local choices, tightened routing sections and live `next:design`, `next:plan` and `next:build` label descriptions, and migrating `.github/ISSUE_TEMPLATE/bkit-{idea,change,bug}.yml`), the guide-issue evidence post, and advancing the feature issue to `COMPLETE` before closure only when every required check has evidence and remaining required gaps are zero.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: include the empty/partial/customised approval comparisons, open/closed record preservation, duplicate checks, saved-state report and zero-write rerun verification in the copied guide, then refresh rendered mirrors via `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
  - **DEPENDS ON:** 12
  - **DONE WHEN:** `docs/deployments.md` contains every staged step of `Released acceptance procedure` below (including the `PENDING` → `COMPLETE` release-acceptance record contract, preserved `#1080` routing and `next:*` label descriptions, form-migration preview for `.github/ISSUE_TEMPLATE/bkit-{idea,change,bug}.yml`, and the rule that this feature stays open until live acceptance completes with zero remaining required gaps). `.bkit/core/.bkit/trackers.md` and rendered `.bkit/trackers.md` include the approval comparisons, open/closed preservation, duplicate checks, saved-state report and zero-write rerun verification, and `pnpm bkit check` exits 0. Per `docs/decisions.jsonl` key `1079-gate1-human-confirmations-approved` and `publish=false`, live GitHub writes and post-publication `@live (golden)` execution remain held for owner-led release.
  - **TEST FIRST:** n/a — documentation preparation for post-publication @live (golden) acceptance, held for owner-led release per `1079-gate1-human-confirmations-approved`.

<!-- bkit:task 13 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Write the complete guide and its narrowly permitted hierarchy — `.bkit/core/.bkit/trackers.md`, `.bkit/core/.bkit/authoring.md`, `.bkit/core/engine/audits/templates/templates-content.test.ts`
- TASK 2 (group 1, done): Rename the shipped forms and preserve role-independent evidence — `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml`, `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml`, `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml`, `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/trackers.md`, `.bkit/core/engine/audits/templates/templates-content.test.ts`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml`, `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml`
- TASK 3 (group 1, done): Keep Task-form cap advisories through consumer migration — `.bkit/core/engine/checks/before/repo.ts`, `.bkit/core/engine/checks/before/repo.test.ts`, `.bkit/core/engine/checks/before/index.test.ts`, `.bkit/core/.bkit/workflows.md`
- TASK 4 (group 1, done): Offer adoption and report guide/template updates through install and upgrade — `.bkit/core/engine/install/modules/core.ts`, `.bkit/core/engine/commands/install/upgrade.ts`, `.bkit/core/engine/install/template-copies.ts`, `.bkit/core/.bkit/README.md`, `.bkit/core/.bkit/install.md`, `.bkit/core/engine/install/template-copies.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`
- TASK 5 (group 2, done): Rename area-map sources and maintain their existing assertions — `.bkit/templates/docs/areas.md`, `docs/areas.md`, `.bkit/templates/docs/architecture.md`, `.bkit/templates/docs/technology.md`, `.bkit/templates/docs/design.md`, `.bkit/templates/docs/capabilities.md`, `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/authoring.md`, `.bkit/core/.agents/docs.md`, `.agents/docs.md`, `docs/architecture.md`, `docs/capabilities.md`, `.bkit/core/docs/templates/bkit-audit-documentation.md`, `.bkit/core/engine/audits/templates/template-path-refs.test.ts`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, `.bkit/core/engine/install/project-docs.test.ts`, `.bkit/templates/docs/components.md`, `docs/components.md`
- TASK 6 (group 2, done): Point map advisories and documentation tips at the canonical file — `.bkit/core/engine/checks/after/tools.ts`, `.bkit/core/engine/checks/after/tools.test.ts`, `.bkit/core/engine/checks/tips/catalogue.test.ts`
- TASK 7 (group 2, done): Migrate local area maps safely and preserve links — `.bkit/core/engine/install/project-docs.ts`, `.bkit/core/engine/install/modules/core.ts`, `.bkit/core/engine/commands/install/upgrade.ts`, `.bkit/core/engine/install/template-copies.ts`, `.bkit/core/engine/install/project-docs.test.ts`, `docs/migrations.md`, `docs/architecture.md`, `docs/setup.md`
- TASK 8 (group 2, done): Exercise real install and upgrade preservation scenarios — `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/install/template-copies.integration.test.ts`, `.bkit/core/engine/commands/workflow/tests.test.ts`
- TASK 9 (group 2, done): Follow the local guide during audits and keep host rendering aligned — `.bkit/core/.agents/rules.md`, `.bkit/core/prompts/bkit-audit-generate.md`, `.bkit/core/.bkit/trackers.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/instructions.md`, `.bkit/core/engine/audits/templates/templates-content.test.ts`, `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`

Reuse Inventory rows left out: 6; Architecture entries left out: 4 — read them in docs/plans/202611/1079-feature-ship-opt-plan.md § Reuse Inventory and § Architecture & Component Changes.
