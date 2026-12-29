# Merge verification recovery

Verified `24762806c` on `feat/1046-measure-idle-time` after merge `bb0289afb` with pinned `dev` at `bae523872`. Both earlier conflict reports and the `.rebase-failed` sentinel remain unchanged.

## Commands and results

- `BKIT_LOCK_WAIT_S=1200 LOCAL_STACK_LOCK_WAIT_S=1200 direnv exec . pnpm bkit:generate` exited 0. All 308 render tests in four files passed. The graph rebuild produced no tracked change. The only generated diff was six unrelated link replacements in `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md`. After confirming the same patch as before, I reversed only that diff and verified the file matched `bae523872`.
- `BKIT_LOCK_WAIT_S=1200 LOCAL_STACK_LOCK_WAIT_S=1200 direnv exec . pnpm bkit:gate:install-static-unit-build` ran once and exited 0. Frozen installation, static checks and the final build passed. Prose lint reported three warnings in the rules and design prompt. Vitest passed 204 files with 10,499 tests passed, three skipped and 84.53% branch coverage. All 56 Bats checks and 41 awake tests passed.
- Vitest's results cache confirmed the same run for `run-facts.test.ts`, `workflows.test.ts`, `analysis.test.ts`, `stats.test.ts`, `chats.test.ts`, `steps.test.ts`, `compaction-advice.test.ts` and `compaction-parity.test.ts`. Each recorded `failed: false`.
- In a fresh scratch consumer, `node ../../../dist/cli.js install --codex` reported 213 writes. The installed `.bkit/jsonl.md` and `.bkit/workflows.md` contain the unreadable-host rule. `node ../../../dist/cli.js check` reported zero pending writes, zero blockers and 14 advisories.

## Remaining risks

The gate excludes integration tests. The unit summary did not identify the three skipped tests. An unreadable Codex header hides parent membership, so an unidentified rollout modified during the run can still suppress that host's idle measurement.
