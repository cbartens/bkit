Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan is `docs/plans/202612/1383-plans-prune-plan.md`. It has no `Acceptance Scenario` section, so the bar is the `DONE WHEN` line of each task. `plans.ts` below means `.bkit/core/engine/commands/workflow/plans.ts`, and `integration` means `plans.integration.test.ts` in the same folder.

**Test evidence for all tasks:** `build-tests-green-final.md` (30 December 2026, 09:38 UTC) shows 36 of 36 integration tests passed, and every planned test red before its fix and green after it, except the one of TASK 12. `run-tests-3.md` is the last green gate: 137 files, 10057 passed, 3 skipped, `every stage passed`. Since the commit it tested (`f5d511f0a`), only `.bkit/issues.jsonl`, `.bkit/stats.jsonl`, `docs/roadmap.md` and files under `docs/plans/` changed. This sweep ran no test suite.

- `Delivered` — **TASK 1, prune one feature** (plan line 200, 29 December 2026; the command itself).
  - `pruneFeature` is at `plans.ts:883`, the one keep list at `plans.ts:698`, and the `prune` verb at `plans.ts:1243`. The commit takes its paths through `--pathspec-from-file` (`plans.ts:966`), and nothing pushes.
  - Tests: `integration:178`, `:207`, `:228`, `:252`, `:281`, `:306`, and `plans.test.ts:1992`.
  - Run here with `dist/cli.js` and `--dry-run`: `--fid=1000-build-one-engine` listed 169 files and 10432456 bytes and changed nothing. `--fid=../x`, `--month=2026` and no selector each exited 2. The feature of this build was skipped with `open worktree at …`.
  - The same `bkit stats` report before and after is taken from `build-plan-verify-holistic-1-4.md`, not repeated here.
- `Delivered` — **TASK 2, prune every finished feature** (plan line 221, 29 December 2026; `--all`).
  - `--all` is at `plans.ts:1283`, `issueClosed` in `tracker.ts`, and `fidShipped` is exported in `checks/before/repo.ts`. A folder with only kept files is passed over before the tracker is asked (`plans.ts:1295`), and an unreadable issue gives exit 80 (`plans.ts:1368`).
  - Tests: `integration:384`, `:412`, and `plans.test.ts:2079`.
  - Run here against the real GitHub tracker, which earlier reports had tested only with stand-in replies: `--all --month=202610 --dry-run` listed 12 features to prune and skipped 1. A separate read of the 13 issues gave 12 closed and 1 open, the same ones. A real Linear or Jira read is still untested.
- `Delivered` — **TASK 3, docs and installed copies** (plan line 239, 29 December 2026; so the docs match the command).
  - The text is in `.bkit/core/.bkit/cli.md:279`, `.bkit/core/.bkit/workflows.md:617`, `.bkit/core/.bkit/jsonl.md` § Key & References and `docs/testing.md:1024`. The three installed copies differ from their sources only in the managed marker line.
  - Run here: `bkit check` exit 0 with 0 blockers, and `pnpm bkit:text:ceiling check` exit 0.
  - The packed install on a throwaway repository is taken from `build-plan-tasks-1-log.md`. It ran before TASKS 4 to 13 changed the command and was not repeated. A package listing made here holds all five built files that the command needs.
- `Delivered` — **TASK 4, held index lock and folders that cannot be removed** (plan line 254, 29 December 2026; challenge round 1). `requireFreeIndex` (`plans.ts:1015`), `putBack` (`:825`), `landedCommit` (`:983`), `recoveryCommand` (`:808`) and `removeEmptied` (`:862`). Tests: `integration:578`, `:595`, `:611`, `:641`, `:666`.
- `Delivered` — **TASK 5, a stop with Ctrl-C or SIGTERM** (plan line 267, 29 December 2026; challenge round 1). The loop that reads the issues (`plans.ts:1293`) ends before the first move, the in-use check runs again per feature (`:1324`), and the moves and the commit run inside `withCleanup` (`:1349`). Tests: `integration:774`, `:799`, `:816`. `build-test-proof-1.md` proves the second by replay.
- `Delivered` — **TASK 6, leftover deletions are named** (plan line 278, 29 December 2026; challenge round 1). `uncommittedDeletions` (`plans.ts:994`) feeds the `leftover` field for `--fid`, `--all` and `--dry-run`. Tests: `integration:870`, `:892`, `:909`.
- `Delivered` — **TASK 7, files written by another run** (plan line 289, 29 December 2026; challenge round 1). Files go back only to free paths (`plans.ts:828`), and a taken path is left out of the commit (`:960`). Tests: `integration:685`, `:842`. One narrow case of "holds deletions only" is not met, and the owner accepted it: see `Exempt Deferrals`.
- `Delivered` — **TASK 8, held index lock leaves every file in place** (plan line 299, 29 December 2026; challenge round 1). `plans.ts:1321`. Test: `integration:701`.
- `Delivered` — **TASK 9, no network call between deletion and commit** (plan line 314, 29 December 2026; challenge round 1). The same code and test as TASK 5.
- `Delivered` — **TASK 10, a later run names the leftovers** (plan line 323, 29 December 2026; challenge round 1). The same code and tests as TASK 6.
- `Delivered` — **TASK 11, files are moved, not rewritten** (plan line 343, 30 December 2026; second landing review). Moves are at `plans.ts:931` and `:831`, into the `bkit-prune-…` folder made at `:737`. The separate index, `notAsIn` and `Listed` are gone (a search finds none). `build-plan-tasks-4-log.md` says why the file shrank only from 1378 to 1334 lines, as the plan allows. Tests: `integration:611`, `:1085`, `:1111`, `:1127`, `:1141`, `:1161`, `:1187`.
- `Delivered` — **TASK 13, a file that changes during the prune is kept** (plan line 393, 30 December 2026; third landing review). The stamps are read before `git status` (`plans.ts:903`) and compared before the folder goes (`:761`). `docs/testing.md:1024` holds the sentence on the remaining limit. Tests: `integration:1231`, `:1252`.

