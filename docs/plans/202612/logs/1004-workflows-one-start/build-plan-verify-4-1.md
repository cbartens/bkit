Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: 13, 14, 18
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

None

## Notes

Tasks 13, 14 and 18 are satisfied. Tasks 16 and 17 have four gaps with two causes: the `switch`, `change` and `set` exception (`SWITCH_TO`) reaches too far, and a name that ends in a cleaned character is lost.

- **Evidence:** about 215 prompts ran with `--post` on the built `dist/cli.js` and on the `dist/` of 9e9f5cc7d, in scratch repos for GitHub, Linear and no tracker. `workflows.test.ts` (379) and `fids.test.ts` (214) pass.
- **Checks, both exit 0:** `bkit-check-dist.mjs --ref=HEAD` and `tools/instructions.ts` (report only). `bkit:text:ceiling check` printed `ok`.
- **Right on the built command:**
  - **Task 13:** a named or picked branch takes neither issue nor feature id from the checkout, for ship and debug, and nothing is written to #101. Without a named branch both still use the checkout.
  - **Tasks 14 and 18:** wrapped, punctuated and `origin/` forms ship the named branch, and `origin/dev` and `origin/main` stop.
  - **Tasks 16 and 17:** the planned phrases behave as the plan says, and `not {name}` asks.
  - `debug` differs only by Task 13, and the `plan`, `design` and `build` prompts tried gave the same results on both builds.
- **For the fix of `SWITCH_TO`:** `switch to hotfix-login`, `set the branch to hotfix-login`, `change to hotfix-login` and the three noun cases of the last test block must keep their results.
- **No gap under the manager's rule, but the result changed or is worth knowing:**
  - `#101 to release/1.0 and release/2.0` (also with `or`) asked before and now ships `release/2.0`. Only the first name stands after `to`, and the rule uses a name with a slash in a sentence. This one can merge a release branch without a question.
  - `#101 to branch release/2.0`, `into the branch release/2.0` and `against release/2.0` ship `release/2.0`, as before. The rule names only `to`, `into` and `onto`, also with `the`.
  - `#101 set the base to dev` and `change the target to main` shipped the feature branch and now stop. `set the base branch to release/2.0` ships `release/2.0`, as before. The rule says that a `to` after these verbs names no target.
  - `/bkit-ship to feat/102-import` and `go on to feat/101-export-csv-report` shipped that branch and now start a new feature, because the name after `to` is the target.
  - `#101 not branch claude/fix-login` ships `claude/fix-login`, as before, because `not` is not directly before the name.
  - `#101 that is what I refer to. claude/fix-login` shipped that branch and now ships the feature branch, because the full stop after `to` is cleaned away.
  - With two features logged for #101, `#101 claude/b` from a checkout on `feat/101-export` now exits 4. Task 13 takes the feature id away from the checkout.
- **Test-first audit:** enforced, 0 gaps, 0 unproven, all 10 planned tests red and then green. No planned test was taken over, updated or already landed.
- **Extra tests:** the last block (3 noun cases) is not in the plan. The task log records it as a correction, seen failing first. That red run was not replayed.
- **Existing tests:** the group adds 245 lines to `workflows.test.ts` and removes none.
- **Files outside the tasks' own names:** `fids.ts` got 2 code lines for Task 13, which the task log names.
- **Deferral:** the one `LOW` row that the manager ordered is present (`ship-start-drops-or-repeats-on-rare-branch-word-forms`).
- **Decision records:** 1-4 is the owner's `Fix now` for Task 16. 1-1 is the manager's `Accept` of the plan (assumed, not the owner's acceptance). None was used to accept a gap.
- **Side effect:** the four `decisions answers` calls may have added `engine-call` rows to this run's `status.jsonl`, which already had uncommitted changes.
- **Not run:** the gates, `pnpm build`, lint and type checks. Linear prompts that name an issue end at exit 80 here, because there are no credentials, and Jira was not tried.

## Identified Gaps Log

TASK 16: `.bkit/core/engine/commands/workflow/workflows.ts` `SWITCH_TO` — the `switch`, `change` and `set` exception also fires on those words inside a branch name, a hyphenated word or a link, so the merge target after it is read as a branch to ship. `/bkit-ship claude/change-login to dev`, `#101 claude/change-login to dev`, `#101 claude/switch-db to main`, `feat/102-set-password to dev`, `#101 branch=claude/change-login to dev` and `#101 https://x.io/change-log to dev` shipped the right branch at 9e9f5cc7d and now stop with `refusing to ship dev` (or `main`). `#101 claude/change-login to staging` shipped it and now asks. `#101 change-password to dev` stops instead of shipping `change-password`. DONE WHEN: a merge target with its `to` is plain prompt text, so `hotfix-login to dev` ships `hotfix-login` whatever the branch is called — Fixable: true
TASK 16: `.bkit/core/engine/commands/workflow/workflows.ts` `SWITCH_TO` — the exception also takes a `to` that does not belong to the verb `switch`, `change` or `set`: after the noun with a word between it and its determiner (`ship the CSV change to dev`, `merge the login change to main`, `ship the full set to main`, `ship the config switch to dev`, `ship all change to dev`), and after another verb of the same sentence (`set auto-merge and ship to dev`, also over two lines, `the login change is approved and goes to dev`). With `#101` in front, each shipped the feature branch at 9e9f5cc7d and now stops with `refusing to ship dev` (or `main`); `merge the last change to staging` now asks. The same fault keeps TASK 17 open for names with a slash — Fixable: true
TASK 17: `.bkit/core/engine/commands/workflow/workflows.ts` `SWITCH_TO` — a merge target with a slash is still shipped without a question when the sentence holds `change`, `set` or `switch` in the way the line above describes: `/bkit-ship #101 ship the CSV change to release/2.0`, `#101 ship the change-set to release/2.0`, `#101 ship the feature switch to release/2.0` and `#101 set auto-merge and ship to release/2.0` return `go` with `shipBranch` `release/2.0`. `ship the change to release/2.0` is right. DONE WHEN: a branch with a slash after `to` is never the shipped branch — Fixable: true
TASK 17: `.bkit/core/engine/commands/workflow/workflows.ts` `promptWords` and `shipPromptBranches` — a branch whose own name ends in a character that the cleaning removes is lost, because the word is never compared as it was written. With the branch `fix/login-(v2)`, `/bkit-ship #101 fix/login-(v2)` shipped it at 9e9f5cc7d and now ships `feat/101-export-csv-report` without a question, and `#101 branch=fix/login-(v2)` shipped it and now exits 3 with `branch fix/login-(v2 does not exist`. `claude/done!` is lost the same way. Rare. DONE WHEN: `branch={name}` and a prompt that only lists references and branch names work as they do now — Fixable: true
