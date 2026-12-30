Verdict: CONCERNS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: group gate stage slop, error-obscuring catch in `devHoldsBranch` — every comparison that cannot be made still reads not landed and now logs its reason, including a `notOnDev` failure, a missing merge base and a failed diff; test `logs why a kept branch cannot be compared` seen failing first; `bkit ci slop` prints passed: true (`.bkit/core/engine/commands/workflow/branches.ts`)
DONE — Gap 2: reordered or repeated hand-written roadmap lines counted as landed — their order and number are now compared with the landing commit; test `lands a kept branch whose new commit only reorders or repeats hand-written roadmap lines` seen failing first; ledger comparison unchanged (`.bkit/core/engine/commands/workflow/branches.ts`)
NOTE — Now lands a second time: a kept branch that itself changed hand-written roadmap lines, when a landing between its fork and its own landing reordered lines it inherited, or when its lines are in another order or number than in the landing commit. Roadmap changes on `dev` after its landing add no new case (test `reports a kept branch's landing after a later landing rewrote the roadmap on dev`). Blank lines are not compared.
NOTE — Still counted as landed (read from code, not reproduced): a new commit that only removes a roadmap line or ledger row the branch itself added before its landing. Recorded in `docs/failures.jsonl` as `land-rerun-misses-removal-of-own-line`.
DONE — Ledgers: `849-land-rerun-recognition-limits` updated with point 1 removed and points 2 to 6 unchanged, plus one failure row and one knowledge row (`docs/deferrals.jsonl`, `docs/failures.jsonl`, `docs/knowledge.jsonl`)
NOTE — Checks: `pnpm build`, `pnpm bkit:generate` (327 render tests passed, no further changes), `close-squash.integration.test.ts` with `branches-sync.test.ts` (139 passed), both `branches.test.ts` files (241 passed), `pnpm typecheck`, oxlint and prettier on the changed files, `bkit ci slop` all exit 0. Prettier rewrote the test file once through the shell (formatting only). The upgrade command was not needed, as no file under `.bkit/core/.bkit/` changed.
NOTE — Group gate and `bkit tests changed` not run here: the orchestrator runs the group gate after this fix. No `DONE — Group gate` line exists yet, which is why the verdict is CONCERNS.
