Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan is `docs/plans/202612/1435-close-remaining-gaps-plan.md`. It has no `Acceptance Scenario` section, so the `DONE WHEN` fields of its 20 tasks are the bar. Task 14 (plan line 388) replaces what Tasks 4, 5 and 9 to 13 say about links, and they are judged with that change.

**Checks run for this sweep, at HEAD `ace7895f8`:**

- `launch.integration.test.ts` and `launch.test.ts`: 146 of 146 passed, none skipped. All 53 test names in the plan's `TEST FIRST` fields are among them.
- A fresh compile into a scratch folder gave the same `dist/commands/launch.js`, byte for byte.
- `.bkit/providers.md` differs from `.bkit/core/.bkit/providers.md` only in the managed marker, and its hash matches `.bkit/version`.
- `pnpm bkit:text:ceiling check` passed.
- Scratch repos on `dist/commands/launch.js`: the user's own file loaded in a repo, through bkit's worktree link and outside a repo. A tracked file, a `.bkit` submodule, a `.bkit` submodule left behind after a branch change, and a checkout without an index were each ignored with the right warning. The `dev` launcher loads the last three.

**Read from the log, not run again:** `run-tests-1.md` ends with `every stage passed`. The file is a shortened copy (3,783 of 32,112 lines), so the verdict rests on its last line and on the `PASS` row with exit code 0 in `status.jsonl`.

Test lines below are in `.bkit/core/engine/commands/launch.integration.test.ts` unless another file is named. Code lines are in `.bkit/core/engine/commands/launch.ts`.

- **Task 1, one on-disk rule and a leftover submodule:** `Delivered`. `findTracked` (line 94) compares `dev` and `ino` from `diskIdentity` (line 43), and `ownGitWarning` (line 210) covers a `.bkit` with its own `.git`. Tests: lines 212, 222, 235 and 262. Guards: lines 1170, 1174, 1233, 1240, 1248 and 1285. The guard on a `.bkit` link to a folder that holds `.git` has the later expectation of Task 16.
- **Task 2, every warning says what to do next:** `Delivered`. `trackedWarning` (line 219), `unlistedWarning` (line 230) and `untrackStep` (line 244). Tests: lines 278, 294 and 358, and `launch.test.ts` lines 705 and 720.
- **Task 3, docs and rebuilt copies:** `Delivered`. `docs/security.md` line 157 and the **Binary override** line (`.bkit/core/.bkit/providers.md` line 133) state the rule and what happens without Git.
- **Task 4, a link to a tracked file at any depth:** `Delivered`. Tests: lines 294, 379, 385 and 437.
- **Task 5, a worktree link to a tracked file:** `Delivered`. Tests: lines 456, 464, 474 and 480.
- **Task 6, one docs sentence for the accepted case:** `Delivered`. `docs/security.md` line 159 has the sentence, right after the paragraph on the GUI launchers. The case itself is under `Exempt Deferrals`.
- **Task 7, special characters in the printed command:** `Delivered`. `untrackStep` line 252. Tests: lines 493, 501 and 508.
- **Task 8, `GIT_*` variables of the shell:** `Delivered`. `runGit` line 63 drops them, and `ownEnvFile` (line 169) first asks Git as the shell has it set up. Tests: lines 515, 524 and 537.
- **Task 9, a tracked link on the way:** `Delivered`. Tests: lines 613, 627 and 641.
- **Task 10, a rename by letter case only:** `Delivered`. Test: line 655.
- **Task 11, the checked file is the file that is read:** `Delivered`. `loadBkitEnv` (line 265) reads only the file that `ownEnvFile` returns. Tests: lines 678, 695 and 712.
- **Task 12, a tracked link to an ignored file:** `Delivered`. Tests: lines 735, 749 and 763.
- **Task 13, Git cannot open the repo, or an older Git answers for another folder:** `Delivered`. `runGit` lines 61 to 80. Tests: lines 777, 824, 836 and 1005.
- **Task 14, two shapes load:** `Delivered`. `ownEnvFile` (line 169) and `linkedCheckout` (line 145). Tests: lines 933, 940, 949, 959, 967, 979, 989 and 998. Guards: lines 1174, 1207, 1217 and 1224.
- **Task 15, one warning for every other link:** `Delivered`. `LINK_WARNING` (line 200). Tests: lines 379, 385, 416, 426, 474, 480, 641, 695 and 763.
- **Task 16, links to other places are ignored:** `Delivered`. Tests: lines 824, 846, 1184, 1194, 1256, 1265, 1274 and 1345.
- **Tasks 17 and 18, tests taken over from Task 15:** `Delivered`. Tests: lines 416 and 426.
- **Task 19, a checkout without an index:** `Delivered`. `NO_INDEX` (line 84) and the end of `findTracked`. Tests: lines 1088 and 1101. Both docs describe the case.
- **Task 20, the listing of a repo above passes the output limit:** `Delivered`. `ownEnvFile` line 180. Test: line 1115. Guard: line 1224.

