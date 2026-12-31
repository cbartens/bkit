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

0. The groups work together at HEAD `bc83dc924`:

- `ownEnvFile` first asks Git as the shell has it set up, then judges the start folder, a linked checkout and every repo above with one `findTracked`.
- `bc83dc924` changes one branch only: the submodule warning is no longer given when the repo is a bare one. The checks for a tracked file, a failed listing, a `.bkit` with its own `.git` and a link still apply there.
- `launchApp` is the only caller of `loadBkitEnv` outside the tests, and the signature is unchanged.
- The launcher follows the worktree link that `linkBkitEnv` makes, also in a worktree of a bare repo.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` and `build-plan-verify-holistic-1-2.md`: `PASS`, before groups 3 to 6 existed.
- `build-plan-verify-holistic-1-3.md` and `build-plan-verify-holistic-1-4.md`: `CONCERNS` with 2 gaps each, closed by `bd480dc68` and `b5b2873ca`.
- `build-plan-verify-holistic-1-5.md`: `PASS`, before group 6.
- `build-plan-verify-holistic-1-6.md`: `CONCERNS` with 4 gaps, closed by `2214e34f0` and `dc7418181` or settled by the manager.
- `build-plan-verify-holistic-1-7.md`: `CONCERNS` with 1 gap in Task 14, closed by `bc83dc924`. Seven layouts below a bare repo that the build before it refused now load the user's own file without a warning, as on `dev`.

## Notes

- **Tests run at HEAD `bc83dc924`:** `launch.integration.test.ts` and `launch.test.ts`, 146 of 146 passed. `tsc --noEmit` exited 0, `pnpm bkit:typecheck:tests` showed no error, and `oxlint` on the two changed TypeScript files was clean. The full suite and the gates were not run here.
- **Compared with `dev`:** scratch repos ran on the `dev` launcher and on `dist/commands/launch.js`, 2,296 cases in two matrices: 39 layouts with 18 shell set-ups, and 5 ways to track the file with 13 states of the repo. In no case did this branch load a file that `dev` ignores.
- **The user's own file:** in a shell without `GIT_*` variables it loaded without a warning in 38 of the 39 layouts. The other one is a link into a bare repo's own folder, which the manager settled as no gap.
- **Below a bare repo:** these are ignored with the right warning, where `dev` loads them:
  - a file that a repo above tracks
  - a `.bkit` that holds its own `.git`
  - a `.bkit` link, and a link to a place that is no checkout
  - a link to a file that a worktree tracks, also when that worktree has no index
- **Submodule folder without `.git`:** still ignored with the submodule warning in a repo, a linked worktree and a worktree of a bare repo.
- **The real command:** `dist/cli.js cursor`, started in a plain folder below a bare repo, started a harmless stand-in program with a key from the user's own file.
- **`1cb16f371`:** each of the seven rows goes from `OPEN` to `CLOSED`, keeps its other fields, and names a test that exists and passes. For the three LOW rows, Task 14 replaces what their "Done when" says about links to places outside the repo.
- **Planned tests:** all 53 distinct names in the plan's test fields exist, and every matrix row that names a test has it. Compared with `dev`, neither test file loses a line.
- **Tests of the directed fixes:** they have no `Derived Test Matrix` row, because the commits are fixes that the manager ordered (`directed-fix` rows in `status.jsonl`). The one in `bc83dc924` adds a test and changes no expectation.
- **Tasks 1, 4, 5 and 9 to 13 on links:** judged with Task 14's sentence that it replaces what they say about links.
- **Owner decisions:** row `1435-launchers-follow-one-link-to-bkit-env` settles the two shapes. Task 6 is accepted in `build-decision-1-2.md` (Q1, by owner) and row `1435-launcher-loads-a-file-left-by-git-reset`, and `docs/security.md` carries its sentence word for word.
- **Sensitive files:** the owner's `Accept` in `build-decision-1-1.md` (Q1, by owner) covers `launch.ts` and `dist/commands/launch.js`.
- **Copies:** `dist/commands/launch.js` equals a fresh compile into a scratch folder, byte for byte. `.bkit/providers.md` differs from its source only in the managed marker, and its hash matches `.bkit/version`. `pnpm bkit:text:ceiling check` passed, `pnpm bkit:lint:prose` passed with 0 errors and 3 warnings in files that this build did not change, and no `bkit-text-ceiling.json` changed.
- **Test-first audits:** the green audits of all six groups say `Enforced: true`, 0 gaps and 0 unproven. The taken-over tests are as listed in `build-plan-verify-holistic-1-3.md`.
- **`BLOCKED` lines:** the two in the group 4 log are closed by Tasks 17 and 18. The one in the group 1 log is about the render tests of `bkit:generate`, which no `DONE WHEN` names.
- **Still open in the ledger:** nine LOW rows of this build for `launch.ts` stay `OPEN`. None of them loads a file that a repo brought.
- **Limit:** everything ran on this Mac with Git 2.56.0, on a disk that ignores letter case. The older Git was a stand-in that drops one setting.

## Identified Gaps Log

None
