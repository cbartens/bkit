Verdict: PASS
Strategy: STANDARD
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: Stale capability register and embedded package diagram after Group 2 added `statusRowIdentity` and `orderWorkflowRows` to `.bkit/core/engine/commands/workflow/tests.ts` — refreshed generated sections via `pnpm bkit:graph:refresh` (`commands` 2094 symbols, `tests` 138 symbols); `pnpm bkit:graph:check`, `pnpm format:check`, `pnpm format:tables:check`, `pnpm bkit:lint:prose`, `node dist/cli.js check`, and `bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats` exited 0 (`docs/capabilities.md`, `DETAILS.md`)
