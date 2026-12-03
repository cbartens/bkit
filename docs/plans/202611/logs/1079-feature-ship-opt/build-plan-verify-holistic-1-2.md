Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: Group 1: 1, 2, 3, 4. Group 2: 5, 6, 7, 8, 9. Group 3: 10, 11, 12, 16. Group 4: 14, 15. Group 5: 17, 18, 19, 20, 21. Group 6: 22, 23. Group 7: 24, 25
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7 (the plan has 7 groups).

## Integration Gaps

1. The release note and the code disagree about which old maps move:

- `CHANGELOG.md`:18, the Upgrade Notes bullet Task 12 wrote in group 3, says `bkit upgrade` "moves `docs/components.md` to `docs/areas.md`" with no condition. Task 20 in group 5 narrowed the migration to a legacy bkit map: the first heading is `# Components` and the file holds "A purpose-based view of what the repository does". Any other `docs/components.md` is left in place, and one `left alone` note is printed. `docs/migrations.md`:48 and `docs/architecture.md`:95 already state the narrower rule. Only the changelog bullet is out of date. Closing it needs no new choice, because the owner set the rule in `build-decision-1-5.md` Q1 = B.

Checked with no gap found:

- The migration is wired into both entry points: `syncAreaMap` is called in `.bkit/core/engine/install/modules/core.ts`:2049 and `.bkit/core/engine/commands/install/upgrade.ts`:1042. The built copies make the same calls (`dist/install/modules/core.js`:1839, `dist/commands/install/upgrade.js`:769).
- `dist/install/project-docs.js` carries every group 5 change: `isLegacyAreaMap`, `oldIntroProse`/`carryOldProse`, the `<a id="components"></a>` filter, `readRepoTags`, `report.leftAlone` and `buildUpdatedAreaIndex(index, oldMapLeftAlone)`. It also keeps the group 2/3 remediation code (`readOriginSlug`, `report.skipped`). Commits `1dc137bb9` and `1d4c9c9f7` each changed the source and `dist/` together. This verifier did not rebuild `dist/` to compare it byte for byte.
- The owner's legacy-map rule (Task 20) accepts the maps that earlier groups and releases produced. The released starter `.bkit/templates/docs/components.md` (at merge base `c177c65f7`) puts only `>` quote lines before its first heading, `# Components`, and holds the purpose line. bkit's own old `docs/components.md` opens with `# Components` and holds the purpose line. `isLegacyAreaMap` strips the managed wrapper first, so older wrapped copies also qualify. Consumers who copied a bkit starter therefore still migrate.
- Group 5 fixture changes and the takeover tasks fit together. Tasks 22-25 (groups 6-7) only rewrote old-map fixtures so they meet Task 20's rule, and each still passes under its planned name (see the group 6 and 7 reports).
- The guide (Task 1) and the untrusted-data rule (Task 21) appear in both the source `.bkit/core/.bkit/trackers.md` and the rendered `.bkit/trackers.md`:48. `pnpm bkit check` exits 0 and leaves the working tree unchanged.
- Shared wording and word ceilings agree across groups. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0. `pnpm bkit:text:ceiling check` reports `ok — prompts 79598, workflows 56692`.
- `pnpm exec tsc --noEmit` exits 0.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: PASS over the 4 groups the plan had then. The challenge round (`build-challenge-1.md`, decision `build-decision-1-5.md`) then added groups 5-7.
- Group 1: `build-plan-verify-1-1.md` (CONCERNS), `-1-2.md` and `-1-3.md` (PASS).
- Group 2: `build-plan-verify-2-1.md` (CONCERNS, two Task 7 gaps), remediated in `build-plan-gaps-remediate-2-1-log.md`. No later group 2 verify report exists.
- Group 3: `build-plan-verify-3-1.md` to `-3-6.md`, with `build-plan-gaps-remediate-3-*-log.md` and decisions `build-decision-1-2.md` to `-1-4.md`.
- Group 4: `build-plan-verify-4-1.md` (PASS).
- Group 5: `build-plan-verify-5-1.md` (CONCERNS, Task 20 index row), then `-5-2.md` and `-5-3.md` (PASS), with `build-plan-gaps-remediate-5-1-log.md`, `-5-2-log.md` and retry decision `build-decision-1-6.md`.
- Group 6: `build-plan-verify-6-1.md` (PASS). Group 7: `build-plan-verify-7-1.md` (PASS).

## Notes

