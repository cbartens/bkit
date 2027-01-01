Verdict: CONCERNS
Failures: 7
Fixable: true
Tasks: 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 1`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

`build-plan-verify-1-1.md` (attempt 1, at `6ac72ccad`): `CONCERNS` with 19 gaps. The 12 wrong planned tests are corrected and closed. The other 7 were not worked on and are logged again below.

## Notes

All 25 planned tests now pass, and the 12 corrected ones still prove what they were written for. Task 3 is complete. Tasks 1, 2, 4 and 5 wait for seven small gaps, and none of them needs a new choice.

**Checks run at `bac4cfdcc`, tests through `pnpm bkit:test:file`**

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| `workflows.test.ts` | 251 of 251 pass |
| `workflows.integration.test.ts` | 25 of 25 pass |
| `workflow-lock-snippet.integration.test.ts` | 48 pass, 5 skipped (the zsh cases) |
| 41 other test files: those the tasks name, plus `locks.test.ts` and `steps.test.ts` | all pass |
| `bkit-check-dist.mjs --ref=HEAD`, `pnpm bkit:text:ceiling check`, `instructions.ts`, the graph check | exit 0 |
| Searches and condition-line counts in the `DONE WHEN` of Tasks 3 and 4 | as asked |

- **Kept from attempt 1:** Only three test files, `.bkit/friction.jsonl` and this run's own files changed since `6ac72ccad`. The comparison of the start conditions, the review of the changed existing tests, the sensitive-file check and `node dist/cli.js check` were not repeated. The supplied diff says partial diff coverage; the `workflows.ts` changes and the planned tests in the three files were read in full with `git diff` instead.
- **Corrected tests:** Compared with `028f3f9ff`, no assertion is lost. In `workflows.test.ts` only the set-up, a comment and the expected name of a run without an issue changed. The holder now has a run row and a recent step row, so each live-lock case fails when the start says `go`. The test writer reports checking this for 8 tests; I did not repeat that run.
- **`heldBy` and the unchanged lock:** The plan, build, debug and ship cases, and the diagnostics case, never asserted these, so the `Keep:` lines of attempt 1 named too much. This is no gap: the test matrix asks these cases only for the stop, and all five workflows share the lock code. The design case asserts both, and the two integration tests assert the unchanged lock, one of them for all five workflows. The test asked for with the `message` gap covers the rest.
- **Failure after the run opened:** The corrected case makes the status log read-only, which root ignores. It therefore needs the wrapper that `pnpm bkit:test:file` uses.
- **Gaps reproduced with `dist/cli.js` in a scratch repository:** `route: "go"` on exit 3, the doubled prefix, and the lock left after `--open-pr=abc`. The other two code gaps were confirmed by reading the code.
- **`--lock-held`:** One test still passes this flag and `--token` to `workflows start`, to prove that both are refused with exit 2. That is not a use of a removed flag, so Task 3 stands.
- **Unproven tests in the audit report (the owner answers them at the end of the build):** in `workflows.test.ts`, `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none`, `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid`, `workflows start releases the lock before the run opens and keeps it with its token after` and `workflows start resumes the open run and prints the step to continue at`; in `workflows.integration.test.ts`, `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held`.
- **`build-decision-1-1.md`:** It accepts the plan review (by the manager; assumed, not the owner's acceptance) and no gap, so none was waived on it.
- **`bkit-text-ceiling.json`:** Only `workflows.ceiling` changed, from 59108 down to 55281.
- **Outside the plan's files, still out of date:** `docs/deployments.md` lines 670 and 679, `.bkit/core/.bkit/README.md` line 26, and comments in `status-holes.ts` (line 1217) and `comply.ts` (line 134).
- **Refused command:** My first scratch-repository command contained a `git push` to a local scratch folder, and the guard refused it. Nothing was pushed, and the check was done without a push.

## Identified Gaps Log

7 gaps: 5 code gaps, 2 doc or ledger gaps. All seven stood at attempt 1, and none has been worked on yet.

TASK 1: `.bkit/core/engine/commands/workflow/workflows.ts` line 898, `startFromPrompt`: a plan with no parent design prints `parentMonth: null`, while the plan's output contract says `""` when none, as `parentFid` on the line above does. Change `inputs.parent?.month ?? null` to `inputs.parent?.month ?? ""`; the `null` in `startOutput` for the other workflows stays. Test to add in `workflows.test.ts`, in a block of its own: `/bkit-plan #101` in a `startRepo()` with no design file gives `route: "go"`, `parentFid: ""` and `parentMonth: ""` — Fixable: true
TASK 1: `.bkit/core/engine/commands/workflow/workflows.ts` line 879, the busy-lock stop in `startFromPrompt`: `message` is `busyMessage`, a log line ("workflow already running for X (workflow=Y, idle Ns)"). The owner no longer reads since when the lock is held, the last step, or when to start again, although `.bkit/core/.bkit/workflows.md` § Locks promises the same `message` as `locks acquire`. In `locks.ts`, move the sentence `locks acquire` builds ("{workflow} has held {fid} since ... and last stepped at ... Nothing changed; this run can start again once that run ends or has been idle 30 minutes.") into one exported helper, use it in both verbs, and keep `busyMessage` for the stderr line. Test to add in `workflows.test.ts`, in a block of its own, for all five workflows: with `otherRunHolds`, `message` contains "has held" and "Nothing changed", `heldBy` names the holder's workflow, and the lock file is unchanged — Fixable: true
TASK 1: `.bkit/core/engine/commands/workflow/workflows.ts`, `run.log` in the `start` verb: it adds `[bkit-workflows] ` although `ctx.log` already tags every line, so stderr shows `[bkit-workflows] [bkit-workflows] HEAD is detached: no current branch`. `docs/observability.md` names one prefix. Pass the line to `ctx.log` as it is; the `[bkit-{workflow}]` tag inside advisory lines stays. Test to add in `workflows.test.ts`: a start under `tracker = none` has `[bkit-workflows] Tracker not wired` in stderr and no `[bkit-workflows] [bkit-workflows]` — Fixable: true
TASK 2: `.bkit/core/engine/commands/workflow/workflows.ts` line 924: an invalid `--open-pr` leaves the lock behind. The value is checked after the lock is taken, and the verb rethrows a usage error before `releaseStartLock`. `DONE WHEN` asks for the release on any post-lock fatal error. Check the flag before the lock is taken (a positive whole number with an optional `#`, or `none`) and keep exit 2. Test to add in `workflows.test.ts`: a debug start on `feat/101-export-csv-report` with `--open-pr=abc` exits 2 and `locks()` is empty — Fixable: true
TASK 4: `.bkit/core/engine/commands/workflow/workflows.ts`, `startOutput` and the end of the `start` verb: a failed start prints `route: "go"` with its non-zero exit, and Step 1 of all five `.bkit/core/workflows/bkit-*.md` files checks `route` = `go` first and the non-zero exit last, so a failed start (exit 3, 4, 5, 7, 14 or 80) reads as `go`. The plan gives `route` only on exit 0, and `.bkit/core/.bkit/workflows.md` § Locks says an error exit prints no `route`. Set `run.out.route` to `null` before `ctx.emit` when the exit code is not 0; the key stays and the workflow files need no change. Say so in the `route` line of the verb's `output`, then run `pnpm cli:sync`. Test to add in `workflows.test.ts`: `route` is `null` on exit 3 (detached `HEAD`), 4 (two FIDs), 14 (open blocker) and 80 (`issue-fetch`) — Fixable: true
TASK 5: `.bkit/core/.bkit/workflows.md` line 1600 still lists the commit name `worktree-setup`; write `prepare-input`, and re-render the copy `.bkit/workflows.md` with `node dist/cli.js upgrade`. `docs/testing.md` line 890 still says "canonical 11 step keys" for `ship-invariants.test.ts`, whose `CANONICAL_SHIP_STEP_KEYS` now holds 10; write 10. No new test is needed — Fixable: true
TASK 5: `docs/decisions.jsonl`: the update of `test-suite-guard-reasons` is not written; its folded row still says "the 15 canonical `ship-*` keys never change". The ledger writer refuses this row to `bkit-build-plan-execute`, so a code fixer must not write it or get around the refusal. `bkit-utility-update-decisions`, which may write it, appends the update with `bkit ledgers append`: the `ship-*` keys follow the Step headings, per `1004-step-2-names-match-its-title` (ACTIVE, decided by the owner). No new test is needed — Fixable: true
