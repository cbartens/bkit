Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 12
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

Attempt 1 (`build-plan-verify-3-1.md`) ended `CONCERNS` with three gaps; 893551462 holds the fixes.

- **Gap 1, ship drops the prompt's issue:** closed for the prompts it named, on Linear and Jira. One form is still open and is logged below.
- **Gap 2, `#101 continue`:** closed. `not #101 continue` asks again.
- **Gap 3, a reference inside a longer word:** closed for `#101/#102`, `not:#101`, `!#101` and `!ENG-101`, and also for `-#101`, `~#101` and `#101-#102`.

## Notes

TASK 12 is satisfied. TASK 11 does what its `DONE WHEN` says, but its code still loses the issue of one kind of prompt that worked before the group, so it is not named as satisfied.

- **Evidence:** `workflows.test.ts` passes (317 of 317). The built `dist/cli.js` and the `dist/` of b8a177136 ran side by side in scratch repos for GitHub, Linear, Jira and no tracker, with `--post` and a stand-in `gh`. Linear and Jira runs read their issue from saved session files.
- **Task 11, checked:**
  - `main` and `dev` return `stop` with the refusal, no lock and no tracker write. This also holds after an issue answer, beside another branch name, and when the feature's worktree already exists.
  - `to dev`, `into main` and `to the main` do not stop the run.
  - `hotfix-login` is shipped, and two branch names are asked about. When the feature's worktree is on another branch, `hotfix-login` ends at exit 3 with the mismatch named.
  - `debug`, `plan`, `build` and `design` gave the same result as before on every prompt tried.
- **Task 12, checked:** letters, a letter with its option text, and a reference or URL alone, after `use` or before `continue` pick the issue. `not #101, use #102`, `B, not #101` and `not #101` ask again with no saved issue, no lock and no tracker write, on all three trackers. `stop`, `C` and `continue` alone behave as before, and so do `stop` and `continue` in debug's branch question.
- **How rare the open gap is:** it needs a branch named exactly like the issue, a second branch in the prompt, and the `issue KEY-N` form without a configured key, or `GitHub issue: N`. bkit's own hint tells users without a key to write `issue KEY-N`.
- **Not gaps, because `DONE WHEN` lets any other reply ask again:** `issue #102`, `issue ENG-102`, a Markdown link, `B) #102`, and `A) Use #101 ...` typed with the three dots now repeat the question. At b8a177136 they picked the issue. No wrong issue is started.
- **Already landed:** `workflows start asks again when the answer names more than one issue` passed before any code. The tests step gave the reason that `answeredIssue` already returned no issue for a reply that names several.
- **Tests and files:** the group only adds lines to `workflows.test.ts`, and no word limit file changed.
- **Left out on instruction:** how a reply to the branch question picks a branch, and the answer `dev` that stays saved. The manager ordered a separate fix.
- **Not checked:** a build of `workflows.ts` against `dist/`. The two diffs were compared by reading. No gate was run.

## Identified Gaps Log

TASK 11: `promptText` in `startFromPrompt` (.bkit/core/engine/commands/workflow/workflows.ts:883-891): the fix for attempt 1's first gap does not cover an issue that is a reference only together with the word before it. After a branch answer, ship still drops it. Linear and Jira with no team or project key set, branches `ENG-101` and `release-2`: `/bkit-ship issue ENG-101 release-2` asks, and the answer `B` returns `route: "go"` with `issueId` `""` and `fid` `dev-release-issue`. GitHub, branches `101` and `release-2`: `/bkit-ship GitHub issue: 101 release-2` answered `B` returns `issueId` `""` and `fid` `dev-release-github-issue`. At b8a177136 these prompts read `ENG-101` and `101`. The filter parses each word alone, and `ENG-101` without a configured key, or `101`, counts only after `issue`. Judge the word in the whole prompt (for example, keep it when removing it changes the issues the prompt names), and add a test — Fixable: true
