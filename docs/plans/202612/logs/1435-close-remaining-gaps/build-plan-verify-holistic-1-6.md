Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 15, 16, 17, 18, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6

## Integration Gaps

0 logged on their own. The gaps under Tasks 14 and 19 come from `71452df6c` meeting groups 4 and 6, and each is counted once, under its task. Apart from the four logged gaps, the groups work together:

- `ownEnvFile` judges the start folder, a linked checkout and every repo above with one `findTracked`, which now also covers a missing index and the output limit.
- `launchApp` is the only caller of `loadBkitEnv` outside the tests, and the signature is unchanged.
- The launcher follows the worktree link that bkit makes, also with the worktree inside the main checkout.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` and `build-plan-verify-holistic-1-2.md`: `PASS`, before groups 3 to 6 existed.
- `build-plan-verify-holistic-1-3.md` and `build-plan-verify-holistic-1-4.md`: `CONCERNS` with 2 gaps each, closed by `bd480dc68` and `b5b2873ca`.
- `build-plan-verify-holistic-1-5.md`: `PASS`, before `0e0d2dd6a`, `71452df6c` and group 6. The second Task 8 gap logged here was already present then and was not found.

## Notes

- **Tests run at HEAD `9a9d9c730`:** `launch.integration.test.ts` and `launch.test.ts`, 138 of 138 passed. `pnpm typecheck` exited 0. The full suite and the gates were not run here.
- **Scratch repos:** each layout ran on the `dev` launcher, attempt 5's build and `dist/commands/launch.js` at HEAD.
- **The user's own file:** it loaded without a warning in 12 healthy layouts: a repo with and without a commit, an empty, split or sparse index, an orphan branch, a subfolder, a worktree and its link, and a worktree of a bare repo. It also loaded in a healthy submodule and in a repo inside another repo.
- **Task 19, apart from its gap:** a clone that Git itself reported as failed is ignored, and still is after `git status` and after the retry that Git prints. After the printed `git reset`, the tracked-file warning follows. A user's own file in a clone made with `--no-checkout` is ignored too until `git reset`, as the plan says.
- **Task 20:** the output limit is reported for the start folder's own repo, a linked main checkout, and a repo one or two levels up. The warning names the folder of the repo above. With a damaged index above, the file still loads.
- **`0e0d2dd6a`:** the new submodule advice was followed step by step. It works for a submodule that was set up before and for one that never was, and the user's own file loads afterwards. The commit changed one expectation, in a test that is not a planned test, to match the new wording.
- **Planned tests:** all 53 distinct names in the plan's test fields exist. Every `Derived Test Matrix` row has its test in a task's `DONE WHEN` or `TEST FIRST`, or in an existing test that Task 1 names. Compared with `dev`, neither test file loses a line.
- **Tasks 1, 4, 5 and 9 to 13 on links:** judged with Task 14's sentence that it replaces what they say about links.
- **Owner decisions:** row `1435-launchers-follow-one-link-to-bkit-env` settles the two shapes. Task 6 is accepted in `build-decision-1-2.md` (Q1, by owner), in row `1435-launcher-loads-a-file-left-by-git-reset`, and `docs/security.md` carries its sentence word for word.
- **Sensitive files:** the owner's `Accept` in `build-decision-1-1.md` (Q1, by owner) covers `launch.ts` and `dist/commands/launch.js`.
- **Copies:** `dist/commands/launch.js` equals `launch.ts` after esbuild removed types, comments and whitespace from both (no build was run). `.bkit/providers.md` differs from its source only in the managed marker, and its hash matches `.bkit/version`. `pnpm bkit:text:ceiling check` passed. `pnpm bkit:lint:prose` passed with 0 errors and 3 warnings; the two shown are in files that this build did not change. No `bkit-text-ceiling.json` changed.
- **Test-first audits:** the green audit of group 6 says `Enforced: true`, 0 gaps and 0 unproven. The earlier groups are as listed in `build-plan-verify-holistic-1-5.md`.
- **`BLOCKED` lines:** the two in the group 4 log are closed by Tasks 17 and 18. The one in the group 1 log is about the render tests of `bkit:generate`, which no `DONE WHEN` names.
- **Not a gap, ledger:** the four deferral rows that this plan closes have no closing row in this build's diff. No task asks for it, so a later step or the caller has to.
- **Limit:** everything ran on this Mac with Git 2.56.0 only.

## Identified Gaps Log

- TASK 8: `.bkit/core/engine/commands/launch.ts` `runGit` — DONE WHEN "the launcher's Git call gets no `GIT_*` variable from the caller's shell" does not describe the code since `71452df6c`: where no `.git` lies on disk, the four variables that name a repo are passed on. That commit is deliberate, and undoing it would load a file that `dev` ignores, but no plan sentence or decision record replaces the old one. Close it with a task that takes the sentence over and states the rule that the code follows — Fixable: true
- TASK 8: `.bkit/core/engine/commands/launch.ts` `runGit` — DONE WHEN "a tracked `.bkit/.env` is ignored with its warning" is not met in one rare layout with exported Git variables: `dev` ignores the file there and this build loads it with no warning; reported to the orchestrator in chat — Fixable: true
- TASK 19: `.bkit/core/engine/commands/launch.ts` `findTracked` — DONE WHEN "when Git has no index for the checkout that holds the file, and the `HEAD` commit of that checkout holds files, `loadBkitEnv` ignores `.bkit/.env`" is not met in one case; details reported to the orchestrator in chat — Fixable: true
- TASK 14: `.bkit/core/engine/commands/launch.ts` `findTracked` — DONE WHEN "When Git cannot answer for a checkout, the file is ignored with the \"git could not list\" warning" is not met in one case; details reported to the orchestrator in chat — Fixable: true
