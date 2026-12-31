Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5, 6, 7, 8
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

- `build-plan-verify-2-1.md`: CONCERNS with 2 gaps (Task 4, a submodule that keeps its own Git folder; Task 7, invisible characters). Both are closed, each with its own test.
- `build-plan-verify-2-2.md`: CONCERNS with 1 gap (Task 4, the **Binary override** wording for a failed Git listing). It is closed: `.bkit/core/.bkit/providers.md` and `.bkit/providers.md` now say "It also ignores the file inside a Git repo when Git cannot list the tracked files", which matches `loadBkitEnv` and `docs/security.md`.

## Notes

- Tests run: `launch.test.ts` and `launch.integration.test.ts`, 88 tests, all pass. No full suite or gate was run.
- Since attempt 2 only the two `providers.md` files, `.bkit/version` and this run's log files changed. `launch.ts`, `dist/commands/launch.js` and the tests are the ones that attempt 2 judged.
- Test-first audit: `Enforced: true`, no gaps, no unproven tests, no updated tests.
- Taken over: Task 4 took "the tracked .bkit link warning names .bkit in the untrack command" from Task 2. Its one expectation changed from `git rm --cached -- '.bkit'` to `git rm -- '.bkit'` in commit `fc0f2ed73`, which matches Task 4's `TEST FIRST` and its matrix row. The group diff removes no line from either test file.
- Tried by hand with the compiled `dist/commands/launch.js` in throwaway repos. Ignored with a warning: a deep link, a link to a link, a folder with a quote in its name, a leading `:`, a newline in the path, a worktree link to a file the main checkout has staged, and a tracked file with `GIT_DIR`, `GIT_INDEX_FILE`, `GIT_LITERAL_PATHSPECS` or `GIT_CEILING_DIRECTORIES` exported. Still loaded: the user's own untracked file, a worktree link to the main checkout's untracked file, and a link to an own folder whose repo Git cannot read.
- Task 6: accepted by the owner in `build-decision-1-2.md` (Q1, Accept, by owner, not assumed). `docs/security.md` carries the sentence word for word, right after the GUI launcher paragraph.
- Sensitive files: `launch.ts` and `dist/commands/launch.js` are approved in `build-decision-1-1.md` (Q1, Accept, by owner, `approvedSensitive` lists both).
- Copies: `dist/commands/launch.js` was compared with `launch.ts` by reading only; a scripted comparison was not available. `.bkit/providers.md` matches its source except for the managed marker, and its hash matches `.bkit/version`.
- Only Git 2.56.0 was tried. `git rev-parse --path-format` is also used in `.bkit/core/engine/commands/lib.ts`, so the launcher adds no new kind of dependency on the Git version. Behaviour with a Git that lacks the option was not tested.
- Changed files stay inside the approved list.

## Identified Gaps Log

None
