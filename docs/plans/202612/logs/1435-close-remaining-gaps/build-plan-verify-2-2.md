Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 5, 6, 7, 8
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

`build-plan-verify-2-1.md`: CONCERNS with 2 gaps. Both are closed:

- Task 4, a submodule that keeps its own Git folder: ignored now, with two new tests (one level, and a submodule in a submodule). A test also guards that the user's own untracked folder that holds `.git` still loads.
- Task 7, invisible characters such as U+3164: no path and no command are printed now, with one new test.

## Notes

- Tests run: `launch.test.ts` and `launch.integration.test.ts`, 88 tests, all pass. No full suite or gate was run.
- Test-first audit: `Enforced: true`, no gaps, no unproven tests, no updated tests.
- Taken over: Task 4 took "the tracked .bkit link warning names .bkit in the untrack command" from Task 2. Its one expectation changed from `git rm --cached -- '.bkit'` to `git rm -- '.bkit'` in commit `fc0f2ed73`, which matches Task 4's `TEST FIRST` and its matrix row. This group removed no line from either test file.
- Task 4: the code part of `DONE WHEN` holds. Only the `providers.md` wording is open. Also tried by hand: a submodule recorded without `.gitmodules`, and a worktree that links into the main checkout's submodule with its own Git folder. Both are ignored. An untracked clone, and an untracked file in such a submodule, still load.
- Task 5: judged satisfied, because the line states the link rule that this task names. The unclear sentence is logged once, under Task 4.
- Task 6: accepted by the owner in `build-decision-1-2.md` (Q1, Accept, by owner, not assumed). `docs/security.md` carries the sentence word for word, right after the GUI launcher paragraph.
- Task 7: also tried by hand with U+034F, U+FE0F, U+200B, U+00AD, U+2028 and U+0007. None reaches the output. U+00A0 (no-break space) and U+2800 (blank Braille pattern) are still printed inside the quoted command. They show as a blank, like an ordinary space, and the quoted command still works when copied, so this is not logged as a gap.
- Task 8: `GIT_DIR`, `GIT_INDEX_FILE` and `GIT_NOGLOB_PATHSPECS` were also tried by hand. The tracked file is ignored each time.
- Only Git 2.56.0 was tried. The check uses `git rev-parse --path-format`, and its behaviour with a Git version that lacks this option was not tested.
- Sensitive files: `launch.ts` and `dist/commands/launch.js` are approved in `build-decision-1-1.md` (Q1, Accept, by owner, `approvedSensitive` lists both).
- Copies: `dist/commands/launch.js` was read next to `launch.ts` and matches it in the changed functions. `.bkit/providers.md` matches its source except for the managed marker, and its hash matches `.bkit/version`.
- Changed files stay inside the approved list.

## Identified Gaps Log

1 gap

TASK 4: `.bkit/core/.bkit/providers.md` **Binary override** (and its copy `.bkit/providers.md`) — the line now says the opposite of the code for a failed Git listing. This group put "A link to anywhere else is the user's own, and that file loads." directly before the existing "It does the same inside a Git repo when Git cannot list the tracked files", so "does the same" now follows "that file loads". The code ignores the file in that case (`loadBkitEnv` in `launch.ts`), and `docs/security.md` says so clearly. `DONE WHEN` says that `providers.md` and its copy match the code. Close it by writing "It also ignores the file inside a Git repo when Git cannot list the tracked files", as `docs/security.md` does, then render the copy — Fixable: true
