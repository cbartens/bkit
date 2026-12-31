Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 9, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Tests run:** `launch.test.ts` and `launch.integration.test.ts` pass, 107 of 107. All 14 planned tests and the two directed-fix tests exist. The group diff removes no line from either test file.
- **Test-first audit:** `Enforced: true`, 14 of 14 red then green, 0 gaps, 0 unproven.
- **Built copies:** `dist/commands/launch.js` equals `launch.ts` once types, comments, whitespace, brackets and semicolons are removed. `.bkit/providers.md` differs from its source only in the managed marker line, and its hash matches `.bkit/version`. No build was run.
- **Size:** `launch.ts` went from 225 to 276 code lines over `cad616d97`, 51 of the 60 allowed, so the open gap has 9 lines left.
- **Tasks 9 to 12:** 30 further checks on the built launcher in throwaway repos covered both directions, including a tracked folder link in the middle of the path, a link from the main checkout to a worktree, unrelated repos, starts in a subfolder, a loop and no Git. All matched the rule, except the Task 13 gap below and the two cases in the next notes. Two printed commands were run and did what they say.
- **Task 13 gap, the other reading:** the task's `UPDATE` line names the real path of `{root}/.git`, and the code does exactly that. The deferral rows also describe a checkout whose `.git` is the shared folder. `DONE WHEN` has no such limit, so it decides. This group did not cause the case: the code before it had no answer from the disk at all.
- **Task 13, the rest:** met for a main checkout with a `.git` folder, a submodule whose Git folder is gone, the bare-repo lookalike, the user's own broken repo outside this one and a start in a subfolder. The directed fix that keeps `safe.bareRepository=explicit` matches the plan.
- **Before closing deferral row `...launch-ts-122-155918bc`:** one sentence of its `Done when` is not met and is not in Task 13's `DONE WHEN`, so it is no gap here. An untracked `.bkit` in the main checkout that holds its own `.git` folder is refused from the main checkout and loads from a worktree with no warning.
- **Known open row, not in this group:** with a stand-in for Git older than 2.31, a worktree link still ends in a Node error (`...launch-ts-68-243a05f6`). The stand-in is a simulation, not a real old Git.
- **Verifier slip:** a probe command wrote `dist/commands/.probe-none` into this worktree. It was removed at once, and `git status` shows no trace.

## Identified Gaps Log

- TASK 13: `.bkit/core/engine/commands/launch.ts` `sharedGitDir` — DONE WHEN "When Git cannot open the main checkout ... a worktree ignores the file" is not met when that checkout's `.git` is a file, not a folder (the main checkout is a submodule of another repo, was made with `--separate-git-dir`, or is another linked worktree). The fallback then takes the `.git` file itself as the shared Git folder, `belongsTo` answers false, and the tracked `BKIT_CURSOR_BIN` loads with no warning. Reproduced on `dist/commands/launch.js` in four throwaway layouts: submodule with an empty HEAD, submodule folder renamed by hand (`fatal: cannot chdir to`), separate Git folder with an empty HEAD, other worktree with an empty HEAD. The fallback must follow the `gitdir:` path in a `.git` file when that folder exists, and keep `{root}/.git` otherwise; add a test for it — Fixable: true
