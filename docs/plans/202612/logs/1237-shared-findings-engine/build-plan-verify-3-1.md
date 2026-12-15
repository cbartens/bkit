Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 7, 8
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

- Tasks 7 and 8 are satisfied.
  - Task 7: `.bkit/instructions.md` adds shared clause `challenge-field-confidence` and both `.bkit/core/prompts/bkit-build-challenge-1.md` and `.bkit/core/prompts/bkit-build-challenge-2.md` carry the clause and updated `## Findings Log` template (`Confidence`, `Evidence`, round-2 `Prior`). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` is clean and unit tests `instructions.test.ts` (145/145), `instructions-coverage.test.ts` (37/37), `instructions-sources.test.ts` (24/24), `prompt-notation.test.ts`, `shipped-docs-refs.test.ts`, and `agent-wording.test.ts` (15/15) pass.
  - Task 8: `.bkit/core/workflows/bkit-build.md` updates `Resume` (`UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`), Decision Pause (`Task {N} {id} [{loc}]`, `{id} [{loc}]`, `CHECK_HARM`, `UNSETTLED`, step-4→step-6 routing), Step 11 (`validate` route, second-`validate` Failure Path guard, `CHECK_HARM`, `bkit review check`, round-2 `bkit review open`), and Step 15 (`UNPROVEN` skip-if first, then `bkit review open` + `UNSETTLED` hard-blocker pause). `.bkit/instructions.md` `#### bkit-build` and render snapshots are updated. All 4 new `TEST FIRST` guards in `workflow-shape.test.ts` (387/387), `status-holes.test.ts` (80/80), `render/trackers.test.ts`, `render/hosts.test.ts` (148/148), and `render/models.test.ts` (39/39) pass.
  - Task 9: `cli-doc.test.ts`, `pnpm bkit:graph:check` (`docs/capabilities.md` matches rebuild at `3d1fd6355`), `pnpm bkit:check:dist`, `node dist/cli.js check` (`0 write(s) would occur.`), `node dist/cli.js review --help`, and `pnpm bkit:text:ceiling check` (`prompts 84192`, `workflows 56482`) all pass; however, 3 fixable doc-drift gaps exist in `docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, `docs/observability.md`, and `.bkit/core/.bkit/cli.md` (with mirrors).
- Owner ceiling raise in `scripts/gate/bkit-text-ceiling.json` (`prompts` `84100` → `84192`, `workflows` `56204` → `56482`, `reason` updated to `"1237: shared findings engine challenge prompts and build workflow validation"`, committed in `3d1fd6355`) is recorded as no gap.
- Test-first audit `build-tests-green-3-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 4 Task 8 tests recorded `red` → `passed`).
- Plan currency `build-plan-current.md`: `Verdict: PASS`, `Affected: 0`.
- Decision record `build-decision-1-1.md` covers Group 2 (Task 5 / takeover Task 10) and does not affect Group 3.

## Identified Gaps Log

TASK 9: `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md` (mirrored to `.bkit/jsonl.md`) omit persisted `key` on `challengeFindings` and `sha` on `finding-check`, mark `finding-check` `evidence` optional `{run?, files?}` instead of `{run, files}`, and document nonexistent `challengeFindings` fields `evidence` and `matchedBySeverity` (actual shapes in `.bkit/core/engine/commands/workflow/review-findings.ts:56-83`, `steps.ts:1685-1695`, `review.ts:577-591`) — Fixable: true
TASK 9: `docs/observability.md` § `[bkit-review]` prefix lists canonical stderr grep patterns that do not match actual stderr emitted by `review-findings.ts:743,747` (`ignored finding-check for {id}: key mismatch (row={rowKey}, finding={findingKey})` / `ignored finding-check for {id}: unknown id and key`) and `review.ts:346` (`round-{round} base commit "{sha|missing}" unresolved; falling back to whole-run diff`), and omits `review-findings.ts:641` (`stale-evidence git diff failed for {sha}: treating all checked findings as stale`) — Fixable: true
TASK 9: `.bkit/core/.bkit/cli.md` § Review & Challenge Notes (mirrored to `.bkit/cli.md`) documents `bkit review open` open findings as returning `basis` and `evidence` instead of `statusBasis` and `checks` (actual `DerivedFinding` output in `.bkit/core/engine/commands/workflow/review-findings.ts:85-91`, `review.ts:394-402`) — Fixable: true
