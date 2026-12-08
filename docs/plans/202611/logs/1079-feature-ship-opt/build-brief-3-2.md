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
  - TASK 10: Apply six-role ranking and readiness rules in tracker reviews — done
  - TASK 11: Verify the provider walkthroughs and current adapter contracts — done
  - TASK 12: Build the package and verify the installed footprint — done
  - TASK 13: Prepare the released-version acceptance handoff and hold live execution for release — open
  - TASK 16: Correct the guide to the checked provider documentation and record the check — open
- Group 4: Planned tests the build took over — next
  - TASK 14: Take over `updates in-tree map links and registers one canonical index row` from TASK 7 — open
  - TASK 15: Take over `rejects symlink escape unreadable and concurrently changed migration inputs` from TASK 7 — open

## The work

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

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Complete guide, prompt, provider mappings and approval procedure | `.bkit/core/.bkit/trackers.md` | Searched `Issue shapes`, `Audit parent` and tracker setup references in the source catalog and prompts | Tracker reference already owns issue syntax and provider rules | EXTEND | Put the copyable body and exact prompt at the mandated home. Tasks 1 and 11. |
| Guide and form contract checks | `.bkit/core/engine/audits/templates/templates-content.test.ts` | Read existing YAML parsing and content assertions | Existing shipped-template content test owner | EXTEND | Parse substantive guide/form contracts, examples and provider walkthroughs. Tasks 1, 2, 9, 10 and 11. |
| Provider field and blocker verification | `.bkit/core/engine/commands/workflow/tracker.ts`, `.bkit/core/engine/commands/workflow/tracker.test.ts`, `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`, `.bkit/core/engine/audits/templates/templates-content.test.ts` | Read `writeLabels`, `readBlockers`, existing Linear/Jira direction and state assertions, exact fallback tests and `blockedByVerb`'s emitted count contract. Current official provider documents remain the mapping source. | Current tracker adapters, CLI fixtures and content-contract checks | EXTEND | Task 11 adds the missing self-contained walkthrough contract to the existing content-test owner and records existing adapter checks as preservation evidence. Modify the runtime owner only when a concrete required mapping gap has a new failing test at its real local boundary. Preserve the adapter's callers and CLI success-plus-count contract. |
| Packed consumer verification and release acceptance | `.bkit/core/engine/commands/install/install.integration.test.ts`, `docs/deployments.md` | Read install pipeline, consumer-runtime test rubric and release path | Existing spawn tests and owner-controlled release procedure | EXTEND | Test the built footprint before publication and record the after-release acceptance procedure. Tasks 12 and 13. |

Reuse Inventory rows left out: 0; Architecture entries left out: 2 — read them in docs/plans/202611/1079-feature-ship-opt-plan.md § Reuse Inventory and § Architecture & Component Changes.
