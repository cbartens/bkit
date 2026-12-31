Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6

## Integration Gaps

0. The groups work together at HEAD `98cb60e00`:

- `ownEnvFile` first asks Git as the shell has it set up, then judges the start folder, a linked checkout and every repo above with one `findTracked`.
- `loadBkitEnv` reads only the file that `ownEnvFile` returns, and prints its warning otherwise. `launchApp` is the only caller outside the tests.
- The launcher loads the user's own file through a link from a worktree to the main checkout, the kind that `linkBkitEnv` makes, and also in a worktree of a bare repo.
- `docs/security.md` § `.bkit/.env` scope and the **Binary override** line state the same rule as the code.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` and `build-plan-verify-holistic-1-2.md`: `PASS`, before groups 3 to 6 existed.
- `build-plan-verify-holistic-1-3.md` and `build-plan-verify-holistic-1-4.md`: `CONCERNS` with 2 gaps each, closed by `bd480dc68` and `b5b2873ca`.
- `build-plan-verify-holistic-1-5.md`: `PASS`, before group 6.
- `build-plan-verify-holistic-1-6.md`: `CONCERNS` with 4 gaps, closed by `2214e34f0` and `dc7418181` or settled by the manager.
- `build-plan-verify-holistic-1-7.md`: `CONCERNS` with 1 gap in Task 14, closed by `bc83dc924`.
- `build-plan-verify-holistic-1-8.md`: `PASS` at `bc83dc924`.

## Notes

Every check below ran at HEAD `98cb60e00`.

- **Tests:** `launch.integration.test.ts` and `launch.test.ts`, 146 of 146 passed.
- **Static checks:** `tsc --noEmit`, `pnpm bkit:typecheck:tests` and `oxlint` on the three changed TypeScript files exited 0. `pnpm bkit:lint:prose` passed with 0 errors and 3 warnings in files that this build did not change. `pnpm bkit:text:ceiling check` passed, and no `bkit-text-ceiling.json` changed.
- **Copies:** a fresh compile into a scratch folder gave the same `dist/commands/launch.js`, byte for byte, and no other file in `dist/` differs. `.bkit/providers.md` differs from its source only in the managed marker, and its hash matches `.bkit/version`. `pnpm bkit:graph:check` says that `docs/capabilities.md` matches a rebuild.
- **Compared with `dev`:** scratch repos ran on the `dev` launcher and on `dist/commands/launch.js`, 2,296 cases in two matrices: 39 layouts with 18 shell set-ups, and 5 ways to track the file with 13 states of the repo. In no case did this branch load a file that `dev` ignores.
- **The user's own file:** in a shell without `GIT_*` variables it loaded without a warning in 38 of the 39 layouts, and the manager settled the other one as no gap.
- **Bare repos and submodules:** 12 set-ups below a bare repo and 14 around a submodule or a bare repo's worktree gave the expected result. A submodule folder without its `.git` is ignored in all of them.
- **Older Git:** with a stand-in that drops `safe.bareRepository`, all 77 layouts gave the same result as with the installed Git.
- **The real command:** `dist/cli.js cursor` ran with harmless stand-in programs:
  - The user's own file in a repo, behind a worktree link and below a bare repo: the program that the file names started and got the file's key.
  - A tracked file, a tracked file behind a worktree link and a `.bkit` submodule: the warning was printed, and only the program from the shell started, without the file's key.
- **Printed command:** for a tracked file in a subfolder, the command was run as printed there. It worked, and the file then loaded.
- **`DONE WHEN` fields:** each task's fields were read against `launch.ts`, both test files, `docs/security.md` and `providers.md`, and all hold. Tasks 1, 4, 5 and 9 to 13 were judged with Task 14's sentence that it replaces what they say about links.
- **Planned tests:** all 53 distinct names in the plan's test fields are among the tests that passed. Of the 74 matrix rows, 60 name a test that passed. The other 14 describe Tasks 1 and 2 in words, and each has its test, with the later expectation of Task 16 for a `.bkit` link to a folder that holds `.git`.
- **Matrix rows outside the task fields:** five rows of Tasks 13 and 14 name a test that their own task's fields do not give by name. The tests exist and pass, so nothing is missing.
- **Earlier assertions:** compared with `dev`, neither test file loses a line.
- **Tests without a matrix row:** they belong to gap fixes and to fixes that the manager ordered.
- **Test-first audits:** the last green audit of each group says `Enforced: true`, 0 gaps and 0 unproven. The audits list 11 planned tests taken over by Tasks 4 (1), 15 (7), 16 (1), 17 (1) and 18 (1), and the present expectations match those tasks' `DONE WHEN`.
- **`BLOCKED` lines:** the two in the group 4 log are closed by Tasks 17 and 18. The one in the group 1 log is about the render tests of `bkit:generate`, which no `DONE WHEN` names.
- **Owner decisions:** `build-decision-1-1.md` (Q1, `Accept` by owner) covers the sensitive files `launch.ts` and `dist/commands/launch.js`. `build-decision-1-2.md` (Q1, `Accept` by owner) and row `1435-launcher-loads-a-file-left-by-git-reset` accept Task 6, and `docs/security.md` carries its sentence word for word. Row `1435-launchers-follow-one-link-to-bkit-env` settles the two shapes of Task 14.
- **Merge `98cb60e00`:** no ledger row of either side is missing, doubled or changed, and every line parses.
- **Closing rows in `docs/deferrals.jsonl`:** for all seven keys the `CLOSED` row has the highest `ts`, so it wins. Each keeps its other fields and names a test that exists. Nine LOW rows of this build for `launch.ts` stay `OPEN`.
- **Not run:** the full suite and the gates.
- **Limit:** everything ran on one Mac with Git 2.56.0, on a disk that ignores letter case.

## Identified Gaps Log

None
