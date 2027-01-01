Verdict: PASS
Fixed: 5

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: SWITCH_TO fires inside branch names and links — the verb is read as a whole word at the start of a clause, and the noun lookbehind is removed (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 2: SWITCH_TO takes a to that does not belong to the verb — only it, over, back, the branch or this branch may stand between the verb and to (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 3: a merge target with a slash is shipped after change, set or switch — covered by the same closed form (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 4: a branch ending in a cleaned character is lost — a word that names a branch as written is kept before it is cleaned (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 5: a name joined to a merge target by and, or or a comma is shipped without a question — it now asks the branch question (.bkit/core/engine/commands/workflow/workflows.ts)
NOTE — Tests: the new block failed 29 of 32 rows before the code; workflows.test.ts 411/411, workflow-shape.test.ts 458/458 and workflows.integration.test.ts 25/25 pass; typecheck, oxlint, prettier and pnpm bkit:generate (with build) exit 0. The group gate and a wide tests changed run are left to the caller.
NOTE — Comparison with 9e9f5cc7d (207 prompts, 73 differ). Prompts that shipped a named branch before and differ now: (a) to or into {claude/* or release/2.0} ships the feature branch or a new feature, also after "ship the ... change", "set auto-merge and ship", "set the base", "set the base branch", "change the target", "go on" and "ship this" (rule: a name after to is the target); (b) "not {name with a slash}" asks (rule: not is never shipped without the question); (c) "to {target} and|or|, {name}" asks instead of shipping the second name (Gap 5).
NOTE — The other differences: wrapped, punctuated and origin/ names now ship the named branch; "{name without a slash} to {dev|main|staging}" and "change-password to dev" ship instead of asking; "switch, change or set ... to hotfix-login" asks; "to hotfix-login" with no issue starts a new feature under another name.
