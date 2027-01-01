Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (12 tasks, 40 planned tests).

## Integration Gaps

0. The answer and branch reading of groups 2 and 3 fits the start command, the workflow files and the guide of group 1.

## Previously Attempted

- Holistic attempt 1 (`build-plan-verify-holistic-1-1.md`) left two gaps with one cause, closed in `47efc7986`.
- Holistic attempt 2 (`build-plan-verify-holistic-1-2.md`) passed at `47efc7986`, when the plan had one group.
- Group 2 passed in attempt 4 and group 3 in attempt 3.

## Notes

- **Judged:** the feature at `2b1d3846c`. I read the engine and guide changes since `47efc7986`, all of the `start` code, and Steps 1 and 2 of ship. I ran the tests added since then but did not read them line by line.
- **Carried over from attempt 2:** the workflow files, the prompts and `.bkit/instructions.md` did not change since then. I did not read Steps 1 and 2 of design, plan, build and debug in full again. Their shape tests, condition counts and command searches ran on the current commit.
- **Runs of `dist/cli.js` in scratch repositories, with a stand-in `gh`:**
  - **All five workflows, GitHub and Linear:** a prompt with two issues asks. `not #101, use #102` (GitHub), and `#1004` and `B, not ENG-101` (Linear), ask again. `B` picks the second issue.
  - **Resume:** the same call repeated, with the old answer file, prints `resumed: true` with the same feature id and lock token. There is one run row, and on GitHub one comment.
  - **Exit 80:** the answered issue survives the `issue-fetch` and `blocked-by` re-runs. In debug, the answered branch, the lock token and `[repro]` survive the `--open-pr` re-run.
  - **Ship:** the picked branch gets its own feature id. `main` and `dev` stop with no lock and no comment, and `to dev` does not stop. A branch without a slash ships and resumes in the same session.
  - **Refused branch:** exit 3 names both branches, leaves no lock and leaves the worktree as it was. The next answer, `A`, then starts.
  - **Other routes after an answer:** exit 14 on a blocked issue and exit 4 on several features leave no lock. `GITHUB_ACTION` turns each question into `stop`. `tracker = none` works for ship and debug.
- **Workflow files:** Step 1 has 8 to 10 condition lines per file. Steps 1 and 2 call none of the replaced commands. The route for `ask` also covers a question that is asked again.
- **Guide:** `.bkit/core/.bkit/workflows.md` describes the repeated question, the replaced answer and the new refusal. Its installed copy differs only in the version line.
- **Tests:** 44 named test files, each batch exit 0: 4224 passed, 14 skipped (5 in `workflow-lock-snippet`, 6 in `launch`, 3 in `worktrees`, all integration files). All 40 planned titles exist, each once in its file.
- **Checks, all exit 0:** `bkit-check-dist.mjs --ref=HEAD`, `bkit:text:ceiling check`, `tools/instructions.ts` (report only), `bkit:graph:check`, `dist/cli.js help`, `workflows start --help`, `dist/cli.js check`, and `tests plan-check` (0 problems). The searches of tasks 3 and 4 find only what the plan allows, plus the test that proves `--lock-held` is refused.
- **Limit, no gap:** `/bkit-ship hotfix-login` without an issue, started again from a new session, opens a second run named `dev-hotfix-login-b` on the same branch. The no-issue warning tells the owner to name the feature id instead, and `/bkit-ship dev-hotfix-login` did resume the first run.
- **Limit, already recorded:** a second session can take the lock before the first step row is written (`workflow-lock-is-reclaimed-before-the-first-step-row` in `docs/failures.jsonl`). I saw it in these runs.
- **Known, no gap:** the guide sentence on continuing an issue-less run (`guide-and-help-sentences-wrong-before-1004`), and the two `LOW` challenge findings in `docs/deferrals.jsonl`.
- **Left out on instruction:** how a reply to the branch question picks a branch, the saved answer `dev`, the `.husky/pre-push` lines, the approved protected edits and the five unproven tests of group 1.
- **Already landed (task 12):** `workflows start asks again when the answer names more than one issue` passed before any code, because `answeredIssue` already picked nothing for a reply that names several issues.
- **Decision records:** 1-1 is the manager's `Accept` of the plan (assumed, not the owner's acceptance). 1-2 and 1-3 are the manager's `Try again`. None accepts a gap.
- **Word ceiling:** workflows lowered from 59108 to 55255, `reason` unchanged. No gap.
- **Not run:** the full suite, the holistic gate, `pnpm build`, `upgrade`, lint and type checks.
- **Diff:** partial diff coverage. The source changes since attempt 2 were read from git.

## Identified Gaps Log

None
