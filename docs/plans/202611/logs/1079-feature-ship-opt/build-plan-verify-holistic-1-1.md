Verdict: PASS
Failures: 0
Fixable: false
Tasks: Group 1: 1, 2, 3, 4. Group 2: 5, 6, 7, 8, 9. Group 3: 10, 11, 12, 16. Group 4: 14, 15
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (the plan has 4 groups).

## Integration Gaps

0. No integration gap found. Checked:

- Area-map migration (group 2, Task 7) is wired into both entry points (`syncAreaMap` in `.bkit/core/engine/install/modules/core.ts`:2049 and `.bkit/core/engine/commands/install/upgrade.ts`:1042). The built `dist/install/project-docs.js` carries the later link-scope and `skipped` fixes (group 3 remediation, owned by Tasks 14 and 15 in group 4).
- Old paths appear only where they should: the migration source and its tests, `docs/migrations.md`, the legacy-form advisory, template-copy notices and tests. `docs/components.md` and the two old starter forms are gone from `.bkit/templates/`, and the three starters `bkit-feature.yml`, `bkit-task.yml` and `bkit-bug.yml` remain. The Task-form cap advisory (Task 3) reads both new and legacy paths.
- The guide (`Set up the tracker`) exists in both the source `.bkit/core/.bkit/trackers.md` and the rendered `.bkit/trackers.md`. The rendered mirrors match their sources: `pnpm bkit check` exits 0.
- Shared wording and word ceilings agree across groups: `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0, and `pnpm bkit:text:ceiling check` reports `ok — prompts 79598, workflows 56692`.
- Task 12's built-package install tests (group 3) pass against the area map, guide and forms that groups 1 and 2 ship.

## Previously Attempted

- Group 1: `build-plan-verify-1-1.md` (CONCERNS), `-1-2.md` (PASS), `-1-3.md` (PASS, Tasks 1-4).
- Group 2: `build-plan-verify-2-1.md` (CONCERNS, Tasks 5, 6, 8, 9; two Task 7 gaps), remediated in `build-plan-gaps-remediate-2-1-log.md`.
- Group 3: `build-plan-verify-3-1.md` to `-3-6.md` (the last three PASS, Tasks 10, 11, 12, 16), with `build-plan-gaps-remediate-3-*-log.md` and decision records `build-decision-1-2.md` to `-1-4.md`.
- Group 4: `build-plan-verify-4-1.md` (PASS, Tasks 14, 15).
- No earlier holistic attempt.

## Notes

- **Group 2 has no PASS group verify report.** The only group 2 report is `build-plan-verify-2-1.md` (CONCERNS), and no later group 2 verify exists. This verifier re-judged Task 7 directly. Both gaps from that report are closed in the code: `rewriteMapHref` limits the rewrite to the checkout's own repository (`remote.origin.url` lookup, `project-docs.ts`:929), and skipped symlinked or unreadable Markdown files go into `report.skipped` with a console warning. Both are covered by the `updates in-tree map links and registers one canonical index row` and `rejects symlink escape unreadable and concurrently changed migration inputs` tests, which pass, and the same fixes sit in `dist/install/project-docs.js`. Task 7 is satisfied.
- **Test runs by this verifier, all passing:**
  - Unit files (10 files, 557 tests): `project-docs.test.ts`, `templates-content.test.ts`, `dogfood-templates.test.ts`, `template-path-refs.test.ts`, `checks/before/repo.test.ts`, `checks/before/index.test.ts`, `checks/after/tools.test.ts`, `checks/tips/catalogue.test.ts`, `catalog-parity.test.ts`, `template-copies.test.ts`.
  - Integration files (5 files, 320 tests): `upgrade.integration.test.ts`, `template-copies.integration.test.ts`, `install.integration.test.ts`, `tracker.test.ts`, `tracker.integration.test.ts`.
  - `pnpm bkit check` exit 0, `pnpm bkit:text:ceiling check` ok, instructions report exit 0.
- **Task 13 is held, not a gap.** The row `1079-gate1-human-confirmations-approved` in `docs/decisions.jsonl` is ACTIVE and says Tasks 1-12 build locally while Task 13 waits for the owner-led release. `build-plan-tasks-3-log.md` logs `BLOCKED — TASK 13 ... held for release`. Its deliverables (the `Released acceptance procedure` text in `docs/deployments.md`, and the approval-comparison additions to the guide) are therefore absent, and the matching Documentation Updates row for `docs/deployments.md` belongs to that held task. The three `@live (golden)` Derived Test Matrix rows for Task 13 are held with it. Task 13 is left off the `Tasks` line. The decision is a ledger row, not a decision file, so `bkit decisions answers` and its `assumed` flag do not apply.
- **Task 11 provider-documentation check** rests on the manager-run record `build-task11-docs-check.md` (decision `build-decision-1-3.md`, owner answer: fix now). This verifier fetched no provider page and makes no provider-documentation claim of its own.
- **Group 4 takeover:** Tasks 14 and 15 take over two Task 7 tests. Their code landed in group 3's remediation (`b8e3dd389`), and both tests pass in `project-docs.test.ts` (48/48 across the file). No planned test was loosened (`Loosened: none` in every group report).
- **Derived Test Matrix:** every row except the three Task 13 `@live (golden)` rows maps to a passing test in a task's `DONE WHEN`.
- **Plan checkboxes:** the plan file still shows Tasks 2, 5 and 7 unticked although this and the group reports judge them satisfied. The workflow ticks the plan; this verifier did not edit it.
- **Observations, not gaps:** `bkit install --dry-run` prints no area-map preview (`runCoreModule` runs `syncAreaMap` only when not a dry run, `core.ts`:2048; upgrade does preview). `AreaMapMigrationOptions` exposes test-only seams (`onAfterRead`, `failAtStep`) on the production API. Both were noted in `build-plan-verify-2-1.md`.

## Identified Gaps Log

None
