Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

RUN — pnpm bkit:generate
RUN — pnpm bkit tests changed --fallback=bkit:gate:static-unit
DONE — Gap 1: TASK 23, a number that is all a ship prompt names is read once as no branch and no feature id, so ship asks for the issue and `#101` starts on issue 101 with the branch `/bkit-ship #101` takes (.bkit/core/engine/commands/workflow/workflows.ts)
