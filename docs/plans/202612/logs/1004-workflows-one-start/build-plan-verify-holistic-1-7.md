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

- **The newest fix (`a555ce675`) with the other groups:** the new question uses the same question, answer and saved state as groups 2 to 4. In scratch repos, the letter, a branch name, `stop`, a mistyped name, `dev` and a reply that rules a branch out each gave the result that tasks 8 and 11 ask for.
- **The start command with the steps after it:** for all five workflows, `start`, `steps done`, `steps gate`, `workflows input`, `workflows fail` and a second `start` ran on the built CLI. The second run opened as run 2. Another session got `route` = `stop` while the first held the lock.

## Previously Attempted

- Holistic attempts 1 and 4 left gaps, closed in `47efc7986` and `3ad215a8e`. Attempts 2, 3, 5 and 6 passed.
- Since attempt 6 (judged at `a6bd2039e`), the only source change is the directed fix `a555ce675`.

## Notes

- **Judged:** commit `c8c819a52`. I read the fix in full, the code of `start`, and Steps 1 and 2 of the five workflow files. For the other engine files of tasks 1 to 5, I relied on the tests, the searches in `DONE WHEN` and the scratch runs, not on a new full read.
- **The newest fix, met:** `/bkit-ship #102` from a checkout on the branch of #101 now asks, and offers only the `feat/102-` branches.
  - It leaves no new lock and posts nothing before the answer. After `A`, it ships `feat/102-import` with one comment on #102 and none on #101. The same call repeated resumes that run.
  - It also asks from a linked worktree, on Linear and Jira, and with `to dev` in the prompt. In a GitHub Actions run it stops.
  - There is still no question when `feat/{FID}` exists, also only on `origin`, from `claude/x` or `dev`, or when the prompt names another branch. `debug` and `tracker = none` are unchanged.
- **Plan text and the owner's answer:** the plan says that ship without a named branch never asks which branch to take. The fix adds one exception, which the owner ordered with "Q140 A" (https://github.com/cbartens/bkit/issues/1004#issuecomment-8301372318). I read that comment, and the fix matches it. So this is no gap. Both guide sentences name the exception.
- **Related case, no gap:** `/bkit-ship 102-import-csv-report` from the checkout of #101 still ships the branch of #101 with a warning, when that feature has a log but no row in `.bkit/issues.jsonl` and no branch. The run then has no issue, so the fix does not apply. With the feature row, ship asks. I did not add this to a ledger.
- **Tasks 6 to 18:** 29 ship prompts, and replies to the branch and issue questions, gave the result each task asks for. For task 15 I relied on its planned test, because my scratch case stopped before the second issue.
- **Tests run, both exit 0:** 6 files with 1633 passed, `workflows.test.ts` in full among them, and 40 files with 3015 passed and 5 skipped. `zsh` is not installed here, which attempt 6 gave as the reason for the 5 skips.
- **Planned tests:** all 51 names exist, each once in its file. The number of matrix rows fits each task; task 4 has one more row, for an existing test that it updates.
- **Checks, all exit 0:** `bkit-check-dist.mjs --ref=HEAD`, `bkit:text:ceiling check`, `tools/instructions.ts` (report only), `bkit:graph:check`, `dist/cli.js help`, `workflows start --help`, `dist/cli.js check` and `tests plan-check` (0 problems; run with `--no-packing` and `--existence=report`).
- **Searches of tasks 3 and 4:** they find only what the plan allows, plus the test that proves `--lock-held` is refused.
- **Condition lines in Step 1:** design 8, plan 8, build 10, debug 9, ship 10. The limit is 10.
- **Before landing:** `.husky/pre-push` still has the four trial lines that give this branch the short push checks. They are outside the plan. Attempt 6 reports that a commit message says the owner approved them and that they are reverted before landing. I did not check that.
- **Word ceiling:** the `workflows` ceiling goes down from 59205 to 55352, with the `reason` from `dev`.
- **Test-first audits:** the last report of each group is enforced with 0 gaps. The owner answers the five unproven tests of group 1 once, at the end of the build:
  - Task 1: `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none`
  - Task 1: `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid`
  - Task 3: `workflows start releases the lock before the run opens and keeps it with its token after`
  - Task 3: `workflows start resumes the open run and prints the step to continue at`
  - Task 5: `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held`
- **Already landed:** task 12's `workflows start asks again when the answer names more than one issue` passed at the group's red run, because `answeredIssue` already returned no issue for such a reply.
- **Decision records:** 1-1 is the plan review, 1-2 and 1-3 are verify pauses, and 1-4 holds the owner's `Q127 B` for task 16. None was needed to accept a gap. I read the files and did not run `decisions answers`.
- **Known and recorded, no gap:** another session can take the lock before the run's first step row (`workflow-lock-is-reclaimed-before-the-first-step-row` in `docs/failures.jsonl`). My first five-workflow probe ran into it, so I repeated that probe without the extra session.
- **Side effect:** my `tests plan-check` call added one `engine-call` row (07:44:45Z) to this run's `status.jsonl`. It was left in place. The scratch repos were removed.
- **Not run:** the full suite, the holistic gate, `pnpm build`, `upgrade`, lint and type checks. That the fix's tests failed before the code is taken from its report.
- **Read in part:** the output of the task and remediation logs was cut, so I saw only its start and end. Of the earlier group reports I read the end of 5-1 and the verdict lines of the rest.
- **Diff:** partial diff coverage. The supplied file was read only at its head; the changes were read from git.

## Identified Gaps Log

None
