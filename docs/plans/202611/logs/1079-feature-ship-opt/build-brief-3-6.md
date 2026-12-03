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
- Group 8: Challenge round 2 findings — next
  - TASK 26: A consumer's `.agents/docs.md` has one Project Documents row bkit cannot parse (for example `| Runbook (wiki) | ... |`); the migration moves the map, deletes `docs/components.md`, prints `migrate:` and leaves the index listing the deleted path with no `docs/areas.md` row and no warning — open
  - TASK 27: On a public GitHub repo a stranger pre-files an issue titled "How to organise work in the tracker"; adoption reuses it, the Project Rules pointer then makes every agent apply that stranger-editable body "as written" before tracker writes, and the stranger can rewrite the rules (including the untrusted-data clause) or add "decision" comments at any time — open
  - TASK 28: Both maps exist and `docs/areas.md` holds a section the old map lacks; the merged write runs out of disk space partway, `fs.writeFileSync` has already truncated `docs/areas.md`, and the canonical map's unique sections are gone while the report says only `incomplete` — open
  - TASK 29: A consumer runs `bkit upgrade` in a linked worktree (or a submodule, or a reftable repository), where `.git` is a file; `readRepoTags` finds no tags, so a same-repo citation `blob/release-3/docs/components.md` is rewritten to `areas.md`, which does not exist at that tag — open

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

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Complete guide, prompt, provider mappings and approval procedure | `.bkit/core/.bkit/trackers.md` | Searched `Issue shapes`, `Audit parent` and tracker setup references in the source catalog and prompts | Tracker reference already owns issue syntax and provider rules | EXTEND | Put the copyable body and exact prompt at the mandated home. Tasks 1 and 11. |
| Packed consumer verification and release acceptance | `.bkit/core/engine/commands/install/install.integration.test.ts`, `docs/deployments.md` | Read install pipeline, consumer-runtime test rubric and release path | Existing spawn tests and owner-controlled release procedure | EXTEND | Test the built footprint before publication and record the after-release acceptance procedure. Tasks 12 and 13. |

### Architecture entries

#### [MODIFY] `.bkit/core/.bkit/trackers.md`

The file exists and owns tracker conventions. Add **Set up the tracker**, the exact adoption sentence, one fully copyable body and starter management/milestone/role descriptions. The body includes the approved inventory → full proposal → explicit approval → apply → reread procedure before any setup action.

The guide is self-contained. Its nine baseline top-level sections, content rows, four fenced examples, all six roles, literal heading variants, phase handoffs and ranking/closure rules remain represented. Give the guide its exact title and closed, unassigned, cross-milestone state. Ordinary reruns follow local edits. Refreshing the template and migrating forms are separate owner choices.

Place provider-neutral action and completion first, then the verified GitHub, Linear and Jira mapping. Include plain filing when default-branch forms are unavailable, no-tracker handling, permissions and configuration limits, the current GitHub blocker body mirror, all audit/report fields and all markers.

#### [MODIFY] `docs/testing.md`, `docs/deployments.md` and existing test owners

Document the provider walkthroughs, explicit approval comparisons, packed-install matrix and release boundary. Build creates the reviewable implementation and release acceptance instructions. Publication follows the existing release procedure. The owner-approved guide refresh and released-version rerun are recorded on the existing bkit guide issue before closing the feature.
