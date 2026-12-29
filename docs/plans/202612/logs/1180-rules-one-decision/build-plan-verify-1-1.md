Verdict: FAIL
Failures: 4
Fixable: true
Tasks: 1, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Checks run in this worktree: the seven task-named test files (`instructions-sources.test.ts`, `instructions.test.ts`, `decisions.test.ts`, `summary.test.ts`, `ship-verdict.integration.test.ts`, `telemetry.test.ts`, `ledgers.test.ts`) passed, 7 files, 935 tests. The no-write `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed nothing and exited 0. `pnpm tsx .bkit/core/engine/cli.ts check` reported 0 writes, no drift and 13 advisories, none of them a doc-reference error. `pnpm bkit:text:ceiling check` FAILs on prompts (84303 vs 79385); the workflows folder is not listed as failing.
- TASK 1 is satisfied: the `decision-order` entry lists 20 carriers, `decide-or-ask` has no carrier, and `bkit-plan-generate` is in the `recommend-do-not-decide` carriers.
- TASK 2: the rules, carriers, prompts.md and the `.agents/rules.md` goals intro are written, no prompt holds `Decide or ask:`, and its tests pass. It stays open only on the instruction meter, which the plan reserves to the owner (raise the prompts ceiling, or narrow the carrier list or the carried text). This matches the BLOCKED line in `build-plan-tasks-1-log.md`.
- TASK 3 is satisfied: workflows.md, authoring.md, jsonl.md and docs.md agree with the rules, and the check shows no doc-reference error.
- TASK 4 is satisfied: tests pass, and `dist/` holds output for every changed engine file. Its status-table drift (`provenance?`, `step?`, `goal?`) is folded into the Task 5 workflows.md gap, because that task owns the status-journal contract update.
- TASK 5: the engine and tests are in place, but three documentation and reporting items are missing (see the log).
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, 0 gaps, and no Taken over, Unproven, Updated tests or Already landed sections.
- No decision records, earlier verify reports or remediation logs were supplied.
- Not run: `pnpm build` (outside this agent's mandate), so the freshness of `dist/` is judged from the diff only.

## Identified Gaps Log

Gaps: 4
TASK 2: DONE WHEN requires a passing per-folder instruction meter before Group 1 advances; `pnpm bkit:text:ceiling check` FAILs: prompts 84303 words vs ceiling 79385 (+4918; largest growth bkit-plan-generate.md +282, bkit-audit-generate.md/bkit-design-generate.md/bkit-design-update.md/bkit-plan-review-1.md +251 each, from the 20 decision-order carriers plus the rules-leaf and Recommend rewording). The plan's runbook § Instruction meter forbids raising/overriding the ceiling or cutting unrelated wording and routes a faithful-wording overrun to the owner with the measured delta and diff — Fixable: false
TASK 5: `docs/architecture.md`, `docs/data-schema.md` and `docs/observability.md` are unchanged in the group diff; the task's UPDATE fields and the plan's Documentation Updates rows require the append-to-journal-to-summary join, ledger/status provenance, pause provenance versioning, durable run/revision receipts (legacy and missing-private-receipt behaviour), run/revision correlation, append/journal failure diagnostics, unavailable legacy linkage and summary provenance — Fixable: true
TASK 5: `.bkit/core/.bkit/workflows.md` does not document the engine-only `decision-ledger-append` receipt in the status-journal row table nor its append-before-summary order (no hit for `decision-ledger-append`); the same table also omits the new `provenance?` field on `decision-counts` and `step?`/`goal?` on `decision-answer` that `.bkit/core/engine/ledgers/status.ts` now writes — Fixable: true
TASK 5: UPDATE for `.bkit/core/engine/commands/workflow/workflows.ts` requires reporting unavailable legacy linkage without guessing; the summary loader (`workflows.ts` ~2240-2256) silently omits unlinked legacy agent rows and no code path reports the linkage as unavailable (no `unavailable`/`linkage` hit in workflows.ts or summary.ts) — Fixable: true
