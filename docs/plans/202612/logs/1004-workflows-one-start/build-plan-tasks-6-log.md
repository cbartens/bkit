Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

RUN — pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/commands/workflow/workflows.test.ts
RUN — pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/commands/workflow/workflows.test.ts -t "takes the name given with the letter|asks|branch"
RUN — pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/commands/workflow/zz-probe.test.ts (temporary probe of the ledger rows)
RUN — pnpm typecheck; lint; prettier; pnpm build; cli upgrade; bkit:lint:prose; bkit:text:ceiling check
RUN — pnpm bkit:generate
RUN — pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/commands/workflow/fids.test.ts .bkit/core/engine/commands/workflow/worktrees.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/render/parts.test.ts .bkit/core/engine/render/hosts.test.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts
RUN — pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/commands/workflow/workflows.test.ts
DONE — TASK 19: ship knows every word of the prompt or asks — one reader sorts each word, the word lists are removed, and the planned tests pass (.bkit/core/engine/commands/workflow/workflows.ts, fids.ts)
DONE — TASK 20: ship finds a branch that only origin has — one ls-remote lookup per start, and an origin-only name is fetched (.bkit/core/engine/commands/workflow/worktrees.ts, workflows.ts)
DONE — TASK 21: a bare feature id with only its branch, and the other-issue question — namedFid asks for the branch and the question says the checkout branch cannot be chosen (.bkit/core/engine/commands/workflow/fids.ts, workflows.ts)
DONE — TASK 22: the ship command writes /bkit-ship with its arguments to the prompt file — wording, instructions carriers, ship render snapshot and mirrors updated (.bkit/core/workflows/bkit-ship.md, .bkit/instructions.md)
RUN — pnpm typecheck; lint; prettier; pnpm build; pnpm bkit:generate (second pass: waitingPause restored, lookup holds one set of branch names)
RUN — pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/commands/workflow/workflows.test.ts
RUN — pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/commands/workflow/fids.test.ts .bkit/core/engine/commands/workflow/worktrees.test.ts
RUN — pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/commands/workflow/workflows.test.ts -t "keeps the branch question for a bare number" (throwaway: condition widened)
RUN — bkit ledgers append (failures); pnpm build; cli upgrade
RUN — pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/commands/workflow/workflows.test.ts
RUN — vitest run question-option-format.test.ts workflow-shape.test.ts fids.test.ts
RUN — pnpm typecheck; oxlint; prettier --check; bkit:lint:prose; bkit:text:ceiling check
RUN — pnpm bkit:generate
DONE — TASK 23: ship asks for the issue on a lone bare number — one case before the branch question, sharing askIssue; the three neighbour tests failed with the condition widened (throwaway, restored); the failure row is CLOSED (.bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/.bkit/workflows.md)
