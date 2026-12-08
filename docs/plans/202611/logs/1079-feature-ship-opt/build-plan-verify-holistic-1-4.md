Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

8 of 8 (the plan has 8 groups).

## Integration Gaps

0. Group 8 (tasks 26-30) was checked against groups 1-7, and nothing fails to work together:

- **Task 20 legacy-map rule (group 5) with Task 26 (group 8).** `buildUpdatedAreaIndex` (`.bkit/core/engine/install/project-docs.ts`:1144-1206) still takes `oldMapLeftAlone`. A left-alone `docs/components.md` never counts as an index row to rewrite (:1149). The new unparsed-row guard (:1151) applies only when no old row is being rewritten. When a non-legacy file is left alone, `syncAreaMap` still skips link rewrites (:1305), and the index gets either one inserted `docs/areas.md` row or the new warning (:1361-1368). That matches the `docs/migrations.md`:48 wording "any other `docs/components.md` stays untouched and unregistered".
- **Group 8 test fixtures still meet Task 20's rule.** Every new old-map fixture carries `# Components` plus `LEGACY_PURPOSE_LINE` and asserts `outcome: "migrated"`. This covers the Task 26, 29 and 19 tests in `project-docs.test.ts`:1419-1568 and both Task 28 tests in `project-docs.atomic.test.ts`:69/:88. So the tag-citation and atomic-write tests run the migration path, not the left-alone shortcut.
- **Task 28 atomic writes (group 8) with Task 7/15/18 safety (group 2/5).** `writeFileAtomic` (:958-970) replaces the three overwrites (:1434, :1452, :1475). The hash re-check (:1395-1428) and the `failAtStep` seams sit outside it unchanged. The temp name ends `.tmp`, so `listConsumerMarkdownFiles` never picks it up as a Markdown input.
- **Task 29 tag listing (group 8) with Task 19 (group 5).** `readRepoTags` (:972) tries `git for-each-ref` first and falls back to the loose and packed ref reads. Task 19's fake-`.git` fixture and Task 29's real `git worktree add` fixture both pass.
- **Docs wording across groups.** The `docs/migrations.md`:48 row and the `CHANGELOG.md`:18 Upgrade Notes line now give the same warning condition: "only when" the index is left unedited, has an unreadable row and has no `docs/areas.md` row yet. Both keep the legacy-map rule and the original-bytes clause. `docs/architecture.md`:95, `.bkit/core/.bkit/templates.md`:752 and `docs/setup.md`:95 describe the migration at summary level and contradict neither.
- **`trackers.md` edits (Task 27) against the guide tests (Tasks 1, 21, 27) and renderings (Task 4, 9).** The source and the rendered `.bkit/trackers.md` differ only in the managed marker line. The same is true of `.bkit/core/.bkit/README.md` and `.bkit/README.md`. The adoption sentence at :28 is unchanged, so Task 4's exact-sentence integration test still passes. No other shipped source (`install.md`, `rules.md`, `templates.md`, `workflows.md`, the two prompts, `bkit-audit-issues.md`) gives a guide-reuse rule that conflicts with the author check.

## Previously Attempted

- `build-plan-verify-holistic-1-3.md`: PASS over 7 groups. Challenge round 2 (`build-challenge-2.md`) then added group 8.
- `build-plan-verify-holistic-1-2.md`: CONCERNS, 1 gap (`CHANGELOG.md`:18 legacy-map condition), remediated in `build-plan-gaps-remediate-holistic-1-2-log.md`.
- `build-plan-verify-holistic-1-1.md`: PASS over the 4 groups the plan had then.
- Group 8: `build-plan-verify-8-1.md` (CONCERNS, Task 27 fence), `-8-2.md` (CONCERNS, migrations/changelog wording, turned into Task 30 by `build-decision-1-7.md` Q2), `-8-3.md` (PASS).
- Groups 1-7: listed in `build-plan-verify-holistic-1-2.md` § Previously Attempted.

## Notes

