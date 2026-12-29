Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1: `scripts/harvest/bkit-harvest.test.mjs` (`plan marker and fence regexes are the TS parser's`) — synced `PLAN_FENCE` in `scripts/harvest/bkit-harvest.mjs` to `/^\s*(`{3,}|~{3,})(.*)$/` matching `FENCE` in `.bkit/core/engine/commands/workflow/plan-blocks.ts` and aligned `planGroups` fence open/close handling; verified `bkit-harvest.test.mjs` (90/90), `plan-blocks.test.ts` (39/39), `pnpm typecheck`, `pnpm bkit:lint:file`, and `prettier --check` (`scripts/harvest/bkit-harvest.mjs`)
