Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

RUN — pnpm cli:sync && pnpm build && pnpm tsx .bkit/core/engine/cli.ts upgrade && bkit check
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/commands/workflow/fids.test.ts
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.test.ts
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/tools/cli-doc.test.ts
RUN — pnpm bkit:lint:file .bkit/core/engine/commands/workflow/fids.ts .bkit/core/engine/commands/workflow/workflows.ts && pnpm typecheck && pnpm bkit:text:ceiling check && pnpm bkit:lint:prose && pnpm format:check && pnpm format:tables:check
RUN — pnpm bkit:generate
DONE — TASK 3: Prefer a finished design over a draft, and keep the month folder of the design — finished design before a draft (disk, then ref); start takes the month from the ref when the disk has no log folder; 218 fids, 500 workflows and 7 cli-doc tests, lint, typecheck, text ceiling and bkit check pass (.bkit/core/engine/commands/workflow/fids.ts, workflows.ts)
