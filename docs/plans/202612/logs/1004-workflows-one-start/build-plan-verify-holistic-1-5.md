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

0 integration gaps. The fix for TASK 11 (group 3) changes the issue reader in `fids.ts` that the `start` command of group 1 and the answer handling of group 2 also use, and both gave the same results as the build at `e40e61818`, apart from the intended change for longer references in `ship` prompts. `ledgers.ts`, the other caller of `issueRefs`, gets unchanged results, and `ledgers.test.ts` passes. The integration between the groups outside this fix was not checked again: attempt 4's result of 0 integration gaps is carried over.

## Previously Attempted

- Holistic attempt 1 left two gaps, closed in `47efc7986`. Attempts 2 and 3 passed.
- Holistic attempt 4 judged `e40e61818` and left one gap in TASK 11. Commit `3ad215a8e` closes it.

## Notes

- **Judged:** the fix `3ad215a8e` was read in full, with the `start` code around it. Attempt 4's judgement is carried over for everything else, because the fix changes only `fids.ts`, `workflows.ts`, `workflows.test.ts`, their built files, and generated or ledger rows.
- **The gap is closed:** every form that attempt 4 named now ships `hotfix-login` without a question, on GitHub, Linear and Jira, with and without a configured key. So do the same forms in bold, quotes or brackets, over two lines, after the branch word, in a GitHub Actions run, and with no tracker.
- **Readers unchanged:** `issueRefs` gave the same result as the build at `e40e61818` in all 490896 comparisons (20454 texts, among them up to 400 of this repo's Markdown files, 4 trackers, 6 scopes). `parsePromptIssues` gave the same result in all 2800 comparisons (7 repos, 400 texts each).
- **Start command:** 192 cases ran on the built `dist/cli.js` and on the build at `e40e61818`. 17 more, on link forms, ran against the build at `2b1d3846c`.
  - Against `e40e61818`, the result changed only for prompts with a longer reference. Each changed from a question, or a stop in GitHub Actions, to the right branch, with one exception, which is the next point.
  - `/bkit-ship issue #101` with a branch named `issue` shipped `issue` before the fix. It now ships the feature branch, as the rule asks.
  - Still asked: `not hotfix-login`, `fix the docs first` and other sentences next to a longer reference. No lock was left and nothing was posted.
  - Still stopped: `dev` and `main`. Still ignored: merge targets after `to`, `into` and `onto`.
  - The answers of message 2, and `debug`, `plan`, `design` and `build`, gave the same results on both builds.
- **No gap, for information:** these prompts ask, and shipped `hotfix-login` at `2b1d3846c`. The `issue-id-extraction` row of `.bkit/core/.bkit/trackers.md` does not list these forms, and the question is safe, so this is a judgement and not a broken rule. In a GitHub Actions run the question is a stop.
  - A Markdown link: `[#101](https://github.com/o/r/issues/101) hotfix-login`, and the same on Linear. On Jira it ships.
  - `issue` before a link: `issue https://github.com/o/r/issues/101 hotfix-login`.
  - References joined by a comma without a space: `#101,#101 hotfix-login`, `issue #101,#102 hotfix-login`, and `#101,#102 hotfix-login` after the issue question is answered.
  - A link to another repo's issue: `https://github.com/x/y/issues/101 #101 hotfix-login`.
- **Carried over from attempt 4, for information:** its three "No gap" remarks still stand. They were not probed again.
- **Tests run:** `workflows.test.ts` (366 passed), `fids.test.ts` and `ledgers.test.ts` (403 passed), all exit 0. The fix adds 89 lines to `workflows.test.ts` and removes none. All 40 planned test names exist in their files. The other files that attempt 4 ran were not run again.
- **Red run:** the fix log records 16 new cases failing before the code. This was not replayed as a test run, but the build at `e40e61818` asks on the same forms.
- **Checks, all exit 0:** `bkit-check-dist.mjs --ref=HEAD`, `bkit:text:ceiling check`, `tools/instructions.ts` (report only), `bkit:graph:check`, `dist/cli.js check` and `tests plan-check` (0 problems; run with `--no-packing` and `--existence=report`). `bkit:graph:check` first exited 1 while my throwaway test file was in the tree, and passed after I removed it.
- **Probe corrections:** the first probe runs used the wrong output flag and a `gh` stand-in that could not load. Their results were discarded and the cases run again.
- **Deferrals:** the four rows are present and `LOW`.
- **Side effect:** my engine calls added four `engine-call` rows to this run's `status.jsonl` (three `decisions answers`, one `tests plan-check`). They were left in place. The throwaway test file and scratch repos were removed.
- **Word ceiling:** unchanged since attempt 4.
- **Decision records:** 1-1 is the manager's `Accept` of the plan (assumed, not the owner's acceptance). 1-2 and 1-3 are `Try again`. None was needed to accept a gap.
- **Left out on instruction:** the `.husky/pre-push` lines, the approved protected edits, the four deferred behaviours and the five unproven tests of group 1.
- **Not run:** the full suite, the holistic gate, `pnpm build`, `upgrade`, lint and type checks.
- **Read in part:** the earlier task, verify and remediation logs were searched for open items and verdicts, not read in full, except attempt 4's two logs.
- **Diff:** partial diff coverage. The fix was read from git.

## Identified Gaps Log

None
