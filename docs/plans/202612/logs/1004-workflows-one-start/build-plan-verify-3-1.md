Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Both faults that the tasks name are fixed. Three edge cases remain, all in `workflows.ts`, so neither task is named as satisfied.

- **Evidence:** `workflows.test.ts` passes (309 of 309). The built `dist/cli.js` ran in scratch repos for GitHub, Linear and Jira, beside the `dist/` of b8a177136. Linear and Jira runs without credentials end at exit 80, so the saved issue in `start-state.json` was read there.
- **Task 11, met:**
  - `/bkit-ship #101 main` and `dev` return `stop` with the refusal, no lock and no tracker write. So does `main` after an issue answer.
  - `hotfix-login` is shipped, and two such branches are asked about.
  - `to dev`, `into main` and `to the main` do not stop the run.
  - `debug`, `plan` and `build` gave the same result as before on every prompt tried.
- **Task 12, met:** letters, a letter with its option text, a reference alone or after `use`, and a URL pick the issue. `not #101, use #102`, `B, not #101` and `not #101` ask again with no lock and no tracker write, on all three trackers. `stop`, and `continue` as the whole reply, behave as before.
- **The `continue` gap depends on a reading of `DONE WHEN`:** its "any other reply" sentence, taken alone, allows the new result. Its last sentence (`continue` works as now) and the question's own text do not, and they decided it.
- **Already landed:** `workflows start asks again when the answer names more than one issue` passed before any code. The tests step gave the reason that `answeredIssue` already returned no issue for a reply that names several.
- **Tests:** the code step added one `describe` block and changed no planned test.
- **Not gaps:**
  - `/bkit-ship #101 -> dev` stops with the refusal message, because only `to`, `into` and `onto` mark a merge target.
  - `/bkit-ship #101 hotfix-to main` does not stop, because the branch name ends in `-to`.
  - `B) #102` and `Q1: use #101` now ask again, as the wording of `DONE WHEN` requires.
- **Left out on instruction:** how a reply to the branch question picks a branch, and the answer `dev` that stays saved. The manager ordered a separate fix.
- **Not checked:** a compile of `workflows.ts` against `dist/` (the scratch check failed on a missing TypeScript function). The two diffs were compared by reading. No gate was run.

## Identified Gaps Log

TASK 11: `promptText` in `startFromPrompt` (.bkit/core/engine/commands/workflow/workflows.ts:874-883): ship drops the prompt's issue when a branch has the issue key as its name. Linear and Jira: with branches `ENG-101` and `feat/eng-101-export`, `/bkit-ship ENG-101 feat/eng-101-export` asks, and the answer `B` returns `route: "go"` with `issueId` `""` and "no issue named — running issue-less"; `/bkit-ship ENG-101 release-2` answered `B` does the same under `fid` `dev-release`. The filter on `bare` removes `ENG-101` from the text the issue is read from. At b8a177136 both prompts read issue `ENG-101`. Keep a word that is an issue reference, and add a test — Fixable: true
TASK 12: `answeredIssue` (.bkit/core/engine/commands/workflow/workflows.ts:649): `continue` no longer works as before. The `issue-reference` question says: name the issue as #N, its key or its URL. Then say "continue". The reply `#101 continue` (also `#101. Continue`, `ENG-102 continue`, and `#101 continue` to the `branch-rename` question) returned `go` on that issue at b8a177136 and now returns the same question without a reason. Read one reference followed only by `continue` as that reference, and add a test; `not #101 continue` still has to ask again — Fixable: true
TASK 12: `answeredIssue` (.bkit/core/engine/commands/workflow/workflows.ts:649): a reply without spaces that is more than one reference standing alone still picks an issue. `#101/#102`, `not:#101` and `!#101` return `go` with `issueId` `"101"`, a lock and tracker writes, and `!ENG-101` saves `ENG-101`; `DONE WHEN` wants `ask` and no saved issue. The code checks only for white space, then takes any reference found inside the word. Same result at b8a177136. Require the whole word to be the reference, and add a test — Fixable: true
