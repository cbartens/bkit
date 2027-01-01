Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 4, 5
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

- `build-plan-verify-1-1.md` (at `6ac72ccad`): `CONCERNS`, 19 gaps.
- `build-plan-verify-1-2.md` (at `bac4cfdcc`): `CONCERNS`, 7 gaps. All 7 are closed now.

## Notes

The seven gaps of attempt 2 are closed, and the fixes broke nothing that the checks cover. One gap is left: `workflows start` gives a refused worktree setup the wrong exit code. It was already there at attempts 1 and 2 and was missed, so Task 3, which attempt 2 called complete, is open again.

**The seven gaps of attempt 2**

<!-- prettier-ignore -->
| Gap | Now |
| --- | --- |
| `parentMonth` with no parent design | Prints `""`. New test, also seen with `dist/cli.js`. |
| Owner text on a held lock | `heldMessage` in `locks.ts` is used by `locks acquire` and `workflows start`. New test for all five workflows checks the message, `heldBy` and the unchanged lock. |
| Doubled `[bkit-workflows]` prefix | Printed once. New test, also seen with `dist/cli.js`. |
| Lock left after an invalid `--open-pr` | Checked before the lock is taken, exit 2 kept. New test, also seen with `dist/cli.js`. |
| `route: "go"` on a failed start | `null` on every non-zero exit that prints output. New test for exits 3, 4, 14 and 80; exits 3 and 7 seen with `dist/cli.js`. |
| `worktree-setup` and "11 step keys" in the docs | Corrected in `.bkit/core/.bkit/workflows.md`, its copy and both places in `docs/testing.md`. |
| Ledger row `test-suite-guard-reasons` | The new row changes only the sentence on the `ship-*` keys, in `description`. The writer's own fields differ, and it added `decided: {by: agent}`. It is not committed yet. |

**Checks run at `98a0c8fea` with the uncommitted ledger row, tests through `pnpm bkit:test:file`**

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| `workflows.test.ts` | 260 of 260 pass |
| `workflows.integration.test.ts` | 25 of 25 pass |
| `workflow-lock-snippet.integration.test.ts` | 48 pass, 5 skipped |
| 47 other test files: those the tasks name, files of the same name, `locks.test.ts` and `ledger-integrity.test.ts` | all pass; 3 skipped in `worktrees.integration.test.ts` |
| `bkit-check-dist.mjs --ref=HEAD`, `pnpm bkit:text:ceiling check`, `instructions.ts`, `cli-doc.ts`, `pnpm bkit:graph:check`, `node dist/cli.js check`, `help` | exit 0 |
| The two searches in Task 4's `DONE WHEN` and the `lock-held` search in Task 3's | as asked |

- **Old Step 1 and Step 2:** No condition is lost by the fixes. They change no workflow file and no clause, and `build-start-conditions.md` still names a place for each condition. Its references to `workflows.ts` after about line 920 now point two lines too far down.
- **How far the one gap reaches:** Every non-zero exit but 80 takes the same Failure Path and `reason` is right, so a run does not go the wrong way. The code and its help text are wrong. Exit 7 was seen; exit 13 was found by reading the code.
- **Diff read:** The supplied diff says partial diff coverage. This attempt read the fix commit and the `start` code in full, and kept attempt 2's review of the rest, which has not changed since.
- **Still says the ship keys are frozen:** The `summary` of `test-suite-guard-reasons` ("frozen ship step keys") and the comment in `ship-invariants.test.ts` at lines 389-392 ("KEYS may not"). No `DONE WHEN` asks for either, so this is no gap. Both contradict the owner's decision `1004-step-2-names-match-its-title` and are best corrected in a later doc pass.
- **Unproven tests in the audit report (the owner answers them at the end of the build):** in `workflows.test.ts`, `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none`, `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid`, `workflows start releases the lock before the run opens and keeps it with its token after` and `workflows start resumes the open run and prints the step to continue at`; in `workflows.integration.test.ts`, `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held`. `build-tests-old-code-1.md` shows that each fails on the old code because of the unknown flag `--prompt-file`, not at its later assertions. Nothing was waived on it.
- **`build-decision-1-1.md`:** It accepts the plan review (by the manager; assumed, not the owner's acceptance) and no gap, so none was waived on it.
- **`bkit-text-ceiling.json`:** Only `workflows.ceiling` changed, from 59108 down to 55281.
- **Outside the plan's files, still out of date as attempt 2 listed:** `docs/deployments.md` lines 670 and 679, `.bkit/core/.bkit/README.md` line 26, and comments in `status-holes.ts` and `comply.ts`.
- **Refused command:** The guard refused a branch switch in my scratch repository, which would have reproduced exit 13. I did not repeat it.

## Identified Gaps Log

1 gap, a code gap not named in an earlier attempt. The seven gaps of attempt 2 are closed.

TASK 3: `.bkit/core/engine/commands/workflow/workflows.ts` line 4912, the error handler of the `start` verb: a refused worktree setup exits 7 or 13 instead of 3. The plan (§ Architecture, `worktrees.ts`) maps every setup failure except ship on `dev` or `main` to `EXIT_START_SETUP` (3). The handler keeps any error whose code is 7 or 13, and `worktrees setup` uses the same numbers for other reasons: `EXIT_REFUSED` = 7 and `EXIT_SHARED_BUSY` = 13. So a refused setup is reported with the code for "logs in more than one month bucket, or a file the prompt names is missing", and a shared checkout held by another run with the code for a missing `--prompt-file`. Seen with `dist/cli.js`: a plan start that works in place on `dev` exits 7 with `reason` "adopt mode: current branch is dev". Turn an error thrown by `setupWorktreeForWorkflow` or `finishRebase` into `EXIT_START_SETUP` with its message, apart from the ship refusal; keep 7 for the month bucket and plan files and 13 for the two input files. Test to add in `workflows.test.ts`, in a block of its own: a design start whose setup is refused with `EXIT_REFUSED` (the main checkout already on `feat/{FID}`) exits 3, gives the refusal as `reason`, `route: null`, and leaves no lock — Fixable: true
