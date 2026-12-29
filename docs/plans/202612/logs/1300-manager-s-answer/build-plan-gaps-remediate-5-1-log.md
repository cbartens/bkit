Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 15 cli.md does not name handoverShow — updated the `check` and `counts` spec summaries in `.bkit/core/engine/commands/workflow/decisions.ts` to name `show` and `handoverShow`, then ran `pnpm cli:sync` and `pnpm bkit:generate` (`.bkit/core/.bkit/cli.md`, `.bkit/cli.md`, `dist/commands/workflow/decisions.js`, `.bkit/version` hash re-pin)
DONE — bkit:generate: exit 0; other features' status.jsonl rewrites restored to HEAD
DONE — Local tests: `bkit tests changed --fallback=bkit:gate:static-unit` passed (changed test file and typecheck)
