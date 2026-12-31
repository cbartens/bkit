Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 5, 6, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Tests run: `launch.test.ts` (50) and `launch.integration.test.ts` (34) all pass. No full suite or gate was run.
- Test-first audit: `Enforced: true`, no gaps, no unproven tests, no updated tests.
- Taken over: Task 4 took "the tracked .bkit link warning names .bkit in the untrack command" from Task 2. Its one expectation changed from `git rm --cached -- '.bkit'` to `git rm -- '.bkit'` in commit `fc0f2ed73`, which matches Task 4's `TEST FIRST` and its matrix row. No other existing assertion changed.
- Task 4: every other part of `DONE WHEN` holds, including a submodule added the usual way and a submodule inside a worktree. Only the submodule with its Git folder in place fails.
- Task 5: also checked by hand in the direction the tests do not cover, a main checkout that links to a file tracked in a worktree. It is ignored with the right command.
- Task 6: accepted by the owner in `build-decision-1-2.md` (Q1, Accept, by owner, not assumed). `docs/security.md` carries the sentence word for word, right after the GUI launcher paragraph.
- Task 8: `GIT_DIR`, `GIT_INDEX_FILE`, `GIT_GLOB_PATHSPECS` and `GIT_ICASE_PATHSPECS` were also tried by hand. The tracked file is ignored each time.
- Sensitive files: `launch.ts` and `dist/commands/launch.js` are approved in `build-decision-1-1.md` (Q1, Accept, by owner, `approvedSensitive` lists both).
- Copies: `dist/commands/launch.js` matches `launch.ts` after type removal and formatting. `.bkit/providers.md` matches its source except for the managed marker, and its hash matches `.bkit/version`.
- Changed files stay inside the approved list.

## Identified Gaps Log

2 gaps

TASK 4: `.bkit/core/engine/commands/launch.ts` `findTrackedTarget` — a tracked file in a submodule of this repo still loads with no warning when the submodule keeps its Git folder in place (`vendored/.git` is a folder, as `git clone {url} vendored` followed by `git submodule add {url} vendored` leaves it). The check only accepts a Git folder below this repo's own Git folder, so `{repo}/vendored/.git` counts as "anywhere else". Reproduced in a throwaway repo: `BKIT_CURSOR_BIN` was loaded and nothing was printed. `DONE WHEN` and both docs say that a file tracked in a submodule of this repo is ignored. Close it by also treating the holding repo as a submodule when this repo tracks its folder, and add a test for it; the user's own untracked folder that holds `.git` must still load — Fixable: true
TASK 7: `.bkit/core/engine/commands/launch.ts` `untrackStep` — some invisible characters in a listed path still reach the terminal inside a printed command. The pattern covers `\p{C}`, `\p{Zl}` and `\p{Zp}`, and misses invisible characters of other classes. Reproduced with U+3164 (Hangul filler), U+034F (combining grapheme joiner) and U+FE0F (variation selector): the warning printed the path and `git rm --cached -- '…'`. `DONE WHEN` says that a path with an invisible character prints neither. Close it by adding `\p{Default_Ignorable_Code_Point}` to the pattern, and add a test for one such character — Fixable: true
