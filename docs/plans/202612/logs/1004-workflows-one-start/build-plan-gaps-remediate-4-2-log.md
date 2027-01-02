Verdict: CONCERNS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 16 SWITCH_TO too narrow after switch, change or set — the verb is a noun only after a determiner or another action verb in its clause (a clause also starts at punctuation, a line break, and, then, but); between the verb and to may stand it, this, that, over, back, branch or branches with or without a determiner or ship, and from {name} (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 2: a name added to a merge target with &, /, + or plus was shipped without a question — these joiners now count like and and or (.bkit/core/engine/commands/workflow/workflows.ts)
NOTE — Tests: one new block at the end of workflows.test.ts. Its first 17 rows all failed before the code; 4 more rows (switch branches, first switch, change this, set the ship branch) failed before the second edit. No existing assertion or recorded test changed. workflows.test.ts 432/432, audits/workflows/workflow-shape.test.ts 458/458 and workflows.integration.test.ts 25/25 pass; typecheck, oxlint, prettier and pnpm bkit:generate (with pnpm build) exit 0. The group gate and a wide tests changed run are left to the caller, as the brief says.
NOTE — Still differs from the first commit and ships the feature branch without a question, because the words are outside the allowed set: "set shipBranch to X", "set the branch name to X", "set the branch to ship to X", "switch ship to X", and a verb after an action verb or determiner with no punctuation, such as "ship it now switch to X" or "for this one switch to X".
NOTE — A noun with no determiner and no earlier action verb reads as the verb: "#101 auth change to dev" stops with "refusing to ship dev" (the first commit shipped the feature branch).
NOTE — Comparison: 403 prompts (the sets of both earlier comparisons) on 9e9f5cc7d, c9fdb56b0 and this change; 79 differ from c9fdb56b0 and 162 from 9e9f5cc7d. The lines below list the 86 that shipped the right branch or asked on 9e9f5cc7d and differ now, plus changes of tracker writes only. FEAT is the feature branch of issue 101. The rest either ignored or misread the named branch on 9e9f5cc7d, or changed only the generated feature id.
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "#101 change-password to dev": ask branch-select -> go change-password
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "hotfix-login to dev": ask branch-select -> go hotfix-login
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "#101 hotfix-login to main": ask branch-select -> go hotfix-login
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "#101 claude/fix-login into release/1.0": ask branch-select -> go claude/fix-login
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "#101 hotfix-login to release/2.0": ask branch-select -> go hotfix-login
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "#101 hotfix-login into the dev branch": ask branch-select -> go hotfix-login
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "#101 hotfix-login onto `staging`.": ask branch-select -> go hotfix-login
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "hotfix-login to dev" {"tracker":"none"}: ask branch-select -> go hotfix-login
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "hotfix-login to fix/eng-7" {"tracker":"linear"}: ask branch-select -> go hotfix-login
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "hotfix-login to main": ask branch-select -> go hotfix-login
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "#101 hotfix-login into the main branch": ask branch-select -> go hotfix-login
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "hotfix-login to staging": ask branch-select -> go hotfix-login
NOTE — Differs (Rule (landing point 2): a merge target with its to, into or onto is plain prompt text): "#101 hotfix-login into the staging branch": ask branch-select -> go hotfix-login
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 ship the CSV change to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 ship the change-set to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 ship the feature switch to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 set auto-merge and ship to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 ship the change to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 to fix/login-(v2)": go fix/login-(v2) -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 switching to claude/fix-login": go claude/fix-login -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 go to claude/fix-login": go claude/fix-login -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 set the target to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 set shipBranch to claude/fix-login": go claude/fix-login -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 set the branch name to claude/fix-login": go claude/fix-login -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 set the branch to ship to claude/fix-login": go claude/fix-login -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 switch ship to claude/fix-login": go claude/fix-login -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 to release/1.0": go release/1.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 into release/1.0": go release/1.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 onto the release/1.0": go release/1.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 To release/1.0": go release/1.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 not to release/1.0": go release/1.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "to release/1.0": go release/1.0 -> go feat/dev-ship
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "to hotfix-login": go feat/dev-hotfix-login -> go feat/dev-ship
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "to release/2.0" {"co":"feat/101-export-csv-report"}: go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "to release/1.0" {"tracker":"none"}: go release/1.0 -> go feat/dev-ship
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "to fix/eng-7" {"tracker":"linear"}: go fix/eng-7 -> go feat/dev-ship
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 change target to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 to claude/fix-login": go claude/fix-login -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "to claude/fix-login": go claude/fix-login -> go feat/dev-ship
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 into claude/fix-login": go claude/fix-login -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 to claude/change-login": go claude/change-login -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "to claude/change-login": go claude/change-login -> go feat/dev-ship
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 into claude/change-login": go claude/change-login -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "to release/2.0": go release/2.0 -> go feat/dev-ship
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 into release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 merge the login change to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 ship the full set to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 ship the config switch to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 ship all change to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 the login change is approved and goes to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 merge the last change to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 set the base to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 change the target to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 set the base branch to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 go on to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name after to, into or onto is the merge target, whatever its name): "#101 ship this to release/2.0": go release/2.0 -> go FEAT
NOTE — Differs (Rule: a name joined to a merge target asks): "#101 into release/1.0, release/2.0": go release/2.0 -> ask branch-select
NOTE — Differs (Rule: a name joined to a merge target asks): "#101 to dev and claude/fix-login": go claude/fix-login -> ask branch-select
NOTE — Differs (Rule: a name joined to a merge target asks): "#101 to dev, claude/fix-login": go claude/fix-login -> ask branch-select
NOTE — Differs (Rule: a name joined to a merge target asks): "#101 to the dev and release/2.0": go release/2.0 -> ask branch-select
NOTE — Differs (Rule: a name joined to a merge target asks): "#101 to dev or claude/fix-login": go claude/fix-login -> ask branch-select
NOTE — Differs (Rule: a name joined to a merge target asks): "#101 to release/1.0, release/2.0": go release/2.0 -> ask branch-select
NOTE — Differs (Rule: a name joined to a merge target asks): "to release/1.0, release/2.0": go release/2.0 -> ask branch-select
NOTE — Differs (Rule: a name joined to a merge target asks): "#101 to release/1.0, and release/2.0": go release/2.0 -> ask branch-select
NOTE — Differs (Rule: a name joined to a merge target asks): "#101 to dev, and claude/fix-login": go claude/fix-login -> ask branch-select
NOTE — Differs (Rule: a name joined to a merge target asks): "to release/1.0, and release/2.0": go release/2.0 -> ask branch-select
NOTE — Differs (Rule (landing point 1): a branch word without a slash after the verb asks): "switch to hotfix-login": go feat/dev-switch-hotfix-login -> ask branch-select
NOTE — Differs (Rule (landing point 1): a branch word without a slash after the verb asks): "can you switch to hotfix-login": go feat/dev-switch-hotfix-login -> ask branch-select
NOTE — Differs (Rule (landing point 1): a branch word without a slash after the verb asks): "change branch to hotfix-login": go feat/dev-change-branch-hotfix -> ask branch-select
NOTE — Differs (Rule: both names are merge targets, so the question is not needed): "#101 feat/101-export-csv-report to release/1.0": ask branch-select -> go FEAT
NOTE — Differs (Rule: both names are merge targets, so the question is not needed): "#101 into release/1.0 then into release/2.0": ask branch-select -> go FEAT
NOTE — Differs (Rule: a name directly after not is never shipped without the question): "#101 not claude/fix-login": go claude/fix-login -> ask branch-select
NOTE — Differs (Rule: a name directly after not is never shipped without the question): "#101 Not claude/fix-login": go claude/fix-login -> ask branch-select
NOTE — Differs (Rule: a name directly after not is never shipped without the question): "#101 not claude/fix-login, claude/a": go claude/a -> ask branch-select
NOTE — Differs (Rule: a name directly after not is never shipped without the question): "#101 not claude/fix-login" {"answers":["B"]}: go claude/fix-login => go claude/fix-login -> ask branch-select => go FEAT
NOTE — Differs (Rule: a name directly after not is never shipped without the question): "#101 not claude/fix-login" {"answers":["Use branch claude/a"]}: go claude/fix-login => go claude/fix-login -> ask branch-select => go claude/a
NOTE — Differs (Rule: a name directly after not is never shipped without the question): "#101 not claude/change-login": go claude/change-login -> ask branch-select
NOTE — Differs (Rule: a name directly after not is never shipped without the question): "#101 not release/2.0": go release/2.0 -> ask branch-select
NOTE — Differs (Task 13: a named or picked branch takes no issue from the checkout, so no tracker write): "hotfix-login" {"co":"feat/101-export-csv-report","writes":true}: go hotfix-login => writes:2 -> go hotfix-login => writes:0
NOTE — Differs (Task 13: a named or picked branch takes no issue from the checkout, so no tracker write): "claude/a claude/b" {"co":"feat/101-export-csv-report","answers":["B"],"writes":true}: ask branch-select => go claude/b => writes:2 -> ask branch-select => go claude/b => writes:0
NOTE — Differs (Task 13: a named or picked branch takes no issue from the checkout, so no tracker write): "set branch to claude/a" {"co":"feat/101-export-csv-report","writes":true}: go claude/a => writes:2 -> go claude/a => writes:0
NOTE — Differs (Task 13: a named or picked branch takes no issue from the checkout, so no tracker write): "now switch to claude/a" {"co":"feat/101-export-csv-report","writes":true}: go claude/a => writes:2 -> go claude/a => writes:0
NOTE — Differs (Task 13: a named or picked branch takes no issue from the checkout, so no tracker write): "branch=claude/b" {"wf":"debug","co":"feat/101-export-csv-report","writes":true}: go named=claude/b => writes:2 -> go named=claude/b => writes:0
NOTE — Differs (Rule: a name after to, or joined to a merge target, is not shipped without the question (the answer now picks among the new options)): "#101 to release/1.0 and release/2.0" {"answers":["B"]}: ask branch-select => go release/2.0 -> ask branch-select => go FEAT
NOTE — Differs (Rule: a name after to, or joined to a merge target, is not shipped without the question (the answer now picks among the new options)): "#101 to release/1.0 and release/2.0" {"answers":["A"]}: ask branch-select => go release/1.0 -> ask branch-select => go release/2.0
