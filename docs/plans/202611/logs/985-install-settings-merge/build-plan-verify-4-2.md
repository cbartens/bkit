Verdict: PASS
Failures: 0
Fixable: false
Tasks: 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-4-1.md` (attempt 1): CONCERNS with 1 gap, `Fixable: true`. `docs/testing.md` did not name Task 11's new test. `build-plan-gaps-remediate-4-1-log.md` reports it fixed (`Fixed: 1`).

## Notes

- Task 11 `DONE WHEN` is met. `oneLine` in `.bkit/core/engine/shared/text.ts` folds C0, DEL, C1 (U+0080 to U+009F, which includes U+0085), U+2028 and U+2029. `dist/shared/text.js` is rebuilt to match. Every string from the person's file that `reportRetiredSettingsEntries` names goes through `oneLine` (`write.ts:839`, `:864`, `:865`, `:887`, `:898`). That covers the moved-hook command, the `hooks` event key and an edited entry's held value. A string without these characters folds byte for byte as before, because the change only adds characters to the fold set.
- Task 11 `TEST FIRST` test `writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a Unicode line separator is named on one line in the advisory and the removed line` exists. The test-first audit shows it red, then green. Run here: `vitest run` on `write.test.ts` and `shared/text.test.ts` gave 2 files and 214 tests passed, and the test on its own passed (1 passed).
- The attempt 1 gap is closed. `docs/testing.md` (`write.test.ts` row) now names the Unicode line separator test and the characters it covers.
- Test-first audit, Task 10 `not-green` gap (`tests/shell/bkit-rotate-gh-token.bats` missing): no gap. Decision record `build-decision-2-3.md` Q1 is the owner's Accept (`by: owner`, `assumed: false`, per `bkit decisions answers`). The plan ticks Task 10 `[x]` as accepted by owner. The brief marks it done and carries no task block for it, so it is outside this group's work and is not on the `Tasks` line.
- Test-first audit `Unproven`: Task 10 `tests/shell/bkit-rotate-gh-token.bats` "runs no bkit-secrets.mjs from a folder outside the trusted checkouts". The owner answers it once, at the end of the build. No gap.
- The test-first audit has no `Taken over`, `Updated tests`, `Already landed` or `delete-still-referenced` sections, and `Enforced` is `true`.
- No `bkit-text-ceiling.json` change in the group range, and the diff reports no partial coverage. The `.bkit/friction.jsonl` rows in the diff are orchestrator ledger appends outside any task.
- No error-logging path changed, so `docs/observability.md` does not apply.

## Identified Gaps Log

None

