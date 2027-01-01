Verdict: PASS
Failures: 0
Fixable: false
Tasks: 11, 12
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

- **Attempt 1** (`build-plan-verify-3-1.md`) ended `CONCERNS` with three gaps, fixed in 893551462. They stay closed.
- **Attempt 2** (`build-plan-verify-3-2.md`) ended `CONCERNS` with one gap: after a branch answer, ship lost an issue that counts only with the word before it. 750e9ac21 closes it.

## Notes

Both tasks are satisfied, and no gap is left.

- **Evidence:** `workflows.test.ts` passes (321 of 321). The built `dist/cli.js` ran in scratch repos for GitHub, Linear, Jira and no tracker. The ship and debug prompts also ran on the `dist/` of b8a177136 for comparison.
- **What changed since attempt 2:** 750e9ac21 changes one part of `workflows.ts`, the text that is left of a ship prompt after a branch answer (`withoutBareBranches`), and adds one test block. The answer code of TASK 12 is unchanged.
- **The gap of attempt 2:** closed. `/bkit-ship issue ENG-101 release-2` (Linear and Jira without a configured key) and `/bkit-ship GitHub issue: 101 release-2` keep their issue after `A` and after `B`. In 20 Linear and Jira prompts and 10 others, each run that reached `go` after the answer had the same issue as b8a177136.
- **Task 11:**
  - `main` and `dev` return `stop` with the refusal, no lock and no tracker write, also beside another branch name and after an issue answer.
  - `to dev`, `into main` and `to the main` do not stop the run.
  - `hotfix-login` is shipped when it is local, on `origin` or both, and two such names are asked about.
  - `debug` gave the same result as b8a177136 on all 27 prompts tried.
- **Task 12:** 27 replies ran on each of the three trackers.
  - Letters, a letter with its option text, and a reference alone, after `use` or before `continue` pick the issue.
  - `not #101, use #102`, `B, not #101`, `not #101` and nine similar replies repeat the same question with no saved issue, no lock and no tracker write.
  - `stop` and `C` stop, and `continue` alone asks again. Attempt 2 compared these with b8a177136, and that code is unchanged.
  - Linear and Jira runs have no credentials here and end at exit 80 after a pick, so the saved issue in `start-state.json` was read there.
- **Already landed:** `workflows start asks again when the answer names more than one issue` passed before any code. The tests step gave the reason that `answeredIssue` already returned no issue for a reply that names several.
- **Tests and files:** the group only adds lines to `workflows.test.ts`, and no word limit file changed.
- **Left out on instruction:** how a reply to the branch question picks a branch, and the answer `dev` that stays saved. The manager ordered a separate fix.
- **Not checked:** a rebuild of `dist/`. Its diff was compared with the one of `workflows.ts` by reading. No gate was run.

## Identified Gaps Log

None
