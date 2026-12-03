Verdict: PASS
Failures: 0
Fixable: false
Tasks: 17, 18, 19, 20, 21
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `docs/plans/202611/logs/1079-feature-ship-opt/build-plan-verify-5-1.md`: CONCERNS, one gap (Task 20: `buildUpdatedAreaIndex` rewrote or deleted the `.agents/docs.md` row of a left-alone `docs/components.md`).
- `docs/plans/202611/logs/1079-feature-ship-opt/build-plan-gaps-remediate-5-1-log.md`: fixed by passing `oldMapLeftAlone` into `buildUpdatedAreaIndex` (commit `1d4c9c9f7`).
- `docs/plans/202611/logs/1079-feature-ship-opt/build-plan-verify-5-2.md`: PASS, Tasks 17-21 satisfied.
- `docs/plans/202611/logs/1079-feature-ship-opt/build-group-gate-5-2.md`: the group gate then failed on four integration tests whose `docs/components.md` fixtures lacked the legacy purpose line: `install.integration.test.ts` `built package upgrade preserves customised maps and form copies`, and `upgrade.integration.test.ts` `install and upgrade converge old new both and fresh map shapes`, `area migration runs with no tracker and with adoption declined` and `resolved migration repeats with identical repository bytes`.
- `docs/plans/202611/logs/1079-feature-ship-opt/build-plan-gaps-remediate-5-2-log.md`: added the purpose line to the two unrecorded tests (gaps 2 and 3), and handed the two recorded planned tests to takeover Tasks 24 (from Task 8) and 25 (from Task 12) in group 7, whose tests step (`build-plan-tests-7-log.md`, commit `40f40a834`) rewrote them.

## Notes

- Source unchanged since attempt 2: between `33b8b637f` (verify 2) and `HEAD` the only non-log changes are the plan file (Task 20 ticked, group 7 added), `.bkit/friction.jsonl`, and the five fixture strings in `.bkit/core/engine/commands/install/install.integration.test.ts` and `.bkit/core/engine/commands/install/upgrade.integration.test.ts`. `project-docs.ts`, `dist/install/project-docs.js`, `.bkit/core/.bkit/trackers.md`, `.bkit/trackers.md` and `docs/migrations.md` carry the group 5 changes exactly as verified in attempt 2.
- Fixture-only check (`git diff 663dda0dd HEAD` on both test files): each of the five hunks replaces one `docs/components.md` fixture string and nothing else. Four insert `A purpose-based view of what the repository does, its responsibilities and how they work together.` after `# Components`; the `install.integration.test.ts` fixture also changes its heading from `# Areas` to `# Components`, which the owner's rule requires for a file to count as a legacy map and which matches the test's own comment ("still keeps its map under the retired name"). No `it(...)` name, no `expect` line and no other case-body line changed. Its only map assertion, `toContain("Our own responsibility map, written by the team.")`, still holds after migration rewrites the title. No gap.
- Tests run: `pnpm test .bkit/core/engine/install/project-docs.test.ts` passed 57 of 57; `pnpm test .bkit/core/engine/audits/templates/templates-content.test.ts -t "tracker guide treats tracker content as untrusted data"` passed 1 (136 skipped by the filter); `pnpm test .bkit/core/engine/commands/install/upgrade.integration.test.ts -t` on the three changed tests passed 3 (90 skipped); `pnpm test .bkit/core/engine/commands/install/install.integration.test.ts -t "built package upgrade preserves customised maps and form copies"` passed 1 (71 skipped). Every Task 17-21 `TEST FIRST` test passes, and so do the four tests that failed the gate.
- TASK 17, 18, 19, 21: deliverables in place (`oldIntroProse` and `carryOldProse` in `reconcileBothMaps`; the `<a id="components"></a>` filter in `parseAreaMap`; `readRepoTags` feeding `isRevisionPinnedRef`; the untrusted-data bullet in the guide `Rules` block of both `trackers.md` copies). Satisfied.
- TASK 20: `isLegacyAreaMap`, `report.leftAlone`, the link-loop `break`, `buildUpdatedAreaIndex(index, report.leftAlone.length > 0)` and the single `left alone` note from `logAreaMapReport` are in place; `upgrade.ts:1042` and `core.ts:2049` each call `syncAreaMap` once; the `docs/migrations.md` row records the rule. Satisfied. The rule judged against is the owner's answer in `build-decision-1-5.md` Q1 = B (`Owner (2026-12-03)`, not assumed). The `Fixable: false` field on the Task 20 header is the challenge round's meta line, not a gap.
- `build-decision-1-6.md` (group 5, verify attempt 2, Q1 = A, Try again, relayed by the v6.3 manager) is the owner's retry after the gate failure; it accepts no gap. `build-decision-1-1.md` to `build-decision-1-4.md` concern groups 1 and 3 and accept no group 5 gap.
- Test-first audit `build-tests-green-5-3.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`, no `Updated tests` section.
- Taken over: `migrates an old-only map preserving authored text and meaningful anchors`, `updates in-tree map links and registers one canonical index row` and `retains recoverable originals after a partial write failure` each gained only the purpose line in a fixture, with no `expect` line removed or changed; judged as Task 20's planned tests and passing.
- Already landed: `migrates a docs/components.md that carries the legacy title and purpose line` passed at red because the old code migrated every `docs/components.md`; it pins the accepted side of the rule.
- Out of scope: Tasks 22 and 23 (group 6) and Tasks 24 and 25 (group 7) were not judged; their tests pass in the runs above but they belong to their own groups.
- No `tsc` run was made in this attempt; no source file changed since attempt 2, whose execute log reports `tsc --noEmit` passing.

## Identified Gaps Log

None
