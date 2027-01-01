Verdict: PASS
Fixed: 4

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 6 answered branch and other prefixes — `featureText` drops each word that `parsePromptBranches` reads as a branch name, and still drops `feat/` words, which name a feature with or without a branch. Red first: `workflows start reads no issue from a branch the answer did not pick, whatever its prefix` failed with `issue-fetch: the tracker read is unavailable (auth)`, code 80 for 0 (`.bkit/core/engine/commands/workflow/workflows.ts`)
DONE — Gap 2: TASK 8 letter of "Name another branch" with a name, and the two related points — the name after the letter is read, `**` bold is ignored, and a branch answer refused before the run opens (another issue's feature, or the worktree setup refusal) is dropped so the next reply is read. Red first: `takes the name given with the letter of Name another branch` failed with `route` ask for go (3 cases); `reads an option letter in bold` failed with code 3 for 0; `reads a new answer after the picked branch belonged to another issue` failed with `expected 'feat/102-import' to be undefined`; `reads a new answer after the worktree setup refused the picked branch` failed with `expected 'claude/fix-export' to be undefined`. One sentence of the `workflows start` section follows (`.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/.bkit/workflows.md`)
DONE — Gap 3: TASK 9 reply that picks nothing after an unread issue — a new reply drops the unread issue, so the question is asked again; the same reply read twice still does not count. Red first: `drops an unread Linear issue on a new reply that picks none` failed with `issue-fetch: the tracker read is unavailable (auth)`, code 80 for 0 (`.bkit/core/engine/commands/workflow/workflows.ts`)
DONE — Gap 4: TASK 10 reply naming two issues after an unread issue — same change as Gap 3. Red first: `drops an unread GitHub issue on a new reply that names two` failed with `issue-fetch: the tracker read is unavailable (not-found)`, code 80 for 0 (`.bkit/core/engine/commands/workflow/workflows.ts`)
