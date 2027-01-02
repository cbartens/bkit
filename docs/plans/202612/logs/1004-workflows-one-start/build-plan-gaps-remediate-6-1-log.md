Verdict: FAIL
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

RUN — pnpm bkit:generate
RUN — bkit tests changed --fallback=bkit:gate:static-unit
RUN — pnpm bkit tests changed --fallback=bkit:gate:static-unit
DONE — Gap 1: TASK 20, a branch only `origin` has — an existing branch now counts here or on `origin` in any word order, issue-reference spellings included, and `feat/{FID}` of a named feature id is offered (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 2: TASK 22, a Linear or Jira key without a team or project — known only as the issue of a named feature id (.bkit/core/engine/commands/workflow/workflows.ts)
BLOCKED — Gap 3: `question-option-format.test.ts` bare-number case for `/bkit-ship 101` — needs a decision: it expects the `Action needed — Issue reference` question and gets the branch question; it fails at 76e1e98e6 without this round's changes and passes at a5c0516d2