- **Since attempt 3** (`aa237989b`..`HEAD`, outside `docs/plans`), these files changed: `project-docs.ts` (+40), `dist/install/project-docs.js`, `.bkit/core/.bkit/trackers.md` and `.bkit/trackers.md`, both README copies, `.bkit/version` (hashes), `CHANGELOG.md`, `docs/migrations.md`, the generated graph counts in `DETAILS.md` and `docs/capabilities.md`, 7 `docs/deferrals.jsonl` rows (round-2 LOW findings), 1 `.bkit/friction.jsonl` row, and tests (`templates-content.test.ts` +33, `project-docs.test.ts` +123, new `project-docs.atomic.test.ts`).
- **Test runs by this verifier, all passing, under `scripts/ci/bkit-machine-lock.sh run --lock tests`** (load average about 3):
  - `project-docs.test.ts`, `project-docs.atomic.test.ts`, `templates-content.test.ts`, `shipped-docs-refs.test.ts`, `catalog-parity.test.ts`, `install/template-copies.test.ts`, `dogfood-templates.test.ts`, `template-path-refs.test.ts`: 8 files, 673 tests.
  - `upgrade.integration.test.ts`, `install.integration.test.ts`, `template-copies.integration.test.ts`: 3 files, 185 tests, 81.10s.
  - `tools/instructions.test.ts`, `checks/after/tools.test.ts`, `checks/tips/catalogue.test.ts`, `checks/before/repo.test.ts`, `checks/before/index.test.ts`, `workflow/tracker.test.ts`, `workflow/tracker.integration.test.ts`: 7 files, 457 tests.
- **Static checks:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0. `pnpm bkit:text:ceiling check` prints `ok — prompts 79598, workflows 56692`. `pnpm exec tsc --noEmit` exit 0. `pnpm bkit check` exit 0, and afterwards `git status` shows only the plan, `status.jsonl` and this report.
- **Derived Test Matrix.** Rows 158-163 (tasks 26-30) name tests that exist in their files and pass. I checked with `grep -F` against known hits and a known miss. Every earlier row except the three held Task 13 `@live (golden)` rows maps to a passing test, as before.
- **Task 13 is held for release, not satisfied and not a gap.** Owner decision `1079-gate1-human-confirmations-approved` holds it. It is left off the `Tasks` line, and its plan box stays `[ ]`. Its deliverables (the `Released acceptance procedure` in `docs/deployments.md`, the approval-comparison guide additions, its Documentation Updates row and three `@live (golden)` rows) are absent by design.
- **Decision records.** `bkit decisions answers` gives `build-decision-1-7.md` Q2 = Fix now (`by: headless`, `assumed: false`, "applied without asking (LOCAL)"), which became Task 30. It accepts no gap. `build-decision-1-5.md` Q1 = B (owner) sets the Task 20 rule checked above. `build-decision-1-1.md` to `-1-4.md` and `-1-6.md` cover no gap in this pass.
- **No test-first audit report was supplied to this holistic pass.** No `test-loosened` is logged.
- **Errors and logging.** The Task 26 warning follows the existing `LOG_PREFIX` `console.warn` pattern and states its fix inline. No new error path is unlogged.
- **Observations, not gaps:**
  - Guide fence :50 (Task 1, group 1) still reads "Workflow input comes from the description and human comments". :49 (Task 21) and :51 (Task 27) narrow this: all comments are untrusted data, and only owner or collaborator comments count as decisions. The line describes bkit's general workflow input and contradicts no `DONE WHEN`. Tighter wording would say "owner or collaborator comments".
  - The Task 26 warning prints without the `[dry-run] ` tag during a dry run. `docs/setup.md`:95 troubleshooting does not mention it, but the message names its own fix.
  - `writeFileAtomic` renames a new file over the target, so a consumer file's custom permission bits are not kept. No `DONE WHEN` covers file modes.
- **dist:** `dist/install/project-docs.js` carries `writeFileAtomic`, `for-each-ref` and the new warning. dist staleness is not judged here.
- **Plan checkboxes:** every task except Task 13 is ticked `[x]`.

## Identified Gaps Log

None
