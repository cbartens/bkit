Verdict: PASS
Fixed: 3

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 19 kept branch is not recognised — a branch still present counts as landed when origin/dev holds all it changed (hand-written roadmap lines and removed ledger rows included), and branch and worktree with uncommitted work are kept; two tests, the first seen failing before the fix (`.bkit/core/engine/commands/workflow/branches.ts`)
DONE — Gap 2: TASK 19 `--pr --merged-sha` re-run exits 18 — with the branch gone, a given commit on origin/dev that holds the canonical doc skips the branch comparison; one test seen failing before the fix (`.bkit/core/engine/commands/workflow/branches.ts`)
DONE — Gap 3: TASK 19 PR-titled landing is not recognised — the PR title and merge subject of this workflow and FID match, with or without ` (#number)`; two tests, the accepting one seen failing before the fix (`.bkit/core/engine/commands/workflow/branches.ts`)
