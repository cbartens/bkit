Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (12 tasks, 40 planned tests).

## Integration Gaps

0. The one gap belongs to TASK 11 alone.

## Previously Attempted

- Holistic attempt 1 left two gaps, closed in `47efc7986`. Attempts 2 and 3 passed.
- Since attempt 3 (`2b1d3846c`), the only source change is the manager-directed fix `741065878`.

## Notes

- **Judged:** the fix `741065878` and its rows were read in full, with the `start` code around them. The result of attempt 3 is carried over for everything else, because no other engine, workflow or guide file changed since then.
- **Probes:** 206 prompts with 116 replies in throwaway repos, on GitHub, Linear, Jira and no tracker. 28 of these prompts ran on the built `dist/cli.js`, and again on the `dist/` of 2b1d3846c for comparison. The old copy lacked one hook file, so its runs ended after the setup; the branch it picked was already printed.
- **Message 2 (answers), met:**
  - `B, not feat/101-one`, `not feat/101-one` and `B feat/101-one` get the same question again, with nothing saved, no lock and no tracker write, in ship and debug.
  - A letter alone, a letter with its option's text, the option's text, and one name alone, as `branch=`, or after `use` or `use branch` pick the branch.
  - After `dev` or `main`, ship stops and drops the answer, and a later `B` ships `feat/101-two`.
  - One word that names no branch still exits 3 in ship.
- **Message 3 (ship prompts), met except for the gap below:**
  - A name after `to`, `into` or `onto` is ignored, also with `the`, in quotes, in bold or on the next line.
  - `/bkit-ship ENG-101` ships `feat/eng-101-title` when a branch `ENG-101` exists.
  - `not hotfix-login` and `fix the docs first` ask, and offer the issue's feature branch too.
  - `hotfix-login.`, `main.` and `B. continue` are read.
  - `debug` still ignores a word without a slash.
- **Tests named in the messages:** all exist in the last describe block of `workflows.test.ts` and pass. The fix only adds lines to that file. That the tests failed before the code was not checked.
- **Deferrals:** the four are recorded as `LOW` and `OPEN`. The row on lower-case keys has a second version that corrects its source. The `directed-fix` row has `by: manager`.
- **Guide:** the `start-state.json` bullets of `.bkit/core/.bkit/workflows.md` match the behaviour, and the installed copy differs only in the version line.
- **No gap, for information:**
  - `B Use branch feat/101-two` and `B — Use branch feat/101-two`, without `)`, `.` or `:` after the letter, ask again. Both picked B before the fix. `B Use #102` does the same for issues, and message 2 asks for the same rule there.
  - When another live run holds the feature of the picked branch, ship stops and the answer stays saved, so a later `B` in that session is not read. The branch was not refused, and this is older than the fix.
  - With no Linear team or Jira project configured, `/bkit-ship ENG-101` ships the branch `ENG-101`, because a bare key is not an issue there and the run has none.
- **Tests run:** 17 named files, all exit 0: 2347 passed, 5 skipped (in `workflow-lock-snippet.integration.test.ts`).
- **Checks, all exit 0:** `bkit-check-dist.mjs --ref=HEAD`, `bkit:text:ceiling check`, `tools/instructions.ts` (report only), `bkit:graph:check`, `dist/cli.js check` and `workflows start --help`. `tests plan-check` printed its group table; its exit code was not recorded.
- **Side effect:** `tests plan-check` added one `engine-call` row (19:38:24Z) to this run's `status.jsonl`. It was left in place.
- **Word ceiling:** workflows lowered to 55255. No gap.
- **Decision records:** 1-1 is the manager's `Accept` of the plan (assumed, not the owner's acceptance). 1-2 and 1-3 are `Try again`. None accepts the gap.
- **Left out on instruction:** the `.husky/pre-push` lines, the approved protected edits and the five unproven tests of group 1.
- **Not run:** the full suite, the holistic gate, `pnpm build`, `upgrade`, lint and type checks.
- **Diff:** partial diff coverage. The fix was read from git.

## Identified Gaps Log

TASK 11: ship asks which branch is meant although the prompt holds only the command, an issue reference and a branch word, when the reference is written in a documented form of more than one plain word: `/bkit-ship issue ENG-101 hotfix-login` (Linear and Jira, with and without a configured key), `issue #101 hotfix-login`, `GitHub issue: 101 hotfix-login`, `<github_issue>101</github_issue> hotfix-login`, `<id>ENG-101</id> hotfix-login`. The rule lets ship use the word without a question when the prompt holds nothing else than the command, issue references, `key=value` options and the word `branch`; at 2b1d3846c these prompts shipped `hotfix-login`. In a GitHub Actions run the question becomes a stop. Cause: `shipPromptBranches` (`.bkit/core/engine/commands/workflow/workflows.ts:746`) tests each word alone with `answeredIssue`, while `issueRefs` in `fids.ts` and the `issue-id-extraction` row of `.bkit/core/.bkit/trackers.md` also read these longer forms. — Fixable: true
