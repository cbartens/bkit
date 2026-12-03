Verdict: CONCERNS
Failures: 5
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Task 13 is held, not verified: decision `1079-gate1-human-confirmations-approved` (`docs/decisions.jsonl` line 863, owner-confirmed, not assumed) builds Tasks 1-12 locally and holds Task 13 for owner-led release. It is not judged and logs no gap.
- Checks run by this verifier, all passing: `.bkit/core/engine/audits/templates/templates-content.test.ts` 134/134 (the four Task 10 and four Task 11 TEST FIRST tests included); `.bkit/core/engine/commands/workflow/tracker.test.ts` plus `tracker.integration.test.ts` 135/135 (adapter preservation; no runtime change in `tracker.ts`); `.bkit/core/engine/commands/install/install.integration.test.ts` 72/72 (the three Task 12 built-package tests included); `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports no change; `pnpm bkit check` exit 0. `dist/` was last built in c5ec3ad97 and no engine source changed after it.
- DONE WHEN status: Task 10 and Task 12 DONE WHEN conditions hold in the codebase; Task 11's "verified against official provider documentation" has no evidence. All three stay off `Tasks` because UPDATE-field work is missing (gap log).
- Test-first audit (`build-tests-green-3-1.md`): Enforced true, 0 gaps, 0 unproven, no Taken over or Updated tests section. Already landed: the three Task 12 tests (`built package installs the guide canonical map and three renamed form starters`, `built package upgrade preserves customised maps and form copies`, `built package reinstall preserves host tracker and guide choices`), accepted by the tests step because groups 1 and 2 already ship the guide, `docs/areas.md` migration and three forms, and `dist/cli.js` reads the same source templates.
- The existing test `every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md` now exempts `docs/areas.md` from the no-template-written assertion and adds stronger checks (byte-equal to the starter and to `.bkit/templates/docs/areas.md`). This follows the plan's rule that install establishes the canonical area path; no gap.
- Word-ceiling cuts in `.bkit/core/prompts/bkit-utility-update-tracker.md` removed the per-provider `NEVER the option named Done` / `NEVER a status of category done` lines and the `, not written` suffixes. The write limits survive: the contract line `NEVER set a done state.` (line 61), Linear's `NEVER a state of type completed|canceled|duplicate`, and the `## Proposed` output section ("reason not written"). No gap.
- Task 12 "packed package inputs": the tests run the in-repo `dist/cli.js`, not a packed tarball. `package.json` `files` ships all of `.bkit/core`, `.bkit/shared` and `.bkit/templates`, so the payload resolved is the same; no gap logged.
- Open by the build's own log: `build-plan-tasks-3-log.md` notes `bkit:text:ceiling` sits at exactly the ceiling (79598). Closing the Task 10 gaps may need offsetting cuts.
- No `docs/observability.md` duty applies: group 3 adds no runtime error paths.

## Identified Gaps Log

Gaps: 5
TASK 10: `.bkit/core/docs/templates/bkit-audit-issues.md` adds only leaf-only sizing, readiness exemptions and feature-wide phase; the UPDATE's six-role ranking (guide `.bkit/core/.bkit/trackers.md` § Rank and close issues: Area by core-delivery dependency, Audit by domain risk, Feature within its milestone, Management no priority), guide-aligned parent/milestone checks (Feature under one Area with one delivery milestone, children in the same milestone, findings under their delivery Feature, not the audit) and closure judgments (Feature closes only when every child is closed and acceptance holds; standing records stay open) have no text; `Ranking Rules` Rule 1 and Step 4 Links are unchanged — Fixable: true
TASK 10: `.bkit/core/.bkit/prompts.md` not updated (UPDATE field and Documentation Updates row "Keep changed audit and tracker prompt scopes indexed"): the `bkit-utility-update-tracker` row (line 437, "type label plus exactly one `next:*` when no workflow label ... priority and size") and the `bkit-audit-issues` row (line 413, "Size + priority per open tracker issue") still describe the old scope, without the standing `area`/`audit`/`manage`/guide `next:*` exemption, leaf-only Task/Bug sizing or feature-wide phase evidence — Fixable: true
TASK 11: the Linear and Jira walkthroughs in `.bkit/core/.bkit/trackers.md` (§ Linear walkthrough: filing to closure, § Jira walkthrough: filing to closure) never route readiness labels; the UPDATE requires them aligned with the tightened `next:build` default and reserved `next:plan` routing (which `next:*` the feature, the blocked child task and the finding get, and that standing Area/Audit records take none) — Fixable: true
TASK 11: no record that the provider mappings and all 25 baseline source links were rechecked against current official provider documentation, and no record of intentional released differences (UPDATE field; DONE WHEN "verified against official provider documentation"); `.bkit/core/.bkit/trackers.md` has 27 unique external links and no verification or differences note, and `build-plan-tasks-3-log.md` records only test counts — Fixable: true
TASK 12: `CHANGELOG.md` `## [Unreleased]` has only `### Added`; the UPDATE asks for "explicit upgrade notes", and earlier releases carry them under `### Upgrade Notes`. Missing: the `docs/components.md` -> `docs/areas.md` map migration (and conflict recovery pointer), the renamed form starters `bkit-idea.yml`/`bkit-change.yml` -> `bkit-feature.yml`/`bkit-task.yml` with the re-copy step for adopted forms, and the Task-form cap advisory transition — Fixable: true
