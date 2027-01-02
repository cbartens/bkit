Verdict: PASS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

RUN — vitest workflows.test.ts -t "a bare number after the ship branch is answered" (red: 6 failed, 13 passed)
RUN — vitest workflows.test.ts -t "a bare number after the ship branch is answered" (green: 19 passed)
RUN — pnpm bkit:generate
RUN — vitest workflows.test.ts (full, background); workflow-shape.test.ts; question-option-format.test.ts; fids.test.ts; pnpm typecheck; oxlint; prettier --check
RUN — pnpm bkit tests changed --fallback=bkit:gate:static-unit
RUN — pnpm build && node dist/cli.js check
DONE — Gap 1: TASK 24, a bare number beside other punctuation was read as a feature id — the feature search now splits words where namedFid does, except the name after branch= (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — Gap 2: TASK 24, ship lost the issue question when the answered branch has no word in its name — resolveWorkflowFid gets the unchanged prompt and the feature ship found, as `named` (.bkit/core/engine/commands/workflow/fids.ts, workflows.ts)
