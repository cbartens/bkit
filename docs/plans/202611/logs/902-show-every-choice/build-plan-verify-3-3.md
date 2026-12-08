Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 8, 10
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

- `build-plan-verify-3-1.md`: CONCERNS, 1 gap (TASK 9: the "Recorded and shown" bullet did not say routine continues are not listed). Closed by `build-plan-gaps-remediate-3-1-log.md`; `.bkit/core/.bkit/workflows.md:1048` now carries the sentence.
- `build-plan-verify-3-2.md`: CONCERNS, 1 gap (TASK 9: the `decision-answer` event row did not say step minutes skip it). Closed by `build-plan-gaps-remediate-3-2-log.md`; `.bkit/core/.bkit/workflows.md:315` now ends "Step minutes skip it."
- This attempt checked every `Documentation Updates` row in one pass, as the caller asked. The one gap left is a different part of the same event row: its field list.

## Notes

- Deviations followed (brief § Deviations): the plan's `auto-decision` row is read as the extended `decision-answer` row.
- TASK 8 satisfied: `pnpm bkit:test:file .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` → `Tests 9 passed (9)`, exit 0, run by this verifier. `dist/` is current: the last commit touching `dist/` and the last commit touching non-test engine `.ts` are both `a6540a92b`; `git diff HEAD -- dist/` is empty; `dist/commands/workflow/summary.js` holds the section heading.
- Test-first audit (`build-tests-green-3-3.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. Already landed, no gap: all four Task 8 tests passed at the group's red. The reason given: dist/ was already rebuilt from the Groups 1-2 engine edits, so the lines already end in the section. No `Taken over` or `Updated tests` section.
- TASK 9 DONE WHEN parts pass: the `decision-answer` row and the `Recorded and shown` bullet exist; `rg` for `Ship Completed with Assumed Items` in `.bkit/core/.bkit/workflows.md` finds nothing; `docs/testing.md` names `owner-wait-rows.test.ts`; `pnpm bkit:lint:prose` → `passed: true`, 0 errors, 3 warnings in files this group did not touch; `pnpm format:tables:check` → `0/157 files need formatting`. Task 9 stays off `Tasks` because of the field-list gap logged below.
- Documentation Updates, every row checked in this pass:
  - `.bkit/core/.bkit/workflows.md`: writers and "Step minutes skip it" are right. The `Recorded and shown` bullet (routine continues included), the `Accept (assumed)` bullet, the Grill row and the Confirm Assumed Items row all name the section. `node dist/cli.js check` → `0 write(s) would occur.`, so the `.bkit/workflows.md` mirror matches. The field list is wrong (gap below). The loop-limit table at `:1893-1899` ("Further rounds taken without asking") describes routine continues, which are not listed by owner decision 3, so it is not stale.
  - `.bkit/core/workflows/bkit-build.md`, `bkit-debug.md`, `bkit-design.md`: record lines at `bkit-build.md:245`, `bkit-debug.md:158` and `bkit-design.md:322`; gate checklist lines at `bkit-build.md:421`, `bkit-debug.md:212` and `bkit-design.md:342`. Done.
  - `.bkit/instructions.md`: `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (report only) → exit 0, no output, nothing written. Done.
  - `.bkit/core/.bkit/cli.md`: `record` row at `:178`, `apply` with `--point` at `:179`; `tsx .bkit/core/engine/tools/cli-doc.ts` (no `--write`) → exit 0, no `generated region stale` message. Done.
  - `docs/testing.md`: the `summary.test.ts` row and the `ship-verdict.integration.test.ts` row are extended, and an `owner-wait-rows.test.ts` row (Unit (markdown-invariant)) is added. Done.
  - `docs/capabilities.md`: `pnpm bkit:graph:check` → `docs/capabilities.md matches a rebuild at 01236eade.` Done.
  - `docs/decisions.jsonl`: the 8 decision keys from the plan's `**Ledger rows:**` are present, and the 4 out-of-scope keys are present in `docs/deferrals.jsonl`. Done.
  - The rows marked None (`docs/knowledge.jsonl`, `architecture.md`, `technology.md`, `data-schema.md`, `design.md`, `observability.md`) need nothing. Group 3 adds no engine code, so there is no new error path to log.
- TASK 10 satisfied: `node dist/cli.js check` exit 0 with no writes; `pnpm bkit:graph:check` exit 0. Dogfood: the Task 8 tests run `dist/cli.js` `decisions record` and `workflows summary --workflow=build` in a fresh temp git consumer and assert the row is listed under `## Decisions Taken Without You`. `build-plan-tasks-3-log.md` also reports a scratch-consumer run, which this verifier did not repeat. The gate's slop finding in `no-node-modules-symlink.test.ts` is baseline, as the caller states (`SLOP_BASE_REF=8a140eaec…` delta `added: 0`, re-checked in attempts 1-2), so it is not a gap. This verifier did not run `bkit:gate:static-unit-integration` itself, because rules § Local tests forbid `bkit:gate:*` runs. That the rest of the gate passes rests on `build-plan-tasks-3-log.md` and was not checked independently.
- Derived Test Matrix: Task 8's 4 rows are each a named test in its `TEST FIRST` and pass. Tasks 9 and 10 have no matrix rows. Group 4 (tasks 11-13) is open by design and out of scope here.
- No decision record was supplied, so no gap is accepted by one.

## Identified Gaps Log

Gap count: 1
TASK 9: `Documentation Updates` row `.bkit/core/.bkit/workflows.md` requires the event row's fields to be right; the `decision-answer` row at `.bkit/core/.bkit/workflows.md:315` (and its mirror `.bkit/workflows.md:315`) lists `file`, `q`, `answer` and `by` as always present and says every choice taken without the owner carries `artifact`, but a `bkit decisions record` row carries no `file`, `q`, `answer` or `by` (`.bkit/core/engine/commands/workflow/decisions.ts:685-720`: `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed`, `artifact?`), and a `decisions apply --by=headless` row carries `file`, not `artifact` (`decisions.ts:822-832`, `appendRow` at `:263-273`); `summary.ts:524` and `:545` read `artifact ?? file` for that reason. The row should give the record row's own shape and say a headless apply row names its decision file in `file` — Fixable: true
