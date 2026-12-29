Verdict: FAIL
Failures: 4
Fixable: true
Tasks: 1, 4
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

- Judged against `build-diff-1-1.md` and the plan at HEAD `86731d742` (Q135 A: the branch keeps `bkit.workflows.build.plan.maxAttempts`; the manager deletes it on `dev` after landing). The brief has no `Deviations`.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, 1 gap (`not-green`, `fixable` true, stands), `Unproven: 0`; no `Taken over`, `Updated tests` or `Already landed` sections.
- Runs by this verify, all under the private TMPDIR: `counters.test.ts`, `settings.test.ts`, `render/trackers.test.ts`, `tools/instructions.test.ts`, `ask-point-authority.test.ts`, `workflow-shape.test.ts`, `question-option-format.test.ts` (7 files, 944 passed); `workflows.test.ts`, `summary.test.ts` (2 files, 428 passed); `tools/cli-doc.ts` check mode exit 0 (`.bkit/cli.md` in sync, so its unchanged file matches the generator); `node dist/cli.js check` exit 0 with 16 advisories and no drift. `workflows.integration.test.ts`, `core.integration.test.ts` and `ship-verdict.integration.test.ts` were not re-run; the green audit's run is the evidence.
- TASK 1: satisfied. Plan is ask-only in settings, `frozenAskSetting`, counters (route/grant refuse `build.plan` with `EXIT.USAGE` before arithmetic) and the repo advisory; all 7 TEST FIRST tests passed in the green audit, merge regressions in `counters.test.ts` pass.
- TASK 2: not satisfied, only because its third TEST FIRST test is red. `workflows.ts` is unchanged: the frozen row takes `asks[p]` from `readBkitConfig`, which is now `{ ask }` for plan, so the new row holds ask only. `package.json` changes only the Q72-approved build comment.
- TASK 3: DONE WHEN holds (matrix tests pass, summary and question-format audits pass), but left off `Tasks` for the unapproved `bkit-ship.md` Merge Question sentence. The `workflow-plain-text-questions` carrier list dropping `bkit-ship` falls under the approved `.bkit/instructions.md` row.
- TASK 4: satisfied. Authority row is conditional, `workflow:ship.confirm-assumed` is removed, the one landing sentence is present, the shared clause is synced, mirrors are rendered, and both audits pass.
- TASK 5: not satisfied. The doc rows, the build/ship none snapshots and `manager-prompt-next.md` are done; the #260 read-back is blocked on the owner's authorization to post, and gate and scratch-consumer evidence is missing.
- `scripts/gate/bkit-text-ceiling.json`: `rules` 5751 to 5745 and `workflows` 58512 to 58207 are lowered ceilings with reasons unchanged, so no gap. `DETAILS.md` and `docs/capabilities.md` change only the generated graph edge count (165 to 168).
- Documentation Updates rows: all done. `.agents/docs.md` needs no new row.
- Decision records: `build-decision-1-1.md` (Q1 PLAN_REVIEW, owner A) accepts the plan, not any gap above.

## Identified Gaps Log

4 gaps: 2 need the owner, 2 the build can fix.
TASK 2: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `new and resumed plan runs freeze ask independently of package edits and headless override` — not-green (line 1498: the legacy fixture has no `session` row, so the resume's existing `recordChat` appends one and the byte-equality check fails before the legacy saved-ask check at line 1499 runs; the tests step can compare the `workflow-started` row or seed a `session` row, no owner choice needed) — Fixable: true
TASK 3: `.bkit/core/workflows/bkit-ship.md` — sensitive-file change outside the approved `Sensitive-file changes` row: Merge Question step 2 gains the sentence `State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.` (and every rendered ship mirror with it). The approved row covers only removing the confirm/reject question and adding list/defer; the shared clause `workflow-question-plain` (`.bkit/instructions.md`) lists every workflow except `bkit-auto` as a carrier, so keeping this sentence or instead changing that carrier list both need the owner's approval of the exact change — Fixable: false
TASK 5: DONE WHEN unmet — no real GitHub read-back receipt for a new #260 manager prompt; `manager-prompt-readback.md` records `Status: publication blocked, not done.` and no record gives the separate direct authorization to post, which only the owner can give — Fixable: false
TASK 5: DONE WHEN unmet — no recorded evidence that `pnpm bkit:gate:static-unit-integration` passed or that a fresh scratch consumer was installed and checked against the matrix; the execution log records neither (this verify ran `node dist/cli.js check`: exit 0, 16 advisories, no drift) — Fixable: true