**Ledger rows this build closes:** the newest row is `CLOSED` for all eight keys, and each names a test that exists and passes.

- Closed by commit `1cb16f371`: the keys ending `launch-ts-66-8daab8b1`, `launch-ts-66-b888f4b1`, `launch-ts-48-d18aa085`, `launch-ts-85-7c3d2499`, `launch-ts-122-2026a03b`, `launch-ts-122-155918bc` and `launch-ts-54-357ee61b`.
- Closed earlier in the build: the key ending `launch-ts-53-04cccf64`.

## Blocking Deferrals

None

## Test Coverage Review

None. `bkit branches scan-diff --disabled-tests --base=dev` exited 0 with `found: false` and an empty `disabled` list.

Two checks confirm the empty result:

- **Known hit:** the same command with the base `94548b325`, a commit inside this branch, reports five hits in `launch.integration.test.ts`. The scan therefore works on this file. Those five are tests that this branch itself added and later changed for Task 16, so they are no loss against `dev`.
- **Second search:** the diff of both launcher test files against `dev` removes no line. The only conditional tests that it adds are five `it.runIf(caseInsensitiveDisk())` tests, the form that the plan asks for. All five ran and passed here, and they are skipped on a disk that tells letter case apart.

## Exempt Deferrals

`bkit ledgers triage` was not run, because the caller allowed no `bkit` command with a feature id and no ledger row. The rows were judged by hand with `.bkit/jsonl.md` § Deferral Reason, whose four tests never apply to a `low-severity` row from `build-challenge`.

**Declared in the plan before the work started (commit `604a1ab1a`, 30 December 2026):**

- **Any file beyond the launcher, its two test files, the matching doc sentences and the rebuilt copies** (plan line 135): the issue asks for the smallest fix. `Exempt`.
- **Two older `LOW` rows for `launch.ts`** (plan lines 136 and 159), reason `low-severity`. `Exempt`. Both stay `OPEN`:
  - `1395-git-calls-without-challenge-low-bkit-core-engine-commands-launch-ts-55-9020ee19`: Apple's stand-in for a missing `git` makes the launcher ignore the user's own file.
  - `1395-git-calls-without-challenge-low-bkit-core-engine-commands-launch-ts-58-55932a24`: the warning gives Git's exit status without Git's own error line.

**Accepted by the owner:**

- **Task 6, a file that `git reset` leaves on disk still loads** (plan line 288): accepted on 30 December 2026 in `build-decision-1-2.md` (Q1) and in the decision row `1435-launcher-loads-a-file-left-by-git-reset`. `Exempt`.

**`LOW` findings of the build challenge, reason `low-severity`:** nine rows, all `OPEN`. Their keys start with `1435-close-remaining-gaps-challenge-low-bkit-core-engine-commands-`. In none of them does the launcher load a file that a repo brought. `Exempt`.

- `launch-ts-250-56a1385d`: the last printed line names `.bkit/.env` as the source also after the file was ignored.
- `launch-ts-57-f10dea0d`: a repo that only a `GIT_CONFIG_*` variable of the shell marks as safe loses the user's own file.
- `launch-ts-141-74b71d98`: in a worktree with bkit's link, the launcher stops with a Node error on Git older than 2.31.
- `launch-ts-68-243a05f6`: the same error in any repo. The present code asks Git that question only for a link (`linkedCheckout`, line 145), so the worktree case above is what is left of this row.
- `launch-ts-143-23a8f4c2`: a main checkout with a pattern character in its folder name gets no command in the warning.
- `launch-ts-229-29426fdd`: the printed `git rm` is refused when a link stands in place of a tracked regular file.
- `launch-ts-168-7ffccc25`: a `.bkit/.env` that is a folder stops the launcher with `EISDIR`. Seen again in this sweep, and the `dev` launcher does the same.
- `launch-ts-168-9b1a2084`: the same stop, for a folder that a submodule left behind.
- `launch-ts-167-448d05a6`: the submodule advice does not work for a folder without an entry in `.gitmodules`.

**Advisory only (a precondition or a build step):**

- **The owner's `Breaking Changes confirmed` box is not ticked** (plan line 149). The owner's `Accept` in `build-decision-1-1.md` (Q1) covers the plan and its sensitive files, and the decision row `1435-launchers-follow-one-link-to-bkit-env` covers the later rule on links.
- **The render tests of `bkit:generate` did not run in group 1** (`build-plan-tasks-1-log.md` line 18), because the machine's test queue was full. Three render test files passed in the final run (`run-tests-1.md` lines 3448, 3587 and 3606).

## Lazy Deferrals

None

## Handover Notes

None
