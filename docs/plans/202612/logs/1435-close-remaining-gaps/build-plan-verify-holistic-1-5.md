Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5

## Integration Gaps

0. The groups still work together after `b5b2873ca` and `4262eed29`:

- `ownEnvFile` judges the start folder and a linked checkout with one rule, on top of `findTracked`, `runGit` and `gitRoot`.
- `launchApp` is the only caller of `loadBkitEnv` outside the tests, and the signature is unchanged.
- The launcher follows the worktree link that bkit makes, absolute and relative.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` and `build-plan-verify-holistic-1-2.md`: `PASS`, before groups 3 to 5 existed.
- `build-plan-verify-holistic-1-3.md`: `CONCERNS` with 2 gaps (Tasks 13 and 14, one cause), closed by `bd480dc68`.
- `build-plan-verify-holistic-1-4.md`: `CONCERNS` with 2 gaps. Both are closed by `b5b2873ca`:
  - Task 13, `runGit`: seven layouts that attempt 4's build still loaded with the stand-in for an older Git are now ignored, each with a warning.
  - Task 14, **Binary override**: the line names the submodule folder without `.git`, as `docs/security.md` does, and the rendered copy and its hash match.

## Notes

- **Tests run at HEAD `4262eed29`:** `launch.integration.test.ts` and `launch.test.ts`, 132 of 132 passed. `pnpm typecheck` reported no error. The full suite and the gates were not run here.
- **No regression found:** scratch repos ran on `dist/commands/launch.js`, each with Git 2.56.0 and with a stand-in for an older Git, next to attempt 4's build. The user's own untracked file loaded without a warning in a healthy repo, a subfolder, a worktree (real file and link), a healthy submodule and its subfolders, a worktree of a bare repo, outside a repo and without Git, also below folders with special characters in the name.
- **`4262eed29`:** the new advice was followed step by step. It works for a submodule that was set up before and for one that never was. After it, the user's own file loads and a file that the submodule tracks is still ignored.
- **Not a gap, wrong reason in a warning:** when the main checkout has `core.bare` set to `true`, a start in a subfolder ignores the user's own file and gives the submodule reason. Git refuses `git status` in that checkout too, nothing that a repo brought loads, and attempt 4's build did the same. A start at the root and in a worktree loads the file, and tracked files stay ignored.
- **Planned tests:** all 50 distinct names in the plan's test fields exist. Every `Derived Test Matrix` row has its test in a task's `DONE WHEN` or `TEST FIRST`, or in an existing test that Task 1 names. Compared with `dev`, neither test file loses a line.
- **Tasks 1, 4, 5 and 9 to 13 on links:** judged with Task 14's sentence that it replaces what they say about links.
- **Owner decisions:** row `1435-launchers-follow-one-link-to-bkit-env` settles the two shapes. Task 6 is accepted in `build-decision-1-2.md` (Q1, by owner), and `docs/security.md` carries its sentence word for word.
- **Sensitive files:** the owner's `Accept` in `build-decision-1-1.md` (Q1, by owner) covers `launch.ts` and `dist/commands/launch.js`.
- **Copies:** `dist/commands/launch.js` equals `launch.ts` after esbuild removed types, comments and whitespace from both (no build was run). `.bkit/providers.md` differs from its source only in the managed marker, and its hash matches `.bkit/version`. `pnpm bkit:text:ceiling check` passed. `pnpm bkit:lint:prose` passed with 0 errors and 3 warnings, none in a file this build changed. No `bkit-text-ceiling.json` changed.
- **Test-first audits:** the final green audits of groups 1 to 5 all say `Enforced: true`, 0 gaps and 0 unproven. The taken-over tests are as listed in `build-plan-verify-holistic-1-3.md`.
- **`BLOCKED` lines:** the two in the group 4 log are closed by Tasks 17 and 18. The one in the group 1 log is about the render tests of `bkit:generate`, which no `DONE WHEN` names.
- **Not a gap, ledger:** the four deferral rows that this plan closes have no closing row in this build's diff. No task asks for it, so a later step or the caller has to.
- **Limit:** everything ran on this Mac only. The older Git was a stand-in that drops one setting, not a real older version. The open row `...launch-ts-68-243a05f6` covers Git older than 2.31.

## Identified Gaps Log

None

