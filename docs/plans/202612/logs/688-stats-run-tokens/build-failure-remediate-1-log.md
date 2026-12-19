Verdict: CONCERNS

<!-- verdict:end -->

# Debug Failure

## Remediation Log

DONE — Item 1: removed both `as unknown as` double casts in the two prototype-pollution `finally` blocks; now `Reflect.deleteProperty(Object.prototype, k)` / `Reflect.deleteProperty(Object, k)` (`.bkit/core/engine/commands/workflow/run-facts.test.ts`). `grep 'as unknown as'` empty; `pnpm bkit:slop:delta` passed with 0 findings.
DONE — Item 2 step 1 (red first): added `modelsBlock records a run worked in a named child chat with that chat as main and leaves out its unnamed root and siblings` plus a per-session `model` option on `opencodeDbFile`. Red before any `run-facts.ts` change: 1 failed, 130 skipped; actual output had main = `mgr-model`, extra subagents `build` (w1), `planner`, `explore`, and a trailing `main` with `model: null`.
DONE — Item 2 step 2: extracted `countedMembers(entry, linked)` in `run-facts.ts`; `hostContextBlock` and `modelsBlock` both use it; JSDoc of `modelsBlock` updated. `run-facts.test.ts` full file: 131 passed. `pnpm build` rebuilt `dist/commands/workflow/run-facts.js`.
DONE — Item 2 step 3: `.bkit/core/.bkit/jsonl.md` `outcome` row `models?` text now states the descendants rule; `.bkit/jsonl.md` and `.bkit/version` re-rendered by `upgrade`; `check` reports no drift.
DONE — Item 2 step 4: appended a `CLOSED` row for the deferral key `688-stats-run-tokens-challenge-out-of-goal-bkit-core-engine-commands-workflow-run-facts-ts-1478-5424f332` (`docs/deferrals.jsonl`), `reason: out-of-goal` kept. The commit of the fix is not yet known, so `references` names the episode `688-models-follow-descendants-rule` and the file.
BLOCKED — Capability map: `pnpm bkit:graph:check` reports drift (`run-facts` 71 -> 74 symbols in `docs/capabilities.md`). `pnpm bkit:graph:refresh` reads only staged files and I may not run `git add`, so it rebuilt nothing. The caller must stage the engine files, run `pnpm bkit:graph:refresh`, and stage `docs/capabilities.md` (and `DETAILS.md` if it changes).
DONE — Tests: `bkit tests changed --fallback=bkit:gate:static-unit` exit 0, verdict PASS (the run named the changed files above and passed Oxlint, Prettier, prose, typecheck). The full `pnpm bkit:gate:static-unit-integration` was not run in this pass.
