Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 13: neither issue nor FID from the checkout when another branch is named — resolveWorkflowFid takes the named branch, which also needed 2 lines in .bkit/core/engine/commands/workflow/fids.ts (a plan-listed file outside the Update list); FID sentence updated in .bkit/core/.bkit/workflows.md (.bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/engine/commands/workflow/fids.ts)
DONE — TASK 14: one word reading for every existing branch name, wrapped, punctuated and origin/ forms included (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 16: a name with or without a slash after to, into or onto is the merge target and names neither issue nor FID; a to after switch, change or set names none; a target phrase counts as plain text (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 17: a name with a slash after to, into or onto is ignored, and directly after not it brings the branch question (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 18: names with a slash in quotes, backticks, brackets, end punctuation or behind origin/ are read; a quoted branch= reads as branch= (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 16: correction — switch, change and set after a determiner are nouns, so the to after them names the merge target (#101 ship the change to dev, merge this change to main, ship the change set to dev); 3 new cases seen failing first, workflows.test.ts 379 passed (.bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/engine/commands/workflow/workflows.test.ts)
