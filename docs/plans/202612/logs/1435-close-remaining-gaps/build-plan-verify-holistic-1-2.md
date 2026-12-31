Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2

## Integration Gaps

0. The two groups work together:

- `loadBkitEnv` first applies group 1's check (`findTracked` on `.bkit` and `.bkit/.env`), then the leftover-submodule check, then group 2's check of the file behind every link (`findTrackedTarget`). All three end in a warning with a next step.
- `launchApp` is still the only caller of `loadBkitEnv` outside the tests, and the signature is unchanged.
- Tried by hand with `dist/commands/launch.js` and real Git: a leftover `.bkit` submodule in the main checkout is ignored from the main checkout and through a worktree's link. The user's own file loads in both places, and is ignored in both once the main checkout stages it.
- The merge of `dev` (`fbd7ea37f`) changed no launcher file. It changed another paragraph of `docs/security.md`, and this build's text there is intact.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, for group 1 only. Group 2 was added afterwards from the challenge findings.
- `build-plan-verify-2-1.md` (2 gaps) and `build-plan-verify-2-2.md` (1 gap) were `CONCERNS`. `build-plan-verify-2-3.md` was `PASS`. The three fixes are still in place after the merge.

## Notes

- **Tests run after the merge:** `launch.test.ts` (50) and `launch.integration.test.ts` (38), by file name: 88 of 88 passed. The holistic gate and the full suite were not run here.
- **Derived Test Matrix:** every row has its test in a task's `DONE WHEN` or `TEST FIRST`, or in an existing test that Task 1 names. Every test named in a `TEST FIRST` field exists. Compared with `dev`, neither test file loses a line.
- **Taken over:** Task 4 took `the tracked .bkit link warning names .bkit in the untrack command` from Task 2. It now expects `git rm -- '.bkit'`, as Task 4 and its matrix row say. Task 2 is judged with that change.
- **Task 1:** the listing now uses `-z` and one pattern per depth instead of `core.quotePath=false`. The plan's Alternative Approaches records why, and the behaviour that `DONE WHEN` asks for holds.
- **Task 3:** `launch.ts` and `dist/commands/launch.js` give the same output after normalising both with esbuild (no build was run). `.bkit/providers.md` differs from its source only in the managed marker, and its hash matches `.bkit/version`. `pnpm bkit:text:ceiling check` passed. `pnpm bkit:lint:prose` passed with 0 errors and 3 warnings, none in a file this build changed.
- **Task 6:** accepted by the owner in `build-decision-1-2.md` (Q1, Accept, by owner, not assumed). `docs/security.md` carries the sentence word for word, right after the GUI launcher paragraph.
- **Sensitive files:** `launch.ts` and `dist/commands/launch.js` are approved in `build-decision-1-1.md` (Q1, Accept, by owner, not assumed, `approvedSensitive` lists both).
- **Test-first audits:** `build-tests-red-1-1.md` and `build-tests-red-2-1.md` both say `Enforced: true` with 0 gaps.
- **Changed files outside the task fields:** `DETAILS.md` and `docs/capabilities.md` (one generated symbol count each) and ledger rows. No `bkit-text-ceiling.json` changed.
- **Not a gap, ledger:** no row in this build's diff closes the four deferral rows that the plan names. No task or `DONE WHEN` asks for it, so a later step or the caller has to.
- **Not run:** the task 1 log's `BLOCKED` line says that the render tests in `bkit:generate` did not run because the tests lock was busy. No `DONE WHEN` names them, and they were not run here.
- **Limit:** everything was tried on this Mac only.

## Identified Gaps Log

None

