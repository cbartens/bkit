Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 11, ship drops the prompt's issue after a branch answer when the issue counts only with the word before it — a slash-less branch word is dropped only when the issues the whole prompt names stay without it, which replaces the per-word check; red then green for Linear, Jira and GitHub, plus a guard for an unpicked `fix/ENG-101` (.bkit/core/engine/commands/workflow/workflows.ts)
