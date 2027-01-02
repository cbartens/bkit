Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

RUN — vitest workflows.test.ts -t "a bare number after the ship branch"
RUN — vitest workflows.test.ts (full, background)
RUN — vitest workflow-shape.test.ts question-option-format.test.ts fids.test.ts
RUN — pnpm typecheck
RUN — oxlint workflows.ts
RUN — pnpm build && node dist/cli.js check
RUN — pnpm bkit:generate
DONE — TASK 24: ship reads no bare number as a feature id, also after the branch answer — one shared isBareNumber test; feature search and FID resolution read fidText (.bkit/core/engine/commands/workflow/workflows.ts); full workflows.test.ts 521/521, shape, option-format and fids tests, typecheck, oxlint, prettier, build, check and bkit:generate exit 0
