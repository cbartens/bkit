Verdict: PASS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 6 picked branch of another prefix — `featureText` puts the picked branch into the text the issue and feature id are read from, whatever its prefix. Red first: `reads the {linear,jira,github} issue from the picked branch, whatever its prefix` failed on an empty `issueId` after answer A, for ship and debug (`.bkit/core/engine/commands/workflow/workflows.ts`)
DONE — Gap 2: Note "refused branch answer stays saved after an exit 80" — `start-state.json` keeps the question the branch answered (`branchAsk`) until the run opens, so a refusal in a later call drops the branch and reads the next reply. Red first: `reads a new answer when an exit 80 came before ...` (2 cases) failed with the refused branch still saved. `keeps a valid branch answer across an exit 80 and its re-run` passed before and after (`.bkit/core/engine/commands/workflow/workflows.ts`)
