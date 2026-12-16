Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 7, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Tasks 7 and 9 satisfied:** Release fixtures match tagged SHA256 values (`v6.2.0` `4d6ace20...`, `v6.3.0` `13154206...`); `.bkit/templates/scripts/ci/bkit-machine-lock.sh` and `scripts/ci/bkit-machine-lock.sh` are byte-identical and emit 6-line monotonic timings (`outcome=acquired`, `wait_ms`, `held_ms`, `slots`) while skipping `acquired` on CI bypass and reused parent locks; `readLockStatus` parses optional timing fields without breaking legacy 3-line files; `migrateMachineLockCopy` adds both hashes and the `wait_ms=` manual-merge warning, documented in `docs/migrations.md`. Targeted Vitest runs passed (`unit`: `lib.test.ts`, `junit.test.ts`; `integration`: `core.integration.test.ts`, `machine-lock.integration.test.ts` — 385/385 passed).
- **Task 8 not satisfied (`Fixable: true`):** Source emitters in `junit.ts` (leaf imports only: `../lib.js`, `../../ledgers/status.js`), `tests.ts`, `tests-changed.ts`, `tests-base.ts`, and `branches.ts` (keeping `runPushGate` read-only) are implemented and the first two planned tests pass, but `build-tests-green-3-1.md` reports 1 `not-green` gap (`records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts`) and `build-plan-tasks-3-log.md` marks Task 8 `BLOCKED`. Verified 3 fixture setup defects in that test: (1) `status.jsonl` lacks an unconsumed `step-done` `build-plan-tests` group 1 row required by `requireOpenPlanTestsStep` (`tests.ts:892`), causing `bkit tests red --group=1` to exit 2; (2) `.git/hooks/pre-push` invokes `ci push-gate` without required `--gate=${GATE}` (`ci.ts:1061-1068`); (3) untracked `docs/plans/202612/logs/952-span-test/status.jsonl` dirties the working tree before `branches push`, so `runPushGate` (`tolerated=[]`) skips writing the push receipt (`push-gate.ts:57-70, 128-131`). Fixable via takeover task.
- **Task 10 not satisfied (`Fixable: true`):** `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/templates.md` (and mirrors), `docs/observability.md`, `.bkit/stats.md`, `dist/`, and `.bkit/version` are updated, and `node dist/cli.js help`, `node dist/cli.js check` (0 writes, 0 blockers), `pnpm bkit:check:dist --ref=HEAD`, `pnpm bkit:text:ceiling check`, `pnpm format:tables:check`, `prettier --check` on touched docs, `pnpm bkit:lint:prose` (0 errors), `cli-doc.ts`, and `instructions.ts` all exit 0. However, `docs/capabilities.md` was omitted from commit `3ec70de9c` and `pnpm bkit:graph:check` (with `graphify` installed) exits 1 with drift against HEAD (`junit` 34->36 symbols, `tests_base -> junit` 32->34, `tests -> junit` 23->24, `junit -> lib` 13->15, `linkStyle 91`).
- **Test-first audit (`build-tests-green-3-1.md`):** `Enforced: true`, `Verdict: CONCERNS`, `Gaps: 1`, `Unproven: 0`, no loosened/taken-over/already-landed entries.

## Identified Gaps Log

TASK 8: `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` — not-green — Fixable: true
TASK 10: `docs/capabilities.md` — `pnpm bkit:graph:check` exits 1 with graph drift against HEAD (`junit` 34->36 symbols, `tests_base -> junit` 32->34, `tests -> junit` 23->24, `junit -> lib` 13->15, `linkStyle 91`); run working-tree `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` — Fixable: true
