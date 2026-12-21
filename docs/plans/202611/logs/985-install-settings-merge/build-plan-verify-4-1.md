Verdict: CONCERNS
Failures: 1
Fixable: true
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

None. This is the first verification of group 4.

## Notes

- Task 11 `DONE WHEN` is met. `oneLine` in `.bkit/core/engine/shared/text.ts` now folds C0, DEL, C1 (U+0080 to U+009F, which includes U+0085), U+2028 and U+2029. `dist/shared/text.js` is rebuilt to match. Every string from the person's file that `reportRetiredSettingsEntries` names goes through `oneLine` (`write.ts:839`, `:864`, `:865`, `:887`, `:898`). That covers the moved-hook command and an edited entry's held value through `findingLabel`, and the `hooks` event key through `e.path`. `e.movedTo`, `e.retired` and the edited branch's `e.path` come from the template or the list, not from the person's file. A string without these characters folds byte for byte as before, because the change only adds characters to the fold set.
- Task 11 `TEST FIRST` test `writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a Unicode line separator is named on one line in the advisory and the removed line` exists. The test-first audit shows it red, then green. Run here on its own, it passed (1 passed). `vitest run` over the `oneLine` callers' test files (`write.test.ts`, `shared/text.test.ts`, `commands/workflow/review.test.ts`, `audits/templates/insert-ignore.test.ts`) gave 4 files and 250 tests passed.
- Task 11 is on the `Tasks` line because its `DONE WHEN` holds and it has no test-first audit gap. The one logged gap is the test catalogue: `docs/testing.md:927` names the group 2 one-line tests but not this task's new test. Remediation adds one test title to that row.
- Test-first audit, Task 10 `not-green` gap (`tests/shell/bkit-rotate-gh-token.bats` missing): no gap. Decision record `build-decision-2-3.md` Q1 is the owner's Accept (`by: owner`, `assumed: false`, 2026-12-20). The finding becomes an out-of-goal deferral, the plan ticks Task 10 `[x]`, and the brief shows it as done.
- Test-first audit `Unproven`: Task 10 `tests/shell/bkit-rotate-gh-token.bats` "runs no bkit-secrets.mjs from a folder outside the trusted checkouts". The owner answers it once, at the end of the build. No gap.
- `build-decision-2-3.md` Q2 (Fix now, `headless`, `fixTask: 11`) is the source of Task 11.
- The test-first audit has no `Taken over`, `Updated tests`, `Already landed` or `delete-still-referenced` sections.
- The diff does not change `bkit-text-ceiling.json`. The `.bkit/friction.jsonl` rows in the diff are orchestrator ledger appends and outside any task.
- The docs (`.bkit/core/.bkit/install.md:233`, `docs/migrations.md:55`) say "named on one line". That wording still matches the wider fold, so they need no edit.

## Identified Gaps Log

TASK 11: `docs/testing.md:927` (`write.test.ts` row) names the one-line naming tests of `writeTier2JsonContained — retired settings entries` by title but not the test this task added (`a moved bkit hook command holding a Unicode line separator is named on one line in the advisory and the removed line`), so the catalogue omits a test the build added, the same doc gap decision `build-decision-2-2.md` Q2 sent back for group 2 — Fixable: true
