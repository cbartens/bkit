Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6

## Integration Gaps

0. The groups work together at HEAD `dc7418181`:

- `ownEnvFile` first asks Git as the shell has it set up, then judges the start folder, a linked checkout and every repo above with one `findTracked` that gets no `GIT_*` variable from the shell.
- The first question can only make the launcher ignore a file: every branch that it takes returns a warning.
- `launchApp` is the only caller of `loadBkitEnv` outside the tests, and the signature is unchanged.
- The launcher follows the worktree link that `linkBkitEnv` makes, also in a worktree of a bare repo.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` and `build-plan-verify-holistic-1-2.md`: `PASS`, before groups 3 to 6 existed.
- `build-plan-verify-holistic-1-3.md` and `build-plan-verify-holistic-1-4.md`: `CONCERNS` with 2 gaps each, closed by `bd480dc68` and `b5b2873ca`.
- `build-plan-verify-holistic-1-5.md`: `PASS`, before group 6. It noted the refusal in a subfolder with `core.bare` set by hand and called it no gap. It did not try a repo that was cloned as a bare one.
- `build-plan-verify-holistic-1-6.md`: `CONCERNS` with 4 gaps in Tasks 8, 14 and 19. All are closed or settled:
  - Task 8, wording: the plan's `DONE WHEN` now states the rule that the code follows.
  - Task 8, a file that `dev` ignores: ignored again, with a warning.
  - Tasks 14 and 19: settled by the manager as no gaps.

## Notes

- **Tests run at HEAD `dc7418181`:** `launch.integration.test.ts` and `launch.test.ts`, 145 of 145 passed. `tsc --noEmit` and `pnpm bkit:typecheck:tests` exited 0, and `oxlint` on the two changed TypeScript files was clean. The full suite and the gates were not run here.
- **Compared with `dev`:** scratch repos ran on the `dev` launcher and on `dist/commands/launch.js`, 1,971 cases in all. They cover 30 layouts with 18 shell set-ups, and 5 ways to track the file with 13 states of the repo. In no case did this branch load a file that `dev` ignores.
- **The user's own file:** in a shell without `GIT_*` variables it loaded without a warning in 28 of the 30 layouts:
  - **Bare repo:** beside it (`.git` as a file or as the bare repo itself), in its worktrees and their subfolders, and through a worktree's link.
  - **Other layouts:** a worktree, a submodule, a subfolder, a repo without a commit, and a split or sparse index.
- **The two layouts that refuse it:** one is the gap below. The other is a link to a `.bkit/.env` inside a bare repo's own folder. That is no gap, because the plan follows a link only to another checkout, and a bare repo's folder is none.
- **Task 19 in a bare repo's worktree:** a tracked file in a worktree without an index is ignored, and the warning names `git reset`.
- **Printed command:** for a tracked file in a subfolder, the command was run as printed there. It worked, and the file then loaded.
- **Planned tests:** all 53 distinct names in the plan's test fields exist, and every matrix row that names a test has it. Compared with `dev`, neither test file loses a line.
- **Tests of the two new commits:** they have no `Derived Test Matrix` row, because the commits are fixes that the manager ordered (`directed-fix` rows in `status.jsonl`). They change no earlier expectation.
- **Tasks 1, 4, 5 and 9 to 13 on links:** judged with Task 14's sentence that it replaces what they say about links.
- **Owner decisions:** row `1435-launchers-follow-one-link-to-bkit-env` settles the two shapes. Task 6 is accepted in `build-decision-1-2.md` (Q1) and row `1435-launcher-loads-a-file-left-by-git-reset`, and `docs/security.md` carries its sentence word for word.
- **Sensitive files:** `build-decision-1-1.md` (Q1, `Accept`) covers `launch.ts` and `dist/commands/launch.js`.
- **Copies:** `dist/commands/launch.js` equals a fresh compile into a scratch folder, byte for byte. `.bkit/providers.md` differs from its source only in the managed marker, and its hash matches `.bkit/version`. `pnpm bkit:text:ceiling check` passed, `pnpm bkit:lint:prose` passed with 0 errors and 3 warnings in files that this build did not change, and no `bkit-text-ceiling.json` changed.
- **Test-first audits:** the green audits of groups 5 and 6 say `Enforced: true`, 0 gaps and 0 unproven. The earlier groups are as listed in `build-plan-verify-holistic-1-5.md`.
- **`BLOCKED` lines:** the two in the group 4 log are closed by Tasks 17 and 18. The one in the group 1 log is about the render tests of `bkit:generate`, which no `DONE WHEN` names.
- **Not a gap, ledger:** the four deferral rows that this plan closes have no closing row in this build's diff. No task asks for it, so a later step or the caller has to.
- **Limit:** everything ran on this Mac with Git 2.56.0, on a disk that ignores letter case.

## Identified Gaps Log

- TASK 14: `.bkit/core/engine/commands/launch.ts` `ownEnvFile` — DONE WHEN "The file loads in two shapes. First: `.bkit` is a real folder without its own `.git`, `.env` in it is a real file, and Git tracks neither" is not met beside a bare repo with worktrees: started in a folder below the one whose `.git` is the bare repo, such as `feature/` that groups the worktrees `feature/x` and `feature/y`, the user's own untracked `.bkit/.env` is ignored, and `dev` loads it. `git check-ignore` exits 128 there because a bare repo has no work tree, and the launcher reads every 128 as a submodule. The warning gives that wrong reason, and its command `git submodule update --init` fails there. Severity LOW: nothing that a repo brought loads — Fixable: true
