Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

RUN — pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/commands/workflow/workflows.test.ts -t "newly picked issue"
DONE — TASK 15: Issue files of a newly picked issue are used after exit 80 — another issue's files are dropped and the new issue recorded before its read (.bkit/core/engine/commands/workflow/workflows.ts)
RUN — pnpm build
RUN — pnpm bkit:generate
RUN — pnpm bkit:lint:file .bkit/core/engine/commands/workflow/workflows.ts
RUN — pnpm typecheck
RUN — pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.test.ts
