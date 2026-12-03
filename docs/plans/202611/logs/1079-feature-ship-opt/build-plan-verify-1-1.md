Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Tasks 1, 2, 3 satisfied:** All 13 planned tests for Tasks 1–3 went red → passed in `build-tests-green-1-1.md`, and every `DONE WHEN` deliverable matches `build-diff-1-1.md` (`partial: false`), including the self-contained `How to organise work in the tracker` guide with exact `block-beta` diagram and plain-text alternative in `.bkit/core/.bkit/trackers.md`, narrow diagram exception in `.bkit/core/.bkit/authoring.md`, renamed `bkit-feature.yml` / `bkit-task.yml` and updated `bkit-bug.yml` starters with `dogfood-templates.test.ts` `copyAs` retention, and dual-path `detectTaskCapFormStale` support in `.bkit/core/engine/checks/before/repo.ts`.
- **Task 2 `delete-still-referenced` (no gap):** Both `Fixable: null` hits for deleted starters `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml` and `bkit-change.yml` reference distinct things — consumer-owned legacy `.github/ISSUE_TEMPLATE/bkit-{idea,change}.yml` copies in migration docs (`templates.md`, `trackers.md`, `workflows.md`), legacy cap transition checks (`repo.ts`, `repo.test.ts`, `index.test.ts`), upgrade rename notices (`template-copies.ts`, `template-copies.test.ts`, `upgrade.integration.test.ts`), this repo's own pre-release adopted forms (`dogfood-templates.test.ts` `copyAs` + negative assertions, `tests.test.ts`), historical `CHANGELOG.md`, and unrelated `"bkit-changelog-..."` tmp dir prefixes in `checks/after/index.test.ts`. Zero references remain to the deleted `.bkit/templates/` starters.
- **Task 4 not satisfied (2 `not-green` gaps, `Fixable: true` stands per test-first audit):** Core implementation (`core.ts`, `upgrade.ts`, `template-copies.ts`, `README.md`, `install.md`) is in place and both `template-copies.test.ts` tests pass, but both `upgrade.integration.test.ts` tests fail on `expect(spy.calls()).toEqual([])` because the existing read-only `gh api repos/{owner}/{repo}/branches/main/protection` advisory probe in `.bkit/core/engine/checks/after/github.ts` (`detectMainBranchProtection`, called unconditionally from `checks/after/index.ts:377` even in a repo with no remote) hits the `gh` spy twice (once on install, once on upgrade). No tracker setup or adoption writes occurred. Per Step 8, the engine's `Fixable: true` stands for both `not-green` gaps.
- **Minor non-blocking observation:** `.bkit/core/.bkit/trackers.md` prose above the copyable guide mentions `` `~~~~markdown` `` while the fence itself uses four backticks (````markdown); both readers parse it and the line sits outside the copied issue body.

## Identified Gaps Log

TASK 4: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `connected install and upgrade offer the exact tracker adoption sentence` — not-green — Fixable: true
TASK 4: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `disconnected install and upgrade expose the self-contained guide without tracker setup calls` — not-green — Fixable: true
