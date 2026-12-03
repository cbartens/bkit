Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4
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

- `docs/plans/202611/logs/1079-feature-ship-opt/build-plan-verify-1-1.md` — Attempt 1 (`CONCERNS`, `Failures: 2`, `Fixable: true`, `Tasks: 1, 2, 3`), remediated in `docs/plans/202611/logs/1079-feature-ship-opt/build-plan-gaps-remediate-1-1-log.md`.

## Notes

- **Tasks 1, 2, 3 satisfied:** Confirmed in attempt 1 (`build-plan-verify-1-1.md`) and unchanged in `build-diff-1-2.md`; all 13 planned tests remain `red` → `passed` in `build-tests-green-1-2.md`. The minor prose fence note from attempt 1 in `.bkit/core/.bkit/trackers.md` (and mirrored `.bkit/trackers.md`) is now aligned to four backticks (` ````markdown `).
- **Task 2 `delete-still-referenced` (no gap):** Both `Fixable: null` hits in `build-tests-green-1-2.md` for deleted starters `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml` and `bkit-change.yml` reference distinct things (consumer-owned legacy `.github/ISSUE_TEMPLATE/bkit-{idea,change}.yml` copies in migration docs, dual-path cap checks, upgrade rename notices, pre-release adopted copies in `dogfood-templates.test.ts` and `tests.test.ts`, historical `CHANGELOG.md`, and unrelated `"bkit-changelog-..."` tmp dirs). Zero references remain to the deleted `.bkit/templates/` starters.
- **Task 4 satisfied:** All 4 planned tests (`upgrade.integration.test.ts` × 2, `template-copies.test.ts` × 2) went `red` → `passed` in `build-tests-green-1-2.md` (`17/17` Group 1 planned tests green, `0 unproven`, `0 changed`, `0 loosened`). Verified in `build-diff-1-2.md`: `core.ts` and `upgrade.ts` display the exact `TRACKER_ADOPTION_PROMPT` only when `!dryRun` and a tracker is connected (`!== "none"`); `upgrade.ts` checks `detectEmbeddedGuideTemplateChanged` before `renderManagedOutputs` replaces `.bkit/trackers.md`; `template-copies.ts` reports embedded guide updates and renamed starters (`bkit-idea.yml` → `bkit-feature.yml`, `bkit-change.yml` → `bkit-task.yml`) without modifying local copies; `README.md` and `install.md` (plus mirrors and compiled `dist/*.js`) are updated; and `makeGhSpy()` in `upgrade.integration.test.ts` sits outside both `it(...)` blocks and excludes only the pre-existing read-only `"api repos/{owner}/{repo}/branches/main/protection"` advisory probe while still catching any remote tracker setup or write `gh` call.

## Identified Gaps Log

None
