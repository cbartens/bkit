Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 19, 21
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 6`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Tasks 19 and 21 are satisfied. Tasks 20 and 22 each have one gap, logged below.

Checks run:

- `workflows.test.ts` in full, once: 482 passed. The prompt-file test of `workflow-shape.test.ts`: 5 passed.
- `pnpm bkit:text:ceiling check`: ok, workflows 55352, the same total as at `a5c0516d2`.
- About 220 trial calls of the real `workflows start` from a temporary test file, now deleted from the checkout, and a comparison run of some of them on a scratch copy of `a5c0516d2`. They used the recording `gh` stand-in and local `origin` folders, not GitHub, Linear or Jira.
- Not run: `pnpm bkit:check:dist`, the group gate and the packed package check. `dist/` was only searched: it holds the new functions and none of the removed names.

The owner's order, row by row:

- Command, issue references, feature ids, quoted or `origin/` branches, `branch=` and `--branch=` in any letter case: known, except the two gaps.
- Unknown words (`to`, `not`, `switch`, `and`, `please`, `Dev`, `branch:x`, a `/tree/` URL, another `key=value`, a mistyped name): each asked, and none was dropped. `dev` and `main` were never offered.
- `dev` or `main` stops, two branches ask, and a missing `branch=` name exits 3: as ordered, except two branches that only `origin` has (gap of task 20).
- Unreadable `origin`: `claude/x`, `branch=claude/x` and `102-import` ask in ship.
- `102-import` from the checkout of #101 works on #102 in ship and debug, and `eng-102-import` does so on Linear (with and without a team) and on Jira (without a project). No trial had a configured Jira project.
- The removed names are gone. `fids.ts`, `workflows.ts` and `worktrees.ts` have 10181 lines together, 10186 before. They have 11 words more.

Old tests: no prompt disappeared, and each changed assertion stated the old behaviour. The four tests under `Taken over` follow the `TEST FIRST` of task 19.

Seen and not counted as gaps:

- `/bkit-ship issue #101 #102` starts on #101 without a word about `#102`, as before this group: the parser prefers the labelled form.
- `#101 102-import`, with `feat/102-import` on `origin`, now exits 3 (`embeds issue 102, not the run's issue 101`) in ship and debug. `a5c0516d2` was only tried for ship without that branch, and it went on with #101.
- `csv-import please` asks without offering `feat/csv-import`, because a bare feature id is not read as a branch name.
- `/bkit-ship 101 feat/101-export-csv-report` starts without a question but with an empty `issueId` when the feature has no log row, as before this group.

## Identified Gaps Log

TASK 20: a `feat/{issue id}-…` branch that only `origin` has is read as a feature id, not as a branch, so the prompt's branch is dropped. With `feat/102-import` and `claude/x` both only on `origin`, `/bkit-ship feat/102-import claude/x` (also in the other order, and with `#102` in front) returns `route: "go"`, `shipBranch: claude/x`, `fid: 102-import` with no question; after `git fetch` the same prompts ask `more than one branch`. `/bkit-ship feat/102-import please` and `#101 feat/102-import please` ask but do not offer `feat/102-import`. Cause: in `readShipPrompt` (`.bkit/core/engine/commands/workflow/workflows.ts`) the line `else if (fid !== undefined && fidNamed(fid)) fids.add(fid)` runs before `branch ??= names.find(lookup.has)`, and `fidNamed` has already fetched the branch. A word written `feat/{FID}` must count as a branch when that branch exists on `origin`; add a test with both names only on `origin` — Fixable: true
TASK 22: `/bkit-ship {FID} {REF}` asks on Linear and Jira when no team or project is configured (`team` and `project` are null by default). `/bkit-ship eng-101-export ENG-101` and `/bkit-ship feat/eng-101-export ENG-101` return `askKind: "branch-select"` with "the prompt has words that ship does not know (ENG-101)", although `/bkit-auto` sends exactly this form and the order says it must start without a question; at a5c0516d2 both started without one (the bare form on a newly made feature id, because the trial had no log folder for it). Cause: `issueRefs` puts a bare key without a configured prefix in `skipped`, and `readShipPrompt` reads only `explicit` and `bare`. The key can follow the rule of the bare number: known when it is the issue of a feature id that the prompt names; add a test for both trackers without a team — Fixable: true
