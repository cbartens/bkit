Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 11: ship reads a branch named without a slash, and `dev` or `main` stops the run — both planned tests pass (.bkit/core/engine/commands/workflow/workflows.ts). Decided for prose: `dev` or `main` right after `to`, `into` or `onto` (with or without `the`) names the merge target; a word with punctuation (`main.`) is not exact and is ignored; any other exact `dev` or `main` stops, so `fix the main page` stops too; any other word that equals an existing branch is read as that branch, also after `to`. `debug` reads its prompt as before.
DONE — TASK 12: an issue answer picks only a letter, a letter with its option's text, or one reference alone or after `use` — both planned tests pass (.bkit/core/engine/commands/workflow/workflows.ts). `B) #102` and `Q1: use #101` now ask again; the issue-reference question prints `issueId` null.
