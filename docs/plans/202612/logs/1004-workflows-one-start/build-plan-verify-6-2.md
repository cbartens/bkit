Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 19, 20, 21, 22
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

`build-plan-verify-6-1.md`: `CONCERNS`, two gaps (tasks 20 and 22). `build-plan-gaps-remediate-6-1-log.md` fixed both and left the bare-number question open, which the owner answered with "Q154 B" (task 23).

## Notes

Tasks 19 to 22 are satisfied, and both gaps of attempt 1 are closed. Task 23 has one gap, logged below; its ordinary cases work as ordered.

Checks run:

- `workflows.test.ts` in full, once: 498 passed. `question-option-format.test.ts` and `workflow-shape.test.ts` in full: 542 passed, the bare-number test that failed in attempt 1 among them.
- `pnpm bkit:text:ceiling check`: ok, workflows 55352. `bkit-text-ceiling.json` is unchanged since `a5c0516d2`.
- Trial calls of the built `dist/cli.js` in throwaway repos, some of them repeated with the builds of `a5c0516d2` and `3de6f0e5d`. They used a recording `gh` stand-in and local `origin` folders. Linear and Jira were not reachable, so a start with a Linear or Jira issue was only followed to its exit 80.
- Not run: `pnpm bkit:check:dist`, the group gate and the packed package check.

Gaps of attempt 1:

- Task 20: two branches that only `origin` has now ask in every order tried, and `feat/102-import please` offers `feat/102-import`.
- Task 22: `{FID} {REF}` starts without a question on Linear and Jira with no team or project. `ENG-999` next to that feature id asks.

Task 23, as ordered:

- `101`, also quoted, in brackets or with a full stop, asks for the issue from `dev` and from four other checkouts on GitHub, and from `dev` and another issue's checkout on Linear and Jira, with and without a team or project. No lock was taken, and no write was made in the GitHub trials that counted them.
- The replies `#101`, `101` and `#102` start that issue on GitHub. `yes` and a branch name ask again, and `stop` stops. On Linear and Jira `#101` and `101` ask again, and the key is accepted.
- `101 102`, `101 101`, `101 dev`, `101 branch=x`, `101 and 102`, `101 into dev`, `feat/x 101` and `#101 102` keep the branch question.
- A headless run stops with the question as its message. An unreadable `origin` still asks for the issue.
- No existing test line was removed since attempt 1. `fids.ts`, `workflows.ts` and `worktrees.ts` have 10185 lines together, 10186 before the group; they have 93 words more.

Seen and not counted as gaps:

- With no tracker, `/bkit-ship 101` gets the branch question, as `workflows.md` says. `plan` and `debug` start without an issue there.
- With a log folder named `101`, ship, plan and debug all start on the feature `101`, as at `a5c0516d2`. bkit never makes such a name itself.
- `#101 feat/101` exits 3, as at `a5c0516d2`.

Audit report, `Taken over`: the tests `stops ship when the prompt names dev or main without branch=`, `ignores a merge target with a slash`, `ships a branch word next to a merge target` and `ignores a merge target with a slash in its name` follow the `TEST FIRST` of task 19. It lists no gap and no unproven test.

## Identified Gaps Log

TASK 23: a lone bare number is read as a feature id or a branch before the number rule, so `/bkit-ship 101` does not reach or follow the issue question when a branch carries that number. (1) With a `feat/101` branch (also next to `feat/101-export-csv-report`, and from the checkout of `feat/101`), `/bkit-ship 101` exits 3 into the Failure Path with `prompt FID: FID "101" does not match the github shape`, and the answer `#101` exits 3 too; at a5c0516d2 ship asked for the issue and `#101` started the run (from the checkout of `feat/101` it started without asking), and plan and debug still ask from `dev`. (2) With a branch named `101`, here or only on `origin`, ship asks for the issue, but the answer `#101` then ships the branch `101`, even when `feat/101-export-csv-report` exists; `/bkit-ship #101` in the same repo and a5c0516d2 both ship `feat/101-export-csv-report`. Cause: in `readShipPrompt` (`.bkit/core/engine/commands/workflow/workflows.ts`) a digits-only word meets `names.find(lookup.here)` and `lookup.has(`feat/${fid}`)` before `ids.push(word)`, so `lone` stays false. Under "Q154 B" (decision key: the owner's answer to Q154, 2 January 2027) a number that is the prompt's only word is the issue question and picks no branch; add a test for both branch names with the answer `#101`, and correct the exception in `.bkit/core/.bkit/workflows.md` § Branch eligibility, which says "a bare number that is none of these" — Fixable: true