TASK 12 is not delivered. The owner accepted that: see `Exempt Deferrals`.

**The full gate never finished green on this branch.** `pnpm bkit:gate:static-unit-integration` ran once (`run-tests-1.md`) and stopped at one failed unit test, `vitest-timeout-budget.test.ts`. The two later runs used the narrower `pnpm bkit:gate:changed`, and the full log of neither run names that test. No `DONE WHEN` line asks for the full gate, so this is not an unmet deliverable. Checked here instead: that test's own pattern finds no bare limit in the two changed test files, and it still catches a known bad line.

## Blocking Deferrals

None

## Test Coverage Review

None. `bkit branches scan-diff --disabled-tests --base=dev` returned `{"found":false,"paths":[],"disabled":[]}` with exit 0.

- **Control:** the same scan from `HEAD~400` reports hits, so the scanner works.
- **Second search:** in the test files of `git diff dev...HEAD`, the only removed lines are two import lines of `plans.test.ts` that were widened. No added line holds a skip, todo, fixme or only marker.

## Exempt Deferrals

### Accepted by the owner

- `Exempt` — **TASK 12, a closed terminal or lost SSH connection during a prune.**
  - **Leaves uncovered:** the prune stops at once, and its files stay deleted and uncommitted. `CLEANUP_SIGNALS` in `.bkit/core/engine/commands/ci/ci.ts:103` still lists only `SIGINT` and `SIGTERM`, and the planned test `a hang-up during the commit hook leaves no uncommitted deletion` does not exist. Git keeps every file, and the next prune names the missing ones with the command that restores them (`plans.ts:1314`).
  - **Declared:** plan lines 369 to 375, `TEST EXCEPTION` of 30 December 2026.
  - **Why it holds:** the owner answered `Q68 A` (`build-decision-1-4.md`). The question he answered says "Your answer covers both: the behaviour stays as it is, and the plan records that the test is left out" (https://github.com/cbartens/bkit/issues/1383#issuecomment-8216458524). So the answer does replace the assumed Accept of `build-decision-1-2.md`.
  - **Still out of step:** `build-summary.md` § Decisions Taken Without You and `status.jsonl` line 233 list the older answer as assumed, and the summary says ship will report and defer it. No row in `docs/decisions.jsonl` records Q68, on this branch or on `dev` at `16eb80922`.
- `Exempt` — **TASK 7, a file written at the very moment of the commit.**
  - **Leaves uncovered:** such a file can be in the prune's commit with its new text and still be counted as pruned. No text is lost.
  - **Declared:** `build-plan-verify-holistic-1-4.md` and `build-decision-1-3.md`, 30 December 2026.
  - **Why it holds:** the owner answered `Q34 A`. That option asked for one sentence in the docs, and it is in `docs/testing.md:1024`. The decision is on record as `1383-prune-commit-may-include-a-file-written-at-that-moment`.
  - **Still out of step:** the row `plans-prune-commit-takes-in-file-written-after-free-check` in `docs/failures.jsonl` is still `OPEN` and `MEDIUM`, although its remedy, accept and document, is done. The second decision row that `status.jsonl` line 305 logs, `1383-prune-commit-may-include-file-written-in-the-same-moment`, is in no commit. The row above holds the same decision, so nothing is lost.
- `Exempt` — **Two log folders disappear completely.** `697` and `1234-owner-answer-hosts` hold no file that stays, so `bkit fids find` stops listing them after a prune. Declared at plan line 111; accepted by the owner with `Q17 A` (`build-decision-1-1.md`, 29 December 2026). Counted again here: still only these two, now of 194 folders.

### Out of scope in the plan

- `Exempt` — **Calling the command when an issue lands, and keeping new logs out of `docs/plans`** (plan line 122). Tracked in #1382, open, v7.
- `Exempt` — **Deleting step logs, decision files, plans or designs** (plan line 123). The step logs have the row `1383-prune-step-logs-older-than-30-days`, declared 28 December 2026, `reason` `hard-blocked`, `status` `TRIAGED`. The block is real: #1273 (v7.1) is open, and #1277, which will do the work, is open too.
- `Exempt` — **Cleaning the Git history** (plan line 124). Tracked in #1387, open, v7.
- `Exempt` — **Clean-up on every push** (plan line 125). Rejected, because each push would need an extra commit.
- `Exempt` — **The command name.** `bkit plans prune` keeps its name in this build. The owner's decision row `1388-one-clean-command-in-one-issue` says so, and #1388 (open, v7) renames it later.

### Advisory only

- `Exempt` — **Manual Verification, steps 1 and 2** (plan lines 180 and 181). The owner sees the dry-run list and then approves the first real prune, after the landing.
- `Exempt` — **The `Breaking Changes confirmed` box** (plan line 104) is not ticked. `Q17 A` in `build-decision-1-1.md` approved the same list of protected edits.

### Ledger rows

`bkit ledgers triage` put all 19 rows of this feature under `Exempt` and found none to write. It ran on a scratch copy of the ledger and the plan, because this sweep may not write ledger rows. One of the 19 is the step-log row above.

Open rows, all `LOW` with `reason` `low-severity`, declared by `build-challenge`. Each key marked `…` starts with `1383-plans-prune-challenge-low-bkit-core-engine-commands-`.

<!-- prettier-ignore -->
| Key | Declared (UTC) | Leaves uncovered |
| --- | --- | --- |
| `…workflow-plans-ts-1094-7a35a799` | 2026-12-29 22:38 | One feature that cannot be deleted ends `--all`. The half about an unreported commit no longer applies since TASK 11 |
| `…workflow-plans-ts-930-ffbee0b7` | 2026-12-30 01:29 | Another agent's commit takes in the moved files, and the prune puts them back as untracked files |
| `…workflow-plans-ts-1278-68a65da5` | 2026-12-30 01:29 | A second prune calls the files of a running prune leftovers and prints a restore command |
| `…workflow-plans-ts-1256-44e5a59f` | 2026-12-30 01:29 | One unreadable log file ends `--all`, also with `--dry-run` |
| `…workflow-plans-ts-1247-39bc8d54` | 2026-12-30 01:29 | A mistyped `--fid` answers `files: 0` with exit 0 |
| `…workflow-plans-ts-1297-f87d9fb7` | 2026-12-30 01:29 | The report counts a file that was left out of the commit |
| `…ci-ci-ts-103-7db8f4f5` | 2026-12-30 01:29 | `withCleanup` does not listen for `SIGHUP`. The same defect as TASK 12, also for its two other users |
| `1383-plans-prune-file-written-during-move-back-is-overwritten` | 2026-12-30 01:44 | A file written between the free check and the move back is lost |
| `1383-plans-prune-printed-command-does-nothing-for-taken-path` | 2026-12-30 01:44 | The message does not say to move the other file away first |
| `1383-plans-prune-left-in-place-line-has-no-advice` | 2026-12-30 01:44 | The line does not say when the old prune folder may be deleted |
| `1383-plans-prune-linked-worktree-on-other-disk-has-no-plain-reason` | 2026-12-30 01:44 | The error gives only the system's text |
| `…workflow-plans-ts-772-ae3abd20` | 2026-12-30 04:30 | Text kept by a prune in a linked worktree goes when that worktree is removed |
| `…workflow-plans-ts-963-e5a5a6ac` | 2026-12-30 04:30 | A project hook that uses a Git path pattern can refuse every prune commit |
| `…workflow-plans-ts-1316-13c57054` | 2026-12-30 04:30 | A file name with line breaks can print a false restore command |

Closed rows, with their fix in the code: `…workflow-plans-ts-1079-2273dd84`, `…workflow-plans-ts-1079-da3da9cc` and `…workflow-plans-ts-795-26e0bd6c` (`2b1475d20`), and `…workflow-plans-ts-936-e38e43b4` (`db3f2e145`).

## Lazy Deferrals

None

## Handover Notes

None
