Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (`TASK GROUP 1`: Tasks 1 to 5; `TASK GROUP 2`: Tasks 6 and 7; `TASK GROUP 3`: Tasks 8 and 9; `TASK GROUP 4`: Tasks 10 and 11).

## Integration Gaps

0.

- Group 4 (Task 11) widens `oneLine` in `.bkit/core/engine/shared/text.ts` to fold C1 controls (U+0080 to U+009F) and U+2028 / U+2029. `dist/shared/text.js` holds the same change. Every consumer-held string that group 2's `reportRetiredSettingsEntries` names already goes through `oneLine` (`findingLabel`, the event key `e.path`, the edited warning), so groups 2 and 4 compose with no further wiring.
- `oneLine` has other callers outside this feature: `commands/workflow/counters.ts`, `review.ts`, `summary.ts` and `tests.ts`. Their test files pass with the wider fold (listed under `Notes`). The fold only adds characters, so a string without them comes out byte for byte as before.
- The group 3 docs still match the code after group 4. `.bkit/core/.bkit/install.md:233` (line 233 is byte-identical in the mirror `.bkit/install.md`) and `docs/migrations.md:55` say "named on one line", which still holds. `docs/testing.md:927` names the Task 11 test.
- The group 1 to 3 seams that `build-plan-verify-holistic-2-5.md` checked are unchanged. No `.bkit/core/engine` or `dist` file changed since `f9ad57778` except `shared/text.ts`, `dist/shared/text.js` and `install/write.test.ts`.

## Previously Attempted

- `build-plan-verify-holistic-2-1.md`: `CONCERNS`, 2 gaps, fixed by `build-plan-gaps-remediate-holistic-2-1-log.md`.
- `build-plan-verify-holistic-2-2.md`: `CONCERNS`, 1 gap, fixed by `build-plan-gaps-remediate-holistic-2-2-log.md`.
- `build-plan-verify-holistic-2-3.md`: `PASS`, Tasks 1 to 5.
- `build-plan-verify-holistic-2-4.md`: `CONCERNS`, 2 doc integration gaps, which became group 3 through `build-decision-2-2.md` Q2 and Q3.
- `build-plan-verify-holistic-2-5.md`: `PASS`, Tasks 1 to 9 (before challenge round 2 added group 4).
- Group reports: `build-plan-verify-1-1.md` / `-1-2.md`, `-2-1.md` / `-2-2.md`, `-3-1.md` / `-3-2.md`, and `-4-1.md` (`CONCERNS`, 1 gap: the Task 11 test was missing from the catalogue, fixed by `build-plan-gaps-remediate-4-1-log.md`) / `-4-2.md` (`PASS`, Task 11).

## Notes

- Mode is `Holistic`. Judged against `tmp/bkit-diff-985-install-settings-merge.md` (it holds the `shared/text.ts` and `dist/shared/text.js` hunks) and the code on `HEAD` `cf658c9ae`.
- Checks run here, each test file named:
  - `pnpm exec vitest run` on `install/write.test.ts`, `install/modules/opencode.integration.test.ts`, `install/modules/claude.integration.test.ts` and `shared/text.test.ts`: 4 files, 306 passed.
  - `pnpm exec vitest run .bkit/core/engine/commands/install/upgrade.integration.test.ts -t "#985|#1117"`: 12 passed, 88 skipped. This covers the two-provider, five-host and hook-command cases and the `#1117` suite.
  - `vitest run` on the test files of the other `oneLine` callers: `workflow/review.test.ts`, `counters.test.ts`, `summary.test.ts`, `summary-findings.test.ts` and `tests.test.ts`, plus `audits/templates/insert-ignore.test.ts` and `audits/workflows/counter-prose-audit.test.ts`. Result: 7 files, 668 passed.
  - `pnpm typecheck`: exit 0.
  - `node dist/cli.js check`: exit 0, with no `retired-settings-entry` and no `tier2-json-drift` line.
  - `pnpm exec prettier --check` on `docs/testing.md`, `docs/migrations.md`, `.bkit/core/.bkit/install.md` and `.bkit/install.md`: passed.
  - `rg -n "RETIRED_OPENCODE_|pruneRetiredPermissionMap|pruneRetiredOpencodeBashEntries" .bkit/core/engine dist` found nothing. The known hit `RETIRED_SETTINGS_ENTRIES` appears 6 times each in `write.ts` and `dist/install/write.js`, so the empty result is real.
  - `rg 'Only \`permissions.allow\` entries may be listed'` over both `install.md` copies found nothing.
- Task 10: its DONE WHEN is not met in code, and that is no gap here. `tests/shell/bkit-rotate-gh-token.bats` does not exist and `scripts/secrets/bkit-rotate-gh-token.sh` is unchanged by this feature. Decision record `build-decision-2-3.md` Q1 accepts the gap: `bkit decisions answers` shows Accept, `by: owner`, `assumed: false`, and `docs/decisions.jsonl` has the row `985-install-settings-merge-accepted-task-10-rotation-script-runs-sibling-repo-secrets-code`. Task 10 is on the `Tasks` line through that acceptance only. The group 4 test-first audit (`build-tests-green-4-2.md`) lists the same test under `Unproven`. The owner answers it once, at the end of the build.
- Task 11: its DONE WHEN is met (see `Integration Gaps`). Its `TEST FIRST` test (`write.test.ts:2390`) was red in the audit and passes here.
- Test-first audit: none was supplied to this step, so Step 8 did not run. The group 4 audit's only gap is Task 10 `not-green`, which the record above accepts.
- Decision records: `build-decision-2-1.md` (Q1=A, owner), `build-decision-2-2.md` (Q2 and Q3 Fix now, which became Tasks 8 and 9) and `build-decision-2-3.md` (Q1 Accept by owner for Task 10; Q2 Fix now, which became Task 11).
- Derived Test Matrix: every row has its test in its task's `DONE WHEN` or `TEST FIRST`. Every one of those tests exists and passes, except the Task 10 row, which the owner accepted.
- Documentation Updates: every row is done, as recorded in `build-plan-verify-holistic-2-5.md`. Group 4 added `docs/testing.md:927` and changed no other doc row.
- Observability: no error-logging path changed in group 4. The retired-entry lines keep the `[bkit]` prefix and the `retired-settings-entry` id.
- `bkit-text-ceiling.json`: unchanged on the branch. `git diff 8c8b7c1c9..HEAD -- ':(glob)**/bkit-text-ceiling.json'` is empty, and the tracked file is `scripts/gate/bkit-text-ceiling.json`. The diff reports no partial coverage.
- Ignored as run facts: the `.bkit/friction.jsonl` rows, the `docs/deferrals.jsonl` rows from challenge round 2 (rotation script and test-as-root, all `OPEN`), and the files under `build-run-1/`.
- Docs read for this phase: `.agents/docs.md`. The plan, decision records and logs gave the rest. No new bug or flaky test was found, so no `docs/failures.jsonl` row was appended.

## Identified Gaps Log

None
