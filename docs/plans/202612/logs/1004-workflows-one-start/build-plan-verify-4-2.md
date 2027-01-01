Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 13, 14, 17, 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

`build-plan-verify-4-1.md`: `CONCERNS` with 4 gaps, all closed now. Each prompt that its gap lines quote was run again on the built command.

- **Gap 1, `SWITCH_TO` inside branch names and links:** closed. `claude/change-login to dev`, `feat/102-set-password to dev`, `change-password to dev` and the link case ship the right branch.
- **Gap 2, a `to` that does not belong to the verb:** closed. The noun cases and `set auto-merge and ship to dev` ship the feature branch. The fix caused the new gap below.
- **Gap 3, a merge target with a slash after `change`, `set` or `switch`:** closed. All four prompts ship the feature branch, not `release/2.0`.
- **Gap 4, a branch whose name ends in a cleaned character:** closed for the name as written and for `branch={name}`.

## Notes

Tasks 13, 14, 17 and 18 are satisfied. Task 16 has one gap: the fix of attempt 1 made the `switch`, `change` and `set` exception too narrow.

- **Evidence:** 245 prompts ran with `--post` on three builds (`dist/` at 9e9f5cc7d, at 7f4d10b38 after attempt 1, and now) in scratch repos for GitHub, Linear and no tracker. `workflows.test.ts` (411) and `fids.test.ts` (214) pass.
- **Checks that exit 0:** `bkit-check-dist.mjs --ref=HEAD` and `tools/instructions.ts` (report only). `bkit:text:ceiling check` printed `ok`.
- **Task 13:** a named or picked branch takes neither issue nor feature id from the checkout, for ship and debug. The base build made 2 tracker writes in those cases, and the build now makes none. Without a named branch both still use the checkout.
- **Tasks 14 and 18:** wrapped, punctuated and `origin/` forms ship the named branch, and `origin/dev` and `origin/main` stop.
- **Task 17:** `to`, `into` and `onto` before a name with a slash never ship that name, and `not {name}` asks.
- **Other workflows:** `debug` differed only by Task 13 in the prompts tried. The three `plan` and `design` prompts gave the same results on all builds.
- **For the fix of Task 16:** the closed form is right about nouns, so widen it and do not go back to attempt 1's pattern. The prompts of the last two test blocks must keep their results.
- **No gap under the manager's rule, but worth knowing:**
  - `#101 to release/1.0 & release/2.0` and `to release/1.0 / release/2.0` asked before and now ship `release/2.0`. The new question covers only `and`, `or` and a comma. `to release/1.0, then release/2.0` ships `release/2.0`, as before.
  - `#101 to dev and claude/fix-login` shipped `claude/fix-login` before and now asks.
  - `#101 go to claude/fix-login` and `switching to claude/fix-login` shipped that branch before and now ship the feature branch, because the name stands after `to`.
  - ``#101 `claude/done!` `` and `origin/fix/login-(v2)` ship the feature branch, as before. ``#101 `branch=claude/done!` `` shipped the feature branch before and now exits 3. Cleaning removes the last character of such names.
  - `#101 not the claude/fix-login` ships `claude/fix-login`, as before, because `not` is not directly before the name.
- **Test-first audit:** enforced, 0 gaps, 0 unproven, all 10 planned tests red and then green. No planned test was taken over, updated or already landed.
- **Extra tests:** the last two blocks are not in the plan. The task and remediation logs record them as seen failing first. Those red runs were not replayed.
- **Existing tests:** the group adds 311 lines to `workflows.test.ts` and removes none.
- **Files outside the tasks' own names:** `fids.ts` got 2 code lines for Task 13, which the task log names.
- **Deferral:** the one `LOW` row that the manager ordered is present (`ship-start-drops-or-repeats-on-rare-branch-word-forms`).
- **Decision records:** 1-4 is the owner's `Fix now` for Task 16. No record was used to accept a gap.
- **Not run:** the gates, `pnpm build`, lint and type checks. No Linear prompt with an issue was tried, and Jira was not tried.

## Identified Gaps Log

TASK 16: `.bkit/core/engine/commands/workflow/workflows.ts` `SWITCH_TO` — the closed form is now too narrow, so ordinary `switch`, `change` and `set` phrases read the named branch as a merge target, and ship goes on with the feature branch without a question. Two causes: only `it`, `over`, `back`, `the branch` and `this branch` may stand between the verb and `to`, and only a few words may stand before the verb. `/bkit-ship #101 set branch to claude/fix-login`, `change branch to claude/fix-login`, `now switch to claude/fix-login`, `can you switch to claude/fix-login`, `but switch to claude/fix-login` and `ship it but change the branch to claude/fix-login` shipped `claude/fix-login` at 9e9f5cc7d and after attempt 1, and now ship `feat/101-export-csv-report`. `switch from feat/101-export-csv-report to claude/fix-login` asked on both and now ships the feature branch. With `hotfix-login`, `set branch to`, `change branch to`, `now switch to`, `can you switch to` and `(switch to hotfix-login)` asked after attempt 1 and now ship the feature branch. Without an issue, `now switch to claude/fix-login` starts a new feature. DONE WHEN: after `switch`, `change` or `set`, a `to` names no merge target. The noun cases of attempt 1 (`ship the CSV change to dev`, `ship the config switch to dev`, `set auto-merge and ship to dev`) must keep their results — Fixable: true
