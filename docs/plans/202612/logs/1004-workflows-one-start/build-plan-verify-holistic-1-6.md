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

5 of 5 (18 tasks, 51 planned tests).

## Integration Gaps

0 integration gaps.

- **The merge of `dev` (`98a4e2ed1`):** every source and doc line that `dev` added is still there, apart from lines that had to follow this build: the sub-step numbers of Step 2, test calls that now use `openStart`, one sentence in `providers.md`, notes on a command that left Step 2, and generated counts. `origin/dev` holds nothing that the branch lacks.
- **`start` with `dev`'s new failure handover:** all five workflows ran on the built CLI in scratch repos with a `gh` stand-in, from `start` through `steps done`, `steps gate`, `workflows input`, `workflows fail` and `workflows handover` to a second `start`. Design, plan, build and debug also ran Step 2's `steps finish`. Each second run opened as run 2, and its input file held the failed run's handover.
- **Values held in Step 1:** no value that the five workflow files still use lost the line that holds it, compared with `dev` by a text search.
- **Groups 2 to 5 on the start command of group 1:** the prompts and answers of tasks 6 to 18 that were tried gave the result each task asks for.

## Previously Attempted

- Holistic attempts 1 and 4 left gaps, closed in `47efc7986` and `3ad215a8e`. Attempts 2, 3 and 5 passed.
- Groups 4 and 5 were added after attempt 5. Their last group reports passed (`build-plan-verify-4-4.md`, `build-plan-verify-5-1.md`).

## Notes

- **Judged:** the engine changes since attempt 5, the start command, the merge resolution and Steps 1 and 2 of the five workflow files were read. For tasks 1 to 12 the earlier judgement was checked again through the tests, the searches in `DONE WHEN` and the scratch runs, not by a new full read of the code.
- **Newest fix (`5c94d30a6`):** `to branch release/2.0` and `into the branch release/2.0` ship the feature branch, and `switch to branch claude/fix-login` and `change the base to branch release/2.0` ask. Its doc sentence matches the code.
- **Scratch runs:** 36 ship prompts, 6 replies to the issue question, branch answers (a letter, an option's text, a mistyped name and its correction), a worktree on another branch, the issue files of a newly picked issue on Linear and Jira, starts without an issue, starts without a tracker, a run where nobody can be asked, and a busy lock. No refused start that was checked left a lock.
- **Tests run, both exit 0:** 12 files with 1755 tests passed, `workflows.test.ts` among them, and 29 files with 2260 passed and 5 skipped. The skipped ones need `zsh`, which this machine does not have.
- **Planned tests:** all 51 names exist in their files.
- **Checks, all exit 0:** `bkit-check-dist.mjs --ref=HEAD`, `bkit:text:ceiling check`, `tools/instructions.ts` (report only), `bkit:graph:check`, `dist/cli.js check` and `tests plan-check` (0 problems; run with `--no-packing` and `--existence=report`).
- **Condition lines in Step 1:** design 8, plan 8, build 10, debug 9, ship 10. The limit is 10.
- **Before landing:** `.husky/pre-push` still has the four trial lines that give this branch the short push checks. They are outside the plan. The commit message of `ce8e3fcc1` says the owner approved them (Q18 A) and that the commit is reverted before the branch lands. No supplied decision record names them, so that approval was not confirmed here.
- **Word ceiling:** the `workflows` ceiling goes down from 59205 to 55352. Its `reason` is the one from `dev`.
- **Known and recorded, no gap:** `/bkit-ship hotfix-login` gets the feature id `hotfix-login-hotfix-login` (deferral, `LOW`). `/bkit-ship #102` from a checkout on another issue's branch ships that branch (`docs/failures.jsonl`, `MEDIUM`; the row says the code is also on `dev`).
- **Test-first audits:** the last report of each group is enforced with 0 gaps. The owner answers the five unproven tests of group 1 once, at the end of the build; each was left as `vacuous`:
  - Task 1: `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none`
  - Task 1: `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid`
  - Task 3: `workflows start releases the lock before the run opens and keeps it with its token after`
  - Task 3: `workflows start resumes the open run and prints the step to continue at`
  - Task 5: `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held`
- **Already landed:** task 12's `workflows start asks again when the answer names more than one issue` passed at the group's red run, because `answeredIssue` already returned no issue for such a reply.
- **Decision records:** 1-1 is the manager's `Accept` of the plan (assumed, not the owner's acceptance). 1-2 and 1-3 are `Try again`. 1-4 is the owner's `Fix now` for task 16. None was needed to accept a gap.
- **Probe corrections:** the first failure and handover calls used wrong flags, and the first Linear and Jira case had no feature rows. Both were run again with the right setup.
- **Side effect:** my engine calls added five `engine-call` rows to this run's `status.jsonl` (four `decisions answers`, one `tests plan-check`). They were left in place. The scratch repos were removed.
- **Not run:** the full suite, the holistic gate, `pnpm build`, `upgrade`, lint and type checks. The installed host copies were checked by text search and `dist/cli.js check`, not by rendering them again.
- **Read in part:** the earlier task, verify and remediation logs were searched for open items, not read in full, except the last reports and the directed fixes.
- **Diff:** partial diff coverage. The supplied file was read only at its head; the changes were read from git.

## Identified Gaps Log

None
