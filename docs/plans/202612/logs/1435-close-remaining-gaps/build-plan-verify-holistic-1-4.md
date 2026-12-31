Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5

## Integration Gaps

0. The groups still work together after `bd480dc68` and `d9408e52a`:

- `ownEnvFile` judges the start folder and a linked checkout with one rule, on top of `findTracked`, `runGit` and `gitRoot`.
- `launchApp` is the only caller of `loadBkitEnv` outside the tests, and the signature is unchanged.
- Both gaps in the log below belong to one task each. They are not a mismatch between groups.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` and `build-plan-verify-holistic-1-2.md`: `PASS`, before groups 3 to 5 existed.
- `build-plan-verify-holistic-1-3.md`: `CONCERNS` with 2 gaps (Tasks 13 and 14, one cause). `bd480dc68` closes that layout, for a start in the repo, in a subfolder and through a worktree's link. The Task 13 gap logged here is another case of the same sentence.

## Notes

- **Tests run at HEAD `d9408e52a`:** `launch.integration.test.ts` and `launch.test.ts`, 127 of 127 passed. `pnpm typecheck` reported no error. The full suite and the gates were not run here.
- **No regression in the layouts asked for:** about 100 scratch layouts ran on `dist/commands/launch.js`. The user's own untracked file loaded without a warning in a healthy repo, a subfolder, a worktree (real file and link), a healthy submodule and its subfolders, outside a repo and without Git, also in folders with special characters in the name.
- **`d9408e52a`:** a file in a submodule folder without `.git` is ignored at its root, in subfolders, in a worktree and in nested submodules. Running the printed `git submodule update --init` in the holding repo works when the submodule was set up before.
- **Not a gap, changed behaviour:** in a clone whose submodule was never set up, the user's own untracked file inside that submodule folder is now ignored too, as `docs/security.md` says. There the printed command fails, because Git does not clone into a folder that is not empty. No `DONE WHEN` covers this.
- **Planned tests:** all 50 distinct names in the plan's test fields exist. Compared with `dev`, neither test file loses a line.
- **Tasks 1, 4, 5 and 9 to 12 on links:** judged with Task 14's sentence that it replaces what they say about links. The **Binary override** gap is logged once, under Task 14.
- **Owner decisions:** row `1435-launchers-follow-one-link-to-bkit-env` settles the two shapes. Task 6 is accepted in `build-decision-1-2.md` (Q1, by owner), and `docs/security.md` carries its sentence word for word.
- **Sensitive files:** the owner's `Accept` in `build-decision-1-1.md` covers `launch.ts` and `dist/commands/launch.js`.
- **Copies:** `dist/commands/launch.js` equals `launch.ts` once types, comments and whitespace are removed. `.bkit/providers.md` differs from its source only in the managed marker, and its hash matches `.bkit/version`. `pnpm bkit:text:ceiling check` passed. `pnpm bkit:lint:prose` passed with 0 errors and 3 warnings, none in a file this build changed. No `bkit-text-ceiling.json` changed. `pnpm bkit:graph:check` was not run.
- **Test-first audits:** the final green audits of groups 1 to 5 all say `Enforced: true`, 0 gaps and 0 unproven. The taken-over tests are as listed in `build-plan-verify-holistic-1-3.md`.
- **Not a gap, ledger:** the four deferral rows that this plan closes have no closing row in this build's diff. No task asks for it, so a later step or the caller has to.
- **Limit:** only Git 2.56.0 on this Mac was used. The older Git was a stand-in that drops the one setting, as in the planned test of Task 13.
- Results outside the plan went to the orchestrator in chat.

## Identified Gaps Log

- TASK 13: `.bkit/core/engine/commands/launch.ts` `runGit` — DONE WHEN "The listing always comes from the repo that `gitRoot` finds on disk, whatever the Git version" is not met with an older Git in one rare state of the start folder's repo, so a tracked file loads with no warning. The sentence of TASK 14 "When Git cannot answer for a checkout, the file is ignored" fails there for the same reason. Seen with a stand-in for an older Git; reported to the orchestrator in chat — Fixable: true
- TASK 14: `.bkit/core/.bkit/providers.md` **Binary override** (and its copy `.bkit/providers.md`) — DONE WHEN "the **Binary override** line and the built and rendered copies match the code" is not met since `d9408e52a`: the launcher now also ignores a file in a submodule folder that has no `.git`, `docs/security.md` says so, and this line lists the ignored cases without that one. Add the same words as in `docs/security.md`, then render the copy and its hash in `.bkit/version` — Fixable: true