- **Task 7 re-checked directly, because group 2 has no PASS report.** Both gaps from `build-plan-verify-2-1.md` are closed in the code. `rewriteMapHref` limits the rewrite to the checkout's own repository (`readOriginSlug`, `project-docs.ts`:997, used at :1278). Markdown files that are skipped as symlinked, non-regular or unreadable go into `report.skipped` with a console warning (`project-docs.ts`:1291-1297). Its eight planned tests pass, including the ones later owned by Tasks 14, 15, 20, 22 and 23. Task 7 is satisfied.
- **Task 13 is BLOCKED (held for release), not a gap.** Owner decision `1079-gate1-human-confirmations-approved` (a `docs/decisions.jsonl` row) holds it, and `build-plan-tasks-3-log.md` logs `HELD`/`BLOCKED — TASK 13`. Its deliverables are absent by design: the `Released acceptance procedure` in `docs/deployments.md` and the approval-comparison additions to the guide. The same applies to the `docs/deployments.md` Documentation Updates row and the three Task 13 `@live (golden)` Derived Test Matrix rows. Task 13 is left off the `Tasks` line, and its plan box stays unticked.
- **Test runs by this verifier, all passing** (load average 2.73 before the runs):
  - `project-docs.test.ts` and `templates-content.test.ts`: 2 files, 194 tests.
  - `upgrade.integration.test.ts`, `install.integration.test.ts` and `template-copies.integration.test.ts`: 3 files, 185 tests, 109.99s.
  - `template-path-refs.test.ts`, `dogfood-templates.test.ts`, `checks/after/tools.test.ts`, `checks/before/repo.test.ts`, `checks/before/index.test.ts`, `checks/tips/catalogue.test.ts`, `catalog-parity.test.ts`, `install/template-copies.test.ts` and `shipped-docs-refs.test.ts`: 9 files, 680 tests.
  - `workflow/tracker.test.ts`, `workflow/tracker.integration.test.ts` and `tools/instructions.test.ts`: 3 files, 250 tests.
- **Planned test names.** The plan names 61 distinct file-and-title pairs. Every title is present in its named file (`grep -F`, checked against a known hit and a known miss), and every one of those files passed above.
- **Derived Test Matrix.** Every row except the three held Task 13 `@live (golden)` rows maps to a passing test in a task's `DONE WHEN` or `TEST FIRST`.
- **Decision records.** `bkit decisions answers` reads `build-decision-1-5.md` Q1 as `by: owner`, `assumed: false`, fix task 20, and this verifier judged Task 20 against that rule. For `build-decision-1-6.md` Q1 (Try again) the engine reports `by: headless`, "applied without asking (LOCAL)", even though the file holds a relayed owner line. It is a retry, not an acceptance, and it covers no gap. `build-decision-1-1.md` to `-1-4.md` cover no gap in this pass.
- **No test-first audit report was supplied to this holistic pass.** The group reports record `Gaps: 0` and `Loosened: none` for their audits, and this pass logs no `test-loosened`.
- **Observations, not gaps (LOW challenge findings the build already deferred):**
  - Deferral `1079-feature-ship-opt-challenge-low-bkit-core-engine-install-project-docs-ts-909`: in the both-maps merge, `reconcileBothMaps` (`project-docs.ts`:870-956) adds no `<a id="components"></a>` alias, so a rewritten `areas.md#components` link has no matching fragment. The link still opens the canonical map, and `#components` named the old map's own title. This verifier therefore judges Task 7's "resolving meaningful links" as met, and does not rest that judgement on the deferral row.
  - The other four LOW deferrals from the same round also stay deferred: CRLF guide-change detection, mixed line endings, the tracker prompt's lost Done guards, and quadratic bracket scanning.
- **Observations already raised by earlier reports, not gaps:** `bkit install --dry-run` previews no area-map changes (`core.ts`:2048), and `AreaMapMigrationOptions` exposes test-only seams on the production API.
- **Plan checkboxes:** every task except Task 13 is ticked `[x]`. The Gate 2-4 and Verification Plan boxes are advisory and remain unticked.

## Identified Gaps Log

INTEGRATION: `CHANGELOG.md`:18 (Task 12, group 3) still says `bkit upgrade` "moves `docs/components.md` to `docs/areas.md`" for every consumer, but Task 20 (group 5, owner decision `build-decision-1-5.md` Q1 = B) now moves it only when its first heading is `# Components` and it holds the line "A purpose-based view of what the repository does"; any other `docs/components.md` is left in place with a `left alone` note. Add that condition and the left-alone outcome to the Upgrade Notes bullet so the release note matches `docs/migrations.md` and the code — Fixable: true
