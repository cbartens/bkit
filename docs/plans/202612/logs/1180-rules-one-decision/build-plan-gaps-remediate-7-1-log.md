Verdict: CONCERNS
Strategy: STANDARD
Fixed: 3

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 22 error text — journal-link failure now names the issued operation id (.bkit/core/engine/commands/workflow/ledgers.ts journalDecisions)
DONE — Gap 2: TASK 24 corrector line — restored "legacy accepted-by-owner", "corrected or appended", and "go on with the others"; the engine refuses only decided.by owner winners (ledgers.ts), the prompt's legacy wording is its own extra guard (.bkit/core/prompts/bkit-utility-update-decisions.md, .bkit/instructions.md)
DONE — Gap 3: TASK 25 callers — added an "Add --agent={name}" bullet to bkit-utility-update-failures, -knowledge and -deferrals (shared "Issue one runless invocation..." clause left word for word; .bkit/instructions.md entries added). Sweep of `git grep -ln "status invocation"`: bkit-audit-generate.md uses --name={slug}, a generated audit name that is no shipped prompt, so no --agent needed (engine refuses only shipped prompt names); bkit-auto/build/debug/design/plan/ship workflows issue run-scoped invocations (--workflow/--step), not standalone, and already carry --agent where an agent appends; .bkit/core/docs/templates and .bkit/templates have no hit.
DONE — Group gate: not supplied; bkit:generate exit 0; ledgers, status, agent-wording, decisions tests: 476 passed; instructions.ts reports nothing to sync
BLOCKED — Word ceiling: prompts 83543 vs ceiling 83527, over by 16 words (bkit-utility-update-decisions +7, -deferrals +3, -failures +3, -knowledge +3); no non-shared branch-added line was left to cut, ceiling file untouched
